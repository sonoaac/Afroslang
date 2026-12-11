import { Lesson } from '../../types';

export const twiLessons: Lesson[] = [
  // Stage 1, Mission 1: Basic Greetings
  {
    id: 'tw-vocab-1-1',
    stageId: 'twi-stage-1',
    lessonNumber: 1,
    type: 'vocabulary',
    title: 'Basic Greetings',
    titleFr: 'Salutations de base',
    xpReward: 10,
    exercises: [
      {
        id: 'tw-v1-1-1',
        type: 'multiple-choice',
        question: 'How do you say "Hello" in Twi?',
        questionFr: 'Comment dit-on "Bonjour" en Twi?',
        correctAnswer: 'Agoo',
        correctAnswerFr: 'Agoo',
        options: ['Agoo', 'Nante yie', 'Kafra', 'Da yie']
      },
      {
        id: 'tw-v1-1-2',
        type: 'multiple-choice',
        question: 'What does "Agoo" mean?',
        questionFr: 'Que signifie "Agoo"?',
        correctAnswer: 'Hello',
        correctAnswerFr: 'Bonjour',
        options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
        optionsFr: ['Bonjour', 'Au revoir', 'Merci', 'S\'il vous plaît']
      },
      {
        id: 'tw-v1-1-3',
        type: 'type-answer',
        question: 'Type the Twi word for "Goodbye"',
        questionFr: 'Tapez le mot Twi pour "Au revoir"',
        correctAnswer: 'Nante yie',
        correctAnswerFr: 'Nante yie'
      },
      {
        id: 'tw-v1-1-4',
        type: 'multiple-choice',
        question: 'What is "Good morning" in Twi?',
        questionFr: 'Comment dit-on "Bonjour" (matin) en Twi?',
        correctAnswer: 'Mema wo akye',
        correctAnswerFr: 'Mema wo akye',
        acceptedAnswers: ['Maakye'],
        options: ['Mema wo akye', 'Kafra', 'Da yie', 'Mennim']
      },
      {
        id: 'tw-v1-1-5',
        type: 'multiple-choice',
        question: '"Ɛte sɛn?" means:',
        questionFr: '"Ɛte sɛn?" signifie:',
        correctAnswer: 'How are you?',
        correctAnswerFr: 'Comment allez-vous?',
        options: ['Hello', 'How are you?', 'Thank you', 'Goodbye'],
        optionsFr: ['Bonjour', 'Comment allez-vous?', 'Merci', 'Au revoir']
      },
      {
        id: 'tw-v1-1-6',
        type: 'type-answer',
        question: 'Type "Thank you" in Twi',
        questionFr: 'Tapez "Merci" en Twi',
        correctAnswer: 'Medaase',
        correctAnswerFr: 'Medaase'
      },
      {
        id: 'tw-v1-1-7',
        type: 'multiple-choice',
        question: 'What is "Please" in Twi?',
        questionFr: 'Comment dit-on "S\'il vous plaît" en Twi?',
        correctAnswer: 'Mepa wo kyɛw',
        correctAnswerFr: 'Mepa wo kyɛw',
        options: ['Mepa wo kyɛw', 'Da yie', 'Mennim', 'Me ho yɛ']
      },
      {
        id: 'tw-v1-1-8',
        type: 'multiple-choice',
        question: 'How do you respond to "Ɛte sɛn?"?',
        questionFr: 'Comment répondez-vous à "Ɛte sɛn?"?',
        correctAnswer: 'Me ho yɛ',
        correctAnswerFr: 'Me ho yɛ',
        acceptedAnswers: ['Ɛyɛ'],
        options: ['Me ho yɛ', 'Nante yie', 'Me ani agye sɛ mahyia wo', 'Aane']
      },
      {
        id: 'tw-v1-1-9',
        type: 'type-answer',
        question: 'Type "Excuse me" in Twi',
        questionFr: 'Tapez "Excusez-moi" en Twi',
        correctAnswer: 'Kafra',
        correctAnswerFr: 'Kafra'
      },
      {
        id: 'tw-v1-1-10',
        type: 'multiple-choice',
        question: 'What is "Sorry" in Twi?',
        questionFr: 'Comment dit-on "Désolé" en Twi?',
        correctAnswer: 'Kafra',
        correctAnswerFr: 'Kafra',
        options: ['Kafra', 'Mennim', 'Mepa wo kyɛw', 'Mema wo adwo']
      },
      {
        id: 'tw-v1-1-11',
        type: 'multiple-choice',
        question: 'How do you say "Nice to meet you" in Twi?',
        questionFr: 'Comment dit-on "Ravi de vous rencontrer" en Twi?',
        correctAnswer: 'Me ani agye sɛ mahyia wo',
        correctAnswerFr: 'Me ani agye sɛ mahyia wo',
        options: ['Me ani agye sɛ mahyia wo', 'Kafra', 'Aane', 'Agoo']
      },
      {
        id: 'tw-v1-1-12',
        type: 'type-answer',
        question: 'Type "See you later" in Twi',
        questionFr: 'Tapez "À bientôt" en Twi',
        correctAnswer: 'Yɛbɛhyia bio',
        correctAnswerFr: 'Yɛbɛhyia bio'
      },
      {
        id: 'tw-v1-1-13',
        type: 'multiple-choice',
        question: 'What is "You\'re welcome" in Twi?',
        questionFr: 'Comment dit-on "De rien" en Twi?',
        correctAnswer: 'Ɛnyɛ hwee',
        correctAnswerFr: 'Ɛnyɛ hwee',
        options: ['Ɛnyɛ hwee', 'Mepa wo kyɛw', 'Mema wo adwo', 'Mente aseɛ']
      },
      {
        id: 'tw-v1-1-14',
        type: 'multiple-choice',
        question: 'How do you say "Good evening" in Twi?',
        questionFr: 'Comment dit-on "Bonsoir" en Twi?',
        correctAnswer: 'Mema wo adwo',
        correctAnswerFr: 'Mema wo adwo',
        acceptedAnswers: ['Maadwo'],
        options: ['Mema wo adwo', 'Aane', 'Agoo', 'Me ho yɛ']
      },
      {
        id: 'tw-v1-1-15',
        type: 'type-answer',
        question: 'Type "Good night" in Twi',
        questionFr: 'Tapez "Bonne nuit" en Twi',
        correctAnswer: 'Da yie',
        correctAnswerFr: 'Da yie'
      },
      {
        id: 'tw-v1-1-16',
        type: 'multiple-choice',
        question: 'What is "Yes" in Twi?',
        questionFr: 'Comment dit-on "Oui" en Twi?',
        correctAnswer: 'Aane',
        correctAnswerFr: 'Aane',
        options: ['Aane', 'Ɛnyɛ hwee', 'Mente aseɛ', 'Medaase']
      },
      {
        id: 'tw-v1-1-17',
        type: 'multiple-choice',
        question: 'How do you say "No" in Twi?',
        questionFr: 'Comment dit-on "Non" en Twi?',
        correctAnswer: 'Daabi',
        correctAnswerFr: 'Daabi',
        options: ['Daabi', 'Agoo', 'Me ho yɛ', 'Mema wo adwo']
      },
      {
        id: 'tw-v1-1-18',
        type: 'type-answer',
        question: 'Type "Maybe" in Twi',
        questionFr: 'Tapez "Peut-être" en Twi',
        correctAnswer: 'Ɛbia',
        correctAnswerFr: 'Ɛbia'
      },
      {
        id: 'tw-v1-1-19',
        type: 'multiple-choice',
        question: 'What is "I don\'t understand" in Twi?',
        questionFr: 'Comment dit-on "Je ne comprends pas" en Twi?',
        correctAnswer: 'Mente aseɛ',
        correctAnswerFr: 'Mente aseɛ',
        acceptedAnswers: ['Mente ase'],
        options: ['Mente aseɛ', 'Ɛbia', 'Medaase', 'Yɛbɛhyia bio']
      },
      {
        id: 'tw-v1-1-20',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t know" in Twi?',
        questionFr: 'Comment dit-on "Je ne sais pas" en Twi?',
        correctAnswer: 'Mennim',
        correctAnswerFr: 'Mennim',
        options: ['Mennim', 'Me ho yɛ', 'Mema wo adwo', 'Mente aseɛ']
      }
    ]
  },
  // Stage 1, Mission 2: Common Phrases
  {
    id: 'tw-vocab-1-2',
    stageId: 'twi-stage-1',
    lessonNumber: 2,
    type: 'vocabulary',
    title: 'Common Phrases',
    titleFr: 'Phrases courantes',
    xpReward: 10,
    exercises: [
      {
        id: 'tw-v1-2-1',
        type: 'multiple-choice',
        question: 'How do you say "What is your name?" in Twi?',
        questionFr: 'Comment dit-on "Comment vous appelez-vous?" en Twi?',
        correctAnswer: 'Wo din de sɛn?',
        correctAnswerFr: 'Wo din de sɛn?',
        options: ['Wo din de sɛn?', 'Adwuma bɛn na woyɛ?', 'Wobɛtumi aboa me?', 'Mete aseɛ']
      },
      {
        id: 'tw-v1-2-2',
        type: 'type-answer',
        question: 'Type "My name is..." in Twi',
        questionFr: 'Tapez "Je m\'appelle..." en Twi',
        correctAnswer: 'Me din de...',
        correctAnswerFr: 'Me din de...'
      },
      {
        id: 'tw-v1-2-3',
        type: 'multiple-choice',
        question: 'What is "Where are you from?" in Twi?',
        questionFr: 'Comment dit-on "D\'où venez-vous?" en Twi?',
        correctAnswer: 'Wofiri he?',
        correctAnswerFr: 'Wofiri he?',
        options: ['Wofiri he?', 'Mefiri...', 'Adwuma bɛn na woyɛ?', 'Wobɛtumi aboa me?']
      },
      {
        id: 'tw-v1-2-4',
        type: 'type-answer',
        question: 'Type "I am from..." in Twi',
        questionFr: 'Tapez "Je viens de..." en Twi',
        correctAnswer: 'Mefiri...',
        correctAnswerFr: 'Mefiri...'
      },
      {
        id: 'tw-v1-2-5',
        type: 'multiple-choice',
        question: 'How do you say "How old are you?" in Twi?',
        questionFr: 'Comment dit-on "Quel âge avez-vous?" en Twi?',
        correctAnswer: 'Wadi mfeɛ ahe?',
        correctAnswerFr: 'Wadi mfeɛ ahe?',
        options: ['Wadi mfeɛ ahe?', 'Kasa brɛoo', 'Wofiri he?', 'Adwuma bɛn na woyɛ?']
      },
      {
        id: 'tw-v1-2-6',
        type: 'type-answer',
        question: 'Type "I am ... years old" in Twi',
        questionFr: 'Tapez "J\'ai ... ans" en Twi',
        correctAnswer: 'Madi mfeɛ...',
        correctAnswerFr: 'Madi mfeɛ...'
      },
      {
        id: 'tw-v1-2-7',
        type: 'multiple-choice',
        question: 'What is "Where do you live?" in Twi?',
        questionFr: 'Comment dit-on "Où habitez-vous?" en Twi?',
        correctAnswer: 'Wote he?',
        correctAnswerFr: 'Wote he?',
        options: ['Wote he?', 'Mente Twi yiye', 'Kasa brɛoo', 'Wofiri he?']
      },
      {
        id: 'tw-v1-2-8',
        type: 'type-answer',
        question: 'Type "I live in..." in Twi',
        questionFr: 'Tapez "J\'habite à..." en Twi',
        correctAnswer: 'Mete...',
        correctAnswerFr: 'Mete...'
      },
      {
        id: 'tw-v1-2-9',
        type: 'multiple-choice',
        question: 'How do you say "What do you do?" in Twi?',
        questionFr: 'Comment dit-on "Que faites-vous?" en Twi?',
        correctAnswer: 'Adwuma bɛn na woyɛ?',
        correctAnswerFr: 'Adwuma bɛn na woyɛ?',
        options: ['Adwuma bɛn na woyɛ?', 'Wote he?', 'Mente Twi yiye', 'Kasa brɛoo']
      },
      {
        id: 'tw-v1-2-10',
        type: 'type-answer',
        question: 'Type "I am a student" in Twi',
        questionFr: 'Tapez "Je suis étudiant" en Twi',
        correctAnswer: 'Meyɛ sukuuni',
        correctAnswerFr: 'Meyɛ sukuuni',
        acceptedAnswers: ['Meyɛ suani']
      },
      {
        id: 'tw-v1-2-11',
        type: 'multiple-choice',
        question: 'What is "I am learning Twi" in Twi?',
        questionFr: 'Comment dit-on "J\'apprends le Twi" en Twi?',
        correctAnswer: 'Meresua Twi',
        correctAnswerFr: 'Meresua Twi',
        options: ['Meresua Twi', 'Me din de...', 'Wote he?', 'Mente Twi yiye']
      },
      {
        id: 'tw-v1-2-12',
        type: 'type-answer',
        question: 'Type "I speak a little Twi" in Twi',
        questionFr: 'Tapez "Je parle un peu Twi" en Twi',
        correctAnswer: 'Mete Twi kakra',
        correctAnswerFr: 'Mete Twi kakra',
        acceptedAnswers: ['Meka Twi kakra']
      },
      {
        id: 'tw-v1-2-13',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t speak Twi well" in Twi?',
        questionFr: 'Comment dit-on "Je ne parle pas bien Twi" en Twi?',
        correctAnswer: 'Mente Twi yiye',
        correctAnswerFr: 'Mente Twi yiye',
        options: ['Mente Twi yiye', 'Wobɛtumi aka bio?', 'Me din de...', 'Wote he?']
      },
      {
        id: 'tw-v1-2-14',
        type: 'type-answer',
        question: 'Type "Can you help me?" in Twi',
        questionFr: 'Tapez "Pouvez-vous m\'aider?" en Twi',
        correctAnswer: 'Wobɛtumi aboa me?',
        correctAnswerFr: 'Wobɛtumi aboa me?'
      },
      {
        id: 'tw-v1-2-15',
        type: 'multiple-choice',
        question: 'What is "Of course" in Twi?',
        questionFr: 'Comment dit-on "Bien sûr" en Twi?',
        correctAnswer: 'Ampa',
        correctAnswerFr: 'Ampa',
        options: ['Ampa', 'Meresua Twi', 'Wobɛtumi aka bio?', 'Me din de...']
      },
      {
        id: 'tw-v1-2-16',
        type: 'multiple-choice',
        question: 'How do you say "I need help" in Twi?',
        questionFr: 'Comment dit-on "J\'ai besoin d\'aide" en Twi?',
        correctAnswer: 'Mehia mmoa',
        correctAnswerFr: 'Mehia mmoa',
        options: ['Mehia mmoa', 'Mete aseɛ', 'Mefiri...', 'Adwuma bɛn na woyɛ?']
      },
      {
        id: 'tw-v1-2-17',
        type: 'type-answer',
        question: 'Type "Can you repeat that?" in Twi',
        questionFr: 'Tapez "Pouvez-vous répéter?" en Twi',
        correctAnswer: 'Wobɛtumi aka bio?',
        correctAnswerFr: 'Wobɛtumi aka bio?'
      },
      {
        id: 'tw-v1-2-18',
        type: 'multiple-choice',
        question: 'What is "Speak slowly" in Twi?',
        questionFr: 'Comment dit-on "Parlez lentement" en Twi?',
        correctAnswer: 'Kasa brɛoo',
        correctAnswerFr: 'Kasa brɛoo',
        options: ['Kasa brɛoo', 'Mente Twi yiye', 'Mete aseɛ', 'Mefiri...']
      },
      {
        id: 'tw-v1-2-19',
        type: 'type-answer',
        question: 'Type "I understand" in Twi',
        questionFr: 'Tapez "Je comprends" en Twi',
        correctAnswer: 'Mete aseɛ',
        correctAnswerFr: 'Mete aseɛ',
        acceptedAnswers: ['Mete ase']
      },
      {
        id: 'tw-v1-2-20',
        type: 'multiple-choice',
        question: 'How do you say "That\'s correct" in Twi?',
        questionFr: 'Comment dit-on "C\'est correct" en Twi?',
        correctAnswer: 'Ɛte saa',
        correctAnswerFr: 'Ɛte saa',
        options: ['Ɛte saa', 'Mete...', 'Mente Twi yiye', 'Kasa brɛoo']
      }
    ]
  }
];
