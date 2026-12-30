// Tutti i contenuti del sito: giornate, tratte, attività, ristoranti, alloggi e voli.
// Per cambiare un testo o un prezzo basta modificare la riga e salvare.
window.TRIPS = {
 "AZ": {
  "title": "Tre isole in dieci giorni",
  "when": "21–30 settembre",
  "pitch": "Tre isole, vulcani da salire a piedi, balene e terme nell’oceano.",
  "note": "São Miguel, Faial e Pico, con nove notti e due voli interni. Servono due auto, noleggiate isola per isola. Si parte da Linate e si torna a Bergamo.",
  "flight": 248,
  "transport": 190,
  "food": 200,
  "italy": 55,
  "reserve": 90,
  "extra": 0,
  "car": 440,
  "carSeats": 4,
  "fit": [9, 9],
  "costNotes": ["Voli interni e traghetto: circa 88 € a tratta per i due voli SATA e 8,20 € per il traghetto da Horta a Madalena.", "Auto: circa 440 € a vettura per tutto il viaggio, con benzina e coperture. A settembre la media è sui 22 € al giorno a São Miguel e 45 € a Pico.", "Mangiare: 20 € al giorno, tra spesa, pranzi al sacco e trattorie.", "A São Miguel si paga sul posto la tassa di soggiorno: 2 € a notte a testa, di norma per un massimo di tre notti. Non è nel totale."],
  "stays": [
   {"name": "Ponta Delgada", "lat": 37.7402, "lng": -25.6686, "nights": 4, "day": 0},
   {"name": "Horta", "lat": 38.5349, "lng": -28.6259, "nights": 1, "day": 4},
   {"name": "Madalena", "anchor": "top", "lat": 38.5356, "lng": -28.5267, "nights": 3, "day": 5},
   {"name": "Ponta Delgada", "lat": 37.7402, "lng": -25.6686, "nights": 1, "day": 8}
  ],
  "days": [
   {
    "date": "2027-09-21",
    "title": "Arrivo a São Miguel",
    "base": "Ponta Delgada",
    "plan": "Dopo il volo via Lisbona, ritirate le due auto e fate la spesa. Lasciatele in centro per il primo giro, dal forte alla marina. Se atterrate tardi, recuperate il mercato il 29.",
    "walk": "3–6 km",
    "km": 6.0,
    "cover": "AZ-0-0",
    "acts": [
     {"id": "AZ-0-forte", "name": "Forte de São Brás", "lat": 37.73627, "lng": -25.67274, "desc": "Partite dal lato del porto. Seguite il profilo dei bastioni neri fino alla piazza. Bastano 15 minuti per gli esterni. Il museo militare è a parte.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitazores.com/explorar/castle-of-st-blaise", "official": true, "q": "Forte de São Brás, Ponta Delgada"},
     {"id": "AZ-0-campo", "name": "Campo de São Francisco", "lat": 37.73819, "lng": -25.6733, "desc": "Attraversate la piazza alberata fino alla facciata del convento da Esperança. Se la cappella è aperta, cercate gli azulejos del coro. Calcolate 20 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/it/NR/exeres/6F3C8D6B-33F2-4240-9E84-29F31C902982", "official": true, "q": "Campo de São Francisco, Ponta Delgada"},
     {"id": "AZ-0-0", "name": "Portas da Cidade", "lat": 37.7392, "lng": -25.6695, "desc": "I tre archi simbolo di Ponta Delgada, nel centro storico vicino al lungomare.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitazores.com/en/explore/portas-da-cidade", "official": true, "q": "Portas da Cidade, Ponta Delgada"},
     {"id": "AZ-0-matriz", "name": "Igreja de São Sebastião", "lat": 37.74008, "lng": -25.6682, "desc": "Dopo i tre archi delle Portas da Cidade, girate intorno alla chiesa per confrontare i portali in pietra lavica e la torre dell’orologio. Circa 15 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/it/NR/exeres/899CE79B-7734-458F-AFFA-3CD58C9003CA", "official": true, "q": "Igreja Matriz de São Sebastião, Ponta Delgada"},
     {"id": "AZ-0-1", "name": "Mercado da Graça", "lat": 37.7428, "lng": -25.6653, "desc": "Mercato coperto con ananas, formaggi e tè. Chiude nel tardo pomeriggio.", "price": 0, "mode": "Condizionata", "on": true, "url": "https://byacores.com/en/?p=36912", "official": false},
     {"id": "AZ-0-2", "name": "Portas do Mar", "lat": 37.73863, "lng": -25.66268, "desc": "Lungomare e marina, con i ristoranti. Da qui partono le uscite per i cetacei.", "price": 0, "mode": "Base", "on": true, "url": "https://mi.visitazores.com/en/venues/portas-do-mar", "official": true, "q": "Portas do Mar, Ponta Delgada"},
     {"id": "AZ-0-3", "name": "Praia do Pópulo", "lat": 37.7497, "lng": -25.6146, "desc": "Spiaggia vicino alla città, per un primo bagno se si arriva presto e il mare è calmo.", "price": 0, "mode": "Condizionata", "on": false, "url": "https://www.visitazores.com/en", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Milano Linate (LIN)", "to": "Lisbona (LIS)", "mode": "volo", "dur": "circa 2h55", "cost": "nel biglietto A/R", "per": "persona", "status": "da confermare", "note": "Nessun diretto per le Azzorre: scalo a Lisbona. Sulla LIN–LIS risulta oggi solo easyJet; TAP indica Malpensa. Orari settembre 2027 non pubblicati.", "url": "https://www.flightconnections.com/flights-from-lin-to-lis"},
     {"from": "Lisbona (LIS)", "to": "Ponta Delgada (PDL)", "mode": "volo", "dur": "circa 2h35", "cost": "nel biglietto A/R", "per": "persona", "status": "da confermare", "note": "TAP e Azores Airlines, circa 7 voli al giorno in totale (orario inverno 2026/27). Azzorre: 2 ore indietro rispetto all’Italia.", "url": "https://www.flightconnections.com/flights-from-lis-to-pdl"},
     {"from": "Aeroporto PDL", "to": "Ponta Delgada centro", "mode": "auto", "dur": "10 min", "km": 3.3, "cost": "0,5 € di benzina", "eur": 0.5, "status": "ufficiale", "note": "Ritiro delle due auto in aeroporto: prevedere 45–60 min. Molti banchi chiudono fra le 20:00 e le 23:00.", "url": "https://www.discovercars.com/it/portugal-azores-islands/ponta-delgada/pdl"}
    ],
    "treks": [],
    "food": [
     {"type": "ristorante", "name": "Quinta dos Açores", "place": "Ponta Delgada – Parque Urbano", "meal": "cena", "what": "Hamburger, insalate e gelati dell’azienda agricola; ampio, comodo per sette, orario continuato", "price": "pasto sotto i 15 €", "closed": "aperto tutti i giorni; mar 11:30–22", "url": "https://www.quintadosacores.com/restaurante-sao-miguel/", "sure": false, "lat": 37.757584, "lng": -25.664141},
     {"type": "ristorante", "name": "Supléxio", "place": "Ponta Delgada – centro", "meal": "cena", "what": "Hamburger artigianali con patatine o insalata e birre artigianali; si riempie presto", "price": "burger e patatine 10–12 €", "closed": "chiuso domenica e lunedì", "url": "https://wanderlog.com/place/details/1655650", "sure": false, "lat": 37.74261, "lng": -25.669157},
     {"type": "supermercato", "name": "Continente Modelo Ponta Delgada", "place": "Rua da Juventude 38", "meal": "spesa", "what": "Il più pratico appena ritirata l’auto: grande e aperto fino a tardi", "price": "", "closed": "tutti i giorni 8:30–22", "url": "https://feed.continente.pt/lojas/continente-modelo-ponta-delgada", "sure": false, "lat": 37.747914, "lng": -25.675847}
    ],
    "rain": [
     {"title": "Serre di ananas Arruda", "desc": "Al posto della passeggiata sul lungomare o di Praia do Pópulo: serre coperte di ananas e bottega con assaggio, a pochi minuti dal centro.", "price": "gratis", "closed": "aprile–settembre 9–20, tutti i giorni", "url": "https://www.ananasesarruda.com/en/", "lat": 37.763119, "lng": -25.641261}
    ],
    "outings": [
     {"title": "Dai bastioni al porto", "time": "Dopo il check-in · 1 h 15", "dist": "2–3 km", "note": "Se il mercato è già chiuso, da São Sebastião scendete direttamente verso le barche di Portas do Mar. Per la cena tornate dai vicoli del centro.", "ids": ["AZ-0-forte", "AZ-0-campo", "AZ-0-matriz"], "route": ["AZ-0-forte", "AZ-0-campo", "AZ-0-0", "AZ-0-matriz", "AZ-0-2"]}
    ]
   },
   {
    "date": "2027-09-22",
    "title": "Sete Cidades e la costa ovest",
    "base": "Ponta Delgada",
    "plan": "Il PR03 scende da Vista do Rei al paese di Sete Cidades. Lasciate un’auto all’arrivo e recuperate l’altra prima di pranzo. Nel pomeriggio camminate lungo la costa di Mosteiros, poi puntate su Ferraria.",
    "walk": "10–15 km",
    "km": 15.0,
    "cover": "AZ-1-0",
    "acts": [
     {"id": "AZ-1-grota", "name": "Lagoa do Canário e Grota do Inferno", "lat": 37.84294, "lng": -25.76333, "desc": "Con cielo limpido, anticipate la partenza da Ponta Delgada alle 07:30. Dal parcheggio del Canário seguite a piedi la segnaletica del belvedere e tornate per la stessa via. Riservate 60–75 minuti, poi riprendete le auto per Vista do Rei.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://byacores.com/miradouro-da-grota-do-inferno-sao-miguel-acores/", "official": false, "q": "Miradouro da Boca do Inferno, São Miguel"},
     {"id": "AZ-1-0", "name": "Vista do Rei e sentiero del cratere", "lat": 37.83923, "lng": -25.79477, "desc": "Il belvedere più famoso dell’isola. Da qui parte il sentiero PR03SMI che scende in paese lungo il bordo del cratere.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/vista-do-rei", "official": false},
     {"id": "AZ-1-1", "name": "Sete Cidades", "lat": 37.8625, "lng": -25.7958, "desc": "Il paese in fondo al cratere, tra la laguna blu e quella verde.", "price": 0, "mode": "Base", "on": true, "url": "https://parquesnaturais.azores.gov.pt/pt/parques/9/areasprotegidas/122", "official": true, "q": "Sete Cidades, Ponta Delgada"},
     {"id": "AZ-1-nicolau", "name": "Viale di São Nicolau", "lat": 37.86276, "lng": -25.79812, "desc": "Al termine del sentiero attraversate il viale alberato della chiesa e raggiungete la riva della Lagoa Azul per il pranzo al sacco. Circa 25 minuti oltre alla pausa.", "price": 0, "mode": "Base", "on": true, "url": "https://www.stnicholascenter.org/gazetteer/3291/", "official": false, "q": "Igreja de São Nicolau, Sete Cidades"},
     {"id": "AZ-1-4", "name": "Kayak Sete Cidades", "lat": 37.863, "lng": -25.79, "desc": "Noleggio kayak o canoa sul lago, circa 20 € a persona per un’ora. Prezzo da riconfermare.", "price": 20, "mode": "Facoltativa", "on": false, "url": "https://www.expedia.com/things-to-do/sao-miguel-island-sete-cidades-kayak-rental.a4756469.activity-details", "official": false},
     {"id": "AZ-1-2", "name": "Mosteiros", "lat": 37.8877, "lng": -25.8238, "desc": "Spiaggia nera davanti ai faraglioni e piscine naturali. Bagno solo con mare calmo.", "price": 0, "mode": "Condizionata", "on": true, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false, "q": "Praia dos Mosteiros, São Miguel"},
     {"id": "AZ-1-pocas", "name": "Poças Sul dos Mosteiros", "lat": 37.89596, "lng": -25.82253, "desc": "Dalla spiaggia dei faraglioni risalite il lungomare fino alle vasche nella lava. Tornate alle auto per la stessa strada. Se ci sono onde restate sul lungomare, lontano dalle rocce.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitazores.com/en/explore/sul-mosteiros-tidal-pools", "official": true, "q": "Poças Sul, Mosteiros, São Miguel"},
     {"id": "AZ-1-escalvado", "name": "Miradouro do Escalvado", "lat": 37.87123, "lng": -25.84144, "desc": "Fermata di 10–15 minuti in auto fra Mosteiros e Ferraria. Dall’alto si distinguono i faraglioni e la punta di lava dove sgorga l’acqua calda. Saltatela se rischiate di perdere la bassa marea.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://viewpoints.azores.gov.pt/viewpoint/41?lang=pt", "official": true, "q": "Miradouro do Escalvado, São Miguel", "links": [["Guida al belvedere", "https://www.allaboutportugal.pt/en/ponta-delgada/gardens/miradouro-do-escalvado"]]},
     {"id": "AZ-1-3", "name": "Ponta da Ferraria", "lat": 37.8608, "lng": -25.8525, "desc": "Sorgente termale che scalda l’oceano tra le rocce. Si entra solo con bassa marea e poche onde.", "price": 0, "mode": "Condizionata", "on": true, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Ponta Delgada", "to": "Miradouro da Vista do Rei", "mode": "auto", "dep": "09:00", "arr": "09:30", "dur": "30 min", "km": 19.9, "cost": "2 € di benzina", "eur": 2.0, "status": "ufficiale"},
     {"from": "Vista do Rei", "to": "Sete Cidades e ritorno (navetta auto)", "mode": "auto", "dep": "09:30", "arr": "10:05", "dur": "35 min", "km": 16.4, "cost": "1,5 € di benzina", "eur": 1.5, "status": "ufficiale", "note": "I due autisti lasciano un’auto in paese e risalgono con l’altra: il sentiero è lineare."},
     {"from": "Vista do Rei", "to": "Sete Cidades", "mode": "piedi", "dep": "10:10", "arr": "12:30", "dur": "2h + soste", "km": 7.5, "cost": "gratis", "eur": 0, "per": "persona", "status": "ufficiale", "note": "Sentiero PR03SMI: durata ufficiale 2h, orari indicativi.", "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/vista-do-rei"},
     {"from": "Sete Cidades", "to": "Vista do Rei e ritorno (recupero auto)", "mode": "auto", "dep": "12:30", "arr": "13:05", "dur": "35 min", "km": 16.4, "cost": "1,5 € di benzina", "eur": 1.5, "status": "ufficiale", "note": "Solo gli autisti; gli altri possono iniziare il pranzo in paese."},
     {"from": "Sete Cidades", "to": "Mosteiros", "mode": "auto", "dep": "14:30", "arr": "14:50", "dur": "20 min", "km": 10.2, "cost": "1 € di benzina", "eur": 1.0, "status": "ufficiale"},
     {"from": "Mosteiros", "to": "Ponta da Ferraria", "mode": "auto", "dep": "16:15", "arr": "16:35", "dur": "20 min", "km": 8.0, "cost": "1 € di benzina", "eur": 1.0, "status": "ufficiale", "note": "Bagno termale solo con bassa marea e mare calmo: se serve, invertire con Mosteiros."},
     {"from": "Ponta da Ferraria", "to": "Ponta Delgada", "mode": "auto", "dep": "18:00", "arr": "18:45", "dur": "45 min", "km": 25.2, "cost": "2,5 € di benzina", "eur": 2.5, "status": "ufficiale"}
    ],
    "treks": [
     {"name": "Vista do Rei – Sete Cidades (PR03SMI)", "km": 7.5, "dur": "2h", "gain": 95, "loss": 390, "max": 565, "level": "facile", "shape": "lineare", "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/vista-do-rei"}
    ],
    "food": [
     {"type": "ristorante", "name": "O Raião", "place": "Candelária, strada per Ginetes", "meal": "pranzo", "what": "Buffet casalingo di carne e pesce al forno, a volontà; comodo per Ferraria", "price": "buffet circa 13 €, bevande escluse", "closed": "chiuso lun, mar e ven; mer 11:45–15:30", "url": "https://wanderlog.com/place/details/2233090/restaurante-o-raio", "sure": false, "lat": 37.822226, "lng": -25.810448},
     {"type": "ristorante", "name": "Lagoa Azul", "place": "Sete Cidades, in paese", "meal": "pranzo", "what": "Buffet di piatti casalinghi all’arrivo del sentiero PR03SMI", "price": "buffet circa 18–19 €, dolci esclusi", "closed": "mer 12–15 e 19–21", "url": "https://wanderlog.com/place/details/3226/lagoa-azul-restaurant", "sure": false, "lat": 37.861056, "lng": -25.794023},
     {"type": "supermercato", "name": "Pingo Doce São Gonçalo", "place": "Ponta Delgada, Rua de São Gonçalo 223", "meal": "spesa", "what": "Per cena in appartamento e pranzo al sacco del giorno dopo", "price": "", "closed": "tutti i giorni 8:30–22", "url": "https://wanderlog.com/place/details/2561450/pingo-doce-s%C3%A3o-gon%C3%A7alo", "sure": false, "lat": 37.752338, "lng": -25.656822}
    ],
    "rain": [
     {"title": "Gruta do Carvão", "desc": "Tunnel lavico guidato a Ponta Delgada, al posto del PR03SMI se il cratere è nella nebbia. Prenotare: posti limitati, visite alle 10:30, 11:30, 14:30, 15:30 e 16:30.", "price": "11 €", "closed": "tutti i giorni 10–12:30 e 14–18", "url": "https://byacores.com/en/carvao-cave/", "lat": 37.748164, "lng": -25.687068},
     {"title": "Expolab, Lagoa", "desc": "Centro di scienza interattivo al coperto, a circa 10 km da Ponta Delgada: sostituisce Mosteiros e Ferraria con mare mosso.", "price": "", "closed": "mar–ven 10–17; weekend da verificare", "url": "https://www.visitazores.com/it/esplorare/expolab", "lat": 37.74959, "lng": -25.579275}
    ],
    "outings": [
     {"title": "Dal cratere alla costa", "time": "Prima del sentiero e a pranzo", "dist": "Fino a 3 km in più", "note": "La Grota richiede una partenza anticipata. Con nebbia sul crinale tenete l’orario di partenza delle 09:00 e fate soltanto la sosta in paese.", "ids": ["AZ-1-grota", "AZ-1-nicolau"]},
     {"title": "Il lungomare di Mosteiros", "time": "14:50–16:10", "dist": "2–3 km A/R", "note": "Lasciate le auto alla spiaggia. Il link porta alle piscine, poi si torna indietro. La deviazione per Escalvado è in auto e sposta di un quarto d’ora l’arrivo a Ferraria.", "ids": ["AZ-1-pocas", "AZ-1-escalvado"], "route": ["AZ-1-2", "AZ-1-pocas"]}
    ]
   },
   {
    "date": "2027-09-23",
    "title": "Cetacei, Lagoa do Fogo e terme",
    "base": "Ponta Delgada",
    "plan": "Dopo i cetacei, salite in navetta alla Lagoa do Fogo se sono confermate le limitazioni estive. Prenotate le terme nel pomeriggio e tenetevi l’ultima luce per una passeggiata a Ribeira Grande.",
    "walk": "5–11 km",
    "km": 11.0,
    "cover": "AZ-2-2",
    "acts": [
     {"id": "AZ-2-0", "name": "Uscita per vedere i cetacei", "lat": 37.7383, "lng": -25.6621, "desc": "Uscita di circa 3 ore da Portas do Mar, 74,20 €. Sconto del 10% prenotando 30 giorni prima con il codice EARLYBIRD; cancellazione gratuita fino a 48 ore prima.", "price": 74.2, "mode": "Base", "on": true, "url": "https://www.futurismo.pt/tours/whale-watching-in-ponta-delgada-sao-miguel-azores/", "official": true, "group": "whale"},
     {"id": "AZ-2-1", "name": "Sentiero dalla costa a Lagoa do Fogo", "lat": 37.7322, "lng": -25.4698, "desc": "Sentiero dalla costa sud al lago, 10,2 km A/R in circa 4h. Al posto della gita cetacei, non in aggiunta.", "price": 0, "mode": "Alternativa", "on": false, "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/lagoa-do-fogo", "official": true, "group": "whale"},
     {"id": "AZ-2-2", "name": "Lagoa do Fogo", "lat": 37.759, "lng": -25.473, "desc": "Belvedere sul lago vulcanico, accesso con navetta da Caldeira Velha (5 € a persona, 9–19). Nel 2026 il servizio è durato dal 1 agosto al 30 settembre: ricontrollare le date 2027. Vietato il bagno nel lago.", "price": 5, "mode": "Base", "on": true, "url": "https://azoresgetaways.com/en-ca/destination/azores/sao-miguel/lagoa-do-fogo", "official": false},
     {"id": "AZ-2-3", "name": "Caldeira Velha", "lat": 37.7829, "lng": -25.4986, "desc": "Vasche termali nella foresta, 10 €. Turni di 1h30 da prenotare online entro il giorno prima; a settembre aperto 9:00–20:30.", "price": 10, "mode": "Base", "on": true, "url": "https://byacores.com/en/caldeira-velha/", "official": false},
     {"id": "AZ-2-5", "name": "Salto do Cabrito", "lat": 37.7962, "lng": -25.4943, "desc": "Cascata raggiungibile con l’anello PRC29SMI: 8,6 km, 3h, con scale ripide. Alternativa a spiaggia o terme.", "price": 0, "mode": "Alternativa", "on": false, "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/caldeiras-da-ribeira-grande-salto-do-cabrito", "official": true},
     {"id": "AZ-2-igreja", "name": "Igreja do Espírito Santo", "lat": 37.8217, "lng": -25.5211, "desc": "Dalla piazza del municipio cercate la facciata barocca in pietra scura, detta anche Senhor dos Passos. Per questo orario prevedete di guardarla dall’esterno.", "price": 0, "mode": "Base", "on": true, "url": "https://www.ribeiragrande.pt/geo/igreja-do-espirito-santo/", "official": true, "q": "Igreja do Espírito Santo, Ribeira Grande, São Miguel", "links": [["Visit Portugal", "https://www.visitportugal.com/pt-pt/NR/exeres/5CB323CC-39B0-4B49-92AE-2FA5B33930EF"]]},
     {"id": "AZ-2-ponte", "name": "Ponte dos Oito Arcos", "lat": 37.8232, "lng": -25.5218, "desc": "Scendete nel giardino sul torrente per vedere la fila degli archi dal basso. Da qui seguite le strade verso la foce, con le case del centro alle spalle.", "price": 0, "mode": "Base", "on": true, "url": "https://www.ribeiragrande.pt/geo/ponte-dos-8-arcos/", "official": true, "q": "Ponte dos Oito Arcos, Ribeira Grande, São Miguel", "links": [["Storia del ponte", "https://www.allaboutportugal.pt/pt/ribeira-grande/monumentos/ponte-da-ribeira-grande"]]},
     {"id": "AZ-2-verde", "name": "Praia do Monte Verde", "lat": 37.82298, "lng": -25.5278, "desc": "Camminate lungo la spiaggia nera per vedere i surfisti, poi rientrate in centro per cena. Se è già buio o il mare è mosso, limitatevi al ponte.", "price": 0, "mode": "Base", "on": true, "url": "https://www.ribeiragrande.pt/en/geo/praia-do-monte-verde/", "official": true, "q": "Praia do Monte Verde, Ribeira Grande, Açores", "links": [["Guida in italiano", "https://byacores.com/it/luoghi-da-visitare-a-ribeira-grande-isola-di-sao-miguel/"]]},
     {"id": "AZ-2-4", "name": "Praia de Santa Bárbara", "lat": 37.8167, "lng": -25.5488, "desc": "Lunga spiaggia da surf sulla costa nord. Fare il bagno solo dove lo permettono le bandiere.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Ponta Delgada centro", "to": "Portas do Mar (whale watching)", "mode": "piedi", "dep": "08:15", "arr": "08:25", "dur": "10 min", "km": 0.8, "cost": "gratis", "eur": 0, "per": "persona", "status": "stima", "note": "Tour di circa 3 ore, briefing incluso. Orario di check-in da leggere sulla prenotazione.", "url": "https://www.futurismo.pt/tours/whale-watching-in-ponta-delgada-sao-miguel-azores/"},
     {"from": "Ponta Delgada", "to": "Caldeira Velha", "mode": "auto", "dep": "13:00", "arr": "13:35", "dur": "35 min", "km": 23.9, "cost": "2,5 € di benzina", "eur": 2.5, "status": "ufficiale", "note": "Arrivare da Ribeira Grande (nord). Parcheggio limitato."},
     {"from": "Caldeira Velha", "to": "Lagoa do Fogo (Bela Vista, Pico da Barrosa, belvedere)", "mode": "bus", "dep": "14:00", "arr": "16:00", "dur": "giro circa 60 min + soste", "cost": "5 € a persona", "eur": 5, "per": "persona", "status": "da confermare", "note": "Navetta obbligatoria: fra Caldeira Velha e Casa da Água le auto a noleggio non passano (regole 2025: 9–19, ogni 30 min; 2026: 1 agosto–30 settembre). Date 2027 non pubblicate.", "url": "https://jornalacores9.pt/2025/06/12/acesso-a-lagoa-do-fogo-nos-acores-em-autocarro-retomado-no-domingo/"},
     {"from": "Caldeira Velha", "to": "Ribeira Grande", "mode": "auto", "dep": "18:15", "arr": "18:35", "dur": "20 min", "cost": "nel budget auto", "status": "stima", "note": "Dopo il turno termale delle 16:30. Per rientrare subito a Ponta Delgada calcolate circa 35 minuti in tutto."},
     {"from": "Ribeira Grande", "to": "Ponta Delgada", "mode": "auto", "dep": "19:45", "arr": "20:15", "dur": "30 min", "cost": "nel budget auto", "status": "stima", "note": "Partenza più tardi se cenate a Ribeira Grande."}
    ],
    "treks": [
     {"name": "Praia – Lagoa do Fogo (PR02SMI)", "km": 10.2, "dur": "4h", "gain": 410, "loss": 410, "max": 580, "level": "medio", "shape": "A/R", "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/lagoa-do-fogo", "note": "Si parte dalla costa sud: evita la navetta."},
     {"name": "Caldeiras da Ribeira Grande – Salto do Cabrito (PRC29SMI)", "km": 8.6, "dur": "3h", "gain": 250, "loss": 250, "max": 320, "level": "medio", "shape": "anello", "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/caldeiras-da-ribeira-grande-salto-do-cabrito"}
    ],
    "food": [
     {"type": "ristorante", "name": "Mané Cigano (Cervejaria Sardinha)", "place": "Ponta Delgada, zona Calheta", "meal": "pranzo", "what": "Chicharros fritti e spezzatino, vicino all’imbarco cetacei. Arrivare a mezzogiorno, portare contanti", "price": "piatti circa 10–11 €", "closed": "chiuso domenica; solo pranzo 12–15", "url": "https://wanderlog.com/place/details/474569", "sure": false, "lat": 37.742246, "lng": -25.659669},
     {"type": "ristorante", "name": "Restaurante da Associação Agrícola", "place": "Santana, Rabo de Peixe", "meal": "cena", "what": "Bistecca azzorriana degli allevatori, sulla via di ritorno dalla costa nord", "price": "bistecca 200 g da 15 €, contorni 2,50 €", "closed": "aperto tutti i giorni 12–22", "url": "https://restauranteaasm.com/menu/", "sure": true, "lat": 37.808853, "lng": -25.5653, "menu": true},
     {"type": "supermercato", "name": "Continente Modelo Ribeira Grande", "place": "Rua Adolfo Coutinho de Medeiros", "meal": "spesa", "what": "Vicino a Caldeira Velha e Santa Bárbara, prima di rientrare", "price": "", "closed": "lun–sab 8:30–21, dom fino alle 20", "url": "https://feed.continente.pt/lojas/continente-modelo-ribeira-grande", "sure": false, "lat": 37.820758, "lng": -25.527366}
    ],
    "rain": [
     {"title": "Arquipélago – Centro de Artes", "desc": "Mostre d’arte contemporanea in un’ex fabbrica di Ribeira Grande: al posto di Lagoa do Fogo in nebbia. Caldeira Velha resta piacevole anche sotto la pioggia leggera.", "price": "", "closed": "chiuso lunedì; mar–dom 10–18", "url": "https://www.timeout.pt/lisboa/pt/museus/arquipelago", "lat": 37.818946, "lng": -25.529076}
    ],
    "outings": [
     {"title": "Ribeira Grande fino all’oceano", "time": "18:35–19:40", "dist": "2–3 km", "note": "Parcheggiate in centro e tornate a piedi alla stessa piazza. Se scegliete il sentiero del Cabrito o Santa Bárbara, rinunciate alla passeggiata serale.", "ids": ["AZ-2-igreja", "AZ-2-ponte", "AZ-2-verde"], "route": ["AZ-2-igreja", "AZ-2-ponte", "AZ-2-verde", "Câmara Municipal da Ribeira Grande, Açores"]}
    ]
   },
   {
    "date": "2027-09-24",
    "title": "Furnas, il paese che fuma",
    "base": "Ponta Delgada",
    "plan": "Sul giro del lago cercate la cappella neogotica e, sul lato opposto, le pentole del cozido. Pranzo in paese e bagno a Terra Nostra entro le 16:30. Sulla via del ritorno scegliete tra il panorama dal Pico do Ferro e il tè a Gorreana.",
    "walk": "6–13 km",
    "km": 13.0,
    "cover": "AZ-3-2",
    "acts": [
     {"id": "AZ-3-0", "name": "Lagoa das Furnas", "lat": 37.7571, "lng": -25.3293, "desc": "Anello PRC06SMI di 9,4 km, circa 3h, facile, con partenza dal paese di Furnas. Si può percorrere solo la sponda delle caldeiras.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/furnas", "official": true},
     {"id": "AZ-3-capela", "name": "Capela de Nossa Senhora das Vitórias", "lat": 37.75024, "lng": -25.33071, "desc": "Sulla riva sud cercate la guglia fra gli alberi. Fermatevi 10 minuti sul percorso pubblico. Il giardino privato e l’ingresso alla cappella sono esclusi.", "price": 0, "mode": "Condizionata", "on": true, "url": "https://www.visitazores.com/en/explore/nossa-senhora-das-vitorias-chapel", "official": true, "q": "Capela de Nossa Senhora das Vitórias, Lagoa das Furnas"},
     {"id": "AZ-3-1", "name": "Caldeiras das Furnas", "lat": 37.7672, "lng": -25.331, "desc": "Fumarole e pentole del cozido, estratte verso mezzogiorno. Ingresso circa 3 €, parcheggio da verificare.", "price": 3, "mode": "Base", "on": true, "url": "https://byacores.com/en/furnas-lagoon", "official": false},
     {"id": "AZ-3-4", "name": "Cozido das Furnas", "lat": 37.7743, "lng": -25.3092, "desc": "Lo stufato cotto per ore nel suolo vulcanico. Va ordinato il giorno prima; il prezzo è un extra rispetto ai pasti già contati.", "price": 8, "mode": "Facoltativa", "on": false, "url": "https://cardapio.menu/restaurants/furnas/snack-bar-tonys", "official": false},
     {"id": "AZ-3-2", "name": "Parque Terra Nostra", "lat": 37.7724, "lng": -25.3141, "desc": "Giardino botanico e piscina termale, ingresso 17 €. Aperto 10:30–16:30: entrare entro le 14:30. L’acqua ferrosa macchia i costumi chiari.", "price": 17, "mode": "Base", "on": true, "url": "https://www.parqueterranostra.com/en/faq/", "official": true, "group": "furnas"},
     {"id": "AZ-3-3", "name": "Poça da Dona Beija", "lat": 37.7691, "lng": -25.3188, "desc": "Vasche termali serali: 12 € fino alle 17:30, 16 € dalle 18:00, 14 € dalle 21:30. Permanenza massima 1h30, biglietto solo online e non rimborsabile. Aperto 8:30–23:00.", "price": 16, "mode": "Alternativa", "on": false, "url": "https://pocadadonabeija.com/en/information/", "official": true, "group": "furnas"},
     {"id": "AZ-3-5", "name": "Salto do Prego e Sanguinho", "lat": 37.7605, "lng": -25.1969, "desc": "Cascata e villaggio del Sanguinho, anello di 4,6 km. Sentiero chiuso a dicembre 2026: tenerlo solo se il sito ufficiale ne conferma la riapertura.", "price": 0, "mode": "Alternativa", "on": false, "url": "https://trails.visitazores.com/en/alerts", "official": true, "group": "furnas"},
     {"id": "AZ-3-6", "name": "Miradouro da Ponta do Sossego", "lat": 37.7992, "lng": -25.1458, "desc": "Belvedere fiorito sull’oceano, all’estremo est. È lontano: solo se avanza tempo.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false},
     {"id": "AZ-3-8", "name": "Ribeira dos Caldeirões", "lat": 37.8425, "lng": -25.2683, "desc": "Cascate e vecchi mulini nel nord-est. Prende il posto di una parte della giornata a Furnas.", "price": 0, "mode": "Alternativa", "on": false, "url": "https://www.visitazores.com/en", "official": false},
     {"id": "AZ-3-ferro", "name": "Miradouro do Pico do Ferro", "lat": 37.77153, "lng": -25.33434, "desc": "Salite in auto da Furnas e percorrete l’ultimo tratto a piedi. In 15 minuti potete ripercorrere con lo sguardo le rive del lago e riconoscere la zona delle fumarole.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://parquesnaturais.azores.gov.pt/pt/parques/9/poi/103", "official": true, "q": "Miradouro do Pico do Ferro, Furnas", "group": "rientro-furnas", "links": [["Guida al belvedere", "https://www.allaboutportugal.pt/pt/povoacao/jardins/miradouro-do-pico-do-ferro"]]},
     {"id": "AZ-3-7", "name": "Piantagione di tè Gorreana", "lat": 37.8184, "lng": -25.4024, "desc": "La fabbrica di tè più antica d’Europa ancora attiva: visita e assaggio gratuiti, con una passeggiata tra i filari.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://gorreana.pt/en/", "official": true, "group": "rientro-furnas"}
    ],
    "stops": [],
    "legs": [
     {"from": "Ponta Delgada", "to": "Furnas (Largo das Três Bicas)", "mode": "auto", "dep": "08:45", "arr": "09:35", "dur": "50 min", "km": 42.8, "cost": "4 € di benzina", "eur": 4.0, "status": "ufficiale", "note": "Partenza ufficiale dell’anello del lago: parcheggio all’ingresso del paese."},
     {"from": "Furnas", "to": "Anello del lago e caldeiras", "mode": "piedi", "dep": "09:40", "arr": "13:00", "dur": "3h + soste", "km": 9.4, "cost": "caldeiras circa 3 €", "eur": 0, "per": "persona", "status": "stima", "note": "Alle caldeiras verso mezzogiorno si vedono estrarre le pentole del cozido.", "url": "https://byacores.com/en/furnas-lagoon"},
     {"from": "Furnas centro", "to": "Parque Terra Nostra", "mode": "piedi", "dep": "14:00", "arr": "14:10", "dur": "10 min", "km": 0.7, "cost": "gratis", "eur": 0, "per": "persona", "status": "stima", "note": "Il parco chiude alle 16:30: entrare entro le 14:30 per avere due ore.", "url": "https://www.parqueterranostra.com/en/the-garden/what-you-need-to-know/visit-the-garden/"},
     {"from": "Furnas", "to": "Gorreana (facoltativo)", "mode": "auto", "dep": "16:40", "arr": "17:00", "dur": "20 min", "km": 13.1, "cost": "1,5 € di benzina", "eur": 1.5, "status": "ufficiale", "note": "Verificare l’orario di chiusura della fabbrica."},
     {"from": "Gorreana", "to": "Ponta Delgada", "mode": "auto", "dep": "17:45", "arr": "18:25", "dur": "40 min", "km": 31.1, "cost": "3 € di benzina", "eur": 3.0, "status": "ufficiale", "note": "Rientro diretto da Furnas: 44 km, circa 50 min."}
    ],
    "treks": [
     {"name": "Lagoa das Furnas (PRC06SMI)", "km": 9.4, "dur": "3h", "gain": 140, "loss": 140, "max": 330, "level": "facile", "shape": "anello", "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/furnas"},
     {"name": "Faial da Terra – Salto do Prego – Sanguinho (PRC09SMI)", "km": 4.6, "dur": "2h", "gain": 205, "loss": 205, "max": 270, "level": "medio", "shape": "anello", "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/sanguinho", "note": "CHIUSO sul sito ufficiale al 30/12/2026: non andarci senza riapertura confermata."}
    ],
    "food": [
     {"type": "ristorante", "name": "Tony’s", "place": "Furnas, Largo do Teatro", "meal": "pranzo", "what": "Cozido das Furnas cotto nelle fumarole; ordinarlo il giorno prima", "price": "cozido per due 20–25 €", "closed": "tutti i giorni, circa 12–21", "url": "https://cardapio.menu/restaurants/furnas/snack-bar-tonys", "sure": false, "lat": 37.773585, "lng": -25.311314},
     {"type": "ristorante", "name": "O Miroma", "place": "Furnas, centro", "meal": "pranzo", "what": "Alternativa a Tony’s: cozido, pesce e piatti vegetariani, cucina continuata", "price": "cozido circa 12–15 € a testa", "closed": "chiuso mercoledì; ven 12–21:30", "url": "https://miromarestaurante.eatbu.com/", "sure": false, "lat": 37.773467, "lng": -25.310118},
     {"type": "caffè", "name": "Bolos Lêvedos Glória Moniz", "place": "Furnas", "meal": "colazione", "what": "Bolos lêvedos appena fatti: colazione o scorta per i giorni dopo", "price": "bolo circa 1 €, prezzo vecchio", "closed": "tutti i giorni 9–20", "url": "https://wanderlog.com/place/details/1654825/bolos-l%C3%AAvedos-gl%C3%B3ria-moniz", "sure": false, "lat": 37.772129, "lng": -25.308256},
     {"type": "supermercato", "name": "Continente Modelo Lagoa", "place": "Lagoa, sulla via del rientro", "meal": "spesa", "what": "Ultima spesa rientrando da Furnas: poca roba, domani si vola", "price": "", "closed": "lun–sab 8:30–21", "url": "https://feed.continente.pt/lojas/continente-modelo-lagoa", "sure": false, "lat": 37.746251, "lng": -25.584666}
    ],
    "rain": [
     {"title": "Poça da Dona Beija", "desc": "Vasche termali calde, ottime con la pioggia: al posto del giro del lago o di Salto do Prego. Biglietti solo online, massimo 90 minuti.", "price": "12 € fino alle 17:30, 16 € dalle 18", "closed": "tutti i giorni 8:30–23, ultimo ingresso 21:30", "url": "https://byacores.com/en/?p=35267", "lat": 37.76943, "lng": -25.319638},
     {"title": "Fabbrica di tè Gorreana", "desc": "Visita alla fabbrica e assaggio di tè al coperto, al posto dei belvedere e dei sentieri dell’est. Senza prenotazione.", "price": "gratis", "closed": "orari da verificare, venerdì di norma aperta", "url": "https://gorreana.pt/pt/visite-gorreana", "lat": 37.818418, "lng": -25.402425}
    ],
    "outings": [
     {"title": "Lo stesso lago da due altezze", "time": "Mattino e dopo le 16:30", "dist": "Meno di 1 km extra", "note": "La cappella è lungo il giro completo. Se fate solo le fumarole è fuori mano. Per il belvedere riservate 40 minuti fra auto e sosta al posto di Gorreana.", "ids": ["AZ-3-capela", "AZ-3-ferro"]}
    ]
   },
   {
    "date": "2027-09-25",
    "title": "In volo verso Faial",
    "base": "Horta",
    "plan": "Dall’aeroporto andate a Horta e lasciate le auto. Dopo pranzo scendete dai giardini del centro alla marina dipinta e a Porto Pim. Tenete l’anello del Monte da Guia per il pomeriggio e la spiaggia per il rientro.",
    "walk": "7–11 km",
    "km": 11.0,
    "cover": "AZ-4-2",
    "acts": [
     {"id": "AZ-4-jardim", "name": "Jardim Florêncio Terra", "lat": 38.54173, "lng": -28.62644, "desc": "Cominciate dalla parte alta del giardino, fra alberi ombrosi e il chiosco della musica. In 15 minuti si scende verso le vie della città vecchia.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitazores.com/explorar/florencio-terra-garden", "official": true, "q": "Jardim Florêncio Terra, Horta, Faial"},
     {"id": "AZ-4-salvador", "name": "Igreja do Santíssimo Salvador", "lat": 38.53732, "lng": -28.6268, "desc": "Seguite la facciata dell’antico collegio dei gesuiti, oggi diviso fra chiesa, municipio e museo. Poi scendete al mare e cercate i disegni dei velisti. Circa 20 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitazores.com/en/explore/sao-salvador-church", "official": true, "q": "Igreja Matriz do Santíssimo Salvador, Horta, Faial"},
     {"id": "AZ-4-2", "name": "Marina di Horta", "lat": 38.5349, "lng": -28.6259, "desc": "I moli dipinti dai velisti che attraversano l’Atlantico: porta fortuna lasciare un disegno.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/destinos/acores/73818", "official": false},
     {"id": "AZ-4-cruz", "name": "Forte de Santa Cruz", "lat": 38.53167, "lng": -28.6265, "desc": "Sulla strada dalla marina a Porto Pim passate davanti alle mura del forte, oggi una pousada. Sosta esterna di 10 minuti con il Pico di fronte.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitazores.com/en/explore/holy-cross-fort", "official": true, "q": "Forte de Santa Cruz, Horta, Faial"},
     {"id": "AZ-4-portao", "name": "Portão do Mar de Porto Pim", "lat": 38.52639, "lng": -28.62851, "desc": "Passate sotto la porta fortificata che dà sulla baia. Da qui si raggiunge la sabbia e si imbocca l’anello Entre Montes.", "price": 0, "mode": "Base", "on": true, "url": "https://visitfaial.com/2021/08/07/city-walk-in-horta/", "official": false, "q": "Portão do Mar de Porto Pim, Horta, Faial"},
     {"id": "AZ-4-3", "name": "Monte da Guia", "lat": 38.52, "lng": -28.6262, "desc": "Anello panoramico sul promontorio vulcanico, con vista sul Pico dall’altra parte del canale.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/trails-azores/faial/entre-montes", "official": true},
     {"id": "AZ-4-4", "name": "Praia de Porto Pim", "lat": 38.5262, "lng": -28.6267, "desc": "Baia riparata di sabbia scura, a pochi minuti a piedi dal centro.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/destinos/acores/73818", "official": false},
     {"id": "AZ-4-espala", "name": "Miradouro da Espalamaca", "lat": 38.54618, "lng": -28.60416, "desc": "Se è limpido, dopo il rientro alle auto salite al belvedere di Nossa Senhora da Conceição. Si vede l’intera baia con le due colline appena percorse. Contate 40 minuti fra andata, sosta e ritorno.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://viewpoints.azores.gov.pt/viewpoint/115", "official": true, "q": "Miradouro de Nossa Senhora da Conceição, Espalamaca, Horta", "links": [["Visit Azores", "https://www.visitazores.com/en/explore/espalamaca-lookout"]]}
    ],
    "stops": [],
    "legs": [
     {"from": "Ponta Delgada", "to": "Aeroporto PDL", "mode": "auto", "dep": "08:00", "arr": "08:10", "dur": "10 min", "km": 3.7, "cost": "0,5 € di benzina", "eur": 0.5, "status": "ufficiale", "note": "Riconsegna auto e check-in: essere al banco circa 90 min prima."},
     {"from": "Ponta Delgada (PDL)", "to": "Horta (HOR)", "mode": "volo", "dep": "10:15", "arr": "11:15", "dur": "55–60 min", "km": 277, "cost": "80–95 € a persona", "eur": 88, "per": "persona", "status": "da confermare", "note": "SATA Air Açores, in media 2 voli al giorno; partenze osservate fra 8:15 e 17:00 (orario 2026). Inclusi 8 kg a mano e 23 kg in stiva.", "url": "https://www.flightconnections.com/flights-from-pdl-to-hor"},
     {"from": "Aeroporto di Horta", "to": "Horta centro", "mode": "auto", "dep": "12:00", "arr": "12:15", "dur": "15 min", "km": 8.9, "cost": "1 € di benzina", "eur": 1.0, "status": "ufficiale", "note": "Ritiro auto in aeroporto: domani servono per Caldeira e Capelinhos."},
     {"from": "Horta Marina", "to": "Porto Pim", "mode": "piedi", "dep": "15:00", "arr": "15:35", "dur": "35 min con soste", "km": 1.5, "cost": "gratis", "eur": 0, "per": "persona", "status": "stima", "note": "Passando dal forte e dal Portão do Mar. Dalle 15:40 circa, anello Entre Montes.", "url": "https://trails.visitazores.com/en/trails-azores/faial/entre-montes"}
    ],
    "treks": [
     {"name": "Entre Montes – Monte da Guia (PRC08FAI)", "km": 3.4, "dur": "1h30", "gain": 175, "loss": 175, "max": 105, "level": "facile", "shape": "anello", "url": "https://trails.visitazores.com/en/trails-azores/faial/entre-montes"}
    ],
    "food": [
     {"type": "ristorante", "name": "Petisca Aki", "place": "Castelo Branco, vicino all’aeroporto di Horta", "meal": "pranzo", "what": "Buffet a volontà appena atterrati. Pagamento solo in contanti", "price": "buffet pranzo circa 12 €", "closed": "chiuso martedì; sab 12–14:30 e 18:30–21:30", "url": "https://wanderlog.com/place/details/3881414/restaurant-petisca-aki", "sure": false, "lat": 38.523771, "lng": -28.724715},
     {"type": "ristorante", "name": "Medalhas", "place": "Horta, Rua Serpa Pinto 22", "meal": "cena", "what": "Cucina locale abbondante: pesce, polpo, bistecca della casa con uovo", "price": "piatti circa 10–15 €", "closed": "chiuso domenica; sab 19–21:30", "url": "https://wanderlog.com/place/details/2161253/medalhas", "sure": false, "lat": 38.53858, "lng": -28.625404},
     {"type": "caffè", "name": "Peter Café Sport", "place": "Horta, porto", "meal": "cena", "what": "Bar storico dei velisti: gin tonic o uno spuntino dopo Porto Pim", "price": "", "closed": "lun–sab 9–24, dom 10–24", "url": "https://www.petercafesport.com/cafe/", "sure": false, "lat": 38.529551, "lng": -28.626782},
     {"type": "supermercato", "name": "Continente Modelo Horta", "place": "Estrada Príncipe Alberto do Mónaco 230", "meal": "spesa", "what": "Colazione e pranzo al sacco per la giornata alla Caldeira", "price": "", "closed": "lun–sab 8:30–21, dom 8:30–20", "url": "https://feed.continente.pt/lojas/continente-modelo-horta", "sure": false, "lat": 38.529901, "lng": -28.632041}
    ],
    "rain": [
     {"title": "Museo dello scrimshaw di Peter", "desc": "Denti di capodoglio incisi, sopra il Peter Café Sport: al posto della salita al Monte da Guia.", "price": "3,50 €", "closed": "sab 10–13 e 14–16; chiuso domenica", "url": "https://www.petercafesport.com/museu/", "lat": 38.529551, "lng": -28.626782},
     {"title": "Acquario di Porto Pim e Casa dos Dabney", "desc": "Pesci atlantici e storia della famiglia Dabney con un solo biglietto, accanto a Porto Pim: sostituisce la spiaggia.", "price": "4 €", "closed": "chiuso lunedì; 10–13 e 14–17", "url": "https://byacores.com/en/porto-pim-aquarium/", "lat": 38.522613, "lng": -28.628426}
    ],
    "outings": [
     {"title": "Horta da nord a sud", "time": "13:30–15:35", "dist": "Circa 3 km", "note": "Dal giardino passate per il centro e i murales della marina. Il giro su Maps termina alla porta di Porto Pim. Per il tratto sul monte seguite il PRC08FAI e tornate in centro lungo la baia.", "ids": ["AZ-4-jardim", "AZ-4-salvador", "AZ-4-cruz", "AZ-4-portao"], "route": ["AZ-4-jardim", "AZ-4-salvador", "AZ-4-2", "AZ-4-cruz", "AZ-4-portao"]},
     {"title": "Horta dall’alto", "time": "In serata · in auto", "dist": "Breve sosta", "note": "Tenetela come alternativa se il volo arriva tardi e manca il tempo per l’anello completo.", "ids": ["AZ-4-espala"]}
    ]
   },
   {
    "date": "2027-09-26",
    "title": "I vulcani di Faial, poi il traghetto",
    "base": "Madalena",
    "plan": "Dopo il giro della Caldeira scendete ai Capelinhos. Fissate le 15:20 come limite per ripartire verso Horta, se il traghetto per Pico sarà alle 17:15. Tenete la passeggiata in paese per dopo lo sbarco.",
    "walk": "7–10 km",
    "km": 10.0,
    "cover": "AZ-5-1",
    "acts": [
     {"id": "AZ-5-0", "name": "Caldeira do Faial", "lat": 38.58036, "lng": -28.70636, "desc": "Il giro completo sul bordo del grande cratere, oltre i 1.000 metri. Con la nebbia non si vede nulla: in quel caso prima Capelinhos.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/trails-azores/faial/caldeira", "official": true},
     {"id": "AZ-5-1", "name": "Vulcano dei Capelinhos", "lat": 38.6023, "lng": -28.8325, "desc": "Il paesaggio di cenere nato dall’eruzione del 1957–58. L’esterno è libero.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/destinos/acores/73818", "official": false},
     {"id": "AZ-5-2", "name": "Centro dei Capelinhos", "lat": 38.5982, "lng": -28.8247, "desc": "Centro interpretativo sull’eruzione 1957–58, biglietto completo 10 €. Da aprile a ottobre aperto tutti i giorni 10–18, ultimo ingresso alle 17.", "price": 10, "mode": "Base", "on": true, "url": "https://byacores.com/en/museums-in-the-azores/", "official": false},
     {"id": "AZ-5-comprido", "name": "Porto do Comprido", "lat": 38.59262, "lng": -28.82662, "desc": "Se avete già visitato il centro dei Capelinhos e vi restano 25–30 minuti, raggiungete in auto il vecchio porto delle baleniere e guardate la parete di cenere dal basso. Altrimenti andate direttamente al traghetto.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://visitfaial.com/2021/07/28/capelinhos/", "official": false, "q": "Porto do Comprido, Capelo, Faial"},
     {"id": "AZ-5-3", "name": "Piscine di Varadouro", "lat": 38.5595, "lng": -28.766, "desc": "Piscine naturali nella lava. Solo con mare calmo.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.visitportugal.com/en/destinos/acores/73818", "official": false},
     {"id": "AZ-5-madalena", "name": "Igreja de Santa Maria Madalena e molo", "lat": 38.5356, "lng": -28.5263, "desc": "Dalla piazza della chiesa scendete al porto di Madalena per guardare i due isolotti nel canale e il profilo di Faial. Passeggiata di 30–40 minuti prima della cena.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitazores.com/en/explore/santa-maria-madalena-church", "official": true, "q": "Igreja de Santa Maria Madalena, Madalena, Pico"}
    ],
    "stops": [{"name": "Traghetto a Horta", "lat": 38.54081, "lng": -28.61988, "before": "AZ-5-madalena"}],
    "legs": [
     {"from": "Horta", "to": "Caldeira do Faial", "mode": "auto", "dep": "09:00", "arr": "09:25", "dur": "25 min", "km": 15.5, "cost": "1,5 € di benzina", "eur": 1.5, "status": "ufficiale", "note": "Con nebbia fitta invertire: prima Capelinhos."},
     {"from": "Caldeira do Faial", "to": "Capelinhos", "mode": "auto", "dep": "12:30", "arr": "13:05", "dur": "35 min", "km": 23.4, "cost": "2,5 € di benzina", "eur": 2.5, "status": "ufficiale", "note": "Centro aperto tutti i giorni 10–18 da aprile a ottobre, ultimo ingresso 17:00.", "url": "https://byacores.com/en/museums-in-the-azores/"},
     {"from": "Capelinhos", "to": "Horta", "mode": "auto", "dep": "15:20", "arr": "15:55", "dur": "35 min", "km": 21.5, "cost": "2 € di benzina", "eur": 2.0, "status": "ufficiale", "note": "Riconsegna auto a Horta: confermare che l’ufficio sia aperto di domenica."},
     {"from": "Horta", "to": "Madalena", "mode": "traghetto", "dep": "17:15", "arr": "17:45", "dur": "30 min", "cost": "8,20 € a persona", "eur": 8.2, "per": "persona", "status": "da confermare", "note": "Corsa giornaliera, domenica compresa, nell’orario in vigore a fine 2026 (07:30, 10:45, 14:15, 17:15). Orario settembre 2027 non pubblicato. Essere al porto 30 min prima.", "url": "https://www.caisdopico.pt/p/barcos.html"},
     {"from": "Porto di Madalena", "to": "Alloggio a Madalena", "mode": "auto", "dep": "18:00", "arr": "18:10", "dur": "10 min", "cost": "circa 45 € al giorno ad auto", "per": "auto", "status": "stima", "note": "Ritiro auto al porto: confermare l’apertura di domenica sera, altrimenti ritirare lunedì.", "url": "https://www.discovercars.com/portugal-azores-islands/pico/madalena-harbour"}
    ],
    "treks": [
     {"name": "Caldeira do Faial (PRC04FAI)", "km": 6.8, "dur": "2h30", "gain": 260, "loss": 260, "max": 1043, "level": "facile", "shape": "anello", "url": "https://trails.visitazores.com/en/trails-azores/faial/caldeira"}
    ],
    "food": [
     {"type": "ristorante", "name": "Rumar", "place": "Praia do Norte, tra Caldeira e Capelinhos", "meal": "pranzo", "what": "Pesce alla griglia, spiedini di mare e zuppe; porzioni abbondanti, arrivare presto", "price": "pranzo circa 10–20 €", "closed": "chiuso giovedì; domenica chiude nel pomeriggio", "url": "https://wanderlog.com/place/details/2161304/restaurante-rumar", "sure": false, "lat": 38.599411, "lng": -28.761216},
     {"type": "ristorante", "name": "O Ancoradouro", "place": "Madalena, Areia Larga", "meal": "cena", "what": "Pesce, polpo e cataplana di mare; aperto la domenica sera. Prenotare", "price": "piatti indicativi 10–20 €", "closed": "chiuso lunedì; dom 12–15 e 19–22", "url": "https://wanderlog.com/place/details/1100177", "sure": false, "lat": 38.527646, "lng": -28.536065},
     {"type": "supermercato", "name": "Continente Modelo Madalena", "place": "Madalena, Pico", "meal": "spesa", "what": "Viveri e acqua per il Monte Pico. Con traghetto tardivo, comprare già a Horta", "price": "", "closed": "domenica chiude alle 20; lun–sab 8:30–21", "url": "https://feed.continente.pt/lojas/continente-modelo-madalena", "sure": false, "lat": 38.528023, "lng": -28.531821}
    ],
    "rain": [
     {"title": "Centro Interpretativo dos Capelinhos", "desc": "Museo sotterraneo sull’eruzione del 1957–58: visita completa al posto dell’anello della Caldeira, spesso nella nebbia.", "price": "10 €", "closed": "aprile–ottobre tutti i giorni 10–18", "url": "https://parquesnaturais.azores.gov.pt/en/parques/3/centro/12/horarios", "lat": 38.5982, "lng": -28.8247},
     {"title": "Museu da Horta", "desc": "Storia e arte di Faial in centro a Horta: riempie l’attesa del traghetto e sostituisce Varadouro se piove.", "price": "", "closed": "chiuso lunedì; mar–dom 10–17:30", "url": "https://museu-horta.azores.gov.pt/", "lat": 38.536884, "lng": -28.626773}
    ],
    "outings": [
     {"title": "Due porti, sui lati opposti del canale", "time": "Prima e dopo il traghetto", "dist": "1–2 km in tutto", "note": "Porto do Comprido è una deviazione su Faial. A Madalena lasciate i bagagli e scendete a piedi al mare. Il link riguarda solo Pico.", "ids": ["AZ-5-comprido", "AZ-5-madalena"], "route": ["AZ-5-madalena", "Terminal Marítimo da Madalena, Pico"]}
    ]
   },
   {
    "date": "2027-09-27",
    "title": "La salita al Pico",
    "base": "Madalena",
    "plan": "La montagna più alta del Portogallo: una giornata intera e un dislivello serio. Prenotate la Casa da Montanha e controllate il meteo la sera prima. Se chiude, si prova domani.",
    "walk": "8 km",
    "km": 8.0,
    "cover": "AZ-6-1",
    "acts": [
     {"id": "AZ-6-1", "name": "Cima del Pico", "lat": 38.4683, "lng": -28.3988, "desc": "Vetta a 2.351 m, 25 € senza guida (15 € fino al cratere). Prenotare online: massimo 320 persone al giorno. Rimborso se l’accesso viene chiuso per meteo.", "price": 25, "mode": "Condizionata", "on": true, "url": "https://byacores.com/en/montanha-do-pico/", "official": false},
     {"id": "AZ-6-2", "name": "Guida per la salita", "lat": 38.4712, "lng": -28.426, "desc": "Guida certificata Tripix: 70,09 € a persona per gruppi da 7, permesso incluso. Sostituisce il biglietto da 25 €, quindi il supplemento reale è circa 45 €. Transfer escluso.", "price": 45, "mode": "Facoltativa", "on": false, "url": "https://tripixazores.com/activities/pico/mount-pico-day-climb/", "official": true}
    ],
    "stops": [
     {"name": "Casa da Montanha", "lat": 38.4707, "lng": -28.4262, "first": true}
    ],
    "legs": [
     {"from": "Madalena", "to": "Casa da Montanha", "mode": "auto", "dep": "06:45", "arr": "07:20", "dur": "35 min", "km": 18.2, "cost": "2 € di benzina", "eur": 2.0, "status": "ufficiale", "note": "Casa da Montanha aperta 24 ore su 24 fino al 30 settembre. Presentarsi entro 2 ore dall’orario prenotato.", "url": "https://byacores.com/en/montanha-do-pico/"},
     {"from": "Casa da Montanha", "to": "Piquinho e ritorno", "mode": "piedi", "dep": "07:30", "arr": "15:30", "dur": "7–9h", "km": 7.6, "cost": "salita: 25 € a parte", "eur": 0, "per": "persona", "status": "stima", "note": "A settembre iniziare la discesa entro le 16:00. In vetta massimo 30 persone per 20 min.", "url": "https://byacores.com/en/montanha-do-pico/"},
     {"from": "Casa da Montanha", "to": "Madalena", "mode": "auto", "dep": "16:00", "arr": "16:35", "dur": "35 min", "km": 18.2, "cost": "2 € di benzina", "eur": 2.0, "status": "ufficiale"}
    ],
    "treks": [
     {"name": "Montanha do Pico: Casa da Montanha – Piquinho", "km": 7.6, "dur": "7–9h", "gain": 1150, "loss": 1150, "max": 2351, "level": "difficile", "shape": "A/R", "url": "https://byacores.com/en/montanha-do-pico/"}
    ],
    "food": [
     {"type": "ristorante", "name": "Caffe 5 (O Cinco)", "place": "Madalena, centro", "meal": "pranzo", "what": "Cucina continuata: comodo dopo la discesa, a qualsiasi ora del pomeriggio", "price": "menù online, prezzi da confermare", "closed": "chiuso domenica; lun–ven 9–22:30", "url": "https://mybedinpico.com/caffe-5/", "sure": false, "lat": 38.534896, "lng": -28.526691},
     {"type": "ristorante", "name": "Taberna do Canal", "place": "Madalena, Areia Larga", "meal": "cena", "what": "Tonno, polpo e calamari in trattoria di famiglia; aperta il lunedì sera", "price": "", "closed": "chiuso domenica; lun 12–15 e 19–22", "url": "https://wanderlog.com/place/details/1084012/taberna-do-canal", "sure": false, "lat": 38.530555, "lng": -28.533353},
     {"type": "supermercato", "name": "Pingo Doce Madalena", "place": "Rua Secretário Teles Bettencourt 8", "meal": "spesa", "what": "Asporto e ristorante interno; per la salita comprare il pranzo la sera prima", "price": "", "closed": "tutti i giorni dalle 8:30, chiusura ~20–21", "url": "https://www.pingodoce.pt/lojas/madalena-pico-acores/", "sure": false, "lat": 38.532456, "lng": -28.526836}
    ],
    "rain": [
     {"title": "Scambio con martedì 28", "desc": "Se la salita è chiusa o c’è temporale, spostarla a martedì e fare oggi Pico rurale. Di lunedì i musei sono chiusi: scegliere grotta e cantina.", "price": "cambio data da chiedere alla Casa da Montanha", "closed": "", "url": "https://parquesnaturais.azores.gov.pt/pt/parques/5/centro/7", "lat": 38.4707, "lng": -28.4262},
     {"title": "Gruta das Torres", "desc": "Tunnel lavico guidato, aperto anche il lunedì: al posto della vetta. Riaperta a luglio 2026; pochi posti, confermare la visita per sette.", "price": "10 € visita intera (tariffe in aggiornamento)", "closed": "aprile–ottobre tutti i giorni 10–12:30 e 13:30–18", "url": "https://www.dhtazores.com/pt/locais/gruta-das-torres/", "lat": 38.49437, "lng": -28.502353},
     {"title": "Cantina cooperativa Pico Wines", "desc": "Degustazione al coperto dei vini di Pico a Madalena, nel pomeriggio di pioggia. Prenotare per sette.", "price": "degustazione da ~20 €", "closed": "lun–ven 8–19, sab 14–19", "url": "https://www.timeout.pt/lisboa/pt/bares/a-cooperativa", "lat": 38.530991, "lng": -28.532782}
    ]
   },
   {
    "date": "2027-09-28",
    "title": "Pico tra vigne, balenieri e lava",
    "base": "Madalena",
    "plan": "Dopo le vigne potete visitare la grotta, se aperta, oppure dedicarvi alla costa nord. Nel secondo caso anticipate Lajes e proseguite via Lagoa do Capitão e São Roque fino alle case di lava di Lajido. Se recuperate la vetta, lasciate libero il resto della giornata.",
    "walk": "8–14 km",
    "km": 14.0,
    "cover": "AZ-7-1",
    "acts": [
     {"id": "AZ-7-0", "name": "Vigneti di Criação Velha", "lat": 38.5091, "lng": -28.5335, "desc": "Le vigne UNESCO protette da muretti di lava nera, lungo un sentiero facile sul mare.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/trails-azores/pico/vinhas-da-cria%C3%A7%C3%A3o-velha", "official": true},
     {"id": "AZ-7-1", "name": "Moinho do Frade", "lat": 38.5108, "lng": -28.5313, "desc": "Il mulino rosso in mezzo alle vigne, lungo lo stesso sentiero.", "price": 0, "mode": "Base", "on": true, "url": "https://rotas.azores.gov.pt/en/itinerary/madalena-criacao-velha-3-opcoes/", "official": false},
     {"id": "AZ-7-2", "name": "Piscine naturali di Madalena", "lat": 38.536, "lng": -28.5267, "desc": "Bagno tra le rocce con vista su Faial, se il mare lo permette.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.visitportugal.com/en/content/azores-pico", "official": false},
     {"id": "AZ-7-3", "name": "Gruta das Torres", "lat": 38.4999, "lng": -28.5046, "desc": "Tunnel lavico con visita guidata, 10 €. Discese segnalate come sospese a novembre 2026: confermare per telefono (+351 924 403 921) prima di inserirla nel giro.", "price": 10, "mode": "Condizionata", "on": false, "url": "https://byacores.com/en/gruta-torres/", "official": false, "incompatible": ["AZ-7-lajido", "AZ-7-cachorro"]},
     {"id": "AZ-7-4", "name": "Lajes do Pico", "lat": 38.3987, "lng": -28.253, "desc": "Il paese dei balenieri, sotto il versante sud del Pico.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/content/azores-pico", "official": false, "q": "Lajes do Pico, Azores"},
     {"id": "AZ-7-10", "name": "Museo dei balenieri", "lat": 38.3987, "lng": -28.2522, "desc": "Museo della tradizione baleniera a Lajes, circa 2–3 €. Aperto da martedì a domenica 10:00–17:30 fino al 30 settembre.", "price": 3, "mode": "Facoltativa", "on": false, "url": "https://rcb.cm-lajesdopico.pt/poi/en/09_museu_dos_baleeiros.html", "official": true, "q": "Museu dos Baleeiros, Lajes do Pico, Açores"},
     {"id": "AZ-7-catarina", "name": "Forte de Santa Catarina", "lat": 38.40148, "lng": -28.25522, "desc": "Dal museo seguite il fronte mare di Lajes verso il forte e il giardino sul promontorio, poi tornate al porto. Circa 30 minuti. Se visitate anche il museo, arrivate a Lajes nel primo pomeriggio.", "price": 0, "mode": "Base", "on": true, "url": "https://www.rcb.cm-lajesdopico.pt/poi/en/05_forte_santa_catarina.html", "official": true, "q": "Forte de Santa Catarina, Lajes do Pico"},
     {"id": "AZ-7-5", "name": "Lagoa do Capitão", "lat": 38.4828, "lng": -28.3141, "desc": "Laghetto d’alta quota con il Pico che ci si specchia nelle giornate limpide.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/content/azores-pico", "official": false},
     {"id": "AZ-7-6", "name": "São Roque do Pico", "lat": 38.5254, "lng": -28.3179, "desc": "Porto e costa nord, ultima sosta prima di rientrare a Madalena.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/content/azores-pico", "official": false},
     {"id": "AZ-7-lajido", "name": "Lajido de Santa Luzia", "lat": 38.5578, "lng": -28.4273, "desc": "Parcheggiate presso il centro del paesaggio viticolo. Cercate i solchi dei carri nella lava e le case di basalto affacciate sull’acqua. Per il borgo bastano 30–40 minuti. Mostra interna a parte.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.visitazores.com/it/esplorare/landscape-of-the-pico-island-vineyard-culture-interpretation-centre", "official": true, "q": "Centro de Interpretação da Paisagem da Cultura da Vinha da Ilha do Pico, Lajido"},
     {"id": "AZ-7-cachorro", "name": "Arcos do Cachorro", "lat": 38.5558, "lng": -28.4444, "desc": "Dal paese di Cachorro raggiungete il punto panoramico sugli archi di lava. Restate sui passaggi aperti e tornate alle auto dopo 20 minuti, prima che faccia buio.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://parquesnaturais.azores.gov.pt/pt/parques/5/areasprotegidas/44", "official": true, "q": "Arcos do Cachorro, Pico, Açores", "links": [["Gli archi di lava", "https://pt.wikipedia.org/wiki/Arcos_do_Cachorro"]]},
     {"id": "AZ-7-7", "name": "Gita a Velas, São Jorge", "lat": 38.6794, "lng": -28.2084, "desc": "Solo come gita di un’intera giornata, se il Pico è già salito. Traghetto Madalena–Velas 34,60 € A/R più taxi: totale stimato 50–70 €. Corse di fine settembre da verificare.", "price": 60, "mode": "Condizionata", "on": false, "url": "https://www.caisdopico.pt/2026/06/horarios-atlanticoline-verao-2026.html", "official": false, "wholeDay": true}
    ],
    "stops": [],
    "legs": [
     {"from": "Madalena", "to": "Porto do Calhau (inizio sentiero)", "mode": "auto", "dep": "08:45", "arr": "09:00", "dur": "15 min", "km": 6.8, "cost": "0,5 € di benzina", "eur": 0.5, "status": "ufficiale", "note": "Lasciare prima un’auto a Areia Larga, punto di arrivo."},
     {"from": "Porto do Calhau", "to": "Areia Larga (vigneti di Criação Velha)", "mode": "piedi", "dep": "09:00", "arr": "11:15", "dur": "2h + soste", "km": 7, "cost": "gratis", "eur": 0, "per": "persona", "status": "ufficiale", "note": "Sentiero PR05PIC: durata ufficiale 2h, orari indicativi.", "url": "https://trails.visitazores.com/en/trails-azores/pico/vinhas-da-cria%C3%A7%C3%A3o-velha"},
     {"from": "Madalena", "to": "Gruta das Torres", "mode": "auto", "dep": "13:30", "arr": "13:45", "dur": "15 min", "km": 6.5, "cost": "0,5 € di benzina", "eur": 0.5, "status": "ufficiale", "note": "Solo con visita prenotata. Per la variante dei borghi saltate la grotta e anticipate le tappe successive.", "url": "https://byacores.com/en/gruta-torres/"},
     {"from": "Gruta das Torres", "to": "Lajes do Pico", "mode": "auto", "dep": "15:20", "arr": "16:05", "dur": "45 min", "km": 28.7, "cost": "3 € di benzina", "eur": 3.0, "status": "ufficiale", "note": "Museu dos Baleeiros aperto di martedì fino alle 17:30.", "url": "https://rcb.cm-lajesdopico.pt/poi/en/09_museu_dos_baleeiros.html"},
     {"from": "Lajes do Pico", "to": "Lagoa do Capitão", "mode": "auto", "dep": "17:10", "arr": "17:35", "dur": "25 min", "km": 14.6, "cost": "1,5 € di benzina", "eur": 1.5, "status": "ufficiale"},
     {"from": "Lagoa do Capitão", "to": "São Roque do Pico", "mode": "auto", "dep": "18:10", "arr": "18:30", "dur": "20 min", "km": 12.5, "cost": "1 € di benzina", "eur": 1.0, "status": "ufficiale"},
     {"from": "São Roque do Pico", "to": "Madalena", "mode": "auto", "dep": "19:15", "arr": "19:40", "dur": "25 min", "km": 20.1, "cost": "2 € di benzina", "eur": 2.0, "status": "ufficiale"}
    ],
    "treks": [
     {"name": "Vinhas da Criação Velha (PR05PIC)", "km": 7, "dur": "2h", "gain": 75, "loss": 70, "max": 55, "level": "facile", "shape": "lineare", "url": "https://trails.visitazores.com/en/trails-azores/pico/vinhas-da-cria%C3%A7%C3%A3o-velha"}
    ],
    "food": [
     {"type": "ristorante", "name": "Fonte Tavern", "place": "Lajes do Pico, centro", "meal": "pranzo", "what": "Petiscos da dividere: polpo, gamberi all’aglio, panino di tonno, baccalà", "price": "sotto i 20 € a testa", "closed": "chiuso lunedì; cucina 12–15 e 18:30–22", "url": "https://fontetavern.com/", "sure": false, "lat": 38.396149, "lng": -28.252029},
     {"type": "caffè", "name": "Pastelaria Aromas e Sabores", "place": "Lajes do Pico, centro", "meal": "pranzo", "what": "Pasticceria con pranzo feriale economico (11:30–14), accanto al museo", "price": "", "closed": "chiuso domenica; mar 8–19", "url": "https://wanderlog.com/place/details/1593368/pastelaria-aromas-e-sabores", "sure": false, "lat": 38.395821, "lng": -28.251941},
     {"type": "ristorante", "name": "O Petisca", "place": "Madalena, Areia Larga", "meal": "cena", "what": "Fave, tonno, polpo e patelle; molto frequentato dai locali, prenotare", "price": "", "closed": "chiuso domenica; mar 12–14:30 e 19–21:30", "url": "https://wanderlog.com/place/details/1578525/o-petisca", "sure": false, "lat": 38.530021, "lng": -28.533914},
     {"type": "supermercato", "name": "Continente Modelo Madalena", "place": "Madalena, Pico", "meal": "spesa", "what": "Il più tardi in chiusura al rientro dal giro dell’isola", "price": "", "closed": "lun–sab 8:30–21, dom fino alle 20", "url": "https://feed.continente.pt/lojas/continente-modelo-madalena", "sure": false, "lat": 38.528023, "lng": -28.531821}
    ],
    "rain": [
     {"title": "Museu dos Baleeiros, Lajes", "desc": "Barche e storia della caccia alla balena, al posto di Lagoa do Capitão in nebbia. Il cumulativo da 5 € comprende anche São Roque e Madalena.", "price": "2 €; cumulativo 3 musei 5 €", "closed": "chiuso lunedì; mar–dom 10–17:30", "url": "https://rcb.cm-lajesdopico.pt/poi/en/09_museu_dos_baleeiros.html", "lat": 38.396306, "lng": -28.253416},
     {"title": "Museu do Vinho, Madalena", "desc": "Antica cantina con torchio, alambicco e giardino di dracene: sostituisce la passeggiata tra i vigneti di Criação Velha.", "price": "2 €", "closed": "chiuso lunedì; mar–dom 10–17:30", "url": "https://museu-pico.azores.gov.pt/museu/museu-do-vinho/", "lat": 38.536147, "lng": -28.516246}
    ],
    "outings": [
     {"title": "Lajes e il forte sul mare", "time": "Nel pomeriggio · 30 min", "dist": "1–2 km A/R", "note": "Se entrate nella grotta, a Lajes scegliete tra il museo e la passeggiata al forte prima della partenza delle 17:10.", "ids": ["AZ-7-catarina"], "route": ["AZ-7-10", "AZ-7-catarina"]},
     {"title": "La costa di lava", "time": "16:45–19:00 · con l’auto", "dist": "1–2 km a piedi", "note": "Variante senza grotta. Partite da Madalena verso le 13:00, lasciate Lajes entro le 15:30 e anticipate lago e São Roque. Fra i due borghi riprendete l’auto.", "ids": ["AZ-7-lajido", "AZ-7-cachorro"]}
    ]
   },
   {
    "date": "2027-09-29",
    "title": "Ponta Delgada o Sete Cidades in quad",
    "base": "Ponta Delgada",
    "plan": "Dopo il volo da Pico lasciate le valigie in città. Il pomeriggio si attraversa Ponta Delgada a piedi da ovest a est, fra giardini, chiese, un belvedere e le serre di ananas. Si torna lungo il mare per l’ultima cena. In alternativa, se arrivate con il volo del mattino, dedicate il pomeriggio ai quad sul cratere di Sete Cidades.",
    "walk": "6–10 km",
    "km": 10.0,
    "cover": "AZ-8-1",
    "acts": [
     {"id": "AZ-8-borges", "name": "Jardim António Borges", "lat": 37.7438, "lng": -25.67591, "desc": "Fra i sentieri del giardino cercate le grotte artificiali e le radici affioranti dei grandi ficus. Fate un giro di 40–50 minuti e uscite sul lato del centro.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitazores.com/en/explore/antonio-borges-garden", "official": true, "q": "Jardim António Borges, Ponta Delgada"},
     {"id": "AZ-8-antero", "name": "Jardim Antero de Quental", "lat": 37.74325, "lng": -25.67059, "desc": "Attraversate il piccolo giardino dedicato al poeta nato in città. In fondo alla piazza cercate la facciata scolpita dell’antico collegio dei gesuiti. Circa 15 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.allaboutportugal.pt/pt/ponta-delgada/jardins/jardim-antero-de-quental", "official": false, "q": "Jardim Antero de Quental, Ponta Delgada"},
     {"id": "AZ-8-colegio", "name": "Igreja do Colégio e museo di arte sacra", "lat": 37.74379, "lng": -25.66992, "desc": "Entrate nella chiesa del collegio per vedere la grande pala in legno intagliato e le opere del Museu Carlos Machado. Circa 40 minuti. Il prezzo indicato copre questa sede.", "price": 2, "mode": "Facoltativa", "on": false, "url": "https://museucarlosmachado.azores.gov.pt/pt/horario", "official": true, "q": "Igreja do Colégio dos Jesuítas, Ponta Delgada", "links": [["Visit Azores", "https://www.visitazores.com/explorar/todos-os-santos-church-jesuit-college"]]},
     {"id": "AZ-8-mae", "name": "Ermida da Mãe de Deus", "lat": 37.7439, "lng": -25.66062, "desc": "Salite la scalinata fino al piazzale della cappella. Dal punto panoramico si segue con lo sguardo tutta la città fino al porto. Calcolate 20 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitazores.com/en/explore/mother-of-god-chapel", "official": true, "q": "Ermida da Mãe de Deus, Ponta Delgada"},
     {"id": "AZ-8-ananas", "name": "Plantação de Ananás dos Açores", "lat": 37.7485, "lng": -25.65493, "desc": "Entrate nelle serre di Rua das Laranjeiras e seguite il percorso autonomo fra piante in diverse fasi di crescita. Visita gratuita di circa 40 minuti. Succo e dolci sono a parte.", "price": 0, "mode": "Base", "on": true, "url": "https://ananasdosacores.pt/plantacao/", "official": true, "q": "Plantação de Ananás dos Açores, Rua das Laranjeiras, Ponta Delgada"},
     {"id": "AZ-8-quad", "name": "In quad sul cratere di Sete Cidades", "lat": 37.758, "lng": -25.698, "desc": "Tour guidato ANC di circa 4 ore. Si parte da Valados verso il Muro das Nove Janelas, il Pico da Cruz e il bordo nord del cratere, poi si scende ai laghi. Guida, casco, carburante e assicurazione inclusi. Portate la patente originale e verificate le condizioni per chi guida e la carta di credito richiesta.", "price": 94.58, "mode": "Facoltativa", "on": false, "url": "https://atazores.com/en/produto/quad-2pax-excursao-off-road-sete-cidades-half-day/", "official": false, "links": [["Prezzo singolo", "https://atazores.com/en/produto/quad-1pax-off-road-tour-sete-cidades-half-day/"], ["Ritrovo e capienza", "https://www.viator.com/en-IE/tours/Ponta-Delgada/Sete-Cidades-Quad-Bike-Half-Day-Tour-from-Ponta-Delgada/d22380-34708P4"], ["Altro tour da Fenais da Luz", "https://azoresoutdooractivities.com/en/package/quad-tour-sete-cidades/"]], "replaces": ["AZ-8-borges", "AZ-8-antero", "AZ-8-colegio", "AZ-8-mae", "AZ-8-ananas"], "pairPrice": 147.12, "q": "ANC Buggy Quad Tours, Rua Engenheiro Alberto Rodrigues 11, Valados, Ponta Delgada, Portugal", "placeId": "ChIJ7zQaQ7srQwsRYu08gd-Zs3w"},
     {"id": "AZ-8-1", "name": "Ultima serata a Ponta Delgada", "lat": 37.7402, "lng": -25.6686, "desc": "Passeggiata, regali da portare a casa e cena, senza orari stretti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitazores.com/en/explore/portas-da-cidade", "official": true, "q": "Portas da Cidade, Ponta Delgada"}
    ],
    "stops": [],
    "legs": [
     {"from": "Madalena", "to": "Aeroporto di Pico (PIX)", "mode": "auto", "dep": "08:00", "arr": "08:15", "dur": "15 min", "km": 8.9, "cost": "1 € di benzina", "eur": 1.0, "status": "ufficiale", "note": "Riconsegna auto in aeroporto: può esserci un supplemento se il ritiro è al porto."},
     {"from": "Pico (PIX)", "to": "Ponta Delgada (PDL)", "mode": "volo", "dep": "09:50", "arr": "10:40", "dur": "50 min", "cost": "80–95 € a persona", "eur": 88, "per": "persona", "status": "da confermare", "note": "SATA Air Açores, circa 9 voli a settimana: scegliere il mattino per avere margine. Altre partenze osservate: 16:25 e 17:40 (orario 2026). Inclusi 8 kg a mano e 23 kg in stiva.", "url": "https://www.flightconnections.com/flights-from-pix-to-pdl"},
     {"from": "Aeroporto PDL", "to": "Ponta Delgada centro", "mode": "taxi", "dep": "11:10", "arr": "11:20", "dur": "10 min", "km": 3.3, "cost": "2 taxi, prezzo da chiedere", "per": "gruppo", "status": "stima", "note": "Per l’ultima notte non serve l’auto."}
    ],
    "treks": [],
    "food": [
     {"type": "ristorante", "name": "Forno São Gonçalo", "place": "Ponta Delgada, zona São Gonçalo", "meal": "pranzo", "what": "Menù del giorno con zuppa, bevanda e caffè; cucina continuata nei feriali", "price": "menù pranzo 15–17 €", "closed": "chiuso domenica; mer 11:30–21", "url": "https://wanderlog.com/place/details/1265922/forno--s%C3%A3o-gon%C3%A7alo", "sure": false, "lat": 37.748134, "lng": -25.665665},
     {"type": "ristorante", "name": "Alcides", "place": "Ponta Delgada, Rua Hintze Ribeiro 67", "meal": "cena", "what": "D’addio con il bife all’aglio e peperone, specialità storica. Prenotare", "price": "circa 15–20 €", "closed": "chiuso domenica; mer 12–15 e 19–22", "url": "https://alcides.pt/restaurant/", "sure": false, "lat": 37.741014, "lng": -25.668701},
     {"type": "mercato", "name": "Mercado da Graça", "place": "Ponta Delgada, centro", "meal": "spesa", "what": "Formaggi, ananas e tè da portare a casa", "price": "", "closed": "chiuso domenica; mer 7:30–18:30", "url": "https://byacores.com/en/?p=36912", "sure": false, "lat": 37.741959, "lng": -25.664314},
     {"type": "supermercato", "name": "Pingo Doce Avenida", "place": "Avenida Infante Dom Henrique 97", "meal": "spesa", "what": "Caffetteria e asporto sul lungomare: utile per colazione e snack del volo", "price": "colazione al bar 1,39–2,99 €", "closed": "apertura 8:30; chiusura serale da verificare", "url": "https://comidafresca.pingodoce.pt/restaurantes/mapa/avenida-ponta-delgada-acores/", "sure": true, "lat": 37.740112, "lng": -25.664402, "menu": true}
    ],
    "rain": [
     {"title": "Museu Carlos Machado", "desc": "Storia naturale, arte sacra e mostre in tre sedi vicine, in centro: al posto della passeggiata. Ultimo ingresso 17:30.", "price": "2 € per sede, 5 € per tre", "closed": "chiuso lunedì; mar–dom 10–17:30", "url": "https://museucarlosmachado.azores.gov.pt/pt/horario", "lat": 37.743203, "lng": -25.667707},
     {"title": "Palácio da Conceição", "desc": "Mostra sull’autonomia delle Azzorre in un palazzo storico, tappa breve se il volo da Pico ritarda.", "price": "gratis", "closed": "lun–ven 10–17, ultimo ingresso 16:30", "url": "https://museucarlosmachado.azores.gov.pt/pt/horario", "lat": 37.740081, "lng": -25.672203}
    ],
    "outings": [
     {"title": "Alternativa in quad · São Miguel", "time": "Ritrovo alle 13:30 · circa 4 h", "dist": "Pomeriggio intero", "note": "Solo con il volo del mattino. Lasciate le borse, pranzate presto e prenotate due taxi per il ritrovo ANC. Il tour ammette fino a 20 persone. Per il 29 settembre 2027 confermate il turno, la disponibilità dei quad e l’indirizzo sul voucher. Chiedete cosa succede se il volo ritarda. Trasferimenti extra. Rientro a Ponta Delgada per cena.", "ids": ["AZ-8-quad"]},
     {"title": "Un giardino nascosto in città", "time": "12:30–14:45", "dist": "2–3 km", "note": "Dalle Portas da Cidade attraversate il centro fino al parco. Se il volo è in ritardo, tagliate il museo e andate direttamente al belvedere.", "ids": ["AZ-8-borges", "AZ-8-antero", "AZ-8-colegio"], "route": ["Portas da Cidade, Ponta Delgada", "AZ-8-borges", "AZ-8-antero", "AZ-8-colegio"]},
     {"title": "Dalla collina alle serre e al mare", "time": "15:00–18:30", "dist": "4–6 km", "note": "Prima di salire, passate al Mercado da Graça se lo avete trovato chiuso all’arrivo. Dopo le serre scendete a Portas do Mar e rientrate sul lungomare.", "ids": ["AZ-8-mae", "AZ-8-ananas"], "route": ["Mercado da Graça, Ponta Delgada", "AZ-8-mae", "AZ-8-ananas", "Portas do Mar, Ponta Delgada", "AZ-8-1"]}
    ],
    "variantPlan": "Solo se il volo da Pico è puntuale. Lasciate le borse a Ponta Delgada, pranzate presto e raggiungete il ritrovo indicato da ANC per il tour di Sete Cidades. Rientro in città per cena."
   },
   {
    "date": "2027-09-30",
    "title": "Si torna a casa",
    "base": "In volo",
    "plan": "Volo con scalo a Lisbona e arrivo a Bergamo, non a Linate: organizzate prima il rientro dall’aeroporto.",
    "walk": "",
    "km": 0,
    "cover": "AZ-0-2",
    "acts": [],
    "stops": [
     {"name": "Aeroporto di Ponta Delgada", "lat": 37.7412, "lng": -25.6979}
    ],
    "legs": [
     {"from": "Ponta Delgada centro", "to": "Aeroporto PDL", "mode": "taxi", "dur": "10 min", "km": 3.7, "cost": "2 taxi, prezzo da chiedere", "per": "gruppo", "status": "stima", "note": "Essere in aeroporto circa 2 ore prima."},
     {"from": "Ponta Delgada (PDL)", "to": "Lisbona (LIS)", "mode": "volo", "dur": "circa 2h20", "cost": "nel biglietto A/R", "per": "persona", "status": "da confermare", "note": "TAP e Azores Airlines, partenze fra 6:30 e 20:00 (orario inverno 2026/27).", "url": "https://www.flightconnections.com/flights-from-pdl-to-lis"},
     {"from": "Lisbona (LIS)", "to": "Bergamo (BGY)", "mode": "volo", "dur": "circa 2h50", "cost": "nel biglietto A/R", "per": "persona", "status": "da confermare", "note": "Tratta operata solo da Ryanair: se è un biglietto separato, la coincidenza non è protetta. Prevedere almeno 3–4 ore di scalo.", "url": "https://www.flightconnections.com/flights-from-lis-to-bgy"}
    ],
    "treks": [],
    "food": [
     {"type": "caffè", "name": "Cockpit", "place": "Aeroporto di Ponta Delgada", "meal": "colazione", "what": "Pasticceria, toast, panini e hamburger, prima e dopo i controlli", "price": "", "closed": "6:00–22:00", "url": "https://www.aeroportopontadelgada.pt/pt/pdl/servicos-e-compras/lojas-e-restaurantes/cockpit", "sure": false, "lat": 37.7412, "lng": -25.6979}
    ],
    "rain": []
   }
  ],
  "hotels": [
   {
    "area": "São Miguel",
    "dates": "21–25 settembre",
    "nights": 4,
    "options": [
     {"name": "Arco da Fajã, cancellabile", "price": 692, "url": "https://www.booking.com/hotel/pt/quot-arco-da-faja-quot-for-7-max.html?checkin=2027-09-21&checkout=2027-09-25&no_rooms=1&group_adults=7&selected_currency=EUR", "notes": "Appartamento intero con 3 camere, per 7 persone. Cancellazione gratuita."},
     {"name": "Arco da Fajã, non rimborsabile", "price": 662, "url": "https://www.booking.com/hotel/pt/quot-arco-da-faja-quot-for-7-max.html?checkin=2027-09-21&checkout=2027-09-25&no_rooms=1&group_adults=7&selected_currency=EUR", "notes": "Lo stesso appartamento a tariffa fissa."}
    ]
   },
   {
    "area": "Faial",
    "dates": "25–26 settembre",
    "nights": 1,
    "options": [
     {"name": "Ocean's Edge, cancellabile", "price": 180, "url": "https://www.booking.com/hotel/pt/oceans-edge.html?checkin=2027-09-25&checkout=2027-09-26&no_rooms=1&group_adults=7&selected_currency=EUR", "notes": "Casa intera con 2 camere, fino a 8 persone: chiedete quanti sono i divani letto. Cancellazione gratuita."},
     {"name": "Ocean's Edge, non rimborsabile", "price": 162, "url": "https://www.booking.com/hotel/pt/oceans-edge.html?checkin=2027-09-25&checkout=2027-09-26&no_rooms=1&group_adults=7&selected_currency=EUR", "notes": "La stessa casa a tariffa fissa."}
    ]
   },
   {
    "area": "Pico",
    "dates": "26–29 settembre",
    "nights": 3,
    "options": [
     {"name": "Casa Cor de Rosa", "price": 855, "url": "https://www.booking.com/hotel/pt/casa-cor-de-rosa-madalena.html?checkin=2027-09-26&checkout=2027-09-29&no_rooms=1&group_adults=7&selected_currency=EUR", "notes": "Casa intera con 6 camere, la più comoda per il gruppo. Cancellazione gratuita."},
     {"name": "Apartamentos Basalto", "price": 817.8, "url": "https://www.booking.com/hotel/pt/apartamentos-basalto.html?checkin=2027-09-26&checkout=2027-09-29&no_rooms=1&group_adults=7&selected_currency=EUR", "rating": 8.9, "notes": "Appartamenti a Madalena: verificate che l’unità sia per 7."}
    ]
   },
   {
    "area": "São Miguel",
    "dates": "29–30 settembre",
    "nights": 1,
    "options": [
     {"name": "Bela Vista Solmar 3 B/R", "price": 339, "url": "https://www.booking.com/hotel/pt/bela-vista-solmar-3-b-r.html?checkin=2027-09-29&checkout=2027-09-30&no_rooms=1&group_adults=7&selected_currency=EUR", "notes": "Appartamento intero con 3 camere, per 7 persone. Cancellazione gratuita."},
     {"name": "Atlantic Home Azores", "price": 234, "url": "https://www.booking.com/hotel/pt/atlantic-home.html?checkin=2027-09-29&checkout=2027-09-30&no_rooms=3&group_adults=7&selected_currency=EUR", "notes": "Una tripla e due doppie con bagno in comune. Verificate che siano libere insieme."}
    ]
   }
  ],
  "flights": [
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-05-13", "back": "2027-05-23", "days": 10, "p": 306, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-05-16", "back": "2027-05-23", "days": 7, "p": 306, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-05-12", "back": "2027-05-23", "days": 11, "p": 334, "air": ["FR", "HV"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-05-15", "back": "2027-05-23", "days": 8, "p": 336, "air": ["FR", "HV"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-05-14", "back": "2027-05-22", "days": 8, "p": 343, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-05-14", "back": "2027-05-23", "days": 9, "p": 346, "air": ["FR", "HV"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-05-11", "back": "2027-05-18", "days": 7, "p": 348, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-05-15", "back": "2027-05-22", "days": 7, "p": 351, "air": ["FR", "TP"]},
   {"city": "MIL", "from": ["LIN", "PDL"], "to": ["PDL", "MXP"], "go": "2027-05-02", "back": "2027-05-07", "days": 5, "p": 187, "air": ["TP"]},
   {"city": "MIL", "from": ["LIN", "PDL"], "to": ["PDL", "MXP"], "go": "2027-05-12", "back": "2027-05-21", "days": 9, "p": 198, "air": ["TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-05-17", "back": "2027-05-22", "days": 5, "p": 215, "air": ["TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-05-15", "back": "2027-05-22", "days": 7, "p": 218, "air": ["TP"]},
   {"city": "MIL", "from": ["LIN", "PDL"], "to": ["PDL", "MXP"], "go": "2027-05-11", "back": "2027-05-22", "days": 11, "p": 221, "air": ["TP"]},
   {"city": "MIL", "from": ["LIN", "PDL"], "to": ["PDL", "LIN"], "go": "2027-05-19", "back": "2027-05-25", "days": 6, "p": 224, "air": ["TP"]},
   {"city": "MIL", "from": ["LIN", "PDL"], "to": ["PDL", "LIN"], "go": "2027-05-12", "back": "2027-05-25", "days": 13, "p": 224, "air": ["TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-05-17", "back": "2027-05-21", "days": 4, "p": 224, "air": ["TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-06-21", "back": "2027-06-30", "days": 9, "p": 274, "air": ["OS", "LX"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-06-10", "back": "2027-06-20", "days": 10, "p": 326, "air": ["FR", "HV"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-06-07", "back": "2027-06-21", "days": 14, "p": 336, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-06-01", "back": "2027-06-06", "days": 5, "p": 341, "air": ["FR", "HV"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-06-14", "back": "2027-06-21", "days": 7, "p": 351, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-06-09", "back": "2027-06-20", "days": 11, "p": 354, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-06-12", "back": "2027-06-20", "days": 8, "p": 361, "air": ["FR", "HV"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-06-10", "back": "2027-06-19", "days": 9, "p": 365, "air": ["TP", "IB"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "LIN"], "go": "2027-06-05", "back": "2027-06-08", "days": 3, "p": 227, "air": ["TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-06-05", "back": "2027-06-11", "days": 6, "p": 231, "air": ["TP"]},
   {"city": "MIL", "from": ["BGY", "PDL"], "to": ["PDL", "MXP"], "go": "2027-06-05", "back": "2027-06-10", "days": 5, "p": 236, "air": ["FR", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "LIN"], "go": "2027-06-04", "back": "2027-06-08", "days": 4, "p": 236, "air": ["TP"]},
   {"city": "MIL", "from": ["LIN", "PDL"], "to": ["PDL", "LIN"], "go": "2027-06-03", "back": "2027-06-08", "days": 5, "p": 237, "air": ["TP"]},
   {"city": "MIL", "from": ["BGY", "PDL"], "to": ["PDL", "BGY"], "go": "2027-06-02", "back": "2027-06-16", "days": 14, "p": 239, "air": ["FR", "TP"]},
   {"city": "MIL", "from": ["LIN", "PDL"], "to": ["PDL", "MXP"], "go": "2027-06-03", "back": "2027-06-11", "days": 8, "p": 245, "air": ["TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "LIN"], "go": "2027-06-02", "back": "2027-06-08", "days": 6, "p": 245, "air": ["TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-07-01", "back": "2027-07-07", "days": 6, "p": 336, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-07-01", "back": "2027-07-16", "days": 15, "p": 345, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-07-06", "back": "2027-07-20", "days": 14, "p": 360, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-07-12", "back": "2027-07-18", "days": 6, "p": 377, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-07-01", "back": "2027-07-11", "days": 10, "p": 378, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-07-01", "back": "2027-07-10", "days": 9, "p": 386, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-07-21", "back": "2027-07-31", "days": 10, "p": 386, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-07-02", "back": "2027-07-11", "days": 9, "p": 389, "air": ["LX", "LH"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-07-01", "back": "2027-07-03", "days": 2, "p": 288, "air": ["W4", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-07-01", "back": "2027-07-13", "days": 12, "p": 289, "air": ["W4", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-07-01", "back": "2027-07-17", "days": 16, "p": 289, "air": ["W4", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-07-01", "back": "2027-07-19", "days": 18, "p": 289, "air": ["W4", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-07-01", "back": "2027-07-11", "days": 10, "p": 289, "air": ["W4", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-07-05", "back": "2027-07-07", "days": 2, "p": 290, "air": ["LX", "LX"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-07-01", "back": "2027-07-08", "days": 7, "p": 292, "air": ["W4", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-07-02", "back": "2027-07-06", "days": 4, "p": 293, "air": ["W4", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-08-23", "back": "2027-08-29", "days": 6, "p": 377, "air": ["LX", "LX"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-08-10", "back": "2027-08-17", "days": 7, "p": 384, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-08-20", "back": "2027-08-30", "days": 10, "p": 396, "air": ["EW", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-08-01", "back": "2027-08-13", "days": 12, "p": 407, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-08-01", "back": "2027-08-12", "days": 11, "p": 408, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-08-08", "back": "2027-08-15", "days": 7, "p": 408, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-08-05", "back": "2027-08-11", "days": 6, "p": 408, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-08-07", "back": "2027-08-15", "days": 8, "p": 408, "air": ["TP", "TP"]},
   {"city": "MIL", "from": ["LIN", "PDL"], "to": ["PDL", "MXP"], "go": "2027-08-29", "back": "2027-08-31", "days": 2, "p": 286, "air": ["TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-08-25", "back": "2027-08-29", "days": 4, "p": 290, "air": ["LX", "LX"]},
   {"city": "MIL", "from": ["LIN", "PDL"], "to": ["PDL", "MXP"], "go": "2027-08-29", "back": "2027-08-30", "days": 1, "p": 293, "air": ["TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-08-24", "back": "2027-08-29", "days": 5, "p": 296, "air": ["W4", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-08-17", "back": "2027-08-20", "days": 3, "p": 298, "air": ["W4", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-08-16", "back": "2027-08-23", "days": 7, "p": 298, "air": ["LX", "LX"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-08-17", "back": "2027-08-19", "days": 2, "p": 299, "air": ["W4", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "MXP"], "go": "2027-08-19", "back": "2027-08-24", "days": 5, "p": 299, "air": ["W4", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-09-01", "back": "2027-09-08", "days": 7, "p": 361, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-09-09", "back": "2027-09-12", "days": 3, "p": 361, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-09-04", "back": "2027-09-19", "days": 15, "p": 389, "air": ["TP", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-09-03", "back": "2027-09-12", "days": 9, "p": 392, "air": ["FR", "TP"]},
   {"city": "BLQ", "from": ["BLQ", "PDL"], "to": ["PDL", "BLQ"], "go": "2027-09-01", "back": "2027-09-12", "days": 11, "p": 400, "air": ["FR", "TP"]},
   {"city": "MIL", "from": ["BGY", "PDL"], "to": ["PDL", "BGY"], "go": "2027-09-14", "back": "2027-09-29", "days": 15, "p": 219, "air": ["FR", "TP"]},
   {"city": "MIL", "from": ["BGY", "PDL"], "to": ["PDL", "BGY"], "go": "2027-09-15", "back": "2027-09-22", "days": 7, "p": 232, "air": ["FR", "TP"]},
   {"city": "MIL", "from": ["BGY", "PDL"], "to": ["PDL", "BGY"], "go": "2027-09-22", "back": "2027-09-30", "days": 8, "p": 238, "air": ["FR", "TP"]},
   {"city": "MIL", "from": ["BGY", "PDL"], "to": ["PDL", "BGY"], "go": "2027-09-09", "back": "2027-09-29", "days": 20, "p": 238, "air": ["FR", "TP"]},
   {"city": "MIL", "from": ["BGY", "PDL"], "to": ["PDL", "BGY"], "go": "2027-09-14", "back": "2027-09-27", "days": 13, "p": 238, "air": ["FR", "TP"]},
   {"city": "MIL", "from": ["BGY", "PDL"], "to": ["PDL", "MXP"], "go": "2027-09-13", "back": "2027-09-28", "days": 15, "p": 243, "air": ["FR", "TP"]},
   {"city": "MIL", "from": ["MXP", "PDL"], "to": ["PDL", "BGY"], "go": "2027-09-18", "back": "2027-09-22", "days": 4, "p": 245, "air": ["TP"]},
   {"city": "MIL", "from": ["LIN", "PDL"], "to": ["PDL", "BGY"], "go": "2027-09-21", "back": "2027-09-30", "days": 9, "p": 248, "air": ["TP"]}
  ],
  "excluded": [
   ["São Jorge", "Quarta isola possibile solo in giornata, al posto del giro di Pico. Le famose fajãs richiedono una notte in più.", "https://www.atlanticoline.pt/en/timetable/"],
   ["Flores e Corvo", "Bellissime ma lontane, con voli che dipendono dal vento: non ci stanno in dieci giorni.", "https://www.visitazores.com/en"],
   ["Terceira, Graciosa e Santa Maria", "Servirebbero altri voli e altre notti: meglio un secondo viaggio.", "https://www.visitazores.com/en"],
   ["Bagno nella Lagoa do Fogo", "È riserva naturale e non si può. Per nuotare ci sono spiagge e piscine naturali.", "https://parquesnaturais.azores.gov.pt/en"]
  ],
  "sources": [
   ["Skyscanner, voli", "https://www.skyscanner.it/"],
   ["Booking, alloggi", "https://www.booking.com/"],
   ["Azores Airlines, voli Ponta Delgada–Horta", "https://flights.azoresairlines.pt/en/flights-from-ponta-delgada-to-horta"],
   ["Azores Airlines, voli Pico–Ponta Delgada", "https://flights.azoresairlines.pt/en/flights-from-pico-to-ponta-delgada"],
   ["Atlânticoline, orari dei traghetti", "https://www.atlanticoline.pt/en/timetable/"],
   ["Tariffe dei traghetti 2026", "https://byacores.com/en/atlanticoline-schedules-prices/"],
   ["Visit Azores, sentieri ufficiali e tracce GPX", "https://trails.visitazores.com/"],
   ["Sentieri chiusi e avvisi", "https://trails.visitazores.com/en/alerts"],
   ["Casa da Montanha, prenotazione della salita al Pico", "https://parquesnaturais.azores.gov.pt/en/parques/5/centro/7/bilheteira"],
   ["Futurismo, uscite per i cetacei", "https://www.futurismo.pt/tours/whale-watching-in-ponta-delgada-sao-miguel-azores/"],
   ["Parque Terra Nostra", "https://www.parqueterranostra.com/en/the-garden/what-you-need-to-know/visit-the-garden/"],
   ["Caldeira Velha, orari", "https://parquesnaturais.azores.gov.pt/en/parques/9/centro/21/horarios"],
   ["DiscoverCars, noleggio a São Miguel", "https://www.discovercars.com/it/portugal-azores-islands/ponta-delgada/pdl"],
   ["Tassa di soggiorno a São Miguel", "https://www.theportugalnews.com/pt/noticias/2024-12-03/nova-taxa-turistica-nos-acores/203960"],
   ["Horta, mappa a piedi del centro", "https://azorescruise.visitazores.com/media/filer_public/5a/4d/5a4dc984-bfb1-4830-a8eb-2ee749701246/horta_city_map.pdf#page=1"],
   ["Ponta Delgada, visita alle serre di ananas", "https://ananasdosacores.pt/plantacao/"],
   ["São Miguel, tour in quad ANC a Sete Cidades", "https://atazores.com/en/produto/quad-2pax-excursao-off-road-sete-cidades-half-day/"]
  ]
 },
 "JP": {
  "title": "Quindici giorni, dai neon ai monasteri",
  "when": "5–19 giugno",
  "pitch": "Tokyo e Kyoto, i santuari di Nikkō, una notte dai monaci e Super Nintendo World.",
  "note": "Tokyo, Nikkō, Kyoto, Nara, Kōyasan e Osaka, con tredici notti sul posto. Si gira in treno e metro, senza auto. Giugno costa meno dell’estate piena, ma è la stagione delle piogge: per questo ogni giorno ha un’alternativa al coperto.",
  "flight": 721,
  "transport": 290,
  "food": 230,
  "italy": 25,
  "reserve": 90,
  "extra": 0,
  "car": 0,
  "carSeats": 4,
  "fit": [12, 16],
  "costNotes": ["Treni e metro: circa 290 € secondo le tratte elencate giorno per giorno, di cui 164 € per i due Shinkansen. Non c’è margine: il Monte Takao, il lago Kawaguchi e la spedizione dei bagagli sono a parte.", "Mangiare: circa 16 € al giorno, tra konbini, ramen, mercati e qualche cena più comoda. Al tempio cena e colazione sono comprese.", "A Kyoto si paga la tassa di soggiorno: circa 1.000 ¥ a testa per cinque notti, meno di 6 €. Non è nel totale, come le eventuali tasse di Osaka, Nikkō e Kōyasan.", "Cambio usato: 173,57 ¥ per 1 €."],
  "stays": [
   {"name": "Tokyo", "lat": 35.6988, "lng": 139.7985, "nights": 3, "day": 1},
   {"name": "Nikkō", "lat": 36.7534, "lng": 139.5997, "nights": 1, "day": 4},
   {"name": "Kyoto", "lat": 34.9927, "lng": 135.7549, "nights": 5, "day": 5},
   {"name": "Kōyasan", "lat": 34.2128, "lng": 135.5832, "nights": 1, "day": 10},
   {"name": "Osaka", "lat": 34.668, "lng": 135.4844, "nights": 2, "day": 11},
   {"name": "Tokyo", "lat": 35.6988, "lng": 139.7985, "nights": 1, "day": 13}
  ],
  "days": [
   {
    "date": "2027-06-05",
    "title": "Si parte da Bologna",
    "base": "In volo",
    "plan": "Volo SAS con scalo a Copenaghen verso Tokyo Haneda, con arrivo il giorno dopo. Prima di prenotare controllate la coincidenza: a inizio giugno 2026 il volo da Bologna partiva la sera, con una notte a Copenaghen e arrivo un giorno più tardi.",
    "walk": "",
    "km": 0,
    "cover": "jp-hero",
    "acts": [],
    "stops": [],
    "legs": [
     {"from": "Bologna (BLQ)", "to": "Copenaghen (CPH)", "mode": "volo", "line": "SAS, prima tratta", "dur": "2h10", "cost": "nel biglietto A/R", "per": "persona", "status": "da confermare", "note": "Orari 2027 non verificati. Nell'orario 2026 il volo del mattino partiva solo dal 20/6; prima c'era quello delle 20:05, con notte a Copenaghen e arrivo a Tokyo un giorno dopo.", "url": "https://info.flightmapper.net/route/SAS_SK_BLQ_CPH"},
     {"from": "Copenaghen (CPH)", "to": "Tokyo Haneda (HND)", "mode": "volo", "line": "SAS, seconda tratta", "dep": "12:45", "arr": "07:55", "dur": "12h10", "cost": "nel biglietto A/R", "per": "persona", "status": "da confermare", "note": "Arrivo il giorno seguente. Orario dell'estate 2026: quello 2027 è da controllare sul biglietto.", "url": "https://info.flightmapper.net/route/SAS_SK_CPH_HND"}
    ],
    "treks": [],
    "food": [],
    "rain": []
   },
   {
    "date": "2027-06-06",
    "title": "Asakusa e le due rive del Sumida",
    "base": "Tokyo",
    "plan": "Dopo il check-in salite sulla terrazza di fronte al Kaminarimon. Entrate ad Asakusa dalla grande lanterna, poi passate dal tempio al santuario e al fiume. Se il fuso si fa sentire, fermatevi sulla prima sponda.",
    "walk": "4–8 km",
    "km": 8.0,
    "cover": "JP-1-0",
    "acts": [
     {"id": "JP-1-terrazza", "name": "Terrazza del centro turistico di Asakusa", "lat": 35.71065, "lng": 139.79652, "desc": "Salite all’ottavo piano per vedere dall’alto la strada di Nakamise e il tetto del Sensō-ji. Dedicateci 15 minuti prima di attraversare la strada verso la lanterna.", "price": 0, "mode": "Base", "on": true, "url": "https://www.culture.city.taito.lg.jp/en/facilities/00001c00000000000002000000540085", "official": true, "q": "Asakusa Culture Tourist Information Center, Tokyo"},
     {"id": "JP-1-0", "name": "Sensō-ji e Asakusa", "lat": 35.7148, "lng": 139.7967, "desc": "Il tempio più antico di Tokyo, con la grande lanterna rossa e la via delle bancarelle.", "price": 0, "mode": "Base", "on": true, "url": "https://www.senso-ji.jp/english/", "official": true},
     {"id": "JP-1-jinja", "name": "Asakusa Jinja", "lat": 35.71492, "lng": 139.79755, "desc": "A destra della sala principale del Sensō-ji trovate il santuario scintoista legato ai fondatori del tempio. Osservate i leoni di pietra e le corde di paglia del portale. Circa 20 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/spot/383/index.html", "official": true, "q": "Asakusa Shrine, Tokyo"},
     {"id": "JP-1-1", "name": "Parco Sumida", "lat": 35.7145, "lng": 139.8008, "desc": "Passeggiata lungo il fiume, con lo Skytree dall’altra parte.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false, "q": "Sumida Park, Taito City, Tokyo"},
     {"id": "JP-1-river", "name": "Sumida River Walk e Tokyo Mizumachi", "lat": 35.7119, "lng": 139.8022, "desc": "Attraversate il Sumida sulla passerella accanto ai treni. Sull’altra sponda proseguite sotto la ferrovia, fra caffè e negozi fino allo Skytree. Basta guardare la torre dal basso.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/it/spot/1795/index.html", "official": true, "q": "Sumida River Walk, Tokyo"},
     {"id": "JP-1-2", "name": "Tokyo Skytree", "lat": 35.7101, "lng": 139.8107, "desc": "La torre più alta del Giappone. Salite solo se il cielo è limpido e vi resta energia.", "price": 10.37, "mode": "Facoltativa", "on": false, "url": "https://en.tokyo-skytree.jp/ticket/", "official": true}
    ],
    "stops": [],
    "legs": [
     {"from": "Haneda Terminal 3", "to": "Asakusabashi", "mode": "treno", "line": "Keikyu + Toei Asakusa Line, diretto", "dep": "09:15", "arr": "09:56", "dur": "41 min", "cost": "550 ¥ (3,17 €)", "eur": 3.17, "per": "persona", "status": "ufficiale", "note": "Orario 2026 dei giorni festivi. Ora valida se si atterra verso le 8.", "url": "https://ekitan.com/transit/fare/sf-9624/st-1492"},
     {"from": "Asakusabashi", "to": "Hotel", "mode": "piedi", "dur": "15 min", "cost": "gratis", "eur": 0.0, "per": "persona", "status": "stima", "note": "Circa 1 km; lasciare i bagagli prima del check-in."},
     {"from": "Tokyo", "to": "Tokyo", "mode": "metro", "dur": "72 ore", "cost": "2.000 ¥ (11,52 €)", "eur": 11.52, "per": "persona", "status": "ufficiale", "note": "Prezzo dal 14/3/2026 (24h 1.000 ¥, 48h 1.500 ¥). Attivarlo il pomeriggio del 6: copre fino al 9. Non vale su JR.", "url": "https://www.kotsu.metro.tokyo.jp/pickup_information/news/subway/2026/sub_p_2026013012379_h.html", "pass": "Tokyo Subway Ticket, 72 ore"},
     {"from": "Asakusabashi", "to": "Asakusa", "mode": "metro", "line": "Toei Asakusa Line", "dep": "15:30", "arr": "15:33", "dur": "3 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "180 ¥ senza pass. Corse frequenti.", "url": "https://ekitan.com/transit/fare/sf-1492/st-1491?dt=20270113&tm=0715"}
    ],
    "treks": [],
    "food": [
     {"type": "ristorante", "name": "Asakusa Ramen Yoroiya (与ろゐ屋)", "place": "Asakusa, a due passi da Sensō-ji", "meal": "pranzo", "what": "Ramen di soia al profumo di yuzu, con l'uovo a doppio tuorlo", "price": "ramen speciale circa 1.050 ¥ (6 €)", "closed": "", "url": "https://www.nap-camp.com/mag/62854", "sure": false, "lat": 35.71276, "lng": 139.79677},
     {"type": "ristorante", "name": "Kura Sushi Asakusa ROX (くら寿司)", "place": "Asakusa, 4º piano del ROX", "meal": "cena", "what": "Kaitenzushi enorme e facile per sette: ognuno paga i propri piattini", "price": "piattini da circa 145 ¥ (0,84 €), pasto medio 1.300 ¥ (7,5 €)", "closed": "", "url": "https://r.gnavi.co.jp/pgdbw9gg0000/menu1/", "sure": false, "lat": 35.71294, "lng": 139.79314},
     {"type": "supermercato", "name": "Summit Ryōgoku Ishihara (サミット)", "place": "Ryōgoku, circa 300 m dall'hotel", "meal": "spesa", "what": "Il supermercato più vicino all'hotel, aperto 9:00–24:00: bento e colazioni", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E3%82%B5%E3%83%9F%E3%83%83%E3%83%88/9368", "sure": false, "lat": 35.70162, "lng": 139.79882}
    ],
    "rain": [
     {"title": "Edo-Tokyo Museum", "desc": "Riaperto il 31 marzo 2026 dopo i lavori: ricostruzioni della vecchia Edo, a Ryōgoku. Sostituisce la passeggiata al parco Sumida; domenica 9:30–17:30.", "price": "800 ¥ (4,61 €)", "closed": "chiuso lunedì", "url": "https://www.edo-tokyo-museum.or.jp/en/information/guide/", "lat": 35.69645, "lng": 139.79608},
     {"title": "Acquario di Sumida (Skytree Town)", "desc": "Pinguini e meduse ai piedi dello Skytree. Meglio dell'osservatorio con le nuvole basse e del lungofiume sotto la pioggia.", "price": "2.700 ¥ (15,56 €)", "closed": "", "url": "https://www.walkerplus.com/spot/ar0313s06410/price.html", "lat": 35.7101, "lng": 139.80933}
    ],
    "outings": [
     {"title": "Dalla lanterna alla ferrovia sul fiume", "time": "15:45–18:30", "dist": "3–5 km", "note": "Fate una prima sosta al tempio e un’altra lungo il Sumida. Se non salite sulla torre, per tornare ad Asakusa seguite il fiume fino al ponte Azuma.", "ids": ["JP-1-terrazza", "JP-1-jinja", "JP-1-river"], "route": ["JP-1-terrazza", "JP-1-0", "JP-1-jinja", "JP-1-river", "Tokyo Mizumachi, Sumida, Tokyo"]}
    ]
   },
   {
    "date": "2027-06-07",
    "title": "Tokyo dal bosco ai neon",
    "base": "Tokyo",
    "plan": "Dal santuario Meiji attraversate Harajuku e scendete verso Shibuya passando da Cat Street. Nel tardo pomeriggio prendete la metro per Shinjuku. Scegliete un solo osservatorio per lasciare tempo ai vicoli della sera.",
    "walk": "13–19 km",
    "km": 19.0,
    "cover": "JP-2-0",
    "acts": [
     {"id": "JP-2-0", "name": "Meiji Jingū", "lat": 35.6764, "lng": 139.6993, "desc": "Il santuario nel bosco, sotto torii di legno altissimi. Meglio al mattino.", "price": 0, "mode": "Base", "on": true, "url": "https://www.meijijingu.or.jp/en/", "official": true},
     {"id": "JP-2-yoyogi", "name": "Parco Yoyogi", "lat": 35.6715, "lng": 139.6949, "desc": "Dopo il Meiji Jingū rientrate verso l’ingresso di Harajuku e allungate il giro fino ai prati e alle fontane del parco. Concedetevi 40 minuti prima di Takeshita-dōri.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.gotokyo.org/en/spot/21/index.html", "official": true, "q": "Yoyogi Park, Tokyo"},
     {"id": "JP-2-1", "name": "Harajuku e Takeshita-dōri", "lat": 35.6715, "lng": 139.703, "desc": "Moda di strada, crêpe e vicoli affollati.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-2-cat", "name": "Omotesandō e Cat Street", "lat": 35.6671, "lng": 139.7058, "desc": "All’uscita di Takeshita-dōri scendete verso Omotesandō. Attraversate il viale e seguite i negozi vintage e i piccoli cortili di Cat Street verso Shibuya. Circa 45 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/destinations/western-tokyo/harajuku/index.html", "official": true, "q": "Cat Street, Jingumae, Tokyo"},
     {"id": "JP-2-miyashita", "name": "Tetto di Miyashita Park", "lat": 35.66192, "lng": 139.70176, "desc": "Salite sul tetto del complesso per una pausa sopra i binari. Guardate i treni passare fra i palazzi e scendete all’estremità di Shibuya per raggiungere Hachikō. Circa 30 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/it/spot/1844/index.html", "official": true, "q": "Shibuya Miyashita Park, Tokyo"},
     {"id": "JP-2-2", "name": "Incrocio di Shibuya", "lat": 35.6595, "lng": 139.7005, "desc": "L’attraversamento più famoso del mondo e la statua di Hachikō.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-2-3", "name": "Shibuya Sky", "lat": 35.6585, "lng": 139.7022, "desc": "Terrazza sopra l’incrocio da prenotare. Scegliete un turno prima delle 16:30 oppure posticipate la metro per Shinjuku e rinunciate al municipio.", "price": 19.59, "mode": "Facoltativa", "on": false, "url": "https://www.gotokyo.org/en/spot/1749/index.html", "official": true, "group": "panorama"},
     {"id": "JP-2-tocho", "name": "Osservatorio del municipio di Tokyo", "lat": 35.6895, "lng": 139.69171, "desc": "Dall’uscita ovest di Shinjuku andate verso le torri del municipio. Riservate 45–60 minuti, coda inclusa. Controllate quale osservatorio è aperto quel lunedì. Alternativa gratuita a Shibuya Sky.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/spot/74/", "official": true, "group": "panorama", "q": "Tokyo Metropolitan Government Building No. 1, Tokyo"},
     {"id": "JP-2-4", "name": "Shinjuku e Omoide Yokochō", "lat": 35.693, "lng": 139.7007, "desc": "Neon, grattacieli e il vicolo delle griglie per la cena.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-2-golden", "name": "Golden Gai", "lat": 35.6941, "lng": 139.7047, "desc": "Dopo gli spiedini attraversate Shinjuku fino ai vicoli delle minuscole insegne. Fate il giro a piedi in 20–30 minuti. Se entrate in un bar, controllate il coperto e dividetevi in gruppetti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/spot/62/", "official": true, "q": "Shinjuku Golden Gai, Tokyo"}
    ],
    "stops": [],
    "legs": [
     {"from": "Hotel", "to": "Meiji Jingū / Harajuku", "mode": "metro", "line": "Toei + Tokyo Metro", "dep": "08:30", "arr": "09:15", "dur": "45 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "stima"},
     {"from": "Harajuku", "to": "Shibuya", "mode": "piedi", "dep": "12:00", "arr": "13:30", "dur": "1 h 30 con soste", "cost": "gratis", "eur": 0.0, "per": "persona", "status": "stima", "note": "Via Cat Street e Miyashita Park."},
     {"from": "Shibuya", "to": "Shinjuku", "mode": "metro", "line": "Tokyo Metro", "dep": "17:30", "arr": "17:45", "dur": "15 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "stima"},
     {"from": "Shinjuku-sanchōme", "to": "Hotel", "mode": "metro", "line": "Toei + Tokyo Metro", "dep": "21:30", "arr": "22:10", "dur": "40 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "stima"}
    ],
    "treks": [],
    "food": [
     {"type": "ristorante", "name": "Harajuku Gyōza-rō (原宿餃子楼)", "place": "Harajuku, dietro Omotesandō", "meal": "pranzo", "what": "Ravioli alla piastra o bolliti; solo contanti, fila scorrevole", "price": "6 ravioli circa 340–395 ¥ (2 €), set pranzo 790–990 ¥ (5–6 €), prezzi 2023", "closed": "", "url": "https://www.fashionsnap.com/article/2023-07-16/harajuku-gyoza/", "sure": false, "lat": 35.66756, "lng": 139.70619},
     {"type": "ristorante", "name": "Torien (鳥園)", "place": "Shinjuku, Omoide Yokochō", "meal": "cena", "what": "Izakaya di yakitori con 180 posti: raro nel vicolo, adatto a sette", "price": "spesa media 2.500 ¥ (14 €), coperto 324 ¥", "closed": "", "url": "https://r.gnavi.co.jp/ga3y900/", "sure": false, "lat": 35.69297, "lng": 139.69968},
     {"type": "supermercato", "name": "Maruetsu Petit Ryōgoku Midori 1-chōme (マルエツプチ)", "place": "Ryōgoku, circa 500 m dall'hotel", "meal": "spesa", "what": "Aperto 24 ore: comodo rientrando tardi da Shinjuku", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E3%83%9E%E3%83%AB%E3%82%A8%E3%83%84%E3%83%97%E3%83%81/954", "sure": false, "lat": 35.69427, "lng": 139.79868}
    ],
    "rain": [
     {"title": "National Art Center, Tokyo", "desc": "Grande museo di vetro a Roppongi, aperto di lunedì. Da visitare al posto dei vicoli di Harajuku; mostra «DIVA» annunciata fino al 19 luglio 2027.", "price": "mostre a pagamento, da confermare", "closed": "chiuso martedì", "url": "https://www.nact.jp/english/", "lat": 35.66534, "lng": 139.72644},
     {"title": "Meiji Jingū Museum", "desc": "Museo del santuario, lungo il viale sud, aperto di lunedì. Riparo utile se piove durante la visita al bosco di Meiji.", "price": "1.000 ¥ (5,76 €)", "closed": "chiuso giovedì", "url": "https://www.museum.or.jp/museum/2629", "lat": 35.67235, "lng": 139.70217}
    ],
    "outings": [
     {"title": "A piedi da Harajuku a Shibuya", "time": "10:15–14:00", "dist": "4–6 km", "note": "Il parco è la deviazione del mattino. Il percorso su Maps inizia a Takeshita-dōri e termina all’incrocio. Tenetevi il pomeriggio per il quartiere o per Shibuya Sky.", "ids": ["JP-2-yoyogi", "JP-2-cat", "JP-2-miyashita"], "route": ["JP-2-1", "JP-2-cat", "JP-2-miyashita", "JP-2-2"]},
     {"title": "Shinjuku da ovest a est", "time": "17:45–21:30", "dist": "3–4 km", "note": "Dal municipio tornate verso Omoide Yokochō per la cena. Dopo Golden Gai raggiungete Shinjuku-sanchōme per il rientro.", "ids": ["JP-2-tocho", "JP-2-golden"], "route": ["Tochomae Station, Tokyo", "JP-2-tocho", "JP-2-4", "JP-2-golden", "Shinjuku-sanchome Station, Tokyo"]}
    ]
   },
   {
    "date": "2027-06-08",
    "title": "Tokyo, Palazzo imperiale e Akihabara",
    "base": "Tokyo",
    "plan": "Colazione presto a Tsukiji, poi visita guidata al Palazzo imperiale e passeggiata nei Giardini Orientali. Nel pomeriggio Ueno, Ameyoko e il santuario di Kanda. Chiudete fra le sale giochi di Akihabara. Per Takao o il Fuji scegliete un’altra data se avete prenotato il Palazzo.",
    "walk": "12–18 km",
    "km": 18.0,
    "cover": "JP-3-2",
    "acts": [
     {"id": "JP-3-0", "name": "Mercato di Tsukiji", "lat": 35.6655, "lng": 139.7707, "desc": "Il mercato esterno per una colazione di pesce, omelette dolci e tè. Meglio prima delle dieci.", "price": 0, "mode": "Base", "on": true, "url": "https://www.tsukiji.or.jp/english/", "official": true, "q": "Tsukiji Outer Market, Tokyo"},
     {"id": "JP-3-kokyo", "name": "Palazzo imperiale di Tokyo · visita guidata", "lat": 35.68402, "lng": 139.75849, "desc": "Presentatevi alle 09:30 al cancello Kikyō-mon con passaporti originali e numero del permesso. Dalle 10:00 alle 11:15 si percorrono circa 2,2 km fra fossati, torre Fujimi e piazzale del palazzo. La visita si svolge all’aperto. Le sale interne restano chiuse.", "price": 0, "mode": "Base", "on": true, "url": "https://sankan.kunaicho.go.jp/english/guide/koukyo.html", "official": true, "links": [["Prenota la visita", "https://sankan.kunaicho.go.jp/register/month/1001?locale=en"], ["Mappa ufficiale e orari", "https://www.kunaicho.go.jp/wp-content/uploads/2026/10/illustrationmap-e.pdf#page=1"]], "q": "Kikyo-mon Gate, Imperial Palace, Chiyoda, Tokyo"},
     {"id": "JP-3-higashi", "name": "Giardini Orientali del Palazzo imperiale", "lat": 35.6857, "lng": 139.7616, "desc": "Uscite da Kikyō-mon e raggiungete Ōte-mon all’esterno della cinta. Entrate liberamente per vedere i corpi di guardia, il giardino Ninomaru e il basamento del mastio di Edo. Calcolate 60–90 minuti. Chiusura ordinaria il lunedì e il venerdì.", "price": 0, "mode": "Base", "on": true, "url": "https://www.kunaicho.go.jp/en/visit/event/higashigyoen/index.html", "official": true, "q": "Ote-mon Gate, Imperial Palace East Gardens, Tokyo"},
     {"id": "JP-3-1", "name": "Parco di Ueno e Ameyoko", "lat": 35.7146, "lng": 139.773, "desc": "Laghetto dei loti, templi e il mercato sotto la ferrovia.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-3-6", "name": "Museo nazionale di Tokyo", "lat": 35.7188, "lng": 139.7761, "desc": "Armature, stampe e scultura buddhista nel parco di Ueno. Servono due o tre ore.", "price": 5.76, "mode": "Facoltativa", "on": false, "url": "https://www.tnm.jp/modules/r_free_page/index.php?id=113&lang=en", "official": true},
     {"id": "JP-3-shinobazu", "name": "Shinobazu e l’isola del Bentendō", "lat": 35.7121, "lng": 139.771, "desc": "Dal parco di Ueno scendete allo stagno. Seguite la passerella fino al padiglione ottagonale e osservate le distese di foglie di loto. Tornate verso i banchi di Ameyoko. Circa 30 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/spot/400/index.html", "official": true, "q": "Shinobazu Pond Bentendo, Ueno, Tokyo"},
     {"id": "JP-3-kanda", "name": "Kanda Myōjin", "lat": 35.70197, "lng": 139.76775, "desc": "Da Okachimachi puntate verso il santuario. Cercate i portafortuna legati all’elettronica, poi scendete verso i negozi di Akihabara. Riservate 30 minuti oltre alla camminata.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/spot/17/index.html", "official": true, "q": "Kanda Myojin Shrine, Tokyo"},
     {"id": "JP-3-2", "name": "Akihabara", "lat": 35.6984, "lng": 139.7731, "desc": "Elettronica, manga e sale giochi su più piani.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-3-3", "name": "teamLab Planets", "lat": 35.6492, "lng": 139.7896, "desc": "Mostra immersiva in cui si cammina scalzi nell’acqua. Da prenotare.", "price": 20.74, "mode": "Facoltativa", "on": false, "url": "https://www.teamlab.art/en/e/planets/", "official": true},
     {"id": "JP-3-4", "name": "Monte Takao", "lat": 35.6251, "lng": 139.2436, "desc": "Montagna boscosa a un’ora da Tokyo, con un tempio a mezza costa. Il prezzo è il treno andata e ritorno; la funivia è a parte.", "price": 10, "mode": "Alternativa", "on": false, "url": "https://www.takaotozan.co.jp/", "official": true, "wholeDay": true},
     {"id": "JP-3-5", "name": "Lago Kawaguchi e Monte Fuji", "lat": 35.517, "lng": 138.752, "desc": "Il Fuji visto dal lago. In giugno è spesso coperto: decidete la sera prima guardando le previsioni. Il prezzo è il trasporto.", "price": 25.35, "mode": "Alternativa", "on": false, "url": "https://hiddenjapan-gems.com/shinjuku-kawaguchiko-bus/", "official": false, "wholeDay": true}
    ],
    "stops": [],
    "legs": [
     {"from": "Hotel", "to": "Tsukiji", "mode": "metro", "line": "Toei / Tokyo Metro", "dep": "07:00", "arr": "07:35", "dur": "35 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "stima", "note": "Colazione al mercato fino alle 08:35. Senza prenotazione, saltate il mercato e andate direttamente al cancello prima delle 09:00."},
     {"from": "Tsukiji", "to": "Kikyō-mon", "mode": "metro", "dep": "08:35", "arr": "09:20", "dur": "45 min", "cost": "nel pass da 72 ore", "status": "stima", "note": "Linea Hibiya fino a Hibiya, poi a piedi lungo i fossati. Per i controlli seguite l’orario del permesso.", "url": "https://www.tokyometro.jp/en/route_station/index.html"},
     {"from": "Kikyō-mon", "to": "Ōte-mon e Giardini Orientali", "mode": "piedi", "dep": "11:15", "arr": "13:00", "dur": "1 h 45", "cost": "gratis", "status": "stima", "note": "Il percorso nei giardini è autonomo. Pranzo vicino a Ōtemachi.", "url": "https://www.kunaicho.go.jp/en/visit/event/higashigyoen/index.html"},
     {"from": "Ōtemachi", "to": "Ueno", "mode": "metro", "dep": "13:35", "arr": "14:00", "dur": "25 min", "cost": "nel pass da 72 ore", "status": "stima", "note": "Linea Tōzai fino a Nihombashi e cambio sulla Ginza Line per Ueno.", "url": "https://www.tokyometro.jp/en/route_station/index.html"},
     {"from": "Ueno", "to": "Akihabara", "mode": "piedi", "dep": "15:40", "arr": "17:15", "dur": "1 h 35 con soste", "cost": "gratis", "status": "stima", "note": "Passate da Ameyoko e Kanda Myōjin. Per accorciare scendete direttamente lungo la ferrovia."},
     {"from": "Akihabara", "to": "Hotel", "mode": "metro", "line": "Toei / Tokyo Metro", "dep": "19:30", "arr": "20:00", "dur": "30 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "stima"},
     {"from": "Stazione di Tokyo", "to": "Takaosanguchi", "mode": "treno", "line": "JR Chuo + Keio", "dur": "1h10–1h18", "cost": "690–1.180 ¥ a tratta", "per": "persona", "status": "ufficiale", "note": "Andata per il Monte Takao, solo se lo scegliete: non è nel totale.", "url": "https://ekitan.com/transit/fare/sf-2445/st-2590", "opt": true}
    ],
    "treks": [
     {"name": "Monte Takao: salita dal sentiero 6, discesa dal sentiero 1", "km": 7.1, "dur": "3h senza soste", "gain": 411, "max": 599, "level": "medio", "shape": "anello", "url": "https://www.japan.travel/en/sports/hiking/courses/mt-takao/", "note": "Salita e quota sono quelle del percorso ufficiale di 6 km."}
    ],
    "food": [
     {"type": "street food", "name": "Kitsuneya (きつねや)", "place": "Tsukiji, mercato esterno", "meal": "pranzo", "what": "Horumon-don: riso con stufato di frattaglie al miso; bancone piccolo, dividetevi", "price": "horumon-don circa 850–900 ¥ (5 €), prezzi di guide non recenti", "closed": "chiuso domenica, festivi e giorni di chiusura del mercato", "url": "https://matcha-jp.com/jp/7556", "sure": false, "lat": 35.66571, "lng": 139.76984},
     {"type": "ristorante", "name": "Kanda Matsuya (神田まつや)", "place": "Kanda, 10 minuti a piedi da Akihabara", "meal": "cena", "what": "Soba fatta a mano dal 1884; ultimo ordine alle 20:00", "price": "spesa media 1.000–1.500 ¥ (6–9 €)", "closed": "chiuso domenica", "url": "https://visit-chiyoda.tokyo/app/spot/detail/359", "sure": false, "lat": 35.69619, "lng": 139.76883},
     {"type": "supermercato", "name": "Life Kanda-Izumichō (ライフ)", "place": "Tra Akihabara e Asakusabashi", "meal": "spesa", "what": "Sulla strada da Akihabara all'hotel, aperto 9:30–24:00", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E3%83%A9%E3%82%A4%E3%83%95/2349", "sure": false, "lat": 35.69967, "lng": 139.78013}
    ],
    "rain": [
     {"title": "Museo nazionale di natura e scienza (Ueno)", "desc": "Dinosauri, animali e scienza giapponese, tutto al coperto. Sostituisce la passeggiata nel parco di Ueno; aperto di martedì, 9:00–17:00.", "price": "630 ¥ (3,63 €)", "closed": "chiuso lunedì", "url": "https://www.museum.or.jp/museum/2264", "lat": 35.7159, "lng": 139.77669}
    ],
    "outings": [
     {"title": "Il complesso imperiale e l’antico castello di Edo", "time": "09:30–13:00", "dist": "4–5 km", "note": "Per martedì 8 giugno 2027 verificate il calendario e fate una richiesta unica per sette. Con le regole attuali le prenotazioni aprono il 1° maggio alle 05:00 in Giappone, le 22:00 del 30 aprile in Italia. Senza permesso provate i numeri dalle 09:00, uno a persona. Se sono finiti, iniziate dai giardini.", "ids": ["JP-3-kokyo", "JP-3-higashi"], "routeLabel": "A piedi tra i due ingressi", "route": ["JP-3-kokyo", "JP-3-higashi"]},
     {"title": "Dallo stagno ai negozi di elettronica", "time": "14:00–19:30", "dist": "4–6 km", "note": "Dopo pranzo raggiungete Ueno. Se scegliete il Museo nazionale, entrate per prima cosa e accorciate la passeggiata. Per teamLab serve invece sostituire una parte del pomeriggio.", "ids": ["JP-3-shinobazu", "JP-3-kanda"], "route": ["Ueno Station, Tokyo", "JP-3-shinobazu", "Ameyoko Shopping Street, Ueno", "JP-3-kanda", "JP-3-2"]}
    ]
   },
   {
    "date": "2027-06-09",
    "title": "Nikkō, i santuari nella foresta",
    "base": "Nikkō",
    "plan": "Dal ponte Shinkyō salite al Tōshō-gū e al santuario Futarasan. Dopo pranzo scegliete fra il sentiero dei cedri e il mausoleo Taiyū-in, poi scendete verso i Jizō lungo il torrente di Kanmangafuchi.",
    "walk": "7–12 km",
    "km": 12.0,
    "cover": "JP-4-1",
    "acts": [
     {"id": "JP-4-0", "name": "Ponte Shinkyō", "lat": 36.7539, "lng": 139.6042, "desc": "Il ponte laccato di rosso all’ingresso dei santuari. Si vede bene anche senza biglietto.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitnikko.jp/en/", "official": false},
     {"id": "JP-4-2", "name": "Rinnō-ji", "lat": 36.756, "lng": 139.6016, "desc": "Il tempio dei tre Buddha dorati, accanto al Tōshō-gū.", "price": 5.19, "mode": "Facoltativa", "on": false, "url": "https://www.tochinavi.net/spot/home/?id=9886", "official": false},
     {"id": "JP-4-1", "name": "Nikkō Tōshō-gū", "lat": 36.7578, "lng": 139.5995, "desc": "Il mausoleo dei Tokugawa: oro, draghi e le tre scimmie, tra cedri secolari.", "price": 9.22, "mode": "Base", "on": true, "url": "https://www.visitnikko.jp/en/spots/nikko-toshogu-shrine/", "official": true},
     {"id": "JP-4-futarasan", "name": "Nikkō Futarasan Jinja", "lat": 36.7582, "lng": 139.5967, "desc": "Dopo il Tōshō-gū seguite il viale di lanterne fino al secondo santuario. Dedicate 25 minuti al cortile e alle costruzioni in legno. Il giardino sacro costa 300 ¥ extra.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitnikko.jp/en/spots/nikko-futarasan-jinja-shrine/", "official": true, "q": "Nikko Futarasan Jinja, Sannai, Nikko"},
     {"id": "JP-4-takinoo", "name": "Takinoo Jinja e il sentiero dei cedri", "lat": 36.76537, "lng": 139.59203, "desc": "Seguite le indicazioni nel bosco verso il piccolo santuario con il foro nel torii, poi ripercorrete il sentiero per rientrare. Tenete 75–90 minuti. Se le pietre sono bagnate scegliete il mausoleo.", "price": 0, "mode": "Base", "on": true, "url": "https://visitnikko.jp/en/spots/takinoo-jinja-shrine/", "official": true, "group": "cedri", "q": "Takinoo Shrine, Sannai, Nikko"},
     {"id": "JP-4-taiyuin", "name": "Taiyū-in, il mausoleo di Iemitsu", "lat": 36.7584, "lng": 139.59462, "desc": "Salite fra lanterne di pietra e portali scolpiti fino al mausoleo del terzo shōgun Tokugawa. Circa un’ora e 550 ¥. Se visitate anche il Rinnō-ji chiedete il cumulativo da 900 ¥.", "price": 3.17, "mode": "Facoltativa", "on": false, "url": "https://www.visitnikko.jp/en/spots/taiyuin-temple/", "official": true, "group": "cedri", "q": "Taiyu-in, Nikko"},
     {"id": "JP-4-3", "name": "Gola di Kanmangafuchi", "lat": 36.7479, "lng": 139.5876, "desc": "Sentiero tranquillo lungo il torrente, davanti a una fila di statue Jizō coperte di muschio.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitnikko.jp/en/", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Asakusabashi", "to": "Asakusa", "mode": "metro", "line": "Toei Asakusa Line", "dep": "07:18", "arr": "07:21", "dur": "3 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "180 ¥ senza pass.", "url": "https://ekitan.com/transit/fare/sf-1492/st-1491?dt=20270113&tm=0715"},
     {"from": "Asakusa / Nikkō", "to": "Area UNESCO di Nikkō", "mode": "treno", "dur": "2 giorni", "cost": "3.000 ¥ (17,28 €)", "eur": 17.28, "per": "persona", "status": "ufficiale", "note": "Andata e ritorno base Asakusa–Nikkō più bus dell'area UNESCO. Il treno espresso si paga a parte.", "url": "https://www.tobu.co.jp/en/ticket/nikko/city.html", "pass": "Nikko Pass, area dei santuari"},
     {"from": "Asakusa", "to": "Tobu-Nikkō", "mode": "treno", "line": "Tobu, Spacia X 1", "dep": "07:50", "arr": "09:39", "dur": "1h49", "cost": "1.740 ¥ (10,02 €)", "eur": 10.02, "per": "persona", "status": "ufficiale", "note": "Supplemento espresso in posto standard: tariffa di bassa stagione, che comprende il 9/6/2027. La tariffa base è nel Nikko Pass. Orario 2026.", "url": "https://www.tobu.co.jp/spaciax/guide/"},
     {"from": "Tobu-Nikkō", "to": "Omotesandō (Tōshō-gū)", "mode": "bus", "line": "World Heritage Tour Bus", "dep": "10:00", "arr": "10:13", "dur": "13 min", "cost": "incluso nel Nikko Pass", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "Per cominciare dal ponte scendete a Shinkyō e risalite a piedi verso i santuari. Con poco tempo proseguite fino a Omotesandō.", "url": "https://www.visitnikko.jp/en/spots/nikko-toshogu-shrine/"}
    ],
    "treks": [
     {"name": "Dal ponte Shinkyō alla gola di Kanmangafuchi", "km": 4, "dur": "1h15", "gain": 40, "level": "facile", "shape": "A/R", "note": "Lunghezza stimata sulla mappa, salita calcolata dalle quote di partenza e arrivo."}
    ],
    "food": [
     {"type": "ristorante", "name": "Asaya Rest House (あさやレストハウス)", "place": "Nikkō, davanti al ponte Shinkyō", "meal": "pranzo", "what": "Yuba, specialità locale; 280 posti, ideale per il gruppo", "price": "menù con yuba 2.200 ¥ (13 €), spesa media 1.500 ¥", "closed": "chiusura irregolare", "url": "https://r.gnavi.co.jp/gecv900/", "sure": true, "lat": 36.75307, "lng": 139.60603, "menu": true},
     {"type": "ristorante", "name": "Enya (日光レストラン えんや)", "place": "Nikkō, 8 minuti a piedi da Tōbu-Nikkō", "meal": "cena", "what": "Hamburger di manzo e bistecche; a cena aperto 17:00–22:00", "price": "piatti circa 1.140–1.880 ¥ (7–11 €), prezzi 2023", "closed": "chiuso lunedì", "url": "https://tochinavi.net/spot/home/?id=2389", "sure": false, "lat": 36.74852, "lng": 139.61453},
     {"type": "supermercato", "name": "Lion D'or Nikkō (リオン・ドール 日光店)", "place": "Nikkō, 4 minuti da Tōbu-Nikkō", "meal": "spesa", "what": "Supermercato vero vicino alle stazioni, aperto 9:00–21:00: colazione del giorno dopo", "price": "", "closed": "", "url": "https://tochinavi.net/spot/home/?id=20404", "sure": false, "lat": 36.74558, "lng": 139.6147}
    ],
    "rain": [
     {"title": "Villa imperiale Tamozawa", "desc": "Residenza imperiale in legno, visita quasi tutta interna. Sostituisce Kanmangafuchi, scivoloso con la pioggia; aperta di mercoledì 9:00–17:00, ultimo ingresso 16:00.", "price": "600 ¥ (3,46 €), solo contanti", "closed": "chiuso martedì", "url": "https://www.park-tochigi.com/tamozawa/", "lat": 36.75283, "lng": 139.59076}
    ],
    "outings": [
     {"title": "Il viale delle lanterne e il bosco", "time": "12:00–15:30 · pranzo compreso", "dist": "2–4 km", "note": "Tenete l’ultimo tratto della giornata per la gola. La mappa dei percorsi di Nikkō aiuta a orientarsi fra i santuari.", "ids": ["JP-4-futarasan", "JP-4-takinoo", "JP-4-taiyuin"], "info": "https://api.visitnikko.jp/api/media/file/Nikko_walking_guide-merged.pdf#page=2", "infoText": "Mappa dei sentieri di Nikkō"}
    ]
   },
   {
    "date": "2027-06-10",
    "title": "Da Nikkō alle luci di Kyoto",
    "base": "Kyoto",
    "plan": "Prima del treno delle 12:18 potete visitare la villa imperiale di Nikkō. A Kyoto, dopo aver lasciato i bagagli, uscite a piedi verso la grande porta dello Higashi Honganji e tornate in stazione per i ramen e le luci della scalinata.",
    "walk": "4–8 km",
    "km": 8.0,
    "cover": "JP-5-0",
    "acts": [
     {"id": "JP-5-0", "name": "Lago Chūzenji e cascata Kegon", "lat": 36.7389, "lng": 139.4995, "desc": "Lago di montagna e una cascata di quasi cento metri. Serve il bus e porta via la mattina.", "price": 0, "mode": "Condizionata", "on": false, "url": "https://www.visitnikko.jp/en/", "official": false},
     {"id": "JP-5-1", "name": "Senjōgahara", "lat": 36.7784, "lng": 139.4437, "desc": "Passerelle tra le paludi d’alta quota, circa due ore a piedi. Solo partendo prestissimo.", "price": 0.0, "mode": "Condizionata", "on": false, "url": "https://www.visitnikko.jp/en/spots/senjogahara-plateau/", "official": true},
     {"id": "JP-5-tamozawa", "name": "Villa imperiale Tamozawa", "lat": 36.75283, "lng": 139.59076, "desc": "Dalle 09:00 alle 10:15 percorrete le stanze in legno e il giardino della residenza estiva. Biglietto indicativo di 600 ¥. Tornate a Shinkyō con margine per i bagagli. Se ci siete stati ieri per la pioggia, saltate questa tappa.", "price": 3.46, "mode": "Facoltativa", "on": false, "url": "https://www.visitnikko.jp/en/spots/nikko-tamozawa-imperial-villa-memorial-park/", "official": true, "incompatible": ["JP-5-0", "JP-5-1"], "q": "Nikko Tamozawa Imperial Villa Memorial Park"},
     {"id": "JP-5-higashi", "name": "Porta dello Higashi Honganji", "lat": 34.9914, "lng": 135.7606, "desc": "Dall’uscita centrale risalite Karasuma-dōri fino alla piazza davanti alla grande porta lignea. La sera limitatevi agli esterni. Tornate verso la stazione con la torre davanti. Circa 35 minuti A/R.", "price": 0, "mode": "Base", "on": true, "url": "https://english.higashihonganji.or.jp/access/", "official": true, "q": "Higashi Honganji Temple, Kyoto"},
     {"id": "JP-5-tower", "name": "Kyoto Tower dalla piazza", "lat": 34.9875, "lng": 135.7592, "desc": "Guardate la torre illuminata dalla piazza della stazione e cercate il suo riflesso sulla facciata di vetro. Sosta di 10 minuti, senza biglietto per l’osservatorio.", "price": 0, "mode": "Base", "on": true, "url": "https://www.kyoto-tower.jp/en/access/", "official": true, "q": "Kyoto Tower, Kyoto"},
     {"id": "JP-5-skyway", "name": "Skyway e scalinata luminosa", "lat": 34.9859, "lng": 135.7572, "desc": "Dal decimo piano, vicino a Rāmen Kōji, seguite la passerella interna se aperta. Scendete poi ai piedi della grande scala per vedere le animazioni sulle alzate. Circa 30 minuti. La terrazza sul tetto è in ristrutturazione.", "price": 0, "mode": "Base", "on": true, "url": "https://www.kyoto-station-building.co.jp/graphical_illumination/", "official": true, "links": [["Piantina dello Skyway", "https://www.kyoto-station-building.co.jp/floorguide/10f/"], ["Avviso sui lavori", "https://www.kyoto-station-building.co.jp/news/oozorahiroba-heisa/"]], "q": "Kyoto Station Grand Staircase, Kyoto"}
    ],
    "stops": [{"name": "Kyoto Station", "lat": 34.9858, "lng": 135.7588, "before": "JP-5-higashi"}],
    "legs": [
     {"from": "Shinkyō", "to": "Tobu-Nikkō", "mode": "bus", "line": "Tobu Bus", "dep": "11:40", "arr": "11:55", "dur": "15 min", "cost": "incluso nel Nikko Pass", "eur": 0.0, "per": "persona", "status": "stima"},
     {"from": "Tobu-Nikkō", "to": "Asakusa", "mode": "treno", "line": "Tobu, Revaty Kegon 28", "dep": "12:18", "arr": "14:15", "dur": "1h57", "cost": "1.450 ¥ (8,35 €)", "eur": 8.35, "per": "persona", "status": "ufficiale", "note": "Solo supplemento espresso: 1.450 ¥ in bassa stagione, che comprende il 10/6/2027. Orario 2026.", "url": "https://tobu.co.jp/en/_assets_l/pdf/timetable1in.pdf?202603="},
     {"from": "Asakusa", "to": "Stazione di Tokyo", "mode": "metro", "line": "Ginza Line + JR da Kanda", "dep": "14:35", "arr": "14:55", "dur": "20 min", "cost": "340 ¥ (1,96 €)", "eur": 1.96, "per": "persona", "status": "ufficiale", "url": "https://ekitan.com/transit/fare/sf-1491/st-2590?dt=20270114&tm=1420"},
     {"from": "Stazione di Tokyo", "to": "Kyoto", "mode": "shinkansen", "line": "Tokaido Shinkansen Nozomi, posto riservato", "dep": "15:30", "arr": "17:45", "dur": "2h15", "cost": "13.970 ¥ (80,49 €)", "eur": 80.49, "per": "persona", "status": "ufficiale", "note": "Tariffa smartEX in stagione normale, ±200 ¥ secondo il giorno. Ora indicativa, treni molto frequenti.", "url": "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf"},
     {"from": "Kyoto", "to": "Hotel", "mode": "piedi", "dur": "15 min", "cost": "gratis", "eur": 0.0, "per": "persona", "status": "stima"}
    ],
    "treks": [
     {"name": "Senjōgahara, dalle cascate Yudaki ad Akanuma", "km": 6, "dur": "2h", "loss": 70, "max": 1400, "level": "facile", "shape": "solo andata", "url": "https://visitnikko.jp/en/stories/forest-and-marshes-nature-walk-yudaki-falls-to-senjogahara-marshland/", "note": "Passerelle di legno quasi sempre in piano. Discesa calcolata dalle quote di partenza e arrivo."}
    ],
    "food": [
     {"type": "street food", "name": "Nikkō Sakaeya (日光さかえや)", "place": "Nikkō, piazza della stazione Tōbu", "meal": "pranzo", "what": "Manjū fritto ripieno con yuba: spuntino caldo prima del treno", "price": "", "closed": "", "url": "https://tochinavi.net/spot/home/?id=8803", "sure": false, "lat": 36.74765, "lng": 139.61861},
     {"type": "ristorante", "name": "Kyoto Rāmen Kōji (京都拉麺小路)", "place": "Kyoto Station, 10º piano", "meal": "cena", "what": "Una decina di ramen diversi insieme: perfetto arrivando tardi, ultimo ordine 21:30", "price": "ciotola circa 1.000 ¥ (6 €)", "closed": "chiusura irregolare", "url": "https://www.walkerplus.com/spot/ar0726s14656/data.html", "sure": false, "lat": 34.98511, "lng": 135.75816},
     {"type": "supermercato", "name": "Fresco Gojō-Nishinotōin (フレスコ 五条西洞院店)", "place": "Kyoto, circa 400 m dall'hotel", "meal": "spesa", "what": "Aperto 24 ore: il più comodo per tutto il soggiorno a Kyoto", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E3%83%95%E3%83%AC%E3%82%B9%E3%82%B3/4291", "sure": false, "lat": 34.99597, "lng": 135.75579}
    ],
    "rain": [
     {"title": "Casa del tesoro del Tōshō-gū (Nikkō)", "desc": "Museo del santuario con armi, armature e oggetti dei Tokugawa. Sostituisce il lago Chūzenji e Senjōgahara, poco sensati con nebbia e pioggia.", "price": "1.000 ¥ (5,76 €)", "closed": "", "url": "https://matcha-jp.com/jp/27310", "lat": 36.75594, "lng": 139.60024}
    ],
    "outings": [
     {"title": "La mattina prima dello Shinkansen", "time": "09:00–11:15", "dist": "Circa 2 km", "note": "La villa è l’opzione vicina al centro. Lago e palude richiedono partenze molto anticipate e autobus da verificare. Per il treno delle 12:18 privilegiate la villa.", "ids": ["JP-5-tamozawa"], "route": ["JP-5-tamozawa", "Shinkyo Bridge, Nikko"]},
     {"title": "Kyoto a luci accese", "time": "18:45–21:00 · cena compresa", "dist": "2–3 km", "note": "Se il treno ritarda, restate dentro la stazione. Scalinata e ramen sono nello stesso edificio.", "ids": ["JP-5-higashi", "JP-5-tower", "JP-5-skyway"], "route": ["Kyoto Station Central Exit", "JP-5-higashi", "JP-5-tower", "JP-5-skyway"]}
    ]
   },
   {
    "date": "2027-06-11",
    "title": "Kyoto, da Higashiyama al Palazzo imperiale",
    "base": "Kyoto",
    "plan": "Da Kiyomizu-dera scendete per le vie di Higashiyama verso Gion, con una deviazione nel parco di Maruyama. Pranzo presto a Nishiki, poi a piedi fino al Palazzo imperiale di Kyoto. Per la sera tornate lungo il fiume Kamo.",
    "walk": "13–18 km",
    "km": 18.0,
    "cover": "JP-6-1",
    "acts": [
     {"id": "JP-6-0", "name": "Kiyomizu-dera", "lat": 34.994768, "lng": 135.784852, "desc": "Il tempio con la grande terrazza di legno sulla città. Apre alle sei: prima arrivate, meglio è.", "price": 2.88, "mode": "Base", "on": true, "url": "https://www.kiyomizudera.or.jp/access.php", "official": true},
     {"id": "JP-6-1", "name": "Sannenzaka e Ninenzaka", "lat": 34.99659, "lng": 135.78136, "desc": "Le due vie di pietra con le case di legno e la pagoda Yasaka sullo sfondo.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false, "q": "Ninenzaka, Kyoto"},
     {"id": "JP-6-5", "name": "Kōdai-ji", "lat": 35.0011, "lng": 135.7812, "desc": "Tempio con giardino di sabbia e un piccolo bosco di bambù.", "price": 4.61, "mode": "Facoltativa", "on": false, "url": "https://www.kodaiji.com/e_fee.html", "official": false},
     {"id": "JP-6-maruyama", "name": "Parco Maruyama", "lat": 35.0036, "lng": 135.7814, "desc": "Entrate nel parco dal lato di Nene-no-michi. Girate attorno allo stagno e cercate il grande ciliegio piangente prima di scendere verso le lanterne di Yasaka. Circa 20 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://kyoto.travel/en/destinations/maruyama-park/", "official": true, "q": "Maruyama Park, Higashiyama, Kyoto"},
     {"id": "JP-6-sanmon", "name": "Portale Sanmon del Chion-in", "lat": 35.0055, "lng": 135.7818, "desc": "Dal lato nord del parco raggiungete il portale monumentale di legno e guardate la scalinata che si arrampica nel bosco. Per gli esterni bastano 20 minuti. Saltate la salita se avete visitato Kōdai-ji.", "price": 0, "mode": "Base", "on": true, "url": "https://kyoto.travel/en/destinations/chionin-temple/", "official": true, "q": "Chion-in Sanmon Gate, Kyoto"},
     {"id": "JP-6-2", "name": "Santuario Yasaka", "lat": 35.003645, "lng": 135.778552, "desc": "Lanterne e padiglioni all’ingresso di Gion, sempre aperto.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false},
     {"id": "JP-6-3", "name": "Gion Shirakawa", "lat": 35.007631, "lng": 135.778571, "desc": "Il canale con i salici e le case da tè. È una zona abitata: niente foto nei vicoli privati.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/gion-and-higashiyama/", "official": false},
     {"id": "JP-6-4", "name": "Mercato Nishiki", "lat": 35.005012, "lng": 135.764792, "desc": "Quattrocento metri di banchi coperti: sottaceti, tofu, spiedini di polpo.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false},
     {"id": "JP-6-gosho", "name": "Palazzo imperiale di Kyoto · Kyoto Gosho", "lat": 35.0255, "lng": 135.7606, "desc": "Raggiungete il cancello Seishomon sul lato ovest. Dopo i controlli seguite il percorso fra i cortili, il padiglione Shishinden e i giardini. Ingresso gratuito senza prenotazione. Puntate alle 14:00 per la guida in inglese oppure visitatelo in autonomia. Verificate il calendario prima di partire.", "price": 0, "mode": "Base", "on": true, "url": "https://kyoto-gosho.kunaicho.go.jp/en/visit", "official": true, "links": [["Parco di Kyoto Gyoen", "https://kyoto.travel/en/destinations/kyoto-gyoen-national-garden/"]], "q": "Seishomon Gate Kyoto Imperial Palace, Kyoto", "group": "kyoto-pomeriggio"},
     {"id": "JP-6-ponto", "name": "Pontochō e argine del Kamo", "lat": 35.00425, "lng": 135.77121, "desc": "Dal parco imperiale raggiungete l’argine del Kamo e scendete fino a Sanjō. Percorrete Pontochō verso Shijō tra lanterne e facciate di legno. Per la cena in sette cercate posto sulle vie più ampie.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/it/spot/79/", "official": true, "q": "Pontocho Alley, Kyoto"},
     {"id": "JP-6-6", "name": "Sentiero del Filosofo e Ginkaku-ji", "lat": 35.027, "lng": 135.7981, "desc": "Passeggiata lungo il canale fino al Padiglione d’argento. Prende il posto di una parte di Higashiyama.", "price": 5.76, "mode": "Alternativa", "on": false, "url": "https://matcha-jp.com/jp/26616", "official": false, "group": "kyoto-pomeriggio"}
    ],
    "stops": [],
    "legs": [
     {"from": "Kyoto Station", "to": "Kiyomizu-dera", "mode": "bus", "line": "Bus urbano", "dep": "07:45", "arr": "08:05", "dur": "20 min", "cost": "230 ¥ (1,33 €)", "eur": 1.33, "per": "persona", "status": "da confermare", "note": "Tariffa 2026. Il Comune ha approvato 360 ¥ per i non residenti dal 2027, data non ancora fissata.", "url": "https://www.city.kyoto.lg.jp/kotsu/page/0000240682.html?furigana=on"},
     {"from": "Shijō (Karasuma)", "to": "Kyoto Station", "mode": "metro", "line": "Karasuma Line", "dep": "20:00", "arr": "20:05", "dur": "5 min", "cost": "220 ¥ (1,27 €)", "eur": 1.27, "per": "persona", "status": "stima", "note": "Dopo cena seguite Shijō-dōri verso ovest fino alla metro. Circa 20 minuti a piedi da Gion."}
    ],
    "treks": [],
    "food": [
     {"type": "ristorante", "name": "Kyōsaimi Nomura Nishiki (京菜味 のむら 錦店)", "place": "Kyoto, accanto al mercato Nishiki", "meal": "pranzo", "what": "Dodici assaggi di obanzai con ciotola di yuba; sala per otto, fino alle 15:00", "price": "set «Miyabi» 1.800 ¥ (10 €), ciotola di yuba 1.100 ¥ (6 €)", "closed": "", "url": "https://aumo.jp/articles/58153", "sure": false, "lat": 35.00454, "lng": 135.76546},
     {"type": "ristorante", "name": "Issen Yōshoku (壹銭洋食)", "place": "Gion, vicino a Gion-Shijō", "meal": "cena", "what": "Un solo piatto, l'antenato dell'okonomiyaki; venerdì aperto fino a notte", "price": "okonomiyaki 950 ¥ (5,50 €), prezzo 2024", "closed": "", "url": "https://www.mapple.net/article/36445/", "sure": false, "lat": 35.00399, "lng": 135.77376},
     {"type": "supermercato", "name": "Fresco Gojō (フレスコ 五条店)", "place": "Kyoto, Gojō-Takakura", "meal": "spesa", "what": "Aperto 24 ore, sulla strada tra Nishiki e l'hotel", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E3%83%95%E3%83%AC%E3%82%B9%E3%82%B3/4292", "sure": false, "lat": 34.99647, "lng": 135.76229}
    ],
    "rain": [
     {"title": "Sanjūsangen-dō", "desc": "Mille statue di Kannon in un'unica sala di legno: visita al coperto. Sostituisce la salita per Sannenzaka e Ninenzaka, scivolosa quando piove. Aperto 8:30–17:00.", "price": "600 ¥ (3,46 €)", "closed": "", "url": "https://www.sanjusangendo.jp/visit/", "lat": 34.98817, "lng": 135.77178},
     {"title": "Mercato Nishiki coperto", "desc": "390 metri di mercato sotto la galleria: con la pioggia allungate qui la sosta, al posto della passeggiata a Gion.", "price": "gratis, assaggi a parte", "closed": "", "url": "https://www.kyoto-nishiki.or.jp/", "lat": 35.00502, "lng": 135.76557}
    ],
    "outings": [
     {"title": "Fra i tetti di Higashiyama", "time": "08:05–11:45", "dist": "4–5 km", "note": "Da Sannenzaka proseguite verso il parco. Tornate a Yasaka e passate per Gion Shirakawa prima di attraversare il fiume in direzione del mercato.", "ids": ["JP-6-maruyama", "JP-6-sanmon"], "route": ["JP-6-1", "JP-6-maruyama", "JP-6-sanmon", "JP-6-2", "JP-6-3"]},
     {"title": "Dal mercato alla residenza degli imperatori", "time": "11:45–15:30", "dist": "4–5 km", "note": "Pranzate a Nishiki e partite entro le 12:45. Riservate 45–55 minuti per raggiungere Seishomon. L’ultimo ingresso indicato è alle 15:20. Se scegliete il Sentiero del Filosofo, sostituite questa parte del giro.", "ids": ["JP-6-gosho"], "routeLabel": "Dal mercato al cancello Seishomon", "route": ["JP-6-4", "JP-6-gosho"]},
     {"title": "Il rientro lungo il fiume", "time": "Dalle 15:30 · cena a Gion", "dist": "4–5 km", "note": "Uscite a est dal parco, raggiungete il ponte Marutamachi e seguite la riva verso sud. Per accorciare, prendete la metro da Marutamachi dopo la visita.", "ids": ["JP-6-ponto"], "route": ["JP-6-gosho", "Marutamachi Bridge, Kyoto", "Sanjo Bridge, Kyoto", "JP-6-ponto", "Gion Shijo Station, Kyoto"]}
    ]
   },
   {
    "date": "2027-06-12",
    "title": "I torii rossi e i cervi di Nara",
    "base": "Kyoto",
    "plan": "Fushimi Inari all’alba, poi il treno per Nara. Dopo il grande Buddha salite alla terrazza del Nigatsu-dō. Da Kasuga potete rientrare a piedi passando per due stagni e le case di Naramachi, con il bus come alternativa breve.",
    "walk": "13–19 km",
    "km": 19.0,
    "cover": "JP-7-0",
    "acts": [
     {"id": "JP-7-0", "name": "Fushimi Inari", "lat": 34.9671, "lng": 135.7727, "desc": "Migliaia di torii rossi che salgono sulla montagna. All’alba sono quasi vuoti.", "price": 0, "mode": "Base", "on": true, "url": "https://inari.jp/en/", "official": true},
     {"id": "JP-7-1", "name": "Parco di Nara", "lat": 34.685, "lng": 135.843, "desc": "I cervi liberi tra i templi: si inchinano per avere un biscotto.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitnara.jp/", "official": true},
     {"id": "JP-7-2", "name": "Tōdai-ji", "lat": 34.6891, "lng": 135.8398, "desc": "Il Buddha di bronzo alto quindici metri, dentro una delle più grandi sale di legno al mondo.", "price": 4.61, "mode": "Base", "on": true, "url": "https://www.todaiji.or.jp/en/information/haikan/", "official": true},
     {"id": "JP-7-nigatsu", "name": "Terrazza del Nigatsu-dō", "lat": 34.68928, "lng": 135.84427, "desc": "Dal Tōdai-ji prendete il viottolo lungo i muri di terra e salite la scalinata coperta. Dal loggiato guardate i tetti della città, poi continuate verso le lanterne di Kasuga. Circa 30 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.todaiji.or.jp/en/information/nigatsudo/", "official": true, "q": "Todai-ji Nigatsudo, Nara"},
     {"id": "JP-7-3", "name": "Kasuga Taisha", "lat": 34.6813, "lng": 135.8484, "desc": "Il santuario delle tremila lanterne, nel bosco. L’area interna si paga a parte.", "price": 0, "mode": "Base", "on": true, "url": "https://www.kasugataisha.or.jp/en", "official": true, "q": "Kasuga Taisha, Nara"},
     {"id": "JP-7-ukimi", "name": "Ukimidō sullo stagno Sagiike", "lat": 34.6809, "lng": 135.8394, "desc": "Dal santuario scendete fra gli alberi fino al ponticello che porta al padiglione esagonale sull’acqua. Breve pausa prima di lasciare il parco.", "price": 0, "mode": "Base", "on": true, "url": "https://visitnara.jp/venues/A01113/", "official": true, "q": "Ukimido, Sagiike Pond, Nara"},
     {"id": "JP-7-sarusawa", "name": "Stagno Sarusawa", "lat": 34.68144, "lng": 135.83096, "desc": "Percorrete la riva meridionale dello stagno sotto i salici. Da qui si imboccano le strade di Naramachi o si può andare direttamente alla stazione.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitnara.jp/venues/A01559/", "official": true, "q": "Sarusawa Pond, Nara"},
     {"id": "JP-7-naramachi", "name": "Botteghe di Naramachi", "lat": 34.6765, "lng": 135.8294, "desc": "Fate una deviazione di 30–40 minuti tra le case dei mercanti con le grate in legno. Lasciate il quartiere entro le 16:15 per il treno delle 17:07.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.visitnara.jp/destinations/area/naramachi/", "official": true, "q": "Naramachi Koshi-no-Ie, Nara"},
     {"id": "JP-7-4", "name": "Uji e il Byōdō-in", "lat": 34.8894, "lng": 135.8077, "desc": "Il padiglione della moneta da 10 yen e la città del tè verde. Al posto di una parte di Nara.", "price": 4.03, "mode": "Alternativa", "on": false, "url": "https://www.byodoin.or.jp/en/guide/", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Kyoto", "to": "Inari", "mode": "treno", "line": "JR Nara Line", "dep": "06:07", "arr": "06:13", "dur": "6 min", "cost": "150 ¥ (0,86 €)", "eur": 0.86, "per": "persona", "status": "ufficiale", "note": "Orario di dicembre 2026, da ricontrollare per un sabato di giugno.", "url": "https://timetable.jr-odekake.net/line-timetable/2300"},
     {"from": "Inari", "to": "Nara", "mode": "treno", "line": "JR Miyakoji Rapid, diretto", "dep": "09:39", "arr": "10:21", "dur": "42 min", "cost": "680 ¥ (3,92 €)", "eur": 3.92, "per": "persona", "status": "ufficiale", "note": "Orario di dicembre 2026, da ricontrollare per un sabato di giugno.", "url": "https://timetable.jr-odekake.net/line-timetable/2300"},
     {"from": "JR Nara", "to": "Tōdai-ji", "mode": "bus", "line": "Bus urbano Nara Kotsu", "dep": "10:30", "arr": "10:45", "dur": "15 min", "cost": "250 ¥ (1,44 €)", "eur": 1.44, "per": "persona", "status": "stima", "note": "Oppure circa 30 minuti a piedi."},
     {"from": "Kasuga Taisha", "to": "JR Nara", "mode": "bus", "line": "Bus urbano Nara Kotsu", "dep": "16:30", "arr": "16:50", "dur": "20 min", "cost": "250 ¥ (1,44 €)", "eur": 1.44, "per": "persona", "status": "stima", "note": "Alternativa breve se restate al santuario. Per il giro degli stagni andate alla stazione a piedi dalle 14:45. Tenete la tariffa come margine nel budget.", "opt": true},
     {"from": "Nara", "to": "Kyoto", "mode": "treno", "line": "JR Miyakoji Rapid, diretto", "dep": "17:07", "arr": "17:55", "dur": "48 min", "cost": "720 ¥ (4,15 €)", "eur": 4.15, "per": "persona", "status": "ufficiale", "note": "Orario di dicembre 2026, da ricontrollare per un sabato di giugno.", "url": "https://timetable.jr-odekake.net/line-timetable/2301"}
    ],
    "treks": [
     {"name": "Fushimi Inari, giro completo del monte", "km": 4.6, "dur": "2h30 con soste", "gain": 180, "max": 233, "level": "medio", "shape": "anello", "url": "https://www.komoot.com/smarttour/636874", "note": "Chi vuole può girarsi al belvedere Yotsutsuji, a metà strada."}
    ],
    "food": [
     {"type": "ristorante", "name": "Hirasō Nara (平宗 奈良店)", "place": "Nara, vicino a Naramachi", "meal": "pranzo", "what": "Kakinoha-zushi, sushi pressato in foglia di cachi, con zuppa", "price": "piatto misto con zuppa 1.650 ¥ (9,50 €)", "closed": "chiuso lunedì", "url": "https://hiraso.jp/shop/shop-nara/", "sure": true, "lat": 34.6801, "lng": 135.83032, "menu": true},
     {"type": "ristorante", "name": "Katsukura Kyoto Porta (かつくら)", "place": "Kyoto Station, Porta 11º piano", "meal": "cena", "what": "Tonkatsu con riso, zuppa e cavolo a volontà; ultimo ordine 21:30", "price": "circa 2.000–3.000 ¥ (12–17 €)", "closed": "chiusura irregolare", "url": "https://www.katsukura.jp/shops/porta/", "sure": false, "lat": 34.98639, "lng": 135.75824},
     {"type": "supermercato", "name": "KOHYO Kyoto (AEON Mall)", "place": "Kyoto Station, lato Hachijō", "meal": "spesa", "what": "Grande supermercato vicino alla stazione, aperto 9:00–22:00", "price": "", "closed": "", "url": "https://tokubai.co.jp/KOHYO/6607", "sure": false, "lat": 34.98272, "lng": 135.75497}
    ],
    "rain": [
     {"title": "Museo nazionale di Nara", "desc": "Grande raccolta di scultura buddhista, dentro il parco. Sostituisce prati e cervi; anche la sala del Buddha del Tōdai-ji è al coperto. Sabato 9:30–17:00.", "price": "700 ¥ (4,03 €)", "closed": "chiuso lunedì", "url": "https://www.museum.or.jp/museum/5804", "lat": 34.6831, "lng": 135.83831}
    ],
    "outings": [
     {"title": "Dal grande Buddha ai quartieri di Nara", "time": "11:00–16:45 · pranzo compreso", "dist": "6–8 km", "note": "Fermatevi a pranzo prima di Kasuga. Per il rientro a piedi partite dal santuario entro le 14:45. Se siete in ritardo, tagliate gli stagni e prendete il bus delle 16:30.", "ids": ["JP-7-nigatsu", "JP-7-ukimi", "JP-7-sarusawa", "JP-7-naramachi"], "routeLabel": "Rientro lungo per Naramachi", "route": ["JP-7-3", "JP-7-ukimi", "JP-7-sarusawa", "JP-7-naramachi", "JR Nara Station, Nara"]}
    ]
   },
   {
    "date": "2027-06-13",
    "title": "Arashiyama e il Padiglione d’oro",
    "base": "Kyoto",
    "plan": "Entrate presto nel bosco di bambù e poi nel giardino del Tenryū-ji. Dal parco di Kameyama scendete al fiume e al ponte. Dopo pranzo, treno e autobus per il Padiglione d’oro. Rientro a piedi verso Kitano se resta tempo.",
    "walk": "10–16 km",
    "km": 16.0,
    "cover": "JP-8-0",
    "acts": [
     {"id": "JP-8-0", "name": "Bosco di bambù di Arashiyama", "lat": 35.0172, "lng": 135.6714, "desc": "Il sentiero più fotografato di Kyoto. È domenica: andateci prima delle otto.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false, "q": "Arashiyama Bamboo Forest, Kyoto"},
     {"id": "JP-8-saga", "name": "Le case di Saga Toriimoto", "lat": 35.02642, "lng": 135.66681, "desc": "Per camminare più a lungo proseguite dal bambù verso nord, fra le case basse e i negozi artigiani. Calcolate 90 minuti A/R fino alla strada storica. Rinunciate al parco delle scimmie e tornate in tempo per il treno.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.japan-guide.com/e/e3950_arashiyama_full.html", "official": false, "group": "arashiyama", "q": "Saga Toriimoto Preserved Street, Kyoto"},
     {"id": "JP-8-5", "name": "Ōtagi Nenbutsu-ji", "lat": 35.031, "lng": 135.6617, "desc": "Milleduecento statue sorridenti scolpite dai fedeli, fuori dai giri affollati.", "price": 5.76, "mode": "Facoltativa", "on": false, "url": "https://www.otagiji.com/visit-en", "official": false},
     {"id": "JP-8-1", "name": "Tenryū-ji", "lat": 35.0158, "lng": 135.6733, "desc": "Giardino zen del Trecento affacciato sulle colline.", "price": 2.88, "mode": "Base", "on": true, "url": "https://www.tenryuji.com/en/visit/", "official": true},
     {"id": "JP-8-kameyama", "name": "Belvedere di Kameyama-kōen", "lat": 35.0154, "lng": 135.6692, "desc": "Prendete i sentieri in salita verso il punto panoramico sulla gola dell’Hozu. Ridiscendete dal lato del fiume per arrivare al ponte Togetsukyō. Riservate 45–60 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.insidekyoto.com/kameyama-koen-park", "official": false, "q": "Arashiyama Park Kameyama Area Observation Deck, Kyoto"},
     {"id": "JP-8-2", "name": "Ponte Togetsukyō", "lat": 35.0127, "lng": 135.6776, "desc": "Il lungo ponte sul fiume Katsura, con i monti alle spalle.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false},
     {"id": "JP-8-4", "name": "Parco delle scimmie", "lat": 35.0095, "lng": 135.6771, "desc": "Venti minuti di salita, poi macachi liberi e vista su tutta Kyoto.", "price": 4.61, "mode": "Facoltativa", "on": false, "url": "https://summer.walkerplus.com/odekake/detail/ar0726s12155/data.html", "official": false, "group": "arashiyama"},
     {"id": "JP-8-3", "name": "Kinkaku-ji", "lat": 35.0394, "lng": 135.7292, "desc": "Il Padiglione d’oro che si specchia nello stagno.", "price": 2.88, "mode": "Base", "on": true, "url": "https://watabi.org/articles/kinkakuji-guide", "official": true},
     {"id": "JP-8-6", "name": "Ryōan-ji", "lat": 35.0345, "lng": 135.7183, "desc": "Il giardino di pietre più famoso del Giappone, vicino a Kinkaku-ji.", "price": 3.46, "mode": "Facoltativa", "on": false, "url": "https://koyo.walkerplus.com/detail/ar0726e154659/data.html", "official": false, "group": "kitano"},
     {"id": "JP-8-kitano", "name": "Kitano Tenmangū", "lat": 35.0311, "lng": 135.7351, "desc": "Dal Padiglione d’oro scendete verso il santuario degli studenti. Cercate i buoi di bronzo lungo il viale. Per i cortili bastano 30 minuti. Ingresso ai giardini speciali escluso.", "price": 0, "mode": "Base", "on": true, "url": "https://kyoto.travel/en/destinations/kitano-tenmangu-shrine/", "official": true, "group": "kitano", "q": "Kitano Tenmangu Shrine, Kyoto"}
    ],
    "stops": [],
    "legs": [
     {"from": "Kyoto", "to": "Saga-Arashiyama", "mode": "treno", "line": "JR Sagano Line", "dep": "07:34", "arr": "07:51", "dur": "17 min", "cost": "240 ¥ (1,38 €)", "eur": 1.38, "per": "persona", "status": "ufficiale", "note": "Orario di domenica, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5198/st-5320"},
     {"from": "Arashiyama", "to": "Kitano-Hakubaichō", "mode": "treno", "line": "Tram Randen, un cambio", "dep": "13:03", "arr": "13:28", "dur": "25 min", "cost": "250 ¥ (1,44 €)", "eur": 1.44, "per": "persona", "status": "ufficiale", "note": "Orario di domenica, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-4848/st-5171?dt=20270110&tm=1300"},
     {"from": "Kitano-Hakubaichō", "to": "Kinkaku-ji", "mode": "bus", "line": "Bus urbano", "dep": "13:35", "arr": "13:45", "dur": "10 min", "cost": "230 ¥ (1,33 €)", "eur": 1.33, "per": "persona", "status": "da confermare", "note": "Tariffa 2026. Il Comune ha approvato 360 ¥ per i non residenti dal 2027, data non ancora fissata. A piedi circa 20 minuti.", "url": "https://www.city.kyoto.lg.jp/kotsu/page/0000240682.html?furigana=on"},
     {"from": "Kitano Tenmangū o Kinkaku-ji", "to": "Kyoto Station", "mode": "bus", "line": "Bus urbano", "dep": "16:30", "arr": "17:15", "dur": "45 min", "cost": "230 ¥ (1,33 €)", "eur": 1.33, "per": "persona", "status": "da confermare", "note": "Scegliete la fermata in base all’ultima visita. Verificate il collegamento per Kyoto Station.", "url": "https://www.city.kyoto.lg.jp/kotsu/page/0000240682.html?furigana=on"}
    ],
    "treks": [],
    "food": [
     {"type": "ristorante", "name": "Arashiyama Yoshimura (嵐山よしむら)", "place": "Arashiyama, accanto al ponte Togetsukyō", "meal": "pranzo", "what": "Soba artigianale con piccoli obanzai e vista sul fiume", "price": "soba da 1.440 ¥ (8 €), set da 2.200 ¥ (13 €)", "closed": "", "url": "https://yoshimura-gr.com/arashiyama/menu/", "sure": true, "lat": 35.01391, "lng": 135.67487, "menu": true},
     {"type": "ristorante", "name": "Sugidama Kyoto Kawaramachi (杉玉)", "place": "Kyoto, 1 minuto da Kyoto-Kawaramachi", "meal": "cena", "what": "Izakaya di sushi con piattini da dividere; domenica continuato 11:30–23:00", "price": "cena media 2.700 ¥ (16 €)", "closed": "", "url": "https://gurunavi.com/en/ke66900/rst", "sure": false, "lat": 35.0039, "lng": 135.77078},
     {"type": "supermercato", "name": "Life Shijō-Karasuma (ライフ 四条烏丸店)", "place": "Kyoto, Shijō-Aburanokōji", "meal": "spesa", "what": "Rientrando dal centro verso l'hotel, aperto 9:30–24:00", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E3%83%A9%E3%82%A4%E3%83%95/225803", "sure": false, "lat": 35.00382, "lng": 135.75432}
    ],
    "rain": [
     {"title": "Acquario di Kyoto", "desc": "Salamandre giganti e pinguini, nel parco Umekōji, non lontano dall'hotel. Sostituisce bambù e ponte di Arashiyama se la pioggia è forte.", "price": "2.600 ¥ (14,98 €)", "closed": "", "url": "https://www.walkerplus.com/spot/ar0726s05455/price.html", "lat": 34.98755, "lng": 135.74788},
     {"title": "Museo internazionale del manga", "desc": "Migliaia di manga da leggere al coperto, in centro. Alternativa economica a Kinkaku-ji nel pomeriggio; aperto di domenica, ultimo ingresso 16:30.", "price": "1.200 ¥ (6,91 €)", "closed": "chiuso mercoledì", "url": "https://www.japan-travel-kit.com/guides/attractions/kyoto-international-manga-museum-tickets", "lat": 35.0117, "lng": 135.75918}
    ],
    "outings": [
     {"title": "Dal bambù alla gola dell’Hozu", "time": "08:00–12:40", "dist": "4–7 km", "note": "Il giro breve passa dal Tenryū-ji al belvedere e scende al ponte. Se proseguite a nord fino a Ōtagi, riducete le altre soste. Tornate alla stazione Randen prima delle 13:00.", "ids": ["JP-8-saga", "JP-8-kameyama"], "route": ["JP-8-0", "JP-8-1", "JP-8-kameyama", "JP-8-2", "Arashiyama Station Randen, Kyoto"]},
     {"title": "Dopo il Padiglione d’oro", "time": "14:45–16:30", "dist": "Circa 2 km", "note": "Scegliete il cortile di Kitano oppure il giardino zen del Ryōan-ji, in direzioni diverse. Per il rientro da Kitano usate la fermata davanti al santuario.", "ids": ["JP-8-kitano"], "route": ["JP-8-3", "JP-8-kitano"]}
    ]
   },
   {
    "date": "2027-06-14",
    "title": "Il sentiero di Kurama",
    "base": "Kyoto",
    "plan": "Al mattino il sentiero da Kurama a Kibune. Rientrati a Demachiyanagi, fate una pausa alla confluenza dei fiumi e proseguite fra i grandi alberi di Tadasu fino al santuario Shimogamo. Se preferite le terme, saltate il giro pomeridiano.",
    "walk": "9–14 km",
    "km": 14.0,
    "cover": "JP-9-1",
    "acts": [
     {"id": "JP-9-0", "name": "Kurama-dera", "lat": 35.1181, "lng": 135.7709, "desc": "Tempio di montagna da cui parte il sentiero nel bosco verso Kibune.", "price": 2.88, "mode": "Base", "on": true, "url": "https://www.kuramadera.or.jp/access.html", "official": false},
     {"id": "JP-9-1", "name": "Santuario di Kifune", "lat": 35.1219, "lng": 135.7631, "desc": "La scalinata con le lanterne rosse, nel villaggio lungo il torrente.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false},
     {"id": "JP-9-2", "name": "Kurama Onsen", "lat": 35.1219, "lng": 135.7767, "desc": "Bagno all’aperto tra i boschi, dopo la camminata. Le fonti non concordano se sia aperto: telefonate prima di andarci.", "price": 8.64, "mode": "Condizionata", "on": false, "url": "https://www.japan-guide.com/e/e3933.html", "official": false, "incompatible": ["JP-9-delta", "JP-9-kawai", "JP-9-shimo"]},
     {"id": "JP-9-delta", "name": "Confluenza del Kamo e del Takano", "lat": 35.0301, "lng": 135.7718, "desc": "Dalla stazione di Demachiyanagi scendete verso il triangolo di ghiaia tra i due fiumi. Cercate le pietre a forma di tartaruga. Per attraversare usate il ponte se l’acqua è alta.", "price": 0, "mode": "Base", "on": true, "url": "https://global.kyoto.travel/en/faq/detail.php?faq_id=1028", "official": true, "q": "Kamogawa Delta, Kyoto"},
     {"id": "JP-9-kawai", "name": "Kawai Jinja", "lat": 35.03456, "lng": 135.77214, "desc": "Appena entrati nel bosco fermatevi al piccolo santuario delle tavolette votive a forma di specchio. Circa 15 minuti per vedere i volti disegnati sulle tavolette.", "price": 0, "mode": "Base", "on": true, "url": "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=2471", "official": true, "q": "Kawai Shrine, Kyoto"},
     {"id": "JP-9-shimo", "name": "Foresta Tadasu-no-mori e Shimogamo", "lat": 35.0389, "lng": 135.773, "desc": "Seguite il viale di ghiaia sotto i grandi alberi, tra ruscelli e ponticelli, fino al portale vermiglio. Esplorate i cortili liberi e rientrate alla stazione dal lato del fiume. Circa un’ora.", "price": 0, "mode": "Base", "on": true, "url": "https://kyoto.travel/en/destinations/shimogamojinja-shrine/", "official": true, "q": "Shimogamo Shrine, Kyoto"}
    ],
    "stops": [],
    "legs": [
     {"from": "Kyoto", "to": "Demachiyanagi", "mode": "treno", "line": "JR Nara Line + Keihan, cambio a Tōfukuji", "dep": "08:02", "arr": "08:24", "dur": "22 min", "cost": "450 ¥ (2,59 €)", "eur": 2.59, "per": "persona", "status": "ufficiale", "note": "Orario di lunedì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5198/st-5646"},
     {"from": "Demachiyanagi", "to": "Kurama", "mode": "treno", "line": "Eizan Railway", "dep": "08:45", "arr": "09:16", "dur": "31 min", "cost": "470 ¥ (2,71 €)", "eur": 2.71, "per": "persona", "status": "ufficiale", "note": "Orario di lunedì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5646/st-5241?dt=20270118&tm=0830"},
     {"from": "Kifune Shrine", "to": "Kibuneguchi", "mode": "piedi", "dep": "12:50", "arr": "13:30", "dur": "40 min", "cost": "gratis", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "Durata indicata dal tempio Kurama-dera; c'è anche un bus.", "url": "https://www.kuramadera.or.jp/access.html"},
     {"from": "Kibuneguchi", "to": "Demachiyanagi", "mode": "treno", "line": "Eizan Railway", "dep": "13:36", "arr": "14:05", "dur": "29 min", "cost": "470 ¥ (2,71 €)", "eur": 2.71, "per": "persona", "status": "ufficiale", "note": "Orario di lunedì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5189/st-5646"},
     {"from": "Demachiyanagi", "to": "Kyoto", "mode": "treno", "line": "Keihan + JR, cambio a Tōfukuji", "dep": "16:45", "arr": "17:10", "dur": "circa 25 min", "cost": "450 ¥ (2,59 €)", "eur": 2.59, "per": "persona", "status": "ufficiale", "note": "Orario indicativo dopo il giro a Shimogamo. Per la variante breve rientrate già verso le 15:00.", "url": "https://ekitan.com/transit/fare/sf-5646/st-5198?dt=20270118&tm=1500"}
    ],
    "treks": [
     {"name": "Da Kurama a Kibune", "km": 4.3, "dur": "2h15", "gain": 367, "level": "medio", "shape": "solo andata", "url": "https://yamap.com/en/model-courses/55278"}
    ],
    "food": [
     {"type": "ristorante", "name": "Yōshūji (雍州路)", "place": "Kurama, sotto il tempio", "meal": "pranzo", "what": "Cucina vegetale dei monaci e soba di montagna, prima della salita", "price": "pranzo medio 2.700 ¥ (16 €), piatti singoli meno cari", "closed": "chiuso martedì", "url": "https://r.gnavi.co.jp/29639fjh0000/", "sure": false, "lat": 35.11956, "lng": 135.77312},
     {"type": "ristorante", "name": "Chin'yū Ichijōji (中華そば 珍遊)", "place": "Ichijōji, sulla linea Eizan del rientro", "meal": "cena", "what": "Ramen di Kyoto nella via dei ramen; rinnovato ad agosto 2026", "price": "ramen circa 680–780 ¥ (4–5 €), prezzi 2024", "closed": "mercoledì secondo Tabelog, sempre aperto secondo altri", "url": "https://www.mapple.net/original/493840/", "sure": false, "lat": 35.04382, "lng": 135.78383},
     {"type": "supermercato", "name": "Fresco Gojō-Nishinotōin (フレスコ 五条西洞院店)", "place": "Kyoto, circa 400 m dall'hotel", "meal": "spesa", "what": "24 ore su 24: fate scorta di snack per il viaggio a Kōyasan", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E3%83%95%E3%83%AC%E3%82%B9%E3%82%B3/4291", "sure": false, "lat": 34.99597, "lng": 135.75579}
    ],
    "rain": [
     {"title": "Museo ferroviario di Kyoto", "desc": "Locomotive a vapore, Shinkansen e simulatori, quasi tutto al coperto. Sostituisce il sentiero Kurama–Kibune, da evitare con fango e temporali. Aperto di lunedì.", "price": "1.900 ¥ (10,95 €), tariffa dal 1º marzo 2027", "closed": "chiuso mercoledì", "url": "https://www.kyotorailwaymuseum.jp/", "lat": 34.98649, "lng": 135.7427}
    ],
    "outings": [
     {"title": "Un secondo bosco in città", "time": "14:15–16:30", "dist": "3–4 km", "note": "Dal treno andate verso il delta. Prima del ritorno a Kyoto potete fermarvi a mangiare a Demachiyanagi. Se la discesa da Kurama ha richiesto più tempo, fermatevi solo al fiume.", "ids": ["JP-9-delta", "JP-9-kawai", "JP-9-shimo"], "route": ["Demachiyanagi Station, Kyoto", "JP-9-delta", "JP-9-kawai", "JP-9-shimo", "Demachiyanagi Station, Kyoto"]}
    ]
   },
   {
    "date": "2027-06-15",
    "title": "Una notte nel monastero",
    "base": "Kōyasan",
    "plan": "Raggiungete il grande portale occidentale di Kōyasan e tornate a piedi verso i templi. Prima di tutto concordate con il monastero l’orario di arrivo e della cena. Dopo cena, passeggiata fra le lanterne di Okunoin se il rientro è compatibile con il coprifuoco.",
    "walk": "7–12 km",
    "km": 12.0,
    "cover": "JP-10-0",
    "acts": [
     {"id": "JP-10-daimon", "name": "Daimon, la porta della montagna", "lat": 34.21316, "lng": 135.57286, "desc": "Dal centro camminate verso ovest fino alla porta monumentale fra le due statue dei guardiani. Guardate verso le montagne, poi tornate al Danjō Garan. Circa 45 minuti di cammino con sosta.", "price": 0, "mode": "Base", "on": true, "url": "https://www.koyasan.or.jp/en/meguru/", "official": true, "q": "Daimon Gate, Koyasan, Wakayama"},
     {"id": "JP-10-0", "name": "Danjō Garan", "lat": 34.2134, "lng": 135.5769, "desc": "Il cuore del monte sacro, con la grande pagoda vermiglia. L’esterno è libero.", "price": 0, "mode": "Base", "on": true, "url": "https://visitwakayama.jp/en/", "official": false, "q": "Danjo Garan, Koyasan"},
     {"id": "JP-10-jabara", "name": "Jabara-michi", "lat": 34.2139, "lng": 135.5818, "desc": "Dal complesso delle pagode imboccate il sentiero alberato che collega il Danjō Garan al Kongōbu-ji. Seguite la curva dei muri sotto gli aceri. Bastano 15 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://visitwakayama.jp/en/stories/detail_224.html", "official": true, "q": "Jabara-michi, Koyasan, Wakayama"},
     {"id": "JP-10-1", "name": "Kongōbu-ji", "lat": 34.2138, "lng": 135.5849, "desc": "Il tempio principale, con porte dipinte e un vasto giardino di pietre.", "price": 5.76, "mode": "Base", "on": true, "url": "https://www.gltjp.com/en/directory/item/11858/", "official": false},
     {"id": "JP-10-tokugawa", "name": "Mausolei dei Tokugawa", "lat": 34.21736, "lng": 135.58293, "desc": "Dal Kongōbu-ji salite verso i due edifici dedicati a Ieyasu e Hidetada. Calcolate 40 minuti fra andata e visita. Circa 200 ¥. Saltateli se si avvicina l’orario di ingresso al monastero.", "price": 1.15, "mode": "Facoltativa", "on": false, "url": "https://www.koyasan.or.jp/sp/kongobuji/charges/", "official": true, "q": "Tokugawa Mausoleum, Koyasan, Wakayama"},
     {"id": "JP-10-2", "name": "Okunoin", "lat": 34.221, "lng": 135.6041, "desc": "Due chilometri tra cedri giganti e duecentomila tombe, fino al mausoleo di Kōbō Daishi. Tornateci dopo cena, con le lanterne accese.", "price": 0, "mode": "Base", "on": true, "url": "https://visitwakayama.jp/en/", "official": false},
     {"id": "JP-10-4", "name": "Pellegrinaggio Chōishi-michi", "lat": 34.2882, "lng": 135.5634, "desc": "L’antico sentiero di oltre venti chilometri fino al monte. Occupa tutta la giornata e bisogna arrivare al tempio prima di cena.", "price": 0.0, "mode": "Condizionata", "on": false, "url": "https://visitwakayama.jp/en/itineraries/detail_49.html", "official": false, "wholeDay": true}
    ],
    "stops": [{"name": "Tempio Jōkiin", "lat": 34.2128, "lng": 135.5832, "before": "JP-10-2"}],
    "legs": [
     {"from": "Kyoto", "to": "Namba", "mode": "treno", "line": "JR Special Rapid + metro Midosuji", "dep": "07:45", "arr": "08:30", "dur": "45 min", "cost": "820 ¥ (4,72 €)", "eur": 4.72, "per": "persona", "status": "ufficiale", "note": "Orario di martedì, da ricontrollare per giugno. Ora di punta con i bagagli.", "url": "https://ekitan.com/transit/fare/sf-5198/st-5727"},
     {"from": "Namba", "to": "Kōyasan e ritorno", "mode": "treno", "dur": "2 giorni", "cost": "3.980 ¥ (22,93 €)", "eur": 22.93, "per": "persona", "status": "ufficiale", "note": "Andata e ritorno più bus sul monte. Prezzo 2026; con espresso all'andata 4.910 ¥.", "url": "https://www.nankai.co.jp/sites/default/files/imce/pdf/library/pdf/FMO/koyasan_ticket_price2026.pdf", "pass": "Koyasan World Heritage Ticket"},
     {"from": "Namba (Nankai)", "to": "Gokurakubashi", "mode": "treno", "line": "Nankai Koya Line, Rapid Express diretto", "dep": "09:02", "arr": "10:41", "dur": "1h39", "cost": "incluso nel Koyasan World Heritage Ticket", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "Orario feriale; 930 ¥ senza biglietto combinato.", "url": "https://ekitan.com/transit/fare/sf-5728/st-9643"},
     {"from": "Gokurakubashi", "to": "Kōyasan", "mode": "funicolare", "line": "Nankai Koyasan Cable", "dep": "10:50", "arr": "10:56", "dur": "6 min", "cost": "incluso nel Koyasan World Heritage Ticket", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "Coincidenza con il treno.", "url": "https://ekitan.com/transit/fare/sf-5728/st-9643"},
     {"from": "Kōyasan (stazione)", "to": "Centro (Senjuinbashi)", "mode": "bus", "line": "Nankai Rinkan Bus", "dep": "11:05", "arr": "11:15", "dur": "10 min", "cost": "incluso nel Koyasan World Heritage Ticket", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "460 ¥ senza biglietto combinato.", "url": "https://www.japan-guide.com/e/e4904.html"}
    ],
    "treks": [
     {"name": "Okunoin, da Ichinohashi al mausoleo", "km": 4, "dur": "1h30 con visita", "level": "facile", "shape": "A/R", "url": "https://japan-guide.com/e/e4901.html", "note": "Quasi in piano, sempre intorno agli 800 metri."},
     {"name": "Chōishi-michi, da Kudoyama a Kōya", "km": 21, "dur": "6h25 senza soste", "gain": 770, "level": "difficile", "shape": "solo andata", "url": "https://visitwakayama.jp/en/itineraries/detail_49.html", "note": "Salita netta tra partenza e arrivo. Contando i saliscendi le fonti vanno da 800 a 1.470 m."}
    ],
    "food": [
     {"type": "ristorante", "name": "Miyama (和風らーめん みやま)", "place": "Kōyasan, vicino all'ingresso di Okunoin", "meal": "pranzo", "what": "Ramen, udon e soba semplici, 10:30–16:00; solo contanti", "price": "meno di 1.000 ¥ (6 €)", "closed": "", "url": "https://www.nap-camp.com/mag/48560", "sure": false, "lat": 34.21701, "lng": 135.60463},
     {"type": "caffè", "name": "Kasakuni (みろく石本舗 かさ國)", "place": "Kōyasan, centro del paese", "meal": "pranzo", "what": "Pasticceria storica per il dolce: dolcetti mirokuishi e mochi alla piastra, 8:00–17:00", "price": "mirokuishi 130 ¥ (0,75 €) l'uno", "closed": "chiusura irregolare", "url": "https://rurubu.jp/andmore/spot/80032301", "sure": false, "lat": 34.21266, "lng": 135.5882},
     {"type": "konbini", "name": "FamilyMart Kōyasan (ファミリーマート 高野山)", "place": "Kōyasan, circa 500 m dal Jōkiin", "meal": "spesa", "what": "Bevande e snack serali: la cena vegetariana è già inclusa al tempio", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E3%83%95%E3%82%A1%E3%83%9F%E3%83%AA%E3%83%BC%E3%83%9E%E3%83%BC%E3%83%88/107775", "sure": false, "lat": 34.21227, "lng": 135.57829}
    ],
    "rain": [
     {"title": "Museo Reihōkan", "desc": "Statue e mandala dei templi di Kōyasan, vicino al Danjō Garan. Sostituisce gli esterni del Garan; Okunoin invece resta suggestivo anche con pioggia leggera.", "price": "1.300 ¥ (7,49 €)", "closed": "chiuso durante i cambi di esposizione", "url": "https://www.gltjp.com/ja/directory/item/14945/", "lat": 34.21128, "lng": 135.58089}
    ],
    "outings": [
     {"title": "Dalla porta ai templi di Kōya", "time": "11:30–15:45 · pranzo compreso", "dist": "3–5 km", "note": "Lasciate gli zaini prima di partire verso Daimon. Tornate in tempo per la cena al tempio. Il pellegrinaggio da Kudoyama è un programma separato che occupa la giornata.", "ids": ["JP-10-daimon", "JP-10-jabara", "JP-10-tokugawa"], "route": ["Senjuinbashi, Koyasan", "JP-10-daimon", "JP-10-0", "JP-10-jabara", "JP-10-1"]}
    ]
   },
   {
    "date": "2027-06-16",
    "title": "Osaka, dal mercato ai neon del canale",
    "base": "Osaka",
    "plan": "Lasciate gli zaini a Sakuragawa e andate subito a Kuromon per il pranzo. Dopo il castello riprendete la metro per Shinsekai. Da lì tornate a piedi fra i negozi di Nipponbashi, i vicoli di Hōzenji e i neon di Dōtonbori.",
    "walk": "10–16 km",
    "km": 16.0,
    "cover": "JP-11-3",
    "acts": [
     {"id": "JP-11-yasaka", "name": "Namba Yasaka Jinja", "lat": 34.66139, "lng": 135.49674, "desc": "Se avete lasciato i bagagli in fretta, passate dalla grande testa di leone prima di pranzo. Contate 20 minuti sul posto. Con un arrivo tardivo andate direttamente al mercato.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://osaka-info.jp/en/spot/nanbayasakajinja/", "official": true, "q": "Namba Yasaka Shrine, Osaka"},
     {"id": "JP-11-2", "name": "Mercato Kuromon", "lat": 34.665, "lng": 135.5064, "desc": "Pesce, wagyu e frutta da mangiare sul posto.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/", "official": false},
     {"id": "JP-11-0", "name": "Parco del castello di Osaka", "lat": 34.6873, "lng": 135.5262, "desc": "Fossati, mura gigantesche e la torre bianca e verde. Il parco è libero.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/", "official": false},
     {"id": "JP-11-1", "name": "Dentro il castello", "lat": 34.6874, "lng": 135.5259, "desc": "Museo su otto piani e terrazza panoramica.", "price": 6.91, "mode": "Facoltativa", "on": false, "url": "https://www.japan-guide.com/blog/schauwecker/250401.html", "official": false},
     {"id": "JP-11-4", "name": "Shinsekai", "lat": 34.6525, "lng": 135.5065, "desc": "Il quartiere popolare sotto la torre Tsūtenkaku, patria degli spiedini fritti.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/", "official": false, "q": "Shinsekai, Osaka"},
     {"id": "JP-11-den", "name": "Nipponbashi Den Den Town", "lat": 34.65922, "lng": 135.50582, "desc": "Da Shinsekai risalite Sakaisuji e tagliate sui vicoli dei negozi di elettronica, giochi usati e modellismo. Concedetevi 40 minuti fra le vetrine. Se volete entrare in molti negozi, uscite prima dal castello.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/spot/nippombashi-denden-town/", "official": true, "q": "Nipponbashi Den Den Town, Osaka"},
     {"id": "JP-11-parks", "name": "I giardini di Namba Parks", "lat": 34.66168, "lng": 135.50195, "desc": "Deviazione verso ovest per salire ai giardini a terrazze fra gli edifici. Usate le scale mobili per la salita e scendete a piedi. Aggiungete 35–45 minuti.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://osaka-info.jp/en/spot/namba-parks/", "official": true, "q": "Namba Parks, Osaka"},
     {"id": "JP-11-hozen", "name": "Hōzenji Yokochō", "lat": 34.66787, "lng": 135.5026, "desc": "Prima del canale attraversate i vicoli acciottolati e raggiungete la piccola statua coperta di muschio accanto al tempio. Riservate 20 minuti, poi proseguite verso il ponte.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/spot/gastronomy-hozenjiyokocho/", "official": true, "q": "Hozenji Temple, Osaka"},
     {"id": "JP-11-3", "name": "Dōtonbori", "lat": 34.6687, "lng": 135.5013, "desc": "Il canale, le insegne giganti e la corsa al takoyaki migliore. Rende di più col buio.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/", "official": false},
     {"id": "JP-11-river", "name": "Ebisubashi e Tombori River Walk", "lat": 34.6691, "lng": 135.5013, "desc": "Guardate le insegne dal ponte Ebisubashi, scendete sulla passeggiata e cambiate sponda al ponte successivo. Scegliete il ponte come punto di ritrovo dopo lo street food. Circa 30 minuti.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/spot/tombori-riverwalk/", "official": true, "q": "Ebisubashi Bridge, Osaka"},
     {"id": "JP-11-5", "name": "Umeda Sky Building", "lat": 34.7053, "lng": 135.4897, "desc": "Osservatorio all’aperto tra due grattacieli, bello di sera. Al posto di Shinsekai.", "price": 11.52, "mode": "Facoltativa", "on": false, "url": "https://www.skybldg.co.jp/en/", "official": true, "incompatible": ["JP-11-4", "JP-11-den"]}
    ],
    "stops": [],
    "legs": [
     {"from": "Kōyasan", "to": "Namba", "mode": "treno", "line": "Funicolare + Nankai Koya Line, cambio a Hashimoto", "dep": "09:34", "arr": "11:26", "dur": "1h52", "cost": "incluso nel Koyasan World Heritage Ticket", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "Orario di mercoledì, da ricontrollare per giugno. Prima serve il bus per la stazione.", "url": "https://ekitan.com/transit/fare/sf-9643/st-5728"},
     {"from": "Osaka", "to": "Osaka", "mode": "metro", "dur": "1 giorno", "cost": "820 ¥ (4,72 €)", "eur": 4.72, "per": "persona", "status": "da confermare", "note": "Prezzo feriale 2026 da guide di viaggio, non dal sito della metro.", "url": "https://www.japan-travel-kit.com/guides/transport/osaka-metro-pass", "pass": "Enjoy Eco Card, metro di Osaka"},
     {"from": "Namba", "to": "Sakuragawa (hotel)", "mode": "metro", "line": "Osaka Metro", "dep": "11:35", "arr": "11:43", "dur": "8 min", "cost": "incluso nella Enjoy Eco Card", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "190 ¥ senza carta giornaliera.", "url": "https://ekitan.com/transit/fare/sf-5728/st-5324"},
     {"from": "Nippombashi (Kuromon)", "to": "Parco del castello di Osaka", "mode": "metro", "line": "Osaka Metro", "dep": "13:30", "arr": "14:00", "dur": "30 min", "cost": "incluso nella Enjoy Eco Card", "eur": 0.0, "per": "persona", "status": "stima", "note": "Dal mercato salite sulla metro. Per entrare nel castello verificate l’ultimo ingresso."},
     {"from": "Parco del castello", "to": "Ebisuchō (Shinsekai)", "mode": "metro", "dep": "15:50", "arr": "16:30", "dur": "40 min", "cost": "nella Enjoy Eco Card", "status": "stima", "note": "Proseguite a piedi in direzione Dōtonbori. Se scegliete Umeda saltate il giro da Shinsekai."}
    ],
    "treks": [],
    "food": [
     {"type": "street food", "name": "Takoyaki Wanaka Sennichimae (わなか)", "place": "Namba, accanto al mercato Kuromon", "meal": "pranzo", "what": "Takoyaki croccanti fuori e cremosi dentro, facili da dividere", "price": "8 pezzi 650 ¥ (3,75 €), prezzo 2023", "closed": "", "url": "https://www.timeout.jp/osaka/ja/%E3%83%AC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%B3/tako-yaki-douraku-wanaka", "sure": false, "lat": 34.66522, "lng": 135.50334},
     {"type": "ristorante", "name": "Fukutarō (福太郎 本店)", "place": "Namba, Sennichimae", "meal": "cena", "what": "Okonomiyaki e negiyaki alla piastra; mercoledì apre alle 17:00", "price": "negiyaki con manzo 1.440 ¥ (8 €)", "closed": "", "url": "https://aumo.jp/articles/123548", "sure": false, "lat": 34.66552, "lng": 135.50458},
     {"type": "supermercato", "name": "Appro Sakuragawa (食品館アプロ 桜川店)", "place": "Osaka, circa 300 m dall'alloggio", "meal": "spesa", "what": "Supermercato di quartiere accanto alla stazione Sakuragawa, 9:30–22:00", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E9%A3%9F%E5%93%81%E9%A4%A8%E3%82%A2%E3%83%97%E3%83%AD/16294", "sure": false, "lat": 34.66798, "lng": 135.48763}
    ],
    "rain": [
     {"title": "Museo della casa e della vita di Osaka", "desc": "Quartiere dell'epoca Edo ricostruito al chiuso, a Tenjinbashi. Sostituisce il parco del castello; riapertura annunciata il 6 gennaio 2027 dopo i lavori.", "price": "600 ¥ (3,46 €)", "closed": "chiuso martedì", "url": "https://www.museum.or.jp/museum/11495", "lat": 34.71047, "lng": 135.51143}
    ],
    "outings": [
     {"title": "La testa di leone prima di pranzo", "time": "11:50–13:20", "dist": "2–3 km", "note": "Il giro a piedi parte da Sakuragawa e termina vicino alla metro di Nippombashi. Se avete poco tempo, raggiungete direttamente Kuromon in metro.", "ids": ["JP-11-yasaka"], "route": ["Sakuragawa Station, Osaka", "JP-11-yasaka", "JP-11-2"]},
     {"title": "Dal quartiere delle torri al canale", "time": "16:30–21:00", "dist": "4–6 km", "note": "Prima Shinsekai, poi risalite verso Namba. Il percorso lungo include i giardini. Per accorciare passate da Den Den Town direttamente a Hōzenji.", "ids": ["JP-11-den", "JP-11-parks", "JP-11-hozen", "JP-11-river"], "route": ["JP-11-4", "JP-11-den", "JP-11-parks", "JP-11-hozen", "JP-11-river"]}
    ]
   },
   {
    "date": "2027-06-17",
    "title": "Universal Studios",
    "base": "Osaka",
    "plan": "All’ingresso controllate sull’app le fasce di accesso per Super Nintendo World e gli orari degli spettacoli. Costruite il giro attorno al vostro turno. Date priorità a due o tre attrazioni e tenete le altre come alternative se le code scorrono.",
    "walk": "8–14 km",
    "km": 14.0,
    "cover": "JP-12-0",
    "acts": [
     {"id": "JP-12-0", "name": "Universal Studios Japan", "lat": 34.6655, "lng": 135.4324, "desc": "Con Super Nintendo World: scaricate l’app e prenotate l’orario d’ingresso all’area appena entrati.", "price": 65, "mode": "Base", "on": true, "url": "https://www.usj.co.jp/web/en/us/tickets", "official": true, "links": [["Calendario delle chiusure", "https://www.usj.co.jp/web/en/us/park-guide/schedule/attraction-closure"], ["Accessi a orario", "https://www.usj.co.jp/web/en/us/enjoy/numbered-ticket/timed-entry-ticket"]], "ticket": true},
     {"id": "JP-12-1", "name": "Express Pass", "lat": 34.666, "lng": 135.433, "desc": "Salta le code di alcune attrazioni. Si aggiunge al biglietto d’ingresso, non lo sostituisce.", "price": 56.46, "mode": "Facoltativa", "on": false, "url": "https://tdrexplorer.com/universal-studios-japan-tickets/", "official": false},
     {"id": "JP-12-mine", "name": "Mine Cart Madness", "lat": 34.66928, "lng": 135.43062, "desc": "Nel vostro turno per Super Nintendo World andate verso Donkey Kong Country per il treno da miniera. L’accesso all’area e la coda della singola attrazione sono due cose diverse.", "price": 0, "mode": "Base", "on": true, "url": "https://www.usj.co.jp/web/en/us/attractions/donkey-kong-country-ride", "official": true, "included": true, "q": "Mine Cart Madness, Universal Studios Japan, Osaka"},
     {"id": "JP-12-castle", "name": "Harry Potter and the Forbidden Journey", "lat": 34.66846, "lng": 135.43168, "desc": "Attraversate il villaggio fino al castello. Se le attese sono lunghe, esplorate prima i cortili e le botteghe e ripassate più tardi.", "price": 0, "mode": "Base", "on": true, "url": "https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey", "official": true, "included": true, "q": "Harry Potter and the Forbidden Journey, Universal Studios Japan, Osaka"},
     {"id": "JP-12-jaws", "name": "JAWS ad Amity Village", "lat": 34.66603, "lng": 135.43189, "desc": "Dal molo partite in barca fra i pontili del villaggio. È una buona tappa per ritrovarsi dopo essersi divisi fra le attrazioni.", "price": 0, "mode": "Base", "on": true, "url": "https://www.usj.co.jp/web/en/us/attractions/jaws", "official": true, "included": true, "q": "JAWS, Universal Studios Japan, Osaka"},
     {"id": "JP-12-dino", "name": "The Flying Dinosaur", "lat": 34.66677, "lng": 135.43247, "desc": "Per chi vuole una montagna russa in posizione orizzontale, proseguite verso Jurassic Park. Datevi un orario per ritrovarvi con chi resta ad Amity.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.usj.co.jp/web/en/us/attractions/the-flying-dinosaur", "official": true, "included": true, "q": "The Flying Dinosaur, Universal Studios Japan, Osaka"},
     {"id": "JP-12-water", "name": "WaterWorld", "lat": 34.6674, "lng": 135.4312, "desc": "Spettacolo dal vivo con stunt e spruzzi in un’arena all’aperto. Scegliete una replica sull’app e tenete margine per trovare posto in sette.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.usj.co.jp/web/en/us/attractions/waterworld", "official": true, "included": true, "q": "WaterWorld, Universal Studios Japan, Osaka"}
    ],
    "stops": [],
    "legs": [
     {"from": "Sakuragawa", "to": "Universal City", "mode": "treno", "line": "Hanshin Namba Line + JR, cambio a Nishikujō", "dep": "07:30", "arr": "07:50", "dur": "20 min", "cost": "400 ¥ (2,30 €)", "eur": 2.3, "per": "persona", "status": "ufficiale", "note": "Orario di giovedì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5324/st-9128"},
     {"from": "Universal City", "to": "Sakuragawa", "mode": "treno", "line": "JR + Hanshin Namba Line", "dep": "21:08", "arr": "21:30", "dur": "22 min", "cost": "400 ¥ (2,30 €)", "eur": 2.3, "per": "persona", "status": "ufficiale", "note": "Ora secondo la chiusura del parco.", "url": "https://ekitan.com/transit/fare/sf-9128/st-5324"}
    ],
    "treks": [],
    "food": [
     {"type": "street food", "name": "Osaka Takoyaki Museum (大阪たこ焼きミュージアム)", "place": "Universal CityWalk, 4º piano", "meal": "pranzo", "what": "Più banchi di takoyaki insieme, a un minuto dalla stazione Universal City", "price": "", "closed": "", "url": "https://osaka-info.jp/experience/ja/osaka/spot/575", "sure": false, "lat": 34.66828, "lng": 135.43759},
     {"type": "ristorante", "name": "Kushikatsu Daruma Dōtonbori (だるま)", "place": "Namba, Dōtonbori", "meal": "cena", "what": "Spiedini fritti da ordinare a pezzo; 140 posti, ultimo ordine 22:00", "price": "spesa media 2.000 ¥ (12 €)", "closed": "", "url": "https://r.gnavi.co.jp/k471506/", "sure": false, "lat": 34.6688, "lng": 135.50261},
     {"type": "supermercato", "name": "Niku no Hanamasa PLUS Horie (肉のハナマサPLUS)", "place": "Osaka, circa 700 m dall'alloggio", "meal": "spesa", "what": "Aperto 24 ore: utile dopo la chiusura del parco", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E8%82%89%E3%81%AE%E3%83%8F%E3%83%8A%E3%83%9E%E3%82%B5PLUS/280075", "sure": false, "lat": 34.67099, "lng": 135.49139}
    ],
    "rain": [
     {"title": "USJ al coperto", "desc": "Se avete già il biglietto, puntate su Mario Kart, Harry Potter e Minion. Con la pioggia possono fermarsi Donkey Kong, Flying Dinosaur e parate.", "price": "incluso nel biglietto USJ", "closed": "", "url": "https://happyell.co.jp/world/usjrainyday/", "lat": 34.6655, "lng": 135.4324},
     {"title": "Acquario Kaiyūkan", "desc": "Solo se USJ non è ancora prenotato o chiude per maltempo: squalo balena e vasche giganti, dall'altra parte del porto.", "price": "da 2.700 ¥ (15,56 €), prezzo variabile", "closed": "senza giorno fisso, controllare il calendario", "url": "https://www.walkerplus.com/spot/ar0727s03770/price.html", "lat": 34.65516, "lng": 135.42939}
    ],
    "outings": [
     {"title": "Cinque idee dentro il parco", "time": "Dall’apertura alla sera", "dist": "Nel biglietto del parco", "note": "Controllate le chiusure per il 17 giugno 2027. Le tappe selezionate servono a scegliere le priorità. Per orientarvi e controllare le attese usate la mappa dell’app del parco.", "ids": ["JP-12-mine", "JP-12-castle", "JP-12-jaws", "JP-12-dino", "JP-12-water"], "info": "https://www.usj.co.jp/web/en/us/enjoy/app", "infoText": "App e mappa del parco"}
    ]
   },
   {
    "date": "2027-06-18",
    "title": "Ultima sera da Marunouchi a Ginza",
    "base": "Tokyo",
    "plan": "Dopo lo Shinkansen lasciate le valigie ad Asakusabashi e tornate a Tokyo Station. Dalla terrazza di KITTE passate per i fossati di Nijūbashi e il Forum. Chiudete con Ginza e una cena sotto i binari di Yūrakuchō.",
    "walk": "7–12 km",
    "km": 12.0,
    "cover": "JP-13-1",
    "acts": [
     {"id": "JP-13-1", "name": "Stazione di Tokyo e Marunouchi", "lat": 35.6813, "lng": 139.7671, "desc": "La facciata in mattoni del 1914, poi librerie e grandi magazzini per gli ultimi acquisti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-13-kitte", "name": "KITTE Garden", "lat": 35.67986, "lng": 139.76478, "desc": "Dalla terrazza del sesto piano dell’ex ufficio postale guardate la facciata in mattoni e gli Shinkansen che entrano in stazione. 20–30 minuti. Se la terrazza è chiusa, restate nell’atrio.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/spot/28/", "official": true, "q": "KITTE Garden Marunouchi, Tokyo"},
     {"id": "JP-13-2", "name": "Ponte Nijūbashi", "lat": 35.6797, "lng": 139.754, "desc": "I ponti e i fossati del Palazzo imperiale, sempre visibili dalla piazza. I giardini orientali invece il venerdì sono chiusi.", "price": 0, "mode": "Base", "on": true, "url": "https://fng.or.jp/koukyo/en/", "official": false},
     {"id": "JP-13-forum", "name": "Tokyo International Forum", "lat": 35.67681, "lng": 139.76363, "desc": "Dopo i fossati del palazzo rientrate verso i binari. Guardate dal basso le travi della grande sala di vetro e salite sulle passerelle accessibili. Circa 30 minuti, eventi esclusi.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/it/spot/440/index.html", "official": true, "q": "Tokyo International Forum Glass Building, Tokyo"},
     {"id": "JP-13-ginza", "name": "Ginza e l’orologio di Wako", "lat": 35.67177, "lng": 139.7652, "desc": "Raggiungete l’incrocio di Ginza 4-chōme e percorrete Chūō-dōri fra vetrine, cartolerie e grandi magazzini. Per i regali dividetevi per un’ora e ritrovatevi alla torre dell’orologio.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/it/spot/658/index.html", "official": true, "q": "Wako Ginza, Tokyo"},
     {"id": "JP-13-yuraku", "name": "Sotto i binari di Yūrakuchō", "lat": 35.67496, "lng": 139.76305, "desc": "Tornate verso gli archi ferroviari. Seguite le insegne delle izakaya tra Yūrakuchō e Shinbashi e cercate due tavoli vicini. La cena rientra nella voce cibo.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/guide/drink-and-dine-like-a-local-a-guide-to-exploring-yokocho-alleyways/", "official": true, "q": "Yurakucho Station, Tokyo"}
    ],
    "stops": [],
    "legs": [
     {"from": "Sakuragawa", "to": "Shin-Osaka", "mode": "metro", "line": "Osaka Metro, cambio a Namba", "dep": "09:01", "arr": "09:22", "dur": "21 min", "cost": "290 ¥ (1,67 €)", "eur": 1.67, "per": "persona", "status": "ufficiale", "note": "Orario di venerdì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5324/st-5429"},
     {"from": "Shin-Osaka", "to": "Stazione di Tokyo", "mode": "shinkansen", "line": "Tokaido Shinkansen Nozomi, posto riservato", "dep": "10:00", "arr": "12:30", "dur": "2h30", "cost": "14.520 ¥ (83,66 €)", "eur": 83.66, "per": "persona", "status": "ufficiale", "note": "Tariffa smartEX, confermata per acquisti fino al 30/6/2027. Ora indicativa, treni molto frequenti.", "url": "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf"},
     {"from": "Stazione di Tokyo", "to": "Asakusabashi", "mode": "treno", "line": "JR, cambio ad Akihabara", "dep": "12:47", "arr": "12:57", "dur": "10 min", "cost": "200 ¥ (1,15 €)", "eur": 1.15, "per": "persona", "status": "ufficiale", "note": "Orario di venerdì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-2590/st-1492"},
     {"from": "Asakusabashi", "to": "Tokyo Station", "mode": "treno", "dep": "13:35", "arr": "13:55", "dur": "20 min con cambio", "cost": "circa 200 ¥ a parte", "status": "stima", "line": "JR via Akihabara", "note": "Dopo il deposito bagagli. Per il ritorno serale da Yūrakuchō prevedete un altro biglietto."}
    ],
    "treks": [],
    "food": [
     {"type": "ristorante", "name": "Tokyo Ramen Street (東京ラーメンストリート)", "place": "Tokyo Station, lato Yaesu, piano B1", "meal": "pranzo", "what": "Dieci ramen diversi appena scesi dallo Shinkansen, fuori dai tornelli", "price": "es. ramen al miso 1.440 ¥ (8 €)", "closed": "", "url": "https://www.gltjp.com/ja/directory/item/14314/", "sure": false, "lat": 35.68038, "lng": 139.76788},
     {"type": "ristorante", "name": "Hana no Mai Ryōgoku (花の舞 江戸東京博物館前店)", "place": "Ryōgoku, vicino alla stazione e all'hotel", "meal": "cena", "what": "Izakaya con ring di sumo in sala e chanko: ultima cena insieme", "price": "spesa media 3.000 ¥ (17 €)", "closed": "", "url": "https://r.gnavi.co.jp/g863263/", "sure": false, "lat": 35.69578, "lng": 139.79797},
     {"type": "supermercato", "name": "Maruetsu Ryōgoku Kamezawa (マルエツ 両国亀沢店)", "place": "Ryōgoku, circa 600 m dall'hotel", "meal": "spesa", "what": "Ultimi snack da portare a casa, aperto 9:00–22:00", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E3%83%9E%E3%83%AB%E3%82%A8%E3%83%84/6988", "sure": false, "lat": 35.69619, "lng": 139.80438}
    ],
    "rain": [
     {"title": "Intermediatheque (KITTE Marunouchi)", "desc": "Museo scientifico gratuito nell'ex posta centrale, con negozi al coperto. Sostituisce i giardini del Palazzo imperiale; venerdì aperto fino alle 20:00.", "price": "gratis", "closed": "chiuso lunedì", "url": "https://www.museum.or.jp/museum/17475", "lat": 35.68003, "lng": 139.76453}
    ],
    "outings": [
     {"title": "I tetti, il fossato e la sala di vetro", "time": "14:00–16:45", "dist": "4–5 km", "note": "Oggi guardate il ponte dalla piazza esterna. Il giro guidato del Palazzo è previsto per martedì 8, quando aprono anche i Giardini Orientali.", "ids": ["JP-13-kitte", "JP-13-forum"], "route": ["JP-13-1", "JP-13-kitte", "JP-13-2", "JP-13-forum"]},
     {"title": "Ultimi acquisti e cena", "time": "17:00–20:30", "dist": "2–4 km", "note": "Dal Forum raggiungete Ginza e rientrate verso la ferrovia al calare del sole. Per accorciare andate direttamente dal Forum a Yūrakuchō.", "ids": ["JP-13-ginza", "JP-13-yuraku"], "route": ["JP-13-forum", "JP-13-ginza", "JP-13-yuraku"]}
    ]
   },
   {
    "date": "2027-06-19",
    "title": "Si torna a casa",
    "base": "In volo",
    "plan": "Metro fino ad Haneda e volo di ritorno via Copenaghen. Anche qui la coincidenza va controllata: l’arrivo può slittare al 20 giugno.",
    "walk": "",
    "km": 0,
    "cover": "JP-1-2",
    "acts": [
     {"id": "JP-14-haneda", "name": "Terrazza panoramica di Haneda", "lat": 35.5459, "lng": 139.768, "desc": "Solo se partite dal Terminal 3, avete già consegnato i bagagli e le code lo consentono. Dal quinto piano si guardano i decolli. Tornate ai controlli senza cambiare terminal.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.tokyo-haneda.com/en/service/facilities/observation_deck.html", "official": true, "q": "Haneda Airport Terminal 3 Observation Deck, Tokyo"}
    ],
    "stops": [{"name": "Aeroporto di Haneda", "lat": 35.5494, "lng": 139.7798}],
    "legs": [
     {"from": "Asakusabashi", "to": "Haneda Terminal 3", "mode": "treno", "line": "Toei Asakusa Line + Keikyu, diretto", "dep": "07:31", "arr": "08:11", "dur": "40 min", "cost": "550 ¥ (3,17 €)", "eur": 3.17, "per": "persona", "status": "ufficiale", "note": "Orario di sabato, da ricontrollare per giugno. Adattare al volo.", "url": "https://ekitan.com/transit/fare/sf-1492/st-9624"},
     {"from": "Tokyo Haneda (HND)", "to": "Copenaghen (CPH)", "mode": "volo", "line": "SAS, prima tratta", "dep": "11:35", "arr": "18:10", "dur": "13h35", "cost": "nel biglietto A/R", "per": "persona", "status": "da confermare", "note": "Orario dell'estate 2026: quello 2027 è da controllare sul biglietto.", "url": "https://info.flightmapper.net/route/SAS_SK_HND_CPH"},
     {"from": "Copenaghen (CPH)", "to": "Bologna (BLQ)", "mode": "volo", "line": "SAS, seconda tratta", "dur": "2h10", "cost": "nel biglietto A/R", "per": "persona", "status": "da confermare", "note": "Con gli orari 2026 la coincidenza serale c'era solo dal 20/6 (19:05–21:15). Possibile notte a Copenaghen.", "url": "https://info.flightmapper.net/route/SAS_SK_CPH_BLQ"}
    ],
    "treks": [],
    "food": [
     {"type": "ristorante", "name": "Rokurinsha Haneda (六厘舎)", "place": "Haneda, Terminal 3, 3º piano dopo i controlli", "meal": "pranzo", "what": "Tsukemen densi prima dell'imbarco; aperto quasi 24 ore", "price": "1.000–2.000 ¥ (6–12 €)", "closed": "", "url": "https://tokyo-haneda.com/shop_and_dine/detail/tenant_00088.html", "sure": false, "lat": 35.54499, "lng": 139.76703}
    ],
    "rain": [],
    "outings": [
     {"title": "Una pausa in aeroporto", "time": "Solo con largo anticipo", "dist": "10–15 minuti", "note": "La terrazza si trova prima dei controlli. Con poco margine andate direttamente al gate.", "ids": ["JP-14-haneda"]}
    ]
   }
  ],
  "hotels": [
   {
    "area": "Tokyo",
    "dates": "6–9 giugno",
    "nights": 3,
    "options": [
     {"name": "Petit Grande Miyabi", "price": 613.27, "url": "https://www.booking.com/hotel/jp/petit-grande-miyabi.html?checkin=2027-06-06&checkout=2027-06-09&no_rooms=4&group_adults=7&selected_currency=EUR", "rating": 8.9, "notes": "Quattro camere vicino a Ryōgoku."},
     {"name": "APA Hotel Ochanomizu Ekikita", "price": 633.22, "url": "https://www.booking.com/hotel/jp/apa-ochanomizu-eki-kita.html?checkin=2027-06-06&checkout=2027-06-09&no_rooms=4&group_adults=7&selected_currency=EUR", "rating": 8, "notes": "Hotel economico in zona Ochanomizu, quattro camere."}
    ]
   },
   {
    "area": "Nikkō",
    "dates": "9–10 giugno",
    "nights": 1,
    "options": [
     {"name": "Nikkō Iroha (日光いろは)", "price": 193.04, "url": "https://www.booking.com/hotel/jp/ri-guang-iroha.html?checkin=2027-06-09&checkout=2027-06-10&no_rooms=4&group_adults=7&selected_currency=EUR", "rating": 8, "notes": "Quattro camere a pochi passi dai santuari."},
     {"name": "Nikko Station Hotel 2", "price": 320.1, "url": "https://www.booking.com/hotel/jp/nikko-station-ii.html?checkin=2027-06-09&checkout=2027-06-10&no_rooms=4&group_adults=7&selected_currency=EUR", "rating": 8.2, "notes": "Quattro camere vicino alla stazione."}
    ]
   },
   {
    "area": "Kyoto",
    "dates": "10–15 giugno",
    "nights": 5,
    "options": [
     {"name": "RESI STAY THE KYOTO", "price": 692.51, "url": "https://www.booking.com/hotel/jp/resi-stay-the-kyoto.html?checkin=2027-06-10&checkout=2027-06-15&no_rooms=4&group_adults=7&selected_currency=EUR", "rating": 8.2, "notes": "Aparthotel a ovest della stazione di Kyoto, quattro camere."},
     {"name": "Garner Hotel Kyoto Sanjo Omiya by IHG", "price": 723.52, "url": "https://www.booking.com/hotel/jp/garner-hotel-kyoto-sanjo-omiya-by-ihg.html?checkin=2027-06-10&checkout=2027-06-15&no_rooms=4&group_adults=7&selected_currency=EUR", "rating": 8.3, "notes": "Hotel verso Sanjō, quattro camere."}
    ]
   },
   {
    "area": "Kōyasan",
    "dates": "15–16 giugno",
    "nights": 1,
    "options": [
     {"name": "Koyasan Shukubo Jokiin", "price": 743.34, "url": "https://www.booking.com/hotel/jp/jokiin.html?checkin=2027-06-15&checkout=2027-06-16&no_rooms=3&group_adults=7&selected_currency=EUR", "rating": 8.9, "notes": "Tre camere con tatami (2, 2 e 3 persone) e bagni in comune. Cena e colazione vegetariane incluse."},
     {"name": "Koyasan Shukubo Saizenin", "price": 795.2, "url": "https://www.booking.com/hotel/jp/koyasan-saizenin.html?checkin=2027-06-15&checkout=2027-06-16&no_rooms=3&group_adults=7&selected_currency=EUR", "rating": 9.1, "notes": "Un altro tempio che ospita: chiedete se i pasti sono inclusi."}
    ]
   },
   {
    "area": "Osaka",
    "dates": "16–18 giugno",
    "nights": 2,
    "options": [
     {"name": "Royal Heights Sakuragawa Condominium", "price": 268.85, "url": "https://www.booking.com/hotel/jp/roiyaruhaituying-chuan-kondominiamu.html?checkin=2027-06-16&checkout=2027-06-18&no_rooms=4&group_adults=7&selected_currency=EUR", "rating": 8.7, "notes": "Appartamenti in zona Sakuragawa, quattro camere."},
     {"name": "Hotel Abitare Namba West", "price": 302.04, "url": "https://www.booking.com/hotel/jp/abitare-namba-west.html?checkin=2027-06-16&checkout=2027-06-18&no_rooms=4&group_adults=7&selected_currency=EUR", "rating": 8.9, "notes": "Aparthotel poco lontano, quattro camere."}
    ]
   },
   {
    "area": "Tokyo",
    "dates": "18–19 giugno",
    "nights": 1,
    "options": [
     {"name": "Petit Grande Miyabi", "price": 237.3, "url": "https://www.booking.com/hotel/jp/petit-grande-miyabi.html?checkin=2027-06-18&checkout=2027-06-19&no_rooms=4&group_adults=7&selected_currency=EUR", "rating": 8.9, "notes": "Lo stesso del primo soggiorno, quattro camere."},
     {"name": "Toyoko Inn Tokyo Asakusa Kuramae No.2", "price": 287.4, "url": "https://www.booking.com/hotel/jp/toyoko-inn-tokyo-asakusa-kuramae-2.html?checkin=2027-06-18&checkout=2027-06-19&no_rooms=4&group_adults=7&selected_currency=EUR", "rating": 8.4, "notes": "Hotel a Kuramae, quattro camere."}
    ]
   }
  ],
  "flights": [
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-05-23", "back": "2027-05-27", "days": 4, "p": 790, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-05-23", "back": "2027-05-29", "days": 6, "p": 792, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-05-19", "back": "2027-05-23", "days": 4, "p": 807, "air": ["LO", "LO"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-05-16", "back": "2027-05-23", "days": 7, "p": 808, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-05-12", "back": "2027-05-15", "days": 3, "p": 817, "air": ["LO", "LO"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-05-20", "back": "2027-05-25", "days": 5, "p": 824, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-05-20", "back": "2027-05-29", "days": 9, "p": 826, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-05-16", "back": "2027-05-28", "days": 12, "p": 827, "air": ["SK", "SK"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["NRT", "MXP"], "go": "2027-05-11", "back": "2027-05-25", "days": 14, "p": 630, "air": ["MU", "MU"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["NRT", "MXP"], "go": "2027-05-18", "back": "2027-05-27", "days": 9, "p": 634, "air": ["MU", "MU"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["NRT", "MXP"], "go": "2027-05-18", "back": "2027-05-25", "days": 7, "p": 634, "air": ["MU", "MU"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["NRT", "MXP"], "go": "2027-05-12", "back": "2027-05-27", "days": 15, "p": 638, "air": ["MU", "MU"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["NRT", "MXP"], "go": "2027-05-12", "back": "2027-05-25", "days": 13, "p": 638, "air": ["MU", "MU"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["NRT", "MXP"], "go": "2027-05-17", "back": "2027-05-27", "days": 10, "p": 643, "air": ["MU", "MU"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["NRT", "MXP"], "go": "2027-05-17", "back": "2027-05-25", "days": 8, "p": 643, "air": ["MU", "MU"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["NRT", "MXP"], "go": "2027-05-11", "back": "2027-05-27", "days": 16, "p": 653, "air": ["MU", "MU"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-06-07", "back": "2027-06-19", "days": 12, "p": 710, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-06-04", "back": "2027-06-19", "days": 15, "p": 718, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-06-05", "back": "2027-06-19", "days": 14, "p": 721, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-06-02", "back": "2027-06-19", "days": 17, "p": 724, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-06-01", "back": "2027-06-19", "days": 18, "p": 725, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-06-10", "back": "2027-06-19", "days": 9, "p": 727, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-06-07", "back": "2027-06-16", "days": 9, "p": 728, "air": ["SK", "SK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-06-08", "back": "2027-06-19", "days": 11, "p": 731, "air": ["SK", "SK"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-06-03", "back": "2027-06-21", "days": 18, "p": 590, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["HND", "MXP"], "go": "2027-06-12", "back": "2027-06-24", "days": 12, "p": 590, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-06-09", "back": "2027-06-29", "days": 20, "p": 590, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-06-03", "back": "2027-06-19", "days": 16, "p": 590, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-06-16", "back": "2027-06-29", "days": 13, "p": 590, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-06-11", "back": "2027-06-17", "days": 6, "p": 590, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-06-04", "back": "2027-06-21", "days": 17, "p": 590, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["HND", "MXP"], "go": "2027-06-04", "back": "2027-06-15", "days": 11, "p": 590, "air": ["CA", "CA"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-07-12", "back": "2027-07-24", "days": 12, "p": 819, "air": ["BA", "BA"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-07-03", "back": "2027-07-13", "days": 10, "p": 819, "air": ["BA", "BA"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-07-07", "back": "2027-07-21", "days": 14, "p": 830, "air": ["BA", "BA"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-07-05", "back": "2027-07-19", "days": 14, "p": 830, "air": ["BA", "BA"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-07-05", "back": "2027-07-12", "days": 7, "p": 831, "air": ["BA", "BA"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-07-06", "back": "2027-07-20", "days": 14, "p": 831, "air": ["BA", "BA"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-07-03", "back": "2027-07-24", "days": 21, "p": 831, "air": ["BA", "BA"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-07-13", "back": "2027-07-24", "days": 11, "p": 831, "air": ["BA", "BA"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["NRT", "LIN"], "go": "2027-07-08", "back": "2027-07-16", "days": 8, "p": 794, "air": ["IB", "IB"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["HND", "MXP"], "go": "2027-07-08", "back": "2027-07-17", "days": 9, "p": 805, "air": ["IB", "BA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-07-13", "back": "2027-07-19", "days": 6, "p": 838, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-07-13", "back": "2027-07-30", "days": 17, "p": 838, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-07-13", "back": "2027-07-25", "days": 12, "p": 838, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-07-13", "back": "2027-07-21", "days": 8, "p": 838, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-07-13", "back": "2027-07-31", "days": 18, "p": 838, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-07-13", "back": "2027-07-23", "days": 10, "p": 838, "air": ["CA", "CA"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-08-08", "back": "2027-08-20", "days": 12, "p": 867, "air": ["JU", "KC"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["HND", "BLQ"], "go": "2027-08-20", "back": "2027-08-31", "days": 11, "p": 928, "air": ["TK", "TK"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-08-19", "back": "2027-08-27", "days": 8, "p": 929, "air": ["TK", "TK"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-08-20", "back": "2027-08-30", "days": 10, "p": 929, "air": ["TK", "TK"]},
   {"city": "BLQ", "from": ["BLQ", "HND"], "to": ["HND", "BLQ"], "go": "2027-08-24", "back": "2027-08-31", "days": 7, "p": 929, "air": ["TK", "TK"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["HND", "BLQ"], "go": "2027-08-24", "back": "2027-08-30", "days": 6, "p": 929, "air": ["TK", "TK"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-08-20", "back": "2027-08-24", "days": 4, "p": 930, "air": ["TK", "TK"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-08-21", "back": "2027-08-26", "days": 5, "p": 930, "air": ["TK", "TK"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-08-25", "back": "2027-08-31", "days": 6, "p": 775, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-08-24", "back": "2027-08-31", "days": 7, "p": 775, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-08-23", "back": "2027-08-30", "days": 7, "p": 775, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-08-23", "back": "2027-08-29", "days": 6, "p": 776, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-08-24", "back": "2027-08-30", "days": 6, "p": 776, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-08-23", "back": "2027-08-31", "days": 8, "p": 776, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-08-21", "back": "2027-08-31", "days": 10, "p": 794, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-08-21", "back": "2027-08-30", "days": 9, "p": 794, "air": ["CA", "CA"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-09-16", "back": "2027-09-24", "days": 8, "p": 790, "air": ["IB", "IB"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-09-16", "back": "2027-09-28", "days": 12, "p": 790, "air": ["IB", "IB"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-09-15", "back": "2027-09-25", "days": 10, "p": 799, "air": ["IB", "IB"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["NRT", "BLQ"], "go": "2027-09-01", "back": "2027-09-24", "days": 23, "p": 799, "air": ["IB", "IB"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["HND", "BLQ"], "go": "2027-09-02", "back": "2027-09-12", "days": 10, "p": 801, "air": ["IB", "BA"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["HND", "BLQ"], "go": "2027-09-03", "back": "2027-09-12", "days": 9, "p": 801, "air": ["IB", "BA"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["HND", "BLQ"], "go": "2027-09-02", "back": "2027-09-17", "days": 15, "p": 801, "air": ["IB", "BA"]},
   {"city": "BLQ", "from": ["BLQ", "NRT"], "to": ["HND", "BLQ"], "go": "2027-09-16", "back": "2027-09-19", "days": 3, "p": 801, "air": ["IB", "BA"]},
   {"city": "MIL", "from": ["BGY", "HND"], "to": ["HND", "MXP"], "go": "2027-09-07", "back": "2027-09-22", "days": 15, "p": 763, "air": ["VF", "CZ"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["HND", "MXP"], "go": "2027-09-01", "back": "2027-09-22", "days": 21, "p": 770, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-09-15", "back": "2027-09-28", "days": 13, "p": 771, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["HND", "MXP"], "go": "2027-09-11", "back": "2027-09-23", "days": 12, "p": 771, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["HND", "MXP"], "go": "2027-09-11", "back": "2027-09-28", "days": 17, "p": 771, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-09-08", "back": "2027-09-20", "days": 12, "p": 771, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "HND"], "to": ["HND", "MXP"], "go": "2027-09-09", "back": "2027-09-22", "days": 13, "p": 771, "air": ["CA", "CA"]},
   {"city": "MIL", "from": ["MXP", "NRT"], "to": ["HND", "MXP"], "go": "2027-09-10", "back": "2027-09-28", "days": 18, "p": 771, "air": ["CA", "CA"]}
  ],
  "excluded": [
   ["Salita al Monte Fuji", "I sentieri aprono a luglio: in giugno non si sale.", "https://www.fujisan-climb.jp/en/"],
   ["Hiroshima e Miyajima", "Servono almeno uno o due giorni, togliendo Nikkō o Kōyasan.", "https://www.japan.travel/en/destinations/chugoku/hiroshima/"],
   ["Alpi giapponesi e Kamikōchi", "Trasferimenti lunghi: meriterebbero un viaggio a parte.", "https://www.kamikochi.org/"],
   ["Museo Ghibli", "Possibile solo al posto di mezza giornata a Tokyo, con biglietto preso in anticipo.", "https://www.ghibli-museum.jp/en/"],
   ["Ghibli Park", "È vicino a Nagoya, fuori percorso: costerebbe un’intera giornata.", "https://ghibli-park.jp/en/"]
  ],
  "sources": [
   ["Skyscanner, voli", "https://www.skyscanner.it/"],
   ["Booking, alloggi", "https://www.booking.com/"],
   ["Ente del turismo giapponese, spendere poco", "https://www.japan.travel/en/guide/japan-on-a-budget/"],
   ["Banca centrale europea, cambio del 29 dicembre 2026: 173,57 ¥ per 1 €", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html"],
   ["smartEX, tariffe dello Shinkansen", "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf"],
   ["Japan Rail Pass, tariffe", "https://japanrailpass.net/en/purchase/price/index.html"],
   ["Tōbu, pass per Nikkō", "https://www.tobu.co.jp/en/ticket/nikko-pass/"],
   ["Tokyo Metro, biglietti a tempo", "https://www.tokyometro.jp/en/ticket/travel/index.html"],
   ["Kōyasan, itinerario di pellegrinaggio", "https://visitwakayama.jp/en/itineraries/detail_49.html"],
   ["Universal Studios Japan, biglietti", "https://www.usj.co.jp/web/en/us/tickets"],
   ["Universal Studios Japan, ingresso a orario per Nintendo", "https://www.usj.co.jp/web/en/us/enjoy/numbered-ticket/timed-entry-ticket"],
   ["Tokyo, calendario e regole del Palazzo imperiale", "https://sankan.kunaicho.go.jp/english/guide/koukyo.html"],
   ["Tokyo, domanda di visita per il gruppo", "https://sankan.kunaicho.go.jp/register/month/1001?locale=en"],
   ["Tokyo, accessi ai Giardini Orientali", "https://www.kunaicho.go.jp/en/visit/event/higashigyoen/index.html"],
   ["Kyoto, calendario e ingresso del Palazzo imperiale", "https://kyoto-gosho.kunaicho.go.jp/en/visit"],
   ["Universal Studios Japan, chiusure delle attrazioni", "https://www.usj.co.jp/web/en/us/park-guide/schedule/attraction-closure"]
  ]
 }
};

// Foto da Wikimedia Commons, con autore e licenza.
window.PHOTOS = {
 "az-hero": {"alt": "Il lago di Sete Cidades dal bordo del cratere", "by": "Monitotxi from Barcelona, Spain", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:20170913_acores_0007_(48715455303).jpg"},
 "AZ-0-0": {"alt": "Le Portas da Cidade di Ponta Delgada al crepuscolo", "by": "Diego Delso", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Portas_da_Cidade,_Ponta_Delgada,_isla_de_San_Miguel,_Azores,_Portugal,_2020-07-29,_DD_123-125_HDR.jpg"},
 "AZ-0-1": {"alt": "Banchi di frutta al Mercado da Graça", "by": "Hansueli Krapf This file was uploaded with Commonist.", "lic": "CC BY-SA 3.0", "licurl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:2012-10-19_14-33-37_Portugal_Azores_Ponta_Delgada.JPG"},
 "AZ-0-2": {"alt": "La marina di Ponta Delgada al tramonto", "by": "Feliciano Guimarães from Guimarães, Portugal", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Marina_de_Ponta_Delgada_(2704731359).jpg"},
 "AZ-1-0": {"alt": "Le lagune di Sete Cidades dalla Vista do Rei", "by": "Norbert Nagel", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Sete_Cidades_lake_basins_framed_by_a_tree_from_Vista_do_Rei_-_2026-05-26_-_A6701411.jpg"},
 "AZ-1-1": {"alt": "Il ponte tra la laguna blu e la laguna verde a Sete Cidades", "by": "Balou46", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Az-setecidade-p2.jpg"},
 "AZ-1-2": {"alt": "Mosteiros e i suoi faraglioni", "by": "JCNazza", "lic": "CC BY 3.0", "licurl": "https://creativecommons.org/licenses/by/3.0", "page": "https://commons.wikimedia.org/wiki/File:Mosteiros_-_panoramio_(121).jpg"},
 "AZ-1-3": {"alt": "Onde sulla lava alla Ponta da Ferraria", "by": "Ajay Suresh from New York, NY, USA", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Azores-Day4-24_(34568151976).jpg"},
 "AZ-2-0": {"alt": "Gommone per l’osservazione dei cetacei alle Azzorre", "by": "Guillaume Baviere from Helsingborg, Sweden", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:A%C3%A7ores_2010-07-21_(5115136940).jpg"},
 "AZ-2-2": {"alt": "Lagoa do Fogo", "by": "Monitotxi from Barcelona, Spain", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:20170916_acores_0186-HDR_(48715454318).jpg"},
 "AZ-2-4": {"alt": "Praia de Santa Bárbara", "by": "JCNazza", "lic": "CC BY 3.0", "licurl": "https://creativecommons.org/licenses/by/3.0", "page": "https://commons.wikimedia.org/wiki/File:Praia_de_Santa_Barbara_-_panoramio.jpg"},
 "AZ-2-5": {"alt": "La cascata Salto do Cabrito", "by": "Monitotxi from Barcelona, Spain", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:20170914_acores_0060_(48715786356).jpg"},
 "AZ-3-0": {"alt": "Il lago di Furnas", "by": "Jan Helebrant", "lic": "CC0", "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:2019-05-19_12-23-08_PT_Sao_Miguel_JHe_K70_(54369249275).jpg"},
 "AZ-3-1": {"alt": "Fango bollente alle caldeiras di Furnas", "by": "Jan Helebrant", "lic": "CC0", "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:2019-05-19_12-31-42_PT_Sao_Miguel_JHe_K70_(54368407507).jpg"},
 "AZ-3-3": {"alt": "Le vasche termali di Poça da Dona Beija", "by": "Carlos Pacheco from Toronto, Canada", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:-i---i-_(51973196729).jpg"},
 "AZ-3-5": {"alt": "La cascata Salto do Prego", "by": "Jan Helebrant", "lic": "CC0", "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:2019-05-22_13-54-18_PT_Sao_Miguel_JHe_K70_(54459015774).jpg"},
 "AZ-3-6": {"alt": "La costa orientale dalla Ponta do Sossego", "by": "Navin75", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:Miradouro_da_Ponta_do_Sossego_(50585751946).jpg"},
 "AZ-3-7": {"alt": "I filari di tè di Gorreana", "by": "Jules Verne Times Two", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Gorreana_tea_fields,_S%C3%A3o_Miguel_Island,_Azores,_Portugal_(PPL1-Corrected).jpg"},
 "AZ-4-2": {"alt": "I dipinti dei velisti sui moli di Horta", "by": "JopkeB", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Horta_marina_paintings_2011_(03).jpg"},
 "AZ-4-3": {"alt": "La baia di Porto Pim vista dal Monte da Guia", "by": "José Luís Ávila Silveira/Pedro Noronha e Costa", "lic": "Public domain", "licurl": "", "page": "https://commons.wikimedia.org/wiki/File:Ba%C3%ADa_do_Porto_Pim_vista_a_partir_do_Monte_da_Guia,_Concelho_da_Horta,_ilha_do_Faial,_A%C3%A7ores,_Portugal.jpg"},
 "AZ-4-4": {"alt": "La spiaggia di Porto Pim la sera", "by": "JardimBotanico", "lic": "CC BY-SA 3.0", "licurl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Praia_de_Porto_Pim_1.JPG"},
 "AZ-5-0": {"alt": "L’interno della Caldeira do Faial", "by": "Mariakolago", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Caldeira_do_Faial.jpg"},
 "AZ-5-1": {"alt": "Il vulcano dei Capelinhos dalla costa", "by": "Navin75", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:Capelinhos_(50666777576).jpg"},
 "AZ-6-1": {"alt": "Sopra le nuvole salendo al Pico", "by": "Jules Verne Times Two", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Hike_up_Mountain_Pico_(Portugal%27s_highest_peak),_Pico_Island,_Azores,_Portugal_(PPL1-Corrected)_7_julesvernex2.jpg"},
 "AZ-6-2": {"alt": "Una pausa durante la salita al Pico", "by": "Guillaume Baviere from Helsingborg, Sweden", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:A%C3%A7ores_2010-07-22_(5132923532).jpg"},
 "AZ-7-0": {"alt": "I vigneti di Criação Velha, con Faial sullo sfondo", "by": "Manuel Silveira", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Lajido_da_Cria%C3%A7%C3%A3o_Velha,_vista_para_o_Faial.jpg"},
 "AZ-7-1": {"alt": "Il mulino rosso di Criação Velha", "by": "Rolfcosar", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Moinho_do_Frade.jpg"},
 "AZ-7-2": {"alt": "Pozze tra le rocce laviche di Madalena", "by": "Jules Verne Times Two", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Lighthouse_marker_at_the_Madalena_harbour_entrance,_Pico_Island,_Azores,_Portugal_(PPL2-Enhanced)_julesvernex2.jpg"},
 "AZ-7-4": {"alt": "Il Pico visto da Lajes", "by": "Guillaume Baviere from Helsingborg, Sweden", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:A%C3%A7ores_2010-07-21_(5121344304).jpg"},
 "AZ-7-5": {"alt": "Ginepri piegati dal vento alla Lagoa do Capitão", "by": "Qwerty1569", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Secret-Garden.jpg"},
 "AZ-7-6": {"alt": "La costa di São Roque do Pico", "by": "JCNazza", "lic": "CC BY 3.0", "licurl": "https://creativecommons.org/licenses/by/3.0", "page": "https://commons.wikimedia.org/wiki/File:S%C3%A3o_Roque_do_Pico_-_panoramio.jpg"},
 "AZ-7-7": {"alt": "Arrivo in traghetto a Velas", "by": "Guillaume Baviere from Helsingborg, Sweden", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:A%C3%A7ores_2010-07-18_(5044365703).jpg"},
 "AZ-7-10": {"alt": "Il museo dei balenieri di Lajes", "by": "Unukorno", "lic": "CC BY-SA 3.0", "licurl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Museu_dos_Baleeiros_Lajes.jpg"},
 "AZ-2-1": {"alt": "La riva della Lagoa do Fogo", "by": "Monitotxi from Barcelona, Spain", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:20170916_acores_0154_(48715454473).jpg"},
 "jp-hero": {"alt": "Il sentiero dei torii a Fushimi Inari", "by": "Basile Morin", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Torii_path_with_lantern_at_Fushimi_Inari_Taisha_Shrine,_Kyoto,_Japan.jpg"},
 "JP-1-0": {"alt": "La porta Kaminarimon ad Asakusa", "by": "Nesnad", "lic": "CC BY 4.0", "licurl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:6th_Large_lantern_at_Kaminarimon_-_aug_28_2020_various_07_55_41_637000.jpeg"},
 "JP-1-1": {"alt": "Il fiume Sumida con lo Skytree", "by": "そらみみ", "lic": "CC BY-SA 3.0", "licurl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Azumabashi,_Sumida_across_Sumidagawa_River.JPG"},
 "JP-1-2": {"alt": "Lo Skytree al crepuscolo", "by": "David Kernan", "lic": "CC BY 4.0", "licurl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Tokyo_Skytree_at_Dusk,_Asakusa.jpg"},
 "JP-2-0": {"alt": "Il grande torii di Meiji Jingū", "by": "William J Sisti from Morristown, NJ, USA", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:India_Adventure_-_Tokyo_IMG_1091_(13002356434).jpg"},
 "JP-2-2": {"alt": "I palazzi di Shibuya dall’alto", "by": "Syced", "lic": "CC0", "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Shibuya_Crossing_Kis-My-Ft2_album_billboard_2024.jpg"},
 "JP-2-3": {"alt": "Tokyo vista da Shibuya Sky", "by": "Stephen Kelly from San Francisco, CA, USA", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Tokyo_Tower_and_Skyscrapers_from_Shibuya_Sky_Observation_Deck_(53416648661).jpg"},
 "JP-3-0": {"alt": "Frutta al mercato esterno di Tsukiji", "by": "ProtoplasmaKid", "lic": "CC BY 4.0", "licurl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Mercado_de_pescado_de_Tokio_01.jpg"},
 "JP-3-1": {"alt": "I loti dello stagno Shinobazu a Ueno", "by": "Sylvain Kalache from San Francisco, USA", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Shinobazu_Pond_(29413700911).jpg"},
 "JP-3-2": {"alt": "Akihabara di sera", "by": "Dick Thomas Johnson from Tokyo, Japan", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Akihabara_(52646809589).jpg"},
 "JP-3-5": {"alt": "Il Fuji dal lago Kawaguchi", "by": "663highland", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:170505_Lake_Kawaguchi_Japan15s3.jpg"},
 "JP-4-1": {"alt": "I padiglioni dorati del Tōshō-gū", "by": "663highland", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:170825_Nikko_Tosho-gu_Nikko_Japan19s3.jpg"},
 "JP-4-2": {"alt": "Lanterne di pietra al mausoleo Taiyū-in", "by": "KimonBerlin", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:Iemitsu_Taiyuin_(11284544936).jpg"},
 "JP-5-0": {"alt": "Nebbia sul lago Chūzenji", "by": "663highland", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:200730_Shobugahama_Chuzenjiko_Nikko_Tochigi_pref_Japan05bs8.jpg"},
 "JP-6-1": {"alt": "Ninenzaka nel tardo pomeriggio", "by": "Sergiy Galyonkin from Raleigh, USA", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:A_street_in_Kyoto_(52360546390).jpg"},
 "JP-7-0": {"alt": "I torii di Fushimi Inari", "by": "Maarten Heerlien from Voorschoten, The Netherlands", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Torii_path_at_Fushimi_Inari-taisha_(48885141203).jpg"},
 "JP-7-1": {"alt": "Un cervo nel parco di Nara", "by": "nobu3withfoxy from Iga,Mie, Japan", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:The_grasslands_(52125747849).jpg"},
 "JP-7-2": {"alt": "Il grande Buddha del Tōdai-ji", "by": "TANAKA Juuyoh (田中十洋)", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:T%C5%8Ddai-ji_Temple,_Nara;_November_2010_(07).jpg"},
 "JP-8-3": {"alt": "Kinkaku-ji, il Padiglione d’oro", "by": "Anagoria", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:20260427_Goldener_Pavillon_06_im_Kinkaku-Ji-Tempel,_Kyoto,_Japan_anagoria.jpg"},
 "JP-8-5": {"alt": "Le statue di Otagi Nenbutsu-ji", "by": "Yuichi Itoda", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:%E6%84%9B%E5%AE%95%E5%BF%B5%E4%BB%8F%E5%AF%BA_7d.jpg"},
 "JP-10-0": {"alt": "La pagoda Konpon Daitō a Kōyasan", "by": "Hyppolyte de Saint-Rambert", "lic": "CC BY 4.0", "licurl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Danj%C3%B4-garan_(Wakayama_K%C5%8Dyasan)_Temple_hdsr_S5_pa08.jpg"},
 "JP-11-2": {"alt": "La galleria del mercato Kuromon", "by": "SungMinSeung", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Osaka_market.jpg"},
 "JP-11-3": {"alt": "Dōtonbori di notte", "by": "Joli Rumi", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:A_street_in_Dotonbori,_Osaka,_Japan.jpg"},
 "JP-11-4": {"alt": "La torre Tsūtenkaku a Shinsekai", "by": "Wiki.cullin", "lic": "CC0", "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Shinsekai_street_view_toward_Ts%C5%ABtenkaku_at_night_in_Osaka,_Japan.jpg"},
 "JP-11-5": {"alt": "L’Umeda Sky Building", "by": "掬茶", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Umeda_Sky_Building_from_Grand_Green_Osaka_20250831.jpg"},
 "JP-12-0": {"alt": "Super Nintendo World a Osaka", "by": "Jpatokal", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:USJ_Super_Nintendo_World_overview.jpg"},
 "JP-13-1": {"alt": "La facciata di Tokyo Station", "by": "Daderot", "lic": "CC0", "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Exterior_-_Tokyo_Station_Marunouchi_Building_-_DSC09896.JPG"},
 "JP-13-2": {"alt": "Il ponte Nijūbashi", "by": "User:Piotrus", "lic": "CC BY-SA 3.0", "licurl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Chiyoda_Tokyo_August_Tokyo_Imperial_Palace_2014_74.JPG"},
 "AZ-3-2": {"alt": "La grande vasca termale dorata del parco Terra Nostra", "by": "José Luís Ávila Silveira/Pedro Noronha e Costa", "lic": "Public domain", "licurl": "", "page": "https://commons.wikimedia.org/wiki/File:Parque_Terra_Nostra,_Piscina_de_%C3%A1gua_f%C3%A9rrea,_Furnas,_ilha_de_S%C3%A3o_Miguel,_A%C3%A7ores.JPG"},
 "AZ-3-4": {"alt": "Il cozido viene estratto dal terreno vulcanico di Furnas", "by": "Schnobby", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Cozido_(Furnas)_2.JPG"},
 "AZ-5-2": {"alt": "Il promontorio di cenere di Capelinhos sul mare", "by": "The Cosmonaut", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Vulc%C3%A3o_dos_Capelinhos_2023-03-04-3.jpg"},
 "AZ-7-3": {"alt": "Stalattiti di lava nella Gruta das Torres", "by": "José Luís Ávila Silveira/Pedro Noronha e Costa", "lic": "Public domain", "licurl": "", "page": "https://commons.wikimedia.org/wiki/File:Gruta_das_Torres,_estalactites_lavicas,_Cria%C3%A7%C3%A3o_Velha,_concelho_da_Madalena_do_Pico,_ilha_do_Pico,_A%C3%A7ores,_Portugal.JPG"},
 "AZ-8-1": {"alt": "Le Portas da Cidade di Ponta Delgada", "by": "El Coleccionista de Instantes Fotografía &amp; Video", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:Centro_Hist%C3%B3rico_de_Ponta_Delgada_%E2%80%93_Isla_de_San_Miguel_%E2%80%93_Azores_%E2%80%93_Portugal_(36363460886)_(cropped).jpg"},
 "JP-2-1": {"alt": "La folla in Takeshita Street a Harajuku", "by": "Brandon Daniel from Sunnyvale, CA, USA", "lic": "CC BY-SA 2.0", "licurl": "https://creativecommons.org/licenses/by-sa/2.0", "page": "https://commons.wikimedia.org/wiki/File:Takeshita_st.jpg"},
 "JP-3-3": {"alt": "Sala con luci colorate a teamLab", "by": "Sasa0403", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Photos_at_teamlab_planets_tokyo.jpg"},
 "JP-3-6": {"alt": "L’edificio principale del Museo nazionale di Tokyo", "by": "Wiiii", "lic": "CC BY-SA 3.0", "licurl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Tokyo_National_Museum,_Honkan_2010.jpg"},
 "JP-5-1": {"alt": "La passerella di legno nella palude di Senjōgahara", "by": "くろふね", "lic": "CC BY 3.0", "licurl": "https://creativecommons.org/licenses/by/3.0", "page": "https://commons.wikimedia.org/wiki/File:%E6%88%A6%E5%A0%B4%E3%83%B6%E5%8E%9F_-_panoramio_-_%E3%81%8F%E3%82%8D%E3%81%B5%E3%81%AD_(5).jpg"},
 "JP-6-0": {"alt": "La terrazza di legno del Kiyomizu-dera tra gli alberi", "by": "Jordy Meow", "lic": "CC BY-SA 3.0", "licurl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Kiyomizu.jpg"},
 "JP-6-2": {"alt": "La porta rossa del santuario Yasaka", "by": "Bgabel", "lic": "CC BY-SA 3.0", "licurl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:JP-Kyoto-yasaka.JPG"},
 "JP-6-3": {"alt": "Case di legno nel quartiere di Gion", "by": "663highland", "lic": "CC BY 2.5", "licurl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:150124_Gion_Kyoto_Japan01s3.jpg"},
 "JP-6-4": {"alt": "Il mercato coperto di Nishiki", "by": "Nesnad", "lic": "CC BY 4.0", "licurl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:Nishiki_market_-_Kyoto_-_2022_Dec_30_various_11_28_54_110000.jpeg"},
 "JP-6-5": {"alt": "Il giardino del Kōdai-ji", "by": "663highland", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:170923_Kodaiji_Kyoto_Japan09n.jpg"},
 "JP-6-6": {"alt": "Il Padiglione d’Argento riflesso nello stagno", "by": "Oilstreet", "lic": "CC BY 2.5", "licurl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Ginkakuji_Kyoto03-r.jpg"},
 "JP-7-3": {"alt": "Lanterne di bronzo appese al Kasuga-taisha", "by": "nnh", "lic": "Public domain", "licurl": "", "page": "https://commons.wikimedia.org/wiki/File:Kasuga_Taisha_lanterns.jpeg"},
 "JP-7-4": {"alt": "La Sala della Fenice del Byōdō-in riflessa nell’acqua", "by": "Tomio344456", "lic": "CC0", "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Phoenix_Hall_in_Byodo-in_Temple,_Ujirenge_Uji_city_2026.jpg"},
 "JP-8-0": {"alt": "Il sentiero nella foresta di bambù di Arashiyama", "by": "Naokijp", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:2021_Sagano_Bamboo_forest_in_Arashiyama,_Kyoto,_Japan.jpg"},
 "JP-8-1": {"alt": "Il giardino con stagno del Tenryū-ji", "by": "osakaosaka", "lic": "CC BY-SA 3.0", "licurl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Tenryuji_Kyoto.jpg"},
 "JP-8-2": {"alt": "Il ponte Togetsukyō sul fiume Katsura", "by": "Takeshi Kuboki from Amagasaki, Japan", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Arashiyama_(8741759830).jpg"},
 "JP-8-4": {"alt": "Macachi sulla spianata del parco Iwatayama", "by": "Andrea Schaffer from Sydney, Australia", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Iwatayama_Monkey_Park_(3810532079).jpg"},
 "JP-8-6": {"alt": "Il giardino di pietre del Ryōan-ji", "by": "DXR", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Kare-sansui_zen_garden,_Ry%C5%8Dan-ji,_Kyoto_20190416_1.jpg"},
 "JP-9-0": {"alt": "La scalinata con lanterne rosse del Kurama-dera", "by": "nagi usano", "lic": "CC BY 4.0", "licurl": "https://creativecommons.org/licenses/by/4.0", "page": "https://commons.wikimedia.org/wiki/File:%E9%9E%8D%E9%A6%AC%E5%AF%BA_Kurama_Temple_(55082872171).jpg"},
 "JP-9-1": {"alt": "Il portale rosso del santuario Kifune", "by": "nobu3withfoxy from Iga,Mie, Japan", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:KTO2110-002_(51778435080).jpg"},
 "JP-10-1": {"alt": "Il tempio Kongōbu-ji a Kōya", "by": "663highland", "lic": "CC BY 2.5", "licurl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Kongobuji_Koyasan01n4272.jpg"},
 "JP-10-2": {"alt": "Il ponte che porta al mausoleo di Okunoin", "by": "Dokudami", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Gobyoubasi.jpg"},
 "JP-11-0": {"alt": "Il castello di Osaka sopra gli alberi", "by": "663highland", "lic": "CC BY 2.5", "licurl": "https://creativecommons.org/licenses/by/2.5", "page": "https://commons.wikimedia.org/wiki/File:Nishinomaru_Garden_Osaka_Castle06s4s4272.jpg"},
 "JP-4-0": {"alt": "Il ponte rosso Shinkyō sul fiume Daiya", "by": "Joli Rumi", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Shinkyo_Bridge_over_the_Daiya_River_at_Nikko,_Japan.jpg"},
 "JP-4-3": {"alt": "Le statue Jizō con il berretto rosso nella gola di Kanmangafuchi", "by": "Miyuki Meinaka", "lic": "CC BY-SA 4.0", "licurl": "https://creativecommons.org/licenses/by-sa/4.0", "page": "https://commons.wikimedia.org/wiki/File:Bake-jizo,_Kanmangafuchi_abyss.jpg"},
 "JP-10-4": {"alt": "Il sentiero nel bosco del Chōishi-michi", "by": "KENPEI", "lic": "CC BY-SA 3.0", "licurl": "http://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Koyasan_Choishimichi1.jpg"},
 "AZ-3-8": {"alt": "Una gola verde di São Miguel", "by": "bDom - artiste - www.bdom.info from Enghien, Belgique", "lic": "CC BY 2.0", "licurl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:2023_-_S%C3%A3o_Miguel_-_A%C3%A7ores_(53671645765).jpg"},
 "JP-3-4": {"alt": "Passerella nel bosco del Monte Takao", "by": "Syced", "lic": "CC0", "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "page": "https://commons.wikimedia.org/wiki/File:Caves_on_Mount_Takao_hiking_course_6_(24731).jpg"}
};
