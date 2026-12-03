import type { MockExam } from '../../types/content'

const AH = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
const AG = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
const AD = ['A', 'B', 'C', 'D']

/**
 * Simulazione B2 First — CONTENUTI ORIGINALI scritti per la piattaforma.
 * Struttura conforme al formato ufficiale (cambridgeenglish.org, "B2 First – exam format"):
 * Reading and Use of English 1h15, 7 parti, 52 domande (40%); Writing 1h20, 2 parti (20%);
 * Listening ~40 min, 4 parti, 30 domande; Speaking 14 min, 4 parti.
 */
export const B2_FIRST_MOCK: MockExam = {
  id: 'b2-mock-1', exam: 'B2', title: 'B2 First – Simulazione 1',
  note: 'Test originale creato per la piattaforma seguendo il formato ufficiale B2 First. Non è materiale Cambridge. Il punteggio mostrato è solo indicativo (percentuale di risposte corrette), non un punteggio della Cambridge English Scale.',
  papers: [
    {
      id: 'rue', title: 'Reading and Use of English', titleIt: 'Lettura e uso della lingua', minutes: 75, weightPct: 40,
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Multiple-choice cloze (8 questions)', instructions: 'For questions 1–8, read the text below and decide which answer (A, B, C or D) best fits each gap.', instructionsIt: 'Testo con 8 spazi: scegli la parola giusta tra 4 (collocazioni, phrasal verbs, sfumature di significato).',
          strategyIt: 'Le opzioni hanno significati vicini: decide la struttura (preposizione dopo, collocazione fissa, verbo + -ing/to). Leggi la frase intera.',
          texts: [{ title: 'Working from anywhere', body: 'Ten years ago, very few companies allowed their staff to work from home. Today, remote work has become a (1) ...... part of many people\'s lives. Supporters say it (2) ...... employees to organise their time more efficiently and avoid long journeys. However, not everyone has (3) ...... to the change easily. Some workers miss the social (4) ...... of the office, while others find it hard to (5) ...... a clear line between work and free time. Managers, too, have had to (6) ...... new ways of checking progress without constantly contacting their teams. Experts believe the most successful companies will be those that (7) ...... a balance, offering flexibility while still giving people the (8) ...... to meet face to face.' }],
          questions: [
            { n: 1, o: ['normal', 'usual', 'regular', 'common'], a: 2, ex: 'A regular part of life = una parte abituale. "Normal/usual part" sono meno naturali; "common" non si usa con "part of people\'s lives" in questo senso.', topic: 'm4-collocations' },
            { n: 2, o: ['lets', 'allows', 'makes', 'gives'], a: 1, ex: 'Allow somebody TO do: "lets" vuole l\'infinito senza to; "makes" anche.', topic: 'm3-verb-patterns' },
            { n: 3, o: ['adapted', 'adjusted', 'fitted', 'suited'], a: 0, ex: 'Adapt to a change. (Adjust to è possibile ma "adapted to the change easily" è la collocazione più comune; fitted/suited non vanno con "to the change".)', topic: 'm4-collocations' },
            { n: 4, o: ['side', 'part', 'face', 'area'], a: 0, ex: 'The social side of = l\'aspetto sociale di.', topic: 'm4-collocations' },
            { n: 5, o: ['draw', 'make', 'put', 'take'], a: 0, ex: 'Draw a line between = tracciare un confine tra.', topic: 'm4-collocations' },
            { n: 6, o: ['come up with', 'take up', 'look into', 'set off'], a: 0, ex: 'Come up with = ideare, trovare (idee/metodi).', topic: 'm3-phrasal-verbs' },
            { n: 7, o: ['hit', 'strike', 'reach', 'get'], a: 1, ex: 'Strike a balance = trovare un equilibrio (collocazione fissa).', topic: 'm4-collocations' },
            { n: 8, o: ['chance', 'luck', 'occasion', 'possibility'], a: 0, ex: 'The chance to do something. "Occasion" è un falso amico (= evento speciale).', topic: 'm3-confusing-words' },
          ],
        },
        {
          id: 'p2', title: 'Part 2', task: 'Open cloze (8 questions)', instructions: 'For questions 9–16, read the text below and think of the word which best fits each gap. Use only one word in each gap.', instructionsIt: 'Testo con 8 spazi: scrivi UNA parola (grammatica).',
          strategyIt: 'Cerca: preposizioni dipendenti, articoli, pronomi relativi, ausiliari, connettivi (despite, although), parti di espressioni fisse (as well as, in order to).',
          texts: [{ title: 'The first electric cars', body: 'Many people believe that electric cars are a modern invention, but in fact they were popular more (9) ...... a hundred years ago. In the early 1900s, around a third of the cars in American cities ran (10) ...... electricity. They were quiet and clean, and, unlike petrol cars, they did not need to (11) ...... started by hand. So why did they disappear? The main reason was that petrol became cheap, (12) ...... meant that long journeys were suddenly affordable. Electric cars, (13) ...... the other hand, could only travel short distances before their batteries needed recharging. (14) ...... the 1930s, they had almost completely vanished. It was not (15) ...... the beginning of this century that improvements in battery technology made them a realistic alternative once again, and today their sales are growing faster (16) ...... ever.' }],
          questions: [
            { n: 9, a: ['than'], ex: 'More than = più di.', topic: 'm1-comparatives' },
            { n: 10, a: ['on'], ex: 'Run on electricity = funzionare a elettricità.', topic: 'm1-prepositions' },
            { n: 11, a: ['be'], ex: 'Passivo dopo need to: need to be started.', topic: 'm3-passive' },
            { n: 12, a: ['which'], ex: 'Which riferito all\'intera frase precedente (relativa non definente).', topic: 'm3-relative' },
            { n: 13, a: ['on'], ex: 'On the other hand = d\'altra parte.', topic: 'm3-linkers' },
            { n: 14, a: ['By'], ex: 'By the 1930s = entro gli anni \'30 (+ past perfect).', topic: 'm3-past-perfect' },
            { n: 15, a: ['until', 'till'], ex: 'It was not until... that = solo quando...', topic: 'm3-linkers' },
            { n: 16, a: ['than'], ex: 'Faster than ever.', topic: 'm1-comparatives' },
          ],
        },
        {
          id: 'p3', title: 'Part 3', task: 'Word formation (8 questions)', instructions: 'For questions 17–24, read the text below. Use the word given in capitals at the end of some of the lines to form a word that fits in the gap in the same line.', instructionsIt: 'Trasforma la parola in maiuscolo per completare il testo (prefissi, suffissi, negativi, plurali).',
          strategyIt: 'Decidi prima la CATEGORIA (nome, aggettivo, avverbio, verbo) guardando le parole intorno. Poi chiediti: serve un negativo? un plurale?',
          texts: [{ title: 'A career in robotics', body: 'Robotics is one of the fastest-growing areas of (17) ...... (EMPLOY) in Europe. Companies are looking for technicians who can install and maintain robots (18) ...... (SAFE). One of the most important (19) ...... (QUALIFY) is a good understanding of electronics and programming. However, employers also value (20) ...... (CREATE) and the ability to work in a team. Many young people are (21) ...... (AWARE) of the opportunities available, because robotics is often seen as a subject only for university graduates. In (22) ...... (REAL), many technical schools offer excellent courses. The work can be (23) ...... (CHALLENGE), but it is also very rewarding, and salaries are (24) ...... (GENERAL) higher than in many other technical jobs.' }],
          questions: [
            { n: 17, root: 'EMPLOY', a: ['employment'], ex: 'Dopo "areas of" serve un nome: employment.', topic: 'm4-word-formation' },
            { n: 18, root: 'SAFE', a: ['safely'], ex: 'Avverbio che modifica "install and maintain".', topic: 'm4-word-formation' },
            { n: 19, root: 'QUALIFY', a: ['qualifications'], ex: 'One of the + nome plurale.', topic: 'm4-word-formation' },
            { n: 20, root: 'CREATE', a: ['creativity'], ex: 'Nome astratto, oggetto di value.', topic: 'm4-word-formation' },
            { n: 21, root: 'AWARE', a: ['unaware'], ex: 'Il senso è negativo (because... seen as only for graduates): unaware.', topic: 'm4-word-formation' },
            { n: 22, root: 'REAL', a: ['reality'], ex: 'In reality = in realtà.', topic: 'm4-word-formation' },
            { n: 23, root: 'CHALLENGE', a: ['challenging'], ex: 'Aggettivo dopo can be: challenging = impegnativo.', topic: 'm4-word-formation' },
            { n: 24, root: 'GENERAL', a: ['generally'], ex: 'Avverbio: are generally higher.', topic: 'm4-word-formation' },
          ],
        },
        {
          id: 'p4', title: 'Part 4', task: 'Key word transformation (6 questions, 2 marks each)', instructions: 'For questions 25–30, complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between two and five words, including the word given.', instructionsIt: 'Riscrivi la frase con la parola data (non modificarla), usando da 2 a 5 parole.',
          strategyIt: 'Identifica la struttura richiesta (passivo, condizionale, reported speech, wish, comparativo...). Conta le parole: le contrazioni contano come due (didn\'t = did not). Ogni domanda vale fino a 2 punti.',
          questions: [
            { n: 25, q: 'I regret not studying harder for the test.', key: 'WISH', first: 'I ______ harder for the test.', a: ['wish I had studied', 'wish i\'d studied'], marks: 2, ex: 'Wish + past perfect per rimpianti sul passato.', topic: 'm4-wish' },
            { n: 26, q: 'Somebody is going to repair the machine tomorrow.', key: 'BE', first: 'The machine ______ tomorrow.', a: ['is going to be repaired', 'will be repaired'], marks: 2, ex: 'Passivo futuro: is going to be + participio.', topic: 'm3-passive' },
            { n: 27, q: '"Don\'t touch the cables," the technician told us.', key: 'NOT', first: 'The technician told ______ the cables.', a: ['us not to touch'], marks: 2, ex: 'Reported command negativo: tell somebody not to do.', topic: 'm3-reported' },
            { n: 28, q: 'It\'s possible that Anna forgot about the meeting.', key: 'MIGHT', first: 'Anna ______ about the meeting.', a: ['might have forgotten'], marks: 2, ex: 'Deduzione sul passato: might have + participio.', topic: 'm4-modals-perfect' },
            { n: 29, q: 'We didn\'t go out because it was raining.', key: 'IF', first: 'We would have gone out ______ raining.', a: ['if it had not been', 'if it hadn\'t been'], marks: 2, ex: 'Terzo condizionale: if + past perfect. All\'esame le forme contratte contano come due parole: "if it hadn\'t been" = 5 parole.', topic: 'm4-third-conditional' },
            { n: 30, q: 'This is the first time I have used this software.', key: 'NEVER', first: 'I ______ this software before.', a: ['have never used'], marks: 2, ex: 'The first time... = I have never... before.', topic: 'm2-present-perfect' },
          ],
        },
        {
          id: 'p5', title: 'Part 5', task: 'Multiple choice (long text, 6 questions, 2 marks each)', instructions: 'You are going to read an article. For questions 31–36, choose the answer (A, B, C or D) which you think fits best according to the text.', instructionsIt: 'Testo lungo con 6 domande su opinioni, atteggiamenti, significato di espressioni e riferimenti.',
          strategyIt: 'Le domande seguono il testo. Per le domande su "it/this/they" leggi la frase precedente. Per il significato di un\'espressione, leggi il contesto intorno.',
          texts: [{ title: 'Learning to fail', body: 'When Marta Ricci joined a small engineering start-up after graduating, she expected to spend her days designing clever machines. Instead, she spent her first three months watching her prototypes break. "Every Friday we tested what we had built during the week," she recalls, "and every Friday something went wrong. A motor overheated, a sensor gave strange readings, a part simply snapped."\n\nAt university, Marta had been one of the top students in her year. She was used to getting things right, and the constant failures hit her hard. "I started to wonder whether I was really cut out for this job. I would go home and replay every mistake in my head."\n\nThe turning point came during a conversation with the company\'s founder, a former aircraft engineer called Paul Grant. Rather than criticising her, he asked her to write down exactly what had gone wrong each week and what she had learnt from it. "At first it felt like a punishment," Marta admits, "but after a month I realised I had a notebook full of knowledge that no textbook could give me."\n\nGrant believes that this approach is essential in engineering. "Students are trained to avoid mistakes because mistakes cost marks. But in real development work, a failed test is information. If you\'re afraid of failure, you test less, and you learn less." He is critical of companies that punish employees for honest errors, arguing that such cultures encourage people to hide problems until they become serious.\n\nNot everyone agrees. Some engineers point out that in certain industries – aviation or medicine, for example – mistakes can have tragic consequences, and that a culture which celebrates failure could lead to carelessness. Grant accepts this, but insists there is a difference. "Of course the final product must be safe. I\'m talking about the development stage, where failing early and cheaply prevents failing later and expensively."\n\nFour years on, Marta now leads her own team. Her first rule for new members? "Break things on Friday – and write down why."' }],
          questions: [
            { n: 31, q: 'What does Marta say about her first months at the company?', o: ['She was given too much responsibility.', 'Her work did not go as she had hoped.', 'She found the weekly tests unnecessary.', 'She was surprised by how simple the machines were.'], a: 1, marks: 2 },
            { n: 32, q: 'What does "cut out for this job" mean in the second paragraph?', o: ['trained for', 'well paid for', 'suited to', 'interested in'], a: 2, marks: 2 },
            { n: 33, q: 'How did Marta feel about Paul Grant\'s suggestion at first?', o: ['She thought it was a kind of penalty.', 'She was grateful for his help.', 'She thought it would take too much time.', 'She was confused by his instructions.'], a: 0, marks: 2 },
            { n: 34, q: 'According to Grant, why is fear of failure a problem?', o: ['It makes students study less.', 'It reduces the amount of testing and learning.', 'It increases the cost of products.', 'It makes managers too strict.'], a: 1, marks: 2 },
            { n: 35, q: 'What criticism of Grant\'s approach is mentioned in the fifth paragraph?', o: ['It is too expensive for small companies.', 'It is only suitable for students.', 'It may make people less careful in some fields.', 'It does not work in the development stage.'], a: 2, marks: 2 },
            { n: 36, q: 'What is the writer\'s main purpose in the article?', o: ['To describe how one engineer learnt to value mistakes', 'To criticise the way universities train engineers', 'To compare safety rules in different industries', 'To explain how to start an engineering company'], a: 0, marks: 2 },
          ],
        },
        {
          id: 'p6', title: 'Part 6', task: 'Gapped text (6 questions, 2 marks each)', instructions: 'You are going to read an article. Six sentences have been removed from the article. Choose from the sentences A–G the one which fits each gap (37–42). There is one extra sentence which you do not need to use.', instructionsIt: 'Inserisci 6 frasi tolte da un testo, scegliendo tra 7 (A–G).',
          strategyIt: 'Leggi tutto il testo prima. Cerca legami: pronomi (this, they, it), riferimenti temporali, contrasti (however, but). Dopo aver inserito una frase, rileggi il paragrafo per verificare il senso.',
          texts: [
            { title: 'The quiet revolution in farming', body: 'Walk onto a modern farm and you may be surprised by how little you hear. The noise of large tractors is being replaced by the gentle hum of small electric robots. (37) ...... They move slowly between the rows of plants, checking each one individually.\n\nThe idea is simple. Instead of spraying a whole field with chemicals, a robot uses cameras to identify weeds and removes them one by one. (38) ...... In some trials, farmers have reduced their use of chemicals by more than 80%.\n\nOf course, the technology is not cheap. (39) ...... For this reason, several companies now offer robots as a service: farmers pay a monthly fee rather than buying the machines outright.\n\nThere are other challenges, too. Robots work well on flat, regular fields, but many farms are on hills or have stony soil. (40) ...... Engineers are now developing machines with flexible legs instead of wheels.\n\nSome farm workers fear that robots will take their jobs. (41) ...... Farmers report that their employees now spend less time on repetitive physical work and more time on tasks such as planning, maintenance and quality control.\n\nWhatever the future holds, one thing seems certain. (42) ...... The question is no longer whether robots will become part of agriculture, but how quickly.' },
            { title: 'Sentences', body: 'A A single machine can cost as much as a new tractor.\nB In these conditions, many current models get stuck or fall over.\nC This is better for the environment and saves money.\nD So far, however, the evidence suggests that the nature of the work is changing rather than disappearing.\nE Farms will need people with technical skills as well as knowledge of the land.\nF Most of them are no bigger than a supermarket trolley.\nG Tractors have been used on farms for more than a hundred years.' },
          ],
          questions: [
            { n: 37, o: AG, a: 5, marks: 2 },
            { n: 38, o: AG, a: 2, marks: 2 },
            { n: 39, o: AG, a: 0, marks: 2 },
            { n: 40, o: AG, a: 1, marks: 2 },
            { n: 41, o: AG, a: 3, marks: 2 },
            { n: 42, o: AG, a: 4, marks: 2 },
          ],
        },
        {
          id: 'p7', title: 'Part 7', task: 'Multiple matching (10 questions)', instructions: 'You are going to read about four young people who changed careers. For questions 43–52, choose from the people (A–D). The people may be chosen more than once.', instructionsIt: 'Quattro testi: per ogni affermazione indica a quale persona si riferisce (le persone possono ripetersi).',
          strategyIt: 'Leggi prima le domande, poi un testo alla volta segnando quali domande corrispondono. Le parole delle domande sono parafrasate nei testi.',
          texts: [
            { label: 'A – Sofia', body: 'I trained as an accountant, but sitting at a desk all day made me miserable. I took an evening course in electrical installation, and at first my family thought I was crazy to give up a secure job. Now I run my own small business. The money was poor for the first two years, but I\'ve never regretted my decision.' },
            { label: 'B – James', body: 'I was a chef for six years. The hours were terrible and I never saw my friends. A customer who worked in IT suggested I try coding, so I followed some free online courses. The hardest thing was learning to think logically rather than creatively. Today I build apps for restaurants, so my old experience is actually very useful.' },
            { label: 'C – Amira', body: 'After university I worked in marketing, which I enjoyed, but I wanted to do something with my hands. I became an apprentice in a company that repairs wind turbines. I was the only woman in my group, which was a bit strange at first, but my colleagues were very supportive. The physical side of the job was harder than I expected.' },
            { label: 'D – Luca', body: 'I worked in a shop and got bored very quickly. I had always loved cars, so I studied to become a mechatronics technician for electric vehicles. I had to borrow money to pay for the course, which was stressful. However, I found a job before I had even finished, because there is a shortage of trained technicians.' },
          ],
          questions: [
            { n: 43, q: 'Which person says their family did not support their choice at first?', o: AD, a: 0 },
            { n: 44, q: 'Which person uses knowledge from their previous job?', o: AD, a: 1 },
            { n: 45, q: 'Which person found the job more physically demanding than they thought?', o: AD, a: 2 },
            { n: 46, q: 'Which person got into debt to train?', o: AD, a: 3 },
            { n: 47, q: 'Which person learnt without paying?', o: AD, a: 1 },
            { n: 48, q: 'Which person is self-employed?', o: AD, a: 0 },
            { n: 49, q: 'Which person had a job offer before completing their training?', o: AD, a: 3 },
            { n: 50, q: 'Which person mentions a change in the way they had to think?', o: AD, a: 1 },
            { n: 51, q: 'Which person felt different from the other trainees?', o: AD, a: 2 },
            { n: 52, q: 'Which person earned little at the start?', o: AD, a: 0 },
          ],
        },
      ],
    },
    {
      id: 'w', title: 'Writing', titleIt: 'Scrittura', minutes: 80, weightPct: 20,
      criteria: ['Content', 'Communicative Achievement', 'Organisation', 'Language'],
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Essay (140–190 words, compulsory)', instructions: 'You must answer this question. Write your answer in 140–190 words in an appropriate style.', instructionsIt: 'Saggio obbligatorio: discuti i due punti dati e aggiungi un TUO terzo punto.',
          strategyIt: 'Introduzione (riformula la domanda) – paragrafo punto 1 – paragrafo punto 2 – paragrafo tua idea – conclusione con opinione chiara. Connettivi: Firstly, Moreover, On the other hand, In conclusion.',
          questions: [{ n: 1, a: [] }],
          open: { kind: 'writing', prompts: [{ title: 'Question 1 – Essay', body: 'In your English class you have been talking about technology and work. Now your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and give reasons for your point of view.\n\n"Will robots and artificial intelligence create more jobs than they destroy?"\n\nNotes – write about:\n1. jobs in factories\n2. new skills people will need\n3. ............ (your own idea)', minWords: 140, maxWords: 190, register: 'neutral' }] },
        },
        {
          id: 'p2', title: 'Part 2', task: 'Choice of task (140–190 words)', instructions: 'Write an answer to ONE of the questions 2–4 in this part. Write your answer in 140–190 words in an appropriate style.', instructionsIt: 'Scegli UNO tra articolo, email/lettera, recensione o report.',
          strategyIt: 'Scegli il tipo di testo che conosci meglio. Rispetta il registro: article = coinvolgente; email formale = cortese; review = descrivi + valuta + consiglia; report = titoli e paragrafi, tono neutro.',
          questions: [{ n: 2, a: [] }],
          open: { kind: 'writing', prompts: [
            { title: 'Question 2 – Article', body: 'You see this announcement on an English-language website for young people.\n\nArticles wanted!\nA SKILL I\'M PROUD OF\nTell us about a practical skill you have learnt. How did you learn it? How has it been useful in your life?\nThe best articles will be published next month.\n\nWrite your article.', minWords: 140, maxWords: 190, register: 'neutral', choice: true },
            { title: 'Question 3 – Email', body: 'You have received this email from your English-speaking friend Chris.\n\n"I\'m thinking of doing a technical course instead of going to university. You did a course like this – what was it like? What advice would you give me? Do you think I\'ll find a job easily afterwards?"\n\nWrite your email.', minWords: 140, maxWords: 190, register: 'informal', choice: true },
            { title: 'Question 4 – Review', body: 'You see this announcement in an English-language magazine.\n\nReviews wanted!\nAPPS THAT MAKE LIFE EASIER\nHave you used an app that helps you study, work or organise your time? Write a review telling us what the app does, what you like and dislike about it, and whether you would recommend it to other people.\n\nWrite your review.', minWords: 140, maxWords: 190, register: 'neutral', choice: true },
          ] },
        },
      ],
    },
    {
      id: 'l', title: 'Listening', titleIt: 'Ascolto', minutes: 40, weightPct: null,
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Multiple choice (8 extracts)', instructions: 'You will hear people talking in eight different situations. For questions 1–8, choose the best answer (A, B or C).', instructionsIt: 'Otto brevi estratti non collegati: una domanda ciascuno (scopo, opinione, sentimento, luogo).',
          strategyIt: 'Leggi la domanda prima dell\'audio: ti dice cosa ascoltare (opinione? scopo?). Le parole delle opzioni sbagliate vengono spesso dette nell\'audio.',
          audio: [
            { label: 'Extract 1', lines: [{ s: 'Woman', t: 'I wasn\'t sure about the course at first – it seemed very theoretical. But the lab sessions changed my mind completely. Being able to test things myself made all the difference.', v: 'f' }] },
            { label: 'Extract 2', lines: [{ s: 'Man', t: 'I\'m calling about the delivery of the motors. Your website says three days, but it\'s been over a week. I\'m not asking for a refund – I just need to know when they\'ll arrive, because our production line is waiting.', v: 'm' }] },
            { label: 'Extract 3', lines: [{ s: 'Woman', t: 'Did you see the new manager\'s presentation?', v: 'f' }, { s: 'Man', t: 'Yes. The ideas were fine, to be honest, but she spoke so fast that half the room looked lost.', v: 'm' }, { s: 'Woman', t: 'Exactly what I thought.', v: 'f' }] },
            { label: 'Extract 4', lines: [{ s: 'Man', t: 'People think working nights is the worst part of being a nurse. Actually, you get used to that. What I find hard is when there aren\'t enough of us on a shift, and you can\'t give patients the time they need.', v: 'm' }] },
            { label: 'Extract 5', lines: [{ s: 'Woman', t: 'Welcome aboard. Please keep your bags under the seat in front of you. The café is in coach C, and we\'ll be arriving in Edinburgh at four fifteen.', v: 'f' }] },
            { label: 'Extract 6', lines: [{ s: 'Man', t: 'I\'ve read loads of reviews saying this phone has the best camera on the market. Well, I\'m a photographer and I disagree – in low light it\'s no better than my old one. The battery, on the other hand, is brilliant.', v: 'm' }] },
            { label: 'Extract 7', lines: [{ s: 'Woman', t: 'So, before you start the machine, check that the guard is closed. If the red light comes on, stop immediately and call your supervisor. Don\'t try to fix it yourself.', v: 'f' }] },
            { label: 'Extract 8', lines: [{ s: 'Man', t: 'When I moved abroad, I thought the language would be the biggest problem. In fact, I picked it up quite quickly. What I really struggled with was being so far from my family.', v: 'm' }] },
          ],
          questions: [
            { n: 1, q: 'What does the woman say about the course?', o: ['The practical work was what she valued most.', 'It was too theoretical overall.', 'The lab sessions were badly organised.'], a: 0 },
            { n: 2, q: 'Why is the man calling?', o: ['To ask for his money back', 'To find out about a delivery date', 'To change his order'], a: 1 },
            { n: 3, q: 'What do the speakers agree about the presentation?', o: ['The ideas were weak.', 'It was too long.', 'The speaker talked too quickly.'], a: 2 },
            { n: 4, q: 'What does the nurse find most difficult?', o: ['Working at night', 'Not having enough staff', 'Dealing with difficult patients'], a: 1 },
            { n: 5, q: 'Where is the woman speaking?', o: ['On a plane', 'On a train', 'On a bus'], a: 1 },
            { n: 6, q: 'What is the man\'s opinion of the phone?', o: ['The camera is disappointing in some conditions.', 'The battery doesn\'t last long.', 'It\'s the best phone he has had.'], a: 0 },
            { n: 7, q: 'What is the woman doing?', o: ['Complaining about a machine', 'Giving safety instructions', 'Explaining how to repair a fault'], a: 1 },
            { n: 8, q: 'What was the man\'s main difficulty abroad?', o: ['Learning the language', 'Missing his family', 'Finding work'], a: 1 },
          ],
        },
        {
          id: 'p2', title: 'Part 2', task: 'Sentence completion (10 questions)', instructions: 'You will hear a talk. For questions 9–18, complete the sentences with a word or short phrase.', instructionsIt: 'Monologo di 3–4 minuti: completa 10 frasi con le parole che senti.',
          strategyIt: 'Le risposte sono parole dette nell\'audio, nello stesso ordine delle frasi. Spesso vengono nominate due possibilità: ascolta quale è quella giusta.',
          audio: [{ label: 'Part 2', lines: [{ s: 'Speaker', t: 'Hi, I\'m Daniel Ross, and I design prosthetic hands using 3D printing. I got interested in this field when I was nineteen, not at university, but while volunteering at a hospital in Kenya. I met a boy who had lost his hand in an accident, and his family couldn\'t afford a traditional prosthesis, which can cost thousands of pounds. Back home, I started experimenting with a cheap 3D printer in my garage. My first hand took me three months to design and it didn\'t work very well – the fingers kept breaking. The problem was the material, so I switched from a hard plastic to a flexible one called TPU. Today a basic hand costs us about fifty pounds to produce and can be printed in around twenty hours. The fingers are moved by cables, which are pulled when the user bends their wrist – so there\'s no need for batteries. What surprised me most was how much children care about the appearance. They don\'t want something that looks medical. So now kids can choose the colour, and the most popular request is actually a superhero design. We share all our designs online for free, and volunteers in over forty countries now print hands for people near them. My advice to young engineers is simple: start with a real problem, not with the technology.', v: 'm' }] }],
          questions: [
            { n: 9, q: 'Daniel became interested in prosthetics while working as a ...... at a hospital.', a: ['volunteer', 'volunteering'] },
            { n: 10, q: 'Traditional prosthetic hands can cost ...... of pounds.', a: ['thousands'] },
            { n: 11, q: 'Daniel built his first hand in his ......', a: ['garage'] },
            { n: 12, q: 'His first design took ...... to complete.', a: ['three months', '3 months'] },
            { n: 13, q: 'The early problem was caused by the ......', a: ['material'] },
            { n: 14, q: 'A basic hand now costs about £...... to produce.', a: ['50', 'fifty'] },
            { n: 15, q: 'A hand can be printed in approximately ...... hours.', a: ['20', 'twenty'] },
            { n: 16, q: 'The fingers move when the user bends their ......', a: ['wrist'] },
            { n: 17, q: 'The design children request most often is a ...... design.', a: ['superhero'] },
            { n: 18, q: 'Volunteers in more than ...... countries print the hands.', a: ['40', 'forty'] },
          ],
        },
        {
          id: 'p3', title: 'Part 3', task: 'Multiple matching (5 speakers, 8 options)', instructions: 'You will hear five short extracts in which people talk about starting a new job. For questions 19–23, choose from the list (A–H) what each speaker says. Use the letters only once. There are three extra letters which you do not need to use.', instructionsIt: 'Cinque parlanti sullo stesso tema: abbina ognuno a un\'affermazione tra 8.',
          strategyIt: 'Leggi le 8 opzioni e sottolinea le parole chiave. Durante il primo ascolto prendi appunti, nel secondo conferma. Attenzione: ogni parlante può citare idee di più opzioni, ma una sola è il punto principale.',
          audio: [
            { label: 'Speaker 1', lines: [{ s: 'Speaker 1', t: 'On my first day nobody had prepared a desk or a computer for me. I spent the morning reading old manuals. It wasn\'t a great start, but I suppose it taught me to be patient.', v: 'f' }] },
            { label: 'Speaker 2', lines: [{ s: 'Speaker 2', t: 'I\'d worked in a similar company before, so I thought it would be easy. I was wrong – every process was different, and I had to forget most of what I knew.', v: 'm' }] },
            { label: 'Speaker 3', lines: [{ s: 'Speaker 3', t: 'What I remember most is my team leader. She took the time to explain everything and introduced me to everyone. It made me feel part of the group from the start.', v: 'f' }] },
            { label: 'Speaker 4', lines: [{ s: 'Speaker 4', t: 'The job itself was fine, but the journey was a nightmare – two trains and a bus. After three months I moved closer, and my life improved enormously.', v: 'm' }] },
            { label: 'Speaker 5', lines: [{ s: 'Speaker 5', t: 'I was so nervous that I didn\'t dare ask questions, so I made a few silly mistakes in the first week. Now I always tell new people: ask, ask, ask.', v: 'f' }] },
          ],
          texts: [{ title: 'Options', body: 'A I had to unlearn previous experience.\nB The company wasn\'t ready for my arrival.\nC I received excellent support from a manager.\nD The salary was lower than I expected.\nE Travelling to work was a problem.\nF I regret not asking for help.\nG I found the work boring at first.\nH I made friends very quickly with colleagues.' }],
          questions: [
            { n: 19, q: 'Speaker 1', o: AH, a: 1 },
            { n: 20, q: 'Speaker 2', o: AH, a: 0 },
            { n: 21, q: 'Speaker 3', o: AH, a: 2 },
            { n: 22, q: 'Speaker 4', o: AH, a: 4 },
            { n: 23, q: 'Speaker 5', o: AH, a: 5 },
          ],
        },
        {
          id: 'p4', title: 'Part 4', task: 'Multiple choice (interview, 7 questions)', instructions: 'You will hear an interview. For questions 24–30, choose the best answer (A, B or C).', instructionsIt: 'Intervista lunga: 7 domande su opinioni e atteggiamenti.',
          strategyIt: 'Le domande seguono l\'ordine. L\'intervistatore spesso introduce l\'argomento della domanda successiva: usalo come segnale.',
          audio: [{ label: 'Part 4', lines: [
            { s: 'Interviewer', t: 'My guest today is Rachel Moore, a quality control engineer in the aerospace industry. Rachel, what made you choose quality control?', v: 'm' },
            { s: 'Rachel', t: 'To be honest, it wasn\'t my plan. I wanted to design aircraft engines. But during an internship I was put in the quality department, and I discovered I loved investigating why things go wrong. It\'s like being a detective.', v: 'f' },
            { s: 'Interviewer', t: 'Many people think quality control is just checking measurements. Is that fair?', v: 'm' },
            { s: 'Rachel', t: 'Measurements are part of it, of course. But the real job is preventing problems. If we only find defects at the end, it\'s already too late and too expensive. So we work with designers and production from the very beginning.', v: 'f' },
            { s: 'Interviewer', t: 'How has technology changed your work?', v: 'm' },
            { s: 'Rachel', t: 'Enormously. Cameras and sensors check parts automatically now, and software spots patterns we would never see. Some colleagues worried that machines would replace us, but in fact we spend less time on boring checks and more time solving problems.', v: 'f' },
            { s: 'Interviewer', t: 'What qualities does a good quality engineer need?', v: 'm' },
            { s: 'Rachel', t: 'Attention to detail, obviously. But I\'d say communication is even more important. You often have to tell people that their work isn\'t good enough, and you need to do that without making enemies.', v: 'f' },
            { s: 'Interviewer', t: 'Has being a woman in engineering been a challenge?', v: 'm' },
            { s: 'Rachel', t: 'Less than I expected. There were moments when people assumed I was an assistant rather than the engineer. That was annoying. But things have improved a lot, and my current team is very balanced.', v: 'f' },
            { s: 'Interviewer', t: 'How important is English in your job?', v: 'm' },
            { s: 'Rachel', t: 'Essential. All the international standards are in English, and our suppliers are all over the world. I\'d say it\'s as important as maths.', v: 'f' },
            { s: 'Interviewer', t: 'Finally, what advice would you give to students?', v: 'm' },
            { s: 'Rachel', t: 'Don\'t worry too much about having a perfect plan. Be curious, try different things, and you\'ll find what suits you – just like I did.', v: 'f' },
          ] }],
          questions: [
            { n: 24, q: 'How did Rachel start working in quality control?', o: ['It was her childhood ambition.', 'She was placed there during an internship.', 'A designer recommended it to her.'], a: 1 },
            { n: 25, q: 'According to Rachel, the main aim of quality control is to', o: ['measure finished products.', 'stop problems from happening.', 'reduce the number of designers.'], a: 1 },
            { n: 26, q: 'What effect has technology had on her job?', o: ['It has replaced some of her colleagues.', 'It has made the job more interesting.', 'It has made the job more stressful.'], a: 1 },
            { n: 27, q: 'Which quality does Rachel consider most important?', o: ['Precision', 'Communication', 'Patience'], a: 1 },
            { n: 28, q: 'How does Rachel feel about her experience as a woman in engineering?', o: ['It has been easier than she thought.', 'It has been very difficult.', 'It has not changed over time.'], a: 0 },
            { n: 29, q: 'Rachel compares the importance of English to', o: ['maths.', 'technical drawing.', 'teamwork.'], a: 0 },
            { n: 30, q: 'What is Rachel\'s advice to students?', o: ['Make a detailed career plan.', 'Explore different options.', 'Specialise as early as possible.'], a: 1 },
          ],
        },
      ],
    },
    {
      id: 's', title: 'Speaking', titleIt: 'Produzione orale', minutes: 14, weightPct: null,
      criteria: ['Grammar and Vocabulary', 'Discourse Management', 'Pronunciation', 'Interactive Communication', 'Global Achievement'],
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Interview (2 minutes)', instructions: 'Answer the examiner\'s questions.', instructionsIt: 'Domande personali.',
          strategyIt: 'Rispondi in modo esteso ma naturale: risposta + motivo + esempio. Varia i tempi verbali.',
          questions: [{ n: 1, a: [] }],
          open: { kind: 'speaking', seconds: 120, examinerScript: ['Where are you from?', 'What do you enjoy most about your studies or job?', 'How do you usually spend your free time?', 'Is there a skill you would like to learn in the future? Why?'], prompts: [{ title: 'Part 1', body: 'Answer each question with 2–4 sentences.' }] },
        },
        {
          id: 'p2', title: 'Part 2', task: 'Long turn (1 minute + 30 seconds)', instructions: 'Compare the two photographs and say what you think... You have about one minute.', instructionsIt: 'Confronta due foto (qui descritte) e rispondi alla domanda scritta sopra le foto, per 1 minuto.',
          strategyIt: 'NON descrivere ogni dettaglio: CONFRONTA (Both pictures show... / whereas / while...) e rispondi alla domanda speculativa (I imagine... / They might be... because...).',
          questions: [{ n: 2, a: [] }],
          open: { kind: 'speaking', seconds: 60, examinerScript: ['Here are your photographs. They show people learning new skills. I\'d like you to compare the photographs, and say what the people might find difficult about learning in these ways.'], prompts: [{ title: 'Photos', body: 'Photo A: A young man is sitting alone at home in front of a laptop, watching an online tutorial about electronics. There are components and a soldering iron on his desk.\nPhoto B: A group of apprentices in overalls are standing around an instructor in a workshop, who is showing them how to assemble a motor.\n\nQuestion: What might the people find difficult about learning in these ways?' }] },
        },
        {
          id: 'p3', title: 'Part 3', task: 'Collaborative task (2 minutes + 1 minute decision)', instructions: 'Talk to each other about the options. Then decide which one...', instructionsIt: 'Discussione con il partner su un diagramma di opzioni (2 min) + decisione (1 min).',
          strategyIt: 'Non correre: discuti 2–3 opzioni in profondità. Interagisci: "What do you think about...?", "That\'s a good point, but...", "Shall we agree on...?"',
          questions: [{ n: 3, a: [] }],
          open: { kind: 'speaking', seconds: 180, examinerScript: ['Here are some things that companies could do to attract young workers, and a question for you to discuss. Talk to each other about how effective these things might be.', 'Now you have about a minute to decide which TWO would be the most effective.'], prompts: [{ title: 'How effective would these be in attracting young workers?', body: '• flexible working hours\n• paid training courses\n• a modern, green workplace\n• opportunities to work abroad\n• a higher starting salary' }] },
        },
        {
          id: 'p4', title: 'Part 4', task: 'Discussion (4 minutes)', instructions: 'Answer the examiner\'s questions.', instructionsIt: 'Discussione approfondita sul tema della Part 3.',
          strategyIt: 'Mostra di saper sviluppare un\'idea: opinione + spiegazione + esempio + eventuale contro-argomento.',
          questions: [{ n: 4, a: [] }],
          open: { kind: 'speaking', seconds: 240, examinerScript: ['Do you think it\'s better to stay in one company for a long time or to change jobs often? Why?', 'Some people say young people today expect too much from employers. What do you think?', 'How important is it to enjoy your job?', 'Should companies be responsible for training their workers, or is that the job of schools?'], prompts: [{ title: 'Part 4', body: 'Give extended answers with reasons and examples.' }] },
        },
      ],
    },
  ],
}
