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
