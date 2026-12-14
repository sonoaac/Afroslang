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
