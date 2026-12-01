// Italiano / English for the whole interface. The app's texts are written in English; this layer swaps every known
// interface string for its Italian version when Italian is chosen, and back. The assistant's answers and the official
// content are already in Italian. Italian by default for Italian browsers; the choice stays in this browser.
const IT = {
  '· sample data': '· dati di esempio', 'days': 'giorni', 'Eight official stops, from the first studies to your doctor.': 'Otto tappe ufficiali, dai primi studi al tuo medico.',
  // sections and navigation
  'Your Treatment': 'La tua cura', 'Clinical Trials': 'Studi clinici', 'Protection': 'Protezione', 'Ask': 'Domande', 'Buy Safely': 'Compra sicuro',
  'Sections': 'Sezioni', 'Add your illness': 'Aggiungi la tua malattia', 'Illness:': 'Malattia:', 'Close': 'Chiudi', 'Back': 'Indietro',
  'Reload': 'Ricarica', 'Continue': 'Continua', 'Details': 'Dettagli', 'Edit': 'Modifica', 'Save': 'Salva', 'Done': 'Fine', 'Cancel': 'Annulla',
  'More': 'Altro', 'Send': 'Invia', 'Demo': 'Demo',
  // website
  'For patients and families in Italy': 'Per pazienti e famiglie in Italia',
  "Where is the medicine you're waiting for?": 'A che punto è il farmaco che aspetti?',
  'Follow a new treatment from the studies to your doctor, find where your illness is studied, and buy medicines online only from authorised sellers. In plain words, from official sources.':
    'Segui una cura nuova dagli studi fino al tuo medico, scopri dove si studia la tua malattia e compra farmaci online solo da venditori autorizzati. In parole semplici, da fonti ufficiali.',
  'Find clinical trials': 'Trova gli studi clinici', 'Ask a question': 'Fai una domanda',
  'days since Europe approved it': "giorni da quando l'Europa l'ha approvato", 'Now at': 'Ora a', 'Usual wait in Italy': 'Attesa tipica in Italia',
  'EU approval': 'Approvazione UE', 'See every step and what to do meanwhile': 'Vedi tutte le tappe e cosa fare intanto',
  'The road of a new medicine': 'La strada di un farmaco nuovo', 'Meanwhile, with your doctor': 'Intanto, con il tuo medico',
  'Copy the questions': 'Copia le domande', 'Clinical trials near you': 'Studi clinici vicino a te', 'Open the map': 'Apri la mappa',
  'Buying online?': 'Compri online?', 'Check a site': 'Controlla un sito', 'Ask FarmacoSicuro': 'Chiedi a FarmacoSicuro',
  'Prescription medicines are never sold online in Italy. Check a shop or an ad against the official list first.':
    "In Italia i farmaci con ricetta non si vendono mai online. Prima controlla il negozio o l'annuncio nell'elenco ufficiale.",
  'Short answers from official sources, with the source. It never diagnoses and never tells you to take or stop a medicine.':
    'Risposte brevi da fonti ufficiali, con la fonte. Non fa diagnosi e non dice mai di prendere o sospendere un farmaco.',
  'Tell us the illness and see where it is studied, in Italy first.': 'Dicci la malattia e vedi dove si studia, prima in Italia.',
  "Where your illness is studied, from ClinicalTrials.gov, the public registry: Italy first, with a message for your doctor with each study's code. Whether a study is right for you is your doctor's decision.":
    'Dove si studia la tua malattia, dal registro pubblico ClinicalTrials.gov: prima in Italia, con un messaggio per il tuo medico con il codice di ogni studio. Se uno studio fa per te lo decide il tuo medico.',
  'Questions about new treatments, clinical studies, waiting times, buying online or the nearest pharmacy. Answers come from official sources; your doctor always has the last word.':
    "Domande su cure nuove, studi clinici, tempi di attesa, acquisti online o la farmacia più vicina. Le risposte vengono da fonti ufficiali; l'ultima parola è sempre del tuo medico.",
  'Buy Medicines Online Safely': 'Comprare farmaci online in sicurezza',
  "In Italy, prescription medicines are never sold online. Check any shop or ad against the Ministry of Health's list of authorised sellers before you buy, and report illegal ones to AIFA.":
    "In Italia i farmaci con ricetta non si vendono mai online. Prima di comprare controlla negozi e annunci nell'elenco dei venditori autorizzati del Ministero della Salute, e segnala quelli illegali ad AIFA.",
  'Sources: EMA, AIFA, Ministry of Health open data, ClinicalTrials.gov, CTIS. Nothing you type leaves your device, except an illness\'s English name sent to the public registries.':
    'Fonti: EMA, AIFA, dati aperti del Ministero della Salute, ClinicalTrials.gov, CTIS. Niente di quello che scrivi lascia il tuo dispositivo, tranne il nome inglese di una malattia inviato ai registri pubblici.',
  'Call 112': 'Chiama il 112',
  'Not sure? Ask your pharmacist or doctor. In an emergency, call 112.': 'Hai dubbi? Chiedi al farmacista o al medico. In emergenza chiama il 112.',
  // treatment and journey
  'Now At': 'Ora a', 'Usual Wait': 'Attesa tipica', 'EU Approval': 'Approvazione UE', 'Not Yet': 'Non ancora', 'Waiting Time': 'Tempo di attesa',
  'The Official Stops': 'Le tappe ufficiali', 'Meanwhile': 'Intanto', 'The questions are in Italian, ready for your doctor.': 'Le domande sono pronte per il tuo medico.',
  'Your Illness': 'La tua malattia', 'For Your Illness': 'Per la tua malattia', "Where It's Studied": 'Dove si studia', 'Authorised Treatments': 'Cure autorizzate',
  'Where Care Is in Italy': 'Dove ci si cura in Italia', 'European Approval': 'Approvazione europea', 'Days Since': 'Giorni trascorsi',
  'Usual Wait in Italy': 'Attesa tipica in Italia', 'Sample Data': 'Dati di esempio', 'sample data': 'dati di esempio',
  'Studies': 'Studi', 'In Clinical Studies': 'Negli studi clinici', 'The treatment is still being studied: volunteers try it, under strict rules.': 'La cura è ancora in studio: la provano persone volontarie, con regole severe.',
  'Europe': 'Europa', 'Under Review in Europe': "All'esame in Europa", 'European experts are checking the results of the studies.': 'Gli esperti europei controllano i risultati degli studi.',
  'Italy': 'Italia', 'Under Review in Italy': "All'esame in Italia", 'Europe has approved it. Now Italy decides whether the health service pays for it.': "L'Europa l'ha approvata. Ora l'Italia decide se il Servizio sanitario la paga.",
  'Available': 'Disponibile', 'Available in Italy': 'Disponibile in Italia', "Italy said yes. Now it reaches hospitals: ask your doctor whether it's right for you.": "L'Italia ha detto sì. Ora arriva negli ospedali: chiedi al tuo medico se fa per te.",
  'Clinical Studies': 'Studi clinici', 'The treatment is tried on people, in three phases and under strict rules.': 'La cura viene provata sulle persone, in tre fasi e con regole severe.',
  'European Review': 'Valutazione europea', 'The European Medicines Agency checks the results of the studies.': "L'Agenzia europea per i medicinali controlla i risultati degli studi.",
  'The European Commission authorises the medicine. The count of days starts here.': 'La Commissione europea autorizza il farmaco. Da qui parte il conto dei giorni.',
  'AIFA Review': 'Valutazione AIFA', 'AIFA decides whether and how the national health service pays for it.': 'AIFA decide se e come il Servizio sanitario nazionale lo paga.',
  "AIFA's decision is published, and the medicine joins the list of the ones paid for.": 'La decisione di AIFA viene pubblicata e il farmaco entra nella lista di quelli pagati.',
  'Region': 'Regione', 'Your Region': 'La tua Regione', "The Region and its hospitals organise where and how it's given.": 'La Regione e i suoi ospedali organizzano dove e come viene dato.',
  'Centre': 'Centro', 'Authorised Centre': 'Centro autorizzato', 'For some treatments, only certain centres can prescribe them.': 'Per alcune cure, solo certi centri possono prescriverle.',
  'Doctor': 'Medico', 'Your Doctor': 'Il tuo medico', "You talk to your doctor, who tells you whether it's right for you.": 'Ne parli con il tuo medico, che ti dice se fa per te.',
  'Talk to your doctor. They know your history, and whether there are open clinical trials or other routes the law provides.':
    'Parlane con il tuo medico. Conosce la tua storia e sa se ci sono studi clinici aperti o altre strade previste dalla legge.',
  "Add your illness, as your doctor names it, to see where it's studied and where it's looked after in Italy.":
    'Aggiungi la tua malattia, come la chiama il tuo medico, per vedere dove si studia e dove ci si cura in Italia.',
  'Searching the official registries…': 'Cerco nei registri ufficiali…',
  "A clinical trial is the legal way to try a new treatment. Whether one is right for you is up to your doctor, with the study's centre.":
    'Uno studio clinico è il modo legale per provare una cura nuova. Se uno studio fa per te lo decide il tuo medico, con il centro dello studio.',
  // assistant
  'What can I help you with?': 'Come posso aiutarti?', 'Good Morning!': 'Buongiorno!', 'Good Afternoon!': 'Buon pomeriggio!', 'Good Evening!': 'Buonasera!',
  'Thinking…': 'Ci penso…', 'On-Device AI': 'AI sul dispositivo', 'Official Sources': 'Fonti ufficiali', 'Waiting Times': 'Tempi di attesa',
  'Buying Online': 'Acquisti online', 'Nearby Pharmacy': 'Farmacia vicina', 'Joining a Trial': 'Partecipare a uno studio', 'Pharmacies Near Me': 'Farmacie vicino a me',
  'New Conversation': 'Nuova conversazione', 'Ask anything…': 'Chiedi qualsiasi cosa…', 'See on the Map': 'Vedi sulla mappa', 'Farmacia': 'Farmacia',
  // trials
  'Search an Illness': 'Cerca una malattia', 'Illness, such as sclerosi multipla': 'Malattia, per esempio sclerosi multipla',
  'Only Studies Looking for Patients': 'Solo studi che cercano pazienti', 'Sites': 'Centri', 'In Italy': 'In Italia', 'Places': 'Luoghi',
  "The registry doesn't say which town: each study's official page does.": 'Il registro non dice in quale città: lo dice la pagina ufficiale di ogni studio.',
  "Whether a study is right for you is up to your doctor, with the study's centre. Bring the code to your next visit.":
    'Se uno studio fa per te lo decide il tuo medico, con il centro dello studio. Porta il codice alla prossima visita.',
  "A clinical trial is the legal way to try a new treatment, with doctors. Only the illness's English name goes to the EMA's and ClinicalTrials.gov's public registries, never anything about you.":
    "Uno studio clinico è il modo legale per provare una cura nuova, con i medici. Ai registri pubblici dell'EMA e di ClinicalTrials.gov va solo il nome inglese della malattia, mai niente di te.",
  'Illness names from the assistant': "Nomi delle malattie dall'assistente",
  'Close to Home, Within 100 km': 'Vicino a casa, entro 100 km', 'Up to 300 km': 'Fino a 300 km', 'Anywhere in Italy': 'In tutta Italia', 'Abroad Too': "Anche all'estero",
  'How Far Could You Travel?': 'Quanto lontano potresti andare?', 'Prefer Not to Say': 'Preferisco non dirlo', 'For example, sclerosi multipla': 'Per esempio, sclerosi multipla',
  'To find the studies and the wards nearest to you.': 'Per trovare gli studi e i reparti più vicini a te.',
  // protection
  'Threats Flagged': 'Minacce segnalate', 'Not Protected': 'Non protetto', 'Protected': 'Protetto',
  'Turn on protection to check shops and ads in any app before you buy.': 'Attiva la protezione per controllare negozi e annunci in qualsiasi app prima di comprare.',
  "Checking shops and ads as you browse. You're warned only if a seller isn't on the Ministry of Health's list.":
    "Controllo negozi e annunci mentre navighi. Ti avviso solo se un venditore non è nell'elenco del Ministero della Salute.",
  'Turn On Protection': 'Attiva la protezione', 'Turn Off Protection': 'Disattiva la protezione', 'Threats Today': 'Minacce oggi',
  'Official Lists': 'Elenchi ufficiali', 'AIFA and Ministry': 'AIFA e Ministero', 'Sent to AIFA': 'Inviate ad AIFA', 'Browse Safely': 'Naviga sicuro', 'Open': 'Apri',
  'Recent Threats': 'Minacce recenti', 'No threats flagged yet': 'Ancora nessuna minaccia', 'Articles': 'Articoli',
  'How to Spot an Illegal Online Pharmacy': 'Come riconoscere una farmacia online illegale', 'Four checks anyone can do before buying medicine online.': 'Quattro controlli che chiunque può fare prima di comprare farmaci online.',
  'How FarmacoSicuro Reads Your Screen': 'Come FarmacoSicuro legge lo schermo', 'Where the Official Lists Come From': 'Da dove vengono gli elenchi ufficiali',
  'How a Verdict Is Decided': 'Come si decide un verdetto', 'Restricted Site': 'Sito bloccato', 'Authorized Seller': 'Venditore autorizzato',
  'Illegal Seller': 'Venditore illegale', 'Illegal Sale in Italy': 'Vendita illegale in Italia', 'Fake Pharmacy': 'Farmacia falsa', 'Fake Pharmacy Address': 'Indirizzo di farmacia falso',
  // welcome
  "Follows the medicine you're waiting for, and warns you before you buy from an illegal seller.": 'Segue il farmaco che aspetti e ti avvisa prima di comprare da un venditore illegale.',
  'Follows Your Treatment': 'Segue la tua cura', 'Shows where a new medicine is on its way to you, from the studies to your doctor.': 'Mostra a che punto è un farmaco nuovo nel suo viaggio verso di te, dagli studi al tuo medico.',
  'Finds Clinical Trials': 'Trova gli studi clinici', 'Shows where your illness is studied, from the official European and US registries.': 'Mostra dove si studia la tua malattia, dai registri ufficiali europeo e statunitense.',
  'Answers From Official Sources': 'Risponde da fonti ufficiali', 'Ask anything about a new treatment. Your doctor always has the last word.': "Chiedi qualsiasi cosa su una cura nuova. L'ultima parola è sempre del tuo medico.",
  'Stops Illegal Sites': 'Ferma i siti illegali', 'Checks shops and ads in any app against the official lists, and warns you before you buy.': 'Controlla negozi e annunci in qualsiasi app con gli elenchi ufficiali e ti avvisa prima di comprare.',
};
const MESI = { January: 'gennaio', February: 'febbraio', March: 'marzo', April: 'aprile', May: 'maggio', June: 'giugno', July: 'luglio', August: 'agosto',
  September: 'settembre', October: 'ottobre', November: 'novembre', December: 'dicembre', Jan: 'gen', Feb: 'feb', Mar: 'mar', Apr: 'apr', Jun: 'giu', Jul: 'lug',
  Aug: 'ago', Sep: 'set', Sept: 'set', Oct: 'ott', Nov: 'nov', Dec: 'dic' };
const PATTERNS = [
  [/^(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)( \d{4})?$/, (m, g, mese, anno = '') => `${g} ${MESI[mese]}${anno}`],
  [/^Days Waiting • (.+)$/, 'Giorni di attesa • $1'],
  [/^(\d+) days$/, '$1 giorni'],
  [/^(.+) · sample data$/, '$1 · dati di esempio'],
  [/^Open studies on (.+), in Italy first, from the public registry\.$/, 'Studi aperti su $1, prima in Italia, dal registro pubblico.'],
  [/^Europe approved it (.+)\. In Italy it usually takes a little over a year\.$/, (m, quando) => `L'Europa l'ha approvato ${quando.replace('less than a month ago', 'meno di un mese fa').replace('a month ago', 'un mese fa').replace(/(\d+) months ago/, '$1 mesi fa')}. In Italia di solito ci vuole poco più di un anno.`],
  [/^Eight official stops, from the first studies to your doctor\. (.*)$/, (m, resto) => `Otto tappe ufficiali, dai primi studi al tuo medico. ${traduci(resto) ?? resto}`],
];

function traduci(en) {
  if (Object.hasOwn(IT, en)) return IT[en];
  for (const [re, rep] of PATTERNS) if (re.test(en)) return en.replace(re, rep);
  return null;
}

const CHIAVE = 'farmacosicuro.lingua';
export let lingua = (() => {
  const daLink = new URLSearchParams(window.location.search).get('lang');
  if (daLink === 'it' || daLink === 'en') return daLink;
  try { const s = localStorage.getItem(CHIAVE); if (s === 'it' || s === 'en') return s; } catch {}
  return (navigator.language || '').toLowerCase().startsWith('it') ? 'it' : 'en';
})();

const testi = new Map();      // text node → { en, it }
const attributi = new Map();  // `${attr}` on element → { en, it }
const ATTR = ['placeholder', 'aria-label', 'title'];

function testo(nodo) {
  const valore = nodo.nodeValue;
  const pulito = valore.trim();
  if (!pulito) return;
  const noto = testi.get(nodo);
  if (noto && (pulito === noto.it || pulito === noto.en)) {
    const voluto = lingua === 'it' ? noto.it : noto.en;
    if (pulito !== voluto) nodo.nodeValue = valore.replace(pulito, voluto);
    return;
  }
  const it = traduci(pulito);
  if (!it) { testi.delete(nodo); return; }
  testi.set(nodo, { en: pulito, it });
  if (lingua === 'it') nodo.nodeValue = valore.replace(pulito, it);
}
function attributo(el, nome) {
  const valore = el.getAttribute(nome);
  if (!valore) return;
  let mappa = attributi.get(el);
  const noto = mappa?.[nome];
  if (noto && (valore === noto.it || valore === noto.en)) {
    const voluto = lingua === 'it' ? noto.it : noto.en;
    if (valore !== voluto) el.setAttribute(nome, voluto);
    return;
  }
  const it = traduci(valore.trim());
  if (!it) return;
  if (!mappa) attributi.set(el, (mappa = {}));
  mappa[nome] = { en: valore, it };
  if (lingua === 'it') el.setAttribute(nome, it);
}
function percorri(radice) {
  if (radice.nodeType === 3) return testo(radice);
  if (radice.nodeType !== 1) return;
  for (const a of ATTR) attributo(radice, a);
  const w = document.createTreeWalker(radice, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (n.nodeType === 3) testo(n); else for (const a of ATTR) attributo(n, a);
  }
}

const ascoltatori = new Set();
export function onLingua(fn) { ascoltatori.add(fn); return () => ascoltatori.delete(fn); }
export function scegliLingua(l) {
  lingua = l;
  try { localStorage.setItem(CHIAVE, l); } catch {}
  document.documentElement.lang = l;
  for (const n of [...testi.keys()]) { if (n.isConnected) testo(n); else testi.delete(n); }
  for (const el of [...attributi.keys()]) { if (el.isConnected) for (const a of ATTR) attributo(el, a); else attributi.delete(el); }
  percorri(document.body);
  ascoltatori.forEach((fn) => fn(l));
}
export function avviaLingua() {
  document.documentElement.lang = lingua;
  percorri(document.body);
  new MutationObserver((cambi) => {
    for (const c of cambi) {
      if (c.type === 'characterData') testo(c.target);
      else if (c.type === 'attributes') attributo(c.target, c.attributeName);
      else c.addedNodes.forEach(percorri);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
}
