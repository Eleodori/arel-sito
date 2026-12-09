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
    ['Venite in azienda?', 'Sì, se serve: per l’analisi, la consegna o la formazione del team. Se vuoi uno sviluppatore dentro il team c’è lo Sviluppatore in azienda: solo da remoto, ibrido o in sede, su richiesta. Condizioni e trasferte le scriviamo nel preventivo.'],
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
  {
    slug: 'milano',
    name: 'Milano',
    region: 'Lombardia',
    updated: '2026-12-09',
    title: 'Software house Milano: gestionali, e-commerce e AI · Arel Group',
    description: 'Gestionali, e-commerce, app e agenti AI per aziende di Milano e della Lombardia, da remoto o in sede. Prezzi chiari e analisi gratuita di 30 minuti.',
    card: 'Moda e retail, servizi e consulenza, finanza, fiere e startup: software su misura e AI, da remoto o in sede.',
    eyebrow: 'Milano e Lombardia',
    h1: ['Software house a Milano:', 'gestionali, e-commerce e AI su misura.'],
    lead: 'Costruiamo gestionali, e-commerce, app e agenti AI per aziende di Milano e della Lombardia.',
    lead2: 'Di solito lavoriamo da remoto, con una demo online a ogni passo; quando serve veniamo in sede a Milano. Parli sempre con chi sviluppa.',
    brief: {
      what: 'Gestionali su misura, e-commerce e marketplace, app e agenti AI per aziende di Milano e della Lombardia',
      where: 'Da remoto o in sede con aziende di Milano e della Lombardia',
    },
    briefPrices: ['sviluppo-app', 'sviluppo-ecommerce', 'gestionale-su-misura'],
    sectors: {
      title: 'Software su misura per le aziende di Milano',
      intro: 'La moda è il settore che più identifica Milano, insieme al design; negli ultimi venticinque anni l’economia dell’area si è spostata sempre di più verso il terziario: servizi alle imprese, consulenza, finanza, fiere. Ecco dove un software su misura fa risparmiare tempo.',
      items: [
        ['Moda, design e retail', 'Collezioni, varianti di taglia e colore, ordini dei rivenditori e vendite online da tenere insieme. Un e-commerce B2C o B2B collegato al gestionale, con prezzi e giacenze sempre giusti.', ['sviluppo-ecommerce', 'gestionale-su-misura']],
        ['Agenzie, consulenza e servizi alle imprese', 'Commesse, ore e clienti da incrociare tra fogli diversi. Un gestionale delle commesse su misura e report che si preparano da soli.', ['gestionale-su-misura', 'agenti-ai-automazioni']],
        ['Finanza, assicurazioni e consulenti', 'Documenti da leggere, pratiche da preparare, richieste dei clienti da smistare. Agenti AI che leggono email e documenti e preparano le bozze, con l’ultima parola sempre a una persona.', ['agenti-ai-automazioni', 'formazione-ai-act']],
        ['Fiere, eventi e ospitalità', 'Espositori, iscrizioni, check-in e comunicazioni ai partecipanti. Una web app che funziona dal telefono, senza installare nulla.', ['sviluppo-app']],
        ['Startup e nuovi prodotti digitali', 'Un’idea da trasformare in una prima versione da mostrare a clienti e investitori. Una web app o una PWA, con il codice che resta tuo se lo vuoi.', ['sviluppo-app']],
        ['Brand che vendono su Amazon', 'Schede prodotto, campagne e giacenze da seguire ogni giorno. Gestione Amazon con un report ogni mese, o il passaggio a un nuovo e-commerce senza perdere ordini e posizioni su Google.', ['gestione-amazon', 'migrazione-ecommerce']],
      ],
    },
    remoteIntro: 'La maggior parte del lavoro si fa in videochiamata, con il lavoro sempre visibile. Per l’analisi, la consegna o la formazione del team possiamo venire a Milano.',
    servicesTitle: 'Cosa sviluppiamo per le aziende di Milano',
    services: [
      ['sviluppo-ecommerce', 'E-commerce WooCommerce o PrestaShop, B2C o B2B per i rivenditori, collegato a gestionale e Amazon.'],
      ['gestionale-su-misura', 'Ordini, commesse, magazzino e clienti in un solo software, collegato ai programmi che usi già.'],
      ['agenti-ai-automazioni', 'Agenti AI su email e documenti, chatbot per sito e WhatsApp, automazioni n8n e Make.'],
      ['sviluppo-app', 'Web app e PWA per il team, per i clienti o per lanciare un prodotto nuovo; app iOS e Android quando servono.'],
      ['gestione-amazon', 'Schede, campagne Amazon Ads, prezzi e giacenze, con un report ogni mese.'],
      ['migrazione-ecommerce', 'Da Magento o Shopify a WooCommerce o PrestaShop, con i redirect per Google.'],
      ['formazione-ai-act', 'Corso AI Act per il personale, online in diretta: per le aziende di Milano solo online.'],
    ],
    fde: {
      title: 'Uno sviluppatore dentro il tuo team, anche a Milano',
      text: 'Se hai bisogno di qualcuno che lavori ogni giorno con le tue persone, c’è lo Sviluppatore in azienda: solo da remoto, ibrido (da remoto con giornate in sede a Milano) o in sede, su richiesta. Condizioni e trasferte le scriviamo nel preventivo.',
    },
    faq: [
      ['A Milano ci sono tante software house: perché una di Perugia?', 'Per come lavoriamo: prezzi di partenza scritti sul sito, un’analisi gratuita prima del preventivo, una demo a ogni passo e un rapporto diretto con chi sviluppa. Da remoto, e in sede a Milano quando serve.'],
      ['Venite in azienda a Milano?', 'Sì, se serve: per l’analisi, la consegna o la formazione del team. Se vuoi uno sviluppatore dentro il team c’è lo Sviluppatore in azienda (da remoto, ibrido o in sede). Trasferte e condizioni le scriviamo nel preventivo.'],
      ['Potete collegare e-commerce, gestionale e Amazon?', 'Sì, è uno dei lavori che facciamo più spesso: ordini, prezzi e giacenze passano da soli tra e-commerce, gestionale e Amazon, senza copiarli a mano.'],
      ['Lavorate anche in inglese?', 'Sì: analisi, documenti, demo e assistenza anche in inglese e in francese, utile se il team o la casa madre non parlano italiano.'],
      ['Il corso AI Act si può fare in presenza a Milano?', 'No: per le aziende di Milano il corso è online, in diretta, con lo stesso programma e lo stesso attestato. In presenza lo facciamo solo in Umbria.'],
      ['Lavorate anche con aziende di Monza, Bergamo o del resto della Lombardia?', 'Sì, e in tutta Italia: il modo di lavorare e i prezzi sono gli stessi.'],
    ],
    cta: ['Un processo che fa perdere ore al tuo team?', 'Raccontacelo in 30 minuti con uno sviluppatore: capiamo cosa ti serve e se conviene sviluppare. L’analisi è gratuita, in videochiamata, senza impegno.'],
  },
  {
    slug: 'torino',
    name: 'Torino',
    region: 'Piemonte',
    updated: '2026-12-09',
    title: 'Software house Torino: gestionali, AI e app · Arel Group',
    description: 'Gestionali su misura, agenti AI e app per aziende di Torino e del Piemonte: manifattura, automotive, servizi. Da remoto o in sede, analisi gratuita.',
    card: 'Automotive, aerospazio, macchinari, servizi e alimentare: software su misura e AI, da remoto o in sede.',
    eyebrow: 'Torino e Piemonte',
    h1: ['Software house a Torino:', 'software su misura per chi produce.'],
    lead: 'Sviluppiamo gestionali, agenti AI e app per aziende di Torino e del Piemonte, in produzione e in ufficio.',
    lead2: 'Lavoriamo da remoto con una demo online a ogni passo e, quando serve, veniamo in azienda o in stabilimento.',
    brief: {
      what: 'Gestionali su misura, collegamenti con ERP e programmi esistenti, agenti AI e app per aziende di Torino e del Piemonte',
      where: 'Da remoto o in sede con aziende di Torino e del Piemonte',
    },
    briefPrices: ['agenti-ai-automazioni', 'sviluppo-app', 'gestionale-su-misura'],
    sectors: {
      title: 'Software su misura per le aziende di Torino',
      intro: 'Torino è stata per decenni il cuore dell’automotive italiano; oggi la sua industria esporta anche aerospazio e macchinari, e per produrre acquista molti servizi avanzati. Manifattura e servizi lavorano insieme: è lì che il software su misura fa risparmiare più tempo.',
      items: [
        ['Automotive e componentistica', 'Commesse, distinte, lotti e documenti da mandare ai clienti, spesso tra Excel e un ERP che non fa tutto. Un gestionale su misura che si collega all’ERP e copre quello che manca.', ['gestionale-su-misura']],
        ['Aerospazio e meccanica di precisione', 'Specifiche, disegni, certificati e non conformità da ritrovare in fretta. Un agente AI che cerca nei documenti tecnici e prepara le bozze, con l’ultima parola sempre a una persona.', ['agenti-ai-automazioni', 'gestionale-su-misura']],
        ['Macchinari e manifattura', 'Ordini, avanzamento della produzione e magazzino aggiornati a fine giornata, a mano. Una web app per il reparto, da tablet o telefono, collegata al gestionale.', ['sviluppo-app', 'gestionale-su-misura']],
        ['Servizi alle imprese, ingegneria e logistica', 'Ore, commesse, spedizioni e report per i clienti industriali. Automazioni che raccolgono i dati e preparano i report da sole.', ['agenti-ai-automazioni']],
        ['Alimentare e vino', 'Vendite a ristoranti, enoteche e privati, in Italia e all’estero. Un e-commerce B2B o B2C collegato al gestionale e, se serve, ad Amazon.', ['sviluppo-ecommerce', 'gestione-amazon']],
      ],
    },
    remoteIntro: 'Analisi, avanzamento e assistenza si fanno in videochiamata. Se per capire il processo serve vedere il reparto, o per la consegna e la formazione del team, veniamo a Torino.',
    servicesTitle: 'Cosa sviluppiamo per le aziende di Torino',
    services: [
      ['gestionale-su-misura', 'Commesse, produzione, magazzino e qualità in un software su misura, collegato all’ERP che usi già.'],
      ['agenti-ai-automazioni', 'Agenti AI su documenti tecnici ed email, automazioni n8n e Make, integrazioni API.'],
      ['sviluppo-app', 'Web app per il reparto e per i tecnici, da tablet e telefono; app iOS e Android quando servono.'],
      ['sviluppo-ecommerce', 'E-commerce B2B o B2C con WooCommerce o PrestaShop, collegato a gestionale e Amazon.'],
      ['gestione-amazon', 'Schede prodotto, campagne Amazon Ads, prezzi e giacenze, con un report ogni mese.'],
      ['formazione-ai-act', 'Corso AI Act per il personale, online in diretta: per le aziende di Torino solo online.'],
    ],
    fde: {
      title: 'Uno sviluppatore in azienda, anche a Torino',
      text: 'Per progetti che toccano produzione, qualità e ufficio insieme, può servire uno sviluppatore che lavori con le tue persone: è lo Sviluppatore in azienda. Solo da remoto, ibrido (da remoto con giornate in sede a Torino) o in sede, su richiesta. Condizioni e trasferte le scriviamo nel preventivo.',
    },
    faq: [
      ['Siete a Perugia: per un’azienda di Torino cambia qualcosa?', 'No. Lavoriamo da remoto con tutti i clienti, anche con quelli di Perugia, e quando serve veniamo in sede. Quello che conta è che il software funzioni in reparto e in ufficio, e che ci trovi quando serve.'],
      ['Venite in azienda o in stabilimento a Torino?', 'Sì, se serve: per vedere il processo in reparto durante l’analisi, per la consegna o per formare il team. Trasferte e condizioni le scriviamo nel preventivo.'],
      ['Vi collegate al nostro ERP e ai programmi che usiamo già?', 'Sì: al gestionale o all’ERP ci colleghiamo tramite API, esportazioni o database, così i dati non si copiano più a mano. Per i dati dei macchinari dipende da cosa mettono a disposizione: lo verifichiamo nell’analisi gratuita.'],
      ['Dove gira il software? Possiamo tenerlo sui nostri server?', 'Sì: può girare sui vostri server, su AWS o su SiteGround. Possiamo gestirlo noi con un canone mensile, oppure lo gestite voi.'],
      ['Il corso AI Act si può fare in presenza a Torino?', 'No: per le aziende di Torino il corso è online, in diretta, con lo stesso programma e lo stesso attestato. In presenza lo facciamo solo in Umbria.'],
      ['Lavorate anche nel resto del Piemonte?', 'Sì, da Cuneo a Novara e in tutta Italia: il modo di lavorare e i prezzi sono gli stessi.'],
    ],
    cta: ['Un processo in reparto o in ufficio che vi rallenta?', 'In 30 minuti con uno sviluppatore capiamo dove si perde tempo e se conviene sviluppare. L’analisi è gratuita, in videochiamata, senza impegno.'],
  },
];

export const findCity = (slug) => CITIES.find((c) => c.slug === slug);
