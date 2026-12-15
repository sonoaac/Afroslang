import { Lesson } from '../../types';

export const chichewaLessons: Lesson[] = [
  // >>> new course (art/lessons/chichewa_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/chichewa_stage1.py)
  {
    "id": "ny-lesson-1",
    "stageId": "chichewa-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Moni! Meet Kondwani and Chikondi",
    "titleFr": "Moni ! Rencontre Kondwani et Chikondi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-l1-q1",
        "type": "multiple-choice",
        "question": "Kondwani waves at you across the path. What is he saying?",
        "questionFr": "Kondwani te fait signe de l'autre côté du chemin. Que dit-il ?",
        "correctAnswer": "Hello",
        "options": [
          "Hello",
          "Goodbye",
          "Thank you",
          "Please"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Bonjour",
          "Au revoir",
          "Merci",
          "S'il te plaît"
        ],
        "explain": "\"Moni!\" = hello. You answer \"Moni!\" back.",
        "explainFr": "« Moni ! » = bonjour. Tu réponds « Moni ! »",
        "talk": {
          "who": "ugo",
          "line": "Moni!",
          "wave": true,
          "reply": "Moni!"
        }
      },
      {
        "id": "ny-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"Moni\" mean?",
        "questionFr": "Que veut dire « Moni » ?",
        "correctAnswer": "Hello",
        "options": [
          "How are you?",
          "Name",
          "Hello",
          "And you?"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Comment allez-vous ?",
          "Nom",
          "Bonjour",
          "Et vous ?"
        ],
        "explain": "\"Moni\" = hello, to anyone at any time of day.",
        "explainFr": "« Moni » = bonjour, à tout le monde, à toute heure."
      },
      {
        "id": "ny-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"Muli bwanji?\" mean?",
        "questionFr": "Que veut dire « Muli bwanji? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "What is your name?",
          "I am fine",
          "Hello",
          "How are you?"
        ],
        "correctAnswerFr": "Comment allez-vous ?",
        "optionsFr": [
          "Comment vous appelez-vous ?",
          "Je vais bien",
          "Bonjour",
          "Comment allez-vous ?"
        ],
        "explain": "\"Muli bwanji?\" = how are you? (polite, or to many). To a friend: \"Uli bwanji?\"",
        "explainFr": "« Muli bwanji ? » = comment allez-vous ? (poli, ou à plusieurs). À un ami : « Uli bwanji ? »"
      },
      {
        "id": "ny-l1-q4",
        "type": "multiple-choice",
        "question": "Chikondi asks you something. What does she want to know?",
        "questionFr": "Chikondi te demande quelque chose. Que veut-elle savoir ?",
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
        "explain": "\"Muli bwanji?\" = how are you?",
        "explainFr": "« Muli bwanji ? » = comment allez-vous ?",
        "talk": {
          "who": "ada",
          "line": "Moni! Muli bwanji?",
          "reply": "Ndili bwino!"
        }
      },
      {
        "id": "ny-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ndili bwino\" mean?",
        "questionFr": "Que veut dire « Ndili bwino » ?",
        "correctAnswer": "I am fine",
        "options": [
          "How are you?",
          "What is your name?",
          "I am fine",
          "Thank you"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Comment allez-vous ?",
          "Comment vous appelez-vous ?",
          "Je vais bien",
          "Merci"
        ],
        "explain": "\"Ndili bwino\" = I am well: ndi- = I, bwino = well.",
        "explainFr": "« Ndili bwino » = je vais bien : ndi- = je, bwino = bien."
      },
      {
        "id": "ny-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"Kaya inu?\" mean?",
        "questionFr": "Que veut dire « Kaya inu? » ?",
        "correctAnswer": "And you?",
        "options": [
          "What is your name?",
          "And you?",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Et vous ?",
        "optionsFr": [
          "Comment vous appelez-vous ?",
          "Et vous ?",
          "Comment allez-vous ?",
          "Je vais bien"
        ],
        "explain": "\"Ndili bwino, kaya inu?\" = I am fine, and you?",
        "explainFr": "« Ndili bwino, kaya inu ? » = je vais bien, et vous ?"
      },
      {
        "id": "ny-l1-q7",
        "type": "type-answer",
        "question": "Answer Chikondi: tell her you are fine.",
        "questionFr": "Réponds à Chikondi : dis-lui que tu vas bien.",
        "correctAnswer": "Ndili bwino",
        "explain": "\"Ndili bwino\" = I am fine. You can add \"kaya inu?\" = and you?",
        "explainFr": "« Ndili bwino » = je vais bien. Tu peux ajouter « kaya inu ? » = et vous ?"
      },
      {
        "id": "ny-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"Dzina\" mean?",
        "questionFr": "Que veut dire « Dzina » ?",
        "correctAnswer": "Name",
        "options": [
          "Name",
          "Hello",
          "And you?",
          "What is your name?"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Nom",
          "Bonjour",
          "Et vous ?",
          "Comment vous appelez-vous ?"
        ],
        "explain": "\"Dzina\" = Name.",
        "explainFr": "« Dzina » = Nom."
      },
      {
        "id": "ny-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"Dzina lanu ndani?\" mean?",
        "questionFr": "Que veut dire « Dzina lanu ndani? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "And you?",
          "What is your name?",
          "Name",
          "How are you?"
        ],
        "correctAnswerFr": "Comment vous appelez-vous ?",
        "optionsFr": [
          "Et vous ?",
          "Comment vous appelez-vous ?",
          "Nom",
          "Comment allez-vous ?"
        ],
        "explain": "\"Dzina lanu\" = your name, \"ndani\" = is who.",
        "explainFr": "« Dzina lanu » = votre nom, « ndani » = c'est qui."
      },
      {
        "id": "ny-l1-q10",
        "type": "multiple-choice",
        "question": "What does Kondwani ask you?",
        "questionFr": "Que te demande Kondwani ?",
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
          "line": "Dzina lanu ndani?"
        }
      },
      {
        "id": "ny-l1-q11",
        "type": "type-answer",
        "question": "Answer Kondwani with YOUR name: \"Dzina langa ndi…\"",
        "questionFr": "Réponds à Kondwani avec TON prénom : « Dzina langa ndi… »",
        "correctAnswer": "Dzina langa ndi …",
        "explain": "Dzina langa ndi… = My name is … (dzina = name, langa = my, ndi = is).",
        "explainFr": "Dzina langa ndi… = Je m'appelle … (dzina = nom, langa = mon, ndi = est).",
        "acceptPrefix": "Dzina langa ndi",
        "talk": {
          "who": "ugo",
          "line": "Dzina lanu ndani?",
          "reply": "Moni, {name}!"
        }
      },
      {
        "id": "ny-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"Zikomo\" mean?",
        "questionFr": "Que veut dire « Zikomo » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Thank you",
          "How are you?",
          "And you?",
          "Hello"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Merci",
          "Comment allez-vous ?",
          "Et vous ?",
          "Bonjour"
        ],
        "explain": "\"Zikomo\" = thank you. \"Zikomo kwambiri\" = thank you very much.",
        "explainFr": "« Zikomo » = merci. « Zikomo kwambiri » = merci beaucoup."
      },
      {
        "id": "ny-l1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Chichewa?",
        "questionFr": "Comment dit-on « Je vais bien » en chichewa ?",
        "correctAnswer": "Ndili bwino",
        "options": [
          "Kaya inu?",
          "Ndili bwino",
          "Dzina",
          "Muli bwanji?"
        ],
        "explain": "\"Ndili bwino\" = I am well: ndi- = I, bwino = well.",
        "explainFr": "« Ndili bwino » = je vais bien : ndi- = je, bwino = bien."
      },
      {
        "id": "ny-l1-q14",
        "type": "multiple-choice",
        "question": "What is Chikondi telling you?",
        "questionFr": "Que te dit Chikondi ?",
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
        "explain": "\"Dzina langa ndi Chikondi\" = my name is Chikondi. (The name means love.)",
        "explainFr": "« Dzina langa ndi Chikondi » = je m'appelle Chikondi. (Le prénom veut dire l'amour.)",
        "talk": {
          "who": "ada",
          "line": "Dzina langa ndi Chikondi."
        }
      },
      {
        "id": "ny-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Chichewa?",
        "questionFr": "Comment dit-on « Bonjour » en chichewa ?",
        "correctAnswer": "Moni",
        "options": [
          "Moni",
          "Muli bwanji?",
          "Dzina lanu ndani?",
          "Ndili bwino"
        ],
        "explain": "\"Moni\" = hello, to anyone at any time of day.",
        "explainFr": "« Moni » = bonjour, à tout le monde, à toute heure."
      },
      {
        "id": "ny-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"And you?\" in Chichewa?",
        "questionFr": "Comment dit-on « Et vous ? » en chichewa ?",
        "correctAnswer": "Kaya inu?",
        "options": [
          "Moni",
          "Dzina lanu ndani?",
          "Kaya inu?",
          "Zikomo"
        ],
        "explain": "\"Ndili bwino, kaya inu?\" = I am fine, and you?",
        "explainFr": "« Ndili bwino, kaya inu ? » = je vais bien, et vous ?"
      },
      {
        "id": "ny-l1-q17",
        "type": "multiple-choice",
        "question": "In \"dzina langa\", which word means \"my\"?",
        "questionFr": "Dans « dzina langa », quel mot veut dire « mon » ?",
        "correctAnswer": "langa",
        "options": [
          "langa",
          "dzina",
          "lanu",
          "ndani"
        ],
        "explain": "\"Langa\" = my, \"lanu\" = your. In Chichewa \"my\" comes AFTER the thing: dzina langa = my name (like Igbo aha m).",
        "explainFr": "« Langa » = mon, « lanu » = votre. En chichewa, « mon » vient APRÈS la chose : dzina langa = mon nom."
      },
      {
        "id": "ny-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Chichewa?",
        "questionFr": "Comment dit-on « Nom » en chichewa ?",
        "correctAnswer": "Dzina",
        "options": [
          "Dzina",
          "Dzina lanu ndani?",
          "Moni",
          "Muli bwanji?"
        ],
        "explain": "\"Dzina\" = Name.",
        "explainFr": "« Dzina » = Nom."
      },
      {
        "id": "ny-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment allez-vous ? » en chichewa ?",
        "correctAnswer": "Muli bwanji?",
        "options": [
          "Muli bwanji?",
          "Dzina",
          "Ndili bwino",
          "Kaya inu?"
        ],
        "explain": "\"Muli bwanji?\" = how are you? (polite, or to many). To a friend: \"Uli bwanji?\"",
        "explainFr": "« Muli bwanji ? » = comment allez-vous ? (poli, ou à plusieurs). À un ami : « Uli bwanji ? »"
      },
      {
        "id": "ny-l1-q20",
        "type": "multiple-choice",
        "question": "Chikondi gives you an orange. What do you say?",
        "questionFr": "Chikondi te donne une orange. Que dis-tu ?",
        "correctAnswer": "Zikomo",
        "options": [
          "Zikomo",
          "Moni",
          "Ndili bwino",
          "Muli bwanji"
        ],
        "talk": {
          "who": "ada",
          "line": "Landirani!",
          "reply": "Zikomo!"
        }
      }
    ]
  },
  {
    "id": "ny-lesson-2",
    "stageId": "chichewa-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "In Chikondi's room: open, close, light",
    "titleFr": "Dans la chambre de Chikondi : ouvrir, fermer, allumer",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"Chitseko\" mean?",
        "questionFr": "Que veut dire « Chitseko » ?",
        "correctAnswer": "Door",
        "options": [
          "Put out the lamp",
          "Door",
          "Open",
          "Lamp"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Éteins la lampe",
          "Porte",
          "Ouvre",
          "Lampe"
        ],
        "explain": "\"ch\" as in church: chi-TSE-ko.",
        "explainFr": "« ch » se dit « tch » : tchi-TSÉ-ko."
      },
      {
        "id": "ny-l2-q2",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Chonde, tseka chitseko\" = please, close the door.",
        "explainFr": "« Chonde, tseka chitseko » = ferme la porte, s'il te plaît.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Chonde, tseka chitseko."
        }
      },
      {
        "id": "ny-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"Nyali\" mean?",
        "questionFr": "Que veut dire « Nyali » ?",
        "correctAnswer": "Lamp",
        "options": [
          "Door",
          "Lamp",
          "Open",
          "Close the door"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "Porte",
          "Lampe",
          "Ouvre",
          "Ferme la porte"
        ],
        "explain": "\"Nyali\" = Lamp.",
        "explainFr": "« Nyali » = Lampe."
      },
      {
        "id": "ny-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"Nyumba\" mean?",
        "questionFr": "Que veut dire « Nyumba » ?",
        "correctAnswer": "House, home",
        "options": [
          "Put out the lamp",
          "Lamp",
          "Door",
          "House, home"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Éteins la lampe",
          "Lampe",
          "Porte",
          "Maison"
        ],
        "explain": "\"Nyumba\" = House, home.",
        "explainFr": "« Nyumba » = Maison."
      },
      {
        "id": "ny-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"Tsegula\" mean?",
        "questionFr": "Que veut dire « Tsegula » ?",
        "correctAnswer": "Open",
        "options": [
          "Put out the lamp",
          "Open",
          "House, home",
          "Lamp"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Éteins la lampe",
          "Ouvre",
          "Maison",
          "Lampe"
        ],
        "explain": "\"ts\" is one sound: tse-GU-la.",
        "explainFr": "« ts » est un seul son : tsé-GOU-la."
      },
      {
        "id": "ny-l2-q6",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Zimitsa nyali\" = put out the lamp.",
        "explainFr": "« Zimitsa nyali » = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Zimitsa nyali."
        }
      },
      {
        "id": "ny-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"Tseka chitseko\" mean?",
        "questionFr": "Que veut dire « Tseka chitseko » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Put out the lamp",
          "Lamp",
          "Door",
          "Close the door"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "Éteins la lampe",
          "Lampe",
          "Porte",
          "Ferme la porte"
        ],
        "explain": "\"Tseka\" = close; \"chitseko\" = door. Tsegula = open, tseka = close.",
        "explainFr": "« Tseka » = ferme ; « chitseko » = porte. Tsegula = ouvre, tseka = ferme."
      },
      {
        "id": "ny-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"Yatsa\" mean?",
        "questionFr": "Que veut dire « Yatsa » ?",
        "correctAnswer": "Light (a lamp, a fire)",
        "options": [
          "Light (a lamp, a fire)",
          "Please",
          "Put out the lamp",
          "Door"
        ],
        "correctAnswerFr": "Allume",
        "optionsFr": [
          "Allume",
          "S'il te plaît",
          "Éteins la lampe",
          "Porte"
        ],
        "explain": "\"Yatsa\" = Light (a lamp, a fire).",
        "explainFr": "« Yatsa » = Allume."
      },
      {
        "id": "ny-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"Zimitsa nyali\" mean?",
        "questionFr": "Que veut dire « Zimitsa nyali » ?",
        "correctAnswer": "Put out the lamp",
        "options": [
          "Lamp",
          "Open",
          "Please",
          "Put out the lamp"
        ],
        "correctAnswerFr": "Éteins la lampe",
        "optionsFr": [
          "Lampe",
          "Ouvre",
          "S'il te plaît",
          "Éteins la lampe"
        ],
        "explain": "\"Zimitsa\" = put out, switch off.",
        "explainFr": "« Zimitsa » = éteindre."
      },
      {
        "id": "ny-l2-q10",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Tsegula chitseko\" = open the door.",
        "explainFr": "« Tsegula chitseko » = ouvre la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Chonde, tsegula chitseko."
        }
      },
      {
        "id": "ny-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"Chonde\" mean?",
        "questionFr": "Que veut dire « Chonde » ?",
        "correctAnswer": "Please",
        "options": [
          "Please",
          "Open",
          "Lamp",
          "Light (a lamp, a fire)"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "S'il te plaît",
          "Ouvre",
          "Lampe",
          "Allume"
        ],
        "explain": "\"Chonde\" = please.",
        "explainFr": "« Chonde » = s'il te plaît."
      },
      {
        "id": "ny-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Chichewa?",
        "questionFr": "Comment dit-on « Ouvre » en chichewa ?",
        "correctAnswer": "Tsegula",
        "options": [
          "Nyumba",
          "Tsegula",
          "Nyali",
          "Tseka chitseko"
        ],
        "explain": "\"ts\" is one sound: tse-GU-la.",
        "explainFr": "« ts » est un seul son : tsé-GOU-la."
      },
      {
        "id": "ny-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Chichewa?",
        "questionFr": "Comment dit-on « Porte » en chichewa ?",
        "correctAnswer": "Chitseko",
        "options": [
          "Yatsa",
          "Tseka chitseko",
          "Chitseko",
          "Nyumba"
        ],
        "explain": "\"ch\" as in church: chi-TSE-ko.",
        "explainFr": "« ch » se dit « tch » : tchi-TSÉ-ko."
      },
      {
        "id": "ny-l2-q14",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Yatsa nyali\" = light the lamp.",
        "explainFr": "« Yatsa nyali » = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Yatsa nyali."
        }
      },
      {
        "id": "ny-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Light (a lamp, a fire)\" in Chichewa?",
        "questionFr": "Comment dit-on « Allume » en chichewa ?",
        "correctAnswer": "Yatsa",
        "options": [
          "Yatsa",
          "Tseka chitseko",
          "Chonde",
          "Nyumba"
        ],
        "explain": "\"Yatsa\" = Light (a lamp, a fire).",
        "explainFr": "« Yatsa » = Allume."
      },
      {
        "id": "ny-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Chichewa?",
        "questionFr": "Comment dit-on « Ferme la porte » en chichewa ?",
        "correctAnswer": "Tseka chitseko",
        "options": [
          "Zimitsa nyali",
          "Tseka chitseko",
          "Yatsa",
          "Tsegula"
        ],
        "explain": "\"Tseka\" = close; \"chitseko\" = door. Tsegula = open, tseka = close.",
        "explainFr": "« Tseka » = ferme ; « chitseko » = porte. Tsegula = ouvre, tseka = ferme."
      },
      {
        "id": "ny-l2-q17",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "The plain command: \"Tseka chitseko!\" = close the door! \"Chonde\" makes it polite.",
        "explainFr": "L'ordre simple : « Tseka chitseko ! » = ferme la porte ! « Chonde » le rend poli.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Tseka chitseko."
        }
      },
      {
        "id": "ny-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp\" in Chichewa?",
        "questionFr": "Comment dit-on « Lampe » en chichewa ?",
        "correctAnswer": "Nyali",
        "options": [
          "Nyali",
          "Nyumba",
          "Yatsa",
          "Chonde"
        ],
        "explain": "\"Nyali\" = Lamp.",
        "explainFr": "« Nyali » = Lampe."
      },
      {
        "id": "ny-l2-q19",
        "type": "multiple-choice",
        "question": "Chikondi says \"Zikomo!\" after you help her. What do you answer?",
        "questionFr": "Chikondi dit « Zikomo ! » après ton aide. Que réponds-tu ?",
        "correctAnswer": "Palibe vuto",
        "options": [
          "Palibe vuto",
          "Moni",
          "Muli bwanji",
          "Zimitsa nyali"
        ],
        "explain": "\"Palibe vuto\" = there is no problem: a friendly answer to thank you.",
        "explainFr": "« Palibe vuto » = il n'y a pas de problème : une réponse amicale à merci.",
        "talk": {
          "who": "ada",
          "line": "Zikomo!",
          "reply": "Palibe vuto!"
        }
      },
      {
        "id": "ny-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"House, home\" in Chichewa?",
        "questionFr": "Comment dit-on « Maison » en chichewa ?",
        "correctAnswer": "Nyumba",
        "options": [
          "Tsegula",
          "Zimitsa nyali",
          "Nyumba",
          "Chitseko"
        ],
        "explain": "\"Nyumba\" = House, home.",
        "explainFr": "« Nyumba » = Maison."
      }
    ]
  },
  {
    "id": "ny-lesson-3",
    "stageId": "chichewa-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Zabwino, ndikumva: the sounds of Chichewa",
    "titleFr": "Zabwino, ndikumva : les sons du chichewa",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-l3-q1",
        "type": "multiple-choice",
        "question": "How is \"ng'\" said, as in \"ng'oma\" (drum)?",
        "questionFr": "Comment se dit « ng' », comme dans « ng'oma » (tambour) ?",
        "correctAnswer": "Like the ng in sing",
        "options": [
          "Like the ng in sing",
          "As \"n\" then \"g\"",
          "The g is silent",
          "Like \"w\""
        ],
        "correctAnswerFr": "Comme le ng de « parking »",
        "optionsFr": [
          "Comme le ng de « parking »",
          "« n » puis « g »",
          "Le g est muet",
          "Comme « w »"
        ],
        "explain": "ng' with the little mark = the ng of sing, at the start of a word: NG'O-ma. Without the mark, ng = n + g: NGA-la.",
        "explainFr": "ng' avec la petite marque = le ng de « parking », en début de mot : NG'O-ma. Sans la marque, ng = n + g."
      },
      {
        "id": "ny-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"Zabwino\" mean?",
        "questionFr": "Que veut dire « Zabwino » ?",
        "correctAnswer": "Good, fine",
        "options": [
          "I do not understand",
          "Slowly, little by little",
          "Good, fine",
          "Water"
        ],
        "correctAnswerFr": "Bien",
        "optionsFr": [
          "Je ne comprends pas",
          "Doucement, petit à petit",
          "Bien",
          "Eau"
        ],
        "explain": "\"Zabwino\" = Good, fine.",
        "explainFr": "« Zabwino » = Bien."
      },
      {
        "id": "ny-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"Madzi\" mean?",
        "questionFr": "Que veut dire « Madzi » ?",
        "correctAnswer": "Water",
        "options": [
          "Say it again",
          "Hunger",
          "Water",
          "I understand"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Répétez",
          "Faim",
          "Eau",
          "Je comprends"
        ],
        "explain": "\"dz\" is one sound: MA-dzi.",
        "explainFr": "« dz » est un seul son : MA-dzi."
      },
      {
        "id": "ny-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"Njala\" mean?",
        "questionFr": "Que veut dire « Njala » ?",
        "correctAnswer": "Hunger",
        "options": [
          "Good, fine",
          "Water",
          "Stand up",
          "Hunger"
        ],
        "correctAnswerFr": "Faim",
        "optionsFr": [
          "Bien",
          "Eau",
          "Lève-toi",
          "Faim"
        ],
        "explain": "\"nj\" is one sound at the start: n-JA-la.",
        "explainFr": "« nj » est un seul son : n-DJA-la."
      },
      {
        "id": "ny-l3-q5",
        "type": "multiple-choice",
        "question": "Chichewa has tones. What does that mean?",
        "questionFr": "Le chichewa a des tons. Que veut dire cela ?",
        "correctAnswer": "The pitch of a syllable can change the word",
        "options": [
          "The pitch of a syllable can change the word",
          "Every word is shouted",
          "Words are sung",
          "Nothing"
        ],
        "correctAnswerFr": "La hauteur d'une syllabe peut changer le mot",
        "optionsFr": [
          "La hauteur d'une syllabe peut changer le mot",
          "Chaque mot est crié",
          "Les mots sont chantés",
          "Rien"
        ],
        "explain": "High and low pitch matter, but everyday spelling does not mark them: listen and copy. The stress falls on the second-last syllable.",
        "explainFr": "La voix haute ou basse compte, mais l'écriture ne la marque pas : écoute et imite. L'accent tombe sur l'avant-dernière syllabe."
      },
      {
        "id": "ny-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"Imirira\" mean?",
        "questionFr": "Que veut dire « Imirira » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Stand up",
          "I do not understand",
          "Good, fine",
          "Hunger"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Lève-toi",
          "Je ne comprends pas",
          "Bien",
          "Faim"
        ],
        "explain": "\"Imirira\" = Stand up.",
        "explainFr": "« Imirira » = Lève-toi."
      },
      {
        "id": "ny-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndikumva\" mean?",
        "questionFr": "Que veut dire « Ndikumva » ?",
        "correctAnswer": "I understand",
        "options": [
          "I understand",
          "Slowly, little by little",
          "Water",
          "I do not understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Je comprends",
          "Doucement, petit à petit",
          "Eau",
          "Je ne comprends pas"
        ],
        "explain": "\"Ndi-ku-mva\" = I hear, I understand.",
        "explainFr": "« Ndi-kou-mva » = j'entends, je comprends."
      },
      {
        "id": "ny-l3-q8",
        "type": "multiple-choice",
        "question": "How do you make a Chichewa verb negative?",
        "questionFr": "Comment rend-on un verbe chichewa négatif ?",
        "correctAnswer": "Put si- at the start",
        "options": [
          "Put si- at the start",
          "Put si- at the end",
          "Say it louder",
          "Change nothing"
        ],
        "correctAnswerFr": "Mettre si- au début",
        "optionsFr": [
          "Mettre si- au début",
          "Mettre si- à la fin",
          "Le dire plus fort",
          "Ne rien changer"
        ],
        "explain": "\"Ndikumva\" = I understand, \"Sindikumva\" = I do not understand.",
        "explainFr": "« Ndikumva » = je comprends, « Sindikumva » = je ne comprends pas."
      },
      {
        "id": "ny-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"Sindikumva\" mean?",
        "questionFr": "Que veut dire « Sindikumva » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "Hunger",
          "Stand up",
          "Water",
          "I do not understand"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Faim",
          "Lève-toi",
          "Eau",
          "Je ne comprends pas"
        ],
        "explain": "\"Si-\" at the START makes it NOT: sindikumva.",
        "explainFr": "« Si- » au DÉBUT rend la phrase négative : sindikumva."
      },
      {
        "id": "ny-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"Bwerezani\" mean?",
        "questionFr": "Que veut dire « Bwerezani » ?",
        "correctAnswer": "Say it again",
        "options": [
          "Stand up",
          "Say it again",
          "Water",
          "Slowly, little by little"
        ],
        "correctAnswerFr": "Répétez",
        "optionsFr": [
          "Lève-toi",
          "Répétez",
          "Eau",
          "Doucement, petit à petit"
        ],
        "explain": "\"Bwerezani\" = repeat, say it again (polite).",
        "explainFr": "« Bwerezani » = répétez (poli)."
      },
      {
        "id": "ny-l3-q11",
        "type": "multiple-choice",
        "question": "In \"Ndili bwino\", what does \"ndi\" at the start mean?",
        "questionFr": "Dans « Ndili bwino », que veut dire « ndi » au début ?",
        "correctAnswer": "I",
        "options": [
          "I",
          "You",
          "We",
          "They"
        ],
        "correctAnswerFr": "Je",
        "optionsFr": [
          "Je",
          "Tu",
          "Nous",
          "Ils"
        ],
        "explain": "\"Ndi-\" = I: ndili bwino = I am fine. \"Ti-\" = we: tili bwino = we are fine.",
        "explainFr": "« Ndi- » = je : ndili bwino = je vais bien. « Ti- » = nous : tili bwino = nous allons bien."
      },
      {
        "id": "ny-l3-q12",
        "type": "multiple-choice",
        "question": "What does \"Pang'ono pang'ono\" mean?",
        "questionFr": "Que veut dire « Pang'ono pang'ono » ?",
        "correctAnswer": "Slowly, little by little",
        "options": [
          "Slowly, little by little",
          "I understand",
          "Stand up",
          "Say it again"
        ],
        "correctAnswerFr": "Doucement, petit à petit",
        "optionsFr": [
          "Doucement, petit à petit",
          "Je comprends",
          "Lève-toi",
          "Répétez"
        ],
        "explain": "\"Pang'ono pang'ono\" = Slowly, little by little.",
        "explainFr": "« Pang'ono pang'ono » = Doucement, petit à petit."
      },
      {
        "id": "ny-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Hunger\" in Chichewa?",
        "questionFr": "Comment dit-on « Faim » en chichewa ?",
        "correctAnswer": "Njala",
        "options": [
          "Bwerezani",
          "Njala",
          "Ndikumva",
          "Zabwino"
        ],
        "explain": "\"nj\" is one sound at the start: n-JA-la.",
        "explainFr": "« nj » est un seul son : n-DJA-la."
      },
      {
        "id": "ny-l3-q14",
        "type": "multiple-choice",
        "question": "Which word means \"stand up\"?",
        "questionFr": "Quel mot veut dire « lève-toi » ?",
        "correctAnswer": "Imirira",
        "options": [
          "Imirira",
          "Tsegula",
          "Tseka",
          "Yatsa"
        ]
      },
      {
        "id": "ny-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Chichewa?",
        "questionFr": "Comment dit-on « Lève-toi » en chichewa ?",
        "correctAnswer": "Imirira",
        "options": [
          "Ndikumva",
          "Zabwino",
          "Madzi",
          "Imirira"
        ],
        "explain": "\"Imirira\" = Stand up.",
        "explainFr": "« Imirira » = Lève-toi."
      },
      {
        "id": "ny-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Chichewa?",
        "questionFr": "Comment dit-on « Eau » en chichewa ?",
        "correctAnswer": "Madzi",
        "options": [
          "Pang'ono pang'ono",
          "Sindikumva",
          "Ndikumva",
          "Madzi"
        ],
        "explain": "\"dz\" is one sound: MA-dzi.",
        "explainFr": "« dz » est un seul son : MA-dzi."
      },
      {
        "id": "ny-l3-q17",
        "type": "multiple-choice",
        "question": "Chikondi speaks too fast. What do you say?",
        "questionFr": "Chikondi parle trop vite. Que dis-tu ?",
        "correctAnswer": "Chonde, bwerezani",
        "options": [
          "Chonde, bwerezani",
          "Ndikumva",
          "Moni",
          "Zikomo"
        ],
        "explain": "\"Chonde, bwerezani\" = please say it again. Add \"pang'ono pang'ono\" = slowly.",
        "explainFr": "« Chonde, bwerezani » = répétez, s'il vous plaît. Ajoute « pang'ono pang'ono » = doucement.",
        "talk": {
          "who": "ada",
          "line": "Moni! Muli bwanji? Dzina lanu ndani?"
        }
      },
      {
        "id": "ny-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Good, fine\" in Chichewa?",
        "questionFr": "Comment dit-on « Bien » en chichewa ?",
        "correctAnswer": "Zabwino",
        "options": [
          "Bwerezani",
          "Zabwino",
          "Imirira",
          "Njala"
        ],
        "explain": "\"Zabwino\" = Good, fine.",
        "explainFr": "« Zabwino » = Bien."
      },
      {
        "id": "ny-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Chichewa?",
        "questionFr": "Comment dit-on « Je comprends » en chichewa ?",
        "correctAnswer": "Ndikumva",
        "options": [
          "Njala",
          "Ndikumva",
          "Bwerezani",
          "Pang'ono pang'ono"
        ],
        "explain": "\"Ndi-ku-mva\" = I hear, I understand.",
        "explainFr": "« Ndi-kou-mva » = j'entends, je comprends."
      },
      {
        "id": "ny-l3-q20",
        "type": "multiple-choice",
        "question": "Kondwani explains, and now you understand. What do you say?",
        "questionFr": "Kondwani explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Ndikumva",
        "options": [
          "Ndikumva",
          "Sindikumva",
          "Bwerezani",
          "Moni"
        ]
      }
    ]
  },
  {
    "id": "ny-lesson-4",
    "stageId": "chichewa-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Msika uli kuti? Finding the way",
    "titleFr": "Msika uli kuti ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-l4-q1",
        "type": "multiple-choice",
        "question": "Kondwani is lost. What is he asking?",
        "questionFr": "Kondwani est perdu. Que demande-t-il ?",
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
        "explain": "\"Msika uli kuti?\" = where is the market? (uli = it is, kuti = where)",
        "explainFr": "« Msika uli kuti ? » = où est le marché ? (uli = il est, kuti = où)",
        "talk": {
          "who": "ugo",
          "line": "Msika uli kuti?"
        }
      },
      {
        "id": "ny-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"Msika\" mean?",
        "questionFr": "Que veut dire « Msika » ?",
        "correctAnswer": "Market",
        "options": [
          "School",
          "Left",
          "Market",
          "Chair"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "École",
          "Gauche",
          "Marché",
          "Chaise"
        ],
        "explain": "\"Msika\" = Market.",
        "explainFr": "« Msika » = Marché."
      },
      {
        "id": "ny-l4-q3",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Pitani molunjika\" = go straight: the market is ahead.",
        "explainFr": "« Pitani molunjika » = allez tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Pitani molunjika!"
        }
      },
      {
        "id": "ny-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"Sukulu\" mean?",
        "questionFr": "Que veut dire « Sukulu » ?",
        "correctAnswer": "School",
        "options": [
          "School",
          "Market",
          "Left",
          "Right"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "École",
          "Marché",
          "Gauche",
          "Droite"
        ],
        "explain": "\"Sukulu\" = School.",
        "explainFr": "« Sukulu » = École."
      },
      {
        "id": "ny-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"Kumanja\" mean?",
        "questionFr": "Que veut dire « Kumanja » ?",
        "correctAnswer": "Right",
        "options": [
          "Left",
          "Go straight",
          "Chair",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Gauche",
          "Allez tout droit",
          "Chaise",
          "Droite"
        ],
        "explain": "\"Kumanja\" = to the right (dzanja lamanja = the right hand).",
        "explainFr": "« Kumanja » = à droite."
      },
      {
        "id": "ny-l4-q6",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Kumanja\" = to the right: the school.",
        "explainFr": "« Kumanja » = à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "Pitani kumanja!"
        }
      },
      {
        "id": "ny-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"Kumanzere\" mean?",
        "questionFr": "Que veut dire « Kumanzere » ?",
        "correctAnswer": "Left",
        "options": [
          "Right",
          "Go straight",
          "Market",
          "Left"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Droite",
          "Allez tout droit",
          "Marché",
          "Gauche"
        ],
        "explain": "\"Kumanzere\" = to the left.",
        "explainFr": "« Kumanzere » = à gauche."
      },
      {
        "id": "ny-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"Pitani molunjika\" mean?",
        "questionFr": "Que veut dire « Pitani molunjika » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Go straight",
          "School",
          "Box, chest",
          "Right"
        ],
        "correctAnswerFr": "Allez tout droit",
        "optionsFr": [
          "Allez tout droit",
          "École",
          "Coffre",
          "Droite"
        ],
        "explain": "\"Pitani\" = go (polite), \"molunjika\" = straight on.",
        "explainFr": "« Pitani » = allez, « molunjika » = tout droit."
      },
      {
        "id": "ny-l4-q9",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Kumanzere\" = to the left: home.",
        "explainFr": "« Kumanzere » = à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Pitani kumanzere!"
        }
      },
      {
        "id": "ny-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"Mpando\" mean?",
        "questionFr": "Que veut dire « Mpando » ?",
        "correctAnswer": "Chair",
        "options": [
          "Chair",
          "Box, chest",
          "Go straight",
          "Market"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Chaise",
          "Coffre",
          "Allez tout droit",
          "Marché"
        ],
        "explain": "\"Mpando\" = Chair.",
        "explainFr": "« Mpando » = Chaise."
      },
      {
        "id": "ny-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"Bokosi\" mean?",
        "questionFr": "Que veut dire « Bokosi » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "School",
          "Box, chest",
          "Left",
          "Chair"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "École",
          "Coffre",
          "Gauche",
          "Chaise"
        ],
        "explain": "\"Bokosi\" = Box, chest.",
        "explainFr": "« Bokosi » = Coffre."
      },
      {
        "id": "ny-l4-q12",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Bwererani\" = go back, return.",
        "explainFr": "« Bwererani » = faites demi-tour, revenez.",
        "place": {
          "kind": "road",
          "line": "Bwererani!"
        }
      },
      {
        "id": "ny-l4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Chichewa?",
        "questionFr": "Comment dit-on « Marché » en chichewa ?",
        "correctAnswer": "Msika",
        "options": [
          "Msika",
          "Bokosi",
          "Mpando",
          "Kumanzere"
        ],
        "explain": "\"Msika\" = Market.",
        "explainFr": "« Msika » = Marché."
      },
      {
        "id": "ny-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Chichewa?",
        "questionFr": "Comment dit-on « Gauche » en chichewa ?",
        "correctAnswer": "Kumanzere",
        "options": [
          "Pitani molunjika",
          "Kumanzere",
          "Kumanja",
          "Mpando"
        ],
        "explain": "\"Kumanzere\" = to the left.",
        "explainFr": "« Kumanzere » = à gauche."
      },
      {
        "id": "ny-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Kondwani says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kondwani. Touche où va le ballon.",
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
        "explain": "\"Pa\" = on: pa mpando = on the chair. (ika = put, mpira = ball)",
        "explainFr": "« Pa » = sur : pa mpando = sur la chaise. (ika = mets, mpira = ballon)",
        "place": {
          "kind": "ball",
          "line": "Ika mpira pa mpando!"
        }
      },
      {
        "id": "ny-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Chichewa?",
        "questionFr": "Comment dit-on « École » en chichewa ?",
        "correctAnswer": "Sukulu",
        "options": [
          "Bokosi",
          "Sukulu",
          "Msika",
          "Kumanja"
        ],
        "explain": "\"Sukulu\" = School.",
        "explainFr": "« Sukulu » = École."
      },
      {
        "id": "ny-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Kondwani says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kondwani. Touche où va le ballon.",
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
        "explain": "\"Pansi pa\" = under.",
        "explainFr": "« Pansi pa » = sous.",
        "place": {
          "kind": "ball",
          "line": "Ika mpira pansi pa mpando!"
        }
      },
      {
        "id": "ny-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Chichewa?",
        "questionFr": "Comment dit-on « Droite » en chichewa ?",
        "correctAnswer": "Kumanja",
        "options": [
          "Kumanja",
          "Mpando",
          "Pitani molunjika",
          "Bokosi"
        ],
        "explain": "\"Kumanja\" = to the right (dzanja lamanja = the right hand).",
        "explainFr": "« Kumanja » = à droite."
      },
      {
        "id": "ny-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Kondwani says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kondwani. Touche où va le ballon.",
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
        "explain": "\"Mu\" = in: mu bokosi = in the box.",
        "explainFr": "« Mu » = dans : mu bokosi = dans le coffre.",
        "place": {
          "kind": "ball",
          "line": "Ika mpira mu bokosi!"
        }
      },
      {
        "id": "ny-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Kondwani says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kondwani. Touche où va le ballon.",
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
        "explain": "\"Pambali pa\" = beside.",
        "explainFr": "« Pambali pa » = à côté de.",
        "place": {
          "kind": "ball",
          "line": "Ika mpira pambali pa mpando!"
        }
      }
    ]
  },
  {
    "id": "ny-lesson-5",
    "stageId": "chichewa-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-l5-q1",
        "type": "multiple-choice",
        "question": "What does \"Kumanzere\" mean?",
        "questionFr": "Que veut dire « Kumanzere » ?",
        "correctAnswer": "Left",
        "options": [
          "Right",
          "Go straight",
          "Market",
          "Left"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Droite",
          "Allez tout droit",
          "Marché",
          "Gauche"
        ],
        "explain": "\"Kumanzere\" = to the left.",
        "explainFr": "« Kumanzere » = à gauche."
      },
      {
        "id": "ny-l5-q2",
        "type": "multiple-choice",
        "question": "Kondwani explains, and now you understand. What do you say?",
        "questionFr": "Kondwani explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Ndikumva",
        "options": [
          "Ndikumva",
          "Sindikumva",
          "Bwerezani",
          "Moni"
        ]
      },
      {
        "id": "ny-l5-q3",
        "type": "multiple-choice",
        "question": "What does \"Bokosi\" mean?",
        "questionFr": "Que veut dire « Bokosi » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "School",
          "Box, chest",
          "Left",
          "Chair"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "École",
          "Coffre",
          "Gauche",
          "Chaise"
        ],
        "explain": "\"Bokosi\" = Box, chest.",
        "explainFr": "« Bokosi » = Coffre."
      },
      {
        "id": "ny-l5-q4",
        "type": "multiple-choice",
        "question": "What does \"Tseka chitseko\" mean?",
        "questionFr": "Que veut dire « Tseka chitseko » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Put out the lamp",
          "Lamp",
          "Door",
          "Close the door"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "Éteins la lampe",
          "Lampe",
          "Porte",
          "Ferme la porte"
        ],
        "explain": "\"Tseka\" = close; \"chitseko\" = door. Tsegula = open, tseka = close.",
        "explainFr": "« Tseka » = ferme ; « chitseko » = porte. Tsegula = ouvre, tseka = ferme."
      },
      {
        "id": "ny-l5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"House, home\" in Chichewa?",
        "questionFr": "Comment dit-on « Maison » en chichewa ?",
        "correctAnswer": "Nyumba",
        "options": [
          "Tsegula",
          "Zimitsa nyali",
          "Nyumba",
          "Chitseko"
        ],
        "explain": "\"Nyumba\" = House, home.",
        "explainFr": "« Nyumba » = Maison."
      },
      {
        "id": "ny-l5-q6",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Chonde, tseka chitseko\" = please, close the door.",
        "explainFr": "« Chonde, tseka chitseko » = ferme la porte, s'il te plaît.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Chonde, tseka chitseko."
        }
      },
      {
        "id": "ny-l5-q7",
        "type": "multiple-choice",
        "question": "What does \"Yatsa\" mean?",
        "questionFr": "Que veut dire « Yatsa » ?",
        "correctAnswer": "Light (a lamp, a fire)",
        "options": [
          "Light (a lamp, a fire)",
          "Please",
          "Put out the lamp",
          "Door"
        ],
        "correctAnswerFr": "Allume",
        "optionsFr": [
          "Allume",
          "S'il te plaît",
          "Éteins la lampe",
          "Porte"
        ],
        "explain": "\"Yatsa\" = Light (a lamp, a fire).",
        "explainFr": "« Yatsa » = Allume."
      },
      {
        "id": "ny-l5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Chichewa?",
        "questionFr": "Comment dit-on « Je comprends » en chichewa ?",
        "correctAnswer": "Ndikumva",
        "options": [
          "Njala",
          "Ndikumva",
          "Bwerezani",
          "Pang'ono pang'ono"
        ],
        "explain": "\"Ndi-ku-mva\" = I hear, I understand.",
        "explainFr": "« Ndi-kou-mva » = j'entends, je comprends."
      },
      {
        "id": "ny-l5-q9",
        "type": "multiple-choice",
        "question": "What does \"Kumanja\" mean?",
        "questionFr": "Que veut dire « Kumanja » ?",
        "correctAnswer": "Right",
        "options": [
          "Left",
          "Go straight",
          "Chair",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Gauche",
          "Allez tout droit",
          "Chaise",
          "Droite"
        ],
        "explain": "\"Kumanja\" = to the right (dzanja lamanja = the right hand).",
        "explainFr": "« Kumanja » = à droite."
      },
      {
        "id": "ny-l5-q10",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Pitani molunjika\" = go straight: the market is ahead.",
        "explainFr": "« Pitani molunjika » = allez tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Pitani molunjika!"
        }
      },
      {
        "id": "ny-l5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Chichewa?",
        "questionFr": "Comment dit-on « Nom » en chichewa ?",
        "correctAnswer": "Dzina",
        "options": [
          "Dzina",
          "Dzina lanu ndani?",
          "Moni",
          "Muli bwanji?"
        ],
        "explain": "\"Dzina\" = Name.",
        "explainFr": "« Dzina » = Nom."
      },
      {
        "id": "ny-l5-q12",
        "type": "multiple-choice",
        "question": "What does \"Pang'ono pang'ono\" mean?",
        "questionFr": "Que veut dire « Pang'ono pang'ono » ?",
        "correctAnswer": "Slowly, little by little",
        "options": [
          "Slowly, little by little",
          "I understand",
          "Stand up",
          "Say it again"
        ],
        "correctAnswerFr": "Doucement, petit à petit",
        "optionsFr": [
          "Doucement, petit à petit",
          "Je comprends",
          "Lève-toi",
          "Répétez"
        ],
        "explain": "\"Pang'ono pang'ono\" = Slowly, little by little.",
        "explainFr": "« Pang'ono pang'ono » = Doucement, petit à petit."
      },
      {
        "id": "ny-l5-q13",
        "type": "multiple-choice",
        "question": "In \"dzina langa\", which word means \"my\"?",
        "questionFr": "Dans « dzina langa », quel mot veut dire « mon » ?",
        "correctAnswer": "langa",
        "options": [
          "langa",
          "dzina",
          "lanu",
          "ndani"
        ],
        "explain": "\"Langa\" = my, \"lanu\" = your. In Chichewa \"my\" comes AFTER the thing: dzina langa = my name (like Igbo aha m).",
        "explainFr": "« Langa » = mon, « lanu » = votre. En chichewa, « mon » vient APRÈS la chose : dzina langa = mon nom."
      },
      {
        "id": "ny-l5-q14",
        "type": "multiple-choice",
        "question": "What does \"Msika\" mean?",
        "questionFr": "Que veut dire « Msika » ?",
        "correctAnswer": "Market",
        "options": [
          "School",
          "Left",
          "Market",
          "Chair"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "École",
          "Gauche",
          "Marché",
          "Chaise"
        ],
        "explain": "\"Msika\" = Market.",
        "explainFr": "« Msika » = Marché."
      },
      {
        "id": "ny-l5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Chichewa?",
        "questionFr": "Comment dit-on « Je vais bien » en chichewa ?",
        "correctAnswer": "Ndili bwino",
        "options": [
          "Kaya inu?",
          "Ndili bwino",
          "Dzina",
          "Muli bwanji?"
        ],
        "explain": "\"Ndili bwino\" = I am well: ndi- = I, bwino = well.",
        "explainFr": "« Ndili bwino » = je vais bien : ndi- = je, bwino = bien."
      },
      {
        "id": "ny-l5-q16",
        "type": "multiple-choice",
        "question": "What does \"Nyali\" mean?",
        "questionFr": "Que veut dire « Nyali » ?",
        "correctAnswer": "Lamp",
        "options": [
          "Door",
          "Lamp",
          "Open",
          "Close the door"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "Porte",
          "Lampe",
          "Ouvre",
          "Ferme la porte"
        ],
        "explain": "\"Nyali\" = Lamp.",
        "explainFr": "« Nyali » = Lampe."
      },
      {
        "id": "ny-l5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"And you?\" in Chichewa?",
        "questionFr": "Comment dit-on « Et vous ? » en chichewa ?",
        "correctAnswer": "Kaya inu?",
        "options": [
          "Moni",
          "Dzina lanu ndani?",
          "Kaya inu?",
          "Zikomo"
        ],
        "explain": "\"Ndili bwino, kaya inu?\" = I am fine, and you?",
        "explainFr": "« Ndili bwino, kaya inu ? » = je vais bien, et vous ?"
      },
      {
        "id": "ny-l5-q18",
        "type": "multiple-choice",
        "question": "What does \"Ndili bwino\" mean?",
        "questionFr": "Que veut dire « Ndili bwino » ?",
        "correctAnswer": "I am fine",
        "options": [
          "How are you?",
          "What is your name?",
          "I am fine",
          "Thank you"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Comment allez-vous ?",
          "Comment vous appelez-vous ?",
          "Je vais bien",
          "Merci"
        ],
        "explain": "\"Ndili bwino\" = I am well: ndi- = I, bwino = well.",
        "explainFr": "« Ndili bwino » = je vais bien : ndi- = je, bwino = bien."
      },
      {
        "id": "ny-l5-q19",
        "type": "multiple-choice",
        "question": "What does \"Zabwino\" mean?",
        "questionFr": "Que veut dire « Zabwino » ?",
        "correctAnswer": "Good, fine",
        "options": [
          "I do not understand",
          "Slowly, little by little",
          "Good, fine",
          "Water"
        ],
        "correctAnswerFr": "Bien",
        "optionsFr": [
          "Je ne comprends pas",
          "Doucement, petit à petit",
          "Bien",
          "Eau"
        ],
        "explain": "\"Zabwino\" = Good, fine.",
        "explainFr": "« Zabwino » = Bien."
      },
      {
        "id": "ny-l5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Chichewa?",
        "questionFr": "Comment dit-on « Lève-toi » en chichewa ?",
        "correctAnswer": "Imirira",
        "options": [
          "Ndikumva",
          "Zabwino",
          "Madzi",
          "Imirira"
        ],
        "explain": "\"Imirira\" = Stand up.",
        "explainFr": "« Imirira » = Lève-toi."
      }
    ]
  },
  {
    "id": "ny-lesson-6",
    "stageId": "chichewa-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Mwadzuka bwanji! A day in the village",
    "titleFr": "Mwadzuka bwanji ! Une journée au village",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Kondwani greets you. What does he say?",
        "questionFr": "7 h du matin. Kondwani te salue. Que dit-il ?",
        "correctAnswer": "Good morning",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Good night"
        ],
        "correctAnswerFr": "Bonjour (le matin)",
        "optionsFr": [
          "Bonjour (le matin)",
          "Bon après-midi",
          "Bonsoir",
          "Bonne nuit"
        ],
        "explain": "\"Mwadzuka bwanji?\" = how did you wake up? It IS the morning greeting. You answer \"Ndadzuka bwino\".",
        "explainFr": "« Mwadzuka bwanji ? » = comment vous êtes-vous réveillé ? C'EST le bonjour du matin. Tu réponds « Ndadzuka bwino ».",
        "talk": {
          "who": "ugo",
          "line": "Mwadzuka bwanji?",
          "wave": true,
          "reply": "Ndadzuka bwino!"
        }
      },
      {
        "id": "ny-l6-q2",
        "type": "multiple-choice",
        "question": "What does \"Zikomo\" mean?",
        "questionFr": "Que veut dire « Zikomo » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Thank you",
          "How are you?",
          "And you?",
          "Hello"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Merci",
          "Comment allez-vous ?",
          "Et vous ?",
          "Bonjour"
        ],
        "explain": "\"Zikomo\" = thank you. \"Zikomo kwambiri\" = thank you very much.",
        "explainFr": "« Zikomo » = merci. « Zikomo kwambiri » = merci beaucoup."
      },
      {
        "id": "ny-l6-q3",
        "type": "type-answer",
        "question": "Greet Kondwani in the morning: ask how he woke up.",
        "questionFr": "Salue Kondwani le matin : demande-lui comment il s'est réveillé.",
        "correctAnswer": "Mwadzuka bwanji?",
        "explain": "\"Mwadzuka bwanji?\" = how did you wake up? (mu- = you, dzuka = wake up, bwanji = how)",
        "explainFr": "« Mwadzuka bwanji ? » = comment vous êtes-vous réveillé ?"
      },
      {
        "id": "ny-l6-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Chichewa?",
        "questionFr": "Comment dit-on « Bonjour » en chichewa ?",
        "correctAnswer": "Moni",
        "options": [
          "Moni",
          "Muli bwanji?",
          "Dzina lanu ndani?",
          "Ndili bwino"
        ],
        "explain": "\"Moni\" = hello, to anyone at any time of day.",
        "explainFr": "« Moni » = bonjour, à tout le monde, à toute heure."
      },
      {
        "id": "ny-l6-q5",
        "type": "multiple-choice",
        "question": "1 pm. Chikondi is back from the market. What does she say?",
        "questionFr": "13 h. Chikondi revient du marché. Que dit-elle ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Good night"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Bonjour (le matin)",
          "Bon après-midi",
          "Bonsoir",
          "Bonne nuit"
        ],
        "explain": "\"Mwaswera bwanji?\" = how have you spent the day? The afternoon greeting.",
        "explainFr": "« Mwaswera bwanji ? » = comment avez-vous passé la journée ? Le bonjour de l'après-midi.",
        "talk": {
          "who": "ada",
          "line": "Mwaswera bwanji?",
          "wave": true,
          "reply": "Ndaswera bwino!"
        }
      },
      {
        "id": "ny-l6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Chichewa?",
        "questionFr": "Comment dit-on « Droite » en chichewa ?",
        "correctAnswer": "Kumanja",
        "options": [
          "Kumanja",
          "Mpando",
          "Pitani molunjika",
          "Bokosi"
        ],
        "explain": "\"Kumanja\" = to the right (dzanja lamanja = the right hand).",
        "explainFr": "« Kumanja » = à droite."
      },
      {
        "id": "ny-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Kondwani at the borehole. What do you say?",
        "questionFr": "Tu bouscules Kondwani au forage. Que dis-tu ?",
        "correctAnswer": "Pepani",
        "options": [
          "Pepani",
          "Moni",
          "Inde",
          "Tiyeni"
        ],
        "explain": "\"Pepani\" = sorry.",
        "explainFr": "« Pepani » = pardon, désolé."
      },
      {
        "id": "ny-l6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment allez-vous ? » en chichewa ?",
        "correctAnswer": "Muli bwanji?",
        "options": [
          "Muli bwanji?",
          "Dzina",
          "Ndili bwino",
          "Kaya inu?"
        ],
        "explain": "\"Muli bwanji?\" = how are you? (polite, or to many). To a friend: \"Uli bwanji?\"",
        "explainFr": "« Muli bwanji ? » = comment allez-vous ? (poli, ou à plusieurs). À un ami : « Uli bwanji ? »"
      },
      {
        "id": "ny-l6-q9",
        "type": "multiple-choice",
        "question": "Chikondi is thirsty. What does she ask?",
        "questionFr": "Chikondi a soif. Que demande-t-elle ?",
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
        "explain": "\"Chonde, ndipatseni madzi\": ndipatseni = give me, madzi = water.",
        "explainFr": "« Chonde, ndipatseni madzi » : ndipatseni = donnez-moi, madzi = eau.",
        "talk": {
          "who": "ada",
          "line": "Chonde, ndipatseni madzi.",
          "reply": "Zikomo!"
        }
      },
      {
        "id": "ny-l6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Chichewa?",
        "questionFr": "Comment dit-on « Je vais bien » en chichewa ?",
        "correctAnswer": "Ndili bwino",
        "options": [
          "Kaya inu?",
          "Ndili bwino",
          "Dzina",
          "Muli bwanji?"
        ],
        "explain": "\"Ndili bwino\" = I am well: ndi- = I, bwino = well.",
        "explainFr": "« Ndili bwino » = je vais bien : ndi- = je, bwino = bien."
      },
      {
        "id": "ny-l6-q11",
        "type": "type-answer",
        "question": "Chikondi shares her groundnuts with you. Type thank you.",
        "questionFr": "Chikondi partage ses arachides avec toi. Écris merci.",
        "correctAnswer": "Zikomo",
        "explain": "\"Zikomo\" = thank you; \"Zikomo kwambiri\" = thank you very much.",
        "explainFr": "« Zikomo » = merci ; « Zikomo kwambiri » = merci beaucoup."
      },
      {
        "id": "ny-l6-q12",
        "type": "multiple-choice",
        "question": "What does \"Nyali\" mean?",
        "questionFr": "Que veut dire « Nyali » ?",
        "correctAnswer": "Lamp",
        "options": [
          "Door",
          "Lamp",
          "Open",
          "Close the door"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "Porte",
          "Lampe",
          "Ouvre",
          "Ferme la porte"
        ],
        "explain": "\"Nyali\" = Lamp.",
        "explainFr": "« Nyali » = Lampe."
      },
      {
        "id": "ny-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Agogo Banda, the elder, greets you. What does he say?",
        "questionFr": "18 h. Agogo Banda, l'ancien, te salue. Que dit-il ?",
        "correctAnswer": "Good evening, my child",
        "options": [
          "Good evening, my child",
          "Good night, my friend",
          "Thank you, my father",
          "Welcome to my house"
        ],
        "correctAnswerFr": "Bonsoir, mon enfant",
        "optionsFr": [
          "Bonsoir, mon enfant",
          "Bonne nuit, mon ami",
          "Merci, mon père",
          "Bienvenue chez moi"
        ],
        "explain": "\"Madzulo abwino, mwana wanga\" = good evening, my child. You answer \"Madzulo abwino, Agogo!\"",
        "explainFr": "« Madzulo abwino, mwana wanga » = bonsoir, mon enfant. Tu réponds « Madzulo abwino, Agogo ! »",
        "talk": {
          "who": "elder",
          "line": "Madzulo abwino, mwana wanga.",
          "wave": true,
          "reply": "Madzulo abwino, Agogo!"
        }
      },
      {
        "id": "ny-l6-q14",
        "type": "multiple-choice",
        "question": "What does \"Msika\" mean?",
        "questionFr": "Que veut dire « Msika » ?",
        "correctAnswer": "Market",
        "options": [
          "School",
          "Left",
          "Market",
          "Chair"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "École",
          "Gauche",
          "Marché",
          "Chaise"
        ],
        "explain": "\"Msika\" = Market.",
        "explainFr": "« Msika » = Marché."
      },
      {
        "id": "ny-l6-q15",
        "type": "multiple-choice",
        "question": "Kondwani is going to bed. What do you wish him?",
        "questionFr": "Kondwani va se coucher. Que lui souhaites-tu ?",
        "correctAnswer": "Gonani bwino",
        "options": [
          "Mwadzuka bwanji",
          "Mwaswera bwanji",
          "Madzulo abwino",
          "Gonani bwino"
        ],
        "explain": "Mwadzuka bwanji = morning, Mwaswera bwanji = afternoon, Madzulo abwino = evening, Gonani bwino = sleep well, good night.",
        "explainFr": "Mwadzuka bwanji = le matin, Mwaswera bwanji = l'après-midi, Madzulo abwino = le soir, Gonani bwino = dormez bien, bonne nuit."
      },
      {
        "id": "ny-l6-q16",
        "type": "multiple-choice",
        "question": "What does \"Zimitsa nyali\" mean?",
        "questionFr": "Que veut dire « Zimitsa nyali » ?",
        "correctAnswer": "Put out the lamp",
        "options": [
          "Lamp",
          "Open",
          "Please",
          "Put out the lamp"
        ],
        "correctAnswerFr": "Éteins la lampe",
        "optionsFr": [
          "Lampe",
          "Ouvre",
          "S'il te plaît",
          "Éteins la lampe"
        ],
        "explain": "\"Zimitsa\" = put out, switch off.",
        "explainFr": "« Zimitsa » = éteindre."
      },
      {
        "id": "ny-l6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Chichewa?",
        "questionFr": "Comment dit-on « Ferme la porte » en chichewa ?",
        "correctAnswer": "Tseka chitseko",
        "options": [
          "Zimitsa nyali",
          "Tseka chitseko",
          "Yatsa",
          "Tsegula"
        ],
        "explain": "\"Tseka\" = close; \"chitseko\" = door. Tsegula = open, tseka = close.",
        "explainFr": "« Tseka » = ferme ; « chitseko » = porte. Tsegula = ouvre, tseka = ferme."
      },
      {
        "id": "ny-l6-q18",
        "type": "multiple-choice",
        "question": "9 pm. Chikondi goes home to sleep. What does she say?",
        "questionFr": "21 h. Chikondi rentre dormir. Que dit-elle ?",
        "correctAnswer": "Good night",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Good night"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonjour (le matin)",
          "Bon après-midi",
          "Bonsoir",
          "Bonne nuit"
        ],
        "explain": "\"Gonani bwino\" = sleep well, good night. You answer \"Inunso!\" = you too.",
        "explainFr": "« Gonani bwino » = dormez bien, bonne nuit. Tu réponds « Inunso ! » = vous aussi.",
        "talk": {
          "who": "ada",
          "line": "Gonani bwino!",
          "wave": true,
          "reply": "Inunso!"
        }
      },
      {
        "id": "ny-l6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp\" in Chichewa?",
        "questionFr": "Comment dit-on « Lampe » en chichewa ?",
        "correctAnswer": "Nyali",
        "options": [
          "Nyali",
          "Nyumba",
          "Yatsa",
          "Chonde"
        ],
        "explain": "\"Nyali\" = Lamp.",
        "explainFr": "« Nyali » = Lampe."
      },
      {
        "id": "ny-l6-q20",
        "type": "multiple-choice",
        "question": "Chikondi says \"Tionana mawa.\" What does it mean?",
        "questionFr": "Chikondi dit « Tionana mawa. » Qu'est-ce que ça veut dire ?",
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
          "Bonjour",
          "Viens ici",
          "Assieds-toi"
        ],
        "explain": "\"Tionana\" = we will see each other, \"mawa\" = tomorrow.",
        "explainFr": "« Tionana » = nous nous verrons, « mawa » = demain.",
        "talk": {
          "who": "ada",
          "line": "Tionana mawa!",
          "wave": true,
          "reply": "Inde!"
        }
      }
    ]
  },
  {
    "id": "ny-lesson-7",
    "stageId": "chichewa-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Agogo's test",
    "titleFr": "L'épreuve d'Agogo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-l7-q1",
        "type": "type-answer",
        "question": "The elder tests you. Tell him YOUR name: \"Dzina langa ndi…\"",
        "questionFr": "L'ancien te met à l'épreuve. Dis-lui TON prénom : « Dzina langa ndi… »",
        "correctAnswer": "Dzina langa ndi …",
        "explain": "Dzina langa ndi… = My name is …",
        "explainFr": "Dzina langa ndi… = Je m'appelle …",
        "acceptPrefix": "Dzina langa ndi",
        "talk": {
          "who": "elder",
          "line": "Moni, mwana wanga! Dzina lanu ndani?",
          "wave": true,
          "reply": "Zabwino kwambiri, {name}!"
        }
      },
      {
        "id": "ny-l7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Chichewa?",
        "questionFr": "Comment dit-on « Bonjour » en chichewa ?",
        "correctAnswer": "Moni",
        "options": [
          "Moni",
          "Muli bwanji?",
          "Dzina lanu ndani?",
          "Ndili bwino"
        ],
        "explain": "\"Moni\" = hello, to anyone at any time of day.",
        "explainFr": "« Moni » = bonjour, à tout le monde, à toute heure."
      },
      {
        "id": "ny-l7-m2",
        "type": "multiple-choice",
        "question": "What does \"Tseka chitseko\" mean?",
        "questionFr": "Que veut dire « Tseka chitseko » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Put out the lamp",
          "Lamp",
          "Door",
          "Close the door"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "Éteins la lampe",
          "Lampe",
          "Porte",
          "Ferme la porte"
        ],
        "explain": "\"Tseka\" = close; \"chitseko\" = door. Tsegula = open, tseka = close.",
        "explainFr": "« Tseka » = ferme ; « chitseko » = porte. Tsegula = ouvre, tseka = ferme."
      },
      {
        "id": "ny-l7-m3",
        "type": "type-answer",
        "question": "Answer Chikondi: tell her you are fine.",
        "questionFr": "Réponds à Chikondi : dis-lui que tu vas bien.",
        "correctAnswer": "Ndili bwino",
        "explain": "\"Ndili bwino\" = I am fine. You can add \"kaya inu?\" = and you?",
        "explainFr": "« Ndili bwino » = je vais bien. Tu peux ajouter « kaya inu ? » = et vous ?"
      },
      {
        "id": "ny-l7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Chichewa?",
        "questionFr": "Comment dit-on « Gauche » en chichewa ?",
        "correctAnswer": "Kumanzere",
        "options": [
          "Pitani molunjika",
          "Kumanzere",
          "Kumanja",
          "Mpando"
        ],
        "explain": "\"Kumanzere\" = to the left.",
        "explainFr": "« Kumanzere » = à gauche."
      },
      {
        "id": "ny-l7-m5",
        "type": "multiple-choice",
        "question": "What does \"Msika\" mean?",
        "questionFr": "Que veut dire « Msika » ?",
        "correctAnswer": "Market",
        "options": [
          "School",
          "Left",
          "Market",
          "Chair"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "École",
          "Gauche",
          "Marché",
          "Chaise"
        ],
        "explain": "\"Msika\" = Market.",
        "explainFr": "« Msika » = Marché."
      },
      {
        "id": "ny-l7-m6",
        "type": "multiple-choice",
        "question": "What does \"Moni\" mean?",
        "questionFr": "Que veut dire « Moni » ?",
        "correctAnswer": "Hello",
        "options": [
          "How are you?",
          "Name",
          "Hello",
          "And you?"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Comment allez-vous ?",
          "Nom",
          "Bonjour",
          "Et vous ?"
        ],
        "explain": "\"Moni\" = hello, to anyone at any time of day.",
        "explainFr": "« Moni » = bonjour, à tout le monde, à toute heure."
      },
      {
        "id": "ny-l7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Chichewa?",
        "questionFr": "Comment dit-on « Eau » en chichewa ?",
        "correctAnswer": "Madzi",
        "options": [
          "Pang'ono pang'ono",
          "Sindikumva",
          "Ndikumva",
          "Madzi"
        ],
        "explain": "\"dz\" is one sound: MA-dzi.",
        "explainFr": "« dz » est un seul son : MA-dzi."
      },
      {
        "id": "ny-l7-m8",
        "type": "multiple-choice",
        "question": "What does \"Pitani molunjika\" mean?",
        "questionFr": "Que veut dire « Pitani molunjika » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Go straight",
          "School",
          "Box, chest",
          "Right"
        ],
        "correctAnswerFr": "Allez tout droit",
        "optionsFr": [
          "Allez tout droit",
          "École",
          "Coffre",
          "Droite"
        ],
        "explain": "\"Pitani\" = go (polite), \"molunjika\" = straight on.",
        "explainFr": "« Pitani » = allez, « molunjika » = tout droit."
      },
      {
        "id": "ny-l7-m9",
        "type": "multiple-choice",
        "question": "Which word means \"stand up\"?",
        "questionFr": "Quel mot veut dire « lève-toi » ?",
        "correctAnswer": "Imirira",
        "options": [
          "Imirira",
          "Tsegula",
          "Tseka",
          "Yatsa"
        ]
      },
      {
        "id": "ny-l7-m10",
        "type": "multiple-choice",
        "question": "What does \"Nyali\" mean?",
        "questionFr": "Que veut dire « Nyali » ?",
        "correctAnswer": "Lamp",
        "options": [
          "Door",
          "Lamp",
          "Open",
          "Close the door"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "Porte",
          "Lampe",
          "Ouvre",
          "Ferme la porte"
        ],
        "explain": "\"Nyali\" = Lamp.",
        "explainFr": "« Nyali » = Lampe."
      },
      {
        "id": "ny-l7-m11",
        "type": "multiple-choice",
        "question": "What does \"Dzina\" mean?",
        "questionFr": "Que veut dire « Dzina » ?",
        "correctAnswer": "Name",
        "options": [
          "Name",
          "Hello",
          "And you?",
          "What is your name?"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Nom",
          "Bonjour",
          "Et vous ?",
          "Comment vous appelez-vous ?"
        ],
        "explain": "\"Dzina\" = Name.",
        "explainFr": "« Dzina » = Nom."
      },
      {
        "id": "ny-l7-m12",
        "type": "multiple-choice",
        "question": "What does \"Muli bwanji?\" mean?",
        "questionFr": "Que veut dire « Muli bwanji? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "What is your name?",
          "I am fine",
          "Hello",
          "How are you?"
        ],
        "correctAnswerFr": "Comment allez-vous ?",
        "optionsFr": [
          "Comment vous appelez-vous ?",
          "Je vais bien",
          "Bonjour",
          "Comment allez-vous ?"
        ],
        "explain": "\"Muli bwanji?\" = how are you? (polite, or to many). To a friend: \"Uli bwanji?\"",
        "explainFr": "« Muli bwanji ? » = comment allez-vous ? (poli, ou à plusieurs). À un ami : « Uli bwanji ? »"
      },
      {
        "id": "ny-l7-m13",
        "type": "multiple-choice",
        "question": "What does \"Pang'ono pang'ono\" mean?",
        "questionFr": "Que veut dire « Pang'ono pang'ono » ?",
        "correctAnswer": "Slowly, little by little",
        "options": [
          "Slowly, little by little",
          "I understand",
          "Stand up",
          "Say it again"
        ],
        "correctAnswerFr": "Doucement, petit à petit",
        "optionsFr": [
          "Doucement, petit à petit",
          "Je comprends",
          "Lève-toi",
          "Répétez"
        ],
        "explain": "\"Pang'ono pang'ono\" = Slowly, little by little.",
        "explainFr": "« Pang'ono pang'ono » = Doucement, petit à petit."
      },
      {
        "id": "ny-l7-m14",
        "type": "multiple-choice",
        "question": "What does \"Bokosi\" mean?",
        "questionFr": "Que veut dire « Bokosi » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "School",
          "Box, chest",
          "Left",
          "Chair"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "École",
          "Coffre",
          "Gauche",
          "Chaise"
        ],
        "explain": "\"Bokosi\" = Box, chest.",
        "explainFr": "« Bokosi » = Coffre."
      },
      {
        "id": "ny-l7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Chichewa?",
        "questionFr": "Comment dit-on « Ouvre » en chichewa ?",
        "correctAnswer": "Tsegula",
        "options": [
          "Nyumba",
          "Tsegula",
          "Nyali",
          "Tseka chitseko"
        ],
        "explain": "\"ts\" is one sound: tse-GU-la.",
        "explainFr": "« ts » est un seul son : tsé-GOU-la."
      },
      {
        "id": "ny-l7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp\" in Chichewa?",
        "questionFr": "Comment dit-on « Lampe » en chichewa ?",
        "correctAnswer": "Nyali",
        "options": [
          "Nyali",
          "Nyumba",
          "Yatsa",
          "Chonde"
        ],
        "explain": "\"Nyali\" = Lamp.",
        "explainFr": "« Nyali » = Lampe."
      },
      {
        "id": "ny-l7-m17",
        "type": "multiple-choice",
        "question": "What does \"Kumanja\" mean?",
        "questionFr": "Que veut dire « Kumanja » ?",
        "correctAnswer": "Right",
        "options": [
          "Left",
          "Go straight",
          "Chair",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Gauche",
          "Allez tout droit",
          "Chaise",
          "Droite"
        ],
        "explain": "\"Kumanja\" = to the right (dzanja lamanja = the right hand).",
        "explainFr": "« Kumanja » = à droite."
      },
      {
        "id": "ny-l7-m18",
        "type": "multiple-choice",
        "question": "How do you make a Chichewa verb negative?",
        "questionFr": "Comment rend-on un verbe chichewa négatif ?",
        "correctAnswer": "Put si- at the start",
        "options": [
          "Put si- at the start",
          "Put si- at the end",
          "Say it louder",
          "Change nothing"
        ],
        "correctAnswerFr": "Mettre si- au début",
        "optionsFr": [
          "Mettre si- au début",
          "Mettre si- à la fin",
          "Le dire plus fort",
          "Ne rien changer"
        ],
        "explain": "\"Ndikumva\" = I understand, \"Sindikumva\" = I do not understand.",
        "explainFr": "« Ndikumva » = je comprends, « Sindikumva » = je ne comprends pas."
      },
      {
        "id": "ny-l7-q20",
        "type": "multiple-choice",
        "question": "The elder is happy with you. What does \"Mwachita bwino\" mean?",
        "questionFr": "L'ancien est content. Que veut dire « Mwachita bwino » ?",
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
        "explain": "\"Mwachita bwino\" = you have done well (mu- = you, chita = do). Now you are a child of the village: Mwana wa mudzi!",
        "explainFr": "« Mwachita bwino » = vous avez bien fait. Te voilà enfant du village : Mwana wa mudzi !",
        "talk": {
          "who": "elder",
          "line": "Mwachita bwino, mwana wanga!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ny-s1b-1",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Mmawa: the morning",
    "titleFr": "Mmawa : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn by the lake. Kondwani comes out of his house. What does he ask?",
        "questionFr": "L'aube au bord du lac. Kondwani sort de sa maison. Que demande-t-il ?",
        "correctAnswer": "How did you wake up?",
        "options": [
          "How did you wake up?",
          "Are you hungry?",
          "Where are you going?",
          "Who are you?"
        ],
        "correctAnswerFr": "Comment t'es-tu réveillé ?",
        "optionsFr": [
          "Comment t'es-tu réveillé ?",
          "Tu as faim ?",
          "Où vas-tu ?",
          "Qui es-tu ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Mwadzuka bwanji?",
          "wave": true,
          "reply": "Ndadzuka bwino!"
        }
      },
      {
        "id": "ny-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Mmawa\" mean?",
        "questionFr": "Que veut dire « Mmawa » ?",
        "correctAnswer": "Morning",
        "options": [
          "Very good",
          "Morning",
          "How did you wake up? (good morning)",
          "Yes"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Très bien",
          "Le matin",
          "Comment vous êtes-vous réveillé ? (bonjour)",
          "Oui"
        ],
        "explain": "\"Mmawa\" = Morning.",
        "explainFr": "« Mmawa » = Le matin."
      },
      {
        "id": "ny-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Mwadzuka bwanji?\" mean?",
        "questionFr": "Que veut dire « Mwadzuka bwanji? » ?",
        "correctAnswer": "How did you wake up? (good morning)",
        "options": [
          "Yes",
          "Very good",
          "Morning",
          "How did you wake up? (good morning)"
        ],
        "correctAnswerFr": "Comment vous êtes-vous réveillé ? (bonjour)",
        "optionsFr": [
          "Oui",
          "Très bien",
          "Le matin",
          "Comment vous êtes-vous réveillé ? (bonjour)"
        ],
        "explain": "\"Mwa-dzuka\" = you woke up, \"bwanji\" = how: the morning greeting.",
        "explainFr": "« Mwa-dzuka » = vous vous êtes réveillé, « bwanji » = comment : le bonjour du matin."
      },
      {
        "id": "ny-s1b1-q4",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Dzuwa latuluka\" = the sun is out. Zimitsa nyali = put out the lamp.",
        "explainFr": "« Dzuwa latuluka » = le soleil est levé. Zimitsa nyali = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Dzuwa latuluka. Zimitsa nyali."
        }
      },
      {
        "id": "ny-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ndadzuka bwino\" mean?",
        "questionFr": "Que veut dire « Ndadzuka bwino » ?",
        "correctAnswer": "I woke up well",
        "options": [
          "Morning",
          "Yes",
          "No",
          "I woke up well"
        ],
        "correctAnswerFr": "Je me suis bien réveillé",
        "optionsFr": [
          "Le matin",
          "Oui",
          "Non",
          "Je me suis bien réveillé"
        ],
        "explain": "\"Ndadzuka bwino\" = I woke up well.",
        "explainFr": "« Ndadzuka bwino » = Je me suis bien réveillé."
      },
      {
        "id": "ny-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Zabwino kwambiri\" mean?",
        "questionFr": "Que veut dire « Zabwino kwambiri » ?",
        "correctAnswer": "Very good",
        "options": [
          "Very good",
          "No",
          "How did you wake up? (good morning)",
          "Morning"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Très bien",
          "Non",
          "Comment vous êtes-vous réveillé ? (bonjour)",
          "Le matin"
        ],
        "explain": "\"Kwambiri\" = very, a lot.",
        "explainFr": "« Kwambiri » = très, beaucoup."
      },
      {
        "id": "ny-s1b1-q7",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Chonde, tsegula chitseko."
        }
      },
      {
        "id": "ny-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Ayi\" mean?",
        "questionFr": "Que veut dire « Ayi » ?",
        "correctAnswer": "No",
        "options": [
          "Yes",
          "No",
          "How did you wake up? (good morning)",
          "I woke up well"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Oui",
          "Non",
          "Comment vous êtes-vous réveillé ? (bonjour)",
          "Je me suis bien réveillé"
        ],
        "explain": "\"Ayi\" = No.",
        "explainFr": "« Ayi » = Non."
      },
      {
        "id": "ny-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Inde\" mean?",
        "questionFr": "Que veut dire « Inde » ?",
        "correctAnswer": "Yes",
        "options": [
          "Morning",
          "Yes",
          "No",
          "I woke up well"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Le matin",
          "Oui",
          "Non",
          "Je me suis bien réveillé"
        ],
        "explain": "\"Inde\" = Yes.",
        "explainFr": "« Inde » = Oui."
      },
      {
        "id": "ny-s1b1-q10",
        "type": "multiple-choice",
        "question": "You did NOT wake up well. What can you answer?",
        "questionFr": "Tu ne t'es PAS bien réveillé. Que peux-tu répondre ?",
        "correctAnswer": "Ayi, sindinadzuke bwino",
        "options": [
          "Ayi, sindinadzuke bwino",
          "Inde, ndadzuka bwino",
          "Zikomo",
          "Gonani bwino"
        ],
        "explain": "\"Ayi\" = no, and \"si-\" makes it NOT: sindinadzuke bwino = I did not wake up well.",
        "explainFr": "« Ayi » = non, et « si- » rend la phrase négative : sindinadzuke bwino = je ne me suis pas bien réveillé."
      },
      {
        "id": "ny-s1b1-q11",
        "type": "type-answer",
        "question": "Type \"Morning\" in Chichewa",
        "questionFr": "Écris « Le matin » en chichewa",
        "correctAnswer": "Mmawa",
        "explain": "\"Mmawa\" = Morning.",
        "explainFr": "« Mmawa » = Le matin."
      },
      {
        "id": "ny-s1b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"How did you wake up? (good morning)\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment vous êtes-vous réveillé ? (bonjour) » en chichewa ?",
        "correctAnswer": "Mwadzuka bwanji?",
        "options": [
          "Mwadzuka bwanji?",
          "Ndadzuka bwino",
          "Ayi",
          "Zabwino kwambiri"
        ],
        "explain": "\"Mwa-dzuka\" = you woke up, \"bwanji\" = how: the morning greeting.",
        "explainFr": "« Mwa-dzuka » = vous vous êtes réveillé, « bwanji » = comment : le bonjour du matin."
      },
      {
        "id": "ny-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Mwadzuka bwanji, mwana wanga. Khalani pansi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Mwadzuka bwanji, mwana wanga. Khalani pansi. »",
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
        "explain": "The elder greets you and says \"Khalani pansi\" = sit down (polite).",
        "explainFr": "L'ancien te salue et dit « Khalani pansi » = asseyez-vous.",
        "act": {
          "scene": "obi",
          "line": "Mwadzuka bwanji, mwana wanga. Khalani pansi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Chichewa?",
        "questionFr": "Comment dit-on « Très bien » en chichewa ?",
        "correctAnswer": "Zabwino kwambiri",
        "options": [
          "Mmawa",
          "Ndadzuka bwino",
          "Ayi",
          "Zabwino kwambiri"
        ],
        "explain": "\"Kwambiri\" = very, a lot.",
        "explainFr": "« Kwambiri » = très, beaucoup."
      },
      {
        "id": "ny-s1b1-q15",
        "type": "type-answer",
        "question": "Type \"How did you wake up? (good morning)\" in Chichewa",
        "questionFr": "Écris « Comment vous êtes-vous réveillé ? (bonjour) » en chichewa",
        "correctAnswer": "Mwadzuka bwanji",
        "explain": "\"Mwa-dzuka\" = you woke up, \"bwanji\" = how: the morning greeting.",
        "explainFr": "« Mwa-dzuka » = vous vous êtes réveillé, « bwanji » = comment : le bonjour du matin."
      },
      {
        "id": "ny-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the elder: very good.",
        "questionFr": "Réponds à l'ancien : très bien.",
        "correctAnswer": "Zabwino kwambiri",
        "talk": {
          "who": "elder",
          "line": "Muli bwanji lero?",
          "reply": "Zabwino!"
        }
      },
      {
        "id": "ny-s1b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Chichewa?",
        "questionFr": "Comment dit-on « Oui » en chichewa ?",
        "correctAnswer": "Inde",
        "options": [
          "Inde",
          "Ayi",
          "Mwadzuka bwanji?",
          "Zabwino kwambiri"
        ],
        "explain": "\"Inde\" = Yes.",
        "explainFr": "« Inde » = Oui."
      },
      {
        "id": "ny-s1b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I woke up well\" in Chichewa?",
        "questionFr": "Comment dit-on « Je me suis bien réveillé » en chichewa ?",
        "correctAnswer": "Ndadzuka bwino",
        "options": [
          "Ndadzuka bwino",
          "Zabwino kwambiri",
          "Mwadzuka bwanji?",
          "Mmawa"
        ],
        "explain": "\"Ndadzuka bwino\" = I woke up well.",
        "explainFr": "« Ndadzuka bwino » = Je me suis bien réveillé."
      },
      {
        "id": "ny-s1b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Chichewa?",
        "questionFr": "Comment dit-on « Le matin » en chichewa ?",
        "correctAnswer": "Mmawa",
        "options": [
          "Mwadzuka bwanji?",
          "Zabwino kwambiri",
          "Mmawa",
          "Ayi"
        ],
        "explain": "\"Mmawa\" = Morning.",
        "explainFr": "« Mmawa » = Le matin."
      },
      {
        "id": "ny-s1b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Chichewa?",
        "questionFr": "Comment dit-on « Non » en chichewa ?",
        "correctAnswer": "Ayi",
        "options": [
          "Ndadzuka bwino",
          "Ayi",
          "Mwadzuka bwanji?",
          "Mmawa"
        ],
        "explain": "\"Ayi\" = No.",
        "explainFr": "« Ayi » = Non."
      }
    ]
  },
  {
    "id": "ny-s1b-2",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Masana: the afternoon",
    "titleFr": "Masana : l'après-midi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1b2-q1",
        "type": "multiple-choice",
        "question": "Midday heat. Chikondi comes in from the sun. What does she say?",
        "questionFr": "La chaleur de midi. Chikondi rentre du soleil. Que dit-elle ?",
        "correctAnswer": "How was your day? It is hot!",
        "options": [
          "How was your day? It is hot!",
          "Good morning! It is cold!",
          "Good night! It is late!",
          "Goodbye! It is raining!"
        ],
        "correctAnswerFr": "Comment va la journée ? Il fait chaud !",
        "optionsFr": [
          "Comment va la journée ? Il fait chaud !",
          "Bonjour ! Il fait froid !",
          "Bonne nuit ! Il est tard !",
          "Au revoir ! Il pleut !"
        ],
        "talk": {
          "who": "ada",
          "line": "Mwaswera bwanji? Kukutentha!",
          "wave": true,
          "reply": "Ndaswera bwino!"
        }
      },
      {
        "id": "ny-s1b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Masana\" mean?",
        "questionFr": "Que veut dire « Masana » ?",
        "correctAnswer": "Afternoon, midday",
        "options": [
          "Bring water",
          "How was your day?",
          "It is hot",
          "Afternoon, midday"
        ],
        "correctAnswerFr": "L'après-midi, midi",
        "optionsFr": [
          "Apportez de l'eau",
          "Comment s'est passée votre journée ?",
          "Il fait chaud",
          "L'après-midi, midi"
        ],
        "explain": "\"Masana\" = Afternoon, midday.",
        "explainFr": "« Masana » = L'après-midi, midi."
      },
      {
        "id": "ny-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Mwaswera bwanji?\" mean?",
        "questionFr": "Que veut dire « Mwaswera bwanji? » ?",
        "correctAnswer": "How was your day?",
        "options": [
          "How was your day?",
          "It is hot",
          "Bring water",
          "Rest"
        ],
        "correctAnswerFr": "Comment s'est passée votre journée ?",
        "optionsFr": [
          "Comment s'est passée votre journée ?",
          "Il fait chaud",
          "Apportez de l'eau",
          "Reposez-vous"
        ],
        "explain": "\"Mwaswera bwanji?\" = how have you spent the day? An afternoon and evening greeting.",
        "explainFr": "« Mwaswera bwanji ? » = comment avez-vous passé la journée ? Une salutation de l'après-midi et du soir."
      },
      {
        "id": "ny-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Kukutentha\" mean?",
        "questionFr": "Que veut dire « Kukutentha » ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is hot",
          "How was your day?",
          "Bring water",
          "Come here"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Il fait chaud",
          "Comment s'est passée votre journée ?",
          "Apportez de l'eau",
          "Venez ici"
        ],
        "explain": "\"Kukutentha\" = It is hot.",
        "explainFr": "« Kukutentha » = Il fait chaud."
      },
      {
        "id": "ny-s1b2-q5",
        "type": "multiple-choice",
        "question": "Agogo is in the shade. Kondwani says \"Agogo, pumulani.\" What does it mean?",
        "questionFr": "Agogo est à l'ombre. Kondwani dit « Agogo, pumulani. » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Rest, grandparent",
        "options": [
          "Rest, grandparent",
          "Get up, grandparent",
          "Eat, grandparent",
          "Go home, grandparent"
        ],
        "correctAnswerFr": "Reposez-vous, grand-parent",
        "optionsFr": [
          "Reposez-vous, grand-parent",
          "Levez-vous, grand-parent",
          "Mangez, grand-parent",
          "Rentrez, grand-parent"
        ],
        "explain": "\"Pumulani\" = rest (polite); \"Agogo\" = grandparent, the respectful word for any old person.",
        "explainFr": "« Pumulani » = reposez-vous ; « Agogo » = grand-parent."
      },
      {
        "id": "ny-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Bwerani kuno\" mean?",
        "questionFr": "Que veut dire « Bwerani kuno » ?",
        "correctAnswer": "Come here",
        "options": [
          "It is hot",
          "How was your day?",
          "Bring water",
          "Come here"
        ],
        "correctAnswerFr": "Venez ici",
        "optionsFr": [
          "Il fait chaud",
          "Comment s'est passée votre journée ?",
          "Apportez de l'eau",
          "Venez ici"
        ],
        "explain": "\"Bwerani\" = come (polite), \"kuno\" = here.",
        "explainFr": "« Bwerani » = venez, « kuno » = ici."
      },
      {
        "id": "ny-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Bweretsani madzi\" mean?",
        "questionFr": "Que veut dire « Bweretsani madzi » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Come here",
          "Bring water",
          "Rest",
          "How was your day?"
        ],
        "correctAnswerFr": "Apportez de l'eau",
        "optionsFr": [
          "Venez ici",
          "Apportez de l'eau",
          "Reposez-vous",
          "Comment s'est passée votre journée ?"
        ],
        "explain": "\"Bweretsani\" = bring (polite).",
        "explainFr": "« Bweretsani » = apportez."
      },
      {
        "id": "ny-s1b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Pumulani\" mean?",
        "questionFr": "Que veut dire « Pumulani » ?",
        "correctAnswer": "Rest",
        "options": [
          "Rest",
          "How was your day?",
          "Come here",
          "It is hot"
        ],
        "correctAnswerFr": "Reposez-vous",
        "optionsFr": [
          "Reposez-vous",
          "Comment s'est passée votre journée ?",
          "Venez ici",
          "Il fait chaud"
        ],
        "explain": "\"Pumulani\" = rest (polite, to an elder).",
        "explainFr": "« Pumulani » = reposez-vous (poli)."
      },
      {
        "id": "ny-s1b2-q9",
        "type": "type-answer",
        "question": "Type \"Afternoon, midday\" in Chichewa",
        "questionFr": "Écris « L'après-midi, midi » en chichewa",
        "correctAnswer": "Masana",
        "explain": "\"Masana\" = Afternoon, midday.",
        "explainFr": "« Masana » = L'après-midi, midi."
      },
      {
        "id": "ny-s1b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Chichewa?",
        "questionFr": "Comment dit-on « Reposez-vous » en chichewa ?",
        "correctAnswer": "Pumulani",
        "options": [
          "Mwaswera bwanji?",
          "Bwerani kuno",
          "Bweretsani madzi",
          "Pumulani"
        ],
        "explain": "\"Pumulani\" = rest (polite, to an elder).",
        "explainFr": "« Pumulani » = reposez-vous (poli)."
      },
      {
        "id": "ny-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Bwerani kuno!\"",
        "questionFr": "Fais ce que dit Chikondi : « Bwerani kuno! »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Ramasse le panier"
        ],
        "explain": "\"Bwerani kuno\" = come here.",
        "explainFr": "« Bwerani kuno » = venez ici.",
        "act": {
          "scene": "obi",
          "line": "Bwerani kuno!",
          "npc": "woman"
        }
      },
      {
        "id": "ny-s1b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Chichewa?",
        "questionFr": "Comment dit-on « Venez ici » en chichewa ?",
        "correctAnswer": "Bwerani kuno",
        "options": [
          "Bwerani kuno",
          "Mwaswera bwanji?",
          "Pumulani",
          "Bweretsani madzi"
        ],
        "explain": "\"Bwerani\" = come (polite), \"kuno\" = here.",
        "explainFr": "« Bwerani » = venez, « kuno » = ici."
      },
      {
        "id": "ny-s1b2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"How was your day?\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment s'est passée votre journée ? » en chichewa ?",
        "correctAnswer": "Mwaswera bwanji?",
        "options": [
          "Bwerani kuno",
          "Mwaswera bwanji?",
          "Pumulani",
          "Kukutentha"
        ],
        "explain": "\"Mwaswera bwanji?\" = how have you spent the day? An afternoon and evening greeting.",
        "explainFr": "« Mwaswera bwanji ? » = comment avez-vous passé la journée ? Une salutation de l'après-midi et du soir."
      },
      {
        "id": "ny-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Chonde, bweretsani madzi.\"",
        "questionFr": "Fais ce que dit Chikondi : « Chonde, bweretsani madzi. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"Bweretsani madzi\" = bring water.",
        "explainFr": "« Bweretsani madzi » = apportez de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Chonde, bweretsani madzi.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-s1b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Chichewa?",
        "questionFr": "Comment dit-on « Apportez de l'eau » en chichewa ?",
        "correctAnswer": "Bweretsani madzi",
        "options": [
          "Pumulani",
          "Bweretsani madzi",
          "Bwerani kuno",
          "Masana"
        ],
        "explain": "\"Bweretsani\" = bring (polite).",
        "explainFr": "« Bweretsani » = apportez."
      },
      {
        "id": "ny-s1b2-q16",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Chichewa",
        "questionFr": "Écris « Il fait chaud » en chichewa",
        "correctAnswer": "Kukutentha",
        "explain": "\"Kukutentha\" = It is hot.",
        "explainFr": "« Kukutentha » = Il fait chaud."
      },
      {
        "id": "ny-s1b2-q17",
        "type": "multiple-choice",
        "question": "2 pm. You meet Kondwani on the path. Which greeting fits?",
        "questionFr": "14 h. Tu croises Kondwani sur le chemin. Quelle salutation convient ?",
        "correctAnswer": "Mwaswera bwanji",
        "options": [
          "Mwaswera bwanji",
          "Mwadzuka bwanji",
          "Gonani bwino",
          "Tionana mawa"
        ]
      },
      {
        "id": "ny-s1b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Afternoon, midday\" in Chichewa?",
        "questionFr": "Comment dit-on « L'après-midi, midi » en chichewa ?",
        "correctAnswer": "Masana",
        "options": [
          "Masana",
          "Kukutentha",
          "Pumulani",
          "Mwaswera bwanji?"
        ],
        "explain": "\"Masana\" = Afternoon, midday.",
        "explainFr": "« Masana » = L'après-midi, midi."
      },
      {
        "id": "ny-s1b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Chichewa?",
        "questionFr": "Comment dit-on « Il fait chaud » en chichewa ?",
        "correctAnswer": "Kukutentha",
        "options": [
          "Kukutentha",
          "Masana",
          "Bwerani kuno",
          "Bweretsani madzi"
        ],
        "explain": "\"Kukutentha\" = It is hot.",
        "explainFr": "« Kukutentha » = Il fait chaud."
      },
      {
        "id": "ny-s1b2-q20",
        "type": "type-answer",
        "question": "Type \"How was your day?\" in Chichewa",
        "questionFr": "Écris « Comment s'est passée votre journée ? » en chichewa",
        "correctAnswer": "Mwaswera bwanji",
        "explain": "\"Mwaswera bwanji?\" = how have you spent the day? An afternoon and evening greeting.",
        "explainFr": "« Mwaswera bwanji ? » = comment avez-vous passé la journée ? Une salutation de l'après-midi et du soir."
      }
    ]
  },
  {
    "id": "ny-s1b-3",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Madzulo, usiku: evening and night",
    "titleFr": "Madzulo, usiku : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Madzulo\" mean?",
        "questionFr": "Que veut dire « Madzulo » ?",
        "correctAnswer": "Evening",
        "options": [
          "I am tired",
          "It is dark",
          "Evening",
          "Night"
        ],
        "correctAnswerFr": "Le soir",
        "optionsFr": [
          "Je suis fatigué",
          "Il fait sombre",
          "Le soir",
          "La nuit"
        ],
        "explain": "\"Madzulo\" = Evening.",
        "explainFr": "« Madzulo » = Le soir."
      },
      {
        "id": "ny-s1b3-q2",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Kwada\" = it is dark. Yatsa nyali = light the lamp.",
        "explainFr": "« Kwada » = il fait sombre. Yatsa nyali = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Kwada. Yatsa nyali."
        }
      },
      {
        "id": "ny-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Usiku\" mean?",
        "questionFr": "Que veut dire « Usiku » ?",
        "correctAnswer": "Night",
        "options": [
          "You too",
          "Good night",
          "Evening",
          "Night"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "Vous aussi",
          "Bonne nuit",
          "Le soir",
          "La nuit"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "ny-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Gonani bwino\" mean?",
        "questionFr": "Que veut dire « Gonani bwino » ?",
        "correctAnswer": "Good night",
        "options": [
          "It is dark",
          "Night",
          "Good night",
          "You too"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Il fait sombre",
          "La nuit",
          "Bonne nuit",
          "Vous aussi"
        ],
        "explain": "\"Gonani bwino\" = sleep well: good night.",
        "explainFr": "« Gonani bwino » = dormez bien : bonne nuit."
      },
      {
        "id": "ny-s1b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Kwada\" mean?",
        "questionFr": "Que veut dire « Kwada » ?",
        "correctAnswer": "It is dark",
        "options": [
          "Evening",
          "Good night",
          "I am tired",
          "It is dark"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Le soir",
          "Bonne nuit",
          "Je suis fatigué",
          "Il fait sombre"
        ],
        "explain": "\"Kwada\" = it has got dark.",
        "explainFr": "« Kwada » = il fait déjà sombre."
      },
      {
        "id": "ny-s1b3-q6",
        "type": "multiple-choice",
        "question": "Kondwani yawns: \"Ndatopa.\" How is he?",
        "questionFr": "Kondwani bâille : « Ndatopa. » Comment va-t-il ?",
        "correctAnswer": "He is tired",
        "options": [
          "He is tired",
          "He is hungry",
          "He is happy",
          "He is lost"
        ],
        "correctAnswerFr": "Il est fatigué",
        "optionsFr": [
          "Il est fatigué",
          "Il a faim",
          "Il est content",
          "Il est perdu"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ndatopa."
        }
      },
      {
        "id": "ny-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndatopa\" mean?",
        "questionFr": "Que veut dire « Ndatopa » ?",
        "correctAnswer": "I am tired",
        "options": [
          "I am tired",
          "Evening",
          "Good night",
          "Night"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Je suis fatigué",
          "Le soir",
          "Bonne nuit",
          "La nuit"
        ],
        "explain": "\"Ndatopa\" = I am tired.",
        "explainFr": "« Ndatopa » = Je suis fatigué."
      },
      {
        "id": "ny-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Inunso\" mean?",
        "questionFr": "Que veut dire « Inunso » ?",
        "correctAnswer": "You too",
        "options": [
          "Night",
          "You too",
          "Good night",
          "I am tired"
        ],
        "correctAnswerFr": "Vous aussi",
        "optionsFr": [
          "La nuit",
          "Vous aussi",
          "Bonne nuit",
          "Je suis fatigué"
        ],
        "explain": "\"Inunso\" = you too (polite); \"iwenso\" to a friend.",
        "explainFr": "« Inunso » = vous aussi ; « iwenso » à un ami."
      },
      {
        "id": "ny-s1b3-q9",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Gonani bwino\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Gonani bwino » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Tseka chitseko. Gonani bwino!"
        }
      },
      {
        "id": "ny-s1b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Chichewa?",
        "questionFr": "Comment dit-on « Le soir » en chichewa ?",
        "correctAnswer": "Madzulo",
        "options": [
          "Inunso",
          "Madzulo",
          "Gonani bwino",
          "Kwada"
        ],
        "explain": "\"Madzulo\" = Evening.",
        "explainFr": "« Madzulo » = Le soir."
      },
      {
        "id": "ny-s1b3-q11",
        "type": "type-answer",
        "question": "Type \"Night\" in Chichewa",
        "questionFr": "Écris « La nuit » en chichewa",
        "correctAnswer": "Usiku",
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "ny-s1b3-q12",
        "type": "multiple-choice",
        "question": "Chikondi says \"Gonani bwino!\" What do you answer?",
        "questionFr": "Chikondi dit « Gonani bwino ! » Que réponds-tu ?",
        "correctAnswer": "Inunso",
        "options": [
          "Inunso",
          "Mwadzuka bwanji",
          "Mwaswera bwanji",
          "Pepani"
        ],
        "talk": {
          "who": "ada",
          "line": "Gonani bwino!",
          "wave": true,
          "reply": "Inunso!"
        }
      },
      {
        "id": "ny-s1b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Chichewa?",
        "questionFr": "Comment dit-on « Bonne nuit » en chichewa ?",
        "correctAnswer": "Gonani bwino",
        "options": [
          "Usiku",
          "Madzulo",
          "Gonani bwino",
          "Inunso"
        ],
        "explain": "\"Gonani bwino\" = sleep well: good night.",
        "explainFr": "« Gonani bwino » = dormez bien : bonne nuit."
      },
      {
        "id": "ny-s1b3-q14",
        "type": "type-answer",
        "question": "Type \"Good night\" in Chichewa",
        "questionFr": "Écris « Bonne nuit » en chichewa",
        "correctAnswer": "Gonani bwino",
        "explain": "\"Gonani bwino\" = sleep well: good night.",
        "explainFr": "« Gonani bwino » = dormez bien : bonne nuit."
      },
      {
        "id": "ny-s1b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"You too\" in Chichewa?",
        "questionFr": "Comment dit-on « Vous aussi » en chichewa ?",
        "correctAnswer": "Inunso",
        "options": [
          "Usiku",
          "Kwada",
          "Inunso",
          "Ndatopa"
        ],
        "explain": "\"Inunso\" = you too (polite); \"iwenso\" to a friend.",
        "explainFr": "« Inunso » = vous aussi ; « iwenso » à un ami."
      },
      {
        "id": "ny-s1b3-q16",
        "type": "multiple-choice",
        "question": "6 pm. You meet Chikondi at the borehole. What do you say?",
        "questionFr": "18 h. Tu croises Chikondi au forage. Que dis-tu ?",
        "correctAnswer": "Madzulo abwino",
        "options": [
          "Mwadzuka bwanji",
          "Mwaswera bwanji",
          "Madzulo abwino",
          "Gonani bwino"
        ],
        "explain": "Evening: Madzulo abwino. Going to bed: Gonani bwino.",
        "explainFr": "Le soir : Madzulo abwino. Au coucher : Gonani bwino."
      },
      {
        "id": "ny-s1b3-q17",
        "type": "type-answer",
        "question": "Type \"Evening\" in Chichewa",
        "questionFr": "Écris « Le soir » en chichewa",
        "correctAnswer": "Madzulo",
        "explain": "\"Madzulo\" = Evening.",
        "explainFr": "« Madzulo » = Le soir."
      },
      {
        "id": "ny-s1b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Chichewa?",
        "questionFr": "Comment dit-on « Il fait sombre » en chichewa ?",
        "correctAnswer": "Kwada",
        "options": [
          "Ndatopa",
          "Gonani bwino",
          "Kwada",
          "Madzulo"
        ],
        "explain": "\"Kwada\" = it has got dark.",
        "explainFr": "« Kwada » = il fait déjà sombre."
      },
      {
        "id": "ny-s1b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Chichewa?",
        "questionFr": "Comment dit-on « La nuit » en chichewa ?",
        "correctAnswer": "Usiku",
        "options": [
          "Usiku",
          "Inunso",
          "Ndatopa",
          "Gonani bwino"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "ny-s1b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Chichewa?",
        "questionFr": "Comment dit-on « Je suis fatigué » en chichewa ?",
        "correctAnswer": "Ndatopa",
        "options": [
          "Gonani bwino",
          "Usiku",
          "Ndatopa",
          "Kwada"
        ],
        "explain": "\"Ndatopa\" = I am tired.",
        "explainFr": "« Ndatopa » = Je suis fatigué."
      }
    ]
  },
  {
    "id": "ny-s1b-4",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Lero, mawa, dzulo: today, tomorrow, yesterday",
    "titleFr": "Lero, mawa, dzulo : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1b4-q1",
        "type": "multiple-choice",
        "question": "Kondwani says \"Tionana mawa!\" When will you meet?",
        "questionFr": "Kondwani dit « Tionana mawa ! » Quand vous verrez-vous ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Tomorrow",
          "Today",
          "Tonight",
          "Never"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Ce soir",
          "Jamais"
        ],
        "explain": "\"Mawa\" = tomorrow.",
        "explainFr": "« Mawa » = demain.",
        "talk": {
          "who": "ugo",
          "line": "Tionana mawa!",
          "wave": true,
          "reply": "Inde!"
        }
      },
      {
        "id": "ny-s1b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Lero\" mean?",
        "questionFr": "Que veut dire « Lero » ?",
        "correctAnswer": "Today",
        "options": [
          "We will see each other",
          "Today",
          "Basket",
          "Tomorrow"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Nous nous verrons",
          "Aujourd'hui",
          "Panier",
          "Demain"
        ],
        "explain": "\"Lero\" = Today.",
        "explainFr": "« Lero » = Aujourd'hui."
      },
      {
        "id": "ny-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Mawa\" mean?",
        "questionFr": "Que veut dire « Mawa » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Let's go",
          "Today",
          "We will see each other",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Allons-y",
          "Aujourd'hui",
          "Nous nous verrons",
          "Demain"
        ],
        "explain": "\"Mawa\" = Tomorrow.",
        "explainFr": "« Mawa » = Demain."
      },
      {
        "id": "ny-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Dzulo\" mean?",
        "questionFr": "Que veut dire « Dzulo » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Basket",
          "Yesterday",
          "Today",
          "Let's go"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Panier",
          "Hier",
          "Aujourd'hui",
          "Allons-y"
        ],
        "explain": "\"Dzulo\" = Yesterday.",
        "explainFr": "« Dzulo » = Hier."
      },
      {
        "id": "ny-s1b4-q5",
        "type": "multiple-choice",
        "question": "\"Dzulo ndinapita kumsika.\" When did it happen?",
        "questionFr": "« Dzulo ndinapita kumsika. » Quand est-ce arrivé ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Yesterday",
          "Today",
          "Tonight",
          "Every day"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Hier",
          "Aujourd'hui",
          "Ce soir",
          "Chaque jour"
        ],
        "explain": "\"Dzulo\" = yesterday; \"ndinapita\" = I went; \"kumsika\" = to the market.",
        "explainFr": "« Dzulo » = hier ; « ndinapita » = je suis allé ; « kumsika » = au marché."
      },
      {
        "id": "ny-s1b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Tionana\" mean?",
        "questionFr": "Que veut dire « Tionana » ?",
        "correctAnswer": "We will see each other",
        "options": [
          "We will see each other",
          "Tomorrow",
          "Basket",
          "Yesterday"
        ],
        "correctAnswerFr": "Nous nous verrons",
        "optionsFr": [
          "Nous nous verrons",
          "Demain",
          "Panier",
          "Hier"
        ],
        "explain": "\"Ti-onana\" = we see each other.",
        "explainFr": "« Ti-onana » = nous nous voyons."
      },
      {
        "id": "ny-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Tiyeni\" mean?",
        "questionFr": "Que veut dire « Tiyeni » ?",
        "correctAnswer": "Let's go",
        "options": [
          "We will see each other",
          "Today",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Nous nous verrons",
          "Aujourd'hui",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"Tiyeni\" = Let's go.",
        "explainFr": "« Tiyeni » = Allons-y."
      },
      {
        "id": "ny-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Dengu\" mean?",
        "questionFr": "Que veut dire « Dengu » ?",
        "correctAnswer": "Basket",
        "options": [
          "Let's go",
          "Basket",
          "We will see each other",
          "Tomorrow"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Allons-y",
          "Panier",
          "Nous nous verrons",
          "Demain"
        ],
        "explain": "\"Dengu\" = Basket.",
        "explainFr": "« Dengu » = Panier."
      },
      {
        "id": "ny-s1b4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"We will see each other\" in Chichewa?",
        "questionFr": "Comment dit-on « Nous nous verrons » en chichewa ?",
        "correctAnswer": "Tionana",
        "options": [
          "Dengu",
          "Tionana",
          "Dzulo",
          "Lero"
        ],
        "explain": "\"Ti-onana\" = we see each other.",
        "explainFr": "« Ti-onana » = nous nous voyons."
      },
      {
        "id": "ny-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Chonde, nyamula dengu.\"",
        "questionFr": "Fais ce que dit Chikondi : « Chonde, nyamula dengu. »",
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
        "explain": "\"Nyamula\" = carry, \"dengu\" = basket.",
        "explainFr": "« Nyamula » = porte, « dengu » = panier.",
        "act": {
          "scene": "obi",
          "line": "Chonde, nyamula dengu.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-s1b4-q11",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Chichewa",
        "questionFr": "Écris « Demain » en chichewa",
        "correctAnswer": "Mawa",
        "explain": "\"Mawa\" = Tomorrow.",
        "explainFr": "« Mawa » = Demain."
      },
      {
        "id": "ny-s1b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Chichewa?",
        "questionFr": "Comment dit-on « Hier » en chichewa ?",
        "correctAnswer": "Dzulo",
        "options": [
          "Dengu",
          "Dzulo",
          "Lero",
          "Tionana"
        ],
        "explain": "\"Dzulo\" = Yesterday.",
        "explainFr": "« Dzulo » = Hier."
      },
      {
        "id": "ny-s1b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Chichewa?",
        "questionFr": "Comment dit-on « Aujourd'hui » en chichewa ?",
        "correctAnswer": "Lero",
        "options": [
          "Lero",
          "Dengu",
          "Tiyeni",
          "Tionana"
        ],
        "explain": "\"Lero\" = Today.",
        "explainFr": "« Lero » = Aujourd'hui."
      },
      {
        "id": "ny-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Lero",
        "options": [
          "Lero",
          "Mawa",
          "Dzulo",
          "Usiku"
        ]
      },
      {
        "id": "ny-s1b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Chichewa?",
        "questionFr": "Comment dit-on « Demain » en chichewa ?",
        "correctAnswer": "Mawa",
        "options": [
          "Tiyeni",
          "Mawa",
          "Lero",
          "Tionana"
        ],
        "explain": "\"Mawa\" = Tomorrow.",
        "explainFr": "« Mawa » = Demain."
      },
      {
        "id": "ny-s1b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Chichewa?",
        "questionFr": "Comment dit-on « Allons-y » en chichewa ?",
        "correctAnswer": "Tiyeni",
        "options": [
          "Tiyeni",
          "Lero",
          "Dengu",
          "Tionana"
        ],
        "explain": "\"Tiyeni\" = Let's go.",
        "explainFr": "« Tiyeni » = Allons-y."
      },
      {
        "id": "ny-s1b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Chichewa?",
        "questionFr": "Comment dit-on « Panier » en chichewa ?",
        "correctAnswer": "Dengu",
        "options": [
          "Dengu",
          "Tionana",
          "Dzulo",
          "Mawa"
        ],
        "explain": "\"Dengu\" = Basket.",
        "explainFr": "« Dengu » = Panier."
      },
      {
        "id": "ny-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Kondwani says: \"Imirira! Tiyeni.\"",
        "questionFr": "Fais ce que dit Kondwani : « Imirira! Tiyeni. »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Take the yam"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Prends l'igname"
        ],
        "explain": "\"Imirira\" = stand up, \"tiyeni\" = let us go.",
        "explainFr": "« Imirira » = lève-toi, « tiyeni » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Imirira! Tiyeni.",
          "npc": "ugo"
        }
      },
      {
        "id": "ny-s1b4-q19",
        "type": "type-answer",
        "question": "Type \"Today\" in Chichewa",
        "questionFr": "Écris « Aujourd'hui » en chichewa",
        "correctAnswer": "Lero",
        "explain": "\"Lero\" = Today.",
        "explainFr": "« Lero » = Aujourd'hui."
      },
      {
        "id": "ny-s1b4-q20",
        "type": "type-answer",
        "question": "Type \"Yesterday\" in Chichewa",
        "questionFr": "Écris « Hier » en chichewa",
        "correctAnswer": "Dzulo",
        "explain": "\"Dzulo\" = Yesterday.",
        "explainFr": "« Dzulo » = Hier."
      }
    ]
  },
  {
    "id": "ny-s1b-5",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1b5-q1",
        "type": "type-answer",
        "question": "Type \"Good night\" in Chichewa",
        "questionFr": "Écris « Bonne nuit » en chichewa",
        "correctAnswer": "Gonani bwino",
        "explain": "\"Gonani bwino\" = sleep well: good night.",
        "explainFr": "« Gonani bwino » = dormez bien : bonne nuit."
      },
      {
        "id": "ny-s1b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Kukutentha\" mean?",
        "questionFr": "Que veut dire « Kukutentha » ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is hot",
          "How was your day?",
          "Bring water",
          "Come here"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Il fait chaud",
          "Comment s'est passée votre journée ?",
          "Apportez de l'eau",
          "Venez ici"
        ],
        "explain": "\"Kukutentha\" = It is hot.",
        "explainFr": "« Kukutentha » = Il fait chaud."
      },
      {
        "id": "ny-s1b5-q3",
        "type": "multiple-choice",
        "question": "What does \"Dengu\" mean?",
        "questionFr": "Que veut dire « Dengu » ?",
        "correctAnswer": "Basket",
        "options": [
          "Let's go",
          "Basket",
          "We will see each other",
          "Tomorrow"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Allons-y",
          "Panier",
          "Nous nous verrons",
          "Demain"
        ],
        "explain": "\"Dengu\" = Basket.",
        "explainFr": "« Dengu » = Panier."
      },
      {
        "id": "ny-s1b5-q4",
        "type": "type-answer",
        "question": "Type \"Afternoon, midday\" in Chichewa",
        "questionFr": "Écris « L'après-midi, midi » en chichewa",
        "correctAnswer": "Masana",
        "explain": "\"Masana\" = Afternoon, midday.",
        "explainFr": "« Masana » = L'après-midi, midi."
      },
      {
        "id": "ny-s1b5-q5",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Dzuwa latuluka\" = the sun is out. Zimitsa nyali = put out the lamp.",
        "explainFr": "« Dzuwa latuluka » = le soleil est levé. Zimitsa nyali = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Dzuwa latuluka. Zimitsa nyali."
        }
      },
      {
        "id": "ny-s1b5-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndadzuka bwino\" mean?",
        "questionFr": "Que veut dire « Ndadzuka bwino » ?",
        "correctAnswer": "I woke up well",
        "options": [
          "Morning",
          "Yes",
          "No",
          "I woke up well"
        ],
        "correctAnswerFr": "Je me suis bien réveillé",
        "optionsFr": [
          "Le matin",
          "Oui",
          "Non",
          "Je me suis bien réveillé"
        ],
        "explain": "\"Ndadzuka bwino\" = I woke up well.",
        "explainFr": "« Ndadzuka bwino » = Je me suis bien réveillé."
      },
      {
        "id": "ny-s1b5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Chichewa?",
        "questionFr": "Comment dit-on « Panier » en chichewa ?",
        "correctAnswer": "Dengu",
        "options": [
          "Dengu",
          "Tionana",
          "Dzulo",
          "Mawa"
        ],
        "explain": "\"Dengu\" = Basket.",
        "explainFr": "« Dengu » = Panier."
      },
      {
        "id": "ny-s1b5-q8",
        "type": "type-answer",
        "question": "Type \"Today\" in Chichewa",
        "questionFr": "Écris « Aujourd'hui » en chichewa",
        "correctAnswer": "Lero",
        "explain": "\"Lero\" = Today.",
        "explainFr": "« Lero » = Aujourd'hui."
      },
      {
        "id": "ny-s1b5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"How did you wake up? (good morning)\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment vous êtes-vous réveillé ? (bonjour) » en chichewa ?",
        "correctAnswer": "Mwadzuka bwanji?",
        "options": [
          "Mwadzuka bwanji?",
          "Ndadzuka bwino",
          "Ayi",
          "Zabwino kwambiri"
        ],
        "explain": "\"Mwa-dzuka\" = you woke up, \"bwanji\" = how: the morning greeting.",
        "explainFr": "« Mwa-dzuka » = vous vous êtes réveillé, « bwanji » = comment : le bonjour du matin."
      },
      {
        "id": "ny-s1b5-q10",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Bwerani kuno!\"",
        "questionFr": "Fais ce que dit Chikondi : « Bwerani kuno! »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Ramasse le panier"
        ],
        "explain": "\"Bwerani kuno\" = come here.",
        "explainFr": "« Bwerani kuno » = venez ici.",
        "act": {
          "scene": "obi",
          "line": "Bwerani kuno!",
          "npc": "woman"
        }
      },
      {
        "id": "ny-s1b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Chichewa?",
        "questionFr": "Comment dit-on « La nuit » en chichewa ?",
        "correctAnswer": "Usiku",
        "options": [
          "Usiku",
          "Inunso",
          "Ndatopa",
          "Gonani bwino"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "ny-s1b5-q12",
        "type": "type-answer",
        "question": "Type \"Night\" in Chichewa",
        "questionFr": "Écris « La nuit » en chichewa",
        "correctAnswer": "Usiku",
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "ny-s1b5-q13",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Kwada\" = it is dark. Yatsa nyali = light the lamp.",
        "explainFr": "« Kwada » = il fait sombre. Yatsa nyali = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Kwada. Yatsa nyali."
        }
      },
      {
        "id": "ny-s1b5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Chichewa?",
        "questionFr": "Comment dit-on « Non » en chichewa ?",
        "correctAnswer": "Ayi",
        "options": [
          "Ndadzuka bwino",
          "Ayi",
          "Mwadzuka bwanji?",
          "Mmawa"
        ],
        "explain": "\"Ayi\" = No.",
        "explainFr": "« Ayi » = Non."
      },
      {
        "id": "ny-s1b5-q15",
        "type": "multiple-choice",
        "question": "What does \"Mmawa\" mean?",
        "questionFr": "Que veut dire « Mmawa » ?",
        "correctAnswer": "Morning",
        "options": [
          "Very good",
          "Morning",
          "How did you wake up? (good morning)",
          "Yes"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Très bien",
          "Le matin",
          "Comment vous êtes-vous réveillé ? (bonjour)",
          "Oui"
        ],
        "explain": "\"Mmawa\" = Morning.",
        "explainFr": "« Mmawa » = Le matin."
      },
      {
        "id": "ny-s1b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How was your day?\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment s'est passée votre journée ? » en chichewa ?",
        "correctAnswer": "Mwaswera bwanji?",
        "options": [
          "Bwerani kuno",
          "Mwaswera bwanji?",
          "Pumulani",
          "Kukutentha"
        ],
        "explain": "\"Mwaswera bwanji?\" = how have you spent the day? An afternoon and evening greeting.",
        "explainFr": "« Mwaswera bwanji ? » = comment avez-vous passé la journée ? Une salutation de l'après-midi et du soir."
      },
      {
        "id": "ny-s1b5-q17",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Chichewa",
        "questionFr": "Écris « Demain » en chichewa",
        "correctAnswer": "Mawa",
        "explain": "\"Mawa\" = Tomorrow.",
        "explainFr": "« Mawa » = Demain."
      },
      {
        "id": "ny-s1b5-q18",
        "type": "multiple-choice",
        "question": "Agogo is in the shade. Kondwani says \"Agogo, pumulani.\" What does it mean?",
        "questionFr": "Agogo est à l'ombre. Kondwani dit « Agogo, pumulani. » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Rest, grandparent",
        "options": [
          "Rest, grandparent",
          "Get up, grandparent",
          "Eat, grandparent",
          "Go home, grandparent"
        ],
        "correctAnswerFr": "Reposez-vous, grand-parent",
        "optionsFr": [
          "Reposez-vous, grand-parent",
          "Levez-vous, grand-parent",
          "Mangez, grand-parent",
          "Rentrez, grand-parent"
        ],
        "explain": "\"Pumulani\" = rest (polite); \"Agogo\" = grandparent, the respectful word for any old person.",
        "explainFr": "« Pumulani » = reposez-vous ; « Agogo » = grand-parent."
      },
      {
        "id": "ny-s1b5-q19",
        "type": "multiple-choice",
        "question": "What does \"Gonani bwino\" mean?",
        "questionFr": "Que veut dire « Gonani bwino » ?",
        "correctAnswer": "Good night",
        "options": [
          "It is dark",
          "Night",
          "Good night",
          "You too"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Il fait sombre",
          "La nuit",
          "Bonne nuit",
          "Vous aussi"
        ],
        "explain": "\"Gonani bwino\" = sleep well: good night.",
        "explainFr": "« Gonani bwino » = dormez bien : bonne nuit."
      },
      {
        "id": "ny-s1b5-q20",
        "type": "multiple-choice",
        "question": "Do what Kondwani says: \"Imirira! Tiyeni.\"",
        "questionFr": "Fais ce que dit Kondwani : « Imirira! Tiyeni. »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Take the yam"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Prends l'igname"
        ],
        "explain": "\"Imirira\" = stand up, \"tiyeni\" = let us go.",
        "explainFr": "« Imirira » = lève-toi, « tiyeni » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Imirira! Tiyeni.",
          "npc": "ugo"
        }
      }
    ]
  },
  {
    "id": "ny-s1b-6",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Tsiku lonse: a day of greetings",
    "titleFr": "Tsiku lonse : une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning. Kondwani asks \"Mwadzuka bwanji?\" What do you answer?",
        "questionFr": "Le matin. Kondwani demande « Mwadzuka bwanji ? » Que réponds-tu ?",
        "correctAnswer": "Ndadzuka bwino",
        "options": [
          "Ndadzuka bwino",
          "Gonani bwino",
          "Madzulo abwino",
          "Pepani"
        ],
        "talk": {
          "who": "ugo",
          "line": "Mwadzuka bwanji?",
          "wave": true,
          "reply": "Zabwino!"
        }
      },
      {
        "id": "ny-s1b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Mwaswera bwanji?\" mean?",
        "questionFr": "Que veut dire « Mwaswera bwanji? » ?",
        "correctAnswer": "How was your day?",
        "options": [
          "How was your day?",
          "It is hot",
          "Bring water",
          "Rest"
        ],
        "correctAnswerFr": "Comment s'est passée votre journée ?",
        "optionsFr": [
          "Comment s'est passée votre journée ?",
          "Il fait chaud",
          "Apportez de l'eau",
          "Reposez-vous"
        ],
        "explain": "\"Mwaswera bwanji?\" = how have you spent the day? An afternoon and evening greeting.",
        "explainFr": "« Mwaswera bwanji ? » = comment avez-vous passé la journée ? Une salutation de l'après-midi et du soir."
      },
      {
        "id": "ny-s1b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Mwadzuka bwanji?\" mean?",
        "questionFr": "Que veut dire « Mwadzuka bwanji? » ?",
        "correctAnswer": "How did you wake up? (good morning)",
        "options": [
          "Yes",
          "Very good",
          "Morning",
          "How did you wake up? (good morning)"
        ],
        "correctAnswerFr": "Comment vous êtes-vous réveillé ? (bonjour)",
        "optionsFr": [
          "Oui",
          "Très bien",
          "Le matin",
          "Comment vous êtes-vous réveillé ? (bonjour)"
        ],
        "explain": "\"Mwa-dzuka\" = you woke up, \"bwanji\" = how: the morning greeting.",
        "explainFr": "« Mwa-dzuka » = vous vous êtes réveillé, « bwanji » = comment : le bonjour du matin."
      },
      {
        "id": "ny-s1b6-q4",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "The sun is out: put out the lamp.",
        "explainFr": "Le soleil est levé : éteins la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Dzuwa latuluka. Zimitsa nyali."
        }
      },
      {
        "id": "ny-s1b6-q5",
        "type": "multiple-choice",
        "question": "What does \"Masana\" mean?",
        "questionFr": "Que veut dire « Masana » ?",
        "correctAnswer": "Afternoon, midday",
        "options": [
          "Bring water",
          "How was your day?",
          "It is hot",
          "Afternoon, midday"
        ],
        "correctAnswerFr": "L'après-midi, midi",
        "optionsFr": [
          "Apportez de l'eau",
          "Comment s'est passée votre journée ?",
          "Il fait chaud",
          "L'après-midi, midi"
        ],
        "explain": "\"Masana\" = Afternoon, midday.",
        "explainFr": "« Masana » = L'après-midi, midi."
      },
      {
        "id": "ny-s1b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Chichewa?",
        "questionFr": "Comment dit-on « Apportez de l'eau » en chichewa ?",
        "correctAnswer": "Bweretsani madzi",
        "options": [
          "Pumulani",
          "Bweretsani madzi",
          "Bwerani kuno",
          "Masana"
        ],
        "explain": "\"Bweretsani\" = bring (polite).",
        "explainFr": "« Bweretsani » = apportez."
      },
      {
        "id": "ny-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Mwana wanga, chonde, bweretsani madzi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Mwana wanga, chonde, bweretsani madzi. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Take the yam"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Prends l'igname"
        ],
        "explain": "The elder asks for water.",
        "explainFr": "L'ancien demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Mwana wanga, chonde, bweretsani madzi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Mawa\" mean?",
        "questionFr": "Que veut dire « Mawa » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Let's go",
          "Today",
          "We will see each other",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Allons-y",
          "Aujourd'hui",
          "Nous nous verrons",
          "Demain"
        ],
        "explain": "\"Mawa\" = Tomorrow.",
        "explainFr": "« Mawa » = Demain."
      },
      {
        "id": "ny-s1b6-q9",
        "type": "multiple-choice",
        "question": "What does \"Ayi\" mean?",
        "questionFr": "Que veut dire « Ayi » ?",
        "correctAnswer": "No",
        "options": [
          "Yes",
          "No",
          "How did you wake up? (good morning)",
          "I woke up well"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Oui",
          "Non",
          "Comment vous êtes-vous réveillé ? (bonjour)",
          "Je me suis bien réveillé"
        ],
        "explain": "\"Ayi\" = No.",
        "explainFr": "« Ayi » = Non."
      },
      {
        "id": "ny-s1b6-q10",
        "type": "multiple-choice",
        "question": "1 pm: Chikondi comes by.",
        "questionFr": "13 h : Chikondi passe.",
        "correctAnswer": "Mwaswera bwanji",
        "options": [
          "Mwadzuka bwanji",
          "Mwaswera bwanji",
          "Madzulo abwino",
          "Gonani bwino"
        ],
        "talk": {
          "who": "ada",
          "line": "Mwaswera bwanji!",
          "wave": true
        }
      },
      {
        "id": "ny-s1b6-q11",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Chichewa",
        "questionFr": "Écris « Demain » en chichewa",
        "correctAnswer": "Mawa",
        "explain": "\"Mawa\" = Tomorrow.",
        "explainFr": "« Mawa » = Demain."
      },
      {
        "id": "ny-s1b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Chichewa?",
        "questionFr": "Comment dit-on « Hier » en chichewa ?",
        "correctAnswer": "Dzulo",
        "options": [
          "Dengu",
          "Dzulo",
          "Lero",
          "Tionana"
        ],
        "explain": "\"Dzulo\" = Yesterday.",
        "explainFr": "« Dzulo » = Hier."
      },
      {
        "id": "ny-s1b6-q13",
        "type": "multiple-choice",
        "question": "7 pm: Agogo Banda walks past.",
        "questionFr": "19 h : Agogo Banda passe.",
        "correctAnswer": "Madzulo abwino",
        "options": [
          "Mwadzuka bwanji",
          "Mwaswera bwanji",
          "Madzulo abwino",
          "Gonani bwino"
        ]
      },
      {
        "id": "ny-s1b6-q14",
        "type": "type-answer",
        "question": "Type \"How was your day?\" in Chichewa",
        "questionFr": "Écris « Comment s'est passée votre journée ? » en chichewa",
        "correctAnswer": "Mwaswera bwanji",
        "explain": "\"Mwaswera bwanji?\" = how have you spent the day? An afternoon and evening greeting.",
        "explainFr": "« Mwaswera bwanji ? » = comment avez-vous passé la journée ? Une salutation de l'après-midi et du soir."
      },
      {
        "id": "ny-s1b6-q15",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Chichewa",
        "questionFr": "Écris « Il fait chaud » en chichewa",
        "correctAnswer": "Kukutentha",
        "explain": "\"Kukutentha\" = It is hot.",
        "explainFr": "« Kukutentha » = Il fait chaud."
      },
      {
        "id": "ny-s1b6-q16",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is dark: light the lamp.",
        "explainFr": "Il fait sombre : allume la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Kwada. Yatsa nyali."
        }
      },
      {
        "id": "ny-s1b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Dengu\" mean?",
        "questionFr": "Que veut dire « Dengu » ?",
        "correctAnswer": "Basket",
        "options": [
          "Let's go",
          "Basket",
          "We will see each other",
          "Tomorrow"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Allons-y",
          "Panier",
          "Nous nous verrons",
          "Demain"
        ],
        "explain": "\"Dengu\" = Basket.",
        "explainFr": "« Dengu » = Panier."
      },
      {
        "id": "ny-s1b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Chichewa?",
        "questionFr": "Comment dit-on « Aujourd'hui » en chichewa ?",
        "correctAnswer": "Lero",
        "options": [
          "Lero",
          "Dengu",
          "Tiyeni",
          "Tionana"
        ],
        "explain": "\"Lero\" = Today.",
        "explainFr": "« Lero » = Aujourd'hui."
      },
      {
        "id": "ny-s1b6-q19",
        "type": "multiple-choice",
        "question": "Night. Chikondi says \"Gonani bwino!\" What do you answer?",
        "questionFr": "La nuit. Chikondi dit « Gonani bwino ! » Que réponds-tu ?",
        "correctAnswer": "Inunso",
        "options": [
          "Inunso",
          "Mwadzuka bwanji",
          "Mwaswera bwanji",
          "Pepani"
        ],
        "talk": {
          "who": "ada",
          "line": "Gonani bwino!",
          "wave": true
        }
      },
      {
        "id": "ny-s1b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Kwada\" mean?",
        "questionFr": "Que veut dire « Kwada » ?",
        "correctAnswer": "It is dark",
        "options": [
          "Evening",
          "Good night",
          "I am tired",
          "It is dark"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Le soir",
          "Bonne nuit",
          "Je suis fatigué",
          "Il fait sombre"
        ],
        "explain": "\"Kwada\" = it has got dark.",
        "explainFr": "« Kwada » = il fait déjà sombre."
      }
    ]
  },
  {
    "id": "ny-s1b-7",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The greetings test",
    "titleFr": "L'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1b7-q1",
        "type": "multiple-choice",
        "question": "The greetings test. Agogo Banda says \"Mwadzuka bwanji!\" What is the best answer?",
        "questionFr": "L'épreuve des salutations. Agogo Banda dit « Mwadzuka bwanji ! » Quelle est la meilleure réponse ?",
        "correctAnswer": "Ndadzuka bwino, Agogo",
        "options": [
          "Ndadzuka bwino, Agogo",
          "Ndadzuka bwino, mnzanga",
          "Gonani bwino",
          "Ayi"
        ],
        "explain": "He is an elder, so add \"Agogo\" (grandparent). \"Mnzanga\" (my friend) is for someone your age.",
        "explainFr": "C'est un ancien, alors ajoute « Agogo » (grand-parent). « Mnzanga » (mon ami) est pour quelqu'un de ton âge.",
        "talk": {
          "who": "elder",
          "line": "Mwadzuka bwanji!",
          "wave": true,
          "reply": "Zabwino!"
        }
      },
      {
        "id": "ny-s1b7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Chichewa?",
        "questionFr": "Comment dit-on « Non » en chichewa ?",
        "correctAnswer": "Ayi",
        "options": [
          "Ndadzuka bwino",
          "Ayi",
          "Mwadzuka bwanji?",
          "Mmawa"
        ],
        "explain": "\"Ayi\" = No.",
        "explainFr": "« Ayi » = Non."
      },
      {
        "id": "ny-s1b7-m2",
        "type": "multiple-choice",
        "question": "What does \"Tiyeni\" mean?",
        "questionFr": "Que veut dire « Tiyeni » ?",
        "correctAnswer": "Let's go",
        "options": [
          "We will see each other",
          "Today",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Nous nous verrons",
          "Aujourd'hui",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"Tiyeni\" = Let's go.",
        "explainFr": "« Tiyeni » = Allons-y."
      },
      {
        "id": "ny-s1b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Inde\" mean?",
        "questionFr": "Que veut dire « Inde » ?",
        "correctAnswer": "Yes",
        "options": [
          "Morning",
          "Yes",
          "No",
          "I woke up well"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Le matin",
          "Oui",
          "Non",
          "Je me suis bien réveillé"
        ],
        "explain": "\"Inde\" = Yes.",
        "explainFr": "« Inde » = Oui."
      },
      {
        "id": "ny-s1b7-m4",
        "type": "multiple-choice",
        "question": "What does \"Madzulo\" mean?",
        "questionFr": "Que veut dire « Madzulo » ?",
        "correctAnswer": "Evening",
        "options": [
          "I am tired",
          "It is dark",
          "Evening",
          "Night"
        ],
        "correctAnswerFr": "Le soir",
        "optionsFr": [
          "Je suis fatigué",
          "Il fait sombre",
          "Le soir",
          "La nuit"
        ],
        "explain": "\"Madzulo\" = Evening.",
        "explainFr": "« Madzulo » = Le soir."
      },
      {
        "id": "ny-s1b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Lero\" mean?",
        "questionFr": "Que veut dire « Lero » ?",
        "correctAnswer": "Today",
        "options": [
          "We will see each other",
          "Today",
          "Basket",
          "Tomorrow"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Nous nous verrons",
          "Aujourd'hui",
          "Panier",
          "Demain"
        ],
        "explain": "\"Lero\" = Today.",
        "explainFr": "« Lero » = Aujourd'hui."
      },
      {
        "id": "ny-s1b7-m6",
        "type": "type-answer",
        "question": "Type \"Night\" in Chichewa",
        "questionFr": "Écris « La nuit » en chichewa",
        "correctAnswer": "Usiku",
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "ny-s1b7-m7",
        "type": "multiple-choice",
        "question": "What does \"Mwadzuka bwanji?\" mean?",
        "questionFr": "Que veut dire « Mwadzuka bwanji? » ?",
        "correctAnswer": "How did you wake up? (good morning)",
        "options": [
          "Yes",
          "Very good",
          "Morning",
          "How did you wake up? (good morning)"
        ],
        "correctAnswerFr": "Comment vous êtes-vous réveillé ? (bonjour)",
        "optionsFr": [
          "Oui",
          "Très bien",
          "Le matin",
          "Comment vous êtes-vous réveillé ? (bonjour)"
        ],
        "explain": "\"Mwa-dzuka\" = you woke up, \"bwanji\" = how: the morning greeting.",
        "explainFr": "« Mwa-dzuka » = vous vous êtes réveillé, « bwanji » = comment : le bonjour du matin."
      },
      {
        "id": "ny-s1b7-m8",
        "type": "type-answer",
        "question": "Type \"Yesterday\" in Chichewa",
        "questionFr": "Écris « Hier » en chichewa",
        "correctAnswer": "Dzulo",
        "explain": "\"Dzulo\" = Yesterday.",
        "explainFr": "« Dzulo » = Hier."
      },
      {
        "id": "ny-s1b7-m9",
        "type": "multiple-choice",
        "question": "What does \"Gonani bwino\" mean?",
        "questionFr": "Que veut dire « Gonani bwino » ?",
        "correctAnswer": "Good night",
        "options": [
          "It is dark",
          "Night",
          "Good night",
          "You too"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Il fait sombre",
          "La nuit",
          "Bonne nuit",
          "Vous aussi"
        ],
        "explain": "\"Gonani bwino\" = sleep well: good night.",
        "explainFr": "« Gonani bwino » = dormez bien : bonne nuit."
      },
      {
        "id": "ny-s1b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Ndatopa\" mean?",
        "questionFr": "Que veut dire « Ndatopa » ?",
        "correctAnswer": "I am tired",
        "options": [
          "I am tired",
          "Evening",
          "Good night",
          "Night"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Je suis fatigué",
          "Le soir",
          "Bonne nuit",
          "La nuit"
        ],
        "explain": "\"Ndatopa\" = I am tired.",
        "explainFr": "« Ndatopa » = Je suis fatigué."
      },
      {
        "id": "ny-s1b7-m11",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Mwana wanga, chonde, bweretsani madzi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Mwana wanga, chonde, bweretsani madzi. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Take the yam"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Prends l'igname"
        ],
        "explain": "The elder asks for water.",
        "explainFr": "L'ancien demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Mwana wanga, chonde, bweretsani madzi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1b7-m12",
        "type": "multiple-choice",
        "question": "2 pm. You meet Kondwani on the path. Which greeting fits?",
        "questionFr": "14 h. Tu croises Kondwani sur le chemin. Quelle salutation convient ?",
        "correctAnswer": "Mwaswera bwanji",
        "options": [
          "Mwaswera bwanji",
          "Mwadzuka bwanji",
          "Gonani bwino",
          "Tionana mawa"
        ]
      },
      {
        "id": "ny-s1b7-m13",
        "type": "multiple-choice",
        "question": "What does \"Pumulani\" mean?",
        "questionFr": "Que veut dire « Pumulani » ?",
        "correctAnswer": "Rest",
        "options": [
          "Rest",
          "How was your day?",
          "Come here",
          "It is hot"
        ],
        "correctAnswerFr": "Reposez-vous",
        "optionsFr": [
          "Reposez-vous",
          "Comment s'est passée votre journée ?",
          "Venez ici",
          "Il fait chaud"
        ],
        "explain": "\"Pumulani\" = rest (polite, to an elder).",
        "explainFr": "« Pumulani » = reposez-vous (poli)."
      },
      {
        "id": "ny-s1b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Chichewa?",
        "questionFr": "Comment dit-on « Demain » en chichewa ?",
        "correctAnswer": "Mawa",
        "options": [
          "Tiyeni",
          "Mawa",
          "Lero",
          "Tionana"
        ],
        "explain": "\"Mawa\" = Tomorrow.",
        "explainFr": "« Mawa » = Demain."
      },
      {
        "id": "ny-s1b7-m15",
        "type": "multiple-choice",
        "question": "Chikondi asks you to do something. Tap it in her room.",
        "questionFr": "Chikondi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is dark: light the lamp.",
        "explainFr": "Il fait sombre : allume la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Kwada. Yatsa nyali."
        }
      },
      {
        "id": "ny-s1b7-m16",
        "type": "type-answer",
        "question": "Type \"How was your day?\" in Chichewa",
        "questionFr": "Écris « Comment s'est passée votre journée ? » en chichewa",
        "correctAnswer": "Mwaswera bwanji",
        "explain": "\"Mwaswera bwanji?\" = how have you spent the day? An afternoon and evening greeting.",
        "explainFr": "« Mwaswera bwanji ? » = comment avez-vous passé la journée ? Une salutation de l'après-midi et du soir."
      },
      {
        "id": "ny-s1b7-m17",
        "type": "multiple-choice",
        "question": "You did NOT wake up well. What can you answer?",
        "questionFr": "Tu ne t'es PAS bien réveillé. Que peux-tu répondre ?",
        "correctAnswer": "Ayi, sindinadzuke bwino",
        "options": [
          "Ayi, sindinadzuke bwino",
          "Inde, ndadzuka bwino",
          "Zikomo",
          "Gonani bwino"
        ],
        "explain": "\"Ayi\" = no, and \"si-\" makes it NOT: sindinadzuke bwino = I did not wake up well.",
        "explainFr": "« Ayi » = non, et « si- » rend la phrase négative : sindinadzuke bwino = je ne me suis pas bien réveillé."
      },
      {
        "id": "ny-s1b7-m18",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Chichewa",
        "questionFr": "Écris « Il fait chaud » en chichewa",
        "correctAnswer": "Kukutentha",
        "explain": "\"Kukutentha\" = It is hot.",
        "explainFr": "« Kukutentha » = Il fait chaud."
      },
      {
        "id": "ny-s1b7-q20",
        "type": "multiple-choice",
        "question": "The elder nods: \"Mukudziwa kupereka moni!\" What does he say?",
        "questionFr": "L'ancien hoche la tête : « Mukudziwa kupereka moni ! » Que dit-il ?",
        "correctAnswer": "You know how to greet!",
        "options": [
          "You know how to greet!",
          "You are late!",
          "Go to school!",
          "Bring water!"
        ],
        "correctAnswerFr": "Tu sais saluer !",
        "optionsFr": [
          "Tu sais saluer !",
          "Tu es en retard !",
          "Va à l'école !",
          "Apporte de l'eau !"
        ],
        "explain": "\"Mukudziwa\" = you know, \"kupereka moni\" = to give greetings.",
        "explainFr": "« Mukudziwa » = vous savez, « kupereka moni » = saluer.",
        "talk": {
          "who": "elder",
          "line": "Mukudziwa kupereka moni!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ny-s1c-1",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Uli bwanji? Muli bwanji? Everyday and polite",
    "titleFr": "Uli bwanji ? Muli bwanji ? Familier et poli",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1c1-q1",
        "type": "multiple-choice",
        "question": "Kondwani, your friend, calls out to you. What is he asking?",
        "questionFr": "Kondwani, ton ami, te lance un mot. Que demande-t-il ?",
        "correctAnswer": "How are you?",
        "options": [
          "How are you?",
          "Where are you?",
          "Are you hungry?",
          "Who is that?"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Comment ça va ?",
          "Où es-tu ?",
          "Tu as faim ?",
          "C'est qui ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Moni mnzanga! Uli bwanji?",
          "wave": true,
          "reply": "Ndili bwino!"
        }
      },
      {
        "id": "ny-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Uli bwanji?\" mean?",
        "questionFr": "Que veut dire « Uli bwanji? » ?",
        "correctAnswer": "How are you? (to a friend)",
        "options": [
          "Long time no see",
          "My friend",
          "My child",
          "How are you? (to a friend)"
        ],
        "correctAnswerFr": "Comment ça va ? (à un ami)",
        "optionsFr": [
          "Ça fait longtemps",
          "Mon ami",
          "Mon enfant",
          "Comment ça va ? (à un ami)"
        ],
        "explain": "\"Uli bwanji?\" = how are you? to a friend your age. \"Muli bwanji?\" is polite: for elders and for many.",
        "explainFr": "« Uli bwanji ? » = comment ça va ? à un ami de ton âge. « Muli bwanji ? » est poli : pour les anciens et pour plusieurs."
      },
      {
        "id": "ny-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Kaya iwe?\" mean?",
        "questionFr": "Que veut dire « Kaya iwe? » ?",
        "correctAnswer": "And you? (to a friend)",
        "options": [
          "How are you? (to a friend)",
          "And you? (to a friend)",
          "I am fine, and you?",
          "My child"
        ],
        "correctAnswerFr": "Et toi ? (à un ami)",
        "optionsFr": [
          "Comment ça va ? (à un ami)",
          "Et toi ? (à un ami)",
          "Je vais bien, et vous ?",
          "Mon enfant"
        ],
        "explain": "\"Kaya iwe?\" = And you? (to a friend).",
        "explainFr": "« Kaya iwe? » = Et toi ? (à un ami)."
      },
      {
        "id": "ny-s1c1-q4",
        "type": "multiple-choice",
        "question": "How do you greet an older man politely?",
        "questionFr": "Comment salues-tu poliment un homme plus âgé ?",
        "correctAnswer": "Muli bwanji, Bambo",
        "options": [
          "Muli bwanji, Bambo",
          "Uli bwanji?",
          "Moni, mnzanga",
          "Inunso"
        ],
        "explain": "\"Uli bwanji?\" is for friends. For an older person: \"Muli bwanji, Bambo\" or \"Muli bwanji, Mayi\".",
        "explainFr": "« Uli bwanji ? » est pour les amis. Pour une personne plus âgée : « Muli bwanji, Bambo » ou « Muli bwanji, Mayi »."
      },
      {
        "id": "ny-s1c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ndili bwino, kaya inu?\" mean?",
        "questionFr": "Que veut dire « Ndili bwino, kaya inu? » ?",
        "correctAnswer": "I am fine, and you?",
        "options": [
          "And you? (to a friend)",
          "Long time no see",
          "I am fine, and you?",
          "How are you? (to a friend)"
        ],
        "correctAnswerFr": "Je vais bien, et vous ?",
        "optionsFr": [
          "Et toi ? (à un ami)",
          "Ça fait longtemps",
          "Je vais bien, et vous ?",
          "Comment ça va ? (à un ami)"
        ],
        "explain": "The polite answer: you are fine, and you ask back.",
        "explainFr": "La réponse polie : tu vas bien, et tu retournes la question."
      },
      {
        "id": "ny-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Kwanthawi yaitali\" mean?",
        "questionFr": "Que veut dire « Kwanthawi yaitali » ?",
        "correctAnswer": "Long time no see",
        "options": [
          "How are you? (to a friend)",
          "My friend",
          "My child",
          "Long time no see"
        ],
        "correctAnswerFr": "Ça fait longtemps",
        "optionsFr": [
          "Comment ça va ? (à un ami)",
          "Mon ami",
          "Mon enfant",
          "Ça fait longtemps"
        ],
        "explain": "\"Kwanthawi yaitali\" = it has been a long time.",
        "explainFr": "« Kwanthawi yaitali » = ça fait longtemps."
      },
      {
        "id": "ny-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Mnzanga\" mean?",
        "questionFr": "Que veut dire « Mnzanga » ?",
        "correctAnswer": "My friend",
        "options": [
          "My child",
          "My friend",
          "I am fine, and you?",
          "How are you? (to a friend)"
        ],
        "correctAnswerFr": "Mon ami",
        "optionsFr": [
          "Mon enfant",
          "Mon ami",
          "Je vais bien, et vous ?",
          "Comment ça va ? (à un ami)"
        ],
        "explain": "\"Mnzanga\" = My friend.",
        "explainFr": "« Mnzanga » = Mon ami."
      },
      {
        "id": "ny-s1c1-q8",
        "type": "multiple-choice",
        "question": "You have not seen Chikondi for weeks. What does she say?",
        "questionFr": "Tu n'as pas vu Chikondi depuis des semaines. Que dit-elle ?",
        "correctAnswer": "Long time no see!",
        "options": [
          "Long time no see!",
          "See you tomorrow!",
          "Good night!",
          "Sit down!"
        ],
        "correctAnswerFr": "Ça fait longtemps !",
        "optionsFr": [
          "Ça fait longtemps !",
          "À demain !",
          "Bonne nuit !",
          "Assieds-toi !"
        ],
        "talk": {
          "who": "ada",
          "line": "Moni! Kwanthawi yaitali!",
          "wave": true,
          "reply": "Inde!"
        }
      },
      {
        "id": "ny-s1c1-q9",
        "type": "multiple-choice",
        "question": "What does \"Mwana wanga\" mean?",
        "questionFr": "Que veut dire « Mwana wanga » ?",
        "correctAnswer": "My child",
        "options": [
          "How are you? (to a friend)",
          "Long time no see",
          "My child",
          "I am fine, and you?"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Comment ça va ? (à un ami)",
          "Ça fait longtemps",
          "Mon enfant",
          "Je vais bien, et vous ?"
        ],
        "explain": "\"Mwana wanga\" = My child.",
        "explainFr": "« Mwana wanga » = Mon enfant."
      },
      {
        "id": "ny-s1c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"And you? (to a friend)\" in Chichewa?",
        "questionFr": "Comment dit-on « Et toi ? (à un ami) » en chichewa ?",
        "correctAnswer": "Kaya iwe?",
        "options": [
          "Ndili bwino, kaya inu?",
          "Kwanthawi yaitali",
          "Kaya iwe?",
          "Mnzanga"
        ],
        "explain": "\"Kaya iwe?\" = And you? (to a friend).",
        "explainFr": "« Kaya iwe? » = Et toi ? (à un ami)."
      },
      {
        "id": "ny-s1c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Chichewa?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en chichewa ?",
        "correctAnswer": "Kwanthawi yaitali",
        "options": [
          "Mnzanga",
          "Ndili bwino, kaya inu?",
          "Uli bwanji?",
          "Kwanthawi yaitali"
        ],
        "explain": "\"Kwanthawi yaitali\" = it has been a long time.",
        "explainFr": "« Kwanthawi yaitali » = ça fait longtemps."
      },
      {
        "id": "ny-s1c1-q12",
        "type": "type-answer",
        "question": "Agogo asks \"Muli bwanji?\" Answer: I am fine, and you?",
        "questionFr": "Agogo demande « Muli bwanji ? » Réponds : je vais bien, et vous ?",
        "correctAnswer": "Ndili bwino, kaya inu?",
        "talk": {
          "who": "elder",
          "line": "Muli bwanji, mwana wanga?"
        }
      },
      {
        "id": "ny-s1c1-q13",
        "type": "type-answer",
        "question": "Type \"Long time no see\" in Chichewa",
        "questionFr": "Écris « Ça fait longtemps » en chichewa",
        "correctAnswer": "Kwanthawi yaitali",
        "explain": "\"Kwanthawi yaitali\" = it has been a long time.",
        "explainFr": "« Kwanthawi yaitali » = ça fait longtemps."
      },
      {
        "id": "ny-s1c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine, and you?\" in Chichewa?",
        "questionFr": "Comment dit-on « Je vais bien, et vous ? » en chichewa ?",
        "correctAnswer": "Ndili bwino, kaya inu?",
        "options": [
          "Kwanthawi yaitali",
          "Mnzanga",
          "Mwana wanga",
          "Ndili bwino, kaya inu?"
        ],
        "explain": "The polite answer: you are fine, and you ask back.",
        "explainFr": "La réponse polie : tu vas bien, et tu retournes la question."
      },
      {
        "id": "ny-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"My friend\" in Chichewa?",
        "questionFr": "Comment dit-on « Mon ami » en chichewa ?",
        "correctAnswer": "Mnzanga",
        "options": [
          "Uli bwanji?",
          "Ndili bwino, kaya inu?",
          "Kwanthawi yaitali",
          "Mnzanga"
        ],
        "explain": "\"Mnzanga\" = My friend.",
        "explainFr": "« Mnzanga » = Mon ami."
      },
      {
        "id": "ny-s1c1-q16",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Moni, mwana wanga. Khalani pansi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Moni, mwana wanga. Khalani pansi. »",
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
        "explain": "\"Mwana wanga\" = my child: elders call young people this. \"Khalani pansi\" = sit down.",
        "explainFr": "« Mwana wanga » = mon enfant : les anciens appellent ainsi les jeunes. « Khalani pansi » = asseyez-vous.",
        "act": {
          "scene": "obi",
          "line": "Moni, mwana wanga. Khalani pansi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1c1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"How are you? (to a friend)\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment ça va ? (à un ami) » en chichewa ?",
        "correctAnswer": "Uli bwanji?",
        "options": [
          "Mnzanga",
          "Mwana wanga",
          "Kaya iwe?",
          "Uli bwanji?"
        ],
        "explain": "\"Uli bwanji?\" = how are you? to a friend your age. \"Muli bwanji?\" is polite: for elders and for many.",
        "explainFr": "« Uli bwanji ? » = comment ça va ? à un ami de ton âge. « Muli bwanji ? » est poli : pour les anciens et pour plusieurs."
      },
      {
        "id": "ny-s1c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Chichewa?",
        "questionFr": "Comment dit-on « Mon enfant » en chichewa ?",
        "correctAnswer": "Mwana wanga",
        "options": [
          "Kwanthawi yaitali",
          "Uli bwanji?",
          "Mnzanga",
          "Mwana wanga"
        ],
        "explain": "\"Mwana wanga\" = My child.",
        "explainFr": "« Mwana wanga » = Mon enfant."
      },
      {
        "id": "ny-s1c1-q19",
        "type": "type-answer",
        "question": "Type \"And you? (to a friend)\" in Chichewa",
        "questionFr": "Écris « Et toi ? (à un ami) » en chichewa",
        "correctAnswer": "Kaya iwe",
        "explain": "\"Kaya iwe?\" = And you? (to a friend).",
        "explainFr": "« Kaya iwe? » = Et toi ? (à un ami)."
      },
      {
        "id": "ny-s1c1-q20",
        "type": "type-answer",
        "question": "Type \"How are you? (to a friend)\" in Chichewa",
        "questionFr": "Écris « Comment ça va ? (à un ami) » en chichewa",
        "correctAnswer": "Uli bwanji",
        "explain": "\"Uli bwanji?\" = how are you? to a friend your age. \"Muli bwanji?\" is polite: for elders and for many.",
        "explainFr": "« Uli bwanji ? » = comment ça va ? à un ami de ton âge. « Muli bwanji ? » est poli : pour les anciens et pour plusieurs."
      }
    ]
  },
  {
    "id": "ny-s1c-2",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Bambo, Mayi, Agogo: greeting elders",
    "titleFr": "Bambo, Mayi, Agogo : saluer les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1c2-q1",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"Moni!\" What do you answer?",
        "questionFr": "Une femme plus âgée te salue : « Moni ! » Que réponds-tu ?",
        "correctAnswer": "Moni, Mayi",
        "options": [
          "Moni, Mayi",
          "Moni, mnzanga",
          "Moni, Bambo",
          "Zikomo"
        ],
        "explain": "Add who greeted you: an older woman = \"Mayi\".",
        "explainFr": "Ajoute qui t'a salué : une femme plus âgée = « Mayi »."
      },
      {
        "id": "ny-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Bambo\" mean?",
        "questionFr": "Que veut dire « Bambo » ?",
        "correctAnswer": "Father, sir",
        "options": [
          "Grandparent",
          "Brother",
          "Mother, madam",
          "Father, sir"
        ],
        "correctAnswerFr": "Père, monsieur",
        "optionsFr": [
          "Grand-parent",
          "Frère",
          "Mère, madame",
          "Père, monsieur"
        ],
        "explain": "\"Bambo\" = Father, sir.",
        "explainFr": "« Bambo » = Père, monsieur."
      },
      {
        "id": "ny-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Mayi\" mean?",
        "questionFr": "Que veut dire « Mayi » ?",
        "correctAnswer": "Mother, madam",
        "options": [
          "Sister",
          "Mother, madam",
          "Father, sir",
          "Grandparent"
        ],
        "correctAnswerFr": "Mère, madame",
        "optionsFr": [
          "Sœur",
          "Mère, madame",
          "Père, monsieur",
          "Grand-parent"
        ],
        "explain": "\"Mayi\" = mother; also how you greet any older woman.",
        "explainFr": "« Mayi » = mère ; aussi pour saluer toute femme plus âgée."
      },
      {
        "id": "ny-s1c2-q4",
        "type": "multiple-choice",
        "question": "Kondwani's father greets you: \"Mwaswera bwanji!\" What do you answer?",
        "questionFr": "Le père de Kondwani te salue : « Mwaswera bwanji ! » Que réponds-tu ?",
        "correctAnswer": "Ndaswera bwino, Bambo",
        "options": [
          "Ndaswera bwino, Bambo",
          "Ndaswera bwino, Mayi",
          "Ndaswera bwino, mnzanga",
          "Gonani bwino"
        ]
      },
      {
        "id": "ny-s1c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Agogo\" mean?",
        "questionFr": "Que veut dire « Agogo » ?",
        "correctAnswer": "Grandparent",
        "options": [
          "Kneeling (to greet)",
          "Grandparent",
          "Sister",
          "Brother"
        ],
        "correctAnswerFr": "Grand-parent",
        "optionsFr": [
          "S'agenouiller (pour saluer)",
          "Grand-parent",
          "Sœur",
          "Frère"
        ],
        "explain": "\"Agogo\" = grandfather or grandmother, and the respect word for any old person.",
        "explainFr": "« Agogo » = grand-père ou grand-mère, et le mot de respect pour toute personne âgée."
      },
      {
        "id": "ny-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Mchimwene\" mean?",
        "questionFr": "Que veut dire « Mchimwene » ?",
        "correctAnswer": "Brother",
        "options": [
          "Mother, madam",
          "Sister",
          "Brother",
          "Kneeling (to greet)"
        ],
        "correctAnswerFr": "Frère",
        "optionsFr": [
          "Mère, madame",
          "Sœur",
          "Frère",
          "S'agenouiller (pour saluer)"
        ],
        "explain": "\"Mchimwene\" = Brother.",
        "explainFr": "« Mchimwene » = Frère."
      },
      {
        "id": "ny-s1c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Mlongo\" mean?",
        "questionFr": "Que veut dire « Mlongo » ?",
        "correctAnswer": "Sister",
        "options": [
          "Sister",
          "Mother, madam",
          "Brother",
          "Grandparent"
        ],
        "correctAnswerFr": "Sœur",
        "optionsFr": [
          "Sœur",
          "Mère, madame",
          "Frère",
          "Grand-parent"
        ],
        "explain": "\"Mlongo\" = Sister.",
        "explainFr": "« Mlongo » = Sœur."
      },
      {
        "id": "ny-s1c2-q8",
        "type": "multiple-choice",
        "question": "Agogo Banda greets you. What do you answer?",
        "questionFr": "Agogo Banda te salue. Que réponds-tu ?",
        "correctAnswer": "Madzulo abwino, Agogo",
        "options": [
          "Madzulo abwino, Agogo",
          "Madzulo abwino, mnzanga",
          "Inunso",
          "Pepani"
        ],
        "talk": {
          "who": "elder",
          "line": "Madzulo abwino, mwana wanga!",
          "wave": true,
          "reply": "Zabwino!"
        }
      },
      {
        "id": "ny-s1c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Kugwada\" mean?",
        "questionFr": "Que veut dire « Kugwada » ?",
        "correctAnswer": "Kneeling (to greet)",
        "options": [
          "Grandparent",
          "Mother, madam",
          "Sister",
          "Kneeling (to greet)"
        ],
        "correctAnswerFr": "S'agenouiller (pour saluer)",
        "optionsFr": [
          "Grand-parent",
          "Mère, madame",
          "Sœur",
          "S'agenouiller (pour saluer)"
        ],
        "explain": "\"Kugwada\" = to kneel: young people bend the knee to greet elders.",
        "explainFr": "« Kugwada » = s'agenouiller : les jeunes plient le genou pour saluer les anciens."
      },
      {
        "id": "ny-s1c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Brother\" in Chichewa?",
        "questionFr": "Comment dit-on « Frère » en chichewa ?",
        "correctAnswer": "Mchimwene",
        "options": [
          "Mayi",
          "Mchimwene",
          "Mlongo",
          "Bambo"
        ],
        "explain": "\"Mchimwene\" = Brother.",
        "explainFr": "« Mchimwene » = Frère."
      },
      {
        "id": "ny-s1c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Grandparent\" in Chichewa?",
        "questionFr": "Comment dit-on « Grand-parent » en chichewa ?",
        "correctAnswer": "Agogo",
        "options": [
          "Mayi",
          "Agogo",
          "Bambo",
          "Kugwada"
        ],
        "explain": "\"Agogo\" = grandfather or grandmother, and the respect word for any old person.",
        "explainFr": "« Agogo » = grand-père ou grand-mère, et le mot de respect pour toute personne âgée."
      },
      {
        "id": "ny-s1c2-q12",
        "type": "multiple-choice",
        "question": "You are sitting and Agogo walks in. What do you do?",
        "questionFr": "Tu es assis et Agogo entre. Que fais-tu ?",
        "correctAnswer": "Bend the knee and greet",
        "options": [
          "Bend the knee and greet",
          "Stay seated, say nothing",
          "Leave the room",
          "Call them by their first name"
        ],
        "correctAnswerFr": "Plier le genou et saluer",
        "optionsFr": [
          "Plier le genou et saluer",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Dire leur prénom"
        ],
        "explain": "Young people bend the knee (kugwada), clap softly and greet: \"Moni, Agogo\".",
        "explainFr": "Les jeunes plient le genou (kugwada), tapent doucement des mains et saluent : « Moni, Agogo »."
      },
      {
        "id": "ny-s1c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Kneeling (to greet)\" in Chichewa?",
        "questionFr": "Comment dit-on « S'agenouiller (pour saluer) » en chichewa ?",
        "correctAnswer": "Kugwada",
        "options": [
          "Mayi",
          "Kugwada",
          "Mchimwene",
          "Bambo"
        ],
        "explain": "\"Kugwada\" = to kneel: young people bend the knee to greet elders.",
        "explainFr": "« Kugwada » = s'agenouiller : les jeunes plient le genou pour saluer les anciens."
      },
      {
        "id": "ny-s1c2-q14",
        "type": "type-answer",
        "question": "Type \"Father, sir\" in Chichewa",
        "questionFr": "Écris « Père, monsieur » en chichewa",
        "correctAnswer": "Bambo",
        "explain": "\"Bambo\" = Father, sir.",
        "explainFr": "« Bambo » = Père, monsieur."
      },
      {
        "id": "ny-s1c2-q15",
        "type": "type-answer",
        "question": "Type \"Grandparent\" in Chichewa",
        "questionFr": "Écris « Grand-parent » en chichewa",
        "correctAnswer": "Agogo",
        "explain": "\"Agogo\" = grandfather or grandmother, and the respect word for any old person.",
        "explainFr": "« Agogo » = grand-père ou grand-mère, et le mot de respect pour toute personne âgée."
      },
      {
        "id": "ny-s1c2-q16",
        "type": "multiple-choice",
        "question": "You hand Agogo a cup. How do you give it?",
        "questionFr": "Tu tends une tasse à Agogo. Comment la donnes-tu ?",
        "correctAnswer": "With both hands",
        "options": [
          "With both hands",
          "With the left hand",
          "You throw it",
          "You leave it on the floor"
        ],
        "correctAnswerFr": "Avec les deux mains",
        "optionsFr": [
          "Avec les deux mains",
          "Avec la main gauche",
          "Tu la lances",
          "Tu la poses par terre"
        ],
        "explain": "Give and take with both hands, or the right hand with the left touching the right arm, to show respect.",
        "explainFr": "Donne et prends avec les deux mains, ou la main droite avec la gauche sur le bras droit, par respect."
      },
      {
        "id": "ny-s1c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Chichewa?",
        "questionFr": "Comment dit-on « Père, monsieur » en chichewa ?",
        "correctAnswer": "Bambo",
        "options": [
          "Agogo",
          "Bambo",
          "Mchimwene",
          "Mlongo"
        ],
        "explain": "\"Bambo\" = Father, sir.",
        "explainFr": "« Bambo » = Père, monsieur."
      },
      {
        "id": "ny-s1c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Mother, madam\" in Chichewa?",
        "questionFr": "Comment dit-on « Mère, madame » en chichewa ?",
        "correctAnswer": "Mayi",
        "options": [
          "Mlongo",
          "Mayi",
          "Bambo",
          "Agogo"
        ],
        "explain": "\"Mayi\" = mother; also how you greet any older woman.",
        "explainFr": "« Mayi » = mère ; aussi pour saluer toute femme plus âgée."
      },
      {
        "id": "ny-s1c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sister\" in Chichewa?",
        "questionFr": "Comment dit-on « Sœur » en chichewa ?",
        "correctAnswer": "Mlongo",
        "options": [
          "Kugwada",
          "Mlongo",
          "Mchimwene",
          "Mayi"
        ],
        "explain": "\"Mlongo\" = Sister.",
        "explainFr": "« Mlongo » = Sœur."
      },
      {
        "id": "ny-s1c2-q20",
        "type": "type-answer",
        "question": "Type \"Mother, madam\" in Chichewa",
        "questionFr": "Écris « Mère, madame » en chichewa",
        "correctAnswer": "Mayi",
        "explain": "\"Mayi\" = mother; also how you greet any older woman.",
        "explainFr": "« Mayi » = mère ; aussi pour saluer toute femme plus âgée."
      }
    ]
  },
  {
    "id": "ny-s1c-3",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Moni nonse: a group, hello and goodbye",
    "titleFr": "Moni nonse : un groupe, bonjour et au revoir",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1c3-q1",
        "type": "multiple-choice",
        "question": "Agogo asks the group \"Muli bwanji nonse?\" What do you all answer?",
        "questionFr": "Agogo demande au groupe « Muli bwanji nonse ? » Que répondez-vous tous ?",
        "correctAnswer": "Tili bwino",
        "options": [
          "Tili bwino",
          "Ndili bwino",
          "Gonani bwino",
          "Inunso"
        ],
        "talk": {
          "who": "elder",
          "line": "Moni nonse! Muli bwanji nonse?",
          "wave": true,
          "reply": "Zabwino!"
        }
      },
      {
        "id": "ny-s1c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Moni nonse\" mean?",
        "questionFr": "Que veut dire « Moni nonse » ?",
        "correctAnswer": "Hello everyone",
        "options": [
          "We are fine",
          "How are you all?",
          "Welcome",
          "Hello everyone"
        ],
        "correctAnswerFr": "Bonjour à tous",
        "optionsFr": [
          "Nous allons bien",
          "Comment allez-vous tous ?",
          "Bienvenue",
          "Bonjour à tous"
        ],
        "explain": "\"Nonse\" = all of you.",
        "explainFr": "« Nonse » = vous tous."
      },
      {
        "id": "ny-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Muli bwanji nonse?\" mean?",
        "questionFr": "Que veut dire « Muli bwanji nonse? » ?",
        "correctAnswer": "How are you all?",
        "options": [
          "We are fine",
          "How are you all?",
          "Go well, goodbye",
          "Stay well, goodbye"
        ],
        "correctAnswerFr": "Comment allez-vous tous ?",
        "optionsFr": [
          "Nous allons bien",
          "Comment allez-vous tous ?",
          "Allez bien, au revoir",
          "Restez bien, au revoir"
        ],
        "explain": "\"Muli bwanji nonse?\" = How are you all?",
        "explainFr": "« Muli bwanji nonse? » = Comment allez-vous tous ?"
      },
      {
        "id": "ny-s1c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Tili bwino\" mean?",
        "questionFr": "Que veut dire « Tili bwino » ?",
        "correctAnswer": "We are fine",
        "options": [
          "Hello everyone",
          "We are fine",
          "I am off, I am going",
          "Stay well, goodbye"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Bonjour à tous",
          "Nous allons bien",
          "Je m'en vais",
          "Restez bien, au revoir"
        ],
        "explain": "\"Ti-\" = we: tili bwino = we are fine.",
        "explainFr": "« Ti- » = nous : tili bwino = nous allons bien."
      },
      {
        "id": "ny-s1c3-q5",
        "type": "type-answer",
        "question": "Greet a room of people.",
        "questionFr": "Salue une pièce pleine de monde.",
        "correctAnswer": "Moni nonse"
      },
      {
        "id": "ny-s1c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndikupita\" mean?",
        "questionFr": "Que veut dire « Ndikupita » ?",
        "correctAnswer": "I am off, I am going",
        "options": [
          "Go well, goodbye",
          "Welcome",
          "I am off, I am going",
          "Hello everyone"
        ],
        "correctAnswerFr": "Je m'en vais",
        "optionsFr": [
          "Allez bien, au revoir",
          "Bienvenue",
          "Je m'en vais",
          "Bonjour à tous"
        ],
        "explain": "\"Ndikupita\" = I am off, I am going.",
        "explainFr": "« Ndikupita » = Je m'en vais."
      },
      {
        "id": "ny-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Pitani bwino\" mean?",
        "questionFr": "Que veut dire « Pitani bwino » ?",
        "correctAnswer": "Go well, goodbye",
        "options": [
          "We are fine",
          "Go well, goodbye",
          "Stay well, goodbye",
          "Hello everyone"
        ],
        "correctAnswerFr": "Allez bien, au revoir",
        "optionsFr": [
          "Nous allons bien",
          "Allez bien, au revoir",
          "Restez bien, au revoir",
          "Bonjour à tous"
        ],
        "explain": "\"Pitani bwino\" = go well: said to the one who leaves.",
        "explainFr": "« Pitani bwino » = allez bien : à celui qui part."
      },
      {
        "id": "ny-s1c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Tsalani bwino\" mean?",
        "questionFr": "Que veut dire « Tsalani bwino » ?",
        "correctAnswer": "Stay well, goodbye",
        "options": [
          "Stay well, goodbye",
          "I am off, I am going",
          "Welcome",
          "Hello everyone"
        ],
        "correctAnswerFr": "Restez bien, au revoir",
        "optionsFr": [
          "Restez bien, au revoir",
          "Je m'en vais",
          "Bienvenue",
          "Bonjour à tous"
        ],
        "explain": "\"Tsalani bwino\" = stay well: said by the one who leaves.",
        "explainFr": "« Tsalani bwino » = restez bien : dit par celui qui part."
      },
      {
        "id": "ny-s1c3-q9",
        "type": "multiple-choice",
        "question": "Chikondi says \"Ndikupita.\" What is happening?",
        "questionFr": "Chikondi dit « Ndikupita. » Que se passe-t-il ?",
        "correctAnswer": "She is leaving",
        "options": [
          "She is leaving",
          "She is arriving",
          "She is eating",
          "She is sleeping"
        ],
        "correctAnswerFr": "Elle part",
        "optionsFr": [
          "Elle part",
          "Elle arrive",
          "Elle mange",
          "Elle dort"
        ],
        "talk": {
          "who": "ada",
          "line": "Ndikupita.",
          "wave": true,
          "reply": "Pitani bwino!"
        }
      },
      {
        "id": "ny-s1c3-q10",
        "type": "multiple-choice",
        "question": "What does \"Takulandirani\" mean?",
        "questionFr": "Que veut dire « Takulandirani » ?",
        "correctAnswer": "Welcome",
        "options": [
          "How are you all?",
          "Hello everyone",
          "I am off, I am going",
          "Welcome"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Comment allez-vous tous ?",
          "Bonjour à tous",
          "Je m'en vais",
          "Bienvenue"
        ],
        "explain": "\"Takulandirani\" = we have received you: welcome.",
        "explainFr": "« Takulandirani » = nous vous avons reçu : bienvenue."
      },
      {
        "id": "ny-s1c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Stay well, goodbye\" in Chichewa?",
        "questionFr": "Comment dit-on « Restez bien, au revoir » en chichewa ?",
        "correctAnswer": "Tsalani bwino",
        "options": [
          "Tili bwino",
          "Muli bwanji nonse?",
          "Moni nonse",
          "Tsalani bwino"
        ],
        "explain": "\"Tsalani bwino\" = stay well: said by the one who leaves.",
        "explainFr": "« Tsalani bwino » = restez bien : dit par celui qui part."
      },
      {
        "id": "ny-s1c3-q12",
        "type": "type-answer",
        "question": "Type \"Hello everyone\" in Chichewa",
        "questionFr": "Écris « Bonjour à tous » en chichewa",
        "correctAnswer": "Moni nonse",
        "explain": "\"Nonse\" = all of you.",
        "explainFr": "« Nonse » = vous tous."
      },
      {
        "id": "ny-s1c3-q13",
        "type": "multiple-choice",
        "question": "You are leaving Agogo's home. What do you say?",
        "questionFr": "Tu quittes la maison d'Agogo. Que dis-tu ?",
        "correctAnswer": "Tsalani bwino",
        "options": [
          "Tsalani bwino",
          "Pitani bwino",
          "Takulandirani",
          "Mwadzuka bwanji"
        ],
        "explain": "The one who leaves says \"Tsalani bwino\" (stay well); the one who stays answers \"Pitani bwino\" (go well).",
        "explainFr": "Celui qui part dit « Tsalani bwino » (restez bien) ; celui qui reste répond « Pitani bwino » (allez bien)."
      },
      {
        "id": "ny-s1c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Chichewa?",
        "questionFr": "Comment dit-on « Je m'en vais » en chichewa ?",
        "correctAnswer": "Ndikupita",
        "options": [
          "Ndikupita",
          "Tili bwino",
          "Pitani bwino",
          "Muli bwanji nonse?"
        ],
        "explain": "\"Ndikupita\" = I am off, I am going.",
        "explainFr": "« Ndikupita » = Je m'en vais."
      },
      {
        "id": "ny-s1c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"We are fine\" in Chichewa?",
        "questionFr": "Comment dit-on « Nous allons bien » en chichewa ?",
        "correctAnswer": "Tili bwino",
        "options": [
          "Tsalani bwino",
          "Tili bwino",
          "Ndikupita",
          "Takulandirani"
        ],
        "explain": "\"Ti-\" = we: tili bwino = we are fine.",
        "explainFr": "« Ti- » = nous : tili bwino = nous allons bien."
      },
      {
        "id": "ny-s1c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Go well, goodbye\" in Chichewa?",
        "questionFr": "Comment dit-on « Allez bien, au revoir » en chichewa ?",
        "correctAnswer": "Pitani bwino",
        "options": [
          "Pitani bwino",
          "Takulandirani",
          "Tsalani bwino",
          "Ndikupita"
        ],
        "explain": "\"Pitani bwino\" = go well: said to the one who leaves.",
        "explainFr": "« Pitani bwino » = allez bien : à celui qui part."
      },
      {
        "id": "ny-s1c3-q17",
        "type": "multiple-choice",
        "question": "Kondwani is back from Lilongwe. What do you say?",
        "questionFr": "Kondwani revient de Lilongwe. Que dis-tu ?",
        "correctAnswer": "Takulandirani",
        "options": [
          "Takulandirani",
          "Pitani bwino",
          "Gonani bwino",
          "Pepani"
        ],
        "explain": "\"Takulandirani\" = welcome. \"Ndabwera\" = I have come back.",
        "explainFr": "« Takulandirani » = bienvenue. « Ndabwera » = je suis revenu.",
        "talk": {
          "who": "ugo",
          "line": "Ndabwera!",
          "wave": true,
          "reply": "Takulandirani!"
        }
      },
      {
        "id": "ny-s1c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Chichewa?",
        "questionFr": "Comment dit-on « Bienvenue » en chichewa ?",
        "correctAnswer": "Takulandirani",
        "options": [
          "Tsalani bwino",
          "Takulandirani",
          "Muli bwanji nonse?",
          "Moni nonse"
        ],
        "explain": "\"Takulandirani\" = we have received you: welcome.",
        "explainFr": "« Takulandirani » = nous vous avons reçu : bienvenue."
      },
      {
        "id": "ny-s1c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment allez-vous tous ? » en chichewa ?",
        "correctAnswer": "Muli bwanji nonse?",
        "options": [
          "Tsalani bwino",
          "Muli bwanji nonse?",
          "Moni nonse",
          "Ndikupita"
        ],
        "explain": "\"Muli bwanji nonse?\" = How are you all?",
        "explainFr": "« Muli bwanji nonse? » = Comment allez-vous tous ?"
      },
      {
        "id": "ny-s1c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Hello everyone\" in Chichewa?",
        "questionFr": "Comment dit-on « Bonjour à tous » en chichewa ?",
        "correctAnswer": "Moni nonse",
        "options": [
          "Muli bwanji nonse?",
          "Takulandirani",
          "Tili bwino",
          "Moni nonse"
        ],
        "explain": "\"Nonse\" = all of you.",
        "explainFr": "« Nonse » = vous tous."
      }
    ]
  },
  {
    "id": "ny-s1c-4",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Banja lanu? Asking after the family",
    "titleFr": "Banja lanu ? Demander des nouvelles de la famille",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1c4-q1",
        "type": "multiple-choice",
        "question": "Agogo asks you something. What does he want to know?",
        "questionFr": "Agogo te demande quelque chose. Que veut-il savoir ?",
        "correctAnswer": "How your family is",
        "options": [
          "How your family is",
          "Your name",
          "Where the market is",
          "If you are hungry"
        ],
        "correctAnswerFr": "Comment va ta famille",
        "optionsFr": [
          "Comment va ta famille",
          "Ton nom",
          "Où est le marché",
          "Si tu as faim"
        ],
        "talk": {
          "who": "elder",
          "line": "Banja lanu lili bwanji?",
          "reply": "Zabwino!"
        }
      },
      {
        "id": "ny-s1c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Banja\" mean?",
        "questionFr": "Que veut dire « Banja » ?",
        "correctAnswer": "Family",
        "options": [
          "Child",
          "Your mother",
          "Family",
          "Greetings to your mother"
        ],
        "correctAnswerFr": "Famille",
        "optionsFr": [
          "Enfant",
          "Votre mère",
          "Famille",
          "Bonjour à votre mère"
        ],
        "explain": "\"Banja\" = Family.",
        "explainFr": "« Banja » = Famille."
      },
      {
        "id": "ny-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Banja lanu lili bwanji?\" mean?",
        "questionFr": "Que veut dire « Banja lanu lili bwanji? » ?",
        "correctAnswer": "How is your family?",
        "options": [
          "Family",
          "How is your family?",
          "Greetings to your mother",
          "Child"
        ],
        "correctAnswerFr": "Comment va votre famille ?",
        "optionsFr": [
          "Famille",
          "Comment va votre famille ?",
          "Bonjour à votre mère",
          "Enfant"
        ],
        "explain": "\"Banja lanu lili bwanji?\" = How is your family?",
        "explainFr": "« Banja lanu lili bwanji? » = Comment va votre famille ?"
      },
      {
        "id": "ny-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Amayi anu\" mean?",
        "questionFr": "Que veut dire « Amayi anu » ?",
        "correctAnswer": "Your mother",
        "options": [
          "Your mother",
          "Sorry",
          "Family",
          "How is your family?"
        ],
        "correctAnswerFr": "Votre mère",
        "optionsFr": [
          "Votre mère",
          "Pardon, désolé",
          "Famille",
          "Comment va votre famille ?"
        ],
        "explain": "\"Amayi\" = mother (respectful), \"anu\" = your.",
        "explainFr": "« Amayi » = mère (respectueux), « anu » = votre."
      },
      {
        "id": "ny-s1c4-q5",
        "type": "multiple-choice",
        "question": "Chikondi says goodbye: \"Moni kwa amayi anu!\" What does she ask?",
        "questionFr": "Chikondi dit au revoir : « Moni kwa amayi anu ! » Que demande-t-elle ?",
        "correctAnswer": "To greet your mother for her",
        "options": [
          "To greet your mother for her",
          "To call your mother",
          "To bring your mother",
          "To thank your mother"
        ],
        "correctAnswerFr": "De saluer ta mère de sa part",
        "optionsFr": [
          "De saluer ta mère de sa part",
          "D'appeler ta mère",
          "D'amener ta mère",
          "De remercier ta mère"
        ],
        "talk": {
          "who": "ada",
          "line": "Moni kwa amayi anu!",
          "wave": true,
          "reply": "Inde!"
        }
      },
      {
        "id": "ny-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Moni kwa amayi anu\" mean?",
        "questionFr": "Que veut dire « Moni kwa amayi anu » ?",
        "correctAnswer": "Greetings to your mother",
        "options": [
          "How is your family?",
          "Your mother",
          "Child",
          "Greetings to your mother"
        ],
        "correctAnswerFr": "Bonjour à votre mère",
        "optionsFr": [
          "Comment va votre famille ?",
          "Votre mère",
          "Enfant",
          "Bonjour à votre mère"
        ],
        "explain": "\"Moni kwa…\" = greetings to…",
        "explainFr": "« Moni kwa… » = bonjour à…"
      },
      {
        "id": "ny-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Pepani\" mean?",
        "questionFr": "Que veut dire « Pepani » ?",
        "correctAnswer": "Sorry",
        "options": [
          "Your mother",
          "Sorry",
          "How is your family?",
          "Child"
        ],
        "correctAnswerFr": "Pardon, désolé",
        "optionsFr": [
          "Votre mère",
          "Pardon, désolé",
          "Comment va votre famille ?",
          "Enfant"
        ],
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      },
      {
        "id": "ny-s1c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Mwana\" mean?",
        "questionFr": "Que veut dire « Mwana » ?",
        "correctAnswer": "Child",
        "options": [
          "Greetings to your mother",
          "Family",
          "Child",
          "How is your family?"
        ],
        "correctAnswerFr": "Enfant",
        "optionsFr": [
          "Bonjour à votre mère",
          "Famille",
          "Enfant",
          "Comment va votre famille ?"
        ],
        "explain": "\"Mwana\" = Child.",
        "explainFr": "« Mwana » = Enfant."
      },
      {
        "id": "ny-s1c4-q9",
        "type": "multiple-choice",
        "question": "Kondwani falls and hurts his knee. What do you say?",
        "questionFr": "Kondwani tombe et se fait mal au genou. Que dis-tu ?",
        "correctAnswer": "Pepani",
        "options": [
          "Pepani",
          "Takulandirani",
          "Moni",
          "Tiyeni"
        ],
        "explain": "\"Pepani\" = sorry: for your own mistake, and when someone is hurt.",
        "explainFr": "« Pepani » = désolé : pour ta propre erreur, et quand quelqu'un a mal.",
        "talk": {
          "who": "ugo",
          "line": "Mayo!",
          "reply": "Pepani!"
        }
      },
      {
        "id": "ny-s1c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Your mother\" in Chichewa?",
        "questionFr": "Comment dit-on « Votre mère » en chichewa ?",
        "correctAnswer": "Amayi anu",
        "options": [
          "Pepani",
          "Amayi anu",
          "Banja lanu lili bwanji?",
          "Moni kwa amayi anu"
        ],
        "explain": "\"Amayi\" = mother (respectful), \"anu\" = your.",
        "explainFr": "« Amayi » = mère (respectueux), « anu » = votre."
      },
      {
        "id": "ny-s1c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Chichewa?",
        "questionFr": "Comment dit-on « Pardon, désolé » en chichewa ?",
        "correctAnswer": "Pepani",
        "options": [
          "Pepani",
          "Moni kwa amayi anu",
          "Amayi anu",
          "Banja lanu lili bwanji?"
        ],
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      },
      {
        "id": "ny-s1c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Chichewa?",
        "questionFr": "Comment dit-on « Enfant » en chichewa ?",
        "correctAnswer": "Mwana",
        "options": [
          "Banja lanu lili bwanji?",
          "Amayi anu",
          "Banja",
          "Mwana"
        ],
        "explain": "\"Mwana\" = Child.",
        "explainFr": "« Mwana » = Enfant."
      },
      {
        "id": "ny-s1c4-q13",
        "type": "multiple-choice",
        "question": "Which word means \"family\"?",
        "questionFr": "Quel mot veut dire « famille » ?",
        "correctAnswer": "Banja",
        "options": [
          "Banja",
          "Mwana",
          "Dengu",
          "Msika"
        ]
      },
      {
        "id": "ny-s1c4-q14",
        "type": "type-answer",
        "question": "Type \"Your mother\" in Chichewa",
        "questionFr": "Écris « Votre mère » en chichewa",
        "correctAnswer": "Amayi anu",
        "explain": "\"Amayi\" = mother (respectful), \"anu\" = your.",
        "explainFr": "« Amayi » = mère (respectueux), « anu » = votre."
      },
      {
        "id": "ny-s1c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How is your family?\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment va votre famille ? » en chichewa ?",
        "correctAnswer": "Banja lanu lili bwanji?",
        "options": [
          "Mwana",
          "Banja lanu lili bwanji?",
          "Moni kwa amayi anu",
          "Pepani"
        ],
        "explain": "\"Banja lanu lili bwanji?\" = How is your family?",
        "explainFr": "« Banja lanu lili bwanji? » = Comment va votre famille ?"
      },
      {
        "id": "ny-s1c4-q16",
        "type": "type-answer",
        "question": "Type \"Family\" in Chichewa",
        "questionFr": "Écris « Famille » en chichewa",
        "correctAnswer": "Banja",
        "explain": "\"Banja\" = Family.",
        "explainFr": "« Banja » = Famille."
      },
      {
        "id": "ny-s1c4-q17",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Chonde, bweretsani madzi, mwana wanga.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Chonde, bweretsani madzi, mwana wanga. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "Bring the elder water, with both hands.",
        "explainFr": "Apporte de l'eau à l'ancien, avec les deux mains.",
        "act": {
          "scene": "obi",
          "line": "Chonde, bweretsani madzi, mwana wanga.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings to your mother\" in Chichewa?",
        "questionFr": "Comment dit-on « Bonjour à votre mère » en chichewa ?",
        "correctAnswer": "Moni kwa amayi anu",
        "options": [
          "Moni kwa amayi anu",
          "Amayi anu",
          "Pepani",
          "Banja"
        ],
        "explain": "\"Moni kwa…\" = greetings to…",
        "explainFr": "« Moni kwa… » = bonjour à…"
      },
      {
        "id": "ny-s1c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Family\" in Chichewa?",
        "questionFr": "Comment dit-on « Famille » en chichewa ?",
        "correctAnswer": "Banja",
        "options": [
          "Banja lanu lili bwanji?",
          "Moni kwa amayi anu",
          "Banja",
          "Amayi anu"
        ],
        "explain": "\"Banja\" = Family.",
        "explainFr": "« Banja » = Famille."
      },
      {
        "id": "ny-s1c4-q20",
        "type": "type-answer",
        "question": "Type \"Sorry\" in Chichewa",
        "questionFr": "Écris « Pardon, désolé » en chichewa",
        "correctAnswer": "Pepani",
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      }
    ]
  },
  {
    "id": "ny-s1c-5",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1c5-q1",
        "type": "multiple-choice",
        "question": "What does \"Tili bwino\" mean?",
        "questionFr": "Que veut dire « Tili bwino » ?",
        "correctAnswer": "We are fine",
        "options": [
          "Hello everyone",
          "We are fine",
          "I am off, I am going",
          "Stay well, goodbye"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Bonjour à tous",
          "Nous allons bien",
          "Je m'en vais",
          "Restez bien, au revoir"
        ],
        "explain": "\"Ti-\" = we: tili bwino = we are fine.",
        "explainFr": "« Ti- » = nous : tili bwino = nous allons bien."
      },
      {
        "id": "ny-s1c5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment allez-vous tous ? » en chichewa ?",
        "correctAnswer": "Muli bwanji nonse?",
        "options": [
          "Tsalani bwino",
          "Muli bwanji nonse?",
          "Moni nonse",
          "Ndikupita"
        ],
        "explain": "\"Muli bwanji nonse?\" = How are you all?",
        "explainFr": "« Muli bwanji nonse? » = Comment allez-vous tous ?"
      },
      {
        "id": "ny-s1c5-q3",
        "type": "type-answer",
        "question": "Type \"Father, sir\" in Chichewa",
        "questionFr": "Écris « Père, monsieur » en chichewa",
        "correctAnswer": "Bambo",
        "explain": "\"Bambo\" = Father, sir.",
        "explainFr": "« Bambo » = Père, monsieur."
      },
      {
        "id": "ny-s1c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Ndili bwino, kaya inu?\" mean?",
        "questionFr": "Que veut dire « Ndili bwino, kaya inu? » ?",
        "correctAnswer": "I am fine, and you?",
        "options": [
          "And you? (to a friend)",
          "Long time no see",
          "I am fine, and you?",
          "How are you? (to a friend)"
        ],
        "correctAnswerFr": "Je vais bien, et vous ?",
        "optionsFr": [
          "Et toi ? (à un ami)",
          "Ça fait longtemps",
          "Je vais bien, et vous ?",
          "Comment ça va ? (à un ami)"
        ],
        "explain": "The polite answer: you are fine, and you ask back.",
        "explainFr": "La réponse polie : tu vas bien, et tu retournes la question."
      },
      {
        "id": "ny-s1c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Chichewa?",
        "questionFr": "Comment dit-on « Pardon, désolé » en chichewa ?",
        "correctAnswer": "Pepani",
        "options": [
          "Pepani",
          "Moni kwa amayi anu",
          "Amayi anu",
          "Banja lanu lili bwanji?"
        ],
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      },
      {
        "id": "ny-s1c5-q6",
        "type": "type-answer",
        "question": "Type \"Sorry\" in Chichewa",
        "questionFr": "Écris « Pardon, désolé » en chichewa",
        "correctAnswer": "Pepani",
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      },
      {
        "id": "ny-s1c5-q7",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Chonde, bweretsani madzi, mwana wanga.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Chonde, bweretsani madzi, mwana wanga. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "Bring the elder water, with both hands.",
        "explainFr": "Apporte de l'eau à l'ancien, avec les deux mains.",
        "act": {
          "scene": "obi",
          "line": "Chonde, bweretsani madzi, mwana wanga.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"My friend\" in Chichewa?",
        "questionFr": "Comment dit-on « Mon ami » en chichewa ?",
        "correctAnswer": "Mnzanga",
        "options": [
          "Uli bwanji?",
          "Ndili bwino, kaya inu?",
          "Kwanthawi yaitali",
          "Mnzanga"
        ],
        "explain": "\"Mnzanga\" = My friend.",
        "explainFr": "« Mnzanga » = Mon ami."
      },
      {
        "id": "ny-s1c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Hello everyone\" in Chichewa?",
        "questionFr": "Comment dit-on « Bonjour à tous » en chichewa ?",
        "correctAnswer": "Moni nonse",
        "options": [
          "Muli bwanji nonse?",
          "Takulandirani",
          "Tili bwino",
          "Moni nonse"
        ],
        "explain": "\"Nonse\" = all of you.",
        "explainFr": "« Nonse » = vous tous."
      },
      {
        "id": "ny-s1c5-q10",
        "type": "multiple-choice",
        "question": "You are sitting and Agogo walks in. What do you do?",
        "questionFr": "Tu es assis et Agogo entre. Que fais-tu ?",
        "correctAnswer": "Bend the knee and greet",
        "options": [
          "Bend the knee and greet",
          "Stay seated, say nothing",
          "Leave the room",
          "Call them by their first name"
        ],
        "correctAnswerFr": "Plier le genou et saluer",
        "optionsFr": [
          "Plier le genou et saluer",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Dire leur prénom"
        ],
        "explain": "Young people bend the knee (kugwada), clap softly and greet: \"Moni, Agogo\".",
        "explainFr": "Les jeunes plient le genou (kugwada), tapent doucement des mains et saluent : « Moni, Agogo »."
      },
      {
        "id": "ny-s1c5-q11",
        "type": "multiple-choice",
        "question": "What does \"Mnzanga\" mean?",
        "questionFr": "Que veut dire « Mnzanga » ?",
        "correctAnswer": "My friend",
        "options": [
          "My child",
          "My friend",
          "I am fine, and you?",
          "How are you? (to a friend)"
        ],
        "correctAnswerFr": "Mon ami",
        "optionsFr": [
          "Mon enfant",
          "Mon ami",
          "Je vais bien, et vous ?",
          "Comment ça va ? (à un ami)"
        ],
        "explain": "\"Mnzanga\" = My friend.",
        "explainFr": "« Mnzanga » = Mon ami."
      },
      {
        "id": "ny-s1c5-q12",
        "type": "multiple-choice",
        "question": "You hand Agogo a cup. How do you give it?",
        "questionFr": "Tu tends une tasse à Agogo. Comment la donnes-tu ?",
        "correctAnswer": "With both hands",
        "options": [
          "With both hands",
          "With the left hand",
          "You throw it",
          "You leave it on the floor"
        ],
        "correctAnswerFr": "Avec les deux mains",
        "optionsFr": [
          "Avec les deux mains",
          "Avec la main gauche",
          "Tu la lances",
          "Tu la poses par terre"
        ],
        "explain": "Give and take with both hands, or the right hand with the left touching the right arm, to show respect.",
        "explainFr": "Donne et prends avec les deux mains, ou la main droite avec la gauche sur le bras droit, par respect."
      },
      {
        "id": "ny-s1c5-q13",
        "type": "multiple-choice",
        "question": "Kondwani's father greets you: \"Mwaswera bwanji!\" What do you answer?",
        "questionFr": "Le père de Kondwani te salue : « Mwaswera bwanji ! » Que réponds-tu ?",
        "correctAnswer": "Ndaswera bwino, Bambo",
        "options": [
          "Ndaswera bwino, Bambo",
          "Ndaswera bwino, Mayi",
          "Ndaswera bwino, mnzanga",
          "Gonani bwino"
        ]
      },
      {
        "id": "ny-s1c5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Chichewa?",
        "questionFr": "Comment dit-on « Je m'en vais » en chichewa ?",
        "correctAnswer": "Ndikupita",
        "options": [
          "Ndikupita",
          "Tili bwino",
          "Pitani bwino",
          "Muli bwanji nonse?"
        ],
        "explain": "\"Ndikupita\" = I am off, I am going.",
        "explainFr": "« Ndikupita » = Je m'en vais."
      },
      {
        "id": "ny-s1c5-q15",
        "type": "multiple-choice",
        "question": "What does \"Amayi anu\" mean?",
        "questionFr": "Que veut dire « Amayi anu » ?",
        "correctAnswer": "Your mother",
        "options": [
          "Your mother",
          "Sorry",
          "Family",
          "How is your family?"
        ],
        "correctAnswerFr": "Votre mère",
        "optionsFr": [
          "Votre mère",
          "Pardon, désolé",
          "Famille",
          "Comment va votre famille ?"
        ],
        "explain": "\"Amayi\" = mother (respectful), \"anu\" = your.",
        "explainFr": "« Amayi » = mère (respectueux), « anu » = votre."
      },
      {
        "id": "ny-s1c5-q16",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Moni, mwana wanga. Khalani pansi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Moni, mwana wanga. Khalani pansi. »",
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
        "explain": "\"Mwana wanga\" = my child: elders call young people this. \"Khalani pansi\" = sit down.",
        "explainFr": "« Mwana wanga » = mon enfant : les anciens appellent ainsi les jeunes. « Khalani pansi » = asseyez-vous.",
        "act": {
          "scene": "obi",
          "line": "Moni, mwana wanga. Khalani pansi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1c5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"How is your family?\" in Chichewa?",
        "questionFr": "Comment dit-on « Comment va votre famille ? » en chichewa ?",
        "correctAnswer": "Banja lanu lili bwanji?",
        "options": [
          "Mwana",
          "Banja lanu lili bwanji?",
          "Moni kwa amayi anu",
          "Pepani"
        ],
        "explain": "\"Banja lanu lili bwanji?\" = How is your family?",
        "explainFr": "« Banja lanu lili bwanji? » = Comment va votre famille ?"
      },
      {
        "id": "ny-s1c5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"We are fine\" in Chichewa?",
        "questionFr": "Comment dit-on « Nous allons bien » en chichewa ?",
        "correctAnswer": "Tili bwino",
        "options": [
          "Tsalani bwino",
          "Tili bwino",
          "Ndikupita",
          "Takulandirani"
        ],
        "explain": "\"Ti-\" = we: tili bwino = we are fine.",
        "explainFr": "« Ti- » = nous : tili bwino = nous allons bien."
      },
      {
        "id": "ny-s1c5-q19",
        "type": "multiple-choice",
        "question": "What does \"Mlongo\" mean?",
        "questionFr": "Que veut dire « Mlongo » ?",
        "correctAnswer": "Sister",
        "options": [
          "Sister",
          "Mother, madam",
          "Brother",
          "Grandparent"
        ],
        "correctAnswerFr": "Sœur",
        "optionsFr": [
          "Sœur",
          "Mère, madame",
          "Frère",
          "Grand-parent"
        ],
        "explain": "\"Mlongo\" = Sister.",
        "explainFr": "« Mlongo » = Sœur."
      },
      {
        "id": "ny-s1c5-q20",
        "type": "multiple-choice",
        "question": "What does \"Mwana wanga\" mean?",
        "questionFr": "Que veut dire « Mwana wanga » ?",
        "correctAnswer": "My child",
        "options": [
          "How are you? (to a friend)",
          "Long time no see",
          "My child",
          "I am fine, and you?"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Comment ça va ? (à un ami)",
          "Ça fait longtemps",
          "Mon enfant",
          "Je vais bien, et vous ?"
        ],
        "explain": "\"Mwana wanga\" = My child.",
        "explainFr": "« Mwana wanga » = Mon enfant."
      }
    ]
  },
  {
    "id": "ny-s1c-6",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A visit to Agogo Banda",
    "titleFr": "Une visite chez Agogo Banda",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1c6-q1",
        "type": "multiple-choice",
        "question": "You arrive at Agogo Banda's home in the morning. What do you say?",
        "questionFr": "Tu arrives chez Agogo Banda le matin. Que dis-tu ?",
        "correctAnswer": "Mwadzuka bwanji, Agogo",
        "options": [
          "Mwadzuka bwanji, Agogo",
          "Gonani bwino, Agogo",
          "Pitani bwino, Agogo",
          "Pepani, Agogo"
        ],
        "talk": {
          "who": "elder",
          "line": "Takulandirani, mwana wanga!",
          "wave": true
        }
      },
      {
        "id": "ny-s1c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Mwana wanga\" mean?",
        "questionFr": "Que veut dire « Mwana wanga » ?",
        "correctAnswer": "My child",
        "options": [
          "How are you? (to a friend)",
          "Long time no see",
          "My child",
          "I am fine, and you?"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Comment ça va ? (à un ami)",
          "Ça fait longtemps",
          "Mon enfant",
          "Je vais bien, et vous ?"
        ],
        "explain": "\"Mwana wanga\" = My child.",
        "explainFr": "« Mwana wanga » = Mon enfant."
      },
      {
        "id": "ny-s1c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Banja lanu lili bwanji?\" mean?",
        "questionFr": "Que veut dire « Banja lanu lili bwanji? » ?",
        "correctAnswer": "How is your family?",
        "options": [
          "Family",
          "How is your family?",
          "Greetings to your mother",
          "Child"
        ],
        "correctAnswerFr": "Comment va votre famille ?",
        "optionsFr": [
          "Famille",
          "Comment va votre famille ?",
          "Bonjour à votre mère",
          "Enfant"
        ],
        "explain": "\"Banja lanu lili bwanji?\" = How is your family?",
        "explainFr": "« Banja lanu lili bwanji? » = Comment va votre famille ?"
      },
      {
        "id": "ny-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Khalani pansi, mwana wanga.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Khalani pansi, mwana wanga. »",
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
        "explain": "\"Khalani pansi\" = sit down.",
        "explainFr": "« Khalani pansi » = asseyez-vous.",
        "act": {
          "scene": "obi",
          "line": "Khalani pansi, mwana wanga.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1c6-q5",
        "type": "multiple-choice",
        "question": "What does \"Moni kwa amayi anu\" mean?",
        "questionFr": "Que veut dire « Moni kwa amayi anu » ?",
        "correctAnswer": "Greetings to your mother",
        "options": [
          "How is your family?",
          "Your mother",
          "Child",
          "Greetings to your mother"
        ],
        "correctAnswerFr": "Bonjour à votre mère",
        "optionsFr": [
          "Comment va votre famille ?",
          "Votre mère",
          "Enfant",
          "Bonjour à votre mère"
        ],
        "explain": "\"Moni kwa…\" = greetings to…",
        "explainFr": "« Moni kwa… » = bonjour à…"
      },
      {
        "id": "ny-s1c6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Hello everyone\" in Chichewa?",
        "questionFr": "Comment dit-on « Bonjour à tous » en chichewa ?",
        "correctAnswer": "Moni nonse",
        "options": [
          "Muli bwanji nonse?",
          "Takulandirani",
          "Tili bwino",
          "Moni nonse"
        ],
        "explain": "\"Nonse\" = all of you.",
        "explainFr": "« Nonse » = vous tous."
      },
      {
        "id": "ny-s1c6-q7",
        "type": "multiple-choice",
        "question": "An older woman comes in: \"Moni!\" What do you answer?",
        "questionFr": "Une femme âgée entre : « Moni ! » Que réponds-tu ?",
        "correctAnswer": "Moni, Mayi",
        "options": [
          "Moni, Mayi",
          "Moni, Bambo",
          "Moni, mnzanga",
          "Pepani"
        ]
      },
      {
        "id": "ny-s1c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Go well, goodbye\" in Chichewa?",
        "questionFr": "Comment dit-on « Allez bien, au revoir » en chichewa ?",
        "correctAnswer": "Pitani bwino",
        "options": [
          "Pitani bwino",
          "Takulandirani",
          "Tsalani bwino",
          "Ndikupita"
        ],
        "explain": "\"Pitani bwino\" = go well: said to the one who leaves.",
        "explainFr": "« Pitani bwino » = allez bien : à celui qui part."
      },
      {
        "id": "ny-s1c6-q9",
        "type": "multiple-choice",
        "question": "You are sitting and Agogo walks in. What do you do?",
        "questionFr": "Tu es assis et Agogo entre. Que fais-tu ?",
        "correctAnswer": "Bend the knee and greet",
        "options": [
          "Bend the knee and greet",
          "Stay seated, say nothing",
          "Leave the room",
          "Call them by their first name"
        ],
        "correctAnswerFr": "Plier le genou et saluer",
        "optionsFr": [
          "Plier le genou et saluer",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Dire leur prénom"
        ],
        "explain": "Young people bend the knee (kugwada), clap softly and greet: \"Moni, Agogo\".",
        "explainFr": "Les jeunes plient le genou (kugwada), tapent doucement des mains et saluent : « Moni, Agogo »."
      },
      {
        "id": "ny-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Chonde, bweretsani madzi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Chonde, bweretsani madzi. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Take the yam"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Prends l'igname"
        ],
        "explain": "Bring the elder water, with both hands.",
        "explainFr": "Apporte de l'eau à l'ancien, avec les deux mains.",
        "act": {
          "scene": "obi",
          "line": "Chonde, bweretsani madzi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Chichewa?",
        "questionFr": "Comment dit-on « Pardon, désolé » en chichewa ?",
        "correctAnswer": "Pepani",
        "options": [
          "Pepani",
          "Moni kwa amayi anu",
          "Amayi anu",
          "Banja lanu lili bwanji?"
        ],
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      },
      {
        "id": "ny-s1c6-q12",
        "type": "multiple-choice",
        "question": "What does \"Kaya iwe?\" mean?",
        "questionFr": "Que veut dire « Kaya iwe? » ?",
        "correctAnswer": "And you? (to a friend)",
        "options": [
          "How are you? (to a friend)",
          "And you? (to a friend)",
          "I am fine, and you?",
          "My child"
        ],
        "correctAnswerFr": "Et toi ? (à un ami)",
        "optionsFr": [
          "Comment ça va ? (à un ami)",
          "Et toi ? (à un ami)",
          "Je vais bien, et vous ?",
          "Mon enfant"
        ],
        "explain": "\"Kaya iwe?\" = And you? (to a friend).",
        "explainFr": "« Kaya iwe? » = Et toi ? (à un ami)."
      },
      {
        "id": "ny-s1c6-q13",
        "type": "multiple-choice",
        "question": "Agogo tells you his leg hurts. What do you say?",
        "questionFr": "Agogo te dit que sa jambe lui fait mal. Que dis-tu ?",
        "correctAnswer": "Pepani, Agogo",
        "options": [
          "Pepani, Agogo",
          "Takulandirani, Agogo",
          "Tiyeni, Agogo",
          "Mwadzuka bwanji, Agogo"
        ]
      },
      {
        "id": "ny-s1c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Chichewa?",
        "questionFr": "Comment dit-on « Je m'en vais » en chichewa ?",
        "correctAnswer": "Ndikupita",
        "options": [
          "Ndikupita",
          "Tili bwino",
          "Pitani bwino",
          "Muli bwanji nonse?"
        ],
        "explain": "\"Ndikupita\" = I am off, I am going.",
        "explainFr": "« Ndikupita » = Je m'en vais."
      },
      {
        "id": "ny-s1c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Uli bwanji?\" mean?",
        "questionFr": "Que veut dire « Uli bwanji? » ?",
        "correctAnswer": "How are you? (to a friend)",
        "options": [
          "Long time no see",
          "My friend",
          "My child",
          "How are you? (to a friend)"
        ],
        "correctAnswerFr": "Comment ça va ? (à un ami)",
        "optionsFr": [
          "Ça fait longtemps",
          "Mon ami",
          "Mon enfant",
          "Comment ça va ? (à un ami)"
        ],
        "explain": "\"Uli bwanji?\" = how are you? to a friend your age. \"Muli bwanji?\" is polite: for elders and for many.",
        "explainFr": "« Uli bwanji ? » = comment ça va ? à un ami de ton âge. « Muli bwanji ? » est poli : pour les anciens et pour plusieurs."
      },
      {
        "id": "ny-s1c6-q16",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Imirirani, mwana wanga.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Imirirani, mwana wanga. »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Take the yam"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Prends l'igname"
        ],
        "explain": "\"Imirirani\" = stand up (polite): it is time to go.",
        "explainFr": "« Imirirani » = levez-vous : il est l'heure de partir.",
        "act": {
          "scene": "obi",
          "line": "Imirirani, mwana wanga.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1c6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Sister\" in Chichewa?",
        "questionFr": "Comment dit-on « Sœur » en chichewa ?",
        "correctAnswer": "Mlongo",
        "options": [
          "Kugwada",
          "Mlongo",
          "Mchimwene",
          "Mayi"
        ],
        "explain": "\"Mlongo\" = Sister.",
        "explainFr": "« Mlongo » = Sœur."
      },
      {
        "id": "ny-s1c6-q18",
        "type": "multiple-choice",
        "question": "What does \"Tsalani bwino\" mean?",
        "questionFr": "Que veut dire « Tsalani bwino » ?",
        "correctAnswer": "Stay well, goodbye",
        "options": [
          "Stay well, goodbye",
          "I am off, I am going",
          "Welcome",
          "Hello everyone"
        ],
        "correctAnswerFr": "Restez bien, au revoir",
        "optionsFr": [
          "Restez bien, au revoir",
          "Je m'en vais",
          "Bienvenue",
          "Bonjour à tous"
        ],
        "explain": "\"Tsalani bwino\" = stay well: said by the one who leaves.",
        "explainFr": "« Tsalani bwino » = restez bien : dit par celui qui part."
      },
      {
        "id": "ny-s1c6-q19",
        "type": "multiple-choice",
        "question": "You leave. What do you say to Agogo?",
        "questionFr": "Tu pars. Que dis-tu à Agogo ?",
        "correctAnswer": "Tsalani bwino, Agogo",
        "options": [
          "Tsalani bwino, Agogo",
          "Takulandirani, Agogo",
          "Pepani, Agogo",
          "Mwadzuka bwanji, Agogo"
        ]
      },
      {
        "id": "ny-s1c6-q20",
        "type": "multiple-choice",
        "question": "Kondwani's father greets you: \"Mwaswera bwanji!\" What do you answer?",
        "questionFr": "Le père de Kondwani te salue : « Mwaswera bwanji ! » Que réponds-tu ?",
        "correctAnswer": "Ndaswera bwino, Bambo",
        "options": [
          "Ndaswera bwino, Bambo",
          "Ndaswera bwino, Mayi",
          "Ndaswera bwino, mnzanga",
          "Gonani bwino"
        ]
      }
    ]
  },
  {
    "id": "ny-s1c-7",
    "stageId": "chichewa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Agogo's respect test",
    "titleFr": "L'épreuve du respect d'Agogo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-s1c7-q1",
        "type": "multiple-choice",
        "question": "The elder's respect test. He offers you a plate of food. What do you do?",
        "questionFr": "L'épreuve du respect. L'ancien t'offre une assiette. Que fais-tu ?",
        "correctAnswer": "Take it with both hands and say Zikomo",
        "options": [
          "Take it with both hands and say Zikomo",
          "Grab it with one hand, saying nothing",
          "Say Pitani bwino and leave",
          "Say Ayi"
        ],
        "correctAnswerFr": "La prendre des deux mains et dire Zikomo",
        "optionsFr": [
          "La prendre des deux mains et dire Zikomo",
          "L'attraper d'une main sans rien dire",
          "Dire Pitani bwino et partir",
          "Dire Ayi"
        ],
        "talk": {
          "who": "elder",
          "line": "Landirani, mwana wanga.",
          "wave": true,
          "reply": "Zikomo, Agogo!"
        }
      },
      {
        "id": "ny-s1c7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine, and you?\" in Chichewa?",
        "questionFr": "Comment dit-on « Je vais bien, et vous ? » en chichewa ?",
        "correctAnswer": "Ndili bwino, kaya inu?",
        "options": [
          "Kwanthawi yaitali",
          "Mnzanga",
          "Mwana wanga",
          "Ndili bwino, kaya inu?"
        ],
        "explain": "The polite answer: you are fine, and you ask back.",
        "explainFr": "La réponse polie : tu vas bien, et tu retournes la question."
      },
      {
        "id": "ny-s1c7-m2",
        "type": "multiple-choice",
        "question": "What does \"Banja\" mean?",
        "questionFr": "Que veut dire « Banja » ?",
        "correctAnswer": "Family",
        "options": [
          "Child",
          "Your mother",
          "Family",
          "Greetings to your mother"
        ],
        "correctAnswerFr": "Famille",
        "optionsFr": [
          "Enfant",
          "Votre mère",
          "Famille",
          "Bonjour à votre mère"
        ],
        "explain": "\"Banja\" = Family.",
        "explainFr": "« Banja » = Famille."
      },
      {
        "id": "ny-s1c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Chichewa?",
        "questionFr": "Comment dit-on « Père, monsieur » en chichewa ?",
        "correctAnswer": "Bambo",
        "options": [
          "Agogo",
          "Bambo",
          "Mchimwene",
          "Mlongo"
        ],
        "explain": "\"Bambo\" = Father, sir.",
        "explainFr": "« Bambo » = Père, monsieur."
      },
      {
        "id": "ny-s1c7-m4",
        "type": "multiple-choice",
        "question": "Kondwani's father greets you: \"Mwaswera bwanji!\" What do you answer?",
        "questionFr": "Le père de Kondwani te salue : « Mwaswera bwanji ! » Que réponds-tu ?",
        "correctAnswer": "Ndaswera bwino, Bambo",
        "options": [
          "Ndaswera bwino, Bambo",
          "Ndaswera bwino, Mayi",
          "Ndaswera bwino, mnzanga",
          "Gonani bwino"
        ]
      },
      {
        "id": "ny-s1c7-m5",
        "type": "multiple-choice",
        "question": "What does \"Agogo\" mean?",
        "questionFr": "Que veut dire « Agogo » ?",
        "correctAnswer": "Grandparent",
        "options": [
          "Kneeling (to greet)",
          "Grandparent",
          "Sister",
          "Brother"
        ],
        "correctAnswerFr": "Grand-parent",
        "optionsFr": [
          "S'agenouiller (pour saluer)",
          "Grand-parent",
          "Sœur",
          "Frère"
        ],
        "explain": "\"Agogo\" = grandfather or grandmother, and the respect word for any old person.",
        "explainFr": "« Agogo » = grand-père ou grand-mère, et le mot de respect pour toute personne âgée."
      },
      {
        "id": "ny-s1c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Chichewa?",
        "questionFr": "Comment dit-on « Mon enfant » en chichewa ?",
        "correctAnswer": "Mwana wanga",
        "options": [
          "Kwanthawi yaitali",
          "Uli bwanji?",
          "Mnzanga",
          "Mwana wanga"
        ],
        "explain": "\"Mwana wanga\" = My child.",
        "explainFr": "« Mwana wanga » = Mon enfant."
      },
      {
        "id": "ny-s1c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Pitani bwino\" mean?",
        "questionFr": "Que veut dire « Pitani bwino » ?",
        "correctAnswer": "Go well, goodbye",
        "options": [
          "We are fine",
          "Go well, goodbye",
          "Stay well, goodbye",
          "Hello everyone"
        ],
        "correctAnswerFr": "Allez bien, au revoir",
        "optionsFr": [
          "Nous allons bien",
          "Allez bien, au revoir",
          "Restez bien, au revoir",
          "Bonjour à tous"
        ],
        "explain": "\"Pitani bwino\" = go well: said to the one who leaves.",
        "explainFr": "« Pitani bwino » = allez bien : à celui qui part."
      },
      {
        "id": "ny-s1c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Chichewa?",
        "questionFr": "Comment dit-on « Je m'en vais » en chichewa ?",
        "correctAnswer": "Ndikupita",
        "options": [
          "Ndikupita",
          "Tili bwino",
          "Pitani bwino",
          "Muli bwanji nonse?"
        ],
        "explain": "\"Ndikupita\" = I am off, I am going.",
        "explainFr": "« Ndikupita » = Je m'en vais."
      },
      {
        "id": "ny-s1c7-m9",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Chonde, bweretsani madzi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Chonde, bweretsani madzi. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Take the yam"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Prends l'igname"
        ],
        "explain": "Bring the elder water, with both hands.",
        "explainFr": "Apporte de l'eau à l'ancien, avec les deux mains.",
        "act": {
          "scene": "obi",
          "line": "Chonde, bweretsani madzi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1c7-m10",
        "type": "multiple-choice",
        "question": "What does \"Mayi\" mean?",
        "questionFr": "Que veut dire « Mayi » ?",
        "correctAnswer": "Mother, madam",
        "options": [
          "Sister",
          "Mother, madam",
          "Father, sir",
          "Grandparent"
        ],
        "correctAnswerFr": "Mère, madame",
        "optionsFr": [
          "Sœur",
          "Mère, madame",
          "Père, monsieur",
          "Grand-parent"
        ],
        "explain": "\"Mayi\" = mother; also how you greet any older woman.",
        "explainFr": "« Mayi » = mère ; aussi pour saluer toute femme plus âgée."
      },
      {
        "id": "ny-s1c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Pepani\" mean?",
        "questionFr": "Que veut dire « Pepani » ?",
        "correctAnswer": "Sorry",
        "options": [
          "Your mother",
          "Sorry",
          "How is your family?",
          "Child"
        ],
        "correctAnswerFr": "Pardon, désolé",
        "optionsFr": [
          "Votre mère",
          "Pardon, désolé",
          "Comment va votre famille ?",
          "Enfant"
        ],
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      },
      {
        "id": "ny-s1c7-m12",
        "type": "multiple-choice",
        "question": "What does \"Uli bwanji?\" mean?",
        "questionFr": "Que veut dire « Uli bwanji? » ?",
        "correctAnswer": "How are you? (to a friend)",
        "options": [
          "Long time no see",
          "My friend",
          "My child",
          "How are you? (to a friend)"
        ],
        "correctAnswerFr": "Comment ça va ? (à un ami)",
        "optionsFr": [
          "Ça fait longtemps",
          "Mon ami",
          "Mon enfant",
          "Comment ça va ? (à un ami)"
        ],
        "explain": "\"Uli bwanji?\" = how are you? to a friend your age. \"Muli bwanji?\" is polite: for elders and for many.",
        "explainFr": "« Uli bwanji ? » = comment ça va ? à un ami de ton âge. « Muli bwanji ? » est poli : pour les anciens et pour plusieurs."
      },
      {
        "id": "ny-s1c7-m13",
        "type": "multiple-choice",
        "question": "What does \"Takulandirani\" mean?",
        "questionFr": "Que veut dire « Takulandirani » ?",
        "correctAnswer": "Welcome",
        "options": [
          "How are you all?",
          "Hello everyone",
          "I am off, I am going",
          "Welcome"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Comment allez-vous tous ?",
          "Bonjour à tous",
          "Je m'en vais",
          "Bienvenue"
        ],
        "explain": "\"Takulandirani\" = we have received you: welcome.",
        "explainFr": "« Takulandirani » = nous vous avons reçu : bienvenue."
      },
      {
        "id": "ny-s1c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Your mother\" in Chichewa?",
        "questionFr": "Comment dit-on « Votre mère » en chichewa ?",
        "correctAnswer": "Amayi anu",
        "options": [
          "Pepani",
          "Amayi anu",
          "Banja lanu lili bwanji?",
          "Moni kwa amayi anu"
        ],
        "explain": "\"Amayi\" = mother (respectful), \"anu\" = your.",
        "explainFr": "« Amayi » = mère (respectueux), « anu » = votre."
      },
      {
        "id": "ny-s1c7-m15",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Imirirani, mwana wanga.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Imirirani, mwana wanga. »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Take the yam"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Prends l'igname"
        ],
        "explain": "\"Imirirani\" = stand up (polite): it is time to go.",
        "explainFr": "« Imirirani » = levez-vous : il est l'heure de partir.",
        "act": {
          "scene": "obi",
          "line": "Imirirani, mwana wanga.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-s1c7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Go well, goodbye\" in Chichewa?",
        "questionFr": "Comment dit-on « Allez bien, au revoir » en chichewa ?",
        "correctAnswer": "Pitani bwino",
        "options": [
          "Pitani bwino",
          "Takulandirani",
          "Tsalani bwino",
          "Ndikupita"
        ],
        "explain": "\"Pitani bwino\" = go well: said to the one who leaves.",
        "explainFr": "« Pitani bwino » = allez bien : à celui qui part."
      },
      {
        "id": "ny-s1c7-m17",
        "type": "multiple-choice",
        "question": "What does \"Mwana wanga\" mean?",
        "questionFr": "Que veut dire « Mwana wanga » ?",
        "correctAnswer": "My child",
        "options": [
          "How are you? (to a friend)",
          "Long time no see",
          "My child",
          "I am fine, and you?"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Comment ça va ? (à un ami)",
          "Ça fait longtemps",
          "Mon enfant",
          "Je vais bien, et vous ?"
        ],
        "explain": "\"Mwana wanga\" = My child.",
        "explainFr": "« Mwana wanga » = Mon enfant."
      },
      {
        "id": "ny-s1c7-m18",
        "type": "type-answer",
        "question": "Type \"Family\" in Chichewa",
        "questionFr": "Écris « Famille » en chichewa",
        "correctAnswer": "Banja",
        "explain": "\"Banja\" = Family.",
        "explainFr": "« Banja » = Famille."
      },
      {
        "id": "ny-s1c7-q20",
        "type": "multiple-choice",
        "question": "The elder smiles: \"Ndinu mwana wabwino!\" What does it mean?",
        "questionFr": "L'ancien sourit : « Ndinu mwana wabwino ! » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "You are a good child",
        "options": [
          "You are a good child",
          "You are late",
          "You are a drummer",
          "You are hungry"
        ],
        "correctAnswerFr": "Tu es un bon enfant",
        "optionsFr": [
          "Tu es un bon enfant",
          "Tu es en retard",
          "Tu es tambourineur",
          "Tu as faim"
        ],
        "explain": "\"Ndinu\" = you are (polite), \"mwana wabwino\" = a good child. That is you now!",
        "explainFr": "« Ndinu » = vous êtes, « mwana wabwino » = un bon enfant. C'est toi maintenant !",
        "talk": {
          "who": "elder",
          "line": "Ndinu mwana wabwino!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // >>> stage-2 (art/lessons/chichewa_stage2.py)
  {
    "id": "ny-k2a-1",
    "stageId": "chichewa-stage-2",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Odi! Lowani! Arriving at Agogo's bwalo",
    "titleFr": "Odi ! Lowani ! Arriver au bwalo d'Agogo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2a1-q1",
        "type": "multiple-choice",
        "question": "You reach Agogo Banda's home. He greets you at the bwalo. What does he say?",
        "questionFr": "Tu arrives chez Agogo Banda. Il t'accueille au bwalo. Que dit-il ?",
        "correctAnswer": "Welcome",
        "options": [
          "Welcome",
          "Goodbye",
          "Sorry",
          "Go away"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Bienvenue",
          "Au revoir",
          "Pardon",
          "Va-t-en"
        ],
        "talk": {
          "who": "elder",
          "line": "Takulandirani, mwana wanga!",
          "wave": true,
          "reply": "Zikomo, Agogo!"
        }
      },
      {
        "id": "ny-k2a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Bwalo\" mean?",
        "questionFr": "Que veut dire « Bwalo » ?",
        "correctAnswer": "Meeting place of the village",
        "options": [
          "Guest, visitor",
          "Welcome",
          "Sit down",
          "Meeting place of the village"
        ],
        "correctAnswerFr": "Lieu de réunion du village",
        "optionsFr": [
          "Invité, visiteur",
          "Bienvenue",
          "Asseyez-vous",
          "Lieu de réunion du village"
        ],
        "explain": "\"Bwalo\" = the open ground by the village head's house where people meet and talk.",
        "explainFr": "« Bwalo » = la place près de la maison du chef où l'on se réunit et parle."
      },
      {
        "id": "ny-k2a1-q3",
        "type": "multiple-choice",
        "question": "What does \"Wamkulu\" mean?",
        "questionFr": "Que veut dire « Wamkulu » ?",
        "correctAnswer": "Elder, older person",
        "options": [
          "Elder, older person",
          "Welcome",
          "Guest, visitor",
          "May I come in? (at the door)"
        ],
        "correctAnswerFr": "Ancien, aîné",
        "optionsFr": [
          "Ancien, aîné",
          "Bienvenue",
          "Invité, visiteur",
          "Je peux entrer ? (à la porte)"
        ],
        "explain": "\"Wamkulu\" = Elder, older person.",
        "explainFr": "« Wamkulu » = Ancien, aîné."
      },
      {
        "id": "ny-k2a1-q4",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Takulandirani. Khalani pansi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Takulandirani. Khalani pansi. »",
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
        "explain": "The elder welcomes you and asks you to sit.",
        "explainFr": "L'ancien t'accueille et te demande de t'asseoir.",
        "act": {
          "scene": "obi",
          "line": "Takulandirani. Khalani pansi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2a1-q5",
        "type": "multiple-choice",
        "question": "What does \"Takulandirani\" mean?",
        "questionFr": "Que veut dire « Takulandirani » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Sit down",
          "May I come in? (at the door)",
          "Welcome",
          "Elder, older person"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Asseyez-vous",
          "Je peux entrer ? (à la porte)",
          "Bienvenue",
          "Ancien, aîné"
        ],
        "explain": "\"Takulandirani\" = Welcome.",
        "explainFr": "« Takulandirani » = Bienvenue."
      },
      {
        "id": "ny-k2a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Khalani pansi\" mean?",
        "questionFr": "Que veut dire « Khalani pansi » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Come in",
          "Sit down",
          "Guest, visitor",
          "Meeting place of the village"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Entrez",
          "Asseyez-vous",
          "Invité, visiteur",
          "Lieu de réunion du village"
        ],
        "explain": "\"Khalani\" = sit, stay (polite); \"pansi\" = down.",
        "explainFr": "« Khalani » = asseyez-vous, restez ; « pansi » = en bas."
      },
      {
        "id": "ny-k2a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Mlendo\" mean?",
        "questionFr": "Que veut dire « Mlendo » ?",
        "correctAnswer": "Guest, visitor",
        "options": [
          "Guest, visitor",
          "Elder, older person",
          "Welcome",
          "Meeting place of the village"
        ],
        "correctAnswerFr": "Invité, visiteur",
        "optionsFr": [
          "Invité, visiteur",
          "Ancien, aîné",
          "Bienvenue",
          "Lieu de réunion du village"
        ],
        "explain": "\"Mlendo\" = Guest, visitor.",
        "explainFr": "« Mlendo » = Invité, visiteur."
      },
      {
        "id": "ny-k2a1-q8",
        "type": "multiple-choice",
        "question": "A guest sits down in a Malawian home. What comes first?",
        "questionFr": "Un invité s'assoit dans une maison malawite. Que vient-il en premier ?",
        "correctAnswer": "Water to drink",
        "options": [
          "Water to drink",
          "A bill to pay",
          "A song",
          "A test"
        ],
        "correctAnswerFr": "De l'eau à boire",
        "optionsFr": [
          "De l'eau à boire",
          "Une note à payer",
          "Une chanson",
          "Un examen"
        ],
        "explain": "The host offers water and a seat first, then the greetings, then asks why you have come.",
        "explainFr": "L'hôte offre d'abord de l'eau et un siège, puis les salutations, puis demande pourquoi tu viens."
      },
      {
        "id": "ny-k2a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Odi!\" mean?",
        "questionFr": "Que veut dire « Odi! » ?",
        "correctAnswer": "May I come in? (at the door)",
        "options": [
          "Guest, visitor",
          "May I come in? (at the door)",
          "Elder, older person",
          "Come in"
        ],
        "correctAnswerFr": "Je peux entrer ? (à la porte)",
        "optionsFr": [
          "Invité, visiteur",
          "Je peux entrer ? (à la porte)",
          "Ancien, aîné",
          "Entrez"
        ],
        "explain": "\"Odi!\" = what you call at a door or a yard instead of knocking. The answer: \"Lowani!\" = come in.",
        "explainFr": "« Odi ! » = ce qu'on crie à une porte au lieu de frapper. La réponse : « Lowani ! » = entrez."
      },
      {
        "id": "ny-k2a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Lowani\" mean?",
        "questionFr": "Que veut dire « Lowani » ?",
        "correctAnswer": "Come in",
        "options": [
          "Meeting place of the village",
          "Guest, visitor",
          "Come in",
          "Sit down"
        ],
        "correctAnswerFr": "Entrez",
        "optionsFr": [
          "Lieu de réunion du village",
          "Invité, visiteur",
          "Entrez",
          "Asseyez-vous"
        ],
        "explain": "\"Lowani\" = Come in.",
        "explainFr": "« Lowani » = Entrez."
      },
      {
        "id": "ny-k2a1-q11",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Bweretsani madzi a mlendo.\"",
        "questionFr": "Fais ce que dit Chikondi : « Bweretsani madzi a mlendo. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"A mlendo\" = for the guest.",
        "explainFr": "« A mlendo » = pour l'invité.",
        "act": {
          "scene": "obi",
          "line": "Bweretsani madzi a mlendo.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2a1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, older person\" in Chichewa?",
        "questionFr": "Comment dit-on « Ancien, aîné » en chichewa ?",
        "correctAnswer": "Wamkulu",
        "options": [
          "Khalani pansi",
          "Mlendo",
          "Odi!",
          "Wamkulu"
        ],
        "explain": "\"Wamkulu\" = Elder, older person.",
        "explainFr": "« Wamkulu » = Ancien, aîné."
      },
      {
        "id": "ny-k2a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Chichewa?",
        "questionFr": "Comment dit-on « Asseyez-vous » en chichewa ?",
        "correctAnswer": "Khalani pansi",
        "options": [
          "Mlendo",
          "Khalani pansi",
          "Lowani",
          "Odi!"
        ],
        "explain": "\"Khalani\" = sit, stay (polite); \"pansi\" = down.",
        "explainFr": "« Khalani » = asseyez-vous, restez ; « pansi » = en bas."
      },
      {
        "id": "ny-k2a1-q14",
        "type": "multiple-choice",
        "question": "You call \"Odi!\" at the door. Agogo answers \"Lowani!\" What does he mean?",
        "questionFr": "Tu cries « Odi ! » à la porte. Agogo répond « Lowani ! » Que veut-il dire ?",
        "correctAnswer": "Come in",
        "options": [
          "Come in",
          "Go away",
          "Sit down",
          "Wait"
        ],
        "correctAnswerFr": "Entrez",
        "optionsFr": [
          "Entrez",
          "Va-t-en",
          "Assieds-toi",
          "Attends"
        ],
        "talk": {
          "who": "elder",
          "line": "Lowani!",
          "wave": true
        }
      },
      {
        "id": "ny-k2a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Meeting place of the village\" in Chichewa?",
        "questionFr": "Comment dit-on « Lieu de réunion du village » en chichewa ?",
        "correctAnswer": "Bwalo",
        "options": [
          "Khalani pansi",
          "Mlendo",
          "Bwalo",
          "Lowani"
        ],
        "explain": "\"Bwalo\" = the open ground by the village head's house where people meet and talk.",
        "explainFr": "« Bwalo » = la place près de la maison du chef où l'on se réunit et parle."
      },
      {
        "id": "ny-k2a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Come in\" in Chichewa?",
        "questionFr": "Comment dit-on « Entrez » en chichewa ?",
        "correctAnswer": "Lowani",
        "options": [
          "Khalani pansi",
          "Wamkulu",
          "Odi!",
          "Lowani"
        ],
        "explain": "\"Lowani\" = Come in.",
        "explainFr": "« Lowani » = Entrez."
      },
      {
        "id": "ny-k2a1-q17",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Bwerani kuno, mlendo.\"",
        "questionFr": "Fais ce que dit Chikondi : « Bwerani kuno, mlendo. »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Ramasse le panier"
        ],
        "explain": "Chikondi calls the guest over: you!",
        "explainFr": "Chikondi appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "Bwerani kuno, mlendo.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"May I come in? (at the door)\" in Chichewa?",
        "questionFr": "Comment dit-on « Je peux entrer ? (à la porte) » en chichewa ?",
        "correctAnswer": "Odi!",
        "options": [
          "Wamkulu",
          "Odi!",
          "Takulandirani",
          "Lowani"
        ],
        "explain": "\"Odi!\" = what you call at a door or a yard instead of knocking. The answer: \"Lowani!\" = come in.",
        "explainFr": "« Odi ! » = ce qu'on crie à une porte au lieu de frapper. La réponse : « Lowani ! » = entrez."
      },
      {
        "id": "ny-k2a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Chichewa?",
        "questionFr": "Comment dit-on « Bienvenue » en chichewa ?",
        "correctAnswer": "Takulandirani",
        "options": [
          "Bwalo",
          "Lowani",
          "Mlendo",
          "Takulandirani"
        ],
        "explain": "\"Takulandirani\" = Welcome.",
        "explainFr": "« Takulandirani » = Bienvenue."
      },
      {
        "id": "ny-k2a1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, visitor\" in Chichewa?",
        "questionFr": "Comment dit-on « Invité, visiteur » en chichewa ?",
        "correctAnswer": "Mlendo",
        "options": [
          "Mlendo",
          "Wamkulu",
          "Bwalo",
          "Lowani"
        ],
        "explain": "\"Mlendo\" = Guest, visitor.",
        "explainFr": "« Mlendo » = Invité, visiteur."
      }
    ]
  },
  {
    "id": "ny-k2a-2",
    "stageId": "chichewa-stage-2",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Chonde ndi Zikomo: please and thank you",
    "titleFr": "Chonde ndi Zikomo : s'il vous plaît et merci",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2a2-q1",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Chonde, ndipatseni madzi, mwana wanga.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Chonde, ndipatseni madzi, mwana wanga. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"Ndipatseni madzi\" = give me water: the elder asks politely.",
        "explainFr": "« Ndipatseni madzi » = donnez-moi de l'eau : l'ancien demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Chonde, ndipatseni madzi, mwana wanga.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Ndapempha\" mean?",
        "questionFr": "Que veut dire « Ndapempha » ?",
        "correctAnswer": "Please, I ask you",
        "options": [
          "Sweet potato",
          "No problem, you're welcome",
          "Thank you very much",
          "Please, I ask you"
        ],
        "correctAnswerFr": "Je vous en prie",
        "optionsFr": [
          "Patate douce",
          "Pas de problème, de rien",
          "Merci beaucoup",
          "Je vous en prie"
        ],
        "explain": "\"Ndapempha\" = I ask, I beg: a very polite please.",
        "explainFr": "« Ndapempha » = je demande : un s'il vous plaît très poli."
      },
      {
        "id": "ny-k2a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Zikomo kwambiri\" mean?",
        "questionFr": "Que veut dire « Zikomo kwambiri » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Take, receive (polite)",
          "Bring me (polite)",
          "Thank you very much",
          "Please, I ask you"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Prenez, recevez",
          "Apportez-moi",
          "Merci beaucoup",
          "Je vous en prie"
        ],
        "explain": "\"Zikomo kwambiri\" = Thank you very much.",
        "explainFr": "« Zikomo kwambiri » = Merci beaucoup."
      },
      {
        "id": "ny-k2a2-q4",
        "type": "multiple-choice",
        "question": "What does \"Palibe vuto\" mean?",
        "questionFr": "Que veut dire « Palibe vuto » ?",
        "correctAnswer": "No problem, you're welcome",
        "options": [
          "Please, I ask you",
          "Thank you very much",
          "No problem, you're welcome",
          "Sweet potato"
        ],
        "correctAnswerFr": "Pas de problème, de rien",
        "optionsFr": [
          "Je vous en prie",
          "Merci beaucoup",
          "Pas de problème, de rien",
          "Patate douce"
        ],
        "explain": "\"Palibe vuto\" = No problem, you're welcome.",
        "explainFr": "« Palibe vuto » = Pas de problème, de rien."
      },
      {
        "id": "ny-k2a2-q5",
        "type": "multiple-choice",
        "question": "Agogo says \"Zikomo kwambiri!\" What do you answer?",
        "questionFr": "Agogo dit « Zikomo kwambiri ! » Que réponds-tu ?",
        "correctAnswer": "Palibe vuto",
        "options": [
          "Palibe vuto",
          "Takulandirani",
          "Khalani pansi",
          "Pepani"
        ],
        "talk": {
          "who": "elder",
          "line": "Zikomo kwambiri!",
          "wave": true,
          "reply": "Palibe vuto, Agogo!"
        }
      },
      {
        "id": "ny-k2a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Mbatata\" mean?",
        "questionFr": "Que veut dire « Mbatata » ?",
        "correctAnswer": "Sweet potato",
        "options": [
          "Thank you very much",
          "Sweet potato",
          "Please, I ask you",
          "Bring me (polite)"
        ],
        "correctAnswerFr": "Patate douce",
        "optionsFr": [
          "Merci beaucoup",
          "Patate douce",
          "Je vous en prie",
          "Apportez-moi"
        ],
        "explain": "\"Mbatata\" = Sweet potato.",
        "explainFr": "« Mbatata » = Patate douce."
      },
      {
        "id": "ny-k2a2-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndibweretsereni\" mean?",
        "questionFr": "Que veut dire « Ndibweretsereni » ?",
        "correctAnswer": "Bring me (polite)",
        "options": [
          "Please, I ask you",
          "Bring me (polite)",
          "Sweet potato",
          "Take, receive (polite)"
        ],
        "correctAnswerFr": "Apportez-moi",
        "optionsFr": [
          "Je vous en prie",
          "Apportez-moi",
          "Patate douce",
          "Prenez, recevez"
        ],
        "explain": "\"Ndibweretsereni\" = Bring me (polite).",
        "explainFr": "« Ndibweretsereni » = Apportez-moi."
      },
      {
        "id": "ny-k2a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Landirani\" mean?",
        "questionFr": "Que veut dire « Landirani » ?",
        "correctAnswer": "Take, receive (polite)",
        "options": [
          "Bring me (polite)",
          "Please, I ask you",
          "Take, receive (polite)",
          "No problem, you're welcome"
        ],
        "correctAnswerFr": "Prenez, recevez",
        "optionsFr": [
          "Apportez-moi",
          "Je vous en prie",
          "Prenez, recevez",
          "Pas de problème, de rien"
        ],
        "explain": "\"Landirani\" = Take, receive (polite).",
        "explainFr": "« Landirani » = Prenez, recevez."
      },
      {
        "id": "ny-k2a2-q9",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Chonde, ndibweretsereni mbatata.\"",
        "questionFr": "Fais ce que dit Chikondi : « Chonde, ndibweretsereni mbatata. »",
        "correctAnswer": "Bring the yam",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the yam"
        ],
        "correctAnswerFr": "Apporte l'igname",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte l'igname"
        ],
        "explain": "\"Ndibweretsereni mbatata\" = bring me the sweet potato.",
        "explainFr": "« Ndibweretsereni mbatata » = apportez-moi la patate douce.",
        "act": {
          "scene": "obi",
          "line": "Chonde, ndibweretsereni mbatata.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2a2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Chichewa?",
        "questionFr": "Comment dit-on « Merci beaucoup » en chichewa ?",
        "correctAnswer": "Zikomo kwambiri",
        "options": [
          "Palibe vuto",
          "Ndibweretsereni",
          "Mbatata",
          "Zikomo kwambiri"
        ],
        "explain": "\"Zikomo kwambiri\" = Thank you very much.",
        "explainFr": "« Zikomo kwambiri » = Merci beaucoup."
      },
      {
        "id": "ny-k2a2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Take, receive (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Prenez, recevez » en chichewa ?",
        "correctAnswer": "Landirani",
        "options": [
          "Landirani",
          "Ndibweretsereni",
          "Palibe vuto",
          "Ndapempha"
        ],
        "explain": "\"Landirani\" = Take, receive (polite).",
        "explainFr": "« Landirani » = Prenez, recevez."
      },
      {
        "id": "ny-k2a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sweet potato\" in Chichewa?",
        "questionFr": "Comment dit-on « Patate douce » en chichewa ?",
        "correctAnswer": "Mbatata",
        "options": [
          "Palibe vuto",
          "Zikomo kwambiri",
          "Mbatata",
          "Ndapempha"
        ],
        "explain": "\"Mbatata\" = Sweet potato.",
        "explainFr": "« Mbatata » = Patate douce."
      },
      {
        "id": "ny-k2a2-q13",
        "type": "multiple-choice",
        "question": "Kondwani hands you a sweet potato: \"Landirani!\" What does he mean?",
        "questionFr": "Kondwani te tend une patate douce : « Landirani ! » Que veut-il dire ?",
        "correctAnswer": "Take it",
        "options": [
          "Take it",
          "Throw it",
          "Cook it",
          "Sell it"
        ],
        "correctAnswerFr": "Prends-la",
        "optionsFr": [
          "Prends-la",
          "Lance-la",
          "Cuis-la",
          "Vends-la"
        ],
        "talk": {
          "who": "ugo",
          "line": "Landirani!",
          "reply": "Zikomo!"
        }
      },
      {
        "id": "ny-k2a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Please, I ask you\" in Chichewa?",
        "questionFr": "Comment dit-on « Je vous en prie » en chichewa ?",
        "correctAnswer": "Ndapempha",
        "options": [
          "Zikomo kwambiri",
          "Ndibweretsereni",
          "Mbatata",
          "Ndapempha"
        ],
        "explain": "\"Ndapempha\" = I ask, I beg: a very polite please.",
        "explainFr": "« Ndapempha » = je demande : un s'il vous plaît très poli."
      },
      {
        "id": "ny-k2a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Bring me (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Apportez-moi » en chichewa ?",
        "correctAnswer": "Ndibweretsereni",
        "options": [
          "Ndibweretsereni",
          "Mbatata",
          "Zikomo kwambiri",
          "Landirani"
        ],
        "explain": "\"Ndibweretsereni\" = Bring me (polite).",
        "explainFr": "« Ndibweretsereni » = Apportez-moi."
      },
      {
        "id": "ny-k2a2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"No problem, you're welcome\" in Chichewa?",
        "questionFr": "Comment dit-on « Pas de problème, de rien » en chichewa ?",
        "correctAnswer": "Palibe vuto",
        "options": [
          "Mbatata",
          "Ndapempha",
          "Palibe vuto",
          "Zikomo kwambiri"
        ],
        "explain": "\"Palibe vuto\" = No problem, you're welcome.",
        "explainFr": "« Palibe vuto » = Pas de problème, de rien."
      },
      {
        "id": "ny-k2a2-q17",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Ndapempha, nyamula dengu langa.\"",
        "questionFr": "Fais ce que dit Chikondi : « Ndapempha, nyamula dengu langa. »",
        "correctAnswer": "Pick up the basket",
        "options": [
          "Sit down",
          "Bring water",
          "Take the yam",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Ramasse le panier",
        "optionsFr": [
          "Assieds-toi",
          "Apporte de l'eau",
          "Prends l'igname",
          "Ramasse le panier"
        ],
        "explain": "Help her: take her basket.",
        "explainFr": "Aide-la : prends son panier.",
        "act": {
          "scene": "obi",
          "line": "Ndapempha, nyamula dengu langa.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2a2-q18",
        "type": "type-answer",
        "question": "Type \"No problem, you're welcome\" in Chichewa",
        "questionFr": "Écris « Pas de problème, de rien » en chichewa",
        "correctAnswer": "Palibe vuto",
        "explain": "\"Palibe vuto\" = No problem, you're welcome.",
        "explainFr": "« Palibe vuto » = Pas de problème, de rien."
      },
      {
        "id": "ny-k2a2-q19",
        "type": "type-answer",
        "question": "Type \"Please, I ask you\" in Chichewa",
        "questionFr": "Écris « Je vous en prie » en chichewa",
        "correctAnswer": "Ndapempha",
        "explain": "\"Ndapempha\" = I ask, I beg: a very polite please.",
        "explainFr": "« Ndapempha » = je demande : un s'il vous plaît très poli."
      },
      {
        "id": "ny-k2a2-q20",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Chichewa",
        "questionFr": "Écris « Merci beaucoup » en chichewa",
        "correctAnswer": "Zikomo kwambiri",
        "explain": "\"Zikomo kwambiri\" = Thank you very much.",
        "explainFr": "« Zikomo kwambiri » = Merci beaucoup."
      }
    ]
  },
  {
    "id": "ny-k2a-3",
    "stageId": "chichewa-stage-2",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Pepani! Saying sorry",
    "titleFr": "Pepani ! Demander pardon",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2a3-q1",
        "type": "multiple-choice",
        "question": "What does \"Pepani\" mean?",
        "questionFr": "Que veut dire « Pepani » ?",
        "correctAnswer": "Sorry",
        "options": [
          "Sorry",
          "I am hurt",
          "So sorry",
          "Do not worry"
        ],
        "correctAnswerFr": "Pardon, désolé",
        "optionsFr": [
          "Pardon, désolé",
          "Je me suis blessé",
          "Vraiment désolé",
          "Ne vous inquiétez pas"
        ],
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      },
      {
        "id": "ny-k2a3-q2",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Dengu lagwa! Chonde, tola dengu.\"",
        "questionFr": "Fais ce que dit Chikondi : « Dengu lagwa! Chonde, tola dengu. »",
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
        "explain": "\"Lagwa\" = it fell; \"tola\" = pick up.",
        "explainFr": "« Lagwa » = c'est tombé ; « tola » = ramasse.",
        "act": {
          "scene": "obi",
          "line": "Dengu lagwa! Chonde, tola dengu.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ndalakwa\" mean?",
        "questionFr": "Que veut dire « Ndalakwa » ?",
        "correctAnswer": "I made a mistake",
        "options": [
          "Do not worry",
          "Sorry",
          "I am hurt",
          "I made a mistake"
        ],
        "correctAnswerFr": "Je me suis trompé",
        "optionsFr": [
          "Ne vous inquiétez pas",
          "Pardon, désolé",
          "Je me suis blessé",
          "Je me suis trompé"
        ],
        "explain": "\"Nda-lakwa\" = I went wrong.",
        "explainFr": "« Nda-lakwa » = je me suis trompé."
      },
      {
        "id": "ny-k2a3-q4",
        "type": "multiple-choice",
        "question": "What does \"Lagwa\" mean?",
        "questionFr": "Que veut dire « Lagwa » ?",
        "correctAnswer": "It fell",
        "options": [
          "I made a mistake",
          "It fell",
          "Sorry",
          "I am hurt"
        ],
        "correctAnswerFr": "Ça est tombé",
        "optionsFr": [
          "Je me suis trompé",
          "Ça est tombé",
          "Pardon, désolé",
          "Je me suis blessé"
        ],
        "explain": "\"Lagwa\" = It fell.",
        "explainFr": "« Lagwa » = Ça est tombé."
      },
      {
        "id": "ny-k2a3-q5",
        "type": "multiple-choice",
        "question": "You knock over Agogo's cup. What do you say?",
        "questionFr": "Tu renverses la tasse d'Agogo. Que dis-tu ?",
        "correctAnswer": "Pepani, Agogo",
        "options": [
          "Pepani, Agogo",
          "Takulandirani, Agogo",
          "Lowani, Agogo",
          "Tiyeni, Agogo"
        ],
        "explain": "\"Pepani\" = I am sorry.",
        "explainFr": "« Pepani » = je suis désolé."
      },
      {
        "id": "ny-k2a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndavulala\" mean?",
        "questionFr": "Que veut dire « Ndavulala » ?",
        "correctAnswer": "I am hurt",
        "options": [
          "I am hurt",
          "So sorry",
          "Sorry",
          "Do not worry"
        ],
        "correctAnswerFr": "Je me suis blessé",
        "optionsFr": [
          "Je me suis blessé",
          "Vraiment désolé",
          "Pardon, désolé",
          "Ne vous inquiétez pas"
        ],
        "explain": "\"Ndavulala\" = I am hurt.",
        "explainFr": "« Ndavulala » = Je me suis blessé."
      },
      {
        "id": "ny-k2a3-q7",
        "type": "multiple-choice",
        "question": "What does \"Musadandaule\" mean?",
        "questionFr": "Que veut dire « Musadandaule » ?",
        "correctAnswer": "Do not worry",
        "options": [
          "It fell",
          "So sorry",
          "Do not worry",
          "I made a mistake"
        ],
        "correctAnswerFr": "Ne vous inquiétez pas",
        "optionsFr": [
          "Ça est tombé",
          "Vraiment désolé",
          "Ne vous inquiétez pas",
          "Je me suis trompé"
        ],
        "explain": "\"Musadandaule\" = do not worry, never mind.",
        "explainFr": "« Musadandaule » = ne vous inquiétez pas, ce n'est rien."
      },
      {
        "id": "ny-k2a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Pepani kwambiri\" mean?",
        "questionFr": "Que veut dire « Pepani kwambiri » ?",
        "correctAnswer": "So sorry",
        "options": [
          "So sorry",
          "I made a mistake",
          "Sorry",
          "It fell"
        ],
        "correctAnswerFr": "Vraiment désolé",
        "optionsFr": [
          "Vraiment désolé",
          "Je me suis trompé",
          "Pardon, désolé",
          "Ça est tombé"
        ],
        "explain": "\"Pepani kwambiri\" = So sorry.",
        "explainFr": "« Pepani kwambiri » = Vraiment désolé."
      },
      {
        "id": "ny-k2a3-q9",
        "type": "multiple-choice",
        "question": "Agogo answers \"Musadandaule, palibe vuto.\" What does he mean?",
        "questionFr": "Agogo répond « Musadandaule, palibe vuto. » Que veut-il dire ?",
        "correctAnswer": "Never mind, no problem",
        "options": [
          "Never mind, no problem",
          "Go home now",
          "Pay for the cup",
          "Say it again"
        ],
        "correctAnswerFr": "Ce n'est rien, pas de problème",
        "optionsFr": [
          "Ce n'est rien, pas de problème",
          "Rentre maintenant",
          "Paie la tasse",
          "Répète"
        ],
        "talk": {
          "who": "elder",
          "line": "Musadandaule, palibe vuto."
        }
      },
      {
        "id": "ny-k2a3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"I am hurt\" in Chichewa?",
        "questionFr": "Comment dit-on « Je me suis blessé » en chichewa ?",
        "correctAnswer": "Ndavulala",
        "options": [
          "Musadandaule",
          "Pepani kwambiri",
          "Pepani",
          "Ndavulala"
        ],
        "explain": "\"Ndavulala\" = I am hurt.",
        "explainFr": "« Ndavulala » = Je me suis blessé."
      },
      {
        "id": "ny-k2a3-q11",
        "type": "type-answer",
        "question": "Type \"Sorry\" in Chichewa",
        "questionFr": "Écris « Pardon, désolé » en chichewa",
        "correctAnswer": "Pepani",
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      },
      {
        "id": "ny-k2a3-q12",
        "type": "type-answer",
        "question": "Type \"It fell\" in Chichewa",
        "questionFr": "Écris « Ça est tombé » en chichewa",
        "correctAnswer": "Lagwa",
        "explain": "\"Lagwa\" = It fell.",
        "explainFr": "« Lagwa » = Ça est tombé."
      },
      {
        "id": "ny-k2a3-q13",
        "type": "multiple-choice",
        "question": "You gave the wrong answer. What do you say?",
        "questionFr": "Tu as donné la mauvaise réponse. Que dis-tu ?",
        "correctAnswer": "Ndalakwa",
        "options": [
          "Ndalakwa",
          "Lagwa",
          "Lowani",
          "Landirani"
        ]
      },
      {
        "id": "ny-k2a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Chichewa?",
        "questionFr": "Comment dit-on « Pardon, désolé » en chichewa ?",
        "correctAnswer": "Pepani",
        "options": [
          "Musadandaule",
          "Ndavulala",
          "Pepani",
          "Lagwa"
        ],
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      },
      {
        "id": "ny-k2a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"It fell\" in Chichewa?",
        "questionFr": "Comment dit-on « Ça est tombé » en chichewa ?",
        "correctAnswer": "Lagwa",
        "options": [
          "Lagwa",
          "Ndavulala",
          "Ndalakwa",
          "Musadandaule"
        ],
        "explain": "\"Lagwa\" = It fell.",
        "explainFr": "« Lagwa » = Ça est tombé."
      },
      {
        "id": "ny-k2a3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Chichewa?",
        "questionFr": "Comment dit-on « Je me suis trompé » en chichewa ?",
        "correctAnswer": "Ndalakwa",
        "options": [
          "Musadandaule",
          "Pepani kwambiri",
          "Lagwa",
          "Ndalakwa"
        ],
        "explain": "\"Nda-lakwa\" = I went wrong.",
        "explainFr": "« Nda-lakwa » = je me suis trompé."
      },
      {
        "id": "ny-k2a3-q17",
        "type": "multiple-choice",
        "question": "Chikondi cut her finger in the kitchen. What do you say?",
        "questionFr": "Chikondi s'est coupé le doigt à la cuisine. Que dis-tu ?",
        "correctAnswer": "Pepani kwambiri",
        "options": [
          "Pepani kwambiri",
          "Ndalakwa",
          "Palibe vuto",
          "Lowani"
        ],
        "talk": {
          "who": "ada",
          "line": "Ndavulala!",
          "reply": "Pepani kwambiri!"
        }
      },
      {
        "id": "ny-k2a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry\" in Chichewa?",
        "questionFr": "Comment dit-on « Vraiment désolé » en chichewa ?",
        "correctAnswer": "Pepani kwambiri",
        "options": [
          "Ndavulala",
          "Lagwa",
          "Musadandaule",
          "Pepani kwambiri"
        ],
        "explain": "\"Pepani kwambiri\" = So sorry.",
        "explainFr": "« Pepani kwambiri » = Vraiment désolé."
      },
      {
        "id": "ny-k2a3-q19",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Chichewa",
        "questionFr": "Écris « Je me suis trompé » en chichewa",
        "correctAnswer": "Ndalakwa",
        "explain": "\"Nda-lakwa\" = I went wrong.",
        "explainFr": "« Nda-lakwa » = je me suis trompé."
      },
      {
        "id": "ny-k2a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Do not worry\" in Chichewa?",
        "questionFr": "Comment dit-on « Ne vous inquiétez pas » en chichewa ?",
        "correctAnswer": "Musadandaule",
        "options": [
          "Musadandaule",
          "Ndalakwa",
          "Ndavulala",
          "Pepani"
        ],
        "explain": "\"Musadandaule\" = do not worry, never mind.",
        "explainFr": "« Musadandaule » = ne vous inquiétez pas, ce n'est rien."
      }
    ]
  },
  {
    "id": "ny-k2a-4",
    "stageId": "chichewa-stage-2",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Bwera! Pita! Mphatso's ng'oma and the dance",
    "titleFr": "Bwera ! Pita ! Le ng'oma de Mphatso et la danse",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2a4-q1",
        "type": "multiple-choice",
        "question": "Mphatso beats the ng'oma and calls \"Tivine!\" What does he want?",
        "questionFr": "Mphatso frappe le ng'oma et crie « Tivine ! » Que veut-il ?",
        "correctAnswer": "To dance together",
        "options": [
          "To dance together",
          "To eat together",
          "To go to sleep",
          "To be quiet"
        ],
        "correctAnswerFr": "Danser ensemble",
        "optionsFr": [
          "Danser ensemble",
          "Manger ensemble",
          "Aller dormir",
          "Se taire"
        ],
        "explain": "\"Tivine\" = let us dance. The Gule Wamkulu masked dance of the Chewa is on the UNESCO heritage list (2005).",
        "explainFr": "« Tivine » = dansons. La danse masquée Gule Wamkulu des Chewa est au patrimoine de l'UNESCO (2005)."
      },
      {
        "id": "ny-k2a4-q2",
        "type": "multiple-choice",
        "question": "What does \"Ng'oma\" mean?",
        "questionFr": "Que veut dire « Ng'oma » ?",
        "correctAnswer": "Drum",
        "options": [
          "Drum",
          "Come",
          "A dance",
          "Go"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "Tambour",
          "Viens",
          "Une danse",
          "Va"
        ],
        "explain": "\"Ng'oma\" = Drum.",
        "explainFr": "« Ng'oma » = Tambour."
      },
      {
        "id": "ny-k2a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Vina\" mean?",
        "questionFr": "Que veut dire « Vina » ?",
        "correctAnswer": "Dance",
        "options": [
          "Drum",
          "Dance",
          "Go",
          "Stand up"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Tambour",
          "Danse",
          "Va",
          "Lève-toi"
        ],
        "explain": "\"Vina\" = dance! \"Tivine\" = let us dance.",
        "explainFr": "« Vina » = danse ! « Tivine » = dansons."
      },
      {
        "id": "ny-k2a4-q4",
        "type": "multiple-choice",
        "question": "Do what Mphatso says: \"Imirira!\"",
        "questionFr": "Fais ce que dit Mphatso : « Imirira! »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Bring water",
          "Go left"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Apporte de l'eau",
          "Va à gauche"
        ],
        "explain": "\"Imirira\" = stand up.",
        "explainFr": "« Imirira » = lève-toi.",
        "act": {
          "scene": "obi",
          "line": "Imirira!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ny-k2a4-q5",
        "type": "multiple-choice",
        "question": "What does \"Gule\" mean?",
        "questionFr": "Que veut dire « Gule » ?",
        "correctAnswer": "A dance",
        "options": [
          "A dance",
          "Come",
          "Drum",
          "Song, music"
        ],
        "correctAnswerFr": "Une danse",
        "optionsFr": [
          "Une danse",
          "Viens",
          "Tambour",
          "Chanson, musique"
        ],
        "explain": "\"Gule Wamkulu\" = the great dance of the Chewa masked dancers.",
        "explainFr": "« Gule Wamkulu » = la grande danse des danseurs masqués chewa."
      },
      {
        "id": "ny-k2a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Nyimbo\" mean?",
        "questionFr": "Que veut dire « Nyimbo » ?",
        "correctAnswer": "Song, music",
        "options": [
          "Song, music",
          "Go",
          "A dance",
          "Dance"
        ],
        "correctAnswerFr": "Chanson, musique",
        "optionsFr": [
          "Chanson, musique",
          "Va",
          "Une danse",
          "Danse"
        ],
        "explain": "\"Nyimbo\" = Song, music.",
        "explainFr": "« Nyimbo » = Chanson, musique."
      },
      {
        "id": "ny-k2a4-q7",
        "type": "multiple-choice",
        "question": "Do what Mphatso says: \"Bwera kuno!\"",
        "questionFr": "Fais ce que dit Mphatso : « Bwera kuno! »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Come here",
          "Pick up the basket",
          "Go right"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Ramasse le panier",
          "Va à droite"
        ],
        "explain": "\"Bwera kuno\" = come here.",
        "explainFr": "« Bwera kuno » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Bwera kuno!",
          "npc": "obinna"
        }
      },
      {
        "id": "ny-k2a4-q8",
        "type": "multiple-choice",
        "question": "What does \"Imirira\" mean?",
        "questionFr": "Que veut dire « Imirira » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Song, music",
          "Come",
          "Drum",
          "Stand up"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Chanson, musique",
          "Viens",
          "Tambour",
          "Lève-toi"
        ],
        "explain": "\"Imirira\" = Stand up.",
        "explainFr": "« Imirira » = Lève-toi."
      },
      {
        "id": "ny-k2a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Bwera\" mean?",
        "questionFr": "Que veut dire « Bwera » ?",
        "correctAnswer": "Come",
        "options": [
          "Come",
          "Stand up",
          "Drum",
          "Song, music"
        ],
        "correctAnswerFr": "Viens",
        "optionsFr": [
          "Viens",
          "Lève-toi",
          "Tambour",
          "Chanson, musique"
        ],
        "explain": "\"Bwera\" = Come.",
        "explainFr": "« Bwera » = Viens."
      },
      {
        "id": "ny-k2a4-q10",
        "type": "multiple-choice",
        "question": "Do what Mphatso says: \"Pita kumanja!\"",
        "questionFr": "Fais ce que dit Mphatso : « Pita kumanja! »",
        "correctAnswer": "Go right",
        "options": [
          "Sit down",
          "Bring water",
          "Go left",
          "Go right"
        ],
        "correctAnswerFr": "Va à droite",
        "optionsFr": [
          "Assieds-toi",
          "Apporte de l'eau",
          "Va à gauche",
          "Va à droite"
        ],
        "explain": "\"Kumanja\" = to the right.",
        "explainFr": "« Kumanja » = à droite.",
        "act": {
          "scene": "obi",
          "line": "Pita kumanja!",
          "npc": "obinna"
        }
      },
      {
        "id": "ny-k2a4-q11",
        "type": "multiple-choice",
        "question": "What does \"Pita\" mean?",
        "questionFr": "Que veut dire « Pita » ?",
        "correctAnswer": "Go",
        "options": [
          "Go",
          "Song, music",
          "Dance",
          "Drum"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "Va",
          "Chanson, musique",
          "Danse",
          "Tambour"
        ],
        "explain": "\"Pita\" = Go.",
        "explainFr": "« Pita » = Va."
      },
      {
        "id": "ny-k2a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Dance\" in Chichewa?",
        "questionFr": "Comment dit-on « Danse » en chichewa ?",
        "correctAnswer": "Vina",
        "options": [
          "Nyimbo",
          "Vina",
          "Ng'oma",
          "Gule"
        ],
        "explain": "\"Vina\" = dance! \"Tivine\" = let us dance.",
        "explainFr": "« Vina » = danse ! « Tivine » = dansons."
      },
      {
        "id": "ny-k2a4-q13",
        "type": "multiple-choice",
        "question": "Do what Mphatso says: \"Pita kumanzere!\"",
        "questionFr": "Fais ce que dit Mphatso : « Pita kumanzere! »",
        "correctAnswer": "Go left",
        "options": [
          "Sit down",
          "Pick up the basket",
          "Go left",
          "Go right"
        ],
        "correctAnswerFr": "Va à gauche",
        "optionsFr": [
          "Assieds-toi",
          "Ramasse le panier",
          "Va à gauche",
          "Va à droite"
        ],
        "explain": "\"Kumanzere\" = to the left.",
        "explainFr": "« Kumanzere » = à gauche.",
        "act": {
          "scene": "obi",
          "line": "Pita kumanzere!",
          "npc": "obinna"
        }
      },
      {
        "id": "ny-k2a4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"A dance\" in Chichewa?",
        "questionFr": "Comment dit-on « Une danse » en chichewa ?",
        "correctAnswer": "Gule",
        "options": [
          "Gule",
          "Imirira",
          "Vina",
          "Ng'oma"
        ],
        "explain": "\"Gule Wamkulu\" = the great dance of the Chewa masked dancers.",
        "explainFr": "« Gule Wamkulu » = la grande danse des danseurs masqués chewa."
      },
      {
        "id": "ny-k2a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Come\" in Chichewa?",
        "questionFr": "Comment dit-on « Viens » en chichewa ?",
        "correctAnswer": "Bwera",
        "options": [
          "Ng'oma",
          "Bwera",
          "Imirira",
          "Vina"
        ],
        "explain": "\"Bwera\" = Come.",
        "explainFr": "« Bwera » = Viens."
      },
      {
        "id": "ny-k2a4-q16",
        "type": "multiple-choice",
        "question": "Do what Mphatso says: \"Tivine! Vina!\"",
        "questionFr": "Fais ce que dit Mphatso : « Tivine! Vina! »",
        "correctAnswer": "Dance",
        "options": [
          "Sit down",
          "Dance",
          "Go left",
          "Go right"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Assieds-toi",
          "Danse",
          "Va à gauche",
          "Va à droite"
        ],
        "explain": "\"Vina!\" = dance!",
        "explainFr": "« Vina ! » = danse !",
        "act": {
          "scene": "obi",
          "line": "Tivine! Vina!",
          "npc": "obinna"
        }
      },
      {
        "id": "ny-k2a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Chichewa?",
        "questionFr": "Comment dit-on « Lève-toi » en chichewa ?",
        "correctAnswer": "Imirira",
        "options": [
          "Nyimbo",
          "Imirira",
          "Gule",
          "Pita"
        ],
        "explain": "\"Imirira\" = Stand up.",
        "explainFr": "« Imirira » = Lève-toi."
      },
      {
        "id": "ny-k2a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Song, music\" in Chichewa?",
        "questionFr": "Comment dit-on « Chanson, musique » en chichewa ?",
        "correctAnswer": "Nyimbo",
        "options": [
          "Nyimbo",
          "Pita",
          "Vina",
          "Bwera"
        ],
        "explain": "\"Nyimbo\" = Song, music.",
        "explainFr": "« Nyimbo » = Chanson, musique."
      },
      {
        "id": "ny-k2a4-q19",
        "type": "multiple-choice",
        "question": "Do what Mphatso says: \"Zabwino! Tsopano khala pansi.\"",
        "questionFr": "Fais ce que dit Mphatso : « Zabwino! Tsopano khala pansi. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Bring water",
          "Dance"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Apporte de l'eau",
          "Danse"
        ],
        "explain": "\"Tsopano\" = now; \"khala pansi\" = sit down (to a friend).",
        "explainFr": "« Tsopano » = maintenant ; « khala pansi » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Zabwino! Tsopano khala pansi.",
          "npc": "obinna"
        }
      },
      {
        "id": "ny-k2a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Drum\" in Chichewa?",
        "questionFr": "Comment dit-on « Tambour » en chichewa ?",
        "correctAnswer": "Ng'oma",
        "options": [
          "Vina",
          "Ng'oma",
          "Gule",
          "Pita"
        ],
        "explain": "\"Ng'oma\" = Drum.",
        "explainFr": "« Ng'oma » = Tambour."
      }
    ]
  },
  {
    "id": "ny-k2a-5",
    "stageId": "chichewa-stage-2",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the bwalo chest",
    "titleFr": "Révision : le coffre du bwalo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2a5-q1",
        "type": "multiple-choice",
        "question": "What does \"Pita\" mean?",
        "questionFr": "Que veut dire « Pita » ?",
        "correctAnswer": "Go",
        "options": [
          "Go",
          "Song, music",
          "Dance",
          "Drum"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "Va",
          "Chanson, musique",
          "Danse",
          "Tambour"
        ],
        "explain": "\"Pita\" = Go.",
        "explainFr": "« Pita » = Va."
      },
      {
        "id": "ny-k2a5-q2",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Ndapempha, nyamula dengu langa.\"",
        "questionFr": "Fais ce que dit Chikondi : « Ndapempha, nyamula dengu langa. »",
        "correctAnswer": "Pick up the basket",
        "options": [
          "Sit down",
          "Bring water",
          "Take the yam",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Ramasse le panier",
        "optionsFr": [
          "Assieds-toi",
          "Apporte de l'eau",
          "Prends l'igname",
          "Ramasse le panier"
        ],
        "explain": "Help her: take her basket.",
        "explainFr": "Aide-la : prends son panier.",
        "act": {
          "scene": "obi",
          "line": "Ndapempha, nyamula dengu langa.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2a5-q3",
        "type": "multiple-choice",
        "question": "What does \"Mbatata\" mean?",
        "questionFr": "Que veut dire « Mbatata » ?",
        "correctAnswer": "Sweet potato",
        "options": [
          "Thank you very much",
          "Sweet potato",
          "Please, I ask you",
          "Bring me (polite)"
        ],
        "correctAnswerFr": "Patate douce",
        "optionsFr": [
          "Merci beaucoup",
          "Patate douce",
          "Je vous en prie",
          "Apportez-moi"
        ],
        "explain": "\"Mbatata\" = Sweet potato.",
        "explainFr": "« Mbatata » = Patate douce."
      },
      {
        "id": "ny-k2a5-q4",
        "type": "multiple-choice",
        "question": "What does \"Imirira\" mean?",
        "questionFr": "Que veut dire « Imirira » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Song, music",
          "Come",
          "Drum",
          "Stand up"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Chanson, musique",
          "Viens",
          "Tambour",
          "Lève-toi"
        ],
        "explain": "\"Imirira\" = Stand up.",
        "explainFr": "« Imirira » = Lève-toi."
      },
      {
        "id": "ny-k2a5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Please, I ask you\" in Chichewa?",
        "questionFr": "Comment dit-on « Je vous en prie » en chichewa ?",
        "correctAnswer": "Ndapempha",
        "options": [
          "Zikomo kwambiri",
          "Ndibweretsereni",
          "Mbatata",
          "Ndapempha"
        ],
        "explain": "\"Ndapempha\" = I ask, I beg: a very polite please.",
        "explainFr": "« Ndapempha » = je demande : un s'il vous plaît très poli."
      },
      {
        "id": "ny-k2a5-q6",
        "type": "type-answer",
        "question": "Type \"Sorry\" in Chichewa",
        "questionFr": "Écris « Pardon, désolé » en chichewa",
        "correctAnswer": "Pepani",
        "explain": "\"Pepani\" = Sorry.",
        "explainFr": "« Pepani » = Pardon, désolé."
      },
      {
        "id": "ny-k2a5-q7",
        "type": "multiple-choice",
        "question": "What does \"Odi!\" mean?",
        "questionFr": "Que veut dire « Odi! » ?",
        "correctAnswer": "May I come in? (at the door)",
        "options": [
          "Guest, visitor",
          "May I come in? (at the door)",
          "Elder, older person",
          "Come in"
        ],
        "correctAnswerFr": "Je peux entrer ? (à la porte)",
        "optionsFr": [
          "Invité, visiteur",
          "Je peux entrer ? (à la porte)",
          "Ancien, aîné",
          "Entrez"
        ],
        "explain": "\"Odi!\" = what you call at a door or a yard instead of knocking. The answer: \"Lowani!\" = come in.",
        "explainFr": "« Odi ! » = ce qu'on crie à une porte au lieu de frapper. La réponse : « Lowani ! » = entrez."
      },
      {
        "id": "ny-k2a5-q8",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Bweretsani madzi a mlendo.\"",
        "questionFr": "Fais ce que dit Chikondi : « Bweretsani madzi a mlendo. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"A mlendo\" = for the guest.",
        "explainFr": "« A mlendo » = pour l'invité.",
        "act": {
          "scene": "obi",
          "line": "Bweretsani madzi a mlendo.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2a5-q9",
        "type": "multiple-choice",
        "question": "Do what Mphatso says: \"Zabwino! Tsopano khala pansi.\"",
        "questionFr": "Fais ce que dit Mphatso : « Zabwino! Tsopano khala pansi. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Bring water",
          "Dance"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Apporte de l'eau",
          "Danse"
        ],
        "explain": "\"Tsopano\" = now; \"khala pansi\" = sit down (to a friend).",
        "explainFr": "« Tsopano » = maintenant ; « khala pansi » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Zabwino! Tsopano khala pansi.",
          "npc": "obinna"
        }
      },
      {
        "id": "ny-k2a5-q10",
        "type": "multiple-choice",
        "question": "What does \"Ndibweretsereni\" mean?",
        "questionFr": "Que veut dire « Ndibweretsereni » ?",
        "correctAnswer": "Bring me (polite)",
        "options": [
          "Please, I ask you",
          "Bring me (polite)",
          "Sweet potato",
          "Take, receive (polite)"
        ],
        "correctAnswerFr": "Apportez-moi",
        "optionsFr": [
          "Je vous en prie",
          "Apportez-moi",
          "Patate douce",
          "Prenez, recevez"
        ],
        "explain": "\"Ndibweretsereni\" = Bring me (polite).",
        "explainFr": "« Ndibweretsereni » = Apportez-moi."
      },
      {
        "id": "ny-k2a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Take, receive (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Prenez, recevez » en chichewa ?",
        "correctAnswer": "Landirani",
        "options": [
          "Landirani",
          "Ndibweretsereni",
          "Palibe vuto",
          "Ndapempha"
        ],
        "explain": "\"Landirani\" = Take, receive (polite).",
        "explainFr": "« Landirani » = Prenez, recevez."
      },
      {
        "id": "ny-k2a5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Chichewa?",
        "questionFr": "Comment dit-on « Asseyez-vous » en chichewa ?",
        "correctAnswer": "Khalani pansi",
        "options": [
          "Mlendo",
          "Khalani pansi",
          "Lowani",
          "Odi!"
        ],
        "explain": "\"Khalani\" = sit, stay (polite); \"pansi\" = down.",
        "explainFr": "« Khalani » = asseyez-vous, restez ; « pansi » = en bas."
      },
      {
        "id": "ny-k2a5-q13",
        "type": "multiple-choice",
        "question": "What does \"Khalani pansi\" mean?",
        "questionFr": "Que veut dire « Khalani pansi » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Come in",
          "Sit down",
          "Guest, visitor",
          "Meeting place of the village"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Entrez",
          "Asseyez-vous",
          "Invité, visiteur",
          "Lieu de réunion du village"
        ],
        "explain": "\"Khalani\" = sit, stay (polite); \"pansi\" = down.",
        "explainFr": "« Khalani » = asseyez-vous, restez ; « pansi » = en bas."
      },
      {
        "id": "ny-k2a5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Come in\" in Chichewa?",
        "questionFr": "Comment dit-on « Entrez » en chichewa ?",
        "correctAnswer": "Lowani",
        "options": [
          "Khalani pansi",
          "Wamkulu",
          "Odi!",
          "Lowani"
        ],
        "explain": "\"Lowani\" = Come in.",
        "explainFr": "« Lowani » = Entrez."
      },
      {
        "id": "ny-k2a5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I am hurt\" in Chichewa?",
        "questionFr": "Comment dit-on « Je me suis blessé » en chichewa ?",
        "correctAnswer": "Ndavulala",
        "options": [
          "Musadandaule",
          "Pepani kwambiri",
          "Pepani",
          "Ndavulala"
        ],
        "explain": "\"Ndavulala\" = I am hurt.",
        "explainFr": "« Ndavulala » = Je me suis blessé."
      },
      {
        "id": "ny-k2a5-q16",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Dengu lagwa! Chonde, tola dengu.\"",
        "questionFr": "Fais ce que dit Chikondi : « Dengu lagwa! Chonde, tola dengu. »",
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
        "explain": "\"Lagwa\" = it fell; \"tola\" = pick up.",
        "explainFr": "« Lagwa » = c'est tombé ; « tola » = ramasse.",
        "act": {
          "scene": "obi",
          "line": "Dengu lagwa! Chonde, tola dengu.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2a5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Do not worry\" in Chichewa?",
        "questionFr": "Comment dit-on « Ne vous inquiétez pas » en chichewa ?",
        "correctAnswer": "Musadandaule",
        "options": [
          "Musadandaule",
          "Ndalakwa",
          "Ndavulala",
          "Pepani"
        ],
        "explain": "\"Musadandaule\" = do not worry, never mind.",
        "explainFr": "« Musadandaule » = ne vous inquiétez pas, ce n'est rien."
      },
      {
        "id": "ny-k2a5-q18",
        "type": "multiple-choice",
        "question": "Mphatso beats the ng'oma and calls \"Tivine!\" What does he want?",
        "questionFr": "Mphatso frappe le ng'oma et crie « Tivine ! » Que veut-il ?",
        "correctAnswer": "To dance together",
        "options": [
          "To dance together",
          "To eat together",
          "To go to sleep",
          "To be quiet"
        ],
        "correctAnswerFr": "Danser ensemble",
        "optionsFr": [
          "Danser ensemble",
          "Manger ensemble",
          "Aller dormir",
          "Se taire"
        ],
        "explain": "\"Tivine\" = let us dance. The Gule Wamkulu masked dance of the Chewa is on the UNESCO heritage list (2005).",
        "explainFr": "« Tivine » = dansons. La danse masquée Gule Wamkulu des Chewa est au patrimoine de l'UNESCO (2005)."
      },
      {
        "id": "ny-k2a5-q19",
        "type": "multiple-choice",
        "question": "What does \"Vina\" mean?",
        "questionFr": "Que veut dire « Vina » ?",
        "correctAnswer": "Dance",
        "options": [
          "Drum",
          "Dance",
          "Go",
          "Stand up"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Tambour",
          "Danse",
          "Va",
          "Lève-toi"
        ],
        "explain": "\"Vina\" = dance! \"Tivine\" = let us dance.",
        "explainFr": "« Vina » = danse ! « Tivine » = dansons."
      },
      {
        "id": "ny-k2a5-q20",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Chichewa",
        "questionFr": "Écris « Je me suis trompé » en chichewa",
        "correctAnswer": "Ndalakwa",
        "explain": "\"Nda-lakwa\" = I went wrong.",
        "explainFr": "« Nda-lakwa » = je me suis trompé."
      }
    ]
  },
  {
    "id": "ny-k2a-6",
    "stageId": "chichewa-stage-2",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Madzulo pabwalo: an evening at Agogo's",
    "titleFr": "Madzulo pabwalo : une soirée chez Agogo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2a6-q1",
        "type": "multiple-choice",
        "question": "Evening at Agogo's bwalo. He greets you. What do you answer?",
        "questionFr": "Le soir au bwalo d'Agogo. Il te salue. Que réponds-tu ?",
        "correctAnswer": "Madzulo abwino, Agogo",
        "options": [
          "Madzulo abwino, Agogo",
          "Madzulo abwino, mnzanga",
          "Gonani bwino",
          "Landirani"
        ],
        "talk": {
          "who": "elder",
          "line": "Madzulo abwino, mwana wanga!",
          "wave": true,
          "reply": "Takulandirani!"
        }
      },
      {
        "id": "ny-k2a6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Please, I ask you\" in Chichewa?",
        "questionFr": "Comment dit-on « Je vous en prie » en chichewa ?",
        "correctAnswer": "Ndapempha",
        "options": [
          "Zikomo kwambiri",
          "Ndibweretsereni",
          "Mbatata",
          "Ndapempha"
        ],
        "explain": "\"Ndapempha\" = I ask, I beg: a very polite please.",
        "explainFr": "« Ndapempha » = je demande : un s'il vous plaît très poli."
      },
      {
        "id": "ny-k2a6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Chichewa?",
        "questionFr": "Comment dit-on « Asseyez-vous » en chichewa ?",
        "correctAnswer": "Khalani pansi",
        "options": [
          "Mlendo",
          "Khalani pansi",
          "Lowani",
          "Odi!"
        ],
        "explain": "\"Khalani\" = sit, stay (polite); \"pansi\" = down.",
        "explainFr": "« Khalani » = asseyez-vous, restez ; « pansi » = en bas."
      },
      {
        "id": "ny-k2a6-q4",
        "type": "multiple-choice",
        "question": "What does \"Wamkulu\" mean?",
        "questionFr": "Que veut dire « Wamkulu » ?",
        "correctAnswer": "Elder, older person",
        "options": [
          "Elder, older person",
          "Welcome",
          "Guest, visitor",
          "May I come in? (at the door)"
        ],
        "correctAnswerFr": "Ancien, aîné",
        "optionsFr": [
          "Ancien, aîné",
          "Bienvenue",
          "Invité, visiteur",
          "Je peux entrer ? (à la porte)"
        ],
        "explain": "\"Wamkulu\" = Elder, older person.",
        "explainFr": "« Wamkulu » = Ancien, aîné."
      },
      {
        "id": "ny-k2a6-q5",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Khalani pansi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Khalani pansi. »",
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
        "explain": "Sit when you are told.",
        "explainFr": "Assieds-toi quand on te le dit.",
        "act": {
          "scene": "obi",
          "line": "Khalani pansi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2a6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"A dance\" in Chichewa?",
        "questionFr": "Comment dit-on « Une danse » en chichewa ?",
        "correctAnswer": "Gule",
        "options": [
          "Gule",
          "Imirira",
          "Vina",
          "Ng'oma"
        ],
        "explain": "\"Gule Wamkulu\" = the great dance of the Chewa masked dancers.",
        "explainFr": "« Gule Wamkulu » = la grande danse des danseurs masqués chewa."
      },
      {
        "id": "ny-k2a6-q7",
        "type": "multiple-choice",
        "question": "What does \"Nyimbo\" mean?",
        "questionFr": "Que veut dire « Nyimbo » ?",
        "correctAnswer": "Song, music",
        "options": [
          "Song, music",
          "Go",
          "A dance",
          "Dance"
        ],
        "correctAnswerFr": "Chanson, musique",
        "optionsFr": [
          "Chanson, musique",
          "Va",
          "Une danse",
          "Danse"
        ],
        "explain": "\"Nyimbo\" = Song, music.",
        "explainFr": "« Nyimbo » = Chanson, musique."
      },
      {
        "id": "ny-k2a6-q8",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Bweretsani madzi a alendo.\"",
        "questionFr": "Fais ce que dit Chikondi : « Bweretsani madzi a alendo. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"Alendo\" = guests (many).",
        "explainFr": "« Alendo » = les invités.",
        "act": {
          "scene": "obi",
          "line": "Bweretsani madzi a alendo.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2a6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, older person\" in Chichewa?",
        "questionFr": "Comment dit-on « Ancien, aîné » en chichewa ?",
        "correctAnswer": "Wamkulu",
        "options": [
          "Khalani pansi",
          "Mlendo",
          "Odi!",
          "Wamkulu"
        ],
        "explain": "\"Wamkulu\" = Elder, older person.",
        "explainFr": "« Wamkulu » = Ancien, aîné."
      },
      {
        "id": "ny-k2a6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Do not worry\" in Chichewa?",
        "questionFr": "Comment dit-on « Ne vous inquiétez pas » en chichewa ?",
        "correctAnswer": "Musadandaule",
        "options": [
          "Musadandaule",
          "Ndalakwa",
          "Ndavulala",
          "Pepani"
        ],
        "explain": "\"Musadandaule\" = do not worry, never mind.",
        "explainFr": "« Musadandaule » = ne vous inquiétez pas, ce n'est rien."
      },
      {
        "id": "ny-k2a6-q11",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Chonde, ndibweretsereni mbatata.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Chonde, ndibweretsereni mbatata. »",
        "correctAnswer": "Bring the yam",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the yam"
        ],
        "correctAnswerFr": "Apporte l'igname",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte l'igname"
        ],
        "explain": "The elder asks for the sweet potato.",
        "explainFr": "L'ancien demande la patate douce.",
        "act": {
          "scene": "obi",
          "line": "Chonde, ndibweretsereni mbatata.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2a6-q12",
        "type": "type-answer",
        "question": "Type \"Please, I ask you\" in Chichewa",
        "questionFr": "Écris « Je vous en prie » en chichewa",
        "correctAnswer": "Ndapempha",
        "explain": "\"Ndapempha\" = I ask, I beg: a very polite please.",
        "explainFr": "« Ndapempha » = je demande : un s'il vous plaît très poli."
      },
      {
        "id": "ny-k2a6-q13",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Chichewa",
        "questionFr": "Écris « Je me suis trompé » en chichewa",
        "correctAnswer": "Ndalakwa",
        "explain": "\"Nda-lakwa\" = I went wrong.",
        "explainFr": "« Nda-lakwa » = je me suis trompé."
      },
      {
        "id": "ny-k2a6-q14",
        "type": "multiple-choice",
        "question": "Do what Mphatso says: \"Imirira! Vina!\"",
        "questionFr": "Fais ce que dit Mphatso : « Imirira! Vina! »",
        "correctAnswer": "Dance",
        "options": [
          "Sit down",
          "Dance",
          "Go left",
          "Go right"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Assieds-toi",
          "Danse",
          "Va à gauche",
          "Va à droite"
        ],
        "explain": "Mphatso plays: dance!",
        "explainFr": "Mphatso joue : danse !",
        "act": {
          "scene": "obi",
          "line": "Imirira! Vina!",
          "npc": "obinna"
        }
      },
      {
        "id": "ny-k2a6-q15",
        "type": "multiple-choice",
        "question": "What does \"Ndapempha\" mean?",
        "questionFr": "Que veut dire « Ndapempha » ?",
        "correctAnswer": "Please, I ask you",
        "options": [
          "Sweet potato",
          "No problem, you're welcome",
          "Thank you very much",
          "Please, I ask you"
        ],
        "correctAnswerFr": "Je vous en prie",
        "optionsFr": [
          "Patate douce",
          "Pas de problème, de rien",
          "Merci beaucoup",
          "Je vous en prie"
        ],
        "explain": "\"Ndapempha\" = I ask, I beg: a very polite please.",
        "explainFr": "« Ndapempha » = je demande : un s'il vous plaît très poli."
      },
      {
        "id": "ny-k2a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Musadandaule\" mean?",
        "questionFr": "Que veut dire « Musadandaule » ?",
        "correctAnswer": "Do not worry",
        "options": [
          "It fell",
          "So sorry",
          "Do not worry",
          "I made a mistake"
        ],
        "correctAnswerFr": "Ne vous inquiétez pas",
        "optionsFr": [
          "Ça est tombé",
          "Vraiment désolé",
          "Ne vous inquiétez pas",
          "Je me suis trompé"
        ],
        "explain": "\"Musadandaule\" = do not worry, never mind.",
        "explainFr": "« Musadandaule » = ne vous inquiétez pas, ce n'est rien."
      },
      {
        "id": "ny-k2a6-q17",
        "type": "multiple-choice",
        "question": "You step on Kondwani's foot while dancing. What do you say?",
        "questionFr": "Tu marches sur le pied de Kondwani en dansant. Que dis-tu ?",
        "correctAnswer": "Pepani",
        "options": [
          "Pepani",
          "Takulandirani",
          "Lowani",
          "Vina"
        ]
      },
      {
        "id": "ny-k2a6-q18",
        "type": "multiple-choice",
        "question": "You knock over Agogo's cup. What do you say?",
        "questionFr": "Tu renverses la tasse d'Agogo. Que dis-tu ?",
        "correctAnswer": "Pepani, Agogo",
        "options": [
          "Pepani, Agogo",
          "Takulandirani, Agogo",
          "Lowani, Agogo",
          "Tiyeni, Agogo"
        ],
        "explain": "\"Pepani\" = I am sorry.",
        "explainFr": "« Pepani » = je suis désolé."
      },
      {
        "id": "ny-k2a6-q19",
        "type": "multiple-choice",
        "question": "What does \"Landirani\" mean?",
        "questionFr": "Que veut dire « Landirani » ?",
        "correctAnswer": "Take, receive (polite)",
        "options": [
          "Bring me (polite)",
          "Please, I ask you",
          "Take, receive (polite)",
          "No problem, you're welcome"
        ],
        "correctAnswerFr": "Prenez, recevez",
        "optionsFr": [
          "Apportez-moi",
          "Je vous en prie",
          "Prenez, recevez",
          "Pas de problème, de rien"
        ],
        "explain": "\"Landirani\" = Take, receive (polite).",
        "explainFr": "« Landirani » = Prenez, recevez."
      },
      {
        "id": "ny-k2a6-q20",
        "type": "type-answer",
        "question": "Type \"It fell\" in Chichewa",
        "questionFr": "Écris « Ça est tombé » en chichewa",
        "correctAnswer": "Lagwa",
        "explain": "\"Lagwa\" = It fell.",
        "explainFr": "« Lagwa » = Ça est tombé."
      }
    ]
  },
  {
    "id": "ny-k2a-7",
    "stageId": "chichewa-stage-2",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Agogo Banda's test",
    "titleFr": "L'épreuve d'Agogo Banda",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2a7-q1",
        "type": "multiple-choice",
        "question": "Agogo's test. You arrive while Agogo and two old men sit at the bwalo. What do you do?",
        "questionFr": "L'épreuve d'Agogo. Tu arrives quand Agogo et deux vieillards sont assis au bwalo. Que fais-tu ?",
        "correctAnswer": "Greet them all: Moni nonse",
        "options": [
          "Greet them all: Moni nonse",
          "Greet only the youngest",
          "Say nothing and sit",
          "Shout Uli bwanji from the path"
        ],
        "correctAnswerFr": "Les saluer tous : Moni nonse",
        "optionsFr": [
          "Les saluer tous : Moni nonse",
          "Saluer seulement le plus jeune",
          "Ne rien dire et s'asseoir",
          "Crier Uli bwanji du chemin"
        ],
        "explain": "Walk up, bend the knee, clap softly and greet them all: \"Moni nonse\" (nonse = all of you).",
        "explainFr": "Approche, plie le genou, tape doucement des mains et salue-les tous : « Moni nonse » (nonse = vous tous).",
        "talk": {
          "who": "elder",
          "line": "Takulandirani, mwana wanga!",
          "wave": true,
          "reply": "Zikomo!"
        }
      },
      {
        "id": "ny-k2a7-m1",
        "type": "multiple-choice",
        "question": "What does \"Palibe vuto\" mean?",
        "questionFr": "Que veut dire « Palibe vuto » ?",
        "correctAnswer": "No problem, you're welcome",
        "options": [
          "Please, I ask you",
          "Thank you very much",
          "No problem, you're welcome",
          "Sweet potato"
        ],
        "correctAnswerFr": "Pas de problème, de rien",
        "optionsFr": [
          "Je vous en prie",
          "Merci beaucoup",
          "Pas de problème, de rien",
          "Patate douce"
        ],
        "explain": "\"Palibe vuto\" = No problem, you're welcome.",
        "explainFr": "« Palibe vuto » = Pas de problème, de rien."
      },
      {
        "id": "ny-k2a7-m2",
        "type": "multiple-choice",
        "question": "What does \"Takulandirani\" mean?",
        "questionFr": "Que veut dire « Takulandirani » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Sit down",
          "May I come in? (at the door)",
          "Welcome",
          "Elder, older person"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Asseyez-vous",
          "Je peux entrer ? (à la porte)",
          "Bienvenue",
          "Ancien, aîné"
        ],
        "explain": "\"Takulandirani\" = Welcome.",
        "explainFr": "« Takulandirani » = Bienvenue."
      },
      {
        "id": "ny-k2a7-m3",
        "type": "type-answer",
        "question": "Type \"No problem, you're welcome\" in Chichewa",
        "questionFr": "Écris « Pas de problème, de rien » en chichewa",
        "correctAnswer": "Palibe vuto",
        "explain": "\"Palibe vuto\" = No problem, you're welcome.",
        "explainFr": "« Palibe vuto » = Pas de problème, de rien."
      },
      {
        "id": "ny-k2a7-m4",
        "type": "multiple-choice",
        "question": "What does \"Landirani\" mean?",
        "questionFr": "Que veut dire « Landirani » ?",
        "correctAnswer": "Take, receive (polite)",
        "options": [
          "Bring me (polite)",
          "Please, I ask you",
          "Take, receive (polite)",
          "No problem, you're welcome"
        ],
        "correctAnswerFr": "Prenez, recevez",
        "optionsFr": [
          "Apportez-moi",
          "Je vous en prie",
          "Prenez, recevez",
          "Pas de problème, de rien"
        ],
        "explain": "\"Landirani\" = Take, receive (polite).",
        "explainFr": "« Landirani » = Prenez, recevez."
      },
      {
        "id": "ny-k2a7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"No problem, you're welcome\" in Chichewa?",
        "questionFr": "Comment dit-on « Pas de problème, de rien » en chichewa ?",
        "correctAnswer": "Palibe vuto",
        "options": [
          "Mbatata",
          "Ndapempha",
          "Palibe vuto",
          "Zikomo kwambiri"
        ],
        "explain": "\"Palibe vuto\" = No problem, you're welcome.",
        "explainFr": "« Palibe vuto » = Pas de problème, de rien."
      },
      {
        "id": "ny-k2a7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Drum\" in Chichewa?",
        "questionFr": "Comment dit-on « Tambour » en chichewa ?",
        "correctAnswer": "Ng'oma",
        "options": [
          "Vina",
          "Ng'oma",
          "Gule",
          "Pita"
        ],
        "explain": "\"Ng'oma\" = Drum.",
        "explainFr": "« Ng'oma » = Tambour."
      },
      {
        "id": "ny-k2a7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Dance\" in Chichewa?",
        "questionFr": "Comment dit-on « Danse » en chichewa ?",
        "correctAnswer": "Vina",
        "options": [
          "Nyimbo",
          "Vina",
          "Ng'oma",
          "Gule"
        ],
        "explain": "\"Vina\" = dance! \"Tivine\" = let us dance.",
        "explainFr": "« Vina » = danse ! « Tivine » = dansons."
      },
      {
        "id": "ny-k2a7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"May I come in? (at the door)\" in Chichewa?",
        "questionFr": "Comment dit-on « Je peux entrer ? (à la porte) » en chichewa ?",
        "correctAnswer": "Odi!",
        "options": [
          "Wamkulu",
          "Odi!",
          "Takulandirani",
          "Lowani"
        ],
        "explain": "\"Odi!\" = what you call at a door or a yard instead of knocking. The answer: \"Lowani!\" = come in.",
        "explainFr": "« Odi ! » = ce qu'on crie à une porte au lieu de frapper. La réponse : « Lowani ! » = entrez."
      },
      {
        "id": "ny-k2a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, older person\" in Chichewa?",
        "questionFr": "Comment dit-on « Ancien, aîné » en chichewa ?",
        "correctAnswer": "Wamkulu",
        "options": [
          "Khalani pansi",
          "Mlendo",
          "Odi!",
          "Wamkulu"
        ],
        "explain": "\"Wamkulu\" = Elder, older person.",
        "explainFr": "« Wamkulu » = Ancien, aîné."
      },
      {
        "id": "ny-k2a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry\" in Chichewa?",
        "questionFr": "Comment dit-on « Vraiment désolé » en chichewa ?",
        "correctAnswer": "Pepani kwambiri",
        "options": [
          "Ndavulala",
          "Lagwa",
          "Musadandaule",
          "Pepani kwambiri"
        ],
        "explain": "\"Pepani kwambiri\" = So sorry.",
        "explainFr": "« Pepani kwambiri » = Vraiment désolé."
      },
      {
        "id": "ny-k2a7-m11",
        "type": "multiple-choice",
        "question": "Mphatso beats the ng'oma and calls \"Tivine!\" What does he want?",
        "questionFr": "Mphatso frappe le ng'oma et crie « Tivine ! » Que veut-il ?",
        "correctAnswer": "To dance together",
        "options": [
          "To dance together",
          "To eat together",
          "To go to sleep",
          "To be quiet"
        ],
        "correctAnswerFr": "Danser ensemble",
        "optionsFr": [
          "Danser ensemble",
          "Manger ensemble",
          "Aller dormir",
          "Se taire"
        ],
        "explain": "\"Tivine\" = let us dance. The Gule Wamkulu masked dance of the Chewa is on the UNESCO heritage list (2005).",
        "explainFr": "« Tivine » = dansons. La danse masquée Gule Wamkulu des Chewa est au patrimoine de l'UNESCO (2005)."
      },
      {
        "id": "ny-k2a7-m12",
        "type": "multiple-choice",
        "question": "What does \"Bwalo\" mean?",
        "questionFr": "Que veut dire « Bwalo » ?",
        "correctAnswer": "Meeting place of the village",
        "options": [
          "Guest, visitor",
          "Welcome",
          "Sit down",
          "Meeting place of the village"
        ],
        "correctAnswerFr": "Lieu de réunion du village",
        "optionsFr": [
          "Invité, visiteur",
          "Bienvenue",
          "Asseyez-vous",
          "Lieu de réunion du village"
        ],
        "explain": "\"Bwalo\" = the open ground by the village head's house where people meet and talk.",
        "explainFr": "« Bwalo » = la place près de la maison du chef où l'on se réunit et parle."
      },
      {
        "id": "ny-k2a7-m13",
        "type": "multiple-choice",
        "question": "You knock over Agogo's cup. What do you say?",
        "questionFr": "Tu renverses la tasse d'Agogo. Que dis-tu ?",
        "correctAnswer": "Pepani, Agogo",
        "options": [
          "Pepani, Agogo",
          "Takulandirani, Agogo",
          "Lowani, Agogo",
          "Tiyeni, Agogo"
        ],
        "explain": "\"Pepani\" = I am sorry.",
        "explainFr": "« Pepani » = je suis désolé."
      },
      {
        "id": "ny-k2a7-m14",
        "type": "multiple-choice",
        "question": "What does \"Musadandaule\" mean?",
        "questionFr": "Que veut dire « Musadandaule » ?",
        "correctAnswer": "Do not worry",
        "options": [
          "It fell",
          "So sorry",
          "Do not worry",
          "I made a mistake"
        ],
        "correctAnswerFr": "Ne vous inquiétez pas",
        "optionsFr": [
          "Ça est tombé",
          "Vraiment désolé",
          "Ne vous inquiétez pas",
          "Je me suis trompé"
        ],
        "explain": "\"Musadandaule\" = do not worry, never mind.",
        "explainFr": "« Musadandaule » = ne vous inquiétez pas, ce n'est rien."
      },
      {
        "id": "ny-k2a7-m15",
        "type": "multiple-choice",
        "question": "What does \"Nyimbo\" mean?",
        "questionFr": "Que veut dire « Nyimbo » ?",
        "correctAnswer": "Song, music",
        "options": [
          "Song, music",
          "Go",
          "A dance",
          "Dance"
        ],
        "correctAnswerFr": "Chanson, musique",
        "optionsFr": [
          "Chanson, musique",
          "Va",
          "Une danse",
          "Danse"
        ],
        "explain": "\"Nyimbo\" = Song, music.",
        "explainFr": "« Nyimbo » = Chanson, musique."
      },
      {
        "id": "ny-k2a7-m16",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Bweretsani madzi a alendo.\"",
        "questionFr": "Fais ce que dit Chikondi : « Bweretsani madzi a alendo. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"Alendo\" = guests (many).",
        "explainFr": "« Alendo » = les invités.",
        "act": {
          "scene": "obi",
          "line": "Bweretsani madzi a alendo.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2a7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Chichewa?",
        "questionFr": "Comment dit-on « Je me suis trompé » en chichewa ?",
        "correctAnswer": "Ndalakwa",
        "options": [
          "Musadandaule",
          "Pepani kwambiri",
          "Lagwa",
          "Ndalakwa"
        ],
        "explain": "\"Nda-lakwa\" = I went wrong.",
        "explainFr": "« Nda-lakwa » = je me suis trompé."
      },
      {
        "id": "ny-k2a7-m18",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Chonde, ndibweretsereni mbatata.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Chonde, ndibweretsereni mbatata. »",
        "correctAnswer": "Bring the yam",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the yam"
        ],
        "correctAnswerFr": "Apporte l'igname",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte l'igname"
        ],
        "explain": "The elder asks for the sweet potato.",
        "explainFr": "L'ancien demande la patate douce.",
        "act": {
          "scene": "obi",
          "line": "Chonde, ndibweretsereni mbatata.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2a7-q20",
        "type": "multiple-choice",
        "question": "Agogo Banda: \"Ndinu mwana wabwino!\" What are you?",
        "questionFr": "Agogo Banda : « Ndinu mwana wabwino ! » Que es-tu ?",
        "correctAnswer": "A good child",
        "options": [
          "A good child",
          "A hungry child",
          "A late child",
          "A lost child"
        ],
        "correctAnswerFr": "Un bon enfant",
        "optionsFr": [
          "Un bon enfant",
          "Un enfant affamé",
          "Un enfant en retard",
          "Un enfant perdu"
        ],
        "explain": "\"Mwana wabwino\" = a good child: your title for this stage!",
        "explainFr": "« Mwana wabwino » = un bon enfant : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Zabwino! Ndinu mwana wabwino!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ny-k2b-1",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ndani? Chiyani? Who and what",
    "titleFr": "Ndani ? Chiyani ? Qui et quoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2b1-q1",
        "type": "multiple-choice",
        "question": "Someone calls \"Odi!\" Chikondi asks \"Ndi ndani?\" What does she want to know?",
        "questionFr": "Quelqu'un crie « Odi ! » Chikondi demande « Ndi ndani ? » Que veut-elle savoir ?",
        "correctAnswer": "Who it is",
        "options": [
          "Who it is",
          "What time it is",
          "Where it is",
          "How much it is"
        ],
        "correctAnswerFr": "Qui c'est",
        "optionsFr": [
          "Qui c'est",
          "Quelle heure il est",
          "Où c'est",
          "Combien ça coûte"
        ],
        "talk": {
          "who": "ada",
          "line": "Ndi ndani?",
          "reply": "Ndine!"
        }
      },
      {
        "id": "ny-k2b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ndani?\" mean?",
        "questionFr": "Que veut dire « Ndani? » ?",
        "correctAnswer": "Who?",
        "options": [
          "Who is it?",
          "Who?",
          "It is true, that is right",
          "What is this?"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Qui est-ce ?",
          "Qui ?",
          "C'est vrai",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Ndani?\" = Who?",
        "explainFr": "« Ndani? » = Qui ?"
      },
      {
        "id": "ny-k2b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Chiyani?\" mean?",
        "questionFr": "Que veut dire « Chiyani? » ?",
        "correctAnswer": "What?",
        "options": [
          "What?",
          "It is true, that is right",
          "This",
          "What is this?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Quoi ?",
          "C'est vrai",
          "Ceci",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Chiyani?\" = What?",
        "explainFr": "« Chiyani? » = Quoi ?"
      },
      {
        "id": "ny-k2b1-q4",
        "type": "multiple-choice",
        "question": "What does \"Ichi nchiyani?\" mean?",
        "questionFr": "Que veut dire « Ichi nchiyani? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "What?",
          "It is true, that is right",
          "What is this?",
          "Who is it?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Quoi ?",
          "C'est vrai",
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Ichi\" = this (thing), \"nchiyani\" = is what.",
        "explainFr": "« Ichi » = ceci, « nchiyani » = c'est quoi."
      },
      {
        "id": "ny-k2b1-q5",
        "type": "multiple-choice",
        "question": "Kondwani holds up a strange fruit: \"Ichi nchiyani?\" What does he ask?",
        "questionFr": "Kondwani montre un fruit étrange : « Ichi nchiyani ? » Que demande-t-il ?",
        "correctAnswer": "What is this?",
        "options": [
          "What is this?",
          "Who is this?",
          "Where is it?",
          "Why?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?",
          "Où est-ce ?",
          "Pourquoi ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ichi nchiyani?"
        }
      },
      {
        "id": "ny-k2b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndi ndani?\" mean?",
        "questionFr": "Que veut dire « Ndi ndani? » ?",
        "correctAnswer": "Who is it?",
        "options": [
          "Who is it?",
          "Who?",
          "What is this?",
          "What?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qui est-ce ?",
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "Quoi ?"
        ],
        "explain": "\"Ndi ndani?\" = Who is it?",
        "explainFr": "« Ndi ndani? » = Qui est-ce ?"
      },
      {
        "id": "ny-k2b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Ichi\" mean?",
        "questionFr": "Que veut dire « Ichi » ?",
        "correctAnswer": "This",
        "options": [
          "It is true, that is right",
          "This",
          "Who is it?",
          "Who?"
        ],
        "correctAnswerFr": "Ceci",
        "optionsFr": [
          "C'est vrai",
          "Ceci",
          "Qui est-ce ?",
          "Qui ?"
        ],
        "explain": "\"Ichi\" = This.",
        "explainFr": "« Ichi » = Ceci."
      },
      {
        "id": "ny-k2b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Nzoona\" mean?",
        "questionFr": "Que veut dire « Nzoona » ?",
        "correctAnswer": "It is true, that is right",
        "options": [
          "What is this?",
          "Who?",
          "This",
          "It is true, that is right"
        ],
        "correctAnswerFr": "C'est vrai",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui ?",
          "Ceci",
          "C'est vrai"
        ],
        "explain": "\"Nzoona\" = It is true, that is right.",
        "explainFr": "« Nzoona » = C'est vrai."
      },
      {
        "id": "ny-k2b1-q9",
        "type": "multiple-choice",
        "question": "Chikondi: \"Uyu ndi Agogo Banda?\" You agree. What do you say?",
        "questionFr": "Chikondi : « Uyu ndi Agogo Banda ? » Tu es d'accord. Que dis-tu ?",
        "correctAnswer": "Inde, nzoona",
        "options": [
          "Inde, nzoona",
          "Ayi",
          "Pepani",
          "Landirani"
        ],
        "explain": "\"Uyu\" = this (person); \"nzoona\" = it is true.",
        "explainFr": "« Uyu » = celui-ci ; « nzoona » = c'est vrai."
      },
      {
        "id": "ny-k2b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Chichewa?",
        "questionFr": "Comment dit-on « Qui ? » en chichewa ?",
        "correctAnswer": "Ndani?",
        "options": [
          "Chiyani?",
          "Ndi ndani?",
          "Ndani?",
          "Nzoona"
        ],
        "explain": "\"Ndani?\" = Who?",
        "explainFr": "« Ndani? » = Qui ?"
      },
      {
        "id": "ny-k2b1-q11",
        "type": "type-answer",
        "question": "Type \"Who?\" in Chichewa",
        "questionFr": "Écris « Qui ? » en chichewa",
        "correctAnswer": "Ndani",
        "explain": "\"Ndani?\" = Who?",
        "explainFr": "« Ndani? » = Qui ?"
      },
      {
        "id": "ny-k2b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Chichewa?",
        "questionFr": "Comment dit-on « Quoi ? » en chichewa ?",
        "correctAnswer": "Chiyani?",
        "options": [
          "Chiyani?",
          "Nzoona",
          "Ichi",
          "Ndi ndani?"
        ],
        "explain": "\"Chiyani?\" = What?",
        "explainFr": "« Chiyani? » = Quoi ?"
      },
      {
        "id": "ny-k2b1-q13",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Chonde, ndipatseni kapu iyi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Chonde, ndipatseni kapu iyi. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"Kapu iyi\" = this cup.",
        "explainFr": "« Kapu iyi » = cette tasse.",
        "act": {
          "scene": "obi",
          "line": "Chonde, ndipatseni kapu iyi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"What is this?\" in Chichewa?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en chichewa ?",
        "correctAnswer": "Ichi nchiyani?",
        "options": [
          "Ichi nchiyani?",
          "Nzoona",
          "Chiyani?",
          "Ndani?"
        ],
        "explain": "\"Ichi\" = this (thing), \"nchiyani\" = is what.",
        "explainFr": "« Ichi » = ceci, « nchiyani » = c'est quoi."
      },
      {
        "id": "ny-k2b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"It is true, that is right\" in Chichewa?",
        "questionFr": "Comment dit-on « C'est vrai » en chichewa ?",
        "correctAnswer": "Nzoona",
        "options": [
          "Nzoona",
          "Ndi ndani?",
          "Ichi",
          "Ichi nchiyani?"
        ],
        "explain": "\"Nzoona\" = It is true, that is right.",
        "explainFr": "« Nzoona » = C'est vrai."
      },
      {
        "id": "ny-k2b1-q16",
        "type": "type-answer",
        "question": "Type \"What?\" in Chichewa",
        "questionFr": "Écris « Quoi ? » en chichewa",
        "correctAnswer": "Chiyani",
        "explain": "\"Chiyani?\" = What?",
        "explainFr": "« Chiyani? » = Quoi ?"
      },
      {
        "id": "ny-k2b1-q17",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Ndani",
        "options": [
          "Ndani",
          "Chiyani",
          "Kuti",
          "Zingati"
        ]
      },
      {
        "id": "ny-k2b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"This\" in Chichewa?",
        "questionFr": "Comment dit-on « Ceci » en chichewa ?",
        "correctAnswer": "Ichi",
        "options": [
          "Ichi",
          "Ndani?",
          "Ichi nchiyani?",
          "Ndi ndani?"
        ],
        "explain": "\"Ichi\" = This.",
        "explainFr": "« Ichi » = Ceci."
      },
      {
        "id": "ny-k2b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Chichewa?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en chichewa ?",
        "correctAnswer": "Ndi ndani?",
        "options": [
          "Ichi nchiyani?",
          "Ichi",
          "Ndi ndani?",
          "Ndani?"
        ],
        "explain": "\"Ndi ndani?\" = Who is it?",
        "explainFr": "« Ndi ndani? » = Qui est-ce ?"
      },
      {
        "id": "ny-k2b1-q20",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Chichewa",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en chichewa",
        "correctAnswer": "Ichi nchiyani",
        "explain": "\"Ichi\" = this (thing), \"nchiyani\" = is what.",
        "explainFr": "« Ichi » = ceci, « nchiyani » = c'est quoi."
      }
    ]
  },
  {
    "id": "ny-k2b-2",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Kuti? Where, near and far",
    "titleFr": "Kuti ? Où, près et loin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2b2-q1",
        "type": "multiple-choice",
        "question": "Kondwani meets you on the path: \"Mukupita kuti?\" What does he ask?",
        "questionFr": "Kondwani te croise sur le chemin : « Mukupita kuti ? » Que demande-t-il ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Where are you going?",
          "Where is the market?",
          "Who are you?",
          "How are you?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Où vas-tu ?",
          "Où est le marché ?",
          "Qui es-tu ?",
          "Comment vas-tu ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Mukupita kuti?",
          "reply": "Ndikupita kunyumba!"
        }
      },
      {
        "id": "ny-k2b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Kuti?\" mean?",
        "questionFr": "Que veut dire « Kuti? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where are you going?",
          "I am going home",
          "Where?",
          "Far"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où allez-vous ?",
          "Je rentre à la maison",
          "Où ?",
          "Loin"
        ],
        "explain": "\"Kuti?\" = Where?",
        "explainFr": "« Kuti? » = Où ?"
      },
      {
        "id": "ny-k2b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Chili kuti?\" mean?",
        "questionFr": "Que veut dire « Chili kuti? » ?",
        "correctAnswer": "Where is it?",
        "options": [
          "Where is it?",
          "Where are you going?",
          "Near, close by",
          "I am going home"
        ],
        "correctAnswerFr": "Où est-ce ?",
        "optionsFr": [
          "Où est-ce ?",
          "Où allez-vous ?",
          "Tout près",
          "Je rentre à la maison"
        ],
        "explain": "\"Chili kuti?\" = Where is it?",
        "explainFr": "« Chili kuti? » = Où est-ce ?"
      },
      {
        "id": "ny-k2b2-q4",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Sukulu ili kumanja\" = the school is on the right. \"Kumeneko\" = there.",
        "explainFr": "« Sukulu ili kumanja » = l'école est à droite. « Kumeneko » = là-bas.",
        "place": {
          "kind": "road",
          "line": "Sukulu ili kumanja. Pitani kumeneko!"
        }
      },
      {
        "id": "ny-k2b2-q5",
        "type": "multiple-choice",
        "question": "What does \"Mukupita kuti?\" mean?",
        "questionFr": "Que veut dire « Mukupita kuti? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Where is it?",
          "Far",
          "Where are you going?",
          "Near, close by"
        ],
        "correctAnswerFr": "Où allez-vous ?",
        "optionsFr": [
          "Où est-ce ?",
          "Loin",
          "Où allez-vous ?",
          "Tout près"
        ],
        "explain": "\"Mukupita\" = you are going (polite).",
        "explainFr": "« Mukupita » = vous allez."
      },
      {
        "id": "ny-k2b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndikupita kunyumba\" mean?",
        "questionFr": "Que veut dire « Ndikupita kunyumba » ?",
        "correctAnswer": "I am going home",
        "options": [
          "Where?",
          "Near, close by",
          "I am going home",
          "Where is it?"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Où ?",
          "Tout près",
          "Je rentre à la maison",
          "Où est-ce ?"
        ],
        "explain": "\"Ndikupita kunyumba\" = I am going home.",
        "explainFr": "« Ndikupita kunyumba » = Je rentre à la maison."
      },
      {
        "id": "ny-k2b2-q7",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "The market: go straight on.",
        "explainFr": "Le marché : allez tout droit.",
        "place": {
          "kind": "road",
          "line": "Msika? Pitani molunjika!"
        }
      },
      {
        "id": "ny-k2b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Pafupi\" mean?",
        "questionFr": "Que veut dire « Pafupi » ?",
        "correctAnswer": "Near, close by",
        "options": [
          "Where?",
          "Where are you going?",
          "Near, close by",
          "I am going home"
        ],
        "correctAnswerFr": "Tout près",
        "optionsFr": [
          "Où ?",
          "Où allez-vous ?",
          "Tout près",
          "Je rentre à la maison"
        ],
        "explain": "\"Pafupi\" = Near, close by.",
        "explainFr": "« Pafupi » = Tout près."
      },
      {
        "id": "ny-k2b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Kutali\" mean?",
        "questionFr": "Que veut dire « Kutali » ?",
        "correctAnswer": "Far",
        "options": [
          "Near, close by",
          "I am going home",
          "Far",
          "Where is it?"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Tout près",
          "Je rentre à la maison",
          "Loin",
          "Où est-ce ?"
        ],
        "explain": "\"Kutali\" = Far.",
        "explainFr": "« Kutali » = Loin."
      },
      {
        "id": "ny-k2b2-q10",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Kunyumba kwanu\" = your home: on the left.",
        "explainFr": "« Kunyumba kwanu » = votre maison : à gauche.",
        "place": {
          "kind": "road",
          "line": "Kunyumba kwanu kuli kumanzere."
        }
      },
      {
        "id": "ny-k2b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Chichewa?",
        "questionFr": "Comment dit-on « Où ? » en chichewa ?",
        "correctAnswer": "Kuti?",
        "options": [
          "Mukupita kuti?",
          "Ndikupita kunyumba",
          "Kuti?",
          "Chili kuti?"
        ],
        "explain": "\"Kuti?\" = Where?",
        "explainFr": "« Kuti? » = Où ?"
      },
      {
        "id": "ny-k2b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Near, close by\" in Chichewa?",
        "questionFr": "Comment dit-on « Tout près » en chichewa ?",
        "correctAnswer": "Pafupi",
        "options": [
          "Kutali",
          "Chili kuti?",
          "Kuti?",
          "Pafupi"
        ],
        "explain": "\"Pafupi\" = Near, close by.",
        "explainFr": "« Pafupi » = Tout près."
      },
      {
        "id": "ny-k2b2-q13",
        "type": "multiple-choice",
        "question": "Is the market near? Chikondi: \"Ayi, uli kutali.\" What does she mean?",
        "questionFr": "Le marché est-il près ? Chikondi : « Ayi, uli kutali. » Que veut-elle dire ?",
        "correctAnswer": "No, it is far",
        "options": [
          "No, it is far",
          "Yes, it is near",
          "It is closed",
          "It is new"
        ],
        "correctAnswerFr": "Non, c'est loin",
        "optionsFr": [
          "Non, c'est loin",
          "Oui, c'est près",
          "C'est fermé",
          "C'est nouveau"
        ]
      },
      {
        "id": "ny-k2b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Chichewa?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en chichewa ?",
        "correctAnswer": "Ndikupita kunyumba",
        "options": [
          "Kutali",
          "Pafupi",
          "Ndikupita kunyumba",
          "Chili kuti?"
        ],
        "explain": "\"Ndikupita kunyumba\" = I am going home.",
        "explainFr": "« Ndikupita kunyumba » = Je rentre à la maison."
      },
      {
        "id": "ny-k2b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Chichewa?",
        "questionFr": "Comment dit-on « Loin » en chichewa ?",
        "correctAnswer": "Kutali",
        "options": [
          "Ndikupita kunyumba",
          "Kuti?",
          "Pafupi",
          "Kutali"
        ],
        "explain": "\"Kutali\" = Far.",
        "explainFr": "« Kutali » = Loin."
      },
      {
        "id": "ny-k2b2-q16",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Mwasochera\" = you are lost: go back.",
        "explainFr": "« Mwasochera » = vous êtes perdu : faites demi-tour.",
        "place": {
          "kind": "road",
          "line": "Mwasochera! Bwererani!"
        }
      },
      {
        "id": "ny-k2b2-q17",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Chichewa",
        "questionFr": "Écris « Où est-ce ? » en chichewa",
        "correctAnswer": "Chili kuti",
        "explain": "\"Chili kuti?\" = Where is it?",
        "explainFr": "« Chili kuti? » = Où est-ce ?"
      },
      {
        "id": "ny-k2b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Chichewa?",
        "questionFr": "Comment dit-on « Où allez-vous ? » en chichewa ?",
        "correctAnswer": "Mukupita kuti?",
        "options": [
          "Ndikupita kunyumba",
          "Kutali",
          "Chili kuti?",
          "Mukupita kuti?"
        ],
        "explain": "\"Mukupita\" = you are going (polite).",
        "explainFr": "« Mukupita » = vous allez."
      },
      {
        "id": "ny-k2b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Chichewa?",
        "questionFr": "Comment dit-on « Où est-ce ? » en chichewa ?",
        "correctAnswer": "Chili kuti?",
        "options": [
          "Pafupi",
          "Chili kuti?",
          "Ndikupita kunyumba",
          "Mukupita kuti?"
        ],
        "explain": "\"Chili kuti?\" = Where is it?",
        "explainFr": "« Chili kuti? » = Où est-ce ?"
      },
      {
        "id": "ny-k2b2-q20",
        "type": "type-answer",
        "question": "Type \"Where?\" in Chichewa",
        "questionFr": "Écris « Où ? » en chichewa",
        "correctAnswer": "Kuti",
        "explain": "\"Kuti?\" = Where?",
        "explainFr": "« Kuti? » = Où ?"
      }
    ]
  },
  {
    "id": "ny-k2b-3",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Zingati? Counting sweet potatoes at Agogo's",
    "titleFr": "Zingati ? Compter les patates douces chez Agogo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Zingati?\" mean?",
        "questionFr": "Que veut dire « Zingati? » ?",
        "correctAnswer": "How many?",
        "options": [
          "Five",
          "Two",
          "One",
          "How many?"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Cinq",
          "Deux",
          "Un",
          "Combien ?"
        ],
        "explain": "\"Zingati\" = how many (for things like mbatata).",
        "explainFr": "« Zingati » = combien (pour des choses comme mbatata)."
      },
      {
        "id": "ny-k2b3-q2",
        "type": "multiple-choice",
        "question": "Agogo Banda asks: \"Ndipatseni mbatata imodzi.\" Give the right number.",
        "questionFr": "Agogo Banda demande : « Ndipatseni mbatata imodzi. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Imodzi\" = one: mbatata imodzi = one sweet potato. The number comes AFTER the thing.",
        "explainFr": "« Imodzi » = un : mbatata imodzi = une patate douce. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "obi",
          "line": "Ndipatseni mbatata imodzi.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ny-k2b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Imodzi\" mean?",
        "questionFr": "Que veut dire « Imodzi » ?",
        "correctAnswer": "One",
        "options": [
          "Two",
          "Five",
          "Four",
          "One"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Deux",
          "Cinq",
          "Quatre",
          "Un"
        ],
        "explain": "\"Imodzi\" = one (mbatata imodzi). The number comes after the thing and agrees with it.",
        "explainFr": "« Imodzi » = un (mbatata imodzi). Le nombre vient après la chose et s'accorde."
      },
      {
        "id": "ny-k2b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Ziwiri\" mean?",
        "questionFr": "Que veut dire « Ziwiri » ?",
        "correctAnswer": "Two",
        "options": [
          "How many?",
          "Two",
          "Five",
          "One"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Combien ?",
          "Deux",
          "Cinq",
          "Un"
        ],
        "explain": "\"Ziwiri\" = Two.",
        "explainFr": "« Ziwiri » = Deux."
      },
      {
        "id": "ny-k2b3-q5",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndibweretsereni mbatata ziwiri.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndibweretsereni mbatata ziwiri. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Mbatata ziwiri = two sweet potatoes.",
        "explainFr": "Mbatata ziwiri = deux patates douces.",
        "act": {
          "scene": "obi",
          "line": "Ndibweretsereni mbatata ziwiri.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "ny-k2b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Zitatu\" mean?",
        "questionFr": "Que veut dire « Zitatu » ?",
        "correctAnswer": "Three",
        "options": [
          "How many?",
          "Three",
          "Five",
          "Two"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Combien ?",
          "Trois",
          "Cinq",
          "Deux"
        ],
        "explain": "\"Zitatu\" = Three.",
        "explainFr": "« Zitatu » = Trois."
      },
      {
        "id": "ny-k2b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Zinayi\" mean?",
        "questionFr": "Que veut dire « Zinayi » ?",
        "correctAnswer": "Four",
        "options": [
          "Two",
          "How many?",
          "Three",
          "Four"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Deux",
          "Combien ?",
          "Trois",
          "Quatre"
        ],
        "explain": "\"Zinayi\" = Four.",
        "explainFr": "« Zinayi » = Quatre."
      },
      {
        "id": "ny-k2b3-q8",
        "type": "multiple-choice",
        "question": "Kondwani asks: \"Mbatata zitatu, chonde.\" Give the right number.",
        "questionFr": "Kondwani demande : « Mbatata zitatu, chonde. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Mbatata zitatu = three sweet potatoes.",
        "explainFr": "Mbatata zitatu = trois patates douces.",
        "act": {
          "scene": "obi",
          "line": "Mbatata zitatu, chonde.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "ny-k2b3-q9",
        "type": "multiple-choice",
        "question": "What does \"Zisanu\" mean?",
        "questionFr": "Que veut dire « Zisanu » ?",
        "correctAnswer": "Five",
        "options": [
          "How many?",
          "Five",
          "Two",
          "Three"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Combien ?",
          "Cinq",
          "Deux",
          "Trois"
        ],
        "explain": "\"Zisanu\" = Five.",
        "explainFr": "« Zisanu » = Cinq."
      },
      {
        "id": "ny-k2b3-q10",
        "type": "type-answer",
        "question": "Type \"One\" in Chichewa",
        "questionFr": "Écris « Un » en chichewa",
        "correctAnswer": "Imodzi",
        "explain": "\"Imodzi\" = one (mbatata imodzi). The number comes after the thing and agrees with it.",
        "explainFr": "« Imodzi » = un (mbatata imodzi). Le nombre vient après la chose et s'accorde."
      },
      {
        "id": "ny-k2b3-q11",
        "type": "multiple-choice",
        "question": "Agogo asks \"Muli ndi mbatata zingati?\" What does he want to know?",
        "questionFr": "Agogo demande « Muli ndi mbatata zingati ? » Que veut-il savoir ?",
        "correctAnswer": "How many sweet potatoes you have",
        "options": [
          "How many sweet potatoes you have",
          "Where the sweet potatoes are",
          "Who cooked the sweet potatoes",
          "If the sweet potatoes are good"
        ],
        "correctAnswerFr": "Combien de patates douces tu as",
        "optionsFr": [
          "Combien de patates douces tu as",
          "Où sont les patates douces",
          "Qui a cuit les patates douces",
          "Si les patates douces sont bonnes"
        ],
        "explain": "\"Muli ndi\" = you have, \"zingati\" = how many.",
        "explainFr": "« Muli ndi » = vous avez, « zingati » = combien."
      },
      {
        "id": "ny-k2b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Chichewa?",
        "questionFr": "Comment dit-on « Cinq » en chichewa ?",
        "correctAnswer": "Zisanu",
        "options": [
          "Imodzi",
          "Zisanu",
          "Zinayi",
          "Zingati?"
        ],
        "explain": "\"Zisanu\" = Five.",
        "explainFr": "« Zisanu » = Cinq."
      },
      {
        "id": "ny-k2b3-q13",
        "type": "type-answer",
        "question": "Type \"How many?\" in Chichewa",
        "questionFr": "Écris « Combien ? » en chichewa",
        "correctAnswer": "Zingati",
        "explain": "\"Zingati\" = how many (for things like mbatata).",
        "explainFr": "« Zingati » = combien (pour des choses comme mbatata)."
      },
      {
        "id": "ny-k2b3-q14",
        "type": "multiple-choice",
        "question": "Agogo Banda asks: \"Ndikufuna mbatata zinayi.\" Give the right number.",
        "questionFr": "Agogo Banda demande : « Ndikufuna mbatata zinayi. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Ndikufuna\" = I want. Mbatata zinayi = four sweet potatoes.",
        "explainFr": "« Ndikufuna » = je veux. Mbatata zinayi = quatre patates douces.",
        "act": {
          "scene": "obi",
          "line": "Ndikufuna mbatata zinayi.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ny-k2b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Chichewa?",
        "questionFr": "Comment dit-on « Quatre » en chichewa ?",
        "correctAnswer": "Zinayi",
        "options": [
          "Zitatu",
          "Ziwiri",
          "Zinayi",
          "Imodzi"
        ],
        "explain": "\"Zinayi\" = Four.",
        "explainFr": "« Zinayi » = Quatre."
      },
      {
        "id": "ny-k2b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Chichewa?",
        "questionFr": "Comment dit-on « Un » en chichewa ?",
        "correctAnswer": "Imodzi",
        "options": [
          "Zisanu",
          "Zitatu",
          "Zingati?",
          "Imodzi"
        ],
        "explain": "\"Imodzi\" = one (mbatata imodzi). The number comes after the thing and agrees with it.",
        "explainFr": "« Imodzi » = un (mbatata imodzi). Le nombre vient après la chose et s'accorde."
      },
      {
        "id": "ny-k2b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Chichewa?",
        "questionFr": "Comment dit-on « Combien ? » en chichewa ?",
        "correctAnswer": "Zingati?",
        "options": [
          "Zisanu",
          "Zitatu",
          "Imodzi",
          "Zingati?"
        ],
        "explain": "\"Zingati\" = how many (for things like mbatata).",
        "explainFr": "« Zingati » = combien (pour des choses comme mbatata)."
      },
      {
        "id": "ny-k2b3-q18",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndibweretsereni mbatata zisanu.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndibweretsereni mbatata zisanu. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Mbatata zisanu = five sweet potatoes.",
        "explainFr": "Mbatata zisanu = cinq patates douces.",
        "act": {
          "scene": "obi",
          "line": "Ndibweretsereni mbatata zisanu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "ny-k2b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Chichewa?",
        "questionFr": "Comment dit-on « Trois » en chichewa ?",
        "correctAnswer": "Zitatu",
        "options": [
          "Imodzi",
          "Zitatu",
          "Zingati?",
          "Zisanu"
        ],
        "explain": "\"Zitatu\" = Three.",
        "explainFr": "« Zitatu » = Trois."
      },
      {
        "id": "ny-k2b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Chichewa?",
        "questionFr": "Comment dit-on « Deux » en chichewa ?",
        "correctAnswer": "Ziwiri",
        "options": [
          "Ziwiri",
          "Zinayi",
          "Zisanu",
          "Imodzi"
        ],
        "explain": "\"Ziwiri\" = Two.",
        "explainFr": "« Ziwiri » = Deux."
      }
    ]
  },
  {
    "id": "ny-k2b-4",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Liti? Chifukwa chiyani? When and why",
    "titleFr": "Liti ? Chifukwa chiyani ? Quand et pourquoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2b4-q1",
        "type": "multiple-choice",
        "question": "Chikondi: \"Mudzabwera liti?\" What does she ask?",
        "questionFr": "Chikondi : « Mudzabwera liti ? » Que demande-t-elle ?",
        "correctAnswer": "When will you come?",
        "options": [
          "When will you come?",
          "Why did you come?",
          "Who came?",
          "Where are you?"
        ],
        "correctAnswerFr": "Quand viendras-tu ?",
        "optionsFr": [
          "Quand viendras-tu ?",
          "Pourquoi es-tu venu ?",
          "Qui est venu ?",
          "Où es-tu ?"
        ],
        "talk": {
          "who": "ada",
          "line": "Mudzabwera liti?",
          "reply": "Mawa!"
        }
      },
      {
        "id": "ny-k2b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Liti?\" mean?",
        "questionFr": "Que veut dire « Liti? » ?",
        "correctAnswer": "When?",
        "options": [
          "Now",
          "I am hungry",
          "When?",
          "Rain is coming"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "Quand ?",
          "La pluie arrive"
        ],
        "explain": "\"Liti?\" = When?",
        "explainFr": "« Liti? » = Quand ?"
      },
      {
        "id": "ny-k2b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Chifukwa chiyani?\" mean?",
        "questionFr": "Que veut dire « Chifukwa chiyani? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Why?",
          "I am hungry",
          "Because",
          "Rain is coming"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Pourquoi ?",
          "J'ai faim",
          "Parce que",
          "La pluie arrive"
        ],
        "explain": "\"Chifukwa chiyani?\" = Why?",
        "explainFr": "« Chifukwa chiyani? » = Pourquoi ?"
      },
      {
        "id": "ny-k2b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Chifukwa\" mean?",
        "questionFr": "Que veut dire « Chifukwa » ?",
        "correctAnswer": "Because",
        "options": [
          "Why?",
          "Rain is coming",
          "Now",
          "Because"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Pourquoi ?",
          "La pluie arrive",
          "Maintenant",
          "Parce que"
        ],
        "explain": "\"Chifukwa\" = Because.",
        "explainFr": "« Chifukwa » = Parce que."
      },
      {
        "id": "ny-k2b4-q5",
        "type": "multiple-choice",
        "question": "Kondwani: \"Mukulira chifukwa chiyani?\" What does he ask?",
        "questionFr": "Kondwani : « Mukulira chifukwa chiyani ? » Que demande-t-il ?",
        "correctAnswer": "Why are you crying?",
        "options": [
          "Why are you crying?",
          "When are you crying?",
          "Who is crying?",
          "Are you eating?"
        ],
        "correctAnswerFr": "Pourquoi pleures-tu ?",
        "optionsFr": [
          "Pourquoi pleures-tu ?",
          "Quand pleures-tu ?",
          "Qui pleure ?",
          "Tu manges ?"
        ]
      },
      {
        "id": "ny-k2b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Mvula ikubwera\" mean?",
        "questionFr": "Que veut dire « Mvula ikubwera » ?",
        "correctAnswer": "Rain is coming",
        "options": [
          "Rain is coming",
          "Now",
          "When?",
          "I am hungry"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "La pluie arrive",
          "Maintenant",
          "Quand ?",
          "J'ai faim"
        ],
        "explain": "\"Mvula ikubwera\" = Rain is coming.",
        "explainFr": "« Mvula ikubwera » = La pluie arrive."
      },
      {
        "id": "ny-k2b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndili ndi njala\" mean?",
        "questionFr": "Que veut dire « Ndili ndi njala » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "I am hungry",
          "Rain is coming",
          "Because",
          "Why?"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "J'ai faim",
          "La pluie arrive",
          "Parce que",
          "Pourquoi ?"
        ],
        "explain": "\"Ndili ndi njala\" = I am with hunger: I am hungry.",
        "explainFr": "« Ndili ndi njala » = je suis avec la faim : j'ai faim."
      },
      {
        "id": "ny-k2b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Tsopano\" mean?",
        "questionFr": "Que veut dire « Tsopano » ?",
        "correctAnswer": "Now",
        "options": [
          "I am hungry",
          "When?",
          "Now",
          "Rain is coming"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "J'ai faim",
          "Quand ?",
          "Maintenant",
          "La pluie arrive"
        ],
        "explain": "\"Tsopano\" = Now.",
        "explainFr": "« Tsopano » = Maintenant."
      },
      {
        "id": "ny-k2b4-q9",
        "type": "multiple-choice",
        "question": "\"Ndikupita kunyumba chifukwa ndili ndi njala.\" Why is he going home?",
        "questionFr": "« Ndikupita kunyumba chifukwa ndili ndi njala. » Pourquoi rentre-t-il ?",
        "correctAnswer": "He is hungry",
        "options": [
          "He is hungry",
          "He is tired",
          "It is raining",
          "He is late"
        ],
        "correctAnswerFr": "Il a faim",
        "optionsFr": [
          "Il a faim",
          "Il est fatigué",
          "Il pleut",
          "Il est en retard"
        ],
        "explain": "\"Chifukwa\" = because; \"ndili ndi njala\" = I am hungry.",
        "explainFr": "« Chifukwa » = parce que ; « ndili ndi njala » = j'ai faim."
      },
      {
        "id": "ny-k2b4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Chichewa?",
        "questionFr": "Comment dit-on « Pourquoi ? » en chichewa ?",
        "correctAnswer": "Chifukwa chiyani?",
        "options": [
          "Mvula ikubwera",
          "Chifukwa",
          "Chifukwa chiyani?",
          "Ndili ndi njala"
        ],
        "explain": "\"Chifukwa chiyani?\" = Why?",
        "explainFr": "« Chifukwa chiyani? » = Pourquoi ?"
      },
      {
        "id": "ny-k2b4-q11",
        "type": "type-answer",
        "question": "Type \"Why?\" in Chichewa",
        "questionFr": "Écris « Pourquoi ? » en chichewa",
        "correctAnswer": "Chifukwa chiyani",
        "explain": "\"Chifukwa chiyani?\" = Why?",
        "explainFr": "« Chifukwa chiyani? » = Pourquoi ?"
      },
      {
        "id": "ny-k2b4-q12",
        "type": "type-answer",
        "question": "Type \"Because\" in Chichewa",
        "questionFr": "Écris « Parce que » en chichewa",
        "correctAnswer": "Chifukwa",
        "explain": "\"Chifukwa\" = Because.",
        "explainFr": "« Chifukwa » = Parce que."
      },
      {
        "id": "ny-k2b4-q13",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Mvula ikubwera! Nyamula dengu.\"",
        "questionFr": "Fais ce que dit Chikondi : « Mvula ikubwera! Nyamula dengu. »",
        "correctAnswer": "Pick up the basket",
        "options": [
          "Sit down",
          "Bring water",
          "Take the yam",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Ramasse le panier",
        "optionsFr": [
          "Assieds-toi",
          "Apporte de l'eau",
          "Prends l'igname",
          "Ramasse le panier"
        ],
        "explain": "\"Mvula ikubwera\" = the rain is coming: take the basket in.",
        "explainFr": "« Mvula ikubwera » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Mvula ikubwera! Nyamula dengu.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Now\" in Chichewa?",
        "questionFr": "Comment dit-on « Maintenant » en chichewa ?",
        "correctAnswer": "Tsopano",
        "options": [
          "Chifukwa",
          "Mvula ikubwera",
          "Chifukwa chiyani?",
          "Tsopano"
        ],
        "explain": "\"Tsopano\" = Now.",
        "explainFr": "« Tsopano » = Maintenant."
      },
      {
        "id": "ny-k2b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Rain is coming\" in Chichewa?",
        "questionFr": "Comment dit-on « La pluie arrive » en chichewa ?",
        "correctAnswer": "Mvula ikubwera",
        "options": [
          "Chifukwa",
          "Liti?",
          "Chifukwa chiyani?",
          "Mvula ikubwera"
        ],
        "explain": "\"Mvula ikubwera\" = Rain is coming.",
        "explainFr": "« Mvula ikubwera » = La pluie arrive."
      },
      {
        "id": "ny-k2b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Chichewa?",
        "questionFr": "Comment dit-on « Quand ? » en chichewa ?",
        "correctAnswer": "Liti?",
        "options": [
          "Tsopano",
          "Liti?",
          "Ndili ndi njala",
          "Chifukwa chiyani?"
        ],
        "explain": "\"Liti?\" = When?",
        "explainFr": "« Liti? » = Quand ?"
      },
      {
        "id": "ny-k2b4-q17",
        "type": "multiple-choice",
        "question": "Which word means \"because\"?",
        "questionFr": "Quel mot veut dire « parce que » ?",
        "correctAnswer": "Chifukwa",
        "options": [
          "Chifukwa",
          "Kuti",
          "Tsopano",
          "Ndani"
        ]
      },
      {
        "id": "ny-k2b4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Chichewa?",
        "questionFr": "Comment dit-on « J'ai faim » en chichewa ?",
        "correctAnswer": "Ndili ndi njala",
        "options": [
          "Liti?",
          "Tsopano",
          "Ndili ndi njala",
          "Chifukwa chiyani?"
        ],
        "explain": "\"Ndili ndi njala\" = I am with hunger: I am hungry.",
        "explainFr": "« Ndili ndi njala » = je suis avec la faim : j'ai faim."
      },
      {
        "id": "ny-k2b4-q19",
        "type": "type-answer",
        "question": "Type \"When?\" in Chichewa",
        "questionFr": "Écris « Quand ? » en chichewa",
        "correctAnswer": "Liti",
        "explain": "\"Liti?\" = When?",
        "explainFr": "« Liti? » = Quand ?"
      },
      {
        "id": "ny-k2b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Chichewa?",
        "questionFr": "Comment dit-on « Parce que » en chichewa ?",
        "correctAnswer": "Chifukwa",
        "options": [
          "Mvula ikubwera",
          "Chifukwa chiyani?",
          "Chifukwa",
          "Tsopano"
        ],
        "explain": "\"Chifukwa\" = Because.",
        "explainFr": "« Chifukwa » = Parce que."
      }
    ]
  },
  {
    "id": "ny-k2b-5",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the questions chest",
    "titleFr": "Révision : le coffre des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2b5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Near, close by\" in Chichewa?",
        "questionFr": "Comment dit-on « Tout près » en chichewa ?",
        "correctAnswer": "Pafupi",
        "options": [
          "Kutali",
          "Chili kuti?",
          "Kuti?",
          "Pafupi"
        ],
        "explain": "\"Pafupi\" = Near, close by.",
        "explainFr": "« Pafupi » = Tout près."
      },
      {
        "id": "ny-k2b5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"This\" in Chichewa?",
        "questionFr": "Comment dit-on « Ceci » en chichewa ?",
        "correctAnswer": "Ichi",
        "options": [
          "Ichi",
          "Ndani?",
          "Ichi nchiyani?",
          "Ndi ndani?"
        ],
        "explain": "\"Ichi\" = This.",
        "explainFr": "« Ichi » = Ceci."
      },
      {
        "id": "ny-k2b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Chichewa?",
        "questionFr": "Comment dit-on « Quoi ? » en chichewa ?",
        "correctAnswer": "Chiyani?",
        "options": [
          "Chiyani?",
          "Nzoona",
          "Ichi",
          "Ndi ndani?"
        ],
        "explain": "\"Chiyani?\" = What?",
        "explainFr": "« Chiyani? » = Quoi ?"
      },
      {
        "id": "ny-k2b5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Chichewa?",
        "questionFr": "Comment dit-on « Pourquoi ? » en chichewa ?",
        "correctAnswer": "Chifukwa chiyani?",
        "options": [
          "Mvula ikubwera",
          "Chifukwa",
          "Chifukwa chiyani?",
          "Ndili ndi njala"
        ],
        "explain": "\"Chifukwa chiyani?\" = Why?",
        "explainFr": "« Chifukwa chiyani? » = Pourquoi ?"
      },
      {
        "id": "ny-k2b5-q5",
        "type": "multiple-choice",
        "question": "What does \"Ichi\" mean?",
        "questionFr": "Que veut dire « Ichi » ?",
        "correctAnswer": "This",
        "options": [
          "It is true, that is right",
          "This",
          "Who is it?",
          "Who?"
        ],
        "correctAnswerFr": "Ceci",
        "optionsFr": [
          "C'est vrai",
          "Ceci",
          "Qui est-ce ?",
          "Qui ?"
        ],
        "explain": "\"Ichi\" = This.",
        "explainFr": "« Ichi » = Ceci."
      },
      {
        "id": "ny-k2b5-q6",
        "type": "type-answer",
        "question": "Type \"Why?\" in Chichewa",
        "questionFr": "Écris « Pourquoi ? » en chichewa",
        "correctAnswer": "Chifukwa chiyani",
        "explain": "\"Chifukwa chiyani?\" = Why?",
        "explainFr": "« Chifukwa chiyani? » = Pourquoi ?"
      },
      {
        "id": "ny-k2b5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Chichewa?",
        "questionFr": "Comment dit-on « Où allez-vous ? » en chichewa ?",
        "correctAnswer": "Mukupita kuti?",
        "options": [
          "Ndikupita kunyumba",
          "Kutali",
          "Chili kuti?",
          "Mukupita kuti?"
        ],
        "explain": "\"Mukupita\" = you are going (polite).",
        "explainFr": "« Mukupita » = vous allez."
      },
      {
        "id": "ny-k2b5-q8",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Chichewa",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en chichewa",
        "correctAnswer": "Ichi nchiyani",
        "explain": "\"Ichi\" = this (thing), \"nchiyani\" = is what.",
        "explainFr": "« Ichi » = ceci, « nchiyani » = c'est quoi."
      },
      {
        "id": "ny-k2b5-q9",
        "type": "multiple-choice",
        "question": "What does \"Kutali\" mean?",
        "questionFr": "Que veut dire « Kutali » ?",
        "correctAnswer": "Far",
        "options": [
          "Near, close by",
          "I am going home",
          "Far",
          "Where is it?"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Tout près",
          "Je rentre à la maison",
          "Loin",
          "Où est-ce ?"
        ],
        "explain": "\"Kutali\" = Far.",
        "explainFr": "« Kutali » = Loin."
      },
      {
        "id": "ny-k2b5-q10",
        "type": "type-answer",
        "question": "Type \"When?\" in Chichewa",
        "questionFr": "Écris « Quand ? » en chichewa",
        "correctAnswer": "Liti",
        "explain": "\"Liti?\" = When?",
        "explainFr": "« Liti? » = Quand ?"
      },
      {
        "id": "ny-k2b5-q11",
        "type": "multiple-choice",
        "question": "What does \"Chifukwa chiyani?\" mean?",
        "questionFr": "Que veut dire « Chifukwa chiyani? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Why?",
          "I am hungry",
          "Because",
          "Rain is coming"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Pourquoi ?",
          "J'ai faim",
          "Parce que",
          "La pluie arrive"
        ],
        "explain": "\"Chifukwa chiyani?\" = Why?",
        "explainFr": "« Chifukwa chiyani? » = Pourquoi ?"
      },
      {
        "id": "ny-k2b5-q12",
        "type": "multiple-choice",
        "question": "What does \"Zitatu\" mean?",
        "questionFr": "Que veut dire « Zitatu » ?",
        "correctAnswer": "Three",
        "options": [
          "How many?",
          "Three",
          "Five",
          "Two"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Combien ?",
          "Trois",
          "Cinq",
          "Deux"
        ],
        "explain": "\"Zitatu\" = Three.",
        "explainFr": "« Zitatu » = Trois."
      },
      {
        "id": "ny-k2b5-q13",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Mvula ikubwera! Nyamula dengu.\"",
        "questionFr": "Fais ce que dit Chikondi : « Mvula ikubwera! Nyamula dengu. »",
        "correctAnswer": "Pick up the basket",
        "options": [
          "Sit down",
          "Bring water",
          "Take the yam",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Ramasse le panier",
        "optionsFr": [
          "Assieds-toi",
          "Apporte de l'eau",
          "Prends l'igname",
          "Ramasse le panier"
        ],
        "explain": "\"Mvula ikubwera\" = the rain is coming: take the basket in.",
        "explainFr": "« Mvula ikubwera » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Mvula ikubwera! Nyamula dengu.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2b5-q14",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Mwasochera\" = you are lost: go back.",
        "explainFr": "« Mwasochera » = vous êtes perdu : faites demi-tour.",
        "place": {
          "kind": "road",
          "line": "Mwasochera! Bwererani!"
        }
      },
      {
        "id": "ny-k2b5-q15",
        "type": "multiple-choice",
        "question": "Kondwani asks: \"Mbatata zitatu, chonde.\" Give the right number.",
        "questionFr": "Kondwani demande : « Mbatata zitatu, chonde. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Mbatata zitatu = three sweet potatoes.",
        "explainFr": "Mbatata zitatu = trois patates douces.",
        "act": {
          "scene": "obi",
          "line": "Mbatata zitatu, chonde.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "ny-k2b5-q16",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Chonde, ndipatseni kapu iyi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Chonde, ndipatseni kapu iyi. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"Kapu iyi\" = this cup.",
        "explainFr": "« Kapu iyi » = cette tasse.",
        "act": {
          "scene": "obi",
          "line": "Chonde, ndipatseni kapu iyi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2b5-q17",
        "type": "multiple-choice",
        "question": "What does \"Ziwiri\" mean?",
        "questionFr": "Que veut dire « Ziwiri » ?",
        "correctAnswer": "Two",
        "options": [
          "How many?",
          "Two",
          "Five",
          "One"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Combien ?",
          "Deux",
          "Cinq",
          "Un"
        ],
        "explain": "\"Ziwiri\" = Two.",
        "explainFr": "« Ziwiri » = Deux."
      },
      {
        "id": "ny-k2b5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Chichewa?",
        "questionFr": "Comment dit-on « Combien ? » en chichewa ?",
        "correctAnswer": "Zingati?",
        "options": [
          "Zisanu",
          "Zitatu",
          "Imodzi",
          "Zingati?"
        ],
        "explain": "\"Zingati\" = how many (for things like mbatata).",
        "explainFr": "« Zingati » = combien (pour des choses comme mbatata)."
      },
      {
        "id": "ny-k2b5-q19",
        "type": "multiple-choice",
        "question": "What does \"Kuti?\" mean?",
        "questionFr": "Que veut dire « Kuti? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where are you going?",
          "I am going home",
          "Where?",
          "Far"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où allez-vous ?",
          "Je rentre à la maison",
          "Où ?",
          "Loin"
        ],
        "explain": "\"Kuti?\" = Where?",
        "explainFr": "« Kuti? » = Où ?"
      },
      {
        "id": "ny-k2b5-q20",
        "type": "type-answer",
        "question": "Type \"One\" in Chichewa",
        "questionFr": "Écris « Un » en chichewa",
        "correctAnswer": "Imodzi",
        "explain": "\"Imodzi\" = one (mbatata imodzi). The number comes after the thing and agrees with it.",
        "explainFr": "« Imodzi » = un (mbatata imodzi). Le nombre vient après la chose et s'accorde."
      }
    ]
  },
  {
    "id": "ny-k2b-6",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Mafunso pabwalo: questions at the bwalo",
    "titleFr": "Mafunso pabwalo : des questions au bwalo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2b6-q1",
        "type": "multiple-choice",
        "question": "Kondwani: \"Mukupita kuti?\" You are going to the market. What do you say?",
        "questionFr": "Kondwani : « Mukupita kuti ? » Tu vas au marché. Que dis-tu ?",
        "correctAnswer": "Ndikupita kumsika",
        "options": [
          "Ndikupita kumsika",
          "Ndikupita kunyumba",
          "Ndikupita kusukulu",
          "Ndi ndani"
        ],
        "talk": {
          "who": "ugo",
          "line": "Mukupita kuti?"
        }
      },
      {
        "id": "ny-k2b6-q2",
        "type": "type-answer",
        "question": "Type \"How many?\" in Chichewa",
        "questionFr": "Écris « Combien ? » en chichewa",
        "correctAnswer": "Zingati",
        "explain": "\"Zingati\" = how many (for things like mbatata).",
        "explainFr": "« Zingati » = combien (pour des choses comme mbatata)."
      },
      {
        "id": "ny-k2b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Nzoona\" mean?",
        "questionFr": "Que veut dire « Nzoona » ?",
        "correctAnswer": "It is true, that is right",
        "options": [
          "What is this?",
          "Who?",
          "This",
          "It is true, that is right"
        ],
        "correctAnswerFr": "C'est vrai",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui ?",
          "Ceci",
          "C'est vrai"
        ],
        "explain": "\"Nzoona\" = It is true, that is right.",
        "explainFr": "« Nzoona » = C'est vrai."
      },
      {
        "id": "ny-k2b6-q4",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "Straight on to the market.",
        "explainFr": "Tout droit vers le marché.",
        "place": {
          "kind": "road",
          "line": "Pitani molunjika!"
        }
      },
      {
        "id": "ny-k2b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"It is true, that is right\" in Chichewa?",
        "questionFr": "Comment dit-on « C'est vrai » en chichewa ?",
        "correctAnswer": "Nzoona",
        "options": [
          "Nzoona",
          "Ndi ndani?",
          "Ichi",
          "Ichi nchiyani?"
        ],
        "explain": "\"Nzoona\" = It is true, that is right.",
        "explainFr": "« Nzoona » = C'est vrai."
      },
      {
        "id": "ny-k2b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Chichewa?",
        "questionFr": "Comment dit-on « Loin » en chichewa ?",
        "correctAnswer": "Kutali",
        "options": [
          "Ndikupita kunyumba",
          "Kuti?",
          "Pafupi",
          "Kutali"
        ],
        "explain": "\"Kutali\" = Far.",
        "explainFr": "« Kutali » = Loin."
      },
      {
        "id": "ny-k2b6-q7",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndipatseni mbatata ziwiri.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndipatseni mbatata ziwiri. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Two sweet potatoes.",
        "explainFr": "Deux patates douces.",
        "act": {
          "scene": "obi",
          "line": "Ndipatseni mbatata ziwiri.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "ny-k2b6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Chichewa?",
        "questionFr": "Comment dit-on « Trois » en chichewa ?",
        "correctAnswer": "Zitatu",
        "options": [
          "Imodzi",
          "Zitatu",
          "Zingati?",
          "Zisanu"
        ],
        "explain": "\"Zitatu\" = Three.",
        "explainFr": "« Zitatu » = Trois."
      },
      {
        "id": "ny-k2b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Chichewa?",
        "questionFr": "Comment dit-on « Où est-ce ? » en chichewa ?",
        "correctAnswer": "Chili kuti?",
        "options": [
          "Pafupi",
          "Chili kuti?",
          "Ndikupita kunyumba",
          "Mukupita kuti?"
        ],
        "explain": "\"Chili kuti?\" = Where is it?",
        "explainFr": "« Chili kuti? » = Où est-ce ?"
      },
      {
        "id": "ny-k2b6-q10",
        "type": "multiple-choice",
        "question": "Agogo holds up his walking stick: \"Ichi nchiyani?\" What is he asking?",
        "questionFr": "Agogo lève sa canne : « Ichi nchiyani ? » Que demande-t-il ?",
        "correctAnswer": "What is this?",
        "options": [
          "What is this?",
          "Who is this?",
          "How many?",
          "When?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?",
          "Combien ?",
          "Quand ?"
        ]
      },
      {
        "id": "ny-k2b6-q11",
        "type": "multiple-choice",
        "question": "Kondwani: \"Mukulira chifukwa chiyani?\" What does he ask?",
        "questionFr": "Kondwani : « Mukulira chifukwa chiyani ? » Que demande-t-il ?",
        "correctAnswer": "Why are you crying?",
        "options": [
          "Why are you crying?",
          "When are you crying?",
          "Who is crying?",
          "Are you eating?"
        ],
        "correctAnswerFr": "Pourquoi pleures-tu ?",
        "optionsFr": [
          "Pourquoi pleures-tu ?",
          "Quand pleures-tu ?",
          "Qui pleure ?",
          "Tu manges ?"
        ]
      },
      {
        "id": "ny-k2b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Zingati?\" mean?",
        "questionFr": "Que veut dire « Zingati? » ?",
        "correctAnswer": "How many?",
        "options": [
          "Five",
          "Two",
          "One",
          "How many?"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Cinq",
          "Deux",
          "Un",
          "Combien ?"
        ],
        "explain": "\"Zingati\" = how many (for things like mbatata).",
        "explainFr": "« Zingati » = combien (pour des choses comme mbatata)."
      },
      {
        "id": "ny-k2b6-q13",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "Left to go home (\"bwererani\" = go back).",
        "explainFr": "À gauche pour rentrer (« bwererani » = retournez).",
        "place": {
          "kind": "road",
          "line": "Pitani kumanzere, bwererani kunyumba."
        }
      },
      {
        "id": "ny-k2b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Chichewa?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en chichewa ?",
        "correctAnswer": "Ndi ndani?",
        "options": [
          "Ichi nchiyani?",
          "Ichi",
          "Ndi ndani?",
          "Ndani?"
        ],
        "explain": "\"Ndi ndani?\" = Who is it?",
        "explainFr": "« Ndi ndani? » = Qui est-ce ?"
      },
      {
        "id": "ny-k2b6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Chichewa?",
        "questionFr": "Comment dit-on « Parce que » en chichewa ?",
        "correctAnswer": "Chifukwa",
        "options": [
          "Mvula ikubwera",
          "Chifukwa chiyani?",
          "Chifukwa",
          "Tsopano"
        ],
        "explain": "\"Chifukwa\" = Because.",
        "explainFr": "« Chifukwa » = Parce que."
      },
      {
        "id": "ny-k2b6-q16",
        "type": "multiple-choice",
        "question": "Agogo Banda asks: \"Ndikufuna mbatata zitatu.\" Give the right number.",
        "questionFr": "Agogo Banda demande : « Ndikufuna mbatata zitatu. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three sweet potatoes for Agogo.",
        "explainFr": "Trois patates douces pour Agogo.",
        "act": {
          "scene": "obi",
          "line": "Ndikufuna mbatata zitatu.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ny-k2b6-q17",
        "type": "type-answer",
        "question": "Type \"Why?\" in Chichewa",
        "questionFr": "Écris « Pourquoi ? » en chichewa",
        "correctAnswer": "Chifukwa chiyani",
        "explain": "\"Chifukwa chiyani?\" = Why?",
        "explainFr": "« Chifukwa chiyani? » = Pourquoi ?"
      },
      {
        "id": "ny-k2b6-q18",
        "type": "multiple-choice",
        "question": "What does \"Zisanu\" mean?",
        "questionFr": "Que veut dire « Zisanu » ?",
        "correctAnswer": "Five",
        "options": [
          "How many?",
          "Five",
          "Two",
          "Three"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Combien ?",
          "Cinq",
          "Deux",
          "Trois"
        ],
        "explain": "\"Zisanu\" = Five.",
        "explainFr": "« Zisanu » = Cinq."
      },
      {
        "id": "ny-k2b6-q19",
        "type": "multiple-choice",
        "question": "\"Mwabwera chifukwa chiyani?\" The best answer:",
        "questionFr": "« Mwabwera chifukwa chiyani ? » La meilleure réponse :",
        "correctAnswer": "Chifukwa ndikufuna kukuonani",
        "options": [
          "Chifukwa ndikufuna kukuonani",
          "Zingati",
          "Ndani",
          "Ichi nchiyani"
        ],
        "explain": "\"Mwabwera chifukwa chiyani?\" = why did you come? \"Because I want to see you.\"",
        "explainFr": "« Mwabwera chifukwa chiyani ? » = pourquoi êtes-vous venu ? « Parce que je veux vous voir. »"
      },
      {
        "id": "ny-k2b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Pafupi\" mean?",
        "questionFr": "Que veut dire « Pafupi » ?",
        "correctAnswer": "Near, close by",
        "options": [
          "Where?",
          "Where are you going?",
          "Near, close by",
          "I am going home"
        ],
        "correctAnswerFr": "Tout près",
        "optionsFr": [
          "Où ?",
          "Où allez-vous ?",
          "Tout près",
          "Je rentre à la maison"
        ],
        "explain": "\"Pafupi\" = Near, close by.",
        "explainFr": "« Pafupi » = Tout près."
      }
    ]
  },
  {
    "id": "ny-k2b-7",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The questions test",
    "titleFr": "L'épreuve des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2b7-q1",
        "type": "multiple-choice",
        "question": "The questions test. Agogo points at the market path: \"Msika uli kuti?\" Where is it?",
        "questionFr": "L'épreuve des questions. Agogo montre le chemin du marché : « Msika uli kuti ? » Où est-il ?",
        "correctAnswer": "Straight ahead",
        "options": [
          "Straight ahead",
          "On the left",
          "On the right",
          "Behind you"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Tout droit",
          "À gauche",
          "À droite",
          "Derrière toi"
        ],
        "talk": {
          "who": "elder",
          "line": "Msika uli kuti?"
        }
      },
      {
        "id": "ny-k2b7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Chichewa?",
        "questionFr": "Comment dit-on « Où allez-vous ? » en chichewa ?",
        "correctAnswer": "Mukupita kuti?",
        "options": [
          "Ndikupita kunyumba",
          "Kutali",
          "Chili kuti?",
          "Mukupita kuti?"
        ],
        "explain": "\"Mukupita\" = you are going (polite).",
        "explainFr": "« Mukupita » = vous allez."
      },
      {
        "id": "ny-k2b7-m2",
        "type": "multiple-choice",
        "question": "What does \"Ziwiri\" mean?",
        "questionFr": "Que veut dire « Ziwiri » ?",
        "correctAnswer": "Two",
        "options": [
          "How many?",
          "Two",
          "Five",
          "One"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Combien ?",
          "Deux",
          "Cinq",
          "Un"
        ],
        "explain": "\"Ziwiri\" = Two.",
        "explainFr": "« Ziwiri » = Deux."
      },
      {
        "id": "ny-k2b7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Chichewa?",
        "questionFr": "Comment dit-on « Trois » en chichewa ?",
        "correctAnswer": "Zitatu",
        "options": [
          "Imodzi",
          "Zitatu",
          "Zingati?",
          "Zisanu"
        ],
        "explain": "\"Zitatu\" = Three.",
        "explainFr": "« Zitatu » = Trois."
      },
      {
        "id": "ny-k2b7-m4",
        "type": "multiple-choice",
        "question": "What does \"Ndi ndani?\" mean?",
        "questionFr": "Que veut dire « Ndi ndani? » ?",
        "correctAnswer": "Who is it?",
        "options": [
          "Who is it?",
          "Who?",
          "What is this?",
          "What?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qui est-ce ?",
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "Quoi ?"
        ],
        "explain": "\"Ndi ndani?\" = Who is it?",
        "explainFr": "« Ndi ndani? » = Qui est-ce ?"
      },
      {
        "id": "ny-k2b7-m5",
        "type": "type-answer",
        "question": "Type \"Why?\" in Chichewa",
        "questionFr": "Écris « Pourquoi ? » en chichewa",
        "correctAnswer": "Chifukwa chiyani",
        "explain": "\"Chifukwa chiyani?\" = Why?",
        "explainFr": "« Chifukwa chiyani? » = Pourquoi ?"
      },
      {
        "id": "ny-k2b7-m6",
        "type": "multiple-choice",
        "question": "What does \"Chiyani?\" mean?",
        "questionFr": "Que veut dire « Chiyani? » ?",
        "correctAnswer": "What?",
        "options": [
          "What?",
          "It is true, that is right",
          "This",
          "What is this?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Quoi ?",
          "C'est vrai",
          "Ceci",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Chiyani?\" = What?",
        "explainFr": "« Chiyani? » = Quoi ?"
      },
      {
        "id": "ny-k2b7-m7",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "Left to go home (\"bwererani\" = go back).",
        "explainFr": "À gauche pour rentrer (« bwererani » = retournez).",
        "place": {
          "kind": "road",
          "line": "Pitani kumanzere, bwererani kunyumba."
        }
      },
      {
        "id": "ny-k2b7-m8",
        "type": "multiple-choice",
        "question": "What does \"Chili kuti?\" mean?",
        "questionFr": "Que veut dire « Chili kuti? » ?",
        "correctAnswer": "Where is it?",
        "options": [
          "Where is it?",
          "Where are you going?",
          "Near, close by",
          "I am going home"
        ],
        "correctAnswerFr": "Où est-ce ?",
        "optionsFr": [
          "Où est-ce ?",
          "Où allez-vous ?",
          "Tout près",
          "Je rentre à la maison"
        ],
        "explain": "\"Chili kuti?\" = Where is it?",
        "explainFr": "« Chili kuti? » = Où est-ce ?"
      },
      {
        "id": "ny-k2b7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Chichewa?",
        "questionFr": "Comment dit-on « Où ? » en chichewa ?",
        "correctAnswer": "Kuti?",
        "options": [
          "Mukupita kuti?",
          "Ndikupita kunyumba",
          "Kuti?",
          "Chili kuti?"
        ],
        "explain": "\"Kuti?\" = Where?",
        "explainFr": "« Kuti? » = Où ?"
      },
      {
        "id": "ny-k2b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Mvula ikubwera\" mean?",
        "questionFr": "Que veut dire « Mvula ikubwera » ?",
        "correctAnswer": "Rain is coming",
        "options": [
          "Rain is coming",
          "Now",
          "When?",
          "I am hungry"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "La pluie arrive",
          "Maintenant",
          "Quand ?",
          "J'ai faim"
        ],
        "explain": "\"Mvula ikubwera\" = Rain is coming.",
        "explainFr": "« Mvula ikubwera » = La pluie arrive."
      },
      {
        "id": "ny-k2b7-m11",
        "type": "type-answer",
        "question": "Type \"How many?\" in Chichewa",
        "questionFr": "Écris « Combien ? » en chichewa",
        "correctAnswer": "Zingati",
        "explain": "\"Zingati\" = how many (for things like mbatata).",
        "explainFr": "« Zingati » = combien (pour des choses comme mbatata)."
      },
      {
        "id": "ny-k2b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Chichewa?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en chichewa ?",
        "correctAnswer": "Ndi ndani?",
        "options": [
          "Ichi nchiyani?",
          "Ichi",
          "Ndi ndani?",
          "Ndani?"
        ],
        "explain": "\"Ndi ndani?\" = Who is it?",
        "explainFr": "« Ndi ndani? » = Qui est-ce ?"
      },
      {
        "id": "ny-k2b7-m13",
        "type": "multiple-choice",
        "question": "Agogo asks \"Muli ndi mbatata zingati?\" What does he want to know?",
        "questionFr": "Agogo demande « Muli ndi mbatata zingati ? » Que veut-il savoir ?",
        "correctAnswer": "How many sweet potatoes you have",
        "options": [
          "How many sweet potatoes you have",
          "Where the sweet potatoes are",
          "Who cooked the sweet potatoes",
          "If the sweet potatoes are good"
        ],
        "correctAnswerFr": "Combien de patates douces tu as",
        "optionsFr": [
          "Combien de patates douces tu as",
          "Où sont les patates douces",
          "Qui a cuit les patates douces",
          "Si les patates douces sont bonnes"
        ],
        "explain": "\"Muli ndi\" = you have, \"zingati\" = how many.",
        "explainFr": "« Muli ndi » = vous avez, « zingati » = combien."
      },
      {
        "id": "ny-k2b7-m14",
        "type": "multiple-choice",
        "question": "What does \"Liti?\" mean?",
        "questionFr": "Que veut dire « Liti? » ?",
        "correctAnswer": "When?",
        "options": [
          "Now",
          "I am hungry",
          "When?",
          "Rain is coming"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "Quand ?",
          "La pluie arrive"
        ],
        "explain": "\"Liti?\" = When?",
        "explainFr": "« Liti? » = Quand ?"
      },
      {
        "id": "ny-k2b7-m15",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndipatseni mbatata ziwiri.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndipatseni mbatata ziwiri. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Two sweet potatoes.",
        "explainFr": "Deux patates douces.",
        "act": {
          "scene": "obi",
          "line": "Ndipatseni mbatata ziwiri.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "ny-k2b7-m16",
        "type": "multiple-choice",
        "question": "Which word means \"because\"?",
        "questionFr": "Quel mot veut dire « parce que » ?",
        "correctAnswer": "Chifukwa",
        "options": [
          "Chifukwa",
          "Kuti",
          "Tsopano",
          "Ndani"
        ]
      },
      {
        "id": "ny-k2b7-m17",
        "type": "multiple-choice",
        "question": "What does \"Ichi nchiyani?\" mean?",
        "questionFr": "Que veut dire « Ichi nchiyani? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "What?",
          "It is true, that is right",
          "What is this?",
          "Who is it?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Quoi ?",
          "C'est vrai",
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Ichi\" = this (thing), \"nchiyani\" = is what.",
        "explainFr": "« Ichi » = ceci, « nchiyani » = c'est quoi."
      },
      {
        "id": "ny-k2b7-m18",
        "type": "multiple-choice",
        "question": "What does \"Pafupi\" mean?",
        "questionFr": "Que veut dire « Pafupi » ?",
        "correctAnswer": "Near, close by",
        "options": [
          "Where?",
          "Where are you going?",
          "Near, close by",
          "I am going home"
        ],
        "correctAnswerFr": "Tout près",
        "optionsFr": [
          "Où ?",
          "Où allez-vous ?",
          "Tout près",
          "Je rentre à la maison"
        ],
        "explain": "\"Pafupi\" = Near, close by.",
        "explainFr": "« Pafupi » = Tout près."
      },
      {
        "id": "ny-k2b7-q20",
        "type": "multiple-choice",
        "question": "Agogo nods: \"Mukudziwa kufunsa!\" What does he say?",
        "questionFr": "Agogo hoche la tête : « Mukudziwa kufunsa ! » Que dit-il ?",
        "correctAnswer": "You know how to ask!",
        "options": [
          "You know how to ask!",
          "You are lost!",
          "Go home!",
          "Bring the sweet potato!"
        ],
        "correctAnswerFr": "Tu sais poser des questions !",
        "optionsFr": [
          "Tu sais poser des questions !",
          "Tu es perdu !",
          "Rentre !",
          "Apporte la patate douce !"
        ],
        "explain": "\"Mukudziwa\" = you know, \"kufunsa\" = to ask.",
        "explainFr": "« Mukudziwa » = vous savez, « kufunsa » = demander.",
        "talk": {
          "who": "elder",
          "line": "Mukudziwa kufunsa!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ny-k2c-1",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Miyambi: what proverbs are",
    "titleFr": "Miyambi : ce que sont les proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2c1-q1",
        "type": "multiple-choice",
        "question": "Agogo says \"Mverani mwambi uwu.\" What is he going to do?",
        "questionFr": "Agogo dit « Mverani mwambi uwu. » Que va-t-il faire ?",
        "correctAnswer": "Tell a proverb",
        "options": [
          "Tell a proverb",
          "Go to sleep",
          "Cook",
          "Leave"
        ],
        "correctAnswerFr": "Dire un proverbe",
        "optionsFr": [
          "Dire un proverbe",
          "Aller dormir",
          "Cuisiner",
          "Partir"
        ],
        "talk": {
          "who": "elder",
          "line": "Mverani mwambi uwu, mwana wanga."
        }
      },
      {
        "id": "ny-k2c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Mwambi\" mean?",
        "questionFr": "Que veut dire « Mwambi » ?",
        "correctAnswer": "A proverb, saying",
        "options": [
          "Proverbs",
          "Listen (polite)",
          "Wisdom",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Des proverbes",
          "Écoutez",
          "Sagesse",
          "Un proverbe"
        ],
        "explain": "\"Mwambi\" = a proverb; \"miyambi\" = proverbs.",
        "explainFr": "« Mwambi » = un proverbe ; « miyambi » = des proverbes."
      },
      {
        "id": "ny-k2c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Miyambi\" mean?",
        "questionFr": "Que veut dire « Miyambi » ?",
        "correctAnswer": "Proverbs",
        "options": [
          "The ancestors, the forefathers",
          "The elders",
          "Proverbs",
          "Wisdom"
        ],
        "correctAnswerFr": "Des proverbes",
        "optionsFr": [
          "Les ancêtres",
          "Les anciens",
          "Des proverbes",
          "Sagesse"
        ],
        "explain": "\"Miyambi\" = Proverbs.",
        "explainFr": "« Miyambi » = Des proverbes."
      },
      {
        "id": "ny-k2c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Nzeru\" mean?",
        "questionFr": "Que veut dire « Nzeru » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Wisdom",
          "Proverbs",
          "A proverb, saying",
          "The elders"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Sagesse",
          "Des proverbes",
          "Un proverbe",
          "Les anciens"
        ],
        "explain": "\"Nzeru\" = Wisdom.",
        "explainFr": "« Nzeru » = Sagesse."
      },
      {
        "id": "ny-k2c1-q5",
        "type": "multiple-choice",
        "question": "Agogo: \"Miyambi imachokera kwa makolo.\" What does he mean?",
        "questionFr": "Agogo : « Miyambi imachokera kwa makolo. » Que veut-il dire ?",
        "correctAnswer": "Proverbs come from the ancestors",
        "options": [
          "Proverbs come from the ancestors",
          "Proverbs are for children only",
          "Proverbs are songs",
          "Proverbs are new"
        ],
        "correctAnswerFr": "Les proverbes viennent des ancêtres",
        "optionsFr": [
          "Les proverbes viennent des ancêtres",
          "Les proverbes sont pour les enfants",
          "Les proverbes sont des chansons",
          "Les proverbes sont nouveaux"
        ]
      },
      {
        "id": "ny-k2c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Makolo\" mean?",
        "questionFr": "Que veut dire « Makolo » ?",
        "correctAnswer": "The ancestors, the forefathers",
        "options": [
          "Proverbs",
          "The ancestors, the forefathers",
          "The elders",
          "Listen (polite)"
        ],
        "correctAnswerFr": "Les ancêtres",
        "optionsFr": [
          "Des proverbes",
          "Les ancêtres",
          "Les anciens",
          "Écoutez"
        ],
        "explain": "\"Makolo\" = The ancestors, the forefathers.",
        "explainFr": "« Makolo » = Les ancêtres."
      },
      {
        "id": "ny-k2c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Mverani\" mean?",
        "questionFr": "Que veut dire « Mverani » ?",
        "correctAnswer": "Listen (polite)",
        "options": [
          "A proverb, saying",
          "Proverbs",
          "Wisdom",
          "Listen (polite)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Un proverbe",
          "Des proverbes",
          "Sagesse",
          "Écoutez"
        ],
        "explain": "\"Mverani\" = Listen (polite).",
        "explainFr": "« Mverani » = Écoutez."
      },
      {
        "id": "ny-k2c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Akuluakulu\" mean?",
        "questionFr": "Que veut dire « Akuluakulu » ?",
        "correctAnswer": "The elders",
        "options": [
          "The ancestors, the forefathers",
          "A proverb, saying",
          "Listen (polite)",
          "The elders"
        ],
        "correctAnswerFr": "Les anciens",
        "optionsFr": [
          "Les ancêtres",
          "Un proverbe",
          "Écoutez",
          "Les anciens"
        ],
        "explain": "\"Akuluakulu\" = The elders.",
        "explainFr": "« Akuluakulu » = Les anciens."
      },
      {
        "id": "ny-k2c1-q9",
        "type": "multiple-choice",
        "question": "Who usually speaks in proverbs at the bwalo?",
        "questionFr": "Qui parle souvent en proverbes au bwalo ?",
        "correctAnswer": "The elders",
        "options": [
          "The elders",
          "The babies",
          "Nobody",
          "Only strangers"
        ],
        "correctAnswerFr": "Les anciens",
        "optionsFr": [
          "Les anciens",
          "Les bébés",
          "Personne",
          "Seulement les étrangers"
        ],
        "explain": "At the bwalo the akuluakulu (elders) use miyambi to give advice without pointing at anyone: listen for the meaning.",
        "explainFr": "Au bwalo, les akuluakulu (anciens) utilisent les miyambi pour conseiller sans viser personne : écoute le sens."
      },
      {
        "id": "ny-k2c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Proverbs\" in Chichewa?",
        "questionFr": "Comment dit-on « Des proverbes » en chichewa ?",
        "correctAnswer": "Miyambi",
        "options": [
          "Akuluakulu",
          "Nzeru",
          "Mverani",
          "Miyambi"
        ],
        "explain": "\"Miyambi\" = Proverbs.",
        "explainFr": "« Miyambi » = Des proverbes."
      },
      {
        "id": "ny-k2c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"The ancestors, the forefathers\" in Chichewa?",
        "questionFr": "Comment dit-on « Les ancêtres » en chichewa ?",
        "correctAnswer": "Makolo",
        "options": [
          "Nzeru",
          "Makolo",
          "Akuluakulu",
          "Mverani"
        ],
        "explain": "\"Makolo\" = The ancestors, the forefathers.",
        "explainFr": "« Makolo » = Les ancêtres."
      },
      {
        "id": "ny-k2c1-q12",
        "type": "type-answer",
        "question": "Type \"A proverb, saying\" in Chichewa",
        "questionFr": "Écris « Un proverbe » en chichewa",
        "correctAnswer": "Mwambi",
        "explain": "\"Mwambi\" = a proverb; \"miyambi\" = proverbs.",
        "explainFr": "« Mwambi » = un proverbe ; « miyambi » = des proverbes."
      },
      {
        "id": "ny-k2c1-q13",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Khalani pansi, mverani mwambi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Khalani pansi, mverani mwambi. »",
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
        "explain": "\"Khalani pansi, mverani\" = sit and listen.",
        "explainFr": "« Khalani pansi, mverani » = asseyez-vous et écoutez.",
        "act": {
          "scene": "obi",
          "line": "Khalani pansi, mverani mwambi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Écoutez » en chichewa ?",
        "correctAnswer": "Mverani",
        "options": [
          "Mverani",
          "Makolo",
          "Nzeru",
          "Akuluakulu"
        ],
        "explain": "\"Mverani\" = Listen (polite).",
        "explainFr": "« Mverani » = Écoutez."
      },
      {
        "id": "ny-k2c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Chichewa?",
        "questionFr": "Comment dit-on « Sagesse » en chichewa ?",
        "correctAnswer": "Nzeru",
        "options": [
          "Nzeru",
          "Mwambi",
          "Makolo",
          "Akuluakulu"
        ],
        "explain": "\"Nzeru\" = Wisdom.",
        "explainFr": "« Nzeru » = Sagesse."
      },
      {
        "id": "ny-k2c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"The elders\" in Chichewa?",
        "questionFr": "Comment dit-on « Les anciens » en chichewa ?",
        "correctAnswer": "Akuluakulu",
        "options": [
          "Akuluakulu",
          "Mwambi",
          "Mverani",
          "Miyambi"
        ],
        "explain": "\"Akuluakulu\" = The elders.",
        "explainFr": "« Akuluakulu » = Les anciens."
      },
      {
        "id": "ny-k2c1-q17",
        "type": "multiple-choice",
        "question": "Which word means \"wisdom\"?",
        "questionFr": "Quel mot veut dire « sagesse » ?",
        "correctAnswer": "Nzeru",
        "options": [
          "Nzeru",
          "Madzi",
          "Ng'oma",
          "Bwalo"
        ]
      },
      {
        "id": "ny-k2c1-q18",
        "type": "type-answer",
        "question": "Type \"Proverbs\" in Chichewa",
        "questionFr": "Écris « Des proverbes » en chichewa",
        "correctAnswer": "Miyambi",
        "explain": "\"Miyambi\" = Proverbs.",
        "explainFr": "« Miyambi » = Des proverbes."
      },
      {
        "id": "ny-k2c1-q19",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Chichewa",
        "questionFr": "Écris « Sagesse » en chichewa",
        "correctAnswer": "Nzeru",
        "explain": "\"Nzeru\" = Wisdom.",
        "explainFr": "« Nzeru » = Sagesse."
      },
      {
        "id": "ny-k2c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"A proverb, saying\" in Chichewa?",
        "questionFr": "Comment dit-on « Un proverbe » en chichewa ?",
        "correctAnswer": "Mwambi",
        "options": [
          "Nzeru",
          "Akuluakulu",
          "Mwambi",
          "Makolo"
        ],
        "explain": "\"Mwambi\" = a proverb; \"miyambi\" = proverbs.",
        "explainFr": "« Mwambi » = un proverbe ; « miyambi » = des proverbes."
      }
    ]
  },
  {
    "id": "ny-k2c-2",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Mutu umodzi: together we are strong",
    "titleFr": "Mutu umodzi : ensemble nous sommes forts",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2c2-q1",
        "type": "multiple-choice",
        "question": "Agogo: \"Mutu umodzi susenza denga.\" What does it say?",
        "questionFr": "Agogo : « Mutu umodzi susenza denga. » Que dit-il ?",
        "correctAnswer": "One head cannot carry a roof",
        "options": [
          "One head cannot carry a roof",
          "Wash your head",
          "Roofs are heavy",
          "Wear a hat"
        ],
        "correctAnswerFr": "Une seule tête ne peut pas porter un toit",
        "optionsFr": [
          "Une seule tête ne peut pas porter un toit",
          "Lave-toi la tête",
          "Les toits sont lourds",
          "Mets un chapeau"
        ],
        "talk": {
          "who": "elder",
          "line": "Mutu umodzi susenza denga."
        }
      },
      {
        "id": "ny-k2c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Mutu\" mean?",
        "questionFr": "Que veut dire « Mutu » ?",
        "correctAnswer": "Head",
        "options": [
          "Head",
          "Strength",
          "Together",
          "One (head, person)"
        ],
        "correctAnswerFr": "Tête",
        "optionsFr": [
          "Tête",
          "Force",
          "Ensemble",
          "Un seul"
        ],
        "explain": "\"Mutu\" = Head.",
        "explainFr": "« Mutu » = Tête."
      },
      {
        "id": "ny-k2c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Umodzi\" mean?",
        "questionFr": "Que veut dire « Umodzi » ?",
        "correctAnswer": "One (head, person)",
        "options": [
          "Strength",
          "Head",
          "One head cannot carry a roof",
          "One (head, person)"
        ],
        "correctAnswerFr": "Un seul",
        "optionsFr": [
          "Force",
          "Tête",
          "Une seule tête ne peut pas porter un toit",
          "Un seul"
        ],
        "explain": "\"Umodzi\" = One (head, person).",
        "explainFr": "« Umodzi » = Un seul."
      },
      {
        "id": "ny-k2c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Denga\" mean?",
        "questionFr": "Que veut dire « Denga » ?",
        "correctAnswer": "Roof",
        "options": [
          "Head",
          "Strength",
          "Roof",
          "One head cannot carry a roof"
        ],
        "correctAnswerFr": "Toit",
        "optionsFr": [
          "Tête",
          "Force",
          "Toit",
          "Une seule tête ne peut pas porter un toit"
        ],
        "explain": "\"Denga\" = Roof.",
        "explainFr": "« Denga » = Toit."
      },
      {
        "id": "ny-k2c2-q5",
        "type": "multiple-choice",
        "question": "What does the proverb teach?",
        "questionFr": "Que nous apprend ce proverbe ?",
        "correctAnswer": "Together we are strong",
        "options": [
          "Together we are strong",
          "Stay alone",
          "Heads are strong",
          "Never help others"
        ],
        "correctAnswerFr": "Ensemble nous sommes forts",
        "optionsFr": [
          "Ensemble nous sommes forts",
          "Reste seul",
          "Les têtes sont fortes",
          "N'aide jamais les autres"
        ],
        "explain": "A grass roof is lifted onto a house by many people: one person alone cannot do everything. \"Pamodzi\" = together.",
        "explainFr": "Un toit de paille se pose sur la maison à plusieurs : seul, on ne peut pas tout faire. « Pamodzi » = ensemble."
      },
      {
        "id": "ny-k2c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Mutu umodzi susenza denga\" mean?",
        "questionFr": "Que veut dire « Mutu umodzi susenza denga » ?",
        "correctAnswer": "One head cannot carry a roof",
        "options": [
          "Head",
          "Roof",
          "One head cannot carry a roof",
          "Strength"
        ],
        "correctAnswerFr": "Une seule tête ne peut pas porter un toit",
        "optionsFr": [
          "Tête",
          "Toit",
          "Une seule tête ne peut pas porter un toit",
          "Force"
        ],
        "explain": "\"Mutu umodzi susenza denga\" = One head cannot carry a roof.",
        "explainFr": "« Mutu umodzi susenza denga » = Une seule tête ne peut pas porter un toit."
      },
      {
        "id": "ny-k2c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Pamodzi\" mean?",
        "questionFr": "Que veut dire « Pamodzi » ?",
        "correctAnswer": "Together",
        "options": [
          "One (head, person)",
          "Head",
          "Roof",
          "Together"
        ],
        "correctAnswerFr": "Ensemble",
        "optionsFr": [
          "Un seul",
          "Tête",
          "Toit",
          "Ensemble"
        ],
        "explain": "\"Pamodzi\" = Together.",
        "explainFr": "« Pamodzi » = Ensemble."
      },
      {
        "id": "ny-k2c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Mphamvu\" mean?",
        "questionFr": "Que veut dire « Mphamvu » ?",
        "correctAnswer": "Strength",
        "options": [
          "Strength",
          "One head cannot carry a roof",
          "Head",
          "Together"
        ],
        "correctAnswerFr": "Force",
        "optionsFr": [
          "Force",
          "Une seule tête ne peut pas porter un toit",
          "Tête",
          "Ensemble"
        ],
        "explain": "\"Mphamvu\" = Strength.",
        "explainFr": "« Mphamvu » = Force."
      },
      {
        "id": "ny-k2c2-q9",
        "type": "multiple-choice",
        "question": "The whole village helps to fix Agogo's roof. Which proverb fits?",
        "questionFr": "Tout le village aide à réparer le toit d'Agogo. Quel proverbe convient ?",
        "correctAnswer": "Mutu umodzi susenza denga",
        "options": [
          "Mutu umodzi susenza denga",
          "Mvula ikubwera",
          "Ndili ndi njala",
          "Palibe vuto"
        ]
      },
      {
        "id": "ny-k2c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Chichewa?",
        "questionFr": "Comment dit-on « Ensemble » en chichewa ?",
        "correctAnswer": "Pamodzi",
        "options": [
          "Pamodzi",
          "Mutu umodzi susenza denga",
          "Mphamvu",
          "Mutu"
        ],
        "explain": "\"Pamodzi\" = Together.",
        "explainFr": "« Pamodzi » = Ensemble."
      },
      {
        "id": "ny-k2c2-q11",
        "type": "type-answer",
        "question": "Type \"One (head, person)\" in Chichewa",
        "questionFr": "Écris « Un seul » en chichewa",
        "correctAnswer": "Umodzi",
        "explain": "\"Umodzi\" = One (head, person).",
        "explainFr": "« Umodzi » = Un seul."
      },
      {
        "id": "ny-k2c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"One head cannot carry a roof\" in Chichewa?",
        "questionFr": "Comment dit-on « Une seule tête ne peut pas porter un toit » en chichewa ?",
        "correctAnswer": "Mutu umodzi susenza denga",
        "options": [
          "Mutu umodzi susenza denga",
          "Pamodzi",
          "Denga",
          "Mphamvu"
        ],
        "explain": "\"Mutu umodzi susenza denga\" = One head cannot carry a roof.",
        "explainFr": "« Mutu umodzi susenza denga » = Une seule tête ne peut pas porter un toit."
      },
      {
        "id": "ny-k2c2-q13",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Bwerani, tigwire ntchito pamodzi.\"",
        "questionFr": "Fais ce que dit Chikondi : « Bwerani, tigwire ntchito pamodzi. »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Ramasse le panier"
        ],
        "explain": "\"Tigwire ntchito pamodzi\" = let us work together.",
        "explainFr": "« Tigwire ntchito pamodzi » = travaillons ensemble.",
        "act": {
          "scene": "obi",
          "line": "Bwerani, tigwire ntchito pamodzi.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2c2-q14",
        "type": "type-answer",
        "question": "Type \"Head\" in Chichewa",
        "questionFr": "Écris « Tête » en chichewa",
        "correctAnswer": "Mutu",
        "explain": "\"Mutu\" = Head.",
        "explainFr": "« Mutu » = Tête."
      },
      {
        "id": "ny-k2c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Roof\" in Chichewa?",
        "questionFr": "Comment dit-on « Toit » en chichewa ?",
        "correctAnswer": "Denga",
        "options": [
          "Denga",
          "Mutu",
          "Mphamvu",
          "Mutu umodzi susenza denga"
        ],
        "explain": "\"Denga\" = Roof.",
        "explainFr": "« Denga » = Toit."
      },
      {
        "id": "ny-k2c2-q16",
        "type": "type-answer",
        "question": "Type \"Roof\" in Chichewa",
        "questionFr": "Écris « Toit » en chichewa",
        "correctAnswer": "Denga",
        "explain": "\"Denga\" = Roof.",
        "explainFr": "« Denga » = Toit."
      },
      {
        "id": "ny-k2c2-q17",
        "type": "multiple-choice",
        "question": "Which word means \"together\"?",
        "questionFr": "Quel mot veut dire « ensemble » ?",
        "correctAnswer": "Pamodzi",
        "options": [
          "Pamodzi",
          "Mutu",
          "Denga",
          "Kutali"
        ]
      },
      {
        "id": "ny-k2c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"One (head, person)\" in Chichewa?",
        "questionFr": "Comment dit-on « Un seul » en chichewa ?",
        "correctAnswer": "Umodzi",
        "options": [
          "Mutu",
          "Pamodzi",
          "Mphamvu",
          "Umodzi"
        ],
        "explain": "\"Umodzi\" = One (head, person).",
        "explainFr": "« Umodzi » = Un seul."
      },
      {
        "id": "ny-k2c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Strength\" in Chichewa?",
        "questionFr": "Comment dit-on « Force » en chichewa ?",
        "correctAnswer": "Mphamvu",
        "options": [
          "Mphamvu",
          "Mutu",
          "Pamodzi",
          "Umodzi"
        ],
        "explain": "\"Mphamvu\" = Strength.",
        "explainFr": "« Mphamvu » = Force."
      },
      {
        "id": "ny-k2c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Head\" in Chichewa?",
        "questionFr": "Comment dit-on « Tête » en chichewa ?",
        "correctAnswer": "Mutu",
        "options": [
          "Umodzi",
          "Mutu",
          "Denga",
          "Mutu umodzi susenza denga"
        ],
        "explain": "\"Mutu\" = Head.",
        "explainFr": "« Mutu » = Tête."
      }
    ]
  },
  {
    "id": "ny-k2c-3",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Wofunsa sasochera: ask the way",
    "titleFr": "Wofunsa sasochera : demande le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2c3-q1",
        "type": "multiple-choice",
        "question": "Agogo: \"Wofunsa sasochera.\" What does it say?",
        "questionFr": "Agogo : « Wofunsa sasochera. » Que dit-il ?",
        "correctAnswer": "Whoever asks does not get lost",
        "options": [
          "Whoever asks does not get lost",
          "Roads are long",
          "Never ask anything",
          "Stay at home"
        ],
        "correctAnswerFr": "Qui demande ne se perd pas",
        "optionsFr": [
          "Qui demande ne se perd pas",
          "Les routes sont longues",
          "Ne demande jamais rien",
          "Reste à la maison"
        ],
        "talk": {
          "who": "elder",
          "line": "Wofunsa sasochera."
        }
      },
      {
        "id": "ny-k2c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Njira\" mean?",
        "questionFr": "Que veut dire « Njira » ?",
        "correctAnswer": "Road, way",
        "options": [
          "One who asks",
          "Road, way",
          "Person",
          "To ask"
        ],
        "correctAnswerFr": "Route, chemin",
        "optionsFr": [
          "Celui qui demande",
          "Route, chemin",
          "Personne",
          "Demander"
        ],
        "explain": "\"Njira\" = Road, way.",
        "explainFr": "« Njira » = Route, chemin."
      },
      {
        "id": "ny-k2c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Kufunsa\" mean?",
        "questionFr": "Que veut dire « Kufunsa » ?",
        "correctAnswer": "To ask",
        "options": [
          "One who asks",
          "To ask",
          "Road, way",
          "Whoever asks does not get lost"
        ],
        "correctAnswerFr": "Demander",
        "optionsFr": [
          "Celui qui demande",
          "Demander",
          "Route, chemin",
          "Qui demande ne se perd pas"
        ],
        "explain": "\"Kufunsa\" = To ask.",
        "explainFr": "« Kufunsa » = Demander."
      },
      {
        "id": "ny-k2c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Wofunsa\" mean?",
        "questionFr": "Que veut dire « Wofunsa » ?",
        "correctAnswer": "One who asks",
        "options": [
          "Road, way",
          "Does not get lost",
          "To ask",
          "One who asks"
        ],
        "correctAnswerFr": "Celui qui demande",
        "optionsFr": [
          "Route, chemin",
          "Ne se perd pas",
          "Demander",
          "Celui qui demande"
        ],
        "explain": "\"Wofunsa\" = One who asks.",
        "explainFr": "« Wofunsa » = Celui qui demande."
      },
      {
        "id": "ny-k2c3-q5",
        "type": "multiple-choice",
        "question": "What does the proverb teach?",
        "questionFr": "Que nous apprend ce proverbe ?",
        "correctAnswer": "Asking questions is wise",
        "options": [
          "Asking questions is wise",
          "Questions are rude",
          "Walk fast",
          "Only elders can ask"
        ],
        "correctAnswerFr": "Poser des questions est sage",
        "optionsFr": [
          "Poser des questions est sage",
          "Les questions sont impolies",
          "Marche vite",
          "Seuls les anciens peuvent demander"
        ]
      },
      {
        "id": "ny-k2c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Sasochera\" mean?",
        "questionFr": "Que veut dire « Sasochera » ?",
        "correctAnswer": "Does not get lost",
        "options": [
          "Whoever asks does not get lost",
          "Person",
          "To ask",
          "Does not get lost"
        ],
        "correctAnswerFr": "Ne se perd pas",
        "optionsFr": [
          "Qui demande ne se perd pas",
          "Personne",
          "Demander",
          "Ne se perd pas"
        ],
        "explain": "\"Sasochera\" = Does not get lost.",
        "explainFr": "« Sasochera » = Ne se perd pas."
      },
      {
        "id": "ny-k2c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Munthu\" mean?",
        "questionFr": "Que veut dire « Munthu » ?",
        "correctAnswer": "Person",
        "options": [
          "One who asks",
          "Whoever asks does not get lost",
          "To ask",
          "Person"
        ],
        "correctAnswerFr": "Personne",
        "optionsFr": [
          "Celui qui demande",
          "Qui demande ne se perd pas",
          "Demander",
          "Personne"
        ],
        "explain": "\"Munthu\" = Person.",
        "explainFr": "« Munthu » = Personne."
      },
      {
        "id": "ny-k2c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Wofunsa sasochera\" mean?",
        "questionFr": "Que veut dire « Wofunsa sasochera » ?",
        "correctAnswer": "Whoever asks does not get lost",
        "options": [
          "Whoever asks does not get lost",
          "Road, way",
          "Does not get lost",
          "Person"
        ],
        "correctAnswerFr": "Qui demande ne se perd pas",
        "optionsFr": [
          "Qui demande ne se perd pas",
          "Route, chemin",
          "Ne se perd pas",
          "Personne"
        ],
        "explain": "\"Wofunsa sasochera\" = Whoever asks does not get lost.",
        "explainFr": "« Wofunsa sasochera » = Qui demande ne se perd pas."
      },
      {
        "id": "ny-k2c3-q9",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Mwafunsa njira\" = you asked the way: good! Go straight.",
        "explainFr": "« Mwafunsa njira » = vous avez demandé le chemin : bien ! Allez tout droit.",
        "place": {
          "kind": "road",
          "line": "Mwafunsa njira? Zabwino! Pitani molunjika."
        }
      },
      {
        "id": "ny-k2c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Whoever asks does not get lost\" in Chichewa?",
        "questionFr": "Comment dit-on « Qui demande ne se perd pas » en chichewa ?",
        "correctAnswer": "Wofunsa sasochera",
        "options": [
          "Sasochera",
          "Wofunsa",
          "Njira",
          "Wofunsa sasochera"
        ],
        "explain": "\"Wofunsa sasochera\" = Whoever asks does not get lost.",
        "explainFr": "« Wofunsa sasochera » = Qui demande ne se perd pas."
      },
      {
        "id": "ny-k2c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Does not get lost\" in Chichewa?",
        "questionFr": "Comment dit-on « Ne se perd pas » en chichewa ?",
        "correctAnswer": "Sasochera",
        "options": [
          "Njira",
          "Munthu",
          "Wofunsa",
          "Sasochera"
        ],
        "explain": "\"Sasochera\" = Does not get lost.",
        "explainFr": "« Sasochera » = Ne se perd pas."
      },
      {
        "id": "ny-k2c3-q12",
        "type": "type-answer",
        "question": "Type \"Road, way\" in Chichewa",
        "questionFr": "Écris « Route, chemin » en chichewa",
        "correctAnswer": "Njira",
        "explain": "\"Njira\" = Road, way.",
        "explainFr": "« Njira » = Route, chemin."
      },
      {
        "id": "ny-k2c3-q13",
        "type": "multiple-choice",
        "question": "You don't understand the teacher. Which proverb tells you to ask?",
        "questionFr": "Tu ne comprends pas le maître. Quel proverbe te dit de demander ?",
        "correctAnswer": "Wofunsa sasochera",
        "options": [
          "Wofunsa sasochera",
          "Mutu umodzi susenza denga",
          "Mvula ikubwera",
          "Palibe vuto"
        ]
      },
      {
        "id": "ny-k2c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Chichewa?",
        "questionFr": "Comment dit-on « Route, chemin » en chichewa ?",
        "correctAnswer": "Njira",
        "options": [
          "Njira",
          "Sasochera",
          "Wofunsa",
          "Munthu"
        ],
        "explain": "\"Njira\" = Road, way.",
        "explainFr": "« Njira » = Route, chemin."
      },
      {
        "id": "ny-k2c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Person\" in Chichewa?",
        "questionFr": "Comment dit-on « Personne » en chichewa ?",
        "correctAnswer": "Munthu",
        "options": [
          "Wofunsa",
          "Kufunsa",
          "Munthu",
          "Wofunsa sasochera"
        ],
        "explain": "\"Munthu\" = Person.",
        "explainFr": "« Munthu » = Personne."
      },
      {
        "id": "ny-k2c3-q16",
        "type": "type-answer",
        "question": "Type \"One who asks\" in Chichewa",
        "questionFr": "Écris « Celui qui demande » en chichewa",
        "correctAnswer": "Wofunsa",
        "explain": "\"Wofunsa\" = One who asks.",
        "explainFr": "« Wofunsa » = Celui qui demande."
      },
      {
        "id": "ny-k2c3-q17",
        "type": "multiple-choice",
        "question": "Which word means \"road, way\"?",
        "questionFr": "Quel mot veut dire « route, chemin » ?",
        "correctAnswer": "Njira",
        "options": [
          "Njira",
          "Mutu",
          "Denga",
          "Bwalo"
        ]
      },
      {
        "id": "ny-k2c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"To ask\" in Chichewa?",
        "questionFr": "Comment dit-on « Demander » en chichewa ?",
        "correctAnswer": "Kufunsa",
        "options": [
          "Kufunsa",
          "Wofunsa sasochera",
          "Wofunsa",
          "Sasochera"
        ],
        "explain": "\"Kufunsa\" = To ask.",
        "explainFr": "« Kufunsa » = Demander."
      },
      {
        "id": "ny-k2c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"One who asks\" in Chichewa?",
        "questionFr": "Comment dit-on « Celui qui demande » en chichewa ?",
        "correctAnswer": "Wofunsa",
        "options": [
          "Munthu",
          "Kufunsa",
          "Wofunsa sasochera",
          "Wofunsa"
        ],
        "explain": "\"Wofunsa\" = One who asks.",
        "explainFr": "« Wofunsa » = Celui qui demande."
      },
      {
        "id": "ny-k2c3-q20",
        "type": "type-answer",
        "question": "Type \"To ask\" in Chichewa",
        "questionFr": "Écris « Demander » en chichewa",
        "correctAnswer": "Kufunsa",
        "explain": "\"Kufunsa\" = To ask.",
        "explainFr": "« Kufunsa » = Demander."
      }
    ]
  },
  {
    "id": "ny-k2c-4",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Pang'ono pang'ono: patience, and travel",
    "titleFr": "Pang'ono pang'ono : la patience, et le voyage",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2c4-q1",
        "type": "multiple-choice",
        "question": "Agogo: \"Pang'ono pang'ono ndi mtolo.\" What does it mean?",
        "questionFr": "Agogo : « Pang'ono pang'ono ndi mtolo. » Que veut-il dire ?",
        "correctAnswer": "Small steps add up to a lot",
        "options": [
          "Small steps add up to a lot",
          "Carry less wood",
          "Walk slowly home",
          "Never collect wood"
        ],
        "correctAnswerFr": "Les petits pas finissent par faire beaucoup",
        "optionsFr": [
          "Les petits pas finissent par faire beaucoup",
          "Porte moins de bois",
          "Rentre lentement",
          "Ne ramasse jamais de bois"
        ],
        "explain": "One stick at a time, you end up with a whole bundle of firewood: be patient (pirira).",
        "explainFr": "Un bâton à la fois, on finit par avoir un fagot entier : sois patient (pirira).",
        "talk": {
          "who": "elder",
          "line": "Pang'ono pang'ono ndi mtolo."
        }
      },
      {
        "id": "ny-k2c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Mtolo\" mean?",
        "questionFr": "Que veut dire « Mtolo » ?",
        "correctAnswer": "Bundle (of firewood)",
        "options": [
          "To travel, to walk",
          "Be patient",
          "To travel is to see",
          "Bundle (of firewood)"
        ],
        "correctAnswerFr": "Fagot (de bois)",
        "optionsFr": [
          "Voyager, marcher",
          "Sois patient",
          "Voyager, c'est voir",
          "Fagot (de bois)"
        ],
        "explain": "\"Mtolo\" = Bundle (of firewood).",
        "explainFr": "« Mtolo » = Fagot (de bois)."
      },
      {
        "id": "ny-k2c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Pang'ono pang'ono ndi mtolo\" mean?",
        "questionFr": "Que veut dire « Pang'ono pang'ono ndi mtolo » ?",
        "correctAnswer": "Little by little makes a bundle",
        "options": [
          "To travel, to walk",
          "Be patient",
          "To travel is to see",
          "Little by little makes a bundle"
        ],
        "correctAnswerFr": "Petit à petit on fait un fagot",
        "optionsFr": [
          "Voyager, marcher",
          "Sois patient",
          "Voyager, c'est voir",
          "Petit à petit on fait un fagot"
        ],
        "explain": "\"Pang'ono pang'ono ndi mtolo\" = Little by little makes a bundle.",
        "explainFr": "« Pang'ono pang'ono ndi mtolo » = Petit à petit on fait un fagot."
      },
      {
        "id": "ny-k2c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Kuyenda\" mean?",
        "questionFr": "Que veut dire « Kuyenda » ?",
        "correctAnswer": "To travel, to walk",
        "options": [
          "Be patient",
          "To see",
          "Little by little makes a bundle",
          "To travel, to walk"
        ],
        "correctAnswerFr": "Voyager, marcher",
        "optionsFr": [
          "Sois patient",
          "Voir",
          "Petit à petit on fait un fagot",
          "Voyager, marcher"
        ],
        "explain": "\"Kuyenda\" = To travel, to walk.",
        "explainFr": "« Kuyenda » = Voyager, marcher."
      },
      {
        "id": "ny-k2c4-q5",
        "type": "multiple-choice",
        "question": "Agogo: \"Kuyenda ndi kuona.\" What does it say?",
        "questionFr": "Agogo : « Kuyenda ndi kuona. » Que dit-il ?",
        "correctAnswer": "Travelling teaches you",
        "options": [
          "Travelling teaches you",
          "Never leave home",
          "Your eyes are tired",
          "Walk at night"
        ],
        "correctAnswerFr": "Le voyage instruit",
        "optionsFr": [
          "Le voyage instruit",
          "Ne quitte jamais la maison",
          "Tes yeux sont fatigués",
          "Marche la nuit"
        ],
        "explain": "Whoever travels sees new things and learns.",
        "explainFr": "Celui qui voyage voit des choses nouvelles et apprend."
      },
      {
        "id": "ny-k2c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Kuona\" mean?",
        "questionFr": "Que veut dire « Kuona » ?",
        "correctAnswer": "To see",
        "options": [
          "To see",
          "Bundle (of firewood)",
          "To travel is to see",
          "Little by little makes a bundle"
        ],
        "correctAnswerFr": "Voir",
        "optionsFr": [
          "Voir",
          "Fagot (de bois)",
          "Voyager, c'est voir",
          "Petit à petit on fait un fagot"
        ],
        "explain": "\"Kuona\" = To see.",
        "explainFr": "« Kuona » = Voir."
      },
      {
        "id": "ny-k2c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Kuyenda ndi kuona\" mean?",
        "questionFr": "Que veut dire « Kuyenda ndi kuona » ?",
        "correctAnswer": "To travel is to see",
        "options": [
          "Little by little makes a bundle",
          "Bundle (of firewood)",
          "To travel is to see",
          "To travel, to walk"
        ],
        "correctAnswerFr": "Voyager, c'est voir",
        "optionsFr": [
          "Petit à petit on fait un fagot",
          "Fagot (de bois)",
          "Voyager, c'est voir",
          "Voyager, marcher"
        ],
        "explain": "\"Kuyenda ndi kuona\" = To travel is to see.",
        "explainFr": "« Kuyenda ndi kuona » = Voyager, c'est voir."
      },
      {
        "id": "ny-k2c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Pirira\" mean?",
        "questionFr": "Que veut dire « Pirira » ?",
        "correctAnswer": "Be patient",
        "options": [
          "Be patient",
          "To travel, to walk",
          "To see",
          "To travel is to see"
        ],
        "correctAnswerFr": "Sois patient",
        "optionsFr": [
          "Sois patient",
          "Voyager, marcher",
          "Voir",
          "Voyager, c'est voir"
        ],
        "explain": "\"Pirira\" = Be patient.",
        "explainFr": "« Pirira » = Sois patient."
      },
      {
        "id": "ny-k2c4-q9",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Mvula ikubwera! Nyamula dengu.\"",
        "questionFr": "Fais ce que dit Chikondi : « Mvula ikubwera! Nyamula dengu. »",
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
        "explain": "The rain is coming: help Chikondi with her basket.",
        "explainFr": "La pluie arrive : aide Chikondi avec son panier.",
        "act": {
          "scene": "obi",
          "line": "Mvula ikubwera! Nyamula dengu.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"To travel is to see\" in Chichewa?",
        "questionFr": "Comment dit-on « Voyager, c'est voir » en chichewa ?",
        "correctAnswer": "Kuyenda ndi kuona",
        "options": [
          "Kuona",
          "Kuyenda",
          "Mtolo",
          "Kuyenda ndi kuona"
        ],
        "explain": "\"Kuyenda ndi kuona\" = To travel is to see.",
        "explainFr": "« Kuyenda ndi kuona » = Voyager, c'est voir."
      },
      {
        "id": "ny-k2c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"To see\" in Chichewa?",
        "questionFr": "Comment dit-on « Voir » en chichewa ?",
        "correctAnswer": "Kuona",
        "options": [
          "Mtolo",
          "Kuona",
          "Kuyenda",
          "Pirira"
        ],
        "explain": "\"Kuona\" = To see.",
        "explainFr": "« Kuona » = Voir."
      },
      {
        "id": "ny-k2c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Bundle (of firewood)\" in Chichewa?",
        "questionFr": "Comment dit-on « Fagot (de bois) » en chichewa ?",
        "correctAnswer": "Mtolo",
        "options": [
          "Mtolo",
          "Pirira",
          "Kuona",
          "Kuyenda"
        ],
        "explain": "\"Mtolo\" = Bundle (of firewood).",
        "explainFr": "« Mtolo » = Fagot (de bois)."
      },
      {
        "id": "ny-k2c4-q13",
        "type": "multiple-choice",
        "question": "Kondwani saves one coin a day and at last buys a football. Which proverb fits?",
        "questionFr": "Kondwani met une pièce de côté chaque jour et achète enfin un ballon. Quel proverbe convient ?",
        "correctAnswer": "Pang'ono pang'ono ndi mtolo",
        "options": [
          "Pang'ono pang'ono ndi mtolo",
          "Wofunsa sasochera",
          "Mutu umodzi susenza denga",
          "Mvula ikubwera"
        ]
      },
      {
        "id": "ny-k2c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Be patient\" in Chichewa?",
        "questionFr": "Comment dit-on « Sois patient » en chichewa ?",
        "correctAnswer": "Pirira",
        "options": [
          "Kuyenda",
          "Pirira",
          "Mtolo",
          "Kuona"
        ],
        "explain": "\"Pirira\" = Be patient.",
        "explainFr": "« Pirira » = Sois patient."
      },
      {
        "id": "ny-k2c4-q15",
        "type": "type-answer",
        "question": "Type \"Bundle (of firewood)\" in Chichewa",
        "questionFr": "Écris « Fagot (de bois) » en chichewa",
        "correctAnswer": "Mtolo",
        "explain": "\"Mtolo\" = Bundle (of firewood).",
        "explainFr": "« Mtolo » = Fagot (de bois)."
      },
      {
        "id": "ny-k2c4-q16",
        "type": "type-answer",
        "question": "Type \"To see\" in Chichewa",
        "questionFr": "Écris « Voir » en chichewa",
        "correctAnswer": "Kuona",
        "explain": "\"Kuona\" = To see.",
        "explainFr": "« Kuona » = Voir."
      },
      {
        "id": "ny-k2c4-q17",
        "type": "multiple-choice",
        "question": "Which word means \"bundle\"?",
        "questionFr": "Quel mot veut dire « fagot » ?",
        "correctAnswer": "Mtolo",
        "options": [
          "Mtolo",
          "Mutu",
          "Njira",
          "Nzeru"
        ]
      },
      {
        "id": "ny-k2c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"To travel, to walk\" in Chichewa?",
        "questionFr": "Comment dit-on « Voyager, marcher » en chichewa ?",
        "correctAnswer": "Kuyenda",
        "options": [
          "Pang'ono pang'ono ndi mtolo",
          "Mtolo",
          "Kuyenda",
          "Kuyenda ndi kuona"
        ],
        "explain": "\"Kuyenda\" = To travel, to walk.",
        "explainFr": "« Kuyenda » = Voyager, marcher."
      },
      {
        "id": "ny-k2c4-q19",
        "type": "type-answer",
        "question": "Type \"To travel, to walk\" in Chichewa",
        "questionFr": "Écris « Voyager, marcher » en chichewa",
        "correctAnswer": "Kuyenda",
        "explain": "\"Kuyenda\" = To travel, to walk.",
        "explainFr": "« Kuyenda » = Voyager, marcher."
      },
      {
        "id": "ny-k2c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Little by little makes a bundle\" in Chichewa?",
        "questionFr": "Comment dit-on « Petit à petit on fait un fagot » en chichewa ?",
        "correctAnswer": "Pang'ono pang'ono ndi mtolo",
        "options": [
          "Pang'ono pang'ono ndi mtolo",
          "Mtolo",
          "Pirira",
          "Kuyenda"
        ],
        "explain": "\"Pang'ono pang'ono ndi mtolo\" = Little by little makes a bundle.",
        "explainFr": "« Pang'ono pang'ono ndi mtolo » = Petit à petit on fait un fagot."
      }
    ]
  },
  {
    "id": "ny-k2c-5",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the proverbs chest",
    "titleFr": "Révision : le coffre des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Does not get lost\" in Chichewa?",
        "questionFr": "Comment dit-on « Ne se perd pas » en chichewa ?",
        "correctAnswer": "Sasochera",
        "options": [
          "Njira",
          "Munthu",
          "Wofunsa",
          "Sasochera"
        ],
        "explain": "\"Sasochera\" = Does not get lost.",
        "explainFr": "« Sasochera » = Ne se perd pas."
      },
      {
        "id": "ny-k2c5-q2",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Khalani pansi, mverani mwambi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Khalani pansi, mverani mwambi. »",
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
        "explain": "\"Khalani pansi, mverani\" = sit and listen.",
        "explainFr": "« Khalani pansi, mverani » = asseyez-vous et écoutez.",
        "act": {
          "scene": "obi",
          "line": "Khalani pansi, mverani mwambi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2c5-q3",
        "type": "multiple-choice",
        "question": "What does \"Pamodzi\" mean?",
        "questionFr": "Que veut dire « Pamodzi » ?",
        "correctAnswer": "Together",
        "options": [
          "One (head, person)",
          "Head",
          "Roof",
          "Together"
        ],
        "correctAnswerFr": "Ensemble",
        "optionsFr": [
          "Un seul",
          "Tête",
          "Toit",
          "Ensemble"
        ],
        "explain": "\"Pamodzi\" = Together.",
        "explainFr": "« Pamodzi » = Ensemble."
      },
      {
        "id": "ny-k2c5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Person\" in Chichewa?",
        "questionFr": "Comment dit-on « Personne » en chichewa ?",
        "correctAnswer": "Munthu",
        "options": [
          "Wofunsa",
          "Kufunsa",
          "Munthu",
          "Wofunsa sasochera"
        ],
        "explain": "\"Munthu\" = Person.",
        "explainFr": "« Munthu » = Personne."
      },
      {
        "id": "ny-k2c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Strength\" in Chichewa?",
        "questionFr": "Comment dit-on « Force » en chichewa ?",
        "correctAnswer": "Mphamvu",
        "options": [
          "Mphamvu",
          "Mutu",
          "Pamodzi",
          "Umodzi"
        ],
        "explain": "\"Mphamvu\" = Strength.",
        "explainFr": "« Mphamvu » = Force."
      },
      {
        "id": "ny-k2c5-q6",
        "type": "multiple-choice",
        "question": "You don't understand the teacher. Which proverb tells you to ask?",
        "questionFr": "Tu ne comprends pas le maître. Quel proverbe te dit de demander ?",
        "correctAnswer": "Wofunsa sasochera",
        "options": [
          "Wofunsa sasochera",
          "Mutu umodzi susenza denga",
          "Mvula ikubwera",
          "Palibe vuto"
        ]
      },
      {
        "id": "ny-k2c5-q7",
        "type": "multiple-choice",
        "question": "What does \"Kuyenda ndi kuona\" mean?",
        "questionFr": "Que veut dire « Kuyenda ndi kuona » ?",
        "correctAnswer": "To travel is to see",
        "options": [
          "Little by little makes a bundle",
          "Bundle (of firewood)",
          "To travel is to see",
          "To travel, to walk"
        ],
        "correctAnswerFr": "Voyager, c'est voir",
        "optionsFr": [
          "Petit à petit on fait un fagot",
          "Fagot (de bois)",
          "Voyager, c'est voir",
          "Voyager, marcher"
        ],
        "explain": "\"Kuyenda ndi kuona\" = To travel is to see.",
        "explainFr": "« Kuyenda ndi kuona » = Voyager, c'est voir."
      },
      {
        "id": "ny-k2c5-q8",
        "type": "multiple-choice",
        "question": "Show Kondwani the way. Tap the road.",
        "questionFr": "Montre le chemin à Kondwani. Touche la route.",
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
        "explain": "\"Mwafunsa njira\" = you asked the way: good! Go straight.",
        "explainFr": "« Mwafunsa njira » = vous avez demandé le chemin : bien ! Allez tout droit.",
        "place": {
          "kind": "road",
          "line": "Mwafunsa njira? Zabwino! Pitani molunjika."
        }
      },
      {
        "id": "ny-k2c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Pang'ono pang'ono ndi mtolo\" mean?",
        "questionFr": "Que veut dire « Pang'ono pang'ono ndi mtolo » ?",
        "correctAnswer": "Little by little makes a bundle",
        "options": [
          "To travel, to walk",
          "Be patient",
          "To travel is to see",
          "Little by little makes a bundle"
        ],
        "correctAnswerFr": "Petit à petit on fait un fagot",
        "optionsFr": [
          "Voyager, marcher",
          "Sois patient",
          "Voyager, c'est voir",
          "Petit à petit on fait un fagot"
        ],
        "explain": "\"Pang'ono pang'ono ndi mtolo\" = Little by little makes a bundle.",
        "explainFr": "« Pang'ono pang'ono ndi mtolo » = Petit à petit on fait un fagot."
      },
      {
        "id": "ny-k2c5-q10",
        "type": "multiple-choice",
        "question": "What does \"Wofunsa\" mean?",
        "questionFr": "Que veut dire « Wofunsa » ?",
        "correctAnswer": "One who asks",
        "options": [
          "Road, way",
          "Does not get lost",
          "To ask",
          "One who asks"
        ],
        "correctAnswerFr": "Celui qui demande",
        "optionsFr": [
          "Route, chemin",
          "Ne se perd pas",
          "Demander",
          "Celui qui demande"
        ],
        "explain": "\"Wofunsa\" = One who asks.",
        "explainFr": "« Wofunsa » = Celui qui demande."
      },
      {
        "id": "ny-k2c5-q11",
        "type": "multiple-choice",
        "question": "Which word means \"bundle\"?",
        "questionFr": "Quel mot veut dire « fagot » ?",
        "correctAnswer": "Mtolo",
        "options": [
          "Mtolo",
          "Mutu",
          "Njira",
          "Nzeru"
        ]
      },
      {
        "id": "ny-k2c5-q12",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Bwerani, tigwire ntchito pamodzi.\"",
        "questionFr": "Fais ce que dit Chikondi : « Bwerani, tigwire ntchito pamodzi. »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Stand up",
          "Come here",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Viens ici",
          "Ramasse le panier"
        ],
        "explain": "\"Tigwire ntchito pamodzi\" = let us work together.",
        "explainFr": "« Tigwire ntchito pamodzi » = travaillons ensemble.",
        "act": {
          "scene": "obi",
          "line": "Bwerani, tigwire ntchito pamodzi.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k2c5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"The ancestors, the forefathers\" in Chichewa?",
        "questionFr": "Comment dit-on « Les ancêtres » en chichewa ?",
        "correctAnswer": "Makolo",
        "options": [
          "Nzeru",
          "Makolo",
          "Akuluakulu",
          "Mverani"
        ],
        "explain": "\"Makolo\" = The ancestors, the forefathers.",
        "explainFr": "« Makolo » = Les ancêtres."
      },
      {
        "id": "ny-k2c5-q14",
        "type": "type-answer",
        "question": "Type \"Roof\" in Chichewa",
        "questionFr": "Écris « Toit » en chichewa",
        "correctAnswer": "Denga",
        "explain": "\"Denga\" = Roof.",
        "explainFr": "« Denga » = Toit."
      },
      {
        "id": "ny-k2c5-q15",
        "type": "multiple-choice",
        "question": "Who usually speaks in proverbs at the bwalo?",
        "questionFr": "Qui parle souvent en proverbes au bwalo ?",
        "correctAnswer": "The elders",
        "options": [
          "The elders",
          "The babies",
          "Nobody",
          "Only strangers"
        ],
        "correctAnswerFr": "Les anciens",
        "optionsFr": [
          "Les anciens",
          "Les bébés",
          "Personne",
          "Seulement les étrangers"
        ],
        "explain": "At the bwalo the akuluakulu (elders) use miyambi to give advice without pointing at anyone: listen for the meaning.",
        "explainFr": "Au bwalo, les akuluakulu (anciens) utilisent les miyambi pour conseiller sans viser personne : écoute le sens."
      },
      {
        "id": "ny-k2c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"A proverb, saying\" in Chichewa?",
        "questionFr": "Comment dit-on « Un proverbe » en chichewa ?",
        "correctAnswer": "Mwambi",
        "options": [
          "Nzeru",
          "Akuluakulu",
          "Mwambi",
          "Makolo"
        ],
        "explain": "\"Mwambi\" = a proverb; \"miyambi\" = proverbs.",
        "explainFr": "« Mwambi » = un proverbe ; « miyambi » = des proverbes."
      },
      {
        "id": "ny-k2c5-q17",
        "type": "multiple-choice",
        "question": "What does \"Mphamvu\" mean?",
        "questionFr": "Que veut dire « Mphamvu » ?",
        "correctAnswer": "Strength",
        "options": [
          "Strength",
          "One head cannot carry a roof",
          "Head",
          "Together"
        ],
        "correctAnswerFr": "Force",
        "optionsFr": [
          "Force",
          "Une seule tête ne peut pas porter un toit",
          "Tête",
          "Ensemble"
        ],
        "explain": "\"Mphamvu\" = Strength.",
        "explainFr": "« Mphamvu » = Force."
      },
      {
        "id": "ny-k2c5-q18",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Chichewa",
        "questionFr": "Écris « Sagesse » en chichewa",
        "correctAnswer": "Nzeru",
        "explain": "\"Nzeru\" = Wisdom.",
        "explainFr": "« Nzeru » = Sagesse."
      },
      {
        "id": "ny-k2c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"To travel is to see\" in Chichewa?",
        "questionFr": "Comment dit-on « Voyager, c'est voir » en chichewa ?",
        "correctAnswer": "Kuyenda ndi kuona",
        "options": [
          "Kuona",
          "Kuyenda",
          "Mtolo",
          "Kuyenda ndi kuona"
        ],
        "explain": "\"Kuyenda ndi kuona\" = To travel is to see.",
        "explainFr": "« Kuyenda ndi kuona » = Voyager, c'est voir."
      },
      {
        "id": "ny-k2c5-q20",
        "type": "multiple-choice",
        "question": "Do what Chikondi says: \"Mvula ikubwera! Nyamula dengu.\"",
        "questionFr": "Fais ce que dit Chikondi : « Mvula ikubwera! Nyamula dengu. »",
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
        "explain": "The rain is coming: help Chikondi with her basket.",
        "explainFr": "La pluie arrive : aide Chikondi avec son panier.",
        "act": {
          "scene": "obi",
          "line": "Mvula ikubwera! Nyamula dengu.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "ny-k2c-6",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Miyambi usiku: proverbs at night",
    "titleFr": "Miyambi usiku : des proverbes la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2c6-q1",
        "type": "multiple-choice",
        "question": "Night at Agogo's. He says \"Mverani miyambi.\" What will he do?",
        "questionFr": "La nuit chez Agogo. Il dit « Mverani miyambi. » Que va-t-il faire ?",
        "correctAnswer": "Tell proverbs",
        "options": [
          "Tell proverbs",
          "Sleep",
          "Cook",
          "Leave"
        ],
        "correctAnswerFr": "Dire des proverbes",
        "optionsFr": [
          "Dire des proverbes",
          "Dormir",
          "Cuisiner",
          "Partir"
        ],
        "talk": {
          "who": "elder",
          "line": "Mverani miyambi, mwana wanga."
        }
      },
      {
        "id": "ny-k2c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Makolo\" mean?",
        "questionFr": "Que veut dire « Makolo » ?",
        "correctAnswer": "The ancestors, the forefathers",
        "options": [
          "Proverbs",
          "The ancestors, the forefathers",
          "The elders",
          "Listen (polite)"
        ],
        "correctAnswerFr": "Les ancêtres",
        "optionsFr": [
          "Des proverbes",
          "Les ancêtres",
          "Les anciens",
          "Écoutez"
        ],
        "explain": "\"Makolo\" = The ancestors, the forefathers.",
        "explainFr": "« Makolo » = Les ancêtres."
      },
      {
        "id": "ny-k2c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Kuona\" mean?",
        "questionFr": "Que veut dire « Kuona » ?",
        "correctAnswer": "To see",
        "options": [
          "To see",
          "Bundle (of firewood)",
          "To travel is to see",
          "Little by little makes a bundle"
        ],
        "correctAnswerFr": "Voir",
        "optionsFr": [
          "Voir",
          "Fagot (de bois)",
          "Voyager, c'est voir",
          "Petit à petit on fait un fagot"
        ],
        "explain": "\"Kuona\" = To see.",
        "explainFr": "« Kuona » = Voir."
      },
      {
        "id": "ny-k2c6-q4",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Khalani pansi, mverani.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Khalani pansi, mverani. »",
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
        "explain": "Sit and listen.",
        "explainFr": "Asseyez-vous et écoutez.",
        "act": {
          "scene": "obi",
          "line": "Khalani pansi, mverani.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2c6-q5",
        "type": "multiple-choice",
        "question": "Which word means \"bundle\"?",
        "questionFr": "Quel mot veut dire « fagot » ?",
        "correctAnswer": "Mtolo",
        "options": [
          "Mtolo",
          "Mutu",
          "Njira",
          "Nzeru"
        ]
      },
      {
        "id": "ny-k2c6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Chichewa?",
        "questionFr": "Comment dit-on « Sagesse » en chichewa ?",
        "correctAnswer": "Nzeru",
        "options": [
          "Nzeru",
          "Mwambi",
          "Makolo",
          "Akuluakulu"
        ],
        "explain": "\"Nzeru\" = Wisdom.",
        "explainFr": "« Nzeru » = Sagesse."
      },
      {
        "id": "ny-k2c6-q7",
        "type": "multiple-choice",
        "question": "Three friends build a stall together. Which proverb fits?",
        "questionFr": "Trois amis construisent un étal ensemble. Quel proverbe convient ?",
        "correctAnswer": "Mutu umodzi susenza denga",
        "options": [
          "Mutu umodzi susenza denga",
          "Wofunsa sasochera",
          "Kuyenda ndi kuona",
          "Mvula ikubwera"
        ]
      },
      {
        "id": "ny-k2c6-q8",
        "type": "multiple-choice",
        "question": "What does \"Sasochera\" mean?",
        "questionFr": "Que veut dire « Sasochera » ?",
        "correctAnswer": "Does not get lost",
        "options": [
          "Whoever asks does not get lost",
          "Person",
          "To ask",
          "Does not get lost"
        ],
        "correctAnswerFr": "Ne se perd pas",
        "optionsFr": [
          "Qui demande ne se perd pas",
          "Personne",
          "Demander",
          "Ne se perd pas"
        ],
        "explain": "\"Sasochera\" = Does not get lost.",
        "explainFr": "« Sasochera » = Ne se perd pas."
      },
      {
        "id": "ny-k2c6-q9",
        "type": "multiple-choice",
        "question": "What does \"Mutu\" mean?",
        "questionFr": "Que veut dire « Mutu » ?",
        "correctAnswer": "Head",
        "options": [
          "Head",
          "Strength",
          "Together",
          "One (head, person)"
        ],
        "correctAnswerFr": "Tête",
        "optionsFr": [
          "Tête",
          "Force",
          "Ensemble",
          "Un seul"
        ],
        "explain": "\"Mutu\" = Head.",
        "explainFr": "« Mutu » = Tête."
      },
      {
        "id": "ny-k2c6-q10",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Bweretsani madzi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Bweretsani madzi. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "Talking makes the elder thirsty.",
        "explainFr": "Parler donne soif à l'ancien.",
        "act": {
          "scene": "obi",
          "line": "Bweretsani madzi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2c6-q11",
        "type": "multiple-choice",
        "question": "What does \"Mtolo\" mean?",
        "questionFr": "Que veut dire « Mtolo » ?",
        "correctAnswer": "Bundle (of firewood)",
        "options": [
          "To travel, to walk",
          "Be patient",
          "To travel is to see",
          "Bundle (of firewood)"
        ],
        "correctAnswerFr": "Fagot (de bois)",
        "optionsFr": [
          "Voyager, marcher",
          "Sois patient",
          "Voyager, c'est voir",
          "Fagot (de bois)"
        ],
        "explain": "\"Mtolo\" = Bundle (of firewood).",
        "explainFr": "« Mtolo » = Fagot (de bois)."
      },
      {
        "id": "ny-k2c6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Does not get lost\" in Chichewa?",
        "questionFr": "Comment dit-on « Ne se perd pas » en chichewa ?",
        "correctAnswer": "Sasochera",
        "options": [
          "Njira",
          "Munthu",
          "Wofunsa",
          "Sasochera"
        ],
        "explain": "\"Sasochera\" = Does not get lost.",
        "explainFr": "« Sasochera » = Ne se perd pas."
      },
      {
        "id": "ny-k2c6-q13",
        "type": "multiple-choice",
        "question": "You are new in Lilongwe and ask people the way. Which proverb fits?",
        "questionFr": "Tu es nouveau à Lilongwe et tu demandes le chemin. Quel proverbe convient ?",
        "correctAnswer": "Wofunsa sasochera",
        "options": [
          "Wofunsa sasochera",
          "Mutu umodzi susenza denga",
          "Pang'ono pang'ono ndi mtolo",
          "Palibe vuto"
        ]
      },
      {
        "id": "ny-k2c6-q14",
        "type": "type-answer",
        "question": "Type \"A proverb, saying\" in Chichewa",
        "questionFr": "Écris « Un proverbe » en chichewa",
        "correctAnswer": "Mwambi",
        "explain": "\"Mwambi\" = a proverb; \"miyambi\" = proverbs.",
        "explainFr": "« Mwambi » = un proverbe ; « miyambi » = des proverbes."
      },
      {
        "id": "ny-k2c6-q15",
        "type": "type-answer",
        "question": "Type \"One (head, person)\" in Chichewa",
        "questionFr": "Écris « Un seul » en chichewa",
        "correctAnswer": "Umodzi",
        "explain": "\"Umodzi\" = One (head, person).",
        "explainFr": "« Umodzi » = Un seul."
      },
      {
        "id": "ny-k2c6-q16",
        "type": "multiple-choice",
        "question": "Chikondi learns a few new words every day, and now she reads whole books. Which proverb fits?",
        "questionFr": "Chikondi apprend quelques mots chaque jour, et maintenant elle lit des livres entiers. Quel proverbe convient ?",
        "correctAnswer": "Pang'ono pang'ono ndi mtolo",
        "options": [
          "Pang'ono pang'ono ndi mtolo",
          "Wofunsa sasochera",
          "Ndili ndi njala",
          "Mukupita kuti"
        ]
      },
      {
        "id": "ny-k2c6-q17",
        "type": "multiple-choice",
        "question": "What does \"Njira\" mean?",
        "questionFr": "Que veut dire « Njira » ?",
        "correctAnswer": "Road, way",
        "options": [
          "One who asks",
          "Road, way",
          "Person",
          "To ask"
        ],
        "correctAnswerFr": "Route, chemin",
        "optionsFr": [
          "Celui qui demande",
          "Route, chemin",
          "Personne",
          "Demander"
        ],
        "explain": "\"Njira\" = Road, way.",
        "explainFr": "« Njira » = Route, chemin."
      },
      {
        "id": "ny-k2c6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Bundle (of firewood)\" in Chichewa?",
        "questionFr": "Comment dit-on « Fagot (de bois) » en chichewa ?",
        "correctAnswer": "Mtolo",
        "options": [
          "Mtolo",
          "Pirira",
          "Kuona",
          "Kuyenda"
        ],
        "explain": "\"Mtolo\" = Bundle (of firewood).",
        "explainFr": "« Mtolo » = Fagot (de bois)."
      },
      {
        "id": "ny-k2c6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Roof\" in Chichewa?",
        "questionFr": "Comment dit-on « Toit » en chichewa ?",
        "correctAnswer": "Denga",
        "options": [
          "Denga",
          "Mutu",
          "Mphamvu",
          "Mutu umodzi susenza denga"
        ],
        "explain": "\"Denga\" = Roof.",
        "explainFr": "« Denga » = Toit."
      },
      {
        "id": "ny-k2c6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"One (head, person)\" in Chichewa?",
        "questionFr": "Comment dit-on « Un seul » en chichewa ?",
        "correctAnswer": "Umodzi",
        "options": [
          "Mutu",
          "Pamodzi",
          "Mphamvu",
          "Umodzi"
        ],
        "explain": "\"Umodzi\" = One (head, person).",
        "explainFr": "« Umodzi » = Un seul."
      }
    ]
  },
  {
    "id": "ny-k2c-7",
    "stageId": "chichewa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The proverbs test",
    "titleFr": "L'épreuve des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k2c7-q1",
        "type": "multiple-choice",
        "question": "The proverbs test. Agogo: \"Mutu umodzi...\" Finish it.",
        "questionFr": "L'épreuve des proverbes. Agogo : « Mutu umodzi... » Termine-le.",
        "correctAnswer": "Mutu umodzi susenza denga",
        "options": [
          "Mutu umodzi susenza denga",
          "Mutu umodzi sasochera",
          "Mutu umodzi ndi mtolo",
          "Mutu umodzi ndi kuona"
        ],
        "talk": {
          "who": "elder",
          "line": "Mutu umodzi..."
        }
      },
      {
        "id": "ny-k2c7-m1",
        "type": "multiple-choice",
        "question": "What does \"Mutu umodzi susenza denga\" mean?",
        "questionFr": "Que veut dire « Mutu umodzi susenza denga » ?",
        "correctAnswer": "One head cannot carry a roof",
        "options": [
          "Head",
          "Roof",
          "One head cannot carry a roof",
          "Strength"
        ],
        "correctAnswerFr": "Une seule tête ne peut pas porter un toit",
        "optionsFr": [
          "Tête",
          "Toit",
          "Une seule tête ne peut pas porter un toit",
          "Force"
        ],
        "explain": "\"Mutu umodzi susenza denga\" = One head cannot carry a roof.",
        "explainFr": "« Mutu umodzi susenza denga » = Une seule tête ne peut pas porter un toit."
      },
      {
        "id": "ny-k2c7-m2",
        "type": "multiple-choice",
        "question": "What does \"Mwambi\" mean?",
        "questionFr": "Que veut dire « Mwambi » ?",
        "correctAnswer": "A proverb, saying",
        "options": [
          "Proverbs",
          "Listen (polite)",
          "Wisdom",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Des proverbes",
          "Écoutez",
          "Sagesse",
          "Un proverbe"
        ],
        "explain": "\"Mwambi\" = a proverb; \"miyambi\" = proverbs.",
        "explainFr": "« Mwambi » = un proverbe ; « miyambi » = des proverbes."
      },
      {
        "id": "ny-k2c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Be patient\" in Chichewa?",
        "questionFr": "Comment dit-on « Sois patient » en chichewa ?",
        "correctAnswer": "Pirira",
        "options": [
          "Kuyenda",
          "Pirira",
          "Mtolo",
          "Kuona"
        ],
        "explain": "\"Pirira\" = Be patient.",
        "explainFr": "« Pirira » = Sois patient."
      },
      {
        "id": "ny-k2c7-m4",
        "type": "multiple-choice",
        "question": "What does \"Umodzi\" mean?",
        "questionFr": "Que veut dire « Umodzi » ?",
        "correctAnswer": "One (head, person)",
        "options": [
          "Strength",
          "Head",
          "One head cannot carry a roof",
          "One (head, person)"
        ],
        "correctAnswerFr": "Un seul",
        "optionsFr": [
          "Force",
          "Tête",
          "Une seule tête ne peut pas porter un toit",
          "Un seul"
        ],
        "explain": "\"Umodzi\" = One (head, person).",
        "explainFr": "« Umodzi » = Un seul."
      },
      {
        "id": "ny-k2c7-m5",
        "type": "multiple-choice",
        "question": "Agogo: \"Kuyenda ndi kuona.\" What does it say?",
        "questionFr": "Agogo : « Kuyenda ndi kuona. » Que dit-il ?",
        "correctAnswer": "Travelling teaches you",
        "options": [
          "Travelling teaches you",
          "Never leave home",
          "Your eyes are tired",
          "Walk at night"
        ],
        "correctAnswerFr": "Le voyage instruit",
        "optionsFr": [
          "Le voyage instruit",
          "Ne quitte jamais la maison",
          "Tes yeux sont fatigués",
          "Marche la nuit"
        ],
        "explain": "Whoever travels sees new things and learns.",
        "explainFr": "Celui qui voyage voit des choses nouvelles et apprend."
      },
      {
        "id": "ny-k2c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"A proverb, saying\" in Chichewa?",
        "questionFr": "Comment dit-on « Un proverbe » en chichewa ?",
        "correctAnswer": "Mwambi",
        "options": [
          "Nzeru",
          "Akuluakulu",
          "Mwambi",
          "Makolo"
        ],
        "explain": "\"Mwambi\" = a proverb; \"miyambi\" = proverbs.",
        "explainFr": "« Mwambi » = un proverbe ; « miyambi » = des proverbes."
      },
      {
        "id": "ny-k2c7-m7",
        "type": "multiple-choice",
        "question": "What does the proverb teach?",
        "questionFr": "Que nous apprend ce proverbe ?",
        "correctAnswer": "Asking questions is wise",
        "options": [
          "Asking questions is wise",
          "Questions are rude",
          "Walk fast",
          "Only elders can ask"
        ],
        "correctAnswerFr": "Poser des questions est sage",
        "optionsFr": [
          "Poser des questions est sage",
          "Les questions sont impolies",
          "Marche vite",
          "Seuls les anciens peuvent demander"
        ]
      },
      {
        "id": "ny-k2c7-m8",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Bweretsani madzi.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Bweretsani madzi. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "Talking makes the elder thirsty.",
        "explainFr": "Parler donne soif à l'ancien.",
        "act": {
          "scene": "obi",
          "line": "Bweretsani madzi.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2c7-m9",
        "type": "multiple-choice",
        "question": "Which word means \"wisdom\"?",
        "questionFr": "Quel mot veut dire « sagesse » ?",
        "correctAnswer": "Nzeru",
        "options": [
          "Nzeru",
          "Madzi",
          "Ng'oma",
          "Bwalo"
        ]
      },
      {
        "id": "ny-k2c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Chichewa?",
        "questionFr": "Comment dit-on « Ensemble » en chichewa ?",
        "correctAnswer": "Pamodzi",
        "options": [
          "Pamodzi",
          "Mutu umodzi susenza denga",
          "Mphamvu",
          "Mutu"
        ],
        "explain": "\"Pamodzi\" = Together.",
        "explainFr": "« Pamodzi » = Ensemble."
      },
      {
        "id": "ny-k2c7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Écoutez » en chichewa ?",
        "correctAnswer": "Mverani",
        "options": [
          "Mverani",
          "Makolo",
          "Nzeru",
          "Akuluakulu"
        ],
        "explain": "\"Mverani\" = Listen (polite).",
        "explainFr": "« Mverani » = Écoutez."
      },
      {
        "id": "ny-k2c7-m12",
        "type": "type-answer",
        "question": "Type \"To ask\" in Chichewa",
        "questionFr": "Écris « Demander » en chichewa",
        "correctAnswer": "Kufunsa",
        "explain": "\"Kufunsa\" = To ask.",
        "explainFr": "« Kufunsa » = Demander."
      },
      {
        "id": "ny-k2c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Chichewa?",
        "questionFr": "Comment dit-on « Route, chemin » en chichewa ?",
        "correctAnswer": "Njira",
        "options": [
          "Njira",
          "Sasochera",
          "Wofunsa",
          "Munthu"
        ],
        "explain": "\"Njira\" = Road, way.",
        "explainFr": "« Njira » = Route, chemin."
      },
      {
        "id": "ny-k2c7-m14",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda says: \"Khalani pansi, mverani.\"",
        "questionFr": "Fais ce que dit Agogo Banda : « Khalani pansi, mverani. »",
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
        "explain": "Sit and listen.",
        "explainFr": "Asseyez-vous et écoutez.",
        "act": {
          "scene": "obi",
          "line": "Khalani pansi, mverani.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k2c7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"To travel, to walk\" in Chichewa?",
        "questionFr": "Comment dit-on « Voyager, marcher » en chichewa ?",
        "correctAnswer": "Kuyenda",
        "options": [
          "Pang'ono pang'ono ndi mtolo",
          "Mtolo",
          "Kuyenda",
          "Kuyenda ndi kuona"
        ],
        "explain": "\"Kuyenda\" = To travel, to walk.",
        "explainFr": "« Kuyenda » = Voyager, marcher."
      },
      {
        "id": "ny-k2c7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Strength\" in Chichewa?",
        "questionFr": "Comment dit-on « Force » en chichewa ?",
        "correctAnswer": "Mphamvu",
        "options": [
          "Mphamvu",
          "Mutu",
          "Pamodzi",
          "Umodzi"
        ],
        "explain": "\"Mphamvu\" = Strength.",
        "explainFr": "« Mphamvu » = Force."
      },
      {
        "id": "ny-k2c7-m17",
        "type": "multiple-choice",
        "question": "Which word means \"road, way\"?",
        "questionFr": "Quel mot veut dire « route, chemin » ?",
        "correctAnswer": "Njira",
        "options": [
          "Njira",
          "Mutu",
          "Denga",
          "Bwalo"
        ]
      },
      {
        "id": "ny-k2c7-m18",
        "type": "multiple-choice",
        "question": "Kondwani saves one coin a day and at last buys a football. Which proverb fits?",
        "questionFr": "Kondwani met une pièce de côté chaque jour et achète enfin un ballon. Quel proverbe convient ?",
        "correctAnswer": "Pang'ono pang'ono ndi mtolo",
        "options": [
          "Pang'ono pang'ono ndi mtolo",
          "Wofunsa sasochera",
          "Mutu umodzi susenza denga",
          "Mvula ikubwera"
        ]
      },
      {
        "id": "ny-k2c7-q20",
        "type": "multiple-choice",
        "question": "Agogo: \"Muli ndi nzeru!\" What does he say?",
        "questionFr": "Agogo : « Muli ndi nzeru ! » Que dit-il ?",
        "correctAnswer": "You have wisdom!",
        "options": [
          "You have wisdom!",
          "You are late!",
          "You are a roof!",
          "You forgot!"
        ],
        "correctAnswerFr": "Tu as de la sagesse !",
        "optionsFr": [
          "Tu as de la sagesse !",
          "Tu es en retard !",
          "Tu es un toit !",
          "Tu as oublié !"
        ],
        "explain": "\"Muli ndi\" = you have, \"nzeru\" = wisdom.",
        "explainFr": "« Muli ndi » = vous avez, « nzeru » = sagesse.",
        "talk": {
          "who": "elder",
          "line": "Muli ndi nzeru, mwana wanga!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-2
  // >>> stage-3 (art/lessons/chichewa_stage3.py)
  {
    "id": "ny-k3a-1",
    "stageId": "chichewa-stage-3",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Sukulu: at school",
    "titleFr": "Sukulu : à l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3a1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Imirirani!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Imirirani! »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Class starts: \"Imirirani!\" = stand up (all of you). Tap yourself.",
        "explainFr": "La classe commence : « Imirirani ! » = levez-vous. Touche-toi.",
        "act": {
          "scene": "school",
          "line": "Imirirani!"
        }
      },
      {
        "id": "ny-k3a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Mphunzitsi\" mean?",
        "questionFr": "Que veut dire « Mphunzitsi » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Student",
          "Teacher",
          "Book",
          "Board"
        ],
        "correctAnswerFr": "Enseignant(e)",
        "optionsFr": [
          "Élève",
          "Enseignant(e)",
          "Livre",
          "Tableau"
        ],
        "explain": "\"Mphunzitsi\" = teacher: from kuphunzitsa = to teach. Pupils say \"aphunzitsi\" to show respect.",
        "explainFr": "« Mphunzitsi » = enseignant : de kuphunzitsa = enseigner. Les élèves disent « aphunzitsi » par respect."
      },
      {
        "id": "ny-k3a1-q3",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Mwadzuka bwanji, aphunzitsi",
        "options": [
          "Mwadzuka bwanji, aphunzitsi",
          "Pitani bwino",
          "Tsalani bwino",
          "Ayi"
        ],
        "explain": "\"Mwadzuka bwanji, aphunzitsi\" = good morning, teacher. The class says it together, standing.",
        "explainFr": "« Mwadzuka bwanji, aphunzitsi » = bonjour, maître. Toute la classe le dit, debout."
      },
      {
        "id": "ny-k3a1-q4",
        "type": "multiple-choice",
        "question": "What does \"Wophunzira\" mean?",
        "questionFr": "Que veut dire « Wophunzira » ?",
        "correctAnswer": "Student",
        "options": [
          "Teacher",
          "Class, classroom",
          "Student",
          "Bag"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Enseignant(e)",
          "Classe",
          "Élève",
          "Sac"
        ],
        "explain": "\"Wophunzira\" = student: from kuphunzira = to learn.",
        "explainFr": "« Wophunzira » = élève : de kuphunzira = apprendre."
      },
      {
        "id": "ny-k3a1-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Khalani pansi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Khalani pansi. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Take your bag",
          "Wipe the board"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Prends ton sac",
          "Efface le tableau"
        ],
        "explain": "\"Khalani pansi\" = sit down (all of you). Tap your bench.",
        "explainFr": "« Khalani pansi » = asseyez-vous. Touche ton banc.",
        "act": {
          "scene": "school",
          "line": "Khalani pansi.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "ny-k3a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Chikwama\" mean?",
        "questionFr": "Que veut dire « Chikwama » ?",
        "correctAnswer": "Bag",
        "options": [
          "Teacher",
          "Board",
          "Bag",
          "Class, classroom"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Enseignant(e)",
          "Tableau",
          "Sac",
          "Classe"
        ],
        "explain": "\"Chikwama\" = Bag.",
        "explainFr": "« Chikwama » = Sac."
      },
      {
        "id": "ny-k3a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Bolodi\" mean?",
        "questionFr": "Que veut dire « Bolodi » ?",
        "correctAnswer": "Board",
        "options": [
          "Board",
          "Class, classroom",
          "Chalk",
          "Bag"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "Tableau",
          "Classe",
          "Craie",
          "Sac"
        ],
        "explain": "\"Bolodi\" = Board.",
        "explainFr": "« Bolodi » = Tableau."
      },
      {
        "id": "ny-k3a1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Tenga chikwama chako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Tenga chikwama chako. »",
        "correctAnswer": "Take your bag",
        "options": [
          "Sit down",
          "Stand up",
          "Take your bag",
          "Write your name on the board"
        ],
        "correctAnswerFr": "Prends ton sac",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Prends ton sac",
          "Écris ton nom au tableau"
        ],
        "explain": "\"Tenga\" = take, \"chikwama chako\" = your bag.",
        "explainFr": "« Tenga » = prends, « chikwama chako » = ton sac.",
        "act": {
          "scene": "school",
          "line": "Tenga chikwama chako."
        }
      },
      {
        "id": "ny-k3a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Buku\" mean?",
        "questionFr": "Que veut dire « Buku » ?",
        "correctAnswer": "Book",
        "options": [
          "Class, classroom",
          "Teacher",
          "Bag",
          "Book"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Classe",
          "Enseignant(e)",
          "Sac",
          "Livre"
        ],
        "explain": "\"Buku\" = Book.",
        "explainFr": "« Buku » = Livre."
      },
      {
        "id": "ny-k3a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Choko\" mean?",
        "questionFr": "Que veut dire « Choko » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Chalk",
          "Board",
          "Class, classroom",
          "Book"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Craie",
          "Tableau",
          "Classe",
          "Livre"
        ],
        "explain": "\"Choko\" = Chalk.",
        "explainFr": "« Choko » = Craie."
      },
      {
        "id": "ny-k3a1-q11",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Loza bolodi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Loza bolodi. »",
        "correctAnswer": "Point at the board",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Wipe the board"
        ],
        "correctAnswerFr": "Montre le tableau",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Efface le tableau"
        ],
        "explain": "\"Loza\" = point at.",
        "explainFr": "« Loza » = montre du doigt.",
        "act": {
          "scene": "school",
          "line": "Loza bolodi."
        }
      },
      {
        "id": "ny-k3a1-q12",
        "type": "multiple-choice",
        "question": "What does \"Kalasi\" mean?",
        "questionFr": "Que veut dire « Kalasi » ?",
        "correctAnswer": "Class, classroom",
        "options": [
          "Chalk",
          "Book",
          "Class, classroom",
          "Bag"
        ],
        "correctAnswerFr": "Classe",
        "optionsFr": [
          "Craie",
          "Livre",
          "Classe",
          "Sac"
        ],
        "explain": "\"Kalasi\" = Class, classroom.",
        "explainFr": "« Kalasi » = Classe."
      },
      {
        "id": "ny-k3a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Chichewa?",
        "questionFr": "Comment dit-on « Enseignant(e) » en chichewa ?",
        "correctAnswer": "Mphunzitsi",
        "options": [
          "Buku",
          "Chikwama",
          "Choko",
          "Mphunzitsi"
        ],
        "explain": "\"Mphunzitsi\" = teacher: from kuphunzitsa = to teach. Pupils say \"aphunzitsi\" to show respect.",
        "explainFr": "« Mphunzitsi » = enseignant : de kuphunzitsa = enseigner. Les élèves disent « aphunzitsi » par respect."
      },
      {
        "id": "ny-k3a1-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fufuta bolodi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fufuta bolodi. »",
        "correctAnswer": "Wipe the board",
        "options": [
          "Sit down",
          "Take your bag",
          "Wipe the board",
          "Open your book"
        ],
        "correctAnswerFr": "Efface le tableau",
        "optionsFr": [
          "Assieds-toi",
          "Prends ton sac",
          "Efface le tableau",
          "Ouvre ton livre"
        ],
        "explain": "\"Fufuta\" = wipe off. Fetch the duster from the table.",
        "explainFr": "« Fufuta » = efface. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Fufuta bolodi."
        }
      },
      {
        "id": "ny-k3a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Chichewa?",
        "questionFr": "Comment dit-on « Élève » en chichewa ?",
        "correctAnswer": "Wophunzira",
        "options": [
          "Mphunzitsi",
          "Bolodi",
          "Wophunzira",
          "Chikwama"
        ],
        "explain": "\"Wophunzira\" = student: from kuphunzira = to learn.",
        "explainFr": "« Wophunzira » = élève : de kuphunzira = apprendre."
      },
      {
        "id": "ny-k3a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Board\" in Chichewa?",
        "questionFr": "Comment dit-on « Tableau » en chichewa ?",
        "correctAnswer": "Bolodi",
        "options": [
          "Choko",
          "Bolodi",
          "Kalasi",
          "Buku"
        ],
        "explain": "\"Bolodi\" = Board.",
        "explainFr": "« Bolodi » = Tableau."
      },
      {
        "id": "ny-k3a1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Lemba dzina lako pa bolodi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Lemba dzina lako pa bolodi. »",
        "correctAnswer": "Write your name on the board",
        "options": [
          "Sit down",
          "Stand up",
          "Wipe the board",
          "Write your name on the board"
        ],
        "correctAnswerFr": "Écris ton nom au tableau",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Efface le tableau",
          "Écris ton nom au tableau"
        ],
        "explain": "\"Lemba\" = write, \"dzina lako\" = your name, \"pa bolodi\" = on the board.",
        "explainFr": "« Lemba » = écris, « dzina lako » = ton nom, « pa bolodi » = au tableau.",
        "act": {
          "scene": "school",
          "line": "Lemba dzina lako pa bolodi.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ny-k3a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Chichewa?",
        "questionFr": "Comment dit-on « Sac » en chichewa ?",
        "correctAnswer": "Chikwama",
        "options": [
          "Bolodi",
          "Choko",
          "Chikwama",
          "Mphunzitsi"
        ],
        "explain": "\"Chikwama\" = Bag.",
        "explainFr": "« Chikwama » = Sac."
      },
      {
        "id": "ny-k3a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Chichewa?",
        "questionFr": "Comment dit-on « Livre » en chichewa ?",
        "correctAnswer": "Buku",
        "options": [
          "Choko",
          "Buku",
          "Chikwama",
          "Wophunzira"
        ],
        "explain": "\"Buku\" = Book.",
        "explainFr": "« Buku » = Livre."
      },
      {
        "id": "ny-k3a1-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Tsegula buku lako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Tsegula buku lako. »",
        "correctAnswer": "Open your book",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Ouvre ton livre",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "\"Tsegula\" = open (like the door at home).",
        "explainFr": "« Tsegula » = ouvre (comme la porte à la maison).",
        "act": {
          "scene": "school",
          "line": "Tsegula buku lako."
        }
      }
    ]
  },
  {
    "id": "ny-k3a-2",
    "stageId": "chichewa-stage-3",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Chikondi's food stall",
    "titleFr": "L'étal de Chikondi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3a2-q1",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Chonde, ndipatseni chimanga.\"",
        "questionFr": "Fais ce que demande Chikondi : « Chonde, ndipatseni chimanga. »",
        "correctAnswer": "Give the corn",
        "options": [
          "Give the corn",
          "Give the pepper",
          "Give the plantain",
          "Give the yam"
        ],
        "correctAnswerFr": "Donne le maïs",
        "optionsFr": [
          "Donne le maïs",
          "Donne le piment",
          "Donne la banane plantain",
          "Donne l'igname"
        ],
        "explain": "\"Ndipatseni chimanga\" = give me maize.",
        "explainFr": "« Ndipatseni chimanga » = donnez-moi du maïs.",
        "act": {
          "scene": "food",
          "line": "Chonde, ndipatseni chimanga.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Chimanga\" mean?",
        "questionFr": "Que veut dire « Chimanga » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Banana",
          "Money",
          "Pepper",
          "Corn, maize"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Banane",
          "Argent",
          "Piment",
          "Maïs"
        ],
        "explain": "\"Chimanga\" = maize: the flour makes nsima, and roasted cobs are a roadside snack.",
        "explainFr": "« Chimanga » = maïs : sa farine fait la nsima, et grillé c'est un en-cas."
      },
      {
        "id": "ny-k3a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Tsabola\" mean?",
        "questionFr": "Que veut dire « Tsabola » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Pepper",
          "Money",
          "Banana",
          "How much is it?"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Piment",
          "Argent",
          "Banane",
          "Combien ça coûte ?"
        ],
        "explain": "\"Tsabola\" = Pepper.",
        "explainFr": "« Tsabola » = Piment."
      },
      {
        "id": "ny-k3a2-q4",
        "type": "multiple-choice",
        "question": "Do what Kondwani asks: \"Ndipatseni tsabola.\"",
        "questionFr": "Fais ce que demande Kondwani : « Ndipatseni tsabola. »",
        "correctAnswer": "Give the pepper",
        "options": [
          "Give the corn",
          "Give the pepper",
          "Give the yam",
          "Take the money"
        ],
        "correctAnswerFr": "Donne le piment",
        "optionsFr": [
          "Donne le maïs",
          "Donne le piment",
          "Donne l'igname",
          "Prends l'argent"
        ],
        "explain": "\"Tsabola\" = pepper.",
        "explainFr": "« Tsabola » = piment.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni tsabola.",
          "npc": "ugo"
        }
      },
      {
        "id": "ny-k3a2-q5",
        "type": "multiple-choice",
        "question": "What does \"Nthochi\" mean?",
        "questionFr": "Que veut dire « Nthochi » ?",
        "correctAnswer": "Banana",
        "options": [
          "Corn, maize",
          "Banana",
          "Money",
          "To sell"
        ],
        "correctAnswerFr": "Banane",
        "optionsFr": [
          "Maïs",
          "Banane",
          "Argent",
          "Vendre"
        ],
        "explain": "\"Nthochi\" = Banana.",
        "explainFr": "« Nthochi » = Banane."
      },
      {
        "id": "ny-k3a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndalama\" mean?",
        "questionFr": "Que veut dire « Ndalama » ?",
        "correctAnswer": "Money",
        "options": [
          "Corn, maize",
          "Money",
          "To sell",
          "Food"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Maïs",
          "Argent",
          "Vendre",
          "Nourriture"
        ],
        "explain": "\"Ndalama\" = Money.",
        "explainFr": "« Ndalama » = Argent."
      },
      {
        "id": "ny-k3a2-q7",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda asks: \"Ndikufuna nthochi, chonde.\"",
        "questionFr": "Fais ce que demande Agogo Banda : « Ndikufuna nthochi, chonde. »",
        "correctAnswer": "Give the plantain",
        "options": [
          "Give the corn",
          "Give the pepper",
          "Give the plantain",
          "Give the yam"
        ],
        "correctAnswerFr": "Donne la banane plantain",
        "optionsFr": [
          "Donne le maïs",
          "Donne le piment",
          "Donne la banane plantain",
          "Donne l'igname"
        ],
        "explain": "\"Ndikufuna\" = I want, \"nthochi\" = banana.",
        "explainFr": "« Ndikufuna » = je veux, « nthochi » = banane.",
        "act": {
          "scene": "food",
          "line": "Ndikufuna nthochi, chonde.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k3a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Chakudya\" mean?",
        "questionFr": "Que veut dire « Chakudya » ?",
        "correctAnswer": "Food",
        "options": [
          "Banana",
          "Money",
          "How much is it?",
          "Food"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Banane",
          "Argent",
          "Combien ça coûte ?",
          "Nourriture"
        ],
        "explain": "\"Chakudya\" = Food.",
        "explainFr": "« Chakudya » = Nourriture."
      },
      {
        "id": "ny-k3a2-q9",
        "type": "multiple-choice",
        "question": "What does \"Ndi zingati?\" mean?",
        "questionFr": "Que veut dire « Ndi zingati? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Banana",
          "Money",
          "Corn, maize",
          "How much is it?"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Banane",
          "Argent",
          "Maïs",
          "Combien ça coûte ?"
        ],
        "explain": "\"Ndi zingati?\" = it is how many? How much?",
        "explainFr": "« Ndi zingati ? » = c'est combien ?"
      },
      {
        "id": "ny-k3a2-q10",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Landirani ndalama.\"",
        "questionFr": "Fais ce que demande Chikondi : « Landirani ndalama. »",
        "correctAnswer": "Take the money",
        "options": [
          "Give the corn",
          "Give the plantain",
          "Give the yam",
          "Take the money"
        ],
        "correctAnswerFr": "Prends l'argent",
        "optionsFr": [
          "Donne le maïs",
          "Donne la banane plantain",
          "Donne l'igname",
          "Prends l'argent"
        ],
        "explain": "\"Landirani ndalama\" = take the money.",
        "explainFr": "« Landirani ndalama » = prenez l'argent.",
        "act": {
          "scene": "food",
          "line": "Landirani ndalama.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "ny-k3a2-q11",
        "type": "multiple-choice",
        "question": "What does \"Kugulitsa\" mean?",
        "questionFr": "Que veut dire « Kugulitsa » ?",
        "correctAnswer": "To sell",
        "options": [
          "Banana",
          "Food",
          "Pepper",
          "To sell"
        ],
        "correctAnswerFr": "Vendre",
        "optionsFr": [
          "Banane",
          "Nourriture",
          "Piment",
          "Vendre"
        ],
        "explain": "\"Kugulitsa\" = To sell.",
        "explainFr": "« Kugulitsa » = Vendre."
      },
      {
        "id": "ny-k3a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Banana\" in Chichewa?",
        "questionFr": "Comment dit-on « Banane » en chichewa ?",
        "correctAnswer": "Nthochi",
        "options": [
          "Nthochi",
          "Kugulitsa",
          "Ndi zingati?",
          "Chakudya"
        ],
        "explain": "\"Nthochi\" = Banana.",
        "explainFr": "« Nthochi » = Banane."
      },
      {
        "id": "ny-k3a2-q13",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda asks: \"Ndipatseni mbatata, mwana wanga.\"",
        "questionFr": "Fais ce que demande Agogo Banda : « Ndipatseni mbatata, mwana wanga. »",
        "correctAnswer": "Give the yam",
        "options": [
          "Give the pepper",
          "Give the plantain",
          "Give the yam",
          "Take the money"
        ],
        "correctAnswerFr": "Donne l'igname",
        "optionsFr": [
          "Donne le piment",
          "Donne la banane plantain",
          "Donne l'igname",
          "Prends l'argent"
        ],
        "explain": "\"Mbatata\" = sweet potato (the big root on the stall).",
        "explainFr": "« Mbatata » = patate douce.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni mbatata, mwana wanga.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k3a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Chichewa?",
        "questionFr": "Comment dit-on « Maïs » en chichewa ?",
        "correctAnswer": "Chimanga",
        "options": [
          "Chakudya",
          "Ndalama",
          "Chimanga",
          "Nthochi"
        ],
        "explain": "\"Chimanga\" = maize: the flour makes nsima, and roasted cobs are a roadside snack.",
        "explainFr": "« Chimanga » = maïs : sa farine fait la nsima, et grillé c'est un en-cas."
      },
      {
        "id": "ny-k3a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Pepper\" in Chichewa?",
        "questionFr": "Comment dit-on « Piment » en chichewa ?",
        "correctAnswer": "Tsabola",
        "options": [
          "Nthochi",
          "Chimanga",
          "Tsabola",
          "Ndi zingati?"
        ],
        "explain": "\"Tsabola\" = Pepper.",
        "explainFr": "« Tsabola » = Piment."
      },
      {
        "id": "ny-k3a2-q16",
        "type": "multiple-choice",
        "question": "A customer asks \"Ndi zingati?\" What does she want to know?",
        "questionFr": "Une cliente demande « Ndi zingati ? » Que veut-elle savoir ?",
        "correctAnswer": "The price",
        "options": [
          "The price",
          "Your name",
          "The time",
          "The way home"
        ],
        "correctAnswerFr": "Le prix",
        "optionsFr": [
          "Le prix",
          "Ton nom",
          "L'heure",
          "Le chemin de la maison"
        ],
        "explain": "\"Ndi zingati?\" = how much is it? Malawi pays in kwacha: \"Kwacha zana\" = one hundred kwacha.",
        "explainFr": "« Ndi zingati ? » = combien ? Au Malawi on paie en kwacha : « Kwacha zana » = cent kwacha.",
        "talk": {
          "who": "ada",
          "line": "Ndi zingati?",
          "reply": "Kwacha zana!"
        }
      },
      {
        "id": "ny-k3a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Chichewa?",
        "questionFr": "Comment dit-on « Nourriture » en chichewa ?",
        "correctAnswer": "Chakudya",
        "options": [
          "Chakudya",
          "Nthochi",
          "Ndi zingati?",
          "Chimanga"
        ],
        "explain": "\"Chakudya\" = Food.",
        "explainFr": "« Chakudya » = Nourriture."
      },
      {
        "id": "ny-k3a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Chichewa?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en chichewa ?",
        "correctAnswer": "Ndi zingati?",
        "options": [
          "Ndalama",
          "Ndi zingati?",
          "Nthochi",
          "Chimanga"
        ],
        "explain": "\"Ndi zingati?\" = it is how many? How much?",
        "explainFr": "« Ndi zingati ? » = c'est combien ?"
      },
      {
        "id": "ny-k3a2-q19",
        "type": "multiple-choice",
        "question": "Do what Kondwani asks: \"Zikomo! Landirani ndalama.\"",
        "questionFr": "Fais ce que demande Kondwani : « Zikomo! Landirani ndalama. »",
        "correctAnswer": "Take the money",
        "options": [
          "Give the corn",
          "Give the pepper",
          "Give the yam",
          "Take the money"
        ],
        "correctAnswerFr": "Prends l'argent",
        "optionsFr": [
          "Donne le maïs",
          "Donne le piment",
          "Donne l'igname",
          "Prends l'argent"
        ],
        "explain": "Last customer: take the money. Well done at the stall!",
        "explainFr": "Dernier client : prends l'argent. Bravo à l'étal !",
        "act": {
          "scene": "food",
          "line": "Zikomo! Landirani ndalama.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "ny-k3a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Chichewa?",
        "questionFr": "Comment dit-on « Argent » en chichewa ?",
        "correctAnswer": "Ndalama",
        "options": [
          "Chakudya",
          "Ndalama",
          "Nthochi",
          "Kugulitsa"
        ],
        "explain": "\"Ndalama\" = Money.",
        "explainFr": "« Ndalama » = Argent."
      }
    ]
  },
  {
    "id": "ny-k3a-3",
    "stageId": "chichewa-stage-3",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Khitchini: in the kitchen",
    "titleFr": "Khitchini : dans la cuisine",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3a3-q1",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Ndibweretsereni nkhuni.\"",
        "questionFr": "Fais ce que demande Chikondi : « Ndibweretsereni nkhuni. »",
        "correctAnswer": "Bring the firewood",
        "options": [
          "Bring the firewood",
          "Bring the salt",
          "Bring water",
          "Bring the plates"
        ],
        "correctAnswerFr": "Apporte le bois",
        "optionsFr": [
          "Apporte le bois",
          "Apporte le sel",
          "Apporte de l'eau",
          "Apporte les assiettes"
        ],
        "explain": "\"Nkhuni\" = firewood, for the fire.",
        "explainFr": "« Nkhuni » = bois de chauffe, pour le feu.",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni nkhuni.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Nkhuni\" mean?",
        "questionFr": "Que veut dire « Nkhuni » ?",
        "correctAnswer": "Firewood",
        "options": [
          "Kitchen",
          "Firewood",
          "Salt",
          "The food is cooked"
        ],
        "correctAnswerFr": "Bois de chauffe",
        "optionsFr": [
          "Cuisine",
          "Bois de chauffe",
          "Sel",
          "Le repas est cuit"
        ],
        "explain": "\"Nkhuni\" = Firewood.",
        "explainFr": "« Nkhuni » = Bois de chauffe."
      },
      {
        "id": "ny-k3a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Mchere\" mean?",
        "questionFr": "Que veut dire « Mchere » ?",
        "correctAnswer": "Salt",
        "options": [
          "Salt",
          "Come and eat",
          "Fire",
          "Kitchen"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Sel",
          "Venez manger",
          "Feu",
          "Cuisine"
        ],
        "explain": "\"Mchere\" = Salt.",
        "explainFr": "« Mchere » = Sel."
      },
      {
        "id": "ny-k3a3-q4",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Ndibweretsereni mchere.\"",
        "questionFr": "Fais ce que demande Chikondi : « Ndibweretsereni mchere. »",
        "correctAnswer": "Bring the salt",
        "options": [
          "Bring the firewood",
          "Bring the salt",
          "Bring the pepper",
          "Bring the food"
        ],
        "correctAnswerFr": "Apporte le sel",
        "optionsFr": [
          "Apporte le bois",
          "Apporte le sel",
          "Apporte le piment",
          "Apporte la nourriture"
        ],
        "explain": "\"Mchere\" = salt.",
        "explainFr": "« Mchere » = sel.",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni mchere.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Mbale\" mean?",
        "questionFr": "Que veut dire « Mbale » ?",
        "correctAnswer": "Plate",
        "options": [
          "Come and eat",
          "Plate",
          "Firewood",
          "Kitchen"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Venez manger",
          "Assiette",
          "Bois de chauffe",
          "Cuisine"
        ],
        "explain": "\"Mbale\" = Plate.",
        "explainFr": "« Mbale » = Assiette."
      },
      {
        "id": "ny-k3a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Khitchini\" mean?",
        "questionFr": "Que veut dire « Khitchini » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Salt",
          "Fire",
          "Kitchen",
          "Plate"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Sel",
          "Feu",
          "Cuisine",
          "Assiette"
        ],
        "explain": "\"Khitchini\" = Kitchen.",
        "explainFr": "« Khitchini » = Cuisine."
      },
      {
        "id": "ny-k3a3-q7",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Ndibweretsereni tsabola.\"",
        "questionFr": "Fais ce que demande Chikondi : « Ndibweretsereni tsabola. »",
        "correctAnswer": "Bring the pepper",
        "options": [
          "Bring the salt",
          "Bring the pepper",
          "Bring water",
          "Stand up"
        ],
        "correctAnswerFr": "Apporte le piment",
        "optionsFr": [
          "Apporte le sel",
          "Apporte le piment",
          "Apporte de l'eau",
          "Lève-toi"
        ],
        "explain": "\"Tsabola\" = pepper: for the relish (ndiwo).",
        "explainFr": "« Tsabola » = piment : pour la sauce (ndiwo).",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni tsabola.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Moto\" mean?",
        "questionFr": "Que veut dire « Moto » ?",
        "correctAnswer": "Fire",
        "options": [
          "Plate",
          "Fire",
          "Come and eat",
          "The food is cooked"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Assiette",
          "Feu",
          "Venez manger",
          "Le repas est cuit"
        ],
        "explain": "\"Moto\" = Fire.",
        "explainFr": "« Moto » = Feu."
      },
      {
        "id": "ny-k3a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Chakudya chapsa\" mean?",
        "questionFr": "Que veut dire « Chakudya chapsa » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Kitchen",
          "Firewood",
          "Come and eat",
          "The food is cooked"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Cuisine",
          "Bois de chauffe",
          "Venez manger",
          "Le repas est cuit"
        ],
        "explain": "\"Chapsa\" = it is cooked, done.",
        "explainFr": "« Chapsa » = c'est cuit."
      },
      {
        "id": "ny-k3a3-q10",
        "type": "multiple-choice",
        "question": "Do what Kondwani asks: \"Ndibweretsereni madzi.\"",
        "questionFr": "Fais ce que demande Kondwani : « Ndibweretsereni madzi. »",
        "correctAnswer": "Bring water",
        "options": [
          "Bring the firewood",
          "Bring water",
          "Bring the plates",
          "Sit down"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Apporte le bois",
          "Apporte de l'eau",
          "Apporte les assiettes",
          "Assieds-toi"
        ],
        "explain": "\"Madzi\" = water.",
        "explainFr": "« Madzi » = eau.",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni madzi.",
          "npc": "ugo"
        }
      },
      {
        "id": "ny-k3a3-q11",
        "type": "multiple-choice",
        "question": "What does \"Bwerani tidye\" mean?",
        "questionFr": "Que veut dire « Bwerani tidye » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "The food is cooked",
          "Fire",
          "Come and eat",
          "Kitchen"
        ],
        "correctAnswerFr": "Venez manger",
        "optionsFr": [
          "Le repas est cuit",
          "Feu",
          "Venez manger",
          "Cuisine"
        ],
        "explain": "\"Bwerani tidye\" = come, let us eat: the call to every meal.",
        "explainFr": "« Bwerani tidye » = venez, mangeons : l'appel à chaque repas."
      },
      {
        "id": "ny-k3a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Chichewa?",
        "questionFr": "Comment dit-on « Cuisine » en chichewa ?",
        "correctAnswer": "Khitchini",
        "options": [
          "Khitchini",
          "Mchere",
          "Mbale",
          "Moto"
        ],
        "explain": "\"Khitchini\" = Kitchen.",
        "explainFr": "« Khitchini » = Cuisine."
      },
      {
        "id": "ny-k3a3-q13",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Ndibweretsereni mbale.\"",
        "questionFr": "Fais ce que demande Chikondi : « Ndibweretsereni mbale. »",
        "correctAnswer": "Bring the plates",
        "options": [
          "Bring the salt",
          "Bring water",
          "Bring the plates",
          "Bring the food"
        ],
        "correctAnswerFr": "Apporte les assiettes",
        "optionsFr": [
          "Apporte le sel",
          "Apporte de l'eau",
          "Apporte les assiettes",
          "Apporte la nourriture"
        ],
        "explain": "\"Mbale\" = plate.",
        "explainFr": "« Mbale » = assiette.",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni mbale.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Chichewa?",
        "questionFr": "Comment dit-on « Feu » en chichewa ?",
        "correctAnswer": "Moto",
        "options": [
          "Moto",
          "Bwerani tidye",
          "Chakudya chapsa",
          "Mbale"
        ],
        "explain": "\"Moto\" = Fire.",
        "explainFr": "« Moto » = Feu."
      },
      {
        "id": "ny-k3a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Chichewa?",
        "questionFr": "Comment dit-on « Sel » en chichewa ?",
        "correctAnswer": "Mchere",
        "options": [
          "Chakudya chapsa",
          "Mbale",
          "Khitchini",
          "Mchere"
        ],
        "explain": "\"Mchere\" = Salt.",
        "explainFr": "« Mchere » = Sel."
      },
      {
        "id": "ny-k3a3-q16",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Chakudya chapsa. Bweretsani.\"",
        "questionFr": "Fais ce que demande Chikondi : « Chakudya chapsa. Bweretsani. »",
        "correctAnswer": "Bring the food",
        "options": [
          "Bring the firewood",
          "Bring the pepper",
          "Bring the plates",
          "Bring the food"
        ],
        "correctAnswerFr": "Apporte la nourriture",
        "optionsFr": [
          "Apporte le bois",
          "Apporte le piment",
          "Apporte les assiettes",
          "Apporte la nourriture"
        ],
        "explain": "\"Chakudya chapsa\" = the food is cooked; \"bweretsani\" = bring it.",
        "explainFr": "« Chakudya chapsa » = le repas est cuit ; « bweretsani » = apportez-le.",
        "act": {
          "scene": "kitchen",
          "line": "Chakudya chapsa. Bweretsani.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Chichewa?",
        "questionFr": "Comment dit-on « Bois de chauffe » en chichewa ?",
        "correctAnswer": "Nkhuni",
        "options": [
          "Mbale",
          "Chakudya chapsa",
          "Nkhuni",
          "Khitchini"
        ],
        "explain": "\"Nkhuni\" = Firewood.",
        "explainFr": "« Nkhuni » = Bois de chauffe."
      },
      {
        "id": "ny-k3a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Chichewa?",
        "questionFr": "Comment dit-on « Assiette » en chichewa ?",
        "correctAnswer": "Mbale",
        "options": [
          "Bwerani tidye",
          "Chakudya chapsa",
          "Nkhuni",
          "Mbale"
        ],
        "explain": "\"Mbale\" = Plate.",
        "explainFr": "« Mbale » = Assiette."
      },
      {
        "id": "ny-k3a3-q19",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Bwerani tidye! Tengani, khalani pansi.\"",
        "questionFr": "Fais ce que demande Chikondi : « Bwerani tidye! Tengani, khalani pansi. »",
        "correctAnswer": "Take the food and sit",
        "options": [
          "Bring water",
          "Take the food and sit",
          "Sit down",
          "Stand up"
        ],
        "correctAnswerFr": "Prends la nourriture et assieds-toi",
        "optionsFr": [
          "Apporte de l'eau",
          "Prends la nourriture et assieds-toi",
          "Assieds-toi",
          "Lève-toi"
        ],
        "explain": "\"Bwerani tidye\" = come and eat; \"tengani, khalani pansi\" = take it and sit.",
        "explainFr": "« Bwerani tidye » = venez manger ; « tengani, khalani pansi » = prenez-le et asseyez-vous.",
        "act": {
          "scene": "kitchen",
          "line": "Bwerani tidye! Tengani, khalani pansi.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"The food is cooked\" in Chichewa?",
        "questionFr": "Comment dit-on « Le repas est cuit » en chichewa ?",
        "correctAnswer": "Chakudya chapsa",
        "options": [
          "Bwerani tidye",
          "Chakudya chapsa",
          "Mbale",
          "Khitchini"
        ],
        "explain": "\"Chapsa\" = it is cooked, done.",
        "explainFr": "« Chapsa » = c'est cuit."
      }
    ]
  },
  {
    "id": "ny-k3a-4",
    "stageId": "chichewa-stage-3",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Kuwerenga: counting to ten",
    "titleFr": "Kuwerenga : compter jusqu'à dix",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3a4-q1",
        "type": "multiple-choice",
        "question": "What does \"Zisanu ndi imodzi\" mean?",
        "questionFr": "Que veut dire « Zisanu ndi imodzi » ?",
        "correctAnswer": "Six",
        "options": [
          "Seven",
          "Six",
          "Nine",
          "Eight"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Sept",
          "Six",
          "Neuf",
          "Huit"
        ],
        "explain": "\"Zisanu ndi imodzi\" = five and one: six.",
        "explainFr": "« Zisanu ndi imodzi » = cinq et un : six."
      },
      {
        "id": "ny-k3a4-q2",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndipatseni nthochi ziwiri.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndipatseni nthochi ziwiri. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Nthochi ziwiri = two bananas. Six to nine are \"five and ...\": zisanu ndi imodzi = 6.",
        "explainFr": "Nthochi ziwiri = deux bananes. De six à neuf on dit « cinq et ... » : zisanu ndi imodzi = 6.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni nthochi ziwiri.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Zisanu ndi ziwiri\" mean?",
        "questionFr": "Que veut dire « Zisanu ndi ziwiri » ?",
        "correctAnswer": "Seven",
        "options": [
          "Nine",
          "Six",
          "Count, read (polite)",
          "Seven"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Neuf",
          "Six",
          "Comptez, lisez",
          "Sept"
        ],
        "explain": "\"Zisanu ndi ziwiri\" = Seven.",
        "explainFr": "« Zisanu ndi ziwiri » = Sept."
      },
      {
        "id": "ny-k3a4-q4",
        "type": "multiple-choice",
        "question": "What does \"Zisanu ndi zitatu\" mean?",
        "questionFr": "Que veut dire « Zisanu ndi zitatu » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eight",
          "Seven",
          "Count, read (polite)",
          "Six"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Huit",
          "Sept",
          "Comptez, lisez",
          "Six"
        ],
        "explain": "\"Zisanu ndi zitatu\" = Eight.",
        "explainFr": "« Zisanu ndi zitatu » = Huit."
      },
      {
        "id": "ny-k3a4-q5",
        "type": "multiple-choice",
        "question": "Agogo Banda asks: \"Nthochi zitatu, chonde.\" Give the right number.",
        "questionFr": "Agogo Banda demande : « Nthochi zitatu, chonde. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three bananas.",
        "explainFr": "Trois bananes.",
        "act": {
          "scene": "food",
          "line": "Nthochi zitatu, chonde.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Zisanu ndi zinayi\" mean?",
        "questionFr": "Que veut dire « Zisanu ndi zinayi » ?",
        "correctAnswer": "Nine",
        "options": [
          "Nine",
          "Six",
          "Seven",
          "Eight"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Neuf",
          "Six",
          "Sept",
          "Huit"
        ],
        "explain": "\"Zisanu ndi zinayi\" = Nine.",
        "explainFr": "« Zisanu ndi zinayi » = Neuf."
      },
      {
        "id": "ny-k3a4-q7",
        "type": "multiple-choice",
        "question": "What does \"Khumi\" mean?",
        "questionFr": "Que veut dire « Khumi » ?",
        "correctAnswer": "Ten",
        "options": [
          "Eight",
          "Nine",
          "Ten",
          "Six"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Huit",
          "Neuf",
          "Dix",
          "Six"
        ],
        "explain": "\"Khumi\" = Ten.",
        "explainFr": "« Khumi » = Dix."
      },
      {
        "id": "ny-k3a4-q8",
        "type": "multiple-choice",
        "question": "Kondwani asks: \"Ndikufuna nthochi zinayi.\" Give the right number.",
        "questionFr": "Kondwani demande : « Ndikufuna nthochi zinayi. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Zinayi\" = four.",
        "explainFr": "« Zinayi » = quatre.",
        "act": {
          "scene": "food",
          "line": "Ndikufuna nthochi zinayi.",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Werengani\" mean?",
        "questionFr": "Que veut dire « Werengani » ?",
        "correctAnswer": "Count, read (polite)",
        "options": [
          "Six",
          "Count, read (polite)",
          "Eight",
          "Ten"
        ],
        "correctAnswerFr": "Comptez, lisez",
        "optionsFr": [
          "Six",
          "Comptez, lisez",
          "Huit",
          "Dix"
        ],
        "explain": "\"Kuwerenga\" = to count, and to read.",
        "explainFr": "« Kuwerenga » = compter, et lire."
      },
      {
        "id": "ny-k3a4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Count, read (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Comptez, lisez » en chichewa ?",
        "correctAnswer": "Werengani",
        "options": [
          "Zisanu ndi zinayi",
          "Zisanu ndi ziwiri",
          "Werengani",
          "Zisanu ndi imodzi"
        ],
        "explain": "\"Kuwerenga\" = to count, and to read.",
        "explainFr": "« Kuwerenga » = compter, et lire."
      },
      {
        "id": "ny-k3a4-q11",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndibweretsereni mbale zisanu.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndibweretsereni mbale zisanu. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Five plates for the family dinner: mbale zisanu.",
        "explainFr": "Cinq assiettes pour le dîner : mbale zisanu.",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni mbale zisanu.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ny-k3a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Chichewa?",
        "questionFr": "Comment dit-on « Six » en chichewa ?",
        "correctAnswer": "Zisanu ndi imodzi",
        "options": [
          "Zisanu ndi ziwiri",
          "Werengani",
          "Zisanu ndi imodzi",
          "Zisanu ndi zitatu"
        ],
        "explain": "\"Zisanu ndi imodzi\" = five and one: six.",
        "explainFr": "« Zisanu ndi imodzi » = cinq et un : six."
      },
      {
        "id": "ny-k3a4-q13",
        "type": "type-answer",
        "question": "Type \"Six\" in Chichewa",
        "questionFr": "Écris « Six » en chichewa",
        "correctAnswer": "Zisanu ndi imodzi",
        "explain": "\"Zisanu ndi imodzi\" = five and one: six.",
        "explainFr": "« Zisanu ndi imodzi » = cinq et un : six."
      },
      {
        "id": "ny-k3a4-q14",
        "type": "multiple-choice",
        "question": "Agogo Banda asks: \"Ndipatseni nthochi zisanu ndi imodzi.\" Give the right number.",
        "questionFr": "Agogo Banda demande : « Ndipatseni nthochi zisanu ndi imodzi. » Donne le bon nombre.",
        "correctAnswer": "6",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "explain": "\"Zisanu ndi imodzi\" = five and one: six.",
        "explainFr": "« Zisanu ndi imodzi » = cinq et un : six.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni nthochi zisanu ndi imodzi.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Chichewa?",
        "questionFr": "Comment dit-on « Sept » en chichewa ?",
        "correctAnswer": "Zisanu ndi ziwiri",
        "options": [
          "Zisanu ndi zinayi",
          "Werengani",
          "Zisanu ndi ziwiri",
          "Zisanu ndi zitatu"
        ],
        "explain": "\"Zisanu ndi ziwiri\" = Seven.",
        "explainFr": "« Zisanu ndi ziwiri » = Sept."
      },
      {
        "id": "ny-k3a4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Chichewa?",
        "questionFr": "Comment dit-on « Huit » en chichewa ?",
        "correctAnswer": "Zisanu ndi zitatu",
        "options": [
          "Zisanu ndi ziwiri",
          "Werengani",
          "Zisanu ndi zitatu",
          "Zisanu ndi zinayi"
        ],
        "explain": "\"Zisanu ndi zitatu\" = Eight.",
        "explainFr": "« Zisanu ndi zitatu » = Huit."
      },
      {
        "id": "ny-k3a4-q17",
        "type": "multiple-choice",
        "question": "Kondwani asks: \"Nthochi zisanu ndi ziwiri, mwana wanga!\" Give the right number.",
        "questionFr": "Kondwani demande : « Nthochi zisanu ndi ziwiri, mwana wanga! » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "\"Zisanu ndi ziwiri\" = five and two: seven.",
        "explainFr": "« Zisanu ndi ziwiri » = cinq et deux : sept.",
        "act": {
          "scene": "food",
          "line": "Nthochi zisanu ndi ziwiri, mwana wanga!",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Chichewa?",
        "questionFr": "Comment dit-on « Neuf » en chichewa ?",
        "correctAnswer": "Zisanu ndi zinayi",
        "options": [
          "Zisanu ndi zitatu",
          "Zisanu ndi zinayi",
          "Zisanu ndi ziwiri",
          "Zisanu ndi imodzi"
        ],
        "explain": "\"Zisanu ndi zinayi\" = Nine.",
        "explainFr": "« Zisanu ndi zinayi » = Neuf."
      },
      {
        "id": "ny-k3a4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Chichewa?",
        "questionFr": "Comment dit-on « Dix » en chichewa ?",
        "correctAnswer": "Khumi",
        "options": [
          "Zisanu ndi imodzi",
          "Khumi",
          "Werengani",
          "Zisanu ndi zinayi"
        ],
        "explain": "\"Khumi\" = Ten.",
        "explainFr": "« Khumi » = Dix."
      },
      {
        "id": "ny-k3a4-q20",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Nthochi khumi, chonde.\" Give the right number.",
        "questionFr": "Chikondi demande : « Nthochi khumi, chonde. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Khumi\" = ten. You can count to ten!",
        "explainFr": "« Khumi » = dix. Tu sais compter jusqu'à dix !",
        "act": {
          "scene": "food",
          "line": "Nthochi khumi, chonde.",
          "npc": "woman",
          "count": "plantain"
        }
      }
    ]
  },
  {
    "id": "ny-k3a-5",
    "stageId": "chichewa-stage-3",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the school chest",
    "titleFr": "Révision : le coffre de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3a5-q1",
        "type": "multiple-choice",
        "question": "What does \"Tsabola\" mean?",
        "questionFr": "Que veut dire « Tsabola » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Pepper",
          "Money",
          "Banana",
          "How much is it?"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Piment",
          "Argent",
          "Banane",
          "Combien ça coûte ?"
        ],
        "explain": "\"Tsabola\" = Pepper.",
        "explainFr": "« Tsabola » = Piment."
      },
      {
        "id": "ny-k3a5-q2",
        "type": "multiple-choice",
        "question": "What does \"Khitchini\" mean?",
        "questionFr": "Que veut dire « Khitchini » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Salt",
          "Fire",
          "Kitchen",
          "Plate"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Sel",
          "Feu",
          "Cuisine",
          "Assiette"
        ],
        "explain": "\"Khitchini\" = Kitchen.",
        "explainFr": "« Khitchini » = Cuisine."
      },
      {
        "id": "ny-k3a5-q3",
        "type": "multiple-choice",
        "question": "Do what Agogo Banda asks: \"Ndipatseni mbatata, mwana wanga.\"",
        "questionFr": "Fais ce que demande Agogo Banda : « Ndipatseni mbatata, mwana wanga. »",
        "correctAnswer": "Give the yam",
        "options": [
          "Give the pepper",
          "Give the plantain",
          "Give the yam",
          "Take the money"
        ],
        "correctAnswerFr": "Donne l'igname",
        "optionsFr": [
          "Donne le piment",
          "Donne la banane plantain",
          "Donne l'igname",
          "Prends l'argent"
        ],
        "explain": "\"Mbatata\" = sweet potato (the big root on the stall).",
        "explainFr": "« Mbatata » = patate douce.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni mbatata, mwana wanga.",
          "npc": "elder"
        }
      },
      {
        "id": "ny-k3a5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Count, read (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Comptez, lisez » en chichewa ?",
        "correctAnswer": "Werengani",
        "options": [
          "Zisanu ndi zinayi",
          "Zisanu ndi ziwiri",
          "Werengani",
          "Zisanu ndi imodzi"
        ],
        "explain": "\"Kuwerenga\" = to count, and to read.",
        "explainFr": "« Kuwerenga » = compter, et lire."
      },
      {
        "id": "ny-k3a5-q5",
        "type": "multiple-choice",
        "question": "What does \"Khumi\" mean?",
        "questionFr": "Que veut dire « Khumi » ?",
        "correctAnswer": "Ten",
        "options": [
          "Eight",
          "Nine",
          "Ten",
          "Six"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Huit",
          "Neuf",
          "Dix",
          "Six"
        ],
        "explain": "\"Khumi\" = Ten.",
        "explainFr": "« Khumi » = Dix."
      },
      {
        "id": "ny-k3a5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Chichewa?",
        "questionFr": "Comment dit-on « Enseignant(e) » en chichewa ?",
        "correctAnswer": "Mphunzitsi",
        "options": [
          "Buku",
          "Chikwama",
          "Choko",
          "Mphunzitsi"
        ],
        "explain": "\"Mphunzitsi\" = teacher: from kuphunzitsa = to teach. Pupils say \"aphunzitsi\" to show respect.",
        "explainFr": "« Mphunzitsi » = enseignant : de kuphunzitsa = enseigner. Les élèves disent « aphunzitsi » par respect."
      },
      {
        "id": "ny-k3a5-q7",
        "type": "multiple-choice",
        "question": "What does \"Chikwama\" mean?",
        "questionFr": "Que veut dire « Chikwama » ?",
        "correctAnswer": "Bag",
        "options": [
          "Teacher",
          "Board",
          "Bag",
          "Class, classroom"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Enseignant(e)",
          "Tableau",
          "Sac",
          "Classe"
        ],
        "explain": "\"Chikwama\" = Bag.",
        "explainFr": "« Chikwama » = Sac."
      },
      {
        "id": "ny-k3a5-q8",
        "type": "multiple-choice",
        "question": "What does \"Chakudya chapsa\" mean?",
        "questionFr": "Que veut dire « Chakudya chapsa » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Kitchen",
          "Firewood",
          "Come and eat",
          "The food is cooked"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Cuisine",
          "Bois de chauffe",
          "Venez manger",
          "Le repas est cuit"
        ],
        "explain": "\"Chapsa\" = it is cooked, done.",
        "explainFr": "« Chapsa » = c'est cuit."
      },
      {
        "id": "ny-k3a5-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Imirirani!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Imirirani! »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Class starts: \"Imirirani!\" = stand up (all of you). Tap yourself.",
        "explainFr": "La classe commence : « Imirirani ! » = levez-vous. Touche-toi.",
        "act": {
          "scene": "school",
          "line": "Imirirani!"
        }
      },
      {
        "id": "ny-k3a5-q10",
        "type": "multiple-choice",
        "question": "What does \"Bolodi\" mean?",
        "questionFr": "Que veut dire « Bolodi » ?",
        "correctAnswer": "Board",
        "options": [
          "Board",
          "Class, classroom",
          "Chalk",
          "Bag"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "Tableau",
          "Classe",
          "Craie",
          "Sac"
        ],
        "explain": "\"Bolodi\" = Board.",
        "explainFr": "« Bolodi » = Tableau."
      },
      {
        "id": "ny-k3a5-q11",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Ndibweretsereni mbale.\"",
        "questionFr": "Fais ce que demande Chikondi : « Ndibweretsereni mbale. »",
        "correctAnswer": "Bring the plates",
        "options": [
          "Bring the salt",
          "Bring water",
          "Bring the plates",
          "Bring the food"
        ],
        "correctAnswerFr": "Apporte les assiettes",
        "optionsFr": [
          "Apporte le sel",
          "Apporte de l'eau",
          "Apporte les assiettes",
          "Apporte la nourriture"
        ],
        "explain": "\"Mbale\" = plate.",
        "explainFr": "« Mbale » = assiette.",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni mbale.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3a5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Chichewa?",
        "questionFr": "Comment dit-on « Dix » en chichewa ?",
        "correctAnswer": "Khumi",
        "options": [
          "Zisanu ndi imodzi",
          "Khumi",
          "Werengani",
          "Zisanu ndi zinayi"
        ],
        "explain": "\"Khumi\" = Ten.",
        "explainFr": "« Khumi » = Dix."
      },
      {
        "id": "ny-k3a5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Chichewa?",
        "questionFr": "Comment dit-on « Maïs » en chichewa ?",
        "correctAnswer": "Chimanga",
        "options": [
          "Chakudya",
          "Ndalama",
          "Chimanga",
          "Nthochi"
        ],
        "explain": "\"Chimanga\" = maize: the flour makes nsima, and roasted cobs are a roadside snack.",
        "explainFr": "« Chimanga » = maïs : sa farine fait la nsima, et grillé c'est un en-cas."
      },
      {
        "id": "ny-k3a5-q14",
        "type": "multiple-choice",
        "question": "What does \"Moto\" mean?",
        "questionFr": "Que veut dire « Moto » ?",
        "correctAnswer": "Fire",
        "options": [
          "Plate",
          "Fire",
          "Come and eat",
          "The food is cooked"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Assiette",
          "Feu",
          "Venez manger",
          "Le repas est cuit"
        ],
        "explain": "\"Moto\" = Fire.",
        "explainFr": "« Moto » = Feu."
      },
      {
        "id": "ny-k3a5-q15",
        "type": "multiple-choice",
        "question": "What does \"Ndi zingati?\" mean?",
        "questionFr": "Que veut dire « Ndi zingati? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Banana",
          "Money",
          "Corn, maize",
          "How much is it?"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Banane",
          "Argent",
          "Maïs",
          "Combien ça coûte ?"
        ],
        "explain": "\"Ndi zingati?\" = it is how many? How much?",
        "explainFr": "« Ndi zingati ? » = c'est combien ?"
      },
      {
        "id": "ny-k3a5-q16",
        "type": "multiple-choice",
        "question": "What does \"Choko\" mean?",
        "questionFr": "Que veut dire « Choko » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Chalk",
          "Board",
          "Class, classroom",
          "Book"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Craie",
          "Tableau",
          "Classe",
          "Livre"
        ],
        "explain": "\"Choko\" = Chalk.",
        "explainFr": "« Choko » = Craie."
      },
      {
        "id": "ny-k3a5-q17",
        "type": "multiple-choice",
        "question": "Kondwani asks: \"Nthochi zisanu ndi ziwiri, mwana wanga!\" Give the right number.",
        "questionFr": "Kondwani demande : « Nthochi zisanu ndi ziwiri, mwana wanga! » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "\"Zisanu ndi ziwiri\" = five and two: seven.",
        "explainFr": "« Zisanu ndi ziwiri » = cinq et deux : sept.",
        "act": {
          "scene": "food",
          "line": "Nthochi zisanu ndi ziwiri, mwana wanga!",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3a5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Chichewa?",
        "questionFr": "Comment dit-on « Assiette » en chichewa ?",
        "correctAnswer": "Mbale",
        "options": [
          "Bwerani tidye",
          "Chakudya chapsa",
          "Nkhuni",
          "Mbale"
        ],
        "explain": "\"Mbale\" = Plate.",
        "explainFr": "« Mbale » = Assiette."
      },
      {
        "id": "ny-k3a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Pepper\" in Chichewa?",
        "questionFr": "Comment dit-on « Piment » en chichewa ?",
        "correctAnswer": "Tsabola",
        "options": [
          "Nthochi",
          "Chimanga",
          "Tsabola",
          "Ndi zingati?"
        ],
        "explain": "\"Tsabola\" = Pepper.",
        "explainFr": "« Tsabola » = Piment."
      },
      {
        "id": "ny-k3a5-q20",
        "type": "multiple-choice",
        "question": "What does \"Zisanu ndi zitatu\" mean?",
        "questionFr": "Que veut dire « Zisanu ndi zitatu » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eight",
          "Seven",
          "Count, read (polite)",
          "Six"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Huit",
          "Sept",
          "Comptez, lisez",
          "Six"
        ],
        "explain": "\"Zisanu ndi zitatu\" = Eight.",
        "explainFr": "« Zisanu ndi zitatu » = Huit."
      }
    ]
  },
  {
    "id": "ny-k3a-6",
    "stageId": "chichewa-stage-3",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "School, stall and home: a full day",
    "titleFr": "L'école, l'étal et la maison : une journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3a6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Imirirani! Mwadzuka bwanji!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Imirirani! Mwadzuka bwanji! »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Morning at school: stand up for the teacher.",
        "explainFr": "Le matin à l'école : lève-toi pour l'enseignant.",
        "act": {
          "scene": "school",
          "line": "Imirirani! Mwadzuka bwanji!"
        }
      },
      {
        "id": "ny-k3a6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Chichewa?",
        "questionFr": "Comment dit-on « Assiette » en chichewa ?",
        "correctAnswer": "Mbale",
        "options": [
          "Bwerani tidye",
          "Chakudya chapsa",
          "Nkhuni",
          "Mbale"
        ],
        "explain": "\"Mbale\" = Plate.",
        "explainFr": "« Mbale » = Assiette."
      },
      {
        "id": "ny-k3a6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Pepper\" in Chichewa?",
        "questionFr": "Comment dit-on « Piment » en chichewa ?",
        "correctAnswer": "Tsabola",
        "options": [
          "Nthochi",
          "Chimanga",
          "Tsabola",
          "Ndi zingati?"
        ],
        "explain": "\"Tsabola\" = Pepper.",
        "explainFr": "« Tsabola » = Piment."
      },
      {
        "id": "ny-k3a6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Tsegula buku lako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Tsegula buku lako. »",
        "correctAnswer": "Open your book",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Ouvre ton livre",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Open your book.",
        "explainFr": "Ouvre ton livre.",
        "act": {
          "scene": "school",
          "line": "Tsegula buku lako."
        }
      },
      {
        "id": "ny-k3a6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Count, read (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Comptez, lisez » en chichewa ?",
        "correctAnswer": "Werengani",
        "options": [
          "Zisanu ndi zinayi",
          "Zisanu ndi ziwiri",
          "Werengani",
          "Zisanu ndi imodzi"
        ],
        "explain": "\"Kuwerenga\" = to count, and to read.",
        "explainFr": "« Kuwerenga » = compter, et lire."
      },
      {
        "id": "ny-k3a6-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndi zingati?\" mean?",
        "questionFr": "Que veut dire « Ndi zingati? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Banana",
          "Money",
          "Corn, maize",
          "How much is it?"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Banane",
          "Argent",
          "Maïs",
          "Combien ça coûte ?"
        ],
        "explain": "\"Ndi zingati?\" = it is how many? How much?",
        "explainFr": "« Ndi zingati ? » = c'est combien ?"
      },
      {
        "id": "ny-k3a6-q7",
        "type": "multiple-choice",
        "question": "Do what Kondwani asks: \"Ndipatseni chimanga.\"",
        "questionFr": "Fais ce que demande Kondwani : « Ndipatseni chimanga. »",
        "correctAnswer": "Give the corn",
        "options": [
          "Give the corn",
          "Give the pepper",
          "Give the plantain",
          "Give the yam"
        ],
        "correctAnswerFr": "Donne le maïs",
        "optionsFr": [
          "Donne le maïs",
          "Donne le piment",
          "Donne la banane plantain",
          "Donne l'igname"
        ],
        "explain": "After school, at Chikondi's stall.",
        "explainFr": "Après l'école, à l'étal de Chikondi.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni chimanga.",
          "npc": "ugo"
        }
      },
      {
        "id": "ny-k3a6-q8",
        "type": "multiple-choice",
        "question": "What does \"Chakudya\" mean?",
        "questionFr": "Que veut dire « Chakudya » ?",
        "correctAnswer": "Food",
        "options": [
          "Banana",
          "Money",
          "How much is it?",
          "Food"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Banane",
          "Argent",
          "Combien ça coûte ?",
          "Nourriture"
        ],
        "explain": "\"Chakudya\" = Food.",
        "explainFr": "« Chakudya » = Nourriture."
      },
      {
        "id": "ny-k3a6-q9",
        "type": "multiple-choice",
        "question": "What does \"Mbale\" mean?",
        "questionFr": "Que veut dire « Mbale » ?",
        "correctAnswer": "Plate",
        "options": [
          "Come and eat",
          "Plate",
          "Firewood",
          "Kitchen"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Venez manger",
          "Assiette",
          "Bois de chauffe",
          "Cuisine"
        ],
        "explain": "\"Mbale\" = Plate.",
        "explainFr": "« Mbale » = Assiette."
      },
      {
        "id": "ny-k3a6-q10",
        "type": "multiple-choice",
        "question": "Do what Kondwani asks: \"Landirani ndalama.\"",
        "questionFr": "Fais ce que demande Kondwani : « Landirani ndalama. »",
        "correctAnswer": "Take the money",
        "options": [
          "Give the corn",
          "Give the pepper",
          "Give the yam",
          "Take the money"
        ],
        "correctAnswerFr": "Prends l'argent",
        "optionsFr": [
          "Donne le maïs",
          "Donne le piment",
          "Donne l'igname",
          "Prends l'argent"
        ],
        "explain": "Take the money.",
        "explainFr": "Prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Landirani ndalama.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "ny-k3a6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Banana\" in Chichewa?",
        "questionFr": "Comment dit-on « Banane » en chichewa ?",
        "correctAnswer": "Nthochi",
        "options": [
          "Nthochi",
          "Kugulitsa",
          "Ndi zingati?",
          "Chakudya"
        ],
        "explain": "\"Nthochi\" = Banana.",
        "explainFr": "« Nthochi » = Banane."
      },
      {
        "id": "ny-k3a6-q12",
        "type": "multiple-choice",
        "question": "Agogo Banda asks: \"Ndipatseni nthochi zitatu.\" Give the right number.",
        "questionFr": "Agogo Banda demande : « Ndipatseni nthochi zitatu. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three bananas.",
        "explainFr": "Trois bananes.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni nthochi zitatu.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3a6-q13",
        "type": "multiple-choice",
        "question": "What does \"Ndalama\" mean?",
        "questionFr": "Que veut dire « Ndalama » ?",
        "correctAnswer": "Money",
        "options": [
          "Corn, maize",
          "Money",
          "To sell",
          "Food"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Maïs",
          "Argent",
          "Vendre",
          "Nourriture"
        ],
        "explain": "\"Ndalama\" = Money.",
        "explainFr": "« Ndalama » = Argent."
      },
      {
        "id": "ny-k3a6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Chichewa?",
        "questionFr": "Comment dit-on « Nourriture » en chichewa ?",
        "correctAnswer": "Chakudya",
        "options": [
          "Chakudya",
          "Nthochi",
          "Ndi zingati?",
          "Chimanga"
        ],
        "explain": "\"Chakudya\" = Food.",
        "explainFr": "« Chakudya » = Nourriture."
      },
      {
        "id": "ny-k3a6-q15",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Ndibweretsereni nkhuni.\"",
        "questionFr": "Fais ce que demande Chikondi : « Ndibweretsereni nkhuni. »",
        "correctAnswer": "Bring the firewood",
        "options": [
          "Bring the firewood",
          "Bring the salt",
          "Bring water",
          "Bring the plates"
        ],
        "correctAnswerFr": "Apporte le bois",
        "optionsFr": [
          "Apporte le bois",
          "Apporte le sel",
          "Apporte de l'eau",
          "Apporte les assiettes"
        ],
        "explain": "Home: the fire needs firewood.",
        "explainFr": "À la maison : le feu a besoin de bois.",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni nkhuni.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3a6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Chichewa?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en chichewa ?",
        "correctAnswer": "Ndi zingati?",
        "options": [
          "Ndalama",
          "Ndi zingati?",
          "Nthochi",
          "Chimanga"
        ],
        "explain": "\"Ndi zingati?\" = it is how many? How much?",
        "explainFr": "« Ndi zingati ? » = c'est combien ?"
      },
      {
        "id": "ny-k3a6-q17",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Tili anthu anayi. Ndibweretsereni mbale zinayi.\" Give the right number.",
        "questionFr": "Chikondi demande : « Tili anthu anayi. Ndibweretsereni mbale zinayi. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Tili anthu anayi\" = we are four people.",
        "explainFr": "« Tili anthu anayi » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Tili anthu anayi. Ndibweretsereni mbale zinayi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ny-k3a6-q18",
        "type": "multiple-choice",
        "question": "What does \"Bwerani tidye\" mean?",
        "questionFr": "Que veut dire « Bwerani tidye » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "The food is cooked",
          "Fire",
          "Come and eat",
          "Kitchen"
        ],
        "correctAnswerFr": "Venez manger",
        "optionsFr": [
          "Le repas est cuit",
          "Feu",
          "Venez manger",
          "Cuisine"
        ],
        "explain": "\"Bwerani tidye\" = come, let us eat: the call to every meal.",
        "explainFr": "« Bwerani tidye » = venez, mangeons : l'appel à chaque repas."
      },
      {
        "id": "ny-k3a6-q19",
        "type": "multiple-choice",
        "question": "What does \"Zisanu ndi zinayi\" mean?",
        "questionFr": "Que veut dire « Zisanu ndi zinayi » ?",
        "correctAnswer": "Nine",
        "options": [
          "Nine",
          "Six",
          "Seven",
          "Eight"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Neuf",
          "Six",
          "Sept",
          "Huit"
        ],
        "explain": "\"Zisanu ndi zinayi\" = Nine.",
        "explainFr": "« Zisanu ndi zinayi » = Neuf."
      },
      {
        "id": "ny-k3a6-q20",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Bwerani tidye! Tengani, khalani pansi.\"",
        "questionFr": "Fais ce que demande Chikondi : « Bwerani tidye! Tengani, khalani pansi. »",
        "correctAnswer": "Take the food and sit",
        "options": [
          "Bring water",
          "Take the food and sit",
          "Sit down",
          "Stand up"
        ],
        "correctAnswerFr": "Prends la nourriture et assieds-toi",
        "optionsFr": [
          "Apporte de l'eau",
          "Prends la nourriture et assieds-toi",
          "Assieds-toi",
          "Lève-toi"
        ],
        "explain": "Dinner: come and eat!",
        "explainFr": "Le dîner : venez manger !",
        "act": {
          "scene": "kitchen",
          "line": "Bwerani tidye! Tengani, khalani pansi.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "ny-k3a-7",
    "stageId": "chichewa-stage-3",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The school test",
    "titleFr": "L'épreuve de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3a7-q1",
        "type": "multiple-choice",
        "question": "The school test. The teacher: \"Werengani kuyambira imodzi mpaka khumi.\" What must you do?",
        "questionFr": "L'épreuve de l'école. L'enseignant : « Werengani kuyambira imodzi mpaka khumi. » Que dois-tu faire ?",
        "correctAnswer": "Count from one to ten",
        "options": [
          "Count from one to ten",
          "Write your name",
          "Go home",
          "Sit down"
        ],
        "correctAnswerFr": "Compter de un à dix",
        "optionsFr": [
          "Compter de un à dix",
          "Écrire ton nom",
          "Rentrer",
          "T'asseoir"
        ],
        "explain": "\"Werengani\" = count, \"kuyambira ... mpaka\" = from ... to.",
        "explainFr": "« Werengani » = comptez, « kuyambira ... mpaka » = de ... à.",
        "talk": {
          "who": "elder",
          "line": "Werengani kuyambira imodzi mpaka khumi.",
          "reply": "Zabwino!"
        }
      },
      {
        "id": "ny-k3a7-m1",
        "type": "multiple-choice",
        "question": "What does \"Khitchini\" mean?",
        "questionFr": "Que veut dire « Khitchini » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Salt",
          "Fire",
          "Kitchen",
          "Plate"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Sel",
          "Feu",
          "Cuisine",
          "Assiette"
        ],
        "explain": "\"Khitchini\" = Kitchen.",
        "explainFr": "« Khitchini » = Cuisine."
      },
      {
        "id": "ny-k3a7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Chichewa?",
        "questionFr": "Comment dit-on « Élève » en chichewa ?",
        "correctAnswer": "Wophunzira",
        "options": [
          "Mphunzitsi",
          "Bolodi",
          "Wophunzira",
          "Chikwama"
        ],
        "explain": "\"Wophunzira\" = student: from kuphunzira = to learn.",
        "explainFr": "« Wophunzira » = élève : de kuphunzira = apprendre."
      },
      {
        "id": "ny-k3a7-m3",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Bwerani tidye! Tengani, khalani pansi.\"",
        "questionFr": "Fais ce que demande Chikondi : « Bwerani tidye! Tengani, khalani pansi. »",
        "correctAnswer": "Take the food and sit",
        "options": [
          "Bring water",
          "Take the food and sit",
          "Sit down",
          "Stand up"
        ],
        "correctAnswerFr": "Prends la nourriture et assieds-toi",
        "optionsFr": [
          "Apporte de l'eau",
          "Prends la nourriture et assieds-toi",
          "Assieds-toi",
          "Lève-toi"
        ],
        "explain": "Dinner: come and eat!",
        "explainFr": "Le dîner : venez manger !",
        "act": {
          "scene": "kitchen",
          "line": "Bwerani tidye! Tengani, khalani pansi.",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3a7-m4",
        "type": "multiple-choice",
        "question": "What does \"Buku\" mean?",
        "questionFr": "Que veut dire « Buku » ?",
        "correctAnswer": "Book",
        "options": [
          "Class, classroom",
          "Teacher",
          "Bag",
          "Book"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Classe",
          "Enseignant(e)",
          "Sac",
          "Livre"
        ],
        "explain": "\"Buku\" = Book.",
        "explainFr": "« Buku » = Livre."
      },
      {
        "id": "ny-k3a7-m5",
        "type": "multiple-choice",
        "question": "What does \"Zisanu ndi zinayi\" mean?",
        "questionFr": "Que veut dire « Zisanu ndi zinayi » ?",
        "correctAnswer": "Nine",
        "options": [
          "Nine",
          "Six",
          "Seven",
          "Eight"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Neuf",
          "Six",
          "Sept",
          "Huit"
        ],
        "explain": "\"Zisanu ndi zinayi\" = Nine.",
        "explainFr": "« Zisanu ndi zinayi » = Neuf."
      },
      {
        "id": "ny-k3a7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Chichewa?",
        "questionFr": "Comment dit-on « Sel » en chichewa ?",
        "correctAnswer": "Mchere",
        "options": [
          "Chakudya chapsa",
          "Mbale",
          "Khitchini",
          "Mchere"
        ],
        "explain": "\"Mchere\" = Salt.",
        "explainFr": "« Mchere » = Sel."
      },
      {
        "id": "ny-k3a7-m7",
        "type": "multiple-choice",
        "question": "What does \"Nthochi\" mean?",
        "questionFr": "Que veut dire « Nthochi » ?",
        "correctAnswer": "Banana",
        "options": [
          "Corn, maize",
          "Banana",
          "Money",
          "To sell"
        ],
        "correctAnswerFr": "Banane",
        "optionsFr": [
          "Maïs",
          "Banane",
          "Argent",
          "Vendre"
        ],
        "explain": "\"Nthochi\" = Banana.",
        "explainFr": "« Nthochi » = Banane."
      },
      {
        "id": "ny-k3a7-m8",
        "type": "multiple-choice",
        "question": "What does \"Ndalama\" mean?",
        "questionFr": "Que veut dire « Ndalama » ?",
        "correctAnswer": "Money",
        "options": [
          "Corn, maize",
          "Money",
          "To sell",
          "Food"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Maïs",
          "Argent",
          "Vendre",
          "Nourriture"
        ],
        "explain": "\"Ndalama\" = Money.",
        "explainFr": "« Ndalama » = Argent."
      },
      {
        "id": "ny-k3a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Chichewa?",
        "questionFr": "Comment dit-on « Livre » en chichewa ?",
        "correctAnswer": "Buku",
        "options": [
          "Choko",
          "Buku",
          "Chikwama",
          "Wophunzira"
        ],
        "explain": "\"Buku\" = Book.",
        "explainFr": "« Buku » = Livre."
      },
      {
        "id": "ny-k3a7-m10",
        "type": "type-answer",
        "question": "Type \"Six\" in Chichewa",
        "questionFr": "Écris « Six » en chichewa",
        "correctAnswer": "Zisanu ndi imodzi",
        "explain": "\"Zisanu ndi imodzi\" = five and one: six.",
        "explainFr": "« Zisanu ndi imodzi » = cinq et un : six."
      },
      {
        "id": "ny-k3a7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Pepper\" in Chichewa?",
        "questionFr": "Comment dit-on « Piment » en chichewa ?",
        "correctAnswer": "Tsabola",
        "options": [
          "Nthochi",
          "Chimanga",
          "Tsabola",
          "Ndi zingati?"
        ],
        "explain": "\"Tsabola\" = Pepper.",
        "explainFr": "« Tsabola » = Piment."
      },
      {
        "id": "ny-k3a7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Chichewa?",
        "questionFr": "Comment dit-on « Assiette » en chichewa ?",
        "correctAnswer": "Mbale",
        "options": [
          "Bwerani tidye",
          "Chakudya chapsa",
          "Nkhuni",
          "Mbale"
        ],
        "explain": "\"Mbale\" = Plate.",
        "explainFr": "« Mbale » = Assiette."
      },
      {
        "id": "ny-k3a7-m13",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Tili anthu anayi. Ndibweretsereni mbale zinayi.\" Give the right number.",
        "questionFr": "Chikondi demande : « Tili anthu anayi. Ndibweretsereni mbale zinayi. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Tili anthu anayi\" = we are four people.",
        "explainFr": "« Tili anthu anayi » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Tili anthu anayi. Ndibweretsereni mbale zinayi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ny-k3a7-m14",
        "type": "multiple-choice",
        "question": "What does \"Choko\" mean?",
        "questionFr": "Que veut dire « Choko » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Chalk",
          "Board",
          "Class, classroom",
          "Book"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Craie",
          "Tableau",
          "Classe",
          "Livre"
        ],
        "explain": "\"Choko\" = Chalk.",
        "explainFr": "« Choko » = Craie."
      },
      {
        "id": "ny-k3a7-m15",
        "type": "multiple-choice",
        "question": "What does \"Khumi\" mean?",
        "questionFr": "Que veut dire « Khumi » ?",
        "correctAnswer": "Ten",
        "options": [
          "Eight",
          "Nine",
          "Ten",
          "Six"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Huit",
          "Neuf",
          "Dix",
          "Six"
        ],
        "explain": "\"Khumi\" = Ten.",
        "explainFr": "« Khumi » = Dix."
      },
      {
        "id": "ny-k3a7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Chichewa?",
        "questionFr": "Comment dit-on « Cuisine » en chichewa ?",
        "correctAnswer": "Khitchini",
        "options": [
          "Khitchini",
          "Mchere",
          "Mbale",
          "Moto"
        ],
        "explain": "\"Khitchini\" = Kitchen.",
        "explainFr": "« Khitchini » = Cuisine."
      },
      {
        "id": "ny-k3a7-m17",
        "type": "multiple-choice",
        "question": "What does \"Ndi zingati?\" mean?",
        "questionFr": "Que veut dire « Ndi zingati? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Banana",
          "Money",
          "Corn, maize",
          "How much is it?"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Banane",
          "Argent",
          "Maïs",
          "Combien ça coûte ?"
        ],
        "explain": "\"Ndi zingati?\" = it is how many? How much?",
        "explainFr": "« Ndi zingati ? » = c'est combien ?"
      },
      {
        "id": "ny-k3a7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Count, read (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Comptez, lisez » en chichewa ?",
        "correctAnswer": "Werengani",
        "options": [
          "Zisanu ndi zinayi",
          "Zisanu ndi ziwiri",
          "Werengani",
          "Zisanu ndi imodzi"
        ],
        "explain": "\"Kuwerenga\" = to count, and to read.",
        "explainFr": "« Kuwerenga » = compter, et lire."
      },
      {
        "id": "ny-k3a7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Ndinu wophunzira wabwino!\" What are you?",
        "questionFr": "L'enseignant : « Ndinu wophunzira wabwino ! » Que es-tu ?",
        "correctAnswer": "A good student",
        "options": [
          "A good student",
          "A late student",
          "A teacher",
          "A trader"
        ],
        "correctAnswerFr": "Un bon élève",
        "optionsFr": [
          "Un bon élève",
          "Un élève en retard",
          "Un enseignant",
          "Un commerçant"
        ],
        "explain": "\"Wophunzira wabwino\" = a good student: your title for this stage!",
        "explainFr": "« Wophunzira wabwino » = un bon élève : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Ndinu wophunzira wabwino!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ny-k3b-1",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Kuwerenga, kulemba: read and write",
    "titleFr": "Kuwerenga, kulemba : lire et écrire",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3b1-q1",
        "type": "multiple-choice",
        "question": "The teacher says \"Werengani buku.\" What must you do?",
        "questionFr": "L'enseignant dit « Werengani buku. » Que dois-tu faire ?",
        "correctAnswer": "Read the book",
        "options": [
          "Read the book",
          "Close the book",
          "Write a letter",
          "Go home"
        ],
        "correctAnswerFr": "Lire le livre",
        "optionsFr": [
          "Lire le livre",
          "Fermer le livre",
          "Écrire une lettre",
          "Rentrer"
        ]
      },
      {
        "id": "ny-k3b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Kuwerenga\" mean?",
        "questionFr": "Que veut dire « Kuwerenga » ?",
        "correctAnswer": "To read, to count",
        "options": [
          "Pencil",
          "Lesson",
          "To read, to count",
          "To learn"
        ],
        "correctAnswerFr": "Lire, compter",
        "optionsFr": [
          "Crayon",
          "Leçon",
          "Lire, compter",
          "Apprendre"
        ],
        "explain": "\"Kuwerenga\" = To read, to count.",
        "explainFr": "« Kuwerenga » = Lire, compter."
      },
      {
        "id": "ny-k3b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Kulemba\" mean?",
        "questionFr": "Que veut dire « Kulemba » ?",
        "correctAnswer": "To write",
        "options": [
          "To read, to count",
          "To learn",
          "Lesson",
          "To write"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Lire, compter",
          "Apprendre",
          "Leçon",
          "Écrire"
        ],
        "explain": "\"Kulemba\" = To write.",
        "explainFr": "« Kulemba » = Écrire."
      },
      {
        "id": "ny-k3b1-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Tsegula buku lako, werenga.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Tsegula buku lako, werenga. »",
        "correctAnswer": "Open your book",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Ouvre ton livre",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Open your book and read.",
        "explainFr": "Ouvre ton livre et lis.",
        "act": {
          "scene": "school",
          "line": "Tsegula buku lako, werenga."
        }
      },
      {
        "id": "ny-k3b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Kuphunzira\" mean?",
        "questionFr": "Que veut dire « Kuphunzira » ?",
        "correctAnswer": "To learn",
        "options": [
          "To read, to count",
          "To write",
          "Lesson",
          "To learn"
        ],
        "correctAnswerFr": "Apprendre",
        "optionsFr": [
          "Lire, compter",
          "Écrire",
          "Leçon",
          "Apprendre"
        ],
        "explain": "\"Kuphunzira\" = To learn.",
        "explainFr": "« Kuphunzira » = Apprendre."
      },
      {
        "id": "ny-k3b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Kalata\" mean?",
        "questionFr": "Que veut dire « Kalata » ?",
        "correctAnswer": "Letter",
        "options": [
          "Lesson",
          "To write",
          "To learn",
          "Letter"
        ],
        "correctAnswerFr": "Lettre",
        "optionsFr": [
          "Leçon",
          "Écrire",
          "Apprendre",
          "Lettre"
        ],
        "explain": "\"Kalata\" = Letter.",
        "explainFr": "« Kalata » = Lettre."
      },
      {
        "id": "ny-k3b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Pensulo\" mean?",
        "questionFr": "Que veut dire « Pensulo » ?",
        "correctAnswer": "Pencil",
        "options": [
          "Pencil",
          "To write",
          "Letter",
          "Lesson"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Crayon",
          "Écrire",
          "Lettre",
          "Leçon"
        ],
        "explain": "\"Pensulo\" = Pencil.",
        "explainFr": "« Pensulo » = Crayon."
      },
      {
        "id": "ny-k3b1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Lemba dzina lako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Lemba dzina lako. »",
        "correctAnswer": "Write your name on the board",
        "options": [
          "Sit down",
          "Stand up",
          "Wipe the board",
          "Write your name on the board"
        ],
        "correctAnswerFr": "Écris ton nom au tableau",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Efface le tableau",
          "Écris ton nom au tableau"
        ],
        "explain": "\"Lemba dzina lako\" = write your name.",
        "explainFr": "« Lemba dzina lako » = écris ton nom.",
        "act": {
          "scene": "school",
          "line": "Lemba dzina lako.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ny-k3b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Phunziro\" mean?",
        "questionFr": "Que veut dire « Phunziro » ?",
        "correctAnswer": "Lesson",
        "options": [
          "Pencil",
          "Letter",
          "To learn",
          "Lesson"
        ],
        "correctAnswerFr": "Leçon",
        "optionsFr": [
          "Crayon",
          "Lettre",
          "Apprendre",
          "Leçon"
        ],
        "explain": "\"Phunziro\" = Lesson.",
        "explainFr": "« Phunziro » = Leçon."
      },
      {
        "id": "ny-k3b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Chichewa?",
        "questionFr": "Comment dit-on « Crayon » en chichewa ?",
        "correctAnswer": "Pensulo",
        "options": [
          "Kuphunzira",
          "Phunziro",
          "Pensulo",
          "Kuwerenga"
        ],
        "explain": "\"Pensulo\" = Pencil.",
        "explainFr": "« Pensulo » = Crayon."
      },
      {
        "id": "ny-k3b1-q11",
        "type": "type-answer",
        "question": "Type \"To learn\" in Chichewa",
        "questionFr": "Écris « Apprendre » en chichewa",
        "correctAnswer": "Kuphunzira",
        "explain": "\"Kuphunzira\" = To learn.",
        "explainFr": "« Kuphunzira » = Apprendre."
      },
      {
        "id": "ny-k3b1-q12",
        "type": "multiple-choice",
        "question": "Chikondi: \"Ndikuphunzira Chichewa.\" What is she doing?",
        "questionFr": "Chikondi : « Ndikuphunzira Chichewa. » Que fait-elle ?",
        "correctAnswer": "Learning Chichewa",
        "options": [
          "Learning Chichewa",
          "Cooking",
          "Selling maize",
          "Sleeping"
        ],
        "correctAnswerFr": "Elle apprend le chichewa",
        "optionsFr": [
          "Elle apprend le chichewa",
          "Elle cuisine",
          "Elle vend du maïs",
          "Elle dort"
        ],
        "talk": {
          "who": "ada",
          "line": "Ndikuphunzira Chichewa!",
          "wave": true
        }
      },
      {
        "id": "ny-k3b1-q13",
        "type": "type-answer",
        "question": "Type \"To read, to count\" in Chichewa",
        "questionFr": "Écris « Lire, compter » en chichewa",
        "correctAnswer": "Kuwerenga",
        "explain": "\"Kuwerenga\" = To read, to count.",
        "explainFr": "« Kuwerenga » = Lire, compter."
      },
      {
        "id": "ny-k3b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Letter\" in Chichewa?",
        "questionFr": "Comment dit-on « Lettre » en chichewa ?",
        "correctAnswer": "Kalata",
        "options": [
          "Kulemba",
          "Kalata",
          "Phunziro",
          "Pensulo"
        ],
        "explain": "\"Kalata\" = Letter.",
        "explainFr": "« Kalata » = Lettre."
      },
      {
        "id": "ny-k3b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"To read, to count\" in Chichewa?",
        "questionFr": "Comment dit-on « Lire, compter » en chichewa ?",
        "correctAnswer": "Kuwerenga",
        "options": [
          "Pensulo",
          "Kalata",
          "Kulemba",
          "Kuwerenga"
        ],
        "explain": "\"Kuwerenga\" = To read, to count.",
        "explainFr": "« Kuwerenga » = Lire, compter."
      },
      {
        "id": "ny-k3b1-q16",
        "type": "multiple-choice",
        "question": "You need something to write with. What do you ask for?",
        "questionFr": "Il te faut de quoi écrire. Que demandes-tu ?",
        "correctAnswer": "Pensulo",
        "options": [
          "Pensulo",
          "Mpira",
          "Nthochi",
          "Nkhuni"
        ]
      },
      {
        "id": "ny-k3b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Lesson\" in Chichewa?",
        "questionFr": "Comment dit-on « Leçon » en chichewa ?",
        "correctAnswer": "Phunziro",
        "options": [
          "Phunziro",
          "Kulemba",
          "Pensulo",
          "Kuphunzira"
        ],
        "explain": "\"Phunziro\" = Lesson.",
        "explainFr": "« Phunziro » = Leçon."
      },
      {
        "id": "ny-k3b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"To learn\" in Chichewa?",
        "questionFr": "Comment dit-on « Apprendre » en chichewa ?",
        "correctAnswer": "Kuphunzira",
        "options": [
          "Kuwerenga",
          "Phunziro",
          "Kulemba",
          "Kuphunzira"
        ],
        "explain": "\"Kuphunzira\" = To learn.",
        "explainFr": "« Kuphunzira » = Apprendre."
      },
      {
        "id": "ny-k3b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"To write\" in Chichewa?",
        "questionFr": "Comment dit-on « Écrire » en chichewa ?",
        "correctAnswer": "Kulemba",
        "options": [
          "Pensulo",
          "Kulemba",
          "Phunziro",
          "Kuwerenga"
        ],
        "explain": "\"Kulemba\" = To write.",
        "explainFr": "« Kulemba » = Écrire."
      },
      {
        "id": "ny-k3b1-q20",
        "type": "type-answer",
        "question": "Type \"To write\" in Chichewa",
        "questionFr": "Écris « Écrire » en chichewa",
        "correctAnswer": "Kulemba",
        "explain": "\"Kulemba\" = To write.",
        "explainFr": "« Kulemba » = Écrire."
      }
    ]
  },
  {
    "id": "ny-k3b-2",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Tamverani! Khalani chete! Class commands",
    "titleFr": "Tamverani ! Khalani chete ! Les ordres de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3b2-q1",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Khalani chete!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Khalani chete ! » Que veut-il ?",
        "correctAnswer": "Silence",
        "options": [
          "Silence",
          "Food",
          "Music",
          "A story"
        ],
        "correctAnswerFr": "Le silence",
        "optionsFr": [
          "Le silence",
          "À manger",
          "De la musique",
          "Une histoire"
        ]
      },
      {
        "id": "ny-k3b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Tamverani\" mean?",
        "questionFr": "Que veut dire « Tamverani » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Be quiet (all of you)",
          "Well done (to a friend)",
          "Listen (all of you)",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Taisez-vous",
          "Bravo (à un ami)",
          "Écoutez",
          "Levez-vous"
        ],
        "explain": "\"-ni\" at the end = all of you, or polite: tamverani = listen, everyone.",
        "explainFr": "« -ni » à la fin = vous tous, ou poli : tamverani = écoutez."
      },
      {
        "id": "ny-k3b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Khalani chete\" mean?",
        "questionFr": "Que veut dire « Khalani chete » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Stand up (all of you)",
          "Be quiet (all of you)",
          "Well done (polite, or all)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Levez-vous",
          "Taisez-vous",
          "Bravo (poli, ou à tous)",
          "Asseyez-vous"
        ],
        "explain": "\"Chete\" = quiet, silent.",
        "explainFr": "« Chete » = silencieux."
      },
      {
        "id": "ny-k3b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Imirirani\" mean?",
        "questionFr": "Que veut dire « Imirirani » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Listen (all of you)",
          "Stand up (all of you)",
          "Sit down (all of you)",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Écoutez",
          "Levez-vous",
          "Asseyez-vous",
          "Taisez-vous"
        ],
        "explain": "\"Imirirani\" = Stand up (all of you).",
        "explainFr": "« Imirirani » = Levez-vous."
      },
      {
        "id": "ny-k3b2-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Imirirani!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Imirirani! »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Stand up, everyone.",
        "explainFr": "Levez-vous, tout le monde.",
        "act": {
          "scene": "school",
          "line": "Imirirani!"
        }
      },
      {
        "id": "ny-k3b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Khalani pansi\" mean?",
        "questionFr": "Que veut dire « Khalani pansi » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Sit down (all of you)",
          "Well done (to a friend)",
          "Well done (polite, or all)",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Asseyez-vous",
          "Bravo (à un ami)",
          "Bravo (poli, ou à tous)",
          "Écoutez"
        ],
        "explain": "\"Khalani pansi\" = Sit down (all of you).",
        "explainFr": "« Khalani pansi » = Asseyez-vous."
      },
      {
        "id": "ny-k3b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Mwachita bwino\" mean?",
        "questionFr": "Que veut dire « Mwachita bwino » ?",
        "correctAnswer": "Well done (polite, or all)",
        "options": [
          "Sit down (all of you)",
          "Well done (polite, or all)",
          "Be quiet (all of you)",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Bravo (poli, ou à tous)",
        "optionsFr": [
          "Asseyez-vous",
          "Bravo (poli, ou à tous)",
          "Taisez-vous",
          "Écoutez"
        ],
        "explain": "\"Mwachita bwino\" = you did well.",
        "explainFr": "« Mwachita bwino » = vous avez bien fait."
      },
      {
        "id": "ny-k3b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Wachita bwino\" mean?",
        "questionFr": "Que veut dire « Wachita bwino » ?",
        "correctAnswer": "Well done (to a friend)",
        "options": [
          "Well done (to a friend)",
          "Listen (all of you)",
          "Stand up (all of you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Bravo (à un ami)",
        "optionsFr": [
          "Bravo (à un ami)",
          "Écoutez",
          "Levez-vous",
          "Asseyez-vous"
        ],
        "explain": "\"Wachita bwino\" = Well done (to a friend).",
        "explainFr": "« Wachita bwino » = Bravo (à un ami)."
      },
      {
        "id": "ny-k3b2-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Khalani pansi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Khalani pansi. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Take your bag",
          "Wipe the board"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Prends ton sac",
          "Efface le tableau"
        ],
        "explain": "Sit down, everyone.",
        "explainFr": "Asseyez-vous, tout le monde.",
        "act": {
          "scene": "school",
          "line": "Khalani pansi.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "ny-k3b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Chichewa?",
        "questionFr": "Comment dit-on « Taisez-vous » en chichewa ?",
        "correctAnswer": "Khalani chete",
        "options": [
          "Mwachita bwino",
          "Tamverani",
          "Khalani pansi",
          "Khalani chete"
        ],
        "explain": "\"Chete\" = quiet, silent.",
        "explainFr": "« Chete » = silencieux."
      },
      {
        "id": "ny-k3b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Chichewa?",
        "questionFr": "Comment dit-on « Écoutez » en chichewa ?",
        "correctAnswer": "Tamverani",
        "options": [
          "Mwachita bwino",
          "Tamverani",
          "Khalani pansi",
          "Wachita bwino"
        ],
        "explain": "\"-ni\" at the end = all of you, or polite: tamverani = listen, everyone.",
        "explainFr": "« -ni » à la fin = vous tous, ou poli : tamverani = écoutez."
      },
      {
        "id": "ny-k3b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Well done (to a friend)\" in Chichewa?",
        "questionFr": "Comment dit-on « Bravo (à un ami) » en chichewa ?",
        "correctAnswer": "Wachita bwino",
        "options": [
          "Tamverani",
          "Mwachita bwino",
          "Wachita bwino",
          "Khalani pansi"
        ],
        "explain": "\"Wachita bwino\" = Well done (to a friend).",
        "explainFr": "« Wachita bwino » = Bravo (à un ami)."
      },
      {
        "id": "ny-k3b2-q13",
        "type": "multiple-choice",
        "question": "You answer well. The teacher says \"Mwachita bwino!\" What do you answer?",
        "questionFr": "Tu réponds bien. L'enseignant dit « Mwachita bwino ! » Que réponds-tu ?",
        "correctAnswer": "Zikomo, aphunzitsi",
        "options": [
          "Zikomo, aphunzitsi",
          "Mwachita bwino",
          "Ayi",
          "Pepani"
        ],
        "talk": {
          "who": "elder",
          "line": "Mwachita bwino!",
          "wave": true,
          "reply": "Zikomo, aphunzitsi!"
        }
      },
      {
        "id": "ny-k3b2-q14",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Chichewa",
        "questionFr": "Écris « Levez-vous » en chichewa",
        "correctAnswer": "Imirirani",
        "explain": "\"Imirirani\" = Stand up (all of you).",
        "explainFr": "« Imirirani » = Levez-vous."
      },
      {
        "id": "ny-k3b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Chichewa?",
        "questionFr": "Comment dit-on « Asseyez-vous » en chichewa ?",
        "correctAnswer": "Khalani pansi",
        "options": [
          "Khalani pansi",
          "Imirirani",
          "Tamverani",
          "Mwachita bwino"
        ],
        "explain": "\"Khalani pansi\" = Sit down (all of you).",
        "explainFr": "« Khalani pansi » = Asseyez-vous."
      },
      {
        "id": "ny-k3b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Well done (polite, or all)\" in Chichewa?",
        "questionFr": "Comment dit-on « Bravo (poli, ou à tous) » en chichewa ?",
        "correctAnswer": "Mwachita bwino",
        "options": [
          "Imirirani",
          "Khalani chete",
          "Mwachita bwino",
          "Wachita bwino"
        ],
        "explain": "\"Mwachita bwino\" = you did well.",
        "explainFr": "« Mwachita bwino » = vous avez bien fait."
      },
      {
        "id": "ny-k3b2-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Tamverani! Loza bolodi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Tamverani! Loza bolodi. »",
        "correctAnswer": "Point at the board",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Wipe the board"
        ],
        "correctAnswerFr": "Montre le tableau",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Efface le tableau"
        ],
        "explain": "Listen, and point at the board.",
        "explainFr": "Écoutez, et montre le tableau.",
        "act": {
          "scene": "school",
          "line": "Tamverani! Loza bolodi."
        }
      },
      {
        "id": "ny-k3b2-q18",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Chichewa",
        "questionFr": "Écris « Taisez-vous » en chichewa",
        "correctAnswer": "Khalani chete",
        "explain": "\"Chete\" = quiet, silent.",
        "explainFr": "« Chete » = silencieux."
      },
      {
        "id": "ny-k3b2-q19",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Chichewa",
        "questionFr": "Écris « Écoutez » en chichewa",
        "correctAnswer": "Tamverani",
        "explain": "\"-ni\" at the end = all of you, or polite: tamverani = listen, everyone.",
        "explainFr": "« -ni » à la fin = vous tous, ou poli : tamverani = écoutez."
      },
      {
        "id": "ny-k3b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Chichewa?",
        "questionFr": "Comment dit-on « Levez-vous » en chichewa ?",
        "correctAnswer": "Imirirani",
        "options": [
          "Khalani chete",
          "Mwachita bwino",
          "Wachita bwino",
          "Imirirani"
        ],
        "explain": "\"Imirirani\" = Stand up (all of you).",
        "explainFr": "« Imirirani » = Levez-vous."
      }
    ]
  },
  {
    "id": "ny-k3b-3",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Sindikudziwa: when you do not know",
    "titleFr": "Sindikudziwa : quand tu ne sais pas",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Sindikudziwa\" mean?",
        "questionFr": "Que veut dire « Sindikudziwa » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I know",
          "Gently, slowly",
          "I don't know",
          "Say it again"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Je sais",
          "Doucement",
          "Je ne sais pas",
          "Répétez"
        ],
        "explain": "\"Ndikudziwa\" = I know; \"sindikudziwa\" = I do not know (si- at the start).",
        "explainFr": "« Ndikudziwa » = je sais ; « sindikudziwa » = je ne sais pas (si- au début)."
      },
      {
        "id": "ny-k3b3-q2",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "Sindikudziwa",
        "options": [
          "Sindikudziwa",
          "Ndikudziwa",
          "Mwachita bwino",
          "Zikomo"
        ]
      },
      {
        "id": "ny-k3b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ndikudziwa\" mean?",
        "questionFr": "Que veut dire « Ndikudziwa » ?",
        "correctAnswer": "I know",
        "options": [
          "Gently, slowly",
          "I know",
          "I don't know",
          "I have a question"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Doucement",
          "Je sais",
          "Je ne sais pas",
          "J'ai une question"
        ],
        "explain": "\"Ndikudziwa\" = I know.",
        "explainFr": "« Ndikudziwa » = Je sais."
      },
      {
        "id": "ny-k3b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Sindikumva\" mean?",
        "questionFr": "Que veut dire « Sindikumva » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "Say it again",
          "Gently, slowly",
          "I do not understand",
          "I have a question"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Répétez",
          "Doucement",
          "Je ne comprends pas",
          "J'ai une question"
        ],
        "explain": "\"Sindikumva\" = I do not understand.",
        "explainFr": "« Sindikumva » = Je ne comprends pas."
      },
      {
        "id": "ny-k3b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Ndili ndi funso\" mean?",
        "questionFr": "Que veut dire « Ndili ndi funso » ?",
        "correctAnswer": "I have a question",
        "options": [
          "I do not understand",
          "Gently, slowly",
          "I have a question",
          "I don't know"
        ],
        "correctAnswerFr": "J'ai une question",
        "optionsFr": [
          "Je ne comprends pas",
          "Doucement",
          "J'ai une question",
          "Je ne sais pas"
        ],
        "explain": "\"Funso\" = a question.",
        "explainFr": "« Funso » = une question."
      },
      {
        "id": "ny-k3b3-q6",
        "type": "multiple-choice",
        "question": "You put up your hand to ask something. What do you say?",
        "questionFr": "Tu lèves la main pour demander quelque chose. Que dis-tu ?",
        "correctAnswer": "Aphunzitsi, ndili ndi funso",
        "options": [
          "Aphunzitsi, ndili ndi funso",
          "Aphunzitsi, pitani bwino",
          "Aphunzitsi, tsalani bwino",
          "Aphunzitsi, landirani"
        ]
      },
      {
        "id": "ny-k3b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Bwerezani\" mean?",
        "questionFr": "Que veut dire « Bwerezani » ?",
        "correctAnswer": "Say it again",
        "options": [
          "I don't know",
          "I have a question",
          "I know",
          "Say it again"
        ],
        "correctAnswerFr": "Répétez",
        "optionsFr": [
          "Je ne sais pas",
          "J'ai une question",
          "Je sais",
          "Répétez"
        ],
        "explain": "\"Bwerezani\" = Say it again.",
        "explainFr": "« Bwerezani » = Répétez."
      },
      {
        "id": "ny-k3b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Mofatsa\" mean?",
        "questionFr": "Que veut dire « Mofatsa » ?",
        "correctAnswer": "Gently, slowly",
        "options": [
          "I don't know",
          "I do not understand",
          "Say it again",
          "Gently, slowly"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Je ne sais pas",
          "Je ne comprends pas",
          "Répétez",
          "Doucement"
        ],
        "explain": "\"Mofatsa\" = Gently, slowly.",
        "explainFr": "« Mofatsa » = Doucement."
      },
      {
        "id": "ny-k3b3-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Chichewa?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en chichewa ?",
        "correctAnswer": "Sindikumva",
        "options": [
          "Mofatsa",
          "Sindikumva",
          "Ndikudziwa",
          "Bwerezani"
        ],
        "explain": "\"Sindikumva\" = I do not understand.",
        "explainFr": "« Sindikumva » = Je ne comprends pas."
      },
      {
        "id": "ny-k3b3-q10",
        "type": "multiple-choice",
        "question": "The teacher speaks too fast. What do you say?",
        "questionFr": "L'enseignant parle trop vite. Que dis-tu ?",
        "correctAnswer": "Chonde, bwerezani mofatsa",
        "options": [
          "Chonde, bwerezani mofatsa",
          "Sindikudziwa",
          "Mwachita bwino",
          "Khalani chete"
        ]
      },
      {
        "id": "ny-k3b3-q11",
        "type": "type-answer",
        "question": "Type \"I know\" in Chichewa",
        "questionFr": "Écris « Je sais » en chichewa",
        "correctAnswer": "Ndikudziwa",
        "explain": "\"Ndikudziwa\" = I know.",
        "explainFr": "« Ndikudziwa » = Je sais."
      },
      {
        "id": "ny-k3b3-q12",
        "type": "type-answer",
        "question": "Type \"I do not understand\" in Chichewa",
        "questionFr": "Écris « Je ne comprends pas » en chichewa",
        "correctAnswer": "Sindikumva",
        "explain": "\"Sindikumva\" = I do not understand.",
        "explainFr": "« Sindikumva » = Je ne comprends pas."
      },
      {
        "id": "ny-k3b3-q13",
        "type": "type-answer",
        "question": "Type \"I don't know\" in Chichewa",
        "questionFr": "Écris « Je ne sais pas » en chichewa",
        "correctAnswer": "Sindikudziwa",
        "explain": "\"Ndikudziwa\" = I know; \"sindikudziwa\" = I do not know (si- at the start).",
        "explainFr": "« Ndikudziwa » = je sais ; « sindikudziwa » = je ne sais pas (si- au début)."
      },
      {
        "id": "ny-k3b3-q14",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "Sindikumva"
      },
      {
        "id": "ny-k3b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Chichewa?",
        "questionFr": "Comment dit-on « Je ne sais pas » en chichewa ?",
        "correctAnswer": "Sindikudziwa",
        "options": [
          "Sindikudziwa",
          "Sindikumva",
          "Ndikudziwa",
          "Mofatsa"
        ],
        "explain": "\"Ndikudziwa\" = I know; \"sindikudziwa\" = I do not know (si- at the start).",
        "explainFr": "« Ndikudziwa » = je sais ; « sindikudziwa » = je ne sais pas (si- au début)."
      },
      {
        "id": "ny-k3b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Chichewa?",
        "questionFr": "Comment dit-on « Je sais » en chichewa ?",
        "correctAnswer": "Ndikudziwa",
        "options": [
          "Sindikudziwa",
          "Ndikudziwa",
          "Bwerezani",
          "Sindikumva"
        ],
        "explain": "\"Ndikudziwa\" = I know.",
        "explainFr": "« Ndikudziwa » = Je sais."
      },
      {
        "id": "ny-k3b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Chichewa?",
        "questionFr": "Comment dit-on « Répétez » en chichewa ?",
        "correctAnswer": "Bwerezani",
        "options": [
          "Mofatsa",
          "Sindikumva",
          "Bwerezani",
          "Sindikudziwa"
        ],
        "explain": "\"Bwerezani\" = Say it again.",
        "explainFr": "« Bwerezani » = Répétez."
      },
      {
        "id": "ny-k3b3-q18",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "Ndikudziwa",
        "options": [
          "Ndikudziwa",
          "Sindikudziwa",
          "Sindikumva",
          "Bwerezani"
        ]
      },
      {
        "id": "ny-k3b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Chichewa?",
        "questionFr": "Comment dit-on « J'ai une question » en chichewa ?",
        "correctAnswer": "Ndili ndi funso",
        "options": [
          "Ndili ndi funso",
          "Sindikudziwa",
          "Sindikumva",
          "Ndikudziwa"
        ],
        "explain": "\"Funso\" = a question.",
        "explainFr": "« Funso » = une question."
      },
      {
        "id": "ny-k3b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Gently, slowly\" in Chichewa?",
        "questionFr": "Comment dit-on « Doucement » en chichewa ?",
        "correctAnswer": "Mofatsa",
        "options": [
          "Sindikudziwa",
          "Bwerezani",
          "Sindikumva",
          "Mofatsa"
        ],
        "explain": "\"Mofatsa\" = Gently, slowly.",
        "explainFr": "« Mofatsa » = Doucement."
      }
    ]
  },
  {
    "id": "ny-k3b-4",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Muli ndi pensulo? School things",
    "titleFr": "Muli ndi pensulo ? Les affaires d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3b4-q1",
        "type": "multiple-choice",
        "question": "Kondwani: \"Muli ndi pensulo?\" What does he ask?",
        "questionFr": "Kondwani : « Muli ndi pensulo ? » Que demande-t-il ?",
        "correctAnswer": "Do you have a pencil?",
        "options": [
          "Do you have a pencil?",
          "Is this your book?",
          "Where is the school?",
          "Are you hungry?"
        ],
        "correctAnswerFr": "As-tu un crayon ?",
        "optionsFr": [
          "As-tu un crayon ?",
          "C'est ton livre ?",
          "Où est l'école ?",
          "As-tu faim ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Muli ndi pensulo?",
          "reply": "Inde, ndili nayo!"
        }
      },
      {
        "id": "ny-k3b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Muli ndi pensulo?\" mean?",
        "questionFr": "Que veut dire « Muli ndi pensulo? » ?",
        "correctAnswer": "Do you have a pencil?",
        "options": [
          "Do you have a pencil?",
          "Table, desk",
          "I don't have it",
          "Lend me (polite)"
        ],
        "correctAnswerFr": "Avez-vous un crayon ?",
        "optionsFr": [
          "Avez-vous un crayon ?",
          "Table, bureau",
          "Je n'en ai pas",
          "Prêtez-moi"
        ],
        "explain": "\"Muli ndi\" = you have; the voice going up makes it a question.",
        "explainFr": "« Muli ndi » = vous avez ; la voix qui monte en fait une question."
      },
      {
        "id": "ny-k3b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Ndili nayo\" mean?",
        "questionFr": "Que veut dire « Ndili nayo » ?",
        "correctAnswer": "I have it",
        "options": [
          "Table, desk",
          "Lend me (polite)",
          "Do you have a pencil?",
          "I have it"
        ],
        "correctAnswerFr": "Je l'ai",
        "optionsFr": [
          "Table, bureau",
          "Prêtez-moi",
          "Avez-vous un crayon ?",
          "Je l'ai"
        ],
        "explain": "\"Ndili nayo\" = I have it.",
        "explainFr": "« Ndili nayo » = Je l'ai."
      },
      {
        "id": "ny-k3b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Ndilibe\" mean?",
        "questionFr": "Que veut dire « Ndilibe » ?",
        "correctAnswer": "I don't have it",
        "options": [
          "Lend me (polite)",
          "I have it",
          "I don't have it",
          "Table, desk"
        ],
        "correctAnswerFr": "Je n'en ai pas",
        "optionsFr": [
          "Prêtez-moi",
          "Je l'ai",
          "Je n'en ai pas",
          "Table, bureau"
        ],
        "explain": "\"Ndilibe\" = I don't have it.",
        "explainFr": "« Ndilibe » = Je n'en ai pas."
      },
      {
        "id": "ny-k3b4-q5",
        "type": "multiple-choice",
        "question": "You have no pencil. What do you answer?",
        "questionFr": "Tu n'as pas de crayon. Que réponds-tu ?",
        "correctAnswer": "Ayi, ndilibe",
        "options": [
          "Ayi, ndilibe",
          "Inde, ndili nayo",
          "Ndikudziwa",
          "Mwachita bwino"
        ]
      },
      {
        "id": "ny-k3b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndibwerekeni\" mean?",
        "questionFr": "Que veut dire « Ndibwerekeni » ?",
        "correctAnswer": "Lend me (polite)",
        "options": [
          "Lend me (polite)",
          "Table, desk",
          "Do you have a pencil?",
          "I have it"
        ],
        "correctAnswerFr": "Prêtez-moi",
        "optionsFr": [
          "Prêtez-moi",
          "Table, bureau",
          "Avez-vous un crayon ?",
          "Je l'ai"
        ],
        "explain": "\"Ndibwerekeni\" = Lend me (polite).",
        "explainFr": "« Ndibwerekeni » = Prêtez-moi."
      },
      {
        "id": "ny-k3b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Tebulo\" mean?",
        "questionFr": "Que veut dire « Tebulo » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "Do you have a pencil?",
          "Break time",
          "Table, desk",
          "I have it"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Avez-vous un crayon ?",
          "La récréation",
          "Table, bureau",
          "Je l'ai"
        ],
        "explain": "\"Tebulo\" = Table, desk.",
        "explainFr": "« Tebulo » = Table, bureau."
      },
      {
        "id": "ny-k3b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Nthawi yopuma\" mean?",
        "questionFr": "Que veut dire « Nthawi yopuma » ?",
        "correctAnswer": "Break time",
        "options": [
          "I have it",
          "I don't have it",
          "Table, desk",
          "Break time"
        ],
        "correctAnswerFr": "La récréation",
        "optionsFr": [
          "Je l'ai",
          "Je n'en ai pas",
          "Table, bureau",
          "La récréation"
        ],
        "explain": "\"Nthawi\" = time, \"yopuma\" = of resting.",
        "explainFr": "« Nthawi » = temps, « yopuma » = de repos."
      },
      {
        "id": "ny-k3b4-q9",
        "type": "multiple-choice",
        "question": "Chikondi: \"Ndibwerekeni pensulo yanu.\" What does she want?",
        "questionFr": "Chikondi : « Ndibwerekeni pensulo yanu. » Que veut-elle ?",
        "correctAnswer": "To borrow your pencil",
        "options": [
          "To borrow your pencil",
          "To buy your book",
          "To sit at your desk",
          "To go home"
        ],
        "correctAnswerFr": "Emprunter ton crayon",
        "optionsFr": [
          "Emprunter ton crayon",
          "Acheter ton livre",
          "S'asseoir à ton bureau",
          "Rentrer"
        ]
      },
      {
        "id": "ny-k3b4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Prêtez-moi » en chichewa ?",
        "correctAnswer": "Ndibwerekeni",
        "options": [
          "Muli ndi pensulo?",
          "Ndilibe",
          "Tebulo",
          "Ndibwerekeni"
        ],
        "explain": "\"Ndibwerekeni\" = Lend me (polite).",
        "explainFr": "« Ndibwerekeni » = Prêtez-moi."
      },
      {
        "id": "ny-k3b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Do you have a pencil?\" in Chichewa?",
        "questionFr": "Comment dit-on « Avez-vous un crayon ? » en chichewa ?",
        "correctAnswer": "Muli ndi pensulo?",
        "options": [
          "Muli ndi pensulo?",
          "Ndili nayo",
          "Nthawi yopuma",
          "Ndibwerekeni"
        ],
        "explain": "\"Muli ndi\" = you have; the voice going up makes it a question.",
        "explainFr": "« Muli ndi » = vous avez ; la voix qui monte en fait une question."
      },
      {
        "id": "ny-k3b4-q12",
        "type": "type-answer",
        "question": "Type \"I have it\" in Chichewa",
        "questionFr": "Écris « Je l'ai » en chichewa",
        "correctAnswer": "Ndili nayo",
        "explain": "\"Ndili nayo\" = I have it.",
        "explainFr": "« Ndili nayo » = Je l'ai."
      },
      {
        "id": "ny-k3b4-q13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nthawi yopuma! Tenga chikwama chako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nthawi yopuma! Tenga chikwama chako. »",
        "correctAnswer": "Take your bag",
        "options": [
          "Sit down",
          "Stand up",
          "Take your bag",
          "Write your name on the board"
        ],
        "correctAnswerFr": "Prends ton sac",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Prends ton sac",
          "Écris ton nom au tableau"
        ],
        "explain": "Break time has come: take your bag.",
        "explainFr": "C'est la récréation : prends ton sac.",
        "act": {
          "scene": "school",
          "line": "Nthawi yopuma! Tenga chikwama chako."
        }
      },
      {
        "id": "ny-k3b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I have it\" in Chichewa?",
        "questionFr": "Comment dit-on « Je l'ai » en chichewa ?",
        "correctAnswer": "Ndili nayo",
        "options": [
          "Ndili nayo",
          "Muli ndi pensulo?",
          "Nthawi yopuma",
          "Ndilibe"
        ],
        "explain": "\"Ndili nayo\" = I have it.",
        "explainFr": "« Ndili nayo » = Je l'ai."
      },
      {
        "id": "ny-k3b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Break time\" in Chichewa?",
        "questionFr": "Comment dit-on « La récréation » en chichewa ?",
        "correctAnswer": "Nthawi yopuma",
        "options": [
          "Ndili nayo",
          "Nthawi yopuma",
          "Ndilibe",
          "Muli ndi pensulo?"
        ],
        "explain": "\"Nthawi\" = time, \"yopuma\" = of resting.",
        "explainFr": "« Nthawi » = temps, « yopuma » = de repos."
      },
      {
        "id": "ny-k3b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Chichewa?",
        "questionFr": "Comment dit-on « Table, bureau » en chichewa ?",
        "correctAnswer": "Tebulo",
        "options": [
          "Nthawi yopuma",
          "Ndili nayo",
          "Ndibwerekeni",
          "Tebulo"
        ],
        "explain": "\"Tebulo\" = Table, desk.",
        "explainFr": "« Tebulo » = Table, bureau."
      },
      {
        "id": "ny-k3b4-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Chonde, fufuta bolodi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Chonde, fufuta bolodi. »",
        "correctAnswer": "Wipe the board",
        "options": [
          "Sit down",
          "Take your bag",
          "Wipe the board",
          "Open your book"
        ],
        "correctAnswerFr": "Efface le tableau",
        "optionsFr": [
          "Assieds-toi",
          "Prends ton sac",
          "Efface le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Wipe the board, please.",
        "explainFr": "Efface le tableau, s'il te plaît.",
        "act": {
          "scene": "school",
          "line": "Chonde, fufuta bolodi."
        }
      },
      {
        "id": "ny-k3b4-q18",
        "type": "type-answer",
        "question": "Type \"I don't have it\" in Chichewa",
        "questionFr": "Écris « Je n'en ai pas » en chichewa",
        "correctAnswer": "Ndilibe",
        "explain": "\"Ndilibe\" = I don't have it.",
        "explainFr": "« Ndilibe » = Je n'en ai pas."
      },
      {
        "id": "ny-k3b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have it\" in Chichewa?",
        "questionFr": "Comment dit-on « Je n'en ai pas » en chichewa ?",
        "correctAnswer": "Ndilibe",
        "options": [
          "Ndili nayo",
          "Tebulo",
          "Muli ndi pensulo?",
          "Ndilibe"
        ],
        "explain": "\"Ndilibe\" = I don't have it.",
        "explainFr": "« Ndilibe » = Je n'en ai pas."
      },
      {
        "id": "ny-k3b4-q20",
        "type": "type-answer",
        "question": "Type \"Do you have a pencil?\" in Chichewa",
        "questionFr": "Écris « Avez-vous un crayon ? » en chichewa",
        "correctAnswer": "Muli ndi pensulo",
        "explain": "\"Muli ndi\" = you have; the voice going up makes it a question.",
        "explainFr": "« Muli ndi » = vous avez ; la voix qui monte en fait une question."
      }
    ]
  },
  {
    "id": "ny-k3b-5",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the classroom chest",
    "titleFr": "Révision : le coffre de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3b5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Chichewa?",
        "questionFr": "Comment dit-on « Asseyez-vous » en chichewa ?",
        "correctAnswer": "Khalani pansi",
        "options": [
          "Khalani pansi",
          "Imirirani",
          "Tamverani",
          "Mwachita bwino"
        ],
        "explain": "\"Khalani pansi\" = Sit down (all of you).",
        "explainFr": "« Khalani pansi » = Asseyez-vous."
      },
      {
        "id": "ny-k3b5-q2",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Khalani chete!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Khalani chete ! » Que veut-il ?",
        "correctAnswer": "Silence",
        "options": [
          "Silence",
          "Food",
          "Music",
          "A story"
        ],
        "correctAnswerFr": "Le silence",
        "optionsFr": [
          "Le silence",
          "À manger",
          "De la musique",
          "Une histoire"
        ]
      },
      {
        "id": "ny-k3b5-q3",
        "type": "multiple-choice",
        "question": "You put up your hand to ask something. What do you say?",
        "questionFr": "Tu lèves la main pour demander quelque chose. Que dis-tu ?",
        "correctAnswer": "Aphunzitsi, ndili ndi funso",
        "options": [
          "Aphunzitsi, ndili ndi funso",
          "Aphunzitsi, pitani bwino",
          "Aphunzitsi, tsalani bwino",
          "Aphunzitsi, landirani"
        ]
      },
      {
        "id": "ny-k3b5-q4",
        "type": "multiple-choice",
        "question": "What does \"Khalani chete\" mean?",
        "questionFr": "Que veut dire « Khalani chete » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Stand up (all of you)",
          "Be quiet (all of you)",
          "Well done (polite, or all)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Levez-vous",
          "Taisez-vous",
          "Bravo (poli, ou à tous)",
          "Asseyez-vous"
        ],
        "explain": "\"Chete\" = quiet, silent.",
        "explainFr": "« Chete » = silencieux."
      },
      {
        "id": "ny-k3b5-q5",
        "type": "type-answer",
        "question": "Type \"I know\" in Chichewa",
        "questionFr": "Écris « Je sais » en chichewa",
        "correctAnswer": "Ndikudziwa",
        "explain": "\"Ndikudziwa\" = I know.",
        "explainFr": "« Ndikudziwa » = Je sais."
      },
      {
        "id": "ny-k3b5-q6",
        "type": "multiple-choice",
        "question": "What does \"Muli ndi pensulo?\" mean?",
        "questionFr": "Que veut dire « Muli ndi pensulo? » ?",
        "correctAnswer": "Do you have a pencil?",
        "options": [
          "Do you have a pencil?",
          "Table, desk",
          "I don't have it",
          "Lend me (polite)"
        ],
        "correctAnswerFr": "Avez-vous un crayon ?",
        "optionsFr": [
          "Avez-vous un crayon ?",
          "Table, bureau",
          "Je n'en ai pas",
          "Prêtez-moi"
        ],
        "explain": "\"Muli ndi\" = you have; the voice going up makes it a question.",
        "explainFr": "« Muli ndi » = vous avez ; la voix qui monte en fait une question."
      },
      {
        "id": "ny-k3b5-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndikudziwa\" mean?",
        "questionFr": "Que veut dire « Ndikudziwa » ?",
        "correctAnswer": "I know",
        "options": [
          "Gently, slowly",
          "I know",
          "I don't know",
          "I have a question"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Doucement",
          "Je sais",
          "Je ne sais pas",
          "J'ai une question"
        ],
        "explain": "\"Ndikudziwa\" = I know.",
        "explainFr": "« Ndikudziwa » = Je sais."
      },
      {
        "id": "ny-k3b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Tamverani\" mean?",
        "questionFr": "Que veut dire « Tamverani » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Be quiet (all of you)",
          "Well done (to a friend)",
          "Listen (all of you)",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Taisez-vous",
          "Bravo (à un ami)",
          "Écoutez",
          "Levez-vous"
        ],
        "explain": "\"-ni\" at the end = all of you, or polite: tamverani = listen, everyone.",
        "explainFr": "« -ni » à la fin = vous tous, ou poli : tamverani = écoutez."
      },
      {
        "id": "ny-k3b5-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nthawi yopuma! Tenga chikwama chako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nthawi yopuma! Tenga chikwama chako. »",
        "correctAnswer": "Take your bag",
        "options": [
          "Sit down",
          "Stand up",
          "Take your bag",
          "Write your name on the board"
        ],
        "correctAnswerFr": "Prends ton sac",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Prends ton sac",
          "Écris ton nom au tableau"
        ],
        "explain": "Break time has come: take your bag.",
        "explainFr": "C'est la récréation : prends ton sac.",
        "act": {
          "scene": "school",
          "line": "Nthawi yopuma! Tenga chikwama chako."
        }
      },
      {
        "id": "ny-k3b5-q10",
        "type": "multiple-choice",
        "question": "The teacher speaks too fast. What do you say?",
        "questionFr": "L'enseignant parle trop vite. Que dis-tu ?",
        "correctAnswer": "Chonde, bwerezani mofatsa",
        "options": [
          "Chonde, bwerezani mofatsa",
          "Sindikudziwa",
          "Mwachita bwino",
          "Khalani chete"
        ]
      },
      {
        "id": "ny-k3b5-q11",
        "type": "multiple-choice",
        "question": "You need something to write with. What do you ask for?",
        "questionFr": "Il te faut de quoi écrire. Que demandes-tu ?",
        "correctAnswer": "Pensulo",
        "options": [
          "Pensulo",
          "Mpira",
          "Nthochi",
          "Nkhuni"
        ]
      },
      {
        "id": "ny-k3b5-q12",
        "type": "type-answer",
        "question": "Type \"I do not understand\" in Chichewa",
        "questionFr": "Écris « Je ne comprends pas » en chichewa",
        "correctAnswer": "Sindikumva",
        "explain": "\"Sindikumva\" = I do not understand.",
        "explainFr": "« Sindikumva » = Je ne comprends pas."
      },
      {
        "id": "ny-k3b5-q13",
        "type": "multiple-choice",
        "question": "What does \"Ndibwerekeni\" mean?",
        "questionFr": "Que veut dire « Ndibwerekeni » ?",
        "correctAnswer": "Lend me (polite)",
        "options": [
          "Lend me (polite)",
          "Table, desk",
          "Do you have a pencil?",
          "I have it"
        ],
        "correctAnswerFr": "Prêtez-moi",
        "optionsFr": [
          "Prêtez-moi",
          "Table, bureau",
          "Avez-vous un crayon ?",
          "Je l'ai"
        ],
        "explain": "\"Ndibwerekeni\" = Lend me (polite).",
        "explainFr": "« Ndibwerekeni » = Prêtez-moi."
      },
      {
        "id": "ny-k3b5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I have it\" in Chichewa?",
        "questionFr": "Comment dit-on « Je l'ai » en chichewa ?",
        "correctAnswer": "Ndili nayo",
        "options": [
          "Ndili nayo",
          "Muli ndi pensulo?",
          "Nthawi yopuma",
          "Ndilibe"
        ],
        "explain": "\"Ndili nayo\" = I have it.",
        "explainFr": "« Ndili nayo » = Je l'ai."
      },
      {
        "id": "ny-k3b5-q15",
        "type": "type-answer",
        "question": "Type \"To learn\" in Chichewa",
        "questionFr": "Écris « Apprendre » en chichewa",
        "correctAnswer": "Kuphunzira",
        "explain": "\"Kuphunzira\" = To learn.",
        "explainFr": "« Kuphunzira » = Apprendre."
      },
      {
        "id": "ny-k3b5-q16",
        "type": "multiple-choice",
        "question": "What does \"Ndilibe\" mean?",
        "questionFr": "Que veut dire « Ndilibe » ?",
        "correctAnswer": "I don't have it",
        "options": [
          "Lend me (polite)",
          "I have it",
          "I don't have it",
          "Table, desk"
        ],
        "correctAnswerFr": "Je n'en ai pas",
        "optionsFr": [
          "Prêtez-moi",
          "Je l'ai",
          "Je n'en ai pas",
          "Table, bureau"
        ],
        "explain": "\"Ndilibe\" = I don't have it.",
        "explainFr": "« Ndilibe » = Je n'en ai pas."
      },
      {
        "id": "ny-k3b5-q17",
        "type": "multiple-choice",
        "question": "What does \"Kalata\" mean?",
        "questionFr": "Que veut dire « Kalata » ?",
        "correctAnswer": "Letter",
        "options": [
          "Lesson",
          "To write",
          "To learn",
          "Letter"
        ],
        "correctAnswerFr": "Lettre",
        "optionsFr": [
          "Leçon",
          "Écrire",
          "Apprendre",
          "Lettre"
        ],
        "explain": "\"Kalata\" = Letter.",
        "explainFr": "« Kalata » = Lettre."
      },
      {
        "id": "ny-k3b5-q18",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Khalani pansi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Khalani pansi. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Stand up",
          "Take your bag",
          "Wipe the board"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Prends ton sac",
          "Efface le tableau"
        ],
        "explain": "Sit down, everyone.",
        "explainFr": "Asseyez-vous, tout le monde.",
        "act": {
          "scene": "school",
          "line": "Khalani pansi.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "ny-k3b5-q19",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Tsegula buku lako, werenga.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Tsegula buku lako, werenga. »",
        "correctAnswer": "Open your book",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Ouvre ton livre",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Open your book and read.",
        "explainFr": "Ouvre ton livre et lis.",
        "act": {
          "scene": "school",
          "line": "Tsegula buku lako, werenga."
        }
      },
      {
        "id": "ny-k3b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Kuwerenga\" mean?",
        "questionFr": "Que veut dire « Kuwerenga » ?",
        "correctAnswer": "To read, to count",
        "options": [
          "Pencil",
          "Lesson",
          "To read, to count",
          "To learn"
        ],
        "correctAnswerFr": "Lire, compter",
        "optionsFr": [
          "Crayon",
          "Leçon",
          "Lire, compter",
          "Apprendre"
        ],
        "explain": "\"Kuwerenga\" = To read, to count.",
        "explainFr": "« Kuwerenga » = Lire, compter."
      }
    ]
  },
  {
    "id": "ny-k3b-6",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A school day",
    "titleFr": "Une journée d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3b6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Tamverani! Imirirani!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Tamverani! Imirirani! »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Listen: stand up!",
        "explainFr": "Écoutez : levez-vous !",
        "act": {
          "scene": "school",
          "line": "Tamverani! Imirirani!"
        }
      },
      {
        "id": "ny-k3b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Pensulo\" mean?",
        "questionFr": "Que veut dire « Pensulo » ?",
        "correctAnswer": "Pencil",
        "options": [
          "Pencil",
          "To write",
          "Letter",
          "Lesson"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Crayon",
          "Écrire",
          "Lettre",
          "Leçon"
        ],
        "explain": "\"Pensulo\" = Pencil.",
        "explainFr": "« Pensulo » = Crayon."
      },
      {
        "id": "ny-k3b6-q3",
        "type": "type-answer",
        "question": "Type \"I don't have it\" in Chichewa",
        "questionFr": "Écris « Je n'en ai pas » en chichewa",
        "correctAnswer": "Ndilibe",
        "explain": "\"Ndilibe\" = I don't have it.",
        "explainFr": "« Ndilibe » = Je n'en ai pas."
      },
      {
        "id": "ny-k3b6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Khalani pansi, tsegulani mabuku.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Khalani pansi, tsegulani mabuku. »",
        "correctAnswer": "Open your book",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Ouvre ton livre",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Sit and open your books.",
        "explainFr": "Asseyez-vous et ouvrez vos livres.",
        "act": {
          "scene": "school",
          "line": "Khalani pansi, tsegulani mabuku."
        }
      },
      {
        "id": "ny-k3b6-q5",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "Sindikudziwa",
        "options": [
          "Sindikudziwa",
          "Ndikudziwa",
          "Mwachita bwino",
          "Zikomo"
        ]
      },
      {
        "id": "ny-k3b6-q6",
        "type": "multiple-choice",
        "question": "Chikondi: \"Ndibwerekeni pensulo yanu.\" What does she want?",
        "questionFr": "Chikondi : « Ndibwerekeni pensulo yanu. » Que veut-elle ?",
        "correctAnswer": "To borrow your pencil",
        "options": [
          "To borrow your pencil",
          "To buy your book",
          "To sit at your desk",
          "To go home"
        ],
        "correctAnswerFr": "Emprunter ton crayon",
        "optionsFr": [
          "Emprunter ton crayon",
          "Acheter ton livre",
          "S'asseoir à ton bureau",
          "Rentrer"
        ]
      },
      {
        "id": "ny-k3b6-q7",
        "type": "multiple-choice",
        "question": "Chikondi has no pencil. What does she ask you?",
        "questionFr": "Chikondi n'a pas de crayon. Que te demande-t-elle ?",
        "correctAnswer": "Ndibwerekeni pensulo",
        "options": [
          "Ndibwerekeni pensulo",
          "Khalani chete",
          "Mwachita bwino",
          "Sindikudziwa"
        ]
      },
      {
        "id": "ny-k3b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Kulemba\" mean?",
        "questionFr": "Que veut dire « Kulemba » ?",
        "correctAnswer": "To write",
        "options": [
          "To read, to count",
          "To learn",
          "Lesson",
          "To write"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Lire, compter",
          "Apprendre",
          "Leçon",
          "Écrire"
        ],
        "explain": "\"Kulemba\" = To write.",
        "explainFr": "« Kulemba » = Écrire."
      },
      {
        "id": "ny-k3b6-q9",
        "type": "multiple-choice",
        "question": "You need something to write with. What do you ask for?",
        "questionFr": "Il te faut de quoi écrire. Que demandes-tu ?",
        "correctAnswer": "Pensulo",
        "options": [
          "Pensulo",
          "Mpira",
          "Nthochi",
          "Nkhuni"
        ]
      },
      {
        "id": "ny-k3b6-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Lemba dzina lako pa bolodi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Lemba dzina lako pa bolodi. »",
        "correctAnswer": "Write your name on the board",
        "options": [
          "Sit down",
          "Stand up",
          "Wipe the board",
          "Write your name on the board"
        ],
        "correctAnswerFr": "Écris ton nom au tableau",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Efface le tableau",
          "Écris ton nom au tableau"
        ],
        "explain": "Write your name on the board.",
        "explainFr": "Écris ton nom au tableau.",
        "act": {
          "scene": "school",
          "line": "Lemba dzina lako pa bolodi.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ny-k3b6-q11",
        "type": "multiple-choice",
        "question": "What does \"Mofatsa\" mean?",
        "questionFr": "Que veut dire « Mofatsa » ?",
        "correctAnswer": "Gently, slowly",
        "options": [
          "I don't know",
          "I do not understand",
          "Say it again",
          "Gently, slowly"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Je ne sais pas",
          "Je ne comprends pas",
          "Répétez",
          "Doucement"
        ],
        "explain": "\"Mofatsa\" = Gently, slowly.",
        "explainFr": "« Mofatsa » = Doucement."
      },
      {
        "id": "ny-k3b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Chichewa?",
        "questionFr": "Comment dit-on « J'ai une question » en chichewa ?",
        "correctAnswer": "Ndili ndi funso",
        "options": [
          "Ndili ndi funso",
          "Sindikudziwa",
          "Sindikumva",
          "Ndikudziwa"
        ],
        "explain": "\"Funso\" = a question.",
        "explainFr": "« Funso » = une question."
      },
      {
        "id": "ny-k3b6-q13",
        "type": "multiple-choice",
        "question": "The teacher: \"Mwachita bwino!\" You answer:",
        "questionFr": "L'enseignant : « Mwachita bwino ! » Tu réponds :",
        "correctAnswer": "Zikomo",
        "options": [
          "Zikomo",
          "Mwachita bwino",
          "Pepani",
          "Ayi"
        ]
      },
      {
        "id": "ny-k3b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"To learn\" in Chichewa?",
        "questionFr": "Comment dit-on « Apprendre » en chichewa ?",
        "correctAnswer": "Kuphunzira",
        "options": [
          "Kuwerenga",
          "Phunziro",
          "Kulemba",
          "Kuphunzira"
        ],
        "explain": "\"Kuphunzira\" = To learn.",
        "explainFr": "« Kuphunzira » = Apprendre."
      },
      {
        "id": "ny-k3b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Ndili nayo\" mean?",
        "questionFr": "Que veut dire « Ndili nayo » ?",
        "correctAnswer": "I have it",
        "options": [
          "Table, desk",
          "Lend me (polite)",
          "Do you have a pencil?",
          "I have it"
        ],
        "correctAnswerFr": "Je l'ai",
        "optionsFr": [
          "Table, bureau",
          "Prêtez-moi",
          "Avez-vous un crayon ?",
          "Je l'ai"
        ],
        "explain": "\"Ndili nayo\" = I have it.",
        "explainFr": "« Ndili nayo » = Je l'ai."
      },
      {
        "id": "ny-k3b6-q16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nthawi yopuma! Tenga chikwama chako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nthawi yopuma! Tenga chikwama chako. »",
        "correctAnswer": "Take your bag",
        "options": [
          "Sit down",
          "Stand up",
          "Take your bag",
          "Write your name on the board"
        ],
        "correctAnswerFr": "Prends ton sac",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Prends ton sac",
          "Écris ton nom au tableau"
        ],
        "explain": "Break time: take your bag.",
        "explainFr": "La récré : prends ton sac.",
        "act": {
          "scene": "school",
          "line": "Nthawi yopuma! Tenga chikwama chako."
        }
      },
      {
        "id": "ny-k3b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Phunziro\" mean?",
        "questionFr": "Que veut dire « Phunziro » ?",
        "correctAnswer": "Lesson",
        "options": [
          "Pencil",
          "Letter",
          "To learn",
          "Lesson"
        ],
        "correctAnswerFr": "Leçon",
        "optionsFr": [
          "Crayon",
          "Lettre",
          "Apprendre",
          "Leçon"
        ],
        "explain": "\"Phunziro\" = Lesson.",
        "explainFr": "« Phunziro » = Leçon."
      },
      {
        "id": "ny-k3b6-q18",
        "type": "multiple-choice",
        "question": "What does \"Kuphunzira\" mean?",
        "questionFr": "Que veut dire « Kuphunzira » ?",
        "correctAnswer": "To learn",
        "options": [
          "To read, to count",
          "To write",
          "Lesson",
          "To learn"
        ],
        "correctAnswerFr": "Apprendre",
        "optionsFr": [
          "Lire, compter",
          "Écrire",
          "Leçon",
          "Apprendre"
        ],
        "explain": "\"Kuphunzira\" = To learn.",
        "explainFr": "« Kuphunzira » = Apprendre."
      },
      {
        "id": "ny-k3b6-q19",
        "type": "multiple-choice",
        "question": "What does \"Ndibwerekeni\" mean?",
        "questionFr": "Que veut dire « Ndibwerekeni » ?",
        "correctAnswer": "Lend me (polite)",
        "options": [
          "Lend me (polite)",
          "Table, desk",
          "Do you have a pencil?",
          "I have it"
        ],
        "correctAnswerFr": "Prêtez-moi",
        "optionsFr": [
          "Prêtez-moi",
          "Table, bureau",
          "Avez-vous un crayon ?",
          "Je l'ai"
        ],
        "explain": "\"Ndibwerekeni\" = Lend me (polite).",
        "explainFr": "« Ndibwerekeni » = Prêtez-moi."
      },
      {
        "id": "ny-k3b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Sindikudziwa\" mean?",
        "questionFr": "Que veut dire « Sindikudziwa » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I know",
          "Gently, slowly",
          "I don't know",
          "Say it again"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Je sais",
          "Doucement",
          "Je ne sais pas",
          "Répétez"
        ],
        "explain": "\"Ndikudziwa\" = I know; \"sindikudziwa\" = I do not know (si- at the start).",
        "explainFr": "« Ndikudziwa » = je sais ; « sindikudziwa » = je ne sais pas (si- au début)."
      }
    ]
  },
  {
    "id": "ny-k3b-7",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The classroom test",
    "titleFr": "L'épreuve de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3b7-q1",
        "type": "multiple-choice",
        "question": "The classroom test. The teacher asks a word you do not know. Best answer?",
        "questionFr": "L'épreuve de la classe. L'enseignant demande un mot que tu ne connais pas. Meilleure réponse ?",
        "correctAnswer": "Sindikudziwa, chonde bwerezani",
        "options": [
          "Sindikudziwa, chonde bwerezani",
          "Mwachita bwino",
          "Khalani chete",
          "Pitani bwino"
        ],
        "talk": {
          "who": "elder",
          "line": "Denga ndi chiyani?"
        }
      },
      {
        "id": "ny-k3b7-m1",
        "type": "type-answer",
        "question": "Type \"I don't have it\" in Chichewa",
        "questionFr": "Écris « Je n'en ai pas » en chichewa",
        "correctAnswer": "Ndilibe",
        "explain": "\"Ndilibe\" = I don't have it.",
        "explainFr": "« Ndilibe » = Je n'en ai pas."
      },
      {
        "id": "ny-k3b7-m2",
        "type": "multiple-choice",
        "question": "What does \"Tebulo\" mean?",
        "questionFr": "Que veut dire « Tebulo » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "Do you have a pencil?",
          "Break time",
          "Table, desk",
          "I have it"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Avez-vous un crayon ?",
          "La récréation",
          "Table, bureau",
          "Je l'ai"
        ],
        "explain": "\"Tebulo\" = Table, desk.",
        "explainFr": "« Tebulo » = Table, bureau."
      },
      {
        "id": "ny-k3b7-m3",
        "type": "multiple-choice",
        "question": "The teacher speaks too fast. What do you say?",
        "questionFr": "L'enseignant parle trop vite. Que dis-tu ?",
        "correctAnswer": "Chonde, bwerezani mofatsa",
        "options": [
          "Chonde, bwerezani mofatsa",
          "Sindikudziwa",
          "Mwachita bwino",
          "Khalani chete"
        ]
      },
      {
        "id": "ny-k3b7-m4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Tamverani! Imirirani!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Tamverani! Imirirani! »",
        "correctAnswer": "Stand up",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Listen: stand up!",
        "explainFr": "Écoutez : levez-vous !",
        "act": {
          "scene": "school",
          "line": "Tamverani! Imirirani!"
        }
      },
      {
        "id": "ny-k3b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Mwachita bwino\" mean?",
        "questionFr": "Que veut dire « Mwachita bwino » ?",
        "correctAnswer": "Well done (polite, or all)",
        "options": [
          "Sit down (all of you)",
          "Well done (polite, or all)",
          "Be quiet (all of you)",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Bravo (poli, ou à tous)",
        "optionsFr": [
          "Asseyez-vous",
          "Bravo (poli, ou à tous)",
          "Taisez-vous",
          "Écoutez"
        ],
        "explain": "\"Mwachita bwino\" = you did well.",
        "explainFr": "« Mwachita bwino » = vous avez bien fait."
      },
      {
        "id": "ny-k3b7-m6",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Chichewa",
        "questionFr": "Écris « Levez-vous » en chichewa",
        "correctAnswer": "Imirirani",
        "explain": "\"Imirirani\" = Stand up (all of you).",
        "explainFr": "« Imirirani » = Levez-vous."
      },
      {
        "id": "ny-k3b7-m7",
        "type": "multiple-choice",
        "question": "What does \"Khalani pansi\" mean?",
        "questionFr": "Que veut dire « Khalani pansi » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Sit down (all of you)",
          "Well done (to a friend)",
          "Well done (polite, or all)",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Asseyez-vous",
          "Bravo (à un ami)",
          "Bravo (poli, ou à tous)",
          "Écoutez"
        ],
        "explain": "\"Khalani pansi\" = Sit down (all of you).",
        "explainFr": "« Khalani pansi » = Asseyez-vous."
      },
      {
        "id": "ny-k3b7-m8",
        "type": "type-answer",
        "question": "Type \"To read, to count\" in Chichewa",
        "questionFr": "Écris « Lire, compter » en chichewa",
        "correctAnswer": "Kuwerenga",
        "explain": "\"Kuwerenga\" = To read, to count.",
        "explainFr": "« Kuwerenga » = Lire, compter."
      },
      {
        "id": "ny-k3b7-m9",
        "type": "multiple-choice",
        "question": "What does \"Kalata\" mean?",
        "questionFr": "Que veut dire « Kalata » ?",
        "correctAnswer": "Letter",
        "options": [
          "Lesson",
          "To write",
          "To learn",
          "Letter"
        ],
        "correctAnswerFr": "Lettre",
        "optionsFr": [
          "Leçon",
          "Écrire",
          "Apprendre",
          "Lettre"
        ],
        "explain": "\"Kalata\" = Letter.",
        "explainFr": "« Kalata » = Lettre."
      },
      {
        "id": "ny-k3b7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Chichewa?",
        "questionFr": "Comment dit-on « Je sais » en chichewa ?",
        "correctAnswer": "Ndikudziwa",
        "options": [
          "Sindikudziwa",
          "Ndikudziwa",
          "Bwerezani",
          "Sindikumva"
        ],
        "explain": "\"Ndikudziwa\" = I know.",
        "explainFr": "« Ndikudziwa » = Je sais."
      },
      {
        "id": "ny-k3b7-m11",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "Ndikudziwa",
        "options": [
          "Ndikudziwa",
          "Sindikudziwa",
          "Sindikumva",
          "Bwerezani"
        ]
      },
      {
        "id": "ny-k3b7-m12",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Khalani pansi, tsegulani mabuku.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Khalani pansi, tsegulani mabuku. »",
        "correctAnswer": "Open your book",
        "options": [
          "Sit down",
          "Stand up",
          "Point at the board",
          "Open your book"
        ],
        "correctAnswerFr": "Ouvre ton livre",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Montre le tableau",
          "Ouvre ton livre"
        ],
        "explain": "Sit and open your books.",
        "explainFr": "Asseyez-vous et ouvrez vos livres.",
        "act": {
          "scene": "school",
          "line": "Khalani pansi, tsegulani mabuku."
        }
      },
      {
        "id": "ny-k3b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Chichewa?",
        "questionFr": "Comment dit-on « Taisez-vous » en chichewa ?",
        "correctAnswer": "Khalani chete",
        "options": [
          "Mwachita bwino",
          "Tamverani",
          "Khalani pansi",
          "Khalani chete"
        ],
        "explain": "\"Chete\" = quiet, silent.",
        "explainFr": "« Chete » = silencieux."
      },
      {
        "id": "ny-k3b7-m14",
        "type": "multiple-choice",
        "question": "What does \"Nthawi yopuma\" mean?",
        "questionFr": "Que veut dire « Nthawi yopuma » ?",
        "correctAnswer": "Break time",
        "options": [
          "I have it",
          "I don't have it",
          "Table, desk",
          "Break time"
        ],
        "correctAnswerFr": "La récréation",
        "optionsFr": [
          "Je l'ai",
          "Je n'en ai pas",
          "Table, bureau",
          "La récréation"
        ],
        "explain": "\"Nthawi\" = time, \"yopuma\" = of resting.",
        "explainFr": "« Nthawi » = temps, « yopuma » = de repos."
      },
      {
        "id": "ny-k3b7-m15",
        "type": "multiple-choice",
        "question": "The teacher says \"Werengani buku.\" What must you do?",
        "questionFr": "L'enseignant dit « Werengani buku. » Que dois-tu faire ?",
        "correctAnswer": "Read the book",
        "options": [
          "Read the book",
          "Close the book",
          "Write a letter",
          "Go home"
        ],
        "correctAnswerFr": "Lire le livre",
        "optionsFr": [
          "Lire le livre",
          "Fermer le livre",
          "Écrire une lettre",
          "Rentrer"
        ]
      },
      {
        "id": "ny-k3b7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Chichewa?",
        "questionFr": "Comment dit-on « Répétez » en chichewa ?",
        "correctAnswer": "Bwerezani",
        "options": [
          "Mofatsa",
          "Sindikumva",
          "Bwerezani",
          "Sindikudziwa"
        ],
        "explain": "\"Bwerezani\" = Say it again.",
        "explainFr": "« Bwerezani » = Répétez."
      },
      {
        "id": "ny-k3b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me (polite)\" in Chichewa?",
        "questionFr": "Comment dit-on « Prêtez-moi » en chichewa ?",
        "correctAnswer": "Ndibwerekeni",
        "options": [
          "Muli ndi pensulo?",
          "Ndilibe",
          "Tebulo",
          "Ndibwerekeni"
        ],
        "explain": "\"Ndibwerekeni\" = Lend me (polite).",
        "explainFr": "« Ndibwerekeni » = Prêtez-moi."
      },
      {
        "id": "ny-k3b7-m18",
        "type": "multiple-choice",
        "question": "What does \"Kuwerenga\" mean?",
        "questionFr": "Que veut dire « Kuwerenga » ?",
        "correctAnswer": "To read, to count",
        "options": [
          "Pencil",
          "Lesson",
          "To read, to count",
          "To learn"
        ],
        "correctAnswerFr": "Lire, compter",
        "optionsFr": [
          "Crayon",
          "Leçon",
          "Lire, compter",
          "Apprendre"
        ],
        "explain": "\"Kuwerenga\" = To read, to count.",
        "explainFr": "« Kuwerenga » = Lire, compter."
      },
      {
        "id": "ny-k3b7-q20",
        "type": "multiple-choice",
        "question": "The teacher smiles: \"Mwaphunzira bwino!\" What does he say?",
        "questionFr": "L'enseignant sourit : « Mwaphunzira bwino ! » Que dit-il ?",
        "correctAnswer": "You learned well!",
        "options": [
          "You learned well!",
          "You are late!",
          "Go home!",
          "Be quiet!"
        ],
        "correctAnswerFr": "Tu as bien appris !",
        "optionsFr": [
          "Tu as bien appris !",
          "Tu es en retard !",
          "Rentre !",
          "Tais-toi !"
        ],
        "talk": {
          "who": "elder",
          "line": "Mwaphunzira bwino!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ny-k3c-1",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Khumi ndi imodzi: numbers 8-15",
    "titleFr": "Khumi ndi imodzi : les nombres 8-15",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3c1-q1",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Chichewa?",
        "questionFr": "Comment se forme « onze » en chichewa ?",
        "correctAnswer": "Ten and one: khumi ndi imodzi",
        "options": [
          "Ten and one: khumi ndi imodzi",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix et un : khumi ndi imodzi",
        "optionsFr": [
          "Dix et un : khumi ndi imodzi",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "ny-k3c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi imodzi\" mean?",
        "questionFr": "Que veut dire « Khumi ndi imodzi » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Fifteen",
          "Fourteen",
          "Eleven",
          "Eight"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Quinze",
          "Quatorze",
          "Onze",
          "Huit"
        ],
        "explain": "\"Khumi ndi imodzi\" = ten and one: eleven.",
        "explainFr": "« Khumi ndi imodzi » = dix et un : onze."
      },
      {
        "id": "ny-k3c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi ziwiri\" mean?",
        "questionFr": "Que veut dire « Khumi ndi ziwiri » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Fifteen",
          "Twelve",
          "Eleven",
          "Fourteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Quinze",
          "Douze",
          "Onze",
          "Quatorze"
        ],
        "explain": "\"Khumi ndi ziwiri\" = Twelve.",
        "explainFr": "« Khumi ndi ziwiri » = Douze."
      },
      {
        "id": "ny-k3c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zitatu\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zitatu » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Eleven",
          "Eight",
          "Thirteen",
          "Fifteen"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Onze",
          "Huit",
          "Treize",
          "Quinze"
        ],
        "explain": "\"Khumi ndi zitatu\" = Thirteen.",
        "explainFr": "« Khumi ndi zitatu » = Treize."
      },
      {
        "id": "ny-k3c1-q5",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndipatseni nthochi zisanu ndi zitatu.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndipatseni nthochi zisanu ndi zitatu. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Zisanu ndi zitatu\" = five and three: eight.",
        "explainFr": "« Zisanu ndi zitatu » = cinq et trois : huit.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni nthochi zisanu ndi zitatu.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zinayi\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zinayi » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Thirteen",
          "Eight",
          "Fourteen",
          "Eleven"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Treize",
          "Huit",
          "Quatorze",
          "Onze"
        ],
        "explain": "\"Khumi ndi zinayi\" = Fourteen.",
        "explainFr": "« Khumi ndi zinayi » = Quatorze."
      },
      {
        "id": "ny-k3c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zisanu\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zisanu » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Fifteen",
          "Twelve",
          "Fourteen",
          "Eleven"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Quinze",
          "Douze",
          "Quatorze",
          "Onze"
        ],
        "explain": "\"Khumi ndi zisanu\" = Fifteen.",
        "explainFr": "« Khumi ndi zisanu » = Quinze."
      },
      {
        "id": "ny-k3c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Zisanu ndi zitatu\" mean?",
        "questionFr": "Que veut dire « Zisanu ndi zitatu » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eleven",
          "Twelve",
          "Eight",
          "Fourteen"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Onze",
          "Douze",
          "Huit",
          "Quatorze"
        ],
        "explain": "\"Zisanu ndi zitatu\" = Eight.",
        "explainFr": "« Zisanu ndi zitatu » = Huit."
      },
      {
        "id": "ny-k3c1-q9",
        "type": "multiple-choice",
        "question": "Agogo Banda asks: \"Nthochi zisanu ndi zinayi, chonde.\" Give the right number.",
        "questionFr": "Agogo Banda demande : « Nthochi zisanu ndi zinayi, chonde. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Zisanu ndi zinayi\" = five and four: nine.",
        "explainFr": "« Zisanu ndi zinayi » = cinq et quatre : neuf.",
        "act": {
          "scene": "food",
          "line": "Nthochi zisanu ndi zinayi, chonde.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Chichewa?",
        "questionFr": "Comment dit-on « Huit » en chichewa ?",
        "correctAnswer": "Zisanu ndi zitatu",
        "options": [
          "Khumi ndi zinayi",
          "Khumi ndi imodzi",
          "Khumi ndi zitatu",
          "Zisanu ndi zitatu"
        ],
        "explain": "\"Zisanu ndi zitatu\" = Eight.",
        "explainFr": "« Zisanu ndi zitatu » = Huit."
      },
      {
        "id": "ny-k3c1-q11",
        "type": "type-answer",
        "question": "Type \"Thirteen\" in Chichewa",
        "questionFr": "Écris « Treize » en chichewa",
        "correctAnswer": "Khumi ndi zitatu",
        "explain": "\"Khumi ndi zitatu\" = Thirteen.",
        "explainFr": "« Khumi ndi zitatu » = Treize."
      },
      {
        "id": "ny-k3c1-q12",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Chichewa",
        "questionFr": "Écris « Douze » en chichewa",
        "correctAnswer": "Khumi ndi ziwiri",
        "explain": "\"Khumi ndi ziwiri\" = Twelve.",
        "explainFr": "« Khumi ndi ziwiri » = Douze."
      },
      {
        "id": "ny-k3c1-q13",
        "type": "multiple-choice",
        "question": "What is \"khumi ndi ziwiri\"?",
        "questionFr": "Que vaut « khumi ndi ziwiri » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "ny-k3c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Treize » en chichewa ?",
        "correctAnswer": "Khumi ndi zitatu",
        "options": [
          "Zisanu ndi zitatu",
          "Khumi ndi zinayi",
          "Khumi ndi ziwiri",
          "Khumi ndi zitatu"
        ],
        "explain": "\"Khumi ndi zitatu\" = Thirteen.",
        "explainFr": "« Khumi ndi zitatu » = Treize."
      },
      {
        "id": "ny-k3c1-q15",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Chichewa",
        "questionFr": "Écris « Onze » en chichewa",
        "correctAnswer": "Khumi ndi imodzi",
        "explain": "\"Khumi ndi imodzi\" = ten and one: eleven.",
        "explainFr": "« Khumi ndi imodzi » = dix et un : onze."
      },
      {
        "id": "ny-k3c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Chichewa?",
        "questionFr": "Comment dit-on « Onze » en chichewa ?",
        "correctAnswer": "Khumi ndi imodzi",
        "options": [
          "Khumi ndi zitatu",
          "Khumi ndi zisanu",
          "Khumi ndi imodzi",
          "Zisanu ndi zitatu"
        ],
        "explain": "\"Khumi ndi imodzi\" = ten and one: eleven.",
        "explainFr": "« Khumi ndi imodzi » = dix et un : onze."
      },
      {
        "id": "ny-k3c1-q17",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndibweretsereni mbale khumi.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndibweretsereni mbale khumi. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Ten plates: a big family!",
        "explainFr": "Dix assiettes : une grande famille !",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni mbale khumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ny-k3c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Quatorze » en chichewa ?",
        "correctAnswer": "Khumi ndi zinayi",
        "options": [
          "Zisanu ndi zitatu",
          "Khumi ndi ziwiri",
          "Khumi ndi zinayi",
          "Khumi ndi zitatu"
        ],
        "explain": "\"Khumi ndi zinayi\" = Fourteen.",
        "explainFr": "« Khumi ndi zinayi » = Quatorze."
      },
      {
        "id": "ny-k3c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Chichewa?",
        "questionFr": "Comment dit-on « Douze » en chichewa ?",
        "correctAnswer": "Khumi ndi ziwiri",
        "options": [
          "Khumi ndi imodzi",
          "Zisanu ndi zitatu",
          "Khumi ndi ziwiri",
          "Khumi ndi zinayi"
        ],
        "explain": "\"Khumi ndi ziwiri\" = Twelve.",
        "explainFr": "« Khumi ndi ziwiri » = Douze."
      },
      {
        "id": "ny-k3c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Quinze » en chichewa ?",
        "correctAnswer": "Khumi ndi zisanu",
        "options": [
          "Khumi ndi ziwiri",
          "Khumi ndi imodzi",
          "Zisanu ndi zitatu",
          "Khumi ndi zisanu"
        ],
        "explain": "\"Khumi ndi zisanu\" = Fifteen.",
        "explainFr": "« Khumi ndi zisanu » = Quinze."
      }
    ]
  },
  {
    "id": "ny-k3c-2",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Makumi awiri: numbers to twenty",
    "titleFr": "Makumi awiri : les nombres jusqu'à vingt",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3c2-q1",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zisanu ndi imodzi\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zisanu ndi imodzi » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Sixteen",
          "All of us",
          "Seventeen",
          "Eighteen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Seize",
          "Nous tous",
          "Dix-sept",
          "Dix-huit"
        ],
        "explain": "\"Khumi ndi zisanu ndi imodzi\" = Sixteen.",
        "explainFr": "« Khumi ndi zisanu ndi imodzi » = Seize."
      },
      {
        "id": "ny-k3c2-q2",
        "type": "multiple-choice",
        "question": "Which number is \"makumi awiri\"?",
        "questionFr": "Quel nombre est « makumi awiri » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "ny-k3c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zisanu ndi ziwiri\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zisanu ndi ziwiri » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Seventeen",
          "Nineteen",
          "Sixteen",
          "Twenty"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-sept",
          "Dix-neuf",
          "Seize",
          "Vingt"
        ],
        "explain": "\"Khumi ndi zisanu ndi ziwiri\" = Seventeen.",
        "explainFr": "« Khumi ndi zisanu ndi ziwiri » = Dix-sept."
      },
      {
        "id": "ny-k3c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zisanu ndi zitatu\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zisanu ndi zitatu » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "All of us",
          "Eighteen",
          "Number",
          "Seventeen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Nous tous",
          "Dix-huit",
          "Nombre",
          "Dix-sept"
        ],
        "explain": "\"Khumi ndi zisanu ndi zitatu\" = Eighteen.",
        "explainFr": "« Khumi ndi zisanu ndi zitatu » = Dix-huit."
      },
      {
        "id": "ny-k3c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zisanu ndi zinayi\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zisanu ndi zinayi » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "Seventeen",
          "Sixteen",
          "Nineteen",
          "Twenty"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Dix-sept",
          "Seize",
          "Dix-neuf",
          "Vingt"
        ],
        "explain": "\"Khumi ndi zisanu ndi zinayi\" = Nineteen.",
        "explainFr": "« Khumi ndi zisanu ndi zinayi » = Dix-neuf."
      },
      {
        "id": "ny-k3c2-q6",
        "type": "multiple-choice",
        "question": "Count on: khumi ndi zisanu, khumi ndi zisanu ndi imodzi, ...?",
        "questionFr": "Continue : khumi ndi zisanu, khumi ndi zisanu ndi imodzi, ... ?",
        "correctAnswer": "Khumi ndi zisanu ndi ziwiri",
        "options": [
          "Khumi ndi zisanu ndi ziwiri",
          "Khumi ndi zinayi",
          "Makumi awiri",
          "Khumi ndi imodzi"
        ]
      },
      {
        "id": "ny-k3c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Makumi awiri\" mean?",
        "questionFr": "Que veut dire « Makumi awiri » ?",
        "correctAnswer": "Twenty",
        "options": [
          "All of us",
          "Twenty",
          "Eighteen",
          "Nineteen"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Nous tous",
          "Vingt",
          "Dix-huit",
          "Dix-neuf"
        ],
        "explain": "\"Makumi awiri\" = two tens: twenty.",
        "explainFr": "« Makumi awiri » = deux dizaines : vingt."
      },
      {
        "id": "ny-k3c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Tonse\" mean?",
        "questionFr": "Que veut dire « Tonse » ?",
        "correctAnswer": "All of us",
        "options": [
          "All of us",
          "Twenty",
          "Seventeen",
          "Sixteen"
        ],
        "correctAnswerFr": "Nous tous",
        "optionsFr": [
          "Nous tous",
          "Vingt",
          "Dix-sept",
          "Seize"
        ],
        "explain": "\"Tonse\" = All of us.",
        "explainFr": "« Tonse » = Nous tous."
      },
      {
        "id": "ny-k3c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Nambala\" mean?",
        "questionFr": "Que veut dire « Nambala » ?",
        "correctAnswer": "Number",
        "options": [
          "Seventeen",
          "Twenty",
          "Number",
          "Sixteen"
        ],
        "correctAnswerFr": "Nombre",
        "optionsFr": [
          "Dix-sept",
          "Vingt",
          "Nombre",
          "Seize"
        ],
        "explain": "\"Nambala\" = Number.",
        "explainFr": "« Nambala » = Nombre."
      },
      {
        "id": "ny-k3c2-q10",
        "type": "multiple-choice",
        "question": "Chikondi has 19 oranges. How does she say 19?",
        "questionFr": "Chikondi a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "Khumi ndi zisanu ndi zinayi",
        "options": [
          "Khumi ndi zisanu ndi zinayi",
          "Khumi ndi zisanu ndi zitatu",
          "Zisanu ndi zinayi",
          "Makumi awiri"
        ]
      },
      {
        "id": "ny-k3c2-q11",
        "type": "type-answer",
        "question": "Type \"Twenty\" in Chichewa",
        "questionFr": "Écris « Vingt » en chichewa",
        "correctAnswer": "Makumi awiri",
        "explain": "\"Makumi awiri\" = two tens: twenty.",
        "explainFr": "« Makumi awiri » = deux dizaines : vingt."
      },
      {
        "id": "ny-k3c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"All of us\" in Chichewa?",
        "questionFr": "Comment dit-on « Nous tous » en chichewa ?",
        "correctAnswer": "Tonse",
        "options": [
          "Khumi ndi zisanu ndi zinayi",
          "Khumi ndi zisanu ndi ziwiri",
          "Khumi ndi zisanu ndi imodzi",
          "Tonse"
        ],
        "explain": "\"Tonse\" = All of us.",
        "explainFr": "« Tonse » = Nous tous."
      },
      {
        "id": "ny-k3c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Chichewa?",
        "questionFr": "Comment dit-on « Vingt » en chichewa ?",
        "correctAnswer": "Makumi awiri",
        "options": [
          "Khumi ndi zisanu ndi ziwiri",
          "Khumi ndi zisanu ndi imodzi",
          "Makumi awiri",
          "Khumi ndi zisanu ndi zitatu"
        ],
        "explain": "\"Makumi awiri\" = two tens: twenty.",
        "explainFr": "« Makumi awiri » = deux dizaines : vingt."
      },
      {
        "id": "ny-k3c2-q14",
        "type": "multiple-choice",
        "question": "Kondwani counts 20 mangoes on the tree. How does he say 20?",
        "questionFr": "Kondwani compte 20 mangues sur l'arbre. Comment dit-il 20 ?",
        "correctAnswer": "Makumi awiri",
        "options": [
          "Makumi awiri",
          "Khumi ndi ziwiri",
          "Ziwiri",
          "Khumi"
        ]
      },
      {
        "id": "ny-k3c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Chichewa?",
        "questionFr": "Comment dit-on « Dix-sept » en chichewa ?",
        "correctAnswer": "Khumi ndi zisanu ndi ziwiri",
        "options": [
          "Khumi ndi zisanu ndi ziwiri",
          "Tonse",
          "Khumi ndi zisanu ndi zitatu",
          "Makumi awiri"
        ],
        "explain": "\"Khumi ndi zisanu ndi ziwiri\" = Seventeen.",
        "explainFr": "« Khumi ndi zisanu ndi ziwiri » = Dix-sept."
      },
      {
        "id": "ny-k3c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Seize » en chichewa ?",
        "correctAnswer": "Khumi ndi zisanu ndi imodzi",
        "options": [
          "Khumi ndi zisanu ndi zinayi",
          "Nambala",
          "Khumi ndi zisanu ndi imodzi",
          "Khumi ndi zisanu ndi ziwiri"
        ],
        "explain": "\"Khumi ndi zisanu ndi imodzi\" = Sixteen.",
        "explainFr": "« Khumi ndi zisanu ndi imodzi » = Seize."
      },
      {
        "id": "ny-k3c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Number\" in Chichewa?",
        "questionFr": "Comment dit-on « Nombre » en chichewa ?",
        "correctAnswer": "Nambala",
        "options": [
          "Khumi ndi zisanu ndi zinayi",
          "Makumi awiri",
          "Khumi ndi zisanu ndi zitatu",
          "Nambala"
        ],
        "explain": "\"Nambala\" = Number.",
        "explainFr": "« Nambala » = Nombre."
      },
      {
        "id": "ny-k3c2-q18",
        "type": "multiple-choice",
        "question": "\"Tonse tili makumi awiri.\" How many are you?",
        "questionFr": "« Tonse tili makumi awiri. » Combien êtes-vous ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "10",
          "2"
        ],
        "explain": "\"Tonse\" = all of us, \"tili\" = we are.",
        "explainFr": "« Tonse » = nous tous, « tili » = nous sommes."
      },
      {
        "id": "ny-k3c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Dix-huit » en chichewa ?",
        "correctAnswer": "Khumi ndi zisanu ndi zitatu",
        "options": [
          "Khumi ndi zisanu ndi zitatu",
          "Khumi ndi zisanu ndi imodzi",
          "Khumi ndi zisanu ndi zinayi",
          "Tonse"
        ],
        "explain": "\"Khumi ndi zisanu ndi zitatu\" = Eighteen.",
        "explainFr": "« Khumi ndi zisanu ndi zitatu » = Dix-huit."
      },
      {
        "id": "ny-k3c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Dix-neuf » en chichewa ?",
        "correctAnswer": "Khumi ndi zisanu ndi zinayi",
        "options": [
          "Tonse",
          "Khumi ndi zisanu ndi imodzi",
          "Makumi awiri",
          "Khumi ndi zisanu ndi zinayi"
        ],
        "explain": "\"Khumi ndi zisanu ndi zinayi\" = Nineteen.",
        "explainFr": "« Khumi ndi zisanu ndi zinayi » = Dix-neuf."
      }
    ]
  },
  {
    "id": "ny-k3c-3",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Muli ndi zaka zingati? How old are you?",
    "titleFr": "Muli ndi zaka zingati ? Quel âge as-tu ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3c3-q1",
        "type": "multiple-choice",
        "question": "Kondwani: \"Muli ndi zaka zingati?\" What does he ask?",
        "questionFr": "Kondwani : « Muli ndi zaka zingati ? » Que demande-t-il ?",
        "correctAnswer": "How old are you?",
        "options": [
          "How old are you?",
          "What is your name?",
          "Where do you live?",
          "How much is it?"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Comment tu t'appelles ?",
          "Où habites-tu ?",
          "Combien ça coûte ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Muli ndi zaka zingati?",
          "reply": "Ndili ndi zaka khumi ndi ziwiri!"
        }
      },
      {
        "id": "ny-k3c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Muli ndi zaka zingati?\" mean?",
        "questionFr": "Que veut dire « Muli ndi zaka zingati? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "The older one",
          "I am ... years old",
          "Years",
          "How old are you?"
        ],
        "correctAnswerFr": "Quel âge avez-vous ?",
        "optionsFr": [
          "L'aîné",
          "J'ai ... ans",
          "Ans",
          "Quel âge avez-vous ?"
        ],
        "explain": "\"Muli ndi zaka zingati?\" = you have how many years?",
        "explainFr": "« Muli ndi zaka zingati ? » = vous avez combien d'années ?"
      },
      {
        "id": "ny-k3c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ndili ndi zaka\" mean?",
        "questionFr": "Que veut dire « Ndili ndi zaka » ?",
        "correctAnswer": "I am ... years old",
        "options": [
          "I am ... years old",
          "Years",
          "The younger one, small",
          "How old are you?"
        ],
        "correctAnswerFr": "J'ai ... ans",
        "optionsFr": [
          "J'ai ... ans",
          "Ans",
          "Le plus jeune, petit",
          "Quel âge avez-vous ?"
        ],
        "explain": "\"Ndili ndi zaka khumi\" = I am ten. The number comes after zaka: zaka khumi ndi ziwiri = 12 years.",
        "explainFr": "« Ndili ndi zaka khumi » = j'ai dix ans. Le nombre vient après zaka : zaka khumi ndi ziwiri = 12 ans."
      },
      {
        "id": "ny-k3c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Zaka\" mean?",
        "questionFr": "Que veut dire « Zaka » ?",
        "correctAnswer": "Years",
        "options": [
          "How old are you?",
          "I am ... years old",
          "Years",
          "Year"
        ],
        "correctAnswerFr": "Ans",
        "optionsFr": [
          "Quel âge avez-vous ?",
          "J'ai ... ans",
          "Ans",
          "Année"
        ],
        "explain": "\"Zaka\" = Years.",
        "explainFr": "« Zaka » = Ans."
      },
      {
        "id": "ny-k3c3-q5",
        "type": "multiple-choice",
        "question": "Kondwani: \"Ndili ndi zaka khumi ndi ziwiri.\" How old is he?",
        "questionFr": "Kondwani : « Ndili ndi zaka khumi ndi ziwiri. » Quel âge a-t-il ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "ny-k3c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Chaka\" mean?",
        "questionFr": "Que veut dire « Chaka » ?",
        "correctAnswer": "Year",
        "options": [
          "How old are you?",
          "Year",
          "Years",
          "The older one"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "Quel âge avez-vous ?",
          "Année",
          "Ans",
          "L'aîné"
        ],
        "explain": "\"Chaka\" = Year.",
        "explainFr": "« Chaka » = Année."
      },
      {
        "id": "ny-k3c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Mkulu\" mean?",
        "questionFr": "Que veut dire « Mkulu » ?",
        "correctAnswer": "The older one",
        "options": [
          "Years",
          "I am ... years old",
          "How old are you?",
          "The older one"
        ],
        "correctAnswerFr": "L'aîné",
        "optionsFr": [
          "Ans",
          "J'ai ... ans",
          "Quel âge avez-vous ?",
          "L'aîné"
        ],
        "explain": "\"Mkulu\" = The older one.",
        "explainFr": "« Mkulu » = L'aîné."
      },
      {
        "id": "ny-k3c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Wamng'ono\" mean?",
        "questionFr": "Que veut dire « Wamng'ono » ?",
        "correctAnswer": "The younger one, small",
        "options": [
          "Year",
          "Years",
          "I am ... years old",
          "The younger one, small"
        ],
        "correctAnswerFr": "Le plus jeune, petit",
        "optionsFr": [
          "Année",
          "Ans",
          "J'ai ... ans",
          "Le plus jeune, petit"
        ],
        "explain": "\"Wamng'ono\" = The younger one, small.",
        "explainFr": "« Wamng'ono » = Le plus jeune, petit."
      },
      {
        "id": "ny-k3c3-q9",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "Ndili ndi zaka khumi"
      },
      {
        "id": "ny-k3c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Chichewa?",
        "questionFr": "Comment dit-on « Quel âge avez-vous ? » en chichewa ?",
        "correctAnswer": "Muli ndi zaka zingati?",
        "options": [
          "Muli ndi zaka zingati?",
          "Chaka",
          "Mkulu",
          "Zaka"
        ],
        "explain": "\"Muli ndi zaka zingati?\" = you have how many years?",
        "explainFr": "« Muli ndi zaka zingati ? » = vous avez combien d'années ?"
      },
      {
        "id": "ny-k3c3-q11",
        "type": "type-answer",
        "question": "Type \"Year\" in Chichewa",
        "questionFr": "Écris « Année » en chichewa",
        "correctAnswer": "Chaka",
        "explain": "\"Chaka\" = Year.",
        "explainFr": "« Chaka » = Année."
      },
      {
        "id": "ny-k3c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Chichewa?",
        "questionFr": "Comment dit-on « Année » en chichewa ?",
        "correctAnswer": "Chaka",
        "options": [
          "Wamng'ono",
          "Muli ndi zaka zingati?",
          "Chaka",
          "Mkulu"
        ],
        "explain": "\"Chaka\" = Year.",
        "explainFr": "« Chaka » = Année."
      },
      {
        "id": "ny-k3c3-q13",
        "type": "multiple-choice",
        "question": "Chikondi is 14, Kondwani 12. Who is the \"mkulu\"?",
        "questionFr": "Chikondi a 14 ans, Kondwani 12. Qui est le « mkulu » ?",
        "correctAnswer": "Chikondi",
        "options": [
          "Chikondi",
          "Kondwani",
          "Both",
          "Nobody"
        ],
        "correctAnswerFr": "Chikondi",
        "optionsFr": [
          "Chikondi",
          "Kondwani",
          "Les deux",
          "Personne"
        ],
        "explain": "\"Mkulu\" = the older one: Chikondi. Kondwani is the \"wamng'ono\", the younger one.",
        "explainFr": "« Mkulu » = l'aînée : Chikondi. Kondwani est le « wamng'ono », le plus jeune."
      },
      {
        "id": "ny-k3c3-q14",
        "type": "type-answer",
        "question": "Type \"I am ... years old\" in Chichewa",
        "questionFr": "Écris « J'ai ... ans » en chichewa",
        "correctAnswer": "Ndili ndi zaka",
        "explain": "\"Ndili ndi zaka khumi\" = I am ten. The number comes after zaka: zaka khumi ndi ziwiri = 12 years.",
        "explainFr": "« Ndili ndi zaka khumi » = j'ai dix ans. Le nombre vient après zaka : zaka khumi ndi ziwiri = 12 ans."
      },
      {
        "id": "ny-k3c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I am ... years old\" in Chichewa?",
        "questionFr": "Comment dit-on « J'ai ... ans » en chichewa ?",
        "correctAnswer": "Ndili ndi zaka",
        "options": [
          "Ndili ndi zaka",
          "Chaka",
          "Muli ndi zaka zingati?",
          "Zaka"
        ],
        "explain": "\"Ndili ndi zaka khumi\" = I am ten. The number comes after zaka: zaka khumi ndi ziwiri = 12 years.",
        "explainFr": "« Ndili ndi zaka khumi » = j'ai dix ans. Le nombre vient après zaka : zaka khumi ndi ziwiri = 12 ans."
      },
      {
        "id": "ny-k3c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"The younger one, small\" in Chichewa?",
        "questionFr": "Comment dit-on « Le plus jeune, petit » en chichewa ?",
        "correctAnswer": "Wamng'ono",
        "options": [
          "Wamng'ono",
          "Zaka",
          "Chaka",
          "Muli ndi zaka zingati?"
        ],
        "explain": "\"Wamng'ono\" = The younger one, small.",
        "explainFr": "« Wamng'ono » = Le plus jeune, petit."
      },
      {
        "id": "ny-k3c3-q17",
        "type": "multiple-choice",
        "question": "Agogo: \"Ndili ndi zaka makumi asanu ndi awiri.\" Is he young?",
        "questionFr": "Agogo : « Ndili ndi zaka makumi asanu ndi awiri. » Est-il jeune ?",
        "correctAnswer": "No, he is 70",
        "options": [
          "No, he is 70",
          "Yes, he is 7",
          "Yes, he is 17",
          "No, he is 20"
        ],
        "correctAnswerFr": "Non, il a 70 ans",
        "optionsFr": [
          "Non, il a 70 ans",
          "Oui, il a 7 ans",
          "Oui, il a 17 ans",
          "Non, il a 20 ans"
        ],
        "explain": "\"Makumi asanu ndi awiri\" = (five and two) tens: seventy.",
        "explainFr": "« Makumi asanu ndi awiri » = (cinq et deux) dizaines : soixante-dix."
      },
      {
        "id": "ny-k3c3-q18",
        "type": "type-answer",
        "question": "Type \"Years\" in Chichewa",
        "questionFr": "Écris « Ans » en chichewa",
        "correctAnswer": "Zaka",
        "explain": "\"Zaka\" = Years.",
        "explainFr": "« Zaka » = Ans."
      },
      {
        "id": "ny-k3c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"The older one\" in Chichewa?",
        "questionFr": "Comment dit-on « L'aîné » en chichewa ?",
        "correctAnswer": "Mkulu",
        "options": [
          "Ndili ndi zaka",
          "Wamng'ono",
          "Zaka",
          "Mkulu"
        ],
        "explain": "\"Mkulu\" = The older one.",
        "explainFr": "« Mkulu » = L'aîné."
      },
      {
        "id": "ny-k3c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Years\" in Chichewa?",
        "questionFr": "Comment dit-on « Ans » en chichewa ?",
        "correctAnswer": "Zaka",
        "options": [
          "Chaka",
          "Zaka",
          "Wamng'ono",
          "Muli ndi zaka zingati?"
        ],
        "explain": "\"Zaka\" = Years.",
        "explainFr": "« Zaka » = Ans."
      }
    ]
  },
  {
    "id": "ny-k3c-4",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Tsiku lobadwa labwino! Birthdays",
    "titleFr": "Tsiku lobadwa labwino ! Les anniversaires",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3c4-q1",
        "type": "multiple-choice",
        "question": "Chikondi: \"Lero ndi tsiku langa lobadwa!\" What do you say?",
        "questionFr": "Chikondi : « Lero ndi tsiku langa lobadwa ! » Que dis-tu ?",
        "correctAnswer": "Tsiku lobadwa labwino!",
        "options": [
          "Tsiku lobadwa labwino!",
          "Pitani bwino!",
          "Pepani!",
          "Khalani chete!"
        ],
        "talk": {
          "who": "ada",
          "line": "Lero ndi tsiku langa lobadwa!",
          "wave": true,
          "reply": "Zikomo!"
        }
      },
      {
        "id": "ny-k3c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Tsiku lobadwa\" mean?",
        "questionFr": "Que veut dire « Tsiku lobadwa » ?",
        "correctAnswer": "Birthday",
        "options": [
          "Gift",
          "Joy",
          "Birthday",
          "Happy birthday"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Cadeau",
          "Joie",
          "Anniversaire",
          "Joyeux anniversaire"
        ],
        "explain": "\"Tsiku\" = day, \"lobadwa\" = of being born.",
        "explainFr": "« Tsiku » = jour, « lobadwa » = de la naissance."
      },
      {
        "id": "ny-k3c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Tsiku lobadwa labwino\" mean?",
        "questionFr": "Que veut dire « Tsiku lobadwa labwino » ?",
        "correctAnswer": "Happy birthday",
        "options": [
          "God bless you",
          "Gift",
          "Happy birthday",
          "Joy"
        ],
        "correctAnswerFr": "Joyeux anniversaire",
        "optionsFr": [
          "Que Dieu vous bénisse",
          "Cadeau",
          "Joyeux anniversaire",
          "Joie"
        ],
        "explain": "\"Tsiku lobadwa labwino\" = a good birthday.",
        "explainFr": "« Tsiku lobadwa labwino » = un bon anniversaire."
      },
      {
        "id": "ny-k3c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Mulungu akudalitseni\" mean?",
        "questionFr": "Que veut dire « Mulungu akudalitseni » ?",
        "correctAnswer": "God bless you",
        "options": [
          "Birthday",
          "Gift",
          "Happy birthday",
          "God bless you"
        ],
        "correctAnswerFr": "Que Dieu vous bénisse",
        "optionsFr": [
          "Anniversaire",
          "Cadeau",
          "Joyeux anniversaire",
          "Que Dieu vous bénisse"
        ],
        "explain": "\"Mulungu akudalitseni\" = God bless you.",
        "explainFr": "« Mulungu akudalitseni » = Que Dieu vous bénisse."
      },
      {
        "id": "ny-k3c4-q5",
        "type": "multiple-choice",
        "question": "You give Chikondi a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Chikondi. Comment ça se dit ?",
        "correctAnswer": "Mphatso",
        "options": [
          "Mphatso",
          "Chisangalalo",
          "Chaka",
          "Zaka"
        ]
      },
      {
        "id": "ny-k3c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Mphatso\" mean?",
        "questionFr": "Que veut dire « Mphatso » ?",
        "correctAnswer": "Gift",
        "options": [
          "Birthday",
          "Happy birthday",
          "Gift",
          "Joy"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Anniversaire",
          "Joyeux anniversaire",
          "Cadeau",
          "Joie"
        ],
        "explain": "\"Mphatso\" = gift: it is also a name, like our drummer Mphatso.",
        "explainFr": "« Mphatso » = cadeau : c'est aussi un prénom, comme notre tambourineur Mphatso."
      },
      {
        "id": "ny-k3c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Chisangalalo\" mean?",
        "questionFr": "Que veut dire « Chisangalalo » ?",
        "correctAnswer": "Joy",
        "options": [
          "Happy birthday",
          "Joy",
          "Gift",
          "Birthday"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Joyeux anniversaire",
          "Joie",
          "Cadeau",
          "Anniversaire"
        ],
        "explain": "\"Chisangalalo\" = Joy.",
        "explainFr": "« Chisangalalo » = Joie."
      },
      {
        "id": "ny-k3c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Lero ndi tsiku langa lobadwa\" mean?",
        "questionFr": "Que veut dire « Lero ndi tsiku langa lobadwa » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "Joy",
          "Today is my birthday",
          "Happy birthday",
          "Birthday"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Joie",
          "Aujourd'hui c'est mon anniversaire",
          "Joyeux anniversaire",
          "Anniversaire"
        ],
        "explain": "\"Lero ndi tsiku langa lobadwa\" = Today is my birthday.",
        "explainFr": "« Lero ndi tsiku langa lobadwa » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "ny-k3c4-q9",
        "type": "multiple-choice",
        "question": "Chikondi is 13 today. How does she say it?",
        "questionFr": "Chikondi a 13 ans aujourd'hui. Comment le dit-elle ?",
        "correctAnswer": "Ndili ndi zaka khumi ndi zitatu",
        "options": [
          "Ndili ndi zaka khumi ndi zitatu",
          "Ndili ndi zaka zitatu",
          "Ndili ndi zaka makumi atatu",
          "Ndili ndi zaka khumi"
        ]
      },
      {
        "id": "ny-k3c4-q10",
        "type": "type-answer",
        "question": "Type \"Birthday\" in Chichewa",
        "questionFr": "Écris « Anniversaire » en chichewa",
        "correctAnswer": "Tsiku lobadwa",
        "explain": "\"Tsiku\" = day, \"lobadwa\" = of being born.",
        "explainFr": "« Tsiku » = jour, « lobadwa » = de la naissance."
      },
      {
        "id": "ny-k3c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Joy\" in Chichewa?",
        "questionFr": "Comment dit-on « Joie » en chichewa ?",
        "correctAnswer": "Chisangalalo",
        "options": [
          "Mphatso",
          "Tsiku lobadwa labwino",
          "Chisangalalo",
          "Tsiku lobadwa"
        ],
        "explain": "\"Chisangalalo\" = Joy.",
        "explainFr": "« Chisangalalo » = Joie."
      },
      {
        "id": "ny-k3c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Chichewa?",
        "questionFr": "Comment dit-on « Cadeau » en chichewa ?",
        "correctAnswer": "Mphatso",
        "options": [
          "Mphatso",
          "Tsiku lobadwa labwino",
          "Chisangalalo",
          "Mulungu akudalitseni"
        ],
        "explain": "\"Mphatso\" = gift: it is also a name, like our drummer Mphatso.",
        "explainFr": "« Mphatso » = cadeau : c'est aussi un prénom, comme notre tambourineur Mphatso."
      },
      {
        "id": "ny-k3c4-q13",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Ndibweretsereni chakudya, tikusangalala!\"",
        "questionFr": "Fais ce que demande Chikondi : « Ndibweretsereni chakudya, tikusangalala! »",
        "correctAnswer": "Bring the food",
        "options": [
          "Bring the firewood",
          "Bring the pepper",
          "Bring the plates",
          "Bring the food"
        ],
        "correctAnswerFr": "Apporte la nourriture",
        "optionsFr": [
          "Apporte le bois",
          "Apporte le piment",
          "Apporte les assiettes",
          "Apporte la nourriture"
        ],
        "explain": "A birthday meal: bring the food (\"tikusangalala\" = we are celebrating).",
        "explainFr": "Un repas d'anniversaire : apporte le repas (« tikusangalala » = on fait la fête).",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni chakudya, tikusangalala!",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3c4-q14",
        "type": "type-answer",
        "question": "Type \"God bless you\" in Chichewa",
        "questionFr": "Écris « Que Dieu vous bénisse » en chichewa",
        "correctAnswer": "Mulungu akudalitseni",
        "explain": "\"Mulungu akudalitseni\" = God bless you.",
        "explainFr": "« Mulungu akudalitseni » = Que Dieu vous bénisse."
      },
      {
        "id": "ny-k3c4-q15",
        "type": "type-answer",
        "question": "Type \"Happy birthday\" in Chichewa",
        "questionFr": "Écris « Joyeux anniversaire » en chichewa",
        "correctAnswer": "Tsiku lobadwa labwino",
        "explain": "\"Tsiku lobadwa labwino\" = a good birthday.",
        "explainFr": "« Tsiku lobadwa labwino » = un bon anniversaire."
      },
      {
        "id": "ny-k3c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday\" in Chichewa?",
        "questionFr": "Comment dit-on « Anniversaire » en chichewa ?",
        "correctAnswer": "Tsiku lobadwa",
        "options": [
          "Tsiku lobadwa",
          "Tsiku lobadwa labwino",
          "Mulungu akudalitseni",
          "Mphatso"
        ],
        "explain": "\"Tsiku\" = day, \"lobadwa\" = of being born.",
        "explainFr": "« Tsiku » = jour, « lobadwa » = de la naissance."
      },
      {
        "id": "ny-k3c4-q17",
        "type": "type-answer",
        "question": "Wish Chikondi a happy birthday.",
        "questionFr": "Souhaite un joyeux anniversaire à Chikondi.",
        "correctAnswer": "Tsiku lobadwa labwino"
      },
      {
        "id": "ny-k3c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"God bless you\" in Chichewa?",
        "questionFr": "Comment dit-on « Que Dieu vous bénisse » en chichewa ?",
        "correctAnswer": "Mulungu akudalitseni",
        "options": [
          "Mulungu akudalitseni",
          "Lero ndi tsiku langa lobadwa",
          "Mphatso",
          "Tsiku lobadwa"
        ],
        "explain": "\"Mulungu akudalitseni\" = God bless you.",
        "explainFr": "« Mulungu akudalitseni » = Que Dieu vous bénisse."
      },
      {
        "id": "ny-k3c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Chichewa?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en chichewa ?",
        "correctAnswer": "Lero ndi tsiku langa lobadwa",
        "options": [
          "Lero ndi tsiku langa lobadwa",
          "Chisangalalo",
          "Tsiku lobadwa",
          "Tsiku lobadwa labwino"
        ],
        "explain": "\"Lero ndi tsiku langa lobadwa\" = Today is my birthday.",
        "explainFr": "« Lero ndi tsiku langa lobadwa » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "ny-k3c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Happy birthday\" in Chichewa?",
        "questionFr": "Comment dit-on « Joyeux anniversaire » en chichewa ?",
        "correctAnswer": "Tsiku lobadwa labwino",
        "options": [
          "Chisangalalo",
          "Mulungu akudalitseni",
          "Mphatso",
          "Tsiku lobadwa labwino"
        ],
        "explain": "\"Tsiku lobadwa labwino\" = a good birthday.",
        "explainFr": "« Tsiku lobadwa labwino » = un bon anniversaire."
      }
    ]
  },
  {
    "id": "ny-k3c-5",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the numbers chest",
    "titleFr": "Révision : le coffre des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Quinze » en chichewa ?",
        "correctAnswer": "Khumi ndi zisanu",
        "options": [
          "Khumi ndi ziwiri",
          "Khumi ndi imodzi",
          "Zisanu ndi zitatu",
          "Khumi ndi zisanu"
        ],
        "explain": "\"Khumi ndi zisanu\" = Fifteen.",
        "explainFr": "« Khumi ndi zisanu » = Quinze."
      },
      {
        "id": "ny-k3c5-q2",
        "type": "multiple-choice",
        "question": "You give Chikondi a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Chikondi. Comment ça se dit ?",
        "correctAnswer": "Mphatso",
        "options": [
          "Mphatso",
          "Chisangalalo",
          "Chaka",
          "Zaka"
        ]
      },
      {
        "id": "ny-k3c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"The younger one, small\" in Chichewa?",
        "questionFr": "Comment dit-on « Le plus jeune, petit » en chichewa ?",
        "correctAnswer": "Wamng'ono",
        "options": [
          "Wamng'ono",
          "Zaka",
          "Chaka",
          "Muli ndi zaka zingati?"
        ],
        "explain": "\"Wamng'ono\" = The younger one, small.",
        "explainFr": "« Wamng'ono » = Le plus jeune, petit."
      },
      {
        "id": "ny-k3c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zisanu\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zisanu » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Fifteen",
          "Twelve",
          "Fourteen",
          "Eleven"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Quinze",
          "Douze",
          "Quatorze",
          "Onze"
        ],
        "explain": "\"Khumi ndi zisanu\" = Fifteen.",
        "explainFr": "« Khumi ndi zisanu » = Quinze."
      },
      {
        "id": "ny-k3c5-q5",
        "type": "multiple-choice",
        "question": "Which number is \"makumi awiri\"?",
        "questionFr": "Quel nombre est « makumi awiri » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "ny-k3c5-q6",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndipatseni nthochi zisanu ndi zitatu.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndipatseni nthochi zisanu ndi zitatu. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Zisanu ndi zitatu\" = five and three: eight.",
        "explainFr": "« Zisanu ndi zitatu » = cinq et trois : huit.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni nthochi zisanu ndi zitatu.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3c5-q7",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zisanu ndi zinayi\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zisanu ndi zinayi » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "Seventeen",
          "Sixteen",
          "Nineteen",
          "Twenty"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Dix-sept",
          "Seize",
          "Dix-neuf",
          "Vingt"
        ],
        "explain": "\"Khumi ndi zisanu ndi zinayi\" = Nineteen.",
        "explainFr": "« Khumi ndi zisanu ndi zinayi » = Dix-neuf."
      },
      {
        "id": "ny-k3c5-q8",
        "type": "multiple-choice",
        "question": "What does \"Tsiku lobadwa\" mean?",
        "questionFr": "Que veut dire « Tsiku lobadwa » ?",
        "correctAnswer": "Birthday",
        "options": [
          "Gift",
          "Joy",
          "Birthday",
          "Happy birthday"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Cadeau",
          "Joie",
          "Anniversaire",
          "Joyeux anniversaire"
        ],
        "explain": "\"Tsiku\" = day, \"lobadwa\" = of being born.",
        "explainFr": "« Tsiku » = jour, « lobadwa » = de la naissance."
      },
      {
        "id": "ny-k3c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Makumi awiri\" mean?",
        "questionFr": "Que veut dire « Makumi awiri » ?",
        "correctAnswer": "Twenty",
        "options": [
          "All of us",
          "Twenty",
          "Eighteen",
          "Nineteen"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Nous tous",
          "Vingt",
          "Dix-huit",
          "Dix-neuf"
        ],
        "explain": "\"Makumi awiri\" = two tens: twenty.",
        "explainFr": "« Makumi awiri » = deux dizaines : vingt."
      },
      {
        "id": "ny-k3c5-q10",
        "type": "multiple-choice",
        "question": "What does \"Mkulu\" mean?",
        "questionFr": "Que veut dire « Mkulu » ?",
        "correctAnswer": "The older one",
        "options": [
          "Years",
          "I am ... years old",
          "How old are you?",
          "The older one"
        ],
        "correctAnswerFr": "L'aîné",
        "optionsFr": [
          "Ans",
          "J'ai ... ans",
          "Quel âge avez-vous ?",
          "L'aîné"
        ],
        "explain": "\"Mkulu\" = The older one.",
        "explainFr": "« Mkulu » = L'aîné."
      },
      {
        "id": "ny-k3c5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Chichewa?",
        "questionFr": "Comment dit-on « Année » en chichewa ?",
        "correctAnswer": "Chaka",
        "options": [
          "Wamng'ono",
          "Muli ndi zaka zingati?",
          "Chaka",
          "Mkulu"
        ],
        "explain": "\"Chaka\" = Year.",
        "explainFr": "« Chaka » = Année."
      },
      {
        "id": "ny-k3c5-q12",
        "type": "type-answer",
        "question": "Type \"I am ... years old\" in Chichewa",
        "questionFr": "Écris « J'ai ... ans » en chichewa",
        "correctAnswer": "Ndili ndi zaka",
        "explain": "\"Ndili ndi zaka khumi\" = I am ten. The number comes after zaka: zaka khumi ndi ziwiri = 12 years.",
        "explainFr": "« Ndili ndi zaka khumi » = j'ai dix ans. Le nombre vient après zaka : zaka khumi ndi ziwiri = 12 ans."
      },
      {
        "id": "ny-k3c5-q13",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "Ndili ndi zaka khumi"
      },
      {
        "id": "ny-k3c5-q14",
        "type": "multiple-choice",
        "question": "What does \"Mphatso\" mean?",
        "questionFr": "Que veut dire « Mphatso » ?",
        "correctAnswer": "Gift",
        "options": [
          "Birthday",
          "Happy birthday",
          "Gift",
          "Joy"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Anniversaire",
          "Joyeux anniversaire",
          "Cadeau",
          "Joie"
        ],
        "explain": "\"Mphatso\" = gift: it is also a name, like our drummer Mphatso.",
        "explainFr": "« Mphatso » = cadeau : c'est aussi un prénom, comme notre tambourineur Mphatso."
      },
      {
        "id": "ny-k3c5-q15",
        "type": "multiple-choice",
        "question": "Do what Chikondi asks: \"Ndibweretsereni chakudya, tikusangalala!\"",
        "questionFr": "Fais ce que demande Chikondi : « Ndibweretsereni chakudya, tikusangalala! »",
        "correctAnswer": "Bring the food",
        "options": [
          "Bring the firewood",
          "Bring the pepper",
          "Bring the plates",
          "Bring the food"
        ],
        "correctAnswerFr": "Apporte la nourriture",
        "optionsFr": [
          "Apporte le bois",
          "Apporte le piment",
          "Apporte les assiettes",
          "Apporte la nourriture"
        ],
        "explain": "A birthday meal: bring the food (\"tikusangalala\" = we are celebrating).",
        "explainFr": "Un repas d'anniversaire : apporte le repas (« tikusangalala » = on fait la fête).",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni chakudya, tikusangalala!",
          "npc": "woman"
        }
      },
      {
        "id": "ny-k3c5-q16",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Chichewa",
        "questionFr": "Écris « Douze » en chichewa",
        "correctAnswer": "Khumi ndi ziwiri",
        "explain": "\"Khumi ndi ziwiri\" = Twelve.",
        "explainFr": "« Khumi ndi ziwiri » = Douze."
      },
      {
        "id": "ny-k3c5-q17",
        "type": "multiple-choice",
        "question": "Count on: khumi ndi zisanu, khumi ndi zisanu ndi imodzi, ...?",
        "questionFr": "Continue : khumi ndi zisanu, khumi ndi zisanu ndi imodzi, ... ?",
        "correctAnswer": "Khumi ndi zisanu ndi ziwiri",
        "options": [
          "Khumi ndi zisanu ndi ziwiri",
          "Khumi ndi zinayi",
          "Makumi awiri",
          "Khumi ndi imodzi"
        ]
      },
      {
        "id": "ny-k3c5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Chichewa?",
        "questionFr": "Comment dit-on « Vingt » en chichewa ?",
        "correctAnswer": "Makumi awiri",
        "options": [
          "Khumi ndi zisanu ndi ziwiri",
          "Khumi ndi zisanu ndi imodzi",
          "Makumi awiri",
          "Khumi ndi zisanu ndi zitatu"
        ],
        "explain": "\"Makumi awiri\" = two tens: twenty.",
        "explainFr": "« Makumi awiri » = deux dizaines : vingt."
      },
      {
        "id": "ny-k3c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Chichewa?",
        "questionFr": "Comment dit-on « Douze » en chichewa ?",
        "correctAnswer": "Khumi ndi ziwiri",
        "options": [
          "Khumi ndi imodzi",
          "Zisanu ndi zitatu",
          "Khumi ndi ziwiri",
          "Khumi ndi zinayi"
        ],
        "explain": "\"Khumi ndi ziwiri\" = Twelve.",
        "explainFr": "« Khumi ndi ziwiri » = Douze."
      },
      {
        "id": "ny-k3c5-q20",
        "type": "type-answer",
        "question": "Wish Chikondi a happy birthday.",
        "questionFr": "Souhaite un joyeux anniversaire à Chikondi.",
        "correctAnswer": "Tsiku lobadwa labwino"
      }
    ]
  },
  {
    "id": "ny-k3c-6",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Chikondi's birthday",
    "titleFr": "L'anniversaire de Chikondi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3c6-q1",
        "type": "multiple-choice",
        "question": "Chikondi's birthday party. Kondwani asks her \"Muli ndi zaka zingati?\" She is 13. What does she say?",
        "questionFr": "La fête de Chikondi. Kondwani lui demande « Muli ndi zaka zingati ? » Elle a 13 ans. Que dit-elle ?",
        "correctAnswer": "Ndili ndi zaka khumi ndi zitatu",
        "options": [
          "Ndili ndi zaka khumi ndi zitatu",
          "Ndili ndi zaka khumi ndi zisanu ndi imodzi",
          "Ndili ndi zaka makumi awiri",
          "Sindikudziwa"
        ]
      },
      {
        "id": "ny-k3c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Quatorze » en chichewa ?",
        "correctAnswer": "Khumi ndi zinayi",
        "options": [
          "Zisanu ndi zitatu",
          "Khumi ndi ziwiri",
          "Khumi ndi zinayi",
          "Khumi ndi zitatu"
        ],
        "explain": "\"Khumi ndi zinayi\" = Fourteen.",
        "explainFr": "« Khumi ndi zinayi » = Quatorze."
      },
      {
        "id": "ny-k3c6-q3",
        "type": "multiple-choice",
        "question": "Agogo: \"Ndili ndi zaka makumi asanu ndi awiri.\" Is he young?",
        "questionFr": "Agogo : « Ndili ndi zaka makumi asanu ndi awiri. » Est-il jeune ?",
        "correctAnswer": "No, he is 70",
        "options": [
          "No, he is 70",
          "Yes, he is 7",
          "Yes, he is 17",
          "No, he is 20"
        ],
        "correctAnswerFr": "Non, il a 70 ans",
        "optionsFr": [
          "Non, il a 70 ans",
          "Oui, il a 7 ans",
          "Oui, il a 17 ans",
          "Non, il a 20 ans"
        ],
        "explain": "\"Makumi asanu ndi awiri\" = (five and two) tens: seventy.",
        "explainFr": "« Makumi asanu ndi awiri » = (cinq et deux) dizaines : soixante-dix."
      },
      {
        "id": "ny-k3c6-q4",
        "type": "type-answer",
        "question": "Wish Chikondi a happy birthday.",
        "questionFr": "Souhaite un joyeux anniversaire à Chikondi.",
        "correctAnswer": "Tsiku lobadwa labwino"
      },
      {
        "id": "ny-k3c6-q5",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndibweretsereni mbale khumi.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndibweretsereni mbale khumi. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Ten plates for the party.",
        "explainFr": "Dix assiettes pour la fête.",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni mbale khumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ny-k3c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zisanu ndi ziwiri\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zisanu ndi ziwiri » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Seventeen",
          "Nineteen",
          "Sixteen",
          "Twenty"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-sept",
          "Dix-neuf",
          "Seize",
          "Vingt"
        ],
        "explain": "\"Khumi ndi zisanu ndi ziwiri\" = Seventeen.",
        "explainFr": "« Khumi ndi zisanu ndi ziwiri » = Dix-sept."
      },
      {
        "id": "ny-k3c6-q7",
        "type": "multiple-choice",
        "question": "What does \"Makumi awiri\" mean?",
        "questionFr": "Que veut dire « Makumi awiri » ?",
        "correctAnswer": "Twenty",
        "options": [
          "All of us",
          "Twenty",
          "Eighteen",
          "Nineteen"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Nous tous",
          "Vingt",
          "Dix-huit",
          "Dix-neuf"
        ],
        "explain": "\"Makumi awiri\" = two tens: twenty.",
        "explainFr": "« Makumi awiri » = deux dizaines : vingt."
      },
      {
        "id": "ny-k3c6-q8",
        "type": "multiple-choice",
        "question": "Chikondi is 13 today. How does she say it?",
        "questionFr": "Chikondi a 13 ans aujourd'hui. Comment le dit-elle ?",
        "correctAnswer": "Ndili ndi zaka khumi ndi zitatu",
        "options": [
          "Ndili ndi zaka khumi ndi zitatu",
          "Ndili ndi zaka zitatu",
          "Ndili ndi zaka makumi atatu",
          "Ndili ndi zaka khumi"
        ]
      },
      {
        "id": "ny-k3c6-q9",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndipatseni nthochi zisanu ndi zitatu.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndipatseni nthochi zisanu ndi zitatu. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Eight bananas for the party.",
        "explainFr": "Huit bananes pour la fête.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni nthochi zisanu ndi zitatu.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3c6-q10",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi imodzi\" mean?",
        "questionFr": "Que veut dire « Khumi ndi imodzi » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Fifteen",
          "Fourteen",
          "Eleven",
          "Eight"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Quinze",
          "Quatorze",
          "Onze",
          "Huit"
        ],
        "explain": "\"Khumi ndi imodzi\" = ten and one: eleven.",
        "explainFr": "« Khumi ndi imodzi » = dix et un : onze."
      },
      {
        "id": "ny-k3c6-q11",
        "type": "multiple-choice",
        "question": "What does \"Khumi ndi zisanu ndi zitatu\" mean?",
        "questionFr": "Que veut dire « Khumi ndi zisanu ndi zitatu » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "All of us",
          "Eighteen",
          "Number",
          "Seventeen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Nous tous",
          "Dix-huit",
          "Nombre",
          "Dix-sept"
        ],
        "explain": "\"Khumi ndi zisanu ndi zitatu\" = Eighteen.",
        "explainFr": "« Khumi ndi zisanu ndi zitatu » = Dix-huit."
      },
      {
        "id": "ny-k3c6-q12",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Chichewa?",
        "questionFr": "Comment se forme « onze » en chichewa ?",
        "correctAnswer": "Ten and one: khumi ndi imodzi",
        "options": [
          "Ten and one: khumi ndi imodzi",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix et un : khumi ndi imodzi",
        "optionsFr": [
          "Dix et un : khumi ndi imodzi",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "ny-k3c6-q13",
        "type": "multiple-choice",
        "question": "Everyone sings for Chikondi. What do they say?",
        "questionFr": "Tout le monde chante pour Chikondi. Que disent-ils ?",
        "correctAnswer": "Tsiku lobadwa labwino",
        "options": [
          "Tsiku lobadwa labwino",
          "Pitani bwino",
          "Tsalani bwino",
          "Pepani"
        ]
      },
      {
        "id": "ny-k3c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"The older one\" in Chichewa?",
        "questionFr": "Comment dit-on « L'aîné » en chichewa ?",
        "correctAnswer": "Mkulu",
        "options": [
          "Ndili ndi zaka",
          "Wamng'ono",
          "Zaka",
          "Mkulu"
        ],
        "explain": "\"Mkulu\" = The older one.",
        "explainFr": "« Mkulu » = L'aîné."
      },
      {
        "id": "ny-k3c6-q15",
        "type": "multiple-choice",
        "question": "Count on: khumi ndi zisanu, khumi ndi zisanu ndi imodzi, ...?",
        "questionFr": "Continue : khumi ndi zisanu, khumi ndi zisanu ndi imodzi, ... ?",
        "correctAnswer": "Khumi ndi zisanu ndi ziwiri",
        "options": [
          "Khumi ndi zisanu ndi ziwiri",
          "Khumi ndi zinayi",
          "Makumi awiri",
          "Khumi ndi imodzi"
        ]
      },
      {
        "id": "ny-k3c6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Dix-huit » en chichewa ?",
        "correctAnswer": "Khumi ndi zisanu ndi zitatu",
        "options": [
          "Khumi ndi zisanu ndi zitatu",
          "Khumi ndi zisanu ndi imodzi",
          "Khumi ndi zisanu ndi zinayi",
          "Tonse"
        ],
        "explain": "\"Khumi ndi zisanu ndi zitatu\" = Eighteen.",
        "explainFr": "« Khumi ndi zisanu ndi zitatu » = Dix-huit."
      },
      {
        "id": "ny-k3c6-q17",
        "type": "multiple-choice",
        "question": "20 friends come. How many?",
        "questionFr": "20 amis viennent. Combien ?",
        "correctAnswer": "Makumi awiri",
        "options": [
          "Makumi awiri",
          "Khumi ndi ziwiri",
          "Khumi",
          "Khumi ndi zisanu"
        ]
      },
      {
        "id": "ny-k3c6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Years\" in Chichewa?",
        "questionFr": "Comment dit-on « Ans » en chichewa ?",
        "correctAnswer": "Zaka",
        "options": [
          "Chaka",
          "Zaka",
          "Wamng'ono",
          "Muli ndi zaka zingati?"
        ],
        "explain": "\"Zaka\" = Years.",
        "explainFr": "« Zaka » = Ans."
      },
      {
        "id": "ny-k3c6-q19",
        "type": "type-answer",
        "question": "Type \"Years\" in Chichewa",
        "questionFr": "Écris « Ans » en chichewa",
        "correctAnswer": "Zaka",
        "explain": "\"Zaka\" = Years.",
        "explainFr": "« Zaka » = Ans."
      },
      {
        "id": "ny-k3c6-q20",
        "type": "multiple-choice",
        "question": "Which number is \"makumi awiri\"?",
        "questionFr": "Quel nombre est « makumi awiri » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      }
    ]
  },
  {
    "id": "ny-k3c-7",
    "stageId": "chichewa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The numbers test",
    "titleFr": "L'épreuve des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ny-k3c7-q1",
        "type": "multiple-choice",
        "question": "The numbers test. The teacher writes 15. What is it?",
        "questionFr": "L'épreuve des nombres. L'enseignant écrit 15. Qu'est-ce que c'est ?",
        "correctAnswer": "Khumi ndi zisanu",
        "options": [
          "Khumi ndi zisanu",
          "Khumi ndi zinayi",
          "Zisanu",
          "Makumi awiri"
        ],
        "talk": {
          "who": "elder",
          "line": "Iyi ndi nambala yanji?"
        }
      },
      {
        "id": "ny-k3c7-m1",
        "type": "multiple-choice",
        "question": "You give Chikondi a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Chikondi. Comment ça se dit ?",
        "correctAnswer": "Mphatso",
        "options": [
          "Mphatso",
          "Chisangalalo",
          "Chaka",
          "Zaka"
        ]
      },
      {
        "id": "ny-k3c7-m2",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "Ndili ndi zaka khumi"
      },
      {
        "id": "ny-k3c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"I am ... years old\" in Chichewa?",
        "questionFr": "Comment dit-on « J'ai ... ans » en chichewa ?",
        "correctAnswer": "Ndili ndi zaka",
        "options": [
          "Ndili ndi zaka",
          "Chaka",
          "Muli ndi zaka zingati?",
          "Zaka"
        ],
        "explain": "\"Ndili ndi zaka khumi\" = I am ten. The number comes after zaka: zaka khumi ndi ziwiri = 12 years.",
        "explainFr": "« Ndili ndi zaka khumi » = j'ai dix ans. Le nombre vient après zaka : zaka khumi ndi ziwiri = 12 ans."
      },
      {
        "id": "ny-k3c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Quatorze » en chichewa ?",
        "correctAnswer": "Khumi ndi zinayi",
        "options": [
          "Zisanu ndi zitatu",
          "Khumi ndi ziwiri",
          "Khumi ndi zinayi",
          "Khumi ndi zitatu"
        ],
        "explain": "\"Khumi ndi zinayi\" = Fourteen.",
        "explainFr": "« Khumi ndi zinayi » = Quatorze."
      },
      {
        "id": "ny-k3c7-m5",
        "type": "multiple-choice",
        "question": "What does \"Mphatso\" mean?",
        "questionFr": "Que veut dire « Mphatso » ?",
        "correctAnswer": "Gift",
        "options": [
          "Birthday",
          "Happy birthday",
          "Gift",
          "Joy"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Anniversaire",
          "Joyeux anniversaire",
          "Cadeau",
          "Joie"
        ],
        "explain": "\"Mphatso\" = gift: it is also a name, like our drummer Mphatso.",
        "explainFr": "« Mphatso » = cadeau : c'est aussi un prénom, comme notre tambourineur Mphatso."
      },
      {
        "id": "ny-k3c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Seize » en chichewa ?",
        "correctAnswer": "Khumi ndi zisanu ndi imodzi",
        "options": [
          "Khumi ndi zisanu ndi zinayi",
          "Nambala",
          "Khumi ndi zisanu ndi imodzi",
          "Khumi ndi zisanu ndi ziwiri"
        ],
        "explain": "\"Khumi ndi zisanu ndi imodzi\" = Sixteen.",
        "explainFr": "« Khumi ndi zisanu ndi imodzi » = Seize."
      },
      {
        "id": "ny-k3c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Tonse\" mean?",
        "questionFr": "Que veut dire « Tonse » ?",
        "correctAnswer": "All of us",
        "options": [
          "All of us",
          "Twenty",
          "Seventeen",
          "Sixteen"
        ],
        "correctAnswerFr": "Nous tous",
        "optionsFr": [
          "Nous tous",
          "Vingt",
          "Dix-sept",
          "Seize"
        ],
        "explain": "\"Tonse\" = All of us.",
        "explainFr": "« Tonse » = Nous tous."
      },
      {
        "id": "ny-k3c7-m8",
        "type": "multiple-choice",
        "question": "What does \"Zisanu ndi zitatu\" mean?",
        "questionFr": "Que veut dire « Zisanu ndi zitatu » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eleven",
          "Twelve",
          "Eight",
          "Fourteen"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Onze",
          "Douze",
          "Huit",
          "Quatorze"
        ],
        "explain": "\"Zisanu ndi zitatu\" = Eight.",
        "explainFr": "« Zisanu ndi zitatu » = Huit."
      },
      {
        "id": "ny-k3c7-m9",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndibweretsereni mbale khumi.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndibweretsereni mbale khumi. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Ten plates for the party.",
        "explainFr": "Dix assiettes pour la fête.",
        "act": {
          "scene": "kitchen",
          "line": "Ndibweretsereni mbale khumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ny-k3c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Chichewa?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en chichewa ?",
        "correctAnswer": "Lero ndi tsiku langa lobadwa",
        "options": [
          "Lero ndi tsiku langa lobadwa",
          "Chisangalalo",
          "Tsiku lobadwa",
          "Tsiku lobadwa labwino"
        ],
        "explain": "\"Lero ndi tsiku langa lobadwa\" = Today is my birthday.",
        "explainFr": "« Lero ndi tsiku langa lobadwa » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "ny-k3c7-m11",
        "type": "multiple-choice",
        "question": "Chikondi asks: \"Ndipatseni nthochi zisanu ndi zitatu.\" Give the right number.",
        "questionFr": "Chikondi demande : « Ndipatseni nthochi zisanu ndi zitatu. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Eight bananas for the party.",
        "explainFr": "Huit bananes pour la fête.",
        "act": {
          "scene": "food",
          "line": "Ndipatseni nthochi zisanu ndi zitatu.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ny-k3c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Chichewa?",
        "questionFr": "Comment dit-on « Dix-huit » en chichewa ?",
        "correctAnswer": "Khumi ndi zisanu ndi zitatu",
        "options": [
          "Khumi ndi zisanu ndi zitatu",
          "Khumi ndi zisanu ndi imodzi",
          "Khumi ndi zisanu ndi zinayi",
          "Tonse"
        ],
        "explain": "\"Khumi ndi zisanu ndi zitatu\" = Eighteen.",
        "explainFr": "« Khumi ndi zisanu ndi zitatu » = Dix-huit."
      },
      {
        "id": "ny-k3c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Years\" in Chichewa?",
        "questionFr": "Comment dit-on « Ans » en chichewa ?",
        "correctAnswer": "Zaka",
        "options": [
          "Chaka",
          "Zaka",
          "Wamng'ono",
          "Muli ndi zaka zingati?"
        ],
        "explain": "\"Zaka\" = Years.",
        "explainFr": "« Zaka » = Ans."
      },
      {
        "id": "ny-k3c7-m14",
        "type": "type-answer",
        "question": "Type \"Thirteen\" in Chichewa",
        "questionFr": "Écris « Treize » en chichewa",
        "correctAnswer": "Khumi ndi zitatu",
        "explain": "\"Khumi ndi zitatu\" = Thirteen.",
        "explainFr": "« Khumi ndi zitatu » = Treize."
      },
      {
        "id": "ny-k3c7-m15",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Chichewa",
        "questionFr": "Écris « Onze » en chichewa",
        "correctAnswer": "Khumi ndi imodzi",
        "explain": "\"Khumi ndi imodzi\" = ten and one: eleven.",
        "explainFr": "« Khumi ndi imodzi » = dix et un : onze."
      },
      {
        "id": "ny-k3c7-m16",
        "type": "multiple-choice",
        "question": "Kondwani: \"Ndili ndi zaka khumi ndi ziwiri.\" How old is he?",
        "questionFr": "Kondwani : « Ndili ndi zaka khumi ndi ziwiri. » Quel âge a-t-il ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "ny-k3c7-m17",
        "type": "multiple-choice",
        "question": "What does \"Chisangalalo\" mean?",
        "questionFr": "Que veut dire « Chisangalalo » ?",
        "correctAnswer": "Joy",
        "options": [
          "Happy birthday",
          "Joy",
          "Gift",
          "Birthday"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Joyeux anniversaire",
          "Joie",
          "Cadeau",
          "Anniversaire"
        ],
        "explain": "\"Chisangalalo\" = Joy.",
        "explainFr": "« Chisangalalo » = Joie."
      },
      {
        "id": "ny-k3c7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Chichewa?",
        "questionFr": "Comment dit-on « Vingt » en chichewa ?",
        "correctAnswer": "Makumi awiri",
        "options": [
          "Khumi ndi zisanu ndi ziwiri",
          "Khumi ndi zisanu ndi imodzi",
          "Makumi awiri",
          "Khumi ndi zisanu ndi zitatu"
        ],
        "explain": "\"Makumi awiri\" = two tens: twenty.",
        "explainFr": "« Makumi awiri » = deux dizaines : vingt."
      },
      {
        "id": "ny-k3c7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Mukudziwa kuwerenga!\" What does he say?",
        "questionFr": "L'enseignant : « Mukudziwa kuwerenga ! » Que dit-il ?",
        "correctAnswer": "You know how to count!",
        "options": [
          "You know how to count!",
          "You are hungry!",
          "Go home!",
          "Close the book!"
        ],
        "correctAnswerFr": "Tu sais compter !",
        "optionsFr": [
          "Tu sais compter !",
          "Tu as faim !",
          "Rentre !",
          "Ferme le livre !"
        ],
        "explain": "\"Kuwerenga\" = to count (and to read).",
        "explainFr": "« Kuwerenga » = compter (et lire).",
        "talk": {
          "who": "elder",
          "line": "Mukudziwa kuwerenga!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-3
  // <<< new course end
  // Stage 1, Mission 1: Basic Greetings
  {
    id: 'ny-vocab-1-1',
    stageId: 'chichewa-stage-1',
    lessonNumber: 1,
    type: 'vocabulary',
    title: 'Basic Greetings',
    titleFr: 'Salutations de base',
    xpReward: 10,
    exercises: [
      {
        id: 'ny-v1-1-1',
        type: 'multiple-choice',
        question: 'How do you say "Hello" in Chichewa?',
        questionFr: 'Comment dit-on "Bonjour" en Chichewa?',
        correctAnswer: 'Moni',
        correctAnswerFr: 'Moni',
        options: ['Moni', 'Pitani bwino', 'Pepani', 'Gonani bwino']
      },
      {
        id: 'ny-v1-1-2',
        type: 'multiple-choice',
        question: 'What does "Moni" mean?',
        questionFr: 'Que signifie "Moni"?',
        correctAnswer: 'Hello',
        correctAnswerFr: 'Bonjour',
        options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
        optionsFr: ['Bonjour', 'Au revoir', 'Merci', 'S\'il vous plaît']
      },
      {
        id: 'ny-v1-1-3',
        type: 'type-answer',
        question: 'Type the Chichewa word for "Goodbye"',
        questionFr: 'Tapez le mot Chichewa pour "Au revoir"',
        correctAnswer: 'Pitani bwino',
        correctAnswerFr: 'Pitani bwino',
        acceptedAnswers: ['Tsalani bwino']
      },
      {
        id: 'ny-v1-1-4',
        type: 'multiple-choice',
        question: 'What is "Good morning" in Chichewa?',
        questionFr: 'Comment dit-on "Bonjour" (matin) en Chichewa?',
        correctAnswer: 'Mwadzuka bwanji?',
        correctAnswerFr: 'Mwadzuka bwanji?',
        options: ['Mwadzuka bwanji?', 'Pepani', 'Gonani bwino', 'Sindikudziwa']
      },
      {
        id: 'ny-v1-1-5',
        type: 'multiple-choice',
        question: '"Muli bwanji?" means:',
        questionFr: '"Muli bwanji?" signifie:',
        correctAnswer: 'How are you?',
        correctAnswerFr: 'Comment allez-vous?',
        options: ['Hello', 'How are you?', 'Thank you', 'Goodbye'],
        optionsFr: ['Bonjour', 'Comment allez-vous?', 'Merci', 'Au revoir']
      },
      {
        id: 'ny-v1-1-6',
        type: 'type-answer',
        question: 'Type "Thank you" in Chichewa',
        questionFr: 'Tapez "Merci" en Chichewa',
        correctAnswer: 'Zikomo',
        correctAnswerFr: 'Zikomo'
      },
      {
        id: 'ny-v1-1-7',
        type: 'multiple-choice',
        question: 'What is "Please" in Chichewa?',
        questionFr: 'Comment dit-on "S\'il vous plaît" en Chichewa?',
        correctAnswer: 'Chonde',
        correctAnswerFr: 'Chonde',
        options: ['Chonde', 'Gonani bwino', 'Sindikudziwa', 'Ndili bwino']
      },
      {
        id: 'ny-v1-1-8',
        type: 'multiple-choice',
        question: 'How do you respond to "Muli bwanji?"?',
        questionFr: 'Comment répondez-vous à "Muli bwanji?"?',
        correctAnswer: 'Ndili bwino',
        correctAnswerFr: 'Ndili bwino',
        options: ['Ndili bwino', 'Pitani bwino', 'Ndakondwa kukudziwani', 'Inde']
      },
      {
        id: 'ny-v1-1-9',
        type: 'type-answer',
        question: 'Type "Excuse me" in Chichewa',
        questionFr: 'Tapez "Excusez-moi" en Chichewa',
        correctAnswer: 'Pepani',
        correctAnswerFr: 'Pepani'
      },
      {
        id: 'ny-v1-1-10',
        type: 'multiple-choice',
        question: 'What is "Sorry" in Chichewa?',
        questionFr: 'Comment dit-on "Désolé" en Chichewa?',
        correctAnswer: 'Pepani',
        correctAnswerFr: 'Pepani',
        options: ['Pepani', 'Sindikudziwa', 'Chonde', 'Mwaswera bwanji?']
      },
      {
        id: 'ny-v1-1-11',
        type: 'multiple-choice',
        question: 'How do you say "Nice to meet you" in Chichewa?',
        questionFr: 'Comment dit-on "Ravi de vous rencontrer" en Chichewa?',
        correctAnswer: 'Ndakondwa kukudziwani',
        correctAnswerFr: 'Ndakondwa kukudziwani',
        options: ['Ndakondwa kukudziwani', 'Pepani', 'Inde', 'Moni']
      },
      {
        id: 'ny-v1-1-12',
        type: 'type-answer',
        question: 'Type "See you later" in Chichewa',
        questionFr: 'Tapez "À bientôt" en Chichewa',
        correctAnswer: 'Tionana',
        correctAnswerFr: 'Tionana',
        acceptedAnswers: ['Tiwonana']
      },
      {
        id: 'ny-v1-1-13',
        type: 'multiple-choice',
        question: 'What is "You\'re welcome" in Chichewa?',
        questionFr: 'Comment dit-on "De rien" en Chichewa?',
        correctAnswer: 'Palibe vuto',
        correctAnswerFr: 'Palibe vuto',
        options: ['Palibe vuto', 'Chonde', 'Mwaswera bwanji?', 'Sindikumvetsa']
      },
      {
        id: 'ny-v1-1-14',
        type: 'multiple-choice',
        question: 'How do you say "Good evening" in Chichewa?',
        questionFr: 'Comment dit-on "Bonsoir" en Chichewa?',
        correctAnswer: 'Mwaswera bwanji?',
        correctAnswerFr: 'Mwaswera bwanji?',
        options: ['Mwaswera bwanji?', 'Inde', 'Moni', 'Ndili bwino']
      },
      {
        id: 'ny-v1-1-15',
        type: 'type-answer',
        question: 'Type "Good night" in Chichewa',
        questionFr: 'Tapez "Bonne nuit" en Chichewa',
        correctAnswer: 'Gonani bwino',
        correctAnswerFr: 'Gonani bwino'
      },
      {
        id: 'ny-v1-1-16',
        type: 'multiple-choice',
        question: 'What is "Yes" in Chichewa?',
        questionFr: 'Comment dit-on "Oui" en Chichewa?',
        correctAnswer: 'Inde',
        correctAnswerFr: 'Inde',
        options: ['Inde', 'Palibe vuto', 'Sindikumvetsa', 'Zikomo']
      },
      {
        id: 'ny-v1-1-17',
        type: 'multiple-choice',
        question: 'How do you say "No" in Chichewa?',
        questionFr: 'Comment dit-on "Non" en Chichewa?',
        correctAnswer: 'Ayi',
        correctAnswerFr: 'Ayi',
        options: ['Ayi', 'Moni', 'Ndili bwino', 'Mwaswera bwanji?']
      },
      {
        id: 'ny-v1-1-18',
        type: 'type-answer',
        question: 'Type "Maybe" in Chichewa',
        questionFr: 'Tapez "Peut-être" en Chichewa',
        correctAnswer: 'Mwina',
        correctAnswerFr: 'Mwina'
      },
      {
        id: 'ny-v1-1-19',
        type: 'multiple-choice',
        question: 'What is "I don\'t understand" in Chichewa?',
        questionFr: 'Comment dit-on "Je ne comprends pas" en Chichewa?',
        correctAnswer: 'Sindikumvetsa',
        correctAnswerFr: 'Sindikumvetsa',
        acceptedAnswers: ['Sindimvetsa'],
        options: ['Sindikumvetsa', 'Mwina', 'Zikomo', 'Tionana']
      },
      {
        id: 'ny-v1-1-20',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t know" in Chichewa?',
        questionFr: 'Comment dit-on "Je ne sais pas" en Chichewa?',
        correctAnswer: 'Sindikudziwa',
        correctAnswerFr: 'Sindikudziwa',
        options: ['Sindikudziwa', 'Ndili bwino', 'Mwaswera bwanji?', 'Sindikumvetsa']
      }
    ]
  },
  // Stage 1, Mission 2: Common Phrases
  {
    id: 'ny-vocab-1-2',
    stageId: 'chichewa-stage-1',
    lessonNumber: 2,
    type: 'vocabulary',
    title: 'Common Phrases',
    titleFr: 'Phrases courantes',
    xpReward: 10,
    exercises: [
      {
        id: 'ny-v1-2-1',
        type: 'multiple-choice',
        question: 'How do you say "What is your name?" in Chichewa?',
        questionFr: 'Comment dit-on "Comment vous appelez-vous?" en Chichewa?',
        correctAnswer: 'Dzina lako ndani?',
        correctAnswerFr: 'Dzina lako ndani?',
        options: ['Dzina lako ndani?', 'Mumachita chiyani?', 'Mungandithandize?', 'Ndikumvetsa']
      },
      {
        id: 'ny-v1-2-2',
        type: 'type-answer',
        question: 'Type "My name is..." in Chichewa',
        questionFr: 'Tapez "Je m\'appelle..." en Chichewa',
        correctAnswer: 'Dzina langa ndi...',
        correctAnswerFr: 'Dzina langa ndi...'
      },
      {
        id: 'ny-v1-2-3',
        type: 'multiple-choice',
        question: 'What is "Where are you from?" in Chichewa?',
        questionFr: 'Comment dit-on "D\'où venez-vous?" en Chichewa?',
        correctAnswer: 'Mumachokera kuti?',
        correctAnswerFr: 'Mumachokera kuti?',
        options: ['Mumachokera kuti?', 'Ndachokera...', 'Mumachita chiyani?', 'Mungandithandize?']
      },
      {
        id: 'ny-v1-2-4',
        type: 'type-answer',
        question: 'Type "I am from..." in Chichewa',
        questionFr: 'Tapez "Je viens de..." en Chichewa',
        correctAnswer: 'Ndachokera...',
        correctAnswerFr: 'Ndachokera...'
      },
      {
        id: 'ny-v1-2-5',
        type: 'multiple-choice',
        question: 'How do you say "How old are you?" in Chichewa?',
        questionFr: 'Comment dit-on "Quel âge avez-vous?" en Chichewa?',
        correctAnswer: 'Muli ndi zaka zingati?',
        correctAnswerFr: 'Muli ndi zaka zingati?',
        options: ['Muli ndi zaka zingati?', 'Lankhulani pang\'onopang\'ono', 'Mumachokera kuti?', 'Mumachita chiyani?']
      },
      {
        id: 'ny-v1-2-6',
        type: 'type-answer',
        question: 'Type "I am ... years old" in Chichewa',
        questionFr: 'Tapez "J\'ai ... ans" en Chichewa',
        correctAnswer: 'Ndili ndi zaka...',
        correctAnswerFr: 'Ndili ndi zaka...'
      },
      {
        id: 'ny-v1-2-7',
        type: 'multiple-choice',
        question: 'What is "Where do you live?" in Chichewa?',
        questionFr: 'Comment dit-on "Où habitez-vous?" en Chichewa?',
        correctAnswer: 'Mumakhala kuti?',
        correctAnswerFr: 'Mumakhala kuti?',
        options: ['Mumakhala kuti?', 'Sindilankhula Chichewa bwino', 'Lankhulani pang\'onopang\'ono', 'Mumachokera kuti?']
      },
      {
        id: 'ny-v1-2-8',
        type: 'type-answer',
        question: 'Type "I live in..." in Chichewa',
        questionFr: 'Tapez "J\'habite à..." en Chichewa',
        correctAnswer: 'Ndimakhala...',
        correctAnswerFr: 'Ndimakhala...'
      },
      {
        id: 'ny-v1-2-9',
        type: 'multiple-choice',
        question: 'How do you say "What do you do?" in Chichewa?',
        questionFr: 'Comment dit-on "Que faites-vous?" en Chichewa?',
        correctAnswer: 'Mumachita chiyani?',
        correctAnswerFr: 'Mumachita chiyani?',
        options: ['Mumachita chiyani?', 'Mumakhala kuti?', 'Sindilankhula Chichewa bwino', 'Lankhulani pang\'onopang\'ono']
      },
      {
        id: 'ny-v1-2-10',
        type: 'type-answer',
        question: 'Type "I am a student" in Chichewa',
        questionFr: 'Tapez "Je suis étudiant" en Chichewa',
        correctAnswer: 'Ndine wophunzira',
        correctAnswerFr: 'Ndine wophunzira'
      },
      {
        id: 'ny-v1-2-11',
        type: 'multiple-choice',
        question: 'What is "I am learning Chichewa" in Chichewa?',
        questionFr: 'Comment dit-on "J\'apprends le Chichewa" en Chichewa?',
        correctAnswer: 'Ndikuphunzira Chichewa',
        correctAnswerFr: 'Ndikuphunzira Chichewa',
        options: ['Ndikuphunzira Chichewa', 'Dzina langa ndi...', 'Mumakhala kuti?', 'Sindilankhula Chichewa bwino']
      },
      {
        id: 'ny-v1-2-12',
        type: 'type-answer',
        question: 'Type "I speak a little Chichewa" in Chichewa',
        questionFr: 'Tapez "Je parle un peu Chichewa" en Chichewa',
        correctAnswer: 'Ndimalankhula Chichewa pang\'ono',
        correctAnswerFr: 'Ndimalankhula Chichewa pang\'ono',
        acceptedAnswers: ['Ndimayankhula Chichewa pang\'ono']
      },
      {
        id: 'ny-v1-2-13',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t speak Chichewa well" in Chichewa?',
        questionFr: 'Comment dit-on "Je ne parle pas bien Chichewa" en Chichewa?',
        correctAnswer: 'Sindilankhula Chichewa bwino',
        correctAnswerFr: 'Sindilankhula Chichewa bwino',
        acceptedAnswers: ['Sindimayankhula Chichewa bwino'],
        options: ['Sindilankhula Chichewa bwino', 'Mungabwerezenso?', 'Dzina langa ndi...', 'Mumakhala kuti?']
      },
      {
        id: 'ny-v1-2-14',
        type: 'type-answer',
        question: 'Type "Can you help me?" in Chichewa',
        questionFr: 'Tapez "Pouvez-vous m\'aider?" en Chichewa',
        correctAnswer: 'Mungandithandize?',
        correctAnswerFr: 'Mungandithandize?'
      },
      {
        id: 'ny-v1-2-15',
        type: 'multiple-choice',
        question: 'What is "Of course" in Chichewa?',
        questionFr: 'Comment dit-on "Bien sûr" en Chichewa?',
        correctAnswer: 'Ndithudi',
        correctAnswerFr: 'Ndithudi',
        options: ['Ndithudi', 'Ndikuphunzira Chichewa', 'Mungabwerezenso?', 'Dzina langa ndi...']
      },
      {
        id: 'ny-v1-2-16',
        type: 'multiple-choice',
        question: 'How do you say "I need help" in Chichewa?',
        questionFr: 'Comment dit-on "J\'ai besoin d\'aide" en Chichewa?',
        correctAnswer: 'Ndikufuna thandizo',
        correctAnswerFr: 'Ndikufuna thandizo',
        options: ['Ndikufuna thandizo', 'Ndikumvetsa', 'Ndachokera...', 'Mumachita chiyani?']
      },
      {
        id: 'ny-v1-2-17',
        type: 'type-answer',
        question: 'Type "Can you repeat that?" in Chichewa',
        questionFr: 'Tapez "Pouvez-vous répéter?" en Chichewa',
        correctAnswer: 'Mungabwerezenso?',
        correctAnswerFr: 'Mungabwerezenso?'
      },
      {
        id: 'ny-v1-2-18',
        type: 'multiple-choice',
        question: 'What is "Speak slowly" in Chichewa?',
        questionFr: 'Comment dit-on "Parlez lentement" en Chichewa?',
        correctAnswer: 'Lankhulani pang\'onopang\'ono',
        correctAnswerFr: 'Lankhulani pang\'onopang\'ono',
        options: ['Lankhulani pang\'onopang\'ono', 'Sindilankhula Chichewa bwino', 'Ndikumvetsa', 'Ndachokera...']
      },
      {
        id: 'ny-v1-2-19',
        type: 'type-answer',
        question: 'Type "I understand" in Chichewa',
        questionFr: 'Tapez "Je comprends" en Chichewa',
        correctAnswer: 'Ndikumvetsa',
        correctAnswerFr: 'Ndikumvetsa'
      },
      {
        id: 'ny-v1-2-20',
        type: 'multiple-choice',
        question: 'How do you say "That\'s correct" in Chichewa?',
        questionFr: 'Comment dit-on "C\'est correct" en Chichewa?',
        correctAnswer: 'Ndizolondola',
        correctAnswerFr: 'Ndizolondola',
        options: ['Ndizolondola', 'Ndimakhala...', 'Sindilankhula Chichewa bwino', 'Lankhulani pang\'onopang\'ono']
      }
    ]
  }
];
