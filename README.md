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

Il sito online esce dal ramo `gh-pages`. Per pubblicare una modifica, dopo il commit:

```
git push origin main main:gh-pages
```

Dopo uno o due minuti il sito è aggiornato.

## Giri e soste

In ogni giornata `acts` contiene le tappe in ordine di visita. Gli ID sono stabili perché servono anche a recuperare le scelte salvate. Ogni gruppo in `outings` elenca in `ids` le schede da mostrare lungo il giro. Una tappa deve comparire in un solo gruppo. Le altre mantengono le schede originali con le foto. In `route` si possono mescolare ID e nomi di luoghi per aprire l’itinerario proposto in Google Maps, con un massimo di cinque punti. I numeri sulla mappa del sito seguono le scelte del gruppo. Le distanze sono stime del giro proposto.

- Il giorno 4 in Giappone comprende il Palazzo imperiale di Tokyo e i Giardini Orientali. Controllate il calendario e il permesso prima del viaggio.
- Il giorno 9 alle Azzorre permette di scegliere i quad al posto della passeggiata. Le tappe in `replaces` restano salvate e tornano nel piano quando togliete i quad. La quota per un mezzo condiviso va confermata con il fornitore.

## Decisioni

- Mappa con MapLibre e OpenFreeMap: i server di OpenStreetMap rifiutano le pagine aperte da file locale e CARTO ora chiede una chiave.
- Script normali, senza moduli né `fetch`, così la pagina funziona anche con doppio clic.
- Prezzi e orari sono stati cercati a fine dicembre 2026. Quelli segnati "stima" o "indicativo" vanno ricontrollati prima di prenotare.

## Verifiche fatte il 30 dicembre 2026

- Con doppio clic: tutti i 25 giorni, mappa, schede, conti, alloggi e vista da telefono. La stampa è provata su un giorno.
- Online: tutti i file rispondono, la mappa si carica, si può scaricare e ricaricare il piano.
- Senza rete la mappa mostra coste, tappe e percorso.
- Link esterni: rispondono, tranne i siti del governo delle Azzorre, che bloccano i controlli automatici.

## Da fare prima di prenotare

- Controllare le coincidenze SAS a Copenaghen per il Giappone: con gli orari 2026 serviva una notte di scalo.
- Ricontrollare orari 2027 di treni, traghetti e voli interni, e i prezzi segnati come stima.

## Licenze

- Foto: Wikimedia Commons, con autore e licenza sotto ogni foto e nell'elenco in fondo alla pagina.
- Mappa: © OpenStreetMap, © OpenMapTiles, OpenFreeMap. Coste: Natural Earth.
- MapLibre GL JS (BSD 3), Mona Sans (SIL OFL 1.1), icone Lucide (ISC). I testi sono in `assets/vendor` e `assets/fonts`.
