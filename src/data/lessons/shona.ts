import { Lesson } from '../../types';

export const shonaLessons: Lesson[] = [
  // >>> new course (art/lessons/shona_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/shona_stage1.py)
  {
    "id": "sn-lesson-1",
    "stageId": "shona-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Mhoro! Meet Tinashe and Rufaro",
    "titleFr": "Mhoro ! Rencontre Tinashe et Rufaro",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-l1-q1",
        "type": "multiple-choice",
        "question": "Tinashe waves at you across the path. What is he saying?",
        "questionFr": "Tinashe te fait signe de l'autre côté du chemin. Que dit-il ?",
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
        "explain": "\"Mhoro!\" = hello. You answer \"Mhoro!\" back.",
        "explainFr": "« Mhoro ! » = bonjour. Tu réponds « Mhoro ! »",
        "talk": {
          "who": "ugo",
          "line": "Mhoro!",
          "wave": true,
          "reply": "Mhoro!"
        }
      },
      {
        "id": "sn-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"Mhoro\" mean?",
        "questionFr": "Que veut dire « Mhoro » ?",
        "correctAnswer": "Hello",
        "options": [
          "And you?",
          "Name",
          "I am fine",
          "Hello"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Et toi ?",
          "Nom",
          "Je vais bien",
          "Bonjour"
        ],
        "explain": "\"Mhoro\" = hello to one friend. \"Mhoroi\" = hello to an elder or to a group.",
        "explainFr": "« Mhoro » = bonjour à un ami. « Mhoroi » = bonjour à un aîné ou à un groupe."
      },
      {
        "id": "sn-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"Wakadii?\" mean?",
        "questionFr": "Que veut dire « Wakadii? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "I am fine",
          "Name",
          "How are you?",
          "Thank you"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Je vais bien",
          "Nom",
          "Comment ça va ?",
          "Merci"
        ],
        "explain": "\"Wakadii?\" = how are you? to a friend your age.",
        "explainFr": "« Wakadii ? » = comment ça va ? à un ami de ton âge."
      },
      {
        "id": "sn-l1-q4",
        "type": "multiple-choice",
        "question": "Rufaro asks you something. What does she want to know?",
        "questionFr": "Rufaro te demande quelque chose. Que veut-elle savoir ?",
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
        "explain": "\"Wakadii?\" = how are you?",
        "explainFr": "« Wakadii ? » = comment vas-tu ?",
        "talk": {
          "who": "ada",
          "line": "Mhoro! Wakadii?",
          "reply": "Ndiripo!"
        }
      },
      {
        "id": "sn-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ndiripo\" mean?",
        "questionFr": "Que veut dire « Ndiripo » ?",
        "correctAnswer": "I am fine",
        "options": [
          "Hello",
          "Name",
          "What is your name?",
          "I am fine"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Bonjour",
          "Nom",
          "Comment tu t'appelles ?",
          "Je vais bien"
        ],
        "explain": "\"Ndiripo\" = I am here, I am fine: ndi- = I.",
        "explainFr": "« Ndiripo » = je suis là, je vais bien : ndi- = je."
      },
      {
        "id": "sn-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"Wakadiiwo?\" mean?",
        "questionFr": "Que veut dire « Wakadiiwo? » ?",
        "correctAnswer": "And you?",
        "options": [
          "And you?",
          "Hello",
          "Thank you",
          "What is your name?"
        ],
        "correctAnswerFr": "Et toi ?",
        "optionsFr": [
          "Et toi ?",
          "Bonjour",
          "Merci",
          "Comment tu t'appelles ?"
        ],
        "explain": "\"-wo\" = too: \"Ndiripo, wakadiiwo?\" = I am fine, and you?",
        "explainFr": "« -wo » = aussi : « Ndiripo, wakadiiwo ? » = je vais bien, et toi ?"
      },
      {
        "id": "sn-l1-q7",
        "type": "type-answer",
        "question": "Answer Rufaro: tell her you are fine.",
        "questionFr": "Réponds à Rufaro : dis-lui que tu vas bien.",
        "correctAnswer": "Ndiripo",
        "explain": "\"Ndiripo\" = I am fine. You can add \"wakadiiwo?\" = and you?",
        "explainFr": "« Ndiripo » = je vais bien. Tu peux ajouter « wakadiiwo ? » = et toi ?"
      },
      {
        "id": "sn-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"Zita\" mean?",
        "questionFr": "Que veut dire « Zita » ?",
        "correctAnswer": "Name",
        "options": [
          "How are you?",
          "I am fine",
          "Thank you",
          "Name"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Comment ça va ?",
          "Je vais bien",
          "Merci",
          "Nom"
        ],
        "explain": "\"Zita\" = Name.",
        "explainFr": "« Zita » = Nom."
      },
      {
        "id": "sn-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"Zita rako ndiani?\" mean?",
        "questionFr": "Que veut dire « Zita rako ndiani? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "What is your name?",
          "Name",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Nom",
          "Comment ça va ?",
          "Je vais bien"
        ],
        "explain": "\"Zita rako\" = your name, \"ndiani\" = is who.",
        "explainFr": "« Zita rako » = ton nom, « ndiani » = c'est qui."
      },
      {
        "id": "sn-l1-q10",
        "type": "multiple-choice",
        "question": "What does Tinashe ask you?",
        "questionFr": "Que te demande Tinashe ?",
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
          "line": "Zita rako ndiani?"
        }
      },
      {
        "id": "sn-l1-q11",
        "type": "type-answer",
        "question": "Answer Tinashe with YOUR name: \"Zita rangu ndi…\"",
        "questionFr": "Réponds à Tinashe avec TON prénom : « Zita rangu ndi… »",
        "correctAnswer": "Zita rangu ndi …",
        "explain": "Zita rangu ndi… = My name is … (zita = name, rangu = my, ndi- = is). The name joins on: Zita rangu ndiRufaro.",
        "explainFr": "Zita rangu ndi… = Je m'appelle … (zita = nom, rangu = mon, ndi- = est). Le prénom se colle : Zita rangu ndiRufaro.",
        "acceptPrefix": "Zita rangu ndi",
        "talk": {
          "who": "ugo",
          "line": "Zita rako ndiani?",
          "reply": "Mhoro, {name}!"
        }
      },
      {
        "id": "sn-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"Tatenda\" mean?",
        "questionFr": "Que veut dire « Tatenda » ?",
        "correctAnswer": "Thank you",
        "options": [
          "And you?",
          "Thank you",
          "How are you?",
          "Name"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Et toi ?",
          "Merci",
          "Comment ça va ?",
          "Nom"
        ],
        "explain": "\"Tatenda\" = thank you (we thank). \"Tatenda chaizvo\" = thank you very much.",
        "explainFr": "« Tatenda » = merci (nous remercions). « Tatenda chaizvo » = merci beaucoup."
      },
      {
        "id": "sn-l1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Shona?",
        "questionFr": "Comment dit-on « Nom » en shona ?",
        "correctAnswer": "Zita",
        "options": [
          "Wakadii?",
          "Zita rako ndiani?",
          "Mhoro",
          "Zita"
        ],
        "explain": "\"Zita\" = Name.",
        "explainFr": "« Zita » = Nom."
      },
      {
        "id": "sn-l1-q14",
        "type": "multiple-choice",
        "question": "What is Rufaro telling you?",
        "questionFr": "Que te dit Rufaro ?",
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
        "explain": "\"Zita rangu ndi Rufaro\" = my name is Rufaro. (The name means joy.)",
        "explainFr": "« Zita rangu ndi Rufaro » = je m'appelle Rufaro. (Le prénom veut dire la joie.)",
        "talk": {
          "who": "ada",
          "line": "Zita rangu ndi Rufaro."
        }
      },
      {
        "id": "sn-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Shona?",
        "questionFr": "Comment dit-on « Bonjour » en shona ?",
        "correctAnswer": "Mhoro",
        "options": [
          "Zita",
          "Mhoro",
          "Wakadiiwo?",
          "Ndiripo"
        ],
        "explain": "\"Mhoro\" = hello to one friend. \"Mhoroi\" = hello to an elder or to a group.",
        "explainFr": "« Mhoro » = bonjour à un ami. « Mhoroi » = bonjour à un aîné ou à un groupe."
      },
      {
        "id": "sn-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Shona?",
        "questionFr": "Comment dit-on « Comment ça va ? » en shona ?",
        "correctAnswer": "Wakadii?",
        "options": [
          "Zita rako ndiani?",
          "Wakadii?",
          "Mhoro",
          "Wakadiiwo?"
        ],
        "explain": "\"Wakadii?\" = how are you? to a friend your age.",
        "explainFr": "« Wakadii ? » = comment ça va ? à un ami de ton âge."
      },
      {
        "id": "sn-l1-q17",
        "type": "multiple-choice",
        "question": "In \"zita rangu\", which word means \"my\"?",
        "questionFr": "Dans « zita rangu », quel mot veut dire « mon » ?",
        "correctAnswer": "rangu",
        "options": [
          "rangu",
          "zita",
          "rako",
          "ndiani"
        ],
        "explain": "\"Rangu\" = my, \"rako\" = your. In Shona \"my\" comes AFTER the thing: zita rangu = my name (like Igbo aha m).",
        "explainFr": "« Rangu » = mon, « rako » = ton. En shona, « mon » vient APRÈS la chose : zita rangu = mon nom."
      },
      {
        "id": "sn-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Shona?",
        "questionFr": "Comment dit-on « Je vais bien » en shona ?",
        "correctAnswer": "Ndiripo",
        "options": [
          "Wakadiiwo?",
          "Ndiripo",
          "Tatenda",
          "Wakadii?"
        ],
        "explain": "\"Ndiripo\" = I am here, I am fine: ndi- = I.",
        "explainFr": "« Ndiripo » = je suis là, je vais bien : ndi- = je."
      },
      {
        "id": "sn-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"And you?\" in Shona?",
        "questionFr": "Comment dit-on « Et toi ? » en shona ?",
        "correctAnswer": "Wakadiiwo?",
        "options": [
          "Wakadii?",
          "Wakadiiwo?",
          "Mhoro",
          "Zita"
        ],
        "explain": "\"-wo\" = too: \"Ndiripo, wakadiiwo?\" = I am fine, and you?",
        "explainFr": "« -wo » = aussi : « Ndiripo, wakadiiwo ? » = je vais bien, et toi ?"
      },
      {
        "id": "sn-l1-q20",
        "type": "multiple-choice",
        "question": "Rufaro gives you an orange. What do you say?",
        "questionFr": "Rufaro te donne une orange. Que dis-tu ?",
        "correctAnswer": "Tatenda",
        "options": [
          "Tatenda",
          "Mhoro",
          "Ndiripo",
          "Wakadii"
        ],
        "talk": {
          "who": "ada",
          "line": "Tora!",
          "reply": "Tatenda!"
        }
      }
    ]
  },
  {
    "id": "sn-lesson-2",
    "stageId": "shona-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "In Rufaro's room: open, close, light",
    "titleFr": "Dans la chambre de Rufaro : ouvrir, fermer, allumer",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"Musuwo\" mean?",
        "questionFr": "Que veut dire « Musuwo » ?",
        "correctAnswer": "Door",
        "options": [
          "Lamp",
          "Please",
          "Door",
          "Light (a lamp, a fire)"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Lampe",
          "S'il te plaît",
          "Porte",
          "Allume"
        ],
        "explain": "\"Musuwo\" = Door.",
        "explainFr": "« Musuwo » = Porte."
      },
      {
        "id": "sn-l2-q2",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Ndapota, vhara musuwo\" = please, close the door.",
        "explainFr": "« Ndapota, vhara musuwo » = ferme la porte, s'il te plaît.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Ndapota, vhara musuwo."
        }
      },
      {
        "id": "sn-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"Rambi\" mean?",
        "questionFr": "Que veut dire « Rambi » ?",
        "correctAnswer": "Lamp",
        "options": [
          "Light (a lamp, a fire)",
          "Please",
          "House, room",
          "Lamp"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "Allume",
          "S'il te plaît",
          "Maison, chambre",
          "Lampe"
        ],
        "explain": "\"Rambi\" = Lamp.",
        "explainFr": "« Rambi » = Lampe."
      },
      {
        "id": "sn-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"Imba\" mean?",
        "questionFr": "Que veut dire « Imba » ?",
        "correctAnswer": "House, room",
        "options": [
          "Put out the lamp",
          "Door",
          "Open",
          "House, room"
        ],
        "correctAnswerFr": "Maison, chambre",
        "optionsFr": [
          "Éteins la lampe",
          "Porte",
          "Ouvre",
          "Maison, chambre"
        ],
        "explain": "\"Imba\" = House, room.",
        "explainFr": "« Imba » = Maison, chambre."
      },
      {
        "id": "sn-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"Vhura\" mean?",
        "questionFr": "Que veut dire « Vhura » ?",
        "correctAnswer": "Open",
        "options": [
          "Door",
          "Light (a lamp, a fire)",
          "Open",
          "Lamp"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Porte",
          "Allume",
          "Ouvre",
          "Lampe"
        ],
        "explain": "\"vh\" is a breathy v: VHU-ra.",
        "explainFr": "« vh » est un v soufflé : VHU-ra."
      },
      {
        "id": "sn-l2-q6",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Dzima rambi\" = put out the lamp.",
        "explainFr": "« Dzima rambi » = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Dzima rambi."
        }
      },
      {
        "id": "sn-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"Vhara musuwo\" mean?",
        "questionFr": "Que veut dire « Vhara musuwo » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Put out the lamp",
          "House, room",
          "Lamp",
          "Close the door"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "Éteins la lampe",
          "Maison, chambre",
          "Lampe",
          "Ferme la porte"
        ],
        "explain": "\"Vhara\" = close; \"musuwo\" = door. Vhura = open, vhara = close: one letter!",
        "explainFr": "« Vhara » = ferme ; « musuwo » = porte. Vhura = ouvre, vhara = ferme : une seule lettre !"
      },
      {
        "id": "sn-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"Batidza\" mean?",
        "questionFr": "Que veut dire « Batidza » ?",
        "correctAnswer": "Light (a lamp, a fire)",
        "options": [
          "Open",
          "Light (a lamp, a fire)",
          "Please",
          "Door"
        ],
        "correctAnswerFr": "Allume",
        "optionsFr": [
          "Ouvre",
          "Allume",
          "S'il te plaît",
          "Porte"
        ],
        "explain": "\"Batidza\" = Light (a lamp, a fire).",
        "explainFr": "« Batidza » = Allume."
      },
      {
        "id": "sn-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"Dzima rambi\" mean?",
        "questionFr": "Que veut dire « Dzima rambi » ?",
        "correctAnswer": "Put out the lamp",
        "options": [
          "Open",
          "Door",
          "Lamp",
          "Put out the lamp"
        ],
        "correctAnswerFr": "Éteins la lampe",
        "optionsFr": [
          "Ouvre",
          "Porte",
          "Lampe",
          "Éteins la lampe"
        ],
        "explain": "\"Dzima\" = put out, switch off.",
        "explainFr": "« Dzima » = éteindre."
      },
      {
        "id": "sn-l2-q10",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Vhura musuwo\" = open the door.",
        "explainFr": "« Vhura musuwo » = ouvre la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Ndapota, vhura musuwo."
        }
      },
      {
        "id": "sn-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"Ndapota\" mean?",
        "questionFr": "Que veut dire « Ndapota » ?",
        "correctAnswer": "Please",
        "options": [
          "Please",
          "House, room",
          "Lamp",
          "Light (a lamp, a fire)"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "S'il te plaît",
          "Maison, chambre",
          "Lampe",
          "Allume"
        ],
        "explain": "\"Ndapota\" = please (I beg you).",
        "explainFr": "« Ndapota » = s'il te plaît (je t'en prie)."
      },
      {
        "id": "sn-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp\" in Shona?",
        "questionFr": "Comment dit-on « Lampe » en shona ?",
        "correctAnswer": "Rambi",
        "options": [
          "Musuwo",
          "Ndapota",
          "Dzima rambi",
          "Rambi"
        ],
        "explain": "\"Rambi\" = Lamp.",
        "explainFr": "« Rambi » = Lampe."
      },
      {
        "id": "sn-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Shona?",
        "questionFr": "Comment dit-on « Ouvre » en shona ?",
        "correctAnswer": "Vhura",
        "options": [
          "Dzima rambi",
          "Rambi",
          "Musuwo",
          "Vhura"
        ],
        "explain": "\"vh\" is a breathy v: VHU-ra.",
        "explainFr": "« vh » est un v soufflé : VHU-ra."
      },
      {
        "id": "sn-l2-q14",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Batidza rambi\" = light the lamp.",
        "explainFr": "« Batidza rambi » = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Batidza rambi."
        }
      },
      {
        "id": "sn-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"House, room\" in Shona?",
        "questionFr": "Comment dit-on « Maison, chambre » en shona ?",
        "correctAnswer": "Imba",
        "options": [
          "Rambi",
          "Batidza",
          "Dzima rambi",
          "Imba"
        ],
        "explain": "\"Imba\" = House, room.",
        "explainFr": "« Imba » = Maison, chambre."
      },
      {
        "id": "sn-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Shona?",
        "questionFr": "Comment dit-on « Porte » en shona ?",
        "correctAnswer": "Musuwo",
        "options": [
          "Dzima rambi",
          "Ndapota",
          "Vhura",
          "Musuwo"
        ],
        "explain": "\"Musuwo\" = Door.",
        "explainFr": "« Musuwo » = Porte."
      },
      {
        "id": "sn-l2-q17",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "The plain command: \"Vhara musuwo!\" = close the door! \"Ndapota\" makes it polite.",
        "explainFr": "L'ordre simple : « Vhara musuwo ! » = ferme la porte ! « Ndapota » le rend poli.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Vhara musuwo."
        }
      },
      {
        "id": "sn-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Shona?",
        "questionFr": "Comment dit-on « Ferme la porte » en shona ?",
        "correctAnswer": "Vhara musuwo",
        "options": [
          "Musuwo",
          "Vhara musuwo",
          "Dzima rambi",
          "Vhura"
        ],
        "explain": "\"Vhara\" = close; \"musuwo\" = door. Vhura = open, vhara = close: one letter!",
        "explainFr": "« Vhara » = ferme ; « musuwo » = porte. Vhura = ouvre, vhara = ferme : une seule lettre !"
      },
      {
        "id": "sn-l2-q19",
        "type": "multiple-choice",
        "question": "Rufaro says \"Tatenda!\" after you help her. What do you answer?",
        "questionFr": "Rufaro dit « Tatenda ! » après ton aide. Que réponds-tu ?",
        "correctAnswer": "Hazvina basa",
        "options": [
          "Hazvina basa",
          "Mhoro",
          "Wakadii",
          "Dzima rambi"
        ],
        "explain": "\"Hazvina basa\" = it is nothing, no problem: a friendly answer to thank you.",
        "explainFr": "« Hazvina basa » = ce n'est rien, pas de problème : une réponse amicale à merci.",
        "talk": {
          "who": "ada",
          "line": "Tatenda!",
          "reply": "Hazvina basa!"
        }
      },
      {
        "id": "sn-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Light (a lamp, a fire)\" in Shona?",
        "questionFr": "Comment dit-on « Allume » en shona ?",
        "correctAnswer": "Batidza",
        "options": [
          "Batidza",
          "Rambi",
          "Ndapota",
          "Musuwo"
        ],
        "explain": "\"Batidza\" = Light (a lamp, a fire).",
        "explainFr": "« Batidza » = Allume."
      }
    ]
  },
  {
    "id": "sn-lesson-3",
    "stageId": "shona-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Zvakanaka, ndinonzwisisa: the sounds of Shona",
    "titleFr": "Zvakanaka, ndinonzwisisa : les sons du shona",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-l3-q1",
        "type": "multiple-choice",
        "question": "How is \"sv\" said, as in \"svika\" (arrive)?",
        "questionFr": "Comment se dit « sv », comme dans « svika » (arriver) ?",
        "correctAnswer": "As a whistled s",
        "options": [
          "As a whistled s",
          "As \"es\" then \"vee\"",
          "The s is silent",
          "Like \"w\""
        ],
        "correctAnswerFr": "Comme un s sifflé",
        "optionsFr": [
          "Comme un s sifflé",
          "« ès » puis « vé »",
          "Le s est muet",
          "Comme « w »"
        ],
        "explain": "sv and zv are whistled: round your lips as you hiss. zva-ka-NA-ka, SVI-ka.",
        "explainFr": "sv et zv sont sifflés : arrondis les lèvres en sifflant. zva-ka-NA-ka, SVI-ka."
      },
      {
        "id": "sn-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"Zvakanaka\" mean?",
        "questionFr": "Que veut dire « Zvakanaka » ?",
        "correctAnswer": "Good, well",
        "options": [
          "Stand up",
          "Good, well",
          "I do not understand",
          "Slowly, a little"
        ],
        "correctAnswerFr": "Bien",
        "optionsFr": [
          "Lève-toi",
          "Bien",
          "Je ne comprends pas",
          "Doucement, un peu"
        ],
        "explain": "\"zv\" is a whistled z: zva-ka-NA-ka.",
        "explainFr": "« zv » est un z sifflé : zva-ka-NA-ka."
      },
      {
        "id": "sn-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"Mvura\" mean?",
        "questionFr": "Que veut dire « Mvura » ?",
        "correctAnswer": "Water",
        "options": [
          "Stand up",
          "I understand",
          "Slowly, a little",
          "Water"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Lève-toi",
          "Je comprends",
          "Doucement, un peu",
          "Eau"
        ],
        "explain": "\"Mvura\" = Water.",
        "explainFr": "« Mvura » = Eau."
      },
      {
        "id": "sn-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"Nzara\" mean?",
        "questionFr": "Que veut dire « Nzara » ?",
        "correctAnswer": "Hunger",
        "options": [
          "Hunger",
          "Slowly, a little",
          "Say it again",
          "Stand up"
        ],
        "correctAnswerFr": "Faim",
        "optionsFr": [
          "Faim",
          "Doucement, un peu",
          "Répète",
          "Lève-toi"
        ],
        "explain": "\"nz\" is one sound at the start: n-ZA-ra.",
        "explainFr": "« nz » est un seul son : n-ZA-ra."
      },
      {
        "id": "sn-l3-q5",
        "type": "multiple-choice",
        "question": "Shona has tones. What does that mean?",
        "questionFr": "Le shona a des tons. Que veut dire cela ?",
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
        "explain": "High and low pitch matter, but everyday spelling does not mark them: listen and copy.",
        "explainFr": "La voix haute ou basse compte, mais l'écriture ne la marque pas : écoute et imite."
      },
      {
        "id": "sn-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"Simuka\" mean?",
        "questionFr": "Que veut dire « Simuka » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Slowly, a little",
          "Say it again",
          "Stand up",
          "Water"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Doucement, un peu",
          "Répète",
          "Lève-toi",
          "Eau"
        ],
        "explain": "\"Simuka\" = Stand up.",
        "explainFr": "« Simuka » = Lève-toi."
      },
      {
        "id": "sn-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndinonzwisisa\" mean?",
        "questionFr": "Que veut dire « Ndinonzwisisa » ?",
        "correctAnswer": "I understand",
        "options": [
          "Slowly, a little",
          "Say it again",
          "I understand",
          "Water"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Doucement, un peu",
          "Répète",
          "Je comprends",
          "Eau"
        ],
        "explain": "\"Ndi-no-nzwisisa\" = I understand.",
        "explainFr": "« Ndi-no-nzwisisa » = je comprends."
      },
      {
        "id": "sn-l3-q8",
        "type": "multiple-choice",
        "question": "How do you make a Shona verb negative?",
        "questionFr": "Comment rend-on un verbe shona négatif ?",
        "correctAnswer": "Put ha- at the start",
        "options": [
          "Put ha- at the start",
          "Put ha- at the end",
          "Say it louder",
          "Change nothing"
        ],
        "correctAnswerFr": "Mettre ha- au début",
        "optionsFr": [
          "Mettre ha- au début",
          "Mettre ha- à la fin",
          "Le dire plus fort",
          "Ne rien changer"
        ],
        "explain": "\"Ndinonzwisisa\" = I understand, \"Handinzwisisi\" = I do not understand.",
        "explainFr": "« Ndinonzwisisa » = je comprends, « Handinzwisisi » = je ne comprends pas."
      },
      {
        "id": "sn-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"Handinzwisisi\" mean?",
        "questionFr": "Que veut dire « Handinzwisisi » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "I do not understand",
          "Say it again",
          "Good, well",
          "Stand up"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne comprends pas",
          "Répète",
          "Bien",
          "Lève-toi"
        ],
        "explain": "\"Ha-\" at the START makes it NOT, and the end turns to -i.",
        "explainFr": "« Ha- » au DÉBUT rend la phrase négative, et la fin devient -i."
      },
      {
        "id": "sn-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"Dzokorora\" mean?",
        "questionFr": "Que veut dire « Dzokorora » ?",
        "correctAnswer": "Say it again",
        "options": [
          "Hunger",
          "Water",
          "I do not understand",
          "Say it again"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Faim",
          "Eau",
          "Je ne comprends pas",
          "Répète"
        ],
        "explain": "\"Dzokorora\" = repeat, say it again.",
        "explainFr": "« Dzokorora » = répète."
      },
      {
        "id": "sn-l3-q11",
        "type": "multiple-choice",
        "question": "In \"Ndiripo\", what does \"ndi\" at the start mean?",
        "questionFr": "Dans « Ndiripo », que veut dire « ndi » au début ?",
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
        "explain": "\"Ndi-\" = I: ndiripo = I am fine. \"Ti-\" = we: tiripo = we are fine.",
        "explainFr": "« Ndi- » = je : ndiripo = je vais bien. « Ti- » = nous : tiripo = nous allons bien."
      },
      {
        "id": "sn-l3-q12",
        "type": "multiple-choice",
        "question": "What does \"Zvishoma\" mean?",
        "questionFr": "Que veut dire « Zvishoma » ?",
        "correctAnswer": "Slowly, a little",
        "options": [
          "Slowly, a little",
          "Good, well",
          "Say it again",
          "Stand up"
        ],
        "correctAnswerFr": "Doucement, un peu",
        "optionsFr": [
          "Doucement, un peu",
          "Bien",
          "Répète",
          "Lève-toi"
        ],
        "explain": "\"Zvishoma\" = Slowly, a little.",
        "explainFr": "« Zvishoma » = Doucement, un peu."
      },
      {
        "id": "sn-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Shona?",
        "questionFr": "Comment dit-on « Je comprends » en shona ?",
        "correctAnswer": "Ndinonzwisisa",
        "options": [
          "Dzokorora",
          "Simuka",
          "Ndinonzwisisa",
          "Zvakanaka"
        ],
        "explain": "\"Ndi-no-nzwisisa\" = I understand.",
        "explainFr": "« Ndi-no-nzwisisa » = je comprends."
      },
      {
        "id": "sn-l3-q14",
        "type": "multiple-choice",
        "question": "Which word means \"stand up\"?",
        "questionFr": "Quel mot veut dire « lève-toi » ?",
        "correctAnswer": "Simuka",
        "options": [
          "Simuka",
          "Vhura",
          "Vhara",
          "Batidza"
        ]
      },
      {
        "id": "sn-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Shona?",
        "questionFr": "Comment dit-on « Lève-toi » en shona ?",
        "correctAnswer": "Simuka",
        "options": [
          "Nzara",
          "Simuka",
          "Handinzwisisi",
          "Zvishoma"
        ],
        "explain": "\"Simuka\" = Stand up.",
        "explainFr": "« Simuka » = Lève-toi."
      },
      {
        "id": "sn-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Good, well\" in Shona?",
        "questionFr": "Comment dit-on « Bien » en shona ?",
        "correctAnswer": "Zvakanaka",
        "options": [
          "Zvakanaka",
          "Nzara",
          "Zvishoma",
          "Simuka"
        ],
        "explain": "\"zv\" is a whistled z: zva-ka-NA-ka.",
        "explainFr": "« zv » est un z sifflé : zva-ka-NA-ka."
      },
      {
        "id": "sn-l3-q17",
        "type": "multiple-choice",
        "question": "Rufaro speaks too fast. What do you say?",
        "questionFr": "Rufaro parle trop vite. Que dis-tu ?",
        "correctAnswer": "Ndapota, dzokorora",
        "options": [
          "Ndapota, dzokorora",
          "Ndinonzwisisa",
          "Mhoro",
          "Tatenda"
        ],
        "explain": "\"Ndapota, dzokorora\" = please say it again. Add \"zvishoma\" = slowly.",
        "explainFr": "« Ndapota, dzokorora » = répète, s'il te plaît. Ajoute « zvishoma » = doucement.",
        "talk": {
          "who": "ada",
          "line": "Mhoro! Wakadii? Zita rako ndiani?"
        }
      },
      {
        "id": "sn-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Hunger\" in Shona?",
        "questionFr": "Comment dit-on « Faim » en shona ?",
        "correctAnswer": "Nzara",
        "options": [
          "Nzara",
          "Dzokorora",
          "Mvura",
          "Ndinonzwisisa"
        ],
        "explain": "\"nz\" is one sound at the start: n-ZA-ra.",
        "explainFr": "« nz » est un seul son : n-ZA-ra."
      },
      {
        "id": "sn-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Shona?",
        "questionFr": "Comment dit-on « Eau » en shona ?",
        "correctAnswer": "Mvura",
        "options": [
          "Simuka",
          "Mvura",
          "Zvakanaka",
          "Dzokorora"
        ],
        "explain": "\"Mvura\" = Water.",
        "explainFr": "« Mvura » = Eau."
      },
      {
        "id": "sn-l3-q20",
        "type": "multiple-choice",
        "question": "Tinashe explains, and now you understand. What do you say?",
        "questionFr": "Tinashe explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Ndinonzwisisa",
        "options": [
          "Ndinonzwisisa",
          "Handinzwisisi",
          "Dzokorora",
          "Mhoro"
        ]
      }
    ]
  },
  {
    "id": "sn-lesson-4",
    "stageId": "shona-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Musika uri kupi? Finding the way",
    "titleFr": "Musika uri kupi ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-l4-q1",
        "type": "multiple-choice",
        "question": "Tinashe is lost. What is he asking?",
        "questionFr": "Tinashe est perdu. Que demande-t-il ?",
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
        "explain": "\"Musika uri kupi?\" = where is the market? (uri = it is, kupi = where)",
        "explainFr": "« Musika uri kupi ? » = où est le marché ? (uri = il est, kupi = où)",
        "talk": {
          "who": "ugo",
          "line": "Musika uri kupi?"
        }
      },
      {
        "id": "sn-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"Musika\" mean?",
        "questionFr": "Que veut dire « Musika » ?",
        "correctAnswer": "Market",
        "options": [
          "Left",
          "Market",
          "Box, chest",
          "Go straight"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Gauche",
          "Marché",
          "Coffre",
          "Va tout droit"
        ],
        "explain": "\"Musika\" = Market.",
        "explainFr": "« Musika » = Marché."
      },
      {
        "id": "sn-l4-q3",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Enda wakananga\" = go straight: the market is ahead.",
        "explainFr": "« Enda wakananga » = va tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Enda wakananga!"
        }
      },
      {
        "id": "sn-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"Chikoro\" mean?",
        "questionFr": "Que veut dire « Chikoro » ?",
        "correctAnswer": "School",
        "options": [
          "Box, chest",
          "Right",
          "School",
          "Left"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Coffre",
          "Droite",
          "École",
          "Gauche"
        ],
        "explain": "\"Chikoro\" = School.",
        "explainFr": "« Chikoro » = École."
      },
      {
        "id": "sn-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"Kurudyi\" mean?",
        "questionFr": "Que veut dire « Kurudyi » ?",
        "correctAnswer": "Right",
        "options": [
          "School",
          "Right",
          "Box, chest",
          "Market"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "École",
          "Droite",
          "Coffre",
          "Marché"
        ],
        "explain": "\"Kurudyi\" = to the right (rudyi = the right hand).",
        "explainFr": "« Kurudyi » = à droite (rudyi = la main droite)."
      },
      {
        "id": "sn-l4-q6",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Kurudyi\" = to the right: the school.",
        "explainFr": "« Kurudyi » = à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "Enda kurudyi!"
        }
      },
      {
        "id": "sn-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"Kuruboshwe\" mean?",
        "questionFr": "Que veut dire « Kuruboshwe » ?",
        "correctAnswer": "Left",
        "options": [
          "Right",
          "School",
          "Left",
          "Chair"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Droite",
          "École",
          "Gauche",
          "Chaise"
        ],
        "explain": "\"Kuruboshwe\" = to the left.",
        "explainFr": "« Kuruboshwe » = à gauche."
      },
      {
        "id": "sn-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"Enda wakananga\" mean?",
        "questionFr": "Que veut dire « Enda wakananga » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Go straight",
          "Right",
          "Chair",
          "Market"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Va tout droit",
          "Droite",
          "Chaise",
          "Marché"
        ],
        "explain": "\"Enda\" = go, \"wakananga\" = straight on.",
        "explainFr": "« Enda » = va, « wakananga » = tout droit."
      },
      {
        "id": "sn-l4-q9",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Kuruboshwe\" = to the left: home.",
        "explainFr": "« Kuruboshwe » = à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Enda kuruboshwe!"
        }
      },
      {
        "id": "sn-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"Chigaro\" mean?",
        "questionFr": "Que veut dire « Chigaro » ?",
        "correctAnswer": "Chair",
        "options": [
          "School",
          "Left",
          "Right",
          "Chair"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "École",
          "Gauche",
          "Droite",
          "Chaise"
        ],
        "explain": "\"Chigaro\" = Chair.",
        "explainFr": "« Chigaro » = Chaise."
      },
      {
        "id": "sn-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"Bhokisi\" mean?",
        "questionFr": "Que veut dire « Bhokisi » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "Market",
          "Right",
          "School"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Coffre",
          "Marché",
          "Droite",
          "École"
        ],
        "explain": "\"Bhokisi\" = Box, chest.",
        "explainFr": "« Bhokisi » = Coffre."
      },
      {
        "id": "sn-l4-q12",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Dzoka\" = go back, return.",
        "explainFr": "« Dzoka » = fais demi-tour, reviens.",
        "place": {
          "kind": "road",
          "line": "Dzoka!"
        }
      },
      {
        "id": "sn-l4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Shona?",
        "questionFr": "Comment dit-on « Marché » en shona ?",
        "correctAnswer": "Musika",
        "options": [
          "Musika",
          "Chigaro",
          "Bhokisi",
          "Enda wakananga"
        ],
        "explain": "\"Musika\" = Market.",
        "explainFr": "« Musika » = Marché."
      },
      {
        "id": "sn-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Shona?",
        "questionFr": "Comment dit-on « Droite » en shona ?",
        "correctAnswer": "Kurudyi",
        "options": [
          "Musika",
          "Kurudyi",
          "Kuruboshwe",
          "Chigaro"
        ],
        "explain": "\"Kurudyi\" = to the right (rudyi = the right hand).",
        "explainFr": "« Kurudyi » = à droite (rudyi = la main droite)."
      },
      {
        "id": "sn-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Tinashe says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Tinashe. Touche où va le ballon.",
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
        "explain": "\"Pa-\" = on: pachigaro = on the chair. (isa = put, bhora = ball)",
        "explainFr": "« Pa- » = sur : pachigaro = sur la chaise. (isa = mets, bhora = ballon)",
        "place": {
          "kind": "ball",
          "line": "Isa bhora pachigaro!"
        }
      },
      {
        "id": "sn-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Shona?",
        "questionFr": "Comment dit-on « Gauche » en shona ?",
        "correctAnswer": "Kuruboshwe",
        "options": [
          "Kuruboshwe",
          "Chigaro",
          "Bhokisi",
          "Enda wakananga"
        ],
        "explain": "\"Kuruboshwe\" = to the left.",
        "explainFr": "« Kuruboshwe » = à gauche."
      },
      {
        "id": "sn-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Tinashe says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Tinashe. Touche où va le ballon.",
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
        "explain": "\"Pasi pe-\" = under.",
        "explainFr": "« Pasi pe- » = sous.",
        "place": {
          "kind": "ball",
          "line": "Isa bhora pasi pechigaro!"
        }
      },
      {
        "id": "sn-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Shona?",
        "questionFr": "Comment dit-on « École » en shona ?",
        "correctAnswer": "Chikoro",
        "options": [
          "Bhokisi",
          "Kurudyi",
          "Chikoro",
          "Chigaro"
        ],
        "explain": "\"Chikoro\" = School.",
        "explainFr": "« Chikoro » = École."
      },
      {
        "id": "sn-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Tinashe says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Tinashe. Touche où va le ballon.",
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
        "explain": "\"Mu-\" = in: mubhokisi = in the box.",
        "explainFr": "« Mu- » = dans : mubhokisi = dans le coffre.",
        "place": {
          "kind": "ball",
          "line": "Isa bhora mubhokisi!"
        }
      },
      {
        "id": "sn-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Tinashe says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Tinashe. Touche où va le ballon.",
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
        "explain": "\"Parutivi pe-\" = beside.",
        "explainFr": "« Parutivi pe- » = à côté de.",
        "place": {
          "kind": "ball",
          "line": "Isa bhora parutivi pechigaro!"
        }
      }
    ]
  },
  {
    "id": "sn-lesson-5",
    "stageId": "shona-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-l5-q1",
        "type": "multiple-choice",
        "question": "What does \"Zita rako ndiani?\" mean?",
        "questionFr": "Que veut dire « Zita rako ndiani? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "What is your name?",
          "Name",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Nom",
          "Comment ça va ?",
          "Je vais bien"
        ],
        "explain": "\"Zita rako\" = your name, \"ndiani\" = is who.",
        "explainFr": "« Zita rako » = ton nom, « ndiani » = c'est qui."
      },
      {
        "id": "sn-l5-q2",
        "type": "type-answer",
        "question": "Answer Rufaro: tell her you are fine.",
        "questionFr": "Réponds à Rufaro : dis-lui que tu vas bien.",
        "correctAnswer": "Ndiripo",
        "explain": "\"Ndiripo\" = I am fine. You can add \"wakadiiwo?\" = and you?",
        "explainFr": "« Ndiripo » = je vais bien. Tu peux ajouter « wakadiiwo ? » = et toi ?"
      },
      {
        "id": "sn-l5-q3",
        "type": "multiple-choice",
        "question": "What does \"Ndinonzwisisa\" mean?",
        "questionFr": "Que veut dire « Ndinonzwisisa » ?",
        "correctAnswer": "I understand",
        "options": [
          "Slowly, a little",
          "Say it again",
          "I understand",
          "Water"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Doucement, un peu",
          "Répète",
          "Je comprends",
          "Eau"
        ],
        "explain": "\"Ndi-no-nzwisisa\" = I understand.",
        "explainFr": "« Ndi-no-nzwisisa » = je comprends."
      },
      {
        "id": "sn-l5-q4",
        "type": "multiple-choice",
        "question": "What does \"Chigaro\" mean?",
        "questionFr": "Que veut dire « Chigaro » ?",
        "correctAnswer": "Chair",
        "options": [
          "School",
          "Left",
          "Right",
          "Chair"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "École",
          "Gauche",
          "Droite",
          "Chaise"
        ],
        "explain": "\"Chigaro\" = Chair.",
        "explainFr": "« Chigaro » = Chaise."
      },
      {
        "id": "sn-l5-q5",
        "type": "multiple-choice",
        "question": "What does \"Batidza\" mean?",
        "questionFr": "Que veut dire « Batidza » ?",
        "correctAnswer": "Light (a lamp, a fire)",
        "options": [
          "Open",
          "Light (a lamp, a fire)",
          "Please",
          "Door"
        ],
        "correctAnswerFr": "Allume",
        "optionsFr": [
          "Ouvre",
          "Allume",
          "S'il te plaît",
          "Porte"
        ],
        "explain": "\"Batidza\" = Light (a lamp, a fire).",
        "explainFr": "« Batidza » = Allume."
      },
      {
        "id": "sn-l5-q6",
        "type": "multiple-choice",
        "question": "What does \"Mvura\" mean?",
        "questionFr": "Que veut dire « Mvura » ?",
        "correctAnswer": "Water",
        "options": [
          "Stand up",
          "I understand",
          "Slowly, a little",
          "Water"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Lève-toi",
          "Je comprends",
          "Doucement, un peu",
          "Eau"
        ],
        "explain": "\"Mvura\" = Water.",
        "explainFr": "« Mvura » = Eau."
      },
      {
        "id": "sn-l5-q7",
        "type": "multiple-choice",
        "question": "What does \"Tatenda\" mean?",
        "questionFr": "Que veut dire « Tatenda » ?",
        "correctAnswer": "Thank you",
        "options": [
          "And you?",
          "Thank you",
          "How are you?",
          "Name"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Et toi ?",
          "Merci",
          "Comment ça va ?",
          "Nom"
        ],
        "explain": "\"Tatenda\" = thank you (we thank). \"Tatenda chaizvo\" = thank you very much.",
        "explainFr": "« Tatenda » = merci (nous remercions). « Tatenda chaizvo » = merci beaucoup."
      },
      {
        "id": "sn-l5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp\" in Shona?",
        "questionFr": "Comment dit-on « Lampe » en shona ?",
        "correctAnswer": "Rambi",
        "options": [
          "Musuwo",
          "Ndapota",
          "Dzima rambi",
          "Rambi"
        ],
        "explain": "\"Rambi\" = Lamp.",
        "explainFr": "« Rambi » = Lampe."
      },
      {
        "id": "sn-l5-q9",
        "type": "multiple-choice",
        "question": "What does \"Simuka\" mean?",
        "questionFr": "Que veut dire « Simuka » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Slowly, a little",
          "Say it again",
          "Stand up",
          "Water"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Doucement, un peu",
          "Répète",
          "Lève-toi",
          "Eau"
        ],
        "explain": "\"Simuka\" = Stand up.",
        "explainFr": "« Simuka » = Lève-toi."
      },
      {
        "id": "sn-l5-q10",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Kuruboshwe\" = to the left: home.",
        "explainFr": "« Kuruboshwe » = à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Enda kuruboshwe!"
        }
      },
      {
        "id": "sn-l5-q11",
        "type": "multiple-choice",
        "question": "What does \"Vhura\" mean?",
        "questionFr": "Que veut dire « Vhura » ?",
        "correctAnswer": "Open",
        "options": [
          "Door",
          "Light (a lamp, a fire)",
          "Open",
          "Lamp"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Porte",
          "Allume",
          "Ouvre",
          "Lampe"
        ],
        "explain": "\"vh\" is a breathy v: VHU-ra.",
        "explainFr": "« vh » est un v soufflé : VHU-ra."
      },
      {
        "id": "sn-l5-q12",
        "type": "multiple-choice",
        "question": "What does \"Wakadii?\" mean?",
        "questionFr": "Que veut dire « Wakadii? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "I am fine",
          "Name",
          "How are you?",
          "Thank you"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Je vais bien",
          "Nom",
          "Comment ça va ?",
          "Merci"
        ],
        "explain": "\"Wakadii?\" = how are you? to a friend your age.",
        "explainFr": "« Wakadii ? » = comment ça va ? à un ami de ton âge."
      },
      {
        "id": "sn-l5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Shona?",
        "questionFr": "Comment dit-on « Ferme la porte » en shona ?",
        "correctAnswer": "Vhara musuwo",
        "options": [
          "Musuwo",
          "Vhara musuwo",
          "Dzima rambi",
          "Vhura"
        ],
        "explain": "\"Vhara\" = close; \"musuwo\" = door. Vhura = open, vhara = close: one letter!",
        "explainFr": "« Vhara » = ferme ; « musuwo » = porte. Vhura = ouvre, vhara = ferme : une seule lettre !"
      },
      {
        "id": "sn-l5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Shona?",
        "questionFr": "Comment dit-on « École » en shona ?",
        "correctAnswer": "Chikoro",
        "options": [
          "Bhokisi",
          "Kurudyi",
          "Chikoro",
          "Chigaro"
        ],
        "explain": "\"Chikoro\" = School.",
        "explainFr": "« Chikoro » = École."
      },
      {
        "id": "sn-l5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Shona?",
        "questionFr": "Comment dit-on « Lève-toi » en shona ?",
        "correctAnswer": "Simuka",
        "options": [
          "Nzara",
          "Simuka",
          "Handinzwisisi",
          "Zvishoma"
        ],
        "explain": "\"Simuka\" = Stand up.",
        "explainFr": "« Simuka » = Lève-toi."
      },
      {
        "id": "sn-l5-q16",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Vhura musuwo\" = open the door.",
        "explainFr": "« Vhura musuwo » = ouvre la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Ndapota, vhura musuwo."
        }
      },
      {
        "id": "sn-l5-q17",
        "type": "multiple-choice",
        "question": "What does \"Handinzwisisi\" mean?",
        "questionFr": "Que veut dire « Handinzwisisi » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "I do not understand",
          "Say it again",
          "Good, well",
          "Stand up"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne comprends pas",
          "Répète",
          "Bien",
          "Lève-toi"
        ],
        "explain": "\"Ha-\" at the START makes it NOT, and the end turns to -i.",
        "explainFr": "« Ha- » au DÉBUT rend la phrase négative, et la fin devient -i."
      },
      {
        "id": "sn-l5-q18",
        "type": "multiple-choice",
        "question": "What does \"Enda wakananga\" mean?",
        "questionFr": "Que veut dire « Enda wakananga » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Go straight",
          "Right",
          "Chair",
          "Market"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Va tout droit",
          "Droite",
          "Chaise",
          "Marché"
        ],
        "explain": "\"Enda\" = go, \"wakananga\" = straight on.",
        "explainFr": "« Enda » = va, « wakananga » = tout droit."
      },
      {
        "id": "sn-l5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Shona?",
        "questionFr": "Comment dit-on « Droite » en shona ?",
        "correctAnswer": "Kurudyi",
        "options": [
          "Musika",
          "Kurudyi",
          "Kuruboshwe",
          "Chigaro"
        ],
        "explain": "\"Kurudyi\" = to the right (rudyi = the right hand).",
        "explainFr": "« Kurudyi » = à droite (rudyi = la main droite)."
      },
      {
        "id": "sn-l5-q20",
        "type": "multiple-choice",
        "question": "What does \"Mhoro\" mean?",
        "questionFr": "Que veut dire « Mhoro » ?",
        "correctAnswer": "Hello",
        "options": [
          "And you?",
          "Name",
          "I am fine",
          "Hello"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Et toi ?",
          "Nom",
          "Je vais bien",
          "Bonjour"
        ],
        "explain": "\"Mhoro\" = hello to one friend. \"Mhoroi\" = hello to an elder or to a group.",
        "explainFr": "« Mhoro » = bonjour à un ami. « Mhoroi » = bonjour à un aîné ou à un groupe."
      }
    ]
  },
  {
    "id": "sn-lesson-6",
    "stageId": "shona-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Mangwanani! A day in the village",
    "titleFr": "Mangwanani ! Une journée au village",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Tinashe greets you. What does he say?",
        "questionFr": "7 h du matin. Tinashe te salue. Que dit-il ?",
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
        "explain": "\"Mangwanani\" = good morning (and \"morning\"). Then you ask how they woke up.",
        "explainFr": "« Mangwanani » = bonjour le matin (et « le matin »). Puis on demande comment on s'est réveillé.",
        "talk": {
          "who": "ugo",
          "line": "Mangwanani!",
          "wave": true,
          "reply": "Mangwanani!"
        }
      },
      {
        "id": "sn-l6-q2",
        "type": "type-answer",
        "question": "Answer Rufaro: tell her you are fine.",
        "questionFr": "Réponds à Rufaro : dis-lui que tu vas bien.",
        "correctAnswer": "Ndiripo",
        "explain": "\"Ndiripo\" = I am fine. You can add \"wakadiiwo?\" = and you?",
        "explainFr": "« Ndiripo » = je vais bien. Tu peux ajouter « wakadiiwo ? » = et toi ?"
      },
      {
        "id": "sn-l6-q3",
        "type": "type-answer",
        "question": "Ask Tinashe how he woke up.",
        "questionFr": "Demande à Tinashe comment il s'est réveillé.",
        "correctAnswer": "Wamuka sei?",
        "explain": "\"Wamuka sei?\" = how did you wake up? (wa- = you, muka = wake up, sei = how)",
        "explainFr": "« Wamuka sei ? » = comment t'es-tu réveillé ?"
      },
      {
        "id": "sn-l6-q4",
        "type": "multiple-choice",
        "question": "What does \"Wakadiiwo?\" mean?",
        "questionFr": "Que veut dire « Wakadiiwo? » ?",
        "correctAnswer": "And you?",
        "options": [
          "And you?",
          "Hello",
          "Thank you",
          "What is your name?"
        ],
        "correctAnswerFr": "Et toi ?",
        "optionsFr": [
          "Et toi ?",
          "Bonjour",
          "Merci",
          "Comment tu t'appelles ?"
        ],
        "explain": "\"-wo\" = too: \"Ndiripo, wakadiiwo?\" = I am fine, and you?",
        "explainFr": "« -wo » = aussi : « Ndiripo, wakadiiwo ? » = je vais bien, et toi ?"
      },
      {
        "id": "sn-l6-q5",
        "type": "multiple-choice",
        "question": "1 pm. Rufaro is back from the market. What does she say?",
        "questionFr": "13 h. Rufaro revient du marché. Que dit-elle ?",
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
        "explain": "\"Masikati\" = good afternoon (the middle of the day).",
        "explainFr": "« Masikati » = bon après-midi (le milieu du jour).",
        "talk": {
          "who": "ada",
          "line": "Masikati!",
          "wave": true,
          "reply": "Masikati!"
        }
      },
      {
        "id": "sn-l6-q6",
        "type": "multiple-choice",
        "question": "What does \"Mhoro\" mean?",
        "questionFr": "Que veut dire « Mhoro » ?",
        "correctAnswer": "Hello",
        "options": [
          "And you?",
          "Name",
          "I am fine",
          "Hello"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Et toi ?",
          "Nom",
          "Je vais bien",
          "Bonjour"
        ],
        "explain": "\"Mhoro\" = hello to one friend. \"Mhoroi\" = hello to an elder or to a group.",
        "explainFr": "« Mhoro » = bonjour à un ami. « Mhoroi » = bonjour à un aîné ou à un groupe."
      },
      {
        "id": "sn-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Tinashe at the borehole. What do you say?",
        "questionFr": "Tu bouscules Tinashe au forage. Que dis-tu ?",
        "correctAnswer": "Ndine urombo",
        "options": [
          "Ndine urombo",
          "Tatenda",
          "Mhoro",
          "Hongu"
        ],
        "explain": "\"Ndine urombo\" = I am sorry (I have sorrow).",
        "explainFr": "« Ndine urombo » = je suis désolé."
      },
      {
        "id": "sn-l6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Shona?",
        "questionFr": "Comment dit-on « Marché » en shona ?",
        "correctAnswer": "Musika",
        "options": [
          "Musika",
          "Chigaro",
          "Bhokisi",
          "Enda wakananga"
        ],
        "explain": "\"Musika\" = Market.",
        "explainFr": "« Musika » = Marché."
      },
      {
        "id": "sn-l6-q9",
        "type": "multiple-choice",
        "question": "Rufaro is thirsty. What does she ask?",
        "questionFr": "Rufaro a soif. Que demande-t-elle ?",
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
        "explain": "\"Ndapota, ndipe mvura\": ndipe = give me, mvura = water.",
        "explainFr": "« Ndapota, ndipe mvura » : ndipe = donne-moi, mvura = eau.",
        "talk": {
          "who": "ada",
          "line": "Ndapota, ndipe mvura.",
          "reply": "Tatenda!"
        }
      },
      {
        "id": "sn-l6-q10",
        "type": "multiple-choice",
        "question": "What does \"Musika\" mean?",
        "questionFr": "Que veut dire « Musika » ?",
        "correctAnswer": "Market",
        "options": [
          "Left",
          "Market",
          "Box, chest",
          "Go straight"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Gauche",
          "Marché",
          "Coffre",
          "Va tout droit"
        ],
        "explain": "\"Musika\" = Market.",
        "explainFr": "« Musika » = Marché."
      },
      {
        "id": "sn-l6-q11",
        "type": "type-answer",
        "question": "Rufaro shares her peanuts with you. Type thank you.",
        "questionFr": "Rufaro partage ses arachides avec toi. Écris merci.",
        "correctAnswer": "Tatenda",
        "explain": "\"Tatenda\" = thank you; \"Tatenda chaizvo\" = thank you very much.",
        "explainFr": "« Tatenda » = merci ; « Tatenda chaizvo » = merci beaucoup."
      },
      {
        "id": "sn-l6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Shona?",
        "questionFr": "Comment dit-on « Nom » en shona ?",
        "correctAnswer": "Zita",
        "options": [
          "Wakadii?",
          "Zita rako ndiani?",
          "Mhoro",
          "Zita"
        ],
        "explain": "\"Zita\" = Name.",
        "explainFr": "« Zita » = Nom."
      },
      {
        "id": "sn-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Sekuru Shumba, the elder, greets you. What does he say?",
        "questionFr": "18 h. Sekuru Shumba, l'ancien, te salue. Que dit-il ?",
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
        "explain": "\"Manheru, mwana wangu\" = good evening, my child. You answer \"Manheru, Sekuru!\"",
        "explainFr": "« Manheru, mwana wangu » = bonsoir, mon enfant. Tu réponds « Manheru, Sekuru ! »",
        "talk": {
          "who": "elder",
          "line": "Manheru, mwana wangu.",
          "wave": true,
          "reply": "Manheru, Sekuru!"
        }
      },
      {
        "id": "sn-l6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Shona?",
        "questionFr": "Comment dit-on « Comment ça va ? » en shona ?",
        "correctAnswer": "Wakadii?",
        "options": [
          "Zita rako ndiani?",
          "Wakadii?",
          "Mhoro",
          "Wakadiiwo?"
        ],
        "explain": "\"Wakadii?\" = how are you? to a friend your age.",
        "explainFr": "« Wakadii ? » = comment ça va ? à un ami de ton âge."
      },
      {
        "id": "sn-l6-q15",
        "type": "multiple-choice",
        "question": "Tinashe is going to bed. What do you wish him?",
        "questionFr": "Tinashe va se coucher. Que lui souhaites-tu ?",
        "correctAnswer": "Murare zvakanaka",
        "options": [
          "Mangwanani",
          "Masikati",
          "Manheru",
          "Murare zvakanaka"
        ],
        "explain": "Mangwanani = morning, Masikati = afternoon, Manheru = evening, Murare zvakanaka = sleep well, good night.",
        "explainFr": "Mangwanani = le matin, Masikati = l'après-midi, Manheru = le soir, Murare zvakanaka = dors bien, bonne nuit."
      },
      {
        "id": "sn-l6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Shona?",
        "questionFr": "Comment dit-on « Droite » en shona ?",
        "correctAnswer": "Kurudyi",
        "options": [
          "Musika",
          "Kurudyi",
          "Kuruboshwe",
          "Chigaro"
        ],
        "explain": "\"Kurudyi\" = to the right (rudyi = the right hand).",
        "explainFr": "« Kurudyi » = à droite (rudyi = la main droite)."
      },
      {
        "id": "sn-l6-q17",
        "type": "multiple-choice",
        "question": "What does \"Wakadii?\" mean?",
        "questionFr": "Que veut dire « Wakadii? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "I am fine",
          "Name",
          "How are you?",
          "Thank you"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Je vais bien",
          "Nom",
          "Comment ça va ?",
          "Merci"
        ],
        "explain": "\"Wakadii?\" = how are you? to a friend your age.",
        "explainFr": "« Wakadii ? » = comment ça va ? à un ami de ton âge."
      },
      {
        "id": "sn-l6-q18",
        "type": "multiple-choice",
        "question": "9 pm. Rufaro goes home to sleep. What does she say?",
        "questionFr": "21 h. Rufaro rentre dormir. Que dit-elle ?",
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
        "explain": "\"Murare zvakanaka\" = sleep well, good night. You answer \"Newewo!\" = you too.",
        "explainFr": "« Murare zvakanaka » = dors bien, bonne nuit. Tu réponds « Newewo ! » = toi aussi.",
        "talk": {
          "who": "ada",
          "line": "Murare zvakanaka!",
          "wave": true,
          "reply": "Newewo!"
        }
      },
      {
        "id": "sn-l6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Shona?",
        "questionFr": "Comment dit-on « Bonjour » en shona ?",
        "correctAnswer": "Mhoro",
        "options": [
          "Zita",
          "Mhoro",
          "Wakadiiwo?",
          "Ndiripo"
        ],
        "explain": "\"Mhoro\" = hello to one friend. \"Mhoroi\" = hello to an elder or to a group.",
        "explainFr": "« Mhoro » = bonjour à un ami. « Mhoroi » = bonjour à un aîné ou à un groupe."
      },
      {
        "id": "sn-l6-q20",
        "type": "multiple-choice",
        "question": "Rufaro says \"Tichaonana mangwana.\" What does it mean?",
        "questionFr": "Rufaro dit « Tichaonana mangwana. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Tichaonana\" = we will see each other, \"mangwana\" = tomorrow.",
        "explainFr": "« Tichaonana » = nous nous verrons, « mangwana » = demain.",
        "talk": {
          "who": "ada",
          "line": "Tichaonana mangwana!",
          "wave": true,
          "reply": "Hongu!"
        }
      }
    ]
  },
  {
    "id": "sn-lesson-7",
    "stageId": "shona-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Sekuru's test",
    "titleFr": "L'épreuve de Sekuru",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-l7-q1",
        "type": "type-answer",
        "question": "The elder tests you. Tell him YOUR name: \"Zita rangu ndi…\"",
        "questionFr": "L'ancien te met à l'épreuve. Dis-lui TON prénom : « Zita rangu ndi… »",
        "correctAnswer": "Zita rangu ndi …",
        "explain": "Zita rangu ndi… = My name is …",
        "explainFr": "Zita rangu ndi… = Je m'appelle …",
        "acceptPrefix": "Zita rangu ndi",
        "talk": {
          "who": "elder",
          "line": "Mhoro, mwana wangu! Zita rako ndiani?",
          "wave": true,
          "reply": "Zvakanaka chaizvo, {name}!"
        }
      },
      {
        "id": "sn-l7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Hunger\" in Shona?",
        "questionFr": "Comment dit-on « Faim » en shona ?",
        "correctAnswer": "Nzara",
        "options": [
          "Nzara",
          "Dzokorora",
          "Mvura",
          "Ndinonzwisisa"
        ],
        "explain": "\"nz\" is one sound at the start: n-ZA-ra.",
        "explainFr": "« nz » est un seul son : n-ZA-ra."
      },
      {
        "id": "sn-l7-m2",
        "type": "type-answer",
        "question": "Answer Rufaro: tell her you are fine.",
        "questionFr": "Réponds à Rufaro : dis-lui que tu vas bien.",
        "correctAnswer": "Ndiripo",
        "explain": "\"Ndiripo\" = I am fine. You can add \"wakadiiwo?\" = and you?",
        "explainFr": "« Ndiripo » = je vais bien. Tu peux ajouter « wakadiiwo ? » = et toi ?"
      },
      {
        "id": "sn-l7-m3",
        "type": "multiple-choice",
        "question": "What does \"Chikoro\" mean?",
        "questionFr": "Que veut dire « Chikoro » ?",
        "correctAnswer": "School",
        "options": [
          "Box, chest",
          "Right",
          "School",
          "Left"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Coffre",
          "Droite",
          "École",
          "Gauche"
        ],
        "explain": "\"Chikoro\" = School.",
        "explainFr": "« Chikoro » = École."
      },
      {
        "id": "sn-l7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Shona?",
        "questionFr": "Comment dit-on « Gauche » en shona ?",
        "correctAnswer": "Kuruboshwe",
        "options": [
          "Kuruboshwe",
          "Chigaro",
          "Bhokisi",
          "Enda wakananga"
        ],
        "explain": "\"Kuruboshwe\" = to the left.",
        "explainFr": "« Kuruboshwe » = à gauche."
      },
      {
        "id": "sn-l7-m5",
        "type": "multiple-choice",
        "question": "Shona has tones. What does that mean?",
        "questionFr": "Le shona a des tons. Que veut dire cela ?",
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
        "explain": "High and low pitch matter, but everyday spelling does not mark them: listen and copy.",
        "explainFr": "La voix haute ou basse compte, mais l'écriture ne la marque pas : écoute et imite."
      },
      {
        "id": "sn-l7-m6",
        "type": "multiple-choice",
        "question": "What does \"Wakadii?\" mean?",
        "questionFr": "Que veut dire « Wakadii? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "I am fine",
          "Name",
          "How are you?",
          "Thank you"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Je vais bien",
          "Nom",
          "Comment ça va ?",
          "Merci"
        ],
        "explain": "\"Wakadii?\" = how are you? to a friend your age.",
        "explainFr": "« Wakadii ? » = comment ça va ? à un ami de ton âge."
      },
      {
        "id": "sn-l7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Shona?",
        "questionFr": "Comment dit-on « École » en shona ?",
        "correctAnswer": "Chikoro",
        "options": [
          "Bhokisi",
          "Kurudyi",
          "Chikoro",
          "Chigaro"
        ],
        "explain": "\"Chikoro\" = School.",
        "explainFr": "« Chikoro » = École."
      },
      {
        "id": "sn-l7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Shona?",
        "questionFr": "Comment dit-on « Droite » en shona ?",
        "correctAnswer": "Kurudyi",
        "options": [
          "Musika",
          "Kurudyi",
          "Kuruboshwe",
          "Chigaro"
        ],
        "explain": "\"Kurudyi\" = to the right (rudyi = the right hand).",
        "explainFr": "« Kurudyi » = à droite (rudyi = la main droite)."
      },
      {
        "id": "sn-l7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Shona?",
        "questionFr": "Comment dit-on « Marché » en shona ?",
        "correctAnswer": "Musika",
        "options": [
          "Musika",
          "Chigaro",
          "Bhokisi",
          "Enda wakananga"
        ],
        "explain": "\"Musika\" = Market.",
        "explainFr": "« Musika » = Marché."
      },
      {
        "id": "sn-l7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Shona?",
        "questionFr": "Comment dit-on « Porte » en shona ?",
        "correctAnswer": "Musuwo",
        "options": [
          "Dzima rambi",
          "Ndapota",
          "Vhura",
          "Musuwo"
        ],
        "explain": "\"Musuwo\" = Door.",
        "explainFr": "« Musuwo » = Porte."
      },
      {
        "id": "sn-l7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Shona?",
        "questionFr": "Comment dit-on « Comment ça va ? » en shona ?",
        "correctAnswer": "Wakadii?",
        "options": [
          "Zita rako ndiani?",
          "Wakadii?",
          "Mhoro",
          "Wakadiiwo?"
        ],
        "explain": "\"Wakadii?\" = how are you? to a friend your age.",
        "explainFr": "« Wakadii ? » = comment ça va ? à un ami de ton âge."
      },
      {
        "id": "sn-l7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Shona?",
        "questionFr": "Comment dit-on « Ouvre » en shona ?",
        "correctAnswer": "Vhura",
        "options": [
          "Dzima rambi",
          "Rambi",
          "Musuwo",
          "Vhura"
        ],
        "explain": "\"vh\" is a breathy v: VHU-ra.",
        "explainFr": "« vh » est un v soufflé : VHU-ra."
      },
      {
        "id": "sn-l7-m13",
        "type": "multiple-choice",
        "question": "What does \"Vhura\" mean?",
        "questionFr": "Que veut dire « Vhura » ?",
        "correctAnswer": "Open",
        "options": [
          "Door",
          "Light (a lamp, a fire)",
          "Open",
          "Lamp"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Porte",
          "Allume",
          "Ouvre",
          "Lampe"
        ],
        "explain": "\"vh\" is a breathy v: VHU-ra.",
        "explainFr": "« vh » est un v soufflé : VHU-ra."
      },
      {
        "id": "sn-l7-m14",
        "type": "multiple-choice",
        "question": "What does \"Ndapota\" mean?",
        "questionFr": "Que veut dire « Ndapota » ?",
        "correctAnswer": "Please",
        "options": [
          "Please",
          "House, room",
          "Lamp",
          "Light (a lamp, a fire)"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "S'il te plaît",
          "Maison, chambre",
          "Lampe",
          "Allume"
        ],
        "explain": "\"Ndapota\" = please (I beg you).",
        "explainFr": "« Ndapota » = s'il te plaît (je t'en prie)."
      },
      {
        "id": "sn-l7-m15",
        "type": "multiple-choice",
        "question": "What does \"Handinzwisisi\" mean?",
        "questionFr": "Que veut dire « Handinzwisisi » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "I do not understand",
          "Say it again",
          "Good, well",
          "Stand up"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne comprends pas",
          "Répète",
          "Bien",
          "Lève-toi"
        ],
        "explain": "\"Ha-\" at the START makes it NOT, and the end turns to -i.",
        "explainFr": "« Ha- » au DÉBUT rend la phrase négative, et la fin devient -i."
      },
      {
        "id": "sn-l7-m16",
        "type": "multiple-choice",
        "question": "Which word means \"stand up\"?",
        "questionFr": "Quel mot veut dire « lève-toi » ?",
        "correctAnswer": "Simuka",
        "options": [
          "Simuka",
          "Vhura",
          "Vhara",
          "Batidza"
        ]
      },
      {
        "id": "sn-l7-m17",
        "type": "multiple-choice",
        "question": "You bump into Tinashe at the borehole. What do you say?",
        "questionFr": "Tu bouscules Tinashe au forage. Que dis-tu ?",
        "correctAnswer": "Ndine urombo",
        "options": [
          "Ndine urombo",
          "Tatenda",
          "Mhoro",
          "Hongu"
        ],
        "explain": "\"Ndine urombo\" = I am sorry (I have sorrow).",
        "explainFr": "« Ndine urombo » = je suis désolé."
      },
      {
        "id": "sn-l7-m18",
        "type": "multiple-choice",
        "question": "What does \"Mhoro\" mean?",
        "questionFr": "Que veut dire « Mhoro » ?",
        "correctAnswer": "Hello",
        "options": [
          "And you?",
          "Name",
          "I am fine",
          "Hello"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Et toi ?",
          "Nom",
          "Je vais bien",
          "Bonjour"
        ],
        "explain": "\"Mhoro\" = hello to one friend. \"Mhoroi\" = hello to an elder or to a group.",
        "explainFr": "« Mhoro » = bonjour à un ami. « Mhoroi » = bonjour à un aîné ou à un groupe."
      },
      {
        "id": "sn-l7-q20",
        "type": "multiple-choice",
        "question": "The elder is happy with you. What does \"Waita zvakanaka\" mean?",
        "questionFr": "L'ancien est content. Que veut dire « Waita zvakanaka » ?",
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
        "explain": "\"Waita zvakanaka\" = you have done well (wa- = you, ita = do). Now you are a child of the village: Mwana wemusha!",
        "explainFr": "« Waita zvakanaka » = tu as bien fait. Te voilà enfant du village : Mwana wemusha !",
        "talk": {
          "who": "elder",
          "line": "Waita zvakanaka, mwana wangu!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "sn-s1b-1",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Mangwanani: the morning",
    "titleFr": "Mangwanani : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn in the village. Tinashe comes out of his hut. What does he ask after Mangwanani?",
        "questionFr": "L'aube au village. Tinashe sort de sa case. Que demande-t-il après Mangwanani ?",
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
          "line": "Mangwanani! Wamuka sei?",
          "wave": true,
          "reply": "Ndamuka zvakanaka!"
        }
      },
      {
        "id": "sn-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Mangwanani\" mean?",
        "questionFr": "Que veut dire « Mangwanani » ?",
        "correctAnswer": "Morning, good morning",
        "options": [
          "Yes",
          "Very good",
          "No",
          "Morning, good morning"
        ],
        "correctAnswerFr": "Le matin, bonjour",
        "optionsFr": [
          "Oui",
          "Très bien",
          "Non",
          "Le matin, bonjour"
        ],
        "explain": "\"Mangwanani\" = Morning, good morning.",
        "explainFr": "« Mangwanani » = Le matin, bonjour."
      },
      {
        "id": "sn-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Wamuka sei?\" mean?",
        "questionFr": "Que veut dire « Wamuka sei? » ?",
        "correctAnswer": "How did you wake up?",
        "options": [
          "How did you wake up?",
          "I woke up well",
          "Yes",
          "Morning, good morning"
        ],
        "correctAnswerFr": "Comment t'es-tu réveillé ?",
        "optionsFr": [
          "Comment t'es-tu réveillé ?",
          "Je me suis bien réveillé",
          "Oui",
          "Le matin, bonjour"
        ],
        "explain": "\"Wa-muka\" = you woke up, \"sei\" = how: a morning greeting.",
        "explainFr": "« Wa-muka » = tu t'es réveillé, « sei » = comment : une salutation du matin."
      },
      {
        "id": "sn-s1b1-q4",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Zuva rabuda\" = the sun is out. Dzima rambi = put out the lamp.",
        "explainFr": "« Zuva rabuda » = le soleil est levé. Dzima rambi = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Zuva rabuda. Dzima rambi."
        }
      },
      {
        "id": "sn-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ndamuka zvakanaka\" mean?",
        "questionFr": "Que veut dire « Ndamuka zvakanaka » ?",
        "correctAnswer": "I woke up well",
        "options": [
          "No",
          "Very good",
          "I woke up well",
          "Morning, good morning"
        ],
        "correctAnswerFr": "Je me suis bien réveillé",
        "optionsFr": [
          "Non",
          "Très bien",
          "Je me suis bien réveillé",
          "Le matin, bonjour"
        ],
        "explain": "\"Ndamuka zvakanaka\" = I woke up well.",
        "explainFr": "« Ndamuka zvakanaka » = Je me suis bien réveillé."
      },
      {
        "id": "sn-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Zvakanaka chaizvo\" mean?",
        "questionFr": "Que veut dire « Zvakanaka chaizvo » ?",
        "correctAnswer": "Very good",
        "options": [
          "No",
          "Morning, good morning",
          "Yes",
          "Very good"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Non",
          "Le matin, bonjour",
          "Oui",
          "Très bien"
        ],
        "explain": "\"Chaizvo\" = really, very.",
        "explainFr": "« Chaizvo » = vraiment, très."
      },
      {
        "id": "sn-s1b1-q7",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Ndapota, vhura musuwo."
        }
      },
      {
        "id": "sn-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Kwete\" mean?",
        "questionFr": "Que veut dire « Kwete » ?",
        "correctAnswer": "No",
        "options": [
          "I woke up well",
          "No",
          "Yes",
          "Morning, good morning"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Je me suis bien réveillé",
          "Non",
          "Oui",
          "Le matin, bonjour"
        ],
        "explain": "\"Kwete\" = No.",
        "explainFr": "« Kwete » = Non."
      },
      {
        "id": "sn-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Hongu\" mean?",
        "questionFr": "Que veut dire « Hongu » ?",
        "correctAnswer": "Yes",
        "options": [
          "Yes",
          "Very good",
          "I woke up well",
          "How did you wake up?"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Oui",
          "Très bien",
          "Je me suis bien réveillé",
          "Comment t'es-tu réveillé ?"
        ],
        "explain": "\"Hongu\" = Yes.",
        "explainFr": "« Hongu » = Oui."
      },
      {
        "id": "sn-s1b1-q10",
        "type": "multiple-choice",
        "question": "You did NOT wake up well. What can you answer?",
        "questionFr": "Tu ne t'es PAS bien réveillé. Que peux-tu répondre ?",
        "correctAnswer": "Kwete, handina kumuka zvakanaka",
        "options": [
          "Kwete, handina kumuka zvakanaka",
          "Hongu, ndamuka zvakanaka",
          "Tatenda",
          "Murare zvakanaka"
        ],
        "explain": "\"Kwete\" = no, and \"handina ku-\" = I did not: handina kumuka zvakanaka = I did not wake up well.",
        "explainFr": "« Kwete » = non, et « handina ku- » = je n'ai pas : handina kumuka zvakanaka = je ne me suis pas bien réveillé."
      },
      {
        "id": "sn-s1b1-q11",
        "type": "type-answer",
        "question": "Type \"Morning, good morning\" in Shona",
        "questionFr": "Écris « Le matin, bonjour » en shona",
        "correctAnswer": "Mangwanani",
        "explain": "\"Mangwanani\" = Morning, good morning.",
        "explainFr": "« Mangwanani » = Le matin, bonjour."
      },
      {
        "id": "sn-s1b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I woke up well\" in Shona?",
        "questionFr": "Comment dit-on « Je me suis bien réveillé » en shona ?",
        "correctAnswer": "Ndamuka zvakanaka",
        "options": [
          "Ndamuka zvakanaka",
          "Mangwanani",
          "Zvakanaka chaizvo",
          "Wamuka sei?"
        ],
        "explain": "\"Ndamuka zvakanaka\" = I woke up well.",
        "explainFr": "« Ndamuka zvakanaka » = Je me suis bien réveillé."
      },
      {
        "id": "sn-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Mangwanani, mwana wangu. Gara pasi.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Mangwanani, mwana wangu. Gara pasi. »",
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
        "explain": "The elder greets you and says \"Gara pasi\" = sit down.",
        "explainFr": "L'ancien te salue et dit « Gara pasi » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Mangwanani, mwana wangu. Gara pasi.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1b1-q14",
        "type": "type-answer",
        "question": "Type \"How did you wake up?\" in Shona",
        "questionFr": "Écris « Comment t'es-tu réveillé ? » en shona",
        "correctAnswer": "Wamuka sei",
        "explain": "\"Wa-muka\" = you woke up, \"sei\" = how: a morning greeting.",
        "explainFr": "« Wa-muka » = tu t'es réveillé, « sei » = comment : une salutation du matin."
      },
      {
        "id": "sn-s1b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Shona?",
        "questionFr": "Comment dit-on « Très bien » en shona ?",
        "correctAnswer": "Zvakanaka chaizvo",
        "options": [
          "Zvakanaka chaizvo",
          "Ndamuka zvakanaka",
          "Mangwanani",
          "Hongu"
        ],
        "explain": "\"Chaizvo\" = really, very.",
        "explainFr": "« Chaizvo » = vraiment, très."
      },
      {
        "id": "sn-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the elder: very good.",
        "questionFr": "Réponds à l'ancien : très bien.",
        "correctAnswer": "Zvakanaka chaizvo",
        "talk": {
          "who": "elder",
          "line": "Uri sei nhasi?",
          "reply": "Zvakanaka!"
        }
      },
      {
        "id": "sn-s1b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"How did you wake up?\" in Shona?",
        "questionFr": "Comment dit-on « Comment t'es-tu réveillé ? » en shona ?",
        "correctAnswer": "Wamuka sei?",
        "options": [
          "Wamuka sei?",
          "Zvakanaka chaizvo",
          "Kwete",
          "Mangwanani"
        ],
        "explain": "\"Wa-muka\" = you woke up, \"sei\" = how: a morning greeting.",
        "explainFr": "« Wa-muka » = tu t'es réveillé, « sei » = comment : une salutation du matin."
      },
      {
        "id": "sn-s1b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Morning, good morning\" in Shona?",
        "questionFr": "Comment dit-on « Le matin, bonjour » en shona ?",
        "correctAnswer": "Mangwanani",
        "options": [
          "Mangwanani",
          "Hongu",
          "Ndamuka zvakanaka",
          "Wamuka sei?"
        ],
        "explain": "\"Mangwanani\" = Morning, good morning.",
        "explainFr": "« Mangwanani » = Le matin, bonjour."
      },
      {
        "id": "sn-s1b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Shona?",
        "questionFr": "Comment dit-on « Oui » en shona ?",
        "correctAnswer": "Hongu",
        "options": [
          "Ndamuka zvakanaka",
          "Hongu",
          "Kwete",
          "Mangwanani"
        ],
        "explain": "\"Hongu\" = Yes.",
        "explainFr": "« Hongu » = Oui."
      },
      {
        "id": "sn-s1b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Shona?",
        "questionFr": "Comment dit-on « Non » en shona ?",
        "correctAnswer": "Kwete",
        "options": [
          "Kwete",
          "Mangwanani",
          "Wamuka sei?",
          "Hongu"
        ],
        "explain": "\"Kwete\" = No.",
        "explainFr": "« Kwete » = Non."
      }
    ]
  },
  {
    "id": "sn-s1b-2",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Masikati: the afternoon",
    "titleFr": "Masikati : l'après-midi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1b2-q1",
        "type": "multiple-choice",
        "question": "Midday heat. Rufaro comes in from the sun. What does she say?",
        "questionFr": "La chaleur de midi. Rufaro rentre du soleil. Que dit-elle ?",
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
          "line": "Masikati! Kuri kupisa!",
          "wave": true,
          "reply": "Masikati!"
        }
      },
      {
        "id": "sn-s1b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Masikati\" mean?",
        "questionFr": "Que veut dire « Masikati » ?",
        "correctAnswer": "Afternoon, good afternoon",
        "options": [
          "Afternoon, good afternoon",
          "Rest",
          "Bring water",
          "Come here"
        ],
        "correctAnswerFr": "L'après-midi, bon après-midi",
        "optionsFr": [
          "L'après-midi, bon après-midi",
          "Repose-toi",
          "Apporte de l'eau",
          "Viens ici"
        ],
        "explain": "\"Masikati\" = the middle of the day: good afternoon.",
        "explainFr": "« Masikati » = le milieu du jour : bon après-midi."
      },
      {
        "id": "sn-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Maswera sei?\" mean?",
        "questionFr": "Que veut dire « Maswera sei? » ?",
        "correctAnswer": "How was your day?",
        "options": [
          "How was your day?",
          "Afternoon, good afternoon",
          "Come here",
          "It is hot"
        ],
        "correctAnswerFr": "Comment s'est passée ta journée ?",
        "optionsFr": [
          "Comment s'est passée ta journée ?",
          "L'après-midi, bon après-midi",
          "Viens ici",
          "Il fait chaud"
        ],
        "explain": "\"Maswera sei?\" = how have you spent the day? An afternoon greeting.",
        "explainFr": "« Maswera sei ? » = comment as-tu passé la journée ? Une salutation de l'après-midi."
      },
      {
        "id": "sn-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Kuri kupisa\" mean?",
        "questionFr": "Que veut dire « Kuri kupisa » ?",
        "correctAnswer": "It is hot",
        "options": [
          "Come here",
          "Rest",
          "How was your day?",
          "It is hot"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Viens ici",
          "Repose-toi",
          "Comment s'est passée ta journée ?",
          "Il fait chaud"
        ],
        "explain": "\"Kupisa\" = to be hot.",
        "explainFr": "« Kupisa » = être chaud."
      },
      {
        "id": "sn-s1b2-q5",
        "type": "multiple-choice",
        "question": "Sekuru is in the shade. Tinashe says \"Sekuru, zororai.\" What does it mean?",
        "questionFr": "Sekuru est à l'ombre. Tinashe dit « Sekuru, zororai. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Zororai\" = rest (polite); \"Sekuru\" = grandfather, the respectful word for an old man.",
        "explainFr": "« Zororai » = reposez-vous ; « Sekuru » = grand-père."
      },
      {
        "id": "sn-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Huya pano\" mean?",
        "questionFr": "Que veut dire « Huya pano » ?",
        "correctAnswer": "Come here",
        "options": [
          "It is hot",
          "Come here",
          "Afternoon, good afternoon",
          "How was your day?"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Il fait chaud",
          "Viens ici",
          "L'après-midi, bon après-midi",
          "Comment s'est passée ta journée ?"
        ],
        "explain": "\"Huya\" = come, \"pano\" = here.",
        "explainFr": "« Huya » = viens, « pano » = ici."
      },
      {
        "id": "sn-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Huya nemvura\" mean?",
        "questionFr": "Que veut dire « Huya nemvura » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Bring water",
          "Rest",
          "Afternoon, good afternoon",
          "How was your day?"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Apporte de l'eau",
          "Repose-toi",
          "L'après-midi, bon après-midi",
          "Comment s'est passée ta journée ?"
        ],
        "explain": "\"Huya ne-\" = come with: bring.",
        "explainFr": "« Huya ne- » = viens avec : apporte."
      },
      {
        "id": "sn-s1b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Zorora\" mean?",
        "questionFr": "Que veut dire « Zorora » ?",
        "correctAnswer": "Rest",
        "options": [
          "Afternoon, good afternoon",
          "Bring water",
          "How was your day?",
          "Rest"
        ],
        "correctAnswerFr": "Repose-toi",
        "optionsFr": [
          "L'après-midi, bon après-midi",
          "Apporte de l'eau",
          "Comment s'est passée ta journée ?",
          "Repose-toi"
        ],
        "explain": "\"Zorora\" = rest; \"zororai\" = rest (polite, to an elder).",
        "explainFr": "« Zorora » = repose-toi ; « zororai » = reposez-vous (poli)."
      },
      {
        "id": "sn-s1b2-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Afternoon, good afternoon\" in Shona?",
        "questionFr": "Comment dit-on « L'après-midi, bon après-midi » en shona ?",
        "correctAnswer": "Masikati",
        "options": [
          "Masikati",
          "Huya nemvura",
          "Huya pano",
          "Kuri kupisa"
        ],
        "explain": "\"Masikati\" = the middle of the day: good afternoon.",
        "explainFr": "« Masikati » = le milieu du jour : bon après-midi."
      },
      {
        "id": "sn-s1b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"How was your day?\" in Shona?",
        "questionFr": "Comment dit-on « Comment s'est passée ta journée ? » en shona ?",
        "correctAnswer": "Maswera sei?",
        "options": [
          "Maswera sei?",
          "Huya nemvura",
          "Kuri kupisa",
          "Masikati"
        ],
        "explain": "\"Maswera sei?\" = how have you spent the day? An afternoon greeting.",
        "explainFr": "« Maswera sei ? » = comment as-tu passé la journée ? Une salutation de l'après-midi."
      },
      {
        "id": "sn-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Huya pano!\"",
        "questionFr": "Fais ce que dit Rufaro : « Huya pano! »",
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
        "explain": "\"Huya pano\" = come here.",
        "explainFr": "« Huya pano » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Huya pano!",
          "npc": "woman"
        }
      },
      {
        "id": "sn-s1b2-q12",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Shona",
        "questionFr": "Écris « Il fait chaud » en shona",
        "correctAnswer": "Kuri kupisa",
        "explain": "\"Kupisa\" = to be hot.",
        "explainFr": "« Kupisa » = être chaud."
      },
      {
        "id": "sn-s1b2-q13",
        "type": "type-answer",
        "question": "Type \"Afternoon, good afternoon\" in Shona",
        "questionFr": "Écris « L'après-midi, bon après-midi » en shona",
        "correctAnswer": "Masikati",
        "explain": "\"Masikati\" = the middle of the day: good afternoon.",
        "explainFr": "« Masikati » = le milieu du jour : bon après-midi."
      },
      {
        "id": "sn-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Ndapota, huya nemvura.\"",
        "questionFr": "Fais ce que dit Rufaro : « Ndapota, huya nemvura. »",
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
        "explain": "\"Huya nemvura\" = bring water.",
        "explainFr": "« Huya nemvura » = apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Ndapota, huya nemvura.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-s1b2-q15",
        "type": "type-answer",
        "question": "Type \"How was your day?\" in Shona",
        "questionFr": "Écris « Comment s'est passée ta journée ? » en shona",
        "correctAnswer": "Maswera sei",
        "explain": "\"Maswera sei?\" = how have you spent the day? An afternoon greeting.",
        "explainFr": "« Maswera sei ? » = comment as-tu passé la journée ? Une salutation de l'après-midi."
      },
      {
        "id": "sn-s1b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Shona?",
        "questionFr": "Comment dit-on « Viens ici » en shona ?",
        "correctAnswer": "Huya pano",
        "options": [
          "Zorora",
          "Maswera sei?",
          "Huya pano",
          "Kuri kupisa"
        ],
        "explain": "\"Huya\" = come, \"pano\" = here.",
        "explainFr": "« Huya » = viens, « pano » = ici."
      },
      {
        "id": "sn-s1b2-q17",
        "type": "multiple-choice",
        "question": "2 pm. You meet Tinashe on the path. Which greeting fits?",
        "questionFr": "14 h. Tu croises Tinashe sur le chemin. Quelle salutation convient ?",
        "correctAnswer": "Masikati",
        "options": [
          "Masikati",
          "Mangwanani",
          "Manheru",
          "Murare zvakanaka"
        ]
      },
      {
        "id": "sn-s1b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Shona?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en shona ?",
        "correctAnswer": "Huya nemvura",
        "options": [
          "Huya nemvura",
          "Masikati",
          "Zorora",
          "Kuri kupisa"
        ],
        "explain": "\"Huya ne-\" = come with: bring.",
        "explainFr": "« Huya ne- » = viens avec : apporte."
      },
      {
        "id": "sn-s1b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Shona?",
        "questionFr": "Comment dit-on « Repose-toi » en shona ?",
        "correctAnswer": "Zorora",
        "options": [
          "Huya pano",
          "Zorora",
          "Huya nemvura",
          "Maswera sei?"
        ],
        "explain": "\"Zorora\" = rest; \"zororai\" = rest (polite, to an elder).",
        "explainFr": "« Zorora » = repose-toi ; « zororai » = reposez-vous (poli)."
      },
      {
        "id": "sn-s1b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Shona?",
        "questionFr": "Comment dit-on « Il fait chaud » en shona ?",
        "correctAnswer": "Kuri kupisa",
        "options": [
          "Maswera sei?",
          "Huya pano",
          "Zorora",
          "Kuri kupisa"
        ],
        "explain": "\"Kupisa\" = to be hot.",
        "explainFr": "« Kupisa » = être chaud."
      }
    ]
  },
  {
    "id": "sn-s1b-3",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Manheru, usiku: evening and night",
    "titleFr": "Manheru, usiku : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Manheru\" mean?",
        "questionFr": "Que veut dire « Manheru » ?",
        "correctAnswer": "Evening, good evening",
        "options": [
          "You too",
          "Good night",
          "Evening, good evening",
          "It is dark"
        ],
        "correctAnswerFr": "Le soir, bonsoir",
        "optionsFr": [
          "Toi aussi",
          "Bonne nuit",
          "Le soir, bonsoir",
          "Il fait sombre"
        ],
        "explain": "\"Manheru\" = Evening, good evening.",
        "explainFr": "« Manheru » = Le soir, bonsoir."
      },
      {
        "id": "sn-s1b3-q2",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Kwasviba\" = it is dark. Batidza rambi = light the lamp.",
        "explainFr": "« Kwasviba » = il fait sombre. Batidza rambi = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Kwasviba. Batidza rambi."
        }
      },
      {
        "id": "sn-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Usiku\" mean?",
        "questionFr": "Que veut dire « Usiku » ?",
        "correctAnswer": "Night",
        "options": [
          "I am tired",
          "Night",
          "Evening, good evening",
          "Good night"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "Je suis fatigué",
          "La nuit",
          "Le soir, bonsoir",
          "Bonne nuit"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "sn-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Murare zvakanaka\" mean?",
        "questionFr": "Que veut dire « Murare zvakanaka » ?",
        "correctAnswer": "Good night",
        "options": [
          "Good night",
          "Evening, good evening",
          "It is dark",
          "You too"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonne nuit",
          "Le soir, bonsoir",
          "Il fait sombre",
          "Toi aussi"
        ],
        "explain": "\"Murare zvakanaka\" = sleep well: good night.",
        "explainFr": "« Murare zvakanaka » = dors bien : bonne nuit."
      },
      {
        "id": "sn-s1b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Kwasviba\" mean?",
        "questionFr": "Que veut dire « Kwasviba » ?",
        "correctAnswer": "It is dark",
        "options": [
          "It is dark",
          "Good night",
          "I am tired",
          "Evening, good evening"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Il fait sombre",
          "Bonne nuit",
          "Je suis fatigué",
          "Le soir, bonsoir"
        ],
        "explain": "\"Kwasviba\" = it has got dark.",
        "explainFr": "« Kwasviba » = il fait déjà sombre."
      },
      {
        "id": "sn-s1b3-q6",
        "type": "multiple-choice",
        "question": "Tinashe yawns: \"Ndaneta.\" How is he?",
        "questionFr": "Tinashe bâille : « Ndaneta. » Comment va-t-il ?",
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
          "line": "Ndaneta."
        }
      },
      {
        "id": "sn-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndaneta\" mean?",
        "questionFr": "Que veut dire « Ndaneta » ?",
        "correctAnswer": "I am tired",
        "options": [
          "I am tired",
          "Good night",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Je suis fatigué",
          "Bonne nuit",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Ndaneta\" = I am tired.",
        "explainFr": "« Ndaneta » = Je suis fatigué."
      },
      {
        "id": "sn-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Newewo\" mean?",
        "questionFr": "Que veut dire « Newewo » ?",
        "correctAnswer": "You too",
        "options": [
          "Good night",
          "I am tired",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "Toi aussi",
        "optionsFr": [
          "Bonne nuit",
          "Je suis fatigué",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Newewo\" = you too, to one person; \"nemiwo\" to an elder or to many.",
        "explainFr": "« Newewo » = toi aussi ; « nemiwo » = vous aussi (poli)."
      },
      {
        "id": "sn-s1b3-q9",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Murare zvakanaka\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Murare zvakanaka » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Vhara musuwo. Murare zvakanaka!"
        }
      },
      {
        "id": "sn-s1b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Shona?",
        "questionFr": "Comment dit-on « Je suis fatigué » en shona ?",
        "correctAnswer": "Ndaneta",
        "options": [
          "Kwasviba",
          "Newewo",
          "Ndaneta",
          "Manheru"
        ],
        "explain": "\"Ndaneta\" = I am tired.",
        "explainFr": "« Ndaneta » = Je suis fatigué."
      },
      {
        "id": "sn-s1b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Evening, good evening\" in Shona?",
        "questionFr": "Comment dit-on « Le soir, bonsoir » en shona ?",
        "correctAnswer": "Manheru",
        "options": [
          "Newewo",
          "Ndaneta",
          "Kwasviba",
          "Manheru"
        ],
        "explain": "\"Manheru\" = Evening, good evening.",
        "explainFr": "« Manheru » = Le soir, bonsoir."
      },
      {
        "id": "sn-s1b3-q12",
        "type": "multiple-choice",
        "question": "Rufaro says \"Murare zvakanaka!\" What do you answer?",
        "questionFr": "Rufaro dit « Murare zvakanaka ! » Que réponds-tu ?",
        "correctAnswer": "Newewo",
        "options": [
          "Newewo",
          "Mangwanani",
          "Masikati",
          "Ndine urombo"
        ],
        "talk": {
          "who": "ada",
          "line": "Murare zvakanaka!",
          "wave": true,
          "reply": "Newewo!"
        }
      },
      {
        "id": "sn-s1b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"You too\" in Shona?",
        "questionFr": "Comment dit-on « Toi aussi » en shona ?",
        "correctAnswer": "Newewo",
        "options": [
          "Ndaneta",
          "Kwasviba",
          "Newewo",
          "Manheru"
        ],
        "explain": "\"Newewo\" = you too, to one person; \"nemiwo\" to an elder or to many.",
        "explainFr": "« Newewo » = toi aussi ; « nemiwo » = vous aussi (poli)."
      },
      {
        "id": "sn-s1b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Shona?",
        "questionFr": "Comment dit-on « Il fait sombre » en shona ?",
        "correctAnswer": "Kwasviba",
        "options": [
          "Newewo",
          "Ndaneta",
          "Murare zvakanaka",
          "Kwasviba"
        ],
        "explain": "\"Kwasviba\" = it has got dark.",
        "explainFr": "« Kwasviba » = il fait déjà sombre."
      },
      {
        "id": "sn-s1b3-q15",
        "type": "type-answer",
        "question": "Type \"Good night\" in Shona",
        "questionFr": "Écris « Bonne nuit » en shona",
        "correctAnswer": "Murare zvakanaka",
        "explain": "\"Murare zvakanaka\" = sleep well: good night.",
        "explainFr": "« Murare zvakanaka » = dors bien : bonne nuit."
      },
      {
        "id": "sn-s1b3-q16",
        "type": "multiple-choice",
        "question": "6 pm. You meet Rufaro at the borehole. What do you say?",
        "questionFr": "18 h. Tu croises Rufaro au forage. Que dis-tu ?",
        "correctAnswer": "Manheru",
        "options": [
          "Mangwanani",
          "Masikati",
          "Manheru",
          "Murare zvakanaka"
        ],
        "explain": "Evening: Manheru. Going to bed: Murare zvakanaka.",
        "explainFr": "Le soir : Manheru. Au coucher : Murare zvakanaka."
      },
      {
        "id": "sn-s1b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Shona?",
        "questionFr": "Comment dit-on « La nuit » en shona ?",
        "correctAnswer": "Usiku",
        "options": [
          "Ndaneta",
          "Manheru",
          "Kwasviba",
          "Usiku"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "sn-s1b3-q18",
        "type": "type-answer",
        "question": "Type \"Evening, good evening\" in Shona",
        "questionFr": "Écris « Le soir, bonsoir » en shona",
        "correctAnswer": "Manheru",
        "explain": "\"Manheru\" = Evening, good evening.",
        "explainFr": "« Manheru » = Le soir, bonsoir."
      },
      {
        "id": "sn-s1b3-q19",
        "type": "type-answer",
        "question": "Type \"Night\" in Shona",
        "questionFr": "Écris « La nuit » en shona",
        "correctAnswer": "Usiku",
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "sn-s1b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Shona?",
        "questionFr": "Comment dit-on « Bonne nuit » en shona ?",
        "correctAnswer": "Murare zvakanaka",
        "options": [
          "Newewo",
          "Kwasviba",
          "Murare zvakanaka",
          "Ndaneta"
        ],
        "explain": "\"Murare zvakanaka\" = sleep well: good night.",
        "explainFr": "« Murare zvakanaka » = dors bien : bonne nuit."
      }
    ]
  },
  {
    "id": "sn-s1b-4",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Nhasi, mangwana, nezuro: today, tomorrow, yesterday",
    "titleFr": "Nhasi, mangwana, nezuro : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1b4-q1",
        "type": "multiple-choice",
        "question": "Tinashe says \"Tichaonana mangwana!\" When will you meet?",
        "questionFr": "Tinashe dit « Tichaonana mangwana ! » Quand vous verrez-vous ?",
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
        "explain": "\"Mangwana\" = tomorrow.",
        "explainFr": "« Mangwana » = demain.",
        "talk": {
          "who": "ugo",
          "line": "Tichaonana mangwana!",
          "wave": true,
          "reply": "Hongu!"
        }
      },
      {
        "id": "sn-s1b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Nhasi\" mean?",
        "questionFr": "Que veut dire « Nhasi » ?",
        "correctAnswer": "Today",
        "options": [
          "Yesterday",
          "Today",
          "Basket",
          "Tomorrow"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Hier",
          "Aujourd'hui",
          "Panier",
          "Demain"
        ],
        "explain": "\"Nhasi\" = Today.",
        "explainFr": "« Nhasi » = Aujourd'hui."
      },
      {
        "id": "sn-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Mangwana\" mean?",
        "questionFr": "Que veut dire « Mangwana » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Yesterday",
          "Today",
          "Let's go",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Hier",
          "Aujourd'hui",
          "Allons-y",
          "Demain"
        ],
        "explain": "\"Mangwana\" = tomorrow; \"mangwanani\" = morning: listen to the end!",
        "explainFr": "« Mangwana » = demain ; « mangwanani » = le matin : écoute la fin !"
      },
      {
        "id": "sn-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Nezuro\" mean?",
        "questionFr": "Que veut dire « Nezuro » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Basket",
          "We will see each other",
          "Yesterday",
          "Tomorrow"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Panier",
          "Nous nous verrons",
          "Hier",
          "Demain"
        ],
        "explain": "\"Nezuro\" = Yesterday.",
        "explainFr": "« Nezuro » = Hier."
      },
      {
        "id": "sn-s1b4-q5",
        "type": "multiple-choice",
        "question": "\"Nezuro ndakaenda kumusika.\" When did it happen?",
        "questionFr": "« Nezuro ndakaenda kumusika. » Quand est-ce arrivé ?",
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
        "explain": "\"Nezuro\" = yesterday; \"ndakaenda\" = I went; \"kumusika\" = to the market.",
        "explainFr": "« Nezuro » = hier ; « ndakaenda » = je suis allé ; « kumusika » = au marché."
      },
      {
        "id": "sn-s1b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Tichaonana\" mean?",
        "questionFr": "Que veut dire « Tichaonana » ?",
        "correctAnswer": "We will see each other",
        "options": [
          "We will see each other",
          "Yesterday",
          "Tomorrow",
          "Basket"
        ],
        "correctAnswerFr": "Nous nous verrons",
        "optionsFr": [
          "Nous nous verrons",
          "Hier",
          "Demain",
          "Panier"
        ],
        "explain": "\"Ti-cha-onana\" = we-will-see each other.",
        "explainFr": "« Ti-cha-onana » = nous-allons-nous voir."
      },
      {
        "id": "sn-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ngatiende\" mean?",
        "questionFr": "Que veut dire « Ngatiende » ?",
        "correctAnswer": "Let's go",
        "options": [
          "We will see each other",
          "Today",
          "Yesterday",
          "Let's go"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Nous nous verrons",
          "Aujourd'hui",
          "Hier",
          "Allons-y"
        ],
        "explain": "\"Ngatiende\" = Let's go.",
        "explainFr": "« Ngatiende » = Allons-y."
      },
      {
        "id": "sn-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Tswanda\" mean?",
        "questionFr": "Que veut dire « Tswanda » ?",
        "correctAnswer": "Basket",
        "options": [
          "Today",
          "Basket",
          "We will see each other",
          "Yesterday"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Aujourd'hui",
          "Panier",
          "Nous nous verrons",
          "Hier"
        ],
        "explain": "\"Tswanda\" = Basket.",
        "explainFr": "« Tswanda » = Panier."
      },
      {
        "id": "sn-s1b4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Shona?",
        "questionFr": "Comment dit-on « Allons-y » en shona ?",
        "correctAnswer": "Ngatiende",
        "options": [
          "Mangwana",
          "Ngatiende",
          "Nezuro",
          "Tswanda"
        ],
        "explain": "\"Ngatiende\" = Let's go.",
        "explainFr": "« Ngatiende » = Allons-y."
      },
      {
        "id": "sn-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Ndapota, takura tswanda.\"",
        "questionFr": "Fais ce que dit Rufaro : « Ndapota, takura tswanda. »",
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
        "explain": "\"Takura\" = carry, \"tswanda\" = basket.",
        "explainFr": "« Takura » = porte, « tswanda » = panier.",
        "act": {
          "scene": "obi",
          "line": "Ndapota, takura tswanda.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-s1b4-q11",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Shona",
        "questionFr": "Écris « Demain » en shona",
        "correctAnswer": "Mangwana",
        "explain": "\"Mangwana\" = tomorrow; \"mangwanani\" = morning: listen to the end!",
        "explainFr": "« Mangwana » = demain ; « mangwanani » = le matin : écoute la fin !"
      },
      {
        "id": "sn-s1b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Shona?",
        "questionFr": "Comment dit-on « Hier » en shona ?",
        "correctAnswer": "Nezuro",
        "options": [
          "Ngatiende",
          "Nezuro",
          "Tichaonana",
          "Mangwana"
        ],
        "explain": "\"Nezuro\" = Yesterday.",
        "explainFr": "« Nezuro » = Hier."
      },
      {
        "id": "sn-s1b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Shona?",
        "questionFr": "Comment dit-on « Demain » en shona ?",
        "correctAnswer": "Mangwana",
        "options": [
          "Mangwana",
          "Ngatiende",
          "Nezuro",
          "Nhasi"
        ],
        "explain": "\"Mangwana\" = tomorrow; \"mangwanani\" = morning: listen to the end!",
        "explainFr": "« Mangwana » = demain ; « mangwanani » = le matin : écoute la fin !"
      },
      {
        "id": "sn-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Nhasi",
        "options": [
          "Nhasi",
          "Mangwana",
          "Nezuro",
          "Usiku"
        ]
      },
      {
        "id": "sn-s1b4-q15",
        "type": "type-answer",
        "question": "Type \"Today\" in Shona",
        "questionFr": "Écris « Aujourd'hui » en shona",
        "correctAnswer": "Nhasi",
        "explain": "\"Nhasi\" = Today.",
        "explainFr": "« Nhasi » = Aujourd'hui."
      },
      {
        "id": "sn-s1b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"We will see each other\" in Shona?",
        "questionFr": "Comment dit-on « Nous nous verrons » en shona ?",
        "correctAnswer": "Tichaonana",
        "options": [
          "Nhasi",
          "Tichaonana",
          "Nezuro",
          "Mangwana"
        ],
        "explain": "\"Ti-cha-onana\" = we-will-see each other.",
        "explainFr": "« Ti-cha-onana » = nous-allons-nous voir."
      },
      {
        "id": "sn-s1b4-q17",
        "type": "type-answer",
        "question": "Type \"Yesterday\" in Shona",
        "questionFr": "Écris « Hier » en shona",
        "correctAnswer": "Nezuro",
        "explain": "\"Nezuro\" = Yesterday.",
        "explainFr": "« Nezuro » = Hier."
      },
      {
        "id": "sn-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Tinashe says: \"Simuka! Ngatiende.\"",
        "questionFr": "Fais ce que dit Tinashe : « Simuka! Ngatiende. »",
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
        "explain": "\"Simuka\" = stand up, \"ngatiende\" = let us go.",
        "explainFr": "« Simuka » = lève-toi, « ngatiende » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Simuka! Ngatiende.",
          "npc": "ugo"
        }
      },
      {
        "id": "sn-s1b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Shona?",
        "questionFr": "Comment dit-on « Aujourd'hui » en shona ?",
        "correctAnswer": "Nhasi",
        "options": [
          "Ngatiende",
          "Tswanda",
          "Mangwana",
          "Nhasi"
        ],
        "explain": "\"Nhasi\" = Today.",
        "explainFr": "« Nhasi » = Aujourd'hui."
      },
      {
        "id": "sn-s1b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Shona?",
        "questionFr": "Comment dit-on « Panier » en shona ?",
        "correctAnswer": "Tswanda",
        "options": [
          "Nezuro",
          "Ngatiende",
          "Nhasi",
          "Tswanda"
        ],
        "explain": "\"Tswanda\" = Basket.",
        "explainFr": "« Tswanda » = Panier."
      }
    ]
  },
  {
    "id": "sn-s1b-5",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1b5-q1",
        "type": "type-answer",
        "question": "Type \"How was your day?\" in Shona",
        "questionFr": "Écris « Comment s'est passée ta journée ? » en shona",
        "correctAnswer": "Maswera sei",
        "explain": "\"Maswera sei?\" = how have you spent the day? An afternoon greeting.",
        "explainFr": "« Maswera sei ? » = comment as-tu passé la journée ? Une salutation de l'après-midi."
      },
      {
        "id": "sn-s1b5-q2",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Ndapota, huya nemvura.\"",
        "questionFr": "Fais ce que dit Rufaro : « Ndapota, huya nemvura. »",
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
        "explain": "\"Huya nemvura\" = bring water.",
        "explainFr": "« Huya nemvura » = apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Ndapota, huya nemvura.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-s1b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Shona?",
        "questionFr": "Comment dit-on « Je suis fatigué » en shona ?",
        "correctAnswer": "Ndaneta",
        "options": [
          "Kwasviba",
          "Newewo",
          "Ndaneta",
          "Manheru"
        ],
        "explain": "\"Ndaneta\" = I am tired.",
        "explainFr": "« Ndaneta » = Je suis fatigué."
      },
      {
        "id": "sn-s1b5-q4",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Shona",
        "questionFr": "Écris « Il fait chaud » en shona",
        "correctAnswer": "Kuri kupisa",
        "explain": "\"Kupisa\" = to be hot.",
        "explainFr": "« Kupisa » = être chaud."
      },
      {
        "id": "sn-s1b5-q5",
        "type": "multiple-choice",
        "question": "What does \"Nhasi\" mean?",
        "questionFr": "Que veut dire « Nhasi » ?",
        "correctAnswer": "Today",
        "options": [
          "Yesterday",
          "Today",
          "Basket",
          "Tomorrow"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Hier",
          "Aujourd'hui",
          "Panier",
          "Demain"
        ],
        "explain": "\"Nhasi\" = Today.",
        "explainFr": "« Nhasi » = Aujourd'hui."
      },
      {
        "id": "sn-s1b5-q6",
        "type": "multiple-choice",
        "question": "What does \"Kwete\" mean?",
        "questionFr": "Que veut dire « Kwete » ?",
        "correctAnswer": "No",
        "options": [
          "I woke up well",
          "No",
          "Yes",
          "Morning, good morning"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Je me suis bien réveillé",
          "Non",
          "Oui",
          "Le matin, bonjour"
        ],
        "explain": "\"Kwete\" = No.",
        "explainFr": "« Kwete » = Non."
      },
      {
        "id": "sn-s1b5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"How was your day?\" in Shona?",
        "questionFr": "Comment dit-on « Comment s'est passée ta journée ? » en shona ?",
        "correctAnswer": "Maswera sei?",
        "options": [
          "Maswera sei?",
          "Huya nemvura",
          "Kuri kupisa",
          "Masikati"
        ],
        "explain": "\"Maswera sei?\" = how have you spent the day? An afternoon greeting.",
        "explainFr": "« Maswera sei ? » = comment as-tu passé la journée ? Une salutation de l'après-midi."
      },
      {
        "id": "sn-s1b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Mangwanani\" mean?",
        "questionFr": "Que veut dire « Mangwanani » ?",
        "correctAnswer": "Morning, good morning",
        "options": [
          "Yes",
          "Very good",
          "No",
          "Morning, good morning"
        ],
        "correctAnswerFr": "Le matin, bonjour",
        "optionsFr": [
          "Oui",
          "Très bien",
          "Non",
          "Le matin, bonjour"
        ],
        "explain": "\"Mangwanani\" = Morning, good morning.",
        "explainFr": "« Mangwanani » = Le matin, bonjour."
      },
      {
        "id": "sn-s1b5-q9",
        "type": "multiple-choice",
        "question": "What does \"Murare zvakanaka\" mean?",
        "questionFr": "Que veut dire « Murare zvakanaka » ?",
        "correctAnswer": "Good night",
        "options": [
          "Good night",
          "Evening, good evening",
          "It is dark",
          "You too"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonne nuit",
          "Le soir, bonsoir",
          "Il fait sombre",
          "Toi aussi"
        ],
        "explain": "\"Murare zvakanaka\" = sleep well: good night.",
        "explainFr": "« Murare zvakanaka » = dors bien : bonne nuit."
      },
      {
        "id": "sn-s1b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Shona?",
        "questionFr": "Comment dit-on « Aujourd'hui » en shona ?",
        "correctAnswer": "Nhasi",
        "options": [
          "Ngatiende",
          "Tswanda",
          "Mangwana",
          "Nhasi"
        ],
        "explain": "\"Nhasi\" = Today.",
        "explainFr": "« Nhasi » = Aujourd'hui."
      },
      {
        "id": "sn-s1b5-q11",
        "type": "multiple-choice",
        "question": "Do what Tinashe says: \"Simuka! Ngatiende.\"",
        "questionFr": "Fais ce que dit Tinashe : « Simuka! Ngatiende. »",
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
        "explain": "\"Simuka\" = stand up, \"ngatiende\" = let us go.",
        "explainFr": "« Simuka » = lève-toi, « ngatiende » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Simuka! Ngatiende.",
          "npc": "ugo"
        }
      },
      {
        "id": "sn-s1b5-q12",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Shona",
        "questionFr": "Écris « Demain » en shona",
        "correctAnswer": "Mangwana",
        "explain": "\"Mangwana\" = tomorrow; \"mangwanani\" = morning: listen to the end!",
        "explainFr": "« Mangwana » = demain ; « mangwanani » = le matin : écoute la fin !"
      },
      {
        "id": "sn-s1b5-q13",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Murare zvakanaka\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Murare zvakanaka » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Vhara musuwo. Murare zvakanaka!"
        }
      },
      {
        "id": "sn-s1b5-q14",
        "type": "multiple-choice",
        "question": "6 pm. You meet Rufaro at the borehole. What do you say?",
        "questionFr": "18 h. Tu croises Rufaro au forage. Que dis-tu ?",
        "correctAnswer": "Manheru",
        "options": [
          "Mangwanani",
          "Masikati",
          "Manheru",
          "Murare zvakanaka"
        ],
        "explain": "Evening: Manheru. Going to bed: Murare zvakanaka.",
        "explainFr": "Le soir : Manheru. Au coucher : Murare zvakanaka."
      },
      {
        "id": "sn-s1b5-q15",
        "type": "type-answer",
        "question": "Type \"Morning, good morning\" in Shona",
        "questionFr": "Écris « Le matin, bonjour » en shona",
        "correctAnswer": "Mangwanani",
        "explain": "\"Mangwanani\" = Morning, good morning.",
        "explainFr": "« Mangwanani » = Le matin, bonjour."
      },
      {
        "id": "sn-s1b5-q16",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Zuva rabuda\" = the sun is out. Dzima rambi = put out the lamp.",
        "explainFr": "« Zuva rabuda » = le soleil est levé. Dzima rambi = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Zuva rabuda. Dzima rambi."
        }
      },
      {
        "id": "sn-s1b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Shona?",
        "questionFr": "Comment dit-on « Non » en shona ?",
        "correctAnswer": "Kwete",
        "options": [
          "Kwete",
          "Mangwanani",
          "Wamuka sei?",
          "Hongu"
        ],
        "explain": "\"Kwete\" = No.",
        "explainFr": "« Kwete » = Non."
      },
      {
        "id": "sn-s1b5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Shona?",
        "questionFr": "Comment dit-on « Hier » en shona ?",
        "correctAnswer": "Nezuro",
        "options": [
          "Ngatiende",
          "Nezuro",
          "Tichaonana",
          "Mangwana"
        ],
        "explain": "\"Nezuro\" = Yesterday.",
        "explainFr": "« Nezuro » = Hier."
      },
      {
        "id": "sn-s1b5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Afternoon, good afternoon\" in Shona?",
        "questionFr": "Comment dit-on « L'après-midi, bon après-midi » en shona ?",
        "correctAnswer": "Masikati",
        "options": [
          "Masikati",
          "Huya nemvura",
          "Huya pano",
          "Kuri kupisa"
        ],
        "explain": "\"Masikati\" = the middle of the day: good afternoon.",
        "explainFr": "« Masikati » = le milieu du jour : bon après-midi."
      },
      {
        "id": "sn-s1b5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Shona?",
        "questionFr": "Comment dit-on « Bonne nuit » en shona ?",
        "correctAnswer": "Murare zvakanaka",
        "options": [
          "Newewo",
          "Kwasviba",
          "Murare zvakanaka",
          "Ndaneta"
        ],
        "explain": "\"Murare zvakanaka\" = sleep well: good night.",
        "explainFr": "« Murare zvakanaka » = dors bien : bonne nuit."
      }
    ]
  },
  {
    "id": "sn-s1b-6",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Zuva rose: a day of greetings",
    "titleFr": "Zuva rose : une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning. Tinashe asks \"Wamuka sei?\" What do you answer?",
        "questionFr": "Le matin. Tinashe demande « Wamuka sei ? » Que réponds-tu ?",
        "correctAnswer": "Ndamuka zvakanaka",
        "options": [
          "Ndamuka zvakanaka",
          "Murare zvakanaka",
          "Manheru",
          "Ndine urombo"
        ],
        "talk": {
          "who": "ugo",
          "line": "Wamuka sei?",
          "wave": true,
          "reply": "Zvakanaka!"
        }
      },
      {
        "id": "sn-s1b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Mangwana\" mean?",
        "questionFr": "Que veut dire « Mangwana » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Yesterday",
          "Today",
          "Let's go",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Hier",
          "Aujourd'hui",
          "Allons-y",
          "Demain"
        ],
        "explain": "\"Mangwana\" = tomorrow; \"mangwanani\" = morning: listen to the end!",
        "explainFr": "« Mangwana » = demain ; « mangwanani » = le matin : écoute la fin !"
      },
      {
        "id": "sn-s1b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Shona?",
        "questionFr": "Comment dit-on « La nuit » en shona ?",
        "correctAnswer": "Usiku",
        "options": [
          "Ndaneta",
          "Manheru",
          "Kwasviba",
          "Usiku"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "sn-s1b6-q4",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Zuva rabuda. Dzima rambi."
        }
      },
      {
        "id": "sn-s1b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Shona?",
        "questionFr": "Comment dit-on « Je suis fatigué » en shona ?",
        "correctAnswer": "Ndaneta",
        "options": [
          "Kwasviba",
          "Newewo",
          "Ndaneta",
          "Manheru"
        ],
        "explain": "\"Ndaneta\" = I am tired.",
        "explainFr": "« Ndaneta » = Je suis fatigué."
      },
      {
        "id": "sn-s1b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Nezuro\" mean?",
        "questionFr": "Que veut dire « Nezuro » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Basket",
          "We will see each other",
          "Yesterday",
          "Tomorrow"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Panier",
          "Nous nous verrons",
          "Hier",
          "Demain"
        ],
        "explain": "\"Nezuro\" = Yesterday.",
        "explainFr": "« Nezuro » = Hier."
      },
      {
        "id": "sn-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Mwana wangu, ndapota, huya nemvura.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Mwana wangu, ndapota, huya nemvura. »",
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
          "line": "Mwana wangu, ndapota, huya nemvura.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Masikati\" mean?",
        "questionFr": "Que veut dire « Masikati » ?",
        "correctAnswer": "Afternoon, good afternoon",
        "options": [
          "Afternoon, good afternoon",
          "Rest",
          "Bring water",
          "Come here"
        ],
        "correctAnswerFr": "L'après-midi, bon après-midi",
        "optionsFr": [
          "L'après-midi, bon après-midi",
          "Repose-toi",
          "Apporte de l'eau",
          "Viens ici"
        ],
        "explain": "\"Masikati\" = the middle of the day: good afternoon.",
        "explainFr": "« Masikati » = le milieu du jour : bon après-midi."
      },
      {
        "id": "sn-s1b6-q9",
        "type": "multiple-choice",
        "question": "What does \"Murare zvakanaka\" mean?",
        "questionFr": "Que veut dire « Murare zvakanaka » ?",
        "correctAnswer": "Good night",
        "options": [
          "Good night",
          "Evening, good evening",
          "It is dark",
          "You too"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonne nuit",
          "Le soir, bonsoir",
          "Il fait sombre",
          "Toi aussi"
        ],
        "explain": "\"Murare zvakanaka\" = sleep well: good night.",
        "explainFr": "« Murare zvakanaka » = dors bien : bonne nuit."
      },
      {
        "id": "sn-s1b6-q10",
        "type": "multiple-choice",
        "question": "1 pm: Rufaro comes by.",
        "questionFr": "13 h : Rufaro passe.",
        "correctAnswer": "Masikati",
        "options": [
          "Mangwanani",
          "Masikati",
          "Manheru",
          "Murare zvakanaka"
        ],
        "talk": {
          "who": "ada",
          "line": "Masikati!",
          "wave": true
        }
      },
      {
        "id": "sn-s1b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Shona?",
        "questionFr": "Comment dit-on « Très bien » en shona ?",
        "correctAnswer": "Zvakanaka chaizvo",
        "options": [
          "Zvakanaka chaizvo",
          "Ndamuka zvakanaka",
          "Mangwanani",
          "Hongu"
        ],
        "explain": "\"Chaizvo\" = really, very.",
        "explainFr": "« Chaizvo » = vraiment, très."
      },
      {
        "id": "sn-s1b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Usiku\" mean?",
        "questionFr": "Que veut dire « Usiku » ?",
        "correctAnswer": "Night",
        "options": [
          "I am tired",
          "Night",
          "Evening, good evening",
          "Good night"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "Je suis fatigué",
          "La nuit",
          "Le soir, bonsoir",
          "Bonne nuit"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "sn-s1b6-q13",
        "type": "multiple-choice",
        "question": "7 pm: Sekuru Shumba walks past.",
        "questionFr": "19 h : Sekuru Shumba passe.",
        "correctAnswer": "Manheru",
        "options": [
          "Mangwanani",
          "Masikati",
          "Manheru",
          "Murare zvakanaka"
        ]
      },
      {
        "id": "sn-s1b6-q14",
        "type": "multiple-choice",
        "question": "You did NOT wake up well. What can you answer?",
        "questionFr": "Tu ne t'es PAS bien réveillé. Que peux-tu répondre ?",
        "correctAnswer": "Kwete, handina kumuka zvakanaka",
        "options": [
          "Kwete, handina kumuka zvakanaka",
          "Hongu, ndamuka zvakanaka",
          "Tatenda",
          "Murare zvakanaka"
        ],
        "explain": "\"Kwete\" = no, and \"handina ku-\" = I did not: handina kumuka zvakanaka = I did not wake up well.",
        "explainFr": "« Kwete » = non, et « handina ku- » = je n'ai pas : handina kumuka zvakanaka = je ne me suis pas bien réveillé."
      },
      {
        "id": "sn-s1b6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Shona?",
        "questionFr": "Comment dit-on « Viens ici » en shona ?",
        "correctAnswer": "Huya pano",
        "options": [
          "Zorora",
          "Maswera sei?",
          "Huya pano",
          "Kuri kupisa"
        ],
        "explain": "\"Huya\" = come, \"pano\" = here.",
        "explainFr": "« Huya » = viens, « pano » = ici."
      },
      {
        "id": "sn-s1b6-q16",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Kwasviba. Batidza rambi."
        }
      },
      {
        "id": "sn-s1b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Manheru\" mean?",
        "questionFr": "Que veut dire « Manheru » ?",
        "correctAnswer": "Evening, good evening",
        "options": [
          "You too",
          "Good night",
          "Evening, good evening",
          "It is dark"
        ],
        "correctAnswerFr": "Le soir, bonsoir",
        "optionsFr": [
          "Toi aussi",
          "Bonne nuit",
          "Le soir, bonsoir",
          "Il fait sombre"
        ],
        "explain": "\"Manheru\" = Evening, good evening.",
        "explainFr": "« Manheru » = Le soir, bonsoir."
      },
      {
        "id": "sn-s1b6-q18",
        "type": "type-answer",
        "question": "Type \"Morning, good morning\" in Shona",
        "questionFr": "Écris « Le matin, bonjour » en shona",
        "correctAnswer": "Mangwanani",
        "explain": "\"Mangwanani\" = Morning, good morning.",
        "explainFr": "« Mangwanani » = Le matin, bonjour."
      },
      {
        "id": "sn-s1b6-q19",
        "type": "multiple-choice",
        "question": "Night. Rufaro says \"Murare zvakanaka!\" What do you answer?",
        "questionFr": "La nuit. Rufaro dit « Murare zvakanaka ! » Que réponds-tu ?",
        "correctAnswer": "Newewo",
        "options": [
          "Newewo",
          "Mangwanani",
          "Masikati",
          "Ndine urombo"
        ],
        "talk": {
          "who": "ada",
          "line": "Murare zvakanaka!",
          "wave": true
        }
      },
      {
        "id": "sn-s1b6-q20",
        "type": "type-answer",
        "question": "Type \"Today\" in Shona",
        "questionFr": "Écris « Aujourd'hui » en shona",
        "correctAnswer": "Nhasi",
        "explain": "\"Nhasi\" = Today.",
        "explainFr": "« Nhasi » = Aujourd'hui."
      }
    ]
  },
  {
    "id": "sn-s1b-7",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The greetings test",
    "titleFr": "L'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1b7-q1",
        "type": "multiple-choice",
        "question": "The greetings test. Sekuru Shumba says \"Mangwanani!\" What is the best answer?",
        "questionFr": "L'épreuve des salutations. Sekuru Shumba dit « Mangwanani ! » Quelle est la meilleure réponse ?",
        "correctAnswer": "Mangwanani, Sekuru",
        "options": [
          "Mangwanani, Sekuru",
          "Mangwanani, shamwari",
          "Murare zvakanaka",
          "Kwete"
        ],
        "explain": "He is an elder, so add \"Sekuru\" (grandfather). \"Shamwari\" (friend) is for someone your age.",
        "explainFr": "C'est un ancien, alors ajoute « Sekuru » (grand-père). « Shamwari » (ami) est pour quelqu'un de ton âge.",
        "talk": {
          "who": "elder",
          "line": "Mangwanani!",
          "wave": true,
          "reply": "Zvakanaka!"
        }
      },
      {
        "id": "sn-s1b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Ndamuka zvakanaka\" mean?",
        "questionFr": "Que veut dire « Ndamuka zvakanaka » ?",
        "correctAnswer": "I woke up well",
        "options": [
          "No",
          "Very good",
          "I woke up well",
          "Morning, good morning"
        ],
        "correctAnswerFr": "Je me suis bien réveillé",
        "optionsFr": [
          "Non",
          "Très bien",
          "Je me suis bien réveillé",
          "Le matin, bonjour"
        ],
        "explain": "\"Ndamuka zvakanaka\" = I woke up well.",
        "explainFr": "« Ndamuka zvakanaka » = Je me suis bien réveillé."
      },
      {
        "id": "sn-s1b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Shona?",
        "questionFr": "Comment dit-on « Repose-toi » en shona ?",
        "correctAnswer": "Zorora",
        "options": [
          "Huya pano",
          "Zorora",
          "Huya nemvura",
          "Maswera sei?"
        ],
        "explain": "\"Zorora\" = rest; \"zororai\" = rest (polite, to an elder).",
        "explainFr": "« Zorora » = repose-toi ; « zororai » = reposez-vous (poli)."
      },
      {
        "id": "sn-s1b7-m3",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Shona",
        "questionFr": "Écris « Demain » en shona",
        "correctAnswer": "Mangwana",
        "explain": "\"Mangwana\" = tomorrow; \"mangwanani\" = morning: listen to the end!",
        "explainFr": "« Mangwana » = demain ; « mangwanani » = le matin : écoute la fin !"
      },
      {
        "id": "sn-s1b7-m4",
        "type": "multiple-choice",
        "question": "You did NOT wake up well. What can you answer?",
        "questionFr": "Tu ne t'es PAS bien réveillé. Que peux-tu répondre ?",
        "correctAnswer": "Kwete, handina kumuka zvakanaka",
        "options": [
          "Kwete, handina kumuka zvakanaka",
          "Hongu, ndamuka zvakanaka",
          "Tatenda",
          "Murare zvakanaka"
        ],
        "explain": "\"Kwete\" = no, and \"handina ku-\" = I did not: handina kumuka zvakanaka = I did not wake up well.",
        "explainFr": "« Kwete » = non, et « handina ku- » = je n'ai pas : handina kumuka zvakanaka = je ne me suis pas bien réveillé."
      },
      {
        "id": "sn-s1b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Tswanda\" mean?",
        "questionFr": "Que veut dire « Tswanda » ?",
        "correctAnswer": "Basket",
        "options": [
          "Today",
          "Basket",
          "We will see each other",
          "Yesterday"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Aujourd'hui",
          "Panier",
          "Nous nous verrons",
          "Hier"
        ],
        "explain": "\"Tswanda\" = Basket.",
        "explainFr": "« Tswanda » = Panier."
      },
      {
        "id": "sn-s1b7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Shona?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en shona ?",
        "correctAnswer": "Huya nemvura",
        "options": [
          "Huya nemvura",
          "Masikati",
          "Zorora",
          "Kuri kupisa"
        ],
        "explain": "\"Huya ne-\" = come with: bring.",
        "explainFr": "« Huya ne- » = viens avec : apporte."
      },
      {
        "id": "sn-s1b7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Shona?",
        "questionFr": "Comment dit-on « La nuit » en shona ?",
        "correctAnswer": "Usiku",
        "options": [
          "Ndaneta",
          "Manheru",
          "Kwasviba",
          "Usiku"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = La nuit."
      },
      {
        "id": "sn-s1b7-m8",
        "type": "multiple-choice",
        "question": "What does \"Huya nemvura\" mean?",
        "questionFr": "Que veut dire « Huya nemvura » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Bring water",
          "Rest",
          "Afternoon, good afternoon",
          "How was your day?"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Apporte de l'eau",
          "Repose-toi",
          "L'après-midi, bon après-midi",
          "Comment s'est passée ta journée ?"
        ],
        "explain": "\"Huya ne-\" = come with: bring.",
        "explainFr": "« Huya ne- » = viens avec : apporte."
      },
      {
        "id": "sn-s1b7-m9",
        "type": "multiple-choice",
        "question": "What does \"Zvakanaka chaizvo\" mean?",
        "questionFr": "Que veut dire « Zvakanaka chaizvo » ?",
        "correctAnswer": "Very good",
        "options": [
          "No",
          "Morning, good morning",
          "Yes",
          "Very good"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Non",
          "Le matin, bonjour",
          "Oui",
          "Très bien"
        ],
        "explain": "\"Chaizvo\" = really, very.",
        "explainFr": "« Chaizvo » = vraiment, très."
      },
      {
        "id": "sn-s1b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Nhasi\" mean?",
        "questionFr": "Que veut dire « Nhasi » ?",
        "correctAnswer": "Today",
        "options": [
          "Yesterday",
          "Today",
          "Basket",
          "Tomorrow"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Hier",
          "Aujourd'hui",
          "Panier",
          "Demain"
        ],
        "explain": "\"Nhasi\" = Today.",
        "explainFr": "« Nhasi » = Aujourd'hui."
      },
      {
        "id": "sn-s1b7-m11",
        "type": "multiple-choice",
        "question": "What does \"Manheru\" mean?",
        "questionFr": "Que veut dire « Manheru » ?",
        "correctAnswer": "Evening, good evening",
        "options": [
          "You too",
          "Good night",
          "Evening, good evening",
          "It is dark"
        ],
        "correctAnswerFr": "Le soir, bonsoir",
        "optionsFr": [
          "Toi aussi",
          "Bonne nuit",
          "Le soir, bonsoir",
          "Il fait sombre"
        ],
        "explain": "\"Manheru\" = Evening, good evening.",
        "explainFr": "« Manheru » = Le soir, bonsoir."
      },
      {
        "id": "sn-s1b7-m12",
        "type": "type-answer",
        "question": "Type \"How did you wake up?\" in Shona",
        "questionFr": "Écris « Comment t'es-tu réveillé ? » en shona",
        "correctAnswer": "Wamuka sei",
        "explain": "\"Wa-muka\" = you woke up, \"sei\" = how: a morning greeting.",
        "explainFr": "« Wa-muka » = tu t'es réveillé, « sei » = comment : une salutation du matin."
      },
      {
        "id": "sn-s1b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Shona?",
        "questionFr": "Comment dit-on « Il fait chaud » en shona ?",
        "correctAnswer": "Kuri kupisa",
        "options": [
          "Maswera sei?",
          "Huya pano",
          "Zorora",
          "Kuri kupisa"
        ],
        "explain": "\"Kupisa\" = to be hot.",
        "explainFr": "« Kupisa » = être chaud."
      },
      {
        "id": "sn-s1b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Evening, good evening\" in Shona?",
        "questionFr": "Comment dit-on « Le soir, bonsoir » en shona ?",
        "correctAnswer": "Manheru",
        "options": [
          "Newewo",
          "Ndaneta",
          "Kwasviba",
          "Manheru"
        ],
        "explain": "\"Manheru\" = Evening, good evening.",
        "explainFr": "« Manheru » = Le soir, bonsoir."
      },
      {
        "id": "sn-s1b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"We will see each other\" in Shona?",
        "questionFr": "Comment dit-on « Nous nous verrons » en shona ?",
        "correctAnswer": "Tichaonana",
        "options": [
          "Nhasi",
          "Tichaonana",
          "Nezuro",
          "Mangwana"
        ],
        "explain": "\"Ti-cha-onana\" = we-will-see each other.",
        "explainFr": "« Ti-cha-onana » = nous-allons-nous voir."
      },
      {
        "id": "sn-s1b7-m16",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Kwasviba. Batidza rambi."
        }
      },
      {
        "id": "sn-s1b7-m17",
        "type": "multiple-choice",
        "question": "What does \"Newewo\" mean?",
        "questionFr": "Que veut dire « Newewo » ?",
        "correctAnswer": "You too",
        "options": [
          "Good night",
          "I am tired",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "Toi aussi",
        "optionsFr": [
          "Bonne nuit",
          "Je suis fatigué",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Newewo\" = you too, to one person; \"nemiwo\" to an elder or to many.",
        "explainFr": "« Newewo » = toi aussi ; « nemiwo » = vous aussi (poli)."
      },
      {
        "id": "sn-s1b7-m18",
        "type": "multiple-choice",
        "question": "Rufaro asks you to do something. Tap it in her room.",
        "questionFr": "Rufaro te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Zuva rabuda. Dzima rambi."
        }
      },
      {
        "id": "sn-s1b7-q20",
        "type": "multiple-choice",
        "question": "The elder nods: \"Unoziva kukwazisa!\" What does he say?",
        "questionFr": "L'ancien hoche la tête : « Unoziva kukwazisa ! » Que dit-il ?",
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
        "explain": "\"Unoziva\" = you know, \"kukwazisa\" = to greet.",
        "explainFr": "« Unoziva » = tu sais, « kukwazisa » = saluer.",
        "talk": {
          "who": "elder",
          "line": "Unoziva kukwazisa!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "sn-s1c-1",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Wakadii? Makadii? Everyday and polite",
    "titleFr": "Wakadii ? Makadii ? Familier et poli",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1c1-q1",
        "type": "multiple-choice",
        "question": "Tinashe, your friend, calls out to you. What is he asking?",
        "questionFr": "Tinashe, ton ami, te lance un mot. Que demande-t-il ?",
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
          "line": "Mhoro shamwari! Wakadii?",
          "wave": true,
          "reply": "Ndiripo!"
        }
      },
      {
        "id": "sn-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Makadii?\" mean?",
        "questionFr": "Que veut dire « Makadii? » ?",
        "correctAnswer": "How are you? (to an elder)",
        "options": [
          "How are you? (to an elder)",
          "I am fine, and you?",
          "Hello (polite)",
          "Friend"
        ],
        "correctAnswerFr": "Comment allez-vous ?",
        "optionsFr": [
          "Comment allez-vous ?",
          "Je vais bien, et vous ?",
          "Bonjour (poli)",
          "Ami"
        ],
        "explain": "\"Makadii?\" = how are you? to an elder or to many: ma- shows respect. \"Wakadii?\" is for a friend.",
        "explainFr": "« Makadii ? » = comment allez-vous ? à un aîné ou à plusieurs : ma- montre le respect. « Wakadii ? » est pour un ami."
      },
      {
        "id": "sn-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ndiripo makadiiwo?\" mean?",
        "questionFr": "Que veut dire « Ndiripo makadiiwo? » ?",
        "correctAnswer": "I am fine, and you?",
        "options": [
          "Hello (polite)",
          "Long time no see",
          "My child",
          "I am fine, and you?"
        ],
        "correctAnswerFr": "Je vais bien, et vous ?",
        "optionsFr": [
          "Bonjour (poli)",
          "Ça fait longtemps",
          "Mon enfant",
          "Je vais bien, et vous ?"
        ],
        "explain": "The polite answer: you are fine, and you ask back.",
        "explainFr": "La réponse polie : tu vas bien, et tu retournes la question."
      },
      {
        "id": "sn-s1c1-q4",
        "type": "multiple-choice",
        "question": "How do you greet an older man politely?",
        "questionFr": "Comment salues-tu poliment un homme plus âgé ?",
        "correctAnswer": "Makadii, Baba",
        "options": [
          "Makadii, Baba",
          "Wakadii?",
          "Mhoro, shamwari",
          "Newewo"
        ],
        "explain": "\"Wakadii?\" is for friends. For an older person: \"Makadii, Baba\" or \"Makadii, Amai\".",
        "explainFr": "« Wakadii ? » est pour les amis. Pour une personne plus âgée : « Makadii, Baba » ou « Makadii, Amai »."
      },
      {
        "id": "sn-s1c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Mhoroi\" mean?",
        "questionFr": "Que veut dire « Mhoroi » ?",
        "correctAnswer": "Hello (polite)",
        "options": [
          "Friend",
          "Long time no see",
          "Hello (polite)",
          "I am fine, and you?"
        ],
        "correctAnswerFr": "Bonjour (poli)",
        "optionsFr": [
          "Ami",
          "Ça fait longtemps",
          "Bonjour (poli)",
          "Je vais bien, et vous ?"
        ],
        "explain": "\"Mhoroi\" = hello to an elder or a group; \"mhoro\" = to a friend.",
        "explainFr": "« Mhoroi » = bonjour à un aîné ou à un groupe ; « mhoro » = à un ami."
      },
      {
        "id": "sn-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Wanyangarika\" mean?",
        "questionFr": "Que veut dire « Wanyangarika » ?",
        "correctAnswer": "Long time no see",
        "options": [
          "I am fine, and you?",
          "Long time no see",
          "Hello (polite)",
          "My child"
        ],
        "correctAnswerFr": "Ça fait longtemps",
        "optionsFr": [
          "Je vais bien, et vous ?",
          "Ça fait longtemps",
          "Bonjour (poli)",
          "Mon enfant"
        ],
        "explain": "\"Wanyangarika!\" = you disappeared! Said to someone you have not seen for a long time.",
        "explainFr": "« Wanyangarika ! » = tu as disparu ! À quelqu'un que tu n'as pas vu depuis longtemps."
      },
      {
        "id": "sn-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Shamwari\" mean?",
        "questionFr": "Que veut dire « Shamwari » ?",
        "correctAnswer": "Friend",
        "options": [
          "Friend",
          "Long time no see",
          "My child",
          "I am fine, and you?"
        ],
        "correctAnswerFr": "Ami",
        "optionsFr": [
          "Ami",
          "Ça fait longtemps",
          "Mon enfant",
          "Je vais bien, et vous ?"
        ],
        "explain": "\"Shamwari\" = Friend.",
        "explainFr": "« Shamwari » = Ami."
      },
      {
        "id": "sn-s1c1-q8",
        "type": "multiple-choice",
        "question": "You have not seen Rufaro for weeks. What does she say?",
        "questionFr": "Tu n'as pas vu Rufaro depuis des semaines. Que dit-elle ?",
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
          "line": "Mhoro! Wanyangarika!",
          "wave": true,
          "reply": "Ndiripo!"
        }
      },
      {
        "id": "sn-s1c1-q9",
        "type": "multiple-choice",
        "question": "What does \"Mwana wangu\" mean?",
        "questionFr": "Que veut dire « Mwana wangu » ?",
        "correctAnswer": "My child",
        "options": [
          "I am fine, and you?",
          "Hello (polite)",
          "My child",
          "Friend"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Je vais bien, et vous ?",
          "Bonjour (poli)",
          "Mon enfant",
          "Ami"
        ],
        "explain": "\"Mwana wangu\" = My child.",
        "explainFr": "« Mwana wangu » = Mon enfant."
      },
      {
        "id": "sn-s1c1-q10",
        "type": "type-answer",
        "question": "Type \"How are you? (to an elder)\" in Shona",
        "questionFr": "Écris « Comment allez-vous ? » en shona",
        "correctAnswer": "Makadii",
        "explain": "\"Makadii?\" = how are you? to an elder or to many: ma- shows respect. \"Wakadii?\" is for a friend.",
        "explainFr": "« Makadii ? » = comment allez-vous ? à un aîné ou à plusieurs : ma- montre le respect. « Wakadii ? » est pour un ami."
      },
      {
        "id": "sn-s1c1-q11",
        "type": "type-answer",
        "question": "Type \"Hello (polite)\" in Shona",
        "questionFr": "Écris « Bonjour (poli) » en shona",
        "correctAnswer": "Mhoroi",
        "explain": "\"Mhoroi\" = hello to an elder or a group; \"mhoro\" = to a friend.",
        "explainFr": "« Mhoroi » = bonjour à un aîné ou à un groupe ; « mhoro » = à un ami."
      },
      {
        "id": "sn-s1c1-q12",
        "type": "type-answer",
        "question": "Sekuru asks \"Makadii?\" Answer: I am fine, and you?",
        "questionFr": "Sekuru demande « Makadii ? » Réponds : je vais bien, et vous ?",
        "correctAnswer": "Ndiripo makadiiwo",
        "talk": {
          "who": "elder",
          "line": "Makadii, mwana wangu?"
        }
      },
      {
        "id": "sn-s1c1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"How are you? (to an elder)\" in Shona?",
        "questionFr": "Comment dit-on « Comment allez-vous ? » en shona ?",
        "correctAnswer": "Makadii?",
        "options": [
          "Ndiripo makadiiwo?",
          "Makadii?",
          "Shamwari",
          "Wanyangarika"
        ],
        "explain": "\"Makadii?\" = how are you? to an elder or to many: ma- shows respect. \"Wakadii?\" is for a friend.",
        "explainFr": "« Makadii ? » = comment allez-vous ? à un aîné ou à plusieurs : ma- montre le respect. « Wakadii ? » est pour un ami."
      },
      {
        "id": "sn-s1c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Shona?",
        "questionFr": "Comment dit-on « Mon enfant » en shona ?",
        "correctAnswer": "Mwana wangu",
        "options": [
          "Ndiripo makadiiwo?",
          "Makadii?",
          "Mhoroi",
          "Mwana wangu"
        ],
        "explain": "\"Mwana wangu\" = My child.",
        "explainFr": "« Mwana wangu » = Mon enfant."
      },
      {
        "id": "sn-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine, and you?\" in Shona?",
        "questionFr": "Comment dit-on « Je vais bien, et vous ? » en shona ?",
        "correctAnswer": "Ndiripo makadiiwo?",
        "options": [
          "Mhoroi",
          "Ndiripo makadiiwo?",
          "Wanyangarika",
          "Mwana wangu"
        ],
        "explain": "The polite answer: you are fine, and you ask back.",
        "explainFr": "La réponse polie : tu vas bien, et tu retournes la question."
      },
      {
        "id": "sn-s1c1-q16",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Mhoro, mwana wangu. Gara pasi.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Mhoro, mwana wangu. Gara pasi. »",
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
        "explain": "\"Mwana wangu\" = my child: elders call young people this. \"Gara pasi\" = sit down.",
        "explainFr": "« Mwana wangu » = mon enfant : les anciens appellent ainsi les jeunes. « Gara pasi » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Mhoro, mwana wangu. Gara pasi.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1c1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Hello (polite)\" in Shona?",
        "questionFr": "Comment dit-on « Bonjour (poli) » en shona ?",
        "correctAnswer": "Mhoroi",
        "options": [
          "Shamwari",
          "Mhoroi",
          "Makadii?",
          "Mwana wangu"
        ],
        "explain": "\"Mhoroi\" = hello to an elder or a group; \"mhoro\" = to a friend.",
        "explainFr": "« Mhoroi » = bonjour à un aîné ou à un groupe ; « mhoro » = à un ami."
      },
      {
        "id": "sn-s1c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Shona?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en shona ?",
        "correctAnswer": "Wanyangarika",
        "options": [
          "Makadii?",
          "Ndiripo makadiiwo?",
          "Wanyangarika",
          "Mhoroi"
        ],
        "explain": "\"Wanyangarika!\" = you disappeared! Said to someone you have not seen for a long time.",
        "explainFr": "« Wanyangarika ! » = tu as disparu ! À quelqu'un que tu n'as pas vu depuis longtemps."
      },
      {
        "id": "sn-s1c1-q19",
        "type": "type-answer",
        "question": "Type \"I am fine, and you?\" in Shona",
        "questionFr": "Écris « Je vais bien, et vous ? » en shona",
        "correctAnswer": "Ndiripo makadiiwo",
        "explain": "The polite answer: you are fine, and you ask back.",
        "explainFr": "La réponse polie : tu vas bien, et tu retournes la question."
      },
      {
        "id": "sn-s1c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Friend\" in Shona?",
        "questionFr": "Comment dit-on « Ami » en shona ?",
        "correctAnswer": "Shamwari",
        "options": [
          "Shamwari",
          "Mhoroi",
          "Ndiripo makadiiwo?",
          "Makadii?"
        ],
        "explain": "\"Shamwari\" = Friend.",
        "explainFr": "« Shamwari » = Ami."
      }
    ]
  },
  {
    "id": "sn-s1c-2",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Baba, Amai, Sekuru: greeting elders",
    "titleFr": "Baba, Amai, Sekuru : saluer les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1c2-q1",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"Mhoroi!\" What do you answer?",
        "questionFr": "Une femme plus âgée te salue : « Mhoroi ! » Que réponds-tu ?",
        "correctAnswer": "Mhoroi, Amai",
        "options": [
          "Mhoroi, Amai",
          "Mhoro, mukoma",
          "Mhoroi, Baba",
          "Tatenda"
        ],
        "explain": "Add who greeted you: an older woman = \"Amai\".",
        "explainFr": "Ajoute qui t'a salué : une femme plus âgée = « Amai »."
      },
      {
        "id": "sn-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Baba\" mean?",
        "questionFr": "Que veut dire « Baba » ?",
        "correctAnswer": "Father, sir",
        "options": [
          "Grandmother",
          "Clapping (to greet, to thank)",
          "Father, sir",
          "Grandfather"
        ],
        "correctAnswerFr": "Père, monsieur",
        "optionsFr": [
          "Grand-mère",
          "Applaudir (pour saluer, remercier)",
          "Père, monsieur",
          "Grand-père"
        ],
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "sn-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Amai\" mean?",
        "questionFr": "Que veut dire « Amai » ?",
        "correctAnswer": "Mother, madam",
        "options": [
          "Mother, madam",
          "Grandfather",
          "Older brother, older sister",
          "Clapping (to greet, to thank)"
        ],
        "correctAnswerFr": "Mère, madame",
        "optionsFr": [
          "Mère, madame",
          "Grand-père",
          "Grand frère, grande sœur",
          "Applaudir (pour saluer, remercier)"
        ],
        "explain": "\"Amai\" = mother; also how you greet any older woman.",
        "explainFr": "« Amai » = mère ; aussi pour saluer toute femme plus âgée."
      },
      {
        "id": "sn-s1c2-q4",
        "type": "multiple-choice",
        "question": "Tinashe's father greets you: \"Masikati!\" What do you answer?",
        "questionFr": "Le père de Tinashe te salue : « Masikati ! » Que réponds-tu ?",
        "correctAnswer": "Masikati, Baba",
        "options": [
          "Masikati, Baba",
          "Masikati, Amai",
          "Masikati, mukoma",
          "Murare zvakanaka"
        ]
      },
      {
        "id": "sn-s1c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Sekuru\" mean?",
        "questionFr": "Que veut dire « Sekuru » ?",
        "correctAnswer": "Grandfather",
        "options": [
          "Father, sir",
          "Mother, madam",
          "Grandfather",
          "Clapping (to greet, to thank)"
        ],
        "correctAnswerFr": "Grand-père",
        "optionsFr": [
          "Père, monsieur",
          "Mère, madame",
          "Grand-père",
          "Applaudir (pour saluer, remercier)"
        ],
        "explain": "\"Sekuru\" = grandfather, and the respect word for an old man.",
        "explainFr": "« Sekuru » = grand-père, et le mot de respect pour un vieil homme."
      },
      {
        "id": "sn-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ambuya\" mean?",
        "questionFr": "Que veut dire « Ambuya » ?",
        "correctAnswer": "Grandmother",
        "options": [
          "Grandfather",
          "Father, sir",
          "Older brother, older sister",
          "Grandmother"
        ],
        "correctAnswerFr": "Grand-mère",
        "optionsFr": [
          "Grand-père",
          "Père, monsieur",
          "Grand frère, grande sœur",
          "Grand-mère"
        ],
        "explain": "\"Ambuya\" = Grandmother.",
        "explainFr": "« Ambuya » = Grand-mère."
      },
      {
        "id": "sn-s1c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Mukoma\" mean?",
        "questionFr": "Que veut dire « Mukoma » ?",
        "correctAnswer": "Older brother, older sister",
        "options": [
          "Older brother, older sister",
          "Mother, madam",
          "Grandmother",
          "Grandfather"
        ],
        "correctAnswerFr": "Grand frère, grande sœur",
        "optionsFr": [
          "Grand frère, grande sœur",
          "Mère, madame",
          "Grand-mère",
          "Grand-père"
        ],
        "explain": "\"Mukoma\" = Older brother, older sister.",
        "explainFr": "« Mukoma » = Grand frère, grande sœur."
      },
      {
        "id": "sn-s1c2-q8",
        "type": "multiple-choice",
        "question": "Sekuru Shumba greets you. What do you answer?",
        "questionFr": "Sekuru Shumba te salue. Que réponds-tu ?",
        "correctAnswer": "Manheru, Sekuru",
        "options": [
          "Manheru, Sekuru",
          "Manheru, mukoma",
          "Newewo",
          "Ndine urombo"
        ],
        "talk": {
          "who": "elder",
          "line": "Manheru, mwana wangu!",
          "wave": true,
          "reply": "Zvakanaka!"
        }
      },
      {
        "id": "sn-s1c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Kuombera\" mean?",
        "questionFr": "Que veut dire « Kuombera » ?",
        "correctAnswer": "Clapping (to greet, to thank)",
        "options": [
          "Clapping (to greet, to thank)",
          "Mother, madam",
          "Father, sir",
          "Older brother, older sister"
        ],
        "correctAnswerFr": "Applaudir (pour saluer, remercier)",
        "optionsFr": [
          "Applaudir (pour saluer, remercier)",
          "Mère, madame",
          "Père, monsieur",
          "Grand frère, grande sœur"
        ],
        "explain": "\"Kuombera\" = a soft clap of the hands, to greet and to thank elders.",
        "explainFr": "« Kuombera » = taper doucement des mains, pour saluer et remercier les anciens."
      },
      {
        "id": "sn-s1c2-q10",
        "type": "type-answer",
        "question": "Type \"Father, sir\" in Shona",
        "questionFr": "Écris « Père, monsieur » en shona",
        "correctAnswer": "Baba",
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "sn-s1c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Grandfather\" in Shona?",
        "questionFr": "Comment dit-on « Grand-père » en shona ?",
        "correctAnswer": "Sekuru",
        "options": [
          "Baba",
          "Kuombera",
          "Mukoma",
          "Sekuru"
        ],
        "explain": "\"Sekuru\" = grandfather, and the respect word for an old man.",
        "explainFr": "« Sekuru » = grand-père, et le mot de respect pour un vieil homme."
      },
      {
        "id": "sn-s1c2-q12",
        "type": "multiple-choice",
        "question": "You are sitting and Sekuru walks in. What do you do?",
        "questionFr": "Tu es assis et Sekuru entre. Que fais-tu ?",
        "correctAnswer": "Clap softly and greet him",
        "options": [
          "Clap softly and greet him",
          "Stay seated, say nothing",
          "Leave the room",
          "Call him by his first name"
        ],
        "correctAnswerFr": "Taper doucement des mains et le saluer",
        "optionsFr": [
          "Taper doucement des mains et le saluer",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Lui dire son prénom"
        ],
        "explain": "Young people lower themselves, clap softly (kuombera) and greet: \"Mhoroi, Sekuru\".",
        "explainFr": "Les jeunes se font petits, tapent doucement des mains (kuombera) et saluent : « Mhoroi, Sekuru »."
      },
      {
        "id": "sn-s1c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Grandmother\" in Shona?",
        "questionFr": "Comment dit-on « Grand-mère » en shona ?",
        "correctAnswer": "Ambuya",
        "options": [
          "Kuombera",
          "Ambuya",
          "Amai",
          "Sekuru"
        ],
        "explain": "\"Ambuya\" = Grandmother.",
        "explainFr": "« Ambuya » = Grand-mère."
      },
      {
        "id": "sn-s1c2-q14",
        "type": "type-answer",
        "question": "Type \"Mother, madam\" in Shona",
        "questionFr": "Écris « Mère, madame » en shona",
        "correctAnswer": "Amai",
        "explain": "\"Amai\" = mother; also how you greet any older woman.",
        "explainFr": "« Amai » = mère ; aussi pour saluer toute femme plus âgée."
      },
      {
        "id": "sn-s1c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Clapping (to greet, to thank)\" in Shona?",
        "questionFr": "Comment dit-on « Applaudir (pour saluer, remercier) » en shona ?",
        "correctAnswer": "Kuombera",
        "options": [
          "Mukoma",
          "Kuombera",
          "Amai",
          "Ambuya"
        ],
        "explain": "\"Kuombera\" = a soft clap of the hands, to greet and to thank elders.",
        "explainFr": "« Kuombera » = taper doucement des mains, pour saluer et remercier les anciens."
      },
      {
        "id": "sn-s1c2-q16",
        "type": "multiple-choice",
        "question": "You hand Sekuru a cup. How do you give it?",
        "questionFr": "Tu tends une tasse à Sekuru. Comment la donnes-tu ?",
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
        "explain": "Give and take with both hands (or the right), often kneeling, to show respect.",
        "explainFr": "Donne et prends avec les deux mains (ou la droite), souvent à genoux, par respect."
      },
      {
        "id": "sn-s1c2-q17",
        "type": "type-answer",
        "question": "Type \"Grandfather\" in Shona",
        "questionFr": "Écris « Grand-père » en shona",
        "correctAnswer": "Sekuru",
        "explain": "\"Sekuru\" = grandfather, and the respect word for an old man.",
        "explainFr": "« Sekuru » = grand-père, et le mot de respect pour un vieil homme."
      },
      {
        "id": "sn-s1c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Older brother, older sister\" in Shona?",
        "questionFr": "Comment dit-on « Grand frère, grande sœur » en shona ?",
        "correctAnswer": "Mukoma",
        "options": [
          "Kuombera",
          "Sekuru",
          "Mukoma",
          "Amai"
        ],
        "explain": "\"Mukoma\" = Older brother, older sister.",
        "explainFr": "« Mukoma » = Grand frère, grande sœur."
      },
      {
        "id": "sn-s1c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Shona?",
        "questionFr": "Comment dit-on « Père, monsieur » en shona ?",
        "correctAnswer": "Baba",
        "options": [
          "Ambuya",
          "Baba",
          "Mukoma",
          "Amai"
        ],
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "sn-s1c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Mother, madam\" in Shona?",
        "questionFr": "Comment dit-on « Mère, madame » en shona ?",
        "correctAnswer": "Amai",
        "options": [
          "Mukoma",
          "Amai",
          "Ambuya",
          "Kuombera"
        ],
        "explain": "\"Amai\" = mother; also how you greet any older woman.",
        "explainFr": "« Amai » = mère ; aussi pour saluer toute femme plus âgée."
      }
    ]
  },
  {
    "id": "sn-s1c-3",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Mhoroi mese: a group, hello and goodbye",
    "titleFr": "Mhoroi mese : un groupe, bonjour et au revoir",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1c3-q1",
        "type": "multiple-choice",
        "question": "Sekuru asks the group \"Makadii mese?\" What do you all answer?",
        "questionFr": "Sekuru demande au groupe « Makadii mese ? » Que répondez-vous tous ?",
        "correctAnswer": "Tiripo",
        "options": [
          "Tiripo",
          "Ndiripo",
          "Murare zvakanaka",
          "Newewo"
        ],
        "talk": {
          "who": "elder",
          "line": "Mhoroi mese! Makadii mese?",
          "wave": true,
          "reply": "Zvakanaka!"
        }
      },
      {
        "id": "sn-s1c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Mhoroi mese\" mean?",
        "questionFr": "Que veut dire « Mhoroi mese » ?",
        "correctAnswer": "Hello everyone",
        "options": [
          "Hello everyone",
          "I am off, I am going",
          "Go well, goodbye",
          "We are fine"
        ],
        "correctAnswerFr": "Bonjour à tous",
        "optionsFr": [
          "Bonjour à tous",
          "Je m'en vais",
          "Allez bien, au revoir",
          "Nous allons bien"
        ],
        "explain": "\"Mese\" = all of you.",
        "explainFr": "« Mese » = vous tous."
      },
      {
        "id": "sn-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Makadii mese?\" mean?",
        "questionFr": "Que veut dire « Makadii mese? » ?",
        "correctAnswer": "How are you all?",
        "options": [
          "Go well, goodbye",
          "Hello everyone",
          "I am off, I am going",
          "How are you all?"
        ],
        "correctAnswerFr": "Comment allez-vous tous ?",
        "optionsFr": [
          "Allez bien, au revoir",
          "Bonjour à tous",
          "Je m'en vais",
          "Comment allez-vous tous ?"
        ],
        "explain": "\"Makadii mese?\" = How are you all?",
        "explainFr": "« Makadii mese? » = Comment allez-vous tous ?"
      },
      {
        "id": "sn-s1c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Tiripo\" mean?",
        "questionFr": "Que veut dire « Tiripo » ?",
        "correctAnswer": "We are fine",
        "options": [
          "Welcome",
          "We are fine",
          "How are you all?",
          "Hello everyone"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Bienvenue",
          "Nous allons bien",
          "Comment allez-vous tous ?",
          "Bonjour à tous"
        ],
        "explain": "\"Ti-\" = we: tiripo = we are fine.",
        "explainFr": "« Ti- » = nous : tiripo = nous allons bien."
      },
      {
        "id": "sn-s1c3-q5",
        "type": "type-answer",
        "question": "Greet a room of people.",
        "questionFr": "Salue une pièce pleine de monde.",
        "correctAnswer": "Mhoroi mese"
      },
      {
        "id": "sn-s1c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndoenda\" mean?",
        "questionFr": "Que veut dire « Ndoenda » ?",
        "correctAnswer": "I am off, I am going",
        "options": [
          "Stay well, goodbye",
          "I am off, I am going",
          "We are fine",
          "How are you all?"
        ],
        "correctAnswerFr": "Je m'en vais",
        "optionsFr": [
          "Restez bien, au revoir",
          "Je m'en vais",
          "Nous allons bien",
          "Comment allez-vous tous ?"
        ],
        "explain": "\"Ndoenda\" = I am off, I am going.",
        "explainFr": "« Ndoenda » = Je m'en vais."
      },
      {
        "id": "sn-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Fambai zvakanaka\" mean?",
        "questionFr": "Que veut dire « Fambai zvakanaka » ?",
        "correctAnswer": "Go well, goodbye",
        "options": [
          "Stay well, goodbye",
          "Hello everyone",
          "I am off, I am going",
          "Go well, goodbye"
        ],
        "correctAnswerFr": "Allez bien, au revoir",
        "optionsFr": [
          "Restez bien, au revoir",
          "Bonjour à tous",
          "Je m'en vais",
          "Allez bien, au revoir"
        ],
        "explain": "\"Fambai zvakanaka\" = go well: said to the one who leaves.",
        "explainFr": "« Fambai zvakanaka » = allez bien : à celui qui part."
      },
      {
        "id": "sn-s1c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Chisarai zvakanaka\" mean?",
        "questionFr": "Que veut dire « Chisarai zvakanaka » ?",
        "correctAnswer": "Stay well, goodbye",
        "options": [
          "Hello everyone",
          "Stay well, goodbye",
          "We are fine",
          "Go well, goodbye"
        ],
        "correctAnswerFr": "Restez bien, au revoir",
        "optionsFr": [
          "Bonjour à tous",
          "Restez bien, au revoir",
          "Nous allons bien",
          "Allez bien, au revoir"
        ],
        "explain": "\"Chisarai zvakanaka\" = stay well: said by the one who leaves.",
        "explainFr": "« Chisarai zvakanaka » = restez bien : dit par celui qui part."
      },
      {
        "id": "sn-s1c3-q9",
        "type": "multiple-choice",
        "question": "Rufaro says \"Ndoenda.\" What is happening?",
        "questionFr": "Rufaro dit « Ndoenda. » Que se passe-t-il ?",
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
          "line": "Ndoenda.",
          "wave": true,
          "reply": "Fambai zvakanaka!"
        }
      },
      {
        "id": "sn-s1c3-q10",
        "type": "multiple-choice",
        "question": "What does \"Mauya\" mean?",
        "questionFr": "Que veut dire « Mauya » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Welcome",
          "Stay well, goodbye",
          "Go well, goodbye",
          "How are you all?"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Bienvenue",
          "Restez bien, au revoir",
          "Allez bien, au revoir",
          "Comment allez-vous tous ?"
        ],
        "explain": "\"Mauya\" = you have come: welcome.",
        "explainFr": "« Mauya » = vous êtes venus : bienvenue."
      },
      {
        "id": "sn-s1c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"We are fine\" in Shona?",
        "questionFr": "Comment dit-on « Nous allons bien » en shona ?",
        "correctAnswer": "Tiripo",
        "options": [
          "Fambai zvakanaka",
          "Mauya",
          "Tiripo",
          "Ndoenda"
        ],
        "explain": "\"Ti-\" = we: tiripo = we are fine.",
        "explainFr": "« Ti- » = nous : tiripo = nous allons bien."
      },
      {
        "id": "sn-s1c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Shona?",
        "questionFr": "Comment dit-on « Je m'en vais » en shona ?",
        "correctAnswer": "Ndoenda",
        "options": [
          "Ndoenda",
          "Mhoroi mese",
          "Tiripo",
          "Fambai zvakanaka"
        ],
        "explain": "\"Ndoenda\" = I am off, I am going.",
        "explainFr": "« Ndoenda » = Je m'en vais."
      },
      {
        "id": "sn-s1c3-q13",
        "type": "multiple-choice",
        "question": "You are leaving Sekuru's home. What do you say to him?",
        "questionFr": "Tu quittes la maison de Sekuru. Que lui dis-tu ?",
        "correctAnswer": "Chisarai zvakanaka",
        "options": [
          "Chisarai zvakanaka",
          "Fambai zvakanaka",
          "Mauya",
          "Mangwanani"
        ],
        "explain": "The one who leaves says \"Chisarai zvakanaka\" (stay well); the one who stays answers \"Fambai zvakanaka\" (go well).",
        "explainFr": "Celui qui part dit « Chisarai zvakanaka » (restez bien) ; celui qui reste répond « Fambai zvakanaka » (allez bien)."
      },
      {
        "id": "sn-s1c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Stay well, goodbye\" in Shona?",
        "questionFr": "Comment dit-on « Restez bien, au revoir » en shona ?",
        "correctAnswer": "Chisarai zvakanaka",
        "options": [
          "Fambai zvakanaka",
          "Mauya",
          "Mhoroi mese",
          "Chisarai zvakanaka"
        ],
        "explain": "\"Chisarai zvakanaka\" = stay well: said by the one who leaves.",
        "explainFr": "« Chisarai zvakanaka » = restez bien : dit par celui qui part."
      },
      {
        "id": "sn-s1c3-q15",
        "type": "type-answer",
        "question": "Type \"Hello everyone\" in Shona",
        "questionFr": "Écris « Bonjour à tous » en shona",
        "correctAnswer": "Mhoroi mese",
        "explain": "\"Mese\" = all of you.",
        "explainFr": "« Mese » = vous tous."
      },
      {
        "id": "sn-s1c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Shona?",
        "questionFr": "Comment dit-on « Bienvenue » en shona ?",
        "correctAnswer": "Mauya",
        "options": [
          "Mauya",
          "Tiripo",
          "Chisarai zvakanaka",
          "Ndoenda"
        ],
        "explain": "\"Mauya\" = you have come: welcome.",
        "explainFr": "« Mauya » = vous êtes venus : bienvenue."
      },
      {
        "id": "sn-s1c3-q17",
        "type": "multiple-choice",
        "question": "Tinashe is back from Harare. What do you say?",
        "questionFr": "Tinashe revient de Harare. Que dis-tu ?",
        "correctAnswer": "Mauya",
        "options": [
          "Mauya",
          "Fambai zvakanaka",
          "Murare zvakanaka",
          "Ndine urombo"
        ],
        "explain": "\"Mauya\" = welcome. \"Ndadzoka\" = I am back.",
        "explainFr": "« Mauya » = bienvenue. « Ndadzoka » = je suis revenu.",
        "talk": {
          "who": "ugo",
          "line": "Ndadzoka!",
          "wave": true,
          "reply": "Mauya!"
        }
      },
      {
        "id": "sn-s1c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Hello everyone\" in Shona?",
        "questionFr": "Comment dit-on « Bonjour à tous » en shona ?",
        "correctAnswer": "Mhoroi mese",
        "options": [
          "Tiripo",
          "Mauya",
          "Mhoroi mese",
          "Chisarai zvakanaka"
        ],
        "explain": "\"Mese\" = all of you.",
        "explainFr": "« Mese » = vous tous."
      },
      {
        "id": "sn-s1c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Shona?",
        "questionFr": "Comment dit-on « Comment allez-vous tous ? » en shona ?",
        "correctAnswer": "Makadii mese?",
        "options": [
          "Chisarai zvakanaka",
          "Ndoenda",
          "Makadii mese?",
          "Tiripo"
        ],
        "explain": "\"Makadii mese?\" = How are you all?",
        "explainFr": "« Makadii mese? » = Comment allez-vous tous ?"
      },
      {
        "id": "sn-s1c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Go well, goodbye\" in Shona?",
        "questionFr": "Comment dit-on « Allez bien, au revoir » en shona ?",
        "correctAnswer": "Fambai zvakanaka",
        "options": [
          "Mauya",
          "Fambai zvakanaka",
          "Mhoroi mese",
          "Tiripo"
        ],
        "explain": "\"Fambai zvakanaka\" = go well: said to the one who leaves.",
        "explainFr": "« Fambai zvakanaka » = allez bien : à celui qui part."
      }
    ]
  },
  {
    "id": "sn-s1c-4",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Mhuri yako? Asking after the family",
    "titleFr": "Mhuri yako ? Demander des nouvelles de la famille",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1c4-q1",
        "type": "multiple-choice",
        "question": "Sekuru asks you something. What does he want to know?",
        "questionFr": "Sekuru te demande quelque chose. Que veut-il savoir ?",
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
          "line": "Mhuri yako yakadii?",
          "reply": "Zvakanaka!"
        }
      },
      {
        "id": "sn-s1c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Mhuri\" mean?",
        "questionFr": "Que veut dire « Mhuri » ?",
        "correctAnswer": "Family",
        "options": [
          "Sorry",
          "Your mother",
          "How is your family?",
          "Family"
        ],
        "correctAnswerFr": "Famille",
        "optionsFr": [
          "Pardon, désolé",
          "Ta mère",
          "Comment va ta famille ?",
          "Famille"
        ],
        "explain": "\"Mhuri\" = Family.",
        "explainFr": "« Mhuri » = Famille."
      },
      {
        "id": "sn-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Mhuri yako yakadii?\" mean?",
        "questionFr": "Que veut dire « Mhuri yako yakadii? » ?",
        "correctAnswer": "How is your family?",
        "options": [
          "Greet your mother for me",
          "Family",
          "How is your family?",
          "Sorry"
        ],
        "correctAnswerFr": "Comment va ta famille ?",
        "optionsFr": [
          "Salue ta mère de ma part",
          "Famille",
          "Comment va ta famille ?",
          "Pardon, désolé"
        ],
        "explain": "\"Mhuri yako yakadii?\" = How is your family?",
        "explainFr": "« Mhuri yako yakadii? » = Comment va ta famille ?"
      },
      {
        "id": "sn-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Amai vako\" mean?",
        "questionFr": "Que veut dire « Amai vako » ?",
        "correctAnswer": "Your mother",
        "options": [
          "How is your family?",
          "Family",
          "Your mother",
          "Greet your mother for me"
        ],
        "correctAnswerFr": "Ta mère",
        "optionsFr": [
          "Comment va ta famille ?",
          "Famille",
          "Ta mère",
          "Salue ta mère de ma part"
        ],
        "explain": "\"Amai vako\" = Your mother.",
        "explainFr": "« Amai vako » = Ta mère."
      },
      {
        "id": "sn-s1c4-q5",
        "type": "multiple-choice",
        "question": "Rufaro says goodbye: \"Ndikwazisirewo amai vako!\" What does she ask?",
        "questionFr": "Rufaro dit au revoir : « Ndikwazisirewo amai vako ! » Que demande-t-elle ?",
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
          "line": "Ndikwazisirewo amai vako!",
          "wave": true,
          "reply": "Hongu!"
        }
      },
      {
        "id": "sn-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndikwazisirewo amai vako\" mean?",
        "questionFr": "Que veut dire « Ndikwazisirewo amai vako » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Sorry",
          "Greet your mother for me",
          "So sorry (for your pain)",
          "Family"
        ],
        "correctAnswerFr": "Salue ta mère de ma part",
        "optionsFr": [
          "Pardon, désolé",
          "Salue ta mère de ma part",
          "Désolé (pour ta peine)",
          "Famille"
        ],
        "explain": "\"Ndikwazisirewo\" = greet for me.",
        "explainFr": "« Ndikwazisirewo » = salue de ma part."
      },
      {
        "id": "sn-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndine urombo\" mean?",
        "questionFr": "Que veut dire « Ndine urombo » ?",
        "correctAnswer": "Sorry",
        "options": [
          "How is your family?",
          "Sorry",
          "So sorry (for your pain)",
          "Greet your mother for me"
        ],
        "correctAnswerFr": "Pardon, désolé",
        "optionsFr": [
          "Comment va ta famille ?",
          "Pardon, désolé",
          "Désolé (pour ta peine)",
          "Salue ta mère de ma part"
        ],
        "explain": "\"Ndine urombo\" = Sorry.",
        "explainFr": "« Ndine urombo » = Pardon, désolé."
      },
      {
        "id": "sn-s1c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Pepi\" mean?",
        "questionFr": "Que veut dire « Pepi » ?",
        "correctAnswer": "So sorry (for your pain)",
        "options": [
          "So sorry (for your pain)",
          "Your mother",
          "Greet your mother for me",
          "Family"
        ],
        "correctAnswerFr": "Désolé (pour ta peine)",
        "optionsFr": [
          "Désolé (pour ta peine)",
          "Ta mère",
          "Salue ta mère de ma part",
          "Famille"
        ],
        "explain": "\"Pepi\" = so sorry: say it when someone falls or is hurt.",
        "explainFr": "« Pepi » = désolé : dis-le quand quelqu'un tombe ou a mal."
      },
      {
        "id": "sn-s1c4-q9",
        "type": "multiple-choice",
        "question": "Tinashe falls and hurts his knee. What do you say?",
        "questionFr": "Tinashe tombe et se fait mal au genou. Que dis-tu ?",
        "correctAnswer": "Pepi",
        "options": [
          "Pepi",
          "Ndine urombo",
          "Tatenda",
          "Mauya"
        ],
        "explain": "\"Pepi\" = so sorry, I feel for you. \"Ndine urombo\" is for your own mistake.",
        "explainFr": "« Pepi » = désolé, je compatis. « Ndine urombo » est pour ta propre erreur.",
        "talk": {
          "who": "ugo",
          "line": "Maiwe!",
          "reply": "Pepi!"
        }
      },
      {
        "id": "sn-s1c4-q10",
        "type": "type-answer",
        "question": "Type \"Family\" in Shona",
        "questionFr": "Écris « Famille » en shona",
        "correctAnswer": "Mhuri",
        "explain": "\"Mhuri\" = Family.",
        "explainFr": "« Mhuri » = Famille."
      },
      {
        "id": "sn-s1c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Family\" in Shona?",
        "questionFr": "Comment dit-on « Famille » en shona ?",
        "correctAnswer": "Mhuri",
        "options": [
          "Ndine urombo",
          "Mhuri yako yakadii?",
          "Mhuri",
          "Ndikwazisirewo amai vako"
        ],
        "explain": "\"Mhuri\" = Family.",
        "explainFr": "« Mhuri » = Famille."
      },
      {
        "id": "sn-s1c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry (for your pain)\" in Shona?",
        "questionFr": "Comment dit-on « Désolé (pour ta peine) » en shona ?",
        "correctAnswer": "Pepi",
        "options": [
          "Ndikwazisirewo amai vako",
          "Pepi",
          "Mhuri",
          "Amai vako"
        ],
        "explain": "\"Pepi\" = so sorry: say it when someone falls or is hurt.",
        "explainFr": "« Pepi » = désolé : dis-le quand quelqu'un tombe ou a mal."
      },
      {
        "id": "sn-s1c4-q13",
        "type": "multiple-choice",
        "question": "You step on Rufaro's foot. What do you say?",
        "questionFr": "Tu marches sur le pied de Rufaro. Que dis-tu ?",
        "correctAnswer": "Ndine urombo",
        "options": [
          "Ndine urombo",
          "Pepi",
          "Fambai zvakanaka",
          "Masikati"
        ]
      },
      {
        "id": "sn-s1c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Shona?",
        "questionFr": "Comment dit-on « Salue ta mère de ma part » en shona ?",
        "correctAnswer": "Ndikwazisirewo amai vako",
        "options": [
          "Ndikwazisirewo amai vako",
          "Ndine urombo",
          "Mhuri",
          "Pepi"
        ],
        "explain": "\"Ndikwazisirewo\" = greet for me.",
        "explainFr": "« Ndikwazisirewo » = salue de ma part."
      },
      {
        "id": "sn-s1c4-q15",
        "type": "type-answer",
        "question": "Type \"Your mother\" in Shona",
        "questionFr": "Écris « Ta mère » en shona",
        "correctAnswer": "Amai vako",
        "explain": "\"Amai vako\" = Your mother.",
        "explainFr": "« Amai vako » = Ta mère."
      },
      {
        "id": "sn-s1c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How is your family?\" in Shona?",
        "questionFr": "Comment dit-on « Comment va ta famille ? » en shona ?",
        "correctAnswer": "Mhuri yako yakadii?",
        "options": [
          "Mhuri yako yakadii?",
          "Amai vako",
          "Ndine urombo",
          "Ndikwazisirewo amai vako"
        ],
        "explain": "\"Mhuri yako yakadii?\" = How is your family?",
        "explainFr": "« Mhuri yako yakadii? » = Comment va ta famille ?"
      },
      {
        "id": "sn-s1c4-q17",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Ndapota, huya nemvura, mwana wangu.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Ndapota, huya nemvura, mwana wangu. »",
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
          "line": "Ndapota, huya nemvura, mwana wangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Shona?",
        "questionFr": "Comment dit-on « Pardon, désolé » en shona ?",
        "correctAnswer": "Ndine urombo",
        "options": [
          "Mhuri",
          "Ndine urombo",
          "Amai vako",
          "Mhuri yako yakadii?"
        ],
        "explain": "\"Ndine urombo\" = Sorry.",
        "explainFr": "« Ndine urombo » = Pardon, désolé."
      },
      {
        "id": "sn-s1c4-q19",
        "type": "type-answer",
        "question": "Type \"How is your family?\" in Shona",
        "questionFr": "Écris « Comment va ta famille ? » en shona",
        "correctAnswer": "Mhuri yako yakadii",
        "explain": "\"Mhuri yako yakadii?\" = How is your family?",
        "explainFr": "« Mhuri yako yakadii? » = Comment va ta famille ?"
      },
      {
        "id": "sn-s1c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Your mother\" in Shona?",
        "questionFr": "Comment dit-on « Ta mère » en shona ?",
        "correctAnswer": "Amai vako",
        "options": [
          "Amai vako",
          "Ndine urombo",
          "Mhuri yako yakadii?",
          "Mhuri"
        ],
        "explain": "\"Amai vako\" = Your mother.",
        "explainFr": "« Amai vako » = Ta mère."
      }
    ]
  },
  {
    "id": "sn-s1c-5",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1c5-q1",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Ndapota, huya nemvura, mwana wangu.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Ndapota, huya nemvura, mwana wangu. »",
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
          "line": "Ndapota, huya nemvura, mwana wangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1c5-q2",
        "type": "multiple-choice",
        "question": "What does \"Baba\" mean?",
        "questionFr": "Que veut dire « Baba » ?",
        "correctAnswer": "Father, sir",
        "options": [
          "Grandmother",
          "Clapping (to greet, to thank)",
          "Father, sir",
          "Grandfather"
        ],
        "correctAnswerFr": "Père, monsieur",
        "optionsFr": [
          "Grand-mère",
          "Applaudir (pour saluer, remercier)",
          "Père, monsieur",
          "Grand-père"
        ],
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "sn-s1c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Shona?",
        "questionFr": "Comment dit-on « Bienvenue » en shona ?",
        "correctAnswer": "Mauya",
        "options": [
          "Mauya",
          "Tiripo",
          "Chisarai zvakanaka",
          "Ndoenda"
        ],
        "explain": "\"Mauya\" = you have come: welcome.",
        "explainFr": "« Mauya » = vous êtes venus : bienvenue."
      },
      {
        "id": "sn-s1c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Mukoma\" mean?",
        "questionFr": "Que veut dire « Mukoma » ?",
        "correctAnswer": "Older brother, older sister",
        "options": [
          "Older brother, older sister",
          "Mother, madam",
          "Grandmother",
          "Grandfather"
        ],
        "correctAnswerFr": "Grand frère, grande sœur",
        "optionsFr": [
          "Grand frère, grande sœur",
          "Mère, madame",
          "Grand-mère",
          "Grand-père"
        ],
        "explain": "\"Mukoma\" = Older brother, older sister.",
        "explainFr": "« Mukoma » = Grand frère, grande sœur."
      },
      {
        "id": "sn-s1c5-q5",
        "type": "multiple-choice",
        "question": "You are leaving Sekuru's home. What do you say to him?",
        "questionFr": "Tu quittes la maison de Sekuru. Que lui dis-tu ?",
        "correctAnswer": "Chisarai zvakanaka",
        "options": [
          "Chisarai zvakanaka",
          "Fambai zvakanaka",
          "Mauya",
          "Mangwanani"
        ],
        "explain": "The one who leaves says \"Chisarai zvakanaka\" (stay well); the one who stays answers \"Fambai zvakanaka\" (go well).",
        "explainFr": "Celui qui part dit « Chisarai zvakanaka » (restez bien) ; celui qui reste répond « Fambai zvakanaka » (allez bien)."
      },
      {
        "id": "sn-s1c5-q6",
        "type": "multiple-choice",
        "question": "You hand Sekuru a cup. How do you give it?",
        "questionFr": "Tu tends une tasse à Sekuru. Comment la donnes-tu ?",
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
        "explain": "Give and take with both hands (or the right), often kneeling, to show respect.",
        "explainFr": "Donne et prends avec les deux mains (ou la droite), souvent à genoux, par respect."
      },
      {
        "id": "sn-s1c5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Hello everyone\" in Shona?",
        "questionFr": "Comment dit-on « Bonjour à tous » en shona ?",
        "correctAnswer": "Mhoroi mese",
        "options": [
          "Tiripo",
          "Mauya",
          "Mhoroi mese",
          "Chisarai zvakanaka"
        ],
        "explain": "\"Mese\" = all of you.",
        "explainFr": "« Mese » = vous tous."
      },
      {
        "id": "sn-s1c5-q8",
        "type": "multiple-choice",
        "question": "What does \"Pepi\" mean?",
        "questionFr": "Que veut dire « Pepi » ?",
        "correctAnswer": "So sorry (for your pain)",
        "options": [
          "So sorry (for your pain)",
          "Your mother",
          "Greet your mother for me",
          "Family"
        ],
        "correctAnswerFr": "Désolé (pour ta peine)",
        "optionsFr": [
          "Désolé (pour ta peine)",
          "Ta mère",
          "Salue ta mère de ma part",
          "Famille"
        ],
        "explain": "\"Pepi\" = so sorry: say it when someone falls or is hurt.",
        "explainFr": "« Pepi » = désolé : dis-le quand quelqu'un tombe ou a mal."
      },
      {
        "id": "sn-s1c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Shamwari\" mean?",
        "questionFr": "Que veut dire « Shamwari » ?",
        "correctAnswer": "Friend",
        "options": [
          "Friend",
          "Long time no see",
          "My child",
          "I am fine, and you?"
        ],
        "correctAnswerFr": "Ami",
        "optionsFr": [
          "Ami",
          "Ça fait longtemps",
          "Mon enfant",
          "Je vais bien, et vous ?"
        ],
        "explain": "\"Shamwari\" = Friend.",
        "explainFr": "« Shamwari » = Ami."
      },
      {
        "id": "sn-s1c5-q10",
        "type": "type-answer",
        "question": "Type \"I am fine, and you?\" in Shona",
        "questionFr": "Écris « Je vais bien, et vous ? » en shona",
        "correctAnswer": "Ndiripo makadiiwo",
        "explain": "The polite answer: you are fine, and you ask back.",
        "explainFr": "La réponse polie : tu vas bien, et tu retournes la question."
      },
      {
        "id": "sn-s1c5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"How is your family?\" in Shona?",
        "questionFr": "Comment dit-on « Comment va ta famille ? » en shona ?",
        "correctAnswer": "Mhuri yako yakadii?",
        "options": [
          "Mhuri yako yakadii?",
          "Amai vako",
          "Ndine urombo",
          "Ndikwazisirewo amai vako"
        ],
        "explain": "\"Mhuri yako yakadii?\" = How is your family?",
        "explainFr": "« Mhuri yako yakadii? » = Comment va ta famille ?"
      },
      {
        "id": "sn-s1c5-q12",
        "type": "multiple-choice",
        "question": "How do you greet an older man politely?",
        "questionFr": "Comment salues-tu poliment un homme plus âgé ?",
        "correctAnswer": "Makadii, Baba",
        "options": [
          "Makadii, Baba",
          "Wakadii?",
          "Mhoro, shamwari",
          "Newewo"
        ],
        "explain": "\"Wakadii?\" is for friends. For an older person: \"Makadii, Baba\" or \"Makadii, Amai\".",
        "explainFr": "« Wakadii ? » est pour les amis. Pour une personne plus âgée : « Makadii, Baba » ou « Makadii, Amai »."
      },
      {
        "id": "sn-s1c5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Grandmother\" in Shona?",
        "questionFr": "Comment dit-on « Grand-mère » en shona ?",
        "correctAnswer": "Ambuya",
        "options": [
          "Kuombera",
          "Ambuya",
          "Amai",
          "Sekuru"
        ],
        "explain": "\"Ambuya\" = Grandmother.",
        "explainFr": "« Ambuya » = Grand-mère."
      },
      {
        "id": "sn-s1c5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Go well, goodbye\" in Shona?",
        "questionFr": "Comment dit-on « Allez bien, au revoir » en shona ?",
        "correctAnswer": "Fambai zvakanaka",
        "options": [
          "Mauya",
          "Fambai zvakanaka",
          "Mhoroi mese",
          "Tiripo"
        ],
        "explain": "\"Fambai zvakanaka\" = go well: said to the one who leaves.",
        "explainFr": "« Fambai zvakanaka » = allez bien : à celui qui part."
      },
      {
        "id": "sn-s1c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Shona?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en shona ?",
        "correctAnswer": "Wanyangarika",
        "options": [
          "Makadii?",
          "Ndiripo makadiiwo?",
          "Wanyangarika",
          "Mhoroi"
        ],
        "explain": "\"Wanyangarika!\" = you disappeared! Said to someone you have not seen for a long time.",
        "explainFr": "« Wanyangarika ! » = tu as disparu ! À quelqu'un que tu n'as pas vu depuis longtemps."
      },
      {
        "id": "sn-s1c5-q16",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Mhoro, mwana wangu. Gara pasi.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Mhoro, mwana wangu. Gara pasi. »",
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
        "explain": "\"Mwana wangu\" = my child: elders call young people this. \"Gara pasi\" = sit down.",
        "explainFr": "« Mwana wangu » = mon enfant : les anciens appellent ainsi les jeunes. « Gara pasi » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Mhoro, mwana wangu. Gara pasi.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1c5-q17",
        "type": "multiple-choice",
        "question": "Tinashe's father greets you: \"Masikati!\" What do you answer?",
        "questionFr": "Le père de Tinashe te salue : « Masikati ! » Que réponds-tu ?",
        "correctAnswer": "Masikati, Baba",
        "options": [
          "Masikati, Baba",
          "Masikati, Amai",
          "Masikati, mukoma",
          "Murare zvakanaka"
        ]
      },
      {
        "id": "sn-s1c5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry (for your pain)\" in Shona?",
        "questionFr": "Comment dit-on « Désolé (pour ta peine) » en shona ?",
        "correctAnswer": "Pepi",
        "options": [
          "Ndikwazisirewo amai vako",
          "Pepi",
          "Mhuri",
          "Amai vako"
        ],
        "explain": "\"Pepi\" = so sorry: say it when someone falls or is hurt.",
        "explainFr": "« Pepi » = désolé : dis-le quand quelqu'un tombe ou a mal."
      },
      {
        "id": "sn-s1c5-q19",
        "type": "type-answer",
        "question": "Greet a room of people.",
        "questionFr": "Salue une pièce pleine de monde.",
        "correctAnswer": "Mhoroi mese"
      },
      {
        "id": "sn-s1c5-q20",
        "type": "type-answer",
        "question": "Type \"Family\" in Shona",
        "questionFr": "Écris « Famille » en shona",
        "correctAnswer": "Mhuri",
        "explain": "\"Mhuri\" = Family.",
        "explainFr": "« Mhuri » = Famille."
      }
    ]
  },
  {
    "id": "sn-s1c-6",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A visit to Sekuru Shumba",
    "titleFr": "Une visite chez Sekuru Shumba",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1c6-q1",
        "type": "multiple-choice",
        "question": "You arrive at Sekuru Shumba's home in the morning. What do you say?",
        "questionFr": "Tu arrives chez Sekuru Shumba le matin. Que dis-tu ?",
        "correctAnswer": "Mangwanani, Sekuru",
        "options": [
          "Mangwanani, Sekuru",
          "Murare zvakanaka, Sekuru",
          "Fambai zvakanaka, Sekuru",
          "Ndine urombo, Sekuru"
        ],
        "talk": {
          "who": "elder",
          "line": "Mauya, mwana wangu!",
          "wave": true
        }
      },
      {
        "id": "sn-s1c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Shona?",
        "questionFr": "Comment dit-on « Je m'en vais » en shona ?",
        "correctAnswer": "Ndoenda",
        "options": [
          "Ndoenda",
          "Mhoroi mese",
          "Tiripo",
          "Fambai zvakanaka"
        ],
        "explain": "\"Ndoenda\" = I am off, I am going.",
        "explainFr": "« Ndoenda » = Je m'en vais."
      },
      {
        "id": "sn-s1c6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Grandfather\" in Shona?",
        "questionFr": "Comment dit-on « Grand-père » en shona ?",
        "correctAnswer": "Sekuru",
        "options": [
          "Baba",
          "Kuombera",
          "Mukoma",
          "Sekuru"
        ],
        "explain": "\"Sekuru\" = grandfather, and the respect word for an old man.",
        "explainFr": "« Sekuru » = grand-père, et le mot de respect pour un vieil homme."
      },
      {
        "id": "sn-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Gara pasi, mwana wangu.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Gara pasi, mwana wangu. »",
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
        "explain": "\"Gara pasi\" = sit down.",
        "explainFr": "« Gara pasi » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Gara pasi, mwana wangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1c6-q5",
        "type": "multiple-choice",
        "question": "You hand Sekuru a cup. How do you give it?",
        "questionFr": "Tu tends une tasse à Sekuru. Comment la donnes-tu ?",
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
        "explain": "Give and take with both hands (or the right), often kneeling, to show respect.",
        "explainFr": "Donne et prends avec les deux mains (ou la droite), souvent à genoux, par respect."
      },
      {
        "id": "sn-s1c6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Shona?",
        "questionFr": "Comment dit-on « Comment allez-vous tous ? » en shona ?",
        "correctAnswer": "Makadii mese?",
        "options": [
          "Chisarai zvakanaka",
          "Ndoenda",
          "Makadii mese?",
          "Tiripo"
        ],
        "explain": "\"Makadii mese?\" = How are you all?",
        "explainFr": "« Makadii mese? » = Comment allez-vous tous ?"
      },
      {
        "id": "sn-s1c6-q7",
        "type": "multiple-choice",
        "question": "An older woman comes in: \"Mhoroi!\" What do you answer?",
        "questionFr": "Une femme âgée entre : « Mhoroi ! » Que réponds-tu ?",
        "correctAnswer": "Mhoroi, Amai",
        "options": [
          "Mhoroi, Amai",
          "Mhoroi, Baba",
          "Mhoro, mukoma",
          "Pepi"
        ]
      },
      {
        "id": "sn-s1c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Hello everyone\" in Shona?",
        "questionFr": "Comment dit-on « Bonjour à tous » en shona ?",
        "correctAnswer": "Mhoroi mese",
        "options": [
          "Tiripo",
          "Mauya",
          "Mhoroi mese",
          "Chisarai zvakanaka"
        ],
        "explain": "\"Mese\" = all of you.",
        "explainFr": "« Mese » = vous tous."
      },
      {
        "id": "sn-s1c6-q9",
        "type": "multiple-choice",
        "question": "What does \"Sekuru\" mean?",
        "questionFr": "Que veut dire « Sekuru » ?",
        "correctAnswer": "Grandfather",
        "options": [
          "Father, sir",
          "Mother, madam",
          "Grandfather",
          "Clapping (to greet, to thank)"
        ],
        "correctAnswerFr": "Grand-père",
        "optionsFr": [
          "Père, monsieur",
          "Mère, madame",
          "Grand-père",
          "Applaudir (pour saluer, remercier)"
        ],
        "explain": "\"Sekuru\" = grandfather, and the respect word for an old man.",
        "explainFr": "« Sekuru » = grand-père, et le mot de respect pour un vieil homme."
      },
      {
        "id": "sn-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Ndapota, huya nemvura.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Ndapota, huya nemvura. »",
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
          "line": "Ndapota, huya nemvura.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Hello (polite)\" in Shona?",
        "questionFr": "Comment dit-on « Bonjour (poli) » en shona ?",
        "correctAnswer": "Mhoroi",
        "options": [
          "Shamwari",
          "Mhoroi",
          "Makadii?",
          "Mwana wangu"
        ],
        "explain": "\"Mhoroi\" = hello to an elder or a group; \"mhoro\" = to a friend.",
        "explainFr": "« Mhoroi » = bonjour à un aîné ou à un groupe ; « mhoro » = à un ami."
      },
      {
        "id": "sn-s1c6-q12",
        "type": "multiple-choice",
        "question": "You are sitting and Sekuru walks in. What do you do?",
        "questionFr": "Tu es assis et Sekuru entre. Que fais-tu ?",
        "correctAnswer": "Clap softly and greet him",
        "options": [
          "Clap softly and greet him",
          "Stay seated, say nothing",
          "Leave the room",
          "Call him by his first name"
        ],
        "correctAnswerFr": "Taper doucement des mains et le saluer",
        "optionsFr": [
          "Taper doucement des mains et le saluer",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Lui dire son prénom"
        ],
        "explain": "Young people lower themselves, clap softly (kuombera) and greet: \"Mhoroi, Sekuru\".",
        "explainFr": "Les jeunes se font petits, tapent doucement des mains (kuombera) et saluent : « Mhoroi, Sekuru »."
      },
      {
        "id": "sn-s1c6-q13",
        "type": "multiple-choice",
        "question": "Sekuru tells you his leg hurts. What do you say?",
        "questionFr": "Sekuru te dit que sa jambe lui fait mal. Que dis-tu ?",
        "correctAnswer": "Pepi, Sekuru",
        "options": [
          "Pepi, Sekuru",
          "Ndine urombo, Sekuru",
          "Mauya, Sekuru",
          "Ngatiende, Sekuru"
        ]
      },
      {
        "id": "sn-s1c6-q14",
        "type": "type-answer",
        "question": "Type \"Hello everyone\" in Shona",
        "questionFr": "Écris « Bonjour à tous » en shona",
        "correctAnswer": "Mhoroi mese",
        "explain": "\"Mese\" = all of you.",
        "explainFr": "« Mese » = vous tous."
      },
      {
        "id": "sn-s1c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Wanyangarika\" mean?",
        "questionFr": "Que veut dire « Wanyangarika » ?",
        "correctAnswer": "Long time no see",
        "options": [
          "I am fine, and you?",
          "Long time no see",
          "Hello (polite)",
          "My child"
        ],
        "correctAnswerFr": "Ça fait longtemps",
        "optionsFr": [
          "Je vais bien, et vous ?",
          "Ça fait longtemps",
          "Bonjour (poli)",
          "Mon enfant"
        ],
        "explain": "\"Wanyangarika!\" = you disappeared! Said to someone you have not seen for a long time.",
        "explainFr": "« Wanyangarika ! » = tu as disparu ! À quelqu'un que tu n'as pas vu depuis longtemps."
      },
      {
        "id": "sn-s1c6-q16",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Simuka, mwana wangu.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Simuka, mwana wangu. »",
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
        "explain": "\"Simuka\" = stand up: it is time to go.",
        "explainFr": "« Simuka » = lève-toi : il est l'heure de partir.",
        "act": {
          "scene": "obi",
          "line": "Simuka, mwana wangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1c6-q17",
        "type": "type-answer",
        "question": "Type \"Family\" in Shona",
        "questionFr": "Écris « Famille » en shona",
        "correctAnswer": "Mhuri",
        "explain": "\"Mhuri\" = Family.",
        "explainFr": "« Mhuri » = Famille."
      },
      {
        "id": "sn-s1c6-q18",
        "type": "type-answer",
        "question": "Type \"Grandfather\" in Shona",
        "questionFr": "Écris « Grand-père » en shona",
        "correctAnswer": "Sekuru",
        "explain": "\"Sekuru\" = grandfather, and the respect word for an old man.",
        "explainFr": "« Sekuru » = grand-père, et le mot de respect pour un vieil homme."
      },
      {
        "id": "sn-s1c6-q19",
        "type": "multiple-choice",
        "question": "You leave. What do you say to Sekuru?",
        "questionFr": "Tu pars. Que dis-tu à Sekuru ?",
        "correctAnswer": "Chisarai zvakanaka, Sekuru",
        "options": [
          "Chisarai zvakanaka, Sekuru",
          "Mauya, Sekuru",
          "Ndine urombo, Sekuru",
          "Mangwanani, Sekuru"
        ]
      },
      {
        "id": "sn-s1c6-q20",
        "type": "multiple-choice",
        "question": "What does \"Amai\" mean?",
        "questionFr": "Que veut dire « Amai » ?",
        "correctAnswer": "Mother, madam",
        "options": [
          "Mother, madam",
          "Grandfather",
          "Older brother, older sister",
          "Clapping (to greet, to thank)"
        ],
        "correctAnswerFr": "Mère, madame",
        "optionsFr": [
          "Mère, madame",
          "Grand-père",
          "Grand frère, grande sœur",
          "Applaudir (pour saluer, remercier)"
        ],
        "explain": "\"Amai\" = mother; also how you greet any older woman.",
        "explainFr": "« Amai » = mère ; aussi pour saluer toute femme plus âgée."
      }
    ]
  },
  {
    "id": "sn-s1c-7",
    "stageId": "shona-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Sekuru's respect test",
    "titleFr": "L'épreuve du respect de Sekuru",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-s1c7-q1",
        "type": "multiple-choice",
        "question": "The elder's respect test. He offers you a plate of food. What do you do?",
        "questionFr": "L'épreuve du respect. L'ancien t'offre une assiette. Que fais-tu ?",
        "correctAnswer": "Take it with both hands and say Tatenda",
        "options": [
          "Take it with both hands and say Tatenda",
          "Grab it with one hand, saying nothing",
          "Say Fambai zvakanaka and leave",
          "Say Kwete"
        ],
        "correctAnswerFr": "La prendre des deux mains et dire Tatenda",
        "optionsFr": [
          "La prendre des deux mains et dire Tatenda",
          "L'attraper d'une main sans rien dire",
          "Dire Fambai zvakanaka et partir",
          "Dire Kwete"
        ],
        "talk": {
          "who": "elder",
          "line": "Tora, mwana wangu.",
          "wave": true,
          "reply": "Tatenda, Sekuru!"
        }
      },
      {
        "id": "sn-s1c7-m1",
        "type": "multiple-choice",
        "question": "What does \"Ndine urombo\" mean?",
        "questionFr": "Que veut dire « Ndine urombo » ?",
        "correctAnswer": "Sorry",
        "options": [
          "How is your family?",
          "Sorry",
          "So sorry (for your pain)",
          "Greet your mother for me"
        ],
        "correctAnswerFr": "Pardon, désolé",
        "optionsFr": [
          "Comment va ta famille ?",
          "Pardon, désolé",
          "Désolé (pour ta peine)",
          "Salue ta mère de ma part"
        ],
        "explain": "\"Ndine urombo\" = Sorry.",
        "explainFr": "« Ndine urombo » = Pardon, désolé."
      },
      {
        "id": "sn-s1c7-m2",
        "type": "multiple-choice",
        "question": "What does \"Mhuri yako yakadii?\" mean?",
        "questionFr": "Que veut dire « Mhuri yako yakadii? » ?",
        "correctAnswer": "How is your family?",
        "options": [
          "Greet your mother for me",
          "Family",
          "How is your family?",
          "Sorry"
        ],
        "correctAnswerFr": "Comment va ta famille ?",
        "optionsFr": [
          "Salue ta mère de ma part",
          "Famille",
          "Comment va ta famille ?",
          "Pardon, désolé"
        ],
        "explain": "\"Mhuri yako yakadii?\" = How is your family?",
        "explainFr": "« Mhuri yako yakadii? » = Comment va ta famille ?"
      },
      {
        "id": "sn-s1c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Shona?",
        "questionFr": "Comment dit-on « Père, monsieur » en shona ?",
        "correctAnswer": "Baba",
        "options": [
          "Ambuya",
          "Baba",
          "Mukoma",
          "Amai"
        ],
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "sn-s1c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Hello (polite)\" in Shona?",
        "questionFr": "Comment dit-on « Bonjour (poli) » en shona ?",
        "correctAnswer": "Mhoroi",
        "options": [
          "Shamwari",
          "Mhoroi",
          "Makadii?",
          "Mwana wangu"
        ],
        "explain": "\"Mhoroi\" = hello to an elder or a group; \"mhoro\" = to a friend.",
        "explainFr": "« Mhoroi » = bonjour à un aîné ou à un groupe ; « mhoro » = à un ami."
      },
      {
        "id": "sn-s1c7-m5",
        "type": "type-answer",
        "question": "Type \"How are you? (to an elder)\" in Shona",
        "questionFr": "Écris « Comment allez-vous ? » en shona",
        "correctAnswer": "Makadii",
        "explain": "\"Makadii?\" = how are you? to an elder or to many: ma- shows respect. \"Wakadii?\" is for a friend.",
        "explainFr": "« Makadii ? » = comment allez-vous ? à un aîné ou à plusieurs : ma- montre le respect. « Wakadii ? » est pour un ami."
      },
      {
        "id": "sn-s1c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine, and you?\" in Shona?",
        "questionFr": "Comment dit-on « Je vais bien, et vous ? » en shona ?",
        "correctAnswer": "Ndiripo makadiiwo?",
        "options": [
          "Mhoroi",
          "Ndiripo makadiiwo?",
          "Wanyangarika",
          "Mwana wangu"
        ],
        "explain": "The polite answer: you are fine, and you ask back.",
        "explainFr": "La réponse polie : tu vas bien, et tu retournes la question."
      },
      {
        "id": "sn-s1c7-m7",
        "type": "type-answer",
        "question": "Type \"How is your family?\" in Shona",
        "questionFr": "Écris « Comment va ta famille ? » en shona",
        "correctAnswer": "Mhuri yako yakadii",
        "explain": "\"Mhuri yako yakadii?\" = How is your family?",
        "explainFr": "« Mhuri yako yakadii? » = Comment va ta famille ?"
      },
      {
        "id": "sn-s1c7-m8",
        "type": "type-answer",
        "question": "Greet a room of people.",
        "questionFr": "Salue une pièce pleine de monde.",
        "correctAnswer": "Mhoroi mese"
      },
      {
        "id": "sn-s1c7-m9",
        "type": "multiple-choice",
        "question": "What does \"Mauya\" mean?",
        "questionFr": "Que veut dire « Mauya » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Welcome",
          "Stay well, goodbye",
          "Go well, goodbye",
          "How are you all?"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Bienvenue",
          "Restez bien, au revoir",
          "Allez bien, au revoir",
          "Comment allez-vous tous ?"
        ],
        "explain": "\"Mauya\" = you have come: welcome.",
        "explainFr": "« Mauya » = vous êtes venus : bienvenue."
      },
      {
        "id": "sn-s1c7-m10",
        "type": "multiple-choice",
        "question": "You are leaving Sekuru's home. What do you say to him?",
        "questionFr": "Tu quittes la maison de Sekuru. Que lui dis-tu ?",
        "correctAnswer": "Chisarai zvakanaka",
        "options": [
          "Chisarai zvakanaka",
          "Fambai zvakanaka",
          "Mauya",
          "Mangwanani"
        ],
        "explain": "The one who leaves says \"Chisarai zvakanaka\" (stay well); the one who stays answers \"Fambai zvakanaka\" (go well).",
        "explainFr": "Celui qui part dit « Chisarai zvakanaka » (restez bien) ; celui qui reste répond « Fambai zvakanaka » (allez bien)."
      },
      {
        "id": "sn-s1c7-m11",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Gara pasi, mwana wangu.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Gara pasi, mwana wangu. »",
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
        "explain": "\"Gara pasi\" = sit down.",
        "explainFr": "« Gara pasi » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Gara pasi, mwana wangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1c7-m12",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Ndapota, huya nemvura.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Ndapota, huya nemvura. »",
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
          "line": "Ndapota, huya nemvura.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-s1c7-m13",
        "type": "type-answer",
        "question": "Type \"Family\" in Shona",
        "questionFr": "Écris « Famille » en shona",
        "correctAnswer": "Mhuri",
        "explain": "\"Mhuri\" = Family.",
        "explainFr": "« Mhuri » = Famille."
      },
      {
        "id": "sn-s1c7-m14",
        "type": "type-answer",
        "question": "Type \"I am fine, and you?\" in Shona",
        "questionFr": "Écris « Je vais bien, et vous ? » en shona",
        "correctAnswer": "Ndiripo makadiiwo",
        "explain": "The polite answer: you are fine, and you ask back.",
        "explainFr": "La réponse polie : tu vas bien, et tu retournes la question."
      },
      {
        "id": "sn-s1c7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Older brother, older sister\" in Shona?",
        "questionFr": "Comment dit-on « Grand frère, grande sœur » en shona ?",
        "correctAnswer": "Mukoma",
        "options": [
          "Kuombera",
          "Sekuru",
          "Mukoma",
          "Amai"
        ],
        "explain": "\"Mukoma\" = Older brother, older sister.",
        "explainFr": "« Mukoma » = Grand frère, grande sœur."
      },
      {
        "id": "sn-s1c7-m16",
        "type": "type-answer",
        "question": "Type \"Grandfather\" in Shona",
        "questionFr": "Écris « Grand-père » en shona",
        "correctAnswer": "Sekuru",
        "explain": "\"Sekuru\" = grandfather, and the respect word for an old man.",
        "explainFr": "« Sekuru » = grand-père, et le mot de respect pour un vieil homme."
      },
      {
        "id": "sn-s1c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Shona?",
        "questionFr": "Comment dit-on « Bienvenue » en shona ?",
        "correctAnswer": "Mauya",
        "options": [
          "Mauya",
          "Tiripo",
          "Chisarai zvakanaka",
          "Ndoenda"
        ],
        "explain": "\"Mauya\" = you have come: welcome.",
        "explainFr": "« Mauya » = vous êtes venus : bienvenue."
      },
      {
        "id": "sn-s1c7-m18",
        "type": "multiple-choice",
        "question": "What does \"Ambuya\" mean?",
        "questionFr": "Que veut dire « Ambuya » ?",
        "correctAnswer": "Grandmother",
        "options": [
          "Grandfather",
          "Father, sir",
          "Older brother, older sister",
          "Grandmother"
        ],
        "correctAnswerFr": "Grand-mère",
        "optionsFr": [
          "Grand-père",
          "Père, monsieur",
          "Grand frère, grande sœur",
          "Grand-mère"
        ],
        "explain": "\"Ambuya\" = Grandmother.",
        "explainFr": "« Ambuya » = Grand-mère."
      },
      {
        "id": "sn-s1c7-q20",
        "type": "multiple-choice",
        "question": "The elder smiles: \"Uri mwana akanaka!\" What does it mean?",
        "questionFr": "L'ancien sourit : « Uri mwana akanaka ! » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Uri\" = you are, \"mwana akanaka\" = a good child. That is you now!",
        "explainFr": "« Uri » = tu es, « mwana akanaka » = un bon enfant. C'est toi maintenant !",
        "talk": {
          "who": "elder",
          "line": "Uri mwana akanaka!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // >>> stage-2 (art/lessons/shona_stage2.py)
  {
    "id": "sn-k2a-1",
    "stageId": "shona-stage-2",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Mauya! Arriving at Sekuru's dare",
    "titleFr": "Mauya ! Arriver au dare de Sekuru",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2a1-q1",
        "type": "multiple-choice",
        "question": "You reach Sekuru Shumba's home. He greets you at the dare. What does he say?",
        "questionFr": "Tu arrives chez Sekuru Shumba. Il t'accueille au dare. Que dit-il ?",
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
          "line": "Mauya, mwana wangu!",
          "wave": true,
          "reply": "Tatenda, Sekuru!"
        }
      },
      {
        "id": "sn-k2a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Dare\" mean?",
        "questionFr": "Que veut dire « Dare » ?",
        "correctAnswer": "Meeting place of the elders",
        "options": [
          "Sit down",
          "Come in",
          "Elder, older person",
          "Meeting place of the elders"
        ],
        "correctAnswerFr": "Lieu de réunion des anciens",
        "optionsFr": [
          "Assieds-toi",
          "Entre",
          "Ancien, aîné",
          "Lieu de réunion des anciens"
        ],
        "explain": "\"Dare\" = where the elders sit and talk, by the hut or under a tree.",
        "explainFr": "« Dare » = là où les anciens s'assoient et parlent, près de la case ou sous un arbre."
      },
      {
        "id": "sn-k2a1-q3",
        "type": "multiple-choice",
        "question": "What does \"Mukuru\" mean?",
        "questionFr": "Que veut dire « Mukuru » ?",
        "correctAnswer": "Elder, older person",
        "options": [
          "Sit down",
          "Meeting place of the elders",
          "Guest, visitor",
          "Elder, older person"
        ],
        "correctAnswerFr": "Ancien, aîné",
        "optionsFr": [
          "Assieds-toi",
          "Lieu de réunion des anciens",
          "Invité, visiteur",
          "Ancien, aîné"
        ],
        "explain": "\"Mukuru\" = Elder, older person.",
        "explainFr": "« Mukuru » = Ancien, aîné."
      },
      {
        "id": "sn-k2a1-q4",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Mauya. Gara pasi.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Mauya. Gara pasi. »",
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
          "line": "Mauya. Gara pasi.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2a1-q5",
        "type": "multiple-choice",
        "question": "What does \"Mauya\" mean?",
        "questionFr": "Que veut dire « Mauya » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Elder, older person",
          "Come in",
          "Welcome",
          "Guest, visitor"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Ancien, aîné",
          "Entre",
          "Bienvenue",
          "Invité, visiteur"
        ],
        "explain": "\"Mauya\" = Welcome.",
        "explainFr": "« Mauya » = Bienvenue."
      },
      {
        "id": "sn-k2a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Gara pasi\" mean?",
        "questionFr": "Que veut dire « Gara pasi » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Welcome",
          "Sit down",
          "Guest, visitor",
          "Meeting place of the elders"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Bienvenue",
          "Assieds-toi",
          "Invité, visiteur",
          "Lieu de réunion des anciens"
        ],
        "explain": "\"Gara\" = sit, stay, live; \"pasi\" = down.",
        "explainFr": "« Gara » = s'asseoir, rester, habiter ; « pasi » = en bas."
      },
      {
        "id": "sn-k2a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Muenzi\" mean?",
        "questionFr": "Que veut dire « Muenzi » ?",
        "correctAnswer": "Guest, visitor",
        "options": [
          "Guest, visitor",
          "Sit down",
          "Welcome",
          "Meeting place of the elders"
        ],
        "correctAnswerFr": "Invité, visiteur",
        "optionsFr": [
          "Invité, visiteur",
          "Assieds-toi",
          "Bienvenue",
          "Lieu de réunion des anciens"
        ],
        "explain": "\"Muenzi\" = Guest, visitor.",
        "explainFr": "« Muenzi » = Invité, visiteur."
      },
      {
        "id": "sn-k2a1-q8",
        "type": "multiple-choice",
        "question": "A guest sits down in a Shona home. What comes first?",
        "questionFr": "Un invité s'assoit dans une maison shona. Que vient-il en premier ?",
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
        "id": "sn-k2a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Pinda\" mean?",
        "questionFr": "Que veut dire « Pinda » ?",
        "correctAnswer": "Come in",
        "options": [
          "Sit down",
          "Come in",
          "Elder, older person",
          "Meeting place of the elders"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Assieds-toi",
          "Entre",
          "Ancien, aîné",
          "Lieu de réunion des anciens"
        ],
        "explain": "\"Pinda\" = Come in.",
        "explainFr": "« Pinda » = Entre."
      },
      {
        "id": "sn-k2a1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Shona?",
        "questionFr": "Comment dit-on « Bienvenue » en shona ?",
        "correctAnswer": "Mauya",
        "options": [
          "Gara pasi",
          "Mauya",
          "Pinda",
          "Dare"
        ],
        "explain": "\"Mauya\" = Welcome.",
        "explainFr": "« Mauya » = Bienvenue."
      },
      {
        "id": "sn-k2a1-q11",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Huya nemvura yemuenzi.\"",
        "questionFr": "Fais ce que dit Rufaro : « Huya nemvura yemuenzi. »",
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
        "explain": "\"Yemuenzi\" = for the guest.",
        "explainFr": "« Yemuenzi » = pour l'invité.",
        "act": {
          "scene": "obi",
          "line": "Huya nemvura yemuenzi.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2a1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Come in\" in Shona?",
        "questionFr": "Comment dit-on « Entre » en shona ?",
        "correctAnswer": "Pinda",
        "options": [
          "Pinda",
          "Mukuru",
          "Muenzi",
          "Mauya"
        ],
        "explain": "\"Pinda\" = Come in.",
        "explainFr": "« Pinda » = Entre."
      },
      {
        "id": "sn-k2a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Shona?",
        "questionFr": "Comment dit-on « Assieds-toi » en shona ?",
        "correctAnswer": "Gara pasi",
        "options": [
          "Mukuru",
          "Dare",
          "Mauya",
          "Gara pasi"
        ],
        "explain": "\"Gara\" = sit, stay, live; \"pasi\" = down.",
        "explainFr": "« Gara » = s'asseoir, rester, habiter ; « pasi » = en bas."
      },
      {
        "id": "sn-k2a1-q14",
        "type": "multiple-choice",
        "question": "Sekuru says \"Pinda!\" at the door. What does he mean?",
        "questionFr": "Sekuru dit « Pinda ! » à la porte. Que veut-il dire ?",
        "correctAnswer": "Come in",
        "options": [
          "Come in",
          "Go away",
          "Sit down",
          "Wait"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Entre",
          "Va-t-en",
          "Assieds-toi",
          "Attends"
        ],
        "talk": {
          "who": "elder",
          "line": "Pinda!",
          "wave": true
        }
      },
      {
        "id": "sn-k2a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, older person\" in Shona?",
        "questionFr": "Comment dit-on « Ancien, aîné » en shona ?",
        "correctAnswer": "Mukuru",
        "options": [
          "Muenzi",
          "Gara pasi",
          "Mukuru",
          "Pinda"
        ],
        "explain": "\"Mukuru\" = Elder, older person.",
        "explainFr": "« Mukuru » = Ancien, aîné."
      },
      {
        "id": "sn-k2a1-q16",
        "type": "type-answer",
        "question": "Type \"Meeting place of the elders\" in Shona",
        "questionFr": "Écris « Lieu de réunion des anciens » en shona",
        "correctAnswer": "Dare",
        "explain": "\"Dare\" = where the elders sit and talk, by the hut or under a tree.",
        "explainFr": "« Dare » = là où les anciens s'assoient et parlent, près de la case ou sous un arbre."
      },
      {
        "id": "sn-k2a1-q17",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Huya pano, muenzi.\"",
        "questionFr": "Fais ce que dit Rufaro : « Huya pano, muenzi. »",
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
        "explain": "Rufaro calls the guest over: you!",
        "explainFr": "Rufaro appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "Huya pano, muenzi.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Meeting place of the elders\" in Shona?",
        "questionFr": "Comment dit-on « Lieu de réunion des anciens » en shona ?",
        "correctAnswer": "Dare",
        "options": [
          "Dare",
          "Mauya",
          "Muenzi",
          "Gara pasi"
        ],
        "explain": "\"Dare\" = where the elders sit and talk, by the hut or under a tree.",
        "explainFr": "« Dare » = là où les anciens s'assoient et parlent, près de la case ou sous un arbre."
      },
      {
        "id": "sn-k2a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, visitor\" in Shona?",
        "questionFr": "Comment dit-on « Invité, visiteur » en shona ?",
        "correctAnswer": "Muenzi",
        "options": [
          "Gara pasi",
          "Mauya",
          "Pinda",
          "Muenzi"
        ],
        "explain": "\"Muenzi\" = Guest, visitor.",
        "explainFr": "« Muenzi » = Invité, visiteur."
      },
      {
        "id": "sn-k2a1-q20",
        "type": "type-answer",
        "question": "Type \"Elder, older person\" in Shona",
        "questionFr": "Écris « Ancien, aîné » en shona",
        "correctAnswer": "Mukuru",
        "explain": "\"Mukuru\" = Elder, older person.",
        "explainFr": "« Mukuru » = Ancien, aîné."
      }
    ]
  },
  {
    "id": "sn-k2a-2",
    "stageId": "shona-stage-2",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ndapota na Tatenda: please and thank you",
    "titleFr": "Ndapota na Tatenda : s'il te plaît et merci",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2a2-q1",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Ndapota, ndipe mvura, mwana wangu.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Ndapota, ndipe mvura, mwana wangu. »",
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
        "explain": "\"Ndipe mvura\" = give me water: the elder asks politely.",
        "explainFr": "« Ndipe mvura » = donne-moi de l'eau : l'ancien demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Ndapota, ndipe mvura, mwana wangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Ndinokumbira\" mean?",
        "questionFr": "Que veut dire « Ndinokumbira » ?",
        "correctAnswer": "Please, I ask you",
        "options": [
          "Thank you (for your help)",
          "Take",
          "No problem, you're welcome",
          "Please, I ask you"
        ],
        "correctAnswerFr": "Je vous en prie",
        "optionsFr": [
          "Merci (pour ton aide)",
          "Prends",
          "Pas de problème, de rien",
          "Je vous en prie"
        ],
        "explain": "\"Ndinokumbira\" = I ask: a very polite please.",
        "explainFr": "« Ndinokumbira » = je demande : un s'il te plaît très poli."
      },
      {
        "id": "sn-k2a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Maita basa\" mean?",
        "questionFr": "Que veut dire « Maita basa » ?",
        "correctAnswer": "Thank you (for your help)",
        "options": [
          "No problem, you're welcome",
          "Taro root",
          "Please, I ask you",
          "Thank you (for your help)"
        ],
        "correctAnswerFr": "Merci (pour ton aide)",
        "optionsFr": [
          "Pas de problème, de rien",
          "Taro (racine)",
          "Je vous en prie",
          "Merci (pour ton aide)"
        ],
        "explain": "\"Maita basa\" = you have done work: thank you for what you did.",
        "explainFr": "« Maita basa » = vous avez fait du travail : merci pour ce que tu as fait."
      },
      {
        "id": "sn-k2a2-q4",
        "type": "multiple-choice",
        "question": "What does \"Hazvina basa\" mean?",
        "questionFr": "Que veut dire « Hazvina basa » ?",
        "correctAnswer": "No problem, you're welcome",
        "options": [
          "Take",
          "No problem, you're welcome",
          "Please, I ask you",
          "Thank you (for your help)"
        ],
        "correctAnswerFr": "Pas de problème, de rien",
        "optionsFr": [
          "Prends",
          "Pas de problème, de rien",
          "Je vous en prie",
          "Merci (pour ton aide)"
        ],
        "explain": "\"Hazvina basa\" = No problem, you're welcome.",
        "explainFr": "« Hazvina basa » = Pas de problème, de rien."
      },
      {
        "id": "sn-k2a2-q5",
        "type": "multiple-choice",
        "question": "Sekuru says \"Maita basa!\" What do you answer?",
        "questionFr": "Sekuru dit « Maita basa ! » Que réponds-tu ?",
        "correctAnswer": "Hazvina basa",
        "options": [
          "Hazvina basa",
          "Mauya",
          "Gara pasi",
          "Ndine urombo"
        ],
        "talk": {
          "who": "elder",
          "line": "Maita basa!",
          "wave": true,
          "reply": "Hazvina basa, Sekuru!"
        }
      },
      {
        "id": "sn-k2a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Dhumbe\" mean?",
        "questionFr": "Que veut dire « Dhumbe » ?",
        "correctAnswer": "Taro root",
        "options": [
          "Bring me",
          "No problem, you're welcome",
          "Taro root",
          "Thank you (for your help)"
        ],
        "correctAnswerFr": "Taro (racine)",
        "optionsFr": [
          "Apporte-moi",
          "Pas de problème, de rien",
          "Taro (racine)",
          "Merci (pour ton aide)"
        ],
        "explain": "\"Dhumbe\" (plural madhumbe) = taro, a root eaten boiled.",
        "explainFr": "« Dhumbe » (pluriel madhumbe) = le taro, une racine qu'on mange bouillie."
      },
      {
        "id": "sn-k2a2-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndiunzire\" mean?",
        "questionFr": "Que veut dire « Ndiunzire » ?",
        "correctAnswer": "Bring me",
        "options": [
          "Take",
          "Please, I ask you",
          "Bring me",
          "Taro root"
        ],
        "correctAnswerFr": "Apporte-moi",
        "optionsFr": [
          "Prends",
          "Je vous en prie",
          "Apporte-moi",
          "Taro (racine)"
        ],
        "explain": "\"Ndiunzire\" = Bring me.",
        "explainFr": "« Ndiunzire » = Apporte-moi."
      },
      {
        "id": "sn-k2a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Tora\" mean?",
        "questionFr": "Que veut dire « Tora » ?",
        "correctAnswer": "Take",
        "options": [
          "Please, I ask you",
          "No problem, you're welcome",
          "Take",
          "Taro root"
        ],
        "correctAnswerFr": "Prends",
        "optionsFr": [
          "Je vous en prie",
          "Pas de problème, de rien",
          "Prends",
          "Taro (racine)"
        ],
        "explain": "\"Tora\" = Take.",
        "explainFr": "« Tora » = Prends."
      },
      {
        "id": "sn-k2a2-q9",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Ndapota, ndiunzire dhumbe.\"",
        "questionFr": "Fais ce que dit Rufaro : « Ndapota, ndiunzire dhumbe. »",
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
        "explain": "\"Ndiunzire dhumbe\" = bring me the taro.",
        "explainFr": "« Ndiunzire dhumbe » = apporte-moi le taro.",
        "act": {
          "scene": "obi",
          "line": "Ndapota, ndiunzire dhumbe.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2a2-q10",
        "type": "type-answer",
        "question": "Type \"No problem, you're welcome\" in Shona",
        "questionFr": "Écris « Pas de problème, de rien » en shona",
        "correctAnswer": "Hazvina basa",
        "explain": "\"Hazvina basa\" = No problem, you're welcome.",
        "explainFr": "« Hazvina basa » = Pas de problème, de rien."
      },
      {
        "id": "sn-k2a2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Please, I ask you\" in Shona?",
        "questionFr": "Comment dit-on « Je vous en prie » en shona ?",
        "correctAnswer": "Ndinokumbira",
        "options": [
          "Maita basa",
          "Ndinokumbira",
          "Tora",
          "Hazvina basa"
        ],
        "explain": "\"Ndinokumbira\" = I ask: a very polite please.",
        "explainFr": "« Ndinokumbira » = je demande : un s'il te plaît très poli."
      },
      {
        "id": "sn-k2a2-q12",
        "type": "type-answer",
        "question": "Type \"Please, I ask you\" in Shona",
        "questionFr": "Écris « Je vous en prie » en shona",
        "correctAnswer": "Ndinokumbira",
        "explain": "\"Ndinokumbira\" = I ask: a very polite please.",
        "explainFr": "« Ndinokumbira » = je demande : un s'il te plaît très poli."
      },
      {
        "id": "sn-k2a2-q13",
        "type": "multiple-choice",
        "question": "Tinashe hands you a taro root: \"Tora!\" What does he mean?",
        "questionFr": "Tinashe te tend un taro : « Tora ! » Que veut-il dire ?",
        "correctAnswer": "Take it",
        "options": [
          "Take it",
          "Throw it",
          "Cook it",
          "Sell it"
        ],
        "correctAnswerFr": "Prends-le",
        "optionsFr": [
          "Prends-le",
          "Lance-le",
          "Cuis-le",
          "Vends-le"
        ],
        "talk": {
          "who": "ugo",
          "line": "Tora!",
          "reply": "Tatenda!"
        }
      },
      {
        "id": "sn-k2a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Take\" in Shona?",
        "questionFr": "Comment dit-on « Prends » en shona ?",
        "correctAnswer": "Tora",
        "options": [
          "Maita basa",
          "Hazvina basa",
          "Ndiunzire",
          "Tora"
        ],
        "explain": "\"Tora\" = Take.",
        "explainFr": "« Tora » = Prends."
      },
      {
        "id": "sn-k2a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Bring me\" in Shona?",
        "questionFr": "Comment dit-on « Apporte-moi » en shona ?",
        "correctAnswer": "Ndiunzire",
        "options": [
          "Dhumbe",
          "Hazvina basa",
          "Ndinokumbira",
          "Ndiunzire"
        ],
        "explain": "\"Ndiunzire\" = Bring me.",
        "explainFr": "« Ndiunzire » = Apporte-moi."
      },
      {
        "id": "sn-k2a2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"No problem, you're welcome\" in Shona?",
        "questionFr": "Comment dit-on « Pas de problème, de rien » en shona ?",
        "correctAnswer": "Hazvina basa",
        "options": [
          "Ndinokumbira",
          "Maita basa",
          "Hazvina basa",
          "Ndiunzire"
        ],
        "explain": "\"Hazvina basa\" = No problem, you're welcome.",
        "explainFr": "« Hazvina basa » = Pas de problème, de rien."
      },
      {
        "id": "sn-k2a2-q17",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Ndinokumbira, tora tswanda yangu.\"",
        "questionFr": "Fais ce que dit Rufaro : « Ndinokumbira, tora tswanda yangu. »",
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
          "line": "Ndinokumbira, tora tswanda yangu.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2a2-q18",
        "type": "type-answer",
        "question": "Type \"Thank you (for your help)\" in Shona",
        "questionFr": "Écris « Merci (pour ton aide) » en shona",
        "correctAnswer": "Maita basa",
        "explain": "\"Maita basa\" = you have done work: thank you for what you did.",
        "explainFr": "« Maita basa » = vous avez fait du travail : merci pour ce que tu as fait."
      },
      {
        "id": "sn-k2a2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you (for your help)\" in Shona?",
        "questionFr": "Comment dit-on « Merci (pour ton aide) » en shona ?",
        "correctAnswer": "Maita basa",
        "options": [
          "Hazvina basa",
          "Maita basa",
          "Ndinokumbira",
          "Dhumbe"
        ],
        "explain": "\"Maita basa\" = you have done work: thank you for what you did.",
        "explainFr": "« Maita basa » = vous avez fait du travail : merci pour ce que tu as fait."
      },
      {
        "id": "sn-k2a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Taro root\" in Shona?",
        "questionFr": "Comment dit-on « Taro (racine) » en shona ?",
        "correctAnswer": "Dhumbe",
        "options": [
          "Maita basa",
          "Ndiunzire",
          "Dhumbe",
          "Tora"
        ],
        "explain": "\"Dhumbe\" (plural madhumbe) = taro, a root eaten boiled.",
        "explainFr": "« Dhumbe » (pluriel madhumbe) = le taro, une racine qu'on mange bouillie."
      }
    ]
  },
  {
    "id": "sn-k2a-3",
    "stageId": "shona-stage-2",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ndine urombo! Saying sorry",
    "titleFr": "Ndine urombo ! Demander pardon",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2a3-q1",
        "type": "multiple-choice",
        "question": "What does \"Ndine urombo\" mean?",
        "questionFr": "Que veut dire « Ndine urombo » ?",
        "correctAnswer": "Sorry",
        "options": [
          "It fell",
          "I am hurt",
          "Sorry",
          "Do not worry"
        ],
        "correctAnswerFr": "Pardon, désolé",
        "optionsFr": [
          "Ça est tombé",
          "J'ai mal",
          "Pardon, désolé",
          "Ne t'inquiète pas"
        ],
        "explain": "\"Ndine urombo\" = Sorry.",
        "explainFr": "« Ndine urombo » = Pardon, désolé."
      },
      {
        "id": "sn-k2a3-q2",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Tswanda yadonha! Ndapota, nhonga tswanda.\"",
        "questionFr": "Fais ce que dit Rufaro : « Tswanda yadonha! Ndapota, nhonga tswanda. »",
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
        "explain": "\"Yadonha\" = it fell; \"nhonga\" = pick up.",
        "explainFr": "« Yadonha » = c'est tombé ; « nhonga » = ramasse.",
        "act": {
          "scene": "obi",
          "line": "Tswanda yadonha! Ndapota, nhonga tswanda.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ndakanganisa\" mean?",
        "questionFr": "Que veut dire « Ndakanganisa » ?",
        "correctAnswer": "I made a mistake",
        "options": [
          "It fell",
          "I am hurt",
          "So sorry",
          "I made a mistake"
        ],
        "correctAnswerFr": "Je me suis trompé",
        "optionsFr": [
          "Ça est tombé",
          "J'ai mal",
          "Vraiment désolé",
          "Je me suis trompé"
        ],
        "explain": "\"Nda-kanganisa\" = I spoiled it, I got it wrong.",
        "explainFr": "« Nda-kanganisa » = j'ai gâché, je me suis trompé."
      },
      {
        "id": "sn-k2a3-q4",
        "type": "multiple-choice",
        "question": "What does \"Yadonha\" mean?",
        "questionFr": "Que veut dire « Yadonha » ?",
        "correctAnswer": "It fell",
        "options": [
          "It fell",
          "I made a mistake",
          "Sorry",
          "Do not worry"
        ],
        "correctAnswerFr": "Ça est tombé",
        "optionsFr": [
          "Ça est tombé",
          "Je me suis trompé",
          "Pardon, désolé",
          "Ne t'inquiète pas"
        ],
        "explain": "\"Yadonha\" = It fell.",
        "explainFr": "« Yadonha » = Ça est tombé."
      },
      {
        "id": "sn-k2a3-q5",
        "type": "multiple-choice",
        "question": "You knock over Sekuru's cup. What do you say?",
        "questionFr": "Tu renverses la tasse de Sekuru. Que dis-tu ?",
        "correctAnswer": "Ndine urombo, Sekuru",
        "options": [
          "Ndine urombo, Sekuru",
          "Pepi chaizvo, Sekuru",
          "Mauya, Sekuru",
          "Pinda, Sekuru"
        ],
        "explain": "Your own mistake: \"Ndine urombo\" = I am sorry. \"Pepi\" is for someone else's pain.",
        "explainFr": "Ta propre erreur : « Ndine urombo » = je suis désolé. « Pepi » est pour la peine d'un autre."
      },
      {
        "id": "sn-k2a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndarwadziwa\" mean?",
        "questionFr": "Que veut dire « Ndarwadziwa » ?",
        "correctAnswer": "I am hurt",
        "options": [
          "I am hurt",
          "It fell",
          "Do not worry",
          "I made a mistake"
        ],
        "correctAnswerFr": "J'ai mal",
        "optionsFr": [
          "J'ai mal",
          "Ça est tombé",
          "Ne t'inquiète pas",
          "Je me suis trompé"
        ],
        "explain": "\"Ndarwadziwa\" = I am hurt.",
        "explainFr": "« Ndarwadziwa » = J'ai mal."
      },
      {
        "id": "sn-k2a3-q7",
        "type": "multiple-choice",
        "question": "What does \"Usanetseke\" mean?",
        "questionFr": "Que veut dire « Usanetseke » ?",
        "correctAnswer": "Do not worry",
        "options": [
          "Do not worry",
          "I made a mistake",
          "I am hurt",
          "So sorry"
        ],
        "correctAnswerFr": "Ne t'inquiète pas",
        "optionsFr": [
          "Ne t'inquiète pas",
          "Je me suis trompé",
          "J'ai mal",
          "Vraiment désolé"
        ],
        "explain": "\"Usanetseke\" = do not trouble yourself, never mind.",
        "explainFr": "« Usanetseke » = ne te tracasse pas, ce n'est rien."
      },
      {
        "id": "sn-k2a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Pepi chaizvo\" mean?",
        "questionFr": "Que veut dire « Pepi chaizvo » ?",
        "correctAnswer": "So sorry",
        "options": [
          "I am hurt",
          "So sorry",
          "I made a mistake",
          "Do not worry"
        ],
        "correctAnswerFr": "Vraiment désolé",
        "optionsFr": [
          "J'ai mal",
          "Vraiment désolé",
          "Je me suis trompé",
          "Ne t'inquiète pas"
        ],
        "explain": "\"Pepi chaizvo\" = So sorry.",
        "explainFr": "« Pepi chaizvo » = Vraiment désolé."
      },
      {
        "id": "sn-k2a3-q9",
        "type": "multiple-choice",
        "question": "Sekuru answers \"Usanetseke, hazvina basa.\" What does he mean?",
        "questionFr": "Sekuru répond « Usanetseke, hazvina basa. » Que veut-il dire ?",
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
          "line": "Usanetseke, hazvina basa."
        }
      },
      {
        "id": "sn-k2a3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Shona?",
        "questionFr": "Comment dit-on « Pardon, désolé » en shona ?",
        "correctAnswer": "Ndine urombo",
        "options": [
          "Pepi chaizvo",
          "Ndarwadziwa",
          "Ndakanganisa",
          "Ndine urombo"
        ],
        "explain": "\"Ndine urombo\" = Sorry.",
        "explainFr": "« Ndine urombo » = Pardon, désolé."
      },
      {
        "id": "sn-k2a3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Do not worry\" in Shona?",
        "questionFr": "Comment dit-on « Ne t'inquiète pas » en shona ?",
        "correctAnswer": "Usanetseke",
        "options": [
          "Ndine urombo",
          "Pepi chaizvo",
          "Usanetseke",
          "Ndakanganisa"
        ],
        "explain": "\"Usanetseke\" = do not trouble yourself, never mind.",
        "explainFr": "« Usanetseke » = ne te tracasse pas, ce n'est rien."
      },
      {
        "id": "sn-k2a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I am hurt\" in Shona?",
        "questionFr": "Comment dit-on « J'ai mal » en shona ?",
        "correctAnswer": "Ndarwadziwa",
        "options": [
          "Ndarwadziwa",
          "Ndine urombo",
          "Yadonha",
          "Usanetseke"
        ],
        "explain": "\"Ndarwadziwa\" = I am hurt.",
        "explainFr": "« Ndarwadziwa » = J'ai mal."
      },
      {
        "id": "sn-k2a3-q13",
        "type": "multiple-choice",
        "question": "You gave the wrong answer. What do you say?",
        "questionFr": "Tu as donné la mauvaise réponse. Que dis-tu ?",
        "correctAnswer": "Ndakanganisa",
        "options": [
          "Ndakanganisa",
          "Yadonha",
          "Pinda",
          "Tora"
        ]
      },
      {
        "id": "sn-k2a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Shona?",
        "questionFr": "Comment dit-on « Je me suis trompé » en shona ?",
        "correctAnswer": "Ndakanganisa",
        "options": [
          "Ndine urombo",
          "Usanetseke",
          "Ndarwadziwa",
          "Ndakanganisa"
        ],
        "explain": "\"Nda-kanganisa\" = I spoiled it, I got it wrong.",
        "explainFr": "« Nda-kanganisa » = j'ai gâché, je me suis trompé."
      },
      {
        "id": "sn-k2a3-q15",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Shona",
        "questionFr": "Écris « Je me suis trompé » en shona",
        "correctAnswer": "Ndakanganisa",
        "explain": "\"Nda-kanganisa\" = I spoiled it, I got it wrong.",
        "explainFr": "« Nda-kanganisa » = j'ai gâché, je me suis trompé."
      },
      {
        "id": "sn-k2a3-q16",
        "type": "type-answer",
        "question": "Type \"It fell\" in Shona",
        "questionFr": "Écris « Ça est tombé » en shona",
        "correctAnswer": "Yadonha",
        "explain": "\"Yadonha\" = It fell.",
        "explainFr": "« Yadonha » = Ça est tombé."
      },
      {
        "id": "sn-k2a3-q17",
        "type": "multiple-choice",
        "question": "Rufaro cut her finger in the kitchen. What do you say?",
        "questionFr": "Rufaro s'est coupé le doigt à la cuisine. Que dis-tu ?",
        "correctAnswer": "Pepi chaizvo",
        "options": [
          "Pepi chaizvo",
          "Ndakanganisa",
          "Hazvina basa",
          "Pinda"
        ],
        "talk": {
          "who": "ada",
          "line": "Ndarwadziwa!",
          "reply": "Pepi chaizvo!"
        }
      },
      {
        "id": "sn-k2a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"It fell\" in Shona?",
        "questionFr": "Comment dit-on « Ça est tombé » en shona ?",
        "correctAnswer": "Yadonha",
        "options": [
          "Yadonha",
          "Pepi chaizvo",
          "Usanetseke",
          "Ndakanganisa"
        ],
        "explain": "\"Yadonha\" = It fell.",
        "explainFr": "« Yadonha » = Ça est tombé."
      },
      {
        "id": "sn-k2a3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry\" in Shona?",
        "questionFr": "Comment dit-on « Vraiment désolé » en shona ?",
        "correctAnswer": "Pepi chaizvo",
        "options": [
          "Pepi chaizvo",
          "Ndarwadziwa",
          "Ndakanganisa",
          "Yadonha"
        ],
        "explain": "\"Pepi chaizvo\" = So sorry.",
        "explainFr": "« Pepi chaizvo » = Vraiment désolé."
      },
      {
        "id": "sn-k2a3-q20",
        "type": "type-answer",
        "question": "Type \"Sorry\" in Shona",
        "questionFr": "Écris « Pardon, désolé » en shona",
        "correctAnswer": "Ndine urombo",
        "explain": "\"Ndine urombo\" = Sorry.",
        "explainFr": "« Ndine urombo » = Pardon, désolé."
      }
    ]
  },
  {
    "id": "sn-k2a-4",
    "stageId": "shona-stage-2",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Huya! Enda! Farai's ngoma and the dance",
    "titleFr": "Huya ! Enda ! Le ngoma de Farai et la danse",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2a4-q1",
        "type": "multiple-choice",
        "question": "Farai beats the ngoma and calls \"Ngatitambe!\" What does he want?",
        "questionFr": "Farai frappe le ngoma et crie « Ngatitambe ! » Que veut-il ?",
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
        "explain": "\"Ngatitambe\" = let us dance. The Mbende Jerusarema dance and mbira music are on the UNESCO heritage lists.",
        "explainFr": "« Ngatitambe » = dansons. La danse Mbende Jerusarema et la musique mbira sont au patrimoine de l'UNESCO."
      },
      {
        "id": "sn-k2a4-q2",
        "type": "multiple-choice",
        "question": "What does \"Ngoma\" mean?",
        "questionFr": "Que veut dire « Ngoma » ?",
        "correctAnswer": "Drum",
        "options": [
          "Come",
          "Music",
          "Drum",
          "Go"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "Viens",
          "Musique",
          "Tambour",
          "Va"
        ],
        "explain": "\"Ngoma\" = Drum.",
        "explainFr": "« Ngoma » = Tambour."
      },
      {
        "id": "sn-k2a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Tamba\" mean?",
        "questionFr": "Que veut dire « Tamba » ?",
        "correctAnswer": "Dance, play",
        "options": [
          "Dance, play",
          "Come",
          "Mbira, thumb piano",
          "Music"
        ],
        "correctAnswerFr": "Danse, joue",
        "optionsFr": [
          "Danse, joue",
          "Viens",
          "Mbira, piano à pouces",
          "Musique"
        ],
        "explain": "\"Tamba\" = dance! \"Ngatitambe\" = let us dance.",
        "explainFr": "« Tamba » = danse ! « Ngatitambe » = dansons."
      },
      {
        "id": "sn-k2a4-q4",
        "type": "multiple-choice",
        "question": "Do what Farai says: \"Simuka!\"",
        "questionFr": "Fais ce que dit Farai : « Simuka! »",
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
        "explain": "\"Simuka\" = stand up.",
        "explainFr": "« Simuka » = lève-toi.",
        "act": {
          "scene": "obi",
          "line": "Simuka!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "sn-k2a4-q5",
        "type": "multiple-choice",
        "question": "What does \"Mbira\" mean?",
        "questionFr": "Que veut dire « Mbira » ?",
        "correctAnswer": "Mbira, thumb piano",
        "options": [
          "Go",
          "Stand up",
          "Drum",
          "Mbira, thumb piano"
        ],
        "correctAnswerFr": "Mbira, piano à pouces",
        "optionsFr": [
          "Va",
          "Lève-toi",
          "Tambour",
          "Mbira, piano à pouces"
        ],
        "explain": "\"Mbira\" = metal keys on a wooden board, played with the thumbs.",
        "explainFr": "« Mbira » = des lames de métal sur une planche, jouées avec les pouces."
      },
      {
        "id": "sn-k2a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Mimhanzi\" mean?",
        "questionFr": "Que veut dire « Mimhanzi » ?",
        "correctAnswer": "Music",
        "options": [
          "Music",
          "Go",
          "Stand up",
          "Come"
        ],
        "correctAnswerFr": "Musique",
        "optionsFr": [
          "Musique",
          "Va",
          "Lève-toi",
          "Viens"
        ],
        "explain": "\"Mimhanzi\" = Music.",
        "explainFr": "« Mimhanzi » = Musique."
      },
      {
        "id": "sn-k2a4-q7",
        "type": "multiple-choice",
        "question": "Do what Farai says: \"Huya pano!\"",
        "questionFr": "Fais ce que dit Farai : « Huya pano! »",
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
        "explain": "\"Huya pano\" = come here.",
        "explainFr": "« Huya pano » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Huya pano!",
          "npc": "obinna"
        }
      },
      {
        "id": "sn-k2a4-q8",
        "type": "multiple-choice",
        "question": "What does \"Simuka\" mean?",
        "questionFr": "Que veut dire « Simuka » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Stand up",
          "Go",
          "Come",
          "Music"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Lève-toi",
          "Va",
          "Viens",
          "Musique"
        ],
        "explain": "\"Simuka\" = Stand up.",
        "explainFr": "« Simuka » = Lève-toi."
      },
      {
        "id": "sn-k2a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Huya\" mean?",
        "questionFr": "Que veut dire « Huya » ?",
        "correctAnswer": "Come",
        "options": [
          "Stand up",
          "Drum",
          "Come",
          "Mbira, thumb piano"
        ],
        "correctAnswerFr": "Viens",
        "optionsFr": [
          "Lève-toi",
          "Tambour",
          "Viens",
          "Mbira, piano à pouces"
        ],
        "explain": "\"Huya\" = Come.",
        "explainFr": "« Huya » = Viens."
      },
      {
        "id": "sn-k2a4-q10",
        "type": "multiple-choice",
        "question": "Do what Farai says: \"Enda kurudyi!\"",
        "questionFr": "Fais ce que dit Farai : « Enda kurudyi! »",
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
        "explain": "\"Kurudyi\" = to the right.",
        "explainFr": "« Kurudyi » = à droite.",
        "act": {
          "scene": "obi",
          "line": "Enda kurudyi!",
          "npc": "obinna"
        }
      },
      {
        "id": "sn-k2a4-q11",
        "type": "multiple-choice",
        "question": "What does \"Enda\" mean?",
        "questionFr": "Que veut dire « Enda » ?",
        "correctAnswer": "Go",
        "options": [
          "Stand up",
          "Go",
          "Mbira, thumb piano",
          "Music"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "Lève-toi",
          "Va",
          "Mbira, piano à pouces",
          "Musique"
        ],
        "explain": "\"Enda\" = Go.",
        "explainFr": "« Enda » = Va."
      },
      {
        "id": "sn-k2a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Come\" in Shona?",
        "questionFr": "Comment dit-on « Viens » en shona ?",
        "correctAnswer": "Huya",
        "options": [
          "Ngoma",
          "Tamba",
          "Mimhanzi",
          "Huya"
        ],
        "explain": "\"Huya\" = Come.",
        "explainFr": "« Huya » = Viens."
      },
      {
        "id": "sn-k2a4-q13",
        "type": "multiple-choice",
        "question": "Do what Farai says: \"Enda kuruboshwe!\"",
        "questionFr": "Fais ce que dit Farai : « Enda kuruboshwe! »",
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
        "explain": "\"Kuruboshwe\" = to the left.",
        "explainFr": "« Kuruboshwe » = à gauche.",
        "act": {
          "scene": "obi",
          "line": "Enda kuruboshwe!",
          "npc": "obinna"
        }
      },
      {
        "id": "sn-k2a4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Mbira, thumb piano\" in Shona?",
        "questionFr": "Comment dit-on « Mbira, piano à pouces » en shona ?",
        "correctAnswer": "Mbira",
        "options": [
          "Mimhanzi",
          "Mbira",
          "Simuka",
          "Huya"
        ],
        "explain": "\"Mbira\" = metal keys on a wooden board, played with the thumbs.",
        "explainFr": "« Mbira » = des lames de métal sur une planche, jouées avec les pouces."
      },
      {
        "id": "sn-k2a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Music\" in Shona?",
        "questionFr": "Comment dit-on « Musique » en shona ?",
        "correctAnswer": "Mimhanzi",
        "options": [
          "Mimhanzi",
          "Mbira",
          "Huya",
          "Tamba"
        ],
        "explain": "\"Mimhanzi\" = Music.",
        "explainFr": "« Mimhanzi » = Musique."
      },
      {
        "id": "sn-k2a4-q16",
        "type": "multiple-choice",
        "question": "Do what Farai says: \"Tamba Jerusarema!\"",
        "questionFr": "Fais ce que dit Farai : « Tamba Jerusarema! »",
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
        "explain": "\"Tamba Jerusarema!\" = dance the Jerusarema!",
        "explainFr": "« Tamba Jerusarema ! » = danse le Jerusarema !",
        "act": {
          "scene": "obi",
          "line": "Tamba Jerusarema!",
          "npc": "obinna"
        }
      },
      {
        "id": "sn-k2a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Drum\" in Shona?",
        "questionFr": "Comment dit-on « Tambour » en shona ?",
        "correctAnswer": "Ngoma",
        "options": [
          "Simuka",
          "Ngoma",
          "Enda",
          "Huya"
        ],
        "explain": "\"Ngoma\" = Drum.",
        "explainFr": "« Ngoma » = Tambour."
      },
      {
        "id": "sn-k2a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Dance, play\" in Shona?",
        "questionFr": "Comment dit-on « Danse, joue » en shona ?",
        "correctAnswer": "Tamba",
        "options": [
          "Mbira",
          "Tamba",
          "Ngoma",
          "Huya"
        ],
        "explain": "\"Tamba\" = dance! \"Ngatitambe\" = let us dance.",
        "explainFr": "« Tamba » = danse ! « Ngatitambe » = dansons."
      },
      {
        "id": "sn-k2a4-q19",
        "type": "multiple-choice",
        "question": "Do what Farai says: \"Zvakanaka! Zvino gara pasi.\"",
        "questionFr": "Fais ce que dit Farai : « Zvakanaka! Zvino gara pasi. »",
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
        "explain": "\"Zvino\" = now.",
        "explainFr": "« Zvino » = maintenant.",
        "act": {
          "scene": "obi",
          "line": "Zvakanaka! Zvino gara pasi.",
          "npc": "obinna"
        }
      },
      {
        "id": "sn-k2a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Shona?",
        "questionFr": "Comment dit-on « Lève-toi » en shona ?",
        "correctAnswer": "Simuka",
        "options": [
          "Huya",
          "Mimhanzi",
          "Ngoma",
          "Simuka"
        ],
        "explain": "\"Simuka\" = Stand up.",
        "explainFr": "« Simuka » = Lève-toi."
      }
    ]
  },
  {
    "id": "sn-k2a-5",
    "stageId": "shona-stage-2",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the dare chest",
    "titleFr": "Révision : le coffre du dare",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2a5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Drum\" in Shona?",
        "questionFr": "Comment dit-on « Tambour » en shona ?",
        "correctAnswer": "Ngoma",
        "options": [
          "Simuka",
          "Ngoma",
          "Enda",
          "Huya"
        ],
        "explain": "\"Ngoma\" = Drum.",
        "explainFr": "« Ngoma » = Tambour."
      },
      {
        "id": "sn-k2a5-q2",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Ndapota, ndipe mvura, mwana wangu.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Ndapota, ndipe mvura, mwana wangu. »",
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
        "explain": "\"Ndipe mvura\" = give me water: the elder asks politely.",
        "explainFr": "« Ndipe mvura » = donne-moi de l'eau : l'ancien demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Ndapota, ndipe mvura, mwana wangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2a5-q3",
        "type": "multiple-choice",
        "question": "What does \"Mauya\" mean?",
        "questionFr": "Que veut dire « Mauya » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Elder, older person",
          "Come in",
          "Welcome",
          "Guest, visitor"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Ancien, aîné",
          "Entre",
          "Bienvenue",
          "Invité, visiteur"
        ],
        "explain": "\"Mauya\" = Welcome.",
        "explainFr": "« Mauya » = Bienvenue."
      },
      {
        "id": "sn-k2a5-q4",
        "type": "multiple-choice",
        "question": "What does \"Ndine urombo\" mean?",
        "questionFr": "Que veut dire « Ndine urombo » ?",
        "correctAnswer": "Sorry",
        "options": [
          "It fell",
          "I am hurt",
          "Sorry",
          "Do not worry"
        ],
        "correctAnswerFr": "Pardon, désolé",
        "optionsFr": [
          "Ça est tombé",
          "J'ai mal",
          "Pardon, désolé",
          "Ne t'inquiète pas"
        ],
        "explain": "\"Ndine urombo\" = Sorry.",
        "explainFr": "« Ndine urombo » = Pardon, désolé."
      },
      {
        "id": "sn-k2a5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Do not worry\" in Shona?",
        "questionFr": "Comment dit-on « Ne t'inquiète pas » en shona ?",
        "correctAnswer": "Usanetseke",
        "options": [
          "Ndine urombo",
          "Pepi chaizvo",
          "Usanetseke",
          "Ndakanganisa"
        ],
        "explain": "\"Usanetseke\" = do not trouble yourself, never mind.",
        "explainFr": "« Usanetseke » = ne te tracasse pas, ce n'est rien."
      },
      {
        "id": "sn-k2a5-q6",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Tswanda yadonha! Ndapota, nhonga tswanda.\"",
        "questionFr": "Fais ce que dit Rufaro : « Tswanda yadonha! Ndapota, nhonga tswanda. »",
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
        "explain": "\"Yadonha\" = it fell; \"nhonga\" = pick up.",
        "explainFr": "« Yadonha » = c'est tombé ; « nhonga » = ramasse.",
        "act": {
          "scene": "obi",
          "line": "Tswanda yadonha! Ndapota, nhonga tswanda.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2a5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Meeting place of the elders\" in Shona?",
        "questionFr": "Comment dit-on « Lieu de réunion des anciens » en shona ?",
        "correctAnswer": "Dare",
        "options": [
          "Dare",
          "Mauya",
          "Muenzi",
          "Gara pasi"
        ],
        "explain": "\"Dare\" = where the elders sit and talk, by the hut or under a tree.",
        "explainFr": "« Dare » = là où les anciens s'assoient et parlent, près de la case ou sous un arbre."
      },
      {
        "id": "sn-k2a5-q8",
        "type": "multiple-choice",
        "question": "What does \"Hazvina basa\" mean?",
        "questionFr": "Que veut dire « Hazvina basa » ?",
        "correctAnswer": "No problem, you're welcome",
        "options": [
          "Take",
          "No problem, you're welcome",
          "Please, I ask you",
          "Thank you (for your help)"
        ],
        "correctAnswerFr": "Pas de problème, de rien",
        "optionsFr": [
          "Prends",
          "Pas de problème, de rien",
          "Je vous en prie",
          "Merci (pour ton aide)"
        ],
        "explain": "\"Hazvina basa\" = No problem, you're welcome.",
        "explainFr": "« Hazvina basa » = Pas de problème, de rien."
      },
      {
        "id": "sn-k2a5-q9",
        "type": "multiple-choice",
        "question": "What does \"Maita basa\" mean?",
        "questionFr": "Que veut dire « Maita basa » ?",
        "correctAnswer": "Thank you (for your help)",
        "options": [
          "No problem, you're welcome",
          "Taro root",
          "Please, I ask you",
          "Thank you (for your help)"
        ],
        "correctAnswerFr": "Merci (pour ton aide)",
        "optionsFr": [
          "Pas de problème, de rien",
          "Taro (racine)",
          "Je vous en prie",
          "Merci (pour ton aide)"
        ],
        "explain": "\"Maita basa\" = you have done work: thank you for what you did.",
        "explainFr": "« Maita basa » = vous avez fait du travail : merci pour ce que tu as fait."
      },
      {
        "id": "sn-k2a5-q10",
        "type": "type-answer",
        "question": "Type \"Sorry\" in Shona",
        "questionFr": "Écris « Pardon, désolé » en shona",
        "correctAnswer": "Ndine urombo",
        "explain": "\"Ndine urombo\" = Sorry.",
        "explainFr": "« Ndine urombo » = Pardon, désolé."
      },
      {
        "id": "sn-k2a5-q11",
        "type": "type-answer",
        "question": "Type \"Elder, older person\" in Shona",
        "questionFr": "Écris « Ancien, aîné » en shona",
        "correctAnswer": "Mukuru",
        "explain": "\"Mukuru\" = Elder, older person.",
        "explainFr": "« Mukuru » = Ancien, aîné."
      },
      {
        "id": "sn-k2a5-q12",
        "type": "type-answer",
        "question": "Type \"Please, I ask you\" in Shona",
        "questionFr": "Écris « Je vous en prie » en shona",
        "correctAnswer": "Ndinokumbira",
        "explain": "\"Ndinokumbira\" = I ask: a very polite please.",
        "explainFr": "« Ndinokumbira » = je demande : un s'il te plaît très poli."
      },
      {
        "id": "sn-k2a5-q13",
        "type": "multiple-choice",
        "question": "What does \"Huya\" mean?",
        "questionFr": "Que veut dire « Huya » ?",
        "correctAnswer": "Come",
        "options": [
          "Stand up",
          "Drum",
          "Come",
          "Mbira, thumb piano"
        ],
        "correctAnswerFr": "Viens",
        "optionsFr": [
          "Lève-toi",
          "Tambour",
          "Viens",
          "Mbira, piano à pouces"
        ],
        "explain": "\"Huya\" = Come.",
        "explainFr": "« Huya » = Viens."
      },
      {
        "id": "sn-k2a5-q14",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Mauya. Gara pasi.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Mauya. Gara pasi. »",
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
          "line": "Mauya. Gara pasi.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2a5-q15",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Shona",
        "questionFr": "Écris « Je me suis trompé » en shona",
        "correctAnswer": "Ndakanganisa",
        "explain": "\"Nda-kanganisa\" = I spoiled it, I got it wrong.",
        "explainFr": "« Nda-kanganisa » = j'ai gâché, je me suis trompé."
      },
      {
        "id": "sn-k2a5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Please, I ask you\" in Shona?",
        "questionFr": "Comment dit-on « Je vous en prie » en shona ?",
        "correctAnswer": "Ndinokumbira",
        "options": [
          "Maita basa",
          "Ndinokumbira",
          "Tora",
          "Hazvina basa"
        ],
        "explain": "\"Ndinokumbira\" = I ask: a very polite please.",
        "explainFr": "« Ndinokumbira » = je demande : un s'il te plaît très poli."
      },
      {
        "id": "sn-k2a5-q17",
        "type": "multiple-choice",
        "question": "What does \"Tamba\" mean?",
        "questionFr": "Que veut dire « Tamba » ?",
        "correctAnswer": "Dance, play",
        "options": [
          "Dance, play",
          "Come",
          "Mbira, thumb piano",
          "Music"
        ],
        "correctAnswerFr": "Danse, joue",
        "optionsFr": [
          "Danse, joue",
          "Viens",
          "Mbira, piano à pouces",
          "Musique"
        ],
        "explain": "\"Tamba\" = dance! \"Ngatitambe\" = let us dance.",
        "explainFr": "« Tamba » = danse ! « Ngatitambe » = dansons."
      },
      {
        "id": "sn-k2a5-q18",
        "type": "multiple-choice",
        "question": "What does \"Mimhanzi\" mean?",
        "questionFr": "Que veut dire « Mimhanzi » ?",
        "correctAnswer": "Music",
        "options": [
          "Music",
          "Go",
          "Stand up",
          "Come"
        ],
        "correctAnswerFr": "Musique",
        "optionsFr": [
          "Musique",
          "Va",
          "Lève-toi",
          "Viens"
        ],
        "explain": "\"Mimhanzi\" = Music.",
        "explainFr": "« Mimhanzi » = Musique."
      },
      {
        "id": "sn-k2a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, visitor\" in Shona?",
        "questionFr": "Comment dit-on « Invité, visiteur » en shona ?",
        "correctAnswer": "Muenzi",
        "options": [
          "Gara pasi",
          "Mauya",
          "Pinda",
          "Muenzi"
        ],
        "explain": "\"Muenzi\" = Guest, visitor.",
        "explainFr": "« Muenzi » = Invité, visiteur."
      },
      {
        "id": "sn-k2a5-q20",
        "type": "multiple-choice",
        "question": "Do what Farai says: \"Zvakanaka! Zvino gara pasi.\"",
        "questionFr": "Fais ce que dit Farai : « Zvakanaka! Zvino gara pasi. »",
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
        "explain": "\"Zvino\" = now.",
        "explainFr": "« Zvino » = maintenant.",
        "act": {
          "scene": "obi",
          "line": "Zvakanaka! Zvino gara pasi.",
          "npc": "obinna"
        }
      }
    ]
  },
  {
    "id": "sn-k2a-6",
    "stageId": "shona-stage-2",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Manheru padare: an evening at Sekuru's",
    "titleFr": "Manheru padare : une soirée chez Sekuru",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2a6-q1",
        "type": "multiple-choice",
        "question": "Evening at Sekuru's dare. He greets you. What do you answer?",
        "questionFr": "Le soir au dare de Sekuru. Il te salue. Que réponds-tu ?",
        "correctAnswer": "Manheru, Sekuru",
        "options": [
          "Manheru, Sekuru",
          "Manheru, shamwari",
          "Murare zvakanaka",
          "Tora"
        ],
        "talk": {
          "who": "elder",
          "line": "Manheru, mwana wangu!",
          "wave": true,
          "reply": "Mauya!"
        }
      },
      {
        "id": "sn-k2a6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Taro root\" in Shona?",
        "questionFr": "Comment dit-on « Taro (racine) » en shona ?",
        "correctAnswer": "Dhumbe",
        "options": [
          "Maita basa",
          "Ndiunzire",
          "Dhumbe",
          "Tora"
        ],
        "explain": "\"Dhumbe\" (plural madhumbe) = taro, a root eaten boiled.",
        "explainFr": "« Dhumbe » (pluriel madhumbe) = le taro, une racine qu'on mange bouillie."
      },
      {
        "id": "sn-k2a6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"No problem, you're welcome\" in Shona?",
        "questionFr": "Comment dit-on « Pas de problème, de rien » en shona ?",
        "correctAnswer": "Hazvina basa",
        "options": [
          "Ndinokumbira",
          "Maita basa",
          "Hazvina basa",
          "Ndiunzire"
        ],
        "explain": "\"Hazvina basa\" = No problem, you're welcome.",
        "explainFr": "« Hazvina basa » = Pas de problème, de rien."
      },
      {
        "id": "sn-k2a6-q4",
        "type": "multiple-choice",
        "question": "What does \"Gara pasi\" mean?",
        "questionFr": "Que veut dire « Gara pasi » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Welcome",
          "Sit down",
          "Guest, visitor",
          "Meeting place of the elders"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Bienvenue",
          "Assieds-toi",
          "Invité, visiteur",
          "Lieu de réunion des anciens"
        ],
        "explain": "\"Gara\" = sit, stay, live; \"pasi\" = down.",
        "explainFr": "« Gara » = s'asseoir, rester, habiter ; « pasi » = en bas."
      },
      {
        "id": "sn-k2a6-q5",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Gara pasi.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Gara pasi. »",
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
          "line": "Gara pasi.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2a6-q6",
        "type": "type-answer",
        "question": "Type \"No problem, you're welcome\" in Shona",
        "questionFr": "Écris « Pas de problème, de rien » en shona",
        "correctAnswer": "Hazvina basa",
        "explain": "\"Hazvina basa\" = No problem, you're welcome.",
        "explainFr": "« Hazvina basa » = Pas de problème, de rien."
      },
      {
        "id": "sn-k2a6-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Music\" in Shona?",
        "questionFr": "Comment dit-on « Musique » en shona ?",
        "correctAnswer": "Mimhanzi",
        "options": [
          "Mimhanzi",
          "Mbira",
          "Huya",
          "Tamba"
        ],
        "explain": "\"Mimhanzi\" = Music.",
        "explainFr": "« Mimhanzi » = Musique."
      },
      {
        "id": "sn-k2a6-q8",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Huya nemvura yevaenzi.\"",
        "questionFr": "Fais ce que dit Rufaro : « Huya nemvura yevaenzi. »",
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
        "explain": "\"Vaenzi\" = guests (many).",
        "explainFr": "« Vaenzi » = les invités.",
        "act": {
          "scene": "obi",
          "line": "Huya nemvura yevaenzi.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2a6-q9",
        "type": "type-answer",
        "question": "Type \"Elder, older person\" in Shona",
        "questionFr": "Écris « Ancien, aîné » en shona",
        "correctAnswer": "Mukuru",
        "explain": "\"Mukuru\" = Elder, older person.",
        "explainFr": "« Mukuru » = Ancien, aîné."
      },
      {
        "id": "sn-k2a6-q10",
        "type": "multiple-choice",
        "question": "What does \"Muenzi\" mean?",
        "questionFr": "Que veut dire « Muenzi » ?",
        "correctAnswer": "Guest, visitor",
        "options": [
          "Guest, visitor",
          "Sit down",
          "Welcome",
          "Meeting place of the elders"
        ],
        "correctAnswerFr": "Invité, visiteur",
        "optionsFr": [
          "Invité, visiteur",
          "Assieds-toi",
          "Bienvenue",
          "Lieu de réunion des anciens"
        ],
        "explain": "\"Muenzi\" = Guest, visitor.",
        "explainFr": "« Muenzi » = Invité, visiteur."
      },
      {
        "id": "sn-k2a6-q11",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Ndapota, ndiunzire dhumbe.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Ndapota, ndiunzire dhumbe. »",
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
        "explain": "The elder asks for the taro.",
        "explainFr": "L'ancien demande le taro.",
        "act": {
          "scene": "obi",
          "line": "Ndapota, ndiunzire dhumbe.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2a6-q12",
        "type": "multiple-choice",
        "question": "What does \"Mukuru\" mean?",
        "questionFr": "Que veut dire « Mukuru » ?",
        "correctAnswer": "Elder, older person",
        "options": [
          "Sit down",
          "Meeting place of the elders",
          "Guest, visitor",
          "Elder, older person"
        ],
        "correctAnswerFr": "Ancien, aîné",
        "optionsFr": [
          "Assieds-toi",
          "Lieu de réunion des anciens",
          "Invité, visiteur",
          "Ancien, aîné"
        ],
        "explain": "\"Mukuru\" = Elder, older person.",
        "explainFr": "« Mukuru » = Ancien, aîné."
      },
      {
        "id": "sn-k2a6-q13",
        "type": "multiple-choice",
        "question": "How do you say \"It fell\" in Shona?",
        "questionFr": "Comment dit-on « Ça est tombé » en shona ?",
        "correctAnswer": "Yadonha",
        "options": [
          "Yadonha",
          "Pepi chaizvo",
          "Usanetseke",
          "Ndakanganisa"
        ],
        "explain": "\"Yadonha\" = It fell.",
        "explainFr": "« Yadonha » = Ça est tombé."
      },
      {
        "id": "sn-k2a6-q14",
        "type": "multiple-choice",
        "question": "Do what Farai says: \"Simuka! Tamba!\"",
        "questionFr": "Fais ce que dit Farai : « Simuka! Tamba! »",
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
        "explain": "Farai plays: dance!",
        "explainFr": "Farai joue : danse !",
        "act": {
          "scene": "obi",
          "line": "Simuka! Tamba!",
          "npc": "obinna"
        }
      },
      {
        "id": "sn-k2a6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Dance, play\" in Shona?",
        "questionFr": "Comment dit-on « Danse, joue » en shona ?",
        "correctAnswer": "Tamba",
        "options": [
          "Mbira",
          "Tamba",
          "Ngoma",
          "Huya"
        ],
        "explain": "\"Tamba\" = dance! \"Ngatitambe\" = let us dance.",
        "explainFr": "« Tamba » = danse ! « Ngatitambe » = dansons."
      },
      {
        "id": "sn-k2a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Mbira\" mean?",
        "questionFr": "Que veut dire « Mbira » ?",
        "correctAnswer": "Mbira, thumb piano",
        "options": [
          "Go",
          "Stand up",
          "Drum",
          "Mbira, thumb piano"
        ],
        "correctAnswerFr": "Mbira, piano à pouces",
        "optionsFr": [
          "Va",
          "Lève-toi",
          "Tambour",
          "Mbira, piano à pouces"
        ],
        "explain": "\"Mbira\" = metal keys on a wooden board, played with the thumbs.",
        "explainFr": "« Mbira » = des lames de métal sur une planche, jouées avec les pouces."
      },
      {
        "id": "sn-k2a6-q17",
        "type": "multiple-choice",
        "question": "You step on Tinashe's foot while dancing. What do you say?",
        "questionFr": "Tu marches sur le pied de Tinashe en dansant. Que dis-tu ?",
        "correctAnswer": "Ndine urombo",
        "options": [
          "Ndine urombo",
          "Mauya",
          "Pinda",
          "Tamba"
        ]
      },
      {
        "id": "sn-k2a6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Bring me\" in Shona?",
        "questionFr": "Comment dit-on « Apporte-moi » en shona ?",
        "correctAnswer": "Ndiunzire",
        "options": [
          "Dhumbe",
          "Hazvina basa",
          "Ndinokumbira",
          "Ndiunzire"
        ],
        "explain": "\"Ndiunzire\" = Bring me.",
        "explainFr": "« Ndiunzire » = Apporte-moi."
      },
      {
        "id": "sn-k2a6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Shona?",
        "questionFr": "Comment dit-on « Lève-toi » en shona ?",
        "correctAnswer": "Simuka",
        "options": [
          "Huya",
          "Mimhanzi",
          "Ngoma",
          "Simuka"
        ],
        "explain": "\"Simuka\" = Stand up.",
        "explainFr": "« Simuka » = Lève-toi."
      },
      {
        "id": "sn-k2a6-q20",
        "type": "multiple-choice",
        "question": "What does \"Hazvina basa\" mean?",
        "questionFr": "Que veut dire « Hazvina basa » ?",
        "correctAnswer": "No problem, you're welcome",
        "options": [
          "Take",
          "No problem, you're welcome",
          "Please, I ask you",
          "Thank you (for your help)"
        ],
        "correctAnswerFr": "Pas de problème, de rien",
        "optionsFr": [
          "Prends",
          "Pas de problème, de rien",
          "Je vous en prie",
          "Merci (pour ton aide)"
        ],
        "explain": "\"Hazvina basa\" = No problem, you're welcome.",
        "explainFr": "« Hazvina basa » = Pas de problème, de rien."
      }
    ]
  },
  {
    "id": "sn-k2a-7",
    "stageId": "shona-stage-2",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Sekuru Shumba's test",
    "titleFr": "L'épreuve de Sekuru Shumba",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2a7-q1",
        "type": "multiple-choice",
        "question": "Sekuru's test. You arrive while Sekuru and two old men sit at the dare. What do you do?",
        "questionFr": "L'épreuve de Sekuru. Tu arrives quand Sekuru et deux vieillards sont assis au dare. Que fais-tu ?",
        "correctAnswer": "Greet them all: Mhoroi mese",
        "options": [
          "Greet them all: Mhoroi mese",
          "Greet only the youngest",
          "Say nothing and sit",
          "Shout Wakadii from the path"
        ],
        "correctAnswerFr": "Les saluer tous : Mhoroi mese",
        "optionsFr": [
          "Les saluer tous : Mhoroi mese",
          "Saluer seulement le plus jeune",
          "Ne rien dire et s'asseoir",
          "Crier Wakadii du chemin"
        ],
        "explain": "Walk up, lower yourself, clap softly and greet them all: \"Mhoroi mese\" (mese = all of you).",
        "explainFr": "Approche, fais-toi petit, tape doucement des mains et salue-les tous : « Mhoroi mese » (mese = vous tous).",
        "talk": {
          "who": "elder",
          "line": "Mauya, mwana wangu!",
          "wave": true,
          "reply": "Tatenda!"
        }
      },
      {
        "id": "sn-k2a7-m1",
        "type": "type-answer",
        "question": "Type \"Sorry\" in Shona",
        "questionFr": "Écris « Pardon, désolé » en shona",
        "correctAnswer": "Ndine urombo",
        "explain": "\"Ndine urombo\" = Sorry.",
        "explainFr": "« Ndine urombo » = Pardon, désolé."
      },
      {
        "id": "sn-k2a7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you (for your help)\" in Shona?",
        "questionFr": "Comment dit-on « Merci (pour ton aide) » en shona ?",
        "correctAnswer": "Maita basa",
        "options": [
          "Hazvina basa",
          "Maita basa",
          "Ndinokumbira",
          "Dhumbe"
        ],
        "explain": "\"Maita basa\" = you have done work: thank you for what you did.",
        "explainFr": "« Maita basa » = vous avez fait du travail : merci pour ce que tu as fait."
      },
      {
        "id": "sn-k2a7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Shona?",
        "questionFr": "Comment dit-on « Pardon, désolé » en shona ?",
        "correctAnswer": "Ndine urombo",
        "options": [
          "Pepi chaizvo",
          "Ndarwadziwa",
          "Ndakanganisa",
          "Ndine urombo"
        ],
        "explain": "\"Ndine urombo\" = Sorry.",
        "explainFr": "« Ndine urombo » = Pardon, désolé."
      },
      {
        "id": "sn-k2a7-m4",
        "type": "multiple-choice",
        "question": "What does \"Hazvina basa\" mean?",
        "questionFr": "Que veut dire « Hazvina basa » ?",
        "correctAnswer": "No problem, you're welcome",
        "options": [
          "Take",
          "No problem, you're welcome",
          "Please, I ask you",
          "Thank you (for your help)"
        ],
        "correctAnswerFr": "Pas de problème, de rien",
        "optionsFr": [
          "Prends",
          "Pas de problème, de rien",
          "Je vous en prie",
          "Merci (pour ton aide)"
        ],
        "explain": "\"Hazvina basa\" = No problem, you're welcome.",
        "explainFr": "« Hazvina basa » = Pas de problème, de rien."
      },
      {
        "id": "sn-k2a7-m5",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Gara pasi.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Gara pasi. »",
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
          "line": "Gara pasi.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2a7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"It fell\" in Shona?",
        "questionFr": "Comment dit-on « Ça est tombé » en shona ?",
        "correctAnswer": "Yadonha",
        "options": [
          "Yadonha",
          "Pepi chaizvo",
          "Usanetseke",
          "Ndakanganisa"
        ],
        "explain": "\"Yadonha\" = It fell.",
        "explainFr": "« Yadonha » = Ça est tombé."
      },
      {
        "id": "sn-k2a7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, older person\" in Shona?",
        "questionFr": "Comment dit-on « Ancien, aîné » en shona ?",
        "correctAnswer": "Mukuru",
        "options": [
          "Muenzi",
          "Gara pasi",
          "Mukuru",
          "Pinda"
        ],
        "explain": "\"Mukuru\" = Elder, older person.",
        "explainFr": "« Mukuru » = Ancien, aîné."
      },
      {
        "id": "sn-k2a7-m8",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Ndapota, ndiunzire dhumbe.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Ndapota, ndiunzire dhumbe. »",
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
        "explain": "The elder asks for the taro.",
        "explainFr": "L'ancien demande le taro.",
        "act": {
          "scene": "obi",
          "line": "Ndapota, ndiunzire dhumbe.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2a7-m9",
        "type": "multiple-choice",
        "question": "What does \"Tamba\" mean?",
        "questionFr": "Que veut dire « Tamba » ?",
        "correctAnswer": "Dance, play",
        "options": [
          "Dance, play",
          "Come",
          "Mbira, thumb piano",
          "Music"
        ],
        "correctAnswerFr": "Danse, joue",
        "optionsFr": [
          "Danse, joue",
          "Viens",
          "Mbira, piano à pouces",
          "Musique"
        ],
        "explain": "\"Tamba\" = dance! \"Ngatitambe\" = let us dance.",
        "explainFr": "« Tamba » = danse ! « Ngatitambe » = dansons."
      },
      {
        "id": "sn-k2a7-m10",
        "type": "multiple-choice",
        "question": "What does \"Maita basa\" mean?",
        "questionFr": "Que veut dire « Maita basa » ?",
        "correctAnswer": "Thank you (for your help)",
        "options": [
          "No problem, you're welcome",
          "Taro root",
          "Please, I ask you",
          "Thank you (for your help)"
        ],
        "correctAnswerFr": "Merci (pour ton aide)",
        "optionsFr": [
          "Pas de problème, de rien",
          "Taro (racine)",
          "Je vous en prie",
          "Merci (pour ton aide)"
        ],
        "explain": "\"Maita basa\" = you have done work: thank you for what you did.",
        "explainFr": "« Maita basa » = vous avez fait du travail : merci pour ce que tu as fait."
      },
      {
        "id": "sn-k2a7-m11",
        "type": "multiple-choice",
        "question": "What does \"Ngoma\" mean?",
        "questionFr": "Que veut dire « Ngoma » ?",
        "correctAnswer": "Drum",
        "options": [
          "Come",
          "Music",
          "Drum",
          "Go"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "Viens",
          "Musique",
          "Tambour",
          "Va"
        ],
        "explain": "\"Ngoma\" = Drum.",
        "explainFr": "« Ngoma » = Tambour."
      },
      {
        "id": "sn-k2a7-m12",
        "type": "multiple-choice",
        "question": "What does \"Mukuru\" mean?",
        "questionFr": "Que veut dire « Mukuru » ?",
        "correctAnswer": "Elder, older person",
        "options": [
          "Sit down",
          "Meeting place of the elders",
          "Guest, visitor",
          "Elder, older person"
        ],
        "correctAnswerFr": "Ancien, aîné",
        "optionsFr": [
          "Assieds-toi",
          "Lieu de réunion des anciens",
          "Invité, visiteur",
          "Ancien, aîné"
        ],
        "explain": "\"Mukuru\" = Elder, older person.",
        "explainFr": "« Mukuru » = Ancien, aîné."
      },
      {
        "id": "sn-k2a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Music\" in Shona?",
        "questionFr": "Comment dit-on « Musique » en shona ?",
        "correctAnswer": "Mimhanzi",
        "options": [
          "Mimhanzi",
          "Mbira",
          "Huya",
          "Tamba"
        ],
        "explain": "\"Mimhanzi\" = Music.",
        "explainFr": "« Mimhanzi » = Musique."
      },
      {
        "id": "sn-k2a7-m14",
        "type": "multiple-choice",
        "question": "Farai beats the ngoma and calls \"Ngatitambe!\" What does he want?",
        "questionFr": "Farai frappe le ngoma et crie « Ngatitambe ! » Que veut-il ?",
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
        "explain": "\"Ngatitambe\" = let us dance. The Mbende Jerusarema dance and mbira music are on the UNESCO heritage lists.",
        "explainFr": "« Ngatitambe » = dansons. La danse Mbende Jerusarema et la musique mbira sont au patrimoine de l'UNESCO."
      },
      {
        "id": "sn-k2a7-m15",
        "type": "type-answer",
        "question": "Type \"Thank you (for your help)\" in Shona",
        "questionFr": "Écris « Merci (pour ton aide) » en shona",
        "correctAnswer": "Maita basa",
        "explain": "\"Maita basa\" = you have done work: thank you for what you did.",
        "explainFr": "« Maita basa » = vous avez fait du travail : merci pour ce que tu as fait."
      },
      {
        "id": "sn-k2a7-m16",
        "type": "multiple-choice",
        "question": "You gave the wrong answer. What do you say?",
        "questionFr": "Tu as donné la mauvaise réponse. Que dis-tu ?",
        "correctAnswer": "Ndakanganisa",
        "options": [
          "Ndakanganisa",
          "Yadonha",
          "Pinda",
          "Tora"
        ]
      },
      {
        "id": "sn-k2a7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Meeting place of the elders\" in Shona?",
        "questionFr": "Comment dit-on « Lieu de réunion des anciens » en shona ?",
        "correctAnswer": "Dare",
        "options": [
          "Dare",
          "Mauya",
          "Muenzi",
          "Gara pasi"
        ],
        "explain": "\"Dare\" = where the elders sit and talk, by the hut or under a tree.",
        "explainFr": "« Dare » = là où les anciens s'assoient et parlent, près de la case ou sous un arbre."
      },
      {
        "id": "sn-k2a7-m18",
        "type": "multiple-choice",
        "question": "What does \"Pinda\" mean?",
        "questionFr": "Que veut dire « Pinda » ?",
        "correctAnswer": "Come in",
        "options": [
          "Sit down",
          "Come in",
          "Elder, older person",
          "Meeting place of the elders"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Assieds-toi",
          "Entre",
          "Ancien, aîné",
          "Lieu de réunion des anciens"
        ],
        "explain": "\"Pinda\" = Come in.",
        "explainFr": "« Pinda » = Entre."
      },
      {
        "id": "sn-k2a7-q20",
        "type": "multiple-choice",
        "question": "Sekuru Shumba: \"Uri mwana akanaka!\" What are you?",
        "questionFr": "Sekuru Shumba : « Uri mwana akanaka ! » Que es-tu ?",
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
        "explain": "\"Mwana akanaka\" = a good child: your title for this stage!",
        "explainFr": "« Mwana akanaka » = un bon enfant : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Zvakanaka! Uri mwana akanaka!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "sn-k2b-1",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ani? Chii? Who and what",
    "titleFr": "Ani ? Chii ? Qui et quoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2b1-q1",
        "type": "multiple-choice",
        "question": "Someone knocks. Rufaro asks \"Ndiani?\" What does she want to know?",
        "questionFr": "On frappe. Rufaro demande « Ndiani ? » Que veut-elle savoir ?",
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
          "line": "Ndiani?",
          "reply": "Ndini!"
        }
      },
      {
        "id": "sn-k2b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ani?\" mean?",
        "questionFr": "Que veut dire « Ani? » ?",
        "correctAnswer": "Who?",
        "options": [
          "This",
          "Who?",
          "What?",
          "It is true, that is right"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Ceci",
          "Qui ?",
          "Quoi ?",
          "C'est vrai"
        ],
        "explain": "\"Ani?\" = Who?",
        "explainFr": "« Ani? » = Qui ?"
      },
      {
        "id": "sn-k2b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Chii?\" mean?",
        "questionFr": "Que veut dire « Chii? » ?",
        "correctAnswer": "What?",
        "options": [
          "It is true, that is right",
          "This",
          "What?",
          "What is this?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "C'est vrai",
          "Ceci",
          "Quoi ?",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Chii?\" = What?",
        "explainFr": "« Chii? » = Quoi ?"
      },
      {
        "id": "sn-k2b1-q4",
        "type": "multiple-choice",
        "question": "What does \"Ichi chii?\" mean?",
        "questionFr": "Que veut dire « Ichi chii? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "Who?",
          "What?",
          "What is this?",
          "Who is it?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qui ?",
          "Quoi ?",
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Ichi\" = this (thing).",
        "explainFr": "« Ichi » = ceci."
      },
      {
        "id": "sn-k2b1-q5",
        "type": "multiple-choice",
        "question": "Tinashe holds up a strange fruit: \"Ichi chii?\" What does he ask?",
        "questionFr": "Tinashe montre un fruit étrange : « Ichi chii ? » Que demande-t-il ?",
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
          "line": "Ichi chii?"
        }
      },
      {
        "id": "sn-k2b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndiani?\" mean?",
        "questionFr": "Que veut dire « Ndiani? » ?",
        "correctAnswer": "Who is it?",
        "options": [
          "Who is it?",
          "What is this?",
          "It is true, that is right",
          "What?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qui est-ce ?",
          "Qu'est-ce que c'est ?",
          "C'est vrai",
          "Quoi ?"
        ],
        "explain": "\"Ndiani?\" = Who is it?",
        "explainFr": "« Ndiani? » = Qui est-ce ?"
      },
      {
        "id": "sn-k2b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Ichi\" mean?",
        "questionFr": "Que veut dire « Ichi » ?",
        "correctAnswer": "This",
        "options": [
          "What is this?",
          "This",
          "What?",
          "It is true, that is right"
        ],
        "correctAnswerFr": "Ceci",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Ceci",
          "Quoi ?",
          "C'est vrai"
        ],
        "explain": "\"Ichi\" = This.",
        "explainFr": "« Ichi » = Ceci."
      },
      {
        "id": "sn-k2b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Ichokwadi\" mean?",
        "questionFr": "Que veut dire « Ichokwadi » ?",
        "correctAnswer": "It is true, that is right",
        "options": [
          "Who is it?",
          "It is true, that is right",
          "This",
          "What?"
        ],
        "correctAnswerFr": "C'est vrai",
        "optionsFr": [
          "Qui est-ce ?",
          "C'est vrai",
          "Ceci",
          "Quoi ?"
        ],
        "explain": "\"Chokwadi\" = truth.",
        "explainFr": "« Chokwadi » = la vérité."
      },
      {
        "id": "sn-k2b1-q9",
        "type": "multiple-choice",
        "question": "Rufaro: \"Uyu ndi Sekuru Shumba?\" You agree. What do you say?",
        "questionFr": "Rufaro : « Uyu ndi Sekuru Shumba ? » Tu es d'accord. Que dis-tu ?",
        "correctAnswer": "Hongu, ichokwadi",
        "options": [
          "Hongu, ichokwadi",
          "Kwete",
          "Ndine urombo",
          "Tora"
        ],
        "explain": "\"Uyu\" = this (person); \"ichokwadi\" = it is true.",
        "explainFr": "« Uyu » = celui-ci ; « ichokwadi » = c'est vrai."
      },
      {
        "id": "sn-k2b1-q10",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Shona",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en shona",
        "correctAnswer": "Ichi chii",
        "explain": "\"Ichi\" = this (thing).",
        "explainFr": "« Ichi » = ceci."
      },
      {
        "id": "sn-k2b1-q11",
        "type": "type-answer",
        "question": "Type \"Who?\" in Shona",
        "questionFr": "Écris « Qui ? » en shona",
        "correctAnswer": "Ani",
        "explain": "\"Ani?\" = Who?",
        "explainFr": "« Ani? » = Qui ?"
      },
      {
        "id": "sn-k2b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Shona?",
        "questionFr": "Comment dit-on « Qui ? » en shona ?",
        "correctAnswer": "Ani?",
        "options": [
          "Chii?",
          "Ani?",
          "Ichi",
          "Ndiani?"
        ],
        "explain": "\"Ani?\" = Who?",
        "explainFr": "« Ani? » = Qui ?"
      },
      {
        "id": "sn-k2b1-q13",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Ndapota, ndipe kapu iyi.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Ndapota, ndipe kapu iyi. »",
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
          "line": "Ndapota, ndipe kapu iyi.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"This\" in Shona?",
        "questionFr": "Comment dit-on « Ceci » en shona ?",
        "correctAnswer": "Ichi",
        "options": [
          "Ani?",
          "Ichi chii?",
          "Ichi",
          "Ndiani?"
        ],
        "explain": "\"Ichi\" = This.",
        "explainFr": "« Ichi » = Ceci."
      },
      {
        "id": "sn-k2b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Shona?",
        "questionFr": "Comment dit-on « Quoi ? » en shona ?",
        "correctAnswer": "Chii?",
        "options": [
          "Ani?",
          "Ichi chii?",
          "Chii?",
          "Ndiani?"
        ],
        "explain": "\"Chii?\" = What?",
        "explainFr": "« Chii? » = Quoi ?"
      },
      {
        "id": "sn-k2b1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Shona?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en shona ?",
        "correctAnswer": "Ndiani?",
        "options": [
          "Ichi",
          "Ichi chii?",
          "Ndiani?",
          "Ichokwadi"
        ],
        "explain": "\"Ndiani?\" = Who is it?",
        "explainFr": "« Ndiani? » = Qui est-ce ?"
      },
      {
        "id": "sn-k2b1-q17",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Ani",
        "options": [
          "Ani",
          "Chii",
          "Kupi",
          "Mangani"
        ]
      },
      {
        "id": "sn-k2b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"What is this?\" in Shona?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en shona ?",
        "correctAnswer": "Ichi chii?",
        "options": [
          "Ichokwadi",
          "Ichi chii?",
          "Chii?",
          "Ani?"
        ],
        "explain": "\"Ichi\" = this (thing).",
        "explainFr": "« Ichi » = ceci."
      },
      {
        "id": "sn-k2b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It is true, that is right\" in Shona?",
        "questionFr": "Comment dit-on « C'est vrai » en shona ?",
        "correctAnswer": "Ichokwadi",
        "options": [
          "Ichi chii?",
          "Ichi",
          "Ichokwadi",
          "Ndiani?"
        ],
        "explain": "\"Chokwadi\" = truth.",
        "explainFr": "« Chokwadi » = la vérité."
      },
      {
        "id": "sn-k2b1-q20",
        "type": "type-answer",
        "question": "Type \"What?\" in Shona",
        "questionFr": "Écris « Quoi ? » en shona",
        "correctAnswer": "Chii",
        "explain": "\"Chii?\" = What?",
        "explainFr": "« Chii? » = Quoi ?"
      }
    ]
  },
  {
    "id": "sn-k2b-2",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Kupi? Where, near and far",
    "titleFr": "Kupi ? Où, près et loin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2b2-q1",
        "type": "multiple-choice",
        "question": "Tinashe meets you on the path: \"Uri kuenda kupi?\" What does he ask?",
        "questionFr": "Tinashe te croise sur le chemin : « Uri kuenda kupi ? » Que demande-t-il ?",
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
          "line": "Uri kuenda kupi?",
          "reply": "Ndiri kuenda kumba!"
        }
      },
      {
        "id": "sn-k2b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Kupi?\" mean?",
        "questionFr": "Que veut dire « Kupi? » ?",
        "correctAnswer": "Where?",
        "options": [
          "I am going home",
          "Where?",
          "Where is it?",
          "Near, close by"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Je rentre à la maison",
          "Où ?",
          "Où est-ce ?",
          "Tout près"
        ],
        "explain": "\"Kupi?\" = Where?",
        "explainFr": "« Kupi? » = Où ?"
      },
      {
        "id": "sn-k2b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Chiri kupi?\" mean?",
        "questionFr": "Que veut dire « Chiri kupi? » ?",
        "correctAnswer": "Where is it?",
        "options": [
          "I am going home",
          "Where?",
          "Where is it?",
          "Where are you going?"
        ],
        "correctAnswerFr": "Où est-ce ?",
        "optionsFr": [
          "Je rentre à la maison",
          "Où ?",
          "Où est-ce ?",
          "Où vas-tu ?"
        ],
        "explain": "\"Chiri kupi?\" = Where is it?",
        "explainFr": "« Chiri kupi? » = Où est-ce ?"
      },
      {
        "id": "sn-k2b2-q4",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Chikoro chiri kurudyi\" = the school is on the right. \"Ikoko\" = there.",
        "explainFr": "« Chikoro chiri kurudyi » = l'école est à droite. « Ikoko » = là-bas.",
        "place": {
          "kind": "road",
          "line": "Chikoro chiri kurudyi. Enda ikoko!"
        }
      },
      {
        "id": "sn-k2b2-q5",
        "type": "multiple-choice",
        "question": "What does \"Uri kuenda kupi?\" mean?",
        "questionFr": "Que veut dire « Uri kuenda kupi? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Where is it?",
          "Near, close by",
          "Far",
          "Where are you going?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Où est-ce ?",
          "Tout près",
          "Loin",
          "Où vas-tu ?"
        ],
        "explain": "\"Uri kuenda\" = you are going.",
        "explainFr": "« Uri kuenda » = tu es en train d'aller."
      },
      {
        "id": "sn-k2b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndiri kuenda kumba\" mean?",
        "questionFr": "Que veut dire « Ndiri kuenda kumba » ?",
        "correctAnswer": "I am going home",
        "options": [
          "Near, close by",
          "Where?",
          "I am going home",
          "Where are you going?"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Tout près",
          "Où ?",
          "Je rentre à la maison",
          "Où vas-tu ?"
        ],
        "explain": "\"Ndiri kuenda kumba\" = I am going home.",
        "explainFr": "« Ndiri kuenda kumba » = Je rentre à la maison."
      },
      {
        "id": "sn-k2b2-q7",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
          "line": "Musika? Enda wakananga!"
        }
      },
      {
        "id": "sn-k2b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Pedyo\" mean?",
        "questionFr": "Que veut dire « Pedyo » ?",
        "correctAnswer": "Near, close by",
        "options": [
          "Near, close by",
          "Where is it?",
          "Far",
          "Where?"
        ],
        "correctAnswerFr": "Tout près",
        "optionsFr": [
          "Tout près",
          "Où est-ce ?",
          "Loin",
          "Où ?"
        ],
        "explain": "\"Pedyo\" = Near, close by.",
        "explainFr": "« Pedyo » = Tout près."
      },
      {
        "id": "sn-k2b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Kure\" mean?",
        "questionFr": "Que veut dire « Kure » ?",
        "correctAnswer": "Far",
        "options": [
          "Near, close by",
          "Where are you going?",
          "Far",
          "I am going home"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Tout près",
          "Où vas-tu ?",
          "Loin",
          "Je rentre à la maison"
        ],
        "explain": "\"Kure\" = Far.",
        "explainFr": "« Kure » = Loin."
      },
      {
        "id": "sn-k2b2-q10",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Kumba kwako\" = your home: on the left.",
        "explainFr": "« Kumba kwako » = ta maison : à gauche.",
        "place": {
          "kind": "road",
          "line": "Kumba kwako kuri kuruboshwe."
        }
      },
      {
        "id": "sn-k2b2-q11",
        "type": "type-answer",
        "question": "Type \"Where?\" in Shona",
        "questionFr": "Écris « Où ? » en shona",
        "correctAnswer": "Kupi",
        "explain": "\"Kupi?\" = Where?",
        "explainFr": "« Kupi? » = Où ?"
      },
      {
        "id": "sn-k2b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Shona?",
        "questionFr": "Comment dit-on « Où est-ce ? » en shona ?",
        "correctAnswer": "Chiri kupi?",
        "options": [
          "Uri kuenda kupi?",
          "Chiri kupi?",
          "Pedyo",
          "Kure"
        ],
        "explain": "\"Chiri kupi?\" = Where is it?",
        "explainFr": "« Chiri kupi? » = Où est-ce ?"
      },
      {
        "id": "sn-k2b2-q13",
        "type": "multiple-choice",
        "question": "Is the market near? Rufaro: \"Kwete, uri kure.\" What does she mean?",
        "questionFr": "Le marché est-il près ? Rufaro : « Kwete, uri kure. » Que veut-elle dire ?",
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
        "id": "sn-k2b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Shona?",
        "questionFr": "Comment dit-on « Où ? » en shona ?",
        "correctAnswer": "Kupi?",
        "options": [
          "Ndiri kuenda kumba",
          "Kure",
          "Kupi?",
          "Pedyo"
        ],
        "explain": "\"Kupi?\" = Where?",
        "explainFr": "« Kupi? » = Où ?"
      },
      {
        "id": "sn-k2b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Near, close by\" in Shona?",
        "questionFr": "Comment dit-on « Tout près » en shona ?",
        "correctAnswer": "Pedyo",
        "options": [
          "Uri kuenda kupi?",
          "Chiri kupi?",
          "Pedyo",
          "Ndiri kuenda kumba"
        ],
        "explain": "\"Pedyo\" = Near, close by.",
        "explainFr": "« Pedyo » = Tout près."
      },
      {
        "id": "sn-k2b2-q16",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Warasika\" = you are lost: go back.",
        "explainFr": "« Warasika » = tu es perdu : fais demi-tour.",
        "place": {
          "kind": "road",
          "line": "Warasika! Dzoka!"
        }
      },
      {
        "id": "sn-k2b2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Shona?",
        "questionFr": "Comment dit-on « Où vas-tu ? » en shona ?",
        "correctAnswer": "Uri kuenda kupi?",
        "options": [
          "Chiri kupi?",
          "Uri kuenda kupi?",
          "Pedyo",
          "Kure"
        ],
        "explain": "\"Uri kuenda\" = you are going.",
        "explainFr": "« Uri kuenda » = tu es en train d'aller."
      },
      {
        "id": "sn-k2b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Shona?",
        "questionFr": "Comment dit-on « Loin » en shona ?",
        "correctAnswer": "Kure",
        "options": [
          "Pedyo",
          "Kure",
          "Chiri kupi?",
          "Uri kuenda kupi?"
        ],
        "explain": "\"Kure\" = Far.",
        "explainFr": "« Kure » = Loin."
      },
      {
        "id": "sn-k2b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Shona?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en shona ?",
        "correctAnswer": "Ndiri kuenda kumba",
        "options": [
          "Uri kuenda kupi?",
          "Kure",
          "Ndiri kuenda kumba",
          "Pedyo"
        ],
        "explain": "\"Ndiri kuenda kumba\" = I am going home.",
        "explainFr": "« Ndiri kuenda kumba » = Je rentre à la maison."
      },
      {
        "id": "sn-k2b2-q20",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Shona",
        "questionFr": "Écris « Où est-ce ? » en shona",
        "correctAnswer": "Chiri kupi",
        "explain": "\"Chiri kupi?\" = Where is it?",
        "explainFr": "« Chiri kupi? » = Où est-ce ?"
      }
    ]
  },
  {
    "id": "sn-k2b-3",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Mangani? Counting taro at Sekuru's",
    "titleFr": "Mangani ? Compter les taros chez Sekuru",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Mangani?\" mean?",
        "questionFr": "Que veut dire « Mangani? » ?",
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
        "explain": "\"Mangani\" = how many (for things like madhumbe).",
        "explainFr": "« Mangani » = combien (pour des choses comme madhumbe)."
      },
      {
        "id": "sn-k2b3-q2",
        "type": "multiple-choice",
        "question": "Sekuru Shumba asks: \"Ndipe dhumbe rimwe.\" Give the right number.",
        "questionFr": "Sekuru Shumba demande : « Ndipe dhumbe rimwe. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Rimwe\" = one: dhumbe rimwe = one taro. The number comes AFTER the thing and agrees with it.",
        "explainFr": "« Rimwe » = un : dhumbe rimwe = un taro. Le nombre vient APRÈS la chose et s'accorde avec elle.",
        "act": {
          "scene": "obi",
          "line": "Ndipe dhumbe rimwe.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "sn-k2b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Rimwe\" mean?",
        "questionFr": "Que veut dire « Rimwe » ?",
        "correctAnswer": "One",
        "options": [
          "One",
          "Five",
          "Four",
          "How many?"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Un",
          "Cinq",
          "Quatre",
          "Combien ?"
        ],
        "explain": "\"Rimwe\" = one (dhumbe rimwe). Counting aloud: potsi, piri, tatu...",
        "explainFr": "« Rimwe » = un (dhumbe rimwe). Pour compter : potsi, piri, tatu..."
      },
      {
        "id": "sn-k2b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Maviri\" mean?",
        "questionFr": "Que veut dire « Maviri » ?",
        "correctAnswer": "Two",
        "options": [
          "Five",
          "How many?",
          "Two",
          "Three"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Cinq",
          "Combien ?",
          "Deux",
          "Trois"
        ],
        "explain": "\"Maviri\" = Two.",
        "explainFr": "« Maviri » = Deux."
      },
      {
        "id": "sn-k2b3-q5",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndiunzire madhumbe maviri.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndiunzire madhumbe maviri. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Madhumbe maviri = two taro roots.",
        "explainFr": "Madhumbe maviri = deux taros.",
        "act": {
          "scene": "obi",
          "line": "Ndiunzire madhumbe maviri.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "sn-k2b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Matatu\" mean?",
        "questionFr": "Que veut dire « Matatu » ?",
        "correctAnswer": "Three",
        "options": [
          "One",
          "How many?",
          "Three",
          "Two"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Un",
          "Combien ?",
          "Trois",
          "Deux"
        ],
        "explain": "\"Matatu\" = Three.",
        "explainFr": "« Matatu » = Trois."
      },
      {
        "id": "sn-k2b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Mana\" mean?",
        "questionFr": "Que veut dire « Mana » ?",
        "correctAnswer": "Four",
        "options": [
          "Two",
          "Five",
          "How many?",
          "Four"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Deux",
          "Cinq",
          "Combien ?",
          "Quatre"
        ],
        "explain": "\"Mana\" = Four.",
        "explainFr": "« Mana » = Quatre."
      },
      {
        "id": "sn-k2b3-q8",
        "type": "multiple-choice",
        "question": "Tinashe asks: \"Madhumbe matatu, ndapota.\" Give the right number.",
        "questionFr": "Tinashe demande : « Madhumbe matatu, ndapota. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Madhumbe matatu = three taro roots.",
        "explainFr": "Madhumbe matatu = trois taros.",
        "act": {
          "scene": "obi",
          "line": "Madhumbe matatu, ndapota.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "sn-k2b3-q9",
        "type": "multiple-choice",
        "question": "What does \"Mashanu\" mean?",
        "questionFr": "Que veut dire « Mashanu » ?",
        "correctAnswer": "Five",
        "options": [
          "Four",
          "Five",
          "Three",
          "Two"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Quatre",
          "Cinq",
          "Trois",
          "Deux"
        ],
        "explain": "\"Mashanu\" = Five.",
        "explainFr": "« Mashanu » = Cinq."
      },
      {
        "id": "sn-k2b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Shona?",
        "questionFr": "Comment dit-on « Quatre » en shona ?",
        "correctAnswer": "Mana",
        "options": [
          "Mangani?",
          "Maviri",
          "Mana",
          "Rimwe"
        ],
        "explain": "\"Mana\" = Four.",
        "explainFr": "« Mana » = Quatre."
      },
      {
        "id": "sn-k2b3-q11",
        "type": "multiple-choice",
        "question": "Sekuru asks \"Une madhumbe mangani?\" What does he want to know?",
        "questionFr": "Sekuru demande « Une madhumbe mangani ? » Que veut-il savoir ?",
        "correctAnswer": "How many taro roots you have",
        "options": [
          "How many taro roots you have",
          "Where the taro is",
          "Who cooked the taro",
          "If the taro is good"
        ],
        "correctAnswerFr": "Combien de taros tu as",
        "optionsFr": [
          "Combien de taros tu as",
          "Où est le taro",
          "Qui a cuit le taro",
          "Si le taro est bon"
        ],
        "explain": "\"Une\" = you have, \"mangani\" = how many.",
        "explainFr": "« Une » = tu as, « mangani » = combien."
      },
      {
        "id": "sn-k2b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Shona?",
        "questionFr": "Comment dit-on « Deux » en shona ?",
        "correctAnswer": "Maviri",
        "options": [
          "Rimwe",
          "Mangani?",
          "Maviri",
          "Mana"
        ],
        "explain": "\"Maviri\" = Two.",
        "explainFr": "« Maviri » = Deux."
      },
      {
        "id": "sn-k2b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Shona?",
        "questionFr": "Comment dit-on « Un » en shona ?",
        "correctAnswer": "Rimwe",
        "options": [
          "Mana",
          "Matatu",
          "Rimwe",
          "Mangani?"
        ],
        "explain": "\"Rimwe\" = one (dhumbe rimwe). Counting aloud: potsi, piri, tatu...",
        "explainFr": "« Rimwe » = un (dhumbe rimwe). Pour compter : potsi, piri, tatu..."
      },
      {
        "id": "sn-k2b3-q14",
        "type": "multiple-choice",
        "question": "Sekuru Shumba asks: \"Ndinoda madhumbe mana.\" Give the right number.",
        "questionFr": "Sekuru Shumba demande : « Ndinoda madhumbe mana. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Ndinoda\" = I want. Madhumbe mana = four taro roots.",
        "explainFr": "« Ndinoda » = je veux. Madhumbe mana = quatre taros.",
        "act": {
          "scene": "obi",
          "line": "Ndinoda madhumbe mana.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "sn-k2b3-q15",
        "type": "type-answer",
        "question": "Type \"How many?\" in Shona",
        "questionFr": "Écris « Combien ? » en shona",
        "correctAnswer": "Mangani",
        "explain": "\"Mangani\" = how many (for things like madhumbe).",
        "explainFr": "« Mangani » = combien (pour des choses comme madhumbe)."
      },
      {
        "id": "sn-k2b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Shona?",
        "questionFr": "Comment dit-on « Cinq » en shona ?",
        "correctAnswer": "Mashanu",
        "options": [
          "Mangani?",
          "Maviri",
          "Matatu",
          "Mashanu"
        ],
        "explain": "\"Mashanu\" = Five.",
        "explainFr": "« Mashanu » = Cinq."
      },
      {
        "id": "sn-k2b3-q17",
        "type": "type-answer",
        "question": "Type \"One\" in Shona",
        "questionFr": "Écris « Un » en shona",
        "correctAnswer": "Rimwe",
        "explain": "\"Rimwe\" = one (dhumbe rimwe). Counting aloud: potsi, piri, tatu...",
        "explainFr": "« Rimwe » = un (dhumbe rimwe). Pour compter : potsi, piri, tatu..."
      },
      {
        "id": "sn-k2b3-q18",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndiunzire madhumbe mashanu.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndiunzire madhumbe mashanu. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Madhumbe mashanu = five taro roots.",
        "explainFr": "Madhumbe mashanu = cinq taros.",
        "act": {
          "scene": "obi",
          "line": "Ndiunzire madhumbe mashanu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "sn-k2b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Shona?",
        "questionFr": "Comment dit-on « Combien ? » en shona ?",
        "correctAnswer": "Mangani?",
        "options": [
          "Mana",
          "Mashanu",
          "Matatu",
          "Mangani?"
        ],
        "explain": "\"Mangani\" = how many (for things like madhumbe).",
        "explainFr": "« Mangani » = combien (pour des choses comme madhumbe)."
      },
      {
        "id": "sn-k2b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Shona?",
        "questionFr": "Comment dit-on « Trois » en shona ?",
        "correctAnswer": "Matatu",
        "options": [
          "Rimwe",
          "Mana",
          "Matatu",
          "Mashanu"
        ],
        "explain": "\"Matatu\" = Three.",
        "explainFr": "« Matatu » = Trois."
      }
    ]
  },
  {
    "id": "sn-k2b-4",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Rini? Nei? When and why",
    "titleFr": "Rini ? Nei ? Quand et pourquoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2b4-q1",
        "type": "multiple-choice",
        "question": "Rufaro: \"Uchauya rini?\" What does she ask?",
        "questionFr": "Rufaro : « Uchauya rini ? » Que demande-t-elle ?",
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
          "line": "Uchauya rini?",
          "reply": "Mangwana!"
        }
      },
      {
        "id": "sn-k2b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Rini?\" mean?",
        "questionFr": "Que veut dire « Rini? » ?",
        "correctAnswer": "When?",
        "options": [
          "Rain is coming",
          "When?",
          "Now",
          "Why?"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "La pluie arrive",
          "Quand ?",
          "Maintenant",
          "Pourquoi ?"
        ],
        "explain": "\"Rini?\" = When?",
        "explainFr": "« Rini? » = Quand ?"
      },
      {
        "id": "sn-k2b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Nei?\" mean?",
        "questionFr": "Que veut dire « Nei? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Rain is coming",
          "Because",
          "Why?",
          "Now"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "La pluie arrive",
          "Parce que",
          "Pourquoi ?",
          "Maintenant"
        ],
        "explain": "\"Nei?\" = Why?",
        "explainFr": "« Nei? » = Pourquoi ?"
      },
      {
        "id": "sn-k2b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Nokuti\" mean?",
        "questionFr": "Que veut dire « Nokuti » ?",
        "correctAnswer": "Because",
        "options": [
          "Rain is coming",
          "When?",
          "Because",
          "I am hungry"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "La pluie arrive",
          "Quand ?",
          "Parce que",
          "J'ai faim"
        ],
        "explain": "\"Nokuti\" = Because.",
        "explainFr": "« Nokuti » = Parce que."
      },
      {
        "id": "sn-k2b4-q5",
        "type": "multiple-choice",
        "question": "Tinashe: \"Uri kuchema nei?\" What does he ask?",
        "questionFr": "Tinashe : « Uri kuchema nei ? » Que demande-t-il ?",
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
        "id": "sn-k2b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Mvura iri kuuya\" mean?",
        "questionFr": "Que veut dire « Mvura iri kuuya » ?",
        "correctAnswer": "Rain is coming",
        "options": [
          "Why?",
          "Because",
          "I am hungry",
          "Rain is coming"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "Pourquoi ?",
          "Parce que",
          "J'ai faim",
          "La pluie arrive"
        ],
        "explain": "\"Mvura\" = water AND rain.",
        "explainFr": "« Mvura » = l'eau ET la pluie."
      },
      {
        "id": "sn-k2b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndine nzara\" mean?",
        "questionFr": "Que veut dire « Ndine nzara » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "Why?",
          "I am hungry",
          "Rain is coming",
          "Because"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "Pourquoi ?",
          "J'ai faim",
          "La pluie arrive",
          "Parce que"
        ],
        "explain": "\"Ndine nzara\" = I have hunger: I am hungry.",
        "explainFr": "« Ndine nzara » = j'ai la faim : j'ai faim."
      },
      {
        "id": "sn-k2b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Zvino\" mean?",
        "questionFr": "Que veut dire « Zvino » ?",
        "correctAnswer": "Now",
        "options": [
          "Because",
          "Why?",
          "When?",
          "Now"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "Parce que",
          "Pourquoi ?",
          "Quand ?",
          "Maintenant"
        ],
        "explain": "\"Zvino\" = Now.",
        "explainFr": "« Zvino » = Maintenant."
      },
      {
        "id": "sn-k2b4-q9",
        "type": "multiple-choice",
        "question": "\"Ndiri kuenda kumba nokuti ndine nzara.\" Why is he going home?",
        "questionFr": "« Ndiri kuenda kumba nokuti ndine nzara. » Pourquoi rentre-t-il ?",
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
        "explain": "\"Nokuti\" = because; \"ndine nzara\" = I am hungry.",
        "explainFr": "« Nokuti » = parce que ; « ndine nzara » = j'ai faim."
      },
      {
        "id": "sn-k2b4-q10",
        "type": "type-answer",
        "question": "Type \"Because\" in Shona",
        "questionFr": "Écris « Parce que » en shona",
        "correctAnswer": "Nokuti",
        "explain": "\"Nokuti\" = Because.",
        "explainFr": "« Nokuti » = Parce que."
      },
      {
        "id": "sn-k2b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Shona?",
        "questionFr": "Comment dit-on « Pourquoi ? » en shona ?",
        "correctAnswer": "Nei?",
        "options": [
          "Mvura iri kuuya",
          "Nei?",
          "Ndine nzara",
          "Rini?"
        ],
        "explain": "\"Nei?\" = Why?",
        "explainFr": "« Nei? » = Pourquoi ?"
      },
      {
        "id": "sn-k2b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Shona?",
        "questionFr": "Comment dit-on « Quand ? » en shona ?",
        "correctAnswer": "Rini?",
        "options": [
          "Ndine nzara",
          "Rini?",
          "Nokuti",
          "Nei?"
        ],
        "explain": "\"Rini?\" = When?",
        "explainFr": "« Rini? » = Quand ?"
      },
      {
        "id": "sn-k2b4-q13",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Mvura iri kuuya! Tora tswanda.\"",
        "questionFr": "Fais ce que dit Rufaro : « Mvura iri kuuya! Tora tswanda. »",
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
        "explain": "\"Mvura iri kuuya\" = the rain is coming: take the basket in.",
        "explainFr": "« Mvura iri kuuya » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Mvura iri kuuya! Tora tswanda.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Now\" in Shona?",
        "questionFr": "Comment dit-on « Maintenant » en shona ?",
        "correctAnswer": "Zvino",
        "options": [
          "Rini?",
          "Zvino",
          "Nei?",
          "Ndine nzara"
        ],
        "explain": "\"Zvino\" = Now.",
        "explainFr": "« Zvino » = Maintenant."
      },
      {
        "id": "sn-k2b4-q15",
        "type": "type-answer",
        "question": "Type \"Why?\" in Shona",
        "questionFr": "Écris « Pourquoi ? » en shona",
        "correctAnswer": "Nei",
        "explain": "\"Nei?\" = Why?",
        "explainFr": "« Nei? » = Pourquoi ?"
      },
      {
        "id": "sn-k2b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Shona?",
        "questionFr": "Comment dit-on « Parce que » en shona ?",
        "correctAnswer": "Nokuti",
        "options": [
          "Zvino",
          "Mvura iri kuuya",
          "Nokuti",
          "Rini?"
        ],
        "explain": "\"Nokuti\" = Because.",
        "explainFr": "« Nokuti » = Parce que."
      },
      {
        "id": "sn-k2b4-q17",
        "type": "multiple-choice",
        "question": "Which word means \"because\"?",
        "questionFr": "Quel mot veut dire « parce que » ?",
        "correctAnswer": "Nokuti",
        "options": [
          "Nokuti",
          "Kupi",
          "Zvino",
          "Ani"
        ]
      },
      {
        "id": "sn-k2b4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Shona?",
        "questionFr": "Comment dit-on « J'ai faim » en shona ?",
        "correctAnswer": "Ndine nzara",
        "options": [
          "Mvura iri kuuya",
          "Ndine nzara",
          "Nokuti",
          "Nei?"
        ],
        "explain": "\"Ndine nzara\" = I have hunger: I am hungry.",
        "explainFr": "« Ndine nzara » = j'ai la faim : j'ai faim."
      },
      {
        "id": "sn-k2b4-q19",
        "type": "type-answer",
        "question": "Type \"When?\" in Shona",
        "questionFr": "Écris « Quand ? » en shona",
        "correctAnswer": "Rini",
        "explain": "\"Rini?\" = When?",
        "explainFr": "« Rini? » = Quand ?"
      },
      {
        "id": "sn-k2b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Rain is coming\" in Shona?",
        "questionFr": "Comment dit-on « La pluie arrive » en shona ?",
        "correctAnswer": "Mvura iri kuuya",
        "options": [
          "Nei?",
          "Mvura iri kuuya",
          "Ndine nzara",
          "Rini?"
        ],
        "explain": "\"Mvura\" = water AND rain.",
        "explainFr": "« Mvura » = l'eau ET la pluie."
      }
    ]
  },
  {
    "id": "sn-k2b-5",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the questions chest",
    "titleFr": "Révision : le coffre des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2b5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"This\" in Shona?",
        "questionFr": "Comment dit-on « Ceci » en shona ?",
        "correctAnswer": "Ichi",
        "options": [
          "Ani?",
          "Ichi chii?",
          "Ichi",
          "Ndiani?"
        ],
        "explain": "\"Ichi\" = This.",
        "explainFr": "« Ichi » = Ceci."
      },
      {
        "id": "sn-k2b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Mangani?\" mean?",
        "questionFr": "Que veut dire « Mangani? » ?",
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
        "explain": "\"Mangani\" = how many (for things like madhumbe).",
        "explainFr": "« Mangani » = combien (pour des choses comme madhumbe)."
      },
      {
        "id": "sn-k2b5-q3",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Mvura iri kuuya! Tora tswanda.\"",
        "questionFr": "Fais ce que dit Rufaro : « Mvura iri kuuya! Tora tswanda. »",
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
        "explain": "\"Mvura iri kuuya\" = the rain is coming: take the basket in.",
        "explainFr": "« Mvura iri kuuya » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Mvura iri kuuya! Tora tswanda.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2b5-q4",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Chikoro chiri kurudyi\" = the school is on the right. \"Ikoko\" = there.",
        "explainFr": "« Chikoro chiri kurudyi » = l'école est à droite. « Ikoko » = là-bas.",
        "place": {
          "kind": "road",
          "line": "Chikoro chiri kurudyi. Enda ikoko!"
        }
      },
      {
        "id": "sn-k2b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Shona?",
        "questionFr": "Comment dit-on « Quatre » en shona ?",
        "correctAnswer": "Mana",
        "options": [
          "Mangani?",
          "Maviri",
          "Mana",
          "Rimwe"
        ],
        "explain": "\"Mana\" = Four.",
        "explainFr": "« Mana » = Quatre."
      },
      {
        "id": "sn-k2b5-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndine nzara\" mean?",
        "questionFr": "Que veut dire « Ndine nzara » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "Why?",
          "I am hungry",
          "Rain is coming",
          "Because"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "Pourquoi ?",
          "J'ai faim",
          "La pluie arrive",
          "Parce que"
        ],
        "explain": "\"Ndine nzara\" = I have hunger: I am hungry.",
        "explainFr": "« Ndine nzara » = j'ai la faim : j'ai faim."
      },
      {
        "id": "sn-k2b5-q7",
        "type": "multiple-choice",
        "question": "Tinashe: \"Uri kuchema nei?\" What does he ask?",
        "questionFr": "Tinashe : « Uri kuchema nei ? » Que demande-t-il ?",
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
        "id": "sn-k2b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Kure\" mean?",
        "questionFr": "Que veut dire « Kure » ?",
        "correctAnswer": "Far",
        "options": [
          "Near, close by",
          "Where are you going?",
          "Far",
          "I am going home"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Tout près",
          "Où vas-tu ?",
          "Loin",
          "Je rentre à la maison"
        ],
        "explain": "\"Kure\" = Far.",
        "explainFr": "« Kure » = Loin."
      },
      {
        "id": "sn-k2b5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Shona?",
        "questionFr": "Comment dit-on « Qui ? » en shona ?",
        "correctAnswer": "Ani?",
        "options": [
          "Chii?",
          "Ani?",
          "Ichi",
          "Ndiani?"
        ],
        "explain": "\"Ani?\" = Who?",
        "explainFr": "« Ani? » = Qui ?"
      },
      {
        "id": "sn-k2b5-q10",
        "type": "multiple-choice",
        "question": "Sekuru asks \"Une madhumbe mangani?\" What does he want to know?",
        "questionFr": "Sekuru demande « Une madhumbe mangani ? » Que veut-il savoir ?",
        "correctAnswer": "How many taro roots you have",
        "options": [
          "How many taro roots you have",
          "Where the taro is",
          "Who cooked the taro",
          "If the taro is good"
        ],
        "correctAnswerFr": "Combien de taros tu as",
        "optionsFr": [
          "Combien de taros tu as",
          "Où est le taro",
          "Qui a cuit le taro",
          "Si le taro est bon"
        ],
        "explain": "\"Une\" = you have, \"mangani\" = how many.",
        "explainFr": "« Une » = tu as, « mangani » = combien."
      },
      {
        "id": "sn-k2b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Now\" in Shona?",
        "questionFr": "Comment dit-on « Maintenant » en shona ?",
        "correctAnswer": "Zvino",
        "options": [
          "Rini?",
          "Zvino",
          "Nei?",
          "Ndine nzara"
        ],
        "explain": "\"Zvino\" = Now.",
        "explainFr": "« Zvino » = Maintenant."
      },
      {
        "id": "sn-k2b5-q12",
        "type": "multiple-choice",
        "question": "What does \"Ndiri kuenda kumba\" mean?",
        "questionFr": "Que veut dire « Ndiri kuenda kumba » ?",
        "correctAnswer": "I am going home",
        "options": [
          "Near, close by",
          "Where?",
          "I am going home",
          "Where are you going?"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Tout près",
          "Où ?",
          "Je rentre à la maison",
          "Où vas-tu ?"
        ],
        "explain": "\"Ndiri kuenda kumba\" = I am going home.",
        "explainFr": "« Ndiri kuenda kumba » = Je rentre à la maison."
      },
      {
        "id": "sn-k2b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Shona?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en shona ?",
        "correctAnswer": "Ndiani?",
        "options": [
          "Ichi",
          "Ichi chii?",
          "Ndiani?",
          "Ichokwadi"
        ],
        "explain": "\"Ndiani?\" = Who is it?",
        "explainFr": "« Ndiani? » = Qui est-ce ?"
      },
      {
        "id": "sn-k2b5-q14",
        "type": "multiple-choice",
        "question": "What does \"Rini?\" mean?",
        "questionFr": "Que veut dire « Rini? » ?",
        "correctAnswer": "When?",
        "options": [
          "Rain is coming",
          "When?",
          "Now",
          "Why?"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "La pluie arrive",
          "Quand ?",
          "Maintenant",
          "Pourquoi ?"
        ],
        "explain": "\"Rini?\" = When?",
        "explainFr": "« Rini? » = Quand ?"
      },
      {
        "id": "sn-k2b5-q15",
        "type": "multiple-choice",
        "question": "Sekuru Shumba asks: \"Ndipe dhumbe rimwe.\" Give the right number.",
        "questionFr": "Sekuru Shumba demande : « Ndipe dhumbe rimwe. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Rimwe\" = one: dhumbe rimwe = one taro. The number comes AFTER the thing and agrees with it.",
        "explainFr": "« Rimwe » = un : dhumbe rimwe = un taro. Le nombre vient APRÈS la chose et s'accorde avec elle.",
        "act": {
          "scene": "obi",
          "line": "Ndipe dhumbe rimwe.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "sn-k2b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Shona?",
        "questionFr": "Comment dit-on « Trois » en shona ?",
        "correctAnswer": "Matatu",
        "options": [
          "Rimwe",
          "Mana",
          "Matatu",
          "Mashanu"
        ],
        "explain": "\"Matatu\" = Three.",
        "explainFr": "« Matatu » = Trois."
      },
      {
        "id": "sn-k2b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Shona?",
        "questionFr": "Comment dit-on « Où ? » en shona ?",
        "correctAnswer": "Kupi?",
        "options": [
          "Ndiri kuenda kumba",
          "Kure",
          "Kupi?",
          "Pedyo"
        ],
        "explain": "\"Kupi?\" = Where?",
        "explainFr": "« Kupi? » = Où ?"
      },
      {
        "id": "sn-k2b5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Shona?",
        "questionFr": "Comment dit-on « Où est-ce ? » en shona ?",
        "correctAnswer": "Chiri kupi?",
        "options": [
          "Uri kuenda kupi?",
          "Chiri kupi?",
          "Pedyo",
          "Kure"
        ],
        "explain": "\"Chiri kupi?\" = Where is it?",
        "explainFr": "« Chiri kupi? » = Où est-ce ?"
      },
      {
        "id": "sn-k2b5-q19",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Ndapota, ndipe kapu iyi.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Ndapota, ndipe kapu iyi. »",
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
          "line": "Ndapota, ndipe kapu iyi.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2b5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is true, that is right\" in Shona?",
        "questionFr": "Comment dit-on « C'est vrai » en shona ?",
        "correctAnswer": "Ichokwadi",
        "options": [
          "Ichi chii?",
          "Ichi",
          "Ichokwadi",
          "Ndiani?"
        ],
        "explain": "\"Chokwadi\" = truth.",
        "explainFr": "« Chokwadi » = la vérité."
      }
    ]
  },
  {
    "id": "sn-k2b-6",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Mibvunzo padare: questions at the dare",
    "titleFr": "Mibvunzo padare : des questions au dare",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2b6-q1",
        "type": "multiple-choice",
        "question": "Tinashe: \"Uri kuenda kupi?\" You are going to the market. What do you say?",
        "questionFr": "Tinashe : « Uri kuenda kupi ? » Tu vas au marché. Que dis-tu ?",
        "correctAnswer": "Ndiri kuenda kumusika",
        "options": [
          "Ndiri kuenda kumusika",
          "Ndiri kuenda kumba",
          "Ndiri kuenda kuchikoro",
          "Ndiani"
        ],
        "talk": {
          "who": "ugo",
          "line": "Uri kuenda kupi?"
        }
      },
      {
        "id": "sn-k2b6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Shona?",
        "questionFr": "Comment dit-on « J'ai faim » en shona ?",
        "correctAnswer": "Ndine nzara",
        "options": [
          "Mvura iri kuuya",
          "Ndine nzara",
          "Nokuti",
          "Nei?"
        ],
        "explain": "\"Ndine nzara\" = I have hunger: I am hungry.",
        "explainFr": "« Ndine nzara » = j'ai la faim : j'ai faim."
      },
      {
        "id": "sn-k2b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Now\" in Shona?",
        "questionFr": "Comment dit-on « Maintenant » en shona ?",
        "correctAnswer": "Zvino",
        "options": [
          "Rini?",
          "Zvino",
          "Nei?",
          "Ndine nzara"
        ],
        "explain": "\"Zvino\" = Now.",
        "explainFr": "« Zvino » = Maintenant."
      },
      {
        "id": "sn-k2b6-q4",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
          "line": "Enda wakananga!"
        }
      },
      {
        "id": "sn-k2b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Shona?",
        "questionFr": "Comment dit-on « Loin » en shona ?",
        "correctAnswer": "Kure",
        "options": [
          "Pedyo",
          "Kure",
          "Chiri kupi?",
          "Uri kuenda kupi?"
        ],
        "explain": "\"Kure\" = Far.",
        "explainFr": "« Kure » = Loin."
      },
      {
        "id": "sn-k2b6-q6",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Ani",
        "options": [
          "Ani",
          "Chii",
          "Kupi",
          "Mangani"
        ]
      },
      {
        "id": "sn-k2b6-q7",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndipe madhumbe maviri.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndipe madhumbe maviri. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Two taro roots.",
        "explainFr": "Deux taros.",
        "act": {
          "scene": "obi",
          "line": "Ndipe madhumbe maviri.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "sn-k2b6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Shona?",
        "questionFr": "Comment dit-on « Cinq » en shona ?",
        "correctAnswer": "Mashanu",
        "options": [
          "Mangani?",
          "Maviri",
          "Matatu",
          "Mashanu"
        ],
        "explain": "\"Mashanu\" = Five.",
        "explainFr": "« Mashanu » = Cinq."
      },
      {
        "id": "sn-k2b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Shona?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en shona ?",
        "correctAnswer": "Ndiri kuenda kumba",
        "options": [
          "Uri kuenda kupi?",
          "Kure",
          "Ndiri kuenda kumba",
          "Pedyo"
        ],
        "explain": "\"Ndiri kuenda kumba\" = I am going home.",
        "explainFr": "« Ndiri kuenda kumba » = Je rentre à la maison."
      },
      {
        "id": "sn-k2b6-q10",
        "type": "multiple-choice",
        "question": "Sekuru holds up his walking stick: \"Ichi chii?\" What is he asking?",
        "questionFr": "Sekuru lève sa canne : « Ichi chii ? » Que demande-t-il ?",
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
        "id": "sn-k2b6-q11",
        "type": "type-answer",
        "question": "Type \"Who?\" in Shona",
        "questionFr": "Écris « Qui ? » en shona",
        "correctAnswer": "Ani",
        "explain": "\"Ani?\" = Who?",
        "explainFr": "« Ani? » = Qui ?"
      },
      {
        "id": "sn-k2b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Zvino\" mean?",
        "questionFr": "Que veut dire « Zvino » ?",
        "correctAnswer": "Now",
        "options": [
          "Because",
          "Why?",
          "When?",
          "Now"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "Parce que",
          "Pourquoi ?",
          "Quand ?",
          "Maintenant"
        ],
        "explain": "\"Zvino\" = Now.",
        "explainFr": "« Zvino » = Maintenant."
      },
      {
        "id": "sn-k2b6-q13",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "Left to go home (\"dzokera\" = go back to).",
        "explainFr": "À gauche pour rentrer (« dzokera » = retourner à).",
        "place": {
          "kind": "road",
          "line": "Enda kuruboshwe, dzokera kumba."
        }
      },
      {
        "id": "sn-k2b6-q14",
        "type": "multiple-choice",
        "question": "What does \"Ichi chii?\" mean?",
        "questionFr": "Que veut dire « Ichi chii? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "Who?",
          "What?",
          "What is this?",
          "Who is it?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qui ?",
          "Quoi ?",
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Ichi\" = this (thing).",
        "explainFr": "« Ichi » = ceci."
      },
      {
        "id": "sn-k2b6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Shona?",
        "questionFr": "Comment dit-on « Un » en shona ?",
        "correctAnswer": "Rimwe",
        "options": [
          "Mana",
          "Matatu",
          "Rimwe",
          "Mangani?"
        ],
        "explain": "\"Rimwe\" = one (dhumbe rimwe). Counting aloud: potsi, piri, tatu...",
        "explainFr": "« Rimwe » = un (dhumbe rimwe). Pour compter : potsi, piri, tatu..."
      },
      {
        "id": "sn-k2b6-q16",
        "type": "multiple-choice",
        "question": "Sekuru Shumba asks: \"Ndinoda madhumbe matatu.\" Give the right number.",
        "questionFr": "Sekuru Shumba demande : « Ndinoda madhumbe matatu. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three taro roots for Sekuru.",
        "explainFr": "Trois taros pour Sekuru.",
        "act": {
          "scene": "obi",
          "line": "Ndinoda madhumbe matatu.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "sn-k2b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Nokuti\" mean?",
        "questionFr": "Que veut dire « Nokuti » ?",
        "correctAnswer": "Because",
        "options": [
          "Rain is coming",
          "When?",
          "Because",
          "I am hungry"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "La pluie arrive",
          "Quand ?",
          "Parce que",
          "J'ai faim"
        ],
        "explain": "\"Nokuti\" = Because.",
        "explainFr": "« Nokuti » = Parce que."
      },
      {
        "id": "sn-k2b6-q18",
        "type": "multiple-choice",
        "question": "What does \"Mangani?\" mean?",
        "questionFr": "Que veut dire « Mangani? » ?",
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
        "explain": "\"Mangani\" = how many (for things like madhumbe).",
        "explainFr": "« Mangani » = combien (pour des choses comme madhumbe)."
      },
      {
        "id": "sn-k2b6-q19",
        "type": "multiple-choice",
        "question": "\"Wauya nei?\" The best answer:",
        "questionFr": "« Wauya nei ? » La meilleure réponse :",
        "correctAnswer": "Nokuti ndinoda kukuona",
        "options": [
          "Nokuti ndinoda kukuona",
          "Mangani",
          "Ani",
          "Ichi chii"
        ],
        "explain": "\"Wauya nei?\" = why did you come? \"Because I want to see you.\"",
        "explainFr": "« Wauya nei ? » = pourquoi es-tu venu ? « Parce que je veux te voir. »"
      },
      {
        "id": "sn-k2b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Ichi\" mean?",
        "questionFr": "Que veut dire « Ichi » ?",
        "correctAnswer": "This",
        "options": [
          "What is this?",
          "This",
          "What?",
          "It is true, that is right"
        ],
        "correctAnswerFr": "Ceci",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Ceci",
          "Quoi ?",
          "C'est vrai"
        ],
        "explain": "\"Ichi\" = This.",
        "explainFr": "« Ichi » = Ceci."
      }
    ]
  },
  {
    "id": "sn-k2b-7",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The questions test",
    "titleFr": "L'épreuve des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2b7-q1",
        "type": "multiple-choice",
        "question": "The questions test. Sekuru points at the market path: \"Musika uri kupi?\" Where is it?",
        "questionFr": "L'épreuve des questions. Sekuru montre le chemin du marché : « Musika uri kupi ? » Où est-il ?",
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
          "line": "Musika uri kupi?"
        }
      },
      {
        "id": "sn-k2b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Ichi chii?\" mean?",
        "questionFr": "Que veut dire « Ichi chii? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "Who?",
          "What?",
          "What is this?",
          "Who is it?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qui ?",
          "Quoi ?",
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Ichi\" = this (thing).",
        "explainFr": "« Ichi » = ceci."
      },
      {
        "id": "sn-k2b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"It is true, that is right\" in Shona?",
        "questionFr": "Comment dit-on « C'est vrai » en shona ?",
        "correctAnswer": "Ichokwadi",
        "options": [
          "Ichi chii?",
          "Ichi",
          "Ichokwadi",
          "Ndiani?"
        ],
        "explain": "\"Chokwadi\" = truth.",
        "explainFr": "« Chokwadi » = la vérité."
      },
      {
        "id": "sn-k2b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Uri kuenda kupi?\" mean?",
        "questionFr": "Que veut dire « Uri kuenda kupi? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Where is it?",
          "Near, close by",
          "Far",
          "Where are you going?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Où est-ce ?",
          "Tout près",
          "Loin",
          "Où vas-tu ?"
        ],
        "explain": "\"Uri kuenda\" = you are going.",
        "explainFr": "« Uri kuenda » = tu es en train d'aller."
      },
      {
        "id": "sn-k2b7-m4",
        "type": "multiple-choice",
        "question": "\"Ndiri kuenda kumba nokuti ndine nzara.\" Why is he going home?",
        "questionFr": "« Ndiri kuenda kumba nokuti ndine nzara. » Pourquoi rentre-t-il ?",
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
        "explain": "\"Nokuti\" = because; \"ndine nzara\" = I am hungry.",
        "explainFr": "« Nokuti » = parce que ; « ndine nzara » = j'ai faim."
      },
      {
        "id": "sn-k2b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Nei?\" mean?",
        "questionFr": "Que veut dire « Nei? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Rain is coming",
          "Because",
          "Why?",
          "Now"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "La pluie arrive",
          "Parce que",
          "Pourquoi ?",
          "Maintenant"
        ],
        "explain": "\"Nei?\" = Why?",
        "explainFr": "« Nei? » = Pourquoi ?"
      },
      {
        "id": "sn-k2b7-m6",
        "type": "multiple-choice",
        "question": "Sekuru Shumba asks: \"Ndinoda madhumbe matatu.\" Give the right number.",
        "questionFr": "Sekuru Shumba demande : « Ndinoda madhumbe matatu. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three taro roots for Sekuru.",
        "explainFr": "Trois taros pour Sekuru.",
        "act": {
          "scene": "obi",
          "line": "Ndinoda madhumbe matatu.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "sn-k2b7-m7",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Shona",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en shona",
        "correctAnswer": "Ichi chii",
        "explain": "\"Ichi\" = this (thing).",
        "explainFr": "« Ichi » = ceci."
      },
      {
        "id": "sn-k2b7-m8",
        "type": "multiple-choice",
        "question": "What does \"Ndine nzara\" mean?",
        "questionFr": "Que veut dire « Ndine nzara » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "Why?",
          "I am hungry",
          "Rain is coming",
          "Because"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "Pourquoi ?",
          "J'ai faim",
          "La pluie arrive",
          "Parce que"
        ],
        "explain": "\"Ndine nzara\" = I have hunger: I am hungry.",
        "explainFr": "« Ndine nzara » = j'ai la faim : j'ai faim."
      },
      {
        "id": "sn-k2b7-m9",
        "type": "multiple-choice",
        "question": "What does \"Pedyo\" mean?",
        "questionFr": "Que veut dire « Pedyo » ?",
        "correctAnswer": "Near, close by",
        "options": [
          "Near, close by",
          "Where is it?",
          "Far",
          "Where?"
        ],
        "correctAnswerFr": "Tout près",
        "optionsFr": [
          "Tout près",
          "Où est-ce ?",
          "Loin",
          "Où ?"
        ],
        "explain": "\"Pedyo\" = Near, close by.",
        "explainFr": "« Pedyo » = Tout près."
      },
      {
        "id": "sn-k2b7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Shona?",
        "questionFr": "Comment dit-on « Un » en shona ?",
        "correctAnswer": "Rimwe",
        "options": [
          "Mana",
          "Matatu",
          "Rimwe",
          "Mangani?"
        ],
        "explain": "\"Rimwe\" = one (dhumbe rimwe). Counting aloud: potsi, piri, tatu...",
        "explainFr": "« Rimwe » = un (dhumbe rimwe). Pour compter : potsi, piri, tatu..."
      },
      {
        "id": "sn-k2b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Shona?",
        "questionFr": "Comment dit-on « Quatre » en shona ?",
        "correctAnswer": "Mana",
        "options": [
          "Mangani?",
          "Maviri",
          "Mana",
          "Rimwe"
        ],
        "explain": "\"Mana\" = Four.",
        "explainFr": "« Mana » = Quatre."
      },
      {
        "id": "sn-k2b7-m12",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Ani",
        "options": [
          "Ani",
          "Chii",
          "Kupi",
          "Mangani"
        ]
      },
      {
        "id": "sn-k2b7-m13",
        "type": "multiple-choice",
        "question": "What does \"Mangani?\" mean?",
        "questionFr": "Que veut dire « Mangani? » ?",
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
        "explain": "\"Mangani\" = how many (for things like madhumbe).",
        "explainFr": "« Mangani » = combien (pour des choses comme madhumbe)."
      },
      {
        "id": "sn-k2b7-m14",
        "type": "multiple-choice",
        "question": "Is the market near? Rufaro: \"Kwete, uri kure.\" What does she mean?",
        "questionFr": "Le marché est-il près ? Rufaro : « Kwete, uri kure. » Que veut-elle dire ?",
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
        "id": "sn-k2b7-m15",
        "type": "multiple-choice",
        "question": "What does \"Mvura iri kuuya\" mean?",
        "questionFr": "Que veut dire « Mvura iri kuuya » ?",
        "correctAnswer": "Rain is coming",
        "options": [
          "Why?",
          "Because",
          "I am hungry",
          "Rain is coming"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "Pourquoi ?",
          "Parce que",
          "J'ai faim",
          "La pluie arrive"
        ],
        "explain": "\"Mvura\" = water AND rain.",
        "explainFr": "« Mvura » = l'eau ET la pluie."
      },
      {
        "id": "sn-k2b7-m16",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndipe madhumbe maviri.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndipe madhumbe maviri. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Two taro roots.",
        "explainFr": "Deux taros.",
        "act": {
          "scene": "obi",
          "line": "Ndipe madhumbe maviri.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "sn-k2b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Shona?",
        "questionFr": "Comment dit-on « Deux » en shona ?",
        "correctAnswer": "Maviri",
        "options": [
          "Rimwe",
          "Mangani?",
          "Maviri",
          "Mana"
        ],
        "explain": "\"Maviri\" = Two.",
        "explainFr": "« Maviri » = Deux."
      },
      {
        "id": "sn-k2b7-m18",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Shona",
        "questionFr": "Écris « Où est-ce ? » en shona",
        "correctAnswer": "Chiri kupi",
        "explain": "\"Chiri kupi?\" = Where is it?",
        "explainFr": "« Chiri kupi? » = Où est-ce ?"
      },
      {
        "id": "sn-k2b7-q20",
        "type": "multiple-choice",
        "question": "Sekuru nods: \"Unoziva kubvunza!\" What does he say?",
        "questionFr": "Sekuru hoche la tête : « Unoziva kubvunza ! » Que dit-il ?",
        "correctAnswer": "You know how to ask!",
        "options": [
          "You know how to ask!",
          "You are lost!",
          "Go home!",
          "Bring the taro!"
        ],
        "correctAnswerFr": "Tu sais poser des questions !",
        "optionsFr": [
          "Tu sais poser des questions !",
          "Tu es perdu !",
          "Rentre !",
          "Apporte le taro !"
        ],
        "explain": "\"Unoziva\" = you know, \"kubvunza\" = to ask.",
        "explainFr": "« Unoziva » = tu sais, « kubvunza » = demander.",
        "talk": {
          "who": "elder",
          "line": "Unoziva kubvunza!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "sn-k2c-1",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Tsumo: what proverbs are",
    "titleFr": "Tsumo : ce que sont les proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2c1-q1",
        "type": "multiple-choice",
        "question": "Sekuru says \"Teerera tsumo iyi.\" What is he going to do?",
        "questionFr": "Sekuru dit « Teerera tsumo iyi. » Que va-t-il faire ?",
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
          "line": "Teerera tsumo iyi, mwana wangu."
        }
      },
      {
        "id": "sn-k2c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Tsumo\" mean?",
        "questionFr": "Que veut dire « Tsumo » ?",
        "correctAnswer": "A proverb, saying",
        "options": [
          "A proverb, saying",
          "Wisdom",
          "Cleverness",
          "Listen"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Un proverbe",
          "Sagesse",
          "Intelligence",
          "Écoute"
        ],
        "explain": "\"Tsumo\" = a proverb (one or many).",
        "explainFr": "« Tsumo » = un proverbe (un ou plusieurs)."
      },
      {
        "id": "sn-k2c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Huchenjeri\" mean?",
        "questionFr": "Que veut dire « Huchenjeri » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Listen",
          "A proverb, saying",
          "The elders",
          "Wisdom"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Écoute",
          "Un proverbe",
          "Les anciens",
          "Sagesse"
        ],
        "explain": "\"Huchenjeri\" = Wisdom.",
        "explainFr": "« Huchenjeri » = Sagesse."
      },
      {
        "id": "sn-k2c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Ungwaru\" mean?",
        "questionFr": "Que veut dire « Ungwaru » ?",
        "correctAnswer": "Cleverness",
        "options": [
          "The elders",
          "The ancestors",
          "A proverb, saying",
          "Cleverness"
        ],
        "correctAnswerFr": "Intelligence",
        "optionsFr": [
          "Les anciens",
          "Les ancêtres",
          "Un proverbe",
          "Intelligence"
        ],
        "explain": "\"Ungwaru\" = Cleverness.",
        "explainFr": "« Ungwaru » = Intelligence."
      },
      {
        "id": "sn-k2c1-q5",
        "type": "multiple-choice",
        "question": "Sekuru: \"Tsumo dzinobva kumadzitateguru.\" What does he mean?",
        "questionFr": "Sekuru : « Tsumo dzinobva kumadzitateguru. » Que veut-il dire ?",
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
        "id": "sn-k2c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Madzitateguru\" mean?",
        "questionFr": "Que veut dire « Madzitateguru » ?",
        "correctAnswer": "The ancestors",
        "options": [
          "The ancestors",
          "Wisdom",
          "The elders",
          "Listen"
        ],
        "correctAnswerFr": "Les ancêtres",
        "optionsFr": [
          "Les ancêtres",
          "Sagesse",
          "Les anciens",
          "Écoute"
        ],
        "explain": "\"Madzitateguru\" = the forefathers, the ancestors.",
        "explainFr": "« Madzitateguru » = les aïeux, les ancêtres."
      },
      {
        "id": "sn-k2c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Teerera\" mean?",
        "questionFr": "Que veut dire « Teerera » ?",
        "correctAnswer": "Listen",
        "options": [
          "Cleverness",
          "Listen",
          "A proverb, saying",
          "The ancestors"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Intelligence",
          "Écoute",
          "Un proverbe",
          "Les ancêtres"
        ],
        "explain": "\"Teerera\" = Listen.",
        "explainFr": "« Teerera » = Écoute."
      },
      {
        "id": "sn-k2c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Vakuru\" mean?",
        "questionFr": "Que veut dire « Vakuru » ?",
        "correctAnswer": "The elders",
        "options": [
          "A proverb, saying",
          "Listen",
          "Cleverness",
          "The elders"
        ],
        "correctAnswerFr": "Les anciens",
        "optionsFr": [
          "Un proverbe",
          "Écoute",
          "Intelligence",
          "Les anciens"
        ],
        "explain": "\"Vakuru\" = The elders.",
        "explainFr": "« Vakuru » = Les anciens."
      },
      {
        "id": "sn-k2c1-q9",
        "type": "multiple-choice",
        "question": "Who usually speaks in proverbs at the dare?",
        "questionFr": "Qui parle souvent en proverbes au dare ?",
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
        "explain": "At the dare the vakuru (elders) use tsumo to give advice without pointing at anyone: listen for the meaning.",
        "explainFr": "Au dare, les vakuru (anciens) utilisent les tsumo pour conseiller sans viser personne : écoute le sens."
      },
      {
        "id": "sn-k2c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"A proverb, saying\" in Shona?",
        "questionFr": "Comment dit-on « Un proverbe » en shona ?",
        "correctAnswer": "Tsumo",
        "options": [
          "Madzitateguru",
          "Ungwaru",
          "Tsumo",
          "Vakuru"
        ],
        "explain": "\"Tsumo\" = a proverb (one or many).",
        "explainFr": "« Tsumo » = un proverbe (un ou plusieurs)."
      },
      {
        "id": "sn-k2c1-q11",
        "type": "type-answer",
        "question": "Type \"A proverb, saying\" in Shona",
        "questionFr": "Écris « Un proverbe » en shona",
        "correctAnswer": "Tsumo",
        "explain": "\"Tsumo\" = a proverb (one or many).",
        "explainFr": "« Tsumo » = un proverbe (un ou plusieurs)."
      },
      {
        "id": "sn-k2c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"The elders\" in Shona?",
        "questionFr": "Comment dit-on « Les anciens » en shona ?",
        "correctAnswer": "Vakuru",
        "options": [
          "Vakuru",
          "Tsumo",
          "Teerera",
          "Ungwaru"
        ],
        "explain": "\"Vakuru\" = The elders.",
        "explainFr": "« Vakuru » = Les anciens."
      },
      {
        "id": "sn-k2c1-q13",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Gara pasi, teerera tsumo.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Gara pasi, teerera tsumo. »",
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
        "explain": "\"Gara pasi, teerera\" = sit and listen.",
        "explainFr": "« Gara pasi, teerera » = assieds-toi et écoute.",
        "act": {
          "scene": "obi",
          "line": "Gara pasi, teerera tsumo.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"The ancestors\" in Shona?",
        "questionFr": "Comment dit-on « Les ancêtres » en shona ?",
        "correctAnswer": "Madzitateguru",
        "options": [
          "Tsumo",
          "Teerera",
          "Huchenjeri",
          "Madzitateguru"
        ],
        "explain": "\"Madzitateguru\" = the forefathers, the ancestors.",
        "explainFr": "« Madzitateguru » = les aïeux, les ancêtres."
      },
      {
        "id": "sn-k2c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Cleverness\" in Shona?",
        "questionFr": "Comment dit-on « Intelligence » en shona ?",
        "correctAnswer": "Ungwaru",
        "options": [
          "Vakuru",
          "Teerera",
          "Ungwaru",
          "Madzitateguru"
        ],
        "explain": "\"Ungwaru\" = Cleverness.",
        "explainFr": "« Ungwaru » = Intelligence."
      },
      {
        "id": "sn-k2c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Shona?",
        "questionFr": "Comment dit-on « Sagesse » en shona ?",
        "correctAnswer": "Huchenjeri",
        "options": [
          "Huchenjeri",
          "Tsumo",
          "Vakuru",
          "Madzitateguru"
        ],
        "explain": "\"Huchenjeri\" = Wisdom.",
        "explainFr": "« Huchenjeri » = Sagesse."
      },
      {
        "id": "sn-k2c1-q17",
        "type": "multiple-choice",
        "question": "Which word means \"wisdom\"?",
        "questionFr": "Quel mot veut dire « sagesse » ?",
        "correctAnswer": "Huchenjeri",
        "options": [
          "Huchenjeri",
          "Mvura",
          "Ngoma",
          "Dare"
        ]
      },
      {
        "id": "sn-k2c1-q18",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Shona",
        "questionFr": "Écris « Sagesse » en shona",
        "correctAnswer": "Huchenjeri",
        "explain": "\"Huchenjeri\" = Wisdom.",
        "explainFr": "« Huchenjeri » = Sagesse."
      },
      {
        "id": "sn-k2c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Shona?",
        "questionFr": "Comment dit-on « Écoute » en shona ?",
        "correctAnswer": "Teerera",
        "options": [
          "Huchenjeri",
          "Madzitateguru",
          "Vakuru",
          "Teerera"
        ],
        "explain": "\"Teerera\" = Listen.",
        "explainFr": "« Teerera » = Écoute."
      },
      {
        "id": "sn-k2c1-q20",
        "type": "type-answer",
        "question": "Type \"Cleverness\" in Shona",
        "questionFr": "Écris « Intelligence » en shona",
        "correctAnswer": "Ungwaru",
        "explain": "\"Ungwaru\" = Cleverness.",
        "explainFr": "« Ungwaru » = Intelligence."
      }
    ]
  },
  {
    "id": "sn-k2c-2",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Chara chimwe: together we are strong",
    "titleFr": "Chara chimwe : ensemble nous sommes forts",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2c2-q1",
        "type": "multiple-choice",
        "question": "Sekuru: \"Chara chimwe hachitswanyi inda.\" What does it say?",
        "questionFr": "Sekuru : « Chara chimwe hachitswanyi inda. » Que dit-il ?",
        "correctAnswer": "One thumb cannot crush a louse",
        "options": [
          "One thumb cannot crush a louse",
          "Wash your hands",
          "Lice are small",
          "Cut your nails"
        ],
        "correctAnswerFr": "Un seul pouce ne peut pas écraser un pou",
        "optionsFr": [
          "Un seul pouce ne peut pas écraser un pou",
          "Lave-toi les mains",
          "Les poux sont petits",
          "Coupe tes ongles"
        ],
        "talk": {
          "who": "elder",
          "line": "Chara chimwe hachitswanyi inda."
        }
      },
      {
        "id": "sn-k2c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Chara\" mean?",
        "questionFr": "Que veut dire « Chara » ?",
        "correctAnswer": "Thumb",
        "options": [
          "Strength",
          "Thumb",
          "Together",
          "It does not crush"
        ],
        "correctAnswerFr": "Pouce",
        "optionsFr": [
          "Force",
          "Pouce",
          "Ensemble",
          "Il n'écrase pas"
        ],
        "explain": "\"Chara\" = Thumb.",
        "explainFr": "« Chara » = Pouce."
      },
      {
        "id": "sn-k2c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Inda\" mean?",
        "questionFr": "Que veut dire « Inda » ?",
        "correctAnswer": "Louse",
        "options": [
          "Louse",
          "Strength",
          "Together",
          "Thumb"
        ],
        "correctAnswerFr": "Pou",
        "optionsFr": [
          "Pou",
          "Force",
          "Ensemble",
          "Pouce"
        ],
        "explain": "\"Inda\" = Louse.",
        "explainFr": "« Inda » = Pou."
      },
      {
        "id": "sn-k2c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Hachitswanyi\" mean?",
        "questionFr": "Que veut dire « Hachitswanyi » ?",
        "correctAnswer": "It does not crush",
        "options": [
          "It does not crush",
          "Strength",
          "Louse",
          "Together"
        ],
        "correctAnswerFr": "Il n'écrase pas",
        "optionsFr": [
          "Il n'écrase pas",
          "Force",
          "Pou",
          "Ensemble"
        ],
        "explain": "\"Hachitswanyi\" = It does not crush.",
        "explainFr": "« Hachitswanyi » = Il n'écrase pas."
      },
      {
        "id": "sn-k2c2-q5",
        "type": "multiple-choice",
        "question": "What does the proverb teach?",
        "questionFr": "Que nous apprend ce proverbe ?",
        "correctAnswer": "Together we are strong",
        "options": [
          "Together we are strong",
          "Stay alone",
          "Thumbs are strong",
          "Never help others"
        ],
        "correctAnswerFr": "Ensemble nous sommes forts",
        "optionsFr": [
          "Ensemble nous sommes forts",
          "Reste seul",
          "Les pouces sont forts",
          "N'aide jamais les autres"
        ],
        "explain": "You need two thumbs to crush a louse: one person alone cannot do everything. \"Pamwe chete\" = together.",
        "explainFr": "Il faut deux pouces pour écraser un pou : seul, on ne peut pas tout faire. « Pamwe chete » = ensemble."
      },
      {
        "id": "sn-k2c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Chara chimwe hachitswanyi inda\" mean?",
        "questionFr": "Que veut dire « Chara chimwe hachitswanyi inda » ?",
        "correctAnswer": "One thumb cannot crush a louse",
        "options": [
          "Strength",
          "One thumb cannot crush a louse",
          "Thumb",
          "It does not crush"
        ],
        "correctAnswerFr": "Un seul pouce ne peut pas écraser un pou",
        "optionsFr": [
          "Force",
          "Un seul pouce ne peut pas écraser un pou",
          "Pouce",
          "Il n'écrase pas"
        ],
        "explain": "\"Chara chimwe hachitswanyi inda\" = One thumb cannot crush a louse.",
        "explainFr": "« Chara chimwe hachitswanyi inda » = Un seul pouce ne peut pas écraser un pou."
      },
      {
        "id": "sn-k2c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Pamwe chete\" mean?",
        "questionFr": "Que veut dire « Pamwe chete » ?",
        "correctAnswer": "Together",
        "options": [
          "Together",
          "Thumb",
          "It does not crush",
          "One thumb cannot crush a louse"
        ],
        "correctAnswerFr": "Ensemble",
        "optionsFr": [
          "Ensemble",
          "Pouce",
          "Il n'écrase pas",
          "Un seul pouce ne peut pas écraser un pou"
        ],
        "explain": "\"Pamwe chete\" = Together.",
        "explainFr": "« Pamwe chete » = Ensemble."
      },
      {
        "id": "sn-k2c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Simba\" mean?",
        "questionFr": "Que veut dire « Simba » ?",
        "correctAnswer": "Strength",
        "options": [
          "Strength",
          "Thumb",
          "Louse",
          "It does not crush"
        ],
        "correctAnswerFr": "Force",
        "optionsFr": [
          "Force",
          "Pouce",
          "Pou",
          "Il n'écrase pas"
        ],
        "explain": "\"Simba\" = Strength.",
        "explainFr": "« Simba » = Force."
      },
      {
        "id": "sn-k2c2-q9",
        "type": "multiple-choice",
        "question": "The whole village helps to fix Sekuru's roof. Which proverb fits?",
        "questionFr": "Tout le village aide à réparer le toit de Sekuru. Quel proverbe convient ?",
        "correctAnswer": "Chara chimwe hachitswanyi inda",
        "options": [
          "Chara chimwe hachitswanyi inda",
          "Mvura iri kuuya",
          "Ndine nzara",
          "Hazvina basa"
        ]
      },
      {
        "id": "sn-k2c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Strength\" in Shona?",
        "questionFr": "Comment dit-on « Force » en shona ?",
        "correctAnswer": "Simba",
        "options": [
          "Simba",
          "Chara",
          "Hachitswanyi",
          "Inda"
        ],
        "explain": "\"Simba\" = Strength.",
        "explainFr": "« Simba » = Force."
      },
      {
        "id": "sn-k2c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"It does not crush\" in Shona?",
        "questionFr": "Comment dit-on « Il n'écrase pas » en shona ?",
        "correctAnswer": "Hachitswanyi",
        "options": [
          "Simba",
          "Pamwe chete",
          "Chara chimwe hachitswanyi inda",
          "Hachitswanyi"
        ],
        "explain": "\"Hachitswanyi\" = It does not crush.",
        "explainFr": "« Hachitswanyi » = Il n'écrase pas."
      },
      {
        "id": "sn-k2c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Thumb\" in Shona?",
        "questionFr": "Comment dit-on « Pouce » en shona ?",
        "correctAnswer": "Chara",
        "options": [
          "Simba",
          "Inda",
          "Chara",
          "Chara chimwe hachitswanyi inda"
        ],
        "explain": "\"Chara\" = Thumb.",
        "explainFr": "« Chara » = Pouce."
      },
      {
        "id": "sn-k2c2-q13",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Huya, tishande pamwe chete.\"",
        "questionFr": "Fais ce que dit Rufaro : « Huya, tishande pamwe chete. »",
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
        "explain": "\"Tishande pamwe chete\" = let us work together.",
        "explainFr": "« Tishande pamwe chete » = travaillons ensemble.",
        "act": {
          "scene": "obi",
          "line": "Huya, tishande pamwe chete.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2c2-q14",
        "type": "type-answer",
        "question": "Type \"Louse\" in Shona",
        "questionFr": "Écris « Pou » en shona",
        "correctAnswer": "Inda",
        "explain": "\"Inda\" = Louse.",
        "explainFr": "« Inda » = Pou."
      },
      {
        "id": "sn-k2c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Shona?",
        "questionFr": "Comment dit-on « Ensemble » en shona ?",
        "correctAnswer": "Pamwe chete",
        "options": [
          "Hachitswanyi",
          "Pamwe chete",
          "Chara",
          "Inda"
        ],
        "explain": "\"Pamwe chete\" = Together.",
        "explainFr": "« Pamwe chete » = Ensemble."
      },
      {
        "id": "sn-k2c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"One thumb cannot crush a louse\" in Shona?",
        "questionFr": "Comment dit-on « Un seul pouce ne peut pas écraser un pou » en shona ?",
        "correctAnswer": "Chara chimwe hachitswanyi inda",
        "options": [
          "Pamwe chete",
          "Inda",
          "Hachitswanyi",
          "Chara chimwe hachitswanyi inda"
        ],
        "explain": "\"Chara chimwe hachitswanyi inda\" = One thumb cannot crush a louse.",
        "explainFr": "« Chara chimwe hachitswanyi inda » = Un seul pouce ne peut pas écraser un pou."
      },
      {
        "id": "sn-k2c2-q17",
        "type": "multiple-choice",
        "question": "Which words mean \"together\"?",
        "questionFr": "Quels mots veulent dire « ensemble » ?",
        "correctAnswer": "Pamwe chete",
        "options": [
          "Pamwe chete",
          "Chara",
          "Inda",
          "Kure"
        ]
      },
      {
        "id": "sn-k2c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Louse\" in Shona?",
        "questionFr": "Comment dit-on « Pou » en shona ?",
        "correctAnswer": "Inda",
        "options": [
          "Inda",
          "Chara chimwe hachitswanyi inda",
          "Hachitswanyi",
          "Simba"
        ],
        "explain": "\"Inda\" = Louse.",
        "explainFr": "« Inda » = Pou."
      },
      {
        "id": "sn-k2c2-q19",
        "type": "type-answer",
        "question": "Type \"It does not crush\" in Shona",
        "questionFr": "Écris « Il n'écrase pas » en shona",
        "correctAnswer": "Hachitswanyi",
        "explain": "\"Hachitswanyi\" = It does not crush.",
        "explainFr": "« Hachitswanyi » = Il n'écrase pas."
      },
      {
        "id": "sn-k2c2-q20",
        "type": "type-answer",
        "question": "Type \"Thumb\" in Shona",
        "questionFr": "Écris « Pouce » en shona",
        "correctAnswer": "Chara",
        "explain": "\"Chara\" = Thumb.",
        "explainFr": "« Chara » = Pouce."
      }
    ]
  },
  {
    "id": "sn-k2c-3",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Mubvunzi haarasiki: ask the way",
    "titleFr": "Mubvunzi haarasiki : demande le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2c3-q1",
        "type": "multiple-choice",
        "question": "Sekuru: \"Mubvunzi haarasiki.\" What does it say?",
        "questionFr": "Sekuru : « Mubvunzi haarasiki. » Que dit-il ?",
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
          "line": "Mubvunzi haarasiki."
        }
      },
      {
        "id": "sn-k2c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Nzira\" mean?",
        "questionFr": "Que veut dire « Nzira » ?",
        "correctAnswer": "Road, way",
        "options": [
          "Road, way",
          "Person",
          "One who asks",
          "Whoever asks does not get lost"
        ],
        "correctAnswerFr": "Route, chemin",
        "optionsFr": [
          "Route, chemin",
          "Personne",
          "Celui qui demande",
          "Qui demande ne se perd pas"
        ],
        "explain": "\"Nzira\" = Road, way.",
        "explainFr": "« Nzira » = Route, chemin."
      },
      {
        "id": "sn-k2c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Kubvunza\" mean?",
        "questionFr": "Que veut dire « Kubvunza » ?",
        "correctAnswer": "To ask",
        "options": [
          "One who asks",
          "Person",
          "To ask",
          "Road, way"
        ],
        "correctAnswerFr": "Demander",
        "optionsFr": [
          "Celui qui demande",
          "Personne",
          "Demander",
          "Route, chemin"
        ],
        "explain": "\"Kubvunza\" = To ask.",
        "explainFr": "« Kubvunza » = Demander."
      },
      {
        "id": "sn-k2c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Mubvunzi\" mean?",
        "questionFr": "Que veut dire « Mubvunzi » ?",
        "correctAnswer": "One who asks",
        "options": [
          "One who asks",
          "To ask",
          "Whoever asks does not get lost",
          "Road, way"
        ],
        "correctAnswerFr": "Celui qui demande",
        "optionsFr": [
          "Celui qui demande",
          "Demander",
          "Qui demande ne se perd pas",
          "Route, chemin"
        ],
        "explain": "\"Mubvunzi\" = One who asks.",
        "explainFr": "« Mubvunzi » = Celui qui demande."
      },
      {
        "id": "sn-k2c3-q5",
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
        "id": "sn-k2c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Haarasiki\" mean?",
        "questionFr": "Que veut dire « Haarasiki » ?",
        "correctAnswer": "Does not get lost",
        "options": [
          "Does not get lost",
          "Whoever asks does not get lost",
          "Road, way",
          "One who asks"
        ],
        "correctAnswerFr": "Ne se perd pas",
        "optionsFr": [
          "Ne se perd pas",
          "Qui demande ne se perd pas",
          "Route, chemin",
          "Celui qui demande"
        ],
        "explain": "\"Haarasiki\" = Does not get lost.",
        "explainFr": "« Haarasiki » = Ne se perd pas."
      },
      {
        "id": "sn-k2c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Munhu\" mean?",
        "questionFr": "Que veut dire « Munhu » ?",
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
        "explain": "\"Munhu\" = Person.",
        "explainFr": "« Munhu » = Personne."
      },
      {
        "id": "sn-k2c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Mubvunzi haarasiki\" mean?",
        "questionFr": "Que veut dire « Mubvunzi haarasiki » ?",
        "correctAnswer": "Whoever asks does not get lost",
        "options": [
          "To ask",
          "One who asks",
          "Whoever asks does not get lost",
          "Person"
        ],
        "correctAnswerFr": "Qui demande ne se perd pas",
        "optionsFr": [
          "Demander",
          "Celui qui demande",
          "Qui demande ne se perd pas",
          "Personne"
        ],
        "explain": "\"Mubvunzi haarasiki\" = Whoever asks does not get lost.",
        "explainFr": "« Mubvunzi haarasiki » = Qui demande ne se perd pas."
      },
      {
        "id": "sn-k2c3-q9",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Wabvunza nzira\" = you asked the way: good! Go straight.",
        "explainFr": "« Wabvunza nzira » = tu as demandé le chemin : bien ! Va tout droit.",
        "place": {
          "kind": "road",
          "line": "Wabvunza nzira? Zvakanaka! Enda wakananga."
        }
      },
      {
        "id": "sn-k2c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Person\" in Shona?",
        "questionFr": "Comment dit-on « Personne » en shona ?",
        "correctAnswer": "Munhu",
        "options": [
          "Mubvunzi",
          "Nzira",
          "Munhu",
          "Haarasiki"
        ],
        "explain": "\"Munhu\" = Person.",
        "explainFr": "« Munhu » = Personne."
      },
      {
        "id": "sn-k2c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"To ask\" in Shona?",
        "questionFr": "Comment dit-on « Demander » en shona ?",
        "correctAnswer": "Kubvunza",
        "options": [
          "Kubvunza",
          "Mubvunzi",
          "Nzira",
          "Munhu"
        ],
        "explain": "\"Kubvunza\" = To ask.",
        "explainFr": "« Kubvunza » = Demander."
      },
      {
        "id": "sn-k2c3-q12",
        "type": "type-answer",
        "question": "Type \"One who asks\" in Shona",
        "questionFr": "Écris « Celui qui demande » en shona",
        "correctAnswer": "Mubvunzi",
        "explain": "\"Mubvunzi\" = One who asks.",
        "explainFr": "« Mubvunzi » = Celui qui demande."
      },
      {
        "id": "sn-k2c3-q13",
        "type": "multiple-choice",
        "question": "You don't understand the teacher. Which proverb tells you to ask?",
        "questionFr": "Tu ne comprends pas le maître. Quel proverbe te dit de demander ?",
        "correctAnswer": "Mubvunzi haarasiki",
        "options": [
          "Mubvunzi haarasiki",
          "Chara chimwe hachitswanyi inda",
          "Mvura iri kuuya",
          "Hazvina basa"
        ]
      },
      {
        "id": "sn-k2c3-q14",
        "type": "type-answer",
        "question": "Type \"Road, way\" in Shona",
        "questionFr": "Écris « Route, chemin » en shona",
        "correctAnswer": "Nzira",
        "explain": "\"Nzira\" = Road, way.",
        "explainFr": "« Nzira » = Route, chemin."
      },
      {
        "id": "sn-k2c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Does not get lost\" in Shona?",
        "questionFr": "Comment dit-on « Ne se perd pas » en shona ?",
        "correctAnswer": "Haarasiki",
        "options": [
          "Kubvunza",
          "Haarasiki",
          "Munhu",
          "Mubvunzi"
        ],
        "explain": "\"Haarasiki\" = Does not get lost.",
        "explainFr": "« Haarasiki » = Ne se perd pas."
      },
      {
        "id": "sn-k2c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Whoever asks does not get lost\" in Shona?",
        "questionFr": "Comment dit-on « Qui demande ne se perd pas » en shona ?",
        "correctAnswer": "Mubvunzi haarasiki",
        "options": [
          "Haarasiki",
          "Mubvunzi haarasiki",
          "Munhu",
          "Nzira"
        ],
        "explain": "\"Mubvunzi haarasiki\" = Whoever asks does not get lost.",
        "explainFr": "« Mubvunzi haarasiki » = Qui demande ne se perd pas."
      },
      {
        "id": "sn-k2c3-q17",
        "type": "multiple-choice",
        "question": "Which word means \"road, way\"?",
        "questionFr": "Quel mot veut dire « route, chemin » ?",
        "correctAnswer": "Nzira",
        "options": [
          "Nzira",
          "Chara",
          "Inda",
          "Dare"
        ]
      },
      {
        "id": "sn-k2c3-q18",
        "type": "type-answer",
        "question": "Type \"To ask\" in Shona",
        "questionFr": "Écris « Demander » en shona",
        "correctAnswer": "Kubvunza",
        "explain": "\"Kubvunza\" = To ask.",
        "explainFr": "« Kubvunza » = Demander."
      },
      {
        "id": "sn-k2c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Shona?",
        "questionFr": "Comment dit-on « Route, chemin » en shona ?",
        "correctAnswer": "Nzira",
        "options": [
          "Kubvunza",
          "Nzira",
          "Mubvunzi haarasiki",
          "Mubvunzi"
        ],
        "explain": "\"Nzira\" = Road, way.",
        "explainFr": "« Nzira » = Route, chemin."
      },
      {
        "id": "sn-k2c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"One who asks\" in Shona?",
        "questionFr": "Comment dit-on « Celui qui demande » en shona ?",
        "correctAnswer": "Mubvunzi",
        "options": [
          "Mubvunzi haarasiki",
          "Kubvunza",
          "Haarasiki",
          "Mubvunzi"
        ],
        "explain": "\"Mubvunzi\" = One who asks.",
        "explainFr": "« Mubvunzi » = Celui qui demande."
      }
    ]
  },
  {
    "id": "sn-k2c-4",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Kugara hunzwana: living together, and the truth",
    "titleFr": "Kugara hunzwana : vivre ensemble, et la vérité",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2c4-q1",
        "type": "multiple-choice",
        "question": "Sekuru: \"Kugara hunzwana.\" What does it mean?",
        "questionFr": "Sekuru : « Kugara hunzwana. » Que veut-il dire ?",
        "correctAnswer": "To live together, people must understand each other",
        "options": [
          "To live together, people must understand each other",
          "Stay alone",
          "Always sit down",
          "Never talk"
        ],
        "correctAnswerFr": "Pour vivre ensemble, il faut se comprendre",
        "optionsFr": [
          "Pour vivre ensemble, il faut se comprendre",
          "Reste seul",
          "Assieds-toi toujours",
          "Ne parle jamais"
        ],
        "talk": {
          "who": "elder",
          "line": "Kugara hunzwana."
        }
      },
      {
        "id": "sn-k2c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Kugara\" mean?",
        "questionFr": "Que veut dire « Kugara » ?",
        "correctAnswer": "To live, to stay",
        "options": [
          "Horns",
          "Living together means understanding each other",
          "To live, to stay",
          "Cannot be wrapped up"
        ],
        "correctAnswerFr": "Vivre, rester",
        "optionsFr": [
          "Cornes",
          "Vivre ensemble, c'est se comprendre",
          "Vivre, rester",
          "Ne peut pas être emballé"
        ],
        "explain": "\"Kugara\" = To live, to stay.",
        "explainFr": "« Kugara » = Vivre, rester."
      },
      {
        "id": "sn-k2c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Hunzwana\" mean?",
        "questionFr": "Que veut dire « Hunzwana » ?",
        "correctAnswer": "Understanding each other",
        "options": [
          "Understanding each other",
          "Horns",
          "What has horns cannot be wrapped up",
          "Cannot be wrapped up"
        ],
        "correctAnswerFr": "Se comprendre",
        "optionsFr": [
          "Se comprendre",
          "Cornes",
          "Ce qui a des cornes ne peut pas être emballé",
          "Ne peut pas être emballé"
        ],
        "explain": "\"Hunzwana\" = Understanding each other.",
        "explainFr": "« Hunzwana » = Se comprendre."
      },
      {
        "id": "sn-k2c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Kugara hunzwana\" mean?",
        "questionFr": "Que veut dire « Kugara hunzwana » ?",
        "correctAnswer": "Living together means understanding each other",
        "options": [
          "Living together means understanding each other",
          "Understanding each other",
          "What has horns cannot be wrapped up",
          "Cannot be wrapped up"
        ],
        "correctAnswerFr": "Vivre ensemble, c'est se comprendre",
        "optionsFr": [
          "Vivre ensemble, c'est se comprendre",
          "Se comprendre",
          "Ce qui a des cornes ne peut pas être emballé",
          "Ne peut pas être emballé"
        ],
        "explain": "\"Kugara hunzwana\" = Living together means understanding each other.",
        "explainFr": "« Kugara hunzwana » = Vivre ensemble, c'est se comprendre."
      },
      {
        "id": "sn-k2c4-q5",
        "type": "multiple-choice",
        "question": "Sekuru: \"Rina manyanga hariputirwe.\" What does it say?",
        "questionFr": "Sekuru : « Rina manyanga hariputirwe. » Que dit-il ?",
        "correctAnswer": "The truth always comes out",
        "options": [
          "The truth always comes out",
          "Cows have horns",
          "Wrap your gifts",
          "Hide everything"
        ],
        "correctAnswerFr": "La vérité finit toujours par sortir",
        "optionsFr": [
          "La vérité finit toujours par sortir",
          "Les vaches ont des cornes",
          "Emballe tes cadeaux",
          "Cache tout"
        ],
        "explain": "An animal with horns cannot be hidden in a cloth: a secret or a lie shows in the end.",
        "explainFr": "Un animal à cornes ne se cache pas dans un tissu : un secret ou un mensonge finit par se voir."
      },
      {
        "id": "sn-k2c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Manyanga\" mean?",
        "questionFr": "Que veut dire « Manyanga » ?",
        "correctAnswer": "Horns",
        "options": [
          "What has horns cannot be wrapped up",
          "Understanding each other",
          "Horns",
          "Living together means understanding each other"
        ],
        "correctAnswerFr": "Cornes",
        "optionsFr": [
          "Ce qui a des cornes ne peut pas être emballé",
          "Se comprendre",
          "Cornes",
          "Vivre ensemble, c'est se comprendre"
        ],
        "explain": "\"Manyanga\" = Horns.",
        "explainFr": "« Manyanga » = Cornes."
      },
      {
        "id": "sn-k2c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Hariputirwe\" mean?",
        "questionFr": "Que veut dire « Hariputirwe » ?",
        "correctAnswer": "Cannot be wrapped up",
        "options": [
          "Living together means understanding each other",
          "Understanding each other",
          "Horns",
          "Cannot be wrapped up"
        ],
        "correctAnswerFr": "Ne peut pas être emballé",
        "optionsFr": [
          "Vivre ensemble, c'est se comprendre",
          "Se comprendre",
          "Cornes",
          "Ne peut pas être emballé"
        ],
        "explain": "\"Hariputirwe\" = Cannot be wrapped up.",
        "explainFr": "« Hariputirwe » = Ne peut pas être emballé."
      },
      {
        "id": "sn-k2c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Rina manyanga hariputirwe\" mean?",
        "questionFr": "Que veut dire « Rina manyanga hariputirwe » ?",
        "correctAnswer": "What has horns cannot be wrapped up",
        "options": [
          "Understanding each other",
          "Horns",
          "What has horns cannot be wrapped up",
          "Cannot be wrapped up"
        ],
        "correctAnswerFr": "Ce qui a des cornes ne peut pas être emballé",
        "optionsFr": [
          "Se comprendre",
          "Cornes",
          "Ce qui a des cornes ne peut pas être emballé",
          "Ne peut pas être emballé"
        ],
        "explain": "\"Rina manyanga hariputirwe\" = What has horns cannot be wrapped up.",
        "explainFr": "« Rina manyanga hariputirwe » = Ce qui a des cornes ne peut pas être emballé."
      },
      {
        "id": "sn-k2c4-q9",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Mvura iri kuuya! Ndiunzire tswanda.\"",
        "questionFr": "Fais ce que dit Rufaro : « Mvura iri kuuya! Ndiunzire tswanda. »",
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
        "explain": "The rain is coming: help Rufaro with her basket.",
        "explainFr": "La pluie arrive : aide Rufaro avec son panier.",
        "act": {
          "scene": "obi",
          "line": "Mvura iri kuuya! Ndiunzire tswanda.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2c4-q10",
        "type": "type-answer",
        "question": "Type \"To live, to stay\" in Shona",
        "questionFr": "Écris « Vivre, rester » en shona",
        "correctAnswer": "Kugara",
        "explain": "\"Kugara\" = To live, to stay.",
        "explainFr": "« Kugara » = Vivre, rester."
      },
      {
        "id": "sn-k2c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Living together means understanding each other\" in Shona?",
        "questionFr": "Comment dit-on « Vivre ensemble, c'est se comprendre » en shona ?",
        "correctAnswer": "Kugara hunzwana",
        "options": [
          "Hunzwana",
          "Kugara",
          "Kugara hunzwana",
          "Hariputirwe"
        ],
        "explain": "\"Kugara hunzwana\" = Living together means understanding each other.",
        "explainFr": "« Kugara hunzwana » = Vivre ensemble, c'est se comprendre."
      },
      {
        "id": "sn-k2c4-q12",
        "type": "type-answer",
        "question": "Type \"Understanding each other\" in Shona",
        "questionFr": "Écris « Se comprendre » en shona",
        "correctAnswer": "Hunzwana",
        "explain": "\"Hunzwana\" = Understanding each other.",
        "explainFr": "« Hunzwana » = Se comprendre."
      },
      {
        "id": "sn-k2c4-q13",
        "type": "multiple-choice",
        "question": "Tinashe broke a pot and hid it, but everyone sees the pieces. Which proverb fits?",
        "questionFr": "Tinashe a cassé un pot et l'a caché, mais tout le monde voit les morceaux. Quel proverbe convient ?",
        "correctAnswer": "Rina manyanga hariputirwe",
        "options": [
          "Rina manyanga hariputirwe",
          "Mubvunzi haarasiki",
          "Chara chimwe hachitswanyi inda",
          "Mvura iri kuuya"
        ]
      },
      {
        "id": "sn-k2c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"What has horns cannot be wrapped up\" in Shona?",
        "questionFr": "Comment dit-on « Ce qui a des cornes ne peut pas être emballé » en shona ?",
        "correctAnswer": "Rina manyanga hariputirwe",
        "options": [
          "Rina manyanga hariputirwe",
          "Hunzwana",
          "Hariputirwe",
          "Kugara"
        ],
        "explain": "\"Rina manyanga hariputirwe\" = What has horns cannot be wrapped up.",
        "explainFr": "« Rina manyanga hariputirwe » = Ce qui a des cornes ne peut pas être emballé."
      },
      {
        "id": "sn-k2c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Understanding each other\" in Shona?",
        "questionFr": "Comment dit-on « Se comprendre » en shona ?",
        "correctAnswer": "Hunzwana",
        "options": [
          "Kugara hunzwana",
          "Kugara",
          "Hunzwana",
          "Manyanga"
        ],
        "explain": "\"Hunzwana\" = Understanding each other.",
        "explainFr": "« Hunzwana » = Se comprendre."
      },
      {
        "id": "sn-k2c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Cannot be wrapped up\" in Shona?",
        "questionFr": "Comment dit-on « Ne peut pas être emballé » en shona ?",
        "correctAnswer": "Hariputirwe",
        "options": [
          "Hunzwana",
          "Rina manyanga hariputirwe",
          "Hariputirwe",
          "Kugara hunzwana"
        ],
        "explain": "\"Hariputirwe\" = Cannot be wrapped up.",
        "explainFr": "« Hariputirwe » = Ne peut pas être emballé."
      },
      {
        "id": "sn-k2c4-q17",
        "type": "multiple-choice",
        "question": "Which word means \"horns\"?",
        "questionFr": "Quel mot veut dire « cornes » ?",
        "correctAnswer": "Manyanga",
        "options": [
          "Manyanga",
          "Inda",
          "Nzira",
          "Huchenjeri"
        ]
      },
      {
        "id": "sn-k2c4-q18",
        "type": "type-answer",
        "question": "Type \"Living together means understanding each other\" in Shona",
        "questionFr": "Écris « Vivre ensemble, c'est se comprendre » en shona",
        "correctAnswer": "Kugara hunzwana",
        "explain": "\"Kugara hunzwana\" = Living together means understanding each other.",
        "explainFr": "« Kugara hunzwana » = Vivre ensemble, c'est se comprendre."
      },
      {
        "id": "sn-k2c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Horns\" in Shona?",
        "questionFr": "Comment dit-on « Cornes » en shona ?",
        "correctAnswer": "Manyanga",
        "options": [
          "Kugara",
          "Hunzwana",
          "Kugara hunzwana",
          "Manyanga"
        ],
        "explain": "\"Manyanga\" = Horns.",
        "explainFr": "« Manyanga » = Cornes."
      },
      {
        "id": "sn-k2c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"To live, to stay\" in Shona?",
        "questionFr": "Comment dit-on « Vivre, rester » en shona ?",
        "correctAnswer": "Kugara",
        "options": [
          "Hariputirwe",
          "Kugara hunzwana",
          "Kugara",
          "Manyanga"
        ],
        "explain": "\"Kugara\" = To live, to stay.",
        "explainFr": "« Kugara » = Vivre, rester."
      }
    ]
  },
  {
    "id": "sn-k2c-5",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the proverbs chest",
    "titleFr": "Révision : le coffre des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2c5-q1",
        "type": "multiple-choice",
        "question": "Which word means \"road, way\"?",
        "questionFr": "Quel mot veut dire « route, chemin » ?",
        "correctAnswer": "Nzira",
        "options": [
          "Nzira",
          "Chara",
          "Inda",
          "Dare"
        ]
      },
      {
        "id": "sn-k2c5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Cannot be wrapped up\" in Shona?",
        "questionFr": "Comment dit-on « Ne peut pas être emballé » en shona ?",
        "correctAnswer": "Hariputirwe",
        "options": [
          "Hunzwana",
          "Rina manyanga hariputirwe",
          "Hariputirwe",
          "Kugara hunzwana"
        ],
        "explain": "\"Hariputirwe\" = Cannot be wrapped up.",
        "explainFr": "« Hariputirwe » = Ne peut pas être emballé."
      },
      {
        "id": "sn-k2c5-q3",
        "type": "multiple-choice",
        "question": "Show Tinashe the way. Tap the road.",
        "questionFr": "Montre le chemin à Tinashe. Touche la route.",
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
        "explain": "\"Wabvunza nzira\" = you asked the way: good! Go straight.",
        "explainFr": "« Wabvunza nzira » = tu as demandé le chemin : bien ! Va tout droit.",
        "place": {
          "kind": "road",
          "line": "Wabvunza nzira? Zvakanaka! Enda wakananga."
        }
      },
      {
        "id": "sn-k2c5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"To live, to stay\" in Shona?",
        "questionFr": "Comment dit-on « Vivre, rester » en shona ?",
        "correctAnswer": "Kugara",
        "options": [
          "Hariputirwe",
          "Kugara hunzwana",
          "Kugara",
          "Manyanga"
        ],
        "explain": "\"Kugara\" = To live, to stay.",
        "explainFr": "« Kugara » = Vivre, rester."
      },
      {
        "id": "sn-k2c5-q5",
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
        "id": "sn-k2c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Munhu\" mean?",
        "questionFr": "Que veut dire « Munhu » ?",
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
        "explain": "\"Munhu\" = Person.",
        "explainFr": "« Munhu » = Personne."
      },
      {
        "id": "sn-k2c5-q7",
        "type": "multiple-choice",
        "question": "What does \"Simba\" mean?",
        "questionFr": "Que veut dire « Simba » ?",
        "correctAnswer": "Strength",
        "options": [
          "Strength",
          "Thumb",
          "Louse",
          "It does not crush"
        ],
        "correctAnswerFr": "Force",
        "optionsFr": [
          "Force",
          "Pouce",
          "Pou",
          "Il n'écrase pas"
        ],
        "explain": "\"Simba\" = Strength.",
        "explainFr": "« Simba » = Force."
      },
      {
        "id": "sn-k2c5-q8",
        "type": "multiple-choice",
        "question": "Which word means \"wisdom\"?",
        "questionFr": "Quel mot veut dire « sagesse » ?",
        "correctAnswer": "Huchenjeri",
        "options": [
          "Huchenjeri",
          "Mvura",
          "Ngoma",
          "Dare"
        ]
      },
      {
        "id": "sn-k2c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Louse\" in Shona?",
        "questionFr": "Comment dit-on « Pou » en shona ?",
        "correctAnswer": "Inda",
        "options": [
          "Inda",
          "Chara chimwe hachitswanyi inda",
          "Hachitswanyi",
          "Simba"
        ],
        "explain": "\"Inda\" = Louse.",
        "explainFr": "« Inda » = Pou."
      },
      {
        "id": "sn-k2c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"One who asks\" in Shona?",
        "questionFr": "Comment dit-on « Celui qui demande » en shona ?",
        "correctAnswer": "Mubvunzi",
        "options": [
          "Mubvunzi haarasiki",
          "Kubvunza",
          "Haarasiki",
          "Mubvunzi"
        ],
        "explain": "\"Mubvunzi\" = One who asks.",
        "explainFr": "« Mubvunzi » = Celui qui demande."
      },
      {
        "id": "sn-k2c5-q11",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Huya, tishande pamwe chete.\"",
        "questionFr": "Fais ce que dit Rufaro : « Huya, tishande pamwe chete. »",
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
        "explain": "\"Tishande pamwe chete\" = let us work together.",
        "explainFr": "« Tishande pamwe chete » = travaillons ensemble.",
        "act": {
          "scene": "obi",
          "line": "Huya, tishande pamwe chete.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2c5-q12",
        "type": "multiple-choice",
        "question": "Do what Rufaro says: \"Mvura iri kuuya! Ndiunzire tswanda.\"",
        "questionFr": "Fais ce que dit Rufaro : « Mvura iri kuuya! Ndiunzire tswanda. »",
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
        "explain": "The rain is coming: help Rufaro with her basket.",
        "explainFr": "La pluie arrive : aide Rufaro avec son panier.",
        "act": {
          "scene": "obi",
          "line": "Mvura iri kuuya! Ndiunzire tswanda.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k2c5-q13",
        "type": "multiple-choice",
        "question": "What does \"Hachitswanyi\" mean?",
        "questionFr": "Que veut dire « Hachitswanyi » ?",
        "correctAnswer": "It does not crush",
        "options": [
          "It does not crush",
          "Strength",
          "Louse",
          "Together"
        ],
        "correctAnswerFr": "Il n'écrase pas",
        "optionsFr": [
          "Il n'écrase pas",
          "Force",
          "Pou",
          "Ensemble"
        ],
        "explain": "\"Hachitswanyi\" = It does not crush.",
        "explainFr": "« Hachitswanyi » = Il n'écrase pas."
      },
      {
        "id": "sn-k2c5-q14",
        "type": "type-answer",
        "question": "Type \"Cleverness\" in Shona",
        "questionFr": "Écris « Intelligence » en shona",
        "correctAnswer": "Ungwaru",
        "explain": "\"Ungwaru\" = Cleverness.",
        "explainFr": "« Ungwaru » = Intelligence."
      },
      {
        "id": "sn-k2c5-q15",
        "type": "multiple-choice",
        "question": "Sekuru: \"Rina manyanga hariputirwe.\" What does it say?",
        "questionFr": "Sekuru : « Rina manyanga hariputirwe. » Que dit-il ?",
        "correctAnswer": "The truth always comes out",
        "options": [
          "The truth always comes out",
          "Cows have horns",
          "Wrap your gifts",
          "Hide everything"
        ],
        "correctAnswerFr": "La vérité finit toujours par sortir",
        "optionsFr": [
          "La vérité finit toujours par sortir",
          "Les vaches ont des cornes",
          "Emballe tes cadeaux",
          "Cache tout"
        ],
        "explain": "An animal with horns cannot be hidden in a cloth: a secret or a lie shows in the end.",
        "explainFr": "Un animal à cornes ne se cache pas dans un tissu : un secret ou un mensonge finit par se voir."
      },
      {
        "id": "sn-k2c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Shona?",
        "questionFr": "Comment dit-on « Écoute » en shona ?",
        "correctAnswer": "Teerera",
        "options": [
          "Huchenjeri",
          "Madzitateguru",
          "Vakuru",
          "Teerera"
        ],
        "explain": "\"Teerera\" = Listen.",
        "explainFr": "« Teerera » = Écoute."
      },
      {
        "id": "sn-k2c5-q17",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Shona",
        "questionFr": "Écris « Sagesse » en shona",
        "correctAnswer": "Huchenjeri",
        "explain": "\"Huchenjeri\" = Wisdom.",
        "explainFr": "« Huchenjeri » = Sagesse."
      },
      {
        "id": "sn-k2c5-q18",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Gara pasi, teerera tsumo.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Gara pasi, teerera tsumo. »",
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
        "explain": "\"Gara pasi, teerera\" = sit and listen.",
        "explainFr": "« Gara pasi, teerera » = assieds-toi et écoute.",
        "act": {
          "scene": "obi",
          "line": "Gara pasi, teerera tsumo.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It does not crush\" in Shona?",
        "questionFr": "Comment dit-on « Il n'écrase pas » en shona ?",
        "correctAnswer": "Hachitswanyi",
        "options": [
          "Simba",
          "Pamwe chete",
          "Chara chimwe hachitswanyi inda",
          "Hachitswanyi"
        ],
        "explain": "\"Hachitswanyi\" = It does not crush.",
        "explainFr": "« Hachitswanyi » = Il n'écrase pas."
      },
      {
        "id": "sn-k2c5-q20",
        "type": "type-answer",
        "question": "Type \"Understanding each other\" in Shona",
        "questionFr": "Écris « Se comprendre » en shona",
        "correctAnswer": "Hunzwana",
        "explain": "\"Hunzwana\" = Understanding each other.",
        "explainFr": "« Hunzwana » = Se comprendre."
      }
    ]
  },
  {
    "id": "sn-k2c-6",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Tsumo usiku: proverbs at night",
    "titleFr": "Tsumo usiku : des proverbes la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2c6-q1",
        "type": "multiple-choice",
        "question": "Night at Sekuru's. He says \"Teerera tsumo.\" What will he do?",
        "questionFr": "La nuit chez Sekuru. Il dit « Teerera tsumo. » Que va-t-il faire ?",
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
          "line": "Teerera tsumo, mwana wangu."
        }
      },
      {
        "id": "sn-k2c6-q2",
        "type": "multiple-choice",
        "question": "Which word means \"wisdom\"?",
        "questionFr": "Quel mot veut dire « sagesse » ?",
        "correctAnswer": "Huchenjeri",
        "options": [
          "Huchenjeri",
          "Mvura",
          "Ngoma",
          "Dare"
        ]
      },
      {
        "id": "sn-k2c6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Strength\" in Shona?",
        "questionFr": "Comment dit-on « Force » en shona ?",
        "correctAnswer": "Simba",
        "options": [
          "Simba",
          "Chara",
          "Hachitswanyi",
          "Inda"
        ],
        "explain": "\"Simba\" = Strength.",
        "explainFr": "« Simba » = Force."
      },
      {
        "id": "sn-k2c6-q4",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Gara pasi, teerera.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Gara pasi, teerera. »",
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
          "line": "Gara pasi, teerera.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Thumb\" in Shona?",
        "questionFr": "Comment dit-on « Pouce » en shona ?",
        "correctAnswer": "Chara",
        "options": [
          "Simba",
          "Inda",
          "Chara",
          "Chara chimwe hachitswanyi inda"
        ],
        "explain": "\"Chara\" = Thumb.",
        "explainFr": "« Chara » = Pouce."
      },
      {
        "id": "sn-k2c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Munhu\" mean?",
        "questionFr": "Que veut dire « Munhu » ?",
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
        "explain": "\"Munhu\" = Person.",
        "explainFr": "« Munhu » = Personne."
      },
      {
        "id": "sn-k2c6-q7",
        "type": "multiple-choice",
        "question": "Three friends build a stall together. Which proverb fits?",
        "questionFr": "Trois amis construisent un étal ensemble. Quel proverbe convient ?",
        "correctAnswer": "Chara chimwe hachitswanyi inda",
        "options": [
          "Chara chimwe hachitswanyi inda",
          "Mubvunzi haarasiki",
          "Rina manyanga hariputirwe",
          "Mvura iri kuuya"
        ]
      },
      {
        "id": "sn-k2c6-q8",
        "type": "multiple-choice",
        "question": "What does \"Hachitswanyi\" mean?",
        "questionFr": "Que veut dire « Hachitswanyi » ?",
        "correctAnswer": "It does not crush",
        "options": [
          "It does not crush",
          "Strength",
          "Louse",
          "Together"
        ],
        "correctAnswerFr": "Il n'écrase pas",
        "optionsFr": [
          "Il n'écrase pas",
          "Force",
          "Pou",
          "Ensemble"
        ],
        "explain": "\"Hachitswanyi\" = It does not crush.",
        "explainFr": "« Hachitswanyi » = Il n'écrase pas."
      },
      {
        "id": "sn-k2c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Understanding each other\" in Shona?",
        "questionFr": "Comment dit-on « Se comprendre » en shona ?",
        "correctAnswer": "Hunzwana",
        "options": [
          "Kugara hunzwana",
          "Kugara",
          "Hunzwana",
          "Manyanga"
        ],
        "explain": "\"Hunzwana\" = Understanding each other.",
        "explainFr": "« Hunzwana » = Se comprendre."
      },
      {
        "id": "sn-k2c6-q10",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Huya nemvura.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Huya nemvura. »",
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
          "line": "Huya nemvura.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Does not get lost\" in Shona?",
        "questionFr": "Comment dit-on « Ne se perd pas » en shona ?",
        "correctAnswer": "Haarasiki",
        "options": [
          "Kubvunza",
          "Haarasiki",
          "Munhu",
          "Mubvunzi"
        ],
        "explain": "\"Haarasiki\" = Does not get lost.",
        "explainFr": "« Haarasiki » = Ne se perd pas."
      },
      {
        "id": "sn-k2c6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"The ancestors\" in Shona?",
        "questionFr": "Comment dit-on « Les ancêtres » en shona ?",
        "correctAnswer": "Madzitateguru",
        "options": [
          "Tsumo",
          "Teerera",
          "Huchenjeri",
          "Madzitateguru"
        ],
        "explain": "\"Madzitateguru\" = the forefathers, the ancestors.",
        "explainFr": "« Madzitateguru » = les aïeux, les ancêtres."
      },
      {
        "id": "sn-k2c6-q13",
        "type": "multiple-choice",
        "question": "You are new in Harare and ask people the way. Which proverb fits?",
        "questionFr": "Tu es nouveau à Harare et tu demandes le chemin. Quel proverbe convient ?",
        "correctAnswer": "Mubvunzi haarasiki",
        "options": [
          "Mubvunzi haarasiki",
          "Chara chimwe hachitswanyi inda",
          "Kugara hunzwana",
          "Hazvina basa"
        ]
      },
      {
        "id": "sn-k2c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Haarasiki\" mean?",
        "questionFr": "Que veut dire « Haarasiki » ?",
        "correctAnswer": "Does not get lost",
        "options": [
          "Does not get lost",
          "Whoever asks does not get lost",
          "Road, way",
          "One who asks"
        ],
        "correctAnswerFr": "Ne se perd pas",
        "optionsFr": [
          "Ne se perd pas",
          "Qui demande ne se perd pas",
          "Route, chemin",
          "Celui qui demande"
        ],
        "explain": "\"Haarasiki\" = Does not get lost.",
        "explainFr": "« Haarasiki » = Ne se perd pas."
      },
      {
        "id": "sn-k2c6-q15",
        "type": "type-answer",
        "question": "Type \"Living together means understanding each other\" in Shona",
        "questionFr": "Écris « Vivre ensemble, c'est se comprendre » en shona",
        "correctAnswer": "Kugara hunzwana",
        "explain": "\"Kugara hunzwana\" = Living together means understanding each other.",
        "explainFr": "« Kugara hunzwana » = Vivre ensemble, c'est se comprendre."
      },
      {
        "id": "sn-k2c6-q16",
        "type": "multiple-choice",
        "question": "Two brothers keep arguing, and Sekuru tells them to listen to each other. Which proverb fits?",
        "questionFr": "Deux frères se disputent, et Sekuru leur dit de s'écouter. Quel proverbe convient ?",
        "correctAnswer": "Kugara hunzwana",
        "options": [
          "Kugara hunzwana",
          "Mubvunzi haarasiki",
          "Ndine nzara",
          "Uri kuenda kupi"
        ]
      },
      {
        "id": "sn-k2c6-q17",
        "type": "multiple-choice",
        "question": "What does \"Mubvunzi\" mean?",
        "questionFr": "Que veut dire « Mubvunzi » ?",
        "correctAnswer": "One who asks",
        "options": [
          "One who asks",
          "To ask",
          "Whoever asks does not get lost",
          "Road, way"
        ],
        "correctAnswerFr": "Celui qui demande",
        "optionsFr": [
          "Celui qui demande",
          "Demander",
          "Qui demande ne se perd pas",
          "Route, chemin"
        ],
        "explain": "\"Mubvunzi\" = One who asks.",
        "explainFr": "« Mubvunzi » = Celui qui demande."
      },
      {
        "id": "sn-k2c6-q18",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Shona",
        "questionFr": "Écris « Sagesse » en shona",
        "correctAnswer": "Huchenjeri",
        "explain": "\"Huchenjeri\" = Wisdom.",
        "explainFr": "« Huchenjeri » = Sagesse."
      },
      {
        "id": "sn-k2c6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Person\" in Shona?",
        "questionFr": "Comment dit-on « Personne » en shona ?",
        "correctAnswer": "Munhu",
        "options": [
          "Mubvunzi",
          "Nzira",
          "Munhu",
          "Haarasiki"
        ],
        "explain": "\"Munhu\" = Person.",
        "explainFr": "« Munhu » = Personne."
      },
      {
        "id": "sn-k2c6-q20",
        "type": "multiple-choice",
        "question": "What does \"Kubvunza\" mean?",
        "questionFr": "Que veut dire « Kubvunza » ?",
        "correctAnswer": "To ask",
        "options": [
          "One who asks",
          "Person",
          "To ask",
          "Road, way"
        ],
        "correctAnswerFr": "Demander",
        "optionsFr": [
          "Celui qui demande",
          "Personne",
          "Demander",
          "Route, chemin"
        ],
        "explain": "\"Kubvunza\" = To ask.",
        "explainFr": "« Kubvunza » = Demander."
      }
    ]
  },
  {
    "id": "sn-k2c-7",
    "stageId": "shona-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The proverbs test",
    "titleFr": "L'épreuve des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k2c7-q1",
        "type": "multiple-choice",
        "question": "The proverbs test. Sekuru: \"Chara chimwe...\" Finish it.",
        "questionFr": "L'épreuve des proverbes. Sekuru : « Chara chimwe... » Termine-le.",
        "correctAnswer": "Chara chimwe hachitswanyi inda",
        "options": [
          "Chara chimwe hachitswanyi inda",
          "Chara chimwe haarasiki",
          "Chara chimwe hariputirwe",
          "Chara chimwe hunzwana"
        ],
        "talk": {
          "who": "elder",
          "line": "Chara chimwe..."
        }
      },
      {
        "id": "sn-k2c7-m1",
        "type": "multiple-choice",
        "question": "Sekuru: \"Tsumo dzinobva kumadzitateguru.\" What does he mean?",
        "questionFr": "Sekuru : « Tsumo dzinobva kumadzitateguru. » Que veut-il dire ?",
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
        "id": "sn-k2c7-m2",
        "type": "type-answer",
        "question": "Type \"Cleverness\" in Shona",
        "questionFr": "Écris « Intelligence » en shona",
        "correctAnswer": "Ungwaru",
        "explain": "\"Ungwaru\" = Cleverness.",
        "explainFr": "« Ungwaru » = Intelligence."
      },
      {
        "id": "sn-k2c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Person\" in Shona?",
        "questionFr": "Comment dit-on « Personne » en shona ?",
        "correctAnswer": "Munhu",
        "options": [
          "Mubvunzi",
          "Nzira",
          "Munhu",
          "Haarasiki"
        ],
        "explain": "\"Munhu\" = Person.",
        "explainFr": "« Munhu » = Personne."
      },
      {
        "id": "sn-k2c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Shona?",
        "questionFr": "Comment dit-on « Écoute » en shona ?",
        "correctAnswer": "Teerera",
        "options": [
          "Huchenjeri",
          "Madzitateguru",
          "Vakuru",
          "Teerera"
        ],
        "explain": "\"Teerera\" = Listen.",
        "explainFr": "« Teerera » = Écoute."
      },
      {
        "id": "sn-k2c7-m5",
        "type": "multiple-choice",
        "question": "What does \"Chara chimwe hachitswanyi inda\" mean?",
        "questionFr": "Que veut dire « Chara chimwe hachitswanyi inda » ?",
        "correctAnswer": "One thumb cannot crush a louse",
        "options": [
          "Strength",
          "One thumb cannot crush a louse",
          "Thumb",
          "It does not crush"
        ],
        "correctAnswerFr": "Un seul pouce ne peut pas écraser un pou",
        "optionsFr": [
          "Force",
          "Un seul pouce ne peut pas écraser un pou",
          "Pouce",
          "Il n'écrase pas"
        ],
        "explain": "\"Chara chimwe hachitswanyi inda\" = One thumb cannot crush a louse.",
        "explainFr": "« Chara chimwe hachitswanyi inda » = Un seul pouce ne peut pas écraser un pou."
      },
      {
        "id": "sn-k2c7-m6",
        "type": "multiple-choice",
        "question": "What does \"Haarasiki\" mean?",
        "questionFr": "Que veut dire « Haarasiki » ?",
        "correctAnswer": "Does not get lost",
        "options": [
          "Does not get lost",
          "Whoever asks does not get lost",
          "Road, way",
          "One who asks"
        ],
        "correctAnswerFr": "Ne se perd pas",
        "optionsFr": [
          "Ne se perd pas",
          "Qui demande ne se perd pas",
          "Route, chemin",
          "Celui qui demande"
        ],
        "explain": "\"Haarasiki\" = Does not get lost.",
        "explainFr": "« Haarasiki » = Ne se perd pas."
      },
      {
        "id": "sn-k2c7-m7",
        "type": "type-answer",
        "question": "Type \"A proverb, saying\" in Shona",
        "questionFr": "Écris « Un proverbe » en shona",
        "correctAnswer": "Tsumo",
        "explain": "\"Tsumo\" = a proverb (one or many).",
        "explainFr": "« Tsumo » = un proverbe (un ou plusieurs)."
      },
      {
        "id": "sn-k2c7-m8",
        "type": "multiple-choice",
        "question": "You don't understand the teacher. Which proverb tells you to ask?",
        "questionFr": "Tu ne comprends pas le maître. Quel proverbe te dit de demander ?",
        "correctAnswer": "Mubvunzi haarasiki",
        "options": [
          "Mubvunzi haarasiki",
          "Chara chimwe hachitswanyi inda",
          "Mvura iri kuuya",
          "Hazvina basa"
        ]
      },
      {
        "id": "sn-k2c7-m9",
        "type": "multiple-choice",
        "question": "What does \"Mubvunzi\" mean?",
        "questionFr": "Que veut dire « Mubvunzi » ?",
        "correctAnswer": "One who asks",
        "options": [
          "One who asks",
          "To ask",
          "Whoever asks does not get lost",
          "Road, way"
        ],
        "correctAnswerFr": "Celui qui demande",
        "optionsFr": [
          "Celui qui demande",
          "Demander",
          "Qui demande ne se perd pas",
          "Route, chemin"
        ],
        "explain": "\"Mubvunzi\" = One who asks.",
        "explainFr": "« Mubvunzi » = Celui qui demande."
      },
      {
        "id": "sn-k2c7-m10",
        "type": "multiple-choice",
        "question": "What does \"Hachitswanyi\" mean?",
        "questionFr": "Que veut dire « Hachitswanyi » ?",
        "correctAnswer": "It does not crush",
        "options": [
          "It does not crush",
          "Strength",
          "Louse",
          "Together"
        ],
        "correctAnswerFr": "Il n'écrase pas",
        "optionsFr": [
          "Il n'écrase pas",
          "Force",
          "Pou",
          "Ensemble"
        ],
        "explain": "\"Hachitswanyi\" = It does not crush.",
        "explainFr": "« Hachitswanyi » = Il n'écrase pas."
      },
      {
        "id": "sn-k2c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Pamwe chete\" mean?",
        "questionFr": "Que veut dire « Pamwe chete » ?",
        "correctAnswer": "Together",
        "options": [
          "Together",
          "Thumb",
          "It does not crush",
          "One thumb cannot crush a louse"
        ],
        "correctAnswerFr": "Ensemble",
        "optionsFr": [
          "Ensemble",
          "Pouce",
          "Il n'écrase pas",
          "Un seul pouce ne peut pas écraser un pou"
        ],
        "explain": "\"Pamwe chete\" = Together.",
        "explainFr": "« Pamwe chete » = Ensemble."
      },
      {
        "id": "sn-k2c7-m12",
        "type": "multiple-choice",
        "question": "Sekuru: \"Rina manyanga hariputirwe.\" What does it say?",
        "questionFr": "Sekuru : « Rina manyanga hariputirwe. » Que dit-il ?",
        "correctAnswer": "The truth always comes out",
        "options": [
          "The truth always comes out",
          "Cows have horns",
          "Wrap your gifts",
          "Hide everything"
        ],
        "correctAnswerFr": "La vérité finit toujours par sortir",
        "optionsFr": [
          "La vérité finit toujours par sortir",
          "Les vaches ont des cornes",
          "Emballe tes cadeaux",
          "Cache tout"
        ],
        "explain": "An animal with horns cannot be hidden in a cloth: a secret or a lie shows in the end.",
        "explainFr": "Un animal à cornes ne se cache pas dans un tissu : un secret ou un mensonge finit par se voir."
      },
      {
        "id": "sn-k2c7-m13",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Gara pasi, teerera.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Gara pasi, teerera. »",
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
          "line": "Gara pasi, teerera.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Horns\" in Shona?",
        "questionFr": "Comment dit-on « Cornes » en shona ?",
        "correctAnswer": "Manyanga",
        "options": [
          "Kugara",
          "Hunzwana",
          "Kugara hunzwana",
          "Manyanga"
        ],
        "explain": "\"Manyanga\" = Horns.",
        "explainFr": "« Manyanga » = Cornes."
      },
      {
        "id": "sn-k2c7-m15",
        "type": "type-answer",
        "question": "Type \"To live, to stay\" in Shona",
        "questionFr": "Écris « Vivre, rester » en shona",
        "correctAnswer": "Kugara",
        "explain": "\"Kugara\" = To live, to stay.",
        "explainFr": "« Kugara » = Vivre, rester."
      },
      {
        "id": "sn-k2c7-m16",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba says: \"Huya nemvura.\"",
        "questionFr": "Fais ce que dit Sekuru Shumba : « Huya nemvura. »",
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
          "line": "Huya nemvura.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k2c7-m17",
        "type": "multiple-choice",
        "question": "What does \"Hunzwana\" mean?",
        "questionFr": "Que veut dire « Hunzwana » ?",
        "correctAnswer": "Understanding each other",
        "options": [
          "Understanding each other",
          "Horns",
          "What has horns cannot be wrapped up",
          "Cannot be wrapped up"
        ],
        "correctAnswerFr": "Se comprendre",
        "optionsFr": [
          "Se comprendre",
          "Cornes",
          "Ce qui a des cornes ne peut pas être emballé",
          "Ne peut pas être emballé"
        ],
        "explain": "\"Hunzwana\" = Understanding each other.",
        "explainFr": "« Hunzwana » = Se comprendre."
      },
      {
        "id": "sn-k2c7-m18",
        "type": "type-answer",
        "question": "Type \"Louse\" in Shona",
        "questionFr": "Écris « Pou » en shona",
        "correctAnswer": "Inda",
        "explain": "\"Inda\" = Louse.",
        "explainFr": "« Inda » = Pou."
      },
      {
        "id": "sn-k2c7-q20",
        "type": "multiple-choice",
        "question": "Sekuru: \"Une huchenjeri!\" What does he say?",
        "questionFr": "Sekuru : « Une huchenjeri ! » Que dit-il ?",
        "correctAnswer": "You have wisdom!",
        "options": [
          "You have wisdom!",
          "You are late!",
          "You are a thumb!",
          "You forgot!"
        ],
        "correctAnswerFr": "Tu as de la sagesse !",
        "optionsFr": [
          "Tu as de la sagesse !",
          "Tu es en retard !",
          "Tu es un pouce !",
          "Tu as oublié !"
        ],
        "explain": "\"Une\" = you have, \"huchenjeri\" = wisdom.",
        "explainFr": "« Une » = tu as, « huchenjeri » = sagesse.",
        "talk": {
          "who": "elder",
          "line": "Une huchenjeri, mwana wangu!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-2
  // >>> stage-3 (art/lessons/shona_stage3.py)
  {
    "id": "sn-k3a-1",
    "stageId": "shona-stage-3",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Chikoro: at school",
    "titleFr": "Chikoro : à l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3a1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Simukai!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Simukai! »",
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
        "explain": "Class starts: \"Simukai!\" = stand up (all of you). Tap yourself.",
        "explainFr": "La classe commence : « Simukai ! » = levez-vous. Touche-toi.",
        "act": {
          "scene": "school",
          "line": "Simukai!"
        }
      },
      {
        "id": "sn-k3a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Mudzidzisi\" mean?",
        "questionFr": "Que veut dire « Mudzidzisi » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Class, classroom",
          "Bag",
          "Book",
          "Teacher"
        ],
        "correctAnswerFr": "Enseignant(e)",
        "optionsFr": [
          "Classe",
          "Sac",
          "Livre",
          "Enseignant(e)"
        ],
        "explain": "\"Mudzidzisi\" = teacher: from kudzidzisa = to teach.",
        "explainFr": "« Mudzidzisi » = enseignant : de kudzidzisa = enseigner."
      },
      {
        "id": "sn-k3a1-q3",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Mangwanani, mudzidzisi",
        "options": [
          "Mangwanani, mudzidzisi",
          "Fambai zvakanaka",
          "Chisarai zvakanaka",
          "Kwete"
        ],
        "explain": "\"Mangwanani, mudzidzisi\" = good morning, teacher. The class says it together, standing.",
        "explainFr": "« Mangwanani, mudzidzisi » = bonjour, maître. Toute la classe le dit, debout."
      },
      {
        "id": "sn-k3a1-q4",
        "type": "multiple-choice",
        "question": "What does \"Mudzidzi\" mean?",
        "questionFr": "Que veut dire « Mudzidzi » ?",
        "correctAnswer": "Student",
        "options": [
          "Bag",
          "Board",
          "Class, classroom",
          "Student"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Sac",
          "Tableau",
          "Classe",
          "Élève"
        ],
        "explain": "\"Mudzidzi\" = student: from kudzidza = to learn.",
        "explainFr": "« Mudzidzi » = élève : de kudzidza = apprendre."
      },
      {
        "id": "sn-k3a1-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Garai pasi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Garai pasi. »",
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
        "explain": "\"Garai pasi\" = sit down (all of you). Tap your bench.",
        "explainFr": "« Garai pasi » = asseyez-vous. Touche ton banc.",
        "act": {
          "scene": "school",
          "line": "Garai pasi.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "sn-k3a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Bhegi\" mean?",
        "questionFr": "Que veut dire « Bhegi » ?",
        "correctAnswer": "Bag",
        "options": [
          "Class, classroom",
          "Bag",
          "Student",
          "Teacher"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Classe",
          "Sac",
          "Élève",
          "Enseignant(e)"
        ],
        "explain": "\"Bhegi\" = Bag.",
        "explainFr": "« Bhegi » = Sac."
      },
      {
        "id": "sn-k3a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Bhodhi\" mean?",
        "questionFr": "Que veut dire « Bhodhi » ?",
        "correctAnswer": "Board",
        "options": [
          "Board",
          "Class, classroom",
          "Teacher",
          "Student"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "Tableau",
          "Classe",
          "Enseignant(e)",
          "Élève"
        ],
        "explain": "\"Bhodhi\" = Board.",
        "explainFr": "« Bhodhi » = Tableau."
      },
      {
        "id": "sn-k3a1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Tora bhegi rako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Tora bhegi rako. »",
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
        "explain": "\"Tora\" = take, \"bhegi rako\" = your bag.",
        "explainFr": "« Tora » = prends, « bhegi rako » = ton sac.",
        "act": {
          "scene": "school",
          "line": "Tora bhegi rako."
        }
      },
      {
        "id": "sn-k3a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Bhuku\" mean?",
        "questionFr": "Que veut dire « Bhuku » ?",
        "correctAnswer": "Book",
        "options": [
          "Class, classroom",
          "Student",
          "Board",
          "Book"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Classe",
          "Élève",
          "Tableau",
          "Livre"
        ],
        "explain": "\"Bhuku\" = Book.",
        "explainFr": "« Bhuku » = Livre."
      },
      {
        "id": "sn-k3a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Choko\" mean?",
        "questionFr": "Que veut dire « Choko » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Bag",
          "Chalk",
          "Student",
          "Teacher"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Sac",
          "Craie",
          "Élève",
          "Enseignant(e)"
        ],
        "explain": "\"Choko\" = Chalk.",
        "explainFr": "« Choko » = Craie."
      },
      {
        "id": "sn-k3a1-q11",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ratidza bhodhi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Ratidza bhodhi. »",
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
        "explain": "\"Ratidza\" = point at, show.",
        "explainFr": "« Ratidza » = montre.",
        "act": {
          "scene": "school",
          "line": "Ratidza bhodhi."
        }
      },
      {
        "id": "sn-k3a1-q12",
        "type": "multiple-choice",
        "question": "What does \"Kirasi\" mean?",
        "questionFr": "Que veut dire « Kirasi » ?",
        "correctAnswer": "Class, classroom",
        "options": [
          "Chalk",
          "Student",
          "Class, classroom",
          "Teacher"
        ],
        "correctAnswerFr": "Classe",
        "optionsFr": [
          "Craie",
          "Élève",
          "Classe",
          "Enseignant(e)"
        ],
        "explain": "\"Kirasi\" = Class, classroom.",
        "explainFr": "« Kirasi » = Classe."
      },
      {
        "id": "sn-k3a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Board\" in Shona?",
        "questionFr": "Comment dit-on « Tableau » en shona ?",
        "correctAnswer": "Bhodhi",
        "options": [
          "Bhodhi",
          "Mudzidzisi",
          "Bhuku",
          "Choko"
        ],
        "explain": "\"Bhodhi\" = Board.",
        "explainFr": "« Bhodhi » = Tableau."
      },
      {
        "id": "sn-k3a1-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Pukuta bhodhi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Pukuta bhodhi. »",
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
        "explain": "\"Pukuta\" = wipe. Fetch the duster from the table.",
        "explainFr": "« Pukuta » = efface. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Pukuta bhodhi."
        }
      },
      {
        "id": "sn-k3a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Shona?",
        "questionFr": "Comment dit-on « Enseignant(e) » en shona ?",
        "correctAnswer": "Mudzidzisi",
        "options": [
          "Kirasi",
          "Mudzidzi",
          "Mudzidzisi",
          "Choko"
        ],
        "explain": "\"Mudzidzisi\" = teacher: from kudzidzisa = to teach.",
        "explainFr": "« Mudzidzisi » = enseignant : de kudzidzisa = enseigner."
      },
      {
        "id": "sn-k3a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Shona?",
        "questionFr": "Comment dit-on « Élève » en shona ?",
        "correctAnswer": "Mudzidzi",
        "options": [
          "Kirasi",
          "Bhuku",
          "Bhegi",
          "Mudzidzi"
        ],
        "explain": "\"Mudzidzi\" = student: from kudzidza = to learn.",
        "explainFr": "« Mudzidzi » = élève : de kudzidza = apprendre."
      },
      {
        "id": "sn-k3a1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nyora zita rako pabhodhi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nyora zita rako pabhodhi. »",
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
        "explain": "\"Nyora\" = write, \"zita rako\" = your name, \"pabhodhi\" = on the board.",
        "explainFr": "« Nyora » = écris, « zita rako » = ton nom, « pabhodhi » = au tableau.",
        "act": {
          "scene": "school",
          "line": "Nyora zita rako pabhodhi.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "sn-k3a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Shona?",
        "questionFr": "Comment dit-on « Livre » en shona ?",
        "correctAnswer": "Bhuku",
        "options": [
          "Kirasi",
          "Bhuku",
          "Bhegi",
          "Choko"
        ],
        "explain": "\"Bhuku\" = Book.",
        "explainFr": "« Bhuku » = Livre."
      },
      {
        "id": "sn-k3a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Shona?",
        "questionFr": "Comment dit-on « Sac » en shona ?",
        "correctAnswer": "Bhegi",
        "options": [
          "Bhegi",
          "Mudzidzisi",
          "Bhuku",
          "Choko"
        ],
        "explain": "\"Bhegi\" = Bag.",
        "explainFr": "« Bhegi » = Sac."
      },
      {
        "id": "sn-k3a1-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vhura bhuku rako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vhura bhuku rako. »",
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
        "explain": "\"Vhura\" = open (like the door at home).",
        "explainFr": "« Vhura » = ouvre (comme la porte à la maison).",
        "act": {
          "scene": "school",
          "line": "Vhura bhuku rako."
        }
      }
    ]
  },
  {
    "id": "sn-k3a-2",
    "stageId": "shona-stage-3",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Rufaro's food stall",
    "titleFr": "L'étal de Rufaro",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3a2-q1",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Ndapota, ndipe chibage.\"",
        "questionFr": "Fais ce que demande Rufaro : « Ndapota, ndipe chibage. »",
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
        "explain": "\"Ndipe chibage\" = give me corn.",
        "explainFr": "« Ndipe chibage » = donne-moi du maïs.",
        "act": {
          "scene": "food",
          "line": "Ndapota, ndipe chibage.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Chibage\" mean?",
        "questionFr": "Que veut dire « Chibage » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Banana, plantain",
          "Food",
          "Corn, maize",
          "How much is it?"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Banane",
          "Nourriture",
          "Maïs",
          "Combien ça coûte ?"
        ],
        "explain": "\"Chibage\" = maize: roasted cobs are a roadside snack.",
        "explainFr": "« Chibage » = maïs : grillé, c'est un en-cas du bord de route."
      },
      {
        "id": "sn-k3a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Mhiripiri\" mean?",
        "questionFr": "Que veut dire « Mhiripiri » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Money",
          "Pepper",
          "How much is it?",
          "Small market, stall"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Argent",
          "Piment",
          "Combien ça coûte ?",
          "Petit marché, étal"
        ],
        "explain": "\"Mhiripiri\" = Pepper.",
        "explainFr": "« Mhiripiri » = Piment."
      },
      {
        "id": "sn-k3a2-q4",
        "type": "multiple-choice",
        "question": "Do what Tinashe asks: \"Ndipe mhiripiri.\"",
        "questionFr": "Fais ce que demande Tinashe : « Ndipe mhiripiri. »",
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
        "explain": "\"Mhiripiri\" = pepper.",
        "explainFr": "« Mhiripiri » = piment.",
        "act": {
          "scene": "food",
          "line": "Ndipe mhiripiri.",
          "npc": "ugo"
        }
      },
      {
        "id": "sn-k3a2-q5",
        "type": "multiple-choice",
        "question": "What does \"Bhanana\" mean?",
        "questionFr": "Que veut dire « Bhanana » ?",
        "correctAnswer": "Banana, plantain",
        "options": [
          "Pepper",
          "Corn, maize",
          "Small market, stall",
          "Banana, plantain"
        ],
        "correctAnswerFr": "Banane",
        "optionsFr": [
          "Piment",
          "Maïs",
          "Petit marché, étal",
          "Banane"
        ],
        "explain": "\"Bhanana\" = one banana, \"mabhanana\" = bananas.",
        "explainFr": "« Bhanana » = une banane, « mabhanana » = des bananes."
      },
      {
        "id": "sn-k3a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Mari\" mean?",
        "questionFr": "Que veut dire « Mari » ?",
        "correctAnswer": "Money",
        "options": [
          "Small market, stall",
          "Money",
          "How much is it?",
          "Banana, plantain"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Petit marché, étal",
          "Argent",
          "Combien ça coûte ?",
          "Banane"
        ],
        "explain": "\"Mari\" = Money.",
        "explainFr": "« Mari » = Argent."
      },
      {
        "id": "sn-k3a2-q7",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba asks: \"Ndinoda bhanana, ndapota.\"",
        "questionFr": "Fais ce que demande Sekuru Shumba : « Ndinoda bhanana, ndapota. »",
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
        "explain": "\"Ndinoda\" = I want, \"bhanana\" = banana, plantain.",
        "explainFr": "« Ndinoda » = je veux, « bhanana » = banane.",
        "act": {
          "scene": "food",
          "line": "Ndinoda bhanana, ndapota.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k3a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Chikafu\" mean?",
        "questionFr": "Que veut dire « Chikafu » ?",
        "correctAnswer": "Food",
        "options": [
          "Money",
          "Food",
          "How much is it?",
          "Small market, stall"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Argent",
          "Nourriture",
          "Combien ça coûte ?",
          "Petit marché, étal"
        ],
        "explain": "\"Chikafu\" = Food.",
        "explainFr": "« Chikafu » = Nourriture."
      },
      {
        "id": "sn-k3a2-q9",
        "type": "multiple-choice",
        "question": "What does \"Imarii?\" mean?",
        "questionFr": "Que veut dire « Imarii? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Corn, maize",
          "How much is it?",
          "Pepper",
          "Banana, plantain"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Maïs",
          "Combien ça coûte ?",
          "Piment",
          "Banane"
        ],
        "explain": "\"Imarii?\" = it is what money? How much?",
        "explainFr": "« Imarii ? » = c'est quel argent ? Combien ?"
      },
      {
        "id": "sn-k3a2-q10",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Tora mari.\"",
        "questionFr": "Fais ce que demande Rufaro : « Tora mari. »",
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
        "explain": "\"Tora mari\" = take the money.",
        "explainFr": "« Tora mari » = prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Tora mari.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "sn-k3a2-q11",
        "type": "multiple-choice",
        "question": "What does \"Kamusika\" mean?",
        "questionFr": "Que veut dire « Kamusika » ?",
        "correctAnswer": "Small market, stall",
        "options": [
          "Banana, plantain",
          "How much is it?",
          "Small market, stall",
          "Corn, maize"
        ],
        "correctAnswerFr": "Petit marché, étal",
        "optionsFr": [
          "Banane",
          "Combien ça coûte ?",
          "Petit marché, étal",
          "Maïs"
        ],
        "explain": "\"Ka-\" makes it small: kamusika = a little market.",
        "explainFr": "« Ka- » rend petit : kamusika = un petit marché."
      },
      {
        "id": "sn-k3a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Shona?",
        "questionFr": "Comment dit-on « Argent » en shona ?",
        "correctAnswer": "Mari",
        "options": [
          "Mari",
          "Mhiripiri",
          "Kamusika",
          "Bhanana"
        ],
        "explain": "\"Mari\" = Money.",
        "explainFr": "« Mari » = Argent."
      },
      {
        "id": "sn-k3a2-q13",
        "type": "multiple-choice",
        "question": "Do what Sekuru Shumba asks: \"Ndipe dhumbe, mwana wangu.\"",
        "questionFr": "Fais ce que demande Sekuru Shumba : « Ndipe dhumbe, mwana wangu. »",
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
        "explain": "\"Dhumbe\" = taro (the big root on the stall).",
        "explainFr": "« Dhumbe » = taro.",
        "act": {
          "scene": "food",
          "line": "Ndipe dhumbe, mwana wangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sn-k3a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Pepper\" in Shona?",
        "questionFr": "Comment dit-on « Piment » en shona ?",
        "correctAnswer": "Mhiripiri",
        "options": [
          "Chibage",
          "Mhiripiri",
          "Mari",
          "Chikafu"
        ],
        "explain": "\"Mhiripiri\" = Pepper.",
        "explainFr": "« Mhiripiri » = Piment."
      },
      {
        "id": "sn-k3a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Shona?",
        "questionFr": "Comment dit-on « Nourriture » en shona ?",
        "correctAnswer": "Chikafu",
        "options": [
          "Chikafu",
          "Imarii?",
          "Mari",
          "Mhiripiri"
        ],
        "explain": "\"Chikafu\" = Food.",
        "explainFr": "« Chikafu » = Nourriture."
      },
      {
        "id": "sn-k3a2-q16",
        "type": "multiple-choice",
        "question": "A customer asks \"Imarii?\" What does she want to know?",
        "questionFr": "Une cliente demande « Imarii ? » Que veut-elle savoir ?",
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
        "explain": "\"Imarii?\" = how much is it? US dollars are used every day in Zimbabwe: \"Dhora rimwe\" = one dollar.",
        "explainFr": "« Imarii ? » = combien ? Au Zimbabwe on paie tous les jours en dollars américains : « Dhora rimwe » = un dollar.",
        "talk": {
          "who": "ada",
          "line": "Imarii?",
          "reply": "Dhora rimwe!"
        }
      },
      {
        "id": "sn-k3a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Shona?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en shona ?",
        "correctAnswer": "Imarii?",
        "options": [
          "Mhiripiri",
          "Mari",
          "Kamusika",
          "Imarii?"
        ],
        "explain": "\"Imarii?\" = it is what money? How much?",
        "explainFr": "« Imarii ? » = c'est quel argent ? Combien ?"
      },
      {
        "id": "sn-k3a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Shona?",
        "questionFr": "Comment dit-on « Maïs » en shona ?",
        "correctAnswer": "Chibage",
        "options": [
          "Bhanana",
          "Mari",
          "Kamusika",
          "Chibage"
        ],
        "explain": "\"Chibage\" = maize: roasted cobs are a roadside snack.",
        "explainFr": "« Chibage » = maïs : grillé, c'est un en-cas du bord de route."
      },
      {
        "id": "sn-k3a2-q19",
        "type": "multiple-choice",
        "question": "Do what Tinashe asks: \"Tatenda! Tora mari.\"",
        "questionFr": "Fais ce que demande Tinashe : « Tatenda! Tora mari. »",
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
          "line": "Tatenda! Tora mari.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "sn-k3a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Banana, plantain\" in Shona?",
        "questionFr": "Comment dit-on « Banane » en shona ?",
        "correctAnswer": "Bhanana",
        "options": [
          "Bhanana",
          "Kamusika",
          "Chikafu",
          "Mari"
        ],
        "explain": "\"Bhanana\" = one banana, \"mabhanana\" = bananas.",
        "explainFr": "« Bhanana » = une banane, « mabhanana » = des bananes."
      }
    ]
  },
  {
    "id": "sn-k3a-3",
    "stageId": "shona-stage-3",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Imba yekubikira: in Amai's kitchen",
    "titleFr": "Imba yekubikira : dans la cuisine d'Amai",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3a3-q1",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Ndiunzire huni.\"",
        "questionFr": "Fais ce que demande Rufaro : « Ndiunzire huni. »",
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
        "explain": "\"Huni\" = firewood, for the fire.",
        "explainFr": "« Huni » = bois de chauffe, pour le feu.",
        "act": {
          "scene": "kitchen",
          "line": "Ndiunzire huni.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Huni\" mean?",
        "questionFr": "Que veut dire « Huni » ?",
        "correctAnswer": "Firewood",
        "options": [
          "Salt",
          "The food is cooked",
          "Come and eat",
          "Firewood"
        ],
        "correctAnswerFr": "Bois de chauffe",
        "optionsFr": [
          "Sel",
          "Le repas est cuit",
          "Venez manger",
          "Bois de chauffe"
        ],
        "explain": "\"Huni\" = Firewood.",
        "explainFr": "« Huni » = Bois de chauffe."
      },
      {
        "id": "sn-k3a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Munyu\" mean?",
        "questionFr": "Que veut dire « Munyu » ?",
        "correctAnswer": "Salt",
        "options": [
          "Firewood",
          "Salt",
          "The food is cooked",
          "Kitchen"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Bois de chauffe",
          "Sel",
          "Le repas est cuit",
          "Cuisine"
        ],
        "explain": "\"Munyu\" = Salt.",
        "explainFr": "« Munyu » = Sel."
      },
      {
        "id": "sn-k3a3-q4",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Ndiunzire munyu.\"",
        "questionFr": "Fais ce que demande Rufaro : « Ndiunzire munyu. »",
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
        "explain": "\"Munyu\" = salt.",
        "explainFr": "« Munyu » = sel.",
        "act": {
          "scene": "kitchen",
          "line": "Ndiunzire munyu.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Ndiro\" mean?",
        "questionFr": "Que veut dire « Ndiro » ?",
        "correctAnswer": "Plate",
        "options": [
          "Kitchen",
          "Fire",
          "Plate",
          "The food is cooked"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Cuisine",
          "Feu",
          "Assiette",
          "Le repas est cuit"
        ],
        "explain": "\"Ndiro\" = Plate.",
        "explainFr": "« Ndiro » = Assiette."
      },
      {
        "id": "sn-k3a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Imba yekubikira\" mean?",
        "questionFr": "Que veut dire « Imba yekubikira » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Kitchen",
          "Come and eat",
          "Fire",
          "The food is cooked"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Cuisine",
          "Venez manger",
          "Feu",
          "Le repas est cuit"
        ],
        "explain": "\"Imba yekubikira\" = the house for cooking: the round kitchen hut.",
        "explainFr": "« Imba yekubikira » = la maison pour cuisiner : la case-cuisine ronde."
      },
      {
        "id": "sn-k3a3-q7",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Ndiunzire mhiripiri.\"",
        "questionFr": "Fais ce que demande Rufaro : « Ndiunzire mhiripiri. »",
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
        "explain": "\"Mhiripiri\" = pepper: for the relish.",
        "explainFr": "« Mhiripiri » = piment : pour la sauce.",
        "act": {
          "scene": "kitchen",
          "line": "Ndiunzire mhiripiri.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Moto\" mean?",
        "questionFr": "Que veut dire « Moto » ?",
        "correctAnswer": "Fire",
        "options": [
          "Fire",
          "The food is cooked",
          "Plate",
          "Salt"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Feu",
          "Le repas est cuit",
          "Assiette",
          "Sel"
        ],
        "explain": "\"Moto\" = Fire.",
        "explainFr": "« Moto » = Feu."
      },
      {
        "id": "sn-k3a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Chikafu chaibva\" mean?",
        "questionFr": "Que veut dire « Chikafu chaibva » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Salt",
          "The food is cooked",
          "Fire",
          "Firewood"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Sel",
          "Le repas est cuit",
          "Feu",
          "Bois de chauffe"
        ],
        "explain": "\"Chaibva\" = it is ripe, cooked.",
        "explainFr": "« Chaibva » = c'est mûr, cuit."
      },
      {
        "id": "sn-k3a3-q10",
        "type": "multiple-choice",
        "question": "Do what Tinashe asks: \"Ndiunzire mvura.\"",
        "questionFr": "Fais ce que demande Tinashe : « Ndiunzire mvura. »",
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
        "explain": "\"Mvura\" = water.",
        "explainFr": "« Mvura » = eau.",
        "act": {
          "scene": "kitchen",
          "line": "Ndiunzire mvura.",
          "npc": "ugo"
        }
      },
      {
        "id": "sn-k3a3-q11",
        "type": "multiple-choice",
        "question": "What does \"Huyai mudye\" mean?",
        "questionFr": "Que veut dire « Huyai mudye » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "Come and eat",
          "Salt",
          "Firewood",
          "Plate"
        ],
        "correctAnswerFr": "Venez manger",
        "optionsFr": [
          "Venez manger",
          "Sel",
          "Bois de chauffe",
          "Assiette"
        ],
        "explain": "\"Huyai mudye\" = come (all) and eat: the call to every meal.",
        "explainFr": "« Huyai mudye » = venez manger : l'appel à chaque repas."
      },
      {
        "id": "sn-k3a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Shona?",
        "questionFr": "Comment dit-on « Cuisine » en shona ?",
        "correctAnswer": "Imba yekubikira",
        "options": [
          "Ndiro",
          "Imba yekubikira",
          "Munyu",
          "Huyai mudye"
        ],
        "explain": "\"Imba yekubikira\" = the house for cooking: the round kitchen hut.",
        "explainFr": "« Imba yekubikira » = la maison pour cuisiner : la case-cuisine ronde."
      },
      {
        "id": "sn-k3a3-q13",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Ndiunzire ndiro.\"",
        "questionFr": "Fais ce que demande Rufaro : « Ndiunzire ndiro. »",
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
        "explain": "\"Ndiro\" = plate.",
        "explainFr": "« Ndiro » = assiette.",
        "act": {
          "scene": "kitchen",
          "line": "Ndiunzire ndiro.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"The food is cooked\" in Shona?",
        "questionFr": "Comment dit-on « Le repas est cuit » en shona ?",
        "correctAnswer": "Chikafu chaibva",
        "options": [
          "Chikafu chaibva",
          "Moto",
          "Ndiro",
          "Munyu"
        ],
        "explain": "\"Chaibva\" = it is ripe, cooked.",
        "explainFr": "« Chaibva » = c'est mûr, cuit."
      },
      {
        "id": "sn-k3a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Shona?",
        "questionFr": "Comment dit-on « Assiette » en shona ?",
        "correctAnswer": "Ndiro",
        "options": [
          "Ndiro",
          "Moto",
          "Imba yekubikira",
          "Chikafu chaibva"
        ],
        "explain": "\"Ndiro\" = Plate.",
        "explainFr": "« Ndiro » = Assiette."
      },
      {
        "id": "sn-k3a3-q16",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Chikafu chaibva. Chiunze.\"",
        "questionFr": "Fais ce que demande Rufaro : « Chikafu chaibva. Chiunze. »",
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
        "explain": "\"Chikafu chaibva\" = the food is cooked; \"chiunze\" = bring it.",
        "explainFr": "« Chikafu chaibva » = le repas est cuit ; « chiunze » = apporte-le.",
        "act": {
          "scene": "kitchen",
          "line": "Chikafu chaibva. Chiunze.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Shona?",
        "questionFr": "Comment dit-on « Bois de chauffe » en shona ?",
        "correctAnswer": "Huni",
        "options": [
          "Imba yekubikira",
          "Huni",
          "Munyu",
          "Chikafu chaibva"
        ],
        "explain": "\"Huni\" = Firewood.",
        "explainFr": "« Huni » = Bois de chauffe."
      },
      {
        "id": "sn-k3a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Shona?",
        "questionFr": "Comment dit-on « Feu » en shona ?",
        "correctAnswer": "Moto",
        "options": [
          "Moto",
          "Huni",
          "Chikafu chaibva",
          "Imba yekubikira"
        ],
        "explain": "\"Moto\" = Fire.",
        "explainFr": "« Moto » = Feu."
      },
      {
        "id": "sn-k3a3-q19",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Huyai mudye! Tora, gara pasi.\"",
        "questionFr": "Fais ce que demande Rufaro : « Huyai mudye! Tora, gara pasi. »",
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
        "explain": "\"Huyai mudye\" = come and eat; \"tora, gara pasi\" = take it and sit.",
        "explainFr": "« Huyai mudye » = venez manger ; « tora, gara pasi » = prends-le et assieds-toi.",
        "act": {
          "scene": "kitchen",
          "line": "Huyai mudye! Tora, gara pasi.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Shona?",
        "questionFr": "Comment dit-on « Sel » en shona ?",
        "correctAnswer": "Munyu",
        "options": [
          "Ndiro",
          "Munyu",
          "Imba yekubikira",
          "Chikafu chaibva"
        ],
        "explain": "\"Munyu\" = Salt.",
        "explainFr": "« Munyu » = Sel."
      }
    ]
  },
  {
    "id": "sn-k3a-4",
    "stageId": "shona-stage-3",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Kuverenga: counting to ten",
    "titleFr": "Kuverenga : compter jusqu'à dix",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3a4-q1",
        "type": "multiple-choice",
        "question": "What does \"Tanhatu\" mean?",
        "questionFr": "Que veut dire « Tanhatu » ?",
        "correctAnswer": "Six",
        "options": [
          "Ten",
          "Count, read",
          "Six",
          "Seven"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Dix",
          "Compte, lis",
          "Six",
          "Sept"
        ],
        "explain": "\"Tanhatu\" = Six.",
        "explainFr": "« Tanhatu » = Six."
      },
      {
        "id": "sn-k3a4-q2",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndipe mabhanana maviri.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndipe mabhanana maviri. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Mabhanana maviri = two bananas. With mabhanana the number takes ma-: maviri, matatu, mana...",
        "explainFr": "Mabhanana maviri = deux bananes. Avec mabhanana le nombre prend ma- : maviri, matatu, mana...",
        "act": {
          "scene": "food",
          "line": "Ndipe mabhanana maviri.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Nomwe\" mean?",
        "questionFr": "Que veut dire « Nomwe » ?",
        "correctAnswer": "Seven",
        "options": [
          "Ten",
          "Seven",
          "Count, read",
          "Eight"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Dix",
          "Sept",
          "Compte, lis",
          "Huit"
        ],
        "explain": "\"Nomwe\" = Seven.",
        "explainFr": "« Nomwe » = Sept."
      },
      {
        "id": "sn-k3a4-q4",
        "type": "multiple-choice",
        "question": "What does \"Sere\" mean?",
        "questionFr": "Que veut dire « Sere » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eight",
          "Seven",
          "Ten",
          "Six"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Huit",
          "Sept",
          "Dix",
          "Six"
        ],
        "explain": "\"Sere\" = Eight.",
        "explainFr": "« Sere » = Huit."
      },
      {
        "id": "sn-k3a4-q5",
        "type": "multiple-choice",
        "question": "Sekuru Shumba asks: \"Mabhanana matatu, ndapota.\" Give the right number.",
        "questionFr": "Sekuru Shumba demande : « Mabhanana matatu, ndapota. » Donne le bon nombre.",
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
          "line": "Mabhanana matatu, ndapota.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Pfumbamwe\" mean?",
        "questionFr": "Que veut dire « Pfumbamwe » ?",
        "correctAnswer": "Nine",
        "options": [
          "Seven",
          "Ten",
          "Eight",
          "Nine"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Sept",
          "Dix",
          "Huit",
          "Neuf"
        ],
        "explain": "\"Pfumbamwe\" = Nine.",
        "explainFr": "« Pfumbamwe » = Neuf."
      },
      {
        "id": "sn-k3a4-q7",
        "type": "multiple-choice",
        "question": "What does \"Gumi\" mean?",
        "questionFr": "Que veut dire « Gumi » ?",
        "correctAnswer": "Ten",
        "options": [
          "Eight",
          "Ten",
          "Six",
          "Seven"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Huit",
          "Dix",
          "Six",
          "Sept"
        ],
        "explain": "\"Gumi\" = Ten.",
        "explainFr": "« Gumi » = Dix."
      },
      {
        "id": "sn-k3a4-q8",
        "type": "multiple-choice",
        "question": "Tinashe asks: \"Ndinoda mabhanana mana.\" Give the right number.",
        "questionFr": "Tinashe demande : « Ndinoda mabhanana mana. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Mana\" = four.",
        "explainFr": "« Mana » = quatre.",
        "act": {
          "scene": "food",
          "line": "Ndinoda mabhanana mana.",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Verenga\" mean?",
        "questionFr": "Que veut dire « Verenga » ?",
        "correctAnswer": "Count, read",
        "options": [
          "Nine",
          "Eight",
          "Ten",
          "Count, read"
        ],
        "correctAnswerFr": "Compte, lis",
        "optionsFr": [
          "Neuf",
          "Huit",
          "Dix",
          "Compte, lis"
        ],
        "explain": "\"Kuverenga\" = to count, and to read.",
        "explainFr": "« Kuverenga » = compter, et lire."
      },
      {
        "id": "sn-k3a4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Shona?",
        "questionFr": "Comment dit-on « Sept » en shona ?",
        "correctAnswer": "Nomwe",
        "options": [
          "Nomwe",
          "Verenga",
          "Pfumbamwe",
          "Tanhatu"
        ],
        "explain": "\"Nomwe\" = Seven.",
        "explainFr": "« Nomwe » = Sept."
      },
      {
        "id": "sn-k3a4-q11",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndiunzire ndiro shanu.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndiunzire ndiro shanu. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Five plates for the family dinner. With ndiro the plain number stays: ndiro shanu.",
        "explainFr": "Cinq assiettes pour le dîner. Avec ndiro le nombre reste simple : ndiro shanu.",
        "act": {
          "scene": "kitchen",
          "line": "Ndiunzire ndiro shanu.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "sn-k3a4-q12",
        "type": "type-answer",
        "question": "Type \"Six\" in Shona",
        "questionFr": "Écris « Six » en shona",
        "correctAnswer": "Tanhatu",
        "explain": "\"Tanhatu\" = Six.",
        "explainFr": "« Tanhatu » = Six."
      },
      {
        "id": "sn-k3a4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Count, read\" in Shona?",
        "questionFr": "Comment dit-on « Compte, lis » en shona ?",
        "correctAnswer": "Verenga",
        "options": [
          "Gumi",
          "Tanhatu",
          "Pfumbamwe",
          "Verenga"
        ],
        "explain": "\"Kuverenga\" = to count, and to read.",
        "explainFr": "« Kuverenga » = compter, et lire."
      },
      {
        "id": "sn-k3a4-q14",
        "type": "multiple-choice",
        "question": "Sekuru Shumba asks: \"Ndipe mabhanana matanhatu.\" Give the right number.",
        "questionFr": "Sekuru Shumba demande : « Ndipe mabhanana matanhatu. » Donne le bon nombre.",
        "correctAnswer": "6",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "explain": "\"Matanhatu\" = six (tanhatu).",
        "explainFr": "« Matanhatu » = six (tanhatu).",
        "act": {
          "scene": "food",
          "line": "Ndipe mabhanana matanhatu.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Shona?",
        "questionFr": "Comment dit-on « Six » en shona ?",
        "correctAnswer": "Tanhatu",
        "options": [
          "Tanhatu",
          "Nomwe",
          "Verenga",
          "Pfumbamwe"
        ],
        "explain": "\"Tanhatu\" = Six.",
        "explainFr": "« Tanhatu » = Six."
      },
      {
        "id": "sn-k3a4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Shona?",
        "questionFr": "Comment dit-on « Dix » en shona ?",
        "correctAnswer": "Gumi",
        "options": [
          "Gumi",
          "Tanhatu",
          "Sere",
          "Verenga"
        ],
        "explain": "\"Gumi\" = Ten.",
        "explainFr": "« Gumi » = Dix."
      },
      {
        "id": "sn-k3a4-q17",
        "type": "multiple-choice",
        "question": "Tinashe asks: \"Mabhanana manomwe, mwana wangu!\" Give the right number.",
        "questionFr": "Tinashe demande : « Mabhanana manomwe, mwana wangu! » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "\"Manomwe\" = seven (nomwe).",
        "explainFr": "« Manomwe » = sept (nomwe).",
        "act": {
          "scene": "food",
          "line": "Mabhanana manomwe, mwana wangu!",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Shona?",
        "questionFr": "Comment dit-on « Huit » en shona ?",
        "correctAnswer": "Sere",
        "options": [
          "Sere",
          "Nomwe",
          "Tanhatu",
          "Verenga"
        ],
        "explain": "\"Sere\" = Eight.",
        "explainFr": "« Sere » = Huit."
      },
      {
        "id": "sn-k3a4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Shona?",
        "questionFr": "Comment dit-on « Neuf » en shona ?",
        "correctAnswer": "Pfumbamwe",
        "options": [
          "Pfumbamwe",
          "Sere",
          "Tanhatu",
          "Verenga"
        ],
        "explain": "\"Pfumbamwe\" = Nine.",
        "explainFr": "« Pfumbamwe » = Neuf."
      },
      {
        "id": "sn-k3a4-q20",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Mabhanana gumi, ndapota.\" Give the right number.",
        "questionFr": "Rufaro demande : « Mabhanana gumi, ndapota. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Gumi\" = ten. You can count to ten!",
        "explainFr": "« Gumi » = dix. Tu sais compter jusqu'à dix !",
        "act": {
          "scene": "food",
          "line": "Mabhanana gumi, ndapota.",
          "npc": "woman",
          "count": "plantain"
        }
      }
    ]
  },
  {
    "id": "sn-k3a-5",
    "stageId": "shona-stage-3",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the school chest",
    "titleFr": "Révision : le coffre de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3a5-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vhura bhuku rako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vhura bhuku rako. »",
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
        "explain": "\"Vhura\" = open (like the door at home).",
        "explainFr": "« Vhura » = ouvre (comme la porte à la maison).",
        "act": {
          "scene": "school",
          "line": "Vhura bhuku rako."
        }
      },
      {
        "id": "sn-k3a5-q2",
        "type": "multiple-choice",
        "question": "What does \"Chikafu chaibva\" mean?",
        "questionFr": "Que veut dire « Chikafu chaibva » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Salt",
          "The food is cooked",
          "Fire",
          "Firewood"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Sel",
          "Le repas est cuit",
          "Feu",
          "Bois de chauffe"
        ],
        "explain": "\"Chaibva\" = it is ripe, cooked.",
        "explainFr": "« Chaibva » = c'est mûr, cuit."
      },
      {
        "id": "sn-k3a5-q3",
        "type": "multiple-choice",
        "question": "What does \"Imarii?\" mean?",
        "questionFr": "Que veut dire « Imarii? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Corn, maize",
          "How much is it?",
          "Pepper",
          "Banana, plantain"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Maïs",
          "Combien ça coûte ?",
          "Piment",
          "Banane"
        ],
        "explain": "\"Imarii?\" = it is what money? How much?",
        "explainFr": "« Imarii ? » = c'est quel argent ? Combien ?"
      },
      {
        "id": "sn-k3a5-q4",
        "type": "multiple-choice",
        "question": "What does \"Chibage\" mean?",
        "questionFr": "Que veut dire « Chibage » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Banana, plantain",
          "Food",
          "Corn, maize",
          "How much is it?"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Banane",
          "Nourriture",
          "Maïs",
          "Combien ça coûte ?"
        ],
        "explain": "\"Chibage\" = maize: roasted cobs are a roadside snack.",
        "explainFr": "« Chibage » = maïs : grillé, c'est un en-cas du bord de route."
      },
      {
        "id": "sn-k3a5-q5",
        "type": "multiple-choice",
        "question": "Do what Tinashe asks: \"Tatenda! Tora mari.\"",
        "questionFr": "Fais ce que demande Tinashe : « Tatenda! Tora mari. »",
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
          "line": "Tatenda! Tora mari.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "sn-k3a5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Shona?",
        "questionFr": "Comment dit-on « Assiette » en shona ?",
        "correctAnswer": "Ndiro",
        "options": [
          "Ndiro",
          "Moto",
          "Imba yekubikira",
          "Chikafu chaibva"
        ],
        "explain": "\"Ndiro\" = Plate.",
        "explainFr": "« Ndiro » = Assiette."
      },
      {
        "id": "sn-k3a5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Shona?",
        "questionFr": "Comment dit-on « Cuisine » en shona ?",
        "correctAnswer": "Imba yekubikira",
        "options": [
          "Ndiro",
          "Imba yekubikira",
          "Munyu",
          "Huyai mudye"
        ],
        "explain": "\"Imba yekubikira\" = the house for cooking: the round kitchen hut.",
        "explainFr": "« Imba yekubikira » = la maison pour cuisiner : la case-cuisine ronde."
      },
      {
        "id": "sn-k3a5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Count, read\" in Shona?",
        "questionFr": "Comment dit-on « Compte, lis » en shona ?",
        "correctAnswer": "Verenga",
        "options": [
          "Gumi",
          "Tanhatu",
          "Pfumbamwe",
          "Verenga"
        ],
        "explain": "\"Kuverenga\" = to count, and to read.",
        "explainFr": "« Kuverenga » = compter, et lire."
      },
      {
        "id": "sn-k3a5-q9",
        "type": "multiple-choice",
        "question": "Tinashe asks: \"Ndinoda mabhanana mana.\" Give the right number.",
        "questionFr": "Tinashe demande : « Ndinoda mabhanana mana. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Mana\" = four.",
        "explainFr": "« Mana » = quatre.",
        "act": {
          "scene": "food",
          "line": "Ndinoda mabhanana mana.",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3a5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Shona?",
        "questionFr": "Comment dit-on « Livre » en shona ?",
        "correctAnswer": "Bhuku",
        "options": [
          "Kirasi",
          "Bhuku",
          "Bhegi",
          "Choko"
        ],
        "explain": "\"Bhuku\" = Book.",
        "explainFr": "« Bhuku » = Livre."
      },
      {
        "id": "sn-k3a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Shona?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en shona ?",
        "correctAnswer": "Imarii?",
        "options": [
          "Mhiripiri",
          "Mari",
          "Kamusika",
          "Imarii?"
        ],
        "explain": "\"Imarii?\" = it is what money? How much?",
        "explainFr": "« Imarii ? » = c'est quel argent ? Combien ?"
      },
      {
        "id": "sn-k3a5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Shona?",
        "questionFr": "Comment dit-on « Huit » en shona ?",
        "correctAnswer": "Sere",
        "options": [
          "Sere",
          "Nomwe",
          "Tanhatu",
          "Verenga"
        ],
        "explain": "\"Sere\" = Eight.",
        "explainFr": "« Sere » = Huit."
      },
      {
        "id": "sn-k3a5-q13",
        "type": "multiple-choice",
        "question": "What does \"Bhegi\" mean?",
        "questionFr": "Que veut dire « Bhegi » ?",
        "correctAnswer": "Bag",
        "options": [
          "Class, classroom",
          "Bag",
          "Student",
          "Teacher"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Classe",
          "Sac",
          "Élève",
          "Enseignant(e)"
        ],
        "explain": "\"Bhegi\" = Bag.",
        "explainFr": "« Bhegi » = Sac."
      },
      {
        "id": "sn-k3a5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Shona?",
        "questionFr": "Comment dit-on « Six » en shona ?",
        "correctAnswer": "Tanhatu",
        "options": [
          "Tanhatu",
          "Nomwe",
          "Verenga",
          "Pfumbamwe"
        ],
        "explain": "\"Tanhatu\" = Six.",
        "explainFr": "« Tanhatu » = Six."
      },
      {
        "id": "sn-k3a5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Shona?",
        "questionFr": "Comment dit-on « Argent » en shona ?",
        "correctAnswer": "Mari",
        "options": [
          "Mari",
          "Mhiripiri",
          "Kamusika",
          "Bhanana"
        ],
        "explain": "\"Mari\" = Money.",
        "explainFr": "« Mari » = Argent."
      },
      {
        "id": "sn-k3a5-q16",
        "type": "multiple-choice",
        "question": "What does \"Pfumbamwe\" mean?",
        "questionFr": "Que veut dire « Pfumbamwe » ?",
        "correctAnswer": "Nine",
        "options": [
          "Seven",
          "Ten",
          "Eight",
          "Nine"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Sept",
          "Dix",
          "Huit",
          "Neuf"
        ],
        "explain": "\"Pfumbamwe\" = Nine.",
        "explainFr": "« Pfumbamwe » = Neuf."
      },
      {
        "id": "sn-k3a5-q17",
        "type": "multiple-choice",
        "question": "What does \"Bhuku\" mean?",
        "questionFr": "Que veut dire « Bhuku » ?",
        "correctAnswer": "Book",
        "options": [
          "Class, classroom",
          "Student",
          "Board",
          "Book"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Classe",
          "Élève",
          "Tableau",
          "Livre"
        ],
        "explain": "\"Bhuku\" = Book.",
        "explainFr": "« Bhuku » = Livre."
      },
      {
        "id": "sn-k3a5-q18",
        "type": "multiple-choice",
        "question": "What does \"Huyai mudye\" mean?",
        "questionFr": "Que veut dire « Huyai mudye » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "Come and eat",
          "Salt",
          "Firewood",
          "Plate"
        ],
        "correctAnswerFr": "Venez manger",
        "optionsFr": [
          "Venez manger",
          "Sel",
          "Bois de chauffe",
          "Assiette"
        ],
        "explain": "\"Huyai mudye\" = come (all) and eat: the call to every meal.",
        "explainFr": "« Huyai mudye » = venez manger : l'appel à chaque repas."
      },
      {
        "id": "sn-k3a5-q19",
        "type": "multiple-choice",
        "question": "What does \"Kirasi\" mean?",
        "questionFr": "Que veut dire « Kirasi » ?",
        "correctAnswer": "Class, classroom",
        "options": [
          "Chalk",
          "Student",
          "Class, classroom",
          "Teacher"
        ],
        "correctAnswerFr": "Classe",
        "optionsFr": [
          "Craie",
          "Élève",
          "Classe",
          "Enseignant(e)"
        ],
        "explain": "\"Kirasi\" = Class, classroom.",
        "explainFr": "« Kirasi » = Classe."
      },
      {
        "id": "sn-k3a5-q20",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Chikafu chaibva. Chiunze.\"",
        "questionFr": "Fais ce que demande Rufaro : « Chikafu chaibva. Chiunze. »",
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
        "explain": "\"Chikafu chaibva\" = the food is cooked; \"chiunze\" = bring it.",
        "explainFr": "« Chikafu chaibva » = le repas est cuit ; « chiunze » = apporte-le.",
        "act": {
          "scene": "kitchen",
          "line": "Chikafu chaibva. Chiunze.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "sn-k3a-6",
    "stageId": "shona-stage-3",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "School, stall and home: a full day",
    "titleFr": "L'école, l'étal et la maison : une journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3a6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Simukai! Mangwanani!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Simukai! Mangwanani! »",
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
          "line": "Simukai! Mangwanani!"
        }
      },
      {
        "id": "sn-k3a6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Shona?",
        "questionFr": "Comment dit-on « Sac » en shona ?",
        "correctAnswer": "Bhegi",
        "options": [
          "Bhegi",
          "Mudzidzisi",
          "Bhuku",
          "Choko"
        ],
        "explain": "\"Bhegi\" = Bag.",
        "explainFr": "« Bhegi » = Sac."
      },
      {
        "id": "sn-k3a6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Shona?",
        "questionFr": "Comment dit-on « Sept » en shona ?",
        "correctAnswer": "Nomwe",
        "options": [
          "Nomwe",
          "Verenga",
          "Pfumbamwe",
          "Tanhatu"
        ],
        "explain": "\"Nomwe\" = Seven.",
        "explainFr": "« Nomwe » = Sept."
      },
      {
        "id": "sn-k3a6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vhura bhuku rako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vhura bhuku rako. »",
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
          "line": "Vhura bhuku rako."
        }
      },
      {
        "id": "sn-k3a6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Shona?",
        "questionFr": "Comment dit-on « Argent » en shona ?",
        "correctAnswer": "Mari",
        "options": [
          "Mari",
          "Mhiripiri",
          "Kamusika",
          "Bhanana"
        ],
        "explain": "\"Mari\" = Money.",
        "explainFr": "« Mari » = Argent."
      },
      {
        "id": "sn-k3a6-q6",
        "type": "multiple-choice",
        "question": "What does \"Munyu\" mean?",
        "questionFr": "Que veut dire « Munyu » ?",
        "correctAnswer": "Salt",
        "options": [
          "Firewood",
          "Salt",
          "The food is cooked",
          "Kitchen"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Bois de chauffe",
          "Sel",
          "Le repas est cuit",
          "Cuisine"
        ],
        "explain": "\"Munyu\" = Salt.",
        "explainFr": "« Munyu » = Sel."
      },
      {
        "id": "sn-k3a6-q7",
        "type": "multiple-choice",
        "question": "Do what Tinashe asks: \"Ndipe chibage.\"",
        "questionFr": "Fais ce que demande Tinashe : « Ndipe chibage. »",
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
        "explain": "After school, at Rufaro's stall.",
        "explainFr": "Après l'école, à l'étal de Rufaro.",
        "act": {
          "scene": "food",
          "line": "Ndipe chibage.",
          "npc": "ugo"
        }
      },
      {
        "id": "sn-k3a6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Banana, plantain\" in Shona?",
        "questionFr": "Comment dit-on « Banane » en shona ?",
        "correctAnswer": "Bhanana",
        "options": [
          "Bhanana",
          "Kamusika",
          "Chikafu",
          "Mari"
        ],
        "explain": "\"Bhanana\" = one banana, \"mabhanana\" = bananas.",
        "explainFr": "« Bhanana » = une banane, « mabhanana » = des bananes."
      },
      {
        "id": "sn-k3a6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Board\" in Shona?",
        "questionFr": "Comment dit-on « Tableau » en shona ?",
        "correctAnswer": "Bhodhi",
        "options": [
          "Bhodhi",
          "Mudzidzisi",
          "Bhuku",
          "Choko"
        ],
        "explain": "\"Bhodhi\" = Board.",
        "explainFr": "« Bhodhi » = Tableau."
      },
      {
        "id": "sn-k3a6-q10",
        "type": "multiple-choice",
        "question": "Do what Tinashe asks: \"Tora mari.\"",
        "questionFr": "Fais ce que demande Tinashe : « Tora mari. »",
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
          "line": "Tora mari.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "sn-k3a6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Shona?",
        "questionFr": "Comment dit-on « Feu » en shona ?",
        "correctAnswer": "Moto",
        "options": [
          "Moto",
          "Huni",
          "Chikafu chaibva",
          "Imba yekubikira"
        ],
        "explain": "\"Moto\" = Fire.",
        "explainFr": "« Moto » = Feu."
      },
      {
        "id": "sn-k3a6-q12",
        "type": "multiple-choice",
        "question": "Sekuru Shumba asks: \"Ndipe mabhanana matatu.\" Give the right number.",
        "questionFr": "Sekuru Shumba demande : « Ndipe mabhanana matatu. » Donne le bon nombre.",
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
          "line": "Ndipe mabhanana matatu.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3a6-q13",
        "type": "multiple-choice",
        "question": "What does \"Pfumbamwe\" mean?",
        "questionFr": "Que veut dire « Pfumbamwe » ?",
        "correctAnswer": "Nine",
        "options": [
          "Seven",
          "Ten",
          "Eight",
          "Nine"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Sept",
          "Dix",
          "Huit",
          "Neuf"
        ],
        "explain": "\"Pfumbamwe\" = Nine.",
        "explainFr": "« Pfumbamwe » = Neuf."
      },
      {
        "id": "sn-k3a6-q14",
        "type": "multiple-choice",
        "question": "What does \"Sere\" mean?",
        "questionFr": "Que veut dire « Sere » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eight",
          "Seven",
          "Ten",
          "Six"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Huit",
          "Sept",
          "Dix",
          "Six"
        ],
        "explain": "\"Sere\" = Eight.",
        "explainFr": "« Sere » = Huit."
      },
      {
        "id": "sn-k3a6-q15",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Ndiunzire huni.\"",
        "questionFr": "Fais ce que demande Rufaro : « Ndiunzire huni. »",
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
        "explain": "Home: Amai needs firewood.",
        "explainFr": "À la maison : Amai a besoin de bois.",
        "act": {
          "scene": "kitchen",
          "line": "Ndiunzire huni.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Tanhatu\" mean?",
        "questionFr": "Que veut dire « Tanhatu » ?",
        "correctAnswer": "Six",
        "options": [
          "Ten",
          "Count, read",
          "Six",
          "Seven"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Dix",
          "Compte, lis",
          "Six",
          "Sept"
        ],
        "explain": "\"Tanhatu\" = Six.",
        "explainFr": "« Tanhatu » = Six."
      },
      {
        "id": "sn-k3a6-q17",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Tiri vanhu vana. Ndiunzire ndiro ina.\" Give the right number.",
        "questionFr": "Rufaro demande : « Tiri vanhu vana. Ndiunzire ndiro ina. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Tiri vanhu vana\" = we are four people.",
        "explainFr": "« Tiri vanhu vana » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Tiri vanhu vana. Ndiunzire ndiro ina.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "sn-k3a6-q18",
        "type": "multiple-choice",
        "question": "What does \"Mhiripiri\" mean?",
        "questionFr": "Que veut dire « Mhiripiri » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Money",
          "Pepper",
          "How much is it?",
          "Small market, stall"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Argent",
          "Piment",
          "Combien ça coûte ?",
          "Petit marché, étal"
        ],
        "explain": "\"Mhiripiri\" = Pepper.",
        "explainFr": "« Mhiripiri » = Piment."
      },
      {
        "id": "sn-k3a6-q19",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Mangwanani, mudzidzisi",
        "options": [
          "Mangwanani, mudzidzisi",
          "Fambai zvakanaka",
          "Chisarai zvakanaka",
          "Kwete"
        ],
        "explain": "\"Mangwanani, mudzidzisi\" = good morning, teacher. The class says it together, standing.",
        "explainFr": "« Mangwanani, mudzidzisi » = bonjour, maître. Toute la classe le dit, debout."
      },
      {
        "id": "sn-k3a6-q20",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Huyai mudye! Tora, gara pasi.\"",
        "questionFr": "Fais ce que demande Rufaro : « Huyai mudye! Tora, gara pasi. »",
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
          "line": "Huyai mudye! Tora, gara pasi.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "sn-k3a-7",
    "stageId": "shona-stage-3",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The school test",
    "titleFr": "L'épreuve de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3a7-q1",
        "type": "multiple-choice",
        "question": "The school test. The teacher: \"Verenga kubva pa potsi kusvika pa gumi.\" What must you do?",
        "questionFr": "L'épreuve de l'école. L'enseignant : « Verenga kubva pa potsi kusvika pa gumi. » Que dois-tu faire ?",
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
        "explain": "\"Verenga\" = count, \"kubva pa ... kusvika pa\" = from ... to.",
        "explainFr": "« Verenga » = compte, « kubva pa ... kusvika pa » = de ... à.",
        "talk": {
          "who": "elder",
          "line": "Verenga kubva pa potsi kusvika pa gumi.",
          "reply": "Zvakanaka!"
        }
      },
      {
        "id": "sn-k3a7-m1",
        "type": "type-answer",
        "question": "Type \"Six\" in Shona",
        "questionFr": "Écris « Six » en shona",
        "correctAnswer": "Tanhatu",
        "explain": "\"Tanhatu\" = Six.",
        "explainFr": "« Tanhatu » = Six."
      },
      {
        "id": "sn-k3a7-m2",
        "type": "multiple-choice",
        "question": "What does \"Choko\" mean?",
        "questionFr": "Que veut dire « Choko » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Bag",
          "Chalk",
          "Student",
          "Teacher"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Sac",
          "Craie",
          "Élève",
          "Enseignant(e)"
        ],
        "explain": "\"Choko\" = Chalk.",
        "explainFr": "« Choko » = Craie."
      },
      {
        "id": "sn-k3a7-m3",
        "type": "multiple-choice",
        "question": "What does \"Munyu\" mean?",
        "questionFr": "Que veut dire « Munyu » ?",
        "correctAnswer": "Salt",
        "options": [
          "Firewood",
          "Salt",
          "The food is cooked",
          "Kitchen"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Bois de chauffe",
          "Sel",
          "Le repas est cuit",
          "Cuisine"
        ],
        "explain": "\"Munyu\" = Salt.",
        "explainFr": "« Munyu » = Sel."
      },
      {
        "id": "sn-k3a7-m4",
        "type": "multiple-choice",
        "question": "Do what Tinashe asks: \"Ndipe chibage.\"",
        "questionFr": "Fais ce que demande Tinashe : « Ndipe chibage. »",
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
        "explain": "After school, at Rufaro's stall.",
        "explainFr": "Après l'école, à l'étal de Rufaro.",
        "act": {
          "scene": "food",
          "line": "Ndipe chibage.",
          "npc": "ugo"
        }
      },
      {
        "id": "sn-k3a7-m5",
        "type": "multiple-choice",
        "question": "What does \"Bhodhi\" mean?",
        "questionFr": "Que veut dire « Bhodhi » ?",
        "correctAnswer": "Board",
        "options": [
          "Board",
          "Class, classroom",
          "Teacher",
          "Student"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "Tableau",
          "Classe",
          "Enseignant(e)",
          "Élève"
        ],
        "explain": "\"Bhodhi\" = Board.",
        "explainFr": "« Bhodhi » = Tableau."
      },
      {
        "id": "sn-k3a7-m6",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Ndiunzire huni.\"",
        "questionFr": "Fais ce que demande Rufaro : « Ndiunzire huni. »",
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
        "explain": "Home: Amai needs firewood.",
        "explainFr": "À la maison : Amai a besoin de bois.",
        "act": {
          "scene": "kitchen",
          "line": "Ndiunzire huni.",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3a7-m7",
        "type": "multiple-choice",
        "question": "What does \"Gumi\" mean?",
        "questionFr": "Que veut dire « Gumi » ?",
        "correctAnswer": "Ten",
        "options": [
          "Eight",
          "Ten",
          "Six",
          "Seven"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Huit",
          "Dix",
          "Six",
          "Sept"
        ],
        "explain": "\"Gumi\" = Ten.",
        "explainFr": "« Gumi » = Dix."
      },
      {
        "id": "sn-k3a7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Shona?",
        "questionFr": "Comment dit-on « Cuisine » en shona ?",
        "correctAnswer": "Imba yekubikira",
        "options": [
          "Ndiro",
          "Imba yekubikira",
          "Munyu",
          "Huyai mudye"
        ],
        "explain": "\"Imba yekubikira\" = the house for cooking: the round kitchen hut.",
        "explainFr": "« Imba yekubikira » = la maison pour cuisiner : la case-cuisine ronde."
      },
      {
        "id": "sn-k3a7-m9",
        "type": "multiple-choice",
        "question": "What does \"Mudzidzi\" mean?",
        "questionFr": "Que veut dire « Mudzidzi » ?",
        "correctAnswer": "Student",
        "options": [
          "Bag",
          "Board",
          "Class, classroom",
          "Student"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Sac",
          "Tableau",
          "Classe",
          "Élève"
        ],
        "explain": "\"Mudzidzi\" = student: from kudzidza = to learn.",
        "explainFr": "« Mudzidzi » = élève : de kudzidza = apprendre."
      },
      {
        "id": "sn-k3a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Shona?",
        "questionFr": "Comment dit-on « Feu » en shona ?",
        "correctAnswer": "Moto",
        "options": [
          "Moto",
          "Huni",
          "Chikafu chaibva",
          "Imba yekubikira"
        ],
        "explain": "\"Moto\" = Fire.",
        "explainFr": "« Moto » = Feu."
      },
      {
        "id": "sn-k3a7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Shona?",
        "questionFr": "Comment dit-on « Élève » en shona ?",
        "correctAnswer": "Mudzidzi",
        "options": [
          "Kirasi",
          "Bhuku",
          "Bhegi",
          "Mudzidzi"
        ],
        "explain": "\"Mudzidzi\" = student: from kudzidza = to learn.",
        "explainFr": "« Mudzidzi » = élève : de kudzidza = apprendre."
      },
      {
        "id": "sn-k3a7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Shona?",
        "questionFr": "Comment dit-on « Sept » en shona ?",
        "correctAnswer": "Nomwe",
        "options": [
          "Nomwe",
          "Verenga",
          "Pfumbamwe",
          "Tanhatu"
        ],
        "explain": "\"Nomwe\" = Seven.",
        "explainFr": "« Nomwe » = Sept."
      },
      {
        "id": "sn-k3a7-m13",
        "type": "multiple-choice",
        "question": "What does \"Mari\" mean?",
        "questionFr": "Que veut dire « Mari » ?",
        "correctAnswer": "Money",
        "options": [
          "Small market, stall",
          "Money",
          "How much is it?",
          "Banana, plantain"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Petit marché, étal",
          "Argent",
          "Combien ça coûte ?",
          "Banane"
        ],
        "explain": "\"Mari\" = Money.",
        "explainFr": "« Mari » = Argent."
      },
      {
        "id": "sn-k3a7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Shona?",
        "questionFr": "Comment dit-on « Maïs » en shona ?",
        "correctAnswer": "Chibage",
        "options": [
          "Bhanana",
          "Mari",
          "Kamusika",
          "Chibage"
        ],
        "explain": "\"Chibage\" = maize: roasted cobs are a roadside snack.",
        "explainFr": "« Chibage » = maïs : grillé, c'est un en-cas du bord de route."
      },
      {
        "id": "sn-k3a7-m15",
        "type": "multiple-choice",
        "question": "What does \"Chikafu chaibva\" mean?",
        "questionFr": "Que veut dire « Chikafu chaibva » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Salt",
          "The food is cooked",
          "Fire",
          "Firewood"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Sel",
          "Le repas est cuit",
          "Feu",
          "Bois de chauffe"
        ],
        "explain": "\"Chaibva\" = it is ripe, cooked.",
        "explainFr": "« Chaibva » = c'est mûr, cuit."
      },
      {
        "id": "sn-k3a7-m16",
        "type": "multiple-choice",
        "question": "What does \"Mhiripiri\" mean?",
        "questionFr": "Que veut dire « Mhiripiri » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Money",
          "Pepper",
          "How much is it?",
          "Small market, stall"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Argent",
          "Piment",
          "Combien ça coûte ?",
          "Petit marché, étal"
        ],
        "explain": "\"Mhiripiri\" = Pepper.",
        "explainFr": "« Mhiripiri » = Piment."
      },
      {
        "id": "sn-k3a7-m17",
        "type": "multiple-choice",
        "question": "What does \"Bhanana\" mean?",
        "questionFr": "Que veut dire « Bhanana » ?",
        "correctAnswer": "Banana, plantain",
        "options": [
          "Pepper",
          "Corn, maize",
          "Small market, stall",
          "Banana, plantain"
        ],
        "correctAnswerFr": "Banane",
        "optionsFr": [
          "Piment",
          "Maïs",
          "Petit marché, étal",
          "Banane"
        ],
        "explain": "\"Bhanana\" = one banana, \"mabhanana\" = bananas.",
        "explainFr": "« Bhanana » = une banane, « mabhanana » = des bananes."
      },
      {
        "id": "sn-k3a7-m18",
        "type": "multiple-choice",
        "question": "What does \"Nomwe\" mean?",
        "questionFr": "Que veut dire « Nomwe » ?",
        "correctAnswer": "Seven",
        "options": [
          "Ten",
          "Seven",
          "Count, read",
          "Eight"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Dix",
          "Sept",
          "Compte, lis",
          "Huit"
        ],
        "explain": "\"Nomwe\" = Seven.",
        "explainFr": "« Nomwe » = Sept."
      },
      {
        "id": "sn-k3a7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Uri mudzidzi akanaka!\" What are you?",
        "questionFr": "L'enseignant : « Uri mudzidzi akanaka ! » Que es-tu ?",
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
        "explain": "\"Mudzidzi akanaka\" = a good student: your title for this stage!",
        "explainFr": "« Mudzidzi akanaka » = un bon élève : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Uri mudzidzi akanaka!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "sn-k3b-1",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Kuverenga, kunyora: read and write",
    "titleFr": "Kuverenga, kunyora : lire et écrire",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3b1-q1",
        "type": "multiple-choice",
        "question": "The teacher says \"Verenga bhuku.\" What must you do?",
        "questionFr": "L'enseignant dit « Verenga bhuku. » Que dois-tu faire ?",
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
        "id": "sn-k3b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Kuverenga\" mean?",
        "questionFr": "Que veut dire « Kuverenga » ?",
        "correctAnswer": "To read, to count",
        "options": [
          "Pencil",
          "Lesson",
          "To read, to count",
          "Letter"
        ],
        "correctAnswerFr": "Lire, compter",
        "optionsFr": [
          "Crayon",
          "Leçon",
          "Lire, compter",
          "Lettre"
        ],
        "explain": "\"Kuverenga\" = To read, to count.",
        "explainFr": "« Kuverenga » = Lire, compter."
      },
      {
        "id": "sn-k3b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Kunyora\" mean?",
        "questionFr": "Que veut dire « Kunyora » ?",
        "correctAnswer": "To write",
        "options": [
          "To write",
          "Pencil",
          "To learn",
          "Letter"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Écrire",
          "Crayon",
          "Apprendre",
          "Lettre"
        ],
        "explain": "\"Kunyora\" = To write.",
        "explainFr": "« Kunyora » = Écrire."
      },
      {
        "id": "sn-k3b1-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vhura bhuku rako, verenga.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vhura bhuku rako, verenga. »",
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
          "line": "Vhura bhuku rako, verenga."
        }
      },
      {
        "id": "sn-k3b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Kudzidza\" mean?",
        "questionFr": "Que veut dire « Kudzidza » ?",
        "correctAnswer": "To learn",
        "options": [
          "To write",
          "Lesson",
          "To read, to count",
          "To learn"
        ],
        "correctAnswerFr": "Apprendre",
        "optionsFr": [
          "Écrire",
          "Leçon",
          "Lire, compter",
          "Apprendre"
        ],
        "explain": "\"Kudzidza\" = To learn.",
        "explainFr": "« Kudzidza » = Apprendre."
      },
      {
        "id": "sn-k3b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Tsamba\" mean?",
        "questionFr": "Que veut dire « Tsamba » ?",
        "correctAnswer": "Letter",
        "options": [
          "To write",
          "Lesson",
          "Letter",
          "To read, to count"
        ],
        "correctAnswerFr": "Lettre",
        "optionsFr": [
          "Écrire",
          "Leçon",
          "Lettre",
          "Lire, compter"
        ],
        "explain": "\"Tsamba\" = Letter.",
        "explainFr": "« Tsamba » = Lettre."
      },
      {
        "id": "sn-k3b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Penzura\" mean?",
        "questionFr": "Que veut dire « Penzura » ?",
        "correctAnswer": "Pencil",
        "options": [
          "To learn",
          "Lesson",
          "Letter",
          "Pencil"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Apprendre",
          "Leçon",
          "Lettre",
          "Crayon"
        ],
        "explain": "\"Penzura\" = Pencil.",
        "explainFr": "« Penzura » = Crayon."
      },
      {
        "id": "sn-k3b1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nyora zita rako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nyora zita rako. »",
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
        "explain": "\"Nyora zita rako\" = write your name.",
        "explainFr": "« Nyora zita rako » = écris ton nom.",
        "act": {
          "scene": "school",
          "line": "Nyora zita rako.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "sn-k3b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Chidzidzo\" mean?",
        "questionFr": "Que veut dire « Chidzidzo » ?",
        "correctAnswer": "Lesson",
        "options": [
          "Lesson",
          "To read, to count",
          "Pencil",
          "To write"
        ],
        "correctAnswerFr": "Leçon",
        "optionsFr": [
          "Leçon",
          "Lire, compter",
          "Crayon",
          "Écrire"
        ],
        "explain": "\"Chidzidzo\" = Lesson.",
        "explainFr": "« Chidzidzo » = Leçon."
      },
      {
        "id": "sn-k3b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"To learn\" in Shona?",
        "questionFr": "Comment dit-on « Apprendre » en shona ?",
        "correctAnswer": "Kudzidza",
        "options": [
          "Kuverenga",
          "Kudzidza",
          "Kunyora",
          "Penzura"
        ],
        "explain": "\"Kudzidza\" = To learn.",
        "explainFr": "« Kudzidza » = Apprendre."
      },
      {
        "id": "sn-k3b1-q11",
        "type": "type-answer",
        "question": "Type \"To write\" in Shona",
        "questionFr": "Écris « Écrire » en shona",
        "correctAnswer": "Kunyora",
        "explain": "\"Kunyora\" = To write.",
        "explainFr": "« Kunyora » = Écrire."
      },
      {
        "id": "sn-k3b1-q12",
        "type": "multiple-choice",
        "question": "Rufaro: \"Ndiri kudzidza chiShona.\" What is she doing?",
        "questionFr": "Rufaro : « Ndiri kudzidza chiShona. » Que fait-elle ?",
        "correctAnswer": "Learning Shona",
        "options": [
          "Learning Shona",
          "Cooking",
          "Selling corn",
          "Sleeping"
        ],
        "correctAnswerFr": "Elle apprend le shona",
        "optionsFr": [
          "Elle apprend le shona",
          "Elle cuisine",
          "Elle vend du maïs",
          "Elle dort"
        ],
        "talk": {
          "who": "ada",
          "line": "Ndiri kudzidza chiShona!",
          "wave": true
        }
      },
      {
        "id": "sn-k3b1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Letter\" in Shona?",
        "questionFr": "Comment dit-on « Lettre » en shona ?",
        "correctAnswer": "Tsamba",
        "options": [
          "Tsamba",
          "Kuverenga",
          "Kudzidza",
          "Chidzidzo"
        ],
        "explain": "\"Tsamba\" = Letter.",
        "explainFr": "« Tsamba » = Lettre."
      },
      {
        "id": "sn-k3b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Lesson\" in Shona?",
        "questionFr": "Comment dit-on « Leçon » en shona ?",
        "correctAnswer": "Chidzidzo",
        "options": [
          "Kunyora",
          "Penzura",
          "Chidzidzo",
          "Kuverenga"
        ],
        "explain": "\"Chidzidzo\" = Lesson.",
        "explainFr": "« Chidzidzo » = Leçon."
      },
      {
        "id": "sn-k3b1-q15",
        "type": "type-answer",
        "question": "Type \"To read, to count\" in Shona",
        "questionFr": "Écris « Lire, compter » en shona",
        "correctAnswer": "Kuverenga",
        "explain": "\"Kuverenga\" = To read, to count.",
        "explainFr": "« Kuverenga » = Lire, compter."
      },
      {
        "id": "sn-k3b1-q16",
        "type": "multiple-choice",
        "question": "You need something to write with. What do you ask for?",
        "questionFr": "Il te faut de quoi écrire. Que demandes-tu ?",
        "correctAnswer": "Penzura",
        "options": [
          "Penzura",
          "Bhora",
          "Bhanana",
          "Huni"
        ]
      },
      {
        "id": "sn-k3b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"To write\" in Shona?",
        "questionFr": "Comment dit-on « Écrire » en shona ?",
        "correctAnswer": "Kunyora",
        "options": [
          "Tsamba",
          "Chidzidzo",
          "Kunyora",
          "Kuverenga"
        ],
        "explain": "\"Kunyora\" = To write.",
        "explainFr": "« Kunyora » = Écrire."
      },
      {
        "id": "sn-k3b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Shona?",
        "questionFr": "Comment dit-on « Crayon » en shona ?",
        "correctAnswer": "Penzura",
        "options": [
          "Penzura",
          "Kudzidza",
          "Tsamba",
          "Kunyora"
        ],
        "explain": "\"Penzura\" = Pencil.",
        "explainFr": "« Penzura » = Crayon."
      },
      {
        "id": "sn-k3b1-q19",
        "type": "type-answer",
        "question": "Type \"To learn\" in Shona",
        "questionFr": "Écris « Apprendre » en shona",
        "correctAnswer": "Kudzidza",
        "explain": "\"Kudzidza\" = To learn.",
        "explainFr": "« Kudzidza » = Apprendre."
      },
      {
        "id": "sn-k3b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"To read, to count\" in Shona?",
        "questionFr": "Comment dit-on « Lire, compter » en shona ?",
        "correctAnswer": "Kuverenga",
        "options": [
          "Kuverenga",
          "Kunyora",
          "Chidzidzo",
          "Kudzidza"
        ],
        "explain": "\"Kuverenga\" = To read, to count.",
        "explainFr": "« Kuverenga » = Lire, compter."
      }
    ]
  },
  {
    "id": "sn-k3b-2",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Teererai! Nyararai! Class commands",
    "titleFr": "Teererai ! Nyararai ! Les ordres de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3b2-q1",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Nyararai!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Nyararai ! » Que veut-il ?",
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
        "id": "sn-k3b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Teererai\" mean?",
        "questionFr": "Que veut dire « Teererai » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Listen (all of you)",
          "Well done, all",
          "Be quiet (all of you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Écoutez",
          "Bravo à tous",
          "Taisez-vous",
          "Asseyez-vous"
        ],
        "explain": "\"-ai\" at the end = all of you: Teererai = listen, everyone.",
        "explainFr": "« -ai » à la fin = vous tous : Teererai = écoutez."
      },
      {
        "id": "sn-k3b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Nyararai\" mean?",
        "questionFr": "Que veut dire « Nyararai » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Well done, all",
          "Stand up (all of you)",
          "Listen (all of you)",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Bravo à tous",
          "Levez-vous",
          "Écoutez",
          "Taisez-vous"
        ],
        "explain": "\"Nyararai\" = Be quiet (all of you).",
        "explainFr": "« Nyararai » = Taisez-vous."
      },
      {
        "id": "sn-k3b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Simukai\" mean?",
        "questionFr": "Que veut dire « Simukai » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Sit down (all of you)",
          "Well done (you)",
          "Listen (all of you)",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Asseyez-vous",
          "Bravo (toi)",
          "Écoutez",
          "Levez-vous"
        ],
        "explain": "\"Simukai\" = Stand up (all of you).",
        "explainFr": "« Simukai » = Levez-vous."
      },
      {
        "id": "sn-k3b2-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Simukai!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Simukai! »",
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
          "line": "Simukai!"
        }
      },
      {
        "id": "sn-k3b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Garai pasi\" mean?",
        "questionFr": "Que veut dire « Garai pasi » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Listen (all of you)",
          "Stand up (all of you)",
          "Well done (you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Écoutez",
          "Levez-vous",
          "Bravo (toi)",
          "Asseyez-vous"
        ],
        "explain": "\"Garai pasi\" = Sit down (all of you).",
        "explainFr": "« Garai pasi » = Asseyez-vous."
      },
      {
        "id": "sn-k3b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Maita zvakanaka\" mean?",
        "questionFr": "Que veut dire « Maita zvakanaka » ?",
        "correctAnswer": "Well done, all",
        "options": [
          "Well done, all",
          "Stand up (all of you)",
          "Be quiet (all of you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Bravo à tous",
        "optionsFr": [
          "Bravo à tous",
          "Levez-vous",
          "Taisez-vous",
          "Asseyez-vous"
        ],
        "explain": "\"Maita zvakanaka\" = you (all) did well.",
        "explainFr": "« Maita zvakanaka » = vous avez bien fait."
      },
      {
        "id": "sn-k3b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Waita zvakanaka\" mean?",
        "questionFr": "Que veut dire « Waita zvakanaka » ?",
        "correctAnswer": "Well done (you)",
        "options": [
          "Sit down (all of you)",
          "Well done, all",
          "Well done (you)",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Bravo (toi)",
        "optionsFr": [
          "Asseyez-vous",
          "Bravo à tous",
          "Bravo (toi)",
          "Taisez-vous"
        ],
        "explain": "\"Waita zvakanaka\" = Well done (you).",
        "explainFr": "« Waita zvakanaka » = Bravo (toi)."
      },
      {
        "id": "sn-k3b2-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Garai pasi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Garai pasi. »",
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
          "line": "Garai pasi.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "sn-k3b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Shona?",
        "questionFr": "Comment dit-on « Écoutez » en shona ?",
        "correctAnswer": "Teererai",
        "options": [
          "Maita zvakanaka",
          "Teererai",
          "Waita zvakanaka",
          "Garai pasi"
        ],
        "explain": "\"-ai\" at the end = all of you: Teererai = listen, everyone.",
        "explainFr": "« -ai » à la fin = vous tous : Teererai = écoutez."
      },
      {
        "id": "sn-k3b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Well done (you)\" in Shona?",
        "questionFr": "Comment dit-on « Bravo (toi) » en shona ?",
        "correctAnswer": "Waita zvakanaka",
        "options": [
          "Nyararai",
          "Waita zvakanaka",
          "Teererai",
          "Garai pasi"
        ],
        "explain": "\"Waita zvakanaka\" = Well done (you).",
        "explainFr": "« Waita zvakanaka » = Bravo (toi)."
      },
      {
        "id": "sn-k3b2-q12",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Shona",
        "questionFr": "Écris « Taisez-vous » en shona",
        "correctAnswer": "Nyararai",
        "explain": "\"Nyararai\" = Be quiet (all of you).",
        "explainFr": "« Nyararai » = Taisez-vous."
      },
      {
        "id": "sn-k3b2-q13",
        "type": "multiple-choice",
        "question": "You answer well. The teacher says \"Waita zvakanaka!\" What do you answer?",
        "questionFr": "Tu réponds bien. L'enseignant dit « Waita zvakanaka ! » Que réponds-tu ?",
        "correctAnswer": "Tatenda, mudzidzisi",
        "options": [
          "Tatenda, mudzidzisi",
          "Waita zvakanaka",
          "Kwete",
          "Ndine urombo"
        ],
        "talk": {
          "who": "elder",
          "line": "Waita zvakanaka!",
          "wave": true,
          "reply": "Tatenda, mudzidzisi!"
        }
      },
      {
        "id": "sn-k3b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Shona?",
        "questionFr": "Comment dit-on « Taisez-vous » en shona ?",
        "correctAnswer": "Nyararai",
        "options": [
          "Nyararai",
          "Garai pasi",
          "Waita zvakanaka",
          "Teererai"
        ],
        "explain": "\"Nyararai\" = Be quiet (all of you).",
        "explainFr": "« Nyararai » = Taisez-vous."
      },
      {
        "id": "sn-k3b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Shona?",
        "questionFr": "Comment dit-on « Levez-vous » en shona ?",
        "correctAnswer": "Simukai",
        "options": [
          "Teererai",
          "Maita zvakanaka",
          "Simukai",
          "Garai pasi"
        ],
        "explain": "\"Simukai\" = Stand up (all of you).",
        "explainFr": "« Simukai » = Levez-vous."
      },
      {
        "id": "sn-k3b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Well done, all\" in Shona?",
        "questionFr": "Comment dit-on « Bravo à tous » en shona ?",
        "correctAnswer": "Maita zvakanaka",
        "options": [
          "Maita zvakanaka",
          "Waita zvakanaka",
          "Teererai",
          "Simukai"
        ],
        "explain": "\"Maita zvakanaka\" = you (all) did well.",
        "explainFr": "« Maita zvakanaka » = vous avez bien fait."
      },
      {
        "id": "sn-k3b2-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Teererai! Ratidza bhodhi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Teererai! Ratidza bhodhi. »",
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
          "line": "Teererai! Ratidza bhodhi."
        }
      },
      {
        "id": "sn-k3b2-q18",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Shona",
        "questionFr": "Écris « Écoutez » en shona",
        "correctAnswer": "Teererai",
        "explain": "\"-ai\" at the end = all of you: Teererai = listen, everyone.",
        "explainFr": "« -ai » à la fin = vous tous : Teererai = écoutez."
      },
      {
        "id": "sn-k3b2-q19",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Shona",
        "questionFr": "Écris « Levez-vous » en shona",
        "correctAnswer": "Simukai",
        "explain": "\"Simukai\" = Stand up (all of you).",
        "explainFr": "« Simukai » = Levez-vous."
      },
      {
        "id": "sn-k3b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Shona?",
        "questionFr": "Comment dit-on « Asseyez-vous » en shona ?",
        "correctAnswer": "Garai pasi",
        "options": [
          "Garai pasi",
          "Nyararai",
          "Simukai",
          "Teererai"
        ],
        "explain": "\"Garai pasi\" = Sit down (all of you).",
        "explainFr": "« Garai pasi » = Asseyez-vous."
      }
    ]
  },
  {
    "id": "sn-k3b-3",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Handizivi: when you do not know",
    "titleFr": "Handizivi : quand tu ne sais pas",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Handizivi\" mean?",
        "questionFr": "Que veut dire « Handizivi » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I don't know",
          "Slowly",
          "I know",
          "I do not understand"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Je ne sais pas",
          "Doucement",
          "Je sais",
          "Je ne comprends pas"
        ],
        "explain": "\"Ndinoziva\" = I know; \"handizivi\" = I do not know (ha- at the start).",
        "explainFr": "« Ndinoziva » = je sais ; « handizivi » = je ne sais pas (ha- au début)."
      },
      {
        "id": "sn-k3b3-q2",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "Handizivi",
        "options": [
          "Handizivi",
          "Ndinoziva",
          "Waita zvakanaka",
          "Tatenda"
        ]
      },
      {
        "id": "sn-k3b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ndinoziva\" mean?",
        "questionFr": "Que veut dire « Ndinoziva » ?",
        "correctAnswer": "I know",
        "options": [
          "I have a question",
          "Say it again",
          "I know",
          "Slowly"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "J'ai une question",
          "Répète",
          "Je sais",
          "Doucement"
        ],
        "explain": "\"Ndinoziva\" = I know.",
        "explainFr": "« Ndinoziva » = Je sais."
      },
      {
        "id": "sn-k3b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Handinzwisisi\" mean?",
        "questionFr": "Que veut dire « Handinzwisisi » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "I don't know",
          "Slowly",
          "I do not understand",
          "Say it again"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne sais pas",
          "Doucement",
          "Je ne comprends pas",
          "Répète"
        ],
        "explain": "\"Handinzwisisi\" = I do not understand.",
        "explainFr": "« Handinzwisisi » = Je ne comprends pas."
      },
      {
        "id": "sn-k3b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Ndine mubvunzo\" mean?",
        "questionFr": "Que veut dire « Ndine mubvunzo » ?",
        "correctAnswer": "I have a question",
        "options": [
          "I don't know",
          "I know",
          "I have a question",
          "I do not understand"
        ],
        "correctAnswerFr": "J'ai une question",
        "optionsFr": [
          "Je ne sais pas",
          "Je sais",
          "J'ai une question",
          "Je ne comprends pas"
        ],
        "explain": "\"Mubvunzo\" = a question.",
        "explainFr": "« Mubvunzo » = une question."
      },
      {
        "id": "sn-k3b3-q6",
        "type": "multiple-choice",
        "question": "You put up your hand to ask something. What do you say?",
        "questionFr": "Tu lèves la main pour demander quelque chose. Que dis-tu ?",
        "correctAnswer": "Mudzidzisi, ndine mubvunzo",
        "options": [
          "Mudzidzisi, ndine mubvunzo",
          "Mudzidzisi, fambai zvakanaka",
          "Mudzidzisi, chisarai zvakanaka",
          "Mudzidzisi, tora"
        ]
      },
      {
        "id": "sn-k3b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Dzokorora\" mean?",
        "questionFr": "Que veut dire « Dzokorora » ?",
        "correctAnswer": "Say it again",
        "options": [
          "I don't know",
          "I have a question",
          "I do not understand",
          "Say it again"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Je ne sais pas",
          "J'ai une question",
          "Je ne comprends pas",
          "Répète"
        ],
        "explain": "\"Dzokorora\" = Say it again.",
        "explainFr": "« Dzokorora » = Répète."
      },
      {
        "id": "sn-k3b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Zvishoma nezvishoma\" mean?",
        "questionFr": "Que veut dire « Zvishoma nezvishoma » ?",
        "correctAnswer": "Slowly",
        "options": [
          "I have a question",
          "Slowly",
          "I know",
          "Say it again"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "J'ai une question",
          "Doucement",
          "Je sais",
          "Répète"
        ],
        "explain": "\"Zvishoma nezvishoma\" = little by little: slowly.",
        "explainFr": "« Zvishoma nezvishoma » = petit à petit : doucement."
      },
      {
        "id": "sn-k3b3-q9",
        "type": "type-answer",
        "question": "Type \"I don't know\" in Shona",
        "questionFr": "Écris « Je ne sais pas » en shona",
        "correctAnswer": "Handizivi",
        "explain": "\"Ndinoziva\" = I know; \"handizivi\" = I do not know (ha- at the start).",
        "explainFr": "« Ndinoziva » = je sais ; « handizivi » = je ne sais pas (ha- au début)."
      },
      {
        "id": "sn-k3b3-q10",
        "type": "multiple-choice",
        "question": "The teacher speaks too fast. What do you say?",
        "questionFr": "L'enseignant parle trop vite. Que dis-tu ?",
        "correctAnswer": "Ndapota, dzokorora zvishoma nezvishoma",
        "options": [
          "Ndapota, dzokorora zvishoma nezvishoma",
          "Handizivi",
          "Waita zvakanaka",
          "Nyararai"
        ]
      },
      {
        "id": "sn-k3b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Shona?",
        "questionFr": "Comment dit-on « J'ai une question » en shona ?",
        "correctAnswer": "Ndine mubvunzo",
        "options": [
          "Handinzwisisi",
          "Handizivi",
          "Ndinoziva",
          "Ndine mubvunzo"
        ],
        "explain": "\"Mubvunzo\" = a question.",
        "explainFr": "« Mubvunzo » = une question."
      },
      {
        "id": "sn-k3b3-q12",
        "type": "type-answer",
        "question": "Type \"I do not understand\" in Shona",
        "questionFr": "Écris « Je ne comprends pas » en shona",
        "correctAnswer": "Handinzwisisi",
        "explain": "\"Handinzwisisi\" = I do not understand.",
        "explainFr": "« Handinzwisisi » = Je ne comprends pas."
      },
      {
        "id": "sn-k3b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Shona?",
        "questionFr": "Comment dit-on « Je sais » en shona ?",
        "correctAnswer": "Ndinoziva",
        "options": [
          "Ndinoziva",
          "Handinzwisisi",
          "Zvishoma nezvishoma",
          "Handizivi"
        ],
        "explain": "\"Ndinoziva\" = I know.",
        "explainFr": "« Ndinoziva » = Je sais."
      },
      {
        "id": "sn-k3b3-q14",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "Handinzwisisi"
      },
      {
        "id": "sn-k3b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Shona?",
        "questionFr": "Comment dit-on « Doucement » en shona ?",
        "correctAnswer": "Zvishoma nezvishoma",
        "options": [
          "Ndine mubvunzo",
          "Handinzwisisi",
          "Dzokorora",
          "Zvishoma nezvishoma"
        ],
        "explain": "\"Zvishoma nezvishoma\" = little by little: slowly.",
        "explainFr": "« Zvishoma nezvishoma » = petit à petit : doucement."
      },
      {
        "id": "sn-k3b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Shona?",
        "questionFr": "Comment dit-on « Répète » en shona ?",
        "correctAnswer": "Dzokorora",
        "options": [
          "Handinzwisisi",
          "Dzokorora",
          "Handizivi",
          "Ndinoziva"
        ],
        "explain": "\"Dzokorora\" = Say it again.",
        "explainFr": "« Dzokorora » = Répète."
      },
      {
        "id": "sn-k3b3-q17",
        "type": "type-answer",
        "question": "Type \"I know\" in Shona",
        "questionFr": "Écris « Je sais » en shona",
        "correctAnswer": "Ndinoziva",
        "explain": "\"Ndinoziva\" = I know.",
        "explainFr": "« Ndinoziva » = Je sais."
      },
      {
        "id": "sn-k3b3-q18",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "Ndinoziva",
        "options": [
          "Ndinoziva",
          "Handizivi",
          "Handinzwisisi",
          "Dzokorora"
        ]
      },
      {
        "id": "sn-k3b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Shona?",
        "questionFr": "Comment dit-on « Je ne sais pas » en shona ?",
        "correctAnswer": "Handizivi",
        "options": [
          "Dzokorora",
          "Ndine mubvunzo",
          "Handinzwisisi",
          "Handizivi"
        ],
        "explain": "\"Ndinoziva\" = I know; \"handizivi\" = I do not know (ha- at the start).",
        "explainFr": "« Ndinoziva » = je sais ; « handizivi » = je ne sais pas (ha- au début)."
      },
      {
        "id": "sn-k3b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Shona?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en shona ?",
        "correctAnswer": "Handinzwisisi",
        "options": [
          "Handizivi",
          "Dzokorora",
          "Ndinoziva",
          "Handinzwisisi"
        ],
        "explain": "\"Handinzwisisi\" = I do not understand.",
        "explainFr": "« Handinzwisisi » = Je ne comprends pas."
      }
    ]
  },
  {
    "id": "sn-k3b-4",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Une penzura here? School things",
    "titleFr": "Une penzura here ? Les affaires d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3b4-q1",
        "type": "multiple-choice",
        "question": "Tinashe: \"Une penzura here?\" What does he ask?",
        "questionFr": "Tinashe : « Une penzura here ? » Que demande-t-il ?",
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
          "line": "Une penzura here?",
          "reply": "Hongu, ndinayo!"
        }
      },
      {
        "id": "sn-k3b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Une penzura here?\" mean?",
        "questionFr": "Que veut dire « Une penzura here? » ?",
        "correctAnswer": "Do you have a pencil?",
        "options": [
          "Do you have a pencil?",
          "I have it",
          "Lend me",
          "I don't have it"
        ],
        "correctAnswerFr": "As-tu un crayon ?",
        "optionsFr": [
          "As-tu un crayon ?",
          "Je l'ai",
          "Prête-moi",
          "Je ne l'ai pas"
        ],
        "explain": "\"Une\" = you have; \"here?\" at the end makes a yes / no question.",
        "explainFr": "« Une » = tu as ; « here ? » à la fin fait une question oui / non."
      },
      {
        "id": "sn-k3b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Ndinayo\" mean?",
        "questionFr": "Que veut dire « Ndinayo » ?",
        "correctAnswer": "I have it",
        "options": [
          "I don't have it",
          "I have it",
          "Table, desk",
          "Lend me"
        ],
        "correctAnswerFr": "Je l'ai",
        "optionsFr": [
          "Je ne l'ai pas",
          "Je l'ai",
          "Table, bureau",
          "Prête-moi"
        ],
        "explain": "\"Ndinayo\" = I have it.",
        "explainFr": "« Ndinayo » = Je l'ai."
      },
      {
        "id": "sn-k3b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Handinayo\" mean?",
        "questionFr": "Que veut dire « Handinayo » ?",
        "correctAnswer": "I don't have it",
        "options": [
          "I have it",
          "Table, desk",
          "I don't have it",
          "Lend me"
        ],
        "correctAnswerFr": "Je ne l'ai pas",
        "optionsFr": [
          "Je l'ai",
          "Table, bureau",
          "Je ne l'ai pas",
          "Prête-moi"
        ],
        "explain": "\"Handinayo\" = I don't have it.",
        "explainFr": "« Handinayo » = Je ne l'ai pas."
      },
      {
        "id": "sn-k3b4-q5",
        "type": "multiple-choice",
        "question": "You have no pencil. What do you answer?",
        "questionFr": "Tu n'as pas de crayon. Que réponds-tu ?",
        "correctAnswer": "Kwete, handinayo",
        "options": [
          "Kwete, handinayo",
          "Hongu, ndinayo",
          "Ndinoziva",
          "Waita zvakanaka"
        ]
      },
      {
        "id": "sn-k3b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Ndikweretewo\" mean?",
        "questionFr": "Que veut dire « Ndikweretewo » ?",
        "correctAnswer": "Lend me",
        "options": [
          "Do you have a pencil?",
          "I have it",
          "Lend me",
          "I don't have it"
        ],
        "correctAnswerFr": "Prête-moi",
        "optionsFr": [
          "As-tu un crayon ?",
          "Je l'ai",
          "Prête-moi",
          "Je ne l'ai pas"
        ],
        "explain": "\"Ndikweretewo\" = Lend me.",
        "explainFr": "« Ndikweretewo » = Prête-moi."
      },
      {
        "id": "sn-k3b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Tafura\" mean?",
        "questionFr": "Que veut dire « Tafura » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "I don't have it",
          "I have it",
          "Break time",
          "Table, desk"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Je ne l'ai pas",
          "Je l'ai",
          "La récréation",
          "Table, bureau"
        ],
        "explain": "\"Tafura\" = Table, desk.",
        "explainFr": "« Tafura » = Table, bureau."
      },
      {
        "id": "sn-k3b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Nguva yekuzorora\" mean?",
        "questionFr": "Que veut dire « Nguva yekuzorora » ?",
        "correctAnswer": "Break time",
        "options": [
          "Break time",
          "Table, desk",
          "Lend me",
          "Do you have a pencil?"
        ],
        "correctAnswerFr": "La récréation",
        "optionsFr": [
          "La récréation",
          "Table, bureau",
          "Prête-moi",
          "As-tu un crayon ?"
        ],
        "explain": "\"Nguva\" = time, \"kuzorora\" = to rest.",
        "explainFr": "« Nguva » = temps, « kuzorora » = se reposer."
      },
      {
        "id": "sn-k3b4-q9",
        "type": "multiple-choice",
        "question": "Rufaro: \"Ndikweretewo penzura yako.\" What does she want?",
        "questionFr": "Rufaro : « Ndikweretewo penzura yako. » Que veut-elle ?",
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
        "id": "sn-k3b4-q10",
        "type": "type-answer",
        "question": "Type \"Do you have a pencil?\" in Shona",
        "questionFr": "Écris « As-tu un crayon ? » en shona",
        "correctAnswer": "Une penzura here",
        "explain": "\"Une\" = you have; \"here?\" at the end makes a yes / no question.",
        "explainFr": "« Une » = tu as ; « here ? » à la fin fait une question oui / non."
      },
      {
        "id": "sn-k3b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Do you have a pencil?\" in Shona?",
        "questionFr": "Comment dit-on « As-tu un crayon ? » en shona ?",
        "correctAnswer": "Une penzura here?",
        "options": [
          "Une penzura here?",
          "Tafura",
          "Ndinayo",
          "Handinayo"
        ],
        "explain": "\"Une\" = you have; \"here?\" at the end makes a yes / no question.",
        "explainFr": "« Une » = tu as ; « here ? » à la fin fait une question oui / non."
      },
      {
        "id": "sn-k3b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have it\" in Shona?",
        "questionFr": "Comment dit-on « Je ne l'ai pas » en shona ?",
        "correctAnswer": "Handinayo",
        "options": [
          "Handinayo",
          "Ndikweretewo",
          "Tafura",
          "Nguva yekuzorora"
        ],
        "explain": "\"Handinayo\" = I don't have it.",
        "explainFr": "« Handinayo » = Je ne l'ai pas."
      },
      {
        "id": "sn-k3b4-q13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nguva yekuzorora! Tora bhegi rako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nguva yekuzorora! Tora bhegi rako. »",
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
          "line": "Nguva yekuzorora! Tora bhegi rako."
        }
      },
      {
        "id": "sn-k3b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Break time\" in Shona?",
        "questionFr": "Comment dit-on « La récréation » en shona ?",
        "correctAnswer": "Nguva yekuzorora",
        "options": [
          "Une penzura here?",
          "Nguva yekuzorora",
          "Ndinayo",
          "Tafura"
        ],
        "explain": "\"Nguva\" = time, \"kuzorora\" = to rest.",
        "explainFr": "« Nguva » = temps, « kuzorora » = se reposer."
      },
      {
        "id": "sn-k3b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I have it\" in Shona?",
        "questionFr": "Comment dit-on « Je l'ai » en shona ?",
        "correctAnswer": "Ndinayo",
        "options": [
          "Nguva yekuzorora",
          "Ndikweretewo",
          "Ndinayo",
          "Tafura"
        ],
        "explain": "\"Ndinayo\" = I have it.",
        "explainFr": "« Ndinayo » = Je l'ai."
      },
      {
        "id": "sn-k3b4-q16",
        "type": "type-answer",
        "question": "Type \"I have it\" in Shona",
        "questionFr": "Écris « Je l'ai » en shona",
        "correctAnswer": "Ndinayo",
        "explain": "\"Ndinayo\" = I have it.",
        "explainFr": "« Ndinayo » = Je l'ai."
      },
      {
        "id": "sn-k3b4-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ndapota, pukuta bhodhi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Ndapota, pukuta bhodhi. »",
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
          "line": "Ndapota, pukuta bhodhi."
        }
      },
      {
        "id": "sn-k3b4-q18",
        "type": "type-answer",
        "question": "Type \"I don't have it\" in Shona",
        "questionFr": "Écris « Je ne l'ai pas » en shona",
        "correctAnswer": "Handinayo",
        "explain": "\"Handinayo\" = I don't have it.",
        "explainFr": "« Handinayo » = Je ne l'ai pas."
      },
      {
        "id": "sn-k3b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Shona?",
        "questionFr": "Comment dit-on « Table, bureau » en shona ?",
        "correctAnswer": "Tafura",
        "options": [
          "Tafura",
          "Nguva yekuzorora",
          "Ndinayo",
          "Handinayo"
        ],
        "explain": "\"Tafura\" = Table, desk.",
        "explainFr": "« Tafura » = Table, bureau."
      },
      {
        "id": "sn-k3b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Shona?",
        "questionFr": "Comment dit-on « Prête-moi » en shona ?",
        "correctAnswer": "Ndikweretewo",
        "options": [
          "Tafura",
          "Handinayo",
          "Ndinayo",
          "Ndikweretewo"
        ],
        "explain": "\"Ndikweretewo\" = Lend me.",
        "explainFr": "« Ndikweretewo » = Prête-moi."
      }
    ]
  },
  {
    "id": "sn-k3b-5",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the classroom chest",
    "titleFr": "Révision : le coffre de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3b5-q1",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Shona",
        "questionFr": "Écris « Écoutez » en shona",
        "correctAnswer": "Teererai",
        "explain": "\"-ai\" at the end = all of you: Teererai = listen, everyone.",
        "explainFr": "« -ai » à la fin = vous tous : Teererai = écoutez."
      },
      {
        "id": "sn-k3b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Kunyora\" mean?",
        "questionFr": "Que veut dire « Kunyora » ?",
        "correctAnswer": "To write",
        "options": [
          "To write",
          "Pencil",
          "To learn",
          "Letter"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Écrire",
          "Crayon",
          "Apprendre",
          "Lettre"
        ],
        "explain": "\"Kunyora\" = To write.",
        "explainFr": "« Kunyora » = Écrire."
      },
      {
        "id": "sn-k3b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Break time\" in Shona?",
        "questionFr": "Comment dit-on « La récréation » en shona ?",
        "correctAnswer": "Nguva yekuzorora",
        "options": [
          "Une penzura here?",
          "Nguva yekuzorora",
          "Ndinayo",
          "Tafura"
        ],
        "explain": "\"Nguva\" = time, \"kuzorora\" = to rest.",
        "explainFr": "« Nguva » = temps, « kuzorora » = se reposer."
      },
      {
        "id": "sn-k3b5-q4",
        "type": "multiple-choice",
        "question": "What does \"Garai pasi\" mean?",
        "questionFr": "Que veut dire « Garai pasi » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Listen (all of you)",
          "Stand up (all of you)",
          "Well done (you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Écoutez",
          "Levez-vous",
          "Bravo (toi)",
          "Asseyez-vous"
        ],
        "explain": "\"Garai pasi\" = Sit down (all of you).",
        "explainFr": "« Garai pasi » = Asseyez-vous."
      },
      {
        "id": "sn-k3b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Shona?",
        "questionFr": "Comment dit-on « Écoutez » en shona ?",
        "correctAnswer": "Teererai",
        "options": [
          "Maita zvakanaka",
          "Teererai",
          "Waita zvakanaka",
          "Garai pasi"
        ],
        "explain": "\"-ai\" at the end = all of you: Teererai = listen, everyone.",
        "explainFr": "« -ai » à la fin = vous tous : Teererai = écoutez."
      },
      {
        "id": "sn-k3b5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Shona?",
        "questionFr": "Comment dit-on « Je sais » en shona ?",
        "correctAnswer": "Ndinoziva",
        "options": [
          "Ndinoziva",
          "Handinzwisisi",
          "Zvishoma nezvishoma",
          "Handizivi"
        ],
        "explain": "\"Ndinoziva\" = I know.",
        "explainFr": "« Ndinoziva » = Je sais."
      },
      {
        "id": "sn-k3b5-q7",
        "type": "multiple-choice",
        "question": "What does \"Une penzura here?\" mean?",
        "questionFr": "Que veut dire « Une penzura here? » ?",
        "correctAnswer": "Do you have a pencil?",
        "options": [
          "Do you have a pencil?",
          "I have it",
          "Lend me",
          "I don't have it"
        ],
        "correctAnswerFr": "As-tu un crayon ?",
        "optionsFr": [
          "As-tu un crayon ?",
          "Je l'ai",
          "Prête-moi",
          "Je ne l'ai pas"
        ],
        "explain": "\"Une\" = you have; \"here?\" at the end makes a yes / no question.",
        "explainFr": "« Une » = tu as ; « here ? » à la fin fait une question oui / non."
      },
      {
        "id": "sn-k3b5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Shona?",
        "questionFr": "Comment dit-on « Crayon » en shona ?",
        "correctAnswer": "Penzura",
        "options": [
          "Penzura",
          "Kudzidza",
          "Tsamba",
          "Kunyora"
        ],
        "explain": "\"Penzura\" = Pencil.",
        "explainFr": "« Penzura » = Crayon."
      },
      {
        "id": "sn-k3b5-q9",
        "type": "multiple-choice",
        "question": "What does \"Penzura\" mean?",
        "questionFr": "Que veut dire « Penzura » ?",
        "correctAnswer": "Pencil",
        "options": [
          "To learn",
          "Lesson",
          "Letter",
          "Pencil"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Apprendre",
          "Leçon",
          "Lettre",
          "Crayon"
        ],
        "explain": "\"Penzura\" = Pencil.",
        "explainFr": "« Penzura » = Crayon."
      },
      {
        "id": "sn-k3b5-q10",
        "type": "multiple-choice",
        "question": "What does \"Ndine mubvunzo\" mean?",
        "questionFr": "Que veut dire « Ndine mubvunzo » ?",
        "correctAnswer": "I have a question",
        "options": [
          "I don't know",
          "I know",
          "I have a question",
          "I do not understand"
        ],
        "correctAnswerFr": "J'ai une question",
        "optionsFr": [
          "Je ne sais pas",
          "Je sais",
          "J'ai une question",
          "Je ne comprends pas"
        ],
        "explain": "\"Mubvunzo\" = a question.",
        "explainFr": "« Mubvunzo » = une question."
      },
      {
        "id": "sn-k3b5-q11",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Nyararai!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Nyararai ! » Que veut-il ?",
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
        "id": "sn-k3b5-q12",
        "type": "type-answer",
        "question": "Type \"I know\" in Shona",
        "questionFr": "Écris « Je sais » en shona",
        "correctAnswer": "Ndinoziva",
        "explain": "\"Ndinoziva\" = I know.",
        "explainFr": "« Ndinoziva » = Je sais."
      },
      {
        "id": "sn-k3b5-q13",
        "type": "type-answer",
        "question": "Type \"I do not understand\" in Shona",
        "questionFr": "Écris « Je ne comprends pas » en shona",
        "correctAnswer": "Handinzwisisi",
        "explain": "\"Handinzwisisi\" = I do not understand.",
        "explainFr": "« Handinzwisisi » = Je ne comprends pas."
      },
      {
        "id": "sn-k3b5-q14",
        "type": "type-answer",
        "question": "Type \"To learn\" in Shona",
        "questionFr": "Écris « Apprendre » en shona",
        "correctAnswer": "Kudzidza",
        "explain": "\"Kudzidza\" = To learn.",
        "explainFr": "« Kudzidza » = Apprendre."
      },
      {
        "id": "sn-k3b5-q15",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nguva yekuzorora! Tora bhegi rako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nguva yekuzorora! Tora bhegi rako. »",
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
          "line": "Nguva yekuzorora! Tora bhegi rako."
        }
      },
      {
        "id": "sn-k3b5-q16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nyora zita rako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nyora zita rako. »",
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
        "explain": "\"Nyora zita rako\" = write your name.",
        "explainFr": "« Nyora zita rako » = écris ton nom.",
        "act": {
          "scene": "school",
          "line": "Nyora zita rako.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "sn-k3b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Shona?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en shona ?",
        "correctAnswer": "Handinzwisisi",
        "options": [
          "Handizivi",
          "Dzokorora",
          "Ndinoziva",
          "Handinzwisisi"
        ],
        "explain": "\"Handinzwisisi\" = I do not understand.",
        "explainFr": "« Handinzwisisi » = Je ne comprends pas."
      },
      {
        "id": "sn-k3b5-q18",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Simukai!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Simukai! »",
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
          "line": "Simukai!"
        }
      },
      {
        "id": "sn-k3b5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Do you have a pencil?\" in Shona?",
        "questionFr": "Comment dit-on « As-tu un crayon ? » en shona ?",
        "correctAnswer": "Une penzura here?",
        "options": [
          "Une penzura here?",
          "Tafura",
          "Ndinayo",
          "Handinayo"
        ],
        "explain": "\"Une\" = you have; \"here?\" at the end makes a yes / no question.",
        "explainFr": "« Une » = tu as ; « here ? » à la fin fait une question oui / non."
      },
      {
        "id": "sn-k3b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Tafura\" mean?",
        "questionFr": "Que veut dire « Tafura » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "I don't have it",
          "I have it",
          "Break time",
          "Table, desk"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Je ne l'ai pas",
          "Je l'ai",
          "La récréation",
          "Table, bureau"
        ],
        "explain": "\"Tafura\" = Table, desk.",
        "explainFr": "« Tafura » = Table, bureau."
      }
    ]
  },
  {
    "id": "sn-k3b-6",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A school day",
    "titleFr": "Une journée d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3b6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Teererai! Simukai!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Teererai! Simukai! »",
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
          "line": "Teererai! Simukai!"
        }
      },
      {
        "id": "sn-k3b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Zvishoma nezvishoma\" mean?",
        "questionFr": "Que veut dire « Zvishoma nezvishoma » ?",
        "correctAnswer": "Slowly",
        "options": [
          "I have a question",
          "Slowly",
          "I know",
          "Say it again"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "J'ai une question",
          "Doucement",
          "Je sais",
          "Répète"
        ],
        "explain": "\"Zvishoma nezvishoma\" = little by little: slowly.",
        "explainFr": "« Zvishoma nezvishoma » = petit à petit : doucement."
      },
      {
        "id": "sn-k3b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Shona?",
        "questionFr": "Comment dit-on « Levez-vous » en shona ?",
        "correctAnswer": "Simukai",
        "options": [
          "Teererai",
          "Maita zvakanaka",
          "Simukai",
          "Garai pasi"
        ],
        "explain": "\"Simukai\" = Stand up (all of you).",
        "explainFr": "« Simukai » = Levez-vous."
      },
      {
        "id": "sn-k3b6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Garai pasi, vhurai mabhuku.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Garai pasi, vhurai mabhuku. »",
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
          "line": "Garai pasi, vhurai mabhuku."
        }
      },
      {
        "id": "sn-k3b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Shona?",
        "questionFr": "Comment dit-on « Asseyez-vous » en shona ?",
        "correctAnswer": "Garai pasi",
        "options": [
          "Garai pasi",
          "Nyararai",
          "Simukai",
          "Teererai"
        ],
        "explain": "\"Garai pasi\" = Sit down (all of you).",
        "explainFr": "« Garai pasi » = Asseyez-vous."
      },
      {
        "id": "sn-k3b6-q6",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "Handinzwisisi"
      },
      {
        "id": "sn-k3b6-q7",
        "type": "multiple-choice",
        "question": "Rufaro has no pencil. What does she ask you?",
        "questionFr": "Rufaro n'a pas de crayon. Que te demande-t-elle ?",
        "correctAnswer": "Ndikweretewo penzura",
        "options": [
          "Ndikweretewo penzura",
          "Nyararai",
          "Waita zvakanaka",
          "Handizivi"
        ]
      },
      {
        "id": "sn-k3b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Nguva yekuzorora\" mean?",
        "questionFr": "Que veut dire « Nguva yekuzorora » ?",
        "correctAnswer": "Break time",
        "options": [
          "Break time",
          "Table, desk",
          "Lend me",
          "Do you have a pencil?"
        ],
        "correctAnswerFr": "La récréation",
        "optionsFr": [
          "La récréation",
          "Table, bureau",
          "Prête-moi",
          "As-tu un crayon ?"
        ],
        "explain": "\"Nguva\" = time, \"kuzorora\" = to rest.",
        "explainFr": "« Nguva » = temps, « kuzorora » = se reposer."
      },
      {
        "id": "sn-k3b6-q9",
        "type": "multiple-choice",
        "question": "What does \"Handizivi\" mean?",
        "questionFr": "Que veut dire « Handizivi » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I don't know",
          "Slowly",
          "I know",
          "I do not understand"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Je ne sais pas",
          "Doucement",
          "Je sais",
          "Je ne comprends pas"
        ],
        "explain": "\"Ndinoziva\" = I know; \"handizivi\" = I do not know (ha- at the start).",
        "explainFr": "« Ndinoziva » = je sais ; « handizivi » = je ne sais pas (ha- au début)."
      },
      {
        "id": "sn-k3b6-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nyora zita rako pabhodhi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nyora zita rako pabhodhi. »",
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
          "line": "Nyora zita rako pabhodhi.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "sn-k3b6-q11",
        "type": "type-answer",
        "question": "Type \"To write\" in Shona",
        "questionFr": "Écris « Écrire » en shona",
        "correctAnswer": "Kunyora",
        "explain": "\"Kunyora\" = To write.",
        "explainFr": "« Kunyora » = Écrire."
      },
      {
        "id": "sn-k3b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Shona?",
        "questionFr": "Comment dit-on « Je sais » en shona ?",
        "correctAnswer": "Ndinoziva",
        "options": [
          "Ndinoziva",
          "Handinzwisisi",
          "Zvishoma nezvishoma",
          "Handizivi"
        ],
        "explain": "\"Ndinoziva\" = I know.",
        "explainFr": "« Ndinoziva » = Je sais."
      },
      {
        "id": "sn-k3b6-q13",
        "type": "multiple-choice",
        "question": "The teacher: \"Waita zvakanaka!\" You answer:",
        "questionFr": "L'enseignant : « Waita zvakanaka ! » Tu réponds :",
        "correctAnswer": "Tatenda",
        "options": [
          "Tatenda",
          "Waita zvakanaka",
          "Ndine urombo",
          "Kwete"
        ]
      },
      {
        "id": "sn-k3b6-q14",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "Handizivi",
        "options": [
          "Handizivi",
          "Ndinoziva",
          "Waita zvakanaka",
          "Tatenda"
        ]
      },
      {
        "id": "sn-k3b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Handinayo\" mean?",
        "questionFr": "Que veut dire « Handinayo » ?",
        "correctAnswer": "I don't have it",
        "options": [
          "I have it",
          "Table, desk",
          "I don't have it",
          "Lend me"
        ],
        "correctAnswerFr": "Je ne l'ai pas",
        "optionsFr": [
          "Je l'ai",
          "Table, bureau",
          "Je ne l'ai pas",
          "Prête-moi"
        ],
        "explain": "\"Handinayo\" = I don't have it.",
        "explainFr": "« Handinayo » = Je ne l'ai pas."
      },
      {
        "id": "sn-k3b6-q16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nguva yekuzorora! Tora bhegi rako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nguva yekuzorora! Tora bhegi rako. »",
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
          "line": "Nguva yekuzorora! Tora bhegi rako."
        }
      },
      {
        "id": "sn-k3b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Shona?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en shona ?",
        "correctAnswer": "Handinzwisisi",
        "options": [
          "Handizivi",
          "Dzokorora",
          "Ndinoziva",
          "Handinzwisisi"
        ],
        "explain": "\"Handinzwisisi\" = I do not understand.",
        "explainFr": "« Handinzwisisi » = Je ne comprends pas."
      },
      {
        "id": "sn-k3b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have it\" in Shona?",
        "questionFr": "Comment dit-on « Je ne l'ai pas » en shona ?",
        "correctAnswer": "Handinayo",
        "options": [
          "Handinayo",
          "Ndikweretewo",
          "Tafura",
          "Nguva yekuzorora"
        ],
        "explain": "\"Handinayo\" = I don't have it.",
        "explainFr": "« Handinayo » = Je ne l'ai pas."
      },
      {
        "id": "sn-k3b6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Shona?",
        "questionFr": "Comment dit-on « Table, bureau » en shona ?",
        "correctAnswer": "Tafura",
        "options": [
          "Tafura",
          "Nguva yekuzorora",
          "Ndinayo",
          "Handinayo"
        ],
        "explain": "\"Tafura\" = Table, desk.",
        "explainFr": "« Tafura » = Table, bureau."
      },
      {
        "id": "sn-k3b6-q20",
        "type": "type-answer",
        "question": "Type \"I know\" in Shona",
        "questionFr": "Écris « Je sais » en shona",
        "correctAnswer": "Ndinoziva",
        "explain": "\"Ndinoziva\" = I know.",
        "explainFr": "« Ndinoziva » = Je sais."
      }
    ]
  },
  {
    "id": "sn-k3b-7",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The classroom test",
    "titleFr": "L'épreuve de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3b7-q1",
        "type": "multiple-choice",
        "question": "The classroom test. The teacher asks a word you do not know. Best answer?",
        "questionFr": "L'épreuve de la classe. L'enseignant demande un mot que tu ne connais pas. Meilleure réponse ?",
        "correctAnswer": "Handizivi, ndapota dzokorora",
        "options": [
          "Handizivi, ndapota dzokorora",
          "Waita zvakanaka",
          "Nyararai",
          "Fambai zvakanaka"
        ],
        "talk": {
          "who": "elder",
          "line": "Muti chii?"
        }
      },
      {
        "id": "sn-k3b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Dzokorora\" mean?",
        "questionFr": "Que veut dire « Dzokorora » ?",
        "correctAnswer": "Say it again",
        "options": [
          "I don't know",
          "I have a question",
          "I do not understand",
          "Say it again"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Je ne sais pas",
          "J'ai une question",
          "Je ne comprends pas",
          "Répète"
        ],
        "explain": "\"Dzokorora\" = Say it again.",
        "explainFr": "« Dzokorora » = Répète."
      },
      {
        "id": "sn-k3b7-m2",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Nguva yekuzorora! Tora bhegi rako.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Nguva yekuzorora! Tora bhegi rako. »",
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
          "line": "Nguva yekuzorora! Tora bhegi rako."
        }
      },
      {
        "id": "sn-k3b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Garai pasi\" mean?",
        "questionFr": "Que veut dire « Garai pasi » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Listen (all of you)",
          "Stand up (all of you)",
          "Well done (you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Écoutez",
          "Levez-vous",
          "Bravo (toi)",
          "Asseyez-vous"
        ],
        "explain": "\"Garai pasi\" = Sit down (all of you).",
        "explainFr": "« Garai pasi » = Asseyez-vous."
      },
      {
        "id": "sn-k3b7-m4",
        "type": "multiple-choice",
        "question": "What does \"Tafura\" mean?",
        "questionFr": "Que veut dire « Tafura » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "I don't have it",
          "I have it",
          "Break time",
          "Table, desk"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Je ne l'ai pas",
          "Je l'ai",
          "La récréation",
          "Table, bureau"
        ],
        "explain": "\"Tafura\" = Table, desk.",
        "explainFr": "« Tafura » = Table, bureau."
      },
      {
        "id": "sn-k3b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Chidzidzo\" mean?",
        "questionFr": "Que veut dire « Chidzidzo » ?",
        "correctAnswer": "Lesson",
        "options": [
          "Lesson",
          "To read, to count",
          "Pencil",
          "To write"
        ],
        "correctAnswerFr": "Leçon",
        "optionsFr": [
          "Leçon",
          "Lire, compter",
          "Crayon",
          "Écrire"
        ],
        "explain": "\"Chidzidzo\" = Lesson.",
        "explainFr": "« Chidzidzo » = Leçon."
      },
      {
        "id": "sn-k3b7-m6",
        "type": "multiple-choice",
        "question": "What does \"Zvishoma nezvishoma\" mean?",
        "questionFr": "Que veut dire « Zvishoma nezvishoma » ?",
        "correctAnswer": "Slowly",
        "options": [
          "I have a question",
          "Slowly",
          "I know",
          "Say it again"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "J'ai une question",
          "Doucement",
          "Je sais",
          "Répète"
        ],
        "explain": "\"Zvishoma nezvishoma\" = little by little: slowly.",
        "explainFr": "« Zvishoma nezvishoma » = petit à petit : doucement."
      },
      {
        "id": "sn-k3b7-m7",
        "type": "multiple-choice",
        "question": "What does \"Handinzwisisi\" mean?",
        "questionFr": "Que veut dire « Handinzwisisi » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "I don't know",
          "Slowly",
          "I do not understand",
          "Say it again"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne sais pas",
          "Doucement",
          "Je ne comprends pas",
          "Répète"
        ],
        "explain": "\"Handinzwisisi\" = I do not understand.",
        "explainFr": "« Handinzwisisi » = Je ne comprends pas."
      },
      {
        "id": "sn-k3b7-m8",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Nyararai!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Nyararai ! » Que veut-il ?",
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
        "id": "sn-k3b7-m9",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Shona",
        "questionFr": "Écris « Écoutez » en shona",
        "correctAnswer": "Teererai",
        "explain": "\"-ai\" at the end = all of you: Teererai = listen, everyone.",
        "explainFr": "« -ai » à la fin = vous tous : Teererai = écoutez."
      },
      {
        "id": "sn-k3b7-m10",
        "type": "type-answer",
        "question": "Type \"I don't know\" in Shona",
        "questionFr": "Écris « Je ne sais pas » en shona",
        "correctAnswer": "Handizivi",
        "explain": "\"Ndinoziva\" = I know; \"handizivi\" = I do not know (ha- at the start).",
        "explainFr": "« Ndinoziva » = je sais ; « handizivi » = je ne sais pas (ha- au début)."
      },
      {
        "id": "sn-k3b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Letter\" in Shona?",
        "questionFr": "Comment dit-on « Lettre » en shona ?",
        "correctAnswer": "Tsamba",
        "options": [
          "Tsamba",
          "Kuverenga",
          "Kudzidza",
          "Chidzidzo"
        ],
        "explain": "\"Tsamba\" = Letter.",
        "explainFr": "« Tsamba » = Lettre."
      },
      {
        "id": "sn-k3b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Break time\" in Shona?",
        "questionFr": "Comment dit-on « La récréation » en shona ?",
        "correctAnswer": "Nguva yekuzorora",
        "options": [
          "Une penzura here?",
          "Nguva yekuzorora",
          "Ndinayo",
          "Tafura"
        ],
        "explain": "\"Nguva\" = time, \"kuzorora\" = to rest.",
        "explainFr": "« Nguva » = temps, « kuzorora » = se reposer."
      },
      {
        "id": "sn-k3b7-m13",
        "type": "type-answer",
        "question": "Type \"To write\" in Shona",
        "questionFr": "Écris « Écrire » en shona",
        "correctAnswer": "Kunyora",
        "explain": "\"Kunyora\" = To write.",
        "explainFr": "« Kunyora » = Écrire."
      },
      {
        "id": "sn-k3b7-m14",
        "type": "type-answer",
        "question": "Type \"To read, to count\" in Shona",
        "questionFr": "Écris « Lire, compter » en shona",
        "correctAnswer": "Kuverenga",
        "explain": "\"Kuverenga\" = To read, to count.",
        "explainFr": "« Kuverenga » = Lire, compter."
      },
      {
        "id": "sn-k3b7-m15",
        "type": "type-answer",
        "question": "Type \"I don't have it\" in Shona",
        "questionFr": "Écris « Je ne l'ai pas » en shona",
        "correctAnswer": "Handinayo",
        "explain": "\"Handinayo\" = I don't have it.",
        "explainFr": "« Handinayo » = Je ne l'ai pas."
      },
      {
        "id": "sn-k3b7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Shona?",
        "questionFr": "Comment dit-on « Levez-vous » en shona ?",
        "correctAnswer": "Simukai",
        "options": [
          "Teererai",
          "Maita zvakanaka",
          "Simukai",
          "Garai pasi"
        ],
        "explain": "\"Simukai\" = Stand up (all of you).",
        "explainFr": "« Simukai » = Levez-vous."
      },
      {
        "id": "sn-k3b7-m17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Garai pasi, vhurai mabhuku.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Garai pasi, vhurai mabhuku. »",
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
          "line": "Garai pasi, vhurai mabhuku."
        }
      },
      {
        "id": "sn-k3b7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have it\" in Shona?",
        "questionFr": "Comment dit-on « Je ne l'ai pas » en shona ?",
        "correctAnswer": "Handinayo",
        "options": [
          "Handinayo",
          "Ndikweretewo",
          "Tafura",
          "Nguva yekuzorora"
        ],
        "explain": "\"Handinayo\" = I don't have it.",
        "explainFr": "« Handinayo » = Je ne l'ai pas."
      },
      {
        "id": "sn-k3b7-q20",
        "type": "multiple-choice",
        "question": "The teacher smiles: \"Wadzidza zvakanaka!\" What does he say?",
        "questionFr": "L'enseignant sourit : « Wadzidza zvakanaka ! » Que dit-il ?",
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
          "line": "Wadzidza zvakanaka!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "sn-k3c-1",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Gumi nerimwe: numbers 8-15",
    "titleFr": "Gumi nerimwe : les nombres 8-15",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3c1-q1",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Shona?",
        "questionFr": "Comment se forme « onze » en shona ?",
        "correctAnswer": "Ten and one: gumi nerimwe",
        "options": [
          "Ten and one: gumi nerimwe",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix et un : gumi nerimwe",
        "optionsFr": [
          "Dix et un : gumi nerimwe",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "sn-k3c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Gumi nerimwe\" mean?",
        "questionFr": "Que veut dire « Gumi nerimwe » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Twelve",
          "Eight",
          "Eleven",
          "Fifteen"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Douze",
          "Huit",
          "Onze",
          "Quinze"
        ],
        "explain": "\"Gumi nerimwe\" = ten and one: eleven.",
        "explainFr": "« Gumi nerimwe » = dix et un : onze."
      },
      {
        "id": "sn-k3c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Gumi nembiri\" mean?",
        "questionFr": "Que veut dire « Gumi nembiri » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Eight",
          "Twelve",
          "Fourteen",
          "Thirteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Huit",
          "Douze",
          "Quatorze",
          "Treize"
        ],
        "explain": "\"Gumi nembiri\" = Twelve.",
        "explainFr": "« Gumi nembiri » = Douze."
      },
      {
        "id": "sn-k3c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Gumi nenhatu\" mean?",
        "questionFr": "Que veut dire « Gumi nenhatu » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Thirteen",
          "Eleven",
          "Fourteen",
          "Eight"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Treize",
          "Onze",
          "Quatorze",
          "Huit"
        ],
        "explain": "\"Gumi nenhatu\" = Thirteen.",
        "explainFr": "« Gumi nenhatu » = Treize."
      },
      {
        "id": "sn-k3c1-q5",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndipe mabhanana masere.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndipe mabhanana masere. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Masere\" = eight (sere).",
        "explainFr": "« Masere » = huit (sere).",
        "act": {
          "scene": "food",
          "line": "Ndipe mabhanana masere.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Gumi nemana\" mean?",
        "questionFr": "Que veut dire « Gumi nemana » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Twelve",
          "Thirteen",
          "Eleven",
          "Fourteen"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Douze",
          "Treize",
          "Onze",
          "Quatorze"
        ],
        "explain": "\"Gumi nemana\" = Fourteen.",
        "explainFr": "« Gumi nemana » = Quatorze."
      },
      {
        "id": "sn-k3c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Gumi neshanu\" mean?",
        "questionFr": "Que veut dire « Gumi neshanu » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Eleven",
          "Thirteen",
          "Eight",
          "Fifteen"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Onze",
          "Treize",
          "Huit",
          "Quinze"
        ],
        "explain": "\"Gumi neshanu\" = Fifteen.",
        "explainFr": "« Gumi neshanu » = Quinze."
      },
      {
        "id": "sn-k3c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Sere\" mean?",
        "questionFr": "Que veut dire « Sere » ?",
        "correctAnswer": "Eight",
        "options": [
          "Fourteen",
          "Fifteen",
          "Eight",
          "Thirteen"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Quatorze",
          "Quinze",
          "Huit",
          "Treize"
        ],
        "explain": "\"Sere\" = Eight.",
        "explainFr": "« Sere » = Huit."
      },
      {
        "id": "sn-k3c1-q9",
        "type": "multiple-choice",
        "question": "Sekuru Shumba asks: \"Mabhanana mapfumbamwe, ndapota.\" Give the right number.",
        "questionFr": "Sekuru Shumba demande : « Mabhanana mapfumbamwe, ndapota. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Mapfumbamwe\" = nine (pfumbamwe).",
        "explainFr": "« Mapfumbamwe » = neuf (pfumbamwe).",
        "act": {
          "scene": "food",
          "line": "Mabhanana mapfumbamwe, ndapota.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3c1-q10",
        "type": "type-answer",
        "question": "Type \"Thirteen\" in Shona",
        "questionFr": "Écris « Treize » en shona",
        "correctAnswer": "Gumi nenhatu",
        "explain": "\"Gumi nenhatu\" = Thirteen.",
        "explainFr": "« Gumi nenhatu » = Treize."
      },
      {
        "id": "sn-k3c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Shona?",
        "questionFr": "Comment dit-on « Douze » en shona ?",
        "correctAnswer": "Gumi nembiri",
        "options": [
          "Gumi nembiri",
          "Sere",
          "Gumi nenhatu",
          "Gumi nemana"
        ],
        "explain": "\"Gumi nembiri\" = Twelve.",
        "explainFr": "« Gumi nembiri » = Douze."
      },
      {
        "id": "sn-k3c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Shona?",
        "questionFr": "Comment dit-on « Quinze » en shona ?",
        "correctAnswer": "Gumi neshanu",
        "options": [
          "Gumi nenhatu",
          "Gumi nerimwe",
          "Gumi nemana",
          "Gumi neshanu"
        ],
        "explain": "\"Gumi neshanu\" = Fifteen.",
        "explainFr": "« Gumi neshanu » = Quinze."
      },
      {
        "id": "sn-k3c1-q13",
        "type": "multiple-choice",
        "question": "What is \"gumi nembiri\"?",
        "questionFr": "Que vaut « gumi nembiri » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "sn-k3c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Shona?",
        "questionFr": "Comment dit-on « Treize » en shona ?",
        "correctAnswer": "Gumi nenhatu",
        "options": [
          "Sere",
          "Gumi nembiri",
          "Gumi nenhatu",
          "Gumi neshanu"
        ],
        "explain": "\"Gumi nenhatu\" = Thirteen.",
        "explainFr": "« Gumi nenhatu » = Treize."
      },
      {
        "id": "sn-k3c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Shona?",
        "questionFr": "Comment dit-on « Onze » en shona ?",
        "correctAnswer": "Gumi nerimwe",
        "options": [
          "Gumi nemana",
          "Sere",
          "Gumi neshanu",
          "Gumi nerimwe"
        ],
        "explain": "\"Gumi nerimwe\" = ten and one: eleven.",
        "explainFr": "« Gumi nerimwe » = dix et un : onze."
      },
      {
        "id": "sn-k3c1-q16",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Shona",
        "questionFr": "Écris « Douze » en shona",
        "correctAnswer": "Gumi nembiri",
        "explain": "\"Gumi nembiri\" = Twelve.",
        "explainFr": "« Gumi nembiri » = Douze."
      },
      {
        "id": "sn-k3c1-q17",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndiunzire ndiro gumi.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndiunzire ndiro gumi. » Donne le bon nombre.",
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
          "line": "Ndiunzire ndiro gumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "sn-k3c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Shona?",
        "questionFr": "Comment dit-on « Huit » en shona ?",
        "correctAnswer": "Sere",
        "options": [
          "Sere",
          "Gumi neshanu",
          "Gumi nenhatu",
          "Gumi nemana"
        ],
        "explain": "\"Sere\" = Eight.",
        "explainFr": "« Sere » = Huit."
      },
      {
        "id": "sn-k3c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Shona?",
        "questionFr": "Comment dit-on « Quatorze » en shona ?",
        "correctAnswer": "Gumi nemana",
        "options": [
          "Sere",
          "Gumi nembiri",
          "Gumi nemana",
          "Gumi neshanu"
        ],
        "explain": "\"Gumi nemana\" = Fourteen.",
        "explainFr": "« Gumi nemana » = Quatorze."
      },
      {
        "id": "sn-k3c1-q20",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Shona",
        "questionFr": "Écris « Onze » en shona",
        "correctAnswer": "Gumi nerimwe",
        "explain": "\"Gumi nerimwe\" = ten and one: eleven.",
        "explainFr": "« Gumi nerimwe » = dix et un : onze."
      }
    ]
  },
  {
    "id": "sn-k3c-2",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Makumi maviri: numbers to twenty",
    "titleFr": "Makumi maviri : les nombres jusqu'à vingt",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3c2-q1",
        "type": "multiple-choice",
        "question": "What does \"Gumi nenhanhatu\" mean?",
        "questionFr": "Que veut dire « Gumi nenhanhatu » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Sixteen",
          "Eighteen",
          "Nineteen",
          "All of us"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Seize",
          "Dix-huit",
          "Dix-neuf",
          "Nous tous"
        ],
        "explain": "\"Gumi nenhanhatu\" = Sixteen.",
        "explainFr": "« Gumi nenhanhatu » = Seize."
      },
      {
        "id": "sn-k3c2-q2",
        "type": "multiple-choice",
        "question": "Which number is \"makumi maviri\"?",
        "questionFr": "Quel nombre est « makumi maviri » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "sn-k3c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Gumi nenomwe\" mean?",
        "questionFr": "Que veut dire « Gumi nenomwe » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "All of us",
          "Seventeen",
          "Nineteen",
          "Sixteen"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Nous tous",
          "Dix-sept",
          "Dix-neuf",
          "Seize"
        ],
        "explain": "\"Gumi nenomwe\" = Seventeen.",
        "explainFr": "« Gumi nenomwe » = Dix-sept."
      },
      {
        "id": "sn-k3c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Gumi nesere\" mean?",
        "questionFr": "Que veut dire « Gumi nesere » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Twenty",
          "All of us",
          "Eighteen",
          "Seventeen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Vingt",
          "Nous tous",
          "Dix-huit",
          "Dix-sept"
        ],
        "explain": "\"Gumi nesere\" = Eighteen.",
        "explainFr": "« Gumi nesere » = Dix-huit."
      },
      {
        "id": "sn-k3c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Gumi nepfumbamwe\" mean?",
        "questionFr": "Que veut dire « Gumi nepfumbamwe » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "All of us",
          "Nineteen",
          "Sixteen",
          "Twenty"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Nous tous",
          "Dix-neuf",
          "Seize",
          "Vingt"
        ],
        "explain": "\"Gumi nepfumbamwe\" = Nineteen.",
        "explainFr": "« Gumi nepfumbamwe » = Dix-neuf."
      },
      {
        "id": "sn-k3c2-q6",
        "type": "multiple-choice",
        "question": "Count on: gumi neshanu, gumi nenhanhatu, ...?",
        "questionFr": "Continue : gumi neshanu, gumi nenhanhatu, ... ?",
        "correctAnswer": "Gumi nenomwe",
        "options": [
          "Gumi nenomwe",
          "Gumi nemana",
          "Makumi maviri",
          "Gumi nerimwe"
        ]
      },
      {
        "id": "sn-k3c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Makumi maviri\" mean?",
        "questionFr": "Que veut dire « Makumi maviri » ?",
        "correctAnswer": "Twenty",
        "options": [
          "Twenty",
          "Eighteen",
          "Seventeen",
          "All of us"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Vingt",
          "Dix-huit",
          "Dix-sept",
          "Nous tous"
        ],
        "explain": "\"Makumi maviri\" = two tens: twenty.",
        "explainFr": "« Makumi maviri » = deux dizaines : vingt."
      },
      {
        "id": "sn-k3c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Tese\" mean?",
        "questionFr": "Que veut dire « Tese » ?",
        "correctAnswer": "All of us",
        "options": [
          "All of us",
          "Eighteen",
          "Nineteen",
          "Twenty"
        ],
        "correctAnswerFr": "Nous tous",
        "optionsFr": [
          "Nous tous",
          "Dix-huit",
          "Dix-neuf",
          "Vingt"
        ],
        "explain": "\"Tese\" = All of us.",
        "explainFr": "« Tese » = Nous tous."
      },
      {
        "id": "sn-k3c2-q9",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Shona",
        "questionFr": "Écris « Seize » en shona",
        "correctAnswer": "Gumi nenhanhatu",
        "explain": "\"Gumi nenhanhatu\" = Sixteen.",
        "explainFr": "« Gumi nenhanhatu » = Seize."
      },
      {
        "id": "sn-k3c2-q10",
        "type": "multiple-choice",
        "question": "Rufaro has 19 oranges. How does she say 19?",
        "questionFr": "Rufaro a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "Gumi nepfumbamwe",
        "options": [
          "Gumi nepfumbamwe",
          "Gumi nesere",
          "Pfumbamwe",
          "Makumi maviri"
        ]
      },
      {
        "id": "sn-k3c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Shona?",
        "questionFr": "Comment dit-on « Dix-neuf » en shona ?",
        "correctAnswer": "Gumi nepfumbamwe",
        "options": [
          "Gumi nenomwe",
          "Gumi nepfumbamwe",
          "Tese",
          "Gumi nenhanhatu"
        ],
        "explain": "\"Gumi nepfumbamwe\" = Nineteen.",
        "explainFr": "« Gumi nepfumbamwe » = Dix-neuf."
      },
      {
        "id": "sn-k3c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Shona?",
        "questionFr": "Comment dit-on « Vingt » en shona ?",
        "correctAnswer": "Makumi maviri",
        "options": [
          "Gumi nenhanhatu",
          "Tese",
          "Makumi maviri",
          "Gumi nesere"
        ],
        "explain": "\"Makumi maviri\" = two tens: twenty.",
        "explainFr": "« Makumi maviri » = deux dizaines : vingt."
      },
      {
        "id": "sn-k3c2-q13",
        "type": "type-answer",
        "question": "Type \"Eighteen\" in Shona",
        "questionFr": "Écris « Dix-huit » en shona",
        "correctAnswer": "Gumi nesere",
        "explain": "\"Gumi nesere\" = Eighteen.",
        "explainFr": "« Gumi nesere » = Dix-huit."
      },
      {
        "id": "sn-k3c2-q14",
        "type": "type-answer",
        "question": "Type \"twenty\" in Shona.",
        "questionFr": "Écris « vingt » en shona.",
        "correctAnswer": "Makumi maviri"
      },
      {
        "id": "sn-k3c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Shona?",
        "questionFr": "Comment dit-on « Dix-sept » en shona ?",
        "correctAnswer": "Gumi nenomwe",
        "options": [
          "Gumi nesere",
          "Tese",
          "Gumi nenhanhatu",
          "Gumi nenomwe"
        ],
        "explain": "\"Gumi nenomwe\" = Seventeen.",
        "explainFr": "« Gumi nenomwe » = Dix-sept."
      },
      {
        "id": "sn-k3c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"All of us\" in Shona?",
        "questionFr": "Comment dit-on « Nous tous » en shona ?",
        "correctAnswer": "Tese",
        "options": [
          "Gumi nenomwe",
          "Gumi nenhanhatu",
          "Makumi maviri",
          "Tese"
        ],
        "explain": "\"Tese\" = All of us.",
        "explainFr": "« Tese » = Nous tous."
      },
      {
        "id": "sn-k3c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Shona?",
        "questionFr": "Comment dit-on « Dix-huit » en shona ?",
        "correctAnswer": "Gumi nesere",
        "options": [
          "Gumi nenomwe",
          "Gumi nesere",
          "Gumi nepfumbamwe",
          "Tese"
        ],
        "explain": "\"Gumi nesere\" = Eighteen.",
        "explainFr": "« Gumi nesere » = Dix-huit."
      },
      {
        "id": "sn-k3c2-q18",
        "type": "multiple-choice",
        "question": "\"Tese tiri makumi maviri.\" How many are you?",
        "questionFr": "« Tese tiri makumi maviri. » Combien êtes-vous ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "10",
          "2"
        ],
        "explain": "\"Tese\" = all of us, \"tiri\" = we are.",
        "explainFr": "« Tese » = nous tous, « tiri » = nous sommes."
      },
      {
        "id": "sn-k3c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Shona?",
        "questionFr": "Comment dit-on « Seize » en shona ?",
        "correctAnswer": "Gumi nenhanhatu",
        "options": [
          "Makumi maviri",
          "Gumi nepfumbamwe",
          "Gumi nenhanhatu",
          "Gumi nenomwe"
        ],
        "explain": "\"Gumi nenhanhatu\" = Sixteen.",
        "explainFr": "« Gumi nenhanhatu » = Seize."
      },
      {
        "id": "sn-k3c2-q20",
        "type": "type-answer",
        "question": "Type \"Seventeen\" in Shona",
        "questionFr": "Écris « Dix-sept » en shona",
        "correctAnswer": "Gumi nenomwe",
        "explain": "\"Gumi nenomwe\" = Seventeen.",
        "explainFr": "« Gumi nenomwe » = Dix-sept."
      }
    ]
  },
  {
    "id": "sn-k3c-3",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Une makore mangani? How old are you?",
    "titleFr": "Une makore mangani ? Quel âge as-tu ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3c3-q1",
        "type": "multiple-choice",
        "question": "Tinashe: \"Une makore mangani?\" What does he ask?",
        "questionFr": "Tinashe : « Une makore mangani ? » Que demande-t-il ?",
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
          "line": "Une makore mangani?",
          "reply": "Ndine makore gumi nemaviri!"
        }
      },
      {
        "id": "sn-k3c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Une makore mangani?\" mean?",
        "questionFr": "Que veut dire « Une makore mangani? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "The younger one, small",
          "Older brother or sister",
          "Years",
          "How old are you?"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Le plus jeune, petit",
          "Grand frère, grande sœur",
          "Ans",
          "Quel âge as-tu ?"
        ],
        "explain": "\"Une makore mangani?\" = you have how many years?",
        "explainFr": "« Une makore mangani ? » = tu as combien d'années ?"
      },
      {
        "id": "sn-k3c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ndine makore\" mean?",
        "questionFr": "Que veut dire « Ndine makore » ?",
        "correctAnswer": "I am ... years old",
        "options": [
          "The younger one, small",
          "How old are you?",
          "Year",
          "I am ... years old"
        ],
        "correctAnswerFr": "J'ai ... ans",
        "optionsFr": [
          "Le plus jeune, petit",
          "Quel âge as-tu ?",
          "Année",
          "J'ai ... ans"
        ],
        "explain": "\"Ndine makore gumi\" = I am ten. With makore the number agrees: gumi nemaviri = 12.",
        "explainFr": "« Ndine makore gumi » = j'ai dix ans. Avec makore le nombre s'accorde : gumi nemaviri = 12."
      },
      {
        "id": "sn-k3c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Makore\" mean?",
        "questionFr": "Que veut dire « Makore » ?",
        "correctAnswer": "Years",
        "options": [
          "Older brother or sister",
          "Years",
          "I am ... years old",
          "Year"
        ],
        "correctAnswerFr": "Ans",
        "optionsFr": [
          "Grand frère, grande sœur",
          "Ans",
          "J'ai ... ans",
          "Année"
        ],
        "explain": "\"Makore\" = Years.",
        "explainFr": "« Makore » = Ans."
      },
      {
        "id": "sn-k3c3-q5",
        "type": "multiple-choice",
        "question": "Tinashe: \"Ndine makore gumi nemaviri.\" How old is he?",
        "questionFr": "Tinashe : « Ndine makore gumi nemaviri. » Quel âge a-t-il ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "sn-k3c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Gore\" mean?",
        "questionFr": "Que veut dire « Gore » ?",
        "correctAnswer": "Year",
        "options": [
          "Years",
          "How old are you?",
          "Year",
          "The younger one, small"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "Ans",
          "Quel âge as-tu ?",
          "Année",
          "Le plus jeune, petit"
        ],
        "explain": "\"Gore\" = Year.",
        "explainFr": "« Gore » = Année."
      },
      {
        "id": "sn-k3c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Mukoma\" mean?",
        "questionFr": "Que veut dire « Mukoma » ?",
        "correctAnswer": "Older brother or sister",
        "options": [
          "How old are you?",
          "Years",
          "The younger one, small",
          "Older brother or sister"
        ],
        "correctAnswerFr": "Grand frère, grande sœur",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Ans",
          "Le plus jeune, petit",
          "Grand frère, grande sœur"
        ],
        "explain": "\"Mukoma\" = Older brother or sister.",
        "explainFr": "« Mukoma » = Grand frère, grande sœur."
      },
      {
        "id": "sn-k3c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Mudiki\" mean?",
        "questionFr": "Que veut dire « Mudiki » ?",
        "correctAnswer": "The younger one, small",
        "options": [
          "I am ... years old",
          "The younger one, small",
          "Older brother or sister",
          "How old are you?"
        ],
        "correctAnswerFr": "Le plus jeune, petit",
        "optionsFr": [
          "J'ai ... ans",
          "Le plus jeune, petit",
          "Grand frère, grande sœur",
          "Quel âge as-tu ?"
        ],
        "explain": "\"Mudiki\" = The younger one, small.",
        "explainFr": "« Mudiki » = Le plus jeune, petit."
      },
      {
        "id": "sn-k3c3-q9",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "Ndine makore gumi"
      },
      {
        "id": "sn-k3c3-q10",
        "type": "type-answer",
        "question": "Type \"How old are you?\" in Shona",
        "questionFr": "Écris « Quel âge as-tu ? » en shona",
        "correctAnswer": "Une makore mangani",
        "explain": "\"Une makore mangani?\" = you have how many years?",
        "explainFr": "« Une makore mangani ? » = tu as combien d'années ?"
      },
      {
        "id": "sn-k3c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I am ... years old\" in Shona?",
        "questionFr": "Comment dit-on « J'ai ... ans » en shona ?",
        "correctAnswer": "Ndine makore",
        "options": [
          "Ndine makore",
          "Gore",
          "Makore",
          "Mukoma"
        ],
        "explain": "\"Ndine makore gumi\" = I am ten. With makore the number agrees: gumi nemaviri = 12.",
        "explainFr": "« Ndine makore gumi » = j'ai dix ans. Avec makore le nombre s'accorde : gumi nemaviri = 12."
      },
      {
        "id": "sn-k3c3-q12",
        "type": "type-answer",
        "question": "Type \"Years\" in Shona",
        "questionFr": "Écris « Ans » en shona",
        "correctAnswer": "Makore",
        "explain": "\"Makore\" = Years.",
        "explainFr": "« Makore » = Ans."
      },
      {
        "id": "sn-k3c3-q13",
        "type": "multiple-choice",
        "question": "Rufaro is 14, Tinashe 12. Who is the \"mukoma\"?",
        "questionFr": "Rufaro a 14 ans, Tinashe 12. Qui est le « mukoma » ?",
        "correctAnswer": "Rufaro",
        "options": [
          "Rufaro",
          "Tinashe",
          "Both",
          "Nobody"
        ],
        "correctAnswerFr": "Rufaro",
        "optionsFr": [
          "Rufaro",
          "Tinashe",
          "Les deux",
          "Personne"
        ],
        "explain": "\"Mukoma\" = the older one: Rufaro. Tinashe is the \"mudiki\", the younger one.",
        "explainFr": "« Mukoma » = l'aînée : Rufaro. Tinashe est le « mudiki », le plus jeune."
      },
      {
        "id": "sn-k3c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Years\" in Shona?",
        "questionFr": "Comment dit-on « Ans » en shona ?",
        "correctAnswer": "Makore",
        "options": [
          "Makore",
          "Une makore mangani?",
          "Mudiki",
          "Gore"
        ],
        "explain": "\"Makore\" = Years.",
        "explainFr": "« Makore » = Ans."
      },
      {
        "id": "sn-k3c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Shona?",
        "questionFr": "Comment dit-on « Année » en shona ?",
        "correctAnswer": "Gore",
        "options": [
          "Une makore mangani?",
          "Mudiki",
          "Gore",
          "Makore"
        ],
        "explain": "\"Gore\" = Year.",
        "explainFr": "« Gore » = Année."
      },
      {
        "id": "sn-k3c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Shona?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en shona ?",
        "correctAnswer": "Une makore mangani?",
        "options": [
          "Makore",
          "Une makore mangani?",
          "Gore",
          "Mukoma"
        ],
        "explain": "\"Une makore mangani?\" = you have how many years?",
        "explainFr": "« Une makore mangani ? » = tu as combien d'années ?"
      },
      {
        "id": "sn-k3c3-q17",
        "type": "multiple-choice",
        "question": "Sekuru: \"Ndine makore makumi manomwe.\" Is he young?",
        "questionFr": "Sekuru : « Ndine makore makumi manomwe. » Est-il jeune ?",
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
        "explain": "\"Makumi manomwe\" = seven tens: seventy.",
        "explainFr": "« Makumi manomwe » = sept dizaines : soixante-dix."
      },
      {
        "id": "sn-k3c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Older brother or sister\" in Shona?",
        "questionFr": "Comment dit-on « Grand frère, grande sœur » en shona ?",
        "correctAnswer": "Mukoma",
        "options": [
          "Gore",
          "Ndine makore",
          "Makore",
          "Mukoma"
        ],
        "explain": "\"Mukoma\" = Older brother or sister.",
        "explainFr": "« Mukoma » = Grand frère, grande sœur."
      },
      {
        "id": "sn-k3c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"The younger one, small\" in Shona?",
        "questionFr": "Comment dit-on « Le plus jeune, petit » en shona ?",
        "correctAnswer": "Mudiki",
        "options": [
          "Ndine makore",
          "Mudiki",
          "Une makore mangani?",
          "Mukoma"
        ],
        "explain": "\"Mudiki\" = The younger one, small.",
        "explainFr": "« Mudiki » = Le plus jeune, petit."
      },
      {
        "id": "sn-k3c3-q20",
        "type": "type-answer",
        "question": "Type \"I am ... years old\" in Shona",
        "questionFr": "Écris « J'ai ... ans » en shona",
        "correctAnswer": "Ndine makore",
        "explain": "\"Ndine makore gumi\" = I am ten. With makore the number agrees: gumi nemaviri = 12.",
        "explainFr": "« Ndine makore gumi » = j'ai dix ans. Avec makore le nombre s'accorde : gumi nemaviri = 12."
      }
    ]
  },
  {
    "id": "sn-k3c-4",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Makorokoto! Birthdays",
    "titleFr": "Makorokoto ! Les anniversaires",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3c4-q1",
        "type": "multiple-choice",
        "question": "Rufaro: \"Nhasi izuva rangu rekuzvarwa!\" What do you say?",
        "questionFr": "Rufaro : « Nhasi izuva rangu rekuzvarwa ! » Que dis-tu ?",
        "correctAnswer": "Makorokoto!",
        "options": [
          "Makorokoto!",
          "Fambai zvakanaka!",
          "Ndine urombo!",
          "Nyararai!"
        ],
        "talk": {
          "who": "ada",
          "line": "Nhasi izuva rangu rekuzvarwa!",
          "wave": true,
          "reply": "Tatenda!"
        }
      },
      {
        "id": "sn-k3c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Zuva rekuzvarwa\" mean?",
        "questionFr": "Que veut dire « Zuva rekuzvarwa » ?",
        "correctAnswer": "Birthday",
        "options": [
          "God bless you",
          "Today is my birthday",
          "Birthday",
          "Congratulations"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Que Dieu te bénisse",
          "Aujourd'hui c'est mon anniversaire",
          "Anniversaire",
          "Félicitations"
        ],
        "explain": "\"Zuva\" = day, \"rekuzvarwa\" = of being born.",
        "explainFr": "« Zuva » = jour, « rekuzvarwa » = de la naissance."
      },
      {
        "id": "sn-k3c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Makorokoto\" mean?",
        "questionFr": "Que veut dire « Makorokoto » ?",
        "correctAnswer": "Congratulations",
        "options": [
          "Birthday",
          "Congratulations",
          "God bless you",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Félicitations",
        "optionsFr": [
          "Anniversaire",
          "Félicitations",
          "Que Dieu te bénisse",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Makorokoto\" = congratulations: said at birthdays and for good news.",
        "explainFr": "« Makorokoto » = félicitations : aux anniversaires et pour les bonnes nouvelles."
      },
      {
        "id": "sn-k3c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Mwari vakuropafadze\" mean?",
        "questionFr": "Que veut dire « Mwari vakuropafadze » ?",
        "correctAnswer": "God bless you",
        "options": [
          "Birthday",
          "Gift",
          "Congratulations",
          "God bless you"
        ],
        "correctAnswerFr": "Que Dieu te bénisse",
        "optionsFr": [
          "Anniversaire",
          "Cadeau",
          "Félicitations",
          "Que Dieu te bénisse"
        ],
        "explain": "\"Mwari vakuropafadze\" = may God bless you.",
        "explainFr": "« Mwari vakuropafadze » = que Dieu te bénisse."
      },
      {
        "id": "sn-k3c4-q5",
        "type": "multiple-choice",
        "question": "You give Rufaro a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Rufaro. Comment ça se dit ?",
        "correctAnswer": "Chipo",
        "options": [
          "Chipo",
          "Rufaro",
          "Gore",
          "Makore"
        ]
      },
      {
        "id": "sn-k3c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Chipo\" mean?",
        "questionFr": "Que veut dire « Chipo » ?",
        "correctAnswer": "Gift",
        "options": [
          "Birthday",
          "Congratulations",
          "Gift",
          "Joy"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Anniversaire",
          "Félicitations",
          "Cadeau",
          "Joie"
        ],
        "explain": "\"Chipo\" = gift: it is also a name.",
        "explainFr": "« Chipo » = cadeau : c'est aussi un prénom."
      },
      {
        "id": "sn-k3c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Rufaro\" mean?",
        "questionFr": "Que veut dire « Rufaro » ?",
        "correctAnswer": "Joy",
        "options": [
          "Birthday",
          "Joy",
          "God bless you",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Anniversaire",
          "Joie",
          "Que Dieu te bénisse",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Rufaro\" = joy: it is also a name, like our Rufaro.",
        "explainFr": "« Rufaro » = la joie : c'est aussi un prénom, comme notre Rufaro."
      },
      {
        "id": "sn-k3c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Nhasi izuva rangu rekuzvarwa\" mean?",
        "questionFr": "Que veut dire « Nhasi izuva rangu rekuzvarwa » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "Today is my birthday",
          "Gift",
          "God bless you",
          "Joy"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau",
          "Que Dieu te bénisse",
          "Joie"
        ],
        "explain": "\"Nhasi izuva rangu rekuzvarwa\" = Today is my birthday.",
        "explainFr": "« Nhasi izuva rangu rekuzvarwa » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "sn-k3c4-q9",
        "type": "multiple-choice",
        "question": "Rufaro is 13 today. How does she say it?",
        "questionFr": "Rufaro a 13 ans aujourd'hui. Comment le dit-elle ?",
        "correctAnswer": "Ndine makore gumi nematatu",
        "options": [
          "Ndine makore gumi nematatu",
          "Ndine makore matatu",
          "Ndine makore makumi matatu",
          "Ndine makore gumi"
        ]
      },
      {
        "id": "sn-k3c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"God bless you\" in Shona?",
        "questionFr": "Comment dit-on « Que Dieu te bénisse » en shona ?",
        "correctAnswer": "Mwari vakuropafadze",
        "options": [
          "Mwari vakuropafadze",
          "Nhasi izuva rangu rekuzvarwa",
          "Zuva rekuzvarwa",
          "Makorokoto"
        ],
        "explain": "\"Mwari vakuropafadze\" = may God bless you.",
        "explainFr": "« Mwari vakuropafadze » = que Dieu te bénisse."
      },
      {
        "id": "sn-k3c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Joy\" in Shona?",
        "questionFr": "Comment dit-on « Joie » en shona ?",
        "correctAnswer": "Rufaro",
        "options": [
          "Makorokoto",
          "Rufaro",
          "Mwari vakuropafadze",
          "Chipo"
        ],
        "explain": "\"Rufaro\" = joy: it is also a name, like our Rufaro.",
        "explainFr": "« Rufaro » = la joie : c'est aussi un prénom, comme notre Rufaro."
      },
      {
        "id": "sn-k3c4-q12",
        "type": "type-answer",
        "question": "Type \"God bless you\" in Shona",
        "questionFr": "Écris « Que Dieu te bénisse » en shona",
        "correctAnswer": "Mwari vakuropafadze",
        "explain": "\"Mwari vakuropafadze\" = may God bless you.",
        "explainFr": "« Mwari vakuropafadze » = que Dieu te bénisse."
      },
      {
        "id": "sn-k3c4-q13",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Ndiunzire chikafu, tiri kupemberera!\"",
        "questionFr": "Fais ce que demande Rufaro : « Ndiunzire chikafu, tiri kupemberera! »",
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
        "explain": "A birthday meal: bring the food (\"tiri kupemberera\" = we are celebrating).",
        "explainFr": "Un repas d'anniversaire : apporte le repas (« tiri kupemberera » = on fait la fête).",
        "act": {
          "scene": "kitchen",
          "line": "Ndiunzire chikafu, tiri kupemberera!",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Shona?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en shona ?",
        "correctAnswer": "Nhasi izuva rangu rekuzvarwa",
        "options": [
          "Chipo",
          "Nhasi izuva rangu rekuzvarwa",
          "Mwari vakuropafadze",
          "Zuva rekuzvarwa"
        ],
        "explain": "\"Nhasi izuva rangu rekuzvarwa\" = Today is my birthday.",
        "explainFr": "« Nhasi izuva rangu rekuzvarwa » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "sn-k3c4-q15",
        "type": "type-answer",
        "question": "Type \"Congratulations\" in Shona",
        "questionFr": "Écris « Félicitations » en shona",
        "correctAnswer": "Makorokoto",
        "explain": "\"Makorokoto\" = congratulations: said at birthdays and for good news.",
        "explainFr": "« Makorokoto » = félicitations : aux anniversaires et pour les bonnes nouvelles."
      },
      {
        "id": "sn-k3c4-q16",
        "type": "type-answer",
        "question": "Type \"Birthday\" in Shona",
        "questionFr": "Écris « Anniversaire » en shona",
        "correctAnswer": "Zuva rekuzvarwa",
        "explain": "\"Zuva\" = day, \"rekuzvarwa\" = of being born.",
        "explainFr": "« Zuva » = jour, « rekuzvarwa » = de la naissance."
      },
      {
        "id": "sn-k3c4-q17",
        "type": "type-answer",
        "question": "Congratulate Rufaro on her birthday.",
        "questionFr": "Félicite Rufaro pour son anniversaire.",
        "correctAnswer": "Makorokoto"
      },
      {
        "id": "sn-k3c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday\" in Shona?",
        "questionFr": "Comment dit-on « Anniversaire » en shona ?",
        "correctAnswer": "Zuva rekuzvarwa",
        "options": [
          "Nhasi izuva rangu rekuzvarwa",
          "Zuva rekuzvarwa",
          "Mwari vakuropafadze",
          "Chipo"
        ],
        "explain": "\"Zuva\" = day, \"rekuzvarwa\" = of being born.",
        "explainFr": "« Zuva » = jour, « rekuzvarwa » = de la naissance."
      },
      {
        "id": "sn-k3c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Shona?",
        "questionFr": "Comment dit-on « Cadeau » en shona ?",
        "correctAnswer": "Chipo",
        "options": [
          "Makorokoto",
          "Mwari vakuropafadze",
          "Nhasi izuva rangu rekuzvarwa",
          "Chipo"
        ],
        "explain": "\"Chipo\" = gift: it is also a name.",
        "explainFr": "« Chipo » = cadeau : c'est aussi un prénom."
      },
      {
        "id": "sn-k3c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Congratulations\" in Shona?",
        "questionFr": "Comment dit-on « Félicitations » en shona ?",
        "correctAnswer": "Makorokoto",
        "options": [
          "Makorokoto",
          "Chipo",
          "Nhasi izuva rangu rekuzvarwa",
          "Mwari vakuropafadze"
        ],
        "explain": "\"Makorokoto\" = congratulations: said at birthdays and for good news.",
        "explainFr": "« Makorokoto » = félicitations : aux anniversaires et pour les bonnes nouvelles."
      }
    ]
  },
  {
    "id": "sn-k3c-5",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the numbers chest",
    "titleFr": "Révision : le coffre des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3c5-q1",
        "type": "multiple-choice",
        "question": "What does \"Gumi nemana\" mean?",
        "questionFr": "Que veut dire « Gumi nemana » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Twelve",
          "Thirteen",
          "Eleven",
          "Fourteen"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Douze",
          "Treize",
          "Onze",
          "Quatorze"
        ],
        "explain": "\"Gumi nemana\" = Fourteen.",
        "explainFr": "« Gumi nemana » = Quatorze."
      },
      {
        "id": "sn-k3c5-q2",
        "type": "multiple-choice",
        "question": "What does \"Ndine makore\" mean?",
        "questionFr": "Que veut dire « Ndine makore » ?",
        "correctAnswer": "I am ... years old",
        "options": [
          "The younger one, small",
          "How old are you?",
          "Year",
          "I am ... years old"
        ],
        "correctAnswerFr": "J'ai ... ans",
        "optionsFr": [
          "Le plus jeune, petit",
          "Quel âge as-tu ?",
          "Année",
          "J'ai ... ans"
        ],
        "explain": "\"Ndine makore gumi\" = I am ten. With makore the number agrees: gumi nemaviri = 12.",
        "explainFr": "« Ndine makore gumi » = j'ai dix ans. Avec makore le nombre s'accorde : gumi nemaviri = 12."
      },
      {
        "id": "sn-k3c5-q3",
        "type": "multiple-choice",
        "question": "What does \"Gumi nepfumbamwe\" mean?",
        "questionFr": "Que veut dire « Gumi nepfumbamwe » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "All of us",
          "Nineteen",
          "Sixteen",
          "Twenty"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Nous tous",
          "Dix-neuf",
          "Seize",
          "Vingt"
        ],
        "explain": "\"Gumi nepfumbamwe\" = Nineteen.",
        "explainFr": "« Gumi nepfumbamwe » = Dix-neuf."
      },
      {
        "id": "sn-k3c5-q4",
        "type": "multiple-choice",
        "question": "Do what Rufaro asks: \"Ndiunzire chikafu, tiri kupemberera!\"",
        "questionFr": "Fais ce que demande Rufaro : « Ndiunzire chikafu, tiri kupemberera! »",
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
        "explain": "A birthday meal: bring the food (\"tiri kupemberera\" = we are celebrating).",
        "explainFr": "Un repas d'anniversaire : apporte le repas (« tiri kupemberera » = on fait la fête).",
        "act": {
          "scene": "kitchen",
          "line": "Ndiunzire chikafu, tiri kupemberera!",
          "npc": "woman"
        }
      },
      {
        "id": "sn-k3c5-q5",
        "type": "multiple-choice",
        "question": "What does \"Makumi maviri\" mean?",
        "questionFr": "Que veut dire « Makumi maviri » ?",
        "correctAnswer": "Twenty",
        "options": [
          "Twenty",
          "Eighteen",
          "Seventeen",
          "All of us"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Vingt",
          "Dix-huit",
          "Dix-sept",
          "Nous tous"
        ],
        "explain": "\"Makumi maviri\" = two tens: twenty.",
        "explainFr": "« Makumi maviri » = deux dizaines : vingt."
      },
      {
        "id": "sn-k3c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Gumi nenhanhatu\" mean?",
        "questionFr": "Que veut dire « Gumi nenhanhatu » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Sixteen",
          "Eighteen",
          "Nineteen",
          "All of us"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Seize",
          "Dix-huit",
          "Dix-neuf",
          "Nous tous"
        ],
        "explain": "\"Gumi nenhanhatu\" = Sixteen.",
        "explainFr": "« Gumi nenhanhatu » = Seize."
      },
      {
        "id": "sn-k3c5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Shona?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en shona ?",
        "correctAnswer": "Nhasi izuva rangu rekuzvarwa",
        "options": [
          "Chipo",
          "Nhasi izuva rangu rekuzvarwa",
          "Mwari vakuropafadze",
          "Zuva rekuzvarwa"
        ],
        "explain": "\"Nhasi izuva rangu rekuzvarwa\" = Today is my birthday.",
        "explainFr": "« Nhasi izuva rangu rekuzvarwa » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "sn-k3c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"The younger one, small\" in Shona?",
        "questionFr": "Comment dit-on « Le plus jeune, petit » en shona ?",
        "correctAnswer": "Mudiki",
        "options": [
          "Ndine makore",
          "Mudiki",
          "Une makore mangani?",
          "Mukoma"
        ],
        "explain": "\"Mudiki\" = The younger one, small.",
        "explainFr": "« Mudiki » = Le plus jeune, petit."
      },
      {
        "id": "sn-k3c5-q9",
        "type": "type-answer",
        "question": "Type \"God bless you\" in Shona",
        "questionFr": "Écris « Que Dieu te bénisse » en shona",
        "correctAnswer": "Mwari vakuropafadze",
        "explain": "\"Mwari vakuropafadze\" = may God bless you.",
        "explainFr": "« Mwari vakuropafadze » = que Dieu te bénisse."
      },
      {
        "id": "sn-k3c5-q10",
        "type": "multiple-choice",
        "question": "What does \"Mukoma\" mean?",
        "questionFr": "Que veut dire « Mukoma » ?",
        "correctAnswer": "Older brother or sister",
        "options": [
          "How old are you?",
          "Years",
          "The younger one, small",
          "Older brother or sister"
        ],
        "correctAnswerFr": "Grand frère, grande sœur",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Ans",
          "Le plus jeune, petit",
          "Grand frère, grande sœur"
        ],
        "explain": "\"Mukoma\" = Older brother or sister.",
        "explainFr": "« Mukoma » = Grand frère, grande sœur."
      },
      {
        "id": "sn-k3c5-q11",
        "type": "type-answer",
        "question": "Type \"twenty\" in Shona.",
        "questionFr": "Écris « vingt » en shona.",
        "correctAnswer": "Makumi maviri"
      },
      {
        "id": "sn-k3c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Shona?",
        "questionFr": "Comment dit-on « Huit » en shona ?",
        "correctAnswer": "Sere",
        "options": [
          "Sere",
          "Gumi neshanu",
          "Gumi nenhatu",
          "Gumi nemana"
        ],
        "explain": "\"Sere\" = Eight.",
        "explainFr": "« Sere » = Huit."
      },
      {
        "id": "sn-k3c5-q13",
        "type": "multiple-choice",
        "question": "What does \"Une makore mangani?\" mean?",
        "questionFr": "Que veut dire « Une makore mangani? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "The younger one, small",
          "Older brother or sister",
          "Years",
          "How old are you?"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Le plus jeune, petit",
          "Grand frère, grande sœur",
          "Ans",
          "Quel âge as-tu ?"
        ],
        "explain": "\"Une makore mangani?\" = you have how many years?",
        "explainFr": "« Une makore mangani ? » = tu as combien d'années ?"
      },
      {
        "id": "sn-k3c5-q14",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Shona?",
        "questionFr": "Comment se forme « onze » en shona ?",
        "correctAnswer": "Ten and one: gumi nerimwe",
        "options": [
          "Ten and one: gumi nerimwe",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix et un : gumi nerimwe",
        "optionsFr": [
          "Dix et un : gumi nerimwe",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "sn-k3c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Shona?",
        "questionFr": "Comment dit-on « Dix-neuf » en shona ?",
        "correctAnswer": "Gumi nepfumbamwe",
        "options": [
          "Gumi nenomwe",
          "Gumi nepfumbamwe",
          "Tese",
          "Gumi nenhanhatu"
        ],
        "explain": "\"Gumi nepfumbamwe\" = Nineteen.",
        "explainFr": "« Gumi nepfumbamwe » = Dix-neuf."
      },
      {
        "id": "sn-k3c5-q16",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndiunzire ndiro gumi.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndiunzire ndiro gumi. » Donne le bon nombre.",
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
          "line": "Ndiunzire ndiro gumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "sn-k3c5-q17",
        "type": "multiple-choice",
        "question": "What does \"Sere\" mean?",
        "questionFr": "Que veut dire « Sere » ?",
        "correctAnswer": "Eight",
        "options": [
          "Fourteen",
          "Fifteen",
          "Eight",
          "Thirteen"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Quatorze",
          "Quinze",
          "Huit",
          "Treize"
        ],
        "explain": "\"Sere\" = Eight.",
        "explainFr": "« Sere » = Huit."
      },
      {
        "id": "sn-k3c5-q18",
        "type": "type-answer",
        "question": "Type \"Birthday\" in Shona",
        "questionFr": "Écris « Anniversaire » en shona",
        "correctAnswer": "Zuva rekuzvarwa",
        "explain": "\"Zuva\" = day, \"rekuzvarwa\" = of being born.",
        "explainFr": "« Zuva » = jour, « rekuzvarwa » = de la naissance."
      },
      {
        "id": "sn-k3c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"God bless you\" in Shona?",
        "questionFr": "Comment dit-on « Que Dieu te bénisse » en shona ?",
        "correctAnswer": "Mwari vakuropafadze",
        "options": [
          "Mwari vakuropafadze",
          "Nhasi izuva rangu rekuzvarwa",
          "Zuva rekuzvarwa",
          "Makorokoto"
        ],
        "explain": "\"Mwari vakuropafadze\" = may God bless you.",
        "explainFr": "« Mwari vakuropafadze » = que Dieu te bénisse."
      },
      {
        "id": "sn-k3c5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Years\" in Shona?",
        "questionFr": "Comment dit-on « Ans » en shona ?",
        "correctAnswer": "Makore",
        "options": [
          "Makore",
          "Une makore mangani?",
          "Mudiki",
          "Gore"
        ],
        "explain": "\"Makore\" = Years.",
        "explainFr": "« Makore » = Ans."
      }
    ]
  },
  {
    "id": "sn-k3c-6",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Rufaro's birthday",
    "titleFr": "L'anniversaire de Rufaro",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3c6-q1",
        "type": "multiple-choice",
        "question": "Rufaro's birthday party. Tinashe asks her \"Une makore mangani?\" She is 13. What does she say?",
        "questionFr": "La fête de Rufaro. Tinashe lui demande « Une makore mangani ? » Elle a 13 ans. Que dit-elle ?",
        "correctAnswer": "Ndine makore gumi nematatu",
        "options": [
          "Ndine makore gumi nematatu",
          "Ndine makore gumi nematanhatu",
          "Ndine makore makumi maviri",
          "Handizivi"
        ]
      },
      {
        "id": "sn-k3c6-q2",
        "type": "multiple-choice",
        "question": "What is \"gumi nembiri\"?",
        "questionFr": "Que vaut « gumi nembiri » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "sn-k3c6-q3",
        "type": "type-answer",
        "question": "Type \"Congratulations\" in Shona",
        "questionFr": "Écris « Félicitations » en shona",
        "correctAnswer": "Makorokoto",
        "explain": "\"Makorokoto\" = congratulations: said at birthdays and for good news.",
        "explainFr": "« Makorokoto » = félicitations : aux anniversaires et pour les bonnes nouvelles."
      },
      {
        "id": "sn-k3c6-q4",
        "type": "multiple-choice",
        "question": "What does \"Nhasi izuva rangu rekuzvarwa\" mean?",
        "questionFr": "Que veut dire « Nhasi izuva rangu rekuzvarwa » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "Today is my birthday",
          "Gift",
          "God bless you",
          "Joy"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau",
          "Que Dieu te bénisse",
          "Joie"
        ],
        "explain": "\"Nhasi izuva rangu rekuzvarwa\" = Today is my birthday.",
        "explainFr": "« Nhasi izuva rangu rekuzvarwa » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "sn-k3c6-q5",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndiunzire ndiro gumi.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndiunzire ndiro gumi. » Donne le bon nombre.",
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
          "line": "Ndiunzire ndiro gumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "sn-k3c6-q6",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Shona",
        "questionFr": "Écris « Douze » en shona",
        "correctAnswer": "Gumi nembiri",
        "explain": "\"Gumi nembiri\" = Twelve.",
        "explainFr": "« Gumi nembiri » = Douze."
      },
      {
        "id": "sn-k3c6-q7",
        "type": "type-answer",
        "question": "Type \"How old are you?\" in Shona",
        "questionFr": "Écris « Quel âge as-tu ? » en shona",
        "correctAnswer": "Une makore mangani",
        "explain": "\"Une makore mangani?\" = you have how many years?",
        "explainFr": "« Une makore mangani ? » = tu as combien d'années ?"
      },
      {
        "id": "sn-k3c6-q8",
        "type": "multiple-choice",
        "question": "What does \"Ndine makore\" mean?",
        "questionFr": "Que veut dire « Ndine makore » ?",
        "correctAnswer": "I am ... years old",
        "options": [
          "The younger one, small",
          "How old are you?",
          "Year",
          "I am ... years old"
        ],
        "correctAnswerFr": "J'ai ... ans",
        "optionsFr": [
          "Le plus jeune, petit",
          "Quel âge as-tu ?",
          "Année",
          "J'ai ... ans"
        ],
        "explain": "\"Ndine makore gumi\" = I am ten. With makore the number agrees: gumi nemaviri = 12.",
        "explainFr": "« Ndine makore gumi » = j'ai dix ans. Avec makore le nombre s'accorde : gumi nemaviri = 12."
      },
      {
        "id": "sn-k3c6-q9",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndipe mabhanana masere.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndipe mabhanana masere. » Donne le bon nombre.",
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
          "line": "Ndipe mabhanana masere.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3c6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Shona?",
        "questionFr": "Comment dit-on « Dix-sept » en shona ?",
        "correctAnswer": "Gumi nenomwe",
        "options": [
          "Gumi nesere",
          "Tese",
          "Gumi nenhanhatu",
          "Gumi nenomwe"
        ],
        "explain": "\"Gumi nenomwe\" = Seventeen.",
        "explainFr": "« Gumi nenomwe » = Dix-sept."
      },
      {
        "id": "sn-k3c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Shona?",
        "questionFr": "Comment dit-on « Quatorze » en shona ?",
        "correctAnswer": "Gumi nemana",
        "options": [
          "Sere",
          "Gumi nembiri",
          "Gumi nemana",
          "Gumi neshanu"
        ],
        "explain": "\"Gumi nemana\" = Fourteen.",
        "explainFr": "« Gumi nemana » = Quatorze."
      },
      {
        "id": "sn-k3c6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Shona?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en shona ?",
        "correctAnswer": "Nhasi izuva rangu rekuzvarwa",
        "options": [
          "Chipo",
          "Nhasi izuva rangu rekuzvarwa",
          "Mwari vakuropafadze",
          "Zuva rekuzvarwa"
        ],
        "explain": "\"Nhasi izuva rangu rekuzvarwa\" = Today is my birthday.",
        "explainFr": "« Nhasi izuva rangu rekuzvarwa » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "sn-k3c6-q13",
        "type": "multiple-choice",
        "question": "Everyone sings for Rufaro. What do they say?",
        "questionFr": "Tout le monde chante pour Rufaro. Que disent-ils ?",
        "correctAnswer": "Makorokoto",
        "options": [
          "Makorokoto",
          "Fambai zvakanaka",
          "Chisarai zvakanaka",
          "Ndine urombo"
        ]
      },
      {
        "id": "sn-k3c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Mukoma\" mean?",
        "questionFr": "Que veut dire « Mukoma » ?",
        "correctAnswer": "Older brother or sister",
        "options": [
          "How old are you?",
          "Years",
          "The younger one, small",
          "Older brother or sister"
        ],
        "correctAnswerFr": "Grand frère, grande sœur",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Ans",
          "Le plus jeune, petit",
          "Grand frère, grande sœur"
        ],
        "explain": "\"Mukoma\" = Older brother or sister.",
        "explainFr": "« Mukoma » = Grand frère, grande sœur."
      },
      {
        "id": "sn-k3c6-q15",
        "type": "multiple-choice",
        "question": "Rufaro is 13 today. How does she say it?",
        "questionFr": "Rufaro a 13 ans aujourd'hui. Comment le dit-elle ?",
        "correctAnswer": "Ndine makore gumi nematatu",
        "options": [
          "Ndine makore gumi nematatu",
          "Ndine makore matatu",
          "Ndine makore makumi matatu",
          "Ndine makore gumi"
        ]
      },
      {
        "id": "sn-k3c6-q16",
        "type": "multiple-choice",
        "question": "What does \"Une makore mangani?\" mean?",
        "questionFr": "Que veut dire « Une makore mangani? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "The younger one, small",
          "Older brother or sister",
          "Years",
          "How old are you?"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Le plus jeune, petit",
          "Grand frère, grande sœur",
          "Ans",
          "Quel âge as-tu ?"
        ],
        "explain": "\"Une makore mangani?\" = you have how many years?",
        "explainFr": "« Une makore mangani ? » = tu as combien d'années ?"
      },
      {
        "id": "sn-k3c6-q17",
        "type": "multiple-choice",
        "question": "20 friends come. How many?",
        "questionFr": "20 amis viennent. Combien ?",
        "correctAnswer": "Makumi maviri",
        "options": [
          "Makumi maviri",
          "Gumi nembiri",
          "Gumi",
          "Gumi neshanu"
        ]
      },
      {
        "id": "sn-k3c6-q18",
        "type": "multiple-choice",
        "question": "What does \"Makore\" mean?",
        "questionFr": "Que veut dire « Makore » ?",
        "correctAnswer": "Years",
        "options": [
          "Older brother or sister",
          "Years",
          "I am ... years old",
          "Year"
        ],
        "correctAnswerFr": "Ans",
        "optionsFr": [
          "Grand frère, grande sœur",
          "Ans",
          "J'ai ... ans",
          "Année"
        ],
        "explain": "\"Makore\" = Years.",
        "explainFr": "« Makore » = Ans."
      },
      {
        "id": "sn-k3c6-q19",
        "type": "multiple-choice",
        "question": "What does \"Gumi nemana\" mean?",
        "questionFr": "Que veut dire « Gumi nemana » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Twelve",
          "Thirteen",
          "Eleven",
          "Fourteen"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Douze",
          "Treize",
          "Onze",
          "Quatorze"
        ],
        "explain": "\"Gumi nemana\" = Fourteen.",
        "explainFr": "« Gumi nemana » = Quatorze."
      },
      {
        "id": "sn-k3c6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Shona?",
        "questionFr": "Comment dit-on « Huit » en shona ?",
        "correctAnswer": "Sere",
        "options": [
          "Sere",
          "Gumi neshanu",
          "Gumi nenhatu",
          "Gumi nemana"
        ],
        "explain": "\"Sere\" = Eight.",
        "explainFr": "« Sere » = Huit."
      }
    ]
  },
  {
    "id": "sn-k3c-7",
    "stageId": "shona-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The numbers test",
    "titleFr": "L'épreuve des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sn-k3c7-q1",
        "type": "multiple-choice",
        "question": "The numbers test. The teacher writes 15. What is it?",
        "questionFr": "L'épreuve des nombres. L'enseignant écrit 15. Qu'est-ce que c'est ?",
        "correctAnswer": "Gumi neshanu",
        "options": [
          "Gumi neshanu",
          "Gumi nemana",
          "Shanu",
          "Makumi maviri"
        ],
        "talk": {
          "who": "elder",
          "line": "Iyi inhamba ipi?"
        }
      },
      {
        "id": "sn-k3c7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Shona?",
        "questionFr": "Comment dit-on « Cadeau » en shona ?",
        "correctAnswer": "Chipo",
        "options": [
          "Makorokoto",
          "Mwari vakuropafadze",
          "Nhasi izuva rangu rekuzvarwa",
          "Chipo"
        ],
        "explain": "\"Chipo\" = gift: it is also a name.",
        "explainFr": "« Chipo » = cadeau : c'est aussi un prénom."
      },
      {
        "id": "sn-k3c7-m2",
        "type": "multiple-choice",
        "question": "What is \"gumi nembiri\"?",
        "questionFr": "Que vaut « gumi nembiri » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "sn-k3c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"The younger one, small\" in Shona?",
        "questionFr": "Comment dit-on « Le plus jeune, petit » en shona ?",
        "correctAnswer": "Mudiki",
        "options": [
          "Ndine makore",
          "Mudiki",
          "Une makore mangani?",
          "Mukoma"
        ],
        "explain": "\"Mudiki\" = The younger one, small.",
        "explainFr": "« Mudiki » = Le plus jeune, petit."
      },
      {
        "id": "sn-k3c7-m4",
        "type": "type-answer",
        "question": "Type \"Thirteen\" in Shona",
        "questionFr": "Écris « Treize » en shona",
        "correctAnswer": "Gumi nenhatu",
        "explain": "\"Gumi nenhatu\" = Thirteen.",
        "explainFr": "« Gumi nenhatu » = Treize."
      },
      {
        "id": "sn-k3c7-m5",
        "type": "type-answer",
        "question": "Type \"How old are you?\" in Shona",
        "questionFr": "Écris « Quel âge as-tu ? » en shona",
        "correctAnswer": "Une makore mangani",
        "explain": "\"Une makore mangani?\" = you have how many years?",
        "explainFr": "« Une makore mangani ? » = tu as combien d'années ?"
      },
      {
        "id": "sn-k3c7-m6",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndiunzire ndiro gumi.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndiunzire ndiro gumi. » Donne le bon nombre.",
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
          "line": "Ndiunzire ndiro gumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "sn-k3c7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Congratulations\" in Shona?",
        "questionFr": "Comment dit-on « Félicitations » en shona ?",
        "correctAnswer": "Makorokoto",
        "options": [
          "Makorokoto",
          "Chipo",
          "Nhasi izuva rangu rekuzvarwa",
          "Mwari vakuropafadze"
        ],
        "explain": "\"Makorokoto\" = congratulations: said at birthdays and for good news.",
        "explainFr": "« Makorokoto » = félicitations : aux anniversaires et pour les bonnes nouvelles."
      },
      {
        "id": "sn-k3c7-m8",
        "type": "type-answer",
        "question": "Type \"Birthday\" in Shona",
        "questionFr": "Écris « Anniversaire » en shona",
        "correctAnswer": "Zuva rekuzvarwa",
        "explain": "\"Zuva\" = day, \"rekuzvarwa\" = of being born.",
        "explainFr": "« Zuva » = jour, « rekuzvarwa » = de la naissance."
      },
      {
        "id": "sn-k3c7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Shona?",
        "questionFr": "Comment dit-on « Quinze » en shona ?",
        "correctAnswer": "Gumi neshanu",
        "options": [
          "Gumi nenhatu",
          "Gumi nerimwe",
          "Gumi nemana",
          "Gumi neshanu"
        ],
        "explain": "\"Gumi neshanu\" = Fifteen.",
        "explainFr": "« Gumi neshanu » = Quinze."
      },
      {
        "id": "sn-k3c7-m10",
        "type": "multiple-choice",
        "question": "Rufaro asks: \"Ndipe mabhanana masere.\" Give the right number.",
        "questionFr": "Rufaro demande : « Ndipe mabhanana masere. » Donne le bon nombre.",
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
          "line": "Ndipe mabhanana masere.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "sn-k3c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Gumi nembiri\" mean?",
        "questionFr": "Que veut dire « Gumi nembiri » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Eight",
          "Twelve",
          "Fourteen",
          "Thirteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Huit",
          "Douze",
          "Quatorze",
          "Treize"
        ],
        "explain": "\"Gumi nembiri\" = Twelve.",
        "explainFr": "« Gumi nembiri » = Douze."
      },
      {
        "id": "sn-k3c7-m12",
        "type": "type-answer",
        "question": "Type \"Congratulations\" in Shona",
        "questionFr": "Écris « Félicitations » en shona",
        "correctAnswer": "Makorokoto",
        "explain": "\"Makorokoto\" = congratulations: said at birthdays and for good news.",
        "explainFr": "« Makorokoto » = félicitations : aux anniversaires et pour les bonnes nouvelles."
      },
      {
        "id": "sn-k3c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Older brother or sister\" in Shona?",
        "questionFr": "Comment dit-on « Grand frère, grande sœur » en shona ?",
        "correctAnswer": "Mukoma",
        "options": [
          "Gore",
          "Ndine makore",
          "Makore",
          "Mukoma"
        ],
        "explain": "\"Mukoma\" = Older brother or sister.",
        "explainFr": "« Mukoma » = Grand frère, grande sœur."
      },
      {
        "id": "sn-k3c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Shona?",
        "questionFr": "Comment dit-on « Dix-neuf » en shona ?",
        "correctAnswer": "Gumi nepfumbamwe",
        "options": [
          "Gumi nenomwe",
          "Gumi nepfumbamwe",
          "Tese",
          "Gumi nenhanhatu"
        ],
        "explain": "\"Gumi nepfumbamwe\" = Nineteen.",
        "explainFr": "« Gumi nepfumbamwe » = Dix-neuf."
      },
      {
        "id": "sn-k3c7-m15",
        "type": "multiple-choice",
        "question": "What does \"Gumi nesere\" mean?",
        "questionFr": "Que veut dire « Gumi nesere » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Twenty",
          "All of us",
          "Eighteen",
          "Seventeen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Vingt",
          "Nous tous",
          "Dix-huit",
          "Dix-sept"
        ],
        "explain": "\"Gumi nesere\" = Eighteen.",
        "explainFr": "« Gumi nesere » = Dix-huit."
      },
      {
        "id": "sn-k3c7-m16",
        "type": "multiple-choice",
        "question": "Which number is \"makumi maviri\"?",
        "questionFr": "Quel nombre est « makumi maviri » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "sn-k3c7-m17",
        "type": "multiple-choice",
        "question": "What does \"Mudiki\" mean?",
        "questionFr": "Que veut dire « Mudiki » ?",
        "correctAnswer": "The younger one, small",
        "options": [
          "I am ... years old",
          "The younger one, small",
          "Older brother or sister",
          "How old are you?"
        ],
        "correctAnswerFr": "Le plus jeune, petit",
        "optionsFr": [
          "J'ai ... ans",
          "Le plus jeune, petit",
          "Grand frère, grande sœur",
          "Quel âge as-tu ?"
        ],
        "explain": "\"Mudiki\" = The younger one, small.",
        "explainFr": "« Mudiki » = Le plus jeune, petit."
      },
      {
        "id": "sn-k3c7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Shona?",
        "questionFr": "Comment dit-on « Dix-huit » en shona ?",
        "correctAnswer": "Gumi nesere",
        "options": [
          "Gumi nenomwe",
          "Gumi nesere",
          "Gumi nepfumbamwe",
          "Tese"
        ],
        "explain": "\"Gumi nesere\" = Eighteen.",
        "explainFr": "« Gumi nesere » = Dix-huit."
      },
      {
        "id": "sn-k3c7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Unoziva kuverenga!\" What does he say?",
        "questionFr": "L'enseignant : « Unoziva kuverenga ! » Que dit-il ?",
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
        "explain": "\"Kuverenga\" = to count (and to read).",
        "explainFr": "« Kuverenga » = compter (et lire).",
        "talk": {
          "who": "elder",
          "line": "Unoziva kuverenga!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-3
  // <<< new course end
  // Stage 1, Mission 1: Basic Greetings
  {
    id: 'sn-vocab-1-1',
    stageId: 'shona-stage-1',
    lessonNumber: 1,
    type: 'vocabulary',
    title: 'Basic Greetings',
    titleFr: 'Salutations de base',
    xpReward: 10,
    exercises: [
      {
        id: 'sn-v1-1-1',
        type: 'multiple-choice',
        question: 'How do you say "Hello" in Shona?',
        questionFr: 'Comment dit-on "Bonjour" en Shona?',
        correctAnswer: 'Mhoro',
        correctAnswerFr: 'Mhoro',
        options: ['Mhoro', 'Chisarai zvakanaka', 'Pamusoroi', 'Manheru']
      },
      {
        id: 'sn-v1-1-2',
        type: 'multiple-choice',
        question: 'What does "Mhoro" mean?',
        questionFr: 'Que signifie "Mhoro"?',
        correctAnswer: 'Hello',
        correctAnswerFr: 'Bonjour',
        options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
        optionsFr: ['Bonjour', 'Au revoir', 'Merci', 'S\'il vous plaît']
      },
      {
        id: 'sn-v1-1-3',
        type: 'type-answer',
        question: 'Type the Shona word for "Goodbye"',
        questionFr: 'Tapez le mot Shona pour "Au revoir"',
        correctAnswer: 'Chisarai zvakanaka',
        correctAnswerFr: 'Chisarai zvakanaka'
      },
      {
        id: 'sn-v1-1-4',
        type: 'multiple-choice',
        question: 'What is "Good morning" in Shona?',
        questionFr: 'Comment dit-on "Bonjour" (matin) en Shona?',
        correctAnswer: 'Mangwanani',
        correctAnswerFr: 'Mangwanani',
        options: ['Mangwanani', 'Ndiripo', 'Hazvina basa', 'Pamwe']
      },
      {
        id: 'sn-v1-1-5',
        type: 'multiple-choice',
        question: '"Makadii?" means:',
        questionFr: '"Makadii?" signifie:',
        correctAnswer: 'How are you?',
        correctAnswerFr: 'Comment allez-vous?',
        options: ['Hello', 'How are you?', 'Thank you', 'Goodbye'],
        optionsFr: ['Bonjour', 'Comment allez-vous?', 'Merci', 'Au revoir']
      },
      {
        id: 'sn-v1-1-6',
        type: 'type-answer',
        question: 'Type "Thank you" in Shona',
        questionFr: 'Tapez "Merci" en Shona',
        correctAnswer: 'Ndatenda',
        correctAnswerFr: 'Ndatenda'
      },
      {
        id: 'sn-v1-1-7',
        type: 'multiple-choice',
        question: 'What is "Please" in Shona?',
        questionFr: 'Comment dit-on "S\'il vous plaît" en Shona?',
        correctAnswer: 'Ndapota',
        correctAnswerFr: 'Ndapota',
        options: ['Ndapota', 'Tichaonana', 'Kwete', 'Chisarai zvakanaka']
      },
      {
        id: 'sn-v1-1-8',
        type: 'multiple-choice',
        question: 'How do you respond to "Makadii?"?',
        questionFr: 'Comment répondez-vous à "Makadii?"?',
        correctAnswer: 'Ndiripo',
        correctAnswerFr: 'Ndiripo',
        options: ['Ndiripo', 'Handinzwisisi', 'Ndatenda', 'Tichaonana']
      },
      {
        id: 'sn-v1-1-9',
        type: 'type-answer',
        question: 'Type "Excuse me" in Shona',
        questionFr: 'Tapez "Excusez-moi" en Shona',
        correctAnswer: 'Pamusoroi',
        correctAnswerFr: 'Pamusoroi'
      },
      {
        id: 'sn-v1-1-10',
        type: 'multiple-choice',
        question: 'What is "Sorry" in Shona?',
        questionFr: 'Comment dit-on "Désolé" en Shona?',
        correctAnswer: 'Ndine urombo',
        correctAnswerFr: 'Ndine urombo',
        options: ['Ndine urombo', 'Hongu', 'Mhoro', 'Ndiripo']
      },
      {
        id: 'sn-v1-1-11',
        type: 'multiple-choice',
        question: 'How do you say "Nice to meet you" in Shona?',
        questionFr: 'Comment dit-on "Ravi de vous rencontrer" en Shona?',
        correctAnswer: 'Ndafara kukuzivai',
        correctAnswerFr: 'Ndafara kukuzivai',
        options: ['Ndafara kukuzivai', 'Mangwanani', 'Ndine urombo', 'Hongu']
      },
      {
        id: 'sn-v1-1-12',
        type: 'type-answer',
        question: 'Type "See you later" in Shona',
        questionFr: 'Tapez "À bientôt" en Shona',
        correctAnswer: 'Tichaonana',
        correctAnswerFr: 'Tichaonana'
      },
      {
        id: 'sn-v1-1-13',
        type: 'multiple-choice',
        question: 'What is "You\'re welcome" in Shona?',
        questionFr: 'Comment dit-on "De rien" en Shona?',
        correctAnswer: 'Hazvina basa',
        correctAnswerFr: 'Hazvina basa',
        options: ['Hazvina basa', 'Handizivi', 'Ndapota', 'Tichaonana']
      },
      {
        id: 'sn-v1-1-14',
        type: 'multiple-choice',
        question: 'How do you say "Good evening" in Shona?',
        questionFr: 'Comment dit-on "Bonsoir" en Shona?',
        correctAnswer: 'Manheru',
        correctAnswerFr: 'Manheru',
        options: ['Manheru', 'Pamusoroi', 'Rara zvakanaka', 'Handizivi']
      },
      {
        id: 'sn-v1-1-15',
        type: 'type-answer',
        question: 'Type "Good night" in Shona',
        questionFr: 'Tapez "Bonne nuit" en Shona',
        correctAnswer: 'Rara zvakanaka',
        correctAnswerFr: 'Rara zvakanaka'
      },
      {
        id: 'sn-v1-1-16',
        type: 'multiple-choice',
        question: 'What is "Yes" in Shona?',
        questionFr: 'Comment dit-on "Oui" en Shona?',
        correctAnswer: 'Hongu',
        correctAnswerFr: 'Hongu',
        options: ['Hongu', 'Ndatenda', 'Ndafara kukuzivai', 'Kwete']
      },
      {
        id: 'sn-v1-1-17',
        type: 'multiple-choice',
        question: 'How do you say "No" in Shona?',
        questionFr: 'Comment dit-on "Non" en Shona?',
        correctAnswer: 'Kwete',
        correctAnswerFr: 'Kwete',
        options: ['Kwete', 'Hazvina basa', 'Handinzwisisi', 'Ndatenda']
      },
      {
        id: 'sn-v1-1-18',
        type: 'type-answer',
        question: 'Type "Maybe" in Shona',
        questionFr: 'Tapez "Peut-être" en Shona',
        correctAnswer: 'Pamwe',
        correctAnswerFr: 'Pamwe'
      },
      {
        id: 'sn-v1-1-19',
        type: 'multiple-choice',
        question: 'What is "I don\'t understand" in Shona?',
        questionFr: 'Comment dit-on "Je ne comprends pas" en Shona?',
        correctAnswer: 'Handinzwisisi',
        correctAnswerFr: 'Handinzwisisi',
        acceptedAnswers: ['Handinzwisise'],
        options: ['Handinzwisisi', 'Ndine urombo', 'Rara zvakanaka', 'Mhoro']
      },
      {
        id: 'sn-v1-1-20',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t know" in Shona?',
        questionFr: 'Comment dit-on "Je ne sais pas" en Shona?',
        correctAnswer: 'Handizivi',
        correctAnswerFr: 'Handizivi',
        options: ['Handizivi', 'Kwete', 'Mangwanani', 'Ndine urombo']
      }
    ]
  },
  // Stage 1, Mission 2: Common Phrases
  {
    id: 'sn-vocab-1-2',
    stageId: 'shona-stage-1',
    lessonNumber: 2,
    type: 'vocabulary',
    title: 'Common Phrases',
    titleFr: 'Phrases courantes',
    xpReward: 10,
    exercises: [
      {
        id: 'sn-v1-2-1',
        type: 'multiple-choice',
        question: 'How do you say "What is your name?" in Shona?',
        questionFr: 'Comment dit-on "Comment vous appelez-vous?" en Shona?',
        correctAnswer: 'Zita rako ndiani?',
        correctAnswerFr: 'Zita rako ndiani?',
        options: ['Zita rako ndiani?', 'Unoita basa rei?', 'Unogona kundibatsira here?', 'Ndanzwisisa']
      },
      {
        id: 'sn-v1-2-2',
        type: 'type-answer',
        question: 'Type "My name is..." in Shona',
        questionFr: 'Tapez "Je m\'appelle..." en Shona',
        correctAnswer: 'Zita rangu ndi...',
        correctAnswerFr: 'Zita rangu ndi...'
      },
      {
        id: 'sn-v1-2-3',
        type: 'multiple-choice',
        question: 'What is "Where are you from?" in Shona?',
        questionFr: 'Comment dit-on "D\'où venez-vous?" en Shona?',
        correctAnswer: 'Unobva kupi?',
        correctAnswerFr: 'Unobva kupi?',
        options: ['Unobva kupi?', 'Ndinobva...', 'Unoita basa rei?', 'Unogona kundibatsira here?']
      },
      {
        id: 'sn-v1-2-4',
        type: 'type-answer',
        question: 'Type "I am from..." in Shona',
        questionFr: 'Tapez "Je viens de..." en Shona',
        correctAnswer: 'Ndinobva...',
        correctAnswerFr: 'Ndinobva...'
      },
      {
        id: 'sn-v1-2-5',
        type: 'multiple-choice',
        question: 'How do you say "How old are you?" in Shona?',
        questionFr: 'Comment dit-on "Quel âge avez-vous?" en Shona?',
        correctAnswer: 'Une makore mangani?',
        correctAnswerFr: 'Une makore mangani?',
        options: ['Une makore mangani?', 'Taura zvishoma nezvishoma', 'Unobva kupi?', 'Unoita basa rei?']
      },
      {
        id: 'sn-v1-2-6',
        type: 'type-answer',
        question: 'Type "I am ... years old" in Shona',
        questionFr: 'Tapez "J\'ai ... ans" en Shona',
        correctAnswer: 'Ndine makore...',
        correctAnswerFr: 'Ndine makore...'
      },
      {
        id: 'sn-v1-2-7',
        type: 'multiple-choice',
        question: 'What is "Where do you live?" in Shona?',
        questionFr: 'Comment dit-on "Où habitez-vous?" en Shona?',
        correctAnswer: 'Unogara kupi?',
        correctAnswerFr: 'Unogara kupi?',
        options: ['Unogara kupi?', 'Handitauri ChiShona zvakanaka', 'Taura zvishoma nezvishoma', 'Unobva kupi?']
      },
      {
        id: 'sn-v1-2-8',
        type: 'type-answer',
        question: 'Type "I live in..." in Shona',
        questionFr: 'Tapez "J\'habite à..." en Shona',
        correctAnswer: 'Ndinogara...',
        correctAnswerFr: 'Ndinogara...'
      },
      {
        id: 'sn-v1-2-9',
        type: 'multiple-choice',
        question: 'How do you say "What do you do?" in Shona?',
        questionFr: 'Comment dit-on "Que faites-vous?" en Shona?',
        correctAnswer: 'Unoita basa rei?',
        correctAnswerFr: 'Unoita basa rei?',
        options: ['Unoita basa rei?', 'Unogara kupi?', 'Handitauri ChiShona zvakanaka', 'Taura zvishoma nezvishoma']
      },
      {
        id: 'sn-v1-2-10',
        type: 'type-answer',
        question: 'Type "I am a student" in Shona',
        questionFr: 'Tapez "Je suis étudiant" en Shona',
        correctAnswer: 'Ndiri mudzidzi',
        correctAnswerFr: 'Ndiri mudzidzi'
      },
      {
        id: 'sn-v1-2-11',
        type: 'multiple-choice',
        question: 'What is "I am learning Shona" in Shona?',
        questionFr: 'Comment dit-on "J\'apprends le Shona" en Shona?',
        correctAnswer: 'Ndiri kudzidza ChiShona',
        correctAnswerFr: 'Ndiri kudzidza ChiShona',
        options: ['Ndiri kudzidza ChiShona', 'Zita rangu ndi...', 'Unogara kupi?', 'Handitauri ChiShona zvakanaka']
      },
      {
        id: 'sn-v1-2-12',
        type: 'type-answer',
        question: 'Type "I speak a little Shona" in Shona',
        questionFr: 'Tapez "Je parle un peu Shona" en Shona',
        correctAnswer: 'Ndinotaura ChiShona zvishoma',
        correctAnswerFr: 'Ndinotaura ChiShona zvishoma'
      },
      {
        id: 'sn-v1-2-13',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t speak Shona well" in Shona?',
        questionFr: 'Comment dit-on "Je ne parle pas bien Shona" en Shona?',
        correctAnswer: 'Handitauri ChiShona zvakanaka',
        correctAnswerFr: 'Handitauri ChiShona zvakanaka',
        options: ['Handitauri ChiShona zvakanaka', 'Unogona kuzvidzokorora here?', 'Zita rangu ndi...', 'Unogara kupi?']
      },
      {
        id: 'sn-v1-2-14',
        type: 'type-answer',
        question: 'Type "Can you help me?" in Shona',
        questionFr: 'Tapez "Pouvez-vous m\'aider?" en Shona',
        correctAnswer: 'Unogona kundibatsira here?',
        correctAnswerFr: 'Unogona kundibatsira here?'
      },
      {
        id: 'sn-v1-2-15',
        type: 'multiple-choice',
        question: 'What is "Of course" in Shona?',
        questionFr: 'Comment dit-on "Bien sûr" en Shona?',
        correctAnswer: 'Zvirokwazvo',
        correctAnswerFr: 'Zvirokwazvo',
        options: ['Zvirokwazvo', 'Ndiri kudzidza ChiShona', 'Unogona kuzvidzokorora here?', 'Zita rangu ndi...']
      },
      {
        id: 'sn-v1-2-16',
        type: 'multiple-choice',
        question: 'How do you say "I need help" in Shona?',
        questionFr: 'Comment dit-on "J\'ai besoin d\'aide" en Shona?',
        correctAnswer: 'Ndiri kuda rubatsiro',
        correctAnswerFr: 'Ndiri kuda rubatsiro',
        options: ['Ndiri kuda rubatsiro', 'Ndanzwisisa', 'Ndinobva...', 'Unoita basa rei?']
      },
      {
        id: 'sn-v1-2-17',
        type: 'type-answer',
        question: 'Type "Can you repeat that?" in Shona',
        questionFr: 'Tapez "Pouvez-vous répéter?" en Shona',
        correctAnswer: 'Unogona kuzvidzokorora here?',
        correctAnswerFr: 'Unogona kuzvidzokorora here?'
      },
      {
        id: 'sn-v1-2-18',
        type: 'multiple-choice',
        question: 'What is "Speak slowly" in Shona?',
        questionFr: 'Comment dit-on "Parlez lentement" en Shona?',
        correctAnswer: 'Taura zvishoma nezvishoma',
        correctAnswerFr: 'Taura zvishoma nezvishoma',
        options: ['Taura zvishoma nezvishoma', 'Handitauri ChiShona zvakanaka', 'Ndanzwisisa', 'Ndinobva...']
      },
      {
        id: 'sn-v1-2-19',
        type: 'type-answer',
        question: 'Type "I understand" in Shona',
        questionFr: 'Tapez "Je comprends" en Shona',
        correctAnswer: 'Ndanzwisisa',
        correctAnswerFr: 'Ndanzwisisa'
      },
      {
        id: 'sn-v1-2-20',
        type: 'multiple-choice',
        question: 'How do you say "That\'s correct" in Shona?',
        questionFr: 'Comment dit-on "C\'est correct" en Shona?',
        correctAnswer: 'Ndizvo',
        correctAnswerFr: 'Ndizvo',
        options: ['Ndizvo', 'Ndinogara...', 'Handitauri ChiShona zvakanaka', 'Taura zvishoma nezvishoma']
      }
    ]
  }
];
