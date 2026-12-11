import { Lesson } from '../../types';

type RawLesson = Omit<Lesson, 'stageId' | 'lessonNumber'> & { level?: number };

// 12/11: the new course (Igbo blueprint, notes/yoruba-plan.md) comes first, written by art/lessons/yoruba_*.py
export const yorubaLessons: Array<RawLesson | Lesson> = [
  // >>> new course (art/lessons/yoruba_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/yoruba_stage1.py)
  {
    "id": "yo-lesson-1",
    "stageId": "yoruba-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ẹ n lẹ́! Meet Túndé and Bísí",
    "titleFr": "Ẹ n lẹ́ ! Rencontre Túndé et Bísí",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-l1-q1",
        "type": "multiple-choice",
        "question": "Túndé waves at you. What is he saying?",
        "questionFr": "Túndé te fait signe. Que dit-il ?",
        "correctAnswer": "Hello",
        "options": [
          "Hello",
          "Goodbye",
          "Thank you",
          "Sorry"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Bonjour",
          "Au revoir",
          "Merci",
          "Pardon"
        ],
        "explain": "\"Ẹ n lẹ́ o!\" = hello! The \"o\" at the end makes it warm and friendly.",
        "explainFr": "« Ẹ n lẹ́ o ! » = bonjour ! Le « o » final le rend chaleureux.",
        "talk": {
          "who": "ugo",
          "line": "Ẹ n lẹ́ o!",
          "wave": true,
          "reply": "Ẹ n lẹ́!"
        }
      },
      {
        "id": "yo-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ẹ n lẹ́\" mean?",
        "questionFr": "Que veut dire « Ẹ n lẹ́ » ?",
        "correctAnswer": "Hello (polite)",
        "options": [
          "I am fine",
          "What is your name?",
          "Hello (polite)",
          "Welcome"
        ],
        "correctAnswerFr": "Bonjour (poli)",
        "optionsFr": [
          "Ça va bien",
          "Comment tu t'appelles ?",
          "Bonjour (poli)",
          "Bienvenue"
        ],
        "explain": "\"Ẹ n lẹ́\" = hello. \"Ẹ\" is the polite \"you\": use it with elders and people you don't know.",
        "explainFr": "« Ẹ n lẹ́ » = bonjour. « Ẹ » est le « vous » de politesse : avec les anciens et les inconnus."
      },
      {
        "id": "yo-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"Báwo ni?\" mean?",
        "questionFr": "Que veut dire « Báwo ni? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "Name",
          "Hello (polite)",
          "How are you?",
          "Welcome"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Nom",
          "Bonjour (poli)",
          "Comment ça va ?",
          "Bienvenue"
        ],
        "explain": "\"Báwo ni?\" = how is it? The everyday way to ask how someone is.",
        "explainFr": "« Báwo ni ? » = comment est-ce ? La façon courante de demander comment ça va."
      },
      {
        "id": "yo-l1-q4",
        "type": "multiple-choice",
        "question": "Bísí asks you something. What does she want to know?",
        "questionFr": "Bísí te demande quelque chose. Que veut-elle savoir ?",
        "correctAnswer": "How you are",
        "options": [
          "How you are",
          "Your name",
          "Where you live",
          "Your age"
        ],
        "correctAnswerFr": "Comment tu vas",
        "optionsFr": [
          "Comment tu vas",
          "Ton nom",
          "Où tu habites",
          "Ton âge"
        ],
        "explain": "\"Báwo ni?\" = how are you?",
        "explainFr": "« Báwo ni ? » = comment ça va ?",
        "talk": {
          "who": "ada",
          "line": "Báwo ni?",
          "reply": "Dáadáa ni!"
        }
      },
      {
        "id": "yo-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"Dáadáa ni\" mean?",
        "questionFr": "Que veut dire « Dáadáa ni » ?",
        "correctAnswer": "I am fine",
        "options": [
          "What is your name?",
          "I am fine",
          "Hello (polite)",
          "Name"
        ],
        "correctAnswerFr": "Ça va bien",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Ça va bien",
          "Bonjour (poli)",
          "Nom"
        ],
        "explain": "\"Dáadáa\" = well, \"ni\" = it is: \"it is well\".",
        "explainFr": "« Dáadáa » = bien, « ni » = c'est : « c'est bien »."
      },
      {
        "id": "yo-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"Orúkọ\" mean?",
        "questionFr": "Que veut dire « Orúkọ » ?",
        "correctAnswer": "Name",
        "options": [
          "Name",
          "I am fine",
          "Goodbye",
          "Welcome"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Nom",
          "Ça va bien",
          "Au revoir",
          "Bienvenue"
        ],
        "explain": "\"Orúkọ\" = Name.",
        "explainFr": "« Orúkọ » = Nom."
      },
      {
        "id": "yo-l1-q7",
        "type": "type-answer",
        "question": "Answer Bísí: tell her you are fine.",
        "questionFr": "Réponds à Bísí : dis-lui que ça va bien.",
        "correctAnswer": "Dáadáa ni",
        "explain": "\"Dáadáa ni\" = I am fine (it is well).",
        "explainFr": "« Dáadáa ni » = ça va bien."
      },
      {
        "id": "yo-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"Kí ni orúkọ rẹ?\" mean?",
        "questionFr": "Que veut dire « Kí ni orúkọ rẹ? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "How are you?",
          "What is your name?",
          "Goodbye"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Comment ça va ?",
          "Comment tu t'appelles ?",
          "Au revoir"
        ],
        "explain": "\"Kí ni\" = what is, \"orúkọ\" = name, \"rẹ\" = your.",
        "explainFr": "« Kí ni » = qu'est-ce que, « orúkọ » = nom, « rẹ » = ton."
      },
      {
        "id": "yo-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú àbọ̀\" mean?",
        "questionFr": "Que veut dire « Ẹ kú àbọ̀ » ?",
        "correctAnswer": "Welcome",
        "options": [
          "What is your name?",
          "Welcome",
          "I am fine",
          "How are you?"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Bienvenue",
          "Ça va bien",
          "Comment ça va ?"
        ],
        "explain": "\"Ẹ kú àbọ̀\" = welcome, said to someone who has just arrived.",
        "explainFr": "« Ẹ kú àbọ̀ » = bienvenue, à quelqu'un qui vient d'arriver."
      },
      {
        "id": "yo-l1-q10",
        "type": "multiple-choice",
        "question": "What does Túndé ask you?",
        "questionFr": "Que te demande Túndé ?",
        "correctAnswer": "What is your name?",
        "options": [
          "What is your name?",
          "How are you?",
          "Where are you going?",
          "How old are you?"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Comment ça va ?",
          "Où vas-tu ?",
          "Quel âge as-tu ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Kí ni orúkọ rẹ?"
        }
      },
      {
        "id": "yo-l1-q11",
        "type": "type-answer",
        "question": "Answer Túndé with YOUR name: \"Orúkọ mi ni …\"",
        "questionFr": "Réponds à Túndé avec TON prénom : « Orúkọ mi ni … »",
        "correctAnswer": "Orúkọ mi ni …",
        "explain": "Orúkọ mi ni … = My name is …",
        "explainFr": "Orúkọ mi ni … = Je m'appelle …",
        "acceptPrefix": "Orúkọ mi ni",
        "talk": {
          "who": "ugo",
          "line": "Kí ni orúkọ rẹ?",
          "reply": "Ẹ kú àbọ̀, {name}!"
        }
      },
      {
        "id": "yo-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"Ó dàbọ̀\" mean?",
        "questionFr": "Que veut dire « Ó dàbọ̀ » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "Goodbye",
          "Hello (polite)",
          "I am fine",
          "Name"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Au revoir",
          "Bonjour (poli)",
          "Ça va bien",
          "Nom"
        ],
        "explain": "\"Ó dàbọ̀\" = Goodbye.",
        "explainFr": "« Ó dàbọ̀ » = Au revoir."
      },
      {
        "id": "yo-l1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Yoruba?",
        "questionFr": "Comment dit-on « Ça va bien » en yoruba ?",
        "correctAnswer": "Dáadáa ni",
        "options": [
          "Ó dàbọ̀",
          "Dáadáa ni",
          "Orúkọ",
          "Ẹ n lẹ́"
        ],
        "explain": "\"Dáadáa\" = well, \"ni\" = it is: \"it is well\".",
        "explainFr": "« Dáadáa » = bien, « ni » = c'est : « c'est bien »."
      },
      {
        "id": "yo-l1-q14",
        "type": "multiple-choice",
        "question": "What is Bísí telling you?",
        "questionFr": "Que te dit Bísí ?",
        "correctAnswer": "Her name",
        "options": [
          "Her name",
          "Her age",
          "Her town",
          "Her job"
        ],
        "correctAnswerFr": "Son prénom",
        "optionsFr": [
          "Son prénom",
          "Son âge",
          "Sa ville",
          "Son métier"
        ],
        "explain": "\"Orúkọ mi ni Bísí\" = my name is Bísí.",
        "explainFr": "« Orúkọ mi ni Bísí » = je m'appelle Bísí.",
        "talk": {
          "who": "ada",
          "line": "Orúkọ mi ni Bísí."
        }
      },
      {
        "id": "yo-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"What is your name?\" in Yoruba?",
        "questionFr": "Comment dit-on « Comment tu t'appelles ? » en yoruba ?",
        "correctAnswer": "Kí ni orúkọ rẹ?",
        "options": [
          "Kí ni orúkọ rẹ?",
          "Báwo ni?",
          "Ẹ n lẹ́",
          "Orúkọ"
        ],
        "explain": "\"Kí ni\" = what is, \"orúkọ\" = name, \"rẹ\" = your.",
        "explainFr": "« Kí ni » = qu'est-ce que, « orúkọ » = nom, « rẹ » = ton."
      },
      {
        "id": "yo-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Yoruba?",
        "questionFr": "Comment dit-on « Comment ça va ? » en yoruba ?",
        "correctAnswer": "Báwo ni?",
        "options": [
          "Orúkọ",
          "Báwo ni?",
          "Dáadáa ni",
          "Ó dàbọ̀"
        ],
        "explain": "\"Báwo ni?\" = how is it? The everyday way to ask how someone is.",
        "explainFr": "« Báwo ni ? » = comment est-ce ? La façon courante de demander comment ça va."
      },
      {
        "id": "yo-l1-q17",
        "type": "multiple-choice",
        "question": "In \"Orúkọ mi ni Bísí\", what does \"mi\" mean?",
        "questionFr": "Dans « Orúkọ mi ni Bísí », que veut dire « mi » ?",
        "correctAnswer": "my",
        "options": [
          "my",
          "your",
          "her",
          "our"
        ],
        "correctAnswerFr": "mon",
        "optionsFr": [
          "mon",
          "ton",
          "son",
          "notre"
        ]
      },
      {
        "id": "yo-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Hello (polite)\" in Yoruba?",
        "questionFr": "Comment dit-on « Bonjour (poli) » en yoruba ?",
        "correctAnswer": "Ẹ n lẹ́",
        "options": [
          "Báwo ni?",
          "Ẹ kú àbọ̀",
          "Ó dàbọ̀",
          "Ẹ n lẹ́"
        ],
        "explain": "\"Ẹ n lẹ́\" = hello. \"Ẹ\" is the polite \"you\": use it with elders and people you don't know.",
        "explainFr": "« Ẹ n lẹ́ » = bonjour. « Ẹ » est le « vous » de politesse : avec les anciens et les inconnus."
      },
      {
        "id": "yo-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Yoruba?",
        "questionFr": "Comment dit-on « Nom » en yoruba ?",
        "correctAnswer": "Orúkọ",
        "options": [
          "Ẹ n lẹ́",
          "Ó dàbọ̀",
          "Kí ni orúkọ rẹ?",
          "Orúkọ"
        ],
        "explain": "\"Orúkọ\" = Name.",
        "explainFr": "« Orúkọ » = Nom."
      },
      {
        "id": "yo-l1-q20",
        "type": "multiple-choice",
        "question": "Bísí is leaving. What does she say?",
        "questionFr": "Bísí s'en va. Que dit-elle ?",
        "correctAnswer": "Goodbye",
        "options": [
          "Goodbye",
          "Good morning",
          "Welcome",
          "Please"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Au revoir",
          "Bonjour (matin)",
          "Bienvenue",
          "S'il te plaît"
        ],
        "talk": {
          "who": "ada",
          "line": "Ó dàbọ̀!",
          "wave": true,
          "reply": "Ó dàbọ̀!"
        }
      }
    ]
  },
  {
    "id": "yo-lesson-2",
    "stageId": "yoruba-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Nínú yàrá Bísí: in Bísí's room",
    "titleFr": "Nínú yàrá Bísí : dans la chambre de Bísí",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"Ilẹ̀kùn\" mean?",
        "questionFr": "Que veut dire « Ilẹ̀kùn » ?",
        "correctAnswer": "Door",
        "options": [
          "Close",
          "Door",
          "Open",
          "Room"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Fermer",
          "Porte",
          "Ouvrir",
          "Chambre"
        ],
        "explain": "\"Ilẹ̀kùn\" = Door.",
        "explainFr": "« Ilẹ̀kùn » = Porte."
      },
      {
        "id": "yo-l2-q2",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Close the door",
        "options": [
          "Close the door",
          "Put out the lantern"
        ],
        "correctAnswerFr": "Fermer la porte",
        "optionsFr": [
          "Fermer la porte",
          "Éteindre la lanterne"
        ],
        "explain": "\"Tì ilẹ̀kùn\" = close the door: tì = close, ilẹ̀kùn = door.",
        "explainFr": "« Tì ilẹ̀kùn » = ferme la porte : tì = fermer, ilẹ̀kùn = porte.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Jọ̀ọ́, tì ilẹ̀kùn."
        }
      },
      {
        "id": "yo-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"Fìtílà\" mean?",
        "questionFr": "Que veut dire « Fìtílà » ?",
        "correctAnswer": "Lantern",
        "options": [
          "Open",
          "Lantern",
          "Door",
          "Close"
        ],
        "correctAnswerFr": "Lanterne",
        "optionsFr": [
          "Ouvrir",
          "Lanterne",
          "Porte",
          "Fermer"
        ],
        "explain": "\"Fìtílà\" = Lantern.",
        "explainFr": "« Fìtílà » = Lanterne."
      },
      {
        "id": "yo-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"Yàrá\" mean?",
        "questionFr": "Que veut dire « Yàrá » ?",
        "correctAnswer": "Room",
        "options": [
          "Room",
          "Door",
          "Light (switch on)",
          "Close"
        ],
        "correctAnswerFr": "Chambre",
        "optionsFr": [
          "Chambre",
          "Porte",
          "Allumer",
          "Fermer"
        ],
        "explain": "\"Yàrá\" = Room.",
        "explainFr": "« Yàrá » = Chambre."
      },
      {
        "id": "yo-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"Ṣí\" mean?",
        "questionFr": "Que veut dire « Ṣí » ?",
        "correctAnswer": "Open",
        "options": [
          "Open",
          "Light (switch on)",
          "Please",
          "Close"
        ],
        "correctAnswerFr": "Ouvrir",
        "optionsFr": [
          "Ouvrir",
          "Allumer",
          "S'il te plaît",
          "Fermer"
        ],
        "explain": "\"Ṣí\" = Open.",
        "explainFr": "« Ṣí » = Ouvrir."
      },
      {
        "id": "yo-l2-q6",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Put out the lantern",
        "options": [
          "Open the door",
          "Put out the lantern"
        ],
        "correctAnswerFr": "Éteindre la lanterne",
        "optionsFr": [
          "Ouvrir la porte",
          "Éteindre la lanterne"
        ],
        "explain": "\"Pa fìtílà\" = put out the lantern: pa = put out, fìtílà = lantern.",
        "explainFr": "« Pa fìtílà » = éteins la lanterne : pa = éteindre, fìtílà = lanterne.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Pa fìtílà."
        }
      },
      {
        "id": "yo-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"Tì\" mean?",
        "questionFr": "Que veut dire « Tì » ?",
        "correctAnswer": "Close",
        "options": [
          "Room",
          "Please",
          "Close",
          "Open"
        ],
        "correctAnswerFr": "Fermer",
        "optionsFr": [
          "Chambre",
          "S'il te plaît",
          "Fermer",
          "Ouvrir"
        ],
        "explain": "\"Tì\" = Close.",
        "explainFr": "« Tì » = Fermer."
      },
      {
        "id": "yo-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"Tan\" mean?",
        "questionFr": "Que veut dire « Tan » ?",
        "correctAnswer": "Light (switch on)",
        "options": [
          "Light (switch on)",
          "Open",
          "Lantern",
          "Close"
        ],
        "correctAnswerFr": "Allumer",
        "optionsFr": [
          "Allumer",
          "Ouvrir",
          "Lanterne",
          "Fermer"
        ],
        "explain": "\"Tan\" = Light (switch on).",
        "explainFr": "« Tan » = Allumer."
      },
      {
        "id": "yo-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"Pa\" mean?",
        "questionFr": "Que veut dire « Pa » ?",
        "correctAnswer": "Put out (switch off)",
        "options": [
          "Please",
          "Put out (switch off)",
          "Close",
          "Lantern"
        ],
        "correctAnswerFr": "Éteindre",
        "optionsFr": [
          "S'il te plaît",
          "Éteindre",
          "Fermer",
          "Lanterne"
        ],
        "explain": "\"Pa\" = Put out (switch off).",
        "explainFr": "« Pa » = Éteindre."
      },
      {
        "id": "yo-l2-q10",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Open the door",
        "options": [
          "Open the door",
          "Light the lantern"
        ],
        "correctAnswerFr": "Ouvrir la porte",
        "optionsFr": [
          "Ouvrir la porte",
          "Allumer la lanterne"
        ],
        "explain": "\"Ṣí ilẹ̀kùn\" = open the door: ṣí = open.",
        "explainFr": "« Ṣí ilẹ̀kùn » = ouvre la porte : ṣí = ouvrir.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Jọ̀ọ́, ṣí ilẹ̀kùn."
        }
      },
      {
        "id": "yo-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"Jọ̀ọ́\" mean?",
        "questionFr": "Que veut dire « Jọ̀ọ́ » ?",
        "correctAnswer": "Please",
        "options": [
          "Please",
          "Put out (switch off)",
          "Lantern",
          "Door"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "S'il te plaît",
          "Éteindre",
          "Lanterne",
          "Porte"
        ],
        "explain": "\"Jọ̀ọ́\" = please (to a friend; \"Ẹ jọ̀ọ́\" to an elder).",
        "explainFr": "« Jọ̀ọ́ » = s'il te plaît (à un ami ; « Ẹ jọ̀ọ́ » à un ancien)."
      },
      {
        "id": "yo-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Yoruba?",
        "questionFr": "Comment dit-on « Ouvrir » en yoruba ?",
        "correctAnswer": "Ṣí",
        "options": [
          "Pa",
          "Tì",
          "Ṣí",
          "Fìtílà"
        ],
        "explain": "\"Ṣí\" = Open.",
        "explainFr": "« Ṣí » = Ouvrir."
      },
      {
        "id": "yo-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Close\" in Yoruba?",
        "questionFr": "Comment dit-on « Fermer » en yoruba ?",
        "correctAnswer": "Tì",
        "options": [
          "Tan",
          "Pa",
          "Tì",
          "Ilẹ̀kùn"
        ],
        "explain": "\"Tì\" = Close.",
        "explainFr": "« Tì » = Fermer."
      },
      {
        "id": "yo-l2-q14",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Light the lantern",
        "options": [
          "Close the door",
          "Light the lantern"
        ],
        "correctAnswerFr": "Allumer la lanterne",
        "optionsFr": [
          "Fermer la porte",
          "Allumer la lanterne"
        ],
        "explain": "\"Tan fìtílà\" = light the lantern: tan = light, switch on.",
        "explainFr": "« Tan fìtílà » = allume la lanterne : tan = allumer.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Tan fìtílà."
        }
      },
      {
        "id": "yo-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Room\" in Yoruba?",
        "questionFr": "Comment dit-on « Chambre » en yoruba ?",
        "correctAnswer": "Yàrá",
        "options": [
          "Ṣí",
          "Tan",
          "Yàrá",
          "Jọ̀ọ́"
        ],
        "explain": "\"Yàrá\" = Room.",
        "explainFr": "« Yàrá » = Chambre."
      },
      {
        "id": "yo-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Light (switch on)\" in Yoruba?",
        "questionFr": "Comment dit-on « Allumer » en yoruba ?",
        "correctAnswer": "Tan",
        "options": [
          "Jọ̀ọ́",
          "Tan",
          "Tì",
          "Ṣí"
        ],
        "explain": "\"Tan\" = Light (switch on).",
        "explainFr": "« Tan » = Allumer."
      },
      {
        "id": "yo-l2-q17",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Close the door",
        "options": [
          "Close the door",
          "Light the lantern"
        ],
        "correctAnswerFr": "Fermer la porte",
        "optionsFr": [
          "Fermer la porte",
          "Allumer la lanterne"
        ],
        "explain": "\"Jọ̀ọ́\" can come first or last: it is still please.",
        "explainFr": "« Jọ̀ọ́ » peut venir au début ou à la fin : c'est toujours s'il te plaît.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Tì ilẹ̀kùn, jọ̀ọ́."
        }
      },
      {
        "id": "yo-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Yoruba?",
        "questionFr": "Comment dit-on « Porte » en yoruba ?",
        "correctAnswer": "Ilẹ̀kùn",
        "options": [
          "Ilẹ̀kùn",
          "Pa",
          "Yàrá",
          "Jọ̀ọ́"
        ],
        "explain": "\"Ilẹ̀kùn\" = Door.",
        "explainFr": "« Ilẹ̀kùn » = Porte."
      },
      {
        "id": "yo-l2-q19",
        "type": "multiple-choice",
        "question": "Bísí says \"Ẹ ṣé!\" after you help her. What does it mean?",
        "questionFr": "Bísí dit « Ẹ ṣé ! » après ton aide. Que veut dire ce mot ?",
        "correctAnswer": "Thank you",
        "options": [
          "Thank you",
          "Sorry",
          "Goodbye",
          "Come here"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Merci",
          "Pardon",
          "Au revoir",
          "Viens ici"
        ],
        "explain": "\"Ẹ ṣé\" = thank you (polite). To a friend: \"O ṣé\".",
        "explainFr": "« Ẹ ṣé » = merci (poli). À un ami : « O ṣé ».",
        "talk": {
          "who": "ada",
          "line": "Ẹ ṣé!",
          "reply": "Ẹ ṣé!"
        }
      },
      {
        "id": "yo-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Lantern\" in Yoruba?",
        "questionFr": "Comment dit-on « Lanterne » en yoruba ?",
        "correctAnswer": "Fìtílà",
        "options": [
          "Tì",
          "Fìtílà",
          "Ṣí",
          "Yàrá"
        ],
        "explain": "\"Fìtílà\" = Lantern.",
        "explainFr": "« Fìtílà » = Lanterne."
      }
    ]
  },
  {
    "id": "yo-lesson-3",
    "stageId": "yoruba-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ìró àti ohùn: sounds and tones",
    "titleFr": "Ìró àti ohùn : sons et tons",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-l3-q1",
        "type": "multiple-choice",
        "question": "Yoruba has three tones. Which mark shows a HIGH tone, as in \"ọkọ́\"?",
        "questionFr": "Le yoruba a trois tons. Quelle marque montre un ton HAUT, comme dans « ọkọ́ » ?",
        "correctAnswer": "The mark going up",
        "options": [
          "The mark going up",
          "The mark going down",
          "No mark",
          "The dot under"
        ],
        "correctAnswerFr": "La marque qui monte",
        "optionsFr": [
          "La marque qui monte",
          "La marque qui descend",
          "Pas de marque",
          "Le point dessous"
        ],
        "explain": "High tone = the mark going up (á), low tone = going down (à), middle tone = no mark (a).",
        "explainFr": "Ton haut = la marque qui monte (á), ton bas = qui descend (à), ton moyen = pas de marque (a)."
      },
      {
        "id": "yo-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ọkọ\" mean?",
        "questionFr": "Que veut dire « Ọkọ » ?",
        "correctAnswer": "Husband",
        "options": [
          "Please say it again",
          "I do not understand",
          "Husband",
          "Hear, understand"
        ],
        "correctAnswerFr": "Mari",
        "optionsFr": [
          "Répétez, s'il vous plaît",
          "Je ne comprends pas",
          "Mari",
          "Entendre, comprendre"
        ],
        "explain": "\"Ọkọ\" (middle, middle tone) = husband.",
        "explainFr": "« Ọkọ » (ton moyen, moyen) = mari."
      },
      {
        "id": "yo-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ọkọ̀\" mean?",
        "questionFr": "Que veut dire « Ọkọ̀ » ?",
        "correctAnswer": "Vehicle",
        "options": [
          "I do not understand",
          "Hear, understand",
          "I understand",
          "Vehicle"
        ],
        "correctAnswerFr": "Véhicule",
        "optionsFr": [
          "Je ne comprends pas",
          "Entendre, comprendre",
          "Je comprends",
          "Véhicule"
        ],
        "explain": "\"Ọkọ̀\" (the last tone goes down) = vehicle: a car, a boat.",
        "explainFr": "« Ọkọ̀ » (le dernier ton descend) = véhicule."
      },
      {
        "id": "yo-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"Ọkọ́\" mean?",
        "questionFr": "Que veut dire « Ọkọ́ » ?",
        "correctAnswer": "Hoe",
        "options": [
          "I understand",
          "Please say it again",
          "I do not understand",
          "Hoe"
        ],
        "correctAnswerFr": "Houe",
        "optionsFr": [
          "Je comprends",
          "Répétez, s'il vous plaît",
          "Je ne comprends pas",
          "Houe"
        ],
        "explain": "\"Ọkọ́\" (the last tone goes up) = hoe, the farm tool.",
        "explainFr": "« Ọkọ́ » (le dernier ton monte) = houe."
      },
      {
        "id": "yo-l3-q5",
        "type": "multiple-choice",
        "question": "\"ọkọ\", \"ọkọ̀\" and \"ọkọ́\" have the same letters. What makes them three different words?",
        "questionFr": "« ọkọ », « ọkọ̀ » et « ọkọ́ » ont les mêmes lettres. Qu'est-ce qui en fait trois mots ?",
        "correctAnswer": "The tone",
        "options": [
          "The tone",
          "The first letter",
          "How long you say it",
          "Nothing"
        ],
        "correctAnswerFr": "Le ton",
        "optionsFr": [
          "Le ton",
          "La première lettre",
          "La durée",
          "Rien"
        ],
        "explain": "Husband, vehicle and hoe: only the tone changes. Sing the word, don't just say it.",
        "explainFr": "Mari, véhicule et houe : seul le ton change. Chante le mot."
      },
      {
        "id": "yo-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"Gbọ́\" mean?",
        "questionFr": "Que veut dire « Gbọ́ » ?",
        "correctAnswer": "Hear, understand",
        "options": [
          "Please say it again",
          "I understand",
          "Husband",
          "Hear, understand"
        ],
        "correctAnswerFr": "Entendre, comprendre",
        "optionsFr": [
          "Répétez, s'il vous plaît",
          "Je comprends",
          "Mari",
          "Entendre, comprendre"
        ],
        "explain": "\"Gbọ́\" = Hear, understand.",
        "explainFr": "« Gbọ́ » = Entendre, comprendre."
      },
      {
        "id": "yo-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"Mo gbọ́\" mean?",
        "questionFr": "Que veut dire « Mo gbọ́ » ?",
        "correctAnswer": "I understand",
        "options": [
          "Please say it again",
          "I understand",
          "Vehicle",
          "I do not understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Répétez, s'il vous plaît",
          "Je comprends",
          "Véhicule",
          "Je ne comprends pas"
        ],
        "explain": "\"Mo\" = I, \"gbọ́\" = hear / understand.",
        "explainFr": "« Mo » = je, « gbọ́ » = entendre / comprendre."
      },
      {
        "id": "yo-l3-q8",
        "type": "multiple-choice",
        "question": "How is the letter \"ṣ\" said?",
        "questionFr": "Comment se dit la lettre « ṣ » ?",
        "correctAnswer": "Like \"sh\" in \"shoe\"",
        "options": [
          "Like \"sh\" in \"shoe\"",
          "Like \"s\" in \"sun\"",
          "Like \"ch\" in \"chair\"",
          "Like \"z\" in \"zoo\""
        ],
        "correctAnswerFr": "Comme « ch » dans « chat »",
        "optionsFr": [
          "Comme « ch » dans « chat »",
          "Comme « s » dans « sol »",
          "Comme « tch » dans « tchao »",
          "Comme « z » dans « zoo »"
        ]
      },
      {
        "id": "yo-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"N kò gbọ́\" mean?",
        "questionFr": "Que veut dire « N kò gbọ́ » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "Vehicle",
          "Please say it again",
          "I do not understand",
          "Husband"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Véhicule",
          "Répétez, s'il vous plaît",
          "Je ne comprends pas",
          "Mari"
        ],
        "explain": "\"N kò\" = I do not.",
        "explainFr": "« N kò » = je ne ... pas."
      },
      {
        "id": "yo-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"Ẹ jọ̀ọ́, ẹ tún un sọ\" mean?",
        "questionFr": "Que veut dire « Ẹ jọ̀ọ́, ẹ tún un sọ » ?",
        "correctAnswer": "Please say it again",
        "options": [
          "Vehicle",
          "I do not understand",
          "Husband",
          "Please say it again"
        ],
        "correctAnswerFr": "Répétez, s'il vous plaît",
        "optionsFr": [
          "Véhicule",
          "Je ne comprends pas",
          "Mari",
          "Répétez, s'il vous plaît"
        ],
        "explain": "\"Tún ... sọ\" = say again.",
        "explainFr": "« Tún ... sọ » = redire."
      },
      {
        "id": "yo-l3-q11",
        "type": "multiple-choice",
        "question": "How is the letter \"ẹ\" said?",
        "questionFr": "Comment se dit la lettre « ẹ » ?",
        "correctAnswer": "Like \"e\" in \"bed\"",
        "options": [
          "Like \"e\" in \"bed\"",
          "Like \"ay\" in \"day\"",
          "Like \"ee\" in \"see\"",
          "Like \"u\" in \"cup\""
        ],
        "correctAnswerFr": "Comme « è » dans « mère »",
        "optionsFr": [
          "Comme « è » dans « mère »",
          "Comme « é » dans « été »",
          "Comme « i » dans « lit »",
          "Comme « eu » dans « peur »"
        ]
      },
      {
        "id": "yo-l3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Yoruba?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en yoruba ?",
        "correctAnswer": "N kò gbọ́",
        "options": [
          "N kò gbọ́",
          "Ẹ jọ̀ọ́, ẹ tún un sọ",
          "Ọkọ",
          "Ọkọ́"
        ],
        "explain": "\"N kò\" = I do not.",
        "explainFr": "« N kò » = je ne ... pas."
      },
      {
        "id": "yo-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Vehicle\" in Yoruba?",
        "questionFr": "Comment dit-on « Véhicule » en yoruba ?",
        "correctAnswer": "Ọkọ̀",
        "options": [
          "N kò gbọ́",
          "Ọkọ̀",
          "Ọkọ",
          "Mo gbọ́"
        ],
        "explain": "\"Ọkọ̀\" (the last tone goes down) = vehicle: a car, a boat.",
        "explainFr": "« Ọkọ̀ » (le dernier ton descend) = véhicule."
      },
      {
        "id": "yo-l3-q14",
        "type": "multiple-choice",
        "question": "How is the letter \"ọ\" said?",
        "questionFr": "Comment se dit la lettre « ọ » ?",
        "correctAnswer": "Like \"o\" in \"pot\"",
        "options": [
          "Like \"o\" in \"pot\"",
          "Like \"oo\" in \"food\"",
          "Like \"o\" in \"go\"",
          "Like \"a\" in \"cat\""
        ],
        "correctAnswerFr": "Comme « o » dans « porte »",
        "optionsFr": [
          "Comme « o » dans « porte »",
          "Comme « ou » dans « fou »",
          "Comme « o » dans « beau »",
          "Comme « a » dans « chat »"
        ]
      },
      {
        "id": "yo-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hoe\" in Yoruba?",
        "questionFr": "Comment dit-on « Houe » en yoruba ?",
        "correctAnswer": "Ọkọ́",
        "options": [
          "Gbọ́",
          "Ọkọ́",
          "Ọkọ",
          "Mo gbọ́"
        ],
        "explain": "\"Ọkọ́\" (the last tone goes up) = hoe, the farm tool.",
        "explainFr": "« Ọkọ́ » (le dernier ton monte) = houe."
      },
      {
        "id": "yo-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Hear, understand\" in Yoruba?",
        "questionFr": "Comment dit-on « Entendre, comprendre » en yoruba ?",
        "correctAnswer": "Gbọ́",
        "options": [
          "Ẹ jọ̀ọ́, ẹ tún un sọ",
          "Ọkọ",
          "Mo gbọ́",
          "Gbọ́"
        ],
        "explain": "\"Gbọ́\" = Hear, understand.",
        "explainFr": "« Gbọ́ » = Entendre, comprendre."
      },
      {
        "id": "yo-l3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"gb\" in \"gbọ́\"?",
        "questionFr": "Comment dit-on « gb » dans « gbọ́ » ?",
        "correctAnswer": "g and b at the same time",
        "options": [
          "g and b at the same time",
          "g, then b",
          "only g",
          "only b"
        ],
        "correctAnswerFr": "g et b en même temps",
        "optionsFr": [
          "g et b en même temps",
          "g, puis b",
          "seulement g",
          "seulement b"
        ]
      },
      {
        "id": "yo-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Husband\" in Yoruba?",
        "questionFr": "Comment dit-on « Mari » en yoruba ?",
        "correctAnswer": "Ọkọ",
        "options": [
          "Ọkọ́",
          "Ọkọ",
          "Ọkọ̀",
          "Ẹ jọ̀ọ́, ẹ tún un sọ"
        ],
        "explain": "\"Ọkọ\" (middle, middle tone) = husband.",
        "explainFr": "« Ọkọ » (ton moyen, moyen) = mari."
      },
      {
        "id": "yo-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Yoruba?",
        "questionFr": "Comment dit-on « Je comprends » en yoruba ?",
        "correctAnswer": "Mo gbọ́",
        "options": [
          "Ọkọ̀",
          "Ọkọ",
          "Ẹ jọ̀ọ́, ẹ tún un sọ",
          "Mo gbọ́"
        ],
        "explain": "\"Mo\" = I, \"gbọ́\" = hear / understand.",
        "explainFr": "« Mo » = je, « gbọ́ » = entendre / comprendre."
      },
      {
        "id": "yo-l3-q20",
        "type": "multiple-choice",
        "question": "Yoruba \"p\" (as in \"pupa\", red) is said...",
        "questionFr": "Le « p » yoruba (comme dans « pupa », rouge) se dit...",
        "correctAnswer": "like k and p at the same time",
        "options": [
          "like k and p at the same time",
          "like p in \"pen\"",
          "like b in \"bed\"",
          "like f in \"fan\""
        ],
        "correctAnswerFr": "comme k et p en même temps",
        "optionsFr": [
          "comme k et p en même temps",
          "comme p dans « papa »",
          "comme b dans « bébé »",
          "comme f dans « fête »"
        ],
        "explain": "Yoruba has no plain \"p\": the letter p is \"kp\", like \"gb\" but without the voice.",
        "explainFr": "Le yoruba n'a pas de « p » simple : la lettre p se dit « kp », comme « gb » sans la voix."
      }
    ]
  },
  {
    "id": "yo-lesson-4",
    "stageId": "yoruba-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ibo ni ọjà wà? Finding the way",
    "titleFr": "Ibo ni ọjà wà ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-l4-q1",
        "type": "multiple-choice",
        "question": "Túndé is lost. What is he asking?",
        "questionFr": "Túndé est perdu. Que demande-t-il ?",
        "correctAnswer": "Where is the market?",
        "options": [
          "Where is the market?",
          "Where is the school?",
          "What is your name?",
          "How are you?"
        ],
        "correctAnswerFr": "Où est le marché ?",
        "optionsFr": [
          "Où est le marché ?",
          "Où est l'école ?",
          "Comment tu t'appelles ?",
          "Comment ça va ?"
        ],
        "explain": "\"Ibo ni ... wà?\" = where is ...? Ọjà = market.",
        "explainFr": "« Ibo ni ... wà ? » = où est ... ? Ọjà = marché.",
        "talk": {
          "who": "ugo",
          "line": "Ibo ni ọjà wà?"
        }
      },
      {
        "id": "yo-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"Ọjà\" mean?",
        "questionFr": "Que veut dire « Ọjà » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Chair",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Chaise",
          "École",
          "Droite"
        ],
        "explain": "\"Ọjà\" = Market.",
        "explainFr": "« Ọjà » = Marché."
      },
      {
        "id": "yo-l4-q3",
        "type": "multiple-choice",
        "question": "Show Túndé the way. Tap the road.",
        "questionFr": "Montre le chemin à Túndé. Touche la route.",
        "correctAnswer": "Go straight on",
        "options": [
          "Go right",
          "Go left",
          "Go straight on",
          "Turn back"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Va à droite",
          "Va à gauche",
          "Va tout droit",
          "Fais demi-tour"
        ],
        "explain": "\"Lọ tààrà\" = go straight on: the market is ahead.",
        "explainFr": "« Lọ tààrà » = va tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Lọ tààrà!"
        }
      },
      {
        "id": "yo-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"Ilé\" mean?",
        "questionFr": "Que veut dire « Ilé » ?",
        "correctAnswer": "Home, house",
        "options": [
          "Market",
          "Home, house",
          "Straight on",
          "Chair"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Marché",
          "Maison",
          "Tout droit",
          "Chaise"
        ],
        "explain": "\"Ilé\" = Home, house.",
        "explainFr": "« Ilé » = Maison."
      },
      {
        "id": "yo-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"Ilé-ìwé\" mean?",
        "questionFr": "Que veut dire « Ilé-ìwé » ?",
        "correctAnswer": "School",
        "options": [
          "Chair",
          "Home, house",
          "School",
          "Right"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Chaise",
          "Maison",
          "École",
          "Droite"
        ],
        "explain": "\"Ilé-ìwé\" = school: ilé = house, ìwé = book.",
        "explainFr": "« Ilé-ìwé » = école : ilé = maison, ìwé = livre."
      },
      {
        "id": "yo-l4-q6",
        "type": "multiple-choice",
        "question": "Show Túndé the way. Tap the road.",
        "questionFr": "Montre le chemin à Túndé. Touche la route.",
        "correctAnswer": "Go right",
        "options": [
          "Go right",
          "Go left",
          "Go straight on",
          "Turn back"
        ],
        "correctAnswerFr": "Va à droite",
        "optionsFr": [
          "Va à droite",
          "Va à gauche",
          "Va tout droit",
          "Fais demi-tour"
        ],
        "explain": "\"Yà sí ọ̀tún\" = turn right: the school.",
        "explainFr": "« Yà sí ọ̀tún » = tourne à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "Yà sí ọ̀tún!"
        }
      },
      {
        "id": "yo-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ọ̀tún\" mean?",
        "questionFr": "Que veut dire « Ọ̀tún » ?",
        "correctAnswer": "Right",
        "options": [
          "Right",
          "School",
          "Chair",
          "Home, house"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Droite",
          "École",
          "Chaise",
          "Maison"
        ],
        "explain": "\"Ọ̀tún\" = Right.",
        "explainFr": "« Ọ̀tún » = Droite."
      },
      {
        "id": "yo-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"Òsì\" mean?",
        "questionFr": "Que veut dire « Òsì » ?",
        "correctAnswer": "Left",
        "options": [
          "Box, chest",
          "Straight on",
          "Left",
          "School"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Coffre",
          "Tout droit",
          "Gauche",
          "École"
        ],
        "explain": "\"Òsì\" = Left.",
        "explainFr": "« Òsì » = Gauche."
      },
      {
        "id": "yo-l4-q9",
        "type": "multiple-choice",
        "question": "Show Túndé the way. Tap the road.",
        "questionFr": "Montre le chemin à Túndé. Touche la route.",
        "correctAnswer": "Go left",
        "options": [
          "Go right",
          "Go left",
          "Go straight on",
          "Turn back"
        ],
        "correctAnswerFr": "Va à gauche",
        "optionsFr": [
          "Va à droite",
          "Va à gauche",
          "Va tout droit",
          "Fais demi-tour"
        ],
        "explain": "\"Yà sí òsì\" = turn left: home.",
        "explainFr": "« Yà sí òsì » = tourne à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Yà sí òsì!"
        }
      },
      {
        "id": "yo-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"Tààrà\" mean?",
        "questionFr": "Que veut dire « Tààrà » ?",
        "correctAnswer": "Straight on",
        "options": [
          "Right",
          "Straight on",
          "Left",
          "Home, house"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Droite",
          "Tout droit",
          "Gauche",
          "Maison"
        ],
        "explain": "\"Tààrà\" = Straight on.",
        "explainFr": "« Tààrà » = Tout droit."
      },
      {
        "id": "yo-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"Àga\" mean?",
        "questionFr": "Que veut dire « Àga » ?",
        "correctAnswer": "Chair",
        "options": [
          "Home, house",
          "School",
          "Chair",
          "Box, chest"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Maison",
          "École",
          "Chaise",
          "Coffre"
        ],
        "explain": "\"Àga\" = Chair.",
        "explainFr": "« Àga » = Chaise."
      },
      {
        "id": "yo-l4-q12",
        "type": "multiple-choice",
        "question": "Show Túndé the way. Tap the road.",
        "questionFr": "Montre le chemin à Túndé. Touche la route.",
        "correctAnswer": "Turn back",
        "options": [
          "Go right",
          "Go left",
          "Go straight on",
          "Turn back"
        ],
        "correctAnswerFr": "Fais demi-tour",
        "optionsFr": [
          "Va à droite",
          "Va à gauche",
          "Va tout droit",
          "Fais demi-tour"
        ],
        "explain": "\"Padà sẹ́yìn\" = turn back: padà = return, sẹ́yìn = behind.",
        "explainFr": "« Padà sẹ́yìn » = fais demi-tour : padà = revenir, sẹ́yìn = derrière.",
        "place": {
          "kind": "road",
          "line": "Padà sẹ́yìn!"
        }
      },
      {
        "id": "yo-l4-q13",
        "type": "multiple-choice",
        "question": "What does \"Àpótí\" mean?",
        "questionFr": "Que veut dire « Àpótí » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Straight on",
          "Right",
          "Market",
          "Box, chest"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Tout droit",
          "Droite",
          "Marché",
          "Coffre"
        ],
        "explain": "\"Àpótí\" = Box, chest.",
        "explainFr": "« Àpótí » = Coffre."
      },
      {
        "id": "yo-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Yoruba?",
        "questionFr": "Comment dit-on « Marché » en yoruba ?",
        "correctAnswer": "Ọjà",
        "options": [
          "Àpótí",
          "Ọjà",
          "Òsì",
          "Àga"
        ],
        "explain": "\"Ọjà\" = Market.",
        "explainFr": "« Ọjà » = Marché."
      },
      {
        "id": "yo-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Túndé says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Túndé. Touche où va le ballon.",
        "correctAnswer": "Put the ball on the chair",
        "options": [
          "Put the ball on the chair",
          "Put the ball under the chair",
          "Put the ball beside the chair",
          "Put the ball in the chest"
        ],
        "correctAnswerFr": "Mets le ballon sur la chaise",
        "optionsFr": [
          "Mets le ballon sur la chaise",
          "Mets le ballon sous la chaise",
          "Mets le ballon à côté de la chaise",
          "Mets le ballon dans le coffre"
        ],
        "explain": "\"Sí orí\" = on top of: on the chair.",
        "explainFr": "« Sí orí » = sur : sur la chaise.",
        "place": {
          "kind": "ball",
          "line": "Fi bọ́ọ̀lù sí orí àga!"
        }
      },
      {
        "id": "yo-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Yoruba?",
        "questionFr": "Comment dit-on « École » en yoruba ?",
        "correctAnswer": "Ilé-ìwé",
        "options": [
          "Ilé-ìwé",
          "Ilé",
          "Àpótí",
          "Tààrà"
        ],
        "explain": "\"Ilé-ìwé\" = school: ilé = house, ìwé = book.",
        "explainFr": "« Ilé-ìwé » = école : ilé = maison, ìwé = livre."
      },
      {
        "id": "yo-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Túndé says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Túndé. Touche où va le ballon.",
        "correctAnswer": "Put the ball under the chair",
        "options": [
          "Put the ball on the chair",
          "Put the ball under the chair",
          "Put the ball beside the chair",
          "Put the ball in the chest"
        ],
        "correctAnswerFr": "Mets le ballon sous la chaise",
        "optionsFr": [
          "Mets le ballon sur la chaise",
          "Mets le ballon sous la chaise",
          "Mets le ballon à côté de la chaise",
          "Mets le ballon dans le coffre"
        ],
        "explain": "\"Sí abẹ́\" = under.",
        "explainFr": "« Sí abẹ́ » = sous.",
        "place": {
          "kind": "ball",
          "line": "Fi bọ́ọ̀lù sí abẹ́ àga!"
        }
      },
      {
        "id": "yo-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Home, house\" in Yoruba?",
        "questionFr": "Comment dit-on « Maison » en yoruba ?",
        "correctAnswer": "Ilé",
        "options": [
          "Ọ̀tún",
          "Ilé-ìwé",
          "Ilé",
          "Àga"
        ],
        "explain": "\"Ilé\" = Home, house.",
        "explainFr": "« Ilé » = Maison."
      },
      {
        "id": "yo-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Túndé says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Túndé. Touche où va le ballon.",
        "correctAnswer": "Put the ball in the chest",
        "options": [
          "Put the ball on the chair",
          "Put the ball under the chair",
          "Put the ball beside the chair",
          "Put the ball in the chest"
        ],
        "correctAnswerFr": "Mets le ballon dans le coffre",
        "optionsFr": [
          "Mets le ballon sur la chaise",
          "Mets le ballon sous la chaise",
          "Mets le ballon à côté de la chaise",
          "Mets le ballon dans le coffre"
        ],
        "explain": "\"Sínú\" = into: into the chest.",
        "explainFr": "« Sínú » = dans : dans le coffre.",
        "place": {
          "kind": "ball",
          "line": "Fi bọ́ọ̀lù sínú àpótí!"
        }
      },
      {
        "id": "yo-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Túndé says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Túndé. Touche où va le ballon.",
        "correctAnswer": "Put the ball beside the chair",
        "options": [
          "Put the ball on the chair",
          "Put the ball under the chair",
          "Put the ball beside the chair",
          "Put the ball in the chest"
        ],
        "correctAnswerFr": "Mets le ballon à côté de la chaise",
        "optionsFr": [
          "Mets le ballon sur la chaise",
          "Mets le ballon sous la chaise",
          "Mets le ballon à côté de la chaise",
          "Mets le ballon dans le coffre"
        ],
        "explain": "\"Sí ẹ̀gbẹ́\" = beside.",
        "explainFr": "« Sí ẹ̀gbẹ́ » = à côté de.",
        "place": {
          "kind": "ball",
          "line": "Fi bọ́ọ̀lù sí ẹ̀gbẹ́ àga!"
        }
      }
    ]
  },
  {
    "id": "yo-lesson-5",
    "stageId": "yoruba-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-l5-q1",
        "type": "multiple-choice",
        "question": "What does \"Dáadáa ni\" mean?",
        "questionFr": "Que veut dire « Dáadáa ni » ?",
        "correctAnswer": "I am fine",
        "options": [
          "What is your name?",
          "I am fine",
          "Hello (polite)",
          "Name"
        ],
        "correctAnswerFr": "Ça va bien",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Ça va bien",
          "Bonjour (poli)",
          "Nom"
        ],
        "explain": "\"Dáadáa\" = well, \"ni\" = it is: \"it is well\".",
        "explainFr": "« Dáadáa » = bien, « ni » = c'est : « c'est bien »."
      },
      {
        "id": "yo-l5-q2",
        "type": "multiple-choice",
        "question": "What does \"Orúkọ\" mean?",
        "questionFr": "Que veut dire « Orúkọ » ?",
        "correctAnswer": "Name",
        "options": [
          "Name",
          "I am fine",
          "Goodbye",
          "Welcome"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Nom",
          "Ça va bien",
          "Au revoir",
          "Bienvenue"
        ],
        "explain": "\"Orúkọ\" = Name.",
        "explainFr": "« Orúkọ » = Nom."
      },
      {
        "id": "yo-l5-q3",
        "type": "multiple-choice",
        "question": "What does \"Jọ̀ọ́\" mean?",
        "questionFr": "Que veut dire « Jọ̀ọ́ » ?",
        "correctAnswer": "Please",
        "options": [
          "Please",
          "Put out (switch off)",
          "Lantern",
          "Door"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "S'il te plaît",
          "Éteindre",
          "Lanterne",
          "Porte"
        ],
        "explain": "\"Jọ̀ọ́\" = please (to a friend; \"Ẹ jọ̀ọ́\" to an elder).",
        "explainFr": "« Jọ̀ọ́ » = s'il te plaît (à un ami ; « Ẹ jọ̀ọ́ » à un ancien)."
      },
      {
        "id": "yo-l5-q4",
        "type": "multiple-choice",
        "question": "Show Túndé the way. Tap the road.",
        "questionFr": "Montre le chemin à Túndé. Touche la route.",
        "correctAnswer": "Go left",
        "options": [
          "Go right",
          "Go left",
          "Go straight on",
          "Turn back"
        ],
        "correctAnswerFr": "Va à gauche",
        "optionsFr": [
          "Va à droite",
          "Va à gauche",
          "Va tout droit",
          "Fais demi-tour"
        ],
        "explain": "\"Yà sí òsì\" = turn left: home.",
        "explainFr": "« Yà sí òsì » = tourne à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Yà sí òsì!"
        }
      },
      {
        "id": "yo-l5-q5",
        "type": "multiple-choice",
        "question": "What does \"Báwo ni?\" mean?",
        "questionFr": "Que veut dire « Báwo ni? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "Name",
          "Hello (polite)",
          "How are you?",
          "Welcome"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Nom",
          "Bonjour (poli)",
          "Comment ça va ?",
          "Bienvenue"
        ],
        "explain": "\"Báwo ni?\" = how is it? The everyday way to ask how someone is.",
        "explainFr": "« Báwo ni ? » = comment est-ce ? La façon courante de demander comment ça va."
      },
      {
        "id": "yo-l5-q6",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Close the door",
        "options": [
          "Close the door",
          "Put out the lantern"
        ],
        "correctAnswerFr": "Fermer la porte",
        "optionsFr": [
          "Fermer la porte",
          "Éteindre la lanterne"
        ],
        "explain": "\"Tì ilẹ̀kùn\" = close the door: tì = close, ilẹ̀kùn = door.",
        "explainFr": "« Tì ilẹ̀kùn » = ferme la porte : tì = fermer, ilẹ̀kùn = porte.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Jọ̀ọ́, tì ilẹ̀kùn."
        }
      },
      {
        "id": "yo-l5-q7",
        "type": "multiple-choice",
        "question": "What does \"Tààrà\" mean?",
        "questionFr": "Que veut dire « Tààrà » ?",
        "correctAnswer": "Straight on",
        "options": [
          "Right",
          "Straight on",
          "Left",
          "Home, house"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Droite",
          "Tout droit",
          "Gauche",
          "Maison"
        ],
        "explain": "\"Tààrà\" = Straight on.",
        "explainFr": "« Tààrà » = Tout droit."
      },
      {
        "id": "yo-l5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Yoruba?",
        "questionFr": "Comment dit-on « Je comprends » en yoruba ?",
        "correctAnswer": "Mo gbọ́",
        "options": [
          "Ọkọ̀",
          "Ọkọ",
          "Ẹ jọ̀ọ́, ẹ tún un sọ",
          "Mo gbọ́"
        ],
        "explain": "\"Mo\" = I, \"gbọ́\" = hear / understand.",
        "explainFr": "« Mo » = je, « gbọ́ » = entendre / comprendre."
      },
      {
        "id": "yo-l5-q9",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú àbọ̀\" mean?",
        "questionFr": "Que veut dire « Ẹ kú àbọ̀ » ?",
        "correctAnswer": "Welcome",
        "options": [
          "What is your name?",
          "Welcome",
          "I am fine",
          "How are you?"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Bienvenue",
          "Ça va bien",
          "Comment ça va ?"
        ],
        "explain": "\"Ẹ kú àbọ̀\" = welcome, said to someone who has just arrived.",
        "explainFr": "« Ẹ kú àbọ̀ » = bienvenue, à quelqu'un qui vient d'arriver."
      },
      {
        "id": "yo-l5-q10",
        "type": "multiple-choice",
        "question": "How is the letter \"ọ\" said?",
        "questionFr": "Comment se dit la lettre « ọ » ?",
        "correctAnswer": "Like \"o\" in \"pot\"",
        "options": [
          "Like \"o\" in \"pot\"",
          "Like \"oo\" in \"food\"",
          "Like \"o\" in \"go\"",
          "Like \"a\" in \"cat\""
        ],
        "correctAnswerFr": "Comme « o » dans « porte »",
        "optionsFr": [
          "Comme « o » dans « porte »",
          "Comme « ou » dans « fou »",
          "Comme « o » dans « beau »",
          "Comme « a » dans « chat »"
        ]
      },
      {
        "id": "yo-l5-q11",
        "type": "multiple-choice",
        "question": "What does \"Ọjà\" mean?",
        "questionFr": "Que veut dire « Ọjà » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Chair",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Chaise",
          "École",
          "Droite"
        ],
        "explain": "\"Ọjà\" = Market.",
        "explainFr": "« Ọjà » = Marché."
      },
      {
        "id": "yo-l5-q12",
        "type": "multiple-choice",
        "question": "What does \"Tì\" mean?",
        "questionFr": "Que veut dire « Tì » ?",
        "correctAnswer": "Close",
        "options": [
          "Room",
          "Please",
          "Close",
          "Open"
        ],
        "correctAnswerFr": "Fermer",
        "optionsFr": [
          "Chambre",
          "S'il te plaît",
          "Fermer",
          "Ouvrir"
        ],
        "explain": "\"Tì\" = Close.",
        "explainFr": "« Tì » = Fermer."
      },
      {
        "id": "yo-l5-q13",
        "type": "multiple-choice",
        "question": "What does \"Ilẹ̀kùn\" mean?",
        "questionFr": "Que veut dire « Ilẹ̀kùn » ?",
        "correctAnswer": "Door",
        "options": [
          "Close",
          "Door",
          "Open",
          "Room"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Fermer",
          "Porte",
          "Ouvrir",
          "Chambre"
        ],
        "explain": "\"Ilẹ̀kùn\" = Door.",
        "explainFr": "« Ilẹ̀kùn » = Porte."
      },
      {
        "id": "yo-l5-q14",
        "type": "multiple-choice",
        "question": "What does \"Ọ̀tún\" mean?",
        "questionFr": "Que veut dire « Ọ̀tún » ?",
        "correctAnswer": "Right",
        "options": [
          "Right",
          "School",
          "Chair",
          "Home, house"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Droite",
          "École",
          "Chaise",
          "Maison"
        ],
        "explain": "\"Ọ̀tún\" = Right.",
        "explainFr": "« Ọ̀tún » = Droite."
      },
      {
        "id": "yo-l5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hear, understand\" in Yoruba?",
        "questionFr": "Comment dit-on « Entendre, comprendre » en yoruba ?",
        "correctAnswer": "Gbọ́",
        "options": [
          "Ẹ jọ̀ọ́, ẹ tún un sọ",
          "Ọkọ",
          "Mo gbọ́",
          "Gbọ́"
        ],
        "explain": "\"Gbọ́\" = Hear, understand.",
        "explainFr": "« Gbọ́ » = Entendre, comprendre."
      },
      {
        "id": "yo-l5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Close\" in Yoruba?",
        "questionFr": "Comment dit-on « Fermer » en yoruba ?",
        "correctAnswer": "Tì",
        "options": [
          "Tan",
          "Pa",
          "Tì",
          "Ilẹ̀kùn"
        ],
        "explain": "\"Tì\" = Close.",
        "explainFr": "« Tì » = Fermer."
      },
      {
        "id": "yo-l5-q17",
        "type": "multiple-choice",
        "question": "What does \"Kí ni orúkọ rẹ?\" mean?",
        "questionFr": "Que veut dire « Kí ni orúkọ rẹ? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "How are you?",
          "What is your name?",
          "Goodbye"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Comment ça va ?",
          "Comment tu t'appelles ?",
          "Au revoir"
        ],
        "explain": "\"Kí ni\" = what is, \"orúkọ\" = name, \"rẹ\" = your.",
        "explainFr": "« Kí ni » = qu'est-ce que, « orúkọ » = nom, « rẹ » = ton."
      },
      {
        "id": "yo-l5-q18",
        "type": "multiple-choice",
        "question": "What does \"Mo gbọ́\" mean?",
        "questionFr": "Que veut dire « Mo gbọ́ » ?",
        "correctAnswer": "I understand",
        "options": [
          "Please say it again",
          "I understand",
          "Vehicle",
          "I do not understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Répétez, s'il vous plaît",
          "Je comprends",
          "Véhicule",
          "Je ne comprends pas"
        ],
        "explain": "\"Mo\" = I, \"gbọ́\" = hear / understand.",
        "explainFr": "« Mo » = je, « gbọ́ » = entendre / comprendre."
      },
      {
        "id": "yo-l5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Home, house\" in Yoruba?",
        "questionFr": "Comment dit-on « Maison » en yoruba ?",
        "correctAnswer": "Ilé",
        "options": [
          "Ọ̀tún",
          "Ilé-ìwé",
          "Ilé",
          "Àga"
        ],
        "explain": "\"Ilé\" = Home, house.",
        "explainFr": "« Ilé » = Maison."
      },
      {
        "id": "yo-l5-q20",
        "type": "multiple-choice",
        "question": "What does \"Ọkọ̀\" mean?",
        "questionFr": "Que veut dire « Ọkọ̀ » ?",
        "correctAnswer": "Vehicle",
        "options": [
          "I do not understand",
          "Hear, understand",
          "I understand",
          "Vehicle"
        ],
        "correctAnswerFr": "Véhicule",
        "optionsFr": [
          "Je ne comprends pas",
          "Entendre, comprendre",
          "Je comprends",
          "Véhicule"
        ],
        "explain": "\"Ọkọ̀\" (the last tone goes down) = vehicle: a car, a boat.",
        "explainFr": "« Ọkọ̀ » (le dernier ton descend) = véhicule."
      }
    ]
  },
  {
    "id": "yo-lesson-6",
    "stageId": "yoruba-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ẹ káàárọ̀! A day in the town",
    "titleFr": "Ẹ káàárọ̀ ! Une journée en ville",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Túndé greets you. What does he say?",
        "questionFr": "7 h du matin. Túndé te salue. Que dit-il ?",
        "correctAnswer": "Good morning",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Good night"
        ],
        "correctAnswerFr": "Bonjour (matin)",
        "optionsFr": [
          "Bonjour (matin)",
          "Bon après-midi",
          "Bonsoir",
          "Bonne nuit"
        ],
        "explain": "\"Ẹ káàárọ̀\" = good morning.",
        "explainFr": "« Ẹ káàárọ̀ » = bonjour (le matin).",
        "talk": {
          "who": "ugo",
          "line": "Ẹ káàárọ̀!",
          "wave": true,
          "reply": "Ẹ káàárọ̀!"
        }
      },
      {
        "id": "yo-l6-q2",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú àbọ̀\" mean?",
        "questionFr": "Que veut dire « Ẹ kú àbọ̀ » ?",
        "correctAnswer": "Welcome",
        "options": [
          "What is your name?",
          "Welcome",
          "I am fine",
          "How are you?"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Bienvenue",
          "Ça va bien",
          "Comment ça va ?"
        ],
        "explain": "\"Ẹ kú àbọ̀\" = welcome, said to someone who has just arrived.",
        "explainFr": "« Ẹ kú àbọ̀ » = bienvenue, à quelqu'un qui vient d'arriver."
      },
      {
        "id": "yo-l6-q3",
        "type": "type-answer",
        "question": "Greet Túndé back: it is still morning.",
        "questionFr": "Réponds à Túndé : c'est encore le matin.",
        "correctAnswer": "Ẹ káàárọ̀"
      },
      {
        "id": "yo-l6-q4",
        "type": "multiple-choice",
        "question": "In \"Orúkọ mi ni Bísí\", what does \"mi\" mean?",
        "questionFr": "Dans « Orúkọ mi ni Bísí », que veut dire « mi » ?",
        "correctAnswer": "my",
        "options": [
          "my",
          "your",
          "her",
          "our"
        ],
        "correctAnswerFr": "mon",
        "optionsFr": [
          "mon",
          "ton",
          "son",
          "notre"
        ]
      },
      {
        "id": "yo-l6-q5",
        "type": "multiple-choice",
        "question": "1 pm. Bísí is back from the stream. What does she say?",
        "questionFr": "13 h. Bísí revient du ruisseau. Que dit-elle ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Good night"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Bonjour (matin)",
          "Bon après-midi",
          "Bonsoir",
          "Bonne nuit"
        ],
        "explain": "\"Ẹ káàsán\" = good afternoon (ọ̀sán = afternoon).",
        "explainFr": "« Ẹ káàsán » = bon après-midi (ọ̀sán = après-midi).",
        "talk": {
          "who": "ada",
          "line": "Ẹ káàsán!",
          "wave": true,
          "reply": "Ẹ káàsán!"
        }
      },
      {
        "id": "yo-l6-q6",
        "type": "multiple-choice",
        "question": "What does \"Ó dàbọ̀\" mean?",
        "questionFr": "Que veut dire « Ó dàbọ̀ » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "Goodbye",
          "Hello (polite)",
          "I am fine",
          "Name"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Au revoir",
          "Bonjour (poli)",
          "Ça va bien",
          "Nom"
        ],
        "explain": "\"Ó dàbọ̀\" = Goodbye.",
        "explainFr": "« Ó dàbọ̀ » = Au revoir."
      },
      {
        "id": "yo-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Túndé at the well. What do you say?",
        "questionFr": "Tu bouscules Túndé au puits. Que dis-tu ?",
        "correctAnswer": "Má bínú",
        "options": [
          "Má bínú",
          "O ṣé",
          "Ẹ kú àbọ̀",
          "Ó dàbọ̀"
        ],
        "explain": "\"Má bínú\" = sorry: \"don't be angry\". O ṣé = thank you, Ẹ kú àbọ̀ = welcome, Ó dàbọ̀ = goodbye.",
        "explainFr": "« Má bínú » = pardon : « ne te fâche pas ». O ṣé = merci, Ẹ kú àbọ̀ = bienvenue, Ó dàbọ̀ = au revoir."
      },
      {
        "id": "yo-l6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Yoruba?",
        "questionFr": "Comment dit-on « Comment ça va ? » en yoruba ?",
        "correctAnswer": "Báwo ni?",
        "options": [
          "Orúkọ",
          "Báwo ni?",
          "Dáadáa ni",
          "Ó dàbọ̀"
        ],
        "explain": "\"Báwo ni?\" = how is it? The everyday way to ask how someone is.",
        "explainFr": "« Báwo ni ? » = comment est-ce ? La façon courante de demander comment ça va."
      },
      {
        "id": "yo-l6-q9",
        "type": "multiple-choice",
        "question": "Bísí is thirsty. What does she ask?",
        "questionFr": "Bísí a soif. Que demande-t-elle ?",
        "correctAnswer": "Please give me water",
        "options": [
          "Please give me water",
          "Where is the water?",
          "Thank you for the water",
          "I am going home"
        ],
        "correctAnswerFr": "S'il te plaît, donne-moi de l'eau",
        "optionsFr": [
          "S'il te plaît, donne-moi de l'eau",
          "Où est l'eau ?",
          "Merci pour l'eau",
          "Je rentre à la maison"
        ],
        "explain": "\"Jọ̀ọ́, fún mi ní omi\": jọ̀ọ́ = please, fún mi = give me, omi = water.",
        "explainFr": "« Jọ̀ọ́, fún mi ní omi » : jọ̀ọ́ = s'il te plaît, fún mi = donne-moi, omi = eau.",
        "talk": {
          "who": "ada",
          "line": "Jọ̀ọ́, fún mi ní omi.",
          "reply": "O ṣé!"
        }
      },
      {
        "id": "yo-l6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Yoruba?",
        "questionFr": "Comment dit-on « Marché » en yoruba ?",
        "correctAnswer": "Ọjà",
        "options": [
          "Àpótí",
          "Ọjà",
          "Òsì",
          "Àga"
        ],
        "explain": "\"Ọjà\" = Market.",
        "explainFr": "« Ọjà » = Marché."
      },
      {
        "id": "yo-l6-q11",
        "type": "type-answer",
        "question": "Bísí shares her mangoes with you. She is your friend: type thank you.",
        "questionFr": "Bísí partage ses mangues avec toi. C'est ton amie : écris merci.",
        "correctAnswer": "O ṣé",
        "acceptedAnswers": [
          "O ṣeun"
        ],
        "explain": "\"O ṣé\" = thank you, to a friend.",
        "explainFr": "« O ṣé » = merci, à un ami."
      },
      {
        "id": "yo-l6-q12",
        "type": "multiple-choice",
        "question": "What does \"Àpótí\" mean?",
        "questionFr": "Que veut dire « Àpótí » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Straight on",
          "Right",
          "Market",
          "Box, chest"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Tout droit",
          "Droite",
          "Marché",
          "Coffre"
        ],
        "explain": "\"Àpótí\" = Box, chest.",
        "explainFr": "« Àpótí » = Coffre."
      },
      {
        "id": "yo-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Olóyè Àjàyí, the chief, greets you. What does he say?",
        "questionFr": "18 h. Olóyè Àjàyí, le chef, te salue. Que dit-il ?",
        "correctAnswer": "Good evening, my child",
        "options": [
          "Good evening, my child",
          "Good morning, my friend",
          "Good night, my father",
          "Welcome to my house"
        ],
        "correctAnswerFr": "Bonsoir, mon enfant",
        "optionsFr": [
          "Bonsoir, mon enfant",
          "Bonjour, mon ami",
          "Bonne nuit, mon père",
          "Bienvenue chez moi"
        ],
        "explain": "\"Ẹ kúùrọ̀lẹ́\" = good evening, \"ọmọ mi\" = my child. Elders call young people \"ọmọ mi\".",
        "explainFr": "« Ẹ kúùrọ̀lẹ́ » = bonsoir, « ọmọ mi » = mon enfant. Les anciens appellent les jeunes « ọmọ mi ».",
        "talk": {
          "who": "elder",
          "line": "Ẹ kúùrọ̀lẹ́, ọmọ mi.",
          "wave": true,
          "reply": "Ẹ kúùrọ̀lẹ́, ọmọ mi."
        }
      },
      {
        "id": "yo-l6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Yoruba?",
        "questionFr": "Comment dit-on « Porte » en yoruba ?",
        "correctAnswer": "Ilẹ̀kùn",
        "options": [
          "Ilẹ̀kùn",
          "Pa",
          "Yàrá",
          "Jọ̀ọ́"
        ],
        "explain": "\"Ilẹ̀kùn\" = Door.",
        "explainFr": "« Ilẹ̀kùn » = Porte."
      },
      {
        "id": "yo-l6-q15",
        "type": "multiple-choice",
        "question": "Greet the chief back: it is evening.",
        "questionFr": "Réponds au chef : c'est le soir.",
        "correctAnswer": "Ẹ kúùrọ̀lẹ́",
        "options": [
          "Ẹ káàárọ̀",
          "Ẹ káàsán",
          "Ẹ kúùrọ̀lẹ́",
          "Ó dàárọ̀"
        ],
        "explain": "Ẹ káàárọ̀ = morning, Ẹ káàsán = afternoon, Ẹ kúùrọ̀lẹ́ = evening, Ó dàárọ̀ = good night.",
        "explainFr": "Ẹ káàárọ̀ = matin, Ẹ káàsán = après-midi, Ẹ kúùrọ̀lẹ́ = soir, Ó dàárọ̀ = bonne nuit."
      },
      {
        "id": "yo-l6-q16",
        "type": "multiple-choice",
        "question": "What does \"Tan\" mean?",
        "questionFr": "Que veut dire « Tan » ?",
        "correctAnswer": "Light (switch on)",
        "options": [
          "Light (switch on)",
          "Open",
          "Lantern",
          "Close"
        ],
        "correctAnswerFr": "Allumer",
        "optionsFr": [
          "Allumer",
          "Ouvrir",
          "Lanterne",
          "Fermer"
        ],
        "explain": "\"Tan\" = Light (switch on).",
        "explainFr": "« Tan » = Allumer."
      },
      {
        "id": "yo-l6-q17",
        "type": "multiple-choice",
        "question": "What does \"Dáadáa ni\" mean?",
        "questionFr": "Que veut dire « Dáadáa ni » ?",
        "correctAnswer": "I am fine",
        "options": [
          "What is your name?",
          "I am fine",
          "Hello (polite)",
          "Name"
        ],
        "correctAnswerFr": "Ça va bien",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Ça va bien",
          "Bonjour (poli)",
          "Nom"
        ],
        "explain": "\"Dáadáa\" = well, \"ni\" = it is: \"it is well\".",
        "explainFr": "« Dáadáa » = bien, « ni » = c'est : « c'est bien »."
      },
      {
        "id": "yo-l6-q18",
        "type": "multiple-choice",
        "question": "9 pm. Túndé goes home to sleep. What does he say?",
        "questionFr": "21 h. Túndé rentre dormir. Que dit-il ?",
        "correctAnswer": "Good night",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Good night"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonjour (matin)",
          "Bon après-midi",
          "Bonsoir",
          "Bonne nuit"
        ],
        "explain": "\"Ó dàárọ̀\" = good night: \"until the morning\".",
        "explainFr": "« Ó dàárọ̀ » = bonne nuit : « jusqu'au matin ».",
        "talk": {
          "who": "ugo",
          "line": "Ó dàárọ̀!",
          "wave": true,
          "reply": "Ó dàárọ̀!"
        }
      },
      {
        "id": "yo-l6-q19",
        "type": "multiple-choice",
        "question": "What does \"Òsì\" mean?",
        "questionFr": "Que veut dire « Òsì » ?",
        "correctAnswer": "Left",
        "options": [
          "Box, chest",
          "Straight on",
          "Left",
          "School"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Coffre",
          "Tout droit",
          "Gauche",
          "École"
        ],
        "explain": "\"Òsì\" = Left.",
        "explainFr": "« Òsì » = Gauche."
      },
      {
        "id": "yo-l6-q20",
        "type": "multiple-choice",
        "question": "Bísí says \"Ó dàbọ̀! Ó di ọ̀la.\" What is \"Ó di ọ̀la\"?",
        "questionFr": "Bísí dit « Ó dàbọ̀ ! Ó di ọ̀la. » Que veut dire « Ó di ọ̀la » ?",
        "correctAnswer": "See you tomorrow",
        "options": [
          "See you tomorrow",
          "Good morning",
          "Come here",
          "Sit down"
        ],
        "correctAnswerFr": "À demain",
        "optionsFr": [
          "À demain",
          "Bonjour (matin)",
          "Viens ici",
          "Assieds-toi"
        ],
        "explain": "\"Ọ̀la\" = tomorrow.",
        "explainFr": "« Ọ̀la » = demain.",
        "talk": {
          "who": "ada",
          "line": "Ó dàbọ̀! Ó di ọ̀la.",
          "wave": true,
          "reply": "Ó di ọ̀la!"
        }
      }
    ]
  },
  {
    "id": "yo-lesson-7",
    "stageId": "yoruba-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Ìdánwò Olóyè: the chief's test",
    "titleFr": "Ìdánwò Olóyè : l'épreuve du chef",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-l7-q1",
        "type": "type-answer",
        "question": "The chief tests you. Tell him YOUR name: \"Orúkọ mi ni …\"",
        "questionFr": "Le chef te met à l'épreuve. Dis-lui TON prénom : « Orúkọ mi ni … »",
        "correctAnswer": "Orúkọ mi ni …",
        "explain": "Orúkọ mi ni … = My name is …",
        "explainFr": "Orúkọ mi ni … = Je m'appelle …",
        "acceptPrefix": "Orúkọ mi ni",
        "talk": {
          "who": "elder",
          "line": "Ẹ kú àbọ̀, ọmọ mi! Kí ni orúkọ rẹ?",
          "wave": true,
          "reply": "Ó dáa, {name}!"
        }
      },
      {
        "id": "yo-l7-m1",
        "type": "type-answer",
        "question": "Answer Bísí: tell her you are fine.",
        "questionFr": "Réponds à Bísí : dis-lui que ça va bien.",
        "correctAnswer": "Dáadáa ni",
        "explain": "\"Dáadáa ni\" = I am fine (it is well).",
        "explainFr": "« Dáadáa ni » = ça va bien."
      },
      {
        "id": "yo-l7-m2",
        "type": "multiple-choice",
        "question": "What does \"Gbọ́\" mean?",
        "questionFr": "Que veut dire « Gbọ́ » ?",
        "correctAnswer": "Hear, understand",
        "options": [
          "Please say it again",
          "I understand",
          "Husband",
          "Hear, understand"
        ],
        "correctAnswerFr": "Entendre, comprendre",
        "optionsFr": [
          "Répétez, s'il vous plaît",
          "Je comprends",
          "Mari",
          "Entendre, comprendre"
        ],
        "explain": "\"Gbọ́\" = Hear, understand.",
        "explainFr": "« Gbọ́ » = Entendre, comprendre."
      },
      {
        "id": "yo-l7-m3",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú àbọ̀\" mean?",
        "questionFr": "Que veut dire « Ẹ kú àbọ̀ » ?",
        "correctAnswer": "Welcome",
        "options": [
          "What is your name?",
          "Welcome",
          "I am fine",
          "How are you?"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Bienvenue",
          "Ça va bien",
          "Comment ça va ?"
        ],
        "explain": "\"Ẹ kú àbọ̀\" = welcome, said to someone who has just arrived.",
        "explainFr": "« Ẹ kú àbọ̀ » = bienvenue, à quelqu'un qui vient d'arriver."
      },
      {
        "id": "yo-l7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Yoruba?",
        "questionFr": "Comment dit-on « Porte » en yoruba ?",
        "correctAnswer": "Ilẹ̀kùn",
        "options": [
          "Ilẹ̀kùn",
          "Pa",
          "Yàrá",
          "Jọ̀ọ́"
        ],
        "explain": "\"Ilẹ̀kùn\" = Door.",
        "explainFr": "« Ilẹ̀kùn » = Porte."
      },
      {
        "id": "yo-l7-m5",
        "type": "multiple-choice",
        "question": "What does \"Pa\" mean?",
        "questionFr": "Que veut dire « Pa » ?",
        "correctAnswer": "Put out (switch off)",
        "options": [
          "Please",
          "Put out (switch off)",
          "Close",
          "Lantern"
        ],
        "correctAnswerFr": "Éteindre",
        "optionsFr": [
          "S'il te plaît",
          "Éteindre",
          "Fermer",
          "Lanterne"
        ],
        "explain": "\"Pa\" = Put out (switch off).",
        "explainFr": "« Pa » = Éteindre."
      },
      {
        "id": "yo-l7-m6",
        "type": "multiple-choice",
        "question": "Yoruba \"p\" (as in \"pupa\", red) is said...",
        "questionFr": "Le « p » yoruba (comme dans « pupa », rouge) se dit...",
        "correctAnswer": "like k and p at the same time",
        "options": [
          "like k and p at the same time",
          "like p in \"pen\"",
          "like b in \"bed\"",
          "like f in \"fan\""
        ],
        "correctAnswerFr": "comme k et p en même temps",
        "optionsFr": [
          "comme k et p en même temps",
          "comme p dans « papa »",
          "comme b dans « bébé »",
          "comme f dans « fête »"
        ],
        "explain": "Yoruba has no plain \"p\": the letter p is \"kp\", like \"gb\" but without the voice.",
        "explainFr": "Le yoruba n'a pas de « p » simple : la lettre p se dit « kp », comme « gb » sans la voix."
      },
      {
        "id": "yo-l7-m7",
        "type": "multiple-choice",
        "question": "What does \"Ilé\" mean?",
        "questionFr": "Que veut dire « Ilé » ?",
        "correctAnswer": "Home, house",
        "options": [
          "Market",
          "Home, house",
          "Straight on",
          "Chair"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Marché",
          "Maison",
          "Tout droit",
          "Chaise"
        ],
        "explain": "\"Ilé\" = Home, house.",
        "explainFr": "« Ilé » = Maison."
      },
      {
        "id": "yo-l7-m8",
        "type": "multiple-choice",
        "question": "What does \"Tààrà\" mean?",
        "questionFr": "Que veut dire « Tààrà » ?",
        "correctAnswer": "Straight on",
        "options": [
          "Right",
          "Straight on",
          "Left",
          "Home, house"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Droite",
          "Tout droit",
          "Gauche",
          "Maison"
        ],
        "explain": "\"Tààrà\" = Straight on.",
        "explainFr": "« Tààrà » = Tout droit."
      },
      {
        "id": "yo-l7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Close\" in Yoruba?",
        "questionFr": "Comment dit-on « Fermer » en yoruba ?",
        "correctAnswer": "Tì",
        "options": [
          "Tan",
          "Pa",
          "Tì",
          "Ilẹ̀kùn"
        ],
        "explain": "\"Tì\" = Close.",
        "explainFr": "« Tì » = Fermer."
      },
      {
        "id": "yo-l7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Yoruba?",
        "questionFr": "Comment dit-on « École » en yoruba ?",
        "correctAnswer": "Ilé-ìwé",
        "options": [
          "Ilé-ìwé",
          "Ilé",
          "Àpótí",
          "Tààrà"
        ],
        "explain": "\"Ilé-ìwé\" = school: ilé = house, ìwé = book.",
        "explainFr": "« Ilé-ìwé » = école : ilé = maison, ìwé = livre."
      },
      {
        "id": "yo-l7-m11",
        "type": "multiple-choice",
        "question": "What does \"Báwo ni?\" mean?",
        "questionFr": "Que veut dire « Báwo ni? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "Name",
          "Hello (polite)",
          "How are you?",
          "Welcome"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Nom",
          "Bonjour (poli)",
          "Comment ça va ?",
          "Bienvenue"
        ],
        "explain": "\"Báwo ni?\" = how is it? The everyday way to ask how someone is.",
        "explainFr": "« Báwo ni ? » = comment est-ce ? La façon courante de demander comment ça va."
      },
      {
        "id": "yo-l7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"gb\" in \"gbọ́\"?",
        "questionFr": "Comment dit-on « gb » dans « gbọ́ » ?",
        "correctAnswer": "g and b at the same time",
        "options": [
          "g and b at the same time",
          "g, then b",
          "only g",
          "only b"
        ],
        "correctAnswerFr": "g et b en même temps",
        "optionsFr": [
          "g et b en même temps",
          "g, puis b",
          "seulement g",
          "seulement b"
        ]
      },
      {
        "id": "yo-l7-m13",
        "type": "multiple-choice",
        "question": "What does \"Kí ni orúkọ rẹ?\" mean?",
        "questionFr": "Que veut dire « Kí ni orúkọ rẹ? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "How are you?",
          "What is your name?",
          "Goodbye"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Comment ça va ?",
          "Comment tu t'appelles ?",
          "Au revoir"
        ],
        "explain": "\"Kí ni\" = what is, \"orúkọ\" = name, \"rẹ\" = your.",
        "explainFr": "« Kí ni » = qu'est-ce que, « orúkọ » = nom, « rẹ » = ton."
      },
      {
        "id": "yo-l7-m14",
        "type": "multiple-choice",
        "question": "What does \"Àpótí\" mean?",
        "questionFr": "Que veut dire « Àpótí » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Straight on",
          "Right",
          "Market",
          "Box, chest"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Tout droit",
          "Droite",
          "Marché",
          "Coffre"
        ],
        "explain": "\"Àpótí\" = Box, chest.",
        "explainFr": "« Àpótí » = Coffre."
      },
      {
        "id": "yo-l7-m15",
        "type": "multiple-choice",
        "question": "What does \"Dáadáa ni\" mean?",
        "questionFr": "Que veut dire « Dáadáa ni » ?",
        "correctAnswer": "I am fine",
        "options": [
          "What is your name?",
          "I am fine",
          "Hello (polite)",
          "Name"
        ],
        "correctAnswerFr": "Ça va bien",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Ça va bien",
          "Bonjour (poli)",
          "Nom"
        ],
        "explain": "\"Dáadáa\" = well, \"ni\" = it is: \"it is well\".",
        "explainFr": "« Dáadáa » = bien, « ni » = c'est : « c'est bien »."
      },
      {
        "id": "yo-l7-m16",
        "type": "multiple-choice",
        "question": "What does \"Fìtílà\" mean?",
        "questionFr": "Que veut dire « Fìtílà » ?",
        "correctAnswer": "Lantern",
        "options": [
          "Open",
          "Lantern",
          "Door",
          "Close"
        ],
        "correctAnswerFr": "Lanterne",
        "optionsFr": [
          "Ouvrir",
          "Lanterne",
          "Porte",
          "Fermer"
        ],
        "explain": "\"Fìtílà\" = Lantern.",
        "explainFr": "« Fìtílà » = Lanterne."
      },
      {
        "id": "yo-l7-m17",
        "type": "multiple-choice",
        "question": "What does \"Jọ̀ọ́\" mean?",
        "questionFr": "Que veut dire « Jọ̀ọ́ » ?",
        "correctAnswer": "Please",
        "options": [
          "Please",
          "Put out (switch off)",
          "Lantern",
          "Door"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "S'il te plaît",
          "Éteindre",
          "Lanterne",
          "Porte"
        ],
        "explain": "\"Jọ̀ọ́\" = please (to a friend; \"Ẹ jọ̀ọ́\" to an elder).",
        "explainFr": "« Jọ̀ọ́ » = s'il te plaît (à un ami ; « Ẹ jọ̀ọ́ » à un ancien)."
      },
      {
        "id": "yo-l7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Yoruba?",
        "questionFr": "Comment dit-on « Je comprends » en yoruba ?",
        "correctAnswer": "Mo gbọ́",
        "options": [
          "Ọkọ̀",
          "Ọkọ",
          "Ẹ jọ̀ọ́, ẹ tún un sọ",
          "Mo gbọ́"
        ],
        "explain": "\"Mo\" = I, \"gbọ́\" = hear / understand.",
        "explainFr": "« Mo » = je, « gbọ́ » = entendre / comprendre."
      },
      {
        "id": "yo-l7-q20",
        "type": "multiple-choice",
        "question": "The chief is happy with you. What does \"O ṣe dáadáa\" mean?",
        "questionFr": "Le chef est content. Que veut dire « O ṣe dáadáa » ?",
        "correctAnswer": "You did well",
        "options": [
          "You did well",
          "Go home",
          "Sit down",
          "Come back tomorrow"
        ],
        "correctAnswerFr": "Tu as bien fait",
        "optionsFr": [
          "Tu as bien fait",
          "Rentre chez toi",
          "Assieds-toi",
          "Reviens demain"
        ],
        "explain": "\"O ṣe dáadáa\" = you did well. You are now Ọmọ Ìlú, a child of the town!",
        "explainFr": "« O ṣe dáadáa » = tu as bien fait. Te voilà Ọmọ Ìlú, enfant de la ville !",
        "talk": {
          "who": "elder",
          "line": "O ṣe dáadáa! Ọmọ Ìlú ni ọ́!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "yo-s1b-1",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Àárọ̀: the morning",
    "titleFr": "Àárọ̀ : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn in the town. Túndé comes out of his house. What does he say?",
        "questionFr": "L'aube en ville. Túndé sort de chez lui. Que dit-il ?",
        "correctAnswer": "Good morning! Did you wake up well?",
        "options": [
          "Good morning! Did you wake up well?",
          "Good night! Sleep well.",
          "Good afternoon! Are you hungry?",
          "Welcome! Sit down."
        ],
        "correctAnswerFr": "Bonjour ! Tu t'es bien réveillé ?",
        "optionsFr": [
          "Bonjour ! Tu t'es bien réveillé ?",
          "Bonne nuit ! Dors bien.",
          "Bon après-midi ! Tu as faim ?",
          "Bienvenue ! Assieds-toi."
        ],
        "talk": {
          "who": "ugo",
          "line": "Káàárọ̀! Ṣé o jí dáadáa?",
          "wave": true,
          "reply": "Mo jí dáadáa!"
        }
      },
      {
        "id": "yo-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Àárọ̀\" mean?",
        "questionFr": "Que veut dire « Àárọ̀ » ?",
        "correctAnswer": "Morning",
        "options": [
          "Good morning (to a friend)",
          "I woke up well",
          "Morning",
          "No"
        ],
        "correctAnswerFr": "Matin",
        "optionsFr": [
          "Bonjour (à un ami)",
          "Je me suis bien réveillé",
          "Matin",
          "Non"
        ],
        "explain": "\"Àárọ̀\" = Morning.",
        "explainFr": "« Àárọ̀ » = Matin."
      },
      {
        "id": "yo-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ẹ káàárọ̀\" mean?",
        "questionFr": "Que veut dire « Ẹ káàárọ̀ » ?",
        "correctAnswer": "Good morning (polite)",
        "options": [
          "Did you wake up well?",
          "Morning",
          "I woke up well",
          "Good morning (polite)"
        ],
        "correctAnswerFr": "Bonjour (poli)",
        "optionsFr": [
          "Tu t'es bien réveillé ?",
          "Matin",
          "Je me suis bien réveillé",
          "Bonjour (poli)"
        ],
        "explain": "\"Ẹ káàárọ̀\" = good morning, to an elder or a stranger.",
        "explainFr": "« Ẹ káàárọ̀ » = bonjour, à un ancien ou un inconnu."
      },
      {
        "id": "yo-s1b1-q4",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Put out the lantern",
        "options": [
          "Open the door",
          "Put out the lantern"
        ],
        "correctAnswerFr": "Éteindre la lanterne",
        "optionsFr": [
          "Ouvrir la porte",
          "Éteindre la lanterne"
        ],
        "explain": "\"Ilẹ̀ ti mọ́\" = day has broken. Pa fìtílà = put out the lantern.",
        "explainFr": "« Ilẹ̀ ti mọ́ » = le jour s'est levé. Pa fìtílà = éteins la lanterne.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Ilẹ̀ ti mọ́. Pa fìtílà."
        }
      },
      {
        "id": "yo-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Káàárọ̀\" mean?",
        "questionFr": "Que veut dire « Káàárọ̀ » ?",
        "correctAnswer": "Good morning (to a friend)",
        "options": [
          "Good morning (polite)",
          "Did you wake up well?",
          "Good morning (to a friend)",
          "Yes"
        ],
        "correctAnswerFr": "Bonjour (à un ami)",
        "optionsFr": [
          "Bonjour (poli)",
          "Tu t'es bien réveillé ?",
          "Bonjour (à un ami)",
          "Oui"
        ],
        "explain": "Without \"Ẹ\": to a friend your age or someone younger.",
        "explainFr": "Sans « Ẹ » : à un ami de ton âge ou plus jeune."
      },
      {
        "id": "yo-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ṣé o jí dáadáa?\" mean?",
        "questionFr": "Que veut dire « Ṣé o jí dáadáa? » ?",
        "correctAnswer": "Did you wake up well?",
        "options": [
          "Good morning (polite)",
          "I woke up well",
          "Good morning (to a friend)",
          "Did you wake up well?"
        ],
        "correctAnswerFr": "Tu t'es bien réveillé ?",
        "optionsFr": [
          "Bonjour (poli)",
          "Je me suis bien réveillé",
          "Bonjour (à un ami)",
          "Tu t'es bien réveillé ?"
        ],
        "explain": "\"Jí\" = wake up, \"dáadáa\" = well.",
        "explainFr": "« Jí » = se réveiller, « dáadáa » = bien."
      },
      {
        "id": "yo-s1b1-q7",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Open the door",
        "options": [
          "Open the door",
          "Light the lantern"
        ],
        "correctAnswerFr": "Ouvrir la porte",
        "optionsFr": [
          "Ouvrir la porte",
          "Allumer la lanterne"
        ],
        "explain": "Morning air: open the door.",
        "explainFr": "L'air du matin : ouvre la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Ṣí ilẹ̀kùn, jọ̀ọ́."
        }
      },
      {
        "id": "yo-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Mo jí dáadáa\" mean?",
        "questionFr": "Que veut dire « Mo jí dáadáa » ?",
        "correctAnswer": "I woke up well",
        "options": [
          "I woke up well",
          "Morning",
          "No",
          "Good morning (to a friend)"
        ],
        "correctAnswerFr": "Je me suis bien réveillé",
        "optionsFr": [
          "Je me suis bien réveillé",
          "Matin",
          "Non",
          "Bonjour (à un ami)"
        ],
        "explain": "\"Mo jí dáadáa\" = I woke up well.",
        "explainFr": "« Mo jí dáadáa » = Je me suis bien réveillé."
      },
      {
        "id": "yo-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Bẹ́ẹ̀ ni\" mean?",
        "questionFr": "Que veut dire « Bẹ́ẹ̀ ni » ?",
        "correctAnswer": "Yes",
        "options": [
          "I woke up well",
          "Good morning (to a friend)",
          "Yes",
          "Morning"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Je me suis bien réveillé",
          "Bonjour (à un ami)",
          "Oui",
          "Matin"
        ],
        "explain": "\"Bẹ́ẹ̀ ni\" = Yes.",
        "explainFr": "« Bẹ́ẹ̀ ni » = Oui."
      },
      {
        "id": "yo-s1b1-q10",
        "type": "multiple-choice",
        "question": "Why does Túndé say \"Káàárọ̀\" and not \"Ẹ káàárọ̀\" to you?",
        "questionFr": "Pourquoi Túndé te dit « Káàárọ̀ » et pas « Ẹ káàárọ̀ » ?",
        "correctAnswer": "You are friends of the same age",
        "options": [
          "You are friends of the same age",
          "You are older than him",
          "It is the afternoon",
          "He is angry"
        ],
        "correctAnswerFr": "Vous êtes amis du même âge",
        "optionsFr": [
          "Vous êtes amis du même âge",
          "Tu es plus âgé que lui",
          "C'est l'après-midi",
          "Il est fâché"
        ],
        "explain": "\"Ẹ\" = the polite you, for elders. Between friends of the same age, just \"Káàárọ̀\".",
        "explainFr": "« Ẹ » = le vous de politesse, pour les anciens. Entre amis du même âge, juste « Káàárọ̀ »."
      },
      {
        "id": "yo-s1b1-q11",
        "type": "multiple-choice",
        "question": "What does \"Rárá\" mean?",
        "questionFr": "Que veut dire « Rárá » ?",
        "correctAnswer": "No",
        "options": [
          "Good morning (polite)",
          "No",
          "Morning",
          "Yes"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Bonjour (poli)",
          "Non",
          "Matin",
          "Oui"
        ],
        "explain": "\"Rárá\" = No.",
        "explainFr": "« Rárá » = Non."
      },
      {
        "id": "yo-s1b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Yoruba?",
        "questionFr": "Comment dit-on « Non » en yoruba ?",
        "correctAnswer": "Rárá",
        "options": [
          "Ẹ káàárọ̀",
          "Rárá",
          "Ṣé o jí dáadáa?",
          "Àárọ̀"
        ],
        "explain": "\"Rárá\" = No.",
        "explainFr": "« Rárá » = Non."
      },
      {
        "id": "yo-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Olóyè Àjàyí says: \"Ẹ káàárọ̀, ọmọ mi. Jókòó.\"",
        "questionFr": "Fais ce que dit Olóyè Àjàyí : « Ẹ káàárọ̀, ọmọ mi. Jókòó. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "The chief greets you and says \"Jókòó\" = sit down.",
        "explainFr": "Le chef te salue et dit « Jókòó » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Ẹ káàárọ̀, ọmọ mi. Jókòó.",
          "npc": "elder"
        }
      },
      {
        "id": "yo-s1b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Yoruba?",
        "questionFr": "Comment dit-on « Matin » en yoruba ?",
        "correctAnswer": "Àárọ̀",
        "options": [
          "Bẹ́ẹ̀ ni",
          "Ẹ káàárọ̀",
          "Àárọ̀",
          "Káàárọ̀"
        ],
        "explain": "\"Àárọ̀\" = Morning.",
        "explainFr": "« Àárọ̀ » = Matin."
      },
      {
        "id": "yo-s1b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning (to a friend)\" in Yoruba?",
        "questionFr": "Comment dit-on « Bonjour (à un ami) » en yoruba ?",
        "correctAnswer": "Káàárọ̀",
        "options": [
          "Rárá",
          "Mo jí dáadáa",
          "Ẹ káàárọ̀",
          "Káàárọ̀"
        ],
        "explain": "Without \"Ẹ\": to a friend your age or someone younger.",
        "explainFr": "Sans « Ẹ » : à un ami de ton âge ou plus jeune."
      },
      {
        "id": "yo-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the chief: yes, you woke up well.",
        "questionFr": "Réponds au chef : oui, tu t'es bien réveillé.",
        "correctAnswer": "Mo jí dáadáa",
        "talk": {
          "who": "elder",
          "line": "Ṣé o jí dáadáa?",
          "reply": "Ó dáa!"
        }
      },
      {
        "id": "yo-s1b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I woke up well\" in Yoruba?",
        "questionFr": "Comment dit-on « Je me suis bien réveillé » en yoruba ?",
        "correctAnswer": "Mo jí dáadáa",
        "options": [
          "Ẹ káàárọ̀",
          "Bẹ́ẹ̀ ni",
          "Mo jí dáadáa",
          "Ṣé o jí dáadáa?"
        ],
        "explain": "\"Mo jí dáadáa\" = I woke up well.",
        "explainFr": "« Mo jí dáadáa » = Je me suis bien réveillé."
      },
      {
        "id": "yo-s1b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Yoruba?",
        "questionFr": "Comment dit-on « Oui » en yoruba ?",
        "correctAnswer": "Bẹ́ẹ̀ ni",
        "options": [
          "Mo jí dáadáa",
          "Rárá",
          "Bẹ́ẹ̀ ni",
          "Káàárọ̀"
        ],
        "explain": "\"Bẹ́ẹ̀ ni\" = Yes.",
        "explainFr": "« Bẹ́ẹ̀ ni » = Oui."
      },
      {
        "id": "yo-s1b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning (polite)\" in Yoruba?",
        "questionFr": "Comment dit-on « Bonjour (poli) » en yoruba ?",
        "correctAnswer": "Ẹ káàárọ̀",
        "options": [
          "Ṣé o jí dáadáa?",
          "Bẹ́ẹ̀ ni",
          "Ẹ káàárọ̀",
          "Mo jí dáadáa"
        ],
        "explain": "\"Ẹ káàárọ̀\" = good morning, to an elder or a stranger.",
        "explainFr": "« Ẹ káàárọ̀ » = bonjour, à un ancien ou un inconnu."
      },
      {
        "id": "yo-s1b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Did you wake up well?\" in Yoruba?",
        "questionFr": "Comment dit-on « Tu t'es bien réveillé ? » en yoruba ?",
        "correctAnswer": "Ṣé o jí dáadáa?",
        "options": [
          "Bẹ́ẹ̀ ni",
          "Ṣé o jí dáadáa?",
          "Mo jí dáadáa",
          "Rárá"
        ],
        "explain": "\"Jí\" = wake up, \"dáadáa\" = well.",
        "explainFr": "« Jí » = se réveiller, « dáadáa » = bien."
      }
    ]
  },
  {
    "id": "yo-s1b-2",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ọ̀sán: the afternoon",
    "titleFr": "Ọ̀sán : l'après-midi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1b2-q1",
        "type": "multiple-choice",
        "question": "What does \"Ọ̀sán\" mean?",
        "questionFr": "Que veut dire « Ọ̀sán » ?",
        "correctAnswer": "Afternoon",
        "options": [
          "Well done at work",
          "I am back",
          "Afternoon",
          "Work"
        ],
        "correctAnswerFr": "Après-midi",
        "optionsFr": [
          "Bon travail",
          "Je suis rentré",
          "Après-midi",
          "Travail"
        ],
        "explain": "\"Ọ̀sán\" = Afternoon.",
        "explainFr": "« Ọ̀sán » = Après-midi."
      },
      {
        "id": "yo-s1b2-q2",
        "type": "multiple-choice",
        "question": "Noon. Bísí greets you in the yard. What does she say?",
        "questionFr": "Midi. Bísí te salue dans la cour. Que dit-elle ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Good night"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Bonjour (matin)",
          "Bon après-midi",
          "Bonsoir",
          "Bonne nuit"
        ],
        "talk": {
          "who": "ada",
          "line": "Ẹ káàsán!",
          "wave": true,
          "reply": "Ẹ káàsán!"
        }
      },
      {
        "id": "yo-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ẹ káàsán\" mean?",
        "questionFr": "Que veut dire « Ẹ káàsán » ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Good afternoon",
          "Work",
          "Afternoon",
          "I am back"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Bon après-midi",
          "Travail",
          "Après-midi",
          "Je suis rentré"
        ],
        "explain": "\"Ẹ káàsán\" = Good afternoon.",
        "explainFr": "« Ẹ káàsán » = Bon après-midi."
      },
      {
        "id": "yo-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Iṣẹ́\" mean?",
        "questionFr": "Que veut dire « Iṣẹ́ » ?",
        "correctAnswer": "Work",
        "options": [
          "Welcome back",
          "Afternoon",
          "Sun",
          "Work"
        ],
        "correctAnswerFr": "Travail",
        "optionsFr": [
          "Bon retour",
          "Après-midi",
          "Soleil",
          "Travail"
        ],
        "explain": "\"Iṣẹ́\" = Work.",
        "explainFr": "« Iṣẹ́ » = Travail."
      },
      {
        "id": "yo-s1b2-q5",
        "type": "multiple-choice",
        "question": "Túndé is sweeping the yard in the hot sun. What do you say to him?",
        "questionFr": "Túndé balaie la cour sous le soleil. Que lui dis-tu ?",
        "correctAnswer": "Ẹ kú iṣẹ́",
        "options": [
          "Ẹ kú iṣẹ́",
          "Ó dàárọ̀",
          "Má bínú",
          "Mo dé"
        ],
        "explain": "Ẹ kú iṣẹ́ = well done at work. Yoruba greets people in what they are doing.",
        "explainFr": "Ẹ kú iṣẹ́ = bon travail. En yoruba, on salue les gens dans ce qu'ils font."
      },
      {
        "id": "yo-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú iṣẹ́\" mean?",
        "questionFr": "Que veut dire « Ẹ kú iṣẹ́ » ?",
        "correctAnswer": "Well done at work",
        "options": [
          "Good afternoon",
          "Work",
          "Well done at work",
          "I am back"
        ],
        "correctAnswerFr": "Bon travail",
        "optionsFr": [
          "Bon après-midi",
          "Travail",
          "Bon travail",
          "Je suis rentré"
        ],
        "explain": "\"Ẹ kú iṣẹ́\" greets someone who is working: \"well done, keep it up\".",
        "explainFr": "« Ẹ kú iṣẹ́ » salue quelqu'un qui travaille : « bon courage, bravo »."
      },
      {
        "id": "yo-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Mo dé\" mean?",
        "questionFr": "Que veut dire « Mo dé » ?",
        "correctAnswer": "I am back",
        "options": [
          "Well done at work",
          "Sun",
          "Good afternoon",
          "I am back"
        ],
        "correctAnswerFr": "Je suis rentré",
        "optionsFr": [
          "Bon travail",
          "Soleil",
          "Bon après-midi",
          "Je suis rentré"
        ],
        "explain": "\"Mo dé\" = I have arrived, I am back home.",
        "explainFr": "« Mo dé » = je suis arrivé, je suis rentré."
      },
      {
        "id": "yo-s1b2-q8",
        "type": "multiple-choice",
        "question": "Túndé comes home from school: \"Mo dé!\" What do you answer?",
        "questionFr": "Túndé rentre de l'école : « Mo dé ! » Que réponds-tu ?",
        "correctAnswer": "Káàbọ̀",
        "options": [
          "Káàbọ̀",
          "Ó dàbọ̀",
          "Má bínú",
          "Ó dàárọ̀"
        ],
        "talk": {
          "who": "ugo",
          "line": "Mo dé!",
          "wave": true,
          "reply": "Ẹ ṣé!"
        }
      },
      {
        "id": "yo-s1b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Káàbọ̀\" mean?",
        "questionFr": "Que veut dire « Káàbọ̀ » ?",
        "correctAnswer": "Welcome back",
        "options": [
          "Well done at work",
          "Good afternoon",
          "Welcome back",
          "I am back"
        ],
        "correctAnswerFr": "Bon retour",
        "optionsFr": [
          "Bon travail",
          "Bon après-midi",
          "Bon retour",
          "Je suis rentré"
        ],
        "explain": "\"Káàbọ̀\" answers \"Mo dé\" (to a friend; to an elder: \"Ẹ kú àbọ̀\").",
        "explainFr": "« Káàbọ̀ » répond à « Mo dé » (à un ami ; à un ancien : « Ẹ kú àbọ̀ »)."
      },
      {
        "id": "yo-s1b2-q10",
        "type": "multiple-choice",
        "question": "What does \"Oòrùn\" mean?",
        "questionFr": "Que veut dire « Oòrùn » ?",
        "correctAnswer": "Sun",
        "options": [
          "Good afternoon",
          "Afternoon",
          "Work",
          "Sun"
        ],
        "correctAnswerFr": "Soleil",
        "optionsFr": [
          "Bon après-midi",
          "Après-midi",
          "Travail",
          "Soleil"
        ],
        "explain": "\"Oòrùn\" = Sun.",
        "explainFr": "« Oòrùn » = Soleil."
      },
      {
        "id": "yo-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Wá síbí!\"",
        "questionFr": "Fais ce que dit Bísí : « Wá síbí! »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring the kola"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte la kola"
        ],
        "explain": "\"Wá síbí\" = come here: wá = come, síbí = here.",
        "explainFr": "« Wá síbí » = viens ici : wá = viens, síbí = ici.",
        "act": {
          "scene": "obi",
          "line": "Wá síbí!",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "yo-s1b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Yoruba?",
        "questionFr": "Comment dit-on « Bon après-midi » en yoruba ?",
        "correctAnswer": "Ẹ káàsán",
        "options": [
          "Ẹ káàsán",
          "Oòrùn",
          "Iṣẹ́",
          "Ọ̀sán"
        ],
        "explain": "\"Ẹ káàsán\" = Good afternoon.",
        "explainFr": "« Ẹ káàsán » = Bon après-midi."
      },
      {
        "id": "yo-s1b2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Work\" in Yoruba?",
        "questionFr": "Comment dit-on « Travail » en yoruba ?",
        "correctAnswer": "Iṣẹ́",
        "options": [
          "Káàbọ̀",
          "Iṣẹ́",
          "Ẹ káàsán",
          "Oòrùn"
        ],
        "explain": "\"Iṣẹ́\" = Work.",
        "explainFr": "« Iṣẹ́ » = Travail."
      },
      {
        "id": "yo-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Jọ̀ọ́, gbé omi wá.\"",
        "questionFr": "Fais ce que dit Bísí : « Jọ̀ọ́, gbé omi wá. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "\"Gbé omi wá\" = bring water: gbé ... wá = bring, omi = water.",
        "explainFr": "« Gbé omi wá » = apporte de l'eau : gbé ... wá = apporter, omi = eau.",
        "act": {
          "scene": "obi",
          "line": "Jọ̀ọ́, gbé omi wá.",
          "npc": "woman"
        }
      },
      {
        "id": "yo-s1b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Afternoon\" in Yoruba?",
        "questionFr": "Comment dit-on « Après-midi » en yoruba ?",
        "correctAnswer": "Ọ̀sán",
        "options": [
          "Ọ̀sán",
          "Oòrùn",
          "Mo dé",
          "Ẹ káàsán"
        ],
        "explain": "\"Ọ̀sán\" = Afternoon.",
        "explainFr": "« Ọ̀sán » = Après-midi."
      },
      {
        "id": "yo-s1b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Well done at work\" in Yoruba?",
        "questionFr": "Comment dit-on « Bon travail » en yoruba ?",
        "correctAnswer": "Ẹ kú iṣẹ́",
        "options": [
          "Iṣẹ́",
          "Ẹ káàsán",
          "Ọ̀sán",
          "Ẹ kú iṣẹ́"
        ],
        "explain": "\"Ẹ kú iṣẹ́\" greets someone who is working: \"well done, keep it up\".",
        "explainFr": "« Ẹ kú iṣẹ́ » salue quelqu'un qui travaille : « bon courage, bravo »."
      },
      {
        "id": "yo-s1b2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome back\" in Yoruba?",
        "questionFr": "Comment dit-on « Bon retour » en yoruba ?",
        "correctAnswer": "Káàbọ̀",
        "options": [
          "Ẹ káàsán",
          "Ọ̀sán",
          "Ẹ kú iṣẹ́",
          "Káàbọ̀"
        ],
        "explain": "\"Káàbọ̀\" answers \"Mo dé\" (to a friend; to an elder: \"Ẹ kú àbọ̀\").",
        "explainFr": "« Káàbọ̀ » répond à « Mo dé » (à un ami ; à un ancien : « Ẹ kú àbọ̀ »)."
      },
      {
        "id": "yo-s1b2-q18",
        "type": "multiple-choice",
        "question": "Olóyè Àjàyí comes back from the farm. Which greeting fits HIM?",
        "questionFr": "Olóyè Àjàyí revient de la ferme. Quelle salutation lui convient ?",
        "correctAnswer": "Ẹ kú àbọ̀, sà",
        "options": [
          "Ẹ kú àbọ̀, sà",
          "Káàbọ̀",
          "Ó dàbọ̀",
          "Mo dé"
        ],
        "explain": "To an elder: \"Ẹ kú àbọ̀\" + \"sà\" (sir). \"Káàbọ̀\" is for friends.",
        "explainFr": "À un ancien : « Ẹ kú àbọ̀ » + « sà » (monsieur). « Káàbọ̀ » est pour les amis."
      },
      {
        "id": "yo-s1b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sun\" in Yoruba?",
        "questionFr": "Comment dit-on « Soleil » en yoruba ?",
        "correctAnswer": "Oòrùn",
        "options": [
          "Ẹ káàsán",
          "Oòrùn",
          "Iṣẹ́",
          "Ẹ kú iṣẹ́"
        ],
        "explain": "\"Oòrùn\" = Sun.",
        "explainFr": "« Oòrùn » = Soleil."
      },
      {
        "id": "yo-s1b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I am back\" in Yoruba?",
        "questionFr": "Comment dit-on « Je suis rentré » en yoruba ?",
        "correctAnswer": "Mo dé",
        "options": [
          "Ẹ káàsán",
          "Iṣẹ́",
          "Oòrùn",
          "Mo dé"
        ],
        "explain": "\"Mo dé\" = I have arrived, I am back home.",
        "explainFr": "« Mo dé » = je suis arrivé, je suis rentré."
      }
    ]
  },
  {
    "id": "yo-s1b-3",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ìrọ̀lẹ́ àti alẹ́: evening and night",
    "titleFr": "Ìrọ̀lẹ́ àti alẹ́ : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Ìrọ̀lẹ́\" mean?",
        "questionFr": "Que veut dire « Ìrọ̀lẹ́ » ?",
        "correctAnswer": "Evening",
        "options": [
          "Good evening (late)",
          "Good evening",
          "Evening",
          "Sleep well"
        ],
        "correctAnswerFr": "Soir",
        "optionsFr": [
          "Bonsoir (tard)",
          "Bonsoir",
          "Soir",
          "Dors bien"
        ],
        "explain": "\"Ìrọ̀lẹ́\" = Evening.",
        "explainFr": "« Ìrọ̀lẹ́ » = Soir."
      },
      {
        "id": "yo-s1b3-q2",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Light the lantern",
        "options": [
          "Close the door",
          "Light the lantern"
        ],
        "correctAnswerFr": "Allumer la lanterne",
        "optionsFr": [
          "Fermer la porte",
          "Allumer la lanterne"
        ],
        "explain": "\"Ilẹ̀ ti ṣú\" = it is dark. Tan fìtílà = light the lantern.",
        "explainFr": "« Ilẹ̀ ti ṣú » = il fait nuit. Tan fìtílà = allume la lanterne.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Ilẹ̀ ti ṣú. Tan fìtílà."
        }
      },
      {
        "id": "yo-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Alẹ́\" mean?",
        "questionFr": "Que veut dire « Alẹ́ » ?",
        "correctAnswer": "Night",
        "options": [
          "Night",
          "Evening",
          "Good night",
          "My friend"
        ],
        "correctAnswerFr": "Nuit",
        "optionsFr": [
          "Nuit",
          "Soir",
          "Bonne nuit",
          "Mon ami"
        ],
        "explain": "\"Alẹ́\" = Night.",
        "explainFr": "« Alẹ́ » = Nuit."
      },
      {
        "id": "yo-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kúùrọ̀lẹ́\" mean?",
        "questionFr": "Que veut dire « Ẹ kúùrọ̀lẹ́ » ?",
        "correctAnswer": "Good evening",
        "options": [
          "Good evening (late)",
          "Evening",
          "Good evening",
          "Sleep well"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Bonsoir (tard)",
          "Soir",
          "Bonsoir",
          "Dors bien"
        ],
        "explain": "\"Ẹ kúùrọ̀lẹ́\" = Good evening.",
        "explainFr": "« Ẹ kúùrọ̀lẹ́ » = Bonsoir."
      },
      {
        "id": "yo-s1b3-q5",
        "type": "multiple-choice",
        "question": "6 pm. The chief greets you on his way home. What does he say?",
        "questionFr": "18 h. Le chef te salue en rentrant. Que dit-il ?",
        "correctAnswer": "Good evening",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Good night"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Bonjour (matin)",
          "Bon après-midi",
          "Bonsoir",
          "Bonne nuit"
        ],
        "talk": {
          "who": "elder",
          "line": "Ẹ kúùrọ̀lẹ́ o!",
          "wave": true,
          "reply": "Ẹ kúùrọ̀lẹ́, sà!"
        }
      },
      {
        "id": "yo-s1b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ẹ káalẹ́\" mean?",
        "questionFr": "Que veut dire « Ẹ káalẹ́ » ?",
        "correctAnswer": "Good evening (late)",
        "options": [
          "Good evening",
          "My friend",
          "Good evening (late)",
          "Evening"
        ],
        "correctAnswerFr": "Bonsoir (tard)",
        "optionsFr": [
          "Bonsoir",
          "Mon ami",
          "Bonsoir (tard)",
          "Soir"
        ],
        "explain": "\"Ẹ káalẹ́\" is said later at night, after about 7 pm.",
        "explainFr": "« Ẹ káalẹ́ » se dit plus tard le soir, après 19 h environ."
      },
      {
        "id": "yo-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ó dàárọ̀\" mean?",
        "questionFr": "Que veut dire « Ó dàárọ̀ » ?",
        "correctAnswer": "Good night",
        "options": [
          "My friend",
          "Good night",
          "Sleep well",
          "Good evening (late)"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Mon ami",
          "Bonne nuit",
          "Dors bien",
          "Bonsoir (tard)"
        ],
        "explain": "\"Ó dàárọ̀\" = Good night.",
        "explainFr": "« Ó dàárọ̀ » = Bonne nuit."
      },
      {
        "id": "yo-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Sùn dáadáa\" mean?",
        "questionFr": "Que veut dire « Sùn dáadáa » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Sleep well",
          "Evening",
          "My friend",
          "Good evening (late)"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Dors bien",
          "Soir",
          "Mon ami",
          "Bonsoir (tard)"
        ],
        "explain": "\"Sùn dáadáa\" = Sleep well.",
        "explainFr": "« Sùn dáadáa » = Dors bien."
      },
      {
        "id": "yo-s1b3-q9",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Close the door",
        "options": [
          "Close the door",
          "Put out the lantern"
        ],
        "correctAnswerFr": "Fermer la porte",
        "optionsFr": [
          "Fermer la porte",
          "Éteindre la lanterne"
        ],
        "explain": "Night: close the door, then \"Ó dàárọ̀\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Ó dàárọ̀ » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Tì ilẹ̀kùn. Ó dàárọ̀!"
        }
      },
      {
        "id": "yo-s1b3-q10",
        "type": "multiple-choice",
        "question": "What does \"Ọ̀rẹ́ mi\" mean?",
        "questionFr": "Que veut dire « Ọ̀rẹ́ mi » ?",
        "correctAnswer": "My friend",
        "options": [
          "Evening",
          "My friend",
          "Good evening (late)",
          "Night"
        ],
        "correctAnswerFr": "Mon ami",
        "optionsFr": [
          "Soir",
          "Mon ami",
          "Bonsoir (tard)",
          "Nuit"
        ],
        "explain": "\"Ọ̀rẹ́ mi\" = My friend.",
        "explainFr": "« Ọ̀rẹ́ mi » = Mon ami."
      },
      {
        "id": "yo-s1b3-q11",
        "type": "type-answer",
        "question": "Type \"Evening\" in Yoruba",
        "questionFr": "Écris « Soir » en yoruba",
        "correctAnswer": "Ìrọ̀lẹ́",
        "explain": "\"Ìrọ̀lẹ́\" = Evening.",
        "explainFr": "« Ìrọ̀lẹ́ » = Soir."
      },
      {
        "id": "yo-s1b3-q12",
        "type": "multiple-choice",
        "question": "Túndé goes to bed. What does he wish you?",
        "questionFr": "Túndé va se coucher. Que te souhaite-t-il ?",
        "correctAnswer": "Good night, sleep well",
        "options": [
          "Good night, sleep well",
          "Good morning, my friend",
          "Welcome back",
          "Well done at work"
        ],
        "correctAnswerFr": "Bonne nuit, dors bien",
        "optionsFr": [
          "Bonne nuit, dors bien",
          "Bonjour, mon ami",
          "Bon retour",
          "Bon travail"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ó dàárọ̀, ọ̀rẹ́ mi. Sùn dáadáa!",
          "wave": true,
          "reply": "Ó dàárọ̀!"
        }
      },
      {
        "id": "yo-s1b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Sleep well\" in Yoruba?",
        "questionFr": "Comment dit-on « Dors bien » en yoruba ?",
        "correctAnswer": "Sùn dáadáa",
        "options": [
          "Ẹ kúùrọ̀lẹ́",
          "Ọ̀rẹ́ mi",
          "Sùn dáadáa",
          "Ó dàárọ̀"
        ],
        "explain": "\"Sùn dáadáa\" = Sleep well.",
        "explainFr": "« Sùn dáadáa » = Dors bien."
      },
      {
        "id": "yo-s1b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Good evening\" in Yoruba?",
        "questionFr": "Comment dit-on « Bonsoir » en yoruba ?",
        "correctAnswer": "Ẹ kúùrọ̀lẹ́",
        "options": [
          "Ìrọ̀lẹ́",
          "Ẹ kúùrọ̀lẹ́",
          "Ó dàárọ̀",
          "Alẹ́"
        ],
        "explain": "\"Ẹ kúùrọ̀lẹ́\" = Good evening.",
        "explainFr": "« Ẹ kúùrọ̀lẹ́ » = Bonsoir."
      },
      {
        "id": "yo-s1b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Good evening (late)\" in Yoruba?",
        "questionFr": "Comment dit-on « Bonsoir (tard) » en yoruba ?",
        "correctAnswer": "Ẹ káalẹ́",
        "options": [
          "Ó dàárọ̀",
          "Ìrọ̀lẹ́",
          "Ẹ káalẹ́",
          "Alẹ́"
        ],
        "explain": "\"Ẹ káalẹ́\" is said later at night, after about 7 pm.",
        "explainFr": "« Ẹ káalẹ́ » se dit plus tard le soir, après 19 h environ."
      },
      {
        "id": "yo-s1b3-q16",
        "type": "multiple-choice",
        "question": "8 pm. Which greeting is the best fit now?",
        "questionFr": "20 h. Quelle salutation convient le mieux ?",
        "correctAnswer": "Ó dàárọ̀",
        "options": [
          "Ẹ káàárọ̀",
          "Ẹ káàsán",
          "Ẹ kúùrọ̀lẹ́",
          "Ó dàárọ̀"
        ],
        "explain": "Late at night, when people part to sleep: Ó dàárọ̀.",
        "explainFr": "Tard le soir, quand on se quitte pour dormir : Ó dàárọ̀."
      },
      {
        "id": "yo-s1b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Yoruba?",
        "questionFr": "Comment dit-on « Soir » en yoruba ?",
        "correctAnswer": "Ìrọ̀lẹ́",
        "options": [
          "Alẹ́",
          "Ó dàárọ̀",
          "Ìrọ̀lẹ́",
          "Ẹ káalẹ́"
        ],
        "explain": "\"Ìrọ̀lẹ́\" = Evening.",
        "explainFr": "« Ìrọ̀lẹ́ » = Soir."
      },
      {
        "id": "yo-s1b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Yoruba?",
        "questionFr": "Comment dit-on « Bonne nuit » en yoruba ?",
        "correctAnswer": "Ó dàárọ̀",
        "options": [
          "Ìrọ̀lẹ́",
          "Sùn dáadáa",
          "Ẹ kúùrọ̀lẹ́",
          "Ó dàárọ̀"
        ],
        "explain": "\"Ó dàárọ̀\" = Good night.",
        "explainFr": "« Ó dàárọ̀ » = Bonne nuit."
      },
      {
        "id": "yo-s1b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Yoruba?",
        "questionFr": "Comment dit-on « Nuit » en yoruba ?",
        "correctAnswer": "Alẹ́",
        "options": [
          "Ìrọ̀lẹ́",
          "Alẹ́",
          "Ẹ káalẹ́",
          "Ẹ kúùrọ̀lẹ́"
        ],
        "explain": "\"Alẹ́\" = Night.",
        "explainFr": "« Alẹ́ » = Nuit."
      },
      {
        "id": "yo-s1b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"My friend\" in Yoruba?",
        "questionFr": "Comment dit-on « Mon ami » en yoruba ?",
        "correctAnswer": "Ọ̀rẹ́ mi",
        "options": [
          "Ó dàárọ̀",
          "Alẹ́",
          "Ọ̀rẹ́ mi",
          "Sùn dáadáa"
        ],
        "explain": "\"Ọ̀rẹ́ mi\" = My friend.",
        "explainFr": "« Ọ̀rẹ́ mi » = Mon ami."
      }
    ]
  },
  {
    "id": "yo-s1b-4",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Òní, ọ̀la, àná: today, tomorrow, yesterday",
    "titleFr": "Òní, ọ̀la, àná : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1b4-q1",
        "type": "multiple-choice",
        "question": "What does \"Òní\" mean?",
        "questionFr": "Que veut dire « Òní » ?",
        "correctAnswer": "Today",
        "options": [
          "Tomorrow",
          "Yesterday",
          "Today",
          "See you later"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Demain",
          "Hier",
          "Aujourd'hui",
          "À plus tard"
        ],
        "explain": "\"Òní\" = Today.",
        "explainFr": "« Òní » = Aujourd'hui."
      },
      {
        "id": "yo-s1b4-q2",
        "type": "multiple-choice",
        "question": "Bísí leaves the market: \"Ó dàbọ̀! Ó di ọ̀la!\" When will you see her?",
        "questionFr": "Bísí quitte le marché : « Ó dàbọ̀ ! Ó di ọ̀la ! » Quand la reverras-tu ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Tomorrow",
          "Yesterday",
          "Today",
          "Next week"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Demain",
          "Hier",
          "Aujourd'hui",
          "La semaine prochaine"
        ],
        "talk": {
          "who": "ada",
          "line": "Ó dàbọ̀! Ó di ọ̀la!",
          "wave": true,
          "reply": "Ó di ọ̀la!"
        }
      },
      {
        "id": "yo-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Ọ̀la\" mean?",
        "questionFr": "Que veut dire « Ọ̀la » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "See you later",
          "Week",
          "Today",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "À plus tard",
          "Semaine",
          "Aujourd'hui",
          "Demain"
        ],
        "explain": "\"Ọ̀la\" = Tomorrow.",
        "explainFr": "« Ọ̀la » = Demain."
      },
      {
        "id": "yo-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Àná\" mean?",
        "questionFr": "Que veut dire « Àná » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Day",
          "Today",
          "Week",
          "Yesterday"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Jour",
          "Aujourd'hui",
          "Semaine",
          "Hier"
        ],
        "explain": "\"Àná\" = Yesterday.",
        "explainFr": "« Àná » = Hier."
      },
      {
        "id": "yo-s1b4-q5",
        "type": "multiple-choice",
        "question": "What does \"Ó di ọ̀la\" mean?",
        "questionFr": "Que veut dire « Ó di ọ̀la » ?",
        "correctAnswer": "See you tomorrow",
        "options": [
          "Day",
          "Yesterday",
          "See you tomorrow",
          "See you later"
        ],
        "correctAnswerFr": "À demain",
        "optionsFr": [
          "Jour",
          "Hier",
          "À demain",
          "À plus tard"
        ],
        "explain": "\"Ó di ọ̀la\" = See you tomorrow.",
        "explainFr": "« Ó di ọ̀la » = À demain."
      },
      {
        "id": "yo-s1b4-q6",
        "type": "multiple-choice",
        "question": "Túndé says \"Mo lọ sí ọjà àná.\" When did he go to the market?",
        "questionFr": "Túndé dit « Mo lọ sí ọjà àná. » Quand est-il allé au marché ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Yesterday",
          "Today",
          "Tomorrow",
          "Every day"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Hier",
          "Aujourd'hui",
          "Demain",
          "Chaque jour"
        ],
        "explain": "\"Mo lọ\" = I went, \"sí ọjà\" = to the market, \"àná\" = yesterday.",
        "explainFr": "« Mo lọ » = je suis allé, « sí ọjà » = au marché, « àná » = hier.",
        "talk": {
          "who": "ugo",
          "line": "Mo lọ sí ọjà àná."
        }
      },
      {
        "id": "yo-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ó dìgbà\" mean?",
        "questionFr": "Que veut dire « Ó dìgbà » ?",
        "correctAnswer": "See you later",
        "options": [
          "Tomorrow",
          "Today",
          "See you tomorrow",
          "See you later"
        ],
        "correctAnswerFr": "À plus tard",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "À demain",
          "À plus tard"
        ],
        "explain": "\"Ó dìgbà\" = until (another) time.",
        "explainFr": "« Ó dìgbà » = jusqu'à une autre fois."
      },
      {
        "id": "yo-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Ọjọ́\" mean?",
        "questionFr": "Que veut dire « Ọjọ́ » ?",
        "correctAnswer": "Day",
        "options": [
          "See you tomorrow",
          "Tomorrow",
          "Yesterday",
          "Day"
        ],
        "correctAnswerFr": "Jour",
        "optionsFr": [
          "À demain",
          "Demain",
          "Hier",
          "Jour"
        ],
        "explain": "\"Ọjọ́\" = Day.",
        "explainFr": "« Ọjọ́ » = Jour."
      },
      {
        "id": "yo-s1b4-q9",
        "type": "multiple-choice",
        "question": "What does \"Ọ̀sẹ̀\" mean?",
        "questionFr": "Que veut dire « Ọ̀sẹ̀ » ?",
        "correctAnswer": "Week",
        "options": [
          "Week",
          "Tomorrow",
          "Day",
          "See you tomorrow"
        ],
        "correctAnswerFr": "Semaine",
        "optionsFr": [
          "Semaine",
          "Demain",
          "Jour",
          "À demain"
        ],
        "explain": "\"Ọ̀sẹ̀\" = Week.",
        "explainFr": "« Ọ̀sẹ̀ » = Semaine."
      },
      {
        "id": "yo-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Gbé apẹ̀rẹ̀ mi, jọ̀ọ́.\"",
        "questionFr": "Fais ce que dit Bísí : « Gbé apẹ̀rẹ̀ mi, jọ̀ọ́. »",
        "correctAnswer": "Pick up the basket",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Ramasse le panier",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"Gbé apẹ̀rẹ̀\" = pick up the basket.",
        "explainFr": "« Gbé apẹ̀rẹ̀ » = ramasse le panier.",
        "act": {
          "scene": "obi",
          "line": "Gbé apẹ̀rẹ̀ mi, jọ̀ọ́.",
          "npc": "woman"
        }
      },
      {
        "id": "yo-s1b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"See you later\" in Yoruba?",
        "questionFr": "Comment dit-on « À plus tard » en yoruba ?",
        "correctAnswer": "Ó dìgbà",
        "options": [
          "Òní",
          "Àná",
          "Ó dìgbà",
          "Ọjọ́"
        ],
        "explain": "\"Ó dìgbà\" = until (another) time.",
        "explainFr": "« Ó dìgbà » = jusqu'à une autre fois."
      },
      {
        "id": "yo-s1b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Day\" in Yoruba?",
        "questionFr": "Comment dit-on « Jour » en yoruba ?",
        "correctAnswer": "Ọjọ́",
        "options": [
          "Ọjọ́",
          "Àná",
          "Òní",
          "Ó di ọ̀la"
        ],
        "explain": "\"Ọjọ́\" = Day.",
        "explainFr": "« Ọjọ́ » = Jour."
      },
      {
        "id": "yo-s1b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Yoruba?",
        "questionFr": "Comment dit-on « Demain » en yoruba ?",
        "correctAnswer": "Ọ̀la",
        "options": [
          "Àná",
          "Ọ̀la",
          "Ó di ọ̀la",
          "Ọ̀sẹ̀"
        ],
        "explain": "\"Ọ̀la\" = Tomorrow.",
        "explainFr": "« Ọ̀la » = Demain."
      },
      {
        "id": "yo-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Òní",
        "options": [
          "Òní",
          "Ọ̀la",
          "Àná",
          "Ọ̀sẹ̀"
        ]
      },
      {
        "id": "yo-s1b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Yoruba?",
        "questionFr": "Comment dit-on « Hier » en yoruba ?",
        "correctAnswer": "Àná",
        "options": [
          "Ọjọ́",
          "Òní",
          "Ó dìgbà",
          "Àná"
        ],
        "explain": "\"Àná\" = Yesterday.",
        "explainFr": "« Àná » = Hier."
      },
      {
        "id": "yo-s1b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"See you tomorrow\" in Yoruba?",
        "questionFr": "Comment dit-on « À demain » en yoruba ?",
        "correctAnswer": "Ó di ọ̀la",
        "options": [
          "Ó dìgbà",
          "Ọ̀sẹ̀",
          "Ọjọ́",
          "Ó di ọ̀la"
        ],
        "explain": "\"Ó di ọ̀la\" = See you tomorrow.",
        "explainFr": "« Ó di ọ̀la » = À demain."
      },
      {
        "id": "yo-s1b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Week\" in Yoruba?",
        "questionFr": "Comment dit-on « Semaine » en yoruba ?",
        "correctAnswer": "Ọ̀sẹ̀",
        "options": [
          "Àná",
          "Ọ̀sẹ̀",
          "Ó di ọ̀la",
          "Ó dìgbà"
        ],
        "explain": "\"Ọ̀sẹ̀\" = Week.",
        "explainFr": "« Ọ̀sẹ̀ » = Semaine."
      },
      {
        "id": "yo-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Túndé says: \"Dìde! Ẹ jẹ́ ká lọ.\"",
        "questionFr": "Fais ce que dit Túndé : « Dìde! Ẹ jẹ́ ká lọ. »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring the kola"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte la kola"
        ],
        "explain": "\"Dìde\" = stand up. \"Ẹ jẹ́ ká lọ\" = let us go.",
        "explainFr": "« Dìde » = lève-toi. « Ẹ jẹ́ ká lọ » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Dìde! Ẹ jẹ́ ká lọ.",
          "npc": "ugo",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "yo-s1b4-q19",
        "type": "type-answer",
        "question": "Type \"Today\" in Yoruba",
        "questionFr": "Écris « Aujourd'hui » en yoruba",
        "correctAnswer": "Òní",
        "explain": "\"Òní\" = Today.",
        "explainFr": "« Òní » = Aujourd'hui."
      },
      {
        "id": "yo-s1b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Yoruba?",
        "questionFr": "Comment dit-on « Aujourd'hui » en yoruba ?",
        "correctAnswer": "Òní",
        "options": [
          "Ọjọ́",
          "Ó di ọ̀la",
          "Ó dìgbà",
          "Òní"
        ],
        "explain": "\"Òní\" = Today.",
        "explainFr": "« Òní » = Aujourd'hui."
      }
    ]
  },
  {
    "id": "yo-s1b-5",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the day chest",
    "titleFr": "Révision : le coffre de la journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Ọ̀la\" mean?",
        "questionFr": "Que veut dire « Ọ̀la » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "See you later",
          "Week",
          "Today",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "À plus tard",
          "Semaine",
          "Aujourd'hui",
          "Demain"
        ],
        "explain": "\"Ọ̀la\" = Tomorrow.",
        "explainFr": "« Ọ̀la » = Demain."
      },
      {
        "id": "yo-s1b5-q2",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Wá síbí!\"",
        "questionFr": "Fais ce que dit Bísí : « Wá síbí! »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring the kola"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte la kola"
        ],
        "explain": "\"Wá síbí\" = come here: wá = come, síbí = here.",
        "explainFr": "« Wá síbí » = viens ici : wá = viens, síbí = ici.",
        "act": {
          "scene": "obi",
          "line": "Wá síbí!",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "yo-s1b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Yoruba?",
        "questionFr": "Comment dit-on « Hier » en yoruba ?",
        "correctAnswer": "Àná",
        "options": [
          "Ọjọ́",
          "Òní",
          "Ó dìgbà",
          "Àná"
        ],
        "explain": "\"Àná\" = Yesterday.",
        "explainFr": "« Àná » = Hier."
      },
      {
        "id": "yo-s1b5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Yoruba?",
        "questionFr": "Comment dit-on « Oui » en yoruba ?",
        "correctAnswer": "Bẹ́ẹ̀ ni",
        "options": [
          "Mo jí dáadáa",
          "Rárá",
          "Bẹ́ẹ̀ ni",
          "Káàárọ̀"
        ],
        "explain": "\"Bẹ́ẹ̀ ni\" = Yes.",
        "explainFr": "« Bẹ́ẹ̀ ni » = Oui."
      },
      {
        "id": "yo-s1b5-q5",
        "type": "multiple-choice",
        "question": "What does \"Káàárọ̀\" mean?",
        "questionFr": "Que veut dire « Káàárọ̀ » ?",
        "correctAnswer": "Good morning (to a friend)",
        "options": [
          "Good morning (polite)",
          "Did you wake up well?",
          "Good morning (to a friend)",
          "Yes"
        ],
        "correctAnswerFr": "Bonjour (à un ami)",
        "optionsFr": [
          "Bonjour (poli)",
          "Tu t'es bien réveillé ?",
          "Bonjour (à un ami)",
          "Oui"
        ],
        "explain": "Without \"Ẹ\": to a friend your age or someone younger.",
        "explainFr": "Sans « Ẹ » : à un ami de ton âge ou plus jeune."
      },
      {
        "id": "yo-s1b5-q6",
        "type": "type-answer",
        "question": "Type \"Evening\" in Yoruba",
        "questionFr": "Écris « Soir » en yoruba",
        "correctAnswer": "Ìrọ̀lẹ́",
        "explain": "\"Ìrọ̀lẹ́\" = Evening.",
        "explainFr": "« Ìrọ̀lẹ́ » = Soir."
      },
      {
        "id": "yo-s1b5-q7",
        "type": "multiple-choice",
        "question": "What does \"Ọ̀sẹ̀\" mean?",
        "questionFr": "Que veut dire « Ọ̀sẹ̀ » ?",
        "correctAnswer": "Week",
        "options": [
          "Week",
          "Tomorrow",
          "Day",
          "See you tomorrow"
        ],
        "correctAnswerFr": "Semaine",
        "optionsFr": [
          "Semaine",
          "Demain",
          "Jour",
          "À demain"
        ],
        "explain": "\"Ọ̀sẹ̀\" = Week.",
        "explainFr": "« Ọ̀sẹ̀ » = Semaine."
      },
      {
        "id": "yo-s1b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Mo dé\" mean?",
        "questionFr": "Que veut dire « Mo dé » ?",
        "correctAnswer": "I am back",
        "options": [
          "Well done at work",
          "Sun",
          "Good afternoon",
          "I am back"
        ],
        "correctAnswerFr": "Je suis rentré",
        "optionsFr": [
          "Bon travail",
          "Soleil",
          "Bon après-midi",
          "Je suis rentré"
        ],
        "explain": "\"Mo dé\" = I have arrived, I am back home.",
        "explainFr": "« Mo dé » = je suis arrivé, je suis rentré."
      },
      {
        "id": "yo-s1b5-q9",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Light the lantern",
        "options": [
          "Close the door",
          "Light the lantern"
        ],
        "correctAnswerFr": "Allumer la lanterne",
        "optionsFr": [
          "Fermer la porte",
          "Allumer la lanterne"
        ],
        "explain": "\"Ilẹ̀ ti ṣú\" = it is dark. Tan fìtílà = light the lantern.",
        "explainFr": "« Ilẹ̀ ti ṣú » = il fait nuit. Tan fìtílà = allume la lanterne.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Ilẹ̀ ti ṣú. Tan fìtílà."
        }
      },
      {
        "id": "yo-s1b5-q10",
        "type": "multiple-choice",
        "question": "What does \"Ẹ káalẹ́\" mean?",
        "questionFr": "Que veut dire « Ẹ káalẹ́ » ?",
        "correctAnswer": "Good evening (late)",
        "options": [
          "Good evening",
          "My friend",
          "Good evening (late)",
          "Evening"
        ],
        "correctAnswerFr": "Bonsoir (tard)",
        "optionsFr": [
          "Bonsoir",
          "Mon ami",
          "Bonsoir (tard)",
          "Soir"
        ],
        "explain": "\"Ẹ káalẹ́\" is said later at night, after about 7 pm.",
        "explainFr": "« Ẹ káalẹ́ » se dit plus tard le soir, après 19 h environ."
      },
      {
        "id": "yo-s1b5-q11",
        "type": "multiple-choice",
        "question": "Do what Túndé says: \"Dìde! Ẹ jẹ́ ká lọ.\"",
        "questionFr": "Fais ce que dit Túndé : « Dìde! Ẹ jẹ́ ká lọ. »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring the kola"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte la kola"
        ],
        "explain": "\"Dìde\" = stand up. \"Ẹ jẹ́ ká lọ\" = let us go.",
        "explainFr": "« Dìde » = lève-toi. « Ẹ jẹ́ ká lọ » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Dìde! Ẹ jẹ́ ká lọ.",
          "npc": "ugo",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "yo-s1b5-q12",
        "type": "multiple-choice",
        "question": "What does \"Ó di ọ̀la\" mean?",
        "questionFr": "Que veut dire « Ó di ọ̀la » ?",
        "correctAnswer": "See you tomorrow",
        "options": [
          "Day",
          "Yesterday",
          "See you tomorrow",
          "See you later"
        ],
        "correctAnswerFr": "À demain",
        "optionsFr": [
          "Jour",
          "Hier",
          "À demain",
          "À plus tard"
        ],
        "explain": "\"Ó di ọ̀la\" = See you tomorrow.",
        "explainFr": "« Ó di ọ̀la » = À demain."
      },
      {
        "id": "yo-s1b5-q13",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kúùrọ̀lẹ́\" mean?",
        "questionFr": "Que veut dire « Ẹ kúùrọ̀lẹ́ » ?",
        "correctAnswer": "Good evening",
        "options": [
          "Good evening (late)",
          "Evening",
          "Good evening",
          "Sleep well"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Bonsoir (tard)",
          "Soir",
          "Bonsoir",
          "Dors bien"
        ],
        "explain": "\"Ẹ kúùrọ̀lẹ́\" = Good evening.",
        "explainFr": "« Ẹ kúùrọ̀lẹ́ » = Bonsoir."
      },
      {
        "id": "yo-s1b5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome back\" in Yoruba?",
        "questionFr": "Comment dit-on « Bon retour » en yoruba ?",
        "correctAnswer": "Káàbọ̀",
        "options": [
          "Ẹ káàsán",
          "Ọ̀sán",
          "Ẹ kú iṣẹ́",
          "Káàbọ̀"
        ],
        "explain": "\"Káàbọ̀\" answers \"Mo dé\" (to a friend; to an elder: \"Ẹ kú àbọ̀\").",
        "explainFr": "« Káàbọ̀ » répond à « Mo dé » (à un ami ; à un ancien : « Ẹ kú àbọ̀ »)."
      },
      {
        "id": "yo-s1b5-q15",
        "type": "multiple-choice",
        "question": "What does \"Ẹ káàsán\" mean?",
        "questionFr": "Que veut dire « Ẹ káàsán » ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Good afternoon",
          "Work",
          "Afternoon",
          "I am back"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Bon après-midi",
          "Travail",
          "Après-midi",
          "Je suis rentré"
        ],
        "explain": "\"Ẹ káàsán\" = Good afternoon.",
        "explainFr": "« Ẹ káàsán » = Bon après-midi."
      },
      {
        "id": "yo-s1b5-q16",
        "type": "multiple-choice",
        "question": "What does \"Alẹ́\" mean?",
        "questionFr": "Que veut dire « Alẹ́ » ?",
        "correctAnswer": "Night",
        "options": [
          "Night",
          "Evening",
          "Good night",
          "My friend"
        ],
        "correctAnswerFr": "Nuit",
        "optionsFr": [
          "Nuit",
          "Soir",
          "Bonne nuit",
          "Mon ami"
        ],
        "explain": "\"Alẹ́\" = Night.",
        "explainFr": "« Alẹ́ » = Nuit."
      },
      {
        "id": "yo-s1b5-q17",
        "type": "multiple-choice",
        "question": "Do what Olóyè Àjàyí says: \"Ẹ káàárọ̀, ọmọ mi. Jókòó.\"",
        "questionFr": "Fais ce que dit Olóyè Àjàyí : « Ẹ káàárọ̀, ọmọ mi. Jókòó. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "The chief greets you and says \"Jókòó\" = sit down.",
        "explainFr": "Le chef te salue et dit « Jókòó » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Ẹ káàárọ̀, ọmọ mi. Jókòó.",
          "npc": "elder"
        }
      },
      {
        "id": "yo-s1b5-q18",
        "type": "multiple-choice",
        "question": "What does \"Mo jí dáadáa\" mean?",
        "questionFr": "Que veut dire « Mo jí dáadáa » ?",
        "correctAnswer": "I woke up well",
        "options": [
          "I woke up well",
          "Morning",
          "No",
          "Good morning (to a friend)"
        ],
        "correctAnswerFr": "Je me suis bien réveillé",
        "optionsFr": [
          "Je me suis bien réveillé",
          "Matin",
          "Non",
          "Bonjour (à un ami)"
        ],
        "explain": "\"Mo jí dáadáa\" = I woke up well.",
        "explainFr": "« Mo jí dáadáa » = Je me suis bien réveillé."
      },
      {
        "id": "yo-s1b5-q19",
        "type": "multiple-choice",
        "question": "What does \"Iṣẹ́\" mean?",
        "questionFr": "Que veut dire « Iṣẹ́ » ?",
        "correctAnswer": "Work",
        "options": [
          "Welcome back",
          "Afternoon",
          "Sun",
          "Work"
        ],
        "correctAnswerFr": "Travail",
        "optionsFr": [
          "Bon retour",
          "Après-midi",
          "Soleil",
          "Travail"
        ],
        "explain": "\"Iṣẹ́\" = Work.",
        "explainFr": "« Iṣẹ́ » = Travail."
      },
      {
        "id": "yo-s1b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Àárọ̀\" mean?",
        "questionFr": "Que veut dire « Àárọ̀ » ?",
        "correctAnswer": "Morning",
        "options": [
          "Good morning (to a friend)",
          "I woke up well",
          "Morning",
          "No"
        ],
        "correctAnswerFr": "Matin",
        "optionsFr": [
          "Bonjour (à un ami)",
          "Je me suis bien réveillé",
          "Matin",
          "Non"
        ],
        "explain": "\"Àárọ̀\" = Morning.",
        "explainFr": "« Àárọ̀ » = Matin."
      }
    ]
  },
  {
    "id": "yo-s1b-6",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ọjọ́ kan: a day of greetings",
    "titleFr": "Ọjọ́ kan : une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning. Túndé is up early. What does he say?",
        "questionFr": "Le matin. Túndé est debout tôt. Que dit-il ?",
        "correctAnswer": "Good morning! Did you wake up well?",
        "options": [
          "Good morning! Did you wake up well?",
          "Good night! Sleep well.",
          "Welcome back!",
          "See you tomorrow!"
        ],
        "correctAnswerFr": "Bonjour ! Tu t'es bien réveillé ?",
        "optionsFr": [
          "Bonjour ! Tu t'es bien réveillé ?",
          "Bonne nuit ! Dors bien.",
          "Bon retour !",
          "À demain !"
        ],
        "talk": {
          "who": "ugo",
          "line": "Káàárọ̀! Ṣé o jí dáadáa?",
          "wave": true,
          "reply": "Mo jí dáadáa!"
        }
      },
      {
        "id": "yo-s1b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Rárá\" mean?",
        "questionFr": "Que veut dire « Rárá » ?",
        "correctAnswer": "No",
        "options": [
          "Good morning (polite)",
          "No",
          "Morning",
          "Yes"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Bonjour (poli)",
          "Non",
          "Matin",
          "Oui"
        ],
        "explain": "\"Rárá\" = No.",
        "explainFr": "« Rárá » = Non."
      },
      {
        "id": "yo-s1b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Ẹ káalẹ́\" mean?",
        "questionFr": "Que veut dire « Ẹ káalẹ́ » ?",
        "correctAnswer": "Good evening (late)",
        "options": [
          "Good evening",
          "My friend",
          "Good evening (late)",
          "Evening"
        ],
        "correctAnswerFr": "Bonsoir (tard)",
        "optionsFr": [
          "Bonsoir",
          "Mon ami",
          "Bonsoir (tard)",
          "Soir"
        ],
        "explain": "\"Ẹ káalẹ́\" is said later at night, after about 7 pm.",
        "explainFr": "« Ẹ káalẹ́ » se dit plus tard le soir, après 19 h environ."
      },
      {
        "id": "yo-s1b6-q4",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Put out the lantern",
        "options": [
          "Close the door",
          "Put out the lantern"
        ],
        "correctAnswerFr": "Éteindre la lanterne",
        "optionsFr": [
          "Fermer la porte",
          "Éteindre la lanterne"
        ],
        "explain": "Day has broken: put out the lantern.",
        "explainFr": "Le jour s'est levé : éteins la lanterne.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Ilẹ̀ ti mọ́. Pa fìtílà."
        }
      },
      {
        "id": "yo-s1b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Yoruba?",
        "questionFr": "Comment dit-on « Nuit » en yoruba ?",
        "correctAnswer": "Alẹ́",
        "options": [
          "Ìrọ̀lẹ́",
          "Alẹ́",
          "Ẹ káalẹ́",
          "Ẹ kúùrọ̀lẹ́"
        ],
        "explain": "\"Alẹ́\" = Night.",
        "explainFr": "« Alẹ́ » = Nuit."
      },
      {
        "id": "yo-s1b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Alẹ́\" mean?",
        "questionFr": "Que veut dire « Alẹ́ » ?",
        "correctAnswer": "Night",
        "options": [
          "Night",
          "Evening",
          "Good night",
          "My friend"
        ],
        "correctAnswerFr": "Nuit",
        "optionsFr": [
          "Nuit",
          "Soir",
          "Bonne nuit",
          "Mon ami"
        ],
        "explain": "\"Alẹ́\" = Night.",
        "explainFr": "« Alẹ́ » = Nuit."
      },
      {
        "id": "yo-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Olóyè Àjàyí says: \"Ẹ kú iṣẹ́! Gbé omi wá, jọ̀ọ́.\"",
        "questionFr": "Fais ce que dit Olóyè Àjàyí : « Ẹ kú iṣẹ́! Gbé omi wá, jọ̀ọ́. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "The chief is working in the heat and asks for water.",
        "explainFr": "Le chef travaille sous la chaleur et demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Ẹ kú iṣẹ́! Gbé omi wá, jọ̀ọ́.",
          "npc": "elder"
        }
      },
      {
        "id": "yo-s1b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Sùn dáadáa\" mean?",
        "questionFr": "Que veut dire « Sùn dáadáa » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Sleep well",
          "Evening",
          "My friend",
          "Good evening (late)"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Dors bien",
          "Soir",
          "Mon ami",
          "Bonsoir (tard)"
        ],
        "explain": "\"Sùn dáadáa\" = Sleep well.",
        "explainFr": "« Sùn dáadáa » = Dors bien."
      },
      {
        "id": "yo-s1b6-q9",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Òní",
        "options": [
          "Òní",
          "Ọ̀la",
          "Àná",
          "Ọ̀sẹ̀"
        ]
      },
      {
        "id": "yo-s1b6-q10",
        "type": "multiple-choice",
        "question": "Bísí comes home: \"Mo dé!\" She is your friend. What do you say?",
        "questionFr": "Bísí rentre : « Mo dé ! » C'est ton amie. Que dis-tu ?",
        "correctAnswer": "Káàbọ̀",
        "options": [
          "Káàbọ̀",
          "Ẹ kú àbọ̀, sà",
          "Ó dàárọ̀",
          "Ẹ káalẹ́"
        ],
        "talk": {
          "who": "ada",
          "line": "Mo dé!",
          "wave": true,
          "reply": "Ẹ ṣé!"
        }
      },
      {
        "id": "yo-s1b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Good evening\" in Yoruba?",
        "questionFr": "Comment dit-on « Bonsoir » en yoruba ?",
        "correctAnswer": "Ẹ kúùrọ̀lẹ́",
        "options": [
          "Ìrọ̀lẹ́",
          "Ẹ kúùrọ̀lẹ́",
          "Ó dàárọ̀",
          "Alẹ́"
        ],
        "explain": "\"Ẹ kúùrọ̀lẹ́\" = Good evening.",
        "explainFr": "« Ẹ kúùrọ̀lẹ́ » = Bonsoir."
      },
      {
        "id": "yo-s1b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Ọ̀la\" mean?",
        "questionFr": "Que veut dire « Ọ̀la » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "See you later",
          "Week",
          "Today",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "À plus tard",
          "Semaine",
          "Aujourd'hui",
          "Demain"
        ],
        "explain": "\"Ọ̀la\" = Tomorrow.",
        "explainFr": "« Ọ̀la » = Demain."
      },
      {
        "id": "yo-s1b6-q13",
        "type": "multiple-choice",
        "question": "6 pm: the chief walks by.",
        "questionFr": "18 h : le chef passe.",
        "correctAnswer": "Ẹ kúùrọ̀lẹ́",
        "options": [
          "Ẹ káàárọ̀",
          "Ẹ káàsán",
          "Ẹ kúùrọ̀lẹ́",
          "Ó dàárọ̀"
        ],
        "talk": {
          "who": "elder",
          "line": "Ọmọ mi!",
          "wave": true
        }
      },
      {
        "id": "yo-s1b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am back\" in Yoruba?",
        "questionFr": "Comment dit-on « Je suis rentré » en yoruba ?",
        "correctAnswer": "Mo dé",
        "options": [
          "Ẹ káàsán",
          "Iṣẹ́",
          "Oòrùn",
          "Mo dé"
        ],
        "explain": "\"Mo dé\" = I have arrived, I am back home.",
        "explainFr": "« Mo dé » = je suis arrivé, je suis rentré."
      },
      {
        "id": "yo-s1b6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Yoruba?",
        "questionFr": "Comment dit-on « Soir » en yoruba ?",
        "correctAnswer": "Ìrọ̀lẹ́",
        "options": [
          "Alẹ́",
          "Ó dàárọ̀",
          "Ìrọ̀lẹ́",
          "Ẹ káalẹ́"
        ],
        "explain": "\"Ìrọ̀lẹ́\" = Evening.",
        "explainFr": "« Ìrọ̀lẹ́ » = Soir."
      },
      {
        "id": "yo-s1b6-q16",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Light the lantern",
        "options": [
          "Open the door",
          "Light the lantern"
        ],
        "correctAnswerFr": "Allumer la lanterne",
        "optionsFr": [
          "Ouvrir la porte",
          "Allumer la lanterne"
        ],
        "explain": "It is dark: light the lantern.",
        "explainFr": "Il fait nuit : allume la lanterne.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Ilẹ̀ ti ṣú. Tan fìtílà."
        }
      },
      {
        "id": "yo-s1b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"See you later\" in Yoruba?",
        "questionFr": "Comment dit-on « À plus tard » en yoruba ?",
        "correctAnswer": "Ó dìgbà",
        "options": [
          "Òní",
          "Àná",
          "Ó dìgbà",
          "Ọjọ́"
        ],
        "explain": "\"Ó dìgbà\" = until (another) time.",
        "explainFr": "« Ó dìgbà » = jusqu'à une autre fois."
      },
      {
        "id": "yo-s1b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Sleep well\" in Yoruba?",
        "questionFr": "Comment dit-on « Dors bien » en yoruba ?",
        "correctAnswer": "Sùn dáadáa",
        "options": [
          "Ẹ kúùrọ̀lẹ́",
          "Ọ̀rẹ́ mi",
          "Sùn dáadáa",
          "Ó dàárọ̀"
        ],
        "explain": "\"Sùn dáadáa\" = Sleep well.",
        "explainFr": "« Sùn dáadáa » = Dors bien."
      },
      {
        "id": "yo-s1b6-q19",
        "type": "multiple-choice",
        "question": "Túndé goes home. What does he say?",
        "questionFr": "Túndé rentre. Que dit-il ?",
        "correctAnswer": "Good night, see you tomorrow",
        "options": [
          "Good night, see you tomorrow",
          "Good morning, my friend",
          "Welcome back",
          "Well done at work"
        ],
        "correctAnswerFr": "Bonne nuit, à demain",
        "optionsFr": [
          "Bonne nuit, à demain",
          "Bonjour, mon ami",
          "Bon retour",
          "Bon travail"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ó dàárọ̀! Ó di ọ̀la.",
          "wave": true,
          "reply": "Ó di ọ̀la!"
        }
      },
      {
        "id": "yo-s1b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Iṣẹ́\" mean?",
        "questionFr": "Que veut dire « Iṣẹ́ » ?",
        "correctAnswer": "Work",
        "options": [
          "Welcome back",
          "Afternoon",
          "Sun",
          "Work"
        ],
        "correctAnswerFr": "Travail",
        "optionsFr": [
          "Bon retour",
          "Après-midi",
          "Soleil",
          "Travail"
        ],
        "explain": "\"Iṣẹ́\" = Work.",
        "explainFr": "« Iṣẹ́ » = Travail."
      }
    ]
  },
  {
    "id": "yo-s1b-7",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Ìdánwò ìkíni: the chief's greetings test",
    "titleFr": "Ìdánwò ìkíni : l'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1b7-q1",
        "type": "multiple-choice",
        "question": "The chief tests your greetings. It is morning. What do you say to him?",
        "questionFr": "Le chef teste tes salutations. C'est le matin. Que lui dis-tu ?",
        "correctAnswer": "Ẹ káàárọ̀, sà",
        "options": [
          "Ẹ káàárọ̀, sà",
          "Káàárọ̀",
          "Ó dàárọ̀",
          "Ẹ káalẹ́"
        ],
        "explain": "To an elder in the morning: Ẹ káàárọ̀ + sà (sir).",
        "explainFr": "À un ancien le matin : Ẹ káàárọ̀ + sà (monsieur).",
        "talk": {
          "who": "elder",
          "line": "Ọmọ mi, kí ni à ń sọ ní àárọ̀?",
          "reply": "Ó dáa!"
        }
      },
      {
        "id": "yo-s1b7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Yoruba?",
        "questionFr": "Comment dit-on « Matin » en yoruba ?",
        "correctAnswer": "Àárọ̀",
        "options": [
          "Bẹ́ẹ̀ ni",
          "Ẹ káàárọ̀",
          "Àárọ̀",
          "Káàárọ̀"
        ],
        "explain": "\"Àárọ̀\" = Morning.",
        "explainFr": "« Àárọ̀ » = Matin."
      },
      {
        "id": "yo-s1b7-m2",
        "type": "multiple-choice",
        "question": "What does \"Rárá\" mean?",
        "questionFr": "Que veut dire « Rárá » ?",
        "correctAnswer": "No",
        "options": [
          "Good morning (polite)",
          "No",
          "Morning",
          "Yes"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Bonjour (poli)",
          "Non",
          "Matin",
          "Oui"
        ],
        "explain": "\"Rárá\" = No.",
        "explainFr": "« Rárá » = Non."
      },
      {
        "id": "yo-s1b7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Work\" in Yoruba?",
        "questionFr": "Comment dit-on « Travail » en yoruba ?",
        "correctAnswer": "Iṣẹ́",
        "options": [
          "Káàbọ̀",
          "Iṣẹ́",
          "Ẹ káàsán",
          "Oòrùn"
        ],
        "explain": "\"Iṣẹ́\" = Work.",
        "explainFr": "« Iṣẹ́ » = Travail."
      },
      {
        "id": "yo-s1b7-m4",
        "type": "multiple-choice",
        "question": "Do what Olóyè Àjàyí says: \"Ẹ kú iṣẹ́! Gbé omi wá, jọ̀ọ́.\"",
        "questionFr": "Fais ce que dit Olóyè Àjàyí : « Ẹ kú iṣẹ́! Gbé omi wá, jọ̀ọ́. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "The chief is working in the heat and asks for water.",
        "explainFr": "Le chef travaille sous la chaleur et demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Ẹ kú iṣẹ́! Gbé omi wá, jọ̀ọ́.",
          "npc": "elder"
        }
      },
      {
        "id": "yo-s1b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Ọ̀la\" mean?",
        "questionFr": "Que veut dire « Ọ̀la » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "See you later",
          "Week",
          "Today",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "À plus tard",
          "Semaine",
          "Aujourd'hui",
          "Demain"
        ],
        "explain": "\"Ọ̀la\" = Tomorrow.",
        "explainFr": "« Ọ̀la » = Demain."
      },
      {
        "id": "yo-s1b7-m6",
        "type": "type-answer",
        "question": "Type \"Evening\" in Yoruba",
        "questionFr": "Écris « Soir » en yoruba",
        "correctAnswer": "Ìrọ̀lẹ́",
        "explain": "\"Ìrọ̀lẹ́\" = Evening.",
        "explainFr": "« Ìrọ̀lẹ́ » = Soir."
      },
      {
        "id": "yo-s1b7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Yoruba?",
        "questionFr": "Comment dit-on « Nuit » en yoruba ?",
        "correctAnswer": "Alẹ́",
        "options": [
          "Ìrọ̀lẹ́",
          "Alẹ́",
          "Ẹ káalẹ́",
          "Ẹ kúùrọ̀lẹ́"
        ],
        "explain": "\"Alẹ́\" = Night.",
        "explainFr": "« Alẹ́ » = Nuit."
      },
      {
        "id": "yo-s1b7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"See you tomorrow\" in Yoruba?",
        "questionFr": "Comment dit-on « À demain » en yoruba ?",
        "correctAnswer": "Ó di ọ̀la",
        "options": [
          "Ó dìgbà",
          "Ọ̀sẹ̀",
          "Ọjọ́",
          "Ó di ọ̀la"
        ],
        "explain": "\"Ó di ọ̀la\" = See you tomorrow.",
        "explainFr": "« Ó di ọ̀la » = À demain."
      },
      {
        "id": "yo-s1b7-m9",
        "type": "multiple-choice",
        "question": "What does \"Ẹ káàárọ̀\" mean?",
        "questionFr": "Que veut dire « Ẹ káàárọ̀ » ?",
        "correctAnswer": "Good morning (polite)",
        "options": [
          "Did you wake up well?",
          "Morning",
          "I woke up well",
          "Good morning (polite)"
        ],
        "correctAnswerFr": "Bonjour (poli)",
        "optionsFr": [
          "Tu t'es bien réveillé ?",
          "Matin",
          "Je me suis bien réveillé",
          "Bonjour (poli)"
        ],
        "explain": "\"Ẹ káàárọ̀\" = good morning, to an elder or a stranger.",
        "explainFr": "« Ẹ káàárọ̀ » = bonjour, à un ancien ou un inconnu."
      },
      {
        "id": "yo-s1b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Iṣẹ́\" mean?",
        "questionFr": "Que veut dire « Iṣẹ́ » ?",
        "correctAnswer": "Work",
        "options": [
          "Welcome back",
          "Afternoon",
          "Sun",
          "Work"
        ],
        "correctAnswerFr": "Travail",
        "optionsFr": [
          "Bon retour",
          "Après-midi",
          "Soleil",
          "Travail"
        ],
        "explain": "\"Iṣẹ́\" = Work.",
        "explainFr": "« Iṣẹ́ » = Travail."
      },
      {
        "id": "yo-s1b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Sleep well\" in Yoruba?",
        "questionFr": "Comment dit-on « Dors bien » en yoruba ?",
        "correctAnswer": "Sùn dáadáa",
        "options": [
          "Ẹ kúùrọ̀lẹ́",
          "Ọ̀rẹ́ mi",
          "Sùn dáadáa",
          "Ó dàárọ̀"
        ],
        "explain": "\"Sùn dáadáa\" = Sleep well.",
        "explainFr": "« Sùn dáadáa » = Dors bien."
      },
      {
        "id": "yo-s1b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Yoruba?",
        "questionFr": "Comment dit-on « Bon après-midi » en yoruba ?",
        "correctAnswer": "Ẹ káàsán",
        "options": [
          "Ẹ káàsán",
          "Oòrùn",
          "Iṣẹ́",
          "Ọ̀sán"
        ],
        "explain": "\"Ẹ káàsán\" = Good afternoon.",
        "explainFr": "« Ẹ káàsán » = Bon après-midi."
      },
      {
        "id": "yo-s1b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"I woke up well\" in Yoruba?",
        "questionFr": "Comment dit-on « Je me suis bien réveillé » en yoruba ?",
        "correctAnswer": "Mo jí dáadáa",
        "options": [
          "Ẹ káàárọ̀",
          "Bẹ́ẹ̀ ni",
          "Mo jí dáadáa",
          "Ṣé o jí dáadáa?"
        ],
        "explain": "\"Mo jí dáadáa\" = I woke up well.",
        "explainFr": "« Mo jí dáadáa » = Je me suis bien réveillé."
      },
      {
        "id": "yo-s1b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome back\" in Yoruba?",
        "questionFr": "Comment dit-on « Bon retour » en yoruba ?",
        "correctAnswer": "Káàbọ̀",
        "options": [
          "Ẹ káàsán",
          "Ọ̀sán",
          "Ẹ kú iṣẹ́",
          "Káàbọ̀"
        ],
        "explain": "\"Káàbọ̀\" answers \"Mo dé\" (to a friend; to an elder: \"Ẹ kú àbọ̀\").",
        "explainFr": "« Káàbọ̀ » répond à « Mo dé » (à un ami ; à un ancien : « Ẹ kú àbọ̀ »)."
      },
      {
        "id": "yo-s1b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Week\" in Yoruba?",
        "questionFr": "Comment dit-on « Semaine » en yoruba ?",
        "correctAnswer": "Ọ̀sẹ̀",
        "options": [
          "Àná",
          "Ọ̀sẹ̀",
          "Ó di ọ̀la",
          "Ó dìgbà"
        ],
        "explain": "\"Ọ̀sẹ̀\" = Week.",
        "explainFr": "« Ọ̀sẹ̀ » = Semaine."
      },
      {
        "id": "yo-s1b7-m16",
        "type": "multiple-choice",
        "question": "What does \"Àná\" mean?",
        "questionFr": "Que veut dire « Àná » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Day",
          "Today",
          "Week",
          "Yesterday"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Jour",
          "Aujourd'hui",
          "Semaine",
          "Hier"
        ],
        "explain": "\"Àná\" = Yesterday.",
        "explainFr": "« Àná » = Hier."
      },
      {
        "id": "yo-s1b7-m17",
        "type": "multiple-choice",
        "question": "Bísí asks you to do something. Tap it in her room.",
        "questionFr": "Bísí te demande quelque chose. Touche-le dans sa chambre.",
        "correctAnswer": "Put out the lantern",
        "options": [
          "Close the door",
          "Put out the lantern"
        ],
        "correctAnswerFr": "Éteindre la lanterne",
        "optionsFr": [
          "Fermer la porte",
          "Éteindre la lanterne"
        ],
        "explain": "Day has broken: put out the lantern.",
        "explainFr": "Le jour s'est levé : éteins la lanterne.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Ilẹ̀ ti mọ́. Pa fìtílà."
        }
      },
      {
        "id": "yo-s1b7-m18",
        "type": "multiple-choice",
        "question": "What does \"Sùn dáadáa\" mean?",
        "questionFr": "Que veut dire « Sùn dáadáa » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Sleep well",
          "Evening",
          "My friend",
          "Good evening (late)"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Dors bien",
          "Soir",
          "Mon ami",
          "Bonsoir (tard)"
        ],
        "explain": "\"Sùn dáadáa\" = Sleep well.",
        "explainFr": "« Sùn dáadáa » = Dors bien."
      },
      {
        "id": "yo-s1b7-q20",
        "type": "multiple-choice",
        "question": "The chief is proud of you. What does he call you?",
        "questionFr": "Le chef est fier de toi. Comment t'appelle-t-il ?",
        "correctAnswer": "A child who knows how to greet",
        "options": [
          "A child who knows how to greet",
          "A lazy child",
          "A stranger",
          "A trader"
        ],
        "correctAnswerFr": "Un enfant qui sait saluer",
        "optionsFr": [
          "Un enfant qui sait saluer",
          "Un enfant paresseux",
          "Un étranger",
          "Un commerçant"
        ],
        "explain": "\"Ọmọ tó mọ ìkíni\" = a child who knows greetings: the best praise in a Yoruba town.",
        "explainFr": "« Ọmọ tó mọ ìkíni » = un enfant qui sait saluer : le plus beau compliment en ville.",
        "talk": {
          "who": "elder",
          "line": "Ọmọ tó mọ ìkíni ni ọ́!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "yo-s1c-1",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ẹ àti ìwọ: polite and friendly",
    "titleFr": "Ẹ àti ìwọ : poli et familier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1c1-q1",
        "type": "multiple-choice",
        "question": "Who do you greet with \"Ẹ káàárọ̀\"?",
        "questionFr": "Qui salues-tu avec « Ẹ káàárọ̀ » ?",
        "correctAnswer": "An elder or a stranger",
        "options": [
          "An elder or a stranger",
          "Only your little brother",
          "Nobody, it is rude",
          "Only animals"
        ],
        "correctAnswerFr": "Un ancien ou un inconnu",
        "optionsFr": [
          "Un ancien ou un inconnu",
          "Seulement ton petit frère",
          "Personne, c'est impoli",
          "Seulement les animaux"
        ],
        "explain": "In Yoruba, respect is in the words: \"Ẹ\" for elders and strangers, no \"Ẹ\" for friends.",
        "explainFr": "En yoruba, le respect est dans les mots : « Ẹ » pour les anciens et les inconnus, pas de « Ẹ » entre amis."
      },
      {
        "id": "yo-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ẹ ṣé\" mean?",
        "questionFr": "Que veut dire « Ẹ ṣé » ?",
        "correctAnswer": "Thank you (polite)",
        "options": [
          "Thank you (polite)",
          "Sorry (polite)",
          "Please (polite)",
          "You (polite)"
        ],
        "correctAnswerFr": "Merci (poli)",
        "optionsFr": [
          "Merci (poli)",
          "Pardon (poli)",
          "S'il vous plaît",
          "Vous"
        ],
        "explain": "\"Ẹ ṣé\" = Thank you (polite).",
        "explainFr": "« Ẹ ṣé » = Merci (poli)."
      },
      {
        "id": "yo-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"O ṣé\" mean?",
        "questionFr": "Que veut dire « O ṣé » ?",
        "correctAnswer": "Thank you (to a friend)",
        "options": [
          "Thank you (to a friend)",
          "Thank you (polite)",
          "Sorry (to a friend)",
          "You (to a friend)"
        ],
        "correctAnswerFr": "Merci (à un ami)",
        "optionsFr": [
          "Merci (à un ami)",
          "Merci (poli)",
          "Pardon (à un ami)",
          "Tu, toi"
        ],
        "explain": "\"O ṣé\" = Thank you (to a friend).",
        "explainFr": "« O ṣé » = Merci (à un ami)."
      },
      {
        "id": "yo-s1c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Ẹ jọ̀ọ́\" mean?",
        "questionFr": "Que veut dire « Ẹ jọ̀ọ́ » ?",
        "correctAnswer": "Please (polite)",
        "options": [
          "Sorry (polite)",
          "Thank you (polite)",
          "Please (polite)",
          "Sorry (to a friend)"
        ],
        "correctAnswerFr": "S'il vous plaît",
        "optionsFr": [
          "Pardon (poli)",
          "Merci (poli)",
          "S'il vous plaît",
          "Pardon (à un ami)"
        ],
        "explain": "\"Ẹ jọ̀ọ́\" = Please (polite).",
        "explainFr": "« Ẹ jọ̀ọ́ » = S'il vous plaît."
      },
      {
        "id": "yo-s1c1-q5",
        "type": "multiple-choice",
        "question": "Túndé gives you a mango. He is your friend. How do you thank him?",
        "questionFr": "Túndé te donne une mangue. C'est ton ami. Comment le remercies-tu ?",
        "correctAnswer": "O ṣé",
        "options": [
          "O ṣé",
          "Ẹ ṣé, sà",
          "Ẹ má bínú",
          "Ẹ kú iṣẹ́"
        ],
        "talk": {
          "who": "ugo",
          "line": "Gbà!",
          "wave": true,
          "reply": "Kò tọ́pẹ́!"
        }
      },
      {
        "id": "yo-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ẹ má bínú\" mean?",
        "questionFr": "Que veut dire « Ẹ má bínú » ?",
        "correctAnswer": "Sorry (polite)",
        "options": [
          "Sorry (polite)",
          "Thank you (polite)",
          "Please (polite)",
          "You (polite)"
        ],
        "correctAnswerFr": "Pardon (poli)",
        "optionsFr": [
          "Pardon (poli)",
          "Merci (poli)",
          "S'il vous plaît",
          "Vous"
        ],
        "explain": "\"Ẹ má bínú\" = Sorry (polite).",
        "explainFr": "« Ẹ má bínú » = Pardon (poli)."
      },
      {
        "id": "yo-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Má bínú\" mean?",
        "questionFr": "Que veut dire « Má bínú » ?",
        "correctAnswer": "Sorry (to a friend)",
        "options": [
          "Sorry (to a friend)",
          "Sorry (polite)",
          "Thank you (to a friend)",
          "Please (polite)"
        ],
        "correctAnswerFr": "Pardon (à un ami)",
        "optionsFr": [
          "Pardon (à un ami)",
          "Pardon (poli)",
          "Merci (à un ami)",
          "S'il vous plaît"
        ],
        "explain": "\"Má bínú\" = Sorry (to a friend).",
        "explainFr": "« Má bínú » = Pardon (à un ami)."
      },
      {
        "id": "yo-s1c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Ẹ\" mean?",
        "questionFr": "Que veut dire « Ẹ » ?",
        "correctAnswer": "You (polite)",
        "options": [
          "Sorry (polite)",
          "Please (polite)",
          "You (polite)",
          "You (to a friend)"
        ],
        "correctAnswerFr": "Vous",
        "optionsFr": [
          "Pardon (poli)",
          "S'il vous plaît",
          "Vous",
          "Tu, toi"
        ],
        "explain": "\"Ẹ\" = you, for elders, strangers and groups.",
        "explainFr": "« Ẹ » = vous, pour les anciens, les inconnus et les groupes."
      },
      {
        "id": "yo-s1c1-q9",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Ẹ jọ̀ọ́, gbé obì wá.\"",
        "questionFr": "Fais ce que dit Bísí : « Ẹ jọ̀ọ́, gbé obì wá. »",
        "correctAnswer": "Bring the kola",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Apporte la kola",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "\"Obì\" = kola nut, offered to welcome guests. Gbé ... wá = bring.",
        "explainFr": "« Obì » = noix de kola, offerte pour accueillir. Gbé ... wá = apporter.",
        "act": {
          "scene": "obi",
          "line": "Ẹ jọ̀ọ́, gbé obì wá.",
          "npc": "woman"
        }
      },
      {
        "id": "yo-s1c1-q10",
        "type": "multiple-choice",
        "question": "What does \"Ìwọ\" mean?",
        "questionFr": "Que veut dire « Ìwọ » ?",
        "correctAnswer": "You (to a friend)",
        "options": [
          "Thank you (to a friend)",
          "Thank you (polite)",
          "You (to a friend)",
          "Please (polite)"
        ],
        "correctAnswerFr": "Tu, toi",
        "optionsFr": [
          "Merci (à un ami)",
          "Merci (poli)",
          "Tu, toi",
          "S'il vous plaît"
        ],
        "explain": "\"Ìwọ\" (short form \"o\") = you, for friends and younger people.",
        "explainFr": "« Ìwọ » (forme courte « o ») = tu, pour les amis et les plus jeunes."
      },
      {
        "id": "yo-s1c1-q11",
        "type": "type-answer",
        "question": "Type \"Thank you (polite)\" in Yoruba",
        "questionFr": "Écris « Merci (poli) » en yoruba",
        "correctAnswer": "Ẹ ṣé",
        "explain": "\"Ẹ ṣé\" = Thank you (polite).",
        "explainFr": "« Ẹ ṣé » = Merci (poli)."
      },
      {
        "id": "yo-s1c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"You (polite)\" in Yoruba?",
        "questionFr": "Comment dit-on « Vous » en yoruba ?",
        "correctAnswer": "Ẹ",
        "options": [
          "O ṣé",
          "Ẹ má bínú",
          "Ẹ",
          "Ìwọ"
        ],
        "explain": "\"Ẹ\" = you, for elders, strangers and groups.",
        "explainFr": "« Ẹ » = vous, pour les anciens, les inconnus et les groupes."
      },
      {
        "id": "yo-s1c1-q13",
        "type": "multiple-choice",
        "question": "You step on the chief's foot. What do you say?",
        "questionFr": "Tu marches sur le pied du chef. Que dis-tu ?",
        "correctAnswer": "Ẹ má bínú, sà",
        "options": [
          "Ẹ má bínú, sà",
          "Má bínú",
          "O ṣé",
          "Káàbọ̀"
        ],
        "explain": "To an elder: \"Ẹ má bínú\" + \"sà\".",
        "explainFr": "À un ancien : « Ẹ má bínú » + « sà »."
      },
      {
        "id": "yo-s1c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you (to a friend)\" in Yoruba?",
        "questionFr": "Comment dit-on « Merci (à un ami) » en yoruba ?",
        "correctAnswer": "O ṣé",
        "options": [
          "O ṣé",
          "Ìwọ",
          "Má bínú",
          "Ẹ"
        ],
        "explain": "\"O ṣé\" = Thank you (to a friend).",
        "explainFr": "« O ṣé » = Merci (à un ami)."
      },
      {
        "id": "yo-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Please (polite)\" in Yoruba?",
        "questionFr": "Comment dit-on « S'il vous plaît » en yoruba ?",
        "correctAnswer": "Ẹ jọ̀ọ́",
        "options": [
          "Ẹ ṣé",
          "Ẹ",
          "Ẹ má bínú",
          "Ẹ jọ̀ọ́"
        ],
        "explain": "\"Ẹ jọ̀ọ́\" = Please (polite).",
        "explainFr": "« Ẹ jọ̀ọ́ » = S'il vous plaît."
      },
      {
        "id": "yo-s1c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you (polite)\" in Yoruba?",
        "questionFr": "Comment dit-on « Merci (poli) » en yoruba ?",
        "correctAnswer": "Ẹ ṣé",
        "options": [
          "Ìwọ",
          "Má bínú",
          "Ẹ ṣé",
          "Ẹ má bínú"
        ],
        "explain": "\"Ẹ ṣé\" = Thank you (polite).",
        "explainFr": "« Ẹ ṣé » = Merci (poli)."
      },
      {
        "id": "yo-s1c1-q17",
        "type": "multiple-choice",
        "question": "Do what Olóyè Àjàyí says: \"Jókòó, ọmọ mi.\"",
        "questionFr": "Fais ce que dit Olóyè Àjàyí : « Jókòó, ọmọ mi. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring the kola"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte la kola"
        ],
        "explain": "The chief says \"Jókòó\" (sit) to you: no \"Ẹ\", you are young.",
        "explainFr": "Le chef te dit « Jókòó » (assieds-toi) : pas de « Ẹ », tu es jeune.",
        "act": {
          "scene": "obi",
          "line": "Jókòó, ọmọ mi.",
          "npc": "elder"
        }
      },
      {
        "id": "yo-s1c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"You (to a friend)\" in Yoruba?",
        "questionFr": "Comment dit-on « Tu, toi » en yoruba ?",
        "correctAnswer": "Ìwọ",
        "options": [
          "Ẹ ṣé",
          "Ìwọ",
          "Má bínú",
          "Ẹ má bínú"
        ],
        "explain": "\"Ìwọ\" (short form \"o\") = you, for friends and younger people.",
        "explainFr": "« Ìwọ » (forme courte « o ») = tu, pour les amis et les plus jeunes."
      },
      {
        "id": "yo-s1c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry (to a friend)\" in Yoruba?",
        "questionFr": "Comment dit-on « Pardon (à un ami) » en yoruba ?",
        "correctAnswer": "Má bínú",
        "options": [
          "Ẹ jọ̀ọ́",
          "Ẹ ṣé",
          "Má bínú",
          "O ṣé"
        ],
        "explain": "\"Má bínú\" = Sorry (to a friend).",
        "explainFr": "« Má bínú » = Pardon (à un ami)."
      },
      {
        "id": "yo-s1c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry (polite)\" in Yoruba?",
        "questionFr": "Comment dit-on « Pardon (poli) » en yoruba ?",
        "correctAnswer": "Ẹ má bínú",
        "options": [
          "Ìwọ",
          "Ẹ",
          "O ṣé",
          "Ẹ má bínú"
        ],
        "explain": "\"Ẹ má bínú\" = Sorry (polite).",
        "explainFr": "« Ẹ má bínú » = Pardon (poli)."
      }
    ]
  },
  {
    "id": "yo-s1c-2",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ìkúnlẹ̀ àti ìdọ̀bálẹ̀: greeting elders",
    "titleFr": "Ìkúnlẹ̀ àti ìdọ̀bálẹ̀ : saluer les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1c2-q1",
        "type": "multiple-choice",
        "question": "Traditionally, how does a Yoruba boy greet an elder?",
        "questionFr": "Traditionnellement, comment un garçon yoruba salue-t-il un ancien ?",
        "correctAnswer": "He lies flat on the ground",
        "options": [
          "He lies flat on the ground",
          "He waves from far",
          "He shakes hands",
          "He says nothing"
        ],
        "correctAnswerFr": "Il se couche au sol",
        "optionsFr": [
          "Il se couche au sol",
          "Il fait signe de loin",
          "Il serre la main",
          "Il ne dit rien"
        ],
        "explain": "\"Ìdọ̀bálẹ̀\" = lying flat to greet an elder (\"meeting the earth\"). Many boys now just bow low.",
        "explainFr": "« Ìdọ̀bálẹ̀ » = se prosterner pour saluer un ancien. Beaucoup s'inclinent juste aujourd'hui."
      },
      {
        "id": "yo-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Ìkúnlẹ̀\" mean?",
        "questionFr": "Que veut dire « Ìkúnlẹ̀ » ?",
        "correctAnswer": "Kneeling to greet",
        "options": [
          "Sir",
          "Kneeling to greet",
          "Child",
          "Mother, madam"
        ],
        "correctAnswerFr": "S'agenouiller pour saluer",
        "optionsFr": [
          "Monsieur",
          "S'agenouiller pour saluer",
          "Enfant",
          "Mère, madame"
        ],
        "explain": "\"Ìkúnlẹ̀\" = Kneeling to greet.",
        "explainFr": "« Ìkúnlẹ̀ » = S'agenouiller pour saluer."
      },
      {
        "id": "yo-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ìdọ̀bálẹ̀\" mean?",
        "questionFr": "Que veut dire « Ìdọ̀bálẹ̀ » ?",
        "correctAnswer": "Lying flat to greet",
        "options": [
          "Mother, madam",
          "Lying flat to greet",
          "Sir",
          "Kneeling to greet"
        ],
        "correctAnswerFr": "Se prosterner pour saluer",
        "optionsFr": [
          "Mère, madame",
          "Se prosterner pour saluer",
          "Monsieur",
          "S'agenouiller pour saluer"
        ],
        "explain": "\"Ìdọ̀bálẹ̀\" = Lying flat to greet.",
        "explainFr": "« Ìdọ̀bálẹ̀ » = Se prosterner pour saluer."
      },
      {
        "id": "yo-s1c2-q4",
        "type": "multiple-choice",
        "question": "And how does a Yoruba girl greet an elder?",
        "questionFr": "Et comment une fille yoruba salue-t-elle un ancien ?",
        "correctAnswer": "She kneels",
        "options": [
          "She kneels",
          "She lies flat",
          "She claps",
          "She sings"
        ],
        "correctAnswerFr": "Elle s'agenouille",
        "optionsFr": [
          "Elle s'agenouille",
          "Elle se couche",
          "Elle applaudit",
          "Elle chante"
        ],
        "explain": "\"Ìkúnlẹ̀\" = kneeling to greet. Bísí goes down on her knees: \"Ẹ káàárọ̀, mà.\"",
        "explainFr": "« Ìkúnlẹ̀ » = s'agenouiller pour saluer. Bísí se met à genoux : « Ẹ káàárọ̀, mà. »"
      },
      {
        "id": "yo-s1c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Bàbá\" mean?",
        "questionFr": "Que veut dire « Bàbá » ?",
        "correctAnswer": "Father, sir",
        "options": [
          "Lying flat to greet",
          "Sir",
          "Father, sir",
          "Child"
        ],
        "correctAnswerFr": "Père, monsieur",
        "optionsFr": [
          "Se prosterner pour saluer",
          "Monsieur",
          "Père, monsieur",
          "Enfant"
        ],
        "explain": "\"Bàbá\" = Father, sir.",
        "explainFr": "« Bàbá » = Père, monsieur."
      },
      {
        "id": "yo-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Màmá\" mean?",
        "questionFr": "Que veut dire « Màmá » ?",
        "correctAnswer": "Mother, madam",
        "options": [
          "Madam",
          "Father, sir",
          "Mother, madam",
          "Sir"
        ],
        "correctAnswerFr": "Mère, madame",
        "optionsFr": [
          "Madame",
          "Père, monsieur",
          "Mère, madame",
          "Monsieur"
        ],
        "explain": "\"Màmá\" = Mother, madam.",
        "explainFr": "« Màmá » = Mère, madame."
      },
      {
        "id": "yo-s1c2-q7",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Dìde! Olóyè ti dé.\"",
        "questionFr": "Fais ce que dit Bísí : « Dìde! Olóyè ti dé. »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "When an elder arrives, stand up to greet him. \"Olóyè ti dé\" = the chief has come.",
        "explainFr": "Quand un ancien arrive, lève-toi pour le saluer. « Olóyè ti dé » = le chef est arrivé.",
        "act": {
          "scene": "obi",
          "line": "Dìde! Olóyè ti dé.",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "yo-s1c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Sà\" mean?",
        "questionFr": "Que veut dire « Sà » ?",
        "correctAnswer": "Sir",
        "options": [
          "Child",
          "Sir",
          "Madam",
          "Father, sir"
        ],
        "correctAnswerFr": "Monsieur",
        "optionsFr": [
          "Enfant",
          "Monsieur",
          "Madame",
          "Père, monsieur"
        ],
        "explain": "\"Sà\" = Sir.",
        "explainFr": "« Sà » = Monsieur."
      },
      {
        "id": "yo-s1c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Mà\" mean?",
        "questionFr": "Que veut dire « Mà » ?",
        "correctAnswer": "Madam",
        "options": [
          "Madam",
          "Lying flat to greet",
          "Father, sir",
          "Kneeling to greet"
        ],
        "correctAnswerFr": "Madame",
        "optionsFr": [
          "Madame",
          "Se prosterner pour saluer",
          "Père, monsieur",
          "S'agenouiller pour saluer"
        ],
        "explain": "\"Mà\" = Madam.",
        "explainFr": "« Mà » = Madame."
      },
      {
        "id": "yo-s1c2-q10",
        "type": "type-answer",
        "question": "Greet Màmá Bísí: good morning, madam (polite).",
        "questionFr": "Salue Màmá Bísí : bonjour, madame (poli).",
        "correctAnswer": "Ẹ káàárọ̀, mà",
        "talk": {
          "who": "ada",
          "line": "Màmá mi nìyí.",
          "reply": "Ẹ ṣé!"
        }
      },
      {
        "id": "yo-s1c2-q11",
        "type": "multiple-choice",
        "question": "What does \"Ọmọ\" mean?",
        "questionFr": "Que veut dire « Ọmọ » ?",
        "correctAnswer": "Child",
        "options": [
          "Madam",
          "Child",
          "Mother, madam",
          "Kneeling to greet"
        ],
        "correctAnswerFr": "Enfant",
        "optionsFr": [
          "Madame",
          "Enfant",
          "Mère, madame",
          "S'agenouiller pour saluer"
        ],
        "explain": "\"Ọmọ\" = Child.",
        "explainFr": "« Ọmọ » = Enfant."
      },
      {
        "id": "yo-s1c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Yoruba?",
        "questionFr": "Comment dit-on « Enfant » en yoruba ?",
        "correctAnswer": "Ọmọ",
        "options": [
          "Sà",
          "Ọmọ",
          "Màmá",
          "Mà"
        ],
        "explain": "\"Ọmọ\" = Child.",
        "explainFr": "« Ọmọ » = Enfant."
      },
      {
        "id": "yo-s1c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Yoruba?",
        "questionFr": "Comment dit-on « Père, monsieur » en yoruba ?",
        "correctAnswer": "Bàbá",
        "options": [
          "Ọmọ",
          "Bàbá",
          "Ìdọ̀bálẹ̀",
          "Màmá"
        ],
        "explain": "\"Bàbá\" = Father, sir.",
        "explainFr": "« Bàbá » = Père, monsieur."
      },
      {
        "id": "yo-s1c2-q14",
        "type": "multiple-choice",
        "question": "Why do Yoruba people greet elders this way?",
        "questionFr": "Pourquoi les Yoruba saluent-ils les anciens ainsi ?",
        "correctAnswer": "To show respect",
        "options": [
          "To show respect",
          "Because they are tired",
          "To ask for money",
          "It is a game"
        ],
        "correctAnswerFr": "Pour montrer le respect",
        "optionsFr": [
          "Pour montrer le respect",
          "Parce qu'ils sont fatigués",
          "Pour demander de l'argent",
          "C'est un jeu"
        ],
        "explain": "Respect for elders (ọ̀wọ̀) is at the heart of Yoruba manners.",
        "explainFr": "Le respect des anciens (ọ̀wọ̀) est au cœur des manières yoruba."
      },
      {
        "id": "yo-s1c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Kneeling to greet\" in Yoruba?",
        "questionFr": "Comment dit-on « S'agenouiller pour saluer » en yoruba ?",
        "correctAnswer": "Ìkúnlẹ̀",
        "options": [
          "Sà",
          "Ìkúnlẹ̀",
          "Ìdọ̀bálẹ̀",
          "Mà"
        ],
        "explain": "\"Ìkúnlẹ̀\" = Kneeling to greet.",
        "explainFr": "« Ìkúnlẹ̀ » = S'agenouiller pour saluer."
      },
      {
        "id": "yo-s1c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Lying flat to greet\" in Yoruba?",
        "questionFr": "Comment dit-on « Se prosterner pour saluer » en yoruba ?",
        "correctAnswer": "Ìdọ̀bálẹ̀",
        "options": [
          "Ìdọ̀bálẹ̀",
          "Sà",
          "Mà",
          "Ìkúnlẹ̀"
        ],
        "explain": "\"Ìdọ̀bálẹ̀\" = Lying flat to greet.",
        "explainFr": "« Ìdọ̀bálẹ̀ » = Se prosterner pour saluer."
      },
      {
        "id": "yo-s1c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Sir\" in Yoruba?",
        "questionFr": "Comment dit-on « Monsieur » en yoruba ?",
        "correctAnswer": "Sà",
        "options": [
          "Ìdọ̀bálẹ̀",
          "Ìkúnlẹ̀",
          "Sà",
          "Mà"
        ],
        "explain": "\"Sà\" = Sir.",
        "explainFr": "« Sà » = Monsieur."
      },
      {
        "id": "yo-s1c2-q18",
        "type": "multiple-choice",
        "question": "Do what Olóyè Àjàyí says: \"Wá síbí, ọmọ mi.\"",
        "questionFr": "Fais ce que dit Olóyè Àjàyí : « Wá síbí, ọmọ mi. »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring the kola"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte la kola"
        ],
        "explain": "The chief calls you over.",
        "explainFr": "Le chef t'appelle.",
        "act": {
          "scene": "obi",
          "line": "Wá síbí, ọmọ mi.",
          "npc": "elder"
        }
      },
      {
        "id": "yo-s1c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Mother, madam\" in Yoruba?",
        "questionFr": "Comment dit-on « Mère, madame » en yoruba ?",
        "correctAnswer": "Màmá",
        "options": [
          "Bàbá",
          "Mà",
          "Màmá",
          "Sà"
        ],
        "explain": "\"Màmá\" = Mother, madam.",
        "explainFr": "« Màmá » = Mère, madame."
      },
      {
        "id": "yo-s1c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Madam\" in Yoruba?",
        "questionFr": "Comment dit-on « Madame » en yoruba ?",
        "correctAnswer": "Mà",
        "options": [
          "Ìdọ̀bálẹ̀",
          "Bàbá",
          "Sà",
          "Mà"
        ],
        "explain": "\"Mà\" = Madam.",
        "explainFr": "« Mà » = Madame."
      }
    ]
  },
  {
    "id": "yo-s1c-3",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ẹ kú…: a greeting for every moment",
    "titleFr": "Ẹ kú… : une salutation pour chaque moment",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1c3-q1",
        "type": "multiple-choice",
        "question": "What do greetings that start with \"Ẹ kú\" do?",
        "questionFr": "À quoi servent les salutations qui commencent par « Ẹ kú » ?",
        "correctAnswer": "Greet someone in what they are doing",
        "options": [
          "Greet someone in what they are doing",
          "Say goodbye forever",
          "Ask for food",
          "Count to ten"
        ],
        "correctAnswerFr": "Saluer quelqu'un dans ce qu'il fait",
        "optionsFr": [
          "Saluer quelqu'un dans ce qu'il fait",
          "Dire adieu",
          "Demander à manger",
          "Compter jusqu'à dix"
        ],
        "explain": "\"Ẹ kú\" + the moment: work, home, sitting, a festival. There is one for almost everything!",
        "explainFr": "« Ẹ kú » + le moment : travail, maison, assis, fête. Il y en a pour presque tout !"
      },
      {
        "id": "yo-s1c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú iṣẹ́\" mean?",
        "questionFr": "Que veut dire « Ẹ kú iṣẹ́ » ?",
        "correctAnswer": "Well done at work",
        "options": [
          "Greetings as you sit",
          "Well done at work",
          "Long time no see",
          "Congratulations"
        ],
        "correctAnswerFr": "Bon travail",
        "optionsFr": [
          "Salut, vous qui êtes assis",
          "Bon travail",
          "Ça fait longtemps",
          "Félicitations"
        ],
        "explain": "\"Ẹ kú iṣẹ́\" = Well done at work.",
        "explainFr": "« Ẹ kú iṣẹ́ » = Bon travail."
      },
      {
        "id": "yo-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú ilé\" mean?",
        "questionFr": "Que veut dire « Ẹ kú ilé » ?",
        "correctAnswer": "Greetings to all at home",
        "options": [
          "Greetings as you sit",
          "Greetings to all at home",
          "Congratulations",
          "Well done at work"
        ],
        "correctAnswerFr": "Salut à tous à la maison",
        "optionsFr": [
          "Salut, vous qui êtes assis",
          "Salut à tous à la maison",
          "Félicitations",
          "Bon travail"
        ],
        "explain": "\"Ẹ kú ilé\" = said as you arrive at someone's home.",
        "explainFr": "« Ẹ kú ilé » = se dit en arrivant chez quelqu'un."
      },
      {
        "id": "yo-s1c3-q4",
        "type": "multiple-choice",
        "question": "You arrive at Bísí's home. Her family is inside. What do you call out?",
        "questionFr": "Tu arrives chez Bísí. Sa famille est à l'intérieur. Que dis-tu ?",
        "correctAnswer": "Ẹ kú ilé o!",
        "options": [
          "Ẹ kú ilé o!",
          "Ẹ kú iṣẹ́!",
          "Ó dàárọ̀!",
          "Mo lọ!"
        ],
        "explain": "\"Ẹ kú ilé\" as you arrive; they answer \"Ẹ wọlé!\" = come in!",
        "explainFr": "« Ẹ kú ilé » en arrivant ; on répond « Ẹ wọlé ! » = entrez !",
        "talk": {
          "who": "ada",
          "line": "Ẹ wọlé!",
          "wave": true,
          "reply": "Ẹ ṣé!"
        }
      },
      {
        "id": "yo-s1c3-q5",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú àtijọ́\" mean?",
        "questionFr": "Que veut dire « Ẹ kú àtijọ́ » ?",
        "correctAnswer": "Long time no see",
        "options": [
          "Long time no see",
          "Well done at work",
          "Congratulations",
          "Greetings as you sit"
        ],
        "correctAnswerFr": "Ça fait longtemps",
        "optionsFr": [
          "Ça fait longtemps",
          "Bon travail",
          "Félicitations",
          "Salut, vous qui êtes assis"
        ],
        "explain": "\"Ẹ kú àtijọ́\" = Long time no see.",
        "explainFr": "« Ẹ kú àtijọ́ » = Ça fait longtemps."
      },
      {
        "id": "yo-s1c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú ìjókòó\" mean?",
        "questionFr": "Que veut dire « Ẹ kú ìjókòó » ?",
        "correctAnswer": "Greetings as you sit",
        "options": [
          "Happy festival",
          "Greetings as you sit",
          "Congratulations",
          "Well done at work"
        ],
        "correctAnswerFr": "Salut, vous qui êtes assis",
        "optionsFr": [
          "Bonne fête",
          "Salut, vous qui êtes assis",
          "Félicitations",
          "Bon travail"
        ],
        "explain": "\"Ẹ kú ìjókòó\" greets people who are sitting down.",
        "explainFr": "« Ẹ kú ìjókòó » salue des gens assis."
      },
      {
        "id": "yo-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú oríire\" mean?",
        "questionFr": "Que veut dire « Ẹ kú oríire » ?",
        "correctAnswer": "Congratulations",
        "options": [
          "Well done at work",
          "Greetings to all at home",
          "Congratulations",
          "Long time no see"
        ],
        "correctAnswerFr": "Félicitations",
        "optionsFr": [
          "Bon travail",
          "Salut à tous à la maison",
          "Félicitations",
          "Ça fait longtemps"
        ],
        "explain": "\"Ẹ kú oríire\" = Congratulations.",
        "explainFr": "« Ẹ kú oríire » = Félicitations."
      },
      {
        "id": "yo-s1c3-q8",
        "type": "multiple-choice",
        "question": "You have not seen the chief for a month. What do you say?",
        "questionFr": "Tu n'as pas vu le chef depuis un mois. Que dis-tu ?",
        "correctAnswer": "Ẹ kú àtijọ́, sà",
        "options": [
          "Ẹ kú àtijọ́, sà",
          "Ẹ kú iṣẹ́",
          "Káàbọ̀",
          "Ó dìgbà"
        ],
        "talk": {
          "who": "elder",
          "line": "Ọmọ mi! Ìwọ nìyí!",
          "wave": true,
          "reply": "Ẹ kú àtijọ́!"
        }
      },
      {
        "id": "yo-s1c3-q9",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú ọdún\" mean?",
        "questionFr": "Que veut dire « Ẹ kú ọdún » ?",
        "correctAnswer": "Happy festival",
        "options": [
          "Greetings to all at home",
          "Greetings as you sit",
          "Happy festival",
          "Long time no see"
        ],
        "correctAnswerFr": "Bonne fête",
        "optionsFr": [
          "Salut à tous à la maison",
          "Salut, vous qui êtes assis",
          "Bonne fête",
          "Ça fait longtemps"
        ],
        "explain": "\"Ẹ kú ọdún\" = greetings for the festival, the new year.",
        "explainFr": "« Ẹ kú ọdún » = vœux de fête, de nouvel an."
      },
      {
        "id": "yo-s1c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Happy festival\" in Yoruba?",
        "questionFr": "Comment dit-on « Bonne fête » en yoruba ?",
        "correctAnswer": "Ẹ kú ọdún",
        "options": [
          "Ẹ kú oríire",
          "Ẹ kú ìjókòó",
          "Ẹ kú ọdún",
          "Ẹ kú àtijọ́"
        ],
        "explain": "\"Ẹ kú ọdún\" = greetings for the festival, the new year.",
        "explainFr": "« Ẹ kú ọdún » = vœux de fête, de nouvel an."
      },
      {
        "id": "yo-s1c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings as you sit\" in Yoruba?",
        "questionFr": "Comment dit-on « Salut, vous qui êtes assis » en yoruba ?",
        "correctAnswer": "Ẹ kú ìjókòó",
        "options": [
          "Ẹ kú ilé",
          "Ẹ kú oríire",
          "Ẹ kú ìjókòó",
          "Ẹ kú ọdún"
        ],
        "explain": "\"Ẹ kú ìjókòó\" greets people who are sitting down.",
        "explainFr": "« Ẹ kú ìjókòó » salue des gens assis."
      },
      {
        "id": "yo-s1c3-q12",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Ẹ kú ìjókòó! Jókòó, jọ̀ọ́.\"",
        "questionFr": "Fais ce que dit Bísí : « Ẹ kú ìjókòó! Jókòó, jọ̀ọ́. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "They are sitting: join them.",
        "explainFr": "Ils sont assis : rejoins-les.",
        "act": {
          "scene": "obi",
          "line": "Ẹ kú ìjókòó! Jókòó, jọ̀ọ́.",
          "npc": "woman"
        }
      },
      {
        "id": "yo-s1c3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Well done at work\" in Yoruba?",
        "questionFr": "Comment dit-on « Bon travail » en yoruba ?",
        "correctAnswer": "Ẹ kú iṣẹ́",
        "options": [
          "Ẹ kú iṣẹ́",
          "Ẹ kú ọdún",
          "Ẹ kú ìjókòó",
          "Ẹ kú ilé"
        ],
        "explain": "\"Ẹ kú iṣẹ́\" = Well done at work.",
        "explainFr": "« Ẹ kú iṣẹ́ » = Bon travail."
      },
      {
        "id": "yo-s1c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings to all at home\" in Yoruba?",
        "questionFr": "Comment dit-on « Salut à tous à la maison » en yoruba ?",
        "correctAnswer": "Ẹ kú ilé",
        "options": [
          "Ẹ kú ilé",
          "Ẹ kú oríire",
          "Ẹ kú iṣẹ́",
          "Ẹ kú àtijọ́"
        ],
        "explain": "\"Ẹ kú ilé\" = said as you arrive at someone's home.",
        "explainFr": "« Ẹ kú ilé » = se dit en arrivant chez quelqu'un."
      },
      {
        "id": "yo-s1c3-q15",
        "type": "multiple-choice",
        "question": "Túndé passed his exams. What do you tell him?",
        "questionFr": "Túndé a réussi ses examens. Que lui dis-tu ?",
        "correctAnswer": "Ẹ kú oríire!",
        "options": [
          "Ẹ kú oríire!",
          "Ẹ má bínú!",
          "Ó dàárọ̀!",
          "Ẹ kú àtijọ́!"
        ],
        "explain": "\"Mo yege\" = I passed. \"Ẹ kú oríire\" = congratulations (to a friend you can also say \"Kú oríire\").",
        "explainFr": "« Mo yege » = j'ai réussi. « Ẹ kú oríire » = félicitations.",
        "talk": {
          "who": "ugo",
          "line": "Mo yege!",
          "wave": true,
          "reply": "Ẹ ṣé!"
        }
      },
      {
        "id": "yo-s1c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Yoruba?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en yoruba ?",
        "correctAnswer": "Ẹ kú àtijọ́",
        "options": [
          "Ẹ kú ìjókòó",
          "Ẹ kú ọdún",
          "Ẹ kú ilé",
          "Ẹ kú àtijọ́"
        ],
        "explain": "\"Ẹ kú àtijọ́\" = Long time no see.",
        "explainFr": "« Ẹ kú àtijọ́ » = Ça fait longtemps."
      },
      {
        "id": "yo-s1c3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Congratulations\" in Yoruba?",
        "questionFr": "Comment dit-on « Félicitations » en yoruba ?",
        "correctAnswer": "Ẹ kú oríire",
        "options": [
          "Ẹ kú ilé",
          "Ẹ kú àtijọ́",
          "Ẹ kú oríire",
          "Ẹ kú ìjókòó"
        ],
        "explain": "\"Ẹ kú oríire\" = Congratulations.",
        "explainFr": "« Ẹ kú oríire » = Félicitations."
      },
      {
        "id": "yo-s1c3-q18",
        "type": "type-answer",
        "question": "Type \"Greetings to all at home\" in Yoruba",
        "questionFr": "Écris « Salut à tous à la maison » en yoruba",
        "correctAnswer": "Ẹ kú ilé",
        "explain": "\"Ẹ kú ilé\" = said as you arrive at someone's home.",
        "explainFr": "« Ẹ kú ilé » = se dit en arrivant chez quelqu'un."
      },
      {
        "id": "yo-s1c3-q19",
        "type": "type-answer",
        "question": "Type \"Well done at work\" in Yoruba",
        "questionFr": "Écris « Bon travail » en yoruba",
        "correctAnswer": "Ẹ kú iṣẹ́",
        "explain": "\"Ẹ kú iṣẹ́\" = Well done at work.",
        "explainFr": "« Ẹ kú iṣẹ́ » = Bon travail."
      },
      {
        "id": "yo-s1c3-q20",
        "type": "type-answer",
        "question": "Type \"Long time no see\" in Yoruba",
        "questionFr": "Écris « Ça fait longtemps » en yoruba",
        "correctAnswer": "Ẹ kú àtijọ́",
        "explain": "\"Ẹ kú àtijọ́\" = Long time no see.",
        "explainFr": "« Ẹ kú àtijọ́ » = Ça fait longtemps."
      }
    ]
  },
  {
    "id": "yo-s1c-4",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Báwo ni ilé? Asking after the family",
    "titleFr": "Báwo ni ilé ? Demander des nouvelles de la famille",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1c4-q1",
        "type": "multiple-choice",
        "question": "What does \"Báwo ni ilé?\" mean?",
        "questionFr": "Que veut dire « Báwo ni ilé? » ?",
        "correctAnswer": "How is your family?",
        "options": [
          "Older brother or sister",
          "They are fine",
          "Younger brother or sister",
          "How is your family?"
        ],
        "correctAnswerFr": "Comment va ta famille ?",
        "optionsFr": [
          "Grand frère ou grande sœur",
          "Ils vont bien",
          "Petit frère ou petite sœur",
          "Comment va ta famille ?"
        ],
        "explain": "\"Ilé\" = house, home, and also the family in it.",
        "explainFr": "« Ilé » = maison, et aussi la famille."
      },
      {
        "id": "yo-s1c4-q2",
        "type": "multiple-choice",
        "question": "The chief asks: \"Báwo ni ilé?\" What does he want to know?",
        "questionFr": "Le chef demande : « Báwo ni ilé ? » Que veut-il savoir ?",
        "correctAnswer": "How your family is",
        "options": [
          "How your family is",
          "Where your house is",
          "What you ate",
          "How old you are"
        ],
        "correctAnswerFr": "Comment va ta famille",
        "optionsFr": [
          "Comment va ta famille",
          "Où est ta maison",
          "Ce que tu as mangé",
          "Quel âge tu as"
        ],
        "talk": {
          "who": "elder",
          "line": "Ọmọ mi, báwo ni ilé?",
          "reply": "Ó dáa!"
        }
      },
      {
        "id": "yo-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Ilé wà dáadáa\" mean?",
        "questionFr": "Que veut dire « Ilé wà dáadáa » ?",
        "correctAnswer": "The family is fine",
        "options": [
          "The family is fine",
          "They are fine",
          "Younger brother or sister",
          "How is your family?"
        ],
        "correctAnswerFr": "La famille va bien",
        "optionsFr": [
          "La famille va bien",
          "Ils vont bien",
          "Petit frère ou petite sœur",
          "Comment va ta famille ?"
        ],
        "explain": "\"Ilé wà dáadáa\" = The family is fine.",
        "explainFr": "« Ilé wà dáadáa » = La famille va bien."
      },
      {
        "id": "yo-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Báwo ni àwọn ọmọ?\" mean?",
        "questionFr": "Que veut dire « Báwo ni àwọn ọmọ? » ?",
        "correctAnswer": "How are the children?",
        "options": [
          "Younger brother or sister",
          "How are the children?",
          "They are fine",
          "How is your family?"
        ],
        "correctAnswerFr": "Comment vont les enfants ?",
        "optionsFr": [
          "Petit frère ou petite sœur",
          "Comment vont les enfants ?",
          "Ils vont bien",
          "Comment va ta famille ?"
        ],
        "explain": "\"Báwo ni àwọn ọmọ?\" = How are the children?",
        "explainFr": "« Báwo ni àwọn ọmọ? » = Comment vont les enfants ?"
      },
      {
        "id": "yo-s1c4-q5",
        "type": "type-answer",
        "question": "Answer the chief: the family is fine.",
        "questionFr": "Réponds au chef : la famille va bien.",
        "correctAnswer": "Ilé wà dáadáa"
      },
      {
        "id": "yo-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Wọ́n wà dáadáa\" mean?",
        "questionFr": "Que veut dire « Wọ́n wà dáadáa » ?",
        "correctAnswer": "They are fine",
        "options": [
          "Younger brother or sister",
          "Greet your mother for me",
          "They are fine",
          "Older brother or sister"
        ],
        "correctAnswerFr": "Ils vont bien",
        "optionsFr": [
          "Petit frère ou petite sœur",
          "Salue ta mère pour moi",
          "Ils vont bien",
          "Grand frère ou grande sœur"
        ],
        "explain": "\"Wọ́n wà dáadáa\" = They are fine.",
        "explainFr": "« Wọ́n wà dáadáa » = Ils vont bien."
      },
      {
        "id": "yo-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kí Màmá\" mean?",
        "questionFr": "Que veut dire « Ẹ kí Màmá » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Greet your mother for me",
          "How are the children?",
          "The family is fine",
          "How is your family?"
        ],
        "correctAnswerFr": "Salue ta mère pour moi",
        "optionsFr": [
          "Salue ta mère pour moi",
          "Comment vont les enfants ?",
          "La famille va bien",
          "Comment va ta famille ?"
        ],
        "explain": "\"Ẹ kí Màmá\" = Greet your mother for me.",
        "explainFr": "« Ẹ kí Màmá » = Salue ta mère pour moi."
      },
      {
        "id": "yo-s1c4-q8",
        "type": "multiple-choice",
        "question": "Bísí says goodbye: \"Ẹ kí Màmá!\" What does she ask you to do?",
        "questionFr": "Bísí te quitte : « Ẹ kí Màmá ! » Que te demande-t-elle ?",
        "correctAnswer": "Greet your mother for her",
        "options": [
          "Greet your mother for her",
          "Call your mother now",
          "Cook for your mother",
          "Go to the market"
        ],
        "correctAnswerFr": "Saluer ta mère pour elle",
        "optionsFr": [
          "Saluer ta mère pour elle",
          "Appeler ta mère maintenant",
          "Cuisiner pour ta mère",
          "Aller au marché"
        ],
        "talk": {
          "who": "ada",
          "line": "Ó dàbọ̀! Ẹ kí Màmá!",
          "wave": true,
          "reply": "Wọ́n á gbọ́!"
        }
      },
      {
        "id": "yo-s1c4-q9",
        "type": "multiple-choice",
        "question": "What does \"Ẹ̀gbọ́n\" mean?",
        "questionFr": "Que veut dire « Ẹ̀gbọ́n » ?",
        "correctAnswer": "Older brother or sister",
        "options": [
          "Greet your mother for me",
          "They are fine",
          "Older brother or sister",
          "How is your family?"
        ],
        "correctAnswerFr": "Grand frère ou grande sœur",
        "optionsFr": [
          "Salue ta mère pour moi",
          "Ils vont bien",
          "Grand frère ou grande sœur",
          "Comment va ta famille ?"
        ],
        "explain": "\"Ẹ̀gbọ́n\" = Older brother or sister.",
        "explainFr": "« Ẹ̀gbọ́n » = Grand frère ou grande sœur."
      },
      {
        "id": "yo-s1c4-q10",
        "type": "multiple-choice",
        "question": "What does \"Àbúrò\" mean?",
        "questionFr": "Que veut dire « Àbúrò » ?",
        "correctAnswer": "Younger brother or sister",
        "options": [
          "They are fine",
          "Greet your mother for me",
          "Older brother or sister",
          "Younger brother or sister"
        ],
        "correctAnswerFr": "Petit frère ou petite sœur",
        "optionsFr": [
          "Ils vont bien",
          "Salue ta mère pour moi",
          "Grand frère ou grande sœur",
          "Petit frère ou petite sœur"
        ],
        "explain": "\"Àbúrò\" = Younger brother or sister.",
        "explainFr": "« Àbúrò » = Petit frère ou petite sœur."
      },
      {
        "id": "yo-s1c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Yoruba?",
        "questionFr": "Comment dit-on « Salue ta mère pour moi » en yoruba ?",
        "correctAnswer": "Ẹ kí Màmá",
        "options": [
          "Ẹ̀gbọ́n",
          "Àbúrò",
          "Báwo ni ilé?",
          "Ẹ kí Màmá"
        ],
        "explain": "\"Ẹ kí Màmá\" = Greet your mother for me.",
        "explainFr": "« Ẹ kí Màmá » = Salue ta mère pour moi."
      },
      {
        "id": "yo-s1c4-q12",
        "type": "multiple-choice",
        "question": "Kúnlé is older than Túndé. What is Kúnlé to Túndé?",
        "questionFr": "Kúnlé est plus âgé que Túndé. Que est Kúnlé pour Túndé ?",
        "correctAnswer": "Ẹ̀gbọ́n",
        "options": [
          "Ẹ̀gbọ́n",
          "Àbúrò",
          "Bàbá",
          "Màmá"
        ],
        "explain": "Yoruba says older (ẹ̀gbọ́n) or younger (àbúrò): not brother or sister. Age matters more than gender.",
        "explainFr": "Le yoruba dit aîné (ẹ̀gbọ́n) ou cadet (àbúrò) : pas frère ou sœur. L'âge compte plus que le genre."
      },
      {
        "id": "yo-s1c4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"The family is fine\" in Yoruba?",
        "questionFr": "Comment dit-on « La famille va bien » en yoruba ?",
        "correctAnswer": "Ilé wà dáadáa",
        "options": [
          "Àbúrò",
          "Ẹ̀gbọ́n",
          "Ilé wà dáadáa",
          "Báwo ni ilé?"
        ],
        "explain": "\"Ilé wà dáadáa\" = The family is fine.",
        "explainFr": "« Ilé wà dáadáa » = La famille va bien."
      },
      {
        "id": "yo-s1c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Older brother or sister\" in Yoruba?",
        "questionFr": "Comment dit-on « Grand frère ou grande sœur » en yoruba ?",
        "correctAnswer": "Ẹ̀gbọ́n",
        "options": [
          "Ẹ̀gbọ́n",
          "Wọ́n wà dáadáa",
          "Ilé wà dáadáa",
          "Báwo ni ilé?"
        ],
        "explain": "\"Ẹ̀gbọ́n\" = Older brother or sister.",
        "explainFr": "« Ẹ̀gbọ́n » = Grand frère ou grande sœur."
      },
      {
        "id": "yo-s1c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"They are fine\" in Yoruba?",
        "questionFr": "Comment dit-on « Ils vont bien » en yoruba ?",
        "correctAnswer": "Wọ́n wà dáadáa",
        "options": [
          "Wọ́n wà dáadáa",
          "Báwo ni ilé?",
          "Báwo ni àwọn ọmọ?",
          "Ilé wà dáadáa"
        ],
        "explain": "\"Wọ́n wà dáadáa\" = They are fine.",
        "explainFr": "« Wọ́n wà dáadáa » = Ils vont bien."
      },
      {
        "id": "yo-s1c4-q16",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Gbé omi wá fún Bàbá.\"",
        "questionFr": "Fais ce que dit Bísí : « Gbé omi wá fún Bàbá. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "\"Fún Bàbá\" = for father (the chief).",
        "explainFr": "« Fún Bàbá » = pour père (le chef).",
        "act": {
          "scene": "obi",
          "line": "Gbé omi wá fún Bàbá.",
          "npc": "woman"
        }
      },
      {
        "id": "yo-s1c4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Younger brother or sister\" in Yoruba?",
        "questionFr": "Comment dit-on « Petit frère ou petite sœur » en yoruba ?",
        "correctAnswer": "Àbúrò",
        "options": [
          "Báwo ni àwọn ọmọ?",
          "Wọ́n wà dáadáa",
          "Àbúrò",
          "Ilé wà dáadáa"
        ],
        "explain": "\"Àbúrò\" = Younger brother or sister.",
        "explainFr": "« Àbúrò » = Petit frère ou petite sœur."
      },
      {
        "id": "yo-s1c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How are the children?\" in Yoruba?",
        "questionFr": "Comment dit-on « Comment vont les enfants ? » en yoruba ?",
        "correctAnswer": "Báwo ni àwọn ọmọ?",
        "options": [
          "Ẹ̀gbọ́n",
          "Àbúrò",
          "Báwo ni ilé?",
          "Báwo ni àwọn ọmọ?"
        ],
        "explain": "\"Báwo ni àwọn ọmọ?\" = How are the children?",
        "explainFr": "« Báwo ni àwọn ọmọ? » = Comment vont les enfants ?"
      },
      {
        "id": "yo-s1c4-q19",
        "type": "type-answer",
        "question": "Type \"How is your family?\" in Yoruba",
        "questionFr": "Écris « Comment va ta famille ? » en yoruba",
        "correctAnswer": "Báwo ni ilé",
        "explain": "\"Ilé\" = house, home, and also the family in it.",
        "explainFr": "« Ilé » = maison, et aussi la famille."
      },
      {
        "id": "yo-s1c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"How is your family?\" in Yoruba?",
        "questionFr": "Comment dit-on « Comment va ta famille ? » en yoruba ?",
        "correctAnswer": "Báwo ni ilé?",
        "options": [
          "Ẹ kí Màmá",
          "Wọ́n wà dáadáa",
          "Báwo ni ilé?",
          "Ilé wà dáadáa"
        ],
        "explain": "\"Ilé\" = house, home, and also the family in it.",
        "explainFr": "« Ilé » = maison, et aussi la famille."
      }
    ]
  },
  {
    "id": "yo-s1c-5",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1c5-q1",
        "type": "multiple-choice",
        "question": "What does \"Ẹ má bínú\" mean?",
        "questionFr": "Que veut dire « Ẹ má bínú » ?",
        "correctAnswer": "Sorry (polite)",
        "options": [
          "Sorry (polite)",
          "Thank you (polite)",
          "Please (polite)",
          "You (polite)"
        ],
        "correctAnswerFr": "Pardon (poli)",
        "optionsFr": [
          "Pardon (poli)",
          "Merci (poli)",
          "S'il vous plaît",
          "Vous"
        ],
        "explain": "\"Ẹ má bínú\" = Sorry (polite).",
        "explainFr": "« Ẹ má bínú » = Pardon (poli)."
      },
      {
        "id": "yo-s1c5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you (polite)\" in Yoruba?",
        "questionFr": "Comment dit-on « Merci (poli) » en yoruba ?",
        "correctAnswer": "Ẹ ṣé",
        "options": [
          "Ìwọ",
          "Má bínú",
          "Ẹ ṣé",
          "Ẹ má bínú"
        ],
        "explain": "\"Ẹ ṣé\" = Thank you (polite).",
        "explainFr": "« Ẹ ṣé » = Merci (poli)."
      },
      {
        "id": "yo-s1c5-q3",
        "type": "multiple-choice",
        "question": "What does \"Má bínú\" mean?",
        "questionFr": "Que veut dire « Má bínú » ?",
        "correctAnswer": "Sorry (to a friend)",
        "options": [
          "Sorry (to a friend)",
          "Sorry (polite)",
          "Thank you (to a friend)",
          "Please (polite)"
        ],
        "correctAnswerFr": "Pardon (à un ami)",
        "optionsFr": [
          "Pardon (à un ami)",
          "Pardon (poli)",
          "Merci (à un ami)",
          "S'il vous plaît"
        ],
        "explain": "\"Má bínú\" = Sorry (to a friend).",
        "explainFr": "« Má bínú » = Pardon (à un ami)."
      },
      {
        "id": "yo-s1c5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Mother, madam\" in Yoruba?",
        "questionFr": "Comment dit-on « Mère, madame » en yoruba ?",
        "correctAnswer": "Màmá",
        "options": [
          "Bàbá",
          "Mà",
          "Màmá",
          "Sà"
        ],
        "explain": "\"Màmá\" = Mother, madam.",
        "explainFr": "« Màmá » = Mère, madame."
      },
      {
        "id": "yo-s1c5-q5",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Ẹ kú ìjókòó! Jókòó, jọ̀ọ́.\"",
        "questionFr": "Fais ce que dit Bísí : « Ẹ kú ìjókòó! Jókòó, jọ̀ọ́. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "They are sitting: join them.",
        "explainFr": "Ils sont assis : rejoins-les.",
        "act": {
          "scene": "obi",
          "line": "Ẹ kú ìjókòó! Jókòó, jọ̀ọ́.",
          "npc": "woman"
        }
      },
      {
        "id": "yo-s1c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Ẹ\" mean?",
        "questionFr": "Que veut dire « Ẹ » ?",
        "correctAnswer": "You (polite)",
        "options": [
          "Sorry (polite)",
          "Please (polite)",
          "You (polite)",
          "You (to a friend)"
        ],
        "correctAnswerFr": "Vous",
        "optionsFr": [
          "Pardon (poli)",
          "S'il vous plaît",
          "Vous",
          "Tu, toi"
        ],
        "explain": "\"Ẹ\" = you, for elders, strangers and groups.",
        "explainFr": "« Ẹ » = vous, pour les anciens, les inconnus et les groupes."
      },
      {
        "id": "yo-s1c5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Yoruba?",
        "questionFr": "Comment dit-on « Salue ta mère pour moi » en yoruba ?",
        "correctAnswer": "Ẹ kí Màmá",
        "options": [
          "Ẹ̀gbọ́n",
          "Àbúrò",
          "Báwo ni ilé?",
          "Ẹ kí Màmá"
        ],
        "explain": "\"Ẹ kí Màmá\" = Greet your mother for me.",
        "explainFr": "« Ẹ kí Màmá » = Salue ta mère pour moi."
      },
      {
        "id": "yo-s1c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"They are fine\" in Yoruba?",
        "questionFr": "Comment dit-on « Ils vont bien » en yoruba ?",
        "correctAnswer": "Wọ́n wà dáadáa",
        "options": [
          "Wọ́n wà dáadáa",
          "Báwo ni ilé?",
          "Báwo ni àwọn ọmọ?",
          "Ilé wà dáadáa"
        ],
        "explain": "\"Wọ́n wà dáadáa\" = They are fine.",
        "explainFr": "« Wọ́n wà dáadáa » = Ils vont bien."
      },
      {
        "id": "yo-s1c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Yoruba?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en yoruba ?",
        "correctAnswer": "Ẹ kú àtijọ́",
        "options": [
          "Ẹ kú ìjókòó",
          "Ẹ kú ọdún",
          "Ẹ kú ilé",
          "Ẹ kú àtijọ́"
        ],
        "explain": "\"Ẹ kú àtijọ́\" = Long time no see.",
        "explainFr": "« Ẹ kú àtijọ́ » = Ça fait longtemps."
      },
      {
        "id": "yo-s1c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Yoruba?",
        "questionFr": "Comment dit-on « Enfant » en yoruba ?",
        "correctAnswer": "Ọmọ",
        "options": [
          "Sà",
          "Ọmọ",
          "Màmá",
          "Mà"
        ],
        "explain": "\"Ọmọ\" = Child.",
        "explainFr": "« Ọmọ » = Enfant."
      },
      {
        "id": "yo-s1c5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"How are the children?\" in Yoruba?",
        "questionFr": "Comment dit-on « Comment vont les enfants ? » en yoruba ?",
        "correctAnswer": "Báwo ni àwọn ọmọ?",
        "options": [
          "Ẹ̀gbọ́n",
          "Àbúrò",
          "Báwo ni ilé?",
          "Báwo ni àwọn ọmọ?"
        ],
        "explain": "\"Báwo ni àwọn ọmọ?\" = How are the children?",
        "explainFr": "« Báwo ni àwọn ọmọ? » = Comment vont les enfants ?"
      },
      {
        "id": "yo-s1c5-q12",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú ọdún\" mean?",
        "questionFr": "Que veut dire « Ẹ kú ọdún » ?",
        "correctAnswer": "Happy festival",
        "options": [
          "Greetings to all at home",
          "Greetings as you sit",
          "Happy festival",
          "Long time no see"
        ],
        "correctAnswerFr": "Bonne fête",
        "optionsFr": [
          "Salut à tous à la maison",
          "Salut, vous qui êtes assis",
          "Bonne fête",
          "Ça fait longtemps"
        ],
        "explain": "\"Ẹ kú ọdún\" = greetings for the festival, the new year.",
        "explainFr": "« Ẹ kú ọdún » = vœux de fête, de nouvel an."
      },
      {
        "id": "yo-s1c5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Congratulations\" in Yoruba?",
        "questionFr": "Comment dit-on « Félicitations » en yoruba ?",
        "correctAnswer": "Ẹ kú oríire",
        "options": [
          "Ẹ kú ilé",
          "Ẹ kú àtijọ́",
          "Ẹ kú oríire",
          "Ẹ kú ìjókòó"
        ],
        "explain": "\"Ẹ kú oríire\" = Congratulations.",
        "explainFr": "« Ẹ kú oríire » = Félicitations."
      },
      {
        "id": "yo-s1c5-q14",
        "type": "multiple-choice",
        "question": "Traditionally, how does a Yoruba boy greet an elder?",
        "questionFr": "Traditionnellement, comment un garçon yoruba salue-t-il un ancien ?",
        "correctAnswer": "He lies flat on the ground",
        "options": [
          "He lies flat on the ground",
          "He waves from far",
          "He shakes hands",
          "He says nothing"
        ],
        "correctAnswerFr": "Il se couche au sol",
        "optionsFr": [
          "Il se couche au sol",
          "Il fait signe de loin",
          "Il serre la main",
          "Il ne dit rien"
        ],
        "explain": "\"Ìdọ̀bálẹ̀\" = lying flat to greet an elder (\"meeting the earth\"). Many boys now just bow low.",
        "explainFr": "« Ìdọ̀bálẹ̀ » = se prosterner pour saluer un ancien. Beaucoup s'inclinent juste aujourd'hui."
      },
      {
        "id": "yo-s1c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Madam\" in Yoruba?",
        "questionFr": "Comment dit-on « Madame » en yoruba ?",
        "correctAnswer": "Mà",
        "options": [
          "Ìdọ̀bálẹ̀",
          "Bàbá",
          "Sà",
          "Mà"
        ],
        "explain": "\"Mà\" = Madam.",
        "explainFr": "« Mà » = Madame."
      },
      {
        "id": "yo-s1c5-q16",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Gbé omi wá fún Bàbá.\"",
        "questionFr": "Fais ce que dit Bísí : « Gbé omi wá fún Bàbá. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "\"Fún Bàbá\" = for father (the chief).",
        "explainFr": "« Fún Bàbá » = pour père (le chef).",
        "act": {
          "scene": "obi",
          "line": "Gbé omi wá fún Bàbá.",
          "npc": "woman"
        }
      },
      {
        "id": "yo-s1c5-q17",
        "type": "multiple-choice",
        "question": "Kúnlé is older than Túndé. What is Kúnlé to Túndé?",
        "questionFr": "Kúnlé est plus âgé que Túndé. Que est Kúnlé pour Túndé ?",
        "correctAnswer": "Ẹ̀gbọ́n",
        "options": [
          "Ẹ̀gbọ́n",
          "Àbúrò",
          "Bàbá",
          "Màmá"
        ],
        "explain": "Yoruba says older (ẹ̀gbọ́n) or younger (àbúrò): not brother or sister. Age matters more than gender.",
        "explainFr": "Le yoruba dit aîné (ẹ̀gbọ́n) ou cadet (àbúrò) : pas frère ou sœur. L'âge compte plus que le genre."
      },
      {
        "id": "yo-s1c5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Well done at work\" in Yoruba?",
        "questionFr": "Comment dit-on « Bon travail » en yoruba ?",
        "correctAnswer": "Ẹ kú iṣẹ́",
        "options": [
          "Ẹ kú iṣẹ́",
          "Ẹ kú ọdún",
          "Ẹ kú ìjókòó",
          "Ẹ kú ilé"
        ],
        "explain": "\"Ẹ kú iṣẹ́\" = Well done at work.",
        "explainFr": "« Ẹ kú iṣẹ́ » = Bon travail."
      },
      {
        "id": "yo-s1c5-q19",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Dìde! Olóyè ti dé.\"",
        "questionFr": "Fais ce que dit Bísí : « Dìde! Olóyè ti dé. »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "When an elder arrives, stand up to greet him. \"Olóyè ti dé\" = the chief has come.",
        "explainFr": "Quand un ancien arrive, lève-toi pour le saluer. « Olóyè ti dé » = le chef est arrivé.",
        "act": {
          "scene": "obi",
          "line": "Dìde! Olóyè ti dé.",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "yo-s1c5-q20",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Ẹ jọ̀ọ́, gbé obì wá.\"",
        "questionFr": "Fais ce que dit Bísí : « Ẹ jọ̀ọ́, gbé obì wá. »",
        "correctAnswer": "Bring the kola",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Apporte la kola",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "\"Obì\" = kola nut, offered to welcome guests. Gbé ... wá = bring.",
        "explainFr": "« Obì » = noix de kola, offerte pour accueillir. Gbé ... wá = apporter.",
        "act": {
          "scene": "obi",
          "line": "Ẹ jọ̀ọ́, gbé obì wá.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "yo-s1c-6",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ìbẹ̀wò sí Ààfin: a visit to the palace",
    "titleFr": "Ìbẹ̀wò sí Ààfin : une visite au palais",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1c6-q1",
        "type": "multiple-choice",
        "question": "You reach the Ààfin, the king's palace. Olóyè Àjàyí sits on the veranda. What do you say?",
        "questionFr": "Tu arrives à l'Ààfin, le palais du roi. Olóyè Àjàyí est assis sur la véranda. Que dis-tu ?",
        "correctAnswer": "Ẹ kú ìjókòó, sà",
        "options": [
          "Ẹ kú ìjókòó, sà",
          "Káàbọ̀",
          "Mo dé",
          "Ó dàárọ̀"
        ],
        "talk": {
          "who": "elder",
          "line": "Ẹ kú àbọ̀, ọmọ mi!",
          "wave": true,
          "reply": "Ẹ ṣé, sà!"
        }
      },
      {
        "id": "yo-s1c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings to all at home\" in Yoruba?",
        "questionFr": "Comment dit-on « Salut à tous à la maison » en yoruba ?",
        "correctAnswer": "Ẹ kú ilé",
        "options": [
          "Ẹ kú ilé",
          "Ẹ kú oríire",
          "Ẹ kú iṣẹ́",
          "Ẹ kú àtijọ́"
        ],
        "explain": "\"Ẹ kú ilé\" = said as you arrive at someone's home.",
        "explainFr": "« Ẹ kú ilé » = se dit en arrivant chez quelqu'un."
      },
      {
        "id": "yo-s1c6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"You (to a friend)\" in Yoruba?",
        "questionFr": "Comment dit-on « Tu, toi » en yoruba ?",
        "correctAnswer": "Ìwọ",
        "options": [
          "Ẹ ṣé",
          "Ìwọ",
          "Má bínú",
          "Ẹ má bínú"
        ],
        "explain": "\"Ìwọ\" (short form \"o\") = you, for friends and younger people.",
        "explainFr": "« Ìwọ » (forme courte « o ») = tu, pour les amis et les plus jeunes."
      },
      {
        "id": "yo-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Olóyè Àjàyí says: \"Wá síbí, ọmọ mi.\"",
        "questionFr": "Fais ce que dit Olóyè Àjàyí : « Wá síbí, ọmọ mi. »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "The chief calls you over.",
        "explainFr": "Le chef t'appelle.",
        "act": {
          "scene": "obi",
          "line": "Wá síbí, ọmọ mi.",
          "npc": "elder"
        }
      },
      {
        "id": "yo-s1c6-q5",
        "type": "multiple-choice",
        "question": "What does \"Ìdọ̀bálẹ̀\" mean?",
        "questionFr": "Que veut dire « Ìdọ̀bálẹ̀ » ?",
        "correctAnswer": "Lying flat to greet",
        "options": [
          "Mother, madam",
          "Lying flat to greet",
          "Sir",
          "Kneeling to greet"
        ],
        "correctAnswerFr": "Se prosterner pour saluer",
        "optionsFr": [
          "Mère, madame",
          "Se prosterner pour saluer",
          "Monsieur",
          "S'agenouiller pour saluer"
        ],
        "explain": "\"Ìdọ̀bálẹ̀\" = Lying flat to greet.",
        "explainFr": "« Ìdọ̀bálẹ̀ » = Se prosterner pour saluer."
      },
      {
        "id": "yo-s1c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kí Màmá\" mean?",
        "questionFr": "Que veut dire « Ẹ kí Màmá » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Greet your mother for me",
          "How are the children?",
          "The family is fine",
          "How is your family?"
        ],
        "correctAnswerFr": "Salue ta mère pour moi",
        "optionsFr": [
          "Salue ta mère pour moi",
          "Comment vont les enfants ?",
          "La famille va bien",
          "Comment va ta famille ?"
        ],
        "explain": "\"Ẹ kí Màmá\" = Greet your mother for me.",
        "explainFr": "« Ẹ kí Màmá » = Salue ta mère pour moi."
      },
      {
        "id": "yo-s1c6-q7",
        "type": "multiple-choice",
        "question": "Do what Olóyè Àjàyí says: \"Jókòó.\"",
        "questionFr": "Fais ce que dit Olóyè Àjàyí : « Jókòó. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring the kola"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte la kola"
        ],
        "explain": "Sit when the chief tells you to.",
        "explainFr": "Assieds-toi quand le chef te le dit.",
        "act": {
          "scene": "obi",
          "line": "Jókòó.",
          "npc": "elder"
        }
      },
      {
        "id": "yo-s1c6-q8",
        "type": "multiple-choice",
        "question": "Who do you greet with \"Ẹ káàárọ̀\"?",
        "questionFr": "Qui salues-tu avec « Ẹ káàárọ̀ » ?",
        "correctAnswer": "An elder or a stranger",
        "options": [
          "An elder or a stranger",
          "Only your little brother",
          "Nobody, it is rude",
          "Only animals"
        ],
        "correctAnswerFr": "Un ancien ou un inconnu",
        "optionsFr": [
          "Un ancien ou un inconnu",
          "Seulement ton petit frère",
          "Personne, c'est impoli",
          "Seulement les animaux"
        ],
        "explain": "In Yoruba, respect is in the words: \"Ẹ\" for elders and strangers, no \"Ẹ\" for friends.",
        "explainFr": "En yoruba, le respect est dans les mots : « Ẹ » pour les anciens et les inconnus, pas de « Ẹ » entre amis."
      },
      {
        "id": "yo-s1c6-q9",
        "type": "multiple-choice",
        "question": "What do greetings that start with \"Ẹ kú\" do?",
        "questionFr": "À quoi servent les salutations qui commencent par « Ẹ kú » ?",
        "correctAnswer": "Greet someone in what they are doing",
        "options": [
          "Greet someone in what they are doing",
          "Say goodbye forever",
          "Ask for food",
          "Count to ten"
        ],
        "correctAnswerFr": "Saluer quelqu'un dans ce qu'il fait",
        "optionsFr": [
          "Saluer quelqu'un dans ce qu'il fait",
          "Dire adieu",
          "Demander à manger",
          "Compter jusqu'à dix"
        ],
        "explain": "\"Ẹ kú\" + the moment: work, home, sitting, a festival. There is one for almost everything!",
        "explainFr": "« Ẹ kú » + le moment : travail, maison, assis, fête. Il y en a pour presque tout !"
      },
      {
        "id": "yo-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Ẹ jọ̀ọ́, gbé obì wá fún Olóyè.\"",
        "questionFr": "Fais ce que dit Bísí : « Ẹ jọ̀ọ́, gbé obì wá fún Olóyè. »",
        "correctAnswer": "Bring the kola",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Apporte la kola",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "Kola (obì) for the chief: welcome and respect.",
        "explainFr": "La kola (obì) pour le chef : accueil et respect.",
        "act": {
          "scene": "obi",
          "line": "Ẹ jọ̀ọ́, gbé obì wá fún Olóyè.",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "yo-s1c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Yoruba?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en yoruba ?",
        "correctAnswer": "Ẹ kú àtijọ́",
        "options": [
          "Ẹ kú ìjókòó",
          "Ẹ kú ọdún",
          "Ẹ kú ilé",
          "Ẹ kú àtijọ́"
        ],
        "explain": "\"Ẹ kú àtijọ́\" = Long time no see.",
        "explainFr": "« Ẹ kú àtijọ́ » = Ça fait longtemps."
      },
      {
        "id": "yo-s1c6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"You (polite)\" in Yoruba?",
        "questionFr": "Comment dit-on « Vous » en yoruba ?",
        "correctAnswer": "Ẹ",
        "options": [
          "O ṣé",
          "Ẹ má bínú",
          "Ẹ",
          "Ìwọ"
        ],
        "explain": "\"Ẹ\" = you, for elders, strangers and groups.",
        "explainFr": "« Ẹ » = vous, pour les anciens, les inconnus et les groupes."
      },
      {
        "id": "yo-s1c6-q13",
        "type": "multiple-choice",
        "question": "Do what Olóyè Àjàyí says: \"Gbé omi wá.\"",
        "questionFr": "Fais ce que dit Olóyè Àjàyí : « Gbé omi wá. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "Bring the chief water.",
        "explainFr": "Apporte de l'eau au chef.",
        "act": {
          "scene": "obi",
          "line": "Gbé omi wá.",
          "npc": "elder"
        }
      },
      {
        "id": "yo-s1c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Yoruba?",
        "questionFr": "Comment dit-on « Père, monsieur » en yoruba ?",
        "correctAnswer": "Bàbá",
        "options": [
          "Ọmọ",
          "Bàbá",
          "Ìdọ̀bálẹ̀",
          "Màmá"
        ],
        "explain": "\"Bàbá\" = Father, sir.",
        "explainFr": "« Bàbá » = Père, monsieur."
      },
      {
        "id": "yo-s1c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Mà\" mean?",
        "questionFr": "Que veut dire « Mà » ?",
        "correctAnswer": "Madam",
        "options": [
          "Madam",
          "Lying flat to greet",
          "Father, sir",
          "Kneeling to greet"
        ],
        "correctAnswerFr": "Madame",
        "optionsFr": [
          "Madame",
          "Se prosterner pour saluer",
          "Père, monsieur",
          "S'agenouiller pour saluer"
        ],
        "explain": "\"Mà\" = Madam.",
        "explainFr": "« Mà » = Madame."
      },
      {
        "id": "yo-s1c6-q16",
        "type": "type-answer",
        "question": "The chief asks after your family. Answer: they are fine.",
        "questionFr": "Le chef demande des nouvelles de ta famille. Réponds : ils vont bien.",
        "correctAnswer": "Wọ́n wà dáadáa",
        "talk": {
          "who": "elder",
          "line": "Báwo ni àwọn ará ilé?",
          "reply": "Ó dáa!"
        }
      },
      {
        "id": "yo-s1c6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Yoruba?",
        "questionFr": "Comment dit-on « Enfant » en yoruba ?",
        "correctAnswer": "Ọmọ",
        "options": [
          "Sà",
          "Ọmọ",
          "Màmá",
          "Mà"
        ],
        "explain": "\"Ọmọ\" = Child.",
        "explainFr": "« Ọmọ » = Enfant."
      },
      {
        "id": "yo-s1c6-q18",
        "type": "multiple-choice",
        "question": "What does \"Báwo ni ilé?\" mean?",
        "questionFr": "Que veut dire « Báwo ni ilé? » ?",
        "correctAnswer": "How is your family?",
        "options": [
          "Older brother or sister",
          "They are fine",
          "Younger brother or sister",
          "How is your family?"
        ],
        "correctAnswerFr": "Comment va ta famille ?",
        "optionsFr": [
          "Grand frère ou grande sœur",
          "Ils vont bien",
          "Petit frère ou petite sœur",
          "Comment va ta famille ?"
        ],
        "explain": "\"Ilé\" = house, home, and also the family in it.",
        "explainFr": "« Ilé » = maison, et aussi la famille."
      },
      {
        "id": "yo-s1c6-q19",
        "type": "multiple-choice",
        "question": "You leave the palace. What do you say to the chief?",
        "questionFr": "Tu quittes le palais. Que dis-tu au chef ?",
        "correctAnswer": "Ó dàbọ̀, sà",
        "options": [
          "Ó dàbọ̀, sà",
          "Ó dàbọ̀",
          "Mo dé",
          "Káàbọ̀"
        ],
        "explain": "To an elder, add \"sà\" (sir) or \"mà\" (madam).",
        "explainFr": "À un ancien, ajoute « sà » ou « mà »."
      },
      {
        "id": "yo-s1c6-q20",
        "type": "type-answer",
        "question": "Type \"Long time no see\" in Yoruba",
        "questionFr": "Écris « Ça fait longtemps » en yoruba",
        "correctAnswer": "Ẹ kú àtijọ́",
        "explain": "\"Ẹ kú àtijọ́\" = Long time no see.",
        "explainFr": "« Ẹ kú àtijọ́ » = Ça fait longtemps."
      }
    ]
  },
  {
    "id": "yo-s1c-7",
    "stageId": "yoruba-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Ìdánwò ọ̀wọ̀: the chief's respect test",
    "titleFr": "Ìdánwò ọ̀wọ̀ : l'épreuve du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "yo-s1c7-q1",
        "type": "multiple-choice",
        "question": "The chief's respect test. He walks in while you sit. What do you do first?",
        "questionFr": "L'épreuve du respect. Le chef entre alors que tu es assis. Que fais-tu d'abord ?",
        "correctAnswer": "Stand up and greet him",
        "options": [
          "Stand up and greet him",
          "Stay seated",
          "Walk away",
          "Wave from far"
        ],
        "correctAnswerFr": "Me lever et le saluer",
        "optionsFr": [
          "Me lever et le saluer",
          "Rester assis",
          "M'en aller",
          "Faire signe de loin"
        ],
        "talk": {
          "who": "elder",
          "line": "Ẹ kú ìjókòó o!",
          "wave": true,
          "reply": "Ó dáa!"
        }
      },
      {
        "id": "yo-s1c7-m1",
        "type": "multiple-choice",
        "question": "What does \"Ẹ kú ìjókòó\" mean?",
        "questionFr": "Que veut dire « Ẹ kú ìjókòó » ?",
        "correctAnswer": "Greetings as you sit",
        "options": [
          "Happy festival",
          "Greetings as you sit",
          "Congratulations",
          "Well done at work"
        ],
        "correctAnswerFr": "Salut, vous qui êtes assis",
        "optionsFr": [
          "Bonne fête",
          "Salut, vous qui êtes assis",
          "Félicitations",
          "Bon travail"
        ],
        "explain": "\"Ẹ kú ìjókòó\" greets people who are sitting down.",
        "explainFr": "« Ẹ kú ìjókòó » salue des gens assis."
      },
      {
        "id": "yo-s1c7-m2",
        "type": "type-answer",
        "question": "Type \"Well done at work\" in Yoruba",
        "questionFr": "Écris « Bon travail » en yoruba",
        "correctAnswer": "Ẹ kú iṣẹ́",
        "explain": "\"Ẹ kú iṣẹ́\" = Well done at work.",
        "explainFr": "« Ẹ kú iṣẹ́ » = Bon travail."
      },
      {
        "id": "yo-s1c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Younger brother or sister\" in Yoruba?",
        "questionFr": "Comment dit-on « Petit frère ou petite sœur » en yoruba ?",
        "correctAnswer": "Àbúrò",
        "options": [
          "Báwo ni àwọn ọmọ?",
          "Wọ́n wà dáadáa",
          "Àbúrò",
          "Ilé wà dáadáa"
        ],
        "explain": "\"Àbúrò\" = Younger brother or sister.",
        "explainFr": "« Àbúrò » = Petit frère ou petite sœur."
      },
      {
        "id": "yo-s1c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Mother, madam\" in Yoruba?",
        "questionFr": "Comment dit-on « Mère, madame » en yoruba ?",
        "correctAnswer": "Màmá",
        "options": [
          "Bàbá",
          "Mà",
          "Màmá",
          "Sà"
        ],
        "explain": "\"Màmá\" = Mother, madam.",
        "explainFr": "« Màmá » = Mère, madame."
      },
      {
        "id": "yo-s1c7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Sir\" in Yoruba?",
        "questionFr": "Comment dit-on « Monsieur » en yoruba ?",
        "correctAnswer": "Sà",
        "options": [
          "Ìdọ̀bálẹ̀",
          "Ìkúnlẹ̀",
          "Sà",
          "Mà"
        ],
        "explain": "\"Sà\" = Sir.",
        "explainFr": "« Sà » = Monsieur."
      },
      {
        "id": "yo-s1c7-m6",
        "type": "multiple-choice",
        "question": "What does \"Ẹ̀gbọ́n\" mean?",
        "questionFr": "Que veut dire « Ẹ̀gbọ́n » ?",
        "correctAnswer": "Older brother or sister",
        "options": [
          "Greet your mother for me",
          "They are fine",
          "Older brother or sister",
          "How is your family?"
        ],
        "correctAnswerFr": "Grand frère ou grande sœur",
        "optionsFr": [
          "Salue ta mère pour moi",
          "Ils vont bien",
          "Grand frère ou grande sœur",
          "Comment va ta famille ?"
        ],
        "explain": "\"Ẹ̀gbọ́n\" = Older brother or sister.",
        "explainFr": "« Ẹ̀gbọ́n » = Grand frère ou grande sœur."
      },
      {
        "id": "yo-s1c7-m7",
        "type": "multiple-choice",
        "question": "You step on the chief's foot. What do you say?",
        "questionFr": "Tu marches sur le pied du chef. Que dis-tu ?",
        "correctAnswer": "Ẹ má bínú, sà",
        "options": [
          "Ẹ má bínú, sà",
          "Má bínú",
          "O ṣé",
          "Káàbọ̀"
        ],
        "explain": "To an elder: \"Ẹ má bínú\" + \"sà\".",
        "explainFr": "À un ancien : « Ẹ má bínú » + « sà »."
      },
      {
        "id": "yo-s1c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"You (polite)\" in Yoruba?",
        "questionFr": "Comment dit-on « Vous » en yoruba ?",
        "correctAnswer": "Ẹ",
        "options": [
          "O ṣé",
          "Ẹ má bínú",
          "Ẹ",
          "Ìwọ"
        ],
        "explain": "\"Ẹ\" = you, for elders, strangers and groups.",
        "explainFr": "« Ẹ » = vous, pour les anciens, les inconnus et les groupes."
      },
      {
        "id": "yo-s1c7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Madam\" in Yoruba?",
        "questionFr": "Comment dit-on « Madame » en yoruba ?",
        "correctAnswer": "Mà",
        "options": [
          "Ìdọ̀bálẹ̀",
          "Bàbá",
          "Sà",
          "Mà"
        ],
        "explain": "\"Mà\" = Madam.",
        "explainFr": "« Mà » = Madame."
      },
      {
        "id": "yo-s1c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Well done at work\" in Yoruba?",
        "questionFr": "Comment dit-on « Bon travail » en yoruba ?",
        "correctAnswer": "Ẹ kú iṣẹ́",
        "options": [
          "Ẹ kú iṣẹ́",
          "Ẹ kú ọdún",
          "Ẹ kú ìjókòó",
          "Ẹ kú ilé"
        ],
        "explain": "\"Ẹ kú iṣẹ́\" = Well done at work.",
        "explainFr": "« Ẹ kú iṣẹ́ » = Bon travail."
      },
      {
        "id": "yo-s1c7-m11",
        "type": "multiple-choice",
        "question": "Do what Bísí says: \"Ẹ jọ̀ọ́, gbé obì wá fún Olóyè.\"",
        "questionFr": "Fais ce que dit Bísí : « Ẹ jọ̀ọ́, gbé obì wá fún Olóyè. »",
        "correctAnswer": "Bring the kola",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Apporte la kola",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "Kola (obì) for the chief: welcome and respect.",
        "explainFr": "La kola (obì) pour le chef : accueil et respect.",
        "act": {
          "scene": "obi",
          "line": "Ẹ jọ̀ọ́, gbé obì wá fún Olóyè.",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "yo-s1c7-m12",
        "type": "multiple-choice",
        "question": "Why do Yoruba people greet elders this way?",
        "questionFr": "Pourquoi les Yoruba saluent-ils les anciens ainsi ?",
        "correctAnswer": "To show respect",
        "options": [
          "To show respect",
          "Because they are tired",
          "To ask for money",
          "It is a game"
        ],
        "correctAnswerFr": "Pour montrer le respect",
        "optionsFr": [
          "Pour montrer le respect",
          "Parce qu'ils sont fatigués",
          "Pour demander de l'argent",
          "C'est un jeu"
        ],
        "explain": "Respect for elders (ọ̀wọ̀) is at the heart of Yoruba manners.",
        "explainFr": "Le respect des anciens (ọ̀wọ̀) est au cœur des manières yoruba."
      },
      {
        "id": "yo-s1c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Older brother or sister\" in Yoruba?",
        "questionFr": "Comment dit-on « Grand frère ou grande sœur » en yoruba ?",
        "correctAnswer": "Ẹ̀gbọ́n",
        "options": [
          "Ẹ̀gbọ́n",
          "Wọ́n wà dáadáa",
          "Ilé wà dáadáa",
          "Báwo ni ilé?"
        ],
        "explain": "\"Ẹ̀gbọ́n\" = Older brother or sister.",
        "explainFr": "« Ẹ̀gbọ́n » = Grand frère ou grande sœur."
      },
      {
        "id": "yo-s1c7-m14",
        "type": "multiple-choice",
        "question": "What does \"Báwo ni àwọn ọmọ?\" mean?",
        "questionFr": "Que veut dire « Báwo ni àwọn ọmọ? » ?",
        "correctAnswer": "How are the children?",
        "options": [
          "Younger brother or sister",
          "How are the children?",
          "They are fine",
          "How is your family?"
        ],
        "correctAnswerFr": "Comment vont les enfants ?",
        "optionsFr": [
          "Petit frère ou petite sœur",
          "Comment vont les enfants ?",
          "Ils vont bien",
          "Comment va ta famille ?"
        ],
        "explain": "\"Báwo ni àwọn ọmọ?\" = How are the children?",
        "explainFr": "« Báwo ni àwọn ọmọ? » = Comment vont les enfants ?"
      },
      {
        "id": "yo-s1c7-m15",
        "type": "multiple-choice",
        "question": "What does \"O ṣé\" mean?",
        "questionFr": "Que veut dire « O ṣé » ?",
        "correctAnswer": "Thank you (to a friend)",
        "options": [
          "Thank you (to a friend)",
          "Thank you (polite)",
          "Sorry (to a friend)",
          "You (to a friend)"
        ],
        "correctAnswerFr": "Merci (à un ami)",
        "optionsFr": [
          "Merci (à un ami)",
          "Merci (poli)",
          "Pardon (à un ami)",
          "Tu, toi"
        ],
        "explain": "\"O ṣé\" = Thank you (to a friend).",
        "explainFr": "« O ṣé » = Merci (à un ami)."
      },
      {
        "id": "yo-s1c7-m16",
        "type": "multiple-choice",
        "question": "What does \"Ẹ jọ̀ọ́\" mean?",
        "questionFr": "Que veut dire « Ẹ jọ̀ọ́ » ?",
        "correctAnswer": "Please (polite)",
        "options": [
          "Sorry (polite)",
          "Thank you (polite)",
          "Please (polite)",
          "Sorry (to a friend)"
        ],
        "correctAnswerFr": "S'il vous plaît",
        "optionsFr": [
          "Pardon (poli)",
          "Merci (poli)",
          "S'il vous plaît",
          "Pardon (à un ami)"
        ],
        "explain": "\"Ẹ jọ̀ọ́\" = Please (polite).",
        "explainFr": "« Ẹ jọ̀ọ́ » = S'il vous plaît."
      },
      {
        "id": "yo-s1c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Happy festival\" in Yoruba?",
        "questionFr": "Comment dit-on « Bonne fête » en yoruba ?",
        "correctAnswer": "Ẹ kú ọdún",
        "options": [
          "Ẹ kú oríire",
          "Ẹ kú ìjókòó",
          "Ẹ kú ọdún",
          "Ẹ kú àtijọ́"
        ],
        "explain": "\"Ẹ kú ọdún\" = greetings for the festival, the new year.",
        "explainFr": "« Ẹ kú ọdún » = vœux de fête, de nouvel an."
      },
      {
        "id": "yo-s1c7-m18",
        "type": "multiple-choice",
        "question": "Do what Olóyè Àjàyí says: \"Jókòó.\"",
        "questionFr": "Fais ce que dit Olóyè Àjàyí : « Jókòó. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring the kola"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte la kola"
        ],
        "explain": "Sit when the chief tells you to.",
        "explainFr": "Assieds-toi quand le chef te le dit.",
        "act": {
          "scene": "obi",
          "line": "Jókòó.",
          "npc": "elder"
        }
      },
      {
        "id": "yo-s1c7-q20",
        "type": "multiple-choice",
        "question": "The chief smiles. What is \"ọmọlúàbí\"?",
        "questionFr": "Le chef sourit. Qu'est-ce qu'un « ọmọlúàbí » ?",
        "correctAnswer": "A well-mannered person",
        "options": [
          "A well-mannered person",
          "A market trader",
          "A drummer",
          "A farmer"
        ],
        "correctAnswerFr": "Une personne bien élevée",
        "optionsFr": [
          "Une personne bien élevée",
          "Un commerçant",
          "Un tambourineur",
          "Un fermier"
        ],
        "explain": "\"Ọmọlúàbí\" = a person of good character and manners: the Yoruba ideal. You are one now!",
        "explainFr": "« Ọmọlúàbí » = une personne de bon caractère : l'idéal yoruba. Tu en es un maintenant !",
        "talk": {
          "who": "elder",
          "line": "Ọmọlúàbí ni ọ́!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // <<< new course end
  // (old 'Basic Greetings' removed 12/11: the new stage 1 teaches greetings; git history has it)

  // STAGE 1 - MISSION 2: COMMON PHRASES (20 questions, 10 will be randomly selected)
  {
    id: 'yo-vocab-2',
    type: 'vocabulary',
    title: 'Common Phrases',
    titleFr: 'Phrases courantes',
    level: 1,
    xpReward: 10,
    exercises: [
      {
        id: 'yo-v21',
        type: 'multiple-choice',
        question: 'How do you say "What is your name?" in Yoruba?',
        questionFr: 'Comment dit-on "Comment vous appelez-vous?" en Yoruba?',
        correctAnswer: 'Kini orukọ rẹ?',
        options: ['Kini orukọ rẹ?', 'Bawo ni o?', 'Nibo ni o wa?', 'Melọ ni o dọgba?']
      },
      {
        id: 'yo-v22',
        type: 'multiple-choice',
        question: 'What does "Kini orukọ rẹ?" mean?',
        questionFr: 'Que signifie "Kini orukọ rẹ?"?',
        correctAnswer: 'What is your name?',
        options: ['What is your name?', 'How are you?', 'Where do you live?', 'How old are you?']
      },
      {
        id: 'yo-v23',
        type: 'type-answer',
        question: 'Type "My name is..." in Yoruba',
        questionFr: 'Tapez "Je m\'appelle..." en Yoruba',
        correctAnswer: 'Orukọ mi ni...'
      },
      {
        id: 'yo-v24',
        type: 'multiple-choice',
        question: 'How do you say "Where are you from?" in Yoruba?',
        questionFr: 'Comment dit-on "D\'où venez-vous?" en Yoruba?',
        correctAnswer: 'Nibo lo ti wa?',
        acceptedAnswers: ['Nibo ni o ti wa?'],
        options: ['Nibo lo ti wa?', 'Kini orukọ rẹ?', 'Bawo ni o?', 'Nibo ni o ngbe?']
      },
      {
        id: 'yo-v25',
        type: 'multiple-choice',
        question: '"Nibo ni o wa?" means:',
        questionFr: '"Nibo ni o wa?" signifie:',
        correctAnswer: 'Where are you from?',
        options: ['Where are you from?', 'Where do you live?', 'Where are you going?', 'Where is it?']
      },
      {
        id: 'yo-v26',
        type: 'type-answer',
        question: 'Type "I am from..." in Yoruba',
        questionFr: 'Tapez "Je viens de..." en Yoruba',
        correctAnswer: 'Mo wa lati...'
      },
      {
        id: 'yo-v27',
        type: 'multiple-choice',
        question: 'How do you say "How old are you?" in Yoruba?',
        questionFr: 'Comment dit-on "Quel âge avez-vous?" en Yoruba?',
        correctAnswer: 'Ọmọ ọdun melo ni ọ?',
        options: ['Ọmọ ọdun melo ni ọ?', 'Kini orukọ rẹ?', 'Bawo ni o?', 'Nibo ni o wa?']
      },
      {
        id: 'yo-v28',
        type: 'multiple-choice',
        question: 'What does "Melọ ni o dọgba?" mean?',
        questionFr: 'Que signifie "Melọ ni o dọgba?"?',
        correctAnswer: 'How old are you?',
        options: ['How old are you?', 'What is your name?', 'How are you?', 'Where are you from?']
      },
      {
        id: 'yo-v29',
        type: 'type-answer',
        question: 'Type "I am ... years old" in Yoruba',
        questionFr: 'Tapez "J\'ai ... ans" en Yoruba',
        correctAnswer: 'Mo jẹ ọmọ ọdun...'
      },
      {
        id: 'yo-v30',
        type: 'multiple-choice',
        question: 'How do you say "Where do you live?" in Yoruba?',
        questionFr: 'Comment dit-on "Où habitez-vous?" en Yoruba?',
        correctAnswer: 'Nibo ni o ngbe?',
        options: ['Nibo ni o ngbe?', 'Nibo ni o wa?', 'Nibo ni o nlo?', 'Kini orukọ rẹ?']
      },
      {
        id: 'yo-v31',
        type: 'multiple-choice',
        question: '"Nibo ni o ngbe?" means:',
        questionFr: '"Nibo ni o ngbe?" signifie:',
        correctAnswer: 'Where do you live?',
        options: ['Where do you live?', 'Where are you from?', 'Where are you going?', 'Where is it?']
      },
      {
        id: 'yo-v32',
        type: 'type-answer',
        question: 'Type "I live in..." in Yoruba',
        questionFr: 'Tapez "J\'habite à..." en Yoruba',
        correctAnswer: 'Mo ngbe ni...'
      },
      {
        id: 'yo-v33',
        type: 'multiple-choice',
        question: 'How do you say "What do you do?" in Yoruba?',
        questionFr: 'Comment dit-on "Que faites-vous?" en Yoruba?',
        correctAnswer: 'Kini ni o nṣe?',
        options: ['Kini ni o nṣe?', 'Kini orukọ rẹ?', 'Bawo ni o?', 'Nibo ni o wa?']
      },
      {
        id: 'yo-v34',
        type: 'multiple-choice',
        question: 'What does "Kini ni o nṣe?" mean?',
        questionFr: 'Que signifie "Kini ni o nṣe?"?',
        correctAnswer: 'What do you do?',
        options: ['What do you do?', 'What is your name?', 'How are you?', 'Where are you from?']
      },
      {
        id: 'yo-v35',
        type: 'type-answer',
        question: 'Type "I am a student" in Yoruba',
        questionFr: 'Tapez "Je suis étudiant" en Yoruba',
        correctAnswer: 'Akẹkọ ni mi',
        acceptedAnswers: ['Emi ni akẹkọ']
      },
      {
        id: 'yo-v36',
        type: 'multiple-choice',
        question: 'How do you say "I am a teacher" in Yoruba?',
        questionFr: 'Comment dit-on "Je suis enseignant" en Yoruba?',
        correctAnswer: 'Olukọ ni mi',
        acceptedAnswers: ['Emi ni olukọ'],
        options: ['Olukọ ni mi', 'Emi ni akẹkọ', 'Emi ni dokita', 'Emi ni oṣiṣẹ']
      },
      {
        id: 'yo-v37',
        type: 'multiple-choice',
        question: 'What does "Emi ni olukọ" mean?',
        questionFr: 'Que signifie "Emi ni olukọ"?',
        correctAnswer: 'I am a teacher',
        options: ['I am a teacher', 'I am a student', 'I am a doctor', 'I am a worker']
      },
      {
        id: 'yo-v38',
        type: 'type-answer',
        question: 'Type "I am a doctor" in Yoruba',
        questionFr: 'Tapez "Je suis médecin" en Yoruba',
        correctAnswer: 'Dokita ni mi',
        acceptedAnswers: ['Emi ni dokita']
      },
      {
        id: 'yo-v39',
        type: 'multiple-choice',
        question: 'How do you say "I am learning Yoruba" in Yoruba?',
        questionFr: 'Comment dit-on "J\'apprends le Yoruba" en Yoruba?',
        correctAnswer: 'Mo nkọ Yoruba',
        options: ['Mo nkọ Yoruba', 'Mo nkọ Gẹẹsi', 'Mo nkọ Faransé', 'Mo nkọ Larubawa']
      },
      {
        id: 'yo-v40',
        type: 'multiple-choice',
        question: 'What does "Mo nkọ Yoruba" mean?',
        questionFr: 'Que signifie "Mo nkọ Yoruba"?',
        correctAnswer: 'I am learning Yoruba',
        options: ['I am learning Yoruba', 'I am learning English', 'I am learning French', 'I am learning Arabic']
      }
    ]
  },

  // STAGE 1 - MISSION 3: BASIC WORDS (20 questions, 10 will be randomly selected)
  {
    id: 'yo-vocab-3',
    type: 'vocabulary',
    title: 'Basic Words',
    titleFr: 'Mots de base',
    level: 1,
    xpReward: 10,
    exercises: [
      {
        id: 'yo-v41',
        type: 'multiple-choice',
        question: 'How do you say "Yes" in Yoruba?',
        questionFr: 'Comment dit-on "Oui" en Yoruba?',
        correctAnswer: 'Beeni',
        options: ['Beeni', 'Rara', 'Jowo', 'Bawo ni']
      },
      {
        id: 'yo-v42',
        type: 'multiple-choice',
        question: 'What does "Beeni" mean?',
        questionFr: 'Que signifie "Beeni"?',
        correctAnswer: 'Yes',
        options: ['Yes', 'No', 'Please', 'Hello']
      },
      {
        id: 'yo-v43',
        type: 'type-answer',
        question: 'Type "No" in Yoruba',
        questionFr: 'Tapez "Non" en Yoruba',
        correctAnswer: 'Rara'
      },
      {
        id: 'yo-v44',
        type: 'multiple-choice',
        question: 'How do you say "Water" in Yoruba?',
        questionFr: 'Comment dit-on "Eau" en Yoruba?',
        correctAnswer: 'Omi',
        options: ['Omi', 'Ounjẹ', 'Ile', 'Owo']
      },
      {
        id: 'yo-v45',
        type: 'multiple-choice',
        question: '"Omi" means:',
        questionFr: '"Omi" signifie:',
        correctAnswer: 'Water',
        options: ['Water', 'Food', 'House', 'Money']
      },
      {
        id: 'yo-v46',
        type: 'type-answer',
        question: 'Type "Food" in Yoruba',
        questionFr: 'Tapez "Nourriture" en Yoruba',
        correctAnswer: 'Ounjẹ'
      },
      {
        id: 'yo-v47',
        type: 'multiple-choice',
        question: 'How do you say "House" in Yoruba?',
        questionFr: 'Comment dit-on "Maison" en Yoruba?',
        correctAnswer: 'Ile',
        options: ['Ile', 'Omi', 'Ounjẹ', 'Owo']
      },
      {
        id: 'yo-v48',
        type: 'multiple-choice',
        question: 'What does "Ile" mean?',
        questionFr: 'Que signifie "Ile"?',
        correctAnswer: 'House',
        options: ['House', 'Water', 'Food', 'Money']
      },
      {
        id: 'yo-v49',
        type: 'type-answer',
        question: 'Type "Money" in Yoruba',
        questionFr: 'Tapez "Argent" en Yoruba',
        correctAnswer: 'Owo'
      },
      {
        id: 'yo-v50',
        type: 'multiple-choice',
        question: 'How do you say "Book" in Yoruba?',
        questionFr: 'Comment dit-on "Livre" en Yoruba?',
        correctAnswer: 'Iwe',
        options: ['Iwe', 'Owo', 'Ile', 'Ounjẹ']
      },
      {
        id: 'yo-v51',
        type: 'multiple-choice',
        question: '"Iwe" means:',
        questionFr: '"Iwe" signifie:',
        correctAnswer: 'Book',
        options: ['Book', 'Money', 'House', 'Food']
      },
      {
        id: 'yo-v52',
        type: 'type-answer',
        question: 'Type "Car" in Yoruba',
        questionFr: 'Tapez "Voiture" en Yoruba',
        correctAnswer: 'Mọto'
      },
      {
        id: 'yo-v53',
        type: 'multiple-choice',
        question: 'How do you say "Tree" in Yoruba?',
        questionFr: 'Comment dit-on "Arbre" en Yoruba?',
        correctAnswer: 'Igi',
        options: ['Igi', 'Mọto', 'Iwe', 'Owo']
      },
      {
        id: 'yo-v54',
        type: 'multiple-choice',
        question: 'What does "Igi" mean?',
        questionFr: 'Que signifie "Igi"?',
        correctAnswer: 'Tree',
        options: ['Tree', 'Car', 'Book', 'Money']
      },
      {
        id: 'yo-v55',
        type: 'type-answer',
        question: 'Type "Sun" in Yoruba',
        questionFr: 'Tapez "Soleil" en Yoruba',
        correctAnswer: 'Oorun'
      },
      {
        id: 'yo-v56',
        type: 'multiple-choice',
        question: 'How do you say "Moon" in Yoruba?',
        questionFr: 'Comment dit-on "Lune" en Yoruba?',
        correctAnswer: 'Oṣupa',
        options: ['Oṣupa', 'Oorun', 'Igi', 'Mọto']
      },
      {
        id: 'yo-v57',
        type: 'multiple-choice',
        question: 'What does "Oṣupa" mean?',
        questionFr: 'Que signifie "Oṣupa"?',
        correctAnswer: 'Moon',
        options: ['Moon', 'Sun', 'Tree', 'Car']
      },
      {
        id: 'yo-v58',
        type: 'type-answer',
        question: 'Type "Fire" in Yoruba',
        questionFr: 'Tapez "Feu" en Yoruba',
        correctAnswer: 'Ina'
      },
      {
        id: 'yo-v59',
        type: 'multiple-choice',
        question: 'How do you say "Earth" in Yoruba?',
        questionFr: 'Comment dit-on "Terre" en Yoruba?',
        correctAnswer: 'Aye',
        options: ['Aye', 'Ina', 'Oṣupa', 'Oorun']
      },
      {
        id: 'yo-v60',
        type: 'multiple-choice',
        question: 'What does "Aye" mean?',
        questionFr: 'Que signifie "Aye"?',
        correctAnswer: 'Earth',
        options: ['Earth', 'Fire', 'Moon', 'Sun']
      }
    ]
  },

  // STAGE 1 - MISSION 4: ESSENTIAL VOCABULARY (20 questions, 10 will be randomly selected)
  {
    id: 'yo-vocab-4',
    type: 'vocabulary',
    title: 'Essential Vocabulary',
    titleFr: 'Vocabulaire essentiel',
    level: 1,
    xpReward: 10,
    exercises: [
      {
        id: 'yo-v61',
        type: 'multiple-choice',
        question: 'How do you say "Family" in Yoruba?',
        questionFr: 'Comment dit-on "Famille" en Yoruba?',
        correctAnswer: 'Ebi',
        options: ['Ebi', 'Ore', 'Oṣiṣẹ', 'Olukọ']
      },
      {
        id: 'yo-v62',
        type: 'multiple-choice',
        question: 'What does "Ebi" mean?',
        questionFr: 'Que signifie "Ebi"?',
        correctAnswer: 'Family',
        options: ['Family', 'Friends', 'Workers', 'Teachers']
      },
      {
        id: 'yo-v63',
        type: 'type-answer',
        question: 'Type "Mother" in Yoruba',
        questionFr: 'Tapez "Mère" en Yoruba',
        correctAnswer: 'Iya'
      },
      {
        id: 'yo-v64',
        type: 'multiple-choice',
        question: 'How do you say "Father" in Yoruba?',
        questionFr: 'Comment dit-on "Père" en Yoruba?',
        correctAnswer: 'Baba',
        options: ['Baba', 'Iya', 'Omo', 'Aburo']
      },
      {
        id: 'yo-v65',
        type: 'multiple-choice',
        question: '"Baba" means:',
        questionFr: '"Baba" signifie:',
        correctAnswer: 'Father',
        options: ['Father', 'Mother', 'Child', 'Sister']
      },
      {
        id: 'yo-v66',
        type: 'type-answer',
        question: 'Type "Child" in Yoruba',
        questionFr: 'Tapez "Enfant" en Yoruba',
        correctAnswer: 'Omo'
      },
      {
        id: 'yo-v67',
        type: 'multiple-choice',
        question: 'How do you say "Brother" in Yoruba?',
        questionFr: 'Comment dit-on "Frère" en Yoruba?',
        correctAnswer: 'Arakunrin',
        options: ['Arakunrin', 'Arabinrin', 'Baba', 'Iya']
      },
      {
        id: 'yo-v68',
        type: 'multiple-choice',
        question: 'What does "Aburo" mean?',
        questionFr: 'Que signifie "Aburo"?',
        correctAnswer: 'Brother',
        options: ['Brother', 'Sister', 'Father', 'Mother']
      },
      {
        id: 'yo-v69',
        type: 'type-answer',
        question: 'Type "Sister" in Yoruba',
        questionFr: 'Tapez "Sœur" en Yoruba',
        correctAnswer: 'Arabinrin'
      },
      {
        id: 'yo-v70',
        type: 'multiple-choice',
        question: 'How do you say "Friend" in Yoruba?',
        questionFr: 'Comment dit-on "Ami" en Yoruba?',
        correctAnswer: 'Ore',
        options: ['Ore', 'Ebi', 'Oṣiṣẹ', 'Olukọ']
      },
      {
        id: 'yo-v71',
        type: 'multiple-choice',
        question: '"Ore" means:',
        questionFr: '"Ore" signifie:',
        correctAnswer: 'Friend',
        options: ['Friend', 'Family', 'Worker', 'Teacher']
      },
      {
        id: 'yo-v72',
        type: 'type-answer',
        question: 'Type "Work" in Yoruba',
        questionFr: 'Tapez "Travail" en Yoruba',
        correctAnswer: 'Iṣẹ'
      },
      {
        id: 'yo-v73',
        type: 'multiple-choice',
        question: 'How do you say "School" in Yoruba?',
        questionFr: 'Comment dit-on "École" en Yoruba?',
        correctAnswer: 'Ile-ẹkọ',
        options: ['Ile-ẹkọ', 'Ile-iṣẹ', 'Oja', 'Ile-iwosan']
      },
      {
        id: 'yo-v74',
        type: 'multiple-choice',
        question: 'What does "Ile-ẹkọ" mean?',
        questionFr: 'Que signifie "Ile-ẹkọ"?',
        correctAnswer: 'School',
        options: ['School', 'Office', 'Market', 'Hospital']
      },
      {
        id: 'yo-v75',
        type: 'type-answer',
        question: 'Type "Market" in Yoruba',
        questionFr: 'Tapez "Marché" en Yoruba',
        correctAnswer: 'Oja'
      },
      {
        id: 'yo-v76',
        type: 'multiple-choice',
        question: 'How do you say "Hospital" in Yoruba?',
        questionFr: 'Comment dit-on "Hôpital" en Yoruba?',
        correctAnswer: 'Ile-iwosan',
        options: ['Ile-iwosan', 'Ile-ẹkọ', 'Ile-iṣẹ', 'Oja']
      },
      {
        id: 'yo-v77',
        type: 'multiple-choice',
        question: 'What does "Ile-iwosan" mean?',
        questionFr: 'Que signifie "Ile-iwosan"?',
        correctAnswer: 'Hospital',
        options: ['Hospital', 'School', 'Office', 'Market']
      },
      {
        id: 'yo-v78',
        type: 'type-answer',
        question: 'Type "Church" in Yoruba',
        questionFr: 'Tapez "Église" en Yoruba',
        correctAnswer: 'Ṣọọṣi',
        acceptedAnswers: ['Ile ijọsin']
      },
      {
        id: 'yo-v79',
        type: 'multiple-choice',
        question: 'How do you say "Time" in Yoruba?',
        questionFr: 'Comment dit-on "Temps" en Yoruba?',
        correctAnswer: 'Aago',
        options: ['Aago', 'Ojọ', 'Oṣu', 'Ọdun']
      },
      {
        id: 'yo-v80',
        type: 'multiple-choice',
        question: 'What does "Aago" mean?',
        questionFr: 'Que signifie "Aago"?',
        correctAnswer: 'Time',
        options: ['Time', 'Day', 'Month', 'Year']
      }
    ]
  },

  // STAGE 1 - MISSION 5: PRACTICE & REVIEW (20 questions, 10 will be randomly selected)
  {
    id: 'yo-vocab-5',
    type: 'vocabulary',
    title: 'Practice & Review',
    titleFr: 'Pratique et révision',
    level: 1,
    xpReward: 15,
    exercises: [
      {
        id: 'yo-v81',
        type: 'multiple-choice',
        question: 'Complete: "Bawo ___?" (How are you?)',
        questionFr: 'Complétez : "Bawo ___?" (Comment allez-vous ?)',
        correctAnswer: 'ni',
        options: ['ni', 'lo', 'ti', 'si']
      },
      {
        id: 'yo-v82',
        type: 'multiple-choice',
        question: 'What is the correct response to "Bawo ni o?"',
        questionFr: 'Quelle est la bonne réponse à "Bawo ni o?"?',
        correctAnswer: 'Mo wa daadaa',
        options: ['Mo wa daadaa', 'Orukọ mi ni...', 'Mo wa lati...', 'Mo ngbe ni...']
      },
      {
        id: 'yo-v83',
        type: 'type-answer',
        question: 'Type the Yoruba word for "Thank you"',
        questionFr: 'Tapez le mot Yoruba pour "Merci"',
        correctAnswer: 'E se'
      },
      {
        id: 'yo-v84',
        type: 'multiple-choice',
        question: 'How do you say "Good morning" in Yoruba?',
        questionFr: 'Comment dit-on "Bonjour" (matin) en Yoruba?',
        correctAnswer: 'E kaaro',
        options: ['E kaaro', 'E kaasan', 'E ku ale', 'Bawo ni']
      },
      {
        id: 'yo-v85',
        type: 'multiple-choice',
        question: 'What does "O dabo" mean?',
        questionFr: 'Que signifie "O dabo"?',
        correctAnswer: 'Goodbye',
        options: ['Goodbye', 'Hello', 'Thank you', 'Please']
      },
      {
        id: 'yo-v86',
        type: 'type-answer',
        question: 'Type "Please" in Yoruba',
        questionFr: 'Tapez "S\'il vous plaît" en Yoruba',
        correctAnswer: 'Jowo'
      },
      {
        id: 'yo-v87',
        type: 'multiple-choice',
        question: 'How do you say "Water" in Yoruba?',
        questionFr: 'Comment dit-on "Eau" en Yoruba?',
        correctAnswer: 'Omi',
        options: ['Omi', 'Ounjẹ', 'Ile', 'Owo']
      },
      {
        id: 'yo-v88',
        type: 'multiple-choice',
        question: 'What does "Ounjẹ" mean?',
        questionFr: 'Que signifie "Ounjẹ"?',
        correctAnswer: 'Food',
        options: ['Food', 'Water', 'House', 'Money']
      },
      {
        id: 'yo-v89',
        type: 'type-answer',
        question: 'Type "House" in Yoruba',
        questionFr: 'Tapez "Maison" en Yoruba',
        correctAnswer: 'Ile'
      },
      {
        id: 'yo-v90',
        type: 'multiple-choice',
        question: 'How do you say "Family" in Yoruba?',
        questionFr: 'Comment dit-on "Famille" en Yoruba?',
        correctAnswer: 'Ebi',
        options: ['Ebi', 'Ore', 'Oṣiṣẹ', 'Olukọ']
      },
      {
        id: 'yo-v91',
        type: 'multiple-choice',
        question: 'What does "Iya" mean?',
        questionFr: 'Que signifie "Iya"?',
        correctAnswer: 'Mother',
        options: ['Mother', 'Father', 'Child', 'Sister']
      },
      {
        id: 'yo-v92',
        type: 'type-answer',
        question: 'Type "Father" in Yoruba',
        questionFr: 'Tapez "Père" en Yoruba',
        correctAnswer: 'Baba'
      },
      {
        id: 'yo-v93',
        type: 'multiple-choice',
        question: 'How do you say "School" in Yoruba?',
        questionFr: 'Comment dit-on "École" en Yoruba?',
        correctAnswer: 'Ile-ẹkọ',
        options: ['Ile-ẹkọ', 'Ile-iṣẹ', 'Oja', 'Ile-iwosan']
      },
      {
        id: 'yo-v94',
        type: 'multiple-choice',
        question: 'What does "Ore" mean?',
        questionFr: 'Que signifie "Ore"?',
        correctAnswer: 'Friend',
        options: ['Friend', 'Family', 'Worker', 'Teacher']
      },
      {
        id: 'yo-v95',
        type: 'type-answer',
        question: 'Type "Yes" in Yoruba',
        questionFr: 'Tapez "Oui" en Yoruba',
        correctAnswer: 'Beeni'
      },
      {
        id: 'yo-v96',
        type: 'multiple-choice',
        question: 'How do you say "No" in Yoruba?',
        questionFr: 'Comment dit-on "Non" en Yoruba?',
        correctAnswer: 'Rara',
        options: ['Rara', 'Beeni', 'Jowo', 'Bawo ni']
      },
      {
        id: 'yo-v97',
        type: 'multiple-choice',
        question: 'What does "Ile-iwosan" mean?',
        questionFr: 'Que signifie "Ile-iwosan"?',
        correctAnswer: 'Hospital',
        options: ['Hospital', 'School', 'Office', 'Market']
      },
      {
        id: 'yo-v98',
        type: 'type-answer',
        question: 'Type "Time" in Yoruba',
        questionFr: 'Tapez "Temps" en Yoruba',
        correctAnswer: 'Aago'
      },
      {
        id: 'yo-v99',
        type: 'multiple-choice',
        question: 'Complete: "Orukọ ___ ni Ade" (My name is Ade)',
        questionFr: 'Complétez : "Orukọ ___ ni Ade" (Je m\'appelle Ade)',
        correctAnswer: 'mi',
        options: ['mi', 'rẹ', 'wa', 'yin']
      },
      {
        id: 'yo-v100',
        type: 'multiple-choice',
        question: 'What is the Yoruba word for "Welcome"?',
        questionFr: 'Quel est le mot Yoruba pour "Bienvenue"?',
        correctAnswer: 'E kaabo',
        options: ['E kaabo', 'Bawo ni', 'E se', 'Jowo']
      }
    ]
  },

  // STAGE 2 - MISSION 6: DAILY LIFE (20 questions, 10 will be randomly selected)
  {
    id: 'yo-vocab-6',
    type: 'vocabulary',
    title: 'Daily Life',
    titleFr: 'Vie quotidienne',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'yo-v101',
        type: 'multiple-choice',
        question: 'How do you say "I wake up" in Yoruba?',
        questionFr: 'Comment dit-on "Je me réveille" en Yoruba?',
        correctAnswer: 'Mo ji',
        options: ['Mo ji', 'Mo sun', 'Mo jeun', 'Mo lọ si iṣẹ']
      },
      {
        id: 'yo-v102',
        type: 'multiple-choice',
        question: 'What does "Mo ji" mean?',
        questionFr: 'Que signifie "Mo ji"?',
        correctAnswer: 'I wake up',
        options: ['I wake up', 'I sleep', 'I eat', 'I go to work']
      },
      {
        id: 'yo-v103',
        type: 'type-answer',
        question: 'Type "I sleep" in Yoruba',
        questionFr: 'Tapez "Je dors" en Yoruba',
        correctAnswer: 'Mo sun'
      },
      {
        id: 'yo-v104',
        type: 'multiple-choice',
        question: 'How do you say "I eat" in Yoruba?',
        questionFr: 'Comment dit-on "Je mange" en Yoruba?',
        correctAnswer: 'Mo jeun',
        options: ['Mo jeun', 'Mo ji', 'Mo sun', 'Mo lọ si iṣẹ']
      },
      {
        id: 'yo-v105',
        type: 'multiple-choice',
        question: '"Mo jeun" means:',
        questionFr: '"Mo jeun" signifie:',
        correctAnswer: 'I eat',
        options: ['I eat', 'I wake up', 'I sleep', 'I go to work']
      },
      {
        id: 'yo-v106',
        type: 'type-answer',
        question: 'Type "I go to work" in Yoruba',
        questionFr: 'Tapez "Je vais au travail" en Yoruba',
        correctAnswer: 'Mo lọ si iṣẹ'
      },
      {
        id: 'yo-v107',
        type: 'multiple-choice',
        question: 'How do you say "I study" in Yoruba?',
        questionFr: 'Comment dit-on "J\'étudie" en Yoruba?',
        correctAnswer: 'Mo nkọ',
        options: ['Mo nkọ', 'Mo lọ si iṣẹ', 'Mo jeun', 'Mo ji']
      },
      {
        id: 'yo-v108',
        type: 'multiple-choice',
        question: 'What does "Mo nkọ" mean?',
        questionFr: 'Que signifie "Mo nkọ"?',
        correctAnswer: 'I study',
        options: ['I study', 'I go to work', 'I eat', 'I wake up']
      },
      {
        id: 'yo-v109',
        type: 'type-answer',
        question: 'Type "I play" in Yoruba',
        questionFr: 'Tapez "Je joue" en Yoruba',
        correctAnswer: 'Mo nṣere'
      },
      {
        id: 'yo-v110',
        type: 'multiple-choice',
        question: 'How do you say "I cook" in Yoruba?',
        questionFr: 'Comment dit-on "Je cuisine" en Yoruba?',
        correctAnswer: 'Mo nse ounjẹ',
        options: ['Mo nse ounjẹ', 'Mo nṣere', 'Mo nkọ', 'Mo lọ si iṣẹ']
      },
      {
        id: 'yo-v111',
        type: 'multiple-choice',
        question: '"Mo nse ounjẹ" means:',
        questionFr: '"Mo nse ounjẹ" signifie:',
        correctAnswer: 'I cook',
        options: ['I cook', 'I play', 'I study', 'I go to work']
      },
      {
        id: 'yo-v112',
        type: 'type-answer',
        question: 'Type "I clean" in Yoruba',
        questionFr: 'Tapez "Je nettoie" en Yoruba',
        correctAnswer: 'Mo n nu ile'
      },
      {
        id: 'yo-v113',
        type: 'multiple-choice',
        question: 'How do you say "I wash" in Yoruba?',
        questionFr: 'Comment dit-on "Je lave" en Yoruba?',
        correctAnswer: 'Mo nfọ',
        options: ['Mo nfọ', 'Mo nṣe ile', 'Mo nse ounjẹ', 'Mo nṣere']
      },
      {
        id: 'yo-v114',
        type: 'multiple-choice',
        question: 'What does "Mo nfọ" mean?',
        questionFr: 'Que signifie "Mo nfọ"?',
        correctAnswer: 'I wash',
        options: ['I wash', 'I clean', 'I cook', 'I play']
      },
      {
        id: 'yo-v115',
        type: 'type-answer',
        question: 'Type "I read" in Yoruba',
        questionFr: 'Tapez "Je lis" en Yoruba',
        correctAnswer: 'Mo nka iwe'
      },
      {
        id: 'yo-v116',
        type: 'multiple-choice',
        question: 'How do you say "I write" in Yoruba?',
        questionFr: 'Comment dit-on "J\'écris" en Yoruba?',
        correctAnswer: 'Mo nkọwe',
        options: ['Mo nkọwe', 'Mo nka iwe', 'Mo nfọ', 'Mo nṣe ile']
      },
      {
        id: 'yo-v117',
        type: 'multiple-choice',
        question: 'What does "Mo nkọwe" mean?',
        questionFr: 'Que signifie "Mo nkọwe"?',
        correctAnswer: 'I write',
        options: ['I write', 'I read', 'I wash', 'I clean']
      },
      {
        id: 'yo-v118',
        type: 'type-answer',
        question: 'Type "I listen" in Yoruba',
        questionFr: 'Tapez "J\'écoute" en Yoruba',
        correctAnswer: 'Mo n tẹtisi'
      },
      {
        id: 'yo-v119',
        type: 'multiple-choice',
        question: 'How do you say "I speak" in Yoruba?',
        questionFr: 'Comment dit-on "Je parle" en Yoruba?',
        correctAnswer: 'Mo nsọrọ',
        options: ['Mo nsọrọ', 'Mo ngboran', 'Mo nkọwe', 'Mo nka iwe']
      },
      {
        id: 'yo-v120',
        type: 'multiple-choice',
        question: 'What does "Mo nsọrọ" mean?',
        questionFr: 'Que signifie "Mo nsọrọ"?',
        correctAnswer: 'I speak',
        options: ['I speak', 'I listen', 'I write', 'I read']
      }
    ]
  },

  // STAGE 2 - MISSION 7: MORE PHRASES (20 questions, 10 will be randomly selected)
  {
    id: 'yo-vocab-7',
    type: 'vocabulary',
    title: 'More Phrases',
    titleFr: 'Plus de phrases',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'yo-v121',
        type: 'multiple-choice',
        question: 'How do you say "I am hungry" in Yoruba?',
        questionFr: 'Comment dit-on "J\'ai faim" en Yoruba?',
        correctAnswer: 'Ebi npa mi',
        options: ['Ebi npa mi', 'Omi npa mi', 'Ororo npa mi', 'Gbona npa mi']
      },
      {
        id: 'yo-v122',
        type: 'multiple-choice',
        question: 'What does "Ebi npa mi" mean?',
        questionFr: 'Que signifie "Ebi npa mi"?',
        correctAnswer: 'I am hungry',
        options: ['I am hungry', 'I am thirsty', 'I am tired', 'I am hot']
      },
      {
        id: 'yo-v123',
        type: 'type-answer',
        question: 'Type "I am thirsty" in Yoruba',
        questionFr: 'Tapez "J\'ai soif" en Yoruba',
        correctAnswer: 'Ongbẹ n gbẹ mi'
      },
      {
        id: 'yo-v124',
        type: 'multiple-choice',
        question: 'How do you say "I am tired" in Yoruba?',
        questionFr: 'Comment dit-on "Je suis fatigué" en Yoruba?',
        correctAnswer: 'O rẹ mi',
        options: ['O rẹ mi', 'Ebi npa mi', 'Omi npa mi', 'Gbona npa mi']
      },
      {
        id: 'yo-v125',
        type: 'multiple-choice',
        question: '"O rẹ mi" means:',
        questionFr: '"O rẹ mi" signifie:',
        correctAnswer: 'I am tired',
        options: ['I am tired', 'I am hungry', 'I am thirsty', 'I am hot']
      },
      {
        id: 'yo-v126',
        type: 'type-answer',
        question: 'Type "I am hot" in Yoruba',
        questionFr: 'Tapez "J\'ai chaud" en Yoruba',
        correctAnswer: 'Ooru n mu mi'
      },
      {
        id: 'yo-v127',
        type: 'multiple-choice',
        question: 'How do you say "I am cold" in Yoruba?',
        questionFr: 'Comment dit-on "J\'ai froid" en Yoruba?',
        correctAnswer: 'Otutu n mu mi',
        options: ['Otutu n mu mi', 'Gbona npa mi', 'Ororo npa mi', 'Ebi npa mi']
      },
      {
        id: 'yo-v128',
        type: 'multiple-choice',
        question: 'What does "Otutu n mu mi" mean?',
        questionFr: 'Que signifie "Otutu n mu mi"?',
        correctAnswer: 'I am cold',
        options: ['I am cold', 'I am hot', 'I am tired', 'I am hungry']
      },
      {
        id: 'yo-v129',
        type: 'type-answer',
        question: 'Type "I am happy" in Yoruba',
        questionFr: 'Tapez "Je suis heureux" en Yoruba',
        correctAnswer: 'Inu mi dun',
        acceptedAnswers: ['Mo yọ']
      },
      {
        id: 'yo-v130',
        type: 'multiple-choice',
        question: 'How do you say "I am sad" in Yoruba?',
        questionFr: 'Comment dit-on "Je suis triste" en Yoruba?',
        correctAnswer: 'Mo banuje',
        options: ['Mo banuje', 'Mo dun', 'Tutu npa mi', 'Gbona npa mi']
      },
      {
        id: 'yo-v131',
        type: 'multiple-choice',
        question: '"Mo banuje" means:',
        questionFr: '"Mo banuje" signifie:',
        correctAnswer: 'I am sad',
        options: ['I am sad', 'I am happy', 'I am cold', 'I am hot']
      },
      {
        id: 'yo-v132',
        type: 'type-answer',
        question: 'Type "I am angry" in Yoruba',
        questionFr: 'Tapez "Je suis en colère" en Yoruba',
        correctAnswer: 'Mo binu'
      },
      {
        id: 'yo-v133',
        type: 'multiple-choice',
        question: 'How do you say "I am sick" in Yoruba?',
        questionFr: 'Comment dit-on "Je suis malade" en Yoruba?',
        correctAnswer: 'Ara mi ko ya',
        acceptedAnswers: ['Mo n ṣaisan'],
        options: ['Ara mi ko ya', 'Mo binu', 'Mo banuje', 'Mo dun']
      },
      {
        id: 'yo-v134',
        type: 'multiple-choice',
        question: 'What does "Ara mi ko ya" mean?',
        questionFr: 'Que signifie "Ara mi ko ya"?',
        correctAnswer: 'I am sick',
        options: ['I am sick', 'I am angry', 'I am sad', 'I am happy']
      },
      {
        id: 'yo-v135',
        type: 'type-answer',
        question: 'Type "I am well" in Yoruba',
        questionFr: 'Tapez "Je vais bien" en Yoruba',
        correctAnswer: 'Mo wa daadaa'
      },
      {
        id: 'yo-v136',
        type: 'multiple-choice',
        question: 'How do you say "I am busy" in Yoruba?',
        questionFr: 'Comment dit-on "Je suis occupé" en Yoruba?',
        correctAnswer: 'Ọwọ mi di',
        options: ['Ọwọ mi di', 'Mo wa daadaa', 'Mo nṣaaju', 'Mo binu']
      },
      {
        id: 'yo-v137',
        type: 'multiple-choice',
        question: 'What does "Ọwọ mi di" mean?',
        questionFr: 'Que signifie "Ọwọ mi di"?',
        correctAnswer: 'I am busy',
        options: ['I am busy', 'I am well', 'I am sick', 'I am angry']
      },
      {
        id: 'yo-v138',
        type: 'type-answer',
        question: 'Type "I am free" in Yoruba',
        questionFr: 'Tapez "Je suis libre" en Yoruba',
        correctAnswer: 'Ko si iṣẹ fun mi'
      },
      {
        id: 'yo-v139',
        type: 'multiple-choice',
        question: 'How do you say "I am ready" in Yoruba?',
        questionFr: 'Comment dit-on "Je suis prêt" en Yoruba?',
        correctAnswer: 'Mo setan',
        options: ['Mo setan', 'Ko si iṣẹ fun mi', 'Mo nṣe iṣẹ', 'Mo wa daadaa']
      },
      {
        id: 'yo-v140',
        type: 'multiple-choice',
        question: 'What does "Mo setan" mean?',
        questionFr: 'Que signifie "Mo setan"?',
        correctAnswer: 'I am ready',
        options: ['I am ready', 'I am free', 'I am busy', 'I am well']
      }
    ]
  },

  // ── STAGE 2: POLITE & FORMAL SPEECH ─────────────────────────────────────

  // Unit 1 — Please & Thank You
  {
    id: 'yo-s2-1',
    type: 'vocabulary',
    title: 'Please & Thank You',
    titleFr: 'S\'il vous plaît et Merci',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'yo-s2-1-1',
        type: 'multiple-choice',
        question: 'How do you say "please" in Yoruba?',
        questionFr: 'Comment dit-on "s\'il vous plaît" en Yoruba?',
        correctAnswer: 'E jọwọ',
        options: ['E jọwọ', 'E se', 'Ko si ohun', 'Bawo ni']
      },
      {
        id: 'yo-s2-1-2',
        type: 'multiple-choice',
        question: 'What does "E se" mean?',
        questionFr: 'Que signifie "E se"?',
        correctAnswer: 'Thank you',
        options: ['Thank you', 'Please', 'Sorry', 'Welcome']
      },
      {
        id: 'yo-s2-1-3',
        type: 'multiple-choice',
        question: 'How do you say "thank you very much" in Yoruba?',
        questionFr: 'Comment dit-on "merci beaucoup" en Yoruba?',
        correctAnswer: 'E se pupọ',
        options: ['E se pupọ', 'E se', 'E jọwọ', 'Mo dupẹ']
      },
      {
        id: 'yo-s2-1-4',
        type: 'multiple-choice',
        question: 'What does "Ko si ohun" mean?',
        questionFr: 'Que signifie "Ko si ohun"?',
        correctAnswer: 'You\'re welcome',
        options: ['You\'re welcome', 'Thank you', 'Please', 'No problem']
      },
      {
        id: 'yo-s2-1-5',
        type: 'multiple-choice',
        question: 'How do you say "I am grateful" in Yoruba?',
        questionFr: 'Comment dit-on "Je suis reconnaissant" en Yoruba?',
        correctAnswer: 'Mo dupẹ',
        options: ['Mo dupẹ', 'E se', 'Ko si ohun', 'E jọwọ']
      },
      {
        id: 'yo-s2-1-6',
        type: 'fill-blank',
        question: 'Complete: "E ___" = please',
        questionFr: 'Complétez: "E ___" = s\'il vous plaît',
        correctAnswer: 'jọwọ',
        hint: 'Used before requests',
        hintFr: 'Utilisé avant les demandes'
      },
      {
        id: 'yo-s2-1-7',
        type: 'multiple-choice',
        question: 'What does "Mo dupe lọwọ rẹ" mean?',
        questionFr: 'Que signifie "Mo dupe lọwọ rẹ"?',
        correctAnswer: 'I thank you (formal)',
        options: ['I thank you (formal)', 'I greet you', 'I welcome you', 'I need you']
      },
      {
        id: 'yo-s2-1-8',
        type: 'multiple-choice',
        question: 'How do you say "well done" in Yoruba?',
        questionFr: 'Comment dit-on "bien fait" en Yoruba?',
        correctAnswer: 'O ṣe daadaa',
        options: ['O ṣe daadaa', 'E se', 'Mo dupẹ', 'O dara']
      },
      {
        id: 'yo-s2-1-9',
        type: 'multiple-choice',
        question: 'In "E se pupọ", what does "pupọ" mean?',
        questionFr: 'Dans "E se pupọ", que signifie "pupọ"?',
        correctAnswer: 'Very much',
        options: ['Very much', 'A little', 'Again', 'Always']
      },
      {
        id: 'yo-s2-1-10',
        type: 'multiple-choice',
        question: 'Which phrase is used to formally thank someone?',
        questionFr: 'Quelle expression est utilisée pour remercier formellement?',
        correctAnswer: 'Mo dupe lọwọ rẹ',
        options: ['Mo dupe lọwọ rẹ', 'E jọwọ', 'Ko si ohun', 'E se pupọ']
      },
      {
        id: 'yo-s2-1-11',
        type: 'type-answer',
        question: 'Type "thank you" in Yoruba',
        questionFr: 'Tapez "merci" en Yoruba',
        correctAnswer: 'E se'
      },
      {
        id: 'yo-s2-1-12',
        type: 'multiple-choice',
        question: 'How do you reply when someone thanks you?',
        questionFr: 'Comment répondre quand quelqu\'un vous remercie?',
        correctAnswer: 'Ko si ohun',
        options: ['Ko si ohun', 'E se', 'E jọwọ', 'Bẹẹni']
      },
      {
        id: 'yo-s2-1-13',
        type: 'multiple-choice',
        question: 'How do you say "please come" in Yoruba?',
        questionFr: 'Comment dit-on "veuillez venir" en Yoruba?',
        correctAnswer: 'E jọwọ wọle',
        options: ['E jọwọ wọle', 'E se wọle', 'Mo dupẹ wọle', 'Ko si wọle']
      },
      {
        id: 'yo-s2-1-14',
        type: 'multiple-choice',
        question: 'What does "Mo dupẹ" mean?',
        questionFr: 'Que signifie "Mo dupẹ"?',
        correctAnswer: 'I am grateful',
        options: ['I am grateful', 'I am sorry', 'I am here', 'I am well']
      },
      {
        id: 'yo-s2-1-15',
        type: 'fill-blank',
        question: 'Complete: "Ko si ___" = you\'re welcome',
        questionFr: 'Complétez: "Ko si ___" = de rien',
        correctAnswer: 'ohun',
        hint: 'Literally "there is nothing"',
        hintFr: 'Littéralement "il n\'y a rien"'
      },
      {
        id: 'yo-s2-1-16',
        type: 'multiple-choice',
        question: 'In "O ṣe daadaa", what does "daadaa" mean?',
        questionFr: 'Dans "O ṣe daadaa", que signifie "daadaa"?',
        correctAnswer: 'Well / Nicely',
        options: ['Well / Nicely', 'Quickly', 'Slowly', 'Often']
      },
      {
        id: 'yo-s2-1-17',
        type: 'multiple-choice',
        question: 'How do you say "please sit down"?',
        questionFr: 'Comment dit-on "veuillez vous asseoir"?',
        correctAnswer: 'E jọwọ joko',
        options: ['E jọwọ joko', 'E se joko', 'Mo dupẹ joko', 'Ko si joko']
      },
      {
        id: 'yo-s2-1-18',
        type: 'multiple-choice',
        question: 'Which Yoruba phrase means "thank you very much"?',
        questionFr: 'Quelle phrase yoruba signifie "merci beaucoup"?',
        correctAnswer: 'E se pupọ',
        options: ['E se pupọ', 'E se daadaa', 'Ko si ohun', 'Mo dupe']
      },
      {
        id: 'yo-s2-1-19',
        type: 'multiple-choice',
        question: 'What is the difference between "E se" and "E se pupọ"?',
        questionFr: 'Quelle est la différence entre "E se" et "E se pupọ"?',
        correctAnswer: '"E se pupọ" means thank you very much',
        options: ['"E se pupọ" means thank you very much', '"E se" is more formal', '"E se pupọ" is a greeting', 'They mean the same thing']
      },
      {
        id: 'yo-s2-1-20',
        type: 'type-answer',
        question: 'Type "you\'re welcome" in Yoruba',
        questionFr: 'Tapez "de rien" en Yoruba',
        correctAnswer: 'Ko si ohun'
      }
    ]
  },

  // Unit 2 — Apologies & Forgiveness
  {
    id: 'yo-s2-2',
    type: 'vocabulary',
    title: 'Apologies & Forgiveness',
    titleFr: 'Excuses et Pardon',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'yo-s2-2-1',
        type: 'multiple-choice',
        question: 'How do you say "sorry" in Yoruba?',
        questionFr: 'Comment dit-on "désolé" en Yoruba?',
        correctAnswer: 'E ma binu',
        options: ['E ma binu', 'E dariji mi', 'Mo banujẹ', 'Ko si ohun']
      },
      {
        id: 'yo-s2-2-2',
        type: 'multiple-choice',
        question: 'What does "E ma binu" literally mean?',
        questionFr: 'Que signifie littéralement "E ma binu"?',
        correctAnswer: 'Don\'t be angry',
        options: ['Don\'t be angry', 'Forgive me', 'I am sorry', 'No problem']
      },
      {
        id: 'yo-s2-2-3',
        type: 'multiple-choice',
        question: 'How do you say "forgive me" in Yoruba?',
        questionFr: 'Comment dit-on "pardonnez-moi" en Yoruba?',
        correctAnswer: 'E dariji mi',
        options: ['E dariji mi', 'E ma binu', 'Ko si ohun', 'Mo banujẹ']
      },
      {
        id: 'yo-s2-2-4',
        type: 'multiple-choice',
        question: 'What does "Mo banujẹ" mean?',
        questionFr: 'Que signifie "Mo banujẹ"?',
        correctAnswer: 'I am sorry',
        options: ['I am sorry', 'I am well', 'I am happy', 'I am angry']
      },
      {
        id: 'yo-s2-2-5',
        type: 'multiple-choice',
        question: 'How do you say "no problem" in Yoruba?',
        questionFr: 'Comment dit-on "pas de problème" en Yoruba?',
        correctAnswer: 'Ko si ohun',
        options: ['Ko si ohun', 'E ma binu', 'E dariji mi', 'Bẹẹni']
      },
      {
        id: 'yo-s2-2-6',
        type: 'fill-blank',
        question: 'Complete: "E dariji ___" = forgive me',
        questionFr: 'Complétez: "E dariji ___" = pardonnez-moi',
        correctAnswer: 'mi',
        hint: 'The word for "me"',
        hintFr: 'Le mot pour "moi"'
      },
      {
        id: 'yo-s2-2-7',
        type: 'multiple-choice',
        question: 'What does "O ti dara" mean?',
        questionFr: 'Que signifie "O ti dara"?',
        correctAnswer: 'It\'s okay / It\'s fine now',
        options: ['It\'s okay / It\'s fine now', 'It\'s bad', 'It\'s over', 'It\'s done']
      },
      {
        id: 'yo-s2-2-8',
        type: 'multiple-choice',
        question: 'How do you formally apologize in Yoruba?',
        questionFr: 'Comment s\'excuser formellement en Yoruba?',
        correctAnswer: 'Mo tọrọ gafara',
        options: ['Mo tọrọ gafara', 'E ma binu', 'Ko si ohun', 'Mo banujẹ']
      },
      {
        id: 'yo-s2-2-9',
        type: 'multiple-choice',
        question: 'Which phrase do you use to comfort someone after an accident?',
        questionFr: 'Quelle phrase utilisez-vous pour réconforter quelqu\'un après un accident?',
        correctAnswer: 'Pẹlẹ',
        options: ['Pẹlẹ', 'Bẹẹni', 'E se', 'O dara']
      },
      {
        id: 'yo-s2-2-10',
        type: 'multiple-choice',
        question: 'How do you respond to an apology in Yoruba?',
        questionFr: 'Comment répondre à une excuse en Yoruba?',
        correctAnswer: 'Ko si ohun',
        options: ['Ko si ohun', 'E ma binu', 'Mo banujẹ', 'E dariji']
      },
      {
        id: 'yo-s2-2-11',
        type: 'type-answer',
        question: 'Type "forgive me" in Yoruba',
        questionFr: 'Tapez "pardonnez-moi" en Yoruba',
        correctAnswer: 'E dariji mi'
      },
      {
        id: 'yo-s2-2-12',
        type: 'multiple-choice',
        question: 'In "Mo banujẹ", which word means sad/sorry?',
        questionFr: 'Dans "Mo banujẹ", quel mot signifie triste/désolé?',
        correctAnswer: 'banujẹ',
        options: ['banujẹ', 'Mo', 'banu', 'jẹ']
      },
      {
        id: 'yo-s2-2-13',
        type: 'multiple-choice',
        question: 'How do you say "it\'s okay" in Yoruba?',
        questionFr: 'Comment dit-on "c\'est bon" en Yoruba?',
        correctAnswer: 'O ti dara',
        options: ['O ti dara', 'Ko si ohun', 'E ma binu', 'O dara pupọ']
      },
      {
        id: 'yo-s2-2-14',
        type: 'multiple-choice',
        question: 'What does "Idariji" mean?',
        questionFr: 'Que signifie "Idariji"?',
        correctAnswer: 'Forgiveness',
        options: ['Forgiveness', 'Apology', 'Sorrow', 'Anger']
      },
      {
        id: 'yo-s2-2-15',
        type: 'fill-blank',
        question: 'Complete: "Mo ___" = I am sorry',
        questionFr: 'Complétez: "Mo ___" = je suis désolé',
        correctAnswer: 'banujẹ',
        hint: 'Expresses sadness or remorse',
        hintFr: 'Exprime la tristesse ou le remords'
      },
      {
        id: 'yo-s2-2-16',
        type: 'multiple-choice',
        question: 'What does "Ẹ jẹ ki a gbagbe" mean?',
        questionFr: 'Que signifie "Ẹ jẹ ki a gbagbe"?',
        correctAnswer: 'Let\'s forget it',
        options: ['Let\'s forget it', 'Let\'s go', 'Let\'s eat', 'Let\'s talk']
      },
      {
        id: 'yo-s2-2-17',
        type: 'multiple-choice',
        question: 'How do you say "don\'t worry" in Yoruba?',
        questionFr: 'Comment dit-on "ne t\'inquiète pas" en Yoruba?',
        correctAnswer: 'Maṣe yọ ara rẹ lẹnu',
        options: ['Maṣe yọ ara rẹ lẹnu', 'E ma binu', 'Ko si ohun', 'Mo banujẹ']
      },
      {
        id: 'yo-s2-2-18',
        type: 'multiple-choice',
        question: 'Which phrase shows deep forgiveness?',
        questionFr: 'Quelle phrase montre un pardon profond?',
        correctAnswer: 'Mo ti dariji rẹ',
        options: ['Mo ti dariji rẹ', 'Ko si ohun', 'O ti dara', 'E ma binu']
      },
      {
        id: 'yo-s2-2-19',
        type: 'multiple-choice',
        question: 'What does "E ma binu" achieve in Yoruba culture?',
        questionFr: 'Que réalise "E ma binu" dans la culture yoruba?',
        correctAnswer: 'It calms anger and shows empathy',
        options: ['It calms anger and shows empathy', 'It requests help', 'It greets someone', 'It ends a conversation']
      },
      {
        id: 'yo-s2-2-20',
        type: 'type-answer',
        question: 'Type "sorry" in Yoruba',
        questionFr: 'Tapez "désolé" en Yoruba',
        correctAnswer: 'E ma binu'
      }
    ]
  },

  // Unit 3 — Yes, No & Agreement
  {
    id: 'yo-s2-3',
    type: 'vocabulary',
    title: 'Yes, No & Agreement',
    titleFr: 'Oui, Non et Accord',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'yo-s2-3-1',
        type: 'multiple-choice',
        question: 'How do you say "yes" in Yoruba?',
        questionFr: 'Comment dit-on "oui" en Yoruba?',
        correctAnswer: 'Bẹẹni',
        options: ['Bẹẹni', 'Rara', 'Boya', 'O tọ']
      },
      {
        id: 'yo-s2-3-2',
        type: 'multiple-choice',
        question: 'How do you say "no" in Yoruba?',
        questionFr: 'Comment dit-on "non" en Yoruba?',
        correctAnswer: 'Rara',
        options: ['Rara', 'Bẹẹni', 'Boya', 'Dajudaju']
      },
      {
        id: 'yo-s2-3-3',
        type: 'multiple-choice',
        question: 'What does "O tọ" mean?',
        questionFr: 'Que signifie "O tọ"?',
        correctAnswer: 'Correct / Right',
        options: ['Correct / Right', 'Wrong', 'Maybe', 'I agree']
      },
      {
        id: 'yo-s2-3-4',
        type: 'multiple-choice',
        question: 'How do you say "of course" in Yoruba?',
        questionFr: 'Comment dit-on "bien sûr" en Yoruba?',
        correctAnswer: 'Dajudaju',
        options: ['Dajudaju', 'Boya', 'O tọ', 'Nitootọ']
      },
      {
        id: 'yo-s2-3-5',
        type: 'multiple-choice',
        question: 'What does "Boya" mean?',
        questionFr: 'Que signifie "Boya"?',
        correctAnswer: 'Maybe',
        options: ['Maybe', 'Yes', 'No', 'Of course']
      },
      {
        id: 'yo-s2-3-6',
        type: 'multiple-choice',
        question: 'How do you say "I agree" in Yoruba?',
        questionFr: 'Comment dit-on "je suis d\'accord" en Yoruba?',
        correctAnswer: 'Mo gba',
        options: ['Mo gba', 'Mi o gba', 'Emi naa', 'O tọ']
      },
      {
        id: 'yo-s2-3-7',
        type: 'fill-blank',
        question: 'Complete: "Bẹẹ___" = yes',
        questionFr: 'Complétez: "Bẹẹ___" = oui',
        correctAnswer: 'ni',
        hint: 'A short suffix',
        hintFr: 'Un court suffixe'
      },
      {
        id: 'yo-s2-3-8',
        type: 'multiple-choice',
        question: 'What does "Emi naa" mean?',
        questionFr: 'Que signifie "Emi naa"?',
        correctAnswer: 'Me too',
        options: ['Me too', 'You too', 'I agree', 'I know']
      },
      {
        id: 'yo-s2-3-9',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t agree" in Yoruba?',
        questionFr: 'Comment dit-on "je ne suis pas d\'accord" en Yoruba?',
        correctAnswer: 'Mi o gba',
        options: ['Mi o gba', 'Mo gba', 'Rara', 'Boya']
      },
      {
        id: 'yo-s2-3-10',
        type: 'multiple-choice',
        question: 'What does "Nitootọ" mean?',
        questionFr: 'Que signifie "Nitootọ"?',
        correctAnswer: 'Truly / Really',
        options: ['Truly / Really', 'Maybe', 'Of course', 'Not at all']
      },
      {
        id: 'yo-s2-3-11',
        type: 'type-answer',
        question: 'Type "yes" in Yoruba',
        questionFr: 'Tapez "oui" en Yoruba',
        correctAnswer: 'Bẹẹni'
      },
      {
        id: 'yo-s2-3-12',
        type: 'multiple-choice',
        question: 'How do you confirm something is correct?',
        questionFr: 'Comment confirmer que quelque chose est correct?',
        correctAnswer: 'O tọ',
        options: ['O tọ', 'Rara', 'Boya', 'Mi o gba']
      },
      {
        id: 'yo-s2-3-13',
        type: 'multiple-choice',
        question: 'What does "Dajudaju" express?',
        questionFr: 'Qu\'exprime "Dajudaju"?',
        correctAnswer: 'Strong certainty / Of course',
        options: ['Strong certainty / Of course', 'Doubt', 'Refusal', 'Surprise']
      },
      {
        id: 'yo-s2-3-14',
        type: 'multiple-choice',
        question: 'What does "Rara" mean?',
        questionFr: 'Que signifie "Rara"?',
        correctAnswer: 'No',
        options: ['No', 'Yes', 'Maybe', 'Never mind']
      },
      {
        id: 'yo-s2-3-15',
        type: 'fill-blank',
        question: 'Complete: "Mo ___" = I agree',
        questionFr: 'Complétez: "Mo ___" = je suis d\'accord',
        correctAnswer: 'gba',
        hint: 'Short verb meaning to accept/agree',
        hintFr: 'Verbe court signifiant accepter/être d\'accord'
      },
      {
        id: 'yo-s2-3-16',
        type: 'multiple-choice',
        question: 'How do you say "that is true" in Yoruba?',
        questionFr: 'Comment dit-on "c\'est vrai" en Yoruba?',
        correctAnswer: 'Nitootọ',
        options: ['Nitootọ', 'O tọ', 'Dajudaju', 'Bẹẹni']
      },
      {
        id: 'yo-s2-3-17',
        type: 'multiple-choice',
        question: 'Which phrase shows the strongest agreement?',
        questionFr: 'Quelle phrase montre l\'accord le plus fort?',
        correctAnswer: 'Dajudaju',
        options: ['Dajudaju', 'Boya', 'O tọ', 'Emi naa']
      },
      {
        id: 'yo-s2-3-18',
        type: 'multiple-choice',
        question: 'How do you say "maybe" in Yoruba?',
        questionFr: 'Comment dit-on "peut-être" en Yoruba?',
        correctAnswer: 'Boya',
        options: ['Boya', 'Bẹẹni', 'Rara', 'O tọ']
      },
      {
        id: 'yo-s2-3-19',
        type: 'multiple-choice',
        question: 'What does "Emi ko gba" mean?',
        questionFr: 'Que signifie "Emi ko gba"?',
        correctAnswer: 'I don\'t agree',
        options: ['I don\'t agree', 'I agree', 'I don\'t know', 'I refuse']
      },
      {
        id: 'yo-s2-3-20',
        type: 'type-answer',
        question: 'Type "of course" in Yoruba',
        questionFr: 'Tapez "bien sûr" en Yoruba',
        correctAnswer: 'Dajudaju'
      }
    ]
  },

  // Unit 4 — Welcome & Hospitality
  {
    id: 'yo-s2-4',
    type: 'vocabulary',
    title: 'Welcome & Hospitality',
    titleFr: 'Bienvenue et Hospitalité',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'yo-s2-4-1',
        type: 'multiple-choice',
        question: 'How do you say "welcome" in Yoruba?',
        questionFr: 'Comment dit-on "bienvenue" en Yoruba?',
        correctAnswer: 'E kaabo',
        options: ['E kaabo', 'E wọle', 'E joko', 'E jẹun']
      },
      {
        id: 'yo-s2-4-2',
        type: 'multiple-choice',
        question: 'What does "E wọle" mean?',
        questionFr: 'Que signifie "E wọle"?',
        correctAnswer: 'Come in',
        options: ['Come in', 'Sit down', 'Welcome', 'Please eat']
      },
      {
        id: 'yo-s2-4-3',
        type: 'multiple-choice',
        question: 'How do you say "sit down" in Yoruba?',
        questionFr: 'Comment dit-on "asseyez-vous" en Yoruba?',
        correctAnswer: 'E joko',
        options: ['E joko', 'E wọle', 'E kaabo', 'E jẹun']
      },
      {
        id: 'yo-s2-4-4',
        type: 'multiple-choice',
        question: 'What does "E jẹun" mean?',
        questionFr: 'Que signifie "E jẹun"?',
        correctAnswer: 'Please eat',
        options: ['Please eat', 'Please sit', 'Come in', 'Welcome']
      },
      {
        id: 'yo-s2-4-5',
        type: 'multiple-choice',
        question: 'How do you say "let me help you" in Yoruba?',
        questionFr: 'Comment dit-on "laissez-moi vous aider" en Yoruba?',
        correctAnswer: 'Jẹ ki n ran ọ lọwọ',
        options: ['Jẹ ki n ran ọ lọwọ', 'E jọwọ', 'Mo dupẹ', 'E kaabo']
      },
      {
        id: 'yo-s2-4-6',
        type: 'fill-blank',
        question: 'Complete: "E ___" = come in',
        questionFr: 'Complétez: "E ___" = entrez',
        correctAnswer: 'wọle',
        hint: 'Invitation to enter a home',
        hintFr: 'Invitation à entrer dans une maison'
      },
      {
        id: 'yo-s2-4-7',
        type: 'multiple-choice',
        question: 'What does "Ile wa ni ile yin" mean?',
        questionFr: 'Que signifie "Ile wa ni ile yin"?',
        correctAnswer: 'Our home is your home',
        options: ['Our home is your home', 'Welcome to our home', 'Please come in', 'Sit and eat']
      },
      {
        id: 'yo-s2-4-8',
        type: 'multiple-choice',
        question: 'How do you offer something to a guest?',
        questionFr: 'Comment offrir quelque chose à un invité?',
        correctAnswer: 'E mu',
        options: ['E mu', 'E joko', 'E kaabo', 'E se']
      },
      {
        id: 'yo-s2-4-9',
        type: 'multiple-choice',
        question: 'What does "E joko" mean?',
        questionFr: 'Que signifie "E joko"?',
        correctAnswer: 'Sit down',
        options: ['Sit down', 'Come in', 'Welcome', 'Please eat']
      },
      {
        id: 'yo-s2-4-10',
        type: 'multiple-choice',
        question: 'When a visitor arrives, you say:',
        questionFr: 'Quand un visiteur arrive, vous dites:',
        correctAnswer: 'E kaabo',
        options: ['E kaabo', 'O dabo', 'E se', 'Ko si ohun']
      },
      {
        id: 'yo-s2-4-11',
        type: 'type-answer',
        question: 'Type "welcome" in Yoruba',
        questionFr: 'Tapez "bienvenue" en Yoruba',
        correctAnswer: 'E kaabo'
      },
      {
        id: 'yo-s2-4-12',
        type: 'multiple-choice',
        question: 'In "E jẹun", what does "jẹun" mean?',
        questionFr: 'Dans "E jẹun", que signifie "jẹun"?',
        correctAnswer: 'Eat',
        options: ['Eat', 'Sit', 'Come', 'Stay']
      },
      {
        id: 'yo-s2-4-13',
        type: 'multiple-choice',
        question: 'How do you say "please come in and sit"?',
        questionFr: 'Comment dit-on "veuillez entrer et vous asseoir"?',
        correctAnswer: 'E wọle, e joko',
        options: ['E wọle, e joko', 'E kaabo, e jẹun', 'E se, e kaabo', 'E joko, e wọle']
      },
      {
        id: 'yo-s2-4-14',
        type: 'multiple-choice',
        question: 'What does "E mu" mean?',
        questionFr: 'Que signifie "E mu"?',
        correctAnswer: 'Have this / Take this',
        options: ['Have this / Take this', 'Eat this', 'Sit here', 'Come here']
      },
      {
        id: 'yo-s2-4-15',
        type: 'fill-blank',
        question: 'Complete: "E ___" = sit down',
        questionFr: 'Complétez: "E ___" = asseyez-vous',
        correctAnswer: 'joko',
        hint: 'Used when offering a seat',
        hintFr: 'Utilisé pour offrir une place'
      },
      {
        id: 'yo-s2-4-16',
        type: 'multiple-choice',
        question: 'What phrase makes a guest feel at home?',
        questionFr: 'Quelle phrase met un invité à l\'aise?',
        correctAnswer: 'Ile wa ni ile yin',
        options: ['Ile wa ni ile yin', 'E kaabo', 'E wọle', 'E jẹun']
      },
      {
        id: 'yo-s2-4-17',
        type: 'multiple-choice',
        question: 'What does "Kaabo" alone mean?',
        questionFr: 'Que signifie "Kaabo" seul?',
        correctAnswer: 'Welcome',
        options: ['Welcome', 'Goodbye', 'Thank you', 'Please']
      },
      {
        id: 'yo-s2-4-18',
        type: 'multiple-choice',
        question: 'How do you say "I will help you"?',
        questionFr: 'Comment dit-on "je vais vous aider"?',
        correctAnswer: 'Emi yio ran ọ lọwọ',
        options: ['Emi yio ran ọ lọwọ', 'Jẹ ki n ran ọ lọwọ', 'Mo dupẹ', 'E se']
      },
      {
        id: 'yo-s2-4-19',
        type: 'multiple-choice',
        question: 'Which phrase invites someone to eat?',
        questionFr: 'Quelle phrase invite quelqu\'un à manger?',
        correctAnswer: 'E jẹun',
        options: ['E jẹun', 'E wọle', 'E joko', 'E kaabo']
      },
      {
        id: 'yo-s2-4-20',
        type: 'type-answer',
        question: 'Type "come in" in Yoruba',
        questionFr: 'Tapez "entrez" en Yoruba',
        correctAnswer: 'E wọle'
      }
    ]
  },

  // Unit 5 — Making Polite Requests
  {
    id: 'yo-s2-5',
    type: 'vocabulary',
    title: 'Making Polite Requests',
    titleFr: 'Formuler des Demandes Polies',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'yo-s2-5-1',
        type: 'multiple-choice',
        question: 'How do you say "I want" in Yoruba?',
        questionFr: 'Comment dit-on "je veux" en Yoruba?',
        correctAnswer: 'Mo fẹ',
        options: ['Mo fẹ', 'Mo nilo', 'Mo n wa', 'Jọwọ']
      },
      {
        id: 'yo-s2-5-2',
        type: 'multiple-choice',
        question: 'What does "Mo nilo" mean?',
        questionFr: 'Que signifie "Mo nilo"?',
        correctAnswer: 'I need',
        options: ['I need', 'I want', 'I have', 'I go']
      },
      {
        id: 'yo-s2-5-3',
        type: 'multiple-choice',
        question: 'How do you ask "can you help me?" in Yoruba?',
        questionFr: 'Comment demander "pouvez-vous m\'aider?" en Yoruba?',
        correctAnswer: 'Ṣe o le ran mi lọwọ?',
        options: ['Ṣe o le ran mi lọwọ?', 'Mo fẹ iranlọwọ', 'Jọwọ joko', 'E kaabo']
      },
      {
        id: 'yo-s2-5-4',
        type: 'multiple-choice',
        question: 'What does "Jọwọ ran mi lọwọ" mean?',
        questionFr: 'Que signifie "Jọwọ ran mi lọwọ"?',
        correctAnswer: 'Please help me',
        options: ['Please help me', 'Please come here', 'Please wait', 'Please sit']
      },
      {
        id: 'yo-s2-5-5',
        type: 'multiple-choice',
        question: 'How do you say "I am looking for" in Yoruba?',
        questionFr: 'Comment dit-on "je cherche" en Yoruba?',
        correctAnswer: 'Mo n wa',
        options: ['Mo n wa', 'Mo fẹ', 'Mo nilo', 'Mo lọ']
      },
      {
        id: 'yo-s2-5-6',
        type: 'fill-blank',
        question: 'Complete: "Mo ___" = I want',
        questionFr: 'Complétez: "Mo ___" = je veux',
        correctAnswer: 'fẹ',
        hint: 'The verb for wanting/wishing',
        hintFr: 'Le verbe pour vouloir/souhaiter'
      },
      {
        id: 'yo-s2-5-7',
        type: 'multiple-choice',
        question: 'What does "Ṣe o le?" mean?',
        questionFr: 'Que signifie "Ṣe o le?"?',
        correctAnswer: 'Can you?',
        options: ['Can you?', 'Do you want?', 'Are you?', 'Will you?']
      },
      {
        id: 'yo-s2-5-8',
        type: 'multiple-choice',
        question: 'How do you say "I need water" in Yoruba?',
        questionFr: 'Comment dit-on "j\'ai besoin d\'eau" en Yoruba?',
        correctAnswer: 'Mo nilo omi',
        options: ['Mo nilo omi', 'Mo fẹ omi', 'Mo n wa omi', 'E mu omi']
      },
      {
        id: 'yo-s2-5-9',
        type: 'multiple-choice',
        question: 'What does "Mo fẹ" mean?',
        questionFr: 'Que signifie "Mo fẹ"?',
        correctAnswer: 'I want',
        options: ['I want', 'I need', 'I have', 'I see']
      },
      {
        id: 'yo-s2-5-10',
        type: 'multiple-choice',
        question: 'How do you politely say "give me please"?',
        questionFr: 'Comment dire poliment "donnez-moi s\'il vous plaît"?',
        correctAnswer: 'Jọwọ fun mi',
        options: ['Jọwọ fun mi', 'E jọwọ', 'Mo fẹ', 'E mu']
      },
      {
        id: 'yo-s2-5-11',
        type: 'type-answer',
        question: 'Type "I need" in Yoruba',
        questionFr: 'Tapez "j\'ai besoin" en Yoruba',
        correctAnswer: 'Mo nilo'
      },
      {
        id: 'yo-s2-5-12',
        type: 'multiple-choice',
        question: 'In "Mo n wa", what does "wa" mean?',
        questionFr: 'Dans "Mo n wa", que signifie "wa"?',
        correctAnswer: 'Looking for / Searching',
        options: ['Looking for / Searching', 'Going', 'Coming', 'Staying']
      },
      {
        id: 'yo-s2-5-13',
        type: 'multiple-choice',
        question: 'How do you say "please give me" in Yoruba?',
        questionFr: 'Comment dit-on "donnez-moi s\'il vous plaît" en Yoruba?',
        correctAnswer: 'Jọwọ fun mi',
        options: ['Jọwọ fun mi', 'E jọwọ fun', 'Mo nilo fun', 'Ko si fun mi']
      },
      {
        id: 'yo-s2-5-14',
        type: 'multiple-choice',
        question: 'What does "Ṣe o le ran mi lọwọ" mean?',
        questionFr: 'Que signifie "Ṣe o le ran mi lọwọ"?',
        correctAnswer: 'Can you help me?',
        options: ['Can you help me?', 'Do you need help?', 'Can I help you?', 'Are you helping me?']
      },
      {
        id: 'yo-s2-5-15',
        type: 'fill-blank',
        question: 'Complete: "Mo n ___" = I am looking for',
        questionFr: 'Complétez: "Mo n ___" = je cherche',
        correctAnswer: 'wa',
        hint: 'The verb meaning to search',
        hintFr: 'Le verbe signifiant chercher'
      },
      {
        id: 'yo-s2-5-16',
        type: 'multiple-choice',
        question: 'How do you start a polite request in Yoruba?',
        questionFr: 'Comment commencer une demande polie en Yoruba?',
        correctAnswer: 'Jọwọ',
        options: ['Jọwọ', 'Rara', 'Bẹẹni', 'Nitootọ']
      },
      {
        id: 'yo-s2-5-17',
        type: 'multiple-choice',
        question: 'What does "Jọwọ" mean?',
        questionFr: 'Que signifie "Jọwọ"?',
        correctAnswer: 'Please',
        options: ['Please', 'Thank you', 'Sorry', 'Welcome']
      },
      {
        id: 'yo-s2-5-18',
        type: 'multiple-choice',
        question: 'How do you say "I want to go" in Yoruba?',
        questionFr: 'Comment dit-on "je veux partir" en Yoruba?',
        correctAnswer: 'Mo fẹ lọ',
        options: ['Mo fẹ lọ', 'Mo nilo lọ', 'Mo n wa lọ', 'Jọwọ lọ']
      },
      {
        id: 'yo-s2-5-19',
        type: 'multiple-choice',
        question: 'What is the difference between "Mo fẹ" and "Mo nilo"?',
        questionFr: 'Quelle est la différence entre "Mo fẹ" et "Mo nilo"?',
        correctAnswer: '"Mo fẹ" = want, "Mo nilo" = need',
        options: ['"Mo fẹ" = want, "Mo nilo" = need', '"Mo fẹ" = need, "Mo nilo" = want', 'They mean the same thing', '"Mo nilo" is more polite']
      },
      {
        id: 'yo-s2-5-20',
        type: 'type-answer',
        question: 'Type "please help me" in Yoruba',
        questionFr: 'Tapez "aidez-moi s\'il vous plaît" en Yoruba',
        correctAnswer: 'Jọwọ ran mi lọwọ'
      }
    ]
  },

  // Unit 6 — Compliments & Encouragement
  {
    id: 'yo-s2-6',
    type: 'vocabulary',
    title: 'Compliments & Encouragement',
    titleFr: 'Compliments et Encouragement',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'yo-s2-6-1',
        type: 'multiple-choice',
        question: 'How do you say "well done" in Yoruba?',
        questionFr: 'Comment dit-on "bien fait" en Yoruba?',
        correctAnswer: 'O ṣe daadaa',
        options: ['O ṣe daadaa', 'O dara', 'Ẹwà', 'Mo yọ']
      },
      {
        id: 'yo-s2-6-2',
        type: 'multiple-choice',
        question: 'What does "O dara" mean?',
        questionFr: 'Que signifie "O dara"?',
        correctAnswer: 'It\'s good / Good',
        options: ['It\'s good / Good', 'It\'s bad', 'It\'s beautiful', 'Well done']
      },
      {
        id: 'yo-s2-6-3',
        type: 'multiple-choice',
        question: 'How do you say "beautiful" in Yoruba?',
        questionFr: 'Comment dit-on "beau/belle" en Yoruba?',
        correctAnswer: 'Lẹwa',
        acceptedAnswers: ['Arẹwa'],
        options: ['Lẹwa', 'O dara', 'Mo yọ', 'O ṣe daadaa']
      },
      {
        id: 'yo-s2-6-4',
        type: 'multiple-choice',
        question: 'What does "Iwọ jẹ ọlọgbọn" mean?',
        questionFr: 'Que signifie "Iwọ jẹ ọlọgbọn"?',
        correctAnswer: 'You are smart',
        options: ['You are smart', 'You are beautiful', 'You are strong', 'You are kind']
      },
      {
        id: 'yo-s2-6-5',
        type: 'multiple-choice',
        question: 'How do you say "I am happy" in Yoruba?',
        questionFr: 'Comment dit-on "je suis heureux" en Yoruba?',
        correctAnswer: 'Mo yọ',
        options: ['Mo yọ', 'Mo banujẹ', 'Mo dupẹ', 'Mo fẹ']
      },
      {
        id: 'yo-s2-6-6',
        type: 'fill-blank',
        question: 'Complete: "O dara ___" = very good',
        questionFr: 'Complétez: "O dara ___" = très bien',
        correctAnswer: 'pupọ',
        hint: 'The word for "very/much"',
        hintFr: 'Le mot pour "très/beaucoup"'
      },
      {
        id: 'yo-s2-6-7',
        type: 'multiple-choice',
        question: 'What does "Ẹ kú iṣẹ" mean?',
        questionFr: 'Que signifie "Ẹ kú iṣẹ"?',
        correctAnswer: 'Well done (for humility/effort)',
        options: ['Well done (for humility/effort)', 'You are beautiful', 'Thank you', 'Good morning']
      },
      {
        id: 'yo-s2-6-8',
        type: 'multiple-choice',
        question: 'How do you compliment someone\'s work in Yoruba?',
        questionFr: 'Comment complimenter le travail de quelqu\'un en Yoruba?',
        correctAnswer: 'O ṣe daadaa',
        options: ['O ṣe daadaa', 'E se', 'Mo yọ', 'O dara']
      },
      {
        id: 'yo-s2-6-9',
        type: 'multiple-choice',
        question: 'What does "Mo yọ" mean?',
        questionFr: 'Que signifie "Mo yọ"?',
        correctAnswer: 'I am happy',
        options: ['I am happy', 'I am sad', 'I am tired', 'I am ready']
      },
      {
        id: 'yo-s2-6-10',
        type: 'multiple-choice',
        question: 'How do you say "very good" in Yoruba?',
        questionFr: 'Comment dit-on "très bien" en Yoruba?',
        correctAnswer: 'O dara pupọ',
        options: ['O dara pupọ', 'O ṣe daadaa', 'Ẹwà pupọ', 'Mo yọ pupọ']
      },
      {
        id: 'yo-s2-6-11',
        type: 'type-answer',
        question: 'Type "beautiful" in Yoruba',
        questionFr: 'Tapez "beau/belle" en Yoruba',
        correctAnswer: 'Lẹwa',
        acceptedAnswers: ['Arẹwa']
      },
      {
        id: 'yo-s2-6-12',
        type: 'multiple-choice',
        question: 'What does "Ọjọ rere" mean?',
        questionFr: 'Que signifie "Ọjọ rere"?',
        correctAnswer: 'Good day',
        options: ['Good day', 'Good work', 'Good luck', 'Good morning']
      },
      {
        id: 'yo-s2-6-13',
        type: 'multiple-choice',
        question: 'How do you encourage someone to keep going?',
        questionFr: 'Comment encourager quelqu\'un à continuer?',
        correctAnswer: 'O ṣe daadaa, ma tẹsiwaju',
        options: ['O ṣe daadaa, ma tẹsiwaju', 'E se, o dara', 'Mo yọ, e kaabo', 'Ẹwà, dajudaju']
      },
      {
        id: 'yo-s2-6-14',
        type: 'multiple-choice',
        question: 'What does "O ṣe daadaa" mean?',
        questionFr: 'Que signifie "O ṣe daadaa"?',
        correctAnswer: 'Well done / You did well',
        options: ['Well done / You did well', 'It is good', 'You are beautiful', 'I am happy']
      },
      {
        id: 'yo-s2-6-15',
        type: 'fill-blank',
        question: 'Complete: "Iwọ jẹ ___" = you are smart',
        questionFr: 'Complétez: "Iwọ jẹ ___" = tu es intelligent',
        correctAnswer: 'ọlọgbọn',
        hint: 'The Yoruba word for smart/intelligent',
        hintFr: 'Le mot yoruba pour intelligent'
      },
      {
        id: 'yo-s2-6-16',
        type: 'multiple-choice',
        question: 'How do you say "you are beautiful" in Yoruba?',
        questionFr: 'Comment dit-on "tu es beau/belle" en Yoruba?',
        correctAnswer: 'O lẹwa',
        options: ['O lẹwa', 'Iwọ jẹ daadaa', 'O dara pupọ', 'Ẹwà daadaa']
      },
      {
        id: 'yo-s2-6-17',
        type: 'multiple-choice',
        question: 'What does "Ẹ kú" mean in Yoruba greetings?',
        questionFr: 'Que signifie "Ẹ kú" dans les salutations yoruba?',
        correctAnswer: 'Well done / Acknowledgment of effort',
        options: ['Well done / Acknowledgment of effort', 'Thank you', 'Goodbye', 'Welcome']
      },
      {
        id: 'yo-s2-6-18',
        type: 'multiple-choice',
        question: 'How do you express joy in Yoruba?',
        questionFr: 'Comment exprimer la joie en Yoruba?',
        correctAnswer: 'Mo yọ',
        options: ['Mo yọ', 'Mo banujẹ', 'E ma binu', 'Mo nilo']
      },
      {
        id: 'yo-s2-6-19',
        type: 'multiple-choice',
        question: 'Which word means "smart/intelligent" in Yoruba?',
        questionFr: 'Quel mot signifie "intelligent" en Yoruba?',
        correctAnswer: 'ọlọgbọn',
        options: ['ọlọgbọn', 'ẹwà', 'daadaa', 'pupọ']
      },
      {
        id: 'yo-s2-6-20',
        type: 'type-answer',
        question: 'Type "well done" in Yoruba',
        questionFr: 'Tapez "bien fait" en Yoruba',
        correctAnswer: 'O ṣe daadaa'
      }
    ]
  },

  // Unit 7 — Polite Speech Review
  {
    id: 'yo-s2-7',
    type: 'vocabulary',
    title: 'Polite Speech Review',
    titleFr: 'Révision du Discours Poli',
    level: 2,
    xpReward: 20,
    exercises: [
      {
        id: 'yo-s2-7-1',
        type: 'multiple-choice',
        question: 'How do you say "please" in Yoruba?',
        questionFr: 'Comment dit-on "s\'il vous plaît" en Yoruba?',
        correctAnswer: 'E jọwọ',
        options: ['E jọwọ', 'E se', 'Ko si ohun', 'E kaabo']
      },
      {
        id: 'yo-s2-7-2',
        type: 'multiple-choice',
        question: 'What does "E se" mean?',
        questionFr: 'Que signifie "E se"?',
        correctAnswer: 'Thank you',
        options: ['Thank you', 'Please', 'Sorry', 'You\'re welcome']
      },
      {
        id: 'yo-s2-7-3',
        type: 'multiple-choice',
        question: 'How do you say "sorry" in Yoruba?',
        questionFr: 'Comment dit-on "désolé" en Yoruba?',
        correctAnswer: 'E ma binu',
        options: ['E ma binu', 'E dariji mi', 'Mo banujẹ', 'Ko si ohun']
      },
      {
        id: 'yo-s2-7-4',
        type: 'multiple-choice',
        question: 'What does "Bẹẹni" mean?',
        questionFr: 'Que signifie "Bẹẹni"?',
        correctAnswer: 'Yes',
        options: ['Yes', 'No', 'Maybe', 'Of course']
      },
      {
        id: 'yo-s2-7-5',
        type: 'multiple-choice',
        question: 'How do you say "welcome" in Yoruba?',
        questionFr: 'Comment dit-on "bienvenue" en Yoruba?',
        correctAnswer: 'E kaabo',
        options: ['E kaabo', 'E wọle', 'E joko', 'E se']
      },
      {
        id: 'yo-s2-7-6',
        type: 'multiple-choice',
        question: 'What does "Mo fẹ" mean?',
        questionFr: 'Que signifie "Mo fẹ"?',
        correctAnswer: 'I want',
        options: ['I want', 'I need', 'I have', 'I go']
      },
      {
        id: 'yo-s2-7-7',
        type: 'multiple-choice',
        question: 'How do you say "well done" in Yoruba?',
        questionFr: 'Comment dit-on "bien fait" en Yoruba?',
        correctAnswer: 'O ṣe daadaa',
        options: ['O ṣe daadaa', 'O dara', 'Mo yọ', 'E se']
      },
      {
        id: 'yo-s2-7-8',
        type: 'fill-blank',
        question: 'Complete: "Ko si ___" = you\'re welcome',
        questionFr: 'Complétez: "Ko si ___" = de rien',
        correctAnswer: 'ohun',
        hint: 'Literally "there is nothing"',
        hintFr: 'Littéralement "il n\'y a rien"'
      },
      {
        id: 'yo-s2-7-9',
        type: 'multiple-choice',
        question: 'What does "E dariji mi" mean?',
        questionFr: 'Que signifie "E dariji mi"?',
        correctAnswer: 'Forgive me',
        options: ['Forgive me', 'Help me', 'Greet me', 'Thank me']
      },
      {
        id: 'yo-s2-7-10',
        type: 'multiple-choice',
        question: 'How do you say "I agree" in Yoruba?',
        questionFr: 'Comment dit-on "je suis d\'accord" en Yoruba?',
        correctAnswer: 'Mo gba',
        options: ['Mo gba', 'Mi o gba', 'Bẹẹni', 'O tọ']
      },
      {
        id: 'yo-s2-7-11',
        type: 'multiple-choice',
        question: 'What does "E wọle" mean?',
        questionFr: 'Que signifie "E wọle"?',
        correctAnswer: 'Come in',
        options: ['Come in', 'Sit down', 'Welcome', 'Please eat']
      },
      {
        id: 'yo-s2-7-12',
        type: 'multiple-choice',
        question: 'How do you say "I need" in Yoruba?',
        questionFr: 'Comment dit-on "j\'ai besoin" en Yoruba?',
        correctAnswer: 'Mo nilo',
        options: ['Mo nilo', 'Mo fẹ', 'Mo n wa', 'Mo lọ']
      },
      {
        id: 'yo-s2-7-13',
        type: 'type-answer',
        question: 'Type "thank you very much" in Yoruba',
        questionFr: 'Tapez "merci beaucoup" en Yoruba',
        correctAnswer: 'E se pupọ'
      },
      {
        id: 'yo-s2-7-14',
        type: 'multiple-choice',
        question: 'What does "Dajudaju" mean?',
        questionFr: 'Que signifie "Dajudaju"?',
        correctAnswer: 'Of course',
        options: ['Of course', 'Maybe', 'Never', 'Always']
      },
      {
        id: 'yo-s2-7-15',
        type: 'multiple-choice',
        question: 'How do you say "I am happy" in Yoruba?',
        questionFr: 'Comment dit-on "je suis heureux" en Yoruba?',
        correctAnswer: 'Mo yọ',
        options: ['Mo yọ', 'Mo banujẹ', 'Mo fẹ', 'Mo dupẹ']
      },
      {
        id: 'yo-s2-7-16',
        type: 'fill-blank',
        question: 'Complete: "E ___" = sit down',
        questionFr: 'Complétez: "E ___" = asseyez-vous',
        correctAnswer: 'joko',
        hint: 'Invitation to take a seat',
        hintFr: 'Invitation à s\'asseoir'
      },
      {
        id: 'yo-s2-7-17',
        type: 'multiple-choice',
        question: 'What does "Mo banujẹ" mean?',
        questionFr: 'Que signifie "Mo banujẹ"?',
        correctAnswer: 'I am sorry',
        options: ['I am sorry', 'I am well', 'I am grateful', 'I am happy']
      },
      {
        id: 'yo-s2-7-18',
        type: 'multiple-choice',
        question: 'How do you say "maybe" in Yoruba?',
        questionFr: 'Comment dit-on "peut-être" en Yoruba?',
        correctAnswer: 'Boya',
        options: ['Boya', 'Bẹẹni', 'Rara', 'O tọ']
      },
      {
        id: 'yo-s2-7-19',
        type: 'multiple-choice',
        question: 'What does "Ẹwà" mean?',
        questionFr: 'Que signifie "Ẹwà"?',
        correctAnswer: 'Beauty',
        options: ['Beauty', 'Good', 'Smart', 'Happy']
      },
      {
        id: 'yo-s2-7-20',
        type: 'type-answer',
        question: 'Type "forgive me" in Yoruba',
        questionFr: 'Tapez "pardonnez-moi" en Yoruba',
        correctAnswer: 'E dariji mi'
      }
    ]
  }
];
