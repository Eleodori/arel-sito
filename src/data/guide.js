// Guide informative (solo italiano): /guide/ e /guide/<slug>/. Testi verificati su fonti il 14/12/2026
// (Digital Omnibus Reg. UE 2026/1744, D.Lgs. 179/2026, calendario Commissione UE). Aggiornare `updated` quando si cambia il testo.
// Ogni guida porta al servizio collegato (`service`): niente prezzi o promesse diversi da quelli della pagina servizio.

export const GUIDE_HUB = '/guide/';
export const guidePath = (g) => GUIDE_HUB + g.slug + '/';

export const GUIDE_HUB_PAGE = {
  updated: '2026-12-14',
  name: 'Guide',
  title: 'Guide pratiche su AI e software per aziende · Arel Group',
  description: 'Guide pratiche di Arel Group per le aziende: obblighi dell’AI Act, intelligenza artificiale e software su misura, spiegati in modo semplice.',
  h1: ['Guide pratiche', 'su AI e software per aziende.'],
  lead: 'Spieghiamo in modo semplice le regole e le scelte tecniche che riguardano le aziende, con fonti e date verificate.',
};

export const GUIDES = [
  {
    slug: 'obbligo-formazione-ai-act',
    name: 'Obbligo di formazione AI Act',
    service: 'formazione-ai-act',
    published: '2026-12-14',
    updated: '2026-12-14',
    title: 'Obbligo di formazione AI Act: guida per aziende · Arel Group',
    description: 'Cosa chiede l’art. 4 dell’AI Act dopo il Digital Omnibus, cosa aggiunge il D.Lgs. 179/2026, chi formare e come dimostrarlo. Guida aggiornata.',
    card: 'Cosa chiede l’art. 4 dopo il Digital Omnibus, cosa aggiunge il D.Lgs. 179/2026 e come metterti in regola in 5 passi.',
    eyebrow: 'Guida · AI Act',
    h1: ['Obbligo di formazione AI Act:', 'cosa deve fare la tua azienda.'],
    lead: 'Se in azienda qualcuno usa ChatGPT, Copilot o un altro strumento di intelligenza artificiale per lavoro, l’AI Act ti chiede di formarlo. Qui trovi cosa dice la legge dopo il Digital Omnibus, cosa aggiunge l’Italia e come metterti in regola senza complicarti la vita.',
    brief: [
      ['Chi', 'Ogni azienda che usa l’AI per lavoro (deployer) o la sviluppa (fornitore), di qualsiasi dimensione.'],
      ['Cosa', 'Misure per sviluppare le competenze sull’AI del personale, proporzionate a ruoli e strumenti.'],
      ['Da quando', 'Dal 2 febbraio 2025; testo riscritto dal Digital Omnibus, in vigore dal 27 luglio 2026.'],
      ['Prova', 'Un registro della formazione. Nessun certificato obbligatorio.'],
    ],
    sections: [
      {
        title: 'Cosa dice l’articolo 4, oggi',
        text: 'L’articolo 4 del Regolamento (UE) 2024/1689, l’AI Act, si applica dal 2 febbraio 2025. Il Digital Omnibus, Regolamento (UE) 2026/1744 in vigore dal 27 luglio 2026, lo ha riscritto: fornitori e deployer adottano misure per sostenere lo sviluppo dell’alfabetizzazione sull’AI del proprio personale.',
        items: [
          'È un obbligo di mezzi: non devi garantire un livello minimo di competenza per ogni persona, ma devi fare formazione e poterlo dimostrare.',
          'Le misure sono proporzionate: contano le conoscenze delle persone, il loro ruolo, gli strumenti che usano e su chi ricadono i risultati.',
          'Vale anche per chi usa strumenti pronti come ChatGPT, Copilot o Gemini: in quel caso l’azienda è un deployer.',
          'Riguarda il personale e chi usa l’AI per conto dell’azienda, collaboratori esterni compresi.',
        ],
      },
      {
        title: 'Cosa aggiunge l’Italia',
        text: 'La Legge 23 settembre 2025, n. 132 e il D.Lgs. 7 ottobre 2026, n. 179, in vigore dal 23 ottobre 2026, adeguano l’ordinamento italiano all’AI Act.',
        items: [
          'Art. 42 del D.Lgs. 179/2026: l’uso dell’AI sul lavoro entra nella valutazione dei rischi dell’art. 28 del D.Lgs. 81/2008, quindi nel DVR, e il datore di lavoro forma i lavoratori sui rischi specifici degli strumenti AI e sulle misure adottate.',
          'Controlli: AgID è l’autorità di notifica, ACN l’autorità di vigilanza del mercato e il punto di contatto unico; Banca d’Italia, CONSOB, IVASS e Garante privacy vigilano nei loro settori.',
          'Professionisti iscritti agli Ordini: entro il 23 aprile 2027 gli Ordini inseriscono l’alfabetizzazione sull’AI nella formazione continua.',
        ],
      },
    ],
    stepsTitle: 'Come metterti in regola, in 5 passi',
    steps: [
      ['Fai l’inventario degli strumenti AI', 'Quali strumenti si usano davvero, reparto per reparto, comprese le app che i dipendenti hanno attivato da soli.'],
      ['Dividi le persone per ruolo', 'Chi usa l’AI ogni giorno, chi la usa ogni tanto, chi sceglie gli strumenti: ogni gruppo ha bisogno di contenuti diversi.'],
      ['Forma in modo proporzionato', 'Per chi scrive testi con l’AI può bastare mezza giornata; chi la usa su dati dei clienti o su decisioni che riguardano persone ha bisogno di più.'],
      ['Scrivi una policy AI aziendale', 'Regole semplici: quali strumenti sono ammessi, quali dati non inserire mai, chi controlla i risultati. Per la parte sui rischi coinvolgi l’RSPP: va nel DVR.'],
      ['Documenta e aggiorna', 'Registro della formazione (chi, quando, su cosa), attestati e mappa degli strumenti. Si aggiorna quando entra uno strumento nuovo o una persona nuova.'],
    ],
    timelineTitle: 'Le date da ricordare',
    timeline: [
      ['2 febbraio 2025', 'Si applica l’articolo 4 dell’AI Act.'],
      ['27 luglio 2026', 'Entra in vigore il Digital Omnibus: l’art. 4 diventa un obbligo di mezzi.'],
      ['23 ottobre 2026', 'Entra in vigore il D.Lgs. 179/2026: AI nel DVR e formazione sui rischi.'],
      ['23 aprile 2027', 'Gli Ordini professionali inseriscono l’AI nella formazione continua.'],
      ['2 dicembre 2027', 'Si applicano le regole sui sistemi ad alto rischio dell’allegato III, come quelli per la selezione del personale: la supervisione va affidata a persone formate.'],
      ['2 agosto 2028', 'Si applicano le regole sui sistemi ad alto rischio integrati in prodotti (allegato I).'],
    ],
    risk: {
      title: 'Cosa rischi se non formi il personale',
      text: 'L’articolo 4 non è tra le norme che l’AI Act punisce direttamente con le sanzioni dell’articolo 99. Non formare il personale però costa lo stesso:',
      items: [
        'se un errore dell’AI causa un danno, la mancata formazione pesa sulla valutazione della diligenza dell’azienda;',
        'per i sistemi ad alto rischio, dal 2 dicembre 2027 la supervisione da parte di persone formate è un obbligo con sanzioni (art. 26 dell’AI Act);',
        'la formazione sui rischi dell’art. 42 del D.Lgs. 179/2026 rientra negli obblighi di sicurezza sul lavoro;',
        'senza regole, i dati dei clienti e i segreti aziendali finiscono in strumenti esterni.',
      ],
    },
    faq: [
      ['Il Digital Omnibus ha cancellato l’obbligo di formazione?', 'No. Lo ha riscritto: dal 27 luglio 2026 l’articolo 4 è un obbligo di mezzi. Non serve garantire un livello minimo di competenza, ma l’azienda deve formare le persone e poterlo dimostrare.'],
      ['Anche una piccola azienda deve formare il personale?', 'Sì. L’articolo 4 non fa eccezioni per dimensione: conta se l’azienda usa l’AI per lavoro. Le misure però sono proporzionate: in una PMI possono bastare un corso breve, una policy semplice e un registro.'],
      ['Se usiamo solo ChatGPT, vale lo stesso?', 'Sì. Chi usa uno strumento pronto per lavoro è un deployer e rientra nell’articolo 4. La formazione si concentra su come usarlo bene, quali dati non inserire e come controllare le risposte.'],
      ['Serve un certificato o un ente accreditato?', 'No. La legge non prevede certificati, esami o enti accreditati per l’articolo 4. Secondo la Commissione europea basta un registro interno delle formazioni e delle iniziative svolte, con attestati di partecipazione.'],
      ['Quante ore di formazione servono?', 'La legge non fissa un minimo. Si sceglie in base a quante persone usano l’AI, a quanto la usano e su quali dati: per molti ruoli bastano mezza giornata o una giornata, più aggiornamenti quando cambiano gli strumenti.'],
      ['La formazione si può finanziare?', 'Spesso sì: i fondi interprofessionali come Fondimpresa finanziano la formazione dei dipendenti, anche sull’intelligenza artificiale. Le regole cambiano da avviso ad avviso.'],
    ],
    sources: [
      ['Commissione europea: entra in vigore l’Omnibus sull’AI (date di applicazione)', 'https://digital-strategy.ec.europa.eu/it/news/ai-omnibus-enters-force'],
      ['AI Act Service Desk: articolo 4, alfabetizzazione in materia di IA', 'https://ai-act-service-desk.ec.europa.eu/it/ai-act/article-4'],
      ['D.Lgs. 7 ottobre 2026, n. 179 (GU n. 234 dell’8 ottobre 2026)', ''],
      ['Regolamento (UE) 2026/1744 dell’8 luglio 2026 (GU UE L del 24 luglio 2026)', ''],
    ],
    cta: ['Mettiti in regola con un corso pratico.', 'Il nostro corso AI Act per aziende copre l’articolo 4 e dà la base per l’art. 42: mezza giornata o giornata intera, online in tutta Italia o in presenza in Umbria, con attestati e registro della formazione.'],
  },
];
