// Pagine città: hub /software-house/ e una pagina per città /software-house/<slug>/ (solo italiano).
// Regole (brief "pagine città", 9/12/2026): lavoriamo da remoto e, se serve, anche in sede dal cliente; sede reale solo a Perugia.
// Ogni pagina ha testi davvero diversi (settori della zona, FAQ, servizi): niente pagine fotocopia,
// niente indirizzi in città, niente clienti, numeri o tempi di consegna inventati; prezzi solo "da…" (presi da servizi.js).
// JSON-LD: Service con areaServed City + provider con l'indirizzo vero di Perugia; mai LocalBusiness in città.

export const CITY_HUB = '/software-house/';
export const cityPath = (c) => CITY_HUB + c.slug + '/';

// Indirizzo reale (unico) dell'azienda: lo stesso di home-ld.json
export const ORG_ADDRESS = { '@type': 'PostalAddress', streetAddress: 'Via di Ponente, 37', postalCode: '06132', addressLocality: 'Perugia', addressRegion: 'PG', addressCountry: 'IT' };

// Come lavoriamo da remoto: uguale per tutte le città (il resto della pagina cambia)
export const REMOTE_STEPS = [
  ['Analisi gratuita', '30 minuti in videochiamata con uno sviluppatore: capiamo cosa ti serve e se conviene sviluppare.'],
  ['Proposta scritta', 'Funzioni, fasi, tempi e costi nero su bianco. Il preventivo è gratuito.'],
  ['Sviluppo con avanzamento visibile', 'A ogni passo una demo online da provare con i tuoi dati veri.'],
  ['Consegna', 'Installiamo, importiamo i dati e formiamo il team in videochiamata.'],
  ['Assistenza', '3 mesi di correzione gratuita degli errori, poi assistenza mese per mese, senza vincoli annuali.'],
];

export const HUB_PAGE = {
  updated: '2026-12-09',
  name: 'Software house da remoto',
  title: 'Software house da remoto in tutta Italia · Arel Group',
  description: 'Software su misura, app, e-commerce e agenti AI per aziende in tutta Italia e in Europa, tutto da remoto. Sede a Perugia, analisi gratuita di 30 minuti.',
  eyebrow: 'Dove lavoriamo',
  h1: ['Lavoriamo da remoto', 'con aziende in tutta Italia e in Europa.'],
  lead: 'Siamo una software house con sede a Perugia, ma lavoriamo da remoto con tutti i clienti, anche con quelli della nostra città.',
  lead2: 'Analisi, sviluppo, consegna e assistenza si fanno in videochiamata, con una demo online a ogni passo. In italiano, inglese o francese.',
  brief: {
    what: 'Gestionali su misura, app e web app, e-commerce, agenti AI e formazione AI Act',
    where: 'Da remoto in tutta Italia e in Europa; sede a Perugia',
  },
  why: {
    title: 'Perché da remoto funziona',
    items: [
      ['Vedi sempre a che punto siamo', 'A ogni passo una demo online da provare con i tuoi dati. Non devi fidarti sulla parola.'],
      ['Nessuna trasferta da pagare', 'Per i progetti da remoto la distanza non cambia il prezzo: costa uguale a Perugia, a Roma o a Milano.'],
      ['Ci senti quando serve', 'Videochiamata, email o WhatsApp: scegli tu come aggiornarci e quando.'],
      ['Se serve, anche in sede', 'Con lo Sviluppatore in azienda: solo da remoto, ibrido o in sede, su richiesta. Il corso AI Act in presenza lo facciamo solo in Umbria.'],
    ],
  },
  citiesTitle: 'Le città con una pagina dedicata',
  citiesIntro: 'Per ogni città trovi i settori con cui lavoriamo meglio, i servizi più utili e le domande più frequenti delle aziende della zona.',
  elsewhere: ['Sei in un’altra città?', 'Lavoriamo allo stesso modo con aziende di tutta Italia e d’Europa: in italiano, in inglese o in francese.'],
  faq: [
    ['Lavorate solo a Perugia?', 'No. A Perugia c’è la sede, ma lavoriamo da remoto con aziende in tutta Italia e in Europa (Svizzera, Germania, Paesi Bassi, Belgio, Francia). Lo facciamo così con tutti, anche con i clienti di Perugia.'],
    ['In che lingue lavorate?', 'In italiano, inglese e francese: analisi, documenti, demo e assistenza nella tua lingua. Il tedesco non lo parliamo.'],
    ['Venite in azienda?', 'Di solito non serve. Se vuoi uno sviluppatore dentro il team c’è lo Sviluppatore in azienda: solo da remoto, ibrido o in sede, su richiesta, con condizioni e trasferte scritte nel preventivo.'],
    ['Quanto costa lavorare con voi da remoto?', 'Come per tutti: agenti AI da 1.500 €, app da 2.000 €, gestionali da 3.500 €, IVA esclusa. Il prezzo esatto è nel preventivo scritto, gratuito, dopo l’analisi.'],
  ],
  cta: ['Lavoriamo da remoto: cominciamo da una videochiamata.', 'In 30 minuti con uno sviluppatore capiamo cosa ti serve e se conviene sviluppare. L’analisi è gratuita e senza impegno.'],
};

export const CITIES = [
  {
    slug: 'roma',
    name: 'Roma',
    region: 'Lazio',
    updated: '2026-12-09',
    title: 'Software house Roma: gestionali, app e AI da remoto · Arel Group',
    description: 'Gestionali su misura, app, e-commerce e agenti AI per aziende di Roma e del Lazio, da remoto o in sede. Prezzi da 1.500 € e analisi gratuita di 30 minuti.',
    card: 'Studi professionali, commercio, turismo, aerospazio e audiovisivo: software su misura e AI, da remoto.',
    eyebrow: 'Roma e Lazio',
    h1: ['Software house a Roma:', 'software su misura e AI, da remoto.'],
    lead: 'Sviluppiamo gestionali, app, e-commerce e agenti AI per aziende di Roma e del Lazio.',
    lead2: 'Lavoriamo da remoto: analisi, sviluppo, consegna e assistenza in videochiamata. Se serve, veniamo anche in sede da te.',
    brief: {
      what: 'Gestionali su misura, app e web app, e-commerce e agenti AI per aziende di Roma e del Lazio',
      where: 'Da remoto o in sede con aziende di Roma e del Lazio',
    },
    briefPrices: ['agenti-ai-automazioni', 'sviluppo-app', 'gestionale-su-misura'],
    sectors: {
      title: 'Software su misura per le aziende di Roma',
      intro: 'Il terziario romano ruota attorno a commercio, servizi alle imprese e studi professionali; il turismo pesa molto, e nell’area metropolitana lavora gran parte del settore aerospaziale del Lazio, fatto soprattutto di PMI. Ecco dove il software su misura fa la differenza.',
      items: [
        ['Studi professionali e servizi alle imprese', 'Pratiche, scadenze e documenti sparsi tra email, Excel e cartelle condivise. Un gestionale su misura, o un agente AI che legge email e documenti e li smista al posto giusto.', ['gestionale-su-misura', 'agenti-ai-automazioni']],
        ['Commercio e negozi', 'Magazzino, ordini e vendite online che non si parlano. Un e-commerce collegato al gestionale e, se vendi su Amazon, prezzi e giacenze sempre allineati.', ['sviluppo-ecommerce', 'gestione-amazon']],
        ['Turismo, ospitalità e ristorazione', 'Prenotazioni, turni, fornitori e richieste dei clienti in più lingue. Una web app per il personale e un chatbot su sito o WhatsApp che risponde anche fuori orario.', ['sviluppo-app', 'agenti-ai-automazioni']],
        ['Aerospazio, tecnologia e PMI innovative', 'Commesse, dati tecnici e documentazione da tenere in ordine. Software su misura che si collega ai sistemi che usate già, senza sostituirli.', ['gestionale-su-misura']],
        ['Audiovisivo ed eventi', 'Produzioni, persone, attrezzature e permessi da coordinare. Una web app su misura per pianificare e condividere tutto con il team, anche dal telefono.', ['sviluppo-app']],
        ['Fornitori della Pubblica Amministrazione', 'Gare, documenti e rendicontazioni da preparare ogni volta. Automazioni che compilano i documenti ricorrenti e controllano le scadenze.', ['agenti-ai-automazioni']],
      ],
    },
    remoteIntro: 'Non serve venire a Perugia: ogni fase si può fare in videochiamata, con il lavoro sempre visibile. Se preferisci vederci di persona, veniamo noi.',
    servicesTitle: 'Cosa sviluppiamo per le aziende di Roma',
    services: [
      ['gestionale-su-misura', 'Il gestionale costruito su come lavora la tua azienda, collegato ai programmi che usi già.'],
      ['agenti-ai-automazioni', 'Chatbot per sito e WhatsApp, agenti su email e documenti, automazioni n8n e Make.'],
      ['sviluppo-app', 'Web app e PWA per il team o per i clienti; app iOS e Android quando servono gli store.'],
      ['sviluppo-ecommerce', 'E-commerce WooCommerce o PrestaShop, collegato a gestionale e Amazon.'],
      ['gestione-amazon', 'Schede prodotto, campagne Amazon Ads, prezzi e giacenze, con un report ogni mese.'],
      ['migrazione-ecommerce', 'Da Magento o Shopify a WooCommerce o PrestaShop, senza perdere ordini né posizioni su Google.'],
      ['formazione-ai-act', 'Corso AI Act per il personale, online in diretta: per le aziende di Roma solo online.'],
    ],
    fde: {
      title: 'Uno sviluppatore dentro il tuo team, anche a Roma',
      text: 'Se ti serve qualcuno che lavori ogni giorno con le tue persone, c’è lo Sviluppatore in azienda. Può essere solo da remoto, ibrido (da remoto con giornate in sede a Roma) o in sede, su richiesta. Condizioni e trasferte le scriviamo nel preventivo.',
    },
    faq: [
      ['Siete a Perugia: per un’azienda di Roma è un problema?', 'No. Lavoriamo da remoto con tutti i clienti, anche con quelli di Perugia: analisi, avanzamento, consegna e assistenza si fanno in videochiamata e con demo online. Per te conta che il software funzioni e che ci trovi quando serve, non dove siamo.'],
      ['Venite in azienda a Roma?', 'Sì, se serve: per l’analisi, la consegna o la formazione del team. Se invece vuoi uno sviluppatore dentro il team c’è lo Sviluppatore in azienda (da remoto, ibrido o in sede). Trasferte e condizioni le scriviamo nel preventivo.'],
      ['Come seguiamo il progetto se non ci vediamo?', 'A ogni passo ti mostriamo una demo online da provare con i tuoi dati, e ci sentiamo in videochiamata, per email o su WhatsApp. Sai sempre a che punto siamo e cosa viene dopo.'],
      ['Vi collegate al gestionale e ai programmi che usiamo già?', 'Sì, ed è spesso il lavoro più utile: colleghiamo il software nuovo a gestionali, e-commerce, CRM o fogli Excel che usate già, così i dati non si copiano più a mano.'],
      ['Il corso AI Act si può fare in presenza a Roma?', 'No: per le aziende di Roma il corso è online, in diretta, con le stesse ore e lo stesso attestato. In presenza lo facciamo solo in Umbria.'],
      ['Lavorate anche in provincia e nel resto del Lazio?', 'Sì, e in tutta Italia. Per i progetti da remoto la distanza non cambia nulla, nemmeno nel prezzo.'],
    ],
    cta: ['Hai un’azienda a Roma e un processo da sistemare?', 'In 30 minuti con uno sviluppatore capiamo cosa ti serve e se conviene sviluppare. L’analisi è gratuita, in videochiamata, senza impegno.'],
  },
];

export const findCity = (slug) => CITIES.find((c) => c.slug === slug);
