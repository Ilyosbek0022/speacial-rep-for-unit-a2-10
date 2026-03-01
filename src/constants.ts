import { Section } from './types';

export const TEST_DATA: Section[] = [
  {
    id: 'grammar-1',
    title: 'Grammar',
    instruction: '1 Find and correct the mistakes in the sentences.',
    questions: [
      { id: 'g1-1', type: 'fill', instruction: '', text: '1 Carmen doesn’t liking the cinema. -> [blank]', correctAnswers: ['like'], isExample: true },
      { id: 'g1-2', type: 'fill', instruction: '', text: '2 Yulia hates do housework. -> [blank]', correctAnswers: ['doing'] },
      { id: 'g1-3', type: 'fill', instruction: '', text: '3 I not mind cooking the dinner tonight. -> [blank]', correctAnswers: ['don’t mind', 'do not mind'] },
      { id: 'g1-4', type: 'fill', instruction: '', text: '4 Kyle loves go swimming in the sea. -> [blank]', correctAnswers: ['going'] },
      { id: 'g1-5', type: 'fill', instruction: '', text: '5 Do you minding cleaning the house? -> [blank]', correctAnswers: ['mind'] },
      { id: 'g1-6', type: 'fill', instruction: '', text: '6 What are you like doing at the weekends? -> [blank]', correctAnswers: ['do you like'] },
    ]
  },
  {
    id: 'grammar-2',
    title: 'Grammar',
    instruction: '2 Complete the paragraph with the correct form of have to.',
    questions: [
      { id: 'g2-1', type: 'fill', instruction: '', text: 'At my school we 1 [blank] (have to) arrive half an hour before class.', correctAnswers: ['have to'], isExample: true },
      { id: 'g2-2', type: 'fill', instruction: '', text: 'First, our teacher 2 [blank] check who is in class.', correctAnswers: ['has to'] },
      { id: 'g2-3', type: 'fill', instruction: '', text: 'We 3 [blank] look very smart for school...', correctAnswers: ['have to'] },
      { id: 'g2-4', type: 'fill', instruction: '', text: '...but we 4 [blank] wear a uniform. We can’t wear sports clothes.', correctAnswers: ['don’t have to', 'do not have to'] },
      { id: 'g2-5', type: 'fill', instruction: '', text: 'All students 5 [blank] study maths, science and English...', correctAnswers: ['have to'] },
      { id: 'g2-6', type: 'fill', instruction: '', text: '...but they 6 [blank] study subjects like art or music if they don’t want to.', correctAnswers: ['don’t have to', 'do not have to'] },
      { id: 'g2-7', type: 'fill', instruction: '', text: 'Our teacher 7 [blank] give us homework every day – only on two days a week.', correctAnswers: ['doesn’t have to', 'does not have to'] },
      { id: 'g2-8', type: 'fill', instruction: '', text: 'The teachers 8 [blank] test the students at the end of every month.', correctAnswers: ['have to'] },
    ]
  },
  {
    id: 'grammar-3',
    title: 'Grammar',
    instruction: '3 Complete the sentences with the present perfect form of the verb in brackets.',
    questions: [
      { id: 'g3-1', type: 'fill', instruction: '', text: '1 We [blank] (visit) that museum.', correctAnswers: ['haven’t visited', 'have not visited'], isExample: true },
      { id: 'g3-2', type: 'fill', instruction: '', text: '2 [blank] you [blank] (make) a video on your smartphone?', correctAnswers: ['Have', 'made'] },
      { id: 'g3-3', type: 'fill', instruction: '', text: '3 My grandmother [blank] (not use) a tablet.', correctAnswers: ['hasn’t used', 'has not used'] },
      { id: 'g3-4', type: 'fill', instruction: '', text: '4 Karl [blank] (play) this game a lot.', correctAnswers: ['has played'] },
      { id: 'g3-5', type: 'fill', instruction: '', text: '5 I [blank] (not write) a letter for a long time.', correctAnswers: ['haven’t written', 'have not written'] },
      { id: 'g3-6', type: 'fill', instruction: '', text: '6 Lucy [blank] (not be) to a concert before.', correctAnswers: ['hasn’t been', 'has not been'] },
      { id: 'g3-7', type: 'fill', instruction: '', text: '7 We [blank] (see) that film. It’s great.', correctAnswers: ['have seen'] },
      { id: 'g3-8', type: 'fill', instruction: '', text: '8 [blank] they [blank] (buy) a new car?', correctAnswers: ['Have', 'bought'] },
      { id: 'g3-9', type: 'fill', instruction: '', text: '9 He [blank] (never read) that book.', correctAnswers: ['has never read'] },
    ]
  },
  {
    id: 'vocabulary-4',
    title: 'Vocabulary',
    instruction: '4 Choose the correct alternatives.',
    questions: [
      { id: 'v4-1', type: 'choice', instruction: '1 I’m going to [blank] the windows – they’re dirty.', options: ['clean', 'tidy'], correctAnswers: ['clean'], isExample: true },
      { id: 'v4-2', type: 'choice', instruction: '2 Heidi and Ming [blank] the bills in their flat.', options: ['share', 'fix'], correctAnswers: ['share'] },
      { id: 'v4-3', type: 'choice', instruction: '3 After dinner my father [blank] the washing up.', options: ['has', 'does'], correctAnswers: ['does'] },
      { id: 'v4-4', type: 'choice', instruction: '4 You have to [blank] your room.', options: ['tidy', 'do'], correctAnswers: ['tidy'] },
      { id: 'v4-5', type: 'choice', instruction: '5 All my clothes are dirty so I’m going to [blank] the laundry.', options: ['clean', 'do'], correctAnswers: ['do'] },
      { id: 'v4-6', type: 'choice', instruction: '6 Sophie likes [blank] things when they break.', options: ['tidying', 'fixing'], correctAnswers: ['fixing'] },
      { id: 'v4-7', type: 'choice', instruction: '7 Frank [blank] meals for everyone.', options: ['cooks', 'tidies'], correctAnswers: ['cooks'] },
      { id: 'v4-8', type: 'choice', instruction: '8 He [blank] the bathroom every Saturday morning.', options: ['fixes', 'cleans'], correctAnswers: ['cleans'] },
    ]
  },
  {
    id: 'vocabulary-5',
    title: 'Vocabulary',
    instruction: '5 Tick (✓) the correct answers, a or b.',
    questions: [
      { id: 'v5-1', type: 'choice', instruction: '1 People wear [blank] to go running.', options: ['trainers', 'boots'], correctAnswers: ['trainers'], isExample: true },
      { id: 'v5-2', type: 'choice', instruction: '2 Nurses and police officers wear [blank].', options: ['jeans', 'uniforms'], correctAnswers: ['uniforms'] },
      { id: 'v5-3', type: 'choice', instruction: '3 All my friends like to wear [blank] at home because they’re comfortable.', options: ['suits', 'jeans'], correctAnswers: ['jeans'] },
      { id: 'v5-4', type: 'choice', instruction: '4 You wear a [blank] on your head.', options: ['cap', 'dress'], correctAnswers: ['cap'] },
      { id: 'v5-5', type: 'choice', instruction: '5 People often wear [blank] in very hot weather.', options: ['coats', 'shorts'], correctAnswers: ['shorts'] },
      { id: 'v5-6', type: 'choice', instruction: '6 People wear a [blank] to look smart.', options: ['suit', 'helmet'], correctAnswers: ['suit'] },
      { id: 'v5-7', type: 'choice', instruction: '7 We should wear a [blank] when we cycle in the city.', options: ['helmet', 'tie'], correctAnswers: ['helmet'] },
      { id: 'v5-8', type: 'choice', instruction: '8 People wear [blank] to go walking in the mountains.', options: ['trousers', 'boots'], correctAnswers: ['boots'] },
    ]
  },
  {
    id: 'vocabulary-6',
    title: 'Vocabulary',
    instruction: '6 Match verbs 1–7 with nouns a–g.',
    options: ['a a website', 'b a message', 'c online', 'd a printer', 'e an app', 'f a file', 'g an online game'],
    questions: [
      { id: 'v6-1', type: 'choice', instruction: '1 close', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['f'], isExample: true },
      { id: 'v6-2', type: 'choice', instruction: '2 download', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['e'] },
      { id: 'v6-3', type: 'choice', instruction: '3 go', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['c'] },
      { id: 'v6-4', type: 'choice', instruction: '4 send', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['b'] },
      { id: 'v6-5', type: 'choice', instruction: '5 visit', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['a'] },
      { id: 'v6-6', type: 'choice', instruction: '6 own', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['d'] },
      { id: 'v6-7', type: 'choice', instruction: '7 play', options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], correctAnswers: ['g'] },
    ]
  },
  {
    id: 'function-7',
    title: 'Function',
    instruction: '7 Complete the sentences with the words in the box.',
    options: ['fantastic', 'job', 'like', 'love', 'looks', 'makes me', 'nice', 'pleased', 'really well', 'tells', 'that’s'],
    questions: [
      { id: 'f7-1', type: 'fill', instruction: '', text: '1 I really [blank] your new trainers.', correctAnswers: ['like'], isExample: true },
      { id: 'f7-2', type: 'fill', instruction: '', text: '2 You cook [blank]. This meal is delicious.', correctAnswers: ['really well'] },
      { id: 'f7-3', type: 'fill', instruction: '', text: '3 They did a great [blank]. I’m very happy.', correctAnswers: ['job'] },
      { id: 'f7-4', type: 'fill', instruction: '', text: '4 Jacob really [blank] laugh. He’s so funny.', correctAnswers: ['makes me'] },
      { id: 'f7-5', type: 'fill', instruction: '', text: '5 We [blank] your new house. It’s beautiful.', correctAnswers: ['love'] },
      { id: 'f7-6', type: 'fill', instruction: '', text: '6 [blank] kind of you to say.', correctAnswers: ['That’s'] },
      { id: 'f7-7', type: 'fill', instruction: '', text: '7 Vanessa’s new car is [blank]!', correctAnswers: ['fantastic'] },
      { id: 'f7-8', type: 'fill', instruction: '', text: '8 Ellie [blank] the best stories. They’re very interesting.', correctAnswers: ['tells'] },
      { id: 'f7-9', type: 'fill', instruction: '', text: '9 Ali’s new laptop [blank] amazing.', correctAnswers: ['looks'] },
      { id: 'f7-10', type: 'fill', instruction: '', text: '10 That’s [blank] of you to say.', correctAnswers: ['nice'] },
      { id: 'f7-11', type: 'fill', instruction: '', text: '11 I’m [blank] you like it.', correctAnswers: ['pleased'] },
    ]
  }
];
