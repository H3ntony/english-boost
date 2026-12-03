import type { ReadingItem } from '../types/content'
import { gap, mcq } from './helpers'

/** Testi originali scritti per la piattaforma (non materiale Cambridge). */
export const READING: ReadingItem[] = [
  {
    id: 'r-a1-notices', title: 'Five short notices', type: 'notice', level: 'A1',
    text: `1) CANTEEN – Open Monday to Friday, 12.00–14.30. Closed at weekends.

2) STAFF ONLY – No entry for visitors.

3) Lift out of order. Please use the stairs.

4) Lost: black phone in Room 4 on Tuesday. If you find it, please call Marco: 333 456 789.

5) Please switch off all machines before you leave.`,
    it: `1) MENSA – Aperta dal lunedì al venerdì, 12.00–14.30. Chiusa nel fine settimana.
2) SOLO PERSONALE – Vietato l'ingresso ai visitatori.
3) Ascensore guasto. Usate le scale.
4) Perso: telefono nero nell'aula 4 martedì. Se lo trovi, chiama Marco: 333 456 789.
5) Spegnete tutte le macchine prima di uscire.`,
    glossary: [{ w: 'staff', it: 'personale' }, { w: 'out of order', it: 'guasto, fuori servizio' }, { w: 'stairs', it: 'scale' }, { w: 'switch off', it: 'spegnere' }],
    questions: [
      mcq('Notice 1: when can you eat in the canteen?', ['On Saturday', 'On Wednesday at 13.00', 'Every day at 15.00'], 1, 'Aperta lun–ven, 12–14.30.'),
      mcq('Notice 2: who can go in?', ['Visitors', 'Workers of the company', 'Everybody'], 1, '"Staff only" = solo personale.'),
      mcq('Notice 3 means...', ['The lift is not working.', 'The lift is new.', 'The stairs are closed.'], 0, '"Out of order" = guasto.'),
      mcq('Notice 4: what did Marco lose?', ['A wallet', 'A phone', 'A key'], 1, '"Lost: black phone".'),
      mcq('Notice 5 is about...', ['safety and energy', 'lunch times', 'lost objects'], 0, 'Spegnere le macchine.'),
    ],
  },
  {
    id: 'r-a2-messages', title: 'Messages between colleagues', type: 'message', level: 'A2',
    text: `Anna (08:12): Hi Mike, please give priority to the attached order. The sales department promised delivery by Friday. Thanks!

Mike (08:40): No problem, Anna. But we've only got half of the parts. The rest arrive tomorrow morning. Is Friday afternoon OK?

Anna (08:45): Friday afternoon is fine, but not later. The customer is coming to collect it at 5.

Mike (08:47): OK, I'll start today with the parts we have. See you at the meeting at 11.`,
    it: `Anna: Ciao Mike, per favore dai priorità all'ordine allegato. Il reparto vendite ha promesso la consegna entro venerdì. Grazie!
Mike: Nessun problema, Anna. Ma abbiamo solo metà dei pezzi. Il resto arriva domani mattina. Va bene venerdì pomeriggio?
Anna: Venerdì pomeriggio va bene, ma non più tardi. Il cliente viene a ritirarlo alle 5.
Mike: Ok, comincio oggi con i pezzi che abbiamo. Ci vediamo alla riunione delle 11.`,
    glossary: [{ w: 'give priority to', it: 'dare priorità a' }, { w: 'delivery', it: 'consegna' }, { w: 'collect', it: 'ritirare' }, { w: 'the rest', it: 'il resto' }],
    questions: [
      mcq('What does Anna ask Mike to do?', ['Cancel an order', 'Work on an order first', 'Call the customer'], 1, 'Give priority = farlo per primo.'),
      mcq('What is Mike\'s problem?', ['He is ill', 'Some parts are missing', 'The machine is broken'], 1, '"we\'ve only got half of the parts".'),
      gap('The customer will collect the order on Friday at ___.', ['5', 'five', '5 pm', '17'], '"coming to collect it at 5".'),
      mcq('When will Mike start the work?', ['Today', 'Tomorrow', 'On Friday'], 0, '"I\'ll start today".'),
    ],
    // dal materiale della docente (Inglese.pdf – Messaggio breve tra colleghi), ampliato
  },
  {
    id: 'r-a2-email-friend', title: 'An email from a friend', type: 'email', level: 'A2',
    text: `Hi Luca,

How are you? I hope your exams went well!

I've got some great news: I've found a job in a bike shop in the city centre. I started last Monday. I repair bikes in the morning and I help customers in the afternoon. My boss is really friendly and he's teaching me a lot.

Are you free next Saturday? There's a mountain bike race near the lake and I've got two tickets. It starts at 10 o'clock, so we can take the 8.30 train. Let me know!

See you soon,
Jack`,
    it: `Ciao Luca, come stai? Spero che i tuoi esami siano andati bene! Ho una bella notizia: ho trovato lavoro in un negozio di bici in centro. Ho iniziato lunedì scorso. La mattina riparo bici e il pomeriggio aiuto i clienti. Il mio capo è molto gentile e mi sta insegnando molto. Sei libero sabato prossimo? C'è una gara di mountain bike vicino al lago e ho due biglietti. Inizia alle 10, quindi possiamo prendere il treno delle 8.30. Fammi sapere! A presto, Jack`,
    glossary: [{ w: 'news', it: 'notizia/e (non numerabile)' }, { w: 'repair', it: 'riparare' }, { w: 'race', it: 'gara' }, { w: 'Let me know', it: 'fammi sapere' }],
    questions: [
      mcq('Where does Jack work?', ['In a sports centre', 'In a bike shop', 'In a train station'], 1, '"a job in a bike shop".'),
      mcq('What does Jack do in the afternoon?', ['He repairs bikes', 'He helps customers', 'He studies'], 1, '"I help customers in the afternoon".'),
      mcq('What does Jack invite Luca to?', ['A party', 'A bike race', 'A concert'], 1, '"a mountain bike race".'),
      gap('They can take the train at ___.', ['8.30', 'half past eight', '8:30'], '"the 8.30 train".'),
    ],
  },
  {
    id: 'r-a2-ad', title: 'Job advertisement', type: 'ad', level: 'A2',
    text: `WE'RE HIRING! – Junior Maintenance Technician

Delta Automation is a growing company in Bari. We build automatic packaging machines for the food industry.

What you will do:
• check and repair machines in our customers' factories
• help our senior technicians with installations
• write short reports after every job

What we are looking for:
• a technical diploma (electronics, mechatronics or similar)
• basic knowledge of PLCs
• a driving licence – you will travel 2–3 days a week
• some English: our manuals are in English

We offer: full-time contract, training courses, company car.
Send your CV to jobs@delta-automation.example by 30th November.`,
    it: `CERCHIAMO PERSONALE! – Tecnico manutentore junior. Delta Automation è un'azienda in crescita a Bari. Costruiamo confezionatrici automatiche per l'industria alimentare. Cosa farai: controllare e riparare macchine nelle fabbriche dei clienti; aiutare i tecnici senior nelle installazioni; scrivere brevi relazioni dopo ogni intervento. Cosa cerchiamo: diploma tecnico (elettronica, meccatronica o simili); conoscenza di base dei PLC; patente – viaggerai 2–3 giorni a settimana; un po' di inglese: i nostri manuali sono in inglese. Offriamo: contratto a tempo pieno, corsi di formazione, auto aziendale. Invia il CV entro il 30 novembre.`,
    glossary: [{ w: 'hiring', it: 'assumere' }, { w: 'growing', it: 'in crescita' }, { w: 'driving licence', it: 'patente' }, { w: 'full-time', it: 'a tempo pieno' }],
    questions: [
      mcq('What does the company make?', ['Food', 'Packaging machines', 'Cars'], 1, '"automatic packaging machines".'),
      mcq('Why do candidates need a driving licence?', ['To deliver food', 'Because they will travel for work', 'To drive the company bus'], 1, '"you will travel 2–3 days a week".'),
      mcq('Why is English useful for this job?', ['The customers are English', 'The manuals are in English', 'The boss is English'], 1, '"our manuals are in English".'),
      gap('The last day to send your CV is the 30th of ___.', 'November', '"by 30th November".'),
    ],
  },
  {
    id: 'r-b1-article-its', title: 'Learning by doing: a day at an ITS', type: 'article', level: 'B1',
    text: `When Giulia finished secondary school, she didn't want to go to university. "I liked technology, but I wanted to use my hands, not just read books," she explains. So she enrolled at an ITS, a two-year technical course which combines lessons with long periods of work experience.

A typical day starts at 9 a.m. in the lab. "This morning we programmed a small robot to sort coloured boxes. It took us three attempts, but in the end it worked!" In the afternoon, there are lessons on electronics, safety and – to Giulia's surprise – English. "At first I didn't understand why we needed it. Then I realised that almost every manual and datasheet is in English. Now it's one of my favourite subjects."

The most important part of the course, however, is the internship. Giulia spent four months in a company that produces medical devices. "I was nervous on the first day, but my tutor was very patient. By the end, I was fixing small faults on my own." The company has already offered her a job for when she finishes the course.

Her advice to other students? "Don't be afraid of making mistakes. That's how you learn."`,
    it: `Quando Giulia ha finito le superiori, non voleva andare all'università. "Mi piaceva la tecnologia, ma volevo usare le mani, non solo leggere libri", spiega. Così si è iscritta a un ITS, un corso tecnico di due anni che unisce lezioni e lunghi periodi di esperienza lavorativa. Una giornata tipo inizia alle 9 in laboratorio. "Stamattina abbiamo programmato un piccolo robot per smistare scatole colorate. Ci sono voluti tre tentativi, ma alla fine ha funzionato!" Il pomeriggio ci sono lezioni di elettronica, sicurezza e – con sorpresa di Giulia – inglese. "All'inizio non capivo perché ci servisse. Poi ho capito che quasi ogni manuale e scheda tecnica è in inglese. Ora è una delle mie materie preferite." La parte più importante del corso, però, è il tirocinio. Giulia ha passato quattro mesi in un'azienda che produce dispositivi medici. "Il primo giorno ero nervosa, ma il mio tutor è stato molto paziente. Alla fine riparavo piccoli guasti da sola." L'azienda le ha già offerto un lavoro per quando finirà il corso. Il suo consiglio? "Non abbiate paura di sbagliare. È così che si impara."`,
    glossary: [{ w: 'enrolled', it: 'si è iscritta' }, { w: 'attempts', it: 'tentativi' }, { w: 'realised', it: 'ha capito, si è resa conto' }, { w: 'on my own', it: 'da sola' }, { w: 'patient', it: 'paziente' }],
    questions: [
      mcq('Why did Giulia choose an ITS?', ['She failed at university', 'She wanted practical work', 'Her parents told her to'], 1, '"I wanted to use my hands".'),
      mcq('What happened with the robot this morning?', ['It worked the first time', 'It worked after some attempts', 'It didn\'t work'], 1, '"It took us three attempts, but in the end it worked".'),
      mcq('How did Giulia feel about English at first?', ['She loved it', 'She didn\'t see why it was useful', 'She found it easy'], 1, '"I didn\'t understand why we needed it".'),
      mcq('In the text, "on my own" means...', ['alone, without help', 'with my tutor', 'at home'], 0, 'On my own = da sola.'),
      mcq('What is Giulia\'s main message?', ['Study theory first', 'Mistakes are part of learning', 'Choose university'], 1, '"Don\'t be afraid of making mistakes".'),
    ],
  },
  {
    id: 'r-b1-formal-email', title: 'A formal email: request for information', type: 'email', level: 'B1',
    text: `Subject: Information about the evening English course

Dear Sir or Madam,

I am writing to request more information about the evening English course advertised on your website. I am a 21-year-old student at a technical college and I am particularly interested in improving my professional English.

Could you please tell me how many students there are in each class and whether the course includes preparation for Cambridge exams? I would also like to know if it is possible to pay in two instalments.

Unfortunately, I cannot attend on Mondays because of my internship. Are there any classes on other days?

Thank you in advance for your help. I look forward to hearing from you.

Kind regards,
Davide Lopez`,
    it: `Oggetto: Informazioni sul corso serale di inglese. Gentile Signore/Signora, le scrivo per chiedere maggiori informazioni sul corso serale di inglese pubblicizzato sul vostro sito. Sono uno studente di 21 anni di un istituto tecnico e sono particolarmente interessato a migliorare il mio inglese professionale. Potrebbe dirmi quanti studenti ci sono in ogni classe e se il corso include la preparazione agli esami Cambridge? Vorrei anche sapere se è possibile pagare in due rate. Purtroppo non posso frequentare il lunedì a causa del tirocinio. Ci sono lezioni in altri giorni? Grazie in anticipo per l'aiuto. Resto in attesa di una sua risposta. Cordiali saluti, Davide Lopez`,
    glossary: [{ w: 'advertised', it: 'pubblicizzato' }, { w: 'instalments', it: 'rate' }, { w: 'Unfortunately', it: 'purtroppo' }, { w: 'attend', it: 'frequentare' }],
    questions: [
      mcq('Why is Davide writing?', ['To complain', 'To ask for information', 'To cancel a booking'], 1, '"I am writing to request more information".'),
      mcq('Which is NOT one of Davide\'s questions?', ['The number of students per class', 'The price of the books', 'Paying in two instalments'], 1, 'Non chiede dei libri.'),
      mcq('Why can\'t he go on Mondays?', ['He has a part-time job', 'He has an internship', 'He plays football'], 1, '"because of my internship".'),
      mcq('Which phrase shows that the email is formal?', ['See ya!', 'Dear Sir or Madam', 'Hi there'], 1, 'Formale: Dear Sir or Madam / Kind regards.'),
    ],
  },
  {
    id: 'r-b1-technical-manual', title: 'From a user manual: conveyor belt', type: 'technical', level: 'B1',
    text: `SAFETY INSTRUCTIONS – CONVEYOR BELT CB-200

Before starting
1. Check that all guards are in place and closed.
2. Make sure nobody is standing near the belt.
3. Turn the main switch to ON. The green light will come on.

During operation
• Never put your hands on the belt while it is moving.
• Do not wear loose clothing, jewellery or long hair untied.
• If the belt makes an unusual noise, press the emergency stop and inform your supervisor.

Maintenance
• Maintenance must only be carried out by trained staff.
• Before any maintenance, switch off the power and lock the main switch (lockout/tagout).
• Check the belt tension every week. Lubricate the bearings every 500 hours of operation.

Troubleshooting
The belt does not start → Check that the emergency stop is released.
The belt slips → Adjust the belt tension.
The motor overheats → Clean the motor cooling fan.`,
    it: `ISTRUZIONI DI SICUREZZA – NASTRO TRASPORTATORE CB-200. Prima dell'avvio: 1. Controllare che tutte le protezioni siano montate e chiuse. 2. Assicurarsi che nessuno sia vicino al nastro. 3. Portare l'interruttore generale su ON: si accende la spia verde. Durante il funzionamento: non mettere mai le mani sul nastro in movimento; non indossare abiti larghi, gioielli o capelli lunghi sciolti; se il nastro fa un rumore insolito, premere l'arresto di emergenza e avvisare il supervisore. Manutenzione: solo personale formato; prima di ogni intervento togliere l'alimentazione e bloccare l'interruttore generale (LOTO); controllare la tensione del nastro ogni settimana; lubrificare i cuscinetti ogni 500 ore di funzionamento. Risoluzione problemi: il nastro non parte → controllare che l'arresto di emergenza sia sbloccato; il nastro slitta → regolare la tensione; il motore si surriscalda → pulire la ventola di raffreddamento.`,
    glossary: [{ w: 'guards', it: 'protezioni' }, { w: 'loose clothing', it: 'abiti larghi' }, { w: 'untied', it: 'sciolti, non legati' }, { w: 'slips', it: 'slitta' }, { w: 'bearings', it: 'cuscinetti' }, { w: 'released', it: 'rilasciato, sbloccato' }],
    questions: [
      mcq('What happens when you turn the main switch to ON?', ['An alarm sounds', 'A green light comes on', 'The belt stops'], 1, '"The green light will come on".'),
      mcq('What should you do if the belt makes a strange noise?', ['Continue working', 'Press the emergency stop and tell your supervisor', 'Lubricate the bearings'], 1, 'Testo: press the emergency stop and inform your supervisor.'),
      gap('The bearings must be lubricated every ___ hours.', ['500', 'five hundred'], '"every 500 hours of operation".'),
      mcq('The belt slips. What should you do?', ['Clean the fan', 'Adjust the belt tension', 'Release the emergency stop'], 1, 'Troubleshooting.'),
      mcq('In the text, "trained staff" means...', ['workers with the right training', 'new workers', 'visitors'], 0, 'Trained = formato.'),
    ],
  },
  {
    id: 'r-b1-reviews', title: 'Which course is best? (matching)', type: 'info', level: 'B1',
    text: `A) BASIC ARDUINO – 4 Saturday mornings. No experience needed. You'll build a small weather station. Laptop provided. €80.

B) PLC PROGRAMMING 1 – Evening course, 6 weeks (Tue & Thu). For people who already know basic electronics. Includes a certificate recognised by local companies. €350.

C) 3D PRINTING FOR BEGINNERS – One full day (Sunday). Design a simple object and print it. Bring your own laptop. €60.

D) ROBOTICS SUMMER CAMP – 2 weeks in July, full time. For students aged 18–25. Team projects with industrial robots. Accommodation available. €600.

E) ENGLISH FOR TECHNICIANS – Online, 10 lessons at any time. Focus on manuals, emails and phone calls. €120.`,
    it: `A) ARDUINO BASE – 4 sabati mattina. Nessuna esperienza richiesta. Costruirai una piccola stazione meteo. Portatile fornito. 80€. B) PROGRAMMAZIONE PLC 1 – Serale, 6 settimane (mar e gio). Per chi conosce già l'elettronica di base. Include un certificato riconosciuto dalle aziende locali. 350€. C) STAMPA 3D PER PRINCIPIANTI – Una giornata intera (domenica). Progetta un oggetto semplice e stampalo. Porta il tuo portatile. 60€. D) CAMPO ESTIVO DI ROBOTICA – 2 settimane a luglio, a tempo pieno. Per studenti 18–25 anni. Progetti di squadra con robot industriali. Alloggio disponibile. 600€. E) INGLESE PER TECNICI – Online, 10 lezioni quando vuoi. Manuali, email e telefonate. 120€.`,
    glossary: [{ w: 'provided', it: 'fornito' }, { w: 'recognised', it: 'riconosciuto' }, { w: 'accommodation', it: 'alloggio' }, { w: 'at any time', it: 'in qualsiasi momento' }],
    questions: [
      mcq('Paolo works in the day and studied electronics. He wants a certificate to find a better job.', ['A', 'B', 'D', 'E'], 1, 'B: serale, richiede elettronica, certificato riconosciuto.'),
      mcq('Sara has never done any electronics and doesn\'t have a computer. She\'s free on Saturdays.', ['A', 'C', 'E', 'B'], 0, 'A: nessuna esperienza, portatile fornito, sabato.'),
      mcq('Marco, 20, lives far away and wants to work with real industrial robots in summer.', ['B', 'C', 'D', 'E'], 2, 'D: luglio, robot industriali, alloggio.'),
      mcq('Anna works shifts and needs to write emails to foreign suppliers.', ['A', 'B', 'D', 'E'], 3, 'E: online quando vuoi, email e telefonate.'),
    ],
  },
  {
    id: 'r-b2-article-cobots', title: 'Cobots: colleagues, not competitors?', type: 'article', level: 'B2',
    text: `For decades, industrial robots were kept behind fences. They were fast, strong and potentially lethal, so the safest approach was to separate them completely from human workers. Collaborative robots, or "cobots", challenge that idea. Equipped with force sensors and rounded edges, they slow down or stop as soon as they touch something unexpected, which allows them to share a workspace with people.

Their supporters argue that cobots are particularly well suited to small and medium-sized companies. Unlike traditional robots, which may take weeks to program, many cobots can be "taught" simply by moving their arm through the desired path. "We had never considered automation," admits the owner of a family-run furniture workshop near Bologna. "But a cobot now sands our table legs, which was the job nobody wanted to do."

Critics, however, point out that cobots are not a magic solution. Because they must move slowly near humans, they are rarely as productive as conventional robots, and a proper risk assessment is still essential: a cobot holding a sharp tool is only as safe as the tool itself. Some unions also fear that "collaboration" may simply be a gentler word for replacement.

What seems clear is that the skills required on the factory floor are changing. Workers who can program, monitor and maintain these machines are increasingly in demand – and that, perhaps, is the most important collaboration of all.`,
    it: `Per decenni i robot industriali sono stati tenuti dietro recinzioni: veloci, forti e potenzialmente letali, quindi l'approccio più sicuro era separarli completamente dai lavoratori. I robot collaborativi, o "cobot", mettono in discussione quest'idea. Dotati di sensori di forza e bordi arrotondati, rallentano o si fermano appena toccano qualcosa di imprevisto, e questo permette loro di condividere lo spazio di lavoro con le persone. I sostenitori sostengono che i cobot siano particolarmente adatti alle piccole e medie imprese. A differenza dei robot tradizionali, che possono richiedere settimane di programmazione, molti cobot si possono "istruire" semplicemente muovendo il braccio lungo il percorso desiderato. "Non avevamo mai considerato l'automazione", ammette il titolare di una falegnameria familiare vicino a Bologna. "Ma ora un cobot leviga le gambe dei nostri tavoli, il lavoro che nessuno voleva fare." I critici, però, fanno notare che i cobot non sono una soluzione magica. Dovendo muoversi lentamente vicino alle persone, raramente sono produttivi quanto i robot convenzionali, e una corretta valutazione dei rischi resta essenziale: un cobot che tiene un utensile affilato è sicuro solo quanto l'utensile stesso. Alcuni sindacati temono anche che "collaborazione" sia solo una parola più gentile per "sostituzione". Ciò che sembra chiaro è che le competenze richieste in fabbrica stanno cambiando. I lavoratori capaci di programmare, monitorare e mantenere queste macchine sono sempre più richiesti – e forse questa è la collaborazione più importante di tutte.`,
    glossary: [{ w: 'fences', it: 'recinzioni' }, { w: 'lethal', it: 'letale' }, { w: 'challenge', it: 'mettere in discussione' }, { w: 'well suited to', it: 'adatto a' }, { w: 'sands', it: 'leviga (carteggia)' }, { w: 'unions', it: 'sindacati' }, { w: 'in demand', it: 'richiesto' }],
    questions: [
      mcq('Why were traditional robots kept behind fences?', ['They were expensive', 'They could be dangerous for people', 'They needed a lot of space'], 1, '"potentially lethal... separate them from human workers".'),
      mcq('What makes cobots easier for small companies?', ['They are faster', 'They can be programmed by moving the arm', 'They don\'t need electricity'], 1, '"taught simply by moving their arm".'),
      mcq('What does the furniture workshop example show?', ['Cobots can do unpopular tasks', 'Cobots are too expensive', 'Workers lost their jobs'], 0, '"the job nobody wanted to do".'),
      mcq('According to critics, why are cobots less productive?', ['They break down often', 'They must move slowly near people', 'They need two operators'], 1, '"they must move slowly near humans".'),
      mcq('"a gentler word for replacement" suggests that some unions...', ['welcome cobots', 'suspect cobots will take jobs', 'want more robots'], 1, 'Temono la sostituzione.'),
      mcq('What is the writer\'s final point?', ['Cobots will disappear', 'Skilled workers who manage machines are needed', 'Fences are still necessary'], 1, 'Ultimo paragrafo.'),
    ],
  },
  {
    id: 'r-b2-report', title: 'A short report: reducing energy use', type: 'professional', level: 'B2',
    text: `Introduction
The aim of this report is to assess how energy consumption in Workshop 2 could be reduced and to make recommendations.

Current situation
Energy bills for the workshop have risen by 18% over the last year. Our analysis shows that the main causes are the compressed-air system, which has several leaks, and the lighting, which is mostly fluorescent and stays on during breaks.

Possible solutions
Repairing the air leaks would be relatively cheap and could save around 10% of the workshop's energy. Replacing the lights with LEDs would require a larger initial investment, but the cost would be recovered in approximately two years. Installing motion sensors in storage areas was also considered; however, as these areas are used continuously, the savings would be minimal.

Recommendations
I would recommend repairing the leaks immediately and planning the switch to LED lighting for the summer shutdown, when production is stopped. Staff should also be reminded to switch off machines at the end of each shift.`,
    it: `Introduzione: lo scopo di questa relazione è valutare come ridurre il consumo di energia nell'Officina 2 e dare raccomandazioni. Situazione attuale: le bollette sono aumentate del 18% nell'ultimo anno. Le cause principali sono l'impianto ad aria compressa, che ha diverse perdite, e l'illuminazione, per lo più fluorescente e accesa anche durante le pause. Soluzioni possibili: riparare le perdite d'aria costerebbe relativamente poco e farebbe risparmiare circa il 10%. Sostituire le luci con LED richiederebbe un investimento iniziale maggiore, ma il costo verrebbe recuperato in circa due anni. Si sono considerati anche sensori di movimento nei magazzini; tuttavia, poiché queste aree sono usate di continuo, il risparmio sarebbe minimo. Raccomandazioni: riparare subito le perdite e pianificare il passaggio ai LED durante la chiusura estiva, quando la produzione è ferma. Inoltre, ricordare al personale di spegnere le macchine a fine turno.`,
    glossary: [{ w: 'assess', it: 'valutare' }, { w: 'consumption', it: 'consumo' }, { w: 'leaks', it: 'perdite' }, { w: 'investment', it: 'investimento' }, { w: 'recovered', it: 'recuperato' }, { w: 'shutdown', it: 'fermo (chiusura impianto)' }],
    questions: [
      mcq('What are the two main causes of the higher bills?', ['Heating and computers', 'Air leaks and lighting', 'Old machines and night shifts'], 1, '"compressed-air system... and the lighting".'),
      mcq('Why were motion sensors rejected?', ['Too expensive', 'The areas are always in use', 'They are dangerous'], 1, '"these areas are used continuously".'),
      mcq('When should the LED lighting be installed?', ['Immediately', 'During the summer shutdown', 'Next year'], 1, '"for the summer shutdown".'),
      mcq('This text is a report because it...', ['tells a story', 'has headings and recommendations', 'expresses personal feelings'], 1, 'Struttura tipica del report B2.'),
    ],
  },
]
