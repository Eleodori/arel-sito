// Pagine servizio in tutte le lingue: indice, percorsi, alternative hreflang e testi comuni.
// Contenuti: servizi.js (it), services-en.js (en), services-fr.js (fr), services-de.js (de).
// In tedesco le pagine esistono per coerenza e indicizzazione, ma dicono chiaramente che non lavoriamo in tedesco.
import { SERVIZI } from './servizi.js';
import { SERVICES_EN } from './services-en.js';
import { SERVICES_FR } from './services-fr.js';
import { SERVICES_DE } from './services-de.js';

export const SVC_LANGS = ['it', 'en', 'fr', 'de'];
export const SERVICES = { it: SERVIZI.map((s) => ({ ...s, id: s.slug })), en: SERVICES_EN, fr: SERVICES_FR, de: SERVICES_DE };
export const HUB = { it: '/servizi/', en: '/en/services/', fr: '/fr/services/', de: '/de/leistungen/' };

export const svcPath = (lang, s) => HUB[lang] + s.slug + '/';
export const findSvc = (lang, id) => (SERVICES[lang] || []).find((s) => s.id === id);
export const svcUrl = (lang, id) => { const s = findSvc(lang, id); return s ? svcPath(lang, s) : null; };
/** Stessa pagina servizio nelle altre lingue: [{ l, path }] */
export const svcAlternates = (id) => SVC_LANGS.map((l) => { const s = findSvc(l, id); return s && { l, path: svcPath(l, s) }; }).filter(Boolean);
export const hubAlternates = () => SVC_LANGS.map((l) => ({ l, path: HUB[l] }));
/** Link del selettore lingua: le lingue senza la pagina tornano alla loro home (gestito da LangSwitch). */
export const switchHrefs = (alts) => Object.fromEntries(alts.map((a) => [a.l, a.path]));

/** Prezzo "da" per le schede: 3.500 € (it, de) · €3,500 · 3 500 € */
export function priceFrom(lang, n) {
  if (lang === 'en') return '€' + n.toLocaleString('en-GB');
  const sep = lang === 'fr' ? ' ' : '.';
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep) + ' €';
}

/** Ultimo aggiornamento dei contenuti di ogni pagina servizio (tutte le lingue). Aggiornarlo quando si cambia il testo:
 *  finisce in "Aggiornato il" sulla pagina e in dateModified dei dati strutturati. */
// FAQ comuni ai servizi di sviluppo (codice sorgente, pagamenti, server, assistenza): decise da Luca il 9/12/2026.
// Si aggiungono alle FAQ della pagina, prima dell'ultima ("Lavorate solo a Perugia?"). Anche nel JSON-LD FAQPage.
export const DEV_FAQ_IDS = ['gestionale-su-misura', 'sviluppo-ecommerce', 'agenti-ai-automazioni', 'migrazione-ecommerce', 'sviluppo-app'];
export const DEV_FAQ = {
  "it": [
    [
      "Il codice sorgente è nostro?",
      "Si decide insieme e lo scriviamo nel preventivo. Se vuoi il codice sorgente, te lo consegniamo al saldo, con gli accessi e la documentazione."
    ],
    [
      "Come si paga?",
      "Di solito in tre parti: 30% all'accettazione del preventivo, 40% alla consegna della prima versione da provare e 30% al collaudo finale. Le rate le adattiamo alle esigenze della tua azienda. Paghi con bonifico o con carta, e di solito ti offriamo almeno il primo mese di assistenza gratis."
    ],
    [
      "Dove gira il software? Chi gestisce il server?",
      "Dove preferisci: su SiteGround, su AWS o sui server che hai già. Possiamo gestire noi il server con un canone mensile, oppure lo attiviamo a nome della tua azienda e lo paghi direttamente al fornitore."
    ],
    [
      "Quanto dura l'assistenza?",
      "Per 3 mesi dopo la consegna correggiamo gratis gli errori del software. L'assistenza mensile (aggiornamenti, problemi e piccole modifiche) di solito è gratis almeno il primo mese; poi costa da 50 a 250 € al mese IVA esclusa, mese per mese, senza vincoli annuali e con disdetta di 30 giorni."
    ]
  ],
  "en": [
    [
      "Do we own the source code?",
      "We agree on it with you and put it in the quote. If you want the source code, we hand it over on final payment, together with access credentials and documentation."
    ],
    [
      "How do we pay?",
      "Usually in three instalments: 30% when you accept the quote, 40% when we deliver the first version for you to test, and 30% at final sign-off. We adapt the instalments to your company's needs. You pay by bank transfer or card, and we usually include at least the first month of support free of charge."
    ],
    [
      "Where does the software run? Who manages the server?",
      "Wherever you prefer: on SiteGround, on AWS or on servers you already have. We can manage the server for you for a monthly fee, or set it up in your company's name so you pay the provider directly."
    ],
    [
      "How long does support last?",
      "For 3 months after delivery we fix software bugs free of charge. Monthly support (updates, issues and small changes) is usually free for at least the first month; after that it costs €50 to €250 per month excl. VAT, month by month, with no annual commitment and 30 days' notice to cancel."
    ]
  ],
  "fr": [
    [
      "Le code source nous appartient-il ?",
      "Nous en décidons avec vous et l’écrivons dans le devis. Si vous voulez le code source, nous vous le remettons au solde, avec les accès et la documentation."
    ],
    [
      "Comment se passe le paiement ?",
      "En général en trois fois : 30 % à l’acceptation du devis, 40 % à la livraison de la première version à tester et 30 % à la recette finale. Nous adaptons l’échéancier aux besoins de votre entreprise. Vous payez par virement ou par carte, et nous offrons généralement au moins le premier mois d’assistance."
    ],
    [
      "Où tourne le logiciel ? Qui gère le serveur ?",
      "Là où vous préférez : chez SiteGround, sur AWS ou sur vos propres serveurs. Nous pouvons gérer le serveur pour vous avec un forfait mensuel, ou l’ouvrir au nom de votre entreprise pour que vous le payiez directement au fournisseur."
    ],
    [
      "Combien de temps dure l’assistance ?",
      "Pendant 3 mois après la livraison, nous corrigeons gratuitement les erreurs du logiciel. L’assistance mensuelle (mises à jour, problèmes et petites modifications) est généralement offerte au moins le premier mois ; ensuite elle coûte de 50 à 250 € par mois HT, mois par mois, sans engagement annuel et avec un préavis de 30 jours."
    ]
  ],
  "de": [
    [
      "Gehört der Quellcode uns?",
      "Das vereinbaren wir mit Ihnen und halten es im Angebot fest. Wenn Sie den Quellcode möchten, übergeben wir ihn mit der Schlusszahlung, zusammen mit Zugängen und Dokumentation."
    ],
    [
      "Wie wird bezahlt?",
      "Meist in drei Raten: 30 % bei Annahme des Angebots, 40 % bei Lieferung der ersten Version zum Testen und 30 % bei der Endabnahme. Die Raten passen wir an die Bedürfnisse Ihres Unternehmens an. Sie zahlen per Überweisung oder Karte, und meist ist mindestens der erste Monat Betreuung kostenlos."
    ],
    [
      "Wo läuft die Software? Wer betreut den Server?",
      "Wo Sie möchten: bei SiteGround, auf AWS oder auf Ihren eigenen Servern. Wir können den Server gegen eine monatliche Pauschale für Sie betreuen oder ihn auf Ihr Unternehmen anmelden, sodass Sie direkt an den Anbieter zahlen."
    ],
    [
      "Wie lange dauert die Betreuung?",
      "In den ersten 3 Monaten nach der Übergabe beheben wir Softwarefehler kostenlos. Die monatliche Betreuung (Updates, Probleme und kleine Änderungen) ist meist mindestens im ersten Monat kostenlos; danach kostet sie 50 bis 250 € pro Monat zzgl. MwSt., monatlich, ohne Jahresbindung und mit 30 Tagen Kündigungsfrist."
    ]
  ]
};
export const svcFaq = (lang, s) => {
  if (!DEV_FAQ_IDS.includes(s.id)) return s.faq;
  const f = s.faq.slice(0, -1);
  return [...f, ...DEV_FAQ[lang], s.faq[s.faq.length - 1]];
};

export const UPDATED = {
  'gestionale-su-misura': '2026-12-09',
  'sviluppo-ecommerce': '2026-12-09',
  'gestione-amazon': '2026-12-09',
  'agenti-ai-automazioni': '2026-12-09',
  'migrazione-ecommerce': '2026-12-09',
  'sviluppo-app': '2026-12-09',
  'formazione-ai-act': '2026-12-09',
};
const LOCALE = { it: 'it-IT', en: 'en-GB', fr: 'fr-FR', de: 'de-DE' };
export const dateLabel = (lang, iso) => new Intl.DateTimeFormat(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));

export const UI = {
  it: {
    crumbs: 'Percorso', home: 'Home', services: 'Servizi', allServices: 'Tutti i servizi', more: 'prezzi e domande',
    cta: "Richiedi l'analisi gratuita", priceLink: 'Quanto costa', factors: 'Cosa fa variare il prezzo', how: 'Come lavoriamo',
    sep: ': ', faq: 'Domande frequenti', related: 'Altri servizi', lab: 'Prova il Lab AI', country: 'Italia', from: 'da', month: '/ mese', person: 'a persona',
    brief: 'In breve', bWhat: 'Cosa', bPrice: 'Prezzo', bWhere: 'Dove', bWhereText: 'Lavoriamo da remoto con aziende in tutta Italia e in Europa; sede a Perugia', vatEx: 'IVA esclusa', updated: 'Aggiornato il',
    steps: [
      ['Analisi gratuita', '30 minuti con uno sviluppatore: capiamo cosa ti serve e qual è la strada giusta.'],
      ['Preventivo scritto', 'Funzioni, fasi, tempi e costi messi nero su bianco. Il preventivo è gratuito.'],
      ['Sviluppo a passi brevi', 'Una demo a ogni passo, da provare con i vostri dati veri.'],
      ['Avvio e assistenza', 'Importiamo i dati, formiamo il team e restiamo al vostro fianco dopo il lancio.'],
    ],
    hub: {
      title: 'Servizi: software, e-commerce, AI e app · Arel Group',
      description: 'I servizi di Arel Group: gestionali su misura, e-commerce, gestione Amazon, agenti AI, migrazioni e app. Prezzi chiari e analisi gratuita di 30 minuti.',
      h1: ['I nostri servizi,', 'con prezzi chiari.'],
      lead: 'Sviluppiamo software su misura e soluzioni AI per PMI in tutta Italia e in Europa, da remoto. Per ogni servizio trovi cosa facciamo, quanto costa e le domande più frequenti.',
      card: 'Prezzi e domande',
      cta: ['Non sai da dove partire?', "In 30 minuti con uno sviluppatore capiamo cosa ti serve davvero e quale servizio fa per te. L'analisi è gratuita e senza impegno."],
    },
  },
  en: {
    crumbs: 'Breadcrumb', home: 'Home', services: 'Services', allServices: 'All services', more: 'prices and FAQ',
    cta: 'Request a free analysis', priceLink: 'Pricing', factors: 'What affects the price', how: 'How we work',
    sep: ': ', faq: 'Frequently asked questions', related: 'Other services', lab: 'Try the AI Lab', country: 'Italy', from: 'from', month: '/ month', person: 'per person',
    brief: 'In short', bWhat: 'What', bPrice: 'Price', bWhere: 'Where', bWhereText: 'We work remotely with companies across Italy and Europe, in English; based in Perugia, Italy', vatEx: 'excl. VAT', updated: 'Updated',
    steps: [
      ['Free analysis', '30 minutes with a developer: we work out what you need and the right route.'],
      ['Written quote', 'Features, phases, timelines and costs in black and white. The quote is free.'],
      ['Development in short steps', 'A demo at every step, to try with your real data.'],
      ['Launch and support', 'We import the data, train your team and stay by your side after launch.'],
    ],
    hub: {
      title: 'Services: software, e-commerce, AI and apps · Arel Group',
      description: 'Arel Group services: custom software, e-commerce, Amazon management, AI agents, migrations and apps. Clear prices and a free 30-minute analysis.',
      h1: ['Our services,', 'with clear prices.'],
      lead: 'We build custom software and AI solutions for SMEs across Italy and Europe, working remotely. For each service you will find what we do, what it costs and the most common questions.',
      card: 'Prices and FAQ',
      cta: ['Not sure where to start?', 'In 30 minutes with a developer we work out what you really need and which service fits. The analysis is free and with no obligation.'],
    },
  },
  fr: {
    crumbs: 'Fil d’Ariane', home: 'Accueil', services: 'Services', allServices: 'Tous les services', more: 'prix et questions',
    cta: 'Demander l’analyse gratuite', priceLink: 'Tarifs', factors: 'Ce qui fait varier le prix', how: 'Notre méthode',
    sep: '\u00a0: ', faq: 'Questions fréquentes', related: 'Autres services', lab: 'Essayer le Lab IA', country: 'Italie', from: 'dès', month: '/ mois', person: 'par personne',
    brief: 'En bref', bWhat: 'Quoi', bPrice: 'Prix', bWhere: 'Où', bWhereText: 'Nous travaillons à distance avec des entreprises dans toute l’Italie et en Europe, en français ; siège à Pérouse (Italie)', vatEx: 'HT', updated: 'Mis à jour le',
    steps: [
      ['Analyse gratuite', '30 minutes avec un développeur : nous voyons ce dont vous avez besoin et la bonne voie.'],
      ['Devis écrit', 'Fonctions, étapes, délais et coûts noir sur blanc. Le devis est gratuit.'],
      ['Développement par petites étapes', 'Une démo à chaque étape, à tester avec vos vraies données.'],
      ['Lancement et assistance', 'Nous importons les données, formons l’équipe et restons à vos côtés après le lancement.'],
    ],
    hub: {
      title: 'Nos services : logiciels, e-commerce, IA, apps · Arel Group'.replace(' :', ' :'),
      description: 'Services d’Arel Group : logiciels de gestion, e-commerce, gestion Amazon, agents IA, migrations et applications. Prix clairs et analyse gratuite.',
      h1: ['Nos services,', 'avec des prix clairs.'],
      lead: 'Nous développons des logiciels sur mesure et des solutions IA pour les PME de toute l’Italie et d’Europe, à distance. Pour chaque service, vous trouverez ce que nous faisons, ce que cela coûte et les questions les plus fréquentes.',
      card: 'Prix et questions',
      cta: ['Vous ne savez pas par où commencer ?', 'En 30 minutes avec un développeur, nous voyons ce dont vous avez vraiment besoin et quel service vous convient. L’analyse est gratuite et sans engagement.'],
    },
  },
  de: {
    crumbs: 'Brotkrümelnavigation', home: 'Startseite', services: 'Leistungen', allServices: 'Alle Leistungen', more: 'Preise und Fragen',
    cta: 'Kostenlose Analyse anfragen', priceLink: 'Preise', factors: 'Was den Preis beeinflusst', how: 'So arbeiten wir',
    sep: ': ', faq: 'Häufige Fragen', related: 'Weitere Leistungen', lab: 'KI-Lab ausprobieren', country: 'Italien', from: 'ab', month: '/ Monat', person: 'pro Person',
    brief: 'Kurz gesagt', bWhat: 'Was', bPrice: 'Preis', bWhere: 'Wo', bWhereText: 'Wir arbeiten remote mit Unternehmen in ganz Italien und Europa, auf Italienisch, Englisch oder Französisch; Sitz in Perugia (Italien)', vatEx: 'zzgl. MwSt.', updated: 'Aktualisiert am',
    steps: [
      ['Kostenlose Analyse', '30 Minuten mit einem Entwickler: Wir klären, was Sie brauchen und welcher Weg der richtige ist.'],
      ['Schriftliches Angebot', 'Funktionen, Phasen, Dauer und Kosten schwarz auf weiß. Das Angebot ist kostenlos.'],
      ['Entwicklung in kurzen Schritten', 'Bei jedem Schritt eine Demo, die Sie mit Ihren echten Daten testen.'],
      ['Start und Betreuung', 'Wir übernehmen die Daten, schulen Ihr Team und bleiben nach dem Start an Ihrer Seite.'],
    ],
    hub: {
      title: 'Leistungen: Software, E-Commerce, KI und Apps · Arel Group',
      description: 'Leistungen von Arel Group: Unternehmenssoftware, E-Commerce, Amazon-Betreuung, KI-Agenten, Migrationen und Apps. Klare Preise und kostenlose Analyse.',
      h1: ['Unsere Leistungen,', 'mit klaren Preisen.'],
      lead: 'Wir entwickeln maßgeschneiderte Software und KI-Lösungen für KMU in ganz Italien und Europa, remote. Zu jeder Leistung finden Sie, was wir tun, was es kostet und die häufigsten Fragen. Gespräche führen wir auf Italienisch, Englisch oder Französisch.',
      card: 'Preise und Fragen',
      cta: ['Sie wissen nicht, wo Sie anfangen sollen?', 'In 30 Minuten mit einem Entwickler klären wir, was Sie wirklich brauchen und welche Leistung passt. Die Analyse ist kostenlos und unverbindlich, auf Italienisch, Englisch oder Französisch.'],
    },
  },
};
