import type { Exercise, Level, Line } from '../types/content'
import { fix, gap, mcq, order, tr } from './helpers'

/**
 * MODULO BUSINESS & TECHNICAL ENGLISH — contenuti originali pensati per uno studente ITS di meccatronica.
 * Ogni unità: introduzione in italiano, frasi chiave, dialogo (ascoltabile con sintesi vocale),
 * esercizi, categoria di vocabolario collegata.
 */
export interface ProUnit {
  id: string
  area: 'technical' | 'business'
  title: string
  titleIt: string
  level: Level
  icon: string
  introIt: string
  phrases: { en: string; it: string }[]
  dialogue: Line[]
  dialogueIt: string
  exercises: Exercise[]
  vocabCategory?: string
}

const M = (s: string, t: string): Line => ({ s, t, v: 'm' })
const F = (s: string, t: string): Line => ({ s, t, v: 'f' })

const RAW: ProUnit[] = [
  {
    id: 'pro-plc', area: 'technical', title: 'PLCs and automation', titleIt: 'PLC e automazione', level: 'B1', icon: '🔌', vocabCategory: 'automation',
    introIt: 'Come descrivere in inglese il funzionamento di un PLC: ingressi, uscite, programma, ciclo di scansione. In inglese tecnico si usa molto il presente semplice e il passivo ("the signal is sent...").',
    phrases: [
      { en: 'The PLC reads the inputs, executes the program and updates the outputs.', it: 'Il PLC legge gli ingressi, esegue il programma e aggiorna le uscite.' },
      { en: 'This input is connected to a proximity sensor.', it: 'Questo ingresso è collegato a un sensore di prossimità.' },
      { en: 'When the sensor detects a part, the conveyor stops.', it: 'Quando il sensore rileva un pezzo, il nastro si ferma.' },
      { en: 'I need to download the program to the PLC.', it: 'Devo caricare il programma sul PLC.' },
      { en: 'The output is not energised.', it: 'L\'uscita non è alimentata/attivata.' },
      { en: 'Let\'s go online and monitor the ladder logic.', it: 'Andiamo online e monitoriamo il ladder.' },
    ],
    dialogue: [
      M('Supervisor', 'Can you explain how this cell is controlled?'),
      F('Technician', 'Sure. Everything is controlled by a PLC. There are twelve digital inputs – mainly limit switches and proximity sensors – and eight outputs that drive the valves and the motor contactor.'),
      M('Supervisor', 'And what happens when a box arrives?'),
      F('Technician', 'The photoelectric sensor detects it, the PLC stops the conveyor and the pneumatic cylinder pushes the box onto the second line. Then a timer restarts the conveyor after two seconds.'),
      M('Supervisor', 'What if the cylinder doesn\'t reach the end position?'),
      F('Technician', 'Then the limit switch isn\'t activated, the PLC generates an alarm and the HMI shows the error code.'),
    ],
    dialogueIt: 'Il tecnico spiega che la cella è controllata da un PLC con 12 ingressi digitali (finecorsa e sensori di prossimità) e 8 uscite (valvole e contattore del motore). Quando arriva una scatola, la fotocellula la rileva, il PLC ferma il nastro e il cilindro la spinge sulla seconda linea; un timer riavvia il nastro dopo 2 secondi. Se il cilindro non arriva a fine corsa, il finecorsa non si attiva e il PLC genera un allarme mostrato sull\'HMI.',
    exercises: [
      mcq('What detects the box?', ['A limit switch', 'A photoelectric sensor', 'A timer'], 1, 'The photoelectric sensor detects it.'),
      mcq('What restarts the conveyor?', ['The operator', 'A timer', 'The HMI'], 1, 'A timer restarts the conveyor after two seconds.'),
      gap('The PLC ___ the inputs and updates the outputs.', ['reads', 'scans'], 'Il PLC legge (reads/scans) gli ingressi.'),
      gap('The cylinder is ___ by a solenoid valve.', ['controlled', 'driven', 'operated', 'actuated'], 'Passivo: is controlled/driven by.'),
      tr('Il sensore è collegato all\'ingresso 3.', ['the sensor is connected to input 3', 'the sensor is connected to input three'], 'Be connected to.'),
      order(['When the sensor detects a part the conveyor stops'], 'Subordinata temporale + principale.'),
    ],
  },
  {
    id: 'pro-sensors', area: 'technical', title: 'Sensors and measurement', titleIt: 'Sensori e misure', level: 'B1', icon: '📡', vocabCategory: 'mechatronics',
    introIt: 'Tipi di sensori, cosa misurano, come descrivere valori e tolleranze. Ricorda: i numeri decimali si leggono con "point" (2.5 = two point five), non con la virgola.',
    phrases: [
      { en: 'An inductive sensor detects metal objects without contact.', it: 'Un sensore induttivo rileva oggetti metallici senza contatto.' },
      { en: 'The temperature must stay between 20 and 25 degrees.', it: 'La temperatura deve restare tra 20 e 25 gradi.' },
      { en: 'The reading is out of range.', it: 'La lettura è fuori scala/fuori intervallo.' },
      { en: 'The tolerance is plus or minus 0.1 millimetres.', it: 'La tolleranza è più o meno 0,1 millimetri.' },
      { en: 'We need to calibrate the pressure sensor.', it: 'Dobbiamo calibrare il sensore di pressione.' },
      { en: 'The signal is 4 to 20 milliamps.', it: 'Il segnale è 4–20 mA.' },
    ],
    dialogue: [
      F('Engineer', 'The level sensor on tank two keeps giving strange values.'),
      M('Technician', 'What does it read?'),
      F('Engineer', 'It jumps between forty and ninety per cent, but the tank is clearly half full.'),
      M('Technician', 'It might be the wiring. Analogue signals are sensitive to interference. I\'ll check the shield and the connector first, and if that\'s fine, I\'ll recalibrate it.'),
    ],
    dialogueIt: 'Il sensore di livello del serbatoio 2 dà valori strani (salta tra 40% e 90% ma il serbatoio è pieno a metà). Il tecnico pensa al cablaggio: i segnali analogici sono sensibili ai disturbi. Controllerà schermatura e connettore, poi eventualmente ricalibrerà.',
    exercises: [
      mcq('What does the technician check first?', ['The tank', 'The wiring and connector', 'The software'], 1, 'I\'ll check the shield and the connector first.'),
      mcq('How do you read "2.5 mm"?', ['two comma five millimetres', 'two point five millimetres', 'two and five millimetres'], 1, 'In inglese si usa "point".'),
      gap('An inductive sensor detects metal ___ contact.', ['without'], 'Without = senza.'),
      fix('The sensor measure the pressure.', ['The sensor measures the pressure'], 'Terza persona singolare: measures.'),
      tr('Dobbiamo calibrare il sensore.', ['we need to calibrate the sensor', 'we have to calibrate the sensor', 'we must calibrate the sensor'], 'Need to / have to + verbo.'),
    ],
  },
  {
    id: 'pro-robotics', area: 'technical', title: 'Robotics', titleIt: 'Robotica', level: 'B1', icon: '🦾', vocabCategory: 'robotics',
    introIt: 'Parti di un robot industriale, programmazione, sicurezza nelle celle robotizzate e robot collaborativi (cobot).',
    phrases: [
      { en: 'The robot has six axes.', it: 'Il robot ha sei assi.' },
      { en: 'I\'m teaching a new position with the teach pendant.', it: 'Sto insegnando una nuova posizione con la teach pendant.' },
      { en: 'The gripper picks up the part and places it on the pallet.', it: 'La pinza prende il pezzo e lo appoggia sul pallet.' },
      { en: 'Nobody may enter the cell while the robot is in automatic mode.', it: 'Nessuno può entrare nella cella con il robot in automatico.' },
      { en: 'Cobots are designed to work safely alongside people.', it: 'I cobot sono progettati per lavorare in sicurezza accanto alle persone.' },
      { en: 'Reduce the speed to 10% for testing.', it: 'Riduci la velocità al 10% per il test.' },
    ],
    dialogue: [
      M('Trainer', 'Before you start, check that the robot is in manual mode and the speed is reduced.'),
      F('Apprentice', 'OK. It\'s in T1 mode, and the speed override is at ten per cent.'),
      M('Trainer', 'Good. Now move the tool to the pick position and save the point.'),
      F('Apprentice', 'Done. Should I test the whole cycle now?'),
      M('Trainer', 'Yes, but step by step, and keep your hand on the enabling switch. If anything looks wrong, release it immediately.'),
    ],
    dialogueIt: 'Il formatore chiede di verificare che il robot sia in manuale con velocità ridotta (modalità T1, override al 10%). L\'apprendista porta l\'utensile alla posizione di presa e salva il punto. Testa il ciclo passo passo tenendo premuto il pulsante di abilitazione, da rilasciare subito se qualcosa non va.',
    exercises: [
      mcq('What must the apprentice do if something looks wrong?', ['Press the emergency button on the wall', 'Release the enabling switch', 'Increase the speed'], 1, 'Release it immediately.'),
      gap('The gripper ___ up the part.', ['picks'], 'Pick up = prendere/sollevare.'),
      mcq('A "cobot" is...', ['a robot that works with people', 'a robot controller', 'a type of sensor'], 0, 'Collaborative robot.'),
      tr('Riduci la velocità.', ['reduce the speed', 'lower the speed'], 'Imperativo: verbo base.'),
      order(['Nobody may enter the cell in automatic mode'], 'May = permesso formale (regola).'),
    ],
  },
  {
    id: 'pro-electronics', area: 'technical', title: 'Electronics', titleIt: 'Elettronica', level: 'B1', icon: '🔋', vocabCategory: 'electronics',
    introIt: 'Componenti, misure con il multimetro, schemi elettrici. Pronuncia utile: resistor /rɪˈzɪstə/, circuit /ˈsɜːkɪt/, voltage /ˈvəʊltɪdʒ/.',
    phrases: [
      { en: 'Measure the voltage across the resistor.', it: 'Misura la tensione ai capi della resistenza.' },
      { en: 'There\'s a short circuit on the board.', it: 'C\'è un corto circuito sulla scheda.' },
      { en: 'Check the continuity with the multimeter.', it: 'Controlla la continuità con il multimetro.' },
      { en: 'The fuse has blown.', it: 'Il fusibile è saltato.' },
      { en: 'Solder the component onto the PCB.', it: 'Salda il componente sul circuito stampato.' },
      { en: 'Disconnect the power supply before you start.', it: 'Scollega l\'alimentazione prima di iniziare.' },
    ],
    dialogue: [
      F('Lab teacher', 'Your circuit isn\'t working. What have you checked so far?'),
      M('Student', 'I\'ve measured the supply voltage – it\'s five volts, which is correct. But the LED doesn\'t light up.'),
      F('Lab teacher', 'Have you checked the polarity of the LED?'),
      M('Student', 'Oh... no, I haven\'t. Let me look. Yes – it\'s the wrong way round!'),
      F('Lab teacher', 'That\'s a very common mistake. Turn it round, and check the resistor value too.'),
    ],
    dialogueIt: 'Il circuito non funziona: l\'alimentazione è corretta (5 V) ma il LED non si accende. La docente chiede se ha controllato la polarità del LED: era montato al contrario. Errore comune; va girato e va controllato anche il valore della resistenza.',
    exercises: [
      mcq('What was the problem?', ['The supply voltage', 'The LED was the wrong way round', 'The resistor was broken'], 1, 'It\'s the wrong way round.'),
      gap('The fuse has ___.', ['blown'], 'Blow – blew – blown.'),
      fix('I have measure the voltage.', ['I have measured the voltage'], 'Present perfect: have + participio.'),
      tr('Scollega l\'alimentazione.', ['disconnect the power supply', 'disconnect the power'], 'Disconnect.'),
    ],
  },
  {
    id: 'pro-maintenance', area: 'technical', title: 'Maintenance and troubleshooting', titleIt: 'Manutenzione e ricerca guasti', level: 'B1', icon: '🔧', vocabCategory: 'maintenance',
    introIt: 'Descrivere un guasto, le cause probabili e le azioni fatte. Strutture chiave: present perfect ("I\'ve replaced..."), modali di deduzione ("it might be..."), passivo ("the filter was changed").',
    phrases: [
      { en: 'The machine keeps stopping.', it: 'La macchina continua a fermarsi.' },
      { en: 'It might be a worn bearing.', it: 'Potrebbe essere un cuscinetto usurato.' },
      { en: 'I\'ve replaced the belt, but the noise is still there.', it: 'Ho sostituito la cinghia, ma il rumore c\'è ancora.' },
      { en: 'Preventive maintenance is carried out every 500 hours.', it: 'La manutenzione preventiva si fa ogni 500 ore.' },
      { en: 'Please fill in the maintenance log.', it: 'Compila il registro di manutenzione.' },
      { en: 'We\'re waiting for the spare part.', it: 'Stiamo aspettando il ricambio.' },
    ],
    dialogue: [
      M('Operator', 'Line three has stopped again. It\'s the third time this morning.'),
      F('Technician', 'What does the alarm say?'),
      M('Operator', 'Motor overload on the main conveyor.'),
      F('Technician', 'OK. Overloads are often mechanical. Something might be blocking the belt, or a bearing could be worn. I\'ll lock out the machine and have a look.'),
      F('Technician', '... Found it. The bearing on the drive roller is damaged – it\'s very hot and noisy. I\'ll replace it, but we don\'t have one in stock, so the line will be down for about two hours.'),
    ],
    dialogueIt: 'La linea 3 si è fermata per la terza volta: allarme sovraccarico motore. La tecnica ipotizza una causa meccanica (blocco o cuscinetto usurato), mette in sicurezza la macchina (lockout) e trova il cuscinetto del rullo motore danneggiato. Non c\'è il ricambio a magazzino: fermo di circa due ore.',
    exercises: [
      mcq('What was the cause of the overload?', ['A blocked belt', 'A damaged bearing', 'An electrical fault'], 1, 'The bearing on the drive roller is damaged.'),
      mcq('Why will the line be down for two hours?', ['The part is not in stock.', 'The technician is busy.', 'The motor must be cooled.'], 0, 'We don\'t have one in stock.'),
      gap('It ___ be a worn bearing (possibilità).', ['might', 'could', 'may'], 'Deduzione incerta: might/could/may.'),
      gap('I\'ve ___ (replace) the belt.', ['replaced'], 'Participio regolare.'),
      fix('The machine keep stopping.', ['The machine keeps stopping'], 'Keep + -ing; 3ª persona: keeps.'),
      tr('Stiamo aspettando il ricambio.', ['we are waiting for the spare part', "we're waiting for the spare part"], 'Wait FOR.'),
    ],
  },
  {
    id: 'pro-safety', area: 'technical', title: 'Health and safety', titleIt: 'Sicurezza sul lavoro', level: 'A2', icon: '⛑️', vocabCategory: 'safety',
    introIt: 'Cartelli, DPI (PPE), istruzioni di sicurezza. Gli avvisi usano spesso l\'imperativo (Wear..., Do not...) e i modali must / mustn\'t.',
    phrases: [
      { en: 'You must wear safety glasses in this area.', it: 'In quest\'area devi indossare gli occhiali di sicurezza.' },
      { en: 'Do not operate the machine without the guard.', it: 'Non usare la macchina senza la protezione.' },
      { en: 'Press the emergency stop button.', it: 'Premi il pulsante di arresto di emergenza.' },
      { en: 'Lock out and tag out the machine before maintenance.', it: 'Blocca e segnala la macchina prima della manutenzione.' },
      { en: 'Report any accident to your supervisor.', it: 'Segnala qualsiasi incidente al tuo responsabile.' },
      { en: 'Where is the nearest fire exit?', it: 'Dov\'è l\'uscita di emergenza più vicina?' },
    ],
    dialogue: [
      F('Safety officer', 'Welcome to the plant. First, some basic rules. You must wear safety shoes and a high-visibility vest at all times.'),
      M('New worker', 'What about ear protection?'),
      F('Safety officer', 'Only in the press area – you\'ll see a blue sign. And remember: you mustn\'t use your phone while walking on the shop floor.'),
      M('New worker', 'What should I do if there\'s a fire alarm?'),
      F('Safety officer', 'Stop work, leave by the nearest exit and go to the assembly point in the car park. Don\'t use the lifts.'),
    ],
    dialogueIt: 'Regole di base: scarpe antinfortunistiche e gilet ad alta visibilità sempre; protezioni per l\'udito solo nell\'area presse (cartello blu); vietato usare il telefono camminando in reparto. In caso di allarme incendio: fermarsi, uscire dall\'uscita più vicina, andare al punto di raccolta nel parcheggio, non usare gli ascensori.',
    exercises: [
      mcq('Where must you wear ear protection?', ['Everywhere', 'In the press area', 'In the car park'], 1, 'Only in the press area.'),
      mcq('"You mustn\'t use your phone" means...', ['non sei obbligato a usarlo', 'è vietato usarlo', 'puoi usarlo'], 1, 'Mustn\'t = divieto.'),
      gap('You ___ wear safety shoes at all times (obbligo).', ['must', 'have to'], 'Obbligo: must / have to.'),
      tr('Non usare gli ascensori.', ["don't use the lifts", 'do not use the lifts', "don't use the elevators", 'do not use the elevators'], 'Imperativo negativo: Don\'t + verbo.'),
    ],
  },
  {
    id: 'pro-quality', area: 'technical', title: 'Quality control', titleIt: 'Controllo qualità', level: 'B1', icon: '✅', vocabCategory: 'manufacturing',
    introIt: 'Ispezioni, non conformità, azioni correttive. Il linguaggio della qualità è preciso e spesso al passivo.',
    phrases: [
      { en: 'Ten parts were inspected and two were rejected.', it: 'Sono stati ispezionati dieci pezzi e due sono stati scartati.' },
      { en: 'The dimension is out of tolerance.', it: 'La quota è fuori tolleranza.' },
      { en: 'We need to find the root cause.', it: 'Dobbiamo trovare la causa principale.' },
      { en: 'A corrective action has been opened.', it: 'È stata aperta un\'azione correttiva.' },
      { en: 'The batch is on hold until further notice.', it: 'Il lotto è bloccato fino a nuovo avviso.' },
    ],
    dialogue: [
      F('Quality inspector', 'We\'ve found a problem with batch 214. Several shafts are 0.2 millimetres too long.'),
      M('Production manager', 'How many parts are affected?'),
      F('Quality inspector', 'We measured fifty, and twelve were out of tolerance. I\'ve put the whole batch on hold.'),
      M('Production manager', 'Do we know why?'),
      F('Quality inspector', 'Not yet. It could be tool wear on the lathe. We\'ll do a root cause analysis this afternoon.'),
    ],
    dialogueIt: 'Il lotto 214 ha alberi più lunghi di 0,2 mm. Su 50 pezzi misurati, 12 sono fuori tolleranza: tutto il lotto è bloccato. Causa ancora sconosciuta, forse usura dell\'utensile del tornio; nel pomeriggio si farà l\'analisi della causa principale.',
    exercises: [
      mcq('How many parts were out of tolerance?', ['50', '12', '214'], 1, 'Twelve were out of tolerance.'),
      mcq('What might be the cause?', ['Wrong material', 'Tool wear', 'Operator error'], 1, 'It could be tool wear.'),
      gap('Ten parts ___ inspected yesterday.', ['were'], 'Passivo passato: were + participio.'),
      tr('Il lotto è bloccato.', ['the batch is on hold', 'the batch is blocked'], 'On hold = in sospeso.'),
    ],
  },
  {
    id: 'pro-industry40', area: 'technical', title: 'Industry 4.0, IoT and AI', titleIt: 'Industria 4.0, IoT e IA', level: 'B2', icon: '🌐', vocabCategory: 'it',
    introIt: 'Parlare di fabbrica connessa, dati, manutenzione predittiva, intelligenza artificiale e sistemi embedded. Utile per colloqui e per il Writing B2 (essay su tecnologia e lavoro).',
    phrases: [
      { en: 'Machines are connected to the cloud and share data in real time.', it: 'Le macchine sono connesse al cloud e condividono dati in tempo reale.' },
      { en: 'Predictive maintenance uses data to anticipate failures.', it: 'La manutenzione predittiva usa i dati per anticipare i guasti.' },
      { en: 'A digital twin is a virtual copy of a physical system.', it: 'Un gemello digitale è una copia virtuale di un sistema fisico.' },
      { en: 'The microcontroller reads the sensor and sends the data via Wi-Fi.', it: 'Il microcontrollore legge il sensore e invia i dati via Wi-Fi.' },
      { en: 'AI can detect defects that humans might miss.', it: 'L\'IA può rilevare difetti che le persone potrebbero non notare.' },
      { en: 'Cybersecurity is a major concern for connected factories.', it: 'La sicurezza informatica è una grande preoccupazione per le fabbriche connesse.' },
    ],
    dialogue: [
      M('Interviewer', 'What do you know about Industry 4.0?'),
      F('Candidate', 'In my course we built a small IoT project. We used an embedded board to read the vibration of a motor, and we sent the data to a dashboard. The idea was to detect anomalies before a failure.'),
      M('Interviewer', 'Interesting. Did you use any AI?'),
      F('Candidate', 'A simple model, yes. We trained it with data from a healthy motor, so it could recognise unusual patterns. It wasn\'t perfect, but it worked quite well.'),
      M('Interviewer', 'And what do you see as the main risks of connected factories?'),
      F('Candidate', 'I\'d say cybersecurity, and also the need for people with the right skills to interpret the data.'),
    ],
    dialogueIt: 'Durante un colloquio la candidata racconta un progetto IoT del corso: una scheda embedded misurava le vibrazioni di un motore e inviava i dati a una dashboard per rilevare anomalie. Hanno usato un semplice modello di IA addestrato su un motore sano. I rischi principali secondo lei: sicurezza informatica e mancanza di competenze per interpretare i dati.',
    exercises: [
      mcq('What did the candidate\'s project measure?', ['Temperature', 'Vibration', 'Current'], 1, 'Read the vibration of a motor.'),
      mcq('How was the AI model trained?', ['With data from a damaged motor', 'With data from a healthy motor', 'With images'], 1, 'Data from a healthy motor.'),
      gap('A digital ___ is a virtual copy of a physical system.', ['twin'], 'Digital twin.'),
      fix('The datas are sent to the cloud.', ['The data are sent to the cloud', 'The data is sent to the cloud'], 'Data non ha plurale con -s.'),
      tr('La manutenzione predittiva anticipa i guasti.', ['predictive maintenance anticipates failures', 'predictive maintenance predicts failures'], 'Present simple 3ª persona: -s.'),
    ],
  },
  /* ---------------- BUSINESS ---------------- */
  {
    id: 'pro-interview', area: 'business', title: 'Job interviews', titleIt: 'Colloqui di lavoro', level: 'B1', icon: '🤝', vocabCategory: 'work',
    introIt: 'Domande tipiche e risposte modello. Regola d\'oro: risposte concrete con un esempio (situazione → azione → risultato). Usa il present perfect per l\'esperienza ("I\'ve worked with...").',
    phrases: [
      { en: 'Could you tell me a bit about yourself?', it: 'Può parlarmi un po\' di sé?' },
      { en: 'I\'m currently studying mechatronics at an ITS.', it: 'Attualmente studio meccatronica in un ITS.' },
      { en: 'During my internship, I was responsible for...', it: 'Durante il tirocinio ero responsabile di...' },
      { en: 'I\'ve got experience with PLC programming and CAD.', it: 'Ho esperienza di programmazione PLC e CAD.' },
      { en: 'My main strength is that I\'m good at solving problems.', it: 'Il mio punto di forza è che so risolvere problemi.' },
      { en: 'I\'m sometimes too much of a perfectionist, but I\'m learning to manage my time.', it: 'A volte sono troppo perfezionista, ma sto imparando a gestire il tempo.' },
      { en: 'Do you have any questions for us? – Yes, what training opportunities are there?', it: 'Ha domande per noi? – Sì, che opportunità di formazione ci sono?' },
    ],
    dialogue: [
      F('Interviewer', 'Good morning. Could you tell me a bit about yourself?'),
      M('Candidate', 'Good morning. I\'m twenty-one and I\'m in my second year of a mechatronics course at an ITS. I\'m particularly interested in industrial automation.'),
      F('Interviewer', 'Have you got any work experience?'),
      M('Candidate', 'Yes, I did a three-month internship at a packaging company. I helped the maintenance team and I wrote a small PLC program to count rejected products.'),
      F('Interviewer', 'Why do you want to work for us?'),
      M('Candidate', 'Because you work with international customers and robotic systems. I\'d like to grow in that area and improve my English at the same time.'),
    ],
    dialogueIt: 'Il candidato si presenta (21 anni, secondo anno di meccatronica all\'ITS, interesse per l\'automazione), racconta il tirocinio di 3 mesi in un\'azienda di packaging (aiuto alla manutenzione, piccolo programma PLC per contare gli scarti) e motiva la candidatura (clienti internazionali, robotica, migliorare l\'inglese).',
    exercises: [
      mcq('How long was the candidate\'s internship?', ['Three weeks', 'Three months', 'One year'], 1, 'A three-month internship.'),
      gap('I\'m ___ (attualmente) studying mechatronics.', ['currently'], 'Currently = attualmente (actually = in realtà!).'),
      fix('I have 21 years.', ['I am 21', "I'm 21", 'I am 21 years old', "I'm 21 years old"], 'L\'età si dice con be.'),
      fix('I did an experience in a company.', ['I had an experience in a company', 'I did an internship in a company', 'I did an internship at a company'], '"Fare un\'esperienza/stage" = do an internship.'),
      tr('Sono bravo a risolvere problemi.', ["i'm good at solving problems", 'i am good at solving problems'], 'Good at + -ing.'),
      mcq('Best answer to "What\'s your main weakness?"', ['I don\'t have weaknesses.', 'I\'m sometimes impatient, but I\'m working on it by planning my tasks better.', 'I hate working.'], 1, 'Ammetti un difetto reale e mostra come lo stai migliorando.'),
    ],
  },
  {
    id: 'pro-meetings', area: 'business', title: 'Meetings', titleIt: 'Riunioni', level: 'B1', icon: '👥', vocabCategory: 'business',
    introIt: 'Espressioni per partecipare a una riunione: dare opinioni, essere d\'accordo o no in modo educato, interrompere, riassumere.',
    phrases: [
      { en: 'Shall we get started?', it: 'Iniziamo?' },
      { en: 'In my opinion, we should...', it: 'Secondo me dovremmo...' },
      { en: 'I see your point, but...', it: 'Capisco il tuo punto di vista, ma...' },
      { en: 'Sorry to interrupt, but...', it: 'Scusa se interrompo, ma...' },
      { en: 'Could you clarify that, please?', it: 'Potresti chiarire, per favore?' },
      { en: 'So, to sum up, we\'ve agreed to...', it: 'Quindi, per riassumere, abbiamo deciso di...' },
      { en: 'Let\'s move on to the next point.', it: 'Passiamo al punto successivo.' },
    ],
    dialogue: [
      F('Manager', 'OK, shall we get started? The first point is the delay on the new line.'),
      M('Engineer', 'In my opinion, the main problem is the supplier. The sensors arrived two weeks late.'),
      F('Manager', 'I see your point, but we also had problems with the software.'),
      M('Engineer', 'That\'s true. Maybe we could ask the software team for extra support.'),
      F('Manager', 'Good idea. So, to sum up: we\'ll contact the supplier about delivery times and ask for help from the software team. Let\'s move on.'),
    ],
    dialogueIt: 'Riunione sul ritardo della nuova linea. L\'ingegnere incolpa il fornitore (sensori arrivati con 2 settimane di ritardo); la manager ricorda anche i problemi software. Decisione: contattare il fornitore sui tempi di consegna e chiedere supporto al team software.',
    exercises: [
      mcq('What did they decide?', ['To change supplier', 'To contact the supplier and ask the software team for help', 'To stop the project'], 1, 'To sum up...'),
      mcq('Polite way to disagree:', ['You\'re wrong.', 'I see your point, but...', 'No way.'], 1, 'Disaccordo cortese.'),
      gap('Let\'s move ___ to the next point.', ['on'], 'Move on = passare oltre.'),
      order(['Could you clarify that please'], 'Richiesta cortese con could.'),
    ],
  },
  {
    id: 'pro-emails', area: 'business', title: 'Professional emails', titleIt: 'Email professionali', level: 'B1', icon: '✉️', vocabCategory: 'business',
    introIt: 'Struttura dell\'email formale (dal materiale della docente: oggetto, saluto, scopo, corpo, chiusura). Niente contrazioni nel registro formale. Dear Mr/Ms + cognome → Yours sincerely; Dear Sir or Madam → Yours faithfully; più neutro: Kind regards / Best regards.',
    phrases: [
      { en: 'I am writing to enquire about...', it: 'Scrivo per avere informazioni su...' },
      { en: 'I am writing with regard to your order no. 4521.', it: 'Scrivo in merito al vostro ordine n. 4521.' },
      { en: 'Please find attached the technical drawing.', it: 'In allegato trova il disegno tecnico.' },
      { en: 'Could you please confirm the delivery date?', it: 'Potrebbe confermare la data di consegna?' },
      { en: 'I apologise for the inconvenience.', it: 'Mi scuso per il disagio.' },
      { en: 'I look forward to hearing from you.', it: 'Resto in attesa di un suo riscontro.' },
      { en: 'Kind regards,', it: 'Cordiali saluti,' },
    ],
    dialogue: [
      F('Colleague', 'Can you write to the supplier about the late motors?'),
      M('You', 'Sure. I\'ll start with "Dear Mr Collins, I am writing with regard to order 4521", then explain that the motors haven\'t arrived and ask them to confirm a new delivery date.'),
      F('Colleague', 'Good. Don\'t forget to attach the purchase order. And keep it polite – they\'re an important supplier.'),
      M('You', 'Of course. I\'ll finish with "I look forward to hearing from you. Kind regards."'),
    ],
    dialogueIt: 'Pianificazione di un\'email al fornitore per motori in ritardo: saluto formale con cognome, riferimento all\'ordine, spiegazione del problema, richiesta di nuova data, allegato dell\'ordine d\'acquisto, chiusura cortese.',
    exercises: [
      mcq('Formal opening when you don\'t know the name:', ['Hi there,', 'Dear Sir or Madam,', 'Hello friend,'], 1, 'Dear Sir or Madam (→ Yours faithfully).'),
      mcq('Which is NOT appropriate in a formal email?', ['I look forward to hearing from you.', 'Thanks a lot, mate!', 'Please find attached...'], 1, 'Troppo informale.'),
      gap('Please find ___ the invoice.', ['attached'], 'Please find attached = in allegato.'),
      fix('I write you for ask information.', ['I am writing to ask for information', "I'm writing to ask for information", 'I am writing to you to ask for information'], 'I am writing to + verbo; ask FOR information.'),
      tr('Resto in attesa di una sua risposta.', ['i look forward to hearing from you', 'i look forward to your reply'], 'Look forward to + -ing.'),
    ],
  },
  {
    id: 'pro-phone', area: 'business', title: 'Phone calls', titleIt: 'Telefonate', level: 'A2', icon: '📞', vocabCategory: 'business',
    introIt: 'Frasi fisse per rispondere, chiedere di qualcuno, lasciare un messaggio, fare lo spelling. Al telefono "This is Marco" (non "I am Marco").',
    phrases: [
      { en: 'Hello, this is Marco from Tecno Srl.', it: 'Pronto, sono Marco della Tecno Srl.' },
      { en: 'Could I speak to Ms Lee, please?', it: 'Potrei parlare con la signora Lee?' },
      { en: 'Hold on, please. / One moment, please.', it: 'Attenda in linea.' },
      { en: 'I\'m afraid she\'s in a meeting.', it: 'Purtroppo è in riunione.' },
      { en: 'Can I take a message?', it: 'Vuole lasciare un messaggio?' },
      { en: 'Could you spell that, please?', it: 'Può fare lo spelling?' },
      { en: 'Sorry, the line is bad. Could you repeat that?', it: 'Scusi, la linea è disturbata. Può ripetere?' },
    ],
    dialogue: [
      F('Receptionist', 'Good morning, RoboTech. How can I help you?'),
      M('Caller', 'Hello, this is Luca Bianchi from Meccanica Srl. Could I speak to Mr Turner, please?'),
      F('Receptionist', 'I\'m afraid he\'s not available at the moment. Can I take a message?'),
      M('Caller', 'Yes, please. Could you ask him to call me back about the robot installation? My number is 0039 333 456 789.'),
      F('Receptionist', 'Could you spell your surname, please?'),
      M('Caller', 'B-I-A-N-C-H-I.'),
      F('Receptionist', 'Thank you. I\'ll give him the message.'),
    ],
    dialogueIt: 'Luca Bianchi chiama la RoboTech e chiede del signor Turner, che non è disponibile. Lascia un messaggio: richiamarlo per l\'installazione del robot, con il suo numero; la receptionist chiede lo spelling del cognome.',
    exercises: [
      mcq('Why is Luca calling?', ['To order a robot', 'About a robot installation', 'To complain'], 1, 'About the robot installation.'),
      mcq('How do you introduce yourself on the phone?', ['I am Luca.', 'This is Luca.', 'Here Luca.'], 1, 'This is...'),
      gap('Could you ___ me back later?', ['call', 'ring', 'phone'], 'Call back = richiamare.'),
      tr('Può ripetere, per favore?', ['could you repeat that please', 'can you repeat that please', 'could you repeat please', 'can you repeat please'], 'Could/Can you repeat...?'),
    ],
  },
  {
    id: 'pro-presenting', area: 'business', title: 'Presenting a project', titleIt: 'Presentare un progetto', level: 'B2', icon: '📊', vocabCategory: 'techdocs',
    introIt: 'Struttura di una breve presentazione tecnica (es. project work dell\'ITS): introduzione, obiettivo, metodo, risultati, conclusioni. Ottimo anche per lo Speaking B2.',
    phrases: [
      { en: 'Today I\'d like to present our final project.', it: 'Oggi vorrei presentare il nostro progetto finale.' },
      { en: 'The aim of the project was to...', it: 'L\'obiettivo del progetto era...' },
      { en: 'First of all, ... Then, ... Finally, ...', it: 'Prima di tutto... Poi... Infine...' },
      { en: 'As you can see in this diagram, ...', it: 'Come potete vedere in questo schema...' },
      { en: 'The results show that cycle time was reduced by 15%.', it: 'I risultati mostrano che il tempo ciclo è stato ridotto del 15%.' },
      { en: 'If we had had more time, we would have tested it on a real line.', it: 'Se avessimo avuto più tempo, l\'avremmo testato su una linea reale.' },
      { en: 'Thank you for your attention. Are there any questions?', it: 'Grazie per l\'attenzione. Ci sono domande?' },
    ],
    dialogue: [
      F('Student', 'Good morning, everyone. Today I\'d like to present our project: an automatic sorting system for small metal parts.'),
      F('Student', 'The aim was to reduce manual work and errors. We used an inductive sensor, a camera and a small robot arm controlled by a PLC.'),
      F('Student', 'As you can see in this chart, the error rate dropped from four per cent to less than one per cent.'),
      F('Student', 'However, the system is still too slow for high volumes. If we had had a faster camera, we would have reached our target speed.'),
      F('Student', 'Thank you for your attention. Are there any questions?'),
    ],
    dialogueIt: 'Presentazione di un sistema automatico di smistamento di piccoli pezzi metallici (sensore induttivo, telecamera, braccio robotico controllato da PLC). Il tasso di errore è sceso dal 4% a meno dell\'1%, ma il sistema è ancora troppo lento per grandi volumi: con una telecamera più veloce avrebbero raggiunto la velocità obiettivo.',
    exercises: [
      mcq('What was the result?', ['Errors increased.', 'Errors fell to under 1%.', 'Speed doubled.'], 1, 'Dropped from 4% to less than 1%.'),
      mcq('What is the main limitation?', ['Cost', 'Speed', 'Accuracy'], 1, 'Still too slow for high volumes.'),
      gap('If we had had more time, we would ___ tested it.', ['have'], 'Terzo condizionale: would have + participio.'),
      gap('The aim of the project ___ to reduce errors.', ['was'], 'The aim was to...'),
    ],
  },
]

export const PRO_UNITS: ProUnit[] = RAW.map((u) => ({
  ...u,
  exercises: u.exercises.map((e, i) => ({ ...e, id: `${u.id}:ex:${i}`, topic: u.id })),
}))
export const PRO_BY_ID: Record<string, ProUnit> = Object.fromEntries(PRO_UNITS.map((u) => [u.id, u]))
