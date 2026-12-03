import type { MockExam } from '../../types/content'

const AH = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']

/**
 * Simulazione B1 Preliminary — CONTENUTI ORIGINALI scritti per la piattaforma.
 * Struttura conforme al formato ufficiale (cambridgeenglish.org, "B1 Preliminary – exam format"):
 * Reading 45 min, 6 parti, 32 domande; Writing 45 min, 2 parti; Listening ~30 min, 4 parti, 25 domande; Speaking 10–12 min (a coppie), 4 parti.
 * Ogni paper vale il 25%.
 */
export const B1_PRELIMINARY_MOCK: MockExam = {
  id: 'b1-mock-1', exam: 'B1', title: 'B1 Preliminary – Simulazione 1',
  note: 'Test originale creato per la piattaforma seguendo il formato ufficiale B1 Preliminary. Non è materiale Cambridge. Le immagini del Listening Part 1 sono sostituite da descrizioni testuali. Per i test ufficiali usa la sezione "Test ufficiali B1" (PDF del Materiale).',
  papers: [
    {
      id: 'r', title: 'Reading', titleIt: 'Lettura', minutes: 45, weightPct: 25,
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Multiple choice (5 short texts)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Cinque testi brevi (avvisi, messaggi): scegli il significato.',
          strategyIt: 'Chiediti lo scopo del testo (avvertire, invitare, chiedere...). Elimina le opzioni che dicono qualcosa di NON scritto.',
          texts: [
            { label: '1', body: 'SPORTS CENTRE – From 1 March, the swimming pool will open at 6.30 instead of 7.00 on weekdays. Weekend times stay the same.' },
            { label: '2', body: 'Hi Leo, I\'ve left the keys with Mrs Brown next door because I won\'t be home until late. Don\'t forget to feed the cat! Mum' },
            { label: '3', body: 'ELECTRONICS LAB – Students may not use the soldering stations unless a technician is present.' },
            { label: '4', body: 'FOR SALE: Mountain bike, 2 years old, new tyres. Price can be discussed. Call after 6 pm.' },
            { label: '5', body: 'Jess – the training course on Friday is full, but they\'ve added another session next Tuesday. Shall I book you a place? Ravi' },
          ],
          questions: [
            { n: 1, o: ['The pool will open earlier on weekdays.', 'The pool will close earlier at weekends.', 'The pool will be closed in March.'], a: 0 },
            { n: 2, o: ['Leo must collect the keys from a neighbour.', 'Leo\'s mum has lost the keys.', 'Leo needs to buy food for the cat.'], a: 0 },
            { n: 3, o: ['Students cannot use the soldering stations.', 'Students need a technician with them to use the soldering stations.', 'Technicians must ask students before using the stations.'], a: 1 },
            { n: 4, o: ['The seller may accept a lower price.', 'The bike needs new tyres.', 'You can only phone in the morning.'], a: 0 },
            { n: 5, o: ['Ravi is asking Jess if she wants to attend a different session.', 'Ravi has cancelled Jess\'s course.', 'Ravi wants Jess to organise the course.'], a: 0 },
          ],
        },
        {
          id: 'p2', title: 'Part 2', task: 'Multiple matching (5 people, 8 texts)', instructions: 'For each question, choose the correct answer. The people below all want to do a course. On the opposite page there are descriptions of eight courses. Decide which course would be the most suitable for the people below.', instructionsIt: 'Abbina 5 persone a 8 descrizioni (3 in più): ogni persona ha 3 requisiti.',
          strategyIt: 'Sottolinea i 3 requisiti di ogni persona. Il testo giusto li soddisfa TUTTI e tre: un testo che ne soddisfa due è una trappola.',
          texts: [
            { label: '6 Marco', body: 'Marco works full-time in a factory. He wants to learn about programming robots, but he can only study at weekends. He doesn\'t want to spend more than £200.' },
            { label: '7 Aisha', body: 'Aisha wants to improve her English for job interviews. She prefers studying online and would like a teacher to correct her speaking.' },
            { label: '8 Tom', body: 'Tom is retired and wants to learn a practical skill he can use at home. He prefers learning in a small group and has no experience.' },
            { label: '9 Giulia', body: 'Giulia is a student who needs a certificate in workplace safety for her internship. She needs to finish it in less than a week.' },
            { label: '10 Daniel', body: 'Daniel runs a small online shop. He wants to learn how to take better photos of his products and he wants to study in the evenings.' },
            { label: 'A', body: 'Advanced Robotics: evening classes for engineers with at least two years\' experience. £450.' },
            { label: 'B', body: 'Safety at Work: an official certificate course. Three full days, Monday to Wednesday. Suitable for students and new workers.' },
            { label: 'C', body: 'Photography Weekend: two days in the mountains taking landscape photos. Beginners welcome. Groups of 20.' },
            { label: 'D', body: 'Robotics for Beginners: Saturday and Sunday mornings for eight weeks. Learn to program industrial robot arms. £180, including materials.' },
            { label: 'E', body: 'Business English Online: self-study videos and grammar exercises. No teacher contact. Get a certificate at the end.' },
            { label: 'F', body: 'Product Photography: learn lighting and editing for e-commerce. Thursday evenings, 7–9 pm, at the City Arts Centre.' },
            { label: 'G', body: 'Home Repairs Made Easy: fix taps, paint walls and change light switches. Groups of 6 maximum. No previous knowledge needed. Tuesday afternoons.' },
            { label: 'H', body: 'Speak with Confidence: an online English course with video lessons and weekly one-to-one speaking sessions with a tutor, who gives you feedback. Focus on interviews.' },
          ],
          questions: [
            { n: 6, q: 'Marco', o: AH, a: 3 },
            { n: 7, q: 'Aisha', o: AH, a: 7 },
            { n: 8, q: 'Tom', o: AH, a: 6 },
            { n: 9, q: 'Giulia', o: AH, a: 1 },
            { n: 10, q: 'Daniel', o: AH, a: 5 },
          ],
        },
        {
          id: 'p3', title: 'Part 3', task: 'Multiple choice (long text)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Testo lungo con 5 domande; l\'ultima riguarda il testo nel suo insieme.',
          strategyIt: 'Domande 1–4 in ordine nel testo; spesso chiedono opinioni o sentimenti dello scrittore. La domanda 5 è globale: pensa a chi potrebbe aver scritto il testo o al suo scopo.',
          texts: [{ title: 'My year as an apprentice', body: 'When I left school at eighteen, everyone expected me to go to university. My older sister had studied law, and my parents thought I would do something similar. But I had always enjoyed taking things apart and seeing how they worked, so I applied for an apprenticeship at a company that makes packaging machines.\n\nThe first few weeks were tough. I had to get up at five thirty, and the factory was noisy and much bigger than I had imagined. I was given a mentor, Frank, who had worked there for thirty years. At first, I found him rather strict – he made me repeat simple tasks again and again. Later I understood that he wanted me to do things safely and properly before moving on.\n\nWhat surprised me most was how much maths I needed. I had never been very good at it at school, but when I saw why it was useful, I started to enjoy it. I also spent one day a week at college, which helped me understand the theory behind what I was doing on the shop floor.\n\nNow, a year later, I can install sensors and find simple faults on my own. I earn money while I learn, and I don\'t have a student loan to pay back. My parents were worried at first, but now they are proud of me. If you like solving practical problems, I would definitely recommend an apprenticeship – but be ready to work hard.' }],
          questions: [
            { n: 11, q: 'Why did the writer choose an apprenticeship?', o: ['His sister recommended it.', 'He liked understanding how things work.', 'He didn\'t get a place at university.', 'His parents wanted him to work.'], a: 1 },
            { n: 12, q: 'How did the writer feel about Frank at the beginning?', o: ['He thought Frank was too demanding.', 'He thought Frank didn\'t know enough.', 'He was afraid of making mistakes in front of him.', 'He liked him immediately.'], a: 0 },
            { n: 13, q: 'What does the writer say about maths?', o: ['He was always good at it.', 'He still finds it difficult.', 'He began to like it when he saw its purpose.', 'He studies it every day at college.'], a: 2 },
            { n: 14, q: 'What can the writer do now?', o: ['Train new apprentices', 'Design new machines', 'Work without a mentor on every task', 'Fit sensors and identify basic problems alone'], a: 3 },
            { n: 15, q: 'What would the writer say to a friend?', o: ['"An apprenticeship is easier than university, so it\'s a good choice."', '"If you enjoy practical work and you\'re ready to make an effort, try an apprenticeship."', '"You should only do an apprenticeship if your parents agree."', '"Apprenticeships are well paid, so you\'ll get rich quickly."'], a: 1 },
          ],
        },
        {
          id: 'p4', title: 'Part 4', task: 'Gapped text (5 sentences removed)', instructions: 'Five sentences have been removed from the text below. For each question, choose the correct answer. There are three extra sentences which you do not need to use.', instructionsIt: 'Inserisci 5 frasi mancanti scegliendo tra 8 (A–H).',
          strategyIt: 'Guarda cosa c\'è PRIMA e DOPO lo spazio: pronomi (it, they, this), connettivi (however, also) e ripetizioni ti dicono quale frase si collega.',
          texts: [
            { title: 'The town that repairs everything', body: 'In a small Dutch town, a group of volunteers meets every Saturday in the old library. They don\'t read books – they repair things. (16) ...... Anyone can bring a broken toaster, a lamp or a pair of jeans.\n\nThe idea started ten years ago, when a local engineer noticed how many things were thrown away. (17) ...... So she invited some friends who had technical skills and opened the first "repair café".\n\nThe volunteers don\'t just fix the objects. (18) ...... This way, people learn how to repair things themselves next time.\n\nNot everything can be saved, of course. (19) ...... But the volunteers say that about 70% of items leave the café working again.\n\nToday there are thousands of repair cafés around the world. (20) ...... As one volunteer says, "Repairing isn\'t only good for the planet – it\'s good for the community, too."' },
            { title: 'Sentences', body: 'A Some modern products are designed in a way that makes them impossible to open.\nB She thought most of them only had small problems that were easy to solve.\nC The service is free, although visitors can give a small donation.\nD They also explain to the owners what was wrong.\nE Many people go there to meet their neighbours and have a coffee.\nF The library was closed because it needed repairs.\nG She decided to sell the broken objects online.\nH They are always looking for new volunteers with experience.' },
          ],
          questions: [
            { n: 16, o: AH, a: 2 },
            { n: 17, o: AH, a: 1 },
            { n: 18, o: AH, a: 3 },
            { n: 19, o: AH, a: 0 },
            { n: 20, o: AH, a: 4 },
          ],
        },
        {
          id: 'p5', title: 'Part 5', task: 'Multiple-choice cloze (4 options)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Testo con 6 spazi: scegli la parola (lessico, collocazioni, phrasal verbs, connettivi).',
          strategyIt: 'Le quattro opzioni hanno significato simile: decide la parola che segue (preposizione) o la collocazione fissa (make a decision, take part in...).',
          texts: [{ title: 'Smart homes', body: 'More and more people are (21) ...... smart devices in their homes. These devices can be (22) ...... from a phone, so you can switch on the heating before you arrive home. Some people worry that this technology is too complicated, but most systems are quite easy to (23) ...... up. Smart devices can also help you (24) ...... money, because they use energy only when it\'s needed. (25) ...... , it\'s important to protect them with strong passwords. Experts say that in ten years almost every home will (26) ...... some kind of smart technology.' }],
          questions: [
            { n: 21, o: ['fitting', 'installing', 'building', 'placing'], a: 1, ex: 'Install devices = installare dispositivi.', topic: 'm4-collocations' },
            { n: 22, o: ['controlled', 'managed', 'directed', 'led'], a: 0, ex: 'Control a device from a phone.' },
            { n: 23, o: ['put', 'set', 'get', 'make'], a: 1, ex: 'Set up = configurare (phrasal verb).', topic: 'm3-phrasal-verbs' },
            { n: 24, o: ['keep', 'spare', 'save', 'store'], a: 2, ex: 'Save money = risparmiare.', topic: 'm4-collocations' },
            { n: 25, o: ['However', 'Although', 'Despite', 'Because'], a: 0, ex: 'However + virgola all\'inizio della frase: contrasto.', topic: 'm3-linkers' },
            { n: 26, o: ['contain', 'include', 'have', 'own'], a: 2, ex: 'Have some kind of technology (in casa).' },
          ],
        },
        {
          id: 'p6', title: 'Part 6', task: 'Open cloze (one word)', instructions: 'For each question, write the correct answer. Write ONE word for each gap.', instructionsIt: 'Testo con 6 spazi: scrivi UNA parola (grammatica).',
          strategyIt: 'Pensa alla categoria: manca un pronome relativo? un ausiliare? una preposizione? un comparativo (than)? Controlla l\'ortografia: una parola sbagliata vale 0.',
          texts: [{ title: 'Message', body: 'Hi Sara,\nI\'m writing to tell you about the course I\'m doing. It\'s (27) ...... best course I\'ve ever done! The teacher, (28) ...... is from Scotland, is really funny. We meet (29) ...... Mondays and Wednesdays. I\'ve (30) ...... learning a lot of new words, and my speaking is much better (31) ...... before. Why don\'t you join next term? I\'m sure you (32) ...... love it.\nLove,\nKate' }],
          questions: [
            { n: 27, a: ['the'], ex: 'The best (superlativo).', topic: 'm1-comparatives' },
            { n: 28, a: ['who'], ex: 'Relativa non definente su persona: who.', topic: 'm3-relative' },
            { n: 29, a: ['on'], ex: 'On + giorni.', topic: 'm1-prepositions' },
            { n: 30, a: ['been'], ex: 'Present perfect continuous: I\'ve been learning.', topic: 'm3-pp-continuous' },
            { n: 31, a: ['than'], ex: 'Comparativo + than.', topic: 'm1-comparatives' },
            { n: 32, a: ['will', 'would', "'ll"], ex: 'I\'m sure you will love it.', topic: 'm1-future' },
          ],
        },
      ],
    },
    {
      id: 'w', title: 'Writing', titleIt: 'Scrittura', minutes: 45, weightPct: 25,
      criteria: ['Content', 'Communicative Achievement', 'Organisation', 'Language'],
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Email (about 100 words)', instructions: 'You must answer this question. Write your answer in about 100 words.', instructionsIt: 'Email obbligatoria di circa 100 parole: rispondi alle 4 note.',
          strategyIt: 'Le 4 note a margine sono i punti da trattare. Registro adeguato al destinatario. Paragrafi, saluto, chiusura.',
          questions: [{ n: 1, a: [] }],
          open: { kind: 'writing', prompts: [{ title: 'Question 1', body: 'Read this email from your English teacher, Mrs Hall, and the notes you have made.\n\n"Dear students,\nNext month our class is going to visit a local company. [Great!]\nWould you prefer to visit a car factory or a food company? [Say which and why]\nWe can go on a Tuesday or a Friday. Which is better for you? [Explain]\nIs there anything else you\'d like to do on the trip? [Suggest...]\nBest wishes,\nMrs Hall"\n\nWrite your email to Mrs Hall using all the notes.', minWords: 90, maxWords: 120, register: 'neutral' }] },
        },
        {
          id: 'p2', title: 'Part 2', task: 'Article OR story (about 100 words)', instructions: 'Choose ONE of these questions. Write your answer in about 100 words.', instructionsIt: 'Scegli UNO tra articolo e storia, circa 100 parole.',
          strategyIt: 'Articolo: titolo, domanda al lettore, opinioni con esempi. Storia: inizia con la frase data, usa tempi passati vari e un finale chiaro.',
          questions: [{ n: 2, a: [] }],
          open: { kind: 'writing', prompts: [
            { title: 'Question 2 – Article', body: 'You see this notice on an English-language website.\n\nArticles wanted!\nTECHNOLOGY AND ME\nWhich piece of technology could you not live without? Why is it so important to you? Is there any technology you think we use too much?\nWrite an article answering these questions.', minWords: 90, maxWords: 120, register: 'neutral', choice: true },
            { title: 'Question 3 – Story', body: 'Your English teacher has asked you to write a story.\nYour story must begin with this sentence:\n\nWhen Luca switched on the machine, he immediately knew something was wrong.\n\nWrite your story.', minWords: 90, maxWords: 120, register: 'neutral', choice: true },
          ] },
        },
      ],
    },
    {
      id: 'l', title: 'Listening', titleIt: 'Ascolto', minutes: 30, weightPct: 25,
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Multiple choice (7 short recordings)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Sette brevi registrazioni: scegli l\'immagine giusta (qui descritta).',
          strategyIt: 'Tutte e tre le opzioni vengono spesso nominate. Ascolta i cambi di idea ("actually", "in the end", "no, wait").',
          audio: [
            { label: 'Question 1', lines: [{ s: 'Woman', t: 'Shall we take the train to the conference?', v: 'f' }, { s: 'Man', t: 'I\'d prefer to drive, but the car\'s at the garage. Let\'s get the train – it\'s quicker than the coach anyway.', v: 'm' }] },
            { label: 'Question 2', lines: [{ s: 'Man', t: 'What did you get for Ben\'s birthday? A book?', v: 'm' }, { s: 'Woman', t: 'I was going to, but he\'s got so many. I bought him a watch in the end – his old one broke.', v: 'f' }] },
            { label: 'Question 3', lines: [{ s: 'Woman', t: 'Is the meeting in Room 4 today?', v: 'f' }, { s: 'Man', t: 'It was, but Room 4 is being painted. It\'s in the canteen. Actually no – the canteen\'s busy at eleven, so it\'s in the training room.', v: 'm' }] },
            { label: 'Question 4', lines: [{ s: 'Man', t: 'How was the weather on your holiday?', v: 'm' }, { s: 'Woman', t: 'We expected sunshine, but it was windy every day. It only rained once, on the last day.', v: 'f' }] },
            { label: 'Question 5', lines: [{ s: 'Woman', t: 'Which part of the machine is making that noise? The motor?', v: 'f' }, { s: 'Man', t: 'I checked the motor and it\'s fine. The belt looks OK too. I think it\'s the fan – it\'s full of dust.', v: 'm' }] },
            { label: 'Question 6', lines: [{ s: 'Boy', t: 'What time does the match start? Seven?', v: 'm' }, { s: 'Girl', t: 'The tickets say seven thirty, but we should get there at seven to find our seats.', v: 'f' }] },
            { label: 'Question 7', lines: [{ s: 'Man', t: 'What would you like to eat? Pizza again?', v: 'm' }, { s: 'Woman', t: 'We had pizza yesterday. I don\'t really want pasta either... let\'s have a salad – something light.', v: 'f' }] },
          ],
          questions: [
            { n: 1, q: 'How will they travel to the conference?', o: ['🚗 car', '🚆 train', '🚌 coach'], a: 1 },
            { n: 2, q: 'What did the woman buy for Ben?', o: ['📚 a book', '⌚ a watch', '🎮 a game'], a: 1 },
            { n: 3, q: 'Where is the meeting?', o: ['Room 4', 'the canteen', 'the training room'], a: 2 },
            { n: 4, q: 'What was the weather like most days?', o: ['☀️ sunny', '💨 windy', '🌧️ rainy'], a: 1 },
            { n: 5, q: 'Which part is causing the noise?', o: ['the motor', 'the belt', 'the fan'], a: 2 },
            { n: 6, q: 'What time does the match start?', o: ['7.00', '7.30', '8.00'], a: 1 },
            { n: 7, q: 'What will they eat?', o: ['🍕 pizza', '🍝 pasta', '🥗 salad'], a: 2 },
          ],
        },
        {
          id: 'p2', title: 'Part 2', task: 'Multiple choice (6 short dialogues)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Sei brevi dialoghi: domande su opinioni, sentimenti, accordo.',
          strategyIt: 'Leggi la domanda: spesso chiede su cosa sono D\'ACCORDO i due parlanti o cosa PENSA uno di loro.',
          audio: [
            { label: 'Question 8', lines: [{ s: 'Man', t: 'That new café near the office is so expensive.', v: 'm' }, { s: 'Woman', t: 'I know, but the coffee is excellent. I don\'t mind paying a bit more.', v: 'f' }, { s: 'Man', t: 'Hmm, you\'re right about the coffee – it\'s the best in town.', v: 'm' }] },
            { label: 'Question 9', lines: [{ s: 'Woman', t: 'How was your first week in the new job?', v: 'f' }, { s: 'Man', t: 'Tiring! There\'s so much to learn. But my colleagues are really helpful, so I\'m not worried.', v: 'm' }] },
            { label: 'Question 10', lines: [{ s: 'Girl', t: 'Did you like the documentary about the ocean?', v: 'f' }, { s: 'Boy', t: 'The photography was amazing, but it was much too long. They could have cut half an hour.', v: 'm' }] },
            { label: 'Question 11', lines: [{ s: 'Man', t: 'Are you going to the gym tonight?', v: 'm' }, { s: 'Woman', t: 'I should, but I\'ve got a report to finish. I\'ll go tomorrow morning before work instead.', v: 'f' }] },
            { label: 'Question 12', lines: [{ s: 'Woman', t: 'I think everyone should learn to code at school.', v: 'f' }, { s: 'Man', t: 'Maybe, but not everyone is interested. I think it should be optional.', v: 'm' }] },
            { label: 'Question 13', lines: [{ s: 'Man', t: 'Did you enjoy the trip to the factory?', v: 'm' }, { s: 'Woman', t: 'I did! I didn\'t expect the robots to be so fast. I\'d love to work somewhere like that.', v: 'f' }] },
          ],
          questions: [
            { n: 8, q: 'They agree that the café', o: ['is too expensive.', 'has very good coffee.', 'is too far from the office.'], a: 1 },
            { n: 9, q: 'How does the man feel about his new job?', o: ['Confident because of the people he works with', 'Worried about the amount of work', 'Bored because it\'s too easy'], a: 0 },
            { n: 10, q: 'What does the boy think of the documentary?', o: ['The pictures were disappointing.', 'It should have been shorter.', 'It was too short.'], a: 1 },
            { n: 11, q: 'Why isn\'t the woman going to the gym tonight?', o: ['She\'s too tired.', 'She has work to complete.', 'The gym is closed.'], a: 1 },
            { n: 12, q: 'What does the man think about coding at school?', o: ['Students should choose whether to study it.', 'All students should learn it.', 'It\'s a waste of time.'], a: 0 },
            { n: 13, q: 'What surprised the woman on the trip?', o: ['How big the factory was', 'How quick the robots were', 'How many people worked there'], a: 1 },
          ],
        },
        {
          id: 'p3', title: 'Part 3', task: 'Gap fill (monologue)', instructions: 'For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.', instructionsIt: 'Monologo: completa 6 appunti con 1–2 parole, un numero o un\'ora.',
          strategyIt: 'Scrivi le parole ESATTE che senti. Prevedi la categoria (luogo, oggetto, numero). Attenzione ai distrattori: "it was going to be on Monday, but...".',
          audio: [{ label: 'Part 3', lines: [{ s: 'Presenter', t: 'Hello everyone, and welcome to the Young Makers Fair. Let me give you some information about today. The fair was going to be in the sports hall, but this year it\'s in the main library, on the first floor. There are forty-five stands, and each one shows a project built by students. The most popular area last year was the drones area, and this year we also have a new section about recycling plastic. At two o\'clock, there\'s a talk by Dr Anna Pellow – that\'s P-E-double L-O-W – about women in engineering. Please remember that you need to wear safety glasses in the workshop area. You can get them at the information desk. Finally, don\'t forget to vote for your favourite project. The winner will receive a 3D printer.', v: 'f' }] }],
          questions: [
            { n: 14, q: 'Place: the main ...... (first floor)', a: ['library'] },
            { n: 15, q: 'Number of stands: ......', a: ['45', 'forty-five', 'forty five'] },
            { n: 16, q: 'New section about recycling ......', a: ['plastic'] },
            { n: 17, q: 'Speaker\'s surname: Dr Anna ......', a: ['Pellow'] },
            { n: 18, q: 'In the workshop you must wear safety ......', a: ['glasses'] },
            { n: 19, q: 'Prize for the winner: a ......', a: ['3D printer', '3-D printer', 'three-D printer'] },
          ],
        },
        {
          id: 'p4', title: 'Part 4', task: 'Multiple choice (interview)', instructions: 'For each question, choose the correct answer.', instructionsIt: 'Un\'intervista lunga: 6 domande a scelta multipla.',
          strategyIt: 'Le domande seguono l\'ordine dell\'intervista. Ascolta le motivazioni e i sentimenti; l\'informazione giusta è spesso parafrasata.',
          audio: [{ label: 'Part 4', lines: [
            { s: 'Interviewer', t: 'Today I\'m talking to Lena Fischer, a young maintenance technician at a wind farm. Lena, how did you get into this job?', v: 'm' },
            { s: 'Lena', t: 'Well, I studied electronics at a technical school, but I didn\'t know what to do next. Then a teacher took us to visit a wind farm, and I thought: this is it.', v: 'f' },
            { s: 'Interviewer', t: 'What does a typical day look like?', v: 'm' },
            { s: 'Lena', t: 'There isn\'t really a typical day. Most of the time we do planned maintenance – checking the gearbox, the sensors, the brakes. But if a turbine stops, we have to find the fault quickly.', v: 'f' },
            { s: 'Interviewer', t: 'You climb up the turbines. Isn\'t that frightening?', v: 'm' },
            { s: 'Lena', t: 'The first time, yes! They\'re about ninety metres high. But we have very good safety training and equipment, so now I feel calm. The view is incredible.', v: 'f' },
            { s: 'Interviewer', t: 'What\'s the hardest part of the job?', v: 'm' },
            { s: 'Lena', t: 'Honestly, the weather. We can\'t climb when it\'s too windy, so sometimes we have to wait for hours, and then everything has to be done in a hurry.', v: 'f' },
            { s: 'Interviewer', t: 'Do you need English in your job?', v: 'm' },
            { s: 'Lena', t: 'All the time! The manuals are in English, and we often work with engineers from Denmark and Spain. I wish I had studied it more at school.', v: 'f' },
            { s: 'Interviewer', t: 'What are your plans for the future?', v: 'm' },
            { s: 'Lena', t: 'I\'d like to work offshore – on wind farms at sea. The pay is better and it\'s a new challenge. But first I need some more experience.', v: 'f' },
          ] }],
          questions: [
            { n: 20, q: 'Lena decided to work on wind farms after', o: ['talking to a technician.', 'a school visit.', 'reading about them online.'], a: 1 },
            { n: 21, q: 'What does Lena say about her working day?', o: ['It is always the same.', 'She mainly repairs broken turbines.', 'Planned checks take up most of her time.'], a: 2 },
            { n: 22, q: 'How does Lena feel about climbing now?', o: ['Relaxed', 'Still scared', 'Bored'], a: 0 },
            { n: 23, q: 'What is the main difficulty in her job?', o: ['The long hours', 'Weather conditions', 'Heavy equipment'], a: 1 },
            { n: 24, q: 'What does Lena say about English?', o: ['She rarely uses it.', 'She learnt it well at school.', 'She regrets not studying it more.'], a: 2 },
            { n: 25, q: 'What does Lena want to do in the future?', o: ['Work at sea', 'Become a teacher', 'Study engineering'], a: 0 },
          ],
        },
      ],
    },
    {
      id: 's', title: 'Speaking', titleIt: 'Produzione orale', minutes: 12, weightPct: 25,
      criteria: ['Grammar and Vocabulary', 'Discourse Management', 'Pronunciation', 'Interactive Communication', 'Global Achievement'],
      parts: [
        {
          id: 'p1', title: 'Part 1', task: 'Interview (2 minutes)', instructions: 'Answer the examiner\'s questions.', instructionsIt: 'Domande personali.',
          strategyIt: 'Risposte di 2–3 frasi: risposta + motivo + esempio. Non imparare risposte a memoria, suonano innaturali.',
          questions: [{ n: 1, a: [] }],
          open: { kind: 'speaking', seconds: 150, examinerScript: ['What\'s your name? Where do you live?', 'Do you work or are you a student?', 'Tell us about your favourite teacher.', 'What did you do last weekend?', 'Do you prefer studying alone or with friends? Why?'], prompts: [{ title: 'Part 1', body: 'Answer with 2–3 sentences each.' }] },
        },
        {
          id: 'p2', title: 'Part 2', task: 'Photo description (3 minutes in total, about 1 minute each candidate)', instructions: 'Talk about the photograph for about one minute.', instructionsIt: 'Descrivi una foto per circa 1 minuto (qui descritta a parole).',
          strategyIt: 'Usa lo schema: In this picture I can see... / In the foreground... / On the left... / They are -ing... / It looks like... / Maybe... Usa il present continuous.',
          questions: [{ n: 2, a: [] }],
          open: { kind: 'speaking', seconds: 60, examinerScript: ['Now, I\'d like you to talk about a photograph. Describe it for about a minute.'], prompts: [{ title: 'Photo', body: 'Photo: Two young technicians in blue overalls and helmets are working on a large machine in a factory. One is holding a tablet, the other is pointing at a control panel. In the background there are robot arms and orange safety lines on the floor.' }] },
        },
        {
          id: 'p3', title: 'Part 3', task: 'Collaborative task (4 minutes)', instructions: 'Talk together about the situation and decide.', instructionsIt: 'Discussione su una situazione con opzioni: confronta e decidi (con il partner, qui da solo).',
          strategyIt: 'Parla di ogni opzione, chiedi l\'opinione ("What do you think?"), accetta/contraddici con gentilezza, arriva a una decisione.',
          questions: [{ n: 3, a: [] }],
          open: { kind: 'speaking', seconds: 240, examinerScript: ['A school wants to help students find a good job after they finish their studies. Here are some ideas: a careers day with local companies, work experience in a factory, a course on writing CVs, English lessons for work, visits to universities.', 'Talk together about how useful each idea is, and then decide which one is the most useful.'], prompts: [{ title: 'Options', body: '• careers day with local companies\n• work experience in a factory\n• CV writing course\n• English for work lessons\n• university visits' }] },
        },
        {
          id: 'p4', title: 'Part 4', task: 'Discussion (3 minutes)', instructions: 'Answer the examiner\'s questions.', instructionsIt: 'Domande più generali legate al tema della Part 3.',
          strategyIt: 'Esprimi opinioni con motivazioni: I think... because... / In my opinion... / For example...',
          questions: [{ n: 4, a: [] }],
          open: { kind: 'speaking', seconds: 180, examinerScript: ['Is it better to have a job you love or a job that pays well?', 'Do you think young people should work while they are studying? Why?', 'How will technology change jobs in the future?', 'Would you like to work in another country? Why / why not?'], prompts: [{ title: 'Part 4', body: 'Give your opinion with reasons and examples.' }] },
        },
      ],
    },
  ],
}
