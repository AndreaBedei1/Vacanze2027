/* Mappa. Sfondo vettoriale OpenFreeMap (dati OpenStreetMap): nessuna chiave e funziona anche
   aprendo index.html dal disco. Finché le tessere non arrivano si vedono le coste salvate in coast.js;
   senza WebGL si ripiega su una mappa SVG con gli stessi punti. */
window.TripMap = (() => {
  'use strict';
  const COLORS = {
    AZ: { line: '#2b50c7', water: '#bccdf8', land: '#f7f8fd', wood: '#dcebdf', road: '#ffffff', edge: '#c9d1e6' },
    JP: { line: '#a62a78', water: '#d5cdf0', land: '#fbf8fc', wood: '#dfeadc', road: '#ffffff', edge: '#ddcfe0' },
  };
  const box = () => document.getElementById('map');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let map, trip = 'AZ', markers = [], last = null, online = false, svg = false;

  const label = ['coalesce', ['get', 'name:it'], ['get', 'name:latin'], ['get', 'name']];
  const text = (id, layer, filter, size, minzoom, color = '#4a5275', font = 'Noto Sans Regular') => ({
    id, type: 'symbol', source: 'osm', 'source-layer': layer, filter, minzoom,
    layout: { 'text-field': label, 'text-font': [font], 'text-size': size, 'text-max-width': 8 },
    paint: { 'text-color': color, 'text-halo-color': '#fff', 'text-halo-width': 1.4 },
  });
  const road = (id, classes, minzoom, width) => ({
    id, type: 'line', source: 'osm', 'source-layer': 'transportation', minzoom,
    filter: ['match', ['get', 'class'], classes, true, false],
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: { 'line-color': COLORS[trip].road, 'line-width': ['interpolate', ['exponential', 1.5], ['zoom'], minzoom, .6, 17, width] },
  });
  const casing = r => ({ ...r, id: r.id + '-edge', paint: { 'line-color': COLORS[trip].edge, 'line-width': ['interpolate', ['exponential', 1.5], ['zoom'], r.minzoom, 1.3, 17, r.paint['line-width'][6] + 3] } });

  function style() {
    const c = COLORS[trip];
    const big = road('road-big', ['motorway', 'trunk', 'primary'], 6, 13);
    const mid = road('road-mid', ['secondary', 'tertiary'], 9, 10);
    const small = road('road-small', ['minor', 'service'], 12.5, 7);
    return {
      version: 8,
      glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
      sources: {
        osm: { type: 'vector', url: 'https://tiles.openfreemap.org/planet', attribution: '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a>, dati <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' },
        coast: { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: window.COAST[trip] } },
        route: { type: 'geojson', data: line([]) },
      },
      layers: [
        { id: 'bg', type: 'background', paint: { 'background-color': c.water } },
        { id: 'coast', type: 'fill', source: 'coast', paint: { 'fill-color': c.land } },
        { id: 'wood', type: 'fill', source: 'osm', 'source-layer': 'landcover', filter: ['match', ['get', 'class'], ['wood', 'grass'], true, false], paint: { 'fill-color': c.wood, 'fill-opacity': .75 } },
        { id: 'park', type: 'fill', source: 'osm', 'source-layer': 'landuse', filter: ['match', ['get', 'class'], ['cemetery', 'park'], true, false], paint: { 'fill-color': c.wood } },
        { id: 'water', type: 'fill', source: 'osm', 'source-layer': 'water', paint: { 'fill-color': c.water } },
        { id: 'river', type: 'line', source: 'osm', 'source-layer': 'waterway', minzoom: 9, paint: { 'line-color': c.water, 'line-width': 1.2 } },
        { id: 'building', type: 'fill', source: 'osm', 'source-layer': 'building', minzoom: 14, paint: { 'fill-color': c.edge, 'fill-opacity': .55 } },
        { id: 'path', type: 'line', source: 'osm', 'source-layer': 'transportation', minzoom: 12.5, filter: ['match', ['get', 'class'], ['path', 'track'], true, false], paint: { 'line-color': '#27654a', 'line-opacity': .6, 'line-width': 1.2, 'line-dasharray': [2, 1.5] } },
        casing(small), casing(mid), casing(big), small, mid, big,
        { id: 'rail', type: 'line', source: 'osm', 'source-layer': 'transportation', minzoom: 7, filter: ['==', ['get', 'class'], 'rail'], paint: { 'line-color': '#7a83a6', 'line-width': 1 } },
        { id: 'route-edge', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 6 } },
        { id: 'route', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': c.line, 'line-width': 2.6, 'line-dasharray': [.2, 2] } },
        text('t-road', 'transportation_name', ['match', ['get', 'class'], ['primary', 'secondary', 'tertiary', 'minor'], true, false], 11, 15),
        text('t-peak', 'mountain_peak', ['has', 'name'], 11, 11, '#27654a'),
        text('t-water', 'water_name', ['has', 'name'], 11.5, 8, '#4159a8'),
        text('t-village', 'place', ['match', ['get', 'class'], ['village', 'suburb', 'quarter', 'island'], true, false], 11.5, 10),
        text('t-town', 'place', ['==', ['get', 'class'], 'town'], 12.5, 8),
        text('t-city', 'place', ['==', ['get', 'class'], 'city'], 14, 4, '#1a2142', 'Noto Sans Bold'),
      ],
    };
  }
  const line = pts => ({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: pts } });

  function webgl() {
    try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
  }

  function start() {
    if (!window.maplibregl || !webgl()) { svg = true; return; }
    try {
      map = new maplibregl.Map({
        container: box(), style: style(), center: trip === 'AZ' ? [-27, 38.2] : [137.5, 35.4], zoom: 6,
        attributionControl: false, cooperativeGestures: true, dragRotate: false, pitchWithRotate: false, maxZoom: 18,
        locale: {
          'CooperativeGesturesHandler.WindowsHelpText': 'Usa Ctrl e la rotellina per ingrandire la mappa',
          'CooperativeGesturesHandler.MacHelpText': 'Usa ⌘ e la rotellina per ingrandire la mappa',
          'CooperativeGesturesHandler.MobileHelpText': 'Usa due dita per muovere la mappa',
          'NavigationControl.ZoomIn': 'Ingrandisci', 'NavigationControl.ZoomOut': 'Riduci',
          'FullscreenControl.Enter': 'Schermo intero', 'FullscreenControl.Exit': 'Esci da schermo intero',
          'AttributionControl.ToggleAttribution': 'Mostra le fonti della mappa', 'Popup.Close': 'Chiudi',
        },
      });
    } catch (e) { console.warn('Mappa interattiva non disponibile, uso quella semplice.', e); svg = true; return; }
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    map.addControl(new maplibregl.FullscreenControl(), 'top-right');
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    map.touchZoomRotate.disableRotation();
    map.on('style.load', () => { online = false; paintRoute(); });
    // Appena arriva la prima tessera vera, le coste semplificate lasciano il posto a quelle dettagliate.
    map.on('sourcedata', e => {
      if (online || e.sourceId !== 'osm' || !e.tile || !map.getLayer('coast')) return;
      online = true;
      map.setLayoutProperty('coast', 'visibility', 'none');
      map.setPaintProperty('bg', 'background-color', COLORS[trip].land);
    });
    map.on('error', e => console.warn('Mappa:', e.error && e.error.message));
  }

  function paintRoute() { const s = map.getSource('route'); if (s && last) s.setData(line(last.route)); }

  /* view = {trip, points:[{lng,lat,html,cls,title,popup,id}], route:[[lng,lat]], refit} */
  function show(view) {
    const changed = view.trip !== trip;
    trip = view.trip; last = view;
    if (!map && !svg) start();
    if (svg) return drawSvg();
    if (changed) map.setStyle(style(), { diff: false }); else if (map.isStyleLoaded() || map.getSource('route')) paintRoute();
    markers.forEach(m => m.remove());
    markers = view.points.map(p => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'pin ' + p.cls; el.innerHTML = p.html; el.setAttribute('aria-label', p.title);
      const m = new maplibregl.Marker({ element: el, anchor: p.anchor || (p.cls.includes('town') ? 'bottom' : 'center') }).setLngLat([p.lng, p.lat]);
      if (p.popup) m.setPopup(new maplibregl.Popup({ offset: 20, maxWidth: '250px' }).setHTML(p.popup));
      m.pid = p.id;
      return m.addTo(map);
    });
    if (view.refit !== false) fit();
  }

  function fit() {
    const pts = last.points.filter(p => !p.far);
    if (!pts.length) return;
    const b = new maplibregl.LngLatBounds();
    pts.forEach(p => b.extend([p.lng, p.lat]));
    map.fitBounds(b, { padding: 58, maxZoom: 14.5, duration: calm ? 0 : 700 });
  }

  function focus(id) {
    if (svg) return;
    const m = markers.find(x => x.pid === id);
    if (!m) return;
    map.easeTo({ center: m.getLngLat(), zoom: Math.max(map.getZoom(), 14), duration: calm ? 0 : 600 });
    markers.forEach(x => x.getPopup() && x.getPopup().isOpen() && x.togglePopup());
    if (m.getPopup()) m.togglePopup();
  }

  function drawSvg() {
    const pts = last.points; if (!pts.length) return;
    const k = Math.cos(pts[0].lat * Math.PI / 180), xy = ([lng, lat]) => [lng * k, -lat];
    const P = pts.map(p => xy([p.lng, p.lat])), xs = P.map(p => p[0]), ys = P.map(p => p[1]);
    const w = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), .05) * 1.35;
    const x0 = (Math.max(...xs) + Math.min(...xs) - w) / 2, y0 = (Math.max(...ys) + Math.min(...ys) - w) / 2, s = 600 / w;
    const f = c => { const [x, y] = xy(c); return ((x - x0) * s).toFixed(1) + ' ' + ((y - y0) * s).toFixed(1); };
    const c = COLORS[trip], land = window.COAST[trip].coordinates.map(p => 'M' + p[0].map(f).join('L') + 'Z').join('');
    box().innerHTML = `<svg class="map-svg" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mappa semplificata delle tappe"><rect width="600" height="600" fill="${c.water}"/><path d="${land}" fill="${c.land}"/>${last.route.length > 1 ? `<path d="M${last.route.map(f).join('L')}" fill="none" stroke="${c.line}" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/>` : ''}${pts.map((p, i) => { const [x, y] = f([p.lng, p.lat]).split(' '); return `<g transform="translate(${x} ${y})"><title>${p.title}</title><circle r="10" fill="${p.cls.includes('food') ? '#27654a' : p.cls.includes('rain') ? '#3d5a78' : c.line}"/><text y="4">${/^\d+$/.test(p.html) ? p.html : '•'}</text></g>`; }).join('')}</svg>`;
  }

  return { show, focus, get simple() { return svg; }, get raw() { return map; } };
})();
