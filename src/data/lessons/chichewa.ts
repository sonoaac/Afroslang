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
