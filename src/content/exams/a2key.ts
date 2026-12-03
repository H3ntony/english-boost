import type { MockExam } from '../../types/content'

/**
 * Simulazione A2 Key — CONTENUTI ORIGINALI scritti per la piattaforma.
 * Struttura conforme al formato ufficiale (cambridgeenglish.org, pagina "A2 Key – exam format"):
 * Reading and Writing 60 min, 7 parti, 32 domande (50%); Listening 30 min, 5 parti, 25 domande (25%); Speaking 2 parti (25%).
 */
export const A2_KEY_MOCK: MockExam = {
  id: 'a2-mock-1', exam: 'A2', title: 'A2 Key – Simulazione 1',
  note: 'Test originale creato per la piattaforma seguendo il formato ufficiale A2 Key. Non è materiale Cambridge. Nel Listening Part 1 le immagini sono sostituite da descrizioni testuali.',
  papers: [
    {
      id: 'rw', title: 'Reading and Writing', titleIt: 'Lettura e Scrittura', minutes: 60, weightPct: 50,
      criteria: ['Writing Part 6 e 7: Content, Organisation, Language (0–5 ciascuno) – valutazione indicativa'],
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Multiple choice (3 options)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Leggi sei brevi testi e scegli il significato corretto.',
          strategyIt: 'Leggi il testo breve e chiediti: chi scrive, a chi e perché? Le opzioni spesso ripetono parole del testo ma con significato diverso: non scegliere solo perché trovi la stessa parola.',
          texts: [
            { label: '1', body: 'LIBRARY – Books must be returned within 3 weeks. You can renew them online once.' },
            { label: '2', body: 'Hi Sam, the football match has moved from Saturday to Sunday at 4 because of the rain. Can you still come? – Dan' },
            { label: '3', body: 'CAR PARK – For hotel guests only. Visitors please use the public car park opposite.' },
            { label: '4', body: 'Mum, I\'ve taken your umbrella. Mine is broken. I\'ll buy a new one after work. – Lisa' },
            { label: '5', body: 'COOKING CLASS – Bring your own apron. All ingredients are provided. Max 10 people.' },
            { label: '6', body: 'Tom – the printer on the 2nd floor isn\'t working. Use the one in the meeting room until Thursday. – IT Dept' },
          ],
          questions: [
            { n: 1, q: 'What does the notice say?', o: ['You can keep books for more than three weeks if you go online.', 'You must buy books online.', 'You cannot borrow books for more than one week.'], a: 0, ex: 'Renew online once = rinnovare una volta online → puoi tenerli più di 3 settimane.' },
            { n: 2, q: 'Dan is writing to', o: ['cancel the football match.', 'tell Sam about a change of day.', 'ask Sam to play on Saturday.'], a: 1, ex: 'Moved from Saturday to Sunday = cambio di giorno.' },
            { n: 3, q: 'Who can use this car park?', o: ['Everybody', 'People staying at the hotel', 'People visiting the hotel guests'], a: 1, ex: 'Hotel guests only.' },
            { n: 4, q: 'Lisa', o: ['has lost her mum\'s umbrella.', 'is going to buy an umbrella.', 'wants her mum to buy an umbrella.'], a: 1, ex: 'I\'ll buy a new one after work.' },
            { n: 5, q: 'At the cooking class', o: ['you need to bring some food.', 'there are places for more than ten people.', 'you need to bring something to protect your clothes.'], a: 2, ex: 'Apron = grembiule.' },
            { n: 6, q: 'What should Tom do?', o: ['Use a different printer for a few days.', 'Repair the printer on Thursday.', 'Go to the meeting on the 2nd floor.'], a: 0, ex: 'Use the one in the meeting room until Thursday.' },
          ],
        },
        {
          id: 'p2', title: 'Part 2', task: 'Multiple matching (3 texts, 7 questions)', instructions: 'For each question, choose the correct answer: A, B or C.', instructionsIt: 'Tre brevi testi sullo stesso argomento: per ogni domanda indica a quale persona si riferisce.',
          strategyIt: 'Leggi prima le domande e sottolinea le parole chiave. Poi cerca nei tre testi le frasi con lo STESSO SIGNIFICATO (parafrasi), non le stesse parole.',
          texts: [
            { label: 'A – Marta', body: 'I started working at a bike shop last summer. I fix bikes in the morning and sell them in the afternoon. The pay isn\'t great, but I can cycle to work in ten minutes. The best thing is my boss: he lets me choose my hours.' },
            { label: 'B – Kevin', body: 'I work in a big supermarket at the weekend. It\'s a bit boring, but I\'ve made lots of friends there. I have to take two buses to get to work, which takes almost an hour. I\'m saving money to buy a car.' },
            { label: 'C – Chloe', body: 'I help in my aunt\'s café three evenings a week. I make coffee and clean the tables. It\'s hard work and I\'m always tired the next day at school, but the customers often leave good tips.' },
          ],
          questions: [
            { n: 7, q: 'Who has a long journey to work?', o: ['A', 'B', 'C'], a: 1 },
            { n: 8, q: 'Who can decide when to work?', o: ['A', 'B', 'C'], a: 0 },
            { n: 9, q: 'Who works for a family member?', o: ['A', 'B', 'C'], a: 2 },
            { n: 10, q: 'Who says the job is not very interesting?', o: ['A', 'B', 'C'], a: 1 },
            { n: 11, q: 'Who gets extra money from customers?', o: ['A', 'B', 'C'], a: 2 },
            { n: 12, q: 'Who repairs things?', o: ['A', 'B', 'C'], a: 0 },
            { n: 13, q: 'Who has found new friends at work?', o: ['A', 'B', 'C'], a: 1 },
          ],
        },
        {
          id: 'p3', title: 'Part 3', task: 'Multiple choice (long text)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Leggi un testo più lungo e rispondi a 5 domande.',
          strategyIt: 'Le domande seguono l\'ordine del testo. Trova la parte giusta e leggila con attenzione: la risposta corretta dice la stessa cosa con parole diverse.',
          texts: [{ title: 'My first robot', body: 'Ben Carter is 19 and he has just won a national competition for young engineers.\n\nBen became interested in robots when he was twelve. "My grandfather gave me an old radio and I opened it to see how it worked. I couldn\'t put it back together, but I loved it!" After that, he watched videos online and bought cheap electronic parts with his pocket money.\n\nHis winning robot helps elderly people at home. It can bring them a glass of water and remind them to take their medicine. "My grandmother lives alone, and that gave me the idea," Ben says. "She tested the robot for a month. She said it was useful, but too noisy, so I changed the motors."\n\nBen built the robot in his bedroom in six months. "The hardest part was the software. I spent weeks on it and nearly gave up." His teachers at college helped him with the programming.\n\nWith the prize money, Ben wants to start a small company. "But first I need to finish my course," he says.' }],
          questions: [
            { n: 14, q: 'What happened when Ben opened his grandfather\'s radio?', o: ['He repaired it.', 'He couldn\'t rebuild it.', 'He sold the parts.'], a: 1, ex: 'I couldn\'t put it back together.' },
            { n: 15, q: 'How did Ben get his electronic parts?', o: ['He paid for them himself.', 'His school gave them to him.', 'He found them online for free.'], a: 0, ex: 'With his pocket money = con la sua paghetta.' },
            { n: 16, q: 'Why did Ben change the motors?', o: ['They were too slow.', 'They made too much noise.', 'They were too expensive.'], a: 1, ex: 'Too noisy.' },
            { n: 17, q: 'What was most difficult for Ben?', o: ['Building the robot', 'Finding time', 'Writing the program'], a: 2, ex: 'The hardest part was the software.' },
            { n: 18, q: 'What will Ben do next?', o: ['Start a company immediately', 'Complete his studies', 'Build a new robot'], a: 1, ex: 'First I need to finish my course.' },
          ],
        },
        {
          id: 'p4', title: 'Part 4', task: 'Multiple-choice cloze (3 options)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Testo con 6 spazi: scegli la parola giusta (lessico).',
          strategyIt: 'Leggi tutta la frase, non solo lo spazio: spesso la parola dopo lo spazio (una preposizione) ti dice quale verbo o espressione serve.',
          texts: [{ title: 'The Eden Project', body: 'The Eden Project is a popular tourist (19) ...... in Cornwall, in the south-west of England. It (20) ...... in 2001 in an old clay mine. Visitors can walk through two huge "biomes", which look (21) ...... giant bubbles. Inside, there are plants from all (22) ...... the world. One biome is hot and wet like a rainforest, so it\'s a good idea to (23) ...... a T-shirt. The project also teaches people how to (24) ...... care of the environment.' }],
          questions: [
            { n: 19, o: ['attraction', 'visit', 'travel'], a: 0, ex: 'Tourist attraction = attrazione turistica.', topic: 'm4-collocations' },
            { n: 20, o: ['opened', 'began', 'started'], a: 0, ex: 'Un luogo "opens" (apre al pubblico).' },
            { n: 21, o: ['as', 'like', 'similar'], a: 1, ex: 'Look like + nome.' },
            { n: 22, o: ['around', 'over', 'across'], a: 1, ex: 'All over the world = in tutto il mondo.' },
            { n: 23, o: ['dress', 'wear', 'put'], a: 1, ex: 'Wear a T-shirt.' },
            { n: 24, o: ['take', 'make', 'have'], a: 0, ex: 'Take care of = prendersi cura di.', topic: 'm4-collocations' },
          ],
        },
        {
          id: 'p5', title: 'Part 5', task: 'Open cloze (one word)', instructions: 'For each question, write the correct answer. Write ONE word for each gap.', instructionsIt: 'Email con 6 spazi: scrivi UNA parola (grammatica).',
          strategyIt: 'Mancano parole grammaticali: articoli, preposizioni, pronomi, ausiliari (do/did/have), connettivi. Rileggi la frase completa e controlla l\'ortografia.',
          texts: [{ title: 'Email', body: 'From: Ana\nTo: Jo\n\nHi Jo,\nThanks (25) ...... your message. I\'m sorry I didn\'t answer yesterday – I was (26) ...... busy with my exams!\nI\'d love to come to your party on Saturday. What time (27) ...... it start? I can bring some food if you want.\nI haven\'t seen Marco (28) ...... ages. Is he coming too?\nBy the way, I\'ve got (29) ...... new job! I work in a hotel (30) ...... the weekends.\nSee you soon,\nAna' }],
          questions: [
            { n: 25, a: ['for'], ex: 'Thanks for...', topic: 'm1-prepositions' },
            { n: 26, a: ['very', 'so', 'really', 'too'], ex: 'Rafforzativo dell\'aggettivo.' },
            { n: 27, a: ['does', 'will'], ex: 'Domanda al presente: What time does it start?', topic: 'm1-questions' },
            { n: 28, a: ['for'], ex: 'For ages = da secoli (present perfect + for).', topic: 'm2-present-perfect' },
            { n: 29, a: ['a'], ex: 'Articolo: a new job.', topic: 'm1-articles-plurals' },
            { n: 30, a: ['at', 'on'], ex: 'At the weekend (UK) / on the weekends (US).', topic: 'm1-prepositions' },
          ],
        },
        {
          id: 'p6', title: 'Part 6', task: 'Guided writing (email, 25+ words)', instructions: 'Write an email of 25 words or more.', instructionsIt: 'Scrivi un\'email di almeno 25 parole rispondendo ai 3 punti.',
          strategyIt: 'Rispondi a TUTTI e tre i punti (se ne manca uno perdi punti in Content). Usa un saluto e una chiusura. 25–40 parole bastano.',
          questions: [{ n: 31, a: [] }],
          open: { kind: 'writing', prompts: [{ title: 'Question 31', body: 'You want to go to the cinema with your English friend Alex this weekend.\nWrite an email to Alex.\nIn your email:\n• say which film you want to see\n• say when you want to go\n• suggest where to meet.\nWrite 25 words or more.', minWords: 25, register: 'informal' }] },
        },
        {
          id: 'p7', title: 'Part 7', task: 'Picture story (35+ words)', instructions: 'Look at the three pictures. Write the story shown in the pictures. Write 35 words or more.', instructionsIt: 'Racconta la storia delle tre immagini (qui descritte) in almeno 35 parole.',
          strategyIt: 'Racconta tutte e tre le immagini, al passato, con connettivi (first, then, when, finally).',
          questions: [{ n: 32, a: [] }],
          open: { kind: 'writing', prompts: [{ title: 'Question 32', body: 'Picture 1: A girl is cooking a cake in the kitchen. Her phone rings.\nPicture 2: She is talking on the phone in the living room and laughing. Smoke is coming from the kitchen.\nPicture 3: The cake is black. The girl and her mum are buying a cake in a shop.\nWrite 35 words or more.', minWords: 35, register: 'neutral' }] },
        },
      ],
    },
    {
      id: 'l', title: 'Listening', titleIt: 'Ascolto', minutes: 30, weightPct: 25,
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Multiple choice (pictures)', instructions: 'For each question, choose the correct answer. You will hear each recording twice.', instructionsIt: 'Cinque brevi dialoghi: scegli l\'immagine corretta (qui descritta a parole).',
          strategyIt: 'Prima di ascoltare guarda le tre opzioni: spesso tutte vengono nominate, ma solo una è la risposta. Attento a "but", "actually", "in the end".',
          audio: [
            { label: 'Question 1', lines: [{ s: 'Woman', t: 'Did you buy the bread?', v: 'f' }, { s: 'Man', t: 'They didn\'t have any bread, so I got some biscuits. I wanted to get cheese too, but I forgot.', v: 'm' }] },
            { label: 'Question 2', lines: [{ s: 'Man', t: 'What time is the dentist appointment? Half past two?', v: 'm' }, { s: 'Woman', t: 'No, it was at half past two, but they changed it to quarter to four.', v: 'f' }] },
            { label: 'Question 3', lines: [{ s: 'Girl', t: 'How are you getting to the concert? By bus?', v: 'f' }, { s: 'Boy', t: 'The buses aren\'t running tonight. My dad\'s driving me, and we\'re taking a taxi home.', v: 'm' }] },
            { label: 'Question 4', lines: [{ s: 'Man', t: 'Where\'s my phone? Is it on the table?', v: 'm' }, { s: 'Woman', t: 'I saw it next to the TV... oh no, sorry – it\'s in your jacket pocket.', v: 'f' }] },
            { label: 'Question 5', lines: [{ s: 'Woman', t: 'What\'s the weather like for the trip tomorrow?', v: 'f' }, { s: 'Man', t: 'It\'ll be cloudy in the morning, but sunny in the afternoon. No rain, luckily.', v: 'm' }] },
          ],
          questions: [
            { n: 1, q: 'What did the man buy?', o: ['🍞 bread', '🍪 biscuits', '🧀 cheese'], a: 1 },
            { n: 2, q: 'What time is the appointment now?', o: ['🕝 2.30', '🕒 3.15', '🕞 3.45'], a: 2 },
            { n: 3, q: 'How will the boy get to the concert?', o: ['🚌 bus', '🚗 his dad\'s car', '🚕 taxi'], a: 1 },
            { n: 4, q: 'Where is the phone?', o: ['on the table', 'next to the TV', 'in a jacket pocket'], a: 2 },
            { n: 5, q: 'What will the weather be like in the afternoon?', o: ['☁️ cloudy', '☀️ sunny', '🌧️ rainy'], a: 1 },
          ],
        },
        {
          id: 'p2', title: 'Part 2', task: 'Gap fill (notes)', instructions: 'For each question, write the correct answer in the gap. Write one word or a number or a date or a time.', instructionsIt: 'Ascolta un monologo e completa gli appunti.',
          strategyIt: 'Prevedi che tipo di informazione manca (numero, giorno, nome). I nomi vengono spesso "spellati": scrivi lettera per lettera.',
          audio: [{ label: 'Part 2', lines: [{ s: 'Guide', t: 'Welcome to the City Museum summer workshops. This year the photography workshop is on Wednesdays, not Tuesdays. It starts at ten fifteen and finishes at twelve. The teacher is Mr Hobbs – that\'s H-O-double B-S. You need to bring your own camera, but you can use your phone if you haven\'t got one. The workshop costs eight pounds for students. At the end of the summer, the best photos will be shown in the museum café.', v: 'm' }] }],
          questions: [
            { n: 6, q: 'Day: ......', a: ['Wednesday', 'Wednesdays'] },
            { n: 7, q: 'Starts at: ......', a: ['10.15', '10:15', 'ten fifteen', 'quarter past ten', 'a quarter past ten'] },
            { n: 8, q: 'Teacher\'s name: Mr ......', a: ['Hobbs'] },
            { n: 9, q: 'Price for students: £......', a: ['8', 'eight'] },
            { n: 10, q: 'Best photos shown in the museum ......', a: ['café', 'cafe'] },
          ],
        },
        {
          id: 'p3', title: 'Part 3', task: 'Multiple choice (dialogue)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Un dialogo più lungo: 5 domande a scelta multipla.',
          strategyIt: 'Le domande seguono l\'ordine del dialogo. Ascolta chi parla: la domanda chiede l\'opinione di uno dei due.',
          audio: [{ label: 'Part 3', lines: [
            { s: 'Jack', t: 'Hi Emma. Are you ready for the school trip to London next week?', v: 'm' },
            { s: 'Emma', t: 'Almost. I\'m really excited, but I\'m worried about the weather. It\'s going to be cold.', v: 'f' },
            { s: 'Jack', t: 'Take a warm coat, then. What do you want to see most?', v: 'm' },
            { s: 'Emma', t: 'Everyone talks about the London Eye, but I\'d really like to visit the Science Museum. My brother says it\'s amazing.', v: 'f' },
            { s: 'Jack', t: 'We\'ve got free time on Thursday afternoon. We could go then.', v: 'm' },
            { s: 'Emma', t: 'Good idea. And I need to buy a present for my mum. She loves tea, so maybe some English tea.', v: 'f' },
            { s: 'Jack', t: 'How much money are you taking?', v: 'm' },
            { s: 'Emma', t: 'About a hundred pounds. My dad gave me fifty and I saved the rest.', v: 'f' },
          ] }],
          questions: [
            { n: 11, q: 'Emma is worried about', o: ['the cold weather.', 'the long journey.', 'getting lost.'], a: 0 },
            { n: 12, q: 'What does Emma want to see most?', o: ['The London Eye', 'The Science Museum', 'A football stadium'], a: 1 },
            { n: 13, q: 'When will they have free time?', o: ['Wednesday morning', 'Thursday afternoon', 'Friday evening'], a: 1 },
            { n: 14, q: 'What will Emma buy for her mum?', o: ['Tea', 'A book', 'Biscuits'], a: 0 },
            { n: 15, q: 'How much money did Emma save?', o: ['£50', '£100', '£150'], a: 0, ex: '100 in totale, 50 dal papà → 50 risparmiati.' },
          ],
        },
        {
          id: 'p4', title: 'Part 4', task: 'Multiple choice (short recordings)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Cinque brevi registrazioni: capisci l\'idea principale.',
          strategyIt: 'Qui conta l\'idea generale (perché, dove, cosa prova la persona), non i dettagli.',
          audio: [
            { label: 'Question 16', lines: [{ s: 'Woman', t: 'Hi, it\'s Sue. I can\'t meet you for lunch today, sorry – my car won\'t start and I\'m waiting for the mechanic. Can we meet tomorrow instead?', v: 'f' }] },
            { label: 'Question 17', lines: [{ s: 'Man', t: 'Attention, shoppers. The store will close in fifteen minutes. Please take your items to the checkouts on the ground floor.', v: 'm' }] },
            { label: 'Question 18', lines: [{ s: 'Girl', t: 'I thought the film would be boring because it\'s three hours long, but actually I loved every minute.', v: 'f' }] },
            { label: 'Question 19', lines: [{ s: 'Man', t: 'Excuse me, I bought these shoes yesterday but they\'re too small. Could I change them for a bigger size?', v: 'm' }] },
            { label: 'Question 20', lines: [{ s: 'Teacher', t: 'For homework, please read pages 20 to 25 and answer the questions. You don\'t need to write the summary – we\'ll do that together in class.', v: 'f' }] },
          ],
          questions: [
            { n: 16, q: 'Why is Sue calling?', o: ['To change a plan', 'To ask for a lift', 'To invite someone to lunch'], a: 0 },
            { n: 17, q: 'Where is the man speaking?', o: ['In a shop', 'At a station', 'In a school'], a: 0 },
            { n: 18, q: 'How did the girl feel about the film?', o: ['It was too long.', 'She enjoyed it.', 'It was boring.'], a: 1 },
            { n: 19, q: 'What does the man want to do?', o: ['Get his money back', 'Exchange the shoes', 'Buy another pair'], a: 1 },
            { n: 20, q: 'What must the students do at home?', o: ['Write a summary', 'Read and answer questions', 'Prepare a presentation'], a: 1 },
          ],
        },
        {
          id: 'p5', title: 'Part 5', task: 'Matching', instructions: 'For each question, choose the correct answer (A–H).', instructionsIt: 'Abbina 5 elementi alle opzioni A–H (ce ne sono 3 in più).',
          strategyIt: 'Leggi tutte le opzioni prima. Ogni persona viene nominata in ordine; più opzioni vengono citate ma solo una è quella giusta.',
          audio: [{ label: 'Part 5', lines: [
            { s: 'Dad', t: 'So, Lucy, what did everyone give you for your birthday?', v: 'm' },
            { s: 'Lucy', t: 'Well, Grandma gave me a book about horses – she knows I love them. My brother Sam wanted to buy me a video game, but in the end he got me a T-shirt.', v: 'f' },
            { s: 'Dad', t: 'And your friend Maya?', v: 'm' },
            { s: 'Lucy', t: 'Maya made me a necklace herself. It\'s beautiful. Uncle Tom sent me some money, so I\'m going to buy headphones.', v: 'f' },
            { s: 'Dad', t: 'What about your cousin Ella?', v: 'm' },
            { s: 'Lucy', t: 'She gave me a plant for my bedroom. I hope I don\'t forget to water it!', v: 'f' },
          ] }],
          texts: [{ title: 'Presents', body: 'A a T-shirt\nB a cake\nC money\nD a book\nE headphones\nF a plant\nG a video game\nH a necklace' }],
          questions: [
            { n: 21, q: 'Grandma', o: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], a: 3 },
            { n: 22, q: 'Sam', o: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], a: 0 },
            { n: 23, q: 'Maya', o: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], a: 7 },
            { n: 24, q: 'Uncle Tom', o: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], a: 2 },
            { n: 25, q: 'Ella', o: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], a: 5 },
          ],
        },
      ],
    },
    {
      id: 's', title: 'Speaking', titleIt: 'Produzione orale', minutes: 10, weightPct: 25,
      criteria: ['Grammar and Vocabulary', 'Pronunciation', 'Interactive Communication', 'Global Achievement'],
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Interview (3–4 minutes)', instructions: 'Answer the examiner\'s questions.', instructionsIt: 'Rispondi alle domande personali dell\'esaminatore.',
          strategyIt: 'Rispondi con frasi complete e aggiungi un dettaglio (because..., and...). Se non capisci: "Can you repeat, please?"',
          questions: [{ n: 1, a: [] }],
          open: { kind: 'speaking', seconds: 210, examinerScript: ['What\'s your name? How do you spell your surname?', 'Where do you live?', 'Do you work or are you a student?', 'What do you like doing at the weekend?', 'Tell me something about your best friend.'], prompts: [{ title: 'Part 1', body: 'Answer each question with 1–3 sentences.' }] },
        },
        {
          id: 'p2', title: 'Part 2', task: 'Discussion (5–6 minutes)', instructions: 'Talk together about the activities. Say what you like and don\'t like and why.', instructionsIt: 'Discuti preferenze su un tema (con il partner o da solo in simulazione), motivando.',
          strategyIt: 'Usa: I like... because... / I don\'t like... / I prefer... / What about you? Fai domande al partner.',
          questions: [{ n: 2, a: [] }],
          open: { kind: 'speaking', seconds: 300, examinerScript: ['Here are some pictures of different holidays: a beach holiday, camping in the mountains, a city break, a cruise. Do you like these holidays?', 'Which holiday do you like best? Why?', 'Do you prefer travelling with family or friends? Why?', 'Is it better to go on holiday in summer or winter?'], prompts: [{ title: 'Part 2', body: 'Discuss your preferences and give reasons.' }] },
        },
      ],
    },
  ],
}
