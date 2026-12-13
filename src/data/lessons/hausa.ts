import { Lesson } from '../../types';

type RawLesson = Omit<Lesson, 'stageId' | 'lessonNumber'> & { level?: number };

export const hausaLessons: Array<RawLesson | Lesson> = [
  // >>> new course (art/lessons/hausa_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/hausa_stage1.py)
  {
    "id": "ha-lesson-1",
    "stageId": "hausa-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Sannu! Meet Musa and Amina",
    "titleFr": "Sannu ! Rencontre Musa et Amina",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-l1-q1",
        "type": "multiple-choice",
        "question": "Musa waves at you. What is he saying?",
        "questionFr": "Musa te fait signe. Que dit-il ?",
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
        "explain": "\"Sannu!\" = hello! The answer is \"Yauwa, sannu!\" (yes, hello to you too).",
        "explainFr": "« Sannu ! » = bonjour ! On répond « Yauwa, sannu ! » (oui, bonjour à toi aussi).",
        "talk": {
          "who": "ugo",
          "line": "Sannu!",
          "wave": true,
          "reply": "Yauwa, sannu!"
        }
      },
      {
        "id": "ha-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"Sannu\" mean?",
        "questionFr": "Que veut dire « Sannu » ?",
        "correctAnswer": "Hello",
        "options": [
          "Hello",
          "Goodbye",
          "What is your name?",
          "Name"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Bonjour",
          "Au revoir",
          "Comment tu t'appelles ?",
          "Nom"
        ],
        "explain": "\"Sannu\" = hello, at any time of day. To someone busy or hurt it also means \"well done\" or \"sorry\".",
        "explainFr": "« Sannu » = bonjour, à toute heure. À quelqu'un d'occupé ou blessé, il veut aussi dire « bravo » ou « désolé »."
      },
      {
        "id": "ha-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ina lafiya?\" mean?",
        "questionFr": "Que veut dire « Ina lafiya? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "How are you?",
          "I am fine",
          "Hello",
          "Goodbye"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Comment ça va ?",
          "Ça va bien",
          "Bonjour",
          "Au revoir"
        ],
        "explain": "\"Ina lafiya?\" = how is your health? It fits anyone, man or woman.",
        "explainFr": "« Ina lafiya ? » = comment va ta santé ? Ça convient à tout le monde, homme ou femme."
      },
      {
        "id": "ha-l1-q4",
        "type": "multiple-choice",
        "question": "Amina asks you something. What does she want to know?",
        "questionFr": "Amina te demande quelque chose. Que veut-elle savoir ?",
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
        "explain": "\"Ina lafiya?\" = how are you? (how is your health?)",
        "explainFr": "« Ina lafiya ? » = comment ça va ?",
        "talk": {
          "who": "ada",
          "line": "Ina lafiya?",
          "reply": "Lafiya lau!"
        }
      },
      {
        "id": "ha-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"Lafiya lau\" mean?",
        "questionFr": "Que veut dire « Lafiya lau » ?",
        "correctAnswer": "I am fine",
        "options": [
          "Name",
          "Hello",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Ça va bien",
        "optionsFr": [
          "Nom",
          "Bonjour",
          "Comment ça va ?",
          "Ça va bien"
        ],
        "explain": "\"Lafiya\" = health, well-being; \"lau\" = fully: \"in good health\".",
        "explainFr": "« Lafiya » = santé ; « lau » = tout à fait : « en bonne santé »."
      },
      {
        "id": "ha-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"Suna\" mean?",
        "questionFr": "Que veut dire « Suna » ?",
        "correctAnswer": "Name",
        "options": [
          "Hello",
          "I am fine",
          "Name",
          "Welcome"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Bonjour",
          "Ça va bien",
          "Nom",
          "Bienvenue"
        ],
        "explain": "\"Suna\" = Name.",
        "explainFr": "« Suna » = Nom."
      },
      {
        "id": "ha-l1-q7",
        "type": "type-answer",
        "question": "Answer Amina: tell her you are fine.",
        "questionFr": "Réponds à Amina : dis-lui que ça va bien.",
        "correctAnswer": "Lafiya lau",
        "explain": "\"Lafiya lau\" = I am fine (in good health).",
        "explainFr": "« Lafiya lau » = ça va bien."
      },
      {
        "id": "ha-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"Yaya sunanka?\" mean?",
        "questionFr": "Que veut dire « Yaya sunanka? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "Goodbye",
          "How are you?",
          "What is your name?"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Au revoir",
          "Comment ça va ?",
          "Comment tu t'appelles ?"
        ],
        "explain": "\"Yaya\" = how, \"sunanka\" = your name (to a boy or man; to a girl: \"sunanki\").",
        "explainFr": "« Yaya » = comment, « sunanka » = ton nom (à un garçon ; à une fille : « sunanki »)."
      },
      {
        "id": "ha-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"Barka da zuwa\" mean?",
        "questionFr": "Que veut dire « Barka da zuwa » ?",
        "correctAnswer": "Welcome",
        "options": [
          "I am fine",
          "Name",
          "Hello",
          "Welcome"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Ça va bien",
          "Nom",
          "Bonjour",
          "Bienvenue"
        ],
        "explain": "\"Barka da zuwa\" = blessings on your coming: welcome.",
        "explainFr": "« Barka da zuwa » = bénédiction sur ta venue : bienvenue."
      },
      {
        "id": "ha-l1-q10",
        "type": "multiple-choice",
        "question": "What does Musa ask you?",
        "questionFr": "Que te demande Musa ?",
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
          "line": "Yaya sunanka?"
        }
      },
      {
        "id": "ha-l1-q11",
        "type": "type-answer",
        "question": "Answer Musa with YOUR name: \"Sunana …\"",
        "questionFr": "Réponds à Musa avec TON prénom : « Sunana … »",
        "correctAnswer": "Sunana …",
        "explain": "Sunana … = My name is … (suna = name, -na = my)",
        "explainFr": "Sunana … = Je m'appelle … (suna = nom, -na = mon)",
        "acceptPrefix": "Sunana",
        "talk": {
          "who": "ugo",
          "line": "Yaya sunanka?",
          "reply": "Barka da zuwa, {name}!"
        }
      },
      {
        "id": "ha-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"Sai an jima\" mean?",
        "questionFr": "Que veut dire « Sai an jima » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "What is your name?",
          "I am fine",
          "Goodbye",
          "How are you?"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Ça va bien",
          "Au revoir",
          "Comment ça va ?"
        ],
        "explain": "\"Sai an jima\" = until a while from now: see you later, bye.",
        "explainFr": "« Sai an jima » = à tout à l'heure, au revoir."
      },
      {
        "id": "ha-l1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Hausa?",
        "questionFr": "Comment dit-on « Bonjour » en haoussa ?",
        "correctAnswer": "Sannu",
        "options": [
          "Sannu",
          "Barka da zuwa",
          "Lafiya lau",
          "Yaya sunanka?"
        ],
        "explain": "\"Sannu\" = hello, at any time of day. To someone busy or hurt it also means \"well done\" or \"sorry\".",
        "explainFr": "« Sannu » = bonjour, à toute heure. À quelqu'un d'occupé ou blessé, il veut aussi dire « bravo » ou « désolé »."
      },
      {
        "id": "ha-l1-q14",
        "type": "multiple-choice",
        "question": "What is Amina telling you?",
        "questionFr": "Que te dit Amina ?",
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
        "explain": "\"Sunana Amina\" = my name is Amina.",
        "explainFr": "« Sunana Amina » = je m'appelle Amina.",
        "talk": {
          "who": "ada",
          "line": "Sunana Amina."
        }
      },
      {
        "id": "ha-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"What is your name?\" in Hausa?",
        "questionFr": "Comment dit-on « Comment tu t'appelles ? » en haoussa ?",
        "correctAnswer": "Yaya sunanka?",
        "options": [
          "Ina lafiya?",
          "Lafiya lau",
          "Sannu",
          "Yaya sunanka?"
        ],
        "explain": "\"Yaya\" = how, \"sunanka\" = your name (to a boy or man; to a girl: \"sunanki\").",
        "explainFr": "« Yaya » = comment, « sunanka » = ton nom (à un garçon ; à une fille : « sunanki »)."
      },
      {
        "id": "ha-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Hausa?",
        "questionFr": "Comment dit-on « Ça va bien » en haoussa ?",
        "correctAnswer": "Lafiya lau",
        "options": [
          "Lafiya lau",
          "Barka da zuwa",
          "Ina lafiya?",
          "Sannu"
        ],
        "explain": "\"Lafiya\" = health, well-being; \"lau\" = fully: \"in good health\".",
        "explainFr": "« Lafiya » = santé ; « lau » = tout à fait : « en bonne santé »."
      },
      {
        "id": "ha-l1-q17",
        "type": "multiple-choice",
        "question": "In \"Sunana\", which part means \"my\"?",
        "questionFr": "Dans « Sunana », quelle partie veut dire « mon » ?",
        "correctAnswer": "-na at the end",
        "options": [
          "-na at the end",
          "Su- at the start",
          "The whole word",
          "No part"
        ],
        "correctAnswerFr": "-na à la fin",
        "optionsFr": [
          "-na à la fin",
          "Su- au début",
          "Le mot entier",
          "Aucune partie"
        ],
        "explain": "\"Suna\" = name, \"-na\" = my: suna + na = sunana, my name.",
        "explainFr": "« Suna » = nom, « -na » = mon : suna + na = sunana, mon nom."
      },
      {
        "id": "ha-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Hausa?",
        "questionFr": "Comment dit-on « Nom » en haoussa ?",
        "correctAnswer": "Suna",
        "options": [
          "Lafiya lau",
          "Sannu",
          "Suna",
          "Yaya sunanka?"
        ],
        "explain": "\"Suna\" = Name.",
        "explainFr": "« Suna » = Nom."
      },
      {
        "id": "ha-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Hausa?",
        "questionFr": "Comment dit-on « Comment ça va ? » en haoussa ?",
        "correctAnswer": "Ina lafiya?",
        "options": [
          "Sannu",
          "Ina lafiya?",
          "Suna",
          "Lafiya lau"
        ],
        "explain": "\"Ina lafiya?\" = how is your health? It fits anyone, man or woman.",
        "explainFr": "« Ina lafiya ? » = comment va ta santé ? Ça convient à tout le monde, homme ou femme."
      },
      {
        "id": "ha-l1-q20",
        "type": "multiple-choice",
        "question": "Amina is leaving. What does she say?",
        "questionFr": "Amina s'en va. Que dit-elle ?",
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
          "line": "Sai an jima!",
          "wave": true,
          "reply": "Sai an jima!"
        }
      }
    ]
  },
  {
    "id": "ha-lesson-2",
    "stageId": "hausa-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "A ɗakin Amina: in Amina's room",
    "titleFr": "A ɗakin Amina : dans la chambre d'Amina",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"Ƙofa\" mean?",
        "questionFr": "Que veut dire « Ƙofa » ?",
        "correctAnswer": "Door",
        "options": [
          "Close",
          "Door",
          "Light (switch on)",
          "Put out (switch off)"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Fermer",
          "Porte",
          "Allumer",
          "Éteindre"
        ],
        "explain": "\"Ƙofa\" = Door.",
        "explainFr": "« Ƙofa » = Porte."
      },
      {
        "id": "ha-l2-q2",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Rufe ƙofa\" = close the door: rufe = close, ƙofa = door.",
        "explainFr": "« Rufe ƙofa » = ferme la porte : rufe = fermer, ƙofa = porte.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Don Allah, rufe ƙofa."
        }
      },
      {
        "id": "ha-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"Fitila\" mean?",
        "questionFr": "Que veut dire « Fitila » ?",
        "correctAnswer": "Lantern",
        "options": [
          "Put out (switch off)",
          "Close",
          "Lantern",
          "Light (switch on)"
        ],
        "correctAnswerFr": "Lanterne",
        "optionsFr": [
          "Éteindre",
          "Fermer",
          "Lanterne",
          "Allumer"
        ],
        "explain": "\"Fitila\" = Lantern.",
        "explainFr": "« Fitila » = Lanterne."
      },
      {
        "id": "ha-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"Ɗaki\" mean?",
        "questionFr": "Que veut dire « Ɗaki » ?",
        "correctAnswer": "Room",
        "options": [
          "Door",
          "Room",
          "Close",
          "Open"
        ],
        "correctAnswerFr": "Chambre",
        "optionsFr": [
          "Porte",
          "Chambre",
          "Fermer",
          "Ouvrir"
        ],
        "explain": "\"Ɗaki\" = Room.",
        "explainFr": "« Ɗaki » = Chambre."
      },
      {
        "id": "ha-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"Buɗe\" mean?",
        "questionFr": "Que veut dire « Buɗe » ?",
        "correctAnswer": "Open",
        "options": [
          "Open",
          "Door",
          "Light (switch on)",
          "Lantern"
        ],
        "correctAnswerFr": "Ouvrir",
        "optionsFr": [
          "Ouvrir",
          "Porte",
          "Allumer",
          "Lanterne"
        ],
        "explain": "\"Buɗe\" = Open.",
        "explainFr": "« Buɗe » = Ouvrir."
      },
      {
        "id": "ha-l2-q6",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Kashe fitila\" = put out the lantern: kashe = put out, fitila = lantern.",
        "explainFr": "« Kashe fitila » = éteins la lanterne : kashe = éteindre, fitila = lanterne.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Kashe fitila."
        }
      },
      {
        "id": "ha-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"Rufe\" mean?",
        "questionFr": "Que veut dire « Rufe » ?",
        "correctAnswer": "Close",
        "options": [
          "Please",
          "Room",
          "Close",
          "Lantern"
        ],
        "correctAnswerFr": "Fermer",
        "optionsFr": [
          "S'il te plaît",
          "Chambre",
          "Fermer",
          "Lanterne"
        ],
        "explain": "\"Rufe\" = Close.",
        "explainFr": "« Rufe » = Fermer."
      },
      {
        "id": "ha-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"Kunna\" mean?",
        "questionFr": "Que veut dire « Kunna » ?",
        "correctAnswer": "Light (switch on)",
        "options": [
          "Light (switch on)",
          "Please",
          "Put out (switch off)",
          "Lantern"
        ],
        "correctAnswerFr": "Allumer",
        "optionsFr": [
          "Allumer",
          "S'il te plaît",
          "Éteindre",
          "Lanterne"
        ],
        "explain": "\"Kunna\" = Light (switch on).",
        "explainFr": "« Kunna » = Allumer."
      },
      {
        "id": "ha-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"Kashe\" mean?",
        "questionFr": "Que veut dire « Kashe » ?",
        "correctAnswer": "Put out (switch off)",
        "options": [
          "Open",
          "Put out (switch off)",
          "Please",
          "Door"
        ],
        "correctAnswerFr": "Éteindre",
        "optionsFr": [
          "Ouvrir",
          "Éteindre",
          "S'il te plaît",
          "Porte"
        ],
        "explain": "\"Kashe\" = Put out (switch off).",
        "explainFr": "« Kashe » = Éteindre."
      },
      {
        "id": "ha-l2-q10",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Buɗe ƙofa\" = open the door: buɗe = open.",
        "explainFr": "« Buɗe ƙofa » = ouvre la porte : buɗe = ouvrir.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Don Allah, buɗe ƙofa."
        }
      },
      {
        "id": "ha-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"Don Allah\" mean?",
        "questionFr": "Que veut dire « Don Allah » ?",
        "correctAnswer": "Please",
        "options": [
          "Light (switch on)",
          "Put out (switch off)",
          "Door",
          "Please"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "Allumer",
          "Éteindre",
          "Porte",
          "S'il te plaît"
        ],
        "explain": "\"Don Allah\" = please (\"for God's sake\"), to anyone.",
        "explainFr": "« Don Allah » = s'il te plaît (« pour Dieu »), à tout le monde."
      },
      {
        "id": "ha-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Light (switch on)\" in Hausa?",
        "questionFr": "Comment dit-on « Allumer » en haoussa ?",
        "correctAnswer": "Kunna",
        "options": [
          "Kashe",
          "Kunna",
          "Ƙofa",
          "Buɗe"
        ],
        "explain": "\"Kunna\" = Light (switch on).",
        "explainFr": "« Kunna » = Allumer."
      },
      {
        "id": "ha-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Hausa?",
        "questionFr": "Comment dit-on « Porte » en haoussa ?",
        "correctAnswer": "Ƙofa",
        "options": [
          "Rufe",
          "Fitila",
          "Ƙofa",
          "Don Allah"
        ],
        "explain": "\"Ƙofa\" = Door.",
        "explainFr": "« Ƙofa » = Porte."
      },
      {
        "id": "ha-l2-q14",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Kunna fitila\" = light the lantern: kunna = light, switch on.",
        "explainFr": "« Kunna fitila » = allume la lanterne : kunna = allumer.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Kunna fitila."
        }
      },
      {
        "id": "ha-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Room\" in Hausa?",
        "questionFr": "Comment dit-on « Chambre » en haoussa ?",
        "correctAnswer": "Ɗaki",
        "options": [
          "Ɗaki",
          "Ƙofa",
          "Don Allah",
          "Kashe"
        ],
        "explain": "\"Ɗaki\" = Room.",
        "explainFr": "« Ɗaki » = Chambre."
      },
      {
        "id": "ha-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Lantern\" in Hausa?",
        "questionFr": "Comment dit-on « Lanterne » en haoussa ?",
        "correctAnswer": "Fitila",
        "options": [
          "Fitila",
          "Buɗe",
          "Ɗaki",
          "Ƙofa"
        ],
        "explain": "\"Fitila\" = Lantern.",
        "explainFr": "« Fitila » = Lanterne."
      },
      {
        "id": "ha-l2-q17",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Don Allah\" can come first or last: it is still please.",
        "explainFr": "« Don Allah » peut venir au début ou à la fin : c'est toujours s'il te plaît.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Rufe ƙofa, don Allah."
        }
      },
      {
        "id": "ha-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Hausa?",
        "questionFr": "Comment dit-on « Ouvrir » en haoussa ?",
        "correctAnswer": "Buɗe",
        "options": [
          "Ƙofa",
          "Buɗe",
          "Kunna",
          "Ɗaki"
        ],
        "explain": "\"Buɗe\" = Open.",
        "explainFr": "« Buɗe » = Ouvrir."
      },
      {
        "id": "ha-l2-q19",
        "type": "multiple-choice",
        "question": "Amina says \"Na gode!\" after you help her. What does it mean?",
        "questionFr": "Amina dit « Na gode ! » après ton aide. Que veut dire ce mot ?",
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
        "explain": "\"Na gode\" = thank you (\"I thank\"). The answer: \"Ba komai\" (it is nothing).",
        "explainFr": "« Na gode » = merci (« je remercie »). On répond : « Ba komai » (ce n'est rien).",
        "talk": {
          "who": "ada",
          "line": "Na gode!",
          "reply": "Ba komai!"
        }
      },
      {
        "id": "ha-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Close\" in Hausa?",
        "questionFr": "Comment dit-on « Fermer » en haoussa ?",
        "correctAnswer": "Rufe",
        "options": [
          "Kashe",
          "Fitila",
          "Buɗe",
          "Rufe"
        ],
        "explain": "\"Rufe\" = Close.",
        "explainFr": "« Rufe » = Fermer."
      }
    ]
  },
  {
    "id": "ha-lesson-3",
    "stageId": "hausa-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Sautuka: sounds and hooked letters",
    "titleFr": "Sautuka : sons et lettres à crochet",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-l3-q1",
        "type": "multiple-choice",
        "question": "Hausa has letters with a hook: ɓ and ɗ. How are they said?",
        "questionFr": "Le haoussa a des lettres à crochet : ɓ et ɗ. Comment se disent-elles ?",
        "correctAnswer": "b and d with the throat pulling in",
        "options": [
          "b and d with the throat pulling in",
          "like p and t",
          "like m and n",
          "they are silent"
        ],
        "correctAnswerFr": "b et d avec la gorge qui aspire",
        "optionsFr": [
          "b et d avec la gorge qui aspire",
          "comme p et t",
          "comme m et n",
          "elles sont muettes"
        ],
        "explain": "For ɓ and ɗ the voice box drops a little, so the air goes IN: a deeper, \"gulped\" b and d.",
        "explainFr": "Pour ɓ et ɗ, le larynx descend un peu et l'air rentre : un b et un d plus profonds, « avalés »."
      },
      {
        "id": "ha-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ɗa\" mean?",
        "questionFr": "Que veut dire « Ɗa » ?",
        "correctAnswer": "Son",
        "options": [
          "I do not understand",
          "I understand",
          "Son",
          "Ground, land"
        ],
        "correctAnswerFr": "Fils",
        "optionsFr": [
          "Je ne comprends pas",
          "Je comprends",
          "Fils",
          "Sol, pays"
        ],
        "explain": "\"Ɗa\" with the hooked ɗ = son.",
        "explainFr": "« Ɗa » avec le ɗ crochet = fils."
      },
      {
        "id": "ha-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"Da\" mean?",
        "questionFr": "Que veut dire « Da » ?",
        "correctAnswer": "With, and",
        "options": [
          "Son",
          "Please say it again",
          "Mouse",
          "With, and"
        ],
        "correctAnswerFr": "Avec, et",
        "optionsFr": [
          "Fils",
          "Répète, s'il te plaît",
          "Souris",
          "Avec, et"
        ],
        "explain": "\"Da\" with a plain d = with, and.",
        "explainFr": "« Da » avec un d simple = avec, et."
      },
      {
        "id": "ha-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"Ƙasa\" mean?",
        "questionFr": "Que veut dire « Ƙasa » ?",
        "correctAnswer": "Ground, land",
        "options": [
          "Please say it again",
          "I understand",
          "Ground, land",
          "Mouse"
        ],
        "correctAnswerFr": "Sol, pays",
        "optionsFr": [
          "Répète, s'il te plaît",
          "Je comprends",
          "Sol, pays",
          "Souris"
        ],
        "explain": "\"Ƙasa\" with ƙ (a hard k from the throat) = ground, land, country.",
        "explainFr": "« Ƙasa » avec ƙ (un k dur de la gorge) = sol, terre, pays."
      },
      {
        "id": "ha-l3-q5",
        "type": "multiple-choice",
        "question": "\"ɗa\" (son) and \"da\" (with): what makes them two different words?",
        "questionFr": "« ɗa » (fils) et « da » (avec) : qu'est-ce qui en fait deux mots ?",
        "correctAnswer": "The hooked letter",
        "options": [
          "The hooked letter",
          "The vowel",
          "How long you say it",
          "Nothing"
        ],
        "correctAnswerFr": "La lettre à crochet",
        "optionsFr": [
          "La lettre à crochet",
          "La voyelle",
          "La durée",
          "Rien"
        ],
        "explain": "The hook changes the word: ɗa = son, da = with. Never drop the hook.",
        "explainFr": "Le crochet change le mot : ɗa = fils, da = avec. Ne l'oublie jamais."
      },
      {
        "id": "ha-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ɓera\" mean?",
        "questionFr": "Que veut dire « Ɓera » ?",
        "correctAnswer": "Mouse",
        "options": [
          "Mouse",
          "Son",
          "I understand",
          "With, and"
        ],
        "correctAnswerFr": "Souris",
        "optionsFr": [
          "Souris",
          "Fils",
          "Je comprends",
          "Avec, et"
        ],
        "explain": "\"Ɓera\" with the hooked ɓ = mouse.",
        "explainFr": "« Ɓera » avec le ɓ crochet = souris."
      },
      {
        "id": "ha-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"Na gane\" mean?",
        "questionFr": "Que veut dire « Na gane » ?",
        "correctAnswer": "I understand",
        "options": [
          "With, and",
          "Son",
          "Ground, land",
          "I understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Avec, et",
          "Fils",
          "Sol, pays",
          "Je comprends"
        ],
        "explain": "\"Na\" = I (did), \"gane\" = understand, see.",
        "explainFr": "« Na » = je, « gane » = comprendre, voir."
      },
      {
        "id": "ha-l3-q8",
        "type": "multiple-choice",
        "question": "How is the letter \"c\" said in Hausa, as in \"ci\" (eat)?",
        "questionFr": "Comment se dit la lettre « c » en haoussa, comme dans « ci » (manger) ?",
        "correctAnswer": "Like \"ch\" in \"chair\"",
        "options": [
          "Like \"ch\" in \"chair\"",
          "Like \"k\" in \"kite\"",
          "Like \"s\" in \"sun\"",
          "Like \"ts\" in \"cats\""
        ],
        "correctAnswerFr": "Comme « tch » dans « tchao »",
        "optionsFr": [
          "Comme « tch » dans « tchao »",
          "Comme « k » dans « kilo »",
          "Comme « s » dans « sol »",
          "Comme « ts » dans « tsar »"
        ]
      },
      {
        "id": "ha-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"Ban gane ba\" mean?",
        "questionFr": "Que veut dire « Ban gane ba » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "Please say it again",
          "Ground, land",
          "I understand",
          "I do not understand"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Répète, s'il te plaît",
          "Sol, pays",
          "Je comprends",
          "Je ne comprends pas"
        ],
        "explain": "\"Ban ... ba\" wraps the word: I did not ... (like French \"ne ... pas\").",
        "explainFr": "« Ban ... ba » encadre le mot : je n'ai pas ... (comme « ne ... pas »)."
      },
      {
        "id": "ha-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"Don Allah, sake faɗa\" mean?",
        "questionFr": "Que veut dire « Don Allah, sake faɗa » ?",
        "correctAnswer": "Please say it again",
        "options": [
          "I do not understand",
          "Please say it again",
          "I understand",
          "Son"
        ],
        "correctAnswerFr": "Répète, s'il te plaît",
        "optionsFr": [
          "Je ne comprends pas",
          "Répète, s'il te plaît",
          "Je comprends",
          "Fils"
        ],
        "explain": "\"Sake\" = again, \"faɗa\" = say.",
        "explainFr": "« Sake » = encore, « faɗa » = dire."
      },
      {
        "id": "ha-l3-q11",
        "type": "multiple-choice",
        "question": "What does the mark in \"a'a\" (no) stand for?",
        "questionFr": "Que représente la marque dans « a'a » (non) ?",
        "correctAnswer": "A short stop in the throat",
        "options": [
          "A short stop in the throat",
          "A long a",
          "A high tone",
          "Nothing, it is silent"
        ],
        "correctAnswerFr": "Un petit arrêt dans la gorge",
        "optionsFr": [
          "Un petit arrêt dans la gorge",
          "Un a long",
          "Un ton haut",
          "Rien, c'est muet"
        ],
        "explain": "The ' is a glottal stop, the little catch in the middle of \"uh-oh\".",
        "explainFr": "Le ' est un coup de glotte, le petit arrêt au milieu de « oh-oh »."
      },
      {
        "id": "ha-l3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Hausa?",
        "questionFr": "Comment dit-on « Je comprends » en haoussa ?",
        "correctAnswer": "Na gane",
        "options": [
          "Da",
          "Na gane",
          "Ɗa",
          "Ɓera"
        ],
        "explain": "\"Na\" = I (did), \"gane\" = understand, see.",
        "explainFr": "« Na » = je, « gane » = comprendre, voir."
      },
      {
        "id": "ha-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Son\" in Hausa?",
        "questionFr": "Comment dit-on « Fils » en haoussa ?",
        "correctAnswer": "Ɗa",
        "options": [
          "Ɓera",
          "Ƙasa",
          "Ɗa",
          "Don Allah, sake faɗa"
        ],
        "explain": "\"Ɗa\" with the hooked ɗ = son.",
        "explainFr": "« Ɗa » avec le ɗ crochet = fils."
      },
      {
        "id": "ha-l3-q14",
        "type": "multiple-choice",
        "question": "How is \"ƙ\" said, as in \"ƙasa\"?",
        "questionFr": "Comment se dit « ƙ », comme dans « ƙasa » ?",
        "correctAnswer": "A hard k with a pop from the throat",
        "options": [
          "A hard k with a pop from the throat",
          "Like g in \"go\"",
          "Like h in \"hat\"",
          "Like k in \"kite\", nothing more"
        ],
        "correctAnswerFr": "Un k dur avec un claquement de la gorge",
        "optionsFr": [
          "Un k dur avec un claquement de la gorge",
          "Comme g dans « gare »",
          "Comme h anglais",
          "Comme k dans « kilo », rien de plus"
        ],
        "explain": "ƙ is k said with the throat closed, then released: a little pop.",
        "explainFr": "ƙ est un k dit gorge fermée, puis relâchée : un petit claquement."
      },
      {
        "id": "ha-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"With, and\" in Hausa?",
        "questionFr": "Comment dit-on « Avec, et » en haoussa ?",
        "correctAnswer": "Da",
        "options": [
          "Ban gane ba",
          "Ɓera",
          "Ƙasa",
          "Da"
        ],
        "explain": "\"Da\" with a plain d = with, and.",
        "explainFr": "« Da » avec un d simple = avec, et."
      },
      {
        "id": "ha-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Hausa?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en haoussa ?",
        "correctAnswer": "Ban gane ba",
        "options": [
          "Ban gane ba",
          "Da",
          "Ɓera",
          "Ƙasa"
        ],
        "explain": "\"Ban ... ba\" wraps the word: I did not ... (like French \"ne ... pas\").",
        "explainFr": "« Ban ... ba » encadre le mot : je n'ai pas ... (comme « ne ... pas »)."
      },
      {
        "id": "ha-l3-q17",
        "type": "multiple-choice",
        "question": "Hausa has high and low tones. How does everyday writing show them?",
        "questionFr": "Le haoussa a des tons hauts et bas. Comment l'écriture courante les montre-t-elle ?",
        "correctAnswer": "It does not mark them",
        "options": [
          "It does not mark them",
          "With accents on every vowel",
          "With capital letters",
          "With numbers"
        ],
        "correctAnswerFr": "Elle ne les marque pas",
        "optionsFr": [
          "Elle ne les marque pas",
          "Avec des accents sur chaque voyelle",
          "Avec des majuscules",
          "Avec des chiffres"
        ],
        "explain": "Hausa is tonal, but tones and long vowels are learnt by ear: dictionaries mark them, everyday writing does not.",
        "explainFr": "Le haoussa est tonal, mais les tons et les voyelles longues s'apprennent à l'oreille : les dictionnaires les marquent, pas l'écriture courante."
      },
      {
        "id": "ha-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Ground, land\" in Hausa?",
        "questionFr": "Comment dit-on « Sol, pays » en haoussa ?",
        "correctAnswer": "Ƙasa",
        "options": [
          "Ƙasa",
          "Don Allah, sake faɗa",
          "Ɗa",
          "Ban gane ba"
        ],
        "explain": "\"Ƙasa\" with ƙ (a hard k from the throat) = ground, land, country.",
        "explainFr": "« Ƙasa » avec ƙ (un k dur de la gorge) = sol, terre, pays."
      },
      {
        "id": "ha-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Mouse\" in Hausa?",
        "questionFr": "Comment dit-on « Souris » en haoussa ?",
        "correctAnswer": "Ɓera",
        "options": [
          "Ɓera",
          "Da",
          "Ban gane ba",
          "Don Allah, sake faɗa"
        ],
        "explain": "\"Ɓera\" with the hooked ɓ = mouse.",
        "explainFr": "« Ɓera » avec le ɓ crochet = souris."
      },
      {
        "id": "ha-l3-q20",
        "type": "multiple-choice",
        "question": "How is \"ts\" said in \"tsaya\" (stop)?",
        "questionFr": "Comment se dit « ts » dans « tsaya » (arrête) ?",
        "correctAnswer": "A hard s with a pop from the throat",
        "options": [
          "A hard s with a pop from the throat",
          "Like ts in \"cats\"",
          "Like z in \"zoo\"",
          "Like sh in \"shoe\""
        ],
        "correctAnswerFr": "Un s dur avec un claquement de la gorge",
        "optionsFr": [
          "Un s dur avec un claquement de la gorge",
          "Comme ts dans « tsar »",
          "Comme z dans « zoo »",
          "Comme ch dans « chat »"
        ],
        "explain": "Hausa \"ts\" is like ƙ: said with the throat closed, then a pop.",
        "explainFr": "Le « ts » haoussa est comme ƙ : gorge fermée, puis un claquement."
      }
    ]
  },
  {
    "id": "ha-lesson-4",
    "stageId": "hausa-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ina kasuwa take? Finding the way",
    "titleFr": "Ina kasuwa take ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-l4-q1",
        "type": "multiple-choice",
        "question": "Musa is lost. What is he asking?",
        "questionFr": "Musa est perdu. Que demande-t-il ?",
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
        "explain": "\"Ina ... take?\" = where is ...? Kasuwa = market.",
        "explainFr": "« Ina ... take ? » = où est ... ? Kasuwa = marché.",
        "talk": {
          "who": "ugo",
          "line": "Ina kasuwa take?"
        }
      },
      {
        "id": "ha-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"Kasuwa\" mean?",
        "questionFr": "Que veut dire « Kasuwa » ?",
        "correctAnswer": "Market",
        "options": [
          "Box, chest",
          "School",
          "Market",
          "Chair"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Coffre",
          "École",
          "Marché",
          "Chaise"
        ],
        "explain": "\"Kasuwa\" = Market.",
        "explainFr": "« Kasuwa » = Marché."
      },
      {
        "id": "ha-l4-q3",
        "type": "multiple-choice",
        "question": "Show Musa the way. Tap the road.",
        "questionFr": "Montre le chemin à Musa. Touche la route.",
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
        "explain": "\"Ka wuce gaba\" = go on ahead: the market is in front. (ka = you, to a boy)",
        "explainFr": "« Ka wuce gaba » = continue tout droit : le marché est devant. (ka = tu, à un garçon)",
        "place": {
          "kind": "road",
          "line": "Ka wuce gaba!"
        }
      },
      {
        "id": "ha-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"Gida\" mean?",
        "questionFr": "Que veut dire « Gida » ?",
        "correctAnswer": "Home, house",
        "options": [
          "Home, house",
          "Straight on",
          "Market",
          "Chair"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Maison",
          "Tout droit",
          "Marché",
          "Chaise"
        ],
        "explain": "\"Gida\" = Home, house.",
        "explainFr": "« Gida » = Maison."
      },
      {
        "id": "ha-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"Makaranta\" mean?",
        "questionFr": "Que veut dire « Makaranta » ?",
        "correctAnswer": "School",
        "options": [
          "Home, house",
          "School",
          "Chair",
          "Box, chest"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Maison",
          "École",
          "Chaise",
          "Coffre"
        ],
        "explain": "\"Makaranta\" = School.",
        "explainFr": "« Makaranta » = École."
      },
      {
        "id": "ha-l4-q6",
        "type": "multiple-choice",
        "question": "Show Musa the way. Tap the road.",
        "questionFr": "Montre le chemin à Musa. Touche la route.",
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
        "explain": "\"Ka yi dama\" = go right: the school.",
        "explainFr": "« Ka yi dama » = va à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "Ka yi dama!"
        }
      },
      {
        "id": "ha-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"Dama\" mean?",
        "questionFr": "Que veut dire « Dama » ?",
        "correctAnswer": "Right",
        "options": [
          "Chair",
          "Market",
          "Left",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Chaise",
          "Marché",
          "Gauche",
          "Droite"
        ],
        "explain": "\"Dama\" = Right.",
        "explainFr": "« Dama » = Droite."
      },
      {
        "id": "ha-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"Hagu\" mean?",
        "questionFr": "Que veut dire « Hagu » ?",
        "correctAnswer": "Left",
        "options": [
          "Home, house",
          "Market",
          "Left",
          "School"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Maison",
          "Marché",
          "Gauche",
          "École"
        ],
        "explain": "\"Hagu\" = Left.",
        "explainFr": "« Hagu » = Gauche."
      },
      {
        "id": "ha-l4-q9",
        "type": "multiple-choice",
        "question": "Show Musa the way. Tap the road.",
        "questionFr": "Montre le chemin à Musa. Touche la route.",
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
        "explain": "\"Ka yi hagu\" = go left: home.",
        "explainFr": "« Ka yi hagu » = va à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Ka yi hagu!"
        }
      },
      {
        "id": "ha-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"Gaba\" mean?",
        "questionFr": "Que veut dire « Gaba » ?",
        "correctAnswer": "Straight on",
        "options": [
          "Straight on",
          "Chair",
          "Box, chest",
          "Market"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Tout droit",
          "Chaise",
          "Coffre",
          "Marché"
        ],
        "explain": "\"Gaba\" = front, ahead: straight on.",
        "explainFr": "« Gaba » = devant : tout droit."
      },
      {
        "id": "ha-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"Kujera\" mean?",
        "questionFr": "Que veut dire « Kujera » ?",
        "correctAnswer": "Chair",
        "options": [
          "Market",
          "Home, house",
          "Left",
          "Chair"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Marché",
          "Maison",
          "Gauche",
          "Chaise"
        ],
        "explain": "\"Kujera\" = Chair.",
        "explainFr": "« Kujera » = Chaise."
      },
      {
        "id": "ha-l4-q12",
        "type": "multiple-choice",
        "question": "Show Musa the way. Tap the road.",
        "questionFr": "Montre le chemin à Musa. Touche la route.",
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
        "explain": "\"Ka koma baya\" = turn back: koma = return, baya = behind.",
        "explainFr": "« Ka koma baya » = fais demi-tour : koma = revenir, baya = derrière.",
        "place": {
          "kind": "road",
          "line": "Ka koma baya!"
        }
      },
      {
        "id": "ha-l4-q13",
        "type": "multiple-choice",
        "question": "What does \"Akwati\" mean?",
        "questionFr": "Que veut dire « Akwati » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "Chair",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Coffre",
          "Chaise",
          "École",
          "Droite"
        ],
        "explain": "\"Akwati\" = Box, chest.",
        "explainFr": "« Akwati » = Coffre."
      },
      {
        "id": "ha-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Home, house\" in Hausa?",
        "questionFr": "Comment dit-on « Maison » en haoussa ?",
        "correctAnswer": "Gida",
        "options": [
          "Gida",
          "Akwati",
          "Dama",
          "Kujera"
        ],
        "explain": "\"Gida\" = Home, house.",
        "explainFr": "« Gida » = Maison."
      },
      {
        "id": "ha-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Musa says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Musa. Touche où va le ballon.",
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
        "explain": "\"A kan\" = on top of: on the chair.",
        "explainFr": "« A kan » = sur : sur la chaise.",
        "place": {
          "kind": "ball",
          "line": "Sa ƙwallo a kan kujera!"
        }
      },
      {
        "id": "ha-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Hausa?",
        "questionFr": "Comment dit-on « École » en haoussa ?",
        "correctAnswer": "Makaranta",
        "options": [
          "Makaranta",
          "Hagu",
          "Gida",
          "Kujera"
        ],
        "explain": "\"Makaranta\" = School.",
        "explainFr": "« Makaranta » = École."
      },
      {
        "id": "ha-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Musa says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Musa. Touche où va le ballon.",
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
        "explain": "\"A ƙarƙashin\" = under.",
        "explainFr": "« A ƙarƙashin » = sous.",
        "place": {
          "kind": "ball",
          "line": "Sa ƙwallo a ƙarƙashin kujera!"
        }
      },
      {
        "id": "ha-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Hausa?",
        "questionFr": "Comment dit-on « Marché » en haoussa ?",
        "correctAnswer": "Kasuwa",
        "options": [
          "Kasuwa",
          "Hagu",
          "Kujera",
          "Makaranta"
        ],
        "explain": "\"Kasuwa\" = Market.",
        "explainFr": "« Kasuwa » = Marché."
      },
      {
        "id": "ha-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Musa says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Musa. Touche où va le ballon.",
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
        "explain": "\"Cikin\" = inside: into the chest.",
        "explainFr": "« Cikin » = dans : dans le coffre.",
        "place": {
          "kind": "ball",
          "line": "Sa ƙwallo cikin akwati!"
        }
      },
      {
        "id": "ha-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Musa says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Musa. Touche où va le ballon.",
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
        "explain": "\"A gefen\" = beside.",
        "explainFr": "« A gefen » = à côté de.",
        "place": {
          "kind": "ball",
          "line": "Sa ƙwallo a gefen kujera!"
        }
      }
    ]
  },
  {
    "id": "ha-lesson-5",
    "stageId": "hausa-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-l5-q1",
        "type": "multiple-choice",
        "question": "What does \"Kasuwa\" mean?",
        "questionFr": "Que veut dire « Kasuwa » ?",
        "correctAnswer": "Market",
        "options": [
          "Box, chest",
          "School",
          "Market",
          "Chair"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Coffre",
          "École",
          "Marché",
          "Chaise"
        ],
        "explain": "\"Kasuwa\" = Market.",
        "explainFr": "« Kasuwa » = Marché."
      },
      {
        "id": "ha-l5-q2",
        "type": "multiple-choice",
        "question": "How is \"ƙ\" said, as in \"ƙasa\"?",
        "questionFr": "Comment se dit « ƙ », comme dans « ƙasa » ?",
        "correctAnswer": "A hard k with a pop from the throat",
        "options": [
          "A hard k with a pop from the throat",
          "Like g in \"go\"",
          "Like h in \"hat\"",
          "Like k in \"kite\", nothing more"
        ],
        "correctAnswerFr": "Un k dur avec un claquement de la gorge",
        "optionsFr": [
          "Un k dur avec un claquement de la gorge",
          "Comme g dans « gare »",
          "Comme h anglais",
          "Comme k dans « kilo », rien de plus"
        ],
        "explain": "ƙ is k said with the throat closed, then released: a little pop.",
        "explainFr": "ƙ est un k dit gorge fermée, puis relâchée : un petit claquement."
      },
      {
        "id": "ha-l5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Hausa?",
        "questionFr": "Comment dit-on « Porte » en haoussa ?",
        "correctAnswer": "Ƙofa",
        "options": [
          "Rufe",
          "Fitila",
          "Ƙofa",
          "Don Allah"
        ],
        "explain": "\"Ƙofa\" = Door.",
        "explainFr": "« Ƙofa » = Porte."
      },
      {
        "id": "ha-l5-q4",
        "type": "multiple-choice",
        "question": "What does \"Ban gane ba\" mean?",
        "questionFr": "Que veut dire « Ban gane ba » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "Please say it again",
          "Ground, land",
          "I understand",
          "I do not understand"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Répète, s'il te plaît",
          "Sol, pays",
          "Je comprends",
          "Je ne comprends pas"
        ],
        "explain": "\"Ban ... ba\" wraps the word: I did not ... (like French \"ne ... pas\").",
        "explainFr": "« Ban ... ba » encadre le mot : je n'ai pas ... (comme « ne ... pas »)."
      },
      {
        "id": "ha-l5-q5",
        "type": "multiple-choice",
        "question": "What does \"Barka da zuwa\" mean?",
        "questionFr": "Que veut dire « Barka da zuwa » ?",
        "correctAnswer": "Welcome",
        "options": [
          "I am fine",
          "Name",
          "Hello",
          "Welcome"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Ça va bien",
          "Nom",
          "Bonjour",
          "Bienvenue"
        ],
        "explain": "\"Barka da zuwa\" = blessings on your coming: welcome.",
        "explainFr": "« Barka da zuwa » = bénédiction sur ta venue : bienvenue."
      },
      {
        "id": "ha-l5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Hausa?",
        "questionFr": "Comment dit-on « Comment ça va ? » en haoussa ?",
        "correctAnswer": "Ina lafiya?",
        "options": [
          "Sannu",
          "Ina lafiya?",
          "Suna",
          "Lafiya lau"
        ],
        "explain": "\"Ina lafiya?\" = how is your health? It fits anyone, man or woman.",
        "explainFr": "« Ina lafiya ? » = comment va ta santé ? Ça convient à tout le monde, homme ou femme."
      },
      {
        "id": "ha-l5-q7",
        "type": "multiple-choice",
        "question": "What does \"Gaba\" mean?",
        "questionFr": "Que veut dire « Gaba » ?",
        "correctAnswer": "Straight on",
        "options": [
          "Straight on",
          "Chair",
          "Box, chest",
          "Market"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Tout droit",
          "Chaise",
          "Coffre",
          "Marché"
        ],
        "explain": "\"Gaba\" = front, ahead: straight on.",
        "explainFr": "« Gaba » = devant : tout droit."
      },
      {
        "id": "ha-l5-q8",
        "type": "multiple-choice",
        "question": "How is \"ts\" said in \"tsaya\" (stop)?",
        "questionFr": "Comment se dit « ts » dans « tsaya » (arrête) ?",
        "correctAnswer": "A hard s with a pop from the throat",
        "options": [
          "A hard s with a pop from the throat",
          "Like ts in \"cats\"",
          "Like z in \"zoo\"",
          "Like sh in \"shoe\""
        ],
        "correctAnswerFr": "Un s dur avec un claquement de la gorge",
        "optionsFr": [
          "Un s dur avec un claquement de la gorge",
          "Comme ts dans « tsar »",
          "Comme z dans « zoo »",
          "Comme ch dans « chat »"
        ],
        "explain": "Hausa \"ts\" is like ƙ: said with the throat closed, then a pop.",
        "explainFr": "Le « ts » haoussa est comme ƙ : gorge fermée, puis un claquement."
      },
      {
        "id": "ha-l5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Hausa?",
        "questionFr": "Comment dit-on « Je comprends » en haoussa ?",
        "correctAnswer": "Na gane",
        "options": [
          "Da",
          "Na gane",
          "Ɗa",
          "Ɓera"
        ],
        "explain": "\"Na\" = I (did), \"gane\" = understand, see.",
        "explainFr": "« Na » = je, « gane » = comprendre, voir."
      },
      {
        "id": "ha-l5-q10",
        "type": "multiple-choice",
        "question": "What does \"Ɗaki\" mean?",
        "questionFr": "Que veut dire « Ɗaki » ?",
        "correctAnswer": "Room",
        "options": [
          "Door",
          "Room",
          "Close",
          "Open"
        ],
        "correctAnswerFr": "Chambre",
        "optionsFr": [
          "Porte",
          "Chambre",
          "Fermer",
          "Ouvrir"
        ],
        "explain": "\"Ɗaki\" = Room.",
        "explainFr": "« Ɗaki » = Chambre."
      },
      {
        "id": "ha-l5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Hausa?",
        "questionFr": "Comment dit-on « Ouvrir » en haoussa ?",
        "correctAnswer": "Buɗe",
        "options": [
          "Ƙofa",
          "Buɗe",
          "Kunna",
          "Ɗaki"
        ],
        "explain": "\"Buɗe\" = Open.",
        "explainFr": "« Buɗe » = Ouvrir."
      },
      {
        "id": "ha-l5-q12",
        "type": "multiple-choice",
        "question": "What does \"Yaya sunanka?\" mean?",
        "questionFr": "Que veut dire « Yaya sunanka? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "Goodbye",
          "How are you?",
          "What is your name?"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Au revoir",
          "Comment ça va ?",
          "Comment tu t'appelles ?"
        ],
        "explain": "\"Yaya\" = how, \"sunanka\" = your name (to a boy or man; to a girl: \"sunanki\").",
        "explainFr": "« Yaya » = comment, « sunanka » = ton nom (à un garçon ; à une fille : « sunanki »)."
      },
      {
        "id": "ha-l5-q13",
        "type": "multiple-choice",
        "question": "What does \"Lafiya lau\" mean?",
        "questionFr": "Que veut dire « Lafiya lau » ?",
        "correctAnswer": "I am fine",
        "options": [
          "Name",
          "Hello",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Ça va bien",
        "optionsFr": [
          "Nom",
          "Bonjour",
          "Comment ça va ?",
          "Ça va bien"
        ],
        "explain": "\"Lafiya\" = health, well-being; \"lau\" = fully: \"in good health\".",
        "explainFr": "« Lafiya » = santé ; « lau » = tout à fait : « en bonne santé »."
      },
      {
        "id": "ha-l5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Hausa?",
        "questionFr": "Comment dit-on « Bonjour » en haoussa ?",
        "correctAnswer": "Sannu",
        "options": [
          "Sannu",
          "Barka da zuwa",
          "Lafiya lau",
          "Yaya sunanka?"
        ],
        "explain": "\"Sannu\" = hello, at any time of day. To someone busy or hurt it also means \"well done\" or \"sorry\".",
        "explainFr": "« Sannu » = bonjour, à toute heure. À quelqu'un d'occupé ou blessé, il veut aussi dire « bravo » ou « désolé »."
      },
      {
        "id": "ha-l5-q15",
        "type": "multiple-choice",
        "question": "What does \"Akwati\" mean?",
        "questionFr": "Que veut dire « Akwati » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "Chair",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Coffre",
          "Chaise",
          "École",
          "Droite"
        ],
        "explain": "\"Akwati\" = Box, chest.",
        "explainFr": "« Akwati » = Coffre."
      },
      {
        "id": "ha-l5-q16",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Don Allah\" can come first or last: it is still please.",
        "explainFr": "« Don Allah » peut venir au début ou à la fin : c'est toujours s'il te plaît.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Rufe ƙofa, don Allah."
        }
      },
      {
        "id": "ha-l5-q17",
        "type": "multiple-choice",
        "question": "What does \"Hagu\" mean?",
        "questionFr": "Que veut dire « Hagu » ?",
        "correctAnswer": "Left",
        "options": [
          "Home, house",
          "Market",
          "Left",
          "School"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Maison",
          "Marché",
          "Gauche",
          "École"
        ],
        "explain": "\"Hagu\" = Left.",
        "explainFr": "« Hagu » = Gauche."
      },
      {
        "id": "ha-l5-q18",
        "type": "multiple-choice",
        "question": "What does \"Buɗe\" mean?",
        "questionFr": "Que veut dire « Buɗe » ?",
        "correctAnswer": "Open",
        "options": [
          "Open",
          "Door",
          "Light (switch on)",
          "Lantern"
        ],
        "correctAnswerFr": "Ouvrir",
        "optionsFr": [
          "Ouvrir",
          "Porte",
          "Allumer",
          "Lanterne"
        ],
        "explain": "\"Buɗe\" = Open.",
        "explainFr": "« Buɗe » = Ouvrir."
      },
      {
        "id": "ha-l5-q19",
        "type": "multiple-choice",
        "question": "Do what Musa says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Musa. Touche où va le ballon.",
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
        "explain": "\"A ƙarƙashin\" = under.",
        "explainFr": "« A ƙarƙashin » = sous.",
        "place": {
          "kind": "ball",
          "line": "Sa ƙwallo a ƙarƙashin kujera!"
        }
      },
      {
        "id": "ha-l5-q20",
        "type": "multiple-choice",
        "question": "Hausa has letters with a hook: ɓ and ɗ. How are they said?",
        "questionFr": "Le haoussa a des lettres à crochet : ɓ et ɗ. Comment se disent-elles ?",
        "correctAnswer": "b and d with the throat pulling in",
        "options": [
          "b and d with the throat pulling in",
          "like p and t",
          "like m and n",
          "they are silent"
        ],
        "correctAnswerFr": "b et d avec la gorge qui aspire",
        "optionsFr": [
          "b et d avec la gorge qui aspire",
          "comme p et t",
          "comme m et n",
          "elles sont muettes"
        ],
        "explain": "For ɓ and ɗ the voice box drops a little, so the air goes IN: a deeper, \"gulped\" b and d.",
        "explainFr": "Pour ɓ et ɗ, le larynx descend un peu et l'air rentre : un b et un d plus profonds, « avalés »."
      }
    ]
  },
  {
    "id": "ha-lesson-6",
    "stageId": "hausa-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ina kwana! A day in the town",
    "titleFr": "Ina kwana ! Une journée en ville",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Musa greets you. What does he say?",
        "questionFr": "7 h du matin. Musa te salue. Que dit-il ?",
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
        "explain": "\"Ina kwana?\" = good morning (\"how did you sleep?\"). Answer: \"Lafiya lau\".",
        "explainFr": "« Ina kwana ? » = bonjour (« comment as-tu dormi ? »). Réponse : « Lafiya lau ».",
        "talk": {
          "who": "ugo",
          "line": "Ina kwana!",
          "wave": true,
          "reply": "Lafiya lau!"
        }
      },
      {
        "id": "ha-l6-q2",
        "type": "multiple-choice",
        "question": "What does \"Yaya sunanka?\" mean?",
        "questionFr": "Que veut dire « Yaya sunanka? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "Goodbye",
          "How are you?",
          "What is your name?"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Au revoir",
          "Comment ça va ?",
          "Comment tu t'appelles ?"
        ],
        "explain": "\"Yaya\" = how, \"sunanka\" = your name (to a boy or man; to a girl: \"sunanki\").",
        "explainFr": "« Yaya » = comment, « sunanka » = ton nom (à un garçon ; à une fille : « sunanki »)."
      },
      {
        "id": "ha-l6-q3",
        "type": "type-answer",
        "question": "Greet Musa back: it is still morning.",
        "questionFr": "Réponds à Musa : c'est encore le matin.",
        "correctAnswer": "Ina kwana"
      },
      {
        "id": "ha-l6-q4",
        "type": "multiple-choice",
        "question": "What does \"Rufe\" mean?",
        "questionFr": "Que veut dire « Rufe » ?",
        "correctAnswer": "Close",
        "options": [
          "Please",
          "Room",
          "Close",
          "Lantern"
        ],
        "correctAnswerFr": "Fermer",
        "optionsFr": [
          "S'il te plaît",
          "Chambre",
          "Fermer",
          "Lanterne"
        ],
        "explain": "\"Rufe\" = Close.",
        "explainFr": "« Rufe » = Fermer."
      },
      {
        "id": "ha-l6-q5",
        "type": "multiple-choice",
        "question": "1 pm. Amina is back from the well. What does she say?",
        "questionFr": "13 h. Amina revient du puits. Que dit-elle ?",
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
        "explain": "\"Ina wuni?\" = good afternoon (\"how is the day?\").",
        "explainFr": "« Ina wuni ? » = bon après-midi (« comment va la journée ? »).",
        "talk": {
          "who": "ada",
          "line": "Ina wuni!",
          "wave": true,
          "reply": "Lafiya lau!"
        }
      },
      {
        "id": "ha-l6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Hausa?",
        "questionFr": "Comment dit-on « Comment ça va ? » en haoussa ?",
        "correctAnswer": "Ina lafiya?",
        "options": [
          "Sannu",
          "Ina lafiya?",
          "Suna",
          "Lafiya lau"
        ],
        "explain": "\"Ina lafiya?\" = how is your health? It fits anyone, man or woman.",
        "explainFr": "« Ina lafiya ? » = comment va ta santé ? Ça convient à tout le monde, homme ou femme."
      },
      {
        "id": "ha-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Musa at the well. What do you say?",
        "questionFr": "Tu bouscules Musa au puits. Que dis-tu ?",
        "correctAnswer": "Yi haƙuri",
        "options": [
          "Yi haƙuri",
          "Na gode",
          "Barka da zuwa",
          "Sai an jima"
        ],
        "explain": "\"Yi haƙuri\" = sorry: \"have patience\". Na gode = thank you, Barka da zuwa = welcome, Sai an jima = goodbye.",
        "explainFr": "« Yi haƙuri » = pardon : « aie de la patience ». Na gode = merci, Barka da zuwa = bienvenue, Sai an jima = au revoir."
      },
      {
        "id": "ha-l6-q8",
        "type": "multiple-choice",
        "question": "What does \"Makaranta\" mean?",
        "questionFr": "Que veut dire « Makaranta » ?",
        "correctAnswer": "School",
        "options": [
          "Home, house",
          "School",
          "Chair",
          "Box, chest"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Maison",
          "École",
          "Chaise",
          "Coffre"
        ],
        "explain": "\"Makaranta\" = School.",
        "explainFr": "« Makaranta » = École."
      },
      {
        "id": "ha-l6-q9",
        "type": "multiple-choice",
        "question": "Amina is thirsty. What does she ask?",
        "questionFr": "Amina a soif. Que demande-t-elle ?",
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
        "explain": "\"Don Allah, ba ni ruwa\": don Allah = please, ba ni = give me, ruwa = water.",
        "explainFr": "« Don Allah, ba ni ruwa » : don Allah = s'il te plaît, ba ni = donne-moi, ruwa = eau.",
        "talk": {
          "who": "ada",
          "line": "Don Allah, ba ni ruwa.",
          "reply": "Na gode!"
        }
      },
      {
        "id": "ha-l6-q10",
        "type": "type-answer",
        "question": "Answer Amina: tell her you are fine.",
        "questionFr": "Réponds à Amina : dis-lui que ça va bien.",
        "correctAnswer": "Lafiya lau",
        "explain": "\"Lafiya lau\" = I am fine (in good health).",
        "explainFr": "« Lafiya lau » = ça va bien."
      },
      {
        "id": "ha-l6-q11",
        "type": "type-answer",
        "question": "Amina shares her mangoes with you. Type thank you.",
        "questionFr": "Amina partage ses mangues avec toi. Écris merci.",
        "correctAnswer": "Na gode",
        "explain": "\"Na gode\" = thank you.",
        "explainFr": "« Na gode » = merci."
      },
      {
        "id": "ha-l6-q12",
        "type": "multiple-choice",
        "question": "What does \"Kujera\" mean?",
        "questionFr": "Que veut dire « Kujera » ?",
        "correctAnswer": "Chair",
        "options": [
          "Market",
          "Home, house",
          "Left",
          "Chair"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Marché",
          "Maison",
          "Gauche",
          "Chaise"
        ],
        "explain": "\"Kujera\" = Chair.",
        "explainFr": "« Kujera » = Chaise."
      },
      {
        "id": "ha-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Malam Garba, the elder, greets you. What does he say?",
        "questionFr": "18 h. Malam Garba, l'ancien, te salue. Que dit-il ?",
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
        "explain": "\"Barka da yamma\" = good evening, \"ɗana\" = my son, my child. Elders call young people \"ɗana\" (a girl: \"'yata\").",
        "explainFr": "« Barka da yamma » = bonsoir, « ɗana » = mon fils, mon enfant (une fille : « 'yata »).",
        "talk": {
          "who": "elder",
          "line": "Barka da yamma, ɗana.",
          "wave": true,
          "reply": "Yauwa, barka!"
        }
      },
      {
        "id": "ha-l6-q14",
        "type": "multiple-choice",
        "question": "What does \"Kasuwa\" mean?",
        "questionFr": "Que veut dire « Kasuwa » ?",
        "correctAnswer": "Market",
        "options": [
          "Box, chest",
          "School",
          "Market",
          "Chair"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Coffre",
          "École",
          "Marché",
          "Chaise"
        ],
        "explain": "\"Kasuwa\" = Market.",
        "explainFr": "« Kasuwa » = Marché."
      },
      {
        "id": "ha-l6-q15",
        "type": "multiple-choice",
        "question": "Greet the elder back: it is evening.",
        "questionFr": "Réponds à l'ancien : c'est le soir.",
        "correctAnswer": "Barka da yamma",
        "options": [
          "Ina kwana",
          "Ina wuni",
          "Barka da yamma",
          "Sai da safe"
        ],
        "explain": "Ina kwana = morning, Ina wuni = afternoon, Barka da yamma = evening, Sai da safe = good night.",
        "explainFr": "Ina kwana = matin, Ina wuni = après-midi, Barka da yamma = soir, Sai da safe = bonne nuit."
      },
      {
        "id": "ha-l6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Hausa?",
        "questionFr": "Comment dit-on « École » en haoussa ?",
        "correctAnswer": "Makaranta",
        "options": [
          "Makaranta",
          "Hagu",
          "Gida",
          "Kujera"
        ],
        "explain": "\"Makaranta\" = School.",
        "explainFr": "« Makaranta » = École."
      },
      {
        "id": "ha-l6-q17",
        "type": "multiple-choice",
        "question": "What does \"Kunna\" mean?",
        "questionFr": "Que veut dire « Kunna » ?",
        "correctAnswer": "Light (switch on)",
        "options": [
          "Light (switch on)",
          "Please",
          "Put out (switch off)",
          "Lantern"
        ],
        "correctAnswerFr": "Allumer",
        "optionsFr": [
          "Allumer",
          "S'il te plaît",
          "Éteindre",
          "Lanterne"
        ],
        "explain": "\"Kunna\" = Light (switch on).",
        "explainFr": "« Kunna » = Allumer."
      },
      {
        "id": "ha-l6-q18",
        "type": "multiple-choice",
        "question": "9 pm. Musa goes home to sleep. What does he say?",
        "questionFr": "21 h. Musa rentre dormir. Que dit-il ?",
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
        "explain": "\"Sai da safe\" = good night: \"until the morning\".",
        "explainFr": "« Sai da safe » = bonne nuit : « jusqu'au matin ».",
        "talk": {
          "who": "ugo",
          "line": "Sai da safe!",
          "wave": true,
          "reply": "Sai da safe!"
        }
      },
      {
        "id": "ha-l6-q19",
        "type": "multiple-choice",
        "question": "What does \"Ɗaki\" mean?",
        "questionFr": "Que veut dire « Ɗaki » ?",
        "correctAnswer": "Room",
        "options": [
          "Door",
          "Room",
          "Close",
          "Open"
        ],
        "correctAnswerFr": "Chambre",
        "optionsFr": [
          "Porte",
          "Chambre",
          "Fermer",
          "Ouvrir"
        ],
        "explain": "\"Ɗaki\" = Room.",
        "explainFr": "« Ɗaki » = Chambre."
      },
      {
        "id": "ha-l6-q20",
        "type": "multiple-choice",
        "question": "Amina says \"Sai an jima! Sai gobe.\" What is \"Sai gobe\"?",
        "questionFr": "Amina dit « Sai an jima ! Sai gobe. » Que veut dire « Sai gobe » ?",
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
        "explain": "\"Gobe\" = tomorrow.",
        "explainFr": "« Gobe » = demain.",
        "talk": {
          "who": "ada",
          "line": "Sai an jima! Sai gobe.",
          "wave": true,
          "reply": "Sai gobe!"
        }
      }
    ]
  },
  {
    "id": "ha-lesson-7",
    "stageId": "hausa-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Jarrabawar Malam: the elder's test",
    "titleFr": "Jarrabawar Malam : l'épreuve de l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-l7-q1",
        "type": "type-answer",
        "question": "The elder tests you. Tell him YOUR name: \"Sunana …\"",
        "questionFr": "L'ancien te met à l'épreuve. Dis-lui TON prénom : « Sunana … »",
        "correctAnswer": "Sunana …",
        "explain": "Sunana … = My name is …",
        "explainFr": "Sunana … = Je m'appelle …",
        "acceptPrefix": "Sunana",
        "talk": {
          "who": "elder",
          "line": "Barka da zuwa, ɗana! Yaya sunanka?",
          "wave": true,
          "reply": "Madalla, {name}!"
        }
      },
      {
        "id": "ha-l7-m1",
        "type": "multiple-choice",
        "question": "What does \"Gaba\" mean?",
        "questionFr": "Que veut dire « Gaba » ?",
        "correctAnswer": "Straight on",
        "options": [
          "Straight on",
          "Chair",
          "Box, chest",
          "Market"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Tout droit",
          "Chaise",
          "Coffre",
          "Marché"
        ],
        "explain": "\"Gaba\" = front, ahead: straight on.",
        "explainFr": "« Gaba » = devant : tout droit."
      },
      {
        "id": "ha-l7-m2",
        "type": "multiple-choice",
        "question": "\"ɗa\" (son) and \"da\" (with): what makes them two different words?",
        "questionFr": "« ɗa » (fils) et « da » (avec) : qu'est-ce qui en fait deux mots ?",
        "correctAnswer": "The hooked letter",
        "options": [
          "The hooked letter",
          "The vowel",
          "How long you say it",
          "Nothing"
        ],
        "correctAnswerFr": "La lettre à crochet",
        "optionsFr": [
          "La lettre à crochet",
          "La voyelle",
          "La durée",
          "Rien"
        ],
        "explain": "The hook changes the word: ɗa = son, da = with. Never drop the hook.",
        "explainFr": "Le crochet change le mot : ɗa = fils, da = avec. Ne l'oublie jamais."
      },
      {
        "id": "ha-l7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Hausa?",
        "questionFr": "Comment dit-on « Je comprends » en haoussa ?",
        "correctAnswer": "Na gane",
        "options": [
          "Da",
          "Na gane",
          "Ɗa",
          "Ɓera"
        ],
        "explain": "\"Na\" = I (did), \"gane\" = understand, see.",
        "explainFr": "« Na » = je, « gane » = comprendre, voir."
      },
      {
        "id": "ha-l7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Ground, land\" in Hausa?",
        "questionFr": "Comment dit-on « Sol, pays » en haoussa ?",
        "correctAnswer": "Ƙasa",
        "options": [
          "Ƙasa",
          "Don Allah, sake faɗa",
          "Ɗa",
          "Ban gane ba"
        ],
        "explain": "\"Ƙasa\" with ƙ (a hard k from the throat) = ground, land, country.",
        "explainFr": "« Ƙasa » avec ƙ (un k dur de la gorge) = sol, terre, pays."
      },
      {
        "id": "ha-l7-m5",
        "type": "multiple-choice",
        "question": "What does \"Sannu\" mean?",
        "questionFr": "Que veut dire « Sannu » ?",
        "correctAnswer": "Hello",
        "options": [
          "Hello",
          "Goodbye",
          "What is your name?",
          "Name"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Bonjour",
          "Au revoir",
          "Comment tu t'appelles ?",
          "Nom"
        ],
        "explain": "\"Sannu\" = hello, at any time of day. To someone busy or hurt it also means \"well done\" or \"sorry\".",
        "explainFr": "« Sannu » = bonjour, à toute heure. À quelqu'un d'occupé ou blessé, il veut aussi dire « bravo » ou « désolé »."
      },
      {
        "id": "ha-l7-m6",
        "type": "multiple-choice",
        "question": "What does \"Yaya sunanka?\" mean?",
        "questionFr": "Que veut dire « Yaya sunanka? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "Goodbye",
          "How are you?",
          "What is your name?"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Au revoir",
          "Comment ça va ?",
          "Comment tu t'appelles ?"
        ],
        "explain": "\"Yaya\" = how, \"sunanka\" = your name (to a boy or man; to a girl: \"sunanki\").",
        "explainFr": "« Yaya » = comment, « sunanka » = ton nom (à un garçon ; à une fille : « sunanki »)."
      },
      {
        "id": "ha-l7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Light (switch on)\" in Hausa?",
        "questionFr": "Comment dit-on « Allumer » en haoussa ?",
        "correctAnswer": "Kunna",
        "options": [
          "Kashe",
          "Kunna",
          "Ƙofa",
          "Buɗe"
        ],
        "explain": "\"Kunna\" = Light (switch on).",
        "explainFr": "« Kunna » = Allumer."
      },
      {
        "id": "ha-l7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Hausa?",
        "questionFr": "Comment dit-on « Bonjour » en haoussa ?",
        "correctAnswer": "Sannu",
        "options": [
          "Sannu",
          "Barka da zuwa",
          "Lafiya lau",
          "Yaya sunanka?"
        ],
        "explain": "\"Sannu\" = hello, at any time of day. To someone busy or hurt it also means \"well done\" or \"sorry\".",
        "explainFr": "« Sannu » = bonjour, à toute heure. À quelqu'un d'occupé ou blessé, il veut aussi dire « bravo » ou « désolé »."
      },
      {
        "id": "ha-l7-m9",
        "type": "multiple-choice",
        "question": "What does \"Dama\" mean?",
        "questionFr": "Que veut dire « Dama » ?",
        "correctAnswer": "Right",
        "options": [
          "Chair",
          "Market",
          "Left",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Chaise",
          "Marché",
          "Gauche",
          "Droite"
        ],
        "explain": "\"Dama\" = Right.",
        "explainFr": "« Dama » = Droite."
      },
      {
        "id": "ha-l7-m10",
        "type": "type-answer",
        "question": "Answer Amina: tell her you are fine.",
        "questionFr": "Réponds à Amina : dis-lui que ça va bien.",
        "correctAnswer": "Lafiya lau",
        "explain": "\"Lafiya lau\" = I am fine (in good health).",
        "explainFr": "« Lafiya lau » = ça va bien."
      },
      {
        "id": "ha-l7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Son\" in Hausa?",
        "questionFr": "Comment dit-on « Fils » en haoussa ?",
        "correctAnswer": "Ɗa",
        "options": [
          "Ɓera",
          "Ƙasa",
          "Ɗa",
          "Don Allah, sake faɗa"
        ],
        "explain": "\"Ɗa\" with the hooked ɗ = son.",
        "explainFr": "« Ɗa » avec le ɗ crochet = fils."
      },
      {
        "id": "ha-l7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"What is your name?\" in Hausa?",
        "questionFr": "Comment dit-on « Comment tu t'appelles ? » en haoussa ?",
        "correctAnswer": "Yaya sunanka?",
        "options": [
          "Ina lafiya?",
          "Lafiya lau",
          "Sannu",
          "Yaya sunanka?"
        ],
        "explain": "\"Yaya\" = how, \"sunanka\" = your name (to a boy or man; to a girl: \"sunanki\").",
        "explainFr": "« Yaya » = comment, « sunanka » = ton nom (à un garçon ; à une fille : « sunanki »)."
      },
      {
        "id": "ha-l7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Hausa?",
        "questionFr": "Comment dit-on « Marché » en haoussa ?",
        "correctAnswer": "Kasuwa",
        "options": [
          "Kasuwa",
          "Hagu",
          "Kujera",
          "Makaranta"
        ],
        "explain": "\"Kasuwa\" = Market.",
        "explainFr": "« Kasuwa » = Marché."
      },
      {
        "id": "ha-l7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Hausa?",
        "questionFr": "Comment dit-on « Porte » en haoussa ?",
        "correctAnswer": "Ƙofa",
        "options": [
          "Rufe",
          "Fitila",
          "Ƙofa",
          "Don Allah"
        ],
        "explain": "\"Ƙofa\" = Door.",
        "explainFr": "« Ƙofa » = Porte."
      },
      {
        "id": "ha-l7-m15",
        "type": "multiple-choice",
        "question": "What does \"Kashe\" mean?",
        "questionFr": "Que veut dire « Kashe » ?",
        "correctAnswer": "Put out (switch off)",
        "options": [
          "Open",
          "Put out (switch off)",
          "Please",
          "Door"
        ],
        "correctAnswerFr": "Éteindre",
        "optionsFr": [
          "Ouvrir",
          "Éteindre",
          "S'il te plaît",
          "Porte"
        ],
        "explain": "\"Kashe\" = Put out (switch off).",
        "explainFr": "« Kashe » = Éteindre."
      },
      {
        "id": "ha-l7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Lantern\" in Hausa?",
        "questionFr": "Comment dit-on « Lanterne » en haoussa ?",
        "correctAnswer": "Fitila",
        "options": [
          "Fitila",
          "Buɗe",
          "Ɗaki",
          "Ƙofa"
        ],
        "explain": "\"Fitila\" = Lantern.",
        "explainFr": "« Fitila » = Lanterne."
      },
      {
        "id": "ha-l7-m17",
        "type": "multiple-choice",
        "question": "You bump into Musa at the well. What do you say?",
        "questionFr": "Tu bouscules Musa au puits. Que dis-tu ?",
        "correctAnswer": "Yi haƙuri",
        "options": [
          "Yi haƙuri",
          "Na gode",
          "Barka da zuwa",
          "Sai an jima"
        ],
        "explain": "\"Yi haƙuri\" = sorry: \"have patience\". Na gode = thank you, Barka da zuwa = welcome, Sai an jima = goodbye.",
        "explainFr": "« Yi haƙuri » = pardon : « aie de la patience ». Na gode = merci, Barka da zuwa = bienvenue, Sai an jima = au revoir."
      },
      {
        "id": "ha-l7-m18",
        "type": "multiple-choice",
        "question": "What does \"Akwati\" mean?",
        "questionFr": "Que veut dire « Akwati » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "Chair",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Coffre",
          "Chaise",
          "École",
          "Droite"
        ],
        "explain": "\"Akwati\" = Box, chest.",
        "explainFr": "« Akwati » = Coffre."
      },
      {
        "id": "ha-l7-q20",
        "type": "multiple-choice",
        "question": "The elder is happy with you. What does \"Ka yi ƙoƙari\" mean?",
        "questionFr": "L'ancien est content. Que veut dire « Ka yi ƙoƙari » ?",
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
        "explain": "\"Ka yi ƙoƙari\" = you made an effort, well done. You are now Ɗan Gari, a child of the town (a girl: 'Yar Gari)!",
        "explainFr": "« Ka yi ƙoƙari » = tu as fait des efforts, bravo. Te voilà Ɗan Gari, enfant de la ville (une fille : 'Yar Gari) !",
        "talk": {
          "who": "elder",
          "line": "Ka yi ƙoƙari! Yanzu kai ɗan gari ne.",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ha-s1b-1",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Safe: the morning",
    "titleFr": "Safe : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn in the town. Musa comes out of his house. What does he say?",
        "questionFr": "L'aube en ville. Musa sort de chez lui. Que dit-il ?",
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
          "line": "Ina kwana! An tashi lafiya?",
          "wave": true,
          "reply": "Lafiya lau!"
        }
      },
      {
        "id": "ha-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Safe\" mean?",
        "questionFr": "Que veut dire « Safe » ?",
        "correctAnswer": "Morning",
        "options": [
          "Morning blessings",
          "Morning",
          "Very well",
          "Yes"
        ],
        "correctAnswerFr": "Matin",
        "optionsFr": [
          "Bonne matinée",
          "Matin",
          "Très bien",
          "Oui"
        ],
        "explain": "\"Safe\" = Morning.",
        "explainFr": "« Safe » = Matin."
      },
      {
        "id": "ha-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ina kwana\" mean?",
        "questionFr": "Que veut dire « Ina kwana » ?",
        "correctAnswer": "Good morning",
        "options": [
          "Did you wake up well?",
          "Yes",
          "Good morning",
          "No"
        ],
        "correctAnswerFr": "Bonjour (matin)",
        "optionsFr": [
          "Tu t'es bien réveillé ?",
          "Oui",
          "Bonjour (matin)",
          "Non"
        ],
        "explain": "\"Ina kwana?\" = how did you sleep? Said until about noon.",
        "explainFr": "« Ina kwana ? » = comment as-tu dormi ? Jusqu'à midi environ."
      },
      {
        "id": "ha-s1b1-q4",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Gari ya waye\" = the day has dawned. Kashe fitila = put out the lantern.",
        "explainFr": "« Gari ya waye » = le jour s'est levé. Kashe fitila = éteins la lanterne.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Gari ya waye. Kashe fitila."
        }
      },
      {
        "id": "ha-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Barka da safe\" mean?",
        "questionFr": "Que veut dire « Barka da safe » ?",
        "correctAnswer": "Morning blessings",
        "options": [
          "Morning blessings",
          "Did you wake up well?",
          "Very well",
          "Yes"
        ],
        "correctAnswerFr": "Bonne matinée",
        "optionsFr": [
          "Bonne matinée",
          "Tu t'es bien réveillé ?",
          "Très bien",
          "Oui"
        ],
        "explain": "\"Barka da safe\" = blessings on the morning: another morning greeting.",
        "explainFr": "« Barka da safe » = bénédiction du matin : une autre salutation du matin."
      },
      {
        "id": "ha-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"An tashi lafiya?\" mean?",
        "questionFr": "Que veut dire « An tashi lafiya? » ?",
        "correctAnswer": "Did you wake up well?",
        "options": [
          "Morning",
          "Good morning",
          "No",
          "Did you wake up well?"
        ],
        "correctAnswerFr": "Tu t'es bien réveillé ?",
        "optionsFr": [
          "Matin",
          "Bonjour (matin)",
          "Non",
          "Tu t'es bien réveillé ?"
        ],
        "explain": "\"An tashi lafiya?\" = was the waking up in health? It fits anyone.",
        "explainFr": "« An tashi lafiya ? » = le réveil s'est bien passé ? Ça convient à tout le monde."
      },
      {
        "id": "ha-s1b1-q7",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Buɗe ƙofa, don Allah."
        }
      },
      {
        "id": "ha-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Lafiya ƙalau\" mean?",
        "questionFr": "Que veut dire « Lafiya ƙalau » ?",
        "correctAnswer": "Very well",
        "options": [
          "Good morning",
          "Morning",
          "Very well",
          "Did you wake up well?"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Bonjour (matin)",
          "Matin",
          "Très bien",
          "Tu t'es bien réveillé ?"
        ],
        "explain": "\"Ƙalau\" = perfectly: an even happier \"lafiya lau\".",
        "explainFr": "« Ƙalau » = parfaitement : un « lafiya lau » encore plus content."
      },
      {
        "id": "ha-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Ee\" mean?",
        "questionFr": "Que veut dire « Ee » ?",
        "correctAnswer": "Yes",
        "options": [
          "Very well",
          "Yes",
          "Morning blessings",
          "Good morning"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Très bien",
          "Oui",
          "Bonne matinée",
          "Bonjour (matin)"
        ],
        "explain": "\"Ee\" = Yes.",
        "explainFr": "« Ee » = Oui."
      },
      {
        "id": "ha-s1b1-q10",
        "type": "multiple-choice",
        "question": "What does \"Ina kwana?\" really ask?",
        "questionFr": "Que demande vraiment « Ina kwana ? » ?",
        "correctAnswer": "How did you sleep?",
        "options": [
          "How did you sleep?",
          "Where are you going?",
          "Did you eat?",
          "What time is it?"
        ],
        "correctAnswerFr": "Comment as-tu dormi ?",
        "optionsFr": [
          "Comment as-tu dormi ?",
          "Où vas-tu ?",
          "Tu as mangé ?",
          "Quelle heure est-il ?"
        ],
        "explain": "\"Kwana\" = to spend the night: \"how was the night?\" That is why it is a morning greeting.",
        "explainFr": "« Kwana » = passer la nuit : « comment était la nuit ? » D'où la salutation du matin."
      },
      {
        "id": "ha-s1b1-q11",
        "type": "multiple-choice",
        "question": "What does \"A'a\" mean?",
        "questionFr": "Que veut dire « A'a » ?",
        "correctAnswer": "No",
        "options": [
          "Very well",
          "No",
          "Good morning",
          "Morning"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Très bien",
          "Non",
          "Bonjour (matin)",
          "Matin"
        ],
        "explain": "\"A'a\" = No.",
        "explainFr": "« A'a » = Non."
      },
      {
        "id": "ha-s1b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Hausa?",
        "questionFr": "Comment dit-on « Non » en haoussa ?",
        "correctAnswer": "A'a",
        "options": [
          "Ina kwana",
          "Barka da safe",
          "A'a",
          "Safe"
        ],
        "explain": "\"A'a\" = No.",
        "explainFr": "« A'a » = Non."
      },
      {
        "id": "ha-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Ina kwana, ɗana. Zauna.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Ina kwana, ɗana. Zauna. »",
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
        "explain": "The elder greets you and says \"Zauna\" = sit down.",
        "explainFr": "L'ancien te salue et dit « Zauna » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Ina kwana, ɗana. Zauna.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-s1b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Morning blessings\" in Hausa?",
        "questionFr": "Comment dit-on « Bonne matinée » en haoussa ?",
        "correctAnswer": "Barka da safe",
        "options": [
          "Barka da safe",
          "Ee",
          "Lafiya ƙalau",
          "Safe"
        ],
        "explain": "\"Barka da safe\" = blessings on the morning: another morning greeting.",
        "explainFr": "« Barka da safe » = bénédiction du matin : une autre salutation du matin."
      },
      {
        "id": "ha-s1b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Hausa?",
        "questionFr": "Comment dit-on « Matin » en haoussa ?",
        "correctAnswer": "Safe",
        "options": [
          "Ee",
          "Barka da safe",
          "Safe",
          "An tashi lafiya?"
        ],
        "explain": "\"Safe\" = Morning.",
        "explainFr": "« Safe » = Matin."
      },
      {
        "id": "ha-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the elder: very well.",
        "questionFr": "Réponds à l'ancien : très bien.",
        "correctAnswer": "Lafiya ƙalau",
        "talk": {
          "who": "elder",
          "line": "An tashi lafiya?",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-s1b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Hausa?",
        "questionFr": "Comment dit-on « Oui » en haoussa ?",
        "correctAnswer": "Ee",
        "options": [
          "Ee",
          "Lafiya ƙalau",
          "Barka da safe",
          "Ina kwana"
        ],
        "explain": "\"Ee\" = Yes.",
        "explainFr": "« Ee » = Oui."
      },
      {
        "id": "ha-s1b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Did you wake up well?\" in Hausa?",
        "questionFr": "Comment dit-on « Tu t'es bien réveillé ? » en haoussa ?",
        "correctAnswer": "An tashi lafiya?",
        "options": [
          "A'a",
          "An tashi lafiya?",
          "Ee",
          "Ina kwana"
        ],
        "explain": "\"An tashi lafiya?\" = was the waking up in health? It fits anyone.",
        "explainFr": "« An tashi lafiya ? » = le réveil s'est bien passé ? Ça convient à tout le monde."
      },
      {
        "id": "ha-s1b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning\" in Hausa?",
        "questionFr": "Comment dit-on « Bonjour (matin) » en haoussa ?",
        "correctAnswer": "Ina kwana",
        "options": [
          "Lafiya ƙalau",
          "Ee",
          "Ina kwana",
          "An tashi lafiya?"
        ],
        "explain": "\"Ina kwana?\" = how did you sleep? Said until about noon.",
        "explainFr": "« Ina kwana ? » = comment as-tu dormi ? Jusqu'à midi environ."
      },
      {
        "id": "ha-s1b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Very well\" in Hausa?",
        "questionFr": "Comment dit-on « Très bien » en haoussa ?",
        "correctAnswer": "Lafiya ƙalau",
        "options": [
          "Lafiya ƙalau",
          "Safe",
          "Ee",
          "An tashi lafiya?"
        ],
        "explain": "\"Ƙalau\" = perfectly: an even happier \"lafiya lau\".",
        "explainFr": "« Ƙalau » = parfaitement : un « lafiya lau » encore plus content."
      }
    ]
  },
  {
    "id": "ha-s1b-2",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Rana: the afternoon",
    "titleFr": "Rana : l'après-midi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1b2-q1",
        "type": "multiple-choice",
        "question": "What does \"Rana\" mean?",
        "questionFr": "Que veut dire « Rana » ?",
        "correctAnswer": "Sun, daytime",
        "options": [
          "No tiredness",
          "Welcome back",
          "Well done at work",
          "Sun, daytime"
        ],
        "correctAnswerFr": "Soleil, journée",
        "optionsFr": [
          "Pas de fatigue",
          "Bon retour",
          "Bon travail",
          "Soleil, journée"
        ],
        "explain": "\"Rana\" = the sun, and the daytime it brings.",
        "explainFr": "« Rana » = le soleil, et la journée."
      },
      {
        "id": "ha-s1b2-q2",
        "type": "multiple-choice",
        "question": "Noon. Amina greets you in the yard. What does she say?",
        "questionFr": "Midi. Amina te salue dans la cour. Que dit-elle ?",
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
          "line": "Ina wuni!",
          "wave": true,
          "reply": "Lafiya lau!"
        }
      },
      {
        "id": "ha-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ina wuni\" mean?",
        "questionFr": "Que veut dire « Ina wuni » ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "How is the tiredness?",
          "Good afternoon",
          "Sun, daytime",
          "No tiredness"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Et la fatigue ?",
          "Bon après-midi",
          "Soleil, journée",
          "Pas de fatigue"
        ],
        "explain": "\"Ina wuni?\" = how is the day going? From midday to evening.",
        "explainFr": "« Ina wuni ? » = comment va la journée ? De midi au soir."
      },
      {
        "id": "ha-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Aiki\" mean?",
        "questionFr": "Que veut dire « Aiki » ?",
        "correctAnswer": "Work",
        "options": [
          "Work",
          "Sun, daytime",
          "Well done at work",
          "Welcome back"
        ],
        "correctAnswerFr": "Travail",
        "optionsFr": [
          "Travail",
          "Soleil, journée",
          "Bon travail",
          "Bon retour"
        ],
        "explain": "\"Aiki\" = Work.",
        "explainFr": "« Aiki » = Travail."
      },
      {
        "id": "ha-s1b2-q5",
        "type": "multiple-choice",
        "question": "Musa is sweeping the yard in the hot sun. What do you say to him?",
        "questionFr": "Musa balaie la cour sous le soleil. Que lui dis-tu ?",
        "correctAnswer": "Sannu da aiki",
        "options": [
          "Sannu da aiki",
          "Sai da safe",
          "Yi haƙuri",
          "Barka da dawowa"
        ],
        "explain": "Sannu da aiki = well done at work. Hausa greets people in what they are doing.",
        "explainFr": "Sannu da aiki = bon travail. En haoussa, on salue les gens dans ce qu'ils font."
      },
      {
        "id": "ha-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Sannu da aiki\" mean?",
        "questionFr": "Que veut dire « Sannu da aiki » ?",
        "correctAnswer": "Well done at work",
        "options": [
          "Welcome back",
          "Work",
          "No tiredness",
          "Well done at work"
        ],
        "correctAnswerFr": "Bon travail",
        "optionsFr": [
          "Bon retour",
          "Travail",
          "Pas de fatigue",
          "Bon travail"
        ],
        "explain": "\"Sannu da aiki\" greets someone who is working: \"well done, keep going\".",
        "explainFr": "« Sannu da aiki » salue quelqu'un qui travaille : « bravo, courage »."
      },
      {
        "id": "ha-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Yaya gajiya?\" mean?",
        "questionFr": "Que veut dire « Yaya gajiya? » ?",
        "correctAnswer": "How is the tiredness?",
        "options": [
          "Sun, daytime",
          "Work",
          "How is the tiredness?",
          "Good afternoon"
        ],
        "correctAnswerFr": "Et la fatigue ?",
        "optionsFr": [
          "Soleil, journée",
          "Travail",
          "Et la fatigue ?",
          "Bon après-midi"
        ],
        "explain": "Hausa asks after the tiredness of someone who has worked or travelled.",
        "explainFr": "On demande des nouvelles de la fatigue de quelqu'un qui a travaillé ou voyagé."
      },
      {
        "id": "ha-s1b2-q8",
        "type": "multiple-choice",
        "question": "Musa comes home from school: \"Na dawo!\" What do you answer?",
        "questionFr": "Musa rentre de l'école : « Na dawo ! » Que réponds-tu ?",
        "correctAnswer": "Barka da dawowa",
        "options": [
          "Barka da dawowa",
          "Sai an jima",
          "Yi haƙuri",
          "Sai da safe"
        ],
        "explain": "\"Na dawo\" = I am back. \"Barka da dawowa\" = welcome back.",
        "explainFr": "« Na dawo » = je suis rentré. « Barka da dawowa » = bon retour.",
        "talk": {
          "who": "ugo",
          "line": "Na dawo!",
          "wave": true,
          "reply": "Na gode!"
        }
      },
      {
        "id": "ha-s1b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Ba gajiya\" mean?",
        "questionFr": "Que veut dire « Ba gajiya » ?",
        "correctAnswer": "No tiredness",
        "options": [
          "Welcome back",
          "How is the tiredness?",
          "No tiredness",
          "Sun, daytime"
        ],
        "correctAnswerFr": "Pas de fatigue",
        "optionsFr": [
          "Bon retour",
          "Et la fatigue ?",
          "Pas de fatigue",
          "Soleil, journée"
        ],
        "explain": "The polite answer: \"no tiredness at all\".",
        "explainFr": "La réponse polie : « pas de fatigue du tout »."
      },
      {
        "id": "ha-s1b2-q10",
        "type": "multiple-choice",
        "question": "What does \"Barka da dawowa\" mean?",
        "questionFr": "Que veut dire « Barka da dawowa » ?",
        "correctAnswer": "Welcome back",
        "options": [
          "Welcome back",
          "No tiredness",
          "How is the tiredness?",
          "Sun, daytime"
        ],
        "correctAnswerFr": "Bon retour",
        "optionsFr": [
          "Bon retour",
          "Pas de fatigue",
          "Et la fatigue ?",
          "Soleil, journée"
        ],
        "explain": "\"Dawowa\" = coming back.",
        "explainFr": "« Dawowa » = le retour."
      },
      {
        "id": "ha-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Zo nan!\"",
        "questionFr": "Fais ce que dit Amina : « Zo nan! »",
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
        "explain": "\"Zo nan\" = come here: zo = come, nan = here.",
        "explainFr": "« Zo nan » = viens ici : zo = viens, nan = ici.",
        "act": {
          "scene": "obi",
          "line": "Zo nan!",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-s1b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Work\" in Hausa?",
        "questionFr": "Comment dit-on « Travail » en haoussa ?",
        "correctAnswer": "Aiki",
        "options": [
          "Aiki",
          "Ba gajiya",
          "Ina wuni",
          "Yaya gajiya?"
        ],
        "explain": "\"Aiki\" = Work.",
        "explainFr": "« Aiki » = Travail."
      },
      {
        "id": "ha-s1b2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"How is the tiredness?\" in Hausa?",
        "questionFr": "Comment dit-on « Et la fatigue ? » en haoussa ?",
        "correctAnswer": "Yaya gajiya?",
        "options": [
          "Yaya gajiya?",
          "Ba gajiya",
          "Sannu da aiki",
          "Ina wuni"
        ],
        "explain": "Hausa asks after the tiredness of someone who has worked or travelled.",
        "explainFr": "On demande des nouvelles de la fatigue de quelqu'un qui a travaillé ou voyagé."
      },
      {
        "id": "ha-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Don Allah, kawo ruwa.\"",
        "questionFr": "Fais ce que dit Amina : « Don Allah, kawo ruwa. »",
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
        "explain": "\"Kawo ruwa\" = bring water: kawo = bring, ruwa = water.",
        "explainFr": "« Kawo ruwa » = apporte de l'eau : kawo = apporter, ruwa = eau.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, kawo ruwa.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-s1b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Sun, daytime\" in Hausa?",
        "questionFr": "Comment dit-on « Soleil, journée » en haoussa ?",
        "correctAnswer": "Rana",
        "options": [
          "Aiki",
          "Sannu da aiki",
          "Rana",
          "Ba gajiya"
        ],
        "explain": "\"Rana\" = the sun, and the daytime it brings.",
        "explainFr": "« Rana » = le soleil, et la journée."
      },
      {
        "id": "ha-s1b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Well done at work\" in Hausa?",
        "questionFr": "Comment dit-on « Bon travail » en haoussa ?",
        "correctAnswer": "Sannu da aiki",
        "options": [
          "Ba gajiya",
          "Ina wuni",
          "Barka da dawowa",
          "Sannu da aiki"
        ],
        "explain": "\"Sannu da aiki\" greets someone who is working: \"well done, keep going\".",
        "explainFr": "« Sannu da aiki » salue quelqu'un qui travaille : « bravo, courage »."
      },
      {
        "id": "ha-s1b2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome back\" in Hausa?",
        "questionFr": "Comment dit-on « Bon retour » en haoussa ?",
        "correctAnswer": "Barka da dawowa",
        "options": [
          "Sannu da aiki",
          "Ba gajiya",
          "Barka da dawowa",
          "Yaya gajiya?"
        ],
        "explain": "\"Dawowa\" = coming back.",
        "explainFr": "« Dawowa » = le retour."
      },
      {
        "id": "ha-s1b2-q18",
        "type": "multiple-choice",
        "question": "Malam Garba comes back from the farm. What do you ask him?",
        "questionFr": "Malam Garba revient de la ferme. Que lui demandes-tu ?",
        "correctAnswer": "Yaya gajiya?",
        "options": [
          "Yaya gajiya?",
          "Sai da safe",
          "Na dawo",
          "Ina kwana?"
        ],
        "explain": "After work: \"Yaya gajiya?\" He answers \"Ba gajiya\" (no tiredness), even when he is tired!",
        "explainFr": "Après le travail : « Yaya gajiya ? » Il répond « Ba gajiya », même s'il est fatigué !",
        "talk": {
          "who": "elder",
          "line": "Ba gajiya!",
          "wave": true
        }
      },
      {
        "id": "ha-s1b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Hausa?",
        "questionFr": "Comment dit-on « Bon après-midi » en haoussa ?",
        "correctAnswer": "Ina wuni",
        "options": [
          "Rana",
          "Ina wuni",
          "Sannu da aiki",
          "Ba gajiya"
        ],
        "explain": "\"Ina wuni?\" = how is the day going? From midday to evening.",
        "explainFr": "« Ina wuni ? » = comment va la journée ? De midi au soir."
      },
      {
        "id": "ha-s1b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"No tiredness\" in Hausa?",
        "questionFr": "Comment dit-on « Pas de fatigue » en haoussa ?",
        "correctAnswer": "Ba gajiya",
        "options": [
          "Sannu da aiki",
          "Ba gajiya",
          "Yaya gajiya?",
          "Barka da dawowa"
        ],
        "explain": "The polite answer: \"no tiredness at all\".",
        "explainFr": "La réponse polie : « pas de fatigue du tout »."
      }
    ]
  },
  {
    "id": "ha-s1b-3",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Yamma da dare: evening and night",
    "titleFr": "Yamma da dare : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Yamma\" mean?",
        "questionFr": "Que veut dire « Yamma » ?",
        "correctAnswer": "Evening",
        "options": [
          "Sleep well",
          "Evening",
          "Good evening",
          "Good night"
        ],
        "correctAnswerFr": "Soir",
        "optionsFr": [
          "Dors bien",
          "Soir",
          "Bonsoir",
          "Bonne nuit"
        ],
        "explain": "\"Yamma\" = Evening.",
        "explainFr": "« Yamma » = Soir."
      },
      {
        "id": "ha-s1b3-q2",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Dare ya yi\" = night has come. Kunna fitila = light the lantern.",
        "explainFr": "« Dare ya yi » = la nuit est tombée. Kunna fitila = allume la lanterne.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Dare ya yi. Kunna fitila."
        }
      },
      {
        "id": "ha-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Dare\" mean?",
        "questionFr": "Que veut dire « Dare » ?",
        "correctAnswer": "Night",
        "options": [
          "My friend",
          "Good evening",
          "Evening",
          "Night"
        ],
        "correctAnswerFr": "Nuit",
        "optionsFr": [
          "Mon ami",
          "Bonsoir",
          "Soir",
          "Nuit"
        ],
        "explain": "\"Dare\" = Night.",
        "explainFr": "« Dare » = Nuit."
      },
      {
        "id": "ha-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Barka da yamma\" mean?",
        "questionFr": "Que veut dire « Barka da yamma » ?",
        "correctAnswer": "Good evening",
        "options": [
          "Evening",
          "Good evening",
          "Night",
          "My friend"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Soir",
          "Bonsoir",
          "Nuit",
          "Mon ami"
        ],
        "explain": "\"Barka da yamma\" = Good evening.",
        "explainFr": "« Barka da yamma » = Bonsoir."
      },
      {
        "id": "ha-s1b3-q5",
        "type": "multiple-choice",
        "question": "6 pm. The elder greets you on his way home. What does he say?",
        "questionFr": "18 h. L'ancien te salue en rentrant. Que dit-il ?",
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
          "line": "Barka da yamma!",
          "wave": true,
          "reply": "Yauwa, barka!"
        }
      },
      {
        "id": "ha-s1b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Sai da safe\" mean?",
        "questionFr": "Que veut dire « Sai da safe » ?",
        "correctAnswer": "Good night",
        "options": [
          "Good night",
          "Sleep well",
          "My friend",
          "Good evening"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonne nuit",
          "Dors bien",
          "Mon ami",
          "Bonsoir"
        ],
        "explain": "\"Sai da safe\" = until the morning: good night.",
        "explainFr": "« Sai da safe » = jusqu'au matin : bonne nuit."
      },
      {
        "id": "ha-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"A kwana lafiya\" mean?",
        "questionFr": "Que veut dire « A kwana lafiya » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Good evening",
          "Sleep well",
          "Night",
          "Good night"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Bonsoir",
          "Dors bien",
          "Nuit",
          "Bonne nuit"
        ],
        "explain": "\"A kwana lafiya\" = may the night be in health.",
        "explainFr": "« A kwana lafiya » = que la nuit soit paisible."
      },
      {
        "id": "ha-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Abokina\" mean?",
        "questionFr": "Que veut dire « Abokina » ?",
        "correctAnswer": "My friend",
        "options": [
          "Night",
          "Evening",
          "My friend",
          "Sleep well"
        ],
        "correctAnswerFr": "Mon ami",
        "optionsFr": [
          "Nuit",
          "Soir",
          "Mon ami",
          "Dors bien"
        ],
        "explain": "\"Aboki\" = friend, \"-na\" = my. A girl says \"ƙawata\" for her girl friend.",
        "explainFr": "« Aboki » = ami, « -na » = mon. Une fille dit « ƙawata » pour son amie."
      },
      {
        "id": "ha-s1b3-q9",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Sai da safe\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Sai da safe » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Rufe ƙofa. Sai da safe!"
        }
      },
      {
        "id": "ha-s1b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"My friend\" in Hausa?",
        "questionFr": "Comment dit-on « Mon ami » en haoussa ?",
        "correctAnswer": "Abokina",
        "options": [
          "Sai da safe",
          "Dare",
          "Abokina",
          "Barka da yamma"
        ],
        "explain": "\"Aboki\" = friend, \"-na\" = my. A girl says \"ƙawata\" for her girl friend.",
        "explainFr": "« Aboki » = ami, « -na » = mon. Une fille dit « ƙawata » pour son amie."
      },
      {
        "id": "ha-s1b3-q11",
        "type": "type-answer",
        "question": "Type \"Night\" in Hausa",
        "questionFr": "Écris « Nuit » en haoussa",
        "correctAnswer": "Dare",
        "explain": "\"Dare\" = Night.",
        "explainFr": "« Dare » = Nuit."
      },
      {
        "id": "ha-s1b3-q12",
        "type": "multiple-choice",
        "question": "Musa goes to bed. What does he wish you?",
        "questionFr": "Musa va se coucher. Que te souhaite-t-il ?",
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
          "line": "Sai da safe, abokina. A kwana lafiya!",
          "wave": true,
          "reply": "Sai da safe!"
        }
      },
      {
        "id": "ha-s1b3-q13",
        "type": "type-answer",
        "question": "Type \"Evening\" in Hausa",
        "questionFr": "Écris « Soir » en haoussa",
        "correctAnswer": "Yamma",
        "explain": "\"Yamma\" = Evening.",
        "explainFr": "« Yamma » = Soir."
      },
      {
        "id": "ha-s1b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Hausa?",
        "questionFr": "Comment dit-on « Bonne nuit » en haoussa ?",
        "correctAnswer": "Sai da safe",
        "options": [
          "Sai da safe",
          "A kwana lafiya",
          "Dare",
          "Abokina"
        ],
        "explain": "\"Sai da safe\" = until the morning: good night.",
        "explainFr": "« Sai da safe » = jusqu'au matin : bonne nuit."
      },
      {
        "id": "ha-s1b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Hausa?",
        "questionFr": "Comment dit-on « Soir » en haoussa ?",
        "correctAnswer": "Yamma",
        "options": [
          "Dare",
          "Sai da safe",
          "Barka da yamma",
          "Yamma"
        ],
        "explain": "\"Yamma\" = Evening.",
        "explainFr": "« Yamma » = Soir."
      },
      {
        "id": "ha-s1b3-q16",
        "type": "multiple-choice",
        "question": "9 pm. Which greeting is the best fit now?",
        "questionFr": "21 h. Quelle salutation convient le mieux ?",
        "correctAnswer": "Sai da safe",
        "options": [
          "Ina kwana",
          "Ina wuni",
          "Barka da yamma",
          "Sai da safe"
        ],
        "explain": "Late at night, when people part to sleep: Sai da safe.",
        "explainFr": "Tard le soir, quand on se quitte pour dormir : Sai da safe."
      },
      {
        "id": "ha-s1b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Hausa?",
        "questionFr": "Comment dit-on « Nuit » en haoussa ?",
        "correctAnswer": "Dare",
        "options": [
          "Yamma",
          "Sai da safe",
          "Dare",
          "A kwana lafiya"
        ],
        "explain": "\"Dare\" = Night.",
        "explainFr": "« Dare » = Nuit."
      },
      {
        "id": "ha-s1b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Good evening\" in Hausa?",
        "questionFr": "Comment dit-on « Bonsoir » en haoussa ?",
        "correctAnswer": "Barka da yamma",
        "options": [
          "Sai da safe",
          "Dare",
          "A kwana lafiya",
          "Barka da yamma"
        ],
        "explain": "\"Barka da yamma\" = Good evening.",
        "explainFr": "« Barka da yamma » = Bonsoir."
      },
      {
        "id": "ha-s1b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sleep well\" in Hausa?",
        "questionFr": "Comment dit-on « Dors bien » en haoussa ?",
        "correctAnswer": "A kwana lafiya",
        "options": [
          "A kwana lafiya",
          "Yamma",
          "Abokina",
          "Sai da safe"
        ],
        "explain": "\"A kwana lafiya\" = may the night be in health.",
        "explainFr": "« A kwana lafiya » = que la nuit soit paisible."
      },
      {
        "id": "ha-s1b3-q20",
        "type": "type-answer",
        "question": "Type \"Good evening\" in Hausa",
        "questionFr": "Écris « Bonsoir » en haoussa",
        "correctAnswer": "Barka da yamma",
        "explain": "\"Barka da yamma\" = Good evening.",
        "explainFr": "« Barka da yamma » = Bonsoir."
      }
    ]
  },
  {
    "id": "ha-s1b-4",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Yau, gobe, jiya: today, tomorrow, yesterday",
    "titleFr": "Yau, gobe, jiya : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1b4-q1",
        "type": "multiple-choice",
        "question": "What does \"Yau\" mean?",
        "questionFr": "Que veut dire « Yau » ?",
        "correctAnswer": "Today",
        "options": [
          "Tomorrow",
          "Today",
          "Every day",
          "See you tomorrow"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Chaque jour",
          "À demain"
        ],
        "explain": "\"Yau\" = Today.",
        "explainFr": "« Yau » = Aujourd'hui."
      },
      {
        "id": "ha-s1b4-q2",
        "type": "multiple-choice",
        "question": "Amina leaves the market: \"Sai an jima! Sai gobe!\" When will you see her?",
        "questionFr": "Amina quitte le marché : « Sai an jima ! Sai gobe ! » Quand la reverras-tu ?",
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
          "line": "Sai an jima! Sai gobe!",
          "wave": true,
          "reply": "Sai gobe!"
        }
      },
      {
        "id": "ha-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Gobe\" mean?",
        "questionFr": "Que veut dire « Gobe » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Yesterday",
          "Tomorrow",
          "See you tomorrow",
          "Week"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Hier",
          "Demain",
          "À demain",
          "Semaine"
        ],
        "explain": "\"Gobe\" = Tomorrow.",
        "explainFr": "« Gobe » = Demain."
      },
      {
        "id": "ha-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Jiya\" mean?",
        "questionFr": "Que veut dire « Jiya » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "See you tomorrow",
          "Every day",
          "Yesterday",
          "Today"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "À demain",
          "Chaque jour",
          "Hier",
          "Aujourd'hui"
        ],
        "explain": "\"Jiya\" = Yesterday.",
        "explainFr": "« Jiya » = Hier."
      },
      {
        "id": "ha-s1b4-q5",
        "type": "multiple-choice",
        "question": "What does \"Sai gobe\" mean?",
        "questionFr": "Que veut dire « Sai gobe » ?",
        "correctAnswer": "See you tomorrow",
        "options": [
          "Every day",
          "Week",
          "See you tomorrow",
          "Today"
        ],
        "correctAnswerFr": "À demain",
        "optionsFr": [
          "Chaque jour",
          "Semaine",
          "À demain",
          "Aujourd'hui"
        ],
        "explain": "\"Sai gobe\" = See you tomorrow.",
        "explainFr": "« Sai gobe » = À demain."
      },
      {
        "id": "ha-s1b4-q6",
        "type": "multiple-choice",
        "question": "Musa says \"Na je kasuwa jiya.\" When did he go to the market?",
        "questionFr": "Musa dit « Na je kasuwa jiya. » Quand est-il allé au marché ?",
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
        "explain": "\"Na je\" = I went, \"kasuwa\" = (to the) market, \"jiya\" = yesterday.",
        "explainFr": "« Na je » = je suis allé, « kasuwa » = (au) marché, « jiya » = hier.",
        "talk": {
          "who": "ugo",
          "line": "Na je kasuwa jiya."
        }
      },
      {
        "id": "ha-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Sai wani lokaci\" mean?",
        "questionFr": "Que veut dire « Sai wani lokaci » ?",
        "correctAnswer": "See you another time",
        "options": [
          "See you another time",
          "Today",
          "Every day",
          "Tomorrow"
        ],
        "correctAnswerFr": "À une autre fois",
        "optionsFr": [
          "À une autre fois",
          "Aujourd'hui",
          "Chaque jour",
          "Demain"
        ],
        "explain": "\"Wani lokaci\" = another time.",
        "explainFr": "« Wani lokaci » = une autre fois."
      },
      {
        "id": "ha-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Kullum\" mean?",
        "questionFr": "Que veut dire « Kullum » ?",
        "correctAnswer": "Every day",
        "options": [
          "Tomorrow",
          "See you another time",
          "Every day",
          "See you tomorrow"
        ],
        "correctAnswerFr": "Chaque jour",
        "optionsFr": [
          "Demain",
          "À une autre fois",
          "Chaque jour",
          "À demain"
        ],
        "explain": "\"Kullum\" = Every day.",
        "explainFr": "« Kullum » = Chaque jour."
      },
      {
        "id": "ha-s1b4-q9",
        "type": "multiple-choice",
        "question": "What does \"Mako\" mean?",
        "questionFr": "Que veut dire « Mako » ?",
        "correctAnswer": "Week",
        "options": [
          "Tomorrow",
          "See you tomorrow",
          "Yesterday",
          "Week"
        ],
        "correctAnswerFr": "Semaine",
        "optionsFr": [
          "Demain",
          "À demain",
          "Hier",
          "Semaine"
        ],
        "explain": "\"Mako\" = Week.",
        "explainFr": "« Mako » = Semaine."
      },
      {
        "id": "ha-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Ɗauki kwandona, don Allah.\"",
        "questionFr": "Fais ce que dit Amina : « Ɗauki kwandona, don Allah. »",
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
        "explain": "\"Ɗauki\" = pick up, \"kwando\" = basket, \"-na\" = my.",
        "explainFr": "« Ɗauki » = ramasse, « kwando » = panier, « -na » = mon.",
        "act": {
          "scene": "obi",
          "line": "Ɗauki kwandona, don Allah.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-s1b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Hausa?",
        "questionFr": "Comment dit-on « Aujourd'hui » en haoussa ?",
        "correctAnswer": "Yau",
        "options": [
          "Yau",
          "Gobe",
          "Jiya",
          "Mako"
        ],
        "explain": "\"Yau\" = Today.",
        "explainFr": "« Yau » = Aujourd'hui."
      },
      {
        "id": "ha-s1b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"See you tomorrow\" in Hausa?",
        "questionFr": "Comment dit-on « À demain » en haoussa ?",
        "correctAnswer": "Sai gobe",
        "options": [
          "Gobe",
          "Sai wani lokaci",
          "Sai gobe",
          "Kullum"
        ],
        "explain": "\"Sai gobe\" = See you tomorrow.",
        "explainFr": "« Sai gobe » = À demain."
      },
      {
        "id": "ha-s1b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Week\" in Hausa?",
        "questionFr": "Comment dit-on « Semaine » en haoussa ?",
        "correctAnswer": "Mako",
        "options": [
          "Mako",
          "Yau",
          "Sai gobe",
          "Kullum"
        ],
        "explain": "\"Mako\" = Week.",
        "explainFr": "« Mako » = Semaine."
      },
      {
        "id": "ha-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Yau",
        "options": [
          "Yau",
          "Gobe",
          "Jiya",
          "Mako"
        ]
      },
      {
        "id": "ha-s1b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Hausa?",
        "questionFr": "Comment dit-on « Hier » en haoussa ?",
        "correctAnswer": "Jiya",
        "options": [
          "Jiya",
          "Mako",
          "Gobe",
          "Sai gobe"
        ],
        "explain": "\"Jiya\" = Yesterday.",
        "explainFr": "« Jiya » = Hier."
      },
      {
        "id": "ha-s1b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Hausa?",
        "questionFr": "Comment dit-on « Demain » en haoussa ?",
        "correctAnswer": "Gobe",
        "options": [
          "Sai gobe",
          "Gobe",
          "Jiya",
          "Yau"
        ],
        "explain": "\"Gobe\" = Tomorrow.",
        "explainFr": "« Gobe » = Demain."
      },
      {
        "id": "ha-s1b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Every day\" in Hausa?",
        "questionFr": "Comment dit-on « Chaque jour » en haoussa ?",
        "correctAnswer": "Kullum",
        "options": [
          "Sai gobe",
          "Yau",
          "Kullum",
          "Sai wani lokaci"
        ],
        "explain": "\"Kullum\" = Every day.",
        "explainFr": "« Kullum » = Chaque jour."
      },
      {
        "id": "ha-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Tashi! Mu tafi.\"",
        "questionFr": "Fais ce que dit Musa : « Tashi! Mu tafi. »",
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
        "explain": "\"Tashi\" = get up. \"Mu tafi\" = let us go.",
        "explainFr": "« Tashi » = lève-toi. « Mu tafi » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Tashi! Mu tafi.",
          "npc": "ugo",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-s1b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"See you another time\" in Hausa?",
        "questionFr": "Comment dit-on « À une autre fois » en haoussa ?",
        "correctAnswer": "Sai wani lokaci",
        "options": [
          "Sai wani lokaci",
          "Gobe",
          "Jiya",
          "Mako"
        ],
        "explain": "\"Wani lokaci\" = another time.",
        "explainFr": "« Wani lokaci » = une autre fois."
      },
      {
        "id": "ha-s1b4-q20",
        "type": "type-answer",
        "question": "Type \"Today\" in Hausa",
        "questionFr": "Écris « Aujourd'hui » en haoussa",
        "correctAnswer": "Yau",
        "explain": "\"Yau\" = Today.",
        "explainFr": "« Yau » = Aujourd'hui."
      }
    ]
  },
  {
    "id": "ha-s1b-5",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the day chest",
    "titleFr": "Révision : le coffre de la journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1b5-q1",
        "type": "multiple-choice",
        "question": "What does \"A kwana lafiya\" mean?",
        "questionFr": "Que veut dire « A kwana lafiya » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Good evening",
          "Sleep well",
          "Night",
          "Good night"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Bonsoir",
          "Dors bien",
          "Nuit",
          "Bonne nuit"
        ],
        "explain": "\"A kwana lafiya\" = may the night be in health.",
        "explainFr": "« A kwana lafiya » = que la nuit soit paisible."
      },
      {
        "id": "ha-s1b5-q2",
        "type": "type-answer",
        "question": "Type \"Night\" in Hausa",
        "questionFr": "Écris « Nuit » en haoussa",
        "correctAnswer": "Dare",
        "explain": "\"Dare\" = Night.",
        "explainFr": "« Dare » = Nuit."
      },
      {
        "id": "ha-s1b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Morning blessings\" in Hausa?",
        "questionFr": "Comment dit-on « Bonne matinée » en haoussa ?",
        "correctAnswer": "Barka da safe",
        "options": [
          "Barka da safe",
          "Ee",
          "Lafiya ƙalau",
          "Safe"
        ],
        "explain": "\"Barka da safe\" = blessings on the morning: another morning greeting.",
        "explainFr": "« Barka da safe » = bénédiction du matin : une autre salutation du matin."
      },
      {
        "id": "ha-s1b5-q4",
        "type": "multiple-choice",
        "question": "What does \"Sai da safe\" mean?",
        "questionFr": "Que veut dire « Sai da safe » ?",
        "correctAnswer": "Good night",
        "options": [
          "Good night",
          "Sleep well",
          "My friend",
          "Good evening"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonne nuit",
          "Dors bien",
          "Mon ami",
          "Bonsoir"
        ],
        "explain": "\"Sai da safe\" = until the morning: good night.",
        "explainFr": "« Sai da safe » = jusqu'au matin : bonne nuit."
      },
      {
        "id": "ha-s1b5-q5",
        "type": "type-answer",
        "question": "Type \"Good evening\" in Hausa",
        "questionFr": "Écris « Bonsoir » en haoussa",
        "correctAnswer": "Barka da yamma",
        "explain": "\"Barka da yamma\" = Good evening.",
        "explainFr": "« Barka da yamma » = Bonsoir."
      },
      {
        "id": "ha-s1b5-q6",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Gari ya waye\" = the day has dawned. Kashe fitila = put out the lantern.",
        "explainFr": "« Gari ya waye » = le jour s'est levé. Kashe fitila = éteins la lanterne.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Gari ya waye. Kashe fitila."
        }
      },
      {
        "id": "ha-s1b5-q7",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Ɗauki kwandona, don Allah.\"",
        "questionFr": "Fais ce que dit Amina : « Ɗauki kwandona, don Allah. »",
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
        "explain": "\"Ɗauki\" = pick up, \"kwando\" = basket, \"-na\" = my.",
        "explainFr": "« Ɗauki » = ramasse, « kwando » = panier, « -na » = mon.",
        "act": {
          "scene": "obi",
          "line": "Ɗauki kwandona, don Allah.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-s1b5-q8",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Dare ya yi\" = night has come. Kunna fitila = light the lantern.",
        "explainFr": "« Dare ya yi » = la nuit est tombée. Kunna fitila = allume la lanterne.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Dare ya yi. Kunna fitila."
        }
      },
      {
        "id": "ha-s1b5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Did you wake up well?\" in Hausa?",
        "questionFr": "Comment dit-on « Tu t'es bien réveillé ? » en haoussa ?",
        "correctAnswer": "An tashi lafiya?",
        "options": [
          "A'a",
          "An tashi lafiya?",
          "Ee",
          "Ina kwana"
        ],
        "explain": "\"An tashi lafiya?\" = was the waking up in health? It fits anyone.",
        "explainFr": "« An tashi lafiya ? » = le réveil s'est bien passé ? Ça convient à tout le monde."
      },
      {
        "id": "ha-s1b5-q10",
        "type": "multiple-choice",
        "question": "Musa is sweeping the yard in the hot sun. What do you say to him?",
        "questionFr": "Musa balaie la cour sous le soleil. Que lui dis-tu ?",
        "correctAnswer": "Sannu da aiki",
        "options": [
          "Sannu da aiki",
          "Sai da safe",
          "Yi haƙuri",
          "Barka da dawowa"
        ],
        "explain": "Sannu da aiki = well done at work. Hausa greets people in what they are doing.",
        "explainFr": "Sannu da aiki = bon travail. En haoussa, on salue les gens dans ce qu'ils font."
      },
      {
        "id": "ha-s1b5-q11",
        "type": "multiple-choice",
        "question": "What does \"Ina kwana\" mean?",
        "questionFr": "Que veut dire « Ina kwana » ?",
        "correctAnswer": "Good morning",
        "options": [
          "Did you wake up well?",
          "Yes",
          "Good morning",
          "No"
        ],
        "correctAnswerFr": "Bonjour (matin)",
        "optionsFr": [
          "Tu t'es bien réveillé ?",
          "Oui",
          "Bonjour (matin)",
          "Non"
        ],
        "explain": "\"Ina kwana?\" = how did you sleep? Said until about noon.",
        "explainFr": "« Ina kwana ? » = comment as-tu dormi ? Jusqu'à midi environ."
      },
      {
        "id": "ha-s1b5-q12",
        "type": "multiple-choice",
        "question": "What does \"Yau\" mean?",
        "questionFr": "Que veut dire « Yau » ?",
        "correctAnswer": "Today",
        "options": [
          "Tomorrow",
          "Today",
          "Every day",
          "See you tomorrow"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Chaque jour",
          "À demain"
        ],
        "explain": "\"Yau\" = Today.",
        "explainFr": "« Yau » = Aujourd'hui."
      },
      {
        "id": "ha-s1b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"See you another time\" in Hausa?",
        "questionFr": "Comment dit-on « À une autre fois » en haoussa ?",
        "correctAnswer": "Sai wani lokaci",
        "options": [
          "Sai wani lokaci",
          "Gobe",
          "Jiya",
          "Mako"
        ],
        "explain": "\"Wani lokaci\" = another time.",
        "explainFr": "« Wani lokaci » = une autre fois."
      },
      {
        "id": "ha-s1b5-q14",
        "type": "multiple-choice",
        "question": "What does \"Ee\" mean?",
        "questionFr": "Que veut dire « Ee » ?",
        "correctAnswer": "Yes",
        "options": [
          "Very well",
          "Yes",
          "Morning blessings",
          "Good morning"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Très bien",
          "Oui",
          "Bonne matinée",
          "Bonjour (matin)"
        ],
        "explain": "\"Ee\" = Yes.",
        "explainFr": "« Ee » = Oui."
      },
      {
        "id": "ha-s1b5-q15",
        "type": "multiple-choice",
        "question": "What does \"Gobe\" mean?",
        "questionFr": "Que veut dire « Gobe » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Yesterday",
          "Tomorrow",
          "See you tomorrow",
          "Week"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Hier",
          "Demain",
          "À demain",
          "Semaine"
        ],
        "explain": "\"Gobe\" = Tomorrow.",
        "explainFr": "« Gobe » = Demain."
      },
      {
        "id": "ha-s1b5-q16",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Zo nan!\"",
        "questionFr": "Fais ce que dit Amina : « Zo nan! »",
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
        "explain": "\"Zo nan\" = come here: zo = come, nan = here.",
        "explainFr": "« Zo nan » = viens ici : zo = viens, nan = ici.",
        "act": {
          "scene": "obi",
          "line": "Zo nan!",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-s1b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Hausa?",
        "questionFr": "Comment dit-on « Hier » en haoussa ?",
        "correctAnswer": "Jiya",
        "options": [
          "Jiya",
          "Mako",
          "Gobe",
          "Sai gobe"
        ],
        "explain": "\"Jiya\" = Yesterday.",
        "explainFr": "« Jiya » = Hier."
      },
      {
        "id": "ha-s1b5-q18",
        "type": "multiple-choice",
        "question": "What does \"Yaya gajiya?\" mean?",
        "questionFr": "Que veut dire « Yaya gajiya? » ?",
        "correctAnswer": "How is the tiredness?",
        "options": [
          "Sun, daytime",
          "Work",
          "How is the tiredness?",
          "Good afternoon"
        ],
        "correctAnswerFr": "Et la fatigue ?",
        "optionsFr": [
          "Soleil, journée",
          "Travail",
          "Et la fatigue ?",
          "Bon après-midi"
        ],
        "explain": "Hausa asks after the tiredness of someone who has worked or travelled.",
        "explainFr": "On demande des nouvelles de la fatigue de quelqu'un qui a travaillé ou voyagé."
      },
      {
        "id": "ha-s1b5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sun, daytime\" in Hausa?",
        "questionFr": "Comment dit-on « Soleil, journée » en haoussa ?",
        "correctAnswer": "Rana",
        "options": [
          "Aiki",
          "Sannu da aiki",
          "Rana",
          "Ba gajiya"
        ],
        "explain": "\"Rana\" = the sun, and the daytime it brings.",
        "explainFr": "« Rana » = le soleil, et la journée."
      },
      {
        "id": "ha-s1b5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"No tiredness\" in Hausa?",
        "questionFr": "Comment dit-on « Pas de fatigue » en haoussa ?",
        "correctAnswer": "Ba gajiya",
        "options": [
          "Sannu da aiki",
          "Ba gajiya",
          "Yaya gajiya?",
          "Barka da dawowa"
        ],
        "explain": "The polite answer: \"no tiredness at all\".",
        "explainFr": "La réponse polie : « pas de fatigue du tout »."
      }
    ]
  },
  {
    "id": "ha-s1b-6",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Rana guda: a day of greetings",
    "titleFr": "Rana guda : une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning. Musa is up early. What does he say?",
        "questionFr": "Le matin. Musa est debout tôt. Que dit-il ?",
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
          "line": "Ina kwana! An tashi lafiya?",
          "wave": true,
          "reply": "Lafiya lau!"
        }
      },
      {
        "id": "ha-s1b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Aiki\" mean?",
        "questionFr": "Que veut dire « Aiki » ?",
        "correctAnswer": "Work",
        "options": [
          "Work",
          "Sun, daytime",
          "Well done at work",
          "Welcome back"
        ],
        "correctAnswerFr": "Travail",
        "optionsFr": [
          "Travail",
          "Soleil, journée",
          "Bon travail",
          "Bon retour"
        ],
        "explain": "\"Aiki\" = Work.",
        "explainFr": "« Aiki » = Travail."
      },
      {
        "id": "ha-s1b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Hausa?",
        "questionFr": "Comment dit-on « Non » en haoussa ?",
        "correctAnswer": "A'a",
        "options": [
          "Ina kwana",
          "Barka da safe",
          "A'a",
          "Safe"
        ],
        "explain": "\"A'a\" = No.",
        "explainFr": "« A'a » = Non."
      },
      {
        "id": "ha-s1b6-q4",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "The day has dawned: put out the lantern.",
        "explainFr": "Le jour s'est levé : éteins la lanterne.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Gari ya waye. Kashe fitila."
        }
      },
      {
        "id": "ha-s1b6-q5",
        "type": "multiple-choice",
        "question": "What does \"Ina kwana?\" really ask?",
        "questionFr": "Que demande vraiment « Ina kwana ? » ?",
        "correctAnswer": "How did you sleep?",
        "options": [
          "How did you sleep?",
          "Where are you going?",
          "Did you eat?",
          "What time is it?"
        ],
        "correctAnswerFr": "Comment as-tu dormi ?",
        "optionsFr": [
          "Comment as-tu dormi ?",
          "Où vas-tu ?",
          "Tu as mangé ?",
          "Quelle heure est-il ?"
        ],
        "explain": "\"Kwana\" = to spend the night: \"how was the night?\" That is why it is a morning greeting.",
        "explainFr": "« Kwana » = passer la nuit : « comment était la nuit ? » D'où la salutation du matin."
      },
      {
        "id": "ha-s1b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Mako\" mean?",
        "questionFr": "Que veut dire « Mako » ?",
        "correctAnswer": "Week",
        "options": [
          "Tomorrow",
          "See you tomorrow",
          "Yesterday",
          "Week"
        ],
        "correctAnswerFr": "Semaine",
        "optionsFr": [
          "Demain",
          "À demain",
          "Hier",
          "Semaine"
        ],
        "explain": "\"Mako\" = Week.",
        "explainFr": "« Mako » = Semaine."
      },
      {
        "id": "ha-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Ɗana, kawo ruwa, don Allah.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Ɗana, kawo ruwa, don Allah. »",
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
        "explain": "The elder is working in the heat and asks for water.",
        "explainFr": "L'ancien travaille sous la chaleur et demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Ɗana, kawo ruwa, don Allah.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-s1b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Yamma\" mean?",
        "questionFr": "Que veut dire « Yamma » ?",
        "correctAnswer": "Evening",
        "options": [
          "Sleep well",
          "Evening",
          "Good evening",
          "Good night"
        ],
        "correctAnswerFr": "Soir",
        "optionsFr": [
          "Dors bien",
          "Soir",
          "Bonsoir",
          "Bonne nuit"
        ],
        "explain": "\"Yamma\" = Evening.",
        "explainFr": "« Yamma » = Soir."
      },
      {
        "id": "ha-s1b6-q9",
        "type": "multiple-choice",
        "question": "What does \"An tashi lafiya?\" mean?",
        "questionFr": "Que veut dire « An tashi lafiya? » ?",
        "correctAnswer": "Did you wake up well?",
        "options": [
          "Morning",
          "Good morning",
          "No",
          "Did you wake up well?"
        ],
        "correctAnswerFr": "Tu t'es bien réveillé ?",
        "optionsFr": [
          "Matin",
          "Bonjour (matin)",
          "Non",
          "Tu t'es bien réveillé ?"
        ],
        "explain": "\"An tashi lafiya?\" = was the waking up in health? It fits anyone.",
        "explainFr": "« An tashi lafiya ? » = le réveil s'est bien passé ? Ça convient à tout le monde."
      },
      {
        "id": "ha-s1b6-q10",
        "type": "multiple-choice",
        "question": "Amina comes home: \"Na dawo!\" What do you say?",
        "questionFr": "Amina rentre : « Na dawo ! » Que dis-tu ?",
        "correctAnswer": "Barka da dawowa",
        "options": [
          "Barka da dawowa",
          "Ina kwana",
          "Sai da safe",
          "Yi haƙuri"
        ],
        "talk": {
          "who": "ada",
          "line": "Na dawo!",
          "wave": true,
          "reply": "Na gode!"
        }
      },
      {
        "id": "ha-s1b6-q11",
        "type": "multiple-choice",
        "question": "What does \"Jiya\" mean?",
        "questionFr": "Que veut dire « Jiya » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "See you tomorrow",
          "Every day",
          "Yesterday",
          "Today"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "À demain",
          "Chaque jour",
          "Hier",
          "Aujourd'hui"
        ],
        "explain": "\"Jiya\" = Yesterday.",
        "explainFr": "« Jiya » = Hier."
      },
      {
        "id": "ha-s1b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Yau\" mean?",
        "questionFr": "Que veut dire « Yau » ?",
        "correctAnswer": "Today",
        "options": [
          "Tomorrow",
          "Today",
          "Every day",
          "See you tomorrow"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Chaque jour",
          "À demain"
        ],
        "explain": "\"Yau\" = Today.",
        "explainFr": "« Yau » = Aujourd'hui."
      },
      {
        "id": "ha-s1b6-q13",
        "type": "multiple-choice",
        "question": "6 pm: the elder walks by.",
        "questionFr": "18 h : l'ancien passe.",
        "correctAnswer": "Barka da yamma",
        "options": [
          "Ina kwana",
          "Ina wuni",
          "Barka da yamma",
          "Sai da safe"
        ],
        "talk": {
          "who": "elder",
          "line": "Ɗana!",
          "wave": true
        }
      },
      {
        "id": "ha-s1b6-q14",
        "type": "multiple-choice",
        "question": "What does \"Dare\" mean?",
        "questionFr": "Que veut dire « Dare » ?",
        "correctAnswer": "Night",
        "options": [
          "My friend",
          "Good evening",
          "Evening",
          "Night"
        ],
        "correctAnswerFr": "Nuit",
        "optionsFr": [
          "Mon ami",
          "Bonsoir",
          "Soir",
          "Nuit"
        ],
        "explain": "\"Dare\" = Night.",
        "explainFr": "« Dare » = Nuit."
      },
      {
        "id": "ha-s1b6-q15",
        "type": "multiple-choice",
        "question": "What does \"A kwana lafiya\" mean?",
        "questionFr": "Que veut dire « A kwana lafiya » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Good evening",
          "Sleep well",
          "Night",
          "Good night"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Bonsoir",
          "Dors bien",
          "Nuit",
          "Bonne nuit"
        ],
        "explain": "\"A kwana lafiya\" = may the night be in health.",
        "explainFr": "« A kwana lafiya » = que la nuit soit paisible."
      },
      {
        "id": "ha-s1b6-q16",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night has come: light the lantern.",
        "explainFr": "La nuit est tombée : allume la lanterne.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Dare ya yi. Kunna fitila."
        }
      },
      {
        "id": "ha-s1b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Hausa?",
        "questionFr": "Comment dit-on « Nuit » en haoussa ?",
        "correctAnswer": "Dare",
        "options": [
          "Yamma",
          "Sai da safe",
          "Dare",
          "A kwana lafiya"
        ],
        "explain": "\"Dare\" = Night.",
        "explainFr": "« Dare » = Nuit."
      },
      {
        "id": "ha-s1b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"See you tomorrow\" in Hausa?",
        "questionFr": "Comment dit-on « À demain » en haoussa ?",
        "correctAnswer": "Sai gobe",
        "options": [
          "Gobe",
          "Sai wani lokaci",
          "Sai gobe",
          "Kullum"
        ],
        "explain": "\"Sai gobe\" = See you tomorrow.",
        "explainFr": "« Sai gobe » = À demain."
      },
      {
        "id": "ha-s1b6-q19",
        "type": "multiple-choice",
        "question": "Musa goes home. What does he say?",
        "questionFr": "Musa rentre. Que dit-il ?",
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
          "line": "Sai da safe! Sai gobe.",
          "wave": true,
          "reply": "Sai gobe!"
        }
      },
      {
        "id": "ha-s1b6-q20",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Yau",
        "options": [
          "Yau",
          "Gobe",
          "Jiya",
          "Mako"
        ]
      }
    ]
  },
  {
    "id": "ha-s1b-7",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Jarrabawar gaisuwa: the greetings test",
    "titleFr": "Jarrabawar gaisuwa : l'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1b7-q1",
        "type": "multiple-choice",
        "question": "The elder tests your greetings. It is morning. What do you say to him?",
        "questionFr": "L'ancien teste tes salutations. C'est le matin. Que lui dis-tu ?",
        "correctAnswer": "Ina kwana, Malam",
        "options": [
          "Ina kwana, Malam",
          "Sai da safe",
          "Barka da yamma",
          "Ina wuni"
        ],
        "explain": "To an elder in the morning: Ina kwana + Malam (sir).",
        "explainFr": "À un ancien le matin : Ina kwana + Malam (monsieur).",
        "talk": {
          "who": "elder",
          "line": "Ɗana, me ake cewa da safe?",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-s1b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Rana\" mean?",
        "questionFr": "Que veut dire « Rana » ?",
        "correctAnswer": "Sun, daytime",
        "options": [
          "No tiredness",
          "Welcome back",
          "Well done at work",
          "Sun, daytime"
        ],
        "correctAnswerFr": "Soleil, journée",
        "optionsFr": [
          "Pas de fatigue",
          "Bon retour",
          "Bon travail",
          "Soleil, journée"
        ],
        "explain": "\"Rana\" = the sun, and the daytime it brings.",
        "explainFr": "« Rana » = le soleil, et la journée."
      },
      {
        "id": "ha-s1b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Hausa?",
        "questionFr": "Comment dit-on « Bonne nuit » en haoussa ?",
        "correctAnswer": "Sai da safe",
        "options": [
          "Sai da safe",
          "A kwana lafiya",
          "Dare",
          "Abokina"
        ],
        "explain": "\"Sai da safe\" = until the morning: good night.",
        "explainFr": "« Sai da safe » = jusqu'au matin : bonne nuit."
      },
      {
        "id": "ha-s1b7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Hausa?",
        "questionFr": "Comment dit-on « Soir » en haoussa ?",
        "correctAnswer": "Yamma",
        "options": [
          "Dare",
          "Sai da safe",
          "Barka da yamma",
          "Yamma"
        ],
        "explain": "\"Yamma\" = Evening.",
        "explainFr": "« Yamma » = Soir."
      },
      {
        "id": "ha-s1b7-m4",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Ɗana, kawo ruwa, don Allah.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Ɗana, kawo ruwa, don Allah. »",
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
        "explain": "The elder is working in the heat and asks for water.",
        "explainFr": "L'ancien travaille sous la chaleur et demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Ɗana, kawo ruwa, don Allah.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-s1b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Sannu da aiki\" mean?",
        "questionFr": "Que veut dire « Sannu da aiki » ?",
        "correctAnswer": "Well done at work",
        "options": [
          "Welcome back",
          "Work",
          "No tiredness",
          "Well done at work"
        ],
        "correctAnswerFr": "Bon travail",
        "optionsFr": [
          "Bon retour",
          "Travail",
          "Pas de fatigue",
          "Bon travail"
        ],
        "explain": "\"Sannu da aiki\" greets someone who is working: \"well done, keep going\".",
        "explainFr": "« Sannu da aiki » salue quelqu'un qui travaille : « bravo, courage »."
      },
      {
        "id": "ha-s1b7-m6",
        "type": "multiple-choice",
        "question": "What does \"A kwana lafiya\" mean?",
        "questionFr": "Que veut dire « A kwana lafiya » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Good evening",
          "Sleep well",
          "Night",
          "Good night"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Bonsoir",
          "Dors bien",
          "Nuit",
          "Bonne nuit"
        ],
        "explain": "\"A kwana lafiya\" = may the night be in health.",
        "explainFr": "« A kwana lafiya » = que la nuit soit paisible."
      },
      {
        "id": "ha-s1b7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Hausa?",
        "questionFr": "Comment dit-on « Demain » en haoussa ?",
        "correctAnswer": "Gobe",
        "options": [
          "Sai gobe",
          "Gobe",
          "Jiya",
          "Yau"
        ],
        "explain": "\"Gobe\" = Tomorrow.",
        "explainFr": "« Gobe » = Demain."
      },
      {
        "id": "ha-s1b7-m8",
        "type": "multiple-choice",
        "question": "What does \"Barka da yamma\" mean?",
        "questionFr": "Que veut dire « Barka da yamma » ?",
        "correctAnswer": "Good evening",
        "options": [
          "Evening",
          "Good evening",
          "Night",
          "My friend"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Soir",
          "Bonsoir",
          "Nuit",
          "Mon ami"
        ],
        "explain": "\"Barka da yamma\" = Good evening.",
        "explainFr": "« Barka da yamma » = Bonsoir."
      },
      {
        "id": "ha-s1b7-m9",
        "type": "multiple-choice",
        "question": "Amina asks you to do something. Tap it in her room.",
        "questionFr": "Amina te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "The day has dawned: put out the lantern.",
        "explainFr": "Le jour s'est levé : éteins la lanterne.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Gari ya waye. Kashe fitila."
        }
      },
      {
        "id": "ha-s1b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Lafiya ƙalau\" mean?",
        "questionFr": "Que veut dire « Lafiya ƙalau » ?",
        "correctAnswer": "Very well",
        "options": [
          "Good morning",
          "Morning",
          "Very well",
          "Did you wake up well?"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Bonjour (matin)",
          "Matin",
          "Très bien",
          "Tu t'es bien réveillé ?"
        ],
        "explain": "\"Ƙalau\" = perfectly: an even happier \"lafiya lau\".",
        "explainFr": "« Ƙalau » = parfaitement : un « lafiya lau » encore plus content."
      },
      {
        "id": "ha-s1b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Every day\" in Hausa?",
        "questionFr": "Comment dit-on « Chaque jour » en haoussa ?",
        "correctAnswer": "Kullum",
        "options": [
          "Sai gobe",
          "Yau",
          "Kullum",
          "Sai wani lokaci"
        ],
        "explain": "\"Kullum\" = Every day.",
        "explainFr": "« Kullum » = Chaque jour."
      },
      {
        "id": "ha-s1b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Hausa?",
        "questionFr": "Comment dit-on « Hier » en haoussa ?",
        "correctAnswer": "Jiya",
        "options": [
          "Jiya",
          "Mako",
          "Gobe",
          "Sai gobe"
        ],
        "explain": "\"Jiya\" = Yesterday.",
        "explainFr": "« Jiya » = Hier."
      },
      {
        "id": "ha-s1b7-m13",
        "type": "multiple-choice",
        "question": "What does \"Ina kwana?\" really ask?",
        "questionFr": "Que demande vraiment « Ina kwana ? » ?",
        "correctAnswer": "How did you sleep?",
        "options": [
          "How did you sleep?",
          "Where are you going?",
          "Did you eat?",
          "What time is it?"
        ],
        "correctAnswerFr": "Comment as-tu dormi ?",
        "optionsFr": [
          "Comment as-tu dormi ?",
          "Où vas-tu ?",
          "Tu as mangé ?",
          "Quelle heure est-il ?"
        ],
        "explain": "\"Kwana\" = to spend the night: \"how was the night?\" That is why it is a morning greeting.",
        "explainFr": "« Kwana » = passer la nuit : « comment était la nuit ? » D'où la salutation du matin."
      },
      {
        "id": "ha-s1b7-m14",
        "type": "multiple-choice",
        "question": "What does \"Ba gajiya\" mean?",
        "questionFr": "Que veut dire « Ba gajiya » ?",
        "correctAnswer": "No tiredness",
        "options": [
          "Welcome back",
          "How is the tiredness?",
          "No tiredness",
          "Sun, daytime"
        ],
        "correctAnswerFr": "Pas de fatigue",
        "optionsFr": [
          "Bon retour",
          "Et la fatigue ?",
          "Pas de fatigue",
          "Soleil, journée"
        ],
        "explain": "The polite answer: \"no tiredness at all\".",
        "explainFr": "La réponse polie : « pas de fatigue du tout »."
      },
      {
        "id": "ha-s1b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Hausa?",
        "questionFr": "Comment dit-on « Bon après-midi » en haoussa ?",
        "correctAnswer": "Ina wuni",
        "options": [
          "Rana",
          "Ina wuni",
          "Sannu da aiki",
          "Ba gajiya"
        ],
        "explain": "\"Ina wuni?\" = how is the day going? From midday to evening.",
        "explainFr": "« Ina wuni ? » = comment va la journée ? De midi au soir."
      },
      {
        "id": "ha-s1b7-m16",
        "type": "multiple-choice",
        "question": "What does \"A'a\" mean?",
        "questionFr": "Que veut dire « A'a » ?",
        "correctAnswer": "No",
        "options": [
          "Very well",
          "No",
          "Good morning",
          "Morning"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Très bien",
          "Non",
          "Bonjour (matin)",
          "Matin"
        ],
        "explain": "\"A'a\" = No.",
        "explainFr": "« A'a » = Non."
      },
      {
        "id": "ha-s1b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Week\" in Hausa?",
        "questionFr": "Comment dit-on « Semaine » en haoussa ?",
        "correctAnswer": "Mako",
        "options": [
          "Mako",
          "Yau",
          "Sai gobe",
          "Kullum"
        ],
        "explain": "\"Mako\" = Week.",
        "explainFr": "« Mako » = Semaine."
      },
      {
        "id": "ha-s1b7-m18",
        "type": "multiple-choice",
        "question": "What does \"Safe\" mean?",
        "questionFr": "Que veut dire « Safe » ?",
        "correctAnswer": "Morning",
        "options": [
          "Morning blessings",
          "Morning",
          "Very well",
          "Yes"
        ],
        "correctAnswerFr": "Matin",
        "optionsFr": [
          "Bonne matinée",
          "Matin",
          "Très bien",
          "Oui"
        ],
        "explain": "\"Safe\" = Morning.",
        "explainFr": "« Safe » = Matin."
      },
      {
        "id": "ha-s1b7-q20",
        "type": "multiple-choice",
        "question": "The elder is proud of you. What does he say?",
        "questionFr": "L'ancien est fier de toi. Que dit-il ?",
        "correctAnswer": "You know how to greet",
        "options": [
          "You know how to greet",
          "You are lazy",
          "You are a stranger",
          "You are late"
        ],
        "correctAnswerFr": "Tu sais saluer",
        "optionsFr": [
          "Tu sais saluer",
          "Tu es paresseux",
          "Tu es un étranger",
          "Tu es en retard"
        ],
        "explain": "\"Ka iya gaisuwa\" = you know how to greet: the best praise in a Hausa town.",
        "explainFr": "« Ka iya gaisuwa » = tu sais saluer : le plus beau compliment en ville.",
        "talk": {
          "who": "elder",
          "line": "Ka iya gaisuwa!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ha-s1c-1",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Kai, ke, ku: who is \"you\"?",
    "titleFr": "Kai, ke, ku : qui est « tu » ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1c1-q1",
        "type": "multiple-choice",
        "question": "Hausa has three words for \"you\". Which one do you use with Amina?",
        "questionFr": "Le haoussa a trois mots pour « tu ». Lequel utilises-tu avec Amina ?",
        "correctAnswer": "Ke",
        "options": [
          "Ke",
          "Kai",
          "Ku",
          "Shi"
        ],
        "explain": "Amina is a girl: \"ke\". To Musa: \"kai\". To both of them: \"ku\". Shi = he.",
        "explainFr": "Amina est une fille : « ke ». À Musa : « kai ». Aux deux : « ku ». Shi = il."
      },
      {
        "id": "ha-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Na gode\" mean?",
        "questionFr": "Que veut dire « Na gode » ?",
        "correctAnswer": "Thank you",
        "options": [
          "No problem",
          "You (to a girl or woman)",
          "Thank you",
          "You (to a boy or man)"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Pas de souci",
          "Toi (à une fille)",
          "Merci",
          "Toi (à un garçon)"
        ],
        "explain": "\"Na gode\" = Thank you.",
        "explainFr": "« Na gode » = Merci."
      },
      {
        "id": "ha-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Yi haƙuri\" mean?",
        "questionFr": "Que veut dire « Yi haƙuri » ?",
        "correctAnswer": "Sorry",
        "options": [
          "You (to a girl or woman)",
          "You (to a boy or man)",
          "You (to a group)",
          "Sorry"
        ],
        "correctAnswerFr": "Pardon",
        "optionsFr": [
          "Toi (à une fille)",
          "Toi (à un garçon)",
          "Vous",
          "Pardon"
        ],
        "explain": "\"Yi haƙuri\" = have patience: the everyday sorry.",
        "explainFr": "« Yi haƙuri » = aie de la patience : le pardon de tous les jours."
      },
      {
        "id": "ha-s1c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Ba komai\" mean?",
        "questionFr": "Que veut dire « Ba komai » ?",
        "correctAnswer": "No problem",
        "options": [
          "He",
          "Sorry",
          "No problem",
          "You (to a boy or man)"
        ],
        "correctAnswerFr": "Pas de souci",
        "optionsFr": [
          "Il",
          "Pardon",
          "Pas de souci",
          "Toi (à un garçon)"
        ],
        "explain": "\"Ba komai\" = it is nothing.",
        "explainFr": "« Ba komai » = ce n'est rien."
      },
      {
        "id": "ha-s1c1-q5",
        "type": "multiple-choice",
        "question": "Musa gives you a mango. How do you thank him?",
        "questionFr": "Musa te donne une mangue. Comment le remercies-tu ?",
        "correctAnswer": "Na gode",
        "options": [
          "Na gode",
          "Yi haƙuri",
          "Ba komai",
          "Sannu da aiki"
        ],
        "explain": "\"Karɓa\" = take it. You say \"Na gode\", he says \"Ba komai\".",
        "explainFr": "« Karɓa » = prends. Tu dis « Na gode », il répond « Ba komai ».",
        "talk": {
          "who": "ugo",
          "line": "Karɓa!",
          "wave": true,
          "reply": "Ba komai!"
        }
      },
      {
        "id": "ha-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Kai\" mean?",
        "questionFr": "Que veut dire « Kai » ?",
        "correctAnswer": "You (to a boy or man)",
        "options": [
          "You (to a group)",
          "He",
          "You (to a girl or woman)",
          "You (to a boy or man)"
        ],
        "correctAnswerFr": "Toi (à un garçon)",
        "optionsFr": [
          "Vous",
          "Il",
          "Toi (à une fille)",
          "Toi (à un garçon)"
        ],
        "explain": "\"Kai\" = you, to a boy or a man. It also means \"head\".",
        "explainFr": "« Kai » = toi, à un garçon ou un homme. Veut aussi dire « tête »."
      },
      {
        "id": "ha-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Ke\" mean?",
        "questionFr": "Que veut dire « Ke » ?",
        "correctAnswer": "You (to a girl or woman)",
        "options": [
          "Thank you",
          "You (to a girl or woman)",
          "He",
          "Sorry"
        ],
        "correctAnswerFr": "Toi (à une fille)",
        "optionsFr": [
          "Merci",
          "Toi (à une fille)",
          "Il",
          "Pardon"
        ],
        "explain": "\"Ke\" = You (to a girl or woman).",
        "explainFr": "« Ke » = Toi (à une fille)."
      },
      {
        "id": "ha-s1c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Ku\" mean?",
        "questionFr": "Que veut dire « Ku » ?",
        "correctAnswer": "You (to a group)",
        "options": [
          "You (to a group)",
          "Thank you",
          "He",
          "Sorry"
        ],
        "correctAnswerFr": "Vous",
        "optionsFr": [
          "Vous",
          "Merci",
          "Il",
          "Pardon"
        ],
        "explain": "\"Ku\" = you, to more than one person; also to greet a family warmly.",
        "explainFr": "« Ku » = vous, à plusieurs ; aussi pour saluer une famille."
      },
      {
        "id": "ha-s1c1-q9",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Don Allah, kawo goro.\"",
        "questionFr": "Fais ce que dit Amina : « Don Allah, kawo goro. »",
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
        "explain": "\"Goro\" = kola nut, offered to welcome guests and elders. Kawo = bring.",
        "explainFr": "« Goro » = noix de kola, offerte aux invités et aux anciens. Kawo = apporter.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, kawo goro.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-s1c1-q10",
        "type": "multiple-choice",
        "question": "What does \"Shi\" mean?",
        "questionFr": "Que veut dire « Shi » ?",
        "correctAnswer": "He",
        "options": [
          "Thank you",
          "No problem",
          "You (to a group)",
          "He"
        ],
        "correctAnswerFr": "Il",
        "optionsFr": [
          "Merci",
          "Pas de souci",
          "Vous",
          "Il"
        ],
        "explain": "\"Shi\" = He.",
        "explainFr": "« Shi » = Il."
      },
      {
        "id": "ha-s1c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"You (to a boy or man)\" in Hausa?",
        "questionFr": "Comment dit-on « Toi (à un garçon) » en haoussa ?",
        "correctAnswer": "Kai",
        "options": [
          "Shi",
          "Ke",
          "Kai",
          "Ba komai"
        ],
        "explain": "\"Kai\" = you, to a boy or a man. It also means \"head\".",
        "explainFr": "« Kai » = toi, à un garçon ou un homme. Veut aussi dire « tête »."
      },
      {
        "id": "ha-s1c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"You (to a group)\" in Hausa?",
        "questionFr": "Comment dit-on « Vous » en haoussa ?",
        "correctAnswer": "Ku",
        "options": [
          "Ku",
          "Kai",
          "Na gode",
          "Shi"
        ],
        "explain": "\"Ku\" = you, to more than one person; also to greet a family warmly.",
        "explainFr": "« Ku » = vous, à plusieurs ; aussi pour saluer une famille."
      },
      {
        "id": "ha-s1c1-q13",
        "type": "multiple-choice",
        "question": "You step on the elder's foot. What do you say?",
        "questionFr": "Tu marches sur le pied de l'ancien. Que dis-tu ?",
        "correctAnswer": "Yi haƙuri, Malam",
        "options": [
          "Yi haƙuri, Malam",
          "Na gode",
          "Ba komai",
          "Barka da dawowa"
        ],
        "explain": "To an elder: \"Yi haƙuri\" + \"Malam\".",
        "explainFr": "À un ancien : « Yi haƙuri » + « Malam »."
      },
      {
        "id": "ha-s1c1-q14",
        "type": "type-answer",
        "question": "Type \"Thank you\" in Hausa",
        "questionFr": "Écris « Merci » en haoussa",
        "correctAnswer": "Na gode",
        "explain": "\"Na gode\" = Thank you.",
        "explainFr": "« Na gode » = Merci."
      },
      {
        "id": "ha-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you\" in Hausa?",
        "questionFr": "Comment dit-on « Merci » en haoussa ?",
        "correctAnswer": "Na gode",
        "options": [
          "Ke",
          "Na gode",
          "Kai",
          "Ku"
        ],
        "explain": "\"Na gode\" = Thank you.",
        "explainFr": "« Na gode » = Merci."
      },
      {
        "id": "ha-s1c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"He\" in Hausa?",
        "questionFr": "Comment dit-on « Il » en haoussa ?",
        "correctAnswer": "Shi",
        "options": [
          "Yi haƙuri",
          "Ku",
          "Shi",
          "Kai"
        ],
        "explain": "\"Shi\" = He.",
        "explainFr": "« Shi » = Il."
      },
      {
        "id": "ha-s1c1-q17",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Zauna, ɗana.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Zauna, ɗana. »",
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
        "explain": "The elder tells you to sit: \"zauna\".",
        "explainFr": "L'ancien te dit de t'asseoir : « zauna ».",
        "act": {
          "scene": "obi",
          "line": "Zauna, ɗana.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-s1c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Hausa?",
        "questionFr": "Comment dit-on « Pardon » en haoussa ?",
        "correctAnswer": "Yi haƙuri",
        "options": [
          "Na gode",
          "Yi haƙuri",
          "Shi",
          "Ba komai"
        ],
        "explain": "\"Yi haƙuri\" = have patience: the everyday sorry.",
        "explainFr": "« Yi haƙuri » = aie de la patience : le pardon de tous les jours."
      },
      {
        "id": "ha-s1c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"No problem\" in Hausa?",
        "questionFr": "Comment dit-on « Pas de souci » en haoussa ?",
        "correctAnswer": "Ba komai",
        "options": [
          "Kai",
          "Ku",
          "Na gode",
          "Ba komai"
        ],
        "explain": "\"Ba komai\" = it is nothing.",
        "explainFr": "« Ba komai » = ce n'est rien."
      },
      {
        "id": "ha-s1c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"You (to a girl or woman)\" in Hausa?",
        "questionFr": "Comment dit-on « Toi (à une fille) » en haoussa ?",
        "correctAnswer": "Ke",
        "options": [
          "Shi",
          "Kai",
          "Ke",
          "Ba komai"
        ],
        "explain": "\"Ke\" = You (to a girl or woman).",
        "explainFr": "« Ke » = Toi (à une fille)."
      }
    ]
  },
  {
    "id": "ha-s1c-2",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Durƙusawa: greeting elders",
    "titleFr": "Durƙusawa : saluer les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1c2-q1",
        "type": "multiple-choice",
        "question": "Traditionally, how does a Hausa boy greet an elder?",
        "questionFr": "Traditionnellement, comment un garçon haoussa salue-t-il un ancien ?",
        "correctAnswer": "He squats down low",
        "options": [
          "He squats down low",
          "He waves from far",
          "He hugs him",
          "He says nothing"
        ],
        "correctAnswerFr": "Il s'accroupit bas",
        "optionsFr": [
          "Il s'accroupit bas",
          "Il fait signe de loin",
          "Il le serre dans ses bras",
          "Il ne dit rien"
        ],
        "explain": "He goes down low (durƙusa), eyes lowered, voice soft, and greets first.",
        "explainFr": "Il s'abaisse (durƙusa), les yeux baissés, la voix douce, et salue le premier."
      },
      {
        "id": "ha-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Durƙusa\" mean?",
        "questionFr": "Que veut dire « Durƙusa » ?",
        "correctAnswer": "Kneel, squat down",
        "options": [
          "Mother",
          "Boy",
          "Kneel, squat down",
          "Modesty"
        ],
        "correctAnswerFr": "S'agenouiller, s'accroupir",
        "optionsFr": [
          "Mère",
          "Garçon",
          "S'agenouiller, s'accroupir",
          "Pudeur, retenue"
        ],
        "explain": "\"Durƙusa\" = Kneel, squat down.",
        "explainFr": "« Durƙusa » = S'agenouiller, s'accroupir."
      },
      {
        "id": "ha-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Malam\" mean?",
        "questionFr": "Que veut dire « Malam » ?",
        "correctAnswer": "Sir, teacher",
        "options": [
          "Sir, teacher",
          "Girl",
          "Mother",
          "Boy"
        ],
        "correctAnswerFr": "Monsieur, maître",
        "optionsFr": [
          "Monsieur, maître",
          "Fille",
          "Mère",
          "Garçon"
        ],
        "explain": "\"Malam\" = sir, and a teacher or learned man.",
        "explainFr": "« Malam » = monsieur, et un maître, un savant."
      },
      {
        "id": "ha-s1c2-q4",
        "type": "multiple-choice",
        "question": "And how does a Hausa girl greet an elder?",
        "questionFr": "Et comment une fille haoussa salue-t-elle un ancien ?",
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
        "explain": "Amina kneels and says \"Ina kwana, Malam\", without looking straight into his eyes.",
        "explainFr": "Amina s'agenouille et dit « Ina kwana, Malam », sans le regarder droit dans les yeux."
      },
      {
        "id": "ha-s1c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Malama\" mean?",
        "questionFr": "Que veut dire « Malama » ?",
        "correctAnswer": "Madam, teacher",
        "options": [
          "Modesty",
          "Madam, teacher",
          "Father",
          "Mother"
        ],
        "correctAnswerFr": "Madame, maîtresse",
        "optionsFr": [
          "Pudeur, retenue",
          "Madame, maîtresse",
          "Père",
          "Mère"
        ],
        "explain": "\"Malama\" = Madam, teacher.",
        "explainFr": "« Malama » = Madame, maîtresse."
      },
      {
        "id": "ha-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Baba\" mean?",
        "questionFr": "Que veut dire « Baba » ?",
        "correctAnswer": "Father",
        "options": [
          "Sir, teacher",
          "Girl",
          "Father",
          "Boy"
        ],
        "correctAnswerFr": "Père",
        "optionsFr": [
          "Monsieur, maître",
          "Fille",
          "Père",
          "Garçon"
        ],
        "explain": "\"Baba\" = Father.",
        "explainFr": "« Baba » = Père."
      },
      {
        "id": "ha-s1c2-q7",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Tashi! Malam ya zo.\"",
        "questionFr": "Fais ce que dit Amina : « Tashi! Malam ya zo. »",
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
        "explain": "When an elder arrives, stand up to greet him. \"Malam ya zo\" = Malam has come.",
        "explainFr": "Quand un ancien arrive, lève-toi pour le saluer. « Malam ya zo » = Malam est arrivé.",
        "act": {
          "scene": "obi",
          "line": "Tashi! Malam ya zo.",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-s1c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Inna\" mean?",
        "questionFr": "Que veut dire « Inna » ?",
        "correctAnswer": "Mother",
        "options": [
          "Father",
          "Mother",
          "Sir, teacher",
          "Girl"
        ],
        "correctAnswerFr": "Mère",
        "optionsFr": [
          "Père",
          "Mère",
          "Monsieur, maître",
          "Fille"
        ],
        "explain": "\"Inna\" = Mother.",
        "explainFr": "« Inna » = Mère."
      },
      {
        "id": "ha-s1c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Yaro\" mean?",
        "questionFr": "Que veut dire « Yaro » ?",
        "correctAnswer": "Boy",
        "options": [
          "Girl",
          "Madam, teacher",
          "Boy",
          "Father"
        ],
        "correctAnswerFr": "Garçon",
        "optionsFr": [
          "Fille",
          "Madame, maîtresse",
          "Garçon",
          "Père"
        ],
        "explain": "\"Yaro\" = Boy.",
        "explainFr": "« Yaro » = Garçon."
      },
      {
        "id": "ha-s1c2-q10",
        "type": "type-answer",
        "question": "Greet Amina's mother: good morning, madam.",
        "questionFr": "Salue la mère d'Amina : bonjour, madame.",
        "correctAnswer": "Ina kwana, Malama",
        "talk": {
          "who": "ada",
          "line": "Ga Innata.",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-s1c2-q11",
        "type": "multiple-choice",
        "question": "What does \"Yarinya\" mean?",
        "questionFr": "Que veut dire « Yarinya » ?",
        "correctAnswer": "Girl",
        "options": [
          "Modesty",
          "Father",
          "Girl",
          "Kneel, squat down"
        ],
        "correctAnswerFr": "Fille",
        "optionsFr": [
          "Pudeur, retenue",
          "Père",
          "Fille",
          "S'agenouiller, s'accroupir"
        ],
        "explain": "\"Yarinya\" = Girl.",
        "explainFr": "« Yarinya » = Fille."
      },
      {
        "id": "ha-s1c2-q12",
        "type": "multiple-choice",
        "question": "What does \"Kunya\" mean?",
        "questionFr": "Que veut dire « Kunya » ?",
        "correctAnswer": "Modesty",
        "options": [
          "Girl",
          "Mother",
          "Modesty",
          "Father"
        ],
        "correctAnswerFr": "Pudeur, retenue",
        "optionsFr": [
          "Fille",
          "Mère",
          "Pudeur, retenue",
          "Père"
        ],
        "explain": "\"Kunya\" = modesty, restraint: a core Hausa value, shown in front of elders.",
        "explainFr": "« Kunya » = pudeur, retenue : une valeur clé, montrée devant les anciens."
      },
      {
        "id": "ha-s1c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Boy\" in Hausa?",
        "questionFr": "Comment dit-on « Garçon » en haoussa ?",
        "correctAnswer": "Yaro",
        "options": [
          "Kunya",
          "Inna",
          "Durƙusa",
          "Yaro"
        ],
        "explain": "\"Yaro\" = Boy.",
        "explainFr": "« Yaro » = Garçon."
      },
      {
        "id": "ha-s1c2-q14",
        "type": "multiple-choice",
        "question": "Why do Hausa children greet elders this way?",
        "questionFr": "Pourquoi les enfants haoussa saluent-ils les anciens ainsi ?",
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
        "explain": "Respect (girmamawa) and modesty (kunya) are at the heart of Hausa manners.",
        "explainFr": "Le respect (girmamawa) et la pudeur (kunya) sont au cœur des manières haoussa."
      },
      {
        "id": "ha-s1c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Madam, teacher\" in Hausa?",
        "questionFr": "Comment dit-on « Madame, maîtresse » en haoussa ?",
        "correctAnswer": "Malama",
        "options": [
          "Baba",
          "Malam",
          "Durƙusa",
          "Malama"
        ],
        "explain": "\"Malama\" = Madam, teacher.",
        "explainFr": "« Malama » = Madame, maîtresse."
      },
      {
        "id": "ha-s1c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Sir, teacher\" in Hausa?",
        "questionFr": "Comment dit-on « Monsieur, maître » en haoussa ?",
        "correctAnswer": "Malam",
        "options": [
          "Kunya",
          "Baba",
          "Inna",
          "Malam"
        ],
        "explain": "\"Malam\" = sir, and a teacher or learned man.",
        "explainFr": "« Malam » = monsieur, et un maître, un savant."
      },
      {
        "id": "ha-s1c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Father\" in Hausa?",
        "questionFr": "Comment dit-on « Père » en haoussa ?",
        "correctAnswer": "Baba",
        "options": [
          "Yaro",
          "Baba",
          "Durƙusa",
          "Kunya"
        ],
        "explain": "\"Baba\" = Father.",
        "explainFr": "« Baba » = Père."
      },
      {
        "id": "ha-s1c2-q18",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Zo nan, ɗana.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Zo nan, ɗana. »",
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
        "explain": "The elder calls you over.",
        "explainFr": "L'ancien t'appelle.",
        "act": {
          "scene": "obi",
          "line": "Zo nan, ɗana.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-s1c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Kneel, squat down\" in Hausa?",
        "questionFr": "Comment dit-on « S'agenouiller, s'accroupir » en haoussa ?",
        "correctAnswer": "Durƙusa",
        "options": [
          "Malam",
          "Kunya",
          "Durƙusa",
          "Malama"
        ],
        "explain": "\"Durƙusa\" = Kneel, squat down.",
        "explainFr": "« Durƙusa » = S'agenouiller, s'accroupir."
      },
      {
        "id": "ha-s1c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Mother\" in Hausa?",
        "questionFr": "Comment dit-on « Mère » en haoussa ?",
        "correctAnswer": "Inna",
        "options": [
          "Baba",
          "Malam",
          "Yarinya",
          "Inna"
        ],
        "explain": "\"Inna\" = Mother.",
        "explainFr": "« Inna » = Mère."
      }
    ]
  },
  {
    "id": "ha-s1c-3",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Sannu da…: a greeting for every moment",
    "titleFr": "Sannu da… : une salutation pour chaque moment",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1c3-q1",
        "type": "multiple-choice",
        "question": "What do greetings that start with \"Sannu da\" do?",
        "questionFr": "À quoi servent les salutations qui commencent par « Sannu da » ?",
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
        "explain": "\"Sannu da\" + the moment: work, arriving, resting. There is one for almost everything!",
        "explainFr": "« Sannu da » + le moment : travail, arrivée, repos. Il y en a pour presque tout !"
      },
      {
        "id": "ha-s1c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Sannu da aiki\" mean?",
        "questionFr": "Que veut dire « Sannu da aiki » ?",
        "correctAnswer": "Well done at work",
        "options": [
          "Welcome, as you arrive",
          "Long time no see",
          "Greetings as you rest",
          "Well done at work"
        ],
        "correctAnswerFr": "Bon travail",
        "optionsFr": [
          "Bienvenue, à l'arrivée",
          "Ça fait longtemps",
          "Salut, toi qui te reposes",
          "Bon travail"
        ],
        "explain": "\"Sannu da aiki\" = Well done at work.",
        "explainFr": "« Sannu da aiki » = Bon travail."
      },
      {
        "id": "ha-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Sannu da zuwa\" mean?",
        "questionFr": "Que veut dire « Sannu da zuwa » ?",
        "correctAnswer": "Welcome, as you arrive",
        "options": [
          "Happy festival (Sallah)",
          "Welcome, as you arrive",
          "Well done at work",
          "Long time no see"
        ],
        "correctAnswerFr": "Bienvenue, à l'arrivée",
        "optionsFr": [
          "Bonne fête (Sallah)",
          "Bienvenue, à l'arrivée",
          "Bon travail",
          "Ça fait longtemps"
        ],
        "explain": "\"Sannu da zuwa\" greets someone the moment they arrive.",
        "explainFr": "« Sannu da zuwa » salue quelqu'un dès son arrivée."
      },
      {
        "id": "ha-s1c3-q4",
        "type": "multiple-choice",
        "question": "You arrive at Amina's home. She calls \"Sannu da zuwa! Shigo!\" What does \"Shigo\" mean?",
        "questionFr": "Tu arrives chez Amina. Elle dit « Sannu da zuwa ! Shigo ! » Que veut dire « Shigo » ?",
        "correctAnswer": "Come in",
        "options": [
          "Come in",
          "Go away",
          "Sit down",
          "Wait outside"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Entre",
          "Va-t'en",
          "Assieds-toi",
          "Attends dehors"
        ],
        "explain": "Visitors wait at the zaure (the entrance hall) until they are told \"Shigo!\" = come in.",
        "explainFr": "Les visiteurs attendent au zaure (l'entrée) jusqu'à ce qu'on leur dise « Shigo ! » = entre.",
        "talk": {
          "who": "ada",
          "line": "Sannu da zuwa! Shigo!",
          "wave": true,
          "reply": "Na gode!"
        }
      },
      {
        "id": "ha-s1c3-q5",
        "type": "multiple-choice",
        "question": "What does \"Sannu da hutawa\" mean?",
        "questionFr": "Que veut dire « Sannu da hutawa » ?",
        "correctAnswer": "Greetings as you rest",
        "options": [
          "Greetings as you rest",
          "Happy festival (Sallah)",
          "Welcome, as you arrive",
          "Long time no see"
        ],
        "correctAnswerFr": "Salut, toi qui te reposes",
        "optionsFr": [
          "Salut, toi qui te reposes",
          "Bonne fête (Sallah)",
          "Bienvenue, à l'arrivée",
          "Ça fait longtemps"
        ],
        "explain": "\"Hutawa\" = resting: said to people sitting at ease.",
        "explainFr": "« Hutawa » = repos : aux gens assis tranquilles."
      },
      {
        "id": "ha-s1c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Kwana biyu\" mean?",
        "questionFr": "Que veut dire « Kwana biyu » ?",
        "correctAnswer": "Long time no see",
        "options": [
          "Well done at work",
          "Long time no see",
          "Happy festival (Sallah)",
          "Greetings as you rest"
        ],
        "correctAnswerFr": "Ça fait longtemps",
        "optionsFr": [
          "Bon travail",
          "Ça fait longtemps",
          "Bonne fête (Sallah)",
          "Salut, toi qui te reposes"
        ],
        "explain": "\"Kwana biyu\" = \"two nights\": the friendly way to say it has been a while.",
        "explainFr": "« Kwana biyu » = « deux nuits » : la façon amicale de dire que ça fait longtemps."
      },
      {
        "id": "ha-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Barka da Sallah\" mean?",
        "questionFr": "Que veut dire « Barka da Sallah » ?",
        "correctAnswer": "Happy festival (Sallah)",
        "options": [
          "Happy festival (Sallah)",
          "Well done at work",
          "Greetings as you rest",
          "Welcome, as you arrive"
        ],
        "correctAnswerFr": "Bonne fête (Sallah)",
        "optionsFr": [
          "Bonne fête (Sallah)",
          "Bon travail",
          "Salut, toi qui te reposes",
          "Bienvenue, à l'arrivée"
        ],
        "explain": "\"Sallah\" = the big festivals at the end of Ramadan and at Tabaski.",
        "explainFr": "« Sallah » = les grandes fêtes de fin du Ramadan et de Tabaski."
      },
      {
        "id": "ha-s1c3-q8",
        "type": "multiple-choice",
        "question": "You have not seen the elder for a month. What do you say?",
        "questionFr": "Tu n'as pas vu l'ancien depuis un mois. Que dis-tu ?",
        "correctAnswer": "Kwana biyu, Malam",
        "options": [
          "Kwana biyu, Malam",
          "Sannu da aiki",
          "Barka da dawowa",
          "Sai an jima"
        ],
        "talk": {
          "who": "elder",
          "line": "Ɗana! Kai ne?",
          "wave": true,
          "reply": "Kwana biyu!"
        }
      },
      {
        "id": "ha-s1c3-q9",
        "type": "multiple-choice",
        "question": "What does \"Ina taya ka murna\" mean?",
        "questionFr": "Que veut dire « Ina taya ka murna » ?",
        "correctAnswer": "Congratulations",
        "options": [
          "Greetings as you rest",
          "Long time no see",
          "Congratulations",
          "Welcome, as you arrive"
        ],
        "correctAnswerFr": "Félicitations",
        "optionsFr": [
          "Salut, toi qui te reposes",
          "Ça fait longtemps",
          "Félicitations",
          "Bienvenue, à l'arrivée"
        ],
        "explain": "\"Ina taya ka murna\" = I share your joy (to a girl: \"ki\").",
        "explainFr": "« Ina taya ka murna » = je partage ta joie (à une fille : « ki »)."
      },
      {
        "id": "ha-s1c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings as you rest\" in Hausa?",
        "questionFr": "Comment dit-on « Salut, toi qui te reposes » en haoussa ?",
        "correctAnswer": "Sannu da hutawa",
        "options": [
          "Barka da Sallah",
          "Sannu da hutawa",
          "Sannu da aiki",
          "Sannu da zuwa"
        ],
        "explain": "\"Hutawa\" = resting: said to people sitting at ease.",
        "explainFr": "« Hutawa » = repos : aux gens assis tranquilles."
      },
      {
        "id": "ha-s1c3-q11",
        "type": "type-answer",
        "question": "Type \"Well done at work\" in Hausa",
        "questionFr": "Écris « Bon travail » en haoussa",
        "correctAnswer": "Sannu da aiki",
        "explain": "\"Sannu da aiki\" = Well done at work.",
        "explainFr": "« Sannu da aiki » = Bon travail."
      },
      {
        "id": "ha-s1c3-q12",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Sannu da hutawa! Zauna, don Allah.\"",
        "questionFr": "Fais ce que dit Amina : « Sannu da hutawa! Zauna, don Allah. »",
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
          "line": "Sannu da hutawa! Zauna, don Allah.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-s1c3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Well done at work\" in Hausa?",
        "questionFr": "Comment dit-on « Bon travail » en haoussa ?",
        "correctAnswer": "Sannu da aiki",
        "options": [
          "Sannu da aiki",
          "Ina taya ka murna",
          "Kwana biyu",
          "Sannu da zuwa"
        ],
        "explain": "\"Sannu da aiki\" = Well done at work.",
        "explainFr": "« Sannu da aiki » = Bon travail."
      },
      {
        "id": "ha-s1c3-q14",
        "type": "type-answer",
        "question": "Type \"Greetings as you rest\" in Hausa",
        "questionFr": "Écris « Salut, toi qui te reposes » en haoussa",
        "correctAnswer": "Sannu da hutawa",
        "explain": "\"Hutawa\" = resting: said to people sitting at ease.",
        "explainFr": "« Hutawa » = repos : aux gens assis tranquilles."
      },
      {
        "id": "ha-s1c3-q15",
        "type": "multiple-choice",
        "question": "Musa passed his exams. What do you tell him?",
        "questionFr": "Musa a réussi ses examens. Que lui dis-tu ?",
        "correctAnswer": "Ina taya ka murna!",
        "options": [
          "Ina taya ka murna!",
          "Yi haƙuri!",
          "Sai da safe!",
          "Kwana biyu!"
        ],
        "explain": "\"Na ci jarrabawa\" = I passed the exam. \"Ina taya ka murna\" = congratulations.",
        "explainFr": "« Na ci jarrabawa » = j'ai réussi l'examen. « Ina taya ka murna » = félicitations.",
        "talk": {
          "who": "ugo",
          "line": "Na ci jarrabawa!",
          "wave": true,
          "reply": "Na gode!"
        }
      },
      {
        "id": "ha-s1c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Congratulations\" in Hausa?",
        "questionFr": "Comment dit-on « Félicitations » en haoussa ?",
        "correctAnswer": "Ina taya ka murna",
        "options": [
          "Sannu da aiki",
          "Ina taya ka murna",
          "Barka da Sallah",
          "Kwana biyu"
        ],
        "explain": "\"Ina taya ka murna\" = I share your joy (to a girl: \"ki\").",
        "explainFr": "« Ina taya ka murna » = je partage ta joie (à une fille : « ki »)."
      },
      {
        "id": "ha-s1c3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Hausa?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en haoussa ?",
        "correctAnswer": "Kwana biyu",
        "options": [
          "Sannu da hutawa",
          "Ina taya ka murna",
          "Sannu da zuwa",
          "Kwana biyu"
        ],
        "explain": "\"Kwana biyu\" = \"two nights\": the friendly way to say it has been a while.",
        "explainFr": "« Kwana biyu » = « deux nuits » : la façon amicale de dire que ça fait longtemps."
      },
      {
        "id": "ha-s1c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Happy festival (Sallah)\" in Hausa?",
        "questionFr": "Comment dit-on « Bonne fête (Sallah) » en haoussa ?",
        "correctAnswer": "Barka da Sallah",
        "options": [
          "Sannu da hutawa",
          "Sannu da zuwa",
          "Barka da Sallah",
          "Sannu da aiki"
        ],
        "explain": "\"Sallah\" = the big festivals at the end of Ramadan and at Tabaski.",
        "explainFr": "« Sallah » = les grandes fêtes de fin du Ramadan et de Tabaski."
      },
      {
        "id": "ha-s1c3-q19",
        "type": "type-answer",
        "question": "Type \"Welcome, as you arrive\" in Hausa",
        "questionFr": "Écris « Bienvenue, à l'arrivée » en haoussa",
        "correctAnswer": "Sannu da zuwa",
        "explain": "\"Sannu da zuwa\" greets someone the moment they arrive.",
        "explainFr": "« Sannu da zuwa » salue quelqu'un dès son arrivée."
      },
      {
        "id": "ha-s1c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome, as you arrive\" in Hausa?",
        "questionFr": "Comment dit-on « Bienvenue, à l'arrivée » en haoussa ?",
        "correctAnswer": "Sannu da zuwa",
        "options": [
          "Sannu da hutawa",
          "Barka da Sallah",
          "Sannu da zuwa",
          "Kwana biyu"
        ],
        "explain": "\"Sannu da zuwa\" greets someone the moment they arrive.",
        "explainFr": "« Sannu da zuwa » salue quelqu'un dès son arrivée."
      }
    ]
  },
  {
    "id": "ha-s1c-4",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ina gida? Asking after the family",
    "titleFr": "Ina gida ? Demander des nouvelles de la famille",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1c4-q1",
        "type": "multiple-choice",
        "question": "What does \"Ina gida?\" mean?",
        "questionFr": "Que veut dire « Ina gida? » ?",
        "correctAnswer": "How is home?",
        "options": [
          "Greet your mother for me",
          "How is home?",
          "How is your family?",
          "They are fine"
        ],
        "correctAnswerFr": "Et la maison ?",
        "optionsFr": [
          "Salue ta mère pour moi",
          "Et la maison ?",
          "Comment va ta famille ?",
          "Ils vont bien"
        ],
        "explain": "\"Ina gida?\" = how is home? It asks after everyone living there.",
        "explainFr": "« Ina gida ? » = et la maison ? On demande des nouvelles de tous."
      },
      {
        "id": "ha-s1c4-q2",
        "type": "multiple-choice",
        "question": "The elder asks: \"Ɗana, ina gida?\" What does he want to know?",
        "questionFr": "L'ancien demande : « Ɗana, ina gida ? » Que veut-il savoir ?",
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
          "line": "Ɗana, ina gida?",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Ina iyali?\" mean?",
        "questionFr": "Que veut dire « Ina iyali? » ?",
        "correctAnswer": "How is your family?",
        "options": [
          "How is your family?",
          "How are the children?",
          "How is home?",
          "They are fine"
        ],
        "correctAnswerFr": "Comment va ta famille ?",
        "optionsFr": [
          "Comment va ta famille ?",
          "Et les enfants ?",
          "Et la maison ?",
          "Ils vont bien"
        ],
        "explain": "\"Ina iyali?\" = How is your family?",
        "explainFr": "« Ina iyali? » = Comment va ta famille ?"
      },
      {
        "id": "ha-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Suna lafiya\" mean?",
        "questionFr": "Que veut dire « Suna lafiya » ?",
        "correctAnswer": "They are fine",
        "options": [
          "How are the children?",
          "How is home?",
          "They are fine",
          "How is your family?"
        ],
        "correctAnswerFr": "Ils vont bien",
        "optionsFr": [
          "Et les enfants ?",
          "Et la maison ?",
          "Ils vont bien",
          "Comment va ta famille ?"
        ],
        "explain": "\"Suna lafiya\" = They are fine.",
        "explainFr": "« Suna lafiya » = Ils vont bien."
      },
      {
        "id": "ha-s1c4-q5",
        "type": "type-answer",
        "question": "Answer the elder: all is well at home.",
        "questionFr": "Réponds à l'ancien : tout va bien à la maison.",
        "correctAnswer": "Lafiya lau",
        "explain": "\"Lafiya lau\" answers every \"Ina ...?\" question: all is well.",
        "explainFr": "« Lafiya lau » répond à toutes les questions « Ina ... ? » : tout va bien."
      },
      {
        "id": "ha-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Ina yara?\" mean?",
        "questionFr": "Que veut dire « Ina yara? » ?",
        "correctAnswer": "How are the children?",
        "options": [
          "Younger brother",
          "How is home?",
          "How are the children?",
          "How is your family?"
        ],
        "correctAnswerFr": "Et les enfants ?",
        "optionsFr": [
          "Petit frère",
          "Et la maison ?",
          "Et les enfants ?",
          "Comment va ta famille ?"
        ],
        "explain": "\"Ina yara?\" = How are the children?",
        "explainFr": "« Ina yara? » = Et les enfants ?"
      },
      {
        "id": "ha-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Gaida Inna\" mean?",
        "questionFr": "Que veut dire « Gaida Inna » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Younger sister",
          "Greet your mother for me",
          "How is your family?",
          "How is home?"
        ],
        "correctAnswerFr": "Salue ta mère pour moi",
        "optionsFr": [
          "Petite sœur",
          "Salue ta mère pour moi",
          "Comment va ta famille ?",
          "Et la maison ?"
        ],
        "explain": "\"Gaida Inna\" = Greet your mother for me.",
        "explainFr": "« Gaida Inna » = Salue ta mère pour moi."
      },
      {
        "id": "ha-s1c4-q8",
        "type": "multiple-choice",
        "question": "Amina says goodbye: \"Gaida Inna!\" What does she ask you to do?",
        "questionFr": "Amina te quitte : « Gaida Inna ! » Que te demande-t-elle ?",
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
        "explain": "The answer is \"Za ta ji\" = she will hear (I will pass it on).",
        "explainFr": "On répond « Za ta ji » = elle l'entendra (je transmettrai).",
        "talk": {
          "who": "ada",
          "line": "Sai an jima! Gaida Inna!",
          "wave": true,
          "reply": "Za ta ji!"
        }
      },
      {
        "id": "ha-s1c4-q9",
        "type": "multiple-choice",
        "question": "What does \"Ƙane\" mean?",
        "questionFr": "Que veut dire « Ƙane » ?",
        "correctAnswer": "Younger brother",
        "options": [
          "Younger brother",
          "Younger sister",
          "How are the children?",
          "How is home?"
        ],
        "correctAnswerFr": "Petit frère",
        "optionsFr": [
          "Petit frère",
          "Petite sœur",
          "Et les enfants ?",
          "Et la maison ?"
        ],
        "explain": "\"Ƙane\" = Younger brother.",
        "explainFr": "« Ƙane » = Petit frère."
      },
      {
        "id": "ha-s1c4-q10",
        "type": "multiple-choice",
        "question": "What does \"Ƙanwa\" mean?",
        "questionFr": "Que veut dire « Ƙanwa » ?",
        "correctAnswer": "Younger sister",
        "options": [
          "How is your family?",
          "Younger sister",
          "They are fine",
          "How are the children?"
        ],
        "correctAnswerFr": "Petite sœur",
        "optionsFr": [
          "Comment va ta famille ?",
          "Petite sœur",
          "Ils vont bien",
          "Et les enfants ?"
        ],
        "explain": "\"Ƙanwa\" = Younger sister.",
        "explainFr": "« Ƙanwa » = Petite sœur."
      },
      {
        "id": "ha-s1c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Hausa?",
        "questionFr": "Comment dit-on « Salue ta mère pour moi » en haoussa ?",
        "correctAnswer": "Gaida Inna",
        "options": [
          "Ƙane",
          "Ina yara?",
          "Gaida Inna",
          "Ina iyali?"
        ],
        "explain": "\"Gaida Inna\" = Greet your mother for me.",
        "explainFr": "« Gaida Inna » = Salue ta mère pour moi."
      },
      {
        "id": "ha-s1c4-q12",
        "type": "multiple-choice",
        "question": "Amina is younger than Musa, his little sister. What is she to him?",
        "questionFr": "Amina est plus jeune que Musa, sa petite sœur. Qu'est-elle pour lui ?",
        "correctAnswer": "Ƙanwa",
        "options": [
          "Ƙanwa",
          "Ƙane",
          "Baba",
          "Inna"
        ],
        "explain": "Ƙanwa = younger sister, ƙane = younger brother.",
        "explainFr": "Ƙanwa = petite sœur, ƙane = petit frère."
      },
      {
        "id": "ha-s1c4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"How are the children?\" in Hausa?",
        "questionFr": "Comment dit-on « Et les enfants ? » en haoussa ?",
        "correctAnswer": "Ina yara?",
        "options": [
          "Ina yara?",
          "Ina iyali?",
          "Ƙane",
          "Ƙanwa"
        ],
        "explain": "\"Ina yara?\" = How are the children?",
        "explainFr": "« Ina yara? » = Et les enfants ?"
      },
      {
        "id": "ha-s1c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"How is your family?\" in Hausa?",
        "questionFr": "Comment dit-on « Comment va ta famille ? » en haoussa ?",
        "correctAnswer": "Ina iyali?",
        "options": [
          "Ina iyali?",
          "Ƙanwa",
          "Gaida Inna",
          "Ina yara?"
        ],
        "explain": "\"Ina iyali?\" = How is your family?",
        "explainFr": "« Ina iyali? » = Comment va ta famille ?"
      },
      {
        "id": "ha-s1c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How is home?\" in Hausa?",
        "questionFr": "Comment dit-on « Et la maison ? » en haoussa ?",
        "correctAnswer": "Ina gida?",
        "options": [
          "Ina iyali?",
          "Ƙanwa",
          "Ina gida?",
          "Suna lafiya"
        ],
        "explain": "\"Ina gida?\" = how is home? It asks after everyone living there.",
        "explainFr": "« Ina gida ? » = et la maison ? On demande des nouvelles de tous."
      },
      {
        "id": "ha-s1c4-q16",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Kawo wa Baba ruwa.\"",
        "questionFr": "Fais ce que dit Amina : « Kawo wa Baba ruwa. »",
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
        "explain": "\"Kawo wa Baba\" = bring (to) father.",
        "explainFr": "« Kawo wa Baba » = apporte à père.",
        "act": {
          "scene": "obi",
          "line": "Kawo wa Baba ruwa.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-s1c4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Younger sister\" in Hausa?",
        "questionFr": "Comment dit-on « Petite sœur » en haoussa ?",
        "correctAnswer": "Ƙanwa",
        "options": [
          "Ƙane",
          "Ina iyali?",
          "Gaida Inna",
          "Ƙanwa"
        ],
        "explain": "\"Ƙanwa\" = Younger sister.",
        "explainFr": "« Ƙanwa » = Petite sœur."
      },
      {
        "id": "ha-s1c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Younger brother\" in Hausa?",
        "questionFr": "Comment dit-on « Petit frère » en haoussa ?",
        "correctAnswer": "Ƙane",
        "options": [
          "Ina iyali?",
          "Ƙane",
          "Gaida Inna",
          "Ina gida?"
        ],
        "explain": "\"Ƙane\" = Younger brother.",
        "explainFr": "« Ƙane » = Petit frère."
      },
      {
        "id": "ha-s1c4-q19",
        "type": "type-answer",
        "question": "Type \"How is home?\" in Hausa",
        "questionFr": "Écris « Et la maison ? » en haoussa",
        "correctAnswer": "Ina gida",
        "explain": "\"Ina gida?\" = how is home? It asks after everyone living there.",
        "explainFr": "« Ina gida ? » = et la maison ? On demande des nouvelles de tous."
      },
      {
        "id": "ha-s1c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"They are fine\" in Hausa?",
        "questionFr": "Comment dit-on « Ils vont bien » en haoussa ?",
        "correctAnswer": "Suna lafiya",
        "options": [
          "Suna lafiya",
          "Ƙane",
          "Gaida Inna",
          "Ina iyali?"
        ],
        "explain": "\"Suna lafiya\" = They are fine.",
        "explainFr": "« Suna lafiya » = Ils vont bien."
      }
    ]
  },
  {
    "id": "ha-s1c-5",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome, as you arrive\" in Hausa?",
        "questionFr": "Comment dit-on « Bienvenue, à l'arrivée » en haoussa ?",
        "correctAnswer": "Sannu da zuwa",
        "options": [
          "Sannu da hutawa",
          "Barka da Sallah",
          "Sannu da zuwa",
          "Kwana biyu"
        ],
        "explain": "\"Sannu da zuwa\" greets someone the moment they arrive.",
        "explainFr": "« Sannu da zuwa » salue quelqu'un dès son arrivée."
      },
      {
        "id": "ha-s1c5-q2",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Sannu da hutawa! Zauna, don Allah.\"",
        "questionFr": "Fais ce que dit Amina : « Sannu da hutawa! Zauna, don Allah. »",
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
          "line": "Sannu da hutawa! Zauna, don Allah.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-s1c5-q3",
        "type": "multiple-choice",
        "question": "What does \"Na gode\" mean?",
        "questionFr": "Que veut dire « Na gode » ?",
        "correctAnswer": "Thank you",
        "options": [
          "No problem",
          "You (to a girl or woman)",
          "Thank you",
          "You (to a boy or man)"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Pas de souci",
          "Toi (à une fille)",
          "Merci",
          "Toi (à un garçon)"
        ],
        "explain": "\"Na gode\" = Thank you.",
        "explainFr": "« Na gode » = Merci."
      },
      {
        "id": "ha-s1c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Kwana biyu\" mean?",
        "questionFr": "Que veut dire « Kwana biyu » ?",
        "correctAnswer": "Long time no see",
        "options": [
          "Well done at work",
          "Long time no see",
          "Happy festival (Sallah)",
          "Greetings as you rest"
        ],
        "correctAnswerFr": "Ça fait longtemps",
        "optionsFr": [
          "Bon travail",
          "Ça fait longtemps",
          "Bonne fête (Sallah)",
          "Salut, toi qui te reposes"
        ],
        "explain": "\"Kwana biyu\" = \"two nights\": the friendly way to say it has been a while.",
        "explainFr": "« Kwana biyu » = « deux nuits » : la façon amicale de dire que ça fait longtemps."
      },
      {
        "id": "ha-s1c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Mother\" in Hausa?",
        "questionFr": "Comment dit-on « Mère » en haoussa ?",
        "correctAnswer": "Inna",
        "options": [
          "Baba",
          "Malam",
          "Yarinya",
          "Inna"
        ],
        "explain": "\"Inna\" = Mother.",
        "explainFr": "« Inna » = Mère."
      },
      {
        "id": "ha-s1c5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Hausa?",
        "questionFr": "Comment dit-on « Salue ta mère pour moi » en haoussa ?",
        "correctAnswer": "Gaida Inna",
        "options": [
          "Ƙane",
          "Ina yara?",
          "Gaida Inna",
          "Ina iyali?"
        ],
        "explain": "\"Gaida Inna\" = Greet your mother for me.",
        "explainFr": "« Gaida Inna » = Salue ta mère pour moi."
      },
      {
        "id": "ha-s1c5-q7",
        "type": "multiple-choice",
        "question": "What does \"Sannu da aiki\" mean?",
        "questionFr": "Que veut dire « Sannu da aiki » ?",
        "correctAnswer": "Well done at work",
        "options": [
          "Welcome, as you arrive",
          "Long time no see",
          "Greetings as you rest",
          "Well done at work"
        ],
        "correctAnswerFr": "Bon travail",
        "optionsFr": [
          "Bienvenue, à l'arrivée",
          "Ça fait longtemps",
          "Salut, toi qui te reposes",
          "Bon travail"
        ],
        "explain": "\"Sannu da aiki\" = Well done at work.",
        "explainFr": "« Sannu da aiki » = Bon travail."
      },
      {
        "id": "ha-s1c5-q8",
        "type": "multiple-choice",
        "question": "Hausa has three words for \"you\". Which one do you use with Amina?",
        "questionFr": "Le haoussa a trois mots pour « tu ». Lequel utilises-tu avec Amina ?",
        "correctAnswer": "Ke",
        "options": [
          "Ke",
          "Kai",
          "Ku",
          "Shi"
        ],
        "explain": "Amina is a girl: \"ke\". To Musa: \"kai\". To both of them: \"ku\". Shi = he.",
        "explainFr": "Amina est une fille : « ke ». À Musa : « kai ». Aux deux : « ku ». Shi = il."
      },
      {
        "id": "ha-s1c5-q9",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Tashi! Malam ya zo.\"",
        "questionFr": "Fais ce que dit Amina : « Tashi! Malam ya zo. »",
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
        "explain": "When an elder arrives, stand up to greet him. \"Malam ya zo\" = Malam has come.",
        "explainFr": "Quand un ancien arrive, lève-toi pour le saluer. « Malam ya zo » = Malam est arrivé.",
        "act": {
          "scene": "obi",
          "line": "Tashi! Malam ya zo.",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-s1c5-q10",
        "type": "multiple-choice",
        "question": "What does \"Ina iyali?\" mean?",
        "questionFr": "Que veut dire « Ina iyali? » ?",
        "correctAnswer": "How is your family?",
        "options": [
          "How is your family?",
          "How are the children?",
          "How is home?",
          "They are fine"
        ],
        "correctAnswerFr": "Comment va ta famille ?",
        "optionsFr": [
          "Comment va ta famille ?",
          "Et les enfants ?",
          "Et la maison ?",
          "Ils vont bien"
        ],
        "explain": "\"Ina iyali?\" = How is your family?",
        "explainFr": "« Ina iyali? » = Comment va ta famille ?"
      },
      {
        "id": "ha-s1c5-q11",
        "type": "multiple-choice",
        "question": "What does \"Kunya\" mean?",
        "questionFr": "Que veut dire « Kunya » ?",
        "correctAnswer": "Modesty",
        "options": [
          "Girl",
          "Mother",
          "Modesty",
          "Father"
        ],
        "correctAnswerFr": "Pudeur, retenue",
        "optionsFr": [
          "Fille",
          "Mère",
          "Pudeur, retenue",
          "Père"
        ],
        "explain": "\"Kunya\" = modesty, restraint: a core Hausa value, shown in front of elders.",
        "explainFr": "« Kunya » = pudeur, retenue : une valeur clé, montrée devant les anciens."
      },
      {
        "id": "ha-s1c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Boy\" in Hausa?",
        "questionFr": "Comment dit-on « Garçon » en haoussa ?",
        "correctAnswer": "Yaro",
        "options": [
          "Kunya",
          "Inna",
          "Durƙusa",
          "Yaro"
        ],
        "explain": "\"Yaro\" = Boy.",
        "explainFr": "« Yaro » = Garçon."
      },
      {
        "id": "ha-s1c5-q13",
        "type": "multiple-choice",
        "question": "What does \"Ƙanwa\" mean?",
        "questionFr": "Que veut dire « Ƙanwa » ?",
        "correctAnswer": "Younger sister",
        "options": [
          "How is your family?",
          "Younger sister",
          "They are fine",
          "How are the children?"
        ],
        "correctAnswerFr": "Petite sœur",
        "optionsFr": [
          "Comment va ta famille ?",
          "Petite sœur",
          "Ils vont bien",
          "Et les enfants ?"
        ],
        "explain": "\"Ƙanwa\" = Younger sister.",
        "explainFr": "« Ƙanwa » = Petite sœur."
      },
      {
        "id": "ha-s1c5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Hausa?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en haoussa ?",
        "correctAnswer": "Kwana biyu",
        "options": [
          "Sannu da hutawa",
          "Ina taya ka murna",
          "Sannu da zuwa",
          "Kwana biyu"
        ],
        "explain": "\"Kwana biyu\" = \"two nights\": the friendly way to say it has been a while.",
        "explainFr": "« Kwana biyu » = « deux nuits » : la façon amicale de dire que ça fait longtemps."
      },
      {
        "id": "ha-s1c5-q15",
        "type": "multiple-choice",
        "question": "What does \"Ku\" mean?",
        "questionFr": "Que veut dire « Ku » ?",
        "correctAnswer": "You (to a group)",
        "options": [
          "You (to a group)",
          "Thank you",
          "He",
          "Sorry"
        ],
        "correctAnswerFr": "Vous",
        "optionsFr": [
          "Vous",
          "Merci",
          "Il",
          "Pardon"
        ],
        "explain": "\"Ku\" = you, to more than one person; also to greet a family warmly.",
        "explainFr": "« Ku » = vous, à plusieurs ; aussi pour saluer une famille."
      },
      {
        "id": "ha-s1c5-q16",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Zauna, ɗana.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Zauna, ɗana. »",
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
        "explain": "The elder tells you to sit: \"zauna\".",
        "explainFr": "L'ancien te dit de t'asseoir : « zauna ».",
        "act": {
          "scene": "obi",
          "line": "Zauna, ɗana.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-s1c5-q17",
        "type": "multiple-choice",
        "question": "What does \"Yaro\" mean?",
        "questionFr": "Que veut dire « Yaro » ?",
        "correctAnswer": "Boy",
        "options": [
          "Girl",
          "Madam, teacher",
          "Boy",
          "Father"
        ],
        "correctAnswerFr": "Garçon",
        "optionsFr": [
          "Fille",
          "Madame, maîtresse",
          "Garçon",
          "Père"
        ],
        "explain": "\"Yaro\" = Boy.",
        "explainFr": "« Yaro » = Garçon."
      },
      {
        "id": "ha-s1c5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"No problem\" in Hausa?",
        "questionFr": "Comment dit-on « Pas de souci » en haoussa ?",
        "correctAnswer": "Ba komai",
        "options": [
          "Kai",
          "Ku",
          "Na gode",
          "Ba komai"
        ],
        "explain": "\"Ba komai\" = it is nothing.",
        "explainFr": "« Ba komai » = ce n'est rien."
      },
      {
        "id": "ha-s1c5-q19",
        "type": "multiple-choice",
        "question": "What does \"Ina yara?\" mean?",
        "questionFr": "Que veut dire « Ina yara? » ?",
        "correctAnswer": "How are the children?",
        "options": [
          "Younger brother",
          "How is home?",
          "How are the children?",
          "How is your family?"
        ],
        "correctAnswerFr": "Et les enfants ?",
        "optionsFr": [
          "Petit frère",
          "Et la maison ?",
          "Et les enfants ?",
          "Comment va ta famille ?"
        ],
        "explain": "\"Ina yara?\" = How are the children?",
        "explainFr": "« Ina yara? » = Et les enfants ?"
      },
      {
        "id": "ha-s1c5-q20",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Kawo wa Baba ruwa.\"",
        "questionFr": "Fais ce que dit Amina : « Kawo wa Baba ruwa. »",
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
        "explain": "\"Kawo wa Baba\" = bring (to) father.",
        "explainFr": "« Kawo wa Baba » = apporte à père.",
        "act": {
          "scene": "obi",
          "line": "Kawo wa Baba ruwa.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "ha-s1c-6",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ziyara a Gidan Sarki: a visit to the palace",
    "titleFr": "Ziyara a Gidan Sarki : une visite au palais",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1c6-q1",
        "type": "multiple-choice",
        "question": "You reach Gidan Sarki, the Emir's palace. Malam Garba sits at the gate. What do you say?",
        "questionFr": "Tu arrives au Gidan Sarki, le palais de l'émir. Malam Garba est assis à la porte. Que dis-tu ?",
        "correctAnswer": "Sannu da hutawa, Malam",
        "options": [
          "Sannu da hutawa, Malam",
          "Barka da dawowa",
          "Na dawo",
          "Sai da safe"
        ],
        "talk": {
          "who": "elder",
          "line": "Sannu da zuwa, ɗana!",
          "wave": true,
          "reply": "Yauwa, Malam!"
        }
      },
      {
        "id": "ha-s1c6-q2",
        "type": "multiple-choice",
        "question": "Hausa has three words for \"you\". Which one do you use with Amina?",
        "questionFr": "Le haoussa a trois mots pour « tu ». Lequel utilises-tu avec Amina ?",
        "correctAnswer": "Ke",
        "options": [
          "Ke",
          "Kai",
          "Ku",
          "Shi"
        ],
        "explain": "Amina is a girl: \"ke\". To Musa: \"kai\". To both of them: \"ku\". Shi = he.",
        "explainFr": "Amina est une fille : « ke ». À Musa : « kai ». Aux deux : « ku ». Shi = il."
      },
      {
        "id": "ha-s1c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Ina taya ka murna\" mean?",
        "questionFr": "Que veut dire « Ina taya ka murna » ?",
        "correctAnswer": "Congratulations",
        "options": [
          "Greetings as you rest",
          "Long time no see",
          "Congratulations",
          "Welcome, as you arrive"
        ],
        "correctAnswerFr": "Félicitations",
        "optionsFr": [
          "Salut, toi qui te reposes",
          "Ça fait longtemps",
          "Félicitations",
          "Bienvenue, à l'arrivée"
        ],
        "explain": "\"Ina taya ka murna\" = I share your joy (to a girl: \"ki\").",
        "explainFr": "« Ina taya ka murna » = je partage ta joie (à une fille : « ki »)."
      },
      {
        "id": "ha-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Zo nan, ɗana.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Zo nan, ɗana. »",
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
        "explain": "The elder calls you over.",
        "explainFr": "L'ancien t'appelle.",
        "act": {
          "scene": "obi",
          "line": "Zo nan, ɗana.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-s1c6-q5",
        "type": "multiple-choice",
        "question": "What does \"Ba komai\" mean?",
        "questionFr": "Que veut dire « Ba komai » ?",
        "correctAnswer": "No problem",
        "options": [
          "He",
          "Sorry",
          "No problem",
          "You (to a boy or man)"
        ],
        "correctAnswerFr": "Pas de souci",
        "optionsFr": [
          "Il",
          "Pardon",
          "Pas de souci",
          "Toi (à un garçon)"
        ],
        "explain": "\"Ba komai\" = it is nothing.",
        "explainFr": "« Ba komai » = ce n'est rien."
      },
      {
        "id": "ha-s1c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Gaida Inna\" mean?",
        "questionFr": "Que veut dire « Gaida Inna » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Younger sister",
          "Greet your mother for me",
          "How is your family?",
          "How is home?"
        ],
        "correctAnswerFr": "Salue ta mère pour moi",
        "optionsFr": [
          "Petite sœur",
          "Salue ta mère pour moi",
          "Comment va ta famille ?",
          "Et la maison ?"
        ],
        "explain": "\"Gaida Inna\" = Greet your mother for me.",
        "explainFr": "« Gaida Inna » = Salue ta mère pour moi."
      },
      {
        "id": "ha-s1c6-q7",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Zauna.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Zauna. »",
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
        "explain": "Sit when the elder tells you to.",
        "explainFr": "Assieds-toi quand l'ancien te le dit.",
        "act": {
          "scene": "obi",
          "line": "Zauna.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-s1c6-q8",
        "type": "multiple-choice",
        "question": "What does \"Ƙane\" mean?",
        "questionFr": "Que veut dire « Ƙane » ?",
        "correctAnswer": "Younger brother",
        "options": [
          "Younger brother",
          "Younger sister",
          "How are the children?",
          "How is home?"
        ],
        "correctAnswerFr": "Petit frère",
        "optionsFr": [
          "Petit frère",
          "Petite sœur",
          "Et les enfants ?",
          "Et la maison ?"
        ],
        "explain": "\"Ƙane\" = Younger brother.",
        "explainFr": "« Ƙane » = Petit frère."
      },
      {
        "id": "ha-s1c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Hausa?",
        "questionFr": "Comment dit-on « Salue ta mère pour moi » en haoussa ?",
        "correctAnswer": "Gaida Inna",
        "options": [
          "Ƙane",
          "Ina yara?",
          "Gaida Inna",
          "Ina iyali?"
        ],
        "explain": "\"Gaida Inna\" = Greet your mother for me.",
        "explainFr": "« Gaida Inna » = Salue ta mère pour moi."
      },
      {
        "id": "ha-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Don Allah, kawo wa Malam goro.\"",
        "questionFr": "Fais ce que dit Amina : « Don Allah, kawo wa Malam goro. »",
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
        "explain": "Kola (goro) for the elder: welcome and respect.",
        "explainFr": "La kola (goro) pour l'ancien : accueil et respect.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, kawo wa Malam goro.",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-s1c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Younger sister\" in Hausa?",
        "questionFr": "Comment dit-on « Petite sœur » en haoussa ?",
        "correctAnswer": "Ƙanwa",
        "options": [
          "Ƙane",
          "Ina iyali?",
          "Gaida Inna",
          "Ƙanwa"
        ],
        "explain": "\"Ƙanwa\" = Younger sister.",
        "explainFr": "« Ƙanwa » = Petite sœur."
      },
      {
        "id": "ha-s1c6-q12",
        "type": "multiple-choice",
        "question": "What do greetings that start with \"Sannu da\" do?",
        "questionFr": "À quoi servent les salutations qui commencent par « Sannu da » ?",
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
        "explain": "\"Sannu da\" + the moment: work, arriving, resting. There is one for almost everything!",
        "explainFr": "« Sannu da » + le moment : travail, arrivée, repos. Il y en a pour presque tout !"
      },
      {
        "id": "ha-s1c6-q13",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Kawo ruwa.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Kawo ruwa. »",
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
        "explain": "Bring the elder water.",
        "explainFr": "Apporte de l'eau à l'ancien.",
        "act": {
          "scene": "obi",
          "line": "Kawo ruwa.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-s1c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Ina gida?\" mean?",
        "questionFr": "Que veut dire « Ina gida? » ?",
        "correctAnswer": "How is home?",
        "options": [
          "Greet your mother for me",
          "How is home?",
          "How is your family?",
          "They are fine"
        ],
        "correctAnswerFr": "Et la maison ?",
        "optionsFr": [
          "Salue ta mère pour moi",
          "Et la maison ?",
          "Comment va ta famille ?",
          "Ils vont bien"
        ],
        "explain": "\"Ina gida?\" = how is home? It asks after everyone living there.",
        "explainFr": "« Ina gida ? » = et la maison ? On demande des nouvelles de tous."
      },
      {
        "id": "ha-s1c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Ku\" mean?",
        "questionFr": "Que veut dire « Ku » ?",
        "correctAnswer": "You (to a group)",
        "options": [
          "You (to a group)",
          "Thank you",
          "He",
          "Sorry"
        ],
        "correctAnswerFr": "Vous",
        "optionsFr": [
          "Vous",
          "Merci",
          "Il",
          "Pardon"
        ],
        "explain": "\"Ku\" = you, to more than one person; also to greet a family warmly.",
        "explainFr": "« Ku » = vous, à plusieurs ; aussi pour saluer une famille."
      },
      {
        "id": "ha-s1c6-q16",
        "type": "type-answer",
        "question": "The elder asks after your family. Answer: they are fine.",
        "questionFr": "L'ancien demande des nouvelles de ta famille. Réponds : ils vont bien.",
        "correctAnswer": "Suna lafiya",
        "talk": {
          "who": "elder",
          "line": "Ina iyali?",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-s1c6-q17",
        "type": "multiple-choice",
        "question": "What does \"Sannu da hutawa\" mean?",
        "questionFr": "Que veut dire « Sannu da hutawa » ?",
        "correctAnswer": "Greetings as you rest",
        "options": [
          "Greetings as you rest",
          "Happy festival (Sallah)",
          "Welcome, as you arrive",
          "Long time no see"
        ],
        "correctAnswerFr": "Salut, toi qui te reposes",
        "optionsFr": [
          "Salut, toi qui te reposes",
          "Bonne fête (Sallah)",
          "Bienvenue, à l'arrivée",
          "Ça fait longtemps"
        ],
        "explain": "\"Hutawa\" = resting: said to people sitting at ease.",
        "explainFr": "« Hutawa » = repos : aux gens assis tranquilles."
      },
      {
        "id": "ha-s1c6-q18",
        "type": "type-answer",
        "question": "Type \"Welcome, as you arrive\" in Hausa",
        "questionFr": "Écris « Bienvenue, à l'arrivée » en haoussa",
        "correctAnswer": "Sannu da zuwa",
        "explain": "\"Sannu da zuwa\" greets someone the moment they arrive.",
        "explainFr": "« Sannu da zuwa » salue quelqu'un dès son arrivée."
      },
      {
        "id": "ha-s1c6-q19",
        "type": "multiple-choice",
        "question": "You leave the palace. What do you say to the elder?",
        "questionFr": "Tu quittes le palais. Que dis-tu à l'ancien ?",
        "correctAnswer": "Sai an jima, Malam",
        "options": [
          "Sai an jima, Malam",
          "Sai an jima",
          "Na dawo",
          "Barka da dawowa"
        ],
        "explain": "To an elder, add \"Malam\" (sir) or \"Malama\" (madam).",
        "explainFr": "À un ancien, ajoute « Malam » ou « Malama »."
      },
      {
        "id": "ha-s1c6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Kneel, squat down\" in Hausa?",
        "questionFr": "Comment dit-on « S'agenouiller, s'accroupir » en haoussa ?",
        "correctAnswer": "Durƙusa",
        "options": [
          "Malam",
          "Kunya",
          "Durƙusa",
          "Malama"
        ],
        "explain": "\"Durƙusa\" = Kneel, squat down.",
        "explainFr": "« Durƙusa » = S'agenouiller, s'accroupir."
      }
    ]
  },
  {
    "id": "ha-s1c-7",
    "stageId": "hausa-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Jarrabawar girmamawa: the elder's respect test",
    "titleFr": "Jarrabawar girmamawa : l'épreuve du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-s1c7-q1",
        "type": "multiple-choice",
        "question": "The elder's respect test. He walks in while you sit. What do you do first?",
        "questionFr": "L'épreuve du respect. L'ancien entre alors que tu es assis. Que fais-tu d'abord ?",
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
          "line": "Sannu da hutawa!",
          "wave": true,
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-s1c7-m1",
        "type": "multiple-choice",
        "question": "What does \"Ina iyali?\" mean?",
        "questionFr": "Que veut dire « Ina iyali? » ?",
        "correctAnswer": "How is your family?",
        "options": [
          "How is your family?",
          "How are the children?",
          "How is home?",
          "They are fine"
        ],
        "correctAnswerFr": "Comment va ta famille ?",
        "optionsFr": [
          "Comment va ta famille ?",
          "Et les enfants ?",
          "Et la maison ?",
          "Ils vont bien"
        ],
        "explain": "\"Ina iyali?\" = How is your family?",
        "explainFr": "« Ina iyali? » = Comment va ta famille ?"
      },
      {
        "id": "ha-s1c7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Sir, teacher\" in Hausa?",
        "questionFr": "Comment dit-on « Monsieur, maître » en haoussa ?",
        "correctAnswer": "Malam",
        "options": [
          "Kunya",
          "Baba",
          "Inna",
          "Malam"
        ],
        "explain": "\"Malam\" = sir, and a teacher or learned man.",
        "explainFr": "« Malam » = monsieur, et un maître, un savant."
      },
      {
        "id": "ha-s1c7-m3",
        "type": "multiple-choice",
        "question": "What does \"Kunya\" mean?",
        "questionFr": "Que veut dire « Kunya » ?",
        "correctAnswer": "Modesty",
        "options": [
          "Girl",
          "Mother",
          "Modesty",
          "Father"
        ],
        "correctAnswerFr": "Pudeur, retenue",
        "optionsFr": [
          "Fille",
          "Mère",
          "Pudeur, retenue",
          "Père"
        ],
        "explain": "\"Kunya\" = modesty, restraint: a core Hausa value, shown in front of elders.",
        "explainFr": "« Kunya » = pudeur, retenue : une valeur clé, montrée devant les anciens."
      },
      {
        "id": "ha-s1c7-m4",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Don Allah, kawo wa Malam goro.\"",
        "questionFr": "Fais ce que dit Amina : « Don Allah, kawo wa Malam goro. »",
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
        "explain": "Kola (goro) for the elder: welcome and respect.",
        "explainFr": "La kola (goro) pour l'ancien : accueil et respect.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, kawo wa Malam goro.",
          "npc": "woman",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-s1c7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Younger sister\" in Hausa?",
        "questionFr": "Comment dit-on « Petite sœur » en haoussa ?",
        "correctAnswer": "Ƙanwa",
        "options": [
          "Ƙane",
          "Ina iyali?",
          "Gaida Inna",
          "Ƙanwa"
        ],
        "explain": "\"Ƙanwa\" = Younger sister.",
        "explainFr": "« Ƙanwa » = Petite sœur."
      },
      {
        "id": "ha-s1c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Hausa?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en haoussa ?",
        "correctAnswer": "Kwana biyu",
        "options": [
          "Sannu da hutawa",
          "Ina taya ka murna",
          "Sannu da zuwa",
          "Kwana biyu"
        ],
        "explain": "\"Kwana biyu\" = \"two nights\": the friendly way to say it has been a while.",
        "explainFr": "« Kwana biyu » = « deux nuits » : la façon amicale de dire que ça fait longtemps."
      },
      {
        "id": "ha-s1c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Ina gida?\" mean?",
        "questionFr": "Que veut dire « Ina gida? » ?",
        "correctAnswer": "How is home?",
        "options": [
          "Greet your mother for me",
          "How is home?",
          "How is your family?",
          "They are fine"
        ],
        "correctAnswerFr": "Et la maison ?",
        "optionsFr": [
          "Salue ta mère pour moi",
          "Et la maison ?",
          "Comment va ta famille ?",
          "Ils vont bien"
        ],
        "explain": "\"Ina gida?\" = how is home? It asks after everyone living there.",
        "explainFr": "« Ina gida ? » = et la maison ? On demande des nouvelles de tous."
      },
      {
        "id": "ha-s1c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Hausa?",
        "questionFr": "Comment dit-on « Pardon » en haoussa ?",
        "correctAnswer": "Yi haƙuri",
        "options": [
          "Na gode",
          "Yi haƙuri",
          "Shi",
          "Ba komai"
        ],
        "explain": "\"Yi haƙuri\" = have patience: the everyday sorry.",
        "explainFr": "« Yi haƙuri » = aie de la patience : le pardon de tous les jours."
      },
      {
        "id": "ha-s1c7-m9",
        "type": "multiple-choice",
        "question": "What does \"Yarinya\" mean?",
        "questionFr": "Que veut dire « Yarinya » ?",
        "correctAnswer": "Girl",
        "options": [
          "Modesty",
          "Father",
          "Girl",
          "Kneel, squat down"
        ],
        "correctAnswerFr": "Fille",
        "optionsFr": [
          "Pudeur, retenue",
          "Père",
          "Fille",
          "S'agenouiller, s'accroupir"
        ],
        "explain": "\"Yarinya\" = Girl.",
        "explainFr": "« Yarinya » = Fille."
      },
      {
        "id": "ha-s1c7-m10",
        "type": "multiple-choice",
        "question": "What does \"Sannu da hutawa\" mean?",
        "questionFr": "Que veut dire « Sannu da hutawa » ?",
        "correctAnswer": "Greetings as you rest",
        "options": [
          "Greetings as you rest",
          "Happy festival (Sallah)",
          "Welcome, as you arrive",
          "Long time no see"
        ],
        "correctAnswerFr": "Salut, toi qui te reposes",
        "optionsFr": [
          "Salut, toi qui te reposes",
          "Bonne fête (Sallah)",
          "Bienvenue, à l'arrivée",
          "Ça fait longtemps"
        ],
        "explain": "\"Hutawa\" = resting: said to people sitting at ease.",
        "explainFr": "« Hutawa » = repos : aux gens assis tranquilles."
      },
      {
        "id": "ha-s1c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Ba komai\" mean?",
        "questionFr": "Que veut dire « Ba komai » ?",
        "correctAnswer": "No problem",
        "options": [
          "He",
          "Sorry",
          "No problem",
          "You (to a boy or man)"
        ],
        "correctAnswerFr": "Pas de souci",
        "optionsFr": [
          "Il",
          "Pardon",
          "Pas de souci",
          "Toi (à un garçon)"
        ],
        "explain": "\"Ba komai\" = it is nothing.",
        "explainFr": "« Ba komai » = ce n'est rien."
      },
      {
        "id": "ha-s1c7-m12",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Kawo ruwa.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Kawo ruwa. »",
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
        "explain": "Bring the elder water.",
        "explainFr": "Apporte de l'eau à l'ancien.",
        "act": {
          "scene": "obi",
          "line": "Kawo ruwa.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-s1c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome, as you arrive\" in Hausa?",
        "questionFr": "Comment dit-on « Bienvenue, à l'arrivée » en haoussa ?",
        "correctAnswer": "Sannu da zuwa",
        "options": [
          "Sannu da hutawa",
          "Barka da Sallah",
          "Sannu da zuwa",
          "Kwana biyu"
        ],
        "explain": "\"Sannu da zuwa\" greets someone the moment they arrive.",
        "explainFr": "« Sannu da zuwa » salue quelqu'un dès son arrivée."
      },
      {
        "id": "ha-s1c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Kneel, squat down\" in Hausa?",
        "questionFr": "Comment dit-on « S'agenouiller, s'accroupir » en haoussa ?",
        "correctAnswer": "Durƙusa",
        "options": [
          "Malam",
          "Kunya",
          "Durƙusa",
          "Malama"
        ],
        "explain": "\"Durƙusa\" = Kneel, squat down.",
        "explainFr": "« Durƙusa » = S'agenouiller, s'accroupir."
      },
      {
        "id": "ha-s1c7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"How is home?\" in Hausa?",
        "questionFr": "Comment dit-on « Et la maison ? » en haoussa ?",
        "correctAnswer": "Ina gida?",
        "options": [
          "Ina iyali?",
          "Ƙanwa",
          "Ina gida?",
          "Suna lafiya"
        ],
        "explain": "\"Ina gida?\" = how is home? It asks after everyone living there.",
        "explainFr": "« Ina gida ? » = et la maison ? On demande des nouvelles de tous."
      },
      {
        "id": "ha-s1c7-m16",
        "type": "multiple-choice",
        "question": "What does \"Yi haƙuri\" mean?",
        "questionFr": "Que veut dire « Yi haƙuri » ?",
        "correctAnswer": "Sorry",
        "options": [
          "You (to a girl or woman)",
          "You (to a boy or man)",
          "You (to a group)",
          "Sorry"
        ],
        "correctAnswerFr": "Pardon",
        "optionsFr": [
          "Toi (à une fille)",
          "Toi (à un garçon)",
          "Vous",
          "Pardon"
        ],
        "explain": "\"Yi haƙuri\" = have patience: the everyday sorry.",
        "explainFr": "« Yi haƙuri » = aie de la patience : le pardon de tous les jours."
      },
      {
        "id": "ha-s1c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"No problem\" in Hausa?",
        "questionFr": "Comment dit-on « Pas de souci » en haoussa ?",
        "correctAnswer": "Ba komai",
        "options": [
          "Kai",
          "Ku",
          "Na gode",
          "Ba komai"
        ],
        "explain": "\"Ba komai\" = it is nothing.",
        "explainFr": "« Ba komai » = ce n'est rien."
      },
      {
        "id": "ha-s1c7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Well done at work\" in Hausa?",
        "questionFr": "Comment dit-on « Bon travail » en haoussa ?",
        "correctAnswer": "Sannu da aiki",
        "options": [
          "Sannu da aiki",
          "Ina taya ka murna",
          "Kwana biyu",
          "Sannu da zuwa"
        ],
        "explain": "\"Sannu da aiki\" = Well done at work.",
        "explainFr": "« Sannu da aiki » = Bon travail."
      },
      {
        "id": "ha-s1c7-q20",
        "type": "multiple-choice",
        "question": "The elder smiles. What is \"mutumin kirki\"?",
        "questionFr": "L'ancien sourit. Qu'est-ce qu'un « mutumin kirki » ?",
        "correctAnswer": "A person of good character",
        "options": [
          "A person of good character",
          "A market trader",
          "A drummer",
          "A farmer"
        ],
        "correctAnswerFr": "Une personne de bon caractère",
        "optionsFr": [
          "Une personne de bon caractère",
          "Un commerçant",
          "Un tambourineur",
          "Un fermier"
        ],
        "explain": "\"Mutumin kirki\" = a good, well-mannered person: the Hausa ideal. That is you now!",
        "explainFr": "« Mutumin kirki » = une personne bonne et bien élevée : l'idéal haoussa. C'est toi maintenant !",
        "talk": {
          "who": "elder",
          "line": "Kai mutumin kirki ne!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // >>> stage-2 (art/lessons/hausa_stage2.py)
  {
    "id": "ha-k2a-1",
    "stageId": "hausa-stage-2",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Barka da zuwa Gidan Sarki: welcome to the palace",
    "titleFr": "Barka da zuwa Gidan Sarki : bienvenue au palais",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2a1-q1",
        "type": "multiple-choice",
        "question": "Amina meets you at the palace gate. What does she say?",
        "questionFr": "Amina t'accueille à la porte du palais. Que dit-elle ?",
        "correctAnswer": "Welcome to the palace",
        "options": [
          "Welcome to the palace",
          "Goodbye, my friend",
          "Where is the market?",
          "Sit down"
        ],
        "correctAnswerFr": "Bienvenue au palais",
        "optionsFr": [
          "Bienvenue au palais",
          "Au revoir, mon ami",
          "Où est le marché ?",
          "Assieds-toi"
        ],
        "explain": "\"Barka da zuwa Gidan Sarki\" = welcome to the palace. Gidan Sarki = the house of the Sarki (emir): in Kano it is Gidan Rumfa.",
        "explainFr": "« Barka da zuwa Gidan Sarki » = bienvenue au palais. Gidan Sarki = la maison du Sarki (l'émir) : à Kano, c'est Gidan Rumfa.",
        "talk": {
          "who": "ada",
          "line": "Barka da zuwa Gidan Sarki!",
          "wave": true,
          "reply": "Na gode!"
        }
      },
      {
        "id": "ha-k2a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Fada\" mean?",
        "questionFr": "Que veut dire « Fada » ?",
        "correctAnswer": "Palace court",
        "options": [
          "May your life be long",
          "King, emir",
          "Palace court",
          "Welcome (to a guest)"
        ],
        "correctAnswerFr": "Cour du palais",
        "optionsFr": [
          "Longue vie à toi",
          "Roi, émir",
          "Cour du palais",
          "Bienvenue (à un invité)"
        ],
        "explain": "\"Fada\" = the emir's court, where people come to greet him and bring their cases.",
        "explainFr": "« Fada » = la cour de l'émir, où l'on vient le saluer et présenter ses affaires."
      },
      {
        "id": "ha-k2a1-q3",
        "type": "multiple-choice",
        "question": "What does \"Sarki\" mean?",
        "questionFr": "Que veut dire « Sarki » ?",
        "correctAnswer": "King, emir",
        "options": [
          "King, emir",
          "Welcome (to a guest)",
          "Guest, stranger",
          "Sit down"
        ],
        "correctAnswerFr": "Roi, émir",
        "optionsFr": [
          "Roi, émir",
          "Bienvenue (à un invité)",
          "Invité, étranger",
          "Assieds-toi"
        ],
        "explain": "\"Sarki\" = King, emir.",
        "explainFr": "« Sarki » = Roi, émir."
      },
      {
        "id": "ha-k2a1-q4",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Shigo. Zauna.\"",
        "questionFr": "Fais ce que dit Amina : « Shigo. Zauna. »",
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
        "explain": "Amina lets you in and asks you to sit: shigo = come in, zauna = sit.",
        "explainFr": "Amina te fait entrer et te demande de t'asseoir : shigo = entre, zauna = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Shigo. Zauna.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k2a1-q5",
        "type": "multiple-choice",
        "question": "What does \"Shigo\" mean?",
        "questionFr": "Que veut dire « Shigo » ?",
        "correctAnswer": "Come in",
        "options": [
          "Come in",
          "King, emir",
          "Palace court",
          "Welcome (to a guest)"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Entre",
          "Roi, émir",
          "Cour du palais",
          "Bienvenue (à un invité)"
        ],
        "explain": "\"Shigo\" = Come in.",
        "explainFr": "« Shigo » = Entre."
      },
      {
        "id": "ha-k2a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Zauna\" mean?",
        "questionFr": "Que veut dire « Zauna » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Come in",
          "Sit down",
          "Welcome (to a guest)",
          "King, emir"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Entre",
          "Assieds-toi",
          "Bienvenue (à un invité)",
          "Roi, émir"
        ],
        "explain": "\"Zauna\" = Sit down.",
        "explainFr": "« Zauna » = Assieds-toi."
      },
      {
        "id": "ha-k2a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Baƙo\" mean?",
        "questionFr": "Que veut dire « Baƙo » ?",
        "correctAnswer": "Guest, stranger",
        "options": [
          "King, emir",
          "Palace court",
          "Come in",
          "Guest, stranger"
        ],
        "correctAnswerFr": "Invité, étranger",
        "optionsFr": [
          "Roi, émir",
          "Cour du palais",
          "Entre",
          "Invité, étranger"
        ],
        "explain": "\"Baƙo\" = Guest, stranger.",
        "explainFr": "« Baƙo » = Invité, étranger."
      },
      {
        "id": "ha-k2a1-q8",
        "type": "multiple-choice",
        "question": "Who lives in the Gidan Sarki?",
        "questionFr": "Qui habite le Gidan Sarki ?",
        "correctAnswer": "The emir",
        "options": [
          "The emir",
          "The market women",
          "The school teacher",
          "Nobody"
        ],
        "correctAnswerFr": "L'émir",
        "optionsFr": [
          "L'émir",
          "Les commerçantes",
          "L'instituteur",
          "Personne"
        ]
      },
      {
        "id": "ha-k2a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Maraba\" mean?",
        "questionFr": "Que veut dire « Maraba » ?",
        "correctAnswer": "Welcome (to a guest)",
        "options": [
          "Welcome (to a guest)",
          "Palace court",
          "King, emir",
          "May your life be long"
        ],
        "correctAnswerFr": "Bienvenue (à un invité)",
        "optionsFr": [
          "Bienvenue (à un invité)",
          "Cour du palais",
          "Roi, émir",
          "Longue vie à toi"
        ],
        "explain": "\"Maraba\" = welcome: said to a guest who has arrived.",
        "explainFr": "« Maraba » = bienvenue : à un invité qui arrive."
      },
      {
        "id": "ha-k2a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Ranka ya daɗe\" mean?",
        "questionFr": "Que veut dire « Ranka ya daɗe » ?",
        "correctAnswer": "May your life be long",
        "options": [
          "Palace court",
          "King, emir",
          "May your life be long",
          "Come in"
        ],
        "correctAnswerFr": "Longue vie à toi",
        "optionsFr": [
          "Cour du palais",
          "Roi, émir",
          "Longue vie à toi",
          "Entre"
        ],
        "explain": "\"Ranka ya daɗe\" = may your life be long: how you greet an emir, a chief or an important man.",
        "explainFr": "« Ranka ya daɗe » = que ta vie soit longue : la salutation pour un émir, un chef ou un homme important."
      },
      {
        "id": "ha-k2a1-q11",
        "type": "multiple-choice",
        "question": "Malam Garba welcomes you to the fada. What do you answer?",
        "questionFr": "Malam Garba te reçoit à la fada. Que réponds-tu ?",
        "correctAnswer": "Na gode, ranka ya daɗe",
        "options": [
          "Na gode, ranka ya daɗe",
          "Sai an jima",
          "Ba komai",
          "Sai da safe"
        ],
        "explain": "At the palace, thank a man of rank with \"Na gode\" + \"ranka ya daɗe\" (may your life be long).",
        "explainFr": "Au palais, on remercie un homme de rang avec « Na gode » + « ranka ya daɗe » (longue vie à toi).",
        "talk": {
          "who": "elder",
          "line": "Maraba da baƙo!",
          "wave": true,
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2a1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, stranger\" in Hausa?",
        "questionFr": "Comment dit-on « Invité, étranger » en haoussa ?",
        "correctAnswer": "Baƙo",
        "options": [
          "Sarki",
          "Baƙo",
          "Zauna",
          "Shigo"
        ],
        "explain": "\"Baƙo\" = Guest, stranger.",
        "explainFr": "« Baƙo » = Invité, étranger."
      },
      {
        "id": "ha-k2a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Hausa?",
        "questionFr": "Comment dit-on « Assieds-toi » en haoussa ?",
        "correctAnswer": "Zauna",
        "options": [
          "Fada",
          "Ranka ya daɗe",
          "Maraba",
          "Zauna"
        ],
        "explain": "\"Zauna\" = Sit down.",
        "explainFr": "« Zauna » = Assieds-toi."
      },
      {
        "id": "ha-k2a1-q14",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Zo nan, ɗana.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Zo nan, ɗana. »",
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
        "explain": "Malam Garba calls you to him.",
        "explainFr": "Malam Garba t'appelle.",
        "act": {
          "scene": "obi",
          "line": "Zo nan, ɗana.",
          "npc": "elder",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-k2a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Come in\" in Hausa?",
        "questionFr": "Comment dit-on « Entre » en haoussa ?",
        "correctAnswer": "Shigo",
        "options": [
          "Shigo",
          "Baƙo",
          "Ranka ya daɗe",
          "Sarki"
        ],
        "explain": "\"Shigo\" = Come in.",
        "explainFr": "« Shigo » = Entre."
      },
      {
        "id": "ha-k2a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Palace court\" in Hausa?",
        "questionFr": "Comment dit-on « Cour du palais » en haoussa ?",
        "correctAnswer": "Fada",
        "options": [
          "Zauna",
          "Shigo",
          "Ranka ya daɗe",
          "Fada"
        ],
        "explain": "\"Fada\" = the emir's court, where people come to greet him and bring their cases.",
        "explainFr": "« Fada » = la cour de l'émir, où l'on vient le saluer et présenter ses affaires."
      },
      {
        "id": "ha-k2a1-q17",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Don Allah, kawo wa baƙo ruwa.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Don Allah, kawo wa baƙo ruwa. »",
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
        "explain": "Water for the guest: the first thing a Hausa host offers. \"Kawo wa baƙo\" = bring (to) the guest.",
        "explainFr": "De l'eau pour l'invité : la première chose qu'on offre. « Kawo wa baƙo » = apporte à l'invité.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, kawo wa baƙo ruwa.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome (to a guest)\" in Hausa?",
        "questionFr": "Comment dit-on « Bienvenue (à un invité) » en haoussa ?",
        "correctAnswer": "Maraba",
        "options": [
          "Baƙo",
          "Maraba",
          "Fada",
          "Shigo"
        ],
        "explain": "\"Maraba\" = welcome: said to a guest who has arrived.",
        "explainFr": "« Maraba » = bienvenue : à un invité qui arrive."
      },
      {
        "id": "ha-k2a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"May your life be long\" in Hausa?",
        "questionFr": "Comment dit-on « Longue vie à toi » en haoussa ?",
        "correctAnswer": "Ranka ya daɗe",
        "options": [
          "Ranka ya daɗe",
          "Fada",
          "Sarki",
          "Baƙo"
        ],
        "explain": "\"Ranka ya daɗe\" = may your life be long: how you greet an emir, a chief or an important man.",
        "explainFr": "« Ranka ya daɗe » = que ta vie soit longue : la salutation pour un émir, un chef ou un homme important."
      },
      {
        "id": "ha-k2a1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"King, emir\" in Hausa?",
        "questionFr": "Comment dit-on « Roi, émir » en haoussa ?",
        "correctAnswer": "Sarki",
        "options": [
          "Sarki",
          "Maraba",
          "Zauna",
          "Baƙo"
        ],
        "explain": "\"Sarki\" = King, emir.",
        "explainFr": "« Sarki » = Roi, émir."
      }
    ]
  },
  {
    "id": "ha-k2a-2",
    "stageId": "hausa-stage-2",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Don Allah da Na gode: please and thank you",
    "titleFr": "Don Allah da Na gode : s'il te plaît et merci",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2a2-q1",
        "type": "multiple-choice",
        "question": "What does \"Don Allah\" mean?",
        "questionFr": "Que veut dire « Don Allah » ?",
        "correctAnswer": "Please",
        "options": [
          "Give me",
          "Water",
          "Please",
          "Take it"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "Donne-moi",
          "Eau",
          "S'il te plaît",
          "Prends"
        ],
        "explain": "\"Don Allah\" = Please.",
        "explainFr": "« Don Allah » = S'il te plaît."
      },
      {
        "id": "ha-k2a2-q2",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Don Allah, kawo ruwa.\"",
        "questionFr": "Fais ce que dit Musa : « Don Allah, kawo ruwa. »",
        "correctAnswer": "Bring water",
        "options": [
          "Sit down",
          "Bring water",
          "Bring the kola",
          "Bring the yam"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Assieds-toi",
          "Apporte de l'eau",
          "Apporte la kola",
          "Apporte l'igname"
        ],
        "explain": "\"Kawo ruwa\" = bring water.",
        "explainFr": "« Kawo ruwa » = apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, kawo ruwa.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k2a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Na gode sosai\" mean?",
        "questionFr": "Que veut dire « Na gode sosai » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Please",
          "Yam",
          "Thank you very much",
          "Take it"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "S'il te plaît",
          "Igname",
          "Merci beaucoup",
          "Prends"
        ],
        "explain": "\"Sosai\" = very much, a lot.",
        "explainFr": "« Sosai » = beaucoup."
      },
      {
        "id": "ha-k2a2-q4",
        "type": "multiple-choice",
        "question": "What does \"Ba komai\" mean?",
        "questionFr": "Que veut dire « Ba komai » ?",
        "correctAnswer": "You're welcome",
        "options": [
          "Please",
          "Give me",
          "Yam",
          "You're welcome"
        ],
        "correctAnswerFr": "De rien",
        "optionsFr": [
          "S'il te plaît",
          "Donne-moi",
          "Igname",
          "De rien"
        ],
        "explain": "\"Ba komai\" = it is nothing: the answer to Na gode.",
        "explainFr": "« Ba komai » = ce n'est rien : la réponse à Na gode."
      },
      {
        "id": "ha-k2a2-q5",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Don Allah, kawo doya.\"",
        "questionFr": "Fais ce que dit Musa : « Don Allah, kawo doya. »",
        "correctAnswer": "Bring the yam",
        "options": [
          "Bring water",
          "Take the yam",
          "Bring the yam",
          "Dance"
        ],
        "correctAnswerFr": "Apporte l'igname",
        "optionsFr": [
          "Apporte de l'eau",
          "Prends l'igname",
          "Apporte l'igname",
          "Danse"
        ],
        "explain": "\"Doya\" = yam. Kawo = bring.",
        "explainFr": "« Doya » = igname. Kawo = apporter.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, kawo doya.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k2a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ba ni\" mean?",
        "questionFr": "Que veut dire « Ba ni » ?",
        "correctAnswer": "Give me",
        "options": [
          "Take it",
          "Yam",
          "Give me",
          "Thank you very much"
        ],
        "correctAnswerFr": "Donne-moi",
        "optionsFr": [
          "Prends",
          "Igname",
          "Donne-moi",
          "Merci beaucoup"
        ],
        "explain": "\"Ba ni\" = Give me.",
        "explainFr": "« Ba ni » = Donne-moi."
      },
      {
        "id": "ha-k2a2-q7",
        "type": "multiple-choice",
        "question": "What does \"Karɓa\" mean?",
        "questionFr": "Que veut dire « Karɓa » ?",
        "correctAnswer": "Take it",
        "options": [
          "Thank you very much",
          "Water",
          "Please",
          "Take it"
        ],
        "correctAnswerFr": "Prends",
        "optionsFr": [
          "Merci beaucoup",
          "Eau",
          "S'il te plaît",
          "Prends"
        ],
        "explain": "\"Karɓa\" = Take it.",
        "explainFr": "« Karɓa » = Prends."
      },
      {
        "id": "ha-k2a2-q8",
        "type": "multiple-choice",
        "question": "Musa thanks you: \"Na gode sosai!\" What do you answer?",
        "questionFr": "Musa te remercie : « Na gode sosai ! » Que réponds-tu ?",
        "correctAnswer": "Ba komai",
        "options": [
          "Ba komai",
          "Yi haƙuri",
          "Sai an jima",
          "Don Allah"
        ],
        "talk": {
          "who": "ugo",
          "line": "Na gode sosai!",
          "wave": true,
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2a2-q9",
        "type": "multiple-choice",
        "question": "What does \"Doya\" mean?",
        "questionFr": "Que veut dire « Doya » ?",
        "correctAnswer": "Yam",
        "options": [
          "Yam",
          "Give me",
          "Take it",
          "You're welcome"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Igname",
          "Donne-moi",
          "Prends",
          "De rien"
        ],
        "explain": "\"Doya\" = Yam.",
        "explainFr": "« Doya » = Igname."
      },
      {
        "id": "ha-k2a2-q10",
        "type": "multiple-choice",
        "question": "What does \"Ruwa\" mean?",
        "questionFr": "Que veut dire « Ruwa » ?",
        "correctAnswer": "Water",
        "options": [
          "Water",
          "Thank you very much",
          "Take it",
          "Yam"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Eau",
          "Merci beaucoup",
          "Prends",
          "Igname"
        ],
        "explain": "\"Ruwa\" = Water.",
        "explainFr": "« Ruwa » = Eau."
      },
      {
        "id": "ha-k2a2-q11",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Ga doya. Karɓa.\"",
        "questionFr": "Fais ce que dit Musa : « Ga doya. Karɓa. »",
        "correctAnswer": "Take the yam",
        "options": [
          "Bring water",
          "Take the yam",
          "Bring the yam",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Prends l'igname",
        "optionsFr": [
          "Apporte de l'eau",
          "Prends l'igname",
          "Apporte l'igname",
          "Ramasse le panier"
        ],
        "explain": "\"Ga\" = here is, \"karɓa\" = take (it is offered to you).",
        "explainFr": "« Ga » = voici, « karɓa » = prends (on te l'offre).",
        "act": {
          "scene": "obi",
          "line": "Ga doya. Karɓa.",
          "npc": "ugo",
          "start": {
            "held": [
              "yam"
            ]
          }
        }
      },
      {
        "id": "ha-k2a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Give me\" in Hausa?",
        "questionFr": "Comment dit-on « Donne-moi » en haoussa ?",
        "correctAnswer": "Ba ni",
        "options": [
          "Doya",
          "Ba ni",
          "Don Allah",
          "Ba komai"
        ],
        "explain": "\"Ba ni\" = Give me.",
        "explainFr": "« Ba ni » = Donne-moi."
      },
      {
        "id": "ha-k2a2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Hausa?",
        "questionFr": "Comment dit-on « Eau » en haoussa ?",
        "correctAnswer": "Ruwa",
        "options": [
          "Doya",
          "Karɓa",
          "Ba ni",
          "Ruwa"
        ],
        "explain": "\"Ruwa\" = Water.",
        "explainFr": "« Ruwa » = Eau."
      },
      {
        "id": "ha-k2a2-q14",
        "type": "multiple-choice",
        "question": "Which words make a request polite?",
        "questionFr": "Quels mots rendent une demande polie ?",
        "correctAnswer": "Don Allah",
        "options": [
          "Don Allah",
          "Yi haƙuri",
          "A'a",
          "Ee"
        ]
      },
      {
        "id": "ha-k2a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Hausa?",
        "questionFr": "Comment dit-on « Merci beaucoup » en haoussa ?",
        "correctAnswer": "Na gode sosai",
        "options": [
          "Karɓa",
          "Ruwa",
          "Na gode sosai",
          "Ba ni"
        ],
        "explain": "\"Sosai\" = very much, a lot.",
        "explainFr": "« Sosai » = beaucoup."
      },
      {
        "id": "ha-k2a2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Yam\" in Hausa?",
        "questionFr": "Comment dit-on « Igname » en haoussa ?",
        "correctAnswer": "Doya",
        "options": [
          "Don Allah",
          "Na gode sosai",
          "Ba ni",
          "Doya"
        ],
        "explain": "\"Doya\" = Yam.",
        "explainFr": "« Doya » = Igname."
      },
      {
        "id": "ha-k2a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Take it\" in Hausa?",
        "questionFr": "Comment dit-on « Prends » en haoussa ?",
        "correctAnswer": "Karɓa",
        "options": [
          "Na gode sosai",
          "Ba komai",
          "Karɓa",
          "Don Allah"
        ],
        "explain": "\"Karɓa\" = Take it.",
        "explainFr": "« Karɓa » = Prends."
      },
      {
        "id": "ha-k2a2-q18",
        "type": "type-answer",
        "question": "Answer Malam Garba's \"Na gode\": you are welcome.",
        "questionFr": "Réponds au « Na gode » de Malam Garba : de rien.",
        "correctAnswer": "Ba komai",
        "talk": {
          "who": "elder",
          "line": "Na gode, ɗana.",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2a2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"You're welcome\" in Hausa?",
        "questionFr": "Comment dit-on « De rien » en haoussa ?",
        "correctAnswer": "Ba komai",
        "options": [
          "Karɓa",
          "Ba komai",
          "Doya",
          "Ba ni"
        ],
        "explain": "\"Ba komai\" = it is nothing: the answer to Na gode.",
        "explainFr": "« Ba komai » = ce n'est rien : la réponse à Na gode."
      },
      {
        "id": "ha-k2a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Please\" in Hausa?",
        "questionFr": "Comment dit-on « S'il te plaît » en haoussa ?",
        "correctAnswer": "Don Allah",
        "options": [
          "Doya",
          "Ruwa",
          "Na gode sosai",
          "Don Allah"
        ],
        "explain": "\"Don Allah\" = Please.",
        "explainFr": "« Don Allah » = S'il te plaît."
      }
    ]
  },
  {
    "id": "ha-k2a-3",
    "stageId": "hausa-stage-2",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Sannu da Yi haƙuri: saying sorry",
    "titleFr": "Sannu da Yi haƙuri : dire pardon",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2a3-q1",
        "type": "multiple-choice",
        "question": "Amina trips and her basket falls. What do you say to her?",
        "questionFr": "Amina trébuche et son panier tombe. Que lui dis-tu ?",
        "correctAnswer": "Sannu",
        "options": [
          "Sannu",
          "Na gode",
          "Maraba",
          "Sai gobe"
        ],
        "explain": "\"Sannu\" is hello, AND \"sorry for your trouble\" to someone who fell, works hard or is ill.",
        "explainFr": "« Sannu » veut dire bonjour, ET « désolé pour toi » à quelqu'un qui tombe, travaille dur ou est malade.",
        "talk": {
          "who": "ada",
          "line": "Kwandona ya faɗi!",
          "reply": "Na gode!"
        }
      },
      {
        "id": "ha-k2a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Yi haƙuri\" mean?",
        "questionFr": "Que veut dire « Yi haƙuri » ?",
        "correctAnswer": "Sorry (my fault)",
        "options": [
          "Basket",
          "Sorry (my fault)",
          "Orange",
          "Fall"
        ],
        "correctAnswerFr": "Pardon (ma faute)",
        "optionsFr": [
          "Panier",
          "Pardon (ma faute)",
          "Orange",
          "Tomber"
        ],
        "explain": "\"Yi haƙuri\" = have patience: sorry when YOU did something wrong.",
        "explainFr": "« Yi haƙuri » = aie de la patience : pardon quand c'est TOI qui as mal fait."
      },
      {
        "id": "ha-k2a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Faɗi\" mean?",
        "questionFr": "Que veut dire « Faɗi » ?",
        "correctAnswer": "Fall",
        "options": [
          "Fall",
          "I am tired",
          "Sorry (my fault)",
          "Basket"
        ],
        "correctAnswerFr": "Tomber",
        "optionsFr": [
          "Tomber",
          "Je suis fatigué",
          "Pardon (ma faute)",
          "Panier"
        ],
        "explain": "\"Faɗi\" = Fall.",
        "explainFr": "« Faɗi » = Tomber."
      },
      {
        "id": "ha-k2a3-q4",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Don Allah, ɗauki kwandona.\"",
        "questionFr": "Fais ce que dit Amina : « Don Allah, ɗauki kwandona. »",
        "correctAnswer": "Pick up the basket",
        "options": [
          "Sit down",
          "Bring water",
          "Bring the kola",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Ramasse le panier",
        "optionsFr": [
          "Assieds-toi",
          "Apporte de l'eau",
          "Apporte la kola",
          "Ramasse le panier"
        ],
        "explain": "Help her: pick up the basket.",
        "explainFr": "Aide-la : ramasse le panier.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, ɗauki kwandona.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k2a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Kwando\" mean?",
        "questionFr": "Que veut dire « Kwando » ?",
        "correctAnswer": "Basket",
        "options": [
          "Basket",
          "Sorry (my fault)",
          "Foot, leg",
          "Fall"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Panier",
          "Pardon (ma faute)",
          "Pied, jambe",
          "Tomber"
        ],
        "explain": "\"Kwando\" = Basket.",
        "explainFr": "« Kwando » = Panier."
      },
      {
        "id": "ha-k2a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ƙafa\" mean?",
        "questionFr": "Que veut dire « Ƙafa » ?",
        "correctAnswer": "Foot, leg",
        "options": [
          "Basket",
          "Orange",
          "Fall",
          "Foot, leg"
        ],
        "correctAnswerFr": "Pied, jambe",
        "optionsFr": [
          "Panier",
          "Orange",
          "Tomber",
          "Pied, jambe"
        ],
        "explain": "\"Ƙafa\" = Foot, leg.",
        "explainFr": "« Ƙafa » = Pied, jambe."
      },
      {
        "id": "ha-k2a3-q7",
        "type": "multiple-choice",
        "question": "What does \"Lemu\" mean?",
        "questionFr": "Que veut dire « Lemu » ?",
        "correctAnswer": "Orange",
        "options": [
          "Foot, leg",
          "Basket",
          "Orange",
          "Sorry (my fault)"
        ],
        "correctAnswerFr": "Orange",
        "optionsFr": [
          "Pied, jambe",
          "Panier",
          "Orange",
          "Pardon (ma faute)"
        ],
        "explain": "\"Lemu\" = Orange.",
        "explainFr": "« Lemu » = Orange."
      },
      {
        "id": "ha-k2a3-q8",
        "type": "multiple-choice",
        "question": "You step on Malam Garba's foot. What do you say?",
        "questionFr": "Tu marches sur le pied de Malam Garba. Que dis-tu ?",
        "correctAnswer": "Yi haƙuri, Malam",
        "options": [
          "Yi haƙuri, Malam",
          "Sannu da zuwa",
          "Na gode",
          "Ba komai"
        ],
        "explain": "It was YOUR fault: \"Yi haƙuri\" (have patience, forgive me). \"Sannu\" is for someone else's trouble.",
        "explainFr": "C'est TA faute : « Yi haƙuri » (pardonne-moi). « Sannu » est pour le malheur des autres."
      },
      {
        "id": "ha-k2a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Na gaji\" mean?",
        "questionFr": "Que veut dire « Na gaji » ?",
        "correctAnswer": "I am tired",
        "options": [
          "Basket",
          "Orange",
          "I am tired",
          "Foot, leg"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Panier",
          "Orange",
          "Je suis fatigué",
          "Pied, jambe"
        ],
        "explain": "\"Na gaji\" = I got tired: I am tired.",
        "explainFr": "« Na gaji » = je me suis fatigué : je suis fatigué."
      },
      {
        "id": "ha-k2a3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry (my fault)\" in Hausa?",
        "questionFr": "Comment dit-on « Pardon (ma faute) » en haoussa ?",
        "correctAnswer": "Yi haƙuri",
        "options": [
          "Lemu",
          "Na gaji",
          "Yi haƙuri",
          "Faɗi"
        ],
        "explain": "\"Yi haƙuri\" = have patience: sorry when YOU did something wrong.",
        "explainFr": "« Yi haƙuri » = aie de la patience : pardon quand c'est TOI qui as mal fait."
      },
      {
        "id": "ha-k2a3-q11",
        "type": "multiple-choice",
        "question": "Malam Garba smiles and answers. What does he mean?",
        "questionFr": "Malam Garba sourit et répond. Que veut-il dire ?",
        "correctAnswer": "It's nothing",
        "options": [
          "It's nothing",
          "Go away",
          "Thank you",
          "Come here"
        ],
        "correctAnswerFr": "Ce n'est rien",
        "optionsFr": [
          "Ce n'est rien",
          "Va-t'en",
          "Merci",
          "Viens ici"
        ],
        "talk": {
          "who": "elder",
          "line": "Ba komai, ɗana.",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2a3-q12",
        "type": "type-answer",
        "question": "Type \"Basket\" in Hausa",
        "questionFr": "Écris « Panier » en haoussa",
        "correctAnswer": "Kwando",
        "explain": "\"Kwando\" = Basket.",
        "explainFr": "« Kwando » = Panier."
      },
      {
        "id": "ha-k2a3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Foot, leg\" in Hausa?",
        "questionFr": "Comment dit-on « Pied, jambe » en haoussa ?",
        "correctAnswer": "Ƙafa",
        "options": [
          "Faɗi",
          "Lemu",
          "Yi haƙuri",
          "Ƙafa"
        ],
        "explain": "\"Ƙafa\" = Foot, leg.",
        "explainFr": "« Ƙafa » = Pied, jambe."
      },
      {
        "id": "ha-k2a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Fall\" in Hausa?",
        "questionFr": "Comment dit-on « Tomber » en haoussa ?",
        "correctAnswer": "Faɗi",
        "options": [
          "Faɗi",
          "Lemu",
          "Kwando",
          "Na gaji"
        ],
        "explain": "\"Faɗi\" = Fall.",
        "explainFr": "« Faɗi » = Tomber."
      },
      {
        "id": "ha-k2a3-q15",
        "type": "multiple-choice",
        "question": "Musa comes back tired from the farm. What do you tell him?",
        "questionFr": "Musa rentre fatigué de la ferme. Que lui dis-tu ?",
        "correctAnswer": "Sannu da aiki!",
        "options": [
          "Sannu da aiki!",
          "Yi haƙuri!",
          "Ba komai!",
          "Sai an jima!"
        ],
        "explain": "\"Na gaji\" = I am tired. \"Sannu da aiki\" = well done for the work: kind words for a tired worker.",
        "explainFr": "« Na gaji » = je suis fatigué. « Sannu da aiki » = bravo pour le travail : des mots gentils pour qui est fatigué.",
        "talk": {
          "who": "ugo",
          "line": "Na dawo. Na gaji!",
          "reply": "Yauwa, na gode!"
        }
      },
      {
        "id": "ha-k2a3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Hausa?",
        "questionFr": "Comment dit-on « Je suis fatigué » en haoussa ?",
        "correctAnswer": "Na gaji",
        "options": [
          "Na gaji",
          "Yi haƙuri",
          "Kwando",
          "Ƙafa"
        ],
        "explain": "\"Na gaji\" = I got tired: I am tired.",
        "explainFr": "« Na gaji » = je me suis fatigué : je suis fatigué."
      },
      {
        "id": "ha-k2a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Hausa?",
        "questionFr": "Comment dit-on « Panier » en haoussa ?",
        "correctAnswer": "Kwando",
        "options": [
          "Kwando",
          "Lemu",
          "Yi haƙuri",
          "Faɗi"
        ],
        "explain": "\"Kwando\" = Basket.",
        "explainFr": "« Kwando » = Panier."
      },
      {
        "id": "ha-k2a3-q18",
        "type": "type-answer",
        "question": "Type \"Sorry (my fault)\" in Hausa",
        "questionFr": "Écris « Pardon (ma faute) » en haoussa",
        "correctAnswer": "Yi haƙuri",
        "explain": "\"Yi haƙuri\" = have patience: sorry when YOU did something wrong.",
        "explainFr": "« Yi haƙuri » = aie de la patience : pardon quand c'est TOI qui as mal fait."
      },
      {
        "id": "ha-k2a3-q19",
        "type": "type-answer",
        "question": "Type \"Fall\" in Hausa",
        "questionFr": "Écris « Tomber » en haoussa",
        "correctAnswer": "Faɗi",
        "explain": "\"Faɗi\" = Fall.",
        "explainFr": "« Faɗi » = Tomber."
      },
      {
        "id": "ha-k2a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Orange\" in Hausa?",
        "questionFr": "Comment dit-on « Orange » en haoussa ?",
        "correctAnswer": "Lemu",
        "options": [
          "Lemu",
          "Ƙafa",
          "Yi haƙuri",
          "Faɗi"
        ],
        "explain": "\"Lemu\" = Orange.",
        "explainFr": "« Lemu » = Orange."
      }
    ]
  },
  {
    "id": "ha-k2a-4",
    "stageId": "hausa-stage-2",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Kalangun Sani: Sani's drum",
    "titleFr": "Kalangun Sani : le tambour de Sani",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2a4-q1",
        "type": "multiple-choice",
        "question": "Sani arrives with his kalangu. What does he say?",
        "questionFr": "Sani arrive avec son kalangu. Que dit-il ?",
        "correctAnswer": "Let's dance!",
        "options": [
          "Let's dance!",
          "Let's eat!",
          "Let's sleep!",
          "Let's go home!"
        ],
        "correctAnswerFr": "Dansons !",
        "optionsFr": [
          "Dansons !",
          "Mangeons !",
          "Dormons !",
          "Rentrons !"
        ],
        "explain": "\"Mu yi rawa\" = let us dance. His kalangu is a talking drum: it copies the high and low tones of Hausa words.",
        "explainFr": "« Mu yi rawa » = dansons. Son kalangu est un tambour parlant : il imite les tons hauts et bas du haoussa.",
        "talk": {
          "who": "obinna",
          "line": "Mu yi rawa!",
          "wave": true,
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2a4-q2",
        "type": "multiple-choice",
        "question": "What does \"Ganga\" mean?",
        "questionFr": "Que veut dire « Ganga » ?",
        "correctAnswer": "Drum",
        "options": [
          "Talking drum",
          "Stand up",
          "Stop, wait",
          "Drum"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "Tambour parlant",
          "Lève-toi",
          "Arrête, attends",
          "Tambour"
        ],
        "explain": "\"Ganga\" = Drum.",
        "explainFr": "« Ganga » = Tambour."
      },
      {
        "id": "ha-k2a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Kalangu\" mean?",
        "questionFr": "Que veut dire « Kalangu » ?",
        "correctAnswer": "Talking drum",
        "options": [
          "Together",
          "Drumming, music",
          "Stand up",
          "Talking drum"
        ],
        "correctAnswerFr": "Tambour parlant",
        "optionsFr": [
          "Ensemble",
          "Musique, rythme",
          "Lève-toi",
          "Tambour parlant"
        ],
        "explain": "\"Kalangu\" = the hourglass talking drum: squeezing its strings changes the note.",
        "explainFr": "« Kalangu » = le tambour d'aisselle en sablier : serrer les cordes change la note."
      },
      {
        "id": "ha-k2a4-q4",
        "type": "multiple-choice",
        "question": "Do what Sani says: \"Tashi!\"",
        "questionFr": "Fais ce que dit Sani : « Tashi! »",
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
        "explain": "\"Tashi\" = stand up.",
        "explainFr": "« Tashi » = lève-toi.",
        "act": {
          "scene": "obi",
          "line": "Tashi!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-k2a4-q5",
        "type": "multiple-choice",
        "question": "What does \"Rawa\" mean?",
        "questionFr": "Que veut dire « Rawa » ?",
        "correctAnswer": "Dance",
        "options": [
          "Talking drum",
          "Drumming, music",
          "Together",
          "Dance"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Tambour parlant",
          "Musique, rythme",
          "Ensemble",
          "Danse"
        ],
        "explain": "\"Rawa\" = Dance.",
        "explainFr": "« Rawa » = Danse."
      },
      {
        "id": "ha-k2a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Kiɗa\" mean?",
        "questionFr": "Que veut dire « Kiɗa » ?",
        "correctAnswer": "Drumming, music",
        "options": [
          "Drumming, music",
          "Together",
          "Stand up",
          "Stop, wait"
        ],
        "correctAnswerFr": "Musique, rythme",
        "optionsFr": [
          "Musique, rythme",
          "Ensemble",
          "Lève-toi",
          "Arrête, attends"
        ],
        "explain": "\"Kiɗa\" = Drumming, music.",
        "explainFr": "« Kiɗa » = Musique, rythme."
      },
      {
        "id": "ha-k2a4-q7",
        "type": "multiple-choice",
        "question": "Do what Sani says: \"Zo nan!\"",
        "questionFr": "Fais ce que dit Sani : « Zo nan! »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Come here",
          "Bring the kola",
          "Go right"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte la kola",
          "Va à droite"
        ],
        "explain": "\"Zo nan\" = come here.",
        "explainFr": "« Zo nan » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Zo nan!",
          "npc": "obinna"
        }
      },
      {
        "id": "ha-k2a4-q8",
        "type": "multiple-choice",
        "question": "What does \"Tsaya\" mean?",
        "questionFr": "Que veut dire « Tsaya » ?",
        "correctAnswer": "Stop, wait",
        "options": [
          "Drumming, music",
          "Stop, wait",
          "Drum",
          "Talking drum"
        ],
        "correctAnswerFr": "Arrête, attends",
        "optionsFr": [
          "Musique, rythme",
          "Arrête, attends",
          "Tambour",
          "Tambour parlant"
        ],
        "explain": "\"Tsaya\" = Stop, wait.",
        "explainFr": "« Tsaya » = Arrête, attends."
      },
      {
        "id": "ha-k2a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Tashi\" mean?",
        "questionFr": "Que veut dire « Tashi » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Stand up",
          "Dance",
          "Drum",
          "Together"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Lève-toi",
          "Danse",
          "Tambour",
          "Ensemble"
        ],
        "explain": "\"Tashi\" = Stand up.",
        "explainFr": "« Tashi » = Lève-toi."
      },
      {
        "id": "ha-k2a4-q10",
        "type": "multiple-choice",
        "question": "Do what Sani says: \"Yi dama!\"",
        "questionFr": "Fais ce que dit Sani : « Yi dama! »",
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
        "explain": "\"Yi dama\" = go (to the) right.",
        "explainFr": "« Yi dama » = va à droite.",
        "act": {
          "scene": "obi",
          "line": "Yi dama!",
          "npc": "obinna"
        }
      },
      {
        "id": "ha-k2a4-q11",
        "type": "multiple-choice",
        "question": "What does \"Tare\" mean?",
        "questionFr": "Que veut dire « Tare » ?",
        "correctAnswer": "Together",
        "options": [
          "Dance",
          "Drum",
          "Drumming, music",
          "Together"
        ],
        "correctAnswerFr": "Ensemble",
        "optionsFr": [
          "Danse",
          "Tambour",
          "Musique, rythme",
          "Ensemble"
        ],
        "explain": "\"Tare\" = Together.",
        "explainFr": "« Tare » = Ensemble."
      },
      {
        "id": "ha-k2a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Dance\" in Hausa?",
        "questionFr": "Comment dit-on « Danse » en haoussa ?",
        "correctAnswer": "Rawa",
        "options": [
          "Tashi",
          "Tsaya",
          "Rawa",
          "Ganga"
        ],
        "explain": "\"Rawa\" = Dance.",
        "explainFr": "« Rawa » = Danse."
      },
      {
        "id": "ha-k2a4-q13",
        "type": "multiple-choice",
        "question": "Do what Sani says: \"Yi hagu!\"",
        "questionFr": "Fais ce que dit Sani : « Yi hagu! »",
        "correctAnswer": "Go left",
        "options": [
          "Sit down",
          "Bring the kola",
          "Go left",
          "Go right"
        ],
        "correctAnswerFr": "Va à gauche",
        "optionsFr": [
          "Assieds-toi",
          "Apporte la kola",
          "Va à gauche",
          "Va à droite"
        ],
        "explain": "\"Yi hagu\" = go (to the) left.",
        "explainFr": "« Yi hagu » = va à gauche.",
        "act": {
          "scene": "obi",
          "line": "Yi hagu!",
          "npc": "obinna"
        }
      },
      {
        "id": "ha-k2a4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Stop, wait\" in Hausa?",
        "questionFr": "Comment dit-on « Arrête, attends » en haoussa ?",
        "correctAnswer": "Tsaya",
        "options": [
          "Tashi",
          "Kalangu",
          "Rawa",
          "Tsaya"
        ],
        "explain": "\"Tsaya\" = Stop, wait.",
        "explainFr": "« Tsaya » = Arrête, attends."
      },
      {
        "id": "ha-k2a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Hausa?",
        "questionFr": "Comment dit-on « Lève-toi » en haoussa ?",
        "correctAnswer": "Tashi",
        "options": [
          "Kiɗa",
          "Tsaya",
          "Tashi",
          "Ganga"
        ],
        "explain": "\"Tashi\" = Stand up.",
        "explainFr": "« Tashi » = Lève-toi."
      },
      {
        "id": "ha-k2a4-q16",
        "type": "multiple-choice",
        "question": "Do what Sani says: \"Yi rawa!\"",
        "questionFr": "Fais ce que dit Sani : « Yi rawa! »",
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
        "explain": "\"Yi rawa\" = dance!",
        "explainFr": "« Yi rawa » = danse !",
        "act": {
          "scene": "obi",
          "line": "Yi rawa!",
          "npc": "obinna"
        }
      },
      {
        "id": "ha-k2a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Drumming, music\" in Hausa?",
        "questionFr": "Comment dit-on « Musique, rythme » en haoussa ?",
        "correctAnswer": "Kiɗa",
        "options": [
          "Tare",
          "Kalangu",
          "Rawa",
          "Kiɗa"
        ],
        "explain": "\"Kiɗa\" = Drumming, music.",
        "explainFr": "« Kiɗa » = Musique, rythme."
      },
      {
        "id": "ha-k2a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Drum\" in Hausa?",
        "questionFr": "Comment dit-on « Tambour » en haoussa ?",
        "correctAnswer": "Ganga",
        "options": [
          "Kalangu",
          "Tare",
          "Ganga",
          "Tsaya"
        ],
        "explain": "\"Ganga\" = Drum.",
        "explainFr": "« Ganga » = Tambour."
      },
      {
        "id": "ha-k2a4-q19",
        "type": "multiple-choice",
        "question": "Do what Sani says: \"Madalla! Zauna yanzu.\"",
        "questionFr": "Fais ce que dit Sani : « Madalla! Zauna yanzu. »",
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
        "explain": "\"Yanzu\" = now.",
        "explainFr": "« Yanzu » = maintenant.",
        "act": {
          "scene": "obi",
          "line": "Madalla! Zauna yanzu.",
          "npc": "obinna"
        }
      },
      {
        "id": "ha-k2a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Talking drum\" in Hausa?",
        "questionFr": "Comment dit-on « Tambour parlant » en haoussa ?",
        "correctAnswer": "Kalangu",
        "options": [
          "Rawa",
          "Kiɗa",
          "Kalangu",
          "Ganga"
        ],
        "explain": "\"Kalangu\" = the hourglass talking drum: squeezing its strings changes the note.",
        "explainFr": "« Kalangu » = le tambour d'aisselle en sablier : serrer les cordes change la note."
      }
    ]
  },
  {
    "id": "ha-k2a-5",
    "stageId": "hausa-stage-2",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the palace chest",
    "titleFr": "Révision : le coffre du palais",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2a5-q1",
        "type": "type-answer",
        "question": "Type \"Basket\" in Hausa",
        "questionFr": "Écris « Panier » en haoussa",
        "correctAnswer": "Kwando",
        "explain": "\"Kwando\" = Basket.",
        "explainFr": "« Kwando » = Panier."
      },
      {
        "id": "ha-k2a5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Please\" in Hausa?",
        "questionFr": "Comment dit-on « S'il te plaît » en haoussa ?",
        "correctAnswer": "Don Allah",
        "options": [
          "Doya",
          "Ruwa",
          "Na gode sosai",
          "Don Allah"
        ],
        "explain": "\"Don Allah\" = Please.",
        "explainFr": "« Don Allah » = S'il te plaît."
      },
      {
        "id": "ha-k2a5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, stranger\" in Hausa?",
        "questionFr": "Comment dit-on « Invité, étranger » en haoussa ?",
        "correctAnswer": "Baƙo",
        "options": [
          "Sarki",
          "Baƙo",
          "Zauna",
          "Shigo"
        ],
        "explain": "\"Baƙo\" = Guest, stranger.",
        "explainFr": "« Baƙo » = Invité, étranger."
      },
      {
        "id": "ha-k2a5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Stop, wait\" in Hausa?",
        "questionFr": "Comment dit-on « Arrête, attends » en haoussa ?",
        "correctAnswer": "Tsaya",
        "options": [
          "Tashi",
          "Kalangu",
          "Rawa",
          "Tsaya"
        ],
        "explain": "\"Tsaya\" = Stop, wait.",
        "explainFr": "« Tsaya » = Arrête, attends."
      },
      {
        "id": "ha-k2a5-q5",
        "type": "multiple-choice",
        "question": "What does \"Ganga\" mean?",
        "questionFr": "Que veut dire « Ganga » ?",
        "correctAnswer": "Drum",
        "options": [
          "Talking drum",
          "Stand up",
          "Stop, wait",
          "Drum"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "Tambour parlant",
          "Lève-toi",
          "Arrête, attends",
          "Tambour"
        ],
        "explain": "\"Ganga\" = Drum.",
        "explainFr": "« Ganga » = Tambour."
      },
      {
        "id": "ha-k2a5-q6",
        "type": "type-answer",
        "question": "Type \"Fall\" in Hausa",
        "questionFr": "Écris « Tomber » en haoussa",
        "correctAnswer": "Faɗi",
        "explain": "\"Faɗi\" = Fall.",
        "explainFr": "« Faɗi » = Tomber."
      },
      {
        "id": "ha-k2a5-q7",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Don Allah, ɗauki kwandona.\"",
        "questionFr": "Fais ce que dit Amina : « Don Allah, ɗauki kwandona. »",
        "correctAnswer": "Pick up the basket",
        "options": [
          "Sit down",
          "Bring water",
          "Bring the kola",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Ramasse le panier",
        "optionsFr": [
          "Assieds-toi",
          "Apporte de l'eau",
          "Apporte la kola",
          "Ramasse le panier"
        ],
        "explain": "Help her: pick up the basket.",
        "explainFr": "Aide-la : ramasse le panier.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, ɗauki kwandona.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k2a5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Hausa?",
        "questionFr": "Comment dit-on « Eau » en haoussa ?",
        "correctAnswer": "Ruwa",
        "options": [
          "Doya",
          "Karɓa",
          "Ba ni",
          "Ruwa"
        ],
        "explain": "\"Ruwa\" = Water.",
        "explainFr": "« Ruwa » = Eau."
      },
      {
        "id": "ha-k2a5-q9",
        "type": "multiple-choice",
        "question": "What does \"Lemu\" mean?",
        "questionFr": "Que veut dire « Lemu » ?",
        "correctAnswer": "Orange",
        "options": [
          "Foot, leg",
          "Basket",
          "Orange",
          "Sorry (my fault)"
        ],
        "correctAnswerFr": "Orange",
        "optionsFr": [
          "Pied, jambe",
          "Panier",
          "Orange",
          "Pardon (ma faute)"
        ],
        "explain": "\"Lemu\" = Orange.",
        "explainFr": "« Lemu » = Orange."
      },
      {
        "id": "ha-k2a5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Hausa?",
        "questionFr": "Comment dit-on « Lève-toi » en haoussa ?",
        "correctAnswer": "Tashi",
        "options": [
          "Kiɗa",
          "Tsaya",
          "Tashi",
          "Ganga"
        ],
        "explain": "\"Tashi\" = Stand up.",
        "explainFr": "« Tashi » = Lève-toi."
      },
      {
        "id": "ha-k2a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Orange\" in Hausa?",
        "questionFr": "Comment dit-on « Orange » en haoussa ?",
        "correctAnswer": "Lemu",
        "options": [
          "Lemu",
          "Ƙafa",
          "Yi haƙuri",
          "Faɗi"
        ],
        "explain": "\"Lemu\" = Orange.",
        "explainFr": "« Lemu » = Orange."
      },
      {
        "id": "ha-k2a5-q12",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Don Allah, kawo doya.\"",
        "questionFr": "Fais ce que dit Musa : « Don Allah, kawo doya. »",
        "correctAnswer": "Bring the yam",
        "options": [
          "Bring water",
          "Take the yam",
          "Bring the yam",
          "Dance"
        ],
        "correctAnswerFr": "Apporte l'igname",
        "optionsFr": [
          "Apporte de l'eau",
          "Prends l'igname",
          "Apporte l'igname",
          "Danse"
        ],
        "explain": "\"Doya\" = yam. Kawo = bring.",
        "explainFr": "« Doya » = igname. Kawo = apporter.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, kawo doya.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k2a5-q13",
        "type": "multiple-choice",
        "question": "What does \"Ba komai\" mean?",
        "questionFr": "Que veut dire « Ba komai » ?",
        "correctAnswer": "You're welcome",
        "options": [
          "Please",
          "Give me",
          "Yam",
          "You're welcome"
        ],
        "correctAnswerFr": "De rien",
        "optionsFr": [
          "S'il te plaît",
          "Donne-moi",
          "Igname",
          "De rien"
        ],
        "explain": "\"Ba komai\" = it is nothing: the answer to Na gode.",
        "explainFr": "« Ba komai » = ce n'est rien : la réponse à Na gode."
      },
      {
        "id": "ha-k2a5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"May your life be long\" in Hausa?",
        "questionFr": "Comment dit-on « Longue vie à toi » en haoussa ?",
        "correctAnswer": "Ranka ya daɗe",
        "options": [
          "Ranka ya daɗe",
          "Fada",
          "Sarki",
          "Baƙo"
        ],
        "explain": "\"Ranka ya daɗe\" = may your life be long: how you greet an emir, a chief or an important man.",
        "explainFr": "« Ranka ya daɗe » = que ta vie soit longue : la salutation pour un émir, un chef ou un homme important."
      },
      {
        "id": "ha-k2a5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Yam\" in Hausa?",
        "questionFr": "Comment dit-on « Igname » en haoussa ?",
        "correctAnswer": "Doya",
        "options": [
          "Don Allah",
          "Na gode sosai",
          "Ba ni",
          "Doya"
        ],
        "explain": "\"Doya\" = Yam.",
        "explainFr": "« Doya » = Igname."
      },
      {
        "id": "ha-k2a5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Drumming, music\" in Hausa?",
        "questionFr": "Comment dit-on « Musique, rythme » en haoussa ?",
        "correctAnswer": "Kiɗa",
        "options": [
          "Tare",
          "Kalangu",
          "Rawa",
          "Kiɗa"
        ],
        "explain": "\"Kiɗa\" = Drumming, music.",
        "explainFr": "« Kiɗa » = Musique, rythme."
      },
      {
        "id": "ha-k2a5-q17",
        "type": "multiple-choice",
        "question": "Do what Sani says: \"Yi hagu!\"",
        "questionFr": "Fais ce que dit Sani : « Yi hagu! »",
        "correctAnswer": "Go left",
        "options": [
          "Sit down",
          "Bring the kola",
          "Go left",
          "Go right"
        ],
        "correctAnswerFr": "Va à gauche",
        "optionsFr": [
          "Assieds-toi",
          "Apporte la kola",
          "Va à gauche",
          "Va à droite"
        ],
        "explain": "\"Yi hagu\" = go (to the) left.",
        "explainFr": "« Yi hagu » = va à gauche.",
        "act": {
          "scene": "obi",
          "line": "Yi hagu!",
          "npc": "obinna"
        }
      },
      {
        "id": "ha-k2a5-q18",
        "type": "multiple-choice",
        "question": "What does \"Zauna\" mean?",
        "questionFr": "Que veut dire « Zauna » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Come in",
          "Sit down",
          "Welcome (to a guest)",
          "King, emir"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Entre",
          "Assieds-toi",
          "Bienvenue (à un invité)",
          "Roi, émir"
        ],
        "explain": "\"Zauna\" = Sit down.",
        "explainFr": "« Zauna » = Assieds-toi."
      },
      {
        "id": "ha-k2a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Hausa?",
        "questionFr": "Comment dit-on « Assieds-toi » en haoussa ?",
        "correctAnswer": "Zauna",
        "options": [
          "Fada",
          "Ranka ya daɗe",
          "Maraba",
          "Zauna"
        ],
        "explain": "\"Zauna\" = Sit down.",
        "explainFr": "« Zauna » = Assieds-toi."
      },
      {
        "id": "ha-k2a5-q20",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Don Allah, kawo wa baƙo ruwa.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Don Allah, kawo wa baƙo ruwa. »",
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
        "explain": "Water for the guest: the first thing a Hausa host offers. \"Kawo wa baƙo\" = bring (to) the guest.",
        "explainFr": "De l'eau pour l'invité : la première chose qu'on offre. « Kawo wa baƙo » = apporte à l'invité.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, kawo wa baƙo ruwa.",
          "npc": "elder"
        }
      }
    ]
  },
  {
    "id": "ha-k2a-6",
    "stageId": "hausa-stage-2",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Goro: the kola nut",
    "titleFr": "Goro : la noix de kola",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2a6-q1",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Don Allah, kawo goro.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Don Allah, kawo goro. »",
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
        "explain": "Malam Garba asks for the kola.",
        "explainFr": "Malam Garba demande la kola.",
        "act": {
          "scene": "obi",
          "line": "Don Allah, kawo goro.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2a6-q2",
        "type": "multiple-choice",
        "question": "What does \"Goro\" mean?",
        "questionFr": "Que veut dire « Goro » ?",
        "correctAnswer": "Kola nut",
        "options": [
          "Amen",
          "Elder",
          "Kola nut",
          "Blessing"
        ],
        "correctAnswerFr": "Noix de kola",
        "optionsFr": [
          "Amen",
          "Ancien",
          "Noix de kola",
          "Bénédiction"
        ],
        "explain": "\"Goro\" = kola nut: given as a gift of welcome and respect, at weddings and naming days too.",
        "explainFr": "« Goro » = noix de kola : un cadeau de bienvenue et de respect, aussi aux mariages et aux baptêmes."
      },
      {
        "id": "ha-k2a6-q3",
        "type": "multiple-choice",
        "question": "What does \"Raba\" mean?",
        "questionFr": "Que veut dire « Raba » ?",
        "correctAnswer": "Share",
        "options": [
          "Amen",
          "Elder",
          "Share",
          "Kola nut"
        ],
        "correctAnswerFr": "Partager",
        "optionsFr": [
          "Amen",
          "Ancien",
          "Partager",
          "Noix de kola"
        ],
        "explain": "\"Raba\" = Share.",
        "explainFr": "« Raba » = Partager."
      },
      {
        "id": "ha-k2a6-q4",
        "type": "multiple-choice",
        "question": "Why does Malam Garba give kola to his guests?",
        "questionFr": "Pourquoi Malam Garba donne-t-il de la kola à ses invités ?",
        "correctAnswer": "To welcome them",
        "options": [
          "To welcome them",
          "To sell it",
          "To plant it",
          "To throw it away"
        ],
        "correctAnswerFr": "Pour les accueillir",
        "optionsFr": [
          "Pour les accueillir",
          "Pour la vendre",
          "Pour la planter",
          "Pour la jeter"
        ]
      },
      {
        "id": "ha-k2a6-q5",
        "type": "multiple-choice",
        "question": "What does \"Addu'a\" mean?",
        "questionFr": "Que veut dire « Addu'a » ?",
        "correctAnswer": "Prayer",
        "options": [
          "Prayer",
          "Amen",
          "Blessing",
          "Elder"
        ],
        "correctAnswerFr": "Prière",
        "optionsFr": [
          "Prière",
          "Amen",
          "Bénédiction",
          "Ancien"
        ],
        "explain": "\"Addu'a\" = Prayer.",
        "explainFr": "« Addu'a » = Prière."
      },
      {
        "id": "ha-k2a6-q6",
        "type": "multiple-choice",
        "question": "What does \"Amin\" mean?",
        "questionFr": "Que veut dire « Amin » ?",
        "correctAnswer": "Amen",
        "options": [
          "Elder",
          "Amen",
          "Kola nut",
          "Blessing"
        ],
        "correctAnswerFr": "Amen",
        "optionsFr": [
          "Ancien",
          "Amen",
          "Noix de kola",
          "Bénédiction"
        ],
        "explain": "\"Amin\" answers a prayer or a blessing: so be it.",
        "explainFr": "« Amin » répond à une prière ou une bénédiction : ainsi soit-il."
      },
      {
        "id": "ha-k2a6-q7",
        "type": "multiple-choice",
        "question": "Malam Garba prays: \"Allah ya ba mu lafiya.\" What do you answer?",
        "questionFr": "Malam Garba prie : « Allah ya ba mu lafiya. » Que réponds-tu ?",
        "correctAnswer": "Amin!",
        "options": [
          "Amin!",
          "A'a!",
          "Yi haƙuri!",
          "Sai an jima!"
        ],
        "explain": "\"Allah ya ba mu lafiya\" = may God give us health. You answer \"Amin!\" = so be it.",
        "explainFr": "« Allah ya ba mu lafiya » = que Dieu nous donne la santé. On répond « Amin ! » = ainsi soit-il.",
        "talk": {
          "who": "elder",
          "line": "Allah ya ba mu lafiya.",
          "reply": "Amin!"
        }
      },
      {
        "id": "ha-k2a6-q8",
        "type": "multiple-choice",
        "question": "What does \"Albarka\" mean?",
        "questionFr": "Que veut dire « Albarka » ?",
        "correctAnswer": "Blessing",
        "options": [
          "Share",
          "Blessing",
          "Elder",
          "Amen"
        ],
        "correctAnswerFr": "Bénédiction",
        "optionsFr": [
          "Partager",
          "Bénédiction",
          "Ancien",
          "Amen"
        ],
        "explain": "\"Albarka\" = Blessing.",
        "explainFr": "« Albarka » = Bénédiction."
      },
      {
        "id": "ha-k2a6-q9",
        "type": "multiple-choice",
        "question": "What does \"Dattijo\" mean?",
        "questionFr": "Que veut dire « Dattijo » ?",
        "correctAnswer": "Elder",
        "options": [
          "Amen",
          "Prayer",
          "Share",
          "Elder"
        ],
        "correctAnswerFr": "Ancien",
        "optionsFr": [
          "Amen",
          "Prière",
          "Partager",
          "Ancien"
        ],
        "explain": "\"Dattijo\" = Elder.",
        "explainFr": "« Dattijo » = Ancien."
      },
      {
        "id": "ha-k2a6-q10",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Zauna, mu raba goro.\"",
        "questionFr": "Fais ce que dit Amina : « Zauna, mu raba goro. »",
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
        "explain": "\"Mu raba goro\" = let us share the kola.",
        "explainFr": "« Mu raba goro » = partageons la kola.",
        "act": {
          "scene": "obi",
          "line": "Zauna, mu raba goro.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k2a6-q11",
        "type": "type-answer",
        "question": "Type \"Kola nut\" in Hausa",
        "questionFr": "Écris « Noix de kola » en haoussa",
        "correctAnswer": "Goro",
        "explain": "\"Goro\" = kola nut: given as a gift of welcome and respect, at weddings and naming days too.",
        "explainFr": "« Goro » = noix de kola : un cadeau de bienvenue et de respect, aussi aux mariages et aux baptêmes."
      },
      {
        "id": "ha-k2a6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Prayer\" in Hausa?",
        "questionFr": "Comment dit-on « Prière » en haoussa ?",
        "correctAnswer": "Addu'a",
        "options": [
          "Amin",
          "Dattijo",
          "Addu'a",
          "Albarka"
        ],
        "explain": "\"Addu'a\" = Prayer.",
        "explainFr": "« Addu'a » = Prière."
      },
      {
        "id": "ha-k2a6-q13",
        "type": "multiple-choice",
        "question": "At a Hausa wedding the families share goro. What does it show?",
        "questionFr": "À un mariage haoussa, les familles partagent le goro. Que montre-t-il ?",
        "correctAnswer": "Respect and friendship",
        "options": [
          "Respect and friendship",
          "That it is time to sleep",
          "That the food is ready",
          "Anger"
        ],
        "correctAnswerFr": "Le respect et l'amitié",
        "optionsFr": [
          "Le respect et l'amitié",
          "Qu'il est l'heure de dormir",
          "Que le repas est prêt",
          "La colère"
        ],
        "explain": "Kola (goro) goes with greetings, weddings and naming days: a small gift that says respect.",
        "explainFr": "La kola (goro) accompagne salutations, mariages et baptêmes : un petit cadeau qui dit le respect."
      },
      {
        "id": "ha-k2a6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Kola nut\" in Hausa?",
        "questionFr": "Comment dit-on « Noix de kola » en haoussa ?",
        "correctAnswer": "Goro",
        "options": [
          "Amin",
          "Dattijo",
          "Goro",
          "Raba"
        ],
        "explain": "\"Goro\" = kola nut: given as a gift of welcome and respect, at weddings and naming days too.",
        "explainFr": "« Goro » = noix de kola : un cadeau de bienvenue et de respect, aussi aux mariages et aux baptêmes."
      },
      {
        "id": "ha-k2a6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Elder\" in Hausa?",
        "questionFr": "Comment dit-on « Ancien » en haoussa ?",
        "correctAnswer": "Dattijo",
        "options": [
          "Albarka",
          "Goro",
          "Dattijo",
          "Raba"
        ],
        "explain": "\"Dattijo\" = Elder.",
        "explainFr": "« Dattijo » = Ancien."
      },
      {
        "id": "ha-k2a6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Blessing\" in Hausa?",
        "questionFr": "Comment dit-on « Bénédiction » en haoussa ?",
        "correctAnswer": "Albarka",
        "options": [
          "Albarka",
          "Addu'a",
          "Dattijo",
          "Goro"
        ],
        "explain": "\"Albarka\" = Blessing.",
        "explainFr": "« Albarka » = Bénédiction."
      },
      {
        "id": "ha-k2a6-q17",
        "type": "type-answer",
        "question": "Malam Garba blesses you. Answer him: amen.",
        "questionFr": "Malam Garba te bénit. Réponds-lui : amen.",
        "correctAnswer": "Amin",
        "explain": "\"Allah ya sa albarka\" = may God put a blessing (on it).",
        "explainFr": "« Allah ya sa albarka » = que Dieu y mette sa bénédiction.",
        "talk": {
          "who": "elder",
          "line": "Allah ya sa albarka.",
          "reply": "Amin!"
        }
      },
      {
        "id": "ha-k2a6-q18",
        "type": "type-answer",
        "question": "Type \"Share\" in Hausa",
        "questionFr": "Écris « Partager » en haoussa",
        "correctAnswer": "Raba",
        "explain": "\"Raba\" = Share.",
        "explainFr": "« Raba » = Partager."
      },
      {
        "id": "ha-k2a6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Amen\" in Hausa?",
        "questionFr": "Comment dit-on « Amen » en haoussa ?",
        "correctAnswer": "Amin",
        "options": [
          "Amin",
          "Dattijo",
          "Raba",
          "Albarka"
        ],
        "explain": "\"Amin\" answers a prayer or a blessing: so be it.",
        "explainFr": "« Amin » répond à une prière ou une bénédiction : ainsi soit-il."
      },
      {
        "id": "ha-k2a6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Share\" in Hausa?",
        "questionFr": "Comment dit-on « Partager » en haoussa ?",
        "correctAnswer": "Raba",
        "options": [
          "Addu'a",
          "Raba",
          "Amin",
          "Albarka"
        ],
        "explain": "\"Raba\" = Share.",
        "explainFr": "« Raba » = Partager."
      }
    ]
  },
  {
    "id": "ha-k2a-7",
    "stageId": "hausa-stage-2",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "A fadar Sarki: the emir's court",
    "titleFr": "A fadar Sarki : la cour de l'émir",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2a7-q1",
        "type": "multiple-choice",
        "question": "The emir's court (fada). A chief turns to you. What do you say first?",
        "questionFr": "La cour de l'émir (fada). Un chef se tourne vers toi. Que dis-tu d'abord ?",
        "correctAnswer": "Ranka ya daɗe",
        "options": [
          "Ranka ya daɗe",
          "Ba komai",
          "Karɓa",
          "Sai gobe"
        ],
        "explain": "To a man of rank at the fada: \"Ranka ya daɗe\", may your life be long.",
        "explainFr": "À un homme de rang à la fada : « Ranka ya daɗe », longue vie à toi.",
        "talk": {
          "who": "elder",
          "line": "Shigo, ɗana!",
          "wave": true,
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2a7-m1",
        "type": "multiple-choice",
        "question": "Do what Sani says: \"Yi dama!\"",
        "questionFr": "Fais ce que dit Sani : « Yi dama! »",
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
        "explain": "\"Yi dama\" = go (to the) right.",
        "explainFr": "« Yi dama » = va à droite.",
        "act": {
          "scene": "obi",
          "line": "Yi dama!",
          "npc": "obinna"
        }
      },
      {
        "id": "ha-k2a7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"You're welcome\" in Hausa?",
        "questionFr": "Comment dit-on « De rien » en haoussa ?",
        "correctAnswer": "Ba komai",
        "options": [
          "Karɓa",
          "Ba komai",
          "Doya",
          "Ba ni"
        ],
        "explain": "\"Ba komai\" = it is nothing: the answer to Na gode.",
        "explainFr": "« Ba komai » = ce n'est rien : la réponse à Na gode."
      },
      {
        "id": "ha-k2a7-m3",
        "type": "multiple-choice",
        "question": "Do what Sani says: \"Zo nan!\"",
        "questionFr": "Fais ce que dit Sani : « Zo nan! »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Come here",
          "Bring the kola",
          "Go right"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte la kola",
          "Va à droite"
        ],
        "explain": "\"Zo nan\" = come here.",
        "explainFr": "« Zo nan » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Zo nan!",
          "npc": "obinna"
        }
      },
      {
        "id": "ha-k2a7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"May your life be long\" in Hausa?",
        "questionFr": "Comment dit-on « Longue vie à toi » en haoussa ?",
        "correctAnswer": "Ranka ya daɗe",
        "options": [
          "Ranka ya daɗe",
          "Fada",
          "Sarki",
          "Baƙo"
        ],
        "explain": "\"Ranka ya daɗe\" = may your life be long: how you greet an emir, a chief or an important man.",
        "explainFr": "« Ranka ya daɗe » = que ta vie soit longue : la salutation pour un émir, un chef ou un homme important."
      },
      {
        "id": "ha-k2a7-m5",
        "type": "multiple-choice",
        "question": "What does \"Addu'a\" mean?",
        "questionFr": "Que veut dire « Addu'a » ?",
        "correctAnswer": "Prayer",
        "options": [
          "Prayer",
          "Amen",
          "Blessing",
          "Elder"
        ],
        "correctAnswerFr": "Prière",
        "optionsFr": [
          "Prière",
          "Amen",
          "Bénédiction",
          "Ancien"
        ],
        "explain": "\"Addu'a\" = Prayer.",
        "explainFr": "« Addu'a » = Prière."
      },
      {
        "id": "ha-k2a7-m6",
        "type": "multiple-choice",
        "question": "What does \"Shigo\" mean?",
        "questionFr": "Que veut dire « Shigo » ?",
        "correctAnswer": "Come in",
        "options": [
          "Come in",
          "King, emir",
          "Palace court",
          "Welcome (to a guest)"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Entre",
          "Roi, émir",
          "Cour du palais",
          "Bienvenue (à un invité)"
        ],
        "explain": "\"Shigo\" = Come in.",
        "explainFr": "« Shigo » = Entre."
      },
      {
        "id": "ha-k2a7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Amen\" in Hausa?",
        "questionFr": "Comment dit-on « Amen » en haoussa ?",
        "correctAnswer": "Amin",
        "options": [
          "Amin",
          "Dattijo",
          "Raba",
          "Albarka"
        ],
        "explain": "\"Amin\" answers a prayer or a blessing: so be it.",
        "explainFr": "« Amin » répond à une prière ou une bénédiction : ainsi soit-il."
      },
      {
        "id": "ha-k2a7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Take it\" in Hausa?",
        "questionFr": "Comment dit-on « Prends » en haoussa ?",
        "correctAnswer": "Karɓa",
        "options": [
          "Na gode sosai",
          "Ba komai",
          "Karɓa",
          "Don Allah"
        ],
        "explain": "\"Karɓa\" = Take it.",
        "explainFr": "« Karɓa » = Prends."
      },
      {
        "id": "ha-k2a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Yam\" in Hausa?",
        "questionFr": "Comment dit-on « Igname » en haoussa ?",
        "correctAnswer": "Doya",
        "options": [
          "Don Allah",
          "Na gode sosai",
          "Ba ni",
          "Doya"
        ],
        "explain": "\"Doya\" = Yam.",
        "explainFr": "« Doya » = Igname."
      },
      {
        "id": "ha-k2a7-m10",
        "type": "multiple-choice",
        "question": "What does \"Kwando\" mean?",
        "questionFr": "Que veut dire « Kwando » ?",
        "correctAnswer": "Basket",
        "options": [
          "Basket",
          "Sorry (my fault)",
          "Foot, leg",
          "Fall"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Panier",
          "Pardon (ma faute)",
          "Pied, jambe",
          "Tomber"
        ],
        "explain": "\"Kwando\" = Basket.",
        "explainFr": "« Kwando » = Panier."
      },
      {
        "id": "ha-k2a7-m11",
        "type": "multiple-choice",
        "question": "What does \"Lemu\" mean?",
        "questionFr": "Que veut dire « Lemu » ?",
        "correctAnswer": "Orange",
        "options": [
          "Foot, leg",
          "Basket",
          "Orange",
          "Sorry (my fault)"
        ],
        "correctAnswerFr": "Orange",
        "optionsFr": [
          "Pied, jambe",
          "Panier",
          "Orange",
          "Pardon (ma faute)"
        ],
        "explain": "\"Lemu\" = Orange.",
        "explainFr": "« Lemu » = Orange."
      },
      {
        "id": "ha-k2a7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry (my fault)\" in Hausa?",
        "questionFr": "Comment dit-on « Pardon (ma faute) » en haoussa ?",
        "correctAnswer": "Yi haƙuri",
        "options": [
          "Lemu",
          "Na gaji",
          "Yi haƙuri",
          "Faɗi"
        ],
        "explain": "\"Yi haƙuri\" = have patience: sorry when YOU did something wrong.",
        "explainFr": "« Yi haƙuri » = aie de la patience : pardon quand c'est TOI qui as mal fait."
      },
      {
        "id": "ha-k2a7-m13",
        "type": "multiple-choice",
        "question": "What does \"Ƙafa\" mean?",
        "questionFr": "Que veut dire « Ƙafa » ?",
        "correctAnswer": "Foot, leg",
        "options": [
          "Basket",
          "Orange",
          "Fall",
          "Foot, leg"
        ],
        "correctAnswerFr": "Pied, jambe",
        "optionsFr": [
          "Panier",
          "Orange",
          "Tomber",
          "Pied, jambe"
        ],
        "explain": "\"Ƙafa\" = Foot, leg.",
        "explainFr": "« Ƙafa » = Pied, jambe."
      },
      {
        "id": "ha-k2a7-m14",
        "type": "multiple-choice",
        "question": "What does \"Ranka ya daɗe\" mean?",
        "questionFr": "Que veut dire « Ranka ya daɗe » ?",
        "correctAnswer": "May your life be long",
        "options": [
          "Palace court",
          "King, emir",
          "May your life be long",
          "Come in"
        ],
        "correctAnswerFr": "Longue vie à toi",
        "optionsFr": [
          "Cour du palais",
          "Roi, émir",
          "Longue vie à toi",
          "Entre"
        ],
        "explain": "\"Ranka ya daɗe\" = may your life be long: how you greet an emir, a chief or an important man.",
        "explainFr": "« Ranka ya daɗe » = que ta vie soit longue : la salutation pour un émir, un chef ou un homme important."
      },
      {
        "id": "ha-k2a7-m15",
        "type": "multiple-choice",
        "question": "What does \"Don Allah\" mean?",
        "questionFr": "Que veut dire « Don Allah » ?",
        "correctAnswer": "Please",
        "options": [
          "Give me",
          "Water",
          "Please",
          "Take it"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "Donne-moi",
          "Eau",
          "S'il te plaît",
          "Prends"
        ],
        "explain": "\"Don Allah\" = Please.",
        "explainFr": "« Don Allah » = S'il te plaît."
      },
      {
        "id": "ha-k2a7-m16",
        "type": "multiple-choice",
        "question": "Why does Malam Garba give kola to his guests?",
        "questionFr": "Pourquoi Malam Garba donne-t-il de la kola à ses invités ?",
        "correctAnswer": "To welcome them",
        "options": [
          "To welcome them",
          "To sell it",
          "To plant it",
          "To throw it away"
        ],
        "correctAnswerFr": "Pour les accueillir",
        "optionsFr": [
          "Pour les accueillir",
          "Pour la vendre",
          "Pour la planter",
          "Pour la jeter"
        ]
      },
      {
        "id": "ha-k2a7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Elder\" in Hausa?",
        "questionFr": "Comment dit-on « Ancien » en haoussa ?",
        "correctAnswer": "Dattijo",
        "options": [
          "Albarka",
          "Goro",
          "Dattijo",
          "Raba"
        ],
        "explain": "\"Dattijo\" = Elder.",
        "explainFr": "« Dattijo » = Ancien."
      },
      {
        "id": "ha-k2a7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"King, emir\" in Hausa?",
        "questionFr": "Comment dit-on « Roi, émir » en haoussa ?",
        "correctAnswer": "Sarki",
        "options": [
          "Sarki",
          "Maraba",
          "Zauna",
          "Baƙo"
        ],
        "explain": "\"Sarki\" = King, emir.",
        "explainFr": "« Sarki » = Roi, émir."
      },
      {
        "id": "ha-k2a7-q20",
        "type": "multiple-choice",
        "question": "The elders are pleased. What is \"ladabi\"?",
        "questionFr": "Les anciens sont contents. Qu'est-ce que « ladabi » ?",
        "correctAnswer": "Good manners, politeness",
        "options": [
          "Good manners, politeness",
          "Rudeness",
          "A king",
          "A guest"
        ],
        "correctAnswerFr": "Les bonnes manières, la politesse",
        "optionsFr": [
          "Les bonnes manières, la politesse",
          "L'impolitesse",
          "Un roi",
          "Un invité"
        ],
        "explain": "\"Mai ladabi\" = a person with good manners: the title of this stage! (a girl: \"mai ladabi\" too)",
        "explainFr": "« Mai ladabi » = une personne bien élevée : le titre de cette étape ! (une fille aussi : « mai ladabi »)",
        "talk": {
          "who": "elder",
          "line": "Madalla! Kai mai ladabi ne!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ha-k2b-1",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Wane ne? Mene ne? Who and what",
    "titleFr": "Wane ne ? Mene ne ? Qui et quoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2b1-q1",
        "type": "multiple-choice",
        "question": "Someone knocks at the palace door. What does Malam Garba ask?",
        "questionFr": "On frappe à la porte du palais. Que demande Malam Garba ?",
        "correctAnswer": "Who is it?",
        "options": [
          "Who is it?",
          "What is this?",
          "Where are you?",
          "Why?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qui est-ce ?",
          "Qu'est-ce que c'est ?",
          "Où es-tu ?",
          "Pourquoi ?"
        ],
        "talk": {
          "who": "elder",
          "line": "Wane ne?",
          "reply": "Shigo!"
        }
      },
      {
        "id": "ha-k2b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Wane ne?\" mean?",
        "questionFr": "Que veut dire « Wane ne? » ?",
        "correctAnswer": "Who is it?",
        "options": [
          "What is this?",
          "Who is it?",
          "What is it?",
          "My friend"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qu'est-ce que c'est que ça ?",
          "Qui est-ce ?",
          "Qu'est-ce que c'est ?",
          "Mon ami"
        ],
        "explain": "\"Wane ne?\" = who is it? (for a woman: \"Wace ce?\")",
        "explainFr": "« Wane ne ? » = qui est-ce ? (pour une femme : « Wace ce ? »)"
      },
      {
        "id": "ha-k2b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Mene ne?\" mean?",
        "questionFr": "Que veut dire « Mene ne? » ?",
        "correctAnswer": "What is it?",
        "options": [
          "What is this?",
          "What is it?",
          "It is me",
          "Who is it?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qu'est-ce que c'est que ça ?",
          "Qu'est-ce que c'est ?",
          "C'est moi",
          "Qui est-ce ?"
        ],
        "explain": "\"Mene ne?\" = What is it?",
        "explainFr": "« Mene ne? » = Qu'est-ce que c'est ?"
      },
      {
        "id": "ha-k2b1-q4",
        "type": "type-answer",
        "question": "Answer Malam Garba: it is you (write \"It is me\").",
        "questionFr": "Réponds à Malam Garba : c'est toi (écris « C'est moi »).",
        "correctAnswer": "Ni ne",
        "explain": "\"Ni\" = me, \"ne\" = it is.",
        "explainFr": "« Ni » = moi, « ne » = c'est."
      },
      {
        "id": "ha-k2b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Mene ne wannan?\" mean?",
        "questionFr": "Que veut dire « Mene ne wannan? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "What is it?",
          "Who is it?",
          "My friend",
          "What is this?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est que ça ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?",
          "Mon ami",
          "Qu'est-ce que c'est que ça ?"
        ],
        "explain": "\"Wannan\" = this.",
        "explainFr": "« Wannan » = ceci."
      },
      {
        "id": "ha-k2b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ni ne\" mean?",
        "questionFr": "Que veut dire « Ni ne » ?",
        "correctAnswer": "It is me",
        "options": [
          "It is me",
          "My friend",
          "Who is it?",
          "My younger brother"
        ],
        "correctAnswerFr": "C'est moi",
        "optionsFr": [
          "C'est moi",
          "Mon ami",
          "Qui est-ce ?",
          "Mon petit frère"
        ],
        "explain": "\"Ni ne\" = It is me.",
        "explainFr": "« Ni ne » = C'est moi."
      },
      {
        "id": "ha-k2b1-q7",
        "type": "multiple-choice",
        "question": "Amina points at the kola. What is she asking?",
        "questionFr": "Amina montre la kola. Que demande-t-elle ?",
        "correctAnswer": "What is this?",
        "options": [
          "What is this?",
          "Who is it?",
          "Where is it?",
          "How many?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est que ça ?",
        "optionsFr": [
          "Qu'est-ce que c'est que ça ?",
          "Qui est-ce ?",
          "Où est-ce ?",
          "Combien ?"
        ],
        "talk": {
          "who": "ada",
          "line": "Mene ne wannan?",
          "reply": "Goro ne!"
        }
      },
      {
        "id": "ha-k2b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Mutum\" mean?",
        "questionFr": "Que veut dire « Mutum » ?",
        "correctAnswer": "Person",
        "options": [
          "Person",
          "It is me",
          "My friend",
          "Who is it?"
        ],
        "correctAnswerFr": "Personne",
        "optionsFr": [
          "Personne",
          "C'est moi",
          "Mon ami",
          "Qui est-ce ?"
        ],
        "explain": "\"Mutum\" = Person.",
        "explainFr": "« Mutum » = Personne."
      },
      {
        "id": "ha-k2b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Ƙanena\" mean?",
        "questionFr": "Que veut dire « Ƙanena » ?",
        "correctAnswer": "My younger brother",
        "options": [
          "It is me",
          "What is this?",
          "My younger brother",
          "Person"
        ],
        "correctAnswerFr": "Mon petit frère",
        "optionsFr": [
          "C'est moi",
          "Qu'est-ce que c'est que ça ?",
          "Mon petit frère",
          "Personne"
        ],
        "explain": "\"Ƙanena\" = My younger brother.",
        "explainFr": "« Ƙanena » = Mon petit frère."
      },
      {
        "id": "ha-k2b1-q10",
        "type": "multiple-choice",
        "question": "What is the answer to \"Mene ne wannan?\" about the kola?",
        "questionFr": "Quelle est la réponse à « Mene ne wannan ? » pour la kola ?",
        "correctAnswer": "Goro ne",
        "options": [
          "Goro ne",
          "Amina ce",
          "Sai an jima",
          "Ba komai"
        ],
        "explain": "\"Goro ne\" = it is kola. \"ne\" after a man's or a thing's name, \"ce\" after a woman's.",
        "explainFr": "« Goro ne » = c'est de la kola. « ne » après un nom masculin, « ce » après un nom féminin."
      },
      {
        "id": "ha-k2b1-q11",
        "type": "multiple-choice",
        "question": "What does \"Abokina\" mean?",
        "questionFr": "Que veut dire « Abokina » ?",
        "correctAnswer": "My friend",
        "options": [
          "My younger brother",
          "Who is it?",
          "My friend",
          "What is this?"
        ],
        "correctAnswerFr": "Mon ami",
        "optionsFr": [
          "Mon petit frère",
          "Qui est-ce ?",
          "Mon ami",
          "Qu'est-ce que c'est que ça ?"
        ],
        "explain": "\"Abokina\" = My friend.",
        "explainFr": "« Abokina » = Mon ami."
      },
      {
        "id": "ha-k2b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"My friend\" in Hausa?",
        "questionFr": "Comment dit-on « Mon ami » en haoussa ?",
        "correctAnswer": "Abokina",
        "options": [
          "Abokina",
          "Wane ne?",
          "Mutum",
          "Ni ne"
        ],
        "explain": "\"Abokina\" = My friend.",
        "explainFr": "« Abokina » = Mon ami."
      },
      {
        "id": "ha-k2b1-q13",
        "type": "multiple-choice",
        "question": "Musa shows you a boy: \"Wane ne wannan?\" What does Musa answer himself?",
        "questionFr": "Musa te montre un garçon : « Wane ne wannan ? » Que répond Musa ?",
        "correctAnswer": "This is my younger brother",
        "options": [
          "This is my younger brother",
          "This is my father",
          "This is the emir",
          "This is a guest"
        ],
        "correctAnswerFr": "Voici mon petit frère",
        "optionsFr": [
          "Voici mon petit frère",
          "Voici mon père",
          "Voici l'émir",
          "Voici un invité"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ƙanena ne.",
          "reply": "Sannu!"
        }
      },
      {
        "id": "ha-k2b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"My younger brother\" in Hausa?",
        "questionFr": "Comment dit-on « Mon petit frère » en haoussa ?",
        "correctAnswer": "Ƙanena",
        "options": [
          "Mutum",
          "Ƙanena",
          "Ni ne",
          "Mene ne?"
        ],
        "explain": "\"Ƙanena\" = My younger brother.",
        "explainFr": "« Ƙanena » = Mon petit frère."
      },
      {
        "id": "ha-k2b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Hausa?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en haoussa ?",
        "correctAnswer": "Wane ne?",
        "options": [
          "Mene ne wannan?",
          "Ni ne",
          "Wane ne?",
          "Ƙanena"
        ],
        "explain": "\"Wane ne?\" = who is it? (for a woman: \"Wace ce?\")",
        "explainFr": "« Wane ne ? » = qui est-ce ? (pour une femme : « Wace ce ? »)"
      },
      {
        "id": "ha-k2b1-q16",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Mene ne wannan? Kawo shi.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Mene ne wannan? Kawo shi. »",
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
        "explain": "\"Kawo shi\" = bring it.",
        "explainFr": "« Kawo shi » = apporte-le.",
        "act": {
          "scene": "obi",
          "line": "Mene ne wannan? Kawo shi.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Person\" in Hausa?",
        "questionFr": "Comment dit-on « Personne » en haoussa ?",
        "correctAnswer": "Mutum",
        "options": [
          "Wane ne?",
          "Mutum",
          "Mene ne?",
          "Ƙanena"
        ],
        "explain": "\"Mutum\" = Person.",
        "explainFr": "« Mutum » = Personne."
      },
      {
        "id": "ha-k2b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"It is me\" in Hausa?",
        "questionFr": "Comment dit-on « C'est moi » en haoussa ?",
        "correctAnswer": "Ni ne",
        "options": [
          "Ni ne",
          "Mutum",
          "Ƙanena",
          "Mene ne wannan?"
        ],
        "explain": "\"Ni ne\" = It is me.",
        "explainFr": "« Ni ne » = C'est moi."
      },
      {
        "id": "ha-k2b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"What is this?\" in Hausa?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est que ça ? » en haoussa ?",
        "correctAnswer": "Mene ne wannan?",
        "options": [
          "Abokina",
          "Mutum",
          "Mene ne wannan?",
          "Ni ne"
        ],
        "explain": "\"Wannan\" = this.",
        "explainFr": "« Wannan » = ceci."
      },
      {
        "id": "ha-k2b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"What is it?\" in Hausa?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en haoussa ?",
        "correctAnswer": "Mene ne?",
        "options": [
          "Mene ne?",
          "Ƙanena",
          "Abokina",
          "Mutum"
        ],
        "explain": "\"Mene ne?\" = What is it?",
        "explainFr": "« Mene ne? » = Qu'est-ce que c'est ?"
      }
    ]
  },
  {
    "id": "ha-k2b-2",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ina? Where",
    "titleFr": "Ina ? Où",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2b2-q1",
        "type": "multiple-choice",
        "question": "What does \"Ina?\" mean?",
        "questionFr": "Que veut dire « Ina? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where?",
          "There",
          "Here",
          "Far"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où ?",
          "Là-bas",
          "Ici",
          "Loin"
        ],
        "explain": "\"Ina?\" = Where?",
        "explainFr": "« Ina? » = Où ?"
      },
      {
        "id": "ha-k2b2-q2",
        "type": "multiple-choice",
        "question": "Show Musa the way. Tap the road.",
        "questionFr": "Montre le chemin à Musa. Touche la route.",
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
        "explain": "The market is straight ahead: \"tana gaba\" = it is in front.",
        "explainFr": "Le marché est tout droit : « tana gaba » = il est devant.",
        "place": {
          "kind": "road",
          "line": "Kasuwa tana gaba. Ka wuce!"
        }
      },
      {
        "id": "ha-k2b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Nan\" mean?",
        "questionFr": "Que veut dire « Nan » ?",
        "correctAnswer": "Here",
        "options": [
          "Far",
          "Near",
          "Here",
          "Road, way"
        ],
        "correctAnswerFr": "Ici",
        "optionsFr": [
          "Loin",
          "Près",
          "Ici",
          "Route, chemin"
        ],
        "explain": "\"Nan\" = Here.",
        "explainFr": "« Nan » = Ici."
      },
      {
        "id": "ha-k2b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Can\" mean?",
        "questionFr": "Que veut dire « Can » ?",
        "correctAnswer": "There",
        "options": [
          "It is over there",
          "Road, way",
          "There",
          "Here"
        ],
        "correctAnswerFr": "Là-bas",
        "optionsFr": [
          "C'est là-bas",
          "Route, chemin",
          "Là-bas",
          "Ici"
        ],
        "explain": "\"Can\" = There.",
        "explainFr": "« Can » = Là-bas."
      },
      {
        "id": "ha-k2b2-q5",
        "type": "multiple-choice",
        "question": "Musa asks \"Ina makaranta take?\" What does he want?",
        "questionFr": "Musa demande « Ina makaranta take ? » Que veut-il ?",
        "correctAnswer": "The way to school",
        "options": [
          "The way to school",
          "The way home",
          "Some water",
          "The time"
        ],
        "correctAnswerFr": "Le chemin de l'école",
        "optionsFr": [
          "Le chemin de l'école",
          "Le chemin de la maison",
          "De l'eau",
          "L'heure"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ina makaranta take?"
        }
      },
      {
        "id": "ha-k2b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Yana can\" mean?",
        "questionFr": "Que veut dire « Yana can » ?",
        "correctAnswer": "It is over there",
        "options": [
          "It is over there",
          "Where?",
          "Road, way",
          "Near"
        ],
        "correctAnswerFr": "C'est là-bas",
        "optionsFr": [
          "C'est là-bas",
          "Où ?",
          "Route, chemin",
          "Près"
        ],
        "explain": "\"Yana can\" = he / it is over there (for a woman or a feminine thing: \"tana can\").",
        "explainFr": "« Yana can » = il est là-bas (au féminin : « tana can »)."
      },
      {
        "id": "ha-k2b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Hanya\" mean?",
        "questionFr": "Que veut dire « Hanya » ?",
        "correctAnswer": "Road, way",
        "options": [
          "Far",
          "Road, way",
          "Near",
          "There"
        ],
        "correctAnswerFr": "Route, chemin",
        "optionsFr": [
          "Loin",
          "Route, chemin",
          "Près",
          "Là-bas"
        ],
        "explain": "\"Hanya\" = Road, way.",
        "explainFr": "« Hanya » = Route, chemin."
      },
      {
        "id": "ha-k2b2-q8",
        "type": "multiple-choice",
        "question": "Show Musa the way. Tap the road.",
        "questionFr": "Montre le chemin à Musa. Touche la route.",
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
        "explain": "The school is on the right.",
        "explainFr": "L'école est à droite.",
        "place": {
          "kind": "road",
          "line": "Makaranta tana dama."
        }
      },
      {
        "id": "ha-k2b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Kusa\" mean?",
        "questionFr": "Que veut dire « Kusa » ?",
        "correctAnswer": "Near",
        "options": [
          "Here",
          "There",
          "Road, way",
          "Near"
        ],
        "correctAnswerFr": "Près",
        "optionsFr": [
          "Ici",
          "Là-bas",
          "Route, chemin",
          "Près"
        ],
        "explain": "\"Kusa\" = Near.",
        "explainFr": "« Kusa » = Près."
      },
      {
        "id": "ha-k2b2-q10",
        "type": "multiple-choice",
        "question": "What does \"Nesa\" mean?",
        "questionFr": "Que veut dire « Nesa » ?",
        "correctAnswer": "Far",
        "options": [
          "Near",
          "Here",
          "Far",
          "There"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Près",
          "Ici",
          "Loin",
          "Là-bas"
        ],
        "explain": "\"Nesa\" = Far.",
        "explainFr": "« Nesa » = Loin."
      },
      {
        "id": "ha-k2b2-q11",
        "type": "multiple-choice",
        "question": "Show Musa the way. Tap the road.",
        "questionFr": "Montre le chemin à Musa. Touche la route.",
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
        "explain": "Home is on the left: \"gida\" takes \"yana\" (masculine).",
        "explainFr": "La maison est à gauche : « gida » prend « yana » (masculin).",
        "place": {
          "kind": "road",
          "line": "Gida yana hagu."
        }
      },
      {
        "id": "ha-k2b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Hausa?",
        "questionFr": "Comment dit-on « Route, chemin » en haoussa ?",
        "correctAnswer": "Hanya",
        "options": [
          "Ina?",
          "Hanya",
          "Nesa",
          "Nan"
        ],
        "explain": "\"Hanya\" = Road, way.",
        "explainFr": "« Hanya » = Route, chemin."
      },
      {
        "id": "ha-k2b2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"There\" in Hausa?",
        "questionFr": "Comment dit-on « Là-bas » en haoussa ?",
        "correctAnswer": "Can",
        "options": [
          "Can",
          "Ina?",
          "Nan",
          "Hanya"
        ],
        "explain": "\"Can\" = There.",
        "explainFr": "« Can » = Là-bas."
      },
      {
        "id": "ha-k2b2-q14",
        "type": "multiple-choice",
        "question": "Amina asks where Malam Garba is. The answer is \"Yana can\". Where is he?",
        "questionFr": "Amina demande où est Malam Garba. Réponse : « Yana can ». Où est-il ?",
        "correctAnswer": "Over there",
        "options": [
          "Over there",
          "Here",
          "At school",
          "Nowhere"
        ],
        "correctAnswerFr": "Là-bas",
        "optionsFr": [
          "Là-bas",
          "Ici",
          "À l'école",
          "Nulle part"
        ]
      },
      {
        "id": "ha-k2b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Here\" in Hausa?",
        "questionFr": "Comment dit-on « Ici » en haoussa ?",
        "correctAnswer": "Nan",
        "options": [
          "Hanya",
          "Nan",
          "Yana can",
          "Ina?"
        ],
        "explain": "\"Nan\" = Here.",
        "explainFr": "« Nan » = Ici."
      },
      {
        "id": "ha-k2b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Hausa?",
        "questionFr": "Comment dit-on « Loin » en haoussa ?",
        "correctAnswer": "Nesa",
        "options": [
          "Hanya",
          "Nesa",
          "Kusa",
          "Ina?"
        ],
        "explain": "\"Nesa\" = Far.",
        "explainFr": "« Nesa » = Loin."
      },
      {
        "id": "ha-k2b2-q17",
        "type": "multiple-choice",
        "question": "Show Musa the way. Tap the road.",
        "questionFr": "Montre le chemin à Musa. Touche la route.",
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
        "explain": "\"Ka koma baya\" = go back.",
        "explainFr": "« Ka koma baya » = reviens en arrière.",
        "place": {
          "kind": "road",
          "line": "A'a! Ka koma baya."
        }
      },
      {
        "id": "ha-k2b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Near\" in Hausa?",
        "questionFr": "Comment dit-on « Près » en haoussa ?",
        "correctAnswer": "Kusa",
        "options": [
          "Hanya",
          "Yana can",
          "Kusa",
          "Nan"
        ],
        "explain": "\"Kusa\" = Near.",
        "explainFr": "« Kusa » = Près."
      },
      {
        "id": "ha-k2b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It is over there\" in Hausa?",
        "questionFr": "Comment dit-on « C'est là-bas » en haoussa ?",
        "correctAnswer": "Yana can",
        "options": [
          "Yana can",
          "Can",
          "Nan",
          "Ina?"
        ],
        "explain": "\"Yana can\" = he / it is over there (for a woman or a feminine thing: \"tana can\").",
        "explainFr": "« Yana can » = il est là-bas (au féminin : « tana can »)."
      },
      {
        "id": "ha-k2b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Hausa?",
        "questionFr": "Comment dit-on « Où ? » en haoussa ?",
        "correctAnswer": "Ina?",
        "options": [
          "Yana can",
          "Ina?",
          "Can",
          "Hanya"
        ],
        "explain": "\"Ina?\" = Where?",
        "explainFr": "« Ina? » = Où ?"
      }
    ]
  },
  {
    "id": "ha-k2b-3",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Yaushe? Nawa? When and how many",
    "titleFr": "Yaushe ? Nawa ? Quand et combien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Nawa?\" mean?",
        "questionFr": "Que veut dire « Nawa? » ?",
        "correctAnswer": "How many?",
        "options": [
          "Four",
          "How many?",
          "Five",
          "Two"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Quatre",
          "Combien ?",
          "Cinq",
          "Deux"
        ],
        "explain": "\"Nawa?\" = How many?",
        "explainFr": "« Nawa? » = Combien ?"
      },
      {
        "id": "ha-k2b3-q2",
        "type": "multiple-choice",
        "question": "Malam Garba asks: \"Ba ni doya ɗaya.\" Give the right number.",
        "questionFr": "Malam Garba demande : « Ba ni doya ɗaya. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Ɗaya\" = one: doya ɗaya = one yam. The number comes AFTER the thing.",
        "explainFr": "« Ɗaya » = un : doya ɗaya = une igname. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "obi",
          "line": "Ba ni doya ɗaya.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ha-k2b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Yaushe?\" mean?",
        "questionFr": "Que veut dire « Yaushe? » ?",
        "correctAnswer": "When?",
        "options": [
          "When?",
          "Five",
          "How many?",
          "One"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "Quand ?",
          "Cinq",
          "Combien ?",
          "Un"
        ],
        "explain": "\"Yaushe?\" = When?",
        "explainFr": "« Yaushe? » = Quand ?"
      },
      {
        "id": "ha-k2b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Ɗaya\" mean?",
        "questionFr": "Que veut dire « Ɗaya » ?",
        "correctAnswer": "One",
        "options": [
          "One",
          "When?",
          "Two",
          "How many?"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Un",
          "Quand ?",
          "Deux",
          "Combien ?"
        ],
        "explain": "\"Ɗaya\" = One.",
        "explainFr": "« Ɗaya » = Un."
      },
      {
        "id": "ha-k2b3-q5",
        "type": "multiple-choice",
        "question": "Amina asks: \"Ba ni doya biyu.\" Give the right number.",
        "questionFr": "Amina demande : « Ba ni doya biyu. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Doya biyu = two yams.",
        "explainFr": "Doya biyu = deux ignames.",
        "act": {
          "scene": "obi",
          "line": "Ba ni doya biyu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "ha-k2b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Biyu\" mean?",
        "questionFr": "Que veut dire « Biyu » ?",
        "correctAnswer": "Two",
        "options": [
          "Two",
          "Five",
          "Four",
          "When?"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Deux",
          "Cinq",
          "Quatre",
          "Quand ?"
        ],
        "explain": "\"Biyu\" = Two.",
        "explainFr": "« Biyu » = Deux."
      },
      {
        "id": "ha-k2b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Uku\" mean?",
        "questionFr": "Que veut dire « Uku » ?",
        "correctAnswer": "Three",
        "options": [
          "Three",
          "When?",
          "Four",
          "Two"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Trois",
          "Quand ?",
          "Quatre",
          "Deux"
        ],
        "explain": "\"Uku\" = Three.",
        "explainFr": "« Uku » = Trois."
      },
      {
        "id": "ha-k2b3-q8",
        "type": "multiple-choice",
        "question": "Musa asks: \"Doya uku, don Allah.\" Give the right number.",
        "questionFr": "Musa demande : « Doya uku, don Allah. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Doya uku = three yams.",
        "explainFr": "Doya uku = trois ignames.",
        "act": {
          "scene": "obi",
          "line": "Doya uku, don Allah.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "ha-k2b3-q9",
        "type": "multiple-choice",
        "question": "What does \"Huɗu\" mean?",
        "questionFr": "Que veut dire « Huɗu » ?",
        "correctAnswer": "Four",
        "options": [
          "Four",
          "Two",
          "Three",
          "One"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Quatre",
          "Deux",
          "Trois",
          "Un"
        ],
        "explain": "\"Huɗu\" = Four.",
        "explainFr": "« Huɗu » = Quatre."
      },
      {
        "id": "ha-k2b3-q10",
        "type": "multiple-choice",
        "question": "What does \"Biyar\" mean?",
        "questionFr": "Que veut dire « Biyar » ?",
        "correctAnswer": "Five",
        "options": [
          "Three",
          "Two",
          "Four",
          "Five"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Trois",
          "Deux",
          "Quatre",
          "Cinq"
        ],
        "explain": "\"Biyar\" = Five.",
        "explainFr": "« Biyar » = Cinq."
      },
      {
        "id": "ha-k2b3-q11",
        "type": "multiple-choice",
        "question": "Malam Garba asks \"Yaushe za ku dawo?\" What does he want to know?",
        "questionFr": "Malam Garba demande « Yaushe za ku dawo ? » Que veut-il savoir ?",
        "correctAnswer": "When you will come back",
        "options": [
          "When you will come back",
          "Where you live",
          "How many yams",
          "Who you are"
        ],
        "correctAnswerFr": "Quand vous reviendrez",
        "optionsFr": [
          "Quand vous reviendrez",
          "Où tu habites",
          "Combien d'ignames",
          "Qui tu es"
        ],
        "explain": "\"Yaushe\" = when, \"za ku dawo\" = you (polite) will come back.",
        "explainFr": "« Yaushe » = quand, « za ku dawo » = vous reviendrez.",
        "talk": {
          "who": "elder",
          "line": "Yaushe za ku dawo?",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Hausa?",
        "questionFr": "Comment dit-on « Un » en haoussa ?",
        "correctAnswer": "Ɗaya",
        "options": [
          "Ɗaya",
          "Biyu",
          "Yaushe?",
          "Biyar"
        ],
        "explain": "\"Ɗaya\" = One.",
        "explainFr": "« Ɗaya » = Un."
      },
      {
        "id": "ha-k2b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Hausa?",
        "questionFr": "Comment dit-on « Combien ? » en haoussa ?",
        "correctAnswer": "Nawa?",
        "options": [
          "Biyu",
          "Nawa?",
          "Huɗu",
          "Yaushe?"
        ],
        "explain": "\"Nawa?\" = How many?",
        "explainFr": "« Nawa? » = Combien ?"
      },
      {
        "id": "ha-k2b3-q14",
        "type": "multiple-choice",
        "question": "Malam Garba asks: \"Ina son doya huɗu.\" Give the right number.",
        "questionFr": "Malam Garba demande : « Ina son doya huɗu. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Ina son\" = I want. Doya huɗu = four yams.",
        "explainFr": "« Ina son » = je veux. Doya huɗu = quatre ignames.",
        "act": {
          "scene": "obi",
          "line": "Ina son doya huɗu.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ha-k2b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Hausa?",
        "questionFr": "Comment dit-on « Quand ? » en haoussa ?",
        "correctAnswer": "Yaushe?",
        "options": [
          "Nawa?",
          "Yaushe?",
          "Biyu",
          "Ɗaya"
        ],
        "explain": "\"Yaushe?\" = When?",
        "explainFr": "« Yaushe? » = Quand ?"
      },
      {
        "id": "ha-k2b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Hausa?",
        "questionFr": "Comment dit-on « Trois » en haoussa ?",
        "correctAnswer": "Uku",
        "options": [
          "Huɗu",
          "Biyar",
          "Uku",
          "Nawa?"
        ],
        "explain": "\"Uku\" = Three.",
        "explainFr": "« Uku » = Trois."
      },
      {
        "id": "ha-k2b3-q17",
        "type": "type-answer",
        "question": "Answer Malam Garba: you will come back tomorrow. Type \"tomorrow\".",
        "questionFr": "Réponds à Malam Garba : tu reviendras demain. Écris « demain ».",
        "correctAnswer": "Gobe"
      },
      {
        "id": "ha-k2b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Hausa?",
        "questionFr": "Comment dit-on « Quatre » en haoussa ?",
        "correctAnswer": "Huɗu",
        "options": [
          "Huɗu",
          "Biyu",
          "Biyar",
          "Nawa?"
        ],
        "explain": "\"Huɗu\" = Four.",
        "explainFr": "« Huɗu » = Quatre."
      },
      {
        "id": "ha-k2b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Hausa?",
        "questionFr": "Comment dit-on « Deux » en haoussa ?",
        "correctAnswer": "Biyu",
        "options": [
          "Yaushe?",
          "Nawa?",
          "Biyu",
          "Uku"
        ],
        "explain": "\"Biyu\" = Two.",
        "explainFr": "« Biyu » = Deux."
      },
      {
        "id": "ha-k2b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Hausa?",
        "questionFr": "Comment dit-on « Cinq » en haoussa ?",
        "correctAnswer": "Biyar",
        "options": [
          "Biyu",
          "Biyar",
          "Ɗaya",
          "Nawa?"
        ],
        "explain": "\"Biyar\" = Five.",
        "explainFr": "« Biyar » = Cinq."
      }
    ]
  },
  {
    "id": "ha-k2b-4",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Don me? Why and because",
    "titleFr": "Don me ? Pourquoi et parce que",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2b4-q1",
        "type": "multiple-choice",
        "question": "What does \"Me ya faru?\" mean?",
        "questionFr": "Que veut dire « Me ya faru? » ?",
        "correctAnswer": "What happened?",
        "options": [
          "I want",
          "I am hungry",
          "Why?",
          "What happened?"
        ],
        "correctAnswerFr": "Qu'est-ce qui s'est passé ?",
        "optionsFr": [
          "Je veux",
          "J'ai faim",
          "Pourquoi ?",
          "Qu'est-ce qui s'est passé ?"
        ],
        "explain": "\"Me ya faru?\" = what has happened? = what is wrong?",
        "explainFr": "« Me ya faru ? » = qu'est-ce qui est arrivé ? = qu'est-ce qui ne va pas ?"
      },
      {
        "id": "ha-k2b4-q2",
        "type": "multiple-choice",
        "question": "Amina looks sad. What do you ask her?",
        "questionFr": "Amina a l'air triste. Que lui demandes-tu ?",
        "correctAnswer": "Me ya faru?",
        "options": [
          "Me ya faru?",
          "Wane ne?",
          "Nawa?",
          "Ina?"
        ],
        "talk": {
          "who": "ada",
          "line": "Na gaji...",
          "reply": "Na gode!"
        }
      },
      {
        "id": "ha-k2b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Don me?\" mean?",
        "questionFr": "Que veut dire « Don me? » ?",
        "correctAnswer": "Why?",
        "options": [
          "I am hungry",
          "I am thirsty",
          "Because",
          "Why?"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "J'ai faim",
          "J'ai soif",
          "Parce que",
          "Pourquoi ?"
        ],
        "explain": "\"Don me?\" = for what? = why?",
        "explainFr": "« Don me ? » = pour quoi ? = pourquoi ?"
      },
      {
        "id": "ha-k2b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Saboda\" mean?",
        "questionFr": "Que veut dire « Saboda » ?",
        "correctAnswer": "Because",
        "options": [
          "I am thirsty",
          "Because",
          "Why?",
          "I want"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "J'ai soif",
          "Parce que",
          "Pourquoi ?",
          "Je veux"
        ],
        "explain": "\"Saboda\" = Because.",
        "explainFr": "« Saboda » = Parce que."
      },
      {
        "id": "ha-k2b4-q5",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Ina jin ƙishirwa. Kawo ruwa.\"",
        "questionFr": "Fais ce que dit Amina : « Ina jin ƙishirwa. Kawo ruwa. »",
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
        "explain": "She is thirsty: bring water.",
        "explainFr": "Elle a soif : apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Ina jin ƙishirwa. Kawo ruwa.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k2b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Ina jin yunwa\" mean?",
        "questionFr": "Que veut dire « Ina jin yunwa » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "I am hungry",
          "I am thirsty",
          "I want",
          "Because"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "J'ai faim",
          "J'ai soif",
          "Je veux",
          "Parce que"
        ],
        "explain": "\"Ina jin yunwa\" = I am feeling hunger: I am hungry.",
        "explainFr": "« Ina jin yunwa » = je sens la faim : j'ai faim."
      },
      {
        "id": "ha-k2b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ina jin ƙishirwa\" mean?",
        "questionFr": "Que veut dire « Ina jin ƙishirwa » ?",
        "correctAnswer": "I am thirsty",
        "options": [
          "I am thirsty",
          "Why?",
          "Because",
          "I want"
        ],
        "correctAnswerFr": "J'ai soif",
        "optionsFr": [
          "J'ai soif",
          "Pourquoi ?",
          "Parce que",
          "Je veux"
        ],
        "explain": "\"Ina jin ƙishirwa\" = I am thirsty.",
        "explainFr": "« Ina jin ƙishirwa » = J'ai soif."
      },
      {
        "id": "ha-k2b4-q8",
        "type": "multiple-choice",
        "question": "Musa: \"Ina so in ci abinci saboda ina jin yunwa.\" Why does he want to eat?",
        "questionFr": "Musa : « Ina so in ci abinci saboda ina jin yunwa. » Pourquoi veut-il manger ?",
        "correctAnswer": "Because he is hungry",
        "options": [
          "Because he is hungry",
          "Because he is tired",
          "Because it is late",
          "Because he is cold"
        ],
        "correctAnswerFr": "Parce qu'il a faim",
        "optionsFr": [
          "Parce qu'il a faim",
          "Parce qu'il est fatigué",
          "Parce qu'il est tard",
          "Parce qu'il a froid"
        ],
        "explain": "\"In ci abinci\" = that I eat food.",
        "explainFr": "« In ci abinci » = que je mange.",
        "talk": {
          "who": "ugo",
          "line": "Ina so in ci abinci saboda ina jin yunwa."
        }
      },
      {
        "id": "ha-k2b4-q9",
        "type": "multiple-choice",
        "question": "What does \"Ina so\" mean?",
        "questionFr": "Que veut dire « Ina so » ?",
        "correctAnswer": "I want",
        "options": [
          "Why?",
          "Because",
          "I want",
          "What happened?"
        ],
        "correctAnswerFr": "Je veux",
        "optionsFr": [
          "Pourquoi ?",
          "Parce que",
          "Je veux",
          "Qu'est-ce qui s'est passé ?"
        ],
        "explain": "\"Ina so\" = I want.",
        "explainFr": "« Ina so » = Je veux."
      },
      {
        "id": "ha-k2b4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"What happened?\" in Hausa?",
        "questionFr": "Comment dit-on « Qu'est-ce qui s'est passé ? » en haoussa ?",
        "correctAnswer": "Me ya faru?",
        "options": [
          "Ina so",
          "Don me?",
          "Me ya faru?",
          "Ina jin yunwa"
        ],
        "explain": "\"Me ya faru?\" = what has happened? = what is wrong?",
        "explainFr": "« Me ya faru ? » = qu'est-ce qui est arrivé ? = qu'est-ce qui ne va pas ?"
      },
      {
        "id": "ha-k2b4-q11",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Kun gaji? Ku zauna.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Kun gaji? Ku zauna. »",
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
        "explain": "\"Kun gaji?\" = are you (all) tired? Then sit. \"Ku\" = you, polite.",
        "explainFr": "« Kun gaji ? » = vous êtes fatigués ? Alors asseyez-vous. « Ku » = vous, poli.",
        "act": {
          "scene": "obi",
          "line": "Kun gaji? Ku zauna.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Hausa?",
        "questionFr": "Comment dit-on « Pourquoi ? » en haoussa ?",
        "correctAnswer": "Don me?",
        "options": [
          "Saboda",
          "Ina jin yunwa",
          "Don me?",
          "Ina jin ƙishirwa"
        ],
        "explain": "\"Don me?\" = for what? = why?",
        "explainFr": "« Don me ? » = pour quoi ? = pourquoi ?"
      },
      {
        "id": "ha-k2b4-q13",
        "type": "type-answer",
        "question": "Type \"Because\" in Hausa",
        "questionFr": "Écris « Parce que » en haoussa",
        "correctAnswer": "Saboda",
        "explain": "\"Saboda\" = Because.",
        "explainFr": "« Saboda » = Parce que."
      },
      {
        "id": "ha-k2b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I want\" in Hausa?",
        "questionFr": "Comment dit-on « Je veux » en haoussa ?",
        "correctAnswer": "Ina so",
        "options": [
          "Ina jin ƙishirwa",
          "Don me?",
          "Ina so",
          "Me ya faru?"
        ],
        "explain": "\"Ina so\" = I want.",
        "explainFr": "« Ina so » = Je veux."
      },
      {
        "id": "ha-k2b4-q15",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Ina jin yunwa. Kawo doya.\"",
        "questionFr": "Fais ce que dit Musa : « Ina jin yunwa. Kawo doya. »",
        "correctAnswer": "Bring the yam",
        "options": [
          "Sit down",
          "Bring water",
          "Bring the kola",
          "Bring the yam"
        ],
        "correctAnswerFr": "Apporte l'igname",
        "optionsFr": [
          "Assieds-toi",
          "Apporte de l'eau",
          "Apporte la kola",
          "Apporte l'igname"
        ],
        "explain": "He is hungry: bring the yam.",
        "explainFr": "Il a faim : apporte l'igname.",
        "act": {
          "scene": "obi",
          "line": "Ina jin yunwa. Kawo doya.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k2b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Hausa?",
        "questionFr": "Comment dit-on « J'ai faim » en haoussa ?",
        "correctAnswer": "Ina jin yunwa",
        "options": [
          "Ina so",
          "Ina jin yunwa",
          "Me ya faru?",
          "Saboda"
        ],
        "explain": "\"Ina jin yunwa\" = I am feeling hunger: I am hungry.",
        "explainFr": "« Ina jin yunwa » = je sens la faim : j'ai faim."
      },
      {
        "id": "ha-k2b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I am thirsty\" in Hausa?",
        "questionFr": "Comment dit-on « J'ai soif » en haoussa ?",
        "correctAnswer": "Ina jin ƙishirwa",
        "options": [
          "Saboda",
          "Ina jin yunwa",
          "Ina jin ƙishirwa",
          "Ina so"
        ],
        "explain": "\"Ina jin ƙishirwa\" = I am thirsty.",
        "explainFr": "« Ina jin ƙishirwa » = J'ai soif."
      },
      {
        "id": "ha-k2b4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Hausa?",
        "questionFr": "Comment dit-on « Parce que » en haoussa ?",
        "correctAnswer": "Saboda",
        "options": [
          "Don me?",
          "Ina jin yunwa",
          "Saboda",
          "Ina so"
        ],
        "explain": "\"Saboda\" = Because.",
        "explainFr": "« Saboda » = Parce que."
      },
      {
        "id": "ha-k2b4-q19",
        "type": "type-answer",
        "question": "Type \"Why?\" in Hausa",
        "questionFr": "Écris « Pourquoi ? » en haoussa",
        "correctAnswer": "Don me",
        "explain": "\"Don me?\" = for what? = why?",
        "explainFr": "« Don me ? » = pour quoi ? = pourquoi ?"
      },
      {
        "id": "ha-k2b4-q20",
        "type": "type-answer",
        "question": "Type \"What happened?\" in Hausa",
        "questionFr": "Écris « Qu'est-ce qui s'est passé ? » en haoussa",
        "correctAnswer": "Me ya faru",
        "explain": "\"Me ya faru?\" = what has happened? = what is wrong?",
        "explainFr": "« Me ya faru ? » = qu'est-ce qui est arrivé ? = qu'est-ce qui ne va pas ?"
      }
    ]
  },
  {
    "id": "ha-k2b-5",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the question chest",
    "titleFr": "Révision : le coffre des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2b5-q1",
        "type": "multiple-choice",
        "question": "What is the answer to \"Mene ne wannan?\" about the kola?",
        "questionFr": "Quelle est la réponse à « Mene ne wannan ? » pour la kola ?",
        "correctAnswer": "Goro ne",
        "options": [
          "Goro ne",
          "Amina ce",
          "Sai an jima",
          "Ba komai"
        ],
        "explain": "\"Goro ne\" = it is kola. \"ne\" after a man's or a thing's name, \"ce\" after a woman's.",
        "explainFr": "« Goro ne » = c'est de la kola. « ne » après un nom masculin, « ce » après un nom féminin."
      },
      {
        "id": "ha-k2b5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"It is me\" in Hausa?",
        "questionFr": "Comment dit-on « C'est moi » en haoussa ?",
        "correctAnswer": "Ni ne",
        "options": [
          "Ni ne",
          "Mutum",
          "Ƙanena",
          "Mene ne wannan?"
        ],
        "explain": "\"Ni ne\" = It is me.",
        "explainFr": "« Ni ne » = C'est moi."
      },
      {
        "id": "ha-k2b5-q3",
        "type": "multiple-choice",
        "question": "Show Musa the way. Tap the road.",
        "questionFr": "Montre le chemin à Musa. Touche la route.",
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
        "explain": "\"Ka koma baya\" = go back.",
        "explainFr": "« Ka koma baya » = reviens en arrière.",
        "place": {
          "kind": "road",
          "line": "A'a! Ka koma baya."
        }
      },
      {
        "id": "ha-k2b5-q4",
        "type": "multiple-choice",
        "question": "What does \"Saboda\" mean?",
        "questionFr": "Que veut dire « Saboda » ?",
        "correctAnswer": "Because",
        "options": [
          "I am thirsty",
          "Because",
          "Why?",
          "I want"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "J'ai soif",
          "Parce que",
          "Pourquoi ?",
          "Je veux"
        ],
        "explain": "\"Saboda\" = Because.",
        "explainFr": "« Saboda » = Parce que."
      },
      {
        "id": "ha-k2b5-q5",
        "type": "multiple-choice",
        "question": "What does \"Me ya faru?\" mean?",
        "questionFr": "Que veut dire « Me ya faru? » ?",
        "correctAnswer": "What happened?",
        "options": [
          "I want",
          "I am hungry",
          "Why?",
          "What happened?"
        ],
        "correctAnswerFr": "Qu'est-ce qui s'est passé ?",
        "optionsFr": [
          "Je veux",
          "J'ai faim",
          "Pourquoi ?",
          "Qu'est-ce qui s'est passé ?"
        ],
        "explain": "\"Me ya faru?\" = what has happened? = what is wrong?",
        "explainFr": "« Me ya faru ? » = qu'est-ce qui est arrivé ? = qu'est-ce qui ne va pas ?"
      },
      {
        "id": "ha-k2b5-q6",
        "type": "multiple-choice",
        "question": "Amina asks where Malam Garba is. The answer is \"Yana can\". Where is he?",
        "questionFr": "Amina demande où est Malam Garba. Réponse : « Yana can ». Où est-il ?",
        "correctAnswer": "Over there",
        "options": [
          "Over there",
          "Here",
          "At school",
          "Nowhere"
        ],
        "correctAnswerFr": "Là-bas",
        "optionsFr": [
          "Là-bas",
          "Ici",
          "À l'école",
          "Nulle part"
        ]
      },
      {
        "id": "ha-k2b5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"My younger brother\" in Hausa?",
        "questionFr": "Comment dit-on « Mon petit frère » en haoussa ?",
        "correctAnswer": "Ƙanena",
        "options": [
          "Mutum",
          "Ƙanena",
          "Ni ne",
          "Mene ne?"
        ],
        "explain": "\"Ƙanena\" = My younger brother.",
        "explainFr": "« Ƙanena » = Mon petit frère."
      },
      {
        "id": "ha-k2b5-q8",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Ina jin yunwa. Kawo doya.\"",
        "questionFr": "Fais ce que dit Musa : « Ina jin yunwa. Kawo doya. »",
        "correctAnswer": "Bring the yam",
        "options": [
          "Sit down",
          "Bring water",
          "Bring the kola",
          "Bring the yam"
        ],
        "correctAnswerFr": "Apporte l'igname",
        "optionsFr": [
          "Assieds-toi",
          "Apporte de l'eau",
          "Apporte la kola",
          "Apporte l'igname"
        ],
        "explain": "He is hungry: bring the yam.",
        "explainFr": "Il a faim : apporte l'igname.",
        "act": {
          "scene": "obi",
          "line": "Ina jin yunwa. Kawo doya.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k2b5-q9",
        "type": "type-answer",
        "question": "Type \"Because\" in Hausa",
        "questionFr": "Écris « Parce que » en haoussa",
        "correctAnswer": "Saboda",
        "explain": "\"Saboda\" = Because.",
        "explainFr": "« Saboda » = Parce que."
      },
      {
        "id": "ha-k2b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Hausa?",
        "questionFr": "Comment dit-on « Pourquoi ? » en haoussa ?",
        "correctAnswer": "Don me?",
        "options": [
          "Saboda",
          "Ina jin yunwa",
          "Don me?",
          "Ina jin ƙishirwa"
        ],
        "explain": "\"Don me?\" = for what? = why?",
        "explainFr": "« Don me ? » = pour quoi ? = pourquoi ?"
      },
      {
        "id": "ha-k2b5-q11",
        "type": "multiple-choice",
        "question": "What does \"Can\" mean?",
        "questionFr": "Que veut dire « Can » ?",
        "correctAnswer": "There",
        "options": [
          "It is over there",
          "Road, way",
          "There",
          "Here"
        ],
        "correctAnswerFr": "Là-bas",
        "optionsFr": [
          "C'est là-bas",
          "Route, chemin",
          "Là-bas",
          "Ici"
        ],
        "explain": "\"Can\" = There.",
        "explainFr": "« Can » = Là-bas."
      },
      {
        "id": "ha-k2b5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"It is over there\" in Hausa?",
        "questionFr": "Comment dit-on « C'est là-bas » en haoussa ?",
        "correctAnswer": "Yana can",
        "options": [
          "Yana can",
          "Can",
          "Nan",
          "Ina?"
        ],
        "explain": "\"Yana can\" = he / it is over there (for a woman or a feminine thing: \"tana can\").",
        "explainFr": "« Yana can » = il est là-bas (au féminin : « tana can »)."
      },
      {
        "id": "ha-k2b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Hausa?",
        "questionFr": "Comment dit-on « Quatre » en haoussa ?",
        "correctAnswer": "Huɗu",
        "options": [
          "Huɗu",
          "Biyu",
          "Biyar",
          "Nawa?"
        ],
        "explain": "\"Huɗu\" = Four.",
        "explainFr": "« Huɗu » = Quatre."
      },
      {
        "id": "ha-k2b5-q14",
        "type": "multiple-choice",
        "question": "Malam Garba asks: \"Ba ni doya ɗaya.\" Give the right number.",
        "questionFr": "Malam Garba demande : « Ba ni doya ɗaya. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Ɗaya\" = one: doya ɗaya = one yam. The number comes AFTER the thing.",
        "explainFr": "« Ɗaya » = un : doya ɗaya = une igname. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "obi",
          "line": "Ba ni doya ɗaya.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ha-k2b5-q15",
        "type": "multiple-choice",
        "question": "What does \"Yaushe?\" mean?",
        "questionFr": "Que veut dire « Yaushe? » ?",
        "correctAnswer": "When?",
        "options": [
          "When?",
          "Five",
          "How many?",
          "One"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "Quand ?",
          "Cinq",
          "Combien ?",
          "Un"
        ],
        "explain": "\"Yaushe?\" = When?",
        "explainFr": "« Yaushe? » = Quand ?"
      },
      {
        "id": "ha-k2b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Hausa?",
        "questionFr": "Comment dit-on « Combien ? » en haoussa ?",
        "correctAnswer": "Nawa?",
        "options": [
          "Biyu",
          "Nawa?",
          "Huɗu",
          "Yaushe?"
        ],
        "explain": "\"Nawa?\" = How many?",
        "explainFr": "« Nawa? » = Combien ?"
      },
      {
        "id": "ha-k2b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Hausa?",
        "questionFr": "Comment dit-on « Cinq » en haoussa ?",
        "correctAnswer": "Biyar",
        "options": [
          "Biyu",
          "Biyar",
          "Ɗaya",
          "Nawa?"
        ],
        "explain": "\"Biyar\" = Five.",
        "explainFr": "« Biyar » = Cinq."
      },
      {
        "id": "ha-k2b5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"My friend\" in Hausa?",
        "questionFr": "Comment dit-on « Mon ami » en haoussa ?",
        "correctAnswer": "Abokina",
        "options": [
          "Abokina",
          "Wane ne?",
          "Mutum",
          "Ni ne"
        ],
        "explain": "\"Abokina\" = My friend.",
        "explainFr": "« Abokina » = Mon ami."
      },
      {
        "id": "ha-k2b5-q19",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Mene ne wannan? Kawo shi.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Mene ne wannan? Kawo shi. »",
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
        "explain": "\"Kawo shi\" = bring it.",
        "explainFr": "« Kawo shi » = apporte-le.",
        "act": {
          "scene": "obi",
          "line": "Mene ne wannan? Kawo shi.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2b5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Hausa?",
        "questionFr": "Comment dit-on « Route, chemin » en haoussa ?",
        "correctAnswer": "Hanya",
        "options": [
          "Ina?",
          "Hanya",
          "Nesa",
          "Nan"
        ],
        "explain": "\"Hanya\" = Road, way.",
        "explainFr": "« Hanya » = Route, chemin."
      }
    ]
  },
  {
    "id": "ha-k2b-6",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Tambayoyi a Gidan Sarki: questions at the palace",
    "titleFr": "Tambayoyi a Gidan Sarki : questions au palais",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2b6-q1",
        "type": "multiple-choice",
        "question": "You knock at the palace. \"Wane ne?\" What do you answer?",
        "questionFr": "Tu frappes au palais. « Wane ne ? » Que réponds-tu ?",
        "correctAnswer": "Ni ne",
        "options": [
          "Ni ne",
          "Yana can",
          "Nawa?",
          "Me ya faru?"
        ],
        "talk": {
          "who": "elder",
          "line": "Wane ne?",
          "reply": "Shigo!"
        }
      },
      {
        "id": "ha-k2b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Ina?\" mean?",
        "questionFr": "Que veut dire « Ina? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where?",
          "There",
          "Here",
          "Far"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où ?",
          "Là-bas",
          "Ici",
          "Loin"
        ],
        "explain": "\"Ina?\" = Where?",
        "explainFr": "« Ina? » = Où ?"
      },
      {
        "id": "ha-k2b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Mene ne wannan?\" mean?",
        "questionFr": "Que veut dire « Mene ne wannan? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "What is it?",
          "Who is it?",
          "My friend",
          "What is this?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est que ça ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?",
          "Mon ami",
          "Qu'est-ce que c'est que ça ?"
        ],
        "explain": "\"Wannan\" = this.",
        "explainFr": "« Wannan » = ceci."
      },
      {
        "id": "ha-k2b6-q4",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Zo nan. Mene ne wannan?\"",
        "questionFr": "Fais ce que dit Malam Garba : « Zo nan. Mene ne wannan? »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "Go to Malam Garba.",
        "explainFr": "Va vers Malam Garba.",
        "act": {
          "scene": "obi",
          "line": "Zo nan. Mene ne wannan?",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"There\" in Hausa?",
        "questionFr": "Comment dit-on « Là-bas » en haoussa ?",
        "correctAnswer": "Can",
        "options": [
          "Can",
          "Ina?",
          "Nan",
          "Hanya"
        ],
        "explain": "\"Can\" = There.",
        "explainFr": "« Can » = Là-bas."
      },
      {
        "id": "ha-k2b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Uku\" mean?",
        "questionFr": "Que veut dire « Uku » ?",
        "correctAnswer": "Three",
        "options": [
          "Three",
          "When?",
          "Four",
          "Two"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Trois",
          "Quand ?",
          "Quatre",
          "Deux"
        ],
        "explain": "\"Uku\" = Three.",
        "explainFr": "« Uku » = Trois."
      },
      {
        "id": "ha-k2b6-q7",
        "type": "multiple-choice",
        "question": "Amina asks: \"Kawo doya biyu.\" Give the right number.",
        "questionFr": "Amina demande : « Kawo doya biyu. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Two yams.",
        "explainFr": "Deux ignames.",
        "act": {
          "scene": "obi",
          "line": "Kawo doya biyu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "ha-k2b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Yaushe?\" mean?",
        "questionFr": "Que veut dire « Yaushe? » ?",
        "correctAnswer": "When?",
        "options": [
          "When?",
          "Five",
          "How many?",
          "One"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "Quand ?",
          "Cinq",
          "Combien ?",
          "Un"
        ],
        "explain": "\"Yaushe?\" = When?",
        "explainFr": "« Yaushe? » = Quand ?"
      },
      {
        "id": "ha-k2b6-q9",
        "type": "multiple-choice",
        "question": "What does \"Nesa\" mean?",
        "questionFr": "Que veut dire « Nesa » ?",
        "correctAnswer": "Far",
        "options": [
          "Near",
          "Here",
          "Far",
          "There"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Près",
          "Ici",
          "Loin",
          "Là-bas"
        ],
        "explain": "\"Nesa\" = Far.",
        "explainFr": "« Nesa » = Loin."
      },
      {
        "id": "ha-k2b6-q10",
        "type": "multiple-choice",
        "question": "Show Musa the way. Tap the road.",
        "questionFr": "Montre le chemin à Musa. Touche la route.",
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
        "explain": "Market: straight on.",
        "explainFr": "Le marché : tout droit.",
        "place": {
          "kind": "road",
          "line": "Kasuwa tana gaba. Ka wuce!"
        }
      },
      {
        "id": "ha-k2b6-q11",
        "type": "multiple-choice",
        "question": "What does \"Ɗaya\" mean?",
        "questionFr": "Que veut dire « Ɗaya » ?",
        "correctAnswer": "One",
        "options": [
          "One",
          "When?",
          "Two",
          "How many?"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Un",
          "Quand ?",
          "Deux",
          "Combien ?"
        ],
        "explain": "\"Ɗaya\" = One.",
        "explainFr": "« Ɗaya » = Un."
      },
      {
        "id": "ha-k2b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Ina jin yunwa\" mean?",
        "questionFr": "Que veut dire « Ina jin yunwa » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "I am hungry",
          "I am thirsty",
          "I want",
          "Because"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "J'ai faim",
          "J'ai soif",
          "Je veux",
          "Parce que"
        ],
        "explain": "\"Ina jin yunwa\" = I am feeling hunger: I am hungry.",
        "explainFr": "« Ina jin yunwa » = je sens la faim : j'ai faim."
      },
      {
        "id": "ha-k2b6-q13",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Ina jin ƙishirwa! Kawo ruwa.\"",
        "questionFr": "Fais ce que dit Musa : « Ina jin ƙishirwa! Kawo ruwa. »",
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
        "explain": "Musa is thirsty.",
        "explainFr": "Musa a soif.",
        "act": {
          "scene": "obi",
          "line": "Ina jin ƙishirwa! Kawo ruwa.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k2b6-q14",
        "type": "multiple-choice",
        "question": "What is the answer to \"Mene ne wannan?\" about the kola?",
        "questionFr": "Quelle est la réponse à « Mene ne wannan ? » pour la kola ?",
        "correctAnswer": "Goro ne",
        "options": [
          "Goro ne",
          "Amina ce",
          "Sai an jima",
          "Ba komai"
        ],
        "explain": "\"Goro ne\" = it is kola. \"ne\" after a man's or a thing's name, \"ce\" after a woman's.",
        "explainFr": "« Goro ne » = c'est de la kola. « ne » après un nom masculin, « ce » après un nom féminin."
      },
      {
        "id": "ha-k2b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Ƙanena\" mean?",
        "questionFr": "Que veut dire « Ƙanena » ?",
        "correctAnswer": "My younger brother",
        "options": [
          "It is me",
          "What is this?",
          "My younger brother",
          "Person"
        ],
        "correctAnswerFr": "Mon petit frère",
        "optionsFr": [
          "C'est moi",
          "Qu'est-ce que c'est que ça ?",
          "Mon petit frère",
          "Personne"
        ],
        "explain": "\"Ƙanena\" = My younger brother.",
        "explainFr": "« Ƙanena » = Mon petit frère."
      },
      {
        "id": "ha-k2b6-q16",
        "type": "multiple-choice",
        "question": "Malam Garba asks: \"Ina son doya uku.\" Give the right number.",
        "questionFr": "Malam Garba demande : « Ina son doya uku. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three yams for Malam Garba.",
        "explainFr": "Trois ignames pour Malam Garba.",
        "act": {
          "scene": "obi",
          "line": "Ina son doya uku.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ha-k2b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I want\" in Hausa?",
        "questionFr": "Comment dit-on « Je veux » en haoussa ?",
        "correctAnswer": "Ina so",
        "options": [
          "Ina jin ƙishirwa",
          "Don me?",
          "Ina so",
          "Me ya faru?"
        ],
        "explain": "\"Ina so\" = I want.",
        "explainFr": "« Ina so » = Je veux."
      },
      {
        "id": "ha-k2b6-q18",
        "type": "type-answer",
        "question": "Type \"What happened?\" in Hausa",
        "questionFr": "Écris « Qu'est-ce qui s'est passé ? » en haoussa",
        "correctAnswer": "Me ya faru",
        "explain": "\"Me ya faru?\" = what has happened? = what is wrong?",
        "explainFr": "« Me ya faru ? » = qu'est-ce qui est arrivé ? = qu'est-ce qui ne va pas ?"
      },
      {
        "id": "ha-k2b6-q19",
        "type": "multiple-choice",
        "question": "Evening. Sani asks \"Yaushe za mu yi rawa?\" What is he asking?",
        "questionFr": "Le soir. Sani demande « Yaushe za mu yi rawa ? » Que demande-t-il ?",
        "correctAnswer": "When we will dance",
        "options": [
          "When we will dance",
          "Where the drum is",
          "Who will dance",
          "Why we dance"
        ],
        "correctAnswerFr": "Quand on dansera",
        "optionsFr": [
          "Quand on dansera",
          "Où est le tambour",
          "Qui va danser",
          "Pourquoi on danse"
        ],
        "talk": {
          "who": "obinna",
          "line": "Yaushe za mu yi rawa?"
        }
      },
      {
        "id": "ha-k2b6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Hausa?",
        "questionFr": "Comment dit-on « Parce que » en haoussa ?",
        "correctAnswer": "Saboda",
        "options": [
          "Don me?",
          "Ina jin yunwa",
          "Saboda",
          "Ina so"
        ],
        "explain": "\"Saboda\" = Because.",
        "explainFr": "« Saboda » = Parce que."
      }
    ]
  },
  {
    "id": "ha-k2b-7",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Jarrabawar tambaya: the question test",
    "titleFr": "Jarrabawar tambaya : l'épreuve des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2b7-q1",
        "type": "multiple-choice",
        "question": "Malam Garba's question test. He points at the kola: \"Mene ne wannan?\"",
        "questionFr": "L'épreuve des questions. Malam Garba montre la kola : « Mene ne wannan ? »",
        "correctAnswer": "Goro ne",
        "options": [
          "Goro ne",
          "Wane ne",
          "Yana can",
          "Ni ne"
        ],
        "talk": {
          "who": "elder",
          "line": "Mene ne wannan?",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2b7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"What is it?\" in Hausa?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en haoussa ?",
        "correctAnswer": "Mene ne?",
        "options": [
          "Mene ne?",
          "Ƙanena",
          "Abokina",
          "Mutum"
        ],
        "explain": "\"Mene ne?\" = What is it?",
        "explainFr": "« Mene ne? » = Qu'est-ce que c'est ?"
      },
      {
        "id": "ha-k2b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Hausa?",
        "questionFr": "Comment dit-on « Loin » en haoussa ?",
        "correctAnswer": "Nesa",
        "options": [
          "Hanya",
          "Nesa",
          "Kusa",
          "Ina?"
        ],
        "explain": "\"Nesa\" = Far.",
        "explainFr": "« Nesa » = Loin."
      },
      {
        "id": "ha-k2b7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"I want\" in Hausa?",
        "questionFr": "Comment dit-on « Je veux » en haoussa ?",
        "correctAnswer": "Ina so",
        "options": [
          "Ina jin ƙishirwa",
          "Don me?",
          "Ina so",
          "Me ya faru?"
        ],
        "explain": "\"Ina so\" = I want.",
        "explainFr": "« Ina so » = Je veux."
      },
      {
        "id": "ha-k2b7-m4",
        "type": "multiple-choice",
        "question": "What does \"Ɗaya\" mean?",
        "questionFr": "Que veut dire « Ɗaya » ?",
        "correctAnswer": "One",
        "options": [
          "One",
          "When?",
          "Two",
          "How many?"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Un",
          "Quand ?",
          "Deux",
          "Combien ?"
        ],
        "explain": "\"Ɗaya\" = One.",
        "explainFr": "« Ɗaya » = Un."
      },
      {
        "id": "ha-k2b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Ina so\" mean?",
        "questionFr": "Que veut dire « Ina so » ?",
        "correctAnswer": "I want",
        "options": [
          "Why?",
          "Because",
          "I want",
          "What happened?"
        ],
        "correctAnswerFr": "Je veux",
        "optionsFr": [
          "Pourquoi ?",
          "Parce que",
          "Je veux",
          "Qu'est-ce qui s'est passé ?"
        ],
        "explain": "\"Ina so\" = I want.",
        "explainFr": "« Ina so » = Je veux."
      },
      {
        "id": "ha-k2b7-m6",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Ina jin ƙishirwa! Kawo ruwa.\"",
        "questionFr": "Fais ce que dit Musa : « Ina jin ƙishirwa! Kawo ruwa. »",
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
        "explain": "Musa is thirsty.",
        "explainFr": "Musa a soif.",
        "act": {
          "scene": "obi",
          "line": "Ina jin ƙishirwa! Kawo ruwa.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k2b7-m7",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Zo nan. Mene ne wannan?\"",
        "questionFr": "Fais ce que dit Malam Garba : « Zo nan. Mene ne wannan? »",
        "correctAnswer": "Come here",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "Go to Malam Garba.",
        "explainFr": "Va vers Malam Garba.",
        "act": {
          "scene": "obi",
          "line": "Zo nan. Mene ne wannan?",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2b7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Hausa?",
        "questionFr": "Comment dit-on « Trois » en haoussa ?",
        "correctAnswer": "Uku",
        "options": [
          "Huɗu",
          "Biyar",
          "Uku",
          "Nawa?"
        ],
        "explain": "\"Uku\" = Three.",
        "explainFr": "« Uku » = Trois."
      },
      {
        "id": "ha-k2b7-m9",
        "type": "multiple-choice",
        "question": "What is the answer to \"Mene ne wannan?\" about the kola?",
        "questionFr": "Quelle est la réponse à « Mene ne wannan ? » pour la kola ?",
        "correctAnswer": "Goro ne",
        "options": [
          "Goro ne",
          "Amina ce",
          "Sai an jima",
          "Ba komai"
        ],
        "explain": "\"Goro ne\" = it is kola. \"ne\" after a man's or a thing's name, \"ce\" after a woman's.",
        "explainFr": "« Goro ne » = c'est de la kola. « ne » après un nom masculin, « ce » après un nom féminin."
      },
      {
        "id": "ha-k2b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Ina jin ƙishirwa\" mean?",
        "questionFr": "Que veut dire « Ina jin ƙishirwa » ?",
        "correctAnswer": "I am thirsty",
        "options": [
          "I am thirsty",
          "Why?",
          "Because",
          "I want"
        ],
        "correctAnswerFr": "J'ai soif",
        "optionsFr": [
          "J'ai soif",
          "Pourquoi ?",
          "Parce que",
          "Je veux"
        ],
        "explain": "\"Ina jin ƙishirwa\" = I am thirsty.",
        "explainFr": "« Ina jin ƙishirwa » = J'ai soif."
      },
      {
        "id": "ha-k2b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Person\" in Hausa?",
        "questionFr": "Comment dit-on « Personne » en haoussa ?",
        "correctAnswer": "Mutum",
        "options": [
          "Wane ne?",
          "Mutum",
          "Mene ne?",
          "Ƙanena"
        ],
        "explain": "\"Mutum\" = Person.",
        "explainFr": "« Mutum » = Personne."
      },
      {
        "id": "ha-k2b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"My friend\" in Hausa?",
        "questionFr": "Comment dit-on « Mon ami » en haoussa ?",
        "correctAnswer": "Abokina",
        "options": [
          "Abokina",
          "Wane ne?",
          "Mutum",
          "Ni ne"
        ],
        "explain": "\"Abokina\" = My friend.",
        "explainFr": "« Abokina » = Mon ami."
      },
      {
        "id": "ha-k2b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Near\" in Hausa?",
        "questionFr": "Comment dit-on « Près » en haoussa ?",
        "correctAnswer": "Kusa",
        "options": [
          "Hanya",
          "Yana can",
          "Kusa",
          "Nan"
        ],
        "explain": "\"Kusa\" = Near.",
        "explainFr": "« Kusa » = Près."
      },
      {
        "id": "ha-k2b7-m14",
        "type": "multiple-choice",
        "question": "Amina asks where Malam Garba is. The answer is \"Yana can\". Where is he?",
        "questionFr": "Amina demande où est Malam Garba. Réponse : « Yana can ». Où est-il ?",
        "correctAnswer": "Over there",
        "options": [
          "Over there",
          "Here",
          "At school",
          "Nowhere"
        ],
        "correctAnswerFr": "Là-bas",
        "optionsFr": [
          "Là-bas",
          "Ici",
          "À l'école",
          "Nulle part"
        ]
      },
      {
        "id": "ha-k2b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Hausa?",
        "questionFr": "Comment dit-on « Où ? » en haoussa ?",
        "correctAnswer": "Ina?",
        "options": [
          "Yana can",
          "Ina?",
          "Can",
          "Hanya"
        ],
        "explain": "\"Ina?\" = Where?",
        "explainFr": "« Ina? » = Où ?"
      },
      {
        "id": "ha-k2b7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Hausa?",
        "questionFr": "Comment dit-on « Combien ? » en haoussa ?",
        "correctAnswer": "Nawa?",
        "options": [
          "Biyu",
          "Nawa?",
          "Huɗu",
          "Yaushe?"
        ],
        "explain": "\"Nawa?\" = How many?",
        "explainFr": "« Nawa? » = Combien ?"
      },
      {
        "id": "ha-k2b7-m17",
        "type": "type-answer",
        "question": "Type \"Because\" in Hausa",
        "questionFr": "Écris « Parce que » en haoussa",
        "correctAnswer": "Saboda",
        "explain": "\"Saboda\" = Because.",
        "explainFr": "« Saboda » = Parce que."
      },
      {
        "id": "ha-k2b7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Hausa?",
        "questionFr": "Comment dit-on « Deux » en haoussa ?",
        "correctAnswer": "Biyu",
        "options": [
          "Yaushe?",
          "Nawa?",
          "Biyu",
          "Uku"
        ],
        "explain": "\"Biyu\" = Two.",
        "explainFr": "« Biyu » = Deux."
      },
      {
        "id": "ha-k2b7-q20",
        "type": "multiple-choice",
        "question": "Malam Garba is proud. What does \"Ka iya tambaya\" mean?",
        "questionFr": "Malam Garba est fier. Que veut dire « Ka iya tambaya » ?",
        "correctAnswer": "You know how to ask questions",
        "options": [
          "You know how to ask questions",
          "You ask too much",
          "You know the emir",
          "You must go home"
        ],
        "correctAnswerFr": "Tu sais poser des questions",
        "optionsFr": [
          "Tu sais poser des questions",
          "Tu demandes trop",
          "Tu connais l'émir",
          "Tu dois rentrer"
        ],
        "explain": "\"Tambaya\" = question, \"ka iya\" = you can, you know how.",
        "explainFr": "« Tambaya » = question, « ka iya » = tu sais.",
        "talk": {
          "who": "elder",
          "line": "Ka iya tambaya, ɗana!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ha-k2c-1",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Karin magana: what proverbs are",
    "titleFr": "Karin magana : ce que sont les proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2c1-q1",
        "type": "multiple-choice",
        "question": "Malam Garba says: \"Rashin sani ya fi dare duhu.\" What is darker than night?",
        "questionFr": "Malam Garba dit : « Rashin sani ya fi dare duhu. » Qu'est-ce qui est plus sombre que la nuit ?",
        "correctAnswer": "Not knowing",
        "options": [
          "Not knowing",
          "The palace",
          "The drum",
          "The market"
        ],
        "correctAnswerFr": "Ne pas savoir",
        "optionsFr": [
          "Ne pas savoir",
          "Le palais",
          "Le tambour",
          "Le marché"
        ],
        "explain": "\"Rashin sani\" = lack of knowing, \"ya fi dare duhu\" = is darker than night: so keep learning!",
        "explainFr": "« Rashin sani » = le manque de savoir, « ya fi dare duhu » = est plus sombre que la nuit : alors continue d'apprendre !",
        "talk": {
          "who": "elder",
          "line": "Rashin sani ya fi dare duhu.",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Karin magana\" mean?",
        "questionFr": "Que veut dire « Karin magana » ?",
        "correctAnswer": "Proverb",
        "options": [
          "Speech, talk",
          "Meaning",
          "Proverb",
          "Knowing, knowledge"
        ],
        "correctAnswerFr": "Proverbe",
        "optionsFr": [
          "Parole",
          "Sens",
          "Proverbe",
          "Savoir"
        ],
        "explain": "\"Karin magana\" = a proverb: a few words that carry a lot of meaning.",
        "explainFr": "« Karin magana » = un proverbe : peu de mots qui portent beaucoup de sens."
      },
      {
        "id": "ha-k2c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Magana\" mean?",
        "questionFr": "Que veut dire « Magana » ?",
        "correctAnswer": "Speech, talk",
        "options": [
          "Proverb",
          "Wisdom",
          "Speech, talk",
          "Knowing, knowledge"
        ],
        "correctAnswerFr": "Parole",
        "optionsFr": [
          "Proverbe",
          "Sagesse",
          "Parole",
          "Savoir"
        ],
        "explain": "\"Magana\" = Speech, talk.",
        "explainFr": "« Magana » = Parole."
      },
      {
        "id": "ha-k2c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Hikima\" mean?",
        "questionFr": "Que veut dire « Hikima » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Speech, talk",
          "Proverb",
          "Wisdom",
          "Knowing, knowledge"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Parole",
          "Proverbe",
          "Sagesse",
          "Savoir"
        ],
        "explain": "\"Hikima\" = Wisdom.",
        "explainFr": "« Hikima » = Sagesse."
      },
      {
        "id": "ha-k2c1-q5",
        "type": "multiple-choice",
        "question": "What is a \"karin magana\"?",
        "questionFr": "Qu'est-ce qu'une « karin magana » ?",
        "correctAnswer": "A proverb",
        "options": [
          "A proverb",
          "A drum",
          "A song for babies",
          "A kind of food"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Un proverbe",
          "Un tambour",
          "Une berceuse",
          "Une sorte de plat"
        ],
        "explain": "Hausa speakers use karin magana all the time: in talk, in songs, on the back of lorries.",
        "explainFr": "Les Haoussas utilisent les karin magana tout le temps : en parlant, dans les chansons, à l'arrière des camions."
      },
      {
        "id": "ha-k2c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ma'ana\" mean?",
        "questionFr": "Que veut dire « Ma'ana » ?",
        "correctAnswer": "Meaning",
        "options": [
          "Speech, talk",
          "Meaning",
          "Knowing, knowledge",
          "Darkness"
        ],
        "correctAnswerFr": "Sens",
        "optionsFr": [
          "Parole",
          "Sens",
          "Savoir",
          "Obscurité"
        ],
        "explain": "\"Ma'ana\" = Meaning.",
        "explainFr": "« Ma'ana » = Sens."
      },
      {
        "id": "ha-k2c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Sani\" mean?",
        "questionFr": "Que veut dire « Sani » ?",
        "correctAnswer": "Knowing, knowledge",
        "options": [
          "Proverb",
          "Darkness",
          "Meaning",
          "Knowing, knowledge"
        ],
        "correctAnswerFr": "Savoir",
        "optionsFr": [
          "Proverbe",
          "Obscurité",
          "Sens",
          "Savoir"
        ],
        "explain": "\"Sani\" = knowing (it is also a boy's name, like our drummer).",
        "explainFr": "« Sani » = le savoir (c'est aussi un prénom, comme notre tambourineur)."
      },
      {
        "id": "ha-k2c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Duhu\" mean?",
        "questionFr": "Que veut dire « Duhu » ?",
        "correctAnswer": "Darkness",
        "options": [
          "Knowing, knowledge",
          "Speech, talk",
          "Proverb",
          "Darkness"
        ],
        "correctAnswerFr": "Obscurité",
        "optionsFr": [
          "Savoir",
          "Parole",
          "Proverbe",
          "Obscurité"
        ],
        "explain": "\"Duhu\" = Darkness.",
        "explainFr": "« Duhu » = Obscurité."
      },
      {
        "id": "ha-k2c1-q9",
        "type": "multiple-choice",
        "question": "Who uses proverbs the most at the palace?",
        "questionFr": "Qui utilise le plus les proverbes au palais ?",
        "correctAnswer": "The elders",
        "options": [
          "The elders",
          "Babies",
          "Animals",
          "Nobody"
        ],
        "correctAnswerFr": "Les anciens",
        "optionsFr": [
          "Les anciens",
          "Les bébés",
          "Les animaux",
          "Personne"
        ],
        "explain": "Proverbs show hikima (wisdom): the elders teach with them, and a young person listens.",
        "explainFr": "Les proverbes montrent la hikima (sagesse) : les anciens enseignent avec, les jeunes écoutent."
      },
      {
        "id": "ha-k2c1-q10",
        "type": "type-answer",
        "question": "Type \"Proverb\" in Hausa",
        "questionFr": "Écris « Proverbe » en haoussa",
        "correctAnswer": "Karin magana",
        "explain": "\"Karin magana\" = a proverb: a few words that carry a lot of meaning.",
        "explainFr": "« Karin magana » = un proverbe : peu de mots qui portent beaucoup de sens."
      },
      {
        "id": "ha-k2c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Proverb\" in Hausa?",
        "questionFr": "Comment dit-on « Proverbe » en haoussa ?",
        "correctAnswer": "Karin magana",
        "options": [
          "Ma'ana",
          "Hikima",
          "Karin magana",
          "Magana"
        ],
        "explain": "\"Karin magana\" = a proverb: a few words that carry a lot of meaning.",
        "explainFr": "« Karin magana » = un proverbe : peu de mots qui portent beaucoup de sens."
      },
      {
        "id": "ha-k2c1-q12",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Hausa",
        "questionFr": "Écris « Sagesse » en haoussa",
        "correctAnswer": "Hikima",
        "explain": "\"Hikima\" = Wisdom.",
        "explainFr": "« Hikima » = Sagesse."
      },
      {
        "id": "ha-k2c1-q13",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Zauna, mu yi magana.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Zauna, mu yi magana. »",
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
        "explain": "\"Mu yi magana\" = let us talk.",
        "explainFr": "« Mu yi magana » = parlons.",
        "act": {
          "scene": "obi",
          "line": "Zauna, mu yi magana.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Hausa?",
        "questionFr": "Comment dit-on « Sagesse » en haoussa ?",
        "correctAnswer": "Hikima",
        "options": [
          "Hikima",
          "Sani",
          "Duhu",
          "Magana"
        ],
        "explain": "\"Hikima\" = Wisdom.",
        "explainFr": "« Hikima » = Sagesse."
      },
      {
        "id": "ha-k2c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Darkness\" in Hausa?",
        "questionFr": "Comment dit-on « Obscurité » en haoussa ?",
        "correctAnswer": "Duhu",
        "options": [
          "Ma'ana",
          "Magana",
          "Karin magana",
          "Duhu"
        ],
        "explain": "\"Duhu\" = Darkness.",
        "explainFr": "« Duhu » = Obscurité."
      },
      {
        "id": "ha-k2c1-q16",
        "type": "type-answer",
        "question": "Type \"Speech, talk\" in Hausa",
        "questionFr": "Écris « Parole » en haoussa",
        "correctAnswer": "Magana",
        "explain": "\"Magana\" = Speech, talk.",
        "explainFr": "« Magana » = Parole."
      },
      {
        "id": "ha-k2c1-q17",
        "type": "multiple-choice",
        "question": "What does \"ma'ana\" mean when Amina asks about a proverb?",
        "questionFr": "Que veut dire « ma'ana » quand Amina pose une question sur un proverbe ?",
        "correctAnswer": "meaning",
        "options": [
          "meaning",
          "horse",
          "king",
          "drum"
        ],
        "correctAnswerFr": "sens",
        "optionsFr": [
          "sens",
          "cheval",
          "roi",
          "tambour"
        ]
      },
      {
        "id": "ha-k2c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Speech, talk\" in Hausa?",
        "questionFr": "Comment dit-on « Parole » en haoussa ?",
        "correctAnswer": "Magana",
        "options": [
          "Sani",
          "Magana",
          "Ma'ana",
          "Duhu"
        ],
        "explain": "\"Magana\" = Speech, talk.",
        "explainFr": "« Magana » = Parole."
      },
      {
        "id": "ha-k2c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Meaning\" in Hausa?",
        "questionFr": "Comment dit-on « Sens » en haoussa ?",
        "correctAnswer": "Ma'ana",
        "options": [
          "Magana",
          "Ma'ana",
          "Karin magana",
          "Hikima"
        ],
        "explain": "\"Ma'ana\" = Meaning.",
        "explainFr": "« Ma'ana » = Sens."
      },
      {
        "id": "ha-k2c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Knowing, knowledge\" in Hausa?",
        "questionFr": "Comment dit-on « Savoir » en haoussa ?",
        "correctAnswer": "Sani",
        "options": [
          "Karin magana",
          "Duhu",
          "Sani",
          "Hikima"
        ],
        "explain": "\"Sani\" = knowing (it is also a boy's name, like our drummer).",
        "explainFr": "« Sani » = le savoir (c'est aussi un prénom, comme notre tambourineur)."
      }
    ]
  },
  {
    "id": "ha-k2c-2",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Hannu ɗaya: together we are strong",
    "titleFr": "Hannu ɗaya : l'union fait la force",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2c2-q1",
        "type": "multiple-choice",
        "question": "Sani says: \"Hannu ɗaya ba ya ɗaukar jinka.\" What is it about?",
        "questionFr": "Sani dit : « Hannu ɗaya ba ya ɗaukar jinka. » De quoi parle-t-il ?",
        "correctAnswer": "Unity: together we are strong",
        "options": [
          "Unity: together we are strong",
          "Washing your hands",
          "Beating a drum",
          "Counting fingers"
        ],
        "correctAnswerFr": "L'unité : ensemble on est forts",
        "optionsFr": [
          "L'unité : ensemble on est forts",
          "Se laver les mains",
          "Battre le tambour",
          "Compter ses doigts"
        ],
        "explain": "\"One hand can't lift a thatch roof\": it takes many people. Unity is strength (haɗin kai).",
        "explainFr": "« Une seule main ne soulève pas un toit de chaume » : il faut beaucoup de monde. L'union fait la force (haɗin kai).",
        "talk": {
          "who": "obinna",
          "line": "Hannu ɗaya ba ya ɗaukar jinka!",
          "wave": true,
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Hannu\" mean?",
        "questionFr": "Que veut dire « Hannu » ?",
        "correctAnswer": "Hand",
        "options": [
          "Hand",
          "Lift, carry",
          "Together",
          "Strength"
        ],
        "correctAnswerFr": "Main",
        "optionsFr": [
          "Main",
          "Soulever, porter",
          "Ensemble",
          "Force"
        ],
        "explain": "\"Hannu\" = Hand.",
        "explainFr": "« Hannu » = Main."
      },
      {
        "id": "ha-k2c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Jinka\" mean?",
        "questionFr": "Que veut dire « Jinka » ?",
        "correctAnswer": "Thatch roof",
        "options": [
          "Unity",
          "Together",
          "Strength",
          "Thatch roof"
        ],
        "correctAnswerFr": "Toit de chaume",
        "optionsFr": [
          "Unité",
          "Ensemble",
          "Force",
          "Toit de chaume"
        ],
        "explain": "\"Jinka\" = a thatch roof (or a big bundle of thatch).",
        "explainFr": "« Jinka » = un toit de chaume (ou une grosse botte de chaume)."
      },
      {
        "id": "ha-k2c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Haɗin kai\" mean?",
        "questionFr": "Que veut dire « Haɗin kai » ?",
        "correctAnswer": "Unity",
        "options": [
          "Together",
          "Unity",
          "Hand",
          "Lift, carry"
        ],
        "correctAnswerFr": "Unité",
        "optionsFr": [
          "Ensemble",
          "Unité",
          "Main",
          "Soulever, porter"
        ],
        "explain": "\"Haɗin kai\" = joining heads: unity.",
        "explainFr": "« Haɗin kai » = joindre les têtes : l'unité."
      },
      {
        "id": "ha-k2c2-q5",
        "type": "multiple-choice",
        "question": "In the proverb, what is the one hand like?",
        "questionFr": "Dans le proverbe, à quoi ressemble la main seule ?",
        "correctAnswer": "One person working alone",
        "options": [
          "One person working alone",
          "A drum",
          "A king",
          "A yam"
        ],
        "correctAnswerFr": "Une personne qui travaille seule",
        "optionsFr": [
          "Une personne qui travaille seule",
          "Un tambour",
          "Un roi",
          "Une igname"
        ]
      },
      {
        "id": "ha-k2c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ƙarfi\" mean?",
        "questionFr": "Que veut dire « Ƙarfi » ?",
        "correctAnswer": "Strength",
        "options": [
          "Thatch roof",
          "Hand",
          "Unity",
          "Strength"
        ],
        "correctAnswerFr": "Force",
        "optionsFr": [
          "Toit de chaume",
          "Main",
          "Unité",
          "Force"
        ],
        "explain": "\"Ƙarfi\" = Strength.",
        "explainFr": "« Ƙarfi » = Force."
      },
      {
        "id": "ha-k2c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Ɗauka\" mean?",
        "questionFr": "Que veut dire « Ɗauka » ?",
        "correctAnswer": "Lift, carry",
        "options": [
          "Lift, carry",
          "Unity",
          "Together",
          "Thatch roof"
        ],
        "correctAnswerFr": "Soulever, porter",
        "optionsFr": [
          "Soulever, porter",
          "Unité",
          "Ensemble",
          "Toit de chaume"
        ],
        "explain": "\"Ɗauka\" = Lift, carry.",
        "explainFr": "« Ɗauka » = Soulever, porter."
      },
      {
        "id": "ha-k2c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Tare\" mean?",
        "questionFr": "Que veut dire « Tare » ?",
        "correctAnswer": "Together",
        "options": [
          "Together",
          "Thatch roof",
          "Lift, carry",
          "Strength"
        ],
        "correctAnswerFr": "Ensemble",
        "optionsFr": [
          "Ensemble",
          "Toit de chaume",
          "Soulever, porter",
          "Force"
        ],
        "explain": "\"Tare\" = Together.",
        "explainFr": "« Tare » = Ensemble."
      },
      {
        "id": "ha-k2c2-q9",
        "type": "multiple-choice",
        "question": "Do what Sani says: \"Mu yi rawa tare!\"",
        "questionFr": "Fais ce que dit Sani : « Mu yi rawa tare! »",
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
        "explain": "\"Tare\" = together: dance together.",
        "explainFr": "« Tare » = ensemble : dansez ensemble.",
        "act": {
          "scene": "obi",
          "line": "Mu yi rawa tare!",
          "npc": "obinna"
        }
      },
      {
        "id": "ha-k2c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Thatch roof\" in Hausa?",
        "questionFr": "Comment dit-on « Toit de chaume » en haoussa ?",
        "correctAnswer": "Jinka",
        "options": [
          "Jinka",
          "Ƙarfi",
          "Haɗin kai",
          "Hannu"
        ],
        "explain": "\"Jinka\" = a thatch roof (or a big bundle of thatch).",
        "explainFr": "« Jinka » = un toit de chaume (ou une grosse botte de chaume)."
      },
      {
        "id": "ha-k2c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Lift, carry\" in Hausa?",
        "questionFr": "Comment dit-on « Soulever, porter » en haoussa ?",
        "correctAnswer": "Ɗauka",
        "options": [
          "Ɗauka",
          "Hannu",
          "Ƙarfi",
          "Jinka"
        ],
        "explain": "\"Ɗauka\" = Lift, carry.",
        "explainFr": "« Ɗauka » = Soulever, porter."
      },
      {
        "id": "ha-k2c2-q12",
        "type": "type-answer",
        "question": "Type \"Unity\" in Hausa",
        "questionFr": "Écris « Unité » en haoussa",
        "correctAnswer": "Haɗin kai",
        "explain": "\"Haɗin kai\" = joining heads: unity.",
        "explainFr": "« Haɗin kai » = joindre les têtes : l'unité."
      },
      {
        "id": "ha-k2c2-q13",
        "type": "multiple-choice",
        "question": "Amina and Musa carry the big basket together. Which proverb fits?",
        "questionFr": "Amina et Musa portent le gros panier ensemble. Quel proverbe convient ?",
        "correctAnswer": "Hannu ɗaya ba ya ɗaukar jinka",
        "options": [
          "Hannu ɗaya ba ya ɗaukar jinka",
          "Rashin sani ya fi dare duhu",
          "Sai an jima",
          "Ba komai"
        ]
      },
      {
        "id": "ha-k2c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Unity\" in Hausa?",
        "questionFr": "Comment dit-on « Unité » en haoussa ?",
        "correctAnswer": "Haɗin kai",
        "options": [
          "Hannu",
          "Ƙarfi",
          "Jinka",
          "Haɗin kai"
        ],
        "explain": "\"Haɗin kai\" = joining heads: unity.",
        "explainFr": "« Haɗin kai » = joindre les têtes : l'unité."
      },
      {
        "id": "ha-k2c2-q15",
        "type": "type-answer",
        "question": "Type \"Thatch roof\" in Hausa",
        "questionFr": "Écris « Toit de chaume » en haoussa",
        "correctAnswer": "Jinka",
        "explain": "\"Jinka\" = a thatch roof (or a big bundle of thatch).",
        "explainFr": "« Jinka » = un toit de chaume (ou une grosse botte de chaume)."
      },
      {
        "id": "ha-k2c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Hausa?",
        "questionFr": "Comment dit-on « Ensemble » en haoussa ?",
        "correctAnswer": "Tare",
        "options": [
          "Ƙarfi",
          "Tare",
          "Ɗauka",
          "Haɗin kai"
        ],
        "explain": "\"Tare\" = Together.",
        "explainFr": "« Tare » = Ensemble."
      },
      {
        "id": "ha-k2c2-q17",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Ɗauki kwando, mu ɗauka tare.\"",
        "questionFr": "Fais ce que dit Amina : « Ɗauki kwando, mu ɗauka tare. »",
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
        "explain": "Carry it together.",
        "explainFr": "Portez-le ensemble.",
        "act": {
          "scene": "obi",
          "line": "Ɗauki kwando, mu ɗauka tare.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k2c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Strength\" in Hausa?",
        "questionFr": "Comment dit-on « Force » en haoussa ?",
        "correctAnswer": "Ƙarfi",
        "options": [
          "Haɗin kai",
          "Hannu",
          "Ƙarfi",
          "Ɗauka"
        ],
        "explain": "\"Ƙarfi\" = Strength.",
        "explainFr": "« Ƙarfi » = Force."
      },
      {
        "id": "ha-k2c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Hand\" in Hausa?",
        "questionFr": "Comment dit-on « Main » en haoussa ?",
        "correctAnswer": "Hannu",
        "options": [
          "Tare",
          "Ƙarfi",
          "Hannu",
          "Haɗin kai"
        ],
        "explain": "\"Hannu\" = Hand.",
        "explainFr": "« Hannu » = Main."
      },
      {
        "id": "ha-k2c2-q20",
        "type": "type-answer",
        "question": "Type \"Hand\" in Hausa",
        "questionFr": "Écris « Main » en haoussa",
        "correctAnswer": "Hannu",
        "explain": "\"Hannu\" = Hand.",
        "explainFr": "« Hannu » = Main."
      }
    ]
  },
  {
    "id": "ha-k2c-3",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Haƙuri maganin duniya: patience",
    "titleFr": "Haƙuri maganin duniya : la patience",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2c3-q1",
        "type": "multiple-choice",
        "question": "Amina's grandmother says \"Haƙuri maganin duniya.\" What does it mean?",
        "questionFr": "La grand-mère d'Amina dit « Haƙuri maganin duniya. » Que veut dire ce proverbe ?",
        "correctAnswer": "Patience is the cure for everything",
        "options": [
          "Patience is the cure for everything",
          "Medicine is expensive",
          "The world is big",
          "Talk is cheap"
        ],
        "correctAnswerFr": "La patience guérit tout",
        "optionsFr": [
          "La patience guérit tout",
          "Les remèdes coûtent cher",
          "Le monde est grand",
          "Les paroles ne coûtent rien"
        ],
        "explain": "\"Haƙuri\" = patience, \"maganin duniya\" = the medicine of the world: patience cures the world's troubles.",
        "explainFr": "« Haƙuri » = patience, « maganin duniya » = le remède du monde : la patience guérit les soucis du monde.",
        "talk": {
          "who": "ada",
          "line": "Haƙuri maganin duniya!",
          "reply": "Gaskiya ne!"
        }
      },
      {
        "id": "ha-k2c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Haƙuri\" mean?",
        "questionFr": "Que veut dire « Haƙuri » ?",
        "correctAnswer": "Patience",
        "options": [
          "Patience",
          "Pride, arrogance",
          "World",
          "Goodness, kindness"
        ],
        "correctAnswerFr": "Patience",
        "optionsFr": [
          "Patience",
          "Orgueil",
          "Monde",
          "Bonté"
        ],
        "explain": "\"Haƙuri\" = Patience.",
        "explainFr": "« Haƙuri » = Patience."
      },
      {
        "id": "ha-k2c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Magani\" mean?",
        "questionFr": "Que veut dire « Magani » ?",
        "correctAnswer": "Medicine, cure",
        "options": [
          "Patience",
          "Goodness, kindness",
          "Medicine, cure",
          "Character"
        ],
        "correctAnswerFr": "Remède",
        "optionsFr": [
          "Patience",
          "Bonté",
          "Remède",
          "Caractère"
        ],
        "explain": "\"Magani\" = Medicine, cure.",
        "explainFr": "« Magani » = Remède."
      },
      {
        "id": "ha-k2c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Duniya\" mean?",
        "questionFr": "Que veut dire « Duniya » ?",
        "correctAnswer": "World",
        "options": [
          "Medicine, cure",
          "Character",
          "World",
          "Patience"
        ],
        "correctAnswerFr": "Monde",
        "optionsFr": [
          "Remède",
          "Caractère",
          "Monde",
          "Patience"
        ],
        "explain": "\"Duniya\" = World.",
        "explainFr": "« Duniya » = Monde."
      },
      {
        "id": "ha-k2c3-q5",
        "type": "multiple-choice",
        "question": "Malam Garba says \"Sannu sannu ba ta hana zuwa.\" What does slowly-slowly NOT stop?",
        "questionFr": "Malam Garba dit « Sannu sannu ba ta hana zuwa. » Qu'est-ce que « doucement » n'empêche PAS ?",
        "correctAnswer": "Arriving",
        "options": [
          "Arriving",
          "Eating",
          "Sleeping",
          "Talking"
        ],
        "correctAnswerFr": "D'arriver",
        "optionsFr": [
          "D'arriver",
          "De manger",
          "De dormir",
          "De parler"
        ],
        "explain": "Here \"sannu sannu\" = slowly, slowly: going slowly still gets you there.",
        "explainFr": "Ici « sannu sannu » = doucement, doucement : en allant doucement, on arrive quand même.",
        "talk": {
          "who": "elder",
          "line": "Sannu sannu ba ta hana zuwa.",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Hali\" mean?",
        "questionFr": "Que veut dire « Hali » ?",
        "correctAnswer": "Character",
        "options": [
          "Character",
          "Goodness, kindness",
          "Patience",
          "Medicine, cure"
        ],
        "correctAnswerFr": "Caractère",
        "optionsFr": [
          "Caractère",
          "Bonté",
          "Patience",
          "Remède"
        ],
        "explain": "\"Hali\" = Character.",
        "explainFr": "« Hali » = Caractère."
      },
      {
        "id": "ha-k2c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Kirki\" mean?",
        "questionFr": "Que veut dire « Kirki » ?",
        "correctAnswer": "Goodness, kindness",
        "options": [
          "Character",
          "Patience",
          "World",
          "Goodness, kindness"
        ],
        "correctAnswerFr": "Bonté",
        "optionsFr": [
          "Caractère",
          "Patience",
          "Monde",
          "Bonté"
        ],
        "explain": "\"Kirki\" = Goodness, kindness.",
        "explainFr": "« Kirki » = Bonté."
      },
      {
        "id": "ha-k2c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Girman kai\" mean?",
        "questionFr": "Que veut dire « Girman kai » ?",
        "correctAnswer": "Pride, arrogance",
        "options": [
          "Goodness, kindness",
          "World",
          "Character",
          "Pride, arrogance"
        ],
        "correctAnswerFr": "Orgueil",
        "optionsFr": [
          "Bonté",
          "Monde",
          "Caractère",
          "Orgueil"
        ],
        "explain": "\"Girman kai\" = bigness of head: arrogance.",
        "explainFr": "« Girman kai » = grosseur de tête : l'orgueil."
      },
      {
        "id": "ha-k2c3-q9",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Tsaya! Yi haƙuri, zauna.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Tsaya! Yi haƙuri, zauna. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "\"Yi haƙuri\" here = be patient: sit and wait.",
        "explainFr": "« Yi haƙuri » ici = sois patient : assieds-toi et attends.",
        "act": {
          "scene": "obi",
          "line": "Tsaya! Yi haƙuri, zauna.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2c3-q10",
        "type": "type-answer",
        "question": "Type \"Medicine, cure\" in Hausa",
        "questionFr": "Écris « Remède » en haoussa",
        "correctAnswer": "Magani",
        "explain": "\"Magani\" = Medicine, cure.",
        "explainFr": "« Magani » = Remède."
      },
      {
        "id": "ha-k2c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Pride, arrogance\" in Hausa?",
        "questionFr": "Comment dit-on « Orgueil » en haoussa ?",
        "correctAnswer": "Girman kai",
        "options": [
          "Magani",
          "Hali",
          "Girman kai",
          "Haƙuri"
        ],
        "explain": "\"Girman kai\" = bigness of head: arrogance.",
        "explainFr": "« Girman kai » = grosseur de tête : l'orgueil."
      },
      {
        "id": "ha-k2c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Goodness, kindness\" in Hausa?",
        "questionFr": "Comment dit-on « Bonté » en haoussa ?",
        "correctAnswer": "Kirki",
        "options": [
          "Haƙuri",
          "Girman kai",
          "Magani",
          "Kirki"
        ],
        "explain": "\"Kirki\" = Goodness, kindness.",
        "explainFr": "« Kirki » = Bonté."
      },
      {
        "id": "ha-k2c3-q13",
        "type": "multiple-choice",
        "question": "Musa shares his food with a guest. Which word fits him?",
        "questionFr": "Musa partage son repas avec un invité. Quel mot lui convient ?",
        "correctAnswer": "Kirki",
        "options": [
          "Kirki",
          "Girman kai",
          "Duhu",
          "Ganga"
        ]
      },
      {
        "id": "ha-k2c3-q14",
        "type": "type-answer",
        "question": "Type \"World\" in Hausa",
        "questionFr": "Écris « Monde » en haoussa",
        "correctAnswer": "Duniya",
        "explain": "\"Duniya\" = World.",
        "explainFr": "« Duniya » = Monde."
      },
      {
        "id": "ha-k2c3-q15",
        "type": "type-answer",
        "question": "Type \"Patience\" in Hausa",
        "questionFr": "Écris « Patience » en haoussa",
        "correctAnswer": "Haƙuri",
        "explain": "\"Haƙuri\" = Patience.",
        "explainFr": "« Haƙuri » = Patience."
      },
      {
        "id": "ha-k2c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"World\" in Hausa?",
        "questionFr": "Comment dit-on « Monde » en haoussa ?",
        "correctAnswer": "Duniya",
        "options": [
          "Magani",
          "Haƙuri",
          "Girman kai",
          "Duniya"
        ],
        "explain": "\"Duniya\" = World.",
        "explainFr": "« Duniya » = Monde."
      },
      {
        "id": "ha-k2c3-q17",
        "type": "multiple-choice",
        "question": "Which is the OPPOSITE of good character?",
        "questionFr": "Quel est le CONTRAIRE du bon caractère ?",
        "correctAnswer": "Girman kai",
        "options": [
          "Girman kai",
          "Haƙuri",
          "Kirki",
          "Hikima"
        ],
        "explain": "Girman kai = pride, arrogance.",
        "explainFr": "Girman kai = orgueil."
      },
      {
        "id": "ha-k2c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Patience\" in Hausa?",
        "questionFr": "Comment dit-on « Patience » en haoussa ?",
        "correctAnswer": "Haƙuri",
        "options": [
          "Haƙuri",
          "Magani",
          "Duniya",
          "Kirki"
        ],
        "explain": "\"Haƙuri\" = Patience.",
        "explainFr": "« Haƙuri » = Patience."
      },
      {
        "id": "ha-k2c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Medicine, cure\" in Hausa?",
        "questionFr": "Comment dit-on « Remède » en haoussa ?",
        "correctAnswer": "Magani",
        "options": [
          "Haƙuri",
          "Hali",
          "Magani",
          "Kirki"
        ],
        "explain": "\"Magani\" = Medicine, cure.",
        "explainFr": "« Magani » = Remède."
      },
      {
        "id": "ha-k2c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Character\" in Hausa?",
        "questionFr": "Comment dit-on « Caractère » en haoussa ?",
        "correctAnswer": "Hali",
        "options": [
          "Haƙuri",
          "Hali",
          "Duniya",
          "Magani"
        ],
        "explain": "\"Hali\" = Character.",
        "explainFr": "« Hali » = Caractère."
      }
    ]
  },
  {
    "id": "ha-k2c-4",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Zomo da gona: effort and harvest",
    "titleFr": "Zomo da gona : effort et récolte",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2c4-q1",
        "type": "multiple-choice",
        "question": "Malam Garba: \"Zomo ba ya kamuwa daga zaune.\" What does it teach?",
        "questionFr": "Malam Garba : « Zomo ba ya kamuwa daga zaune. » Que nous apprend ce proverbe ?",
        "correctAnswer": "You must get up and work for what you want",
        "options": [
          "You must get up and work for what you want",
          "Hares are lazy",
          "Never sit down",
          "Do not eat hare"
        ],
        "correctAnswerFr": "Il faut se lever et travailler pour ce qu'on veut",
        "optionsFr": [
          "Il faut se lever et travailler pour ce qu'on veut",
          "Les lièvres sont paresseux",
          "Ne t'assieds jamais",
          "Ne mange pas de lièvre"
        ],
        "explain": "\"A hare is not caught by someone sitting down\": nothing comes without effort (ƙoƙari).",
        "explainFr": "« On n'attrape pas le lièvre en restant assis » : rien ne vient sans effort (ƙoƙari).",
        "talk": {
          "who": "elder",
          "line": "Zomo ba ya kamuwa daga zaune.",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Zomo\" mean?",
        "questionFr": "Que veut dire « Zomo » ?",
        "correctAnswer": "Hare",
        "options": [
          "Harvest",
          "Effort",
          "Hare",
          "Sow, plant"
        ],
        "correctAnswerFr": "Lièvre",
        "optionsFr": [
          "Récolter",
          "Effort",
          "Lièvre",
          "Semer, planter"
        ],
        "explain": "\"Zomo\" = Hare.",
        "explainFr": "« Zomo » = Lièvre."
      },
      {
        "id": "ha-k2c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Shuka\" mean?",
        "questionFr": "Que veut dire « Shuka » ?",
        "correctAnswer": "Sow, plant",
        "options": [
          "Farming",
          "Sow, plant",
          "Effort",
          "Farm"
        ],
        "correctAnswerFr": "Semer, planter",
        "optionsFr": [
          "Agriculture",
          "Semer, planter",
          "Effort",
          "Champ"
        ],
        "explain": "\"Shuka\" = Sow, plant.",
        "explainFr": "« Shuka » = Semer, planter."
      },
      {
        "id": "ha-k2c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Girba\" mean?",
        "questionFr": "Que veut dire « Girba » ?",
        "correctAnswer": "Harvest",
        "options": [
          "Farming",
          "Farm",
          "Effort",
          "Harvest"
        ],
        "correctAnswerFr": "Récolter",
        "optionsFr": [
          "Agriculture",
          "Champ",
          "Effort",
          "Récolter"
        ],
        "explain": "\"Girba\" = Harvest.",
        "explainFr": "« Girba » = Récolter."
      },
      {
        "id": "ha-k2c4-q5",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Tashi! Mu je gona.\"",
        "questionFr": "Fais ce que dit Musa : « Tashi! Mu je gona. »",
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
        "explain": "\"Mu je gona\" = let us go to the farm.",
        "explainFr": "« Mu je gona » = allons au champ.",
        "act": {
          "scene": "obi",
          "line": "Tashi! Mu je gona.",
          "npc": "ugo",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-k2c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Gona\" mean?",
        "questionFr": "Que veut dire « Gona » ?",
        "correctAnswer": "Farm",
        "options": [
          "Farm",
          "Hare",
          "Sow, plant",
          "Farming"
        ],
        "correctAnswerFr": "Champ",
        "optionsFr": [
          "Champ",
          "Lièvre",
          "Semer, planter",
          "Agriculture"
        ],
        "explain": "\"Gona\" = Farm.",
        "explainFr": "« Gona » = Champ."
      },
      {
        "id": "ha-k2c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Noma\" mean?",
        "questionFr": "Que veut dire « Noma » ?",
        "correctAnswer": "Farming",
        "options": [
          "Sow, plant",
          "Effort",
          "Farming",
          "Harvest"
        ],
        "correctAnswerFr": "Agriculture",
        "optionsFr": [
          "Semer, planter",
          "Effort",
          "Agriculture",
          "Récolter"
        ],
        "explain": "\"Noma\" = Farming.",
        "explainFr": "« Noma » = Agriculture."
      },
      {
        "id": "ha-k2c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Ƙoƙari\" mean?",
        "questionFr": "Que veut dire « Ƙoƙari » ?",
        "correctAnswer": "Effort",
        "options": [
          "Effort",
          "Sow, plant",
          "Hare",
          "Farm"
        ],
        "correctAnswerFr": "Effort",
        "optionsFr": [
          "Effort",
          "Semer, planter",
          "Lièvre",
          "Champ"
        ],
        "explain": "\"Ƙoƙari\" = Effort.",
        "explainFr": "« Ƙoƙari » = Effort."
      },
      {
        "id": "ha-k2c4-q9",
        "type": "multiple-choice",
        "question": "\"Abin da ka shuka, shi za ka girba.\" What will you harvest?",
        "questionFr": "« Abin da ka shuka, shi za ka girba. » Que vas-tu récolter ?",
        "correctAnswer": "What you planted",
        "options": [
          "What you planted",
          "Nothing",
          "Your friend's yams",
          "Only kola"
        ],
        "correctAnswerFr": "Ce que tu as planté",
        "optionsFr": [
          "Ce que tu as planté",
          "Rien",
          "Les ignames de ton ami",
          "Seulement de la kola"
        ],
        "explain": "\"What you sow is what you will harvest\": good deeds bring good, bad deeds bring bad.",
        "explainFr": "« Ce que tu sèmes, c'est ce que tu récolteras » : le bien appelle le bien, le mal appelle le mal."
      },
      {
        "id": "ha-k2c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Sow, plant\" in Hausa?",
        "questionFr": "Comment dit-on « Semer, planter » en haoussa ?",
        "correctAnswer": "Shuka",
        "options": [
          "Shuka",
          "Ƙoƙari",
          "Zomo",
          "Noma"
        ],
        "explain": "\"Shuka\" = Sow, plant.",
        "explainFr": "« Shuka » = Semer, planter."
      },
      {
        "id": "ha-k2c4-q11",
        "type": "type-answer",
        "question": "Type \"Sow, plant\" in Hausa",
        "questionFr": "Écris « Semer, planter » en haoussa",
        "correctAnswer": "Shuka",
        "explain": "\"Shuka\" = Sow, plant.",
        "explainFr": "« Shuka » = Semer, planter."
      },
      {
        "id": "ha-k2c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Farm\" in Hausa?",
        "questionFr": "Comment dit-on « Champ » en haoussa ?",
        "correctAnswer": "Gona",
        "options": [
          "Shuka",
          "Noma",
          "Gona",
          "Zomo"
        ],
        "explain": "\"Gona\" = Farm.",
        "explainFr": "« Gona » = Champ."
      },
      {
        "id": "ha-k2c4-q13",
        "type": "multiple-choice",
        "question": "Which proverb tells a lazy boy to get up and try?",
        "questionFr": "Quel proverbe dit à un garçon paresseux de se lever et d'essayer ?",
        "correctAnswer": "Zomo ba ya kamuwa daga zaune",
        "options": [
          "Zomo ba ya kamuwa daga zaune",
          "Haƙuri maganin duniya",
          "Rashin sani ya fi dare duhu",
          "Ba komai"
        ]
      },
      {
        "id": "ha-k2c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Harvest\" in Hausa?",
        "questionFr": "Comment dit-on « Récolter » en haoussa ?",
        "correctAnswer": "Girba",
        "options": [
          "Zomo",
          "Girba",
          "Gona",
          "Shuka"
        ],
        "explain": "\"Girba\" = Harvest.",
        "explainFr": "« Girba » = Récolter."
      },
      {
        "id": "ha-k2c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Effort\" in Hausa?",
        "questionFr": "Comment dit-on « Effort » en haoussa ?",
        "correctAnswer": "Ƙoƙari",
        "options": [
          "Ƙoƙari",
          "Zomo",
          "Shuka",
          "Gona"
        ],
        "explain": "\"Ƙoƙari\" = Effort.",
        "explainFr": "« Ƙoƙari » = Effort."
      },
      {
        "id": "ha-k2c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Hare\" in Hausa?",
        "questionFr": "Comment dit-on « Lièvre » en haoussa ?",
        "correctAnswer": "Zomo",
        "options": [
          "Girba",
          "Shuka",
          "Zomo",
          "Gona"
        ],
        "explain": "\"Zomo\" = Hare.",
        "explainFr": "« Zomo » = Lièvre."
      },
      {
        "id": "ha-k2c4-q17",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Ga doya daga gona. Karɓa.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Ga doya daga gona. Karɓa. »",
        "correctAnswer": "Take the yam",
        "options": [
          "Bring water",
          "Take the yam",
          "Bring the yam",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Prends l'igname",
        "optionsFr": [
          "Apporte de l'eau",
          "Prends l'igname",
          "Apporte l'igname",
          "Ramasse le panier"
        ],
        "explain": "Malam Garba gives you a yam from his farm: take it.",
        "explainFr": "Malam Garba te donne une igname de son champ : prends-la.",
        "act": {
          "scene": "obi",
          "line": "Ga doya daga gona. Karɓa.",
          "npc": "elder",
          "start": {
            "held": [
              "yam"
            ]
          }
        }
      },
      {
        "id": "ha-k2c4-q18",
        "type": "type-answer",
        "question": "Type \"Hare\" in Hausa",
        "questionFr": "Écris « Lièvre » en haoussa",
        "correctAnswer": "Zomo",
        "explain": "\"Zomo\" = Hare.",
        "explainFr": "« Zomo » = Lièvre."
      },
      {
        "id": "ha-k2c4-q19",
        "type": "type-answer",
        "question": "Type \"Harvest\" in Hausa",
        "questionFr": "Écris « Récolter » en haoussa",
        "correctAnswer": "Girba",
        "explain": "\"Girba\" = Harvest.",
        "explainFr": "« Girba » = Récolter."
      },
      {
        "id": "ha-k2c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Farming\" in Hausa?",
        "questionFr": "Comment dit-on « Agriculture » en haoussa ?",
        "correctAnswer": "Noma",
        "options": [
          "Ƙoƙari",
          "Zomo",
          "Noma",
          "Shuka"
        ],
        "explain": "\"Noma\" = Farming.",
        "explainFr": "« Noma » = Agriculture."
      }
    ]
  },
  {
    "id": "ha-k2c-5",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the proverb chest",
    "titleFr": "Révision : le coffre des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2c5-q1",
        "type": "type-answer",
        "question": "Type \"Patience\" in Hausa",
        "questionFr": "Écris « Patience » en haoussa",
        "correctAnswer": "Haƙuri",
        "explain": "\"Haƙuri\" = Patience.",
        "explainFr": "« Haƙuri » = Patience."
      },
      {
        "id": "ha-k2c5-q2",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Hausa",
        "questionFr": "Écris « Sagesse » en haoussa",
        "correctAnswer": "Hikima",
        "explain": "\"Hikima\" = Wisdom.",
        "explainFr": "« Hikima » = Sagesse."
      },
      {
        "id": "ha-k2c5-q3",
        "type": "multiple-choice",
        "question": "In the proverb, what is the one hand like?",
        "questionFr": "Dans le proverbe, à quoi ressemble la main seule ?",
        "correctAnswer": "One person working alone",
        "options": [
          "One person working alone",
          "A drum",
          "A king",
          "A yam"
        ],
        "correctAnswerFr": "Une personne qui travaille seule",
        "optionsFr": [
          "Une personne qui travaille seule",
          "Un tambour",
          "Un roi",
          "Une igname"
        ]
      },
      {
        "id": "ha-k2c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Zomo\" mean?",
        "questionFr": "Que veut dire « Zomo » ?",
        "correctAnswer": "Hare",
        "options": [
          "Harvest",
          "Effort",
          "Hare",
          "Sow, plant"
        ],
        "correctAnswerFr": "Lièvre",
        "optionsFr": [
          "Récolter",
          "Effort",
          "Lièvre",
          "Semer, planter"
        ],
        "explain": "\"Zomo\" = Hare.",
        "explainFr": "« Zomo » = Lièvre."
      },
      {
        "id": "ha-k2c5-q5",
        "type": "multiple-choice",
        "question": "What does \"Ƙarfi\" mean?",
        "questionFr": "Que veut dire « Ƙarfi » ?",
        "correctAnswer": "Strength",
        "options": [
          "Thatch roof",
          "Hand",
          "Unity",
          "Strength"
        ],
        "correctAnswerFr": "Force",
        "optionsFr": [
          "Toit de chaume",
          "Main",
          "Unité",
          "Force"
        ],
        "explain": "\"Ƙarfi\" = Strength.",
        "explainFr": "« Ƙarfi » = Force."
      },
      {
        "id": "ha-k2c5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Proverb\" in Hausa?",
        "questionFr": "Comment dit-on « Proverbe » en haoussa ?",
        "correctAnswer": "Karin magana",
        "options": [
          "Ma'ana",
          "Hikima",
          "Karin magana",
          "Magana"
        ],
        "explain": "\"Karin magana\" = a proverb: a few words that carry a lot of meaning.",
        "explainFr": "« Karin magana » = un proverbe : peu de mots qui portent beaucoup de sens."
      },
      {
        "id": "ha-k2c5-q7",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Tsaya! Yi haƙuri, zauna.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Tsaya! Yi haƙuri, zauna. »",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Bring the kola"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Apporte la kola"
        ],
        "explain": "\"Yi haƙuri\" here = be patient: sit and wait.",
        "explainFr": "« Yi haƙuri » ici = sois patient : assieds-toi et attends.",
        "act": {
          "scene": "obi",
          "line": "Tsaya! Yi haƙuri, zauna.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2c5-q8",
        "type": "multiple-choice",
        "question": "Amina and Musa carry the big basket together. Which proverb fits?",
        "questionFr": "Amina et Musa portent le gros panier ensemble. Quel proverbe convient ?",
        "correctAnswer": "Hannu ɗaya ba ya ɗaukar jinka",
        "options": [
          "Hannu ɗaya ba ya ɗaukar jinka",
          "Rashin sani ya fi dare duhu",
          "Sai an jima",
          "Ba komai"
        ]
      },
      {
        "id": "ha-k2c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Hannu\" mean?",
        "questionFr": "Que veut dire « Hannu » ?",
        "correctAnswer": "Hand",
        "options": [
          "Hand",
          "Lift, carry",
          "Together",
          "Strength"
        ],
        "correctAnswerFr": "Main",
        "optionsFr": [
          "Main",
          "Soulever, porter",
          "Ensemble",
          "Force"
        ],
        "explain": "\"Hannu\" = Hand.",
        "explainFr": "« Hannu » = Main."
      },
      {
        "id": "ha-k2c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Harvest\" in Hausa?",
        "questionFr": "Comment dit-on « Récolter » en haoussa ?",
        "correctAnswer": "Girba",
        "options": [
          "Zomo",
          "Girba",
          "Gona",
          "Shuka"
        ],
        "explain": "\"Girba\" = Harvest.",
        "explainFr": "« Girba » = Récolter."
      },
      {
        "id": "ha-k2c5-q11",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Zauna, mu yi magana.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Zauna, mu yi magana. »",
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
        "explain": "\"Mu yi magana\" = let us talk.",
        "explainFr": "« Mu yi magana » = parlons.",
        "act": {
          "scene": "obi",
          "line": "Zauna, mu yi magana.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2c5-q12",
        "type": "type-answer",
        "question": "Type \"Medicine, cure\" in Hausa",
        "questionFr": "Écris « Remède » en haoussa",
        "correctAnswer": "Magani",
        "explain": "\"Magani\" = Medicine, cure.",
        "explainFr": "« Magani » = Remède."
      },
      {
        "id": "ha-k2c5-q13",
        "type": "multiple-choice",
        "question": "Which proverb tells a lazy boy to get up and try?",
        "questionFr": "Quel proverbe dit à un garçon paresseux de se lever et d'essayer ?",
        "correctAnswer": "Zomo ba ya kamuwa daga zaune",
        "options": [
          "Zomo ba ya kamuwa daga zaune",
          "Haƙuri maganin duniya",
          "Rashin sani ya fi dare duhu",
          "Ba komai"
        ]
      },
      {
        "id": "ha-k2c5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Character\" in Hausa?",
        "questionFr": "Comment dit-on « Caractère » en haoussa ?",
        "correctAnswer": "Hali",
        "options": [
          "Haƙuri",
          "Hali",
          "Duniya",
          "Magani"
        ],
        "explain": "\"Hali\" = Character.",
        "explainFr": "« Hali » = Caractère."
      },
      {
        "id": "ha-k2c5-q15",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Ga doya daga gona. Karɓa.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Ga doya daga gona. Karɓa. »",
        "correctAnswer": "Take the yam",
        "options": [
          "Bring water",
          "Take the yam",
          "Bring the yam",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Prends l'igname",
        "optionsFr": [
          "Apporte de l'eau",
          "Prends l'igname",
          "Apporte l'igname",
          "Ramasse le panier"
        ],
        "explain": "Malam Garba gives you a yam from his farm: take it.",
        "explainFr": "Malam Garba te donne une igname de son champ : prends-la.",
        "act": {
          "scene": "obi",
          "line": "Ga doya daga gona. Karɓa.",
          "npc": "elder",
          "start": {
            "held": [
              "yam"
            ]
          }
        }
      },
      {
        "id": "ha-k2c5-q16",
        "type": "type-answer",
        "question": "Type \"Speech, talk\" in Hausa",
        "questionFr": "Écris « Parole » en haoussa",
        "correctAnswer": "Magana",
        "explain": "\"Magana\" = Speech, talk.",
        "explainFr": "« Magana » = Parole."
      },
      {
        "id": "ha-k2c5-q17",
        "type": "multiple-choice",
        "question": "What does \"Ma'ana\" mean?",
        "questionFr": "Que veut dire « Ma'ana » ?",
        "correctAnswer": "Meaning",
        "options": [
          "Speech, talk",
          "Meaning",
          "Knowing, knowledge",
          "Darkness"
        ],
        "correctAnswerFr": "Sens",
        "optionsFr": [
          "Parole",
          "Sens",
          "Savoir",
          "Obscurité"
        ],
        "explain": "\"Ma'ana\" = Meaning.",
        "explainFr": "« Ma'ana » = Sens."
      },
      {
        "id": "ha-k2c5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Farming\" in Hausa?",
        "questionFr": "Comment dit-on « Agriculture » en haoussa ?",
        "correctAnswer": "Noma",
        "options": [
          "Ƙoƙari",
          "Zomo",
          "Noma",
          "Shuka"
        ],
        "explain": "\"Noma\" = Farming.",
        "explainFr": "« Noma » = Agriculture."
      },
      {
        "id": "ha-k2c5-q19",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Ɗauki kwando, mu ɗauka tare.\"",
        "questionFr": "Fais ce que dit Amina : « Ɗauki kwando, mu ɗauka tare. »",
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
        "explain": "Carry it together.",
        "explainFr": "Portez-le ensemble.",
        "act": {
          "scene": "obi",
          "line": "Ɗauki kwando, mu ɗauka tare.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k2c5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Goodness, kindness\" in Hausa?",
        "questionFr": "Comment dit-on « Bonté » en haoussa ?",
        "correctAnswer": "Kirki",
        "options": [
          "Haƙuri",
          "Girman kai",
          "Magani",
          "Kirki"
        ],
        "explain": "\"Kirki\" = Goodness, kindness.",
        "explainFr": "« Kirki » = Bonté."
      }
    ]
  },
  {
    "id": "ha-k2c-6",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Karin magana da dare: proverbs at night",
    "titleFr": "Karin magana da dare : proverbes la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2c6-q1",
        "type": "multiple-choice",
        "question": "Night at the palace. The elders tell proverbs. Malam Garba starts: \"Rashin sani...\" What comes next?",
        "questionFr": "La nuit au palais. Les anciens disent des proverbes. Malam Garba commence : « Rashin sani... » Quelle est la suite ?",
        "correctAnswer": "is darker than night",
        "options": [
          "is darker than night",
          "is the cure for everything",
          "can not lift a roof",
          "is not caught sitting down"
        ],
        "correctAnswerFr": "est plus sombre que la nuit",
        "optionsFr": [
          "est plus sombre que la nuit",
          "guérit tout",
          "ne soulève pas un toit",
          "ne s'attrape pas assis"
        ],
        "talk": {
          "who": "elder",
          "line": "Rashin sani...",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Zomo\" mean?",
        "questionFr": "Que veut dire « Zomo » ?",
        "correctAnswer": "Hare",
        "options": [
          "Harvest",
          "Effort",
          "Hare",
          "Sow, plant"
        ],
        "correctAnswerFr": "Lièvre",
        "optionsFr": [
          "Récolter",
          "Effort",
          "Lièvre",
          "Semer, planter"
        ],
        "explain": "\"Zomo\" = Hare.",
        "explainFr": "« Zomo » = Lièvre."
      },
      {
        "id": "ha-k2c6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Hand\" in Hausa?",
        "questionFr": "Comment dit-on « Main » en haoussa ?",
        "correctAnswer": "Hannu",
        "options": [
          "Tare",
          "Ƙarfi",
          "Hannu",
          "Haɗin kai"
        ],
        "explain": "\"Hannu\" = Hand.",
        "explainFr": "« Hannu » = Main."
      },
      {
        "id": "ha-k2c6-q4",
        "type": "multiple-choice",
        "question": "Do what Amina says: \"Zauna, mu ji karin magana.\"",
        "questionFr": "Fais ce que dit Amina : « Zauna, mu ji karin magana. »",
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
        "explain": "\"Mu ji\" = let us hear.",
        "explainFr": "« Mu ji » = écoutons.",
        "act": {
          "scene": "obi",
          "line": "Zauna, mu ji karin magana.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k2c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Thatch roof\" in Hausa?",
        "questionFr": "Comment dit-on « Toit de chaume » en haoussa ?",
        "correctAnswer": "Jinka",
        "options": [
          "Jinka",
          "Ƙarfi",
          "Haɗin kai",
          "Hannu"
        ],
        "explain": "\"Jinka\" = a thatch roof (or a big bundle of thatch).",
        "explainFr": "« Jinka » = un toit de chaume (ou une grosse botte de chaume)."
      },
      {
        "id": "ha-k2c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Ma'ana\" mean?",
        "questionFr": "Que veut dire « Ma'ana » ?",
        "correctAnswer": "Meaning",
        "options": [
          "Speech, talk",
          "Meaning",
          "Knowing, knowledge",
          "Darkness"
        ],
        "correctAnswerFr": "Sens",
        "optionsFr": [
          "Parole",
          "Sens",
          "Savoir",
          "Obscurité"
        ],
        "explain": "\"Ma'ana\" = Meaning.",
        "explainFr": "« Ma'ana » = Sens."
      },
      {
        "id": "ha-k2c6-q7",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Kawo wa dattijo goro.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Kawo wa dattijo goro. »",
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
        "explain": "Kola for the elders.",
        "explainFr": "La kola pour les anciens.",
        "act": {
          "scene": "obi",
          "line": "Kawo wa dattijo goro.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Lift, carry\" in Hausa?",
        "questionFr": "Comment dit-on « Soulever, porter » en haoussa ?",
        "correctAnswer": "Ɗauka",
        "options": [
          "Ɗauka",
          "Hannu",
          "Ƙarfi",
          "Jinka"
        ],
        "explain": "\"Ɗauka\" = Lift, carry.",
        "explainFr": "« Ɗauka » = Soulever, porter."
      },
      {
        "id": "ha-k2c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Proverb\" in Hausa?",
        "questionFr": "Comment dit-on « Proverbe » en haoussa ?",
        "correctAnswer": "Karin magana",
        "options": [
          "Ma'ana",
          "Hikima",
          "Karin magana",
          "Magana"
        ],
        "explain": "\"Karin magana\" = a proverb: a few words that carry a lot of meaning.",
        "explainFr": "« Karin magana » = un proverbe : peu de mots qui portent beaucoup de sens."
      },
      {
        "id": "ha-k2c6-q10",
        "type": "multiple-choice",
        "question": "Sani drums and says \"Hannu ɗaya...\" What is the proverb about?",
        "questionFr": "Sani joue et dit « Hannu ɗaya... » De quoi parle le proverbe ?",
        "correctAnswer": "Unity",
        "options": [
          "Unity",
          "Food",
          "Sleep",
          "Money"
        ],
        "correctAnswerFr": "L'unité",
        "optionsFr": [
          "L'unité",
          "La nourriture",
          "Le sommeil",
          "L'argent"
        ],
        "talk": {
          "who": "obinna",
          "line": "Hannu ɗaya ba ya ɗaukar jinka!",
          "wave": true
        }
      },
      {
        "id": "ha-k2c6-q11",
        "type": "type-answer",
        "question": "Type \"World\" in Hausa",
        "questionFr": "Écris « Monde » en haoussa",
        "correctAnswer": "Duniya",
        "explain": "\"Duniya\" = World.",
        "explainFr": "« Duniya » = Monde."
      },
      {
        "id": "ha-k2c6-q12",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Hausa",
        "questionFr": "Écris « Sagesse » en haoussa",
        "correctAnswer": "Hikima",
        "explain": "\"Hikima\" = Wisdom.",
        "explainFr": "« Hikima » = Sagesse."
      },
      {
        "id": "ha-k2c6-q13",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Ina jin ƙishirwa. Kawo ruwa.\"",
        "questionFr": "Fais ce que dit Musa : « Ina jin ƙishirwa. Kawo ruwa. »",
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
        "explain": "Musa is thirsty after the drumming.",
        "explainFr": "Musa a soif après la musique.",
        "act": {
          "scene": "obi",
          "line": "Ina jin ƙishirwa. Kawo ruwa.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k2c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Duhu\" mean?",
        "questionFr": "Que veut dire « Duhu » ?",
        "correctAnswer": "Darkness",
        "options": [
          "Knowing, knowledge",
          "Speech, talk",
          "Proverb",
          "Darkness"
        ],
        "correctAnswerFr": "Obscurité",
        "optionsFr": [
          "Savoir",
          "Parole",
          "Proverbe",
          "Obscurité"
        ],
        "explain": "\"Duhu\" = Darkness.",
        "explainFr": "« Duhu » = Obscurité."
      },
      {
        "id": "ha-k2c6-q15",
        "type": "type-answer",
        "question": "Type \"Sow, plant\" in Hausa",
        "questionFr": "Écris « Semer, planter » en haoussa",
        "correctAnswer": "Shuka",
        "explain": "\"Shuka\" = Sow, plant.",
        "explainFr": "« Shuka » = Semer, planter."
      },
      {
        "id": "ha-k2c6-q16",
        "type": "multiple-choice",
        "question": "Amina waits calmly for her turn. Malam Garba says \"Haƙuri maganin duniya.\" Why?",
        "questionFr": "Amina attend calmement son tour. Malam Garba dit « Haƙuri maganin duniya. » Pourquoi ?",
        "correctAnswer": "She is patient",
        "options": [
          "She is patient",
          "Her clothes are new",
          "She is tall",
          "She is rich"
        ],
        "correctAnswerFr": "Elle est patiente",
        "optionsFr": [
          "Elle est patiente",
          "Ses habits sont neufs",
          "Elle est grande",
          "Elle est riche"
        ]
      },
      {
        "id": "ha-k2c6-q17",
        "type": "multiple-choice",
        "question": "What does \"Jinka\" mean?",
        "questionFr": "Que veut dire « Jinka » ?",
        "correctAnswer": "Thatch roof",
        "options": [
          "Unity",
          "Together",
          "Strength",
          "Thatch roof"
        ],
        "correctAnswerFr": "Toit de chaume",
        "optionsFr": [
          "Unité",
          "Ensemble",
          "Force",
          "Toit de chaume"
        ],
        "explain": "\"Jinka\" = a thatch roof (or a big bundle of thatch).",
        "explainFr": "« Jinka » = un toit de chaume (ou une grosse botte de chaume)."
      },
      {
        "id": "ha-k2c6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Darkness\" in Hausa?",
        "questionFr": "Comment dit-on « Obscurité » en haoussa ?",
        "correctAnswer": "Duhu",
        "options": [
          "Ma'ana",
          "Magana",
          "Karin magana",
          "Duhu"
        ],
        "explain": "\"Duhu\" = Darkness.",
        "explainFr": "« Duhu » = Obscurité."
      },
      {
        "id": "ha-k2c6-q19",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Tashi. Sai da safe!\"",
        "questionFr": "Fais ce que dit Malam Garba : « Tashi. Sai da safe! »",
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
        "explain": "Stand to say good night to Malam Garba.",
        "explainFr": "Lève-toi pour dire bonne nuit à Malam Garba.",
        "act": {
          "scene": "obi",
          "line": "Tashi. Sai da safe!",
          "npc": "elder",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ha-k2c6-q20",
        "type": "multiple-choice",
        "question": "What does \"Haɗin kai\" mean?",
        "questionFr": "Que veut dire « Haɗin kai » ?",
        "correctAnswer": "Unity",
        "options": [
          "Together",
          "Unity",
          "Hand",
          "Lift, carry"
        ],
        "correctAnswerFr": "Unité",
        "optionsFr": [
          "Ensemble",
          "Unité",
          "Main",
          "Soulever, porter"
        ],
        "explain": "\"Haɗin kai\" = joining heads: unity.",
        "explainFr": "« Haɗin kai » = joindre les têtes : l'unité."
      }
    ]
  },
  {
    "id": "ha-k2c-7",
    "stageId": "hausa-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Jarrabawar karin magana: the proverb test",
    "titleFr": "Jarrabawar karin magana : l'épreuve des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k2c7-q1",
        "type": "multiple-choice",
        "question": "Malam Garba's proverb test: \"Haƙuri maganin...\"",
        "questionFr": "L'épreuve des proverbes : « Haƙuri maganin... »",
        "correctAnswer": "duniya",
        "options": [
          "duniya",
          "jinka",
          "hannu",
          "ganga"
        ],
        "explain": "Haƙuri maganin duniya = patience is the cure for (all) the world.",
        "explainFr": "Haƙuri maganin duniya = la patience guérit le monde.",
        "talk": {
          "who": "elder",
          "line": "Haƙuri maganin...?",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k2c7-m1",
        "type": "type-answer",
        "question": "Type \"Unity\" in Hausa",
        "questionFr": "Écris « Unité » en haoussa",
        "correctAnswer": "Haɗin kai",
        "explain": "\"Haɗin kai\" = joining heads: unity.",
        "explainFr": "« Haɗin kai » = joindre les têtes : l'unité."
      },
      {
        "id": "ha-k2c7-m2",
        "type": "multiple-choice",
        "question": "What does \"Hikima\" mean?",
        "questionFr": "Que veut dire « Hikima » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Speech, talk",
          "Proverb",
          "Wisdom",
          "Knowing, knowledge"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Parole",
          "Proverbe",
          "Sagesse",
          "Savoir"
        ],
        "explain": "\"Hikima\" = Wisdom.",
        "explainFr": "« Hikima » = Sagesse."
      },
      {
        "id": "ha-k2c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Knowing, knowledge\" in Hausa?",
        "questionFr": "Comment dit-on « Savoir » en haoussa ?",
        "correctAnswer": "Sani",
        "options": [
          "Karin magana",
          "Duhu",
          "Sani",
          "Hikima"
        ],
        "explain": "\"Sani\" = knowing (it is also a boy's name, like our drummer).",
        "explainFr": "« Sani » = le savoir (c'est aussi un prénom, comme notre tambourineur)."
      },
      {
        "id": "ha-k2c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Hand\" in Hausa?",
        "questionFr": "Comment dit-on « Main » en haoussa ?",
        "correctAnswer": "Hannu",
        "options": [
          "Tare",
          "Ƙarfi",
          "Hannu",
          "Haɗin kai"
        ],
        "explain": "\"Hannu\" = Hand.",
        "explainFr": "« Hannu » = Main."
      },
      {
        "id": "ha-k2c7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Effort\" in Hausa?",
        "questionFr": "Comment dit-on « Effort » en haoussa ?",
        "correctAnswer": "Ƙoƙari",
        "options": [
          "Ƙoƙari",
          "Zomo",
          "Shuka",
          "Gona"
        ],
        "explain": "\"Ƙoƙari\" = Effort.",
        "explainFr": "« Ƙoƙari » = Effort."
      },
      {
        "id": "ha-k2c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Farming\" in Hausa?",
        "questionFr": "Comment dit-on « Agriculture » en haoussa ?",
        "correctAnswer": "Noma",
        "options": [
          "Ƙoƙari",
          "Zomo",
          "Noma",
          "Shuka"
        ],
        "explain": "\"Noma\" = Farming.",
        "explainFr": "« Noma » = Agriculture."
      },
      {
        "id": "ha-k2c7-m7",
        "type": "multiple-choice",
        "question": "Do what Musa says: \"Ina jin ƙishirwa. Kawo ruwa.\"",
        "questionFr": "Fais ce que dit Musa : « Ina jin ƙishirwa. Kawo ruwa. »",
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
        "explain": "Musa is thirsty after the drumming.",
        "explainFr": "Musa a soif après la musique.",
        "act": {
          "scene": "obi",
          "line": "Ina jin ƙishirwa. Kawo ruwa.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k2c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Sow, plant\" in Hausa?",
        "questionFr": "Comment dit-on « Semer, planter » en haoussa ?",
        "correctAnswer": "Shuka",
        "options": [
          "Shuka",
          "Ƙoƙari",
          "Zomo",
          "Noma"
        ],
        "explain": "\"Shuka\" = Sow, plant.",
        "explainFr": "« Shuka » = Semer, planter."
      },
      {
        "id": "ha-k2c7-m9",
        "type": "multiple-choice",
        "question": "What does \"Magana\" mean?",
        "questionFr": "Que veut dire « Magana » ?",
        "correctAnswer": "Speech, talk",
        "options": [
          "Proverb",
          "Wisdom",
          "Speech, talk",
          "Knowing, knowledge"
        ],
        "correctAnswerFr": "Parole",
        "optionsFr": [
          "Proverbe",
          "Sagesse",
          "Parole",
          "Savoir"
        ],
        "explain": "\"Magana\" = Speech, talk.",
        "explainFr": "« Magana » = Parole."
      },
      {
        "id": "ha-k2c7-m10",
        "type": "type-answer",
        "question": "Type \"Patience\" in Hausa",
        "questionFr": "Écris « Patience » en haoussa",
        "correctAnswer": "Haƙuri",
        "explain": "\"Haƙuri\" = Patience.",
        "explainFr": "« Haƙuri » = Patience."
      },
      {
        "id": "ha-k2c7-m11",
        "type": "type-answer",
        "question": "Type \"Harvest\" in Hausa",
        "questionFr": "Écris « Récolter » en haoussa",
        "correctAnswer": "Girba",
        "explain": "\"Girba\" = Harvest.",
        "explainFr": "« Girba » = Récolter."
      },
      {
        "id": "ha-k2c7-m12",
        "type": "type-answer",
        "question": "Type \"Proverb\" in Hausa",
        "questionFr": "Écris « Proverbe » en haoussa",
        "correctAnswer": "Karin magana",
        "explain": "\"Karin magana\" = a proverb: a few words that carry a lot of meaning.",
        "explainFr": "« Karin magana » = un proverbe : peu de mots qui portent beaucoup de sens."
      },
      {
        "id": "ha-k2c7-m13",
        "type": "type-answer",
        "question": "Type \"World\" in Hausa",
        "questionFr": "Écris « Monde » en haoussa",
        "correctAnswer": "Duniya",
        "explain": "\"Duniya\" = World.",
        "explainFr": "« Duniya » = Monde."
      },
      {
        "id": "ha-k2c7-m14",
        "type": "multiple-choice",
        "question": "Do what Malam Garba says: \"Kawo wa dattijo goro.\"",
        "questionFr": "Fais ce que dit Malam Garba : « Kawo wa dattijo goro. »",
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
        "explain": "Kola for the elders.",
        "explainFr": "La kola pour les anciens.",
        "act": {
          "scene": "obi",
          "line": "Kawo wa dattijo goro.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k2c7-m15",
        "type": "type-answer",
        "question": "Type \"Thatch roof\" in Hausa",
        "questionFr": "Écris « Toit de chaume » en haoussa",
        "correctAnswer": "Jinka",
        "explain": "\"Jinka\" = a thatch roof (or a big bundle of thatch).",
        "explainFr": "« Jinka » = un toit de chaume (ou une grosse botte de chaume)."
      },
      {
        "id": "ha-k2c7-m16",
        "type": "multiple-choice",
        "question": "What does \"Haɗin kai\" mean?",
        "questionFr": "Que veut dire « Haɗin kai » ?",
        "correctAnswer": "Unity",
        "options": [
          "Together",
          "Unity",
          "Hand",
          "Lift, carry"
        ],
        "correctAnswerFr": "Unité",
        "optionsFr": [
          "Ensemble",
          "Unité",
          "Main",
          "Soulever, porter"
        ],
        "explain": "\"Haɗin kai\" = joining heads: unity.",
        "explainFr": "« Haɗin kai » = joindre les têtes : l'unité."
      },
      {
        "id": "ha-k2c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Patience\" in Hausa?",
        "questionFr": "Comment dit-on « Patience » en haoussa ?",
        "correctAnswer": "Haƙuri",
        "options": [
          "Haƙuri",
          "Magani",
          "Duniya",
          "Kirki"
        ],
        "explain": "\"Haƙuri\" = Patience.",
        "explainFr": "« Haƙuri » = Patience."
      },
      {
        "id": "ha-k2c7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Goodness, kindness\" in Hausa?",
        "questionFr": "Comment dit-on « Bonté » en haoussa ?",
        "correctAnswer": "Kirki",
        "options": [
          "Haƙuri",
          "Girman kai",
          "Magani",
          "Kirki"
        ],
        "explain": "\"Kirki\" = Goodness, kindness.",
        "explainFr": "« Kirki » = Bonté."
      },
      {
        "id": "ha-k2c7-q20",
        "type": "multiple-choice",
        "question": "Malam Garba laughs: \"Kai mai hikima ne!\" What are you?",
        "questionFr": "Malam Garba rit : « Kai mai hikima ne ! » Que es-tu ?",
        "correctAnswer": "A wise person",
        "options": [
          "A wise person",
          "A drummer",
          "A trader",
          "A stranger"
        ],
        "correctAnswerFr": "Une personne sage",
        "optionsFr": [
          "Une personne sage",
          "Un tambourineur",
          "Un commerçant",
          "Un étranger"
        ],
        "explain": "\"Mai hikima\" = someone with wisdom (hikima).",
        "explainFr": "« Mai hikima » = quelqu'un qui a de la sagesse (hikima).",
        "talk": {
          "who": "elder",
          "line": "Kai mai hikima ne!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-2
  // >>> stage-3 (art/lessons/hausa_stage3.py)
  {
    "id": "ha-k3a-1",
    "stageId": "hausa-stage-3",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Makaranta: at school",
    "titleFr": "Makaranta : à l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3a1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ku tashi!\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ku tashi! »",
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
        "explain": "Class starts: \"Ku tashi!\" = stand up (to the whole class). Tap yourself.",
        "explainFr": "La classe commence : « Ku tashi ! » = levez-vous (à toute la classe). Touche-toi.",
        "act": {
          "scene": "school",
          "line": "Ku tashi!"
        }
      },
      {
        "id": "ha-k3a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Makaranta\" mean?",
        "questionFr": "Que veut dire « Makaranta » ?",
        "correctAnswer": "School",
        "options": [
          "Teacher (a woman)",
          "School",
          "Chalk",
          "Book"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Enseignante",
          "École",
          "Craie",
          "Livre"
        ],
        "explain": "\"Makaranta\" = School.",
        "explainFr": "« Makaranta » = École."
      },
      {
        "id": "ha-k3a1-q3",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignante le matin. Que dit-elle ?",
        "correctAnswer": "Ina kwana, Malama",
        "options": [
          "Ina kwana, Malama",
          "Sai an jima",
          "Ba komai",
          "Barka da yamma"
        ],
        "explain": "\"Ina kwana\" + \"Malama\" (teacher, madam). For a man teacher: \"Malam\".",
        "explainFr": "« Ina kwana » + « Malama » (madame). Pour un homme : « Malam ».",
        "talk": {
          "who": "ada",
          "line": "Ina kwananku, yara!",
          "wave": true,
          "reply": "Ina kwana, Malama!"
        }
      },
      {
        "id": "ha-k3a1-q4",
        "type": "multiple-choice",
        "question": "What does \"Malama\" mean?",
        "questionFr": "Que veut dire « Malama » ?",
        "correctAnswer": "Teacher (a woman)",
        "options": [
          "Student",
          "Book",
          "Teacher (a woman)",
          "Bag"
        ],
        "correctAnswerFr": "Enseignante",
        "optionsFr": [
          "Élève",
          "Livre",
          "Enseignante",
          "Sac"
        ],
        "explain": "\"Malama\" = a woman teacher, \"malami\" = a man teacher. Pupils call them Malama / Malam.",
        "explainFr": "« Malama » = une enseignante, « malami » = un enseignant. Les élèves disent Malama / Malam."
      },
      {
        "id": "ha-k3a1-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ku zauna.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ku zauna. »",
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
        "explain": "\"Zauna\" = sit. Tap your bench.",
        "explainFr": "« Zauna » = assieds-toi. Touche ton banc.",
        "act": {
          "scene": "school",
          "line": "Ku zauna.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "ha-k3a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ɗalibi\" mean?",
        "questionFr": "Que veut dire « Ɗalibi » ?",
        "correctAnswer": "Student",
        "options": [
          "Teacher (a woman)",
          "School",
          "Chalk",
          "Student"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Enseignante",
          "École",
          "Craie",
          "Élève"
        ],
        "explain": "\"Ɗalibi\" = Student.",
        "explainFr": "« Ɗalibi » = Élève."
      },
      {
        "id": "ha-k3a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Jaka\" mean?",
        "questionFr": "Que veut dire « Jaka » ?",
        "correctAnswer": "Bag",
        "options": [
          "Book",
          "School",
          "Bag",
          "Teacher (a woman)"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Livre",
          "École",
          "Sac",
          "Enseignante"
        ],
        "explain": "\"Jaka\" = Bag.",
        "explainFr": "« Jaka » = Sac."
      },
      {
        "id": "ha-k3a1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ɗauki jaka.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ɗauki jaka. »",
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
        "explain": "\"Ɗauki\" = pick up, \"jaka\" = bag.",
        "explainFr": "« Ɗauki » = prends, « jaka » = sac.",
        "act": {
          "scene": "school",
          "line": "Ɗauki jaka."
        }
      },
      {
        "id": "ha-k3a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Allo\" mean?",
        "questionFr": "Que veut dire « Allo » ?",
        "correctAnswer": "Board, slate",
        "options": [
          "Teacher (a woman)",
          "Student",
          "Board, slate",
          "School"
        ],
        "correctAnswerFr": "Tableau, ardoise",
        "optionsFr": [
          "Enseignante",
          "Élève",
          "Tableau, ardoise",
          "École"
        ],
        "explain": "\"Allo\" = the board; first it was the wooden writing slate of the Qur'an schools.",
        "explainFr": "« Allo » = le tableau ; d'abord, l'ardoise en bois des écoles coraniques."
      },
      {
        "id": "ha-k3a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Littafi\" mean?",
        "questionFr": "Que veut dire « Littafi » ?",
        "correctAnswer": "Book",
        "options": [
          "Student",
          "Book",
          "Chalk",
          "Board, slate"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Élève",
          "Livre",
          "Craie",
          "Tableau, ardoise"
        ],
        "explain": "\"Littafi\" = Book.",
        "explainFr": "« Littafi » = Livre."
      },
      {
        "id": "ha-k3a1-q11",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nuna allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Nuna allo. »",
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
        "explain": "\"Nuna\" = show, point at.",
        "explainFr": "« Nuna » = montrer.",
        "act": {
          "scene": "school",
          "line": "Nuna allo."
        }
      },
      {
        "id": "ha-k3a1-q12",
        "type": "multiple-choice",
        "question": "What does \"Alli\" mean?",
        "questionFr": "Que veut dire « Alli » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Chalk",
          "Board, slate",
          "School",
          "Student"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Craie",
          "Tableau, ardoise",
          "École",
          "Élève"
        ],
        "explain": "\"Alli\" = Chalk.",
        "explainFr": "« Alli » = Craie."
      },
      {
        "id": "ha-k3a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Hausa?",
        "questionFr": "Comment dit-on « École » en haoussa ?",
        "correctAnswer": "Makaranta",
        "options": [
          "Alli",
          "Makaranta",
          "Allo",
          "Ɗalibi"
        ],
        "explain": "\"Makaranta\" = School.",
        "explainFr": "« Makaranta » = École."
      },
      {
        "id": "ha-k3a1-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Goge allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Goge allo. »",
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
        "explain": "\"Goge\" = wipe. Fetch the duster from the table.",
        "explainFr": "« Goge » = essuyer. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Goge allo."
        }
      },
      {
        "id": "ha-k3a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Hausa?",
        "questionFr": "Comment dit-on « Sac » en haoussa ?",
        "correctAnswer": "Jaka",
        "options": [
          "Ɗalibi",
          "Alli",
          "Littafi",
          "Jaka"
        ],
        "explain": "\"Jaka\" = Bag.",
        "explainFr": "« Jaka » = Sac."
      },
      {
        "id": "ha-k3a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher (a woman)\" in Hausa?",
        "questionFr": "Comment dit-on « Enseignante » en haoussa ?",
        "correctAnswer": "Malama",
        "options": [
          "Jaka",
          "Ɗalibi",
          "Malama",
          "Makaranta"
        ],
        "explain": "\"Malama\" = a woman teacher, \"malami\" = a man teacher. Pupils call them Malama / Malam.",
        "explainFr": "« Malama » = une enseignante, « malami » = un enseignant. Les élèves disent Malama / Malam."
      },
      {
        "id": "ha-k3a1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Rubuta sunanka a kan allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Rubuta sunanka a kan allo. »",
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
        "explain": "\"Rubuta\" = write, \"sunanka\" = your name (to a girl: sunanki).",
        "explainFr": "« Rubuta » = écris, « sunanka » = ton nom (à une fille : sunanki).",
        "act": {
          "scene": "school",
          "line": "Rubuta sunanka a kan allo.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ha-k3a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Board, slate\" in Hausa?",
        "questionFr": "Comment dit-on « Tableau, ardoise » en haoussa ?",
        "correctAnswer": "Allo",
        "options": [
          "Makaranta",
          "Littafi",
          "Allo",
          "Alli"
        ],
        "explain": "\"Allo\" = the board; first it was the wooden writing slate of the Qur'an schools.",
        "explainFr": "« Allo » = le tableau ; d'abord, l'ardoise en bois des écoles coraniques."
      },
      {
        "id": "ha-k3a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Hausa?",
        "questionFr": "Comment dit-on « Élève » en haoussa ?",
        "correctAnswer": "Ɗalibi",
        "options": [
          "Makaranta",
          "Malama",
          "Ɗalibi",
          "Littafi"
        ],
        "explain": "\"Ɗalibi\" = Student.",
        "explainFr": "« Ɗalibi » = Élève."
      },
      {
        "id": "ha-k3a1-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Buɗe littafi.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Buɗe littafi. »",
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
        "explain": "\"Buɗe\" = open (like the door at home).",
        "explainFr": "« Buɗe » = ouvre (comme la porte à la maison).",
        "act": {
          "scene": "school",
          "line": "Buɗe littafi."
        }
      }
    ]
  },
  {
    "id": "ha-k3a-2",
    "stageId": "hausa-stage-3",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Rumfar abinci: at the food stall",
    "titleFr": "Rumfar abinci : à l'étal",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3a2-q1",
        "type": "multiple-choice",
        "question": "Do what Amina asks: \"Don Allah, ba ni masara.\"",
        "questionFr": "Fais ce que demande Amina : « Don Allah, ba ni masara. »",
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
        "explain": "You help at the stall after school. \"Ba ni\" = give me, \"masara\" = corn.",
        "explainFr": "Tu aides à l'étal après l'école. « Ba ni » = donne-moi, « masara » = maïs.",
        "act": {
          "scene": "food",
          "line": "Don Allah, ba ni masara.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k3a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Masara\" mean?",
        "questionFr": "Que veut dire « Masara » ?",
        "correctAnswer": "Corn",
        "options": [
          "Corn",
          "Money",
          "Plantain",
          "Yam"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Maïs",
          "Argent",
          "Banane plantain",
          "Igname"
        ],
        "explain": "\"Masara\" = Corn.",
        "explainFr": "« Masara » = Maïs."
      },
      {
        "id": "ha-k3a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Barkono\" mean?",
        "questionFr": "Que veut dire « Barkono » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Pepper",
          "Corn",
          "Money",
          "Yam"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Piment",
          "Maïs",
          "Argent",
          "Igname"
        ],
        "explain": "\"Barkono\" = Pepper.",
        "explainFr": "« Barkono » = Piment."
      },
      {
        "id": "ha-k3a2-q4",
        "type": "multiple-choice",
        "question": "Do what Musa asks: \"Ba ni barkono.\"",
        "questionFr": "Fais ce que demande Musa : « Ba ni barkono. »",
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
        "explain": "\"Barkono\" = pepper.",
        "explainFr": "« Barkono » = piment.",
        "act": {
          "scene": "food",
          "line": "Ba ni barkono.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k3a2-q5",
        "type": "multiple-choice",
        "question": "What does \"Agade\" mean?",
        "questionFr": "Que veut dire « Agade » ?",
        "correctAnswer": "Plantain",
        "options": [
          "Pepper",
          "Plantain",
          "Corn",
          "Food"
        ],
        "correctAnswerFr": "Banane plantain",
        "optionsFr": [
          "Piment",
          "Banane plantain",
          "Maïs",
          "Nourriture"
        ],
        "explain": "\"Agade\" = Plantain.",
        "explainFr": "« Agade » = Banane plantain."
      },
      {
        "id": "ha-k3a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Doya\" mean?",
        "questionFr": "Que veut dire « Doya » ?",
        "correctAnswer": "Yam",
        "options": [
          "Market stall",
          "Yam",
          "Plantain",
          "Corn"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Étal",
          "Igname",
          "Banane plantain",
          "Maïs"
        ],
        "explain": "\"Doya\" = Yam.",
        "explainFr": "« Doya » = Igname."
      },
      {
        "id": "ha-k3a2-q7",
        "type": "multiple-choice",
        "question": "Do what Malam Garba asks: \"Don Allah, agade nake so.\"",
        "questionFr": "Fais ce que demande Malam Garba : « Don Allah, agade nake so. »",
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
        "explain": "\"Agade nake so\" = it is plantain that I want.",
        "explainFr": "« Agade nake so » = c'est du plantain que je veux.",
        "act": {
          "scene": "food",
          "line": "Don Allah, agade nake so.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k3a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Kuɗi\" mean?",
        "questionFr": "Que veut dire « Kuɗi » ?",
        "correctAnswer": "Money",
        "options": [
          "Money",
          "Corn",
          "Plantain",
          "Market stall"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Argent",
          "Maïs",
          "Banane plantain",
          "Étal"
        ],
        "explain": "\"Kuɗi\" = Money.",
        "explainFr": "« Kuɗi » = Argent."
      },
      {
        "id": "ha-k3a2-q9",
        "type": "multiple-choice",
        "question": "What does \"Abinci\" mean?",
        "questionFr": "Que veut dire « Abinci » ?",
        "correctAnswer": "Food",
        "options": [
          "Yam",
          "Market stall",
          "Corn",
          "Food"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Igname",
          "Étal",
          "Maïs",
          "Nourriture"
        ],
        "explain": "\"Abinci\" = Food.",
        "explainFr": "« Abinci » = Nourriture."
      },
      {
        "id": "ha-k3a2-q10",
        "type": "multiple-choice",
        "question": "Do what Amina asks: \"Karɓi kuɗi.\"",
        "questionFr": "Fais ce que demande Amina : « Karɓi kuɗi. »",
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
        "explain": "\"Karɓi kuɗi\" = take the money.",
        "explainFr": "« Karɓi kuɗi » = prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Karɓi kuɗi.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "ha-k3a2-q11",
        "type": "multiple-choice",
        "question": "What does \"Rumfa\" mean?",
        "questionFr": "Que veut dire « Rumfa » ?",
        "correctAnswer": "Market stall",
        "options": [
          "Pepper",
          "Food",
          "Market stall",
          "Corn"
        ],
        "correctAnswerFr": "Étal",
        "optionsFr": [
          "Piment",
          "Nourriture",
          "Étal",
          "Maïs"
        ],
        "explain": "\"Rumfa\" = Market stall.",
        "explainFr": "« Rumfa » = Étal."
      },
      {
        "id": "ha-k3a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Hausa?",
        "questionFr": "Comment dit-on « Argent » en haoussa ?",
        "correctAnswer": "Kuɗi",
        "options": [
          "Barkono",
          "Kuɗi",
          "Masara",
          "Abinci"
        ],
        "explain": "\"Kuɗi\" = Money.",
        "explainFr": "« Kuɗi » = Argent."
      },
      {
        "id": "ha-k3a2-q13",
        "type": "multiple-choice",
        "question": "Do what Malam Garba asks: \"Ba ni doya, ɗana.\"",
        "questionFr": "Fais ce que demande Malam Garba : « Ba ni doya, ɗana. »",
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
        "explain": "\"Doya\" = yam.",
        "explainFr": "« Doya » = igname.",
        "act": {
          "scene": "food",
          "line": "Ba ni doya, ɗana.",
          "npc": "elder"
        }
      },
      {
        "id": "ha-k3a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Pepper\" in Hausa?",
        "questionFr": "Comment dit-on « Piment » en haoussa ?",
        "correctAnswer": "Barkono",
        "options": [
          "Agade",
          "Kuɗi",
          "Barkono",
          "Masara"
        ],
        "explain": "\"Barkono\" = Pepper.",
        "explainFr": "« Barkono » = Piment."
      },
      {
        "id": "ha-k3a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Yam\" in Hausa?",
        "questionFr": "Comment dit-on « Igname » en haoussa ?",
        "correctAnswer": "Doya",
        "options": [
          "Abinci",
          "Agade",
          "Masara",
          "Doya"
        ],
        "explain": "\"Doya\" = Yam.",
        "explainFr": "« Doya » = Igname."
      },
      {
        "id": "ha-k3a2-q16",
        "type": "multiple-choice",
        "question": "Musa is hungry. What does he say?",
        "questionFr": "Musa a faim. Que dit-il ?",
        "correctAnswer": "Ina jin yunwa",
        "options": [
          "Ina jin yunwa",
          "Na gaji",
          "Ban gane ba",
          "Sai an jima"
        ],
        "explain": "\"Ina abinci?\" = where is the food?",
        "explainFr": "« Ina abinci ? » = où est la nourriture ?",
        "talk": {
          "who": "ugo",
          "line": "Ina jin yunwa! Ina abinci?",
          "reply": "Na gode!"
        }
      },
      {
        "id": "ha-k3a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Plantain\" in Hausa?",
        "questionFr": "Comment dit-on « Banane plantain » en haoussa ?",
        "correctAnswer": "Agade",
        "options": [
          "Rumfa",
          "Masara",
          "Agade",
          "Doya"
        ],
        "explain": "\"Agade\" = Plantain.",
        "explainFr": "« Agade » = Banane plantain."
      },
      {
        "id": "ha-k3a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Corn\" in Hausa?",
        "questionFr": "Comment dit-on « Maïs » en haoussa ?",
        "correctAnswer": "Masara",
        "options": [
          "Masara",
          "Doya",
          "Kuɗi",
          "Rumfa"
        ],
        "explain": "\"Masara\" = Corn.",
        "explainFr": "« Masara » = Maïs."
      },
      {
        "id": "ha-k3a2-q19",
        "type": "multiple-choice",
        "question": "Do what Musa asks: \"Na gode! Karɓi kuɗi.\"",
        "questionFr": "Fais ce que demande Musa : « Na gode! Karɓi kuɗi. »",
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
          "line": "Na gode! Karɓi kuɗi.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "ha-k3a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Hausa?",
        "questionFr": "Comment dit-on « Nourriture » en haoussa ?",
        "correctAnswer": "Abinci",
        "options": [
          "Barkono",
          "Kuɗi",
          "Abinci",
          "Masara"
        ],
        "explain": "\"Abinci\" = Food.",
        "explainFr": "« Abinci » = Nourriture."
      }
    ]
  },
  {
    "id": "ha-k3a-3",
    "stageId": "hausa-stage-3",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ɗakin girki: in the kitchen",
    "titleFr": "Ɗakin girki : dans la cuisine",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3a3-q1",
        "type": "multiple-choice",
        "question": "Do what Amina asks: \"Kawo itace don wuta.\"",
        "questionFr": "Fais ce que demande Amina : « Kawo itace don wuta. »",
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
        "explain": "Amina cooks in the kitchen. \"Kawo\" = bring, \"itace\" = wood, \"wuta\" = fire.",
        "explainFr": "Amina cuisine. « Kawo » = apporte, « itace » = bois, « wuta » = feu.",
        "act": {
          "scene": "kitchen",
          "line": "Kawo itace don wuta.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k3a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ɗakin girki\" mean?",
        "questionFr": "Que veut dire « Ɗakin girki » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Cook",
          "Fire",
          "Plate",
          "Kitchen"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Cuire",
          "Feu",
          "Assiette",
          "Cuisine"
        ],
        "explain": "\"Ɗakin girki\" = room of cooking.",
        "explainFr": "« Ɗakin girki » = la pièce de la cuisine."
      },
      {
        "id": "ha-k3a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Itace\" mean?",
        "questionFr": "Que veut dire « Itace » ?",
        "correctAnswer": "Firewood, wood",
        "options": [
          "Cook",
          "Firewood, wood",
          "Fire",
          "Kitchen"
        ],
        "correctAnswerFr": "Bois",
        "optionsFr": [
          "Cuire",
          "Bois",
          "Feu",
          "Cuisine"
        ],
        "explain": "\"Itace\" = Firewood, wood.",
        "explainFr": "« Itace » = Bois."
      },
      {
        "id": "ha-k3a3-q4",
        "type": "multiple-choice",
        "question": "Do what Amina asks: \"Kawo gishiri.\"",
        "questionFr": "Fais ce que demande Amina : « Kawo gishiri. »",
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
        "explain": "\"Gishiri\" = salt.",
        "explainFr": "« Gishiri » = sel.",
        "act": {
          "scene": "kitchen",
          "line": "Kawo gishiri.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k3a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Gishiri\" mean?",
        "questionFr": "Que veut dire « Gishiri » ?",
        "correctAnswer": "Salt",
        "options": [
          "Firewood, wood",
          "Cook",
          "Salt",
          "Cooking pot"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Bois",
          "Cuire",
          "Sel",
          "Marmite"
        ],
        "explain": "\"Gishiri\" = Salt.",
        "explainFr": "« Gishiri » = Sel."
      },
      {
        "id": "ha-k3a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Faranti\" mean?",
        "questionFr": "Que veut dire « Faranti » ?",
        "correctAnswer": "Plate",
        "options": [
          "Salt",
          "Cook",
          "Cooking pot",
          "Plate"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Sel",
          "Cuire",
          "Marmite",
          "Assiette"
        ],
        "explain": "\"Faranti\" = Plate.",
        "explainFr": "« Faranti » = Assiette."
      },
      {
        "id": "ha-k3a3-q7",
        "type": "multiple-choice",
        "question": "Do what Amina asks: \"Kawo barkono.\"",
        "questionFr": "Fais ce que demande Amina : « Kawo barkono. »",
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
        "explain": "\"Barkono\" = pepper: for the miyan kuka (baobab-leaf soup).",
        "explainFr": "« Barkono » = piment : pour le miyan kuka (sauce aux feuilles de baobab).",
        "act": {
          "scene": "kitchen",
          "line": "Kawo barkono.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k3a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Tukunya\" mean?",
        "questionFr": "Que veut dire « Tukunya » ?",
        "correctAnswer": "Cooking pot",
        "options": [
          "Plate",
          "Firewood, wood",
          "Cook",
          "Cooking pot"
        ],
        "correctAnswerFr": "Marmite",
        "optionsFr": [
          "Assiette",
          "Bois",
          "Cuire",
          "Marmite"
        ],
        "explain": "\"Tukunya\" = Cooking pot.",
        "explainFr": "« Tukunya » = Marmite."
      },
      {
        "id": "ha-k3a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Wuta\" mean?",
        "questionFr": "Que veut dire « Wuta » ?",
        "correctAnswer": "Fire",
        "options": [
          "Plate",
          "Salt",
          "Kitchen",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Assiette",
          "Sel",
          "Cuisine",
          "Feu"
        ],
        "explain": "\"Wuta\" = Fire.",
        "explainFr": "« Wuta » = Feu."
      },
      {
        "id": "ha-k3a3-q10",
        "type": "multiple-choice",
        "question": "Do what Musa asks: \"Kawo ruwa.\"",
        "questionFr": "Fais ce que demande Musa : « Kawo ruwa. »",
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
        "explain": "\"Ruwa\" = water.",
        "explainFr": "« Ruwa » = eau.",
        "act": {
          "scene": "kitchen",
          "line": "Kawo ruwa.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k3a3-q11",
        "type": "multiple-choice",
        "question": "What does \"Dafa\" mean?",
        "questionFr": "Que veut dire « Dafa » ?",
        "correctAnswer": "Cook",
        "options": [
          "Firewood, wood",
          "Cook",
          "Salt",
          "Kitchen"
        ],
        "correctAnswerFr": "Cuire",
        "optionsFr": [
          "Bois",
          "Cuire",
          "Sel",
          "Cuisine"
        ],
        "explain": "\"Dafa\" = Cook.",
        "explainFr": "« Dafa » = Cuire."
      },
      {
        "id": "ha-k3a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Hausa?",
        "questionFr": "Comment dit-on « Cuisine » en haoussa ?",
        "correctAnswer": "Ɗakin girki",
        "options": [
          "Ɗakin girki",
          "Dafa",
          "Itace",
          "Tukunya"
        ],
        "explain": "\"Ɗakin girki\" = room of cooking.",
        "explainFr": "« Ɗakin girki » = la pièce de la cuisine."
      },
      {
        "id": "ha-k3a3-q13",
        "type": "multiple-choice",
        "question": "Do what Amina asks: \"Kawo faranti.\"",
        "questionFr": "Fais ce que demande Amina : « Kawo faranti. »",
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
        "explain": "\"Faranti\" = plate(s).",
        "explainFr": "« Faranti » = assiette(s).",
        "act": {
          "scene": "kitchen",
          "line": "Kawo faranti.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k3a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Hausa?",
        "questionFr": "Comment dit-on « Sel » en haoussa ?",
        "correctAnswer": "Gishiri",
        "options": [
          "Faranti",
          "Gishiri",
          "Wuta",
          "Dafa"
        ],
        "explain": "\"Gishiri\" = Salt.",
        "explainFr": "« Gishiri » = Sel."
      },
      {
        "id": "ha-k3a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood, wood\" in Hausa?",
        "questionFr": "Comment dit-on « Bois » en haoussa ?",
        "correctAnswer": "Itace",
        "options": [
          "Dafa",
          "Faranti",
          "Itace",
          "Gishiri"
        ],
        "explain": "\"Itace\" = Firewood, wood.",
        "explainFr": "« Itace » = Bois."
      },
      {
        "id": "ha-k3a3-q16",
        "type": "multiple-choice",
        "question": "Do what Amina asks: \"Abinci ya nuna. Kawo shi.\"",
        "questionFr": "Fais ce que demande Amina : « Abinci ya nuna. Kawo shi. »",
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
        "explain": "\"Ya nuna\" = it is cooked, ready. The tuwo is ready!",
        "explainFr": "« Ya nuna » = c'est cuit, prêt. Le tuwo est prêt !",
        "act": {
          "scene": "kitchen",
          "line": "Abinci ya nuna. Kawo shi.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k3a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Hausa?",
        "questionFr": "Comment dit-on « Feu » en haoussa ?",
        "correctAnswer": "Wuta",
        "options": [
          "Itace",
          "Dafa",
          "Wuta",
          "Gishiri"
        ],
        "explain": "\"Wuta\" = Fire.",
        "explainFr": "« Wuta » = Feu."
      },
      {
        "id": "ha-k3a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Cooking pot\" in Hausa?",
        "questionFr": "Comment dit-on « Marmite » en haoussa ?",
        "correctAnswer": "Tukunya",
        "options": [
          "Dafa",
          "Tukunya",
          "Gishiri",
          "Wuta"
        ],
        "explain": "\"Tukunya\" = Cooking pot.",
        "explainFr": "« Tukunya » = Marmite."
      },
      {
        "id": "ha-k3a3-q19",
        "type": "multiple-choice",
        "question": "Do what Amina asks: \"Ga abinci! Karɓa, ka zauna.\"",
        "questionFr": "Fais ce que demande Amina : « Ga abinci! Karɓa, ka zauna. »",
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
        "explain": "\"Karɓa, ka zauna\" = take it and sit (to a girl: ki zauna).",
        "explainFr": "« Karɓa, ka zauna » = prends et assieds-toi (à une fille : ki zauna).",
        "act": {
          "scene": "kitchen",
          "line": "Ga abinci! Karɓa, ka zauna.",
          "npc": "woman"
        }
      },
      {
        "id": "ha-k3a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Hausa?",
        "questionFr": "Comment dit-on « Assiette » en haoussa ?",
        "correctAnswer": "Faranti",
        "options": [
          "Faranti",
          "Tukunya",
          "Ɗakin girki",
          "Itace"
        ],
        "explain": "\"Faranti\" = Plate.",
        "explainFr": "« Faranti » = Assiette."
      }
    ]
  },
  {
    "id": "ha-k3a-4",
    "stageId": "hausa-stage-3",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ƙirga: counting 1-10",
    "titleFr": "Ƙirga : compter de 1 à 10",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3a4-q1",
        "type": "multiple-choice",
        "question": "What does \"Shida\" mean?",
        "questionFr": "Que veut dire « Shida » ?",
        "correctAnswer": "Six",
        "options": [
          "Six",
          "Seven",
          "Count",
          "Eight"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Six",
          "Sept",
          "Compter",
          "Huit"
        ],
        "explain": "\"Shida\" = Six.",
        "explainFr": "« Shida » = Six."
      },
      {
        "id": "ha-k3a4-q2",
        "type": "multiple-choice",
        "question": "Amina asks: \"Ba ni masara biyu.\" Give the right number.",
        "questionFr": "Amina demande : « Ba ni masara biyu. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Masara biyu = two corn cobs. The number comes AFTER the thing.",
        "explainFr": "Masara biyu = deux épis. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "food",
          "line": "Ba ni masara biyu.",
          "npc": "woman",
          "count": "corn"
        }
      },
      {
        "id": "ha-k3a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Bakwai\" mean?",
        "questionFr": "Que veut dire « Bakwai » ?",
        "correctAnswer": "Seven",
        "options": [
          "Seven",
          "Six",
          "Ten",
          "Count"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Sept",
          "Six",
          "Dix",
          "Compter"
        ],
        "explain": "\"Bakwai\" = Seven.",
        "explainFr": "« Bakwai » = Sept."
      },
      {
        "id": "ha-k3a4-q4",
        "type": "multiple-choice",
        "question": "What does \"Takwas\" mean?",
        "questionFr": "Que veut dire « Takwas » ?",
        "correctAnswer": "Eight",
        "options": [
          "Seven",
          "Six",
          "Eight",
          "Count"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Sept",
          "Six",
          "Huit",
          "Compter"
        ],
        "explain": "\"Takwas\" = Eight.",
        "explainFr": "« Takwas » = Huit."
      },
      {
        "id": "ha-k3a4-q5",
        "type": "multiple-choice",
        "question": "Malam Garba asks: \"Agade uku, don Allah.\" Give the right number.",
        "questionFr": "Malam Garba demande : « Agade uku, don Allah. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three plantains.",
        "explainFr": "Trois plantains.",
        "act": {
          "scene": "food",
          "line": "Agade uku, don Allah.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "ha-k3a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Tara\" mean?",
        "questionFr": "Que veut dire « Tara » ?",
        "correctAnswer": "Nine",
        "options": [
          "Ten",
          "Nine",
          "Seven",
          "Count"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Dix",
          "Neuf",
          "Sept",
          "Compter"
        ],
        "explain": "\"Tara\" = Nine.",
        "explainFr": "« Tara » = Neuf."
      },
      {
        "id": "ha-k3a4-q7",
        "type": "multiple-choice",
        "question": "What does \"Goma\" mean?",
        "questionFr": "Que veut dire « Goma » ?",
        "correctAnswer": "Ten",
        "options": [
          "Eight",
          "Nine",
          "Seven",
          "Ten"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Huit",
          "Neuf",
          "Sept",
          "Dix"
        ],
        "explain": "\"Goma\" = Ten.",
        "explainFr": "« Goma » = Dix."
      },
      {
        "id": "ha-k3a4-q8",
        "type": "multiple-choice",
        "question": "Musa asks: \"Ina son barkono huɗu.\" Give the right number.",
        "questionFr": "Musa demande : « Ina son barkono huɗu. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Huɗu\" = four.",
        "explainFr": "« Huɗu » = quatre.",
        "act": {
          "scene": "food",
          "line": "Ina son barkono huɗu.",
          "npc": "ugo",
          "count": "pepper"
        }
      },
      {
        "id": "ha-k3a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Ƙirga\" mean?",
        "questionFr": "Que veut dire « Ƙirga » ?",
        "correctAnswer": "Count",
        "options": [
          "Count",
          "Six",
          "Ten",
          "Nine"
        ],
        "correctAnswerFr": "Compter",
        "optionsFr": [
          "Compter",
          "Six",
          "Dix",
          "Neuf"
        ],
        "explain": "\"Ƙirga\" = Count.",
        "explainFr": "« Ƙirga » = Compter."
      },
      {
        "id": "ha-k3a4-q10",
        "type": "type-answer",
        "question": "Type \"Six\" in Hausa",
        "questionFr": "Écris « Six » en haoussa",
        "correctAnswer": "Shida",
        "explain": "\"Shida\" = Six.",
        "explainFr": "« Shida » = Six."
      },
      {
        "id": "ha-k3a4-q11",
        "type": "multiple-choice",
        "question": "Amina asks: \"Kawo faranti biyar.\" Give the right number.",
        "questionFr": "Amina demande : « Kawo faranti biyar. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Five plates for the family dinner.",
        "explainFr": "Cinq assiettes pour le dîner.",
        "act": {
          "scene": "kitchen",
          "line": "Kawo faranti biyar.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ha-k3a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Count\" in Hausa?",
        "questionFr": "Comment dit-on « Compter » en haoussa ?",
        "correctAnswer": "Ƙirga",
        "options": [
          "Ƙirga",
          "Bakwai",
          "Takwas",
          "Goma"
        ],
        "explain": "\"Ƙirga\" = Count.",
        "explainFr": "« Ƙirga » = Compter."
      },
      {
        "id": "ha-k3a4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Hausa?",
        "questionFr": "Comment dit-on « Six » en haoussa ?",
        "correctAnswer": "Shida",
        "options": [
          "Takwas",
          "Bakwai",
          "Tara",
          "Shida"
        ],
        "explain": "\"Shida\" = Six.",
        "explainFr": "« Shida » = Six."
      },
      {
        "id": "ha-k3a4-q14",
        "type": "multiple-choice",
        "question": "Malam Garba asks: \"Ba ni masara shida.\" Give the right number.",
        "questionFr": "Malam Garba demande : « Ba ni masara shida. » Donne le bon nombre.",
        "correctAnswer": "6",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "explain": "\"Shida\" = six.",
        "explainFr": "« Shida » = six.",
        "act": {
          "scene": "food",
          "line": "Ba ni masara shida.",
          "npc": "elder",
          "count": "corn"
        }
      },
      {
        "id": "ha-k3a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Hausa?",
        "questionFr": "Comment dit-on « Sept » en haoussa ?",
        "correctAnswer": "Bakwai",
        "options": [
          "Bakwai",
          "Ƙirga",
          "Tara",
          "Goma"
        ],
        "explain": "\"Bakwai\" = Seven.",
        "explainFr": "« Bakwai » = Sept."
      },
      {
        "id": "ha-k3a4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Hausa?",
        "questionFr": "Comment dit-on « Neuf » en haoussa ?",
        "correctAnswer": "Tara",
        "options": [
          "Goma",
          "Tara",
          "Bakwai",
          "Shida"
        ],
        "explain": "\"Tara\" = Nine.",
        "explainFr": "« Tara » = Neuf."
      },
      {
        "id": "ha-k3a4-q17",
        "type": "multiple-choice",
        "question": "Musa asks: \"Doya bakwai, ɗana!\" Give the right number.",
        "questionFr": "Musa demande : « Doya bakwai, ɗana! » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "\"Bakwai\" = seven.",
        "explainFr": "« Bakwai » = sept.",
        "act": {
          "scene": "food",
          "line": "Doya bakwai, ɗana!",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "ha-k3a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Hausa?",
        "questionFr": "Comment dit-on « Huit » en haoussa ?",
        "correctAnswer": "Takwas",
        "options": [
          "Takwas",
          "Shida",
          "Bakwai",
          "Ƙirga"
        ],
        "explain": "\"Takwas\" = Eight.",
        "explainFr": "« Takwas » = Huit."
      },
      {
        "id": "ha-k3a4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Hausa?",
        "questionFr": "Comment dit-on « Dix » en haoussa ?",
        "correctAnswer": "Goma",
        "options": [
          "Goma",
          "Tara",
          "Shida",
          "Bakwai"
        ],
        "explain": "\"Goma\" = Ten.",
        "explainFr": "« Goma » = Dix."
      },
      {
        "id": "ha-k3a4-q20",
        "type": "multiple-choice",
        "question": "Amina asks: \"Barkono goma, don Allah.\" Give the right number.",
        "questionFr": "Amina demande : « Barkono goma, don Allah. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Goma\" = ten. You can count to ten!",
        "explainFr": "« Goma » = dix. Tu sais compter jusqu'à dix !",
        "act": {
          "scene": "food",
          "line": "Barkono goma, don Allah.",
          "npc": "woman",
          "count": "pepper"
        }
      }
    ]
  },
  {
    "id": "ha-k3a-5",
    "stageId": "hausa-stage-3",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the school chest",
    "titleFr": "Révision : le coffre de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3a5-q1",
        "type": "type-answer",
        "question": "Type \"Six\" in Hausa",
        "questionFr": "Écris « Six » en haoussa",
        "correctAnswer": "Shida",
        "explain": "\"Shida\" = Six.",
        "explainFr": "« Shida » = Six."
      },
      {
        "id": "ha-k3a5-q2",
        "type": "multiple-choice",
        "question": "What does \"Agade\" mean?",
        "questionFr": "Que veut dire « Agade » ?",
        "correctAnswer": "Plantain",
        "options": [
          "Pepper",
          "Plantain",
          "Corn",
          "Food"
        ],
        "correctAnswerFr": "Banane plantain",
        "optionsFr": [
          "Piment",
          "Banane plantain",
          "Maïs",
          "Nourriture"
        ],
        "explain": "\"Agade\" = Plantain.",
        "explainFr": "« Agade » = Banane plantain."
      },
      {
        "id": "ha-k3a5-q3",
        "type": "multiple-choice",
        "question": "What does \"Littafi\" mean?",
        "questionFr": "Que veut dire « Littafi » ?",
        "correctAnswer": "Book",
        "options": [
          "Student",
          "Book",
          "Chalk",
          "Board, slate"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Élève",
          "Livre",
          "Craie",
          "Tableau, ardoise"
        ],
        "explain": "\"Littafi\" = Book.",
        "explainFr": "« Littafi » = Livre."
      },
      {
        "id": "ha-k3a5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Hausa?",
        "questionFr": "Comment dit-on « Cuisine » en haoussa ?",
        "correctAnswer": "Ɗakin girki",
        "options": [
          "Ɗakin girki",
          "Dafa",
          "Itace",
          "Tukunya"
        ],
        "explain": "\"Ɗakin girki\" = room of cooking.",
        "explainFr": "« Ɗakin girki » = la pièce de la cuisine."
      },
      {
        "id": "ha-k3a5-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Goge allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Goge allo. »",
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
        "explain": "\"Goge\" = wipe. Fetch the duster from the table.",
        "explainFr": "« Goge » = essuyer. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Goge allo."
        }
      },
      {
        "id": "ha-k3a5-q6",
        "type": "multiple-choice",
        "question": "What does \"Shida\" mean?",
        "questionFr": "Que veut dire « Shida » ?",
        "correctAnswer": "Six",
        "options": [
          "Six",
          "Seven",
          "Count",
          "Eight"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Six",
          "Sept",
          "Compter",
          "Huit"
        ],
        "explain": "\"Shida\" = Six.",
        "explainFr": "« Shida » = Six."
      },
      {
        "id": "ha-k3a5-q7",
        "type": "multiple-choice",
        "question": "What does \"Wuta\" mean?",
        "questionFr": "Que veut dire « Wuta » ?",
        "correctAnswer": "Fire",
        "options": [
          "Plate",
          "Salt",
          "Kitchen",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Assiette",
          "Sel",
          "Cuisine",
          "Feu"
        ],
        "explain": "\"Wuta\" = Fire.",
        "explainFr": "« Wuta » = Feu."
      },
      {
        "id": "ha-k3a5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Hausa?",
        "questionFr": "Comment dit-on « Huit » en haoussa ?",
        "correctAnswer": "Takwas",
        "options": [
          "Takwas",
          "Shida",
          "Bakwai",
          "Ƙirga"
        ],
        "explain": "\"Takwas\" = Eight.",
        "explainFr": "« Takwas » = Huit."
      },
      {
        "id": "ha-k3a5-q9",
        "type": "multiple-choice",
        "question": "What does \"Masara\" mean?",
        "questionFr": "Que veut dire « Masara » ?",
        "correctAnswer": "Corn",
        "options": [
          "Corn",
          "Money",
          "Plantain",
          "Yam"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Maïs",
          "Argent",
          "Banane plantain",
          "Igname"
        ],
        "explain": "\"Masara\" = Corn.",
        "explainFr": "« Masara » = Maïs."
      },
      {
        "id": "ha-k3a5-q10",
        "type": "multiple-choice",
        "question": "What does \"Malama\" mean?",
        "questionFr": "Que veut dire « Malama » ?",
        "correctAnswer": "Teacher (a woman)",
        "options": [
          "Student",
          "Book",
          "Teacher (a woman)",
          "Bag"
        ],
        "correctAnswerFr": "Enseignante",
        "optionsFr": [
          "Élève",
          "Livre",
          "Enseignante",
          "Sac"
        ],
        "explain": "\"Malama\" = a woman teacher, \"malami\" = a man teacher. Pupils call them Malama / Malam.",
        "explainFr": "« Malama » = une enseignante, « malami » = un enseignant. Les élèves disent Malama / Malam."
      },
      {
        "id": "ha-k3a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Hausa?",
        "questionFr": "Comment dit-on « Sel » en haoussa ?",
        "correctAnswer": "Gishiri",
        "options": [
          "Faranti",
          "Gishiri",
          "Wuta",
          "Dafa"
        ],
        "explain": "\"Gishiri\" = Salt.",
        "explainFr": "« Gishiri » = Sel."
      },
      {
        "id": "ha-k3a5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Hausa?",
        "questionFr": "Comment dit-on « Six » en haoussa ?",
        "correctAnswer": "Shida",
        "options": [
          "Takwas",
          "Bakwai",
          "Tara",
          "Shida"
        ],
        "explain": "\"Shida\" = Six.",
        "explainFr": "« Shida » = Six."
      },
      {
        "id": "ha-k3a5-q13",
        "type": "multiple-choice",
        "question": "What does \"Rumfa\" mean?",
        "questionFr": "Que veut dire « Rumfa » ?",
        "correctAnswer": "Market stall",
        "options": [
          "Pepper",
          "Food",
          "Market stall",
          "Corn"
        ],
        "correctAnswerFr": "Étal",
        "optionsFr": [
          "Piment",
          "Nourriture",
          "Étal",
          "Maïs"
        ],
        "explain": "\"Rumfa\" = Market stall.",
        "explainFr": "« Rumfa » = Étal."
      },
      {
        "id": "ha-k3a5-q14",
        "type": "multiple-choice",
        "question": "What does \"Ɗalibi\" mean?",
        "questionFr": "Que veut dire « Ɗalibi » ?",
        "correctAnswer": "Student",
        "options": [
          "Teacher (a woman)",
          "School",
          "Chalk",
          "Student"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Enseignante",
          "École",
          "Craie",
          "Élève"
        ],
        "explain": "\"Ɗalibi\" = Student.",
        "explainFr": "« Ɗalibi » = Élève."
      },
      {
        "id": "ha-k3a5-q15",
        "type": "multiple-choice",
        "question": "Do what Musa asks: \"Na gode! Karɓi kuɗi.\"",
        "questionFr": "Fais ce que demande Musa : « Na gode! Karɓi kuɗi. »",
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
          "line": "Na gode! Karɓi kuɗi.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "ha-k3a5-q16",
        "type": "multiple-choice",
        "question": "Do what Musa asks: \"Kawo ruwa.\"",
        "questionFr": "Fais ce que demande Musa : « Kawo ruwa. »",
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
        "explain": "\"Ruwa\" = water.",
        "explainFr": "« Ruwa » = eau.",
        "act": {
          "scene": "kitchen",
          "line": "Kawo ruwa.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k3a5-q17",
        "type": "multiple-choice",
        "question": "What does \"Alli\" mean?",
        "questionFr": "Que veut dire « Alli » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Chalk",
          "Board, slate",
          "School",
          "Student"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Craie",
          "Tableau, ardoise",
          "École",
          "Élève"
        ],
        "explain": "\"Alli\" = Chalk.",
        "explainFr": "« Alli » = Craie."
      },
      {
        "id": "ha-k3a5-q18",
        "type": "multiple-choice",
        "question": "What does \"Doya\" mean?",
        "questionFr": "Que veut dire « Doya » ?",
        "correctAnswer": "Yam",
        "options": [
          "Market stall",
          "Yam",
          "Plantain",
          "Corn"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Étal",
          "Igname",
          "Banane plantain",
          "Maïs"
        ],
        "explain": "\"Doya\" = Yam.",
        "explainFr": "« Doya » = Igname."
      },
      {
        "id": "ha-k3a5-q19",
        "type": "multiple-choice",
        "question": "What does \"Gishiri\" mean?",
        "questionFr": "Que veut dire « Gishiri » ?",
        "correctAnswer": "Salt",
        "options": [
          "Firewood, wood",
          "Cook",
          "Salt",
          "Cooking pot"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Bois",
          "Cuire",
          "Sel",
          "Marmite"
        ],
        "explain": "\"Gishiri\" = Salt.",
        "explainFr": "« Gishiri » = Sel."
      },
      {
        "id": "ha-k3a5-q20",
        "type": "multiple-choice",
        "question": "Amina asks: \"Ba ni masara biyu.\" Give the right number.",
        "questionFr": "Amina demande : « Ba ni masara biyu. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Masara biyu = two corn cobs. The number comes AFTER the thing.",
        "explainFr": "Masara biyu = deux épis. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "food",
          "line": "Ba ni masara biyu.",
          "npc": "woman",
          "count": "corn"
        }
      }
    ]
  },
  {
    "id": "ha-k3a-6",
    "stageId": "hausa-stage-3",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Rana ɗaya: a school day",
    "titleFr": "Rana ɗaya : une journée d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3a6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ina kwananku! Ku tashi.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ina kwananku! Ku tashi. »",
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
        "explain": "Morning at school.",
        "explainFr": "Le matin à l'école.",
        "act": {
          "scene": "school",
          "line": "Ina kwananku! Ku tashi."
        }
      },
      {
        "id": "ha-k3a6-q2",
        "type": "multiple-choice",
        "question": "What does \"Wuta\" mean?",
        "questionFr": "Que veut dire « Wuta » ?",
        "correctAnswer": "Fire",
        "options": [
          "Plate",
          "Salt",
          "Kitchen",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Assiette",
          "Sel",
          "Cuisine",
          "Feu"
        ],
        "explain": "\"Wuta\" = Fire.",
        "explainFr": "« Wuta » = Feu."
      },
      {
        "id": "ha-k3a6-q3",
        "type": "multiple-choice",
        "question": "What does \"Doya\" mean?",
        "questionFr": "Que veut dire « Doya » ?",
        "correctAnswer": "Yam",
        "options": [
          "Market stall",
          "Yam",
          "Plantain",
          "Corn"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Étal",
          "Igname",
          "Banane plantain",
          "Maïs"
        ],
        "explain": "\"Doya\" = Yam.",
        "explainFr": "« Doya » = Igname."
      },
      {
        "id": "ha-k3a6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Buɗe littafi.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Buɗe littafi. »",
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
          "line": "Buɗe littafi."
        }
      },
      {
        "id": "ha-k3a6-q5",
        "type": "multiple-choice",
        "question": "What does \"Tukunya\" mean?",
        "questionFr": "Que veut dire « Tukunya » ?",
        "correctAnswer": "Cooking pot",
        "options": [
          "Plate",
          "Firewood, wood",
          "Cook",
          "Cooking pot"
        ],
        "correctAnswerFr": "Marmite",
        "optionsFr": [
          "Assiette",
          "Bois",
          "Cuire",
          "Marmite"
        ],
        "explain": "\"Tukunya\" = Cooking pot.",
        "explainFr": "« Tukunya » = Marmite."
      },
      {
        "id": "ha-k3a6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher (a woman)\" in Hausa?",
        "questionFr": "Comment dit-on « Enseignante » en haoussa ?",
        "correctAnswer": "Malama",
        "options": [
          "Jaka",
          "Ɗalibi",
          "Malama",
          "Makaranta"
        ],
        "explain": "\"Malama\" = a woman teacher, \"malami\" = a man teacher. Pupils call them Malama / Malam.",
        "explainFr": "« Malama » = une enseignante, « malami » = un enseignant. Les élèves disent Malama / Malam."
      },
      {
        "id": "ha-k3a6-q7",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ɗauki jaka. Sai gobe!\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ɗauki jaka. Sai gobe! »",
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
        "explain": "School is over: take your bag.",
        "explainFr": "L'école est finie : prends ton sac.",
        "act": {
          "scene": "school",
          "line": "Ɗauki jaka. Sai gobe!"
        }
      },
      {
        "id": "ha-k3a6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Corn\" in Hausa?",
        "questionFr": "Comment dit-on « Maïs » en haoussa ?",
        "correctAnswer": "Masara",
        "options": [
          "Masara",
          "Doya",
          "Kuɗi",
          "Rumfa"
        ],
        "explain": "\"Masara\" = Corn.",
        "explainFr": "« Masara » = Maïs."
      },
      {
        "id": "ha-k3a6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood, wood\" in Hausa?",
        "questionFr": "Comment dit-on « Bois » en haoussa ?",
        "correctAnswer": "Itace",
        "options": [
          "Dafa",
          "Faranti",
          "Itace",
          "Gishiri"
        ],
        "explain": "\"Itace\" = Firewood, wood.",
        "explainFr": "« Itace » = Bois."
      },
      {
        "id": "ha-k3a6-q10",
        "type": "multiple-choice",
        "question": "Do what Musa asks: \"Ba ni masara, don Allah.\"",
        "questionFr": "Fais ce que demande Musa : « Ba ni masara, don Allah. »",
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
        "explain": "Afternoon at the stall.",
        "explainFr": "L'après-midi à l'étal.",
        "act": {
          "scene": "food",
          "line": "Ba ni masara, don Allah.",
          "npc": "ugo"
        }
      },
      {
        "id": "ha-k3a6-q11",
        "type": "multiple-choice",
        "question": "What does \"Abinci\" mean?",
        "questionFr": "Que veut dire « Abinci » ?",
        "correctAnswer": "Food",
        "options": [
          "Yam",
          "Market stall",
          "Corn",
          "Food"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Igname",
          "Étal",
          "Maïs",
          "Nourriture"
        ],
        "explain": "\"Abinci\" = Food.",
        "explainFr": "« Abinci » = Nourriture."
      },
      {
        "id": "ha-k3a6-q12",
        "type": "multiple-choice",
        "question": "Malam Garba asks: \"Ba ni doya uku.\" Give the right number.",
        "questionFr": "Malam Garba demande : « Ba ni doya uku. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three yams.",
        "explainFr": "Trois ignames.",
        "act": {
          "scene": "food",
          "line": "Ba ni doya uku.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ha-k3a6-q13",
        "type": "multiple-choice",
        "question": "What does \"Gishiri\" mean?",
        "questionFr": "Que veut dire « Gishiri » ?",
        "correctAnswer": "Salt",
        "options": [
          "Firewood, wood",
          "Cook",
          "Salt",
          "Cooking pot"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Bois",
          "Cuire",
          "Sel",
          "Marmite"
        ],
        "explain": "\"Gishiri\" = Salt.",
        "explainFr": "« Gishiri » = Sel."
      },
      {
        "id": "ha-k3a6-q14",
        "type": "multiple-choice",
        "question": "Do what Amina asks: \"Karɓi kuɗi.\"",
        "questionFr": "Fais ce que demande Amina : « Karɓi kuɗi. »",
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
        "explain": "Take the money.",
        "explainFr": "Prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Karɓi kuɗi.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "ha-k3a6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Hausa?",
        "questionFr": "Comment dit-on « Feu » en haoussa ?",
        "correctAnswer": "Wuta",
        "options": [
          "Itace",
          "Dafa",
          "Wuta",
          "Gishiri"
        ],
        "explain": "\"Wuta\" = Fire.",
        "explainFr": "« Wuta » = Feu."
      },
      {
        "id": "ha-k3a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Agade\" mean?",
        "questionFr": "Que veut dire « Agade » ?",
        "correctAnswer": "Plantain",
        "options": [
          "Pepper",
          "Plantain",
          "Corn",
          "Food"
        ],
        "correctAnswerFr": "Banane plantain",
        "optionsFr": [
          "Piment",
          "Banane plantain",
          "Maïs",
          "Nourriture"
        ],
        "explain": "\"Agade\" = Plantain.",
        "explainFr": "« Agade » = Banane plantain."
      },
      {
        "id": "ha-k3a6-q17",
        "type": "multiple-choice",
        "question": "Amina asks: \"Mu huɗu ne. Kawo faranti huɗu.\" Give the right number.",
        "questionFr": "Amina demande : « Mu huɗu ne. Kawo faranti huɗu. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Mu huɗu ne\" = we are four.",
        "explainFr": "« Mu huɗu ne » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Mu huɗu ne. Kawo faranti huɗu.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ha-k3a6-q18",
        "type": "multiple-choice",
        "question": "What does \"Rumfa\" mean?",
        "questionFr": "Que veut dire « Rumfa » ?",
        "correctAnswer": "Market stall",
        "options": [
          "Pepper",
          "Food",
          "Market stall",
          "Corn"
        ],
        "correctAnswerFr": "Étal",
        "optionsFr": [
          "Piment",
          "Nourriture",
          "Étal",
          "Maïs"
        ],
        "explain": "\"Rumfa\" = Market stall.",
        "explainFr": "« Rumfa » = Étal."
      },
      {
        "id": "ha-k3a6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Hausa?",
        "questionFr": "Comment dit-on « Sac » en haoussa ?",
        "correctAnswer": "Jaka",
        "options": [
          "Ɗalibi",
          "Alli",
          "Littafi",
          "Jaka"
        ],
        "explain": "\"Jaka\" = Bag.",
        "explainFr": "« Jaka » = Sac."
      },
      {
        "id": "ha-k3a6-q20",
        "type": "multiple-choice",
        "question": "Do what Amina asks: \"Ga abinci! Karɓa, ka zauna. Mu ci!\"",
        "questionFr": "Fais ce que demande Amina : « Ga abinci! Karɓa, ka zauna. Mu ci! »",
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
        "explain": "Dinner: let us eat!",
        "explainFr": "Le dîner : mangeons !",
        "act": {
          "scene": "kitchen",
          "line": "Ga abinci! Karɓa, ka zauna. Mu ci!",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "ha-k3a-7",
    "stageId": "hausa-stage-3",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Jarrabawa: the test day",
    "titleFr": "Jarrabawa : le jour de l'examen",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3a7-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ina kwananku! Ku tashi. Yau jarrabawa ce.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ina kwananku! Ku tashi. Yau jarrabawa ce. »",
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
        "explain": "\"Yau jarrabawa ce\" = today is a test. Stand up!",
        "explainFr": "« Yau jarrabawa ce » = aujourd'hui c'est l'examen. Lève-toi !",
        "act": {
          "scene": "school",
          "line": "Ina kwananku! Ku tashi. Yau jarrabawa ce."
        }
      },
      {
        "id": "ha-k3a7-m1",
        "type": "multiple-choice",
        "question": "What does \"Masara\" mean?",
        "questionFr": "Que veut dire « Masara » ?",
        "correctAnswer": "Corn",
        "options": [
          "Corn",
          "Money",
          "Plantain",
          "Yam"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Maïs",
          "Argent",
          "Banane plantain",
          "Igname"
        ],
        "explain": "\"Masara\" = Corn.",
        "explainFr": "« Masara » = Maïs."
      },
      {
        "id": "ha-k3a7-m2",
        "type": "multiple-choice",
        "question": "What does \"Abinci\" mean?",
        "questionFr": "Que veut dire « Abinci » ?",
        "correctAnswer": "Food",
        "options": [
          "Yam",
          "Market stall",
          "Corn",
          "Food"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Igname",
          "Étal",
          "Maïs",
          "Nourriture"
        ],
        "explain": "\"Abinci\" = Food.",
        "explainFr": "« Abinci » = Nourriture."
      },
      {
        "id": "ha-k3a7-m3",
        "type": "multiple-choice",
        "question": "What does \"Littafi\" mean?",
        "questionFr": "Que veut dire « Littafi » ?",
        "correctAnswer": "Book",
        "options": [
          "Student",
          "Book",
          "Chalk",
          "Board, slate"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Élève",
          "Livre",
          "Craie",
          "Tableau, ardoise"
        ],
        "explain": "\"Littafi\" = Book.",
        "explainFr": "« Littafi » = Livre."
      },
      {
        "id": "ha-k3a7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Hausa?",
        "questionFr": "Comment dit-on « Cuisine » en haoussa ?",
        "correctAnswer": "Ɗakin girki",
        "options": [
          "Ɗakin girki",
          "Dafa",
          "Itace",
          "Tukunya"
        ],
        "explain": "\"Ɗakin girki\" = room of cooking.",
        "explainFr": "« Ɗakin girki » = la pièce de la cuisine."
      },
      {
        "id": "ha-k3a7-m5",
        "type": "multiple-choice",
        "question": "What does \"Ɗakin girki\" mean?",
        "questionFr": "Que veut dire « Ɗakin girki » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Cook",
          "Fire",
          "Plate",
          "Kitchen"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Cuire",
          "Feu",
          "Assiette",
          "Cuisine"
        ],
        "explain": "\"Ɗakin girki\" = room of cooking.",
        "explainFr": "« Ɗakin girki » = la pièce de la cuisine."
      },
      {
        "id": "ha-k3a7-m6",
        "type": "multiple-choice",
        "question": "What does \"Wuta\" mean?",
        "questionFr": "Que veut dire « Wuta » ?",
        "correctAnswer": "Fire",
        "options": [
          "Plate",
          "Salt",
          "Kitchen",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Assiette",
          "Sel",
          "Cuisine",
          "Feu"
        ],
        "explain": "\"Wuta\" = Fire.",
        "explainFr": "« Wuta » = Feu."
      },
      {
        "id": "ha-k3a7-m7",
        "type": "multiple-choice",
        "question": "What does \"Jaka\" mean?",
        "questionFr": "Que veut dire « Jaka » ?",
        "correctAnswer": "Bag",
        "options": [
          "Book",
          "School",
          "Bag",
          "Teacher (a woman)"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Livre",
          "École",
          "Sac",
          "Enseignante"
        ],
        "explain": "\"Jaka\" = Bag.",
        "explainFr": "« Jaka » = Sac."
      },
      {
        "id": "ha-k3a7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Hausa?",
        "questionFr": "Comment dit-on « Six » en haoussa ?",
        "correctAnswer": "Shida",
        "options": [
          "Takwas",
          "Bakwai",
          "Tara",
          "Shida"
        ],
        "explain": "\"Shida\" = Six.",
        "explainFr": "« Shida » = Six."
      },
      {
        "id": "ha-k3a7-m9",
        "type": "multiple-choice",
        "question": "What does \"Goma\" mean?",
        "questionFr": "Que veut dire « Goma » ?",
        "correctAnswer": "Ten",
        "options": [
          "Eight",
          "Nine",
          "Seven",
          "Ten"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Huit",
          "Neuf",
          "Sept",
          "Dix"
        ],
        "explain": "\"Goma\" = Ten.",
        "explainFr": "« Goma » = Dix."
      },
      {
        "id": "ha-k3a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood, wood\" in Hausa?",
        "questionFr": "Comment dit-on « Bois » en haoussa ?",
        "correctAnswer": "Itace",
        "options": [
          "Dafa",
          "Faranti",
          "Itace",
          "Gishiri"
        ],
        "explain": "\"Itace\" = Firewood, wood.",
        "explainFr": "« Itace » = Bois."
      },
      {
        "id": "ha-k3a7-m11",
        "type": "multiple-choice",
        "question": "What does \"Malama\" mean?",
        "questionFr": "Que veut dire « Malama » ?",
        "correctAnswer": "Teacher (a woman)",
        "options": [
          "Student",
          "Book",
          "Teacher (a woman)",
          "Bag"
        ],
        "correctAnswerFr": "Enseignante",
        "optionsFr": [
          "Élève",
          "Livre",
          "Enseignante",
          "Sac"
        ],
        "explain": "\"Malama\" = a woman teacher, \"malami\" = a man teacher. Pupils call them Malama / Malam.",
        "explainFr": "« Malama » = une enseignante, « malami » = un enseignant. Les élèves disent Malama / Malam."
      },
      {
        "id": "ha-k3a7-m12",
        "type": "multiple-choice",
        "question": "Amina asks: \"Mu huɗu ne. Kawo faranti huɗu.\" Give the right number.",
        "questionFr": "Amina demande : « Mu huɗu ne. Kawo faranti huɗu. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Mu huɗu ne\" = we are four.",
        "explainFr": "« Mu huɗu ne » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Mu huɗu ne. Kawo faranti huɗu.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ha-k3a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Count\" in Hausa?",
        "questionFr": "Comment dit-on « Compter » en haoussa ?",
        "correctAnswer": "Ƙirga",
        "options": [
          "Ƙirga",
          "Bakwai",
          "Takwas",
          "Goma"
        ],
        "explain": "\"Ƙirga\" = Count.",
        "explainFr": "« Ƙirga » = Compter."
      },
      {
        "id": "ha-k3a7-m14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ina kwananku! Ku tashi.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ina kwananku! Ku tashi. »",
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
        "explain": "Morning at school.",
        "explainFr": "Le matin à l'école.",
        "act": {
          "scene": "school",
          "line": "Ina kwananku! Ku tashi."
        }
      },
      {
        "id": "ha-k3a7-m15",
        "type": "multiple-choice",
        "question": "What does \"Kuɗi\" mean?",
        "questionFr": "Que veut dire « Kuɗi » ?",
        "correctAnswer": "Money",
        "options": [
          "Money",
          "Corn",
          "Plantain",
          "Market stall"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Argent",
          "Maïs",
          "Banane plantain",
          "Étal"
        ],
        "explain": "\"Kuɗi\" = Money.",
        "explainFr": "« Kuɗi » = Argent."
      },
      {
        "id": "ha-k3a7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Hausa?",
        "questionFr": "Comment dit-on « École » en haoussa ?",
        "correctAnswer": "Makaranta",
        "options": [
          "Alli",
          "Makaranta",
          "Allo",
          "Ɗalibi"
        ],
        "explain": "\"Makaranta\" = School.",
        "explainFr": "« Makaranta » = École."
      },
      {
        "id": "ha-k3a7-m17",
        "type": "multiple-choice",
        "question": "What does \"Tara\" mean?",
        "questionFr": "Que veut dire « Tara » ?",
        "correctAnswer": "Nine",
        "options": [
          "Ten",
          "Nine",
          "Seven",
          "Count"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Dix",
          "Neuf",
          "Sept",
          "Compter"
        ],
        "explain": "\"Tara\" = Nine.",
        "explainFr": "« Tara » = Neuf."
      },
      {
        "id": "ha-k3a7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Yam\" in Hausa?",
        "questionFr": "Comment dit-on « Igname » en haoussa ?",
        "correctAnswer": "Doya",
        "options": [
          "Abinci",
          "Agade",
          "Masara",
          "Doya"
        ],
        "explain": "\"Doya\" = Yam.",
        "explainFr": "« Doya » = Igname."
      },
      {
        "id": "ha-k3a7-q20",
        "type": "multiple-choice",
        "question": "The teacher smiles: \"Kai ɗalibi nagari ne!\" What are you?",
        "questionFr": "L'enseignante sourit : « Kai ɗalibi nagari ne ! » Que es-tu ?",
        "correctAnswer": "A good student",
        "options": [
          "A good student",
          "A teacher",
          "A trader",
          "A cook"
        ],
        "correctAnswerFr": "Un bon élève",
        "optionsFr": [
          "Un bon élève",
          "Un enseignant",
          "Un commerçant",
          "Un cuisinier"
        ],
        "explain": "\"Ɗalibi nagari\" = a good student (a girl: ɗaliba ta gari): your title for this stage!",
        "explainFr": "« Ɗalibi nagari » = un bon élève (une fille : ɗaliba ta gari) : ton titre pour cette étape !",
        "talk": {
          "who": "ada",
          "line": "Kai ɗalibi nagari ne!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ha-k3b-1",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Karanta da rubuta: read and write",
    "titleFr": "Karanta da rubuta : lire et écrire",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3b1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Buɗe littafi, karanta shi.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Buɗe littafi, karanta shi. »",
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
        "explain": "\"Karanta shi\" = read it.",
        "explainFr": "« Karanta shi » = lis-le.",
        "act": {
          "scene": "school",
          "line": "Buɗe littafi, karanta shi."
        }
      },
      {
        "id": "ha-k3b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Karanta\" mean?",
        "questionFr": "Que veut dire « Karanta » ?",
        "correctAnswer": "Read",
        "options": [
          "Reading, studying",
          "Read",
          "Letter (of the alphabet)",
          "Page"
        ],
        "correctAnswerFr": "Lire",
        "optionsFr": [
          "La lecture, les études",
          "Lire",
          "Lettre (de l'alphabet)",
          "Page"
        ],
        "explain": "\"Karanta\" = Read.",
        "explainFr": "« Karanta » = Lire."
      },
      {
        "id": "ha-k3b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Rubuta\" mean?",
        "questionFr": "Que veut dire « Rubuta » ?",
        "correctAnswer": "Write",
        "options": [
          "Letter (of the alphabet)",
          "Write",
          "Word",
          "Page"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Lettre (de l'alphabet)",
          "Écrire",
          "Mot",
          "Page"
        ],
        "explain": "\"Rubuta\" = Write.",
        "explainFr": "« Rubuta » = Écrire."
      },
      {
        "id": "ha-k3b1-q4",
        "type": "multiple-choice",
        "question": "The teacher says \"Ku karanta da ƙarfi.\" What should you do?",
        "questionFr": "L'enseignante dit « Ku karanta da ƙarfi. » Que dois-tu faire ?",
        "correctAnswer": "Read it aloud",
        "options": [
          "Read it aloud",
          "Write it",
          "Close the book",
          "Go home"
        ],
        "correctAnswerFr": "Lis-le à voix haute",
        "optionsFr": [
          "Lis-le à voix haute",
          "Écris-le",
          "Ferme le livre",
          "Rentre"
        ],
        "explain": "\"Da ƙarfi\" = with strength: out loud.",
        "explainFr": "« Da ƙarfi » = avec force : à voix haute."
      },
      {
        "id": "ha-k3b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Karatu\" mean?",
        "questionFr": "Que veut dire « Karatu » ?",
        "correctAnswer": "Reading, studying",
        "options": [
          "Reading, studying",
          "Letter (of the alphabet)",
          "Word",
          "Write"
        ],
        "correctAnswerFr": "La lecture, les études",
        "optionsFr": [
          "La lecture, les études",
          "Lettre (de l'alphabet)",
          "Mot",
          "Écrire"
        ],
        "explain": "\"Karatu\" = Reading, studying.",
        "explainFr": "« Karatu » = La lecture, les études."
      },
      {
        "id": "ha-k3b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Harafi\" mean?",
        "questionFr": "Que veut dire « Harafi » ?",
        "correctAnswer": "Letter (of the alphabet)",
        "options": [
          "Page",
          "Read",
          "Letter (of the alphabet)",
          "Reading, studying"
        ],
        "correctAnswerFr": "Lettre (de l'alphabet)",
        "optionsFr": [
          "Page",
          "Lire",
          "Lettre (de l'alphabet)",
          "La lecture, les études"
        ],
        "explain": "\"Harafi\" = Letter (of the alphabet).",
        "explainFr": "« Harafi » = Lettre (de l'alphabet)."
      },
      {
        "id": "ha-k3b1-q7",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Rubuta sunanka a kan allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Rubuta sunanka a kan allo. »",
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
        "explain": "\"Rubuta\" = write.",
        "explainFr": "« Rubuta » = écris.",
        "act": {
          "scene": "school",
          "line": "Rubuta sunanka a kan allo.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ha-k3b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Kalma\" mean?",
        "questionFr": "Que veut dire « Kalma » ?",
        "correctAnswer": "Word",
        "options": [
          "Write",
          "Read",
          "Word",
          "Reading, studying"
        ],
        "correctAnswerFr": "Mot",
        "optionsFr": [
          "Écrire",
          "Lire",
          "Mot",
          "La lecture, les études"
        ],
        "explain": "\"Kalma\" = Word.",
        "explainFr": "« Kalma » = Mot."
      },
      {
        "id": "ha-k3b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Shafi\" mean?",
        "questionFr": "Que veut dire « Shafi » ?",
        "correctAnswer": "Page",
        "options": [
          "Letter (of the alphabet)",
          "Reading, studying",
          "Page",
          "Read"
        ],
        "correctAnswerFr": "Page",
        "optionsFr": [
          "Lettre (de l'alphabet)",
          "La lecture, les études",
          "Page",
          "Lire"
        ],
        "explain": "\"Shafi\" = Page.",
        "explainFr": "« Shafi » = Page."
      },
      {
        "id": "ha-k3b1-q10",
        "type": "multiple-choice",
        "question": "The Hausa (Boko) alphabet has a letter English does not. Which one?",
        "questionFr": "L'alphabet haoussa (boko) a une lettre que l'anglais n'a pas. Laquelle ?",
        "correctAnswer": "ƙ",
        "options": [
          "ƙ",
          "p",
          "v",
          "x"
        ],
        "explain": "Boko adds ɓ, ɗ, ƙ and ƴ, and has no p, q, v or x (Hausa says f where English has p).",
        "explainFr": "Le boko ajoute ɓ, ɗ, ƙ et ƴ, et n'a pas de p, q, v ni x (le haoussa dit f là où l'anglais a p)."
      },
      {
        "id": "ha-k3b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Word\" in Hausa?",
        "questionFr": "Comment dit-on « Mot » en haoussa ?",
        "correctAnswer": "Kalma",
        "options": [
          "Kalma",
          "Rubuta",
          "Shafi",
          "Karanta"
        ],
        "explain": "\"Kalma\" = Word.",
        "explainFr": "« Kalma » = Mot."
      },
      {
        "id": "ha-k3b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Read\" in Hausa?",
        "questionFr": "Comment dit-on « Lire » en haoussa ?",
        "correctAnswer": "Karanta",
        "options": [
          "Karatu",
          "Harafi",
          "Karanta",
          "Kalma"
        ],
        "explain": "\"Karanta\" = Read.",
        "explainFr": "« Karanta » = Lire."
      },
      {
        "id": "ha-k3b1-q13",
        "type": "multiple-choice",
        "question": "Long before Boko (Latin letters), Hausa was written in another script. Which?",
        "questionFr": "Bien avant le boko (lettres latines), le haoussa s'écrivait avec une autre écriture. Laquelle ?",
        "correctAnswer": "Ajami, Arabic letters",
        "options": [
          "Ajami, Arabic letters",
          "Chinese characters",
          "Greek letters",
          "It was never written"
        ],
        "correctAnswerFr": "Ajami, en lettres arabes",
        "optionsFr": [
          "Ajami, en lettres arabes",
          "Caractères chinois",
          "Lettres grecques",
          "Il ne s'écrivait pas"
        ],
        "explain": "Ajami = Hausa in Arabic letters, used for centuries for poems, letters and history. Many people still read it.",
        "explainFr": "L'ajami = le haoussa en lettres arabes, utilisé depuis des siècles pour les poèmes, les lettres et l'histoire. Beaucoup le lisent encore."
      },
      {
        "id": "ha-k3b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Letter (of the alphabet)\" in Hausa?",
        "questionFr": "Comment dit-on « Lettre (de l'alphabet) » en haoussa ?",
        "correctAnswer": "Harafi",
        "options": [
          "Harafi",
          "Rubuta",
          "Karanta",
          "Karatu"
        ],
        "explain": "\"Harafi\" = Letter (of the alphabet).",
        "explainFr": "« Harafi » = Lettre (de l'alphabet)."
      },
      {
        "id": "ha-k3b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Reading, studying\" in Hausa?",
        "questionFr": "Comment dit-on « La lecture, les études » en haoussa ?",
        "correctAnswer": "Karatu",
        "options": [
          "Rubuta",
          "Harafi",
          "Karanta",
          "Karatu"
        ],
        "explain": "\"Karatu\" = Reading, studying.",
        "explainFr": "« Karatu » = La lecture, les études."
      },
      {
        "id": "ha-k3b1-q16",
        "type": "type-answer",
        "question": "Type \"Write\" in Hausa",
        "questionFr": "Écris « Écrire » en haoussa",
        "correctAnswer": "Rubuta",
        "explain": "\"Rubuta\" = Write.",
        "explainFr": "« Rubuta » = Écrire."
      },
      {
        "id": "ha-k3b1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Goge allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Goge allo. »",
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
        "explain": "Wipe the board.",
        "explainFr": "Efface le tableau.",
        "act": {
          "scene": "school",
          "line": "Goge allo."
        }
      },
      {
        "id": "ha-k3b1-q18",
        "type": "type-answer",
        "question": "Type \"Read\" in Hausa",
        "questionFr": "Écris « Lire » en haoussa",
        "correctAnswer": "Karanta",
        "explain": "\"Karanta\" = Read.",
        "explainFr": "« Karanta » = Lire."
      },
      {
        "id": "ha-k3b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Hausa?",
        "questionFr": "Comment dit-on « Écrire » en haoussa ?",
        "correctAnswer": "Rubuta",
        "options": [
          "Rubuta",
          "Harafi",
          "Shafi",
          "Karatu"
        ],
        "explain": "\"Rubuta\" = Write.",
        "explainFr": "« Rubuta » = Écrire."
      },
      {
        "id": "ha-k3b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Page\" in Hausa?",
        "questionFr": "Comment dit-on « Page » en haoussa ?",
        "correctAnswer": "Shafi",
        "options": [
          "Harafi",
          "Rubuta",
          "Shafi",
          "Kalma"
        ],
        "explain": "\"Shafi\" = Page.",
        "explainFr": "« Shafi » = Page."
      }
    ]
  },
  {
    "id": "ha-k3b-2",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ku saurara: listen",
    "titleFr": "Ku saurara : écoutez",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3b2-q1",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Ku yi shiru! Ku saurara.\" What does she want?",
        "questionFr": "La classe est bruyante. L'enseignante dit « Ku yi shiru ! Ku saurara. » Que veut-elle ?",
        "correctAnswer": "Quiet, and listen",
        "options": [
          "Quiet, and listen",
          "Stand up and dance",
          "Go outside",
          "Eat your food"
        ],
        "correctAnswerFr": "Le silence, et écoutez",
        "optionsFr": [
          "Le silence, et écoutez",
          "Levez-vous et dansez",
          "Sortez",
          "Mangez"
        ],
        "talk": {
          "who": "ada",
          "line": "Ku yi shiru! Ku saurara.",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k3b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Ji\" mean?",
        "questionFr": "Que veut dire « Ji » ?",
        "correctAnswer": "Hear",
        "options": [
          "I understand",
          "Question",
          "Hear",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Entendre",
        "optionsFr": [
          "Je comprends",
          "Question",
          "Entendre",
          "Écoutez"
        ],
        "explain": "\"Ji\" = Hear.",
        "explainFr": "« Ji » = Entendre."
      },
      {
        "id": "ha-k3b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ku saurara\" mean?",
        "questionFr": "Que veut dire « Ku saurara » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Listen (all of you)",
          "Be quiet (all of you)",
          "Answer",
          "I understand"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Écoutez",
          "Taisez-vous",
          "Réponse",
          "Je comprends"
        ],
        "explain": "\"Ku saurara\" = Listen (all of you).",
        "explainFr": "« Ku saurara » = Écoutez."
      },
      {
        "id": "ha-k3b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Na gane\" mean?",
        "questionFr": "Que veut dire « Na gane » ?",
        "correctAnswer": "I understand",
        "options": [
          "Hear",
          "I understand",
          "Question",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Entendre",
          "Je comprends",
          "Question",
          "Taisez-vous"
        ],
        "explain": "\"Na gane\" = I understand.",
        "explainFr": "« Na gane » = Je comprends."
      },
      {
        "id": "ha-k3b2-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ku zauna, ku saurara.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ku zauna, ku saurara. »",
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
        "explain": "Sit and listen.",
        "explainFr": "Assieds-toi et écoute.",
        "act": {
          "scene": "school",
          "line": "Ku zauna, ku saurara.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "ha-k3b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Tambaya\" mean?",
        "questionFr": "Que veut dire « Tambaya » ?",
        "correctAnswer": "Question",
        "options": [
          "Answer",
          "Question",
          "Listen (all of you)",
          "Hear"
        ],
        "correctAnswerFr": "Question",
        "optionsFr": [
          "Réponse",
          "Question",
          "Écoutez",
          "Entendre"
        ],
        "explain": "\"Tambaya\" = Question.",
        "explainFr": "« Tambaya » = Question."
      },
      {
        "id": "ha-k3b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Amsa\" mean?",
        "questionFr": "Que veut dire « Amsa » ?",
        "correctAnswer": "Answer",
        "options": [
          "Be quiet (all of you)",
          "Answer",
          "Hear",
          "Question"
        ],
        "correctAnswerFr": "Réponse",
        "optionsFr": [
          "Taisez-vous",
          "Réponse",
          "Entendre",
          "Question"
        ],
        "explain": "\"Amsa\" = Answer.",
        "explainFr": "« Amsa » = Réponse."
      },
      {
        "id": "ha-k3b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Ku yi shiru\" mean?",
        "questionFr": "Que veut dire « Ku yi shiru » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Answer",
          "Question",
          "Be quiet (all of you)",
          "Hear"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Réponse",
          "Question",
          "Taisez-vous",
          "Entendre"
        ],
        "explain": "\"Shiru\" = silence: \"Ku yi shiru\" = make silence.",
        "explainFr": "« Shiru » = silence : « Ku yi shiru » = faites silence."
      },
      {
        "id": "ha-k3b2-q9",
        "type": "multiple-choice",
        "question": "She explains and asks \"Kun gane?\" You understood. What do you say?",
        "questionFr": "Elle explique et demande « Kun gane ? » Tu as compris. Que dis-tu ?",
        "correctAnswer": "Na gane, Malama",
        "options": [
          "Na gane, Malama",
          "Ba komai, Malama",
          "Sai an jima, Malama",
          "Barka da zuwa, Malama"
        ],
        "talk": {
          "who": "ada",
          "line": "Kun gane?"
        }
      },
      {
        "id": "ha-k3b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Hausa?",
        "questionFr": "Comment dit-on « Écoutez » en haoussa ?",
        "correctAnswer": "Ku saurara",
        "options": [
          "Amsa",
          "Ku yi shiru",
          "Ji",
          "Ku saurara"
        ],
        "explain": "\"Ku saurara\" = Listen (all of you).",
        "explainFr": "« Ku saurara » = Écoutez."
      },
      {
        "id": "ha-k3b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Answer\" in Hausa?",
        "questionFr": "Comment dit-on « Réponse » en haoussa ?",
        "correctAnswer": "Amsa",
        "options": [
          "Ku saurara",
          "Amsa",
          "Tambaya",
          "Ji"
        ],
        "explain": "\"Amsa\" = Answer.",
        "explainFr": "« Amsa » = Réponse."
      },
      {
        "id": "ha-k3b2-q12",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Hausa",
        "questionFr": "Écris « Écoutez » en haoussa",
        "correctAnswer": "Ku saurara",
        "explain": "\"Ku saurara\" = Listen (all of you).",
        "explainFr": "« Ku saurara » = Écoutez."
      },
      {
        "id": "ha-k3b2-q13",
        "type": "multiple-choice",
        "question": "What is the \"amsa\" to a question?",
        "questionFr": "Qu'est-ce que l'« amsa » d'une question ?",
        "correctAnswer": "The answer",
        "options": [
          "The answer",
          "The teacher",
          "The book",
          "The board"
        ],
        "correctAnswerFr": "La réponse",
        "optionsFr": [
          "La réponse",
          "L'enseignant",
          "Le livre",
          "Le tableau"
        ]
      },
      {
        "id": "ha-k3b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Question\" in Hausa?",
        "questionFr": "Comment dit-on « Question » en haoussa ?",
        "correctAnswer": "Tambaya",
        "options": [
          "Ku yi shiru",
          "Amsa",
          "Na gane",
          "Tambaya"
        ],
        "explain": "\"Tambaya\" = Question.",
        "explainFr": "« Tambaya » = Question."
      },
      {
        "id": "ha-k3b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Hausa?",
        "questionFr": "Comment dit-on « Taisez-vous » en haoussa ?",
        "correctAnswer": "Ku yi shiru",
        "options": [
          "Amsa",
          "Ji",
          "Ku yi shiru",
          "Tambaya"
        ],
        "explain": "\"Shiru\" = silence: \"Ku yi shiru\" = make silence.",
        "explainFr": "« Shiru » = silence : « Ku yi shiru » = faites silence."
      },
      {
        "id": "ha-k3b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Hear\" in Hausa?",
        "questionFr": "Comment dit-on « Entendre » en haoussa ?",
        "correctAnswer": "Ji",
        "options": [
          "Ku saurara",
          "Tambaya",
          "Ji",
          "Amsa"
        ],
        "explain": "\"Ji\" = Hear.",
        "explainFr": "« Ji » = Entendre."
      },
      {
        "id": "ha-k3b2-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nuna amsa a kan allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Nuna amsa a kan allo. »",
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
        "explain": "Point at the answer on the board.",
        "explainFr": "Montre la réponse au tableau.",
        "act": {
          "scene": "school",
          "line": "Nuna amsa a kan allo."
        }
      },
      {
        "id": "ha-k3b2-q18",
        "type": "type-answer",
        "question": "Type \"I understand\" in Hausa",
        "questionFr": "Écris « Je comprends » en haoussa",
        "correctAnswer": "Na gane",
        "explain": "\"Na gane\" = I understand.",
        "explainFr": "« Na gane » = Je comprends."
      },
      {
        "id": "ha-k3b2-q19",
        "type": "type-answer",
        "question": "Type \"Hear\" in Hausa",
        "questionFr": "Écris « Entendre » en haoussa",
        "correctAnswer": "Ji",
        "explain": "\"Ji\" = Hear.",
        "explainFr": "« Ji » = Entendre."
      },
      {
        "id": "ha-k3b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Hausa?",
        "questionFr": "Comment dit-on « Je comprends » en haoussa ?",
        "correctAnswer": "Na gane",
        "options": [
          "Tambaya",
          "Na gane",
          "Ku saurara",
          "Ji"
        ],
        "explain": "\"Na gane\" = I understand.",
        "explainFr": "« Na gane » = Je comprends."
      }
    ]
  },
  {
    "id": "ha-k3b-3",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ban gane ba: I don't understand",
    "titleFr": "Ban gane ba : je ne comprends pas",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3b3-q1",
        "type": "multiple-choice",
        "question": "The teacher speaks very fast. What can you ask?",
        "questionFr": "L'enseignante parle très vite. Que peux-tu demander ?",
        "correctAnswer": "Don Allah, a hankali",
        "options": [
          "Don Allah, a hankali",
          "Don Allah, zauna",
          "Barka da zuwa",
          "Sai an jima, Malama"
        ],
        "explain": "\"A hankali\" = slowly, carefully.",
        "explainFr": "« A hankali » = lentement, doucement."
      },
      {
        "id": "ha-k3b3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ban gane ba\" mean?",
        "questionFr": "Que veut dire « Ban gane ba » ?",
        "correctAnswer": "I don't understand",
        "options": [
          "I don't understand",
          "I have a question",
          "Help me",
          "Slowly, carefully"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne comprends pas",
          "J'ai une question",
          "Aide-moi",
          "Lentement, doucement"
        ],
        "explain": "\"Ban gane ba\" = I don't understand.",
        "explainFr": "« Ban gane ba » = Je ne comprends pas."
      },
      {
        "id": "ha-k3b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Don Allah, sake faɗa\" mean?",
        "questionFr": "Que veut dire « Don Allah, sake faɗa » ?",
        "correctAnswer": "Please say it again",
        "options": [
          "I don't understand",
          "Help me",
          "Slowly, carefully",
          "Please say it again"
        ],
        "correctAnswerFr": "Répète, s'il te plaît",
        "optionsFr": [
          "Je ne comprends pas",
          "Aide-moi",
          "Lentement, doucement",
          "Répète, s'il te plaît"
        ],
        "explain": "\"Don Allah, sake faɗa\" = Please say it again.",
        "explainFr": "« Don Allah, sake faɗa » = Répète, s'il te plaît."
      },
      {
        "id": "ha-k3b3-q4",
        "type": "multiple-choice",
        "question": "What does \"A hankali\" mean?",
        "questionFr": "Que veut dire « A hankali » ?",
        "correctAnswer": "Slowly, carefully",
        "options": [
          "Slowly, carefully",
          "Help me",
          "I forgot",
          "I don't understand"
        ],
        "correctAnswerFr": "Lentement, doucement",
        "optionsFr": [
          "Lentement, doucement",
          "Aide-moi",
          "J'ai oublié",
          "Je ne comprends pas"
        ],
        "explain": "\"A hankali\" = Slowly, carefully.",
        "explainFr": "« A hankali » = Lentement, doucement."
      },
      {
        "id": "ha-k3b3-q5",
        "type": "multiple-choice",
        "question": "You did not understand at all. What do you tell the teacher?",
        "questionFr": "Tu n'as rien compris. Que dis-tu à l'enseignante ?",
        "correctAnswer": "Ban gane ba, Malama",
        "options": [
          "Ban gane ba, Malama",
          "Na gane, Malama",
          "Na gode, Malama",
          "Na dawo, Malama"
        ],
        "explain": "\"Ban ... ba\" = I did not: \"ban gane ba\" = I did not understand.",
        "explainFr": "« Ban ... ba » = je n'ai pas : « ban gane ba » = je n'ai pas compris."
      },
      {
        "id": "ha-k3b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ina da tambaya\" mean?",
        "questionFr": "Que veut dire « Ina da tambaya » ?",
        "correctAnswer": "I have a question",
        "options": [
          "Help me",
          "Please say it again",
          "I have a question",
          "I forgot"
        ],
        "correctAnswerFr": "J'ai une question",
        "optionsFr": [
          "Aide-moi",
          "Répète, s'il te plaît",
          "J'ai une question",
          "J'ai oublié"
        ],
        "explain": "\"Ina da\" = I have.",
        "explainFr": "« Ina da » = j'ai."
      },
      {
        "id": "ha-k3b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Taimake ni\" mean?",
        "questionFr": "Que veut dire « Taimake ni » ?",
        "correctAnswer": "Help me",
        "options": [
          "I don't understand",
          "I have a question",
          "Help me",
          "I forgot"
        ],
        "correctAnswerFr": "Aide-moi",
        "optionsFr": [
          "Je ne comprends pas",
          "J'ai une question",
          "Aide-moi",
          "J'ai oublié"
        ],
        "explain": "\"Taimake ni\" = Help me.",
        "explainFr": "« Taimake ni » = Aide-moi."
      },
      {
        "id": "ha-k3b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Na manta\" mean?",
        "questionFr": "Que veut dire « Na manta » ?",
        "correctAnswer": "I forgot",
        "options": [
          "Please say it again",
          "I forgot",
          "Slowly, carefully",
          "I have a question"
        ],
        "correctAnswerFr": "J'ai oublié",
        "optionsFr": [
          "Répète, s'il te plaît",
          "J'ai oublié",
          "Lentement, doucement",
          "J'ai une question"
        ],
        "explain": "\"Na manta\" = I forgot.",
        "explainFr": "« Na manta » = J'ai oublié."
      },
      {
        "id": "ha-k3b3-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kana da tambaya? Tashi.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Kana da tambaya? Tashi. »",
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
        "explain": "\"Kana da tambaya?\" = do you have a question? (to a girl: kina). Stand to ask it.",
        "explainFr": "« Kana da tambaya ? » = tu as une question ? (à une fille : kina). Lève-toi pour la poser.",
        "act": {
          "scene": "school",
          "line": "Kana da tambaya? Tashi."
        }
      },
      {
        "id": "ha-k3b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly, carefully\" in Hausa?",
        "questionFr": "Comment dit-on « Lentement, doucement » en haoussa ?",
        "correctAnswer": "A hankali",
        "options": [
          "Ina da tambaya",
          "Don Allah, sake faɗa",
          "Taimake ni",
          "A hankali"
        ],
        "explain": "\"A hankali\" = Slowly, carefully.",
        "explainFr": "« A hankali » = Lentement, doucement."
      },
      {
        "id": "ha-k3b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I forgot\" in Hausa?",
        "questionFr": "Comment dit-on « J'ai oublié » en haoussa ?",
        "correctAnswer": "Na manta",
        "options": [
          "Taimake ni",
          "Ban gane ba",
          "A hankali",
          "Na manta"
        ],
        "explain": "\"Na manta\" = I forgot.",
        "explainFr": "« Na manta » = J'ai oublié."
      },
      {
        "id": "ha-k3b3-q12",
        "type": "type-answer",
        "question": "Type \"I have a question\" in Hausa",
        "questionFr": "Écris « J'ai une question » en haoussa",
        "correctAnswer": "Ina da tambaya",
        "explain": "\"Ina da\" = I have.",
        "explainFr": "« Ina da » = j'ai."
      },
      {
        "id": "ha-k3b3-q13",
        "type": "multiple-choice",
        "question": "Amina forgot her book at home. What does she say?",
        "questionFr": "Amina a oublié son livre à la maison. Que dit-elle ?",
        "correctAnswer": "Na manta littafina",
        "options": [
          "Na manta littafina",
          "Ina da littafina",
          "Na karanta littafina",
          "Na gode"
        ],
        "talk": {
          "who": "ada",
          "line": "Kai! Na manta littafina!",
          "reply": "Sannu!"
        }
      },
      {
        "id": "ha-k3b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Hausa?",
        "questionFr": "Comment dit-on « J'ai une question » en haoussa ?",
        "correctAnswer": "Ina da tambaya",
        "options": [
          "Taimake ni",
          "Ina da tambaya",
          "Ban gane ba",
          "Don Allah, sake faɗa"
        ],
        "explain": "\"Ina da\" = I have.",
        "explainFr": "« Ina da » = j'ai."
      },
      {
        "id": "ha-k3b3-q15",
        "type": "type-answer",
        "question": "Type \"Slowly, carefully\" in Hausa",
        "questionFr": "Écris « Lentement, doucement » en haoussa",
        "correctAnswer": "A hankali",
        "explain": "\"A hankali\" = Slowly, carefully.",
        "explainFr": "« A hankali » = Lentement, doucement."
      },
      {
        "id": "ha-k3b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Please say it again\" in Hausa?",
        "questionFr": "Comment dit-on « Répète, s'il te plaît » en haoussa ?",
        "correctAnswer": "Don Allah, sake faɗa",
        "options": [
          "Ina da tambaya",
          "Na manta",
          "Don Allah, sake faɗa",
          "A hankali"
        ],
        "explain": "\"Don Allah, sake faɗa\" = Please say it again.",
        "explainFr": "« Don Allah, sake faɗa » = Répète, s'il te plaît."
      },
      {
        "id": "ha-k3b3-q17",
        "type": "type-answer",
        "question": "Ask Musa for help: type \"help me\".",
        "questionFr": "Demande de l'aide à Musa : écris « aide-moi ».",
        "correctAnswer": "Taimake ni",
        "acceptedAnswers": [
          "Taimakeni"
        ]
      },
      {
        "id": "ha-k3b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I don't understand\" in Hausa?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en haoussa ?",
        "correctAnswer": "Ban gane ba",
        "options": [
          "Ban gane ba",
          "Taimake ni",
          "Don Allah, sake faɗa",
          "A hankali"
        ],
        "explain": "\"Ban gane ba\" = I don't understand.",
        "explainFr": "« Ban gane ba » = Je ne comprends pas."
      },
      {
        "id": "ha-k3b3-q19",
        "type": "type-answer",
        "question": "Type \"I don't understand\" in Hausa",
        "questionFr": "Écris « Je ne comprends pas » en haoussa",
        "correctAnswer": "Ban gane ba",
        "explain": "\"Ban gane ba\" = I don't understand.",
        "explainFr": "« Ban gane ba » = Je ne comprends pas."
      },
      {
        "id": "ha-k3b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Help me\" in Hausa?",
        "questionFr": "Comment dit-on « Aide-moi » en haoussa ?",
        "correctAnswer": "Taimake ni",
        "options": [
          "Taimake ni",
          "Ina da tambaya",
          "Don Allah, sake faɗa",
          "Na manta"
        ],
        "explain": "\"Taimake ni\" = Help me.",
        "explainFr": "« Taimake ni » = Aide-moi."
      }
    ]
  },
  {
    "id": "ha-k3b-4",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Kayan makaranta: school things",
    "titleFr": "Kayan makaranta : les affaires d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3b4-q1",
        "type": "multiple-choice",
        "question": "What does \"Fensir\" mean?",
        "questionFr": "Que veut dire « Fensir » ?",
        "correctAnswer": "Pencil",
        "options": [
          "Ruler",
          "Storybook",
          "Table, desk",
          "Pencil"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Règle",
          "Livre d'histoires",
          "Table, bureau",
          "Crayon"
        ],
        "explain": "\"Fensir\" comes from English \"pencil\": Hausa has no p, so it says f.",
        "explainFr": "« Fensir » vient de l'anglais « pencil » : le haoussa n'a pas de p, il dit f."
      },
      {
        "id": "ha-k3b4-q2",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ɗauki jaka, ka fitar da biro.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ɗauki jaka, ka fitar da biro. »",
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
        "explain": "\"Fitar da\" = take out. First, take your bag.",
        "explainFr": "« Fitar da » = sortir. D'abord, prends ton sac.",
        "act": {
          "scene": "school",
          "line": "Ɗauki jaka, ka fitar da biro."
        }
      },
      {
        "id": "ha-k3b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Biro\" mean?",
        "questionFr": "Que veut dire « Biro » ?",
        "correctAnswer": "Pen",
        "options": [
          "Classroom, class",
          "Table, desk",
          "Pencil",
          "Pen"
        ],
        "correctAnswerFr": "Stylo",
        "optionsFr": [
          "Classe",
          "Table, bureau",
          "Crayon",
          "Stylo"
        ],
        "explain": "\"Biro\" = Pen.",
        "explainFr": "« Biro » = Stylo."
      },
      {
        "id": "ha-k3b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Tebur\" mean?",
        "questionFr": "Que veut dire « Tebur » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "Pen",
          "Ruler",
          "Table, desk",
          "Pencil"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Stylo",
          "Règle",
          "Table, bureau",
          "Crayon"
        ],
        "explain": "\"Tebur\" = Table, desk.",
        "explainFr": "« Tebur » = Table, bureau."
      },
      {
        "id": "ha-k3b4-q5",
        "type": "multiple-choice",
        "question": "What does \"Aji\" mean?",
        "questionFr": "Que veut dire « Aji » ?",
        "correctAnswer": "Classroom, class",
        "options": [
          "Classroom, class",
          "Pen",
          "Storybook",
          "Pencil"
        ],
        "correctAnswerFr": "Classe",
        "optionsFr": [
          "Classe",
          "Stylo",
          "Livre d'histoires",
          "Crayon"
        ],
        "explain": "\"Aji\" = Classroom, class.",
        "explainFr": "« Aji » = Classe."
      },
      {
        "id": "ha-k3b4-q6",
        "type": "multiple-choice",
        "question": "Musa asks \"Akwai fensir?\" What does he want?",
        "questionFr": "Musa demande « Akwai fensir ? » Que veut-il ?",
        "correctAnswer": "A pencil",
        "options": [
          "A pencil",
          "A chair",
          "A bag",
          "Some food"
        ],
        "correctAnswerFr": "Un crayon",
        "optionsFr": [
          "Un crayon",
          "Une chaise",
          "Un sac",
          "De la nourriture"
        ],
        "explain": "\"Akwai\" = there is: \"Akwai fensir?\" = is there a pencil?",
        "explainFr": "« Akwai » = il y a : « Akwai fensir ? » = il y a un crayon ?",
        "talk": {
          "who": "ugo",
          "line": "Akwai fensir?"
        }
      },
      {
        "id": "ha-k3b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Littafin labari\" mean?",
        "questionFr": "Que veut dire « Littafin labari » ?",
        "correctAnswer": "Storybook",
        "options": [
          "Pen",
          "Pencil",
          "Classroom, class",
          "Storybook"
        ],
        "correctAnswerFr": "Livre d'histoires",
        "optionsFr": [
          "Stylo",
          "Crayon",
          "Classe",
          "Livre d'histoires"
        ],
        "explain": "\"Littafin labari\" = book of stories (labari = story, news).",
        "explainFr": "« Littafin labari » = livre d'histoires (labari = histoire, nouvelle)."
      },
      {
        "id": "ha-k3b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Rula\" mean?",
        "questionFr": "Que veut dire « Rula » ?",
        "correctAnswer": "Ruler",
        "options": [
          "Pen",
          "Table, desk",
          "Pencil",
          "Ruler"
        ],
        "correctAnswerFr": "Règle",
        "optionsFr": [
          "Stylo",
          "Table, bureau",
          "Crayon",
          "Règle"
        ],
        "explain": "\"Rula\" = Ruler.",
        "explainFr": "« Rula » = Règle."
      },
      {
        "id": "ha-k3b4-q9",
        "type": "type-answer",
        "question": "Type \"Pen\" in Hausa",
        "questionFr": "Écris « Stylo » en haoussa",
        "correctAnswer": "Biro",
        "explain": "\"Biro\" = Pen.",
        "explainFr": "« Biro » = Stylo."
      },
      {
        "id": "ha-k3b4-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Buɗe littafin labari.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Buɗe littafin labari. »",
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
        "explain": "Open your storybook.",
        "explainFr": "Ouvre ton livre d'histoires.",
        "act": {
          "scene": "school",
          "line": "Buɗe littafin labari."
        }
      },
      {
        "id": "ha-k3b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Ruler\" in Hausa?",
        "questionFr": "Comment dit-on « Règle » en haoussa ?",
        "correctAnswer": "Rula",
        "options": [
          "Littafin labari",
          "Aji",
          "Tebur",
          "Rula"
        ],
        "explain": "\"Rula\" = Ruler.",
        "explainFr": "« Rula » = Règle."
      },
      {
        "id": "ha-k3b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Pen\" in Hausa?",
        "questionFr": "Comment dit-on « Stylo » en haoussa ?",
        "correctAnswer": "Biro",
        "options": [
          "Tebur",
          "Littafin labari",
          "Fensir",
          "Biro"
        ],
        "explain": "\"Biro\" = Pen.",
        "explainFr": "« Biro » = Stylo."
      },
      {
        "id": "ha-k3b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Storybook\" in Hausa?",
        "questionFr": "Comment dit-on « Livre d'histoires » en haoussa ?",
        "correctAnswer": "Littafin labari",
        "options": [
          "Biro",
          "Littafin labari",
          "Aji",
          "Fensir"
        ],
        "explain": "\"Littafin labari\" = book of stories (labari = story, news).",
        "explainFr": "« Littafin labari » = livre d'histoires (labari = histoire, nouvelle)."
      },
      {
        "id": "ha-k3b4-q14",
        "type": "multiple-choice",
        "question": "Where do you sit in class?",
        "questionFr": "Où t'assieds-tu en classe ?",
        "correctAnswer": "A kan kujera",
        "options": [
          "A kan kujera",
          "A kan allo",
          "Cikin jaka",
          "Cikin littafi"
        ],
        "explain": "\"A kan kujera\" = on the chair.",
        "explainFr": "« A kan kujera » = sur la chaise."
      },
      {
        "id": "ha-k3b4-q15",
        "type": "type-answer",
        "question": "Type \"Table, desk\" in Hausa",
        "questionFr": "Écris « Table, bureau » en haoussa",
        "correctAnswer": "Tebur",
        "explain": "\"Tebur\" = Table, desk.",
        "explainFr": "« Tebur » = Table, bureau."
      },
      {
        "id": "ha-k3b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Classroom, class\" in Hausa?",
        "questionFr": "Comment dit-on « Classe » en haoussa ?",
        "correctAnswer": "Aji",
        "options": [
          "Littafin labari",
          "Rula",
          "Aji",
          "Tebur"
        ],
        "explain": "\"Aji\" = Classroom, class.",
        "explainFr": "« Aji » = Classe."
      },
      {
        "id": "ha-k3b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Hausa?",
        "questionFr": "Comment dit-on « Crayon » en haoussa ?",
        "correctAnswer": "Fensir",
        "options": [
          "Fensir",
          "Tebur",
          "Aji",
          "Littafin labari"
        ],
        "explain": "\"Fensir\" comes from English \"pencil\": Hausa has no p, so it says f.",
        "explainFr": "« Fensir » vient de l'anglais « pencil » : le haoussa n'a pas de p, il dit f."
      },
      {
        "id": "ha-k3b4-q18",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Tashi, ka fita daga aji.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Tashi, ka fita daga aji. »",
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
        "explain": "\"Ka fita daga aji\" = go out of the class. Stand up first!",
        "explainFr": "« Ka fita daga aji » = sors de la classe. Lève-toi d'abord !",
        "act": {
          "scene": "school",
          "line": "Tashi, ka fita daga aji."
        }
      },
      {
        "id": "ha-k3b4-q19",
        "type": "type-answer",
        "question": "Type \"Pencil\" in Hausa",
        "questionFr": "Écris « Crayon » en haoussa",
        "correctAnswer": "Fensir",
        "explain": "\"Fensir\" comes from English \"pencil\": Hausa has no p, so it says f.",
        "explainFr": "« Fensir » vient de l'anglais « pencil » : le haoussa n'a pas de p, il dit f."
      },
      {
        "id": "ha-k3b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Hausa?",
        "questionFr": "Comment dit-on « Table, bureau » en haoussa ?",
        "correctAnswer": "Tebur",
        "options": [
          "Aji",
          "Fensir",
          "Littafin labari",
          "Tebur"
        ],
        "explain": "\"Tebur\" = Table, desk.",
        "explainFr": "« Tebur » = Table, bureau."
      }
    ]
  },
  {
    "id": "ha-k3b-5",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the classroom chest",
    "titleFr": "Révision : le coffre de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Ji\" mean?",
        "questionFr": "Que veut dire « Ji » ?",
        "correctAnswer": "Hear",
        "options": [
          "I understand",
          "Question",
          "Hear",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Entendre",
        "optionsFr": [
          "Je comprends",
          "Question",
          "Entendre",
          "Écoutez"
        ],
        "explain": "\"Ji\" = Hear.",
        "explainFr": "« Ji » = Entendre."
      },
      {
        "id": "ha-k3b5-q2",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Rubuta sunanka a kan allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Rubuta sunanka a kan allo. »",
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
        "explain": "\"Rubuta\" = write.",
        "explainFr": "« Rubuta » = écris.",
        "act": {
          "scene": "school",
          "line": "Rubuta sunanka a kan allo.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ha-k3b5-q3",
        "type": "multiple-choice",
        "question": "Long before Boko (Latin letters), Hausa was written in another script. Which?",
        "questionFr": "Bien avant le boko (lettres latines), le haoussa s'écrivait avec une autre écriture. Laquelle ?",
        "correctAnswer": "Ajami, Arabic letters",
        "options": [
          "Ajami, Arabic letters",
          "Chinese characters",
          "Greek letters",
          "It was never written"
        ],
        "correctAnswerFr": "Ajami, en lettres arabes",
        "optionsFr": [
          "Ajami, en lettres arabes",
          "Caractères chinois",
          "Lettres grecques",
          "Il ne s'écrivait pas"
        ],
        "explain": "Ajami = Hausa in Arabic letters, used for centuries for poems, letters and history. Many people still read it.",
        "explainFr": "L'ajami = le haoussa en lettres arabes, utilisé depuis des siècles pour les poèmes, les lettres et l'histoire. Beaucoup le lisent encore."
      },
      {
        "id": "ha-k3b5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly, carefully\" in Hausa?",
        "questionFr": "Comment dit-on « Lentement, doucement » en haoussa ?",
        "correctAnswer": "A hankali",
        "options": [
          "Ina da tambaya",
          "Don Allah, sake faɗa",
          "Taimake ni",
          "A hankali"
        ],
        "explain": "\"A hankali\" = Slowly, carefully.",
        "explainFr": "« A hankali » = Lentement, doucement."
      },
      {
        "id": "ha-k3b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Reading, studying\" in Hausa?",
        "questionFr": "Comment dit-on « La lecture, les études » en haoussa ?",
        "correctAnswer": "Karatu",
        "options": [
          "Rubuta",
          "Harafi",
          "Karanta",
          "Karatu"
        ],
        "explain": "\"Karatu\" = Reading, studying.",
        "explainFr": "« Karatu » = La lecture, les études."
      },
      {
        "id": "ha-k3b5-q6",
        "type": "type-answer",
        "question": "Type \"Table, desk\" in Hausa",
        "questionFr": "Écris « Table, bureau » en haoussa",
        "correctAnswer": "Tebur",
        "explain": "\"Tebur\" = Table, desk.",
        "explainFr": "« Tebur » = Table, bureau."
      },
      {
        "id": "ha-k3b5-q7",
        "type": "multiple-choice",
        "question": "What does \"Ina da tambaya\" mean?",
        "questionFr": "Que veut dire « Ina da tambaya » ?",
        "correctAnswer": "I have a question",
        "options": [
          "Help me",
          "Please say it again",
          "I have a question",
          "I forgot"
        ],
        "correctAnswerFr": "J'ai une question",
        "optionsFr": [
          "Aide-moi",
          "Répète, s'il te plaît",
          "J'ai une question",
          "J'ai oublié"
        ],
        "explain": "\"Ina da\" = I have.",
        "explainFr": "« Ina da » = j'ai."
      },
      {
        "id": "ha-k3b5-q8",
        "type": "type-answer",
        "question": "Type \"I understand\" in Hausa",
        "questionFr": "Écris « Je comprends » en haoussa",
        "correctAnswer": "Na gane",
        "explain": "\"Na gane\" = I understand.",
        "explainFr": "« Na gane » = Je comprends."
      },
      {
        "id": "ha-k3b5-q9",
        "type": "multiple-choice",
        "question": "What does \"Tebur\" mean?",
        "questionFr": "Que veut dire « Tebur » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "Pen",
          "Ruler",
          "Table, desk",
          "Pencil"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Stylo",
          "Règle",
          "Table, bureau",
          "Crayon"
        ],
        "explain": "\"Tebur\" = Table, desk.",
        "explainFr": "« Tebur » = Table, bureau."
      },
      {
        "id": "ha-k3b5-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nuna amsa a kan allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Nuna amsa a kan allo. »",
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
        "explain": "Point at the answer on the board.",
        "explainFr": "Montre la réponse au tableau.",
        "act": {
          "scene": "school",
          "line": "Nuna amsa a kan allo."
        }
      },
      {
        "id": "ha-k3b5-q11",
        "type": "multiple-choice",
        "question": "What does \"Ban gane ba\" mean?",
        "questionFr": "Que veut dire « Ban gane ba » ?",
        "correctAnswer": "I don't understand",
        "options": [
          "I don't understand",
          "I have a question",
          "Help me",
          "Slowly, carefully"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne comprends pas",
          "J'ai une question",
          "Aide-moi",
          "Lentement, doucement"
        ],
        "explain": "\"Ban gane ba\" = I don't understand.",
        "explainFr": "« Ban gane ba » = Je ne comprends pas."
      },
      {
        "id": "ha-k3b5-q12",
        "type": "multiple-choice",
        "question": "What does \"Fensir\" mean?",
        "questionFr": "Que veut dire « Fensir » ?",
        "correctAnswer": "Pencil",
        "options": [
          "Ruler",
          "Storybook",
          "Table, desk",
          "Pencil"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Règle",
          "Livre d'histoires",
          "Table, bureau",
          "Crayon"
        ],
        "explain": "\"Fensir\" comes from English \"pencil\": Hausa has no p, so it says f.",
        "explainFr": "« Fensir » vient de l'anglais « pencil » : le haoussa n'a pas de p, il dit f."
      },
      {
        "id": "ha-k3b5-q13",
        "type": "multiple-choice",
        "question": "What does \"Don Allah, sake faɗa\" mean?",
        "questionFr": "Que veut dire « Don Allah, sake faɗa » ?",
        "correctAnswer": "Please say it again",
        "options": [
          "I don't understand",
          "Help me",
          "Slowly, carefully",
          "Please say it again"
        ],
        "correctAnswerFr": "Répète, s'il te plaît",
        "optionsFr": [
          "Je ne comprends pas",
          "Aide-moi",
          "Lentement, doucement",
          "Répète, s'il te plaît"
        ],
        "explain": "\"Don Allah, sake faɗa\" = Please say it again.",
        "explainFr": "« Don Allah, sake faɗa » = Répète, s'il te plaît."
      },
      {
        "id": "ha-k3b5-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kana da tambaya? Tashi.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Kana da tambaya? Tashi. »",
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
        "explain": "\"Kana da tambaya?\" = do you have a question? (to a girl: kina). Stand to ask it.",
        "explainFr": "« Kana da tambaya ? » = tu as une question ? (à une fille : kina). Lève-toi pour la poser.",
        "act": {
          "scene": "school",
          "line": "Kana da tambaya? Tashi."
        }
      },
      {
        "id": "ha-k3b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hear\" in Hausa?",
        "questionFr": "Comment dit-on « Entendre » en haoussa ?",
        "correctAnswer": "Ji",
        "options": [
          "Ku saurara",
          "Tambaya",
          "Ji",
          "Amsa"
        ],
        "explain": "\"Ji\" = Hear.",
        "explainFr": "« Ji » = Entendre."
      },
      {
        "id": "ha-k3b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Hausa?",
        "questionFr": "Comment dit-on « Crayon » en haoussa ?",
        "correctAnswer": "Fensir",
        "options": [
          "Fensir",
          "Tebur",
          "Aji",
          "Littafin labari"
        ],
        "explain": "\"Fensir\" comes from English \"pencil\": Hausa has no p, so it says f.",
        "explainFr": "« Fensir » vient de l'anglais « pencil » : le haoussa n'a pas de p, il dit f."
      },
      {
        "id": "ha-k3b5-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ɗauki jaka, ka fitar da biro.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ɗauki jaka, ka fitar da biro. »",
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
        "explain": "\"Fitar da\" = take out. First, take your bag.",
        "explainFr": "« Fitar da » = sortir. D'abord, prends ton sac.",
        "act": {
          "scene": "school",
          "line": "Ɗauki jaka, ka fitar da biro."
        }
      },
      {
        "id": "ha-k3b5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Hausa?",
        "questionFr": "Comment dit-on « Écrire » en haoussa ?",
        "correctAnswer": "Rubuta",
        "options": [
          "Rubuta",
          "Harafi",
          "Shafi",
          "Karatu"
        ],
        "explain": "\"Rubuta\" = Write.",
        "explainFr": "« Rubuta » = Écrire."
      },
      {
        "id": "ha-k3b5-q19",
        "type": "multiple-choice",
        "question": "What does \"Shafi\" mean?",
        "questionFr": "Que veut dire « Shafi » ?",
        "correctAnswer": "Page",
        "options": [
          "Letter (of the alphabet)",
          "Reading, studying",
          "Page",
          "Read"
        ],
        "correctAnswerFr": "Page",
        "optionsFr": [
          "Lettre (de l'alphabet)",
          "La lecture, les études",
          "Page",
          "Lire"
        ],
        "explain": "\"Shafi\" = Page.",
        "explainFr": "« Shafi » = Page."
      },
      {
        "id": "ha-k3b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Ku yi shiru\" mean?",
        "questionFr": "Que veut dire « Ku yi shiru » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Answer",
          "Question",
          "Be quiet (all of you)",
          "Hear"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Réponse",
          "Question",
          "Taisez-vous",
          "Entendre"
        ],
        "explain": "\"Shiru\" = silence: \"Ku yi shiru\" = make silence.",
        "explainFr": "« Shiru » = silence : « Ku yi shiru » = faites silence."
      }
    ]
  },
  {
    "id": "ha-k3b-6",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A cikin aji: a day in class",
    "titleFr": "A cikin aji : une journée en classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3b6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ina kwananku! Ku zauna.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ina kwananku! Ku zauna. »",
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
        "explain": "Class starts.",
        "explainFr": "La classe commence.",
        "act": {
          "scene": "school",
          "line": "Ina kwananku! Ku zauna.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "ha-k3b6-q2",
        "type": "type-answer",
        "question": "Type \"Read\" in Hausa",
        "questionFr": "Écris « Lire » en haoussa",
        "correctAnswer": "Karanta",
        "explain": "\"Karanta\" = Read.",
        "explainFr": "« Karanta » = Lire."
      },
      {
        "id": "ha-k3b6-q3",
        "type": "type-answer",
        "question": "Type \"Table, desk\" in Hausa",
        "questionFr": "Écris « Table, bureau » en haoussa",
        "correctAnswer": "Tebur",
        "explain": "\"Tebur\" = Table, desk.",
        "explainFr": "« Tebur » = Table, bureau."
      },
      {
        "id": "ha-k3b6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Buɗe littafi, karanta shi.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Buɗe littafi, karanta shi. »",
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
        "explain": "Reading time.",
        "explainFr": "L'heure de la lecture.",
        "act": {
          "scene": "school",
          "line": "Buɗe littafi, karanta shi."
        }
      },
      {
        "id": "ha-k3b6-q5",
        "type": "multiple-choice",
        "question": "You did not understand at all. What do you tell the teacher?",
        "questionFr": "Tu n'as rien compris. Que dis-tu à l'enseignante ?",
        "correctAnswer": "Ban gane ba, Malama",
        "options": [
          "Ban gane ba, Malama",
          "Na gane, Malama",
          "Na gode, Malama",
          "Na dawo, Malama"
        ],
        "explain": "\"Ban ... ba\" = I did not: \"ban gane ba\" = I did not understand.",
        "explainFr": "« Ban ... ba » = je n'ai pas : « ban gane ba » = je n'ai pas compris."
      },
      {
        "id": "ha-k3b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Hear\" in Hausa?",
        "questionFr": "Comment dit-on « Entendre » en haoussa ?",
        "correctAnswer": "Ji",
        "options": [
          "Ku saurara",
          "Tambaya",
          "Ji",
          "Amsa"
        ],
        "explain": "\"Ji\" = Hear.",
        "explainFr": "« Ji » = Entendre."
      },
      {
        "id": "ha-k3b6-q7",
        "type": "multiple-choice",
        "question": "You lost the page. What do you say?",
        "questionFr": "Tu as perdu la page. Que dis-tu ?",
        "correctAnswer": "Don Allah, sake faɗa",
        "options": [
          "Don Allah, sake faɗa",
          "Barka da yamma",
          "Na gode sosai",
          "Sai an jima"
        ],
        "explain": "\"Shafi na goma\" = page ten. Ask her to say it again.",
        "explainFr": "« Shafi na goma » = page dix. Demande-lui de répéter.",
        "talk": {
          "who": "ada",
          "line": "Shafi na goma.",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k3b6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Hausa?",
        "questionFr": "Comment dit-on « Taisez-vous » en haoussa ?",
        "correctAnswer": "Ku yi shiru",
        "options": [
          "Amsa",
          "Ji",
          "Ku yi shiru",
          "Tambaya"
        ],
        "explain": "\"Shiru\" = silence: \"Ku yi shiru\" = make silence.",
        "explainFr": "« Shiru » = silence : « Ku yi shiru » = faites silence."
      },
      {
        "id": "ha-k3b6-q9",
        "type": "type-answer",
        "question": "Type \"I have a question\" in Hausa",
        "questionFr": "Écris « J'ai une question » en haoussa",
        "correctAnswer": "Ina da tambaya",
        "explain": "\"Ina da\" = I have.",
        "explainFr": "« Ina da » = j'ai."
      },
      {
        "id": "ha-k3b6-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Rubuta sunanka a kan allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Rubuta sunanka a kan allo. »",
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
        "explain": "Your turn at the board.",
        "explainFr": "Ton tour au tableau.",
        "act": {
          "scene": "school",
          "line": "Rubuta sunanka a kan allo.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ha-k3b6-q11",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Hausa",
        "questionFr": "Écris « Écoutez » en haoussa",
        "correctAnswer": "Ku saurara",
        "explain": "\"Ku saurara\" = Listen (all of you).",
        "explainFr": "« Ku saurara » = Écoutez."
      },
      {
        "id": "ha-k3b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Amsa\" mean?",
        "questionFr": "Que veut dire « Amsa » ?",
        "correctAnswer": "Answer",
        "options": [
          "Be quiet (all of you)",
          "Answer",
          "Hear",
          "Question"
        ],
        "correctAnswerFr": "Réponse",
        "optionsFr": [
          "Taisez-vous",
          "Réponse",
          "Entendre",
          "Question"
        ],
        "explain": "\"Amsa\" = Answer.",
        "explainFr": "« Amsa » = Réponse."
      },
      {
        "id": "ha-k3b6-q13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Goge allo, don Allah.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Goge allo, don Allah. »",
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
        "explain": "Clean the board.",
        "explainFr": "Efface le tableau.",
        "act": {
          "scene": "school",
          "line": "Goge allo, don Allah."
        }
      },
      {
        "id": "ha-k3b6-q14",
        "type": "type-answer",
        "question": "Type \"Hear\" in Hausa",
        "questionFr": "Écris « Entendre » en haoussa",
        "correctAnswer": "Ji",
        "explain": "\"Ji\" = Hear.",
        "explainFr": "« Ji » = Entendre."
      },
      {
        "id": "ha-k3b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Don Allah, sake faɗa\" mean?",
        "questionFr": "Que veut dire « Don Allah, sake faɗa » ?",
        "correctAnswer": "Please say it again",
        "options": [
          "I don't understand",
          "Help me",
          "Slowly, carefully",
          "Please say it again"
        ],
        "correctAnswerFr": "Répète, s'il te plaît",
        "optionsFr": [
          "Je ne comprends pas",
          "Aide-moi",
          "Lentement, doucement",
          "Répète, s'il te plaît"
        ],
        "explain": "\"Don Allah, sake faɗa\" = Please say it again.",
        "explainFr": "« Don Allah, sake faɗa » = Répète, s'il te plaît."
      },
      {
        "id": "ha-k3b6-q16",
        "type": "multiple-choice",
        "question": "Musa is stuck on a question. What does he say to you?",
        "questionFr": "Musa bloque sur une question. Que te dit-il ?",
        "correctAnswer": "Taimake ni",
        "options": [
          "Taimake ni",
          "Na gane",
          "Na dawo",
          "Ku yi shiru"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ban gane ba..."
        }
      },
      {
        "id": "ha-k3b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Ku yi shiru\" mean?",
        "questionFr": "Que veut dire « Ku yi shiru » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Answer",
          "Question",
          "Be quiet (all of you)",
          "Hear"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Réponse",
          "Question",
          "Taisez-vous",
          "Entendre"
        ],
        "explain": "\"Shiru\" = silence: \"Ku yi shiru\" = make silence.",
        "explainFr": "« Shiru » = silence : « Ku yi shiru » = faites silence."
      },
      {
        "id": "ha-k3b6-q18",
        "type": "multiple-choice",
        "question": "Where do you sit in class?",
        "questionFr": "Où t'assieds-tu en classe ?",
        "correctAnswer": "A kan kujera",
        "options": [
          "A kan kujera",
          "A kan allo",
          "Cikin jaka",
          "Cikin littafi"
        ],
        "explain": "\"A kan kujera\" = on the chair.",
        "explainFr": "« A kan kujera » = sur la chaise."
      },
      {
        "id": "ha-k3b6-q19",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sai gobe! Ɗauki jaka.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Sai gobe! Ɗauki jaka. »",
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
        "explain": "Home time.",
        "explainFr": "L'heure de rentrer.",
        "act": {
          "scene": "school",
          "line": "Sai gobe! Ɗauki jaka."
        }
      },
      {
        "id": "ha-k3b6-q20",
        "type": "multiple-choice",
        "question": "What is the \"amsa\" to a question?",
        "questionFr": "Qu'est-ce que l'« amsa » d'une question ?",
        "correctAnswer": "The answer",
        "options": [
          "The answer",
          "The teacher",
          "The book",
          "The board"
        ],
        "correctAnswerFr": "La réponse",
        "optionsFr": [
          "La réponse",
          "L'enseignant",
          "Le livre",
          "Le tableau"
        ]
      }
    ]
  },
  {
    "id": "ha-k3b-7",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Jarrabawar Malama: the teacher's test",
    "titleFr": "Jarrabawar Malama : l'épreuve de l'enseignante",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3b7-q1",
        "type": "multiple-choice",
        "question": "The teacher's class test. She asks \"Kun gane duka?\" What is she asking?",
        "questionFr": "L'épreuve de l'enseignante. Elle demande « Kun gane duka ? » Que demande-t-elle ?",
        "correctAnswer": "Do you all understand?",
        "options": [
          "Do you all understand?",
          "Are you all hungry?",
          "Are you all here?",
          "Do you all have bags?"
        ],
        "correctAnswerFr": "Vous comprenez tous ?",
        "optionsFr": [
          "Vous comprenez tous ?",
          "Vous avez tous faim ?",
          "Vous êtes tous là ?",
          "Vous avez tous un sac ?"
        ],
        "explain": "\"Duka\" = all.",
        "explainFr": "« Duka » = tous.",
        "talk": {
          "who": "ada",
          "line": "Kun gane duka?",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k3b7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Please say it again\" in Hausa?",
        "questionFr": "Comment dit-on « Répète, s'il te plaît » en haoussa ?",
        "correctAnswer": "Don Allah, sake faɗa",
        "options": [
          "Ina da tambaya",
          "Na manta",
          "Don Allah, sake faɗa",
          "A hankali"
        ],
        "explain": "\"Don Allah, sake faɗa\" = Please say it again.",
        "explainFr": "« Don Allah, sake faɗa » = Répète, s'il te plaît."
      },
      {
        "id": "ha-k3b7-m2",
        "type": "type-answer",
        "question": "Ask Musa for help: type \"help me\".",
        "questionFr": "Demande de l'aide à Musa : écris « aide-moi ».",
        "correctAnswer": "Taimake ni",
        "acceptedAnswers": [
          "Taimakeni"
        ]
      },
      {
        "id": "ha-k3b7-m3",
        "type": "multiple-choice",
        "question": "You did not understand at all. What do you tell the teacher?",
        "questionFr": "Tu n'as rien compris. Que dis-tu à l'enseignante ?",
        "correctAnswer": "Ban gane ba, Malama",
        "options": [
          "Ban gane ba, Malama",
          "Na gane, Malama",
          "Na gode, Malama",
          "Na dawo, Malama"
        ],
        "explain": "\"Ban ... ba\" = I did not: \"ban gane ba\" = I did not understand.",
        "explainFr": "« Ban ... ba » = je n'ai pas : « ban gane ba » = je n'ai pas compris."
      },
      {
        "id": "ha-k3b7-m4",
        "type": "multiple-choice",
        "question": "What does \"Tambaya\" mean?",
        "questionFr": "Que veut dire « Tambaya » ?",
        "correctAnswer": "Question",
        "options": [
          "Answer",
          "Question",
          "Listen (all of you)",
          "Hear"
        ],
        "correctAnswerFr": "Question",
        "optionsFr": [
          "Réponse",
          "Question",
          "Écoutez",
          "Entendre"
        ],
        "explain": "\"Tambaya\" = Question.",
        "explainFr": "« Tambaya » = Question."
      },
      {
        "id": "ha-k3b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Tebur\" mean?",
        "questionFr": "Que veut dire « Tebur » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "Pen",
          "Ruler",
          "Table, desk",
          "Pencil"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Stylo",
          "Règle",
          "Table, bureau",
          "Crayon"
        ],
        "explain": "\"Tebur\" = Table, desk.",
        "explainFr": "« Tebur » = Table, bureau."
      },
      {
        "id": "ha-k3b7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Question\" in Hausa?",
        "questionFr": "Comment dit-on « Question » en haoussa ?",
        "correctAnswer": "Tambaya",
        "options": [
          "Ku yi shiru",
          "Amsa",
          "Na gane",
          "Tambaya"
        ],
        "explain": "\"Tambaya\" = Question.",
        "explainFr": "« Tambaya » = Question."
      },
      {
        "id": "ha-k3b7-m7",
        "type": "type-answer",
        "question": "Type \"Write\" in Hausa",
        "questionFr": "Écris « Écrire » en haoussa",
        "correctAnswer": "Rubuta",
        "explain": "\"Rubuta\" = Write.",
        "explainFr": "« Rubuta » = Écrire."
      },
      {
        "id": "ha-k3b7-m8",
        "type": "type-answer",
        "question": "Type \"Read\" in Hausa",
        "questionFr": "Écris « Lire » en haoussa",
        "correctAnswer": "Karanta",
        "explain": "\"Karanta\" = Read.",
        "explainFr": "« Karanta » = Lire."
      },
      {
        "id": "ha-k3b7-m9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sai gobe! Ɗauki jaka.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Sai gobe! Ɗauki jaka. »",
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
        "explain": "Home time.",
        "explainFr": "L'heure de rentrer.",
        "act": {
          "scene": "school",
          "line": "Sai gobe! Ɗauki jaka."
        }
      },
      {
        "id": "ha-k3b7-m10",
        "type": "type-answer",
        "question": "Type \"Pencil\" in Hausa",
        "questionFr": "Écris « Crayon » en haoussa",
        "correctAnswer": "Fensir",
        "explain": "\"Fensir\" comes from English \"pencil\": Hausa has no p, so it says f.",
        "explainFr": "« Fensir » vient de l'anglais « pencil » : le haoussa n'a pas de p, il dit f."
      },
      {
        "id": "ha-k3b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly, carefully\" in Hausa?",
        "questionFr": "Comment dit-on « Lentement, doucement » en haoussa ?",
        "correctAnswer": "A hankali",
        "options": [
          "Ina da tambaya",
          "Don Allah, sake faɗa",
          "Taimake ni",
          "A hankali"
        ],
        "explain": "\"A hankali\" = Slowly, carefully.",
        "explainFr": "« A hankali » = Lentement, doucement."
      },
      {
        "id": "ha-k3b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Hausa?",
        "questionFr": "Comment dit-on « Écoutez » en haoussa ?",
        "correctAnswer": "Ku saurara",
        "options": [
          "Amsa",
          "Ku yi shiru",
          "Ji",
          "Ku saurara"
        ],
        "explain": "\"Ku saurara\" = Listen (all of you).",
        "explainFr": "« Ku saurara » = Écoutez."
      },
      {
        "id": "ha-k3b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Read\" in Hausa?",
        "questionFr": "Comment dit-on « Lire » en haoussa ?",
        "correctAnswer": "Karanta",
        "options": [
          "Karatu",
          "Harafi",
          "Karanta",
          "Kalma"
        ],
        "explain": "\"Karanta\" = Read.",
        "explainFr": "« Karanta » = Lire."
      },
      {
        "id": "ha-k3b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Word\" in Hausa?",
        "questionFr": "Comment dit-on « Mot » en haoussa ?",
        "correctAnswer": "Kalma",
        "options": [
          "Kalma",
          "Rubuta",
          "Shafi",
          "Karanta"
        ],
        "explain": "\"Kalma\" = Word.",
        "explainFr": "« Kalma » = Mot."
      },
      {
        "id": "ha-k3b7-m15",
        "type": "type-answer",
        "question": "Type \"I understand\" in Hausa",
        "questionFr": "Écris « Je comprends » en haoussa",
        "correctAnswer": "Na gane",
        "explain": "\"Na gane\" = I understand.",
        "explainFr": "« Na gane » = Je comprends."
      },
      {
        "id": "ha-k3b7-m16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Rubuta sunanka a kan allo.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Rubuta sunanka a kan allo. »",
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
        "explain": "Your turn at the board.",
        "explainFr": "Ton tour au tableau.",
        "act": {
          "scene": "school",
          "line": "Rubuta sunanka a kan allo.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ha-k3b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Ruler\" in Hausa?",
        "questionFr": "Comment dit-on « Règle » en haoussa ?",
        "correctAnswer": "Rula",
        "options": [
          "Littafin labari",
          "Aji",
          "Tebur",
          "Rula"
        ],
        "explain": "\"Rula\" = Ruler.",
        "explainFr": "« Rula » = Règle."
      },
      {
        "id": "ha-k3b7-m18",
        "type": "type-answer",
        "question": "Type \"Pen\" in Hausa",
        "questionFr": "Écris « Stylo » en haoussa",
        "correctAnswer": "Biro",
        "explain": "\"Biro\" = Pen.",
        "explainFr": "« Biro » = Stylo."
      },
      {
        "id": "ha-k3b7-q20",
        "type": "multiple-choice",
        "question": "She says \"Kai mai hankali ne!\" What are you?",
        "questionFr": "Elle dit « Kai mai hankali ne ! » Que es-tu ?",
        "correctAnswer": "A clever, sensible child",
        "options": [
          "A clever, sensible child",
          "A lazy child",
          "A new child",
          "A hungry child"
        ],
        "correctAnswerFr": "Un enfant intelligent et sage",
        "optionsFr": [
          "Un enfant intelligent et sage",
          "Un enfant paresseux",
          "Un nouvel enfant",
          "Un enfant affamé"
        ],
        "explain": "\"Hankali\" = good sense, intelligence (and \"a hankali\" = carefully).",
        "explainFr": "« Hankali » = bon sens, intelligence (et « a hankali » = doucement).",
        "talk": {
          "who": "ada",
          "line": "Kai mai hankali ne!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ha-k3c-1",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ɗaya, biyu, uku: counting aloud",
    "titleFr": "Ɗaya, biyu, uku : compter à voix haute",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3c1-q1",
        "type": "multiple-choice",
        "question": "Sani counts the drum beats: \"Ɗaya, biyu, uku...\" What comes next?",
        "questionFr": "Sani compte les coups : « Ɗaya, biyu, uku... » Quelle est la suite ?",
        "correctAnswer": "Huɗu",
        "options": [
          "Huɗu",
          "Biyar",
          "Goma",
          "Biyu"
        ],
        "talk": {
          "who": "obinna",
          "line": "Ɗaya, biyu, uku...",
          "wave": true,
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k3c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Sifili\" mean?",
        "questionFr": "Que veut dire « Sifili » ?",
        "correctAnswer": "Zero",
        "options": [
          "Three",
          "Four",
          "Five",
          "Zero"
        ],
        "correctAnswerFr": "Zéro",
        "optionsFr": [
          "Trois",
          "Quatre",
          "Cinq",
          "Zéro"
        ],
        "explain": "\"Sifili\" = Zero.",
        "explainFr": "« Sifili » = Zéro."
      },
      {
        "id": "ha-k3c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ɗaya\" mean?",
        "questionFr": "Que veut dire « Ɗaya » ?",
        "correctAnswer": "One",
        "options": [
          "Two",
          "One",
          "Five",
          "Ten"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Deux",
          "Un",
          "Cinq",
          "Dix"
        ],
        "explain": "\"Ɗaya\" = One.",
        "explainFr": "« Ɗaya » = Un."
      },
      {
        "id": "ha-k3c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Biyu\" mean?",
        "questionFr": "Que veut dire « Biyu » ?",
        "correctAnswer": "Two",
        "options": [
          "Four",
          "Three",
          "Two",
          "Zero"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Quatre",
          "Trois",
          "Deux",
          "Zéro"
        ],
        "explain": "\"Biyu\" = Two.",
        "explainFr": "« Biyu » = Deux."
      },
      {
        "id": "ha-k3c1-q5",
        "type": "multiple-choice",
        "question": "How do you say \"seven, eight, nine\"?",
        "questionFr": "Comment dit-on « sept, huit, neuf » ?",
        "correctAnswer": "Bakwai, takwas, tara",
        "options": [
          "Bakwai, takwas, tara",
          "Shida, bakwai, takwas",
          "Ɗaya, biyu, uku",
          "Uku, huɗu, biyar"
        ]
      },
      {
        "id": "ha-k3c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Uku\" mean?",
        "questionFr": "Que veut dire « Uku » ?",
        "correctAnswer": "Three",
        "options": [
          "Three",
          "Two",
          "Ten",
          "One"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Trois",
          "Deux",
          "Dix",
          "Un"
        ],
        "explain": "\"Uku\" = Three.",
        "explainFr": "« Uku » = Trois."
      },
      {
        "id": "ha-k3c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Huɗu\" mean?",
        "questionFr": "Que veut dire « Huɗu » ?",
        "correctAnswer": "Four",
        "options": [
          "Two",
          "Ten",
          "Four",
          "Three"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Deux",
          "Dix",
          "Quatre",
          "Trois"
        ],
        "explain": "\"Huɗu\" = Four.",
        "explainFr": "« Huɗu » = Quatre."
      },
      {
        "id": "ha-k3c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Biyar\" mean?",
        "questionFr": "Que veut dire « Biyar » ?",
        "correctAnswer": "Five",
        "options": [
          "Four",
          "Two",
          "Five",
          "One"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Quatre",
          "Deux",
          "Cinq",
          "Un"
        ],
        "explain": "\"Biyar\" = Five.",
        "explainFr": "« Biyar » = Cinq."
      },
      {
        "id": "ha-k3c1-q9",
        "type": "multiple-choice",
        "question": "Amina asks: \"Ba ni masara biyar.\" Give the right number.",
        "questionFr": "Amina demande : « Ba ni masara biyar. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "\"Biyar\" = five. Hausa uses the same number for counting aloud and for things.",
        "explainFr": "« Biyar » = cinq. Le haoussa utilise le même nombre pour compter et pour les choses.",
        "act": {
          "scene": "food",
          "line": "Ba ni masara biyar.",
          "npc": "woman",
          "count": "corn"
        }
      },
      {
        "id": "ha-k3c1-q10",
        "type": "multiple-choice",
        "question": "What does \"Goma\" mean?",
        "questionFr": "Que veut dire « Goma » ?",
        "correctAnswer": "Ten",
        "options": [
          "Zero",
          "Ten",
          "Five",
          "One"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Zéro",
          "Dix",
          "Cinq",
          "Un"
        ],
        "explain": "\"Goma\" = Ten.",
        "explainFr": "« Goma » = Dix."
      },
      {
        "id": "ha-k3c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Hausa?",
        "questionFr": "Comment dit-on « Un » en haoussa ?",
        "correctAnswer": "Ɗaya",
        "options": [
          "Ɗaya",
          "Uku",
          "Sifili",
          "Biyar"
        ],
        "explain": "\"Ɗaya\" = One.",
        "explainFr": "« Ɗaya » = Un."
      },
      {
        "id": "ha-k3c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Hausa?",
        "questionFr": "Comment dit-on « Trois » en haoussa ?",
        "correctAnswer": "Uku",
        "options": [
          "Uku",
          "Sifili",
          "Biyu",
          "Ɗaya"
        ],
        "explain": "\"Uku\" = Three.",
        "explainFr": "« Uku » = Trois."
      },
      {
        "id": "ha-k3c1-q13",
        "type": "multiple-choice",
        "question": "Which one is \"two yams\"?",
        "questionFr": "Lequel veut dire « deux ignames » ?",
        "correctAnswer": "Doya biyu",
        "options": [
          "Doya biyu",
          "Biyu doya",
          "Doya ɗaya",
          "Biyar doya"
        ],
        "explain": "The number comes AFTER the thing: doya biyu.",
        "explainFr": "Le nombre vient APRÈS la chose : doya biyu."
      },
      {
        "id": "ha-k3c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Hausa?",
        "questionFr": "Comment dit-on « Cinq » en haoussa ?",
        "correctAnswer": "Biyar",
        "options": [
          "Sifili",
          "Biyar",
          "Biyu",
          "Ɗaya"
        ],
        "explain": "\"Biyar\" = Five.",
        "explainFr": "« Biyar » = Cinq."
      },
      {
        "id": "ha-k3c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Hausa?",
        "questionFr": "Comment dit-on « Dix » en haoussa ?",
        "correctAnswer": "Goma",
        "options": [
          "Biyar",
          "Uku",
          "Sifili",
          "Goma"
        ],
        "explain": "\"Goma\" = Ten.",
        "explainFr": "« Goma » = Dix."
      },
      {
        "id": "ha-k3c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Hausa?",
        "questionFr": "Comment dit-on « Deux » en haoussa ?",
        "correctAnswer": "Biyu",
        "options": [
          "Biyar",
          "Uku",
          "Biyu",
          "Ɗaya"
        ],
        "explain": "\"Biyu\" = Two.",
        "explainFr": "« Biyu » = Deux."
      },
      {
        "id": "ha-k3c1-q17",
        "type": "multiple-choice",
        "question": "Malam Garba asks: \"Doya takwas, don Allah.\" Give the right number.",
        "questionFr": "Malam Garba demande : « Doya takwas, don Allah. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Takwas\" = eight.",
        "explainFr": "« Takwas » = huit.",
        "act": {
          "scene": "food",
          "line": "Doya takwas, don Allah.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ha-k3c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Zero\" in Hausa?",
        "questionFr": "Comment dit-on « Zéro » en haoussa ?",
        "correctAnswer": "Sifili",
        "options": [
          "Biyar",
          "Sifili",
          "Huɗu",
          "Biyu"
        ],
        "explain": "\"Sifili\" = Zero.",
        "explainFr": "« Sifili » = Zéro."
      },
      {
        "id": "ha-k3c1-q19",
        "type": "type-answer",
        "question": "Type \"Zero\" in Hausa",
        "questionFr": "Écris « Zéro » en haoussa",
        "correctAnswer": "Sifili",
        "explain": "\"Sifili\" = Zero.",
        "explainFr": "« Sifili » = Zéro."
      },
      {
        "id": "ha-k3c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Hausa?",
        "questionFr": "Comment dit-on « Quatre » en haoussa ?",
        "correctAnswer": "Huɗu",
        "options": [
          "Biyar",
          "Huɗu",
          "Sifili",
          "Ɗaya"
        ],
        "explain": "\"Huɗu\" = Four.",
        "explainFr": "« Huɗu » = Quatre."
      }
    ]
  },
  {
    "id": "ha-k3c-2",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Goma sha ɗaya: 11 to 14",
    "titleFr": "Goma sha ɗaya : de 11 à 14",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3c2-q1",
        "type": "multiple-choice",
        "question": "11 to 19 say \"ten and ...\". What is 12?",
        "questionFr": "11 à 19 se disent « dix et ... ». Comment dit-on 12 ?",
        "correctAnswer": "Goma sha biyu",
        "options": [
          "Goma sha biyu",
          "Goma sha uku",
          "Goma sha ɗaya",
          "Goma sha huɗu"
        ],
        "explain": "Goma (ten) sha biyu (and two) = 12.",
        "explainFr": "Goma (dix) sha biyu (et deux) = 12."
      },
      {
        "id": "ha-k3c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Goma sha ɗaya\" mean?",
        "questionFr": "Que veut dire « Goma sha ɗaya » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Twelve",
          "Number",
          "Fourteen",
          "Eleven"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Douze",
          "Nombre, numéro",
          "Quatorze",
          "Onze"
        ],
        "explain": "\"Goma sha ɗaya\" = ten and one: \"sha\" joins the ten and the one.",
        "explainFr": "« Goma sha ɗaya » = dix et un : « sha » relie le dix et le un."
      },
      {
        "id": "ha-k3c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Goma sha biyu\" mean?",
        "questionFr": "Que veut dire « Goma sha biyu » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Thirteen",
          "Twelve",
          "Eleven",
          "Fourteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Treize",
          "Douze",
          "Onze",
          "Quatorze"
        ],
        "explain": "\"Goma sha biyu\" = Twelve.",
        "explainFr": "« Goma sha biyu » = Douze."
      },
      {
        "id": "ha-k3c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Goma sha uku\" mean?",
        "questionFr": "Que veut dire « Goma sha uku » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Eleven",
          "Twelve",
          "Fourteen",
          "Thirteen"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Onze",
          "Douze",
          "Quatorze",
          "Treize"
        ],
        "explain": "\"Goma sha uku\" = Thirteen.",
        "explainFr": "« Goma sha uku » = Treize."
      },
      {
        "id": "ha-k3c2-q5",
        "type": "multiple-choice",
        "question": "What is \"goma sha huɗu\"?",
        "questionFr": "Que veut dire « goma sha huɗu » ?",
        "correctAnswer": "14",
        "options": [
          "14",
          "4",
          "40",
          "13"
        ]
      },
      {
        "id": "ha-k3c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Goma sha huɗu\" mean?",
        "questionFr": "Que veut dire « Goma sha huɗu » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Number",
          "Thirteen",
          "Fourteen",
          "Twelve"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Nombre, numéro",
          "Treize",
          "Quatorze",
          "Douze"
        ],
        "explain": "\"Goma sha huɗu\" = Fourteen.",
        "explainFr": "« Goma sha huɗu » = Quatorze."
      },
      {
        "id": "ha-k3c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Kwai\" mean?",
        "questionFr": "Que veut dire « Kwai » ?",
        "correctAnswer": "Egg",
        "options": [
          "Eleven",
          "Twelve",
          "Thirteen",
          "Egg"
        ],
        "correctAnswerFr": "Œuf",
        "optionsFr": [
          "Onze",
          "Douze",
          "Treize",
          "Œuf"
        ],
        "explain": "\"Kwai\" = Egg.",
        "explainFr": "« Kwai » = Œuf."
      },
      {
        "id": "ha-k3c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Lamba\" mean?",
        "questionFr": "Que veut dire « Lamba » ?",
        "correctAnswer": "Number",
        "options": [
          "Twelve",
          "Number",
          "Eleven",
          "Fourteen"
        ],
        "correctAnswerFr": "Nombre, numéro",
        "optionsFr": [
          "Douze",
          "Nombre, numéro",
          "Onze",
          "Quatorze"
        ],
        "explain": "\"Lamba\" = Number.",
        "explainFr": "« Lamba » = Nombre, numéro."
      },
      {
        "id": "ha-k3c2-q9",
        "type": "multiple-choice",
        "question": "Amina buys \"kwai goma sha biyu\". How many eggs?",
        "questionFr": "Amina achète « kwai goma sha biyu ». Combien d'œufs ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ],
        "explain": "\"Kwai\" = egg(s).",
        "explainFr": "« Kwai » = œuf(s).",
        "talk": {
          "who": "ada",
          "line": "Ina son kwai goma sha biyu."
        }
      },
      {
        "id": "ha-k3c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Egg\" in Hausa?",
        "questionFr": "Comment dit-on « Œuf » en haoussa ?",
        "correctAnswer": "Kwai",
        "options": [
          "Goma sha uku",
          "Kwai",
          "Lamba",
          "Goma sha ɗaya"
        ],
        "explain": "\"Kwai\" = Egg.",
        "explainFr": "« Kwai » = Œuf."
      },
      {
        "id": "ha-k3c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Number\" in Hausa?",
        "questionFr": "Comment dit-on « Nombre, numéro » en haoussa ?",
        "correctAnswer": "Lamba",
        "options": [
          "Goma sha huɗu",
          "Goma sha uku",
          "Lamba",
          "Goma sha ɗaya"
        ],
        "explain": "\"Lamba\" = Number.",
        "explainFr": "« Lamba » = Nombre, numéro."
      },
      {
        "id": "ha-k3c2-q12",
        "type": "type-answer",
        "question": "Type \"Thirteen\" in Hausa",
        "questionFr": "Écris « Treize » en haoussa",
        "correctAnswer": "Goma sha uku",
        "explain": "\"Goma sha uku\" = Thirteen.",
        "explainFr": "« Goma sha uku » = Treize."
      },
      {
        "id": "ha-k3c2-q13",
        "type": "multiple-choice",
        "question": "Count on from ten: goma, goma sha ɗaya, goma sha biyu...",
        "questionFr": "Continue après dix : goma, goma sha ɗaya, goma sha biyu...",
        "correctAnswer": "Goma sha uku",
        "options": [
          "Goma sha uku",
          "Uku",
          "Goma sha huɗu",
          "Ashirin"
        ]
      },
      {
        "id": "ha-k3c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Hausa?",
        "questionFr": "Comment dit-on « Onze » en haoussa ?",
        "correctAnswer": "Goma sha ɗaya",
        "options": [
          "Goma sha ɗaya",
          "Goma sha uku",
          "Goma sha biyu",
          "Lamba"
        ],
        "explain": "\"Goma sha ɗaya\" = ten and one: \"sha\" joins the ten and the one.",
        "explainFr": "« Goma sha ɗaya » = dix et un : « sha » relie le dix et le un."
      },
      {
        "id": "ha-k3c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Hausa?",
        "questionFr": "Comment dit-on « Douze » en haoussa ?",
        "correctAnswer": "Goma sha biyu",
        "options": [
          "Goma sha huɗu",
          "Goma sha ɗaya",
          "Goma sha biyu",
          "Lamba"
        ],
        "explain": "\"Goma sha biyu\" = Twelve.",
        "explainFr": "« Goma sha biyu » = Douze."
      },
      {
        "id": "ha-k3c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Hausa?",
        "questionFr": "Comment dit-on « Treize » en haoussa ?",
        "correctAnswer": "Goma sha uku",
        "options": [
          "Goma sha uku",
          "Kwai",
          "Goma sha biyu",
          "Goma sha huɗu"
        ],
        "explain": "\"Goma sha uku\" = Thirteen.",
        "explainFr": "« Goma sha uku » = Treize."
      },
      {
        "id": "ha-k3c2-q17",
        "type": "type-answer",
        "question": "Type 11 in Hausa.",
        "questionFr": "Écris 11 en haoussa.",
        "correctAnswer": "Goma sha ɗaya"
      },
      {
        "id": "ha-k3c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Hausa?",
        "questionFr": "Comment dit-on « Quatorze » en haoussa ?",
        "correctAnswer": "Goma sha huɗu",
        "options": [
          "Goma sha huɗu",
          "Goma sha uku",
          "Goma sha ɗaya",
          "Lamba"
        ],
        "explain": "\"Goma sha huɗu\" = Fourteen.",
        "explainFr": "« Goma sha huɗu » = Quatorze."
      },
      {
        "id": "ha-k3c2-q19",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Hausa",
        "questionFr": "Écris « Douze » en haoussa",
        "correctAnswer": "Goma sha biyu",
        "explain": "\"Goma sha biyu\" = Twelve.",
        "explainFr": "« Goma sha biyu » = Douze."
      },
      {
        "id": "ha-k3c2-q20",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Hausa",
        "questionFr": "Écris « Onze » en haoussa",
        "correctAnswer": "Goma sha ɗaya",
        "explain": "\"Goma sha ɗaya\" = ten and one: \"sha\" joins the ten and the one.",
        "explainFr": "« Goma sha ɗaya » = dix et un : « sha » relie le dix et le un."
      }
    ]
  },
  {
    "id": "ha-k3c-3",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Goma sha biyar zuwa ashirin: 15 to 20",
    "titleFr": "Goma sha biyar zuwa ashirin : de 15 à 20",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3c3-q1",
        "type": "multiple-choice",
        "question": "In Hausa, 18 is \"goma sha takwas\". What does it really say?",
        "questionFr": "En haoussa, 18 se dit « goma sha takwas ». Que dit ce nombre ?",
        "correctAnswer": "Ten and eight",
        "options": [
          "Ten and eight",
          "Two less than twenty",
          "Eight tens",
          "Two times nine"
        ],
        "correctAnswerFr": "Dix et huit",
        "optionsFr": [
          "Dix et huit",
          "Deux de moins que vingt",
          "Huit dizaines",
          "Deux fois neuf"
        ],
        "explain": "Goma = ten, sha = and, takwas = eight. Every number from 11 to 19 works the same way.",
        "explainFr": "Goma = dix, sha = et, takwas = huit. Tous les nombres de 11 à 19 marchent pareil."
      },
      {
        "id": "ha-k3c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Goma sha biyar\" mean?",
        "questionFr": "Que veut dire « Goma sha biyar » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Fifteen",
          "Seventeen",
          "Nineteen",
          "Twenty"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Quinze",
          "Dix-sept",
          "Dix-neuf",
          "Vingt"
        ],
        "explain": "\"Goma sha biyar\" = Fifteen.",
        "explainFr": "« Goma sha biyar » = Quinze."
      },
      {
        "id": "ha-k3c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Goma sha shida\" mean?",
        "questionFr": "Que veut dire « Goma sha shida » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Nineteen",
          "Seventeen",
          "Sixteen",
          "Fifteen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Dix-neuf",
          "Dix-sept",
          "Seize",
          "Quinze"
        ],
        "explain": "\"Goma sha shida\" = Sixteen.",
        "explainFr": "« Goma sha shida » = Seize."
      },
      {
        "id": "ha-k3c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Goma sha bakwai\" mean?",
        "questionFr": "Que veut dire « Goma sha bakwai » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Nineteen",
          "Eighteen",
          "Seventeen",
          "Sixteen"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-neuf",
          "Dix-huit",
          "Dix-sept",
          "Seize"
        ],
        "explain": "\"Goma sha bakwai\" = Seventeen.",
        "explainFr": "« Goma sha bakwai » = Dix-sept."
      },
      {
        "id": "ha-k3c3-q5",
        "type": "multiple-choice",
        "question": "So what is \"goma sha tara\"?",
        "questionFr": "Alors, que veut dire « goma sha tara » ?",
        "correctAnswer": "19",
        "options": [
          "19",
          "11",
          "21",
          "9"
        ],
        "explain": "Ten and nine = 19.",
        "explainFr": "Dix et neuf = 19."
      },
      {
        "id": "ha-k3c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Goma sha takwas\" mean?",
        "questionFr": "Que veut dire « Goma sha takwas » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Nineteen",
          "Twenty",
          "Seventeen",
          "Eighteen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Dix-neuf",
          "Vingt",
          "Dix-sept",
          "Dix-huit"
        ],
        "explain": "\"Goma sha takwas\" = Eighteen.",
        "explainFr": "« Goma sha takwas » = Dix-huit."
      },
      {
        "id": "ha-k3c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Goma sha tara\" mean?",
        "questionFr": "Que veut dire « Goma sha tara » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "Fifteen",
          "Eighteen",
          "Nineteen",
          "Sixteen"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Quinze",
          "Dix-huit",
          "Dix-neuf",
          "Seize"
        ],
        "explain": "\"Goma sha tara\" = Nineteen.",
        "explainFr": "« Goma sha tara » = Dix-neuf."
      },
      {
        "id": "ha-k3c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Ashirin\" mean?",
        "questionFr": "Que veut dire « Ashirin » ?",
        "correctAnswer": "Twenty",
        "options": [
          "Fifteen",
          "Seventeen",
          "Twenty",
          "Eighteen"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Quinze",
          "Dix-sept",
          "Vingt",
          "Dix-huit"
        ],
        "explain": "\"Ashirin\" = twenty, from Arabic, like talatin (30) and arba'in (40).",
        "explainFr": "« Ashirin » = vingt, de l'arabe, comme talatin (30) et arba'in (40)."
      },
      {
        "id": "ha-k3c3-q9",
        "type": "multiple-choice",
        "question": "What is 20?",
        "questionFr": "Comment dit-on 20 ?",
        "correctAnswer": "Ashirin",
        "options": [
          "Ashirin",
          "Goma",
          "Goma sha biyar",
          "Goma sha biyu"
        ]
      },
      {
        "id": "ha-k3c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Hausa?",
        "questionFr": "Comment dit-on « Quinze » en haoussa ?",
        "correctAnswer": "Goma sha biyar",
        "options": [
          "Ashirin",
          "Goma sha shida",
          "Goma sha biyar",
          "Goma sha takwas"
        ],
        "explain": "\"Goma sha biyar\" = Fifteen.",
        "explainFr": "« Goma sha biyar » = Quinze."
      },
      {
        "id": "ha-k3c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Hausa?",
        "questionFr": "Comment dit-on « Dix-huit » en haoussa ?",
        "correctAnswer": "Goma sha takwas",
        "options": [
          "Goma sha shida",
          "Ashirin",
          "Goma sha biyar",
          "Goma sha takwas"
        ],
        "explain": "\"Goma sha takwas\" = Eighteen.",
        "explainFr": "« Goma sha takwas » = Dix-huit."
      },
      {
        "id": "ha-k3c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Hausa?",
        "questionFr": "Comment dit-on « Dix-neuf » en haoussa ?",
        "correctAnswer": "Goma sha tara",
        "options": [
          "Goma sha bakwai",
          "Goma sha takwas",
          "Goma sha tara",
          "Goma sha biyar"
        ],
        "explain": "\"Goma sha tara\" = Nineteen.",
        "explainFr": "« Goma sha tara » = Dix-neuf."
      },
      {
        "id": "ha-k3c3-q13",
        "type": "multiple-choice",
        "question": "Sani says \"goma sha bakwai\". Which number?",
        "questionFr": "Sani dit « goma sha bakwai ». Quel nombre ?",
        "correctAnswer": "17",
        "options": [
          "17",
          "13",
          "7",
          "27"
        ],
        "talk": {
          "who": "obinna",
          "line": "Goma sha bakwai!",
          "wave": true
        }
      },
      {
        "id": "ha-k3c3-q14",
        "type": "type-answer",
        "question": "Type \"Seventeen\" in Hausa",
        "questionFr": "Écris « Dix-sept » en haoussa",
        "correctAnswer": "Goma sha bakwai",
        "explain": "\"Goma sha bakwai\" = Seventeen.",
        "explainFr": "« Goma sha bakwai » = Dix-sept."
      },
      {
        "id": "ha-k3c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Hausa?",
        "questionFr": "Comment dit-on « Dix-sept » en haoussa ?",
        "correctAnswer": "Goma sha bakwai",
        "options": [
          "Goma sha tara",
          "Goma sha shida",
          "Goma sha bakwai",
          "Goma sha biyar"
        ],
        "explain": "\"Goma sha bakwai\" = Seventeen.",
        "explainFr": "« Goma sha bakwai » = Dix-sept."
      },
      {
        "id": "ha-k3c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Hausa?",
        "questionFr": "Comment dit-on « Seize » en haoussa ?",
        "correctAnswer": "Goma sha shida",
        "options": [
          "Goma sha biyar",
          "Ashirin",
          "Goma sha takwas",
          "Goma sha shida"
        ],
        "explain": "\"Goma sha shida\" = Sixteen.",
        "explainFr": "« Goma sha shida » = Seize."
      },
      {
        "id": "ha-k3c3-q17",
        "type": "type-answer",
        "question": "Type 20 in Hausa.",
        "questionFr": "Écris 20 en haoussa.",
        "correctAnswer": "Ashirin"
      },
      {
        "id": "ha-k3c3-q18",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Hausa",
        "questionFr": "Écris « Seize » en haoussa",
        "correctAnswer": "Goma sha shida",
        "explain": "\"Goma sha shida\" = Sixteen.",
        "explainFr": "« Goma sha shida » = Seize."
      },
      {
        "id": "ha-k3c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Hausa?",
        "questionFr": "Comment dit-on « Vingt » en haoussa ?",
        "correctAnswer": "Ashirin",
        "options": [
          "Goma sha bakwai",
          "Ashirin",
          "Goma sha biyar",
          "Goma sha tara"
        ],
        "explain": "\"Ashirin\" = twenty, from Arabic, like talatin (30) and arba'in (40).",
        "explainFr": "« Ashirin » = vingt, de l'arabe, comme talatin (30) et arba'in (40)."
      },
      {
        "id": "ha-k3c3-q20",
        "type": "type-answer",
        "question": "Type \"Fifteen\" in Hausa",
        "questionFr": "Écris « Quinze » en haoussa",
        "correctAnswer": "Goma sha biyar",
        "explain": "\"Goma sha biyar\" = Fifteen.",
        "explainFr": "« Goma sha biyar » = Quinze."
      }
    ]
  },
  {
    "id": "ha-k3c-4",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Shekarunka nawa? Age and birthdays",
    "titleFr": "Shekarunka nawa ? Âge et anniversaires",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3c4-q1",
        "type": "multiple-choice",
        "question": "Musa asks you a question. What does he want to know?",
        "questionFr": "Musa te pose une question. Que veut-il savoir ?",
        "correctAnswer": "How old you are",
        "options": [
          "How old you are",
          "Your name",
          "Where you live",
          "What you want"
        ],
        "correctAnswerFr": "Ton âge",
        "optionsFr": [
          "Ton âge",
          "Ton nom",
          "Où tu habites",
          "Ce que tu veux"
        ],
        "talk": {
          "who": "ugo",
          "line": "Shekarunka nawa?"
        }
      },
      {
        "id": "ha-k3c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Shekara\" mean?",
        "questionFr": "Que veut dire « Shekara » ?",
        "correctAnswer": "Year",
        "options": [
          "How old are you?",
          "Year",
          "Big, older",
          "Small, younger"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Année",
          "Grand, aîné",
          "Petit, cadet"
        ],
        "explain": "\"Shekara\" = Year.",
        "explainFr": "« Shekara » = Année."
      },
      {
        "id": "ha-k3c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Shekarunka nawa?\" mean?",
        "questionFr": "Que veut dire « Shekarunka nawa? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "Big, older",
          "How old are you?",
          "Birthday",
          "Year"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Grand, aîné",
          "Quel âge as-tu ?",
          "Anniversaire",
          "Année"
        ],
        "explain": "\"Shekarunka nawa?\" = your years are how many? (to a girl: shekarunki).",
        "explainFr": "« Shekarunka nawa ? » = tes années sont combien ? (à une fille : shekarunki)."
      },
      {
        "id": "ha-k3c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Ranar haihuwa\" mean?",
        "questionFr": "Que veut dire « Ranar haihuwa » ?",
        "correctAnswer": "Birthday",
        "options": [
          "Birthday",
          "Big, older",
          "How old are you?",
          "Happy birthday"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Anniversaire",
          "Grand, aîné",
          "Quel âge as-tu ?",
          "Joyeux anniversaire"
        ],
        "explain": "\"Ranar haihuwa\" = day of birth.",
        "explainFr": "« Ranar haihuwa » = jour de naissance."
      },
      {
        "id": "ha-k3c4-q5",
        "type": "multiple-choice",
        "question": "You are ten. How do you answer?",
        "questionFr": "Tu as dix ans. Comment réponds-tu ?",
        "correctAnswer": "Shekaruna goma",
        "options": [
          "Shekaruna goma",
          "Shekaruna uku",
          "Sunana goma",
          "Goma littafi"
        ],
        "explain": "\"Shekaruna goma\" = my years are ten: I am ten.",
        "explainFr": "« Shekaruna goma » = mes années sont dix : j'ai dix ans."
      },
      {
        "id": "ha-k3c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Barka da ranar haihuwa\" mean?",
        "questionFr": "Que veut dire « Barka da ranar haihuwa » ?",
        "correctAnswer": "Happy birthday",
        "options": [
          "Big, older",
          "Birthday",
          "Happy birthday",
          "Small, younger"
        ],
        "correctAnswerFr": "Joyeux anniversaire",
        "optionsFr": [
          "Grand, aîné",
          "Anniversaire",
          "Joyeux anniversaire",
          "Petit, cadet"
        ],
        "explain": "\"Barka da ranar haihuwa\" = Happy birthday.",
        "explainFr": "« Barka da ranar haihuwa » = Joyeux anniversaire."
      },
      {
        "id": "ha-k3c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Babba\" mean?",
        "questionFr": "Que veut dire « Babba » ?",
        "correctAnswer": "Big, older",
        "options": [
          "Birthday",
          "How old are you?",
          "Big, older",
          "Happy birthday"
        ],
        "correctAnswerFr": "Grand, aîné",
        "optionsFr": [
          "Anniversaire",
          "Quel âge as-tu ?",
          "Grand, aîné",
          "Joyeux anniversaire"
        ],
        "explain": "\"Babba\" = Big, older.",
        "explainFr": "« Babba » = Grand, aîné."
      },
      {
        "id": "ha-k3c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Ƙarami\" mean?",
        "questionFr": "Que veut dire « Ƙarami » ?",
        "correctAnswer": "Small, younger",
        "options": [
          "Happy birthday",
          "Small, younger",
          "Year",
          "Birthday"
        ],
        "correctAnswerFr": "Petit, cadet",
        "optionsFr": [
          "Joyeux anniversaire",
          "Petit, cadet",
          "Année",
          "Anniversaire"
        ],
        "explain": "\"Ƙarami\" = Small, younger.",
        "explainFr": "« Ƙarami » = Petit, cadet."
      },
      {
        "id": "ha-k3c4-q9",
        "type": "multiple-choice",
        "question": "It is Amina's birthday. What do you say?",
        "questionFr": "C'est l'anniversaire d'Amina. Que lui dis-tu ?",
        "correctAnswer": "Barka da ranar haihuwa!",
        "options": [
          "Barka da ranar haihuwa!",
          "Barka da yamma!",
          "Sannu!",
          "Yi haƙuri!"
        ],
        "talk": {
          "who": "ada",
          "line": "Yau ce ranar haihuwata!",
          "wave": true,
          "reply": "Na gode!"
        }
      },
      {
        "id": "ha-k3c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Happy birthday\" in Hausa?",
        "questionFr": "Comment dit-on « Joyeux anniversaire » en haoussa ?",
        "correctAnswer": "Barka da ranar haihuwa",
        "options": [
          "Ƙarami",
          "Shekarunka nawa?",
          "Shekara",
          "Barka da ranar haihuwa"
        ],
        "explain": "\"Barka da ranar haihuwa\" = Happy birthday.",
        "explainFr": "« Barka da ranar haihuwa » = Joyeux anniversaire."
      },
      {
        "id": "ha-k3c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Small, younger\" in Hausa?",
        "questionFr": "Comment dit-on « Petit, cadet » en haoussa ?",
        "correctAnswer": "Ƙarami",
        "options": [
          "Barka da ranar haihuwa",
          "Ƙarami",
          "Ranar haihuwa",
          "Shekarunka nawa?"
        ],
        "explain": "\"Ƙarami\" = Small, younger.",
        "explainFr": "« Ƙarami » = Petit, cadet."
      },
      {
        "id": "ha-k3c4-q12",
        "type": "type-answer",
        "question": "Type \"How old are you?\" in Hausa",
        "questionFr": "Écris « Quel âge as-tu ? » en haoussa",
        "correctAnswer": "Shekarunka nawa",
        "explain": "\"Shekarunka nawa?\" = your years are how many? (to a girl: shekarunki).",
        "explainFr": "« Shekarunka nawa ? » = tes années sont combien ? (à une fille : shekarunki)."
      },
      {
        "id": "ha-k3c4-q13",
        "type": "multiple-choice",
        "question": "Amina is twelve: \"Shekaruna ___.\"",
        "questionFr": "Amina a douze ans : « Shekaruna ___. »",
        "correctAnswer": "goma sha biyu",
        "options": [
          "goma sha biyu",
          "uku",
          "ashirin",
          "goma"
        ]
      },
      {
        "id": "ha-k3c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday\" in Hausa?",
        "questionFr": "Comment dit-on « Anniversaire » en haoussa ?",
        "correctAnswer": "Ranar haihuwa",
        "options": [
          "Ƙarami",
          "Ranar haihuwa",
          "Babba",
          "Barka da ranar haihuwa"
        ],
        "explain": "\"Ranar haihuwa\" = day of birth.",
        "explainFr": "« Ranar haihuwa » = jour de naissance."
      },
      {
        "id": "ha-k3c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Hausa?",
        "questionFr": "Comment dit-on « Année » en haoussa ?",
        "correctAnswer": "Shekara",
        "options": [
          "Shekara",
          "Shekarunka nawa?",
          "Babba",
          "Ranar haihuwa"
        ],
        "explain": "\"Shekara\" = Year.",
        "explainFr": "« Shekara » = Année."
      },
      {
        "id": "ha-k3c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Hausa?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en haoussa ?",
        "correctAnswer": "Shekarunka nawa?",
        "options": [
          "Ƙarami",
          "Shekarunka nawa?",
          "Barka da ranar haihuwa",
          "Shekara"
        ],
        "explain": "\"Shekarunka nawa?\" = your years are how many? (to a girl: shekarunki).",
        "explainFr": "« Shekarunka nawa ? » = tes années sont combien ? (à une fille : shekarunki)."
      },
      {
        "id": "ha-k3c4-q17",
        "type": "multiple-choice",
        "question": "Musa asks: \"Ranar haihuwata ce! Ba ni masara bakwai.\" Give the right number.",
        "questionFr": "Musa demande : « Ranar haihuwata ce! Ba ni masara bakwai. » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "Musa's birthday treat: seven corn cobs.",
        "explainFr": "Pour l'anniversaire de Musa : sept épis.",
        "act": {
          "scene": "food",
          "line": "Ranar haihuwata ce! Ba ni masara bakwai.",
          "npc": "ugo",
          "count": "corn"
        }
      },
      {
        "id": "ha-k3c4-q18",
        "type": "type-answer",
        "question": "Type \"Year\" in Hausa",
        "questionFr": "Écris « Année » en haoussa",
        "correctAnswer": "Shekara",
        "explain": "\"Shekara\" = Year.",
        "explainFr": "« Shekara » = Année."
      },
      {
        "id": "ha-k3c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Big, older\" in Hausa?",
        "questionFr": "Comment dit-on « Grand, aîné » en haoussa ?",
        "correctAnswer": "Babba",
        "options": [
          "Barka da ranar haihuwa",
          "Shekarunka nawa?",
          "Ranar haihuwa",
          "Babba"
        ],
        "explain": "\"Babba\" = Big, older.",
        "explainFr": "« Babba » = Grand, aîné."
      },
      {
        "id": "ha-k3c4-q20",
        "type": "type-answer",
        "question": "Type \"Birthday\" in Hausa",
        "questionFr": "Écris « Anniversaire » en haoussa",
        "correctAnswer": "Ranar haihuwa",
        "explain": "\"Ranar haihuwa\" = day of birth.",
        "explainFr": "« Ranar haihuwa » = jour de naissance."
      }
    ]
  },
  {
    "id": "ha-k3c-5",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the number chest",
    "titleFr": "Révision : le coffre des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Happy birthday\" in Hausa?",
        "questionFr": "Comment dit-on « Joyeux anniversaire » en haoussa ?",
        "correctAnswer": "Barka da ranar haihuwa",
        "options": [
          "Ƙarami",
          "Shekarunka nawa?",
          "Shekara",
          "Barka da ranar haihuwa"
        ],
        "explain": "\"Barka da ranar haihuwa\" = Happy birthday.",
        "explainFr": "« Barka da ranar haihuwa » = Joyeux anniversaire."
      },
      {
        "id": "ha-k3c5-q2",
        "type": "multiple-choice",
        "question": "What does \"Goma sha takwas\" mean?",
        "questionFr": "Que veut dire « Goma sha takwas » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Nineteen",
          "Twenty",
          "Seventeen",
          "Eighteen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Dix-neuf",
          "Vingt",
          "Dix-sept",
          "Dix-huit"
        ],
        "explain": "\"Goma sha takwas\" = Eighteen.",
        "explainFr": "« Goma sha takwas » = Dix-huit."
      },
      {
        "id": "ha-k3c5-q3",
        "type": "multiple-choice",
        "question": "What does \"Uku\" mean?",
        "questionFr": "Que veut dire « Uku » ?",
        "correctAnswer": "Three",
        "options": [
          "Three",
          "Two",
          "Ten",
          "One"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Trois",
          "Deux",
          "Dix",
          "Un"
        ],
        "explain": "\"Uku\" = Three.",
        "explainFr": "« Uku » = Trois."
      },
      {
        "id": "ha-k3c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Goma sha shida\" mean?",
        "questionFr": "Que veut dire « Goma sha shida » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Nineteen",
          "Seventeen",
          "Sixteen",
          "Fifteen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Dix-neuf",
          "Dix-sept",
          "Seize",
          "Quinze"
        ],
        "explain": "\"Goma sha shida\" = Sixteen.",
        "explainFr": "« Goma sha shida » = Seize."
      },
      {
        "id": "ha-k3c5-q5",
        "type": "multiple-choice",
        "question": "Musa asks: \"Ranar haihuwata ce! Ba ni masara bakwai.\" Give the right number.",
        "questionFr": "Musa demande : « Ranar haihuwata ce! Ba ni masara bakwai. » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "Musa's birthday treat: seven corn cobs.",
        "explainFr": "Pour l'anniversaire de Musa : sept épis.",
        "act": {
          "scene": "food",
          "line": "Ranar haihuwata ce! Ba ni masara bakwai.",
          "npc": "ugo",
          "count": "corn"
        }
      },
      {
        "id": "ha-k3c5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Hausa?",
        "questionFr": "Comment dit-on « Cinq » en haoussa ?",
        "correctAnswer": "Biyar",
        "options": [
          "Sifili",
          "Biyar",
          "Biyu",
          "Ɗaya"
        ],
        "explain": "\"Biyar\" = Five.",
        "explainFr": "« Biyar » = Cinq."
      },
      {
        "id": "ha-k3c5-q7",
        "type": "multiple-choice",
        "question": "What is 20?",
        "questionFr": "Comment dit-on 20 ?",
        "correctAnswer": "Ashirin",
        "options": [
          "Ashirin",
          "Goma",
          "Goma sha biyar",
          "Goma sha biyu"
        ]
      },
      {
        "id": "ha-k3c5-q8",
        "type": "multiple-choice",
        "question": "You are ten. How do you answer?",
        "questionFr": "Tu as dix ans. Comment réponds-tu ?",
        "correctAnswer": "Shekaruna goma",
        "options": [
          "Shekaruna goma",
          "Shekaruna uku",
          "Sunana goma",
          "Goma littafi"
        ],
        "explain": "\"Shekaruna goma\" = my years are ten: I am ten.",
        "explainFr": "« Shekaruna goma » = mes années sont dix : j'ai dix ans."
      },
      {
        "id": "ha-k3c5-q9",
        "type": "type-answer",
        "question": "Type \"Fifteen\" in Hausa",
        "questionFr": "Écris « Quinze » en haoussa",
        "correctAnswer": "Goma sha biyar",
        "explain": "\"Goma sha biyar\" = Fifteen.",
        "explainFr": "« Goma sha biyar » = Quinze."
      },
      {
        "id": "ha-k3c5-q10",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Hausa",
        "questionFr": "Écris « Onze » en haoussa",
        "correctAnswer": "Goma sha ɗaya",
        "explain": "\"Goma sha ɗaya\" = ten and one: \"sha\" joins the ten and the one.",
        "explainFr": "« Goma sha ɗaya » = dix et un : « sha » relie le dix et le un."
      },
      {
        "id": "ha-k3c5-q11",
        "type": "multiple-choice",
        "question": "What does \"Lamba\" mean?",
        "questionFr": "Que veut dire « Lamba » ?",
        "correctAnswer": "Number",
        "options": [
          "Twelve",
          "Number",
          "Eleven",
          "Fourteen"
        ],
        "correctAnswerFr": "Nombre, numéro",
        "optionsFr": [
          "Douze",
          "Nombre, numéro",
          "Onze",
          "Quatorze"
        ],
        "explain": "\"Lamba\" = Number.",
        "explainFr": "« Lamba » = Nombre, numéro."
      },
      {
        "id": "ha-k3c5-q12",
        "type": "multiple-choice",
        "question": "Amina is twelve: \"Shekaruna ___.\"",
        "questionFr": "Amina a douze ans : « Shekaruna ___. »",
        "correctAnswer": "goma sha biyu",
        "options": [
          "goma sha biyu",
          "uku",
          "ashirin",
          "goma"
        ]
      },
      {
        "id": "ha-k3c5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Hausa?",
        "questionFr": "Comment dit-on « Quatre » en haoussa ?",
        "correctAnswer": "Huɗu",
        "options": [
          "Biyar",
          "Huɗu",
          "Sifili",
          "Ɗaya"
        ],
        "explain": "\"Huɗu\" = Four.",
        "explainFr": "« Huɗu » = Quatre."
      },
      {
        "id": "ha-k3c5-q14",
        "type": "type-answer",
        "question": "Type 11 in Hausa.",
        "questionFr": "Écris 11 en haoussa.",
        "correctAnswer": "Goma sha ɗaya"
      },
      {
        "id": "ha-k3c5-q15",
        "type": "multiple-choice",
        "question": "What does \"Ɗaya\" mean?",
        "questionFr": "Que veut dire « Ɗaya » ?",
        "correctAnswer": "One",
        "options": [
          "Two",
          "One",
          "Five",
          "Ten"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Deux",
          "Un",
          "Cinq",
          "Dix"
        ],
        "explain": "\"Ɗaya\" = One.",
        "explainFr": "« Ɗaya » = Un."
      },
      {
        "id": "ha-k3c5-q16",
        "type": "type-answer",
        "question": "Type \"Birthday\" in Hausa",
        "questionFr": "Écris « Anniversaire » en haoussa",
        "correctAnswer": "Ranar haihuwa",
        "explain": "\"Ranar haihuwa\" = day of birth.",
        "explainFr": "« Ranar haihuwa » = jour de naissance."
      },
      {
        "id": "ha-k3c5-q17",
        "type": "multiple-choice",
        "question": "In Hausa, 18 is \"goma sha takwas\". What does it really say?",
        "questionFr": "En haoussa, 18 se dit « goma sha takwas ». Que dit ce nombre ?",
        "correctAnswer": "Ten and eight",
        "options": [
          "Ten and eight",
          "Two less than twenty",
          "Eight tens",
          "Two times nine"
        ],
        "correctAnswerFr": "Dix et huit",
        "optionsFr": [
          "Dix et huit",
          "Deux de moins que vingt",
          "Huit dizaines",
          "Deux fois neuf"
        ],
        "explain": "Goma = ten, sha = and, takwas = eight. Every number from 11 to 19 works the same way.",
        "explainFr": "Goma = dix, sha = et, takwas = huit. Tous les nombres de 11 à 19 marchent pareil."
      },
      {
        "id": "ha-k3c5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Hausa?",
        "questionFr": "Comment dit-on « Quatorze » en haoussa ?",
        "correctAnswer": "Goma sha huɗu",
        "options": [
          "Goma sha huɗu",
          "Goma sha uku",
          "Goma sha ɗaya",
          "Lamba"
        ],
        "explain": "\"Goma sha huɗu\" = Fourteen.",
        "explainFr": "« Goma sha huɗu » = Quatorze."
      },
      {
        "id": "ha-k3c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Egg\" in Hausa?",
        "questionFr": "Comment dit-on « Œuf » en haoussa ?",
        "correctAnswer": "Kwai",
        "options": [
          "Goma sha uku",
          "Kwai",
          "Lamba",
          "Goma sha ɗaya"
        ],
        "explain": "\"Kwai\" = Egg.",
        "explainFr": "« Kwai » = Œuf."
      },
      {
        "id": "ha-k3c5-q20",
        "type": "multiple-choice",
        "question": "Malam Garba asks: \"Doya takwas, don Allah.\" Give the right number.",
        "questionFr": "Malam Garba demande : « Doya takwas, don Allah. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Takwas\" = eight.",
        "explainFr": "« Takwas » = huit.",
        "act": {
          "scene": "food",
          "line": "Doya takwas, don Allah.",
          "npc": "elder",
          "count": "yam"
        }
      }
    ]
  },
  {
    "id": "ha-k3c-6",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ranar haihuwa: a birthday",
    "titleFr": "Ranar haihuwa : un anniversaire",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3c6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ku tashi, ku ƙirga daga ɗaya zuwa ashirin.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ku tashi, ku ƙirga daga ɗaya zuwa ashirin. »",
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
        "explain": "\"Ƙirga daga ... zuwa\" = count from ... to. Stand up and count to twenty!",
        "explainFr": "« Ƙirga daga ... zuwa » = compter de ... à. Lève-toi et compte jusqu'à vingt !",
        "act": {
          "scene": "school",
          "line": "Ku tashi, ku ƙirga daga ɗaya zuwa ashirin."
        }
      },
      {
        "id": "ha-k3c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Barka da ranar haihuwa\" mean?",
        "questionFr": "Que veut dire « Barka da ranar haihuwa » ?",
        "correctAnswer": "Happy birthday",
        "options": [
          "Big, older",
          "Birthday",
          "Happy birthday",
          "Small, younger"
        ],
        "correctAnswerFr": "Joyeux anniversaire",
        "optionsFr": [
          "Grand, aîné",
          "Anniversaire",
          "Joyeux anniversaire",
          "Petit, cadet"
        ],
        "explain": "\"Barka da ranar haihuwa\" = Happy birthday.",
        "explainFr": "« Barka da ranar haihuwa » = Joyeux anniversaire."
      },
      {
        "id": "ha-k3c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Ƙarami\" mean?",
        "questionFr": "Que veut dire « Ƙarami » ?",
        "correctAnswer": "Small, younger",
        "options": [
          "Happy birthday",
          "Small, younger",
          "Year",
          "Birthday"
        ],
        "correctAnswerFr": "Petit, cadet",
        "optionsFr": [
          "Joyeux anniversaire",
          "Petit, cadet",
          "Année",
          "Anniversaire"
        ],
        "explain": "\"Ƙarami\" = Small, younger.",
        "explainFr": "« Ƙarami » = Petit, cadet."
      },
      {
        "id": "ha-k3c6-q4",
        "type": "multiple-choice",
        "question": "Count on: goma sha huɗu, goma sha biyar, ...",
        "questionFr": "Continue : goma sha huɗu, goma sha biyar, ...",
        "correctAnswer": "Goma sha shida",
        "options": [
          "Goma sha shida",
          "Goma sha uku",
          "Ashirin",
          "Shida"
        ]
      },
      {
        "id": "ha-k3c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Egg\" in Hausa?",
        "questionFr": "Comment dit-on « Œuf » en haoussa ?",
        "correctAnswer": "Kwai",
        "options": [
          "Goma sha uku",
          "Kwai",
          "Lamba",
          "Goma sha ɗaya"
        ],
        "explain": "\"Kwai\" = Egg.",
        "explainFr": "« Kwai » = Œuf."
      },
      {
        "id": "ha-k3c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Goma sha biyu\" mean?",
        "questionFr": "Que veut dire « Goma sha biyu » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Thirteen",
          "Twelve",
          "Eleven",
          "Fourteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Treize",
          "Douze",
          "Onze",
          "Quatorze"
        ],
        "explain": "\"Goma sha biyu\" = Twelve.",
        "explainFr": "« Goma sha biyu » = Douze."
      },
      {
        "id": "ha-k3c6-q7",
        "type": "multiple-choice",
        "question": "Amina asks: \"Ba ni agade tara.\" Give the right number.",
        "questionFr": "Amina demande : « Ba ni agade tara. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Tara\" = nine.",
        "explainFr": "« Tara » = neuf.",
        "act": {
          "scene": "food",
          "line": "Ba ni agade tara.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ha-k3c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Hausa?",
        "questionFr": "Comment dit-on « Quatre » en haoussa ?",
        "correctAnswer": "Huɗu",
        "options": [
          "Biyar",
          "Huɗu",
          "Sifili",
          "Ɗaya"
        ],
        "explain": "\"Huɗu\" = Four.",
        "explainFr": "« Huɗu » = Quatre."
      },
      {
        "id": "ha-k3c6-q9",
        "type": "multiple-choice",
        "question": "What does \"Kwai\" mean?",
        "questionFr": "Que veut dire « Kwai » ?",
        "correctAnswer": "Egg",
        "options": [
          "Eleven",
          "Twelve",
          "Thirteen",
          "Egg"
        ],
        "correctAnswerFr": "Œuf",
        "optionsFr": [
          "Onze",
          "Douze",
          "Treize",
          "Œuf"
        ],
        "explain": "\"Kwai\" = Egg.",
        "explainFr": "« Kwai » = Œuf."
      },
      {
        "id": "ha-k3c6-q10",
        "type": "multiple-choice",
        "question": "Musa's grandmother asks his age: he is 15. What does he say?",
        "questionFr": "La grand-mère de Musa demande son âge : il a 15 ans. Que dit-il ?",
        "correctAnswer": "Shekaruna goma sha biyar",
        "options": [
          "Shekaruna goma sha biyar",
          "Shekaruna biyar",
          "Shekaruna ashirin",
          "Shekaruna goma"
        ]
      },
      {
        "id": "ha-k3c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Hausa?",
        "questionFr": "Comment dit-on « Douze » en haoussa ?",
        "correctAnswer": "Goma sha biyu",
        "options": [
          "Goma sha huɗu",
          "Goma sha ɗaya",
          "Goma sha biyu",
          "Lamba"
        ],
        "explain": "\"Goma sha biyu\" = Twelve.",
        "explainFr": "« Goma sha biyu » = Douze."
      },
      {
        "id": "ha-k3c6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Hausa?",
        "questionFr": "Comment dit-on « Dix-neuf » en haoussa ?",
        "correctAnswer": "Goma sha tara",
        "options": [
          "Goma sha bakwai",
          "Goma sha takwas",
          "Goma sha tara",
          "Goma sha biyar"
        ],
        "explain": "\"Goma sha tara\" = Nineteen.",
        "explainFr": "« Goma sha tara » = Dix-neuf."
      },
      {
        "id": "ha-k3c6-q13",
        "type": "multiple-choice",
        "question": "Malam Garba asks: \"Barkono goma, don Allah.\" Give the right number.",
        "questionFr": "Malam Garba demande : « Barkono goma, don Allah. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Ten peppers.",
        "explainFr": "Dix piments.",
        "act": {
          "scene": "food",
          "line": "Barkono goma, don Allah.",
          "npc": "elder",
          "count": "pepper"
        }
      },
      {
        "id": "ha-k3c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Uku\" mean?",
        "questionFr": "Que veut dire « Uku » ?",
        "correctAnswer": "Three",
        "options": [
          "Three",
          "Two",
          "Ten",
          "One"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Trois",
          "Deux",
          "Dix",
          "Un"
        ],
        "explain": "\"Uku\" = Three.",
        "explainFr": "« Uku » = Trois."
      },
      {
        "id": "ha-k3c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Biyu\" mean?",
        "questionFr": "Que veut dire « Biyu » ?",
        "correctAnswer": "Two",
        "options": [
          "Four",
          "Three",
          "Two",
          "Zero"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Quatre",
          "Trois",
          "Deux",
          "Zéro"
        ],
        "explain": "\"Biyu\" = Two.",
        "explainFr": "« Biyu » = Deux."
      },
      {
        "id": "ha-k3c6-q16",
        "type": "multiple-choice",
        "question": "Amina asks: \"Mu shida ne yau. Kawo faranti shida.\" Give the right number.",
        "questionFr": "Amina demande : « Mu shida ne yau. Kawo faranti shida. » Donne le bon nombre.",
        "correctAnswer": "6",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "explain": "Six people for the birthday dinner.",
        "explainFr": "Six personnes pour le dîner d'anniversaire.",
        "act": {
          "scene": "kitchen",
          "line": "Mu shida ne yau. Kawo faranti shida.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ha-k3c6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Hausa?",
        "questionFr": "Comment dit-on « Dix » en haoussa ?",
        "correctAnswer": "Goma",
        "options": [
          "Biyar",
          "Uku",
          "Sifili",
          "Goma"
        ],
        "explain": "\"Goma\" = Ten.",
        "explainFr": "« Goma » = Dix."
      },
      {
        "id": "ha-k3c6-q18",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Hausa",
        "questionFr": "Écris « Douze » en haoussa",
        "correctAnswer": "Goma sha biyu",
        "explain": "\"Goma sha biyu\" = Twelve.",
        "explainFr": "« Goma sha biyu » = Douze."
      },
      {
        "id": "ha-k3c6-q19",
        "type": "multiple-choice",
        "question": "Everyone sings for Amina. What do they say?",
        "questionFr": "Tout le monde chante pour Amina. Que disent-ils ?",
        "correctAnswer": "Barka da ranar haihuwa!",
        "options": [
          "Barka da ranar haihuwa!",
          "Ina kwana!",
          "Sai an jima!",
          "Ban gane ba!"
        ],
        "talk": {
          "who": "ada",
          "line": "Na gode sosai!",
          "wave": true
        }
      },
      {
        "id": "ha-k3c6-q20",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Hausa",
        "questionFr": "Écris « Onze » en haoussa",
        "correctAnswer": "Goma sha ɗaya",
        "explain": "\"Goma sha ɗaya\" = ten and one: \"sha\" joins the ten and the one.",
        "explainFr": "« Goma sha ɗaya » = dix et un : « sha » relie le dix et le un."
      }
    ]
  },
  {
    "id": "ha-k3c-7",
    "stageId": "hausa-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Jarrabawar lissafi: the number test",
    "titleFr": "Jarrabawar lissafi : l'épreuve des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ha-k3c7-q1",
        "type": "multiple-choice",
        "question": "The number test. The teacher writes 18. What is it?",
        "questionFr": "L'épreuve des nombres. L'enseignante écrit 18. Comment le dit-on ?",
        "correctAnswer": "Goma sha takwas",
        "options": [
          "Goma sha takwas",
          "Takwas",
          "Goma sha bakwai",
          "Goma sha biyu"
        ],
        "explain": "Ten and eight.",
        "explainFr": "Dix et huit.",
        "talk": {
          "who": "ada",
          "line": "Mene ne wannan?",
          "reply": "Madalla!"
        }
      },
      {
        "id": "ha-k3c7-m1",
        "type": "type-answer",
        "question": "Type \"Zero\" in Hausa",
        "questionFr": "Écris « Zéro » en haoussa",
        "correctAnswer": "Sifili",
        "explain": "\"Sifili\" = Zero.",
        "explainFr": "« Sifili » = Zéro."
      },
      {
        "id": "ha-k3c7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Hausa?",
        "questionFr": "Comment dit-on « Dix-sept » en haoussa ?",
        "correctAnswer": "Goma sha bakwai",
        "options": [
          "Goma sha tara",
          "Goma sha shida",
          "Goma sha bakwai",
          "Goma sha biyar"
        ],
        "explain": "\"Goma sha bakwai\" = Seventeen.",
        "explainFr": "« Goma sha bakwai » = Dix-sept."
      },
      {
        "id": "ha-k3c7-m3",
        "type": "multiple-choice",
        "question": "What does \"Uku\" mean?",
        "questionFr": "Que veut dire « Uku » ?",
        "correctAnswer": "Three",
        "options": [
          "Three",
          "Two",
          "Ten",
          "One"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Trois",
          "Deux",
          "Dix",
          "Un"
        ],
        "explain": "\"Uku\" = Three.",
        "explainFr": "« Uku » = Trois."
      },
      {
        "id": "ha-k3c7-m4",
        "type": "type-answer",
        "question": "Type \"Seventeen\" in Hausa",
        "questionFr": "Écris « Dix-sept » en haoussa",
        "correctAnswer": "Goma sha bakwai",
        "explain": "\"Goma sha bakwai\" = Seventeen.",
        "explainFr": "« Goma sha bakwai » = Dix-sept."
      },
      {
        "id": "ha-k3c7-m5",
        "type": "multiple-choice",
        "question": "What does \"Barka da ranar haihuwa\" mean?",
        "questionFr": "Que veut dire « Barka da ranar haihuwa » ?",
        "correctAnswer": "Happy birthday",
        "options": [
          "Big, older",
          "Birthday",
          "Happy birthday",
          "Small, younger"
        ],
        "correctAnswerFr": "Joyeux anniversaire",
        "optionsFr": [
          "Grand, aîné",
          "Anniversaire",
          "Joyeux anniversaire",
          "Petit, cadet"
        ],
        "explain": "\"Barka da ranar haihuwa\" = Happy birthday.",
        "explainFr": "« Barka da ranar haihuwa » = Joyeux anniversaire."
      },
      {
        "id": "ha-k3c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Hausa?",
        "questionFr": "Comment dit-on « Dix » en haoussa ?",
        "correctAnswer": "Goma",
        "options": [
          "Biyar",
          "Uku",
          "Sifili",
          "Goma"
        ],
        "explain": "\"Goma\" = Ten.",
        "explainFr": "« Goma » = Dix."
      },
      {
        "id": "ha-k3c7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Hausa?",
        "questionFr": "Comment dit-on « Cinq » en haoussa ?",
        "correctAnswer": "Biyar",
        "options": [
          "Sifili",
          "Biyar",
          "Biyu",
          "Ɗaya"
        ],
        "explain": "\"Biyar\" = Five.",
        "explainFr": "« Biyar » = Cinq."
      },
      {
        "id": "ha-k3c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Hausa?",
        "questionFr": "Comment dit-on « Seize » en haoussa ?",
        "correctAnswer": "Goma sha shida",
        "options": [
          "Goma sha biyar",
          "Ashirin",
          "Goma sha takwas",
          "Goma sha shida"
        ],
        "explain": "\"Goma sha shida\" = Sixteen.",
        "explainFr": "« Goma sha shida » = Seize."
      },
      {
        "id": "ha-k3c7-m9",
        "type": "multiple-choice",
        "question": "What is \"goma sha huɗu\"?",
        "questionFr": "Que veut dire « goma sha huɗu » ?",
        "correctAnswer": "14",
        "options": [
          "14",
          "4",
          "40",
          "13"
        ]
      },
      {
        "id": "ha-k3c7-m10",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Hausa",
        "questionFr": "Écris « Douze » en haoussa",
        "correctAnswer": "Goma sha biyu",
        "explain": "\"Goma sha biyu\" = Twelve.",
        "explainFr": "« Goma sha biyu » = Douze."
      },
      {
        "id": "ha-k3c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Shekarunka nawa?\" mean?",
        "questionFr": "Que veut dire « Shekarunka nawa? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "Big, older",
          "How old are you?",
          "Birthday",
          "Year"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Grand, aîné",
          "Quel âge as-tu ?",
          "Anniversaire",
          "Année"
        ],
        "explain": "\"Shekarunka nawa?\" = your years are how many? (to a girl: shekarunki).",
        "explainFr": "« Shekarunka nawa ? » = tes années sont combien ? (à une fille : shekarunki)."
      },
      {
        "id": "ha-k3c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday\" in Hausa?",
        "questionFr": "Comment dit-on « Anniversaire » en haoussa ?",
        "correctAnswer": "Ranar haihuwa",
        "options": [
          "Ƙarami",
          "Ranar haihuwa",
          "Babba",
          "Barka da ranar haihuwa"
        ],
        "explain": "\"Ranar haihuwa\" = day of birth.",
        "explainFr": "« Ranar haihuwa » = jour de naissance."
      },
      {
        "id": "ha-k3c7-m13",
        "type": "type-answer",
        "question": "Type \"Birthday\" in Hausa",
        "questionFr": "Écris « Anniversaire » en haoussa",
        "correctAnswer": "Ranar haihuwa",
        "explain": "\"Ranar haihuwa\" = day of birth.",
        "explainFr": "« Ranar haihuwa » = jour de naissance."
      },
      {
        "id": "ha-k3c7-m14",
        "type": "multiple-choice",
        "question": "What does \"Goma sha ɗaya\" mean?",
        "questionFr": "Que veut dire « Goma sha ɗaya » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Twelve",
          "Number",
          "Fourteen",
          "Eleven"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Douze",
          "Nombre, numéro",
          "Quatorze",
          "Onze"
        ],
        "explain": "\"Goma sha ɗaya\" = ten and one: \"sha\" joins the ten and the one.",
        "explainFr": "« Goma sha ɗaya » = dix et un : « sha » relie le dix et le un."
      },
      {
        "id": "ha-k3c7-m15",
        "type": "multiple-choice",
        "question": "What does \"Goma sha shida\" mean?",
        "questionFr": "Que veut dire « Goma sha shida » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Nineteen",
          "Seventeen",
          "Sixteen",
          "Fifteen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Dix-neuf",
          "Dix-sept",
          "Seize",
          "Quinze"
        ],
        "explain": "\"Goma sha shida\" = Sixteen.",
        "explainFr": "« Goma sha shida » = Seize."
      },
      {
        "id": "ha-k3c7-m16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ku tashi, ku ƙirga daga ɗaya zuwa ashirin.\"",
        "questionFr": "Fais ce que dit l'enseignante : « Ku tashi, ku ƙirga daga ɗaya zuwa ashirin. »",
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
        "explain": "\"Ƙirga daga ... zuwa\" = count from ... to. Stand up and count to twenty!",
        "explainFr": "« Ƙirga daga ... zuwa » = compter de ... à. Lève-toi et compte jusqu'à vingt !",
        "act": {
          "scene": "school",
          "line": "Ku tashi, ku ƙirga daga ɗaya zuwa ashirin."
        }
      },
      {
        "id": "ha-k3c7-m17",
        "type": "type-answer",
        "question": "Type 11 in Hausa.",
        "questionFr": "Écris 11 en haoussa.",
        "correctAnswer": "Goma sha ɗaya"
      },
      {
        "id": "ha-k3c7-m18",
        "type": "multiple-choice",
        "question": "Amina asks: \"Ba ni agade tara.\" Give the right number.",
        "questionFr": "Amina demande : « Ba ni agade tara. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Tara\" = nine.",
        "explainFr": "« Tara » = neuf.",
        "act": {
          "scene": "food",
          "line": "Ba ni agade tara.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ha-k3c7-q20",
        "type": "multiple-choice",
        "question": "She says \"Ka iya lissafi!\" What do you know?",
        "questionFr": "Elle dit « Ka iya lissafi ! » Que sais-tu ?",
        "correctAnswer": "Numbers, maths",
        "options": [
          "Numbers, maths",
          "Proverbs",
          "Cooking",
          "Dancing"
        ],
        "correctAnswerFr": "Les nombres, les maths",
        "optionsFr": [
          "Les nombres, les maths",
          "Les proverbes",
          "La cuisine",
          "La danse"
        ],
        "explain": "\"Lissafi\" = counting, maths.",
        "explainFr": "« Lissafi » = le calcul, les maths.",
        "talk": {
          "who": "ada",
          "line": "Ka iya lissafi!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-3
  // <<< new course end
  // STAGE 1 - MISSION 1: GREETINGS (20 questions, 10 will be randomly selected)

  // STAGE 1 - MISSION 2: COMMON PHRASES (20 questions, 10 will be randomly selected)
  {
    id: 'ha-vocab-2',
    type: 'vocabulary',
    title: 'Common Phrases',
    titleFr: 'Phrases courantes',
    level: 1,
    xpReward: 10,
    exercises: [
      {
        id: 'ha-v21',
        type: 'multiple-choice',
        question: 'How do you say "What is your name?" in Hausa?',
        questionFr: 'Comment dit-on "Comment vous appelez-vous?" en Hausa?',
        correctAnswer: 'Menene sunanka?',
        options: ['Menene sunanka?', 'Yaya dai?', 'Ina zaune?', 'Ina shekara?']
      },
      {
        id: 'ha-v22',
        type: 'multiple-choice',
        question: 'What does "Menene sunanka?" mean?',
        questionFr: 'Que signifie "Menene sunanka?"?',
        correctAnswer: 'What is your name?',
        options: ['What is your name?', 'How are you?', 'Where do you live?', 'How old are you?']
      },
      {
        id: 'ha-v23',
        type: 'type-answer',
        question: 'Type "My name is..." in Hausa',
        questionFr: 'Tapez "Je m\'appelle..." en Hausa',
        correctAnswer: 'Sunana...'
      },
      {
        id: 'ha-v24',
        type: 'multiple-choice',
        question: 'How do you say "Where are you from?" in Hausa?',
        questionFr: 'Comment dit-on "D\'où venez-vous?" en Hausa?',
        correctAnswer: 'Daga ina kake?',
        options: ['Daga ina kake?', 'Menene sunanka?', 'Yaya dai?', 'Ina zaune?']
      },
      {
        id: 'ha-v25',
        type: 'multiple-choice',
        question: '"Daga ina kake?" means:',
        questionFr: '"Daga ina kake?" signifie:',
        correctAnswer: 'Where are you from?',
        options: ['Where are you from?', 'Where do you live?', 'Where are you going?', 'Where is it?']
      },
      {
        id: 'ha-v26',
        type: 'type-answer',
        question: 'Type "I am from..." in Hausa',
        questionFr: 'Tapez "Je viens de..." en Hausa',
        correctAnswer: 'Daga ... nake',
        acceptedAnswers: ['Daga...']
      },
      {
        id: 'ha-v27',
        type: 'multiple-choice',
        question: 'How do you say "How old are you?" in Hausa?',
        questionFr: 'Comment dit-on "Quel âge avez-vous?" en Hausa?',
        correctAnswer: 'Shekarunka nawa?',
        options: ['Shekarunka nawa?', 'Menene sunanka?', 'Yaya dai?', 'Daga ina kake?']
      },
      {
        id: 'ha-v28',
        type: 'multiple-choice',
        question: 'What does "Ina shekara?" mean?',
        questionFr: 'Que signifie "Ina shekara?"?',
        correctAnswer: 'How old are you?',
        options: ['How old are you?', 'What is your name?', 'How are you?', 'Where are you from?']
      },
      {
        id: 'ha-v29',
        type: 'type-answer',
        question: 'Type "I am ... years old" in Hausa',
        questionFr: 'Tapez "J\'ai ... ans" en Hausa',
        correctAnswer: 'Shekaruna...'
      },
      {
        id: 'ha-v30',
        type: 'multiple-choice',
        question: 'How do you say "Where do you live?" in Hausa?',
        questionFr: 'Comment dit-on "Où habitez-vous?" en Hausa?',
        correctAnswer: 'Ina kake zaune?',
        options: ['Ina kake zaune?', 'Daga ina kake?', 'Menene sunanka?', 'Ina shekara?']
      },
      {
        id: 'ha-v31',
        type: 'multiple-choice',
        question: '"Ina zaune?" means:',
        questionFr: '"Ina zaune?" signifie:',
        correctAnswer: 'Where do you live?',
        options: ['Where do you live?', 'Where are you from?', 'Where are you going?', 'Where is it?']
      },
      {
        id: 'ha-v32',
        type: 'type-answer',
        question: 'Type "I live in..." in Hausa',
        questionFr: 'Tapez "J\'habite à..." en Hausa',
        correctAnswer: 'Ina zaune a...'
      },
      {
        id: 'ha-v33',
        type: 'multiple-choice',
        question: 'How do you say "What do you do?" in Hausa?',
        questionFr: 'Comment dit-on "Que faites-vous?" en Hausa?',
        correctAnswer: 'Me kake yi?',
        options: ['Me kake yi?', 'Menene sunanka?', 'Yaya dai?', 'Daga ina kake?']
      },
      {
        id: 'ha-v34',
        type: 'multiple-choice',
        question: 'What does "Me kake yi?" mean?',
        questionFr: 'Que signifie "Me kake yi?"?',
        correctAnswer: 'What do you do?',
        options: ['What do you do?', 'What is your name?', 'How are you?', 'Where are you from?']
      },
      {
        id: 'ha-v35',
        type: 'type-answer',
        question: 'Type "I am a student" in Hausa',
        questionFr: 'Tapez "Je suis étudiant" en Hausa',
        correctAnswer: 'Ni dalibi ne'
      },
      {
        id: 'ha-v36',
        type: 'multiple-choice',
        question: 'How do you say "I am a teacher" in Hausa?',
        questionFr: 'Comment dit-on "Je suis enseignant" en Hausa?',
        correctAnswer: 'Ni malami ne',
        options: ['Ni malami ne', 'Ni dalibi ne', 'Ni likita ne', 'Ni ma\'aikaci ne']
      },
      {
        id: 'ha-v37',
        type: 'multiple-choice',
        question: 'What does "Ni malami ne" mean?',
        questionFr: 'Que signifie "Ni malami ne"?',
        correctAnswer: 'I am a teacher',
        options: ['I am a teacher', 'I am a student', 'I am a doctor', 'I am a worker']
      },
      {
        id: 'ha-v38',
        type: 'type-answer',
        question: 'Type "I am a doctor" in Hausa',
        questionFr: 'Tapez "Je suis médecin" en Hausa',
        correctAnswer: 'Ni likita ne'
      },
      {
        id: 'ha-v39',
        type: 'multiple-choice',
        question: 'How do you say "I am learning Hausa" in Hausa?',
        questionFr: 'Comment dit-on "J\'apprends le Hausa" en Hausa?',
        correctAnswer: 'Ina koyon Hausa',
        options: ['Ina koyon Hausa', 'Ina koyon Turanci', 'Ina koyon Faransanci', 'Ina koyon Larabci']
      },
      {
        id: 'ha-v40',
        type: 'multiple-choice',
        question: 'What does "Ina koyon Hausa" mean?',
        questionFr: 'Que signifie "Ina koyon Hausa"?',
        correctAnswer: 'I am learning Hausa',
        options: ['I am learning Hausa', 'I am learning English', 'I am learning French', 'I am learning Arabic']
      }
    ]
  },

  // STAGE 1 - MISSION 3: BASIC WORDS (20 questions, 10 will be randomly selected)
  {
    id: 'ha-vocab-3',
    type: 'vocabulary',
    title: 'Basic Words',
    titleFr: 'Mots de base',
    level: 1,
    xpReward: 10,
    exercises: [
      {
        id: 'ha-v41',
        type: 'multiple-choice',
        question: 'How do you say "Yes" in Hausa?',
        questionFr: 'Comment dit-on "Oui" en Hausa?',
        correctAnswer: 'Ee',
        options: ['Ee', 'A\'a', 'Don Allah', 'Sannu']
      },
      {
        id: 'ha-v42',
        type: 'multiple-choice',
        question: 'What does "Ee" mean?',
        questionFr: 'Que signifie "Ee"?',
        correctAnswer: 'Yes',
        options: ['Yes', 'No', 'Please', 'Hello']
      },
      {
        id: 'ha-v43',
        type: 'type-answer',
        question: 'Type "No" in Hausa',
        questionFr: 'Tapez "Non" en Hausa',
        correctAnswer: 'A\'a'
      },
      {
        id: 'ha-v44',
        type: 'multiple-choice',
        question: 'How do you say "Water" in Hausa?',
        questionFr: 'Comment dit-on "Eau" en Hausa?',
        correctAnswer: 'Ruwa',
        options: ['Ruwa', 'Abinci', 'Gida', 'Kudi']
      },
      {
        id: 'ha-v45',
        type: 'multiple-choice',
        question: '"Ruwa" means:',
        questionFr: '"Ruwa" signifie:',
        correctAnswer: 'Water',
        options: ['Water', 'Food', 'House', 'Money']
      },
      {
        id: 'ha-v46',
        type: 'type-answer',
        question: 'Type "Food" in Hausa',
        questionFr: 'Tapez "Nourriture" en Hausa',
        correctAnswer: 'Abinci'
      },
      {
        id: 'ha-v47',
        type: 'multiple-choice',
        question: 'How do you say "House" in Hausa?',
        questionFr: 'Comment dit-on "Maison" en Hausa?',
        correctAnswer: 'Gida',
        options: ['Gida', 'Ruwa', 'Abinci', 'Kudi']
      },
      {
        id: 'ha-v48',
        type: 'multiple-choice',
        question: 'What does "Gida" mean?',
        questionFr: 'Que signifie "Gida"?',
        correctAnswer: 'House',
        options: ['House', 'Water', 'Food', 'Money']
      },
      {
        id: 'ha-v49',
        type: 'type-answer',
        question: 'Type "Money" in Hausa',
        questionFr: 'Tapez "Argent" en Hausa',
        correctAnswer: 'Kudi'
      },
      {
        id: 'ha-v50',
        type: 'multiple-choice',
        question: 'How do you say "Book" in Hausa?',
        questionFr: 'Comment dit-on "Livre" en Hausa?',
        correctAnswer: 'Littafi',
        options: ['Littafi', 'Kudi', 'Gida', 'Abinci']
      },
      {
        id: 'ha-v51',
        type: 'multiple-choice',
        question: '"Littafi" means:',
        questionFr: '"Littafi" signifie:',
        correctAnswer: 'Book',
        options: ['Book', 'Money', 'House', 'Food']
      },
      {
        id: 'ha-v52',
        type: 'type-answer',
        question: 'Type "Car" in Hausa',
        questionFr: 'Tapez "Voiture" en Hausa',
        correctAnswer: 'Mota'
      },
      {
        id: 'ha-v53',
        type: 'multiple-choice',
        question: 'How do you say "Tree" in Hausa?',
        questionFr: 'Comment dit-on "Arbre" en Hausa?',
        correctAnswer: 'Bishiya',
        options: ['Bishiya', 'Mota', 'Littafi', 'Kudi']
      },
      {
        id: 'ha-v54',
        type: 'multiple-choice',
        question: 'What does "Bishiya" mean?',
        questionFr: 'Que signifie "Bishiya"?',
        correctAnswer: 'Tree',
        options: ['Tree', 'Car', 'Book', 'Money']
      },
      {
        id: 'ha-v55',
        type: 'type-answer',
        question: 'Type "Sun" in Hausa',
        questionFr: 'Tapez "Soleil" en Hausa',
        correctAnswer: 'Rana'
      },
      {
        id: 'ha-v56',
        type: 'multiple-choice',
        question: 'How do you say "Moon" in Hausa?',
        questionFr: 'Comment dit-on "Lune" en Hausa?',
        correctAnswer: 'Wata',
        options: ['Wata', 'Rana', 'Bishiya', 'Mota']
      },
      {
        id: 'ha-v57',
        type: 'multiple-choice',
        question: 'What does "Wata" mean?',
        questionFr: 'Que signifie "Wata"?',
        correctAnswer: 'Moon',
        options: ['Moon', 'Sun', 'Tree', 'Car']
      },
      {
        id: 'ha-v58',
        type: 'type-answer',
        question: 'Type "Fire" in Hausa',
        questionFr: 'Tapez "Feu" en Hausa',
        correctAnswer: 'Wuta'
      },
      {
        id: 'ha-v59',
        type: 'multiple-choice',
        question: 'How do you say "Earth" in Hausa?',
        questionFr: 'Comment dit-on "Terre" en Hausa?',
        correctAnswer: 'Duniya',
        options: ['Duniya', 'Wuta', 'Wata', 'Rana']
      },
      {
        id: 'ha-v60',
        type: 'multiple-choice',
        question: 'What does "Duniya" mean?',
        questionFr: 'Que signifie "Duniya"?',
        correctAnswer: 'Earth',
        options: ['Earth', 'Fire', 'Moon', 'Sun']
      }
    ]
  },

  // STAGE 1 - MISSION 4: ESSENTIAL VOCABULARY (20 questions, 10 will be randomly selected)
  {
    id: 'ha-vocab-4',
    type: 'vocabulary',
    title: 'Essential Vocabulary',
    titleFr: 'Vocabulaire essentiel',
    level: 1,
    xpReward: 10,
    exercises: [
      {
        id: 'ha-v61',
        type: 'multiple-choice',
        question: 'How do you say "Family" in Hausa?',
        questionFr: 'Comment dit-on "Famille" en Hausa?',
        correctAnswer: 'Iyali',
        options: ['Iyali', 'Abokai', 'Ma\'aikata', 'Malamai']
      },
      {
        id: 'ha-v62',
        type: 'multiple-choice',
        question: 'What does "Iyali" mean?',
        questionFr: 'Que signifie "Iyali"?',
        correctAnswer: 'Family',
        options: ['Family', 'Friends', 'Workers', 'Teachers']
      },
      {
        id: 'ha-v63',
        type: 'type-answer',
        question: 'Type "Mother" in Hausa',
        questionFr: 'Tapez "Mère" en Hausa',
        correctAnswer: 'Uwa'
      },
      {
        id: 'ha-v64',
        type: 'multiple-choice',
        question: 'How do you say "Father" in Hausa?',
        questionFr: 'Comment dit-on "Père" en Hausa?',
        correctAnswer: 'Uba',
        options: ['Uba', 'Uwa', 'Yaro', 'Yarinya']
      },
      {
        id: 'ha-v65',
        type: 'multiple-choice',
        question: '"Uba" means:',
        questionFr: '"Uba" signifie:',
        correctAnswer: 'Father',
        options: ['Father', 'Mother', 'Child', 'Sister']
      },
      {
        id: 'ha-v66',
        type: 'type-answer',
        question: 'Type "Child" in Hausa',
        questionFr: 'Tapez "Enfant" en Hausa',
        correctAnswer: 'Yaro'
      },
      {
        id: 'ha-v67',
        type: 'multiple-choice',
        question: 'How do you say "Brother" in Hausa?',
        questionFr: 'Comment dit-on "Frère" en Hausa?',
        correctAnswer: 'Dan uwa',
        options: ['Dan uwa', 'Yar uwa', 'Uba', 'Uwa']
      },
      {
        id: 'ha-v68',
        type: 'multiple-choice',
        question: 'What does "Dan uwa" mean?',
        questionFr: 'Que signifie "Dan uwa"?',
        correctAnswer: 'Brother',
        options: ['Brother', 'Sister', 'Father', 'Mother']
      },
      {
        id: 'ha-v69',
        type: 'type-answer',
        question: 'Type "Sister" in Hausa',
        questionFr: 'Tapez "Sœur" en Hausa',
        correctAnswer: 'Yar uwa'
      },
      {
        id: 'ha-v70',
        type: 'multiple-choice',
        question: 'How do you say "Friend" in Hausa?',
        questionFr: 'Comment dit-on "Ami" en Hausa?',
        correctAnswer: 'Aboki',
        options: ['Aboki', 'Iyalin', 'Ma\'aikaci', 'Malami']
      },
      {
        id: 'ha-v71',
        type: 'multiple-choice',
        question: '"Aboki" means:',
        questionFr: '"Aboki" signifie:',
        correctAnswer: 'Friend',
        options: ['Friend', 'Family', 'Worker', 'Teacher']
      },
      {
        id: 'ha-v72',
        type: 'type-answer',
        question: 'Type "Work" in Hausa',
        questionFr: 'Tapez "Travail" en Hausa',
        correctAnswer: 'Aiki'
      },
      {
        id: 'ha-v73',
        type: 'multiple-choice',
        question: 'How do you say "School" in Hausa?',
        questionFr: 'Comment dit-on "École" en Hausa?',
        correctAnswer: 'Makaranta',
        options: ['Makaranta', 'Ofis', 'Kasuwa', 'Asibiti']
      },
      {
        id: 'ha-v74',
        type: 'multiple-choice',
        question: 'What does "Makaranta" mean?',
        questionFr: 'Que signifie "Makaranta"?',
        correctAnswer: 'School',
        options: ['School', 'Office', 'Market', 'Hospital']
      },
      {
        id: 'ha-v75',
        type: 'type-answer',
        question: 'Type "Market" in Hausa',
        questionFr: 'Tapez "Marché" en Hausa',
        correctAnswer: 'Kasuwa'
      },
      {
        id: 'ha-v76',
        type: 'multiple-choice',
        question: 'How do you say "Hospital" in Hausa?',
        questionFr: 'Comment dit-on "Hôpital" en Hausa?',
        correctAnswer: 'Asibiti',
        options: ['Asibiti', 'Makaranta', 'Ofis', 'Kasuwa']
      },
      {
        id: 'ha-v77',
        type: 'multiple-choice',
        question: 'What does "Asibiti" mean?',
        questionFr: 'Que signifie "Asibiti"?',
        correctAnswer: 'Hospital',
        options: ['Hospital', 'School', 'Office', 'Market']
      },
      {
        id: 'ha-v78',
        type: 'type-answer',
        question: 'Type "Church" in Hausa',
        questionFr: 'Tapez "Église" en Hausa',
        correctAnswer: 'Coci'
      },
      {
        id: 'ha-v79',
        type: 'multiple-choice',
        question: 'How do you say "Time" in Hausa?',
        questionFr: 'Comment dit-on "Temps" en Hausa?',
        correctAnswer: 'Lokaci',
        options: ['Lokaci', 'Rana', 'Wata', 'Shekara']
      },
      {
        id: 'ha-v80',
        type: 'multiple-choice',
        question: 'What does "Lokaci" mean?',
        questionFr: 'Que signifie "Lokaci"?',
        correctAnswer: 'Time',
        options: ['Time', 'Day', 'Month', 'Year']
      }
    ]
  },

  // STAGE 1 - MISSION 5: PRACTICE & REVIEW (20 questions, 10 will be randomly selected)
  {
    id: 'ha-vocab-5',
    type: 'vocabulary',
    title: 'Practice & Review',
    titleFr: 'Pratique et révision',
    level: 1,
    xpReward: 15,
    exercises: [
      {
        id: 'ha-v81',
        type: 'multiple-choice',
        question: 'Complete: "Sannu, ___ dai?"',
        questionFr: 'Compléter: "Sannu, ___ dai?"',
        correctAnswer: 'Yaya',
        options: ['Yaya', 'Ina', 'Me', 'Menene']
      },
      {
        id: 'ha-v82',
        type: 'multiple-choice',
        question: 'What is the correct response to "Yaya dai?"',
        questionFr: 'Quelle est la bonne réponse à "Yaya dai?"?',
        correctAnswer: 'Lafiya lau',
        options: ['Lafiya lau', 'Sunana...', 'Daga...', 'Ina zaune a...']
      },
      {
        id: 'ha-v83',
        type: 'type-answer',
        question: 'Type the Hausa word for "Thank you"',
        questionFr: 'Tapez le mot Hausa pour "Merci"',
        correctAnswer: 'Nagode'
      },
      {
        id: 'ha-v84',
        type: 'multiple-choice',
        question: 'How do you say "Good morning" in Hausa?',
        questionFr: 'Comment dit-on "Bonjour" (matin) en Hausa?',
        correctAnswer: 'Ina kwana',
        options: ['Ina kwana', 'Ina yini', 'Barka da rana', 'Sannu']
      },
      {
        id: 'ha-v85',
        type: 'multiple-choice',
        question: 'What does "Sai anjima" mean?',
        questionFr: 'Que signifie "Sai anjima"?',
        correctAnswer: 'Goodbye',
        options: ['Goodbye', 'Hello', 'Thank you', 'Please']
      },
      {
        id: 'ha-v86',
        type: 'type-answer',
        question: 'Type "Please" in Hausa',
        questionFr: 'Tapez "S\'il vous plaît" en Hausa',
        correctAnswer: 'Don Allah'
      },
      {
        id: 'ha-v87',
        type: 'multiple-choice',
        question: 'How do you say "Water" in Hausa?',
        questionFr: 'Comment dit-on "Eau" en Hausa?',
        correctAnswer: 'Ruwa',
        options: ['Ruwa', 'Abinci', 'Gida', 'Kudi']
      },
      {
        id: 'ha-v88',
        type: 'multiple-choice',
        question: 'What does "Abinci" mean?',
        questionFr: 'Que signifie "Abinci"?',
        correctAnswer: 'Food',
        options: ['Food', 'Water', 'House', 'Money']
      },
      {
        id: 'ha-v89',
        type: 'type-answer',
        question: 'Type "House" in Hausa',
        questionFr: 'Tapez "Maison" en Hausa',
        correctAnswer: 'Gida'
      },
      {
        id: 'ha-v90',
        type: 'multiple-choice',
        question: 'How do you say "Family" in Hausa?',
        questionFr: 'Comment dit-on "Famille" en Hausa?',
        correctAnswer: 'Iyali',
        options: ['Iyali', 'Abokai', 'Ma\'aikata', 'Malamai']
      },
      {
        id: 'ha-v91',
        type: 'multiple-choice',
        question: 'What does "Uwa" mean?',
        questionFr: 'Que signifie "Uwa"?',
        correctAnswer: 'Mother',
        options: ['Mother', 'Father', 'Child', 'Sister']
      },
      {
        id: 'ha-v92',
        type: 'type-answer',
        question: 'Type "Father" in Hausa',
        questionFr: 'Tapez "Père" en Hausa',
        correctAnswer: 'Uba'
      },
      {
        id: 'ha-v93',
        type: 'multiple-choice',
        question: 'How do you say "School" in Hausa?',
        questionFr: 'Comment dit-on "École" en Hausa?',
        correctAnswer: 'Makaranta',
        options: ['Makaranta', 'Ofis', 'Kasuwa', 'Asibiti']
      },
      {
        id: 'ha-v94',
        type: 'multiple-choice',
        question: 'What does "Aboki" mean?',
        questionFr: 'Que signifie "Aboki"?',
        correctAnswer: 'Friend',
        options: ['Friend', 'Family', 'Worker', 'Teacher']
      },
      {
        id: 'ha-v95',
        type: 'type-answer',
        question: 'Type "Yes" in Hausa',
        questionFr: 'Tapez "Oui" en Hausa',
        correctAnswer: 'Ee'
      },
      {
        id: 'ha-v96',
        type: 'multiple-choice',
        question: 'How do you say "No" in Hausa?',
        questionFr: 'Comment dit-on "Non" en Hausa?',
        correctAnswer: 'A\'a',
        options: ['A\'a', 'Ee', 'Don Allah', 'Sannu']
      },
      {
        id: 'ha-v97',
        type: 'multiple-choice',
        question: 'What does "Asibiti" mean?',
        questionFr: 'Que signifie "Asibiti"?',
        correctAnswer: 'Hospital',
        options: ['Hospital', 'School', 'Office', 'Market']
      },
      {
        id: 'ha-v98',
        type: 'type-answer',
        question: 'Type "Time" in Hausa',
        questionFr: 'Tapez "Temps" en Hausa',
        correctAnswer: 'Lokaci'
      },
      {
        id: 'ha-v99',
        type: 'multiple-choice',
        question: 'Complete: "Sunana ___" (My name is...)',
        questionFr: 'Compléter: "Sunana ___" (Je m\'appelle...)',
        correctAnswer: '...',
        options: ['...', 'Ee', 'A\'a', 'Don Allah']
      },
      {
        id: 'ha-v100',
        type: 'multiple-choice',
        question: 'What is the Hausa word for "Welcome"?',
        questionFr: 'Quel est le mot Hausa pour "Bienvenue"?',
        correctAnswer: 'Barka da zuwa',
        options: ['Barka da zuwa', 'Sannu', 'Nagode', 'Don Allah']
      }
    ]
  },

  // STAGE 2 - MISSION 6: DAILY LIFE (20 questions, 10 will be randomly selected)
  {
    id: 'ha-vocab-6',
    type: 'vocabulary',
    title: 'Daily Life',
    titleFr: 'Vie quotidienne',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'ha-v101',
        type: 'multiple-choice',
        question: 'How do you say "I wake up" in Hausa?',
        questionFr: 'Comment dit-on "Je me réveille" en Hausa?',
        correctAnswer: 'Ina tashi',
        options: ['Ina tashi', 'Ina barci', 'Ina ci', 'Ina tafiya aiki']
      },
      {
        id: 'ha-v102',
        type: 'multiple-choice',
        question: 'What does "Ina tashi" mean?',
        questionFr: 'Que signifie "Ina tashi"?',
        correctAnswer: 'I wake up',
        options: ['I wake up', 'I sleep', 'I eat', 'I go to work']
      },
      {
        id: 'ha-v103',
        type: 'type-answer',
        question: 'Type "I sleep" in Hausa',
        questionFr: 'Tapez "Je dors" en Hausa',
        correctAnswer: 'Ina barci'
      },
      {
        id: 'ha-v104',
        type: 'multiple-choice',
        question: 'How do you say "I eat" in Hausa?',
        questionFr: 'Comment dit-on "Je mange" en Hausa?',
        correctAnswer: 'Ina cin abinci',
        acceptedAnswers: ['Ina ci'],
        options: ['Ina cin abinci', 'Ina tashi', 'Ina barci', 'Ina tafiya aiki']
      },
      {
        id: 'ha-v105',
        type: 'multiple-choice',
        question: '"Ina ci" means:',
        questionFr: '"Ina ci" signifie:',
        correctAnswer: 'I eat',
        options: ['I eat', 'I wake up', 'I sleep', 'I go to work']
      },
      {
        id: 'ha-v106',
        type: 'type-answer',
        question: 'Type "I go to work" in Hausa',
        questionFr: 'Tapez "Je vais au travail" en Hausa',
        correctAnswer: 'Ina zuwa aiki',
        acceptedAnswers: ['Ina tafiya aiki']
      },
      {
        id: 'ha-v107',
        type: 'multiple-choice',
        question: 'How do you say "I study" in Hausa?',
        questionFr: 'Comment dit-on "J\'étudie" en Hausa?',
        correctAnswer: 'Ina koyo',
        options: ['Ina koyo', 'Ina tafiya aiki', 'Ina ci', 'Ina tashi']
      },
      {
        id: 'ha-v108',
        type: 'multiple-choice',
        question: 'What does "Ina koyo" mean?',
        questionFr: 'Que signifie "Ina koyo"?',
        correctAnswer: 'I study',
        options: ['I study', 'I go to work', 'I eat', 'I wake up']
      },
      {
        id: 'ha-v109',
        type: 'type-answer',
        question: 'Type "I play" in Hausa',
        questionFr: 'Tapez "Je joue" en Hausa',
        correctAnswer: 'Ina wasa'
      },
      {
        id: 'ha-v110',
        type: 'multiple-choice',
        question: 'How do you say "I cook" in Hausa?',
        questionFr: 'Comment dit-on "Je cuisine" en Hausa?',
        correctAnswer: 'Ina dafa abinci',
        options: ['Ina dafa abinci', 'Ina wasa', 'Ina koyo', 'Ina tafiya aiki']
      },
      {
        id: 'ha-v111',
        type: 'multiple-choice',
        question: '"Ina dafa abinci" means:',
        questionFr: '"Ina dafa abinci" signifie:',
        correctAnswer: 'I cook',
        options: ['I cook', 'I play', 'I study', 'I go to work']
      },
      {
        id: 'ha-v112',
        type: 'type-answer',
        question: 'Type "I clean" in Hausa',
        questionFr: 'Tapez "Je nettoie" en Hausa',
        correctAnswer: 'Ina tsaftace'
      },
      {
        id: 'ha-v113',
        type: 'multiple-choice',
        question: 'How do you say "I wash" in Hausa?',
        questionFr: 'Comment dit-on "Je lave" en Hausa?',
        correctAnswer: 'Ina wanki',
        options: ['Ina wanki', 'Ina tsaftace', 'Ina dafa', 'Ina wasa']
      },
      {
        id: 'ha-v114',
        type: 'multiple-choice',
        question: 'What does "Ina wanki" mean?',
        questionFr: 'Que signifie "Ina wanki"?',
        correctAnswer: 'I wash',
        options: ['I wash', 'I clean', 'I cook', 'I play']
      },
      {
        id: 'ha-v115',
        type: 'type-answer',
        question: 'Type "I read" in Hausa',
        questionFr: 'Tapez "Je lis" en Hausa',
        correctAnswer: 'Ina karatu'
      },
      {
        id: 'ha-v116',
        type: 'multiple-choice',
        question: 'How do you say "I write" in Hausa?',
        questionFr: 'Comment dit-on "J\'écris" en Hausa?',
        correctAnswer: 'Ina rubutu',
        options: ['Ina rubutu', 'Ina karatu', 'Ina wanke', 'Ina tsaftace']
      },
      {
        id: 'ha-v117',
        type: 'multiple-choice',
        question: 'What does "Ina rubutu" mean?',
        questionFr: 'Que signifie "Ina rubutu"?',
        correctAnswer: 'I write',
        options: ['I write', 'I read', 'I wash', 'I clean']
      },
      {
        id: 'ha-v118',
        type: 'type-answer',
        question: 'Type "I listen" in Hausa',
        questionFr: 'Tapez "J\'écoute" en Hausa',
        correctAnswer: 'Ina sauraro'
      },
      {
        id: 'ha-v119',
        type: 'multiple-choice',
        question: 'How do you say "I speak" in Hausa?',
        questionFr: 'Comment dit-on "Je parle" en Hausa?',
        correctAnswer: 'Ina magana',
        options: ['Ina magana', 'Ina sauraro', 'Ina rubutu', 'Ina karatu']
      },
      {
        id: 'ha-v120',
        type: 'multiple-choice',
        question: 'What does "Ina magana" mean?',
        questionFr: 'Que signifie "Ina magana"?',
        correctAnswer: 'I speak',
        options: ['I speak', 'I listen', 'I write', 'I read']
      }
    ]
  },

  // STAGE 2 - MISSION 7: MORE PHRASES (20 questions, 10 will be randomly selected)
  {
    id: 'ha-vocab-7',
    type: 'vocabulary',
    title: 'More Phrases',
    titleFr: 'Plus de phrases',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'ha-v121',
        type: 'multiple-choice',
        question: 'How do you say "I am hungry" in Hausa?',
        questionFr: 'Comment dit-on "J\'ai faim" en Hausa?',
        correctAnswer: 'Ina jin yunwa',
        options: ['Ina jin yunwa', 'Kishirwa tana ci ni', 'Barci yana ci ni', 'Zafi yana ci ni']
      },
      {
        id: 'ha-v122',
        type: 'multiple-choice',
        question: 'What does "Ina jin yunwa" mean?',
        questionFr: 'Que signifie "Ina jin yunwa"?',
        correctAnswer: 'I am hungry',
        options: ['I am hungry', 'I am thirsty', 'I am tired', 'I am hot']
      },
      {
        id: 'ha-v123',
        type: 'type-answer',
        question: 'Type "I am thirsty" in Hausa',
        questionFr: 'Tapez "J\'ai soif" en Hausa',
        correctAnswer: 'Ina jin ƙishirwa'
      },
      {
        id: 'ha-v124',
        type: 'multiple-choice',
        question: 'How do you say "I am tired" in Hausa?',
        questionFr: 'Comment dit-on "Je suis fatigué" en Hausa?',
        correctAnswer: 'Na gaji',
        options: ['Na gaji', 'Yunwa tana ci ni', 'Kishirwa tana ci ni', 'Zafi yana ci ni']
      },
      {
        id: 'ha-v125',
        type: 'multiple-choice',
        question: '"Na gaji" means:',
        questionFr: '"Na gaji" signifie:',
        correctAnswer: 'I am tired',
        options: ['I am tired', 'I am hungry', 'I am thirsty', 'I am hot']
      },
      {
        id: 'ha-v126',
        type: 'type-answer',
        question: 'Type "I am hot" in Hausa',
        questionFr: 'Tapez "J\'ai chaud" en Hausa',
        correctAnswer: 'Ina jin zafi'
      },
      {
        id: 'ha-v127',
        type: 'multiple-choice',
        question: 'How do you say "I am cold" in Hausa?',
        questionFr: 'Comment dit-on "J\'ai froid" en Hausa?',
        correctAnswer: 'Ina jin sanyi',
        options: ['Ina jin sanyi', 'Zafi yana ci ni', 'Gajiya tana ci ni', 'Yunwa tana ci ni']
      },
      {
        id: 'ha-v128',
        type: 'multiple-choice',
        question: 'What does "Ina jin sanyi" mean?',
        questionFr: 'Que signifie "Ina jin sanyi"?',
        correctAnswer: 'I am cold',
        options: ['I am cold', 'I am hot', 'I am tired', 'I am hungry']
      },
      {
        id: 'ha-v129',
        type: 'type-answer',
        question: 'Type "I am happy" in Hausa',
        questionFr: 'Tapez "Je suis heureux" en Hausa',
        correctAnswer: 'Ina farin ciki'
      },
      {
        id: 'ha-v130',
        type: 'multiple-choice',
        question: 'How do you say "I am sad" in Hausa?',
        questionFr: 'Comment dit-on "Je suis triste" en Hausa?',
        correctAnswer: 'Ina bakin ciki',
        options: ['Ina bakin ciki', 'Ina farin ciki', 'Sanyi yana ci ni', 'Zafi yana ci ni']
      },
      {
        id: 'ha-v131',
        type: 'multiple-choice',
        question: '"Ina bakin ciki" means:',
        questionFr: '"Ina bakin ciki" signifie:',
        correctAnswer: 'I am sad',
        options: ['I am sad', 'I am happy', 'I am cold', 'I am hot']
      },
      {
        id: 'ha-v132',
        type: 'type-answer',
        question: 'Type "I am angry" in Hausa',
        questionFr: 'Tapez "Je suis en colère" en Hausa',
        correctAnswer: 'Ina fushi'
      },
      {
        id: 'ha-v133',
        type: 'multiple-choice',
        question: 'How do you say "I am sick" in Hausa?',
        questionFr: 'Comment dit-on "Je suis malade" en Hausa?',
        correctAnswer: 'Ina rashin lafiya',
        options: ['Ina rashin lafiya', 'Ina fushi', 'Ina bakin ciki', 'Ina farin ciki']
      },
      {
        id: 'ha-v134',
        type: 'multiple-choice',
        question: 'What does "Ina rashin lafiya" mean?',
        questionFr: 'Que signifie "Ina rashin lafiya"?',
        correctAnswer: 'I am sick',
        options: ['I am sick', 'I am angry', 'I am sad', 'I am happy']
      },
      {
        id: 'ha-v135',
        type: 'type-answer',
        question: 'Type "I am well" in Hausa',
        questionFr: 'Tapez "Je vais bien" en Hausa',
        correctAnswer: 'Lafiya lau'
      },
      {
        id: 'ha-v136',
        type: 'multiple-choice',
        question: 'How do you say "I am busy" in Hausa?',
        questionFr: 'Comment dit-on "Je suis occupé" en Hausa?',
        correctAnswer: 'Ina aiki',
        options: ['Ina aiki', 'Lafiya lau', 'Ina rashin lafiya', 'Ina fushi']
      },
      {
        id: 'ha-v137',
        type: 'multiple-choice',
        question: 'What does "Ina aiki" mean?',
        questionFr: 'Que signifie "Ina aiki"?',
        correctAnswer: 'I am busy',
        options: ['I am busy', 'I am well', 'I am sick', 'I am angry']
      },
      {
        id: 'ha-v138',
        type: 'type-answer',
        question: 'Type "I am free" in Hausa',
        questionFr: 'Tapez "Je suis libre" en Hausa',
        correctAnswer: 'Ba ni da aiki'
      },
      {
        id: 'ha-v139',
        type: 'multiple-choice',
        question: 'How do you say "I am ready" in Hausa?',
        questionFr: 'Comment dit-on "Je suis prêt" en Hausa?',
        correctAnswer: 'Na shirya',
        options: ['Na shirya', 'Ba ni da aiki', 'Ina aiki', 'Lafiya lau']
      },
      {
        id: 'ha-v140',
        type: 'multiple-choice',
        question: 'What does "Na shirya" mean?',
        questionFr: 'Que signifie "Na shirya"?',
        correctAnswer: 'I am ready',
        options: ['I am ready', 'I am free', 'I am busy', 'I am well']
      }
    ]
  },

  // ─── STAGE 2: POLITE & FORMAL SPEECH ────────────────────────────────────────

  // Stage 2, Unit 1: Please & Thank You

  // Stage 2, Unit 2: Apologies & Forgiveness

  // Stage 2, Unit 3: Yes, No & Agreement
  {
    id: 'ha-s2-3',
    type: 'vocabulary',
    title: 'Yes, No & Agreement',
    titleFr: 'Oui, non et accord',
    xpReward: 10,
    exercises: [
      { id: 'ha-s2-3-1', type: 'multiple-choice', question: 'How do you say "Yes" in Hausa?', questionFr: 'Comment dit-on "Oui" en Hausa?', correctAnswer: 'Ee', options: ['Ee', 'A\'a', 'Daidai', 'Watakila'] },
      { id: 'ha-s2-3-2', type: 'multiple-choice', question: 'What does "A\'a" mean?', questionFr: 'Que signifie "A\'a"?', correctAnswer: 'No', options: ['No', 'Yes', 'Maybe', 'Correct'] },
      { id: 'ha-s2-3-3', type: 'type-answer', question: 'Type "Yes" in Hausa', questionFr: 'Tapez "Oui" en Hausa', correctAnswer: 'Ee' },
      { id: 'ha-s2-3-4', type: 'multiple-choice', question: 'What does "Daidai" mean?', questionFr: 'Que signifie "Daidai"?', correctAnswer: 'Correct / Right', options: ['Correct / Right', 'Yes', 'No', 'Maybe'] },
      { id: 'ha-s2-3-5', type: 'multiple-choice', question: 'How do you say "Of course" in Hausa?', questionFr: 'Comment dit-on "Bien sûr" en Hausa?', correctAnswer: 'Tabbas', options: ['Tabbas', 'Ee', 'A\'a', 'Daidai'] },
      { id: 'ha-s2-3-6', type: 'type-answer', question: 'Type "No" in Hausa', questionFr: 'Tapez "Non" en Hausa', correctAnswer: 'A\'a' },
      { id: 'ha-s2-3-7', type: 'multiple-choice', question: 'What does "Watakila" mean?', questionFr: 'Que signifie "Watakila"?', correctAnswer: 'Maybe / Perhaps', options: ['Maybe / Perhaps', 'Yes', 'No', 'Of course'] },
      { id: 'ha-s2-3-8', type: 'multiple-choice', question: 'How do you say "I agree" in Hausa?', questionFr: 'Comment dit-on "Je suis d\'accord" en Hausa?', correctAnswer: 'Na yarda', options: ['Na yarda', 'Daidai', 'Ee', 'Tabbas'] },
      { id: 'ha-s2-3-9', type: 'type-answer', question: 'Type "Correct" in Hausa', questionFr: 'Tapez "Correct" en Hausa', correctAnswer: 'Daidai' },
      { id: 'ha-s2-3-10', type: 'multiple-choice', question: '"Tabbas" means:', questionFr: '"Tabbas" signifie:', correctAnswer: 'Of course / Certainly', options: ['Of course / Certainly', 'Maybe', 'No', 'Correct'] },
      { id: 'ha-s2-3-11', type: 'multiple-choice', question: 'How do you say "Maybe" in Hausa?', questionFr: 'Comment dit-on "Peut-être" en Hausa?', correctAnswer: 'Watakila', options: ['Watakila', 'Tabbas', 'Ee', 'Daidai'] },
      { id: 'ha-s2-3-12', type: 'type-answer', question: 'Type "Of course" in Hausa', questionFr: 'Tapez "Bien sûr" en Hausa', correctAnswer: 'Tabbas' },
      { id: 'ha-s2-3-13', type: 'multiple-choice', question: '"Na yarda" means:', questionFr: '"Na yarda" signifie:', correctAnswer: 'I agree', options: ['I agree', 'I understand', 'I need', 'I want'] },
      { id: 'ha-s2-3-14', type: 'multiple-choice', question: 'Which word means "Correct"?', questionFr: 'Quel mot signifie "Correct"?', correctAnswer: 'Daidai', options: ['Daidai', 'Ee', 'Tabbas', 'Watakila'] },
      { id: 'ha-s2-3-15', type: 'type-answer', question: 'Type "Maybe" in Hausa', questionFr: 'Tapez "Peut-être" en Hausa', correctAnswer: 'Watakila' },
      { id: 'ha-s2-3-16', type: 'multiple-choice', question: 'How do you express agreement in Hausa?', questionFr: 'Comment exprimer son accord en Hausa?', correctAnswer: 'Na yarda', options: ['Na yarda', 'A\'a', 'Watakila', 'Yi haƙuri'] },
      { id: 'ha-s2-3-17', type: 'type-answer', question: 'Type "I agree" in Hausa', questionFr: 'Tapez "Je suis d\'accord" en Hausa', correctAnswer: 'Na yarda' },
      { id: 'ha-s2-3-18', type: 'multiple-choice', question: '"A\'a" is the Hausa word for:', questionFr: '"A\'a" est le mot Hausa pour:', correctAnswer: 'No', options: ['No', 'Yes', 'Correct', 'Maybe'] },
      { id: 'ha-s2-3-19', type: 'type-answer', question: 'Type "Yes / That\'s right" in Hausa', questionFr: 'Tapez "Oui / C\'est exact" en Hausa', correctAnswer: 'Ee' },
      { id: 'ha-s2-3-20', type: 'multiple-choice', question: 'To confirm something is correct you say:', questionFr: 'Pour confirmer que quelque chose est correct on dit:', correctAnswer: 'Daidai', options: ['Daidai', 'Watakila', 'A\'a', 'Gafara'] }
    ]
  },

  // Stage 2, Unit 4: Welcome & Hospitality

  // Stage 2, Unit 5: Making Polite Requests

  // Stage 2, Unit 6: Compliments & Encouragement
  {
    id: 'ha-s2-6',
    type: 'vocabulary',
    title: 'Compliments & Encouragement',
    titleFr: 'Compliments et encouragement',
    xpReward: 10,
    exercises: [
      { id: 'ha-s2-6-1', type: 'multiple-choice', question: 'How do you say "Nice / Good" in Hausa?', questionFr: 'Comment dit-on "Bien / Bon" en Hausa?', correctAnswer: 'Da kyau', options: ['Da kyau', 'Madalla', 'Kyau sosai', 'Ina murna'] },
      { id: 'ha-s2-6-2', type: 'multiple-choice', question: 'What does "Madalla" mean?', questionFr: 'Que signifie "Madalla"?', correctAnswer: 'Well done / Excellent', options: ['Well done / Excellent', 'Thank you', 'Please', 'Good'] },
      { id: 'ha-s2-6-3', type: 'type-answer', question: 'Type "Well done" in Hausa', questionFr: 'Tapez "Bravo" en Hausa', correctAnswer: 'Madalla' },
      { id: 'ha-s2-6-4', type: 'multiple-choice', question: 'How do you say "Very good" in Hausa?', questionFr: 'Comment dit-on "Très bien" en Hausa?', correctAnswer: 'Da kyau sosai', options: ['Da kyau sosai', 'Da kyau', 'Madalla', 'Ina murna'] },
      { id: 'ha-s2-6-5', type: 'multiple-choice', question: 'What does "Kyakkyawa" mean?', questionFr: 'Que signifie "Kyakkyawa"?', correctAnswer: 'Beautiful (person)', options: ['Beautiful (person)', 'Well done', 'Excellent', 'Good'] },
      { id: 'ha-s2-6-6', type: 'type-answer', question: 'Type "You did well" in Hausa', questionFr: 'Tapez "Tu as bien fait" en Hausa', correctAnswer: 'Ka yi ƙoƙari' },
      { id: 'ha-s2-6-7', type: 'multiple-choice', question: '"Madalla" is used to express:', questionFr: '"Madalla" est utilisé pour exprimer:', correctAnswer: 'Praise / Excellent work', options: ['Praise / Excellent work', 'Gratitude', 'Apology', 'Greeting'] },
      { id: 'ha-s2-6-8', type: 'multiple-choice', question: 'How do you say "You are smart"?', questionFr: 'Comment dit-on "Tu es intelligent(e)"?', correctAnswer: 'Kana da wayo', options: ['Kana da wayo', 'Ka yi kyau', 'Da kyau', 'Madalla'] },
      { id: 'ha-s2-6-9', type: 'type-answer', question: 'Type "Very good" in Hausa', questionFr: 'Tapez "Très bien" en Hausa', correctAnswer: 'Da kyau sosai' },
      { id: 'ha-s2-6-10', type: 'multiple-choice', question: '"Kana da wayo" means:', questionFr: '"Kana da wayo" signifie:', correctAnswer: 'You are smart / clever', options: ['You are smart / clever', 'You did well', 'You are beautiful', 'You are good'] },
      { id: 'ha-s2-6-11', type: 'multiple-choice', question: 'How do you compliment something as "nice"?', questionFr: 'Comment complimenter quelque chose de "bien"?', correctAnswer: 'Da kyau', options: ['Da kyau', 'Madalla', 'Ina murna', 'Kyakkyawa'] },
      { id: 'ha-s2-6-12', type: 'type-answer', question: 'Type "Beautiful" (person) in Hausa', questionFr: 'Tapez "Beau / Belle" (personne) en Hausa', correctAnswer: 'Kyakkyawa' },
      { id: 'ha-s2-6-13', type: 'multiple-choice', question: '"Ina murna" means:', questionFr: '"Ina murna" signifie:', correctAnswer: 'I am happy / pleased', options: ['I am happy / pleased', 'I am sad', 'I am tired', 'I am ready'] },
      { id: 'ha-s2-6-14', type: 'multiple-choice', question: 'How do you say "I am happy"?', questionFr: 'Comment dit-on "Je suis heureux"?', correctAnswer: 'Ina murna', options: ['Ina murna', 'Da kyau', 'Madalla', 'Kana da wayo'] },
      { id: 'ha-s2-6-15', type: 'type-answer', question: 'Type "I am happy" in Hausa', questionFr: 'Tapez "Je suis heureux" en Hausa', correctAnswer: 'Ina murna' },
      { id: 'ha-s2-6-16', type: 'multiple-choice', question: 'How do you say "Excellent"?', questionFr: 'Comment dit-on "Excellent"?', correctAnswer: 'Madalla', options: ['Madalla', 'Da kyau', 'Kyau sosai', 'Ina murna'] },
      { id: 'ha-s2-6-17', type: 'type-answer', question: 'Type "Good / Nice" in Hausa', questionFr: 'Tapez "Bon / Bien" en Hausa', correctAnswer: 'Da kyau' },
      { id: 'ha-s2-6-18', type: 'multiple-choice', question: '"Ka yi ƙoƙari" means:', questionFr: '"Ka yi ƙoƙari" signifie:', correctAnswer: 'You did well', options: ['You did well', 'You are smart', 'You are beautiful', 'You are happy'] },
      { id: 'ha-s2-6-19', type: 'type-answer', question: 'Type "You are smart" in Hausa', questionFr: 'Tapez "Tu es intelligent(e)" en Hausa', correctAnswer: 'Kana da wayo' },
      { id: 'ha-s2-6-20', type: 'multiple-choice', question: 'Which phrase means "You are smart / clever"?', questionFr: 'Quelle expression signifie "Tu es intelligent / habile"?', correctAnswer: 'Kana da wayo', options: ['Kana da wayo', 'Ka yi kyau', 'Madalla', 'Da kyau'] }
    ]
  },

  // Stage 2, Unit 7: Polite Speech Review
];
