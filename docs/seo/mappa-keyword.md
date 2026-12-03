# Mappa parole chiave → pagine

Aggiornata il 21/10/2026 con i volumi di Google Ads Keyword Planner (Italia, italiano, ott 2025 – set 2026, file `volumi-keyword.csv`). Senza campagne attive Google mostra solo fasce: 5000 = 1K–10K ricerche/mese, 500 = 100–1K, 50 = 10–100, vuoto = meno di 10 o dati insufficienti.

Mercato: **tutta Italia, lavoro da remoto**. Niente pagine per città. Prima in italiano; EN/FR quando le pagine IT funzionano (DE no: non lavoriamo in tedesco).

## Cosa dicono i volumi

| Fascia | Keyword | Dove |
|---|---|---|
| 1K–10K | software house | Home (generica, molto contesa) |
| 100–1K | software su misura · sviluppo e-commerce · agenzia amazon | Home · `/servizi/sviluppo-ecommerce/` · `/servizi/gestione-amazon/` |
| 10–100 | gestionale su misura, gestionale personalizzato, sviluppo gestionale, software gestionale su misura, sviluppo software gestionale (CPC fino a 14 €) | `/servizi/gestionale-su-misura/` |
| 10–100 | sviluppo / programmatore / assistenza WooCommerce, WooCommerce B2B, sincronizzare WooCommerce con Amazon, seo WooCommerce, fatturazione elettronica WooCommerce | `/servizi/sviluppo-ecommerce/` (sezione WooCommerce) |
| 10–100 | sviluppo / programmatore / agenzia / assistenza PrestaShop, PrestaShop + gestionale / Danea / eBay (CPC fino a 13 €) | `/servizi/sviluppo-ecommerce/` (sezione PrestaShop) |
| 10–100 | migrazione Magento→WooCommerce, Magento→PrestaShop, WooCommerce↔PrestaShop | `/servizi/migrazione-ecommerce/` |
| 10–100 | agenti AI per aziende, quanto costa un agente AI, automazione processi aziendali, automazioni n8n | `/servizi/agenti-ai-automazioni/` |
| 10–100 | sviluppo app su misura, app iOS e Android, app aziendali (CPC fino a 17 €) | `/servizi/sviluppo-app/` |
| 10–100 | consulente amazon, gestione account amazon | `/servizi/gestione-amazon/` |
| < 10 | listini fornitori, portale B2B, plugin WooCommerce, da Excel a gestionale, manutenzione, integrazioni specifiche (Mexal, TeamSystem, ManoMano, Zalando) | Sezioni e casi dentro le pagine sopra, non pagine a sé |

## Ondata 1 (in ordine)

Decisione del 21/10/2026: WooCommerce e PrestaShop non hanno pagine separate. Stanno dentro la pagina ombrello "Sviluppo e-commerce" (keyword più cercata, 100–1K), con sezioni e FAQ per ciascuna piattaforma. Pagine per piattaforma solo se Search Console mostra domanda specifica.

| # | URL | Stato |
|---|---|---|
| 1 | `/servizi/gestionale-su-misura/` | fatta (21/10/2026) |
| 2 | `/servizi/sviluppo-ecommerce/` | fatta (21/10/2026): WooCommerce + PrestaShop, esempio WC Smart Search. Il vecchio `/servizi/sviluppo-woocommerce/` fa 301 qui |
| 3 | `/servizi/gestione-amazon/` | fatta (22/10/2026): gestione Ads inclusa nel canone |
| 4 | `/servizi/agenti-ai-automazioni/` | fatta (22/10/2026): esempio Lab AI, costi AI a parte |
| 5 | `/servizi/migrazione-ecommerce/` | fatta (22/10/2026) |
| 6 | `/servizi/sviluppo-app/` | fatta (22/10/2026): punto di forza web app e PWA |
| 7 | `/servizi/formazione-ai-act/` | fatta (03/12/2026), solo italiano: corso art. 4 AI Act + D.Lgs. 179/2026. Keyword: formazione AI Act, corso AI Act aziende, formazione obbligatoria intelligenza artificiale, alfabetizzazione IA |

## Pagina Servizi e traduzioni (22/10/2026)

- `/servizi/` elenca le 6 pagine con il prezzo di partenza; in inglese `/en/services/`, in francese `/fr/services/`.
- Pagine servizio tradotte in EN, FR e DE con indirizzi nella loro lingua (es. `/en/services/custom-management-software/`, `/fr/services/logiciel-de-gestion-sur-mesure/`, `/de/leistungen/massgeschneiderte-unternehmenssoftware/`). In DE ogni pagina dice che lavoriamo in italiano, inglese e francese.
- Testi EN/FR/DE da far rivedere a un madrelingua (contenuti in `src/data/services-en.js`, `services-fr.js`, `services-de.js`).

## Prezzi di Arel (forniti da Luca il 21/10/2026, tutti IVA esclusa)

| Servizio | Da | A | Tempi |
|---|---|---|---|
| Gestionale su misura | 3.500 € | 20.000 € | 2 mesi |
| E-commerce (WooCommerce o PrestaShop) | 3.000 € | 9.000 € | 2 mesi |
| Sito vetrina (solo su Google Business, non sul sito) | 600 € | — | — |
| Formazione AI Act online (mezza giornata / giornata intera, a persona, 3-8 partecipanti) | 60 € | 110 € | — |
| Formazione AI Act in presenza, solo Umbria | +25% | | |
| Modulo PrestaShop su misura | 150 € | 1.000 € | 1 mese |
| Integrazione e-commerce ↔ gestionale o Amazon | 500 € | 2.000 € | 1 mese |
| Gestione Amazon (canone mensile) | 150 € | 500 € | — |
| Agente AI / automazione | 1.500 € | 5.000 € | 2 mesi |
| Migrazione e-commerce | 1.000 € | 3.500 € | 2 mesi |
| App su misura | 2.000 € | 10.000 € | 2 mesi |
| Assistenza / manutenzione (canone mensile) | 50 € | 250 € | — |

## Da non presidiare

Prodotti pronti ("software gestione magazzino", "software gestionale per aziende"), classifiche "migliori software house", "quanto costa vendere su Amazon", "consulenza informatica aziende" (assistenza PC), "consulente Excel/VBA" puro.

## Regole per ogni pagina

- H1 = beneficio + keyword; prima frase = definizione chiara e citabile dalle AI.
- Una keyword principale per URL, niente sovrapposizioni tra pagine.
- Sezione "Quanto costa" con le forchette vere di Arel (tabella sopra), tempi indicativi e cosa fa variare il prezzo.
- 4-6 FAQ reali (schema FAQPage), link a 2-3 servizi correlati, al caso studio e al Lab AI precompilato.
