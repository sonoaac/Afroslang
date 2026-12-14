import { Lesson } from '../../types';

export const twiLessons: Lesson[] = [
  // >>> new course (art/lessons/twi_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/twi_stage1.py)
  {
    "id": "tw-lesson-1",
    "stageId": "twi-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Maakye! Meet Kwabena and Ama",
    "titleFr": "Maakye ! Rencontre Kwabena et Ama",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-l1-q1",
        "type": "multiple-choice",
        "question": "Kwabena waves at you across the square. What is he saying?",
        "questionFr": "Kwabena te fait signe de l'autre côté de la place. Que dit-il ?",
        "correctAnswer": "Good morning",
        "options": [
          "Good morning",
          "Goodbye",
          "Thank you",
          "Please"
        ],
        "correctAnswerFr": "Bonjour (le matin)",
        "optionsFr": [
          "Bonjour (le matin)",
          "Au revoir",
          "Merci",
          "S'il te plaît"
        ],
        "explain": "\"Maakye!\" = good morning. You are his age, so you answer \"Yaa nua!\"",
        "explainFr": "« Maakye ! » = bonjour. Tu as son âge, alors tu réponds « Yaa nua ! »",
        "talk": {
          "who": "ugo",
          "line": "Maakye!",
          "wave": true,
          "reply": "Yaa nua!"
        }
      },
      {
        "id": "tw-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"Maakye\" mean?",
        "questionFr": "Que veut dire « Maakye » ?",
        "correctAnswer": "Good morning",
        "options": [
          "Name",
          "Good morning",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Bonjour (le matin)",
        "optionsFr": [
          "Nom",
          "Bonjour (le matin)",
          "Comment ça va ?",
          "Je vais bien"
        ],
        "explain": "\"Maakye\" = good morning. Twi greets by the time of day.",
        "explainFr": "« Maakye » = bonjour le matin. Le twi salue selon le moment de la journée."
      },
      {
        "id": "tw-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"Yaa nua\" mean?",
        "questionFr": "Que veut dire « Yaa nua » ?",
        "correctAnswer": "Hello back, my age-mate",
        "options": [
          "Name",
          "How are you?",
          "I am fine",
          "Hello back, my age-mate"
        ],
        "correctAnswerFr": "Bonjour à toi, mon égal",
        "optionsFr": [
          "Nom",
          "Comment ça va ?",
          "Je vais bien",
          "Bonjour à toi, mon égal"
        ],
        "explain": "\"Yaa nua\" = the answer to a greeting from someone your age (nua = brother, sister).",
        "explainFr": "« Yaa nua » = la réponse à une salutation de quelqu'un de ton âge (nua = frère, sœur)."
      },
      {
        "id": "tw-l1-q4",
        "type": "multiple-choice",
        "question": "Ama asks you something. What does she want to know?",
        "questionFr": "Ama te demande quelque chose. Que veut-elle savoir ?",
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
        "explain": "\"Wo ho te sɛn?\" = how are you?",
        "explainFr": "« Wo ho te sɛn ? » = comment vas-tu ?",
        "talk": {
          "who": "ada",
          "line": "Wo ho te sɛn?",
          "reply": "Me ho yɛ!"
        }
      },
      {
        "id": "tw-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"Wo ho te sɛn?\" mean?",
        "questionFr": "Que veut dire « Wo ho te sɛn? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "What is your name?",
          "I am fine",
          "Thank you",
          "How are you?"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Je vais bien",
          "Merci",
          "Comment ça va ?"
        ],
        "explain": "\"Wo ho te sɛn?\" = how is your body, how are you?",
        "explainFr": "« Wo ho te sɛn ? » = comment est ton corps, comment vas-tu ?"
      },
      {
        "id": "tw-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"Me ho yɛ\" mean?",
        "questionFr": "Que veut dire « Me ho yɛ » ?",
        "correctAnswer": "I am fine",
        "options": [
          "What is your name?",
          "I am fine",
          "Hello back, my age-mate",
          "Name"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Je vais bien",
          "Bonjour à toi, mon égal",
          "Nom"
        ],
        "explain": "\"Me ho yɛ\" = I am fine (my body is good): the answer to Wo ho te sɛn?",
        "explainFr": "« Me ho yɛ » = je vais bien : la réponse à Wo ho te sɛn ?"
      },
      {
        "id": "tw-l1-q7",
        "type": "type-answer",
        "question": "Answer Ama: tell her you are fine.",
        "questionFr": "Réponds à Ama : dis-lui que tu vas bien.",
        "correctAnswer": "Me ho yɛ",
        "explain": "\"Me ho yɛ\" = I am fine. You can add \"na wo nso ɛ?\" = and you?",
        "explainFr": "« Me ho yɛ » = je vais bien. Tu peux ajouter « na wo nso ɛ ? » = et toi ?"
      },
      {
        "id": "tw-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"Din\" mean?",
        "questionFr": "Que veut dire « Din » ?",
        "correctAnswer": "Name",
        "options": [
          "Name",
          "What is your name?",
          "Thank you",
          "Good morning"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Nom",
          "Comment tu t'appelles ?",
          "Merci",
          "Bonjour (le matin)"
        ],
        "explain": "\"Din\" = Name.",
        "explainFr": "« Din » = Nom."
      },
      {
        "id": "tw-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"Wo din de sɛn?\" mean?",
        "questionFr": "Que veut dire « Wo din de sɛn? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "What is your name?",
          "I am fine",
          "How are you?",
          "Hello back, my age-mate"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Je vais bien",
          "Comment ça va ?",
          "Bonjour à toi, mon égal"
        ],
        "explain": "\"Wo din\" = your name, \"de sɛn\" = is called what.",
        "explainFr": "« Wo din » = ton nom, « de sɛn » = s'appelle comment."
      },
      {
        "id": "tw-l1-q10",
        "type": "multiple-choice",
        "question": "What does Kwabena ask you?",
        "questionFr": "Que te demande Kwabena ?",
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
          "line": "Wo din de sɛn?"
        }
      },
      {
        "id": "tw-l1-q11",
        "type": "type-answer",
        "question": "Answer Kwabena with YOUR name: \"Me din de …\"",
        "questionFr": "Réponds à Kwabena avec TON prénom : « Me din de … »",
        "correctAnswer": "Me din de …",
        "explain": "Me din de … = My name is … (me = my, din = name, de = is called)",
        "explainFr": "Me din de … = Je m'appelle … (me = mon, din = nom, de = s'appelle)",
        "acceptPrefix": "Me din de",
        "talk": {
          "who": "ugo",
          "line": "Wo din de sɛn?",
          "reply": "Akwaaba, {name}!"
        }
      },
      {
        "id": "tw-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"Medaase\" mean?",
        "questionFr": "Que veut dire « Medaase » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Hello back, my age-mate",
          "Thank you",
          "Name",
          "Good morning"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Bonjour à toi, mon égal",
          "Merci",
          "Nom",
          "Bonjour (le matin)"
        ],
        "explain": "\"Medaase\" = thank you; \"Medaase pii\" = thank you very much.",
        "explainFr": "« Medaase » = merci ; « Medaase pii » = merci beaucoup."
      },
      {
        "id": "tw-l1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Hello back, my age-mate\" in Twi?",
        "questionFr": "Comment dit-on « Bonjour à toi, mon égal » en twi ?",
        "correctAnswer": "Yaa nua",
        "options": [
          "Medaase",
          "Maakye",
          "Yaa nua",
          "Wo ho te sɛn?"
        ],
        "explain": "\"Yaa nua\" = the answer to a greeting from someone your age (nua = brother, sister).",
        "explainFr": "« Yaa nua » = la réponse à une salutation de quelqu'un de ton âge (nua = frère, sœur)."
      },
      {
        "id": "tw-l1-q14",
        "type": "multiple-choice",
        "question": "What is Ama telling you?",
        "questionFr": "Que te dit Ama ?",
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
        "explain": "\"Me din de Ama\" = my name is Ama. (Ama = a girl born on Saturday.)",
        "explainFr": "« Me din de Ama » = je m'appelle Ama. (Ama = une fille née un samedi.)",
        "talk": {
          "who": "ada",
          "line": "Me din de Ama."
        }
      },
      {
        "id": "tw-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Twi?",
        "questionFr": "Comment dit-on « Je vais bien » en twi ?",
        "correctAnswer": "Me ho yɛ",
        "options": [
          "Din",
          "Yaa nua",
          "Me ho yɛ",
          "Wo ho te sɛn?"
        ],
        "explain": "\"Me ho yɛ\" = I am fine (my body is good): the answer to Wo ho te sɛn?",
        "explainFr": "« Me ho yɛ » = je vais bien : la réponse à Wo ho te sɛn ?"
      },
      {
        "id": "tw-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Twi?",
        "questionFr": "Comment dit-on « Comment ça va ? » en twi ?",
        "correctAnswer": "Wo ho te sɛn?",
        "options": [
          "Yaa nua",
          "Medaase",
          "Wo ho te sɛn?",
          "Wo din de sɛn?"
        ],
        "explain": "\"Wo ho te sɛn?\" = how is your body, how are you?",
        "explainFr": "« Wo ho te sɛn ? » = comment est ton corps, comment vas-tu ?"
      },
      {
        "id": "tw-l1-q17",
        "type": "multiple-choice",
        "question": "In \"me din\", which word means \"my\"?",
        "questionFr": "Dans « me din », quel mot veut dire « mon » ?",
        "correctAnswer": "me",
        "options": [
          "me",
          "din",
          "wo",
          "de"
        ],
        "explain": "\"Me\" = my, \"wo\" = your, \"din\" = name: in Twi \"my\" comes BEFORE the thing, like English.",
        "explainFr": "« Me » = mon, « wo » = ton, « din » = nom : en twi, « mon » vient AVANT la chose."
      },
      {
        "id": "tw-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning\" in Twi?",
        "questionFr": "Comment dit-on « Bonjour (le matin) » en twi ?",
        "correctAnswer": "Maakye",
        "options": [
          "Wo ho te sɛn?",
          "Maakye",
          "Me ho yɛ",
          "Yaa nua"
        ],
        "explain": "\"Maakye\" = good morning. Twi greets by the time of day.",
        "explainFr": "« Maakye » = bonjour le matin. Le twi salue selon le moment de la journée."
      },
      {
        "id": "tw-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Twi?",
        "questionFr": "Comment dit-on « Nom » en twi ?",
        "correctAnswer": "Din",
        "options": [
          "Medaase",
          "Wo din de sɛn?",
          "Din",
          "Me ho yɛ"
        ],
        "explain": "\"Din\" = Name.",
        "explainFr": "« Din » = Nom."
      },
      {
        "id": "tw-l1-q20",
        "type": "multiple-choice",
        "question": "Ama gives you an orange. What do you say?",
        "questionFr": "Ama te donne une orange. Que dis-tu ?",
        "correctAnswer": "Medaase",
        "options": [
          "Medaase",
          "Maakye",
          "Me ho yɛ",
          "Yaa nua"
        ],
        "talk": {
          "who": "ada",
          "line": "Gye!",
          "reply": "Medaase!"
        }
      }
    ]
  },
  {
    "id": "tw-lesson-2",
    "stageId": "twi-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ama's room: open, close, light",
    "titleFr": "La chambre d'Ama : ouvrir, fermer, allumer",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"Ɔpon\" mean?",
        "questionFr": "Que veut dire « Ɔpon » ?",
        "correctAnswer": "Door",
        "options": [
          "Close the door",
          "Door",
          "Room, house",
          "Open"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Ferme la porte",
          "Porte",
          "Chambre, maison",
          "Ouvrir"
        ],
        "explain": "\"Ɔpon\" = Door.",
        "explainFr": "« Ɔpon » = Porte."
      },
      {
        "id": "tw-l2-q2",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Mepa wo kyɛw, to ɔpon no mu\" = please, close the door.",
        "explainFr": "« Mepa wo kyɛw, to ɔpon no mu » = ferme la porte, s'il te plaît.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Mepa wo kyɛw, to ɔpon no mu."
        }
      },
      {
        "id": "tw-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"Kanea\" mean?",
        "questionFr": "Que veut dire « Kanea » ?",
        "correctAnswer": "Lamp, light",
        "options": [
          "Room, house",
          "Close the door",
          "Put out",
          "Lamp, light"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "Chambre, maison",
          "Ferme la porte",
          "Éteindre",
          "Lampe"
        ],
        "explain": "\"Kanea\" = Lamp, light.",
        "explainFr": "« Kanea » = Lampe."
      },
      {
        "id": "tw-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"Dan\" mean?",
        "questionFr": "Que veut dire « Dan » ?",
        "correctAnswer": "Room, house",
        "options": [
          "Put out",
          "Room, house",
          "Open",
          "Lamp, light"
        ],
        "correctAnswerFr": "Chambre, maison",
        "optionsFr": [
          "Éteindre",
          "Chambre, maison",
          "Ouvrir",
          "Lampe"
        ],
        "explain": "\"Dan\" = Room, house.",
        "explainFr": "« Dan » = Chambre, maison."
      },
      {
        "id": "tw-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"Bue\" mean?",
        "questionFr": "Que veut dire « Bue » ?",
        "correctAnswer": "Open",
        "options": [
          "Room, house",
          "Close the door",
          "Light (a lamp)",
          "Open"
        ],
        "correctAnswerFr": "Ouvrir",
        "optionsFr": [
          "Chambre, maison",
          "Ferme la porte",
          "Allumer",
          "Ouvrir"
        ],
        "explain": "\"Bue\" = Open.",
        "explainFr": "« Bue » = Ouvrir."
      },
      {
        "id": "tw-l2-q6",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Dum kanea no\" = put out the lamp.",
        "explainFr": "« Dum kanea no » = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Dum kanea no."
        }
      },
      {
        "id": "tw-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"To ɔpon no mu\" mean?",
        "questionFr": "Que veut dire « To ɔpon no mu » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Close the door",
          "Light (a lamp)",
          "Please",
          "Room, house"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "Ferme la porte",
          "Allumer",
          "S'il te plaît",
          "Chambre, maison"
        ],
        "explain": "\"To ... mu\" = close: \"to ɔpon no mu\" = close the door (no = the).",
        "explainFr": "« To ... mu » = fermer : « to ɔpon no mu » = ferme la porte (no = le, la)."
      },
      {
        "id": "tw-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"Sɔ\" mean?",
        "questionFr": "Que veut dire « Sɔ » ?",
        "correctAnswer": "Light (a lamp)",
        "options": [
          "Please",
          "Put out",
          "Lamp, light",
          "Light (a lamp)"
        ],
        "correctAnswerFr": "Allumer",
        "optionsFr": [
          "S'il te plaît",
          "Éteindre",
          "Lampe",
          "Allumer"
        ],
        "explain": "\"Sɔ\" = Light (a lamp).",
        "explainFr": "« Sɔ » = Allumer."
      },
      {
        "id": "tw-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"Dum\" mean?",
        "questionFr": "Que veut dire « Dum » ?",
        "correctAnswer": "Put out",
        "options": [
          "Lamp, light",
          "Open",
          "Light (a lamp)",
          "Put out"
        ],
        "correctAnswerFr": "Éteindre",
        "optionsFr": [
          "Lampe",
          "Ouvrir",
          "Allumer",
          "Éteindre"
        ],
        "explain": "\"Dum\" = Put out.",
        "explainFr": "« Dum » = Éteindre."
      },
      {
        "id": "tw-l2-q10",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Bue ɔpon no\" = open the door.",
        "explainFr": "« Bue ɔpon no » = ouvre la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Mepa wo kyɛw, bue ɔpon no."
        }
      },
      {
        "id": "tw-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"Mepa wo kyɛw\" mean?",
        "questionFr": "Que veut dire « Mepa wo kyɛw » ?",
        "correctAnswer": "Please",
        "options": [
          "Open",
          "Lamp, light",
          "Door",
          "Please"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "Ouvrir",
          "Lampe",
          "Porte",
          "S'il te plaît"
        ],
        "explain": "\"Mepa wo kyɛw\" = please, literally \"I beg you\".",
        "explainFr": "« Mepa wo kyɛw » = s'il te plaît, mot à mot « je te prie »."
      },
      {
        "id": "tw-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp, light\" in Twi?",
        "questionFr": "Comment dit-on « Lampe » en twi ?",
        "correctAnswer": "Kanea",
        "options": [
          "To ɔpon no mu",
          "Mepa wo kyɛw",
          "Dum",
          "Kanea"
        ],
        "explain": "\"Kanea\" = Lamp, light.",
        "explainFr": "« Kanea » = Lampe."
      },
      {
        "id": "tw-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Twi?",
        "questionFr": "Comment dit-on « Porte » en twi ?",
        "correctAnswer": "Ɔpon",
        "options": [
          "Ɔpon",
          "Dan",
          "Bue",
          "Mepa wo kyɛw"
        ],
        "explain": "\"Ɔpon\" = Door.",
        "explainFr": "« Ɔpon » = Porte."
      },
      {
        "id": "tw-l2-q14",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Sɔ kanea no\" = light the lamp.",
        "explainFr": "« Sɔ kanea no » = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Sɔ kanea no."
        }
      },
      {
        "id": "tw-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Light (a lamp)\" in Twi?",
        "questionFr": "Comment dit-on « Allumer » en twi ?",
        "correctAnswer": "Sɔ",
        "options": [
          "Sɔ",
          "Kanea",
          "Dan",
          "To ɔpon no mu"
        ],
        "explain": "\"Sɔ\" = Light (a lamp).",
        "explainFr": "« Sɔ » = Allumer."
      },
      {
        "id": "tw-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Twi?",
        "questionFr": "Comment dit-on « Ouvrir » en twi ?",
        "correctAnswer": "Bue",
        "options": [
          "Sɔ",
          "To ɔpon no mu",
          "Bue",
          "Kanea"
        ],
        "explain": "\"Bue\" = Open.",
        "explainFr": "« Bue » = Ouvrir."
      },
      {
        "id": "tw-l2-q17",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "The plain command: \"To ɔpon no mu!\" = close the door! \"Mepa wo kyɛw\" makes it polite.",
        "explainFr": "L'ordre simple : « To ɔpon no mu ! » = ferme la porte ! « Mepa wo kyɛw » le rend poli.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "To ɔpon no mu."
        }
      },
      {
        "id": "tw-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Room, house\" in Twi?",
        "questionFr": "Comment dit-on « Chambre, maison » en twi ?",
        "correctAnswer": "Dan",
        "options": [
          "Dan",
          "Mepa wo kyɛw",
          "Dum",
          "Kanea"
        ],
        "explain": "\"Dan\" = Room, house.",
        "explainFr": "« Dan » = Chambre, maison."
      },
      {
        "id": "tw-l2-q19",
        "type": "multiple-choice",
        "question": "Ama says \"Medaase!\" after you help her. What do you answer?",
        "questionFr": "Ama dit « Medaase ! » après ton aide. Que réponds-tu ?",
        "correctAnswer": "Ɛnnyɛ hwee",
        "options": [
          "Ɛnnyɛ hwee",
          "Maakye",
          "Wo ho te sɛn",
          "Dum"
        ],
        "explain": "\"Ɛnnyɛ hwee\" = it is nothing: a friendly answer to thank you.",
        "explainFr": "« Ɛnnyɛ hwee » = ce n'est rien : une réponse amicale à merci.",
        "talk": {
          "who": "ada",
          "line": "Medaase!",
          "reply": "Ɛnnyɛ hwee!"
        }
      },
      {
        "id": "tw-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Twi?",
        "questionFr": "Comment dit-on « Ferme la porte » en twi ?",
        "correctAnswer": "To ɔpon no mu",
        "options": [
          "Dan",
          "Bue",
          "To ɔpon no mu",
          "Kanea"
        ],
        "explain": "\"To ... mu\" = close: \"to ɔpon no mu\" = close the door (no = the).",
        "explainFr": "« To ... mu » = fermer : « to ɔpon no mu » = ferme la porte (no = le, la)."
      }
    ]
  },
  {
    "id": "tw-lesson-3",
    "stageId": "twi-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Nnyegyeɛ: the sounds of Twi, ɛ and ɔ",
    "titleFr": "Nnyegyeɛ : les sons du twi, ɛ et ɔ",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-l3-q1",
        "type": "multiple-choice",
        "question": "Twi has two letters English does not have. Which one is a Twi letter?",
        "questionFr": "Le twi a deux lettres que l'anglais n'a pas. Laquelle est une lettre twi ?",
        "correctAnswer": "ɛ",
        "options": [
          "ɛ",
          "q",
          "x",
          "ç"
        ],
        "explain": "ɛ = the \"e\" in \"bed\" (ɛyɛ), ɔ = the \"aw\" in \"law\" (kɔ). Seven vowels: a e ɛ i o ɔ u.",
        "explainFr": "ɛ = le « è » (ɛyɛ), ɔ = le « o » ouvert (kɔ). Sept voyelles : a e ɛ i o ɔ u."
      },
      {
        "id": "tw-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ » ?",
        "correctAnswer": "It is good",
        "options": [
          "I understand",
          "It is good",
          "Stop",
          "Go"
        ],
        "correctAnswerFr": "C'est bien",
        "optionsFr": [
          "Je comprends",
          "C'est bien",
          "Arrête",
          "Va"
        ],
        "explain": "\"ɛ\" sounds like the \"e\" in \"bed\": Ɛ-YƐ.",
        "explainFr": "« ɛ » se dit comme le « è » de « mère »."
      },
      {
        "id": "tw-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"Kɔ\" mean?",
        "questionFr": "Que veut dire « Kɔ » ?",
        "correctAnswer": "Go",
        "options": [
          "It is good",
          "Water",
          "Go",
          "Slowly"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "C'est bien",
          "Eau",
          "Va",
          "Doucement"
        ],
        "explain": "\"ɔ\" sounds like the \"aw\" in \"law\": kɔ.",
        "explainFr": "« ɔ » se dit comme le « o » de « porte »."
      },
      {
        "id": "tw-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"Nsuo\" mean?",
        "questionFr": "Que veut dire « Nsuo » ?",
        "correctAnswer": "Water",
        "options": [
          "Say it again",
          "Slowly",
          "Water",
          "Go"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Répète",
          "Doucement",
          "Eau",
          "Va"
        ],
        "explain": "\"Nsuo\" = Water.",
        "explainFr": "« Nsuo » = Eau."
      },
      {
        "id": "tw-l3-q5",
        "type": "multiple-choice",
        "question": "Twi has tones. What does that mean?",
        "questionFr": "Le twi a des tons. Que veut dire cela ?",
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
        "explain": "High and low pitch matter, but normal spelling does not mark them: listen to people and copy.",
        "explainFr": "La voix haute ou basse compte, mais l'écriture ne la marque pas : écoute et imite."
      },
      {
        "id": "tw-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"Gyae\" mean?",
        "questionFr": "Que veut dire « Gyae » ?",
        "correctAnswer": "Stop",
        "options": [
          "It is good",
          "Stop",
          "Say it again",
          "Go"
        ],
        "correctAnswerFr": "Arrête",
        "optionsFr": [
          "C'est bien",
          "Arrête",
          "Répète",
          "Va"
        ],
        "explain": "\"gy\" sounds like a soft \"j\": JAY.",
        "explainFr": "« gy » se dit comme un « dj » doux."
      },
      {
        "id": "tw-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"Mete aseɛ\" mean?",
        "questionFr": "Que veut dire « Mete aseɛ » ?",
        "correctAnswer": "I understand",
        "options": [
          "Slowly",
          "Go",
          "Stop",
          "I understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Doucement",
          "Va",
          "Arrête",
          "Je comprends"
        ],
        "explain": "\"Mete aseɛ\" = I hear the bottom of it, I understand.",
        "explainFr": "« Mete aseɛ » = je comprends."
      },
      {
        "id": "tw-l3-q8",
        "type": "multiple-choice",
        "question": "How is \"ky\" said, as in \"Mepa wo kyɛw\"?",
        "questionFr": "Comment se dit « ky », comme dans « Mepa wo kyɛw » ?",
        "correctAnswer": "Like a soft \"ch\"",
        "options": [
          "Like a soft \"ch\"",
          "Like \"k\" then \"y\"",
          "It is silent",
          "Like \"z\""
        ],
        "correctAnswerFr": "Comme un « tch » doux",
        "optionsFr": [
          "Comme un « tch » doux",
          "Comme « k » puis « y »",
          "C'est muet",
          "Comme « z »"
        ]
      },
      {
        "id": "tw-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"Mente aseɛ\" mean?",
        "questionFr": "Que veut dire « Mente aseɛ » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "Say it again",
          "I do not understand",
          "Slowly",
          "I understand"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Répète",
          "Je ne comprends pas",
          "Doucement",
          "Je comprends"
        ],
        "explain": "\"Me-n-te\": the n makes it NOT.",
        "explainFr": "« Me-n-te » : le n rend la phrase négative."
      },
      {
        "id": "tw-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"Ka bio\" mean?",
        "questionFr": "Que veut dire « Ka bio » ?",
        "correctAnswer": "Say it again",
        "options": [
          "I do not understand",
          "Slowly",
          "Say it again",
          "It is good"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Je ne comprends pas",
          "Doucement",
          "Répète",
          "C'est bien"
        ],
        "explain": "\"Ka\" = say, \"bio\" = again.",
        "explainFr": "« Ka » = dis, « bio » = encore."
      },
      {
        "id": "tw-l3-q11",
        "type": "multiple-choice",
        "question": "In \"mmienu\" (two), why is the m written twice?",
        "questionFr": "Dans « mmienu » (deux), pourquoi le m est-il écrit deux fois ?",
        "correctAnswer": "It is a long sound",
        "options": [
          "It is a long sound",
          "It is a spelling mistake",
          "It is silent",
          "It means plural"
        ],
        "correctAnswerFr": "Le son est long",
        "optionsFr": [
          "Le son est long",
          "C'est une faute",
          "C'est muet",
          "Ça veut dire pluriel"
        ],
        "explain": "Double letters are held longer: m-mie-nu.",
        "explainFr": "Les lettres doubles se tiennent plus longtemps : m-mie-nu."
      },
      {
        "id": "tw-l3-q12",
        "type": "multiple-choice",
        "question": "What does \"Brɛoo\" mean?",
        "questionFr": "Que veut dire « Brɛoo » ?",
        "correctAnswer": "Slowly",
        "options": [
          "Slowly",
          "I do not understand",
          "Say it again",
          "Water"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Doucement",
          "Je ne comprends pas",
          "Répète",
          "Eau"
        ],
        "explain": "\"Brɛoo\" = Slowly.",
        "explainFr": "« Brɛoo » = Doucement."
      },
      {
        "id": "tw-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"It is good\" in Twi?",
        "questionFr": "Comment dit-on « C'est bien » en twi ?",
        "correctAnswer": "Ɛyɛ",
        "options": [
          "Mete aseɛ",
          "Ɛyɛ",
          "Gyae",
          "Ka bio"
        ],
        "explain": "\"ɛ\" sounds like the \"e\" in \"bed\": Ɛ-YƐ.",
        "explainFr": "« ɛ » se dit comme le « è » de « mère »."
      },
      {
        "id": "tw-l3-q14",
        "type": "multiple-choice",
        "question": "Which word means \"stop\"?",
        "questionFr": "Quel mot veut dire « arrête » ?",
        "correctAnswer": "Gyae",
        "options": [
          "Gyae",
          "Kɔ",
          "Bue",
          "Dum"
        ]
      },
      {
        "id": "tw-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Twi?",
        "questionFr": "Comment dit-on « Eau » en twi ?",
        "correctAnswer": "Nsuo",
        "options": [
          "Kɔ",
          "Nsuo",
          "Mente aseɛ",
          "Mete aseɛ"
        ],
        "explain": "\"Nsuo\" = Water.",
        "explainFr": "« Nsuo » = Eau."
      },
      {
        "id": "tw-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Twi?",
        "questionFr": "Comment dit-on « Je comprends » en twi ?",
        "correctAnswer": "Mete aseɛ",
        "options": [
          "Mete aseɛ",
          "Ɛyɛ",
          "Gyae",
          "Brɛoo"
        ],
        "explain": "\"Mete aseɛ\" = I hear the bottom of it, I understand.",
        "explainFr": "« Mete aseɛ » = je comprends."
      },
      {
        "id": "tw-l3-q17",
        "type": "multiple-choice",
        "question": "Ama speaks too fast. What do you say?",
        "questionFr": "Ama parle trop vite. Que dis-tu ?",
        "correctAnswer": "Mepa wo kyɛw, ka bio",
        "options": [
          "Mepa wo kyɛw, ka bio",
          "Mete aseɛ",
          "Maakye",
          "Medaase"
        ],
        "explain": "\"Mepa wo kyɛw, ka bio\" = please say it again. Add \"brɛoo\" = slowly.",
        "explainFr": "« Mepa wo kyɛw, ka bio » = répète, s'il te plaît. Ajoute « brɛoo » = doucement.",
        "talk": {
          "who": "ada",
          "line": "Maakye! Wo ho te sɛn? Wo din de sɛn?"
        }
      },
      {
        "id": "tw-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Stop\" in Twi?",
        "questionFr": "Comment dit-on « Arrête » en twi ?",
        "correctAnswer": "Gyae",
        "options": [
          "Gyae",
          "Mete aseɛ",
          "Ka bio",
          "Nsuo"
        ],
        "explain": "\"gy\" sounds like a soft \"j\": JAY.",
        "explainFr": "« gy » se dit comme un « dj » doux."
      },
      {
        "id": "tw-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Go\" in Twi?",
        "questionFr": "Comment dit-on « Va » en twi ?",
        "correctAnswer": "Kɔ",
        "options": [
          "Kɔ",
          "Ɛyɛ",
          "Brɛoo",
          "Gyae"
        ],
        "explain": "\"ɔ\" sounds like the \"aw\" in \"law\": kɔ.",
        "explainFr": "« ɔ » se dit comme le « o » de « porte »."
      },
      {
        "id": "tw-l3-q20",
        "type": "multiple-choice",
        "question": "Kwabena explains, and now you understand. What do you say?",
        "questionFr": "Kwabena explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Mete aseɛ",
        "options": [
          "Mete aseɛ",
          "Mente aseɛ",
          "Ka bio",
          "Maakye"
        ]
      }
    ]
  },
  {
    "id": "tw-lesson-4",
    "stageId": "twi-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Dwam no wɔ he? Finding the way",
    "titleFr": "Dwam no wɔ he ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-l4-q1",
        "type": "multiple-choice",
        "question": "Kwabena is lost. What is he asking?",
        "questionFr": "Kwabena est perdu. Que demande-t-il ?",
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
        "explain": "\"Dwam no wɔ he?\" = where is the market? (wɔ he = is where)",
        "explainFr": "« Dwam no wɔ he ? » = où est le marché ? (wɔ he = est où)",
        "talk": {
          "who": "ugo",
          "line": "Dwam no wɔ he?"
        }
      },
      {
        "id": "tw-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"Dwam\" mean?",
        "questionFr": "Que veut dire « Dwam » ?",
        "correctAnswer": "At the market",
        "options": [
          "Left",
          "Home",
          "Go straight",
          "At the market"
        ],
        "correctAnswerFr": "Au marché",
        "optionsFr": [
          "Gauche",
          "Maison",
          "Va tout droit",
          "Au marché"
        ],
        "explain": "\"Dwa\" = market, \"dwam\" = at the market.",
        "explainFr": "« Dwa » = marché, « dwam » = au marché."
      },
      {
        "id": "tw-l4-q3",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explain": "\"Kɔ tee\" = go straight: the market is ahead.",
        "explainFr": "« Kɔ tee » = va tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Kɔ tee!"
        }
      },
      {
        "id": "tw-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"Fie\" mean?",
        "questionFr": "Que veut dire « Fie » ?",
        "correctAnswer": "Home",
        "options": [
          "Home",
          "Chair, stool",
          "Box, chest",
          "School"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Maison",
          "Chaise, tabouret",
          "Coffre",
          "École"
        ],
        "explain": "\"Fie\" = Home.",
        "explainFr": "« Fie » = Maison."
      },
      {
        "id": "tw-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"Sukuu\" mean?",
        "questionFr": "Que veut dire « Sukuu » ?",
        "correctAnswer": "School",
        "options": [
          "At the market",
          "School",
          "Go straight",
          "Left"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Au marché",
          "École",
          "Va tout droit",
          "Gauche"
        ],
        "explain": "\"Sukuu\" = School.",
        "explainFr": "« Sukuu » = École."
      },
      {
        "id": "tw-l4-q6",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explain": "\"Fa nifa\" = take the right: the school.",
        "explainFr": "« Fa nifa » = prends à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "Fa nifa!"
        }
      },
      {
        "id": "tw-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"Nifa\" mean?",
        "questionFr": "Que veut dire « Nifa » ?",
        "correctAnswer": "Right",
        "options": [
          "Right",
          "Go straight",
          "Chair, stool",
          "Home"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Droite",
          "Va tout droit",
          "Chaise, tabouret",
          "Maison"
        ],
        "explain": "\"Nifa\" = Right.",
        "explainFr": "« Nifa » = Droite."
      },
      {
        "id": "tw-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"Benkum\" mean?",
        "questionFr": "Que veut dire « Benkum » ?",
        "correctAnswer": "Left",
        "options": [
          "Left",
          "Go straight",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Gauche",
          "Va tout droit",
          "École",
          "Droite"
        ],
        "explain": "\"Benkum\" = Left.",
        "explainFr": "« Benkum » = Gauche."
      },
      {
        "id": "tw-l4-q9",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explain": "\"Fa benkum\" = take the left: home.",
        "explainFr": "« Fa benkum » = prends à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Fa benkum!"
        }
      },
      {
        "id": "tw-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"Kɔ tee\" mean?",
        "questionFr": "Que veut dire « Kɔ tee » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Right",
          "Left",
          "Go straight",
          "School"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Droite",
          "Gauche",
          "Va tout droit",
          "École"
        ],
        "explain": "\"Kɔ\" = go, \"tee\" = straight.",
        "explainFr": "« Kɔ » = va, « tee » = droit."
      },
      {
        "id": "tw-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"Akonnwa\" mean?",
        "questionFr": "Que veut dire « Akonnwa » ?",
        "correctAnswer": "Chair, stool",
        "options": [
          "School",
          "Chair, stool",
          "Go straight",
          "At the market"
        ],
        "correctAnswerFr": "Chaise, tabouret",
        "optionsFr": [
          "École",
          "Chaise, tabouret",
          "Va tout droit",
          "Au marché"
        ],
        "explain": "\"Akonnwa\" = Chair, stool.",
        "explainFr": "« Akonnwa » = Chaise, tabouret."
      },
      {
        "id": "tw-l4-q12",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explain": "\"San w akyi\" = turn back (san = return, akyi = behind).",
        "explainFr": "« San w akyi » = fais demi-tour (san = revenir, akyi = derrière).",
        "place": {
          "kind": "road",
          "line": "San w akyi!"
        }
      },
      {
        "id": "tw-l4-q13",
        "type": "multiple-choice",
        "question": "What does \"Adaka\" mean?",
        "questionFr": "Que veut dire « Adaka » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Left",
          "Box, chest",
          "School",
          "At the market"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Gauche",
          "Coffre",
          "École",
          "Au marché"
        ],
        "explain": "\"Adaka\" = Box, chest.",
        "explainFr": "« Adaka » = Coffre."
      },
      {
        "id": "tw-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Twi?",
        "questionFr": "Comment dit-on « École » en twi ?",
        "correctAnswer": "Sukuu",
        "options": [
          "Sukuu",
          "Akonnwa",
          "Kɔ tee",
          "Fie"
        ],
        "explain": "\"Sukuu\" = School.",
        "explainFr": "« Sukuu » = École."
      },
      {
        "id": "tw-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Kwabena says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kwabena. Touche où va le ballon.",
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
        "explain": "\"So\" = on top of: on the chair.",
        "explainFr": "« So » = sur : sur la chaise.",
        "place": {
          "kind": "ball",
          "line": "Fa bɔɔl no to akonnwa no so!"
        }
      },
      {
        "id": "tw-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Home\" in Twi?",
        "questionFr": "Comment dit-on « Maison » en twi ?",
        "correctAnswer": "Fie",
        "options": [
          "Adaka",
          "Fie",
          "Benkum",
          "Sukuu"
        ],
        "explain": "\"Fie\" = Home.",
        "explainFr": "« Fie » = Maison."
      },
      {
        "id": "tw-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Kwabena says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kwabena. Touche où va le ballon.",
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
        "explain": "\"Ase\" = under.",
        "explainFr": "« Ase » = sous.",
        "place": {
          "kind": "ball",
          "line": "Fa bɔɔl no to akonnwa no ase!"
        }
      },
      {
        "id": "tw-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"At the market\" in Twi?",
        "questionFr": "Comment dit-on « Au marché » en twi ?",
        "correctAnswer": "Dwam",
        "options": [
          "Dwam",
          "Akonnwa",
          "Kɔ tee",
          "Benkum"
        ],
        "explain": "\"Dwa\" = market, \"dwam\" = at the market.",
        "explainFr": "« Dwa » = marché, « dwam » = au marché."
      },
      {
        "id": "tw-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Kwabena says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kwabena. Touche où va le ballon.",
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
        "explain": "\"Mu\" = in: in the box.",
        "explainFr": "« Mu » = dans : dans le coffre.",
        "place": {
          "kind": "ball",
          "line": "Fa bɔɔl no to adaka no mu!"
        }
      },
      {
        "id": "tw-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Kwabena says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kwabena. Touche où va le ballon.",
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
        "explain": "\"Nkyɛn\" = beside.",
        "explainFr": "« Nkyɛn » = à côté de.",
        "place": {
          "kind": "ball",
          "line": "Fa bɔɔl no to akonnwa no nkyɛn!"
        }
      }
    ]
  },
  {
    "id": "tw-lesson-5",
    "stageId": "twi-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-l5-q1",
        "type": "multiple-choice",
        "question": "What does \"Wo ho te sɛn?\" mean?",
        "questionFr": "Que veut dire « Wo ho te sɛn? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "What is your name?",
          "I am fine",
          "Thank you",
          "How are you?"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Je vais bien",
          "Merci",
          "Comment ça va ?"
        ],
        "explain": "\"Wo ho te sɛn?\" = how is your body, how are you?",
        "explainFr": "« Wo ho te sɛn ? » = comment est ton corps, comment vas-tu ?"
      },
      {
        "id": "tw-l5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"At the market\" in Twi?",
        "questionFr": "Comment dit-on « Au marché » en twi ?",
        "correctAnswer": "Dwam",
        "options": [
          "Dwam",
          "Akonnwa",
          "Kɔ tee",
          "Benkum"
        ],
        "explain": "\"Dwa\" = market, \"dwam\" = at the market.",
        "explainFr": "« Dwa » = marché, « dwam » = au marché."
      },
      {
        "id": "tw-l5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp, light\" in Twi?",
        "questionFr": "Comment dit-on « Lampe » en twi ?",
        "correctAnswer": "Kanea",
        "options": [
          "To ɔpon no mu",
          "Mepa wo kyɛw",
          "Dum",
          "Kanea"
        ],
        "explain": "\"Kanea\" = Lamp, light.",
        "explainFr": "« Kanea » = Lampe."
      },
      {
        "id": "tw-l5-q4",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ » ?",
        "correctAnswer": "It is good",
        "options": [
          "I understand",
          "It is good",
          "Stop",
          "Go"
        ],
        "correctAnswerFr": "C'est bien",
        "optionsFr": [
          "Je comprends",
          "C'est bien",
          "Arrête",
          "Va"
        ],
        "explain": "\"ɛ\" sounds like the \"e\" in \"bed\": Ɛ-YƐ.",
        "explainFr": "« ɛ » se dit comme le « è » de « mère »."
      },
      {
        "id": "tw-l5-q5",
        "type": "multiple-choice",
        "question": "What does \"Din\" mean?",
        "questionFr": "Que veut dire « Din » ?",
        "correctAnswer": "Name",
        "options": [
          "Name",
          "What is your name?",
          "Thank you",
          "Good morning"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Nom",
          "Comment tu t'appelles ?",
          "Merci",
          "Bonjour (le matin)"
        ],
        "explain": "\"Din\" = Name.",
        "explainFr": "« Din » = Nom."
      },
      {
        "id": "tw-l5-q6",
        "type": "multiple-choice",
        "question": "What does \"Nifa\" mean?",
        "questionFr": "Que veut dire « Nifa » ?",
        "correctAnswer": "Right",
        "options": [
          "Right",
          "Go straight",
          "Chair, stool",
          "Home"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Droite",
          "Va tout droit",
          "Chaise, tabouret",
          "Maison"
        ],
        "explain": "\"Nifa\" = Right.",
        "explainFr": "« Nifa » = Droite."
      },
      {
        "id": "tw-l5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"It is good\" in Twi?",
        "questionFr": "Comment dit-on « C'est bien » en twi ?",
        "correctAnswer": "Ɛyɛ",
        "options": [
          "Mete aseɛ",
          "Ɛyɛ",
          "Gyae",
          "Ka bio"
        ],
        "explain": "\"ɛ\" sounds like the \"e\" in \"bed\": Ɛ-YƐ.",
        "explainFr": "« ɛ » se dit comme le « è » de « mère »."
      },
      {
        "id": "tw-l5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Room, house\" in Twi?",
        "questionFr": "Comment dit-on « Chambre, maison » en twi ?",
        "correctAnswer": "Dan",
        "options": [
          "Dan",
          "Mepa wo kyɛw",
          "Dum",
          "Kanea"
        ],
        "explain": "\"Dan\" = Room, house.",
        "explainFr": "« Dan » = Chambre, maison."
      },
      {
        "id": "tw-l5-q9",
        "type": "multiple-choice",
        "question": "What does \"Akonnwa\" mean?",
        "questionFr": "Que veut dire « Akonnwa » ?",
        "correctAnswer": "Chair, stool",
        "options": [
          "School",
          "Chair, stool",
          "Go straight",
          "At the market"
        ],
        "correctAnswerFr": "Chaise, tabouret",
        "optionsFr": [
          "École",
          "Chaise, tabouret",
          "Va tout droit",
          "Au marché"
        ],
        "explain": "\"Akonnwa\" = Chair, stool.",
        "explainFr": "« Akonnwa » = Chaise, tabouret."
      },
      {
        "id": "tw-l5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Twi?",
        "questionFr": "Comment dit-on « Porte » en twi ?",
        "correctAnswer": "Ɔpon",
        "options": [
          "Ɔpon",
          "Dan",
          "Bue",
          "Mepa wo kyɛw"
        ],
        "explain": "\"Ɔpon\" = Door.",
        "explainFr": "« Ɔpon » = Porte."
      },
      {
        "id": "tw-l5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Twi?",
        "questionFr": "Comment dit-on « École » en twi ?",
        "correctAnswer": "Sukuu",
        "options": [
          "Sukuu",
          "Akonnwa",
          "Kɔ tee",
          "Fie"
        ],
        "explain": "\"Sukuu\" = School.",
        "explainFr": "« Sukuu » = École."
      },
      {
        "id": "tw-l5-q12",
        "type": "multiple-choice",
        "question": "What does \"Mete aseɛ\" mean?",
        "questionFr": "Que veut dire « Mete aseɛ » ?",
        "correctAnswer": "I understand",
        "options": [
          "Slowly",
          "Go",
          "Stop",
          "I understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Doucement",
          "Va",
          "Arrête",
          "Je comprends"
        ],
        "explain": "\"Mete aseɛ\" = I hear the bottom of it, I understand.",
        "explainFr": "« Mete aseɛ » = je comprends."
      },
      {
        "id": "tw-l5-q13",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explain": "\"Kɔ tee\" = go straight: the market is ahead.",
        "explainFr": "« Kɔ tee » = va tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Kɔ tee!"
        }
      },
      {
        "id": "tw-l5-q14",
        "type": "multiple-choice",
        "question": "Kwabena explains, and now you understand. What do you say?",
        "questionFr": "Kwabena explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Mete aseɛ",
        "options": [
          "Mete aseɛ",
          "Mente aseɛ",
          "Ka bio",
          "Maakye"
        ]
      },
      {
        "id": "tw-l5-q15",
        "type": "type-answer",
        "question": "Answer Ama: tell her you are fine.",
        "questionFr": "Réponds à Ama : dis-lui que tu vas bien.",
        "correctAnswer": "Me ho yɛ",
        "explain": "\"Me ho yɛ\" = I am fine. You can add \"na wo nso ɛ?\" = and you?",
        "explainFr": "« Me ho yɛ » = je vais bien. Tu peux ajouter « na wo nso ɛ ? » = et toi ?"
      },
      {
        "id": "tw-l5-q16",
        "type": "multiple-choice",
        "question": "What does \"Nsuo\" mean?",
        "questionFr": "Que veut dire « Nsuo » ?",
        "correctAnswer": "Water",
        "options": [
          "Say it again",
          "Slowly",
          "Water",
          "Go"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Répète",
          "Doucement",
          "Eau",
          "Va"
        ],
        "explain": "\"Nsuo\" = Water.",
        "explainFr": "« Nsuo » = Eau."
      },
      {
        "id": "tw-l5-q17",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Dum kanea no\" = put out the lamp.",
        "explainFr": "« Dum kanea no » = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Dum kanea no."
        }
      },
      {
        "id": "tw-l5-q18",
        "type": "multiple-choice",
        "question": "In \"me din\", which word means \"my\"?",
        "questionFr": "Dans « me din », quel mot veut dire « mon » ?",
        "correctAnswer": "me",
        "options": [
          "me",
          "din",
          "wo",
          "de"
        ],
        "explain": "\"Me\" = my, \"wo\" = your, \"din\" = name: in Twi \"my\" comes BEFORE the thing, like English.",
        "explainFr": "« Me » = mon, « wo » = ton, « din » = nom : en twi, « mon » vient AVANT la chose."
      },
      {
        "id": "tw-l5-q19",
        "type": "multiple-choice",
        "question": "What does \"Wo din de sɛn?\" mean?",
        "questionFr": "Que veut dire « Wo din de sɛn? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "What is your name?",
          "I am fine",
          "How are you?",
          "Hello back, my age-mate"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Je vais bien",
          "Comment ça va ?",
          "Bonjour à toi, mon égal"
        ],
        "explain": "\"Wo din\" = your name, \"de sɛn\" = is called what.",
        "explainFr": "« Wo din » = ton nom, « de sɛn » = s'appelle comment."
      },
      {
        "id": "tw-l5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Light (a lamp)\" in Twi?",
        "questionFr": "Comment dit-on « Allumer » en twi ?",
        "correctAnswer": "Sɔ",
        "options": [
          "Sɔ",
          "Kanea",
          "Dan",
          "To ɔpon no mu"
        ],
        "explain": "\"Sɔ\" = Light (a lamp).",
        "explainFr": "« Sɔ » = Allumer."
      }
    ]
  },
  {
    "id": "tw-lesson-6",
    "stageId": "twi-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Maakye, Maaha, Maadwo: a day in town",
    "titleFr": "Maakye, Maaha, Maadwo : une journée en ville",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Kwabena greets you. What does he say?",
        "questionFr": "7 h du matin. Kwabena te salue. Que dit-il ?",
        "correctAnswer": "Good morning",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Sleep well"
        ],
        "correctAnswerFr": "Bonjour (le matin)",
        "optionsFr": [
          "Bonjour (le matin)",
          "Bon après-midi",
          "Bonsoir",
          "Dors bien"
        ],
        "explain": "\"Maakye\" = good morning, until about midday. You are his age: \"Yaa nua!\"",
        "explainFr": "« Maakye » = bonjour le matin, jusqu'à midi environ. Tu as son âge : « Yaa nua ! »",
        "talk": {
          "who": "ugo",
          "line": "Maakye!",
          "wave": true,
          "reply": "Yaa nua!"
        }
      },
      {
        "id": "tw-l6-q2",
        "type": "multiple-choice",
        "question": "What does \"Medaase\" mean?",
        "questionFr": "Que veut dire « Medaase » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Hello back, my age-mate",
          "Thank you",
          "Name",
          "Good morning"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Bonjour à toi, mon égal",
          "Merci",
          "Nom",
          "Bonjour (le matin)"
        ],
        "explain": "\"Medaase\" = thank you; \"Medaase pii\" = thank you very much.",
        "explainFr": "« Medaase » = merci ; « Medaase pii » = merci beaucoup."
      },
      {
        "id": "tw-l6-q3",
        "type": "type-answer",
        "question": "Answer Kwabena, your age-mate.",
        "questionFr": "Réponds à Kwabena, qui a ton âge.",
        "correctAnswer": "Yaa nua"
      },
      {
        "id": "tw-l6-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp, light\" in Twi?",
        "questionFr": "Comment dit-on « Lampe » en twi ?",
        "correctAnswer": "Kanea",
        "options": [
          "To ɔpon no mu",
          "Mepa wo kyɛw",
          "Dum",
          "Kanea"
        ],
        "explain": "\"Kanea\" = Lamp, light.",
        "explainFr": "« Kanea » = Lampe."
      },
      {
        "id": "tw-l6-q5",
        "type": "multiple-choice",
        "question": "1 pm. Ama is back from the farm. What does she say?",
        "questionFr": "13 h. Ama revient du champ. Que dit-elle ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Sleep well"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Bonjour (le matin)",
          "Bon après-midi",
          "Bonsoir",
          "Dors bien"
        ],
        "explain": "\"Maaha\" = good afternoon, from midday to about 4 pm.",
        "explainFr": "« Maaha » = bon après-midi, de midi à 16 h environ.",
        "talk": {
          "who": "ada",
          "line": "Maaha!",
          "wave": true,
          "reply": "Yaa nua!"
        }
      },
      {
        "id": "tw-l6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Twi?",
        "questionFr": "Comment dit-on « Je vais bien » en twi ?",
        "correctAnswer": "Me ho yɛ",
        "options": [
          "Din",
          "Yaa nua",
          "Me ho yɛ",
          "Wo ho te sɛn?"
        ],
        "explain": "\"Me ho yɛ\" = I am fine (my body is good): the answer to Wo ho te sɛn?",
        "explainFr": "« Me ho yɛ » = je vais bien : la réponse à Wo ho te sɛn ?"
      },
      {
        "id": "tw-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Kwabena at the tap. What do you say?",
        "questionFr": "Tu bouscules Kwabena au robinet. Que dis-tu ?",
        "correctAnswer": "Kafra",
        "options": [
          "Kafra",
          "Medaase",
          "Maakye",
          "Aane"
        ],
        "explain": "\"Kafra\" = sorry, excuse me.",
        "explainFr": "« Kafra » = pardon, excuse-moi."
      },
      {
        "id": "tw-l6-q8",
        "type": "multiple-choice",
        "question": "What does \"Maakye\" mean?",
        "questionFr": "Que veut dire « Maakye » ?",
        "correctAnswer": "Good morning",
        "options": [
          "Name",
          "Good morning",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Bonjour (le matin)",
        "optionsFr": [
          "Nom",
          "Bonjour (le matin)",
          "Comment ça va ?",
          "Je vais bien"
        ],
        "explain": "\"Maakye\" = good morning. Twi greets by the time of day.",
        "explainFr": "« Maakye » = bonjour le matin. Le twi salue selon le moment de la journée."
      },
      {
        "id": "tw-l6-q9",
        "type": "multiple-choice",
        "question": "Ama is thirsty. What does she ask?",
        "questionFr": "Ama a soif. Que demande-t-elle ?",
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
        "explain": "\"Mepa wo kyɛw, ma me nsuo\": ma me = give me, nsuo = water.",
        "explainFr": "« Mepa wo kyɛw, ma me nsuo » : ma me = donne-moi, nsuo = eau.",
        "talk": {
          "who": "ada",
          "line": "Mepa wo kyɛw, ma me nsuo.",
          "reply": "Medaase!"
        }
      },
      {
        "id": "tw-l6-q10",
        "type": "multiple-choice",
        "question": "What does \"Kɔ tee\" mean?",
        "questionFr": "Que veut dire « Kɔ tee » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Right",
          "Left",
          "Go straight",
          "School"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Droite",
          "Gauche",
          "Va tout droit",
          "École"
        ],
        "explain": "\"Kɔ\" = go, \"tee\" = straight.",
        "explainFr": "« Kɔ » = va, « tee » = droit."
      },
      {
        "id": "tw-l6-q11",
        "type": "type-answer",
        "question": "Ama shares her groundnuts with you. Type thank you.",
        "questionFr": "Ama partage ses arachides avec toi. Écris merci.",
        "correctAnswer": "Medaase",
        "explain": "\"Medaase\" = thank you; \"Medaase pii\" = thank you very much.",
        "explainFr": "« Medaase » = merci ; « Medaase pii » = merci beaucoup."
      },
      {
        "id": "tw-l6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Twi?",
        "questionFr": "Comment dit-on « Comment ça va ? » en twi ?",
        "correctAnswer": "Wo ho te sɛn?",
        "options": [
          "Yaa nua",
          "Medaase",
          "Wo ho te sɛn?",
          "Wo din de sɛn?"
        ],
        "explain": "\"Wo ho te sɛn?\" = how is your body, how are you?",
        "explainFr": "« Wo ho te sɛn ? » = comment est ton corps, comment vas-tu ?"
      },
      {
        "id": "tw-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Nana Owusu, the elder, greets you. What does he say?",
        "questionFr": "18 h. Nana Owusu, l'ancien, te salue. Que dit-il ?",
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
        "explain": "\"Maadwo, me ba\" = good evening, my child. You answer \"Yaa nana!\" because he is an elder.",
        "explainFr": "« Maadwo, me ba » = bonsoir, mon enfant. Tu réponds « Yaa nana ! » car c'est un ancien.",
        "talk": {
          "who": "elder",
          "line": "Maadwo, me ba.",
          "wave": true,
          "reply": "Yaa nana!"
        }
      },
      {
        "id": "tw-l6-q14",
        "type": "multiple-choice",
        "question": "What does \"Dan\" mean?",
        "questionFr": "Que veut dire « Dan » ?",
        "correctAnswer": "Room, house",
        "options": [
          "Put out",
          "Room, house",
          "Open",
          "Lamp, light"
        ],
        "correctAnswerFr": "Chambre, maison",
        "optionsFr": [
          "Éteindre",
          "Chambre, maison",
          "Ouvrir",
          "Lampe"
        ],
        "explain": "\"Dan\" = Room, house.",
        "explainFr": "« Dan » = Chambre, maison."
      },
      {
        "id": "tw-l6-q15",
        "type": "multiple-choice",
        "question": "Kwabena is going to bed. What do you wish him?",
        "questionFr": "Kwabena va se coucher. Que lui souhaites-tu ?",
        "correctAnswer": "Da yie",
        "options": [
          "Maakye",
          "Maaha",
          "Maadwo",
          "Da yie"
        ],
        "explain": "Maakye = morning, Maaha = afternoon, Maadwo = evening, Da yie = sleep well.",
        "explainFr": "Maakye = le matin, Maaha = l'après-midi, Maadwo = le soir, Da yie = dors bien."
      },
      {
        "id": "tw-l6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Twi?",
        "questionFr": "Comment dit-on « Porte » en twi ?",
        "correctAnswer": "Ɔpon",
        "options": [
          "Ɔpon",
          "Dan",
          "Bue",
          "Mepa wo kyɛw"
        ],
        "explain": "\"Ɔpon\" = Door.",
        "explainFr": "« Ɔpon » = Porte."
      },
      {
        "id": "tw-l6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Hello back, my age-mate\" in Twi?",
        "questionFr": "Comment dit-on « Bonjour à toi, mon égal » en twi ?",
        "correctAnswer": "Yaa nua",
        "options": [
          "Medaase",
          "Maakye",
          "Yaa nua",
          "Wo ho te sɛn?"
        ],
        "explain": "\"Yaa nua\" = the answer to a greeting from someone your age (nua = brother, sister).",
        "explainFr": "« Yaa nua » = la réponse à une salutation de quelqu'un de ton âge (nua = frère, sœur)."
      },
      {
        "id": "tw-l6-q18",
        "type": "multiple-choice",
        "question": "9 pm. Ama goes home to sleep. What do you say?",
        "questionFr": "21 h. Ama rentre dormir. Que dis-tu ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Good morning",
          "Good afternoon",
          "Good evening",
          "Sleep well"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Bonjour (le matin)",
          "Bon après-midi",
          "Bonsoir",
          "Dors bien"
        ],
        "explain": "\"Da yie\" = sleep well: da = sleep, yie = well.",
        "explainFr": "« Da yie » = dors bien : da = dormir, yie = bien.",
        "talk": {
          "who": "ada",
          "line": "Da yie!",
          "wave": true,
          "reply": "Wo nso!"
        }
      },
      {
        "id": "tw-l6-q19",
        "type": "multiple-choice",
        "question": "What does \"Ɔpon\" mean?",
        "questionFr": "Que veut dire « Ɔpon » ?",
        "correctAnswer": "Door",
        "options": [
          "Close the door",
          "Door",
          "Room, house",
          "Open"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Ferme la porte",
          "Porte",
          "Chambre, maison",
          "Ouvrir"
        ],
        "explain": "\"Ɔpon\" = Door.",
        "explainFr": "« Ɔpon » = Porte."
      },
      {
        "id": "tw-l6-q20",
        "type": "multiple-choice",
        "question": "Ama says \"Yɛbɛhyia ɔkyena.\" What does it mean?",
        "questionFr": "Ama dit « Yɛbɛhyia ɔkyena. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Yɛbɛhyia\" = we will meet, \"ɔkyena\" = tomorrow.",
        "explainFr": "« Yɛbɛhyia » = nous nous verrons, « ɔkyena » = demain.",
        "talk": {
          "who": "ada",
          "line": "Yɛbɛhyia ɔkyena!",
          "wave": true,
          "reply": "Aane!"
        }
      }
    ]
  },
  {
    "id": "tw-lesson-7",
    "stageId": "twi-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Nana's test",
    "titleFr": "L'épreuve de Nana",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-l7-q1",
        "type": "type-answer",
        "question": "The elder tests you. Tell him YOUR name: \"Me din de …\"",
        "questionFr": "L'ancien te met à l'épreuve. Dis-lui TON prénom : « Me din de … »",
        "correctAnswer": "Me din de …",
        "explain": "Me din de … = My name is …",
        "explainFr": "Me din de … = Je m'appelle …",
        "acceptPrefix": "Me din de",
        "talk": {
          "who": "elder",
          "line": "Maakye, me ba! Wo din de sɛn?",
          "wave": true,
          "reply": "Ɛyɛ papa, {name}!"
        }
      },
      {
        "id": "tw-l7-m1",
        "type": "multiple-choice",
        "question": "What does \"Fie\" mean?",
        "questionFr": "Que veut dire « Fie » ?",
        "correctAnswer": "Home",
        "options": [
          "Home",
          "Chair, stool",
          "Box, chest",
          "School"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Maison",
          "Chaise, tabouret",
          "Coffre",
          "École"
        ],
        "explain": "\"Fie\" = Home.",
        "explainFr": "« Fie » = Maison."
      },
      {
        "id": "tw-l7-m2",
        "type": "multiple-choice",
        "question": "Which word means \"stop\"?",
        "questionFr": "Quel mot veut dire « arrête » ?",
        "correctAnswer": "Gyae",
        "options": [
          "Gyae",
          "Kɔ",
          "Bue",
          "Dum"
        ]
      },
      {
        "id": "tw-l7-m3",
        "type": "multiple-choice",
        "question": "In \"me din\", which word means \"my\"?",
        "questionFr": "Dans « me din », quel mot veut dire « mon » ?",
        "correctAnswer": "me",
        "options": [
          "me",
          "din",
          "wo",
          "de"
        ],
        "explain": "\"Me\" = my, \"wo\" = your, \"din\" = name: in Twi \"my\" comes BEFORE the thing, like English.",
        "explainFr": "« Me » = mon, « wo » = ton, « din » = nom : en twi, « mon » vient AVANT la chose."
      },
      {
        "id": "tw-l7-m4",
        "type": "multiple-choice",
        "question": "What does \"Yaa nua\" mean?",
        "questionFr": "Que veut dire « Yaa nua » ?",
        "correctAnswer": "Hello back, my age-mate",
        "options": [
          "Name",
          "How are you?",
          "I am fine",
          "Hello back, my age-mate"
        ],
        "correctAnswerFr": "Bonjour à toi, mon égal",
        "optionsFr": [
          "Nom",
          "Comment ça va ?",
          "Je vais bien",
          "Bonjour à toi, mon égal"
        ],
        "explain": "\"Yaa nua\" = the answer to a greeting from someone your age (nua = brother, sister).",
        "explainFr": "« Yaa nua » = la réponse à une salutation de quelqu'un de ton âge (nua = frère, sœur)."
      },
      {
        "id": "tw-l7-m5",
        "type": "multiple-choice",
        "question": "Kwabena is going to bed. What do you wish him?",
        "questionFr": "Kwabena va se coucher. Que lui souhaites-tu ?",
        "correctAnswer": "Da yie",
        "options": [
          "Maakye",
          "Maaha",
          "Maadwo",
          "Da yie"
        ],
        "explain": "Maakye = morning, Maaha = afternoon, Maadwo = evening, Da yie = sleep well.",
        "explainFr": "Maakye = le matin, Maaha = l'après-midi, Maadwo = le soir, Da yie = dors bien."
      },
      {
        "id": "tw-l7-m6",
        "type": "multiple-choice",
        "question": "What does \"Ka bio\" mean?",
        "questionFr": "Que veut dire « Ka bio » ?",
        "correctAnswer": "Say it again",
        "options": [
          "I do not understand",
          "Slowly",
          "Say it again",
          "It is good"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Je ne comprends pas",
          "Doucement",
          "Répète",
          "C'est bien"
        ],
        "explain": "\"Ka\" = say, \"bio\" = again.",
        "explainFr": "« Ka » = dis, « bio » = encore."
      },
      {
        "id": "tw-l7-m7",
        "type": "multiple-choice",
        "question": "What does \"Ɔpon\" mean?",
        "questionFr": "Que veut dire « Ɔpon » ?",
        "correctAnswer": "Door",
        "options": [
          "Close the door",
          "Door",
          "Room, house",
          "Open"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Ferme la porte",
          "Porte",
          "Chambre, maison",
          "Ouvrir"
        ],
        "explain": "\"Ɔpon\" = Door.",
        "explainFr": "« Ɔpon » = Porte."
      },
      {
        "id": "tw-l7-m8",
        "type": "multiple-choice",
        "question": "What does \"Adaka\" mean?",
        "questionFr": "Que veut dire « Adaka » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Left",
          "Box, chest",
          "School",
          "At the market"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Gauche",
          "Coffre",
          "École",
          "Au marché"
        ],
        "explain": "\"Adaka\" = Box, chest.",
        "explainFr": "« Adaka » = Coffre."
      },
      {
        "id": "tw-l7-m9",
        "type": "multiple-choice",
        "question": "What does \"Dan\" mean?",
        "questionFr": "Que veut dire « Dan » ?",
        "correctAnswer": "Room, house",
        "options": [
          "Put out",
          "Room, house",
          "Open",
          "Lamp, light"
        ],
        "correctAnswerFr": "Chambre, maison",
        "optionsFr": [
          "Éteindre",
          "Chambre, maison",
          "Ouvrir",
          "Lampe"
        ],
        "explain": "\"Dan\" = Room, house.",
        "explainFr": "« Dan » = Chambre, maison."
      },
      {
        "id": "tw-l7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Twi?",
        "questionFr": "Comment dit-on « Ouvrir » en twi ?",
        "correctAnswer": "Bue",
        "options": [
          "Sɔ",
          "To ɔpon no mu",
          "Bue",
          "Kanea"
        ],
        "explain": "\"Bue\" = Open.",
        "explainFr": "« Bue » = Ouvrir."
      },
      {
        "id": "tw-l7-m11",
        "type": "multiple-choice",
        "question": "What does \"Nsuo\" mean?",
        "questionFr": "Que veut dire « Nsuo » ?",
        "correctAnswer": "Water",
        "options": [
          "Say it again",
          "Slowly",
          "Water",
          "Go"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Répète",
          "Doucement",
          "Eau",
          "Va"
        ],
        "explain": "\"Nsuo\" = Water.",
        "explainFr": "« Nsuo » = Eau."
      },
      {
        "id": "tw-l7-m12",
        "type": "type-answer",
        "question": "Answer Ama: tell her you are fine.",
        "questionFr": "Réponds à Ama : dis-lui que tu vas bien.",
        "correctAnswer": "Me ho yɛ",
        "explain": "\"Me ho yɛ\" = I am fine. You can add \"na wo nso ɛ?\" = and you?",
        "explainFr": "« Me ho yɛ » = je vais bien. Tu peux ajouter « na wo nso ɛ ? » = et toi ?"
      },
      {
        "id": "tw-l7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Twi?",
        "questionFr": "Comment dit-on « Je vais bien » en twi ?",
        "correctAnswer": "Me ho yɛ",
        "options": [
          "Din",
          "Yaa nua",
          "Me ho yɛ",
          "Wo ho te sɛn?"
        ],
        "explain": "\"Me ho yɛ\" = I am fine (my body is good): the answer to Wo ho te sɛn?",
        "explainFr": "« Me ho yɛ » = je vais bien : la réponse à Wo ho te sɛn ?"
      },
      {
        "id": "tw-l7-m14",
        "type": "multiple-choice",
        "question": "What does \"Benkum\" mean?",
        "questionFr": "Que veut dire « Benkum » ?",
        "correctAnswer": "Left",
        "options": [
          "Left",
          "Go straight",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Gauche",
          "Va tout droit",
          "École",
          "Droite"
        ],
        "explain": "\"Benkum\" = Left.",
        "explainFr": "« Benkum » = Gauche."
      },
      {
        "id": "tw-l7-m15",
        "type": "multiple-choice",
        "question": "What does \"Kanea\" mean?",
        "questionFr": "Que veut dire « Kanea » ?",
        "correctAnswer": "Lamp, light",
        "options": [
          "Room, house",
          "Close the door",
          "Put out",
          "Lamp, light"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "Chambre, maison",
          "Ferme la porte",
          "Éteindre",
          "Lampe"
        ],
        "explain": "\"Kanea\" = Lamp, light.",
        "explainFr": "« Kanea » = Lampe."
      },
      {
        "id": "tw-l7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Twi?",
        "questionFr": "Comment dit-on « Ferme la porte » en twi ?",
        "correctAnswer": "To ɔpon no mu",
        "options": [
          "Dan",
          "Bue",
          "To ɔpon no mu",
          "Kanea"
        ],
        "explain": "\"To ... mu\" = close: \"to ɔpon no mu\" = close the door (no = the).",
        "explainFr": "« To ... mu » = fermer : « to ɔpon no mu » = ferme la porte (no = le, la)."
      },
      {
        "id": "tw-l7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Home\" in Twi?",
        "questionFr": "Comment dit-on « Maison » en twi ?",
        "correctAnswer": "Fie",
        "options": [
          "Adaka",
          "Fie",
          "Benkum",
          "Sukuu"
        ],
        "explain": "\"Fie\" = Home.",
        "explainFr": "« Fie » = Maison."
      },
      {
        "id": "tw-l7-m18",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ » ?",
        "correctAnswer": "It is good",
        "options": [
          "I understand",
          "It is good",
          "Stop",
          "Go"
        ],
        "correctAnswerFr": "C'est bien",
        "optionsFr": [
          "Je comprends",
          "C'est bien",
          "Arrête",
          "Va"
        ],
        "explain": "\"ɛ\" sounds like the \"e\" in \"bed\": Ɛ-YƐ.",
        "explainFr": "« ɛ » se dit comme le « è » de « mère »."
      },
      {
        "id": "tw-l7-q20",
        "type": "multiple-choice",
        "question": "The elder is happy with you. What does \"Woayɛ papa\" mean?",
        "questionFr": "L'ancien est content. Que veut dire « Woayɛ papa » ?",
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
        "explain": "\"Woayɛ papa\" = you have done well. Now you are a child of the town!",
        "explainFr": "« Woayɛ papa » = tu as bien fait. Te voilà enfant de la ville !",
        "talk": {
          "who": "elder",
          "line": "Woayɛ papa, me ba!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "tw-s1b-1",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Anɔpa: the morning",
    "titleFr": "Anɔpa : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn in town. Kwabena comes out of his house. What does he ask after Maakye?",
        "questionFr": "L'aube en ville. Kwabena sort de chez lui. Que demande-t-il après Maakye ?",
        "correctAnswer": "Did you sleep well?",
        "options": [
          "Did you sleep well?",
          "Are you hungry?",
          "Where are you going?",
          "Who are you?"
        ],
        "correctAnswerFr": "Tu as bien dormi ?",
        "optionsFr": [
          "Tu as bien dormi ?",
          "Tu as faim ?",
          "Où vas-tu ?",
          "Qui es-tu ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Maakye! Wodaa yie?",
          "wave": true,
          "reply": "Aane, medaa yie!"
        }
      },
      {
        "id": "tw-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Anɔpa\" mean?",
        "questionFr": "Que veut dire « Anɔpa » ?",
        "correctAnswer": "Morning",
        "options": [
          "Very good",
          "Well",
          "Morning",
          "No"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Très bien",
          "Bien",
          "Le matin",
          "Non"
        ],
        "explain": "\"Anɔpa\" = Morning.",
        "explainFr": "« Anɔpa » = Le matin."
      },
      {
        "id": "tw-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Wodaa yie?\" mean?",
        "questionFr": "Que veut dire « Wodaa yie? » ?",
        "correctAnswer": "Did you sleep well?",
        "options": [
          "I slept well",
          "Morning",
          "Did you sleep well?",
          "No"
        ],
        "correctAnswerFr": "Tu as bien dormi ?",
        "optionsFr": [
          "J'ai bien dormi",
          "Le matin",
          "Tu as bien dormi ?",
          "Non"
        ],
        "explain": "\"Wo-daa yie?\" = did you sleep well?",
        "explainFr": "« Wodaa yie ? » = as-tu bien dormi ?"
      },
      {
        "id": "tw-s1b1-q4",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Ahyɛmu\" = it is daylight now. Dum kanea no = put out the lamp.",
        "explainFr": "« Ahyɛmu » = il fait jour. Dum kanea no = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Ahyɛmu. Dum kanea no."
        }
      },
      {
        "id": "tw-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Medaa yie\" mean?",
        "questionFr": "Que veut dire « Medaa yie » ?",
        "correctAnswer": "I slept well",
        "options": [
          "No",
          "I slept well",
          "Very good",
          "Morning"
        ],
        "correctAnswerFr": "J'ai bien dormi",
        "optionsFr": [
          "Non",
          "J'ai bien dormi",
          "Très bien",
          "Le matin"
        ],
        "explain": "\"Medaa yie\" = I slept well.",
        "explainFr": "« Medaa yie » = J'ai bien dormi."
      },
      {
        "id": "tw-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Yie\" mean?",
        "questionFr": "Que veut dire « Yie » ?",
        "correctAnswer": "Well",
        "options": [
          "Very good",
          "Well",
          "Yes",
          "Morning"
        ],
        "correctAnswerFr": "Bien",
        "optionsFr": [
          "Très bien",
          "Bien",
          "Oui",
          "Le matin"
        ],
        "explain": "\"Yie\" = Well.",
        "explainFr": "« Yie » = Bien."
      },
      {
        "id": "tw-s1b1-q7",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Mepa wo kyɛw, bue ɔpon no."
        }
      },
      {
        "id": "tw-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ papa\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ papa » ?",
        "correctAnswer": "Very good",
        "options": [
          "Morning",
          "No",
          "Did you sleep well?",
          "Very good"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Le matin",
          "Non",
          "Tu as bien dormi ?",
          "Très bien"
        ],
        "explain": "\"Ɛyɛ\" = it is good, \"papa\" = good, very good.",
        "explainFr": "« Ɛyɛ » = c'est bien, « papa » = bon, très bien."
      },
      {
        "id": "tw-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Daabi\" mean?",
        "questionFr": "Que veut dire « Daabi » ?",
        "correctAnswer": "No",
        "options": [
          "No",
          "Morning",
          "Very good",
          "I slept well"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Non",
          "Le matin",
          "Très bien",
          "J'ai bien dormi"
        ],
        "explain": "\"Daabi\" = No.",
        "explainFr": "« Daabi » = Non."
      },
      {
        "id": "tw-s1b1-q10",
        "type": "multiple-choice",
        "question": "Did you sleep badly? What can you answer?",
        "questionFr": "Tu as mal dormi ? Que peux-tu répondre ?",
        "correctAnswer": "Daabi, menndaa yie",
        "options": [
          "Daabi, menndaa yie",
          "Aane, medaa yie",
          "Medaase",
          "Da yie"
        ],
        "explain": "\"Daabi\" = no, \"menndaa yie\" = I did not sleep well (the n makes it NOT).",
        "explainFr": "« Daabi » = non, « menndaa yie » = je n'ai pas bien dormi."
      },
      {
        "id": "tw-s1b1-q11",
        "type": "multiple-choice",
        "question": "What does \"Aane\" mean?",
        "questionFr": "Que veut dire « Aane » ?",
        "correctAnswer": "Yes",
        "options": [
          "Yes",
          "Morning",
          "No",
          "Well"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Oui",
          "Le matin",
          "Non",
          "Bien"
        ],
        "explain": "\"Aane\" = Yes.",
        "explainFr": "« Aane » = Oui."
      },
      {
        "id": "tw-s1b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Twi?",
        "questionFr": "Comment dit-on « Oui » en twi ?",
        "correctAnswer": "Aane",
        "options": [
          "Yie",
          "Ɛyɛ papa",
          "Daabi",
          "Aane"
        ],
        "explain": "\"Aane\" = Yes.",
        "explainFr": "« Aane » = Oui."
      },
      {
        "id": "tw-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Maakye, me ba. Tena ase.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Maakye, me ba. Tena ase. »",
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
        "explain": "The elder greets you and says \"Tena ase\" = sit down.",
        "explainFr": "L'ancien te salue et dit « Tena ase » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Maakye, me ba. Tena ase.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I slept well\" in Twi?",
        "questionFr": "Comment dit-on « J'ai bien dormi » en twi ?",
        "correctAnswer": "Medaa yie",
        "options": [
          "Ɛyɛ papa",
          "Anɔpa",
          "Aane",
          "Medaa yie"
        ],
        "explain": "\"Medaa yie\" = I slept well.",
        "explainFr": "« Medaa yie » = J'ai bien dormi."
      },
      {
        "id": "tw-s1b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Did you sleep well?\" in Twi?",
        "questionFr": "Comment dit-on « Tu as bien dormi ? » en twi ?",
        "correctAnswer": "Wodaa yie?",
        "options": [
          "Ɛyɛ papa",
          "Yie",
          "Medaa yie",
          "Wodaa yie?"
        ],
        "explain": "\"Wo-daa yie?\" = did you sleep well?",
        "explainFr": "« Wodaa yie ? » = as-tu bien dormi ?"
      },
      {
        "id": "tw-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the elder: very good.",
        "questionFr": "Réponds à l'ancien : très bien.",
        "correctAnswer": "Ɛyɛ papa",
        "talk": {
          "who": "elder",
          "line": "Ɛnnɛ wo ho te sɛn?",
          "reply": "Ɛyɛ!"
        }
      },
      {
        "id": "tw-s1b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Well\" in Twi?",
        "questionFr": "Comment dit-on « Bien » en twi ?",
        "correctAnswer": "Yie",
        "options": [
          "Anɔpa",
          "Yie",
          "Ɛyɛ papa",
          "Medaa yie"
        ],
        "explain": "\"Yie\" = Well.",
        "explainFr": "« Yie » = Bien."
      },
      {
        "id": "tw-s1b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Twi?",
        "questionFr": "Comment dit-on « Non » en twi ?",
        "correctAnswer": "Daabi",
        "options": [
          "Yie",
          "Ɛyɛ papa",
          "Daabi",
          "Wodaa yie?"
        ],
        "explain": "\"Daabi\" = No.",
        "explainFr": "« Daabi » = Non."
      },
      {
        "id": "tw-s1b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Twi?",
        "questionFr": "Comment dit-on « Très bien » en twi ?",
        "correctAnswer": "Ɛyɛ papa",
        "options": [
          "Yie",
          "Ɛyɛ papa",
          "Daabi",
          "Wodaa yie?"
        ],
        "explain": "\"Ɛyɛ\" = it is good, \"papa\" = good, very good.",
        "explainFr": "« Ɛyɛ » = c'est bien, « papa » = bon, très bien."
      },
      {
        "id": "tw-s1b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Twi?",
        "questionFr": "Comment dit-on « Le matin » en twi ?",
        "correctAnswer": "Anɔpa",
        "options": [
          "Daabi",
          "Yie",
          "Medaa yie",
          "Anɔpa"
        ],
        "explain": "\"Anɔpa\" = Morning.",
        "explainFr": "« Anɔpa » = Le matin."
      }
    ]
  },
  {
    "id": "tw-s1b-2",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Maaha: the afternoon",
    "titleFr": "Maaha : l'après-midi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1b2-q1",
        "type": "multiple-choice",
        "question": "Midday heat. Ama comes in from the sun. What does she say?",
        "questionFr": "La chaleur de midi. Ama rentre du soleil. Que dit-elle ?",
        "correctAnswer": "Good afternoon! It is hot!",
        "options": [
          "Good afternoon! It is hot!",
          "Good morning! It is cold!",
          "Good night! It is late!",
          "Goodbye! It is raining!"
        ],
        "correctAnswerFr": "Bon après-midi ! Il fait chaud !",
        "optionsFr": [
          "Bon après-midi ! Il fait chaud !",
          "Bonjour ! Il fait froid !",
          "Bonne nuit ! Il est tard !",
          "Au revoir ! Il pleut !"
        ],
        "talk": {
          "who": "ada",
          "line": "Maaha! Ɛyɛ hyew!",
          "wave": true,
          "reply": "Yaa nua!"
        }
      },
      {
        "id": "tw-s1b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Maaha\" mean?",
        "questionFr": "Que veut dire « Maaha » ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Bring water",
          "Rest",
          "Good afternoon",
          "It is hot"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Apporte de l'eau",
          "Se reposer",
          "Bon après-midi",
          "Il fait chaud"
        ],
        "explain": "\"Maaha\" = good afternoon, from midday.",
        "explainFr": "« Maaha » = bon après-midi, à partir de midi."
      },
      {
        "id": "tw-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Awia\" mean?",
        "questionFr": "Que veut dire « Awia » ?",
        "correctAnswer": "Afternoon, sun",
        "options": [
          "Come here",
          "It is hot",
          "Good afternoon",
          "Afternoon, sun"
        ],
        "correctAnswerFr": "Après-midi, soleil",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Bon après-midi",
          "Après-midi, soleil"
        ],
        "explain": "\"Awia\" = Afternoon, sun.",
        "explainFr": "« Awia » = Après-midi, soleil."
      },
      {
        "id": "tw-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ hyew\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ hyew » ?",
        "correctAnswer": "It is hot",
        "options": [
          "Come here",
          "Rest",
          "Afternoon, sun",
          "It is hot"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Viens ici",
          "Se reposer",
          "Après-midi, soleil",
          "Il fait chaud"
        ],
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = Il fait chaud."
      },
      {
        "id": "tw-s1b2-q5",
        "type": "multiple-choice",
        "question": "Nana is in the shade. Kwabena says \"Nana, home.\" What does it mean?",
        "questionFr": "Nana est à l'ombre. Kwabena dit « Nana, home. » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Rest, grandfather",
        "options": [
          "Rest, grandfather",
          "Get up, grandfather",
          "Eat, grandfather",
          "Go home, grandfather"
        ],
        "correctAnswerFr": "Repose-toi, grand-père",
        "optionsFr": [
          "Repose-toi, grand-père",
          "Lève-toi, grand-père",
          "Mange, grand-père",
          "Rentre, grand-père"
        ],
        "explain": "\"Home\" (ho-meh) = rest, breathe; \"Nana\" = grandparent, the respectful word for an old person.",
        "explainFr": "« Home » = repose-toi ; « Nana » = grand-parent."
      },
      {
        "id": "tw-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Bra ha\" mean?",
        "questionFr": "Que veut dire « Bra ha » ?",
        "correctAnswer": "Come here",
        "options": [
          "Come here",
          "It is hot",
          "Bring water",
          "Good afternoon"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Apporte de l'eau",
          "Bon après-midi"
        ],
        "explain": "\"Bra\" = come, \"ha\" = here.",
        "explainFr": "« Bra » = viens, « ha » = ici."
      },
      {
        "id": "tw-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Fa nsuo bra\" mean?",
        "questionFr": "Que veut dire « Fa nsuo bra » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Come here",
          "Good afternoon",
          "Afternoon, sun",
          "Bring water"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Viens ici",
          "Bon après-midi",
          "Après-midi, soleil",
          "Apporte de l'eau"
        ],
        "explain": "\"Fa ... bra\" = take ... and come: bring.",
        "explainFr": "« Fa ... bra » = prends ... et viens : apporte."
      },
      {
        "id": "tw-s1b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Home\" mean?",
        "questionFr": "Que veut dire « Home » ?",
        "correctAnswer": "Rest",
        "options": [
          "Bring water",
          "Good afternoon",
          "Rest",
          "It is hot"
        ],
        "correctAnswerFr": "Se reposer",
        "optionsFr": [
          "Apporte de l'eau",
          "Bon après-midi",
          "Se reposer",
          "Il fait chaud"
        ],
        "explain": "\"Home\" = Rest.",
        "explainFr": "« Home » = Se reposer."
      },
      {
        "id": "tw-s1b2-q9",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Twi",
        "questionFr": "Écris « Il fait chaud » en twi",
        "correctAnswer": "Ɛyɛ hyew",
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = Il fait chaud."
      },
      {
        "id": "tw-s1b2-q10",
        "type": "type-answer",
        "question": "Type \"Good afternoon\" in Twi",
        "questionFr": "Écris « Bon après-midi » en twi",
        "correctAnswer": "Maaha",
        "explain": "\"Maaha\" = good afternoon, from midday.",
        "explainFr": "« Maaha » = bon après-midi, à partir de midi."
      },
      {
        "id": "tw-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Bra ha!\"",
        "questionFr": "Fais ce que dit Ama : « Bra ha! »",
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
        "explain": "\"Bra ha\" = come here.",
        "explainFr": "« Bra ha » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Bra ha!",
          "npc": "woman"
        }
      },
      {
        "id": "tw-s1b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Afternoon, sun\" in Twi?",
        "questionFr": "Comment dit-on « Après-midi, soleil » en twi ?",
        "correctAnswer": "Awia",
        "options": [
          "Bra ha",
          "Awia",
          "Fa nsuo bra",
          "Ɛyɛ hyew"
        ],
        "explain": "\"Awia\" = Afternoon, sun.",
        "explainFr": "« Awia » = Après-midi, soleil."
      },
      {
        "id": "tw-s1b2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Twi?",
        "questionFr": "Comment dit-on « Viens ici » en twi ?",
        "correctAnswer": "Bra ha",
        "options": [
          "Ɛyɛ hyew",
          "Bra ha",
          "Home",
          "Awia"
        ],
        "explain": "\"Bra\" = come, \"ha\" = here.",
        "explainFr": "« Bra » = viens, « ha » = ici."
      },
      {
        "id": "tw-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Mepa wo kyɛw, fa nsuo bra.\"",
        "questionFr": "Fais ce que dit Ama : « Mepa wo kyɛw, fa nsuo bra. »",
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
        "explain": "\"Fa nsuo bra\" = bring water.",
        "explainFr": "« Fa nsuo bra » = apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Mepa wo kyɛw, fa nsuo bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-s1b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Twi?",
        "questionFr": "Comment dit-on « Il fait chaud » en twi ?",
        "correctAnswer": "Ɛyɛ hyew",
        "options": [
          "Fa nsuo bra",
          "Awia",
          "Ɛyɛ hyew",
          "Home"
        ],
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = Il fait chaud."
      },
      {
        "id": "tw-s1b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Twi?",
        "questionFr": "Comment dit-on « Bon après-midi » en twi ?",
        "correctAnswer": "Maaha",
        "options": [
          "Home",
          "Fa nsuo bra",
          "Maaha",
          "Ɛyɛ hyew"
        ],
        "explain": "\"Maaha\" = good afternoon, from midday.",
        "explainFr": "« Maaha » = bon après-midi, à partir de midi."
      },
      {
        "id": "tw-s1b2-q17",
        "type": "multiple-choice",
        "question": "2 pm. You meet Kwabena on the path. Which greeting fits?",
        "questionFr": "14 h. Tu croises Kwabena sur le chemin. Quelle salutation convient ?",
        "correctAnswer": "Maaha",
        "options": [
          "Maaha",
          "Maakye",
          "Maadwo",
          "Da yie"
        ]
      },
      {
        "id": "tw-s1b2-q18",
        "type": "type-answer",
        "question": "Type \"Afternoon, sun\" in Twi",
        "questionFr": "Écris « Après-midi, soleil » en twi",
        "correctAnswer": "Awia",
        "explain": "\"Awia\" = Afternoon, sun.",
        "explainFr": "« Awia » = Après-midi, soleil."
      },
      {
        "id": "tw-s1b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Twi?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en twi ?",
        "correctAnswer": "Fa nsuo bra",
        "options": [
          "Ɛyɛ hyew",
          "Awia",
          "Bra ha",
          "Fa nsuo bra"
        ],
        "explain": "\"Fa ... bra\" = take ... and come: bring.",
        "explainFr": "« Fa ... bra » = prends ... et viens : apporte."
      },
      {
        "id": "tw-s1b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Twi?",
        "questionFr": "Comment dit-on « Se reposer » en twi ?",
        "correctAnswer": "Home",
        "options": [
          "Ɛyɛ hyew",
          "Fa nsuo bra",
          "Home",
          "Maaha"
        ],
        "explain": "\"Home\" = Rest.",
        "explainFr": "« Home » = Se reposer."
      }
    ]
  },
  {
    "id": "tw-s1b-3",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Maadwo, Da yie: evening and night",
    "titleFr": "Maadwo, Da yie : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Maadwo\" mean?",
        "questionFr": "Que veut dire « Maadwo » ?",
        "correctAnswer": "Good evening",
        "options": [
          "Evening",
          "Sleep well",
          "Good evening",
          "It is dark"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Le soir",
          "Dors bien",
          "Bonsoir",
          "Il fait sombre"
        ],
        "explain": "\"Maadwo\" = good evening, from about 4 pm.",
        "explainFr": "« Maadwo » = bonsoir, à partir de 16 h environ."
      },
      {
        "id": "tw-s1b3-q2",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Ɛyɛ sum\" = it is dark. Sɔ kanea no = light the lamp.",
        "explainFr": "« Ɛyɛ sum » = il fait sombre. Sɔ kanea no = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Ɛyɛ sum. Sɔ kanea no."
        }
      },
      {
        "id": "tw-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Anwummerɛ\" mean?",
        "questionFr": "Que veut dire « Anwummerɛ » ?",
        "correctAnswer": "Evening",
        "options": [
          "Night",
          "Evening",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "Le soir",
        "optionsFr": [
          "La nuit",
          "Le soir",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Anwummerɛ\" = Evening.",
        "explainFr": "« Anwummerɛ » = Le soir."
      },
      {
        "id": "tw-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Anadwo\" mean?",
        "questionFr": "Que veut dire « Anadwo » ?",
        "correctAnswer": "Night",
        "options": [
          "Night",
          "You too",
          "Evening",
          "I am tired"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "La nuit",
          "Toi aussi",
          "Le soir",
          "Je suis fatigué"
        ],
        "explain": "\"Anadwo\" = Night.",
        "explainFr": "« Anadwo » = La nuit."
      },
      {
        "id": "tw-s1b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Da yie\" mean?",
        "questionFr": "Que veut dire « Da yie » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "You too",
          "Sleep well",
          "It is dark",
          "I am tired"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Toi aussi",
          "Dors bien",
          "Il fait sombre",
          "Je suis fatigué"
        ],
        "explain": "\"Da\" = sleep, \"yie\" = well.",
        "explainFr": "« Da » = dors, « yie » = bien."
      },
      {
        "id": "tw-s1b3-q6",
        "type": "multiple-choice",
        "question": "Kwabena yawns: \"Mabrɛ.\" How is he?",
        "questionFr": "Kwabena bâille : « Mabrɛ. » Comment va-t-il ?",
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
          "line": "Mabrɛ."
        }
      },
      {
        "id": "tw-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ sum\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ sum » ?",
        "correctAnswer": "It is dark",
        "options": [
          "Night",
          "You too",
          "Good evening",
          "It is dark"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "La nuit",
          "Toi aussi",
          "Bonsoir",
          "Il fait sombre"
        ],
        "explain": "\"Ɛyɛ sum\" = It is dark.",
        "explainFr": "« Ɛyɛ sum » = Il fait sombre."
      },
      {
        "id": "tw-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Mabrɛ\" mean?",
        "questionFr": "Que veut dire « Mabrɛ » ?",
        "correctAnswer": "I am tired",
        "options": [
          "I am tired",
          "Sleep well",
          "It is dark",
          "Evening"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Je suis fatigué",
          "Dors bien",
          "Il fait sombre",
          "Le soir"
        ],
        "explain": "\"Mabrɛ\" = I am tired.",
        "explainFr": "« Mabrɛ » = Je suis fatigué."
      },
      {
        "id": "tw-s1b3-q9",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Da yie\" = sleep well.",
        "explainFr": "La nuit : ferme la porte, puis « Da yie » = dors bien.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "To ɔpon no mu. Da yie!"
        }
      },
      {
        "id": "tw-s1b3-q10",
        "type": "multiple-choice",
        "question": "What does \"Wo nso\" mean?",
        "questionFr": "Que veut dire « Wo nso » ?",
        "correctAnswer": "You too",
        "options": [
          "You too",
          "Evening",
          "Night",
          "It is dark"
        ],
        "correctAnswerFr": "Toi aussi",
        "optionsFr": [
          "Toi aussi",
          "Le soir",
          "La nuit",
          "Il fait sombre"
        ],
        "explain": "\"Wo nso\" = you too: the answer to Da yie.",
        "explainFr": "« Wo nso » = toi aussi : la réponse à Da yie."
      },
      {
        "id": "tw-s1b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Good evening\" in Twi?",
        "questionFr": "Comment dit-on « Bonsoir » en twi ?",
        "correctAnswer": "Maadwo",
        "options": [
          "Anadwo",
          "Ɛyɛ sum",
          "Da yie",
          "Maadwo"
        ],
        "explain": "\"Maadwo\" = good evening, from about 4 pm.",
        "explainFr": "« Maadwo » = bonsoir, à partir de 16 h environ."
      },
      {
        "id": "tw-s1b3-q12",
        "type": "multiple-choice",
        "question": "Ama says \"Da yie!\" What do you answer?",
        "questionFr": "Ama dit « Da yie ! » Que réponds-tu ?",
        "correctAnswer": "Wo nso",
        "options": [
          "Wo nso",
          "Maakye",
          "Maaha",
          "Kafra"
        ],
        "talk": {
          "who": "ada",
          "line": "Da yie!",
          "wave": true,
          "reply": "Wo nso!"
        }
      },
      {
        "id": "tw-s1b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Twi?",
        "questionFr": "Comment dit-on « La nuit » en twi ?",
        "correctAnswer": "Anadwo",
        "options": [
          "Anadwo",
          "Ɛyɛ sum",
          "Wo nso",
          "Maadwo"
        ],
        "explain": "\"Anadwo\" = Night.",
        "explainFr": "« Anadwo » = La nuit."
      },
      {
        "id": "tw-s1b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Twi?",
        "questionFr": "Comment dit-on « Je suis fatigué » en twi ?",
        "correctAnswer": "Mabrɛ",
        "options": [
          "Maadwo",
          "Ɛyɛ sum",
          "Mabrɛ",
          "Anwummerɛ"
        ],
        "explain": "\"Mabrɛ\" = I am tired.",
        "explainFr": "« Mabrɛ » = Je suis fatigué."
      },
      {
        "id": "tw-s1b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Twi?",
        "questionFr": "Comment dit-on « Il fait sombre » en twi ?",
        "correctAnswer": "Ɛyɛ sum",
        "options": [
          "Anwummerɛ",
          "Ɛyɛ sum",
          "Da yie",
          "Anadwo"
        ],
        "explain": "\"Ɛyɛ sum\" = It is dark.",
        "explainFr": "« Ɛyɛ sum » = Il fait sombre."
      },
      {
        "id": "tw-s1b3-q16",
        "type": "multiple-choice",
        "question": "6 pm. You meet Ama at the well. What do you say?",
        "questionFr": "18 h. Tu croises Ama au puits. Que dis-tu ?",
        "correctAnswer": "Maadwo",
        "options": [
          "Maakye",
          "Maaha",
          "Maadwo",
          "Da yie"
        ],
        "explain": "Evening: Maadwo. Going to bed: Da yie.",
        "explainFr": "Le soir : Maadwo. Au coucher : Da yie."
      },
      {
        "id": "tw-s1b3-q17",
        "type": "type-answer",
        "question": "Type \"Good evening\" in Twi",
        "questionFr": "Écris « Bonsoir » en twi",
        "correctAnswer": "Maadwo",
        "explain": "\"Maadwo\" = good evening, from about 4 pm.",
        "explainFr": "« Maadwo » = bonsoir, à partir de 16 h environ."
      },
      {
        "id": "tw-s1b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"You too\" in Twi?",
        "questionFr": "Comment dit-on « Toi aussi » en twi ?",
        "correctAnswer": "Wo nso",
        "options": [
          "Wo nso",
          "Mabrɛ",
          "Da yie",
          "Ɛyɛ sum"
        ],
        "explain": "\"Wo nso\" = you too: the answer to Da yie.",
        "explainFr": "« Wo nso » = toi aussi : la réponse à Da yie."
      },
      {
        "id": "tw-s1b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sleep well\" in Twi?",
        "questionFr": "Comment dit-on « Dors bien » en twi ?",
        "correctAnswer": "Da yie",
        "options": [
          "Mabrɛ",
          "Da yie",
          "Anadwo",
          "Ɛyɛ sum"
        ],
        "explain": "\"Da\" = sleep, \"yie\" = well.",
        "explainFr": "« Da » = dors, « yie » = bien."
      },
      {
        "id": "tw-s1b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Twi?",
        "questionFr": "Comment dit-on « Le soir » en twi ?",
        "correctAnswer": "Anwummerɛ",
        "options": [
          "Anwummerɛ",
          "Maadwo",
          "Da yie",
          "Ɛyɛ sum"
        ],
        "explain": "\"Anwummerɛ\" = Evening.",
        "explainFr": "« Anwummerɛ » = Le soir."
      }
    ]
  },
  {
    "id": "tw-s1b-4",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ɛnnɛ, ɔkyena, nnɛra: today, tomorrow, yesterday",
    "titleFr": "Ɛnnɛ, ɔkyena, nnɛra : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1b4-q1",
        "type": "multiple-choice",
        "question": "Kwabena says \"Yɛbɛhyia ɔkyena!\" When will you meet?",
        "questionFr": "Kwabena dit « Yɛbɛhyia ɔkyena ! » Quand vous verrez-vous ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Tomorrow",
          "Today",
          "Yesterday",
          "Never"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Hier",
          "Jamais"
        ],
        "talk": {
          "who": "ugo",
          "line": "Yɛbɛhyia ɔkyena!",
          "wave": true,
          "reply": "Aane!"
        }
      },
      {
        "id": "tw-s1b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Ɛnnɛ\" mean?",
        "questionFr": "Que veut dire « Ɛnnɛ » ?",
        "correctAnswer": "Today",
        "options": [
          "Tomorrow",
          "Today",
          "We will meet",
          "Yesterday"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Nous nous verrons",
          "Hier"
        ],
        "explain": "\"Ɛnnɛ\" = Today.",
        "explainFr": "« Ɛnnɛ » = Aujourd'hui."
      },
      {
        "id": "tw-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Ɔkyena\" mean?",
        "questionFr": "Que veut dire « Ɔkyena » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Basket",
          "Today",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Panier",
          "Aujourd'hui",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"Ɔkyena\": ky = a soft ch, aw-CHEH-na.",
        "explainFr": "« Ɔkyena » : ky = un tch doux."
      },
      {
        "id": "tw-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Nnɛra\" mean?",
        "questionFr": "Que veut dire « Nnɛra » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "We will meet",
          "Basket",
          "Stand up",
          "Yesterday"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Nous nous verrons",
          "Panier",
          "Lève-toi",
          "Hier"
        ],
        "explain": "\"Nnɛra\" = Yesterday.",
        "explainFr": "« Nnɛra » = Hier."
      },
      {
        "id": "tw-s1b4-q5",
        "type": "multiple-choice",
        "question": "\"Nnɛra mekɔɔ dwam.\" When did it happen?",
        "questionFr": "« Nnɛra mekɔɔ dwam. » Quand est-ce arrivé ?",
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
        "explain": "\"Nnɛra\" = yesterday, \"mekɔɔ\" = I went, \"dwam\" = to the market.",
        "explainFr": "« Nnɛra » = hier, « mekɔɔ » = je suis allé, « dwam » = au marché."
      },
      {
        "id": "tw-s1b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Yɛbɛhyia\" mean?",
        "questionFr": "Que veut dire « Yɛbɛhyia » ?",
        "correctAnswer": "We will meet",
        "options": [
          "We will meet",
          "Tomorrow",
          "Today",
          "Stand up"
        ],
        "correctAnswerFr": "Nous nous verrons",
        "optionsFr": [
          "Nous nous verrons",
          "Demain",
          "Aujourd'hui",
          "Lève-toi"
        ],
        "explain": "\"Yɛ-bɛ-hyia\" = we-will-meet.",
        "explainFr": "« Yɛ-bɛ-hyia » = nous-allons-nous voir."
      },
      {
        "id": "tw-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Yɛnkɔ\" mean?",
        "questionFr": "Que veut dire « Yɛnkɔ » ?",
        "correctAnswer": "Let's go",
        "options": [
          "We will meet",
          "Today",
          "Basket",
          "Let's go"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Nous nous verrons",
          "Aujourd'hui",
          "Panier",
          "Allons-y"
        ],
        "explain": "\"Yɛnkɔ\" = Let's go.",
        "explainFr": "« Yɛnkɔ » = Allons-y."
      },
      {
        "id": "tw-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Sɔre\" mean?",
        "questionFr": "Que veut dire « Sɔre » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Stand up",
          "We will meet",
          "Tomorrow",
          "Yesterday"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Lève-toi",
          "Nous nous verrons",
          "Demain",
          "Hier"
        ],
        "explain": "\"Sɔre\" = Stand up.",
        "explainFr": "« Sɔre » = Lève-toi."
      },
      {
        "id": "tw-s1b4-q9",
        "type": "multiple-choice",
        "question": "What does \"Kɛntɛn\" mean?",
        "questionFr": "Que veut dire « Kɛntɛn » ?",
        "correctAnswer": "Basket",
        "options": [
          "We will meet",
          "Yesterday",
          "Tomorrow",
          "Basket"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Nous nous verrons",
          "Hier",
          "Demain",
          "Panier"
        ],
        "explain": "\"Kɛntɛn\" = Basket.",
        "explainFr": "« Kɛntɛn » = Panier."
      },
      {
        "id": "tw-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Mepa wo kyɛw, soa me kɛntɛn no.\"",
        "questionFr": "Fais ce que dit Ama : « Mepa wo kyɛw, soa me kɛntɛn no. »",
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
        "explain": "\"Soa\" = carry (on the head), \"me kɛntɛn\" = my basket.",
        "explainFr": "« Soa » = porter (sur la tête), « me kɛntɛn » = mon panier.",
        "act": {
          "scene": "obi",
          "line": "Mepa wo kyɛw, soa me kɛntɛn no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-s1b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Twi?",
        "questionFr": "Comment dit-on « Panier » en twi ?",
        "correctAnswer": "Kɛntɛn",
        "options": [
          "Yɛnkɔ",
          "Sɔre",
          "Nnɛra",
          "Kɛntɛn"
        ],
        "explain": "\"Kɛntɛn\" = Basket.",
        "explainFr": "« Kɛntɛn » = Panier."
      },
      {
        "id": "tw-s1b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Twi?",
        "questionFr": "Comment dit-on « Hier » en twi ?",
        "correctAnswer": "Nnɛra",
        "options": [
          "Ɛnnɛ",
          "Yɛnkɔ",
          "Nnɛra",
          "Ɔkyena"
        ],
        "explain": "\"Nnɛra\" = Yesterday.",
        "explainFr": "« Nnɛra » = Hier."
      },
      {
        "id": "tw-s1b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Twi?",
        "questionFr": "Comment dit-on « Lève-toi » en twi ?",
        "correctAnswer": "Sɔre",
        "options": [
          "Sɔre",
          "Yɛnkɔ",
          "Ɔkyena",
          "Nnɛra"
        ],
        "explain": "\"Sɔre\" = Stand up.",
        "explainFr": "« Sɔre » = Lève-toi."
      },
      {
        "id": "tw-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Ɛnnɛ",
        "options": [
          "Ɛnnɛ",
          "Ɔkyena",
          "Nnɛra",
          "Anadwo"
        ]
      },
      {
        "id": "tw-s1b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"We will meet\" in Twi?",
        "questionFr": "Comment dit-on « Nous nous verrons » en twi ?",
        "correctAnswer": "Yɛbɛhyia",
        "options": [
          "Yɛbɛhyia",
          "Kɛntɛn",
          "Nnɛra",
          "Yɛnkɔ"
        ],
        "explain": "\"Yɛ-bɛ-hyia\" = we-will-meet.",
        "explainFr": "« Yɛ-bɛ-hyia » = nous-allons-nous voir."
      },
      {
        "id": "tw-s1b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Twi?",
        "questionFr": "Comment dit-on « Demain » en twi ?",
        "correctAnswer": "Ɔkyena",
        "options": [
          "Ɔkyena",
          "Yɛnkɔ",
          "Ɛnnɛ",
          "Kɛntɛn"
        ],
        "explain": "\"Ɔkyena\": ky = a soft ch, aw-CHEH-na.",
        "explainFr": "« Ɔkyena » : ky = un tch doux."
      },
      {
        "id": "tw-s1b4-q17",
        "type": "type-answer",
        "question": "Type \"Today\" in Twi",
        "questionFr": "Écris « Aujourd'hui » en twi",
        "correctAnswer": "Ɛnnɛ",
        "explain": "\"Ɛnnɛ\" = Today.",
        "explainFr": "« Ɛnnɛ » = Aujourd'hui."
      },
      {
        "id": "tw-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Kwabena says: \"Sɔre! Yɛnkɔ.\"",
        "questionFr": "Fais ce que dit Kwabena : « Sɔre! Yɛnkɔ. »",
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
        "explain": "\"Sɔre\" = stand up, \"yɛnkɔ\" = let us go.",
        "explainFr": "« Sɔre » = lève-toi, « yɛnkɔ » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Sɔre! Yɛnkɔ.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-s1b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Twi?",
        "questionFr": "Comment dit-on « Allons-y » en twi ?",
        "correctAnswer": "Yɛnkɔ",
        "options": [
          "Yɛbɛhyia",
          "Sɔre",
          "Nnɛra",
          "Yɛnkɔ"
        ],
        "explain": "\"Yɛnkɔ\" = Let's go.",
        "explainFr": "« Yɛnkɔ » = Allons-y."
      },
      {
        "id": "tw-s1b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Twi?",
        "questionFr": "Comment dit-on « Aujourd'hui » en twi ?",
        "correctAnswer": "Ɛnnɛ",
        "options": [
          "Ɛnnɛ",
          "Sɔre",
          "Kɛntɛn",
          "Yɛnkɔ"
        ],
        "explain": "\"Ɛnnɛ\" = Today.",
        "explainFr": "« Ɛnnɛ » = Aujourd'hui."
      }
    ]
  },
  {
    "id": "tw-s1b-5",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the day chest",
    "titleFr": "Révision : le coffre de la journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Ɛnnɛ\" mean?",
        "questionFr": "Que veut dire « Ɛnnɛ » ?",
        "correctAnswer": "Today",
        "options": [
          "Tomorrow",
          "Today",
          "We will meet",
          "Yesterday"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Nous nous verrons",
          "Hier"
        ],
        "explain": "\"Ɛnnɛ\" = Today.",
        "explainFr": "« Ɛnnɛ » = Aujourd'hui."
      },
      {
        "id": "tw-s1b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Awia\" mean?",
        "questionFr": "Que veut dire « Awia » ?",
        "correctAnswer": "Afternoon, sun",
        "options": [
          "Come here",
          "It is hot",
          "Good afternoon",
          "Afternoon, sun"
        ],
        "correctAnswerFr": "Après-midi, soleil",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Bon après-midi",
          "Après-midi, soleil"
        ],
        "explain": "\"Awia\" = Afternoon, sun.",
        "explainFr": "« Awia » = Après-midi, soleil."
      },
      {
        "id": "tw-s1b5-q3",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Bra ha!\"",
        "questionFr": "Fais ce que dit Ama : « Bra ha! »",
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
        "explain": "\"Bra ha\" = come here.",
        "explainFr": "« Bra ha » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Bra ha!",
          "npc": "woman"
        }
      },
      {
        "id": "tw-s1b5-q4",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ hyew\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ hyew » ?",
        "correctAnswer": "It is hot",
        "options": [
          "Come here",
          "Rest",
          "Afternoon, sun",
          "It is hot"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Viens ici",
          "Se reposer",
          "Après-midi, soleil",
          "Il fait chaud"
        ],
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = Il fait chaud."
      },
      {
        "id": "tw-s1b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Twi?",
        "questionFr": "Comment dit-on « Bon après-midi » en twi ?",
        "correctAnswer": "Maaha",
        "options": [
          "Home",
          "Fa nsuo bra",
          "Maaha",
          "Ɛyɛ hyew"
        ],
        "explain": "\"Maaha\" = good afternoon, from midday.",
        "explainFr": "« Maaha » = bon après-midi, à partir de midi."
      },
      {
        "id": "tw-s1b5-q6",
        "type": "multiple-choice",
        "question": "What does \"Anɔpa\" mean?",
        "questionFr": "Que veut dire « Anɔpa » ?",
        "correctAnswer": "Morning",
        "options": [
          "Very good",
          "Well",
          "Morning",
          "No"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Très bien",
          "Bien",
          "Le matin",
          "Non"
        ],
        "explain": "\"Anɔpa\" = Morning.",
        "explainFr": "« Anɔpa » = Le matin."
      },
      {
        "id": "tw-s1b5-q7",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Ɛyɛ sum\" = it is dark. Sɔ kanea no = light the lamp.",
        "explainFr": "« Ɛyɛ sum » = il fait sombre. Sɔ kanea no = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Ɛyɛ sum. Sɔ kanea no."
        }
      },
      {
        "id": "tw-s1b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ papa\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ papa » ?",
        "correctAnswer": "Very good",
        "options": [
          "Morning",
          "No",
          "Did you sleep well?",
          "Very good"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Le matin",
          "Non",
          "Tu as bien dormi ?",
          "Très bien"
        ],
        "explain": "\"Ɛyɛ\" = it is good, \"papa\" = good, very good.",
        "explainFr": "« Ɛyɛ » = c'est bien, « papa » = bon, très bien."
      },
      {
        "id": "tw-s1b5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Twi?",
        "questionFr": "Comment dit-on « Je suis fatigué » en twi ?",
        "correctAnswer": "Mabrɛ",
        "options": [
          "Maadwo",
          "Ɛyɛ sum",
          "Mabrɛ",
          "Anwummerɛ"
        ],
        "explain": "\"Mabrɛ\" = I am tired.",
        "explainFr": "« Mabrɛ » = Je suis fatigué."
      },
      {
        "id": "tw-s1b5-q10",
        "type": "multiple-choice",
        "question": "What does \"Aane\" mean?",
        "questionFr": "Que veut dire « Aane » ?",
        "correctAnswer": "Yes",
        "options": [
          "Yes",
          "Morning",
          "No",
          "Well"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Oui",
          "Le matin",
          "Non",
          "Bien"
        ],
        "explain": "\"Aane\" = Yes.",
        "explainFr": "« Aane » = Oui."
      },
      {
        "id": "tw-s1b5-q11",
        "type": "multiple-choice",
        "question": "What does \"Da yie\" mean?",
        "questionFr": "Que veut dire « Da yie » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "You too",
          "Sleep well",
          "It is dark",
          "I am tired"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Toi aussi",
          "Dors bien",
          "Il fait sombre",
          "Je suis fatigué"
        ],
        "explain": "\"Da\" = sleep, \"yie\" = well.",
        "explainFr": "« Da » = dors, « yie » = bien."
      },
      {
        "id": "tw-s1b5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Twi?",
        "questionFr": "Comment dit-on « Il fait chaud » en twi ?",
        "correctAnswer": "Ɛyɛ hyew",
        "options": [
          "Fa nsuo bra",
          "Awia",
          "Ɛyɛ hyew",
          "Home"
        ],
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = Il fait chaud."
      },
      {
        "id": "tw-s1b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Twi?",
        "questionFr": "Comment dit-on « Non » en twi ?",
        "correctAnswer": "Daabi",
        "options": [
          "Yie",
          "Ɛyɛ papa",
          "Daabi",
          "Wodaa yie?"
        ],
        "explain": "\"Daabi\" = No.",
        "explainFr": "« Daabi » = Non."
      },
      {
        "id": "tw-s1b5-q14",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Mepa wo kyɛw, soa me kɛntɛn no.\"",
        "questionFr": "Fais ce que dit Ama : « Mepa wo kyɛw, soa me kɛntɛn no. »",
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
        "explain": "\"Soa\" = carry (on the head), \"me kɛntɛn\" = my basket.",
        "explainFr": "« Soa » = porter (sur la tête), « me kɛntɛn » = mon panier.",
        "act": {
          "scene": "obi",
          "line": "Mepa wo kyɛw, soa me kɛntɛn no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-s1b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"We will meet\" in Twi?",
        "questionFr": "Comment dit-on « Nous nous verrons » en twi ?",
        "correctAnswer": "Yɛbɛhyia",
        "options": [
          "Yɛbɛhyia",
          "Kɛntɛn",
          "Nnɛra",
          "Yɛnkɔ"
        ],
        "explain": "\"Yɛ-bɛ-hyia\" = we-will-meet.",
        "explainFr": "« Yɛ-bɛ-hyia » = nous-allons-nous voir."
      },
      {
        "id": "tw-s1b5-q16",
        "type": "multiple-choice",
        "question": "6 pm. You meet Ama at the well. What do you say?",
        "questionFr": "18 h. Tu croises Ama au puits. Que dis-tu ?",
        "correctAnswer": "Maadwo",
        "options": [
          "Maakye",
          "Maaha",
          "Maadwo",
          "Da yie"
        ],
        "explain": "Evening: Maadwo. Going to bed: Da yie.",
        "explainFr": "Le soir : Maadwo. Au coucher : Da yie."
      },
      {
        "id": "tw-s1b5-q17",
        "type": "multiple-choice",
        "question": "What does \"Ɔkyena\" mean?",
        "questionFr": "Que veut dire « Ɔkyena » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Basket",
          "Today",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Panier",
          "Aujourd'hui",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"Ɔkyena\": ky = a soft ch, aw-CHEH-na.",
        "explainFr": "« Ɔkyena » : ky = un tch doux."
      },
      {
        "id": "tw-s1b5-q18",
        "type": "multiple-choice",
        "question": "What does \"Nnɛra\" mean?",
        "questionFr": "Que veut dire « Nnɛra » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "We will meet",
          "Basket",
          "Stand up",
          "Yesterday"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Nous nous verrons",
          "Panier",
          "Lève-toi",
          "Hier"
        ],
        "explain": "\"Nnɛra\" = Yesterday.",
        "explainFr": "« Nnɛra » = Hier."
      },
      {
        "id": "tw-s1b5-q19",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Mepa wo kyɛw, bue ɔpon no."
        }
      },
      {
        "id": "tw-s1b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ sum\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ sum » ?",
        "correctAnswer": "It is dark",
        "options": [
          "Night",
          "You too",
          "Good evening",
          "It is dark"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "La nuit",
          "Toi aussi",
          "Bonsoir",
          "Il fait sombre"
        ],
        "explain": "\"Ɛyɛ sum\" = It is dark.",
        "explainFr": "« Ɛyɛ sum » = Il fait sombre."
      }
    ]
  },
  {
    "id": "tw-s1b-6",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Da mu nyinaa: a day of greetings",
    "titleFr": "Da mu nyinaa : une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning. Kwabena asks \"Wodaa yie?\" What do you answer?",
        "questionFr": "Le matin. Kwabena demande « Wodaa yie ? » Que réponds-tu ?",
        "correctAnswer": "Aane, medaa yie",
        "options": [
          "Aane, medaa yie",
          "Da yie",
          "Maadwo",
          "Kafra"
        ],
        "talk": {
          "who": "ugo",
          "line": "Wodaa yie?",
          "wave": true,
          "reply": "Ɛyɛ!"
        }
      },
      {
        "id": "tw-s1b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Sɔre\" mean?",
        "questionFr": "Que veut dire « Sɔre » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Stand up",
          "We will meet",
          "Tomorrow",
          "Yesterday"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Lève-toi",
          "Nous nous verrons",
          "Demain",
          "Hier"
        ],
        "explain": "\"Sɔre\" = Stand up.",
        "explainFr": "« Sɔre » = Lève-toi."
      },
      {
        "id": "tw-s1b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"I slept well\" in Twi?",
        "questionFr": "Comment dit-on « J'ai bien dormi » en twi ?",
        "correctAnswer": "Medaa yie",
        "options": [
          "Ɛyɛ papa",
          "Anɔpa",
          "Aane",
          "Medaa yie"
        ],
        "explain": "\"Medaa yie\" = I slept well.",
        "explainFr": "« Medaa yie » = J'ai bien dormi."
      },
      {
        "id": "tw-s1b6-q4",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is daylight: put out the lamp.",
        "explainFr": "Il fait jour : éteins la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Ahyɛmu. Dum kanea no."
        }
      },
      {
        "id": "tw-s1b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Twi?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en twi ?",
        "correctAnswer": "Fa nsuo bra",
        "options": [
          "Ɛyɛ hyew",
          "Awia",
          "Bra ha",
          "Fa nsuo bra"
        ],
        "explain": "\"Fa ... bra\" = take ... and come: bring.",
        "explainFr": "« Fa ... bra » = prends ... et viens : apporte."
      },
      {
        "id": "tw-s1b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Twi?",
        "questionFr": "Comment dit-on « Non » en twi ?",
        "correctAnswer": "Daabi",
        "options": [
          "Yie",
          "Ɛyɛ papa",
          "Daabi",
          "Wodaa yie?"
        ],
        "explain": "\"Daabi\" = No.",
        "explainFr": "« Daabi » = Non."
      },
      {
        "id": "tw-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Me ba, mepa wo kyɛw, fa nsuo bra.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Me ba, mepa wo kyɛw, fa nsuo bra. »",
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
        "explain": "The elder asks for water.",
        "explainFr": "L'ancien demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Me ba, mepa wo kyɛw, fa nsuo bra.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1b6-q8",
        "type": "multiple-choice",
        "question": "2 pm. You meet Kwabena on the path. Which greeting fits?",
        "questionFr": "14 h. Tu croises Kwabena sur le chemin. Quelle salutation convient ?",
        "correctAnswer": "Maaha",
        "options": [
          "Maaha",
          "Maakye",
          "Maadwo",
          "Da yie"
        ]
      },
      {
        "id": "tw-s1b6-q9",
        "type": "multiple-choice",
        "question": "What does \"Bra ha\" mean?",
        "questionFr": "Que veut dire « Bra ha » ?",
        "correctAnswer": "Come here",
        "options": [
          "Come here",
          "It is hot",
          "Bring water",
          "Good afternoon"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Apporte de l'eau",
          "Bon après-midi"
        ],
        "explain": "\"Bra\" = come, \"ha\" = here.",
        "explainFr": "« Bra » = viens, « ha » = ici."
      },
      {
        "id": "tw-s1b6-q10",
        "type": "multiple-choice",
        "question": "1 pm: Ama comes by.",
        "questionFr": "13 h : Ama passe.",
        "correctAnswer": "Maaha",
        "options": [
          "Maakye",
          "Maaha",
          "Maadwo",
          "Da yie"
        ],
        "talk": {
          "who": "ada",
          "line": "Maaha!",
          "wave": true
        }
      },
      {
        "id": "tw-s1b6-q11",
        "type": "multiple-choice",
        "question": "What does \"Yɛnkɔ\" mean?",
        "questionFr": "Que veut dire « Yɛnkɔ » ?",
        "correctAnswer": "Let's go",
        "options": [
          "We will meet",
          "Today",
          "Basket",
          "Let's go"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Nous nous verrons",
          "Aujourd'hui",
          "Panier",
          "Allons-y"
        ],
        "explain": "\"Yɛnkɔ\" = Let's go.",
        "explainFr": "« Yɛnkɔ » = Allons-y."
      },
      {
        "id": "tw-s1b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Medaa yie\" mean?",
        "questionFr": "Que veut dire « Medaa yie » ?",
        "correctAnswer": "I slept well",
        "options": [
          "No",
          "I slept well",
          "Very good",
          "Morning"
        ],
        "correctAnswerFr": "J'ai bien dormi",
        "optionsFr": [
          "Non",
          "J'ai bien dormi",
          "Très bien",
          "Le matin"
        ],
        "explain": "\"Medaa yie\" = I slept well.",
        "explainFr": "« Medaa yie » = J'ai bien dormi."
      },
      {
        "id": "tw-s1b6-q13",
        "type": "multiple-choice",
        "question": "7 pm: Nana Owusu walks past.",
        "questionFr": "19 h : Nana Owusu passe.",
        "correctAnswer": "Maadwo",
        "options": [
          "Maakye",
          "Maaha",
          "Maadwo",
          "Da yie"
        ]
      },
      {
        "id": "tw-s1b6-q14",
        "type": "multiple-choice",
        "question": "Nana is in the shade. Kwabena says \"Nana, home.\" What does it mean?",
        "questionFr": "Nana est à l'ombre. Kwabena dit « Nana, home. » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Rest, grandfather",
        "options": [
          "Rest, grandfather",
          "Get up, grandfather",
          "Eat, grandfather",
          "Go home, grandfather"
        ],
        "correctAnswerFr": "Repose-toi, grand-père",
        "optionsFr": [
          "Repose-toi, grand-père",
          "Lève-toi, grand-père",
          "Mange, grand-père",
          "Rentre, grand-père"
        ],
        "explain": "\"Home\" (ho-meh) = rest, breathe; \"Nana\" = grandparent, the respectful word for an old person.",
        "explainFr": "« Home » = repose-toi ; « Nana » = grand-parent."
      },
      {
        "id": "tw-s1b6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Twi?",
        "questionFr": "Comment dit-on « Demain » en twi ?",
        "correctAnswer": "Ɔkyena",
        "options": [
          "Ɔkyena",
          "Yɛnkɔ",
          "Ɛnnɛ",
          "Kɛntɛn"
        ],
        "explain": "\"Ɔkyena\": ky = a soft ch, aw-CHEH-na.",
        "explainFr": "« Ɔkyena » : ky = un tch doux."
      },
      {
        "id": "tw-s1b6-q16",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Ɛyɛ sum. Sɔ kanea no."
        }
      },
      {
        "id": "tw-s1b6-q17",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Ɛnnɛ",
        "options": [
          "Ɛnnɛ",
          "Ɔkyena",
          "Nnɛra",
          "Anadwo"
        ]
      },
      {
        "id": "tw-s1b6-q18",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ hyew\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ hyew » ?",
        "correctAnswer": "It is hot",
        "options": [
          "Come here",
          "Rest",
          "Afternoon, sun",
          "It is hot"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Viens ici",
          "Se reposer",
          "Après-midi, soleil",
          "Il fait chaud"
        ],
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = Il fait chaud."
      },
      {
        "id": "tw-s1b6-q19",
        "type": "multiple-choice",
        "question": "Night. Ama says \"Da yie!\" What do you answer?",
        "questionFr": "La nuit. Ama dit « Da yie ! » Que réponds-tu ?",
        "correctAnswer": "Wo nso",
        "options": [
          "Wo nso",
          "Maakye",
          "Maaha",
          "Kafra"
        ],
        "talk": {
          "who": "ada",
          "line": "Da yie!",
          "wave": true
        }
      },
      {
        "id": "tw-s1b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Ɔkyena\" mean?",
        "questionFr": "Que veut dire « Ɔkyena » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Basket",
          "Today",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Panier",
          "Aujourd'hui",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"Ɔkyena\": ky = a soft ch, aw-CHEH-na.",
        "explainFr": "« Ɔkyena » : ky = un tch doux."
      }
    ]
  },
  {
    "id": "tw-s1b-7",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The greetings test",
    "titleFr": "L'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1b7-q1",
        "type": "multiple-choice",
        "question": "The greetings test. Nana Owusu says \"Maakye!\" What is the best answer?",
        "questionFr": "L'épreuve des salutations. Nana Owusu dit « Maakye ! » Quelle est la meilleure réponse ?",
        "correctAnswer": "Yaa nana",
        "options": [
          "Yaa nana",
          "Yaa nua",
          "Da yie",
          "Daabi"
        ],
        "explain": "He is an elder, so \"Yaa nana\". \"Yaa nua\" is for someone your age.",
        "explainFr": "C'est un ancien, donc « Yaa nana ». « Yaa nua » est pour quelqu'un de ton âge.",
        "talk": {
          "who": "elder",
          "line": "Maakye!",
          "wave": true,
          "reply": "Ɛyɛ!"
        }
      },
      {
        "id": "tw-s1b7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Twi?",
        "questionFr": "Comment dit-on « Demain » en twi ?",
        "correctAnswer": "Ɔkyena",
        "options": [
          "Ɔkyena",
          "Yɛnkɔ",
          "Ɛnnɛ",
          "Kɛntɛn"
        ],
        "explain": "\"Ɔkyena\": ky = a soft ch, aw-CHEH-na.",
        "explainFr": "« Ɔkyena » : ky = un tch doux."
      },
      {
        "id": "tw-s1b7-m2",
        "type": "multiple-choice",
        "question": "What does \"Yie\" mean?",
        "questionFr": "Que veut dire « Yie » ?",
        "correctAnswer": "Well",
        "options": [
          "Very good",
          "Well",
          "Yes",
          "Morning"
        ],
        "correctAnswerFr": "Bien",
        "optionsFr": [
          "Très bien",
          "Bien",
          "Oui",
          "Le matin"
        ],
        "explain": "\"Yie\" = Well.",
        "explainFr": "« Yie » = Bien."
      },
      {
        "id": "tw-s1b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Medaa yie\" mean?",
        "questionFr": "Que veut dire « Medaa yie » ?",
        "correctAnswer": "I slept well",
        "options": [
          "No",
          "I slept well",
          "Very good",
          "Morning"
        ],
        "correctAnswerFr": "J'ai bien dormi",
        "optionsFr": [
          "Non",
          "J'ai bien dormi",
          "Très bien",
          "Le matin"
        ],
        "explain": "\"Medaa yie\" = I slept well.",
        "explainFr": "« Medaa yie » = J'ai bien dormi."
      },
      {
        "id": "tw-s1b7-m4",
        "type": "multiple-choice",
        "question": "What does \"Anwummerɛ\" mean?",
        "questionFr": "Que veut dire « Anwummerɛ » ?",
        "correctAnswer": "Evening",
        "options": [
          "Night",
          "Evening",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "Le soir",
        "optionsFr": [
          "La nuit",
          "Le soir",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Anwummerɛ\" = Evening.",
        "explainFr": "« Anwummerɛ » = Le soir."
      },
      {
        "id": "tw-s1b7-m5",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is daylight: put out the lamp.",
        "explainFr": "Il fait jour : éteins la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Ahyɛmu. Dum kanea no."
        }
      },
      {
        "id": "tw-s1b7-m6",
        "type": "multiple-choice",
        "question": "Nana is in the shade. Kwabena says \"Nana, home.\" What does it mean?",
        "questionFr": "Nana est à l'ombre. Kwabena dit « Nana, home. » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Rest, grandfather",
        "options": [
          "Rest, grandfather",
          "Get up, grandfather",
          "Eat, grandfather",
          "Go home, grandfather"
        ],
        "correctAnswerFr": "Repose-toi, grand-père",
        "optionsFr": [
          "Repose-toi, grand-père",
          "Lève-toi, grand-père",
          "Mange, grand-père",
          "Rentre, grand-père"
        ],
        "explain": "\"Home\" (ho-meh) = rest, breathe; \"Nana\" = grandparent, the respectful word for an old person.",
        "explainFr": "« Home » = repose-toi ; « Nana » = grand-parent."
      },
      {
        "id": "tw-s1b7-m7",
        "type": "multiple-choice",
        "question": "What does \"Maaha\" mean?",
        "questionFr": "Que veut dire « Maaha » ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Bring water",
          "Rest",
          "Good afternoon",
          "It is hot"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Apporte de l'eau",
          "Se reposer",
          "Bon après-midi",
          "Il fait chaud"
        ],
        "explain": "\"Maaha\" = good afternoon, from midday.",
        "explainFr": "« Maaha » = bon après-midi, à partir de midi."
      },
      {
        "id": "tw-s1b7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Twi?",
        "questionFr": "Comment dit-on « Hier » en twi ?",
        "correctAnswer": "Nnɛra",
        "options": [
          "Ɛnnɛ",
          "Yɛnkɔ",
          "Nnɛra",
          "Ɔkyena"
        ],
        "explain": "\"Nnɛra\" = Yesterday.",
        "explainFr": "« Nnɛra » = Hier."
      },
      {
        "id": "tw-s1b7-m9",
        "type": "multiple-choice",
        "question": "What does \"Da yie\" mean?",
        "questionFr": "Que veut dire « Da yie » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "You too",
          "Sleep well",
          "It is dark",
          "I am tired"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Toi aussi",
          "Dors bien",
          "Il fait sombre",
          "Je suis fatigué"
        ],
        "explain": "\"Da\" = sleep, \"yie\" = well.",
        "explainFr": "« Da » = dors, « yie » = bien."
      },
      {
        "id": "tw-s1b7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Twi?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en twi ?",
        "correctAnswer": "Fa nsuo bra",
        "options": [
          "Ɛyɛ hyew",
          "Awia",
          "Bra ha",
          "Fa nsuo bra"
        ],
        "explain": "\"Fa ... bra\" = take ... and come: bring.",
        "explainFr": "« Fa ... bra » = prends ... et viens : apporte."
      },
      {
        "id": "tw-s1b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Twi?",
        "questionFr": "Comment dit-on « La nuit » en twi ?",
        "correctAnswer": "Anadwo",
        "options": [
          "Anadwo",
          "Ɛyɛ sum",
          "Wo nso",
          "Maadwo"
        ],
        "explain": "\"Anadwo\" = Night.",
        "explainFr": "« Anadwo » = La nuit."
      },
      {
        "id": "tw-s1b7-m12",
        "type": "multiple-choice",
        "question": "What does \"Aane\" mean?",
        "questionFr": "Que veut dire « Aane » ?",
        "correctAnswer": "Yes",
        "options": [
          "Yes",
          "Morning",
          "No",
          "Well"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Oui",
          "Le matin",
          "Non",
          "Bien"
        ],
        "explain": "\"Aane\" = Yes.",
        "explainFr": "« Aane » = Oui."
      },
      {
        "id": "tw-s1b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Twi?",
        "questionFr": "Comment dit-on « Allons-y » en twi ?",
        "correctAnswer": "Yɛnkɔ",
        "options": [
          "Yɛbɛhyia",
          "Sɔre",
          "Nnɛra",
          "Yɛnkɔ"
        ],
        "explain": "\"Yɛnkɔ\" = Let's go.",
        "explainFr": "« Yɛnkɔ » = Allons-y."
      },
      {
        "id": "tw-s1b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Twi?",
        "questionFr": "Comment dit-on « Lève-toi » en twi ?",
        "correctAnswer": "Sɔre",
        "options": [
          "Sɔre",
          "Yɛnkɔ",
          "Ɔkyena",
          "Nnɛra"
        ],
        "explain": "\"Sɔre\" = Stand up.",
        "explainFr": "« Sɔre » = Lève-toi."
      },
      {
        "id": "tw-s1b7-m15",
        "type": "multiple-choice",
        "question": "Ama asks you to do something. Tap it in her room.",
        "questionFr": "Ama te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Ɛyɛ sum. Sɔ kanea no."
        }
      },
      {
        "id": "tw-s1b7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Twi?",
        "questionFr": "Comment dit-on « Je suis fatigué » en twi ?",
        "correctAnswer": "Mabrɛ",
        "options": [
          "Maadwo",
          "Ɛyɛ sum",
          "Mabrɛ",
          "Anwummerɛ"
        ],
        "explain": "\"Mabrɛ\" = I am tired.",
        "explainFr": "« Mabrɛ » = Je suis fatigué."
      },
      {
        "id": "tw-s1b7-m17",
        "type": "multiple-choice",
        "question": "What does \"Anɔpa\" mean?",
        "questionFr": "Que veut dire « Anɔpa » ?",
        "correctAnswer": "Morning",
        "options": [
          "Very good",
          "Well",
          "Morning",
          "No"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Très bien",
          "Bien",
          "Le matin",
          "Non"
        ],
        "explain": "\"Anɔpa\" = Morning.",
        "explainFr": "« Anɔpa » = Le matin."
      },
      {
        "id": "tw-s1b7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Twi?",
        "questionFr": "Comment dit-on « Se reposer » en twi ?",
        "correctAnswer": "Home",
        "options": [
          "Ɛyɛ hyew",
          "Fa nsuo bra",
          "Home",
          "Maaha"
        ],
        "explain": "\"Home\" = Rest.",
        "explainFr": "« Home » = Se reposer."
      },
      {
        "id": "tw-s1b7-q20",
        "type": "multiple-choice",
        "question": "The elder nods: \"Wonim nkyia no!\" What does he say?",
        "questionFr": "L'ancien hoche la tête : « Wonim nkyia no ! » Que dit-il ?",
        "correctAnswer": "You know the greetings!",
        "options": [
          "You know the greetings!",
          "You are late!",
          "Go to school!",
          "Bring water!"
        ],
        "correctAnswerFr": "Tu connais les salutations !",
        "optionsFr": [
          "Tu connais les salutations !",
          "Tu es en retard !",
          "Va à l'école !",
          "Apporte de l'eau !"
        ],
        "explain": "\"Wonim\" = you know, \"nkyia\" = greetings.",
        "explainFr": "« Wonim » = tu connais, « nkyia » = salutations.",
        "talk": {
          "who": "elder",
          "line": "Wonim nkyia no!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "tw-s1c-1",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Agya, Ɛna, Nana: who greeted you?",
    "titleFr": "Agya, Ɛna, Nana : qui t'a salué ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1c1-q1",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"Maakye!\" What do you answer?",
        "questionFr": "Une femme plus âgée te salue : « Maakye ! » Que réponds-tu ?",
        "correctAnswer": "Yaa ɛna",
        "options": [
          "Yaa ɛna",
          "Yaa nua",
          "Yaa agya",
          "Medaase"
        ],
        "explain": "The answer names who greeted you: an older woman = \"Yaa ɛna\".",
        "explainFr": "La réponse nomme qui t'a salué : une femme plus âgée = « Yaa ɛna »."
      },
      {
        "id": "tw-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Agya\" mean?",
        "questionFr": "Que veut dire « Agya » ?",
        "correctAnswer": "Father, sir",
        "options": [
          "Reply to an older woman",
          "Reply to an elder",
          "Father, sir",
          "Reply to an older man"
        ],
        "correctAnswerFr": "Père, monsieur",
        "optionsFr": [
          "Réponse à une femme âgée",
          "Réponse à un ancien",
          "Père, monsieur",
          "Réponse à un homme âgé"
        ],
        "explain": "\"Agya\" = father; also how you call an older man.",
        "explainFr": "« Agya » = père ; aussi pour appeler un homme plus âgé."
      },
      {
        "id": "tw-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ɛna\" mean?",
        "questionFr": "Que veut dire « Ɛna » ?",
        "correctAnswer": "Mother, madam",
        "options": [
          "Father, sir",
          "Grandparent, chief",
          "Mother, madam",
          "Reply to an older woman"
        ],
        "correctAnswerFr": "Mère, madame",
        "optionsFr": [
          "Père, monsieur",
          "Grand-parent, chef",
          "Mère, madame",
          "Réponse à une femme âgée"
        ],
        "explain": "\"Ɛna\" = mother; also how you call an older woman (or Maame).",
        "explainFr": "« Ɛna » = mère ; aussi pour une femme plus âgée (ou Maame)."
      },
      {
        "id": "tw-s1c1-q4",
        "type": "multiple-choice",
        "question": "Kwabena's father greets you: \"Maaha!\" What do you answer?",
        "questionFr": "Le père de Kwabena te salue : « Maaha ! » Que réponds-tu ?",
        "correctAnswer": "Yaa agya",
        "options": [
          "Yaa agya",
          "Yaa ɛna",
          "Yaa nua",
          "Da yie"
        ]
      },
      {
        "id": "tw-s1c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Nana\" mean?",
        "questionFr": "Que veut dire « Nana » ?",
        "correctAnswer": "Grandparent, chief",
        "options": [
          "Reply to an elder",
          "Reply to an older man",
          "Grandparent, chief",
          "Reply to an older woman"
        ],
        "correctAnswerFr": "Grand-parent, chef",
        "optionsFr": [
          "Réponse à un ancien",
          "Réponse à un homme âgé",
          "Grand-parent, chef",
          "Réponse à une femme âgée"
        ],
        "explain": "\"Nana\" = grandparent, and the title of a chief.",
        "explainFr": "« Nana » = grand-parent, et le titre d'un chef."
      },
      {
        "id": "tw-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Yaa agya\" mean?",
        "questionFr": "Que veut dire « Yaa agya » ?",
        "correctAnswer": "Reply to an older man",
        "options": [
          "Reply to an older woman",
          "My child",
          "Reply to an elder",
          "Reply to an older man"
        ],
        "correctAnswerFr": "Réponse à un homme âgé",
        "optionsFr": [
          "Réponse à une femme âgée",
          "Mon enfant",
          "Réponse à un ancien",
          "Réponse à un homme âgé"
        ],
        "explain": "\"Yaa agya\" = Reply to an older man.",
        "explainFr": "« Yaa agya » = Réponse à un homme âgé."
      },
      {
        "id": "tw-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Yaa ɛna\" mean?",
        "questionFr": "Que veut dire « Yaa ɛna » ?",
        "correctAnswer": "Reply to an older woman",
        "options": [
          "Reply to an older woman",
          "Mother, madam",
          "Reply to an elder",
          "Father, sir"
        ],
        "correctAnswerFr": "Réponse à une femme âgée",
        "optionsFr": [
          "Réponse à une femme âgée",
          "Mère, madame",
          "Réponse à un ancien",
          "Père, monsieur"
        ],
        "explain": "\"Yaa ɛna\" = Reply to an older woman.",
        "explainFr": "« Yaa ɛna » = Réponse à une femme âgée."
      },
      {
        "id": "tw-s1c1-q8",
        "type": "multiple-choice",
        "question": "Nana Owusu greets you. What do you answer?",
        "questionFr": "Nana Owusu te salue. Que réponds-tu ?",
        "correctAnswer": "Yaa nana",
        "options": [
          "Yaa nana",
          "Yaa nua",
          "Wo nso",
          "Kafra"
        ],
        "talk": {
          "who": "elder",
          "line": "Maadwo, me ba!",
          "wave": true,
          "reply": "Ɛyɛ!"
        }
      },
      {
        "id": "tw-s1c1-q9",
        "type": "multiple-choice",
        "question": "What does \"Yaa nana\" mean?",
        "questionFr": "Que veut dire « Yaa nana » ?",
        "correctAnswer": "Reply to an elder",
        "options": [
          "My child",
          "Mother, madam",
          "Reply to an older woman",
          "Reply to an elder"
        ],
        "correctAnswerFr": "Réponse à un ancien",
        "optionsFr": [
          "Mon enfant",
          "Mère, madame",
          "Réponse à une femme âgée",
          "Réponse à un ancien"
        ],
        "explain": "\"Yaa nana\" = Reply to an elder.",
        "explainFr": "« Yaa nana » = Réponse à un ancien."
      },
      {
        "id": "tw-s1c1-q10",
        "type": "multiple-choice",
        "question": "What does \"Me ba\" mean?",
        "questionFr": "Que veut dire « Me ba » ?",
        "correctAnswer": "My child",
        "options": [
          "Reply to an elder",
          "Mother, madam",
          "My child",
          "Grandparent, chief"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Réponse à un ancien",
          "Mère, madame",
          "Mon enfant",
          "Grand-parent, chef"
        ],
        "explain": "\"Me ba\" = My child.",
        "explainFr": "« Me ba » = Mon enfant."
      },
      {
        "id": "tw-s1c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Twi?",
        "questionFr": "Comment dit-on « Père, monsieur » en twi ?",
        "correctAnswer": "Agya",
        "options": [
          "Yaa agya",
          "Yaa nana",
          "Yaa ɛna",
          "Agya"
        ],
        "explain": "\"Agya\" = father; also how you call an older man.",
        "explainFr": "« Agya » = père ; aussi pour appeler un homme plus âgé."
      },
      {
        "id": "tw-s1c1-q12",
        "type": "multiple-choice",
        "question": "Why do people call a chief \"Nana\"?",
        "questionFr": "Pourquoi appelle-t-on un chef « Nana » ?",
        "correctAnswer": "Nana is the respect title of chiefs and grandparents",
        "options": [
          "Nana is the respect title of chiefs and grandparents",
          "It is his first name",
          "It means \"go away\"",
          "It is a joke"
        ],
        "correctAnswerFr": "Nana est le titre de respect des chefs et des grands-parents",
        "optionsFr": [
          "Nana est le titre de respect des chefs et des grands-parents",
          "C'est son prénom",
          "Ça veut dire « va-t-en »",
          "C'est une blague"
        ]
      },
      {
        "id": "tw-s1c1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Mother, madam\" in Twi?",
        "questionFr": "Comment dit-on « Mère, madame » en twi ?",
        "correctAnswer": "Ɛna",
        "options": [
          "Agya",
          "Me ba",
          "Ɛna",
          "Nana"
        ],
        "explain": "\"Ɛna\" = mother; also how you call an older woman (or Maame).",
        "explainFr": "« Ɛna » = mère ; aussi pour une femme plus âgée (ou Maame)."
      },
      {
        "id": "tw-s1c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Reply to an older man\" in Twi?",
        "questionFr": "Comment dit-on « Réponse à un homme âgé » en twi ?",
        "correctAnswer": "Yaa agya",
        "options": [
          "Yaa nana",
          "Agya",
          "Yaa agya",
          "Ɛna"
        ],
        "explain": "\"Yaa agya\" = Reply to an older man.",
        "explainFr": "« Yaa agya » = Réponse à un homme âgé."
      },
      {
        "id": "tw-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Reply to an elder\" in Twi?",
        "questionFr": "Comment dit-on « Réponse à un ancien » en twi ?",
        "correctAnswer": "Yaa nana",
        "options": [
          "Yaa ɛna",
          "Yaa agya",
          "Yaa nana",
          "Agya"
        ],
        "explain": "\"Yaa nana\" = Reply to an elder.",
        "explainFr": "« Yaa nana » = Réponse à un ancien."
      },
      {
        "id": "tw-s1c1-q16",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Me ba, bra ha.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Me ba, bra ha. »",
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
        "explain": "\"Me ba\" = my child: elders call young people this. \"Bra ha\" = come here.",
        "explainFr": "« Me ba » = mon enfant : les anciens appellent ainsi les jeunes. « Bra ha » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Me ba, bra ha.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1c1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Twi?",
        "questionFr": "Comment dit-on « Mon enfant » en twi ?",
        "correctAnswer": "Me ba",
        "options": [
          "Me ba",
          "Yaa ɛna",
          "Nana",
          "Yaa nana"
        ],
        "explain": "\"Me ba\" = My child.",
        "explainFr": "« Me ba » = Mon enfant."
      },
      {
        "id": "tw-s1c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Reply to an older woman\" in Twi?",
        "questionFr": "Comment dit-on « Réponse à une femme âgée » en twi ?",
        "correctAnswer": "Yaa ɛna",
        "options": [
          "Nana",
          "Ɛna",
          "Yaa nana",
          "Yaa ɛna"
        ],
        "explain": "\"Yaa ɛna\" = Reply to an older woman.",
        "explainFr": "« Yaa ɛna » = Réponse à une femme âgée."
      },
      {
        "id": "tw-s1c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Grandparent, chief\" in Twi?",
        "questionFr": "Comment dit-on « Grand-parent, chef » en twi ?",
        "correctAnswer": "Nana",
        "options": [
          "Yaa nana",
          "Ɛna",
          "Nana",
          "Yaa ɛna"
        ],
        "explain": "\"Nana\" = grandparent, and the title of a chief.",
        "explainFr": "« Nana » = grand-parent, et le titre d'un chef."
      },
      {
        "id": "tw-s1c1-q20",
        "type": "type-answer",
        "question": "Type \"Father, sir\" in Twi",
        "questionFr": "Écris « Père, monsieur » en twi",
        "correctAnswer": "Agya",
        "explain": "\"Agya\" = father; also how you call an older man.",
        "explainFr": "« Agya » = père ; aussi pour appeler un homme plus âgé."
      }
    ]
  },
  {
    "id": "tw-s1c-2",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Mema mo akye: greeting a group, right hand",
    "titleFr": "Mema mo akye : saluer un groupe, main droite",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1c2-q1",
        "type": "multiple-choice",
        "question": "You walk up to a group of elders. Whom do you greet first?",
        "questionFr": "Tu arrives devant un groupe d'anciens. Qui salues-tu en premier ?",
        "correctAnswer": "The person on the right, then along to the left",
        "options": [
          "The person on the right, then along to the left",
          "The youngest first",
          "Only the chief",
          "Nobody"
        ],
        "correctAnswerFr": "La personne de droite, puis vers la gauche",
        "optionsFr": [
          "La personne de droite, puis vers la gauche",
          "Le plus jeune d'abord",
          "Seulement le chef",
          "Personne"
        ],
        "explain": "Akan greet a group from right to left, shaking hands with the right hand.",
        "explainFr": "Les Akan saluent un groupe de droite à gauche, en serrant la main droite."
      },
      {
        "id": "tw-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Mema wo akye\" mean?",
        "questionFr": "Que veut dire « Mema wo akye » ?",
        "correctAnswer": "Good morning (polite)",
        "options": [
          "Good morning (polite)",
          "Right",
          "Hand",
          "We are fine"
        ],
        "correctAnswerFr": "Bonjour (poli)",
        "optionsFr": [
          "Bonjour (poli)",
          "Droite",
          "Main",
          "Nous allons bien"
        ],
        "explain": "\"Mema wo akye\" = I give you the morning: a polite good morning.",
        "explainFr": "« Mema wo akye » = je te donne le matin : un bonjour poli."
      },
      {
        "id": "tw-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Mema mo akye\" mean?",
        "questionFr": "Que veut dire « Mema mo akye » ?",
        "correctAnswer": "Good morning, everyone",
        "options": [
          "We are fine",
          "Good morning, everyone",
          "Good morning (polite)",
          "Hand"
        ],
        "correctAnswerFr": "Bonjour à tous",
        "optionsFr": [
          "Nous allons bien",
          "Bonjour à tous",
          "Bonjour (poli)",
          "Main"
        ],
        "explain": "\"Mo\" = you all.",
        "explainFr": "« Mo » = vous (plusieurs)."
      },
      {
        "id": "tw-s1c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Mo ho te sɛn?\" mean?",
        "questionFr": "Que veut dire « Mo ho te sɛn? » ?",
        "correctAnswer": "How are you all?",
        "options": [
          "How are you all?",
          "Good morning (polite)",
          "We are fine",
          "Hand"
        ],
        "correctAnswerFr": "Comment allez-vous ?",
        "optionsFr": [
          "Comment allez-vous ?",
          "Bonjour (poli)",
          "Nous allons bien",
          "Main"
        ],
        "explain": "\"Mo ho te sɛn?\" = How are you all?",
        "explainFr": "« Mo ho te sɛn? » = Comment allez-vous ?"
      },
      {
        "id": "tw-s1c2-q5",
        "type": "multiple-choice",
        "question": "Which hand do you shake with?",
        "questionFr": "Avec quelle main serres-tu la main ?",
        "correctAnswer": "The right hand",
        "options": [
          "The right hand",
          "The left hand",
          "Both feet",
          "Any hand"
        ],
        "correctAnswerFr": "La main droite",
        "optionsFr": [
          "La main droite",
          "La main gauche",
          "Les deux pieds",
          "N'importe quelle main"
        ],
        "explain": "\"Nsa nifa\" = the right hand. Never greet, give or eat with the left.",
        "explainFr": "« Nsa nifa » = la main droite. Jamais la gauche pour saluer, donner ou manger."
      },
      {
        "id": "tw-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Yɛn ho yɛ\" mean?",
        "questionFr": "Que veut dire « Yɛn ho yɛ » ?",
        "correctAnswer": "We are fine",
        "options": [
          "Good morning (polite)",
          "Good morning, everyone",
          "Right",
          "We are fine"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Bonjour (poli)",
          "Bonjour à tous",
          "Droite",
          "Nous allons bien"
        ],
        "explain": "\"Yɛn ho yɛ\" = We are fine.",
        "explainFr": "« Yɛn ho yɛ » = Nous allons bien."
      },
      {
        "id": "tw-s1c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Nifa\" mean?",
        "questionFr": "Que veut dire « Nifa » ?",
        "correctAnswer": "Right",
        "options": [
          "Right",
          "Good morning (polite)",
          "Good morning, everyone",
          "How are you all?"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Droite",
          "Bonjour (poli)",
          "Bonjour à tous",
          "Comment allez-vous ?"
        ],
        "explain": "\"Nifa\" = Right.",
        "explainFr": "« Nifa » = Droite."
      },
      {
        "id": "tw-s1c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Nsa\" mean?",
        "questionFr": "Que veut dire « Nsa » ?",
        "correctAnswer": "Hand",
        "options": [
          "We are fine",
          "Good morning, everyone",
          "How are you all?",
          "Hand"
        ],
        "correctAnswerFr": "Main",
        "optionsFr": [
          "Nous allons bien",
          "Bonjour à tous",
          "Comment allez-vous ?",
          "Main"
        ],
        "explain": "\"Nsa\" = Hand.",
        "explainFr": "« Nsa » = Main."
      },
      {
        "id": "tw-s1c2-q9",
        "type": "multiple-choice",
        "question": "Nana asks the group \"Mo ho te sɛn?\" What do you all answer?",
        "questionFr": "Nana demande au groupe « Mo ho te sɛn ? » Que répondez-vous tous ?",
        "correctAnswer": "Yɛn ho yɛ",
        "options": [
          "Yɛn ho yɛ",
          "Me ho yɛ",
          "Da yie",
          "Yaa nua"
        ],
        "talk": {
          "who": "elder",
          "line": "Mo ho te sɛn?",
          "wave": true,
          "reply": "Ɛyɛ!"
        }
      },
      {
        "id": "tw-s1c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"We are fine\" in Twi?",
        "questionFr": "Comment dit-on « Nous allons bien » en twi ?",
        "correctAnswer": "Yɛn ho yɛ",
        "options": [
          "Nifa",
          "Mo ho te sɛn?",
          "Mema mo akye",
          "Yɛn ho yɛ"
        ],
        "explain": "\"Yɛn ho yɛ\" = We are fine.",
        "explainFr": "« Yɛn ho yɛ » = Nous allons bien."
      },
      {
        "id": "tw-s1c2-q11",
        "type": "type-answer",
        "question": "Type \"We are fine\" in Twi",
        "questionFr": "Écris « Nous allons bien » en twi",
        "correctAnswer": "Yɛn ho yɛ",
        "explain": "\"Yɛn ho yɛ\" = We are fine.",
        "explainFr": "« Yɛn ho yɛ » = Nous allons bien."
      },
      {
        "id": "tw-s1c2-q12",
        "type": "type-answer",
        "question": "Type \"Good morning, everyone\" in Twi",
        "questionFr": "Écris « Bonjour à tous » en twi",
        "correctAnswer": "Mema mo akye",
        "explain": "\"Mo\" = you all.",
        "explainFr": "« Mo » = vous (plusieurs)."
      },
      {
        "id": "tw-s1c2-q13",
        "type": "type-answer",
        "question": "Greet a room of people in the morning.",
        "questionFr": "Salue une pièce pleine de monde le matin.",
        "correctAnswer": "Mema mo akye"
      },
      {
        "id": "tw-s1c2-q14",
        "type": "type-answer",
        "question": "Type \"Good morning (polite)\" in Twi",
        "questionFr": "Écris « Bonjour (poli) » en twi",
        "correctAnswer": "Mema wo akye",
        "explain": "\"Mema wo akye\" = I give you the morning: a polite good morning.",
        "explainFr": "« Mema wo akye » = je te donne le matin : un bonjour poli."
      },
      {
        "id": "tw-s1c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hand\" in Twi?",
        "questionFr": "Comment dit-on « Main » en twi ?",
        "correctAnswer": "Nsa",
        "options": [
          "Mo ho te sɛn?",
          "Nsa",
          "Mema mo akye",
          "Yɛn ho yɛ"
        ],
        "explain": "\"Nsa\" = Hand.",
        "explainFr": "« Nsa » = Main."
      },
      {
        "id": "tw-s1c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Twi?",
        "questionFr": "Comment dit-on « Comment allez-vous ? » en twi ?",
        "correctAnswer": "Mo ho te sɛn?",
        "options": [
          "Mema wo akye",
          "Nsa",
          "Yɛn ho yɛ",
          "Mo ho te sɛn?"
        ],
        "explain": "\"Mo ho te sɛn?\" = How are you all?",
        "explainFr": "« Mo ho te sɛn? » = Comment allez-vous ?"
      },
      {
        "id": "tw-s1c2-q17",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Mema wo akye, me ba. Tena ase.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Mema wo akye, me ba. Tena ase. »",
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
        "explain": "A polite morning greeting, then \"Tena ase\" = sit down.",
        "explainFr": "Un bonjour poli, puis « Tena ase » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Mema wo akye, me ba. Tena ase.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning (polite)\" in Twi?",
        "questionFr": "Comment dit-on « Bonjour (poli) » en twi ?",
        "correctAnswer": "Mema wo akye",
        "options": [
          "Nifa",
          "Yɛn ho yɛ",
          "Mema wo akye",
          "Nsa"
        ],
        "explain": "\"Mema wo akye\" = I give you the morning: a polite good morning.",
        "explainFr": "« Mema wo akye » = je te donne le matin : un bonjour poli."
      },
      {
        "id": "tw-s1c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Twi?",
        "questionFr": "Comment dit-on « Droite » en twi ?",
        "correctAnswer": "Nifa",
        "options": [
          "Nifa",
          "Yɛn ho yɛ",
          "Mema wo akye",
          "Nsa"
        ],
        "explain": "\"Nifa\" = Right.",
        "explainFr": "« Nifa » = Droite."
      },
      {
        "id": "tw-s1c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning, everyone\" in Twi?",
        "questionFr": "Comment dit-on « Bonjour à tous » en twi ?",
        "correctAnswer": "Mema mo akye",
        "options": [
          "Mema mo akye",
          "Mema wo akye",
          "Mo ho te sɛn?",
          "Nsa"
        ],
        "explain": "\"Mo\" = you all.",
        "explainFr": "« Mo » = vous (plusieurs)."
      }
    ]
  },
  {
    "id": "tw-s1c-3",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Nante yie, Akwaaba: goodbye and welcome",
    "titleFr": "Nante yie, Akwaaba : au revoir et bienvenue",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1c3-q1",
        "type": "multiple-choice",
        "question": "What does \"Nante yie\" mean?",
        "questionFr": "Que veut dire « Nante yie » ?",
        "correctAnswer": "Walk well, goodbye",
        "options": [
          "We will meet again",
          "Walk well, goodbye",
          "Go and come back",
          "I am going"
        ],
        "correctAnswerFr": "Marche bien, au revoir",
        "optionsFr": [
          "Nous nous reverrons",
          "Marche bien, au revoir",
          "Va et reviens",
          "Je m'en vais"
        ],
        "explain": "\"Nante\" = walk, \"yie\" = well.",
        "explainFr": "« Nante » = marche, « yie » = bien."
      },
      {
        "id": "tw-s1c3-q2",
        "type": "multiple-choice",
        "question": "Ama says \"Mekɔ.\" What is happening?",
        "questionFr": "Ama dit « Mekɔ. » Que se passe-t-il ?",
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
          "line": "Mekɔ.",
          "wave": true,
          "reply": "Nante yie!"
        }
      },
      {
        "id": "tw-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Mekɔ\" mean?",
        "questionFr": "Que veut dire « Mekɔ » ?",
        "correctAnswer": "I am going",
        "options": [
          "Again",
          "Welcome",
          "I am going",
          "We will meet again"
        ],
        "correctAnswerFr": "Je m'en vais",
        "optionsFr": [
          "Encore",
          "Bienvenue",
          "Je m'en vais",
          "Nous nous reverrons"
        ],
        "explain": "\"Mekɔ\" = I am going.",
        "explainFr": "« Mekɔ » = Je m'en vais."
      },
      {
        "id": "tw-s1c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Yɛbɛhyia bio\" mean?",
        "questionFr": "Que veut dire « Yɛbɛhyia bio » ?",
        "correctAnswer": "We will meet again",
        "options": [
          "We will meet again",
          "Go and come back",
          "Walk well, goodbye",
          "I am going"
        ],
        "correctAnswerFr": "Nous nous reverrons",
        "optionsFr": [
          "Nous nous reverrons",
          "Va et reviens",
          "Marche bien, au revoir",
          "Je m'en vais"
        ],
        "explain": "\"Yɛbɛhyia bio\" = We will meet again.",
        "explainFr": "« Yɛbɛhyia bio » = Nous nous reverrons."
      },
      {
        "id": "tw-s1c3-q5",
        "type": "multiple-choice",
        "question": "What does \"Bio\" mean?",
        "questionFr": "Que veut dire « Bio » ?",
        "correctAnswer": "Again",
        "options": [
          "Go and come back",
          "Again",
          "Welcome",
          "We will meet again"
        ],
        "correctAnswerFr": "Encore",
        "optionsFr": [
          "Va et reviens",
          "Encore",
          "Bienvenue",
          "Nous nous reverrons"
        ],
        "explain": "\"Bio\" = Again.",
        "explainFr": "« Bio » = Encore."
      },
      {
        "id": "tw-s1c3-q6",
        "type": "multiple-choice",
        "question": "Ama is going. What do you say?",
        "questionFr": "Ama s'en va. Que dis-tu ?",
        "correctAnswer": "Nante yie",
        "options": [
          "Nante yie",
          "Akwaaba",
          "Maakye",
          "Wo ho te sɛn"
        ]
      },
      {
        "id": "tw-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Kɔ na bra\" mean?",
        "questionFr": "Que veut dire « Kɔ na bra » ?",
        "correctAnswer": "Go and come back",
        "options": [
          "We will meet again",
          "I am going",
          "Welcome",
          "Go and come back"
        ],
        "correctAnswerFr": "Va et reviens",
        "optionsFr": [
          "Nous nous reverrons",
          "Je m'en vais",
          "Bienvenue",
          "Va et reviens"
        ],
        "explain": "\"Kɔ na bra\" = go and come back: a warm goodbye.",
        "explainFr": "« Kɔ na bra » = va et reviens : un au revoir chaleureux."
      },
      {
        "id": "tw-s1c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Akwaaba\" mean?",
        "questionFr": "Que veut dire « Akwaaba » ?",
        "correctAnswer": "Welcome",
        "options": [
          "We will meet again",
          "Welcome",
          "Walk well, goodbye",
          "I am going"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Nous nous reverrons",
          "Bienvenue",
          "Marche bien, au revoir",
          "Je m'en vais"
        ],
        "explain": "\"Akwaaba\" = Welcome.",
        "explainFr": "« Akwaaba » = Bienvenue."
      },
      {
        "id": "tw-s1c3-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I am going\" in Twi?",
        "questionFr": "Comment dit-on « Je m'en vais » en twi ?",
        "correctAnswer": "Mekɔ",
        "options": [
          "Mekɔ",
          "Bio",
          "Nante yie",
          "Yɛbɛhyia bio"
        ],
        "explain": "\"Mekɔ\" = I am going.",
        "explainFr": "« Mekɔ » = Je m'en vais."
      },
      {
        "id": "tw-s1c3-q10",
        "type": "multiple-choice",
        "question": "Kwabena comes back from Kumasi. What do you say?",
        "questionFr": "Kwabena revient de Kumasi. Que dis-tu ?",
        "correctAnswer": "Akwaaba",
        "options": [
          "Akwaaba",
          "Nante yie",
          "Da yie",
          "Kafra"
        ],
        "explain": "\"Akwaaba\" = welcome. \"Mesan aba\" = I am back.",
        "explainFr": "« Akwaaba » = bienvenue. « Mesan aba » = je suis revenu.",
        "talk": {
          "who": "ugo",
          "line": "Mesan aba!",
          "wave": true,
          "reply": "Akwaaba!"
        }
      },
      {
        "id": "tw-s1c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Twi?",
        "questionFr": "Comment dit-on « Bienvenue » en twi ?",
        "correctAnswer": "Akwaaba",
        "options": [
          "Yɛbɛhyia bio",
          "Mekɔ",
          "Kɔ na bra",
          "Akwaaba"
        ],
        "explain": "\"Akwaaba\" = Welcome.",
        "explainFr": "« Akwaaba » = Bienvenue."
      },
      {
        "id": "tw-s1c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Walk well, goodbye\" in Twi?",
        "questionFr": "Comment dit-on « Marche bien, au revoir » en twi ?",
        "correctAnswer": "Nante yie",
        "options": [
          "Nante yie",
          "Kɔ na bra",
          "Bio",
          "Akwaaba"
        ],
        "explain": "\"Nante\" = walk, \"yie\" = well.",
        "explainFr": "« Nante » = marche, « yie » = bien."
      },
      {
        "id": "tw-s1c3-q13",
        "type": "type-answer",
        "question": "Type \"Walk well, goodbye\" in Twi",
        "questionFr": "Écris « Marche bien, au revoir » en twi",
        "correctAnswer": "Nante yie",
        "explain": "\"Nante\" = walk, \"yie\" = well.",
        "explainFr": "« Nante » = marche, « yie » = bien."
      },
      {
        "id": "tw-s1c3-q14",
        "type": "multiple-choice",
        "question": "Nana says \"Kɔ na bra.\" What does he mean?",
        "questionFr": "Nana dit « Kɔ na bra. » Que veut-il dire ?",
        "correctAnswer": "Go and come back",
        "options": [
          "Go and come back",
          "Never come back",
          "Sit down",
          "Bring water"
        ],
        "correctAnswerFr": "Va et reviens",
        "optionsFr": [
          "Va et reviens",
          "Ne reviens jamais",
          "Assieds-toi",
          "Apporte de l'eau"
        ],
        "talk": {
          "who": "elder",
          "line": "Kɔ na bra, me ba.",
          "wave": true
        }
      },
      {
        "id": "tw-s1c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Go and come back\" in Twi?",
        "questionFr": "Comment dit-on « Va et reviens » en twi ?",
        "correctAnswer": "Kɔ na bra",
        "options": [
          "Bio",
          "Akwaaba",
          "Mekɔ",
          "Kɔ na bra"
        ],
        "explain": "\"Kɔ na bra\" = go and come back: a warm goodbye.",
        "explainFr": "« Kɔ na bra » = va et reviens : un au revoir chaleureux."
      },
      {
        "id": "tw-s1c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"We will meet again\" in Twi?",
        "questionFr": "Comment dit-on « Nous nous reverrons » en twi ?",
        "correctAnswer": "Yɛbɛhyia bio",
        "options": [
          "Kɔ na bra",
          "Mekɔ",
          "Yɛbɛhyia bio",
          "Nante yie"
        ],
        "explain": "\"Yɛbɛhyia bio\" = We will meet again.",
        "explainFr": "« Yɛbɛhyia bio » = Nous nous reverrons."
      },
      {
        "id": "tw-s1c3-q17",
        "type": "type-answer",
        "question": "Type \"I am going\" in Twi",
        "questionFr": "Écris « Je m'en vais » en twi",
        "correctAnswer": "Mekɔ",
        "explain": "\"Mekɔ\" = I am going.",
        "explainFr": "« Mekɔ » = Je m'en vais."
      },
      {
        "id": "tw-s1c3-q18",
        "type": "type-answer",
        "question": "Tell your friend you will meet again.",
        "questionFr": "Dis à ton ami que vous vous reverrez.",
        "correctAnswer": "Yɛbɛhyia bio"
      },
      {
        "id": "tw-s1c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Again\" in Twi?",
        "questionFr": "Comment dit-on « Encore » en twi ?",
        "correctAnswer": "Bio",
        "options": [
          "Bio",
          "Kɔ na bra",
          "Yɛbɛhyia bio",
          "Akwaaba"
        ],
        "explain": "\"Bio\" = Again.",
        "explainFr": "« Bio » = Encore."
      },
      {
        "id": "tw-s1c3-q20",
        "type": "type-answer",
        "question": "Type \"We will meet again\" in Twi",
        "questionFr": "Écris « Nous nous reverrons » en twi",
        "correctAnswer": "Yɛbɛhyia bio",
        "explain": "\"Yɛbɛhyia bio\" = We will meet again.",
        "explainFr": "« Yɛbɛhyia bio » = Nous nous reverrons."
      }
    ]
  },
  {
    "id": "tw-s1c-4",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Kafra, Due: sorry, and the left hand",
    "titleFr": "Kafra, Due : pardon, et la main gauche",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1c4-q1",
        "type": "multiple-choice",
        "question": "Kwabena falls and hurts his knee. What do you say?",
        "questionFr": "Kwabena tombe et se fait mal au genou. Que dis-tu ?",
        "correctAnswer": "Due",
        "options": [
          "Due",
          "Kafra",
          "Medaase",
          "Akwaaba"
        ],
        "explain": "\"Due\" = sorry, I feel for you. \"Kafra\" is for your own mistake.",
        "explainFr": "« Due » = désolé, je compatis. « Kafra » est pour ta propre erreur.",
        "talk": {
          "who": "ugo",
          "line": "Aaa!",
          "reply": "Due!"
        }
      },
      {
        "id": "tw-s1c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Kafra\" mean?",
        "questionFr": "Que veut dire « Kafra » ?",
        "correctAnswer": "Sorry, excuse me",
        "options": [
          "Take, receive",
          "Sorry, excuse me",
          "Give me",
          "Excuse my left hand"
        ],
        "correctAnswerFr": "Pardon, excuse-moi",
        "optionsFr": [
          "Prends, reçois",
          "Pardon, excuse-moi",
          "Donne-moi",
          "Pardon pour la main gauche"
        ],
        "explain": "\"Kafra\" = Sorry, excuse me.",
        "explainFr": "« Kafra » = Pardon, excuse-moi."
      },
      {
        "id": "tw-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Due\" mean?",
        "questionFr": "Que veut dire « Due » ?",
        "correctAnswer": "Sorry (for your pain)",
        "options": [
          "Sorry, excuse me",
          "Sorry (for your pain)",
          "Take, receive",
          "Give me"
        ],
        "correctAnswerFr": "Désolé (pour ta peine)",
        "optionsFr": [
          "Pardon, excuse-moi",
          "Désolé (pour ta peine)",
          "Prends, reçois",
          "Donne-moi"
        ],
        "explain": "\"Due\" = sorry when someone is hurt or sad.",
        "explainFr": "« Due » = désolé quand quelqu'un a mal ou est triste."
      },
      {
        "id": "tw-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Benkum\" mean?",
        "questionFr": "Que veut dire « Benkum » ?",
        "correctAnswer": "Left",
        "options": [
          "Sorry (for your pain)",
          "Give me",
          "Left",
          "Take, receive"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Désolé (pour ta peine)",
          "Donne-moi",
          "Gauche",
          "Prends, reçois"
        ],
        "explain": "\"Benkum\" = Left.",
        "explainFr": "« Benkum » = Gauche."
      },
      {
        "id": "tw-s1c4-q5",
        "type": "multiple-choice",
        "question": "You step on Ama's foot. What do you say?",
        "questionFr": "Tu marches sur le pied d'Ama. Que dis-tu ?",
        "correctAnswer": "Kafra",
        "options": [
          "Kafra",
          "Due",
          "Nante yie",
          "Maaha"
        ]
      },
      {
        "id": "tw-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Mede benkum\" mean?",
        "questionFr": "Que veut dire « Mede benkum » ?",
        "correctAnswer": "Excuse my left hand",
        "options": [
          "Take, receive",
          "Sorry, excuse me",
          "Left",
          "Excuse my left hand"
        ],
        "correctAnswerFr": "Pardon pour la main gauche",
        "optionsFr": [
          "Prends, reçois",
          "Pardon, excuse-moi",
          "Gauche",
          "Pardon pour la main gauche"
        ],
        "explain": "\"Mede benkum\" = I use the left: say it when you must use your left hand.",
        "explainFr": "« Mede benkum » = j'utilise la gauche : dis-le quand tu dois utiliser la main gauche."
      },
      {
        "id": "tw-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Gye\" mean?",
        "questionFr": "Que veut dire « Gye » ?",
        "correctAnswer": "Take, receive",
        "options": [
          "Left",
          "Excuse my left hand",
          "Sorry, excuse me",
          "Take, receive"
        ],
        "correctAnswerFr": "Prends, reçois",
        "optionsFr": [
          "Gauche",
          "Pardon pour la main gauche",
          "Pardon, excuse-moi",
          "Prends, reçois"
        ],
        "explain": "\"Gye\" = Take, receive.",
        "explainFr": "« Gye » = Prends, reçois."
      },
      {
        "id": "tw-s1c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Ma me\" mean?",
        "questionFr": "Que veut dire « Ma me » ?",
        "correctAnswer": "Give me",
        "options": [
          "Give me",
          "Sorry, excuse me",
          "Excuse my left hand",
          "Left"
        ],
        "correctAnswerFr": "Donne-moi",
        "optionsFr": [
          "Donne-moi",
          "Pardon, excuse-moi",
          "Pardon pour la main gauche",
          "Gauche"
        ],
        "explain": "\"Ma me\" = Give me.",
        "explainFr": "« Ma me » = Donne-moi."
      },
      {
        "id": "tw-s1c4-q9",
        "type": "multiple-choice",
        "question": "Your right hand is full and you must give Nana something with the left. What do you say?",
        "questionFr": "Ta main droite est pleine et tu dois donner quelque chose à Nana de la gauche. Que dis-tu ?",
        "correctAnswer": "Mede benkum",
        "options": [
          "Mede benkum",
          "Medaase",
          "Mabrɛ",
          "Yɛnkɔ"
        ]
      },
      {
        "id": "tw-s1c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Twi?",
        "questionFr": "Comment dit-on « Gauche » en twi ?",
        "correctAnswer": "Benkum",
        "options": [
          "Mede benkum",
          "Due",
          "Gye",
          "Benkum"
        ],
        "explain": "\"Benkum\" = Left.",
        "explainFr": "« Benkum » = Gauche."
      },
      {
        "id": "tw-s1c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Excuse my left hand\" in Twi?",
        "questionFr": "Comment dit-on « Pardon pour la main gauche » en twi ?",
        "correctAnswer": "Mede benkum",
        "options": [
          "Kafra",
          "Ma me",
          "Mede benkum",
          "Due"
        ],
        "explain": "\"Mede benkum\" = I use the left: say it when you must use your left hand.",
        "explainFr": "« Mede benkum » = j'utilise la gauche : dis-le quand tu dois utiliser la main gauche."
      },
      {
        "id": "tw-s1c4-q12",
        "type": "type-answer",
        "question": "Type \"Sorry (for your pain)\" in Twi",
        "questionFr": "Écris « Désolé (pour ta peine) » en twi",
        "correctAnswer": "Due",
        "explain": "\"Due\" = sorry when someone is hurt or sad.",
        "explainFr": "« Due » = désolé quand quelqu'un a mal ou est triste."
      },
      {
        "id": "tw-s1c4-q13",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Gye nsuo no, me ba.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Gye nsuo no, me ba. »",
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
        "explain": "\"Gye\" = take: the elder hands you water. Take it with the right hand.",
        "explainFr": "« Gye » = prends : l'ancien te tend de l'eau. Prends-la de la main droite.",
        "act": {
          "scene": "obi",
          "line": "Gye nsuo no, me ba.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry (for your pain)\" in Twi?",
        "questionFr": "Comment dit-on « Désolé (pour ta peine) » en twi ?",
        "correctAnswer": "Due",
        "options": [
          "Mede benkum",
          "Ma me",
          "Due",
          "Kafra"
        ],
        "explain": "\"Due\" = sorry when someone is hurt or sad.",
        "explainFr": "« Due » = désolé quand quelqu'un a mal ou est triste."
      },
      {
        "id": "tw-s1c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry, excuse me\" in Twi?",
        "questionFr": "Comment dit-on « Pardon, excuse-moi » en twi ?",
        "correctAnswer": "Kafra",
        "options": [
          "Mede benkum",
          "Benkum",
          "Kafra",
          "Ma me"
        ],
        "explain": "\"Kafra\" = Sorry, excuse me.",
        "explainFr": "« Kafra » = Pardon, excuse-moi."
      },
      {
        "id": "tw-s1c4-q16",
        "type": "type-answer",
        "question": "Type \"Sorry, excuse me\" in Twi",
        "questionFr": "Écris « Pardon, excuse-moi » en twi",
        "correctAnswer": "Kafra",
        "explain": "\"Kafra\" = Sorry, excuse me.",
        "explainFr": "« Kafra » = Pardon, excuse-moi."
      },
      {
        "id": "tw-s1c4-q17",
        "type": "multiple-choice",
        "question": "Nana hands you a cup. How do you take it?",
        "questionFr": "Nana te tend une tasse. Comment la prends-tu ?",
        "correctAnswer": "With the right hand and say Medaase",
        "options": [
          "With the right hand and say Medaase",
          "With the left hand",
          "Without a word",
          "You throw it"
        ],
        "correctAnswerFr": "De la main droite en disant Medaase",
        "optionsFr": [
          "De la main droite en disant Medaase",
          "De la main gauche",
          "Sans un mot",
          "Tu la lances"
        ]
      },
      {
        "id": "tw-s1c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Give me\" in Twi?",
        "questionFr": "Comment dit-on « Donne-moi » en twi ?",
        "correctAnswer": "Ma me",
        "options": [
          "Ma me",
          "Gye",
          "Kafra",
          "Mede benkum"
        ],
        "explain": "\"Ma me\" = Give me.",
        "explainFr": "« Ma me » = Donne-moi."
      },
      {
        "id": "tw-s1c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Take, receive\" in Twi?",
        "questionFr": "Comment dit-on « Prends, reçois » en twi ?",
        "correctAnswer": "Gye",
        "options": [
          "Ma me",
          "Due",
          "Kafra",
          "Gye"
        ],
        "explain": "\"Gye\" = Take, receive.",
        "explainFr": "« Gye » = Prends, reçois."
      },
      {
        "id": "tw-s1c4-q20",
        "type": "type-answer",
        "question": "Type \"Left\" in Twi",
        "questionFr": "Écris « Gauche » en twi",
        "correctAnswer": "Benkum",
        "explain": "\"Benkum\" = Left.",
        "explainFr": "« Benkum » = Gauche."
      }
    ]
  },
  {
    "id": "tw-s1c-5",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1c5-q1",
        "type": "multiple-choice",
        "question": "What does \"Akwaaba\" mean?",
        "questionFr": "Que veut dire « Akwaaba » ?",
        "correctAnswer": "Welcome",
        "options": [
          "We will meet again",
          "Welcome",
          "Walk well, goodbye",
          "I am going"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Nous nous reverrons",
          "Bienvenue",
          "Marche bien, au revoir",
          "Je m'en vais"
        ],
        "explain": "\"Akwaaba\" = Welcome.",
        "explainFr": "« Akwaaba » = Bienvenue."
      },
      {
        "id": "tw-s1c5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Hand\" in Twi?",
        "questionFr": "Comment dit-on « Main » en twi ?",
        "correctAnswer": "Nsa",
        "options": [
          "Mo ho te sɛn?",
          "Nsa",
          "Mema mo akye",
          "Yɛn ho yɛ"
        ],
        "explain": "\"Nsa\" = Hand.",
        "explainFr": "« Nsa » = Main."
      },
      {
        "id": "tw-s1c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Walk well, goodbye\" in Twi?",
        "questionFr": "Comment dit-on « Marche bien, au revoir » en twi ?",
        "correctAnswer": "Nante yie",
        "options": [
          "Nante yie",
          "Kɔ na bra",
          "Bio",
          "Akwaaba"
        ],
        "explain": "\"Nante\" = walk, \"yie\" = well.",
        "explainFr": "« Nante » = marche, « yie » = bien."
      },
      {
        "id": "tw-s1c5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Twi?",
        "questionFr": "Comment dit-on « Gauche » en twi ?",
        "correctAnswer": "Benkum",
        "options": [
          "Mede benkum",
          "Due",
          "Gye",
          "Benkum"
        ],
        "explain": "\"Benkum\" = Left.",
        "explainFr": "« Benkum » = Gauche."
      },
      {
        "id": "tw-s1c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"We will meet again\" in Twi?",
        "questionFr": "Comment dit-on « Nous nous reverrons » en twi ?",
        "correctAnswer": "Yɛbɛhyia bio",
        "options": [
          "Kɔ na bra",
          "Mekɔ",
          "Yɛbɛhyia bio",
          "Nante yie"
        ],
        "explain": "\"Yɛbɛhyia bio\" = We will meet again.",
        "explainFr": "« Yɛbɛhyia bio » = Nous nous reverrons."
      },
      {
        "id": "tw-s1c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Benkum\" mean?",
        "questionFr": "Que veut dire « Benkum » ?",
        "correctAnswer": "Left",
        "options": [
          "Sorry (for your pain)",
          "Give me",
          "Left",
          "Take, receive"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Désolé (pour ta peine)",
          "Donne-moi",
          "Gauche",
          "Prends, reçois"
        ],
        "explain": "\"Benkum\" = Left.",
        "explainFr": "« Benkum » = Gauche."
      },
      {
        "id": "tw-s1c5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning, everyone\" in Twi?",
        "questionFr": "Comment dit-on « Bonjour à tous » en twi ?",
        "correctAnswer": "Mema mo akye",
        "options": [
          "Mema mo akye",
          "Mema wo akye",
          "Mo ho te sɛn?",
          "Nsa"
        ],
        "explain": "\"Mo\" = you all.",
        "explainFr": "« Mo » = vous (plusieurs)."
      },
      {
        "id": "tw-s1c5-q8",
        "type": "multiple-choice",
        "question": "What does \"Mema mo akye\" mean?",
        "questionFr": "Que veut dire « Mema mo akye » ?",
        "correctAnswer": "Good morning, everyone",
        "options": [
          "We are fine",
          "Good morning, everyone",
          "Good morning (polite)",
          "Hand"
        ],
        "correctAnswerFr": "Bonjour à tous",
        "optionsFr": [
          "Nous allons bien",
          "Bonjour à tous",
          "Bonjour (poli)",
          "Main"
        ],
        "explain": "\"Mo\" = you all.",
        "explainFr": "« Mo » = vous (plusieurs)."
      },
      {
        "id": "tw-s1c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Twi?",
        "questionFr": "Comment dit-on « Mon enfant » en twi ?",
        "correctAnswer": "Me ba",
        "options": [
          "Me ba",
          "Yaa ɛna",
          "Nana",
          "Yaa nana"
        ],
        "explain": "\"Me ba\" = My child.",
        "explainFr": "« Me ba » = Mon enfant."
      },
      {
        "id": "tw-s1c5-q10",
        "type": "multiple-choice",
        "question": "What does \"Kafra\" mean?",
        "questionFr": "Que veut dire « Kafra » ?",
        "correctAnswer": "Sorry, excuse me",
        "options": [
          "Take, receive",
          "Sorry, excuse me",
          "Give me",
          "Excuse my left hand"
        ],
        "correctAnswerFr": "Pardon, excuse-moi",
        "optionsFr": [
          "Prends, reçois",
          "Pardon, excuse-moi",
          "Donne-moi",
          "Pardon pour la main gauche"
        ],
        "explain": "\"Kafra\" = Sorry, excuse me.",
        "explainFr": "« Kafra » = Pardon, excuse-moi."
      },
      {
        "id": "tw-s1c5-q11",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Me ba, bra ha.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Me ba, bra ha. »",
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
        "explain": "\"Me ba\" = my child: elders call young people this. \"Bra ha\" = come here.",
        "explainFr": "« Me ba » = mon enfant : les anciens appellent ainsi les jeunes. « Bra ha » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Me ba, bra ha.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1c5-q12",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Gye nsuo no, me ba.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Gye nsuo no, me ba. »",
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
        "explain": "\"Gye\" = take: the elder hands you water. Take it with the right hand.",
        "explainFr": "« Gye » = prends : l'ancien te tend de l'eau. Prends-la de la main droite.",
        "act": {
          "scene": "obi",
          "line": "Gye nsuo no, me ba.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1c5-q13",
        "type": "type-answer",
        "question": "Tell your friend you will meet again.",
        "questionFr": "Dis à ton ami que vous vous reverrez.",
        "correctAnswer": "Yɛbɛhyia bio"
      },
      {
        "id": "tw-s1c5-q14",
        "type": "multiple-choice",
        "question": "What does \"Agya\" mean?",
        "questionFr": "Que veut dire « Agya » ?",
        "correctAnswer": "Father, sir",
        "options": [
          "Reply to an older woman",
          "Reply to an elder",
          "Father, sir",
          "Reply to an older man"
        ],
        "correctAnswerFr": "Père, monsieur",
        "optionsFr": [
          "Réponse à une femme âgée",
          "Réponse à un ancien",
          "Père, monsieur",
          "Réponse à un homme âgé"
        ],
        "explain": "\"Agya\" = father; also how you call an older man.",
        "explainFr": "« Agya » = père ; aussi pour appeler un homme plus âgé."
      },
      {
        "id": "tw-s1c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Reply to an older woman\" in Twi?",
        "questionFr": "Comment dit-on « Réponse à une femme âgée » en twi ?",
        "correctAnswer": "Yaa ɛna",
        "options": [
          "Nana",
          "Ɛna",
          "Yaa nana",
          "Yaa ɛna"
        ],
        "explain": "\"Yaa ɛna\" = Reply to an older woman.",
        "explainFr": "« Yaa ɛna » = Réponse à une femme âgée."
      },
      {
        "id": "tw-s1c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Take, receive\" in Twi?",
        "questionFr": "Comment dit-on « Prends, reçois » en twi ?",
        "correctAnswer": "Gye",
        "options": [
          "Ma me",
          "Due",
          "Kafra",
          "Gye"
        ],
        "explain": "\"Gye\" = Take, receive.",
        "explainFr": "« Gye » = Prends, reçois."
      },
      {
        "id": "tw-s1c5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Reply to an elder\" in Twi?",
        "questionFr": "Comment dit-on « Réponse à un ancien » en twi ?",
        "correctAnswer": "Yaa nana",
        "options": [
          "Yaa ɛna",
          "Yaa agya",
          "Yaa nana",
          "Agya"
        ],
        "explain": "\"Yaa nana\" = Reply to an elder.",
        "explainFr": "« Yaa nana » = Réponse à un ancien."
      },
      {
        "id": "tw-s1c5-q18",
        "type": "multiple-choice",
        "question": "What does \"Nante yie\" mean?",
        "questionFr": "Que veut dire « Nante yie » ?",
        "correctAnswer": "Walk well, goodbye",
        "options": [
          "We will meet again",
          "Walk well, goodbye",
          "Go and come back",
          "I am going"
        ],
        "correctAnswerFr": "Marche bien, au revoir",
        "optionsFr": [
          "Nous nous reverrons",
          "Marche bien, au revoir",
          "Va et reviens",
          "Je m'en vais"
        ],
        "explain": "\"Nante\" = walk, \"yie\" = well.",
        "explainFr": "« Nante » = marche, « yie » = bien."
      },
      {
        "id": "tw-s1c5-q19",
        "type": "type-answer",
        "question": "Greet a room of people in the morning.",
        "questionFr": "Salue une pièce pleine de monde le matin.",
        "correctAnswer": "Mema mo akye"
      },
      {
        "id": "tw-s1c5-q20",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Mema wo akye, me ba. Tena ase.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Mema wo akye, me ba. Tena ase. »",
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
        "explain": "A polite morning greeting, then \"Tena ase\" = sit down.",
        "explainFr": "Un bonjour poli, puis « Tena ase » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Mema wo akye, me ba. Tena ase.",
          "npc": "elder"
        }
      }
    ]
  },
  {
    "id": "tw-s1c-6",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A visit to Nana Owusu",
    "titleFr": "Une visite chez Nana Owusu",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1c6-q1",
        "type": "multiple-choice",
        "question": "You arrive at Nana Owusu's house in the morning. What do you say?",
        "questionFr": "Tu arrives chez Nana Owusu le matin. Que dis-tu ?",
        "correctAnswer": "Mema wo akye, Nana",
        "options": [
          "Mema wo akye, Nana",
          "Da yie, Nana",
          "Nante yie, Nana",
          "Kafra, Nana"
        ],
        "talk": {
          "who": "elder",
          "line": "Akwaaba, me ba!",
          "wave": true
        }
      },
      {
        "id": "tw-s1c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Ma me\" mean?",
        "questionFr": "Que veut dire « Ma me » ?",
        "correctAnswer": "Give me",
        "options": [
          "Give me",
          "Sorry, excuse me",
          "Excuse my left hand",
          "Left"
        ],
        "correctAnswerFr": "Donne-moi",
        "optionsFr": [
          "Donne-moi",
          "Pardon, excuse-moi",
          "Pardon pour la main gauche",
          "Gauche"
        ],
        "explain": "\"Ma me\" = Give me.",
        "explainFr": "« Ma me » = Donne-moi."
      },
      {
        "id": "tw-s1c6-q3",
        "type": "type-answer",
        "question": "Type \"Left\" in Twi",
        "questionFr": "Écris « Gauche » en twi",
        "correctAnswer": "Benkum",
        "explain": "\"Benkum\" = Left.",
        "explainFr": "« Benkum » = Gauche."
      },
      {
        "id": "tw-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Tena ase, me ba.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Tena ase, me ba. »",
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
        "explain": "\"Tena ase\" = sit down.",
        "explainFr": "« Tena ase » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Tena ase, me ba.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1c6-q5",
        "type": "multiple-choice",
        "question": "You walk up to a group of elders. Whom do you greet first?",
        "questionFr": "Tu arrives devant un groupe d'anciens. Qui salues-tu en premier ?",
        "correctAnswer": "The person on the right, then along to the left",
        "options": [
          "The person on the right, then along to the left",
          "The youngest first",
          "Only the chief",
          "Nobody"
        ],
        "correctAnswerFr": "La personne de droite, puis vers la gauche",
        "optionsFr": [
          "La personne de droite, puis vers la gauche",
          "Le plus jeune d'abord",
          "Seulement le chef",
          "Personne"
        ],
        "explain": "Akan greet a group from right to left, shaking hands with the right hand.",
        "explainFr": "Les Akan saluent un groupe de droite à gauche, en serrant la main droite."
      },
      {
        "id": "tw-s1c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Mede benkum\" mean?",
        "questionFr": "Que veut dire « Mede benkum » ?",
        "correctAnswer": "Excuse my left hand",
        "options": [
          "Take, receive",
          "Sorry, excuse me",
          "Left",
          "Excuse my left hand"
        ],
        "correctAnswerFr": "Pardon pour la main gauche",
        "optionsFr": [
          "Prends, reçois",
          "Pardon, excuse-moi",
          "Gauche",
          "Pardon pour la main gauche"
        ],
        "explain": "\"Mede benkum\" = I use the left: say it when you must use your left hand.",
        "explainFr": "« Mede benkum » = j'utilise la gauche : dis-le quand tu dois utiliser la main gauche."
      },
      {
        "id": "tw-s1c6-q7",
        "type": "multiple-choice",
        "question": "An older woman comes in: \"Maakye!\" What do you answer?",
        "questionFr": "Une femme âgée entre : « Maakye ! » Que réponds-tu ?",
        "correctAnswer": "Yaa ɛna",
        "options": [
          "Yaa ɛna",
          "Yaa agya",
          "Yaa nua",
          "Due"
        ]
      },
      {
        "id": "tw-s1c6-q8",
        "type": "multiple-choice",
        "question": "What does \"Mo ho te sɛn?\" mean?",
        "questionFr": "Que veut dire « Mo ho te sɛn? » ?",
        "correctAnswer": "How are you all?",
        "options": [
          "How are you all?",
          "Good morning (polite)",
          "We are fine",
          "Hand"
        ],
        "correctAnswerFr": "Comment allez-vous ?",
        "optionsFr": [
          "Comment allez-vous ?",
          "Bonjour (poli)",
          "Nous allons bien",
          "Main"
        ],
        "explain": "\"Mo ho te sɛn?\" = How are you all?",
        "explainFr": "« Mo ho te sɛn? » = Comment allez-vous ?"
      },
      {
        "id": "tw-s1c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Twi?",
        "questionFr": "Comment dit-on « Droite » en twi ?",
        "correctAnswer": "Nifa",
        "options": [
          "Nifa",
          "Yɛn ho yɛ",
          "Mema wo akye",
          "Nsa"
        ],
        "explain": "\"Nifa\" = Right.",
        "explainFr": "« Nifa » = Droite."
      },
      {
        "id": "tw-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Mepa wo kyɛw, fa nsuo bra.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Mepa wo kyɛw, fa nsuo bra. »",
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
        "explain": "Bring the elder water, with the right hand.",
        "explainFr": "Apporte de l'eau à l'ancien, de la main droite.",
        "act": {
          "scene": "obi",
          "line": "Mepa wo kyɛw, fa nsuo bra.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Again\" in Twi?",
        "questionFr": "Comment dit-on « Encore » en twi ?",
        "correctAnswer": "Bio",
        "options": [
          "Bio",
          "Kɔ na bra",
          "Yɛbɛhyia bio",
          "Akwaaba"
        ],
        "explain": "\"Bio\" = Again.",
        "explainFr": "« Bio » = Encore."
      },
      {
        "id": "tw-s1c6-q12",
        "type": "multiple-choice",
        "question": "Nana hands you a cup. How do you take it?",
        "questionFr": "Nana te tend une tasse. Comment la prends-tu ?",
        "correctAnswer": "With the right hand and say Medaase",
        "options": [
          "With the right hand and say Medaase",
          "With the left hand",
          "Without a word",
          "You throw it"
        ],
        "correctAnswerFr": "De la main droite en disant Medaase",
        "optionsFr": [
          "De la main droite en disant Medaase",
          "De la main gauche",
          "Sans un mot",
          "Tu la lances"
        ]
      },
      {
        "id": "tw-s1c6-q13",
        "type": "multiple-choice",
        "question": "Nana tells you his leg hurts. What do you say?",
        "questionFr": "Nana te dit que sa jambe lui fait mal. Que dis-tu ?",
        "correctAnswer": "Due, Nana",
        "options": [
          "Due, Nana",
          "Kafra, Nana",
          "Akwaaba, Nana",
          "Yɛnkɔ, Nana"
        ]
      },
      {
        "id": "tw-s1c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Twi?",
        "questionFr": "Comment dit-on « Mon enfant » en twi ?",
        "correctAnswer": "Me ba",
        "options": [
          "Me ba",
          "Yaa ɛna",
          "Nana",
          "Yaa nana"
        ],
        "explain": "\"Me ba\" = My child.",
        "explainFr": "« Me ba » = Mon enfant."
      },
      {
        "id": "tw-s1c6-q15",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"Maakye!\" What do you answer?",
        "questionFr": "Une femme plus âgée te salue : « Maakye ! » Que réponds-tu ?",
        "correctAnswer": "Yaa ɛna",
        "options": [
          "Yaa ɛna",
          "Yaa nua",
          "Yaa agya",
          "Medaase"
        ],
        "explain": "The answer names who greeted you: an older woman = \"Yaa ɛna\".",
        "explainFr": "La réponse nomme qui t'a salué : une femme plus âgée = « Yaa ɛna »."
      },
      {
        "id": "tw-s1c6-q16",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Sɔre, me ba.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Sɔre, me ba. »",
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
        "explain": "\"Sɔre\" = stand up: it is time to go.",
        "explainFr": "« Sɔre » = lève-toi : il est l'heure de partir.",
        "act": {
          "scene": "obi",
          "line": "Sɔre, me ba.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1c6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry (for your pain)\" in Twi?",
        "questionFr": "Comment dit-on « Désolé (pour ta peine) » en twi ?",
        "correctAnswer": "Due",
        "options": [
          "Mede benkum",
          "Ma me",
          "Due",
          "Kafra"
        ],
        "explain": "\"Due\" = sorry when someone is hurt or sad.",
        "explainFr": "« Due » = désolé quand quelqu'un a mal ou est triste."
      },
      {
        "id": "tw-s1c6-q18",
        "type": "multiple-choice",
        "question": "Kwabena's father greets you: \"Maaha!\" What do you answer?",
        "questionFr": "Le père de Kwabena te salue : « Maaha ! » Que réponds-tu ?",
        "correctAnswer": "Yaa agya",
        "options": [
          "Yaa agya",
          "Yaa ɛna",
          "Yaa nua",
          "Da yie"
        ]
      },
      {
        "id": "tw-s1c6-q19",
        "type": "multiple-choice",
        "question": "You leave. Nana says \"Nante yie.\" What do you answer?",
        "questionFr": "Tu pars. Nana dit « Nante yie. » Que réponds-tu ?",
        "correctAnswer": "Medaase, Nana",
        "options": [
          "Medaase, Nana",
          "Akwaaba, Nana",
          "Kafra, Nana",
          "Maakye, Nana"
        ]
      },
      {
        "id": "tw-s1c6-q20",
        "type": "multiple-choice",
        "question": "What does \"Agya\" mean?",
        "questionFr": "Que veut dire « Agya » ?",
        "correctAnswer": "Father, sir",
        "options": [
          "Reply to an older woman",
          "Reply to an elder",
          "Father, sir",
          "Reply to an older man"
        ],
        "correctAnswerFr": "Père, monsieur",
        "optionsFr": [
          "Réponse à une femme âgée",
          "Réponse à un ancien",
          "Père, monsieur",
          "Réponse à un homme âgé"
        ],
        "explain": "\"Agya\" = father; also how you call an older man.",
        "explainFr": "« Agya » = père ; aussi pour appeler un homme plus âgé."
      }
    ]
  },
  {
    "id": "tw-s1c-7",
    "stageId": "twi-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Nana's respect test",
    "titleFr": "L'épreuve du respect de Nana",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-s1c7-q1",
        "type": "multiple-choice",
        "question": "The elder's respect test. He offers you a plate of food. What do you do?",
        "questionFr": "L'épreuve du respect. L'ancien t'offre une assiette. Que fais-tu ?",
        "correctAnswer": "Take it with the right hand and say Medaase",
        "options": [
          "Take it with the right hand and say Medaase",
          "Take it with the left hand, saying nothing",
          "Say Nante yie and leave",
          "Say Daabi"
        ],
        "correctAnswerFr": "La prendre de la main droite et dire Medaase",
        "optionsFr": [
          "La prendre de la main droite et dire Medaase",
          "La prendre de la main gauche sans rien dire",
          "Dire Nante yie et partir",
          "Dire Daabi"
        ],
        "talk": {
          "who": "elder",
          "line": "Gye, me ba.",
          "wave": true,
          "reply": "Medaase, Nana!"
        }
      },
      {
        "id": "tw-s1c7-m1",
        "type": "type-answer",
        "question": "Tell your friend you will meet again.",
        "questionFr": "Dis à ton ami que vous vous reverrez.",
        "correctAnswer": "Yɛbɛhyia bio"
      },
      {
        "id": "tw-s1c7-m2",
        "type": "type-answer",
        "question": "Type \"Walk well, goodbye\" in Twi",
        "questionFr": "Écris « Marche bien, au revoir » en twi",
        "correctAnswer": "Nante yie",
        "explain": "\"Nante\" = walk, \"yie\" = well.",
        "explainFr": "« Nante » = marche, « yie » = bien."
      },
      {
        "id": "tw-s1c7-m3",
        "type": "multiple-choice",
        "question": "Which hand do you shake with?",
        "questionFr": "Avec quelle main serres-tu la main ?",
        "correctAnswer": "The right hand",
        "options": [
          "The right hand",
          "The left hand",
          "Both feet",
          "Any hand"
        ],
        "correctAnswerFr": "La main droite",
        "optionsFr": [
          "La main droite",
          "La main gauche",
          "Les deux pieds",
          "N'importe quelle main"
        ],
        "explain": "\"Nsa nifa\" = the right hand. Never greet, give or eat with the left.",
        "explainFr": "« Nsa nifa » = la main droite. Jamais la gauche pour saluer, donner ou manger."
      },
      {
        "id": "tw-s1c7-m4",
        "type": "multiple-choice",
        "question": "Why do people call a chief \"Nana\"?",
        "questionFr": "Pourquoi appelle-t-on un chef « Nana » ?",
        "correctAnswer": "Nana is the respect title of chiefs and grandparents",
        "options": [
          "Nana is the respect title of chiefs and grandparents",
          "It is his first name",
          "It means \"go away\"",
          "It is a joke"
        ],
        "correctAnswerFr": "Nana est le titre de respect des chefs et des grands-parents",
        "optionsFr": [
          "Nana est le titre de respect des chefs et des grands-parents",
          "C'est son prénom",
          "Ça veut dire « va-t-en »",
          "C'est une blague"
        ]
      },
      {
        "id": "tw-s1c7-m5",
        "type": "multiple-choice",
        "question": "What does \"Mede benkum\" mean?",
        "questionFr": "Que veut dire « Mede benkum » ?",
        "correctAnswer": "Excuse my left hand",
        "options": [
          "Take, receive",
          "Sorry, excuse me",
          "Left",
          "Excuse my left hand"
        ],
        "correctAnswerFr": "Pardon pour la main gauche",
        "optionsFr": [
          "Prends, reçois",
          "Pardon, excuse-moi",
          "Gauche",
          "Pardon pour la main gauche"
        ],
        "explain": "\"Mede benkum\" = I use the left: say it when you must use your left hand.",
        "explainFr": "« Mede benkum » = j'utilise la gauche : dis-le quand tu dois utiliser la main gauche."
      },
      {
        "id": "tw-s1c7-m6",
        "type": "multiple-choice",
        "question": "Ama is going. What do you say?",
        "questionFr": "Ama s'en va. Que dis-tu ?",
        "correctAnswer": "Nante yie",
        "options": [
          "Nante yie",
          "Akwaaba",
          "Maakye",
          "Wo ho te sɛn"
        ]
      },
      {
        "id": "tw-s1c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Yɛn ho yɛ\" mean?",
        "questionFr": "Que veut dire « Yɛn ho yɛ » ?",
        "correctAnswer": "We are fine",
        "options": [
          "Good morning (polite)",
          "Good morning, everyone",
          "Right",
          "We are fine"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Bonjour (poli)",
          "Bonjour à tous",
          "Droite",
          "Nous allons bien"
        ],
        "explain": "\"Yɛn ho yɛ\" = We are fine.",
        "explainFr": "« Yɛn ho yɛ » = Nous allons bien."
      },
      {
        "id": "tw-s1c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Twi?",
        "questionFr": "Comment dit-on « Père, monsieur » en twi ?",
        "correctAnswer": "Agya",
        "options": [
          "Yaa agya",
          "Yaa nana",
          "Yaa ɛna",
          "Agya"
        ],
        "explain": "\"Agya\" = father; also how you call an older man.",
        "explainFr": "« Agya » = père ; aussi pour appeler un homme plus âgé."
      },
      {
        "id": "tw-s1c7-m9",
        "type": "type-answer",
        "question": "Greet a room of people in the morning.",
        "questionFr": "Salue une pièce pleine de monde le matin.",
        "correctAnswer": "Mema mo akye"
      },
      {
        "id": "tw-s1c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry, excuse me\" in Twi?",
        "questionFr": "Comment dit-on « Pardon, excuse-moi » en twi ?",
        "correctAnswer": "Kafra",
        "options": [
          "Mede benkum",
          "Benkum",
          "Kafra",
          "Ma me"
        ],
        "explain": "\"Kafra\" = Sorry, excuse me.",
        "explainFr": "« Kafra » = Pardon, excuse-moi."
      },
      {
        "id": "tw-s1c7-m11",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Mepa wo kyɛw, fa nsuo bra.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Mepa wo kyɛw, fa nsuo bra. »",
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
        "explain": "Bring the elder water, with the right hand.",
        "explainFr": "Apporte de l'eau à l'ancien, de la main droite.",
        "act": {
          "scene": "obi",
          "line": "Mepa wo kyɛw, fa nsuo bra.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Give me\" in Twi?",
        "questionFr": "Comment dit-on « Donne-moi » en twi ?",
        "correctAnswer": "Ma me",
        "options": [
          "Ma me",
          "Gye",
          "Kafra",
          "Mede benkum"
        ],
        "explain": "\"Ma me\" = Give me.",
        "explainFr": "« Ma me » = Donne-moi."
      },
      {
        "id": "tw-s1c7-m13",
        "type": "multiple-choice",
        "question": "What does \"Due\" mean?",
        "questionFr": "Que veut dire « Due » ?",
        "correctAnswer": "Sorry (for your pain)",
        "options": [
          "Sorry, excuse me",
          "Sorry (for your pain)",
          "Take, receive",
          "Give me"
        ],
        "correctAnswerFr": "Désolé (pour ta peine)",
        "optionsFr": [
          "Pardon, excuse-moi",
          "Désolé (pour ta peine)",
          "Prends, reçois",
          "Donne-moi"
        ],
        "explain": "\"Due\" = sorry when someone is hurt or sad.",
        "explainFr": "« Due » = désolé quand quelqu'un a mal ou est triste."
      },
      {
        "id": "tw-s1c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Reply to an older man\" in Twi?",
        "questionFr": "Comment dit-on « Réponse à un homme âgé » en twi ?",
        "correctAnswer": "Yaa agya",
        "options": [
          "Yaa nana",
          "Agya",
          "Yaa agya",
          "Ɛna"
        ],
        "explain": "\"Yaa agya\" = Reply to an older man.",
        "explainFr": "« Yaa agya » = Réponse à un homme âgé."
      },
      {
        "id": "tw-s1c7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Hand\" in Twi?",
        "questionFr": "Comment dit-on « Main » en twi ?",
        "correctAnswer": "Nsa",
        "options": [
          "Mo ho te sɛn?",
          "Nsa",
          "Mema mo akye",
          "Yɛn ho yɛ"
        ],
        "explain": "\"Nsa\" = Hand.",
        "explainFr": "« Nsa » = Main."
      },
      {
        "id": "tw-s1c7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Twi?",
        "questionFr": "Comment dit-on « Bienvenue » en twi ?",
        "correctAnswer": "Akwaaba",
        "options": [
          "Yɛbɛhyia bio",
          "Mekɔ",
          "Kɔ na bra",
          "Akwaaba"
        ],
        "explain": "\"Akwaaba\" = Welcome.",
        "explainFr": "« Akwaaba » = Bienvenue."
      },
      {
        "id": "tw-s1c7-m17",
        "type": "type-answer",
        "question": "Type \"Father, sir\" in Twi",
        "questionFr": "Écris « Père, monsieur » en twi",
        "correctAnswer": "Agya",
        "explain": "\"Agya\" = father; also how you call an older man.",
        "explainFr": "« Agya » = père ; aussi pour appeler un homme plus âgé."
      },
      {
        "id": "tw-s1c7-m18",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Sɔre, me ba.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Sɔre, me ba. »",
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
        "explain": "\"Sɔre\" = stand up: it is time to go.",
        "explainFr": "« Sɔre » = lève-toi : il est l'heure de partir.",
        "act": {
          "scene": "obi",
          "line": "Sɔre, me ba.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-s1c7-q20",
        "type": "multiple-choice",
        "question": "The elder smiles: \"Wobu nnipa!\" What does it mean?",
        "questionFr": "L'ancien sourit : « Wobu nnipa ! » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "You respect people",
        "options": [
          "You respect people",
          "You are late",
          "You are a drummer",
          "You are hungry"
        ],
        "correctAnswerFr": "Tu respectes les gens",
        "optionsFr": [
          "Tu respectes les gens",
          "Tu es en retard",
          "Tu es tambourineur",
          "Tu as faim"
        ],
        "explain": "\"Bu\" = respect, \"nnipa\" = people. A good person: that is you now!",
        "explainFr": "« Bu » = respecter, « nnipa » = les gens. Une personne de bien : c'est toi maintenant !",
        "talk": {
          "who": "elder",
          "line": "Wobu nnipa, me ba!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // >>> stage-2 (art/lessons/twi_stage2.py)
  {
    "id": "tw-k2a-1",
    "stageId": "twi-stage-2",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Akwaaba! Arriving at the palace",
    "titleFr": "Akwaaba ! Arriver au palais",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2a1-q1",
        "type": "multiple-choice",
        "question": "You reach the palace. Nana Owusu greets you at the veranda. What does he say?",
        "questionFr": "Tu arrives au palais. Nana Owusu te reçoit sous la véranda. Que dit-il ?",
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
          "line": "Akwaaba, me ba!",
          "wave": true,
          "reply": "Medaase, Nana!"
        }
      },
      {
        "id": "tw-k2a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ahemfie\" mean?",
        "questionFr": "Que veut dire « Ahemfie » ?",
        "correctAnswer": "Palace",
        "options": [
          "Spokesman",
          "Palace",
          "Visitor, guest",
          "Chief, king"
        ],
        "correctAnswerFr": "Palais",
        "optionsFr": [
          "Porte-parole",
          "Palais",
          "Visiteur, invité",
          "Chef, roi"
        ],
        "explain": "\"Ahemfie\" = the chief's house, the palace (ɔhene = chief, fie = house).",
        "explainFr": "« Ahemfie » = la maison du chef, le palais."
      },
      {
        "id": "tw-k2a1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ɔhene\" mean?",
        "questionFr": "Que veut dire « Ɔhene » ?",
        "correctAnswer": "Chief, king",
        "options": [
          "Spokesman",
          "Chief, king",
          "Visitor, guest",
          "Welcome"
        ],
        "correctAnswerFr": "Chef, roi",
        "optionsFr": [
          "Porte-parole",
          "Chef, roi",
          "Visiteur, invité",
          "Bienvenue"
        ],
        "explain": "\"Ɔhene\" = Chief, king.",
        "explainFr": "« Ɔhene » = Chef, roi."
      },
      {
        "id": "tw-k2a1-q4",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Akwaaba. Tena ase.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Akwaaba. Tena ase. »",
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
          "line": "Akwaaba. Tena ase.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2a1-q5",
        "type": "multiple-choice",
        "question": "What does \"Akwaaba\" mean?",
        "questionFr": "Que veut dire « Akwaaba » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Sit down",
          "Welcome",
          "Spokesman",
          "Palace"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Assieds-toi",
          "Bienvenue",
          "Porte-parole",
          "Palais"
        ],
        "explain": "\"Akwaaba\" = Welcome.",
        "explainFr": "« Akwaaba » = Bienvenue."
      },
      {
        "id": "tw-k2a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Tena ase\" mean?",
        "questionFr": "Que veut dire « Tena ase » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Welcome",
          "Chief, king",
          "Sit down",
          "Spokesman"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Bienvenue",
          "Chef, roi",
          "Assieds-toi",
          "Porte-parole"
        ],
        "explain": "\"Tena\" = sit, stay; \"ase\" = down.",
        "explainFr": "« Tena » = s'asseoir, « ase » = en bas."
      },
      {
        "id": "tw-k2a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Ɔkyeame\" mean?",
        "questionFr": "Que veut dire « Ɔkyeame » ?",
        "correctAnswer": "Spokesman",
        "options": [
          "Chief, king",
          "Palace",
          "Visitor, guest",
          "Spokesman"
        ],
        "correctAnswerFr": "Porte-parole",
        "optionsFr": [
          "Chef, roi",
          "Palais",
          "Visiteur, invité",
          "Porte-parole"
        ],
        "explain": "\"Ɔkyeame\" = the chief's spokesman: you speak to the chief through him.",
        "explainFr": "« Ɔkyeame » = le porte-parole du chef : on parle au chef par lui."
      },
      {
        "id": "tw-k2a1-q8",
        "type": "multiple-choice",
        "question": "A guest sits down at an Akan house. What comes first?",
        "questionFr": "Un invité s'assoit dans une maison akan. Que vient-il en premier ?",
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
        "explain": "The host gives the guest water first, then asks \"Amanneɛ bɛn?\" = what news (why have you come)?",
        "explainFr": "L'hôte offre d'abord de l'eau, puis demande « Amanneɛ bɛn ? » = quelles nouvelles (pourquoi viens-tu) ?"
      },
      {
        "id": "tw-k2a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Ɔhɔhoɔ\" mean?",
        "questionFr": "Que veut dire « Ɔhɔhoɔ » ?",
        "correctAnswer": "Visitor, guest",
        "options": [
          "Palace",
          "Sit down",
          "Visitor, guest",
          "Spokesman"
        ],
        "correctAnswerFr": "Visiteur, invité",
        "optionsFr": [
          "Palais",
          "Assieds-toi",
          "Visiteur, invité",
          "Porte-parole"
        ],
        "explain": "\"Ɔhɔhoɔ\" = Visitor, guest.",
        "explainFr": "« Ɔhɔhoɔ » = Visiteur, invité."
      },
      {
        "id": "tw-k2a1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Twi?",
        "questionFr": "Comment dit-on « Assieds-toi » en twi ?",
        "correctAnswer": "Tena ase",
        "options": [
          "Ɔkyeame",
          "Ahemfie",
          "Ɔhene",
          "Tena ase"
        ],
        "explain": "\"Tena\" = sit, stay; \"ase\" = down.",
        "explainFr": "« Tena » = s'asseoir, « ase » = en bas."
      },
      {
        "id": "tw-k2a1-q11",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Fa nsuo ma ɔhɔhoɔ no.\"",
        "questionFr": "Fais ce que dit Ama : « Fa nsuo ma ɔhɔhoɔ no. »",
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
        "explain": "\"Fa nsuo ma ɔhɔhoɔ no\" = give the guest water.",
        "explainFr": "« Fa nsuo ma ɔhɔhoɔ no » = donne de l'eau à l'invité.",
        "act": {
          "scene": "obi",
          "line": "Fa nsuo ma ɔhɔhoɔ no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2a1-q12",
        "type": "type-answer",
        "question": "Type \"Palace\" in Twi",
        "questionFr": "Écris « Palais » en twi",
        "correctAnswer": "Ahemfie",
        "explain": "\"Ahemfie\" = the chief's house, the palace (ɔhene = chief, fie = house).",
        "explainFr": "« Ahemfie » = la maison du chef, le palais."
      },
      {
        "id": "tw-k2a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Visitor, guest\" in Twi?",
        "questionFr": "Comment dit-on « Visiteur, invité » en twi ?",
        "correctAnswer": "Ɔhɔhoɔ",
        "options": [
          "Ɔhɔhoɔ",
          "Ɔhene",
          "Ahemfie",
          "Tena ase"
        ],
        "explain": "\"Ɔhɔhoɔ\" = Visitor, guest.",
        "explainFr": "« Ɔhɔhoɔ » = Visiteur, invité."
      },
      {
        "id": "tw-k2a1-q14",
        "type": "multiple-choice",
        "question": "You want to speak to the chief. Who carries your words to him?",
        "questionFr": "Tu veux parler au chef. Qui lui porte tes mots ?",
        "correctAnswer": "The spokesman",
        "options": [
          "The spokesman",
          "The drummer",
          "The cook",
          "Nobody"
        ],
        "correctAnswerFr": "Le porte-parole",
        "optionsFr": [
          "Le porte-parole",
          "Le tambourineur",
          "Le cuisinier",
          "Personne"
        ],
        "explain": "The ɔkyeame holds a carved staff and speaks for the chief, both ways.",
        "explainFr": "L'ɔkyeame tient un bâton sculpté et parle pour le chef, dans les deux sens."
      },
      {
        "id": "tw-k2a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Twi?",
        "questionFr": "Comment dit-on « Bienvenue » en twi ?",
        "correctAnswer": "Akwaaba",
        "options": [
          "Ɔhene",
          "Ɔhɔhoɔ",
          "Akwaaba",
          "Ɔkyeame"
        ],
        "explain": "\"Akwaaba\" = Welcome.",
        "explainFr": "« Akwaaba » = Bienvenue."
      },
      {
        "id": "tw-k2a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Spokesman\" in Twi?",
        "questionFr": "Comment dit-on « Porte-parole » en twi ?",
        "correctAnswer": "Ɔkyeame",
        "options": [
          "Ɔkyeame",
          "Ɔhɔhoɔ",
          "Tena ase",
          "Ɔhene"
        ],
        "explain": "\"Ɔkyeame\" = the chief's spokesman: you speak to the chief through him.",
        "explainFr": "« Ɔkyeame » = le porte-parole du chef : on parle au chef par lui."
      },
      {
        "id": "tw-k2a1-q17",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Bra ha, ɔhɔhoɔ.\"",
        "questionFr": "Fais ce que dit Ama : « Bra ha, ɔhɔhoɔ. »",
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
        "explain": "Ama calls the guest over: you!",
        "explainFr": "Ama appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "Bra ha, ɔhɔhoɔ.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2a1-q18",
        "type": "type-answer",
        "question": "Type \"Chief, king\" in Twi",
        "questionFr": "Écris « Chef, roi » en twi",
        "correctAnswer": "Ɔhene",
        "explain": "\"Ɔhene\" = Chief, king.",
        "explainFr": "« Ɔhene » = Chef, roi."
      },
      {
        "id": "tw-k2a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Palace\" in Twi?",
        "questionFr": "Comment dit-on « Palais » en twi ?",
        "correctAnswer": "Ahemfie",
        "options": [
          "Tena ase",
          "Ɔhene",
          "Ɔhɔhoɔ",
          "Ahemfie"
        ],
        "explain": "\"Ahemfie\" = the chief's house, the palace (ɔhene = chief, fie = house).",
        "explainFr": "« Ahemfie » = la maison du chef, le palais."
      },
      {
        "id": "tw-k2a1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Chief, king\" in Twi?",
        "questionFr": "Comment dit-on « Chef, roi » en twi ?",
        "correctAnswer": "Ɔhene",
        "options": [
          "Ɔkyeame",
          "Ahemfie",
          "Akwaaba",
          "Ɔhene"
        ],
        "explain": "\"Ɔhene\" = Chief, king.",
        "explainFr": "« Ɔhene » = Chef, roi."
      }
    ]
  },
  {
    "id": "tw-k2a-2",
    "stageId": "twi-stage-2",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ma me, gye: asking, giving, thanking",
    "titleFr": "Ma me, gye : demander, donner, remercier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2a2-q1",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Mepa wo kyɛw, ma me nsuo, me ba.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Mepa wo kyɛw, ma me nsuo, me ba. »",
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
        "explain": "\"Ma me nsuo\" = give me water: the elder asks politely.",
        "explainFr": "« Ma me nsuo » = donne-moi de l'eau : l'ancien demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Mepa wo kyɛw, ma me nsuo, me ba.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Ma me\" mean?",
        "questionFr": "Que veut dire « Ma me » ?",
        "correctAnswer": "Give me",
        "options": [
          "Yam",
          "Take, receive",
          "Bring it",
          "Give me"
        ],
        "correctAnswerFr": "Donne-moi",
        "optionsFr": [
          "Igname",
          "Prends, reçois",
          "Apporte-le",
          "Donne-moi"
        ],
        "explain": "\"Ma me\" = Give me.",
        "explainFr": "« Ma me » = Donne-moi."
      },
      {
        "id": "tw-k2a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Medaase pii\" mean?",
        "questionFr": "Que veut dire « Medaase pii » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Thank you very much",
          "It is nothing",
          "Bring it",
          "Take, receive"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Merci beaucoup",
          "Ce n'est rien",
          "Apporte-le",
          "Prends, reçois"
        ],
        "explain": "\"Medaase pii\" = Thank you very much.",
        "explainFr": "« Medaase pii » = Merci beaucoup."
      },
      {
        "id": "tw-k2a2-q4",
        "type": "multiple-choice",
        "question": "What does \"Ɛnnyɛ hwee\" mean?",
        "questionFr": "Que veut dire « Ɛnnyɛ hwee » ?",
        "correctAnswer": "It is nothing",
        "options": [
          "Give me",
          "It is nothing",
          "Bring it",
          "Take, receive"
        ],
        "correctAnswerFr": "Ce n'est rien",
        "optionsFr": [
          "Donne-moi",
          "Ce n'est rien",
          "Apporte-le",
          "Prends, reçois"
        ],
        "explain": "\"Ɛnnyɛ hwee\" = it is nothing: the answer to thank you.",
        "explainFr": "« Ɛnnyɛ hwee » = ce n'est rien : la réponse à merci."
      },
      {
        "id": "tw-k2a2-q5",
        "type": "multiple-choice",
        "question": "Nana says \"Medaase pii!\" What do you answer?",
        "questionFr": "Nana dit « Medaase pii ! » Que réponds-tu ?",
        "correctAnswer": "Ɛnnyɛ hwee",
        "options": [
          "Ɛnnyɛ hwee",
          "Akwaaba",
          "Tena ase",
          "Kafra"
        ],
        "talk": {
          "who": "elder",
          "line": "Medaase pii!",
          "wave": true,
          "reply": "Ɛnnyɛ hwee, Nana!"
        }
      },
      {
        "id": "tw-k2a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Bayerɛ\" mean?",
        "questionFr": "Que veut dire « Bayerɛ » ?",
        "correctAnswer": "Yam",
        "options": [
          "Yam",
          "Bring it",
          "It is nothing",
          "Give me"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Igname",
          "Apporte-le",
          "Ce n'est rien",
          "Donne-moi"
        ],
        "explain": "\"Bayerɛ\" = Yam.",
        "explainFr": "« Bayerɛ » = Igname."
      },
      {
        "id": "tw-k2a2-q7",
        "type": "multiple-choice",
        "question": "What does \"Fa bra\" mean?",
        "questionFr": "Que veut dire « Fa bra » ?",
        "correctAnswer": "Bring it",
        "options": [
          "Thank you very much",
          "Bring it",
          "Take, receive",
          "Give me"
        ],
        "correctAnswerFr": "Apporte-le",
        "optionsFr": [
          "Merci beaucoup",
          "Apporte-le",
          "Prends, reçois",
          "Donne-moi"
        ],
        "explain": "\"Fa ... bra\" = take and come: bring.",
        "explainFr": "« Fa ... bra » = prends et viens : apporte."
      },
      {
        "id": "tw-k2a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Gye\" mean?",
        "questionFr": "Que veut dire « Gye » ?",
        "correctAnswer": "Take, receive",
        "options": [
          "Bring it",
          "It is nothing",
          "Take, receive",
          "Give me"
        ],
        "correctAnswerFr": "Prends, reçois",
        "optionsFr": [
          "Apporte-le",
          "Ce n'est rien",
          "Prends, reçois",
          "Donne-moi"
        ],
        "explain": "\"Gye\" = Take, receive.",
        "explainFr": "« Gye » = Prends, reçois."
      },
      {
        "id": "tw-k2a2-q9",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Mepa wo kyɛw, fa bayerɛ no bra.\"",
        "questionFr": "Fais ce que dit Ama : « Mepa wo kyɛw, fa bayerɛ no bra. »",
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
        "explain": "\"Fa bayerɛ no bra\" = bring the yam.",
        "explainFr": "« Fa bayerɛ no bra » = apporte l'igname.",
        "act": {
          "scene": "obi",
          "line": "Mepa wo kyɛw, fa bayerɛ no bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2a2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"It is nothing\" in Twi?",
        "questionFr": "Comment dit-on « Ce n'est rien » en twi ?",
        "correctAnswer": "Ɛnnyɛ hwee",
        "options": [
          "Gye",
          "Ɛnnyɛ hwee",
          "Fa bra",
          "Ma me"
        ],
        "explain": "\"Ɛnnyɛ hwee\" = it is nothing: the answer to thank you.",
        "explainFr": "« Ɛnnyɛ hwee » = ce n'est rien : la réponse à merci."
      },
      {
        "id": "tw-k2a2-q11",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Twi",
        "questionFr": "Écris « Merci beaucoup » en twi",
        "correctAnswer": "Medaase pii",
        "explain": "\"Medaase pii\" = Thank you very much.",
        "explainFr": "« Medaase pii » = Merci beaucoup."
      },
      {
        "id": "tw-k2a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Bring it\" in Twi?",
        "questionFr": "Comment dit-on « Apporte-le » en twi ?",
        "correctAnswer": "Fa bra",
        "options": [
          "Ma me",
          "Gye",
          "Bayerɛ",
          "Fa bra"
        ],
        "explain": "\"Fa ... bra\" = take and come: bring.",
        "explainFr": "« Fa ... bra » = prends et viens : apporte."
      },
      {
        "id": "tw-k2a2-q13",
        "type": "multiple-choice",
        "question": "Kwabena hands you a yam: \"Gye!\" What does he mean?",
        "questionFr": "Kwabena te tend une igname : « Gye ! » Que veut-il dire ?",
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
          "line": "Gye!",
          "reply": "Medaase!"
        }
      },
      {
        "id": "tw-k2a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Give me\" in Twi?",
        "questionFr": "Comment dit-on « Donne-moi » en twi ?",
        "correctAnswer": "Ma me",
        "options": [
          "Gye",
          "Bayerɛ",
          "Medaase pii",
          "Ma me"
        ],
        "explain": "\"Ma me\" = Give me.",
        "explainFr": "« Ma me » = Donne-moi."
      },
      {
        "id": "tw-k2a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Twi?",
        "questionFr": "Comment dit-on « Merci beaucoup » en twi ?",
        "correctAnswer": "Medaase pii",
        "options": [
          "Bayerɛ",
          "Ɛnnyɛ hwee",
          "Gye",
          "Medaase pii"
        ],
        "explain": "\"Medaase pii\" = Thank you very much.",
        "explainFr": "« Medaase pii » = Merci beaucoup."
      },
      {
        "id": "tw-k2a2-q16",
        "type": "type-answer",
        "question": "Type \"Give me\" in Twi",
        "questionFr": "Écris « Donne-moi » en twi",
        "correctAnswer": "Ma me",
        "explain": "\"Ma me\" = Give me.",
        "explainFr": "« Ma me » = Donne-moi."
      },
      {
        "id": "tw-k2a2-q17",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Mepa wo kyɛw, fa me kɛntɛn no.\"",
        "questionFr": "Fais ce que dit Ama : « Mepa wo kyɛw, fa me kɛntɛn no. »",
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
        "explain": "Help her: take her basket.",
        "explainFr": "Aide-la : prends son panier.",
        "act": {
          "scene": "obi",
          "line": "Mepa wo kyɛw, fa me kɛntɛn no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Take, receive\" in Twi?",
        "questionFr": "Comment dit-on « Prends, reçois » en twi ?",
        "correctAnswer": "Gye",
        "options": [
          "Medaase pii",
          "Gye",
          "Ma me",
          "Ɛnnyɛ hwee"
        ],
        "explain": "\"Gye\" = Take, receive.",
        "explainFr": "« Gye » = Prends, reçois."
      },
      {
        "id": "tw-k2a2-q19",
        "type": "type-answer",
        "question": "Type \"It is nothing\" in Twi",
        "questionFr": "Écris « Ce n'est rien » en twi",
        "correctAnswer": "Ɛnnyɛ hwee",
        "explain": "\"Ɛnnyɛ hwee\" = it is nothing: the answer to thank you.",
        "explainFr": "« Ɛnnyɛ hwee » = ce n'est rien : la réponse à merci."
      },
      {
        "id": "tw-k2a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Yam\" in Twi?",
        "questionFr": "Comment dit-on « Igname » en twi ?",
        "correctAnswer": "Bayerɛ",
        "options": [
          "Fa bra",
          "Bayerɛ",
          "Gye",
          "Medaase pii"
        ],
        "explain": "\"Bayerɛ\" = Yam.",
        "explainFr": "« Bayerɛ » = Igname."
      }
    ]
  },
  {
    "id": "tw-k2a-3",
    "stageId": "twi-stage-2",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Nsuo ne bese: water and kola for the guest",
    "titleFr": "Nsuo ne bese : l'eau et la kola de l'invité",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2a3-q1",
        "type": "multiple-choice",
        "question": "What does \"Bese\" mean?",
        "questionFr": "Que veut dire « Bese » ?",
        "correctAnswer": "Kola nut",
        "options": [
          "Peace",
          "Kola nut",
          "Water",
          "Cup"
        ],
        "correctAnswerFr": "Noix de kola",
        "optionsFr": [
          "Paix",
          "Noix de kola",
          "Eau",
          "Tasse"
        ],
        "explain": "\"Bese\" = kola nut, shared with guests and elders.",
        "explainFr": "« Bese » = noix de kola, partagée avec les invités et les anciens."
      },
      {
        "id": "tw-k2a3-q2",
        "type": "multiple-choice",
        "question": "Nana asks \"Amanneɛ bɛn?\" after your water. What is the polite answer?",
        "questionFr": "Nana demande « Amanneɛ bɛn ? » après ton eau. Quelle est la réponse polie ?",
        "correctAnswer": "Asomdwoeɛ",
        "options": [
          "Asomdwoeɛ",
          "Ɛnnyɛ hwee",
          "Da yie",
          "Gye"
        ],
        "explain": "\"Asomdwoeɛ\" = peace: I come in peace. Then you say why you came.",
        "explainFr": "« Asomdwoeɛ » = paix : je viens en paix. Puis tu dis pourquoi tu viens.",
        "talk": {
          "who": "elder",
          "line": "Amanneɛ bɛn?",
          "reply": "Ɛyɛ!"
        }
      },
      {
        "id": "tw-k2a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Amanneɛ\" mean?",
        "questionFr": "Que veut dire « Amanneɛ » ?",
        "correctAnswer": "News, the purpose of a visit",
        "options": [
          "What news?",
          "News, the purpose of a visit",
          "Peace",
          "Cup"
        ],
        "correctAnswerFr": "Nouvelles, but de la visite",
        "optionsFr": [
          "Quelles nouvelles ?",
          "Nouvelles, but de la visite",
          "Paix",
          "Tasse"
        ],
        "explain": "\"Amanneɛ\" = News, the purpose of a visit.",
        "explainFr": "« Amanneɛ » = Nouvelles, but de la visite."
      },
      {
        "id": "tw-k2a3-q4",
        "type": "multiple-choice",
        "question": "What does \"Amanneɛ bɛn?\" mean?",
        "questionFr": "Que veut dire « Amanneɛ bɛn? » ?",
        "correctAnswer": "What news?",
        "options": [
          "What news?",
          "News, the purpose of a visit",
          "Cup",
          "Peace"
        ],
        "correctAnswerFr": "Quelles nouvelles ?",
        "optionsFr": [
          "Quelles nouvelles ?",
          "Nouvelles, but de la visite",
          "Tasse",
          "Paix"
        ],
        "explain": "\"Amanneɛ bɛn?\" = what news? The host asks after the water: why have you come?",
        "explainFr": "« Amanneɛ bɛn ? » = quelles nouvelles ? L'hôte demande après l'eau : pourquoi viens-tu ?"
      },
      {
        "id": "tw-k2a3-q5",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Fa bese no bra.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Fa bese no bra. »",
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
        "explain": "\"Fa bese no bra\" = bring the kola nut.",
        "explainFr": "« Fa bese no bra » = apporte la noix de kola.",
        "act": {
          "scene": "obi",
          "line": "Fa bese no bra.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Asomdwoeɛ\" mean?",
        "questionFr": "Que veut dire « Asomdwoeɛ » ?",
        "correctAnswer": "Peace",
        "options": [
          "News, the purpose of a visit",
          "Kola nut",
          "Peace",
          "Cup"
        ],
        "correctAnswerFr": "Paix",
        "optionsFr": [
          "Nouvelles, but de la visite",
          "Noix de kola",
          "Paix",
          "Tasse"
        ],
        "explain": "\"Asomdwoeɛ\" = peace: \"I come in peace\" is the usual answer.",
        "explainFr": "« Asomdwoeɛ » = paix : « je viens en paix » est la réponse habituelle."
      },
      {
        "id": "tw-k2a3-q7",
        "type": "multiple-choice",
        "question": "What does \"Nsuo\" mean?",
        "questionFr": "Que veut dire « Nsuo » ?",
        "correctAnswer": "Water",
        "options": [
          "What news?",
          "Water",
          "Cup",
          "Peace"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Quelles nouvelles ?",
          "Eau",
          "Tasse",
          "Paix"
        ],
        "explain": "\"Nsuo\" = Water.",
        "explainFr": "« Nsuo » = Eau."
      },
      {
        "id": "tw-k2a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Kuruwa\" mean?",
        "questionFr": "Que veut dire « Kuruwa » ?",
        "correctAnswer": "Cup",
        "options": [
          "What news?",
          "Peace",
          "Cup",
          "News, the purpose of a visit"
        ],
        "correctAnswerFr": "Tasse",
        "optionsFr": [
          "Quelles nouvelles ?",
          "Paix",
          "Tasse",
          "Nouvelles, but de la visite"
        ],
        "explain": "\"Kuruwa\" = Cup.",
        "explainFr": "« Kuruwa » = Tasse."
      },
      {
        "id": "tw-k2a3-q9",
        "type": "multiple-choice",
        "question": "How do you say \"What news?\" in Twi?",
        "questionFr": "Comment dit-on « Quelles nouvelles ? » en twi ?",
        "correctAnswer": "Amanneɛ bɛn?",
        "options": [
          "Amanneɛ bɛn?",
          "Kuruwa",
          "Asomdwoeɛ",
          "Nsuo"
        ],
        "explain": "\"Amanneɛ bɛn?\" = what news? The host asks after the water: why have you come?",
        "explainFr": "« Amanneɛ bɛn ? » = quelles nouvelles ? L'hôte demande après l'eau : pourquoi viens-tu ?"
      },
      {
        "id": "tw-k2a3-q10",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Fa kuruwa nsuo bra.\"",
        "questionFr": "Fais ce que dit Ama : « Fa kuruwa nsuo bra. »",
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
        "explain": "\"Kuruwa nsuo\" = a cup of water.",
        "explainFr": "« Kuruwa nsuo » = une tasse d'eau.",
        "act": {
          "scene": "obi",
          "line": "Fa kuruwa nsuo bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2a3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Cup\" in Twi?",
        "questionFr": "Comment dit-on « Tasse » en twi ?",
        "correctAnswer": "Kuruwa",
        "options": [
          "Asomdwoeɛ",
          "Amanneɛ bɛn?",
          "Kuruwa",
          "Amanneɛ"
        ],
        "explain": "\"Kuruwa\" = Cup.",
        "explainFr": "« Kuruwa » = Tasse."
      },
      {
        "id": "tw-k2a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Twi?",
        "questionFr": "Comment dit-on « Eau » en twi ?",
        "correctAnswer": "Nsuo",
        "options": [
          "Asomdwoeɛ",
          "Nsuo",
          "Amanneɛ",
          "Bese"
        ],
        "explain": "\"Nsuo\" = Water.",
        "explainFr": "« Nsuo » = Eau."
      },
      {
        "id": "tw-k2a3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"News, the purpose of a visit\" in Twi?",
        "questionFr": "Comment dit-on « Nouvelles, but de la visite » en twi ?",
        "correctAnswer": "Amanneɛ",
        "options": [
          "Kuruwa",
          "Amanneɛ bɛn?",
          "Nsuo",
          "Amanneɛ"
        ],
        "explain": "\"Amanneɛ\" = News, the purpose of a visit.",
        "explainFr": "« Amanneɛ » = Nouvelles, but de la visite."
      },
      {
        "id": "tw-k2a3-q14",
        "type": "multiple-choice",
        "question": "Nana breaks the kola nut. What does sharing it mean?",
        "questionFr": "Nana casse la noix de kola. Que veut dire la partager ?",
        "correctAnswer": "Friendship and welcome",
        "options": [
          "Friendship and welcome",
          "You must leave",
          "The food is late",
          "Nothing"
        ],
        "correctAnswerFr": "L'amitié et l'accueil",
        "optionsFr": [
          "L'amitié et l'accueil",
          "Tu dois partir",
          "Le repas est en retard",
          "Rien"
        ]
      },
      {
        "id": "tw-k2a3-q15",
        "type": "type-answer",
        "question": "Type \"News, the purpose of a visit\" in Twi",
        "questionFr": "Écris « Nouvelles, but de la visite » en twi",
        "correctAnswer": "Amanneɛ",
        "explain": "\"Amanneɛ\" = News, the purpose of a visit.",
        "explainFr": "« Amanneɛ » = Nouvelles, but de la visite."
      },
      {
        "id": "tw-k2a3-q16",
        "type": "type-answer",
        "question": "Type \"Kola nut\" in Twi",
        "questionFr": "Écris « Noix de kola » en twi",
        "correctAnswer": "Bese",
        "explain": "\"Bese\" = kola nut, shared with guests and elders.",
        "explainFr": "« Bese » = noix de kola, partagée avec les invités et les anciens."
      },
      {
        "id": "tw-k2a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Kola nut\" in Twi?",
        "questionFr": "Comment dit-on « Noix de kola » en twi ?",
        "correctAnswer": "Bese",
        "options": [
          "Kuruwa",
          "Bese",
          "Amanneɛ bɛn?",
          "Nsuo"
        ],
        "explain": "\"Bese\" = kola nut, shared with guests and elders.",
        "explainFr": "« Bese » = noix de kola, partagée avec les invités et les anciens."
      },
      {
        "id": "tw-k2a3-q18",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Tena ase ka yɛn ho.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Tena ase ka yɛn ho. »",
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
        "explain": "\"Ka yɛn ho\" = with us: sit down with us.",
        "explainFr": "« Ka yɛn ho » = avec nous : assieds-toi avec nous.",
        "act": {
          "scene": "obi",
          "line": "Tena ase ka yɛn ho.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2a3-q19",
        "type": "type-answer",
        "question": "Type \"What news?\" in Twi",
        "questionFr": "Écris « Quelles nouvelles ? » en twi",
        "correctAnswer": "Amanneɛ bɛn",
        "explain": "\"Amanneɛ bɛn?\" = what news? The host asks after the water: why have you come?",
        "explainFr": "« Amanneɛ bɛn ? » = quelles nouvelles ? L'hôte demande après l'eau : pourquoi viens-tu ?"
      },
      {
        "id": "tw-k2a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Peace\" in Twi?",
        "questionFr": "Comment dit-on « Paix » en twi ?",
        "correctAnswer": "Asomdwoeɛ",
        "options": [
          "Bese",
          "Amanneɛ bɛn?",
          "Asomdwoeɛ",
          "Amanneɛ"
        ],
        "explain": "\"Asomdwoeɛ\" = peace: \"I come in peace\" is the usual answer.",
        "explainFr": "« Asomdwoeɛ » = paix : « je viens en paix » est la réponse habituelle."
      }
    ]
  },
  {
    "id": "tw-k2a-4",
    "stageId": "twi-stage-2",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Kofi's atumpan and the adowa",
    "titleFr": "L'atumpan de Kofi et l'adowa",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2a4-q1",
        "type": "multiple-choice",
        "question": "Kofi plays the atumpan. Why are they called talking drums?",
        "questionFr": "Kofi joue de l'atumpan. Pourquoi les appelle-t-on tambours parlants ?",
        "correctAnswer": "They copy the tones of Twi",
        "options": [
          "They copy the tones of Twi",
          "They are very loud",
          "They have mouths",
          "Nobody knows"
        ],
        "correctAnswerFr": "Ils imitent les tons du twi",
        "optionsFr": [
          "Ils imitent les tons du twi",
          "Ils sont très forts",
          "Ils ont une bouche",
          "Personne ne sait"
        ],
        "explain": "A high drum and a low drum copy the high and low tones of words: drummers can send messages.",
        "explainFr": "Un tambour aigu et un grave imitent les tons hauts et bas : les tambourineurs envoient des messages."
      },
      {
        "id": "tw-k2a4-q2",
        "type": "multiple-choice",
        "question": "What does \"Atumpan\" mean?",
        "questionFr": "Que veut dire « Atumpan » ?",
        "correctAnswer": "Talking drums",
        "options": [
          "Adowa dance",
          "Go left",
          "Go right",
          "Talking drums"
        ],
        "correctAnswerFr": "Tambours parlants",
        "optionsFr": [
          "Danse adowa",
          "Va à gauche",
          "Va à droite",
          "Tambours parlants"
        ],
        "explain": "\"Atumpan\" = the pair of talking drums: they copy the tones of Twi and \"speak\".",
        "explainFr": "« Atumpan » = la paire de tambours parlants : ils imitent les tons du twi et « parlent »."
      },
      {
        "id": "tw-k2a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Twene\" mean?",
        "questionFr": "Que veut dire « Twene » ?",
        "correctAnswer": "Drum",
        "options": [
          "Go right",
          "Drum",
          "Talking drums",
          "Stand up"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "Va à droite",
          "Tambour",
          "Tambours parlants",
          "Lève-toi"
        ],
        "explain": "\"Twene\" = Drum.",
        "explainFr": "« Twene » = Tambour."
      },
      {
        "id": "tw-k2a4-q4",
        "type": "multiple-choice",
        "question": "Do what Kofi says: \"Sɔre!\"",
        "questionFr": "Fais ce que dit Kofi : « Sɔre! »",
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
        "explain": "\"Sɔre\" = stand up.",
        "explainFr": "« Sɔre » = lève-toi.",
        "act": {
          "scene": "obi",
          "line": "Sɔre!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "tw-k2a4-q5",
        "type": "multiple-choice",
        "question": "What does \"Sa\" mean?",
        "questionFr": "Que veut dire « Sa » ?",
        "correctAnswer": "Dance",
        "options": [
          "Go left",
          "Go right",
          "Adowa dance",
          "Dance"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Va à gauche",
          "Va à droite",
          "Danse adowa",
          "Danse"
        ],
        "explain": "\"Sa\" = Dance.",
        "explainFr": "« Sa » = Danse."
      },
      {
        "id": "tw-k2a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Adowa\" mean?",
        "questionFr": "Que veut dire « Adowa » ?",
        "correctAnswer": "Adowa dance",
        "options": [
          "Talking drums",
          "Go right",
          "Drum",
          "Adowa dance"
        ],
        "correctAnswerFr": "Danse adowa",
        "optionsFr": [
          "Tambours parlants",
          "Va à droite",
          "Tambour",
          "Danse adowa"
        ],
        "explain": "\"Adowa\" = the graceful Asante dance, the hands tell the story.",
        "explainFr": "« Adowa » = la danse gracieuse des Ashanti, les mains racontent."
      },
      {
        "id": "tw-k2a4-q7",
        "type": "multiple-choice",
        "question": "Do what Kofi says: \"Bra ha!\"",
        "questionFr": "Fais ce que dit Kofi : « Bra ha! »",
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
        "explain": "\"Bra ha\" = come here.",
        "explainFr": "« Bra ha » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Bra ha!",
          "npc": "obinna"
        }
      },
      {
        "id": "tw-k2a4-q8",
        "type": "multiple-choice",
        "question": "What does \"Sɔre\" mean?",
        "questionFr": "Que veut dire « Sɔre » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Stand up",
          "Go right",
          "Drum",
          "Go left"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Lève-toi",
          "Va à droite",
          "Tambour",
          "Va à gauche"
        ],
        "explain": "\"Sɔre\" = Stand up.",
        "explainFr": "« Sɔre » = Lève-toi."
      },
      {
        "id": "tw-k2a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Kɔ nifa\" mean?",
        "questionFr": "Que veut dire « Kɔ nifa » ?",
        "correctAnswer": "Go right",
        "options": [
          "Drum",
          "Talking drums",
          "Dance",
          "Go right"
        ],
        "correctAnswerFr": "Va à droite",
        "optionsFr": [
          "Tambour",
          "Tambours parlants",
          "Danse",
          "Va à droite"
        ],
        "explain": "\"Kɔ nifa\" = Go right.",
        "explainFr": "« Kɔ nifa » = Va à droite."
      },
      {
        "id": "tw-k2a4-q10",
        "type": "multiple-choice",
        "question": "Do what Kofi says: \"Kɔ nifa!\"",
        "questionFr": "Fais ce que dit Kofi : « Kɔ nifa! »",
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
        "explain": "\"Kɔ nifa\" = go to the right.",
        "explainFr": "« Kɔ nifa » = va à droite.",
        "act": {
          "scene": "obi",
          "line": "Kɔ nifa!",
          "npc": "obinna"
        }
      },
      {
        "id": "tw-k2a4-q11",
        "type": "multiple-choice",
        "question": "What does \"Kɔ benkum\" mean?",
        "questionFr": "Que veut dire « Kɔ benkum » ?",
        "correctAnswer": "Go left",
        "options": [
          "Go left",
          "Dance",
          "Stand up",
          "Go right"
        ],
        "correctAnswerFr": "Va à gauche",
        "optionsFr": [
          "Va à gauche",
          "Danse",
          "Lève-toi",
          "Va à droite"
        ],
        "explain": "\"Kɔ benkum\" = Go left.",
        "explainFr": "« Kɔ benkum » = Va à gauche."
      },
      {
        "id": "tw-k2a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Talking drums\" in Twi?",
        "questionFr": "Comment dit-on « Tambours parlants » en twi ?",
        "correctAnswer": "Atumpan",
        "options": [
          "Sa",
          "Adowa",
          "Atumpan",
          "Kɔ nifa"
        ],
        "explain": "\"Atumpan\" = the pair of talking drums: they copy the tones of Twi and \"speak\".",
        "explainFr": "« Atumpan » = la paire de tambours parlants : ils imitent les tons du twi et « parlent »."
      },
      {
        "id": "tw-k2a4-q13",
        "type": "multiple-choice",
        "question": "Do what Kofi says: \"Kɔ benkum!\"",
        "questionFr": "Fais ce que dit Kofi : « Kɔ benkum! »",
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
        "explain": "\"Kɔ benkum\" = go to the left.",
        "explainFr": "« Kɔ benkum » = va à gauche.",
        "act": {
          "scene": "obi",
          "line": "Kɔ benkum!",
          "npc": "obinna"
        }
      },
      {
        "id": "tw-k2a4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Drum\" in Twi?",
        "questionFr": "Comment dit-on « Tambour » en twi ?",
        "correctAnswer": "Twene",
        "options": [
          "Kɔ benkum",
          "Twene",
          "Sa",
          "Sɔre"
        ],
        "explain": "\"Twene\" = Drum.",
        "explainFr": "« Twene » = Tambour."
      },
      {
        "id": "tw-k2a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Twi?",
        "questionFr": "Comment dit-on « Lève-toi » en twi ?",
        "correctAnswer": "Sɔre",
        "options": [
          "Kɔ benkum",
          "Twene",
          "Sɔre",
          "Kɔ nifa"
        ],
        "explain": "\"Sɔre\" = Stand up.",
        "explainFr": "« Sɔre » = Lève-toi."
      },
      {
        "id": "tw-k2a4-q16",
        "type": "multiple-choice",
        "question": "Do what Kofi says: \"Sa adowa!\"",
        "questionFr": "Fais ce que dit Kofi : « Sa adowa! »",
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
        "explain": "\"Sa adowa!\" = dance the adowa! Soft steps, the hands speak.",
        "explainFr": "« Sa adowa ! » = danse l'adowa ! Pas doux, les mains parlent.",
        "act": {
          "scene": "obi",
          "line": "Sa adowa!",
          "npc": "obinna"
        }
      },
      {
        "id": "tw-k2a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Dance\" in Twi?",
        "questionFr": "Comment dit-on « Danse » en twi ?",
        "correctAnswer": "Sa",
        "options": [
          "Sa",
          "Twene",
          "Kɔ nifa",
          "Kɔ benkum"
        ],
        "explain": "\"Sa\" = Dance.",
        "explainFr": "« Sa » = Danse."
      },
      {
        "id": "tw-k2a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Go right\" in Twi?",
        "questionFr": "Comment dit-on « Va à droite » en twi ?",
        "correctAnswer": "Kɔ nifa",
        "options": [
          "Adowa",
          "Sa",
          "Sɔre",
          "Kɔ nifa"
        ],
        "explain": "\"Kɔ nifa\" = Go right.",
        "explainFr": "« Kɔ nifa » = Va à droite."
      },
      {
        "id": "tw-k2a4-q19",
        "type": "multiple-choice",
        "question": "Do what Kofi says: \"Ɛyɛ! Seesei tena ase.\"",
        "questionFr": "Fais ce que dit Kofi : « Ɛyɛ! Seesei tena ase. »",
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
        "explain": "\"Seesei\" = now.",
        "explainFr": "« Seesei » = maintenant.",
        "act": {
          "scene": "obi",
          "line": "Ɛyɛ! Seesei tena ase.",
          "npc": "obinna"
        }
      },
      {
        "id": "tw-k2a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Adowa dance\" in Twi?",
        "questionFr": "Comment dit-on « Danse adowa » en twi ?",
        "correctAnswer": "Adowa",
        "options": [
          "Adowa",
          "Sa",
          "Kɔ nifa",
          "Atumpan"
        ],
        "explain": "\"Adowa\" = the graceful Asante dance, the hands tell the story.",
        "explainFr": "« Adowa » = la danse gracieuse des Ashanti, les mains racontent."
      }
    ]
  },
  {
    "id": "tw-k2a-5",
    "stageId": "twi-stage-2",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the palace chest",
    "titleFr": "Révision : le coffre du palais",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2a5-q1",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Twi",
        "questionFr": "Écris « Merci beaucoup » en twi",
        "correctAnswer": "Medaase pii",
        "explain": "\"Medaase pii\" = Thank you very much.",
        "explainFr": "« Medaase pii » = Merci beaucoup."
      },
      {
        "id": "tw-k2a5-q2",
        "type": "multiple-choice",
        "question": "What does \"Sa\" mean?",
        "questionFr": "Que veut dire « Sa » ?",
        "correctAnswer": "Dance",
        "options": [
          "Go left",
          "Go right",
          "Adowa dance",
          "Dance"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Va à gauche",
          "Va à droite",
          "Danse adowa",
          "Danse"
        ],
        "explain": "\"Sa\" = Dance.",
        "explainFr": "« Sa » = Danse."
      },
      {
        "id": "tw-k2a5-q3",
        "type": "multiple-choice",
        "question": "What does \"Amanneɛ bɛn?\" mean?",
        "questionFr": "Que veut dire « Amanneɛ bɛn? » ?",
        "correctAnswer": "What news?",
        "options": [
          "What news?",
          "News, the purpose of a visit",
          "Cup",
          "Peace"
        ],
        "correctAnswerFr": "Quelles nouvelles ?",
        "optionsFr": [
          "Quelles nouvelles ?",
          "Nouvelles, but de la visite",
          "Tasse",
          "Paix"
        ],
        "explain": "\"Amanneɛ bɛn?\" = what news? The host asks after the water: why have you come?",
        "explainFr": "« Amanneɛ bɛn ? » = quelles nouvelles ? L'hôte demande après l'eau : pourquoi viens-tu ?"
      },
      {
        "id": "tw-k2a5-q4",
        "type": "multiple-choice",
        "question": "What does \"Kɔ nifa\" mean?",
        "questionFr": "Que veut dire « Kɔ nifa » ?",
        "correctAnswer": "Go right",
        "options": [
          "Drum",
          "Talking drums",
          "Dance",
          "Go right"
        ],
        "correctAnswerFr": "Va à droite",
        "optionsFr": [
          "Tambour",
          "Tambours parlants",
          "Danse",
          "Va à droite"
        ],
        "explain": "\"Kɔ nifa\" = Go right.",
        "explainFr": "« Kɔ nifa » = Va à droite."
      },
      {
        "id": "tw-k2a5-q5",
        "type": "multiple-choice",
        "question": "Do what Kofi says: \"Sɔre!\"",
        "questionFr": "Fais ce que dit Kofi : « Sɔre! »",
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
        "explain": "\"Sɔre\" = stand up.",
        "explainFr": "« Sɔre » = lève-toi.",
        "act": {
          "scene": "obi",
          "line": "Sɔre!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "tw-k2a5-q6",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Bra ha, ɔhɔhoɔ.\"",
        "questionFr": "Fais ce que dit Ama : « Bra ha, ɔhɔhoɔ. »",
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
        "explain": "Ama calls the guest over: you!",
        "explainFr": "Ama appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "Bra ha, ɔhɔhoɔ.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2a5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Give me\" in Twi?",
        "questionFr": "Comment dit-on « Donne-moi » en twi ?",
        "correctAnswer": "Ma me",
        "options": [
          "Gye",
          "Bayerɛ",
          "Medaase pii",
          "Ma me"
        ],
        "explain": "\"Ma me\" = Give me.",
        "explainFr": "« Ma me » = Donne-moi."
      },
      {
        "id": "tw-k2a5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Palace\" in Twi?",
        "questionFr": "Comment dit-on « Palais » en twi ?",
        "correctAnswer": "Ahemfie",
        "options": [
          "Tena ase",
          "Ɔhene",
          "Ɔhɔhoɔ",
          "Ahemfie"
        ],
        "explain": "\"Ahemfie\" = the chief's house, the palace (ɔhene = chief, fie = house).",
        "explainFr": "« Ahemfie » = la maison du chef, le palais."
      },
      {
        "id": "tw-k2a5-q9",
        "type": "multiple-choice",
        "question": "What does \"Ɔhene\" mean?",
        "questionFr": "Que veut dire « Ɔhene » ?",
        "correctAnswer": "Chief, king",
        "options": [
          "Spokesman",
          "Chief, king",
          "Visitor, guest",
          "Welcome"
        ],
        "correctAnswerFr": "Chef, roi",
        "optionsFr": [
          "Porte-parole",
          "Chef, roi",
          "Visiteur, invité",
          "Bienvenue"
        ],
        "explain": "\"Ɔhene\" = Chief, king.",
        "explainFr": "« Ɔhene » = Chef, roi."
      },
      {
        "id": "tw-k2a5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Peace\" in Twi?",
        "questionFr": "Comment dit-on « Paix » en twi ?",
        "correctAnswer": "Asomdwoeɛ",
        "options": [
          "Bese",
          "Amanneɛ bɛn?",
          "Asomdwoeɛ",
          "Amanneɛ"
        ],
        "explain": "\"Asomdwoeɛ\" = peace: \"I come in peace\" is the usual answer.",
        "explainFr": "« Asomdwoeɛ » = paix : « je viens en paix » est la réponse habituelle."
      },
      {
        "id": "tw-k2a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Adowa dance\" in Twi?",
        "questionFr": "Comment dit-on « Danse adowa » en twi ?",
        "correctAnswer": "Adowa",
        "options": [
          "Adowa",
          "Sa",
          "Kɔ nifa",
          "Atumpan"
        ],
        "explain": "\"Adowa\" = the graceful Asante dance, the hands tell the story.",
        "explainFr": "« Adowa » = la danse gracieuse des Ashanti, les mains racontent."
      },
      {
        "id": "tw-k2a5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Twi?",
        "questionFr": "Comment dit-on « Bienvenue » en twi ?",
        "correctAnswer": "Akwaaba",
        "options": [
          "Ɔhene",
          "Ɔhɔhoɔ",
          "Akwaaba",
          "Ɔkyeame"
        ],
        "explain": "\"Akwaaba\" = Welcome.",
        "explainFr": "« Akwaaba » = Bienvenue."
      },
      {
        "id": "tw-k2a5-q13",
        "type": "multiple-choice",
        "question": "What does \"Ɔhɔhoɔ\" mean?",
        "questionFr": "Que veut dire « Ɔhɔhoɔ » ?",
        "correctAnswer": "Visitor, guest",
        "options": [
          "Palace",
          "Sit down",
          "Visitor, guest",
          "Spokesman"
        ],
        "correctAnswerFr": "Visiteur, invité",
        "optionsFr": [
          "Palais",
          "Assieds-toi",
          "Visiteur, invité",
          "Porte-parole"
        ],
        "explain": "\"Ɔhɔhoɔ\" = Visitor, guest.",
        "explainFr": "« Ɔhɔhoɔ » = Visiteur, invité."
      },
      {
        "id": "tw-k2a5-q14",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Tena ase ka yɛn ho.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Tena ase ka yɛn ho. »",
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
        "explain": "\"Ka yɛn ho\" = with us: sit down with us.",
        "explainFr": "« Ka yɛn ho » = avec nous : assieds-toi avec nous.",
        "act": {
          "scene": "obi",
          "line": "Tena ase ka yɛn ho.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2a5-q15",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Mepa wo kyɛw, ma me nsuo, me ba.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Mepa wo kyɛw, ma me nsuo, me ba. »",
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
        "explain": "\"Ma me nsuo\" = give me water: the elder asks politely.",
        "explainFr": "« Ma me nsuo » = donne-moi de l'eau : l'ancien demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Mepa wo kyɛw, ma me nsuo, me ba.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2a5-q16",
        "type": "multiple-choice",
        "question": "What does \"Twene\" mean?",
        "questionFr": "Que veut dire « Twene » ?",
        "correctAnswer": "Drum",
        "options": [
          "Go right",
          "Drum",
          "Talking drums",
          "Stand up"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "Va à droite",
          "Tambour",
          "Tambours parlants",
          "Lève-toi"
        ],
        "explain": "\"Twene\" = Drum.",
        "explainFr": "« Twene » = Tambour."
      },
      {
        "id": "tw-k2a5-q17",
        "type": "multiple-choice",
        "question": "What does \"Bese\" mean?",
        "questionFr": "Que veut dire « Bese » ?",
        "correctAnswer": "Kola nut",
        "options": [
          "Peace",
          "Kola nut",
          "Water",
          "Cup"
        ],
        "correctAnswerFr": "Noix de kola",
        "optionsFr": [
          "Paix",
          "Noix de kola",
          "Eau",
          "Tasse"
        ],
        "explain": "\"Bese\" = kola nut, shared with guests and elders.",
        "explainFr": "« Bese » = noix de kola, partagée avec les invités et les anciens."
      },
      {
        "id": "tw-k2a5-q18",
        "type": "multiple-choice",
        "question": "What does \"Bayerɛ\" mean?",
        "questionFr": "Que veut dire « Bayerɛ » ?",
        "correctAnswer": "Yam",
        "options": [
          "Yam",
          "Bring it",
          "It is nothing",
          "Give me"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Igname",
          "Apporte-le",
          "Ce n'est rien",
          "Donne-moi"
        ],
        "explain": "\"Bayerɛ\" = Yam.",
        "explainFr": "« Bayerɛ » = Igname."
      },
      {
        "id": "tw-k2a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It is nothing\" in Twi?",
        "questionFr": "Comment dit-on « Ce n'est rien » en twi ?",
        "correctAnswer": "Ɛnnyɛ hwee",
        "options": [
          "Gye",
          "Ɛnnyɛ hwee",
          "Fa bra",
          "Ma me"
        ],
        "explain": "\"Ɛnnyɛ hwee\" = it is nothing: the answer to thank you.",
        "explainFr": "« Ɛnnyɛ hwee » = ce n'est rien : la réponse à merci."
      },
      {
        "id": "tw-k2a5-q20",
        "type": "multiple-choice",
        "question": "What does \"Nsuo\" mean?",
        "questionFr": "Que veut dire « Nsuo » ?",
        "correctAnswer": "Water",
        "options": [
          "What news?",
          "Water",
          "Cup",
          "Peace"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Quelles nouvelles ?",
          "Eau",
          "Tasse",
          "Paix"
        ],
        "explain": "\"Nsuo\" = Water.",
        "explainFr": "« Nsuo » = Eau."
      }
    ]
  },
  {
    "id": "tw-k2a-6",
    "stageId": "twi-stage-2",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "An afternoon at the palace",
    "titleFr": "Un après-midi au palais",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2a6-q1",
        "type": "multiple-choice",
        "question": "Afternoon at the palace. Nana Owusu greets you. What do you answer?",
        "questionFr": "L'après-midi au palais. Nana Owusu te salue. Que réponds-tu ?",
        "correctAnswer": "Yaa nana",
        "options": [
          "Yaa nana",
          "Yaa nua",
          "Da yie",
          "Gye"
        ],
        "talk": {
          "who": "elder",
          "line": "Maaha, me ba!",
          "wave": true,
          "reply": "Akwaaba!"
        }
      },
      {
        "id": "tw-k2a6-q2",
        "type": "multiple-choice",
        "question": "What does \"Fa bra\" mean?",
        "questionFr": "Que veut dire « Fa bra » ?",
        "correctAnswer": "Bring it",
        "options": [
          "Thank you very much",
          "Bring it",
          "Take, receive",
          "Give me"
        ],
        "correctAnswerFr": "Apporte-le",
        "optionsFr": [
          "Merci beaucoup",
          "Apporte-le",
          "Prends, reçois",
          "Donne-moi"
        ],
        "explain": "\"Fa ... bra\" = take and come: bring.",
        "explainFr": "« Fa ... bra » = prends et viens : apporte."
      },
      {
        "id": "tw-k2a6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Twi?",
        "questionFr": "Comment dit-on « Merci beaucoup » en twi ?",
        "correctAnswer": "Medaase pii",
        "options": [
          "Bayerɛ",
          "Ɛnnyɛ hwee",
          "Gye",
          "Medaase pii"
        ],
        "explain": "\"Medaase pii\" = Thank you very much.",
        "explainFr": "« Medaase pii » = Merci beaucoup."
      },
      {
        "id": "tw-k2a6-q4",
        "type": "multiple-choice",
        "question": "What does \"Kɔ benkum\" mean?",
        "questionFr": "Que veut dire « Kɔ benkum » ?",
        "correctAnswer": "Go left",
        "options": [
          "Go left",
          "Dance",
          "Stand up",
          "Go right"
        ],
        "correctAnswerFr": "Va à gauche",
        "optionsFr": [
          "Va à gauche",
          "Danse",
          "Lève-toi",
          "Va à droite"
        ],
        "explain": "\"Kɔ benkum\" = Go left.",
        "explainFr": "« Kɔ benkum » = Va à gauche."
      },
      {
        "id": "tw-k2a6-q5",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Tena ase.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Tena ase. »",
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
          "line": "Tena ase.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2a6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Chief, king\" in Twi?",
        "questionFr": "Comment dit-on « Chef, roi » en twi ?",
        "correctAnswer": "Ɔhene",
        "options": [
          "Ɔkyeame",
          "Ahemfie",
          "Akwaaba",
          "Ɔhene"
        ],
        "explain": "\"Ɔhene\" = Chief, king.",
        "explainFr": "« Ɔhene » = Chef, roi."
      },
      {
        "id": "tw-k2a6-q7",
        "type": "multiple-choice",
        "question": "What does \"Atumpan\" mean?",
        "questionFr": "Que veut dire « Atumpan » ?",
        "correctAnswer": "Talking drums",
        "options": [
          "Adowa dance",
          "Go left",
          "Go right",
          "Talking drums"
        ],
        "correctAnswerFr": "Tambours parlants",
        "optionsFr": [
          "Danse adowa",
          "Va à gauche",
          "Va à droite",
          "Tambours parlants"
        ],
        "explain": "\"Atumpan\" = the pair of talking drums: they copy the tones of Twi and \"speak\".",
        "explainFr": "« Atumpan » = la paire de tambours parlants : ils imitent les tons du twi et « parlent »."
      },
      {
        "id": "tw-k2a6-q8",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Fa bese ma ahɔhoɔ no.\"",
        "questionFr": "Fais ce que dit Ama : « Fa bese ma ahɔhoɔ no. »",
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
        "explain": "\"Ahɔhoɔ\" = guests (many).",
        "explainFr": "« Ahɔhoɔ » = les invités.",
        "act": {
          "scene": "obi",
          "line": "Fa bese ma ahɔhoɔ no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2a6-q9",
        "type": "multiple-choice",
        "question": "Nana breaks the kola nut. What does sharing it mean?",
        "questionFr": "Nana casse la noix de kola. Que veut dire la partager ?",
        "correctAnswer": "Friendship and welcome",
        "options": [
          "Friendship and welcome",
          "You must leave",
          "The food is late",
          "Nothing"
        ],
        "correctAnswerFr": "L'amitié et l'accueil",
        "optionsFr": [
          "L'amitié et l'accueil",
          "Tu dois partir",
          "Le repas est en retard",
          "Rien"
        ]
      },
      {
        "id": "tw-k2a6-q10",
        "type": "multiple-choice",
        "question": "What does \"Kɔ nifa\" mean?",
        "questionFr": "Que veut dire « Kɔ nifa » ?",
        "correctAnswer": "Go right",
        "options": [
          "Drum",
          "Talking drums",
          "Dance",
          "Go right"
        ],
        "correctAnswerFr": "Va à droite",
        "optionsFr": [
          "Tambour",
          "Tambours parlants",
          "Danse",
          "Va à droite"
        ],
        "explain": "\"Kɔ nifa\" = Go right.",
        "explainFr": "« Kɔ nifa » = Va à droite."
      },
      {
        "id": "tw-k2a6-q11",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Ma me nsuo.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Ma me nsuo. »",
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
        "explain": "The elder asks for water.",
        "explainFr": "L'ancien demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Ma me nsuo.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2a6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Yam\" in Twi?",
        "questionFr": "Comment dit-on « Igname » en twi ?",
        "correctAnswer": "Bayerɛ",
        "options": [
          "Fa bra",
          "Bayerɛ",
          "Gye",
          "Medaase pii"
        ],
        "explain": "\"Bayerɛ\" = Yam.",
        "explainFr": "« Bayerɛ » = Igname."
      },
      {
        "id": "tw-k2a6-q13",
        "type": "multiple-choice",
        "question": "What does \"Bayerɛ\" mean?",
        "questionFr": "Que veut dire « Bayerɛ » ?",
        "correctAnswer": "Yam",
        "options": [
          "Yam",
          "Bring it",
          "It is nothing",
          "Give me"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Igname",
          "Apporte-le",
          "Ce n'est rien",
          "Donne-moi"
        ],
        "explain": "\"Bayerɛ\" = Yam.",
        "explainFr": "« Bayerɛ » = Igname."
      },
      {
        "id": "tw-k2a6-q14",
        "type": "multiple-choice",
        "question": "Do what Kofi says: \"Sɔre! Sa!\"",
        "questionFr": "Fais ce que dit Kofi : « Sɔre! Sa! »",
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
        "explain": "Kofi plays: dance!",
        "explainFr": "Kofi joue : danse !",
        "act": {
          "scene": "obi",
          "line": "Sɔre! Sa!",
          "npc": "obinna"
        }
      },
      {
        "id": "tw-k2a6-q15",
        "type": "multiple-choice",
        "question": "What does \"Sɔre\" mean?",
        "questionFr": "Que veut dire « Sɔre » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Stand up",
          "Go right",
          "Drum",
          "Go left"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Lève-toi",
          "Va à droite",
          "Tambour",
          "Va à gauche"
        ],
        "explain": "\"Sɔre\" = Stand up.",
        "explainFr": "« Sɔre » = Lève-toi."
      },
      {
        "id": "tw-k2a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Bese\" mean?",
        "questionFr": "Que veut dire « Bese » ?",
        "correctAnswer": "Kola nut",
        "options": [
          "Peace",
          "Kola nut",
          "Water",
          "Cup"
        ],
        "correctAnswerFr": "Noix de kola",
        "optionsFr": [
          "Paix",
          "Noix de kola",
          "Eau",
          "Tasse"
        ],
        "explain": "\"Bese\" = kola nut, shared with guests and elders.",
        "explainFr": "« Bese » = noix de kola, partagée avec les invités et les anciens."
      },
      {
        "id": "tw-k2a6-q17",
        "type": "multiple-choice",
        "question": "Nana asks \"Amanneɛ bɛn?\" What do you say?",
        "questionFr": "Nana demande « Amanneɛ bɛn ? » Que dis-tu ?",
        "correctAnswer": "Asomdwoeɛ",
        "options": [
          "Asomdwoeɛ",
          "Akwaaba",
          "Kafra",
          "Sa"
        ]
      },
      {
        "id": "tw-k2a6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Take, receive\" in Twi?",
        "questionFr": "Comment dit-on « Prends, reçois » en twi ?",
        "correctAnswer": "Gye",
        "options": [
          "Medaase pii",
          "Gye",
          "Ma me",
          "Ɛnnyɛ hwee"
        ],
        "explain": "\"Gye\" = Take, receive.",
        "explainFr": "« Gye » = Prends, reçois."
      },
      {
        "id": "tw-k2a6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Go right\" in Twi?",
        "questionFr": "Comment dit-on « Va à droite » en twi ?",
        "correctAnswer": "Kɔ nifa",
        "options": [
          "Adowa",
          "Sa",
          "Sɔre",
          "Kɔ nifa"
        ],
        "explain": "\"Kɔ nifa\" = Go right.",
        "explainFr": "« Kɔ nifa » = Va à droite."
      },
      {
        "id": "tw-k2a6-q20",
        "type": "multiple-choice",
        "question": "What does \"Ɛnnyɛ hwee\" mean?",
        "questionFr": "Que veut dire « Ɛnnyɛ hwee » ?",
        "correctAnswer": "It is nothing",
        "options": [
          "Give me",
          "It is nothing",
          "Bring it",
          "Take, receive"
        ],
        "correctAnswerFr": "Ce n'est rien",
        "optionsFr": [
          "Donne-moi",
          "Ce n'est rien",
          "Apporte-le",
          "Prends, reçois"
        ],
        "explain": "\"Ɛnnyɛ hwee\" = it is nothing: the answer to thank you.",
        "explainFr": "« Ɛnnyɛ hwee » = ce n'est rien : la réponse à merci."
      }
    ]
  },
  {
    "id": "tw-k2a-7",
    "stageId": "twi-stage-2",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Nana Owusu's test",
    "titleFr": "L'épreuve de Nana Owusu",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2a7-q1",
        "type": "multiple-choice",
        "question": "Nana's test. You arrive while Nana and two old men sit on the veranda. Whom do you greet first?",
        "questionFr": "L'épreuve de Nana. Tu arrives quand Nana et deux vieillards sont assis sous la véranda. Qui salues-tu d'abord ?",
        "correctAnswer": "The man on the right, then along to the left",
        "options": [
          "The man on the right, then along to the left",
          "The youngest",
          "Nobody",
          "Only Nana, with the left hand"
        ],
        "correctAnswerFr": "L'homme de droite, puis vers la gauche",
        "optionsFr": [
          "L'homme de droite, puis vers la gauche",
          "Le plus jeune",
          "Personne",
          "Seulement Nana, main gauche"
        ],
        "explain": "Right to left, with the right hand: Mema mo akye!",
        "explainFr": "De droite à gauche, main droite : Mema mo akye !",
        "talk": {
          "who": "elder",
          "line": "Akwaaba, me ba!",
          "wave": true,
          "reply": "Medaase!"
        }
      },
      {
        "id": "tw-k2a7-m1",
        "type": "multiple-choice",
        "question": "What does \"Kuruwa\" mean?",
        "questionFr": "Que veut dire « Kuruwa » ?",
        "correctAnswer": "Cup",
        "options": [
          "What news?",
          "Peace",
          "Cup",
          "News, the purpose of a visit"
        ],
        "correctAnswerFr": "Tasse",
        "optionsFr": [
          "Quelles nouvelles ?",
          "Paix",
          "Tasse",
          "Nouvelles, but de la visite"
        ],
        "explain": "\"Kuruwa\" = Cup.",
        "explainFr": "« Kuruwa » = Tasse."
      },
      {
        "id": "tw-k2a7-m2",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Ma me nsuo.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Ma me nsuo. »",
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
        "explain": "The elder asks for water.",
        "explainFr": "L'ancien demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Ma me nsuo.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2a7-m3",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Fa bese ma ahɔhoɔ no.\"",
        "questionFr": "Fais ce que dit Ama : « Fa bese ma ahɔhoɔ no. »",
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
        "explain": "\"Ahɔhoɔ\" = guests (many).",
        "explainFr": "« Ahɔhoɔ » = les invités.",
        "act": {
          "scene": "obi",
          "line": "Fa bese ma ahɔhoɔ no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2a7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Cup\" in Twi?",
        "questionFr": "Comment dit-on « Tasse » en twi ?",
        "correctAnswer": "Kuruwa",
        "options": [
          "Asomdwoeɛ",
          "Amanneɛ bɛn?",
          "Kuruwa",
          "Amanneɛ"
        ],
        "explain": "\"Kuruwa\" = Cup.",
        "explainFr": "« Kuruwa » = Tasse."
      },
      {
        "id": "tw-k2a7-m5",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Twi",
        "questionFr": "Écris « Merci beaucoup » en twi",
        "correctAnswer": "Medaase pii",
        "explain": "\"Medaase pii\" = Thank you very much.",
        "explainFr": "« Medaase pii » = Merci beaucoup."
      },
      {
        "id": "tw-k2a7-m6",
        "type": "multiple-choice",
        "question": "What does \"Sɔre\" mean?",
        "questionFr": "Que veut dire « Sɔre » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Stand up",
          "Go right",
          "Drum",
          "Go left"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Lève-toi",
          "Va à droite",
          "Tambour",
          "Va à gauche"
        ],
        "explain": "\"Sɔre\" = Stand up.",
        "explainFr": "« Sɔre » = Lève-toi."
      },
      {
        "id": "tw-k2a7-m7",
        "type": "multiple-choice",
        "question": "What does \"Ɔhene\" mean?",
        "questionFr": "Que veut dire « Ɔhene » ?",
        "correctAnswer": "Chief, king",
        "options": [
          "Spokesman",
          "Chief, king",
          "Visitor, guest",
          "Welcome"
        ],
        "correctAnswerFr": "Chef, roi",
        "optionsFr": [
          "Porte-parole",
          "Chef, roi",
          "Visiteur, invité",
          "Bienvenue"
        ],
        "explain": "\"Ɔhene\" = Chief, king.",
        "explainFr": "« Ɔhene » = Chef, roi."
      },
      {
        "id": "tw-k2a7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Peace\" in Twi?",
        "questionFr": "Comment dit-on « Paix » en twi ?",
        "correctAnswer": "Asomdwoeɛ",
        "options": [
          "Bese",
          "Amanneɛ bɛn?",
          "Asomdwoeɛ",
          "Amanneɛ"
        ],
        "explain": "\"Asomdwoeɛ\" = peace: \"I come in peace\" is the usual answer.",
        "explainFr": "« Asomdwoeɛ » = paix : « je viens en paix » est la réponse habituelle."
      },
      {
        "id": "tw-k2a7-m9",
        "type": "multiple-choice",
        "question": "What does \"Medaase pii\" mean?",
        "questionFr": "Que veut dire « Medaase pii » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Thank you very much",
          "It is nothing",
          "Bring it",
          "Take, receive"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Merci beaucoup",
          "Ce n'est rien",
          "Apporte-le",
          "Prends, reçois"
        ],
        "explain": "\"Medaase pii\" = Thank you very much.",
        "explainFr": "« Medaase pii » = Merci beaucoup."
      },
      {
        "id": "tw-k2a7-m10",
        "type": "multiple-choice",
        "question": "What does \"Ahemfie\" mean?",
        "questionFr": "Que veut dire « Ahemfie » ?",
        "correctAnswer": "Palace",
        "options": [
          "Spokesman",
          "Palace",
          "Visitor, guest",
          "Chief, king"
        ],
        "correctAnswerFr": "Palais",
        "optionsFr": [
          "Porte-parole",
          "Palais",
          "Visiteur, invité",
          "Chef, roi"
        ],
        "explain": "\"Ahemfie\" = the chief's house, the palace (ɔhene = chief, fie = house).",
        "explainFr": "« Ahemfie » = la maison du chef, le palais."
      },
      {
        "id": "tw-k2a7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Twi?",
        "questionFr": "Comment dit-on « Assieds-toi » en twi ?",
        "correctAnswer": "Tena ase",
        "options": [
          "Ɔkyeame",
          "Ahemfie",
          "Ɔhene",
          "Tena ase"
        ],
        "explain": "\"Tena\" = sit, stay; \"ase\" = down.",
        "explainFr": "« Tena » = s'asseoir, « ase » = en bas."
      },
      {
        "id": "tw-k2a7-m12",
        "type": "multiple-choice",
        "question": "What does \"Gye\" mean?",
        "questionFr": "Que veut dire « Gye » ?",
        "correctAnswer": "Take, receive",
        "options": [
          "Bring it",
          "It is nothing",
          "Take, receive",
          "Give me"
        ],
        "correctAnswerFr": "Prends, reçois",
        "optionsFr": [
          "Apporte-le",
          "Ce n'est rien",
          "Prends, reçois",
          "Donne-moi"
        ],
        "explain": "\"Gye\" = Take, receive.",
        "explainFr": "« Gye » = Prends, reçois."
      },
      {
        "id": "tw-k2a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Twi?",
        "questionFr": "Comment dit-on « Lève-toi » en twi ?",
        "correctAnswer": "Sɔre",
        "options": [
          "Kɔ benkum",
          "Twene",
          "Sɔre",
          "Kɔ nifa"
        ],
        "explain": "\"Sɔre\" = Stand up.",
        "explainFr": "« Sɔre » = Lève-toi."
      },
      {
        "id": "tw-k2a7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Twi?",
        "questionFr": "Comment dit-on « Bienvenue » en twi ?",
        "correctAnswer": "Akwaaba",
        "options": [
          "Ɔhene",
          "Ɔhɔhoɔ",
          "Akwaaba",
          "Ɔkyeame"
        ],
        "explain": "\"Akwaaba\" = Welcome.",
        "explainFr": "« Akwaaba » = Bienvenue."
      },
      {
        "id": "tw-k2a7-m15",
        "type": "multiple-choice",
        "question": "What does \"Adowa\" mean?",
        "questionFr": "Que veut dire « Adowa » ?",
        "correctAnswer": "Adowa dance",
        "options": [
          "Talking drums",
          "Go right",
          "Drum",
          "Adowa dance"
        ],
        "correctAnswerFr": "Danse adowa",
        "optionsFr": [
          "Tambours parlants",
          "Va à droite",
          "Tambour",
          "Danse adowa"
        ],
        "explain": "\"Adowa\" = the graceful Asante dance, the hands tell the story.",
        "explainFr": "« Adowa » = la danse gracieuse des Ashanti, les mains racontent."
      },
      {
        "id": "tw-k2a7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Bring it\" in Twi?",
        "questionFr": "Comment dit-on « Apporte-le » en twi ?",
        "correctAnswer": "Fa bra",
        "options": [
          "Ma me",
          "Gye",
          "Bayerɛ",
          "Fa bra"
        ],
        "explain": "\"Fa ... bra\" = take and come: bring.",
        "explainFr": "« Fa ... bra » = prends et viens : apporte."
      },
      {
        "id": "tw-k2a7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Adowa dance\" in Twi?",
        "questionFr": "Comment dit-on « Danse adowa » en twi ?",
        "correctAnswer": "Adowa",
        "options": [
          "Adowa",
          "Sa",
          "Kɔ nifa",
          "Atumpan"
        ],
        "explain": "\"Adowa\" = the graceful Asante dance, the hands tell the story.",
        "explainFr": "« Adowa » = la danse gracieuse des Ashanti, les mains racontent."
      },
      {
        "id": "tw-k2a7-m18",
        "type": "multiple-choice",
        "question": "What does \"Bese\" mean?",
        "questionFr": "Que veut dire « Bese » ?",
        "correctAnswer": "Kola nut",
        "options": [
          "Peace",
          "Kola nut",
          "Water",
          "Cup"
        ],
        "correctAnswerFr": "Noix de kola",
        "optionsFr": [
          "Paix",
          "Noix de kola",
          "Eau",
          "Tasse"
        ],
        "explain": "\"Bese\" = kola nut, shared with guests and elders.",
        "explainFr": "« Bese » = noix de kola, partagée avec les invités et les anciens."
      },
      {
        "id": "tw-k2a7-q20",
        "type": "multiple-choice",
        "question": "Nana Owusu: \"Woyɛ onipa pa!\" What are you?",
        "questionFr": "Nana Owusu : « Woyɛ onipa pa ! » Que es-tu ?",
        "correctAnswer": "A good person",
        "options": [
          "A good person",
          "A hungry person",
          "A late person",
          "A lost person"
        ],
        "correctAnswerFr": "Une personne de bien",
        "optionsFr": [
          "Une personne de bien",
          "Une personne affamée",
          "Une personne en retard",
          "Une personne perdue"
        ],
        "explain": "\"Onipa pa\" = a good person: your title for this stage!",
        "explainFr": "« Onipa pa » = une personne de bien : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Ɛyɛ! Woyɛ onipa pa!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "tw-k2b-1",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Hwan? Ɛdeɛn? Who and what",
    "titleFr": "Hwan ? Ɛdeɛn ? Qui et quoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2b1-q1",
        "type": "multiple-choice",
        "question": "Someone knocks. Ama asks \"Ɛyɛ hwan?\" What does she want to know?",
        "questionFr": "On frappe. Ama demande « Ɛyɛ hwan ? » Que veut-elle savoir ?",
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
          "line": "Ɛyɛ hwan?",
          "reply": "Ɛyɛ me!"
        }
      },
      {
        "id": "tw-k2b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Hwan?\" mean?",
        "questionFr": "Que veut dire « Hwan? » ?",
        "correctAnswer": "Who?",
        "options": [
          "That, like that",
          "Who?",
          "What is this?",
          "It is so, that is right"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Cela, comme ça",
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "C'est ça"
        ],
        "explain": "\"Hwan?\" = Who?",
        "explainFr": "« Hwan? » = Qui ?"
      },
      {
        "id": "tw-k2b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ɛdeɛn?\" mean?",
        "questionFr": "Que veut dire « Ɛdeɛn? » ?",
        "correctAnswer": "What?",
        "options": [
          "What?",
          "That, like that",
          "Who?",
          "Who is it?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Quoi ?",
          "Cela, comme ça",
          "Qui ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Ɛdeɛn?\" = What?",
        "explainFr": "« Ɛdeɛn? » = Quoi ?"
      },
      {
        "id": "tw-k2b1-q4",
        "type": "multiple-choice",
        "question": "What does \"Ɛdeɛn ni?\" mean?",
        "questionFr": "Que veut dire « Ɛdeɛn ni? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "What is this?",
          "Who is it?",
          "What?",
          "It is so, that is right"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?",
          "Quoi ?",
          "C'est ça"
        ],
        "explain": "\"Ni\" = this is, here it is.",
        "explainFr": "« Ni » = voici, c'est ceci."
      },
      {
        "id": "tw-k2b1-q5",
        "type": "multiple-choice",
        "question": "Kwabena holds up a strange fruit: \"Ɛdeɛn ni?\" What does he ask?",
        "questionFr": "Kwabena montre un fruit étrange : « Ɛdeɛn ni ? » Que demande-t-il ?",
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
          "line": "Ɛdeɛn ni?"
        }
      },
      {
        "id": "tw-k2b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ hwan?\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ hwan? » ?",
        "correctAnswer": "Who is it?",
        "options": [
          "Who?",
          "What is this?",
          "It is so, that is right",
          "Who is it?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "C'est ça",
          "Qui est-ce ?"
        ],
        "explain": "\"Ɛyɛ hwan?\" = Who is it?",
        "explainFr": "« Ɛyɛ hwan? » = Qui est-ce ?"
      },
      {
        "id": "tw-k2b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Saa\" mean?",
        "questionFr": "Que veut dire « Saa » ?",
        "correctAnswer": "That, like that",
        "options": [
          "That, like that",
          "It is so, that is right",
          "Who?",
          "What is this?"
        ],
        "correctAnswerFr": "Cela, comme ça",
        "optionsFr": [
          "Cela, comme ça",
          "C'est ça",
          "Qui ?",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Saa\" = That, like that.",
        "explainFr": "« Saa » = Cela, comme ça."
      },
      {
        "id": "tw-k2b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Ɛte saa\" mean?",
        "questionFr": "Que veut dire « Ɛte saa » ?",
        "correctAnswer": "It is so, that is right",
        "options": [
          "It is so, that is right",
          "What is this?",
          "That, like that",
          "Who is it?"
        ],
        "correctAnswerFr": "C'est ça",
        "optionsFr": [
          "C'est ça",
          "Qu'est-ce que c'est ?",
          "Cela, comme ça",
          "Qui est-ce ?"
        ],
        "explain": "\"Ɛte saa\" = It is so, that is right.",
        "explainFr": "« Ɛte saa » = C'est ça."
      },
      {
        "id": "tw-k2b1-q9",
        "type": "multiple-choice",
        "question": "Ama: \"Ɔno ne Nana Owusu?\" You agree. What do you say?",
        "questionFr": "Ama : « Ɔno ne Nana Owusu ? » Tu es d'accord. Que dis-tu ?",
        "correctAnswer": "Aane, ɛte saa",
        "options": [
          "Aane, ɛte saa",
          "Daabi",
          "Kafra",
          "Gye"
        ],
        "explain": "\"Ɛte saa\" = it is so, that is right.",
        "explainFr": "« Ɛte saa » = c'est ça."
      },
      {
        "id": "tw-k2b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Twi?",
        "questionFr": "Comment dit-on « Qui ? » en twi ?",
        "correctAnswer": "Hwan?",
        "options": [
          "Hwan?",
          "Ɛyɛ hwan?",
          "Ɛte saa",
          "Saa"
        ],
        "explain": "\"Hwan?\" = Who?",
        "explainFr": "« Hwan? » = Qui ?"
      },
      {
        "id": "tw-k2b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"What is this?\" in Twi?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en twi ?",
        "correctAnswer": "Ɛdeɛn ni?",
        "options": [
          "Hwan?",
          "Ɛyɛ hwan?",
          "Ɛdeɛn ni?",
          "Ɛdeɛn?"
        ],
        "explain": "\"Ni\" = this is, here it is.",
        "explainFr": "« Ni » = voici, c'est ceci."
      },
      {
        "id": "tw-k2b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Twi?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en twi ?",
        "correctAnswer": "Ɛyɛ hwan?",
        "options": [
          "Ɛdeɛn?",
          "Ɛdeɛn ni?",
          "Ɛyɛ hwan?",
          "Hwan?"
        ],
        "explain": "\"Ɛyɛ hwan?\" = Who is it?",
        "explainFr": "« Ɛyɛ hwan? » = Qui est-ce ?"
      },
      {
        "id": "tw-k2b1-q13",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Fa saa kuruwa no bra.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Fa saa kuruwa no bra. »",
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
        "explain": "\"Saa kuruwa no\" = that cup.",
        "explainFr": "« Saa kuruwa no » = cette tasse-là.",
        "act": {
          "scene": "obi",
          "line": "Fa saa kuruwa no bra.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2b1-q14",
        "type": "type-answer",
        "question": "Type \"Who?\" in Twi",
        "questionFr": "Écris « Qui ? » en twi",
        "correctAnswer": "Hwan",
        "explain": "\"Hwan?\" = Who?",
        "explainFr": "« Hwan? » = Qui ?"
      },
      {
        "id": "tw-k2b1-q15",
        "type": "type-answer",
        "question": "Type \"What?\" in Twi",
        "questionFr": "Écris « Quoi ? » en twi",
        "correctAnswer": "Ɛdeɛn",
        "explain": "\"Ɛdeɛn?\" = What?",
        "explainFr": "« Ɛdeɛn? » = Quoi ?"
      },
      {
        "id": "tw-k2b1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"It is so, that is right\" in Twi?",
        "questionFr": "Comment dit-on « C'est ça » en twi ?",
        "correctAnswer": "Ɛte saa",
        "options": [
          "Ɛdeɛn ni?",
          "Ɛte saa",
          "Ɛyɛ hwan?",
          "Ɛdeɛn?"
        ],
        "explain": "\"Ɛte saa\" = It is so, that is right.",
        "explainFr": "« Ɛte saa » = C'est ça."
      },
      {
        "id": "tw-k2b1-q17",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Hwan",
        "options": [
          "Hwan",
          "Ɛdeɛn",
          "Ɛhe",
          "Ahe"
        ]
      },
      {
        "id": "tw-k2b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"That, like that\" in Twi?",
        "questionFr": "Comment dit-on « Cela, comme ça » en twi ?",
        "correctAnswer": "Saa",
        "options": [
          "Ɛte saa",
          "Ɛdeɛn?",
          "Ɛyɛ hwan?",
          "Saa"
        ],
        "explain": "\"Saa\" = That, like that.",
        "explainFr": "« Saa » = Cela, comme ça."
      },
      {
        "id": "tw-k2b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Twi?",
        "questionFr": "Comment dit-on « Quoi ? » en twi ?",
        "correctAnswer": "Ɛdeɛn?",
        "options": [
          "Ɛdeɛn?",
          "Hwan?",
          "Ɛte saa",
          "Ɛyɛ hwan?"
        ],
        "explain": "\"Ɛdeɛn?\" = What?",
        "explainFr": "« Ɛdeɛn? » = Quoi ?"
      },
      {
        "id": "tw-k2b1-q20",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Twi",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en twi",
        "correctAnswer": "Ɛdeɛn ni",
        "explain": "\"Ni\" = this is, here it is.",
        "explainFr": "« Ni » = voici, c'est ceci."
      }
    ]
  },
  {
    "id": "tw-k2b-2",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ɛhe? Where, near and far",
    "titleFr": "Ɛhe ? Où, près et loin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2b2-q1",
        "type": "multiple-choice",
        "question": "Kwabena meets you on the road: \"Wokɔ he?\" What does he ask?",
        "questionFr": "Kwabena te croise sur la route : « Wokɔ he ? » Que demande-t-il ?",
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
          "line": "Wokɔ he?",
          "reply": "Mekɔ fie!"
        }
      },
      {
        "id": "tw-k2b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Ɛhe?\" mean?",
        "questionFr": "Que veut dire « Ɛhe? » ?",
        "correctAnswer": "Where?",
        "options": [
          "It is near",
          "I am going home",
          "It is far",
          "Where?"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "C'est près",
          "Je rentre à la maison",
          "C'est loin",
          "Où ?"
        ],
        "explain": "\"Ɛhe?\" = Where?",
        "explainFr": "« Ɛhe? » = Où ?"
      },
      {
        "id": "tw-k2b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ɛwɔ he?\" mean?",
        "questionFr": "Que veut dire « Ɛwɔ he? » ?",
        "correctAnswer": "Where is it?",
        "options": [
          "Where are you going?",
          "It is near",
          "Where is it?",
          "It is far"
        ],
        "correctAnswerFr": "Où est-ce ?",
        "optionsFr": [
          "Où vas-tu ?",
          "C'est près",
          "Où est-ce ?",
          "C'est loin"
        ],
        "explain": "\"Ɛwɔ he?\" = Where is it?",
        "explainFr": "« Ɛwɔ he? » = Où est-ce ?"
      },
      {
        "id": "tw-k2b2-q4",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explain": "\"Sukuu no wɔ nifa so\" = the school is on the right.",
        "explainFr": "« Sukuu no wɔ nifa so » = l'école est à droite.",
        "place": {
          "kind": "road",
          "line": "Sukuu no wɔ nifa so. Fa nifa!"
        }
      },
      {
        "id": "tw-k2b2-q5",
        "type": "multiple-choice",
        "question": "What does \"Wokɔ he?\" mean?",
        "questionFr": "Que veut dire « Wokɔ he? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Where are you going?",
          "It is far",
          "Where is it?",
          "Where?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Où vas-tu ?",
          "C'est loin",
          "Où est-ce ?",
          "Où ?"
        ],
        "explain": "\"Wokɔ he?\" = Where are you going?",
        "explainFr": "« Wokɔ he? » = Où vas-tu ?"
      },
      {
        "id": "tw-k2b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Mekɔ fie\" mean?",
        "questionFr": "Que veut dire « Mekɔ fie » ?",
        "correctAnswer": "I am going home",
        "options": [
          "Where are you going?",
          "It is far",
          "Where is it?",
          "I am going home"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Où vas-tu ?",
          "C'est loin",
          "Où est-ce ?",
          "Je rentre à la maison"
        ],
        "explain": "\"Mekɔ fie\" = I am going home.",
        "explainFr": "« Mekɔ fie » = Je rentre à la maison."
      },
      {
        "id": "tw-k2b2-q7",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explainFr": "Le marché : va tout droit.",
        "place": {
          "kind": "road",
          "line": "Dwam no, kɔ tee!"
        }
      },
      {
        "id": "tw-k2b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Ɛbɛn\" mean?",
        "questionFr": "Que veut dire « Ɛbɛn » ?",
        "correctAnswer": "It is near",
        "options": [
          "It is near",
          "Where is it?",
          "Where?",
          "Where are you going?"
        ],
        "correctAnswerFr": "C'est près",
        "optionsFr": [
          "C'est près",
          "Où est-ce ?",
          "Où ?",
          "Où vas-tu ?"
        ],
        "explain": "\"Ɛbɛn\" = It is near.",
        "explainFr": "« Ɛbɛn » = C'est près."
      },
      {
        "id": "tw-k2b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Ɛwɔ akyiri\" mean?",
        "questionFr": "Que veut dire « Ɛwɔ akyiri » ?",
        "correctAnswer": "It is far",
        "options": [
          "It is near",
          "It is far",
          "Where are you going?",
          "Where is it?"
        ],
        "correctAnswerFr": "C'est loin",
        "optionsFr": [
          "C'est près",
          "C'est loin",
          "Où vas-tu ?",
          "Où est-ce ?"
        ],
        "explain": "\"Ɛwɔ akyiri\" = It is far.",
        "explainFr": "« Ɛwɔ akyiri » = C'est loin."
      },
      {
        "id": "tw-k2b2-q10",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explain": "\"Wo fie\" = your home.",
        "explainFr": "« Wo fie » = ta maison.",
        "place": {
          "kind": "road",
          "line": "Wo fie wɔ benkum so. Fa benkum!"
        }
      },
      {
        "id": "tw-k2b2-q11",
        "type": "type-answer",
        "question": "Type \"Where?\" in Twi",
        "questionFr": "Écris « Où ? » en twi",
        "correctAnswer": "Ɛhe",
        "explain": "\"Ɛhe?\" = Where?",
        "explainFr": "« Ɛhe? » = Où ?"
      },
      {
        "id": "tw-k2b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Twi?",
        "questionFr": "Comment dit-on « Où est-ce ? » en twi ?",
        "correctAnswer": "Ɛwɔ he?",
        "options": [
          "Ɛwɔ akyiri",
          "Mekɔ fie",
          "Ɛwɔ he?",
          "Ɛhe?"
        ],
        "explain": "\"Ɛwɔ he?\" = Where is it?",
        "explainFr": "« Ɛwɔ he? » = Où est-ce ?"
      },
      {
        "id": "tw-k2b2-q13",
        "type": "multiple-choice",
        "question": "Is the market near? Ama: \"Daabi, ɛwɔ akyiri.\" What does she mean?",
        "questionFr": "Le marché est-il près ? Ama : « Daabi, ɛwɔ akyiri. » Que veut-elle dire ?",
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
        "id": "tw-k2b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"It is far\" in Twi?",
        "questionFr": "Comment dit-on « C'est loin » en twi ?",
        "correctAnswer": "Ɛwɔ akyiri",
        "options": [
          "Ɛwɔ he?",
          "Ɛbɛn",
          "Ɛwɔ akyiri",
          "Wokɔ he?"
        ],
        "explain": "\"Ɛwɔ akyiri\" = It is far.",
        "explainFr": "« Ɛwɔ akyiri » = C'est loin."
      },
      {
        "id": "tw-k2b2-q15",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Twi",
        "questionFr": "Écris « Où est-ce ? » en twi",
        "correctAnswer": "Ɛwɔ he",
        "explain": "\"Ɛwɔ he?\" = Where is it?",
        "explainFr": "« Ɛwɔ he? » = Où est-ce ?"
      },
      {
        "id": "tw-k2b2-q16",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explain": "\"Wo yera\" = you are lost: turn back.",
        "explainFr": "« Wo yera » = tu es perdu : fais demi-tour.",
        "place": {
          "kind": "road",
          "line": "Wo yera! San w akyi!"
        }
      },
      {
        "id": "tw-k2b2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Twi?",
        "questionFr": "Comment dit-on « Où vas-tu ? » en twi ?",
        "correctAnswer": "Wokɔ he?",
        "options": [
          "Wokɔ he?",
          "Ɛwɔ he?",
          "Ɛbɛn",
          "Ɛwɔ akyiri"
        ],
        "explain": "\"Wokɔ he?\" = Where are you going?",
        "explainFr": "« Wokɔ he? » = Où vas-tu ?"
      },
      {
        "id": "tw-k2b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Twi?",
        "questionFr": "Comment dit-on « Où ? » en twi ?",
        "correctAnswer": "Ɛhe?",
        "options": [
          "Ɛhe?",
          "Ɛbɛn",
          "Mekɔ fie",
          "Ɛwɔ akyiri"
        ],
        "explain": "\"Ɛhe?\" = Where?",
        "explainFr": "« Ɛhe? » = Où ?"
      },
      {
        "id": "tw-k2b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Twi?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en twi ?",
        "correctAnswer": "Mekɔ fie",
        "options": [
          "Ɛhe?",
          "Wokɔ he?",
          "Mekɔ fie",
          "Ɛwɔ akyiri"
        ],
        "explain": "\"Mekɔ fie\" = I am going home.",
        "explainFr": "« Mekɔ fie » = Je rentre à la maison."
      },
      {
        "id": "tw-k2b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is near\" in Twi?",
        "questionFr": "Comment dit-on « C'est près » en twi ?",
        "correctAnswer": "Ɛbɛn",
        "options": [
          "Ɛwɔ he?",
          "Ɛwɔ akyiri",
          "Mekɔ fie",
          "Ɛbɛn"
        ],
        "explain": "\"Ɛbɛn\" = It is near.",
        "explainFr": "« Ɛbɛn » = C'est près."
      }
    ]
  },
  {
    "id": "tw-k2b-3",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ahe? Counting yams at the palace",
    "titleFr": "Ahe ? Compter les ignames au palais",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Ahe?\" mean?",
        "questionFr": "Que veut dire « Ahe? » ?",
        "correctAnswer": "How many?",
        "options": [
          "How many?",
          "Four",
          "Five",
          "Two"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Combien ?",
          "Quatre",
          "Cinq",
          "Deux"
        ],
        "explain": "\"Ahe?\" = How many?",
        "explainFr": "« Ahe? » = Combien ?"
      },
      {
        "id": "tw-k2b3-q2",
        "type": "multiple-choice",
        "question": "Nana Owusu asks: \"Ma me bayerɛ baako.\" Give the right number.",
        "questionFr": "Nana Owusu demande : « Ma me bayerɛ baako. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Baako\" = one: bayerɛ baako = one yam. The number comes AFTER the thing.",
        "explainFr": "« Baako » = un : bayerɛ baako = une igname. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "obi",
          "line": "Ma me bayerɛ baako.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "tw-k2b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Baako\" mean?",
        "questionFr": "Que veut dire « Baako » ?",
        "correctAnswer": "One",
        "options": [
          "Five",
          "Four",
          "How many?",
          "One"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Cinq",
          "Quatre",
          "Combien ?",
          "Un"
        ],
        "explain": "\"Baako\" = One.",
        "explainFr": "« Baako » = Un."
      },
      {
        "id": "tw-k2b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Mmienu\" mean?",
        "questionFr": "Que veut dire « Mmienu » ?",
        "correctAnswer": "Two",
        "options": [
          "Three",
          "Two",
          "One",
          "Five"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Trois",
          "Deux",
          "Un",
          "Cinq"
        ],
        "explain": "\"Mmienu\" = Two.",
        "explainFr": "« Mmienu » = Deux."
      },
      {
        "id": "tw-k2b3-q5",
        "type": "multiple-choice",
        "question": "Ama asks: \"Fa bayerɛ mmienu bra.\" Give the right number.",
        "questionFr": "Ama demande : « Fa bayerɛ mmienu bra. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Bayerɛ mmienu = two yams.",
        "explainFr": "Bayerɛ mmienu = deux ignames.",
        "act": {
          "scene": "obi",
          "line": "Fa bayerɛ mmienu bra.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "tw-k2b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Mmiɛnsa\" mean?",
        "questionFr": "Que veut dire « Mmiɛnsa » ?",
        "correctAnswer": "Three",
        "options": [
          "Four",
          "One",
          "Three",
          "Two"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Quatre",
          "Un",
          "Trois",
          "Deux"
        ],
        "explain": "\"Mmiɛnsa\" = Three.",
        "explainFr": "« Mmiɛnsa » = Trois."
      },
      {
        "id": "tw-k2b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ɛnan\" mean?",
        "questionFr": "Que veut dire « Ɛnan » ?",
        "correctAnswer": "Four",
        "options": [
          "Four",
          "One",
          "Two",
          "Five"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Quatre",
          "Un",
          "Deux",
          "Cinq"
        ],
        "explain": "\"Ɛnan\" = Four.",
        "explainFr": "« Ɛnan » = Quatre."
      },
      {
        "id": "tw-k2b3-q8",
        "type": "multiple-choice",
        "question": "Kwabena asks: \"Bayerɛ mmiɛnsa, mepa wo kyɛw.\" Give the right number.",
        "questionFr": "Kwabena demande : « Bayerɛ mmiɛnsa, mepa wo kyɛw. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Bayerɛ mmiɛnsa = three yams.",
        "explainFr": "Bayerɛ mmiɛnsa = trois ignames.",
        "act": {
          "scene": "obi",
          "line": "Bayerɛ mmiɛnsa, mepa wo kyɛw.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "tw-k2b3-q9",
        "type": "multiple-choice",
        "question": "What does \"Enum\" mean?",
        "questionFr": "Que veut dire « Enum » ?",
        "correctAnswer": "Five",
        "options": [
          "Five",
          "How many?",
          "Three",
          "Two"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Cinq",
          "Combien ?",
          "Trois",
          "Deux"
        ],
        "explain": "\"Enum\" = Five.",
        "explainFr": "« Enum » = Cinq."
      },
      {
        "id": "tw-k2b3-q10",
        "type": "type-answer",
        "question": "Type \"How many?\" in Twi",
        "questionFr": "Écris « Combien ? » en twi",
        "correctAnswer": "Ahe",
        "explain": "\"Ahe?\" = How many?",
        "explainFr": "« Ahe? » = Combien ?"
      },
      {
        "id": "tw-k2b3-q11",
        "type": "multiple-choice",
        "question": "Nana asks \"Bayerɛ ahe na wowɔ?\" What does he want to know?",
        "questionFr": "Nana demande « Bayerɛ ahe na wowɔ ? » Que veut-il savoir ?",
        "correctAnswer": "How many yams you have",
        "options": [
          "How many yams you have",
          "Where the yams are",
          "Who cooked the yams",
          "If the yams are good"
        ],
        "correctAnswerFr": "Combien d'ignames tu as",
        "optionsFr": [
          "Combien d'ignames tu as",
          "Où sont les ignames",
          "Qui a cuit les ignames",
          "Si les ignames sont bonnes"
        ]
      },
      {
        "id": "tw-k2b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Twi?",
        "questionFr": "Comment dit-on « Deux » en twi ?",
        "correctAnswer": "Mmienu",
        "options": [
          "Ahe?",
          "Ɛnan",
          "Enum",
          "Mmienu"
        ],
        "explain": "\"Mmienu\" = Two.",
        "explainFr": "« Mmienu » = Deux."
      },
      {
        "id": "tw-k2b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Twi?",
        "questionFr": "Comment dit-on « Un » en twi ?",
        "correctAnswer": "Baako",
        "options": [
          "Ahe?",
          "Enum",
          "Baako",
          "Mmienu"
        ],
        "explain": "\"Baako\" = One.",
        "explainFr": "« Baako » = Un."
      },
      {
        "id": "tw-k2b3-q14",
        "type": "multiple-choice",
        "question": "Nana Owusu asks: \"Mepɛ bayerɛ ɛnan.\" Give the right number.",
        "questionFr": "Nana Owusu demande : « Mepɛ bayerɛ ɛnan. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Mepɛ\" = I want. Bayerɛ ɛnan = four yams.",
        "explainFr": "« Mepɛ » = je veux. Bayerɛ ɛnan = quatre ignames.",
        "act": {
          "scene": "obi",
          "line": "Mepɛ bayerɛ ɛnan.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "tw-k2b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Twi?",
        "questionFr": "Comment dit-on « Cinq » en twi ?",
        "correctAnswer": "Enum",
        "options": [
          "Ɛnan",
          "Mmienu",
          "Baako",
          "Enum"
        ],
        "explain": "\"Enum\" = Five.",
        "explainFr": "« Enum » = Cinq."
      },
      {
        "id": "tw-k2b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Twi?",
        "questionFr": "Comment dit-on « Combien ? » en twi ?",
        "correctAnswer": "Ahe?",
        "options": [
          "Ɛnan",
          "Mmiɛnsa",
          "Mmienu",
          "Ahe?"
        ],
        "explain": "\"Ahe?\" = How many?",
        "explainFr": "« Ahe? » = Combien ?"
      },
      {
        "id": "tw-k2b3-q17",
        "type": "type-answer",
        "question": "Type \"One\" in Twi",
        "questionFr": "Écris « Un » en twi",
        "correctAnswer": "Baako",
        "explain": "\"Baako\" = One.",
        "explainFr": "« Baako » = Un."
      },
      {
        "id": "tw-k2b3-q18",
        "type": "multiple-choice",
        "question": "Ama asks: \"Fa bayerɛ enum bra.\" Give the right number.",
        "questionFr": "Ama demande : « Fa bayerɛ enum bra. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Bayerɛ enum = five yams.",
        "explainFr": "Bayerɛ enum = cinq ignames.",
        "act": {
          "scene": "obi",
          "line": "Fa bayerɛ enum bra.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "tw-k2b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Twi?",
        "questionFr": "Comment dit-on « Trois » en twi ?",
        "correctAnswer": "Mmiɛnsa",
        "options": [
          "Mmienu",
          "Mmiɛnsa",
          "Enum",
          "Ahe?"
        ],
        "explain": "\"Mmiɛnsa\" = Three.",
        "explainFr": "« Mmiɛnsa » = Trois."
      },
      {
        "id": "tw-k2b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Twi?",
        "questionFr": "Comment dit-on « Quatre » en twi ?",
        "correctAnswer": "Ɛnan",
        "options": [
          "Mmiɛnsa",
          "Ahe?",
          "Baako",
          "Ɛnan"
        ],
        "explain": "\"Ɛnan\" = Four.",
        "explainFr": "« Ɛnan » = Quatre."
      }
    ]
  },
  {
    "id": "tw-k2b-4",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ɛberɛ bɛn? Adɛn? When and why",
    "titleFr": "Ɛberɛ bɛn ? Adɛn ? Quand et pourquoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2b4-q1",
        "type": "multiple-choice",
        "question": "Ama: \"Wobɛba ɛberɛ bɛn?\" What does she ask?",
        "questionFr": "Ama : « Wobɛba ɛberɛ bɛn ? » Que demande-t-elle ?",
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
          "line": "Wobɛba ɛberɛ bɛn?",
          "reply": "Ɔkyena!"
        }
      },
      {
        "id": "tw-k2b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Ɛberɛ bɛn?\" mean?",
        "questionFr": "Que veut dire « Ɛberɛ bɛn? » ?",
        "correctAnswer": "When?",
        "options": [
          "Rain is coming",
          "Now",
          "When?",
          "I am hungry"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "La pluie arrive",
          "Maintenant",
          "Quand ?",
          "J'ai faim"
        ],
        "explain": "\"Ɛberɛ bɛn\" = what time, when.",
        "explainFr": "« Ɛberɛ bɛn » = quel moment, quand."
      },
      {
        "id": "tw-k2b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Adɛn?\" mean?",
        "questionFr": "Que veut dire « Adɛn? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Now",
          "I am hungry",
          "Why?",
          "Rain is coming"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "Pourquoi ?",
          "La pluie arrive"
        ],
        "explain": "\"Adɛn?\" = Why?",
        "explainFr": "« Adɛn? » = Pourquoi ?"
      },
      {
        "id": "tw-k2b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Ɛfiri sɛ\" mean?",
        "questionFr": "Que veut dire « Ɛfiri sɛ » ?",
        "correctAnswer": "Because",
        "options": [
          "Rain is coming",
          "When?",
          "Now",
          "Because"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "La pluie arrive",
          "Quand ?",
          "Maintenant",
          "Parce que"
        ],
        "explain": "\"Ɛfiri sɛ\" = Because.",
        "explainFr": "« Ɛfiri sɛ » = Parce que."
      },
      {
        "id": "tw-k2b4-q5",
        "type": "multiple-choice",
        "question": "Kwabena: \"Adɛn na woresu?\" What does he ask?",
        "questionFr": "Kwabena : « Adɛn na woresu ? » Que demande-t-il ?",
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
        "id": "tw-k2b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Nsuo rebɛtɔ\" mean?",
        "questionFr": "Que veut dire « Nsuo rebɛtɔ » ?",
        "correctAnswer": "Rain is coming",
        "options": [
          "Now",
          "When?",
          "Rain is coming",
          "Why?"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "Maintenant",
          "Quand ?",
          "La pluie arrive",
          "Pourquoi ?"
        ],
        "explain": "\"Nsuo rebɛtɔ\" = Rain is coming.",
        "explainFr": "« Nsuo rebɛtɔ » = La pluie arrive."
      },
      {
        "id": "tw-k2b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ɛkɔm de me\" mean?",
        "questionFr": "Que veut dire « Ɛkɔm de me » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "Now",
          "Rain is coming",
          "Because",
          "I am hungry"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "Maintenant",
          "La pluie arrive",
          "Parce que",
          "J'ai faim"
        ],
        "explain": "\"Ɛkɔm de me\" = hunger holds me: I am hungry.",
        "explainFr": "« Ɛkɔm de me » = la faim me tient : j'ai faim."
      },
      {
        "id": "tw-k2b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Seesei\" mean?",
        "questionFr": "Que veut dire « Seesei » ?",
        "correctAnswer": "Now",
        "options": [
          "When?",
          "Why?",
          "Now",
          "Because"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "Quand ?",
          "Pourquoi ?",
          "Maintenant",
          "Parce que"
        ],
        "explain": "\"Seesei\" = Now.",
        "explainFr": "« Seesei » = Maintenant."
      },
      {
        "id": "tw-k2b4-q9",
        "type": "multiple-choice",
        "question": "\"Merekɔ fie, ɛfiri sɛ ɛkɔm de me.\" Why is he going home?",
        "questionFr": "« Merekɔ fie, ɛfiri sɛ ɛkɔm de me. » Pourquoi rentre-t-il ?",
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
        "explain": "\"Ɛfiri sɛ\" = because; \"ɛkɔm de me\" = I am hungry.",
        "explainFr": "« Ɛfiri sɛ » = parce que ; « ɛkɔm de me » = j'ai faim."
      },
      {
        "id": "tw-k2b4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Twi?",
        "questionFr": "Comment dit-on « Pourquoi ? » en twi ?",
        "correctAnswer": "Adɛn?",
        "options": [
          "Adɛn?",
          "Ɛkɔm de me",
          "Ɛberɛ bɛn?",
          "Ɛfiri sɛ"
        ],
        "explain": "\"Adɛn?\" = Why?",
        "explainFr": "« Adɛn? » = Pourquoi ?"
      },
      {
        "id": "tw-k2b4-q11",
        "type": "type-answer",
        "question": "Type \"Why?\" in Twi",
        "questionFr": "Écris « Pourquoi ? » en twi",
        "correctAnswer": "Adɛn",
        "explain": "\"Adɛn?\" = Why?",
        "explainFr": "« Adɛn? » = Pourquoi ?"
      },
      {
        "id": "tw-k2b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Twi?",
        "questionFr": "Comment dit-on « Parce que » en twi ?",
        "correctAnswer": "Ɛfiri sɛ",
        "options": [
          "Ɛkɔm de me",
          "Ɛfiri sɛ",
          "Nsuo rebɛtɔ",
          "Seesei"
        ],
        "explain": "\"Ɛfiri sɛ\" = Because.",
        "explainFr": "« Ɛfiri sɛ » = Parce que."
      },
      {
        "id": "tw-k2b4-q13",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Nsuo rebɛtɔ! Fa kɛntɛn no.\"",
        "questionFr": "Fais ce que dit Ama : « Nsuo rebɛtɔ! Fa kɛntɛn no. »",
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
        "explain": "\"Nsuo rebɛtɔ\" = the rain is coming: take the basket in.",
        "explainFr": "« Nsuo rebɛtɔ » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Nsuo rebɛtɔ! Fa kɛntɛn no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Now\" in Twi?",
        "questionFr": "Comment dit-on « Maintenant » en twi ?",
        "correctAnswer": "Seesei",
        "options": [
          "Ɛkɔm de me",
          "Seesei",
          "Ɛberɛ bɛn?",
          "Ɛfiri sɛ"
        ],
        "explain": "\"Seesei\" = Now.",
        "explainFr": "« Seesei » = Maintenant."
      },
      {
        "id": "tw-k2b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Twi?",
        "questionFr": "Comment dit-on « J'ai faim » en twi ?",
        "correctAnswer": "Ɛkɔm de me",
        "options": [
          "Nsuo rebɛtɔ",
          "Ɛkɔm de me",
          "Ɛberɛ bɛn?",
          "Ɛfiri sɛ"
        ],
        "explain": "\"Ɛkɔm de me\" = hunger holds me: I am hungry.",
        "explainFr": "« Ɛkɔm de me » = la faim me tient : j'ai faim."
      },
      {
        "id": "tw-k2b4-q16",
        "type": "type-answer",
        "question": "Type \"When?\" in Twi",
        "questionFr": "Écris « Quand ? » en twi",
        "correctAnswer": "Ɛberɛ bɛn",
        "explain": "\"Ɛberɛ bɛn\" = what time, when.",
        "explainFr": "« Ɛberɛ bɛn » = quel moment, quand."
      },
      {
        "id": "tw-k2b4-q17",
        "type": "multiple-choice",
        "question": "Which word means \"because\"?",
        "questionFr": "Quel mot veut dire « parce que » ?",
        "correctAnswer": "Ɛfiri sɛ",
        "options": [
          "Ɛfiri sɛ",
          "Adɛn",
          "Seesei",
          "Hwan"
        ]
      },
      {
        "id": "tw-k2b4-q18",
        "type": "type-answer",
        "question": "Type \"Because\" in Twi",
        "questionFr": "Écris « Parce que » en twi",
        "correctAnswer": "Ɛfiri sɛ",
        "explain": "\"Ɛfiri sɛ\" = Because.",
        "explainFr": "« Ɛfiri sɛ » = Parce que."
      },
      {
        "id": "tw-k2b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Twi?",
        "questionFr": "Comment dit-on « Quand ? » en twi ?",
        "correctAnswer": "Ɛberɛ bɛn?",
        "options": [
          "Ɛfiri sɛ",
          "Seesei",
          "Nsuo rebɛtɔ",
          "Ɛberɛ bɛn?"
        ],
        "explain": "\"Ɛberɛ bɛn\" = what time, when.",
        "explainFr": "« Ɛberɛ bɛn » = quel moment, quand."
      },
      {
        "id": "tw-k2b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Rain is coming\" in Twi?",
        "questionFr": "Comment dit-on « La pluie arrive » en twi ?",
        "correctAnswer": "Nsuo rebɛtɔ",
        "options": [
          "Ɛfiri sɛ",
          "Nsuo rebɛtɔ",
          "Ɛberɛ bɛn?",
          "Adɛn?"
        ],
        "explain": "\"Nsuo rebɛtɔ\" = Rain is coming.",
        "explainFr": "« Nsuo rebɛtɔ » = La pluie arrive."
      }
    ]
  },
  {
    "id": "tw-k2b-5",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the questions chest",
    "titleFr": "Révision : le coffre des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Ɛhe?\" mean?",
        "questionFr": "Que veut dire « Ɛhe? » ?",
        "correctAnswer": "Where?",
        "options": [
          "It is near",
          "I am going home",
          "It is far",
          "Where?"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "C'est près",
          "Je rentre à la maison",
          "C'est loin",
          "Où ?"
        ],
        "explain": "\"Ɛhe?\" = Where?",
        "explainFr": "« Ɛhe? » = Où ?"
      },
      {
        "id": "tw-k2b5-q2",
        "type": "multiple-choice",
        "question": "\"Merekɔ fie, ɛfiri sɛ ɛkɔm de me.\" Why is he going home?",
        "questionFr": "« Merekɔ fie, ɛfiri sɛ ɛkɔm de me. » Pourquoi rentre-t-il ?",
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
        "explain": "\"Ɛfiri sɛ\" = because; \"ɛkɔm de me\" = I am hungry.",
        "explainFr": "« Ɛfiri sɛ » = parce que ; « ɛkɔm de me » = j'ai faim."
      },
      {
        "id": "tw-k2b5-q3",
        "type": "multiple-choice",
        "question": "Ama: \"Ɔno ne Nana Owusu?\" You agree. What do you say?",
        "questionFr": "Ama : « Ɔno ne Nana Owusu ? » Tu es d'accord. Que dis-tu ?",
        "correctAnswer": "Aane, ɛte saa",
        "options": [
          "Aane, ɛte saa",
          "Daabi",
          "Kafra",
          "Gye"
        ],
        "explain": "\"Ɛte saa\" = it is so, that is right.",
        "explainFr": "« Ɛte saa » = c'est ça."
      },
      {
        "id": "tw-k2b5-q4",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explainFr": "Le marché : va tout droit.",
        "place": {
          "kind": "road",
          "line": "Dwam no, kɔ tee!"
        }
      },
      {
        "id": "tw-k2b5-q5",
        "type": "type-answer",
        "question": "Type \"When?\" in Twi",
        "questionFr": "Écris « Quand ? » en twi",
        "correctAnswer": "Ɛberɛ bɛn",
        "explain": "\"Ɛberɛ bɛn\" = what time, when.",
        "explainFr": "« Ɛberɛ bɛn » = quel moment, quand."
      },
      {
        "id": "tw-k2b5-q6",
        "type": "multiple-choice",
        "question": "What does \"Mmiɛnsa\" mean?",
        "questionFr": "Que veut dire « Mmiɛnsa » ?",
        "correctAnswer": "Three",
        "options": [
          "Four",
          "One",
          "Three",
          "Two"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Quatre",
          "Un",
          "Trois",
          "Deux"
        ],
        "explain": "\"Mmiɛnsa\" = Three.",
        "explainFr": "« Mmiɛnsa » = Trois."
      },
      {
        "id": "tw-k2b5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Twi?",
        "questionFr": "Comment dit-on « Quoi ? » en twi ?",
        "correctAnswer": "Ɛdeɛn?",
        "options": [
          "Ɛdeɛn?",
          "Hwan?",
          "Ɛte saa",
          "Ɛyɛ hwan?"
        ],
        "explain": "\"Ɛdeɛn?\" = What?",
        "explainFr": "« Ɛdeɛn? » = Quoi ?"
      },
      {
        "id": "tw-k2b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Ɛbɛn\" mean?",
        "questionFr": "Que veut dire « Ɛbɛn » ?",
        "correctAnswer": "It is near",
        "options": [
          "It is near",
          "Where is it?",
          "Where?",
          "Where are you going?"
        ],
        "correctAnswerFr": "C'est près",
        "optionsFr": [
          "C'est près",
          "Où est-ce ?",
          "Où ?",
          "Où vas-tu ?"
        ],
        "explain": "\"Ɛbɛn\" = It is near.",
        "explainFr": "« Ɛbɛn » = C'est près."
      },
      {
        "id": "tw-k2b5-q9",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Twi",
        "questionFr": "Écris « Où est-ce ? » en twi",
        "correctAnswer": "Ɛwɔ he",
        "explain": "\"Ɛwɔ he?\" = Where is it?",
        "explainFr": "« Ɛwɔ he? » = Où est-ce ?"
      },
      {
        "id": "tw-k2b5-q10",
        "type": "multiple-choice",
        "question": "Nana asks \"Bayerɛ ahe na wowɔ?\" What does he want to know?",
        "questionFr": "Nana demande « Bayerɛ ahe na wowɔ ? » Que veut-il savoir ?",
        "correctAnswer": "How many yams you have",
        "options": [
          "How many yams you have",
          "Where the yams are",
          "Who cooked the yams",
          "If the yams are good"
        ],
        "correctAnswerFr": "Combien d'ignames tu as",
        "optionsFr": [
          "Combien d'ignames tu as",
          "Où sont les ignames",
          "Qui a cuit les ignames",
          "Si les ignames sont bonnes"
        ]
      },
      {
        "id": "tw-k2b5-q11",
        "type": "multiple-choice",
        "question": "What does \"Hwan?\" mean?",
        "questionFr": "Que veut dire « Hwan? » ?",
        "correctAnswer": "Who?",
        "options": [
          "That, like that",
          "Who?",
          "What is this?",
          "It is so, that is right"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Cela, comme ça",
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "C'est ça"
        ],
        "explain": "\"Hwan?\" = Who?",
        "explainFr": "« Hwan? » = Qui ?"
      },
      {
        "id": "tw-k2b5-q12",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Nsuo rebɛtɔ! Fa kɛntɛn no.\"",
        "questionFr": "Fais ce que dit Ama : « Nsuo rebɛtɔ! Fa kɛntɛn no. »",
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
        "explain": "\"Nsuo rebɛtɔ\" = the rain is coming: take the basket in.",
        "explainFr": "« Nsuo rebɛtɔ » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Nsuo rebɛtɔ! Fa kɛntɛn no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Twi?",
        "questionFr": "Comment dit-on « Quatre » en twi ?",
        "correctAnswer": "Ɛnan",
        "options": [
          "Mmiɛnsa",
          "Ahe?",
          "Baako",
          "Ɛnan"
        ],
        "explain": "\"Ɛnan\" = Four.",
        "explainFr": "« Ɛnan » = Quatre."
      },
      {
        "id": "tw-k2b5-q14",
        "type": "multiple-choice",
        "question": "What does \"Ahe?\" mean?",
        "questionFr": "Que veut dire « Ahe? » ?",
        "correctAnswer": "How many?",
        "options": [
          "How many?",
          "Four",
          "Five",
          "Two"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Combien ?",
          "Quatre",
          "Cinq",
          "Deux"
        ],
        "explain": "\"Ahe?\" = How many?",
        "explainFr": "« Ahe? » = Combien ?"
      },
      {
        "id": "tw-k2b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Twi?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en twi ?",
        "correctAnswer": "Ɛyɛ hwan?",
        "options": [
          "Ɛdeɛn?",
          "Ɛdeɛn ni?",
          "Ɛyɛ hwan?",
          "Hwan?"
        ],
        "explain": "\"Ɛyɛ hwan?\" = Who is it?",
        "explainFr": "« Ɛyɛ hwan? » = Qui est-ce ?"
      },
      {
        "id": "tw-k2b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"It is far\" in Twi?",
        "questionFr": "Comment dit-on « C'est loin » en twi ?",
        "correctAnswer": "Ɛwɔ akyiri",
        "options": [
          "Ɛwɔ he?",
          "Ɛbɛn",
          "Ɛwɔ akyiri",
          "Wokɔ he?"
        ],
        "explain": "\"Ɛwɔ akyiri\" = It is far.",
        "explainFr": "« Ɛwɔ akyiri » = C'est loin."
      },
      {
        "id": "tw-k2b5-q17",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Fa saa kuruwa no bra.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Fa saa kuruwa no bra. »",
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
        "explain": "\"Saa kuruwa no\" = that cup.",
        "explainFr": "« Saa kuruwa no » = cette tasse-là.",
        "act": {
          "scene": "obi",
          "line": "Fa saa kuruwa no bra.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2b5-q18",
        "type": "multiple-choice",
        "question": "Kwabena asks: \"Bayerɛ mmiɛnsa, mepa wo kyɛw.\" Give the right number.",
        "questionFr": "Kwabena demande : « Bayerɛ mmiɛnsa, mepa wo kyɛw. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Bayerɛ mmiɛnsa = three yams.",
        "explainFr": "Bayerɛ mmiɛnsa = trois ignames.",
        "act": {
          "scene": "obi",
          "line": "Bayerɛ mmiɛnsa, mepa wo kyɛw.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "tw-k2b5-q19",
        "type": "multiple-choice",
        "question": "What does \"Nsuo rebɛtɔ\" mean?",
        "questionFr": "Que veut dire « Nsuo rebɛtɔ » ?",
        "correctAnswer": "Rain is coming",
        "options": [
          "Now",
          "When?",
          "Rain is coming",
          "Why?"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "Maintenant",
          "Quand ?",
          "La pluie arrive",
          "Pourquoi ?"
        ],
        "explain": "\"Nsuo rebɛtɔ\" = Rain is coming.",
        "explainFr": "« Nsuo rebɛtɔ » = La pluie arrive."
      },
      {
        "id": "tw-k2b5-q20",
        "type": "multiple-choice",
        "question": "Kwabena: \"Adɛn na woresu?\" What does he ask?",
        "questionFr": "Kwabena : « Adɛn na woresu ? » Que demande-t-il ?",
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
      }
    ]
  },
  {
    "id": "tw-k2b-6",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A day of questions",
    "titleFr": "Une journée de questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2b6-q1",
        "type": "multiple-choice",
        "question": "Kwabena: \"Wokɔ he?\" You are going to the market. What do you say?",
        "questionFr": "Kwabena : « Wokɔ he ? » Tu vas au marché. Que dis-tu ?",
        "correctAnswer": "Mekɔ dwam",
        "options": [
          "Mekɔ dwam",
          "Mekɔ fie",
          "Mekɔ sukuu",
          "Ɛyɛ hwan"
        ],
        "talk": {
          "who": "ugo",
          "line": "Wokɔ he?"
        }
      },
      {
        "id": "tw-k2b6-q2",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Hwan",
        "options": [
          "Hwan",
          "Ɛdeɛn",
          "Ɛhe",
          "Ahe"
        ]
      },
      {
        "id": "tw-k2b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Ɛnan\" mean?",
        "questionFr": "Que veut dire « Ɛnan » ?",
        "correctAnswer": "Four",
        "options": [
          "Four",
          "One",
          "Two",
          "Five"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Quatre",
          "Un",
          "Deux",
          "Cinq"
        ],
        "explain": "\"Ɛnan\" = Four.",
        "explainFr": "« Ɛnan » = Quatre."
      },
      {
        "id": "tw-k2b6-q4",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
          "line": "Kɔ tee!"
        }
      },
      {
        "id": "tw-k2b6-q5",
        "type": "multiple-choice",
        "question": "What does \"Ɛdeɛn ni?\" mean?",
        "questionFr": "Que veut dire « Ɛdeɛn ni? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "What is this?",
          "Who is it?",
          "What?",
          "It is so, that is right"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?",
          "Quoi ?",
          "C'est ça"
        ],
        "explain": "\"Ni\" = this is, here it is.",
        "explainFr": "« Ni » = voici, c'est ceci."
      },
      {
        "id": "tw-k2b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Mmiɛnsa\" mean?",
        "questionFr": "Que veut dire « Mmiɛnsa » ?",
        "correctAnswer": "Three",
        "options": [
          "Four",
          "One",
          "Three",
          "Two"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Quatre",
          "Un",
          "Trois",
          "Deux"
        ],
        "explain": "\"Mmiɛnsa\" = Three.",
        "explainFr": "« Mmiɛnsa » = Trois."
      },
      {
        "id": "tw-k2b6-q7",
        "type": "multiple-choice",
        "question": "Ama asks: \"Ma me bayerɛ mmienu.\" Give the right number.",
        "questionFr": "Ama demande : « Ma me bayerɛ mmienu. » Donne le bon nombre.",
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
          "line": "Ma me bayerɛ mmienu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "tw-k2b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Adɛn?\" mean?",
        "questionFr": "Que veut dire « Adɛn? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Now",
          "I am hungry",
          "Why?",
          "Rain is coming"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "Pourquoi ?",
          "La pluie arrive"
        ],
        "explain": "\"Adɛn?\" = Why?",
        "explainFr": "« Adɛn? » = Pourquoi ?"
      },
      {
        "id": "tw-k2b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Twi?",
        "questionFr": "Comment dit-on « Quand ? » en twi ?",
        "correctAnswer": "Ɛberɛ bɛn?",
        "options": [
          "Ɛfiri sɛ",
          "Seesei",
          "Nsuo rebɛtɔ",
          "Ɛberɛ bɛn?"
        ],
        "explain": "\"Ɛberɛ bɛn\" = what time, when.",
        "explainFr": "« Ɛberɛ bɛn » = quel moment, quand."
      },
      {
        "id": "tw-k2b6-q10",
        "type": "multiple-choice",
        "question": "Nana holds up a staff: \"Ɛdeɛn ni?\" It is the ɔkyeame's staff. What is he asking?",
        "questionFr": "Nana lève un bâton : « Ɛdeɛn ni ? » C'est le bâton de l'ɔkyeame. Que demande-t-il ?",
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
        "id": "tw-k2b6-q11",
        "type": "type-answer",
        "question": "Type \"Because\" in Twi",
        "questionFr": "Écris « Parce que » en twi",
        "correctAnswer": "Ɛfiri sɛ",
        "explain": "\"Ɛfiri sɛ\" = Because.",
        "explainFr": "« Ɛfiri sɛ » = Parce que."
      },
      {
        "id": "tw-k2b6-q12",
        "type": "multiple-choice",
        "question": "\"Merekɔ fie, ɛfiri sɛ ɛkɔm de me.\" Why is he going home?",
        "questionFr": "« Merekɔ fie, ɛfiri sɛ ɛkɔm de me. » Pourquoi rentre-t-il ?",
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
        "explain": "\"Ɛfiri sɛ\" = because; \"ɛkɔm de me\" = I am hungry.",
        "explainFr": "« Ɛfiri sɛ » = parce que ; « ɛkɔm de me » = j'ai faim."
      },
      {
        "id": "tw-k2b6-q13",
        "type": "multiple-choice",
        "question": "Show Kwabena the way. Tap the road.",
        "questionFr": "Montre le chemin à Kwabena. Touche la route.",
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
        "explain": "Left to go home.",
        "explainFr": "À gauche pour rentrer.",
        "place": {
          "kind": "road",
          "line": "Fa benkum, kɔ fie."
        }
      },
      {
        "id": "tw-k2b6-q14",
        "type": "multiple-choice",
        "question": "What does \"Mmienu\" mean?",
        "questionFr": "Que veut dire « Mmienu » ?",
        "correctAnswer": "Two",
        "options": [
          "Three",
          "Two",
          "One",
          "Five"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Trois",
          "Deux",
          "Un",
          "Cinq"
        ],
        "explain": "\"Mmienu\" = Two.",
        "explainFr": "« Mmienu » = Deux."
      },
      {
        "id": "tw-k2b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Ɛhe?\" mean?",
        "questionFr": "Que veut dire « Ɛhe? » ?",
        "correctAnswer": "Where?",
        "options": [
          "It is near",
          "I am going home",
          "It is far",
          "Where?"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "C'est près",
          "Je rentre à la maison",
          "C'est loin",
          "Où ?"
        ],
        "explain": "\"Ɛhe?\" = Where?",
        "explainFr": "« Ɛhe? » = Où ?"
      },
      {
        "id": "tw-k2b6-q16",
        "type": "multiple-choice",
        "question": "Nana Owusu asks: \"Mepɛ bayerɛ mmiɛnsa.\" Give the right number.",
        "questionFr": "Nana Owusu demande : « Mepɛ bayerɛ mmiɛnsa. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three yams for Nana.",
        "explainFr": "Trois ignames pour Nana.",
        "act": {
          "scene": "obi",
          "line": "Mepɛ bayerɛ mmiɛnsa.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "tw-k2b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Mekɔ fie\" mean?",
        "questionFr": "Que veut dire « Mekɔ fie » ?",
        "correctAnswer": "I am going home",
        "options": [
          "Where are you going?",
          "It is far",
          "Where is it?",
          "I am going home"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Où vas-tu ?",
          "C'est loin",
          "Où est-ce ?",
          "Je rentre à la maison"
        ],
        "explain": "\"Mekɔ fie\" = I am going home.",
        "explainFr": "« Mekɔ fie » = Je rentre à la maison."
      },
      {
        "id": "tw-k2b6-q18",
        "type": "multiple-choice",
        "question": "What does \"Nsuo rebɛtɔ\" mean?",
        "questionFr": "Que veut dire « Nsuo rebɛtɔ » ?",
        "correctAnswer": "Rain is coming",
        "options": [
          "Now",
          "When?",
          "Rain is coming",
          "Why?"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "Maintenant",
          "Quand ?",
          "La pluie arrive",
          "Pourquoi ?"
        ],
        "explain": "\"Nsuo rebɛtɔ\" = Rain is coming.",
        "explainFr": "« Nsuo rebɛtɔ » = La pluie arrive."
      },
      {
        "id": "tw-k2b6-q19",
        "type": "multiple-choice",
        "question": "\"Adɛn na woba?\" The best answer:",
        "questionFr": "« Adɛn na woba ? » La meilleure réponse :",
        "correctAnswer": "Ɛfiri sɛ mepɛ sɛ mehunu wo",
        "options": [
          "Ɛfiri sɛ mepɛ sɛ mehunu wo",
          "Ahe",
          "Hwan",
          "Ɛdeɛn ni"
        ],
        "explain": "\"Adɛn na woba?\" = why did you come? \"Because I wanted to see you.\"",
        "explainFr": "« Adɛn na woba ? » = pourquoi es-tu venu ? « Parce que je voulais te voir. »"
      },
      {
        "id": "tw-k2b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Hwan?\" mean?",
        "questionFr": "Que veut dire « Hwan? » ?",
        "correctAnswer": "Who?",
        "options": [
          "That, like that",
          "Who?",
          "What is this?",
          "It is so, that is right"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Cela, comme ça",
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "C'est ça"
        ],
        "explain": "\"Hwan?\" = Who?",
        "explainFr": "« Hwan? » = Qui ?"
      }
    ]
  },
  {
    "id": "tw-k2b-7",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The questions test",
    "titleFr": "L'épreuve des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2b7-q1",
        "type": "multiple-choice",
        "question": "The questions test. Nana points at the market road: \"Dwam no wɔ he?\" Where is it?",
        "questionFr": "L'épreuve des questions. Nana montre la route du marché : « Dwam no wɔ he ? » Où est-il ?",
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
          "line": "Dwam no wɔ he?"
        }
      },
      {
        "id": "tw-k2b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Ɛwɔ he?\" mean?",
        "questionFr": "Que veut dire « Ɛwɔ he? » ?",
        "correctAnswer": "Where is it?",
        "options": [
          "Where are you going?",
          "It is near",
          "Where is it?",
          "It is far"
        ],
        "correctAnswerFr": "Où est-ce ?",
        "optionsFr": [
          "Où vas-tu ?",
          "C'est près",
          "Où est-ce ?",
          "C'est loin"
        ],
        "explain": "\"Ɛwɔ he?\" = Where is it?",
        "explainFr": "« Ɛwɔ he? » = Où est-ce ?"
      },
      {
        "id": "tw-k2b7-m2",
        "type": "type-answer",
        "question": "Type \"Why?\" in Twi",
        "questionFr": "Écris « Pourquoi ? » en twi",
        "correctAnswer": "Adɛn",
        "explain": "\"Adɛn?\" = Why?",
        "explainFr": "« Adɛn? » = Pourquoi ?"
      },
      {
        "id": "tw-k2b7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"It is so, that is right\" in Twi?",
        "questionFr": "Comment dit-on « C'est ça » en twi ?",
        "correctAnswer": "Ɛte saa",
        "options": [
          "Ɛdeɛn ni?",
          "Ɛte saa",
          "Ɛyɛ hwan?",
          "Ɛdeɛn?"
        ],
        "explain": "\"Ɛte saa\" = It is so, that is right.",
        "explainFr": "« Ɛte saa » = C'est ça."
      },
      {
        "id": "tw-k2b7-m4",
        "type": "multiple-choice",
        "question": "What does \"Adɛn?\" mean?",
        "questionFr": "Que veut dire « Adɛn? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Now",
          "I am hungry",
          "Why?",
          "Rain is coming"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "Pourquoi ?",
          "La pluie arrive"
        ],
        "explain": "\"Adɛn?\" = Why?",
        "explainFr": "« Adɛn? » = Pourquoi ?"
      },
      {
        "id": "tw-k2b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Twi?",
        "questionFr": "Comment dit-on « Quoi ? » en twi ?",
        "correctAnswer": "Ɛdeɛn?",
        "options": [
          "Ɛdeɛn?",
          "Hwan?",
          "Ɛte saa",
          "Ɛyɛ hwan?"
        ],
        "explain": "\"Ɛdeɛn?\" = What?",
        "explainFr": "« Ɛdeɛn? » = Quoi ?"
      },
      {
        "id": "tw-k2b7-m6",
        "type": "multiple-choice",
        "question": "What does \"Ɛkɔm de me\" mean?",
        "questionFr": "Que veut dire « Ɛkɔm de me » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "Now",
          "Rain is coming",
          "Because",
          "I am hungry"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "Maintenant",
          "La pluie arrive",
          "Parce que",
          "J'ai faim"
        ],
        "explain": "\"Ɛkɔm de me\" = hunger holds me: I am hungry.",
        "explainFr": "« Ɛkɔm de me » = la faim me tient : j'ai faim."
      },
      {
        "id": "tw-k2b7-m7",
        "type": "multiple-choice",
        "question": "Is the market near? Ama: \"Daabi, ɛwɔ akyiri.\" What does she mean?",
        "questionFr": "Le marché est-il près ? Ama : « Daabi, ɛwɔ akyiri. » Que veut-elle dire ?",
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
        "id": "tw-k2b7-m8",
        "type": "multiple-choice",
        "question": "What does \"Ɛnan\" mean?",
        "questionFr": "Que veut dire « Ɛnan » ?",
        "correctAnswer": "Four",
        "options": [
          "Four",
          "One",
          "Two",
          "Five"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Quatre",
          "Un",
          "Deux",
          "Cinq"
        ],
        "explain": "\"Ɛnan\" = Four.",
        "explainFr": "« Ɛnan » = Quatre."
      },
      {
        "id": "tw-k2b7-m9",
        "type": "type-answer",
        "question": "Type \"How many?\" in Twi",
        "questionFr": "Écris « Combien ? » en twi",
        "correctAnswer": "Ahe",
        "explain": "\"Ahe?\" = How many?",
        "explainFr": "« Ahe? » = Combien ?"
      },
      {
        "id": "tw-k2b7-m10",
        "type": "multiple-choice",
        "question": "Ama: \"Ɔno ne Nana Owusu?\" You agree. What do you say?",
        "questionFr": "Ama : « Ɔno ne Nana Owusu ? » Tu es d'accord. Que dis-tu ?",
        "correctAnswer": "Aane, ɛte saa",
        "options": [
          "Aane, ɛte saa",
          "Daabi",
          "Kafra",
          "Gye"
        ],
        "explain": "\"Ɛte saa\" = it is so, that is right.",
        "explainFr": "« Ɛte saa » = c'est ça."
      },
      {
        "id": "tw-k2b7-m11",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Hwan",
        "options": [
          "Hwan",
          "Ɛdeɛn",
          "Ɛhe",
          "Ahe"
        ]
      },
      {
        "id": "tw-k2b7-m12",
        "type": "multiple-choice",
        "question": "Nana Owusu asks: \"Mepɛ bayerɛ mmiɛnsa.\" Give the right number.",
        "questionFr": "Nana Owusu demande : « Mepɛ bayerɛ mmiɛnsa. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three yams for Nana.",
        "explainFr": "Trois ignames pour Nana.",
        "act": {
          "scene": "obi",
          "line": "Mepɛ bayerɛ mmiɛnsa.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "tw-k2b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Twi?",
        "questionFr": "Comment dit-on « J'ai faim » en twi ?",
        "correctAnswer": "Ɛkɔm de me",
        "options": [
          "Nsuo rebɛtɔ",
          "Ɛkɔm de me",
          "Ɛberɛ bɛn?",
          "Ɛfiri sɛ"
        ],
        "explain": "\"Ɛkɔm de me\" = hunger holds me: I am hungry.",
        "explainFr": "« Ɛkɔm de me » = la faim me tient : j'ai faim."
      },
      {
        "id": "tw-k2b7-m14",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Twi",
        "questionFr": "Écris « Où est-ce ? » en twi",
        "correctAnswer": "Ɛwɔ he",
        "explain": "\"Ɛwɔ he?\" = Where is it?",
        "explainFr": "« Ɛwɔ he? » = Où est-ce ?"
      },
      {
        "id": "tw-k2b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Twi?",
        "questionFr": "Comment dit-on « Combien ? » en twi ?",
        "correctAnswer": "Ahe?",
        "options": [
          "Ɛnan",
          "Mmiɛnsa",
          "Mmienu",
          "Ahe?"
        ],
        "explain": "\"Ahe?\" = How many?",
        "explainFr": "« Ahe? » = Combien ?"
      },
      {
        "id": "tw-k2b7-m16",
        "type": "multiple-choice",
        "question": "Ama asks: \"Ma me bayerɛ mmienu.\" Give the right number.",
        "questionFr": "Ama demande : « Ma me bayerɛ mmienu. » Donne le bon nombre.",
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
          "line": "Ma me bayerɛ mmienu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "tw-k2b7-m17",
        "type": "multiple-choice",
        "question": "What does \"Ɛhe?\" mean?",
        "questionFr": "Que veut dire « Ɛhe? » ?",
        "correctAnswer": "Where?",
        "options": [
          "It is near",
          "I am going home",
          "It is far",
          "Where?"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "C'est près",
          "Je rentre à la maison",
          "C'est loin",
          "Où ?"
        ],
        "explain": "\"Ɛhe?\" = Where?",
        "explainFr": "« Ɛhe? » = Où ?"
      },
      {
        "id": "tw-k2b7-m18",
        "type": "multiple-choice",
        "question": "What does \"Enum\" mean?",
        "questionFr": "Que veut dire « Enum » ?",
        "correctAnswer": "Five",
        "options": [
          "Five",
          "How many?",
          "Three",
          "Two"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Cinq",
          "Combien ?",
          "Trois",
          "Deux"
        ],
        "explain": "\"Enum\" = Five.",
        "explainFr": "« Enum » = Cinq."
      },
      {
        "id": "tw-k2b7-q20",
        "type": "multiple-choice",
        "question": "Nana nods: \"Wobisa nsɛm yie!\" What does he say?",
        "questionFr": "Nana hoche la tête : « Wobisa nsɛm yie ! » Que dit-il ?",
        "correctAnswer": "You ask questions well!",
        "options": [
          "You ask questions well!",
          "You are lost!",
          "Go home!",
          "Bring the yam!"
        ],
        "correctAnswerFr": "Tu poses bien les questions !",
        "optionsFr": [
          "Tu poses bien les questions !",
          "Tu es perdu !",
          "Rentre !",
          "Apporte l'igname !"
        ],
        "explain": "\"Bisa\" = ask, \"nsɛm\" = things, questions.",
        "explainFr": "« Bisa » = demander, « nsɛm » = choses, questions.",
        "talk": {
          "who": "elder",
          "line": "Wobisa nsɛm yie!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "tw-k2c-1",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Mmebusɛm: what proverbs are",
    "titleFr": "Mmebusɛm : ce que sont les proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2c1-q1",
        "type": "multiple-choice",
        "question": "Nana: \"Tie saa ɛbɛ yi.\" What will he tell you?",
        "questionFr": "Nana : « Tie saa ɛbɛ yi. » Que va-t-il te dire ?",
        "correctAnswer": "A proverb",
        "options": [
          "A proverb",
          "A joke",
          "A price",
          "A name"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Un proverbe",
          "Une blague",
          "Un prix",
          "Un nom"
        ],
        "talk": {
          "who": "elder",
          "line": "Tie saa ɛbɛ yi, me ba."
        }
      },
      {
        "id": "tw-k2c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ɛbɛ\" mean?",
        "questionFr": "Que veut dire « Ɛbɛ » ?",
        "correctAnswer": "Proverb",
        "options": [
          "Council, meeting",
          "Proverb",
          "One head",
          "Meaning"
        ],
        "correctAnswerFr": "Proverbe",
        "optionsFr": [
          "Conseil, réunion",
          "Proverbe",
          "Une seule tête",
          "Sens"
        ],
        "explain": "\"Ɛbɛ\" = a proverb (many: mmɛ); \"mmebusɛm\" = proverb talk.",
        "explainFr": "« Ɛbɛ » = un proverbe (plusieurs : mmɛ)."
      },
      {
        "id": "tw-k2c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Nyansa\" mean?",
        "questionFr": "Que veut dire « Nyansa » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Council, meeting",
          "Listen",
          "Wisdom",
          "Proverb"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Conseil, réunion",
          "Écoute",
          "Sagesse",
          "Proverbe"
        ],
        "explain": "\"Nyansa\" = Wisdom.",
        "explainFr": "« Nyansa » = Sagesse."
      },
      {
        "id": "tw-k2c1-q4",
        "type": "multiple-choice",
        "question": "\"Tikoro nkɔ agyina.\" What does it teach?",
        "questionFr": "« Tikoro nkɔ agyina. » Qu'est-ce que ça enseigne ?",
        "correctAnswer": "Decide together, not alone",
        "options": [
          "Decide together, not alone",
          "Eat quickly",
          "Never share",
          "Live alone"
        ],
        "correctAnswerFr": "Décider ensemble, pas seul",
        "optionsFr": [
          "Décider ensemble, pas seul",
          "Mange vite",
          "Ne partage jamais",
          "Vis seul"
        ],
        "explain": "\"One head does not go to council\": wise choices are made with others.",
        "explainFr": "« Une seule tête ne va pas au conseil » : on décide avec les autres.",
        "talk": {
          "who": "elder",
          "line": "Tikoro nkɔ agyina."
        }
      },
      {
        "id": "tw-k2c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Aseɛ\" mean?",
        "questionFr": "Que veut dire « Aseɛ » ?",
        "correctAnswer": "Meaning",
        "options": [
          "Wisdom",
          "Council, meeting",
          "Meaning",
          "Listen"
        ],
        "correctAnswerFr": "Sens",
        "optionsFr": [
          "Sagesse",
          "Conseil, réunion",
          "Sens",
          "Écoute"
        ],
        "explain": "\"Aseɛ\" = Meaning.",
        "explainFr": "« Aseɛ » = Sens."
      },
      {
        "id": "tw-k2c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Tie\" mean?",
        "questionFr": "Que veut dire « Tie » ?",
        "correctAnswer": "Listen",
        "options": [
          "Proverb",
          "Meaning",
          "Listen",
          "One head"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Proverbe",
          "Sens",
          "Écoute",
          "Une seule tête"
        ],
        "explain": "\"Tie\" = Listen.",
        "explainFr": "« Tie » = Écoute."
      },
      {
        "id": "tw-k2c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Tikoro\" mean?",
        "questionFr": "Que veut dire « Tikoro » ?",
        "correctAnswer": "One head",
        "options": [
          "Proverb",
          "One head",
          "Wisdom",
          "Council, meeting"
        ],
        "correctAnswerFr": "Une seule tête",
        "optionsFr": [
          "Proverbe",
          "Une seule tête",
          "Sagesse",
          "Conseil, réunion"
        ],
        "explain": "\"Tikoro\" = One head.",
        "explainFr": "« Tikoro » = Une seule tête."
      },
      {
        "id": "tw-k2c1-q8",
        "type": "multiple-choice",
        "question": "Kwabena asks his friends before buying a goat. Which proverb fits?",
        "questionFr": "Kwabena demande à ses amis avant d'acheter une chèvre. Quel proverbe convient ?",
        "correctAnswer": "Tikoro nkɔ agyina",
        "options": [
          "Tikoro nkɔ agyina",
          "Nsuo rebɛtɔ",
          "Ɛkɔm de me",
          "Da yie"
        ]
      },
      {
        "id": "tw-k2c1-q9",
        "type": "multiple-choice",
        "question": "What does \"Agyina\" mean?",
        "questionFr": "Que veut dire « Agyina » ?",
        "correctAnswer": "Council, meeting",
        "options": [
          "Meaning",
          "Listen",
          "Council, meeting",
          "One head"
        ],
        "correctAnswerFr": "Conseil, réunion",
        "optionsFr": [
          "Sens",
          "Écoute",
          "Conseil, réunion",
          "Une seule tête"
        ],
        "explain": "\"Agyina\" = Council, meeting.",
        "explainFr": "« Agyina » = Conseil, réunion."
      },
      {
        "id": "tw-k2c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Proverb\" in Twi?",
        "questionFr": "Comment dit-on « Proverbe » en twi ?",
        "correctAnswer": "Ɛbɛ",
        "options": [
          "Nyansa",
          "Ɛbɛ",
          "Agyina",
          "Tie"
        ],
        "explain": "\"Ɛbɛ\" = a proverb (many: mmɛ); \"mmebusɛm\" = proverb talk.",
        "explainFr": "« Ɛbɛ » = un proverbe (plusieurs : mmɛ)."
      },
      {
        "id": "tw-k2c1-q11",
        "type": "type-answer",
        "question": "Type \"Meaning\" in Twi",
        "questionFr": "Écris « Sens » en twi",
        "correctAnswer": "Aseɛ",
        "explain": "\"Aseɛ\" = Meaning.",
        "explainFr": "« Aseɛ » = Sens."
      },
      {
        "id": "tw-k2c1-q12",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Tie, na tena ase.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Tie, na tena ase. »",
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
        "explain": "\"Tie, na tena ase\" = listen, and sit down.",
        "explainFr": "« Tie, na tena ase » = écoute, et assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Tie, na tena ase.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2c1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Meaning\" in Twi?",
        "questionFr": "Comment dit-on « Sens » en twi ?",
        "correctAnswer": "Aseɛ",
        "options": [
          "Ɛbɛ",
          "Agyina",
          "Aseɛ",
          "Nyansa"
        ],
        "explain": "\"Aseɛ\" = Meaning.",
        "explainFr": "« Aseɛ » = Sens."
      },
      {
        "id": "tw-k2c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Twi?",
        "questionFr": "Comment dit-on « Sagesse » en twi ?",
        "correctAnswer": "Nyansa",
        "options": [
          "Nyansa",
          "Agyina",
          "Aseɛ",
          "Tikoro"
        ],
        "explain": "\"Nyansa\" = Wisdom.",
        "explainFr": "« Nyansa » = Sagesse."
      },
      {
        "id": "tw-k2c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Council, meeting\" in Twi?",
        "questionFr": "Comment dit-on « Conseil, réunion » en twi ?",
        "correctAnswer": "Agyina",
        "options": [
          "Ɛbɛ",
          "Agyina",
          "Nyansa",
          "Tie"
        ],
        "explain": "\"Agyina\" = Council, meeting.",
        "explainFr": "« Agyina » = Conseil, réunion."
      },
      {
        "id": "tw-k2c1-q16",
        "type": "multiple-choice",
        "question": "What is the \"aseɛ\" of a proverb?",
        "questionFr": "Qu'est-ce que l'« aseɛ » d'un proverbe ?",
        "correctAnswer": "Its meaning",
        "options": [
          "Its meaning",
          "Its price",
          "Its sound",
          "Its writer"
        ],
        "correctAnswerFr": "Son sens",
        "optionsFr": [
          "Son sens",
          "Son prix",
          "Son son",
          "Son auteur"
        ]
      },
      {
        "id": "tw-k2c1-q17",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Twi",
        "questionFr": "Écris « Sagesse » en twi",
        "correctAnswer": "Nyansa",
        "explain": "\"Nyansa\" = Wisdom.",
        "explainFr": "« Nyansa » = Sagesse."
      },
      {
        "id": "tw-k2c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"One head\" in Twi?",
        "questionFr": "Comment dit-on « Une seule tête » en twi ?",
        "correctAnswer": "Tikoro",
        "options": [
          "Ɛbɛ",
          "Nyansa",
          "Tikoro",
          "Agyina"
        ],
        "explain": "\"Tikoro\" = One head.",
        "explainFr": "« Tikoro » = Une seule tête."
      },
      {
        "id": "tw-k2c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Twi?",
        "questionFr": "Comment dit-on « Écoute » en twi ?",
        "correctAnswer": "Tie",
        "options": [
          "Tie",
          "Nyansa",
          "Tikoro",
          "Ɛbɛ"
        ],
        "explain": "\"Tie\" = Listen.",
        "explainFr": "« Tie » = Écoute."
      },
      {
        "id": "tw-k2c1-q20",
        "type": "type-answer",
        "question": "Type \"Proverb\" in Twi",
        "questionFr": "Écris « Proverbe » en twi",
        "correctAnswer": "Ɛbɛ",
        "explain": "\"Ɛbɛ\" = a proverb (many: mmɛ); \"mmebusɛm\" = proverb talk.",
        "explainFr": "« Ɛbɛ » = un proverbe (plusieurs : mmɛ)."
      }
    ]
  },
  {
    "id": "tw-k2c-2",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Obi nkyerɛ abɔfra Nyame, Gye Nyame",
    "titleFr": "Obi nkyerɛ abɔfra Nyame, Gye Nyame",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2c2-q1",
        "type": "multiple-choice",
        "question": "What does \"Obi\" mean?",
        "questionFr": "Que veut dire « Obi » ?",
        "correctAnswer": "Someone",
        "options": [
          "God",
          "Except God",
          "Show, teach",
          "Someone"
        ],
        "correctAnswerFr": "Quelqu'un",
        "optionsFr": [
          "Dieu",
          "Sauf Dieu",
          "Montrer, enseigner",
          "Quelqu'un"
        ],
        "explain": "\"Obi\" = Someone.",
        "explainFr": "« Obi » = Quelqu'un."
      },
      {
        "id": "tw-k2c2-q2",
        "type": "multiple-choice",
        "question": "\"Obi nkyerɛ abɔfra Nyame.\" What does it mean?",
        "questionFr": "« Obi nkyerɛ abɔfra Nyame. » Que veut-il dire ?",
        "correctAnswer": "Some things everyone knows",
        "options": [
          "Some things everyone knows",
          "Children must go to school",
          "God is far",
          "Children are bad"
        ],
        "correctAnswerFr": "Certaines choses, tout le monde les sait",
        "optionsFr": [
          "Certaines choses, tout le monde les sait",
          "Les enfants doivent aller à l'école",
          "Dieu est loin",
          "Les enfants sont méchants"
        ],
        "talk": {
          "who": "elder",
          "line": "Obi nkyerɛ abɔfra Nyame."
        }
      },
      {
        "id": "tw-k2c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Abɔfra\" mean?",
        "questionFr": "Que veut dire « Abɔfra » ?",
        "correctAnswer": "Child",
        "options": [
          "Show, teach",
          "Nobody shows a child God",
          "Someone",
          "Child"
        ],
        "correctAnswerFr": "Enfant",
        "optionsFr": [
          "Montrer, enseigner",
          "Personne ne montre Dieu à un enfant",
          "Quelqu'un",
          "Enfant"
        ],
        "explain": "\"Abɔfra\" = Child.",
        "explainFr": "« Abɔfra » = Enfant."
      },
      {
        "id": "tw-k2c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Nyame\" mean?",
        "questionFr": "Que veut dire « Nyame » ?",
        "correctAnswer": "God",
        "options": [
          "God",
          "Show, teach",
          "Child",
          "Someone"
        ],
        "correctAnswerFr": "Dieu",
        "optionsFr": [
          "Dieu",
          "Montrer, enseigner",
          "Enfant",
          "Quelqu'un"
        ],
        "explain": "\"Nyame\" = God.",
        "explainFr": "« Nyame » = Dieu."
      },
      {
        "id": "tw-k2c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Kyerɛ\" mean?",
        "questionFr": "Que veut dire « Kyerɛ » ?",
        "correctAnswer": "Show, teach",
        "options": [
          "Nobody shows a child God",
          "Someone",
          "Child",
          "Show, teach"
        ],
        "correctAnswerFr": "Montrer, enseigner",
        "optionsFr": [
          "Personne ne montre Dieu à un enfant",
          "Quelqu'un",
          "Enfant",
          "Montrer, enseigner"
        ],
        "explain": "\"Kyerɛ\" = Show, teach.",
        "explainFr": "« Kyerɛ » = Montrer, enseigner."
      },
      {
        "id": "tw-k2c2-q6",
        "type": "multiple-choice",
        "question": "You see a symbol on cloth and on the palace wall: \"Gye Nyame\". What is it?",
        "questionFr": "Tu vois un symbole sur un tissu et sur le mur du palais : « Gye Nyame ». Qu'est-ce ?",
        "correctAnswer": "An adinkra symbol: except God",
        "options": [
          "An adinkra symbol: except God",
          "A price tag",
          "A road sign",
          "A shop name"
        ],
        "correctAnswerFr": "Un symbole adinkra : sauf Dieu",
        "optionsFr": [
          "Un symbole adinkra : sauf Dieu",
          "Une étiquette de prix",
          "Un panneau routier",
          "Un nom de boutique"
        ]
      },
      {
        "id": "tw-k2c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Obi nkyerɛ abɔfra Nyame\" mean?",
        "questionFr": "Que veut dire « Obi nkyerɛ abɔfra Nyame » ?",
        "correctAnswer": "Nobody shows a child God",
        "options": [
          "Someone",
          "God",
          "Except God",
          "Nobody shows a child God"
        ],
        "correctAnswerFr": "Personne ne montre Dieu à un enfant",
        "optionsFr": [
          "Quelqu'un",
          "Dieu",
          "Sauf Dieu",
          "Personne ne montre Dieu à un enfant"
        ],
        "explain": "\"Obi nkyerɛ abɔfra Nyame\" = nobody shows a child God: some things everyone knows without being taught.",
        "explainFr": "« Obi nkyerɛ abɔfra Nyame » = personne ne montre Dieu à un enfant : certaines choses se savent sans les apprendre."
      },
      {
        "id": "tw-k2c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Gye Nyame\" mean?",
        "questionFr": "Que veut dire « Gye Nyame » ?",
        "correctAnswer": "Except God",
        "options": [
          "God",
          "Nobody shows a child God",
          "Child",
          "Except God"
        ],
        "correctAnswerFr": "Sauf Dieu",
        "optionsFr": [
          "Dieu",
          "Personne ne montre Dieu à un enfant",
          "Enfant",
          "Sauf Dieu"
        ],
        "explain": "\"Gye Nyame\" = except God: the best-known adinkra symbol.",
        "explainFr": "« Gye Nyame » = sauf Dieu : le symbole adinkra le plus connu."
      },
      {
        "id": "tw-k2c2-q9",
        "type": "type-answer",
        "question": "Type \"Someone\" in Twi",
        "questionFr": "Écris « Quelqu'un » en twi",
        "correctAnswer": "Obi",
        "explain": "\"Obi\" = Someone.",
        "explainFr": "« Obi » = Quelqu'un."
      },
      {
        "id": "tw-k2c2-q10",
        "type": "multiple-choice",
        "question": "In \"abɔfra\", what does the word mean?",
        "questionFr": "Dans « abɔfra », que veut dire le mot ?",
        "correctAnswer": "Child",
        "options": [
          "Child",
          "God",
          "Someone",
          "Show"
        ],
        "correctAnswerFr": "Enfant",
        "optionsFr": [
          "Enfant",
          "Dieu",
          "Quelqu'un",
          "Montrer"
        ]
      },
      {
        "id": "tw-k2c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Show, teach\" in Twi?",
        "questionFr": "Comment dit-on « Montrer, enseigner » en twi ?",
        "correctAnswer": "Kyerɛ",
        "options": [
          "Abɔfra",
          "Gye Nyame",
          "Nyame",
          "Kyerɛ"
        ],
        "explain": "\"Kyerɛ\" = Show, teach.",
        "explainFr": "« Kyerɛ » = Montrer, enseigner."
      },
      {
        "id": "tw-k2c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Except God\" in Twi?",
        "questionFr": "Comment dit-on « Sauf Dieu » en twi ?",
        "correctAnswer": "Gye Nyame",
        "options": [
          "Gye Nyame",
          "Kyerɛ",
          "Obi",
          "Obi nkyerɛ abɔfra Nyame"
        ],
        "explain": "\"Gye Nyame\" = except God: the best-known adinkra symbol.",
        "explainFr": "« Gye Nyame » = sauf Dieu : le symbole adinkra le plus connu."
      },
      {
        "id": "tw-k2c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Someone\" in Twi?",
        "questionFr": "Comment dit-on « Quelqu'un » en twi ?",
        "correctAnswer": "Obi",
        "options": [
          "Nyame",
          "Obi",
          "Obi nkyerɛ abɔfra Nyame",
          "Gye Nyame"
        ],
        "explain": "\"Obi\" = Someone.",
        "explainFr": "« Obi » = Quelqu'un."
      },
      {
        "id": "tw-k2c2-q14",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Abɔfra, bra ha.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Abɔfra, bra ha. »",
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
        "explain": "\"Abɔfra\" = child: the elder calls you over.",
        "explainFr": "« Abɔfra » = enfant : l'ancien t'appelle.",
        "act": {
          "scene": "obi",
          "line": "Abɔfra, bra ha.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"God\" in Twi?",
        "questionFr": "Comment dit-on « Dieu » en twi ?",
        "correctAnswer": "Nyame",
        "options": [
          "Nyame",
          "Obi nkyerɛ abɔfra Nyame",
          "Gye Nyame",
          "Kyerɛ"
        ],
        "explain": "\"Nyame\" = God.",
        "explainFr": "« Nyame » = Dieu."
      },
      {
        "id": "tw-k2c2-q16",
        "type": "type-answer",
        "question": "Type \"Child\" in Twi",
        "questionFr": "Écris « Enfant » en twi",
        "correctAnswer": "Abɔfra",
        "explain": "\"Abɔfra\" = Child.",
        "explainFr": "« Abɔfra » = Enfant."
      },
      {
        "id": "tw-k2c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Twi?",
        "questionFr": "Comment dit-on « Enfant » en twi ?",
        "correctAnswer": "Abɔfra",
        "options": [
          "Kyerɛ",
          "Obi",
          "Obi nkyerɛ abɔfra Nyame",
          "Abɔfra"
        ],
        "explain": "\"Abɔfra\" = Child.",
        "explainFr": "« Abɔfra » = Enfant."
      },
      {
        "id": "tw-k2c2-q18",
        "type": "type-answer",
        "question": "Type the adinkra words for \"except God\".",
        "questionFr": "Écris les mots adinkra pour « sauf Dieu ».",
        "correctAnswer": "Gye Nyame"
      },
      {
        "id": "tw-k2c2-q19",
        "type": "type-answer",
        "question": "Type \"God\" in Twi",
        "questionFr": "Écris « Dieu » en twi",
        "correctAnswer": "Nyame",
        "explain": "\"Nyame\" = God.",
        "explainFr": "« Nyame » = Dieu."
      },
      {
        "id": "tw-k2c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Nobody shows a child God\" in Twi?",
        "questionFr": "Comment dit-on « Personne ne montre Dieu à un enfant » en twi ?",
        "correctAnswer": "Obi nkyerɛ abɔfra Nyame",
        "options": [
          "Nyame",
          "Gye Nyame",
          "Obi",
          "Obi nkyerɛ abɔfra Nyame"
        ],
        "explain": "\"Obi nkyerɛ abɔfra Nyame\" = nobody shows a child God: some things everyone knows without being taught.",
        "explainFr": "« Obi nkyerɛ abɔfra Nyame » = personne ne montre Dieu à un enfant : certaines choses se savent sans les apprendre."
      }
    ]
  },
  {
    "id": "tw-k2c-3",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Sankofa: go back and fetch it",
    "titleFr": "Sankofa : retourne le chercher",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2c3-q1",
        "type": "multiple-choice",
        "question": "The Sankofa symbol is a bird looking back. What does it teach?",
        "questionFr": "Le symbole Sankofa est un oiseau qui regarde en arrière. Qu'enseigne-t-il ?",
        "correctAnswer": "Learn from the past",
        "options": [
          "Learn from the past",
          "Fly away",
          "Never look back",
          "Birds are good food"
        ],
        "correctAnswerFr": "Apprendre du passé",
        "optionsFr": [
          "Apprendre du passé",
          "S'envoler",
          "Ne jamais regarder en arrière",
          "Les oiseaux sont bons à manger"
        ],
        "explain": "\"Sɛ wo werɛ fi na wosan kɔfa a, yennkyiri\" = it is not wrong to go back for what you forgot.",
        "explainFr": "« Ce n'est pas mal de retourner chercher ce qu'on a oublié. »"
      },
      {
        "id": "tw-k2c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Sankofa\" mean?",
        "questionFr": "Que veut dire « Sankofa » ?",
        "correctAnswer": "Go back and fetch it",
        "options": [
          "Forget",
          "Back, behind",
          "Go back and fetch it",
          "The old days"
        ],
        "correctAnswerFr": "Retourne le chercher",
        "optionsFr": [
          "Oublier",
          "Derrière",
          "Retourne le chercher",
          "L'ancien temps"
        ],
        "explain": "\"Sankofa\" = san (return) + kɔ (go) + fa (take): learn from the past.",
        "explainFr": "« Sankofa » = san (revenir) + kɔ (aller) + fa (prendre) : apprendre du passé."
      },
      {
        "id": "tw-k2c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Werɛ fi\" mean?",
        "questionFr": "Que veut dire « Werɛ fi » ?",
        "correctAnswer": "Forget",
        "options": [
          "Bird",
          "Go back and fetch it",
          "Forget",
          "The old days"
        ],
        "correctAnswerFr": "Oublier",
        "optionsFr": [
          "Oiseau",
          "Retourne le chercher",
          "Oublier",
          "L'ancien temps"
        ],
        "explain": "\"Werɛ fi\" = Forget.",
        "explainFr": "« Werɛ fi » = Oublier."
      },
      {
        "id": "tw-k2c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Akyi\" mean?",
        "questionFr": "Que veut dire « Akyi » ?",
        "correctAnswer": "Back, behind",
        "options": [
          "The future",
          "Bird",
          "Back, behind",
          "Forget"
        ],
        "correctAnswerFr": "Derrière",
        "optionsFr": [
          "L'avenir",
          "Oiseau",
          "Derrière",
          "Oublier"
        ],
        "explain": "\"Akyi\" = Back, behind.",
        "explainFr": "« Akyi » = Derrière."
      },
      {
        "id": "tw-k2c3-q5",
        "type": "multiple-choice",
        "question": "Ama forgot her basket at the market and goes back. Which word fits?",
        "questionFr": "Ama a oublié son panier au marché et y retourne. Quel mot convient ?",
        "correctAnswer": "Sankofa",
        "options": [
          "Sankofa",
          "Gye Nyame",
          "Tikoro",
          "Adowa"
        ]
      },
      {
        "id": "tw-k2c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Anomaa\" mean?",
        "questionFr": "Que veut dire « Anomaa » ?",
        "correctAnswer": "Bird",
        "options": [
          "Forget",
          "Go back and fetch it",
          "The future",
          "Bird"
        ],
        "correctAnswerFr": "Oiseau",
        "optionsFr": [
          "Oublier",
          "Retourne le chercher",
          "L'avenir",
          "Oiseau"
        ],
        "explain": "\"Anomaa\" = Bird.",
        "explainFr": "« Anomaa » = Oiseau."
      },
      {
        "id": "tw-k2c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Daakye\" mean?",
        "questionFr": "Que veut dire « Daakye » ?",
        "correctAnswer": "The future",
        "options": [
          "Back, behind",
          "The old days",
          "Bird",
          "The future"
        ],
        "correctAnswerFr": "L'avenir",
        "optionsFr": [
          "Derrière",
          "L'ancien temps",
          "Oiseau",
          "L'avenir"
        ],
        "explain": "\"Daakye\" = The future.",
        "explainFr": "« Daakye » = L'avenir."
      },
      {
        "id": "tw-k2c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Tete\" mean?",
        "questionFr": "Que veut dire « Tete » ?",
        "correctAnswer": "The old days",
        "options": [
          "Bird",
          "Forget",
          "The future",
          "The old days"
        ],
        "correctAnswerFr": "L'ancien temps",
        "optionsFr": [
          "Oiseau",
          "Oublier",
          "L'avenir",
          "L'ancien temps"
        ],
        "explain": "\"Tete\" = The old days.",
        "explainFr": "« Tete » = L'ancien temps."
      },
      {
        "id": "tw-k2c3-q9",
        "type": "multiple-choice",
        "question": "\"Me werɛ afi.\" What happened?",
        "questionFr": "« Me werɛ afi. » Que s'est-il passé ?",
        "correctAnswer": "I forgot",
        "options": [
          "I forgot",
          "I am hungry",
          "I am tired",
          "I understand"
        ],
        "correctAnswerFr": "J'ai oublié",
        "optionsFr": [
          "J'ai oublié",
          "J'ai faim",
          "Je suis fatigué",
          "Je comprends"
        ],
        "explain": "\"Werɛ fi\" = forget: \"me werɛ afi\" = I have forgotten.",
        "explainFr": "« Werɛ fi » = oublier : « me werɛ afi » = j'ai oublié."
      },
      {
        "id": "tw-k2c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Bird\" in Twi?",
        "questionFr": "Comment dit-on « Oiseau » en twi ?",
        "correctAnswer": "Anomaa",
        "options": [
          "Werɛ fi",
          "Tete",
          "Anomaa",
          "Sankofa"
        ],
        "explain": "\"Anomaa\" = Bird.",
        "explainFr": "« Anomaa » = Oiseau."
      },
      {
        "id": "tw-k2c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"The future\" in Twi?",
        "questionFr": "Comment dit-on « L'avenir » en twi ?",
        "correctAnswer": "Daakye",
        "options": [
          "Tete",
          "Anomaa",
          "Werɛ fi",
          "Daakye"
        ],
        "explain": "\"Daakye\" = The future.",
        "explainFr": "« Daakye » = L'avenir."
      },
      {
        "id": "tw-k2c3-q12",
        "type": "type-answer",
        "question": "Type \"Go back and fetch it\" in Twi",
        "questionFr": "Écris « Retourne le chercher » en twi",
        "correctAnswer": "Sankofa",
        "explain": "\"Sankofa\" = san (return) + kɔ (go) + fa (take): learn from the past.",
        "explainFr": "« Sankofa » = san (revenir) + kɔ (aller) + fa (prendre) : apprendre du passé."
      },
      {
        "id": "tw-k2c3-q13",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Wo werɛ fii wo kɛntɛn! Fa!\"",
        "questionFr": "Fais ce que dit Ama : « Wo werɛ fii wo kɛntɛn! Fa! »",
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
        "explain": "You forgot your basket: sankofa, go back and take it!",
        "explainFr": "Tu as oublié ton panier : sankofa, va le chercher !",
        "act": {
          "scene": "obi",
          "line": "Wo werɛ fii wo kɛntɛn! Fa!",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2c3-q14",
        "type": "type-answer",
        "question": "Type \"Forget\" in Twi",
        "questionFr": "Écris « Oublier » en twi",
        "correctAnswer": "Werɛ fi",
        "explain": "\"Werɛ fi\" = Forget.",
        "explainFr": "« Werɛ fi » = Oublier."
      },
      {
        "id": "tw-k2c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"The old days\" in Twi?",
        "questionFr": "Comment dit-on « L'ancien temps » en twi ?",
        "correctAnswer": "Tete",
        "options": [
          "Akyi",
          "Werɛ fi",
          "Daakye",
          "Tete"
        ],
        "explain": "\"Tete\" = The old days.",
        "explainFr": "« Tete » = L'ancien temps."
      },
      {
        "id": "tw-k2c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Go back and fetch it\" in Twi?",
        "questionFr": "Comment dit-on « Retourne le chercher » en twi ?",
        "correctAnswer": "Sankofa",
        "options": [
          "Sankofa",
          "Tete",
          "Akyi",
          "Werɛ fi"
        ],
        "explain": "\"Sankofa\" = san (return) + kɔ (go) + fa (take): learn from the past.",
        "explainFr": "« Sankofa » = san (revenir) + kɔ (aller) + fa (prendre) : apprendre du passé."
      },
      {
        "id": "tw-k2c3-q17",
        "type": "multiple-choice",
        "question": "What is \"tete\"?",
        "questionFr": "Qu'est-ce que « tete » ?",
        "correctAnswer": "The old days",
        "options": [
          "The old days",
          "The future",
          "Today",
          "Tomorrow"
        ],
        "correctAnswerFr": "L'ancien temps",
        "optionsFr": [
          "L'ancien temps",
          "L'avenir",
          "Aujourd'hui",
          "Demain"
        ]
      },
      {
        "id": "tw-k2c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Back, behind\" in Twi?",
        "questionFr": "Comment dit-on « Derrière » en twi ?",
        "correctAnswer": "Akyi",
        "options": [
          "Daakye",
          "Akyi",
          "Tete",
          "Werɛ fi"
        ],
        "explain": "\"Akyi\" = Back, behind.",
        "explainFr": "« Akyi » = Derrière."
      },
      {
        "id": "tw-k2c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Forget\" in Twi?",
        "questionFr": "Comment dit-on « Oublier » en twi ?",
        "correctAnswer": "Werɛ fi",
        "options": [
          "Daakye",
          "Werɛ fi",
          "Akyi",
          "Sankofa"
        ],
        "explain": "\"Werɛ fi\" = Forget.",
        "explainFr": "« Werɛ fi » = Oublier."
      },
      {
        "id": "tw-k2c3-q20",
        "type": "type-answer",
        "question": "Type \"Back, behind\" in Twi",
        "questionFr": "Écris « Derrière » en twi",
        "correctAnswer": "Akyi",
        "explain": "\"Akyi\" = Back, behind.",
        "explainFr": "« Akyi » = Derrière."
      }
    ]
  },
  {
    "id": "tw-k2c-4",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "The lone tree and the snail",
    "titleFr": "L'arbre seul et l'escargot",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2c4-q1",
        "type": "multiple-choice",
        "question": "What does \"Dua\" mean?",
        "questionFr": "Que veut dire « Dua » ?",
        "correctAnswer": "Tree",
        "options": [
          "Tree",
          "Wind",
          "Tortoise",
          "A child may crack a snail"
        ],
        "correctAnswerFr": "Arbre",
        "optionsFr": [
          "Arbre",
          "Vent",
          "Tortue",
          "Un enfant peut casser un escargot"
        ],
        "explain": "\"Dua\" = Tree.",
        "explainFr": "« Dua » = Arbre."
      },
      {
        "id": "tw-k2c4-q2",
        "type": "multiple-choice",
        "question": "\"Dua koro gye mframa a, ebu.\" What does it teach?",
        "questionFr": "« Dua koro gye mframa a, ebu. » Qu'enseigne-t-il ?",
        "correctAnswer": "We are strong together",
        "options": [
          "We are strong together",
          "Cut down trees",
          "The wind is good",
          "Stay inside"
        ],
        "correctAnswerFr": "Nous sommes forts ensemble",
        "optionsFr": [
          "Nous sommes forts ensemble",
          "Coupe les arbres",
          "Le vent est bon",
          "Reste dedans"
        ],
        "talk": {
          "who": "elder",
          "line": "Dua koro gye mframa a, ebu."
        }
      },
      {
        "id": "tw-k2c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Koro\" mean?",
        "questionFr": "Que veut dire « Koro » ?",
        "correctAnswer": "One, alone",
        "options": [
          "Tree",
          "Wind",
          "One, alone",
          "A lone tree in the wind breaks"
        ],
        "correctAnswerFr": "Un seul",
        "optionsFr": [
          "Arbre",
          "Vent",
          "Un seul",
          "Un arbre seul dans le vent se brise"
        ],
        "explain": "\"Koro\" = One, alone.",
        "explainFr": "« Koro » = Un seul."
      },
      {
        "id": "tw-k2c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Mframa\" mean?",
        "questionFr": "Que veut dire « Mframa » ?",
        "correctAnswer": "Wind",
        "options": [
          "A child may crack a snail",
          "Wind",
          "Tortoise",
          "A lone tree in the wind breaks"
        ],
        "correctAnswerFr": "Vent",
        "optionsFr": [
          "Un enfant peut casser un escargot",
          "Vent",
          "Tortue",
          "Un arbre seul dans le vent se brise"
        ],
        "explain": "\"Mframa\" = Wind.",
        "explainFr": "« Mframa » = Vent."
      },
      {
        "id": "tw-k2c4-q5",
        "type": "multiple-choice",
        "question": "What does \"Dua koro gye mframa a, ebu\" mean?",
        "questionFr": "Que veut dire « Dua koro gye mframa a, ebu » ?",
        "correctAnswer": "A lone tree in the wind breaks",
        "options": [
          "A lone tree in the wind breaks",
          "A child may crack a snail",
          "Snail",
          "One, alone"
        ],
        "correctAnswerFr": "Un arbre seul dans le vent se brise",
        "optionsFr": [
          "Un arbre seul dans le vent se brise",
          "Un enfant peut casser un escargot",
          "Escargot",
          "Un seul"
        ],
        "explain": "Together we are strong; alone we break.",
        "explainFr": "Ensemble on est fort ; seul on se brise."
      },
      {
        "id": "tw-k2c4-q6",
        "type": "multiple-choice",
        "question": "Kwabena tries to lift the elder's heavy drum alone. Nana says \"Abɔfra bɔ nwa...\" What does he mean?",
        "questionFr": "Kwabena essaie de soulever seul le lourd tambour. Nana dit « Abɔfra bɔ nwa... » Que veut-il dire ?",
        "correctAnswer": "Do what fits your age",
        "options": [
          "Do what fits your age",
          "Eat snails",
          "Drums are bad",
          "Go home"
        ],
        "correctAnswerFr": "Fais ce qui convient à ton âge",
        "optionsFr": [
          "Fais ce qui convient à ton âge",
          "Mange des escargots",
          "Les tambours sont mauvais",
          "Rentre"
        ]
      },
      {
        "id": "tw-k2c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Abɔfra bɔ nwa\" mean?",
        "questionFr": "Que veut dire « Abɔfra bɔ nwa » ?",
        "correctAnswer": "A child may crack a snail",
        "options": [
          "Tree",
          "One, alone",
          "Wind",
          "A child may crack a snail"
        ],
        "correctAnswerFr": "Un enfant peut casser un escargot",
        "optionsFr": [
          "Arbre",
          "Un seul",
          "Vent",
          "Un enfant peut casser un escargot"
        ],
        "explain": "The full proverb: \"Abɔfra bɔ nwa na ɔmmɔ akyekyedeɛ\" = a child may crack a snail, but not a tortoise: know what fits your age.",
        "explainFr": "Le proverbe : « un enfant peut casser un escargot, mais pas une tortue » : fais ce qui convient à ton âge."
      },
      {
        "id": "tw-k2c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Nwa\" mean?",
        "questionFr": "Que veut dire « Nwa » ?",
        "correctAnswer": "Snail",
        "options": [
          "Tree",
          "A lone tree in the wind breaks",
          "Snail",
          "One, alone"
        ],
        "correctAnswerFr": "Escargot",
        "optionsFr": [
          "Arbre",
          "Un arbre seul dans le vent se brise",
          "Escargot",
          "Un seul"
        ],
        "explain": "\"Nwa\" = Snail.",
        "explainFr": "« Nwa » = Escargot."
      },
      {
        "id": "tw-k2c4-q9",
        "type": "multiple-choice",
        "question": "What does \"Akyekyedeɛ\" mean?",
        "questionFr": "Que veut dire « Akyekyedeɛ » ?",
        "correctAnswer": "Tortoise",
        "options": [
          "Snail",
          "Tree",
          "A child may crack a snail",
          "Tortoise"
        ],
        "correctAnswerFr": "Tortue",
        "optionsFr": [
          "Escargot",
          "Arbre",
          "Un enfant peut casser un escargot",
          "Tortue"
        ],
        "explain": "\"Akyekyedeɛ\" = Tortoise.",
        "explainFr": "« Akyekyedeɛ » = Tortue."
      },
      {
        "id": "tw-k2c4-q10",
        "type": "multiple-choice",
        "question": "Which word means \"tortoise\"?",
        "questionFr": "Quel mot veut dire « tortue » ?",
        "correctAnswer": "Akyekyedeɛ",
        "options": [
          "Akyekyedeɛ",
          "Nwa",
          "Anomaa",
          "Dua"
        ]
      },
      {
        "id": "tw-k2c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"A child may crack a snail\" in Twi?",
        "questionFr": "Comment dit-on « Un enfant peut casser un escargot » en twi ?",
        "correctAnswer": "Abɔfra bɔ nwa",
        "options": [
          "Dua koro gye mframa a, ebu",
          "Dua",
          "Akyekyedeɛ",
          "Abɔfra bɔ nwa"
        ],
        "explain": "The full proverb: \"Abɔfra bɔ nwa na ɔmmɔ akyekyedeɛ\" = a child may crack a snail, but not a tortoise: know what fits your age.",
        "explainFr": "Le proverbe : « un enfant peut casser un escargot, mais pas une tortue » : fais ce qui convient à ton âge."
      },
      {
        "id": "tw-k2c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Snail\" in Twi?",
        "questionFr": "Comment dit-on « Escargot » en twi ?",
        "correctAnswer": "Nwa",
        "options": [
          "Nwa",
          "Koro",
          "Dua koro gye mframa a, ebu",
          "Dua"
        ],
        "explain": "\"Nwa\" = Snail.",
        "explainFr": "« Nwa » = Escargot."
      },
      {
        "id": "tw-k2c4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"One, alone\" in Twi?",
        "questionFr": "Comment dit-on « Un seul » en twi ?",
        "correctAnswer": "Koro",
        "options": [
          "Dua",
          "Nwa",
          "Koro",
          "Dua koro gye mframa a, ebu"
        ],
        "explain": "\"Koro\" = One, alone.",
        "explainFr": "« Koro » = Un seul."
      },
      {
        "id": "tw-k2c4-q14",
        "type": "multiple-choice",
        "question": "Do what Kwabena says: \"Bra, boa me!\"",
        "questionFr": "Fais ce que dit Kwabena : « Bra, boa me! »",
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
        "explain": "\"Boa me\" = help me: together, like the trees.",
        "explainFr": "« Boa me » = aide-moi : ensemble, comme les arbres.",
        "act": {
          "scene": "obi",
          "line": "Bra, boa me!",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k2c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Wind\" in Twi?",
        "questionFr": "Comment dit-on « Vent » en twi ?",
        "correctAnswer": "Mframa",
        "options": [
          "Dua",
          "Koro",
          "Mframa",
          "Dua koro gye mframa a, ebu"
        ],
        "explain": "\"Mframa\" = Wind.",
        "explainFr": "« Mframa » = Vent."
      },
      {
        "id": "tw-k2c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Tortoise\" in Twi?",
        "questionFr": "Comment dit-on « Tortue » en twi ?",
        "correctAnswer": "Akyekyedeɛ",
        "options": [
          "Koro",
          "Akyekyedeɛ",
          "Abɔfra bɔ nwa",
          "Dua koro gye mframa a, ebu"
        ],
        "explain": "\"Akyekyedeɛ\" = Tortoise.",
        "explainFr": "« Akyekyedeɛ » = Tortue."
      },
      {
        "id": "tw-k2c4-q17",
        "type": "type-answer",
        "question": "Type \"Tree\" in Twi",
        "questionFr": "Écris « Arbre » en twi",
        "correctAnswer": "Dua",
        "explain": "\"Dua\" = Tree.",
        "explainFr": "« Dua » = Arbre."
      },
      {
        "id": "tw-k2c4-q18",
        "type": "multiple-choice",
        "question": "What is \"mframa\"?",
        "questionFr": "Qu'est-ce que « mframa » ?",
        "correctAnswer": "Wind",
        "options": [
          "Wind",
          "Tree",
          "Water",
          "Fire"
        ],
        "correctAnswerFr": "Vent",
        "optionsFr": [
          "Vent",
          "Arbre",
          "Eau",
          "Feu"
        ]
      },
      {
        "id": "tw-k2c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"A lone tree in the wind breaks\" in Twi?",
        "questionFr": "Comment dit-on « Un arbre seul dans le vent se brise » en twi ?",
        "correctAnswer": "Dua koro gye mframa a, ebu",
        "options": [
          "Nwa",
          "Koro",
          "Dua koro gye mframa a, ebu",
          "Abɔfra bɔ nwa"
        ],
        "explain": "Together we are strong; alone we break.",
        "explainFr": "Ensemble on est fort ; seul on se brise."
      },
      {
        "id": "tw-k2c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Tree\" in Twi?",
        "questionFr": "Comment dit-on « Arbre » en twi ?",
        "correctAnswer": "Dua",
        "options": [
          "Dua",
          "Mframa",
          "Dua koro gye mframa a, ebu",
          "Abɔfra bɔ nwa"
        ],
        "explain": "\"Dua\" = Tree.",
        "explainFr": "« Dua » = Arbre."
      }
    ]
  },
  {
    "id": "tw-k2c-5",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the proverb chest",
    "titleFr": "Révision : le coffre des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Meaning\" in Twi?",
        "questionFr": "Comment dit-on « Sens » en twi ?",
        "correctAnswer": "Aseɛ",
        "options": [
          "Ɛbɛ",
          "Agyina",
          "Aseɛ",
          "Nyansa"
        ],
        "explain": "\"Aseɛ\" = Meaning.",
        "explainFr": "« Aseɛ » = Sens."
      },
      {
        "id": "tw-k2c5-q2",
        "type": "multiple-choice",
        "question": "Do what Kwabena says: \"Bra, boa me!\"",
        "questionFr": "Fais ce que dit Kwabena : « Bra, boa me! »",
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
        "explain": "\"Boa me\" = help me: together, like the trees.",
        "explainFr": "« Boa me » = aide-moi : ensemble, comme les arbres.",
        "act": {
          "scene": "obi",
          "line": "Bra, boa me!",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k2c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Someone\" in Twi?",
        "questionFr": "Comment dit-on « Quelqu'un » en twi ?",
        "correctAnswer": "Obi",
        "options": [
          "Nyame",
          "Obi",
          "Obi nkyerɛ abɔfra Nyame",
          "Gye Nyame"
        ],
        "explain": "\"Obi\" = Someone.",
        "explainFr": "« Obi » = Quelqu'un."
      },
      {
        "id": "tw-k2c5-q4",
        "type": "multiple-choice",
        "question": "Kwabena asks his friends before buying a goat. Which proverb fits?",
        "questionFr": "Kwabena demande à ses amis avant d'acheter une chèvre. Quel proverbe convient ?",
        "correctAnswer": "Tikoro nkɔ agyina",
        "options": [
          "Tikoro nkɔ agyina",
          "Nsuo rebɛtɔ",
          "Ɛkɔm de me",
          "Da yie"
        ]
      },
      {
        "id": "tw-k2c5-q5",
        "type": "type-answer",
        "question": "Type \"Tree\" in Twi",
        "questionFr": "Écris « Arbre » en twi",
        "correctAnswer": "Dua",
        "explain": "\"Dua\" = Tree.",
        "explainFr": "« Dua » = Arbre."
      },
      {
        "id": "tw-k2c5-q6",
        "type": "type-answer",
        "question": "Type \"Child\" in Twi",
        "questionFr": "Écris « Enfant » en twi",
        "correctAnswer": "Abɔfra",
        "explain": "\"Abɔfra\" = Child.",
        "explainFr": "« Abɔfra » = Enfant."
      },
      {
        "id": "tw-k2c5-q7",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Abɔfra, bra ha.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Abɔfra, bra ha. »",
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
        "explain": "\"Abɔfra\" = child: the elder calls you over.",
        "explainFr": "« Abɔfra » = enfant : l'ancien t'appelle.",
        "act": {
          "scene": "obi",
          "line": "Abɔfra, bra ha.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2c5-q8",
        "type": "multiple-choice",
        "question": "Which word means \"tortoise\"?",
        "questionFr": "Quel mot veut dire « tortue » ?",
        "correctAnswer": "Akyekyedeɛ",
        "options": [
          "Akyekyedeɛ",
          "Nwa",
          "Anomaa",
          "Dua"
        ]
      },
      {
        "id": "tw-k2c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Werɛ fi\" mean?",
        "questionFr": "Que veut dire « Werɛ fi » ?",
        "correctAnswer": "Forget",
        "options": [
          "Bird",
          "Go back and fetch it",
          "Forget",
          "The old days"
        ],
        "correctAnswerFr": "Oublier",
        "optionsFr": [
          "Oiseau",
          "Retourne le chercher",
          "Oublier",
          "L'ancien temps"
        ],
        "explain": "\"Werɛ fi\" = Forget.",
        "explainFr": "« Werɛ fi » = Oublier."
      },
      {
        "id": "tw-k2c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Twi?",
        "questionFr": "Comment dit-on « Sagesse » en twi ?",
        "correctAnswer": "Nyansa",
        "options": [
          "Nyansa",
          "Agyina",
          "Aseɛ",
          "Tikoro"
        ],
        "explain": "\"Nyansa\" = Wisdom.",
        "explainFr": "« Nyansa » = Sagesse."
      },
      {
        "id": "tw-k2c5-q11",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Tie, na tena ase.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Tie, na tena ase. »",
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
        "explain": "\"Tie, na tena ase\" = listen, and sit down.",
        "explainFr": "« Tie, na tena ase » = écoute, et assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Tie, na tena ase.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"God\" in Twi?",
        "questionFr": "Comment dit-on « Dieu » en twi ?",
        "correctAnswer": "Nyame",
        "options": [
          "Nyame",
          "Obi nkyerɛ abɔfra Nyame",
          "Gye Nyame",
          "Kyerɛ"
        ],
        "explain": "\"Nyame\" = God.",
        "explainFr": "« Nyame » = Dieu."
      },
      {
        "id": "tw-k2c5-q13",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"Wo werɛ fii wo kɛntɛn! Fa!\"",
        "questionFr": "Fais ce que dit Ama : « Wo werɛ fii wo kɛntɛn! Fa! »",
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
        "explain": "You forgot your basket: sankofa, go back and take it!",
        "explainFr": "Tu as oublié ton panier : sankofa, va le chercher !",
        "act": {
          "scene": "obi",
          "line": "Wo werɛ fii wo kɛntɛn! Fa!",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k2c5-q14",
        "type": "multiple-choice",
        "question": "What does \"Tikoro\" mean?",
        "questionFr": "Que veut dire « Tikoro » ?",
        "correctAnswer": "One head",
        "options": [
          "Proverb",
          "One head",
          "Wisdom",
          "Council, meeting"
        ],
        "correctAnswerFr": "Une seule tête",
        "optionsFr": [
          "Proverbe",
          "Une seule tête",
          "Sagesse",
          "Conseil, réunion"
        ],
        "explain": "\"Tikoro\" = One head.",
        "explainFr": "« Tikoro » = Une seule tête."
      },
      {
        "id": "tw-k2c5-q15",
        "type": "multiple-choice",
        "question": "\"Me werɛ afi.\" What happened?",
        "questionFr": "« Me werɛ afi. » Que s'est-il passé ?",
        "correctAnswer": "I forgot",
        "options": [
          "I forgot",
          "I am hungry",
          "I am tired",
          "I understand"
        ],
        "correctAnswerFr": "J'ai oublié",
        "optionsFr": [
          "J'ai oublié",
          "J'ai faim",
          "Je suis fatigué",
          "Je comprends"
        ],
        "explain": "\"Werɛ fi\" = forget: \"me werɛ afi\" = I have forgotten.",
        "explainFr": "« Werɛ fi » = oublier : « me werɛ afi » = j'ai oublié."
      },
      {
        "id": "tw-k2c5-q16",
        "type": "multiple-choice",
        "question": "What does \"Dua koro gye mframa a, ebu\" mean?",
        "questionFr": "Que veut dire « Dua koro gye mframa a, ebu » ?",
        "correctAnswer": "A lone tree in the wind breaks",
        "options": [
          "A lone tree in the wind breaks",
          "A child may crack a snail",
          "Snail",
          "One, alone"
        ],
        "correctAnswerFr": "Un arbre seul dans le vent se brise",
        "optionsFr": [
          "Un arbre seul dans le vent se brise",
          "Un enfant peut casser un escargot",
          "Escargot",
          "Un seul"
        ],
        "explain": "Together we are strong; alone we break.",
        "explainFr": "Ensemble on est fort ; seul on se brise."
      },
      {
        "id": "tw-k2c5-q17",
        "type": "multiple-choice",
        "question": "What does \"Obi nkyerɛ abɔfra Nyame\" mean?",
        "questionFr": "Que veut dire « Obi nkyerɛ abɔfra Nyame » ?",
        "correctAnswer": "Nobody shows a child God",
        "options": [
          "Someone",
          "God",
          "Except God",
          "Nobody shows a child God"
        ],
        "correctAnswerFr": "Personne ne montre Dieu à un enfant",
        "optionsFr": [
          "Quelqu'un",
          "Dieu",
          "Sauf Dieu",
          "Personne ne montre Dieu à un enfant"
        ],
        "explain": "\"Obi nkyerɛ abɔfra Nyame\" = nobody shows a child God: some things everyone knows without being taught.",
        "explainFr": "« Obi nkyerɛ abɔfra Nyame » = personne ne montre Dieu à un enfant : certaines choses se savent sans les apprendre."
      },
      {
        "id": "tw-k2c5-q18",
        "type": "multiple-choice",
        "question": "What is \"tete\"?",
        "questionFr": "Qu'est-ce que « tete » ?",
        "correctAnswer": "The old days",
        "options": [
          "The old days",
          "The future",
          "Today",
          "Tomorrow"
        ],
        "correctAnswerFr": "L'ancien temps",
        "optionsFr": [
          "L'ancien temps",
          "L'avenir",
          "Aujourd'hui",
          "Demain"
        ]
      },
      {
        "id": "tw-k2c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Wind\" in Twi?",
        "questionFr": "Comment dit-on « Vent » en twi ?",
        "correctAnswer": "Mframa",
        "options": [
          "Dua",
          "Koro",
          "Mframa",
          "Dua koro gye mframa a, ebu"
        ],
        "explain": "\"Mframa\" = Wind.",
        "explainFr": "« Mframa » = Vent."
      },
      {
        "id": "tw-k2c5-q20",
        "type": "multiple-choice",
        "question": "What does \"Sankofa\" mean?",
        "questionFr": "Que veut dire « Sankofa » ?",
        "correctAnswer": "Go back and fetch it",
        "options": [
          "Forget",
          "Back, behind",
          "Go back and fetch it",
          "The old days"
        ],
        "correctAnswerFr": "Retourne le chercher",
        "optionsFr": [
          "Oublier",
          "Derrière",
          "Retourne le chercher",
          "L'ancien temps"
        ],
        "explain": "\"Sankofa\" = san (return) + kɔ (go) + fa (take): learn from the past.",
        "explainFr": "« Sankofa » = san (revenir) + kɔ (aller) + fa (prendre) : apprendre du passé."
      }
    ]
  },
  {
    "id": "tw-k2c-6",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "An evening of proverbs",
    "titleFr": "Une soirée de proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2c6-q1",
        "type": "multiple-choice",
        "question": "Evening at the palace. Nana says \"Tie mmɛ yi.\" What will happen?",
        "questionFr": "Le soir au palais. Nana dit « Tie mmɛ yi. » Que va-t-il se passer ?",
        "correctAnswer": "He will tell proverbs",
        "options": [
          "He will tell proverbs",
          "He will sleep",
          "He will cook",
          "He will leave"
        ],
        "correctAnswerFr": "Il va dire des proverbes",
        "optionsFr": [
          "Il va dire des proverbes",
          "Il va dormir",
          "Il va cuisiner",
          "Il va partir"
        ],
        "talk": {
          "who": "elder",
          "line": "Tie mmɛ yi, me ba."
        }
      },
      {
        "id": "tw-k2c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"God\" in Twi?",
        "questionFr": "Comment dit-on « Dieu » en twi ?",
        "correctAnswer": "Nyame",
        "options": [
          "Nyame",
          "Obi nkyerɛ abɔfra Nyame",
          "Gye Nyame",
          "Kyerɛ"
        ],
        "explain": "\"Nyame\" = God.",
        "explainFr": "« Nyame » = Dieu."
      },
      {
        "id": "tw-k2c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Abɔfra bɔ nwa\" mean?",
        "questionFr": "Que veut dire « Abɔfra bɔ nwa » ?",
        "correctAnswer": "A child may crack a snail",
        "options": [
          "Tree",
          "One, alone",
          "Wind",
          "A child may crack a snail"
        ],
        "correctAnswerFr": "Un enfant peut casser un escargot",
        "optionsFr": [
          "Arbre",
          "Un seul",
          "Vent",
          "Un enfant peut casser un escargot"
        ],
        "explain": "The full proverb: \"Abɔfra bɔ nwa na ɔmmɔ akyekyedeɛ\" = a child may crack a snail, but not a tortoise: know what fits your age.",
        "explainFr": "Le proverbe : « un enfant peut casser un escargot, mais pas une tortue » : fais ce qui convient à ton âge."
      },
      {
        "id": "tw-k2c6-q4",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Tena ase, na tie.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Tena ase, na tie. »",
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
        "explainFr": "Assieds-toi et écoute.",
        "act": {
          "scene": "obi",
          "line": "Tena ase, na tie.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2c6-q5",
        "type": "multiple-choice",
        "question": "You see a symbol on cloth and on the palace wall: \"Gye Nyame\". What is it?",
        "questionFr": "Tu vois un symbole sur un tissu et sur le mur du palais : « Gye Nyame ». Qu'est-ce ?",
        "correctAnswer": "An adinkra symbol: except God",
        "options": [
          "An adinkra symbol: except God",
          "A price tag",
          "A road sign",
          "A shop name"
        ],
        "correctAnswerFr": "Un symbole adinkra : sauf Dieu",
        "optionsFr": [
          "Un symbole adinkra : sauf Dieu",
          "Une étiquette de prix",
          "Un panneau routier",
          "Un nom de boutique"
        ]
      },
      {
        "id": "tw-k2c6-q6",
        "type": "type-answer",
        "question": "Type \"Back, behind\" in Twi",
        "questionFr": "Écris « Derrière » en twi",
        "correctAnswer": "Akyi",
        "explain": "\"Akyi\" = Back, behind.",
        "explainFr": "« Akyi » = Derrière."
      },
      {
        "id": "tw-k2c6-q7",
        "type": "multiple-choice",
        "question": "Three friends decide where to go together. Which proverb fits?",
        "questionFr": "Trois amis décident ensemble où aller. Quel proverbe convient ?",
        "correctAnswer": "Tikoro nkɔ agyina",
        "options": [
          "Tikoro nkɔ agyina",
          "Sankofa",
          "Gye Nyame",
          "Abɔfra bɔ nwa"
        ]
      },
      {
        "id": "tw-k2c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"The old days\" in Twi?",
        "questionFr": "Comment dit-on « L'ancien temps » en twi ?",
        "correctAnswer": "Tete",
        "options": [
          "Akyi",
          "Werɛ fi",
          "Daakye",
          "Tete"
        ],
        "explain": "\"Tete\" = The old days.",
        "explainFr": "« Tete » = L'ancien temps."
      },
      {
        "id": "tw-k2c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Nobody shows a child God\" in Twi?",
        "questionFr": "Comment dit-on « Personne ne montre Dieu à un enfant » en twi ?",
        "correctAnswer": "Obi nkyerɛ abɔfra Nyame",
        "options": [
          "Nyame",
          "Gye Nyame",
          "Obi",
          "Obi nkyerɛ abɔfra Nyame"
        ],
        "explain": "\"Obi nkyerɛ abɔfra Nyame\" = nobody shows a child God: some things everyone knows without being taught.",
        "explainFr": "« Obi nkyerɛ abɔfra Nyame » = personne ne montre Dieu à un enfant : certaines choses se savent sans les apprendre."
      },
      {
        "id": "tw-k2c6-q10",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Fa nsuo bra.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Fa nsuo bra. »",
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
        "explain": "Talking makes the elder thirsty.",
        "explainFr": "Parler donne soif à l'ancien.",
        "act": {
          "scene": "obi",
          "line": "Fa nsuo bra.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2c6-q11",
        "type": "multiple-choice",
        "question": "What is \"tete\"?",
        "questionFr": "Qu'est-ce que « tete » ?",
        "correctAnswer": "The old days",
        "options": [
          "The old days",
          "The future",
          "Today",
          "Tomorrow"
        ],
        "correctAnswerFr": "L'ancien temps",
        "optionsFr": [
          "L'ancien temps",
          "L'avenir",
          "Aujourd'hui",
          "Demain"
        ]
      },
      {
        "id": "tw-k2c6-q12",
        "type": "type-answer",
        "question": "Type \"Someone\" in Twi",
        "questionFr": "Écris « Quelqu'un » en twi",
        "correctAnswer": "Obi",
        "explain": "\"Obi\" = Someone.",
        "explainFr": "« Obi » = Quelqu'un."
      },
      {
        "id": "tw-k2c6-q13",
        "type": "multiple-choice",
        "question": "You forgot a word and ask Ama again. Which word fits?",
        "questionFr": "Tu as oublié un mot et tu redemandes à Ama. Quel mot convient ?",
        "correctAnswer": "Sankofa",
        "options": [
          "Sankofa",
          "Tikoro",
          "Mframa",
          "Nwa"
        ]
      },
      {
        "id": "tw-k2c6-q14",
        "type": "multiple-choice",
        "question": "Kwabena asks his friends before buying a goat. Which proverb fits?",
        "questionFr": "Kwabena demande à ses amis avant d'acheter une chèvre. Quel proverbe convient ?",
        "correctAnswer": "Tikoro nkɔ agyina",
        "options": [
          "Tikoro nkɔ agyina",
          "Nsuo rebɛtɔ",
          "Ɛkɔm de me",
          "Da yie"
        ]
      },
      {
        "id": "tw-k2c6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Someone\" in Twi?",
        "questionFr": "Comment dit-on « Quelqu'un » en twi ?",
        "correctAnswer": "Obi",
        "options": [
          "Nyame",
          "Obi",
          "Obi nkyerɛ abɔfra Nyame",
          "Gye Nyame"
        ],
        "explain": "\"Obi\" = Someone.",
        "explainFr": "« Obi » = Quelqu'un."
      },
      {
        "id": "tw-k2c6-q16",
        "type": "multiple-choice",
        "question": "The whole village helps to build a house. Which proverb fits?",
        "questionFr": "Tout le village aide à construire une maison. Quel proverbe convient ?",
        "correctAnswer": "Dua koro gye mframa a, ebu",
        "options": [
          "Dua koro gye mframa a, ebu",
          "Obi nkyerɛ abɔfra Nyame",
          "Ɛkɔm de me",
          "Nsuo rebɛtɔ"
        ]
      },
      {
        "id": "tw-k2c6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Bird\" in Twi?",
        "questionFr": "Comment dit-on « Oiseau » en twi ?",
        "correctAnswer": "Anomaa",
        "options": [
          "Werɛ fi",
          "Tete",
          "Anomaa",
          "Sankofa"
        ],
        "explain": "\"Anomaa\" = Bird.",
        "explainFr": "« Anomaa » = Oiseau."
      },
      {
        "id": "tw-k2c6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Except God\" in Twi?",
        "questionFr": "Comment dit-on « Sauf Dieu » en twi ?",
        "correctAnswer": "Gye Nyame",
        "options": [
          "Gye Nyame",
          "Kyerɛ",
          "Obi",
          "Obi nkyerɛ abɔfra Nyame"
        ],
        "explain": "\"Gye Nyame\" = except God: the best-known adinkra symbol.",
        "explainFr": "« Gye Nyame » = sauf Dieu : le symbole adinkra le plus connu."
      },
      {
        "id": "tw-k2c6-q19",
        "type": "multiple-choice",
        "question": "What does \"Akyekyedeɛ\" mean?",
        "questionFr": "Que veut dire « Akyekyedeɛ » ?",
        "correctAnswer": "Tortoise",
        "options": [
          "Snail",
          "Tree",
          "A child may crack a snail",
          "Tortoise"
        ],
        "correctAnswerFr": "Tortue",
        "optionsFr": [
          "Escargot",
          "Arbre",
          "Un enfant peut casser un escargot",
          "Tortue"
        ],
        "explain": "\"Akyekyedeɛ\" = Tortoise.",
        "explainFr": "« Akyekyedeɛ » = Tortue."
      },
      {
        "id": "tw-k2c6-q20",
        "type": "multiple-choice",
        "question": "Which word means \"tortoise\"?",
        "questionFr": "Quel mot veut dire « tortue » ?",
        "correctAnswer": "Akyekyedeɛ",
        "options": [
          "Akyekyedeɛ",
          "Nwa",
          "Anomaa",
          "Dua"
        ]
      }
    ]
  },
  {
    "id": "tw-k2c-7",
    "stageId": "twi-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The proverb test",
    "titleFr": "L'épreuve des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k2c7-q1",
        "type": "multiple-choice",
        "question": "The proverb test. Nana: \"Tikoro...\" Finish it.",
        "questionFr": "L'épreuve des proverbes. Nana : « Tikoro... » Termine-le.",
        "correctAnswer": "Tikoro nkɔ agyina",
        "options": [
          "Tikoro nkɔ agyina",
          "Tikoro gye Nyame",
          "Tikoro nkyerɛ abɔfra",
          "Tikoro bɔ nwa"
        ],
        "talk": {
          "who": "elder",
          "line": "Tikoro..."
        }
      },
      {
        "id": "tw-k2c7-m1",
        "type": "multiple-choice",
        "question": "Kwabena asks his friends before buying a goat. Which proverb fits?",
        "questionFr": "Kwabena demande à ses amis avant d'acheter une chèvre. Quel proverbe convient ?",
        "correctAnswer": "Tikoro nkɔ agyina",
        "options": [
          "Tikoro nkɔ agyina",
          "Nsuo rebɛtɔ",
          "Ɛkɔm de me",
          "Da yie"
        ]
      },
      {
        "id": "tw-k2c7-m2",
        "type": "multiple-choice",
        "question": "In \"abɔfra\", what does the word mean?",
        "questionFr": "Dans « abɔfra », que veut dire le mot ?",
        "correctAnswer": "Child",
        "options": [
          "Child",
          "God",
          "Someone",
          "Show"
        ],
        "correctAnswerFr": "Enfant",
        "optionsFr": [
          "Enfant",
          "Dieu",
          "Quelqu'un",
          "Montrer"
        ]
      },
      {
        "id": "tw-k2c7-m3",
        "type": "multiple-choice",
        "question": "What does \"Ɛbɛ\" mean?",
        "questionFr": "Que veut dire « Ɛbɛ » ?",
        "correctAnswer": "Proverb",
        "options": [
          "Council, meeting",
          "Proverb",
          "One head",
          "Meaning"
        ],
        "correctAnswerFr": "Proverbe",
        "optionsFr": [
          "Conseil, réunion",
          "Proverbe",
          "Une seule tête",
          "Sens"
        ],
        "explain": "\"Ɛbɛ\" = a proverb (many: mmɛ); \"mmebusɛm\" = proverb talk.",
        "explainFr": "« Ɛbɛ » = un proverbe (plusieurs : mmɛ)."
      },
      {
        "id": "tw-k2c7-m4",
        "type": "multiple-choice",
        "question": "What does \"Aseɛ\" mean?",
        "questionFr": "Que veut dire « Aseɛ » ?",
        "correctAnswer": "Meaning",
        "options": [
          "Wisdom",
          "Council, meeting",
          "Meaning",
          "Listen"
        ],
        "correctAnswerFr": "Sens",
        "optionsFr": [
          "Sagesse",
          "Conseil, réunion",
          "Sens",
          "Écoute"
        ],
        "explain": "\"Aseɛ\" = Meaning.",
        "explainFr": "« Aseɛ » = Sens."
      },
      {
        "id": "tw-k2c7-m5",
        "type": "multiple-choice",
        "question": "What does \"Daakye\" mean?",
        "questionFr": "Que veut dire « Daakye » ?",
        "correctAnswer": "The future",
        "options": [
          "Back, behind",
          "The old days",
          "Bird",
          "The future"
        ],
        "correctAnswerFr": "L'avenir",
        "optionsFr": [
          "Derrière",
          "L'ancien temps",
          "Oiseau",
          "L'avenir"
        ],
        "explain": "\"Daakye\" = The future.",
        "explainFr": "« Daakye » = L'avenir."
      },
      {
        "id": "tw-k2c7-m6",
        "type": "multiple-choice",
        "question": "What does \"Dua\" mean?",
        "questionFr": "Que veut dire « Dua » ?",
        "correctAnswer": "Tree",
        "options": [
          "Tree",
          "Wind",
          "Tortoise",
          "A child may crack a snail"
        ],
        "correctAnswerFr": "Arbre",
        "optionsFr": [
          "Arbre",
          "Vent",
          "Tortue",
          "Un enfant peut casser un escargot"
        ],
        "explain": "\"Dua\" = Tree.",
        "explainFr": "« Dua » = Arbre."
      },
      {
        "id": "tw-k2c7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Tortoise\" in Twi?",
        "questionFr": "Comment dit-on « Tortue » en twi ?",
        "correctAnswer": "Akyekyedeɛ",
        "options": [
          "Koro",
          "Akyekyedeɛ",
          "Abɔfra bɔ nwa",
          "Dua koro gye mframa a, ebu"
        ],
        "explain": "\"Akyekyedeɛ\" = Tortoise.",
        "explainFr": "« Akyekyedeɛ » = Tortue."
      },
      {
        "id": "tw-k2c7-m8",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Fa nsuo bra.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Fa nsuo bra. »",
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
        "explain": "Talking makes the elder thirsty.",
        "explainFr": "Parler donne soif à l'ancien.",
        "act": {
          "scene": "obi",
          "line": "Fa nsuo bra.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2c7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Bird\" in Twi?",
        "questionFr": "Comment dit-on « Oiseau » en twi ?",
        "correctAnswer": "Anomaa",
        "options": [
          "Werɛ fi",
          "Tete",
          "Anomaa",
          "Sankofa"
        ],
        "explain": "\"Anomaa\" = Bird.",
        "explainFr": "« Anomaa » = Oiseau."
      },
      {
        "id": "tw-k2c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Except God\" in Twi?",
        "questionFr": "Comment dit-on « Sauf Dieu » en twi ?",
        "correctAnswer": "Gye Nyame",
        "options": [
          "Gye Nyame",
          "Kyerɛ",
          "Obi",
          "Obi nkyerɛ abɔfra Nyame"
        ],
        "explain": "\"Gye Nyame\" = except God: the best-known adinkra symbol.",
        "explainFr": "« Gye Nyame » = sauf Dieu : le symbole adinkra le plus connu."
      },
      {
        "id": "tw-k2c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Gye Nyame\" mean?",
        "questionFr": "Que veut dire « Gye Nyame » ?",
        "correctAnswer": "Except God",
        "options": [
          "God",
          "Nobody shows a child God",
          "Child",
          "Except God"
        ],
        "correctAnswerFr": "Sauf Dieu",
        "optionsFr": [
          "Dieu",
          "Personne ne montre Dieu à un enfant",
          "Enfant",
          "Sauf Dieu"
        ],
        "explain": "\"Gye Nyame\" = except God: the best-known adinkra symbol.",
        "explainFr": "« Gye Nyame » = sauf Dieu : le symbole adinkra le plus connu."
      },
      {
        "id": "tw-k2c7-m12",
        "type": "multiple-choice",
        "question": "Which word means \"tortoise\"?",
        "questionFr": "Quel mot veut dire « tortue » ?",
        "correctAnswer": "Akyekyedeɛ",
        "options": [
          "Akyekyedeɛ",
          "Nwa",
          "Anomaa",
          "Dua"
        ]
      },
      {
        "id": "tw-k2c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"The old days\" in Twi?",
        "questionFr": "Comment dit-on « L'ancien temps » en twi ?",
        "correctAnswer": "Tete",
        "options": [
          "Akyi",
          "Werɛ fi",
          "Daakye",
          "Tete"
        ],
        "explain": "\"Tete\" = The old days.",
        "explainFr": "« Tete » = L'ancien temps."
      },
      {
        "id": "tw-k2c7-m14",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"Tena ase, na tie.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « Tena ase, na tie. »",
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
        "explainFr": "Assieds-toi et écoute.",
        "act": {
          "scene": "obi",
          "line": "Tena ase, na tie.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k2c7-m15",
        "type": "multiple-choice",
        "question": "What is \"tete\"?",
        "questionFr": "Qu'est-ce que « tete » ?",
        "correctAnswer": "The old days",
        "options": [
          "The old days",
          "The future",
          "Today",
          "Tomorrow"
        ],
        "correctAnswerFr": "L'ancien temps",
        "optionsFr": [
          "L'ancien temps",
          "L'avenir",
          "Aujourd'hui",
          "Demain"
        ]
      },
      {
        "id": "tw-k2c7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Twi?",
        "questionFr": "Comment dit-on « Sagesse » en twi ?",
        "correctAnswer": "Nyansa",
        "options": [
          "Nyansa",
          "Agyina",
          "Aseɛ",
          "Tikoro"
        ],
        "explain": "\"Nyansa\" = Wisdom.",
        "explainFr": "« Nyansa » = Sagesse."
      },
      {
        "id": "tw-k2c7-m17",
        "type": "multiple-choice",
        "question": "What does \"Nwa\" mean?",
        "questionFr": "Que veut dire « Nwa » ?",
        "correctAnswer": "Snail",
        "options": [
          "Tree",
          "A lone tree in the wind breaks",
          "Snail",
          "One, alone"
        ],
        "correctAnswerFr": "Escargot",
        "optionsFr": [
          "Arbre",
          "Un arbre seul dans le vent se brise",
          "Escargot",
          "Un seul"
        ],
        "explain": "\"Nwa\" = Snail.",
        "explainFr": "« Nwa » = Escargot."
      },
      {
        "id": "tw-k2c7-m18",
        "type": "type-answer",
        "question": "Type the adinkra words for \"except God\".",
        "questionFr": "Écris les mots adinkra pour « sauf Dieu ».",
        "correctAnswer": "Gye Nyame"
      },
      {
        "id": "tw-k2c7-q20",
        "type": "multiple-choice",
        "question": "Nana: \"Wowɔ nyansa!\" What does he say?",
        "questionFr": "Nana : « Wowɔ nyansa ! » Que dit-il ?",
        "correctAnswer": "You have wisdom!",
        "options": [
          "You have wisdom!",
          "You are late!",
          "You are a snail!",
          "You forgot!"
        ],
        "correctAnswerFr": "Tu as de la sagesse !",
        "optionsFr": [
          "Tu as de la sagesse !",
          "Tu es en retard !",
          "Tu es un escargot !",
          "Tu as oublié !"
        ],
        "explain": "\"Wowɔ\" = you have, \"nyansa\" = wisdom.",
        "explainFr": "« Wowɔ » = tu as, « nyansa » = sagesse.",
        "talk": {
          "who": "elder",
          "line": "Wowɔ nyansa, me ba!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-2
  // >>> stage-3 (art/lessons/twi_stage3.py)
  {
    "id": "tw-k3a-1",
    "stageId": "twi-stage-3",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Sukuu: at school",
    "titleFr": "Sukuu : à l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3a1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Mo nsɔre!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Mo nsɔre! »",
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
        "explain": "Class starts: \"Mo nsɔre!\" = stand up (all of you). Tap yourself.",
        "explainFr": "La classe commence : « Mo nsɔre ! » = levez-vous. Touche-toi.",
        "act": {
          "scene": "school",
          "line": "Mo nsɔre!"
        }
      },
      {
        "id": "tw-k3a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Okyerɛkyerɛfoɔ\" mean?",
        "questionFr": "Que veut dire « Okyerɛkyerɛfoɔ » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Book",
          "Chalk",
          "Student",
          "Teacher"
        ],
        "correctAnswerFr": "Enseignant(e)",
        "optionsFr": [
          "Livre",
          "Craie",
          "Élève",
          "Enseignant(e)"
        ],
        "explain": "\"Okyerɛkyerɛfoɔ\" = teacher: from kyerɛ = teach, show.",
        "explainFr": "« Okyerɛkyerɛfoɔ » = enseignant : de kyerɛ = enseigner."
      },
      {
        "id": "tw-k3a1-q3",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Maakye, Owura",
        "options": [
          "Maakye, Owura",
          "Da yie",
          "Nante yie",
          "Daabi"
        ],
        "explain": "\"Owura\" = sir (a man teacher), \"Awuraa\" = madam. The class says it together.",
        "explainFr": "« Owura » = monsieur (un enseignant), « Awuraa » = madame. Toute la classe le dit."
      },
      {
        "id": "tw-k3a1-q4",
        "type": "multiple-choice",
        "question": "What does \"Sukuuni\" mean?",
        "questionFr": "Que veut dire « Sukuuni » ?",
        "correctAnswer": "Student",
        "options": [
          "Student",
          "Teacher",
          "Board",
          "Book"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Élève",
          "Enseignant(e)",
          "Tableau",
          "Livre"
        ],
        "explain": "\"Sukuuni\" = Student.",
        "explainFr": "« Sukuuni » = Élève."
      },
      {
        "id": "tw-k3a1-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Montena ase.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Montena ase. »",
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
        "explain": "\"Montena ase\" = sit down (all of you). Tap your bench.",
        "explainFr": "« Montena ase » = asseyez-vous. Touche ton banc.",
        "act": {
          "scene": "school",
          "line": "Montena ase.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "tw-k3a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Kotokuo\" mean?",
        "questionFr": "Que veut dire « Kotokuo » ?",
        "correctAnswer": "Bag",
        "options": [
          "Teacher",
          "Chalk",
          "Student",
          "Bag"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Enseignant(e)",
          "Craie",
          "Élève",
          "Sac"
        ],
        "explain": "\"Kotokuo\" = Bag.",
        "explainFr": "« Kotokuo » = Sac."
      },
      {
        "id": "tw-k3a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Bɔɔd\" mean?",
        "questionFr": "Que veut dire « Bɔɔd » ?",
        "correctAnswer": "Board",
        "options": [
          "Board",
          "Book",
          "Chalk",
          "Bag"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "Tableau",
          "Livre",
          "Craie",
          "Sac"
        ],
        "explain": "\"Bɔɔd\" = Board.",
        "explainFr": "« Bɔɔd » = Tableau."
      },
      {
        "id": "tw-k3a1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fa wo kotokuo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fa wo kotokuo. »",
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
        "explain": "\"Fa\" = take, \"wo kotokuo\" = your bag.",
        "explainFr": "« Fa » = prends, « wo kotokuo » = ton sac.",
        "act": {
          "scene": "school",
          "line": "Fa wo kotokuo."
        }
      },
      {
        "id": "tw-k3a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Nwoma\" mean?",
        "questionFr": "Que veut dire « Nwoma » ?",
        "correctAnswer": "Book",
        "options": [
          "Student",
          "Teacher",
          "Book",
          "Board"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Élève",
          "Enseignant(e)",
          "Livre",
          "Tableau"
        ],
        "explain": "\"Nwoma\" = Book.",
        "explainFr": "« Nwoma » = Livre."
      },
      {
        "id": "tw-k3a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Hyire\" mean?",
        "questionFr": "Que veut dire « Hyire » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Bag",
          "Classroom",
          "Teacher",
          "Chalk"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Sac",
          "Salle de classe",
          "Enseignant(e)",
          "Craie"
        ],
        "explain": "\"Hyire\" = white clay, chalk.",
        "explainFr": "« Hyire » = argile blanche, craie."
      },
      {
        "id": "tw-k3a1-q11",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kyerɛ bɔɔd no.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kyerɛ bɔɔd no. »",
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
        "explain": "\"Kyerɛ\" = point at, show.",
        "explainFr": "« Kyerɛ » = montre.",
        "act": {
          "scene": "school",
          "line": "Kyerɛ bɔɔd no."
        }
      },
      {
        "id": "tw-k3a1-q12",
        "type": "multiple-choice",
        "question": "What does \"Adesuadan\" mean?",
        "questionFr": "Que veut dire « Adesuadan » ?",
        "correctAnswer": "Classroom",
        "options": [
          "Chalk",
          "Classroom",
          "Bag",
          "Teacher"
        ],
        "correctAnswerFr": "Salle de classe",
        "optionsFr": [
          "Craie",
          "Salle de classe",
          "Sac",
          "Enseignant(e)"
        ],
        "explain": "\"Adesua\" = learning, \"dan\" = room.",
        "explainFr": "« Adesua » = apprentissage, « dan » = salle."
      },
      {
        "id": "tw-k3a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Twi?",
        "questionFr": "Comment dit-on « Élève » en twi ?",
        "correctAnswer": "Sukuuni",
        "options": [
          "Bɔɔd",
          "Sukuuni",
          "Okyerɛkyerɛfoɔ",
          "Hyire"
        ],
        "explain": "\"Sukuuni\" = Student.",
        "explainFr": "« Sukuuni » = Élève."
      },
      {
        "id": "tw-k3a1-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Popa bɔɔd no.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Popa bɔɔd no. »",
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
        "explain": "\"Popa\" = wipe. Fetch the duster from the table.",
        "explainFr": "« Popa » = efface. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Popa bɔɔd no."
        }
      },
      {
        "id": "tw-k3a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Board\" in Twi?",
        "questionFr": "Comment dit-on « Tableau » en twi ?",
        "correctAnswer": "Bɔɔd",
        "options": [
          "Okyerɛkyerɛfoɔ",
          "Bɔɔd",
          "Hyire",
          "Nwoma"
        ],
        "explain": "\"Bɔɔd\" = Board.",
        "explainFr": "« Bɔɔd » = Tableau."
      },
      {
        "id": "tw-k3a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Twi?",
        "questionFr": "Comment dit-on « Sac » en twi ?",
        "correctAnswer": "Kotokuo",
        "options": [
          "Sukuuni",
          "Kotokuo",
          "Okyerɛkyerɛfoɔ",
          "Nwoma"
        ],
        "explain": "\"Kotokuo\" = Bag.",
        "explainFr": "« Kotokuo » = Sac."
      },
      {
        "id": "tw-k3a1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kyerɛw wo din wɔ bɔɔd no so.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kyerɛw wo din wɔ bɔɔd no so. »",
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
        "explain": "\"Kyerɛw\" = write, \"wo din\" = your name, \"wɔ bɔɔd no so\" = on the board.",
        "explainFr": "« Kyerɛw » = écris, « wo din » = ton nom, « wɔ bɔɔd no so » = au tableau.",
        "act": {
          "scene": "school",
          "line": "Kyerɛw wo din wɔ bɔɔd no so.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "tw-k3a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Twi?",
        "questionFr": "Comment dit-on « Enseignant(e) » en twi ?",
        "correctAnswer": "Okyerɛkyerɛfoɔ",
        "options": [
          "Nwoma",
          "Bɔɔd",
          "Okyerɛkyerɛfoɔ",
          "Adesuadan"
        ],
        "explain": "\"Okyerɛkyerɛfoɔ\" = teacher: from kyerɛ = teach, show.",
        "explainFr": "« Okyerɛkyerɛfoɔ » = enseignant : de kyerɛ = enseigner."
      },
      {
        "id": "tw-k3a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Twi?",
        "questionFr": "Comment dit-on « Livre » en twi ?",
        "correctAnswer": "Nwoma",
        "options": [
          "Okyerɛkyerɛfoɔ",
          "Sukuuni",
          "Nwoma",
          "Hyire"
        ],
        "explain": "\"Nwoma\" = Book.",
        "explainFr": "« Nwoma » = Livre."
      },
      {
        "id": "tw-k3a1-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bue wo nwoma.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bue wo nwoma. »",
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
        "explain": "\"Bue\" = open (like the door at home).",
        "explainFr": "« Bue » = ouvre (comme la porte à la maison).",
        "act": {
          "scene": "school",
          "line": "Bue wo nwoma."
        }
      }
    ]
  },
  {
    "id": "tw-k3a-2",
    "stageId": "twi-stage-3",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ama's food stall",
    "titleFr": "L'étal d'Ama",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3a2-q1",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Mepa wo kyɛw, ma me aburoo.\"",
        "questionFr": "Fais ce que demande Ama : « Mepa wo kyɛw, ma me aburoo. »",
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
        "explain": "\"Ma me aburoo\" = give me corn.",
        "explainFr": "« Ma me aburoo » = donne-moi du maïs.",
        "act": {
          "scene": "food",
          "line": "Mepa wo kyɛw, ma me aburoo.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Aburoo\" mean?",
        "questionFr": "Que veut dire « Aburoo » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Market, stall",
          "How much is it?",
          "Money",
          "Corn, maize"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Marché, étal",
          "Combien ça coûte ?",
          "Argent",
          "Maïs"
        ],
        "explain": "\"Aburoo\" = maize: roasted corn with coconut is a street snack.",
        "explainFr": "« Aburoo » = maïs : grillé avec de la noix de coco, c'est un en-cas."
      },
      {
        "id": "tw-k3a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Mako\" mean?",
        "questionFr": "Que veut dire « Mako » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Money",
          "Plantain",
          "Corn, maize",
          "Pepper"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Argent",
          "Banane plantain",
          "Maïs",
          "Piment"
        ],
        "explain": "\"Mako\" = Pepper.",
        "explainFr": "« Mako » = Piment."
      },
      {
        "id": "tw-k3a2-q4",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Ma me mako.\"",
        "questionFr": "Fais ce que demande Kwabena : « Ma me mako. »",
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
        "explain": "\"Mako\" = pepper.",
        "explainFr": "« Mako » = piment.",
        "act": {
          "scene": "food",
          "line": "Ma me mako.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k3a2-q5",
        "type": "multiple-choice",
        "question": "What does \"Brɔdeɛ\" mean?",
        "questionFr": "Que veut dire « Brɔdeɛ » ?",
        "correctAnswer": "Plantain",
        "options": [
          "Pepper",
          "Food",
          "Market, stall",
          "Plantain"
        ],
        "correctAnswerFr": "Banane plantain",
        "optionsFr": [
          "Piment",
          "Nourriture",
          "Marché, étal",
          "Banane plantain"
        ],
        "explain": "\"Brɔdeɛ\" = Plantain.",
        "explainFr": "« Brɔdeɛ » = Banane plantain."
      },
      {
        "id": "tw-k3a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Sika\" mean?",
        "questionFr": "Que veut dire « Sika » ?",
        "correctAnswer": "Money",
        "options": [
          "Plantain",
          "Food",
          "Pepper",
          "Money"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Banane plantain",
          "Nourriture",
          "Piment",
          "Argent"
        ],
        "explain": "\"Sika\" = money, and gold.",
        "explainFr": "« Sika » = argent, et or."
      },
      {
        "id": "tw-k3a2-q7",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Mepɛ brɔdeɛ, mepa wo kyɛw.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Mepɛ brɔdeɛ, mepa wo kyɛw. »",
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
        "explain": "\"Mepɛ\" = I want, \"brɔdeɛ\" = plantain.",
        "explainFr": "« Mepɛ » = je veux, « brɔdeɛ » = plantain.",
        "act": {
          "scene": "food",
          "line": "Mepɛ brɔdeɛ, mepa wo kyɛw.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k3a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Aduane\" mean?",
        "questionFr": "Que veut dire « Aduane » ?",
        "correctAnswer": "Food",
        "options": [
          "Food",
          "How much is it?",
          "Market, stall",
          "Money"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Nourriture",
          "Combien ça coûte ?",
          "Marché, étal",
          "Argent"
        ],
        "explain": "\"Aduane\" = Food.",
        "explainFr": "« Aduane » = Nourriture."
      },
      {
        "id": "tw-k3a2-q9",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ sɛn?\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ sɛn? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Money",
          "How much is it?",
          "Food",
          "Pepper"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Argent",
          "Combien ça coûte ?",
          "Nourriture",
          "Piment"
        ],
        "explain": "\"Ɛyɛ sɛn?\" = How much is it?",
        "explainFr": "« Ɛyɛ sɛn? » = Combien ça coûte ?"
      },
      {
        "id": "tw-k3a2-q10",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Gye sika no.\"",
        "questionFr": "Fais ce que demande Ama : « Gye sika no. »",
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
        "explain": "\"Gye sika no\" = take the money.",
        "explainFr": "« Gye sika no » = prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Gye sika no.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "tw-k3a2-q11",
        "type": "multiple-choice",
        "question": "What does \"Dwa\" mean?",
        "questionFr": "Que veut dire « Dwa » ?",
        "correctAnswer": "Market, stall",
        "options": [
          "Food",
          "Pepper",
          "Corn, maize",
          "Market, stall"
        ],
        "correctAnswerFr": "Marché, étal",
        "optionsFr": [
          "Nourriture",
          "Piment",
          "Maïs",
          "Marché, étal"
        ],
        "explain": "\"Dwa\" = Market, stall.",
        "explainFr": "« Dwa » = Marché, étal."
      },
      {
        "id": "tw-k3a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Twi?",
        "questionFr": "Comment dit-on « Maïs » en twi ?",
        "correctAnswer": "Aburoo",
        "options": [
          "Aburoo",
          "Mako",
          "Brɔdeɛ",
          "Sika"
        ],
        "explain": "\"Aburoo\" = maize: roasted corn with coconut is a street snack.",
        "explainFr": "« Aburoo » = maïs : grillé avec de la noix de coco, c'est un en-cas."
      },
      {
        "id": "tw-k3a2-q13",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Ma me bayerɛ, me ba.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Ma me bayerɛ, me ba. »",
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
        "explain": "\"Bayerɛ\" = yam (the big root on the stall).",
        "explainFr": "« Bayerɛ » = igname.",
        "act": {
          "scene": "food",
          "line": "Ma me bayerɛ, me ba.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k3a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Plantain\" in Twi?",
        "questionFr": "Comment dit-on « Banane plantain » en twi ?",
        "correctAnswer": "Brɔdeɛ",
        "options": [
          "Aduane",
          "Dwa",
          "Brɔdeɛ",
          "Mako"
        ],
        "explain": "\"Brɔdeɛ\" = Plantain.",
        "explainFr": "« Brɔdeɛ » = Banane plantain."
      },
      {
        "id": "tw-k3a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Pepper\" in Twi?",
        "questionFr": "Comment dit-on « Piment » en twi ?",
        "correctAnswer": "Mako",
        "options": [
          "Brɔdeɛ",
          "Dwa",
          "Mako",
          "Ɛyɛ sɛn?"
        ],
        "explain": "\"Mako\" = Pepper.",
        "explainFr": "« Mako » = Piment."
      },
      {
        "id": "tw-k3a2-q16",
        "type": "multiple-choice",
        "question": "A customer asks \"Ɛyɛ sɛn?\" What does she want to know?",
        "questionFr": "Une cliente demande « Ɛyɛ sɛn ? » Que veut-elle savoir ?",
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
        "explain": "\"Ɛyɛ sɛn?\" = how much is it? The answer is in cedis: \"Sidi enum\" = five cedis.",
        "explainFr": "« Ɛyɛ sɛn ? » = combien ? On répond en cédis : « Sidi enum » = cinq cédis.",
        "talk": {
          "who": "ada",
          "line": "Ɛyɛ sɛn?",
          "reply": "Sidi enum!"
        }
      },
      {
        "id": "tw-k3a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Twi?",
        "questionFr": "Comment dit-on « Nourriture » en twi ?",
        "correctAnswer": "Aduane",
        "options": [
          "Mako",
          "Aduane",
          "Dwa",
          "Ɛyɛ sɛn?"
        ],
        "explain": "\"Aduane\" = Food.",
        "explainFr": "« Aduane » = Nourriture."
      },
      {
        "id": "tw-k3a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Twi?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en twi ?",
        "correctAnswer": "Ɛyɛ sɛn?",
        "options": [
          "Sika",
          "Ɛyɛ sɛn?",
          "Mako",
          "Brɔdeɛ"
        ],
        "explain": "\"Ɛyɛ sɛn?\" = How much is it?",
        "explainFr": "« Ɛyɛ sɛn? » = Combien ça coûte ?"
      },
      {
        "id": "tw-k3a2-q19",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Medaase! Gye sika no.\"",
        "questionFr": "Fais ce que demande Kwabena : « Medaase! Gye sika no. »",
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
          "line": "Medaase! Gye sika no.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "tw-k3a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Twi?",
        "questionFr": "Comment dit-on « Argent » en twi ?",
        "correctAnswer": "Sika",
        "options": [
          "Brɔdeɛ",
          "Sika",
          "Dwa",
          "Ɛyɛ sɛn?"
        ],
        "explain": "\"Sika\" = money, and gold.",
        "explainFr": "« Sika » = argent, et or."
      }
    ]
  },
  {
    "id": "tw-k3a-3",
    "stageId": "twi-stage-3",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Gyaade: in Maame's kitchen",
    "titleFr": "Gyaade : dans la cuisine de Maame",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3a3-q1",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa nnyina bra.\"",
        "questionFr": "Fais ce que demande Ama : « Fa nnyina bra. »",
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
        "explain": "\"Nnyina\" = firewood, for the fire.",
        "explainFr": "« Nnyina » = bois de chauffe, pour le feu.",
        "act": {
          "scene": "kitchen",
          "line": "Fa nnyina bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Nnyina\" mean?",
        "questionFr": "Que veut dire « Nnyina » ?",
        "correctAnswer": "Firewood",
        "options": [
          "Plate",
          "Fire",
          "Kitchen",
          "Firewood"
        ],
        "correctAnswerFr": "Bois de chauffe",
        "optionsFr": [
          "Assiette",
          "Feu",
          "Cuisine",
          "Bois de chauffe"
        ],
        "explain": "\"Nnyina\" = Firewood.",
        "explainFr": "« Nnyina » = Bois de chauffe."
      },
      {
        "id": "tw-k3a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Nkyene\" mean?",
        "questionFr": "Que veut dire « Nkyene » ?",
        "correctAnswer": "Salt",
        "options": [
          "Firewood",
          "Fire",
          "Salt",
          "Come and eat"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Bois de chauffe",
          "Feu",
          "Sel",
          "Viens manger"
        ],
        "explain": "\"Nkyene\" = Salt.",
        "explainFr": "« Nkyene » = Sel."
      },
      {
        "id": "tw-k3a3-q4",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa nkyene bra.\"",
        "questionFr": "Fais ce que demande Ama : « Fa nkyene bra. »",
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
        "explain": "\"Nkyene\" = salt.",
        "explainFr": "« Nkyene » = sel.",
        "act": {
          "scene": "kitchen",
          "line": "Fa nkyene bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Prɛte\" mean?",
        "questionFr": "Que veut dire « Prɛte » ?",
        "correctAnswer": "Plate",
        "options": [
          "Come and eat",
          "Kitchen",
          "The food is ready",
          "Plate"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Viens manger",
          "Cuisine",
          "Le repas est prêt",
          "Assiette"
        ],
        "explain": "\"Prɛte\" = Plate.",
        "explainFr": "« Prɛte » = Assiette."
      },
      {
        "id": "tw-k3a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Gyaade\" mean?",
        "questionFr": "Que veut dire « Gyaade » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Fire",
          "Kitchen",
          "Salt",
          "Come and eat"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Feu",
          "Cuisine",
          "Sel",
          "Viens manger"
        ],
        "explain": "\"Gya\" = fire, \"gyaade\" = the fire place, kitchen.",
        "explainFr": "« Gya » = feu, « gyaade » = la cuisine."
      },
      {
        "id": "tw-k3a3-q7",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa mako bra.\"",
        "questionFr": "Fais ce que demande Ama : « Fa mako bra. »",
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
        "explain": "\"Mako\" = pepper: for the soup.",
        "explainFr": "« Mako » = piment : pour la soupe.",
        "act": {
          "scene": "kitchen",
          "line": "Fa mako bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Gya\" mean?",
        "questionFr": "Que veut dire « Gya » ?",
        "correctAnswer": "Fire",
        "options": [
          "Firewood",
          "Plate",
          "The food is ready",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Bois de chauffe",
          "Assiette",
          "Le repas est prêt",
          "Feu"
        ],
        "explain": "\"Gya\" = Fire.",
        "explainFr": "« Gya » = Feu."
      },
      {
        "id": "tw-k3a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Aduane no ahyɛ\" mean?",
        "questionFr": "Que veut dire « Aduane no ahyɛ » ?",
        "correctAnswer": "The food is ready",
        "options": [
          "Plate",
          "The food is ready",
          "Come and eat",
          "Salt"
        ],
        "correctAnswerFr": "Le repas est prêt",
        "optionsFr": [
          "Assiette",
          "Le repas est prêt",
          "Viens manger",
          "Sel"
        ],
        "explain": "\"Aduane no ahyɛ\" = The food is ready.",
        "explainFr": "« Aduane no ahyɛ » = Le repas est prêt."
      },
      {
        "id": "tw-k3a3-q10",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Fa nsuo bra.\"",
        "questionFr": "Fais ce que demande Kwabena : « Fa nsuo bra. »",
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
        "explain": "\"Nsuo\" = water.",
        "explainFr": "« Nsuo » = eau.",
        "act": {
          "scene": "kitchen",
          "line": "Fa nsuo bra.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k3a3-q11",
        "type": "multiple-choice",
        "question": "What does \"Bra bɛdidi\" mean?",
        "questionFr": "Que veut dire « Bra bɛdidi » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "Firewood",
          "The food is ready",
          "Come and eat",
          "Plate"
        ],
        "correctAnswerFr": "Viens manger",
        "optionsFr": [
          "Bois de chauffe",
          "Le repas est prêt",
          "Viens manger",
          "Assiette"
        ],
        "explain": "\"Bra bɛdidi\" = come and eat: the call to every meal.",
        "explainFr": "« Bra bɛdidi » = viens manger : l'appel à chaque repas."
      },
      {
        "id": "tw-k3a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Twi?",
        "questionFr": "Comment dit-on « Bois de chauffe » en twi ?",
        "correctAnswer": "Nnyina",
        "options": [
          "Prɛte",
          "Nnyina",
          "Bra bɛdidi",
          "Aduane no ahyɛ"
        ],
        "explain": "\"Nnyina\" = Firewood.",
        "explainFr": "« Nnyina » = Bois de chauffe."
      },
      {
        "id": "tw-k3a3-q13",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa prɛte no bra.\"",
        "questionFr": "Fais ce que demande Ama : « Fa prɛte no bra. »",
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
        "explain": "\"Prɛte\" = plate.",
        "explainFr": "« Prɛte » = assiette.",
        "act": {
          "scene": "kitchen",
          "line": "Fa prɛte no bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Twi?",
        "questionFr": "Comment dit-on « Assiette » en twi ?",
        "correctAnswer": "Prɛte",
        "options": [
          "Aduane no ahyɛ",
          "Prɛte",
          "Bra bɛdidi",
          "Gyaade"
        ],
        "explain": "\"Prɛte\" = Plate.",
        "explainFr": "« Prɛte » = Assiette."
      },
      {
        "id": "tw-k3a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"The food is ready\" in Twi?",
        "questionFr": "Comment dit-on « Le repas est prêt » en twi ?",
        "correctAnswer": "Aduane no ahyɛ",
        "options": [
          "Aduane no ahyɛ",
          "Prɛte",
          "Bra bɛdidi",
          "Nkyene"
        ],
        "explain": "\"Aduane no ahyɛ\" = The food is ready.",
        "explainFr": "« Aduane no ahyɛ » = Le repas est prêt."
      },
      {
        "id": "tw-k3a3-q16",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Aduane no ahyɛ. Fa bra.\"",
        "questionFr": "Fais ce que demande Ama : « Aduane no ahyɛ. Fa bra. »",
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
        "explain": "\"Aduane no ahyɛ\" = the food is ready; \"fa bra\" = bring it.",
        "explainFr": "« Aduane no ahyɛ » = le repas est prêt ; « fa bra » = apporte-le.",
        "act": {
          "scene": "kitchen",
          "line": "Aduane no ahyɛ. Fa bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Twi?",
        "questionFr": "Comment dit-on « Sel » en twi ?",
        "correctAnswer": "Nkyene",
        "options": [
          "Gya",
          "Aduane no ahyɛ",
          "Nkyene",
          "Prɛte"
        ],
        "explain": "\"Nkyene\" = Salt.",
        "explainFr": "« Nkyene » = Sel."
      },
      {
        "id": "tw-k3a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Twi?",
        "questionFr": "Comment dit-on « Cuisine » en twi ?",
        "correctAnswer": "Gyaade",
        "options": [
          "Gyaade",
          "Aduane no ahyɛ",
          "Nkyene",
          "Gya"
        ],
        "explain": "\"Gya\" = fire, \"gyaade\" = the fire place, kitchen.",
        "explainFr": "« Gya » = feu, « gyaade » = la cuisine."
      },
      {
        "id": "tw-k3a3-q19",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Bra bɛdidi! Fa, na tena ase.\"",
        "questionFr": "Fais ce que demande Ama : « Bra bɛdidi! Fa, na tena ase. »",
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
        "explain": "\"Bra bɛdidi\" = come and eat; \"fa, na tena ase\" = take it and sit.",
        "explainFr": "« Bra bɛdidi » = viens manger ; « fa, na tena ase » = prends-le et assieds-toi.",
        "act": {
          "scene": "kitchen",
          "line": "Bra bɛdidi! Fa, na tena ase.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Twi?",
        "questionFr": "Comment dit-on « Feu » en twi ?",
        "correctAnswer": "Gya",
        "options": [
          "Aduane no ahyɛ",
          "Nnyina",
          "Gyaade",
          "Gya"
        ],
        "explain": "\"Gya\" = Fire.",
        "explainFr": "« Gya » = Feu."
      }
    ]
  },
  {
    "id": "tw-k3a-4",
    "stageId": "twi-stage-3",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Kan: counting to ten",
    "titleFr": "Kan : compter jusqu'à dix",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3a4-q1",
        "type": "multiple-choice",
        "question": "What does \"Nsia\" mean?",
        "questionFr": "Que veut dire « Nsia » ?",
        "correctAnswer": "Six",
        "options": [
          "Seven",
          "Six",
          "Count",
          "Ten"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Sept",
          "Six",
          "Compter",
          "Dix"
        ],
        "explain": "\"Nsia\" = Six.",
        "explainFr": "« Nsia » = Six."
      },
      {
        "id": "tw-k3a4-q2",
        "type": "multiple-choice",
        "question": "Ama asks: \"Ma me brɔdeɛ mmienu.\" Give the right number.",
        "questionFr": "Ama demande : « Ma me brɔdeɛ mmienu. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Brɔdeɛ mmienu = two plantains. The number comes AFTER the thing.",
        "explainFr": "Brɔdeɛ mmienu = deux plantains. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "food",
          "line": "Ma me brɔdeɛ mmienu.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "tw-k3a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Nson\" mean?",
        "questionFr": "Que veut dire « Nson » ?",
        "correctAnswer": "Seven",
        "options": [
          "Nine",
          "Eight",
          "Six",
          "Seven"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Neuf",
          "Huit",
          "Six",
          "Sept"
        ],
        "explain": "\"Nson\" = Seven.",
        "explainFr": "« Nson » = Sept."
      },
      {
        "id": "tw-k3a4-q4",
        "type": "multiple-choice",
        "question": "What does \"Nwɔtwe\" mean?",
        "questionFr": "Que veut dire « Nwɔtwe » ?",
        "correctAnswer": "Eight",
        "options": [
          "Six",
          "Eight",
          "Seven",
          "Ten"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Six",
          "Huit",
          "Sept",
          "Dix"
        ],
        "explain": "\"Nwɔtwe\" = Eight.",
        "explainFr": "« Nwɔtwe » = Huit."
      },
      {
        "id": "tw-k3a4-q5",
        "type": "multiple-choice",
        "question": "Nana Owusu asks: \"Brɔdeɛ mmiɛnsa, mepa wo kyɛw.\" Give the right number.",
        "questionFr": "Nana Owusu demande : « Brɔdeɛ mmiɛnsa, mepa wo kyɛw. » Donne le bon nombre.",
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
          "line": "Brɔdeɛ mmiɛnsa, mepa wo kyɛw.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "tw-k3a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Nkron\" mean?",
        "questionFr": "Que veut dire « Nkron » ?",
        "correctAnswer": "Nine",
        "options": [
          "Six",
          "Ten",
          "Nine",
          "Seven"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Six",
          "Dix",
          "Neuf",
          "Sept"
        ],
        "explain": "\"Nkron\" = Nine.",
        "explainFr": "« Nkron » = Neuf."
      },
      {
        "id": "tw-k3a4-q7",
        "type": "multiple-choice",
        "question": "What does \"Du\" mean?",
        "questionFr": "Que veut dire « Du » ?",
        "correctAnswer": "Ten",
        "options": [
          "Count",
          "Eight",
          "Ten",
          "Seven"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Compter",
          "Huit",
          "Dix",
          "Sept"
        ],
        "explain": "\"Du\" = Ten.",
        "explainFr": "« Du » = Dix."
      },
      {
        "id": "tw-k3a4-q8",
        "type": "multiple-choice",
        "question": "Kwabena asks: \"Mepɛ mako ɛnan.\" Give the right number.",
        "questionFr": "Kwabena demande : « Mepɛ mako ɛnan. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Ɛnan\" = four.",
        "explainFr": "« Ɛnan » = quatre.",
        "act": {
          "scene": "food",
          "line": "Mepɛ mako ɛnan.",
          "npc": "ugo",
          "count": "pepper"
        }
      },
      {
        "id": "tw-k3a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Kan\" mean?",
        "questionFr": "Que veut dire « Kan » ?",
        "correctAnswer": "Count",
        "options": [
          "Nine",
          "Six",
          "Count",
          "Seven"
        ],
        "correctAnswerFr": "Compter",
        "optionsFr": [
          "Neuf",
          "Six",
          "Compter",
          "Sept"
        ],
        "explain": "\"Kan\" = Count.",
        "explainFr": "« Kan » = Compter."
      },
      {
        "id": "tw-k3a4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Twi?",
        "questionFr": "Comment dit-on « Huit » en twi ?",
        "correctAnswer": "Nwɔtwe",
        "options": [
          "Kan",
          "Nwɔtwe",
          "Du",
          "Nson"
        ],
        "explain": "\"Nwɔtwe\" = Eight.",
        "explainFr": "« Nwɔtwe » = Huit."
      },
      {
        "id": "tw-k3a4-q11",
        "type": "multiple-choice",
        "question": "Ama asks: \"Fa prɛte enum bra.\" Give the right number.",
        "questionFr": "Ama demande : « Fa prɛte enum bra. » Donne le bon nombre.",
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
          "line": "Fa prɛte enum bra.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "tw-k3a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Twi?",
        "questionFr": "Comment dit-on « Six » en twi ?",
        "correctAnswer": "Nsia",
        "options": [
          "Nkron",
          "Kan",
          "Nsia",
          "Du"
        ],
        "explain": "\"Nsia\" = Six.",
        "explainFr": "« Nsia » = Six."
      },
      {
        "id": "tw-k3a4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Twi?",
        "questionFr": "Comment dit-on « Sept » en twi ?",
        "correctAnswer": "Nson",
        "options": [
          "Kan",
          "Du",
          "Nwɔtwe",
          "Nson"
        ],
        "explain": "\"Nson\" = Seven.",
        "explainFr": "« Nson » = Sept."
      },
      {
        "id": "tw-k3a4-q14",
        "type": "multiple-choice",
        "question": "Nana Owusu asks: \"Ma me mako nsia.\" Give the right number.",
        "questionFr": "Nana Owusu demande : « Ma me mako nsia. » Donne le bon nombre.",
        "correctAnswer": "6",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "explain": "\"Nsia\" = six.",
        "explainFr": "« Nsia » = six.",
        "act": {
          "scene": "food",
          "line": "Ma me mako nsia.",
          "npc": "elder",
          "count": "pepper"
        }
      },
      {
        "id": "tw-k3a4-q15",
        "type": "type-answer",
        "question": "Type \"Six\" in Twi",
        "questionFr": "Écris « Six » en twi",
        "correctAnswer": "Nsia",
        "explain": "\"Nsia\" = Six.",
        "explainFr": "« Nsia » = Six."
      },
      {
        "id": "tw-k3a4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Twi?",
        "questionFr": "Comment dit-on « Neuf » en twi ?",
        "correctAnswer": "Nkron",
        "options": [
          "Nkron",
          "Nwɔtwe",
          "Du",
          "Kan"
        ],
        "explain": "\"Nkron\" = Nine.",
        "explainFr": "« Nkron » = Neuf."
      },
      {
        "id": "tw-k3a4-q17",
        "type": "multiple-choice",
        "question": "Kwabena asks: \"Brɔdeɛ nson, me ba!\" Give the right number.",
        "questionFr": "Kwabena demande : « Brɔdeɛ nson, me ba! » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "\"Nson\" = seven.",
        "explainFr": "« Nson » = sept.",
        "act": {
          "scene": "food",
          "line": "Brɔdeɛ nson, me ba!",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "tw-k3a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Twi?",
        "questionFr": "Comment dit-on « Dix » en twi ?",
        "correctAnswer": "Du",
        "options": [
          "Kan",
          "Nwɔtwe",
          "Nsia",
          "Du"
        ],
        "explain": "\"Du\" = Ten.",
        "explainFr": "« Du » = Dix."
      },
      {
        "id": "tw-k3a4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Count\" in Twi?",
        "questionFr": "Comment dit-on « Compter » en twi ?",
        "correctAnswer": "Kan",
        "options": [
          "Nwɔtwe",
          "Kan",
          "Nson",
          "Du"
        ],
        "explain": "\"Kan\" = Count.",
        "explainFr": "« Kan » = Compter."
      },
      {
        "id": "tw-k3a4-q20",
        "type": "multiple-choice",
        "question": "Ama asks: \"Mako du, mepa wo kyɛw.\" Give the right number.",
        "questionFr": "Ama demande : « Mako du, mepa wo kyɛw. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Du\" = ten. You can count to ten!",
        "explainFr": "« Du » = dix. Tu sais compter jusqu'à dix !",
        "act": {
          "scene": "food",
          "line": "Mako du, mepa wo kyɛw.",
          "npc": "woman",
          "count": "pepper"
        }
      }
    ]
  },
  {
    "id": "tw-k3a-5",
    "stageId": "twi-stage-3",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the school chest",
    "titleFr": "Révision : le coffre de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3a5-q1",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Gye sika no.\"",
        "questionFr": "Fais ce que demande Ama : « Gye sika no. »",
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
        "explain": "\"Gye sika no\" = take the money.",
        "explainFr": "« Gye sika no » = prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Gye sika no.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "tw-k3a5-q2",
        "type": "multiple-choice",
        "question": "What does \"Gya\" mean?",
        "questionFr": "Que veut dire « Gya » ?",
        "correctAnswer": "Fire",
        "options": [
          "Firewood",
          "Plate",
          "The food is ready",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Bois de chauffe",
          "Assiette",
          "Le repas est prêt",
          "Feu"
        ],
        "explain": "\"Gya\" = Fire.",
        "explainFr": "« Gya » = Feu."
      },
      {
        "id": "tw-k3a5-q3",
        "type": "multiple-choice",
        "question": "What does \"Gyaade\" mean?",
        "questionFr": "Que veut dire « Gyaade » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Fire",
          "Kitchen",
          "Salt",
          "Come and eat"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Feu",
          "Cuisine",
          "Sel",
          "Viens manger"
        ],
        "explain": "\"Gya\" = fire, \"gyaade\" = the fire place, kitchen.",
        "explainFr": "« Gya » = feu, « gyaade » = la cuisine."
      },
      {
        "id": "tw-k3a5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Twi?",
        "questionFr": "Comment dit-on « Dix » en twi ?",
        "correctAnswer": "Du",
        "options": [
          "Kan",
          "Nwɔtwe",
          "Nsia",
          "Du"
        ],
        "explain": "\"Du\" = Ten.",
        "explainFr": "« Du » = Dix."
      },
      {
        "id": "tw-k3a5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Twi?",
        "questionFr": "Comment dit-on « Six » en twi ?",
        "correctAnswer": "Nsia",
        "options": [
          "Nkron",
          "Kan",
          "Nsia",
          "Du"
        ],
        "explain": "\"Nsia\" = Six.",
        "explainFr": "« Nsia » = Six."
      },
      {
        "id": "tw-k3a5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Twi?",
        "questionFr": "Comment dit-on « Enseignant(e) » en twi ?",
        "correctAnswer": "Okyerɛkyerɛfoɔ",
        "options": [
          "Nwoma",
          "Bɔɔd",
          "Okyerɛkyerɛfoɔ",
          "Adesuadan"
        ],
        "explain": "\"Okyerɛkyerɛfoɔ\" = teacher: from kyerɛ = teach, show.",
        "explainFr": "« Okyerɛkyerɛfoɔ » = enseignant : de kyerɛ = enseigner."
      },
      {
        "id": "tw-k3a5-q7",
        "type": "multiple-choice",
        "question": "What does \"Prɛte\" mean?",
        "questionFr": "Que veut dire « Prɛte » ?",
        "correctAnswer": "Plate",
        "options": [
          "Come and eat",
          "Kitchen",
          "The food is ready",
          "Plate"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Viens manger",
          "Cuisine",
          "Le repas est prêt",
          "Assiette"
        ],
        "explain": "\"Prɛte\" = Plate.",
        "explainFr": "« Prɛte » = Assiette."
      },
      {
        "id": "tw-k3a5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Board\" in Twi?",
        "questionFr": "Comment dit-on « Tableau » en twi ?",
        "correctAnswer": "Bɔɔd",
        "options": [
          "Okyerɛkyerɛfoɔ",
          "Bɔɔd",
          "Hyire",
          "Nwoma"
        ],
        "explain": "\"Bɔɔd\" = Board.",
        "explainFr": "« Bɔɔd » = Tableau."
      },
      {
        "id": "tw-k3a5-q9",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ sɛn?\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ sɛn? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Money",
          "How much is it?",
          "Food",
          "Pepper"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Argent",
          "Combien ça coûte ?",
          "Nourriture",
          "Piment"
        ],
        "explain": "\"Ɛyɛ sɛn?\" = How much is it?",
        "explainFr": "« Ɛyɛ sɛn? » = Combien ça coûte ?"
      },
      {
        "id": "tw-k3a5-q10",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Aduane no ahyɛ. Fa bra.\"",
        "questionFr": "Fais ce que demande Ama : « Aduane no ahyɛ. Fa bra. »",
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
        "explain": "\"Aduane no ahyɛ\" = the food is ready; \"fa bra\" = bring it.",
        "explainFr": "« Aduane no ahyɛ » = le repas est prêt ; « fa bra » = apporte-le.",
        "act": {
          "scene": "kitchen",
          "line": "Aduane no ahyɛ. Fa bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3a5-q11",
        "type": "multiple-choice",
        "question": "What does \"Nsia\" mean?",
        "questionFr": "Que veut dire « Nsia » ?",
        "correctAnswer": "Six",
        "options": [
          "Seven",
          "Six",
          "Count",
          "Ten"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Sept",
          "Six",
          "Compter",
          "Dix"
        ],
        "explain": "\"Nsia\" = Six.",
        "explainFr": "« Nsia » = Six."
      },
      {
        "id": "tw-k3a5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Twi?",
        "questionFr": "Comment dit-on « Argent » en twi ?",
        "correctAnswer": "Sika",
        "options": [
          "Brɔdeɛ",
          "Sika",
          "Dwa",
          "Ɛyɛ sɛn?"
        ],
        "explain": "\"Sika\" = money, and gold.",
        "explainFr": "« Sika » = argent, et or."
      },
      {
        "id": "tw-k3a5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Twi?",
        "questionFr": "Comment dit-on « Huit » en twi ?",
        "correctAnswer": "Nwɔtwe",
        "options": [
          "Kan",
          "Nwɔtwe",
          "Du",
          "Nson"
        ],
        "explain": "\"Nwɔtwe\" = Eight.",
        "explainFr": "« Nwɔtwe » = Huit."
      },
      {
        "id": "tw-k3a5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Twi?",
        "questionFr": "Comment dit-on « Sac » en twi ?",
        "correctAnswer": "Kotokuo",
        "options": [
          "Sukuuni",
          "Kotokuo",
          "Okyerɛkyerɛfoɔ",
          "Nwoma"
        ],
        "explain": "\"Kotokuo\" = Bag.",
        "explainFr": "« Kotokuo » = Sac."
      },
      {
        "id": "tw-k3a5-q15",
        "type": "multiple-choice",
        "question": "What does \"Adesuadan\" mean?",
        "questionFr": "Que veut dire « Adesuadan » ?",
        "correctAnswer": "Classroom",
        "options": [
          "Chalk",
          "Classroom",
          "Bag",
          "Teacher"
        ],
        "correctAnswerFr": "Salle de classe",
        "optionsFr": [
          "Craie",
          "Salle de classe",
          "Sac",
          "Enseignant(e)"
        ],
        "explain": "\"Adesua\" = learning, \"dan\" = room.",
        "explainFr": "« Adesua » = apprentissage, « dan » = salle."
      },
      {
        "id": "tw-k3a5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Twi?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en twi ?",
        "correctAnswer": "Ɛyɛ sɛn?",
        "options": [
          "Sika",
          "Ɛyɛ sɛn?",
          "Mako",
          "Brɔdeɛ"
        ],
        "explain": "\"Ɛyɛ sɛn?\" = How much is it?",
        "explainFr": "« Ɛyɛ sɛn? » = Combien ça coûte ?"
      },
      {
        "id": "tw-k3a5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Twi?",
        "questionFr": "Comment dit-on « Maïs » en twi ?",
        "correctAnswer": "Aburoo",
        "options": [
          "Aburoo",
          "Mako",
          "Brɔdeɛ",
          "Sika"
        ],
        "explain": "\"Aburoo\" = maize: roasted corn with coconut is a street snack.",
        "explainFr": "« Aburoo » = maïs : grillé avec de la noix de coco, c'est un en-cas."
      },
      {
        "id": "tw-k3a5-q18",
        "type": "multiple-choice",
        "question": "What does \"Nnyina\" mean?",
        "questionFr": "Que veut dire « Nnyina » ?",
        "correctAnswer": "Firewood",
        "options": [
          "Plate",
          "Fire",
          "Kitchen",
          "Firewood"
        ],
        "correctAnswerFr": "Bois de chauffe",
        "optionsFr": [
          "Assiette",
          "Feu",
          "Cuisine",
          "Bois de chauffe"
        ],
        "explain": "\"Nnyina\" = Firewood.",
        "explainFr": "« Nnyina » = Bois de chauffe."
      },
      {
        "id": "tw-k3a5-q19",
        "type": "multiple-choice",
        "question": "Ama asks: \"Fa prɛte enum bra.\" Give the right number.",
        "questionFr": "Ama demande : « Fa prɛte enum bra. » Donne le bon nombre.",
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
          "line": "Fa prɛte enum bra.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "tw-k3a5-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bue wo nwoma.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bue wo nwoma. »",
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
        "explain": "\"Bue\" = open (like the door at home).",
        "explainFr": "« Bue » = ouvre (comme la porte à la maison).",
        "act": {
          "scene": "school",
          "line": "Bue wo nwoma."
        }
      }
    ]
  },
  {
    "id": "tw-k3a-6",
    "stageId": "twi-stage-3",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "School, stall and home: a full day",
    "titleFr": "L'école, l'étal et la maison : une journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3a6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Mo nsɔre! Maakye!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Mo nsɔre! Maakye! »",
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
          "line": "Mo nsɔre! Maakye!"
        }
      },
      {
        "id": "tw-k3a6-q2",
        "type": "type-answer",
        "question": "Type \"Six\" in Twi",
        "questionFr": "Écris « Six » en twi",
        "correctAnswer": "Nsia",
        "explain": "\"Nsia\" = Six.",
        "explainFr": "« Nsia » = Six."
      },
      {
        "id": "tw-k3a6-q3",
        "type": "multiple-choice",
        "question": "What does \"Nson\" mean?",
        "questionFr": "Que veut dire « Nson » ?",
        "correctAnswer": "Seven",
        "options": [
          "Nine",
          "Eight",
          "Six",
          "Seven"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Neuf",
          "Huit",
          "Six",
          "Sept"
        ],
        "explain": "\"Nson\" = Seven.",
        "explainFr": "« Nson » = Sept."
      },
      {
        "id": "tw-k3a6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bue wo nwoma.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bue wo nwoma. »",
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
          "line": "Bue wo nwoma."
        }
      },
      {
        "id": "tw-k3a6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Twi?",
        "questionFr": "Comment dit-on « Sac » en twi ?",
        "correctAnswer": "Kotokuo",
        "options": [
          "Sukuuni",
          "Kotokuo",
          "Okyerɛkyerɛfoɔ",
          "Nwoma"
        ],
        "explain": "\"Kotokuo\" = Bag.",
        "explainFr": "« Kotokuo » = Sac."
      },
      {
        "id": "tw-k3a6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Twi?",
        "questionFr": "Comment dit-on « Sel » en twi ?",
        "correctAnswer": "Nkyene",
        "options": [
          "Gya",
          "Aduane no ahyɛ",
          "Nkyene",
          "Prɛte"
        ],
        "explain": "\"Nkyene\" = Salt.",
        "explainFr": "« Nkyene » = Sel."
      },
      {
        "id": "tw-k3a6-q7",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Ma me aburoo.\"",
        "questionFr": "Fais ce que demande Kwabena : « Ma me aburoo. »",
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
        "explain": "After school, at Ama's stall.",
        "explainFr": "Après l'école, à l'étal d'Ama.",
        "act": {
          "scene": "food",
          "line": "Ma me aburoo.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k3a6-q8",
        "type": "multiple-choice",
        "question": "What does \"Sukuuni\" mean?",
        "questionFr": "Que veut dire « Sukuuni » ?",
        "correctAnswer": "Student",
        "options": [
          "Student",
          "Teacher",
          "Board",
          "Book"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Élève",
          "Enseignant(e)",
          "Tableau",
          "Livre"
        ],
        "explain": "\"Sukuuni\" = Student.",
        "explainFr": "« Sukuuni » = Élève."
      },
      {
        "id": "tw-k3a6-q9",
        "type": "multiple-choice",
        "question": "What does \"Adesuadan\" mean?",
        "questionFr": "Que veut dire « Adesuadan » ?",
        "correctAnswer": "Classroom",
        "options": [
          "Chalk",
          "Classroom",
          "Bag",
          "Teacher"
        ],
        "correctAnswerFr": "Salle de classe",
        "optionsFr": [
          "Craie",
          "Salle de classe",
          "Sac",
          "Enseignant(e)"
        ],
        "explain": "\"Adesua\" = learning, \"dan\" = room.",
        "explainFr": "« Adesua » = apprentissage, « dan » = salle."
      },
      {
        "id": "tw-k3a6-q10",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Gye sika no.\"",
        "questionFr": "Fais ce que demande Kwabena : « Gye sika no. »",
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
          "line": "Gye sika no.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "tw-k3a6-q11",
        "type": "multiple-choice",
        "question": "What does \"Mako\" mean?",
        "questionFr": "Que veut dire « Mako » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Money",
          "Plantain",
          "Corn, maize",
          "Pepper"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Argent",
          "Banane plantain",
          "Maïs",
          "Piment"
        ],
        "explain": "\"Mako\" = Pepper.",
        "explainFr": "« Mako » = Piment."
      },
      {
        "id": "tw-k3a6-q12",
        "type": "multiple-choice",
        "question": "Nana Owusu asks: \"Ma me brɔdeɛ mmiɛnsa.\" Give the right number.",
        "questionFr": "Nana Owusu demande : « Ma me brɔdeɛ mmiɛnsa. » Donne le bon nombre.",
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
          "line": "Ma me brɔdeɛ mmiɛnsa.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "tw-k3a6-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Twi?",
        "questionFr": "Comment dit-on « Huit » en twi ?",
        "correctAnswer": "Nwɔtwe",
        "options": [
          "Kan",
          "Nwɔtwe",
          "Du",
          "Nson"
        ],
        "explain": "\"Nwɔtwe\" = Eight.",
        "explainFr": "« Nwɔtwe » = Huit."
      },
      {
        "id": "tw-k3a6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Twi?",
        "questionFr": "Comment dit-on « Cuisine » en twi ?",
        "correctAnswer": "Gyaade",
        "options": [
          "Gyaade",
          "Aduane no ahyɛ",
          "Nkyene",
          "Gya"
        ],
        "explain": "\"Gya\" = fire, \"gyaade\" = the fire place, kitchen.",
        "explainFr": "« Gya » = feu, « gyaade » = la cuisine."
      },
      {
        "id": "tw-k3a6-q15",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa nnyina bra.\"",
        "questionFr": "Fais ce que demande Ama : « Fa nnyina bra. »",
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
        "explain": "Home: Maame needs firewood.",
        "explainFr": "À la maison : Maame a besoin de bois.",
        "act": {
          "scene": "kitchen",
          "line": "Fa nnyina bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Prɛte\" mean?",
        "questionFr": "Que veut dire « Prɛte » ?",
        "correctAnswer": "Plate",
        "options": [
          "Come and eat",
          "Kitchen",
          "The food is ready",
          "Plate"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Viens manger",
          "Cuisine",
          "Le repas est prêt",
          "Assiette"
        ],
        "explain": "\"Prɛte\" = Plate.",
        "explainFr": "« Prɛte » = Assiette."
      },
      {
        "id": "tw-k3a6-q17",
        "type": "multiple-choice",
        "question": "Ama asks: \"Yɛyɛ baanan. Fa prɛte ɛnan bra.\" Give the right number.",
        "questionFr": "Ama demande : « Yɛyɛ baanan. Fa prɛte ɛnan bra. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Yɛyɛ baanan\" = we are four.",
        "explainFr": "« Yɛyɛ baanan » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Yɛyɛ baanan. Fa prɛte ɛnan bra.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "tw-k3a6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Twi?",
        "questionFr": "Comment dit-on « Sept » en twi ?",
        "correctAnswer": "Nson",
        "options": [
          "Kan",
          "Du",
          "Nwɔtwe",
          "Nson"
        ],
        "explain": "\"Nson\" = Seven.",
        "explainFr": "« Nson » = Sept."
      },
      {
        "id": "tw-k3a6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Plantain\" in Twi?",
        "questionFr": "Comment dit-on « Banane plantain » en twi ?",
        "correctAnswer": "Brɔdeɛ",
        "options": [
          "Aduane",
          "Dwa",
          "Brɔdeɛ",
          "Mako"
        ],
        "explain": "\"Brɔdeɛ\" = Plantain.",
        "explainFr": "« Brɔdeɛ » = Banane plantain."
      },
      {
        "id": "tw-k3a6-q20",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Bra bɛdidi! Fa, na tena ase.\"",
        "questionFr": "Fais ce que demande Ama : « Bra bɛdidi! Fa, na tena ase. »",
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
        "explainFr": "Le dîner : viens manger !",
        "act": {
          "scene": "kitchen",
          "line": "Bra bɛdidi! Fa, na tena ase.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "tw-k3a-7",
    "stageId": "twi-stage-3",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The school test",
    "titleFr": "L'épreuve de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3a7-q1",
        "type": "multiple-choice",
        "question": "The school test. The teacher: \"Kan fi baako kɔsi du.\" What must you do?",
        "questionFr": "L'épreuve de l'école. L'enseignant : « Kan fi baako kɔsi du. » Que dois-tu faire ?",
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
        "explain": "\"Kan\" = count, \"fi ... kɔsi\" = from ... to.",
        "explainFr": "« Kan » = compte, « fi ... kɔsi » = de ... à.",
        "talk": {
          "who": "elder",
          "line": "Kan fi baako kɔsi du.",
          "reply": "Ɛyɛ!"
        }
      },
      {
        "id": "tw-k3a7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Twi?",
        "questionFr": "Comment dit-on « Nourriture » en twi ?",
        "correctAnswer": "Aduane",
        "options": [
          "Mako",
          "Aduane",
          "Dwa",
          "Ɛyɛ sɛn?"
        ],
        "explain": "\"Aduane\" = Food.",
        "explainFr": "« Aduane » = Nourriture."
      },
      {
        "id": "tw-k3a7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Twi?",
        "questionFr": "Comment dit-on « Bois de chauffe » en twi ?",
        "correctAnswer": "Nnyina",
        "options": [
          "Prɛte",
          "Nnyina",
          "Bra bɛdidi",
          "Aduane no ahyɛ"
        ],
        "explain": "\"Nnyina\" = Firewood.",
        "explainFr": "« Nnyina » = Bois de chauffe."
      },
      {
        "id": "tw-k3a7-m3",
        "type": "multiple-choice",
        "question": "What does \"Nkron\" mean?",
        "questionFr": "Que veut dire « Nkron » ?",
        "correctAnswer": "Nine",
        "options": [
          "Six",
          "Ten",
          "Nine",
          "Seven"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Six",
          "Dix",
          "Neuf",
          "Sept"
        ],
        "explain": "\"Nkron\" = Nine.",
        "explainFr": "« Nkron » = Neuf."
      },
      {
        "id": "tw-k3a7-m4",
        "type": "multiple-choice",
        "question": "What does \"Adesuadan\" mean?",
        "questionFr": "Que veut dire « Adesuadan » ?",
        "correctAnswer": "Classroom",
        "options": [
          "Chalk",
          "Classroom",
          "Bag",
          "Teacher"
        ],
        "correctAnswerFr": "Salle de classe",
        "optionsFr": [
          "Craie",
          "Salle de classe",
          "Sac",
          "Enseignant(e)"
        ],
        "explain": "\"Adesua\" = learning, \"dan\" = room.",
        "explainFr": "« Adesua » = apprentissage, « dan » = salle."
      },
      {
        "id": "tw-k3a7-m5",
        "type": "multiple-choice",
        "question": "What does \"Nnyina\" mean?",
        "questionFr": "Que veut dire « Nnyina » ?",
        "correctAnswer": "Firewood",
        "options": [
          "Plate",
          "Fire",
          "Kitchen",
          "Firewood"
        ],
        "correctAnswerFr": "Bois de chauffe",
        "optionsFr": [
          "Assiette",
          "Feu",
          "Cuisine",
          "Bois de chauffe"
        ],
        "explain": "\"Nnyina\" = Firewood.",
        "explainFr": "« Nnyina » = Bois de chauffe."
      },
      {
        "id": "tw-k3a7-m6",
        "type": "multiple-choice",
        "question": "Ama asks: \"Yɛyɛ baanan. Fa prɛte ɛnan bra.\" Give the right number.",
        "questionFr": "Ama demande : « Yɛyɛ baanan. Fa prɛte ɛnan bra. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Yɛyɛ baanan\" = we are four.",
        "explainFr": "« Yɛyɛ baanan » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Yɛyɛ baanan. Fa prɛte ɛnan bra.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "tw-k3a7-m7",
        "type": "multiple-choice",
        "question": "What does \"Hyire\" mean?",
        "questionFr": "Que veut dire « Hyire » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Bag",
          "Classroom",
          "Teacher",
          "Chalk"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Sac",
          "Salle de classe",
          "Enseignant(e)",
          "Craie"
        ],
        "explain": "\"Hyire\" = white clay, chalk.",
        "explainFr": "« Hyire » = argile blanche, craie."
      },
      {
        "id": "tw-k3a7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Twi?",
        "questionFr": "Comment dit-on « Élève » en twi ?",
        "correctAnswer": "Sukuuni",
        "options": [
          "Bɔɔd",
          "Sukuuni",
          "Okyerɛkyerɛfoɔ",
          "Hyire"
        ],
        "explain": "\"Sukuuni\" = Student.",
        "explainFr": "« Sukuuni » = Élève."
      },
      {
        "id": "tw-k3a7-m9",
        "type": "multiple-choice",
        "question": "What does \"Prɛte\" mean?",
        "questionFr": "Que veut dire « Prɛte » ?",
        "correctAnswer": "Plate",
        "options": [
          "Come and eat",
          "Kitchen",
          "The food is ready",
          "Plate"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Viens manger",
          "Cuisine",
          "Le repas est prêt",
          "Assiette"
        ],
        "explain": "\"Prɛte\" = Plate.",
        "explainFr": "« Prɛte » = Assiette."
      },
      {
        "id": "tw-k3a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Count\" in Twi?",
        "questionFr": "Comment dit-on « Compter » en twi ?",
        "correctAnswer": "Kan",
        "options": [
          "Nwɔtwe",
          "Kan",
          "Nson",
          "Du"
        ],
        "explain": "\"Kan\" = Count.",
        "explainFr": "« Kan » = Compter."
      },
      {
        "id": "tw-k3a7-m11",
        "type": "multiple-choice",
        "question": "What does \"Aduane\" mean?",
        "questionFr": "Que veut dire « Aduane » ?",
        "correctAnswer": "Food",
        "options": [
          "Food",
          "How much is it?",
          "Market, stall",
          "Money"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Nourriture",
          "Combien ça coûte ?",
          "Marché, étal",
          "Argent"
        ],
        "explain": "\"Aduane\" = Food.",
        "explainFr": "« Aduane » = Nourriture."
      },
      {
        "id": "tw-k3a7-m12",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ sɛn?\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ sɛn? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Money",
          "How much is it?",
          "Food",
          "Pepper"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Argent",
          "Combien ça coûte ?",
          "Nourriture",
          "Piment"
        ],
        "explain": "\"Ɛyɛ sɛn?\" = How much is it?",
        "explainFr": "« Ɛyɛ sɛn? » = Combien ça coûte ?"
      },
      {
        "id": "tw-k3a7-m13",
        "type": "multiple-choice",
        "question": "What does \"Du\" mean?",
        "questionFr": "Que veut dire « Du » ?",
        "correctAnswer": "Ten",
        "options": [
          "Count",
          "Eight",
          "Ten",
          "Seven"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Compter",
          "Huit",
          "Dix",
          "Sept"
        ],
        "explain": "\"Du\" = Ten.",
        "explainFr": "« Du » = Dix."
      },
      {
        "id": "tw-k3a7-m14",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Ma me aburoo.\"",
        "questionFr": "Fais ce que demande Kwabena : « Ma me aburoo. »",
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
        "explain": "After school, at Ama's stall.",
        "explainFr": "Après l'école, à l'étal d'Ama.",
        "act": {
          "scene": "food",
          "line": "Ma me aburoo.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k3a7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Twi?",
        "questionFr": "Comment dit-on « Huit » en twi ?",
        "correctAnswer": "Nwɔtwe",
        "options": [
          "Kan",
          "Nwɔtwe",
          "Du",
          "Nson"
        ],
        "explain": "\"Nwɔtwe\" = Eight.",
        "explainFr": "« Nwɔtwe » = Huit."
      },
      {
        "id": "tw-k3a7-m16",
        "type": "multiple-choice",
        "question": "What does \"Nwoma\" mean?",
        "questionFr": "Que veut dire « Nwoma » ?",
        "correctAnswer": "Book",
        "options": [
          "Student",
          "Teacher",
          "Book",
          "Board"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Élève",
          "Enseignant(e)",
          "Livre",
          "Tableau"
        ],
        "explain": "\"Nwoma\" = Book.",
        "explainFr": "« Nwoma » = Livre."
      },
      {
        "id": "tw-k3a7-m17",
        "type": "multiple-choice",
        "question": "What does \"Aburoo\" mean?",
        "questionFr": "Que veut dire « Aburoo » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Market, stall",
          "How much is it?",
          "Money",
          "Corn, maize"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Marché, étal",
          "Combien ça coûte ?",
          "Argent",
          "Maïs"
        ],
        "explain": "\"Aburoo\" = maize: roasted corn with coconut is a street snack.",
        "explainFr": "« Aburoo » = maïs : grillé avec de la noix de coco, c'est un en-cas."
      },
      {
        "id": "tw-k3a7-m18",
        "type": "multiple-choice",
        "question": "What does \"Nkyene\" mean?",
        "questionFr": "Que veut dire « Nkyene » ?",
        "correctAnswer": "Salt",
        "options": [
          "Firewood",
          "Fire",
          "Salt",
          "Come and eat"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Bois de chauffe",
          "Feu",
          "Sel",
          "Viens manger"
        ],
        "explain": "\"Nkyene\" = Salt.",
        "explainFr": "« Nkyene » = Sel."
      },
      {
        "id": "tw-k3a7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Woyɛ sukuuni pa!\" What are you?",
        "questionFr": "L'enseignant : « Woyɛ sukuuni pa ! » Que es-tu ?",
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
        "explain": "\"Sukuuni pa\" = a good student: your title for this stage!",
        "explainFr": "« Sukuuni pa » = un bon élève : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Woyɛ sukuuni pa!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "tw-k3b-1",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Kenkan, kyerɛw: read and write",
    "titleFr": "Kenkan, kyerɛw : lire et écrire",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3b1-q1",
        "type": "multiple-choice",
        "question": "The teacher says \"Kenkan nwoma no.\" What must you do?",
        "questionFr": "L'enseignant dit « Kenkan nwoma no. » Que dois-tu faire ?",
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
        "id": "tw-k3b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Kenkan\" mean?",
        "questionFr": "Que veut dire « Kenkan » ?",
        "correctAnswer": "Read",
        "options": [
          "Paper, letter",
          "Read",
          "Lesson, learning",
          "Write"
        ],
        "correctAnswerFr": "Lire",
        "optionsFr": [
          "Papier, lettre",
          "Lire",
          "Leçon, apprentissage",
          "Écrire"
        ],
        "explain": "\"Kenkan\" = Read.",
        "explainFr": "« Kenkan » = Lire."
      },
      {
        "id": "tw-k3b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Kyerɛw\" mean?",
        "questionFr": "Que veut dire « Kyerɛw » ?",
        "correctAnswer": "Write",
        "options": [
          "Lesson, learning",
          "Write",
          "Read",
          "Pencil"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Leçon, apprentissage",
          "Écrire",
          "Lire",
          "Crayon"
        ],
        "explain": "\"Kyerɛw\" = Write.",
        "explainFr": "« Kyerɛw » = Écrire."
      },
      {
        "id": "tw-k3b1-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bue wo nwoma, na kenkan.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bue wo nwoma, na kenkan. »",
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
          "line": "Bue wo nwoma, na kenkan."
        }
      },
      {
        "id": "tw-k3b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Sua\" mean?",
        "questionFr": "Que veut dire « Sua » ?",
        "correctAnswer": "Learn, study",
        "options": [
          "Pencil",
          "Lesson, learning",
          "Read",
          "Learn, study"
        ],
        "correctAnswerFr": "Apprendre",
        "optionsFr": [
          "Crayon",
          "Leçon, apprentissage",
          "Lire",
          "Apprendre"
        ],
        "explain": "\"Sua\" = Learn, study.",
        "explainFr": "« Sua » = Apprendre."
      },
      {
        "id": "tw-k3b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Krataa\" mean?",
        "questionFr": "Que veut dire « Krataa » ?",
        "correctAnswer": "Paper, letter",
        "options": [
          "Write",
          "Learn, study",
          "Pencil",
          "Paper, letter"
        ],
        "correctAnswerFr": "Papier, lettre",
        "optionsFr": [
          "Écrire",
          "Apprendre",
          "Crayon",
          "Papier, lettre"
        ],
        "explain": "\"Krataa\" = Paper, letter.",
        "explainFr": "« Krataa » = Papier, lettre."
      },
      {
        "id": "tw-k3b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Pɛnsɛl\" mean?",
        "questionFr": "Que veut dire « Pɛnsɛl » ?",
        "correctAnswer": "Pencil",
        "options": [
          "Lesson, learning",
          "Learn, study",
          "Pencil",
          "Write"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Leçon, apprentissage",
          "Apprendre",
          "Crayon",
          "Écrire"
        ],
        "explain": "\"Pɛnsɛl\" = Pencil.",
        "explainFr": "« Pɛnsɛl » = Crayon."
      },
      {
        "id": "tw-k3b1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kyerɛw wo din.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kyerɛw wo din. »",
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
        "explain": "\"Kyerɛw wo din\" = write your name.",
        "explainFr": "« Kyerɛw wo din » = écris ton nom.",
        "act": {
          "scene": "school",
          "line": "Kyerɛw wo din.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "tw-k3b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Adesua\" mean?",
        "questionFr": "Que veut dire « Adesua » ?",
        "correctAnswer": "Lesson, learning",
        "options": [
          "Paper, letter",
          "Lesson, learning",
          "Learn, study",
          "Pencil"
        ],
        "correctAnswerFr": "Leçon, apprentissage",
        "optionsFr": [
          "Papier, lettre",
          "Leçon, apprentissage",
          "Apprendre",
          "Crayon"
        ],
        "explain": "\"Adesua\" = Lesson, learning.",
        "explainFr": "« Adesua » = Leçon, apprentissage."
      },
      {
        "id": "tw-k3b1-q10",
        "type": "type-answer",
        "question": "Type \"Write\" in Twi",
        "questionFr": "Écris « Écrire » en twi",
        "correctAnswer": "Kyerɛw",
        "explain": "\"Kyerɛw\" = Write.",
        "explainFr": "« Kyerɛw » = Écrire."
      },
      {
        "id": "tw-k3b1-q11",
        "type": "type-answer",
        "question": "Type \"Learn, study\" in Twi",
        "questionFr": "Écris « Apprendre » en twi",
        "correctAnswer": "Sua",
        "explain": "\"Sua\" = Learn, study.",
        "explainFr": "« Sua » = Apprendre."
      },
      {
        "id": "tw-k3b1-q12",
        "type": "multiple-choice",
        "question": "Ama: \"Mesua Twi.\" What is she doing?",
        "questionFr": "Ama : « Mesua Twi. » Que fait-elle ?",
        "correctAnswer": "Learning Twi",
        "options": [
          "Learning Twi",
          "Cooking",
          "Selling corn",
          "Sleeping"
        ],
        "correctAnswerFr": "Elle apprend le twi",
        "optionsFr": [
          "Elle apprend le twi",
          "Elle cuisine",
          "Elle vend du maïs",
          "Elle dort"
        ],
        "talk": {
          "who": "ada",
          "line": "Mesua Twi!",
          "wave": true
        }
      },
      {
        "id": "tw-k3b1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Read\" in Twi?",
        "questionFr": "Comment dit-on « Lire » en twi ?",
        "correctAnswer": "Kenkan",
        "options": [
          "Kenkan",
          "Sua",
          "Adesua",
          "Kyerɛw"
        ],
        "explain": "\"Kenkan\" = Read.",
        "explainFr": "« Kenkan » = Lire."
      },
      {
        "id": "tw-k3b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Twi?",
        "questionFr": "Comment dit-on « Écrire » en twi ?",
        "correctAnswer": "Kyerɛw",
        "options": [
          "Kyerɛw",
          "Adesua",
          "Pɛnsɛl",
          "Krataa"
        ],
        "explain": "\"Kyerɛw\" = Write.",
        "explainFr": "« Kyerɛw » = Écrire."
      },
      {
        "id": "tw-k3b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Paper, letter\" in Twi?",
        "questionFr": "Comment dit-on « Papier, lettre » en twi ?",
        "correctAnswer": "Krataa",
        "options": [
          "Krataa",
          "Kenkan",
          "Sua",
          "Kyerɛw"
        ],
        "explain": "\"Krataa\" = Paper, letter.",
        "explainFr": "« Krataa » = Papier, lettre."
      },
      {
        "id": "tw-k3b1-q16",
        "type": "multiple-choice",
        "question": "You need something to write with. What do you ask for?",
        "questionFr": "Il te faut de quoi écrire. Que demandes-tu ?",
        "correctAnswer": "Pɛnsɛl",
        "options": [
          "Pɛnsɛl",
          "Bɔɔl",
          "Brɔdeɛ",
          "Nnyina"
        ]
      },
      {
        "id": "tw-k3b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Twi?",
        "questionFr": "Comment dit-on « Crayon » en twi ?",
        "correctAnswer": "Pɛnsɛl",
        "options": [
          "Krataa",
          "Sua",
          "Pɛnsɛl",
          "Kyerɛw"
        ],
        "explain": "\"Pɛnsɛl\" = Pencil.",
        "explainFr": "« Pɛnsɛl » = Crayon."
      },
      {
        "id": "tw-k3b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Lesson, learning\" in Twi?",
        "questionFr": "Comment dit-on « Leçon, apprentissage » en twi ?",
        "correctAnswer": "Adesua",
        "options": [
          "Sua",
          "Adesua",
          "Kenkan",
          "Pɛnsɛl"
        ],
        "explain": "\"Adesua\" = Lesson, learning.",
        "explainFr": "« Adesua » = Leçon, apprentissage."
      },
      {
        "id": "tw-k3b1-q19",
        "type": "type-answer",
        "question": "Type \"Read\" in Twi",
        "questionFr": "Écris « Lire » en twi",
        "correctAnswer": "Kenkan",
        "explain": "\"Kenkan\" = Read.",
        "explainFr": "« Kenkan » = Lire."
      },
      {
        "id": "tw-k3b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Learn, study\" in Twi?",
        "questionFr": "Comment dit-on « Apprendre » en twi ?",
        "correctAnswer": "Sua",
        "options": [
          "Krataa",
          "Sua",
          "Kenkan",
          "Pɛnsɛl"
        ],
        "explain": "\"Sua\" = Learn, study.",
        "explainFr": "« Sua » = Apprendre."
      }
    ]
  },
  {
    "id": "tw-k3b-2",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Montie! Monyɛ dinn! Class commands",
    "titleFr": "Montie ! Monyɛ dinn ! Les ordres de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3b2-q1",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Monyɛ dinn!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Monyɛ dinn ! » Que veut-il ?",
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
        "id": "tw-k3b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Montie\" mean?",
        "questionFr": "Que veut dire « Montie » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Sit down (all of you)",
          "Well done, all",
          "Listen (all of you)",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Asseyez-vous",
          "Bravo à tous",
          "Écoutez",
          "Levez-vous"
        ],
        "explain": "\"Mon-\" = all of you: Montie = listen, everyone.",
        "explainFr": "« Mon- » = vous tous : Montie = écoutez."
      },
      {
        "id": "tw-k3b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Monyɛ dinn\" mean?",
        "questionFr": "Que veut dire « Monyɛ dinn » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Sit down (all of you)",
          "Be quiet (all of you)",
          "Well done",
          "Well done, all"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Asseyez-vous",
          "Taisez-vous",
          "Bravo",
          "Bravo à tous"
        ],
        "explain": "\"Monyɛ dinn\" = Be quiet (all of you).",
        "explainFr": "« Monyɛ dinn » = Taisez-vous."
      },
      {
        "id": "tw-k3b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Mo nsɔre\" mean?",
        "questionFr": "Que veut dire « Mo nsɔre » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Sit down (all of you)",
          "Stand up (all of you)",
          "Be quiet (all of you)",
          "Well done"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Asseyez-vous",
          "Levez-vous",
          "Taisez-vous",
          "Bravo"
        ],
        "explain": "\"Mo nsɔre\" = Stand up (all of you).",
        "explainFr": "« Mo nsɔre » = Levez-vous."
      },
      {
        "id": "tw-k3b2-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Mo nsɔre!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Mo nsɔre! »",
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
          "line": "Mo nsɔre!"
        }
      },
      {
        "id": "tw-k3b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Montena ase\" mean?",
        "questionFr": "Que veut dire « Montena ase » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Sit down (all of you)",
          "Be quiet (all of you)",
          "Well done",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Asseyez-vous",
          "Taisez-vous",
          "Bravo",
          "Levez-vous"
        ],
        "explain": "\"Montena ase\" = Sit down (all of you).",
        "explainFr": "« Montena ase » = Asseyez-vous."
      },
      {
        "id": "tw-k3b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Mo ne adwuma\" mean?",
        "questionFr": "Que veut dire « Mo ne adwuma » ?",
        "correctAnswer": "Well done, all",
        "options": [
          "Listen (all of you)",
          "Well done",
          "Well done, all",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Bravo à tous",
        "optionsFr": [
          "Écoutez",
          "Bravo",
          "Bravo à tous",
          "Levez-vous"
        ],
        "explain": "\"Mo ne adwuma\" = (you all) with the work: well done.",
        "explainFr": "« Mo ne adwuma » = bravo (pour le travail)."
      },
      {
        "id": "tw-k3b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Ayekoo\" mean?",
        "questionFr": "Que veut dire « Ayekoo » ?",
        "correctAnswer": "Well done",
        "options": [
          "Well done, all",
          "Well done",
          "Sit down (all of you)",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Bravo",
        "optionsFr": [
          "Bravo à tous",
          "Bravo",
          "Asseyez-vous",
          "Taisez-vous"
        ],
        "explain": "\"Ayekoo!\" = well done! The answer: \"Yaa yɛ!\"",
        "explainFr": "« Ayekoo ! » = bravo ! La réponse : « Yaa yɛ ! »"
      },
      {
        "id": "tw-k3b2-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Montena ase.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Montena ase. »",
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
          "line": "Montena ase.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "tw-k3b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Twi?",
        "questionFr": "Comment dit-on « Asseyez-vous » en twi ?",
        "correctAnswer": "Montena ase",
        "options": [
          "Mo nsɔre",
          "Montena ase",
          "Montie",
          "Mo ne adwuma"
        ],
        "explain": "\"Montena ase\" = Sit down (all of you).",
        "explainFr": "« Montena ase » = Asseyez-vous."
      },
      {
        "id": "tw-k3b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Well done\" in Twi?",
        "questionFr": "Comment dit-on « Bravo » en twi ?",
        "correctAnswer": "Ayekoo",
        "options": [
          "Ayekoo",
          "Mo nsɔre",
          "Montie",
          "Monyɛ dinn"
        ],
        "explain": "\"Ayekoo!\" = well done! The answer: \"Yaa yɛ!\"",
        "explainFr": "« Ayekoo ! » = bravo ! La réponse : « Yaa yɛ ! »"
      },
      {
        "id": "tw-k3b2-q12",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Twi",
        "questionFr": "Écris « Levez-vous » en twi",
        "correctAnswer": "Mo nsɔre",
        "explain": "\"Mo nsɔre\" = Stand up (all of you).",
        "explainFr": "« Mo nsɔre » = Levez-vous."
      },
      {
        "id": "tw-k3b2-q13",
        "type": "multiple-choice",
        "question": "You answer well. The teacher says \"Ayekoo!\" What do you answer?",
        "questionFr": "Tu réponds bien. L'enseignant dit « Ayekoo ! » Que réponds-tu ?",
        "correctAnswer": "Yaa yɛ",
        "options": [
          "Yaa yɛ",
          "Ayekoo",
          "Daabi",
          "Kafra"
        ],
        "talk": {
          "who": "elder",
          "line": "Ayekoo!",
          "wave": true,
          "reply": "Yaa yɛ!"
        }
      },
      {
        "id": "tw-k3b2-q14",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Twi",
        "questionFr": "Écris « Taisez-vous » en twi",
        "correctAnswer": "Monyɛ dinn",
        "explain": "\"Monyɛ dinn\" = Be quiet (all of you).",
        "explainFr": "« Monyɛ dinn » = Taisez-vous."
      },
      {
        "id": "tw-k3b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Twi?",
        "questionFr": "Comment dit-on « Taisez-vous » en twi ?",
        "correctAnswer": "Monyɛ dinn",
        "options": [
          "Ayekoo",
          "Mo ne adwuma",
          "Montena ase",
          "Monyɛ dinn"
        ],
        "explain": "\"Monyɛ dinn\" = Be quiet (all of you).",
        "explainFr": "« Monyɛ dinn » = Taisez-vous."
      },
      {
        "id": "tw-k3b2-q16",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Twi",
        "questionFr": "Écris « Écoutez » en twi",
        "correctAnswer": "Montie",
        "explain": "\"Mon-\" = all of you: Montie = listen, everyone.",
        "explainFr": "« Mon- » = vous tous : Montie = écoutez."
      },
      {
        "id": "tw-k3b2-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Montie! Kyerɛ bɔɔd no.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Montie! Kyerɛ bɔɔd no. »",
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
          "line": "Montie! Kyerɛ bɔɔd no."
        }
      },
      {
        "id": "tw-k3b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Well done, all\" in Twi?",
        "questionFr": "Comment dit-on « Bravo à tous » en twi ?",
        "correctAnswer": "Mo ne adwuma",
        "options": [
          "Ayekoo",
          "Mo nsɔre",
          "Montena ase",
          "Mo ne adwuma"
        ],
        "explain": "\"Mo ne adwuma\" = (you all) with the work: well done.",
        "explainFr": "« Mo ne adwuma » = bravo (pour le travail)."
      },
      {
        "id": "tw-k3b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Twi?",
        "questionFr": "Comment dit-on « Écoutez » en twi ?",
        "correctAnswer": "Montie",
        "options": [
          "Mo ne adwuma",
          "Ayekoo",
          "Monyɛ dinn",
          "Montie"
        ],
        "explain": "\"Mon-\" = all of you: Montie = listen, everyone.",
        "explainFr": "« Mon- » = vous tous : Montie = écoutez."
      },
      {
        "id": "tw-k3b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Twi?",
        "questionFr": "Comment dit-on « Levez-vous » en twi ?",
        "correctAnswer": "Mo nsɔre",
        "options": [
          "Ayekoo",
          "Montena ase",
          "Monyɛ dinn",
          "Mo nsɔre"
        ],
        "explain": "\"Mo nsɔre\" = Stand up (all of you).",
        "explainFr": "« Mo nsɔre » = Levez-vous."
      }
    ]
  },
  {
    "id": "tw-k3b-3",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Mennim: when you do not know",
    "titleFr": "Mennim : quand tu ne sais pas",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Mennim\" mean?",
        "questionFr": "Que veut dire « Mennim » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I know",
          "I have a question",
          "I don't know",
          "Slowly"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Je sais",
          "J'ai une question",
          "Je ne sais pas",
          "Doucement"
        ],
        "explain": "\"Menim\" = I know, \"mennim\" = I do not know.",
        "explainFr": "« Menim » = je sais, « mennim » = je ne sais pas."
      },
      {
        "id": "tw-k3b3-q2",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "Mennim",
        "options": [
          "Mennim",
          "Menim",
          "Ayekoo",
          "Medaase"
        ]
      },
      {
        "id": "tw-k3b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Menim\" mean?",
        "questionFr": "Que veut dire « Menim » ?",
        "correctAnswer": "I know",
        "options": [
          "I do not understand",
          "I have a question",
          "I know",
          "Say it again"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Je ne comprends pas",
          "J'ai une question",
          "Je sais",
          "Répète"
        ],
        "explain": "\"Menim\" = I know.",
        "explainFr": "« Menim » = Je sais."
      },
      {
        "id": "tw-k3b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Mente aseɛ\" mean?",
        "questionFr": "Que veut dire « Mente aseɛ » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "I do not understand",
          "Slowly",
          "I have a question",
          "I know"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne comprends pas",
          "Doucement",
          "J'ai une question",
          "Je sais"
        ],
        "explain": "\"Mente aseɛ\" = I do not understand.",
        "explainFr": "« Mente aseɛ » = Je ne comprends pas."
      },
      {
        "id": "tw-k3b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Mebisa asɛm\" mean?",
        "questionFr": "Que veut dire « Mebisa asɛm » ?",
        "correctAnswer": "I have a question",
        "options": [
          "I do not understand",
          "I have a question",
          "I don't know",
          "Slowly"
        ],
        "correctAnswerFr": "J'ai une question",
        "optionsFr": [
          "Je ne comprends pas",
          "J'ai une question",
          "Je ne sais pas",
          "Doucement"
        ],
        "explain": "\"Mebisa asɛm\" = I ask a thing.",
        "explainFr": "« Mebisa asɛm » = je pose une question."
      },
      {
        "id": "tw-k3b3-q6",
        "type": "multiple-choice",
        "question": "You put up your hand to ask something. What do you say?",
        "questionFr": "Tu lèves la main pour demander quelque chose. Que dis-tu ?",
        "correctAnswer": "Owura, mebisa asɛm",
        "options": [
          "Owura, mebisa asɛm",
          "Owura, da yie",
          "Owura, nante yie",
          "Owura, gye"
        ]
      },
      {
        "id": "tw-k3b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ka bio\" mean?",
        "questionFr": "Que veut dire « Ka bio » ?",
        "correctAnswer": "Say it again",
        "options": [
          "I have a question",
          "I know",
          "I do not understand",
          "Say it again"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "J'ai une question",
          "Je sais",
          "Je ne comprends pas",
          "Répète"
        ],
        "explain": "\"Ka bio\" = Say it again.",
        "explainFr": "« Ka bio » = Répète."
      },
      {
        "id": "tw-k3b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Brɛoo\" mean?",
        "questionFr": "Que veut dire « Brɛoo » ?",
        "correctAnswer": "Slowly",
        "options": [
          "I don't know",
          "Say it again",
          "I do not understand",
          "Slowly"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Je ne sais pas",
          "Répète",
          "Je ne comprends pas",
          "Doucement"
        ],
        "explain": "\"Brɛoo\" = Slowly.",
        "explainFr": "« Brɛoo » = Doucement."
      },
      {
        "id": "tw-k3b3-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Twi?",
        "questionFr": "Comment dit-on « Je sais » en twi ?",
        "correctAnswer": "Menim",
        "options": [
          "Mente aseɛ",
          "Brɛoo",
          "Mebisa asɛm",
          "Menim"
        ],
        "explain": "\"Menim\" = I know.",
        "explainFr": "« Menim » = Je sais."
      },
      {
        "id": "tw-k3b3-q10",
        "type": "multiple-choice",
        "question": "The teacher speaks too fast. What do you say?",
        "questionFr": "L'enseignant parle trop vite. Que dis-tu ?",
        "correctAnswer": "Mepa wo kyɛw, ka bio brɛoo",
        "options": [
          "Mepa wo kyɛw, ka bio brɛoo",
          "Mennim",
          "Ayekoo",
          "Monyɛ dinn"
        ]
      },
      {
        "id": "tw-k3b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Twi?",
        "questionFr": "Comment dit-on « J'ai une question » en twi ?",
        "correctAnswer": "Mebisa asɛm",
        "options": [
          "Brɛoo",
          "Mente aseɛ",
          "Ka bio",
          "Mebisa asɛm"
        ],
        "explain": "\"Mebisa asɛm\" = I ask a thing.",
        "explainFr": "« Mebisa asɛm » = je pose une question."
      },
      {
        "id": "tw-k3b3-q12",
        "type": "type-answer",
        "question": "Type \"I know\" in Twi",
        "questionFr": "Écris « Je sais » en twi",
        "correctAnswer": "Menim",
        "explain": "\"Menim\" = I know.",
        "explainFr": "« Menim » = Je sais."
      },
      {
        "id": "tw-k3b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Twi?",
        "questionFr": "Comment dit-on « Doucement » en twi ?",
        "correctAnswer": "Brɛoo",
        "options": [
          "Brɛoo",
          "Mente aseɛ",
          "Ka bio",
          "Menim"
        ],
        "explain": "\"Brɛoo\" = Slowly.",
        "explainFr": "« Brɛoo » = Doucement."
      },
      {
        "id": "tw-k3b3-q14",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "Mente aseɛ"
      },
      {
        "id": "tw-k3b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Twi?",
        "questionFr": "Comment dit-on « Répète » en twi ?",
        "correctAnswer": "Ka bio",
        "options": [
          "Mebisa asɛm",
          "Ka bio",
          "Menim",
          "Mente aseɛ"
        ],
        "explain": "\"Ka bio\" = Say it again.",
        "explainFr": "« Ka bio » = Répète."
      },
      {
        "id": "tw-k3b3-q16",
        "type": "type-answer",
        "question": "Type \"I don't know\" in Twi",
        "questionFr": "Écris « Je ne sais pas » en twi",
        "correctAnswer": "Mennim",
        "explain": "\"Menim\" = I know, \"mennim\" = I do not know.",
        "explainFr": "« Menim » = je sais, « mennim » = je ne sais pas."
      },
      {
        "id": "tw-k3b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Twi?",
        "questionFr": "Comment dit-on « Je ne sais pas » en twi ?",
        "correctAnswer": "Mennim",
        "options": [
          "Mente aseɛ",
          "Menim",
          "Mennim",
          "Mebisa asɛm"
        ],
        "explain": "\"Menim\" = I know, \"mennim\" = I do not know.",
        "explainFr": "« Menim » = je sais, « mennim » = je ne sais pas."
      },
      {
        "id": "tw-k3b3-q18",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "Menim",
        "options": [
          "Menim",
          "Mennim",
          "Mente aseɛ",
          "Ka bio"
        ]
      },
      {
        "id": "tw-k3b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Twi?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en twi ?",
        "correctAnswer": "Mente aseɛ",
        "options": [
          "Menim",
          "Brɛoo",
          "Mente aseɛ",
          "Mennim"
        ],
        "explain": "\"Mente aseɛ\" = I do not understand.",
        "explainFr": "« Mente aseɛ » = Je ne comprends pas."
      },
      {
        "id": "tw-k3b3-q20",
        "type": "type-answer",
        "question": "Type \"I do not understand\" in Twi",
        "questionFr": "Écris « Je ne comprends pas » en twi",
        "correctAnswer": "Mente aseɛ",
        "explain": "\"Mente aseɛ\" = I do not understand.",
        "explainFr": "« Mente aseɛ » = Je ne comprends pas."
      }
    ]
  },
  {
    "id": "tw-k3b-4",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Wowɔ pɛnsɛl? School things",
    "titleFr": "Wowɔ pɛnsɛl ? Les affaires d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3b4-q1",
        "type": "multiple-choice",
        "question": "Kwabena: \"Wowɔ pɛnsɛl?\" What does he ask?",
        "questionFr": "Kwabena : « Wowɔ pɛnsɛl ? » Que demande-t-il ?",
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
          "line": "Wowɔ pɛnsɛl?",
          "reply": "Aane, mewɔ!"
        }
      },
      {
        "id": "tw-k3b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Wowɔ pɛnsɛl?\" mean?",
        "questionFr": "Que veut dire « Wowɔ pɛnsɛl? » ?",
        "correctAnswer": "Do you have a pencil?",
        "options": [
          "Table, desk",
          "Break time",
          "Lend me",
          "Do you have a pencil?"
        ],
        "correctAnswerFr": "As-tu un crayon ?",
        "optionsFr": [
          "Table, bureau",
          "La récréation",
          "Prête-moi",
          "As-tu un crayon ?"
        ],
        "explain": "\"Wowɔ\" = you have.",
        "explainFr": "« Wowɔ » = tu as."
      },
      {
        "id": "tw-k3b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Mewɔ\" mean?",
        "questionFr": "Que veut dire « Mewɔ » ?",
        "correctAnswer": "I have",
        "options": [
          "Do you have a pencil?",
          "I have",
          "I don't have",
          "Lend me"
        ],
        "correctAnswerFr": "J'ai",
        "optionsFr": [
          "As-tu un crayon ?",
          "J'ai",
          "Je n'ai pas",
          "Prête-moi"
        ],
        "explain": "\"Mewɔ\" = I have.",
        "explainFr": "« Mewɔ » = J'ai."
      },
      {
        "id": "tw-k3b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Menni\" mean?",
        "questionFr": "Que veut dire « Menni » ?",
        "correctAnswer": "I don't have",
        "options": [
          "Break time",
          "Table, desk",
          "Do you have a pencil?",
          "I don't have"
        ],
        "correctAnswerFr": "Je n'ai pas",
        "optionsFr": [
          "La récréation",
          "Table, bureau",
          "As-tu un crayon ?",
          "Je n'ai pas"
        ],
        "explain": "\"Menni\" = I don't have.",
        "explainFr": "« Menni » = Je n'ai pas."
      },
      {
        "id": "tw-k3b4-q5",
        "type": "multiple-choice",
        "question": "You have no pencil. What do you answer?",
        "questionFr": "Tu n'as pas de crayon. Que réponds-tu ?",
        "correctAnswer": "Daabi, menni",
        "options": [
          "Daabi, menni",
          "Aane, mewɔ",
          "Menim",
          "Ayekoo"
        ]
      },
      {
        "id": "tw-k3b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Bosea me\" mean?",
        "questionFr": "Que veut dire « Bosea me » ?",
        "correctAnswer": "Lend me",
        "options": [
          "Table, desk",
          "Lend me",
          "Do you have a pencil?",
          "Break time"
        ],
        "correctAnswerFr": "Prête-moi",
        "optionsFr": [
          "Table, bureau",
          "Prête-moi",
          "As-tu un crayon ?",
          "La récréation"
        ],
        "explain": "\"Bosea me\" = Lend me.",
        "explainFr": "« Bosea me » = Prête-moi."
      },
      {
        "id": "tw-k3b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ɛpono\" mean?",
        "questionFr": "Que veut dire « Ɛpono » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "I have",
          "Table, desk",
          "Break time",
          "I don't have"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "J'ai",
          "Table, bureau",
          "La récréation",
          "Je n'ai pas"
        ],
        "explain": "\"Ɛpono\" = Table, desk.",
        "explainFr": "« Ɛpono » = Table, bureau."
      },
      {
        "id": "tw-k3b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Ahomegyeɛ\" mean?",
        "questionFr": "Que veut dire « Ahomegyeɛ » ?",
        "correctAnswer": "Break time",
        "options": [
          "I don't have",
          "Lend me",
          "Do you have a pencil?",
          "Break time"
        ],
        "correctAnswerFr": "La récréation",
        "optionsFr": [
          "Je n'ai pas",
          "Prête-moi",
          "As-tu un crayon ?",
          "La récréation"
        ],
        "explain": "\"Ahomegyeɛ\" = Break time.",
        "explainFr": "« Ahomegyeɛ » = La récréation."
      },
      {
        "id": "tw-k3b4-q9",
        "type": "multiple-choice",
        "question": "Ama: \"Bosea me wo pɛnsɛl.\" What does she want?",
        "questionFr": "Ama : « Bosea me wo pɛnsɛl. » Que veut-elle ?",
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
        "id": "tw-k3b4-q10",
        "type": "type-answer",
        "question": "Type \"I have\" in Twi",
        "questionFr": "Écris « J'ai » en twi",
        "correctAnswer": "Mewɔ",
        "explain": "\"Mewɔ\" = I have.",
        "explainFr": "« Mewɔ » = J'ai."
      },
      {
        "id": "tw-k3b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have\" in Twi?",
        "questionFr": "Comment dit-on « Je n'ai pas » en twi ?",
        "correctAnswer": "Menni",
        "options": [
          "Ɛpono",
          "Ahomegyeɛ",
          "Menni",
          "Bosea me"
        ],
        "explain": "\"Menni\" = I don't have.",
        "explainFr": "« Menni » = Je n'ai pas."
      },
      {
        "id": "tw-k3b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Twi?",
        "questionFr": "Comment dit-on « Prête-moi » en twi ?",
        "correctAnswer": "Bosea me",
        "options": [
          "Ɛpono",
          "Bosea me",
          "Mewɔ",
          "Ahomegyeɛ"
        ],
        "explain": "\"Bosea me\" = Lend me.",
        "explainFr": "« Bosea me » = Prête-moi."
      },
      {
        "id": "tw-k3b4-q13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fa wo kotokuo, ahomegyeɛ aduru.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fa wo kotokuo, ahomegyeɛ aduru. »",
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
        "explain": "\"Ahomegyeɛ aduru\" = break time has come.",
        "explainFr": "« Ahomegyeɛ aduru » = c'est la récréation.",
        "act": {
          "scene": "school",
          "line": "Fa wo kotokuo, ahomegyeɛ aduru."
        }
      },
      {
        "id": "tw-k3b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Break time\" in Twi?",
        "questionFr": "Comment dit-on « La récréation » en twi ?",
        "correctAnswer": "Ahomegyeɛ",
        "options": [
          "Ɛpono",
          "Menni",
          "Mewɔ",
          "Ahomegyeɛ"
        ],
        "explain": "\"Ahomegyeɛ\" = Break time.",
        "explainFr": "« Ahomegyeɛ » = La récréation."
      },
      {
        "id": "tw-k3b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Do you have a pencil?\" in Twi?",
        "questionFr": "Comment dit-on « As-tu un crayon ? » en twi ?",
        "correctAnswer": "Wowɔ pɛnsɛl?",
        "options": [
          "Mewɔ",
          "Menni",
          "Ahomegyeɛ",
          "Wowɔ pɛnsɛl?"
        ],
        "explain": "\"Wowɔ\" = you have.",
        "explainFr": "« Wowɔ » = tu as."
      },
      {
        "id": "tw-k3b4-q16",
        "type": "type-answer",
        "question": "Type \"Do you have a pencil?\" in Twi",
        "questionFr": "Écris « As-tu un crayon ? » en twi",
        "correctAnswer": "Wowɔ pɛnsɛl",
        "explain": "\"Wowɔ\" = you have.",
        "explainFr": "« Wowɔ » = tu as."
      },
      {
        "id": "tw-k3b4-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Popa bɔɔd no, mepa wo kyɛw.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Popa bɔɔd no, mepa wo kyɛw. »",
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
          "line": "Popa bɔɔd no, mepa wo kyɛw."
        }
      },
      {
        "id": "tw-k3b4-q18",
        "type": "type-answer",
        "question": "Type \"I don't have\" in Twi",
        "questionFr": "Écris « Je n'ai pas » en twi",
        "correctAnswer": "Menni",
        "explain": "\"Menni\" = I don't have.",
        "explainFr": "« Menni » = Je n'ai pas."
      },
      {
        "id": "tw-k3b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Twi?",
        "questionFr": "Comment dit-on « Table, bureau » en twi ?",
        "correctAnswer": "Ɛpono",
        "options": [
          "Ahomegyeɛ",
          "Ɛpono",
          "Mewɔ",
          "Menni"
        ],
        "explain": "\"Ɛpono\" = Table, desk.",
        "explainFr": "« Ɛpono » = Table, bureau."
      },
      {
        "id": "tw-k3b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I have\" in Twi?",
        "questionFr": "Comment dit-on « J'ai » en twi ?",
        "correctAnswer": "Mewɔ",
        "options": [
          "Mewɔ",
          "Menni",
          "Bosea me",
          "Wowɔ pɛnsɛl?"
        ],
        "explain": "\"Mewɔ\" = I have.",
        "explainFr": "« Mewɔ » = J'ai."
      }
    ]
  },
  {
    "id": "tw-k3b-5",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the classroom chest",
    "titleFr": "Révision : le coffre de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Menni\" mean?",
        "questionFr": "Que veut dire « Menni » ?",
        "correctAnswer": "I don't have",
        "options": [
          "Break time",
          "Table, desk",
          "Do you have a pencil?",
          "I don't have"
        ],
        "correctAnswerFr": "Je n'ai pas",
        "optionsFr": [
          "La récréation",
          "Table, bureau",
          "As-tu un crayon ?",
          "Je n'ai pas"
        ],
        "explain": "\"Menni\" = I don't have.",
        "explainFr": "« Menni » = Je n'ai pas."
      },
      {
        "id": "tw-k3b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Monyɛ dinn\" mean?",
        "questionFr": "Que veut dire « Monyɛ dinn » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Sit down (all of you)",
          "Be quiet (all of you)",
          "Well done",
          "Well done, all"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Asseyez-vous",
          "Taisez-vous",
          "Bravo",
          "Bravo à tous"
        ],
        "explain": "\"Monyɛ dinn\" = Be quiet (all of you).",
        "explainFr": "« Monyɛ dinn » = Taisez-vous."
      },
      {
        "id": "tw-k3b5-q3",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Popa bɔɔd no, mepa wo kyɛw.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Popa bɔɔd no, mepa wo kyɛw. »",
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
          "line": "Popa bɔɔd no, mepa wo kyɛw."
        }
      },
      {
        "id": "tw-k3b5-q4",
        "type": "multiple-choice",
        "question": "What does \"Brɛoo\" mean?",
        "questionFr": "Que veut dire « Brɛoo » ?",
        "correctAnswer": "Slowly",
        "options": [
          "I don't know",
          "Say it again",
          "I do not understand",
          "Slowly"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Je ne sais pas",
          "Répète",
          "Je ne comprends pas",
          "Doucement"
        ],
        "explain": "\"Brɛoo\" = Slowly.",
        "explainFr": "« Brɛoo » = Doucement."
      },
      {
        "id": "tw-k3b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have\" in Twi?",
        "questionFr": "Comment dit-on « Je n'ai pas » en twi ?",
        "correctAnswer": "Menni",
        "options": [
          "Ɛpono",
          "Ahomegyeɛ",
          "Menni",
          "Bosea me"
        ],
        "explain": "\"Menni\" = I don't have.",
        "explainFr": "« Menni » = Je n'ai pas."
      },
      {
        "id": "tw-k3b5-q6",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Montena ase.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Montena ase. »",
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
          "line": "Montena ase.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "tw-k3b5-q7",
        "type": "type-answer",
        "question": "Type \"Read\" in Twi",
        "questionFr": "Écris « Lire » en twi",
        "correctAnswer": "Kenkan",
        "explain": "\"Kenkan\" = Read.",
        "explainFr": "« Kenkan » = Lire."
      },
      {
        "id": "tw-k3b5-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bue wo nwoma, na kenkan.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bue wo nwoma, na kenkan. »",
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
          "line": "Bue wo nwoma, na kenkan."
        }
      },
      {
        "id": "tw-k3b5-q9",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "Menim",
        "options": [
          "Menim",
          "Mennim",
          "Mente aseɛ",
          "Ka bio"
        ]
      },
      {
        "id": "tw-k3b5-q10",
        "type": "multiple-choice",
        "question": "What does \"Mennim\" mean?",
        "questionFr": "Que veut dire « Mennim » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I know",
          "I have a question",
          "I don't know",
          "Slowly"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Je sais",
          "J'ai une question",
          "Je ne sais pas",
          "Doucement"
        ],
        "explain": "\"Menim\" = I know, \"mennim\" = I do not know.",
        "explainFr": "« Menim » = je sais, « mennim » = je ne sais pas."
      },
      {
        "id": "tw-k3b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Twi?",
        "questionFr": "Comment dit-on « Répète » en twi ?",
        "correctAnswer": "Ka bio",
        "options": [
          "Mebisa asɛm",
          "Ka bio",
          "Menim",
          "Mente aseɛ"
        ],
        "explain": "\"Ka bio\" = Say it again.",
        "explainFr": "« Ka bio » = Répète."
      },
      {
        "id": "tw-k3b5-q12",
        "type": "multiple-choice",
        "question": "What does \"Kenkan\" mean?",
        "questionFr": "Que veut dire « Kenkan » ?",
        "correctAnswer": "Read",
        "options": [
          "Paper, letter",
          "Read",
          "Lesson, learning",
          "Write"
        ],
        "correctAnswerFr": "Lire",
        "optionsFr": [
          "Papier, lettre",
          "Lire",
          "Leçon, apprentissage",
          "Écrire"
        ],
        "explain": "\"Kenkan\" = Read.",
        "explainFr": "« Kenkan » = Lire."
      },
      {
        "id": "tw-k3b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Well done, all\" in Twi?",
        "questionFr": "Comment dit-on « Bravo à tous » en twi ?",
        "correctAnswer": "Mo ne adwuma",
        "options": [
          "Ayekoo",
          "Mo nsɔre",
          "Montena ase",
          "Mo ne adwuma"
        ],
        "explain": "\"Mo ne adwuma\" = (you all) with the work: well done.",
        "explainFr": "« Mo ne adwuma » = bravo (pour le travail)."
      },
      {
        "id": "tw-k3b5-q14",
        "type": "multiple-choice",
        "question": "What does \"Mewɔ\" mean?",
        "questionFr": "Que veut dire « Mewɔ » ?",
        "correctAnswer": "I have",
        "options": [
          "Do you have a pencil?",
          "I have",
          "I don't have",
          "Lend me"
        ],
        "correctAnswerFr": "J'ai",
        "optionsFr": [
          "As-tu un crayon ?",
          "J'ai",
          "Je n'ai pas",
          "Prête-moi"
        ],
        "explain": "\"Mewɔ\" = I have.",
        "explainFr": "« Mewɔ » = J'ai."
      },
      {
        "id": "tw-k3b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Twi?",
        "questionFr": "Comment dit-on « Écrire » en twi ?",
        "correctAnswer": "Kyerɛw",
        "options": [
          "Kyerɛw",
          "Adesua",
          "Pɛnsɛl",
          "Krataa"
        ],
        "explain": "\"Kyerɛw\" = Write.",
        "explainFr": "« Kyerɛw » = Écrire."
      },
      {
        "id": "tw-k3b5-q16",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Twi",
        "questionFr": "Écris « Taisez-vous » en twi",
        "correctAnswer": "Monyɛ dinn",
        "explain": "\"Monyɛ dinn\" = Be quiet (all of you).",
        "explainFr": "« Monyɛ dinn » = Taisez-vous."
      },
      {
        "id": "tw-k3b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Twi?",
        "questionFr": "Comment dit-on « Table, bureau » en twi ?",
        "correctAnswer": "Ɛpono",
        "options": [
          "Ahomegyeɛ",
          "Ɛpono",
          "Mewɔ",
          "Menni"
        ],
        "explain": "\"Ɛpono\" = Table, desk.",
        "explainFr": "« Ɛpono » = Table, bureau."
      },
      {
        "id": "tw-k3b5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Twi?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en twi ?",
        "correctAnswer": "Mente aseɛ",
        "options": [
          "Menim",
          "Brɛoo",
          "Mente aseɛ",
          "Mennim"
        ],
        "explain": "\"Mente aseɛ\" = I do not understand.",
        "explainFr": "« Mente aseɛ » = Je ne comprends pas."
      },
      {
        "id": "tw-k3b5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Twi?",
        "questionFr": "Comment dit-on « Écoutez » en twi ?",
        "correctAnswer": "Montie",
        "options": [
          "Mo ne adwuma",
          "Ayekoo",
          "Monyɛ dinn",
          "Montie"
        ],
        "explain": "\"Mon-\" = all of you: Montie = listen, everyone.",
        "explainFr": "« Mon- » = vous tous : Montie = écoutez."
      },
      {
        "id": "tw-k3b5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Paper, letter\" in Twi?",
        "questionFr": "Comment dit-on « Papier, lettre » en twi ?",
        "correctAnswer": "Krataa",
        "options": [
          "Krataa",
          "Kenkan",
          "Sua",
          "Kyerɛw"
        ],
        "explain": "\"Krataa\" = Paper, letter.",
        "explainFr": "« Krataa » = Papier, lettre."
      }
    ]
  },
  {
    "id": "tw-k3b-6",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A school day",
    "titleFr": "Une journée d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3b6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Montie! Mo nsɔre!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Montie! Mo nsɔre! »",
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
          "line": "Montie! Mo nsɔre!"
        }
      },
      {
        "id": "tw-k3b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Montie\" mean?",
        "questionFr": "Que veut dire « Montie » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Sit down (all of you)",
          "Well done, all",
          "Listen (all of you)",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Asseyez-vous",
          "Bravo à tous",
          "Écoutez",
          "Levez-vous"
        ],
        "explain": "\"Mon-\" = all of you: Montie = listen, everyone.",
        "explainFr": "« Mon- » = vous tous : Montie = écoutez."
      },
      {
        "id": "tw-k3b6-q3",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Monyɛ dinn!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Monyɛ dinn ! » Que veut-il ?",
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
        "id": "tw-k3b6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Montena ase, na bue mo nwoma.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Montena ase, na bue mo nwoma. »",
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
          "line": "Montena ase, na bue mo nwoma."
        }
      },
      {
        "id": "tw-k3b6-q5",
        "type": "multiple-choice",
        "question": "What does \"Wowɔ pɛnsɛl?\" mean?",
        "questionFr": "Que veut dire « Wowɔ pɛnsɛl? » ?",
        "correctAnswer": "Do you have a pencil?",
        "options": [
          "Table, desk",
          "Break time",
          "Lend me",
          "Do you have a pencil?"
        ],
        "correctAnswerFr": "As-tu un crayon ?",
        "optionsFr": [
          "Table, bureau",
          "La récréation",
          "Prête-moi",
          "As-tu un crayon ?"
        ],
        "explain": "\"Wowɔ\" = you have.",
        "explainFr": "« Wowɔ » = tu as."
      },
      {
        "id": "tw-k3b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Twi?",
        "questionFr": "Comment dit-on « Crayon » en twi ?",
        "correctAnswer": "Pɛnsɛl",
        "options": [
          "Krataa",
          "Sua",
          "Pɛnsɛl",
          "Kyerɛw"
        ],
        "explain": "\"Pɛnsɛl\" = Pencil.",
        "explainFr": "« Pɛnsɛl » = Crayon."
      },
      {
        "id": "tw-k3b6-q7",
        "type": "multiple-choice",
        "question": "Ama has no pencil. What does she ask you?",
        "questionFr": "Ama n'a pas de crayon. Que te demande-t-elle ?",
        "correctAnswer": "Bosea me wo pɛnsɛl",
        "options": [
          "Bosea me wo pɛnsɛl",
          "Monyɛ dinn",
          "Ayekoo",
          "Mennim"
        ]
      },
      {
        "id": "tw-k3b6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"I have\" in Twi?",
        "questionFr": "Comment dit-on « J'ai » en twi ?",
        "correctAnswer": "Mewɔ",
        "options": [
          "Mewɔ",
          "Menni",
          "Bosea me",
          "Wowɔ pɛnsɛl?"
        ],
        "explain": "\"Mewɔ\" = I have.",
        "explainFr": "« Mewɔ » = J'ai."
      },
      {
        "id": "tw-k3b6-q9",
        "type": "multiple-choice",
        "question": "What does \"Krataa\" mean?",
        "questionFr": "Que veut dire « Krataa » ?",
        "correctAnswer": "Paper, letter",
        "options": [
          "Write",
          "Learn, study",
          "Pencil",
          "Paper, letter"
        ],
        "correctAnswerFr": "Papier, lettre",
        "optionsFr": [
          "Écrire",
          "Apprendre",
          "Crayon",
          "Papier, lettre"
        ],
        "explain": "\"Krataa\" = Paper, letter.",
        "explainFr": "« Krataa » = Papier, lettre."
      },
      {
        "id": "tw-k3b6-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kyerɛw wo din wɔ bɔɔd no so.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kyerɛw wo din wɔ bɔɔd no so. »",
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
          "line": "Kyerɛw wo din wɔ bɔɔd no so.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "tw-k3b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Twi?",
        "questionFr": "Comment dit-on « Écrire » en twi ?",
        "correctAnswer": "Kyerɛw",
        "options": [
          "Kyerɛw",
          "Adesua",
          "Pɛnsɛl",
          "Krataa"
        ],
        "explain": "\"Kyerɛw\" = Write.",
        "explainFr": "« Kyerɛw » = Écrire."
      },
      {
        "id": "tw-k3b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Twi?",
        "questionFr": "Comment dit-on « Je ne sais pas » en twi ?",
        "correctAnswer": "Mennim",
        "options": [
          "Mente aseɛ",
          "Menim",
          "Mennim",
          "Mebisa asɛm"
        ],
        "explain": "\"Menim\" = I know, \"mennim\" = I do not know.",
        "explainFr": "« Menim » = je sais, « mennim » = je ne sais pas."
      },
      {
        "id": "tw-k3b6-q13",
        "type": "multiple-choice",
        "question": "The teacher: \"Ayekoo!\" You answer:",
        "questionFr": "L'enseignant : « Ayekoo ! » Tu réponds :",
        "correctAnswer": "Yaa yɛ",
        "options": [
          "Yaa yɛ",
          "Ayekoo",
          "Kafra",
          "Daabi"
        ]
      },
      {
        "id": "tw-k3b6-q14",
        "type": "multiple-choice",
        "question": "You put up your hand to ask something. What do you say?",
        "questionFr": "Tu lèves la main pour demander quelque chose. Que dis-tu ?",
        "correctAnswer": "Owura, mebisa asɛm",
        "options": [
          "Owura, mebisa asɛm",
          "Owura, da yie",
          "Owura, nante yie",
          "Owura, gye"
        ]
      },
      {
        "id": "tw-k3b6-q15",
        "type": "multiple-choice",
        "question": "Ama: \"Bosea me wo pɛnsɛl.\" What does she want?",
        "questionFr": "Ama : « Bosea me wo pɛnsɛl. » Que veut-elle ?",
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
        "id": "tw-k3b6-q16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ahomegyeɛ! Fa wo kotokuo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Ahomegyeɛ! Fa wo kotokuo. »",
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
          "line": "Ahomegyeɛ! Fa wo kotokuo."
        }
      },
      {
        "id": "tw-k3b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Monyɛ dinn\" mean?",
        "questionFr": "Que veut dire « Monyɛ dinn » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Sit down (all of you)",
          "Be quiet (all of you)",
          "Well done",
          "Well done, all"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Asseyez-vous",
          "Taisez-vous",
          "Bravo",
          "Bravo à tous"
        ],
        "explain": "\"Monyɛ dinn\" = Be quiet (all of you).",
        "explainFr": "« Monyɛ dinn » = Taisez-vous."
      },
      {
        "id": "tw-k3b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Paper, letter\" in Twi?",
        "questionFr": "Comment dit-on « Papier, lettre » en twi ?",
        "correctAnswer": "Krataa",
        "options": [
          "Krataa",
          "Kenkan",
          "Sua",
          "Kyerɛw"
        ],
        "explain": "\"Krataa\" = Paper, letter.",
        "explainFr": "« Krataa » = Papier, lettre."
      },
      {
        "id": "tw-k3b6-q19",
        "type": "multiple-choice",
        "question": "What does \"Mo nsɔre\" mean?",
        "questionFr": "Que veut dire « Mo nsɔre » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Sit down (all of you)",
          "Stand up (all of you)",
          "Be quiet (all of you)",
          "Well done"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Asseyez-vous",
          "Levez-vous",
          "Taisez-vous",
          "Bravo"
        ],
        "explain": "\"Mo nsɔre\" = Stand up (all of you).",
        "explainFr": "« Mo nsɔre » = Levez-vous."
      },
      {
        "id": "tw-k3b6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Twi?",
        "questionFr": "Comment dit-on « Taisez-vous » en twi ?",
        "correctAnswer": "Monyɛ dinn",
        "options": [
          "Ayekoo",
          "Mo ne adwuma",
          "Montena ase",
          "Monyɛ dinn"
        ],
        "explain": "\"Monyɛ dinn\" = Be quiet (all of you).",
        "explainFr": "« Monyɛ dinn » = Taisez-vous."
      }
    ]
  },
  {
    "id": "tw-k3b-7",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The classroom test",
    "titleFr": "L'épreuve de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3b7-q1",
        "type": "multiple-choice",
        "question": "The classroom test. The teacher asks a word you do not know. Best answer?",
        "questionFr": "L'épreuve de la classe. L'enseignant demande un mot que tu ne connais pas. Meilleure réponse ?",
        "correctAnswer": "Mennim, mepa wo kyɛw ka bio",
        "options": [
          "Mennim, mepa wo kyɛw ka bio",
          "Ayekoo",
          "Monyɛ dinn",
          "Nante yie"
        ],
        "talk": {
          "who": "elder",
          "line": "Ɛdeɛn ne \"dua\"?"
        }
      },
      {
        "id": "tw-k3b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Adesua\" mean?",
        "questionFr": "Que veut dire « Adesua » ?",
        "correctAnswer": "Lesson, learning",
        "options": [
          "Paper, letter",
          "Lesson, learning",
          "Learn, study",
          "Pencil"
        ],
        "correctAnswerFr": "Leçon, apprentissage",
        "optionsFr": [
          "Papier, lettre",
          "Leçon, apprentissage",
          "Apprendre",
          "Crayon"
        ],
        "explain": "\"Adesua\" = Lesson, learning.",
        "explainFr": "« Adesua » = Leçon, apprentissage."
      },
      {
        "id": "tw-k3b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Paper, letter\" in Twi?",
        "questionFr": "Comment dit-on « Papier, lettre » en twi ?",
        "correctAnswer": "Krataa",
        "options": [
          "Krataa",
          "Kenkan",
          "Sua",
          "Kyerɛw"
        ],
        "explain": "\"Krataa\" = Paper, letter.",
        "explainFr": "« Krataa » = Papier, lettre."
      },
      {
        "id": "tw-k3b7-m3",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Twi",
        "questionFr": "Écris « Écoutez » en twi",
        "correctAnswer": "Montie",
        "explain": "\"Mon-\" = all of you: Montie = listen, everyone.",
        "explainFr": "« Mon- » = vous tous : Montie = écoutez."
      },
      {
        "id": "tw-k3b7-m4",
        "type": "type-answer",
        "question": "Type \"Learn, study\" in Twi",
        "questionFr": "Écris « Apprendre » en twi",
        "correctAnswer": "Sua",
        "explain": "\"Sua\" = Learn, study.",
        "explainFr": "« Sua » = Apprendre."
      },
      {
        "id": "tw-k3b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Mennim\" mean?",
        "questionFr": "Que veut dire « Mennim » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I know",
          "I have a question",
          "I don't know",
          "Slowly"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Je sais",
          "J'ai une question",
          "Je ne sais pas",
          "Doucement"
        ],
        "explain": "\"Menim\" = I know, \"mennim\" = I do not know.",
        "explainFr": "« Menim » = je sais, « mennim » = je ne sais pas."
      },
      {
        "id": "tw-k3b7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Twi?",
        "questionFr": "Comment dit-on « Prête-moi » en twi ?",
        "correctAnswer": "Bosea me",
        "options": [
          "Ɛpono",
          "Bosea me",
          "Mewɔ",
          "Ahomegyeɛ"
        ],
        "explain": "\"Bosea me\" = Lend me.",
        "explainFr": "« Bosea me » = Prête-moi."
      },
      {
        "id": "tw-k3b7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Twi?",
        "questionFr": "Comment dit-on « Je ne sais pas » en twi ?",
        "correctAnswer": "Mennim",
        "options": [
          "Mente aseɛ",
          "Menim",
          "Mennim",
          "Mebisa asɛm"
        ],
        "explain": "\"Menim\" = I know, \"mennim\" = I do not know.",
        "explainFr": "« Menim » = je sais, « mennim » = je ne sais pas."
      },
      {
        "id": "tw-k3b7-m8",
        "type": "type-answer",
        "question": "Type \"Do you have a pencil?\" in Twi",
        "questionFr": "Écris « As-tu un crayon ? » en twi",
        "correctAnswer": "Wowɔ pɛnsɛl",
        "explain": "\"Wowɔ\" = you have.",
        "explainFr": "« Wowɔ » = tu as."
      },
      {
        "id": "tw-k3b7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Twi?",
        "questionFr": "Comment dit-on « Table, bureau » en twi ?",
        "correctAnswer": "Ɛpono",
        "options": [
          "Ahomegyeɛ",
          "Ɛpono",
          "Mewɔ",
          "Menni"
        ],
        "explain": "\"Ɛpono\" = Table, desk.",
        "explainFr": "« Ɛpono » = Table, bureau."
      },
      {
        "id": "tw-k3b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Kyerɛw\" mean?",
        "questionFr": "Que veut dire « Kyerɛw » ?",
        "correctAnswer": "Write",
        "options": [
          "Lesson, learning",
          "Write",
          "Read",
          "Pencil"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Leçon, apprentissage",
          "Écrire",
          "Lire",
          "Crayon"
        ],
        "explain": "\"Kyerɛw\" = Write.",
        "explainFr": "« Kyerɛw » = Écrire."
      },
      {
        "id": "tw-k3b7-m11",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Monyɛ dinn!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Monyɛ dinn ! » Que veut-il ?",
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
        "id": "tw-k3b7-m12",
        "type": "multiple-choice",
        "question": "What does \"Menni\" mean?",
        "questionFr": "Que veut dire « Menni » ?",
        "correctAnswer": "I don't have",
        "options": [
          "Break time",
          "Table, desk",
          "Do you have a pencil?",
          "I don't have"
        ],
        "correctAnswerFr": "Je n'ai pas",
        "optionsFr": [
          "La récréation",
          "Table, bureau",
          "As-tu un crayon ?",
          "Je n'ai pas"
        ],
        "explain": "\"Menni\" = I don't have.",
        "explainFr": "« Menni » = Je n'ai pas."
      },
      {
        "id": "tw-k3b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Twi?",
        "questionFr": "Comment dit-on « Asseyez-vous » en twi ?",
        "correctAnswer": "Montena ase",
        "options": [
          "Mo nsɔre",
          "Montena ase",
          "Montie",
          "Mo ne adwuma"
        ],
        "explain": "\"Montena ase\" = Sit down (all of you).",
        "explainFr": "« Montena ase » = Asseyez-vous."
      },
      {
        "id": "tw-k3b7-m14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Montena ase, na bue mo nwoma.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Montena ase, na bue mo nwoma. »",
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
          "line": "Montena ase, na bue mo nwoma."
        }
      },
      {
        "id": "tw-k3b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Twi?",
        "questionFr": "Comment dit-on « Je sais » en twi ?",
        "correctAnswer": "Menim",
        "options": [
          "Mente aseɛ",
          "Brɛoo",
          "Mebisa asɛm",
          "Menim"
        ],
        "explain": "\"Menim\" = I know.",
        "explainFr": "« Menim » = Je sais."
      },
      {
        "id": "tw-k3b7-m16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Montie! Mo nsɔre!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Montie! Mo nsɔre! »",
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
          "line": "Montie! Mo nsɔre!"
        }
      },
      {
        "id": "tw-k3b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Twi?",
        "questionFr": "Comment dit-on « Taisez-vous » en twi ?",
        "correctAnswer": "Monyɛ dinn",
        "options": [
          "Ayekoo",
          "Mo ne adwuma",
          "Montena ase",
          "Monyɛ dinn"
        ],
        "explain": "\"Monyɛ dinn\" = Be quiet (all of you).",
        "explainFr": "« Monyɛ dinn » = Taisez-vous."
      },
      {
        "id": "tw-k3b7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Twi?",
        "questionFr": "Comment dit-on « Doucement » en twi ?",
        "correctAnswer": "Brɛoo",
        "options": [
          "Brɛoo",
          "Mente aseɛ",
          "Ka bio",
          "Menim"
        ],
        "explain": "\"Brɛoo\" = Slowly.",
        "explainFr": "« Brɛoo » = Doucement."
      },
      {
        "id": "tw-k3b7-q20",
        "type": "multiple-choice",
        "question": "The teacher smiles: \"Wosua adeɛ yie!\" What does he say?",
        "questionFr": "L'enseignant sourit : « Wosua adeɛ yie ! » Que dit-il ?",
        "correctAnswer": "You learn well!",
        "options": [
          "You learn well!",
          "You are late!",
          "Go home!",
          "Be quiet!"
        ],
        "correctAnswerFr": "Tu apprends bien !",
        "optionsFr": [
          "Tu apprends bien !",
          "Tu es en retard !",
          "Rentre !",
          "Tais-toi !"
        ],
        "talk": {
          "who": "elder",
          "line": "Wosua adeɛ yie!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "tw-k3c-1",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Dubaako: numbers 8-15",
    "titleFr": "Dubaako : les nombres 8-15",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3c1-q1",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Twi?",
        "questionFr": "Comment se forme « onze » en twi ?",
        "correctAnswer": "Ten + one: dubaako",
        "options": [
          "Ten + one: dubaako",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix + un : dubaako",
        "optionsFr": [
          "Dix + un : dubaako",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "tw-k3c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Dubaako\" mean?",
        "questionFr": "Que veut dire « Dubaako » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Eleven",
          "Fifteen",
          "Fourteen",
          "Eight"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Onze",
          "Quinze",
          "Quatorze",
          "Huit"
        ],
        "explain": "\"Du-baako\" = ten-one: eleven.",
        "explainFr": "« Du-baako » = dix-un : onze."
      },
      {
        "id": "tw-k3c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Dummienu\" mean?",
        "questionFr": "Que veut dire « Dummienu » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Thirteen",
          "Twelve",
          "Fourteen",
          "Fifteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Treize",
          "Douze",
          "Quatorze",
          "Quinze"
        ],
        "explain": "\"Dummienu\" = Twelve.",
        "explainFr": "« Dummienu » = Douze."
      },
      {
        "id": "tw-k3c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Dummiɛnsa\" mean?",
        "questionFr": "Que veut dire « Dummiɛnsa » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Fifteen",
          "Twelve",
          "Thirteen",
          "Eleven"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Quinze",
          "Douze",
          "Treize",
          "Onze"
        ],
        "explain": "\"Dummiɛnsa\" = Thirteen.",
        "explainFr": "« Dummiɛnsa » = Treize."
      },
      {
        "id": "tw-k3c1-q5",
        "type": "multiple-choice",
        "question": "Ama asks: \"Ma me brɔdeɛ nwɔtwe.\" Give the right number.",
        "questionFr": "Ama demande : « Ma me brɔdeɛ nwɔtwe. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Nwɔtwe\" = eight.",
        "explainFr": "« Nwɔtwe » = huit.",
        "act": {
          "scene": "food",
          "line": "Ma me brɔdeɛ nwɔtwe.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "tw-k3c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Dunan\" mean?",
        "questionFr": "Que veut dire « Dunan » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Fifteen",
          "Eleven",
          "Fourteen",
          "Twelve"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Quinze",
          "Onze",
          "Quatorze",
          "Douze"
        ],
        "explain": "\"Dunan\" = Fourteen.",
        "explainFr": "« Dunan » = Quatorze."
      },
      {
        "id": "tw-k3c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Dunum\" mean?",
        "questionFr": "Que veut dire « Dunum » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Fifteen",
          "Twelve",
          "Fourteen",
          "Eight"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Quinze",
          "Douze",
          "Quatorze",
          "Huit"
        ],
        "explain": "\"Dunum\" = Fifteen.",
        "explainFr": "« Dunum » = Quinze."
      },
      {
        "id": "tw-k3c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Nwɔtwe\" mean?",
        "questionFr": "Que veut dire « Nwɔtwe » ?",
        "correctAnswer": "Eight",
        "options": [
          "Thirteen",
          "Twelve",
          "Fifteen",
          "Eight"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Treize",
          "Douze",
          "Quinze",
          "Huit"
        ],
        "explain": "\"Nwɔtwe\" = Eight.",
        "explainFr": "« Nwɔtwe » = Huit."
      },
      {
        "id": "tw-k3c1-q9",
        "type": "multiple-choice",
        "question": "Nana Owusu asks: \"Mako nkron, mepa wo kyɛw.\" Give the right number.",
        "questionFr": "Nana Owusu demande : « Mako nkron, mepa wo kyɛw. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Nkron\" = nine.",
        "explainFr": "« Nkron » = neuf.",
        "act": {
          "scene": "food",
          "line": "Mako nkron, mepa wo kyɛw.",
          "npc": "elder",
          "count": "pepper"
        }
      },
      {
        "id": "tw-k3c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Twi?",
        "questionFr": "Comment dit-on « Huit » en twi ?",
        "correctAnswer": "Nwɔtwe",
        "options": [
          "Dunum",
          "Dummiɛnsa",
          "Dubaako",
          "Nwɔtwe"
        ],
        "explain": "\"Nwɔtwe\" = Eight.",
        "explainFr": "« Nwɔtwe » = Huit."
      },
      {
        "id": "tw-k3c1-q11",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Twi",
        "questionFr": "Écris « Douze » en twi",
        "correctAnswer": "Dummienu",
        "explain": "\"Dummienu\" = Twelve.",
        "explainFr": "« Dummienu » = Douze."
      },
      {
        "id": "tw-k3c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Twi?",
        "questionFr": "Comment dit-on « Treize » en twi ?",
        "correctAnswer": "Dummiɛnsa",
        "options": [
          "Nwɔtwe",
          "Dubaako",
          "Dummiɛnsa",
          "Dunan"
        ],
        "explain": "\"Dummiɛnsa\" = Thirteen.",
        "explainFr": "« Dummiɛnsa » = Treize."
      },
      {
        "id": "tw-k3c1-q13",
        "type": "multiple-choice",
        "question": "What is \"dummienu\"?",
        "questionFr": "Que vaut « dummienu » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "tw-k3c1-q14",
        "type": "type-answer",
        "question": "Type \"Thirteen\" in Twi",
        "questionFr": "Écris « Treize » en twi",
        "correctAnswer": "Dummiɛnsa",
        "explain": "\"Dummiɛnsa\" = Thirteen.",
        "explainFr": "« Dummiɛnsa » = Treize."
      },
      {
        "id": "tw-k3c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Twi?",
        "questionFr": "Comment dit-on « Quatorze » en twi ?",
        "correctAnswer": "Dunan",
        "options": [
          "Dubaako",
          "Dunan",
          "Nwɔtwe",
          "Dummiɛnsa"
        ],
        "explain": "\"Dunan\" = Fourteen.",
        "explainFr": "« Dunan » = Quatorze."
      },
      {
        "id": "tw-k3c1-q16",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Twi",
        "questionFr": "Écris « Onze » en twi",
        "correctAnswer": "Dubaako",
        "explain": "\"Du-baako\" = ten-one: eleven.",
        "explainFr": "« Du-baako » = dix-un : onze."
      },
      {
        "id": "tw-k3c1-q17",
        "type": "multiple-choice",
        "question": "Ama asks: \"Fa prɛte du bra.\" Give the right number.",
        "questionFr": "Ama demande : « Fa prɛte du bra. » Donne le bon nombre.",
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
          "line": "Fa prɛte du bra.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "tw-k3c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Twi?",
        "questionFr": "Comment dit-on « Douze » en twi ?",
        "correctAnswer": "Dummienu",
        "options": [
          "Nwɔtwe",
          "Dunan",
          "Dummiɛnsa",
          "Dummienu"
        ],
        "explain": "\"Dummienu\" = Twelve.",
        "explainFr": "« Dummienu » = Douze."
      },
      {
        "id": "tw-k3c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Twi?",
        "questionFr": "Comment dit-on « Onze » en twi ?",
        "correctAnswer": "Dubaako",
        "options": [
          "Dummiɛnsa",
          "Dunan",
          "Dunum",
          "Dubaako"
        ],
        "explain": "\"Du-baako\" = ten-one: eleven.",
        "explainFr": "« Du-baako » = dix-un : onze."
      },
      {
        "id": "tw-k3c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Twi?",
        "questionFr": "Comment dit-on « Quinze » en twi ?",
        "correctAnswer": "Dunum",
        "options": [
          "Dunum",
          "Dunan",
          "Dubaako",
          "Nwɔtwe"
        ],
        "explain": "\"Dunum\" = Fifteen.",
        "explainFr": "« Dunum » = Quinze."
      }
    ]
  },
  {
    "id": "tw-k3c-2",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Aduonu: numbers to twenty",
    "titleFr": "Aduonu : les nombres jusqu'à vingt",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3c2-q1",
        "type": "multiple-choice",
        "question": "What does \"Dunsia\" mean?",
        "questionFr": "Que veut dire « Dunsia » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Sixteen",
          "Seventeen",
          "Twenty",
          "Eighteen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Seize",
          "Dix-sept",
          "Vingt",
          "Dix-huit"
        ],
        "explain": "\"Dunsia\" = Sixteen.",
        "explainFr": "« Dunsia » = Seize."
      },
      {
        "id": "tw-k3c2-q2",
        "type": "multiple-choice",
        "question": "Which number is \"aduonu\"?",
        "questionFr": "Quel nombre est « aduonu » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "tw-k3c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Dunson\" mean?",
        "questionFr": "Que veut dire « Dunson » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Eighteen",
          "Nineteen",
          "Seventeen",
          "Sixteen"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-huit",
          "Dix-neuf",
          "Dix-sept",
          "Seize"
        ],
        "explain": "\"Dunson\" = Seventeen.",
        "explainFr": "« Dunson » = Dix-sept."
      },
      {
        "id": "tw-k3c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Dunwɔtwe\" mean?",
        "questionFr": "Que veut dire « Dunwɔtwe » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "All, everything",
          "Sixteen",
          "Twenty",
          "Eighteen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Tout",
          "Seize",
          "Vingt",
          "Dix-huit"
        ],
        "explain": "\"Dunwɔtwe\" = Eighteen.",
        "explainFr": "« Dunwɔtwe » = Dix-huit."
      },
      {
        "id": "tw-k3c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Dunkron\" mean?",
        "questionFr": "Que veut dire « Dunkron » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "Sixteen",
          "Twenty",
          "Seventeen",
          "Nineteen"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Seize",
          "Vingt",
          "Dix-sept",
          "Dix-neuf"
        ],
        "explain": "\"Dunkron\" = Nineteen.",
        "explainFr": "« Dunkron » = Dix-neuf."
      },
      {
        "id": "tw-k3c2-q6",
        "type": "multiple-choice",
        "question": "Count on: dunum, dunsia, ...?",
        "questionFr": "Continue : dunum, dunsia, ... ?",
        "correctAnswer": "Dunson",
        "options": [
          "Dunson",
          "Dunan",
          "Aduonu",
          "Dubaako"
        ]
      },
      {
        "id": "tw-k3c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Aduonu\" mean?",
        "questionFr": "Que veut dire « Aduonu » ?",
        "correctAnswer": "Twenty",
        "options": [
          "Eighteen",
          "Seventeen",
          "Sixteen",
          "Twenty"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Dix-huit",
          "Dix-sept",
          "Seize",
          "Vingt"
        ],
        "explain": "\"Aduonu\" = twenty: a new word, not \"two tens\".",
        "explainFr": "« Aduonu » = vingt : un mot nouveau."
      },
      {
        "id": "tw-k3c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Nyinaa\" mean?",
        "questionFr": "Que veut dire « Nyinaa » ?",
        "correctAnswer": "All, everything",
        "options": [
          "Twenty",
          "Seventeen",
          "All, everything",
          "Eighteen"
        ],
        "correctAnswerFr": "Tout",
        "optionsFr": [
          "Vingt",
          "Dix-sept",
          "Tout",
          "Dix-huit"
        ],
        "explain": "\"Nyinaa\" = All, everything.",
        "explainFr": "« Nyinaa » = Tout."
      },
      {
        "id": "tw-k3c2-q9",
        "type": "type-answer",
        "question": "Type \"Eighteen\" in Twi",
        "questionFr": "Écris « Dix-huit » en twi",
        "correctAnswer": "Dunwɔtwe",
        "explain": "\"Dunwɔtwe\" = Eighteen.",
        "explainFr": "« Dunwɔtwe » = Dix-huit."
      },
      {
        "id": "tw-k3c2-q10",
        "type": "multiple-choice",
        "question": "Ama has 19 oranges. How does she say 19?",
        "questionFr": "Ama a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "Dunkron",
        "options": [
          "Dunkron",
          "Dunwɔtwe",
          "Nkron",
          "Aduonu"
        ]
      },
      {
        "id": "tw-k3c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Twi?",
        "questionFr": "Comment dit-on « Dix-sept » en twi ?",
        "correctAnswer": "Dunson",
        "options": [
          "Dunsia",
          "Dunson",
          "Dunwɔtwe",
          "Nyinaa"
        ],
        "explain": "\"Dunson\" = Seventeen.",
        "explainFr": "« Dunson » = Dix-sept."
      },
      {
        "id": "tw-k3c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Twi?",
        "questionFr": "Comment dit-on « Seize » en twi ?",
        "correctAnswer": "Dunsia",
        "options": [
          "Dunsia",
          "Aduonu",
          "Dunson",
          "Dunkron"
        ],
        "explain": "\"Dunsia\" = Sixteen.",
        "explainFr": "« Dunsia » = Seize."
      },
      {
        "id": "tw-k3c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Twi?",
        "questionFr": "Comment dit-on « Dix-huit » en twi ?",
        "correctAnswer": "Dunwɔtwe",
        "options": [
          "Dunsia",
          "Aduonu",
          "Nyinaa",
          "Dunwɔtwe"
        ],
        "explain": "\"Dunwɔtwe\" = Eighteen.",
        "explainFr": "« Dunwɔtwe » = Dix-huit."
      },
      {
        "id": "tw-k3c2-q14",
        "type": "type-answer",
        "question": "Type \"twenty\" in Twi.",
        "questionFr": "Écris « vingt » en twi.",
        "correctAnswer": "Aduonu"
      },
      {
        "id": "tw-k3c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Twi?",
        "questionFr": "Comment dit-on « Vingt » en twi ?",
        "correctAnswer": "Aduonu",
        "options": [
          "Aduonu",
          "Dunkron",
          "Dunsia",
          "Dunwɔtwe"
        ],
        "explain": "\"Aduonu\" = twenty: a new word, not \"two tens\".",
        "explainFr": "« Aduonu » = vingt : un mot nouveau."
      },
      {
        "id": "tw-k3c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"All, everything\" in Twi?",
        "questionFr": "Comment dit-on « Tout » en twi ?",
        "correctAnswer": "Nyinaa",
        "options": [
          "Dunsia",
          "Nyinaa",
          "Aduonu",
          "Dunson"
        ],
        "explain": "\"Nyinaa\" = All, everything.",
        "explainFr": "« Nyinaa » = Tout."
      },
      {
        "id": "tw-k3c2-q17",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Twi",
        "questionFr": "Écris « Seize » en twi",
        "correctAnswer": "Dunsia",
        "explain": "\"Dunsia\" = Sixteen.",
        "explainFr": "« Dunsia » = Seize."
      },
      {
        "id": "tw-k3c2-q18",
        "type": "multiple-choice",
        "question": "\"Yɛn nyinaa yɛ aduonu.\" How many are you?",
        "questionFr": "« Yɛn nyinaa yɛ aduonu. » Combien êtes-vous ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "10",
          "2"
        ],
        "explain": "\"Yɛn nyinaa\" = all of us.",
        "explainFr": "« Yɛn nyinaa » = nous tous."
      },
      {
        "id": "tw-k3c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Twi?",
        "questionFr": "Comment dit-on « Dix-neuf » en twi ?",
        "correctAnswer": "Dunkron",
        "options": [
          "Dunwɔtwe",
          "Dunson",
          "Dunsia",
          "Dunkron"
        ],
        "explain": "\"Dunkron\" = Nineteen.",
        "explainFr": "« Dunkron » = Dix-neuf."
      },
      {
        "id": "tw-k3c2-q20",
        "type": "type-answer",
        "question": "Type \"Seventeen\" in Twi",
        "questionFr": "Écris « Dix-sept » en twi",
        "correctAnswer": "Dunson",
        "explain": "\"Dunson\" = Seventeen.",
        "explainFr": "« Dunson » = Dix-sept."
      }
    ]
  },
  {
    "id": "tw-k3c-3",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Wadi mfeɛ sɛn? How old are you?",
    "titleFr": "Wadi mfeɛ sɛn ? Quel âge as-tu ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3c3-q1",
        "type": "multiple-choice",
        "question": "Kwabena: \"Wadi mfeɛ sɛn?\" What does he ask?",
        "questionFr": "Kwabena : « Wadi mfeɛ sɛn ? » Que demande-t-il ?",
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
          "line": "Wadi mfeɛ sɛn?",
          "reply": "Madi mfeɛ dummienu!"
        }
      },
      {
        "id": "tw-k3c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Wadi mfeɛ sɛn?\" mean?",
        "questionFr": "Que veut dire « Wadi mfeɛ sɛn? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "How old are you?",
          "Younger, small",
          "I am ... years old",
          "Older, elder"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Cadet, petit",
          "J'ai ... ans",
          "Aîné"
        ],
        "explain": "\"Wadi mfeɛ sɛn?\" = how many years have you eaten?",
        "explainFr": "« Wadi mfeɛ sɛn ? » = combien d'années as-tu mangées ?"
      },
      {
        "id": "tw-k3c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Madi mfeɛ\" mean?",
        "questionFr": "Que veut dire « Madi mfeɛ » ?",
        "correctAnswer": "I am ... years old",
        "options": [
          "Older, elder",
          "Younger, small",
          "Years",
          "I am ... years old"
        ],
        "correctAnswerFr": "J'ai ... ans",
        "optionsFr": [
          "Aîné",
          "Cadet, petit",
          "Ans",
          "J'ai ... ans"
        ],
        "explain": "\"Madi mfeɛ du\" = I am ten (I have eaten ten years).",
        "explainFr": "« Madi mfeɛ du » = j'ai dix ans."
      },
      {
        "id": "tw-k3c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Mfeɛ\" mean?",
        "questionFr": "Que veut dire « Mfeɛ » ?",
        "correctAnswer": "Years",
        "options": [
          "Years",
          "How old are you?",
          "Younger, small",
          "Older, elder"
        ],
        "correctAnswerFr": "Ans",
        "optionsFr": [
          "Ans",
          "Quel âge as-tu ?",
          "Cadet, petit",
          "Aîné"
        ],
        "explain": "\"Mfeɛ\" = Years.",
        "explainFr": "« Mfeɛ » = Ans."
      },
      {
        "id": "tw-k3c3-q5",
        "type": "multiple-choice",
        "question": "Kwabena: \"Madi mfeɛ dummienu.\" How old is he?",
        "questionFr": "Kwabena : « Madi mfeɛ dummienu. » Quel âge a-t-il ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "tw-k3c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Afe\" mean?",
        "questionFr": "Que veut dire « Afe » ?",
        "correctAnswer": "Year",
        "options": [
          "I am ... years old",
          "Year",
          "How old are you?",
          "Years"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "J'ai ... ans",
          "Année",
          "Quel âge as-tu ?",
          "Ans"
        ],
        "explain": "\"Afe\" = Year.",
        "explainFr": "« Afe » = Année."
      },
      {
        "id": "tw-k3c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Panin\" mean?",
        "questionFr": "Que veut dire « Panin » ?",
        "correctAnswer": "Older, elder",
        "options": [
          "I am ... years old",
          "Older, elder",
          "Younger, small",
          "Years"
        ],
        "correctAnswerFr": "Aîné",
        "optionsFr": [
          "J'ai ... ans",
          "Aîné",
          "Cadet, petit",
          "Ans"
        ],
        "explain": "\"Panin\" = Older, elder.",
        "explainFr": "« Panin » = Aîné."
      },
      {
        "id": "tw-k3c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Kumaa\" mean?",
        "questionFr": "Que veut dire « Kumaa » ?",
        "correctAnswer": "Younger, small",
        "options": [
          "I am ... years old",
          "Year",
          "How old are you?",
          "Younger, small"
        ],
        "correctAnswerFr": "Cadet, petit",
        "optionsFr": [
          "J'ai ... ans",
          "Année",
          "Quel âge as-tu ?",
          "Cadet, petit"
        ],
        "explain": "\"Kumaa\" = Younger, small.",
        "explainFr": "« Kumaa » = Cadet, petit."
      },
      {
        "id": "tw-k3c3-q9",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "Madi mfeɛ du"
      },
      {
        "id": "tw-k3c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Older, elder\" in Twi?",
        "questionFr": "Comment dit-on « Aîné » en twi ?",
        "correctAnswer": "Panin",
        "options": [
          "Wadi mfeɛ sɛn?",
          "Afe",
          "Panin",
          "Mfeɛ"
        ],
        "explain": "\"Panin\" = Older, elder.",
        "explainFr": "« Panin » = Aîné."
      },
      {
        "id": "tw-k3c3-q11",
        "type": "type-answer",
        "question": "Type \"Years\" in Twi",
        "questionFr": "Écris « Ans » en twi",
        "correctAnswer": "Mfeɛ",
        "explain": "\"Mfeɛ\" = Years.",
        "explainFr": "« Mfeɛ » = Ans."
      },
      {
        "id": "tw-k3c3-q12",
        "type": "type-answer",
        "question": "Type \"How old are you?\" in Twi",
        "questionFr": "Écris « Quel âge as-tu ? » en twi",
        "correctAnswer": "Wadi mfeɛ sɛn",
        "explain": "\"Wadi mfeɛ sɛn?\" = how many years have you eaten?",
        "explainFr": "« Wadi mfeɛ sɛn ? » = combien d'années as-tu mangées ?"
      },
      {
        "id": "tw-k3c3-q13",
        "type": "multiple-choice",
        "question": "Ama is 14, Kwabena 12. Who is \"panin\"?",
        "questionFr": "Ama a 14 ans, Kwabena 12. Qui est « panin » ?",
        "correctAnswer": "Ama",
        "options": [
          "Ama",
          "Kwabena",
          "Both",
          "Nobody"
        ],
        "correctAnswerFr": "Ama",
        "optionsFr": [
          "Ama",
          "Kwabena",
          "Les deux",
          "Personne"
        ],
        "explain": "\"Panin\" = the older one: Ama.",
        "explainFr": "« Panin » = l'aîné : Ama."
      },
      {
        "id": "tw-k3c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Twi?",
        "questionFr": "Comment dit-on « Année » en twi ?",
        "correctAnswer": "Afe",
        "options": [
          "Mfeɛ",
          "Afe",
          "Kumaa",
          "Madi mfeɛ"
        ],
        "explain": "\"Afe\" = Year.",
        "explainFr": "« Afe » = Année."
      },
      {
        "id": "tw-k3c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Twi?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en twi ?",
        "correctAnswer": "Wadi mfeɛ sɛn?",
        "options": [
          "Panin",
          "Wadi mfeɛ sɛn?",
          "Madi mfeɛ",
          "Mfeɛ"
        ],
        "explain": "\"Wadi mfeɛ sɛn?\" = how many years have you eaten?",
        "explainFr": "« Wadi mfeɛ sɛn ? » = combien d'années as-tu mangées ?"
      },
      {
        "id": "tw-k3c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am ... years old\" in Twi?",
        "questionFr": "Comment dit-on « J'ai ... ans » en twi ?",
        "correctAnswer": "Madi mfeɛ",
        "options": [
          "Wadi mfeɛ sɛn?",
          "Kumaa",
          "Madi mfeɛ",
          "Panin"
        ],
        "explain": "\"Madi mfeɛ du\" = I am ten (I have eaten ten years).",
        "explainFr": "« Madi mfeɛ du » = j'ai dix ans."
      },
      {
        "id": "tw-k3c3-q17",
        "type": "multiple-choice",
        "question": "Nana: \"Madi mfeɛ aduonson.\" Is he young?",
        "questionFr": "Nana : « Madi mfeɛ aduonson. » Est-il jeune ?",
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
        "explain": "\"Aduonson\" = seventy.",
        "explainFr": "« Aduonson » = soixante-dix."
      },
      {
        "id": "tw-k3c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Younger, small\" in Twi?",
        "questionFr": "Comment dit-on « Cadet, petit » en twi ?",
        "correctAnswer": "Kumaa",
        "options": [
          "Kumaa",
          "Mfeɛ",
          "Madi mfeɛ",
          "Afe"
        ],
        "explain": "\"Kumaa\" = Younger, small.",
        "explainFr": "« Kumaa » = Cadet, petit."
      },
      {
        "id": "tw-k3c3-q19",
        "type": "type-answer",
        "question": "Type \"I am ... years old\" in Twi",
        "questionFr": "Écris « J'ai ... ans » en twi",
        "correctAnswer": "Madi mfeɛ",
        "explain": "\"Madi mfeɛ du\" = I am ten (I have eaten ten years).",
        "explainFr": "« Madi mfeɛ du » = j'ai dix ans."
      },
      {
        "id": "tw-k3c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Years\" in Twi?",
        "questionFr": "Comment dit-on « Ans » en twi ?",
        "correctAnswer": "Mfeɛ",
        "options": [
          "Kumaa",
          "Mfeɛ",
          "Afe",
          "Madi mfeɛ"
        ],
        "explain": "\"Mfeɛ\" = Years.",
        "explainFr": "« Mfeɛ » = Ans."
      }
    ]
  },
  {
    "id": "tw-k3c-4",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Awoda pa! Birthdays",
    "titleFr": "Awoda pa ! Les anniversaires",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3c4-q1",
        "type": "multiple-choice",
        "question": "Ama: \"Ɛnnɛ yɛ me awoda!\" What do you say?",
        "questionFr": "Ama : « Ɛnnɛ yɛ me awoda ! » Que dis-tu ?",
        "correctAnswer": "Awoda pa!",
        "options": [
          "Awoda pa!",
          "Da yie!",
          "Kafra!",
          "Due!"
        ],
        "talk": {
          "who": "ada",
          "line": "Ɛnnɛ yɛ me awoda!",
          "wave": true,
          "reply": "Medaase!"
        }
      },
      {
        "id": "tw-k3c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Awoda\" mean?",
        "questionFr": "Que veut dire « Awoda » ?",
        "correctAnswer": "Birthday",
        "options": [
          "Joy, fun",
          "Gift",
          "Many happy returns",
          "Birthday"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Joie",
          "Cadeau",
          "Encore beaucoup d'années",
          "Anniversaire"
        ],
        "explain": "\"Awo\" = birth, \"da\" = day.",
        "explainFr": "« Awo » = naissance, « da » = jour."
      },
      {
        "id": "tw-k3c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Awoda pa\" mean?",
        "questionFr": "Que veut dire « Awoda pa » ?",
        "correctAnswer": "Happy birthday",
        "options": [
          "Birthday",
          "Joy, fun",
          "Happy birthday",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Joyeux anniversaire",
        "optionsFr": [
          "Anniversaire",
          "Joie",
          "Joyeux anniversaire",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Awoda pa\" = Happy birthday.",
        "explainFr": "« Awoda pa » = Joyeux anniversaire."
      },
      {
        "id": "tw-k3c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Afe nkɔ mmɛto yɛn\" mean?",
        "questionFr": "Que veut dire « Afe nkɔ mmɛto yɛn » ?",
        "correctAnswer": "Many happy returns",
        "options": [
          "Many happy returns",
          "Happy birthday",
          "Joy, fun",
          "Birthday"
        ],
        "correctAnswerFr": "Encore beaucoup d'années",
        "optionsFr": [
          "Encore beaucoup d'années",
          "Joyeux anniversaire",
          "Joie",
          "Anniversaire"
        ],
        "explain": "\"May the year come and find us\": said at birthdays and festivals.",
        "explainFr": "« Que l'année revienne nous trouver » : pour les anniversaires et les fêtes."
      },
      {
        "id": "tw-k3c4-q5",
        "type": "multiple-choice",
        "question": "You give Ama a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Ama. Comment ça se dit ?",
        "correctAnswer": "Akyɛdeɛ",
        "options": [
          "Akyɛdeɛ",
          "Anigyeɛ",
          "Awoda",
          "Afe"
        ]
      },
      {
        "id": "tw-k3c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Akyɛdeɛ\" mean?",
        "questionFr": "Que veut dire « Akyɛdeɛ » ?",
        "correctAnswer": "Gift",
        "options": [
          "Today is my birthday",
          "Gift",
          "Joy, fun",
          "Birthday"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau",
          "Joie",
          "Anniversaire"
        ],
        "explain": "\"Akyɛdeɛ\" = Gift.",
        "explainFr": "« Akyɛdeɛ » = Cadeau."
      },
      {
        "id": "tw-k3c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Anigyeɛ\" mean?",
        "questionFr": "Que veut dire « Anigyeɛ » ?",
        "correctAnswer": "Joy, fun",
        "options": [
          "Birthday",
          "Many happy returns",
          "Joy, fun",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Anniversaire",
          "Encore beaucoup d'années",
          "Joie",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Anigyeɛ\" = Joy, fun.",
        "explainFr": "« Anigyeɛ » = Joie."
      },
      {
        "id": "tw-k3c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Ɛnnɛ yɛ me awoda\" mean?",
        "questionFr": "Que veut dire « Ɛnnɛ yɛ me awoda » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "Birthday",
          "Joy, fun",
          "Today is my birthday",
          "Happy birthday"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Anniversaire",
          "Joie",
          "Aujourd'hui c'est mon anniversaire",
          "Joyeux anniversaire"
        ],
        "explain": "\"Ɛnnɛ yɛ me awoda\" = Today is my birthday.",
        "explainFr": "« Ɛnnɛ yɛ me awoda » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "tw-k3c4-q9",
        "type": "multiple-choice",
        "question": "Ama is 13 today. How does she say it?",
        "questionFr": "Ama a 13 ans aujourd'hui. Comment le dit-elle ?",
        "correctAnswer": "Madi mfeɛ dummiɛnsa",
        "options": [
          "Madi mfeɛ dummiɛnsa",
          "Madi mfeɛ mmiɛnsa",
          "Madi mfeɛ aduasa",
          "Madi mfeɛ du"
        ]
      },
      {
        "id": "tw-k3c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Twi?",
        "questionFr": "Comment dit-on « Cadeau » en twi ?",
        "correctAnswer": "Akyɛdeɛ",
        "options": [
          "Awoda",
          "Akyɛdeɛ",
          "Awoda pa",
          "Afe nkɔ mmɛto yɛn"
        ],
        "explain": "\"Akyɛdeɛ\" = Gift.",
        "explainFr": "« Akyɛdeɛ » = Cadeau."
      },
      {
        "id": "tw-k3c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Twi?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en twi ?",
        "correctAnswer": "Ɛnnɛ yɛ me awoda",
        "options": [
          "Afe nkɔ mmɛto yɛn",
          "Ɛnnɛ yɛ me awoda",
          "Awoda",
          "Akyɛdeɛ"
        ],
        "explain": "\"Ɛnnɛ yɛ me awoda\" = Today is my birthday.",
        "explainFr": "« Ɛnnɛ yɛ me awoda » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "tw-k3c4-q12",
        "type": "type-answer",
        "question": "Type \"Happy birthday\" in Twi",
        "questionFr": "Écris « Joyeux anniversaire » en twi",
        "correctAnswer": "Awoda pa",
        "explain": "\"Awoda pa\" = Happy birthday.",
        "explainFr": "« Awoda pa » = Joyeux anniversaire."
      },
      {
        "id": "tw-k3c4-q13",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa aduane no bra, ɛyɛ Ama awoda!\"",
        "questionFr": "Fais ce que demande Ama : « Fa aduane no bra, ɛyɛ Ama awoda! »",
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
        "explain": "A birthday meal: bring the food.",
        "explainFr": "Un repas d'anniversaire : apporte le repas.",
        "act": {
          "scene": "kitchen",
          "line": "Fa aduane no bra, ɛyɛ Ama awoda!",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday\" in Twi?",
        "questionFr": "Comment dit-on « Anniversaire » en twi ?",
        "correctAnswer": "Awoda",
        "options": [
          "Awoda",
          "Afe nkɔ mmɛto yɛn",
          "Akyɛdeɛ",
          "Anigyeɛ"
        ],
        "explain": "\"Awo\" = birth, \"da\" = day.",
        "explainFr": "« Awo » = naissance, « da » = jour."
      },
      {
        "id": "tw-k3c4-q15",
        "type": "type-answer",
        "question": "Type \"Birthday\" in Twi",
        "questionFr": "Écris « Anniversaire » en twi",
        "correctAnswer": "Awoda",
        "explain": "\"Awo\" = birth, \"da\" = day.",
        "explainFr": "« Awo » = naissance, « da » = jour."
      },
      {
        "id": "tw-k3c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Many happy returns\" in Twi?",
        "questionFr": "Comment dit-on « Encore beaucoup d'années » en twi ?",
        "correctAnswer": "Afe nkɔ mmɛto yɛn",
        "options": [
          "Afe nkɔ mmɛto yɛn",
          "Akyɛdeɛ",
          "Ɛnnɛ yɛ me awoda",
          "Anigyeɛ"
        ],
        "explain": "\"May the year come and find us\": said at birthdays and festivals.",
        "explainFr": "« Que l'année revienne nous trouver » : pour les anniversaires et les fêtes."
      },
      {
        "id": "tw-k3c4-q17",
        "type": "type-answer",
        "question": "Wish Ama a happy birthday.",
        "questionFr": "Souhaite un joyeux anniversaire à Ama.",
        "correctAnswer": "Awoda pa"
      },
      {
        "id": "tw-k3c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Happy birthday\" in Twi?",
        "questionFr": "Comment dit-on « Joyeux anniversaire » en twi ?",
        "correctAnswer": "Awoda pa",
        "options": [
          "Awoda pa",
          "Awoda",
          "Ɛnnɛ yɛ me awoda",
          "Akyɛdeɛ"
        ],
        "explain": "\"Awoda pa\" = Happy birthday.",
        "explainFr": "« Awoda pa » = Joyeux anniversaire."
      },
      {
        "id": "tw-k3c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Joy, fun\" in Twi?",
        "questionFr": "Comment dit-on « Joie » en twi ?",
        "correctAnswer": "Anigyeɛ",
        "options": [
          "Awoda",
          "Anigyeɛ",
          "Ɛnnɛ yɛ me awoda",
          "Awoda pa"
        ],
        "explain": "\"Anigyeɛ\" = Joy, fun.",
        "explainFr": "« Anigyeɛ » = Joie."
      },
      {
        "id": "tw-k3c4-q20",
        "type": "type-answer",
        "question": "Type \"Gift\" in Twi",
        "questionFr": "Écris « Cadeau » en twi",
        "correctAnswer": "Akyɛdeɛ",
        "explain": "\"Akyɛdeɛ\" = Gift.",
        "explainFr": "« Akyɛdeɛ » = Cadeau."
      }
    ]
  },
  {
    "id": "tw-k3c-5",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the numbers chest",
    "titleFr": "Révision : le coffre des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3c5-q1",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa aduane no bra, ɛyɛ Ama awoda!\"",
        "questionFr": "Fais ce que demande Ama : « Fa aduane no bra, ɛyɛ Ama awoda! »",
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
        "explain": "A birthday meal: bring the food.",
        "explainFr": "Un repas d'anniversaire : apporte le repas.",
        "act": {
          "scene": "kitchen",
          "line": "Fa aduane no bra, ɛyɛ Ama awoda!",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k3c5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"I am ... years old\" in Twi?",
        "questionFr": "Comment dit-on « J'ai ... ans » en twi ?",
        "correctAnswer": "Madi mfeɛ",
        "options": [
          "Wadi mfeɛ sɛn?",
          "Kumaa",
          "Madi mfeɛ",
          "Panin"
        ],
        "explain": "\"Madi mfeɛ du\" = I am ten (I have eaten ten years).",
        "explainFr": "« Madi mfeɛ du » = j'ai dix ans."
      },
      {
        "id": "tw-k3c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Twi?",
        "questionFr": "Comment dit-on « Treize » en twi ?",
        "correctAnswer": "Dummiɛnsa",
        "options": [
          "Nwɔtwe",
          "Dubaako",
          "Dummiɛnsa",
          "Dunan"
        ],
        "explain": "\"Dummiɛnsa\" = Thirteen.",
        "explainFr": "« Dummiɛnsa » = Treize."
      },
      {
        "id": "tw-k3c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Anigyeɛ\" mean?",
        "questionFr": "Que veut dire « Anigyeɛ » ?",
        "correctAnswer": "Joy, fun",
        "options": [
          "Birthday",
          "Many happy returns",
          "Joy, fun",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Anniversaire",
          "Encore beaucoup d'années",
          "Joie",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Anigyeɛ\" = Joy, fun.",
        "explainFr": "« Anigyeɛ » = Joie."
      },
      {
        "id": "tw-k3c5-q5",
        "type": "multiple-choice",
        "question": "You give Ama a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Ama. Comment ça se dit ?",
        "correctAnswer": "Akyɛdeɛ",
        "options": [
          "Akyɛdeɛ",
          "Anigyeɛ",
          "Awoda",
          "Afe"
        ]
      },
      {
        "id": "tw-k3c5-q6",
        "type": "multiple-choice",
        "question": "Count on: dunum, dunsia, ...?",
        "questionFr": "Continue : dunum, dunsia, ... ?",
        "correctAnswer": "Dunson",
        "options": [
          "Dunson",
          "Dunan",
          "Aduonu",
          "Dubaako"
        ]
      },
      {
        "id": "tw-k3c5-q7",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Twi",
        "questionFr": "Écris « Seize » en twi",
        "correctAnswer": "Dunsia",
        "explain": "\"Dunsia\" = Sixteen.",
        "explainFr": "« Dunsia » = Seize."
      },
      {
        "id": "tw-k3c5-q8",
        "type": "multiple-choice",
        "question": "What does \"Dummiɛnsa\" mean?",
        "questionFr": "Que veut dire « Dummiɛnsa » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Fifteen",
          "Twelve",
          "Thirteen",
          "Eleven"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Quinze",
          "Douze",
          "Treize",
          "Onze"
        ],
        "explain": "\"Dummiɛnsa\" = Thirteen.",
        "explainFr": "« Dummiɛnsa » = Treize."
      },
      {
        "id": "tw-k3c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Dummienu\" mean?",
        "questionFr": "Que veut dire « Dummienu » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Thirteen",
          "Twelve",
          "Fourteen",
          "Fifteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Treize",
          "Douze",
          "Quatorze",
          "Quinze"
        ],
        "explain": "\"Dummienu\" = Twelve.",
        "explainFr": "« Dummienu » = Douze."
      },
      {
        "id": "tw-k3c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Twi?",
        "questionFr": "Comment dit-on « Année » en twi ?",
        "correctAnswer": "Afe",
        "options": [
          "Mfeɛ",
          "Afe",
          "Kumaa",
          "Madi mfeɛ"
        ],
        "explain": "\"Afe\" = Year.",
        "explainFr": "« Afe » = Année."
      },
      {
        "id": "tw-k3c5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Years\" in Twi?",
        "questionFr": "Comment dit-on « Ans » en twi ?",
        "correctAnswer": "Mfeɛ",
        "options": [
          "Kumaa",
          "Mfeɛ",
          "Afe",
          "Madi mfeɛ"
        ],
        "explain": "\"Mfeɛ\" = Years.",
        "explainFr": "« Mfeɛ » = Ans."
      },
      {
        "id": "tw-k3c5-q12",
        "type": "multiple-choice",
        "question": "What does \"Dunkron\" mean?",
        "questionFr": "Que veut dire « Dunkron » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "Sixteen",
          "Twenty",
          "Seventeen",
          "Nineteen"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Seize",
          "Vingt",
          "Dix-sept",
          "Dix-neuf"
        ],
        "explain": "\"Dunkron\" = Nineteen.",
        "explainFr": "« Dunkron » = Dix-neuf."
      },
      {
        "id": "tw-k3c5-q13",
        "type": "multiple-choice",
        "question": "What does \"Wadi mfeɛ sɛn?\" mean?",
        "questionFr": "Que veut dire « Wadi mfeɛ sɛn? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "How old are you?",
          "Younger, small",
          "I am ... years old",
          "Older, elder"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Cadet, petit",
          "J'ai ... ans",
          "Aîné"
        ],
        "explain": "\"Wadi mfeɛ sɛn?\" = how many years have you eaten?",
        "explainFr": "« Wadi mfeɛ sɛn ? » = combien d'années as-tu mangées ?"
      },
      {
        "id": "tw-k3c5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Twi?",
        "questionFr": "Comment dit-on « Onze » en twi ?",
        "correctAnswer": "Dubaako",
        "options": [
          "Dummiɛnsa",
          "Dunan",
          "Dunum",
          "Dubaako"
        ],
        "explain": "\"Du-baako\" = ten-one: eleven.",
        "explainFr": "« Du-baako » = dix-un : onze."
      },
      {
        "id": "tw-k3c5-q15",
        "type": "type-answer",
        "question": "Type \"Eighteen\" in Twi",
        "questionFr": "Écris « Dix-huit » en twi",
        "correctAnswer": "Dunwɔtwe",
        "explain": "\"Dunwɔtwe\" = Eighteen.",
        "explainFr": "« Dunwɔtwe » = Dix-huit."
      },
      {
        "id": "tw-k3c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Joy, fun\" in Twi?",
        "questionFr": "Comment dit-on « Joie » en twi ?",
        "correctAnswer": "Anigyeɛ",
        "options": [
          "Awoda",
          "Anigyeɛ",
          "Ɛnnɛ yɛ me awoda",
          "Awoda pa"
        ],
        "explain": "\"Anigyeɛ\" = Joy, fun.",
        "explainFr": "« Anigyeɛ » = Joie."
      },
      {
        "id": "tw-k3c5-q17",
        "type": "multiple-choice",
        "question": "What does \"Mfeɛ\" mean?",
        "questionFr": "Que veut dire « Mfeɛ » ?",
        "correctAnswer": "Years",
        "options": [
          "Years",
          "How old are you?",
          "Younger, small",
          "Older, elder"
        ],
        "correctAnswerFr": "Ans",
        "optionsFr": [
          "Ans",
          "Quel âge as-tu ?",
          "Cadet, petit",
          "Aîné"
        ],
        "explain": "\"Mfeɛ\" = Years.",
        "explainFr": "« Mfeɛ » = Ans."
      },
      {
        "id": "tw-k3c5-q18",
        "type": "type-answer",
        "question": "Type \"Gift\" in Twi",
        "questionFr": "Écris « Cadeau » en twi",
        "correctAnswer": "Akyɛdeɛ",
        "explain": "\"Akyɛdeɛ\" = Gift.",
        "explainFr": "« Akyɛdeɛ » = Cadeau."
      },
      {
        "id": "tw-k3c5-q19",
        "type": "multiple-choice",
        "question": "What does \"Dunson\" mean?",
        "questionFr": "Que veut dire « Dunson » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Eighteen",
          "Nineteen",
          "Seventeen",
          "Sixteen"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-huit",
          "Dix-neuf",
          "Dix-sept",
          "Seize"
        ],
        "explain": "\"Dunson\" = Seventeen.",
        "explainFr": "« Dunson » = Dix-sept."
      },
      {
        "id": "tw-k3c5-q20",
        "type": "multiple-choice",
        "question": "Ama asks: \"Fa prɛte du bra.\" Give the right number.",
        "questionFr": "Ama demande : « Fa prɛte du bra. » Donne le bon nombre.",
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
          "line": "Fa prɛte du bra.",
          "npc": "woman",
          "count": "plate"
        }
      }
    ]
  },
  {
    "id": "tw-k3c-6",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ama's birthday",
    "titleFr": "L'anniversaire d'Ama",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3c6-q1",
        "type": "multiple-choice",
        "question": "Ama's birthday party. Kwabena asks Ama \"Wadi mfeɛ sɛn?\" She is 13. What does she say?",
        "questionFr": "La fête d'Ama. Kwabena lui demande « Wadi mfeɛ sɛn ? » Elle a 13 ans. Que dit-elle ?",
        "correctAnswer": "Madi mfeɛ dummiɛnsa",
        "options": [
          "Madi mfeɛ dummiɛnsa",
          "Madi mfeɛ dunsia",
          "Madi mfeɛ aduonu",
          "Mennim"
        ]
      },
      {
        "id": "tw-k3c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Dunwɔtwe\" mean?",
        "questionFr": "Que veut dire « Dunwɔtwe » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "All, everything",
          "Sixteen",
          "Twenty",
          "Eighteen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Tout",
          "Seize",
          "Vingt",
          "Dix-huit"
        ],
        "explain": "\"Dunwɔtwe\" = Eighteen.",
        "explainFr": "« Dunwɔtwe » = Dix-huit."
      },
      {
        "id": "tw-k3c6-q3",
        "type": "type-answer",
        "question": "Type \"Gift\" in Twi",
        "questionFr": "Écris « Cadeau » en twi",
        "correctAnswer": "Akyɛdeɛ",
        "explain": "\"Akyɛdeɛ\" = Gift.",
        "explainFr": "« Akyɛdeɛ » = Cadeau."
      },
      {
        "id": "tw-k3c6-q4",
        "type": "multiple-choice",
        "question": "Ama is 13 today. How does she say it?",
        "questionFr": "Ama a 13 ans aujourd'hui. Comment le dit-elle ?",
        "correctAnswer": "Madi mfeɛ dummiɛnsa",
        "options": [
          "Madi mfeɛ dummiɛnsa",
          "Madi mfeɛ mmiɛnsa",
          "Madi mfeɛ aduasa",
          "Madi mfeɛ du"
        ]
      },
      {
        "id": "tw-k3c6-q5",
        "type": "multiple-choice",
        "question": "Ama asks: \"Fa prɛte du bra.\" Give the right number.",
        "questionFr": "Ama demande : « Fa prɛte du bra. » Donne le bon nombre.",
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
          "line": "Fa prɛte du bra.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "tw-k3c6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Joy, fun\" in Twi?",
        "questionFr": "Comment dit-on « Joie » en twi ?",
        "correctAnswer": "Anigyeɛ",
        "options": [
          "Awoda",
          "Anigyeɛ",
          "Ɛnnɛ yɛ me awoda",
          "Awoda pa"
        ],
        "explain": "\"Anigyeɛ\" = Joy, fun.",
        "explainFr": "« Anigyeɛ » = Joie."
      },
      {
        "id": "tw-k3c6-q7",
        "type": "multiple-choice",
        "question": "What does \"Nwɔtwe\" mean?",
        "questionFr": "Que veut dire « Nwɔtwe » ?",
        "correctAnswer": "Eight",
        "options": [
          "Thirteen",
          "Twelve",
          "Fifteen",
          "Eight"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Treize",
          "Douze",
          "Quinze",
          "Huit"
        ],
        "explain": "\"Nwɔtwe\" = Eight.",
        "explainFr": "« Nwɔtwe » = Huit."
      },
      {
        "id": "tw-k3c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Twi?",
        "questionFr": "Comment dit-on « Dix-sept » en twi ?",
        "correctAnswer": "Dunson",
        "options": [
          "Dunsia",
          "Dunson",
          "Dunwɔtwe",
          "Nyinaa"
        ],
        "explain": "\"Dunson\" = Seventeen.",
        "explainFr": "« Dunson » = Dix-sept."
      },
      {
        "id": "tw-k3c6-q9",
        "type": "multiple-choice",
        "question": "Ama asks: \"Ma me brɔdeɛ nwɔtwe.\" Give the right number.",
        "questionFr": "Ama demande : « Ma me brɔdeɛ nwɔtwe. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Eight plantains for kelewele.",
        "explainFr": "Huit plantains pour le kelewele.",
        "act": {
          "scene": "food",
          "line": "Ma me brɔdeɛ nwɔtwe.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "tw-k3c6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Happy birthday\" in Twi?",
        "questionFr": "Comment dit-on « Joyeux anniversaire » en twi ?",
        "correctAnswer": "Awoda pa",
        "options": [
          "Awoda pa",
          "Awoda",
          "Ɛnnɛ yɛ me awoda",
          "Akyɛdeɛ"
        ],
        "explain": "\"Awoda pa\" = Happy birthday.",
        "explainFr": "« Awoda pa » = Joyeux anniversaire."
      },
      {
        "id": "tw-k3c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Twi?",
        "questionFr": "Comment dit-on « Dix-huit » en twi ?",
        "correctAnswer": "Dunwɔtwe",
        "options": [
          "Dunsia",
          "Aduonu",
          "Nyinaa",
          "Dunwɔtwe"
        ],
        "explain": "\"Dunwɔtwe\" = Eighteen.",
        "explainFr": "« Dunwɔtwe » = Dix-huit."
      },
      {
        "id": "tw-k3c6-q12",
        "type": "multiple-choice",
        "question": "What does \"Nyinaa\" mean?",
        "questionFr": "Que veut dire « Nyinaa » ?",
        "correctAnswer": "All, everything",
        "options": [
          "Twenty",
          "Seventeen",
          "All, everything",
          "Eighteen"
        ],
        "correctAnswerFr": "Tout",
        "optionsFr": [
          "Vingt",
          "Dix-sept",
          "Tout",
          "Dix-huit"
        ],
        "explain": "\"Nyinaa\" = All, everything.",
        "explainFr": "« Nyinaa » = Tout."
      },
      {
        "id": "tw-k3c6-q13",
        "type": "multiple-choice",
        "question": "Everyone sings for Ama. What do they say?",
        "questionFr": "Tout le monde chante pour Ama. Que disent-ils ?",
        "correctAnswer": "Awoda pa",
        "options": [
          "Awoda pa",
          "Da yie",
          "Nante yie",
          "Kafra"
        ]
      },
      {
        "id": "tw-k3c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Twi?",
        "questionFr": "Comment dit-on « Année » en twi ?",
        "correctAnswer": "Afe",
        "options": [
          "Mfeɛ",
          "Afe",
          "Kumaa",
          "Madi mfeɛ"
        ],
        "explain": "\"Afe\" = Year.",
        "explainFr": "« Afe » = Année."
      },
      {
        "id": "tw-k3c6-q15",
        "type": "type-answer",
        "question": "Type \"Years\" in Twi",
        "questionFr": "Écris « Ans » en twi",
        "correctAnswer": "Mfeɛ",
        "explain": "\"Mfeɛ\" = Years.",
        "explainFr": "« Mfeɛ » = Ans."
      },
      {
        "id": "tw-k3c6-q16",
        "type": "type-answer",
        "question": "Type \"I am ... years old\" in Twi",
        "questionFr": "Écris « J'ai ... ans » en twi",
        "correctAnswer": "Madi mfeɛ",
        "explain": "\"Madi mfeɛ du\" = I am ten (I have eaten ten years).",
        "explainFr": "« Madi mfeɛ du » = j'ai dix ans."
      },
      {
        "id": "tw-k3c6-q17",
        "type": "multiple-choice",
        "question": "20 friends come. How many?",
        "questionFr": "20 amis viennent. Combien ?",
        "correctAnswer": "Aduonu",
        "options": [
          "Aduonu",
          "Dummienu",
          "Du",
          "Dunum"
        ]
      },
      {
        "id": "tw-k3c6-q18",
        "type": "multiple-choice",
        "question": "What does \"Dunsia\" mean?",
        "questionFr": "Que veut dire « Dunsia » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Sixteen",
          "Seventeen",
          "Twenty",
          "Eighteen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Seize",
          "Dix-sept",
          "Vingt",
          "Dix-huit"
        ],
        "explain": "\"Dunsia\" = Sixteen.",
        "explainFr": "« Dunsia » = Seize."
      },
      {
        "id": "tw-k3c6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Twi?",
        "questionFr": "Comment dit-on « Treize » en twi ?",
        "correctAnswer": "Dummiɛnsa",
        "options": [
          "Nwɔtwe",
          "Dubaako",
          "Dummiɛnsa",
          "Dunan"
        ],
        "explain": "\"Dummiɛnsa\" = Thirteen.",
        "explainFr": "« Dummiɛnsa » = Treize."
      },
      {
        "id": "tw-k3c6-q20",
        "type": "type-answer",
        "question": "Type \"twenty\" in Twi.",
        "questionFr": "Écris « vingt » en twi.",
        "correctAnswer": "Aduonu"
      }
    ]
  },
  {
    "id": "tw-k3c-7",
    "stageId": "twi-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The numbers test",
    "titleFr": "L'épreuve des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k3c7-q1",
        "type": "multiple-choice",
        "question": "The numbers test. The teacher writes 15. What is it?",
        "questionFr": "L'épreuve des nombres. L'enseignant écrit 15. Qu'est-ce que c'est ?",
        "correctAnswer": "Dunum",
        "options": [
          "Dunum",
          "Dunan",
          "Enum",
          "Aduonu"
        ],
        "talk": {
          "who": "elder",
          "line": "Ɛyɛ ahe?"
        }
      },
      {
        "id": "tw-k3c7-m1",
        "type": "multiple-choice",
        "question": "What does \"Akyɛdeɛ\" mean?",
        "questionFr": "Que veut dire « Akyɛdeɛ » ?",
        "correctAnswer": "Gift",
        "options": [
          "Today is my birthday",
          "Gift",
          "Joy, fun",
          "Birthday"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau",
          "Joie",
          "Anniversaire"
        ],
        "explain": "\"Akyɛdeɛ\" = Gift.",
        "explainFr": "« Akyɛdeɛ » = Cadeau."
      },
      {
        "id": "tw-k3c7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Twi?",
        "questionFr": "Comment dit-on « Dix-sept » en twi ?",
        "correctAnswer": "Dunson",
        "options": [
          "Dunsia",
          "Dunson",
          "Dunwɔtwe",
          "Nyinaa"
        ],
        "explain": "\"Dunson\" = Seventeen.",
        "explainFr": "« Dunson » = Dix-sept."
      },
      {
        "id": "tw-k3c7-m3",
        "type": "multiple-choice",
        "question": "What does \"Ɛnnɛ yɛ me awoda\" mean?",
        "questionFr": "Que veut dire « Ɛnnɛ yɛ me awoda » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "Birthday",
          "Joy, fun",
          "Today is my birthday",
          "Happy birthday"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Anniversaire",
          "Joie",
          "Aujourd'hui c'est mon anniversaire",
          "Joyeux anniversaire"
        ],
        "explain": "\"Ɛnnɛ yɛ me awoda\" = Today is my birthday.",
        "explainFr": "« Ɛnnɛ yɛ me awoda » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "tw-k3c7-m4",
        "type": "multiple-choice",
        "question": "Ama asks: \"Fa prɛte du bra.\" Give the right number.",
        "questionFr": "Ama demande : « Fa prɛte du bra. » Donne le bon nombre.",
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
          "line": "Fa prɛte du bra.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "tw-k3c7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Twi?",
        "questionFr": "Comment dit-on « Dix-huit » en twi ?",
        "correctAnswer": "Dunwɔtwe",
        "options": [
          "Dunsia",
          "Aduonu",
          "Nyinaa",
          "Dunwɔtwe"
        ],
        "explain": "\"Dunwɔtwe\" = Eighteen.",
        "explainFr": "« Dunwɔtwe » = Dix-huit."
      },
      {
        "id": "tw-k3c7-m6",
        "type": "type-answer",
        "question": "Type \"Thirteen\" in Twi",
        "questionFr": "Écris « Treize » en twi",
        "correctAnswer": "Dummiɛnsa",
        "explain": "\"Dummiɛnsa\" = Thirteen.",
        "explainFr": "« Dummiɛnsa » = Treize."
      },
      {
        "id": "tw-k3c7-m7",
        "type": "multiple-choice",
        "question": "Ama asks: \"Ma me brɔdeɛ nwɔtwe.\" Give the right number.",
        "questionFr": "Ama demande : « Ma me brɔdeɛ nwɔtwe. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Eight plantains for kelewele.",
        "explainFr": "Huit plantains pour le kelewele.",
        "act": {
          "scene": "food",
          "line": "Ma me brɔdeɛ nwɔtwe.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "tw-k3c7-m8",
        "type": "multiple-choice",
        "question": "What does \"Kumaa\" mean?",
        "questionFr": "Que veut dire « Kumaa » ?",
        "correctAnswer": "Younger, small",
        "options": [
          "I am ... years old",
          "Year",
          "How old are you?",
          "Younger, small"
        ],
        "correctAnswerFr": "Cadet, petit",
        "optionsFr": [
          "J'ai ... ans",
          "Année",
          "Quel âge as-tu ?",
          "Cadet, petit"
        ],
        "explain": "\"Kumaa\" = Younger, small.",
        "explainFr": "« Kumaa » = Cadet, petit."
      },
      {
        "id": "tw-k3c7-m9",
        "type": "multiple-choice",
        "question": "What does \"Awoda\" mean?",
        "questionFr": "Que veut dire « Awoda » ?",
        "correctAnswer": "Birthday",
        "options": [
          "Joy, fun",
          "Gift",
          "Many happy returns",
          "Birthday"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Joie",
          "Cadeau",
          "Encore beaucoup d'années",
          "Anniversaire"
        ],
        "explain": "\"Awo\" = birth, \"da\" = day.",
        "explainFr": "« Awo » = naissance, « da » = jour."
      },
      {
        "id": "tw-k3c7-m10",
        "type": "multiple-choice",
        "question": "What does \"Dunsia\" mean?",
        "questionFr": "Que veut dire « Dunsia » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Sixteen",
          "Seventeen",
          "Twenty",
          "Eighteen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Seize",
          "Dix-sept",
          "Vingt",
          "Dix-huit"
        ],
        "explain": "\"Dunsia\" = Sixteen.",
        "explainFr": "« Dunsia » = Seize."
      },
      {
        "id": "tw-k3c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Nwɔtwe\" mean?",
        "questionFr": "Que veut dire « Nwɔtwe » ?",
        "correctAnswer": "Eight",
        "options": [
          "Thirteen",
          "Twelve",
          "Fifteen",
          "Eight"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Treize",
          "Douze",
          "Quinze",
          "Huit"
        ],
        "explain": "\"Nwɔtwe\" = Eight.",
        "explainFr": "« Nwɔtwe » = Huit."
      },
      {
        "id": "tw-k3c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Older, elder\" in Twi?",
        "questionFr": "Comment dit-on « Aîné » en twi ?",
        "correctAnswer": "Panin",
        "options": [
          "Wadi mfeɛ sɛn?",
          "Afe",
          "Panin",
          "Mfeɛ"
        ],
        "explain": "\"Panin\" = Older, elder.",
        "explainFr": "« Panin » = Aîné."
      },
      {
        "id": "tw-k3c7-m13",
        "type": "multiple-choice",
        "question": "What does \"Dunum\" mean?",
        "questionFr": "Que veut dire « Dunum » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Fifteen",
          "Twelve",
          "Fourteen",
          "Eight"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Quinze",
          "Douze",
          "Quatorze",
          "Huit"
        ],
        "explain": "\"Dunum\" = Fifteen.",
        "explainFr": "« Dunum » = Quinze."
      },
      {
        "id": "tw-k3c7-m14",
        "type": "type-answer",
        "question": "Type \"Gift\" in Twi",
        "questionFr": "Écris « Cadeau » en twi",
        "correctAnswer": "Akyɛdeɛ",
        "explain": "\"Akyɛdeɛ\" = Gift.",
        "explainFr": "« Akyɛdeɛ » = Cadeau."
      },
      {
        "id": "tw-k3c7-m15",
        "type": "multiple-choice",
        "question": "What does \"Afe\" mean?",
        "questionFr": "Que veut dire « Afe » ?",
        "correctAnswer": "Year",
        "options": [
          "I am ... years old",
          "Year",
          "How old are you?",
          "Years"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "J'ai ... ans",
          "Année",
          "Quel âge as-tu ?",
          "Ans"
        ],
        "explain": "\"Afe\" = Year.",
        "explainFr": "« Afe » = Année."
      },
      {
        "id": "tw-k3c7-m16",
        "type": "multiple-choice",
        "question": "What does \"Wadi mfeɛ sɛn?\" mean?",
        "questionFr": "Que veut dire « Wadi mfeɛ sɛn? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "How old are you?",
          "Younger, small",
          "I am ... years old",
          "Older, elder"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Cadet, petit",
          "J'ai ... ans",
          "Aîné"
        ],
        "explain": "\"Wadi mfeɛ sɛn?\" = how many years have you eaten?",
        "explainFr": "« Wadi mfeɛ sɛn ? » = combien d'années as-tu mangées ?"
      },
      {
        "id": "tw-k3c7-m17",
        "type": "multiple-choice",
        "question": "What does \"Dunan\" mean?",
        "questionFr": "Que veut dire « Dunan » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Fifteen",
          "Eleven",
          "Fourteen",
          "Twelve"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Quinze",
          "Onze",
          "Quatorze",
          "Douze"
        ],
        "explain": "\"Dunan\" = Fourteen.",
        "explainFr": "« Dunan » = Quatorze."
      },
      {
        "id": "tw-k3c7-m18",
        "type": "multiple-choice",
        "question": "Ama has 19 oranges. How does she say 19?",
        "questionFr": "Ama a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "Dunkron",
        "options": [
          "Dunkron",
          "Dunwɔtwe",
          "Nkron",
          "Aduonu"
        ]
      },
      {
        "id": "tw-k3c7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Wonim nkontabuo!\" What does he say?",
        "questionFr": "L'enseignant : « Wonim nkontabuo ! » Que dit-il ?",
        "correctAnswer": "You know numbers!",
        "options": [
          "You know numbers!",
          "You are hungry!",
          "Go home!",
          "Read the book!"
        ],
        "correctAnswerFr": "Tu connais les nombres !",
        "optionsFr": [
          "Tu connais les nombres !",
          "Tu as faim !",
          "Rentre !",
          "Lis le livre !"
        ],
        "explain": "\"Nkontabuo\" = counting, numbers.",
        "explainFr": "« Nkontabuo » = le calcul, les nombres.",
        "talk": {
          "who": "elder",
          "line": "Wonim nkontabuo!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-3
  // >>> stage-4 (art/lessons/twi_stage4.py)
  {
    "id": "tw-k4a-1",
    "stageId": "twi-stage-4",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Maame Esi's kiosk: what is for sale",
    "titleFr": "Le kiosque de Maame Esi : ce qui est à vendre",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4a1-q1",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Mepa wo kyɛw, ma me samina.\"",
        "questionFr": "Fais ce que demande Ama : « Mepa wo kyɛw, ma me samina. »",
        "correctAnswer": "Give the soap",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le savon",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "\"Samina\" = soap.",
        "explainFr": "« Samina » = savon.",
        "act": {
          "scene": "shop",
          "line": "Mepa wo kyɛw, ma me samina.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Samina\" mean?",
        "questionFr": "Que veut dire « Samina » ?",
        "correctAnswer": "Soap",
        "options": [
          "Eggs",
          "Soap",
          "Oil",
          "Bread"
        ],
        "correctAnswerFr": "Savon",
        "optionsFr": [
          "Œufs",
          "Savon",
          "Huile",
          "Pain"
        ],
        "explain": "\"Samina\" = Soap.",
        "explainFr": "« Samina » = Savon."
      },
      {
        "id": "tw-k4a1-q3",
        "type": "multiple-choice",
        "question": "What does \"Paanoo\" mean?",
        "questionFr": "Que veut dire « Paanoo » ?",
        "correctAnswer": "Bread",
        "options": [
          "Sugar",
          "Bread",
          "Eggs",
          "Soap"
        ],
        "correctAnswerFr": "Pain",
        "optionsFr": [
          "Sucre",
          "Pain",
          "Œufs",
          "Savon"
        ],
        "explain": "\"Paanoo\" = Bread.",
        "explainFr": "« Paanoo » = Pain."
      },
      {
        "id": "tw-k4a1-q4",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Ma me paanoo.\"",
        "questionFr": "Fais ce que demande Kwabena : « Ma me paanoo. »",
        "correctAnswer": "Give the bread",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the rice",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne le pain",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne le riz",
          "Donne le sucre"
        ],
        "explain": "\"Paanoo\" = bread.",
        "explainFr": "« Paanoo » = pain.",
        "act": {
          "scene": "shop",
          "line": "Ma me paanoo.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4a1-q5",
        "type": "multiple-choice",
        "question": "What does \"Nkesua\" mean?",
        "questionFr": "Que veut dire « Nkesua » ?",
        "correctAnswer": "Eggs",
        "options": [
          "Eggs",
          "Rice",
          "Soap",
          "Oil"
        ],
        "correctAnswerFr": "Œufs",
        "optionsFr": [
          "Œufs",
          "Riz",
          "Savon",
          "Huile"
        ],
        "explain": "\"Nkesua\" = Eggs.",
        "explainFr": "« Nkesua » = Œufs."
      },
      {
        "id": "tw-k4a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ngo\" mean?",
        "questionFr": "Que veut dire « Ngo » ?",
        "correctAnswer": "Oil",
        "options": [
          "Trader, seller",
          "Oil",
          "Sugar",
          "Bread"
        ],
        "correctAnswerFr": "Huile",
        "optionsFr": [
          "Commerçant",
          "Huile",
          "Sucre",
          "Pain"
        ],
        "explain": "\"Ngo\" = oil; \"ngo kɔkɔɔ\" = red palm oil.",
        "explainFr": "« Ngo » = huile ; « ngo kɔkɔɔ » = huile de palme rouge."
      },
      {
        "id": "tw-k4a1-q7",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Mepɛ nkesua.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Mepɛ nkesua. »",
        "correctAnswer": "Give the eggs",
        "options": [
          "Give the bread",
          "Give the eggs",
          "Give the oil",
          "Give the rice"
        ],
        "correctAnswerFr": "Donne les œufs",
        "optionsFr": [
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le riz"
        ],
        "explain": "\"Nkesua\" = eggs.",
        "explainFr": "« Nkesua » = œufs.",
        "act": {
          "scene": "shop",
          "line": "Mepɛ nkesua.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4a1-q8",
        "type": "multiple-choice",
        "question": "What does \"Ɛmo\" mean?",
        "questionFr": "Que veut dire « Ɛmo » ?",
        "correctAnswer": "Rice",
        "options": [
          "Bread",
          "Rice",
          "Soap",
          "Trader, seller"
        ],
        "correctAnswerFr": "Riz",
        "optionsFr": [
          "Pain",
          "Riz",
          "Savon",
          "Commerçant"
        ],
        "explain": "\"Ɛmo\" = Rice.",
        "explainFr": "« Ɛmo » = Riz."
      },
      {
        "id": "tw-k4a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Asikyire\" mean?",
        "questionFr": "Que veut dire « Asikyire » ?",
        "correctAnswer": "Sugar",
        "options": [
          "Sugar",
          "Bread",
          "Eggs",
          "Trader, seller"
        ],
        "correctAnswerFr": "Sucre",
        "optionsFr": [
          "Sucre",
          "Pain",
          "Œufs",
          "Commerçant"
        ],
        "explain": "\"Asikyire\" = Sugar.",
        "explainFr": "« Asikyire » = Sucre."
      },
      {
        "id": "tw-k4a1-q10",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Ma me ngo, me ba.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Ma me ngo, me ba. »",
        "correctAnswer": "Give the oil",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the oil",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne l'huile",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le sucre"
        ],
        "explain": "\"Ngo\" = oil.",
        "explainFr": "« Ngo » = huile.",
        "act": {
          "scene": "shop",
          "line": "Ma me ngo, me ba.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4a1-q11",
        "type": "multiple-choice",
        "question": "What does \"Ɔdwadini\" mean?",
        "questionFr": "Que veut dire « Ɔdwadini » ?",
        "correctAnswer": "Trader, seller",
        "options": [
          "Trader, seller",
          "Oil",
          "Eggs",
          "Soap"
        ],
        "correctAnswerFr": "Commerçant",
        "optionsFr": [
          "Commerçant",
          "Huile",
          "Œufs",
          "Savon"
        ],
        "explain": "\"Ɔdwadini\" = Trader, seller.",
        "explainFr": "« Ɔdwadini » = Commerçant."
      },
      {
        "id": "tw-k4a1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Soap\" in Twi?",
        "questionFr": "Comment dit-on « Savon » en twi ?",
        "correctAnswer": "Samina",
        "options": [
          "Nkesua",
          "Ɔdwadini",
          "Asikyire",
          "Samina"
        ],
        "explain": "\"Samina\" = Soap.",
        "explainFr": "« Samina » = Savon."
      },
      {
        "id": "tw-k4a1-q13",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Ɛmo wɔ hɔ? Ma me bi.\"",
        "questionFr": "Fais ce que demande Ama : « Ɛmo wɔ hɔ? Ma me bi. »",
        "correctAnswer": "Give the rice",
        "options": [
          "Give the bread",
          "Give the oil",
          "Give the rice",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne le riz",
        "optionsFr": [
          "Donne le pain",
          "Donne l'huile",
          "Donne le riz",
          "Donne le sucre"
        ],
        "explain": "\"Ɛmo wɔ hɔ?\" = is there rice? \"Ma me bi\" = give me some.",
        "explainFr": "« Ɛmo wɔ hɔ ? » = il y a du riz ? « Ma me bi » = donne-m'en.",
        "act": {
          "scene": "shop",
          "line": "Ɛmo wɔ hɔ? Ma me bi.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4a1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Oil\" in Twi?",
        "questionFr": "Comment dit-on « Huile » en twi ?",
        "correctAnswer": "Ngo",
        "options": [
          "Asikyire",
          "Paanoo",
          "Ngo",
          "Ɛmo"
        ],
        "explain": "\"Ngo\" = oil; \"ngo kɔkɔɔ\" = red palm oil.",
        "explainFr": "« Ngo » = huile ; « ngo kɔkɔɔ » = huile de palme rouge."
      },
      {
        "id": "tw-k4a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Rice\" in Twi?",
        "questionFr": "Comment dit-on « Riz » en twi ?",
        "correctAnswer": "Ɛmo",
        "options": [
          "Nkesua",
          "Samina",
          "Ɛmo",
          "Asikyire"
        ],
        "explain": "\"Ɛmo\" = Rice.",
        "explainFr": "« Ɛmo » = Riz."
      },
      {
        "id": "tw-k4a1-q16",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Ma me asikyire kakra.\"",
        "questionFr": "Fais ce que demande Kwabena : « Ma me asikyire kakra. »",
        "correctAnswer": "Give the sugar",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the rice",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne le sucre",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne le riz",
          "Donne le sucre"
        ],
        "explain": "\"Asikyire\" = sugar, \"kakra\" = a little.",
        "explainFr": "« Asikyire » = sucre, « kakra » = un peu.",
        "act": {
          "scene": "shop",
          "line": "Ma me asikyire kakra.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4a1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Eggs\" in Twi?",
        "questionFr": "Comment dit-on « Œufs » en twi ?",
        "correctAnswer": "Nkesua",
        "options": [
          "Ɔdwadini",
          "Nkesua",
          "Asikyire",
          "Paanoo"
        ],
        "explain": "\"Nkesua\" = Eggs.",
        "explainFr": "« Nkesua » = Œufs."
      },
      {
        "id": "tw-k4a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Sugar\" in Twi?",
        "questionFr": "Comment dit-on « Sucre » en twi ?",
        "correctAnswer": "Asikyire",
        "options": [
          "Asikyire",
          "Paanoo",
          "Ɛmo",
          "Ɔdwadini"
        ],
        "explain": "\"Asikyire\" = Sugar.",
        "explainFr": "« Asikyire » = Sucre."
      },
      {
        "id": "tw-k4a1-q19",
        "type": "multiple-choice",
        "question": "Maame Esi says \"Woyɛ ɔdwadini pa!\" What are you?",
        "questionFr": "Maame Esi dit « Woyɛ ɔdwadini pa ! » Que es-tu ?",
        "correctAnswer": "A good seller",
        "options": [
          "A good seller",
          "A good cook",
          "A teacher",
          "A drummer"
        ],
        "correctAnswerFr": "Un bon vendeur",
        "optionsFr": [
          "Un bon vendeur",
          "Un bon cuisinier",
          "Un enseignant",
          "Un tambourineur"
        ]
      },
      {
        "id": "tw-k4a1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Bread\" in Twi?",
        "questionFr": "Comment dit-on « Pain » en twi ?",
        "correctAnswer": "Paanoo",
        "options": [
          "Ɛmo",
          "Ɔdwadini",
          "Nkesua",
          "Paanoo"
        ],
        "explain": "\"Paanoo\" = Bread.",
        "explainFr": "« Paanoo » = Pain."
      }
    ]
  },
  {
    "id": "tw-k4a-2",
    "stageId": "twi-stage-4",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Kɔkɔɔ, fitaa, tuntum: colours",
    "titleFr": "Kɔkɔɔ, fitaa, tuntum : les couleurs",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4a2-q1",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Ma me kuruwa kɔkɔɔ no.\"",
        "questionFr": "Fais ce que demande Ama : « Ma me kuruwa kɔkɔɔ no. »",
        "correctAnswer": "Give the red cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse rouge",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"Kuruwa kɔkɔɔ\" = the red cup: the colour comes after.",
        "explainFr": "« Kuruwa kɔkɔɔ » = la tasse rouge : la couleur vient après.",
        "act": {
          "scene": "shop",
          "line": "Ma me kuruwa kɔkɔɔ no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Kɔkɔɔ\" mean?",
        "questionFr": "Que veut dire « Kɔkɔɔ » ?",
        "correctAnswer": "Red",
        "options": [
          "Red",
          "Green",
          "Black",
          "Cup"
        ],
        "correctAnswerFr": "Rouge",
        "optionsFr": [
          "Rouge",
          "Vert",
          "Noir",
          "Tasse"
        ],
        "explain": "\"Kɔkɔɔ\" = Red.",
        "explainFr": "« Kɔkɔɔ » = Rouge."
      },
      {
        "id": "tw-k4a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Fitaa\" mean?",
        "questionFr": "Que veut dire « Fitaa » ?",
        "correctAnswer": "White",
        "options": [
          "Green",
          "Black",
          "White",
          "Cup"
        ],
        "correctAnswerFr": "Blanc",
        "optionsFr": [
          "Vert",
          "Noir",
          "Blanc",
          "Tasse"
        ],
        "explain": "\"Fitaa\" = White.",
        "explainFr": "« Fitaa » = Blanc."
      },
      {
        "id": "tw-k4a2-q4",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Mepɛ kuruwa fitaa no.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Mepɛ kuruwa fitaa no. »",
        "correctAnswer": "Give the white cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse blanche",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"Fitaa\" = white.",
        "explainFr": "« Fitaa » = blanc.",
        "act": {
          "scene": "shop",
          "line": "Mepɛ kuruwa fitaa no.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4a2-q5",
        "type": "multiple-choice",
        "question": "What does \"Tuntum\" mean?",
        "questionFr": "Que veut dire « Tuntum » ?",
        "correctAnswer": "Black",
        "options": [
          "Red",
          "Black",
          "Cup",
          "Yellow"
        ],
        "correctAnswerFr": "Noir",
        "optionsFr": [
          "Rouge",
          "Noir",
          "Tasse",
          "Jaune"
        ],
        "explain": "\"Tuntum\" = Black.",
        "explainFr": "« Tuntum » = Noir."
      },
      {
        "id": "tw-k4a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Akokɔsrade\" mean?",
        "questionFr": "Que veut dire « Akokɔsrade » ?",
        "correctAnswer": "Yellow",
        "options": [
          "Black",
          "Yellow",
          "White",
          "Cup"
        ],
        "correctAnswerFr": "Jaune",
        "optionsFr": [
          "Noir",
          "Jaune",
          "Blanc",
          "Tasse"
        ],
        "explain": "\"Akokɔ srade\" = chicken fat: the yellow colour.",
        "explainFr": "« Akokɔ srade » = graisse de poulet : le jaune."
      },
      {
        "id": "tw-k4a2-q7",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Kuruwa tuntum no, mepa wo kyɛw.\"",
        "questionFr": "Fais ce que demande Kwabena : « Kuruwa tuntum no, mepa wo kyɛw. »",
        "correctAnswer": "Give the black cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse noire",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"Tuntum\" = black.",
        "explainFr": "« Tuntum » = noir.",
        "act": {
          "scene": "shop",
          "line": "Kuruwa tuntum no, mepa wo kyɛw.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Ahabammono\" mean?",
        "questionFr": "Que veut dire « Ahabammono » ?",
        "correctAnswer": "Green",
        "options": [
          "Green",
          "Yellow",
          "Black",
          "White"
        ],
        "correctAnswerFr": "Vert",
        "optionsFr": [
          "Vert",
          "Jaune",
          "Noir",
          "Blanc"
        ],
        "explain": "\"Ahabammono\" = fresh leaf: green.",
        "explainFr": "« Ahabammono » = feuille fraîche : vert."
      },
      {
        "id": "tw-k4a2-q9",
        "type": "multiple-choice",
        "question": "What does \"Kuruwa\" mean?",
        "questionFr": "Que veut dire « Kuruwa » ?",
        "correctAnswer": "Cup",
        "options": [
          "White",
          "Cup",
          "Green",
          "Black"
        ],
        "correctAnswerFr": "Tasse",
        "optionsFr": [
          "Blanc",
          "Tasse",
          "Vert",
          "Noir"
        ],
        "explain": "\"Kuruwa\" = Cup.",
        "explainFr": "« Kuruwa » = Tasse."
      },
      {
        "id": "tw-k4a2-q10",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Ma me kuruwa akokɔsrade no.\"",
        "questionFr": "Fais ce que demande Ama : « Ma me kuruwa akokɔsrade no. »",
        "correctAnswer": "Give the yellow cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse jaune",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"Akokɔsrade\" = yellow.",
        "explainFr": "« Akokɔsrade » = jaune.",
        "act": {
          "scene": "shop",
          "line": "Ma me kuruwa akokɔsrade no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4a2-q11",
        "type": "type-answer",
        "question": "Type \"White\" in Twi",
        "questionFr": "Écris « Blanc » en twi",
        "correctAnswer": "Fitaa",
        "explain": "\"Fitaa\" = White.",
        "explainFr": "« Fitaa » = Blanc."
      },
      {
        "id": "tw-k4a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Yellow\" in Twi?",
        "questionFr": "Comment dit-on « Jaune » en twi ?",
        "correctAnswer": "Akokɔsrade",
        "options": [
          "Ahabammono",
          "Kɔkɔɔ",
          "Tuntum",
          "Akokɔsrade"
        ],
        "explain": "\"Akokɔ srade\" = chicken fat: the yellow colour.",
        "explainFr": "« Akokɔ srade » = graisse de poulet : le jaune."
      },
      {
        "id": "tw-k4a2-q13",
        "type": "multiple-choice",
        "question": "Ghana's flag is red, yellow and green. Which word is green?",
        "questionFr": "Le drapeau du Ghana est rouge, jaune et vert. Quel mot veut dire vert ?",
        "correctAnswer": "Ahabammono",
        "options": [
          "Ahabammono",
          "Kɔkɔɔ",
          "Akokɔsrade",
          "Tuntum"
        ],
        "explain": "The black star in the middle: nsoromma tuntum.",
        "explainFr": "L'étoile noire au milieu : nsoromma tuntum."
      },
      {
        "id": "tw-k4a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Green\" in Twi?",
        "questionFr": "Comment dit-on « Vert » en twi ?",
        "correctAnswer": "Ahabammono",
        "options": [
          "Kɔkɔɔ",
          "Ahabammono",
          "Fitaa",
          "Akokɔsrade"
        ],
        "explain": "\"Ahabammono\" = fresh leaf: green.",
        "explainFr": "« Ahabammono » = feuille fraîche : vert."
      },
      {
        "id": "tw-k4a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Cup\" in Twi?",
        "questionFr": "Comment dit-on « Tasse » en twi ?",
        "correctAnswer": "Kuruwa",
        "options": [
          "Tuntum",
          "Kuruwa",
          "Ahabammono",
          "Akokɔsrade"
        ],
        "explain": "\"Kuruwa\" = Cup.",
        "explainFr": "« Kuruwa » = Tasse."
      },
      {
        "id": "tw-k4a2-q16",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Kuruwa kɔkɔɔ no, ɛnyɛ fitaa no.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Kuruwa kɔkɔɔ no, ɛnyɛ fitaa no. »",
        "correctAnswer": "Give the red cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse rouge",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"Ɛnyɛ\" = not: the red one, not the white one.",
        "explainFr": "« Ɛnyɛ » = pas : la rouge, pas la blanche.",
        "act": {
          "scene": "shop",
          "line": "Kuruwa kɔkɔɔ no, ɛnyɛ fitaa no.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Red\" in Twi?",
        "questionFr": "Comment dit-on « Rouge » en twi ?",
        "correctAnswer": "Kɔkɔɔ",
        "options": [
          "Kuruwa",
          "Kɔkɔɔ",
          "Ahabammono",
          "Fitaa"
        ],
        "explain": "\"Kɔkɔɔ\" = Red.",
        "explainFr": "« Kɔkɔɔ » = Rouge."
      },
      {
        "id": "tw-k4a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Black\" in Twi?",
        "questionFr": "Comment dit-on « Noir » en twi ?",
        "correctAnswer": "Tuntum",
        "options": [
          "Tuntum",
          "Kuruwa",
          "Ahabammono",
          "Kɔkɔɔ"
        ],
        "explain": "\"Tuntum\" = Black.",
        "explainFr": "« Tuntum » = Noir."
      },
      {
        "id": "tw-k4a2-q19",
        "type": "type-answer",
        "question": "Type \"Red\" in Twi",
        "questionFr": "Écris « Rouge » en twi",
        "correctAnswer": "Kɔkɔɔ",
        "explain": "\"Kɔkɔɔ\" = Red.",
        "explainFr": "« Kɔkɔɔ » = Rouge."
      },
      {
        "id": "tw-k4a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"White\" in Twi?",
        "questionFr": "Comment dit-on « Blanc » en twi ?",
        "correctAnswer": "Fitaa",
        "options": [
          "Akokɔsrade",
          "Ahabammono",
          "Kuruwa",
          "Fitaa"
        ],
        "explain": "\"Fitaa\" = White.",
        "explainFr": "« Fitaa » = Blanc."
      }
    ]
  },
  {
    "id": "tw-k4a-3",
    "stageId": "twi-stage-4",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Sidi: paying in cedis",
    "titleFr": "Sidi : payer en cédis",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4a3-q1",
        "type": "multiple-choice",
        "question": "What does \"Sidi\" mean?",
        "questionFr": "Que veut dire « Sidi » ?",
        "correctAnswer": "Cedi",
        "options": [
          "Change (money back)",
          "Cedi",
          "Forty",
          "Fifty"
        ],
        "correctAnswerFr": "Cédi",
        "optionsFr": [
          "La monnaie",
          "Cédi",
          "Quarante",
          "Cinquante"
        ],
        "explain": "\"Sidi\" = the cedi, Ghana's money (GH₵); 100 pesewas = 1 cedi.",
        "explainFr": "« Sidi » = le cédi, la monnaie du Ghana ; 100 pesewas = 1 cédi."
      },
      {
        "id": "tw-k4a3-q2",
        "type": "multiple-choice",
        "question": "Nana Owusu brought things for the shop and says: \"Ɛyɛ sidi aduonu.\" Pay with GH₵10 notes.",
        "questionFr": "Nana Owusu a livré la boutique et dit : « Ɛyɛ sidi aduonu. » Paie avec des billets de 10 cédis.",
        "correctAnswer": "20",
        "options": [
          "10",
          "20",
          "30",
          "40"
        ],
        "explain": "\"Sidi aduonu\" = twenty cedis: two GH₵10 notes.",
        "explainFr": "« Sidi aduonu » = vingt cédis : deux billets de 10.",
        "act": {
          "scene": "shop",
          "line": "Ɛyɛ sidi aduonu.",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "tw-k4a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Aduasa\" mean?",
        "questionFr": "Que veut dire « Aduasa » ?",
        "correctAnswer": "Thirty",
        "options": [
          "Change (money back)",
          "Forty",
          "Thirty",
          "Pay"
        ],
        "correctAnswerFr": "Trente",
        "optionsFr": [
          "La monnaie",
          "Quarante",
          "Trente",
          "Payer"
        ],
        "explain": "\"Aduasa\" = Thirty.",
        "explainFr": "« Aduasa » = Trente."
      },
      {
        "id": "tw-k4a3-q4",
        "type": "multiple-choice",
        "question": "What does \"Aduanan\" mean?",
        "questionFr": "Que veut dire « Aduanan » ?",
        "correctAnswer": "Forty",
        "options": [
          "Cedi",
          "Pay",
          "Fifty",
          "Forty"
        ],
        "correctAnswerFr": "Quarante",
        "optionsFr": [
          "Cédi",
          "Payer",
          "Cinquante",
          "Quarante"
        ],
        "explain": "\"Aduanan\" = Forty.",
        "explainFr": "« Aduanan » = Quarante."
      },
      {
        "id": "tw-k4a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Aduonum\" mean?",
        "questionFr": "Que veut dire « Aduonum » ?",
        "correctAnswer": "Fifty",
        "options": [
          "Change (money back)",
          "Pay",
          "Forty",
          "Fifty"
        ],
        "correctAnswerFr": "Cinquante",
        "optionsFr": [
          "La monnaie",
          "Payer",
          "Quarante",
          "Cinquante"
        ],
        "explain": "\"Aduonum\" = Fifty.",
        "explainFr": "« Aduonum » = Cinquante."
      },
      {
        "id": "tw-k4a3-q6",
        "type": "multiple-choice",
        "question": "Ama brought things for the shop and says: \"Tua sidi aduasa.\" Pay with GH₵10 notes.",
        "questionFr": "Ama a livré la boutique et dit : « Tua sidi aduasa. » Paie avec des billets de 10 cédis.",
        "correctAnswer": "30",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "\"Aduasa\" = thirty.",
        "explainFr": "« Aduasa » = trente.",
        "act": {
          "scene": "shop",
          "line": "Tua sidi aduasa.",
          "npc": "woman",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "tw-k4a3-q7",
        "type": "multiple-choice",
        "question": "What does \"Tua ka\" mean?",
        "questionFr": "Que veut dire « Tua ka » ?",
        "correctAnswer": "Pay",
        "options": [
          "Cedi",
          "Forty",
          "Change (money back)",
          "Pay"
        ],
        "correctAnswerFr": "Payer",
        "optionsFr": [
          "Cédi",
          "Quarante",
          "La monnaie",
          "Payer"
        ],
        "explain": "\"Tua ka\" = pay the debt: pay.",
        "explainFr": "« Tua ka » = payer la dette : payer."
      },
      {
        "id": "tw-k4a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Nsesa\" mean?",
        "questionFr": "Que veut dire « Nsesa » ?",
        "correctAnswer": "Change (money back)",
        "options": [
          "Forty",
          "Thirty",
          "Change (money back)",
          "Cedi"
        ],
        "correctAnswerFr": "La monnaie",
        "optionsFr": [
          "Quarante",
          "Trente",
          "La monnaie",
          "Cédi"
        ],
        "explain": "\"Nsesa\" = Change (money back).",
        "explainFr": "« Nsesa » = La monnaie."
      },
      {
        "id": "tw-k4a3-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Cedi\" in Twi?",
        "questionFr": "Comment dit-on « Cédi » en twi ?",
        "correctAnswer": "Sidi",
        "options": [
          "Tua ka",
          "Aduasa",
          "Sidi",
          "Aduanan"
        ],
        "explain": "\"Sidi\" = the cedi, Ghana's money (GH₵); 100 pesewas = 1 cedi.",
        "explainFr": "« Sidi » = le cédi, la monnaie du Ghana ; 100 pesewas = 1 cédi."
      },
      {
        "id": "tw-k4a3-q10",
        "type": "multiple-choice",
        "question": "Kwabena brought things for the shop and says: \"Ne nyinaa yɛ sidi aduanan.\" Pay with GH₵10 notes.",
        "questionFr": "Kwabena a livré la boutique et dit : « Ne nyinaa yɛ sidi aduanan. » Paie avec des billets de 10 cédis.",
        "correctAnswer": "40",
        "options": [
          "30",
          "40",
          "50",
          "60"
        ],
        "explain": "\"Ne nyinaa\" = all of it: forty cedis.",
        "explainFr": "« Ne nyinaa » = le tout : quarante cédis.",
        "act": {
          "scene": "shop",
          "line": "Ne nyinaa yɛ sidi aduanan.",
          "npc": "ugo",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "tw-k4a3-q11",
        "type": "type-answer",
        "question": "Type \"Forty\" in Twi",
        "questionFr": "Écris « Quarante » en twi",
        "correctAnswer": "Aduanan",
        "explain": "\"Aduanan\" = Forty.",
        "explainFr": "« Aduanan » = Quarante."
      },
      {
        "id": "tw-k4a3-q12",
        "type": "type-answer",
        "question": "Type \"Thirty\" in Twi",
        "questionFr": "Écris « Trente » en twi",
        "correctAnswer": "Aduasa",
        "explain": "\"Aduasa\" = Thirty.",
        "explainFr": "« Aduasa » = Trente."
      },
      {
        "id": "tw-k4a3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Forty\" in Twi?",
        "questionFr": "Comment dit-on « Quarante » en twi ?",
        "correctAnswer": "Aduanan",
        "options": [
          "Aduanan",
          "Aduasa",
          "Tua ka",
          "Aduonum"
        ],
        "explain": "\"Aduanan\" = Forty.",
        "explainFr": "« Aduanan » = Quarante."
      },
      {
        "id": "tw-k4a3-q14",
        "type": "multiple-choice",
        "question": "Nana Owusu brought things for the shop and says: \"Ɛyɛ sidi aduonum.\" Pay with GH₵10 notes.",
        "questionFr": "Nana Owusu a livré la boutique et dit : « Ɛyɛ sidi aduonum. » Paie avec des billets de 10 cédis.",
        "correctAnswer": "50",
        "options": [
          "40",
          "50",
          "60",
          "70"
        ],
        "explain": "\"Aduonum\" = fifty.",
        "explainFr": "« Aduonum » = cinquante.",
        "act": {
          "scene": "shop",
          "line": "Ɛyɛ sidi aduonum.",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "tw-k4a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Fifty\" in Twi?",
        "questionFr": "Comment dit-on « Cinquante » en twi ?",
        "correctAnswer": "Aduonum",
        "options": [
          "Aduasa",
          "Aduanan",
          "Aduonum",
          "Tua ka"
        ],
        "explain": "\"Aduonum\" = Fifty.",
        "explainFr": "« Aduonum » = Cinquante."
      },
      {
        "id": "tw-k4a3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Thirty\" in Twi?",
        "questionFr": "Comment dit-on « Trente » en twi ?",
        "correctAnswer": "Aduasa",
        "options": [
          "Nsesa",
          "Sidi",
          "Tua ka",
          "Aduasa"
        ],
        "explain": "\"Aduasa\" = Thirty.",
        "explainFr": "« Aduasa » = Trente."
      },
      {
        "id": "tw-k4a3-q17",
        "type": "multiple-choice",
        "question": "You paid too much. What do you ask for?",
        "questionFr": "Tu as trop payé. Que demandes-tu ?",
        "correctAnswer": "Ma me nsesa",
        "options": [
          "Ma me nsesa",
          "Ma me samina",
          "Tua ka",
          "Da yie"
        ],
        "explain": "\"Nsesa\" = change, the money back.",
        "explainFr": "« Nsesa » = la monnaie."
      },
      {
        "id": "tw-k4a3-q18",
        "type": "type-answer",
        "question": "Type \"Cedi\" in Twi",
        "questionFr": "Écris « Cédi » en twi",
        "correctAnswer": "Sidi",
        "explain": "\"Sidi\" = the cedi, Ghana's money (GH₵); 100 pesewas = 1 cedi.",
        "explainFr": "« Sidi » = le cédi, la monnaie du Ghana ; 100 pesewas = 1 cédi."
      },
      {
        "id": "tw-k4a3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Pay\" in Twi?",
        "questionFr": "Comment dit-on « Payer » en twi ?",
        "correctAnswer": "Tua ka",
        "options": [
          "Aduanan",
          "Nsesa",
          "Aduonum",
          "Tua ka"
        ],
        "explain": "\"Tua ka\" = pay the debt: pay.",
        "explainFr": "« Tua ka » = payer la dette : payer."
      },
      {
        "id": "tw-k4a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Change (money back)\" in Twi?",
        "questionFr": "Comment dit-on « La monnaie » en twi ?",
        "correctAnswer": "Nsesa",
        "options": [
          "Nsesa",
          "Tua ka",
          "Sidi",
          "Aduonum"
        ],
        "explain": "\"Nsesa\" = Change (money back).",
        "explainFr": "« Nsesa » = La monnaie."
      }
    ]
  },
  {
    "id": "tw-k4a-4",
    "stageId": "twi-stage-4",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "So, mu, ase: on, in, under",
    "titleFr": "So, mu, ase : sur, dans, sous",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4a4-q1",
        "type": "multiple-choice",
        "question": "What does \"So\" mean?",
        "questionFr": "Que veut dire « So » ?",
        "correctAnswer": "On",
        "options": [
          "On",
          "Put",
          "Under",
          "Table"
        ],
        "correctAnswerFr": "Sur",
        "optionsFr": [
          "Sur",
          "Mettre",
          "Sous",
          "Table"
        ],
        "explain": "\"So\" = On.",
        "explainFr": "« So » = Sur."
      },
      {
        "id": "tw-k4a4-q2",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"To samina no ɛpono no so.\"",
        "questionFr": "Fais ce que dit Ama : « To samina no ɛpono no so. »",
        "correctAnswer": "Put the soap on the table",
        "options": [
          "Put the soap on the table",
          "Put the soap in the basket",
          "Put the soap under the bench",
          "Put the bread on the table"
        ],
        "correctAnswerFr": "Mets le savon sur la table",
        "optionsFr": [
          "Mets le savon sur la table",
          "Mets le savon dans le panier",
          "Mets le savon sous le banc",
          "Mets le pain sur la table"
        ],
        "explain": "\"Ɛpono no so\" = on the table.",
        "explainFr": "« Ɛpono no so » = sur la table.",
        "act": {
          "scene": "shop",
          "line": "To samina no ɛpono no so.",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "tw-k4a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Mu\" mean?",
        "questionFr": "Que veut dire « Mu » ?",
        "correctAnswer": "In",
        "options": [
          "In",
          "Basket",
          "On",
          "Under"
        ],
        "correctAnswerFr": "Dans",
        "optionsFr": [
          "Dans",
          "Panier",
          "Sur",
          "Sous"
        ],
        "explain": "\"Mu\" = In.",
        "explainFr": "« Mu » = Dans."
      },
      {
        "id": "tw-k4a4-q4",
        "type": "multiple-choice",
        "question": "What does \"Ase\" mean?",
        "questionFr": "Que veut dire « Ase » ?",
        "correctAnswer": "Under",
        "options": [
          "Under",
          "In",
          "Put",
          "Basket"
        ],
        "correctAnswerFr": "Sous",
        "optionsFr": [
          "Sous",
          "Dans",
          "Mettre",
          "Panier"
        ],
        "explain": "\"Ase\" = Under.",
        "explainFr": "« Ase » = Sous."
      },
      {
        "id": "tw-k4a4-q5",
        "type": "multiple-choice",
        "question": "What does \"To\" mean?",
        "questionFr": "Que veut dire « To » ?",
        "correctAnswer": "Put",
        "options": [
          "Basket",
          "Under",
          "Put",
          "On"
        ],
        "correctAnswerFr": "Mettre",
        "optionsFr": [
          "Panier",
          "Sous",
          "Mettre",
          "Sur"
        ],
        "explain": "\"To ... so\" = put on, \"to ... mu\" = put in, \"to ... ase\" = put under.",
        "explainFr": "« To ... so » = mettre sur, « to ... mu » = mettre dans, « to ... ase » = mettre sous."
      },
      {
        "id": "tw-k4a4-q6",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"To paanoo no kɛntɛn no mu.\"",
        "questionFr": "Fais ce que dit Ama : « To paanoo no kɛntɛn no mu. »",
        "correctAnswer": "Put the bread in the basket",
        "options": [
          "Put the bread on the table",
          "Put the bread in the basket",
          "Put the bread under the bench",
          "Put the eggs in the basket"
        ],
        "correctAnswerFr": "Mets le pain dans le panier",
        "optionsFr": [
          "Mets le pain sur la table",
          "Mets le pain dans le panier",
          "Mets le pain sous le banc",
          "Mets les œufs dans le panier"
        ],
        "explain": "\"Kɛntɛn no mu\" = in the basket.",
        "explainFr": "« Kɛntɛn no mu » = dans le panier.",
        "act": {
          "scene": "shop",
          "line": "To paanoo no kɛntɛn no mu.",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "tw-k4a4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ɛpono\" mean?",
        "questionFr": "Que veut dire « Ɛpono » ?",
        "correctAnswer": "Table",
        "options": [
          "On",
          "Under",
          "Basket",
          "Table"
        ],
        "correctAnswerFr": "Table",
        "optionsFr": [
          "Sur",
          "Sous",
          "Panier",
          "Table"
        ],
        "explain": "\"Ɛpono\" = Table.",
        "explainFr": "« Ɛpono » = Table."
      },
      {
        "id": "tw-k4a4-q8",
        "type": "multiple-choice",
        "question": "What does \"Kɛntɛn\" mean?",
        "questionFr": "Que veut dire « Kɛntɛn » ?",
        "correctAnswer": "Basket",
        "options": [
          "In",
          "Basket",
          "On",
          "Under"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Dans",
          "Panier",
          "Sur",
          "Sous"
        ],
        "explain": "\"Kɛntɛn\" = Basket.",
        "explainFr": "« Kɛntɛn » = Panier."
      },
      {
        "id": "tw-k4a4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"On\" in Twi?",
        "questionFr": "Comment dit-on « Sur » en twi ?",
        "correctAnswer": "So",
        "options": [
          "So",
          "To",
          "Kɛntɛn",
          "Ɛpono"
        ],
        "explain": "\"So\" = On.",
        "explainFr": "« So » = Sur."
      },
      {
        "id": "tw-k4a4-q10",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu says: \"To ngo no akonnwa no ase.\"",
        "questionFr": "Fais ce que dit Nana Owusu : « To ngo no akonnwa no ase. »",
        "correctAnswer": "Put the oil under the bench",
        "options": [
          "Put the oil on the table",
          "Put the oil in the basket",
          "Put the oil under the bench",
          "Put the rice under the bench"
        ],
        "correctAnswerFr": "Mets l'huile sous le banc",
        "optionsFr": [
          "Mets l'huile sur la table",
          "Mets l'huile dans le panier",
          "Mets l'huile sous le banc",
          "Mets le riz sous le banc"
        ],
        "explain": "\"Akonnwa no ase\" = under the bench.",
        "explainFr": "« Akonnwa no ase » = sous le banc.",
        "act": {
          "scene": "shop",
          "line": "To ngo no akonnwa no ase.",
          "npc": "elder",
          "put": true
        }
      },
      {
        "id": "tw-k4a4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Table\" in Twi?",
        "questionFr": "Comment dit-on « Table » en twi ?",
        "correctAnswer": "Ɛpono",
        "options": [
          "Kɛntɛn",
          "Ɛpono",
          "So",
          "Ase"
        ],
        "explain": "\"Ɛpono\" = Table.",
        "explainFr": "« Ɛpono » = Table."
      },
      {
        "id": "tw-k4a4-q12",
        "type": "type-answer",
        "question": "Type \"In\" in Twi",
        "questionFr": "Écris « Dans » en twi",
        "correctAnswer": "Mu",
        "explain": "\"Mu\" = In.",
        "explainFr": "« Mu » = Dans."
      },
      {
        "id": "tw-k4a4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"In\" in Twi?",
        "questionFr": "Comment dit-on « Dans » en twi ?",
        "correctAnswer": "Mu",
        "options": [
          "Ɛpono",
          "Mu",
          "So",
          "Kɛntɛn"
        ],
        "explain": "\"Mu\" = In.",
        "explainFr": "« Mu » = Dans."
      },
      {
        "id": "tw-k4a4-q14",
        "type": "multiple-choice",
        "question": "Do what Kwabena says: \"To nkesua no ɛpono no so, brɛoo!\"",
        "questionFr": "Fais ce que dit Kwabena : « To nkesua no ɛpono no so, brɛoo! »",
        "correctAnswer": "Put the eggs on the table",
        "options": [
          "Put the eggs on the table",
          "Put the eggs in the basket",
          "Put the eggs under the bench",
          "Put the sugar on the table"
        ],
        "correctAnswerFr": "Mets les œufs sur la table",
        "optionsFr": [
          "Mets les œufs sur la table",
          "Mets les œufs dans le panier",
          "Mets les œufs sous le banc",
          "Mets le sucre sur la table"
        ],
        "explain": "Eggs on the table: slowly!",
        "explainFr": "Les œufs sur la table : doucement !",
        "act": {
          "scene": "shop",
          "line": "To nkesua no ɛpono no so, brɛoo!",
          "npc": "ugo",
          "put": true
        }
      },
      {
        "id": "tw-k4a4-q15",
        "type": "type-answer",
        "question": "Type \"Under\" in Twi",
        "questionFr": "Écris « Sous » en twi",
        "correctAnswer": "Ase",
        "explain": "\"Ase\" = Under.",
        "explainFr": "« Ase » = Sous."
      },
      {
        "id": "tw-k4a4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Put\" in Twi?",
        "questionFr": "Comment dit-on « Mettre » en twi ?",
        "correctAnswer": "To",
        "options": [
          "Ɛpono",
          "So",
          "To",
          "Ase"
        ],
        "explain": "\"To ... so\" = put on, \"to ... mu\" = put in, \"to ... ase\" = put under.",
        "explainFr": "« To ... so » = mettre sur, « to ... mu » = mettre dans, « to ... ase » = mettre sous."
      },
      {
        "id": "tw-k4a4-q17",
        "type": "type-answer",
        "question": "Type \"On\" in Twi",
        "questionFr": "Écris « Sur » en twi",
        "correctAnswer": "So",
        "explain": "\"So\" = On.",
        "explainFr": "« So » = Sur."
      },
      {
        "id": "tw-k4a4-q18",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"To asikyire no kɛntɛn no mu.\"",
        "questionFr": "Fais ce que dit Ama : « To asikyire no kɛntɛn no mu. »",
        "correctAnswer": "Put the sugar in the basket",
        "options": [
          "Put the soap in the basket",
          "Put the sugar on the table",
          "Put the sugar in the basket",
          "Put the sugar under the bench"
        ],
        "correctAnswerFr": "Mets le sucre dans le panier",
        "optionsFr": [
          "Mets le savon dans le panier",
          "Mets le sucre sur la table",
          "Mets le sucre dans le panier",
          "Mets le sucre sous le banc"
        ],
        "explain": "Sugar in the basket.",
        "explainFr": "Le sucre dans le panier.",
        "act": {
          "scene": "shop",
          "line": "To asikyire no kɛntɛn no mu.",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "tw-k4a4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Under\" in Twi?",
        "questionFr": "Comment dit-on « Sous » en twi ?",
        "correctAnswer": "Ase",
        "options": [
          "To",
          "So",
          "Mu",
          "Ase"
        ],
        "explain": "\"Ase\" = Under.",
        "explainFr": "« Ase » = Sous."
      },
      {
        "id": "tw-k4a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Twi?",
        "questionFr": "Comment dit-on « Panier » en twi ?",
        "correctAnswer": "Kɛntɛn",
        "options": [
          "Kɛntɛn",
          "To",
          "Mu",
          "Ɛpono"
        ],
        "explain": "\"Kɛntɛn\" = Basket.",
        "explainFr": "« Kɛntɛn » = Panier."
      }
    ]
  },
  {
    "id": "tw-k4a-5",
    "stageId": "twi-stage-4",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the kiosk chest",
    "titleFr": "Révision : le coffre du kiosque",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4a5-q1",
        "type": "multiple-choice",
        "question": "What does \"Nkesua\" mean?",
        "questionFr": "Que veut dire « Nkesua » ?",
        "correctAnswer": "Eggs",
        "options": [
          "Eggs",
          "Rice",
          "Soap",
          "Oil"
        ],
        "correctAnswerFr": "Œufs",
        "optionsFr": [
          "Œufs",
          "Riz",
          "Savon",
          "Huile"
        ],
        "explain": "\"Nkesua\" = Eggs.",
        "explainFr": "« Nkesua » = Œufs."
      },
      {
        "id": "tw-k4a5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"On\" in Twi?",
        "questionFr": "Comment dit-on « Sur » en twi ?",
        "correctAnswer": "So",
        "options": [
          "So",
          "To",
          "Kɛntɛn",
          "Ɛpono"
        ],
        "explain": "\"So\" = On.",
        "explainFr": "« So » = Sur."
      },
      {
        "id": "tw-k4a5-q3",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"To asikyire no kɛntɛn no mu.\"",
        "questionFr": "Fais ce que dit Ama : « To asikyire no kɛntɛn no mu. »",
        "correctAnswer": "Put the sugar in the basket",
        "options": [
          "Put the soap in the basket",
          "Put the sugar on the table",
          "Put the sugar in the basket",
          "Put the sugar under the bench"
        ],
        "correctAnswerFr": "Mets le sucre dans le panier",
        "optionsFr": [
          "Mets le savon dans le panier",
          "Mets le sucre sur la table",
          "Mets le sucre dans le panier",
          "Mets le sucre sous le banc"
        ],
        "explain": "Sugar in the basket.",
        "explainFr": "Le sucre dans le panier.",
        "act": {
          "scene": "shop",
          "line": "To asikyire no kɛntɛn no mu.",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "tw-k4a5-q4",
        "type": "multiple-choice",
        "question": "Nana Owusu brought things for the shop and says: \"Ɛyɛ sidi aduonu.\" Pay with GH₵10 notes.",
        "questionFr": "Nana Owusu a livré la boutique et dit : « Ɛyɛ sidi aduonu. » Paie avec des billets de 10 cédis.",
        "correctAnswer": "20",
        "options": [
          "10",
          "20",
          "30",
          "40"
        ],
        "explain": "\"Sidi aduonu\" = twenty cedis: two GH₵10 notes.",
        "explainFr": "« Sidi aduonu » = vingt cédis : deux billets de 10.",
        "act": {
          "scene": "shop",
          "line": "Ɛyɛ sidi aduonu.",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "tw-k4a5-q5",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Ma me asikyire kakra.\"",
        "questionFr": "Fais ce que demande Kwabena : « Ma me asikyire kakra. »",
        "correctAnswer": "Give the sugar",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the rice",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne le sucre",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne le riz",
          "Donne le sucre"
        ],
        "explain": "\"Asikyire\" = sugar, \"kakra\" = a little.",
        "explainFr": "« Asikyire » = sucre, « kakra » = un peu.",
        "act": {
          "scene": "shop",
          "line": "Ma me asikyire kakra.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4a5-q6",
        "type": "type-answer",
        "question": "Type \"Red\" in Twi",
        "questionFr": "Écris « Rouge » en twi",
        "correctAnswer": "Kɔkɔɔ",
        "explain": "\"Kɔkɔɔ\" = Red.",
        "explainFr": "« Kɔkɔɔ » = Rouge."
      },
      {
        "id": "tw-k4a5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Change (money back)\" in Twi?",
        "questionFr": "Comment dit-on « La monnaie » en twi ?",
        "correctAnswer": "Nsesa",
        "options": [
          "Nsesa",
          "Tua ka",
          "Sidi",
          "Aduonum"
        ],
        "explain": "\"Nsesa\" = Change (money back).",
        "explainFr": "« Nsesa » = La monnaie."
      },
      {
        "id": "tw-k4a5-q8",
        "type": "multiple-choice",
        "question": "Ghana's flag is red, yellow and green. Which word is green?",
        "questionFr": "Le drapeau du Ghana est rouge, jaune et vert. Quel mot veut dire vert ?",
        "correctAnswer": "Ahabammono",
        "options": [
          "Ahabammono",
          "Kɔkɔɔ",
          "Akokɔsrade",
          "Tuntum"
        ],
        "explain": "The black star in the middle: nsoromma tuntum.",
        "explainFr": "L'étoile noire au milieu : nsoromma tuntum."
      },
      {
        "id": "tw-k4a5-q9",
        "type": "multiple-choice",
        "question": "What does \"Sidi\" mean?",
        "questionFr": "Que veut dire « Sidi » ?",
        "correctAnswer": "Cedi",
        "options": [
          "Change (money back)",
          "Cedi",
          "Forty",
          "Fifty"
        ],
        "correctAnswerFr": "Cédi",
        "optionsFr": [
          "La monnaie",
          "Cédi",
          "Quarante",
          "Cinquante"
        ],
        "explain": "\"Sidi\" = the cedi, Ghana's money (GH₵); 100 pesewas = 1 cedi.",
        "explainFr": "« Sidi » = le cédi, la monnaie du Ghana ; 100 pesewas = 1 cédi."
      },
      {
        "id": "tw-k4a5-q10",
        "type": "multiple-choice",
        "question": "What does \"Ɛmo\" mean?",
        "questionFr": "Que veut dire « Ɛmo » ?",
        "correctAnswer": "Rice",
        "options": [
          "Bread",
          "Rice",
          "Soap",
          "Trader, seller"
        ],
        "correctAnswerFr": "Riz",
        "optionsFr": [
          "Pain",
          "Riz",
          "Savon",
          "Commerçant"
        ],
        "explain": "\"Ɛmo\" = Rice.",
        "explainFr": "« Ɛmo » = Riz."
      },
      {
        "id": "tw-k4a5-q11",
        "type": "type-answer",
        "question": "Type \"In\" in Twi",
        "questionFr": "Écris « Dans » en twi",
        "correctAnswer": "Mu",
        "explain": "\"Mu\" = In.",
        "explainFr": "« Mu » = Dans."
      },
      {
        "id": "tw-k4a5-q12",
        "type": "multiple-choice",
        "question": "What does \"Ase\" mean?",
        "questionFr": "Que veut dire « Ase » ?",
        "correctAnswer": "Under",
        "options": [
          "Under",
          "In",
          "Put",
          "Basket"
        ],
        "correctAnswerFr": "Sous",
        "optionsFr": [
          "Sous",
          "Dans",
          "Mettre",
          "Panier"
        ],
        "explain": "\"Ase\" = Under.",
        "explainFr": "« Ase » = Sous."
      },
      {
        "id": "tw-k4a5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Eggs\" in Twi?",
        "questionFr": "Comment dit-on « Œufs » en twi ?",
        "correctAnswer": "Nkesua",
        "options": [
          "Ɔdwadini",
          "Nkesua",
          "Asikyire",
          "Paanoo"
        ],
        "explain": "\"Nkesua\" = Eggs.",
        "explainFr": "« Nkesua » = Œufs."
      },
      {
        "id": "tw-k4a5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Sugar\" in Twi?",
        "questionFr": "Comment dit-on « Sucre » en twi ?",
        "correctAnswer": "Asikyire",
        "options": [
          "Asikyire",
          "Paanoo",
          "Ɛmo",
          "Ɔdwadini"
        ],
        "explain": "\"Asikyire\" = Sugar.",
        "explainFr": "« Asikyire » = Sucre."
      },
      {
        "id": "tw-k4a5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Cup\" in Twi?",
        "questionFr": "Comment dit-on « Tasse » en twi ?",
        "correctAnswer": "Kuruwa",
        "options": [
          "Tuntum",
          "Kuruwa",
          "Ahabammono",
          "Akokɔsrade"
        ],
        "explain": "\"Kuruwa\" = Cup.",
        "explainFr": "« Kuruwa » = Tasse."
      },
      {
        "id": "tw-k4a5-q16",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Kuruwa kɔkɔɔ no, ɛnyɛ fitaa no.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Kuruwa kɔkɔɔ no, ɛnyɛ fitaa no. »",
        "correctAnswer": "Give the red cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse rouge",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"Ɛnyɛ\" = not: the red one, not the white one.",
        "explainFr": "« Ɛnyɛ » = pas : la rouge, pas la blanche.",
        "act": {
          "scene": "shop",
          "line": "Kuruwa kɔkɔɔ no, ɛnyɛ fitaa no.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4a5-q17",
        "type": "type-answer",
        "question": "Type \"Cedi\" in Twi",
        "questionFr": "Écris « Cédi » en twi",
        "correctAnswer": "Sidi",
        "explain": "\"Sidi\" = the cedi, Ghana's money (GH₵); 100 pesewas = 1 cedi.",
        "explainFr": "« Sidi » = le cédi, la monnaie du Ghana ; 100 pesewas = 1 cédi."
      },
      {
        "id": "tw-k4a5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Under\" in Twi?",
        "questionFr": "Comment dit-on « Sous » en twi ?",
        "correctAnswer": "Ase",
        "options": [
          "To",
          "So",
          "Mu",
          "Ase"
        ],
        "explain": "\"Ase\" = Under.",
        "explainFr": "« Ase » = Sous."
      },
      {
        "id": "tw-k4a5-q19",
        "type": "multiple-choice",
        "question": "What does \"Kɔkɔɔ\" mean?",
        "questionFr": "Que veut dire « Kɔkɔɔ » ?",
        "correctAnswer": "Red",
        "options": [
          "Red",
          "Green",
          "Black",
          "Cup"
        ],
        "correctAnswerFr": "Rouge",
        "optionsFr": [
          "Rouge",
          "Vert",
          "Noir",
          "Tasse"
        ],
        "explain": "\"Kɔkɔɔ\" = Red.",
        "explainFr": "« Kɔkɔɔ » = Rouge."
      },
      {
        "id": "tw-k4a5-q20",
        "type": "multiple-choice",
        "question": "You paid too much. What do you ask for?",
        "questionFr": "Tu as trop payé. Que demandes-tu ?",
        "correctAnswer": "Ma me nsesa",
        "options": [
          "Ma me nsesa",
          "Ma me samina",
          "Tua ka",
          "Da yie"
        ],
        "explain": "\"Nsesa\" = change, the money back.",
        "explainFr": "« Nsesa » = la monnaie."
      }
    ]
  },
  {
    "id": "tw-k4a-6",
    "stageId": "twi-stage-4",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A day at the kiosk",
    "titleFr": "Une journée au kiosque",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4a6-q1",
        "type": "multiple-choice",
        "question": "Maame Esi opens her kiosk: \"Maakye! Bra, boa me.\" What does she want?",
        "questionFr": "Maame Esi ouvre son kiosque : « Maakye ! Bra, boa me. » Que veut-elle ?",
        "correctAnswer": "Help",
        "options": [
          "Help",
          "Money",
          "Water",
          "A song"
        ],
        "correctAnswerFr": "De l'aide",
        "optionsFr": [
          "De l'aide",
          "De l'argent",
          "De l'eau",
          "Une chanson"
        ],
        "talk": {
          "who": "ada",
          "line": "Maakye! Bra, boa me.",
          "wave": true
        }
      },
      {
        "id": "tw-k4a6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"On\" in Twi?",
        "questionFr": "Comment dit-on « Sur » en twi ?",
        "correctAnswer": "So",
        "options": [
          "So",
          "To",
          "Kɛntɛn",
          "Ɛpono"
        ],
        "explain": "\"So\" = On.",
        "explainFr": "« So » = Sur."
      },
      {
        "id": "tw-k4a6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Green\" in Twi?",
        "questionFr": "Comment dit-on « Vert » en twi ?",
        "correctAnswer": "Ahabammono",
        "options": [
          "Kɔkɔɔ",
          "Ahabammono",
          "Fitaa",
          "Akokɔsrade"
        ],
        "explain": "\"Ahabammono\" = fresh leaf: green.",
        "explainFr": "« Ahabammono » = feuille fraîche : vert."
      },
      {
        "id": "tw-k4a6-q4",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Ma me paanoo ne nkesua... paanoo kan.\"",
        "questionFr": "Fais ce que demande Kwabena : « Ma me paanoo ne nkesua... paanoo kan. »",
        "correctAnswer": "Give the bread",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le pain",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "Bread first (\"kan\" = first).",
        "explainFr": "Le pain d'abord (« kan » = d'abord).",
        "act": {
          "scene": "shop",
          "line": "Ma me paanoo ne nkesua... paanoo kan.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4a6-q5",
        "type": "multiple-choice",
        "question": "What does \"Ɛmo\" mean?",
        "questionFr": "Que veut dire « Ɛmo » ?",
        "correctAnswer": "Rice",
        "options": [
          "Bread",
          "Rice",
          "Soap",
          "Trader, seller"
        ],
        "correctAnswerFr": "Riz",
        "optionsFr": [
          "Pain",
          "Riz",
          "Savon",
          "Commerçant"
        ],
        "explain": "\"Ɛmo\" = Rice.",
        "explainFr": "« Ɛmo » = Riz."
      },
      {
        "id": "tw-k4a6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Red\" in Twi?",
        "questionFr": "Comment dit-on « Rouge » en twi ?",
        "correctAnswer": "Kɔkɔɔ",
        "options": [
          "Kuruwa",
          "Kɔkɔɔ",
          "Ahabammono",
          "Fitaa"
        ],
        "explain": "\"Kɔkɔɔ\" = Red.",
        "explainFr": "« Kɔkɔɔ » = Rouge."
      },
      {
        "id": "tw-k4a6-q7",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Kuruwa akokɔsrade no.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Kuruwa akokɔsrade no. »",
        "correctAnswer": "Give the yellow cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse jaune",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "The yellow cup.",
        "explainFr": "La tasse jaune.",
        "act": {
          "scene": "shop",
          "line": "Kuruwa akokɔsrade no.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4a6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Change (money back)\" in Twi?",
        "questionFr": "Comment dit-on « La monnaie » en twi ?",
        "correctAnswer": "Nsesa",
        "options": [
          "Nsesa",
          "Tua ka",
          "Sidi",
          "Aduonum"
        ],
        "explain": "\"Nsesa\" = Change (money back).",
        "explainFr": "« Nsesa » = La monnaie."
      },
      {
        "id": "tw-k4a6-q9",
        "type": "multiple-choice",
        "question": "You paid too much. What do you ask for?",
        "questionFr": "Tu as trop payé. Que demandes-tu ?",
        "correctAnswer": "Ma me nsesa",
        "options": [
          "Ma me nsesa",
          "Ma me samina",
          "Tua ka",
          "Da yie"
        ],
        "explain": "\"Nsesa\" = change, the money back.",
        "explainFr": "« Nsesa » = la monnaie."
      },
      {
        "id": "tw-k4a6-q10",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"To ɛmo no kɛntɛn no mu.\"",
        "questionFr": "Fais ce que dit Ama : « To ɛmo no kɛntɛn no mu. »",
        "correctAnswer": "Put the rice in the basket",
        "options": [
          "Put the soap in the basket",
          "Put the rice on the table",
          "Put the rice in the basket",
          "Put the rice under the bench"
        ],
        "correctAnswerFr": "Mets le riz dans le panier",
        "optionsFr": [
          "Mets le savon dans le panier",
          "Mets le riz sur la table",
          "Mets le riz dans le panier",
          "Mets le riz sous le banc"
        ],
        "explain": "Rice in the basket.",
        "explainFr": "Le riz dans le panier.",
        "act": {
          "scene": "shop",
          "line": "To ɛmo no kɛntɛn no mu.",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "tw-k4a6-q11",
        "type": "multiple-choice",
        "question": "What does \"Asikyire\" mean?",
        "questionFr": "Que veut dire « Asikyire » ?",
        "correctAnswer": "Sugar",
        "options": [
          "Sugar",
          "Bread",
          "Eggs",
          "Trader, seller"
        ],
        "correctAnswerFr": "Sucre",
        "optionsFr": [
          "Sucre",
          "Pain",
          "Œufs",
          "Commerçant"
        ],
        "explain": "\"Asikyire\" = Sugar.",
        "explainFr": "« Asikyire » = Sucre."
      },
      {
        "id": "tw-k4a6-q12",
        "type": "multiple-choice",
        "question": "What does \"Ahabammono\" mean?",
        "questionFr": "Que veut dire « Ahabammono » ?",
        "correctAnswer": "Green",
        "options": [
          "Green",
          "Yellow",
          "Black",
          "White"
        ],
        "correctAnswerFr": "Vert",
        "optionsFr": [
          "Vert",
          "Jaune",
          "Noir",
          "Blanc"
        ],
        "explain": "\"Ahabammono\" = fresh leaf: green.",
        "explainFr": "« Ahabammono » = feuille fraîche : vert."
      },
      {
        "id": "tw-k4a6-q13",
        "type": "multiple-choice",
        "question": "Nana Owusu brought things for the shop and says: \"Ɛyɛ sidi aduasa.\" Pay with GH₵10 notes.",
        "questionFr": "Nana Owusu a livré la boutique et dit : « Ɛyɛ sidi aduasa. » Paie avec des billets de 10 cédis.",
        "correctAnswer": "30",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "Thirty cedis for the delivery.",
        "explainFr": "Trente cédis pour la livraison.",
        "act": {
          "scene": "shop",
          "line": "Ɛyɛ sidi aduasa.",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "tw-k4a6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Pay\" in Twi?",
        "questionFr": "Comment dit-on « Payer » en twi ?",
        "correctAnswer": "Tua ka",
        "options": [
          "Aduanan",
          "Nsesa",
          "Aduonum",
          "Tua ka"
        ],
        "explain": "\"Tua ka\" = pay the debt: pay.",
        "explainFr": "« Tua ka » = payer la dette : payer."
      },
      {
        "id": "tw-k4a6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"In\" in Twi?",
        "questionFr": "Comment dit-on « Dans » en twi ?",
        "correctAnswer": "Mu",
        "options": [
          "Ɛpono",
          "Mu",
          "So",
          "Kɛntɛn"
        ],
        "explain": "\"Mu\" = In.",
        "explainFr": "« Mu » = Dans."
      },
      {
        "id": "tw-k4a6-q16",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Ma me ngo.\"",
        "questionFr": "Fais ce que demande Ama : « Ma me ngo. »",
        "correctAnswer": "Give the oil",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the oil",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne l'huile",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le sucre"
        ],
        "explain": "Oil for the soup.",
        "explainFr": "De l'huile pour la soupe.",
        "act": {
          "scene": "shop",
          "line": "Ma me ngo.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4a6-q17",
        "type": "multiple-choice",
        "question": "What does \"Tuntum\" mean?",
        "questionFr": "Que veut dire « Tuntum » ?",
        "correctAnswer": "Black",
        "options": [
          "Red",
          "Black",
          "Cup",
          "Yellow"
        ],
        "correctAnswerFr": "Noir",
        "optionsFr": [
          "Rouge",
          "Noir",
          "Tasse",
          "Jaune"
        ],
        "explain": "\"Tuntum\" = Black.",
        "explainFr": "« Tuntum » = Noir."
      },
      {
        "id": "tw-k4a6-q18",
        "type": "multiple-choice",
        "question": "What does \"Kɛntɛn\" mean?",
        "questionFr": "Que veut dire « Kɛntɛn » ?",
        "correctAnswer": "Basket",
        "options": [
          "In",
          "Basket",
          "On",
          "Under"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Dans",
          "Panier",
          "Sur",
          "Sous"
        ],
        "explain": "\"Kɛntɛn\" = Basket.",
        "explainFr": "« Kɛntɛn » = Panier."
      },
      {
        "id": "tw-k4a6-q19",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa aduane no bra, yɛnni!\"",
        "questionFr": "Fais ce que demande Ama : « Fa aduane no bra, yɛnni! »",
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
        "explain": "\"Yɛnni\" = let us eat: lunch at the kiosk.",
        "explainFr": "« Yɛnni » = mangeons : le déjeuner au kiosque.",
        "act": {
          "scene": "kitchen",
          "line": "Fa aduane no bra, yɛnni!",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4a6-q20",
        "type": "multiple-choice",
        "question": "What does \"Akokɔsrade\" mean?",
        "questionFr": "Que veut dire « Akokɔsrade » ?",
        "correctAnswer": "Yellow",
        "options": [
          "Black",
          "Yellow",
          "White",
          "Cup"
        ],
        "correctAnswerFr": "Jaune",
        "optionsFr": [
          "Noir",
          "Jaune",
          "Blanc",
          "Tasse"
        ],
        "explain": "\"Akokɔ srade\" = chicken fat: the yellow colour.",
        "explainFr": "« Akokɔ srade » = graisse de poulet : le jaune."
      }
    ]
  },
  {
    "id": "tw-k4a-7",
    "stageId": "twi-stage-4",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The kiosk test",
    "titleFr": "L'épreuve du kiosque",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4a7-q1",
        "type": "multiple-choice",
        "question": "The kiosk test. A woman wants the white cup and some soap. What does she say?",
        "questionFr": "L'épreuve du kiosque. Une femme veut la tasse blanche et du savon. Que dit-elle ?",
        "correctAnswer": "Ma me kuruwa fitaa ne samina",
        "options": [
          "Ma me kuruwa fitaa ne samina",
          "Ma me kuruwa tuntum ne paanoo",
          "Ma me ɛmo ne ngo",
          "Ma me nkesua"
        ],
        "explain": "\"Ne\" = and: the white cup AND soap.",
        "explainFr": "« Ne » = et : la tasse blanche ET du savon.",
        "talk": {
          "who": "ada",
          "line": "Mepa wo kyɛw..."
        }
      },
      {
        "id": "tw-k4a7-m1",
        "type": "type-answer",
        "question": "Type \"On\" in Twi",
        "questionFr": "Écris « Sur » en twi",
        "correctAnswer": "So",
        "explain": "\"So\" = On.",
        "explainFr": "« So » = Sur."
      },
      {
        "id": "tw-k4a7-m2",
        "type": "multiple-choice",
        "question": "What does \"Ase\" mean?",
        "questionFr": "Que veut dire « Ase » ?",
        "correctAnswer": "Under",
        "options": [
          "Under",
          "In",
          "Put",
          "Basket"
        ],
        "correctAnswerFr": "Sous",
        "optionsFr": [
          "Sous",
          "Dans",
          "Mettre",
          "Panier"
        ],
        "explain": "\"Ase\" = Under.",
        "explainFr": "« Ase » = Sous."
      },
      {
        "id": "tw-k4a7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Cup\" in Twi?",
        "questionFr": "Comment dit-on « Tasse » en twi ?",
        "correctAnswer": "Kuruwa",
        "options": [
          "Tuntum",
          "Kuruwa",
          "Ahabammono",
          "Akokɔsrade"
        ],
        "explain": "\"Kuruwa\" = Cup.",
        "explainFr": "« Kuruwa » = Tasse."
      },
      {
        "id": "tw-k4a7-m4",
        "type": "type-answer",
        "question": "Type \"Thirty\" in Twi",
        "questionFr": "Écris « Trente » en twi",
        "correctAnswer": "Aduasa",
        "explain": "\"Aduasa\" = Thirty.",
        "explainFr": "« Aduasa » = Trente."
      },
      {
        "id": "tw-k4a7-m5",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa aduane no bra, yɛnni!\"",
        "questionFr": "Fais ce que demande Ama : « Fa aduane no bra, yɛnni! »",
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
        "explain": "\"Yɛnni\" = let us eat: lunch at the kiosk.",
        "explainFr": "« Yɛnni » = mangeons : le déjeuner au kiosque.",
        "act": {
          "scene": "kitchen",
          "line": "Fa aduane no bra, yɛnni!",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4a7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Rice\" in Twi?",
        "questionFr": "Comment dit-on « Riz » en twi ?",
        "correctAnswer": "Ɛmo",
        "options": [
          "Nkesua",
          "Samina",
          "Ɛmo",
          "Asikyire"
        ],
        "explain": "\"Ɛmo\" = Rice.",
        "explainFr": "« Ɛmo » = Riz."
      },
      {
        "id": "tw-k4a7-m7",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Ma me ngo.\"",
        "questionFr": "Fais ce que demande Ama : « Ma me ngo. »",
        "correctAnswer": "Give the oil",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the oil",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne l'huile",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le sucre"
        ],
        "explain": "Oil for the soup.",
        "explainFr": "De l'huile pour la soupe.",
        "act": {
          "scene": "shop",
          "line": "Ma me ngo.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4a7-m8",
        "type": "type-answer",
        "question": "Type \"White\" in Twi",
        "questionFr": "Écris « Blanc » en twi",
        "correctAnswer": "Fitaa",
        "explain": "\"Fitaa\" = White.",
        "explainFr": "« Fitaa » = Blanc."
      },
      {
        "id": "tw-k4a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Black\" in Twi?",
        "questionFr": "Comment dit-on « Noir » en twi ?",
        "correctAnswer": "Tuntum",
        "options": [
          "Tuntum",
          "Kuruwa",
          "Ahabammono",
          "Kɔkɔɔ"
        ],
        "explain": "\"Tuntum\" = Black.",
        "explainFr": "« Tuntum » = Noir."
      },
      {
        "id": "tw-k4a7-m10",
        "type": "multiple-choice",
        "question": "What does \"Kɛntɛn\" mean?",
        "questionFr": "Que veut dire « Kɛntɛn » ?",
        "correctAnswer": "Basket",
        "options": [
          "In",
          "Basket",
          "On",
          "Under"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Dans",
          "Panier",
          "Sur",
          "Sous"
        ],
        "explain": "\"Kɛntɛn\" = Basket.",
        "explainFr": "« Kɛntɛn » = Panier."
      },
      {
        "id": "tw-k4a7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Thirty\" in Twi?",
        "questionFr": "Comment dit-on « Trente » en twi ?",
        "correctAnswer": "Aduasa",
        "options": [
          "Nsesa",
          "Sidi",
          "Tua ka",
          "Aduasa"
        ],
        "explain": "\"Aduasa\" = Thirty.",
        "explainFr": "« Aduasa » = Trente."
      },
      {
        "id": "tw-k4a7-m12",
        "type": "multiple-choice",
        "question": "Maame Esi says \"Woyɛ ɔdwadini pa!\" What are you?",
        "questionFr": "Maame Esi dit « Woyɛ ɔdwadini pa ! » Que es-tu ?",
        "correctAnswer": "A good seller",
        "options": [
          "A good seller",
          "A good cook",
          "A teacher",
          "A drummer"
        ],
        "correctAnswerFr": "Un bon vendeur",
        "optionsFr": [
          "Un bon vendeur",
          "Un bon cuisinier",
          "Un enseignant",
          "Un tambourineur"
        ]
      },
      {
        "id": "tw-k4a7-m13",
        "type": "multiple-choice",
        "question": "What does \"Kɔkɔɔ\" mean?",
        "questionFr": "Que veut dire « Kɔkɔɔ » ?",
        "correctAnswer": "Red",
        "options": [
          "Red",
          "Green",
          "Black",
          "Cup"
        ],
        "correctAnswerFr": "Rouge",
        "optionsFr": [
          "Rouge",
          "Vert",
          "Noir",
          "Tasse"
        ],
        "explain": "\"Kɔkɔɔ\" = Red.",
        "explainFr": "« Kɔkɔɔ » = Rouge."
      },
      {
        "id": "tw-k4a7-m14",
        "type": "type-answer",
        "question": "Type \"In\" in Twi",
        "questionFr": "Écris « Dans » en twi",
        "correctAnswer": "Mu",
        "explain": "\"Mu\" = In.",
        "explainFr": "« Mu » = Dans."
      },
      {
        "id": "tw-k4a7-m15",
        "type": "multiple-choice",
        "question": "What does \"Nkesua\" mean?",
        "questionFr": "Que veut dire « Nkesua » ?",
        "correctAnswer": "Eggs",
        "options": [
          "Eggs",
          "Rice",
          "Soap",
          "Oil"
        ],
        "correctAnswerFr": "Œufs",
        "optionsFr": [
          "Œufs",
          "Riz",
          "Savon",
          "Huile"
        ],
        "explain": "\"Nkesua\" = Eggs.",
        "explainFr": "« Nkesua » = Œufs."
      },
      {
        "id": "tw-k4a7-m16",
        "type": "multiple-choice",
        "question": "What does \"Ɔdwadini\" mean?",
        "questionFr": "Que veut dire « Ɔdwadini » ?",
        "correctAnswer": "Trader, seller",
        "options": [
          "Trader, seller",
          "Oil",
          "Eggs",
          "Soap"
        ],
        "correctAnswerFr": "Commerçant",
        "optionsFr": [
          "Commerçant",
          "Huile",
          "Œufs",
          "Savon"
        ],
        "explain": "\"Ɔdwadini\" = Trader, seller.",
        "explainFr": "« Ɔdwadini » = Commerçant."
      },
      {
        "id": "tw-k4a7-m17",
        "type": "multiple-choice",
        "question": "What does \"Sidi\" mean?",
        "questionFr": "Que veut dire « Sidi » ?",
        "correctAnswer": "Cedi",
        "options": [
          "Change (money back)",
          "Cedi",
          "Forty",
          "Fifty"
        ],
        "correctAnswerFr": "Cédi",
        "optionsFr": [
          "La monnaie",
          "Cédi",
          "Quarante",
          "Cinquante"
        ],
        "explain": "\"Sidi\" = the cedi, Ghana's money (GH₵); 100 pesewas = 1 cedi.",
        "explainFr": "« Sidi » = le cédi, la monnaie du Ghana ; 100 pesewas = 1 cédi."
      },
      {
        "id": "tw-k4a7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Change (money back)\" in Twi?",
        "questionFr": "Comment dit-on « La monnaie » en twi ?",
        "correctAnswer": "Nsesa",
        "options": [
          "Nsesa",
          "Tua ka",
          "Sidi",
          "Aduonum"
        ],
        "explain": "\"Nsesa\" = Change (money back).",
        "explainFr": "« Nsesa » = La monnaie."
      },
      {
        "id": "tw-k4a7-q20",
        "type": "multiple-choice",
        "question": "Maame Esi: \"Woyɛ odwadini!\" What are you now?",
        "questionFr": "Maame Esi : « Woyɛ odwadini ! » Que es-tu maintenant ?",
        "correctAnswer": "A trader",
        "options": [
          "A trader",
          "A teacher",
          "A cook",
          "A guest"
        ],
        "correctAnswerFr": "Un commerçant",
        "optionsFr": [
          "Un commerçant",
          "Un enseignant",
          "Un cuisinier",
          "Un invité"
        ],
        "explain": "\"Odwadini\" = a trader: your title for this stage!",
        "explainFr": "« Odwadini » = un commerçant : ton titre !",
        "talk": {
          "who": "ada",
          "line": "Ayekoo! Woyɛ odwadini!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "tw-k4b-1",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Mepɛ, mempɛ: I want, I don't want",
    "titleFr": "Mepɛ, mempɛ : je veux, je ne veux pas",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4b1-q1",
        "type": "multiple-choice",
        "question": "Maame Esi asks a child \"Wopɛ dɛn?\" What does she ask?",
        "questionFr": "Maame Esi demande à un enfant « Wopɛ dɛn ? » Que demande-t-elle ?",
        "correctAnswer": "What do you want?",
        "options": [
          "What do you want?",
          "Where do you live?",
          "How old are you?",
          "Who are you?"
        ],
        "correctAnswerFr": "Que veux-tu ?",
        "optionsFr": [
          "Que veux-tu ?",
          "Où habites-tu ?",
          "Quel âge as-tu ?",
          "Qui es-tu ?"
        ],
        "talk": {
          "who": "ada",
          "line": "Wopɛ dɛn?",
          "reply": "Mepɛ paanoo!"
        }
      },
      {
        "id": "tw-k4b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Mepɛ\" mean?",
        "questionFr": "Que veut dire « Mepɛ » ?",
        "correctAnswer": "I want",
        "options": [
          "A little",
          "Some",
          "A lot, many",
          "I want"
        ],
        "correctAnswerFr": "Je veux",
        "optionsFr": [
          "Un peu",
          "Un peu, quelques",
          "Beaucoup",
          "Je veux"
        ],
        "explain": "\"Mepɛ\" = I want.",
        "explainFr": "« Mepɛ » = Je veux."
      },
      {
        "id": "tw-k4b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Mempɛ\" mean?",
        "questionFr": "Que veut dire « Mempɛ » ?",
        "correctAnswer": "I don't want",
        "options": [
          "A lot, many",
          "I don't want",
          "What do you want?",
          "A little"
        ],
        "correctAnswerFr": "Je ne veux pas",
        "optionsFr": [
          "Beaucoup",
          "Je ne veux pas",
          "Que veux-tu ?",
          "Un peu"
        ],
        "explain": "\"Me-m-pɛ\": the m makes it NOT.",
        "explainFr": "« Me-m-pɛ » : le m rend la phrase négative."
      },
      {
        "id": "tw-k4b1-q4",
        "type": "multiple-choice",
        "question": "What does \"Wopɛ dɛn?\" mean?",
        "questionFr": "Que veut dire « Wopɛ dɛn? » ?",
        "correctAnswer": "What do you want?",
        "options": [
          "What do you want?",
          "I don't want",
          "I want",
          "Some"
        ],
        "correctAnswerFr": "Que veux-tu ?",
        "optionsFr": [
          "Que veux-tu ?",
          "Je ne veux pas",
          "Je veux",
          "Un peu, quelques"
        ],
        "explain": "\"Wopɛ dɛn?\" = What do you want?",
        "explainFr": "« Wopɛ dɛn? » = Que veux-tu ?"
      },
      {
        "id": "tw-k4b1-q5",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Mepɛ asikyire kakra.\"",
        "questionFr": "Fais ce que demande Kwabena : « Mepɛ asikyire kakra. »",
        "correctAnswer": "Give the sugar",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the rice",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne le sucre",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne le riz",
          "Donne le sucre"
        ],
        "explain": "\"Kakra\" = a little.",
        "explainFr": "« Kakra » = un peu.",
        "act": {
          "scene": "shop",
          "line": "Mepɛ asikyire kakra.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Bi\" mean?",
        "questionFr": "Que veut dire « Bi » ?",
        "correctAnswer": "Some",
        "options": [
          "I want",
          "A lot, many",
          "Some",
          "What do you want?"
        ],
        "correctAnswerFr": "Un peu, quelques",
        "optionsFr": [
          "Je veux",
          "Beaucoup",
          "Un peu, quelques",
          "Que veux-tu ?"
        ],
        "explain": "\"Bi\" = Some.",
        "explainFr": "« Bi » = Un peu, quelques."
      },
      {
        "id": "tw-k4b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Kakra\" mean?",
        "questionFr": "Que veut dire « Kakra » ?",
        "correctAnswer": "A little",
        "options": [
          "A lot, many",
          "I want",
          "Some",
          "A little"
        ],
        "correctAnswerFr": "Un peu",
        "optionsFr": [
          "Beaucoup",
          "Je veux",
          "Un peu, quelques",
          "Un peu"
        ],
        "explain": "\"Kakra\" = A little.",
        "explainFr": "« Kakra » = Un peu."
      },
      {
        "id": "tw-k4b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Pii\" mean?",
        "questionFr": "Que veut dire « Pii » ?",
        "correctAnswer": "A lot, many",
        "options": [
          "I don't want",
          "I want",
          "A lot, many",
          "What do you want?"
        ],
        "correctAnswerFr": "Beaucoup",
        "optionsFr": [
          "Je ne veux pas",
          "Je veux",
          "Beaucoup",
          "Que veux-tu ?"
        ],
        "explain": "\"Pii\" = A lot, many.",
        "explainFr": "« Pii » = Beaucoup."
      },
      {
        "id": "tw-k4b1-q9",
        "type": "multiple-choice",
        "question": "You are offered pepper soup, but you do not want it. What do you say?",
        "questionFr": "On te propose une soupe pimentée, mais tu n'en veux pas. Que dis-tu ?",
        "correctAnswer": "Daabi, mempɛ",
        "options": [
          "Daabi, mempɛ",
          "Aane, mepɛ",
          "Ma me bi",
          "Medaase pii"
        ],
        "explain": "\"Mempɛ\" = I don't want; add \"medaase\" to be kind.",
        "explainFr": "« Mempɛ » = je ne veux pas ; ajoute « medaase » pour être gentil."
      },
      {
        "id": "tw-k4b1-q10",
        "type": "type-answer",
        "question": "Type \"What do you want?\" in Twi",
        "questionFr": "Écris « Que veux-tu ? » en twi",
        "correctAnswer": "Wopɛ dɛn",
        "explain": "\"Wopɛ dɛn?\" = What do you want?",
        "explainFr": "« Wopɛ dɛn? » = Que veux-tu ?"
      },
      {
        "id": "tw-k4b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"A little\" in Twi?",
        "questionFr": "Comment dit-on « Un peu » en twi ?",
        "correctAnswer": "Kakra",
        "options": [
          "Mepɛ",
          "Kakra",
          "Bi",
          "Pii"
        ],
        "explain": "\"Kakra\" = A little.",
        "explainFr": "« Kakra » = Un peu."
      },
      {
        "id": "tw-k4b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Some\" in Twi?",
        "questionFr": "Comment dit-on « Un peu, quelques » en twi ?",
        "correctAnswer": "Bi",
        "options": [
          "Mempɛ",
          "Kakra",
          "Wopɛ dɛn?",
          "Bi"
        ],
        "explain": "\"Bi\" = Some.",
        "explainFr": "« Bi » = Un peu, quelques."
      },
      {
        "id": "tw-k4b1-q13",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Mepɛ nkesua pii!\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Mepɛ nkesua pii! »",
        "correctAnswer": "Give the eggs",
        "options": [
          "Give the bread",
          "Give the eggs",
          "Give the oil",
          "Give the rice"
        ],
        "correctAnswerFr": "Donne les œufs",
        "optionsFr": [
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le riz"
        ],
        "explain": "\"Pii\" = a lot.",
        "explainFr": "« Pii » = beaucoup.",
        "act": {
          "scene": "shop",
          "line": "Mepɛ nkesua pii!",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I want\" in Twi?",
        "questionFr": "Comment dit-on « Je veux » en twi ?",
        "correctAnswer": "Mepɛ",
        "options": [
          "Mempɛ",
          "Pii",
          "Mepɛ",
          "Bi"
        ],
        "explain": "\"Mepɛ\" = I want.",
        "explainFr": "« Mepɛ » = Je veux."
      },
      {
        "id": "tw-k4b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"A lot, many\" in Twi?",
        "questionFr": "Comment dit-on « Beaucoup » en twi ?",
        "correctAnswer": "Pii",
        "options": [
          "Mepɛ",
          "Kakra",
          "Pii",
          "Mempɛ"
        ],
        "explain": "\"Pii\" = A lot, many.",
        "explainFr": "« Pii » = Beaucoup."
      },
      {
        "id": "tw-k4b1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I don't want\" in Twi?",
        "questionFr": "Comment dit-on « Je ne veux pas » en twi ?",
        "correctAnswer": "Mempɛ",
        "options": [
          "Mempɛ",
          "Mepɛ",
          "Pii",
          "Kakra"
        ],
        "explain": "\"Me-m-pɛ\": the m makes it NOT.",
        "explainFr": "« Me-m-pɛ » : le m rend la phrase négative."
      },
      {
        "id": "tw-k4b1-q17",
        "type": "type-answer",
        "question": "Say you want rice.",
        "questionFr": "Dis que tu veux du riz.",
        "correctAnswer": "Mepɛ ɛmo"
      },
      {
        "id": "tw-k4b1-q18",
        "type": "type-answer",
        "question": "Type \"I don't want\" in Twi",
        "questionFr": "Écris « Je ne veux pas » en twi",
        "correctAnswer": "Mempɛ",
        "explain": "\"Me-m-pɛ\": the m makes it NOT.",
        "explainFr": "« Me-m-pɛ » : le m rend la phrase négative."
      },
      {
        "id": "tw-k4b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"What do you want?\" in Twi?",
        "questionFr": "Comment dit-on « Que veux-tu ? » en twi ?",
        "correctAnswer": "Wopɛ dɛn?",
        "options": [
          "Wopɛ dɛn?",
          "Kakra",
          "Mepɛ",
          "Bi"
        ],
        "explain": "\"Wopɛ dɛn?\" = What do you want?",
        "explainFr": "« Wopɛ dɛn? » = Que veux-tu ?"
      },
      {
        "id": "tw-k4b1-q20",
        "type": "type-answer",
        "question": "Type \"I want\" in Twi",
        "questionFr": "Écris « Je veux » en twi",
        "correctAnswer": "Mepɛ",
        "explain": "\"Mepɛ\" = I want.",
        "explainFr": "« Mepɛ » = Je veux."
      }
    ]
  },
  {
    "id": "tw-k4b-2",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Mewɔ sika: having, buying, selling",
    "titleFr": "Mewɔ sika : avoir, acheter, vendre",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4b2-q1",
        "type": "multiple-choice",
        "question": "Kwabena wants bread but says \"Menni sika.\" What is his problem?",
        "questionFr": "Kwabena veut du pain mais dit « Menni sika. » Quel est son problème ?",
        "correctAnswer": "He has no money",
        "options": [
          "He has no money",
          "He is not hungry",
          "He is lost",
          "He is tired"
        ],
        "correctAnswerFr": "Il n'a pas d'argent",
        "optionsFr": [
          "Il n'a pas d'argent",
          "Il n'a pas faim",
          "Il est perdu",
          "Il est fatigué"
        ],
        "talk": {
          "who": "ugo",
          "line": "Menni sika..."
        }
      },
      {
        "id": "tw-k4b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Mewɔ sika\" mean?",
        "questionFr": "Que veut dire « Mewɔ sika » ?",
        "correctAnswer": "I have money",
        "options": [
          "I buy",
          "I have money",
          "I don't have money",
          "He, she sells"
        ],
        "correctAnswerFr": "J'ai de l'argent",
        "optionsFr": [
          "J'achète",
          "J'ai de l'argent",
          "Je n'ai pas d'argent",
          "Il, elle vend"
        ],
        "explain": "\"Mewɔ sika\" = I have money.",
        "explainFr": "« Mewɔ sika » = J'ai de l'argent."
      },
      {
        "id": "tw-k4b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Menni sika\" mean?",
        "questionFr": "Que veut dire « Menni sika » ?",
        "correctAnswer": "I don't have money",
        "options": [
          "I don't have money",
          "I have money",
          "Sell",
          "He, she sells"
        ],
        "correctAnswerFr": "Je n'ai pas d'argent",
        "optionsFr": [
          "Je n'ai pas d'argent",
          "J'ai de l'argent",
          "Vendre",
          "Il, elle vend"
        ],
        "explain": "\"Menni sika\" = I don't have money.",
        "explainFr": "« Menni sika » = Je n'ai pas d'argent."
      },
      {
        "id": "tw-k4b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Tɔ\" mean?",
        "questionFr": "Que veut dire « Tɔ » ?",
        "correctAnswer": "Buy",
        "options": [
          "I buy",
          "Buy",
          "I don't have money",
          "He, she sells"
        ],
        "correctAnswerFr": "Acheter",
        "optionsFr": [
          "J'achète",
          "Acheter",
          "Je n'ai pas d'argent",
          "Il, elle vend"
        ],
        "explain": "\"Tɔ\" = Buy.",
        "explainFr": "« Tɔ » = Acheter."
      },
      {
        "id": "tw-k4b2-q5",
        "type": "multiple-choice",
        "question": "Which word means \"sell\"?",
        "questionFr": "Quel mot veut dire « vendre » ?",
        "correctAnswer": "Tɔn",
        "options": [
          "Tɔn",
          "Tɔ",
          "Tua",
          "To"
        ]
      },
      {
        "id": "tw-k4b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Tɔn\" mean?",
        "questionFr": "Que veut dire « Tɔn » ?",
        "correctAnswer": "Sell",
        "options": [
          "I have money",
          "Sell",
          "I buy",
          "He, she sells"
        ],
        "correctAnswerFr": "Vendre",
        "optionsFr": [
          "J'ai de l'argent",
          "Vendre",
          "J'achète",
          "Il, elle vend"
        ],
        "explain": "\"Tɔ\" = buy, \"tɔn\" = sell: one letter apart!",
        "explainFr": "« Tɔ » = acheter, « tɔn » = vendre : une lettre d'écart !"
      },
      {
        "id": "tw-k4b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Metɔ\" mean?",
        "questionFr": "Que veut dire « Metɔ » ?",
        "correctAnswer": "I buy",
        "options": [
          "I don't have money",
          "Sell",
          "He, she sells",
          "I buy"
        ],
        "correctAnswerFr": "J'achète",
        "optionsFr": [
          "Je n'ai pas d'argent",
          "Vendre",
          "Il, elle vend",
          "J'achète"
        ],
        "explain": "\"Metɔ\" = I buy.",
        "explainFr": "« Metɔ » = J'achète."
      },
      {
        "id": "tw-k4b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Ɔtɔn\" mean?",
        "questionFr": "Que veut dire « Ɔtɔn » ?",
        "correctAnswer": "He, she sells",
        "options": [
          "Sell",
          "I don't have money",
          "He, she sells",
          "I have money"
        ],
        "correctAnswerFr": "Il, elle vend",
        "optionsFr": [
          "Vendre",
          "Je n'ai pas d'argent",
          "Il, elle vend",
          "J'ai de l'argent"
        ],
        "explain": "\"Ɔtɔn\" = He, she sells.",
        "explainFr": "« Ɔtɔn » = Il, elle vend."
      },
      {
        "id": "tw-k4b2-q9",
        "type": "multiple-choice",
        "question": "\"Maame Esi tɔn paanoo.\" What does she do?",
        "questionFr": "« Maame Esi tɔn paanoo. » Que fait-elle ?",
        "correctAnswer": "She sells bread",
        "options": [
          "She sells bread",
          "She buys bread",
          "She eats bread",
          "She bakes bread"
        ],
        "correctAnswerFr": "Elle vend du pain",
        "optionsFr": [
          "Elle vend du pain",
          "Elle achète du pain",
          "Elle mange du pain",
          "Elle fait du pain"
        ]
      },
      {
        "id": "tw-k4b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"I have money\" in Twi?",
        "questionFr": "Comment dit-on « J'ai de l'argent » en twi ?",
        "correctAnswer": "Mewɔ sika",
        "options": [
          "Menni sika",
          "Tɔ",
          "Ɔtɔn",
          "Mewɔ sika"
        ],
        "explain": "\"Mewɔ sika\" = I have money.",
        "explainFr": "« Mewɔ sika » = J'ai de l'argent."
      },
      {
        "id": "tw-k4b2-q11",
        "type": "type-answer",
        "question": "Type \"I have money\" in Twi",
        "questionFr": "Écris « J'ai de l'argent » en twi",
        "correctAnswer": "Mewɔ sika",
        "explain": "\"Mewɔ sika\" = I have money.",
        "explainFr": "« Mewɔ sika » = J'ai de l'argent."
      },
      {
        "id": "tw-k4b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I buy\" in Twi?",
        "questionFr": "Comment dit-on « J'achète » en twi ?",
        "correctAnswer": "Metɔ",
        "options": [
          "Metɔ",
          "Tɔ",
          "Tɔn",
          "Menni sika"
        ],
        "explain": "\"Metɔ\" = I buy.",
        "explainFr": "« Metɔ » = J'achète."
      },
      {
        "id": "tw-k4b2-q13",
        "type": "multiple-choice",
        "question": "Ama brought things for the shop and says: \"Wowɔ sika? Tua sidi aduonu.\" Pay with GH₵10 notes.",
        "questionFr": "Ama a livré la boutique et dit : « Wowɔ sika? Tua sidi aduonu. » Paie avec des billets de 10 cédis.",
        "correctAnswer": "20",
        "options": [
          "10",
          "20",
          "30",
          "40"
        ],
        "explain": "\"Wowɔ sika?\" = do you have money?",
        "explainFr": "« Wowɔ sika ? » = as-tu de l'argent ?",
        "act": {
          "scene": "shop",
          "line": "Wowɔ sika? Tua sidi aduonu.",
          "npc": "woman",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "tw-k4b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have money\" in Twi?",
        "questionFr": "Comment dit-on « Je n'ai pas d'argent » en twi ?",
        "correctAnswer": "Menni sika",
        "options": [
          "Tɔ",
          "Menni sika",
          "Tɔn",
          "Ɔtɔn"
        ],
        "explain": "\"Menni sika\" = I don't have money.",
        "explainFr": "« Menni sika » = Je n'ai pas d'argent."
      },
      {
        "id": "tw-k4b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Sell\" in Twi?",
        "questionFr": "Comment dit-on « Vendre » en twi ?",
        "correctAnswer": "Tɔn",
        "options": [
          "Tɔ",
          "Mewɔ sika",
          "Menni sika",
          "Tɔn"
        ],
        "explain": "\"Tɔ\" = buy, \"tɔn\" = sell: one letter apart!",
        "explainFr": "« Tɔ » = acheter, « tɔn » = vendre : une lettre d'écart !"
      },
      {
        "id": "tw-k4b2-q16",
        "type": "type-answer",
        "question": "Type \"I don't have money\" in Twi",
        "questionFr": "Écris « Je n'ai pas d'argent » en twi",
        "correctAnswer": "Menni sika",
        "explain": "\"Menni sika\" = I don't have money.",
        "explainFr": "« Menni sika » = Je n'ai pas d'argent."
      },
      {
        "id": "tw-k4b2-q17",
        "type": "type-answer",
        "question": "Say you have money.",
        "questionFr": "Dis que tu as de l'argent.",
        "correctAnswer": "Mewɔ sika"
      },
      {
        "id": "tw-k4b2-q18",
        "type": "type-answer",
        "question": "Type \"Buy\" in Twi",
        "questionFr": "Écris « Acheter » en twi",
        "correctAnswer": "Tɔ",
        "explain": "\"Tɔ\" = Buy.",
        "explainFr": "« Tɔ » = Acheter."
      },
      {
        "id": "tw-k4b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Buy\" in Twi?",
        "questionFr": "Comment dit-on « Acheter » en twi ?",
        "correctAnswer": "Tɔ",
        "options": [
          "Tɔ",
          "Tɔn",
          "Menni sika",
          "Mewɔ sika"
        ],
        "explain": "\"Tɔ\" = Buy.",
        "explainFr": "« Tɔ » = Acheter."
      },
      {
        "id": "tw-k4b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"He, she sells\" in Twi?",
        "questionFr": "Comment dit-on « Il, elle vend » en twi ?",
        "correctAnswer": "Ɔtɔn",
        "options": [
          "Mewɔ sika",
          "Tɔn",
          "Ɔtɔn",
          "Metɔ"
        ],
        "explain": "\"Ɔtɔn\" = He, she sells.",
        "explainFr": "« Ɔtɔn » = Il, elle vend."
      }
    ]
  },
  {
    "id": "tw-k4b-3",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ɛwɔ hɔ, asa: there is, sold out",
    "titleFr": "Ɛwɔ hɔ, asa : il y en a, épuisé",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4b3-q1",
        "type": "multiple-choice",
        "question": "Nana asks \"Nkesua wɔ hɔ?\" There are eggs. What do you answer?",
        "questionFr": "Nana demande « Nkesua wɔ hɔ ? » Il y a des œufs. Que réponds-tu ?",
        "correctAnswer": "Aane, ɛwɔ hɔ",
        "options": [
          "Aane, ɛwɔ hɔ",
          "Daabi, enni hɔ",
          "Asa",
          "Mempɛ"
        ],
        "talk": {
          "who": "elder",
          "line": "Nkesua wɔ hɔ?"
        }
      },
      {
        "id": "tw-k4b3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ɛwɔ hɔ\" mean?",
        "questionFr": "Que veut dire « Ɛwɔ hɔ » ?",
        "correctAnswer": "There is some",
        "options": [
          "Come tomorrow",
          "There",
          "There is some",
          "It is finished"
        ],
        "correctAnswerFr": "Il y en a",
        "optionsFr": [
          "Reviens demain",
          "Là",
          "Il y en a",
          "C'est fini"
        ],
        "explain": "\"Ɛwɔ hɔ\" = There is some.",
        "explainFr": "« Ɛwɔ hɔ » = Il y en a."
      },
      {
        "id": "tw-k4b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Enni hɔ\" mean?",
        "questionFr": "Que veut dire « Enni hɔ » ?",
        "correctAnswer": "There is none",
        "options": [
          "Tomorrow",
          "Come tomorrow",
          "There is none",
          "There"
        ],
        "correctAnswerFr": "Il n'y en a pas",
        "optionsFr": [
          "Demain",
          "Reviens demain",
          "Il n'y en a pas",
          "Là"
        ],
        "explain": "\"Enni hɔ\" = There is none.",
        "explainFr": "« Enni hɔ » = Il n'y en a pas."
      },
      {
        "id": "tw-k4b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Asa\" mean?",
        "questionFr": "Que veut dire « Asa » ?",
        "correctAnswer": "It is finished",
        "options": [
          "Tomorrow",
          "There",
          "It is finished",
          "There is some"
        ],
        "correctAnswerFr": "C'est fini",
        "optionsFr": [
          "Demain",
          "Là",
          "C'est fini",
          "Il y en a"
        ],
        "explain": "\"Asa\" = It is finished.",
        "explainFr": "« Asa » = C'est fini."
      },
      {
        "id": "tw-k4b3-q5",
        "type": "multiple-choice",
        "question": "All the bread is sold. What does Maame Esi say?",
        "questionFr": "Tout le pain est vendu. Que dit Maame Esi ?",
        "correctAnswer": "Paanoo no asa",
        "options": [
          "Paanoo no asa",
          "Paanoo no wɔ hɔ",
          "Mepɛ paanoo",
          "Metɔ paanoo"
        ],
        "explain": "\"Asa\" = it is finished, sold out.",
        "explainFr": "« Asa » = c'est fini, épuisé."
      },
      {
        "id": "tw-k4b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Hɔ\" mean?",
        "questionFr": "Que veut dire « Hɔ » ?",
        "correctAnswer": "There",
        "options": [
          "There",
          "There is none",
          "There is some",
          "It is finished"
        ],
        "correctAnswerFr": "Là",
        "optionsFr": [
          "Là",
          "Il n'y en a pas",
          "Il y en a",
          "C'est fini"
        ],
        "explain": "\"Hɔ\" = There.",
        "explainFr": "« Hɔ » = Là."
      },
      {
        "id": "tw-k4b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ɔkyena\" mean?",
        "questionFr": "Que veut dire « Ɔkyena » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Tomorrow",
          "There",
          "Come tomorrow",
          "It is finished"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Demain",
          "Là",
          "Reviens demain",
          "C'est fini"
        ],
        "explain": "\"Ɔkyena\" = Tomorrow.",
        "explainFr": "« Ɔkyena » = Demain."
      },
      {
        "id": "tw-k4b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Bra ɔkyena\" mean?",
        "questionFr": "Que veut dire « Bra ɔkyena » ?",
        "correctAnswer": "Come tomorrow",
        "options": [
          "It is finished",
          "Come tomorrow",
          "There is none",
          "Tomorrow"
        ],
        "correctAnswerFr": "Reviens demain",
        "optionsFr": [
          "C'est fini",
          "Reviens demain",
          "Il n'y en a pas",
          "Demain"
        ],
        "explain": "\"Bra ɔkyena\" = Come tomorrow.",
        "explainFr": "« Bra ɔkyena » = Reviens demain."
      },
      {
        "id": "tw-k4b3-q9",
        "type": "multiple-choice",
        "question": "\"Ɛmo enni hɔ. Bra ɔkyena.\" What should the customer do?",
        "questionFr": "« Ɛmo enni hɔ. Bra ɔkyena. » Que doit faire le client ?",
        "correctAnswer": "Come back tomorrow",
        "options": [
          "Come back tomorrow",
          "Pay now",
          "Take the rice",
          "Sit down"
        ],
        "correctAnswerFr": "Revenir demain",
        "optionsFr": [
          "Revenir demain",
          "Payer maintenant",
          "Prendre le riz",
          "S'asseoir"
        ]
      },
      {
        "id": "tw-k4b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Come tomorrow\" in Twi?",
        "questionFr": "Comment dit-on « Reviens demain » en twi ?",
        "correctAnswer": "Bra ɔkyena",
        "options": [
          "Bra ɔkyena",
          "Asa",
          "Ɛwɔ hɔ",
          "Enni hɔ"
        ],
        "explain": "\"Bra ɔkyena\" = Come tomorrow.",
        "explainFr": "« Bra ɔkyena » = Reviens demain."
      },
      {
        "id": "tw-k4b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"There is none\" in Twi?",
        "questionFr": "Comment dit-on « Il n'y en a pas » en twi ?",
        "correctAnswer": "Enni hɔ",
        "options": [
          "Bra ɔkyena",
          "Enni hɔ",
          "Hɔ",
          "Ɛwɔ hɔ"
        ],
        "explain": "\"Enni hɔ\" = There is none.",
        "explainFr": "« Enni hɔ » = Il n'y en a pas."
      },
      {
        "id": "tw-k4b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"There\" in Twi?",
        "questionFr": "Comment dit-on « Là » en twi ?",
        "correctAnswer": "Hɔ",
        "options": [
          "Ɔkyena",
          "Asa",
          "Bra ɔkyena",
          "Hɔ"
        ],
        "explain": "\"Hɔ\" = There.",
        "explainFr": "« Hɔ » = Là."
      },
      {
        "id": "tw-k4b3-q13",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Samina wɔ hɔ? Ma me baako.\"",
        "questionFr": "Fais ce que demande Ama : « Samina wɔ hɔ? Ma me baako. »",
        "correctAnswer": "Give the soap",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le savon",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "There is soap: give her one.",
        "explainFr": "Il y a du savon : donne-lui en un.",
        "act": {
          "scene": "shop",
          "line": "Samina wɔ hɔ? Ma me baako.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4b3-q14",
        "type": "type-answer",
        "question": "Type \"It is finished\" in Twi",
        "questionFr": "Écris « C'est fini » en twi",
        "correctAnswer": "Asa",
        "explain": "\"Asa\" = It is finished.",
        "explainFr": "« Asa » = C'est fini."
      },
      {
        "id": "tw-k4b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"There is some\" in Twi?",
        "questionFr": "Comment dit-on « Il y en a » en twi ?",
        "correctAnswer": "Ɛwɔ hɔ",
        "options": [
          "Bra ɔkyena",
          "Enni hɔ",
          "Asa",
          "Ɛwɔ hɔ"
        ],
        "explain": "\"Ɛwɔ hɔ\" = There is some.",
        "explainFr": "« Ɛwɔ hɔ » = Il y en a."
      },
      {
        "id": "tw-k4b3-q16",
        "type": "type-answer",
        "question": "Type \"There is some\" in Twi",
        "questionFr": "Écris « Il y en a » en twi",
        "correctAnswer": "Ɛwɔ hɔ",
        "explain": "\"Ɛwɔ hɔ\" = There is some.",
        "explainFr": "« Ɛwɔ hɔ » = Il y en a."
      },
      {
        "id": "tw-k4b3-q17",
        "type": "type-answer",
        "question": "Say \"it is finished\".",
        "questionFr": "Dis « c'est fini ».",
        "correctAnswer": "Asa"
      },
      {
        "id": "tw-k4b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Twi?",
        "questionFr": "Comment dit-on « Demain » en twi ?",
        "correctAnswer": "Ɔkyena",
        "options": [
          "Ɛwɔ hɔ",
          "Hɔ",
          "Ɔkyena",
          "Asa"
        ],
        "explain": "\"Ɔkyena\" = Tomorrow.",
        "explainFr": "« Ɔkyena » = Demain."
      },
      {
        "id": "tw-k4b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It is finished\" in Twi?",
        "questionFr": "Comment dit-on « C'est fini » en twi ?",
        "correctAnswer": "Asa",
        "options": [
          "Asa",
          "Ɔkyena",
          "Bra ɔkyena",
          "Hɔ"
        ],
        "explain": "\"Asa\" = It is finished.",
        "explainFr": "« Asa » = C'est fini."
      },
      {
        "id": "tw-k4b3-q20",
        "type": "type-answer",
        "question": "Type \"There is none\" in Twi",
        "questionFr": "Écris « Il n'y en a pas » en twi",
        "correctAnswer": "Enni hɔ",
        "explain": "\"Enni hɔ\" = There is none.",
        "explainFr": "« Enni hɔ » = Il n'y en a pas."
      }
    ]
  },
  {
    "id": "tw-k4b-4",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Me deɛ, wo deɛ: mine and yours",
    "titleFr": "Me deɛ, wo deɛ : à moi et à toi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4b4-q1",
        "type": "multiple-choice",
        "question": "A bag is left in the kiosk. Maame Esi asks \"Hena deɛ ni?\" What does she ask?",
        "questionFr": "Un sac est oublié au kiosque. Maame Esi demande « Hena deɛ ni ? » Que demande-t-elle ?",
        "correctAnswer": "Whose is this?",
        "options": [
          "Whose is this?",
          "What is this?",
          "How much is this?",
          "Where is this?"
        ],
        "correctAnswerFr": "À qui est-ce ?",
        "optionsFr": [
          "À qui est-ce ?",
          "Qu'est-ce que c'est ?",
          "Combien ça coûte ?",
          "Où est-ce ?"
        ],
        "talk": {
          "who": "ada",
          "line": "Hena deɛ ni?",
          "reply": "Ɛyɛ me deɛ!"
        }
      },
      {
        "id": "tw-k4b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Me deɛ\" mean?",
        "questionFr": "Que veut dire « Me deɛ » ?",
        "correctAnswer": "Mine",
        "options": [
          "That",
          "This",
          "Whose?",
          "Mine"
        ],
        "correctAnswerFr": "À moi",
        "optionsFr": [
          "Cela",
          "Ceci",
          "À qui ?",
          "À moi"
        ],
        "explain": "\"Me deɛ\" = Mine.",
        "explainFr": "« Me deɛ » = À moi."
      },
      {
        "id": "tw-k4b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Wo deɛ\" mean?",
        "questionFr": "Que veut dire « Wo deɛ » ?",
        "correctAnswer": "Yours",
        "options": [
          "Mine",
          "Whose?",
          "Yours",
          "That"
        ],
        "correctAnswerFr": "À toi",
        "optionsFr": [
          "À moi",
          "À qui ?",
          "À toi",
          "Cela"
        ],
        "explain": "\"Wo deɛ\" = Yours.",
        "explainFr": "« Wo deɛ » = À toi."
      },
      {
        "id": "tw-k4b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Hena deɛ?\" mean?",
        "questionFr": "Que veut dire « Hena deɛ? » ?",
        "correctAnswer": "Whose?",
        "options": [
          "Mine",
          "Yours",
          "Whose?",
          "It is mine"
        ],
        "correctAnswerFr": "À qui ?",
        "optionsFr": [
          "À moi",
          "À toi",
          "À qui ?",
          "C'est à moi"
        ],
        "explain": "\"Hena deɛ?\" = Whose?",
        "explainFr": "« Hena deɛ? » = À qui ?"
      },
      {
        "id": "tw-k4b4-q5",
        "type": "multiple-choice",
        "question": "The bag is yours. What do you say?",
        "questionFr": "Le sac est à toi. Que dis-tu ?",
        "correctAnswer": "Ɛyɛ me deɛ",
        "options": [
          "Ɛyɛ me deɛ",
          "Ɛyɛ wo deɛ",
          "Asa",
          "Mempɛ"
        ]
      },
      {
        "id": "tw-k4b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ me deɛ\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ me deɛ » ?",
        "correctAnswer": "It is mine",
        "options": [
          "It is mine",
          "Mine",
          "This",
          "Whose?"
        ],
        "correctAnswerFr": "C'est à moi",
        "optionsFr": [
          "C'est à moi",
          "À moi",
          "Ceci",
          "À qui ?"
        ],
        "explain": "\"Ɛyɛ me deɛ\" = It is mine.",
        "explainFr": "« Ɛyɛ me deɛ » = C'est à moi."
      },
      {
        "id": "tw-k4b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Saa\" mean?",
        "questionFr": "Que veut dire « Saa » ?",
        "correctAnswer": "That",
        "options": [
          "That",
          "This",
          "Yours",
          "Whose?"
        ],
        "correctAnswerFr": "Cela",
        "optionsFr": [
          "Cela",
          "Ceci",
          "À toi",
          "À qui ?"
        ],
        "explain": "\"Saa\" = That.",
        "explainFr": "« Saa » = Cela."
      },
      {
        "id": "tw-k4b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Yi\" mean?",
        "questionFr": "Que veut dire « Yi » ?",
        "correctAnswer": "This",
        "options": [
          "This",
          "It is mine",
          "That",
          "Yours"
        ],
        "correctAnswerFr": "Ceci",
        "optionsFr": [
          "Ceci",
          "C'est à moi",
          "Cela",
          "À toi"
        ],
        "explain": "\"Yi\" = This.",
        "explainFr": "« Yi » = Ceci."
      },
      {
        "id": "tw-k4b4-q9",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Kuruwa yi yɛ me deɛ. Ma me.\"",
        "questionFr": "Fais ce que demande Kwabena : « Kuruwa yi yɛ me deɛ. Ma me. »",
        "correctAnswer": "Give the red cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse rouge",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"Kuruwa yi\" = this cup (the red one in his hand).",
        "explainFr": "« Kuruwa yi » = cette tasse (la rouge).",
        "act": {
          "scene": "shop",
          "line": "Kuruwa yi yɛ me deɛ. Ma me.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4b4-q10",
        "type": "type-answer",
        "question": "Type \"Whose?\" in Twi",
        "questionFr": "Écris « À qui ? » en twi",
        "correctAnswer": "Hena deɛ",
        "explain": "\"Hena deɛ?\" = Whose?",
        "explainFr": "« Hena deɛ? » = À qui ?"
      },
      {
        "id": "tw-k4b4-q11",
        "type": "type-answer",
        "question": "Type \"Yours\" in Twi",
        "questionFr": "Écris « À toi » en twi",
        "correctAnswer": "Wo deɛ",
        "explain": "\"Wo deɛ\" = Yours.",
        "explainFr": "« Wo deɛ » = À toi."
      },
      {
        "id": "tw-k4b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Yours\" in Twi?",
        "questionFr": "Comment dit-on « À toi » en twi ?",
        "correctAnswer": "Wo deɛ",
        "options": [
          "Me deɛ",
          "Ɛyɛ me deɛ",
          "Yi",
          "Wo deɛ"
        ],
        "explain": "\"Wo deɛ\" = Yours.",
        "explainFr": "« Wo deɛ » = À toi."
      },
      {
        "id": "tw-k4b4-q13",
        "type": "multiple-choice",
        "question": "\"Paanoo yi yɛ wo deɛ.\" Whose bread?",
        "questionFr": "« Paanoo yi yɛ wo deɛ. » À qui est le pain ?",
        "correctAnswer": "Yours",
        "options": [
          "Yours",
          "Mine",
          "Nobody's",
          "Nana's"
        ],
        "correctAnswerFr": "À toi",
        "optionsFr": [
          "À toi",
          "À moi",
          "À personne",
          "À Nana"
        ]
      },
      {
        "id": "tw-k4b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Mine\" in Twi?",
        "questionFr": "Comment dit-on « À moi » en twi ?",
        "correctAnswer": "Me deɛ",
        "options": [
          "Wo deɛ",
          "Me deɛ",
          "Ɛyɛ me deɛ",
          "Hena deɛ?"
        ],
        "explain": "\"Me deɛ\" = Mine.",
        "explainFr": "« Me deɛ » = À moi."
      },
      {
        "id": "tw-k4b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Whose?\" in Twi?",
        "questionFr": "Comment dit-on « À qui ? » en twi ?",
        "correctAnswer": "Hena deɛ?",
        "options": [
          "Me deɛ",
          "Hena deɛ?",
          "Ɛyɛ me deɛ",
          "Wo deɛ"
        ],
        "explain": "\"Hena deɛ?\" = Whose?",
        "explainFr": "« Hena deɛ? » = À qui ?"
      },
      {
        "id": "tw-k4b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"It is mine\" in Twi?",
        "questionFr": "Comment dit-on « C'est à moi » en twi ?",
        "correctAnswer": "Ɛyɛ me deɛ",
        "options": [
          "Yi",
          "Ɛyɛ me deɛ",
          "Saa",
          "Hena deɛ?"
        ],
        "explain": "\"Ɛyɛ me deɛ\" = It is mine.",
        "explainFr": "« Ɛyɛ me deɛ » = C'est à moi."
      },
      {
        "id": "tw-k4b4-q17",
        "type": "type-answer",
        "question": "Say \"it is mine\".",
        "questionFr": "Dis « c'est à moi ».",
        "correctAnswer": "Ɛyɛ me deɛ"
      },
      {
        "id": "tw-k4b4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"This\" in Twi?",
        "questionFr": "Comment dit-on « Ceci » en twi ?",
        "correctAnswer": "Yi",
        "options": [
          "Wo deɛ",
          "Hena deɛ?",
          "Saa",
          "Yi"
        ],
        "explain": "\"Yi\" = This.",
        "explainFr": "« Yi » = Ceci."
      },
      {
        "id": "tw-k4b4-q19",
        "type": "type-answer",
        "question": "Type \"Mine\" in Twi",
        "questionFr": "Écris « À moi » en twi",
        "correctAnswer": "Me deɛ",
        "explain": "\"Me deɛ\" = Mine.",
        "explainFr": "« Me deɛ » = À moi."
      },
      {
        "id": "tw-k4b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"That\" in Twi?",
        "questionFr": "Comment dit-on « Cela » en twi ?",
        "correctAnswer": "Saa",
        "options": [
          "Hena deɛ?",
          "Me deɛ",
          "Saa",
          "Ɛyɛ me deɛ"
        ],
        "explain": "\"Saa\" = That.",
        "explainFr": "« Saa » = Cela."
      }
    ]
  },
  {
    "id": "tw-k4b-5",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the wants chest",
    "titleFr": "Révision : le coffre des envies",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4b5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"I have money\" in Twi?",
        "questionFr": "Comment dit-on « J'ai de l'argent » en twi ?",
        "correctAnswer": "Mewɔ sika",
        "options": [
          "Menni sika",
          "Tɔ",
          "Ɔtɔn",
          "Mewɔ sika"
        ],
        "explain": "\"Mewɔ sika\" = I have money.",
        "explainFr": "« Mewɔ sika » = J'ai de l'argent."
      },
      {
        "id": "tw-k4b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Asa\" mean?",
        "questionFr": "Que veut dire « Asa » ?",
        "correctAnswer": "It is finished",
        "options": [
          "Tomorrow",
          "There",
          "It is finished",
          "There is some"
        ],
        "correctAnswerFr": "C'est fini",
        "optionsFr": [
          "Demain",
          "Là",
          "C'est fini",
          "Il y en a"
        ],
        "explain": "\"Asa\" = It is finished.",
        "explainFr": "« Asa » = C'est fini."
      },
      {
        "id": "tw-k4b5-q3",
        "type": "type-answer",
        "question": "Type \"It is finished\" in Twi",
        "questionFr": "Écris « C'est fini » en twi",
        "correctAnswer": "Asa",
        "explain": "\"Asa\" = It is finished.",
        "explainFr": "« Asa » = C'est fini."
      },
      {
        "id": "tw-k4b5-q4",
        "type": "multiple-choice",
        "question": "What does \"Saa\" mean?",
        "questionFr": "Que veut dire « Saa » ?",
        "correctAnswer": "That",
        "options": [
          "That",
          "This",
          "Yours",
          "Whose?"
        ],
        "correctAnswerFr": "Cela",
        "optionsFr": [
          "Cela",
          "Ceci",
          "À toi",
          "À qui ?"
        ],
        "explain": "\"Saa\" = That.",
        "explainFr": "« Saa » = Cela."
      },
      {
        "id": "tw-k4b5-q5",
        "type": "multiple-choice",
        "question": "What does \"Mepɛ\" mean?",
        "questionFr": "Que veut dire « Mepɛ » ?",
        "correctAnswer": "I want",
        "options": [
          "A little",
          "Some",
          "A lot, many",
          "I want"
        ],
        "correctAnswerFr": "Je veux",
        "optionsFr": [
          "Un peu",
          "Un peu, quelques",
          "Beaucoup",
          "Je veux"
        ],
        "explain": "\"Mepɛ\" = I want.",
        "explainFr": "« Mepɛ » = Je veux."
      },
      {
        "id": "tw-k4b5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"What do you want?\" in Twi?",
        "questionFr": "Comment dit-on « Que veux-tu ? » en twi ?",
        "correctAnswer": "Wopɛ dɛn?",
        "options": [
          "Wopɛ dɛn?",
          "Kakra",
          "Mepɛ",
          "Bi"
        ],
        "explain": "\"Wopɛ dɛn?\" = What do you want?",
        "explainFr": "« Wopɛ dɛn? » = Que veux-tu ?"
      },
      {
        "id": "tw-k4b5-q7",
        "type": "multiple-choice",
        "question": "What does \"Hɔ\" mean?",
        "questionFr": "Que veut dire « Hɔ » ?",
        "correctAnswer": "There",
        "options": [
          "There",
          "There is none",
          "There is some",
          "It is finished"
        ],
        "correctAnswerFr": "Là",
        "optionsFr": [
          "Là",
          "Il n'y en a pas",
          "Il y en a",
          "C'est fini"
        ],
        "explain": "\"Hɔ\" = There.",
        "explainFr": "« Hɔ » = Là."
      },
      {
        "id": "tw-k4b5-q8",
        "type": "type-answer",
        "question": "Say you want rice.",
        "questionFr": "Dis que tu veux du riz.",
        "correctAnswer": "Mepɛ ɛmo"
      },
      {
        "id": "tw-k4b5-q9",
        "type": "type-answer",
        "question": "Say you have money.",
        "questionFr": "Dis que tu as de l'argent.",
        "correctAnswer": "Mewɔ sika"
      },
      {
        "id": "tw-k4b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have money\" in Twi?",
        "questionFr": "Comment dit-on « Je n'ai pas d'argent » en twi ?",
        "correctAnswer": "Menni sika",
        "options": [
          "Tɔ",
          "Menni sika",
          "Tɔn",
          "Ɔtɔn"
        ],
        "explain": "\"Menni sika\" = I don't have money.",
        "explainFr": "« Menni sika » = Je n'ai pas d'argent."
      },
      {
        "id": "tw-k4b5-q11",
        "type": "multiple-choice",
        "question": "What does \"Wo deɛ\" mean?",
        "questionFr": "Que veut dire « Wo deɛ » ?",
        "correctAnswer": "Yours",
        "options": [
          "Mine",
          "Whose?",
          "Yours",
          "That"
        ],
        "correctAnswerFr": "À toi",
        "optionsFr": [
          "À moi",
          "À qui ?",
          "À toi",
          "Cela"
        ],
        "explain": "\"Wo deɛ\" = Yours.",
        "explainFr": "« Wo deɛ » = À toi."
      },
      {
        "id": "tw-k4b5-q12",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Mepɛ nkesua pii!\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Mepɛ nkesua pii! »",
        "correctAnswer": "Give the eggs",
        "options": [
          "Give the bread",
          "Give the eggs",
          "Give the oil",
          "Give the rice"
        ],
        "correctAnswerFr": "Donne les œufs",
        "optionsFr": [
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le riz"
        ],
        "explain": "\"Pii\" = a lot.",
        "explainFr": "« Pii » = beaucoup.",
        "act": {
          "scene": "shop",
          "line": "Mepɛ nkesua pii!",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4b5-q13",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Kuruwa yi yɛ me deɛ. Ma me.\"",
        "questionFr": "Fais ce que demande Kwabena : « Kuruwa yi yɛ me deɛ. Ma me. »",
        "correctAnswer": "Give the red cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse rouge",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"Kuruwa yi\" = this cup (the red one in his hand).",
        "explainFr": "« Kuruwa yi » = cette tasse (la rouge).",
        "act": {
          "scene": "shop",
          "line": "Kuruwa yi yɛ me deɛ. Ma me.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4b5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Whose?\" in Twi?",
        "questionFr": "Comment dit-on « À qui ? » en twi ?",
        "correctAnswer": "Hena deɛ?",
        "options": [
          "Me deɛ",
          "Hena deɛ?",
          "Ɛyɛ me deɛ",
          "Wo deɛ"
        ],
        "explain": "\"Hena deɛ?\" = Whose?",
        "explainFr": "« Hena deɛ? » = À qui ?"
      },
      {
        "id": "tw-k4b5-q15",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Samina wɔ hɔ? Ma me baako.\"",
        "questionFr": "Fais ce que demande Ama : « Samina wɔ hɔ? Ma me baako. »",
        "correctAnswer": "Give the soap",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le savon",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "There is soap: give her one.",
        "explainFr": "Il y a du savon : donne-lui en un.",
        "act": {
          "scene": "shop",
          "line": "Samina wɔ hɔ? Ma me baako.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4b5-q16",
        "type": "type-answer",
        "question": "Type \"Whose?\" in Twi",
        "questionFr": "Écris « À qui ? » en twi",
        "correctAnswer": "Hena deɛ",
        "explain": "\"Hena deɛ?\" = Whose?",
        "explainFr": "« Hena deɛ? » = À qui ?"
      },
      {
        "id": "tw-k4b5-q17",
        "type": "type-answer",
        "question": "Type \"There is some\" in Twi",
        "questionFr": "Écris « Il y en a » en twi",
        "correctAnswer": "Ɛwɔ hɔ",
        "explain": "\"Ɛwɔ hɔ\" = There is some.",
        "explainFr": "« Ɛwɔ hɔ » = Il y en a."
      },
      {
        "id": "tw-k4b5-q18",
        "type": "multiple-choice",
        "question": "What does \"Bi\" mean?",
        "questionFr": "Que veut dire « Bi » ?",
        "correctAnswer": "Some",
        "options": [
          "I want",
          "A lot, many",
          "Some",
          "What do you want?"
        ],
        "correctAnswerFr": "Un peu, quelques",
        "optionsFr": [
          "Je veux",
          "Beaucoup",
          "Un peu, quelques",
          "Que veux-tu ?"
        ],
        "explain": "\"Bi\" = Some.",
        "explainFr": "« Bi » = Un peu, quelques."
      },
      {
        "id": "tw-k4b5-q19",
        "type": "multiple-choice",
        "question": "Ama brought things for the shop and says: \"Wowɔ sika? Tua sidi aduonu.\" Pay with GH₵10 notes.",
        "questionFr": "Ama a livré la boutique et dit : « Wowɔ sika? Tua sidi aduonu. » Paie avec des billets de 10 cédis.",
        "correctAnswer": "20",
        "options": [
          "10",
          "20",
          "30",
          "40"
        ],
        "explain": "\"Wowɔ sika?\" = do you have money?",
        "explainFr": "« Wowɔ sika ? » = as-tu de l'argent ?",
        "act": {
          "scene": "shop",
          "line": "Wowɔ sika? Tua sidi aduonu.",
          "npc": "woman",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "tw-k4b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Metɔ\" mean?",
        "questionFr": "Que veut dire « Metɔ » ?",
        "correctAnswer": "I buy",
        "options": [
          "I don't have money",
          "Sell",
          "He, she sells",
          "I buy"
        ],
        "correctAnswerFr": "J'achète",
        "optionsFr": [
          "Je n'ai pas d'argent",
          "Vendre",
          "Il, elle vend",
          "J'achète"
        ],
        "explain": "\"Metɔ\" = I buy.",
        "explainFr": "« Metɔ » = J'achète."
      }
    ]
  },
  {
    "id": "tw-k4b-6",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A busy afternoon at the kiosk",
    "titleFr": "Un après-midi chargé au kiosque",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4b6-q1",
        "type": "multiple-choice",
        "question": "A child comes in: \"Mepɛ paanoo, nanso menni sika.\" What does it mean?",
        "questionFr": "Un enfant entre : « Mepɛ paanoo, nanso menni sika. » Que veut-il dire ?",
        "correctAnswer": "I want bread, but I have no money",
        "options": [
          "I want bread, but I have no money",
          "I have bread and money",
          "I sell bread",
          "I do not want bread"
        ],
        "correctAnswerFr": "Je veux du pain, mais je n'ai pas d'argent",
        "optionsFr": [
          "Je veux du pain, mais je n'ai pas d'argent",
          "J'ai du pain et de l'argent",
          "Je vends du pain",
          "Je ne veux pas de pain"
        ],
        "explain": "\"Nanso\" = but.",
        "explainFr": "« Nanso » = mais."
      },
      {
        "id": "tw-k4b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Wopɛ dɛn?\" mean?",
        "questionFr": "Que veut dire « Wopɛ dɛn? » ?",
        "correctAnswer": "What do you want?",
        "options": [
          "What do you want?",
          "I don't want",
          "I want",
          "Some"
        ],
        "correctAnswerFr": "Que veux-tu ?",
        "optionsFr": [
          "Que veux-tu ?",
          "Je ne veux pas",
          "Je veux",
          "Un peu, quelques"
        ],
        "explain": "\"Wopɛ dɛn?\" = What do you want?",
        "explainFr": "« Wopɛ dɛn? » = Que veux-tu ?"
      },
      {
        "id": "tw-k4b6-q3",
        "type": "type-answer",
        "question": "Type \"There is some\" in Twi",
        "questionFr": "Écris « Il y en a » en twi",
        "correctAnswer": "Ɛwɔ hɔ",
        "explain": "\"Ɛwɔ hɔ\" = There is some.",
        "explainFr": "« Ɛwɔ hɔ » = Il y en a."
      },
      {
        "id": "tw-k4b6-q4",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Gye paanoo yi, ɛyɛ akyɛdeɛ.\"",
        "questionFr": "Fais ce que demande Ama : « Gye paanoo yi, ɛyɛ akyɛdeɛ. »",
        "correctAnswer": "Give the bread",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le pain",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "Maame Esi gives it as a gift: hand him the bread.",
        "explainFr": "Maame Esi l'offre : donne-lui le pain.",
        "act": {
          "scene": "shop",
          "line": "Gye paanoo yi, ɛyɛ akyɛdeɛ.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Some\" in Twi?",
        "questionFr": "Comment dit-on « Un peu, quelques » en twi ?",
        "correctAnswer": "Bi",
        "options": [
          "Mempɛ",
          "Kakra",
          "Wopɛ dɛn?",
          "Bi"
        ],
        "explain": "\"Bi\" = Some.",
        "explainFr": "« Bi » = Un peu, quelques."
      },
      {
        "id": "tw-k4b6-q6",
        "type": "multiple-choice",
        "question": "All the bread is sold. What does Maame Esi say?",
        "questionFr": "Tout le pain est vendu. Que dit Maame Esi ?",
        "correctAnswer": "Paanoo no asa",
        "options": [
          "Paanoo no asa",
          "Paanoo no wɔ hɔ",
          "Mepɛ paanoo",
          "Metɔ paanoo"
        ],
        "explain": "\"Asa\" = it is finished, sold out.",
        "explainFr": "« Asa » = c'est fini, épuisé."
      },
      {
        "id": "tw-k4b6-q7",
        "type": "multiple-choice",
        "question": "Nana asks for sugar. It is sold out. What do you say?",
        "questionFr": "Nana demande du sucre. Il n'y en a plus. Que dis-tu ?",
        "correctAnswer": "Asikyire no asa, Nana",
        "options": [
          "Asikyire no asa, Nana",
          "Asikyire wɔ hɔ, Nana",
          "Mepɛ asikyire, Nana",
          "Ɛyɛ me deɛ, Nana"
        ]
      },
      {
        "id": "tw-k4b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Menni sika\" mean?",
        "questionFr": "Que veut dire « Menni sika » ?",
        "correctAnswer": "I don't have money",
        "options": [
          "I don't have money",
          "I have money",
          "Sell",
          "He, she sells"
        ],
        "correctAnswerFr": "Je n'ai pas d'argent",
        "optionsFr": [
          "Je n'ai pas d'argent",
          "J'ai de l'argent",
          "Vendre",
          "Il, elle vend"
        ],
        "explain": "\"Menni sika\" = I don't have money.",
        "explainFr": "« Menni sika » = Je n'ai pas d'argent."
      },
      {
        "id": "tw-k4b6-q9",
        "type": "multiple-choice",
        "question": "\"Maame Esi tɔn paanoo.\" What does she do?",
        "questionFr": "« Maame Esi tɔn paanoo. » Que fait-elle ?",
        "correctAnswer": "She sells bread",
        "options": [
          "She sells bread",
          "She buys bread",
          "She eats bread",
          "She bakes bread"
        ],
        "correctAnswerFr": "Elle vend du pain",
        "optionsFr": [
          "Elle vend du pain",
          "Elle achète du pain",
          "Elle mange du pain",
          "Elle fait du pain"
        ]
      },
      {
        "id": "tw-k4b6-q10",
        "type": "multiple-choice",
        "question": "Nana Owusu brought things for the shop and says: \"Wowɔ sika? Ɛyɛ sidi aduanan.\" Pay with GH₵10 notes.",
        "questionFr": "Nana Owusu a livré la boutique et dit : « Wowɔ sika? Ɛyɛ sidi aduanan. » Paie avec des billets de 10 cédis.",
        "correctAnswer": "40",
        "options": [
          "30",
          "40",
          "50",
          "60"
        ],
        "explain": "Forty cedis.",
        "explainFr": "Quarante cédis.",
        "act": {
          "scene": "shop",
          "line": "Wowɔ sika? Ɛyɛ sidi aduanan.",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "tw-k4b6-q11",
        "type": "type-answer",
        "question": "Say you have money.",
        "questionFr": "Dis que tu as de l'argent.",
        "correctAnswer": "Mewɔ sika"
      },
      {
        "id": "tw-k4b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Hena deɛ?\" mean?",
        "questionFr": "Que veut dire « Hena deɛ? » ?",
        "correctAnswer": "Whose?",
        "options": [
          "Mine",
          "Yours",
          "Whose?",
          "It is mine"
        ],
        "correctAnswerFr": "À qui ?",
        "optionsFr": [
          "À moi",
          "À toi",
          "À qui ?",
          "C'est à moi"
        ],
        "explain": "\"Hena deɛ?\" = Whose?",
        "explainFr": "« Hena deɛ? » = À qui ?"
      },
      {
        "id": "tw-k4b6-q13",
        "type": "multiple-choice",
        "question": "Do what Ama says: \"To samina no akonnwa no ase.\"",
        "questionFr": "Fais ce que dit Ama : « To samina no akonnwa no ase. »",
        "correctAnswer": "Put the soap under the bench",
        "options": [
          "Put the soap on the table",
          "Put the soap in the basket",
          "Put the soap under the bench",
          "Put the bread under the bench"
        ],
        "correctAnswerFr": "Mets le savon sous le banc",
        "optionsFr": [
          "Mets le savon sur la table",
          "Mets le savon dans le panier",
          "Mets le savon sous le banc",
          "Mets le pain sous le banc"
        ],
        "explain": "Soap under the bench.",
        "explainFr": "Le savon sous le banc.",
        "act": {
          "scene": "shop",
          "line": "To samina no akonnwa no ase.",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "tw-k4b6-q14",
        "type": "multiple-choice",
        "question": "What does \"Enni hɔ\" mean?",
        "questionFr": "Que veut dire « Enni hɔ » ?",
        "correctAnswer": "There is none",
        "options": [
          "Tomorrow",
          "Come tomorrow",
          "There is none",
          "There"
        ],
        "correctAnswerFr": "Il n'y en a pas",
        "optionsFr": [
          "Demain",
          "Reviens demain",
          "Il n'y en a pas",
          "Là"
        ],
        "explain": "\"Enni hɔ\" = There is none.",
        "explainFr": "« Enni hɔ » = Il n'y en a pas."
      },
      {
        "id": "tw-k4b6-q15",
        "type": "type-answer",
        "question": "Type \"I want\" in Twi",
        "questionFr": "Écris « Je veux » en twi",
        "correctAnswer": "Mepɛ",
        "explain": "\"Mepɛ\" = I want.",
        "explainFr": "« Mepɛ » = Je veux."
      },
      {
        "id": "tw-k4b6-q16",
        "type": "multiple-choice",
        "question": "Closing time. Maame Esi: \"Ɛnnɛ metɔn pii!\" How was the day?",
        "questionFr": "La fermeture. Maame Esi : « Ɛnnɛ metɔn pii ! » Comment était la journée ?",
        "correctAnswer": "She sold a lot",
        "options": [
          "She sold a lot",
          "She bought a lot",
          "She slept a lot",
          "She sold nothing"
        ],
        "correctAnswerFr": "Elle a beaucoup vendu",
        "optionsFr": [
          "Elle a beaucoup vendu",
          "Elle a beaucoup acheté",
          "Elle a beaucoup dormi",
          "Elle n'a rien vendu"
        ]
      },
      {
        "id": "tw-k4b6-q17",
        "type": "multiple-choice",
        "question": "Which word means \"sell\"?",
        "questionFr": "Quel mot veut dire « vendre » ?",
        "correctAnswer": "Tɔn",
        "options": [
          "Tɔn",
          "Tɔ",
          "Tua",
          "To"
        ]
      },
      {
        "id": "tw-k4b6-q18",
        "type": "multiple-choice",
        "question": "What does \"Bra ɔkyena\" mean?",
        "questionFr": "Que veut dire « Bra ɔkyena » ?",
        "correctAnswer": "Come tomorrow",
        "options": [
          "It is finished",
          "Come tomorrow",
          "There is none",
          "Tomorrow"
        ],
        "correctAnswerFr": "Reviens demain",
        "optionsFr": [
          "C'est fini",
          "Reviens demain",
          "Il n'y en a pas",
          "Demain"
        ],
        "explain": "\"Bra ɔkyena\" = Come tomorrow.",
        "explainFr": "« Bra ɔkyena » = Reviens demain."
      },
      {
        "id": "tw-k4b6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"What do you want?\" in Twi?",
        "questionFr": "Comment dit-on « Que veux-tu ? » en twi ?",
        "correctAnswer": "Wopɛ dɛn?",
        "options": [
          "Wopɛ dɛn?",
          "Kakra",
          "Mepɛ",
          "Bi"
        ],
        "explain": "\"Wopɛ dɛn?\" = What do you want?",
        "explainFr": "« Wopɛ dɛn? » = Que veux-tu ?"
      },
      {
        "id": "tw-k4b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Yi\" mean?",
        "questionFr": "Que veut dire « Yi » ?",
        "correctAnswer": "This",
        "options": [
          "This",
          "It is mine",
          "That",
          "Yours"
        ],
        "correctAnswerFr": "Ceci",
        "optionsFr": [
          "Ceci",
          "C'est à moi",
          "Cela",
          "À toi"
        ],
        "explain": "\"Yi\" = This.",
        "explainFr": "« Yi » = Ceci."
      }
    ]
  },
  {
    "id": "tw-k4b-7",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The trader test",
    "titleFr": "L'épreuve du commerçant",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4b7-q1",
        "type": "multiple-choice",
        "question": "The trader test. A customer: \"Ɛmo wɔ hɔ?\" There is none. Best answer?",
        "questionFr": "L'épreuve du commerçant. Un client : « Ɛmo wɔ hɔ ? » Il n'y en a pas. Meilleure réponse ?",
        "correctAnswer": "Daabi, enni hɔ. Bra ɔkyena",
        "options": [
          "Daabi, enni hɔ. Bra ɔkyena",
          "Aane, ɛwɔ hɔ",
          "Mepɛ ɛmo",
          "Ɛyɛ me deɛ"
        ],
        "talk": {
          "who": "elder",
          "line": "Ɛmo wɔ hɔ?"
        }
      },
      {
        "id": "tw-k4b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Ɔkyena\" mean?",
        "questionFr": "Que veut dire « Ɔkyena » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Tomorrow",
          "There",
          "Come tomorrow",
          "It is finished"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Demain",
          "Là",
          "Reviens demain",
          "C'est fini"
        ],
        "explain": "\"Ɔkyena\" = Tomorrow.",
        "explainFr": "« Ɔkyena » = Demain."
      },
      {
        "id": "tw-k4b7-m2",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Gye paanoo yi, ɛyɛ akyɛdeɛ.\"",
        "questionFr": "Fais ce que demande Ama : « Gye paanoo yi, ɛyɛ akyɛdeɛ. »",
        "correctAnswer": "Give the bread",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le pain",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "Maame Esi gives it as a gift: hand him the bread.",
        "explainFr": "Maame Esi l'offre : donne-lui le pain.",
        "act": {
          "scene": "shop",
          "line": "Gye paanoo yi, ɛyɛ akyɛdeɛ.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4b7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"There is some\" in Twi?",
        "questionFr": "Comment dit-on « Il y en a » en twi ?",
        "correctAnswer": "Ɛwɔ hɔ",
        "options": [
          "Bra ɔkyena",
          "Enni hɔ",
          "Asa",
          "Ɛwɔ hɔ"
        ],
        "explain": "\"Ɛwɔ hɔ\" = There is some.",
        "explainFr": "« Ɛwɔ hɔ » = Il y en a."
      },
      {
        "id": "tw-k4b7-m4",
        "type": "type-answer",
        "question": "Say you want rice.",
        "questionFr": "Dis que tu veux du riz.",
        "correctAnswer": "Mepɛ ɛmo"
      },
      {
        "id": "tw-k4b7-m5",
        "type": "type-answer",
        "question": "Type \"There is some\" in Twi",
        "questionFr": "Écris « Il y en a » en twi",
        "correctAnswer": "Ɛwɔ hɔ",
        "explain": "\"Ɛwɔ hɔ\" = There is some.",
        "explainFr": "« Ɛwɔ hɔ » = Il y en a."
      },
      {
        "id": "tw-k4b7-m6",
        "type": "type-answer",
        "question": "Type \"Buy\" in Twi",
        "questionFr": "Écris « Acheter » en twi",
        "correctAnswer": "Tɔ",
        "explain": "\"Tɔ\" = Buy.",
        "explainFr": "« Tɔ » = Acheter."
      },
      {
        "id": "tw-k4b7-m7",
        "type": "multiple-choice",
        "question": "Nana Owusu brought things for the shop and says: \"Wowɔ sika? Ɛyɛ sidi aduanan.\" Pay with GH₵10 notes.",
        "questionFr": "Nana Owusu a livré la boutique et dit : « Wowɔ sika? Ɛyɛ sidi aduanan. » Paie avec des billets de 10 cédis.",
        "correctAnswer": "40",
        "options": [
          "30",
          "40",
          "50",
          "60"
        ],
        "explain": "Forty cedis.",
        "explainFr": "Quarante cédis.",
        "act": {
          "scene": "shop",
          "line": "Wowɔ sika? Ɛyɛ sidi aduanan.",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "tw-k4b7-m8",
        "type": "multiple-choice",
        "question": "What does \"Metɔ\" mean?",
        "questionFr": "Que veut dire « Metɔ » ?",
        "correctAnswer": "I buy",
        "options": [
          "I don't have money",
          "Sell",
          "He, she sells",
          "I buy"
        ],
        "correctAnswerFr": "J'achète",
        "optionsFr": [
          "Je n'ai pas d'argent",
          "Vendre",
          "Il, elle vend",
          "J'achète"
        ],
        "explain": "\"Metɔ\" = I buy.",
        "explainFr": "« Metɔ » = J'achète."
      },
      {
        "id": "tw-k4b7-m9",
        "type": "multiple-choice",
        "question": "What does \"Mepɛ\" mean?",
        "questionFr": "Que veut dire « Mepɛ » ?",
        "correctAnswer": "I want",
        "options": [
          "A little",
          "Some",
          "A lot, many",
          "I want"
        ],
        "correctAnswerFr": "Je veux",
        "optionsFr": [
          "Un peu",
          "Un peu, quelques",
          "Beaucoup",
          "Je veux"
        ],
        "explain": "\"Mepɛ\" = I want.",
        "explainFr": "« Mepɛ » = Je veux."
      },
      {
        "id": "tw-k4b7-m10",
        "type": "multiple-choice",
        "question": "The bag is yours. What do you say?",
        "questionFr": "Le sac est à toi. Que dis-tu ?",
        "correctAnswer": "Ɛyɛ me deɛ",
        "options": [
          "Ɛyɛ me deɛ",
          "Ɛyɛ wo deɛ",
          "Asa",
          "Mempɛ"
        ]
      },
      {
        "id": "tw-k4b7-m11",
        "type": "multiple-choice",
        "question": "What does \"Ɛwɔ hɔ\" mean?",
        "questionFr": "Que veut dire « Ɛwɔ hɔ » ?",
        "correctAnswer": "There is some",
        "options": [
          "Come tomorrow",
          "There",
          "There is some",
          "It is finished"
        ],
        "correctAnswerFr": "Il y en a",
        "optionsFr": [
          "Reviens demain",
          "Là",
          "Il y en a",
          "C'est fini"
        ],
        "explain": "\"Ɛwɔ hɔ\" = There is some.",
        "explainFr": "« Ɛwɔ hɔ » = Il y en a."
      },
      {
        "id": "tw-k4b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Sell\" in Twi?",
        "questionFr": "Comment dit-on « Vendre » en twi ?",
        "correctAnswer": "Tɔn",
        "options": [
          "Tɔ",
          "Mewɔ sika",
          "Menni sika",
          "Tɔn"
        ],
        "explain": "\"Tɔ\" = buy, \"tɔn\" = sell: one letter apart!",
        "explainFr": "« Tɔ » = acheter, « tɔn » = vendre : une lettre d'écart !"
      },
      {
        "id": "tw-k4b7-m13",
        "type": "multiple-choice",
        "question": "What does \"Kakra\" mean?",
        "questionFr": "Que veut dire « Kakra » ?",
        "correctAnswer": "A little",
        "options": [
          "A lot, many",
          "I want",
          "Some",
          "A little"
        ],
        "correctAnswerFr": "Un peu",
        "optionsFr": [
          "Beaucoup",
          "Je veux",
          "Un peu, quelques",
          "Un peu"
        ],
        "explain": "\"Kakra\" = A little.",
        "explainFr": "« Kakra » = Un peu."
      },
      {
        "id": "tw-k4b7-m14",
        "type": "type-answer",
        "question": "Type \"Mine\" in Twi",
        "questionFr": "Écris « À moi » en twi",
        "correctAnswer": "Me deɛ",
        "explain": "\"Me deɛ\" = Mine.",
        "explainFr": "« Me deɛ » = À moi."
      },
      {
        "id": "tw-k4b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Whose?\" in Twi?",
        "questionFr": "Comment dit-on « À qui ? » en twi ?",
        "correctAnswer": "Hena deɛ?",
        "options": [
          "Me deɛ",
          "Hena deɛ?",
          "Ɛyɛ me deɛ",
          "Wo deɛ"
        ],
        "explain": "\"Hena deɛ?\" = Whose?",
        "explainFr": "« Hena deɛ? » = À qui ?"
      },
      {
        "id": "tw-k4b7-m16",
        "type": "multiple-choice",
        "question": "What does \"Bi\" mean?",
        "questionFr": "Que veut dire « Bi » ?",
        "correctAnswer": "Some",
        "options": [
          "I want",
          "A lot, many",
          "Some",
          "What do you want?"
        ],
        "correctAnswerFr": "Un peu, quelques",
        "optionsFr": [
          "Je veux",
          "Beaucoup",
          "Un peu, quelques",
          "Que veux-tu ?"
        ],
        "explain": "\"Bi\" = Some.",
        "explainFr": "« Bi » = Un peu, quelques."
      },
      {
        "id": "tw-k4b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"This\" in Twi?",
        "questionFr": "Comment dit-on « Ceci » en twi ?",
        "correctAnswer": "Yi",
        "options": [
          "Wo deɛ",
          "Hena deɛ?",
          "Saa",
          "Yi"
        ],
        "explain": "\"Yi\" = This.",
        "explainFr": "« Yi » = Ceci."
      },
      {
        "id": "tw-k4b7-m18",
        "type": "type-answer",
        "question": "Say you have money.",
        "questionFr": "Dis que tu as de l'argent.",
        "correctAnswer": "Mewɔ sika"
      },
      {
        "id": "tw-k4b7-q20",
        "type": "multiple-choice",
        "question": "Maame Esi: \"Wonim dwadie!\" What does she say?",
        "questionFr": "Maame Esi : « Wonim dwadie ! » Que dit-elle ?",
        "correctAnswer": "You know trading!",
        "options": [
          "You know trading!",
          "You are late!",
          "Go home!",
          "Buy bread!"
        ],
        "correctAnswerFr": "Tu connais le commerce !",
        "optionsFr": [
          "Tu connais le commerce !",
          "Tu es en retard !",
          "Rentre !",
          "Achète du pain !"
        ],
        "explain": "\"Dwadie\" = trading, business.",
        "explainFr": "« Dwadie » = le commerce.",
        "talk": {
          "who": "ada",
          "line": "Wonim dwadie!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "tw-k4c-1",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Kɛseɛ, ketewa: big and small",
    "titleFr": "Kɛseɛ, ketewa : grand et petit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4c1-q1",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Ma me ntoma kɛseɛ no.\"",
        "questionFr": "Fais ce que demande Ama : « Ma me ntoma kɛseɛ no. »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne le sac"
        ],
        "explain": "\"Ntoma kɛseɛ\" = the big cloth.",
        "explainFr": "« Ntoma kɛseɛ » = le grand tissu.",
        "act": {
          "scene": "cloth",
          "line": "Ma me ntoma kɛseɛ no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Kɛseɛ\" mean?",
        "questionFr": "Que veut dire « Kɛseɛ » ?",
        "correctAnswer": "Big",
        "options": [
          "Big",
          "Cloth",
          "Hat, cap",
          "Small"
        ],
        "correctAnswerFr": "Grand",
        "optionsFr": [
          "Grand",
          "Tissu",
          "Chapeau, bonnet",
          "Petit"
        ],
        "explain": "\"Kɛseɛ\" = Big.",
        "explainFr": "« Kɛseɛ » = Grand."
      },
      {
        "id": "tw-k4c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ketewa\" mean?",
        "questionFr": "Que veut dire « Ketewa » ?",
        "correctAnswer": "Small",
        "options": [
          "Shirt, dress",
          "Small",
          "Cloth",
          "Big"
        ],
        "correctAnswerFr": "Petit",
        "optionsFr": [
          "Chemise, robe",
          "Petit",
          "Tissu",
          "Grand"
        ],
        "explain": "\"Ketewa\" = Small.",
        "explainFr": "« Ketewa » = Petit."
      },
      {
        "id": "tw-k4c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Ntoma\" mean?",
        "questionFr": "Que veut dire « Ntoma » ?",
        "correctAnswer": "Cloth",
        "options": [
          "Hat, cap",
          "Small",
          "Cloth",
          "Shirt, dress"
        ],
        "correctAnswerFr": "Tissu",
        "optionsFr": [
          "Chapeau, bonnet",
          "Petit",
          "Tissu",
          "Chemise, robe"
        ],
        "explain": "\"Ntoma\" = Cloth.",
        "explainFr": "« Ntoma » = Tissu."
      },
      {
        "id": "tw-k4c1-q5",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Mepɛ kyɛ ketewa no.\"",
        "questionFr": "Fais ce que demande Kwabena : « Mepɛ kyɛ ketewa no. »",
        "correctAnswer": "Give the cap",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the sandals"
        ],
        "correctAnswerFr": "Donne le bonnet",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne les sandales"
        ],
        "explain": "\"Kyɛ ketewa\" = the small cap.",
        "explainFr": "« Kyɛ ketewa » = le petit bonnet.",
        "act": {
          "scene": "cloth",
          "line": "Mepɛ kyɛ ketewa no.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Kente\" mean?",
        "questionFr": "Que veut dire « Kente » ?",
        "correctAnswer": "Kente cloth",
        "options": [
          "Cloth",
          "Hat, cap",
          "Kente cloth",
          "Shirt, dress"
        ],
        "correctAnswerFr": "Tissu kente",
        "optionsFr": [
          "Tissu",
          "Chapeau, bonnet",
          "Tissu kente",
          "Chemise, robe"
        ],
        "explain": "\"Kente\" = the woven Asante cloth of narrow strips, from Bonwire.",
        "explainFr": "« Kente » = le tissu tissé ashanti, en bandes étroites, de Bonwire."
      },
      {
        "id": "tw-k4c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Atadeɛ\" mean?",
        "questionFr": "Que veut dire « Atadeɛ » ?",
        "correctAnswer": "Shirt, dress",
        "options": [
          "Shirt, dress",
          "Small",
          "Cloth",
          "Hat, cap"
        ],
        "correctAnswerFr": "Chemise, robe",
        "optionsFr": [
          "Chemise, robe",
          "Petit",
          "Tissu",
          "Chapeau, bonnet"
        ],
        "explain": "\"Atadeɛ\" = Shirt, dress.",
        "explainFr": "« Atadeɛ » = Chemise, robe."
      },
      {
        "id": "tw-k4c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Kyɛ\" mean?",
        "questionFr": "Que veut dire « Kyɛ » ?",
        "correctAnswer": "Hat, cap",
        "options": [
          "Big",
          "Kente cloth",
          "Hat, cap",
          "Small"
        ],
        "correctAnswerFr": "Chapeau, bonnet",
        "optionsFr": [
          "Grand",
          "Tissu kente",
          "Chapeau, bonnet",
          "Petit"
        ],
        "explain": "\"Kyɛ\" = Hat, cap.",
        "explainFr": "« Kyɛ » = Chapeau, bonnet."
      },
      {
        "id": "tw-k4c1-q9",
        "type": "multiple-choice",
        "question": "Which cloth is woven in narrow strips at Bonwire?",
        "questionFr": "Quel tissu est tissé en bandes étroites à Bonwire ?",
        "correctAnswer": "Kente",
        "options": [
          "Kente",
          "Samina",
          "Paanoo",
          "Kuruwa"
        ]
      },
      {
        "id": "tw-k4c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Big\" in Twi?",
        "questionFr": "Comment dit-on « Grand » en twi ?",
        "correctAnswer": "Kɛseɛ",
        "options": [
          "Atadeɛ",
          "Ntoma",
          "Kɛseɛ",
          "Ketewa"
        ],
        "explain": "\"Kɛseɛ\" = Big.",
        "explainFr": "« Kɛseɛ » = Grand."
      },
      {
        "id": "tw-k4c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Shirt, dress\" in Twi?",
        "questionFr": "Comment dit-on « Chemise, robe » en twi ?",
        "correctAnswer": "Atadeɛ",
        "options": [
          "Kɛseɛ",
          "Kyɛ",
          "Atadeɛ",
          "Ketewa"
        ],
        "explain": "\"Atadeɛ\" = Shirt, dress.",
        "explainFr": "« Atadeɛ » = Chemise, robe."
      },
      {
        "id": "tw-k4c1-q12",
        "type": "type-answer",
        "question": "Type \"Big\" in Twi",
        "questionFr": "Écris « Grand » en twi",
        "correctAnswer": "Kɛseɛ",
        "explain": "\"Kɛseɛ\" = Big.",
        "explainFr": "« Kɛseɛ » = Grand."
      },
      {
        "id": "tw-k4c1-q13",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Ma me atadeɛ no.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Ma me atadeɛ no. »",
        "correctAnswer": "Give the shirt",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne la chemise",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne le sac"
        ],
        "explain": "\"Atadeɛ\" = shirt.",
        "explainFr": "« Atadeɛ » = chemise.",
        "act": {
          "scene": "cloth",
          "line": "Ma me atadeɛ no.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Hat, cap\" in Twi?",
        "questionFr": "Comment dit-on « Chapeau, bonnet » en twi ?",
        "correctAnswer": "Kyɛ",
        "options": [
          "Ketewa",
          "Kente",
          "Kyɛ",
          "Kɛseɛ"
        ],
        "explain": "\"Kyɛ\" = Hat, cap.",
        "explainFr": "« Kyɛ » = Chapeau, bonnet."
      },
      {
        "id": "tw-k4c1-q15",
        "type": "type-answer",
        "question": "Type \"Small\" in Twi",
        "questionFr": "Écris « Petit » en twi",
        "correctAnswer": "Ketewa",
        "explain": "\"Ketewa\" = Small.",
        "explainFr": "« Ketewa » = Petit."
      },
      {
        "id": "tw-k4c1-q16",
        "type": "type-answer",
        "question": "Type \"Cloth\" in Twi",
        "questionFr": "Écris « Tissu » en twi",
        "correctAnswer": "Ntoma",
        "explain": "\"Ntoma\" = Cloth.",
        "explainFr": "« Ntoma » = Tissu."
      },
      {
        "id": "tw-k4c1-q17",
        "type": "multiple-choice",
        "question": "An elephant is ... ?",
        "questionFr": "Un éléphant est ... ?",
        "correctAnswer": "Kɛseɛ",
        "options": [
          "Kɛseɛ",
          "Ketewa",
          "Fitaa",
          "Asa"
        ]
      },
      {
        "id": "tw-k4c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Small\" in Twi?",
        "questionFr": "Comment dit-on « Petit » en twi ?",
        "correctAnswer": "Ketewa",
        "options": [
          "Kyɛ",
          "Kente",
          "Kɛseɛ",
          "Ketewa"
        ],
        "explain": "\"Ketewa\" = Small.",
        "explainFr": "« Ketewa » = Petit."
      },
      {
        "id": "tw-k4c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Cloth\" in Twi?",
        "questionFr": "Comment dit-on « Tissu » en twi ?",
        "correctAnswer": "Ntoma",
        "options": [
          "Kɛseɛ",
          "Kente",
          "Ntoma",
          "Kyɛ"
        ],
        "explain": "\"Ntoma\" = Cloth.",
        "explainFr": "« Ntoma » = Tissu."
      },
      {
        "id": "tw-k4c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Kente cloth\" in Twi?",
        "questionFr": "Comment dit-on « Tissu kente » en twi ?",
        "correctAnswer": "Kente",
        "options": [
          "Atadeɛ",
          "Kyɛ",
          "Kente",
          "Ntoma"
        ],
        "explain": "\"Kente\" = the woven Asante cloth of narrow strips, from Bonwire.",
        "explainFr": "« Kente » = le tissu tissé ashanti, en bandes étroites, de Bonwire."
      }
    ]
  },
  {
    "id": "tw-k4c-2",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Foforɔ, dada: new and old at the kente stall",
    "titleFr": "Foforɔ, dada : neuf et vieux au stand de kente",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4c2-q1",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Mepɛ mpaboa foforɔ.\"",
        "questionFr": "Fais ce que demande Ama : « Mepɛ mpaboa foforɔ. »",
        "correctAnswer": "Give the sandals",
        "options": [
          "Give the cloth",
          "Give the sandals",
          "Give the head-tie",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne les sandales",
        "optionsFr": [
          "Donne le tissu",
          "Donne les sandales",
          "Donne le foulard",
          "Donne le sac"
        ],
        "explain": "\"Mpaboa foforɔ\" = new sandals.",
        "explainFr": "« Mpaboa foforɔ » = des sandales neuves.",
        "act": {
          "scene": "cloth",
          "line": "Mepɛ mpaboa foforɔ.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Foforɔ\" mean?",
        "questionFr": "Que veut dire « Foforɔ » ?",
        "correctAnswer": "New",
        "options": [
          "It is beautiful",
          "Look",
          "Sandals, shoes",
          "New"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "C'est beau",
          "Regarde",
          "Sandales, chaussures",
          "Neuf"
        ],
        "explain": "\"Foforɔ\" = New.",
        "explainFr": "« Foforɔ » = Neuf."
      },
      {
        "id": "tw-k4c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Dada\" mean?",
        "questionFr": "Que veut dire « Dada » ?",
        "correctAnswer": "Old (things)",
        "options": [
          "Look",
          "Old (things)",
          "Head-tie",
          "It is beautiful"
        ],
        "correctAnswerFr": "Vieux (objets)",
        "optionsFr": [
          "Regarde",
          "Vieux (objets)",
          "Foulard",
          "C'est beau"
        ],
        "explain": "\"Dada\" = Old (things).",
        "explainFr": "« Dada » = Vieux (objets)."
      },
      {
        "id": "tw-k4c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Mpaboa\" mean?",
        "questionFr": "Que veut dire « Mpaboa » ?",
        "correctAnswer": "Sandals, shoes",
        "options": [
          "New",
          "It is beautiful",
          "Sandals, shoes",
          "Look"
        ],
        "correctAnswerFr": "Sandales, chaussures",
        "optionsFr": [
          "Neuf",
          "C'est beau",
          "Sandales, chaussures",
          "Regarde"
        ],
        "explain": "\"Mpaboa\" = Sandals, shoes.",
        "explainFr": "« Mpaboa » = Sandales, chaussures."
      },
      {
        "id": "tw-k4c2-q5",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Ma me duku no, ɛyɛ fɛ!\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Ma me duku no, ɛyɛ fɛ! »",
        "correctAnswer": "Give the head-tie",
        "options": [
          "Give the shirt",
          "Give the cap",
          "Give the sandals",
          "Give the head-tie"
        ],
        "correctAnswerFr": "Donne le foulard",
        "optionsFr": [
          "Donne la chemise",
          "Donne le bonnet",
          "Donne les sandales",
          "Donne le foulard"
        ],
        "explain": "\"Duku\" = head-tie; \"ɛyɛ fɛ\" = it is beautiful.",
        "explainFr": "« Duku » = foulard ; « ɛyɛ fɛ » = c'est beau.",
        "act": {
          "scene": "cloth",
          "line": "Ma me duku no, ɛyɛ fɛ!",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Duku\" mean?",
        "questionFr": "Que veut dire « Duku » ?",
        "correctAnswer": "Head-tie",
        "options": [
          "Old (things)",
          "Look",
          "Sandals, shoes",
          "Head-tie"
        ],
        "correctAnswerFr": "Foulard",
        "optionsFr": [
          "Vieux (objets)",
          "Regarde",
          "Sandales, chaussures",
          "Foulard"
        ],
        "explain": "\"Duku\" = Head-tie.",
        "explainFr": "« Duku » = Foulard."
      },
      {
        "id": "tw-k4c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ fɛ\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ fɛ » ?",
        "correctAnswer": "It is beautiful",
        "options": [
          "Head-tie",
          "New",
          "It is beautiful",
          "Look"
        ],
        "correctAnswerFr": "C'est beau",
        "optionsFr": [
          "Foulard",
          "Neuf",
          "C'est beau",
          "Regarde"
        ],
        "explain": "\"Ɛyɛ fɛ\" = It is beautiful.",
        "explainFr": "« Ɛyɛ fɛ » = C'est beau."
      },
      {
        "id": "tw-k4c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Hwɛ\" mean?",
        "questionFr": "Que veut dire « Hwɛ » ?",
        "correctAnswer": "Look",
        "options": [
          "Head-tie",
          "Look",
          "Old (things)",
          "It is beautiful"
        ],
        "correctAnswerFr": "Regarde",
        "optionsFr": [
          "Foulard",
          "Regarde",
          "Vieux (objets)",
          "C'est beau"
        ],
        "explain": "\"Hwɛ\" = Look.",
        "explainFr": "« Hwɛ » = Regarde."
      },
      {
        "id": "tw-k4c2-q9",
        "type": "multiple-choice",
        "question": "\"Me mpaboa yɛ dada.\" What are her sandals like?",
        "questionFr": "« Me mpaboa yɛ dada. » Comment sont ses sandales ?",
        "correctAnswer": "Old",
        "options": [
          "Old",
          "New",
          "Big",
          "Red"
        ],
        "correctAnswerFr": "Vieilles",
        "optionsFr": [
          "Vieilles",
          "Neuves",
          "Grandes",
          "Rouges"
        ]
      },
      {
        "id": "tw-k4c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Old (things)\" in Twi?",
        "questionFr": "Comment dit-on « Vieux (objets) » en twi ?",
        "correctAnswer": "Dada",
        "options": [
          "Dada",
          "Duku",
          "Hwɛ",
          "Ɛyɛ fɛ"
        ],
        "explain": "\"Dada\" = Old (things).",
        "explainFr": "« Dada » = Vieux (objets)."
      },
      {
        "id": "tw-k4c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Head-tie\" in Twi?",
        "questionFr": "Comment dit-on « Foulard » en twi ?",
        "correctAnswer": "Duku",
        "options": [
          "Ɛyɛ fɛ",
          "Dada",
          "Mpaboa",
          "Duku"
        ],
        "explain": "\"Duku\" = Head-tie.",
        "explainFr": "« Duku » = Foulard."
      },
      {
        "id": "tw-k4c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Look\" in Twi?",
        "questionFr": "Comment dit-on « Regarde » en twi ?",
        "correctAnswer": "Hwɛ",
        "options": [
          "Mpaboa",
          "Dada",
          "Ɛyɛ fɛ",
          "Hwɛ"
        ],
        "explain": "\"Hwɛ\" = Look.",
        "explainFr": "« Hwɛ » = Regarde."
      },
      {
        "id": "tw-k4c2-q13",
        "type": "multiple-choice",
        "question": "Ama holds up a kente: \"Hwɛ! Ɛyɛ fɛ!\" What does she say?",
        "questionFr": "Ama montre un kente : « Hwɛ ! Ɛyɛ fɛ ! » Que dit-elle ?",
        "correctAnswer": "Look! It is beautiful!",
        "options": [
          "Look! It is beautiful!",
          "Look! It is old!",
          "Buy it now!",
          "It is finished!"
        ],
        "correctAnswerFr": "Regarde ! C'est beau !",
        "optionsFr": [
          "Regarde ! C'est beau !",
          "Regarde ! C'est vieux !",
          "Achète-le !",
          "C'est fini !"
        ],
        "talk": {
          "who": "ada",
          "line": "Hwɛ! Ɛyɛ fɛ!",
          "wave": true
        }
      },
      {
        "id": "tw-k4c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"New\" in Twi?",
        "questionFr": "Comment dit-on « Neuf » en twi ?",
        "correctAnswer": "Foforɔ",
        "options": [
          "Dada",
          "Foforɔ",
          "Hwɛ",
          "Mpaboa"
        ],
        "explain": "\"Foforɔ\" = New.",
        "explainFr": "« Foforɔ » = Neuf."
      },
      {
        "id": "tw-k4c2-q15",
        "type": "type-answer",
        "question": "Type \"New\" in Twi",
        "questionFr": "Écris « Neuf » en twi",
        "correctAnswer": "Foforɔ",
        "explain": "\"Foforɔ\" = New.",
        "explainFr": "« Foforɔ » = Neuf."
      },
      {
        "id": "tw-k4c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Sandals, shoes\" in Twi?",
        "questionFr": "Comment dit-on « Sandales, chaussures » en twi ?",
        "correctAnswer": "Mpaboa",
        "options": [
          "Ɛyɛ fɛ",
          "Mpaboa",
          "Foforɔ",
          "Dada"
        ],
        "explain": "\"Mpaboa\" = Sandals, shoes.",
        "explainFr": "« Mpaboa » = Sandales, chaussures."
      },
      {
        "id": "tw-k4c2-q17",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Gye sika no.\"",
        "questionFr": "Fais ce que demande Ama : « Gye sika no. »",
        "correctAnswer": "Take the money",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the sandals",
          "Take the money"
        ],
        "correctAnswerFr": "Prends l'argent",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne les sandales",
          "Prends l'argent"
        ],
        "explain": "Sold: take the money.",
        "explainFr": "Vendu : prends l'argent.",
        "act": {
          "scene": "cloth",
          "line": "Gye sika no.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "tw-k4c2-q18",
        "type": "type-answer",
        "question": "Type \"Sandals, shoes\" in Twi",
        "questionFr": "Écris « Sandales, chaussures » en twi",
        "correctAnswer": "Mpaboa",
        "explain": "\"Mpaboa\" = Sandals, shoes.",
        "explainFr": "« Mpaboa » = Sandales, chaussures."
      },
      {
        "id": "tw-k4c2-q19",
        "type": "type-answer",
        "question": "Type \"Old (things)\" in Twi",
        "questionFr": "Écris « Vieux (objets) » en twi",
        "correctAnswer": "Dada",
        "explain": "\"Dada\" = Old (things).",
        "explainFr": "« Dada » = Vieux (objets)."
      },
      {
        "id": "tw-k4c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is beautiful\" in Twi?",
        "questionFr": "Comment dit-on « C'est beau » en twi ?",
        "correctAnswer": "Ɛyɛ fɛ",
        "options": [
          "Hwɛ",
          "Foforɔ",
          "Duku",
          "Ɛyɛ fɛ"
        ],
        "explain": "\"Ɛyɛ fɛ\" = It is beautiful.",
        "explainFr": "« Ɛyɛ fɛ » = C'est beau."
      }
    ]
  },
  {
    "id": "tw-k4c-3",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Hyew, nwini: hot and cold",
    "titleFr": "Hyew, nwini : chaud et froid",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4c3-q1",
        "type": "multiple-choice",
        "question": "Kwabena tastes the soup too fast: \"Ɛyɛ hyew!\" What happened?",
        "questionFr": "Kwabena goûte la soupe trop vite : « Ɛyɛ hyew ! » Que se passe-t-il ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is hot",
          "It is cold",
          "It is old",
          "It is finished"
        ],
        "correctAnswerFr": "C'est chaud",
        "optionsFr": [
          "C'est chaud",
          "C'est froid",
          "C'est vieux",
          "C'est fini"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ɛyɛ hyew!"
        }
      },
      {
        "id": "tw-k4c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ hyew\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ hyew » ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is cold",
          "Soup",
          "It is hot",
          "Cold water"
        ],
        "correctAnswerFr": "C'est chaud",
        "optionsFr": [
          "C'est froid",
          "Soupe",
          "C'est chaud",
          "Eau froide"
        ],
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = C'est chaud."
      },
      {
        "id": "tw-k4c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ nwini\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ nwini » ?",
        "correctAnswer": "It is cold",
        "options": [
          "Hot",
          "Fufu",
          "It is cold",
          "Soup"
        ],
        "correctAnswerFr": "C'est froid",
        "optionsFr": [
          "Chaud",
          "Foufou",
          "C'est froid",
          "Soupe"
        ],
        "explain": "\"Ɛyɛ nwini\" = It is cold.",
        "explainFr": "« Ɛyɛ nwini » = C'est froid."
      },
      {
        "id": "tw-k4c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Nkwan\" mean?",
        "questionFr": "Que veut dire « Nkwan » ?",
        "correctAnswer": "Soup",
        "options": [
          "Soup",
          "Fufu",
          "It is cold",
          "It is hot"
        ],
        "correctAnswerFr": "Soupe",
        "optionsFr": [
          "Soupe",
          "Foufou",
          "C'est froid",
          "C'est chaud"
        ],
        "explain": "\"Nkwan\" = soup: the heart of an Akan meal, eaten with fufu.",
        "explainFr": "« Nkwan » = la soupe : le cœur d'un repas akan, avec le foufou."
      },
      {
        "id": "tw-k4c3-q5",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Nkwan no ayɛ nwini. Fa nnyina bra.\"",
        "questionFr": "Fais ce que demande Ama : « Nkwan no ayɛ nwini. Fa nnyina bra. »",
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
        "explain": "The soup is cold: bring firewood to warm it.",
        "explainFr": "La soupe est froide : apporte du bois pour la chauffer.",
        "act": {
          "scene": "kitchen",
          "line": "Nkwan no ayɛ nwini. Fa nnyina bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Fufuo\" mean?",
        "questionFr": "Que veut dire « Fufuo » ?",
        "correctAnswer": "Fufu",
        "options": [
          "Fufu",
          "Hot",
          "Soup",
          "It is cold"
        ],
        "correctAnswerFr": "Foufou",
        "optionsFr": [
          "Foufou",
          "Chaud",
          "Soupe",
          "C'est froid"
        ],
        "explain": "\"Fufuo\" = pounded cassava and plantain.",
        "explainFr": "« Fufuo » = manioc et plantain pilés."
      },
      {
        "id": "tw-k4c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Nsuo nwini\" mean?",
        "questionFr": "Que veut dire « Nsuo nwini » ?",
        "correctAnswer": "Cold water",
        "options": [
          "Soup",
          "Cold water",
          "Hot",
          "It is hot"
        ],
        "correctAnswerFr": "Eau froide",
        "optionsFr": [
          "Soupe",
          "Eau froide",
          "Chaud",
          "C'est chaud"
        ],
        "explain": "\"Nsuo nwini\" = Cold water.",
        "explainFr": "« Nsuo nwini » = Eau froide."
      },
      {
        "id": "tw-k4c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Hyew\" mean?",
        "questionFr": "Que veut dire « Hyew » ?",
        "correctAnswer": "Hot",
        "options": [
          "Soup",
          "Hot",
          "It is cold",
          "It is hot"
        ],
        "correctAnswerFr": "Chaud",
        "optionsFr": [
          "Soupe",
          "Chaud",
          "C'est froid",
          "C'est chaud"
        ],
        "explain": "\"Hyew\" = Hot.",
        "explainFr": "« Hyew » = Chaud."
      },
      {
        "id": "tw-k4c3-q9",
        "type": "multiple-choice",
        "question": "A hot day. What do you ask for?",
        "questionFr": "Une journée chaude. Que demandes-tu ?",
        "correctAnswer": "Nsuo nwini",
        "options": [
          "Nsuo nwini",
          "Nkwan hyew",
          "Nnyina",
          "Ntoma kɛseɛ"
        ]
      },
      {
        "id": "tw-k4c3-q10",
        "type": "type-answer",
        "question": "Type \"It is cold\" in Twi",
        "questionFr": "Écris « C'est froid » en twi",
        "correctAnswer": "Ɛyɛ nwini",
        "explain": "\"Ɛyɛ nwini\" = It is cold.",
        "explainFr": "« Ɛyɛ nwini » = C'est froid."
      },
      {
        "id": "tw-k4c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Cold water\" in Twi?",
        "questionFr": "Comment dit-on « Eau froide » en twi ?",
        "correctAnswer": "Nsuo nwini",
        "options": [
          "Hyew",
          "Ɛyɛ hyew",
          "Nsuo nwini",
          "Nkwan"
        ],
        "explain": "\"Nsuo nwini\" = Cold water.",
        "explainFr": "« Nsuo nwini » = Eau froide."
      },
      {
        "id": "tw-k4c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Fufu\" in Twi?",
        "questionFr": "Comment dit-on « Foufou » en twi ?",
        "correctAnswer": "Fufuo",
        "options": [
          "Hyew",
          "Fufuo",
          "Nsuo nwini",
          "Nkwan"
        ],
        "explain": "\"Fufuo\" = pounded cassava and plantain.",
        "explainFr": "« Fufuo » = manioc et plantain pilés."
      },
      {
        "id": "tw-k4c3-q13",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa fufuo ne nkwan no bra.\"",
        "questionFr": "Fais ce que demande Ama : « Fa fufuo ne nkwan no bra. »",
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
        "explain": "Bring the fufu and soup.",
        "explainFr": "Apporte le foufou et la soupe.",
        "act": {
          "scene": "kitchen",
          "line": "Fa fufuo ne nkwan no bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Twi?",
        "questionFr": "Comment dit-on « C'est chaud » en twi ?",
        "correctAnswer": "Ɛyɛ hyew",
        "options": [
          "Hyew",
          "Ɛyɛ hyew",
          "Nkwan",
          "Ɛyɛ nwini"
        ],
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = C'est chaud."
      },
      {
        "id": "tw-k4c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hot\" in Twi?",
        "questionFr": "Comment dit-on « Chaud » en twi ?",
        "correctAnswer": "Hyew",
        "options": [
          "Ɛyɛ nwini",
          "Hyew",
          "Nsuo nwini",
          "Ɛyɛ hyew"
        ],
        "explain": "\"Hyew\" = Hot.",
        "explainFr": "« Hyew » = Chaud."
      },
      {
        "id": "tw-k4c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"It is cold\" in Twi?",
        "questionFr": "Comment dit-on « C'est froid » en twi ?",
        "correctAnswer": "Ɛyɛ nwini",
        "options": [
          "Ɛyɛ nwini",
          "Hyew",
          "Ɛyɛ hyew",
          "Nkwan"
        ],
        "explain": "\"Ɛyɛ nwini\" = It is cold.",
        "explainFr": "« Ɛyɛ nwini » = C'est froid."
      },
      {
        "id": "tw-k4c3-q17",
        "type": "type-answer",
        "question": "Say \"it is cold\".",
        "questionFr": "Dis « c'est froid ».",
        "correctAnswer": "Ɛyɛ nwini"
      },
      {
        "id": "tw-k4c3-q18",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Twi",
        "questionFr": "Écris « C'est chaud » en twi",
        "correctAnswer": "Ɛyɛ hyew",
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = C'est chaud."
      },
      {
        "id": "tw-k4c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Soup\" in Twi?",
        "questionFr": "Comment dit-on « Soupe » en twi ?",
        "correctAnswer": "Nkwan",
        "options": [
          "Ɛyɛ hyew",
          "Fufuo",
          "Ɛyɛ nwini",
          "Nkwan"
        ],
        "explain": "\"Nkwan\" = soup: the heart of an Akan meal, eaten with fufu.",
        "explainFr": "« Nkwan » = la soupe : le cœur d'un repas akan, avec le foufou."
      },
      {
        "id": "tw-k4c3-q20",
        "type": "type-answer",
        "question": "Type \"Soup\" in Twi",
        "questionFr": "Écris « Soupe » en twi",
        "correctAnswer": "Nkwan",
        "explain": "\"Nkwan\" = soup: the heart of an Akan meal, eaten with fufu.",
        "explainFr": "« Nkwan » = la soupe : le cœur d'un repas akan, avec le foufou."
      }
    ]
  },
  {
    "id": "tw-k4c-4",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ne bo yɛ den: dear, cheap, heavy, light",
    "titleFr": "Ne bo yɛ den : cher, pas cher, lourd, léger",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4c4-q1",
        "type": "multiple-choice",
        "question": "The kente is 500 cedis. Ama gasps: \"Ne bo yɛ den!\" What does she mean?",
        "questionFr": "Le kente coûte 500 cédis. Ama s'exclame : « Ne bo yɛ den ! » Que veut-elle dire ?",
        "correctAnswer": "It is expensive",
        "options": [
          "It is expensive",
          "It is cheap",
          "It is heavy",
          "It is beautiful"
        ],
        "correctAnswerFr": "C'est cher",
        "optionsFr": [
          "C'est cher",
          "Ce n'est pas cher",
          "C'est lourd",
          "C'est beau"
        ],
        "talk": {
          "who": "ada",
          "line": "Ne bo yɛ den!"
        }
      },
      {
        "id": "tw-k4c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Ne bo yɛ den\" mean?",
        "questionFr": "Que veut dire « Ne bo yɛ den » ?",
        "correctAnswer": "It is expensive",
        "options": [
          "It is expensive",
          "It is light",
          "It is cheap",
          "It is heavy"
        ],
        "correctAnswerFr": "C'est cher",
        "optionsFr": [
          "C'est cher",
          "C'est léger",
          "Ce n'est pas cher",
          "C'est lourd"
        ],
        "explain": "\"Ne bo yɛ den\" = its price is hard: expensive.",
        "explainFr": "« Ne bo yɛ den » = son prix est dur : cher."
      },
      {
        "id": "tw-k4c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Ne bo yɛ mmerɛ\" mean?",
        "questionFr": "Que veut dire « Ne bo yɛ mmerɛ » ?",
        "correctAnswer": "It is cheap",
        "options": [
          "It is heavy",
          "It is cheap",
          "It is light",
          "Lower the price a little"
        ],
        "correctAnswerFr": "Ce n'est pas cher",
        "optionsFr": [
          "C'est lourd",
          "Ce n'est pas cher",
          "C'est léger",
          "Baisse un peu le prix"
        ],
        "explain": "\"Mmerɛ\" = soft: a soft price = cheap.",
        "explainFr": "« Mmerɛ » = doux : un prix doux = pas cher."
      },
      {
        "id": "tw-k4c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Te so kakra\" mean?",
        "questionFr": "Que veut dire « Te so kakra » ?",
        "correctAnswer": "Lower the price a little",
        "options": [
          "Lower the price a little",
          "It is expensive",
          "It is light",
          "Price"
        ],
        "correctAnswerFr": "Baisse un peu le prix",
        "optionsFr": [
          "Baisse un peu le prix",
          "C'est cher",
          "C'est léger",
          "Prix"
        ],
        "explain": "\"Te so kakra\" = Lower the price a little.",
        "explainFr": "« Te so kakra » = Baisse un peu le prix."
      },
      {
        "id": "tw-k4c4-q5",
        "type": "multiple-choice",
        "question": "Ama wants a lower price. What does she say?",
        "questionFr": "Ama veut un prix plus bas. Que dit-elle ?",
        "correctAnswer": "Te so kakra",
        "options": [
          "Te so kakra",
          "Ne bo yɛ mmerɛ",
          "Ma me nsesa",
          "Ɛyɛ fɛ"
        ],
        "explain": "\"Te so kakra\" = cut it down a little: please lower the price.",
        "explainFr": "« Te so kakra » = baisse un peu."
      },
      {
        "id": "tw-k4c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Emu yɛ duru\" mean?",
        "questionFr": "Que veut dire « Emu yɛ duru » ?",
        "correctAnswer": "It is heavy",
        "options": [
          "It is expensive",
          "Price",
          "It is heavy",
          "Lower the price a little"
        ],
        "correctAnswerFr": "C'est lourd",
        "optionsFr": [
          "C'est cher",
          "Prix",
          "C'est lourd",
          "Baisse un peu le prix"
        ],
        "explain": "\"Emu yɛ duru\" = It is heavy.",
        "explainFr": "« Emu yɛ duru » = C'est lourd."
      },
      {
        "id": "tw-k4c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ hare\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ hare » ?",
        "correctAnswer": "It is light",
        "options": [
          "It is expensive",
          "Price",
          "It is cheap",
          "It is light"
        ],
        "correctAnswerFr": "C'est léger",
        "optionsFr": [
          "C'est cher",
          "Prix",
          "Ce n'est pas cher",
          "C'est léger"
        ],
        "explain": "\"Ɛyɛ hare\" = It is light.",
        "explainFr": "« Ɛyɛ hare » = C'est léger."
      },
      {
        "id": "tw-k4c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Bo\" mean?",
        "questionFr": "Que veut dire « Bo » ?",
        "correctAnswer": "Price",
        "options": [
          "It is expensive",
          "Lower the price a little",
          "Price",
          "It is light"
        ],
        "correctAnswerFr": "Prix",
        "optionsFr": [
          "C'est cher",
          "Baisse un peu le prix",
          "Prix",
          "C'est léger"
        ],
        "explain": "\"Bo\" = Price.",
        "explainFr": "« Bo » = Prix."
      },
      {
        "id": "tw-k4c4-q9",
        "type": "multiple-choice",
        "question": "Kwabena lifts the rice sack: \"Emu yɛ duru!\" How is it?",
        "questionFr": "Kwabena soulève le sac de riz : « Emu yɛ duru ! » Comment est-il ?",
        "correctAnswer": "Heavy",
        "options": [
          "Heavy",
          "Light",
          "Cheap",
          "Cold"
        ],
        "correctAnswerFr": "Lourd",
        "optionsFr": [
          "Lourd",
          "Léger",
          "Pas cher",
          "Froid"
        ]
      },
      {
        "id": "tw-k4c4-q10",
        "type": "type-answer",
        "question": "Type \"Lower the price a little\" in Twi",
        "questionFr": "Écris « Baisse un peu le prix » en twi",
        "correctAnswer": "Te so kakra",
        "explain": "\"Te so kakra\" = Lower the price a little.",
        "explainFr": "« Te so kakra » = Baisse un peu le prix."
      },
      {
        "id": "tw-k4c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Price\" in Twi?",
        "questionFr": "Comment dit-on « Prix » en twi ?",
        "correctAnswer": "Bo",
        "options": [
          "Te so kakra",
          "Ne bo yɛ den",
          "Ne bo yɛ mmerɛ",
          "Bo"
        ],
        "explain": "\"Bo\" = Price.",
        "explainFr": "« Bo » = Prix."
      },
      {
        "id": "tw-k4c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"It is light\" in Twi?",
        "questionFr": "Comment dit-on « C'est léger » en twi ?",
        "correctAnswer": "Ɛyɛ hare",
        "options": [
          "Ne bo yɛ mmerɛ",
          "Te so kakra",
          "Ne bo yɛ den",
          "Ɛyɛ hare"
        ],
        "explain": "\"Ɛyɛ hare\" = It is light.",
        "explainFr": "« Ɛyɛ hare » = C'est léger."
      },
      {
        "id": "tw-k4c4-q13",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Ne bo yɛ mmerɛ! Ma me ntoma no.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Ne bo yɛ mmerɛ! Ma me ntoma no. »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the sandals"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne les sandales"
        ],
        "explain": "A cheap price: he buys the cloth.",
        "explainFr": "Un bon prix : il achète le tissu.",
        "act": {
          "scene": "cloth",
          "line": "Ne bo yɛ mmerɛ! Ma me ntoma no.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"It is expensive\" in Twi?",
        "questionFr": "Comment dit-on « C'est cher » en twi ?",
        "correctAnswer": "Ne bo yɛ den",
        "options": [
          "Te so kakra",
          "Bo",
          "Ɛyɛ hare",
          "Ne bo yɛ den"
        ],
        "explain": "\"Ne bo yɛ den\" = its price is hard: expensive.",
        "explainFr": "« Ne bo yɛ den » = son prix est dur : cher."
      },
      {
        "id": "tw-k4c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Lower the price a little\" in Twi?",
        "questionFr": "Comment dit-on « Baisse un peu le prix » en twi ?",
        "correctAnswer": "Te so kakra",
        "options": [
          "Te so kakra",
          "Ne bo yɛ mmerɛ",
          "Ɛyɛ hare",
          "Emu yɛ duru"
        ],
        "explain": "\"Te so kakra\" = Lower the price a little.",
        "explainFr": "« Te so kakra » = Baisse un peu le prix."
      },
      {
        "id": "tw-k4c4-q16",
        "type": "type-answer",
        "question": "Type \"It is light\" in Twi",
        "questionFr": "Écris « C'est léger » en twi",
        "correctAnswer": "Ɛyɛ hare",
        "explain": "\"Ɛyɛ hare\" = It is light.",
        "explainFr": "« Ɛyɛ hare » = C'est léger."
      },
      {
        "id": "tw-k4c4-q17",
        "type": "multiple-choice",
        "question": "A feather is ... ?",
        "questionFr": "Une plume est ... ?",
        "correctAnswer": "Ɛyɛ hare",
        "options": [
          "Ɛyɛ hare",
          "Emu yɛ duru",
          "Ne bo yɛ den",
          "Ɛyɛ hyew"
        ]
      },
      {
        "id": "tw-k4c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"It is cheap\" in Twi?",
        "questionFr": "Comment dit-on « Ce n'est pas cher » en twi ?",
        "correctAnswer": "Ne bo yɛ mmerɛ",
        "options": [
          "Ne bo yɛ mmerɛ",
          "Te so kakra",
          "Emu yɛ duru",
          "Ne bo yɛ den"
        ],
        "explain": "\"Mmerɛ\" = soft: a soft price = cheap.",
        "explainFr": "« Mmerɛ » = doux : un prix doux = pas cher."
      },
      {
        "id": "tw-k4c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It is heavy\" in Twi?",
        "questionFr": "Comment dit-on « C'est lourd » en twi ?",
        "correctAnswer": "Emu yɛ duru",
        "options": [
          "Emu yɛ duru",
          "Ne bo yɛ mmerɛ",
          "Ne bo yɛ den",
          "Te so kakra"
        ],
        "explain": "\"Emu yɛ duru\" = It is heavy.",
        "explainFr": "« Emu yɛ duru » = C'est lourd."
      },
      {
        "id": "tw-k4c4-q20",
        "type": "type-answer",
        "question": "Type \"It is heavy\" in Twi",
        "questionFr": "Écris « C'est lourd » en twi",
        "correctAnswer": "Emu yɛ duru",
        "explain": "\"Emu yɛ duru\" = It is heavy.",
        "explainFr": "« Emu yɛ duru » = C'est lourd."
      }
    ]
  },
  {
    "id": "tw-k4c-5",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the describing chest",
    "titleFr": "Révision : le coffre des descriptions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4c5-q1",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Ne bo yɛ mmerɛ! Ma me ntoma no.\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Ne bo yɛ mmerɛ! Ma me ntoma no. »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the sandals"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne les sandales"
        ],
        "explain": "A cheap price: he buys the cloth.",
        "explainFr": "Un bon prix : il achète le tissu.",
        "act": {
          "scene": "cloth",
          "line": "Ne bo yɛ mmerɛ! Ma me ntoma no.",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4c5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Soup\" in Twi?",
        "questionFr": "Comment dit-on « Soupe » en twi ?",
        "correctAnswer": "Nkwan",
        "options": [
          "Ɛyɛ hyew",
          "Fufuo",
          "Ɛyɛ nwini",
          "Nkwan"
        ],
        "explain": "\"Nkwan\" = soup: the heart of an Akan meal, eaten with fufu.",
        "explainFr": "« Nkwan » = la soupe : le cœur d'un repas akan, avec le foufou."
      },
      {
        "id": "tw-k4c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Twi?",
        "questionFr": "Comment dit-on « C'est chaud » en twi ?",
        "correctAnswer": "Ɛyɛ hyew",
        "options": [
          "Hyew",
          "Ɛyɛ hyew",
          "Nkwan",
          "Ɛyɛ nwini"
        ],
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = C'est chaud."
      },
      {
        "id": "tw-k4c5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"New\" in Twi?",
        "questionFr": "Comment dit-on « Neuf » en twi ?",
        "correctAnswer": "Foforɔ",
        "options": [
          "Dada",
          "Foforɔ",
          "Hwɛ",
          "Mpaboa"
        ],
        "explain": "\"Foforɔ\" = New.",
        "explainFr": "« Foforɔ » = Neuf."
      },
      {
        "id": "tw-k4c5-q5",
        "type": "type-answer",
        "question": "Type \"Soup\" in Twi",
        "questionFr": "Écris « Soupe » en twi",
        "correctAnswer": "Nkwan",
        "explain": "\"Nkwan\" = soup: the heart of an Akan meal, eaten with fufu.",
        "explainFr": "« Nkwan » = la soupe : le cœur d'un repas akan, avec le foufou."
      },
      {
        "id": "tw-k4c5-q6",
        "type": "type-answer",
        "question": "Type \"New\" in Twi",
        "questionFr": "Écris « Neuf » en twi",
        "correctAnswer": "Foforɔ",
        "explain": "\"Foforɔ\" = New.",
        "explainFr": "« Foforɔ » = Neuf."
      },
      {
        "id": "tw-k4c5-q7",
        "type": "multiple-choice",
        "question": "What does \"Mpaboa\" mean?",
        "questionFr": "Que veut dire « Mpaboa » ?",
        "correctAnswer": "Sandals, shoes",
        "options": [
          "New",
          "It is beautiful",
          "Sandals, shoes",
          "Look"
        ],
        "correctAnswerFr": "Sandales, chaussures",
        "optionsFr": [
          "Neuf",
          "C'est beau",
          "Sandales, chaussures",
          "Regarde"
        ],
        "explain": "\"Mpaboa\" = Sandals, shoes.",
        "explainFr": "« Mpaboa » = Sandales, chaussures."
      },
      {
        "id": "tw-k4c5-q8",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Nkwan no ayɛ nwini. Fa nnyina bra.\"",
        "questionFr": "Fais ce que demande Ama : « Nkwan no ayɛ nwini. Fa nnyina bra. »",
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
        "explain": "The soup is cold: bring firewood to warm it.",
        "explainFr": "La soupe est froide : apporte du bois pour la chauffer.",
        "act": {
          "scene": "kitchen",
          "line": "Nkwan no ayɛ nwini. Fa nnyina bra.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4c5-q9",
        "type": "type-answer",
        "question": "Type \"Cloth\" in Twi",
        "questionFr": "Écris « Tissu » en twi",
        "correctAnswer": "Ntoma",
        "explain": "\"Ntoma\" = Cloth.",
        "explainFr": "« Ntoma » = Tissu."
      },
      {
        "id": "tw-k4c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Cold water\" in Twi?",
        "questionFr": "Comment dit-on « Eau froide » en twi ?",
        "correctAnswer": "Nsuo nwini",
        "options": [
          "Hyew",
          "Ɛyɛ hyew",
          "Nsuo nwini",
          "Nkwan"
        ],
        "explain": "\"Nsuo nwini\" = Cold water.",
        "explainFr": "« Nsuo nwini » = Eau froide."
      },
      {
        "id": "tw-k4c5-q11",
        "type": "multiple-choice",
        "question": "What does \"Kyɛ\" mean?",
        "questionFr": "Que veut dire « Kyɛ » ?",
        "correctAnswer": "Hat, cap",
        "options": [
          "Big",
          "Kente cloth",
          "Hat, cap",
          "Small"
        ],
        "correctAnswerFr": "Chapeau, bonnet",
        "optionsFr": [
          "Grand",
          "Tissu kente",
          "Chapeau, bonnet",
          "Petit"
        ],
        "explain": "\"Kyɛ\" = Hat, cap.",
        "explainFr": "« Kyɛ » = Chapeau, bonnet."
      },
      {
        "id": "tw-k4c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Price\" in Twi?",
        "questionFr": "Comment dit-on « Prix » en twi ?",
        "correctAnswer": "Bo",
        "options": [
          "Te so kakra",
          "Ne bo yɛ den",
          "Ne bo yɛ mmerɛ",
          "Bo"
        ],
        "explain": "\"Bo\" = Price.",
        "explainFr": "« Bo » = Prix."
      },
      {
        "id": "tw-k4c5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Lower the price a little\" in Twi?",
        "questionFr": "Comment dit-on « Baisse un peu le prix » en twi ?",
        "correctAnswer": "Te so kakra",
        "options": [
          "Te so kakra",
          "Ne bo yɛ mmerɛ",
          "Ɛyɛ hare",
          "Emu yɛ duru"
        ],
        "explain": "\"Te so kakra\" = Lower the price a little.",
        "explainFr": "« Te so kakra » = Baisse un peu le prix."
      },
      {
        "id": "tw-k4c5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"It is light\" in Twi?",
        "questionFr": "Comment dit-on « C'est léger » en twi ?",
        "correctAnswer": "Ɛyɛ hare",
        "options": [
          "Ne bo yɛ mmerɛ",
          "Te so kakra",
          "Ne bo yɛ den",
          "Ɛyɛ hare"
        ],
        "explain": "\"Ɛyɛ hare\" = It is light.",
        "explainFr": "« Ɛyɛ hare » = C'est léger."
      },
      {
        "id": "tw-k4c5-q15",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Mepɛ kyɛ ketewa no.\"",
        "questionFr": "Fais ce que demande Kwabena : « Mepɛ kyɛ ketewa no. »",
        "correctAnswer": "Give the cap",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the sandals"
        ],
        "correctAnswerFr": "Donne le bonnet",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne les sandales"
        ],
        "explain": "\"Kyɛ ketewa\" = the small cap.",
        "explainFr": "« Kyɛ ketewa » = le petit bonnet.",
        "act": {
          "scene": "cloth",
          "line": "Mepɛ kyɛ ketewa no.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4c5-q16",
        "type": "multiple-choice",
        "question": "What does \"Kɛseɛ\" mean?",
        "questionFr": "Que veut dire « Kɛseɛ » ?",
        "correctAnswer": "Big",
        "options": [
          "Big",
          "Cloth",
          "Hat, cap",
          "Small"
        ],
        "correctAnswerFr": "Grand",
        "optionsFr": [
          "Grand",
          "Tissu",
          "Chapeau, bonnet",
          "Petit"
        ],
        "explain": "\"Kɛseɛ\" = Big.",
        "explainFr": "« Kɛseɛ » = Grand."
      },
      {
        "id": "tw-k4c5-q17",
        "type": "multiple-choice",
        "question": "A feather is ... ?",
        "questionFr": "Une plume est ... ?",
        "correctAnswer": "Ɛyɛ hare",
        "options": [
          "Ɛyɛ hare",
          "Emu yɛ duru",
          "Ne bo yɛ den",
          "Ɛyɛ hyew"
        ]
      },
      {
        "id": "tw-k4c5-q18",
        "type": "multiple-choice",
        "question": "Do what Nana Owusu asks: \"Ma me duku no, ɛyɛ fɛ!\"",
        "questionFr": "Fais ce que demande Nana Owusu : « Ma me duku no, ɛyɛ fɛ! »",
        "correctAnswer": "Give the head-tie",
        "options": [
          "Give the shirt",
          "Give the cap",
          "Give the sandals",
          "Give the head-tie"
        ],
        "correctAnswerFr": "Donne le foulard",
        "optionsFr": [
          "Donne la chemise",
          "Donne le bonnet",
          "Donne les sandales",
          "Donne le foulard"
        ],
        "explain": "\"Duku\" = head-tie; \"ɛyɛ fɛ\" = it is beautiful.",
        "explainFr": "« Duku » = foulard ; « ɛyɛ fɛ » = c'est beau.",
        "act": {
          "scene": "cloth",
          "line": "Ma me duku no, ɛyɛ fɛ!",
          "npc": "elder"
        }
      },
      {
        "id": "tw-k4c5-q19",
        "type": "multiple-choice",
        "question": "What does \"Foforɔ\" mean?",
        "questionFr": "Que veut dire « Foforɔ » ?",
        "correctAnswer": "New",
        "options": [
          "It is beautiful",
          "Look",
          "Sandals, shoes",
          "New"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "C'est beau",
          "Regarde",
          "Sandales, chaussures",
          "Neuf"
        ],
        "explain": "\"Foforɔ\" = New.",
        "explainFr": "« Foforɔ » = Neuf."
      },
      {
        "id": "tw-k4c5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Kente cloth\" in Twi?",
        "questionFr": "Comment dit-on « Tissu kente » en twi ?",
        "correctAnswer": "Kente",
        "options": [
          "Atadeɛ",
          "Kyɛ",
          "Kente",
          "Ntoma"
        ],
        "explain": "\"Kente\" = the woven Asante cloth of narrow strips, from Bonwire.",
        "explainFr": "« Kente » = le tissu tissé ashanti, en bandes étroites, de Bonwire."
      }
    ]
  },
  {
    "id": "tw-k4c-6",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Shopping at the kente stall",
    "titleFr": "Les courses au stand de kente",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4c6-q1",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Ma me ntoma kɛseɛ no.\"",
        "questionFr": "Fais ce que demande Ama : « Ma me ntoma kɛseɛ no. »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne le sac"
        ],
        "explain": "The big cloth.",
        "explainFr": "Le grand tissu.",
        "act": {
          "scene": "cloth",
          "line": "Ma me ntoma kɛseɛ no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Nsuo nwini\" mean?",
        "questionFr": "Que veut dire « Nsuo nwini » ?",
        "correctAnswer": "Cold water",
        "options": [
          "Soup",
          "Cold water",
          "Hot",
          "It is hot"
        ],
        "correctAnswerFr": "Eau froide",
        "optionsFr": [
          "Soupe",
          "Eau froide",
          "Chaud",
          "C'est chaud"
        ],
        "explain": "\"Nsuo nwini\" = Cold water.",
        "explainFr": "« Nsuo nwini » = Eau froide."
      },
      {
        "id": "tw-k4c6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"It is cheap\" in Twi?",
        "questionFr": "Comment dit-on « Ce n'est pas cher » en twi ?",
        "correctAnswer": "Ne bo yɛ mmerɛ",
        "options": [
          "Ne bo yɛ mmerɛ",
          "Te so kakra",
          "Emu yɛ duru",
          "Ne bo yɛ den"
        ],
        "explain": "\"Mmerɛ\" = soft: a soft price = cheap.",
        "explainFr": "« Mmerɛ » = doux : un prix doux = pas cher."
      },
      {
        "id": "tw-k4c6-q4",
        "type": "multiple-choice",
        "question": "Ama: \"Ne bo yɛ den. Te so kakra!\" What is she doing?",
        "questionFr": "Ama : « Ne bo yɛ den. Te so kakra ! » Que fait-elle ?",
        "correctAnswer": "Bargaining",
        "options": [
          "Bargaining",
          "Singing",
          "Cooking",
          "Sleeping"
        ],
        "correctAnswerFr": "Elle marchande",
        "optionsFr": [
          "Elle marchande",
          "Elle chante",
          "Elle cuisine",
          "Elle dort"
        ]
      },
      {
        "id": "tw-k4c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Cold water\" in Twi?",
        "questionFr": "Comment dit-on « Eau froide » en twi ?",
        "correctAnswer": "Nsuo nwini",
        "options": [
          "Hyew",
          "Ɛyɛ hyew",
          "Nsuo nwini",
          "Nkwan"
        ],
        "explain": "\"Nsuo nwini\" = Cold water.",
        "explainFr": "« Nsuo nwini » = Eau froide."
      },
      {
        "id": "tw-k4c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Ne bo yɛ den\" mean?",
        "questionFr": "Que veut dire « Ne bo yɛ den » ?",
        "correctAnswer": "It is expensive",
        "options": [
          "It is expensive",
          "It is light",
          "It is cheap",
          "It is heavy"
        ],
        "correctAnswerFr": "C'est cher",
        "optionsFr": [
          "C'est cher",
          "C'est léger",
          "Ce n'est pas cher",
          "C'est lourd"
        ],
        "explain": "\"Ne bo yɛ den\" = its price is hard: expensive.",
        "explainFr": "« Ne bo yɛ den » = son prix est dur : cher."
      },
      {
        "id": "tw-k4c6-q7",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Mepɛ mpaboa foforɔ.\"",
        "questionFr": "Fais ce que demande Kwabena : « Mepɛ mpaboa foforɔ. »",
        "correctAnswer": "Give the sandals",
        "options": [
          "Give the cloth",
          "Give the sandals",
          "Give the head-tie",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne les sandales",
        "optionsFr": [
          "Donne le tissu",
          "Donne les sandales",
          "Donne le foulard",
          "Donne le sac"
        ],
        "explain": "New sandals.",
        "explainFr": "Des sandales neuves.",
        "act": {
          "scene": "cloth",
          "line": "Mepɛ mpaboa foforɔ.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4c6-q8",
        "type": "multiple-choice",
        "question": "What does \"Dada\" mean?",
        "questionFr": "Que veut dire « Dada » ?",
        "correctAnswer": "Old (things)",
        "options": [
          "Look",
          "Old (things)",
          "Head-tie",
          "It is beautiful"
        ],
        "correctAnswerFr": "Vieux (objets)",
        "optionsFr": [
          "Regarde",
          "Vieux (objets)",
          "Foulard",
          "C'est beau"
        ],
        "explain": "\"Dada\" = Old (things).",
        "explainFr": "« Dada » = Vieux (objets)."
      },
      {
        "id": "tw-k4c6-q9",
        "type": "type-answer",
        "question": "Type \"Old (things)\" in Twi",
        "questionFr": "Écris « Vieux (objets) » en twi",
        "correctAnswer": "Dada",
        "explain": "\"Dada\" = Old (things).",
        "explainFr": "« Dada » = Vieux (objets)."
      },
      {
        "id": "tw-k4c6-q10",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Gye sika no.\"",
        "questionFr": "Fais ce que demande Ama : « Gye sika no. »",
        "correctAnswer": "Take the money",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the sandals",
          "Take the money"
        ],
        "correctAnswerFr": "Prends l'argent",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne les sandales",
          "Prends l'argent"
        ],
        "explain": "Take the money.",
        "explainFr": "Prends l'argent.",
        "act": {
          "scene": "cloth",
          "line": "Gye sika no.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "tw-k4c6-q11",
        "type": "multiple-choice",
        "question": "What does \"Ntoma\" mean?",
        "questionFr": "Que veut dire « Ntoma » ?",
        "correctAnswer": "Cloth",
        "options": [
          "Hat, cap",
          "Small",
          "Cloth",
          "Shirt, dress"
        ],
        "correctAnswerFr": "Tissu",
        "optionsFr": [
          "Chapeau, bonnet",
          "Petit",
          "Tissu",
          "Chemise, robe"
        ],
        "explain": "\"Ntoma\" = Cloth.",
        "explainFr": "« Ntoma » = Tissu."
      },
      {
        "id": "tw-k4c6-q12",
        "type": "multiple-choice",
        "question": "What does \"Ketewa\" mean?",
        "questionFr": "Que veut dire « Ketewa » ?",
        "correctAnswer": "Small",
        "options": [
          "Shirt, dress",
          "Small",
          "Cloth",
          "Big"
        ],
        "correctAnswerFr": "Petit",
        "optionsFr": [
          "Chemise, robe",
          "Petit",
          "Tissu",
          "Grand"
        ],
        "explain": "\"Ketewa\" = Small.",
        "explainFr": "« Ketewa » = Petit."
      },
      {
        "id": "tw-k4c6-q13",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Fa nsuo nwini bra, ɛyɛ hyew nnɛ.\"",
        "questionFr": "Fais ce que demande Ama : « Fa nsuo nwini bra, ɛyɛ hyew nnɛ. »",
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
        "explain": "A hot day: bring cold water.",
        "explainFr": "Une journée chaude : apporte de l'eau froide.",
        "act": {
          "scene": "kitchen",
          "line": "Fa nsuo nwini bra, ɛyɛ hyew nnɛ.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Ne bo yɛ mmerɛ\" mean?",
        "questionFr": "Que veut dire « Ne bo yɛ mmerɛ » ?",
        "correctAnswer": "It is cheap",
        "options": [
          "It is heavy",
          "It is cheap",
          "It is light",
          "Lower the price a little"
        ],
        "correctAnswerFr": "Ce n'est pas cher",
        "optionsFr": [
          "C'est lourd",
          "Ce n'est pas cher",
          "C'est léger",
          "Baisse un peu le prix"
        ],
        "explain": "\"Mmerɛ\" = soft: a soft price = cheap.",
        "explainFr": "« Mmerɛ » = doux : un prix doux = pas cher."
      },
      {
        "id": "tw-k4c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Nkwan\" mean?",
        "questionFr": "Que veut dire « Nkwan » ?",
        "correctAnswer": "Soup",
        "options": [
          "Soup",
          "Fufu",
          "It is cold",
          "It is hot"
        ],
        "correctAnswerFr": "Soupe",
        "optionsFr": [
          "Soupe",
          "Foufou",
          "C'est froid",
          "C'est chaud"
        ],
        "explain": "\"Nkwan\" = soup: the heart of an Akan meal, eaten with fufu.",
        "explainFr": "« Nkwan » = la soupe : le cœur d'un repas akan, avec le foufou."
      },
      {
        "id": "tw-k4c6-q16",
        "type": "multiple-choice",
        "question": "The bag of rice \"emu yɛ duru\". Who helps Kwabena carry it?",
        "questionFr": "Le sac de riz « emu yɛ duru ». Qui aide Kwabena à le porter ?",
        "correctAnswer": "You",
        "options": [
          "You",
          "Nobody",
          "The goat",
          "The wind"
        ],
        "correctAnswerFr": "Toi",
        "optionsFr": [
          "Toi",
          "Personne",
          "La chèvre",
          "Le vent"
        ]
      },
      {
        "id": "tw-k4c6-q17",
        "type": "multiple-choice",
        "question": "What does \"Fufuo\" mean?",
        "questionFr": "Que veut dire « Fufuo » ?",
        "correctAnswer": "Fufu",
        "options": [
          "Fufu",
          "Hot",
          "Soup",
          "It is cold"
        ],
        "correctAnswerFr": "Foufou",
        "optionsFr": [
          "Foufou",
          "Chaud",
          "Soupe",
          "C'est froid"
        ],
        "explain": "\"Fufuo\" = pounded cassava and plantain.",
        "explainFr": "« Fufuo » = manioc et plantain pilés."
      },
      {
        "id": "tw-k4c6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Hat, cap\" in Twi?",
        "questionFr": "Comment dit-on « Chapeau, bonnet » en twi ?",
        "correctAnswer": "Kyɛ",
        "options": [
          "Ketewa",
          "Kente",
          "Kyɛ",
          "Kɛseɛ"
        ],
        "explain": "\"Kyɛ\" = Hat, cap.",
        "explainFr": "« Kyɛ » = Chapeau, bonnet."
      },
      {
        "id": "tw-k4c6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Price\" in Twi?",
        "questionFr": "Comment dit-on « Prix » en twi ?",
        "correctAnswer": "Bo",
        "options": [
          "Te so kakra",
          "Ne bo yɛ den",
          "Ne bo yɛ mmerɛ",
          "Bo"
        ],
        "explain": "\"Bo\" = Price.",
        "explainFr": "« Bo » = Prix."
      },
      {
        "id": "tw-k4c6-q20",
        "type": "type-answer",
        "question": "Type \"It is heavy\" in Twi",
        "questionFr": "Écris « C'est lourd » en twi",
        "correctAnswer": "Emu yɛ duru",
        "explain": "\"Emu yɛ duru\" = It is heavy.",
        "explainFr": "« Emu yɛ duru » = C'est lourd."
      }
    ]
  },
  {
    "id": "tw-k4c-7",
    "stageId": "twi-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The describing test",
    "titleFr": "L'épreuve des descriptions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "tw-k4c7-q1",
        "type": "multiple-choice",
        "question": "The describing test. A big, new, beautiful kente. Which is right?",
        "questionFr": "L'épreuve des descriptions. Un grand kente neuf et beau. Lequel est juste ?",
        "correctAnswer": "Kente kɛseɛ foforɔ, ɛyɛ fɛ",
        "options": [
          "Kente kɛseɛ foforɔ, ɛyɛ fɛ",
          "Kente ketewa dada",
          "Kente hyew",
          "Kente asa"
        ],
        "talk": {
          "who": "ada",
          "line": "Hwɛ kente yi!",
          "wave": true
        }
      },
      {
        "id": "tw-k4c7-m1",
        "type": "multiple-choice",
        "question": "\"Me mpaboa yɛ dada.\" What are her sandals like?",
        "questionFr": "« Me mpaboa yɛ dada. » Comment sont ses sandales ?",
        "correctAnswer": "Old",
        "options": [
          "Old",
          "New",
          "Big",
          "Red"
        ],
        "correctAnswerFr": "Vieilles",
        "optionsFr": [
          "Vieilles",
          "Neuves",
          "Grandes",
          "Rouges"
        ]
      },
      {
        "id": "tw-k4c7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"New\" in Twi?",
        "questionFr": "Comment dit-on « Neuf » en twi ?",
        "correctAnswer": "Foforɔ",
        "options": [
          "Dada",
          "Foforɔ",
          "Hwɛ",
          "Mpaboa"
        ],
        "explain": "\"Foforɔ\" = New.",
        "explainFr": "« Foforɔ » = Neuf."
      },
      {
        "id": "tw-k4c7-m3",
        "type": "type-answer",
        "question": "Type \"Small\" in Twi",
        "questionFr": "Écris « Petit » en twi",
        "correctAnswer": "Ketewa",
        "explain": "\"Ketewa\" = Small.",
        "explainFr": "« Ketewa » = Petit."
      },
      {
        "id": "tw-k4c7-m4",
        "type": "multiple-choice",
        "question": "Do what Ama asks: \"Ma me ntoma kɛseɛ no.\"",
        "questionFr": "Fais ce que demande Ama : « Ma me ntoma kɛseɛ no. »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne le sac"
        ],
        "explain": "The big cloth.",
        "explainFr": "Le grand tissu.",
        "act": {
          "scene": "cloth",
          "line": "Ma me ntoma kɛseɛ no.",
          "npc": "woman"
        }
      },
      {
        "id": "tw-k4c7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"It is cheap\" in Twi?",
        "questionFr": "Comment dit-on « Ce n'est pas cher » en twi ?",
        "correctAnswer": "Ne bo yɛ mmerɛ",
        "options": [
          "Ne bo yɛ mmerɛ",
          "Te so kakra",
          "Emu yɛ duru",
          "Ne bo yɛ den"
        ],
        "explain": "\"Mmerɛ\" = soft: a soft price = cheap.",
        "explainFr": "« Mmerɛ » = doux : un prix doux = pas cher."
      },
      {
        "id": "tw-k4c7-m6",
        "type": "multiple-choice",
        "question": "What does \"Te so kakra\" mean?",
        "questionFr": "Que veut dire « Te so kakra » ?",
        "correctAnswer": "Lower the price a little",
        "options": [
          "Lower the price a little",
          "It is expensive",
          "It is light",
          "Price"
        ],
        "correctAnswerFr": "Baisse un peu le prix",
        "optionsFr": [
          "Baisse un peu le prix",
          "C'est cher",
          "C'est léger",
          "Prix"
        ],
        "explain": "\"Te so kakra\" = Lower the price a little.",
        "explainFr": "« Te so kakra » = Baisse un peu le prix."
      },
      {
        "id": "tw-k4c7-m7",
        "type": "type-answer",
        "question": "Type \"It is light\" in Twi",
        "questionFr": "Écris « C'est léger » en twi",
        "correctAnswer": "Ɛyɛ hare",
        "explain": "\"Ɛyɛ hare\" = It is light.",
        "explainFr": "« Ɛyɛ hare » = C'est léger."
      },
      {
        "id": "tw-k4c7-m8",
        "type": "type-answer",
        "question": "Type \"It is cold\" in Twi",
        "questionFr": "Écris « C'est froid » en twi",
        "correctAnswer": "Ɛyɛ nwini",
        "explain": "\"Ɛyɛ nwini\" = It is cold.",
        "explainFr": "« Ɛyɛ nwini » = C'est froid."
      },
      {
        "id": "tw-k4c7-m9",
        "type": "multiple-choice",
        "question": "What does \"Ntoma\" mean?",
        "questionFr": "Que veut dire « Ntoma » ?",
        "correctAnswer": "Cloth",
        "options": [
          "Hat, cap",
          "Small",
          "Cloth",
          "Shirt, dress"
        ],
        "correctAnswerFr": "Tissu",
        "optionsFr": [
          "Chapeau, bonnet",
          "Petit",
          "Tissu",
          "Chemise, robe"
        ],
        "explain": "\"Ntoma\" = Cloth.",
        "explainFr": "« Ntoma » = Tissu."
      },
      {
        "id": "tw-k4c7-m10",
        "type": "multiple-choice",
        "question": "What does \"Nsuo nwini\" mean?",
        "questionFr": "Que veut dire « Nsuo nwini » ?",
        "correctAnswer": "Cold water",
        "options": [
          "Soup",
          "Cold water",
          "Hot",
          "It is hot"
        ],
        "correctAnswerFr": "Eau froide",
        "optionsFr": [
          "Soupe",
          "Eau froide",
          "Chaud",
          "C'est chaud"
        ],
        "explain": "\"Nsuo nwini\" = Cold water.",
        "explainFr": "« Nsuo nwini » = Eau froide."
      },
      {
        "id": "tw-k4c7-m11",
        "type": "multiple-choice",
        "question": "Do what Kwabena asks: \"Mepɛ mpaboa foforɔ.\"",
        "questionFr": "Fais ce que demande Kwabena : « Mepɛ mpaboa foforɔ. »",
        "correctAnswer": "Give the sandals",
        "options": [
          "Give the cloth",
          "Give the sandals",
          "Give the head-tie",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne les sandales",
        "optionsFr": [
          "Donne le tissu",
          "Donne les sandales",
          "Donne le foulard",
          "Donne le sac"
        ],
        "explain": "New sandals.",
        "explainFr": "Des sandales neuves.",
        "act": {
          "scene": "cloth",
          "line": "Mepɛ mpaboa foforɔ.",
          "npc": "ugo"
        }
      },
      {
        "id": "tw-k4c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Soup\" in Twi?",
        "questionFr": "Comment dit-on « Soupe » en twi ?",
        "correctAnswer": "Nkwan",
        "options": [
          "Ɛyɛ hyew",
          "Fufuo",
          "Ɛyɛ nwini",
          "Nkwan"
        ],
        "explain": "\"Nkwan\" = soup: the heart of an Akan meal, eaten with fufu.",
        "explainFr": "« Nkwan » = la soupe : le cœur d'un repas akan, avec le foufou."
      },
      {
        "id": "tw-k4c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Twi?",
        "questionFr": "Comment dit-on « C'est chaud » en twi ?",
        "correctAnswer": "Ɛyɛ hyew",
        "options": [
          "Hyew",
          "Ɛyɛ hyew",
          "Nkwan",
          "Ɛyɛ nwini"
        ],
        "explain": "\"Ɛyɛ hyew\" = It is hot.",
        "explainFr": "« Ɛyɛ hyew » = C'est chaud."
      },
      {
        "id": "tw-k4c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Old (things)\" in Twi?",
        "questionFr": "Comment dit-on « Vieux (objets) » en twi ?",
        "correctAnswer": "Dada",
        "options": [
          "Dada",
          "Duku",
          "Hwɛ",
          "Ɛyɛ fɛ"
        ],
        "explain": "\"Dada\" = Old (things).",
        "explainFr": "« Dada » = Vieux (objets)."
      },
      {
        "id": "tw-k4c7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Shirt, dress\" in Twi?",
        "questionFr": "Comment dit-on « Chemise, robe » en twi ?",
        "correctAnswer": "Atadeɛ",
        "options": [
          "Kɛseɛ",
          "Kyɛ",
          "Atadeɛ",
          "Ketewa"
        ],
        "explain": "\"Atadeɛ\" = Shirt, dress.",
        "explainFr": "« Atadeɛ » = Chemise, robe."
      },
      {
        "id": "tw-k4c7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Look\" in Twi?",
        "questionFr": "Comment dit-on « Regarde » en twi ?",
        "correctAnswer": "Hwɛ",
        "options": [
          "Mpaboa",
          "Dada",
          "Ɛyɛ fɛ",
          "Hwɛ"
        ],
        "explain": "\"Hwɛ\" = Look.",
        "explainFr": "« Hwɛ » = Regarde."
      },
      {
        "id": "tw-k4c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Hat, cap\" in Twi?",
        "questionFr": "Comment dit-on « Chapeau, bonnet » en twi ?",
        "correctAnswer": "Kyɛ",
        "options": [
          "Ketewa",
          "Kente",
          "Kyɛ",
          "Kɛseɛ"
        ],
        "explain": "\"Kyɛ\" = Hat, cap.",
        "explainFr": "« Kyɛ » = Chapeau, bonnet."
      },
      {
        "id": "tw-k4c7-m18",
        "type": "multiple-choice",
        "question": "What does \"Ɛyɛ hare\" mean?",
        "questionFr": "Que veut dire « Ɛyɛ hare » ?",
        "correctAnswer": "It is light",
        "options": [
          "It is expensive",
          "Price",
          "It is cheap",
          "It is light"
        ],
        "correctAnswerFr": "C'est léger",
        "optionsFr": [
          "C'est cher",
          "Prix",
          "Ce n'est pas cher",
          "C'est léger"
        ],
        "explain": "\"Ɛyɛ hare\" = It is light.",
        "explainFr": "« Ɛyɛ hare » = C'est léger."
      },
      {
        "id": "tw-k4c7-q20",
        "type": "multiple-choice",
        "question": "Maame Esi: \"Wonim nneɛma kyerɛ!\" What does she say?",
        "questionFr": "Maame Esi : « Wonim nneɛma kyerɛ ! » Que dit-elle ?",
        "correctAnswer": "You can describe things!",
        "options": [
          "You can describe things!",
          "You are late!",
          "Go home!",
          "Buy the cloth!"
        ],
        "correctAnswerFr": "Tu sais décrire les choses !",
        "optionsFr": [
          "Tu sais décrire les choses !",
          "Tu es en retard !",
          "Rentre !",
          "Achète le tissu !"
        ],
        "explain": "\"Nneɛma\" = things.",
        "explainFr": "« Nneɛma » = les choses.",
        "talk": {
          "who": "ada",
          "line": "Wonim nneɛma kyerɛ!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-4
  // <<< new course end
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
