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
    "plan": "Volo con scalo a Lisbona, ritiro delle due auto e spesa. Se resta luce, un giro nel centro di Ponta Delgada.",
    "walk": "2–5 km",
    "km": 5.0,
    "cover": "AZ-0-0",
    "acts": [
     {"id": "AZ-0-0", "name": "Portas da Cidade", "lat": 37.7392, "lng": -25.6695, "desc": "I tre archi simbolo di Ponta Delgada, nel centro storico vicino al lungomare.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false},
     {"id": "AZ-0-1", "name": "Mercado da Graça", "lat": 37.7428, "lng": -25.6653, "desc": "Mercato coperto con ananas, formaggi e tè. Chiude nel tardo pomeriggio.", "price": 0, "mode": "Condizionata", "on": true, "url": "https://byacores.com/en/?p=36912", "official": false},
     {"id": "AZ-0-2", "name": "Portas do Mar", "lat": 37.7376, "lng": -25.6618, "desc": "Lungomare e marina, con i ristoranti. Da qui partono le uscite per i cetacei.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false},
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
    ]
   },
   {
    "date": "2027-09-22",
    "title": "Sete Cidades e la costa ovest",
    "base": "Ponta Delgada",
    "plan": "Al mattino si scende a piedi nel cratere, poi mare e terme naturali. Il sentiero non è ad anello: conviene lasciare un’auto all’arrivo. Mosteiros e Ferraria valgono la deviazione solo con mare calmo.",
    "walk": "8–14 km",
    "km": 14.0,
    "cover": "AZ-1-0",
    "acts": [
     {"id": "AZ-1-0", "name": "Vista do Rei e sentiero del cratere", "lat": 37.83923, "lng": -25.79477, "desc": "Il belvedere più famoso dell’isola. Da qui parte il sentiero PR03SMI che scende in paese lungo il bordo del cratere.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/vista-do-rei", "official": false},
     {"id": "AZ-1-1", "name": "Sete Cidades", "lat": 37.8625, "lng": -25.7958, "desc": "Il paese in fondo al cratere, tra la laguna blu e quella verde.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false},
     {"id": "AZ-1-2", "name": "Mosteiros", "lat": 37.8877, "lng": -25.8238, "desc": "Spiaggia nera davanti ai faraglioni e piscine naturali. Bagno solo con mare calmo.", "price": 0, "mode": "Condizionata", "on": true, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false},
     {"id": "AZ-1-3", "name": "Ponta da Ferraria", "lat": 37.8608, "lng": -25.8525, "desc": "Sorgente termale che scalda l’oceano tra le rocce. Si entra solo con bassa marea e poche onde.", "price": 0, "mode": "Condizionata", "on": true, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false},
     {"id": "AZ-1-4", "name": "Kayak Sete Cidades", "lat": 37.863, "lng": -25.79, "desc": "Noleggio kayak o canoa sul lago, circa 20 € a persona per un’ora. Prezzo da riconfermare.", "price": 20, "mode": "Facoltativa", "on": false, "url": "https://www.expedia.com/things-to-do/sao-miguel-island-sete-cidades-kayak-rental.a4756469.activity-details", "official": false}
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
    ]
   },
   {
    "date": "2027-09-23",
    "title": "Cetacei, Lagoa do Fogo e terme",
    "base": "Ponta Delgada",
    "plan": "Tre ore in mare al mattino, poi il lago nel vulcano e le vasche calde di Caldeira Velha. A settembre la strada del lago è chiusa alle auto a noleggio: si sale con la navetta.",
    "walk": "3–10 km",
    "km": 10.0,
    "cover": "AZ-2-2",
    "acts": [
     {"id": "AZ-2-0", "name": "Uscita per vedere i cetacei", "lat": 37.7383, "lng": -25.6621, "desc": "Uscita di circa 3 ore da Portas do Mar, 74,20 €. Sconto del 10% prenotando 30 giorni prima con il codice EARLYBIRD; cancellazione gratuita fino a 48 ore prima.", "price": 74.2, "mode": "Base", "on": true, "url": "https://www.futurismo.pt/tours/whale-watching-in-ponta-delgada-sao-miguel-azores/", "official": true, "group": "whale"},
     {"id": "AZ-2-1", "name": "Sentiero dalla costa a Lagoa do Fogo", "lat": 37.7322, "lng": -25.4698, "desc": "Sentiero dalla costa sud al lago, 10,2 km A/R in circa 4h. Al posto della gita cetacei, non in aggiunta.", "price": 0, "mode": "Alternativa", "on": false, "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/lagoa-do-fogo", "official": true, "group": "whale"},
     {"id": "AZ-2-2", "name": "Lagoa do Fogo", "lat": 37.759, "lng": -25.473, "desc": "Belvedere sul lago vulcanico, accesso con navetta da Caldeira Velha (5 € a persona, 9–19). Nel 2026 il servizio è durato dal 1 agosto al 30 settembre: ricontrollare le date 2027. Vietato il bagno nel lago.", "price": 5, "mode": "Base", "on": true, "url": "https://azoresgetaways.com/en-ca/destination/azores/sao-miguel/lagoa-do-fogo", "official": false},
     {"id": "AZ-2-3", "name": "Caldeira Velha", "lat": 37.7829, "lng": -25.4986, "desc": "Vasche termali nella foresta, 10 €. Turni di 1h30 da prenotare online entro il giorno prima; a settembre aperto 9:00–20:30.", "price": 10, "mode": "Base", "on": true, "url": "https://byacores.com/en/caldeira-velha/", "official": false},
     {"id": "AZ-2-4", "name": "Praia de Santa Bárbara", "lat": 37.8167, "lng": -25.5488, "desc": "Lunga spiaggia da surf sulla costa nord. Fare il bagno solo dove lo permettono le bandiere.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false},
     {"id": "AZ-2-5", "name": "Salto do Cabrito", "lat": 37.7962, "lng": -25.4943, "desc": "Cascata raggiungibile con l’anello PRC29SMI: 8,6 km, 3h, con scale ripide. Alternativa a spiaggia o terme.", "price": 0, "mode": "Alternativa", "on": false, "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/caldeiras-da-ribeira-grande-salto-do-cabrito", "official": true}
    ],
    "stops": [],
    "legs": [
     {"from": "Ponta Delgada centro", "to": "Portas do Mar (whale watching)", "mode": "piedi", "dep": "08:15", "arr": "08:25", "dur": "10 min", "km": 0.8, "cost": "gratis", "eur": 0, "per": "persona", "status": "stima", "note": "Tour di circa 3 ore, briefing incluso. Orario di check-in da leggere sulla prenotazione.", "url": "https://www.futurismo.pt/tours/whale-watching-in-ponta-delgada-sao-miguel-azores/"},
     {"from": "Ponta Delgada", "to": "Caldeira Velha", "mode": "auto", "dep": "13:00", "arr": "13:35", "dur": "35 min", "km": 23.9, "cost": "2,5 € di benzina", "eur": 2.5, "status": "ufficiale", "note": "Arrivare da Ribeira Grande (nord). Parcheggio limitato."},
     {"from": "Caldeira Velha", "to": "Lagoa do Fogo (Bela Vista, Pico da Barrosa, belvedere)", "mode": "bus", "dep": "14:00", "arr": "16:00", "dur": "giro circa 60 min + soste", "cost": "5 € a persona", "eur": 5, "per": "persona", "status": "da confermare", "note": "Navetta obbligatoria: fra Caldeira Velha e Casa da Água le auto a noleggio non passano (regole 2025: 9–19, ogni 30 min; 2026: 1 agosto–30 settembre). Date 2027 non pubblicate.", "url": "https://jornalacores9.pt/2025/06/12/acesso-a-lagoa-do-fogo-nos-acores-em-autocarro-retomado-no-domingo/"},
     {"from": "Caldeira Velha", "to": "Ponta Delgada", "mode": "auto", "dep": "18:15", "arr": "18:50", "dur": "35 min", "km": 23.7, "cost": "2,5 € di benzina", "eur": 2.5, "status": "ufficiale", "note": "Dopo il turno terme 16:30–18:00. In alternativa salire in auto al belvedere dopo le 19:00, quando la strada riapre, per il tramonto (~19:40).", "url": "https://byacores.com/en/caldeira-velha/"}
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
    ]
   },
   {
    "date": "2027-09-24",
    "title": "Furnas, il paese che fuma",
    "base": "Ponta Delgada",
    "plan": "Fumarole, giro del lago e bagno nella piscina termale di Terra Nostra, che chiude già alle 16:30. Il pranzo tipico è il cozido, cotto sotto terra.",
    "walk": "5–11 km",
    "km": 11.0,
    "cover": "AZ-3-2",
    "acts": [
     {"id": "AZ-3-0", "name": "Lagoa das Furnas", "lat": 37.7571, "lng": -25.3293, "desc": "Anello PRC06SMI di 9,4 km, circa 3h, facile, con partenza dal paese di Furnas. Si può percorrere solo la sponda delle caldeiras.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/trails-azores/sao-miguel/furnas", "official": true},
     {"id": "AZ-3-1", "name": "Caldeiras das Furnas", "lat": 37.7672, "lng": -25.331, "desc": "Fumarole e pentole del cozido, estratte verso mezzogiorno. Ingresso circa 3 €, parcheggio da verificare.", "price": 3, "mode": "Base", "on": true, "url": "https://byacores.com/en/furnas-lagoon", "official": false},
     {"id": "AZ-3-2", "name": "Parque Terra Nostra", "lat": 37.7724, "lng": -25.3141, "desc": "Giardino botanico e piscina termale, ingresso 17 €. Aperto 10:30–16:30: entrare entro le 14:30. L’acqua ferrosa macchia i costumi chiari.", "price": 17, "mode": "Base", "on": true, "url": "https://www.parqueterranostra.com/en/faq/", "official": true, "group": "furnas"},
     {"id": "AZ-3-3", "name": "Poça da Dona Beija", "lat": 37.7691, "lng": -25.3188, "desc": "Vasche termali serali: 12 € fino alle 17:30, 16 € dalle 18:00, 14 € dalle 21:30. Permanenza massima 1h30, biglietto solo online e non rimborsabile. Aperto 8:30–23:00.", "price": 16, "mode": "Alternativa", "on": false, "url": "https://pocadadonabeija.com/en/information/", "official": true, "group": "furnas"},
     {"id": "AZ-3-4", "name": "Cozido das Furnas", "lat": 37.7743, "lng": -25.3092, "desc": "Lo stufato cotto per ore nel suolo vulcanico. Va ordinato il giorno prima; il prezzo è un extra rispetto ai pasti già contati.", "price": 8, "mode": "Facoltativa", "on": false, "url": "https://cardapio.menu/restaurants/furnas/snack-bar-tonys", "official": false},
     {"id": "AZ-3-5", "name": "Salto do Prego e Sanguinho", "lat": 37.7605, "lng": -25.1969, "desc": "Cascata e villaggio del Sanguinho, anello di 4,6 km. Sentiero chiuso a dicembre 2026: tenerlo solo se il sito ufficiale ne conferma la riapertura.", "price": 0, "mode": "Alternativa", "on": false, "url": "https://trails.visitazores.com/en/alerts", "official": true, "group": "furnas"},
     {"id": "AZ-3-6", "name": "Miradouro da Ponta do Sossego", "lat": 37.7992, "lng": -25.1458, "desc": "Belvedere fiorito sull’oceano, all’estremo est. È lontano: solo se avanza tempo.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false},
     {"id": "AZ-3-7", "name": "Piantagione di tè Gorreana", "lat": 37.8184, "lng": -25.4024, "desc": "La fabbrica di tè più antica d’Europa ancora attiva: visita e assaggio gratuiti, con una passeggiata tra i filari.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://gorreana.pt/en/", "official": true},
     {"id": "AZ-3-8", "name": "Ribeira dos Caldeirões", "lat": 37.8425, "lng": -25.2683, "desc": "Cascate e vecchi mulini nel nord-est. Prende il posto di una parte della giornata a Furnas.", "price": 0, "mode": "Alternativa", "on": false, "url": "https://www.visitazores.com/en", "official": false}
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
    ]
   },
   {
    "date": "2027-09-25",
    "title": "In volo verso Faial",
    "base": "Horta",
    "plan": "Volo breve per Horta, il porto dei velisti. Nel pomeriggio i moli dipinti, la baia di Porto Pim e il giro del Monte da Guia.",
    "walk": "4–7 km",
    "km": 7.0,
    "cover": "AZ-4-2",
    "acts": [
     {"id": "AZ-4-2", "name": "Marina di Horta", "lat": 38.5349, "lng": -28.6259, "desc": "I moli dipinti dai velisti che attraversano l’Atlantico: porta fortuna lasciare un disegno.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/destinos/acores/73818", "official": false},
     {"id": "AZ-4-3", "name": "Monte da Guia", "lat": 38.52, "lng": -28.6262, "desc": "Anello panoramico sul promontorio vulcanico, con vista sul Pico dall’altra parte del canale.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/trails-azores/faial/entre-montes", "official": true},
     {"id": "AZ-4-4", "name": "Praia de Porto Pim", "lat": 38.5262, "lng": -28.6267, "desc": "Baia riparata di sabbia scura, a pochi minuti a piedi dal centro.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/destinos/acores/73818", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Ponta Delgada", "to": "Aeroporto PDL", "mode": "auto", "dep": "08:00", "arr": "08:10", "dur": "10 min", "km": 3.7, "cost": "0,5 € di benzina", "eur": 0.5, "status": "ufficiale", "note": "Riconsegna auto e check-in: essere al banco circa 90 min prima."},
     {"from": "Ponta Delgada (PDL)", "to": "Horta (HOR)", "mode": "volo", "dep": "10:15", "arr": "11:15", "dur": "55–60 min", "km": 277, "cost": "80–95 € a persona", "eur": 88, "per": "persona", "status": "da confermare", "note": "SATA Air Açores, in media 2 voli al giorno; partenze osservate fra 8:15 e 17:00 (orario 2026). Inclusi 8 kg a mano e 23 kg in stiva.", "url": "https://www.flightconnections.com/flights-from-pdl-to-hor"},
     {"from": "Aeroporto di Horta", "to": "Horta centro", "mode": "auto", "dep": "12:00", "arr": "12:15", "dur": "15 min", "km": 8.9, "cost": "1 € di benzina", "eur": 1.0, "status": "ufficiale", "note": "Ritiro auto in aeroporto: domani servono per Caldeira e Capelinhos."},
     {"from": "Horta Marina", "to": "Porto Pim", "mode": "piedi", "dep": "15:00", "arr": "15:20", "dur": "20 min", "km": 1.5, "cost": "gratis", "eur": 0, "per": "persona", "status": "stima", "note": "Da Porto Pim parte l’anello Entre Montes.", "url": "https://trails.visitazores.com/en/trails-azores/faial/entre-montes"}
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
    ]
   },
   {
    "date": "2027-09-26",
    "title": "I vulcani di Faial, poi il traghetto",
    "base": "Madalena",
    "plan": "La Caldeira al mattino e il deserto di cenere dei Capelinhos dopo pranzo. Alle 17:15 il traghetto per Pico; se gli orari cambiano, scegliete uno solo dei due vulcani.",
    "walk": "6–9 km",
    "km": 9.0,
    "cover": "AZ-5-1",
    "acts": [
     {"id": "AZ-5-0", "name": "Caldeira do Faial", "lat": 38.58036, "lng": -28.70636, "desc": "Il giro completo sul bordo del grande cratere, oltre i 1.000 metri. Con la nebbia non si vede nulla: in quel caso prima Capelinhos.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/trails-azores/faial/caldeira", "official": true},
     {"id": "AZ-5-1", "name": "Vulcano dei Capelinhos", "lat": 38.6023, "lng": -28.8325, "desc": "Il paesaggio di cenere nato dall’eruzione del 1957–58. L’esterno è libero.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/destinos/acores/73818", "official": false},
     {"id": "AZ-5-2", "name": "Centro dei Capelinhos", "lat": 38.5982, "lng": -28.8247, "desc": "Centro interpretativo sull’eruzione 1957–58, biglietto completo 10 €. Da aprile a ottobre aperto tutti i giorni 10–18, ultimo ingresso alle 17.", "price": 10, "mode": "Base", "on": true, "url": "https://byacores.com/en/museums-in-the-azores/", "official": false},
     {"id": "AZ-5-3", "name": "Piscine di Varadouro", "lat": 38.5595, "lng": -28.766, "desc": "Piscine naturali nella lava. Solo con mare calmo.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.visitportugal.com/en/destinos/acores/73818", "official": false}
    ],
    "stops": [
     {"name": "Traghetto a Horta", "lat": 38.5335, "lng": -28.6245}
    ],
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
    "title": "Pico lento: vigne, balenieri, oceano",
    "base": "Madalena",
    "plan": "Una giornata tranquilla intorno all’isola, oppure la seconda occasione per la vetta se ieri il tempo era brutto.",
    "walk": "5–12 km",
    "km": 12.0,
    "cover": "AZ-7-1",
    "acts": [
     {"id": "AZ-7-0", "name": "Vigneti di Criação Velha", "lat": 38.5091, "lng": -28.5335, "desc": "Le vigne UNESCO protette da muretti di lava nera, lungo un sentiero facile sul mare.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/trails-azores/pico/vinhas-da-cria%C3%A7%C3%A3o-velha", "official": true},
     {"id": "AZ-7-1", "name": "Moinho do Frade", "lat": 38.5108, "lng": -28.5313, "desc": "Il mulino rosso in mezzo alle vigne, lungo lo stesso sentiero.", "price": 0, "mode": "Base", "on": true, "url": "https://rotas.azores.gov.pt/en/itinerary/madalena-criacao-velha-3-opcoes/", "official": false},
     {"id": "AZ-7-2", "name": "Piscine naturali di Madalena", "lat": 38.536, "lng": -28.5267, "desc": "Bagno tra le rocce con vista su Faial, se il mare lo permette.", "price": 0, "mode": "Facoltativa", "on": false, "url": "https://www.visitportugal.com/en/content/azores-pico", "official": false},
     {"id": "AZ-7-3", "name": "Gruta das Torres", "lat": 38.4999, "lng": -28.5046, "desc": "Tunnel lavico con visita guidata, 10 €. Discese segnalate come sospese a novembre 2026: confermare per telefono (+351 924 403 921) prima di inserirla nel giro.", "price": 10, "mode": "Condizionata", "on": false, "url": "https://byacores.com/en/gruta-torres/", "official": false},
     {"id": "AZ-7-4", "name": "Lajes do Pico", "lat": 38.3987, "lng": -28.253, "desc": "Il paese dei balenieri, sotto il versante sud del Pico.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/content/azores-pico", "official": false},
     {"id": "AZ-7-5", "name": "Lagoa do Capitão", "lat": 38.4828, "lng": -28.3141, "desc": "Laghetto d’alta quota con il Pico che ci si specchia nelle giornate limpide.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/content/azores-pico", "official": false},
     {"id": "AZ-7-6", "name": "São Roque do Pico", "lat": 38.5254, "lng": -28.3179, "desc": "Porto e costa nord, ultima sosta prima di rientrare a Madalena.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitportugal.com/en/content/azores-pico", "official": false},
     {"id": "AZ-7-7", "name": "Gita a Velas, São Jorge", "lat": 38.6794, "lng": -28.2084, "desc": "Solo come gita di un’intera giornata, se il Pico è già salito. Traghetto Madalena–Velas 34,60 € A/R più taxi: totale stimato 50–70 €. Corse di fine settembre da verificare.", "price": 60, "mode": "Condizionata", "on": false, "url": "https://www.caisdopico.pt/2026/06/horarios-atlanticoline-verao-2026.html", "official": false, "wholeDay": true},
     {"id": "AZ-7-10", "name": "Museo dei balenieri", "lat": 38.3987, "lng": -28.2522, "desc": "Museo della tradizione baleniera a Lajes, circa 2–3 €. Aperto da martedì a domenica 10:00–17:30 fino al 30 settembre.", "price": 3, "mode": "Facoltativa", "on": false, "url": "https://rcb.cm-lajesdopico.pt/poi/en/09_museu_dos_baleeiros.html", "official": true}
    ],
    "stops": [],
    "legs": [
     {"from": "Madalena", "to": "Porto do Calhau (inizio sentiero)", "mode": "auto", "dep": "08:45", "arr": "09:00", "dur": "15 min", "km": 6.8, "cost": "0,5 € di benzina", "eur": 0.5, "status": "ufficiale", "note": "Lasciare prima un’auto a Areia Larga, punto di arrivo."},
     {"from": "Porto do Calhau", "to": "Areia Larga (vigneti di Criação Velha)", "mode": "piedi", "dep": "09:00", "arr": "11:15", "dur": "2h + soste", "km": 7, "cost": "gratis", "eur": 0, "per": "persona", "status": "ufficiale", "note": "Sentiero PR05PIC: durata ufficiale 2h, orari indicativi.", "url": "https://trails.visitazores.com/en/trails-azores/pico/vinhas-da-cria%C3%A7%C3%A3o-velha"},
     {"from": "Madalena", "to": "Gruta das Torres", "mode": "auto", "dep": "13:30", "arr": "13:45", "dur": "15 min", "km": 6.5, "cost": "0,5 € di benzina", "eur": 0.5, "status": "ufficiale", "note": "Solo se le visite sono attive e prenotate.", "url": "https://byacores.com/en/gruta-torres/"},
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
    ]
   },
   {
    "date": "2027-09-29",
    "title": "Ritorno a São Miguel",
    "base": "Ponta Delgada",
    "plan": "Volo al mattino, così resta margine se il vento fa saltare i collegamenti. Pomeriggio libero a Ponta Delgada.",
    "walk": "3–6 km",
    "km": 6.0,
    "cover": "AZ-8-1",
    "acts": [
     {"id": "AZ-8-1", "name": "Ultima serata a Ponta Delgada", "lat": 37.7402, "lng": -25.6686, "desc": "Passeggiata, regali da portare a casa e cena, senza orari stretti.", "price": 0, "mode": "Base", "on": true, "url": "https://trails.visitazores.com/en/islands/sao-miguel-0", "official": false}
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
    ]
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
   ["Tassa di soggiorno a São Miguel", "https://www.theportugalnews.com/pt/noticias/2024-12-03/nova-taxa-turistica-nos-acores/203960"]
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
    "title": "Primo giro ad Asakusa",
    "base": "Tokyo",
    "plan": "Check-in e una passeggiata leggera per smaltire il fuso, tra il tempio Sensō-ji e il fiume Sumida. A letto presto.",
    "walk": "3–6 km",
    "km": 6.0,
    "cover": "JP-1-0",
    "acts": [
     {"id": "JP-1-0", "name": "Sensō-ji e Asakusa", "lat": 35.7148, "lng": 139.7967, "desc": "Il tempio più antico di Tokyo, con la grande lanterna rossa e la via delle bancarelle.", "price": 0, "mode": "Base", "on": true, "url": "https://www.senso-ji.jp/english/", "official": true},
     {"id": "JP-1-1", "name": "Parco Sumida", "lat": 35.7117, "lng": 139.8037, "desc": "Passeggiata lungo il fiume, con lo Skytree dall’altra parte.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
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
    ]
   },
   {
    "date": "2027-06-07",
    "title": "Tokyo dal bosco ai neon",
    "base": "Tokyo",
    "plan": "Si comincia nel silenzio di Meiji Jingū e si finisce tra le luci di Shinjuku. Zone vicine, da girare a piedi con brevi tratti in metro.",
    "walk": "10–15 km",
    "km": 15.0,
    "cover": "JP-2-0",
    "acts": [
     {"id": "JP-2-0", "name": "Meiji Jingū", "lat": 35.6764, "lng": 139.6993, "desc": "Il santuario nel bosco, sotto torii di legno altissimi. Meglio al mattino.", "price": 0, "mode": "Base", "on": true, "url": "https://www.meijijingu.or.jp/en/", "official": true},
     {"id": "JP-2-1", "name": "Harajuku e Takeshita-dōri", "lat": 35.6715, "lng": 139.703, "desc": "Moda di strada, crêpe e vicoli affollati.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-2-2", "name": "Incrocio di Shibuya", "lat": 35.6595, "lng": 139.7005, "desc": "L’attraversamento più famoso del mondo e la statua di Hachikō.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-2-3", "name": "Shibuya Sky", "lat": 35.6585, "lng": 139.7022, "desc": "Terrazza all’aperto sopra l’incrocio. Il tramonto va prenotato con settimane di anticipo.", "price": 19.59, "mode": "Facoltativa", "on": false, "url": "https://www.gotokyo.org/en/spot/1749/index.html", "official": true},
     {"id": "JP-2-4", "name": "Shinjuku e Omoide Yokochō", "lat": 35.693, "lng": 139.7007, "desc": "Neon, grattacieli e il vicolo delle griglie per la cena.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Hotel", "to": "Meiji Jingū / Harajuku", "mode": "metro", "line": "Toei + Tokyo Metro", "dep": "08:30", "arr": "09:15", "dur": "45 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "stima"},
     {"from": "Harajuku", "to": "Shibuya", "mode": "piedi", "dep": "12:00", "arr": "12:25", "dur": "25 min", "cost": "gratis", "eur": 0.0, "per": "persona", "status": "stima", "note": "In alternativa una fermata di metro."},
     {"from": "Shibuya", "to": "Shinjuku", "mode": "metro", "line": "Tokyo Metro", "dep": "17:30", "arr": "17:45", "dur": "15 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "stima"},
     {"from": "Shinjuku", "to": "Hotel", "mode": "metro", "line": "Toei + Tokyo Metro", "dep": "21:30", "arr": "22:10", "dur": "40 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "stima"}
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
    ]
   },
   {
    "date": "2027-06-08",
    "title": "Mercati, parchi e Akihabara",
    "base": "Tokyo",
    "plan": "Una giornata di quartieri. Se le previsioni sono ottime, potete scambiarla con il Monte Takao o con il lago davanti al Fuji.",
    "walk": "8–14 km",
    "km": 14.0,
    "cover": "JP-3-2",
    "acts": [
     {"id": "JP-3-0", "name": "Mercato di Tsukiji", "lat": 35.6655, "lng": 139.7707, "desc": "Il mercato esterno per una colazione di pesce, omelette dolci e tè. Meglio prima delle dieci.", "price": 0, "mode": "Base", "on": true, "url": "https://www.tsukiji.or.jp/english/", "official": true},
     {"id": "JP-3-1", "name": "Parco di Ueno e Ameyoko", "lat": 35.7146, "lng": 139.773, "desc": "Laghetto dei loti, templi e il mercato sotto la ferrovia.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-3-2", "name": "Akihabara", "lat": 35.6984, "lng": 139.7731, "desc": "Elettronica, manga e sale giochi su più piani.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-3-3", "name": "teamLab Planets", "lat": 35.6492, "lng": 139.7896, "desc": "Mostra immersiva in cui si cammina scalzi nell’acqua. Da prenotare.", "price": 20.74, "mode": "Facoltativa", "on": false, "url": "https://www.teamlab.art/en/e/planets/", "official": true},
     {"id": "JP-3-4", "name": "Monte Takao", "lat": 35.6251, "lng": 139.2436, "desc": "Montagna boscosa a un’ora da Tokyo, con un tempio a mezza costa. Il prezzo è il treno andata e ritorno; la funivia è a parte.", "price": 10, "mode": "Alternativa", "on": false, "url": "https://www.takaotozan.co.jp/", "official": true, "wholeDay": true},
     {"id": "JP-3-5", "name": "Lago Kawaguchi e Monte Fuji", "lat": 35.517, "lng": 138.752, "desc": "Il Fuji visto dal lago. In giugno è spesso coperto: decidete la sera prima guardando le previsioni. Il prezzo è il trasporto.", "price": 25.35, "mode": "Alternativa", "on": false, "url": "https://hiddenjapan-gems.com/shinjuku-kawaguchiko-bus/", "official": false, "wholeDay": true},
     {"id": "JP-3-6", "name": "Museo nazionale di Tokyo", "lat": 35.7188, "lng": 139.7761, "desc": "Armature, stampe e scultura buddhista nel parco di Ueno. Servono due o tre ore.", "price": 5.76, "mode": "Facoltativa", "on": false, "url": "https://www.tnm.jp/modules/r_free_page/index.php?id=113&lang=en", "official": true}
    ],
    "stops": [],
    "legs": [
     {"from": "Hotel", "to": "Tsukiji", "mode": "metro", "line": "Toei / Tokyo Metro", "dep": "08:00", "arr": "08:35", "dur": "35 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "stima"},
     {"from": "Tsukiji", "to": "Ueno", "mode": "metro", "line": "Tokyo Metro", "dep": "11:00", "arr": "11:25", "dur": "25 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "stima"},
     {"from": "Ueno", "to": "Akihabara", "mode": "piedi", "dep": "15:30", "arr": "15:55", "dur": "25 min", "cost": "gratis", "eur": 0.0, "per": "persona", "status": "stima", "note": "Passando per Ameyoko."},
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
    ]
   },
   {
    "date": "2027-06-09",
    "title": "Nikkō, i santuari nella foresta",
    "base": "Nikkō",
    "plan": "In treno da Asakusa verso i mausolei dei Tokugawa. Si dorme qui, così la sera il paese resta quasi vuoto.",
    "walk": "5–9 km",
    "km": 9.0,
    "cover": "JP-4-1",
    "acts": [
     {"id": "JP-4-0", "name": "Ponte Shinkyō", "lat": 36.7539, "lng": 139.6042, "desc": "Il ponte laccato di rosso all’ingresso dei santuari. Si vede bene anche senza biglietto.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitnikko.jp/en/", "official": false},
     {"id": "JP-4-1", "name": "Nikkō Tōshō-gū", "lat": 36.7578, "lng": 139.5995, "desc": "Il mausoleo dei Tokugawa: oro, draghi e le tre scimmie, tra cedri secolari.", "price": 9.22, "mode": "Base", "on": true, "url": "https://www.visitnikko.jp/en/spots/nikko-toshogu-shrine/", "official": true},
     {"id": "JP-4-2", "name": "Rinnō-ji", "lat": 36.756, "lng": 139.6016, "desc": "Il tempio dei tre Buddha dorati, accanto al Tōshō-gū.", "price": 5.19, "mode": "Facoltativa", "on": false, "url": "https://www.tochinavi.net/spot/home/?id=9886", "official": false},
     {"id": "JP-4-3", "name": "Gola di Kanmangafuchi", "lat": 36.7479, "lng": 139.5876, "desc": "Sentiero tranquillo lungo il torrente, davanti a una fila di statue Jizō coperte di muschio.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitnikko.jp/en/", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Asakusabashi", "to": "Asakusa", "mode": "metro", "line": "Toei Asakusa Line", "dep": "07:18", "arr": "07:21", "dur": "3 min", "cost": "incluso nel Tokyo Subway Ticket 72h", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "180 ¥ senza pass.", "url": "https://ekitan.com/transit/fare/sf-1492/st-1491?dt=20270113&tm=0715"},
     {"from": "Asakusa / Nikkō", "to": "Area UNESCO di Nikkō", "mode": "treno", "dur": "2 giorni", "cost": "3.000 ¥ (17,28 €)", "eur": 17.28, "per": "persona", "status": "ufficiale", "note": "Andata e ritorno base Asakusa–Nikkō più bus dell'area UNESCO. Il treno espresso si paga a parte.", "url": "https://www.tobu.co.jp/en/ticket/nikko/city.html", "pass": "Nikko Pass, area dei santuari"},
     {"from": "Asakusa", "to": "Tobu-Nikkō", "mode": "treno", "line": "Tobu, Spacia X 1", "dep": "07:50", "arr": "09:39", "dur": "1h49", "cost": "1.740 ¥ (10,02 €)", "eur": 10.02, "per": "persona", "status": "ufficiale", "note": "Supplemento espresso in posto standard: tariffa di bassa stagione, che comprende il 9/6/2027. La tariffa base è nel Nikko Pass. Orario 2026.", "url": "https://www.tobu.co.jp/spaciax/guide/"},
     {"from": "Tobu-Nikkō", "to": "Omotesandō (Tōshō-gū)", "mode": "bus", "line": "World Heritage Tour Bus", "dep": "10:00", "arr": "10:13", "dur": "13 min", "cost": "incluso nel Nikko Pass", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "Durata ufficiale.", "url": "https://www.visitnikko.jp/en/spots/nikko-toshogu-shrine/"}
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
    ]
   },
   {
    "date": "2027-06-10",
    "title": "Da Nikkō a Kyoto",
    "base": "Kyoto",
    "plan": "Giornata di viaggio: treno per Tokyo e poi Shinkansen. Il lago Chūzenji ci sta solo partendo all’alba.",
    "walk": "2–6 km",
    "km": 6.0,
    "cover": "JP-5-0",
    "acts": [
     {"id": "JP-5-0", "name": "Lago Chūzenji e cascata Kegon", "lat": 36.7389, "lng": 139.4995, "desc": "Lago di montagna e una cascata di quasi cento metri. Serve il bus e porta via la mattina.", "price": 0, "mode": "Condizionata", "on": false, "url": "https://www.visitnikko.jp/en/", "official": false},
     {"id": "JP-5-1", "name": "Senjōgahara", "lat": 36.7784, "lng": 139.4437, "desc": "Passerelle tra le paludi d’alta quota, circa due ore a piedi. Solo partendo prestissimo.", "price": 0.0, "mode": "Condizionata", "on": false, "url": "https://www.visitnikko.jp/en/spots/senjogahara-plateau/", "official": true}
    ],
    "stops": [
     {"name": "Kyoto Station", "lat": 34.9858, "lng": 135.7588}
    ],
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
    ]
   },
   {
    "date": "2027-06-11",
    "title": "Kyoto antica a piedi",
    "base": "Kyoto",
    "plan": "Da Kiyomizu-dera a Gion fino al mercato Nishiki: quattro chilometri in discesa, pieni di soste.",
    "walk": "8–12 km",
    "km": 12.0,
    "cover": "JP-6-1",
    "acts": [
     {"id": "JP-6-0", "name": "Kiyomizu-dera", "lat": 34.994768, "lng": 135.784852, "desc": "Il tempio con la grande terrazza di legno sulla città. Apre alle sei: prima arrivate, meglio è.", "price": 2.88, "mode": "Base", "on": true, "url": "https://www.kiyomizudera.or.jp/access.php", "official": true},
     {"id": "JP-6-1", "name": "Sannenzaka e Ninenzaka", "lat": 34.99659, "lng": 135.78136, "desc": "Le due vie di pietra con le case di legno e la pagoda Yasaka sullo sfondo.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false},
     {"id": "JP-6-2", "name": "Santuario Yasaka", "lat": 35.003645, "lng": 135.778552, "desc": "Lanterne e padiglioni all’ingresso di Gion, sempre aperto.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false},
     {"id": "JP-6-3", "name": "Gion Shirakawa", "lat": 35.007631, "lng": 135.778571, "desc": "Il canale con i salici e le case da tè. È una zona abitata: niente foto nei vicoli privati.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/gion-and-higashiyama/", "official": false},
     {"id": "JP-6-4", "name": "Mercato Nishiki", "lat": 35.005012, "lng": 135.764792, "desc": "Quattrocento metri di banchi coperti: sottaceti, tofu, spiedini di polpo.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false},
     {"id": "JP-6-5", "name": "Kōdai-ji", "lat": 35.0011, "lng": 135.7812, "desc": "Tempio con giardino di sabbia e un piccolo bosco di bambù.", "price": 4.61, "mode": "Facoltativa", "on": false, "url": "https://www.kodaiji.com/e_fee.html", "official": false},
     {"id": "JP-6-6", "name": "Sentiero del Filosofo e Ginkaku-ji", "lat": 35.027, "lng": 135.7981, "desc": "Passeggiata lungo il canale fino al Padiglione d’argento. Prende il posto di una parte di Higashiyama.", "price": 5.76, "mode": "Alternativa", "on": false, "url": "https://matcha-jp.com/jp/26616", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Kyoto Station", "to": "Kiyomizu-dera", "mode": "bus", "line": "Bus urbano", "dep": "07:45", "arr": "08:05", "dur": "20 min", "cost": "230 ¥ (1,33 €)", "eur": 1.33, "per": "persona", "status": "da confermare", "note": "Tariffa 2026. Il Comune ha approvato 360 ¥ per i non residenti dal 2027, data non ancora fissata.", "url": "https://www.city.kyoto.lg.jp/kotsu/page/0000240682.html?furigana=on"},
     {"from": "Nishiki / Shijō", "to": "Kyoto Station", "mode": "metro", "line": "Karasuma Line", "dep": "18:00", "arr": "18:05", "dur": "5 min", "cost": "220 ¥ (1,27 €)", "eur": 1.27, "per": "persona", "status": "stima", "note": "Tariffa minima della metro."}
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
    ]
   },
   {
    "date": "2027-06-12",
    "title": "I torii rossi e i cervi di Nara",
    "base": "Kyoto",
    "plan": "Fushimi Inari all’alba, prima della folla, poi il treno per Nara. È la giornata in cui si cammina di più.",
    "walk": "12–17 km",
    "km": 17.0,
    "cover": "JP-7-0",
    "acts": [
     {"id": "JP-7-0", "name": "Fushimi Inari", "lat": 34.9671, "lng": 135.7727, "desc": "Migliaia di torii rossi che salgono sulla montagna. All’alba sono quasi vuoti.", "price": 0, "mode": "Base", "on": true, "url": "https://inari.jp/en/", "official": true},
     {"id": "JP-7-1", "name": "Parco di Nara", "lat": 34.685, "lng": 135.843, "desc": "I cervi liberi tra i templi: si inchinano per avere un biscotto.", "price": 0, "mode": "Base", "on": true, "url": "https://www.visitnara.jp/", "official": true},
     {"id": "JP-7-2", "name": "Tōdai-ji", "lat": 34.6891, "lng": 135.8398, "desc": "Il Buddha di bronzo alto quindici metri, dentro una delle più grandi sale di legno al mondo.", "price": 4.61, "mode": "Base", "on": true, "url": "https://www.todaiji.or.jp/en/information/haikan/", "official": true},
     {"id": "JP-7-3", "name": "Kasuga Taisha", "lat": 34.6813, "lng": 135.8484, "desc": "Il santuario delle tremila lanterne, nel bosco. L’area interna si paga a parte.", "price": 0, "mode": "Base", "on": true, "url": "https://www.kasugataisha.or.jp/en", "official": true},
     {"id": "JP-7-4", "name": "Uji e il Byōdō-in", "lat": 34.8894, "lng": 135.8077, "desc": "Il padiglione della moneta da 10 yen e la città del tè verde. Al posto di una parte di Nara.", "price": 4.03, "mode": "Alternativa", "on": false, "url": "https://www.byodoin.or.jp/en/guide/", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Kyoto", "to": "Inari", "mode": "treno", "line": "JR Nara Line", "dep": "06:07", "arr": "06:13", "dur": "6 min", "cost": "150 ¥ (0,86 €)", "eur": 0.86, "per": "persona", "status": "ufficiale", "note": "Orario di dicembre 2026, da ricontrollare per un sabato di giugno.", "url": "https://timetable.jr-odekake.net/line-timetable/2300"},
     {"from": "Inari", "to": "Nara", "mode": "treno", "line": "JR Miyakoji Rapid, diretto", "dep": "09:39", "arr": "10:21", "dur": "42 min", "cost": "680 ¥ (3,92 €)", "eur": 3.92, "per": "persona", "status": "ufficiale", "note": "Orario di dicembre 2026, da ricontrollare per un sabato di giugno.", "url": "https://timetable.jr-odekake.net/line-timetable/2300"},
     {"from": "JR Nara", "to": "Tōdai-ji", "mode": "bus", "line": "Bus urbano Nara Kotsu", "dep": "10:30", "arr": "10:45", "dur": "15 min", "cost": "250 ¥ (1,44 €)", "eur": 1.44, "per": "persona", "status": "stima", "note": "Oppure circa 30 minuti a piedi."},
     {"from": "Kasuga Taisha", "to": "JR Nara", "mode": "bus", "line": "Bus urbano Nara Kotsu", "dep": "16:30", "arr": "16:50", "dur": "20 min", "cost": "250 ¥ (1,44 €)", "eur": 1.44, "per": "persona", "status": "stima", "note": "Oppure circa 40 minuti a piedi."},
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
    ]
   },
   {
    "date": "2027-06-13",
    "title": "Arashiyama e il Padiglione d’oro",
    "base": "Kyoto",
    "plan": "Il bambù va visto presto, soprattutto di domenica. Nel pomeriggio autobus verso Kinkaku-ji.",
    "walk": "9–14 km",
    "km": 14.0,
    "cover": "JP-8-0",
    "acts": [
     {"id": "JP-8-0", "name": "Bosco di bambù di Arashiyama", "lat": 35.0172, "lng": 135.6714, "desc": "Il sentiero più fotografato di Kyoto. È domenica: andateci prima delle otto.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false},
     {"id": "JP-8-1", "name": "Tenryū-ji", "lat": 35.0158, "lng": 135.6733, "desc": "Giardino zen del Trecento affacciato sulle colline.", "price": 2.88, "mode": "Base", "on": true, "url": "https://www.tenryuji.com/en/visit/", "official": true},
     {"id": "JP-8-2", "name": "Ponte Togetsukyō", "lat": 35.0127, "lng": 135.6776, "desc": "Il lungo ponte sul fiume Katsura, con i monti alle spalle.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false},
     {"id": "JP-8-3", "name": "Kinkaku-ji", "lat": 35.0394, "lng": 135.7292, "desc": "Il Padiglione d’oro che si specchia nello stagno.", "price": 2.88, "mode": "Base", "on": true, "url": "https://watabi.org/articles/kinkakuji-guide", "official": true},
     {"id": "JP-8-4", "name": "Parco delle scimmie", "lat": 35.0095, "lng": 135.6771, "desc": "Venti minuti di salita, poi macachi liberi e vista su tutta Kyoto.", "price": 4.61, "mode": "Facoltativa", "on": false, "url": "https://summer.walkerplus.com/odekake/detail/ar0726s12155/data.html", "official": false},
     {"id": "JP-8-5", "name": "Ōtagi Nenbutsu-ji", "lat": 35.031, "lng": 135.6617, "desc": "Milleduecento statue sorridenti scolpite dai fedeli, fuori dai giri affollati.", "price": 5.76, "mode": "Facoltativa", "on": false, "url": "https://www.otagiji.com/visit-en", "official": false},
     {"id": "JP-8-6", "name": "Ryōan-ji", "lat": 35.0345, "lng": 135.7183, "desc": "Il giardino di pietre più famoso del Giappone, vicino a Kinkaku-ji.", "price": 3.46, "mode": "Facoltativa", "on": false, "url": "https://koyo.walkerplus.com/detail/ar0726e154659/data.html", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Kyoto", "to": "Saga-Arashiyama", "mode": "treno", "line": "JR Sagano Line", "dep": "07:34", "arr": "07:51", "dur": "17 min", "cost": "240 ¥ (1,38 €)", "eur": 1.38, "per": "persona", "status": "ufficiale", "note": "Orario di domenica, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5198/st-5320"},
     {"from": "Arashiyama", "to": "Kitano-Hakubaichō", "mode": "treno", "line": "Tram Randen, un cambio", "dep": "13:03", "arr": "13:28", "dur": "25 min", "cost": "250 ¥ (1,44 €)", "eur": 1.44, "per": "persona", "status": "ufficiale", "note": "Orario di domenica, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-4848/st-5171?dt=20270110&tm=1300"},
     {"from": "Kitano-Hakubaichō", "to": "Kinkaku-ji", "mode": "bus", "line": "Bus urbano", "dep": "13:35", "arr": "13:45", "dur": "10 min", "cost": "230 ¥ (1,33 €)", "eur": 1.33, "per": "persona", "status": "da confermare", "note": "Tariffa 2026. Il Comune ha approvato 360 ¥ per i non residenti dal 2027, data non ancora fissata. A piedi circa 20 minuti.", "url": "https://www.city.kyoto.lg.jp/kotsu/page/0000240682.html?furigana=on"},
     {"from": "Kinkaku-ji", "to": "Kyoto Station", "mode": "bus", "line": "Bus urbano", "dep": "16:30", "arr": "17:15", "dur": "45 min", "cost": "230 ¥ (1,33 €)", "eur": 1.33, "per": "persona", "status": "da confermare", "note": "Tariffa 2026. Il Comune ha approvato 360 ¥ per i non residenti dal 2027, data non ancora fissata.", "url": "https://www.city.kyoto.lg.jp/kotsu/page/0000240682.html?furigana=on"}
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
    ]
   },
   {
    "date": "2027-06-14",
    "title": "Il sentiero di Kurama",
    "base": "Kyoto",
    "plan": "Un trenino nel verde, un tempio di montagna e una camminata nel bosco fino a Kibune.",
    "walk": "6–10 km",
    "km": 10.0,
    "cover": "JP-9-1",
    "acts": [
     {"id": "JP-9-0", "name": "Kurama-dera", "lat": 35.1181, "lng": 135.7709, "desc": "Tempio di montagna da cui parte il sentiero nel bosco verso Kibune.", "price": 2.88, "mode": "Base", "on": true, "url": "https://www.kuramadera.or.jp/access.html", "official": false},
     {"id": "JP-9-1", "name": "Santuario di Kifune", "lat": 35.1219, "lng": 135.7631, "desc": "La scalinata con le lanterne rosse, nel villaggio lungo il torrente.", "price": 0, "mode": "Base", "on": true, "url": "https://www.japan.travel/en/destinations/kansai/kyoto/", "official": false},
     {"id": "JP-9-2", "name": "Kurama Onsen", "lat": 35.1219, "lng": 135.7767, "desc": "Bagno all’aperto tra i boschi, dopo la camminata. Le fonti non concordano se sia aperto: telefonate prima di andarci.", "price": 8.64, "mode": "Condizionata", "on": false, "url": "https://www.japan-guide.com/e/e3933.html", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Kyoto", "to": "Demachiyanagi", "mode": "treno", "line": "JR Nara Line + Keihan, cambio a Tōfukuji", "dep": "08:02", "arr": "08:24", "dur": "22 min", "cost": "450 ¥ (2,59 €)", "eur": 2.59, "per": "persona", "status": "ufficiale", "note": "Orario di lunedì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5198/st-5646"},
     {"from": "Demachiyanagi", "to": "Kurama", "mode": "treno", "line": "Eizan Railway", "dep": "08:45", "arr": "09:16", "dur": "31 min", "cost": "470 ¥ (2,71 €)", "eur": 2.71, "per": "persona", "status": "ufficiale", "note": "Orario di lunedì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5646/st-5241?dt=20270118&tm=0830"},
     {"from": "Kifune Shrine", "to": "Kibuneguchi", "mode": "piedi", "dep": "12:50", "arr": "13:30", "dur": "40 min", "cost": "gratis", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "Durata indicata dal tempio Kurama-dera; c'è anche un bus.", "url": "https://www.kuramadera.or.jp/access.html"},
     {"from": "Kibuneguchi", "to": "Demachiyanagi", "mode": "treno", "line": "Eizan Railway", "dep": "13:36", "arr": "14:05", "dur": "29 min", "cost": "470 ¥ (2,71 €)", "eur": 2.71, "per": "persona", "status": "ufficiale", "note": "Orario di lunedì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5189/st-5646"},
     {"from": "Demachiyanagi", "to": "Kyoto", "mode": "treno", "line": "Keihan + JR, cambio a Tōfukuji", "dep": "15:02", "arr": "15:25", "dur": "23 min", "cost": "450 ¥ (2,59 €)", "eur": 2.59, "per": "persona", "status": "ufficiale", "note": "Con una pausa sul fiume Kamo; treni frequenti.", "url": "https://ekitan.com/transit/fare/sf-5646/st-5198?dt=20270118&tm=1500"}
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
    ]
   },
   {
    "date": "2027-06-15",
    "title": "Una notte nel monastero",
    "base": "Kōyasan",
    "plan": "Treno e funicolare fino al monte Kōya. Cena vegetariana al tempio, poi il cimitero di Okunoin alla luce delle lanterne.",
    "walk": "5–10 km",
    "km": 10.0,
    "cover": "JP-10-0",
    "acts": [
     {"id": "JP-10-0", "name": "Danjō Garan", "lat": 34.2134, "lng": 135.5769, "desc": "Il cuore del monte sacro, con la grande pagoda vermiglia. L’esterno è libero.", "price": 0, "mode": "Base", "on": true, "url": "https://visitwakayama.jp/en/", "official": false},
     {"id": "JP-10-1", "name": "Kongōbu-ji", "lat": 34.2138, "lng": 135.5849, "desc": "Il tempio principale, con porte dipinte e un vasto giardino di pietre.", "price": 5.76, "mode": "Base", "on": true, "url": "https://www.gltjp.com/en/directory/item/11858/", "official": false},
     {"id": "JP-10-2", "name": "Okunoin", "lat": 34.221, "lng": 135.6041, "desc": "Due chilometri tra cedri giganti e duecentomila tombe, fino al mausoleo di Kōbō Daishi. Tornateci dopo cena, con le lanterne accese.", "price": 0, "mode": "Base", "on": true, "url": "https://visitwakayama.jp/en/", "official": false},
     {"id": "JP-10-4", "name": "Pellegrinaggio Chōishi-michi", "lat": 34.2882, "lng": 135.5634, "desc": "L’antico sentiero di oltre venti chilometri fino al monte. Occupa tutta la giornata e bisogna arrivare al tempio prima di cena.", "price": 0.0, "mode": "Condizionata", "on": false, "url": "https://visitwakayama.jp/en/itineraries/detail_49.html", "official": false, "wholeDay": true}
    ],
    "stops": [
     {"name": "Tempio Jōkiin", "lat": 34.2128, "lng": 135.5832}
    ],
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
    ]
   },
   {
    "date": "2027-06-16",
    "title": "Dal silenzio a Osaka",
    "base": "Osaka",
    "plan": "Preghiera del mattino con i monaci, poi si scende in città per il castello, i mercati e la sera a Dōtonbori.",
    "walk": "7–12 km",
    "km": 12.0,
    "cover": "JP-11-3",
    "acts": [
     {"id": "JP-11-0", "name": "Parco del castello di Osaka", "lat": 34.6873, "lng": 135.5262, "desc": "Fossati, mura gigantesche e la torre bianca e verde. Il parco è libero.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/", "official": false},
     {"id": "JP-11-1", "name": "Dentro il castello", "lat": 34.6874, "lng": 135.5259, "desc": "Museo su otto piani e terrazza panoramica.", "price": 6.91, "mode": "Facoltativa", "on": false, "url": "https://www.japan-guide.com/blog/schauwecker/250401.html", "official": false},
     {"id": "JP-11-2", "name": "Mercato Kuromon", "lat": 34.665, "lng": 135.5064, "desc": "Pesce, wagyu e frutta da mangiare sul posto.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/", "official": false},
     {"id": "JP-11-3", "name": "Dōtonbori", "lat": 34.6687, "lng": 135.5013, "desc": "Il canale, le insegne giganti e la corsa al takoyaki migliore. Rende di più col buio.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/", "official": false},
     {"id": "JP-11-4", "name": "Shinsekai", "lat": 34.6525, "lng": 135.5065, "desc": "Il quartiere popolare sotto la torre Tsūtenkaku, patria degli spiedini fritti.", "price": 0, "mode": "Base", "on": true, "url": "https://osaka-info.jp/en/", "official": false},
     {"id": "JP-11-5", "name": "Umeda Sky Building", "lat": 34.7053, "lng": 135.4897, "desc": "Osservatorio all’aperto tra due grattacieli, bello di sera. Al posto di Shinsekai.", "price": 11.52, "mode": "Facoltativa", "on": false, "url": "https://www.skybldg.co.jp/en/", "official": true}
    ],
    "stops": [],
    "legs": [
     {"from": "Kōyasan", "to": "Namba", "mode": "treno", "line": "Funicolare + Nankai Koya Line, cambio a Hashimoto", "dep": "09:34", "arr": "11:26", "dur": "1h52", "cost": "incluso nel Koyasan World Heritage Ticket", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "Orario di mercoledì, da ricontrollare per giugno. Prima serve il bus per la stazione.", "url": "https://ekitan.com/transit/fare/sf-9643/st-5728"},
     {"from": "Osaka", "to": "Osaka", "mode": "metro", "dur": "1 giorno", "cost": "820 ¥ (4,72 €)", "eur": 4.72, "per": "persona", "status": "da confermare", "note": "Prezzo feriale 2026 da guide di viaggio, non dal sito della metro.", "url": "https://www.japan-travel-kit.com/guides/transport/osaka-metro-pass", "pass": "Enjoy Eco Card, metro di Osaka"},
     {"from": "Namba", "to": "Sakuragawa (hotel)", "mode": "metro", "line": "Osaka Metro", "dep": "11:35", "arr": "11:43", "dur": "8 min", "cost": "incluso nella Enjoy Eco Card", "eur": 0.0, "per": "persona", "status": "ufficiale", "note": "190 ¥ senza carta giornaliera.", "url": "https://ekitan.com/transit/fare/sf-5728/st-5324"},
     {"from": "Sakuragawa", "to": "Osaka Castle", "mode": "metro", "line": "Osaka Metro", "dep": "13:30", "arr": "14:00", "dur": "30 min", "cost": "incluso nella Enjoy Eco Card", "eur": 0.0, "per": "persona", "status": "stima"}
    ],
    "treks": [],
    "food": [
     {"type": "street food", "name": "Takoyaki Wanaka Sennichimae (わなか)", "place": "Namba, accanto al mercato Kuromon", "meal": "pranzo", "what": "Takoyaki croccanti fuori e cremosi dentro, facili da dividere", "price": "8 pezzi 650 ¥ (3,75 €), prezzo 2023", "closed": "", "url": "https://www.timeout.jp/osaka/ja/%E3%83%AC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%B3/tako-yaki-douraku-wanaka", "sure": false, "lat": 34.66522, "lng": 135.50334},
     {"type": "ristorante", "name": "Fukutarō (福太郎 本店)", "place": "Namba, Sennichimae", "meal": "cena", "what": "Okonomiyaki e negiyaki alla piastra; mercoledì apre alle 17:00", "price": "negiyaki con manzo 1.440 ¥ (8 €)", "closed": "", "url": "https://aumo.jp/articles/123548", "sure": false, "lat": 34.66552, "lng": 135.50458},
     {"type": "supermercato", "name": "Appro Sakuragawa (食品館アプロ 桜川店)", "place": "Osaka, circa 300 m dall'alloggio", "meal": "spesa", "what": "Supermercato di quartiere accanto alla stazione Sakuragawa, 9:30–22:00", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E9%A3%9F%E5%93%81%E9%A4%A8%E3%82%A2%E3%83%97%E3%83%AD/16294", "sure": false, "lat": 34.66798, "lng": 135.48763}
    ],
    "rain": [
     {"title": "Museo della casa e della vita di Osaka", "desc": "Quartiere dell'epoca Edo ricostruito al chiuso, a Tenjinbashi. Sostituisce il parco del castello; riapertura annunciata il 6 gennaio 2027 dopo i lavori.", "price": "600 ¥ (3,46 €)", "closed": "chiuso martedì", "url": "https://www.museum.or.jp/museum/11495", "lat": 34.71047, "lng": 135.51143}
    ]
   },
   {
    "date": "2027-06-17",
    "title": "Universal Studios",
    "base": "Osaka",
    "plan": "Tutto il giorno al parco. Arrivate prima dell’apertura: Super Nintendo World si riempie subito.",
    "walk": "8–14 km",
    "km": 14.0,
    "cover": "JP-12-0",
    "acts": [
     {"id": "JP-12-0", "name": "Universal Studios Japan", "lat": 34.6655, "lng": 135.4324, "desc": "Con Super Nintendo World: scaricate l’app e prenotate l’orario d’ingresso all’area appena entrati.", "price": 65, "mode": "Base", "on": true, "url": "https://wdwnt.com/2026/06/studio-pass-pricing-updated-at-universal-studios-japan-making-early-purchases-more-affordable/", "official": true},
     {"id": "JP-12-1", "name": "Express Pass", "lat": 34.666, "lng": 135.433, "desc": "Salta le code di alcune attrazioni. Si aggiunge al biglietto d’ingresso, non lo sostituisce.", "price": 56.46, "mode": "Facoltativa", "on": false, "url": "https://tdrexplorer.com/universal-studios-japan-tickets/", "official": true}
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
    ]
   },
   {
    "date": "2027-06-18",
    "title": "Ultima sera a Tokyo",
    "base": "Tokyo",
    "plan": "Shinkansen al mattino, poi Marunouchi, gli ultimi regali e una cena tutti insieme.",
    "walk": "4–8 km",
    "km": 8.0,
    "cover": "JP-13-1",
    "acts": [
     {"id": "JP-13-1", "name": "Stazione di Tokyo e Marunouchi", "lat": 35.6813, "lng": 139.7671, "desc": "La facciata in mattoni del 1914, poi librerie e grandi magazzini per gli ultimi acquisti.", "price": 0, "mode": "Base", "on": true, "url": "https://www.gotokyo.org/en/story/walks-and-tours/tokyo-itinerary/index.html", "official": false},
     {"id": "JP-13-2", "name": "Ponte Nijūbashi", "lat": 35.6797, "lng": 139.754, "desc": "I ponti e i fossati del Palazzo imperiale, sempre visibili dalla piazza. I giardini orientali invece il venerdì sono chiusi.", "price": 0, "mode": "Base", "on": true, "url": "https://fng.or.jp/koukyo/en/", "official": false}
    ],
    "stops": [],
    "legs": [
     {"from": "Sakuragawa", "to": "Shin-Osaka", "mode": "metro", "line": "Osaka Metro, cambio a Namba", "dep": "09:01", "arr": "09:22", "dur": "21 min", "cost": "290 ¥ (1,67 €)", "eur": 1.67, "per": "persona", "status": "ufficiale", "note": "Orario di venerdì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-5324/st-5429"},
     {"from": "Shin-Osaka", "to": "Stazione di Tokyo", "mode": "shinkansen", "line": "Tokaido Shinkansen Nozomi, posto riservato", "dep": "10:00", "arr": "12:30", "dur": "2h30", "cost": "14.520 ¥ (83,66 €)", "eur": 83.66, "per": "persona", "status": "ufficiale", "note": "Tariffa smartEX, confermata per acquisti fino al 30/6/2027. Ora indicativa, treni molto frequenti.", "url": "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf"},
     {"from": "Stazione di Tokyo", "to": "Asakusabashi", "mode": "treno", "line": "JR, cambio ad Akihabara", "dep": "12:47", "arr": "12:57", "dur": "10 min", "cost": "200 ¥ (1,15 €)", "eur": 1.15, "per": "persona", "status": "ufficiale", "note": "Orario di venerdì, da ricontrollare per giugno.", "url": "https://ekitan.com/transit/fare/sf-2590/st-1492"}
    ],
    "treks": [],
    "food": [
     {"type": "ristorante", "name": "Tokyo Ramen Street (東京ラーメンストリート)", "place": "Tokyo Station, lato Yaesu, piano B1", "meal": "pranzo", "what": "Dieci ramen diversi appena scesi dallo Shinkansen, fuori dai tornelli", "price": "es. ramen al miso 1.440 ¥ (8 €)", "closed": "", "url": "https://www.gltjp.com/ja/directory/item/14314/", "sure": false, "lat": 35.68038, "lng": 139.76788},
     {"type": "ristorante", "name": "Hana no Mai Ryōgoku (花の舞 江戸東京博物館前店)", "place": "Ryōgoku, vicino alla stazione e all'hotel", "meal": "cena", "what": "Izakaya con ring di sumo in sala e chanko: ultima cena insieme", "price": "spesa media 3.000 ¥ (17 €)", "closed": "", "url": "https://r.gnavi.co.jp/g863263/", "sure": false, "lat": 35.69578, "lng": 139.79797},
     {"type": "supermercato", "name": "Maruetsu Ryōgoku Kamezawa (マルエツ 両国亀沢店)", "place": "Ryōgoku, circa 600 m dall'hotel", "meal": "spesa", "what": "Ultimi snack da portare a casa, aperto 9:00–22:00", "price": "", "closed": "", "url": "https://tokubai.co.jp/%E3%83%9E%E3%83%AB%E3%82%A8%E3%83%84/6988", "sure": false, "lat": 35.69619, "lng": 139.80438}
    ],
    "rain": [
     {"title": "Intermediatheque (KITTE Marunouchi)", "desc": "Museo scientifico gratuito nell'ex posta centrale, con negozi al coperto. Sostituisce i giardini del Palazzo imperiale; venerdì aperto fino alle 20:00.", "price": "gratis", "closed": "chiuso lunedì", "url": "https://www.museum.or.jp/museum/17475", "lat": 35.68003, "lng": 139.76453}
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
    "acts": [],
    "stops": [
     {"name": "Aeroporto di Haneda", "lat": 35.5494, "lng": 139.7798}
    ],
    "legs": [
     {"from": "Asakusabashi", "to": "Haneda Terminal 3", "mode": "treno", "line": "Toei Asakusa Line + Keikyu, diretto", "dep": "07:31", "arr": "08:11", "dur": "40 min", "cost": "550 ¥ (3,17 €)", "eur": 3.17, "per": "persona", "status": "ufficiale", "note": "Orario di sabato, da ricontrollare per giugno. Adattare al volo.", "url": "https://ekitan.com/transit/fare/sf-1492/st-9624"},
     {"from": "Tokyo Haneda (HND)", "to": "Copenaghen (CPH)", "mode": "volo", "line": "SAS, prima tratta", "dep": "11:35", "arr": "18:10", "dur": "13h35", "cost": "nel biglietto A/R", "per": "persona", "status": "da confermare", "note": "Orario dell'estate 2026: quello 2027 è da controllare sul biglietto.", "url": "https://info.flightmapper.net/route/SAS_SK_HND_CPH"},
     {"from": "Copenaghen (CPH)", "to": "Bologna (BLQ)", "mode": "volo", "line": "SAS, seconda tratta", "dur": "2h10", "cost": "nel biglietto A/R", "per": "persona", "status": "da confermare", "note": "Con gli orari 2026 la coincidenza serale c'era solo dal 20/6 (19:05–21:15). Possibile notte a Copenaghen.", "url": "https://info.flightmapper.net/route/SAS_SK_CPH_BLQ"}
    ],
    "treks": [],
    "food": [
     {"type": "ristorante", "name": "Rokurinsha Haneda (六厘舎)", "place": "Haneda, Terminal 3, 3º piano dopo i controlli", "meal": "pranzo", "what": "Tsukemen densi prima dell'imbarco; aperto quasi 24 ore", "price": "1.000–2.000 ¥ (6–12 €)", "closed": "", "url": "https://tokyo-haneda.com/shop_and_dine/detail/tenant_00088.html", "sure": false, "lat": 35.54499, "lng": 139.76703}
    ],
    "rain": []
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
   ["Universal Studios Japan, ingresso a orario per Nintendo", "https://www.usj.co.jp/web/en/us/enjoy/numbered-ticket/timed-entry-ticket"]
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
