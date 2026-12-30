(() => {
  'use strict';
  const T = window.TRIPS, PHOTOS = window.PHOTOS, SLUG = { AZ: 'azzorre', JP: 'giappone' }, STORE = 'vacanze2027-v5';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = v => Math.max(0, Number(v) || 0);
  const eur = n => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', useGrouping: 'always', minimumFractionDigits: n % 1 && n < 100 ? 2 : 0, maximumFractionDigits: n < 100 ? 2 : 0 }).format(n);
  const day = (iso, opt) => new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', ...opt }).format(new Date(iso + 'T00:00Z'));
  const icon = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const out = (url, txt) => /^https?:\/\//i.test(url || '') ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(txt)}</a>` : '';
  const gmaps = p => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.q || p.lat + ',' + p.lng)}`;
  const img = (id, small = true) => PHOTOS[id] ? `<img src="assets/img/${id}${small ? '-s' : ''}.webp" alt="${esc(PHOTOS[id].alt)}" loading="lazy" decoding="async">` : '';
  const zoomable = (id, small) => PHOTOS[id] ? `<button class="zoom" data-photo="${id}" aria-label="Ingrandisci la foto: ${esc(PHOTOS[id].alt)}">${img(id, small)}</button>` : '';

  /* ---------- Stato: scelte del gruppo, salvate solo in questo browser ---------- */
  let n = 7, key = 'AZ', cur = 'all', states, printing = false;
  const layers = { acts: true, food: true, rain: false };
  const NUMS = ['flight', 'transport', 'food', 'italy', 'reserve', 'extra', 'car', 'carSeats'];
  const initial = k => ({
    ...Object.fromEntries(NUMS.map(f => [f, T[k][f] || 0])),
    hotel: T[k].hotels.map(h => ({ idx: 0, price: h.options[0].price })),
    act: Object.fromEntries(T[k].days.flatMap(d => d.acts.map(a => [a.id, { p: a.price, n: a.on ? 7 : 0 }]))),
    custom: [],
  });
  // Riporta un piano salvato sui dati attuali, ignorando ciò che non esiste più.
  function restore(saved) {
    const res = {};
    for (const k of ['AZ', 'JP']) {
      const s = initial(k), o = saved?.states?.[k];
      if (!o?.act) throw Error('il file non contiene entrambi i viaggi');
      for (const f of NUMS) if (Number.isFinite(+o[f])) s[f] = num(o[f]);
      s.carSeats = Math.max(1, s.carSeats);
      for (const id in s.act) if (o.act[id]) s.act[id] = { p: num(o.act[id].p), n: num(o.act[id].n) };
      (o.hotel || []).forEach((h, i) => { if (h && T[k].hotels[i]?.options[h.idx]) s.hotel[i] = { idx: +h.idx, price: num(h.price) }; });
      s.custom = (o.custom || []).filter(c => c.name && T[k].days[c.day]).map((c, i) => ({ id: 'c-' + k + i + '-' + Date.now(), name: String(c.name), url: String(c.url || ''), day: +c.day, price: num(c.price), pax: num(c.pax) }));
      res[k] = s;
    }
    n = Math.min(30, Math.max(1, Math.floor(num(saved.n)) || 7));
    states = res;
  }
  const reset = () => { states = { AZ: initial('AZ'), JP: initial('JP') }; };
  try { const s = JSON.parse(localStorage.getItem(STORE)); if (s) { restore(s); key = s.key === 'JP' ? 'JP' : 'AZ'; } } catch { /* salvataggio illeggibile: si riparte dai valori iniziali */ }
  if (!states) reset();
  const D = () => T[key], S = () => states[key];
  // Salva solo ciò che è stato cambiato: così chi torna vede comunque i prezzi aggiornati in data.js.
  const changed = k => {
    const s = states[k], d = initial(k), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    return {
      ...Object.fromEntries(NUMS.filter(f => s[f] !== d[f]).map(f => [f, s[f]])),
      hotel: s.hotel.map((h, i) => same(h, d.hotel[i]) ? null : h),
      act: Object.fromEntries(Object.entries(s.act).filter(([id, a]) => !same(a, d.act[id]))), custom: s.custom,
    };
  };
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify({ schema: 3, n, key, states: { AZ: changed('AZ'), JP: changed('JP') } })); } catch { /* navigazione privata */ } };

  /* ---------- Costi ---------- */
  function cost(k) {
    const s = states[k], sum = a => a.reduce((t, x) => t + x, 0);
    const acts = sum(Object.values(s.act).map(a => a.p * Math.min(n, a.n))) + sum(s.custom.map(c => c.price * Math.min(n, c.pax)));
    const rows = [
      ['Volo dall’Italia', s.flight * n], ['Alloggi', sum(s.hotel.map(h => h.price))],
      [k === 'AZ' ? 'Voli interni e traghetto' : 'Treni, metro e bus', s.transport * n],
      ['Auto a noleggio e carburante', s.car ? Math.ceil(n / Math.max(1, s.carSeats)) * s.car : 0],
      ['Mangiare', s.food * n], ['Attività scelte', acts], ['Trasferimenti in Italia', s.italy * n],
      ['Imprevisti, bagagli, assicurazione', s.reserve * n], ['Altri costi del gruppo', s.extra],
    ];
    return { rows, total: sum(rows.map(r => r[1])) };
  }
  function renderCosts() {
    const c = { AZ: cost('AZ'), JP: cost('JP') }, rows = c.AZ.rows.map((r, i) => [r[0].replace('Voli interni e traghetto', 'Trasporti sul posto'), r[1], c.JP.rows[i][1]]).filter(r => r[1] || r[2]);
    const max = Math.max(...rows.flatMap(r => [r[1], r[2]]));
    const cell = (v, k) => `<td><span class="v">${v ? eur(v / n) : '–'}</span>${v ? `<span class="b ${k}" style="width:${(v / max * 100).toFixed(1)}%"></span>` : ''}</td>`;
    $('costs').innerHTML = `<table class="cost"><colgroup><col class="c1"><col><col></colgroup><thead><tr><th></th><th scope="col">Azzorre</th><th scope="col">Giappone</th></tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${esc(r[0])}</th>${cell(r[1], 'AZ')}${cell(r[2], 'JP')}</tr>`).join('')}</tbody><tfoot><tr><th scope="row">Totale a persona</th>${['AZ', 'JP'].map(k => `<td><span class="v">${eur(c[k].total / n)}</span><small>${eur(c[k].total)} per ${n === 1 ? 'una persona' : 'tutti e ' + n}</small></td>`).join('')}</tr></tfoot></table>`;
    for (const k of ['AZ', 'JP']) $('facts' + k).innerHTML = `${esc(T[k].when)}. ${esc(T[k].pitch)} <b>Circa ${eur(c[k].total / n)} a persona.</b>`;
    $('barTotal').textContent = eur(c[key].total / n);
    save();
  }
  function renderFields() {
    const f = [['flight', 'Volo A/R, € a persona'], ['transport', (key === 'AZ' ? 'Voli interni e traghetto' : 'Treni, metro e bus') + ', € a persona'], ['food', 'Mangiare, € a persona'], ['italy', 'Trasferimenti in Italia, € a persona'], ['reserve', 'Imprevisti, € a persona'], ['extra', 'Altri costi, € per il gruppo']];
    if (D().car) f.push(['car', 'Auto per tutto il viaggio, € a vettura'], ['carSeats', 'Persone per auto']);
    $('fields').innerHTML = f.map(([id, l]) => `<label>${l}<input type="number" min="${id === 'carSeats' ? 1 : 0}" step="${id === 'carSeats' ? 1 : 'any'}" data-field="${id}" value="${S()[id]}"></label>`).join('');
    $('fieldNotes').innerHTML = D().costNotes.map(t => `<p>${esc(t)}</p>`).join('');
    $('people').value = n;
  }

  /* ---------- Calendario ---------- */
  function renderStrip() {
    const ds = D().days, max = Math.max(...ds.map(d => d.km)), groups = [];
    ds.forEach((d, i) => { const g = groups[groups.length - 1]; g && g.base === d.base ? g.len++ : groups.push({ base: d.base, from: i, len: 1 }); });
    const c = i => `aria-current="${String(cur === i)}"`;
    $('strip').style.gridTemplateColumns = `auto repeat(${ds.length},minmax(3.9rem,1fr))`;
    $('strip').innerHTML = `<button class="all" data-day="all" ${c('all')}>Tutto il<br>viaggio</button>` +
      groups.map(g => `<span class="base ${g.base === 'In volo' ? 'fly' : ''}" style="grid-column:${g.from + 2}/span ${g.len}" title="${esc(g.base)}">${esc(g.base)}</span>`).join('') +
      ds.map((d, i) => `<button data-day="${i}" ${c(i)} style="grid-column:${i + 2}" aria-label="${esc(day(d.date, { weekday: 'long', day: 'numeric', month: 'long' }) + ': ' + d.title)}"><span class="wd">${day(d.date, { weekday: 'short' })}</span><span class="dn">${day(d.date, { day: 'numeric' })}</span><span class="walk"><i style="width:${d.km / max * 100}%"></i></span><span class="km">${d.km ? esc(d.walk) : ''}</span></button>`).join('');
    const a = $('strip').querySelector('[aria-current=true]'), w = $('strip').parentElement;
    w.scrollTo({ left: a.offsetLeft - w.clientWidth / 2 + a.clientWidth / 2 });
  }

  /* ---------- Giornate ---------- */
  const nights = d => d.base === 'In volo' ? '' : `, notte a ${d.base}`;
  const MODE = { Facoltativa: 'Facoltativa.', Alternativa: 'In alternativa.', Condizionata: 'Dipende da meteo e orari.' };
  const actPrice = a => a.p ? eur(a.p) : 'Gratis';

  function actTools(a, i) {
    const s = S().act[a.id];
    return `<div class="links"><button data-focus="${a.id}">Vedi sulla mappa</button>${out(gmaps(a), 'Google Maps')}${out(a.url, a.official ? 'Sito ufficiale' : 'Informazioni')}</div>
      <label class="pick"><input type="checkbox" data-act="${a.id}" ${s.n ? 'checked' : ''}> Nel nostro piano</label>
      <details class="tune"><summary>Modifica prezzo e partecipanti</summary><div><label>€ a persona<input type="number" min="0" step="any" data-price="${a.id}" value="${s.p}"></label><label>Partecipanti<input type="number" min="0" max="${n}" step="1" data-pax="${a.id}" value="${Math.min(n, s.n)}"></label></div></details>`;
  }
  const actText = a => `${MODE[a.mode] ? `<span class="when-if">${MODE[a.mode]}</span> ` : ''}${esc(a.desc)}`;
  const actTile = a => `<article class="act ${S().act[a.id].n ? 'on' : ''}" id="a-${a.id}"><div class="ph">${zoomable(a.id)}</div><div class="act-top"><h5>${esc(a.name)}</h5><span class="price">${actPrice(S().act[a.id])}</span></div><p>${actText(a)}</p>${actTools(a)}</article>`;
  const actRow = a => `<article class="row ${PHOTOS[a.id] ? '' : 'nopic'} ${S().act[a.id].n ? 'on' : ''}" id="a-${a.id}">${PHOTOS[a.id] ? `<div class="ph">${zoomable(a.id)}</div>` : ''}<div><h5>${esc(a.name)}</h5><p>${actText(a)}</p>${actTools(a)}</div><span class="price">${actPrice(S().act[a.id])}</span></article>`;
  const customRow = c => `<article class="row nopic on"><div><h5>${esc(c.name)}</h5><p>Aggiunta da voi, ${c.pax} partecipanti.</p><div class="links">${out(c.url, 'Apri il link')}<button data-del="${c.id}">Elimina</button></div></div><span class="price">${actPrice({ p: c.price })}</span></article>`;

  const legHTML = l => `<li><span class="t ${l.dep ? '' : 'no'}">${l.dep ? esc(l.dep) + (l.arr ? '–' + esc(l.arr) : '') : l.pass ? 'Biglietto' : l.opt ? 'Facoltativo' : l.mode === 'piedi' ? '' : 'Orario da definire'}</span>${icon(l.mode)}<div><p class="r">${l.pass ? esc(l.pass) : `${esc(l.from)} – ${esc(l.to)}`}</p><p class="m">${esc([l.line, l.dur, l.km ? String(l.km).replace('.', ',') + ' km' : ''].filter(Boolean).join(', '))}${l.note ? `. ${esc(l.note)}` : ''} ${out(l.url, l.mode === 'piedi' ? 'Percorso' : 'Orari e tariffe')}</p></div><span class="p">${esc(l.cost)}${l.status === 'ufficiale' ? '' : `<small>${l.status === 'stima' ? 'stima' : 'da confermare'}</small>`}</span></li>`;
  const trekHTML = t => `<div class="trek"><div><h5>${esc(t.name)}</h5><p>${esc([t.level, t.shape === 'A/R' ? 'andata e ritorno' : t.shape].filter(Boolean).join(', ').replace(/^./, c => c.toUpperCase()))}${t.max ? `, quota massima ${t.max.toLocaleString('it-IT')} m` : ''}. ${esc(t.note || '')} ${out(t.url, 'Scheda del percorso')}</p></div><dl><div><dt>lunghezza</dt><dd>${String(t.km).replace('.', ',')} km</dd></div><div><dt>durata</dt><dd>${esc(t.dur)}</dd></div>${t.gain ? `<div><dt>salita</dt><dd>${t.gain.toLocaleString('it-IT')} m</dd></div>` : ''}${t.loss && t.loss !== t.gain ? `<div><dt>discesa</dt><dd>${t.loss.toLocaleString('it-IT')} m</dd></div>` : ''}</dl></div>`;
  const FOOD_ICON = { supermercato: 'cart', konbini: 'cart', mercato: 'market', 'caffè': 'coffee' };
  const foodHTML = f => `<li>${icon(FOOD_ICON[f.type] || 'eat')}<div><p><b>${esc(f.name)}</b>${f.place ? ', ' + esc(f.place) : ''}</p><p>${esc(f.meal.replace(/^./, c => c.toUpperCase()))}: ${esc(f.what)}${f.closed ? `. ${esc(f.closed.replace(/^./, c => c.toUpperCase()))}` : ''}</p><div class="links">${out(f.url, f.menu ? 'Menù' : /wanderlog|gnavi|tochinavi|tokubai|walkerplus|mapple|rurubu|aumo|nap-camp|matcha|fashionsnap|timeout|gltjp|cardapio/.test(f.url) ? 'Scheda del locale' : 'Sito')}${out(gmaps({ ...f, q: f.name + ' ' + f.place }), 'Google Maps')}</div></div><span class="p">${esc(f.price)}${f.sure || FOOD_ICON[f.type] === 'cart' ? '' : `<small>${f.price ? 'indicativo' : 'prezzo da verificare'}</small>`}</span></li>`;
  const rainHTML = r => `<li><p><b>${esc(r.title)}</b>${r.price ? `, ${esc(r.price)}` : ''}</p><p>${esc(r.desc)}${r.closed ? ` ${esc(r.closed.replace(/^./, c => c.toUpperCase()))}.` : ''}</p><div class="links">${out(r.url, 'Informazioni')}${out(gmaps(r), 'Google Maps')}</div></li>`;

  function clash(d) {
    const on = d.acts.filter(a => S().act[a.id].n), whole = on.find(a => a.wholeDay);
    if (whole && on.length > 1) return `${whole.name} occupa tutta la giornata: togliete le altre attività o rinunciate a questa.`;
    for (const g of new Set(on.map(a => a.group).filter(Boolean))) { const x = on.filter(a => a.group === g); if (x.length > 1) return `${x.map(a => a.name).join(' e ')} non stanno nella stessa giornata: sceglietene una.`; }
    return '';
  }

  function dayHTML(i) {
    const d = D().days[i], main = d.acts.filter(a => a.on), more = d.acts.filter(a => !a.on), mine = S().custom.filter(c => c.day === i);
    const fare = d.legs.reduce((t, l) => t + (l.per === 'persona' && l.eur || 0), 0), warn = clash(d);
    return `<article class="day-full"><div class="cover">${zoomable(d.cover, false)}</div>
      <header class="day-head"><p class="when">${esc(day(d.date, { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, c => c.toUpperCase()))}${esc(nights(d))}</p><h3>${esc(d.title)}</h3><p class="plan">${esc(d.plan)}</p><p class="alert" data-warn="${i}" ${warn ? '' : 'hidden'}>${esc(warn)}</p></header>
      ${d.legs.length ? `<div class="block"><h4>Spostamenti <small>orari indicativi${fare ? `, circa ${eur(fare)} a persona` : ''}</small></h4><ul class="legs">${d.legs.map(legHTML).join('')}</ul></div>` : ''}
      ${main.length ? `<div class="block"><h4>Cosa si fa</h4><div class="acts">${main.map(actTile).join('')}</div></div>` : ''}
      ${more.length || mine.length ? `<div class="block"><h4>Da aggiungere o scambiare</h4><div class="rows">${more.map(actRow).join('')}${mine.map(customRow).join('')}</div></div>` : ''}
      <details class="fold add"><summary>Aggiungi una vostra attività</summary><form class="fields" data-add="${i}"><label>Nome<input type="text" name="name" required maxlength="80"></label><label>€ a persona<input type="number" name="price" min="0" step="any" value="0"></label><label>Link (facoltativo)<input type="url" name="url" placeholder="https://"></label><label><button class="btn">Aggiungi</button></label></form></details>
      ${d.treks.length ? `<div class="block"><h4>A piedi <small>dislivelli indicativi</small></h4><div class="treks">${d.treks.map(trekHTML).join('')}</div></div>` : ''}
      ${d.food.length ? `<div class="block"><h4>Mangiare e fare la spesa</h4><ul class="eat">${d.food.map(foodHTML).join('')}</ul></div>` : ''}
      ${d.rain.length ? `<div class="block wet"><h4>${icon('rain')}Se piove</h4><ul>${d.rain.map(rainHTML).join('')}</ul></div>` : ''}
    </article>`;
  }
  const pager = i => { const b = (j, t) => D().days[j] ? `<button data-day="${j}" data-top><small>${t}</small>${esc(D().days[j].title)}</button>` : ''; return `<div class="pager">${b(i - 1, 'Giorno prima')}${b(i + 1, 'Giorno dopo')}</div>`; };
  const overview = () => `<div class="days-list">${D().days.map((d, i) => `<button class="day-card" data-day="${i}" data-top><span class="ph" style="display:block">${img(d.cover)}</span><span class="when">${esc(day(d.date, { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, c => c.toUpperCase()))}</span><span class="ttl">${esc(d.title)}</span></button>`).join('')}</div>`;

  function renderDay() { $('day').innerHTML = printing ? D().days.map((_, i) => dayHTML(i)).join('') : cur === 'all' ? overview() : dayHTML(cur) + pager(cur); }

  /* ---------- Mappa ---------- */
  const popup = (id, name, body, links) => `<div class="pop" style="padding:0">${id && PHOTOS[id] ? img(id).replace(' loading="lazy"', '') : ''}<div><h4>${esc(name)}</h4>${body}<p>${links}</p></div></div>`;
  function renderMap(refit = true) {
    const pts = []; let route;
    if (cur === 'all') {
      route = D().stays.map(s => [s.lng, s.lat]);
      if (layers.acts) D().days.forEach((d, i) => d.acts.filter(a => S().act[a.id].n).forEach(a => pts.push({ id: a.id, lng: a.lng, lat: a.lat, cls: 'dot', html: '', title: a.name, popup: popup(a.id, a.name, `<p>${esc(day(d.date, { weekday: 'long', day: 'numeric', month: 'long' }))}</p>`, `<a href="#${SLUG[key]}-${i + 1}">Apri la giornata</a>`) })));
      const seen = {};
      D().stays.forEach(s => { (seen[s.name] ||= { ...s, nights: 0 }).nights += s.nights; });
      Object.values(seen).forEach(s => pts.push({ id: 's-' + s.name, lng: s.lng, lat: s.lat, cls: 'town', anchor: s.anchor, html: `${esc(s.name)}, ${s.nights} ${s.nights === 1 ? 'notte' : 'notti'}`, title: s.name, popup: popup(null, s.name, `<p>${s.nights} ${s.nights === 1 ? 'notte' : 'notti'} in totale</p>`, `<a href="#${SLUG[key]}-${s.day + 1}">Vai al primo giorno qui</a>`) }));
      $('mapNote').textContent = 'La linea unisce le tappe in ordine, non segue strade o binari. I fiori piccoli sono le attività scelte.';
    } else {
      const d = D().days[cur]; let k = 0;
      route = [...(d.stops || []).filter(s => s.first), ...d.acts.filter(a => S().act[a.id].n), ...(d.stops || []).filter(s => !s.first)].map(a => [a.lng, a.lat]);
      (d.stops || []).forEach(s => pts.push({ id: 's-' + s.name, lng: s.lng, lat: s.lat, cls: 'town', html: esc(s.name), title: s.name }));
      if (layers.acts) d.acts.forEach(a => { const on = S().act[a.id].n > 0; pts.push({ id: a.id, lng: a.lng, lat: a.lat, far: !on, cls: on ? '' : 'off', html: on ? String(++k) : icon('plus'), title: a.name, popup: popup(a.id, a.name, `<p>${esc(a.desc)}</p>`, `${out(gmaps(a), 'Google Maps')} &nbsp; <a href="#a-${a.id}">Scheda</a>`) }); });
      if (layers.food) d.food.filter(f => f.lat).forEach(f => pts.push({ id: f.name, lng: f.lng, lat: f.lat, far: true, cls: 'food', html: icon(FOOD_ICON[f.type] || 'eat'), title: f.name, popup: popup(null, f.name, `<p>${esc(f.what)}</p><p>${esc(f.price)}</p>`, out(gmaps({ q: f.name + ' ' + f.place }), 'Google Maps')) }));
      if (layers.rain) d.rain.filter(r => r.lat).forEach(r => pts.push({ id: r.title, lng: r.lng, lat: r.lat, far: true, cls: 'rain', html: icon('rain'), title: r.title, popup: popup(null, r.title, `<p>${esc(r.desc)}</p>`, out(gmaps(r), 'Google Maps')) }));
      if (pts.length && pts.every(p => p.far)) pts.forEach(p => { p.far = false; });
      $('mapNote').textContent = pts.length ? 'I numeri seguono l’ordine della giornata. Toccate un punto per aprire la scheda.' : 'Oggi si è in viaggio: nessuna tappa da segnare.';
    }
    if (!pts.length) D().stays.slice(0, 1).forEach(s => pts.push({ id: 's', lng: s.lng, lat: s.lat, cls: 'town', html: esc(s.name), title: s.name }));
    TripMap.show({ trip: key, points: pts, route, refit });
  }

  /* ---------- Alloggi, voli, fonti ---------- */
  function renderHotels() {
    $('hotels').innerHTML = D().hotels.map((h, i) => { const s = S().hotel[i]; return `<div class="stay"><h3>${esc(h.area)}<small>${esc(h.dates)}, ${h.nights} ${h.nights === 1 ? 'notte' : 'notti'}</small></h3><div class="opts">${h.options.map((o, k) => { const on = k === s.idx, price = on ? s.price : o.price; return `<div class="opt ${on ? 'on' : ''}"><input type="radio" name="h${i}" id="h${i}-${k}" data-hotel="${i}" value="${k}" ${on ? 'checked' : ''}><label for="h${i}-${k}">${esc(o.name)}</label><p class="cash">${on ? `<input type="number" min="0" step="any" data-hprice="${i}" value="${price}" aria-label="Prezzo in euro per il gruppo"> € in tutto,` : `${eur(price)} in tutto,`} <span>${eur(price / n)} a persona</span></p><p>${esc(o.notes)}${o.rating ? ` Voto Booking ${String(o.rating).replace('.', ',')}.` : ''}</p><p>${out(o.url, 'Apri su Booking')}</p></div>`; }).join('')}</div></div>`; }).join('');
  }
  const AIR = { TP: 'TAP', FR: 'Ryanair', HV: 'Transavia', OS: 'Austrian', LX: 'Swiss', LH: 'Lufthansa', IB: 'Iberia', W4: 'Wizz Air', EW: 'Eurowings', SK: 'SAS', LO: 'LOT', MU: 'China Eastern', CA: 'Air China', BA: 'British Airways', JU: 'Air Serbia', KC: 'Air Astana', TK: 'Turkish Airlines', VF: 'AJet', CZ: 'China Southern' };
  const PORT = { LIN: 'Linate', MXP: 'Malpensa', BGY: 'Bergamo', BLQ: 'Bologna', PDL: 'Ponta Delgada', HND: 'Tokyo Haneda', NRT: 'Tokyo Narita' };
  const search = f => `https://www.skyscanner.it/trasporti/voli/${f.from[0].toLowerCase()}/${f.from[1].toLowerCase()}/${f.go.slice(2).replace(/-/g, '')}/${f.back.slice(2).replace(/-/g, '')}/?adultsv2=${n}&cabinclass=economy&currency=EUR`;
  let shown = [];
  function renderFlights() {
    const m = $('fMonth').value, o = $('fFrom').value, fit = $('fFit').checked, [lo, hi] = D().fit;
    shown = D().flights.filter(f => (m === 'all' || +f.go.slice(5, 7) === +m) && (o === 'all' || f.city === o) && (!fit || f.days >= lo && f.days <= hi)).sort((a, b) => a.p - b.p);
    const dt = s => day(s, { weekday: 'short', day: 'numeric', month: 'short' });
    $('flights').innerHTML = shown.length ? `<ul class="fl">${shown.map((f, i) => `<li class="${f.p === S().flight ? 'on' : ''}"><span><b>${dt(f.go)}</b><span class="s">${f.from.map(a => PORT[a] || a).join(' – ')}</span></span><span><b>${dt(f.back)}</b><span class="s">${f.to.map(a => PORT[a] || a).join(' – ')}</span></span><span class="s">${f.days + 1} giorni, ${esc([...new Set(f.air)].map(a => AIR[a] || a).join(' + '))}</span><span class="eu">${eur(f.p)}</span><span class="go"><button class="btn" data-flight="${i}">${f.p === S().flight ? 'Nel conto' : 'Usa nel conto'}</button>${out(search(f), 'Cerca')}</span></li>`).join('')}</ul>` : '<p class="empty">Nessun volo di questa durata tra quelli raccolti. Togliete il filtro sulla durata per vedere gli altri.</p>';
  }
  function renderExtras() {
    $('excluded').innerHTML = D().excluded.map(([t, d, u]) => `<p><b>${esc(t)}.</b> ${esc(d)} ${out(u, 'Approfondisci')}</p>`).join('');
    $('sources').innerHTML = D().sources.map(([t, u]) => `<li>${out(u, t)}</li>`).join('');
    $('credits').innerHTML = Object.entries(PHOTOS).filter(([id]) => id.toUpperCase().startsWith(key)).map(([, p]) => `<li>${out(p.page, p.alt)}: ${esc(p.by)}, ${out(p.licurl, p.lic) || esc(p.lic)}</li>`).join('');
  }

  /* ---------- Navigazione ---------- */
  function setDay(d, top) {
    cur = d; renderStrip(); renderDay(); renderMap();
    try { history.replaceState(null, '', '#' + SLUG[key] + (d === 'all' ? '' : '-' + (d + 1))); } catch { /* alcuni browser lo vietano sui file locali */ }
    if (top) { $('strip').parentElement.scrollIntoView(); $('day').focus({ preventScroll: true }); }
  }
  function setTrip(k, d = 'all') {
    key = k; cur = d;
    document.documentElement.dataset.trip = k;
    document.querySelectorAll('[data-go]').forEach(b => b.setAttribute('aria-pressed', b.dataset.go === k));
    for (const x of ['AZ', 'JP']) $('cta' + x).textContent = x === k ? 'State guardando questo viaggio' : 'Guarda questo viaggio';
    document.querySelector('meta[name=theme-color]').content = k === 'AZ' ? '#182c77' : '#5c1446';
    $('tripTitle').textContent = D().title; $('tripNote').textContent = D().note;
    renderStrip(); renderDay(); renderCosts(); renderFields(); renderHotels(); renderFlights(); renderExtras(); renderMap();
  }
  function fromHash() {
    const m = /^#(azzorre|giappone)(?:-(\d+))?$/.exec(location.hash); if (!m) return false;
    const k = m[1] === 'azzorre' ? 'AZ' : 'JP', d = m[2] && T[k].days[m[2] - 1] ? m[2] - 1 : 'all';
    if (k === key && document.documentElement.dataset.ready) setDay(d, true); else setTrip(k, d);
    return true;
  }

  /* ---------- Eventi ---------- */
  const refreshAct = id => {
    const el = $('a-' + id), s = S().act[id]; if (!el) return;
    el.classList.toggle('on', s.n > 0); el.querySelector('.price').textContent = actPrice(s);
    el.querySelector('[data-act]').checked = s.n > 0; el.querySelector('[data-pax]').value = s.n;
    const w = document.querySelector('[data-warn]'); if (w) { const t = clash(D().days[cur]); w.textContent = t; w.hidden = !t; }
    renderCosts(); renderMap(false);
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.go) { if (d.go !== key) { setTrip(d.go); try { history.replaceState(null, '', '#' + SLUG[key]); } catch { /* come sopra */ } } else if (b.classList.contains('door')) $('giorni').scrollIntoView(); }
    else if (d.day !== undefined) setDay(d.day === 'all' ? 'all' : +d.day, 'top' in d);
    else if (d.focus) { if (matchMedia('(max-width:62rem)').matches) $('mappa').scrollIntoView(); if (!layers.acts) { layers.acts = true; document.querySelector('[data-layer=acts]').checked = true; renderMap(false); } TripMap.focus(d.focus); }
    else if (d.photo) { const p = PHOTOS[d.photo]; $('photoBox').innerHTML = `${img(d.photo, false).replace(' loading="lazy"', '')}<figcaption>${esc(p.alt)}. Foto di ${esc(p.by)}, ${out(p.licurl, p.lic) || esc(p.lic)}, ${out(p.page, 'Wikimedia Commons')}</figcaption>`; $('photo').showModal(); }
    else if (d.del) { S().custom = S().custom.filter(c => c.id !== d.del); renderDay(); renderCosts(); }
    else if (d.flight !== undefined) { S().flight = shown[d.flight].p; renderFlights(); renderFields(); renderCosts(); }
  });
  $('photo').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
  document.addEventListener('submit', e => {
    const i = e.target.dataset.add; if (i === undefined) return;
    e.preventDefault(); const f = new FormData(e.target);
    S().custom.push({ id: 'c-' + Date.now(), name: f.get('name').trim(), url: f.get('url').trim(), price: num(f.get('price')), pax: n, day: +i });
    renderDay(); renderCosts();
  });
  document.addEventListener('change', e => {
    const t = e.target, d = t.dataset;
    if (d.layer) { layers[d.layer] = t.checked; renderMap(false); }
    else if (d.act) { S().act[d.act].n = t.checked ? n : 0; refreshAct(d.act); }
    else if (d.price) { S().act[d.price].p = num(t.value); refreshAct(d.price); }
    else if (d.pax) { S().act[d.pax].n = Math.min(n, Math.floor(num(t.value))); refreshAct(d.pax); }
    else if (d.field) { S()[d.field] = d.field === 'carSeats' ? Math.max(1, Math.floor(num(t.value))) : num(t.value); t.value = S()[d.field]; renderCosts(); if (d.field === 'flight') renderFlights(); }
    else if (d.hotel) { const i = +d.hotel; S().hotel[i] = { idx: +t.value, price: D().hotels[i].options[t.value].price }; renderHotels(); $(t.id).focus(); renderCosts(); }
    else if (d.hprice) { S().hotel[d.hprice].price = num(t.value); renderHotels(); renderCosts(); }
    else if (t.id === 'people') {
      const old = n; n = Math.min(30, Math.max(1, Math.floor(num(t.value)) || 1));
      for (const s of Object.values(states)) { for (const a of Object.values(s.act)) a.n = a.n === old ? n : Math.min(n, a.n); for (const c of s.custom) c.pax = c.pax === old ? n : Math.min(n, c.pax); }
      t.value = n; renderDay(); renderCosts(); renderHotels(); renderFlights();
    }
    else if (['fMonth', 'fFrom', 'fFit'].includes(t.id)) renderFlights();
  });
  $('print').onclick = () => {
    printing = true; renderDay();
    // Le foto fuori schermo sono caricate solo al bisogno: prima di stampare vanno chieste tutte.
    const pics = [...$('day').querySelectorAll('img')]; pics.forEach(p => { p.loading = 'eager'; });
    Promise.race([Promise.all(pics.map(p => p.decode().catch(() => {}))), new Promise(r => setTimeout(r, 6000))]).then(() => window.print());
  };
  addEventListener('afterprint', () => { if (printing) { printing = false; renderDay(); } });
  $('export').onclick = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ schema: 3, n, key, states }, null, 1)], { type: 'application/json' }));
    a.download = 'vacanze-2027-piano.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('import').onclick = () => $('importFile').click();
  $('importFile').onchange = async e => {
    try { const x = JSON.parse(await e.target.files[0].text()); restore(x); setTrip(x.key === 'JP' ? 'JP' : 'AZ'); }
    catch (err) { alert('Non riesco a leggere questo piano: ' + err.message + '. Usate un file scaricato da questa pagina.'); }
    e.target.value = '';
  };
  $('reset').onclick = () => { if (confirm(`Tornare ai valori iniziali per ${key === 'AZ' ? 'le Azzorre' : 'il Giappone'}?`)) { states[key] = initial(key); setTrip(key, cur); } };
  addEventListener('hashchange', fromHash);

  if (!fromHash()) setTrip(key);
  document.documentElement.dataset.ready = '1';
})();
