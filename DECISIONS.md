# DECISIONS

## 2026-12-14 · Guide: prima guida sull'obbligo di formazione AI Act
- Nuova sezione /guide/ (solo italiano): elenco in /guide/, guide in /guide/<slug>/. Contenuti in `src/data/guide.js`, componenti `Guide.astro` e `GuideHub.astro`. JSON-LD Article + BreadcrumbList + FAQPage; niente hreflang né alternative nella sitemap.
- Prima guida: /guide/obbligo-formazione-ai-act/, per le ricerche informative su obbligo, Digital Omnibus e D.Lgs. 179/2026 che oggi prendono gli articoli di stampa. Porta al corso (link nella pagina del corso, campo `guide` in servizi.js, e CTA della guida); prezzo letto dalla pagina servizio.
- Fatti verificati su fonti il 14/12/2026: Reg. UE 2026/1744 in vigore dal 27/7/2026 (art. 4 riscritto, obbligo di mezzi); registro interno sufficiente secondo la Commissione; art. 4 non sanzionato direttamente dall'art. 99 (art. 26 sì); D.Lgs. 179/2026 in vigore dal 23/10/2026, art. 42 (DVR, formazione sui rischi); AgID notifica, ACN vigilanza; alto rischio allegato III dal 2/12/2027, allegato I dal 2/8/2028. Riga finale "Guida informativa: non sostituisce una consulenza legale" (testo semplice, non un riquadro).
- Link: footer della home ("Guide"), pagina del corso, llms.txt.

## 2026-12-14 · Pagina Formazione AI Act per la ricerca "corso AI Act"
- I primi risultati per "corso AI Act" sono annunci (Reesonance, UniD: link con gclid) e grandi enti (PwC, TÜV, DataCamp). Spunti presi: title con "Corso AI Act per aziende" e "formazione obbligatoria", descrizione con attestati e registro, H1 che inizia con "Corso AI Act per aziende", programma per modulo (nuova sezione `program` in servizi.js, resa da Service.astro e in `syllabusSections` del nodo Course), FAQ "Quanto dura il corso?" e "Il corso tiene conto del Digital Omnibus?".
- Non presi: conto alla rovescia sugli sconti, numero di ore gonfiato, certificazioni: l'art. 4 non chiede un formato né un attestato standard.
- Da aggiungere quando Luca e Michele mandano due righe vere: sezione "Chi tiene il corso".

## 2026-12-14 · Ricerche col nome: privacy fuori da Google, profili ufficiali in sameAs
- Search Console (28 giorni): 355 impressioni, 12 clic, posizione media 19,5. Circa tre quarti sono ricerche di altre "Arel" (arel, arel serrature, arelcraft, aryl group; Israele 54 impressioni). Per "arel group" la home è in 5ª posizione e la privacy inglese usciva al suo posto (37 impressioni).
- Pagine privacy in `noindex, follow` (4 lingue) e fuori dalla sitemap; in `Base.astro` il noindex in produzione ora lascia seguire i link.
- `SAME_AS` (src/lib/site.js): oltre a LinkedIn, i profili ufficiali Clutch, GoodFirms, Sortlist e TechBehemoths, per distinguere Arel Group dalle omonime.
- Prime ricerche commerciali vere: "agenzia amazon", "ki-agenten" (pagina DE), una domanda su API di checkout.

## 2026-12-09 · Pagine Milano e Torino
- Keyword Planner (Italia, nov 2025-ott 2026): "software house" + Roma, Milano, Torino 100-1.000 ricerche al mese; Bologna, Firenze, Padova, Verona, Venezia, Treviso, Vicenza, Lugano, Ticino 10-100; Trieste nessun dato. "sviluppo app" e "sviluppo software" + città 10-100; "gestionale su misura" + città nessun dato. Quindi dopo Roma: Milano e Torino.
- Stessa struttura di Roma, testi davvero diversi: settori verificati (Milano: moda e design, spostamento verso il terziario; Torino: automotive, export anche di aerospazio e macchinari, manifattura che acquista servizi avanzati), FAQ proprie (Milano: "perché una software house di Perugia?", inglese; Torino: ERP e macchinari, server propri), prezzi in breve diversi. Tutte "da remoto o in sede".

## 2026-12-09 · Roma: da remoto o in sede
- Luca: con le aziende delle città si lavora da remoto ma, se serve, andiamo anche in sede (analisi, consegna, formazione del team), con trasferte e condizioni nel preventivo. Pagina Roma: "Dove" = "Da remoto o in sede con aziende di Roma e del Lazio"; sottotitolo, introduzione di "Come lavoriamo", FAQ "Venite in azienda a Roma?" e meta description allineati. Il corso AI Act fuori dall'Umbria resta solo online.

## 2026-12-09 · Pagine città: hub /software-house/ e pilota Roma
- Obiettivo: comparire in tutta Italia, non solo a Perugia (brief nel progetto AREL: `sito/brief-pagine-citta.md`). Hub `/software-house/` ("Lavoriamo da remoto con aziende in tutta Italia e in Europa") + pagine città `/software-house/<città>/`, fuori da `/servizi/` (lì ogni slug è un servizio). Solo in italiano: niente hreflang né alternative nella sitemap.
- Pilota: Roma. Poi Milano, Torino, Bologna, Firenze, quindi Triveneto e Lugano/Ticino (prima decidere IVA e valuta per la Svizzera), dopo aver visto i volumi su Keyword Planner.
- Servizio + città dentro la pagina città (sezioni e link alle pagine servizio), non URL separati: pagine `/software-house/roma/gestionale/` solo se Keyword Planner mostra volumi veri.
- Regole: tutto da remoto, unica sede Perugia; niente pagine fotocopia (settori, FAQ e testi diversi per città), niente indirizzi in città né LocalBusiness, niente clienti o numeri inventati, niente tempi di consegna; prezzi "da…" letti da `servizi.js`. Settori di Roma da fonti verificabili (terziario: commercio, servizi alle imprese, attività professionali; polo aerospaziale del Lazio concentrato nell'area di Roma, fatto soprattutto di PMI).
- Sviluppatore in azienda nelle città: su richiesta, solo da remoto, ibrido o in sede; condizioni e trasferte nel preventivo. Formazione AI Act fuori dall'Umbria: solo online.
- JSON-LD città: WebPage (dateModified) + Service con `areaServed` City (dentro regione e Italia), `provider` = `#org` con l'indirizzo di Perugia, `hasOfferCatalog` con i prezzi di partenza + BreadcrumbList + FAQPage. Contenuti in `src/data/citta.js`, componenti `City.astro` e `CityHub.astro`.
- Link: footer della home ("Lavoriamo in tutta Italia"), riga in fondo alle pagine servizio in italiano, llms.txt.
- Testo "Dove" del riquadro In breve (4 lingue): il remoto viene prima ("Lavoriamo da remoto con aziende in tutta Italia e in Europa; sede a Perugia"). Il corso AI Act ha il suo: "Online in diretta in tutta Italia; in presenza solo in Umbria" (campo `where` del servizio).

## 2026-12-09 · Lab AI senza tempi, badge TechBehemoths nella privacy
- Il Lab AI non mostra più settimane né "tempi di massima", né nella demo né nelle bozze generate: il prompt in `lab.mjs` vieta durate e scadenze, le fasi hanno solo nome e risultato. Il riquadro finale dice "Tempi e costi: nel preventivo, dopo l'analisi gratuita" (`l_total`, `l_quote`; tolto `u_weeks`). Stessa correzione nella descrizione del Lab, nei messaggi di attesa, nella FAQ "agenti AI" delle pagine servizio e in llms.txt.
- FAQ comuni a gestionali, e-commerce, agenti AI, migrazioni e app (`DEV_FAQ` in `src/data/services.js`, 4 lingue, anche nel JSON-LD): codice sorgente consegnato al saldo se il cliente lo vuole (si decide nel preventivo; dei nostri componenti non si parla); pagamento di solito 30/40/30, adattabile, solo bonifico o carta, di solito almeno il primo mese di assistenza gratis; server su SiteGround, AWS o del cliente, anche gestito da noi a canone; 3 mesi di correzione gratuita degli errori, poi assistenza 50-250 €/mese senza vincoli annuali, disdetta 30 giorni. Tolte le vecchie FAQ "Cosa succede dopo la consegna?" (gestionale) e "Offrite assistenza continuativa?" (e-commerce), ora coperte.
- Lavoriamo da remoto in tutta Italia e in Europa, non solo a Perugia (Luca, fondamentale): FAQ "Lavorate solo a Perugia?" delle pagine servizio, FAQ della home, introduzioni delle pagine Servizi ed e-commerce/gestionali e llms.txt dicono "Italia ed Europa" in 4 lingue. Dalla pagina Servizi tolti anche i tempi rimasti: titolo "con prezzi chiari", introduzione e schede senza "tempi"; i link dalla home dicono "prezzi e domande". Il corso AI Act resta "online in tutta Italia, in presenza in Umbria" (è legato alla normativa italiana).
- Privacy (4 lingue, aggiornata al 9/12/2026): paragrafo sul badge TechBehemoths caricato da cdn.techbehemoths.com, con TechBehemoths come titolare autonomo e base giuridica nel legittimo interesse (`priv_share_tb`).

## 2026-12-09 · Niente tempi di consegna, area servita europea, badge TechBehemoths
- Tolti tutti i tempi ("circa 2 mesi", "circa 1 mese") dalle pagine servizio in 4 lingue e da llms.txt: i tempi si scrivono nel preventivo dopo l'analisi. Il box prezzi "Tempi" dice "nel preventivo"; le FAQ "Quanto tempo serve?" spiegano da cosa dipende.
- areaServed (home e pagine servizio): Italia, Svizzera, Germania, Paesi Bassi, Belgio, Francia (`AREA_SERVED` in `src/lib/site.js`). Testo "Dove" del riquadro In breve: Italia ed Europa, anche da remoto. Obiettivo: clienti ovunque, non solo Perugia.
- Badge di verifica TechBehemoths nel footer della home; `https://cdn.techbehemoths.com` aggiunto a img-src nella CSP.

## 2026-12-04 · Immagini di anteprima per lingua e LinkedIn
- Immagini Open Graph rifatte con il titolo attuale, una per lingua: `public/og/home-it|en|fr|de.png` (1200×630). `Base.astro` usa quella della lingua della pagina. `home.png` resta (copia di quella italiana) per le anteprime già salvate altrove.
- LinkedIn (`LINKEDIN` in `src/lib/site.js`): link nel footer di home, pagina Servizi e pagine servizio, e in `sameAs` dei dati strutturati.

## 2026-12-03 · "In breve" e data di aggiornamento nelle pagine servizio
- Sotto i bottoni dell'hero: riquadro "In breve" (Cosa / Prezzo / Dove) in tutte le lingue. È la risposta diretta che Bing, Copilot e Google citano più volentieri.
- "Aggiornato il …" visibile + nodo WebPage con `dateModified` nel JSON-LD. Le date stanno in `UPDATED` di `src/data/services.js`: aggiornarle quando si cambia il testo di una pagina (non a ogni build, altrimenti la data perde valore).
- `SAME_AS` in `src/lib/site.js`: profili ufficiali esterni (LinkedIn, Google Business...) messi nei dati strutturati dell'azienda. Solo profili reali.

## 2026-12-03 · IndexNow per Bing
- Plugin locale `netlify/plugins/indexnow`: dopo ogni deploy di produzione su arelgroup.it invia a IndexNow solo le pagine nuove o cambiate (confronta le impronte con `/indexnow.json` del deploy precedente). Anteprime e branch non inviano nulla.
- Chiave pubblica in `public/<chiave>.txt` (non è un segreto). Se si cambia la chiave, cambiarla anche nel plugin.
- Google non usa IndexNow: per Google restano sitemap e Search Console.

## 2026-11-16 · Copy "chiarezza" approvato dal titolare
- Titolo home nuovo: "Il software su misura / per come lavora la tua azienda." (via "Porta un'idea."); sottotitolo con gestionali, app e AI per chi ha un'azienda e per chi la sta avviando.
- "Forward Deployed Engineer" non si usa più nei testi visibili: diventa "Sviluppatore in azienda" (EN "Developer inside your company", FR "Développeur dans votre entreprise", DE "Entwickler in Ihrem Unternehmen"). Resta solo in `knowsAbout` del JSON-LD, in `llms.txt` tra parentesi e nel prompt del Lab.
- Il risultato del Lab AI è la "prima bozza" (non più "prima lettura"); EN "first draft", FR "première ébauche", DE resta "Ersteinschätzung".
- FAQ della home con prezzi indicativi IVA esclusa: gestionale 3.500-20.000 €, app 2.000-10.000 €, assistente AI 1.500-5.000 €, uguali in tutte le lingue.
- Pagine servizio in italiano tutte al "tu", come la home. Le domande delle FAQ scritte dal punto di vista del visitatore ("Lavorate solo a Perugia?") restano al "voi" perché si rivolgono ad Arel.

## 2026-10-22 · Pagine servizio e traduzioni
- 6 pagine servizio + pagina "Servizi" (`/servizi/`). Prezzi reali IVA esclusa, FAQ identiche nel JSON-LD.
- WooCommerce e PrestaShop stanno in "Sviluppo e-commerce" (niente pagine per piattaforma, per non farle concorrere su Google). `/servizi/sviluppo-woocommerce/` fa 301 lì.
- Traduzioni in EN, FR e DE con indirizzi nella loro lingua: `/en/services/...`, `/fr/services/...`, `/de/leistungen/...`. Il tedesco c'è per coerenza e indicizzazione: ogni pagina e la panoramica dicono che lavoriamo in italiano, inglese e francese. Hreflang espliciti nelle pagine (prop `alt` di Base) e nella sitemap (`serialize` in astro.config.mjs).
- Contenuti: `src/data/servizi.js` (it), `services-en.js`, `services-fr.js`, `services-de.js`; testi comuni e percorsi in `services.js`.

## 2026-10-08 · Sito in 4 lingue indicizzabili (IT, EN, FR, DE)
Prima IT/EN si alternavano via JavaScript sullo stesso URL: Google vedeva solo l'italiano. Ora ogni lingua ha la sua pagina (`/`, `/en/`, `/fr/`, `/de/` e le rispettive privacy), con testi già nell'HTML, canonical verso se stessa, hreflang reciproci + x-default verso `/`, og:locale e JSON-LD tradotti (FAQ identiche a quelle visibili), sitemap con le alternative di lingua. Il dizionario sta in `src/i18n/strings.js`: al build genera le pagine, al client arrivano solo le stringhe dinamiche della lingua della pagina (niente bundle con 4 lingue). Selettore lingua con `<details>` nativo, nessun redirect automatico. La funzione del Lab accetta solo it/en/fr/de. Traduzioni FR ("vous") e DE ("Sie") scritte da madrelingua AI e da far rileggere; termini scelti: FR "analyse gratuite", "première lecture", "Lab IA"; DE "kostenlose Analyse", "Ersteinschätzung", "KI-Lab", "ERP" per gestionale. Rimosso il salvataggio della lingua nel browser (privacy aggiornata: nessun cookie né memoria locale). 404 unica, in italiano con i link alle altre lingue.

## 2026-10-08 · Spazio tra "rt" e "ft" nei titoli grandi
In Montserrat 800 con letter-spacing negativo le coppie "rt" e "ft" si toccano ("Porta", "software", "partire"); ridurre il letter-spacing di tutto il titolo non basta. `kern()` in `site.js` avvolge la r/f seguita da t in `<span class="kp">` (margin-right .065em) dentro `.hero-title`, `.h2`, `.cta-title`, dopo ogni `applyLang()`. L'HTML statico ha già gli stessi span, quindi al caricamento non si sposta nulla (CLS invariato). Testi I18N non toccati. A capo dei titoli identici a 360, 390 e 1440 px, in italiano e in inglese.

## 2026-10-01 · Copy v3: mix tra v1 e v2
Dopo la revisione del titolare: hero "Porta un'idea. / Noi creiamo il software che la fa funzionare." con il sottotitolo della v1; Soluzioni a 4 schede (via la scheda e-commerce, il Forward Deployed Engineer prende il suo posto); Problemi con i testi v2 e ogni frase su una riga propria; CTA finale con titolo della v1 ("La tua idea merita un progetto vero.") e modulo compatto su due colonne, in una sola schermata. Restano: analisi gratuita come CTA, prima lettura del Lab, Metodo e FAQ della v2.

## 2026-10-01 · Copy v2: obiettivo "analisi gratuita"
Il copy v1 è stato bocciato: "progetto gratis" fuorviante, problemi generici, CTA senza senso. Metodo nuovo: brief strategico (docs nel progetto AREL: `sito/brief-copy-home.md`), copywriter in parallelo per sezione, revisione di un "titolare scettico", approvazione del titolare. Decisioni: unico obiettivo della pagina = richiesta di **analisi gratuita** (30 minuti con uno sviluppatore; gratis solo l'analisi, mai lo sviluppo). Target: PMI con processi a mano, aziende che vogliono l'AI, chi ha un'idea di prodotto. Il Lab AI produce una **prima lettura** e porta all'analisi. Pannello Problemi con titolo, costo, 3 esempi e CTA per scheda (analisi o Lab). Nuovo modulo Netlify `analisi` nella CTA finale, precompilato dalle schede. Struttura e ordine delle sezioni invariati.

## 2026-10-01 · Nuovo copy prima del lancio
Core business dichiarato: sviluppo software su misura e AI (eyebrow, sottotitolo, meta, JSON-LD, llms.txt). Nuovo servizio **Forward Deployed Engineer**: quinta scheda in Soluzioni (a tutta larghezza da tablet in su, quinta slide su mobile), nuova FAQ, voce nel footer. La parola "blueprint" non si usa più: diventa "piano di progetto" (anche nel prompt del Lab, che vieta il termine; il nome interno dell'azione API resta `blueprint`). Tolti i riquadri di avvertenza (nota sotto gli step del Lab e disclaimer sotto il risultato); resta solo la riga breve sui dati personali, utile per la privacy. Struttura della pagina invariata.

## 2026-10-01 · Passaggio ad Astro
Il sito passa da HTML scritto a mano ad Astro (output statico, nessun JavaScript aggiunto). Motivi: le pagine servizio della fase SEO usano lo stesso layout e gli stessi meta; sitemap generata da sola; CSS in pagina (niente richiesta che blocca il rendering) e JS minificato con hash (cache di un anno). Aspetto identico (confronto pixel per pixel). Lighthouse mobile in locale: da 97-98 a 99, LCP da circa 2,3 a 1,7 s. L'indicizzazione è automatica: `index` solo in produzione sul dominio arelgroup.it. URL privacy da `/privacy.html` a `/privacy/` con redirect 301.

## 2026-09-30 · Marchio 3D senza three.js
La A animata ora usa WebGL scritto a mano (circa 10 KB) invece di three.js (600 KB, 150 KB compressi): niente download né parsing della libreria, shader compilati fuori dal thread principale. Dal primo tocco alla A animata: da circa 3,9 s a 1,9 s in un test mobile rallentato. La A statica iniziale è fatta di particelle come quella 3D, con stessa forma e posizione, e l'animazione parte già formata: il passaggio non si vede. L'avvio automatico resta a 4,5 s: anticiparlo (provato a 1-1,2 s) fa scendere PageSpeed mobile, perché senza GPU la creazione del contesto WebGL blocca la pagina per circa 2 s.

## 2026-09-24 · Fornitore AI gratuito per partire: Groq
Per ora nessun costo: Groq (piano gratuito, nessuna carta) con gpt-oss-20b per le domande e gpt-oss-120b per il blueprint, modalità JSON e ragionamento "low". La funzione supporta anche Gemini e Claude: si cambia fornitore con una variabile, senza toccare il codice. Si valuta il passaggio a Claude quando il Lab porta contatti reali.

## 2026-09-24 · Sito statico + Netlify Functions per l'anteprima
Home in HTML/CSS/JS senza build, deploy su Netlify da GitHub. Veloce da pubblicare e da modificare. La scelta dello stack definitivo per le pagine dinamiche (Next.js consigliato) è rimandata alla fase 2 SEO.

## 2026-09-24 · Lab AI: protezioni anti-abuso
Prima scelta di fornitore: Claude (Haiku 4.5 per le domande, Sonnet 5 per il blueprint), poi sostituito da Groq gratuito per partire (vedi sopra). Chiave solo nelle variabili di Netlify. Prompt solo lato server. Protezioni: origine, validazione, filtro gratuito anti-manipolazione, filtro di pertinenza con il modello economico prima del blueprint, limiti per IP e globali in Netlify Blobs, max_tokens bassi, fail-closed se i limiti non sono disponibili. Con un fornitore a pagamento: tetto di spesa sulla sua console.

## 2026-09-24 · Lead via Netlify Forms
Modulo `brief` (nome, email, telefono facoltativo, consenso) con honeypot e filtro spam di Netlify; notifica email. Nessun database da gestire. Gratuito entro la soglia del piano.

## 2026-09-24 · Non indicizzato fino al lancio
Meta `noindex` + header `X-Robots-Tag`: Google non memorizza segnaposto e contenuti provvisori. `robots.txt` resta aperto, così Google può leggere il `noindex`.

## 2026-09-24 · Font e librerie self-hosted, 3D differito
Niente Google Fonts né CDN esterni: meno richieste, CSP stretta, niente dipendenze da terzi. Font di fallback con metriche misurate (CLS 0). three.js caricato al primo tocco/scroll con il marchio statico al suo posto (TBT ~0).

## 2026-09-23 · Identità e tono
Colori e font dal logo (blu #1E3A6E, Montserrat). Tecnologico ma non "hacker". Mobile first, niente muri di testo. Copy centrato su cosa ottiene il visitatore.
