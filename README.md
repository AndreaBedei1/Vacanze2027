# Vacanze 2027: Azzorre o Giappone?

Il programma dei due viaggi, giorno per giorno, con mappa, orari indicativi, costi, trekking, dove mangiare e alternative in caso di pioggia.

Online: https://andreabedei1.github.io/Vacanze2027/

Per aprirlo sul computer scaricate la cartella intera e fate doppio clic su `index.html`. Non serve installare niente. La mappa ha bisogno di internet; senza rete restano le coste e i punti.

## Come modificarlo

- `assets/js/data.js`: tutti i contenuti (giorni, attività, tratte, ristoranti, alloggi, voli).
- `assets/js/app.js`: la pagina e i calcoli dei costi.
- `assets/js/map.js`: la mappa.
- `assets/css/style.css`: l'aspetto.
- `assets/img/`: le foto, in due misure (`<id>.webp` e `<id>-s.webp`). L'id è quello dell'attività.

Le scelte fatte nella pagina (attività, prezzi, alloggi, volo) restano nel browser di chi le fa. Per passarle ad altri si usa "Scarica il piano".

Dopo ogni push su `main` il sito si aggiorna in un paio di minuti.

## Decisioni

- Mappa con MapLibre e OpenFreeMap: i server di OpenStreetMap rifiutano le pagine aperte da file locale e CARTO ora chiede una chiave.
- Script normali, senza moduli né `fetch`, così la pagina funziona anche con doppio clic.
- Prezzi e orari sono stati cercati a fine dicembre 2026. Quelli segnati "stima" o "indicativo" vanno ricontrollati prima di prenotare.

## Licenze

- Foto: Wikimedia Commons, con autore e licenza sotto ogni foto e nell'elenco in fondo alla pagina.
- Mappa: © OpenStreetMap, © OpenMapTiles, OpenFreeMap. Coste: Natural Earth.
- MapLibre GL JS (BSD 3), Mona Sans (SIL OFL 1.1), icone Lucide (ISC). I testi delle licenze sono accanto ai file.
