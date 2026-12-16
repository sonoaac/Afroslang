import { Lesson } from '../../types';

export const somaliLessons: Lesson[] = [
  // >>> new course (art/lessons/somali_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/somali_stage1.py)
  {
    "id": "so-lesson-1",
    "stageId": "somali-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Assalaamu calaykum! Meet Cabdi and Hodan",
    "titleFr": "Assalaamu calaykum ! Rencontre Cabdi et Hodan",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-l1-q1",
        "type": "multiple-choice",
        "question": "Cabdi waves at you across the square. What is he saying?",
        "questionFr": "Cabdi te fait signe de l'autre côté de la place. Que dit-il ?",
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
        "explain": "\"Assalaamu calaykum!\" = hello. You answer \"Wacalaykum salaam!\"",
        "explainFr": "« Assalaamu calaykum ! » = bonjour. Tu réponds « Wacalaykum salaam ! »",
        "talk": {
          "who": "ugo",
          "line": "Assalaamu calaykum!",
          "wave": true,
          "reply": "Wacalaykum salaam!"
        }
      },
      {
        "id": "so-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"Assalaamu calaykum\" mean?",
        "questionFr": "Que veut dire « Assalaamu calaykum » ?",
        "correctAnswer": "Hello",
        "options": [
          "Thank you",
          "Hello",
          "I am fine",
          "Name"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Merci",
          "Bonjour",
          "Je vais bien",
          "Nom"
        ],
        "explain": "\"Assalaamu calaykum\" = peace be with you: hello, to anyone. The answer is \"Wacalaykum salaam\".",
        "explainFr": "« Assalaamu calaykum » = la paix soit avec vous : bonjour, à tout le monde. On répond « Wacalaykum salaam »."
      },
      {
        "id": "so-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"Is ka warran?\" mean?",
        "questionFr": "Que veut dire « Is ka warran? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "How are you?",
          "Thank you",
          "And you?",
          "What is your name?"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Comment ça va ?",
          "Merci",
          "Et toi ?",
          "Comment tu t'appelles ?"
        ],
        "explain": "\"Is ka warran?\" = give news of yourself: how are you? Somali \"you\" is the same for anyone.",
        "explainFr": "« Is ka warran ? » = donne de tes nouvelles : comment ça va ? Le « tu » somali est le même pour tout le monde."
      },
      {
        "id": "so-l1-q4",
        "type": "multiple-choice",
        "question": "Hodan asks you something. What does she want to know?",
        "questionFr": "Hodan te demande quelque chose. Que veut-elle savoir ?",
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
        "explain": "\"Is ka warran?\" = how are you?",
        "explainFr": "« Is ka warran ? » = comment ça va ?",
        "talk": {
          "who": "ada",
          "line": "Assalaamu calaykum! Is ka warran?",
          "reply": "Waan fiicnahay!"
        }
      },
      {
        "id": "so-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"Waan fiicnahay\" mean?",
        "questionFr": "Que veut dire « Waan fiicnahay » ?",
        "correctAnswer": "I am fine",
        "options": [
          "How are you?",
          "Hello",
          "Thank you",
          "I am fine"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Comment ça va ?",
          "Bonjour",
          "Merci",
          "Je vais bien"
        ],
        "explain": "\"Waan\" = I (waa + aan), \"fiican\" = good: I am fine.",
        "explainFr": "« Waan » = je (waa + aan), « fiican » = bien : je vais bien."
      },
      {
        "id": "so-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"Adiguna?\" mean?",
        "questionFr": "Que veut dire « Adiguna? » ?",
        "correctAnswer": "And you?",
        "options": [
          "How are you?",
          "And you?",
          "What is your name?",
          "Name"
        ],
        "correctAnswerFr": "Et toi ?",
        "optionsFr": [
          "Comment ça va ?",
          "Et toi ?",
          "Comment tu t'appelles ?",
          "Nom"
        ],
        "explain": "\"Waan fiicnahay, adiguna?\" = I am fine, and you? (adiga = you, -na = and)",
        "explainFr": "« Waan fiicnahay, adiguna ? » = je vais bien, et toi ?"
      },
      {
        "id": "so-l1-q7",
        "type": "type-answer",
        "question": "Answer Hodan: tell her you are fine.",
        "questionFr": "Réponds à Hodan : dis-lui que tu vas bien.",
        "correctAnswer": "Waan fiicnahay",
        "explain": "\"Waan fiicnahay\" = I am fine. You can add \"adiguna?\" = and you?",
        "explainFr": "« Waan fiicnahay » = je vais bien. Tu peux ajouter « adiguna ? » = et toi ?"
      },
      {
        "id": "so-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"Magac\" mean?",
        "questionFr": "Que veut dire « Magac » ?",
        "correctAnswer": "Name",
        "options": [
          "What is your name?",
          "Hello",
          "Thank you",
          "Name"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Bonjour",
          "Merci",
          "Nom"
        ],
        "explain": "\"Magac\" = Name.",
        "explainFr": "« Magac » = Nom."
      },
      {
        "id": "so-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"Magacaa?\" mean?",
        "questionFr": "Que veut dire « Magacaa? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "And you?",
          "What is your name?",
          "How are you?"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Et toi ?",
          "Comment tu t'appelles ?",
          "Comment ça va ?"
        ],
        "explain": "\"Magacaa?\" = your name? (magac = name, -aa = your)",
        "explainFr": "« Magacaa ? » = ton nom ? (magac = nom, -aa = ton)"
      },
      {
        "id": "so-l1-q10",
        "type": "multiple-choice",
        "question": "What does Cabdi ask you?",
        "questionFr": "Que te demande Cabdi ?",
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
          "line": "Magacaa?"
        }
      },
      {
        "id": "so-l1-q11",
        "type": "type-answer",
        "question": "Answer Cabdi with YOUR name: \"Magacaygu waa…\"",
        "questionFr": "Réponds à Cabdi avec TON prénom : « Magacaygu waa… »",
        "correctAnswer": "Magacaygu waa …",
        "explain": "Magacaygu waa… = My name is … (magacayga = my name, waa = is).",
        "explainFr": "Magacaygu waa… = Je m'appelle … (magacayga = mon nom, waa = est).",
        "acceptPrefix": "Magacaygu waa",
        "talk": {
          "who": "ugo",
          "line": "Magacaa?",
          "reply": "Soo dhawoow, {name}!"
        }
      },
      {
        "id": "so-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"Mahadsanid\" mean?",
        "questionFr": "Que veut dire « Mahadsanid » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Thank you",
          "Name",
          "How are you?",
          "And you?"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Merci",
          "Nom",
          "Comment ça va ?",
          "Et toi ?"
        ],
        "explain": "\"Mahadsanid\" = thank you. The answer is \"Adaa mudan\" = you deserve it.",
        "explainFr": "« Mahadsanid » = merci. On répond « Adaa mudan » = c'est toi qui le mérites."
      },
      {
        "id": "so-l1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Somali?",
        "questionFr": "Comment dit-on « Bonjour » en somali ?",
        "correctAnswer": "Assalaamu calaykum",
        "options": [
          "Magacaa?",
          "Assalaamu calaykum",
          "Adiguna?",
          "Is ka warran?"
        ],
        "explain": "\"Assalaamu calaykum\" = peace be with you: hello, to anyone. The answer is \"Wacalaykum salaam\".",
        "explainFr": "« Assalaamu calaykum » = la paix soit avec vous : bonjour, à tout le monde. On répond « Wacalaykum salaam »."
      },
      {
        "id": "so-l1-q14",
        "type": "multiple-choice",
        "question": "What is Hodan telling you?",
        "questionFr": "Que te dit Hodan ?",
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
        "explain": "\"Magacaygu waa Hodan\" = my name is Hodan.",
        "explainFr": "« Magacaygu waa Hodan » = je m'appelle Hodan.",
        "talk": {
          "who": "ada",
          "line": "Magacaygu waa Hodan."
        }
      },
      {
        "id": "so-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Somali?",
        "questionFr": "Comment dit-on « Nom » en somali ?",
        "correctAnswer": "Magac",
        "options": [
          "Magac",
          "Is ka warran?",
          "Waan fiicnahay",
          "Assalaamu calaykum"
        ],
        "explain": "\"Magac\" = Name.",
        "explainFr": "« Magac » = Nom."
      },
      {
        "id": "so-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Somali?",
        "questionFr": "Comment dit-on « Je vais bien » en somali ?",
        "correctAnswer": "Waan fiicnahay",
        "options": [
          "Assalaamu calaykum",
          "Is ka warran?",
          "Mahadsanid",
          "Waan fiicnahay"
        ],
        "explain": "\"Waan\" = I (waa + aan), \"fiican\" = good: I am fine.",
        "explainFr": "« Waan » = je (waa + aan), « fiican » = bien : je vais bien."
      },
      {
        "id": "so-l1-q17",
        "type": "multiple-choice",
        "question": "In \"magacayga\", which part means \"my\"?",
        "questionFr": "Dans « magacayga », quelle partie veut dire « mon » ?",
        "correctAnswer": "-ayga",
        "options": [
          "-ayga",
          "magac",
          "ma-",
          "-aa"
        ],
        "explain": "\"Magac\" = name, \"-ayga\" = my: magacayga = my name. \"-aa\" = your: magacaa = your name. In Somali \"my\" is an ENDING, like Igbo (aha m).",
        "explainFr": "« Magac » = nom, « -ayga » = mon : magacayga = mon nom. « -aa » = ton : magacaa = ton nom. En somali, « mon » est une TERMINAISON."
      },
      {
        "id": "so-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Somali?",
        "questionFr": "Comment dit-on « Comment ça va ? » en somali ?",
        "correctAnswer": "Is ka warran?",
        "options": [
          "Waan fiicnahay",
          "Adiguna?",
          "Is ka warran?",
          "Mahadsanid"
        ],
        "explain": "\"Is ka warran?\" = give news of yourself: how are you? Somali \"you\" is the same for anyone.",
        "explainFr": "« Is ka warran ? » = donne de tes nouvelles : comment ça va ? Le « tu » somali est le même pour tout le monde."
      },
      {
        "id": "so-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"And you?\" in Somali?",
        "questionFr": "Comment dit-on « Et toi ? » en somali ?",
        "correctAnswer": "Adiguna?",
        "options": [
          "Adiguna?",
          "Magac",
          "Magacaa?",
          "Assalaamu calaykum"
        ],
        "explain": "\"Waan fiicnahay, adiguna?\" = I am fine, and you? (adiga = you, -na = and)",
        "explainFr": "« Waan fiicnahay, adiguna ? » = je vais bien, et toi ?"
      },
      {
        "id": "so-l1-q20",
        "type": "multiple-choice",
        "question": "Hodan gives you a banana. What do you say?",
        "questionFr": "Hodan te donne une banane. Que dis-tu ?",
        "correctAnswer": "Mahadsanid",
        "options": [
          "Mahadsanid",
          "Assalaamu calaykum",
          "Waan fiicnahay",
          "Is ka warran"
        ],
        "talk": {
          "who": "ada",
          "line": "Qaado!",
          "reply": "Mahadsanid!"
        }
      }
    ]
  },
  {
    "id": "so-lesson-2",
    "stageId": "somali-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "In Hodan's room: open, close, light",
    "titleFr": "Dans la chambre de Hodan : ouvrir, fermer, allumer",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"Albaab\" mean?",
        "questionFr": "Que veut dire « Albaab » ?",
        "correctAnswer": "Door",
        "options": [
          "House, home",
          "Switch on, light",
          "Door",
          "Please"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Maison",
          "Allume",
          "Porte",
          "S'il te plaît"
        ],
        "explain": "\"Albaab\" = Door.",
        "explainFr": "« Albaab » = Porte."
      },
      {
        "id": "so-l2-q2",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Fadlan, xir albaabka\" = please, close the door.",
        "explainFr": "« Fadlan, xir albaabka » = ferme la porte, s'il te plaît.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Fadlan, xir albaabka."
        }
      },
      {
        "id": "so-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"Nal\" mean?",
        "questionFr": "Que veut dire « Nal » ?",
        "correctAnswer": "Light, lamp",
        "options": [
          "Light, lamp",
          "Please",
          "House, home",
          "Put out the light"
        ],
        "correctAnswerFr": "Lumière, lampe",
        "optionsFr": [
          "Lumière, lampe",
          "S'il te plaît",
          "Maison",
          "Éteins la lumière"
        ],
        "explain": "\"Nal\" = Light, lamp.",
        "explainFr": "« Nal » = Lumière, lampe."
      },
      {
        "id": "so-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"Guri\" mean?",
        "questionFr": "Que veut dire « Guri » ?",
        "correctAnswer": "House, home",
        "options": [
          "Door",
          "Please",
          "Put out the light",
          "House, home"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Porte",
          "S'il te plaît",
          "Éteins la lumière",
          "Maison"
        ],
        "explain": "\"Guri\" = House, home.",
        "explainFr": "« Guri » = Maison."
      },
      {
        "id": "so-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"Fur\" mean?",
        "questionFr": "Que veut dire « Fur » ?",
        "correctAnswer": "Open",
        "options": [
          "Open",
          "House, home",
          "Door",
          "Switch on, light"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Ouvre",
          "Maison",
          "Porte",
          "Allume"
        ],
        "explain": "\"Fur\" = open! Somali commands are the bare verb.",
        "explainFr": "« Fur » = ouvre ! Les ordres somalis sont le verbe tout seul."
      },
      {
        "id": "so-l2-q6",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Dami nalka\" = put out the light.",
        "explainFr": "« Dami nalka » = éteins la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Dami nalka."
        }
      },
      {
        "id": "so-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"Xir albaabka\" mean?",
        "questionFr": "Que veut dire « Xir albaabka » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Please",
          "Open",
          "House, home",
          "Close the door"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "S'il te plaît",
          "Ouvre",
          "Maison",
          "Ferme la porte"
        ],
        "explain": "\"Xir\" = close; \"albaabka\" = the door. The \"-ka\" ending = the.",
        "explainFr": "« Xir » = ferme ; « albaabka » = la porte. La terminaison « -ka » = le, la."
      },
      {
        "id": "so-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"Shid\" mean?",
        "questionFr": "Que veut dire « Shid » ?",
        "correctAnswer": "Switch on, light",
        "options": [
          "Put out the light",
          "Please",
          "Light, lamp",
          "Switch on, light"
        ],
        "correctAnswerFr": "Allume",
        "optionsFr": [
          "Éteins la lumière",
          "S'il te plaît",
          "Lumière, lampe",
          "Allume"
        ],
        "explain": "\"Shid\" = Switch on, light.",
        "explainFr": "« Shid » = Allume."
      },
      {
        "id": "so-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"Dami nalka\" mean?",
        "questionFr": "Que veut dire « Dami nalka » ?",
        "correctAnswer": "Put out the light",
        "options": [
          "Switch on, light",
          "Please",
          "Light, lamp",
          "Put out the light"
        ],
        "correctAnswerFr": "Éteins la lumière",
        "optionsFr": [
          "Allume",
          "S'il te plaît",
          "Lumière, lampe",
          "Éteins la lumière"
        ],
        "explain": "\"Dami\" = put out, switch off; \"nalka\" = the light.",
        "explainFr": "« Dami » = éteins ; « nalka » = la lumière."
      },
      {
        "id": "so-l2-q10",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Fur albaabka\" = open the door.",
        "explainFr": "« Fur albaabka » = ouvre la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Fadlan, fur albaabka."
        }
      },
      {
        "id": "so-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"Fadlan\" mean?",
        "questionFr": "Que veut dire « Fadlan » ?",
        "correctAnswer": "Please",
        "options": [
          "Switch on, light",
          "House, home",
          "Open",
          "Please"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "Allume",
          "Maison",
          "Ouvre",
          "S'il te plaît"
        ],
        "explain": "\"Fadlan\" = please. It comes first: fadlan, xir albaabka.",
        "explainFr": "« Fadlan » = s'il te plaît. Il vient en premier : fadlan, xir albaabka."
      },
      {
        "id": "so-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Somali?",
        "questionFr": "Comment dit-on « Ferme la porte » en somali ?",
        "correctAnswer": "Xir albaabka",
        "options": [
          "Dami nalka",
          "Xir albaabka",
          "Nal",
          "Guri"
        ],
        "explain": "\"Xir\" = close; \"albaabka\" = the door. The \"-ka\" ending = the.",
        "explainFr": "« Xir » = ferme ; « albaabka » = la porte. La terminaison « -ka » = le, la."
      },
      {
        "id": "so-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Switch on, light\" in Somali?",
        "questionFr": "Comment dit-on « Allume » en somali ?",
        "correctAnswer": "Shid",
        "options": [
          "Shid",
          "Albaab",
          "Guri",
          "Nal"
        ],
        "explain": "\"Shid\" = Switch on, light.",
        "explainFr": "« Shid » = Allume."
      },
      {
        "id": "so-l2-q14",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Shid nalka\" = switch on the light.",
        "explainFr": "« Shid nalka » = allume la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Shid nalka."
        }
      },
      {
        "id": "so-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Somali?",
        "questionFr": "Comment dit-on « Porte » en somali ?",
        "correctAnswer": "Albaab",
        "options": [
          "Albaab",
          "Guri",
          "Xir albaabka",
          "Shid"
        ],
        "explain": "\"Albaab\" = Door.",
        "explainFr": "« Albaab » = Porte."
      },
      {
        "id": "so-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Somali?",
        "questionFr": "Comment dit-on « Ouvre » en somali ?",
        "correctAnswer": "Fur",
        "options": [
          "Guri",
          "Albaab",
          "Fur",
          "Nal"
        ],
        "explain": "\"Fur\" = open! Somali commands are the bare verb.",
        "explainFr": "« Fur » = ouvre ! Les ordres somalis sont le verbe tout seul."
      },
      {
        "id": "so-l2-q17",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "The plain command: \"Xir albaabka!\" = close the door! \"Fadlan\" makes it polite.",
        "explainFr": "L'ordre simple : « Xir albaabka ! » = ferme la porte ! « Fadlan » le rend poli.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Xir albaabka."
        }
      },
      {
        "id": "so-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"House, home\" in Somali?",
        "questionFr": "Comment dit-on « Maison » en somali ?",
        "correctAnswer": "Guri",
        "options": [
          "Fadlan",
          "Nal",
          "Dami nalka",
          "Guri"
        ],
        "explain": "\"Guri\" = House, home.",
        "explainFr": "« Guri » = Maison."
      },
      {
        "id": "so-l2-q19",
        "type": "multiple-choice",
        "question": "Hodan says \"Mahadsanid!\" after you help her. What do you answer?",
        "questionFr": "Hodan dit « Mahadsanid ! » après ton aide. Que réponds-tu ?",
        "correctAnswer": "Adaa mudan",
        "options": [
          "Adaa mudan",
          "Assalaamu calaykum",
          "Is ka warran",
          "Dami nalka"
        ],
        "explain": "\"Adaa mudan\" = you deserve it: the usual answer to thank you.",
        "explainFr": "« Adaa mudan » = c'est toi qui le mérites : la réponse habituelle à merci.",
        "talk": {
          "who": "ada",
          "line": "Mahadsanid!",
          "reply": "Adaa mudan!"
        }
      },
      {
        "id": "so-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Light, lamp\" in Somali?",
        "questionFr": "Comment dit-on « Lumière, lampe » en somali ?",
        "correctAnswer": "Nal",
        "options": [
          "Nal",
          "Dami nalka",
          "Fur",
          "Albaab"
        ],
        "explain": "\"Nal\" = Light, lamp.",
        "explainFr": "« Nal » = Lumière, lampe."
      }
    ]
  },
  {
    "id": "so-lesson-3",
    "stageId": "somali-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Waa fiican, waan fahmay: the sounds of Somali",
    "titleFr": "Waa fiican, waan fahmay : les sons du somali",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-l3-q1",
        "type": "multiple-choice",
        "question": "How is \"x\" said, as in \"xir\" (close)?",
        "questionFr": "Comment se dit « x », comme dans « xir » (ferme) ?",
        "correctAnswer": "A breathy h from the throat",
        "options": [
          "A breathy h from the throat",
          "Like the x in box",
          "Like \"z\"",
          "It is silent"
        ],
        "correctAnswerFr": "Un h soufflé de la gorge",
        "optionsFr": [
          "Un h soufflé de la gorge",
          "Comme le x de « taxi »",
          "Comme « z »",
          "Il est muet"
        ],
        "explain": "x = a strong breathy h, as when you breathe on glasses: (breathy h)IR. And kh = the ch of loch, dh = a d with the tongue curled back.",
        "explainFr": "x = un h fort et soufflé, comme quand on souffle sur des lunettes. Et kh = la jota espagnole, dh = un d avec la langue recourbée."
      },
      {
        "id": "so-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"Waa fiican\" mean?",
        "questionFr": "Que veut dire « Waa fiican » ?",
        "correctAnswer": "It is good",
        "options": [
          "Slowly",
          "Milk",
          "Water",
          "It is good"
        ],
        "correctAnswerFr": "C'est bien",
        "optionsFr": [
          "Doucement",
          "Lait",
          "Eau",
          "C'est bien"
        ],
        "explain": "\"Fiican\" = good, \"waa\" = it is. The \"ii\" is long: fee-CHAN.",
        "explainFr": "« Fiican » = bon, « waa » = c'est. Le « ii » est long."
      },
      {
        "id": "so-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"Caano\" mean?",
        "questionFr": "Que veut dire « Caano » ?",
        "correctAnswer": "Milk",
        "options": [
          "It is good",
          "Slowly",
          "I understand",
          "Milk"
        ],
        "correctAnswerFr": "Lait",
        "optionsFr": [
          "C'est bien",
          "Doucement",
          "Je comprends",
          "Lait"
        ],
        "explain": "\"c\" is a sound from deep in the throat, like a soft gulp: (throat c)AA-no.",
        "explainFr": "« c » est un son du fond de la gorge, comme une petite déglutition."
      },
      {
        "id": "so-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"Biyo\" mean?",
        "questionFr": "Que veut dire « Biyo » ?",
        "correctAnswer": "Water",
        "options": [
          "It is good",
          "Water",
          "I understand",
          "Stand up"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "C'est bien",
          "Eau",
          "Je comprends",
          "Lève-toi"
        ],
        "explain": "\"Biyo\" = Water.",
        "explainFr": "« Biyo » = Eau."
      },
      {
        "id": "so-l3-q5",
        "type": "multiple-choice",
        "question": "What do double vowels mean in Somali, as in \"caano\" or \"fiican\"?",
        "questionFr": "Que veulent dire les voyelles doubles en somali, comme dans « caano » ?",
        "correctAnswer": "The sound is held longer",
        "options": [
          "The sound is held longer",
          "The word is shouted",
          "The letter is silent",
          "Nothing"
        ],
        "correctAnswerFr": "Le son est tenu plus longtemps",
        "optionsFr": [
          "Le son est tenu plus longtemps",
          "Le mot est crié",
          "La lettre est muette",
          "Rien"
        ],
        "explain": "\"caano\" (milk): the aa is long. Long and short vowels change words: dab (fire) has a short a.",
        "explainFr": "« caano » (lait) : le aa est long. Les voyelles longues et courtes changent les mots : dab (feu) a un a court."
      },
      {
        "id": "so-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"Kac\" mean?",
        "questionFr": "Que veut dire « Kac » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Stand up",
          "Milk",
          "Water",
          "It is good"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Lève-toi",
          "Lait",
          "Eau",
          "C'est bien"
        ],
        "explain": "\"Kac\" = Stand up.",
        "explainFr": "« Kac » = Lève-toi."
      },
      {
        "id": "so-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"Waan fahmay\" mean?",
        "questionFr": "Que veut dire « Waan fahmay » ?",
        "correctAnswer": "I understand",
        "options": [
          "Milk",
          "I do not understand",
          "It is good",
          "I understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Lait",
          "Je ne comprends pas",
          "C'est bien",
          "Je comprends"
        ],
        "explain": "\"Waan\" = I, \"fahmay\" = understood.",
        "explainFr": "« Waan » = je, « fahmay » = compris."
      },
      {
        "id": "so-l3-q8",
        "type": "multiple-choice",
        "question": "How do you say \"not\" with a Somali verb?",
        "questionFr": "Comment dit-on « ne ... pas » avec un verbe somali ?",
        "correctAnswer": "Put ma before the verb",
        "options": [
          "Put ma before the verb",
          "Put ma after the verb",
          "Say it louder",
          "Change nothing"
        ],
        "correctAnswerFr": "Mettre ma avant le verbe",
        "optionsFr": [
          "Mettre ma avant le verbe",
          "Mettre ma après le verbe",
          "Le dire plus fort",
          "Ne rien changer"
        ],
        "explain": "\"Waan fahmay\" = I understand, \"Ma fahmin\" = I do not understand.",
        "explainFr": "« Waan fahmay » = je comprends, « Ma fahmin » = je ne comprends pas."
      },
      {
        "id": "so-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"Ma fahmin\" mean?",
        "questionFr": "Que veut dire « Ma fahmin » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "I do not understand",
          "Say it again",
          "Stand up",
          "Slowly"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne comprends pas",
          "Répète",
          "Lève-toi",
          "Doucement"
        ],
        "explain": "\"Ma\" BEFORE the verb makes it \"not\": ma fahmin.",
        "explainFr": "« Ma » AVANT le verbe rend la phrase négative : ma fahmin."
      },
      {
        "id": "so-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"Ku celi\" mean?",
        "questionFr": "Que veut dire « Ku celi » ?",
        "correctAnswer": "Say it again",
        "options": [
          "Milk",
          "Slowly",
          "Say it again",
          "It is good"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Lait",
          "Doucement",
          "Répète",
          "C'est bien"
        ],
        "explain": "\"Ku celi\" = repeat it.",
        "explainFr": "« Ku celi » = répète-le."
      },
      {
        "id": "so-l3-q11",
        "type": "multiple-choice",
        "question": "In \"Waan fahmay\", what does \"waan\" mean?",
        "questionFr": "Dans « Waan fahmay », que veut dire « waan » ?",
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
        "explain": "\"Waan\" = waa + aan (I), before the verb: waan fahmay = I understand. \"Waad\" = you: waad fahantay = you understand.",
        "explainFr": "« Waan » = waa + aan (je), avant le verbe : waan fahmay = je comprends. « Waad » = tu."
      },
      {
        "id": "so-l3-q12",
        "type": "multiple-choice",
        "question": "What does \"Tartiib\" mean?",
        "questionFr": "Que veut dire « Tartiib » ?",
        "correctAnswer": "Slowly",
        "options": [
          "Milk",
          "Slowly",
          "Water",
          "It is good"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Lait",
          "Doucement",
          "Eau",
          "C'est bien"
        ],
        "explain": "\"Tartiib\" = Slowly.",
        "explainFr": "« Tartiib » = Doucement."
      },
      {
        "id": "so-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Somali?",
        "questionFr": "Comment dit-on « Lève-toi » en somali ?",
        "correctAnswer": "Kac",
        "options": [
          "Tartiib",
          "Ma fahmin",
          "Kac",
          "Ku celi"
        ],
        "explain": "\"Kac\" = Stand up.",
        "explainFr": "« Kac » = Lève-toi."
      },
      {
        "id": "so-l3-q14",
        "type": "multiple-choice",
        "question": "Which word means \"stand up\"?",
        "questionFr": "Quel mot veut dire « lève-toi » ?",
        "correctAnswer": "Kac",
        "options": [
          "Kac",
          "Fur",
          "Xir",
          "Shid"
        ]
      },
      {
        "id": "so-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Somali?",
        "questionFr": "Comment dit-on « Je comprends » en somali ?",
        "correctAnswer": "Waan fahmay",
        "options": [
          "Waan fahmay",
          "Ma fahmin",
          "Waa fiican",
          "Ku celi"
        ],
        "explain": "\"Waan\" = I, \"fahmay\" = understood.",
        "explainFr": "« Waan » = je, « fahmay » = compris."
      },
      {
        "id": "so-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Somali?",
        "questionFr": "Comment dit-on « Eau » en somali ?",
        "correctAnswer": "Biyo",
        "options": [
          "Caano",
          "Tartiib",
          "Kac",
          "Biyo"
        ],
        "explain": "\"Biyo\" = Water.",
        "explainFr": "« Biyo » = Eau."
      },
      {
        "id": "so-l3-q17",
        "type": "multiple-choice",
        "question": "Hodan speaks too fast. What do you say?",
        "questionFr": "Hodan parle trop vite. Que dis-tu ?",
        "correctAnswer": "Fadlan, ku celi",
        "options": [
          "Fadlan, ku celi",
          "Waan fahmay",
          "Assalaamu calaykum",
          "Mahadsanid"
        ],
        "explain": "\"Fadlan, ku celi\" = please say it again. Add \"tartiib\" = slowly.",
        "explainFr": "« Fadlan, ku celi » = répète, s'il te plaît. Ajoute « tartiib » = doucement.",
        "talk": {
          "who": "ada",
          "line": "Assalaamu calaykum! Is ka warran? Magacaa?"
        }
      },
      {
        "id": "so-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"It is good\" in Somali?",
        "questionFr": "Comment dit-on « C'est bien » en somali ?",
        "correctAnswer": "Waa fiican",
        "options": [
          "Caano",
          "Ku celi",
          "Waa fiican",
          "Biyo"
        ],
        "explain": "\"Fiican\" = good, \"waa\" = it is. The \"ii\" is long: fee-CHAN.",
        "explainFr": "« Fiican » = bon, « waa » = c'est. Le « ii » est long."
      },
      {
        "id": "so-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Milk\" in Somali?",
        "questionFr": "Comment dit-on « Lait » en somali ?",
        "correctAnswer": "Caano",
        "options": [
          "Ku celi",
          "Ma fahmin",
          "Tartiib",
          "Caano"
        ],
        "explain": "\"c\" is a sound from deep in the throat, like a soft gulp: (throat c)AA-no.",
        "explainFr": "« c » est un son du fond de la gorge, comme une petite déglutition."
      },
      {
        "id": "so-l3-q20",
        "type": "multiple-choice",
        "question": "Cabdi explains, and now you understand. What do you say?",
        "questionFr": "Cabdi explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Waan fahmay",
        "options": [
          "Waan fahmay",
          "Ma fahmin",
          "Ku celi",
          "Assalaamu calaykum"
        ]
      }
    ]
  },
  {
    "id": "so-lesson-4",
    "stageId": "somali-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Suuqu xaggee buu yaal? Finding the way",
    "titleFr": "Suuqu xaggee buu yaal ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-l4-q1",
        "type": "multiple-choice",
        "question": "Cabdi is lost. What is he asking?",
        "questionFr": "Cabdi est perdu. Que demande-t-il ?",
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
        "explain": "\"Suuqu xaggee buu yaal?\" = where is the market? (xaggee = where)",
        "explainFr": "« Suuqu xaggee buu yaal ? » = où est le marché ? (xaggee = où)",
        "talk": {
          "who": "ugo",
          "line": "Suuqu xaggee buu yaal?"
        }
      },
      {
        "id": "so-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"Suuq\" mean?",
        "questionFr": "Que veut dire « Suuq » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Chair",
          "Left",
          "Right"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Chaise",
          "Gauche",
          "Droite"
        ],
        "explain": "\"Suuq\" = Market.",
        "explainFr": "« Suuq » = Marché."
      },
      {
        "id": "so-l4-q3",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Toos u soco\" = go straight: the market is ahead.",
        "explainFr": "« Toos u soco » = va tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Toos u soco!"
        }
      },
      {
        "id": "so-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"Dugsi\" mean?",
        "questionFr": "Que veut dire « Dugsi » ?",
        "correctAnswer": "School",
        "options": [
          "Market",
          "Right",
          "Left",
          "School"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Marché",
          "Droite",
          "Gauche",
          "École"
        ],
        "explain": "\"Dugsi\" = School.",
        "explainFr": "« Dugsi » = École."
      },
      {
        "id": "so-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"Midig\" mean?",
        "questionFr": "Que veut dire « Midig » ?",
        "correctAnswer": "Right",
        "options": [
          "Box, chest",
          "Left",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Coffre",
          "Gauche",
          "École",
          "Droite"
        ],
        "explain": "\"Midig u leexo\" = turn right.",
        "explainFr": "« Midig u leexo » = tourne à droite."
      },
      {
        "id": "so-l4-q6",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Midig u leexo\" = turn to the right: the school.",
        "explainFr": "« Midig u leexo » = tourne à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "Midig u leexo!"
        }
      },
      {
        "id": "so-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"Bidix\" mean?",
        "questionFr": "Que veut dire « Bidix » ?",
        "correctAnswer": "Left",
        "options": [
          "Left",
          "Right",
          "Go straight",
          "School"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Gauche",
          "Droite",
          "Va tout droit",
          "École"
        ],
        "explain": "\"Bidix u leexo\" = turn left.",
        "explainFr": "« Bidix u leexo » = tourne à gauche."
      },
      {
        "id": "so-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"Toos u soco\" mean?",
        "questionFr": "Que veut dire « Toos u soco » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Left",
          "Market",
          "Go straight",
          "Right"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Gauche",
          "Marché",
          "Va tout droit",
          "Droite"
        ],
        "explain": "\"Toos\" = straight, \"soco\" = walk: go straight on.",
        "explainFr": "« Toos » = droit, « soco » = marche : va tout droit."
      },
      {
        "id": "so-l4-q9",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Bidix u leexo\" = turn to the left: home.",
        "explainFr": "« Bidix u leexo » = tourne à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Bidix u leexo!"
        }
      },
      {
        "id": "so-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"Kursi\" mean?",
        "questionFr": "Que veut dire « Kursi » ?",
        "correctAnswer": "Chair",
        "options": [
          "Go straight",
          "Chair",
          "Market",
          "Box, chest"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Va tout droit",
          "Chaise",
          "Marché",
          "Coffre"
        ],
        "explain": "\"Kursi\" = Chair.",
        "explainFr": "« Kursi » = Chaise."
      },
      {
        "id": "so-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"Sanduuq\" mean?",
        "questionFr": "Que veut dire « Sanduuq » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "Right",
          "Go straight",
          "Left"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Coffre",
          "Droite",
          "Va tout droit",
          "Gauche"
        ],
        "explain": "\"Sanduuq\" = Box, chest.",
        "explainFr": "« Sanduuq » = Coffre."
      },
      {
        "id": "so-l4-q12",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Dib u noqo\" = go back, return.",
        "explainFr": "« Dib u noqo » = fais demi-tour, reviens.",
        "place": {
          "kind": "road",
          "line": "Dib u noqo!"
        }
      },
      {
        "id": "so-l4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Somali?",
        "questionFr": "Comment dit-on « Droite » en somali ?",
        "correctAnswer": "Midig",
        "options": [
          "Suuq",
          "Bidix",
          "Midig",
          "Kursi"
        ],
        "explain": "\"Midig u leexo\" = turn right.",
        "explainFr": "« Midig u leexo » = tourne à droite."
      },
      {
        "id": "so-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Somali?",
        "questionFr": "Comment dit-on « Gauche » en somali ?",
        "correctAnswer": "Bidix",
        "options": [
          "Sanduuq",
          "Dugsi",
          "Bidix",
          "Suuq"
        ],
        "explain": "\"Bidix u leexo\" = turn left.",
        "explainFr": "« Bidix u leexo » = tourne à gauche."
      },
      {
        "id": "so-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Cabdi says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Cabdi. Touche où va le ballon.",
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
        "explain": "\"Dushiisa\" = on top of it: kursiga dushiisa = on the chair. (saar = put on, kubbad = ball)",
        "explainFr": "« Dushiisa » = dessus : kursiga dushiisa = sur la chaise. (saar = pose, kubbad = ballon)",
        "place": {
          "kind": "ball",
          "line": "Kubbadda saar kursiga dushiisa!"
        }
      },
      {
        "id": "so-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Somali?",
        "questionFr": "Comment dit-on « Marché » en somali ?",
        "correctAnswer": "Suuq",
        "options": [
          "Bidix",
          "Suuq",
          "Toos u soco",
          "Kursi"
        ],
        "explain": "\"Suuq\" = Market.",
        "explainFr": "« Suuq » = Marché."
      },
      {
        "id": "so-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Cabdi says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Cabdi. Touche où va le ballon.",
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
        "explain": "\"Hoostiisa\" = under it (hoos = below).",
        "explainFr": "« Hoostiisa » = dessous (hoos = en bas).",
        "place": {
          "kind": "ball",
          "line": "Kubbadda dhig kursiga hoostiisa!"
        }
      },
      {
        "id": "so-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Somali?",
        "questionFr": "Comment dit-on « École » en somali ?",
        "correctAnswer": "Dugsi",
        "options": [
          "Kursi",
          "Midig",
          "Bidix",
          "Dugsi"
        ],
        "explain": "\"Dugsi\" = School.",
        "explainFr": "« Dugsi » = École."
      },
      {
        "id": "so-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Cabdi says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Cabdi. Touche où va le ballon.",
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
        "explain": "\"Geli\" = put in: geli sanduuqa = put it in the box.",
        "explainFr": "« Geli » = mets dedans : geli sanduuqa = mets-le dans le coffre.",
        "place": {
          "kind": "ball",
          "line": "Kubbadda geli sanduuqa!"
        }
      },
      {
        "id": "so-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Cabdi says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Cabdi. Touche où va le ballon.",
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
        "explain": "\"Agtiisa\" = beside it (agta = the side, near).",
        "explainFr": "« Agtiisa » = à côté (agta = le côté, près).",
        "place": {
          "kind": "ball",
          "line": "Kubbadda dhig kursiga agtiisa!"
        }
      }
    ]
  },
  {
    "id": "so-lesson-5",
    "stageId": "somali-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-l5-q1",
        "type": "multiple-choice",
        "question": "What does \"Toos u soco\" mean?",
        "questionFr": "Que veut dire « Toos u soco » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Left",
          "Market",
          "Go straight",
          "Right"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Gauche",
          "Marché",
          "Va tout droit",
          "Droite"
        ],
        "explain": "\"Toos\" = straight, \"soco\" = walk: go straight on.",
        "explainFr": "« Toos » = droit, « soco » = marche : va tout droit."
      },
      {
        "id": "so-l5-q2",
        "type": "multiple-choice",
        "question": "What does \"Waan fiicnahay\" mean?",
        "questionFr": "Que veut dire « Waan fiicnahay » ?",
        "correctAnswer": "I am fine",
        "options": [
          "How are you?",
          "Hello",
          "Thank you",
          "I am fine"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Comment ça va ?",
          "Bonjour",
          "Merci",
          "Je vais bien"
        ],
        "explain": "\"Waan\" = I (waa + aan), \"fiican\" = good: I am fine.",
        "explainFr": "« Waan » = je (waa + aan), « fiican » = bien : je vais bien."
      },
      {
        "id": "so-l5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Somali?",
        "questionFr": "Comment dit-on « Je vais bien » en somali ?",
        "correctAnswer": "Waan fiicnahay",
        "options": [
          "Assalaamu calaykum",
          "Is ka warran?",
          "Mahadsanid",
          "Waan fiicnahay"
        ],
        "explain": "\"Waan\" = I (waa + aan), \"fiican\" = good: I am fine.",
        "explainFr": "« Waan » = je (waa + aan), « fiican » = bien : je vais bien."
      },
      {
        "id": "so-l5-q4",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Bidix u leexo\" = turn to the left: home.",
        "explainFr": "« Bidix u leexo » = tourne à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Bidix u leexo!"
        }
      },
      {
        "id": "so-l5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"not\" with a Somali verb?",
        "questionFr": "Comment dit-on « ne ... pas » avec un verbe somali ?",
        "correctAnswer": "Put ma before the verb",
        "options": [
          "Put ma before the verb",
          "Put ma after the verb",
          "Say it louder",
          "Change nothing"
        ],
        "correctAnswerFr": "Mettre ma avant le verbe",
        "optionsFr": [
          "Mettre ma avant le verbe",
          "Mettre ma après le verbe",
          "Le dire plus fort",
          "Ne rien changer"
        ],
        "explain": "\"Waan fahmay\" = I understand, \"Ma fahmin\" = I do not understand.",
        "explainFr": "« Waan fahmay » = je comprends, « Ma fahmin » = je ne comprends pas."
      },
      {
        "id": "so-l5-q6",
        "type": "multiple-choice",
        "question": "What does \"Magacaa?\" mean?",
        "questionFr": "Que veut dire « Magacaa? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "And you?",
          "What is your name?",
          "How are you?"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Et toi ?",
          "Comment tu t'appelles ?",
          "Comment ça va ?"
        ],
        "explain": "\"Magacaa?\" = your name? (magac = name, -aa = your)",
        "explainFr": "« Magacaa ? » = ton nom ? (magac = nom, -aa = ton)"
      },
      {
        "id": "so-l5-q7",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Shid nalka\" = switch on the light.",
        "explainFr": "« Shid nalka » = allume la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Shid nalka."
        }
      },
      {
        "id": "so-l5-q8",
        "type": "multiple-choice",
        "question": "What does \"Waa fiican\" mean?",
        "questionFr": "Que veut dire « Waa fiican » ?",
        "correctAnswer": "It is good",
        "options": [
          "Slowly",
          "Milk",
          "Water",
          "It is good"
        ],
        "correctAnswerFr": "C'est bien",
        "optionsFr": [
          "Doucement",
          "Lait",
          "Eau",
          "C'est bien"
        ],
        "explain": "\"Fiican\" = good, \"waa\" = it is. The \"ii\" is long: fee-CHAN.",
        "explainFr": "« Fiican » = bon, « waa » = c'est. Le « ii » est long."
      },
      {
        "id": "so-l5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Somali?",
        "questionFr": "Comment dit-on « Droite » en somali ?",
        "correctAnswer": "Midig",
        "options": [
          "Suuq",
          "Bidix",
          "Midig",
          "Kursi"
        ],
        "explain": "\"Midig u leexo\" = turn right.",
        "explainFr": "« Midig u leexo » = tourne à droite."
      },
      {
        "id": "so-l5-q10",
        "type": "multiple-choice",
        "question": "What does \"Ku celi\" mean?",
        "questionFr": "Que veut dire « Ku celi » ?",
        "correctAnswer": "Say it again",
        "options": [
          "Milk",
          "Slowly",
          "Say it again",
          "It is good"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Lait",
          "Doucement",
          "Répète",
          "C'est bien"
        ],
        "explain": "\"Ku celi\" = repeat it.",
        "explainFr": "« Ku celi » = répète-le."
      },
      {
        "id": "so-l5-q11",
        "type": "multiple-choice",
        "question": "What does \"Midig\" mean?",
        "questionFr": "Que veut dire « Midig » ?",
        "correctAnswer": "Right",
        "options": [
          "Box, chest",
          "Left",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Coffre",
          "Gauche",
          "École",
          "Droite"
        ],
        "explain": "\"Midig u leexo\" = turn right.",
        "explainFr": "« Midig u leexo » = tourne à droite."
      },
      {
        "id": "so-l5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"It is good\" in Somali?",
        "questionFr": "Comment dit-on « C'est bien » en somali ?",
        "correctAnswer": "Waa fiican",
        "options": [
          "Caano",
          "Ku celi",
          "Waa fiican",
          "Biyo"
        ],
        "explain": "\"Fiican\" = good, \"waa\" = it is. The \"ii\" is long: fee-CHAN.",
        "explainFr": "« Fiican » = bon, « waa » = c'est. Le « ii » est long."
      },
      {
        "id": "so-l5-q13",
        "type": "multiple-choice",
        "question": "What does \"Assalaamu calaykum\" mean?",
        "questionFr": "Que veut dire « Assalaamu calaykum » ?",
        "correctAnswer": "Hello",
        "options": [
          "Thank you",
          "Hello",
          "I am fine",
          "Name"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Merci",
          "Bonjour",
          "Je vais bien",
          "Nom"
        ],
        "explain": "\"Assalaamu calaykum\" = peace be with you: hello, to anyone. The answer is \"Wacalaykum salaam\".",
        "explainFr": "« Assalaamu calaykum » = la paix soit avec vous : bonjour, à tout le monde. On répond « Wacalaykum salaam »."
      },
      {
        "id": "so-l5-q14",
        "type": "multiple-choice",
        "question": "What does \"Waan fahmay\" mean?",
        "questionFr": "Que veut dire « Waan fahmay » ?",
        "correctAnswer": "I understand",
        "options": [
          "Milk",
          "I do not understand",
          "It is good",
          "I understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Lait",
          "Je ne comprends pas",
          "C'est bien",
          "Je comprends"
        ],
        "explain": "\"Waan\" = I, \"fahmay\" = understood.",
        "explainFr": "« Waan » = je, « fahmay » = compris."
      },
      {
        "id": "so-l5-q15",
        "type": "multiple-choice",
        "question": "What does \"Dami nalka\" mean?",
        "questionFr": "Que veut dire « Dami nalka » ?",
        "correctAnswer": "Put out the light",
        "options": [
          "Switch on, light",
          "Please",
          "Light, lamp",
          "Put out the light"
        ],
        "correctAnswerFr": "Éteins la lumière",
        "optionsFr": [
          "Allume",
          "S'il te plaît",
          "Lumière, lampe",
          "Éteins la lumière"
        ],
        "explain": "\"Dami\" = put out, switch off; \"nalka\" = the light.",
        "explainFr": "« Dami » = éteins ; « nalka » = la lumière."
      },
      {
        "id": "so-l5-q16",
        "type": "multiple-choice",
        "question": "What does \"Guri\" mean?",
        "questionFr": "Que veut dire « Guri » ?",
        "correctAnswer": "House, home",
        "options": [
          "Door",
          "Please",
          "Put out the light",
          "House, home"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Porte",
          "S'il te plaît",
          "Éteins la lumière",
          "Maison"
        ],
        "explain": "\"Guri\" = House, home.",
        "explainFr": "« Guri » = Maison."
      },
      {
        "id": "so-l5-q17",
        "type": "multiple-choice",
        "question": "In \"magacayga\", which part means \"my\"?",
        "questionFr": "Dans « magacayga », quelle partie veut dire « mon » ?",
        "correctAnswer": "-ayga",
        "options": [
          "-ayga",
          "magac",
          "ma-",
          "-aa"
        ],
        "explain": "\"Magac\" = name, \"-ayga\" = my: magacayga = my name. \"-aa\" = your: magacaa = your name. In Somali \"my\" is an ENDING, like Igbo (aha m).",
        "explainFr": "« Magac » = nom, « -ayga » = mon : magacayga = mon nom. « -aa » = ton : magacaa = ton nom. En somali, « mon » est une TERMINAISON."
      },
      {
        "id": "so-l5-q18",
        "type": "multiple-choice",
        "question": "What does \"Albaab\" mean?",
        "questionFr": "Que veut dire « Albaab » ?",
        "correctAnswer": "Door",
        "options": [
          "House, home",
          "Switch on, light",
          "Door",
          "Please"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Maison",
          "Allume",
          "Porte",
          "S'il te plaît"
        ],
        "explain": "\"Albaab\" = Door.",
        "explainFr": "« Albaab » = Porte."
      },
      {
        "id": "so-l5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Light, lamp\" in Somali?",
        "questionFr": "Comment dit-on « Lumière, lampe » en somali ?",
        "correctAnswer": "Nal",
        "options": [
          "Nal",
          "Dami nalka",
          "Fur",
          "Albaab"
        ],
        "explain": "\"Nal\" = Light, lamp.",
        "explainFr": "« Nal » = Lumière, lampe."
      },
      {
        "id": "so-l5-q20",
        "type": "multiple-choice",
        "question": "What does \"Sanduuq\" mean?",
        "questionFr": "Que veut dire « Sanduuq » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "Right",
          "Go straight",
          "Left"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Coffre",
          "Droite",
          "Va tout droit",
          "Gauche"
        ],
        "explain": "\"Sanduuq\" = Box, chest.",
        "explainFr": "« Sanduuq » = Coffre."
      }
    ]
  },
  {
    "id": "so-lesson-6",
    "stageId": "somali-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Subax wanaagsan! A day in the town",
    "titleFr": "Subax wanaagsan ! Une journée en ville",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Cabdi greets you. What does he say?",
        "questionFr": "7 h du matin. Cabdi te salue. Que dit-il ?",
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
        "explain": "\"Subax wanaagsan\" = good morning (subax = morning, wanaagsan = good). You answer the same: \"Subax wanaagsan!\"",
        "explainFr": "« Subax wanaagsan » = bonjour (subax = matin, wanaagsan = bon). Tu réponds pareil : « Subax wanaagsan ! »",
        "talk": {
          "who": "ugo",
          "line": "Subax wanaagsan!",
          "wave": true,
          "reply": "Subax wanaagsan!"
        }
      },
      {
        "id": "so-l6-q2",
        "type": "multiple-choice",
        "question": "What does \"Guri\" mean?",
        "questionFr": "Que veut dire « Guri » ?",
        "correctAnswer": "House, home",
        "options": [
          "Door",
          "Please",
          "Put out the light",
          "House, home"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Porte",
          "S'il te plaît",
          "Éteins la lumière",
          "Maison"
        ],
        "explain": "\"Guri\" = House, home.",
        "explainFr": "« Guri » = Maison."
      },
      {
        "id": "so-l6-q3",
        "type": "type-answer",
        "question": "Greet Cabdi in the morning.",
        "questionFr": "Salue Cabdi le matin.",
        "correctAnswer": "Subax wanaagsan",
        "explain": "\"Subax wanaagsan\" = good morning.",
        "explainFr": "« Subax wanaagsan » = bonjour (le matin)."
      },
      {
        "id": "so-l6-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Somali?",
        "questionFr": "Comment dit-on « Porte » en somali ?",
        "correctAnswer": "Albaab",
        "options": [
          "Albaab",
          "Guri",
          "Xir albaabka",
          "Shid"
        ],
        "explain": "\"Albaab\" = Door.",
        "explainFr": "« Albaab » = Porte."
      },
      {
        "id": "so-l6-q5",
        "type": "multiple-choice",
        "question": "2 pm. Hodan is back from the market. What does she say?",
        "questionFr": "14 h. Hodan revient du marché. Que dit-elle ?",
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
        "explain": "\"Galab wanaagsan\" = good afternoon (galab = the afternoon).",
        "explainFr": "« Galab wanaagsan » = bon après-midi (galab = l'après-midi).",
        "talk": {
          "who": "ada",
          "line": "Galab wanaagsan!",
          "wave": true,
          "reply": "Galab wanaagsan!"
        }
      },
      {
        "id": "so-l6-q6",
        "type": "multiple-choice",
        "question": "What does \"Nal\" mean?",
        "questionFr": "Que veut dire « Nal » ?",
        "correctAnswer": "Light, lamp",
        "options": [
          "Light, lamp",
          "Please",
          "House, home",
          "Put out the light"
        ],
        "correctAnswerFr": "Lumière, lampe",
        "optionsFr": [
          "Lumière, lampe",
          "S'il te plaît",
          "Maison",
          "Éteins la lumière"
        ],
        "explain": "\"Nal\" = Light, lamp.",
        "explainFr": "« Nal » = Lumière, lampe."
      },
      {
        "id": "so-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Cabdi at the well. What do you say?",
        "questionFr": "Tu bouscules Cabdi au puits. Que dis-tu ?",
        "correctAnswer": "Iga raali ahaw",
        "options": [
          "Iga raali ahaw",
          "Assalaamu calaykum",
          "Haa",
          "Aan tagno"
        ],
        "explain": "\"Iga raali ahaw\" = forgive me, excuse me: for your own mistake.",
        "explainFr": "« Iga raali ahaw » = pardonne-moi, excuse-moi : pour ta propre erreur."
      },
      {
        "id": "so-l6-q8",
        "type": "multiple-choice",
        "question": "What does \"Xir albaabka\" mean?",
        "questionFr": "Que veut dire « Xir albaabka » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Please",
          "Open",
          "House, home",
          "Close the door"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "S'il te plaît",
          "Ouvre",
          "Maison",
          "Ferme la porte"
        ],
        "explain": "\"Xir\" = close; \"albaabka\" = the door. The \"-ka\" ending = the.",
        "explainFr": "« Xir » = ferme ; « albaabka » = la porte. La terminaison « -ka » = le, la."
      },
      {
        "id": "so-l6-q9",
        "type": "multiple-choice",
        "question": "Hodan is thirsty. What does she ask?",
        "questionFr": "Hodan a soif. Que demande-t-elle ?",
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
        "explain": "\"Fadlan, biyo i sii\": biyo = water, i sii = give me.",
        "explainFr": "« Fadlan, biyo i sii » : biyo = eau, i sii = donne-moi.",
        "talk": {
          "who": "ada",
          "line": "Fadlan, biyo i sii.",
          "reply": "Mahadsanid!"
        }
      },
      {
        "id": "so-l6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Somali?",
        "questionFr": "Comment dit-on « Ouvre » en somali ?",
        "correctAnswer": "Fur",
        "options": [
          "Guri",
          "Albaab",
          "Fur",
          "Nal"
        ],
        "explain": "\"Fur\" = open! Somali commands are the bare verb.",
        "explainFr": "« Fur » = ouvre ! Les ordres somalis sont le verbe tout seul."
      },
      {
        "id": "so-l6-q11",
        "type": "type-answer",
        "question": "Hodan shares her dates with you. Type thank you.",
        "questionFr": "Hodan partage ses dattes avec toi. Écris merci.",
        "correctAnswer": "Mahadsanid",
        "explain": "\"Mahadsanid\" = thank you; \"Aad baad u mahadsantahay\" = thank you very much.",
        "explainFr": "« Mahadsanid » = merci."
      },
      {
        "id": "so-l6-q12",
        "type": "multiple-choice",
        "question": "What does \"Dami nalka\" mean?",
        "questionFr": "Que veut dire « Dami nalka » ?",
        "correctAnswer": "Put out the light",
        "options": [
          "Switch on, light",
          "Please",
          "Light, lamp",
          "Put out the light"
        ],
        "correctAnswerFr": "Éteins la lumière",
        "optionsFr": [
          "Allume",
          "S'il te plaît",
          "Lumière, lampe",
          "Éteins la lumière"
        ],
        "explain": "\"Dami\" = put out, switch off; \"nalka\" = the light.",
        "explainFr": "« Dami » = éteins ; « nalka » = la lumière."
      },
      {
        "id": "so-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Awoowe Nuur, the grandfather, greets you. What does he say?",
        "questionFr": "18 h. Awoowe Nuur, le grand-père, te salue. Que dit-il ?",
        "correctAnswer": "Good evening! Is it peace?",
        "options": [
          "Good evening! Is it peace?",
          "Good night, my friend",
          "Thank you, my father",
          "Welcome to my house"
        ],
        "correctAnswerFr": "Bonsoir ! Tout va bien ?",
        "optionsFr": [
          "Bonsoir ! Tout va bien ?",
          "Bonne nuit, mon ami",
          "Merci, mon père",
          "Bienvenue chez moi"
        ],
        "explain": "\"Fiid wanaagsan! Ma nabad baa?\" = good evening, is it peace? You answer \"Waa nabad, Awoowe!\"",
        "explainFr": "« Fiid wanaagsan ! Ma nabad baa ? » = bonsoir, tout va bien ? Tu réponds « Waa nabad, Awoowe ! »",
        "talk": {
          "who": "elder",
          "line": "Fiid wanaagsan! Ma nabad baa?",
          "wave": true,
          "reply": "Waa nabad, Awoowe!"
        }
      },
      {
        "id": "so-l6-q14",
        "type": "multiple-choice",
        "question": "What does \"Dugsi\" mean?",
        "questionFr": "Que veut dire « Dugsi » ?",
        "correctAnswer": "School",
        "options": [
          "Market",
          "Right",
          "Left",
          "School"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Marché",
          "Droite",
          "Gauche",
          "École"
        ],
        "explain": "\"Dugsi\" = School.",
        "explainFr": "« Dugsi » = École."
      },
      {
        "id": "so-l6-q15",
        "type": "multiple-choice",
        "question": "Cabdi is going to bed. What do you wish him?",
        "questionFr": "Cabdi va se coucher. Que lui souhaites-tu ?",
        "correctAnswer": "Habeen wanaagsan",
        "options": [
          "Subax wanaagsan",
          "Galab wanaagsan",
          "Fiid wanaagsan",
          "Habeen wanaagsan"
        ],
        "explain": "Subax wanaagsan = morning, Galab wanaagsan = afternoon, Fiid wanaagsan = evening, Habeen wanaagsan = good night.",
        "explainFr": "Subax wanaagsan = le matin, Galab wanaagsan = l'après-midi, Fiid wanaagsan = le soir, Habeen wanaagsan = bonne nuit."
      },
      {
        "id": "so-l6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Somali?",
        "questionFr": "Comment dit-on « Droite » en somali ?",
        "correctAnswer": "Midig",
        "options": [
          "Suuq",
          "Bidix",
          "Midig",
          "Kursi"
        ],
        "explain": "\"Midig u leexo\" = turn right.",
        "explainFr": "« Midig u leexo » = tourne à droite."
      },
      {
        "id": "so-l6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Somali?",
        "questionFr": "Comment dit-on « Gauche » en somali ?",
        "correctAnswer": "Bidix",
        "options": [
          "Sanduuq",
          "Dugsi",
          "Bidix",
          "Suuq"
        ],
        "explain": "\"Bidix u leexo\" = turn left.",
        "explainFr": "« Bidix u leexo » = tourne à gauche."
      },
      {
        "id": "so-l6-q18",
        "type": "multiple-choice",
        "question": "9 pm. Hodan goes home to sleep. What does she say?",
        "questionFr": "21 h. Hodan rentre dormir. Que dit-elle ?",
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
        "explain": "\"Habeen wanaagsan\" = good night. You answer \"Adigana sidoo kale!\" = you too.",
        "explainFr": "« Habeen wanaagsan » = bonne nuit. Tu réponds « Adigana sidoo kale ! » = toi aussi.",
        "talk": {
          "who": "ada",
          "line": "Habeen wanaagsan!",
          "wave": true,
          "reply": "Adigana sidoo kale!"
        }
      },
      {
        "id": "so-l6-q19",
        "type": "type-answer",
        "question": "Answer Hodan: tell her you are fine.",
        "questionFr": "Réponds à Hodan : dis-lui que tu vas bien.",
        "correctAnswer": "Waan fiicnahay",
        "explain": "\"Waan fiicnahay\" = I am fine. You can add \"adiguna?\" = and you?",
        "explainFr": "« Waan fiicnahay » = je vais bien. Tu peux ajouter « adiguna ? » = et toi ?"
      },
      {
        "id": "so-l6-q20",
        "type": "multiple-choice",
        "question": "Hodan says \"Ilaa berri.\" What does it mean?",
        "questionFr": "Hodan dit « Ilaa berri. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Ilaa\" = until, \"berri\" = tomorrow: until tomorrow.",
        "explainFr": "« Ilaa » = jusqu'à, « berri » = demain : à demain.",
        "talk": {
          "who": "ada",
          "line": "Ilaa berri!",
          "wave": true,
          "reply": "Haa!"
        }
      }
    ]
  },
  {
    "id": "so-lesson-7",
    "stageId": "somali-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Awoowe Nuur's test",
    "titleFr": "L'épreuve d'Awoowe Nuur",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-l7-q1",
        "type": "type-answer",
        "question": "The grandfather tests you. Tell him YOUR name: \"Magacaygu waa…\"",
        "questionFr": "Le grand-père te met à l'épreuve. Dis-lui TON prénom : « Magacaygu waa… »",
        "correctAnswer": "Magacaygu waa …",
        "explain": "Magacaygu waa… = My name is …",
        "explainFr": "Magacaygu waa… = Je m'appelle …",
        "acceptPrefix": "Magacaygu waa",
        "talk": {
          "who": "elder",
          "line": "Assalaamu calaykum! Magacaa?",
          "wave": true,
          "reply": "Waa fiican, {name}!"
        }
      },
      {
        "id": "so-l7-m1",
        "type": "multiple-choice",
        "question": "In \"Waan fahmay\", what does \"waan\" mean?",
        "questionFr": "Dans « Waan fahmay », que veut dire « waan » ?",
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
        "explain": "\"Waan\" = waa + aan (I), before the verb: waan fahmay = I understand. \"Waad\" = you: waad fahantay = you understand.",
        "explainFr": "« Waan » = waa + aan (je), avant le verbe : waan fahmay = je comprends. « Waad » = tu."
      },
      {
        "id": "so-l7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Somali?",
        "questionFr": "Comment dit-on « Gauche » en somali ?",
        "correctAnswer": "Bidix",
        "options": [
          "Sanduuq",
          "Dugsi",
          "Bidix",
          "Suuq"
        ],
        "explain": "\"Bidix u leexo\" = turn left.",
        "explainFr": "« Bidix u leexo » = tourne à gauche."
      },
      {
        "id": "so-l7-m3",
        "type": "multiple-choice",
        "question": "What does \"Waan fiicnahay\" mean?",
        "questionFr": "Que veut dire « Waan fiicnahay » ?",
        "correctAnswer": "I am fine",
        "options": [
          "How are you?",
          "Hello",
          "Thank you",
          "I am fine"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Comment ça va ?",
          "Bonjour",
          "Merci",
          "Je vais bien"
        ],
        "explain": "\"Waan\" = I (waa + aan), \"fiican\" = good: I am fine.",
        "explainFr": "« Waan » = je (waa + aan), « fiican » = bien : je vais bien."
      },
      {
        "id": "so-l7-m4",
        "type": "multiple-choice",
        "question": "You bump into Cabdi at the well. What do you say?",
        "questionFr": "Tu bouscules Cabdi au puits. Que dis-tu ?",
        "correctAnswer": "Iga raali ahaw",
        "options": [
          "Iga raali ahaw",
          "Assalaamu calaykum",
          "Haa",
          "Aan tagno"
        ],
        "explain": "\"Iga raali ahaw\" = forgive me, excuse me: for your own mistake.",
        "explainFr": "« Iga raali ahaw » = pardonne-moi, excuse-moi : pour ta propre erreur."
      },
      {
        "id": "so-l7-m5",
        "type": "multiple-choice",
        "question": "What does \"Suuq\" mean?",
        "questionFr": "Que veut dire « Suuq » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Chair",
          "Left",
          "Right"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Chaise",
          "Gauche",
          "Droite"
        ],
        "explain": "\"Suuq\" = Market.",
        "explainFr": "« Suuq » = Marché."
      },
      {
        "id": "so-l7-m6",
        "type": "multiple-choice",
        "question": "What does \"Bidix\" mean?",
        "questionFr": "Que veut dire « Bidix » ?",
        "correctAnswer": "Left",
        "options": [
          "Left",
          "Right",
          "Go straight",
          "School"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Gauche",
          "Droite",
          "Va tout droit",
          "École"
        ],
        "explain": "\"Bidix u leexo\" = turn left.",
        "explainFr": "« Bidix u leexo » = tourne à gauche."
      },
      {
        "id": "so-l7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Somali?",
        "questionFr": "Comment dit-on « Bonjour » en somali ?",
        "correctAnswer": "Assalaamu calaykum",
        "options": [
          "Magacaa?",
          "Assalaamu calaykum",
          "Adiguna?",
          "Is ka warran?"
        ],
        "explain": "\"Assalaamu calaykum\" = peace be with you: hello, to anyone. The answer is \"Wacalaykum salaam\".",
        "explainFr": "« Assalaamu calaykum » = la paix soit avec vous : bonjour, à tout le monde. On répond « Wacalaykum salaam »."
      },
      {
        "id": "so-l7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Somali?",
        "questionFr": "Comment dit-on « Ouvre » en somali ?",
        "correctAnswer": "Fur",
        "options": [
          "Guri",
          "Albaab",
          "Fur",
          "Nal"
        ],
        "explain": "\"Fur\" = open! Somali commands are the bare verb.",
        "explainFr": "« Fur » = ouvre ! Les ordres somalis sont le verbe tout seul."
      },
      {
        "id": "so-l7-m9",
        "type": "multiple-choice",
        "question": "What does \"Fur\" mean?",
        "questionFr": "Que veut dire « Fur » ?",
        "correctAnswer": "Open",
        "options": [
          "Open",
          "House, home",
          "Door",
          "Switch on, light"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Ouvre",
          "Maison",
          "Porte",
          "Allume"
        ],
        "explain": "\"Fur\" = open! Somali commands are the bare verb.",
        "explainFr": "« Fur » = ouvre ! Les ordres somalis sont le verbe tout seul."
      },
      {
        "id": "so-l7-m10",
        "type": "multiple-choice",
        "question": "What does \"Sanduuq\" mean?",
        "questionFr": "Que veut dire « Sanduuq » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "Right",
          "Go straight",
          "Left"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Coffre",
          "Droite",
          "Va tout droit",
          "Gauche"
        ],
        "explain": "\"Sanduuq\" = Box, chest.",
        "explainFr": "« Sanduuq » = Coffre."
      },
      {
        "id": "so-l7-m11",
        "type": "multiple-choice",
        "question": "What does \"Mahadsanid\" mean?",
        "questionFr": "Que veut dire « Mahadsanid » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Thank you",
          "Name",
          "How are you?",
          "And you?"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Merci",
          "Nom",
          "Comment ça va ?",
          "Et toi ?"
        ],
        "explain": "\"Mahadsanid\" = thank you. The answer is \"Adaa mudan\" = you deserve it.",
        "explainFr": "« Mahadsanid » = merci. On répond « Adaa mudan » = c'est toi qui le mérites."
      },
      {
        "id": "so-l7-m12",
        "type": "multiple-choice",
        "question": "How is \"x\" said, as in \"xir\" (close)?",
        "questionFr": "Comment se dit « x », comme dans « xir » (ferme) ?",
        "correctAnswer": "A breathy h from the throat",
        "options": [
          "A breathy h from the throat",
          "Like the x in box",
          "Like \"z\"",
          "It is silent"
        ],
        "correctAnswerFr": "Un h soufflé de la gorge",
        "optionsFr": [
          "Un h soufflé de la gorge",
          "Comme le x de « taxi »",
          "Comme « z »",
          "Il est muet"
        ],
        "explain": "x = a strong breathy h, as when you breathe on glasses: (breathy h)IR. And kh = the ch of loch, dh = a d with the tongue curled back.",
        "explainFr": "x = un h fort et soufflé, comme quand on souffle sur des lunettes. Et kh = la jota espagnole, dh = un d avec la langue recourbée."
      },
      {
        "id": "so-l7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"It is good\" in Somali?",
        "questionFr": "Comment dit-on « C'est bien » en somali ?",
        "correctAnswer": "Waa fiican",
        "options": [
          "Caano",
          "Ku celi",
          "Waa fiican",
          "Biyo"
        ],
        "explain": "\"Fiican\" = good, \"waa\" = it is. The \"ii\" is long: fee-CHAN.",
        "explainFr": "« Fiican » = bon, « waa » = c'est. Le « ii » est long."
      },
      {
        "id": "so-l7-m14",
        "type": "multiple-choice",
        "question": "What does \"Biyo\" mean?",
        "questionFr": "Que veut dire « Biyo » ?",
        "correctAnswer": "Water",
        "options": [
          "It is good",
          "Water",
          "I understand",
          "Stand up"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "C'est bien",
          "Eau",
          "Je comprends",
          "Lève-toi"
        ],
        "explain": "\"Biyo\" = Water.",
        "explainFr": "« Biyo » = Eau."
      },
      {
        "id": "so-l7-m15",
        "type": "multiple-choice",
        "question": "What does \"Guri\" mean?",
        "questionFr": "Que veut dire « Guri » ?",
        "correctAnswer": "House, home",
        "options": [
          "Door",
          "Please",
          "Put out the light",
          "House, home"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Porte",
          "S'il te plaît",
          "Éteins la lumière",
          "Maison"
        ],
        "explain": "\"Guri\" = House, home.",
        "explainFr": "« Guri » = Maison."
      },
      {
        "id": "so-l7-m16",
        "type": "multiple-choice",
        "question": "What does \"Albaab\" mean?",
        "questionFr": "Que veut dire « Albaab » ?",
        "correctAnswer": "Door",
        "options": [
          "House, home",
          "Switch on, light",
          "Door",
          "Please"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Maison",
          "Allume",
          "Porte",
          "S'il te plaît"
        ],
        "explain": "\"Albaab\" = Door.",
        "explainFr": "« Albaab » = Porte."
      },
      {
        "id": "so-l7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Somali?",
        "questionFr": "Comment dit-on « Porte » en somali ?",
        "correctAnswer": "Albaab",
        "options": [
          "Albaab",
          "Guri",
          "Xir albaabka",
          "Shid"
        ],
        "explain": "\"Albaab\" = Door.",
        "explainFr": "« Albaab » = Porte."
      },
      {
        "id": "so-l7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"And you?\" in Somali?",
        "questionFr": "Comment dit-on « Et toi ? » en somali ?",
        "correctAnswer": "Adiguna?",
        "options": [
          "Adiguna?",
          "Magac",
          "Magacaa?",
          "Assalaamu calaykum"
        ],
        "explain": "\"Waan fiicnahay, adiguna?\" = I am fine, and you? (adiga = you, -na = and)",
        "explainFr": "« Waan fiicnahay, adiguna ? » = je vais bien, et toi ?"
      },
      {
        "id": "so-l7-q20",
        "type": "multiple-choice",
        "question": "The grandfather is happy with you. What does \"Aad u fiican\" mean?",
        "questionFr": "Le grand-père est content. Que veut dire « Aad u fiican » ?",
        "correctAnswer": "Very good",
        "options": [
          "Very good",
          "Go home",
          "Sit down",
          "Come back tomorrow"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Très bien",
          "Rentre chez toi",
          "Assieds-toi",
          "Reviens demain"
        ],
        "explain": "\"Aad u\" = very, \"fiican\" = good. Now you are a child of the town: Ilmaha Magaalada!",
        "explainFr": "« Aad u » = très, « fiican » = bien. Te voilà enfant de la ville : Ilmaha Magaalada !",
        "talk": {
          "who": "elder",
          "line": "Aad u fiican!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "so-s1b-1",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Subax: the morning",
    "titleFr": "Subax : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn in the town. Cabdi comes out of his house. What does he ask?",
        "questionFr": "L'aube en ville. Cabdi sort de chez lui. Que demande-t-il ?",
        "correctAnswer": "Is it peace?",
        "options": [
          "Is it peace?",
          "Are you hungry?",
          "Where are you going?",
          "Who are you?"
        ],
        "correctAnswerFr": "Tout va bien ?",
        "optionsFr": [
          "Tout va bien ?",
          "Tu as faim ?",
          "Où vas-tu ?",
          "Qui es-tu ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Subax wanaagsan! Ma nabad baa?",
          "wave": true,
          "reply": "Waa nabad!"
        }
      },
      {
        "id": "so-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Subax\" mean?",
        "questionFr": "Que veut dire « Subax » ?",
        "correctAnswer": "Morning",
        "options": [
          "Very good",
          "Morning",
          "No",
          "It is peace (all is well)"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Très bien",
          "Le matin",
          "Non",
          "C'est la paix (tout va bien)"
        ],
        "explain": "\"Subax\" = Morning.",
        "explainFr": "« Subax » = Le matin."
      },
      {
        "id": "so-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ma nabad baa?\" mean?",
        "questionFr": "Que veut dire « Ma nabad baa? » ?",
        "correctAnswer": "Is it peace? (are you well?)",
        "options": [
          "No",
          "Very good",
          "Is it peace? (are you well?)",
          "It is peace (all is well)"
        ],
        "correctAnswerFr": "Tout va bien ?",
        "optionsFr": [
          "Non",
          "Très bien",
          "Tout va bien ?",
          "C'est la paix (tout va bien)"
        ],
        "explain": "\"Nabad\" = peace: \"Ma nabad baa?\" = is it peace? The everyday \"are you well?\".",
        "explainFr": "« Nabad » = paix : « Ma nabad baa ? » = est-ce la paix ? Le « ça va ? » de tous les jours."
      },
      {
        "id": "so-s1b1-q4",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Qorraxdu waa soo baxday\" = the sun is up. Dami nalka = put out the light.",
        "explainFr": "« Qorraxdu waa soo baxday » = le soleil est levé. Dami nalka = éteins la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Qorraxdu waa soo baxday. Dami nalka."
        }
      },
      {
        "id": "so-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Waa nabad\" mean?",
        "questionFr": "Que veut dire « Waa nabad » ?",
        "correctAnswer": "It is peace (all is well)",
        "options": [
          "No",
          "It is peace (all is well)",
          "Is it peace? (are you well?)",
          "Morning"
        ],
        "correctAnswerFr": "C'est la paix (tout va bien)",
        "optionsFr": [
          "Non",
          "C'est la paix (tout va bien)",
          "Tout va bien ?",
          "Le matin"
        ],
        "explain": "\"Waa nabad\" = It is peace (all is well).",
        "explainFr": "« Waa nabad » = C'est la paix (tout va bien)."
      },
      {
        "id": "so-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Aad u fiican\" mean?",
        "questionFr": "Que veut dire « Aad u fiican » ?",
        "correctAnswer": "Very good",
        "options": [
          "No",
          "It is peace (all is well)",
          "Very good",
          "Yes"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Non",
          "C'est la paix (tout va bien)",
          "Très bien",
          "Oui"
        ],
        "explain": "\"Aad u\" = very.",
        "explainFr": "« Aad u » = très."
      },
      {
        "id": "so-s1b1-q7",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Fadlan, fur albaabka."
        }
      },
      {
        "id": "so-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Maya\" mean?",
        "questionFr": "Que veut dire « Maya » ?",
        "correctAnswer": "No",
        "options": [
          "No",
          "Morning",
          "Very good",
          "Yes"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Non",
          "Le matin",
          "Très bien",
          "Oui"
        ],
        "explain": "\"Maya\" = No.",
        "explainFr": "« Maya » = Non."
      },
      {
        "id": "so-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Haa\" mean?",
        "questionFr": "Que veut dire « Haa » ?",
        "correctAnswer": "Yes",
        "options": [
          "Is it peace? (are you well?)",
          "Very good",
          "No",
          "Yes"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Tout va bien ?",
          "Très bien",
          "Non",
          "Oui"
        ],
        "explain": "\"Haa\" = Yes.",
        "explainFr": "« Haa » = Oui."
      },
      {
        "id": "so-s1b1-q10",
        "type": "multiple-choice",
        "question": "You did NOT sleep well. What can you answer?",
        "questionFr": "Tu n'as PAS bien dormi. Que peux-tu répondre ?",
        "correctAnswer": "Maya, si fiican uma seexan",
        "options": [
          "Maya, si fiican uma seexan",
          "Haa, waa nabad",
          "Mahadsanid",
          "Habeen wanaagsan"
        ],
        "explain": "\"Maya\" = no; \"uma seexan\" = I did not sleep (ma + verb = not); \"si fiican\" = well.",
        "explainFr": "« Maya » = non ; « uma seexan » = je n'ai pas dormi (ma + verbe = ne ... pas) ; « si fiican » = bien."
      },
      {
        "id": "so-s1b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"It is peace (all is well)\" in Somali?",
        "questionFr": "Comment dit-on « C'est la paix (tout va bien) » en somali ?",
        "correctAnswer": "Waa nabad",
        "options": [
          "Aad u fiican",
          "Waa nabad",
          "Haa",
          "Subax"
        ],
        "explain": "\"Waa nabad\" = It is peace (all is well).",
        "explainFr": "« Waa nabad » = C'est la paix (tout va bien)."
      },
      {
        "id": "so-s1b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Somali?",
        "questionFr": "Comment dit-on « Le matin » en somali ?",
        "correctAnswer": "Subax",
        "options": [
          "Subax",
          "Haa",
          "Aad u fiican",
          "Ma nabad baa?"
        ],
        "explain": "\"Subax\" = Morning.",
        "explainFr": "« Subax » = Le matin."
      },
      {
        "id": "so-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Subax wanaagsan! Fadhiiso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Subax wanaagsan! Fadhiiso. »",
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
        "explain": "The grandfather greets you and says \"Fadhiiso\" = sit down.",
        "explainFr": "Le grand-père te salue et dit « Fadhiiso » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Subax wanaagsan! Fadhiiso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Is it peace? (are you well?)\" in Somali?",
        "questionFr": "Comment dit-on « Tout va bien ? » en somali ?",
        "correctAnswer": "Ma nabad baa?",
        "options": [
          "Subax",
          "Aad u fiican",
          "Waa nabad",
          "Ma nabad baa?"
        ],
        "explain": "\"Nabad\" = peace: \"Ma nabad baa?\" = is it peace? The everyday \"are you well?\".",
        "explainFr": "« Nabad » = paix : « Ma nabad baa ? » = est-ce la paix ? Le « ça va ? » de tous les jours."
      },
      {
        "id": "so-s1b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Somali?",
        "questionFr": "Comment dit-on « Non » en somali ?",
        "correctAnswer": "Maya",
        "options": [
          "Aad u fiican",
          "Maya",
          "Ma nabad baa?",
          "Waa nabad"
        ],
        "explain": "\"Maya\" = No.",
        "explainFr": "« Maya » = Non."
      },
      {
        "id": "so-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the grandfather: very good.",
        "questionFr": "Réponds au grand-père : très bien.",
        "correctAnswer": "Aad u fiican",
        "talk": {
          "who": "elder",
          "line": "Maanta is ka warran?",
          "reply": "Waa fiican!"
        }
      },
      {
        "id": "so-s1b1-q17",
        "type": "type-answer",
        "question": "Type \"Is it peace? (are you well?)\" in Somali",
        "questionFr": "Écris « Tout va bien ? » en somali",
        "correctAnswer": "Ma nabad baa",
        "explain": "\"Nabad\" = peace: \"Ma nabad baa?\" = is it peace? The everyday \"are you well?\".",
        "explainFr": "« Nabad » = paix : « Ma nabad baa ? » = est-ce la paix ? Le « ça va ? » de tous les jours."
      },
      {
        "id": "so-s1b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Somali?",
        "questionFr": "Comment dit-on « Très bien » en somali ?",
        "correctAnswer": "Aad u fiican",
        "options": [
          "Subax",
          "Ma nabad baa?",
          "Aad u fiican",
          "Maya"
        ],
        "explain": "\"Aad u\" = very.",
        "explainFr": "« Aad u » = très."
      },
      {
        "id": "so-s1b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Somali?",
        "questionFr": "Comment dit-on « Oui » en somali ?",
        "correctAnswer": "Haa",
        "options": [
          "Aad u fiican",
          "Subax",
          "Haa",
          "Ma nabad baa?"
        ],
        "explain": "\"Haa\" = Yes.",
        "explainFr": "« Haa » = Oui."
      },
      {
        "id": "so-s1b1-q20",
        "type": "type-answer",
        "question": "Type \"Morning\" in Somali",
        "questionFr": "Écris « Le matin » en somali",
        "correctAnswer": "Subax",
        "explain": "\"Subax\" = Morning.",
        "explainFr": "« Subax » = Le matin."
      }
    ]
  },
  {
    "id": "so-s1b-2",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Duhur, galab: midday and afternoon",
    "titleFr": "Duhur, galab : midi et l'après-midi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1b2-q1",
        "type": "multiple-choice",
        "question": "Midday heat. Hodan comes in from the sun. What does she say?",
        "questionFr": "La chaleur de midi. Hodan rentre du soleil. Que dit-elle ?",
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
          "line": "Galab wanaagsan! Waa kulayl!",
          "wave": true,
          "reply": "Galab wanaagsan!"
        }
      },
      {
        "id": "so-s1b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Duhur\" mean?",
        "questionFr": "Que veut dire « Duhur » ?",
        "correctAnswer": "Midday",
        "options": [
          "It is hot",
          "Midday",
          "Good afternoon",
          "Bring water"
        ],
        "correctAnswerFr": "Midi",
        "optionsFr": [
          "Il fait chaud",
          "Midi",
          "Bon après-midi",
          "Apporte de l'eau"
        ],
        "explain": "\"Duhur\" = Midday.",
        "explainFr": "« Duhur » = Midi."
      },
      {
        "id": "so-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Galab wanaagsan\" mean?",
        "questionFr": "Que veut dire « Galab wanaagsan » ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Midday",
          "Bring water",
          "Come here",
          "Good afternoon"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Midi",
          "Apporte de l'eau",
          "Viens ici",
          "Bon après-midi"
        ],
        "explain": "\"Galab\" = the afternoon.",
        "explainFr": "« Galab » = l'après-midi."
      },
      {
        "id": "so-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Waa kulayl\" mean?",
        "questionFr": "Que veut dire « Waa kulayl » ?",
        "correctAnswer": "It is hot",
        "options": [
          "Come here",
          "It is hot",
          "Bring water",
          "Midday"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Apporte de l'eau",
          "Midi"
        ],
        "explain": "\"Waa kulayl\" = It is hot.",
        "explainFr": "« Waa kulayl » = Il fait chaud."
      },
      {
        "id": "so-s1b2-q5",
        "type": "multiple-choice",
        "question": "Awoowe Nuur sits in the shade. Cabdi says \"Awoowe, naso.\" What does it mean?",
        "questionFr": "Awoowe Nuur est à l'ombre. Cabdi dit « Awoowe, naso. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Naso\" = rest; \"Awoowe\" = grandfather.",
        "explainFr": "« Naso » = repose-toi ; « Awoowe » = grand-père."
      },
      {
        "id": "so-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Kaalay halkan\" mean?",
        "questionFr": "Que veut dire « Kaalay halkan » ?",
        "correctAnswer": "Come here",
        "options": [
          "Come here",
          "It is hot",
          "Good afternoon",
          "Rest"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Bon après-midi",
          "Repose-toi"
        ],
        "explain": "\"Kaalay\" = come (a command), \"halkan\" = here.",
        "explainFr": "« Kaalay » = viens, « halkan » = ici."
      },
      {
        "id": "so-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Biyo keen\" mean?",
        "questionFr": "Que veut dire « Biyo keen » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Bring water",
          "Come here",
          "Rest",
          "It is hot"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Apporte de l'eau",
          "Viens ici",
          "Repose-toi",
          "Il fait chaud"
        ],
        "explain": "\"Keen\" = bring.",
        "explainFr": "« Keen » = apporte."
      },
      {
        "id": "so-s1b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Naso\" mean?",
        "questionFr": "Que veut dire « Naso » ?",
        "correctAnswer": "Rest",
        "options": [
          "Rest",
          "Good afternoon",
          "Midday",
          "Bring water"
        ],
        "correctAnswerFr": "Repose-toi",
        "optionsFr": [
          "Repose-toi",
          "Bon après-midi",
          "Midi",
          "Apporte de l'eau"
        ],
        "explain": "\"Naso\" = Rest.",
        "explainFr": "« Naso » = Repose-toi."
      },
      {
        "id": "so-s1b2-q9",
        "type": "type-answer",
        "question": "Type \"Midday\" in Somali",
        "questionFr": "Écris « Midi » en somali",
        "correctAnswer": "Duhur",
        "explain": "\"Duhur\" = Midday.",
        "explainFr": "« Duhur » = Midi."
      },
      {
        "id": "so-s1b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Somali?",
        "questionFr": "Comment dit-on « Il fait chaud » en somali ?",
        "correctAnswer": "Waa kulayl",
        "options": [
          "Waa kulayl",
          "Naso",
          "Kaalay halkan",
          "Galab wanaagsan"
        ],
        "explain": "\"Waa kulayl\" = It is hot.",
        "explainFr": "« Waa kulayl » = Il fait chaud."
      },
      {
        "id": "so-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Kaalay halkan!\"",
        "questionFr": "Fais ce que dit Hodan : « Kaalay halkan! »",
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
        "explain": "\"Kaalay halkan\" = come here.",
        "explainFr": "« Kaalay halkan » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Kaalay halkan!",
          "npc": "woman"
        }
      },
      {
        "id": "so-s1b2-q12",
        "type": "type-answer",
        "question": "Type \"Good afternoon\" in Somali",
        "questionFr": "Écris « Bon après-midi » en somali",
        "correctAnswer": "Galab wanaagsan",
        "explain": "\"Galab\" = the afternoon.",
        "explainFr": "« Galab » = l'après-midi."
      },
      {
        "id": "so-s1b2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Somali?",
        "questionFr": "Comment dit-on « Viens ici » en somali ?",
        "correctAnswer": "Kaalay halkan",
        "options": [
          "Naso",
          "Kaalay halkan",
          "Galab wanaagsan",
          "Waa kulayl"
        ],
        "explain": "\"Kaalay\" = come (a command), \"halkan\" = here.",
        "explainFr": "« Kaalay » = viens, « halkan » = ici."
      },
      {
        "id": "so-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Fadlan, biyo keen.\"",
        "questionFr": "Fais ce que dit Hodan : « Fadlan, biyo keen. »",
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
        "explain": "\"Biyo keen\" = bring water.",
        "explainFr": "« Biyo keen » = apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, biyo keen.",
          "npc": "woman"
        }
      },
      {
        "id": "so-s1b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Somali?",
        "questionFr": "Comment dit-on « Repose-toi » en somali ?",
        "correctAnswer": "Naso",
        "options": [
          "Biyo keen",
          "Naso",
          "Galab wanaagsan",
          "Waa kulayl"
        ],
        "explain": "\"Naso\" = Rest.",
        "explainFr": "« Naso » = Repose-toi."
      },
      {
        "id": "so-s1b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Somali?",
        "questionFr": "Comment dit-on « Bon après-midi » en somali ?",
        "correctAnswer": "Galab wanaagsan",
        "options": [
          "Galab wanaagsan",
          "Kaalay halkan",
          "Duhur",
          "Biyo keen"
        ],
        "explain": "\"Galab\" = the afternoon.",
        "explainFr": "« Galab » = l'après-midi."
      },
      {
        "id": "so-s1b2-q17",
        "type": "multiple-choice",
        "question": "2 pm. You meet Cabdi in the street. Which greeting fits?",
        "questionFr": "14 h. Tu croises Cabdi dans la rue. Quelle salutation convient ?",
        "correctAnswer": "Galab wanaagsan",
        "options": [
          "Galab wanaagsan",
          "Subax wanaagsan",
          "Habeen wanaagsan",
          "Ilaa berri"
        ]
      },
      {
        "id": "so-s1b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Midday\" in Somali?",
        "questionFr": "Comment dit-on « Midi » en somali ?",
        "correctAnswer": "Duhur",
        "options": [
          "Biyo keen",
          "Naso",
          "Duhur",
          "Waa kulayl"
        ],
        "explain": "\"Duhur\" = Midday.",
        "explainFr": "« Duhur » = Midi."
      },
      {
        "id": "so-s1b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Somali?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en somali ?",
        "correctAnswer": "Biyo keen",
        "options": [
          "Galab wanaagsan",
          "Naso",
          "Biyo keen",
          "Kaalay halkan"
        ],
        "explain": "\"Keen\" = bring.",
        "explainFr": "« Keen » = apporte."
      },
      {
        "id": "so-s1b2-q20",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Somali",
        "questionFr": "Écris « Il fait chaud » en somali",
        "correctAnswer": "Waa kulayl",
        "explain": "\"Waa kulayl\" = It is hot.",
        "explainFr": "« Waa kulayl » = Il fait chaud."
      }
    ]
  },
  {
    "id": "so-s1b-3",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Fiid, habeen: evening and night",
    "titleFr": "Fiid, habeen : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Fiid\" mean?",
        "questionFr": "Que veut dire « Fiid » ?",
        "correctAnswer": "Evening",
        "options": [
          "You too",
          "Night",
          "It is dark",
          "Evening"
        ],
        "correctAnswerFr": "Le soir",
        "optionsFr": [
          "Toi aussi",
          "La nuit",
          "Il fait sombre",
          "Le soir"
        ],
        "explain": "\"Fiid\" = Evening.",
        "explainFr": "« Fiid » = Le soir."
      },
      {
        "id": "so-s1b3-q2",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Waa mugdi\" = it is dark. Shid nalka = switch on the light.",
        "explainFr": "« Waa mugdi » = il fait sombre. Shid nalka = allume la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Waa mugdi. Shid nalka."
        }
      },
      {
        "id": "so-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Habeen\" mean?",
        "questionFr": "Que veut dire « Habeen » ?",
        "correctAnswer": "Night",
        "options": [
          "Evening",
          "Good night",
          "You too",
          "Night"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "Le soir",
          "Bonne nuit",
          "Toi aussi",
          "La nuit"
        ],
        "explain": "\"Habeen\" = Night.",
        "explainFr": "« Habeen » = La nuit."
      },
      {
        "id": "so-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Habeen wanaagsan\" mean?",
        "questionFr": "Que veut dire « Habeen wanaagsan » ?",
        "correctAnswer": "Good night",
        "options": [
          "Evening",
          "You too",
          "Night",
          "Good night"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Le soir",
          "Toi aussi",
          "La nuit",
          "Bonne nuit"
        ],
        "explain": "\"Habeen wanaagsan\" = Good night.",
        "explainFr": "« Habeen wanaagsan » = Bonne nuit."
      },
      {
        "id": "so-s1b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Waa mugdi\" mean?",
        "questionFr": "Que veut dire « Waa mugdi » ?",
        "correctAnswer": "It is dark",
        "options": [
          "Evening",
          "I am tired",
          "It is dark",
          "You too"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Le soir",
          "Je suis fatigué",
          "Il fait sombre",
          "Toi aussi"
        ],
        "explain": "\"Waa mugdi\" = It is dark.",
        "explainFr": "« Waa mugdi » = Il fait sombre."
      },
      {
        "id": "so-s1b3-q6",
        "type": "multiple-choice",
        "question": "Cabdi yawns: \"Waan daalanahay.\" How is he?",
        "questionFr": "Cabdi bâille : « Waan daalanahay. » Comment va-t-il ?",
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
          "line": "Waan daalanahay."
        }
      },
      {
        "id": "so-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Waan daalanahay\" mean?",
        "questionFr": "Que veut dire « Waan daalanahay » ?",
        "correctAnswer": "I am tired",
        "options": [
          "Night",
          "It is dark",
          "I am tired",
          "Good night"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "La nuit",
          "Il fait sombre",
          "Je suis fatigué",
          "Bonne nuit"
        ],
        "explain": "\"Waan daalanahay\" = I am tired.",
        "explainFr": "« Waan daalanahay » = Je suis fatigué."
      },
      {
        "id": "so-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Adigana sidoo kale\" mean?",
        "questionFr": "Que veut dire « Adigana sidoo kale » ?",
        "correctAnswer": "You too",
        "options": [
          "I am tired",
          "You too",
          "Good night",
          "Night"
        ],
        "correctAnswerFr": "Toi aussi",
        "optionsFr": [
          "Je suis fatigué",
          "Toi aussi",
          "Bonne nuit",
          "La nuit"
        ],
        "explain": "\"Sidoo kale\" = also, the same way.",
        "explainFr": "« Sidoo kale » = aussi, pareil."
      },
      {
        "id": "so-s1b3-q9",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Habeen wanaagsan\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Habeen wanaagsan » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Xir albaabka. Habeen wanaagsan!"
        }
      },
      {
        "id": "so-s1b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Somali?",
        "questionFr": "Comment dit-on « La nuit » en somali ?",
        "correctAnswer": "Habeen",
        "options": [
          "Habeen wanaagsan",
          "Habeen",
          "Waan daalanahay",
          "Waa mugdi"
        ],
        "explain": "\"Habeen\" = Night.",
        "explainFr": "« Habeen » = La nuit."
      },
      {
        "id": "so-s1b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Somali?",
        "questionFr": "Comment dit-on « Le soir » en somali ?",
        "correctAnswer": "Fiid",
        "options": [
          "Waan daalanahay",
          "Fiid",
          "Adigana sidoo kale",
          "Waa mugdi"
        ],
        "explain": "\"Fiid\" = Evening.",
        "explainFr": "« Fiid » = Le soir."
      },
      {
        "id": "so-s1b3-q12",
        "type": "multiple-choice",
        "question": "Hodan says \"Habeen wanaagsan!\" What do you answer?",
        "questionFr": "Hodan dit « Habeen wanaagsan ! » Que réponds-tu ?",
        "correctAnswer": "Adigana sidoo kale",
        "options": [
          "Adigana sidoo kale",
          "Subax wanaagsan",
          "Galab wanaagsan",
          "Iga raali ahaw"
        ],
        "talk": {
          "who": "ada",
          "line": "Habeen wanaagsan!",
          "wave": true,
          "reply": "Adigana sidoo kale!"
        }
      },
      {
        "id": "so-s1b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Somali?",
        "questionFr": "Comment dit-on « Je suis fatigué » en somali ?",
        "correctAnswer": "Waan daalanahay",
        "options": [
          "Waan daalanahay",
          "Fiid",
          "Habeen wanaagsan",
          "Habeen"
        ],
        "explain": "\"Waan daalanahay\" = I am tired.",
        "explainFr": "« Waan daalanahay » = Je suis fatigué."
      },
      {
        "id": "so-s1b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Somali?",
        "questionFr": "Comment dit-on « Bonne nuit » en somali ?",
        "correctAnswer": "Habeen wanaagsan",
        "options": [
          "Habeen wanaagsan",
          "Habeen",
          "Fiid",
          "Waa mugdi"
        ],
        "explain": "\"Habeen wanaagsan\" = Good night.",
        "explainFr": "« Habeen wanaagsan » = Bonne nuit."
      },
      {
        "id": "so-s1b3-q15",
        "type": "type-answer",
        "question": "Type \"Good night\" in Somali",
        "questionFr": "Écris « Bonne nuit » en somali",
        "correctAnswer": "Habeen wanaagsan",
        "explain": "\"Habeen wanaagsan\" = Good night.",
        "explainFr": "« Habeen wanaagsan » = Bonne nuit."
      },
      {
        "id": "so-s1b3-q16",
        "type": "multiple-choice",
        "question": "6 pm. You meet Hodan at the well. What do you say?",
        "questionFr": "18 h. Tu croises Hodan au puits. Que dis-tu ?",
        "correctAnswer": "Fiid wanaagsan",
        "options": [
          "Subax wanaagsan",
          "Galab wanaagsan",
          "Fiid wanaagsan",
          "Habeen wanaagsan"
        ],
        "explain": "Evening: Fiid wanaagsan. Going to bed: Habeen wanaagsan.",
        "explainFr": "Le soir : Fiid wanaagsan. Au coucher : Habeen wanaagsan."
      },
      {
        "id": "so-s1b3-q17",
        "type": "type-answer",
        "question": "Type \"Evening\" in Somali",
        "questionFr": "Écris « Le soir » en somali",
        "correctAnswer": "Fiid",
        "explain": "\"Fiid\" = Evening.",
        "explainFr": "« Fiid » = Le soir."
      },
      {
        "id": "so-s1b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Somali?",
        "questionFr": "Comment dit-on « Il fait sombre » en somali ?",
        "correctAnswer": "Waa mugdi",
        "options": [
          "Waa mugdi",
          "Waan daalanahay",
          "Habeen wanaagsan",
          "Habeen"
        ],
        "explain": "\"Waa mugdi\" = It is dark.",
        "explainFr": "« Waa mugdi » = Il fait sombre."
      },
      {
        "id": "so-s1b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"You too\" in Somali?",
        "questionFr": "Comment dit-on « Toi aussi » en somali ?",
        "correctAnswer": "Adigana sidoo kale",
        "options": [
          "Habeen wanaagsan",
          "Fiid",
          "Adigana sidoo kale",
          "Habeen"
        ],
        "explain": "\"Sidoo kale\" = also, the same way.",
        "explainFr": "« Sidoo kale » = aussi, pareil."
      },
      {
        "id": "so-s1b3-q20",
        "type": "type-answer",
        "question": "Type \"Night\" in Somali",
        "questionFr": "Écris « La nuit » en somali",
        "correctAnswer": "Habeen",
        "explain": "\"Habeen\" = Night.",
        "explainFr": "« Habeen » = La nuit."
      }
    ]
  },
  {
    "id": "so-s1b-4",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Maanta, berri, shalay: today, tomorrow, yesterday",
    "titleFr": "Maanta, berri, shalay : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1b4-q1",
        "type": "multiple-choice",
        "question": "Cabdi says \"Ilaa berri!\" When will you meet?",
        "questionFr": "Cabdi dit « Ilaa berri ! » Quand vous verrez-vous ?",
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
        "explain": "\"Berri\" = tomorrow; \"ilaa\" = until.",
        "explainFr": "« Berri » = demain ; « ilaa » = jusqu'à.",
        "talk": {
          "who": "ugo",
          "line": "Ilaa berri!",
          "wave": true,
          "reply": "Haa!"
        }
      },
      {
        "id": "so-s1b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Maanta\" mean?",
        "questionFr": "Que veut dire « Maanta » ?",
        "correctAnswer": "Today",
        "options": [
          "Tomorrow",
          "Today",
          "Yesterday",
          "See you"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Hier",
          "À bientôt"
        ],
        "explain": "\"Maanta\" = Today.",
        "explainFr": "« Maanta » = Aujourd'hui."
      },
      {
        "id": "so-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Berri\" mean?",
        "questionFr": "Que veut dire « Berri » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Basket",
          "Let's go",
          "See you",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Panier",
          "Allons-y",
          "À bientôt",
          "Demain"
        ],
        "explain": "\"Berri\" = Tomorrow.",
        "explainFr": "« Berri » = Demain."
      },
      {
        "id": "so-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Shalay\" mean?",
        "questionFr": "Que veut dire « Shalay » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Yesterday",
          "See you",
          "Today",
          "Let's go"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Hier",
          "À bientôt",
          "Aujourd'hui",
          "Allons-y"
        ],
        "explain": "\"Shalay\" = Yesterday.",
        "explainFr": "« Shalay » = Hier."
      },
      {
        "id": "so-s1b4-q5",
        "type": "multiple-choice",
        "question": "\"Shalay ayaan suuqa tagay.\" When did it happen?",
        "questionFr": "« Shalay ayaan suuqa tagay. » Quand est-ce arrivé ?",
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
        "explain": "\"Shalay\" = yesterday; \"ayaan … tagay\" = I went; \"suuqa\" = the market.",
        "explainFr": "« Shalay » = hier ; « ayaan … tagay » = je suis allé ; « suuqa » = le marché."
      },
      {
        "id": "so-s1b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Is arag\" mean?",
        "questionFr": "Que veut dire « Is arag » ?",
        "correctAnswer": "See you",
        "options": [
          "Tomorrow",
          "Yesterday",
          "See you",
          "Let's go"
        ],
        "correctAnswerFr": "À bientôt",
        "optionsFr": [
          "Demain",
          "Hier",
          "À bientôt",
          "Allons-y"
        ],
        "explain": "\"Is arag\" = see each other: see you.",
        "explainFr": "« Is arag » = voyons-nous : à bientôt."
      },
      {
        "id": "so-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Aan tagno\" mean?",
        "questionFr": "Que veut dire « Aan tagno » ?",
        "correctAnswer": "Let's go",
        "options": [
          "Today",
          "Basket",
          "Let's go",
          "Tomorrow"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Aujourd'hui",
          "Panier",
          "Allons-y",
          "Demain"
        ],
        "explain": "\"Aan tagno\" = Let's go.",
        "explainFr": "« Aan tagno » = Allons-y."
      },
      {
        "id": "so-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Kolay\" mean?",
        "questionFr": "Que veut dire « Kolay » ?",
        "correctAnswer": "Basket",
        "options": [
          "Let's go",
          "Yesterday",
          "Basket",
          "Tomorrow"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Allons-y",
          "Hier",
          "Panier",
          "Demain"
        ],
        "explain": "\"Kolay\" = Basket.",
        "explainFr": "« Kolay » = Panier."
      },
      {
        "id": "so-s1b4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"See you\" in Somali?",
        "questionFr": "Comment dit-on « À bientôt » en somali ?",
        "correctAnswer": "Is arag",
        "options": [
          "Maanta",
          "Aan tagno",
          "Berri",
          "Is arag"
        ],
        "explain": "\"Is arag\" = see each other: see you.",
        "explainFr": "« Is arag » = voyons-nous : à bientôt."
      },
      {
        "id": "so-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Fadlan, kolayga qaado.\"",
        "questionFr": "Fais ce que dit Hodan : « Fadlan, kolayga qaado. »",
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
        "explain": "\"Qaado\" = take, \"kolayga\" = the basket.",
        "explainFr": "« Qaado » = prends, « kolayga » = le panier.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, kolayga qaado.",
          "npc": "woman"
        }
      },
      {
        "id": "so-s1b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Somali?",
        "questionFr": "Comment dit-on « Demain » en somali ?",
        "correctAnswer": "Berri",
        "options": [
          "Kolay",
          "Is arag",
          "Berri",
          "Shalay"
        ],
        "explain": "\"Berri\" = Tomorrow.",
        "explainFr": "« Berri » = Demain."
      },
      {
        "id": "so-s1b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Somali?",
        "questionFr": "Comment dit-on « Panier » en somali ?",
        "correctAnswer": "Kolay",
        "options": [
          "Kolay",
          "Shalay",
          "Berri",
          "Aan tagno"
        ],
        "explain": "\"Kolay\" = Basket.",
        "explainFr": "« Kolay » = Panier."
      },
      {
        "id": "so-s1b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Somali?",
        "questionFr": "Comment dit-on « Hier » en somali ?",
        "correctAnswer": "Shalay",
        "options": [
          "Is arag",
          "Maanta",
          "Kolay",
          "Shalay"
        ],
        "explain": "\"Shalay\" = Yesterday.",
        "explainFr": "« Shalay » = Hier."
      },
      {
        "id": "so-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Maanta",
        "options": [
          "Maanta",
          "Berri",
          "Shalay",
          "Habeen"
        ]
      },
      {
        "id": "so-s1b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Somali?",
        "questionFr": "Comment dit-on « Aujourd'hui » en somali ?",
        "correctAnswer": "Maanta",
        "options": [
          "Kolay",
          "Maanta",
          "Shalay",
          "Aan tagno"
        ],
        "explain": "\"Maanta\" = Today.",
        "explainFr": "« Maanta » = Aujourd'hui."
      },
      {
        "id": "so-s1b4-q16",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Somali",
        "questionFr": "Écris « Demain » en somali",
        "correctAnswer": "Berri",
        "explain": "\"Berri\" = Tomorrow.",
        "explainFr": "« Berri » = Demain."
      },
      {
        "id": "so-s1b4-q17",
        "type": "type-answer",
        "question": "Type \"Today\" in Somali",
        "questionFr": "Écris « Aujourd'hui » en somali",
        "correctAnswer": "Maanta",
        "explain": "\"Maanta\" = Today.",
        "explainFr": "« Maanta » = Aujourd'hui."
      },
      {
        "id": "so-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Cabdi says: \"Kac! Aan tagno.\"",
        "questionFr": "Fais ce que dit Cabdi : « Kac! Aan tagno. »",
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
        "explain": "\"Kac\" = stand up, \"aan tagno\" = let us go.",
        "explainFr": "« Kac » = lève-toi, « aan tagno » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Kac! Aan tagno.",
          "npc": "ugo"
        }
      },
      {
        "id": "so-s1b4-q19",
        "type": "type-answer",
        "question": "Type \"Yesterday\" in Somali",
        "questionFr": "Écris « Hier » en somali",
        "correctAnswer": "Shalay",
        "explain": "\"Shalay\" = Yesterday.",
        "explainFr": "« Shalay » = Hier."
      },
      {
        "id": "so-s1b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Somali?",
        "questionFr": "Comment dit-on « Allons-y » en somali ?",
        "correctAnswer": "Aan tagno",
        "options": [
          "Berri",
          "Aan tagno",
          "Kolay",
          "Shalay"
        ],
        "explain": "\"Aan tagno\" = Let's go.",
        "explainFr": "« Aan tagno » = Allons-y."
      }
    ]
  },
  {
    "id": "so-s1b-5",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1b5-q1",
        "type": "multiple-choice",
        "question": "\"Shalay ayaan suuqa tagay.\" When did it happen?",
        "questionFr": "« Shalay ayaan suuqa tagay. » Quand est-ce arrivé ?",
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
        "explain": "\"Shalay\" = yesterday; \"ayaan … tagay\" = I went; \"suuqa\" = the market.",
        "explainFr": "« Shalay » = hier ; « ayaan … tagay » = je suis allé ; « suuqa » = le marché."
      },
      {
        "id": "so-s1b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Subax\" mean?",
        "questionFr": "Que veut dire « Subax » ?",
        "correctAnswer": "Morning",
        "options": [
          "Very good",
          "Morning",
          "No",
          "It is peace (all is well)"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Très bien",
          "Le matin",
          "Non",
          "C'est la paix (tout va bien)"
        ],
        "explain": "\"Subax\" = Morning.",
        "explainFr": "« Subax » = Le matin."
      },
      {
        "id": "so-s1b5-q3",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Waa mugdi\" = it is dark. Shid nalka = switch on the light.",
        "explainFr": "« Waa mugdi » = il fait sombre. Shid nalka = allume la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Waa mugdi. Shid nalka."
        }
      },
      {
        "id": "so-s1b5-q4",
        "type": "type-answer",
        "question": "Type \"Is it peace? (are you well?)\" in Somali",
        "questionFr": "Écris « Tout va bien ? » en somali",
        "correctAnswer": "Ma nabad baa",
        "explain": "\"Nabad\" = peace: \"Ma nabad baa?\" = is it peace? The everyday \"are you well?\".",
        "explainFr": "« Nabad » = paix : « Ma nabad baa ? » = est-ce la paix ? Le « ça va ? » de tous les jours."
      },
      {
        "id": "so-s1b5-q5",
        "type": "multiple-choice",
        "question": "Awoowe Nuur sits in the shade. Cabdi says \"Awoowe, naso.\" What does it mean?",
        "questionFr": "Awoowe Nuur est à l'ombre. Cabdi dit « Awoowe, naso. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Naso\" = rest; \"Awoowe\" = grandfather.",
        "explainFr": "« Naso » = repose-toi ; « Awoowe » = grand-père."
      },
      {
        "id": "so-s1b5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Somali?",
        "questionFr": "Comment dit-on « Hier » en somali ?",
        "correctAnswer": "Shalay",
        "options": [
          "Is arag",
          "Maanta",
          "Kolay",
          "Shalay"
        ],
        "explain": "\"Shalay\" = Yesterday.",
        "explainFr": "« Shalay » = Hier."
      },
      {
        "id": "so-s1b5-q7",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Fadlan, fur albaabka."
        }
      },
      {
        "id": "so-s1b5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Somali?",
        "questionFr": "Comment dit-on « Panier » en somali ?",
        "correctAnswer": "Kolay",
        "options": [
          "Kolay",
          "Shalay",
          "Berri",
          "Aan tagno"
        ],
        "explain": "\"Kolay\" = Basket.",
        "explainFr": "« Kolay » = Panier."
      },
      {
        "id": "so-s1b5-q9",
        "type": "multiple-choice",
        "question": "What does \"Haa\" mean?",
        "questionFr": "Que veut dire « Haa » ?",
        "correctAnswer": "Yes",
        "options": [
          "Is it peace? (are you well?)",
          "Very good",
          "No",
          "Yes"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Tout va bien ?",
          "Très bien",
          "Non",
          "Oui"
        ],
        "explain": "\"Haa\" = Yes.",
        "explainFr": "« Haa » = Oui."
      },
      {
        "id": "so-s1b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Is it peace? (are you well?)\" in Somali?",
        "questionFr": "Comment dit-on « Tout va bien ? » en somali ?",
        "correctAnswer": "Ma nabad baa?",
        "options": [
          "Subax",
          "Aad u fiican",
          "Waa nabad",
          "Ma nabad baa?"
        ],
        "explain": "\"Nabad\" = peace: \"Ma nabad baa?\" = is it peace? The everyday \"are you well?\".",
        "explainFr": "« Nabad » = paix : « Ma nabad baa ? » = est-ce la paix ? Le « ça va ? » de tous les jours."
      },
      {
        "id": "so-s1b5-q11",
        "type": "multiple-choice",
        "question": "What does \"Is arag\" mean?",
        "questionFr": "Que veut dire « Is arag » ?",
        "correctAnswer": "See you",
        "options": [
          "Tomorrow",
          "Yesterday",
          "See you",
          "Let's go"
        ],
        "correctAnswerFr": "À bientôt",
        "optionsFr": [
          "Demain",
          "Hier",
          "À bientôt",
          "Allons-y"
        ],
        "explain": "\"Is arag\" = see each other: see you.",
        "explainFr": "« Is arag » = voyons-nous : à bientôt."
      },
      {
        "id": "so-s1b5-q12",
        "type": "type-answer",
        "question": "Type \"Good night\" in Somali",
        "questionFr": "Écris « Bonne nuit » en somali",
        "correctAnswer": "Habeen wanaagsan",
        "explain": "\"Habeen wanaagsan\" = Good night.",
        "explainFr": "« Habeen wanaagsan » = Bonne nuit."
      },
      {
        "id": "so-s1b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Midday\" in Somali?",
        "questionFr": "Comment dit-on « Midi » en somali ?",
        "correctAnswer": "Duhur",
        "options": [
          "Biyo keen",
          "Naso",
          "Duhur",
          "Waa kulayl"
        ],
        "explain": "\"Duhur\" = Midday.",
        "explainFr": "« Duhur » = Midi."
      },
      {
        "id": "so-s1b5-q14",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Fadlan, biyo keen.\"",
        "questionFr": "Fais ce que dit Hodan : « Fadlan, biyo keen. »",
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
        "explain": "\"Biyo keen\" = bring water.",
        "explainFr": "« Biyo keen » = apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, biyo keen.",
          "npc": "woman"
        }
      },
      {
        "id": "so-s1b5-q15",
        "type": "type-answer",
        "question": "Type \"Midday\" in Somali",
        "questionFr": "Écris « Midi » en somali",
        "correctAnswer": "Duhur",
        "explain": "\"Duhur\" = Midday.",
        "explainFr": "« Duhur » = Midi."
      },
      {
        "id": "so-s1b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Somali?",
        "questionFr": "Comment dit-on « Bon après-midi » en somali ?",
        "correctAnswer": "Galab wanaagsan",
        "options": [
          "Galab wanaagsan",
          "Kaalay halkan",
          "Duhur",
          "Biyo keen"
        ],
        "explain": "\"Galab\" = the afternoon.",
        "explainFr": "« Galab » = l'après-midi."
      },
      {
        "id": "so-s1b5-q17",
        "type": "multiple-choice",
        "question": "What does \"Habeen\" mean?",
        "questionFr": "Que veut dire « Habeen » ?",
        "correctAnswer": "Night",
        "options": [
          "Evening",
          "Good night",
          "You too",
          "Night"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "Le soir",
          "Bonne nuit",
          "Toi aussi",
          "La nuit"
        ],
        "explain": "\"Habeen\" = Night.",
        "explainFr": "« Habeen » = La nuit."
      },
      {
        "id": "so-s1b5-q18",
        "type": "multiple-choice",
        "question": "What does \"Habeen wanaagsan\" mean?",
        "questionFr": "Que veut dire « Habeen wanaagsan » ?",
        "correctAnswer": "Good night",
        "options": [
          "Evening",
          "You too",
          "Night",
          "Good night"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Le soir",
          "Toi aussi",
          "La nuit",
          "Bonne nuit"
        ],
        "explain": "\"Habeen wanaagsan\" = Good night.",
        "explainFr": "« Habeen wanaagsan » = Bonne nuit."
      },
      {
        "id": "so-s1b5-q19",
        "type": "multiple-choice",
        "question": "Do what Cabdi says: \"Kac! Aan tagno.\"",
        "questionFr": "Fais ce que dit Cabdi : « Kac! Aan tagno. »",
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
        "explain": "\"Kac\" = stand up, \"aan tagno\" = let us go.",
        "explainFr": "« Kac » = lève-toi, « aan tagno » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Kac! Aan tagno.",
          "npc": "ugo"
        }
      },
      {
        "id": "so-s1b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Waa mugdi\" mean?",
        "questionFr": "Que veut dire « Waa mugdi » ?",
        "correctAnswer": "It is dark",
        "options": [
          "Evening",
          "I am tired",
          "It is dark",
          "You too"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Le soir",
          "Je suis fatigué",
          "Il fait sombre",
          "Toi aussi"
        ],
        "explain": "\"Waa mugdi\" = It is dark.",
        "explainFr": "« Waa mugdi » = Il fait sombre."
      }
    ]
  },
  {
    "id": "so-s1b-6",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Maalin salaan: a day of greetings",
    "titleFr": "Maalin salaan : une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning. Cabdi asks \"Ma nabad baa?\" What do you answer?",
        "questionFr": "Le matin. Cabdi demande « Ma nabad baa ? » Que réponds-tu ?",
        "correctAnswer": "Waa nabad",
        "options": [
          "Waa nabad",
          "Habeen wanaagsan",
          "Fiid wanaagsan",
          "Iga raali ahaw"
        ],
        "talk": {
          "who": "ugo",
          "line": "Subax wanaagsan! Ma nabad baa?",
          "wave": true,
          "reply": "Waa fiican!"
        }
      },
      {
        "id": "so-s1b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Aad u fiican\" mean?",
        "questionFr": "Que veut dire « Aad u fiican » ?",
        "correctAnswer": "Very good",
        "options": [
          "No",
          "It is peace (all is well)",
          "Very good",
          "Yes"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Non",
          "C'est la paix (tout va bien)",
          "Très bien",
          "Oui"
        ],
        "explain": "\"Aad u\" = very.",
        "explainFr": "« Aad u » = très."
      },
      {
        "id": "so-s1b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"See you\" in Somali?",
        "questionFr": "Comment dit-on « À bientôt » en somali ?",
        "correctAnswer": "Is arag",
        "options": [
          "Maanta",
          "Aan tagno",
          "Berri",
          "Is arag"
        ],
        "explain": "\"Is arag\" = see each other: see you.",
        "explainFr": "« Is arag » = voyons-nous : à bientôt."
      },
      {
        "id": "so-s1b6-q4",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "The sun is up: put out the light.",
        "explainFr": "Le soleil est levé : éteins la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Qorraxdu waa soo baxday. Dami nalka."
        }
      },
      {
        "id": "so-s1b6-q5",
        "type": "type-answer",
        "question": "Type \"Today\" in Somali",
        "questionFr": "Écris « Aujourd'hui » en somali",
        "correctAnswer": "Maanta",
        "explain": "\"Maanta\" = Today.",
        "explainFr": "« Maanta » = Aujourd'hui."
      },
      {
        "id": "so-s1b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Maanta\" mean?",
        "questionFr": "Que veut dire « Maanta » ?",
        "correctAnswer": "Today",
        "options": [
          "Tomorrow",
          "Today",
          "Yesterday",
          "See you"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Hier",
          "À bientôt"
        ],
        "explain": "\"Maanta\" = Today.",
        "explainFr": "« Maanta » = Aujourd'hui."
      },
      {
        "id": "so-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadlan, biyo keen.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadlan, biyo keen. »",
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
        "explain": "The grandfather asks for water.",
        "explainFr": "Le grand-père demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, biyo keen.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Waa kulayl\" mean?",
        "questionFr": "Que veut dire « Waa kulayl » ?",
        "correctAnswer": "It is hot",
        "options": [
          "Come here",
          "It is hot",
          "Bring water",
          "Midday"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Apporte de l'eau",
          "Midi"
        ],
        "explain": "\"Waa kulayl\" = It is hot.",
        "explainFr": "« Waa kulayl » = Il fait chaud."
      },
      {
        "id": "so-s1b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Somali?",
        "questionFr": "Comment dit-on « Hier » en somali ?",
        "correctAnswer": "Shalay",
        "options": [
          "Is arag",
          "Maanta",
          "Kolay",
          "Shalay"
        ],
        "explain": "\"Shalay\" = Yesterday.",
        "explainFr": "« Shalay » = Hier."
      },
      {
        "id": "so-s1b6-q10",
        "type": "multiple-choice",
        "question": "2 pm: Hodan comes by.",
        "questionFr": "14 h : Hodan passe.",
        "correctAnswer": "Galab wanaagsan",
        "options": [
          "Subax wanaagsan",
          "Galab wanaagsan",
          "Fiid wanaagsan",
          "Habeen wanaagsan"
        ],
        "talk": {
          "who": "ada",
          "line": "Galab wanaagsan!",
          "wave": true
        }
      },
      {
        "id": "so-s1b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Somali?",
        "questionFr": "Comment dit-on « Oui » en somali ?",
        "correctAnswer": "Haa",
        "options": [
          "Aad u fiican",
          "Subax",
          "Haa",
          "Ma nabad baa?"
        ],
        "explain": "\"Haa\" = Yes.",
        "explainFr": "« Haa » = Oui."
      },
      {
        "id": "so-s1b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Fiid\" mean?",
        "questionFr": "Que veut dire « Fiid » ?",
        "correctAnswer": "Evening",
        "options": [
          "You too",
          "Night",
          "It is dark",
          "Evening"
        ],
        "correctAnswerFr": "Le soir",
        "optionsFr": [
          "Toi aussi",
          "La nuit",
          "Il fait sombre",
          "Le soir"
        ],
        "explain": "\"Fiid\" = Evening.",
        "explainFr": "« Fiid » = Le soir."
      },
      {
        "id": "so-s1b6-q13",
        "type": "multiple-choice",
        "question": "7 pm: Awoowe Nuur walks past.",
        "questionFr": "19 h : Awoowe Nuur passe.",
        "correctAnswer": "Fiid wanaagsan",
        "options": [
          "Subax wanaagsan",
          "Galab wanaagsan",
          "Fiid wanaagsan",
          "Habeen wanaagsan"
        ]
      },
      {
        "id": "so-s1b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Somali?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en somali ?",
        "correctAnswer": "Biyo keen",
        "options": [
          "Galab wanaagsan",
          "Naso",
          "Biyo keen",
          "Kaalay halkan"
        ],
        "explain": "\"Keen\" = bring.",
        "explainFr": "« Keen » = apporte."
      },
      {
        "id": "so-s1b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Naso\" mean?",
        "questionFr": "Que veut dire « Naso » ?",
        "correctAnswer": "Rest",
        "options": [
          "Rest",
          "Good afternoon",
          "Midday",
          "Bring water"
        ],
        "correctAnswerFr": "Repose-toi",
        "optionsFr": [
          "Repose-toi",
          "Bon après-midi",
          "Midi",
          "Apporte de l'eau"
        ],
        "explain": "\"Naso\" = Rest.",
        "explainFr": "« Naso » = Repose-toi."
      },
      {
        "id": "so-s1b6-q16",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is dark: switch on the light.",
        "explainFr": "Il fait sombre : allume la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Waa mugdi. Shid nalka."
        }
      },
      {
        "id": "so-s1b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Somali?",
        "questionFr": "Comment dit-on « Il fait sombre » en somali ?",
        "correctAnswer": "Waa mugdi",
        "options": [
          "Waa mugdi",
          "Waan daalanahay",
          "Habeen wanaagsan",
          "Habeen"
        ],
        "explain": "\"Waa mugdi\" = It is dark.",
        "explainFr": "« Waa mugdi » = Il fait sombre."
      },
      {
        "id": "so-s1b6-q18",
        "type": "type-answer",
        "question": "Type \"Night\" in Somali",
        "questionFr": "Écris « La nuit » en somali",
        "correctAnswer": "Habeen",
        "explain": "\"Habeen\" = Night.",
        "explainFr": "« Habeen » = La nuit."
      },
      {
        "id": "so-s1b6-q19",
        "type": "multiple-choice",
        "question": "Night. Hodan says \"Habeen wanaagsan!\" What do you answer?",
        "questionFr": "La nuit. Hodan dit « Habeen wanaagsan ! » Que réponds-tu ?",
        "correctAnswer": "Adigana sidoo kale",
        "options": [
          "Adigana sidoo kale",
          "Subax wanaagsan",
          "Galab wanaagsan",
          "Iga raali ahaw"
        ],
        "talk": {
          "who": "ada",
          "line": "Habeen wanaagsan!",
          "wave": true
        }
      },
      {
        "id": "so-s1b6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Somali?",
        "questionFr": "Comment dit-on « Il fait chaud » en somali ?",
        "correctAnswer": "Waa kulayl",
        "options": [
          "Waa kulayl",
          "Naso",
          "Kaalay halkan",
          "Galab wanaagsan"
        ],
        "explain": "\"Waa kulayl\" = It is hot.",
        "explainFr": "« Waa kulayl » = Il fait chaud."
      }
    ]
  },
  {
    "id": "so-s1b-7",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The greetings test",
    "titleFr": "L'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1b7-q1",
        "type": "multiple-choice",
        "question": "The greetings test. Awoowe Nuur says \"Subax wanaagsan! Ma nabad baa?\" What is the best answer?",
        "questionFr": "L'épreuve des salutations. Awoowe Nuur dit « Subax wanaagsan ! Ma nabad baa ? » Quelle est la meilleure réponse ?",
        "correctAnswer": "Waa nabad, Awoowe",
        "options": [
          "Waa nabad, Awoowe",
          "Waa nabad, walaal",
          "Habeen wanaagsan",
          "Maya"
        ],
        "explain": "He is your grandfather, so add \"Awoowe\". \"Walaal\" (brother, sister) is for someone your age.",
        "explainFr": "C'est ton grand-père, alors ajoute « Awoowe ». « Walaal » (frère, sœur) est pour quelqu'un de ton âge.",
        "talk": {
          "who": "elder",
          "line": "Subax wanaagsan! Ma nabad baa?",
          "wave": true,
          "reply": "Waa fiican!"
        }
      },
      {
        "id": "so-s1b7-m1",
        "type": "multiple-choice",
        "question": "Hodan asks you to do something. Tap it in her room.",
        "questionFr": "Hodan te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is dark: switch on the light.",
        "explainFr": "Il fait sombre : allume la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Waa mugdi. Shid nalka."
        }
      },
      {
        "id": "so-s1b7-m2",
        "type": "type-answer",
        "question": "Type \"Good afternoon\" in Somali",
        "questionFr": "Écris « Bon après-midi » en somali",
        "correctAnswer": "Galab wanaagsan",
        "explain": "\"Galab\" = the afternoon.",
        "explainFr": "« Galab » = l'après-midi."
      },
      {
        "id": "so-s1b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Kaalay halkan\" mean?",
        "questionFr": "Que veut dire « Kaalay halkan » ?",
        "correctAnswer": "Come here",
        "options": [
          "Come here",
          "It is hot",
          "Good afternoon",
          "Rest"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Bon après-midi",
          "Repose-toi"
        ],
        "explain": "\"Kaalay\" = come (a command), \"halkan\" = here.",
        "explainFr": "« Kaalay » = viens, « halkan » = ici."
      },
      {
        "id": "so-s1b7-m4",
        "type": "multiple-choice",
        "question": "You did NOT sleep well. What can you answer?",
        "questionFr": "Tu n'as PAS bien dormi. Que peux-tu répondre ?",
        "correctAnswer": "Maya, si fiican uma seexan",
        "options": [
          "Maya, si fiican uma seexan",
          "Haa, waa nabad",
          "Mahadsanid",
          "Habeen wanaagsan"
        ],
        "explain": "\"Maya\" = no; \"uma seexan\" = I did not sleep (ma + verb = not); \"si fiican\" = well.",
        "explainFr": "« Maya » = non ; « uma seexan » = je n'ai pas dormi (ma + verbe = ne ... pas) ; « si fiican » = bien."
      },
      {
        "id": "so-s1b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Somali?",
        "questionFr": "Comment dit-on « La nuit » en somali ?",
        "correctAnswer": "Habeen",
        "options": [
          "Habeen wanaagsan",
          "Habeen",
          "Waan daalanahay",
          "Waa mugdi"
        ],
        "explain": "\"Habeen\" = Night.",
        "explainFr": "« Habeen » = La nuit."
      },
      {
        "id": "so-s1b7-m6",
        "type": "type-answer",
        "question": "Type \"Night\" in Somali",
        "questionFr": "Écris « La nuit » en somali",
        "correctAnswer": "Habeen",
        "explain": "\"Habeen\" = Night.",
        "explainFr": "« Habeen » = La nuit."
      },
      {
        "id": "so-s1b7-m7",
        "type": "multiple-choice",
        "question": "What does \"Shalay\" mean?",
        "questionFr": "Que veut dire « Shalay » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Yesterday",
          "See you",
          "Today",
          "Let's go"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Hier",
          "À bientôt",
          "Aujourd'hui",
          "Allons-y"
        ],
        "explain": "\"Shalay\" = Yesterday.",
        "explainFr": "« Shalay » = Hier."
      },
      {
        "id": "so-s1b7-m8",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Somali",
        "questionFr": "Écris « Il fait chaud » en somali",
        "correctAnswer": "Waa kulayl",
        "explain": "\"Waa kulayl\" = It is hot.",
        "explainFr": "« Waa kulayl » = Il fait chaud."
      },
      {
        "id": "so-s1b7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Somali?",
        "questionFr": "Comment dit-on « Oui » en somali ?",
        "correctAnswer": "Haa",
        "options": [
          "Aad u fiican",
          "Subax",
          "Haa",
          "Ma nabad baa?"
        ],
        "explain": "\"Haa\" = Yes.",
        "explainFr": "« Haa » = Oui."
      },
      {
        "id": "so-s1b7-m10",
        "type": "type-answer",
        "question": "Type \"Yesterday\" in Somali",
        "questionFr": "Écris « Hier » en somali",
        "correctAnswer": "Shalay",
        "explain": "\"Shalay\" = Yesterday.",
        "explainFr": "« Shalay » = Hier."
      },
      {
        "id": "so-s1b7-m11",
        "type": "multiple-choice",
        "question": "Awoowe Nuur sits in the shade. Cabdi says \"Awoowe, naso.\" What does it mean?",
        "questionFr": "Awoowe Nuur est à l'ombre. Cabdi dit « Awoowe, naso. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Naso\" = rest; \"Awoowe\" = grandfather.",
        "explainFr": "« Naso » = repose-toi ; « Awoowe » = grand-père."
      },
      {
        "id": "so-s1b7-m12",
        "type": "multiple-choice",
        "question": "What does \"Aan tagno\" mean?",
        "questionFr": "Que veut dire « Aan tagno » ?",
        "correctAnswer": "Let's go",
        "options": [
          "Today",
          "Basket",
          "Let's go",
          "Tomorrow"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Aujourd'hui",
          "Panier",
          "Allons-y",
          "Demain"
        ],
        "explain": "\"Aan tagno\" = Let's go.",
        "explainFr": "« Aan tagno » = Allons-y."
      },
      {
        "id": "so-s1b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Somali?",
        "questionFr": "Comment dit-on « Aujourd'hui » en somali ?",
        "correctAnswer": "Maanta",
        "options": [
          "Kolay",
          "Maanta",
          "Shalay",
          "Aan tagno"
        ],
        "explain": "\"Maanta\" = Today.",
        "explainFr": "« Maanta » = Aujourd'hui."
      },
      {
        "id": "so-s1b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Somali?",
        "questionFr": "Comment dit-on « Non » en somali ?",
        "correctAnswer": "Maya",
        "options": [
          "Aad u fiican",
          "Maya",
          "Ma nabad baa?",
          "Waa nabad"
        ],
        "explain": "\"Maya\" = No.",
        "explainFr": "« Maya » = Non."
      },
      {
        "id": "so-s1b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"It is peace (all is well)\" in Somali?",
        "questionFr": "Comment dit-on « C'est la paix (tout va bien) » en somali ?",
        "correctAnswer": "Waa nabad",
        "options": [
          "Aad u fiican",
          "Waa nabad",
          "Haa",
          "Subax"
        ],
        "explain": "\"Waa nabad\" = It is peace (all is well).",
        "explainFr": "« Waa nabad » = C'est la paix (tout va bien)."
      },
      {
        "id": "so-s1b7-m16",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadlan, biyo keen.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadlan, biyo keen. »",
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
        "explain": "The grandfather asks for water.",
        "explainFr": "Le grand-père demande de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, biyo keen.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1b7-m17",
        "type": "type-answer",
        "question": "Type \"Evening\" in Somali",
        "questionFr": "Écris « Le soir » en somali",
        "correctAnswer": "Fiid",
        "explain": "\"Fiid\" = Evening.",
        "explainFr": "« Fiid » = Le soir."
      },
      {
        "id": "so-s1b7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Somali?",
        "questionFr": "Comment dit-on « Bonne nuit » en somali ?",
        "correctAnswer": "Habeen wanaagsan",
        "options": [
          "Habeen wanaagsan",
          "Habeen",
          "Fiid",
          "Waa mugdi"
        ],
        "explain": "\"Habeen wanaagsan\" = Good night.",
        "explainFr": "« Habeen wanaagsan » = Bonne nuit."
      },
      {
        "id": "so-s1b7-q20",
        "type": "multiple-choice",
        "question": "The grandfather nods: \"Salaanta waad taqaannaa!\" What does he say?",
        "questionFr": "Le grand-père hoche la tête : « Salaanta waad taqaannaa ! » Que dit-il ?",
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
        "explain": "\"Salaanta\" = the greeting, \"waad taqaannaa\" = you know.",
        "explainFr": "« Salaanta » = la salutation, « waad taqaannaa » = tu sais.",
        "talk": {
          "who": "elder",
          "line": "Salaanta waad taqaannaa!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "so-s1c-1",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Is ka warran? Ma nabad baa? Everyday and warm",
    "titleFr": "Is ka warran ? Ma nabad baa ? Familier et chaleureux",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1c1-q1",
        "type": "multiple-choice",
        "question": "Cabdi, your friend, calls out to you. What is he asking?",
        "questionFr": "Cabdi, ton ami, te lance un mot. Que demande-t-il ?",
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
          "line": "Walaal, is ka warran?",
          "wave": true,
          "reply": "Waan fiicnahay!"
        }
      },
      {
        "id": "so-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ma nabad baa?\" mean?",
        "questionFr": "Que veut dire « Ma nabad baa? » ?",
        "correctAnswer": "Is it peace?",
        "options": [
          "Brother, sister, friend",
          "Praise God",
          "Is it peace?",
          "Child"
        ],
        "correctAnswerFr": "Tout va bien ?",
        "optionsFr": [
          "Frère, sœur, ami",
          "Dieu merci",
          "Tout va bien ?",
          "Enfant"
        ],
        "explain": "\"Ma nabad baa?\" = Is it peace?",
        "explainFr": "« Ma nabad baa? » = Tout va bien ?"
      },
      {
        "id": "so-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Waa nabad, alxamdulillaah\" mean?",
        "questionFr": "Que veut dire « Waa nabad, alxamdulillaah » ?",
        "correctAnswer": "All is well, praise God",
        "options": [
          "Is it peace?",
          "Brother, sister, friend",
          "Praise God",
          "All is well, praise God"
        ],
        "correctAnswerFr": "Tout va bien, Dieu merci",
        "optionsFr": [
          "Tout va bien ?",
          "Frère, sœur, ami",
          "Dieu merci",
          "Tout va bien, Dieu merci"
        ],
        "explain": "The usual warm answer: peace, thanks be to God.",
        "explainFr": "La réponse chaleureuse habituelle : la paix, Dieu merci."
      },
      {
        "id": "so-s1c1-q4",
        "type": "multiple-choice",
        "question": "How do you greet an older man politely?",
        "questionFr": "Comment salues-tu poliment un homme plus âgé ?",
        "correctAnswer": "Assalaamu calaykum, Adeer",
        "options": [
          "Assalaamu calaykum, Adeer",
          "Is ka warran, walaal",
          "Muddo dheer",
          "Adigana sidoo kale"
        ],
        "explain": "With an elder, start with \"Assalaamu calaykum\" and a title: Adeer (uncle, sir), Eedo (aunt), Awoowe, Ayeeyo. \"Walaal\" is for friends.",
        "explainFr": "Avec un ancien, commence par « Assalaamu calaykum » et un titre : Adeer (oncle, monsieur), Eedo (tante), Awoowe, Ayeeyo. « Walaal » est pour les amis."
      },
      {
        "id": "so-s1c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Muddo dheer!\" mean?",
        "questionFr": "Que veut dire « Muddo dheer! » ?",
        "correctAnswer": "Long time no see!",
        "options": [
          "Child",
          "Praise God",
          "All is well, praise God",
          "Long time no see!"
        ],
        "correctAnswerFr": "Ça fait longtemps !",
        "optionsFr": [
          "Enfant",
          "Dieu merci",
          "Tout va bien, Dieu merci",
          "Ça fait longtemps !"
        ],
        "explain": "\"Muddo\" = a time, \"dheer\" = long: said with a smile to someone you have not seen for a while.",
        "explainFr": "« Muddo » = une période, « dheer » = longue : dit en souriant à quelqu'un qu'on n'a pas vu depuis longtemps."
      },
      {
        "id": "so-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Walaal\" mean?",
        "questionFr": "Que veut dire « Walaal » ?",
        "correctAnswer": "Brother, sister, friend",
        "options": [
          "Brother, sister, friend",
          "All is well, praise God",
          "Child",
          "Long time no see!"
        ],
        "correctAnswerFr": "Frère, sœur, ami",
        "optionsFr": [
          "Frère, sœur, ami",
          "Tout va bien, Dieu merci",
          "Enfant",
          "Ça fait longtemps !"
        ],
        "explain": "\"Walaal\" = brother or sister; friends your age call each other \"walaal\" too.",
        "explainFr": "« Walaal » = frère ou sœur ; les amis du même âge s'appellent aussi « walaal »."
      },
      {
        "id": "so-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Ilmo\" mean?",
        "questionFr": "Que veut dire « Ilmo » ?",
        "correctAnswer": "Child",
        "options": [
          "All is well, praise God",
          "Child",
          "Praise God",
          "Long time no see!"
        ],
        "correctAnswerFr": "Enfant",
        "optionsFr": [
          "Tout va bien, Dieu merci",
          "Enfant",
          "Dieu merci",
          "Ça fait longtemps !"
        ],
        "explain": "\"Ilmo\" = Child.",
        "explainFr": "« Ilmo » = Enfant."
      },
      {
        "id": "so-s1c1-q8",
        "type": "multiple-choice",
        "question": "You have not seen Hodan for weeks. What does she say?",
        "questionFr": "Tu n'as pas vu Hodan depuis des semaines. Que dit-elle ?",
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
          "line": "Assalaamu calaykum! Muddo dheer!",
          "wave": true,
          "reply": "Waan fiicnahay!"
        }
      },
      {
        "id": "so-s1c1-q9",
        "type": "multiple-choice",
        "question": "What does \"Alxamdulillaah\" mean?",
        "questionFr": "Que veut dire « Alxamdulillaah » ?",
        "correctAnswer": "Praise God",
        "options": [
          "Praise God",
          "Is it peace?",
          "Child",
          "Brother, sister, friend"
        ],
        "correctAnswerFr": "Dieu merci",
        "optionsFr": [
          "Dieu merci",
          "Tout va bien ?",
          "Enfant",
          "Frère, sœur, ami"
        ],
        "explain": "\"Alxamdulillaah\" = Praise God.",
        "explainFr": "« Alxamdulillaah » = Dieu merci."
      },
      {
        "id": "so-s1c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"All is well, praise God\" in Somali?",
        "questionFr": "Comment dit-on « Tout va bien, Dieu merci » en somali ?",
        "correctAnswer": "Waa nabad, alxamdulillaah",
        "options": [
          "Muddo dheer!",
          "Alxamdulillaah",
          "Waa nabad, alxamdulillaah",
          "Walaal"
        ],
        "explain": "The usual warm answer: peace, thanks be to God.",
        "explainFr": "La réponse chaleureuse habituelle : la paix, Dieu merci."
      },
      {
        "id": "so-s1c1-q11",
        "type": "type-answer",
        "question": "Type \"Long time no see!\" in Somali",
        "questionFr": "Écris « Ça fait longtemps ! » en somali",
        "correctAnswer": "Muddo dheer",
        "explain": "\"Muddo\" = a time, \"dheer\" = long: said with a smile to someone you have not seen for a while.",
        "explainFr": "« Muddo » = une période, « dheer » = longue : dit en souriant à quelqu'un qu'on n'a pas vu depuis longtemps."
      },
      {
        "id": "so-s1c1-q12",
        "type": "type-answer",
        "question": "Awoowe asks \"Ma nabad baa?\" Answer: it is peace.",
        "questionFr": "Awoowe demande « Ma nabad baa ? » Réponds : tout va bien.",
        "correctAnswer": "Waa nabad",
        "talk": {
          "who": "elder",
          "line": "Ma nabad baa?"
        }
      },
      {
        "id": "so-s1c1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Is it peace?\" in Somali?",
        "questionFr": "Comment dit-on « Tout va bien ? » en somali ?",
        "correctAnswer": "Ma nabad baa?",
        "options": [
          "Ma nabad baa?",
          "Muddo dheer!",
          "Waa nabad, alxamdulillaah",
          "Alxamdulillaah"
        ],
        "explain": "\"Ma nabad baa?\" = Is it peace?",
        "explainFr": "« Ma nabad baa? » = Tout va bien ?"
      },
      {
        "id": "so-s1c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Brother, sister, friend\" in Somali?",
        "questionFr": "Comment dit-on « Frère, sœur, ami » en somali ?",
        "correctAnswer": "Walaal",
        "options": [
          "Muddo dheer!",
          "Walaal",
          "Ilmo",
          "Waa nabad, alxamdulillaah"
        ],
        "explain": "\"Walaal\" = brother or sister; friends your age call each other \"walaal\" too.",
        "explainFr": "« Walaal » = frère ou sœur ; les amis du même âge s'appellent aussi « walaal »."
      },
      {
        "id": "so-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see!\" in Somali?",
        "questionFr": "Comment dit-on « Ça fait longtemps ! » en somali ?",
        "correctAnswer": "Muddo dheer!",
        "options": [
          "Alxamdulillaah",
          "Muddo dheer!",
          "Walaal",
          "Waa nabad, alxamdulillaah"
        ],
        "explain": "\"Muddo\" = a time, \"dheer\" = long: said with a smile to someone you have not seen for a while.",
        "explainFr": "« Muddo » = une période, « dheer » = longue : dit en souriant à quelqu'un qu'on n'a pas vu depuis longtemps."
      },
      {
        "id": "so-s1c1-q16",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Assalaamu calaykum. Fadhiiso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Assalaamu calaykum. Fadhiiso. »",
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
        "explain": "The grandfather greets you and says \"Fadhiiso\" = sit down.",
        "explainFr": "Le grand-père te salue et dit « Fadhiiso » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Assalaamu calaykum. Fadhiiso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1c1-q17",
        "type": "type-answer",
        "question": "Type \"Brother, sister, friend\" in Somali",
        "questionFr": "Écris « Frère, sœur, ami » en somali",
        "correctAnswer": "Walaal",
        "explain": "\"Walaal\" = brother or sister; friends your age call each other \"walaal\" too.",
        "explainFr": "« Walaal » = frère ou sœur ; les amis du même âge s'appellent aussi « walaal »."
      },
      {
        "id": "so-s1c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Somali?",
        "questionFr": "Comment dit-on « Enfant » en somali ?",
        "correctAnswer": "Ilmo",
        "options": [
          "Ma nabad baa?",
          "Muddo dheer!",
          "Ilmo",
          "Walaal"
        ],
        "explain": "\"Ilmo\" = Child.",
        "explainFr": "« Ilmo » = Enfant."
      },
      {
        "id": "so-s1c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Praise God\" in Somali?",
        "questionFr": "Comment dit-on « Dieu merci » en somali ?",
        "correctAnswer": "Alxamdulillaah",
        "options": [
          "Alxamdulillaah",
          "Muddo dheer!",
          "Ma nabad baa?",
          "Ilmo"
        ],
        "explain": "\"Alxamdulillaah\" = Praise God.",
        "explainFr": "« Alxamdulillaah » = Dieu merci."
      },
      {
        "id": "so-s1c1-q20",
        "type": "type-answer",
        "question": "Type \"Is it peace?\" in Somali",
        "questionFr": "Écris « Tout va bien ? » en somali",
        "correctAnswer": "Ma nabad baa",
        "explain": "\"Ma nabad baa?\" = Is it peace?",
        "explainFr": "« Ma nabad baa? » = Tout va bien ?"
      }
    ]
  },
  {
    "id": "so-s1c-2",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Aabo, Hooyo, Awoowe: greeting elders",
    "titleFr": "Aabo, Hooyo, Awoowe : saluer les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1c2-q1",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"Assalaamu calaykum!\" What do you answer?",
        "questionFr": "Une femme plus âgée te salue : « Assalaamu calaykum ! » Que réponds-tu ?",
        "correctAnswer": "Wacalaykum salaam, Eedo",
        "options": [
          "Wacalaykum salaam, Eedo",
          "Wacalaykum salaam, walaal",
          "Wacalaykum salaam, Adeer",
          "Mahadsanid"
        ],
        "explain": "Add who greeted you: an older woman = \"Eedo\".",
        "explainFr": "Ajoute qui t'a salué : une femme plus âgée = « Eedo »."
      },
      {
        "id": "so-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Aabo\" mean?",
        "questionFr": "Que veut dire « Aabo » ?",
        "correctAnswer": "Father",
        "options": [
          "Grandmother",
          "Grandfather",
          "The right hand",
          "Father"
        ],
        "correctAnswerFr": "Père",
        "optionsFr": [
          "Grand-mère",
          "Grand-père",
          "La main droite",
          "Père"
        ],
        "explain": "\"Aabo\" = Father.",
        "explainFr": "« Aabo » = Père."
      },
      {
        "id": "so-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Hooyo\" mean?",
        "questionFr": "Que veut dire « Hooyo » ?",
        "correctAnswer": "Mother",
        "options": [
          "Mother",
          "Uncle, sir",
          "Grandmother",
          "Grandfather"
        ],
        "correctAnswerFr": "Mère",
        "optionsFr": [
          "Mère",
          "Oncle, monsieur",
          "Grand-mère",
          "Grand-père"
        ],
        "explain": "\"Hooyo\" = mother. Somali mothers also call their own children \"hooyo\" with love.",
        "explainFr": "« Hooyo » = mère. Les mères somalies appellent aussi leurs enfants « hooyo » avec tendresse."
      },
      {
        "id": "so-s1c2-q4",
        "type": "multiple-choice",
        "question": "Cabdi's father greets you: \"Galab wanaagsan!\" What do you answer?",
        "questionFr": "Le père de Cabdi te salue : « Galab wanaagsan ! » Que réponds-tu ?",
        "correctAnswer": "Galab wanaagsan, Adeer",
        "options": [
          "Galab wanaagsan, Adeer",
          "Galab wanaagsan, Eedo",
          "Galab wanaagsan, walaal",
          "Habeen wanaagsan"
        ]
      },
      {
        "id": "so-s1c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Awoowe\" mean?",
        "questionFr": "Que veut dire « Awoowe » ?",
        "correctAnswer": "Grandfather",
        "options": [
          "Aunt, madam",
          "Uncle, sir",
          "Mother",
          "Grandfather"
        ],
        "correctAnswerFr": "Grand-père",
        "optionsFr": [
          "Tante, madame",
          "Oncle, monsieur",
          "Mère",
          "Grand-père"
        ],
        "explain": "\"Awoowe\" = Grandfather.",
        "explainFr": "« Awoowe » = Grand-père."
      },
      {
        "id": "so-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ayeeyo\" mean?",
        "questionFr": "Que veut dire « Ayeeyo » ?",
        "correctAnswer": "Grandmother",
        "options": [
          "Mother",
          "Grandmother",
          "Aunt, madam",
          "Uncle, sir"
        ],
        "correctAnswerFr": "Grand-mère",
        "optionsFr": [
          "Mère",
          "Grand-mère",
          "Tante, madame",
          "Oncle, monsieur"
        ],
        "explain": "\"Ayeeyo\" = Grandmother.",
        "explainFr": "« Ayeeyo » = Grand-mère."
      },
      {
        "id": "so-s1c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Adeer\" mean?",
        "questionFr": "Que veut dire « Adeer » ?",
        "correctAnswer": "Uncle, sir",
        "options": [
          "The right hand",
          "Grandmother",
          "Father",
          "Uncle, sir"
        ],
        "correctAnswerFr": "Oncle, monsieur",
        "optionsFr": [
          "La main droite",
          "Grand-mère",
          "Père",
          "Oncle, monsieur"
        ],
        "explain": "\"Adeer\" = your father's brother, and the respect word for any older man.",
        "explainFr": "« Adeer » = le frère de ton père, et le mot de respect pour tout homme plus âgé."
      },
      {
        "id": "so-s1c2-q8",
        "type": "multiple-choice",
        "question": "Awoowe Nuur greets you. What do you answer?",
        "questionFr": "Awoowe Nuur te salue. Que réponds-tu ?",
        "correctAnswer": "Waa nabad, Awoowe",
        "options": [
          "Waa nabad, Awoowe",
          "Waa nabad, walaal",
          "Adigana sidoo kale",
          "Iga raali ahaw"
        ],
        "talk": {
          "who": "elder",
          "line": "Fiid wanaagsan! Ma nabad baa?",
          "wave": true,
          "reply": "Waa fiican!"
        }
      },
      {
        "id": "so-s1c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Eedo\" mean?",
        "questionFr": "Que veut dire « Eedo » ?",
        "correctAnswer": "Aunt, madam",
        "options": [
          "Father",
          "The right hand",
          "Grandfather",
          "Aunt, madam"
        ],
        "correctAnswerFr": "Tante, madame",
        "optionsFr": [
          "Père",
          "La main droite",
          "Grand-père",
          "Tante, madame"
        ],
        "explain": "\"Eedo\" = your father's sister, and the respect word for an older woman.",
        "explainFr": "« Eedo » = la sœur de ton père, et le mot de respect pour une femme plus âgée."
      },
      {
        "id": "so-s1c2-q10",
        "type": "multiple-choice",
        "question": "What does \"Gacanta midig\" mean?",
        "questionFr": "Que veut dire « Gacanta midig » ?",
        "correctAnswer": "The right hand",
        "options": [
          "Grandmother",
          "Grandfather",
          "Father",
          "The right hand"
        ],
        "correctAnswerFr": "La main droite",
        "optionsFr": [
          "Grand-mère",
          "Grand-père",
          "Père",
          "La main droite"
        ],
        "explain": "\"Gacan\" = hand, \"midig\" = right: give and take with the right hand.",
        "explainFr": "« Gacan » = main, « midig » = droite : on donne et on reçoit de la main droite."
      },
      {
        "id": "so-s1c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Grandmother\" in Somali?",
        "questionFr": "Comment dit-on « Grand-mère » en somali ?",
        "correctAnswer": "Ayeeyo",
        "options": [
          "Hooyo",
          "Ayeeyo",
          "Eedo",
          "Aabo"
        ],
        "explain": "\"Ayeeyo\" = Grandmother.",
        "explainFr": "« Ayeeyo » = Grand-mère."
      },
      {
        "id": "so-s1c2-q12",
        "type": "multiple-choice",
        "question": "You are sitting and Ayeeyo walks in. What do you do?",
        "questionFr": "Tu es assis et Ayeeyo entre. Que fais-tu ?",
        "correctAnswer": "Stand up and greet first",
        "options": [
          "Stand up and greet first",
          "Stay seated, say nothing",
          "Leave the room",
          "Call her by her first name"
        ],
        "correctAnswerFr": "Te lever et saluer en premier",
        "optionsFr": [
          "Te lever et saluer en premier",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Dire son prénom"
        ],
        "explain": "The younger person stands and greets first: \"Assalaamu calaykum, Ayeeyo\", then asks after the family.",
        "explainFr": "Le plus jeune se lève et salue en premier : « Assalaamu calaykum, Ayeeyo », puis demande des nouvelles de la famille."
      },
      {
        "id": "so-s1c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Father\" in Somali?",
        "questionFr": "Comment dit-on « Père » en somali ?",
        "correctAnswer": "Aabo",
        "options": [
          "Hooyo",
          "Aabo",
          "Eedo",
          "Gacanta midig"
        ],
        "explain": "\"Aabo\" = Father.",
        "explainFr": "« Aabo » = Père."
      },
      {
        "id": "so-s1c2-q14",
        "type": "type-answer",
        "question": "Type \"Father\" in Somali",
        "questionFr": "Écris « Père » en somali",
        "correctAnswer": "Aabo",
        "explain": "\"Aabo\" = Father.",
        "explainFr": "« Aabo » = Père."
      },
      {
        "id": "so-s1c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Grandfather\" in Somali?",
        "questionFr": "Comment dit-on « Grand-père » en somali ?",
        "correctAnswer": "Awoowe",
        "options": [
          "Ayeeyo",
          "Awoowe",
          "Hooyo",
          "Eedo"
        ],
        "explain": "\"Awoowe\" = Grandfather.",
        "explainFr": "« Awoowe » = Grand-père."
      },
      {
        "id": "so-s1c2-q16",
        "type": "multiple-choice",
        "question": "You hand Awoowe a cup of tea. How do you give it?",
        "questionFr": "Tu tends une tasse de thé à Awoowe. Comment la donnes-tu ?",
        "correctAnswer": "With the right hand",
        "options": [
          "With the right hand",
          "With the left hand",
          "You throw it",
          "You leave it on the floor"
        ],
        "correctAnswerFr": "Avec la main droite",
        "optionsFr": [
          "Avec la main droite",
          "Avec la main gauche",
          "Tu la lances",
          "Tu la poses par terre"
        ],
        "explain": "Give and take with the right hand (or both hands). The left hand is not used to give.",
        "explainFr": "On donne et on reçoit de la main droite (ou des deux mains). La main gauche ne sert pas à donner."
      },
      {
        "id": "so-s1c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"The right hand\" in Somali?",
        "questionFr": "Comment dit-on « La main droite » en somali ?",
        "correctAnswer": "Gacanta midig",
        "options": [
          "Awoowe",
          "Adeer",
          "Gacanta midig",
          "Ayeeyo"
        ],
        "explain": "\"Gacan\" = hand, \"midig\" = right: give and take with the right hand.",
        "explainFr": "« Gacan » = main, « midig » = droite : on donne et on reçoit de la main droite."
      },
      {
        "id": "so-s1c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Uncle, sir\" in Somali?",
        "questionFr": "Comment dit-on « Oncle, monsieur » en somali ?",
        "correctAnswer": "Adeer",
        "options": [
          "Aabo",
          "Awoowe",
          "Adeer",
          "Ayeeyo"
        ],
        "explain": "\"Adeer\" = your father's brother, and the respect word for any older man.",
        "explainFr": "« Adeer » = le frère de ton père, et le mot de respect pour tout homme plus âgé."
      },
      {
        "id": "so-s1c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Aunt, madam\" in Somali?",
        "questionFr": "Comment dit-on « Tante, madame » en somali ?",
        "correctAnswer": "Eedo",
        "options": [
          "Adeer",
          "Awoowe",
          "Eedo",
          "Gacanta midig"
        ],
        "explain": "\"Eedo\" = your father's sister, and the respect word for an older woman.",
        "explainFr": "« Eedo » = la sœur de ton père, et le mot de respect pour une femme plus âgée."
      },
      {
        "id": "so-s1c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Mother\" in Somali?",
        "questionFr": "Comment dit-on « Mère » en somali ?",
        "correctAnswer": "Hooyo",
        "options": [
          "Adeer",
          "Eedo",
          "Hooyo",
          "Gacanta midig"
        ],
        "explain": "\"Hooyo\" = mother. Somali mothers also call their own children \"hooyo\" with love.",
        "explainFr": "« Hooyo » = mère. Les mères somalies appellent aussi leurs enfants « hooyo » avec tendresse."
      }
    ]
  },
  {
    "id": "so-s1c-3",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Is ka warrama? A group, hello and goodbye",
    "titleFr": "Is ka warrama ? Un groupe, bonjour et au revoir",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1c3-q1",
        "type": "multiple-choice",
        "question": "Awoowe asks the group \"Is ka warrama?\" What do you all answer?",
        "questionFr": "Awoowe demande au groupe « Is ka warrama ? » Que répondez-vous tous ?",
        "correctAnswer": "Waan fiicannahay",
        "options": [
          "Waan fiicannahay",
          "Waan fiicnahay",
          "Habeen wanaagsan",
          "Adigana sidoo kale"
        ],
        "talk": {
          "who": "elder",
          "line": "Assalaamu calaykum dhammaan! Is ka warrama?",
          "wave": true,
          "reply": "Waa fiican!"
        }
      },
      {
        "id": "so-s1c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Dhammaan\" mean?",
        "questionFr": "Que veut dire « Dhammaan » ?",
        "correctAnswer": "Everyone, all",
        "options": [
          "How are you all?",
          "Everyone, all",
          "We are fine",
          "I am off, I am going"
        ],
        "correctAnswerFr": "Tout le monde",
        "optionsFr": [
          "Comment allez-vous ?",
          "Tout le monde",
          "Nous allons bien",
          "Je m'en vais"
        ],
        "explain": "\"Dhammaan\" = Everyone, all.",
        "explainFr": "« Dhammaan » = Tout le monde."
      },
      {
        "id": "so-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Is ka warrama?\" mean?",
        "questionFr": "Que veut dire « Is ka warrama? » ?",
        "correctAnswer": "How are you all?",
        "options": [
          "Goodbye",
          "How are you all?",
          "Welcome",
          "I am off, I am going"
        ],
        "correctAnswerFr": "Comment allez-vous ?",
        "optionsFr": [
          "Au revoir",
          "Comment allez-vous ?",
          "Bienvenue",
          "Je m'en vais"
        ],
        "explain": "\"-a\" at the end = to many people: warran (one) -> warrama (all of you).",
        "explainFr": "« -a » à la fin = à plusieurs : warran (un) -> warrama (vous tous)."
      },
      {
        "id": "so-s1c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Waan fiicannahay\" mean?",
        "questionFr": "Que veut dire « Waan fiicannahay » ?",
        "correctAnswer": "We are fine",
        "options": [
          "Goodbye",
          "Welcome",
          "We are fine",
          "I am off, I am going"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Au revoir",
          "Bienvenue",
          "Nous allons bien",
          "Je m'en vais"
        ],
        "explain": "\"Waan fiicannahay\" = We are fine.",
        "explainFr": "« Waan fiicannahay » = Nous allons bien."
      },
      {
        "id": "so-s1c3-q5",
        "type": "type-answer",
        "question": "Greet a room full of people.",
        "questionFr": "Salue une pièce pleine de monde.",
        "correctAnswer": "Assalaamu calaykum dhammaan"
      },
      {
        "id": "so-s1c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Waan tagayaa\" mean?",
        "questionFr": "Que veut dire « Waan tagayaa » ?",
        "correctAnswer": "I am off, I am going",
        "options": [
          "Welcome",
          "How are you all?",
          "I am off, I am going",
          "We are fine"
        ],
        "correctAnswerFr": "Je m'en vais",
        "optionsFr": [
          "Bienvenue",
          "Comment allez-vous ?",
          "Je m'en vais",
          "Nous allons bien"
        ],
        "explain": "\"Waan tagayaa\" = I am off, I am going.",
        "explainFr": "« Waan tagayaa » = Je m'en vais."
      },
      {
        "id": "so-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Nabadgelyo\" mean?",
        "questionFr": "Que veut dire « Nabadgelyo » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "Goodbye",
          "We are fine",
          "Everyone, all",
          "How are you all?"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Au revoir",
          "Nous allons bien",
          "Tout le monde",
          "Comment allez-vous ?"
        ],
        "explain": "\"Nabadgelyo\" = go in peace: said to the one who leaves.",
        "explainFr": "« Nabadgelyo » = va en paix : à celui qui part."
      },
      {
        "id": "so-s1c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Soo dhawoow\" mean?",
        "questionFr": "Que veut dire « Soo dhawoow » ?",
        "correctAnswer": "Welcome",
        "options": [
          "We are fine",
          "I am off, I am going",
          "Welcome",
          "Goodbye"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Nous allons bien",
          "Je m'en vais",
          "Bienvenue",
          "Au revoir"
        ],
        "explain": "\"Soo dhawoow\" = come near: welcome (to one person). To many: \"Soo dhawaada\".",
        "explainFr": "« Soo dhawoow » = approche : bienvenue (à une personne). À plusieurs : « Soo dhawaada »."
      },
      {
        "id": "so-s1c3-q9",
        "type": "multiple-choice",
        "question": "Hodan says \"Waan tagayaa.\" What is happening?",
        "questionFr": "Hodan dit « Waan tagayaa. » Que se passe-t-il ?",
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
          "line": "Waan tagayaa.",
          "wave": true,
          "reply": "Nabadgelyo!"
        }
      },
      {
        "id": "so-s1c3-q10",
        "type": "type-answer",
        "question": "Type \"Everyone, all\" in Somali",
        "questionFr": "Écris « Tout le monde » en somali",
        "correctAnswer": "Dhammaan",
        "explain": "\"Dhammaan\" = Everyone, all.",
        "explainFr": "« Dhammaan » = Tout le monde."
      },
      {
        "id": "so-s1c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Somali?",
        "questionFr": "Comment dit-on « Je m'en vais » en somali ?",
        "correctAnswer": "Waan tagayaa",
        "options": [
          "Waan tagayaa",
          "Is ka warrama?",
          "Nabadgelyo",
          "Soo dhawoow"
        ],
        "explain": "\"Waan tagayaa\" = I am off, I am going.",
        "explainFr": "« Waan tagayaa » = Je m'en vais."
      },
      {
        "id": "so-s1c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Somali?",
        "questionFr": "Comment dit-on « Bienvenue » en somali ?",
        "correctAnswer": "Soo dhawoow",
        "options": [
          "Is ka warrama?",
          "Waan tagayaa",
          "Nabadgelyo",
          "Soo dhawoow"
        ],
        "explain": "\"Soo dhawoow\" = come near: welcome (to one person). To many: \"Soo dhawaada\".",
        "explainFr": "« Soo dhawoow » = approche : bienvenue (à une personne). À plusieurs : « Soo dhawaada »."
      },
      {
        "id": "so-s1c3-q13",
        "type": "multiple-choice",
        "question": "You are leaving Awoowe's home. What do you say?",
        "questionFr": "Tu quittes la maison d'Awoowe. Que dis-tu ?",
        "correctAnswer": "Is arag",
        "options": [
          "Is arag",
          "Nabadgelyo",
          "Soo dhawoow",
          "Subax wanaagsan"
        ],
        "explain": "The one who leaves says \"Is arag\" (see you); the one who stays answers \"Nabadgelyo\" (go in peace).",
        "explainFr": "Celui qui part dit « Is arag » (à bientôt) ; celui qui reste répond « Nabadgelyo » (va en paix)."
      },
      {
        "id": "so-s1c3-q14",
        "type": "type-answer",
        "question": "Type \"We are fine\" in Somali",
        "questionFr": "Écris « Nous allons bien » en somali",
        "correctAnswer": "Waan fiicannahay",
        "explain": "\"Waan fiicannahay\" = We are fine.",
        "explainFr": "« Waan fiicannahay » = Nous allons bien."
      },
      {
        "id": "so-s1c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"We are fine\" in Somali?",
        "questionFr": "Comment dit-on « Nous allons bien » en somali ?",
        "correctAnswer": "Waan fiicannahay",
        "options": [
          "Is ka warrama?",
          "Dhammaan",
          "Soo dhawoow",
          "Waan fiicannahay"
        ],
        "explain": "\"Waan fiicannahay\" = We are fine.",
        "explainFr": "« Waan fiicannahay » = Nous allons bien."
      },
      {
        "id": "so-s1c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Everyone, all\" in Somali?",
        "questionFr": "Comment dit-on « Tout le monde » en somali ?",
        "correctAnswer": "Dhammaan",
        "options": [
          "Nabadgelyo",
          "Is ka warrama?",
          "Waan fiicannahay",
          "Dhammaan"
        ],
        "explain": "\"Dhammaan\" = Everyone, all.",
        "explainFr": "« Dhammaan » = Tout le monde."
      },
      {
        "id": "so-s1c3-q17",
        "type": "multiple-choice",
        "question": "Cabdi is back from Muqdisho. What do you say?",
        "questionFr": "Cabdi revient de Mogadiscio. Que dis-tu ?",
        "correctAnswer": "Soo dhawoow",
        "options": [
          "Soo dhawoow",
          "Nabadgelyo",
          "Habeen wanaagsan",
          "Iga raali ahaw"
        ],
        "explain": "\"Soo dhawoow\" = welcome. \"Waan soo noqday\" = I am back.",
        "explainFr": "« Soo dhawoow » = bienvenue. « Waan soo noqday » = je suis rentré.",
        "talk": {
          "who": "ugo",
          "line": "Waan soo noqday!",
          "wave": true,
          "reply": "Soo dhawoow!"
        }
      },
      {
        "id": "so-s1c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Somali?",
        "questionFr": "Comment dit-on « Comment allez-vous ? » en somali ?",
        "correctAnswer": "Is ka warrama?",
        "options": [
          "Waan tagayaa",
          "Soo dhawoow",
          "Is ka warrama?",
          "Waan fiicannahay"
        ],
        "explain": "\"-a\" at the end = to many people: warran (one) -> warrama (all of you).",
        "explainFr": "« -a » à la fin = à plusieurs : warran (un) -> warrama (vous tous)."
      },
      {
        "id": "so-s1c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye\" in Somali?",
        "questionFr": "Comment dit-on « Au revoir » en somali ?",
        "correctAnswer": "Nabadgelyo",
        "options": [
          "Nabadgelyo",
          "Waan fiicannahay",
          "Waan tagayaa",
          "Soo dhawoow"
        ],
        "explain": "\"Nabadgelyo\" = go in peace: said to the one who leaves.",
        "explainFr": "« Nabadgelyo » = va en paix : à celui qui part."
      },
      {
        "id": "so-s1c3-q20",
        "type": "type-answer",
        "question": "Type \"How are you all?\" in Somali",
        "questionFr": "Écris « Comment allez-vous ? » en somali",
        "correctAnswer": "Is ka warrama",
        "explain": "\"-a\" at the end = to many people: warran (one) -> warrama (all of you).",
        "explainFr": "« -a » à la fin = à plusieurs : warran (un) -> warrama (vous tous)."
      }
    ]
  },
  {
    "id": "so-s1c-4",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Reerku ma nabad baa? Asking after the family",
    "titleFr": "Reerku ma nabad baa ? Demander des nouvelles de la famille",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1c4-q1",
        "type": "multiple-choice",
        "question": "Awoowe asks you something. What does he want to know?",
        "questionFr": "Awoowe te demande quelque chose. Que veut-il savoir ?",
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
          "line": "Reerku ma nabad baa?",
          "reply": "Waa nabad!"
        }
      },
      {
        "id": "so-s1c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Qoys\" mean?",
        "questionFr": "Que veut dire « Qoys » ?",
        "correctAnswer": "Family",
        "options": [
          "Children",
          "Family",
          "Is the family well?",
          "I am sorry"
        ],
        "correctAnswerFr": "Famille",
        "optionsFr": [
          "Enfants",
          "Famille",
          "La famille va bien ?",
          "Je suis désolé"
        ],
        "explain": "\"Qoys\" = Family.",
        "explainFr": "« Qoys » = Famille."
      },
      {
        "id": "so-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Reerku ma nabad baa?\" mean?",
        "questionFr": "Que veut dire « Reerku ma nabad baa? » ?",
        "correctAnswer": "Is the family well?",
        "options": [
          "Family",
          "I am sorry",
          "Is the family well?",
          "Your mother"
        ],
        "correctAnswerFr": "La famille va bien ?",
        "optionsFr": [
          "Famille",
          "Je suis désolé",
          "La famille va bien ?",
          "Ta mère"
        ],
        "explain": "\"Reer\" = the household, the family at home: is the family at peace?",
        "explainFr": "« Reer » = la maisonnée, la famille : la famille est-elle en paix ?"
      },
      {
        "id": "so-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Hooyadaa\" mean?",
        "questionFr": "Que veut dire « Hooyadaa » ?",
        "correctAnswer": "Your mother",
        "options": [
          "Your mother",
          "Greet your mother for me",
          "I am sorry",
          "Family"
        ],
        "correctAnswerFr": "Ta mère",
        "optionsFr": [
          "Ta mère",
          "Salue ta mère pour moi",
          "Je suis désolé",
          "Famille"
        ],
        "explain": "\"Hooyo\" + \"-daa\" = your mother.",
        "explainFr": "« Hooyo » + « -daa » = ta mère."
      },
      {
        "id": "so-s1c4-q5",
        "type": "multiple-choice",
        "question": "Hodan says goodbye: \"Hooyadaa ii salaan!\" What does she ask?",
        "questionFr": "Hodan dit au revoir : « Hooyadaa ii salaan ! » Que demande-t-elle ?",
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
          "line": "Hooyadaa ii salaan!",
          "wave": true,
          "reply": "Haa!"
        }
      },
      {
        "id": "so-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Hooyadaa ii salaan\" mean?",
        "questionFr": "Que veut dire « Hooyadaa ii salaan » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Greet your mother for me",
          "Family",
          "Your mother",
          "Is the family well?"
        ],
        "correctAnswerFr": "Salue ta mère pour moi",
        "optionsFr": [
          "Salue ta mère pour moi",
          "Famille",
          "Ta mère",
          "La famille va bien ?"
        ],
        "explain": "\"Ii salaan\" = greet for me.",
        "explainFr": "« Ii salaan » = salue pour moi."
      },
      {
        "id": "so-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Waan ka xumahay\" mean?",
        "questionFr": "Que veut dire « Waan ka xumahay » ?",
        "correctAnswer": "I am sorry",
        "options": [
          "I am sorry",
          "Greet your mother for me",
          "Your mother",
          "Family"
        ],
        "correctAnswerFr": "Je suis désolé",
        "optionsFr": [
          "Je suis désolé",
          "Salue ta mère pour moi",
          "Ta mère",
          "Famille"
        ],
        "explain": "\"Waan ka xumahay\" = I feel bad about it: sorry, when someone is hurt or sad.",
        "explainFr": "« Waan ka xumahay » = j'en suis désolé : quand quelqu'un a mal ou est triste."
      },
      {
        "id": "so-s1c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Carruur\" mean?",
        "questionFr": "Que veut dire « Carruur » ?",
        "correctAnswer": "Children",
        "options": [
          "Greet your mother for me",
          "Your mother",
          "Is the family well?",
          "Children"
        ],
        "correctAnswerFr": "Enfants",
        "optionsFr": [
          "Salue ta mère pour moi",
          "Ta mère",
          "La famille va bien ?",
          "Enfants"
        ],
        "explain": "\"Carruur\" = Children.",
        "explainFr": "« Carruur » = Enfants."
      },
      {
        "id": "so-s1c4-q9",
        "type": "multiple-choice",
        "question": "Cabdi falls and hurts his knee. What do you say?",
        "questionFr": "Cabdi tombe et se fait mal au genou. Que dis-tu ?",
        "correctAnswer": "Waan ka xumahay",
        "options": [
          "Waan ka xumahay",
          "Soo dhawoow",
          "Assalaamu calaykum",
          "Aan tagno"
        ],
        "explain": "\"Waan ka xumahay\" = I am sorry: when someone is hurt. \"Iga raali ahaw\" = excuse me, for your own mistake.",
        "explainFr": "« Waan ka xumahay » = je suis désolé : quand quelqu'un a mal. « Iga raali ahaw » = excuse-moi, pour ta propre erreur.",
        "talk": {
          "who": "ugo",
          "line": "Ay!",
          "reply": "Waan ka xumahay!"
        }
      },
      {
        "id": "so-s1c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Your mother\" in Somali?",
        "questionFr": "Comment dit-on « Ta mère » en somali ?",
        "correctAnswer": "Hooyadaa",
        "options": [
          "Waan ka xumahay",
          "Hooyadaa",
          "Reerku ma nabad baa?",
          "Hooyadaa ii salaan"
        ],
        "explain": "\"Hooyo\" + \"-daa\" = your mother.",
        "explainFr": "« Hooyo » + « -daa » = ta mère."
      },
      {
        "id": "so-s1c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Children\" in Somali?",
        "questionFr": "Comment dit-on « Enfants » en somali ?",
        "correctAnswer": "Carruur",
        "options": [
          "Carruur",
          "Waan ka xumahay",
          "Hooyadaa ii salaan",
          "Qoys"
        ],
        "explain": "\"Carruur\" = Children.",
        "explainFr": "« Carruur » = Enfants."
      },
      {
        "id": "so-s1c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Is the family well?\" in Somali?",
        "questionFr": "Comment dit-on « La famille va bien ? » en somali ?",
        "correctAnswer": "Reerku ma nabad baa?",
        "options": [
          "Qoys",
          "Hooyadaa",
          "Waan ka xumahay",
          "Reerku ma nabad baa?"
        ],
        "explain": "\"Reer\" = the household, the family at home: is the family at peace?",
        "explainFr": "« Reer » = la maisonnée, la famille : la famille est-elle en paix ?"
      },
      {
        "id": "so-s1c4-q13",
        "type": "multiple-choice",
        "question": "Which word means \"family\"?",
        "questionFr": "Quel mot veut dire « famille » ?",
        "correctAnswer": "Qoys",
        "options": [
          "Qoys",
          "Ilmo",
          "Kolay",
          "Suuq"
        ]
      },
      {
        "id": "so-s1c4-q14",
        "type": "type-answer",
        "question": "Type \"Greet your mother for me\" in Somali",
        "questionFr": "Écris « Salue ta mère pour moi » en somali",
        "correctAnswer": "Hooyadaa ii salaan",
        "explain": "\"Ii salaan\" = greet for me.",
        "explainFr": "« Ii salaan » = salue pour moi."
      },
      {
        "id": "so-s1c4-q15",
        "type": "type-answer",
        "question": "Type \"Family\" in Somali",
        "questionFr": "Écris « Famille » en somali",
        "correctAnswer": "Qoys",
        "explain": "\"Qoys\" = Family.",
        "explainFr": "« Qoys » = Famille."
      },
      {
        "id": "so-s1c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am sorry\" in Somali?",
        "questionFr": "Comment dit-on « Je suis désolé » en somali ?",
        "correctAnswer": "Waan ka xumahay",
        "options": [
          "Waan ka xumahay",
          "Hooyadaa ii salaan",
          "Qoys",
          "Reerku ma nabad baa?"
        ],
        "explain": "\"Waan ka xumahay\" = I feel bad about it: sorry, when someone is hurt or sad.",
        "explainFr": "« Waan ka xumahay » = j'en suis désolé : quand quelqu'un a mal ou est triste."
      },
      {
        "id": "so-s1c4-q17",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadlan, biyo keen.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadlan, biyo keen. »",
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
        "explain": "Bring the grandfather water, with the right hand.",
        "explainFr": "Apporte de l'eau au grand-père, de la main droite.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, biyo keen.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Somali?",
        "questionFr": "Comment dit-on « Salue ta mère pour moi » en somali ?",
        "correctAnswer": "Hooyadaa ii salaan",
        "options": [
          "Reerku ma nabad baa?",
          "Carruur",
          "Hooyadaa ii salaan",
          "Waan ka xumahay"
        ],
        "explain": "\"Ii salaan\" = greet for me.",
        "explainFr": "« Ii salaan » = salue pour moi."
      },
      {
        "id": "so-s1c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Family\" in Somali?",
        "questionFr": "Comment dit-on « Famille » en somali ?",
        "correctAnswer": "Qoys",
        "options": [
          "Qoys",
          "Hooyadaa",
          "Waan ka xumahay",
          "Carruur"
        ],
        "explain": "\"Qoys\" = Family.",
        "explainFr": "« Qoys » = Famille."
      },
      {
        "id": "so-s1c4-q20",
        "type": "type-answer",
        "question": "Type \"Your mother\" in Somali",
        "questionFr": "Écris « Ta mère » en somali",
        "correctAnswer": "Hooyadaa",
        "explain": "\"Hooyo\" + \"-daa\" = your mother.",
        "explainFr": "« Hooyo » + « -daa » = ta mère."
      }
    ]
  },
  {
    "id": "so-s1c-5",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye\" in Somali?",
        "questionFr": "Comment dit-on « Au revoir » en somali ?",
        "correctAnswer": "Nabadgelyo",
        "options": [
          "Nabadgelyo",
          "Waan fiicannahay",
          "Waan tagayaa",
          "Soo dhawoow"
        ],
        "explain": "\"Nabadgelyo\" = go in peace: said to the one who leaves.",
        "explainFr": "« Nabadgelyo » = va en paix : à celui qui part."
      },
      {
        "id": "so-s1c5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Somali?",
        "questionFr": "Comment dit-on « Bienvenue » en somali ?",
        "correctAnswer": "Soo dhawoow",
        "options": [
          "Is ka warrama?",
          "Waan tagayaa",
          "Nabadgelyo",
          "Soo dhawoow"
        ],
        "explain": "\"Soo dhawoow\" = come near: welcome (to one person). To many: \"Soo dhawaada\".",
        "explainFr": "« Soo dhawoow » = approche : bienvenue (à une personne). À plusieurs : « Soo dhawaada »."
      },
      {
        "id": "so-s1c5-q3",
        "type": "multiple-choice",
        "question": "What does \"Qoys\" mean?",
        "questionFr": "Que veut dire « Qoys » ?",
        "correctAnswer": "Family",
        "options": [
          "Children",
          "Family",
          "Is the family well?",
          "I am sorry"
        ],
        "correctAnswerFr": "Famille",
        "optionsFr": [
          "Enfants",
          "Famille",
          "La famille va bien ?",
          "Je suis désolé"
        ],
        "explain": "\"Qoys\" = Family.",
        "explainFr": "« Qoys » = Famille."
      },
      {
        "id": "so-s1c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Alxamdulillaah\" mean?",
        "questionFr": "Que veut dire « Alxamdulillaah » ?",
        "correctAnswer": "Praise God",
        "options": [
          "Praise God",
          "Is it peace?",
          "Child",
          "Brother, sister, friend"
        ],
        "correctAnswerFr": "Dieu merci",
        "optionsFr": [
          "Dieu merci",
          "Tout va bien ?",
          "Enfant",
          "Frère, sœur, ami"
        ],
        "explain": "\"Alxamdulillaah\" = Praise God.",
        "explainFr": "« Alxamdulillaah » = Dieu merci."
      },
      {
        "id": "so-s1c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Somali?",
        "questionFr": "Comment dit-on « Enfant » en somali ?",
        "correctAnswer": "Ilmo",
        "options": [
          "Ma nabad baa?",
          "Muddo dheer!",
          "Ilmo",
          "Walaal"
        ],
        "explain": "\"Ilmo\" = Child.",
        "explainFr": "« Ilmo » = Enfant."
      },
      {
        "id": "so-s1c5-q6",
        "type": "multiple-choice",
        "question": "You are sitting and Ayeeyo walks in. What do you do?",
        "questionFr": "Tu es assis et Ayeeyo entre. Que fais-tu ?",
        "correctAnswer": "Stand up and greet first",
        "options": [
          "Stand up and greet first",
          "Stay seated, say nothing",
          "Leave the room",
          "Call her by her first name"
        ],
        "correctAnswerFr": "Te lever et saluer en premier",
        "optionsFr": [
          "Te lever et saluer en premier",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Dire son prénom"
        ],
        "explain": "The younger person stands and greets first: \"Assalaamu calaykum, Ayeeyo\", then asks after the family.",
        "explainFr": "Le plus jeune se lève et salue en premier : « Assalaamu calaykum, Ayeeyo », puis demande des nouvelles de la famille."
      },
      {
        "id": "so-s1c5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"I am sorry\" in Somali?",
        "questionFr": "Comment dit-on « Je suis désolé » en somali ?",
        "correctAnswer": "Waan ka xumahay",
        "options": [
          "Waan ka xumahay",
          "Hooyadaa ii salaan",
          "Qoys",
          "Reerku ma nabad baa?"
        ],
        "explain": "\"Waan ka xumahay\" = I feel bad about it: sorry, when someone is hurt or sad.",
        "explainFr": "« Waan ka xumahay » = j'en suis désolé : quand quelqu'un a mal ou est triste."
      },
      {
        "id": "so-s1c5-q8",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadlan, biyo keen.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadlan, biyo keen. »",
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
        "explain": "Bring the grandfather water, with the right hand.",
        "explainFr": "Apporte de l'eau au grand-père, de la main droite.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, biyo keen.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Hooyo\" mean?",
        "questionFr": "Que veut dire « Hooyo » ?",
        "correctAnswer": "Mother",
        "options": [
          "Mother",
          "Uncle, sir",
          "Grandmother",
          "Grandfather"
        ],
        "correctAnswerFr": "Mère",
        "optionsFr": [
          "Mère",
          "Oncle, monsieur",
          "Grand-mère",
          "Grand-père"
        ],
        "explain": "\"Hooyo\" = mother. Somali mothers also call their own children \"hooyo\" with love.",
        "explainFr": "« Hooyo » = mère. Les mères somalies appellent aussi leurs enfants « hooyo » avec tendresse."
      },
      {
        "id": "so-s1c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see!\" in Somali?",
        "questionFr": "Comment dit-on « Ça fait longtemps ! » en somali ?",
        "correctAnswer": "Muddo dheer!",
        "options": [
          "Alxamdulillaah",
          "Muddo dheer!",
          "Walaal",
          "Waa nabad, alxamdulillaah"
        ],
        "explain": "\"Muddo\" = a time, \"dheer\" = long: said with a smile to someone you have not seen for a while.",
        "explainFr": "« Muddo » = une période, « dheer » = longue : dit en souriant à quelqu'un qu'on n'a pas vu depuis longtemps."
      },
      {
        "id": "so-s1c5-q11",
        "type": "type-answer",
        "question": "Greet a room full of people.",
        "questionFr": "Salue une pièce pleine de monde.",
        "correctAnswer": "Assalaamu calaykum dhammaan"
      },
      {
        "id": "so-s1c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Grandfather\" in Somali?",
        "questionFr": "Comment dit-on « Grand-père » en somali ?",
        "correctAnswer": "Awoowe",
        "options": [
          "Ayeeyo",
          "Awoowe",
          "Hooyo",
          "Eedo"
        ],
        "explain": "\"Awoowe\" = Grandfather.",
        "explainFr": "« Awoowe » = Grand-père."
      },
      {
        "id": "so-s1c5-q13",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"Assalaamu calaykum!\" What do you answer?",
        "questionFr": "Une femme plus âgée te salue : « Assalaamu calaykum ! » Que réponds-tu ?",
        "correctAnswer": "Wacalaykum salaam, Eedo",
        "options": [
          "Wacalaykum salaam, Eedo",
          "Wacalaykum salaam, walaal",
          "Wacalaykum salaam, Adeer",
          "Mahadsanid"
        ],
        "explain": "Add who greeted you: an older woman = \"Eedo\".",
        "explainFr": "Ajoute qui t'a salué : une femme plus âgée = « Eedo »."
      },
      {
        "id": "so-s1c5-q14",
        "type": "type-answer",
        "question": "Type \"Greet your mother for me\" in Somali",
        "questionFr": "Écris « Salue ta mère pour moi » en somali",
        "correctAnswer": "Hooyadaa ii salaan",
        "explain": "\"Ii salaan\" = greet for me.",
        "explainFr": "« Ii salaan » = salue pour moi."
      },
      {
        "id": "so-s1c5-q15",
        "type": "multiple-choice",
        "question": "Cabdi's father greets you: \"Galab wanaagsan!\" What do you answer?",
        "questionFr": "Le père de Cabdi te salue : « Galab wanaagsan ! » Que réponds-tu ?",
        "correctAnswer": "Galab wanaagsan, Adeer",
        "options": [
          "Galab wanaagsan, Adeer",
          "Galab wanaagsan, Eedo",
          "Galab wanaagsan, walaal",
          "Habeen wanaagsan"
        ]
      },
      {
        "id": "so-s1c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Somali?",
        "questionFr": "Comment dit-on « Je m'en vais » en somali ?",
        "correctAnswer": "Waan tagayaa",
        "options": [
          "Waan tagayaa",
          "Is ka warrama?",
          "Nabadgelyo",
          "Soo dhawoow"
        ],
        "explain": "\"Waan tagayaa\" = I am off, I am going.",
        "explainFr": "« Waan tagayaa » = Je m'en vais."
      },
      {
        "id": "so-s1c5-q17",
        "type": "type-answer",
        "question": "Type \"Everyone, all\" in Somali",
        "questionFr": "Écris « Tout le monde » en somali",
        "correctAnswer": "Dhammaan",
        "explain": "\"Dhammaan\" = Everyone, all.",
        "explainFr": "« Dhammaan » = Tout le monde."
      },
      {
        "id": "so-s1c5-q18",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Assalaamu calaykum. Fadhiiso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Assalaamu calaykum. Fadhiiso. »",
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
        "explain": "The grandfather greets you and says \"Fadhiiso\" = sit down.",
        "explainFr": "Le grand-père te salue et dit « Fadhiiso » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Assalaamu calaykum. Fadhiiso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Children\" in Somali?",
        "questionFr": "Comment dit-on « Enfants » en somali ?",
        "correctAnswer": "Carruur",
        "options": [
          "Carruur",
          "Waan ka xumahay",
          "Hooyadaa ii salaan",
          "Qoys"
        ],
        "explain": "\"Carruur\" = Children.",
        "explainFr": "« Carruur » = Enfants."
      },
      {
        "id": "so-s1c5-q20",
        "type": "multiple-choice",
        "question": "What does \"Walaal\" mean?",
        "questionFr": "Que veut dire « Walaal » ?",
        "correctAnswer": "Brother, sister, friend",
        "options": [
          "Brother, sister, friend",
          "All is well, praise God",
          "Child",
          "Long time no see!"
        ],
        "correctAnswerFr": "Frère, sœur, ami",
        "optionsFr": [
          "Frère, sœur, ami",
          "Tout va bien, Dieu merci",
          "Enfant",
          "Ça fait longtemps !"
        ],
        "explain": "\"Walaal\" = brother or sister; friends your age call each other \"walaal\" too.",
        "explainFr": "« Walaal » = frère ou sœur ; les amis du même âge s'appellent aussi « walaal »."
      }
    ]
  },
  {
    "id": "so-s1c-6",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A visit to Awoowe Nuur",
    "titleFr": "Une visite chez Awoowe Nuur",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1c6-q1",
        "type": "multiple-choice",
        "question": "You arrive at Awoowe Nuur's home in the morning. What do you say?",
        "questionFr": "Tu arrives chez Awoowe Nuur le matin. Que dis-tu ?",
        "correctAnswer": "Subax wanaagsan, Awoowe",
        "options": [
          "Subax wanaagsan, Awoowe",
          "Habeen wanaagsan, Awoowe",
          "Nabadgelyo, Awoowe",
          "Iga raali ahaw, Awoowe"
        ],
        "talk": {
          "who": "elder",
          "line": "Soo dhawoow!",
          "wave": true
        }
      },
      {
        "id": "so-s1c6-q2",
        "type": "multiple-choice",
        "question": "You are leaving Awoowe's home. What do you say?",
        "questionFr": "Tu quittes la maison d'Awoowe. Que dis-tu ?",
        "correctAnswer": "Is arag",
        "options": [
          "Is arag",
          "Nabadgelyo",
          "Soo dhawoow",
          "Subax wanaagsan"
        ],
        "explain": "The one who leaves says \"Is arag\" (see you); the one who stays answers \"Nabadgelyo\" (go in peace).",
        "explainFr": "Celui qui part dit « Is arag » (à bientôt) ; celui qui reste répond « Nabadgelyo » (va en paix)."
      },
      {
        "id": "so-s1c6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Brother, sister, friend\" in Somali?",
        "questionFr": "Comment dit-on « Frère, sœur, ami » en somali ?",
        "correctAnswer": "Walaal",
        "options": [
          "Muddo dheer!",
          "Walaal",
          "Ilmo",
          "Waa nabad, alxamdulillaah"
        ],
        "explain": "\"Walaal\" = brother or sister; friends your age call each other \"walaal\" too.",
        "explainFr": "« Walaal » = frère ou sœur ; les amis du même âge s'appellent aussi « walaal »."
      },
      {
        "id": "so-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadhiiso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadhiiso. »",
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
        "explain": "\"Fadhiiso\" = sit down.",
        "explainFr": "« Fadhiiso » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Fadhiiso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1c6-q5",
        "type": "multiple-choice",
        "question": "What does \"Is ka warrama?\" mean?",
        "questionFr": "Que veut dire « Is ka warrama? » ?",
        "correctAnswer": "How are you all?",
        "options": [
          "Goodbye",
          "How are you all?",
          "Welcome",
          "I am off, I am going"
        ],
        "correctAnswerFr": "Comment allez-vous ?",
        "optionsFr": [
          "Au revoir",
          "Comment allez-vous ?",
          "Bienvenue",
          "Je m'en vais"
        ],
        "explain": "\"-a\" at the end = to many people: warran (one) -> warrama (all of you).",
        "explainFr": "« -a » à la fin = à plusieurs : warran (un) -> warrama (vous tous)."
      },
      {
        "id": "so-s1c6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see!\" in Somali?",
        "questionFr": "Comment dit-on « Ça fait longtemps ! » en somali ?",
        "correctAnswer": "Muddo dheer!",
        "options": [
          "Alxamdulillaah",
          "Muddo dheer!",
          "Walaal",
          "Waa nabad, alxamdulillaah"
        ],
        "explain": "\"Muddo\" = a time, \"dheer\" = long: said with a smile to someone you have not seen for a while.",
        "explainFr": "« Muddo » = une période, « dheer » = longue : dit en souriant à quelqu'un qu'on n'a pas vu depuis longtemps."
      },
      {
        "id": "so-s1c6-q7",
        "type": "multiple-choice",
        "question": "An older woman comes in: \"Assalaamu calaykum!\" What do you answer?",
        "questionFr": "Une femme âgée entre : « Assalaamu calaykum ! » Que réponds-tu ?",
        "correctAnswer": "Wacalaykum salaam, Eedo",
        "options": [
          "Wacalaykum salaam, Eedo",
          "Wacalaykum salaam, Adeer",
          "Wacalaykum salaam, walaal",
          "Iga raali ahaw"
        ]
      },
      {
        "id": "so-s1c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Somali?",
        "questionFr": "Comment dit-on « Salue ta mère pour moi » en somali ?",
        "correctAnswer": "Hooyadaa ii salaan",
        "options": [
          "Reerku ma nabad baa?",
          "Carruur",
          "Hooyadaa ii salaan",
          "Waan ka xumahay"
        ],
        "explain": "\"Ii salaan\" = greet for me.",
        "explainFr": "« Ii salaan » = salue pour moi."
      },
      {
        "id": "so-s1c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Your mother\" in Somali?",
        "questionFr": "Comment dit-on « Ta mère » en somali ?",
        "correctAnswer": "Hooyadaa",
        "options": [
          "Waan ka xumahay",
          "Hooyadaa",
          "Reerku ma nabad baa?",
          "Hooyadaa ii salaan"
        ],
        "explain": "\"Hooyo\" + \"-daa\" = your mother.",
        "explainFr": "« Hooyo » + « -daa » = ta mère."
      },
      {
        "id": "so-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadlan, biyo keen.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadlan, biyo keen. »",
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
        "explain": "Bring the grandfather water, with the right hand.",
        "explainFr": "Apporte de l'eau au grand-père, de la main droite.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, biyo keen.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1c6-q11",
        "type": "multiple-choice",
        "question": "Cabdi's father greets you: \"Galab wanaagsan!\" What do you answer?",
        "questionFr": "Le père de Cabdi te salue : « Galab wanaagsan ! » Que réponds-tu ?",
        "correctAnswer": "Galab wanaagsan, Adeer",
        "options": [
          "Galab wanaagsan, Adeer",
          "Galab wanaagsan, Eedo",
          "Galab wanaagsan, walaal",
          "Habeen wanaagsan"
        ]
      },
      {
        "id": "so-s1c6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye\" in Somali?",
        "questionFr": "Comment dit-on « Au revoir » en somali ?",
        "correctAnswer": "Nabadgelyo",
        "options": [
          "Nabadgelyo",
          "Waan fiicannahay",
          "Waan tagayaa",
          "Soo dhawoow"
        ],
        "explain": "\"Nabadgelyo\" = go in peace: said to the one who leaves.",
        "explainFr": "« Nabadgelyo » = va en paix : à celui qui part."
      },
      {
        "id": "so-s1c6-q13",
        "type": "multiple-choice",
        "question": "Awoowe tells you his leg hurts. What do you say?",
        "questionFr": "Awoowe te dit que sa jambe lui fait mal. Que dis-tu ?",
        "correctAnswer": "Waan ka xumahay, Awoowe",
        "options": [
          "Waan ka xumahay, Awoowe",
          "Soo dhawoow, Awoowe",
          "Aan tagno, Awoowe",
          "Subax wanaagsan, Awoowe"
        ]
      },
      {
        "id": "so-s1c6-q14",
        "type": "multiple-choice",
        "question": "How do you greet an older man politely?",
        "questionFr": "Comment salues-tu poliment un homme plus âgé ?",
        "correctAnswer": "Assalaamu calaykum, Adeer",
        "options": [
          "Assalaamu calaykum, Adeer",
          "Is ka warran, walaal",
          "Muddo dheer",
          "Adigana sidoo kale"
        ],
        "explain": "With an elder, start with \"Assalaamu calaykum\" and a title: Adeer (uncle, sir), Eedo (aunt), Awoowe, Ayeeyo. \"Walaal\" is for friends.",
        "explainFr": "Avec un ancien, commence par « Assalaamu calaykum » et un titre : Adeer (oncle, monsieur), Eedo (tante), Awoowe, Ayeeyo. « Walaal » est pour les amis."
      },
      {
        "id": "so-s1c6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"The right hand\" in Somali?",
        "questionFr": "Comment dit-on « La main droite » en somali ?",
        "correctAnswer": "Gacanta midig",
        "options": [
          "Awoowe",
          "Adeer",
          "Gacanta midig",
          "Ayeeyo"
        ],
        "explain": "\"Gacan\" = hand, \"midig\" = right: give and take with the right hand.",
        "explainFr": "« Gacan » = main, « midig » = droite : on donne et on reçoit de la main droite."
      },
      {
        "id": "so-s1c6-q16",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Kac.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Kac. »",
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
        "explain": "\"Kac\" = stand up: it is time to go.",
        "explainFr": "« Kac » = lève-toi : il est l'heure de partir.",
        "act": {
          "scene": "obi",
          "line": "Kac.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1c6-q17",
        "type": "multiple-choice",
        "question": "What does \"Reerku ma nabad baa?\" mean?",
        "questionFr": "Que veut dire « Reerku ma nabad baa? » ?",
        "correctAnswer": "Is the family well?",
        "options": [
          "Family",
          "I am sorry",
          "Is the family well?",
          "Your mother"
        ],
        "correctAnswerFr": "La famille va bien ?",
        "optionsFr": [
          "Famille",
          "Je suis désolé",
          "La famille va bien ?",
          "Ta mère"
        ],
        "explain": "\"Reer\" = the household, the family at home: is the family at peace?",
        "explainFr": "« Reer » = la maisonnée, la famille : la famille est-elle en paix ?"
      },
      {
        "id": "so-s1c6-q18",
        "type": "multiple-choice",
        "question": "What does \"Qoys\" mean?",
        "questionFr": "Que veut dire « Qoys » ?",
        "correctAnswer": "Family",
        "options": [
          "Children",
          "Family",
          "Is the family well?",
          "I am sorry"
        ],
        "correctAnswerFr": "Famille",
        "optionsFr": [
          "Enfants",
          "Famille",
          "La famille va bien ?",
          "Je suis désolé"
        ],
        "explain": "\"Qoys\" = Family.",
        "explainFr": "« Qoys » = Famille."
      },
      {
        "id": "so-s1c6-q19",
        "type": "multiple-choice",
        "question": "You leave. What do you say to Awoowe?",
        "questionFr": "Tu pars. Que dis-tu à Awoowe ?",
        "correctAnswer": "Is arag, Awoowe",
        "options": [
          "Is arag, Awoowe",
          "Soo dhawoow, Awoowe",
          "Waan ka xumahay, Awoowe",
          "Subax wanaagsan, Awoowe"
        ]
      },
      {
        "id": "so-s1c6-q20",
        "type": "multiple-choice",
        "question": "What does \"Nabadgelyo\" mean?",
        "questionFr": "Que veut dire « Nabadgelyo » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "Goodbye",
          "We are fine",
          "Everyone, all",
          "How are you all?"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Au revoir",
          "Nous allons bien",
          "Tout le monde",
          "Comment allez-vous ?"
        ],
        "explain": "\"Nabadgelyo\" = go in peace: said to the one who leaves.",
        "explainFr": "« Nabadgelyo » = va en paix : à celui qui part."
      }
    ]
  },
  {
    "id": "so-s1c-7",
    "stageId": "somali-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Awoowe Nuur's respect test",
    "titleFr": "L'épreuve du respect d'Awoowe Nuur",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-s1c7-q1",
        "type": "multiple-choice",
        "question": "The grandfather's respect test. He offers you a cup of tea. What do you do?",
        "questionFr": "L'épreuve du respect. Le grand-père t'offre une tasse de thé. Que fais-tu ?",
        "correctAnswer": "Take it with the right hand and give thanks",
        "options": [
          "Take it with the right hand and give thanks",
          "Grab it with the left hand, saying nothing",
          "Say Nabadgelyo and leave",
          "Say Maya"
        ],
        "correctAnswerFr": "La prendre de la main droite et remercier",
        "optionsFr": [
          "La prendre de la main droite et remercier",
          "L'attraper de la main gauche sans rien dire",
          "Dire Nabadgelyo et partir",
          "Dire Maya"
        ],
        "talk": {
          "who": "elder",
          "line": "Qaado shaahan.",
          "wave": true,
          "reply": "Mahadsanid, Awoowe!"
        }
      },
      {
        "id": "so-s1c7-m1",
        "type": "type-answer",
        "question": "Type \"Is it peace?\" in Somali",
        "questionFr": "Écris « Tout va bien ? » en somali",
        "correctAnswer": "Ma nabad baa",
        "explain": "\"Ma nabad baa?\" = Is it peace?",
        "explainFr": "« Ma nabad baa? » = Tout va bien ?"
      },
      {
        "id": "so-s1c7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Children\" in Somali?",
        "questionFr": "Comment dit-on « Enfants » en somali ?",
        "correctAnswer": "Carruur",
        "options": [
          "Carruur",
          "Waan ka xumahay",
          "Hooyadaa ii salaan",
          "Qoys"
        ],
        "explain": "\"Carruur\" = Children.",
        "explainFr": "« Carruur » = Enfants."
      },
      {
        "id": "so-s1c7-m3",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadhiiso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadhiiso. »",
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
        "explain": "\"Fadhiiso\" = sit down.",
        "explainFr": "« Fadhiiso » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Fadhiiso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1c7-m4",
        "type": "type-answer",
        "question": "Type \"Your mother\" in Somali",
        "questionFr": "Écris « Ta mère » en somali",
        "correctAnswer": "Hooyadaa",
        "explain": "\"Hooyo\" + \"-daa\" = your mother.",
        "explainFr": "« Hooyo » + « -daa » = ta mère."
      },
      {
        "id": "so-s1c7-m5",
        "type": "multiple-choice",
        "question": "What does \"Soo dhawoow\" mean?",
        "questionFr": "Que veut dire « Soo dhawoow » ?",
        "correctAnswer": "Welcome",
        "options": [
          "We are fine",
          "I am off, I am going",
          "Welcome",
          "Goodbye"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Nous allons bien",
          "Je m'en vais",
          "Bienvenue",
          "Au revoir"
        ],
        "explain": "\"Soo dhawoow\" = come near: welcome (to one person). To many: \"Soo dhawaada\".",
        "explainFr": "« Soo dhawoow » = approche : bienvenue (à une personne). À plusieurs : « Soo dhawaada »."
      },
      {
        "id": "so-s1c7-m6",
        "type": "multiple-choice",
        "question": "You are leaving Awoowe's home. What do you say?",
        "questionFr": "Tu quittes la maison d'Awoowe. Que dis-tu ?",
        "correctAnswer": "Is arag",
        "options": [
          "Is arag",
          "Nabadgelyo",
          "Soo dhawoow",
          "Subax wanaagsan"
        ],
        "explain": "The one who leaves says \"Is arag\" (see you); the one who stays answers \"Nabadgelyo\" (go in peace).",
        "explainFr": "Celui qui part dit « Is arag » (à bientôt) ; celui qui reste répond « Nabadgelyo » (va en paix)."
      },
      {
        "id": "so-s1c7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Somali?",
        "questionFr": "Comment dit-on « Salue ta mère pour moi » en somali ?",
        "correctAnswer": "Hooyadaa ii salaan",
        "options": [
          "Reerku ma nabad baa?",
          "Carruur",
          "Hooyadaa ii salaan",
          "Waan ka xumahay"
        ],
        "explain": "\"Ii salaan\" = greet for me.",
        "explainFr": "« Ii salaan » = salue pour moi."
      },
      {
        "id": "so-s1c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Is it peace?\" in Somali?",
        "questionFr": "Comment dit-on « Tout va bien ? » en somali ?",
        "correctAnswer": "Ma nabad baa?",
        "options": [
          "Ma nabad baa?",
          "Muddo dheer!",
          "Waa nabad, alxamdulillaah",
          "Alxamdulillaah"
        ],
        "explain": "\"Ma nabad baa?\" = Is it peace?",
        "explainFr": "« Ma nabad baa? » = Tout va bien ?"
      },
      {
        "id": "so-s1c7-m9",
        "type": "multiple-choice",
        "question": "What does \"Ayeeyo\" mean?",
        "questionFr": "Que veut dire « Ayeeyo » ?",
        "correctAnswer": "Grandmother",
        "options": [
          "Mother",
          "Grandmother",
          "Aunt, madam",
          "Uncle, sir"
        ],
        "correctAnswerFr": "Grand-mère",
        "optionsFr": [
          "Mère",
          "Grand-mère",
          "Tante, madame",
          "Oncle, monsieur"
        ],
        "explain": "\"Ayeeyo\" = Grandmother.",
        "explainFr": "« Ayeeyo » = Grand-mère."
      },
      {
        "id": "so-s1c7-m10",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadlan, biyo keen.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadlan, biyo keen. »",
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
        "explain": "Bring the grandfather water, with the right hand.",
        "explainFr": "Apporte de l'eau au grand-père, de la main droite.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, biyo keen.",
          "npc": "elder"
        }
      },
      {
        "id": "so-s1c7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Somali?",
        "questionFr": "Comment dit-on « Comment allez-vous ? » en somali ?",
        "correctAnswer": "Is ka warrama?",
        "options": [
          "Waan tagayaa",
          "Soo dhawoow",
          "Is ka warrama?",
          "Waan fiicannahay"
        ],
        "explain": "\"-a\" at the end = to many people: warran (one) -> warrama (all of you).",
        "explainFr": "« -a » à la fin = à plusieurs : warran (un) -> warrama (vous tous)."
      },
      {
        "id": "so-s1c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Uncle, sir\" in Somali?",
        "questionFr": "Comment dit-on « Oncle, monsieur » en somali ?",
        "correctAnswer": "Adeer",
        "options": [
          "Aabo",
          "Awoowe",
          "Adeer",
          "Ayeeyo"
        ],
        "explain": "\"Adeer\" = your father's brother, and the respect word for any older man.",
        "explainFr": "« Adeer » = le frère de ton père, et le mot de respect pour tout homme plus âgé."
      },
      {
        "id": "so-s1c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Mother\" in Somali?",
        "questionFr": "Comment dit-on « Mère » en somali ?",
        "correctAnswer": "Hooyo",
        "options": [
          "Adeer",
          "Eedo",
          "Hooyo",
          "Gacanta midig"
        ],
        "explain": "\"Hooyo\" = mother. Somali mothers also call their own children \"hooyo\" with love.",
        "explainFr": "« Hooyo » = mère. Les mères somalies appellent aussi leurs enfants « hooyo » avec tendresse."
      },
      {
        "id": "so-s1c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Somali?",
        "questionFr": "Comment dit-on « Je m'en vais » en somali ?",
        "correctAnswer": "Waan tagayaa",
        "options": [
          "Waan tagayaa",
          "Is ka warrama?",
          "Nabadgelyo",
          "Soo dhawoow"
        ],
        "explain": "\"Waan tagayaa\" = I am off, I am going.",
        "explainFr": "« Waan tagayaa » = Je m'en vais."
      },
      {
        "id": "so-s1c7-m15",
        "type": "multiple-choice",
        "question": "What does \"Eedo\" mean?",
        "questionFr": "Que veut dire « Eedo » ?",
        "correctAnswer": "Aunt, madam",
        "options": [
          "Father",
          "The right hand",
          "Grandfather",
          "Aunt, madam"
        ],
        "correctAnswerFr": "Tante, madame",
        "optionsFr": [
          "Père",
          "La main droite",
          "Grand-père",
          "Tante, madame"
        ],
        "explain": "\"Eedo\" = your father's sister, and the respect word for an older woman.",
        "explainFr": "« Eedo » = la sœur de ton père, et le mot de respect pour une femme plus âgée."
      },
      {
        "id": "so-s1c7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Praise God\" in Somali?",
        "questionFr": "Comment dit-on « Dieu merci » en somali ?",
        "correctAnswer": "Alxamdulillaah",
        "options": [
          "Alxamdulillaah",
          "Muddo dheer!",
          "Ma nabad baa?",
          "Ilmo"
        ],
        "explain": "\"Alxamdulillaah\" = Praise God.",
        "explainFr": "« Alxamdulillaah » = Dieu merci."
      },
      {
        "id": "so-s1c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Brother, sister, friend\" in Somali?",
        "questionFr": "Comment dit-on « Frère, sœur, ami » en somali ?",
        "correctAnswer": "Walaal",
        "options": [
          "Muddo dheer!",
          "Walaal",
          "Ilmo",
          "Waa nabad, alxamdulillaah"
        ],
        "explain": "\"Walaal\" = brother or sister; friends your age call each other \"walaal\" too.",
        "explainFr": "« Walaal » = frère ou sœur ; les amis du même âge s'appellent aussi « walaal »."
      },
      {
        "id": "so-s1c7-m18",
        "type": "type-answer",
        "question": "Type \"Family\" in Somali",
        "questionFr": "Écris « Famille » en somali",
        "correctAnswer": "Qoys",
        "explain": "\"Qoys\" = Family.",
        "explainFr": "« Qoys » = Famille."
      },
      {
        "id": "so-s1c7-q20",
        "type": "multiple-choice",
        "question": "The grandfather smiles: \"Ilmo wanaagsan baad tahay!\" What does it mean?",
        "questionFr": "Le grand-père sourit : « Ilmo wanaagsan baad tahay ! » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Ilmo wanaagsan\" = a good child, \"baad tahay\" = you are. That is you now!",
        "explainFr": "« Ilmo wanaagsan » = un bon enfant, « baad tahay » = tu es. C'est toi maintenant !",
        "talk": {
          "who": "elder",
          "line": "Ilmo wanaagsan baad tahay!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // >>> stage-2 (art/lessons/somali_stage2.py)
  {
    "id": "so-k2a-1",
    "stageId": "somali-stage-2",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Soo dhawoow! Arriving at Awoowe's house",
    "titleFr": "Soo dhawoow ! Arriver chez Awoowe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2a1-q1",
        "type": "multiple-choice",
        "question": "You reach Awoowe Nuur's house. He greets you at the door. What does he say?",
        "questionFr": "Tu arrives chez Awoowe Nuur. Il t'accueille à la porte. Que dit-il ?",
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
          "line": "Soo dhawoow!",
          "wave": true,
          "reply": "Mahadsanid, Awoowe!"
        }
      },
      {
        "id": "so-k2a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Aqal\" mean?",
        "questionFr": "Que veut dire « Aqal » ?",
        "correctAnswer": "House, home (traditional)",
        "options": [
          "Sit here",
          "Come in, help yourself",
          "Come in",
          "House, home (traditional)"
        ],
        "correctAnswerFr": "Maison (traditionnelle)",
        "optionsFr": [
          "Assieds-toi ici",
          "Entre, sers-toi",
          "Entre",
          "Maison (traditionnelle)"
        ],
        "explain": "\"Aqal\" = a house; the nomads' round aqal is made of bent sticks and mats.",
        "explainFr": "« Aqal » = une maison ; l'aqal rond des nomades est fait de branches courbées et de nattes."
      },
      {
        "id": "so-k2a1-q3",
        "type": "multiple-choice",
        "question": "What does \"Marti\" mean?",
        "questionFr": "Que veut dire « Marti » ?",
        "correctAnswer": "Guest, visitor",
        "options": [
          "Hospitality",
          "Guest, visitor",
          "House, home (traditional)",
          "Come in"
        ],
        "correctAnswerFr": "Invité, visiteur",
        "optionsFr": [
          "Hospitalité",
          "Invité, visiteur",
          "Maison (traditionnelle)",
          "Entre"
        ],
        "explain": "\"Marti\" = Guest, visitor.",
        "explainFr": "« Marti » = Invité, visiteur."
      },
      {
        "id": "so-k2a1-q4",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Soo dhawoow. Halkan fadhiiso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Soo dhawoow. Halkan fadhiiso. »",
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
        "explain": "The grandfather welcomes you and asks you to sit.",
        "explainFr": "Le grand-père t'accueille et te demande de t'asseoir.",
        "act": {
          "scene": "obi",
          "line": "Soo dhawoow. Halkan fadhiiso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2a1-q5",
        "type": "multiple-choice",
        "question": "What does \"Martisoor\" mean?",
        "questionFr": "Que veut dire « Martisoor » ?",
        "correctAnswer": "Hospitality",
        "options": [
          "Hospitality",
          "Come in",
          "Sit here",
          "House, home (traditional)"
        ],
        "correctAnswerFr": "Hospitalité",
        "optionsFr": [
          "Hospitalité",
          "Entre",
          "Assieds-toi ici",
          "Maison (traditionnelle)"
        ],
        "explain": "\"Martisoor\" = feeding and caring for guests (marti = guest, soor = food).",
        "explainFr": "« Martisoor » = nourrir et soigner les invités (marti = invité, soor = nourriture)."
      },
      {
        "id": "so-k2a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Bismillaah\" mean?",
        "questionFr": "Que veut dire « Bismillaah » ?",
        "correctAnswer": "Come in, help yourself",
        "options": [
          "Sit here",
          "Come in, help yourself",
          "Hospitality",
          "Come in"
        ],
        "correctAnswerFr": "Entre, sers-toi",
        "optionsFr": [
          "Assieds-toi ici",
          "Entre, sers-toi",
          "Hospitalité",
          "Entre"
        ],
        "explain": "\"Bismillaah\" = in the name of God: said to invite someone in, or to eat.",
        "explainFr": "« Bismillaah » = au nom de Dieu : pour inviter quelqu'un à entrer, ou à manger."
      },
      {
        "id": "so-k2a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Soo gal\" mean?",
        "questionFr": "Que veut dire « Soo gal » ?",
        "correctAnswer": "Come in",
        "options": [
          "House, home (traditional)",
          "Come in",
          "Come in, help yourself",
          "Hospitality"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Maison (traditionnelle)",
          "Entre",
          "Entre, sers-toi",
          "Hospitalité"
        ],
        "explain": "\"Soo\" = toward here, \"gal\" = enter.",
        "explainFr": "« Soo » = vers ici, « gal » = entre."
      },
      {
        "id": "so-k2a1-q8",
        "type": "multiple-choice",
        "question": "A guest sits down in a Somali home. What comes first?",
        "questionFr": "Un invité s'assoit dans une maison somalie. Que vient-il en premier ?",
        "correctAnswer": "Water or tea to drink",
        "options": [
          "Water or tea to drink",
          "A bill to pay",
          "A song",
          "A test"
        ],
        "correctAnswerFr": "De l'eau ou du thé à boire",
        "optionsFr": [
          "De l'eau ou du thé à boire",
          "Une note à payer",
          "Une chanson",
          "Un examen"
        ],
        "explain": "Martisoor: the guest gets water and a seat first, then sweet spiced tea (shaah) and food. A guest is never sent away hungry.",
        "explainFr": "Le martisoor : l'invité reçoit d'abord de l'eau et un siège, puis du thé sucré aux épices (shaah) et à manger. On ne renvoie jamais un invité affamé."
      },
      {
        "id": "so-k2a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Halkan fadhiiso\" mean?",
        "questionFr": "Que veut dire « Halkan fadhiiso » ?",
        "correctAnswer": "Sit here",
        "options": [
          "Come in",
          "Hospitality",
          "Sit here",
          "House, home (traditional)"
        ],
        "correctAnswerFr": "Assieds-toi ici",
        "optionsFr": [
          "Entre",
          "Hospitalité",
          "Assieds-toi ici",
          "Maison (traditionnelle)"
        ],
        "explain": "\"Halkan\" = here, \"fadhiiso\" = sit down.",
        "explainFr": "« Halkan » = ici, « fadhiiso » = assieds-toi."
      },
      {
        "id": "so-k2a1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, visitor\" in Somali?",
        "questionFr": "Comment dit-on « Invité, visiteur » en somali ?",
        "correctAnswer": "Marti",
        "options": [
          "Marti",
          "Aqal",
          "Halkan fadhiiso",
          "Soo gal"
        ],
        "explain": "\"Marti\" = Guest, visitor.",
        "explainFr": "« Marti » = Invité, visiteur."
      },
      {
        "id": "so-k2a1-q11",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Biyo u keen martida.\"",
        "questionFr": "Fais ce que dit Hodan : « Biyo u keen martida. »",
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
        "explain": "\"U keen martida\" = bring for the guest.",
        "explainFr": "« U keen martida » = apporte pour l'invité.",
        "act": {
          "scene": "obi",
          "line": "Biyo u keen martida.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2a1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sit here\" in Somali?",
        "questionFr": "Comment dit-on « Assieds-toi ici » en somali ?",
        "correctAnswer": "Halkan fadhiiso",
        "options": [
          "Halkan fadhiiso",
          "Soo gal",
          "Aqal",
          "Marti"
        ],
        "explain": "\"Halkan\" = here, \"fadhiiso\" = sit down.",
        "explainFr": "« Halkan » = ici, « fadhiiso » = assieds-toi."
      },
      {
        "id": "so-k2a1-q13",
        "type": "type-answer",
        "question": "Type \"House, home (traditional)\" in Somali",
        "questionFr": "Écris « Maison (traditionnelle) » en somali",
        "correctAnswer": "Aqal",
        "explain": "\"Aqal\" = a house; the nomads' round aqal is made of bent sticks and mats.",
        "explainFr": "« Aqal » = une maison ; l'aqal rond des nomades est fait de branches courbées et de nattes."
      },
      {
        "id": "so-k2a1-q14",
        "type": "multiple-choice",
        "question": "At the door you say \"Assalaamu calaykum\". Awoowe answers \"Bismillaah, soo gal!\" What does he mean?",
        "questionFr": "À la porte tu dis « Assalaamu calaykum ». Awoowe répond « Bismillaah, soo gal ! » Que veut-il dire ?",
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
          "line": "Bismillaah, soo gal!",
          "wave": true
        }
      },
      {
        "id": "so-k2a1-q15",
        "type": "type-answer",
        "question": "Type \"Guest, visitor\" in Somali",
        "questionFr": "Écris « Invité, visiteur » en somali",
        "correctAnswer": "Marti",
        "explain": "\"Marti\" = Guest, visitor.",
        "explainFr": "« Marti » = Invité, visiteur."
      },
      {
        "id": "so-k2a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Come in\" in Somali?",
        "questionFr": "Comment dit-on « Entre » en somali ?",
        "correctAnswer": "Soo gal",
        "options": [
          "Soo gal",
          "Martisoor",
          "Aqal",
          "Marti"
        ],
        "explain": "\"Soo\" = toward here, \"gal\" = enter.",
        "explainFr": "« Soo » = vers ici, « gal » = entre."
      },
      {
        "id": "so-k2a1-q17",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Kaalay halkan, marti.\"",
        "questionFr": "Fais ce que dit Hodan : « Kaalay halkan, marti. »",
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
        "explain": "Hodan calls the guest over: you!",
        "explainFr": "Hodan appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "Kaalay halkan, marti.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"House, home (traditional)\" in Somali?",
        "questionFr": "Comment dit-on « Maison (traditionnelle) » en somali ?",
        "correctAnswer": "Aqal",
        "options": [
          "Aqal",
          "Martisoor",
          "Marti",
          "Halkan fadhiiso"
        ],
        "explain": "\"Aqal\" = a house; the nomads' round aqal is made of bent sticks and mats.",
        "explainFr": "« Aqal » = une maison ; l'aqal rond des nomades est fait de branches courbées et de nattes."
      },
      {
        "id": "so-k2a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Come in, help yourself\" in Somali?",
        "questionFr": "Comment dit-on « Entre, sers-toi » en somali ?",
        "correctAnswer": "Bismillaah",
        "options": [
          "Soo gal",
          "Bismillaah",
          "Marti",
          "Martisoor"
        ],
        "explain": "\"Bismillaah\" = in the name of God: said to invite someone in, or to eat.",
        "explainFr": "« Bismillaah » = au nom de Dieu : pour inviter quelqu'un à entrer, ou à manger."
      },
      {
        "id": "so-k2a1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Hospitality\" in Somali?",
        "questionFr": "Comment dit-on « Hospitalité » en somali ?",
        "correctAnswer": "Martisoor",
        "options": [
          "Marti",
          "Martisoor",
          "Bismillaah",
          "Soo gal"
        ],
        "explain": "\"Martisoor\" = feeding and caring for guests (marti = guest, soor = food).",
        "explainFr": "« Martisoor » = nourrir et soigner les invités (marti = invité, soor = nourriture)."
      }
    ]
  },
  {
    "id": "so-k2a-2",
    "stageId": "somali-stage-2",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Fadlan, mahadsanid: please and thank you",
    "titleFr": "Fadlan, mahadsanid : s'il te plaît et merci",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2a2-q1",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadlan, biyo i sii.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadlan, biyo i sii. »",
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
        "explain": "\"Biyo i sii\" = give me water: the grandfather asks politely.",
        "explainFr": "« Biyo i sii » = donne-moi de l'eau : le grand-père demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, biyo i sii.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Aad baad u mahadsantahay\" mean?",
        "questionFr": "Que veut dire « Aad baad u mahadsantahay » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Thank you very much",
          "Take (this)",
          "It's nothing, no problem",
          "Bring me"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Merci beaucoup",
          "Prends",
          "Ce n'est rien",
          "Apporte-moi"
        ],
        "explain": "\"Aad u\" = very: thank you very much.",
        "explainFr": "« Aad u » = très : merci beaucoup."
      },
      {
        "id": "so-k2a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Waxba ma aha\" mean?",
        "questionFr": "Que veut dire « Waxba ma aha » ?",
        "correctAnswer": "It's nothing, no problem",
        "options": [
          "Bring me",
          "Dates (the fruit)",
          "It's nothing, no problem",
          "Thank you very much"
        ],
        "correctAnswerFr": "Ce n'est rien",
        "optionsFr": [
          "Apporte-moi",
          "Dattes",
          "Ce n'est rien",
          "Merci beaucoup"
        ],
        "explain": "\"Waxba\" = nothing, \"ma aha\" = is not: it is nothing.",
        "explainFr": "« Waxba » = rien, « ma aha » = n'est pas : ce n'est rien."
      },
      {
        "id": "so-k2a2-q4",
        "type": "multiple-choice",
        "question": "What does \"Baradho\" mean?",
        "questionFr": "Que veut dire « Baradho » ?",
        "correctAnswer": "Potato",
        "options": [
          "Dates (the fruit)",
          "Bring me",
          "Potato",
          "It's nothing, no problem"
        ],
        "correctAnswerFr": "Pomme de terre",
        "optionsFr": [
          "Dattes",
          "Apporte-moi",
          "Pomme de terre",
          "Ce n'est rien"
        ],
        "explain": "\"Baradho\" = Potato.",
        "explainFr": "« Baradho » = Pomme de terre."
      },
      {
        "id": "so-k2a2-q5",
        "type": "multiple-choice",
        "question": "Awoowe says \"Aad baad u mahadsantahay!\" What do you answer?",
        "questionFr": "Awoowe dit « Aad baad u mahadsantahay ! » Que réponds-tu ?",
        "correctAnswer": "Waxba ma aha",
        "options": [
          "Waxba ma aha",
          "Soo dhawoow",
          "Halkan fadhiiso",
          "Iga raali ahaw"
        ],
        "talk": {
          "who": "elder",
          "line": "Aad baad u mahadsantahay!",
          "wave": true,
          "reply": "Waxba ma aha, Awoowe!"
        }
      },
      {
        "id": "so-k2a2-q6",
        "type": "multiple-choice",
        "question": "What does \"I keen\" mean?",
        "questionFr": "Que veut dire « I keen » ?",
        "correctAnswer": "Bring me",
        "options": [
          "Dates (the fruit)",
          "Bring me",
          "Take (this)",
          "It's nothing, no problem"
        ],
        "correctAnswerFr": "Apporte-moi",
        "optionsFr": [
          "Dattes",
          "Apporte-moi",
          "Prends",
          "Ce n'est rien"
        ],
        "explain": "\"I\" = me, \"keen\" = bring.",
        "explainFr": "« I » = me, « keen » = apporte."
      },
      {
        "id": "so-k2a2-q7",
        "type": "multiple-choice",
        "question": "What does \"Qaado\" mean?",
        "questionFr": "Que veut dire « Qaado » ?",
        "correctAnswer": "Take (this)",
        "options": [
          "Take (this)",
          "Potato",
          "Dates (the fruit)",
          "Bring me"
        ],
        "correctAnswerFr": "Prends",
        "optionsFr": [
          "Prends",
          "Pomme de terre",
          "Dattes",
          "Apporte-moi"
        ],
        "explain": "\"Qaado\" = Take (this).",
        "explainFr": "« Qaado » = Prends."
      },
      {
        "id": "so-k2a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Timir\" mean?",
        "questionFr": "Que veut dire « Timir » ?",
        "correctAnswer": "Dates (the fruit)",
        "options": [
          "Take (this)",
          "Thank you very much",
          "Dates (the fruit)",
          "Bring me"
        ],
        "correctAnswerFr": "Dattes",
        "optionsFr": [
          "Prends",
          "Merci beaucoup",
          "Dattes",
          "Apporte-moi"
        ],
        "explain": "\"Timir\" = Dates (the fruit).",
        "explainFr": "« Timir » = Dattes."
      },
      {
        "id": "so-k2a2-q9",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Fadlan, baradhada i keen.\"",
        "questionFr": "Fais ce que dit Hodan : « Fadlan, baradhada i keen. »",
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
        "explain": "\"Baradhada i keen\" = bring me the potatoes.",
        "explainFr": "« Baradhada i keen » = apporte-moi les pommes de terre.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, baradhada i keen.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2a2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"It's nothing, no problem\" in Somali?",
        "questionFr": "Comment dit-on « Ce n'est rien » en somali ?",
        "correctAnswer": "Waxba ma aha",
        "options": [
          "Waxba ma aha",
          "Baradho",
          "Timir",
          "I keen"
        ],
        "explain": "\"Waxba\" = nothing, \"ma aha\" = is not: it is nothing.",
        "explainFr": "« Waxba » = rien, « ma aha » = n'est pas : ce n'est rien."
      },
      {
        "id": "so-k2a2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Potato\" in Somali?",
        "questionFr": "Comment dit-on « Pomme de terre » en somali ?",
        "correctAnswer": "Baradho",
        "options": [
          "Aad baad u mahadsantahay",
          "Qaado",
          "Baradho",
          "I keen"
        ],
        "explain": "\"Baradho\" = Potato.",
        "explainFr": "« Baradho » = Pomme de terre."
      },
      {
        "id": "so-k2a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Bring me\" in Somali?",
        "questionFr": "Comment dit-on « Apporte-moi » en somali ?",
        "correctAnswer": "I keen",
        "options": [
          "Timir",
          "Waxba ma aha",
          "I keen",
          "Aad baad u mahadsantahay"
        ],
        "explain": "\"I\" = me, \"keen\" = bring.",
        "explainFr": "« I » = me, « keen » = apporte."
      },
      {
        "id": "so-k2a2-q13",
        "type": "multiple-choice",
        "question": "Cabdi hands you a potato: \"Qaado!\" What does he mean?",
        "questionFr": "Cabdi te tend une pomme de terre : « Qaado ! » Que veut-il dire ?",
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
          "line": "Qaado!",
          "reply": "Mahadsanid!"
        }
      },
      {
        "id": "so-k2a2-q14",
        "type": "type-answer",
        "question": "Type \"It's nothing, no problem\" in Somali",
        "questionFr": "Écris « Ce n'est rien » en somali",
        "correctAnswer": "Waxba ma aha",
        "explain": "\"Waxba\" = nothing, \"ma aha\" = is not: it is nothing.",
        "explainFr": "« Waxba » = rien, « ma aha » = n'est pas : ce n'est rien."
      },
      {
        "id": "so-k2a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Somali?",
        "questionFr": "Comment dit-on « Merci beaucoup » en somali ?",
        "correctAnswer": "Aad baad u mahadsantahay",
        "options": [
          "Timir",
          "Qaado",
          "Baradho",
          "Aad baad u mahadsantahay"
        ],
        "explain": "\"Aad u\" = very: thank you very much.",
        "explainFr": "« Aad u » = très : merci beaucoup."
      },
      {
        "id": "so-k2a2-q16",
        "type": "type-answer",
        "question": "Type \"Bring me\" in Somali",
        "questionFr": "Écris « Apporte-moi » en somali",
        "correctAnswer": "I keen",
        "explain": "\"I\" = me, \"keen\" = bring.",
        "explainFr": "« I » = me, « keen » = apporte."
      },
      {
        "id": "so-k2a2-q17",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Fadlan, kolaygayga qaado.\"",
        "questionFr": "Fais ce que dit Hodan : « Fadlan, kolaygayga qaado. »",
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
        "explain": "Help her: take her basket (\"kolaygayga\" = my basket).",
        "explainFr": "Aide-la : prends son panier (« kolaygayga » = mon panier).",
        "act": {
          "scene": "obi",
          "line": "Fadlan, kolaygayga qaado.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Dates (the fruit)\" in Somali?",
        "questionFr": "Comment dit-on « Dattes » en somali ?",
        "correctAnswer": "Timir",
        "options": [
          "Waxba ma aha",
          "Aad baad u mahadsantahay",
          "Timir",
          "Baradho"
        ],
        "explain": "\"Timir\" = Dates (the fruit).",
        "explainFr": "« Timir » = Dattes."
      },
      {
        "id": "so-k2a2-q19",
        "type": "type-answer",
        "question": "Type \"Potato\" in Somali",
        "questionFr": "Écris « Pomme de terre » en somali",
        "correctAnswer": "Baradho",
        "explain": "\"Baradho\" = Potato.",
        "explainFr": "« Baradho » = Pomme de terre."
      },
      {
        "id": "so-k2a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Take (this)\" in Somali?",
        "questionFr": "Comment dit-on « Prends » en somali ?",
        "correctAnswer": "Qaado",
        "options": [
          "Qaado",
          "Baradho",
          "Timir",
          "Aad baad u mahadsantahay"
        ],
        "explain": "\"Qaado\" = Take (this).",
        "explainFr": "« Qaado » = Prends."
      }
    ]
  },
  {
    "id": "so-k2a-3",
    "stageId": "somali-stage-2",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Iga raali ahaw! Saying sorry",
    "titleFr": "Iga raali ahaw ! Demander pardon",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2a3-q1",
        "type": "multiple-choice",
        "question": "What does \"Waan qaldamay\" mean?",
        "questionFr": "Que veut dire « Waan qaldamay » ?",
        "correctAnswer": "I made a mistake",
        "options": [
          "I made a mistake",
          "Be careful",
          "I am hurt",
          "Do not worry"
        ],
        "correctAnswerFr": "Je me suis trompé",
        "optionsFr": [
          "Je me suis trompé",
          "Fais attention",
          "Je me suis blessé",
          "Ne t'inquiète pas"
        ],
        "explain": "\"Waan qaldamay\" = I made a mistake.",
        "explainFr": "« Waan qaldamay » = Je me suis trompé."
      },
      {
        "id": "so-k2a3-q2",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Kolaygii wuu dhacay! Fadlan, qaado.\"",
        "questionFr": "Fais ce que dit Hodan : « Kolaygii wuu dhacay! Fadlan, qaado. »",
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
        "explain": "\"Wuu dhacay\" = it fell; \"qaado\" = pick it up.",
        "explainFr": "« Wuu dhacay » = c'est tombé ; « qaado » = ramasse-le.",
        "act": {
          "scene": "obi",
          "line": "Kolaygii wuu dhacay! Fadlan, qaado.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Way dhacday\" mean?",
        "questionFr": "Que veut dire « Way dhacday » ?",
        "correctAnswer": "It fell",
        "options": [
          "No problem",
          "Do not worry",
          "It fell",
          "I am hurt"
        ],
        "correctAnswerFr": "Ça est tombé",
        "optionsFr": [
          "Pas de problème",
          "Ne t'inquiète pas",
          "Ça est tombé",
          "Je me suis blessé"
        ],
        "explain": "\"Way dhacday\" = It fell.",
        "explainFr": "« Way dhacday » = Ça est tombé."
      },
      {
        "id": "so-k2a3-q4",
        "type": "multiple-choice",
        "question": "What does \"Waan dhaawacmay\" mean?",
        "questionFr": "Que veut dire « Waan dhaawacmay » ?",
        "correctAnswer": "I am hurt",
        "options": [
          "I am hurt",
          "No problem",
          "It fell",
          "I made a mistake"
        ],
        "correctAnswerFr": "Je me suis blessé",
        "optionsFr": [
          "Je me suis blessé",
          "Pas de problème",
          "Ça est tombé",
          "Je me suis trompé"
        ],
        "explain": "\"Waan dhaawacmay\" = I am hurt.",
        "explainFr": "« Waan dhaawacmay » = Je me suis blessé."
      },
      {
        "id": "so-k2a3-q5",
        "type": "multiple-choice",
        "question": "You knock over Awoowe's cup of tea. What do you say?",
        "questionFr": "Tu renverses la tasse de thé d'Awoowe. Que dis-tu ?",
        "correctAnswer": "Iga raali ahaw, Awoowe",
        "options": [
          "Iga raali ahaw, Awoowe",
          "Soo dhawoow, Awoowe",
          "Soo gal, Awoowe",
          "Aan tagno, Awoowe"
        ],
        "explain": "\"Iga raali ahaw\" = forgive me, I am sorry: for your own mistake.",
        "explainFr": "« Iga raali ahaw » = pardonne-moi : pour ta propre erreur."
      },
      {
        "id": "so-k2a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ha welwelin\" mean?",
        "questionFr": "Que veut dire « Ha welwelin » ?",
        "correctAnswer": "Do not worry",
        "options": [
          "Be careful",
          "It fell",
          "Do not worry",
          "I am hurt"
        ],
        "correctAnswerFr": "Ne t'inquiète pas",
        "optionsFr": [
          "Fais attention",
          "Ça est tombé",
          "Ne t'inquiète pas",
          "Je me suis blessé"
        ],
        "explain": "\"Ha\" + verb = do not: ha welwelin = do not worry.",
        "explainFr": "« Ha » + verbe = ne ... pas : ha welwelin = ne t'inquiète pas."
      },
      {
        "id": "so-k2a3-q7",
        "type": "multiple-choice",
        "question": "What does \"Dhib ma leh\" mean?",
        "questionFr": "Que veut dire « Dhib ma leh » ?",
        "correctAnswer": "No problem",
        "options": [
          "Be careful",
          "Do not worry",
          "It fell",
          "No problem"
        ],
        "correctAnswerFr": "Pas de problème",
        "optionsFr": [
          "Fais attention",
          "Ne t'inquiète pas",
          "Ça est tombé",
          "Pas de problème"
        ],
        "explain": "\"Dhib\" = trouble, \"ma leh\" = has not.",
        "explainFr": "« Dhib » = souci, « ma leh » = n'a pas."
      },
      {
        "id": "so-k2a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Iska jir\" mean?",
        "questionFr": "Que veut dire « Iska jir » ?",
        "correctAnswer": "Be careful",
        "options": [
          "Do not worry",
          "Be careful",
          "I made a mistake",
          "No problem"
        ],
        "correctAnswerFr": "Fais attention",
        "optionsFr": [
          "Ne t'inquiète pas",
          "Fais attention",
          "Je me suis trompé",
          "Pas de problème"
        ],
        "explain": "\"Iska jir\" = Be careful.",
        "explainFr": "« Iska jir » = Fais attention."
      },
      {
        "id": "so-k2a3-q9",
        "type": "multiple-choice",
        "question": "Awoowe answers \"Ha welwelin, dhib ma leh.\" What does he mean?",
        "questionFr": "Awoowe répond « Ha welwelin, dhib ma leh. » Que veut-il dire ?",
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
          "line": "Ha welwelin, dhib ma leh."
        }
      },
      {
        "id": "so-k2a3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Be careful\" in Somali?",
        "questionFr": "Comment dit-on « Fais attention » en somali ?",
        "correctAnswer": "Iska jir",
        "options": [
          "Waan qaldamay",
          "Ha welwelin",
          "Iska jir",
          "Dhib ma leh"
        ],
        "explain": "\"Iska jir\" = Be careful.",
        "explainFr": "« Iska jir » = Fais attention."
      },
      {
        "id": "so-k2a3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"It fell\" in Somali?",
        "questionFr": "Comment dit-on « Ça est tombé » en somali ?",
        "correctAnswer": "Way dhacday",
        "options": [
          "Ha welwelin",
          "Iska jir",
          "Way dhacday",
          "Dhib ma leh"
        ],
        "explain": "\"Way dhacday\" = It fell.",
        "explainFr": "« Way dhacday » = Ça est tombé."
      },
      {
        "id": "so-k2a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I am hurt\" in Somali?",
        "questionFr": "Comment dit-on « Je me suis blessé » en somali ?",
        "correctAnswer": "Waan dhaawacmay",
        "options": [
          "Waan qaldamay",
          "Way dhacday",
          "Waan dhaawacmay",
          "Ha welwelin"
        ],
        "explain": "\"Waan dhaawacmay\" = I am hurt.",
        "explainFr": "« Waan dhaawacmay » = Je me suis blessé."
      },
      {
        "id": "so-k2a3-q13",
        "type": "multiple-choice",
        "question": "You gave the wrong answer. What do you say?",
        "questionFr": "Tu as donné la mauvaise réponse. Que dis-tu ?",
        "correctAnswer": "Waan qaldamay",
        "options": [
          "Waan qaldamay",
          "Way dhacday",
          "Soo gal",
          "Qaado"
        ]
      },
      {
        "id": "so-k2a3-q14",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Somali",
        "questionFr": "Écris « Je me suis trompé » en somali",
        "correctAnswer": "Waan qaldamay",
        "explain": "\"Waan qaldamay\" = I made a mistake.",
        "explainFr": "« Waan qaldamay » = Je me suis trompé."
      },
      {
        "id": "so-k2a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"No problem\" in Somali?",
        "questionFr": "Comment dit-on « Pas de problème » en somali ?",
        "correctAnswer": "Dhib ma leh",
        "options": [
          "Waan qaldamay",
          "Dhib ma leh",
          "Ha welwelin",
          "Waan dhaawacmay"
        ],
        "explain": "\"Dhib\" = trouble, \"ma leh\" = has not.",
        "explainFr": "« Dhib » = souci, « ma leh » = n'a pas."
      },
      {
        "id": "so-k2a3-q16",
        "type": "type-answer",
        "question": "Type \"I am hurt\" in Somali",
        "questionFr": "Écris « Je me suis blessé » en somali",
        "correctAnswer": "Waan dhaawacmay",
        "explain": "\"Waan dhaawacmay\" = I am hurt.",
        "explainFr": "« Waan dhaawacmay » = Je me suis blessé."
      },
      {
        "id": "so-k2a3-q17",
        "type": "multiple-choice",
        "question": "Hodan cut her finger in the kitchen. What do you say?",
        "questionFr": "Hodan s'est coupé le doigt à la cuisine. Que dis-tu ?",
        "correctAnswer": "Waan ka xumahay",
        "options": [
          "Waan ka xumahay",
          "Waan qaldamay",
          "Dhib ma leh",
          "Soo gal"
        ],
        "explain": "\"Waan ka xumahay\" = I am sorry for you: for someone else who is hurt. \"Iga raali ahaw\" is for your own mistake.",
        "explainFr": "« Waan ka xumahay » = je suis désolé : pour quelqu'un d'autre qui a mal. « Iga raali ahaw » est pour ta propre erreur.",
        "talk": {
          "who": "ada",
          "line": "Waan dhaawacmay!",
          "reply": "Waan ka xumahay!"
        }
      },
      {
        "id": "so-k2a3-q18",
        "type": "type-answer",
        "question": "Type \"It fell\" in Somali",
        "questionFr": "Écris « Ça est tombé » en somali",
        "correctAnswer": "Way dhacday",
        "explain": "\"Way dhacday\" = It fell.",
        "explainFr": "« Way dhacday » = Ça est tombé."
      },
      {
        "id": "so-k2a3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Somali?",
        "questionFr": "Comment dit-on « Je me suis trompé » en somali ?",
        "correctAnswer": "Waan qaldamay",
        "options": [
          "Dhib ma leh",
          "Way dhacday",
          "Waan qaldamay",
          "Waan dhaawacmay"
        ],
        "explain": "\"Waan qaldamay\" = I made a mistake.",
        "explainFr": "« Waan qaldamay » = Je me suis trompé."
      },
      {
        "id": "so-k2a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Do not worry\" in Somali?",
        "questionFr": "Comment dit-on « Ne t'inquiète pas » en somali ?",
        "correctAnswer": "Ha welwelin",
        "options": [
          "Waan qaldamay",
          "Waan dhaawacmay",
          "Way dhacday",
          "Ha welwelin"
        ],
        "explain": "\"Ha\" + verb = do not: ha welwelin = do not worry.",
        "explainFr": "« Ha » + verbe = ne ... pas : ha welwelin = ne t'inquiète pas."
      }
    ]
  },
  {
    "id": "so-k2a-4",
    "stageId": "somali-stage-2",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Kaalay! Tag! Xasan's durbaan and the dance",
    "titleFr": "Kaalay ! Tag ! Le durbaan de Xasan et la danse",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2a4-q1",
        "type": "multiple-choice",
        "question": "Xasan beats the durbaan and calls \"Aan ciyaarno!\" What does he want?",
        "questionFr": "Xasan frappe le durbaan et crie « Aan ciyaarno ! » Que veut-il ?",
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
        "explain": "\"Aan ciyaarno\" = let us dance. At weddings and holidays people dance the dhaanto in a line, stamping and clapping.",
        "explainFr": "« Aan ciyaarno » = dansons. Aux mariages et aux fêtes, on danse le dhaanto en ligne, en frappant des pieds et des mains."
      },
      {
        "id": "so-k2a4-q2",
        "type": "multiple-choice",
        "question": "What does \"Durbaan\" mean?",
        "questionFr": "Que veut dire « Durbaan » ?",
        "correctAnswer": "Drum",
        "options": [
          "Drum",
          "Now",
          "Dhaanto (a Somali folk dance)",
          "Dance, play"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "Tambour",
          "Maintenant",
          "Dhaanto (une danse somalie)",
          "Danse, jeu"
        ],
        "explain": "\"Durbaan\" = Drum.",
        "explainFr": "« Durbaan » = Tambour."
      },
      {
        "id": "so-k2a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Dhaanto\" mean?",
        "questionFr": "Que veut dire « Dhaanto » ?",
        "correctAnswer": "Dhaanto (a Somali folk dance)",
        "options": [
          "Dhaanto (a Somali folk dance)",
          "Song",
          "Dance, play",
          "Come"
        ],
        "correctAnswerFr": "Dhaanto (une danse somalie)",
        "optionsFr": [
          "Dhaanto (une danse somalie)",
          "Chanson",
          "Danse, jeu",
          "Viens"
        ],
        "explain": "\"Dhaanto\" = a folk dance and song with stamping feet and clapping hands, from the nomads.",
        "explainFr": "« Dhaanto » = une danse et un chant populaires, avec les pieds qui frappent et les mains qui claquent, venus des nomades."
      },
      {
        "id": "so-k2a4-q4",
        "type": "multiple-choice",
        "question": "Do what Xasan says: \"Kac!\"",
        "questionFr": "Fais ce que dit Xasan : « Kac! »",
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
        "explain": "\"Kac\" = stand up.",
        "explainFr": "« Kac » = lève-toi.",
        "act": {
          "scene": "obi",
          "line": "Kac!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "so-k2a4-q5",
        "type": "multiple-choice",
        "question": "What does \"Ciyaar\" mean?",
        "questionFr": "Que veut dire « Ciyaar » ?",
        "correctAnswer": "Dance, play",
        "options": [
          "Come",
          "Dance, play",
          "Go",
          "Dhaanto (a Somali folk dance)"
        ],
        "correctAnswerFr": "Danse, jeu",
        "optionsFr": [
          "Viens",
          "Danse, jeu",
          "Va",
          "Dhaanto (une danse somalie)"
        ],
        "explain": "\"Ciyaar\" = to play, and to dance at a party: \"aan ciyaarno\" = let us dance.",
        "explainFr": "« Ciyaar » = jouer, et danser à une fête : « aan ciyaarno » = dansons."
      },
      {
        "id": "so-k2a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Hees\" mean?",
        "questionFr": "Que veut dire « Hees » ?",
        "correctAnswer": "Song",
        "options": [
          "Song",
          "Dhaanto (a Somali folk dance)",
          "Drum",
          "Come"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Chanson",
          "Dhaanto (une danse somalie)",
          "Tambour",
          "Viens"
        ],
        "explain": "\"Hees\" = Song.",
        "explainFr": "« Hees » = Chanson."
      },
      {
        "id": "so-k2a4-q7",
        "type": "multiple-choice",
        "question": "Do what Xasan says: \"Kaalay halkan!\"",
        "questionFr": "Fais ce que dit Xasan : « Kaalay halkan! »",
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
        "explain": "\"Kaalay halkan\" = come here.",
        "explainFr": "« Kaalay halkan » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Kaalay halkan!",
          "npc": "obinna"
        }
      },
      {
        "id": "so-k2a4-q8",
        "type": "multiple-choice",
        "question": "What does \"Kaalay\" mean?",
        "questionFr": "Que veut dire « Kaalay » ?",
        "correctAnswer": "Come",
        "options": [
          "Now",
          "Dhaanto (a Somali folk dance)",
          "Song",
          "Come"
        ],
        "correctAnswerFr": "Viens",
        "optionsFr": [
          "Maintenant",
          "Dhaanto (une danse somalie)",
          "Chanson",
          "Viens"
        ],
        "explain": "\"Kaalay\" = Come.",
        "explainFr": "« Kaalay » = Viens."
      },
      {
        "id": "so-k2a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Tag\" mean?",
        "questionFr": "Que veut dire « Tag » ?",
        "correctAnswer": "Go",
        "options": [
          "Dance, play",
          "Song",
          "Now",
          "Go"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "Danse, jeu",
          "Chanson",
          "Maintenant",
          "Va"
        ],
        "explain": "\"Tag\" = Go.",
        "explainFr": "« Tag » = Va."
      },
      {
        "id": "so-k2a4-q10",
        "type": "multiple-choice",
        "question": "Do what Xasan says: \"Midig u tag!\"",
        "questionFr": "Fais ce que dit Xasan : « Midig u tag! »",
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
        "explain": "\"Midig u tag\" = go to the right.",
        "explainFr": "« Midig u tag » = va à droite.",
        "act": {
          "scene": "obi",
          "line": "Midig u tag!",
          "npc": "obinna"
        }
      },
      {
        "id": "so-k2a4-q11",
        "type": "multiple-choice",
        "question": "What does \"Hadda\" mean?",
        "questionFr": "Que veut dire « Hadda » ?",
        "correctAnswer": "Now",
        "options": [
          "Come",
          "Song",
          "Now",
          "Dance, play"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "Viens",
          "Chanson",
          "Maintenant",
          "Danse, jeu"
        ],
        "explain": "\"Hadda\" = Now.",
        "explainFr": "« Hadda » = Maintenant."
      },
      {
        "id": "so-k2a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Song\" in Somali?",
        "questionFr": "Comment dit-on « Chanson » en somali ?",
        "correctAnswer": "Hees",
        "options": [
          "Hees",
          "Ciyaar",
          "Durbaan",
          "Tag"
        ],
        "explain": "\"Hees\" = Song.",
        "explainFr": "« Hees » = Chanson."
      },
      {
        "id": "so-k2a4-q13",
        "type": "multiple-choice",
        "question": "Do what Xasan says: \"Bidix u tag!\"",
        "questionFr": "Fais ce que dit Xasan : « Bidix u tag! »",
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
        "explain": "\"Bidix u tag\" = go to the left.",
        "explainFr": "« Bidix u tag » = va à gauche.",
        "act": {
          "scene": "obi",
          "line": "Bidix u tag!",
          "npc": "obinna"
        }
      },
      {
        "id": "so-k2a4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Go\" in Somali?",
        "questionFr": "Comment dit-on « Va » en somali ?",
        "correctAnswer": "Tag",
        "options": [
          "Tag",
          "Hees",
          "Kaalay",
          "Hadda"
        ],
        "explain": "\"Tag\" = Go.",
        "explainFr": "« Tag » = Va."
      },
      {
        "id": "so-k2a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Come\" in Somali?",
        "questionFr": "Comment dit-on « Viens » en somali ?",
        "correctAnswer": "Kaalay",
        "options": [
          "Dhaanto",
          "Kaalay",
          "Ciyaar",
          "Durbaan"
        ],
        "explain": "\"Kaalay\" = Come.",
        "explainFr": "« Kaalay » = Viens."
      },
      {
        "id": "so-k2a4-q16",
        "type": "multiple-choice",
        "question": "Do what Xasan says: \"Aan ciyaarno! Ciyaar!\"",
        "questionFr": "Fais ce que dit Xasan : « Aan ciyaarno! Ciyaar! »",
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
        "explain": "\"Ciyaar!\" = dance!",
        "explainFr": "« Ciyaar ! » = danse !",
        "act": {
          "scene": "obi",
          "line": "Aan ciyaarno! Ciyaar!",
          "npc": "obinna"
        }
      },
      {
        "id": "so-k2a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Drum\" in Somali?",
        "questionFr": "Comment dit-on « Tambour » en somali ?",
        "correctAnswer": "Durbaan",
        "options": [
          "Kaalay",
          "Durbaan",
          "Tag",
          "Hees"
        ],
        "explain": "\"Durbaan\" = Drum.",
        "explainFr": "« Durbaan » = Tambour."
      },
      {
        "id": "so-k2a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Dance, play\" in Somali?",
        "questionFr": "Comment dit-on « Danse, jeu » en somali ?",
        "correctAnswer": "Ciyaar",
        "options": [
          "Hees",
          "Durbaan",
          "Kaalay",
          "Ciyaar"
        ],
        "explain": "\"Ciyaar\" = to play, and to dance at a party: \"aan ciyaarno\" = let us dance.",
        "explainFr": "« Ciyaar » = jouer, et danser à une fête : « aan ciyaarno » = dansons."
      },
      {
        "id": "so-k2a4-q19",
        "type": "multiple-choice",
        "question": "Do what Xasan says: \"Waa fiican! Hadda fadhiiso.\"",
        "questionFr": "Fais ce que dit Xasan : « Waa fiican! Hadda fadhiiso. »",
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
        "explain": "\"Hadda\" = now; \"fadhiiso\" = sit down.",
        "explainFr": "« Hadda » = maintenant ; « fadhiiso » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Waa fiican! Hadda fadhiiso.",
          "npc": "obinna"
        }
      },
      {
        "id": "so-k2a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Dhaanto (a Somali folk dance)\" in Somali?",
        "questionFr": "Comment dit-on « Dhaanto (une danse somalie) » en somali ?",
        "correctAnswer": "Dhaanto",
        "options": [
          "Ciyaar",
          "Hees",
          "Hadda",
          "Dhaanto"
        ],
        "explain": "\"Dhaanto\" = a folk dance and song with stamping feet and clapping hands, from the nomads.",
        "explainFr": "« Dhaanto » = une danse et un chant populaires, avec les pieds qui frappent et les mains qui claquent, venus des nomades."
      }
    ]
  },
  {
    "id": "so-k2a-5",
    "stageId": "somali-stage-2",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the grandfather's chest",
    "titleFr": "Révision : le coffre du grand-père",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2a5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Dhaanto (a Somali folk dance)\" in Somali?",
        "questionFr": "Comment dit-on « Dhaanto (une danse somalie) » en somali ?",
        "correctAnswer": "Dhaanto",
        "options": [
          "Ciyaar",
          "Hees",
          "Hadda",
          "Dhaanto"
        ],
        "explain": "\"Dhaanto\" = a folk dance and song with stamping feet and clapping hands, from the nomads.",
        "explainFr": "« Dhaanto » = une danse et un chant populaires, avec les pieds qui frappent et les mains qui claquent, venus des nomades."
      },
      {
        "id": "so-k2a5-q2",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Soo dhawoow. Halkan fadhiiso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Soo dhawoow. Halkan fadhiiso. »",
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
        "explain": "The grandfather welcomes you and asks you to sit.",
        "explainFr": "Le grand-père t'accueille et te demande de t'asseoir.",
        "act": {
          "scene": "obi",
          "line": "Soo dhawoow. Halkan fadhiiso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2a5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Take (this)\" in Somali?",
        "questionFr": "Comment dit-on « Prends » en somali ?",
        "correctAnswer": "Qaado",
        "options": [
          "Qaado",
          "Baradho",
          "Timir",
          "Aad baad u mahadsantahay"
        ],
        "explain": "\"Qaado\" = Take (this).",
        "explainFr": "« Qaado » = Prends."
      },
      {
        "id": "so-k2a5-q4",
        "type": "multiple-choice",
        "question": "Xasan beats the durbaan and calls \"Aan ciyaarno!\" What does he want?",
        "questionFr": "Xasan frappe le durbaan et crie « Aan ciyaarno ! » Que veut-il ?",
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
        "explain": "\"Aan ciyaarno\" = let us dance. At weddings and holidays people dance the dhaanto in a line, stamping and clapping.",
        "explainFr": "« Aan ciyaarno » = dansons. Aux mariages et aux fêtes, on danse le dhaanto en ligne, en frappant des pieds et des mains."
      },
      {
        "id": "so-k2a5-q5",
        "type": "multiple-choice",
        "question": "What does \"Bismillaah\" mean?",
        "questionFr": "Que veut dire « Bismillaah » ?",
        "correctAnswer": "Come in, help yourself",
        "options": [
          "Sit here",
          "Come in, help yourself",
          "Hospitality",
          "Come in"
        ],
        "correctAnswerFr": "Entre, sers-toi",
        "optionsFr": [
          "Assieds-toi ici",
          "Entre, sers-toi",
          "Hospitalité",
          "Entre"
        ],
        "explain": "\"Bismillaah\" = in the name of God: said to invite someone in, or to eat.",
        "explainFr": "« Bismillaah » = au nom de Dieu : pour inviter quelqu'un à entrer, ou à manger."
      },
      {
        "id": "so-k2a5-q6",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Kolaygii wuu dhacay! Fadlan, qaado.\"",
        "questionFr": "Fais ce que dit Hodan : « Kolaygii wuu dhacay! Fadlan, qaado. »",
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
        "explain": "\"Wuu dhacay\" = it fell; \"qaado\" = pick it up.",
        "explainFr": "« Wuu dhacay » = c'est tombé ; « qaado » = ramasse-le.",
        "act": {
          "scene": "obi",
          "line": "Kolaygii wuu dhacay! Fadlan, qaado.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2a5-q7",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Fadlan, kolaygayga qaado.\"",
        "questionFr": "Fais ce que dit Hodan : « Fadlan, kolaygayga qaado. »",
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
        "explain": "Help her: take her basket (\"kolaygayga\" = my basket).",
        "explainFr": "Aide-la : prends son panier (« kolaygayga » = mon panier).",
        "act": {
          "scene": "obi",
          "line": "Fadlan, kolaygayga qaado.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2a5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Come in\" in Somali?",
        "questionFr": "Comment dit-on « Entre » en somali ?",
        "correctAnswer": "Soo gal",
        "options": [
          "Soo gal",
          "Martisoor",
          "Aqal",
          "Marti"
        ],
        "explain": "\"Soo\" = toward here, \"gal\" = enter.",
        "explainFr": "« Soo » = vers ici, « gal » = entre."
      },
      {
        "id": "so-k2a5-q9",
        "type": "multiple-choice",
        "question": "What does \"Baradho\" mean?",
        "questionFr": "Que veut dire « Baradho » ?",
        "correctAnswer": "Potato",
        "options": [
          "Dates (the fruit)",
          "Bring me",
          "Potato",
          "It's nothing, no problem"
        ],
        "correctAnswerFr": "Pomme de terre",
        "optionsFr": [
          "Dattes",
          "Apporte-moi",
          "Pomme de terre",
          "Ce n'est rien"
        ],
        "explain": "\"Baradho\" = Potato.",
        "explainFr": "« Baradho » = Pomme de terre."
      },
      {
        "id": "so-k2a5-q10",
        "type": "multiple-choice",
        "question": "What does \"Martisoor\" mean?",
        "questionFr": "Que veut dire « Martisoor » ?",
        "correctAnswer": "Hospitality",
        "options": [
          "Hospitality",
          "Come in",
          "Sit here",
          "House, home (traditional)"
        ],
        "correctAnswerFr": "Hospitalité",
        "optionsFr": [
          "Hospitalité",
          "Entre",
          "Assieds-toi ici",
          "Maison (traditionnelle)"
        ],
        "explain": "\"Martisoor\" = feeding and caring for guests (marti = guest, soor = food).",
        "explainFr": "« Martisoor » = nourrir et soigner les invités (marti = invité, soor = nourriture)."
      },
      {
        "id": "so-k2a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Somali?",
        "questionFr": "Comment dit-on « Je me suis trompé » en somali ?",
        "correctAnswer": "Waan qaldamay",
        "options": [
          "Dhib ma leh",
          "Way dhacday",
          "Waan qaldamay",
          "Waan dhaawacmay"
        ],
        "explain": "\"Waan qaldamay\" = I made a mistake.",
        "explainFr": "« Waan qaldamay » = Je me suis trompé."
      },
      {
        "id": "so-k2a5-q12",
        "type": "multiple-choice",
        "question": "What does \"Dhaanto\" mean?",
        "questionFr": "Que veut dire « Dhaanto » ?",
        "correctAnswer": "Dhaanto (a Somali folk dance)",
        "options": [
          "Dhaanto (a Somali folk dance)",
          "Song",
          "Dance, play",
          "Come"
        ],
        "correctAnswerFr": "Dhaanto (une danse somalie)",
        "optionsFr": [
          "Dhaanto (une danse somalie)",
          "Chanson",
          "Danse, jeu",
          "Viens"
        ],
        "explain": "\"Dhaanto\" = a folk dance and song with stamping feet and clapping hands, from the nomads.",
        "explainFr": "« Dhaanto » = une danse et un chant populaires, avec les pieds qui frappent et les mains qui claquent, venus des nomades."
      },
      {
        "id": "so-k2a5-q13",
        "type": "multiple-choice",
        "question": "What does \"Kaalay\" mean?",
        "questionFr": "Que veut dire « Kaalay » ?",
        "correctAnswer": "Come",
        "options": [
          "Now",
          "Dhaanto (a Somali folk dance)",
          "Song",
          "Come"
        ],
        "correctAnswerFr": "Viens",
        "optionsFr": [
          "Maintenant",
          "Dhaanto (une danse somalie)",
          "Chanson",
          "Viens"
        ],
        "explain": "\"Kaalay\" = Come.",
        "explainFr": "« Kaalay » = Viens."
      },
      {
        "id": "so-k2a5-q14",
        "type": "type-answer",
        "question": "Type \"It's nothing, no problem\" in Somali",
        "questionFr": "Écris « Ce n'est rien » en somali",
        "correctAnswer": "Waxba ma aha",
        "explain": "\"Waxba\" = nothing, \"ma aha\" = is not: it is nothing.",
        "explainFr": "« Waxba » = rien, « ma aha » = n'est pas : ce n'est rien."
      },
      {
        "id": "so-k2a5-q15",
        "type": "multiple-choice",
        "question": "Do what Xasan says: \"Waa fiican! Hadda fadhiiso.\"",
        "questionFr": "Fais ce que dit Xasan : « Waa fiican! Hadda fadhiiso. »",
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
        "explain": "\"Hadda\" = now; \"fadhiiso\" = sit down.",
        "explainFr": "« Hadda » = maintenant ; « fadhiiso » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Waa fiican! Hadda fadhiiso.",
          "npc": "obinna"
        }
      },
      {
        "id": "so-k2a5-q16",
        "type": "multiple-choice",
        "question": "What does \"Ha welwelin\" mean?",
        "questionFr": "Que veut dire « Ha welwelin » ?",
        "correctAnswer": "Do not worry",
        "options": [
          "Be careful",
          "It fell",
          "Do not worry",
          "I am hurt"
        ],
        "correctAnswerFr": "Ne t'inquiète pas",
        "optionsFr": [
          "Fais attention",
          "Ça est tombé",
          "Ne t'inquiète pas",
          "Je me suis blessé"
        ],
        "explain": "\"Ha\" + verb = do not: ha welwelin = do not worry.",
        "explainFr": "« Ha » + verbe = ne ... pas : ha welwelin = ne t'inquiète pas."
      },
      {
        "id": "so-k2a5-q17",
        "type": "multiple-choice",
        "question": "What does \"Soo gal\" mean?",
        "questionFr": "Que veut dire « Soo gal » ?",
        "correctAnswer": "Come in",
        "options": [
          "House, home (traditional)",
          "Come in",
          "Come in, help yourself",
          "Hospitality"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Maison (traditionnelle)",
          "Entre",
          "Entre, sers-toi",
          "Hospitalité"
        ],
        "explain": "\"Soo\" = toward here, \"gal\" = enter.",
        "explainFr": "« Soo » = vers ici, « gal » = entre."
      },
      {
        "id": "so-k2a5-q18",
        "type": "type-answer",
        "question": "Type \"Potato\" in Somali",
        "questionFr": "Écris « Pomme de terre » en somali",
        "correctAnswer": "Baradho",
        "explain": "\"Baradho\" = Potato.",
        "explainFr": "« Baradho » = Pomme de terre."
      },
      {
        "id": "so-k2a5-q19",
        "type": "type-answer",
        "question": "Type \"It fell\" in Somali",
        "questionFr": "Écris « Ça est tombé » en somali",
        "correctAnswer": "Way dhacday",
        "explain": "\"Way dhacday\" = It fell.",
        "explainFr": "« Way dhacday » = Ça est tombé."
      },
      {
        "id": "so-k2a5-q20",
        "type": "multiple-choice",
        "question": "What does \"Dhib ma leh\" mean?",
        "questionFr": "Que veut dire « Dhib ma leh » ?",
        "correctAnswer": "No problem",
        "options": [
          "Be careful",
          "Do not worry",
          "It fell",
          "No problem"
        ],
        "correctAnswerFr": "Pas de problème",
        "optionsFr": [
          "Fais attention",
          "Ne t'inquiète pas",
          "Ça est tombé",
          "Pas de problème"
        ],
        "explain": "\"Dhib\" = trouble, \"ma leh\" = has not.",
        "explainFr": "« Dhib » = souci, « ma leh » = n'a pas."
      }
    ]
  },
  {
    "id": "so-k2a-6",
    "stageId": "somali-stage-2",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Fiid aqalka Awoowe: an evening at Awoowe's",
    "titleFr": "Fiid aqalka Awoowe : une soirée chez Awoowe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2a6-q1",
        "type": "multiple-choice",
        "question": "Evening at Awoowe's house. He asks \"Fiid wanaagsan! Ma nabad baa?\" What do you answer?",
        "questionFr": "Le soir chez Awoowe. Il demande « Fiid wanaagsan ! Ma nabad baa ? » Que réponds-tu ?",
        "correctAnswer": "Waa nabad, Awoowe",
        "options": [
          "Waa nabad, Awoowe",
          "Waa nabad, walaal",
          "Habeen wanaagsan",
          "Qaado"
        ],
        "talk": {
          "who": "elder",
          "line": "Fiid wanaagsan! Ma nabad baa?",
          "wave": true,
          "reply": "Waa nabad, Awoowe!"
        }
      },
      {
        "id": "so-k2a6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, visitor\" in Somali?",
        "questionFr": "Comment dit-on « Invité, visiteur » en somali ?",
        "correctAnswer": "Marti",
        "options": [
          "Marti",
          "Aqal",
          "Halkan fadhiiso",
          "Soo gal"
        ],
        "explain": "\"Marti\" = Guest, visitor.",
        "explainFr": "« Marti » = Invité, visiteur."
      },
      {
        "id": "so-k2a6-q3",
        "type": "multiple-choice",
        "question": "What does \"Aqal\" mean?",
        "questionFr": "Que veut dire « Aqal » ?",
        "correctAnswer": "House, home (traditional)",
        "options": [
          "Sit here",
          "Come in, help yourself",
          "Come in",
          "House, home (traditional)"
        ],
        "correctAnswerFr": "Maison (traditionnelle)",
        "optionsFr": [
          "Assieds-toi ici",
          "Entre, sers-toi",
          "Entre",
          "Maison (traditionnelle)"
        ],
        "explain": "\"Aqal\" = a house; the nomads' round aqal is made of bent sticks and mats.",
        "explainFr": "« Aqal » = une maison ; l'aqal rond des nomades est fait de branches courbées et de nattes."
      },
      {
        "id": "so-k2a6-q4",
        "type": "multiple-choice",
        "question": "What does \"Waan qaldamay\" mean?",
        "questionFr": "Que veut dire « Waan qaldamay » ?",
        "correctAnswer": "I made a mistake",
        "options": [
          "I made a mistake",
          "Be careful",
          "I am hurt",
          "Do not worry"
        ],
        "correctAnswerFr": "Je me suis trompé",
        "optionsFr": [
          "Je me suis trompé",
          "Fais attention",
          "Je me suis blessé",
          "Ne t'inquiète pas"
        ],
        "explain": "\"Waan qaldamay\" = I made a mistake.",
        "explainFr": "« Waan qaldamay » = Je me suis trompé."
      },
      {
        "id": "so-k2a6-q5",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Halkan fadhiiso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Halkan fadhiiso. »",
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
          "line": "Halkan fadhiiso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2a6-q6",
        "type": "type-answer",
        "question": "Type \"Potato\" in Somali",
        "questionFr": "Écris « Pomme de terre » en somali",
        "correctAnswer": "Baradho",
        "explain": "\"Baradho\" = Potato.",
        "explainFr": "« Baradho » = Pomme de terre."
      },
      {
        "id": "so-k2a6-q7",
        "type": "multiple-choice",
        "question": "What does \"Martisoor\" mean?",
        "questionFr": "Que veut dire « Martisoor » ?",
        "correctAnswer": "Hospitality",
        "options": [
          "Hospitality",
          "Come in",
          "Sit here",
          "House, home (traditional)"
        ],
        "correctAnswerFr": "Hospitalité",
        "optionsFr": [
          "Hospitalité",
          "Entre",
          "Assieds-toi ici",
          "Maison (traditionnelle)"
        ],
        "explain": "\"Martisoor\" = feeding and caring for guests (marti = guest, soor = food).",
        "explainFr": "« Martisoor » = nourrir et soigner les invités (marti = invité, soor = nourriture)."
      },
      {
        "id": "so-k2a6-q8",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Biyo u keen martida.\"",
        "questionFr": "Fais ce que dit Hodan : « Biyo u keen martida. »",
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
        "explain": "\"Martida\" = the guests.",
        "explainFr": "« Martida » = les invités.",
        "act": {
          "scene": "obi",
          "line": "Biyo u keen martida.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2a6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Dates (the fruit)\" in Somali?",
        "questionFr": "Comment dit-on « Dattes » en somali ?",
        "correctAnswer": "Timir",
        "options": [
          "Waxba ma aha",
          "Aad baad u mahadsantahay",
          "Timir",
          "Baradho"
        ],
        "explain": "\"Timir\" = Dates (the fruit).",
        "explainFr": "« Timir » = Dattes."
      },
      {
        "id": "so-k2a6-q10",
        "type": "multiple-choice",
        "question": "What does \"Waan dhaawacmay\" mean?",
        "questionFr": "Que veut dire « Waan dhaawacmay » ?",
        "correctAnswer": "I am hurt",
        "options": [
          "I am hurt",
          "No problem",
          "It fell",
          "I made a mistake"
        ],
        "correctAnswerFr": "Je me suis blessé",
        "optionsFr": [
          "Je me suis blessé",
          "Pas de problème",
          "Ça est tombé",
          "Je me suis trompé"
        ],
        "explain": "\"Waan dhaawacmay\" = I am hurt.",
        "explainFr": "« Waan dhaawacmay » = Je me suis blessé."
      },
      {
        "id": "so-k2a6-q11",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadlan, baradhada i keen.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadlan, baradhada i keen. »",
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
        "explain": "The grandfather asks for the potatoes.",
        "explainFr": "Le grand-père demande les pommes de terre.",
        "act": {
          "scene": "obi",
          "line": "Fadlan, baradhada i keen.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2a6-q12",
        "type": "multiple-choice",
        "question": "What does \"Way dhacday\" mean?",
        "questionFr": "Que veut dire « Way dhacday » ?",
        "correctAnswer": "It fell",
        "options": [
          "No problem",
          "Do not worry",
          "It fell",
          "I am hurt"
        ],
        "correctAnswerFr": "Ça est tombé",
        "optionsFr": [
          "Pas de problème",
          "Ne t'inquiète pas",
          "Ça est tombé",
          "Je me suis blessé"
        ],
        "explain": "\"Way dhacday\" = It fell.",
        "explainFr": "« Way dhacday » = Ça est tombé."
      },
      {
        "id": "so-k2a6-q13",
        "type": "multiple-choice",
        "question": "A guest sits down in a Somali home. What comes first?",
        "questionFr": "Un invité s'assoit dans une maison somalie. Que vient-il en premier ?",
        "correctAnswer": "Water or tea to drink",
        "options": [
          "Water or tea to drink",
          "A bill to pay",
          "A song",
          "A test"
        ],
        "correctAnswerFr": "De l'eau ou du thé à boire",
        "optionsFr": [
          "De l'eau ou du thé à boire",
          "Une note à payer",
          "Une chanson",
          "Un examen"
        ],
        "explain": "Martisoor: the guest gets water and a seat first, then sweet spiced tea (shaah) and food. A guest is never sent away hungry.",
        "explainFr": "Le martisoor : l'invité reçoit d'abord de l'eau et un siège, puis du thé sucré aux épices (shaah) et à manger. On ne renvoie jamais un invité affamé."
      },
      {
        "id": "so-k2a6-q14",
        "type": "multiple-choice",
        "question": "Do what Xasan says: \"Kac! Ciyaar!\"",
        "questionFr": "Fais ce que dit Xasan : « Kac! Ciyaar! »",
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
        "explain": "Xasan plays: dance!",
        "explainFr": "Xasan joue : danse !",
        "act": {
          "scene": "obi",
          "line": "Kac! Ciyaar!",
          "npc": "obinna"
        }
      },
      {
        "id": "so-k2a6-q15",
        "type": "multiple-choice",
        "question": "What does \"Ciyaar\" mean?",
        "questionFr": "Que veut dire « Ciyaar » ?",
        "correctAnswer": "Dance, play",
        "options": [
          "Come",
          "Dance, play",
          "Go",
          "Dhaanto (a Somali folk dance)"
        ],
        "correctAnswerFr": "Danse, jeu",
        "optionsFr": [
          "Viens",
          "Danse, jeu",
          "Va",
          "Dhaanto (une danse somalie)"
        ],
        "explain": "\"Ciyaar\" = to play, and to dance at a party: \"aan ciyaarno\" = let us dance.",
        "explainFr": "« Ciyaar » = jouer, et danser à une fête : « aan ciyaarno » = dansons."
      },
      {
        "id": "so-k2a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Ha welwelin\" mean?",
        "questionFr": "Que veut dire « Ha welwelin » ?",
        "correctAnswer": "Do not worry",
        "options": [
          "Be careful",
          "It fell",
          "Do not worry",
          "I am hurt"
        ],
        "correctAnswerFr": "Ne t'inquiète pas",
        "optionsFr": [
          "Fais attention",
          "Ça est tombé",
          "Ne t'inquiète pas",
          "Je me suis blessé"
        ],
        "explain": "\"Ha\" + verb = do not: ha welwelin = do not worry.",
        "explainFr": "« Ha » + verbe = ne ... pas : ha welwelin = ne t'inquiète pas."
      },
      {
        "id": "so-k2a6-q17",
        "type": "multiple-choice",
        "question": "You step on Cabdi's foot while dancing. What do you say?",
        "questionFr": "Tu marches sur le pied de Cabdi en dansant. Que dis-tu ?",
        "correctAnswer": "Iga raali ahaw",
        "options": [
          "Iga raali ahaw",
          "Soo dhawoow",
          "Soo gal",
          "Ciyaar"
        ]
      },
      {
        "id": "so-k2a6-q18",
        "type": "multiple-choice",
        "question": "What does \"Iska jir\" mean?",
        "questionFr": "Que veut dire « Iska jir » ?",
        "correctAnswer": "Be careful",
        "options": [
          "Do not worry",
          "Be careful",
          "I made a mistake",
          "No problem"
        ],
        "correctAnswerFr": "Fais attention",
        "optionsFr": [
          "Ne t'inquiète pas",
          "Fais attention",
          "Je me suis trompé",
          "Pas de problème"
        ],
        "explain": "\"Iska jir\" = Be careful.",
        "explainFr": "« Iska jir » = Fais attention."
      },
      {
        "id": "so-k2a6-q19",
        "type": "multiple-choice",
        "question": "What does \"Hadda\" mean?",
        "questionFr": "Que veut dire « Hadda » ?",
        "correctAnswer": "Now",
        "options": [
          "Come",
          "Song",
          "Now",
          "Dance, play"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "Viens",
          "Chanson",
          "Maintenant",
          "Danse, jeu"
        ],
        "explain": "\"Hadda\" = Now.",
        "explainFr": "« Hadda » = Maintenant."
      },
      {
        "id": "so-k2a6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Drum\" in Somali?",
        "questionFr": "Comment dit-on « Tambour » en somali ?",
        "correctAnswer": "Durbaan",
        "options": [
          "Kaalay",
          "Durbaan",
          "Tag",
          "Hees"
        ],
        "explain": "\"Durbaan\" = Drum.",
        "explainFr": "« Durbaan » = Tambour."
      }
    ]
  },
  {
    "id": "so-k2a-7",
    "stageId": "somali-stage-2",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Awoowe Nuur's test",
    "titleFr": "L'épreuve d'Awoowe Nuur",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2a7-q1",
        "type": "multiple-choice",
        "question": "Awoowe's test. You arrive while Awoowe and two old men sit in the shade. What do you do?",
        "questionFr": "L'épreuve d'Awoowe. Tu arrives quand Awoowe et deux vieillards sont assis à l'ombre. Que fais-tu ?",
        "correctAnswer": "Greet them all, the oldest first",
        "options": [
          "Greet them all, the oldest first",
          "Greet only the youngest",
          "Say nothing and sit",
          "Shout from the street"
        ],
        "correctAnswerFr": "Les saluer tous, le plus âgé en premier",
        "optionsFr": [
          "Les saluer tous, le plus âgé en premier",
          "Saluer seulement le plus jeune",
          "Ne rien dire et s'asseoir",
          "Crier depuis la rue"
        ],
        "explain": "Walk up, greet them all with \"Assalaamu calaykum\" and shake hands with each one, the oldest first.",
        "explainFr": "Approche, salue-les tous avec « Assalaamu calaykum » et serre la main de chacun, le plus âgé en premier.",
        "talk": {
          "who": "elder",
          "line": "Soo dhawoow!",
          "wave": true,
          "reply": "Mahadsanid!"
        }
      },
      {
        "id": "so-k2a7-m1",
        "type": "multiple-choice",
        "question": "What does \"Martisoor\" mean?",
        "questionFr": "Que veut dire « Martisoor » ?",
        "correctAnswer": "Hospitality",
        "options": [
          "Hospitality",
          "Come in",
          "Sit here",
          "House, home (traditional)"
        ],
        "correctAnswerFr": "Hospitalité",
        "optionsFr": [
          "Hospitalité",
          "Entre",
          "Assieds-toi ici",
          "Maison (traditionnelle)"
        ],
        "explain": "\"Martisoor\" = feeding and caring for guests (marti = guest, soor = food).",
        "explainFr": "« Martisoor » = nourrir et soigner les invités (marti = invité, soor = nourriture)."
      },
      {
        "id": "so-k2a7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"No problem\" in Somali?",
        "questionFr": "Comment dit-on « Pas de problème » en somali ?",
        "correctAnswer": "Dhib ma leh",
        "options": [
          "Waan qaldamay",
          "Dhib ma leh",
          "Ha welwelin",
          "Waan dhaawacmay"
        ],
        "explain": "\"Dhib\" = trouble, \"ma leh\" = has not.",
        "explainFr": "« Dhib » = souci, « ma leh » = n'a pas."
      },
      {
        "id": "so-k2a7-m3",
        "type": "type-answer",
        "question": "Type \"Bring me\" in Somali",
        "questionFr": "Écris « Apporte-moi » en somali",
        "correctAnswer": "I keen",
        "explain": "\"I\" = me, \"keen\" = bring.",
        "explainFr": "« I » = me, « keen » = apporte."
      },
      {
        "id": "so-k2a7-m4",
        "type": "type-answer",
        "question": "Type \"It fell\" in Somali",
        "questionFr": "Écris « Ça est tombé » en somali",
        "correctAnswer": "Way dhacday",
        "explain": "\"Way dhacday\" = It fell.",
        "explainFr": "« Way dhacday » = Ça est tombé."
      },
      {
        "id": "so-k2a7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Come in, help yourself\" in Somali?",
        "questionFr": "Comment dit-on « Entre, sers-toi » en somali ?",
        "correctAnswer": "Bismillaah",
        "options": [
          "Soo gal",
          "Bismillaah",
          "Marti",
          "Martisoor"
        ],
        "explain": "\"Bismillaah\" = in the name of God: said to invite someone in, or to eat.",
        "explainFr": "« Bismillaah » = au nom de Dieu : pour inviter quelqu'un à entrer, ou à manger."
      },
      {
        "id": "so-k2a7-m6",
        "type": "multiple-choice",
        "question": "What does \"Tag\" mean?",
        "questionFr": "Que veut dire « Tag » ?",
        "correctAnswer": "Go",
        "options": [
          "Dance, play",
          "Song",
          "Now",
          "Go"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "Danse, jeu",
          "Chanson",
          "Maintenant",
          "Va"
        ],
        "explain": "\"Tag\" = Go.",
        "explainFr": "« Tag » = Va."
      },
      {
        "id": "so-k2a7-m7",
        "type": "multiple-choice",
        "question": "What does \"Timir\" mean?",
        "questionFr": "Que veut dire « Timir » ?",
        "correctAnswer": "Dates (the fruit)",
        "options": [
          "Take (this)",
          "Thank you very much",
          "Dates (the fruit)",
          "Bring me"
        ],
        "correctAnswerFr": "Dattes",
        "optionsFr": [
          "Prends",
          "Merci beaucoup",
          "Dattes",
          "Apporte-moi"
        ],
        "explain": "\"Timir\" = Dates (the fruit).",
        "explainFr": "« Timir » = Dattes."
      },
      {
        "id": "so-k2a7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, visitor\" in Somali?",
        "questionFr": "Comment dit-on « Invité, visiteur » en somali ?",
        "correctAnswer": "Marti",
        "options": [
          "Marti",
          "Aqal",
          "Halkan fadhiiso",
          "Soo gal"
        ],
        "explain": "\"Marti\" = Guest, visitor.",
        "explainFr": "« Marti » = Invité, visiteur."
      },
      {
        "id": "so-k2a7-m9",
        "type": "multiple-choice",
        "question": "What does \"Waxba ma aha\" mean?",
        "questionFr": "Que veut dire « Waxba ma aha » ?",
        "correctAnswer": "It's nothing, no problem",
        "options": [
          "Bring me",
          "Dates (the fruit)",
          "It's nothing, no problem",
          "Thank you very much"
        ],
        "correctAnswerFr": "Ce n'est rien",
        "optionsFr": [
          "Apporte-moi",
          "Dattes",
          "Ce n'est rien",
          "Merci beaucoup"
        ],
        "explain": "\"Waxba\" = nothing, \"ma aha\" = is not: it is nothing.",
        "explainFr": "« Waxba » = rien, « ma aha » = n'est pas : ce n'est rien."
      },
      {
        "id": "so-k2a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Somali?",
        "questionFr": "Comment dit-on « Je me suis trompé » en somali ?",
        "correctAnswer": "Waan qaldamay",
        "options": [
          "Dhib ma leh",
          "Way dhacday",
          "Waan qaldamay",
          "Waan dhaawacmay"
        ],
        "explain": "\"Waan qaldamay\" = I made a mistake.",
        "explainFr": "« Waan qaldamay » = Je me suis trompé."
      },
      {
        "id": "so-k2a7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Go\" in Somali?",
        "questionFr": "Comment dit-on « Va » en somali ?",
        "correctAnswer": "Tag",
        "options": [
          "Tag",
          "Hees",
          "Kaalay",
          "Hadda"
        ],
        "explain": "\"Tag\" = Go.",
        "explainFr": "« Tag » = Va."
      },
      {
        "id": "so-k2a7-m12",
        "type": "multiple-choice",
        "question": "Do what Xasan says: \"Kac! Ciyaar!\"",
        "questionFr": "Fais ce que dit Xasan : « Kac! Ciyaar! »",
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
        "explain": "Xasan plays: dance!",
        "explainFr": "Xasan joue : danse !",
        "act": {
          "scene": "obi",
          "line": "Kac! Ciyaar!",
          "npc": "obinna"
        }
      },
      {
        "id": "so-k2a7-m13",
        "type": "type-answer",
        "question": "Type \"I am hurt\" in Somali",
        "questionFr": "Écris « Je me suis blessé » en somali",
        "correctAnswer": "Waan dhaawacmay",
        "explain": "\"Waan dhaawacmay\" = I am hurt.",
        "explainFr": "« Waan dhaawacmay » = Je me suis blessé."
      },
      {
        "id": "so-k2a7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Potato\" in Somali?",
        "questionFr": "Comment dit-on « Pomme de terre » en somali ?",
        "correctAnswer": "Baradho",
        "options": [
          "Aad baad u mahadsantahay",
          "Qaado",
          "Baradho",
          "I keen"
        ],
        "explain": "\"Baradho\" = Potato.",
        "explainFr": "« Baradho » = Pomme de terre."
      },
      {
        "id": "so-k2a7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Dance, play\" in Somali?",
        "questionFr": "Comment dit-on « Danse, jeu » en somali ?",
        "correctAnswer": "Ciyaar",
        "options": [
          "Hees",
          "Durbaan",
          "Kaalay",
          "Ciyaar"
        ],
        "explain": "\"Ciyaar\" = to play, and to dance at a party: \"aan ciyaarno\" = let us dance.",
        "explainFr": "« Ciyaar » = jouer, et danser à une fête : « aan ciyaarno » = dansons."
      },
      {
        "id": "so-k2a7-m16",
        "type": "multiple-choice",
        "question": "What does \"Hees\" mean?",
        "questionFr": "Que veut dire « Hees » ?",
        "correctAnswer": "Song",
        "options": [
          "Song",
          "Dhaanto (a Somali folk dance)",
          "Drum",
          "Come"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Chanson",
          "Dhaanto (une danse somalie)",
          "Tambour",
          "Viens"
        ],
        "explain": "\"Hees\" = Song.",
        "explainFr": "« Hees » = Chanson."
      },
      {
        "id": "so-k2a7-m17",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Halkan fadhiiso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Halkan fadhiiso. »",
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
          "line": "Halkan fadhiiso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2a7-m18",
        "type": "multiple-choice",
        "question": "What does \"Marti\" mean?",
        "questionFr": "Que veut dire « Marti » ?",
        "correctAnswer": "Guest, visitor",
        "options": [
          "Hospitality",
          "Guest, visitor",
          "House, home (traditional)",
          "Come in"
        ],
        "correctAnswerFr": "Invité, visiteur",
        "optionsFr": [
          "Hospitalité",
          "Invité, visiteur",
          "Maison (traditionnelle)",
          "Entre"
        ],
        "explain": "\"Marti\" = Guest, visitor.",
        "explainFr": "« Marti » = Invité, visiteur."
      },
      {
        "id": "so-k2a7-q20",
        "type": "multiple-choice",
        "question": "Awoowe Nuur: \"Ilmo edeb leh baad tahay!\" What are you?",
        "questionFr": "Awoowe Nuur : « Ilmo edeb leh baad tahay ! » Que es-tu ?",
        "correctAnswer": "A polite child",
        "options": [
          "A polite child",
          "A hungry child",
          "A late child",
          "A lost child"
        ],
        "correctAnswerFr": "Un enfant poli",
        "optionsFr": [
          "Un enfant poli",
          "Un enfant affamé",
          "Un enfant en retard",
          "Un enfant perdu"
        ],
        "explain": "\"Edeb\" = good manners, \"leh\" = having: a child with good manners. Your title for this stage!",
        "explainFr": "« Edeb » = bonnes manières, « leh » = qui a : un enfant bien élevé. Ton titre !",
        "talk": {
          "who": "elder",
          "line": "Waa fiican! Ilmo edeb leh baad tahay!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "so-k2b-1",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Yaa? Maxay? Who and what",
    "titleFr": "Yaa ? Maxay ? Qui et quoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2b1-q1",
        "type": "multiple-choice",
        "question": "Someone knocks at the door. Hodan asks \"Waa kuma?\" What does she want to know?",
        "questionFr": "Quelqu'un frappe à la porte. Hodan demande « Waa kuma ? » Que veut-elle savoir ?",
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
          "line": "Waa kuma?",
          "reply": "Waa aniga!"
        }
      },
      {
        "id": "so-k2b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Yaa?\" mean?",
        "questionFr": "Que veut dire « Yaa? » ?",
        "correctAnswer": "Who?",
        "options": [
          "Who?",
          "What is this?",
          "What?",
          "This"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "Quoi ?",
          "Ceci"
        ],
        "explain": "\"Yaa?\" = Who?",
        "explainFr": "« Yaa? » = Qui ?"
      },
      {
        "id": "so-k2b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Maxay?\" mean?",
        "questionFr": "Que veut dire « Maxay? » ?",
        "correctAnswer": "What?",
        "options": [
          "What is this?",
          "Who?",
          "This",
          "What?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui ?",
          "Ceci",
          "Quoi ?"
        ],
        "explain": "\"Maxay?\" = What?",
        "explainFr": "« Maxay? » = Quoi ?"
      },
      {
        "id": "so-k2b1-q4",
        "type": "multiple-choice",
        "question": "What does \"Waa maxay kan?\" mean?",
        "questionFr": "Que veut dire « Waa maxay kan? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "Who?",
          "What is this?",
          "It is true, that is right",
          "This"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "C'est vrai",
          "Ceci"
        ],
        "explain": "\"Kan\" = this (thing), \"waa maxay\" = it is what.",
        "explainFr": "« Kan » = ceci, « waa maxay » = c'est quoi."
      },
      {
        "id": "so-k2b1-q5",
        "type": "multiple-choice",
        "question": "Cabdi holds up a strange fruit: \"Waa maxay kan?\" What does he ask?",
        "questionFr": "Cabdi montre un fruit étrange : « Waa maxay kan ? » Que demande-t-il ?",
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
          "line": "Waa maxay kan?"
        }
      },
      {
        "id": "so-k2b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Waa kuma?\" mean?",
        "questionFr": "Que veut dire « Waa kuma? » ?",
        "correctAnswer": "Who is it?",
        "options": [
          "Who?",
          "Who is it?",
          "It is true, that is right",
          "What is this?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qui ?",
          "Qui est-ce ?",
          "C'est vrai",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Waa kuma?\" = Who is it?",
        "explainFr": "« Waa kuma? » = Qui est-ce ?"
      },
      {
        "id": "so-k2b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Kan\" mean?",
        "questionFr": "Que veut dire « Kan » ?",
        "correctAnswer": "This",
        "options": [
          "It is true, that is right",
          "This",
          "What?",
          "Who is it?"
        ],
        "correctAnswerFr": "Ceci",
        "optionsFr": [
          "C'est vrai",
          "Ceci",
          "Quoi ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Kan\" = This.",
        "explainFr": "« Kan » = Ceci."
      },
      {
        "id": "so-k2b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Waa run\" mean?",
        "questionFr": "Que veut dire « Waa run » ?",
        "correctAnswer": "It is true, that is right",
        "options": [
          "Who is it?",
          "It is true, that is right",
          "What?",
          "This"
        ],
        "correctAnswerFr": "C'est vrai",
        "optionsFr": [
          "Qui est-ce ?",
          "C'est vrai",
          "Quoi ?",
          "Ceci"
        ],
        "explain": "\"Waa run\" = It is true, that is right.",
        "explainFr": "« Waa run » = C'est vrai."
      },
      {
        "id": "so-k2b1-q9",
        "type": "multiple-choice",
        "question": "Hodan: \"Kani ma Awoowe Nuur baa?\" You agree. What do you say?",
        "questionFr": "Hodan : « Kani ma Awoowe Nuur baa ? » Tu es d'accord. Que dis-tu ?",
        "correctAnswer": "Haa, waa run",
        "options": [
          "Haa, waa run",
          "Maya",
          "Iga raali ahaw",
          "Qaado"
        ],
        "explain": "\"Kani\" = this one; \"waa run\" = it is true.",
        "explainFr": "« Kani » = celui-ci ; « waa run » = c'est vrai."
      },
      {
        "id": "so-k2b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Somali?",
        "questionFr": "Comment dit-on « Quoi ? » en somali ?",
        "correctAnswer": "Maxay?",
        "options": [
          "Maxay?",
          "Kan",
          "Yaa?",
          "Waa run"
        ],
        "explain": "\"Maxay?\" = What?",
        "explainFr": "« Maxay? » = Quoi ?"
      },
      {
        "id": "so-k2b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"This\" in Somali?",
        "questionFr": "Comment dit-on « Ceci » en somali ?",
        "correctAnswer": "Kan",
        "options": [
          "Kan",
          "Maxay?",
          "Waa maxay kan?",
          "Yaa?"
        ],
        "explain": "\"Kan\" = This.",
        "explainFr": "« Kan » = Ceci."
      },
      {
        "id": "so-k2b1-q12",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Somali",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en somali",
        "correctAnswer": "Waa maxay kan",
        "explain": "\"Kan\" = this (thing), \"waa maxay\" = it is what.",
        "explainFr": "« Kan » = ceci, « waa maxay » = c'est quoi."
      },
      {
        "id": "so-k2b1-q13",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadlan, koobkan i sii.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadlan, koobkan i sii. »",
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
        "explain": "\"Koobkan\" = this cup (koob + -kan).",
        "explainFr": "« Koobkan » = cette tasse (koob + -kan).",
        "act": {
          "scene": "obi",
          "line": "Fadlan, koobkan i sii.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2b1-q14",
        "type": "type-answer",
        "question": "Type \"Who?\" in Somali",
        "questionFr": "Écris « Qui ? » en somali",
        "correctAnswer": "Yaa",
        "explain": "\"Yaa?\" = Who?",
        "explainFr": "« Yaa? » = Qui ?"
      },
      {
        "id": "so-k2b1-q15",
        "type": "type-answer",
        "question": "Type \"What?\" in Somali",
        "questionFr": "Écris « Quoi ? » en somali",
        "correctAnswer": "Maxay",
        "explain": "\"Maxay?\" = What?",
        "explainFr": "« Maxay? » = Quoi ?"
      },
      {
        "id": "so-k2b1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"What is this?\" in Somali?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en somali ?",
        "correctAnswer": "Waa maxay kan?",
        "options": [
          "Yaa?",
          "Kan",
          "Waa maxay kan?",
          "Waa kuma?"
        ],
        "explain": "\"Kan\" = this (thing), \"waa maxay\" = it is what.",
        "explainFr": "« Kan » = ceci, « waa maxay » = c'est quoi."
      },
      {
        "id": "so-k2b1-q17",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Yaa",
        "options": [
          "Yaa",
          "Maxay",
          "Xaggee",
          "Imisa"
        ]
      },
      {
        "id": "so-k2b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"It is true, that is right\" in Somali?",
        "questionFr": "Comment dit-on « C'est vrai » en somali ?",
        "correctAnswer": "Waa run",
        "options": [
          "Yaa?",
          "Maxay?",
          "Waa run",
          "Kan"
        ],
        "explain": "\"Waa run\" = It is true, that is right.",
        "explainFr": "« Waa run » = C'est vrai."
      },
      {
        "id": "so-k2b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Somali?",
        "questionFr": "Comment dit-on « Qui ? » en somali ?",
        "correctAnswer": "Yaa?",
        "options": [
          "Waa maxay kan?",
          "Yaa?",
          "Waa kuma?",
          "Waa run"
        ],
        "explain": "\"Yaa?\" = Who?",
        "explainFr": "« Yaa? » = Qui ?"
      },
      {
        "id": "so-k2b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Somali?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en somali ?",
        "correctAnswer": "Waa kuma?",
        "options": [
          "Waa kuma?",
          "Maxay?",
          "Yaa?",
          "Kan"
        ],
        "explain": "\"Waa kuma?\" = Who is it?",
        "explainFr": "« Waa kuma? » = Qui est-ce ?"
      }
    ]
  },
  {
    "id": "so-k2b-2",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Xaggee? Where, near and far",
    "titleFr": "Xaggee ? Où, près et loin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2b2-q1",
        "type": "multiple-choice",
        "question": "Cabdi meets you in the street: \"Xaggee baad u socotaa?\" What does he ask?",
        "questionFr": "Cabdi te croise dans la rue : « Xaggee baad u socotaa ? » Que demande-t-il ?",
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
          "line": "Xaggee baad u socotaa?",
          "reply": "Guriga ayaan u socdaa!"
        }
      },
      {
        "id": "so-k2b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Xaggee?\" mean?",
        "questionFr": "Que veut dire « Xaggee? » ?",
        "correctAnswer": "Where?",
        "options": [
          "I am going home",
          "Where?",
          "Far",
          "Where are you going?"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Je rentre à la maison",
          "Où ?",
          "Loin",
          "Où vas-tu ?"
        ],
        "explain": "\"Xaggee?\" = Where?",
        "explainFr": "« Xaggee? » = Où ?"
      },
      {
        "id": "so-k2b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Xaggee buu yaal?\" mean?",
        "questionFr": "Que veut dire « Xaggee buu yaal? » ?",
        "correctAnswer": "Where is it?",
        "options": [
          "Where?",
          "Where are you going?",
          "I am going home",
          "Where is it?"
        ],
        "correctAnswerFr": "Où est-ce ?",
        "optionsFr": [
          "Où ?",
          "Où vas-tu ?",
          "Je rentre à la maison",
          "Où est-ce ?"
        ],
        "explain": "\"Yaal\" = lies, is (in a place).",
        "explainFr": "« Yaal » = se trouve."
      },
      {
        "id": "so-k2b2-q4",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Dugsigu wuxuu ku yaal midigta\" = the school is on the right. \"Halkaas\" = there.",
        "explainFr": "« Dugsigu wuxuu ku yaal midigta » = l'école est à droite. « Halkaas » = là-bas.",
        "place": {
          "kind": "road",
          "line": "Dugsigu wuxuu ku yaal midigta. Halkaas u tag!"
        }
      },
      {
        "id": "so-k2b2-q5",
        "type": "multiple-choice",
        "question": "What does \"Xaggee baad u socotaa?\" mean?",
        "questionFr": "Que veut dire « Xaggee baad u socotaa? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Near, close by",
          "Where is it?",
          "Where?",
          "Where are you going?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Tout près",
          "Où est-ce ?",
          "Où ?",
          "Où vas-tu ?"
        ],
        "explain": "\"Socotaa\" = you are walking, going.",
        "explainFr": "« Socotaa » = tu marches, tu vas."
      },
      {
        "id": "so-k2b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Guriga ayaan u socdaa\" mean?",
        "questionFr": "Que veut dire « Guriga ayaan u socdaa » ?",
        "correctAnswer": "I am going home",
        "options": [
          "Where?",
          "Where is it?",
          "I am going home",
          "Where are you going?"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Où ?",
          "Où est-ce ?",
          "Je rentre à la maison",
          "Où vas-tu ?"
        ],
        "explain": "\"Guriga ayaan u socdaa\" = I am going home.",
        "explainFr": "« Guriga ayaan u socdaa » = Je rentre à la maison."
      },
      {
        "id": "so-k2b2-q7",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
          "line": "Suuqa? Toos u soco!"
        }
      },
      {
        "id": "so-k2b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Dhow\" mean?",
        "questionFr": "Que veut dire « Dhow » ?",
        "correctAnswer": "Near, close by",
        "options": [
          "I am going home",
          "Where is it?",
          "Where?",
          "Near, close by"
        ],
        "correctAnswerFr": "Tout près",
        "optionsFr": [
          "Je rentre à la maison",
          "Où est-ce ?",
          "Où ?",
          "Tout près"
        ],
        "explain": "\"Dhow\" = Near, close by.",
        "explainFr": "« Dhow » = Tout près."
      },
      {
        "id": "so-k2b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Fog\" mean?",
        "questionFr": "Que veut dire « Fog » ?",
        "correctAnswer": "Far",
        "options": [
          "Where is it?",
          "Near, close by",
          "Far",
          "Where are you going?"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Où est-ce ?",
          "Tout près",
          "Loin",
          "Où vas-tu ?"
        ],
        "explain": "\"Fog\" = Far.",
        "explainFr": "« Fog » = Loin."
      },
      {
        "id": "so-k2b2-q10",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Gurigaagu\" = your home: on the left.",
        "explainFr": "« Gurigaagu » = ta maison : à gauche.",
        "place": {
          "kind": "road",
          "line": "Gurigaagu wuxuu ku yaal bidixda."
        }
      },
      {
        "id": "so-k2b2-q11",
        "type": "type-answer",
        "question": "Type \"Where?\" in Somali",
        "questionFr": "Écris « Où ? » en somali",
        "correctAnswer": "Xaggee",
        "explain": "\"Xaggee?\" = Where?",
        "explainFr": "« Xaggee? » = Où ?"
      },
      {
        "id": "so-k2b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Somali?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en somali ?",
        "correctAnswer": "Guriga ayaan u socdaa",
        "options": [
          "Guriga ayaan u socdaa",
          "Fog",
          "Xaggee?",
          "Dhow"
        ],
        "explain": "\"Guriga ayaan u socdaa\" = I am going home.",
        "explainFr": "« Guriga ayaan u socdaa » = Je rentre à la maison."
      },
      {
        "id": "so-k2b2-q13",
        "type": "multiple-choice",
        "question": "Is the market near? Hodan: \"Maya, waa fog yahay.\" What does she mean?",
        "questionFr": "Le marché est-il près ? Hodan : « Maya, waa fog yahay. » Que veut-elle dire ?",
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
        "id": "so-k2b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Somali?",
        "questionFr": "Comment dit-on « Où ? » en somali ?",
        "correctAnswer": "Xaggee?",
        "options": [
          "Dhow",
          "Xaggee?",
          "Xaggee buu yaal?",
          "Fog"
        ],
        "explain": "\"Xaggee?\" = Where?",
        "explainFr": "« Xaggee? » = Où ?"
      },
      {
        "id": "so-k2b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Somali?",
        "questionFr": "Comment dit-on « Où est-ce ? » en somali ?",
        "correctAnswer": "Xaggee buu yaal?",
        "options": [
          "Fog",
          "Xaggee baad u socotaa?",
          "Xaggee buu yaal?",
          "Guriga ayaan u socdaa"
        ],
        "explain": "\"Yaal\" = lies, is (in a place).",
        "explainFr": "« Yaal » = se trouve."
      },
      {
        "id": "so-k2b2-q16",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Waad lumtay\" = you are lost: go back.",
        "explainFr": "« Waad lumtay » = tu es perdu : fais demi-tour.",
        "place": {
          "kind": "road",
          "line": "Waad lumtay! Dib u noqo!"
        }
      },
      {
        "id": "so-k2b2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Near, close by\" in Somali?",
        "questionFr": "Comment dit-on « Tout près » en somali ?",
        "correctAnswer": "Dhow",
        "options": [
          "Dhow",
          "Guriga ayaan u socdaa",
          "Xaggee?",
          "Fog"
        ],
        "explain": "\"Dhow\" = Near, close by.",
        "explainFr": "« Dhow » = Tout près."
      },
      {
        "id": "so-k2b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Somali?",
        "questionFr": "Comment dit-on « Où vas-tu ? » en somali ?",
        "correctAnswer": "Xaggee baad u socotaa?",
        "options": [
          "Xaggee baad u socotaa?",
          "Guriga ayaan u socdaa",
          "Xaggee buu yaal?",
          "Xaggee?"
        ],
        "explain": "\"Socotaa\" = you are walking, going.",
        "explainFr": "« Socotaa » = tu marches, tu vas."
      },
      {
        "id": "so-k2b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Somali?",
        "questionFr": "Comment dit-on « Loin » en somali ?",
        "correctAnswer": "Fog",
        "options": [
          "Fog",
          "Xaggee baad u socotaa?",
          "Xaggee buu yaal?",
          "Xaggee?"
        ],
        "explain": "\"Fog\" = Far.",
        "explainFr": "« Fog » = Loin."
      },
      {
        "id": "so-k2b2-q20",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Somali",
        "questionFr": "Écris « Où est-ce ? » en somali",
        "correctAnswer": "Xaggee buu yaal",
        "explain": "\"Yaal\" = lies, is (in a place).",
        "explainFr": "« Yaal » = se trouve."
      }
    ]
  },
  {
    "id": "so-k2b-3",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Imisa? Counting potatoes at Awoowe's",
    "titleFr": "Imisa ? Compter les pommes de terre chez Awoowe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Imisa?\" mean?",
        "questionFr": "Que veut dire « Imisa? » ?",
        "correctAnswer": "How many?",
        "options": [
          "How many?",
          "One (with things)",
          "Five",
          "Two"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Combien ?",
          "Un (avec les choses)",
          "Cinq",
          "Deux"
        ],
        "explain": "\"Imisa?\" = How many?",
        "explainFr": "« Imisa? » = Combien ?"
      },
      {
        "id": "so-k2b3-q2",
        "type": "multiple-choice",
        "question": "Awoowe Nuur asks: \"Hal baradho i sii.\" Give the right number.",
        "questionFr": "Awoowe Nuur demande : « Hal baradho i sii. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Hal\" = one: hal baradho = one potato. The number comes BEFORE the thing.",
        "explainFr": "« Hal » = un : hal baradho = une pomme de terre. Le nombre vient AVANT la chose.",
        "act": {
          "scene": "obi",
          "line": "Hal baradho i sii.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "so-k2b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Hal\" mean?",
        "questionFr": "Que veut dire « Hal » ?",
        "correctAnswer": "One (with things)",
        "options": [
          "Three",
          "How many?",
          "Two",
          "One (with things)"
        ],
        "correctAnswerFr": "Un (avec les choses)",
        "optionsFr": [
          "Trois",
          "Combien ?",
          "Deux",
          "Un (avec les choses)"
        ],
        "explain": "\"Hal baradho\" = one potato. \"Hal\" is one with things; \"kow\" is one when you count: kow, laba, saddex.",
        "explainFr": "« Hal baradho » = une pomme de terre. « Hal » = un avec les choses ; « kow » = un quand on compte : kow, laba, saddex."
      },
      {
        "id": "so-k2b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Laba\" mean?",
        "questionFr": "Que veut dire « Laba » ?",
        "correctAnswer": "Two",
        "options": [
          "Five",
          "One (with things)",
          "Two",
          "Three"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Cinq",
          "Un (avec les choses)",
          "Deux",
          "Trois"
        ],
        "explain": "\"Laba baradho\" = two potatoes: the number comes BEFORE the thing.",
        "explainFr": "« Laba baradho » = deux pommes de terre : le nombre vient AVANT la chose."
      },
      {
        "id": "so-k2b3-q5",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Laba baradho i keen.\" Give the right number.",
        "questionFr": "Hodan demande : « Laba baradho i keen. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Laba baradho = two potatoes.",
        "explainFr": "Laba baradho = deux pommes de terre.",
        "act": {
          "scene": "obi",
          "line": "Laba baradho i keen.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "so-k2b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Saddex\" mean?",
        "questionFr": "Que veut dire « Saddex » ?",
        "correctAnswer": "Three",
        "options": [
          "Five",
          "Two",
          "Three",
          "Four"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Cinq",
          "Deux",
          "Trois",
          "Quatre"
        ],
        "explain": "\"Saddex\" = Three.",
        "explainFr": "« Saddex » = Trois."
      },
      {
        "id": "so-k2b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Afar\" mean?",
        "questionFr": "Que veut dire « Afar » ?",
        "correctAnswer": "Four",
        "options": [
          "How many?",
          "Four",
          "Three",
          "Five"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Combien ?",
          "Quatre",
          "Trois",
          "Cinq"
        ],
        "explain": "\"Afar\" = Four.",
        "explainFr": "« Afar » = Quatre."
      },
      {
        "id": "so-k2b3-q8",
        "type": "multiple-choice",
        "question": "Cabdi asks: \"Saddex baradho, fadlan.\" Give the right number.",
        "questionFr": "Cabdi demande : « Saddex baradho, fadlan. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Saddex baradho = three potatoes.",
        "explainFr": "Saddex baradho = trois pommes de terre.",
        "act": {
          "scene": "obi",
          "line": "Saddex baradho, fadlan.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "so-k2b3-q9",
        "type": "multiple-choice",
        "question": "What does \"Shan\" mean?",
        "questionFr": "Que veut dire « Shan » ?",
        "correctAnswer": "Five",
        "options": [
          "Five",
          "Four",
          "One (with things)",
          "How many?"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Cinq",
          "Quatre",
          "Un (avec les choses)",
          "Combien ?"
        ],
        "explain": "\"Shan\" = Five.",
        "explainFr": "« Shan » = Cinq."
      },
      {
        "id": "so-k2b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Somali?",
        "questionFr": "Comment dit-on « Deux » en somali ?",
        "correctAnswer": "Laba",
        "options": [
          "Afar",
          "Laba",
          "Imisa?",
          "Saddex"
        ],
        "explain": "\"Laba baradho\" = two potatoes: the number comes BEFORE the thing.",
        "explainFr": "« Laba baradho » = deux pommes de terre : le nombre vient AVANT la chose."
      },
      {
        "id": "so-k2b3-q11",
        "type": "multiple-choice",
        "question": "Awoowe asks \"Imisa baradho ayaad haysaa?\" What does he want to know?",
        "questionFr": "Awoowe demande « Imisa baradho ayaad haysaa ? » Que veut-il savoir ?",
        "correctAnswer": "How many potatoes you have",
        "options": [
          "How many potatoes you have",
          "Where the potatoes are",
          "Who cooked the potatoes",
          "If the potatoes are good"
        ],
        "correctAnswerFr": "Combien de pommes de terre tu as",
        "optionsFr": [
          "Combien de pommes de terre tu as",
          "Où sont les pommes de terre",
          "Qui a cuit les pommes de terre",
          "Si les pommes de terre sont bonnes"
        ],
        "explain": "\"Imisa\" = how many, \"ayaad haysaa\" = you have.",
        "explainFr": "« Imisa » = combien, « ayaad haysaa » = tu as."
      },
      {
        "id": "so-k2b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Somali?",
        "questionFr": "Comment dit-on « Cinq » en somali ?",
        "correctAnswer": "Shan",
        "options": [
          "Shan",
          "Imisa?",
          "Saddex",
          "Laba"
        ],
        "explain": "\"Shan\" = Five.",
        "explainFr": "« Shan » = Cinq."
      },
      {
        "id": "so-k2b3-q13",
        "type": "type-answer",
        "question": "Type \"How many?\" in Somali",
        "questionFr": "Écris « Combien ? » en somali",
        "correctAnswer": "Imisa",
        "explain": "\"Imisa?\" = How many?",
        "explainFr": "« Imisa? » = Combien ?"
      },
      {
        "id": "so-k2b3-q14",
        "type": "multiple-choice",
        "question": "Awoowe Nuur asks: \"Afar baradho ayaan rabaa.\" Give the right number.",
        "questionFr": "Awoowe Nuur demande : « Afar baradho ayaan rabaa. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Ayaan rabaa\" = I want. Afar baradho = four potatoes.",
        "explainFr": "« Ayaan rabaa » = je veux. Afar baradho = quatre pommes de terre.",
        "act": {
          "scene": "obi",
          "line": "Afar baradho ayaan rabaa.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "so-k2b3-q15",
        "type": "type-answer",
        "question": "Type \"One (with things)\" in Somali",
        "questionFr": "Écris « Un (avec les choses) » en somali",
        "correctAnswer": "Hal",
        "explain": "\"Hal baradho\" = one potato. \"Hal\" is one with things; \"kow\" is one when you count: kow, laba, saddex.",
        "explainFr": "« Hal baradho » = une pomme de terre. « Hal » = un avec les choses ; « kow » = un quand on compte : kow, laba, saddex."
      },
      {
        "id": "so-k2b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Somali?",
        "questionFr": "Comment dit-on « Quatre » en somali ?",
        "correctAnswer": "Afar",
        "options": [
          "Imisa?",
          "Hal",
          "Afar",
          "Saddex"
        ],
        "explain": "\"Afar\" = Four.",
        "explainFr": "« Afar » = Quatre."
      },
      {
        "id": "so-k2b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Somali?",
        "questionFr": "Comment dit-on « Trois » en somali ?",
        "correctAnswer": "Saddex",
        "options": [
          "Laba",
          "Imisa?",
          "Hal",
          "Saddex"
        ],
        "explain": "\"Saddex\" = Three.",
        "explainFr": "« Saddex » = Trois."
      },
      {
        "id": "so-k2b3-q18",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Shan baradho i keen.\" Give the right number.",
        "questionFr": "Hodan demande : « Shan baradho i keen. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Shan baradho = five potatoes.",
        "explainFr": "Shan baradho = cinq pommes de terre.",
        "act": {
          "scene": "obi",
          "line": "Shan baradho i keen.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "so-k2b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Somali?",
        "questionFr": "Comment dit-on « Combien ? » en somali ?",
        "correctAnswer": "Imisa?",
        "options": [
          "Imisa?",
          "Shan",
          "Laba",
          "Hal"
        ],
        "explain": "\"Imisa?\" = How many?",
        "explainFr": "« Imisa? » = Combien ?"
      },
      {
        "id": "so-k2b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"One (with things)\" in Somali?",
        "questionFr": "Comment dit-on « Un (avec les choses) » en somali ?",
        "correctAnswer": "Hal",
        "options": [
          "Shan",
          "Hal",
          "Laba",
          "Imisa?"
        ],
        "explain": "\"Hal baradho\" = one potato. \"Hal\" is one with things; \"kow\" is one when you count: kow, laba, saddex.",
        "explainFr": "« Hal baradho » = une pomme de terre. « Hal » = un avec les choses ; « kow » = un quand on compte : kow, laba, saddex."
      }
    ]
  },
  {
    "id": "so-k2b-4",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Goorma? Waayo? When and why",
    "titleFr": "Goorma ? Waayo ? Quand et pourquoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2b4-q1",
        "type": "multiple-choice",
        "question": "Hodan: \"Goorma ayaad soo noqonaysaa?\" What does she ask?",
        "questionFr": "Hodan : « Goorma ayaad soo noqonaysaa ? » Que demande-t-elle ?",
        "correctAnswer": "When will you come back?",
        "options": [
          "When will you come back?",
          "Why did you come?",
          "Who came?",
          "Where are you?"
        ],
        "correctAnswerFr": "Quand reviendras-tu ?",
        "optionsFr": [
          "Quand reviendras-tu ?",
          "Pourquoi es-tu venu ?",
          "Qui est venu ?",
          "Où es-tu ?"
        ],
        "talk": {
          "who": "ada",
          "line": "Goorma ayaad soo noqonaysaa?",
          "reply": "Berri!"
        }
      },
      {
        "id": "so-k2b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Goorma?\" mean?",
        "questionFr": "Que veut dire « Goorma? » ?",
        "correctAnswer": "When?",
        "options": [
          "I am thirsty",
          "I am hungry",
          "When?",
          "Why?"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "J'ai soif",
          "J'ai faim",
          "Quand ?",
          "Pourquoi ?"
        ],
        "explain": "\"Goorma?\" = When?",
        "explainFr": "« Goorma? » = Quand ?"
      },
      {
        "id": "so-k2b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Waayo?\" mean?",
        "questionFr": "Que veut dire « Waayo? » ?",
        "correctAnswer": "Why?",
        "options": [
          "When?",
          "I am thirsty",
          "Why?",
          "Because"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Quand ?",
          "J'ai soif",
          "Pourquoi ?",
          "Parce que"
        ],
        "explain": "\"Waayo?\" = Why?",
        "explainFr": "« Waayo? » = Pourquoi ?"
      },
      {
        "id": "so-k2b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Maxaa yeelay\" mean?",
        "questionFr": "Que veut dire « Maxaa yeelay » ?",
        "correctAnswer": "Because",
        "options": [
          "When?",
          "Rain is coming",
          "Because",
          "I am hungry"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Quand ?",
          "La pluie arrive",
          "Parce que",
          "J'ai faim"
        ],
        "explain": "\"Maxaa yeelay\" = what made it: because.",
        "explainFr": "« Maxaa yeelay » = ce qui l'a fait : parce que."
      },
      {
        "id": "so-k2b4-q5",
        "type": "multiple-choice",
        "question": "Cabdi: \"Waayo baad u ooynaysaa?\" What does he ask?",
        "questionFr": "Cabdi : « Waayo baad u ooynaysaa ? » Que demande-t-il ?",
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
        "id": "so-k2b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Roob baa imanaya\" mean?",
        "questionFr": "Que veut dire « Roob baa imanaya » ?",
        "correctAnswer": "Rain is coming",
        "options": [
          "Rain is coming",
          "Why?",
          "Because",
          "I am hungry"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "La pluie arrive",
          "Pourquoi ?",
          "Parce que",
          "J'ai faim"
        ],
        "explain": "\"Roob baa imanaya\" = Rain is coming.",
        "explainFr": "« Roob baa imanaya » = La pluie arrive."
      },
      {
        "id": "so-k2b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Waan gaajaysanahay\" mean?",
        "questionFr": "Que veut dire « Waan gaajaysanahay » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "I am thirsty",
          "Why?",
          "Because",
          "I am hungry"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "J'ai soif",
          "Pourquoi ?",
          "Parce que",
          "J'ai faim"
        ],
        "explain": "\"Waan gaajaysanahay\" = I am hungry.",
        "explainFr": "« Waan gaajaysanahay » = J'ai faim."
      },
      {
        "id": "so-k2b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Waan harraadsanahay\" mean?",
        "questionFr": "Que veut dire « Waan harraadsanahay » ?",
        "correctAnswer": "I am thirsty",
        "options": [
          "Why?",
          "I am hungry",
          "Because",
          "I am thirsty"
        ],
        "correctAnswerFr": "J'ai soif",
        "optionsFr": [
          "Pourquoi ?",
          "J'ai faim",
          "Parce que",
          "J'ai soif"
        ],
        "explain": "\"Waan harraadsanahay\" = I am thirsty.",
        "explainFr": "« Waan harraadsanahay » = J'ai soif."
      },
      {
        "id": "so-k2b4-q9",
        "type": "multiple-choice",
        "question": "\"Guriga ayaan u socdaa maxaa yeelay waan gaajaysanahay.\" Why is he going home?",
        "questionFr": "« Guriga ayaan u socdaa maxaa yeelay waan gaajaysanahay. » Pourquoi rentre-t-il ?",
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
        "explain": "\"Maxaa yeelay\" = because; \"waan gaajaysanahay\" = I am hungry.",
        "explainFr": "« Maxaa yeelay » = parce que ; « waan gaajaysanahay » = j'ai faim."
      },
      {
        "id": "so-k2b4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Rain is coming\" in Somali?",
        "questionFr": "Comment dit-on « La pluie arrive » en somali ?",
        "correctAnswer": "Roob baa imanaya",
        "options": [
          "Maxaa yeelay",
          "Waan harraadsanahay",
          "Waan gaajaysanahay",
          "Roob baa imanaya"
        ],
        "explain": "\"Roob baa imanaya\" = Rain is coming.",
        "explainFr": "« Roob baa imanaya » = La pluie arrive."
      },
      {
        "id": "so-k2b4-q11",
        "type": "type-answer",
        "question": "Type \"Why?\" in Somali",
        "questionFr": "Écris « Pourquoi ? » en somali",
        "correctAnswer": "Waayo",
        "explain": "\"Waayo?\" = Why?",
        "explainFr": "« Waayo? » = Pourquoi ?"
      },
      {
        "id": "so-k2b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Somali?",
        "questionFr": "Comment dit-on « Quand ? » en somali ?",
        "correctAnswer": "Goorma?",
        "options": [
          "Goorma?",
          "Waayo?",
          "Roob baa imanaya",
          "Waan gaajaysanahay"
        ],
        "explain": "\"Goorma?\" = When?",
        "explainFr": "« Goorma? » = Quand ?"
      },
      {
        "id": "so-k2b4-q13",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Roob baa imanaya! Kolayga qaado.\"",
        "questionFr": "Fais ce que dit Hodan : « Roob baa imanaya! Kolayga qaado. »",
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
        "explain": "\"Roob baa imanaya\" = the rain is coming: take the basket in.",
        "explainFr": "« Roob baa imanaya » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Roob baa imanaya! Kolayga qaado.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Somali?",
        "questionFr": "Comment dit-on « Parce que » en somali ?",
        "correctAnswer": "Maxaa yeelay",
        "options": [
          "Maxaa yeelay",
          "Waan gaajaysanahay",
          "Goorma?",
          "Waan harraadsanahay"
        ],
        "explain": "\"Maxaa yeelay\" = what made it: because.",
        "explainFr": "« Maxaa yeelay » = ce qui l'a fait : parce que."
      },
      {
        "id": "so-k2b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Somali?",
        "questionFr": "Comment dit-on « Pourquoi ? » en somali ?",
        "correctAnswer": "Waayo?",
        "options": [
          "Waayo?",
          "Waan gaajaysanahay",
          "Maxaa yeelay",
          "Goorma?"
        ],
        "explain": "\"Waayo?\" = Why?",
        "explainFr": "« Waayo? » = Pourquoi ?"
      },
      {
        "id": "so-k2b4-q16",
        "type": "type-answer",
        "question": "Type \"Because\" in Somali",
        "questionFr": "Écris « Parce que » en somali",
        "correctAnswer": "Maxaa yeelay",
        "explain": "\"Maxaa yeelay\" = what made it: because.",
        "explainFr": "« Maxaa yeelay » = ce qui l'a fait : parce que."
      },
      {
        "id": "so-k2b4-q17",
        "type": "multiple-choice",
        "question": "Which word means \"because\"?",
        "questionFr": "Quel mot veut dire « parce que » ?",
        "correctAnswer": "Maxaa yeelay",
        "options": [
          "Maxaa yeelay",
          "Xaggee",
          "Hadda",
          "Yaa"
        ]
      },
      {
        "id": "so-k2b4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I am thirsty\" in Somali?",
        "questionFr": "Comment dit-on « J'ai soif » en somali ?",
        "correctAnswer": "Waan harraadsanahay",
        "options": [
          "Waayo?",
          "Waan gaajaysanahay",
          "Roob baa imanaya",
          "Waan harraadsanahay"
        ],
        "explain": "\"Waan harraadsanahay\" = I am thirsty.",
        "explainFr": "« Waan harraadsanahay » = J'ai soif."
      },
      {
        "id": "so-k2b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Somali?",
        "questionFr": "Comment dit-on « J'ai faim » en somali ?",
        "correctAnswer": "Waan gaajaysanahay",
        "options": [
          "Waan gaajaysanahay",
          "Goorma?",
          "Roob baa imanaya",
          "Maxaa yeelay"
        ],
        "explain": "\"Waan gaajaysanahay\" = I am hungry.",
        "explainFr": "« Waan gaajaysanahay » = J'ai faim."
      },
      {
        "id": "so-k2b4-q20",
        "type": "type-answer",
        "question": "Type \"When?\" in Somali",
        "questionFr": "Écris « Quand ? » en somali",
        "correctAnswer": "Goorma",
        "explain": "\"Goorma?\" = When?",
        "explainFr": "« Goorma? » = Quand ?"
      }
    ]
  },
  {
    "id": "so-k2b-5",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the questions chest",
    "titleFr": "Révision : le coffre des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Afar\" mean?",
        "questionFr": "Que veut dire « Afar » ?",
        "correctAnswer": "Four",
        "options": [
          "How many?",
          "Four",
          "Three",
          "Five"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Combien ?",
          "Quatre",
          "Trois",
          "Cinq"
        ],
        "explain": "\"Afar\" = Four.",
        "explainFr": "« Afar » = Quatre."
      },
      {
        "id": "so-k2b5-q2",
        "type": "type-answer",
        "question": "Type \"When?\" in Somali",
        "questionFr": "Écris « Quand ? » en somali",
        "correctAnswer": "Goorma",
        "explain": "\"Goorma?\" = When?",
        "explainFr": "« Goorma? » = Quand ?"
      },
      {
        "id": "so-k2b5-q3",
        "type": "multiple-choice",
        "question": "What does \"Xaggee baad u socotaa?\" mean?",
        "questionFr": "Que veut dire « Xaggee baad u socotaa? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Near, close by",
          "Where is it?",
          "Where?",
          "Where are you going?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Tout près",
          "Où est-ce ?",
          "Où ?",
          "Où vas-tu ?"
        ],
        "explain": "\"Socotaa\" = you are walking, going.",
        "explainFr": "« Socotaa » = tu marches, tu vas."
      },
      {
        "id": "so-k2b5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Somali?",
        "questionFr": "Comment dit-on « Où ? » en somali ?",
        "correctAnswer": "Xaggee?",
        "options": [
          "Dhow",
          "Xaggee?",
          "Xaggee buu yaal?",
          "Fog"
        ],
        "explain": "\"Xaggee?\" = Where?",
        "explainFr": "« Xaggee? » = Où ?"
      },
      {
        "id": "so-k2b5-q5",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Shan baradho i keen.\" Give the right number.",
        "questionFr": "Hodan demande : « Shan baradho i keen. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Shan baradho = five potatoes.",
        "explainFr": "Shan baradho = cinq pommes de terre.",
        "act": {
          "scene": "obi",
          "line": "Shan baradho i keen.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "so-k2b5-q6",
        "type": "multiple-choice",
        "question": "Is the market near? Hodan: \"Maya, waa fog yahay.\" What does she mean?",
        "questionFr": "Le marché est-il près ? Hodan : « Maya, waa fog yahay. » Que veut-elle dire ?",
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
        "id": "so-k2b5-q7",
        "type": "multiple-choice",
        "question": "What does \"Hal\" mean?",
        "questionFr": "Que veut dire « Hal » ?",
        "correctAnswer": "One (with things)",
        "options": [
          "Three",
          "How many?",
          "Two",
          "One (with things)"
        ],
        "correctAnswerFr": "Un (avec les choses)",
        "optionsFr": [
          "Trois",
          "Combien ?",
          "Deux",
          "Un (avec les choses)"
        ],
        "explain": "\"Hal baradho\" = one potato. \"Hal\" is one with things; \"kow\" is one when you count: kow, laba, saddex.",
        "explainFr": "« Hal baradho » = une pomme de terre. « Hal » = un avec les choses ; « kow » = un quand on compte : kow, laba, saddex."
      },
      {
        "id": "so-k2b5-q8",
        "type": "multiple-choice",
        "question": "Cabdi: \"Waayo baad u ooynaysaa?\" What does he ask?",
        "questionFr": "Cabdi : « Waayo baad u ooynaysaa ? » Que demande-t-il ?",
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
        "id": "so-k2b5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Somali?",
        "questionFr": "Comment dit-on « Quatre » en somali ?",
        "correctAnswer": "Afar",
        "options": [
          "Imisa?",
          "Hal",
          "Afar",
          "Saddex"
        ],
        "explain": "\"Afar\" = Four.",
        "explainFr": "« Afar » = Quatre."
      },
      {
        "id": "so-k2b5-q10",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Dugsigu wuxuu ku yaal midigta\" = the school is on the right. \"Halkaas\" = there.",
        "explainFr": "« Dugsigu wuxuu ku yaal midigta » = l'école est à droite. « Halkaas » = là-bas.",
        "place": {
          "kind": "road",
          "line": "Dugsigu wuxuu ku yaal midigta. Halkaas u tag!"
        }
      },
      {
        "id": "so-k2b5-q11",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadlan, koobkan i sii.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadlan, koobkan i sii. »",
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
        "explain": "\"Koobkan\" = this cup (koob + -kan).",
        "explainFr": "« Koobkan » = cette tasse (koob + -kan).",
        "act": {
          "scene": "obi",
          "line": "Fadlan, koobkan i sii.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2b5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Somali?",
        "questionFr": "Comment dit-on « Où vas-tu ? » en somali ?",
        "correctAnswer": "Xaggee baad u socotaa?",
        "options": [
          "Xaggee baad u socotaa?",
          "Guriga ayaan u socdaa",
          "Xaggee buu yaal?",
          "Xaggee?"
        ],
        "explain": "\"Socotaa\" = you are walking, going.",
        "explainFr": "« Socotaa » = tu marches, tu vas."
      },
      {
        "id": "so-k2b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Somali?",
        "questionFr": "Comment dit-on « Qui ? » en somali ?",
        "correctAnswer": "Yaa?",
        "options": [
          "Waa maxay kan?",
          "Yaa?",
          "Waa kuma?",
          "Waa run"
        ],
        "explain": "\"Yaa?\" = Who?",
        "explainFr": "« Yaa? » = Qui ?"
      },
      {
        "id": "so-k2b5-q14",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Somali",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en somali",
        "correctAnswer": "Waa maxay kan",
        "explain": "\"Kan\" = this (thing), \"waa maxay\" = it is what.",
        "explainFr": "« Kan » = ceci, « waa maxay » = c'est quoi."
      },
      {
        "id": "so-k2b5-q15",
        "type": "multiple-choice",
        "question": "What does \"Saddex\" mean?",
        "questionFr": "Que veut dire « Saddex » ?",
        "correctAnswer": "Three",
        "options": [
          "Five",
          "Two",
          "Three",
          "Four"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Cinq",
          "Deux",
          "Trois",
          "Quatre"
        ],
        "explain": "\"Saddex\" = Three.",
        "explainFr": "« Saddex » = Trois."
      },
      {
        "id": "so-k2b5-q16",
        "type": "multiple-choice",
        "question": "What does \"Waan harraadsanahay\" mean?",
        "questionFr": "Que veut dire « Waan harraadsanahay » ?",
        "correctAnswer": "I am thirsty",
        "options": [
          "Why?",
          "I am hungry",
          "Because",
          "I am thirsty"
        ],
        "correctAnswerFr": "J'ai soif",
        "optionsFr": [
          "Pourquoi ?",
          "J'ai faim",
          "Parce que",
          "J'ai soif"
        ],
        "explain": "\"Waan harraadsanahay\" = I am thirsty.",
        "explainFr": "« Waan harraadsanahay » = J'ai soif."
      },
      {
        "id": "so-k2b5-q17",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Roob baa imanaya! Kolayga qaado.\"",
        "questionFr": "Fais ce que dit Hodan : « Roob baa imanaya! Kolayga qaado. »",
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
        "explain": "\"Roob baa imanaya\" = the rain is coming: take the basket in.",
        "explainFr": "« Roob baa imanaya » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Roob baa imanaya! Kolayga qaado.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2b5-q18",
        "type": "multiple-choice",
        "question": "What does \"Waa kuma?\" mean?",
        "questionFr": "Que veut dire « Waa kuma? » ?",
        "correctAnswer": "Who is it?",
        "options": [
          "Who?",
          "Who is it?",
          "It is true, that is right",
          "What is this?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qui ?",
          "Qui est-ce ?",
          "C'est vrai",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Waa kuma?\" = Who is it?",
        "explainFr": "« Waa kuma? » = Qui est-ce ?"
      },
      {
        "id": "so-k2b5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I am thirsty\" in Somali?",
        "questionFr": "Comment dit-on « J'ai soif » en somali ?",
        "correctAnswer": "Waan harraadsanahay",
        "options": [
          "Waayo?",
          "Waan gaajaysanahay",
          "Roob baa imanaya",
          "Waan harraadsanahay"
        ],
        "explain": "\"Waan harraadsanahay\" = I am thirsty.",
        "explainFr": "« Waan harraadsanahay » = J'ai soif."
      },
      {
        "id": "so-k2b5-q20",
        "type": "type-answer",
        "question": "Type \"Who?\" in Somali",
        "questionFr": "Écris « Qui ? » en somali",
        "correctAnswer": "Yaa",
        "explain": "\"Yaa?\" = Who?",
        "explainFr": "« Yaa? » = Qui ?"
      }
    ]
  },
  {
    "id": "so-k2b-6",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Su'aalo aqalka Awoowe: questions at Awoowe's",
    "titleFr": "Su'aalo aqalka Awoowe : des questions chez Awoowe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2b6-q1",
        "type": "multiple-choice",
        "question": "Cabdi: \"Xaggee baad u socotaa?\" You are going to the market. What do you say?",
        "questionFr": "Cabdi : « Xaggee baad u socotaa ? » Tu vas au marché. Que dis-tu ?",
        "correctAnswer": "Suuqa ayaan u socdaa",
        "options": [
          "Suuqa ayaan u socdaa",
          "Guriga ayaan u socdaa",
          "Dugsiga ayaan u socdaa",
          "Waa kuma"
        ],
        "talk": {
          "who": "ugo",
          "line": "Xaggee baad u socotaa?"
        }
      },
      {
        "id": "so-k2b6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Somali?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en somali ?",
        "correctAnswer": "Guriga ayaan u socdaa",
        "options": [
          "Guriga ayaan u socdaa",
          "Fog",
          "Xaggee?",
          "Dhow"
        ],
        "explain": "\"Guriga ayaan u socdaa\" = I am going home.",
        "explainFr": "« Guriga ayaan u socdaa » = Je rentre à la maison."
      },
      {
        "id": "so-k2b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Saddex\" mean?",
        "questionFr": "Que veut dire « Saddex » ?",
        "correctAnswer": "Three",
        "options": [
          "Five",
          "Two",
          "Three",
          "Four"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Cinq",
          "Deux",
          "Trois",
          "Quatre"
        ],
        "explain": "\"Saddex\" = Three.",
        "explainFr": "« Saddex » = Trois."
      },
      {
        "id": "so-k2b6-q4",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
          "line": "Toos u soco!"
        }
      },
      {
        "id": "so-k2b6-q5",
        "type": "type-answer",
        "question": "Type \"What?\" in Somali",
        "questionFr": "Écris « Quoi ? » en somali",
        "correctAnswer": "Maxay",
        "explain": "\"Maxay?\" = What?",
        "explainFr": "« Maxay? » = Quoi ?"
      },
      {
        "id": "so-k2b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Maxaa yeelay\" mean?",
        "questionFr": "Que veut dire « Maxaa yeelay » ?",
        "correctAnswer": "Because",
        "options": [
          "When?",
          "Rain is coming",
          "Because",
          "I am hungry"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Quand ?",
          "La pluie arrive",
          "Parce que",
          "J'ai faim"
        ],
        "explain": "\"Maxaa yeelay\" = what made it: because.",
        "explainFr": "« Maxaa yeelay » = ce qui l'a fait : parce que."
      },
      {
        "id": "so-k2b6-q7",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Laba baradho i sii.\" Give the right number.",
        "questionFr": "Hodan demande : « Laba baradho i sii. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Two potatoes.",
        "explainFr": "Deux pommes de terre.",
        "act": {
          "scene": "obi",
          "line": "Laba baradho i sii.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "so-k2b6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Somali?",
        "questionFr": "Comment dit-on « Cinq » en somali ?",
        "correctAnswer": "Shan",
        "options": [
          "Shan",
          "Imisa?",
          "Saddex",
          "Laba"
        ],
        "explain": "\"Shan\" = Five.",
        "explainFr": "« Shan » = Cinq."
      },
      {
        "id": "so-k2b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Somali?",
        "questionFr": "Comment dit-on « Parce que » en somali ?",
        "correctAnswer": "Maxaa yeelay",
        "options": [
          "Maxaa yeelay",
          "Waan gaajaysanahay",
          "Goorma?",
          "Waan harraadsanahay"
        ],
        "explain": "\"Maxaa yeelay\" = what made it: because.",
        "explainFr": "« Maxaa yeelay » = ce qui l'a fait : parce que."
      },
      {
        "id": "so-k2b6-q10",
        "type": "multiple-choice",
        "question": "Awoowe holds up his stick: \"Waa maxay kan?\" What is he asking?",
        "questionFr": "Awoowe lève sa canne : « Waa maxay kan ? » Que demande-t-il ?",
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
        "id": "so-k2b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"It is true, that is right\" in Somali?",
        "questionFr": "Comment dit-on « C'est vrai » en somali ?",
        "correctAnswer": "Waa run",
        "options": [
          "Yaa?",
          "Maxay?",
          "Waa run",
          "Kan"
        ],
        "explain": "\"Waa run\" = It is true, that is right.",
        "explainFr": "« Waa run » = C'est vrai."
      },
      {
        "id": "so-k2b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Somali?",
        "questionFr": "Comment dit-on « Combien ? » en somali ?",
        "correctAnswer": "Imisa?",
        "options": [
          "Imisa?",
          "Shan",
          "Laba",
          "Hal"
        ],
        "explain": "\"Imisa?\" = How many?",
        "explainFr": "« Imisa? » = Combien ?"
      },
      {
        "id": "so-k2b6-q13",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "Left to go home (\"ku noqo\" = go back to).",
        "explainFr": "À gauche pour rentrer (« ku noqo » = retourne à).",
        "place": {
          "kind": "road",
          "line": "Bidix u leexo, guriga ku noqo."
        }
      },
      {
        "id": "so-k2b6-q14",
        "type": "multiple-choice",
        "question": "What does \"Maxay?\" mean?",
        "questionFr": "Que veut dire « Maxay? » ?",
        "correctAnswer": "What?",
        "options": [
          "What is this?",
          "Who?",
          "This",
          "What?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui ?",
          "Ceci",
          "Quoi ?"
        ],
        "explain": "\"Maxay?\" = What?",
        "explainFr": "« Maxay? » = Quoi ?"
      },
      {
        "id": "so-k2b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Waa kuma?\" mean?",
        "questionFr": "Que veut dire « Waa kuma? » ?",
        "correctAnswer": "Who is it?",
        "options": [
          "Who?",
          "Who is it?",
          "It is true, that is right",
          "What is this?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qui ?",
          "Qui est-ce ?",
          "C'est vrai",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Waa kuma?\" = Who is it?",
        "explainFr": "« Waa kuma? » = Qui est-ce ?"
      },
      {
        "id": "so-k2b6-q16",
        "type": "multiple-choice",
        "question": "Awoowe Nuur asks: \"Saddex baradho ayaan rabaa.\" Give the right number.",
        "questionFr": "Awoowe Nuur demande : « Saddex baradho ayaan rabaa. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three potatoes for Awoowe.",
        "explainFr": "Trois pommes de terre pour Awoowe.",
        "act": {
          "scene": "obi",
          "line": "Saddex baradho ayaan rabaa.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "so-k2b6-q17",
        "type": "multiple-choice",
        "question": "Awoowe asks \"Imisa baradho ayaad haysaa?\" What does he want to know?",
        "questionFr": "Awoowe demande « Imisa baradho ayaad haysaa ? » Que veut-il savoir ?",
        "correctAnswer": "How many potatoes you have",
        "options": [
          "How many potatoes you have",
          "Where the potatoes are",
          "Who cooked the potatoes",
          "If the potatoes are good"
        ],
        "correctAnswerFr": "Combien de pommes de terre tu as",
        "optionsFr": [
          "Combien de pommes de terre tu as",
          "Où sont les pommes de terre",
          "Qui a cuit les pommes de terre",
          "Si les pommes de terre sont bonnes"
        ],
        "explain": "\"Imisa\" = how many, \"ayaad haysaa\" = you have.",
        "explainFr": "« Imisa » = combien, « ayaad haysaa » = tu as."
      },
      {
        "id": "so-k2b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Somali?",
        "questionFr": "Comment dit-on « Trois » en somali ?",
        "correctAnswer": "Saddex",
        "options": [
          "Laba",
          "Imisa?",
          "Hal",
          "Saddex"
        ],
        "explain": "\"Saddex\" = Three.",
        "explainFr": "« Saddex » = Trois."
      },
      {
        "id": "so-k2b6-q19",
        "type": "multiple-choice",
        "question": "\"Waayo baad u timid?\" The best answer:",
        "questionFr": "« Waayo baad u timid ? » La meilleure réponse :",
        "correctAnswer": "Maxaa yeelay waan ku jeclahay",
        "options": [
          "Maxaa yeelay waan ku jeclahay",
          "Imisa",
          "Yaa",
          "Waa maxay kan"
        ],
        "explain": "\"Waayo baad u timid?\" = why did you come? \"Because I love you\" (waan ku jeclahay).",
        "explainFr": "« Waayo baad u timid ? » = pourquoi es-tu venu ? « Parce que je t'aime » (waan ku jeclahay)."
      },
      {
        "id": "so-k2b6-q20",
        "type": "type-answer",
        "question": "Type \"Who?\" in Somali",
        "questionFr": "Écris « Qui ? » en somali",
        "correctAnswer": "Yaa",
        "explain": "\"Yaa?\" = Who?",
        "explainFr": "« Yaa? » = Qui ?"
      }
    ]
  },
  {
    "id": "so-k2b-7",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The questions test",
    "titleFr": "L'épreuve des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2b7-q1",
        "type": "multiple-choice",
        "question": "The questions test. Awoowe points at the market road: \"Suuqu xaggee buu yaal?\" Where is it?",
        "questionFr": "L'épreuve des questions. Awoowe montre la route du marché : « Suuqu xaggee buu yaal ? » Où est-il ?",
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
          "line": "Suuqu xaggee buu yaal?"
        }
      },
      {
        "id": "so-k2b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Saddex\" mean?",
        "questionFr": "Que veut dire « Saddex » ?",
        "correctAnswer": "Three",
        "options": [
          "Five",
          "Two",
          "Three",
          "Four"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Cinq",
          "Deux",
          "Trois",
          "Quatre"
        ],
        "explain": "\"Saddex\" = Three.",
        "explainFr": "« Saddex » = Trois."
      },
      {
        "id": "so-k2b7-m2",
        "type": "multiple-choice",
        "question": "What does \"Waa maxay kan?\" mean?",
        "questionFr": "Que veut dire « Waa maxay kan? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "Who?",
          "What is this?",
          "It is true, that is right",
          "This"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "C'est vrai",
          "Ceci"
        ],
        "explain": "\"Kan\" = this (thing), \"waa maxay\" = it is what.",
        "explainFr": "« Kan » = ceci, « waa maxay » = c'est quoi."
      },
      {
        "id": "so-k2b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Waa run\" mean?",
        "questionFr": "Que veut dire « Waa run » ?",
        "correctAnswer": "It is true, that is right",
        "options": [
          "Who is it?",
          "It is true, that is right",
          "What?",
          "This"
        ],
        "correctAnswerFr": "C'est vrai",
        "optionsFr": [
          "Qui est-ce ?",
          "C'est vrai",
          "Quoi ?",
          "Ceci"
        ],
        "explain": "\"Waa run\" = It is true, that is right.",
        "explainFr": "« Waa run » = C'est vrai."
      },
      {
        "id": "so-k2b7-m4",
        "type": "type-answer",
        "question": "Type \"How many?\" in Somali",
        "questionFr": "Écris « Combien ? » en somali",
        "correctAnswer": "Imisa",
        "explain": "\"Imisa?\" = How many?",
        "explainFr": "« Imisa? » = Combien ?"
      },
      {
        "id": "so-k2b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Roob baa imanaya\" mean?",
        "questionFr": "Que veut dire « Roob baa imanaya » ?",
        "correctAnswer": "Rain is coming",
        "options": [
          "Rain is coming",
          "Why?",
          "Because",
          "I am hungry"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "La pluie arrive",
          "Pourquoi ?",
          "Parce que",
          "J'ai faim"
        ],
        "explain": "\"Roob baa imanaya\" = Rain is coming.",
        "explainFr": "« Roob baa imanaya » = La pluie arrive."
      },
      {
        "id": "so-k2b7-m6",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Somali",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en somali",
        "correctAnswer": "Waa maxay kan",
        "explain": "\"Kan\" = this (thing), \"waa maxay\" = it is what.",
        "explainFr": "« Kan » = ceci, « waa maxay » = c'est quoi."
      },
      {
        "id": "so-k2b7-m7",
        "type": "type-answer",
        "question": "Type \"Where?\" in Somali",
        "questionFr": "Écris « Où ? » en somali",
        "correctAnswer": "Xaggee",
        "explain": "\"Xaggee?\" = Where?",
        "explainFr": "« Xaggee? » = Où ?"
      },
      {
        "id": "so-k2b7-m8",
        "type": "multiple-choice",
        "question": "What does \"Laba\" mean?",
        "questionFr": "Que veut dire « Laba » ?",
        "correctAnswer": "Two",
        "options": [
          "Five",
          "One (with things)",
          "Two",
          "Three"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Cinq",
          "Un (avec les choses)",
          "Deux",
          "Trois"
        ],
        "explain": "\"Laba baradho\" = two potatoes: the number comes BEFORE the thing.",
        "explainFr": "« Laba baradho » = deux pommes de terre : le nombre vient AVANT la chose."
      },
      {
        "id": "so-k2b7-m9",
        "type": "multiple-choice",
        "question": "Cabdi: \"Waayo baad u ooynaysaa?\" What does he ask?",
        "questionFr": "Cabdi : « Waayo baad u ooynaysaa ? » Que demande-t-il ?",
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
        "id": "so-k2b7-m10",
        "type": "type-answer",
        "question": "Type \"When?\" in Somali",
        "questionFr": "Écris « Quand ? » en somali",
        "correctAnswer": "Goorma",
        "explain": "\"Goorma?\" = When?",
        "explainFr": "« Goorma? » = Quand ?"
      },
      {
        "id": "so-k2b7-m11",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
          "line": "Toos u soco!"
        }
      },
      {
        "id": "so-k2b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Somali?",
        "questionFr": "Comment dit-on « Deux » en somali ?",
        "correctAnswer": "Laba",
        "options": [
          "Afar",
          "Laba",
          "Imisa?",
          "Saddex"
        ],
        "explain": "\"Laba baradho\" = two potatoes: the number comes BEFORE the thing.",
        "explainFr": "« Laba baradho » = deux pommes de terre : le nombre vient AVANT la chose."
      },
      {
        "id": "so-k2b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Somali?",
        "questionFr": "Comment dit-on « Où ? » en somali ?",
        "correctAnswer": "Xaggee?",
        "options": [
          "Dhow",
          "Xaggee?",
          "Xaggee buu yaal?",
          "Fog"
        ],
        "explain": "\"Xaggee?\" = Where?",
        "explainFr": "« Xaggee? » = Où ?"
      },
      {
        "id": "so-k2b7-m14",
        "type": "multiple-choice",
        "question": "What does \"Kan\" mean?",
        "questionFr": "Que veut dire « Kan » ?",
        "correctAnswer": "This",
        "options": [
          "It is true, that is right",
          "This",
          "What?",
          "Who is it?"
        ],
        "correctAnswerFr": "Ceci",
        "optionsFr": [
          "C'est vrai",
          "Ceci",
          "Quoi ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Kan\" = This.",
        "explainFr": "« Kan » = Ceci."
      },
      {
        "id": "so-k2b7-m15",
        "type": "type-answer",
        "question": "Type \"Because\" in Somali",
        "questionFr": "Écris « Parce que » en somali",
        "correctAnswer": "Maxaa yeelay",
        "explain": "\"Maxaa yeelay\" = what made it: because.",
        "explainFr": "« Maxaa yeelay » = ce qui l'a fait : parce que."
      },
      {
        "id": "so-k2b7-m16",
        "type": "multiple-choice",
        "question": "Awoowe Nuur asks: \"Saddex baradho ayaan rabaa.\" Give the right number.",
        "questionFr": "Awoowe Nuur demande : « Saddex baradho ayaan rabaa. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three potatoes for Awoowe.",
        "explainFr": "Trois pommes de terre pour Awoowe.",
        "act": {
          "scene": "obi",
          "line": "Saddex baradho ayaan rabaa.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "so-k2b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Near, close by\" in Somali?",
        "questionFr": "Comment dit-on « Tout près » en somali ?",
        "correctAnswer": "Dhow",
        "options": [
          "Dhow",
          "Guriga ayaan u socdaa",
          "Xaggee?",
          "Fog"
        ],
        "explain": "\"Dhow\" = Near, close by.",
        "explainFr": "« Dhow » = Tout près."
      },
      {
        "id": "so-k2b7-m18",
        "type": "multiple-choice",
        "question": "What does \"Xaggee baad u socotaa?\" mean?",
        "questionFr": "Que veut dire « Xaggee baad u socotaa? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Near, close by",
          "Where is it?",
          "Where?",
          "Where are you going?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Tout près",
          "Où est-ce ?",
          "Où ?",
          "Où vas-tu ?"
        ],
        "explain": "\"Socotaa\" = you are walking, going.",
        "explainFr": "« Socotaa » = tu marches, tu vas."
      },
      {
        "id": "so-k2b7-q20",
        "type": "multiple-choice",
        "question": "Awoowe nods: \"Su'aal waad taqaannaa!\" What does he say?",
        "questionFr": "Awoowe hoche la tête : « Su'aal waad taqaannaa ! » Que dit-il ?",
        "correctAnswer": "You know how to ask!",
        "options": [
          "You know how to ask!",
          "You are lost!",
          "Go home!",
          "Bring the potatoes!"
        ],
        "correctAnswerFr": "Tu sais poser des questions !",
        "optionsFr": [
          "Tu sais poser des questions !",
          "Tu es perdu !",
          "Rentre !",
          "Apporte les pommes de terre !"
        ],
        "explain": "\"Su'aal\" = a question, \"waad taqaannaa\" = you know.",
        "explainFr": "« Su'aal » = une question, « waad taqaannaa » = tu sais.",
        "talk": {
          "who": "elder",
          "line": "Su'aal waad taqaannaa!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "so-k2c-1",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Maahmaah: what proverbs are",
    "titleFr": "Maahmaah : ce que sont les proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2c1-q1",
        "type": "multiple-choice",
        "question": "Awoowe says \"Dhegayso maahmaahdan.\" What is he going to do?",
        "questionFr": "Awoowe dit « Dhegayso maahmaahdan. » Que va-t-il faire ?",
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
          "line": "Dhegayso maahmaahdan."
        }
      },
      {
        "id": "so-k2c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Maahmaah\" mean?",
        "questionFr": "Que veut dire « Maahmaah » ?",
        "correctAnswer": "A proverb, saying",
        "options": [
          "Wisdom",
          "A proverb, saying",
          "Listen",
          "Wise words"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Sagesse",
          "Un proverbe",
          "Écoute",
          "Paroles sages"
        ],
        "explain": "\"Maahmaah\" = a proverb; \"sheeko\" = a story.",
        "explainFr": "« Maahmaah » = un proverbe ; « sheeko » = une histoire."
      },
      {
        "id": "so-k2c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Xikmad\" mean?",
        "questionFr": "Que veut dire « Xikmad » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "An elder, the elders",
          "A proverb, saying",
          "Wise words",
          "Wisdom"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Un ancien, les anciens",
          "Un proverbe",
          "Paroles sages",
          "Sagesse"
        ],
        "explain": "\"Xikmad\" = Wisdom.",
        "explainFr": "« Xikmad » = Sagesse."
      },
      {
        "id": "so-k2c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Awoowayaasha\" mean?",
        "questionFr": "Que veut dire « Awoowayaasha » ?",
        "correctAnswer": "The forefathers",
        "options": [
          "Wisdom",
          "A proverb, saying",
          "The forefathers",
          "Listen"
        ],
        "correctAnswerFr": "Les ancêtres",
        "optionsFr": [
          "Sagesse",
          "Un proverbe",
          "Les ancêtres",
          "Écoute"
        ],
        "explain": "\"Awoowe\" = grandfather; \"awoowayaasha\" = the grandfathers, the forefathers.",
        "explainFr": "« Awoowe » = grand-père ; « awoowayaasha » = les aïeux, les ancêtres."
      },
      {
        "id": "so-k2c1-q5",
        "type": "multiple-choice",
        "question": "Awoowe: \"Maahmaahyadu waa murtidii awoowayaasha.\" What does he mean?",
        "questionFr": "Awoowe : « Maahmaahyadu waa murtidii awoowayaasha. » Que veut-il dire ?",
        "correctAnswer": "Proverbs come from the forefathers",
        "options": [
          "Proverbs come from the forefathers",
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
        ],
        "explain": "\"Waa murtidii awoowayaasha\" = they are the wise words of the forefathers.",
        "explainFr": "« Waa murtidii awoowayaasha » = ce sont les paroles sages des ancêtres."
      },
      {
        "id": "so-k2c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Dhegayso\" mean?",
        "questionFr": "Que veut dire « Dhegayso » ?",
        "correctAnswer": "Listen",
        "options": [
          "An elder, the elders",
          "A proverb, saying",
          "Listen",
          "Wise words"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Un ancien, les anciens",
          "Un proverbe",
          "Écoute",
          "Paroles sages"
        ],
        "explain": "\"Dhegayso\" = Listen.",
        "explainFr": "« Dhegayso » = Écoute."
      },
      {
        "id": "so-k2c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Waayeel\" mean?",
        "questionFr": "Que veut dire « Waayeel » ?",
        "correctAnswer": "An elder, the elders",
        "options": [
          "Wisdom",
          "Listen",
          "An elder, the elders",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Un ancien, les anciens",
        "optionsFr": [
          "Sagesse",
          "Écoute",
          "Un ancien, les anciens",
          "Un proverbe"
        ],
        "explain": "\"Waayeel\" = An elder, the elders.",
        "explainFr": "« Waayeel » = Un ancien, les anciens."
      },
      {
        "id": "so-k2c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Murti\" mean?",
        "questionFr": "Que veut dire « Murti » ?",
        "correctAnswer": "Wise words",
        "options": [
          "Wisdom",
          "Wise words",
          "The forefathers",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Paroles sages",
        "optionsFr": [
          "Sagesse",
          "Paroles sages",
          "Les ancêtres",
          "Un proverbe"
        ],
        "explain": "\"Murti\" = Wise words.",
        "explainFr": "« Murti » = Paroles sages."
      },
      {
        "id": "so-k2c1-q9",
        "type": "multiple-choice",
        "question": "Who usually speaks in proverbs when people meet under the tree?",
        "questionFr": "Qui parle souvent en proverbes quand on se réunit sous l'arbre ?",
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
        "explain": "The waayeel (elders) use maahmaah to give advice without pointing at anyone. A proverb says: \"Kor waayeel waa wada indho\", an elder is all eyes.",
        "explainFr": "Les waayeel (anciens) utilisent les maahmaah pour conseiller sans viser personne. Un proverbe dit : « Kor waayeel waa wada indho », un ancien n'est qu'yeux."
      },
      {
        "id": "so-k2c1-q10",
        "type": "type-answer",
        "question": "Type \"The forefathers\" in Somali",
        "questionFr": "Écris « Les ancêtres » en somali",
        "correctAnswer": "Awoowayaasha",
        "explain": "\"Awoowe\" = grandfather; \"awoowayaasha\" = the grandfathers, the forefathers.",
        "explainFr": "« Awoowe » = grand-père ; « awoowayaasha » = les aïeux, les ancêtres."
      },
      {
        "id": "so-k2c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Somali?",
        "questionFr": "Comment dit-on « Sagesse » en somali ?",
        "correctAnswer": "Xikmad",
        "options": [
          "Awoowayaasha",
          "Maahmaah",
          "Waayeel",
          "Xikmad"
        ],
        "explain": "\"Xikmad\" = Wisdom.",
        "explainFr": "« Xikmad » = Sagesse."
      },
      {
        "id": "so-k2c1-q12",
        "type": "type-answer",
        "question": "Type \"A proverb, saying\" in Somali",
        "questionFr": "Écris « Un proverbe » en somali",
        "correctAnswer": "Maahmaah",
        "explain": "\"Maahmaah\" = a proverb; \"sheeko\" = a story.",
        "explainFr": "« Maahmaah » = un proverbe ; « sheeko » = une histoire."
      },
      {
        "id": "so-k2c1-q13",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadhiiso, dhegayso maahmaahda.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadhiiso, dhegayso maahmaahda. »",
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
        "explain": "\"Fadhiiso, dhegayso\" = sit and listen.",
        "explainFr": "« Fadhiiso, dhegayso » = assieds-toi et écoute.",
        "act": {
          "scene": "obi",
          "line": "Fadhiiso, dhegayso maahmaahda.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Wise words\" in Somali?",
        "questionFr": "Comment dit-on « Paroles sages » en somali ?",
        "correctAnswer": "Murti",
        "options": [
          "Murti",
          "Xikmad",
          "Dhegayso",
          "Waayeel"
        ],
        "explain": "\"Murti\" = Wise words.",
        "explainFr": "« Murti » = Paroles sages."
      },
      {
        "id": "so-k2c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Somali?",
        "questionFr": "Comment dit-on « Écoute » en somali ?",
        "correctAnswer": "Dhegayso",
        "options": [
          "Maahmaah",
          "Awoowayaasha",
          "Murti",
          "Dhegayso"
        ],
        "explain": "\"Dhegayso\" = Listen.",
        "explainFr": "« Dhegayso » = Écoute."
      },
      {
        "id": "so-k2c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"The forefathers\" in Somali?",
        "questionFr": "Comment dit-on « Les ancêtres » en somali ?",
        "correctAnswer": "Awoowayaasha",
        "options": [
          "Xikmad",
          "Dhegayso",
          "Maahmaah",
          "Awoowayaasha"
        ],
        "explain": "\"Awoowe\" = grandfather; \"awoowayaasha\" = the grandfathers, the forefathers.",
        "explainFr": "« Awoowe » = grand-père ; « awoowayaasha » = les aïeux, les ancêtres."
      },
      {
        "id": "so-k2c1-q17",
        "type": "multiple-choice",
        "question": "Which word means \"wisdom\"?",
        "questionFr": "Quel mot veut dire « sagesse » ?",
        "correctAnswer": "Xikmad",
        "options": [
          "Xikmad",
          "Biyo",
          "Durbaan",
          "Aqal"
        ]
      },
      {
        "id": "so-k2c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"An elder, the elders\" in Somali?",
        "questionFr": "Comment dit-on « Un ancien, les anciens » en somali ?",
        "correctAnswer": "Waayeel",
        "options": [
          "Maahmaah",
          "Awoowayaasha",
          "Dhegayso",
          "Waayeel"
        ],
        "explain": "\"Waayeel\" = An elder, the elders.",
        "explainFr": "« Waayeel » = Un ancien, les anciens."
      },
      {
        "id": "so-k2c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"A proverb, saying\" in Somali?",
        "questionFr": "Comment dit-on « Un proverbe » en somali ?",
        "correctAnswer": "Maahmaah",
        "options": [
          "Awoowayaasha",
          "Maahmaah",
          "Xikmad",
          "Murti"
        ],
        "explain": "\"Maahmaah\" = a proverb; \"sheeko\" = a story.",
        "explainFr": "« Maahmaah » = un proverbe ; « sheeko » = une histoire."
      },
      {
        "id": "so-k2c1-q20",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Somali",
        "questionFr": "Écris « Sagesse » en somali",
        "correctAnswer": "Xikmad",
        "explain": "\"Xikmad\" = Wisdom.",
        "explainFr": "« Xikmad » = Sagesse."
      }
    ]
  },
  {
    "id": "so-k2c-2",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Far keliya fool ma dhaqdo: together we are strong",
    "titleFr": "Far keliya fool ma dhaqdo : ensemble nous sommes forts",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2c2-q1",
        "type": "multiple-choice",
        "question": "Awoowe: \"Far keliya fool ma dhaqdo.\" What does it say?",
        "questionFr": "Awoowe : « Far keliya fool ma dhaqdo. » Que dit-il ?",
        "correctAnswer": "One finger cannot wash a face",
        "options": [
          "One finger cannot wash a face",
          "Wash your hands",
          "Fingers are strong",
          "Wash your face"
        ],
        "correctAnswerFr": "Un seul doigt ne lave pas un visage",
        "optionsFr": [
          "Un seul doigt ne lave pas un visage",
          "Lave-toi les mains",
          "Les doigts sont forts",
          "Lave-toi le visage"
        ],
        "talk": {
          "who": "elder",
          "line": "Far keliya fool ma dhaqdo."
        }
      },
      {
        "id": "so-k2c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Far\" mean?",
        "questionFr": "Que veut dire « Far » ?",
        "correctAnswer": "Finger",
        "options": [
          "Help",
          "Work",
          "Face",
          "Finger"
        ],
        "correctAnswerFr": "Doigt",
        "optionsFr": [
          "Aide",
          "Travail",
          "Visage",
          "Doigt"
        ],
        "explain": "\"Far\" = Finger.",
        "explainFr": "« Far » = Doigt."
      },
      {
        "id": "so-k2c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Fool\" mean?",
        "questionFr": "Que veut dire « Fool » ?",
        "correctAnswer": "Face",
        "options": [
          "Together",
          "Face",
          "Work",
          "Help"
        ],
        "correctAnswerFr": "Visage",
        "optionsFr": [
          "Ensemble",
          "Visage",
          "Travail",
          "Aide"
        ],
        "explain": "\"Fool\" = Face.",
        "explainFr": "« Fool » = Visage."
      },
      {
        "id": "so-k2c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Far keliya fool ma dhaqdo\" mean?",
        "questionFr": "Que veut dire « Far keliya fool ma dhaqdo » ?",
        "correctAnswer": "One finger cannot wash a face",
        "options": [
          "One finger cannot wash a face",
          "Work",
          "Finger",
          "Face"
        ],
        "correctAnswerFr": "Un seul doigt ne lave pas un visage",
        "optionsFr": [
          "Un seul doigt ne lave pas un visage",
          "Travail",
          "Doigt",
          "Visage"
        ],
        "explain": "\"Far\" = finger, \"keliya\" = alone, \"fool\" = face, \"ma dhaqdo\" = does not wash.",
        "explainFr": "« Far » = doigt, « keliya » = seul, « fool » = visage, « ma dhaqdo » = ne lave pas."
      },
      {
        "id": "so-k2c2-q5",
        "type": "multiple-choice",
        "question": "What does the proverb teach?",
        "questionFr": "Que nous apprend ce proverbe ?",
        "correctAnswer": "Together we are strong",
        "options": [
          "Together we are strong",
          "Stay alone",
          "Fingers are strong",
          "Never help others"
        ],
        "correctAnswerFr": "Ensemble nous sommes forts",
        "optionsFr": [
          "Ensemble nous sommes forts",
          "Reste seul",
          "Les doigts sont forts",
          "N'aide jamais les autres"
        ],
        "explain": "One finger alone cannot wash a face: we need each other. \"Wadajir\" = together.",
        "explainFr": "Un doigt seul ne lave pas un visage : nous avons besoin les uns des autres. « Wadajir » = ensemble."
      },
      {
        "id": "so-k2c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Wadajir\" mean?",
        "questionFr": "Que veut dire « Wadajir » ?",
        "correctAnswer": "Together",
        "options": [
          "Finger",
          "Together",
          "Face",
          "Help"
        ],
        "correctAnswerFr": "Ensemble",
        "optionsFr": [
          "Doigt",
          "Ensemble",
          "Visage",
          "Aide"
        ],
        "explain": "\"Wadajir\" = Together.",
        "explainFr": "« Wadajir » = Ensemble."
      },
      {
        "id": "so-k2c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Caawi\" mean?",
        "questionFr": "Que veut dire « Caawi » ?",
        "correctAnswer": "Help",
        "options": [
          "Face",
          "Work",
          "Help",
          "Together"
        ],
        "correctAnswerFr": "Aide",
        "optionsFr": [
          "Visage",
          "Travail",
          "Aide",
          "Ensemble"
        ],
        "explain": "\"Caawi\" = Help.",
        "explainFr": "« Caawi » = Aide."
      },
      {
        "id": "so-k2c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Shaqo\" mean?",
        "questionFr": "Que veut dire « Shaqo » ?",
        "correctAnswer": "Work",
        "options": [
          "Help",
          "Together",
          "Work",
          "One finger cannot wash a face"
        ],
        "correctAnswerFr": "Travail",
        "optionsFr": [
          "Aide",
          "Ensemble",
          "Travail",
          "Un seul doigt ne lave pas un visage"
        ],
        "explain": "\"Shaqo\" = Work.",
        "explainFr": "« Shaqo » = Travail."
      },
      {
        "id": "so-k2c2-q9",
        "type": "multiple-choice",
        "question": "The whole street helps to fix Awoowe's roof. Which proverb fits?",
        "questionFr": "Toute la rue aide à réparer le toit d'Awoowe. Quel proverbe convient ?",
        "correctAnswer": "Far keliya fool ma dhaqdo",
        "options": [
          "Far keliya fool ma dhaqdo",
          "Roob baa imanaya",
          "Waan gaajaysanahay",
          "Dhib ma leh"
        ]
      },
      {
        "id": "so-k2c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"One finger cannot wash a face\" in Somali?",
        "questionFr": "Comment dit-on « Un seul doigt ne lave pas un visage » en somali ?",
        "correctAnswer": "Far keliya fool ma dhaqdo",
        "options": [
          "Far",
          "Shaqo",
          "Far keliya fool ma dhaqdo",
          "Wadajir"
        ],
        "explain": "\"Far\" = finger, \"keliya\" = alone, \"fool\" = face, \"ma dhaqdo\" = does not wash.",
        "explainFr": "« Far » = doigt, « keliya » = seul, « fool » = visage, « ma dhaqdo » = ne lave pas."
      },
      {
        "id": "so-k2c2-q11",
        "type": "type-answer",
        "question": "Type \"Face\" in Somali",
        "questionFr": "Écris « Visage » en somali",
        "correctAnswer": "Fool",
        "explain": "\"Fool\" = Face.",
        "explainFr": "« Fool » = Visage."
      },
      {
        "id": "so-k2c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Face\" in Somali?",
        "questionFr": "Comment dit-on « Visage » en somali ?",
        "correctAnswer": "Fool",
        "options": [
          "Wadajir",
          "Fool",
          "Caawi",
          "Shaqo"
        ],
        "explain": "\"Fool\" = Face.",
        "explainFr": "« Fool » = Visage."
      },
      {
        "id": "so-k2c2-q13",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Kaalay, aan wadajir u shaqayno.\"",
        "questionFr": "Fais ce que dit Hodan : « Kaalay, aan wadajir u shaqayno. »",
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
        "explain": "\"Aan wadajir u shaqayno\" = let us work together.",
        "explainFr": "« Aan wadajir u shaqayno » = travaillons ensemble.",
        "act": {
          "scene": "obi",
          "line": "Kaalay, aan wadajir u shaqayno.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Somali?",
        "questionFr": "Comment dit-on « Ensemble » en somali ?",
        "correctAnswer": "Wadajir",
        "options": [
          "Far",
          "Wadajir",
          "Caawi",
          "Shaqo"
        ],
        "explain": "\"Wadajir\" = Together.",
        "explainFr": "« Wadajir » = Ensemble."
      },
      {
        "id": "so-k2c2-q15",
        "type": "type-answer",
        "question": "Type \"Together\" in Somali",
        "questionFr": "Écris « Ensemble » en somali",
        "correctAnswer": "Wadajir",
        "explain": "\"Wadajir\" = Together.",
        "explainFr": "« Wadajir » = Ensemble."
      },
      {
        "id": "so-k2c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Help\" in Somali?",
        "questionFr": "Comment dit-on « Aide » en somali ?",
        "correctAnswer": "Caawi",
        "options": [
          "Fool",
          "Caawi",
          "Far keliya fool ma dhaqdo",
          "Shaqo"
        ],
        "explain": "\"Caawi\" = Help.",
        "explainFr": "« Caawi » = Aide."
      },
      {
        "id": "so-k2c2-q17",
        "type": "multiple-choice",
        "question": "Which word means \"together\"?",
        "questionFr": "Quel mot veut dire « ensemble » ?",
        "correctAnswer": "Wadajir",
        "options": [
          "Wadajir",
          "Far",
          "Fool",
          "Fog"
        ]
      },
      {
        "id": "so-k2c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Finger\" in Somali?",
        "questionFr": "Comment dit-on « Doigt » en somali ?",
        "correctAnswer": "Far",
        "options": [
          "Shaqo",
          "Wadajir",
          "Far keliya fool ma dhaqdo",
          "Far"
        ],
        "explain": "\"Far\" = Finger.",
        "explainFr": "« Far » = Doigt."
      },
      {
        "id": "so-k2c2-q19",
        "type": "type-answer",
        "question": "Type \"Finger\" in Somali",
        "questionFr": "Écris « Doigt » en somali",
        "correctAnswer": "Far",
        "explain": "\"Far\" = Finger.",
        "explainFr": "« Far » = Doigt."
      },
      {
        "id": "so-k2c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Work\" in Somali?",
        "questionFr": "Comment dit-on « Travail » en somali ?",
        "correctAnswer": "Shaqo",
        "options": [
          "Shaqo",
          "Fool",
          "Wadajir",
          "Caawi"
        ],
        "explain": "\"Shaqo\" = Work.",
        "explainFr": "« Shaqo » = Travail."
      }
    ]
  },
  {
    "id": "so-k2c-3",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Nimaan dhul marin dhaayo la': go out and see",
    "titleFr": "Nimaan dhul marin dhaayo la' : sors et regarde",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2c3-q1",
        "type": "multiple-choice",
        "question": "Awoowe: \"Nimaan dhul marin dhaayo la'.\" What does it say?",
        "questionFr": "Awoowe : « Nimaan dhul marin dhaayo la'. » Que dit-il ?",
        "correctAnswer": "Who has not travelled has no eyes",
        "options": [
          "Who has not travelled has no eyes",
          "Roads are long",
          "Never leave home",
          "Close your eyes"
        ],
        "correctAnswerFr": "Qui n'a pas voyagé n'a pas d'yeux",
        "optionsFr": [
          "Qui n'a pas voyagé n'a pas d'yeux",
          "Les routes sont longues",
          "Ne quitte jamais la maison",
          "Ferme les yeux"
        ],
        "talk": {
          "who": "elder",
          "line": "Nimaan dhul marin dhaayo la'."
        }
      },
      {
        "id": "so-k2c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Dhul\" mean?",
        "questionFr": "Que veut dire « Dhul » ?",
        "correctAnswer": "Land, ground",
        "options": [
          "Road, way",
          "Land, ground",
          "Who has not travelled has no eyes",
          "Travel, a journey"
        ],
        "correctAnswerFr": "Terre, pays",
        "optionsFr": [
          "Route, chemin",
          "Terre, pays",
          "Qui n'a pas voyagé n'a pas d'yeux",
          "Voyage"
        ],
        "explain": "\"Dhul\" = Land, ground.",
        "explainFr": "« Dhul » = Terre, pays."
      },
      {
        "id": "so-k2c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Dhaayo\" mean?",
        "questionFr": "Que veut dire « Dhaayo » ?",
        "correctAnswer": "Eyes",
        "options": [
          "Who has not travelled has no eyes",
          "Travel, a journey",
          "Eyes",
          "Ask"
        ],
        "correctAnswerFr": "Yeux",
        "optionsFr": [
          "Qui n'a pas voyagé n'a pas d'yeux",
          "Voyage",
          "Yeux",
          "Demande"
        ],
        "explain": "\"Dhaayo\" = eyes, a word of poems and proverbs; everyday \"indho\".",
        "explainFr": "« Dhaayo » = yeux, un mot des poèmes et des proverbes ; au quotidien « indho »."
      },
      {
        "id": "so-k2c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Socdaal\" mean?",
        "questionFr": "Que veut dire « Socdaal » ?",
        "correctAnswer": "Travel, a journey",
        "options": [
          "Land, ground",
          "Road, way",
          "Travel, a journey",
          "Eyes"
        ],
        "correctAnswerFr": "Voyage",
        "optionsFr": [
          "Terre, pays",
          "Route, chemin",
          "Voyage",
          "Yeux"
        ],
        "explain": "\"Socdaal\" = Travel, a journey.",
        "explainFr": "« Socdaal » = Voyage."
      },
      {
        "id": "so-k2c3-q5",
        "type": "multiple-choice",
        "question": "What does the proverb teach?",
        "questionFr": "Que nous apprend ce proverbe ?",
        "correctAnswer": "Go out, see and learn",
        "options": [
          "Go out, see and learn",
          "Stay at home",
          "Walk fast",
          "Only elders travel"
        ],
        "correctAnswerFr": "Sors, regarde et apprends",
        "optionsFr": [
          "Sors, regarde et apprends",
          "Reste à la maison",
          "Marche vite",
          "Seuls les anciens voyagent"
        ],
        "explain": "Who has never travelled the land has not really seen: going out, asking and looking makes you wise.",
        "explainFr": "Qui n'a jamais parcouru le pays n'a pas vraiment vu : sortir, demander et regarder rend sage."
      },
      {
        "id": "so-k2c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Weydii\" mean?",
        "questionFr": "Que veut dire « Weydii » ?",
        "correctAnswer": "Ask",
        "options": [
          "Ask",
          "Eyes",
          "Travel, a journey",
          "Land, ground"
        ],
        "correctAnswerFr": "Demande",
        "optionsFr": [
          "Demande",
          "Yeux",
          "Voyage",
          "Terre, pays"
        ],
        "explain": "\"Weydii\" = Ask.",
        "explainFr": "« Weydii » = Demande."
      },
      {
        "id": "so-k2c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Jid\" mean?",
        "questionFr": "Que veut dire « Jid » ?",
        "correctAnswer": "Road, way",
        "options": [
          "Who has not travelled has no eyes",
          "Eyes",
          "Road, way",
          "Travel, a journey"
        ],
        "correctAnswerFr": "Route, chemin",
        "optionsFr": [
          "Qui n'a pas voyagé n'a pas d'yeux",
          "Yeux",
          "Route, chemin",
          "Voyage"
        ],
        "explain": "\"Jid\" = Road, way.",
        "explainFr": "« Jid » = Route, chemin."
      },
      {
        "id": "so-k2c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Nimaan dhul marin dhaayo la'\" mean?",
        "questionFr": "Que veut dire « Nimaan dhul marin dhaayo la' » ?",
        "correctAnswer": "Who has not travelled has no eyes",
        "options": [
          "Eyes",
          "Travel, a journey",
          "Road, way",
          "Who has not travelled has no eyes"
        ],
        "correctAnswerFr": "Qui n'a pas voyagé n'a pas d'yeux",
        "optionsFr": [
          "Yeux",
          "Voyage",
          "Route, chemin",
          "Qui n'a pas voyagé n'a pas d'yeux"
        ],
        "explain": "\"Nimaan\" = a man who does not, \"dhul marin\" = travel the land, \"dhaayo la'\" = without eyes.",
        "explainFr": "« Nimaan » = l'homme qui ne ... pas, « dhul marin » = parcourir le pays, « dhaayo la' » = sans yeux."
      },
      {
        "id": "so-k2c3-q9",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Jidka waad weydiisay\" = you asked the way: good! Go straight.",
        "explainFr": "« Jidka waad weydiisay » = tu as demandé le chemin : bien ! Va tout droit.",
        "place": {
          "kind": "road",
          "line": "Jidka waad weydiisay? Waa fiican! Toos u soco."
        }
      },
      {
        "id": "so-k2c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Ask\" in Somali?",
        "questionFr": "Comment dit-on « Demande » en somali ?",
        "correctAnswer": "Weydii",
        "options": [
          "Weydii",
          "Nimaan dhul marin dhaayo la'",
          "Dhaayo",
          "Dhul"
        ],
        "explain": "\"Weydii\" = Ask.",
        "explainFr": "« Weydii » = Demande."
      },
      {
        "id": "so-k2c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Who has not travelled has no eyes\" in Somali?",
        "questionFr": "Comment dit-on « Qui n'a pas voyagé n'a pas d'yeux » en somali ?",
        "correctAnswer": "Nimaan dhul marin dhaayo la'",
        "options": [
          "Jid",
          "Nimaan dhul marin dhaayo la'",
          "Weydii",
          "Dhul"
        ],
        "explain": "\"Nimaan\" = a man who does not, \"dhul marin\" = travel the land, \"dhaayo la'\" = without eyes.",
        "explainFr": "« Nimaan » = l'homme qui ne ... pas, « dhul marin » = parcourir le pays, « dhaayo la' » = sans yeux."
      },
      {
        "id": "so-k2c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Travel, a journey\" in Somali?",
        "questionFr": "Comment dit-on « Voyage » en somali ?",
        "correctAnswer": "Socdaal",
        "options": [
          "Dhul",
          "Weydii",
          "Dhaayo",
          "Socdaal"
        ],
        "explain": "\"Socdaal\" = Travel, a journey.",
        "explainFr": "« Socdaal » = Voyage."
      },
      {
        "id": "so-k2c3-q13",
        "type": "multiple-choice",
        "question": "Cabdi comes back from a long journey and knows many new things. Which proverb fits?",
        "questionFr": "Cabdi revient d'un long voyage et sait beaucoup de choses nouvelles. Quel proverbe convient ?",
        "correctAnswer": "Nimaan dhul marin dhaayo la'",
        "options": [
          "Nimaan dhul marin dhaayo la'",
          "Far keliya fool ma dhaqdo",
          "Roob baa imanaya",
          "Dhib ma leh"
        ]
      },
      {
        "id": "so-k2c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Eyes\" in Somali?",
        "questionFr": "Comment dit-on « Yeux » en somali ?",
        "correctAnswer": "Dhaayo",
        "options": [
          "Nimaan dhul marin dhaayo la'",
          "Weydii",
          "Dhaayo",
          "Socdaal"
        ],
        "explain": "\"Dhaayo\" = eyes, a word of poems and proverbs; everyday \"indho\".",
        "explainFr": "« Dhaayo » = yeux, un mot des poèmes et des proverbes ; au quotidien « indho »."
      },
      {
        "id": "so-k2c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Land, ground\" in Somali?",
        "questionFr": "Comment dit-on « Terre, pays » en somali ?",
        "correctAnswer": "Dhul",
        "options": [
          "Dhul",
          "Dhaayo",
          "Weydii",
          "Jid"
        ],
        "explain": "\"Dhul\" = Land, ground.",
        "explainFr": "« Dhul » = Terre, pays."
      },
      {
        "id": "so-k2c3-q16",
        "type": "type-answer",
        "question": "Type \"Land, ground\" in Somali",
        "questionFr": "Écris « Terre, pays » en somali",
        "correctAnswer": "Dhul",
        "explain": "\"Dhul\" = Land, ground.",
        "explainFr": "« Dhul » = Terre, pays."
      },
      {
        "id": "so-k2c3-q17",
        "type": "multiple-choice",
        "question": "Which word means \"road, way\"?",
        "questionFr": "Quel mot veut dire « route, chemin » ?",
        "correctAnswer": "Jid",
        "options": [
          "Jid",
          "Far",
          "Aqal",
          "Dhul"
        ]
      },
      {
        "id": "so-k2c3-q18",
        "type": "type-answer",
        "question": "Type \"Travel, a journey\" in Somali",
        "questionFr": "Écris « Voyage » en somali",
        "correctAnswer": "Socdaal",
        "explain": "\"Socdaal\" = Travel, a journey.",
        "explainFr": "« Socdaal » = Voyage."
      },
      {
        "id": "so-k2c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Somali?",
        "questionFr": "Comment dit-on « Route, chemin » en somali ?",
        "correctAnswer": "Jid",
        "options": [
          "Nimaan dhul marin dhaayo la'",
          "Dhaayo",
          "Dhul",
          "Jid"
        ],
        "explain": "\"Jid\" = Road, way.",
        "explainFr": "« Jid » = Route, chemin."
      },
      {
        "id": "so-k2c3-q20",
        "type": "type-answer",
        "question": "Type \"Eyes\" in Somali",
        "questionFr": "Écris « Yeux » en somali",
        "correctAnswer": "Dhaayo",
        "explain": "\"Dhaayo\" = eyes, a word of poems and proverbs; everyday \"indho\".",
        "explainFr": "« Dhaayo » = yeux, un mot des poèmes et des proverbes ; au quotidien « indho »."
      }
    ]
  },
  {
    "id": "so-k2c-4",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Qunyar socde: patience, and knowledge",
    "titleFr": "Qunyar socde : la patience, et le savoir",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2c4-q1",
        "type": "multiple-choice",
        "question": "Awoowe: \"Qunyar socde qodaxi ma mudo.\" What does it mean?",
        "questionFr": "Awoowe : « Qunyar socde qodaxi ma mudo. » Que veut-il dire ?",
        "correctAnswer": "Go slowly and carefully",
        "options": [
          "Go slowly and carefully",
          "Thorns are good",
          "Run in the bush",
          "Never walk"
        ],
        "correctAnswerFr": "Va doucement et prudemment",
        "optionsFr": [
          "Va doucement et prudemment",
          "Les épines sont bonnes",
          "Cours dans la brousse",
          "Ne marche jamais"
        ],
        "explain": "Whoever walks slowly is not pricked by thorns: take your time and you avoid trouble (samir = patience).",
        "explainFr": "Qui marche doucement n'est pas piqué par les épines : prends ton temps et tu évites les ennuis (samir = patience).",
        "talk": {
          "who": "elder",
          "line": "Qunyar socde qodaxi ma mudo."
        }
      },
      {
        "id": "so-k2c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Qunyar\" mean?",
        "questionFr": "Que veut dire « Qunyar » ?",
        "correctAnswer": "Slowly, gently",
        "options": [
          "Thorn",
          "Whoever walks slowly is not pricked by thorns",
          "Slowly, gently",
          "Light"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Épine",
          "Qui marche doucement n'est pas piqué par les épines",
          "Doucement",
          "Lumière"
        ],
        "explain": "\"Qunyar\" = Slowly, gently.",
        "explainFr": "« Qunyar » = Doucement."
      },
      {
        "id": "so-k2c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Qodax\" mean?",
        "questionFr": "Que veut dire « Qodax » ?",
        "correctAnswer": "Thorn",
        "options": [
          "Whoever walks slowly is not pricked by thorns",
          "Thorn",
          "No knowledge is no light",
          "Patience"
        ],
        "correctAnswerFr": "Épine",
        "optionsFr": [
          "Qui marche doucement n'est pas piqué par les épines",
          "Épine",
          "Sans savoir, pas de lumière",
          "Patience"
        ],
        "explain": "\"Qodax\" = Thorn.",
        "explainFr": "« Qodax » = Épine."
      },
      {
        "id": "so-k2c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Qunyar socde qodaxi ma mudo\" mean?",
        "questionFr": "Que veut dire « Qunyar socde qodaxi ma mudo » ?",
        "correctAnswer": "Whoever walks slowly is not pricked by thorns",
        "options": [
          "Patience",
          "Thorn",
          "Slowly, gently",
          "Whoever walks slowly is not pricked by thorns"
        ],
        "correctAnswerFr": "Qui marche doucement n'est pas piqué par les épines",
        "optionsFr": [
          "Patience",
          "Épine",
          "Doucement",
          "Qui marche doucement n'est pas piqué par les épines"
        ],
        "explain": "\"Socde\" = one who walks, \"qodaxi\" = thorns, \"ma mudo\" = does not prick. Go carefully and patiently.",
        "explainFr": "« Socde » = celui qui marche, « qodaxi » = les épines, « ma mudo » = ne pique pas. Va doucement et patiemment."
      },
      {
        "id": "so-k2c4-q5",
        "type": "multiple-choice",
        "question": "Awoowe: \"Aqoon la'aan waa iftiin la'aan.\" What does it say?",
        "questionFr": "Awoowe : « Aqoon la'aan waa iftiin la'aan. » Que dit-il ?",
        "correctAnswer": "Learning lights the way",
        "options": [
          "Learning lights the way",
          "Turn off the light",
          "Stay in the dark",
          "Lamps are dear"
        ],
        "correctAnswerFr": "Le savoir éclaire le chemin",
        "optionsFr": [
          "Le savoir éclaire le chemin",
          "Éteins la lumière",
          "Reste dans le noir",
          "Les lampes sont chères"
        ],
        "explain": "No knowledge is no light: learning is what lets you see.",
        "explainFr": "Sans savoir, pas de lumière : c'est le savoir qui fait voir."
      },
      {
        "id": "so-k2c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Aqoon\" mean?",
        "questionFr": "Que veut dire « Aqoon » ?",
        "correctAnswer": "Knowledge",
        "options": [
          "Knowledge",
          "Light",
          "Patience",
          "No knowledge is no light"
        ],
        "correctAnswerFr": "Savoir",
        "optionsFr": [
          "Savoir",
          "Lumière",
          "Patience",
          "Sans savoir, pas de lumière"
        ],
        "explain": "\"Aqoon\" = Knowledge.",
        "explainFr": "« Aqoon » = Savoir."
      },
      {
        "id": "so-k2c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Iftiin\" mean?",
        "questionFr": "Que veut dire « Iftiin » ?",
        "correctAnswer": "Light",
        "options": [
          "Whoever walks slowly is not pricked by thorns",
          "Light",
          "No knowledge is no light",
          "Slowly, gently"
        ],
        "correctAnswerFr": "Lumière",
        "optionsFr": [
          "Qui marche doucement n'est pas piqué par les épines",
          "Lumière",
          "Sans savoir, pas de lumière",
          "Doucement"
        ],
        "explain": "\"Iftiin\" = Light.",
        "explainFr": "« Iftiin » = Lumière."
      },
      {
        "id": "so-k2c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Aqoon la'aan waa iftiin la'aan\" mean?",
        "questionFr": "Que veut dire « Aqoon la'aan waa iftiin la'aan » ?",
        "correctAnswer": "No knowledge is no light",
        "options": [
          "Knowledge",
          "No knowledge is no light",
          "Light",
          "Slowly, gently"
        ],
        "correctAnswerFr": "Sans savoir, pas de lumière",
        "optionsFr": [
          "Savoir",
          "Sans savoir, pas de lumière",
          "Lumière",
          "Doucement"
        ],
        "explain": "\"La'aan\" = without: without knowledge is without light.",
        "explainFr": "« La'aan » = sans : sans savoir, c'est sans lumière."
      },
      {
        "id": "so-k2c4-q9",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Roob baa imanaya! Kolayga qaado.\"",
        "questionFr": "Fais ce que dit Hodan : « Roob baa imanaya! Kolayga qaado. »",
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
        "explain": "The rain is coming: help Hodan with her basket.",
        "explainFr": "La pluie arrive : aide Hodan avec son panier.",
        "act": {
          "scene": "obi",
          "line": "Roob baa imanaya! Kolayga qaado.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2c4-q10",
        "type": "multiple-choice",
        "question": "What does \"Samir\" mean?",
        "questionFr": "Que veut dire « Samir » ?",
        "correctAnswer": "Patience",
        "options": [
          "No knowledge is no light",
          "Patience",
          "Knowledge",
          "Slowly, gently"
        ],
        "correctAnswerFr": "Patience",
        "optionsFr": [
          "Sans savoir, pas de lumière",
          "Patience",
          "Savoir",
          "Doucement"
        ],
        "explain": "\"Samir\" = Patience.",
        "explainFr": "« Samir » = Patience."
      },
      {
        "id": "so-k2c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Light\" in Somali?",
        "questionFr": "Comment dit-on « Lumière » en somali ?",
        "correctAnswer": "Iftiin",
        "options": [
          "Qunyar",
          "Aqoon la'aan waa iftiin la'aan",
          "Qunyar socde qodaxi ma mudo",
          "Iftiin"
        ],
        "explain": "\"Iftiin\" = Light.",
        "explainFr": "« Iftiin » = Lumière."
      },
      {
        "id": "so-k2c4-q12",
        "type": "type-answer",
        "question": "Type \"Slowly, gently\" in Somali",
        "questionFr": "Écris « Doucement » en somali",
        "correctAnswer": "Qunyar",
        "explain": "\"Qunyar\" = Slowly, gently.",
        "explainFr": "« Qunyar » = Doucement."
      },
      {
        "id": "so-k2c4-q13",
        "type": "multiple-choice",
        "question": "Cabdi carries the full tea tray slowly and spills nothing. Which proverb fits?",
        "questionFr": "Cabdi porte doucement le plateau de thé plein et ne renverse rien. Quel proverbe convient ?",
        "correctAnswer": "Qunyar socde qodaxi ma mudo",
        "options": [
          "Qunyar socde qodaxi ma mudo",
          "Nimaan dhul marin dhaayo la'",
          "Far keliya fool ma dhaqdo",
          "Roob baa imanaya"
        ]
      },
      {
        "id": "so-k2c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Thorn\" in Somali?",
        "questionFr": "Comment dit-on « Épine » en somali ?",
        "correctAnswer": "Qodax",
        "options": [
          "Qodax",
          "Iftiin",
          "Aqoon",
          "Qunyar socde qodaxi ma mudo"
        ],
        "explain": "\"Qodax\" = Thorn.",
        "explainFr": "« Qodax » = Épine."
      },
      {
        "id": "so-k2c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Whoever walks slowly is not pricked by thorns\" in Somali?",
        "questionFr": "Comment dit-on « Qui marche doucement n'est pas piqué par les épines » en somali ?",
        "correctAnswer": "Qunyar socde qodaxi ma mudo",
        "options": [
          "Qodax",
          "Iftiin",
          "Aqoon",
          "Qunyar socde qodaxi ma mudo"
        ],
        "explain": "\"Socde\" = one who walks, \"qodaxi\" = thorns, \"ma mudo\" = does not prick. Go carefully and patiently.",
        "explainFr": "« Socde » = celui qui marche, « qodaxi » = les épines, « ma mudo » = ne pique pas. Va doucement et patiemment."
      },
      {
        "id": "so-k2c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Knowledge\" in Somali?",
        "questionFr": "Comment dit-on « Savoir » en somali ?",
        "correctAnswer": "Aqoon",
        "options": [
          "Qodax",
          "Qunyar",
          "Aqoon la'aan waa iftiin la'aan",
          "Aqoon"
        ],
        "explain": "\"Aqoon\" = Knowledge.",
        "explainFr": "« Aqoon » = Savoir."
      },
      {
        "id": "so-k2c4-q17",
        "type": "multiple-choice",
        "question": "Which word means \"light\"?",
        "questionFr": "Quel mot veut dire « lumière » ?",
        "correctAnswer": "Iftiin",
        "options": [
          "Iftiin",
          "Qodax",
          "Jid",
          "Xikmad"
        ]
      },
      {
        "id": "so-k2c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"No knowledge is no light\" in Somali?",
        "questionFr": "Comment dit-on « Sans savoir, pas de lumière » en somali ?",
        "correctAnswer": "Aqoon la'aan waa iftiin la'aan",
        "options": [
          "Aqoon la'aan waa iftiin la'aan",
          "Samir",
          "Aqoon",
          "Qodax"
        ],
        "explain": "\"La'aan\" = without: without knowledge is without light.",
        "explainFr": "« La'aan » = sans : sans savoir, c'est sans lumière."
      },
      {
        "id": "so-k2c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Patience\" in Somali?",
        "questionFr": "Comment dit-on « Patience » en somali ?",
        "correctAnswer": "Samir",
        "options": [
          "Aqoon la'aan waa iftiin la'aan",
          "Iftiin",
          "Qodax",
          "Samir"
        ],
        "explain": "\"Samir\" = Patience.",
        "explainFr": "« Samir » = Patience."
      },
      {
        "id": "so-k2c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly, gently\" in Somali?",
        "questionFr": "Comment dit-on « Doucement » en somali ?",
        "correctAnswer": "Qunyar",
        "options": [
          "Samir",
          "Iftiin",
          "Qodax",
          "Qunyar"
        ],
        "explain": "\"Qunyar\" = Slowly, gently.",
        "explainFr": "« Qunyar » = Doucement."
      }
    ]
  },
  {
    "id": "so-k2c-5",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the proverbs chest",
    "titleFr": "Révision : le coffre des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2c5-q1",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Roob baa imanaya! Kolayga qaado.\"",
        "questionFr": "Fais ce que dit Hodan : « Roob baa imanaya! Kolayga qaado. »",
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
        "explain": "The rain is coming: help Hodan with her basket.",
        "explainFr": "La pluie arrive : aide Hodan avec son panier.",
        "act": {
          "scene": "obi",
          "line": "Roob baa imanaya! Kolayga qaado.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2c5-q2",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadhiiso, dhegayso maahmaahda.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadhiiso, dhegayso maahmaahda. »",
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
        "explain": "\"Fadhiiso, dhegayso\" = sit and listen.",
        "explainFr": "« Fadhiiso, dhegayso » = assieds-toi et écoute.",
        "act": {
          "scene": "obi",
          "line": "Fadhiiso, dhegayso maahmaahda.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Light\" in Somali?",
        "questionFr": "Comment dit-on « Lumière » en somali ?",
        "correctAnswer": "Iftiin",
        "options": [
          "Qunyar",
          "Aqoon la'aan waa iftiin la'aan",
          "Qunyar socde qodaxi ma mudo",
          "Iftiin"
        ],
        "explain": "\"Iftiin\" = Light.",
        "explainFr": "« Iftiin » = Lumière."
      },
      {
        "id": "so-k2c5-q4",
        "type": "multiple-choice",
        "question": "Which word means \"together\"?",
        "questionFr": "Quel mot veut dire « ensemble » ?",
        "correctAnswer": "Wadajir",
        "options": [
          "Wadajir",
          "Far",
          "Fool",
          "Fog"
        ]
      },
      {
        "id": "so-k2c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Face\" in Somali?",
        "questionFr": "Comment dit-on « Visage » en somali ?",
        "correctAnswer": "Fool",
        "options": [
          "Wadajir",
          "Fool",
          "Caawi",
          "Shaqo"
        ],
        "explain": "\"Fool\" = Face.",
        "explainFr": "« Fool » = Visage."
      },
      {
        "id": "so-k2c5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Eyes\" in Somali?",
        "questionFr": "Comment dit-on « Yeux » en somali ?",
        "correctAnswer": "Dhaayo",
        "options": [
          "Nimaan dhul marin dhaayo la'",
          "Weydii",
          "Dhaayo",
          "Socdaal"
        ],
        "explain": "\"Dhaayo\" = eyes, a word of poems and proverbs; everyday \"indho\".",
        "explainFr": "« Dhaayo » = yeux, un mot des poèmes et des proverbes ; au quotidien « indho »."
      },
      {
        "id": "so-k2c5-q7",
        "type": "multiple-choice",
        "question": "Do what Hodan says: \"Kaalay, aan wadajir u shaqayno.\"",
        "questionFr": "Fais ce que dit Hodan : « Kaalay, aan wadajir u shaqayno. »",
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
        "explain": "\"Aan wadajir u shaqayno\" = let us work together.",
        "explainFr": "« Aan wadajir u shaqayno » = travaillons ensemble.",
        "act": {
          "scene": "obi",
          "line": "Kaalay, aan wadajir u shaqayno.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k2c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Somali?",
        "questionFr": "Comment dit-on « Route, chemin » en somali ?",
        "correctAnswer": "Jid",
        "options": [
          "Nimaan dhul marin dhaayo la'",
          "Dhaayo",
          "Dhul",
          "Jid"
        ],
        "explain": "\"Jid\" = Road, way.",
        "explainFr": "« Jid » = Route, chemin."
      },
      {
        "id": "so-k2c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Shaqo\" mean?",
        "questionFr": "Que veut dire « Shaqo » ?",
        "correctAnswer": "Work",
        "options": [
          "Help",
          "Together",
          "Work",
          "One finger cannot wash a face"
        ],
        "correctAnswerFr": "Travail",
        "optionsFr": [
          "Aide",
          "Ensemble",
          "Travail",
          "Un seul doigt ne lave pas un visage"
        ],
        "explain": "\"Shaqo\" = Work.",
        "explainFr": "« Shaqo » = Travail."
      },
      {
        "id": "so-k2c5-q10",
        "type": "multiple-choice",
        "question": "What does \"Fool\" mean?",
        "questionFr": "Que veut dire « Fool » ?",
        "correctAnswer": "Face",
        "options": [
          "Together",
          "Face",
          "Work",
          "Help"
        ],
        "correctAnswerFr": "Visage",
        "optionsFr": [
          "Ensemble",
          "Visage",
          "Travail",
          "Aide"
        ],
        "explain": "\"Fool\" = Face.",
        "explainFr": "« Fool » = Visage."
      },
      {
        "id": "so-k2c5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"The forefathers\" in Somali?",
        "questionFr": "Comment dit-on « Les ancêtres » en somali ?",
        "correctAnswer": "Awoowayaasha",
        "options": [
          "Xikmad",
          "Dhegayso",
          "Maahmaah",
          "Awoowayaasha"
        ],
        "explain": "\"Awoowe\" = grandfather; \"awoowayaasha\" = the grandfathers, the forefathers.",
        "explainFr": "« Awoowe » = grand-père ; « awoowayaasha » = les aïeux, les ancêtres."
      },
      {
        "id": "so-k2c5-q12",
        "type": "multiple-choice",
        "question": "Show Cabdi the way. Tap the road.",
        "questionFr": "Montre le chemin à Cabdi. Touche la route.",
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
        "explain": "\"Jidka waad weydiisay\" = you asked the way: good! Go straight.",
        "explainFr": "« Jidka waad weydiisay » = tu as demandé le chemin : bien ! Va tout droit.",
        "place": {
          "kind": "road",
          "line": "Jidka waad weydiisay? Waa fiican! Toos u soco."
        }
      },
      {
        "id": "so-k2c5-q13",
        "type": "multiple-choice",
        "question": "What does \"Maahmaah\" mean?",
        "questionFr": "Que veut dire « Maahmaah » ?",
        "correctAnswer": "A proverb, saying",
        "options": [
          "Wisdom",
          "A proverb, saying",
          "Listen",
          "Wise words"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Sagesse",
          "Un proverbe",
          "Écoute",
          "Paroles sages"
        ],
        "explain": "\"Maahmaah\" = a proverb; \"sheeko\" = a story.",
        "explainFr": "« Maahmaah » = un proverbe ; « sheeko » = une histoire."
      },
      {
        "id": "so-k2c5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Land, ground\" in Somali?",
        "questionFr": "Comment dit-on « Terre, pays » en somali ?",
        "correctAnswer": "Dhul",
        "options": [
          "Dhul",
          "Dhaayo",
          "Weydii",
          "Jid"
        ],
        "explain": "\"Dhul\" = Land, ground.",
        "explainFr": "« Dhul » = Terre, pays."
      },
      {
        "id": "so-k2c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Knowledge\" in Somali?",
        "questionFr": "Comment dit-on « Savoir » en somali ?",
        "correctAnswer": "Aqoon",
        "options": [
          "Qodax",
          "Qunyar",
          "Aqoon la'aan waa iftiin la'aan",
          "Aqoon"
        ],
        "explain": "\"Aqoon\" = Knowledge.",
        "explainFr": "« Aqoon » = Savoir."
      },
      {
        "id": "so-k2c5-q16",
        "type": "multiple-choice",
        "question": "What does \"Dhaayo\" mean?",
        "questionFr": "Que veut dire « Dhaayo » ?",
        "correctAnswer": "Eyes",
        "options": [
          "Who has not travelled has no eyes",
          "Travel, a journey",
          "Eyes",
          "Ask"
        ],
        "correctAnswerFr": "Yeux",
        "optionsFr": [
          "Qui n'a pas voyagé n'a pas d'yeux",
          "Voyage",
          "Yeux",
          "Demande"
        ],
        "explain": "\"Dhaayo\" = eyes, a word of poems and proverbs; everyday \"indho\".",
        "explainFr": "« Dhaayo » = yeux, un mot des poèmes et des proverbes ; au quotidien « indho »."
      },
      {
        "id": "so-k2c5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly, gently\" in Somali?",
        "questionFr": "Comment dit-on « Doucement » en somali ?",
        "correctAnswer": "Qunyar",
        "options": [
          "Samir",
          "Iftiin",
          "Qodax",
          "Qunyar"
        ],
        "explain": "\"Qunyar\" = Slowly, gently.",
        "explainFr": "« Qunyar » = Doucement."
      },
      {
        "id": "so-k2c5-q18",
        "type": "multiple-choice",
        "question": "What does \"Dhegayso\" mean?",
        "questionFr": "Que veut dire « Dhegayso » ?",
        "correctAnswer": "Listen",
        "options": [
          "An elder, the elders",
          "A proverb, saying",
          "Listen",
          "Wise words"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Un ancien, les anciens",
          "Un proverbe",
          "Écoute",
          "Paroles sages"
        ],
        "explain": "\"Dhegayso\" = Listen.",
        "explainFr": "« Dhegayso » = Écoute."
      },
      {
        "id": "so-k2c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Somali?",
        "questionFr": "Comment dit-on « Écoute » en somali ?",
        "correctAnswer": "Dhegayso",
        "options": [
          "Maahmaah",
          "Awoowayaasha",
          "Murti",
          "Dhegayso"
        ],
        "explain": "\"Dhegayso\" = Listen.",
        "explainFr": "« Dhegayso » = Écoute."
      },
      {
        "id": "so-k2c5-q20",
        "type": "type-answer",
        "question": "Type \"Slowly, gently\" in Somali",
        "questionFr": "Écris « Doucement » en somali",
        "correctAnswer": "Qunyar",
        "explain": "\"Qunyar\" = Slowly, gently.",
        "explainFr": "« Qunyar » = Doucement."
      }
    ]
  },
  {
    "id": "so-k2c-6",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Maahmaah habeenkii: proverbs at night",
    "titleFr": "Maahmaah habeenkii : des proverbes la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2c6-q1",
        "type": "multiple-choice",
        "question": "Night at Awoowe's. He says \"Dhegayso maahmaahyada.\" What will he do?",
        "questionFr": "La nuit chez Awoowe. Il dit « Dhegayso maahmaahyada. » Que va-t-il faire ?",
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
          "line": "Dhegayso maahmaahyada."
        }
      },
      {
        "id": "so-k2c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Aqoon\" mean?",
        "questionFr": "Que veut dire « Aqoon » ?",
        "correctAnswer": "Knowledge",
        "options": [
          "Knowledge",
          "Light",
          "Patience",
          "No knowledge is no light"
        ],
        "correctAnswerFr": "Savoir",
        "optionsFr": [
          "Savoir",
          "Lumière",
          "Patience",
          "Sans savoir, pas de lumière"
        ],
        "explain": "\"Aqoon\" = Knowledge.",
        "explainFr": "« Aqoon » = Savoir."
      },
      {
        "id": "so-k2c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Qodax\" mean?",
        "questionFr": "Que veut dire « Qodax » ?",
        "correctAnswer": "Thorn",
        "options": [
          "Whoever walks slowly is not pricked by thorns",
          "Thorn",
          "No knowledge is no light",
          "Patience"
        ],
        "correctAnswerFr": "Épine",
        "optionsFr": [
          "Qui marche doucement n'est pas piqué par les épines",
          "Épine",
          "Sans savoir, pas de lumière",
          "Patience"
        ],
        "explain": "\"Qodax\" = Thorn.",
        "explainFr": "« Qodax » = Épine."
      },
      {
        "id": "so-k2c6-q4",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadhiiso, dhegayso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadhiiso, dhegayso. »",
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
          "line": "Fadhiiso, dhegayso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Somali?",
        "questionFr": "Comment dit-on « Écoute » en somali ?",
        "correctAnswer": "Dhegayso",
        "options": [
          "Maahmaah",
          "Awoowayaasha",
          "Murti",
          "Dhegayso"
        ],
        "explain": "\"Dhegayso\" = Listen.",
        "explainFr": "« Dhegayso » = Écoute."
      },
      {
        "id": "so-k2c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Xikmad\" mean?",
        "questionFr": "Que veut dire « Xikmad » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "An elder, the elders",
          "A proverb, saying",
          "Wise words",
          "Wisdom"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Un ancien, les anciens",
          "Un proverbe",
          "Paroles sages",
          "Sagesse"
        ],
        "explain": "\"Xikmad\" = Wisdom.",
        "explainFr": "« Xikmad » = Sagesse."
      },
      {
        "id": "so-k2c6-q7",
        "type": "multiple-choice",
        "question": "Three friends build a stall together. Which proverb fits?",
        "questionFr": "Trois amis construisent un étal ensemble. Quel proverbe convient ?",
        "correctAnswer": "Far keliya fool ma dhaqdo",
        "options": [
          "Far keliya fool ma dhaqdo",
          "Nimaan dhul marin dhaayo la'",
          "Qunyar socde qodaxi ma mudo",
          "Roob baa imanaya"
        ]
      },
      {
        "id": "so-k2c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Who has not travelled has no eyes\" in Somali?",
        "questionFr": "Comment dit-on « Qui n'a pas voyagé n'a pas d'yeux » en somali ?",
        "correctAnswer": "Nimaan dhul marin dhaayo la'",
        "options": [
          "Jid",
          "Nimaan dhul marin dhaayo la'",
          "Weydii",
          "Dhul"
        ],
        "explain": "\"Nimaan\" = a man who does not, \"dhul marin\" = travel the land, \"dhaayo la'\" = without eyes.",
        "explainFr": "« Nimaan » = l'homme qui ne ... pas, « dhul marin » = parcourir le pays, « dhaayo la' » = sans yeux."
      },
      {
        "id": "so-k2c6-q9",
        "type": "multiple-choice",
        "question": "What does \"Waayeel\" mean?",
        "questionFr": "Que veut dire « Waayeel » ?",
        "correctAnswer": "An elder, the elders",
        "options": [
          "Wisdom",
          "Listen",
          "An elder, the elders",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Un ancien, les anciens",
        "optionsFr": [
          "Sagesse",
          "Écoute",
          "Un ancien, les anciens",
          "Un proverbe"
        ],
        "explain": "\"Waayeel\" = An elder, the elders.",
        "explainFr": "« Waayeel » = Un ancien, les anciens."
      },
      {
        "id": "so-k2c6-q10",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Biyo keen.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Biyo keen. »",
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
        "explain": "Talking makes the grandfather thirsty.",
        "explainFr": "Parler donne soif au grand-père.",
        "act": {
          "scene": "obi",
          "line": "Biyo keen.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2c6-q11",
        "type": "type-answer",
        "question": "Type \"Travel, a journey\" in Somali",
        "questionFr": "Écris « Voyage » en somali",
        "correctAnswer": "Socdaal",
        "explain": "\"Socdaal\" = Travel, a journey.",
        "explainFr": "« Socdaal » = Voyage."
      },
      {
        "id": "so-k2c6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Help\" in Somali?",
        "questionFr": "Comment dit-on « Aide » en somali ?",
        "correctAnswer": "Caawi",
        "options": [
          "Fool",
          "Caawi",
          "Far keliya fool ma dhaqdo",
          "Shaqo"
        ],
        "explain": "\"Caawi\" = Help.",
        "explainFr": "« Caawi » = Aide."
      },
      {
        "id": "so-k2c6-q13",
        "type": "multiple-choice",
        "question": "You visit Hargeysa and learn how people live there. Which proverb fits?",
        "questionFr": "Tu visites Hargeysa et tu apprends comment on y vit. Quel proverbe convient ?",
        "correctAnswer": "Nimaan dhul marin dhaayo la'",
        "options": [
          "Nimaan dhul marin dhaayo la'",
          "Far keliya fool ma dhaqdo",
          "Qunyar socde qodaxi ma mudo",
          "Dhib ma leh"
        ]
      },
      {
        "id": "so-k2c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Land, ground\" in Somali?",
        "questionFr": "Comment dit-on « Terre, pays » en somali ?",
        "correctAnswer": "Dhul",
        "options": [
          "Dhul",
          "Dhaayo",
          "Weydii",
          "Jid"
        ],
        "explain": "\"Dhul\" = Land, ground.",
        "explainFr": "« Dhul » = Terre, pays."
      },
      {
        "id": "so-k2c6-q15",
        "type": "multiple-choice",
        "question": "Who usually speaks in proverbs when people meet under the tree?",
        "questionFr": "Qui parle souvent en proverbes quand on se réunit sous l'arbre ?",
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
        "explain": "The waayeel (elders) use maahmaah to give advice without pointing at anyone. A proverb says: \"Kor waayeel waa wada indho\", an elder is all eyes.",
        "explainFr": "Les waayeel (anciens) utilisent les maahmaah pour conseiller sans viser personne. Un proverbe dit : « Kor waayeel waa wada indho », un ancien n'est qu'yeux."
      },
      {
        "id": "so-k2c6-q16",
        "type": "multiple-choice",
        "question": "Hodan goes to school every day and now reads whole books. Which proverb fits?",
        "questionFr": "Hodan va à l'école chaque jour et maintenant elle lit des livres entiers. Quel proverbe convient ?",
        "correctAnswer": "Aqoon la'aan waa iftiin la'aan",
        "options": [
          "Aqoon la'aan waa iftiin la'aan",
          "Nimaan dhul marin dhaayo la'",
          "Waan gaajaysanahay",
          "Xaggee baad u socotaa"
        ]
      },
      {
        "id": "so-k2c6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"The forefathers\" in Somali?",
        "questionFr": "Comment dit-on « Les ancêtres » en somali ?",
        "correctAnswer": "Awoowayaasha",
        "options": [
          "Xikmad",
          "Dhegayso",
          "Maahmaah",
          "Awoowayaasha"
        ],
        "explain": "\"Awoowe\" = grandfather; \"awoowayaasha\" = the grandfathers, the forefathers.",
        "explainFr": "« Awoowe » = grand-père ; « awoowayaasha » = les aïeux, les ancêtres."
      },
      {
        "id": "so-k2c6-q18",
        "type": "type-answer",
        "question": "Type \"Land, ground\" in Somali",
        "questionFr": "Écris « Terre, pays » en somali",
        "correctAnswer": "Dhul",
        "explain": "\"Dhul\" = Land, ground.",
        "explainFr": "« Dhul » = Terre, pays."
      },
      {
        "id": "so-k2c6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Knowledge\" in Somali?",
        "questionFr": "Comment dit-on « Savoir » en somali ?",
        "correctAnswer": "Aqoon",
        "options": [
          "Qodax",
          "Qunyar",
          "Aqoon la'aan waa iftiin la'aan",
          "Aqoon"
        ],
        "explain": "\"Aqoon\" = Knowledge.",
        "explainFr": "« Aqoon » = Savoir."
      },
      {
        "id": "so-k2c6-q20",
        "type": "multiple-choice",
        "question": "What does \"Maahmaah\" mean?",
        "questionFr": "Que veut dire « Maahmaah » ?",
        "correctAnswer": "A proverb, saying",
        "options": [
          "Wisdom",
          "A proverb, saying",
          "Listen",
          "Wise words"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Sagesse",
          "Un proverbe",
          "Écoute",
          "Paroles sages"
        ],
        "explain": "\"Maahmaah\" = a proverb; \"sheeko\" = a story.",
        "explainFr": "« Maahmaah » = un proverbe ; « sheeko » = une histoire."
      }
    ]
  },
  {
    "id": "so-k2c-7",
    "stageId": "somali-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The proverbs test",
    "titleFr": "L'épreuve des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k2c7-q1",
        "type": "multiple-choice",
        "question": "The proverbs test. Awoowe: \"Far keliya...\" Finish it.",
        "questionFr": "L'épreuve des proverbes. Awoowe : « Far keliya... » Termine-le.",
        "correctAnswer": "Far keliya fool ma dhaqdo",
        "options": [
          "Far keliya fool ma dhaqdo",
          "Far keliya qodaxi ma mudo",
          "Far keliya dhaayo la'",
          "Far keliya waa iftiin"
        ],
        "talk": {
          "who": "elder",
          "line": "Far keliya..."
        }
      },
      {
        "id": "so-k2c7-m1",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Fadhiiso, dhegayso.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Fadhiiso, dhegayso. »",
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
          "line": "Fadhiiso, dhegayso.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2c7-m2",
        "type": "type-answer",
        "question": "Type \"Together\" in Somali",
        "questionFr": "Écris « Ensemble » en somali",
        "correctAnswer": "Wadajir",
        "explain": "\"Wadajir\" = Together.",
        "explainFr": "« Wadajir » = Ensemble."
      },
      {
        "id": "so-k2c7-m3",
        "type": "multiple-choice",
        "question": "What does \"Socdaal\" mean?",
        "questionFr": "Que veut dire « Socdaal » ?",
        "correctAnswer": "Travel, a journey",
        "options": [
          "Land, ground",
          "Road, way",
          "Travel, a journey",
          "Eyes"
        ],
        "correctAnswerFr": "Voyage",
        "optionsFr": [
          "Terre, pays",
          "Route, chemin",
          "Voyage",
          "Yeux"
        ],
        "explain": "\"Socdaal\" = Travel, a journey.",
        "explainFr": "« Socdaal » = Voyage."
      },
      {
        "id": "so-k2c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Whoever walks slowly is not pricked by thorns\" in Somali?",
        "questionFr": "Comment dit-on « Qui marche doucement n'est pas piqué par les épines » en somali ?",
        "correctAnswer": "Qunyar socde qodaxi ma mudo",
        "options": [
          "Qodax",
          "Iftiin",
          "Aqoon",
          "Qunyar socde qodaxi ma mudo"
        ],
        "explain": "\"Socde\" = one who walks, \"qodaxi\" = thorns, \"ma mudo\" = does not prick. Go carefully and patiently.",
        "explainFr": "« Socde » = celui qui marche, « qodaxi » = les épines, « ma mudo » = ne pique pas. Va doucement et patiemment."
      },
      {
        "id": "so-k2c7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"One finger cannot wash a face\" in Somali?",
        "questionFr": "Comment dit-on « Un seul doigt ne lave pas un visage » en somali ?",
        "correctAnswer": "Far keliya fool ma dhaqdo",
        "options": [
          "Far",
          "Shaqo",
          "Far keliya fool ma dhaqdo",
          "Wadajir"
        ],
        "explain": "\"Far\" = finger, \"keliya\" = alone, \"fool\" = face, \"ma dhaqdo\" = does not wash.",
        "explainFr": "« Far » = doigt, « keliya » = seul, « fool » = visage, « ma dhaqdo » = ne lave pas."
      },
      {
        "id": "so-k2c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly, gently\" in Somali?",
        "questionFr": "Comment dit-on « Doucement » en somali ?",
        "correctAnswer": "Qunyar",
        "options": [
          "Samir",
          "Iftiin",
          "Qodax",
          "Qunyar"
        ],
        "explain": "\"Qunyar\" = Slowly, gently.",
        "explainFr": "« Qunyar » = Doucement."
      },
      {
        "id": "so-k2c7-m7",
        "type": "multiple-choice",
        "question": "Who usually speaks in proverbs when people meet under the tree?",
        "questionFr": "Qui parle souvent en proverbes quand on se réunit sous l'arbre ?",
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
        "explain": "The waayeel (elders) use maahmaah to give advice without pointing at anyone. A proverb says: \"Kor waayeel waa wada indho\", an elder is all eyes.",
        "explainFr": "Les waayeel (anciens) utilisent les maahmaah pour conseiller sans viser personne. Un proverbe dit : « Kor waayeel waa wada indho », un ancien n'est qu'yeux."
      },
      {
        "id": "so-k2c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Somali?",
        "questionFr": "Comment dit-on « Écoute » en somali ?",
        "correctAnswer": "Dhegayso",
        "options": [
          "Maahmaah",
          "Awoowayaasha",
          "Murti",
          "Dhegayso"
        ],
        "explain": "\"Dhegayso\" = Listen.",
        "explainFr": "« Dhegayso » = Écoute."
      },
      {
        "id": "so-k2c7-m9",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Somali",
        "questionFr": "Écris « Sagesse » en somali",
        "correctAnswer": "Xikmad",
        "explain": "\"Xikmad\" = Wisdom.",
        "explainFr": "« Xikmad » = Sagesse."
      },
      {
        "id": "so-k2c7-m10",
        "type": "multiple-choice",
        "question": "What does \"Aqoon\" mean?",
        "questionFr": "Que veut dire « Aqoon » ?",
        "correctAnswer": "Knowledge",
        "options": [
          "Knowledge",
          "Light",
          "Patience",
          "No knowledge is no light"
        ],
        "correctAnswerFr": "Savoir",
        "optionsFr": [
          "Savoir",
          "Lumière",
          "Patience",
          "Sans savoir, pas de lumière"
        ],
        "explain": "\"Aqoon\" = Knowledge.",
        "explainFr": "« Aqoon » = Savoir."
      },
      {
        "id": "so-k2c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Awoowayaasha\" mean?",
        "questionFr": "Que veut dire « Awoowayaasha » ?",
        "correctAnswer": "The forefathers",
        "options": [
          "Wisdom",
          "A proverb, saying",
          "The forefathers",
          "Listen"
        ],
        "correctAnswerFr": "Les ancêtres",
        "optionsFr": [
          "Sagesse",
          "Un proverbe",
          "Les ancêtres",
          "Écoute"
        ],
        "explain": "\"Awoowe\" = grandfather; \"awoowayaasha\" = the grandfathers, the forefathers.",
        "explainFr": "« Awoowe » = grand-père ; « awoowayaasha » = les aïeux, les ancêtres."
      },
      {
        "id": "so-k2c7-m12",
        "type": "multiple-choice",
        "question": "What does \"Jid\" mean?",
        "questionFr": "Que veut dire « Jid » ?",
        "correctAnswer": "Road, way",
        "options": [
          "Who has not travelled has no eyes",
          "Eyes",
          "Road, way",
          "Travel, a journey"
        ],
        "correctAnswerFr": "Route, chemin",
        "optionsFr": [
          "Qui n'a pas voyagé n'a pas d'yeux",
          "Yeux",
          "Route, chemin",
          "Voyage"
        ],
        "explain": "\"Jid\" = Road, way.",
        "explainFr": "« Jid » = Route, chemin."
      },
      {
        "id": "so-k2c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Travel, a journey\" in Somali?",
        "questionFr": "Comment dit-on « Voyage » en somali ?",
        "correctAnswer": "Socdaal",
        "options": [
          "Dhul",
          "Weydii",
          "Dhaayo",
          "Socdaal"
        ],
        "explain": "\"Socdaal\" = Travel, a journey.",
        "explainFr": "« Socdaal » = Voyage."
      },
      {
        "id": "so-k2c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Face\" in Somali?",
        "questionFr": "Comment dit-on « Visage » en somali ?",
        "correctAnswer": "Fool",
        "options": [
          "Wadajir",
          "Fool",
          "Caawi",
          "Shaqo"
        ],
        "explain": "\"Fool\" = Face.",
        "explainFr": "« Fool » = Visage."
      },
      {
        "id": "so-k2c7-m15",
        "type": "type-answer",
        "question": "Type \"Land, ground\" in Somali",
        "questionFr": "Écris « Terre, pays » en somali",
        "correctAnswer": "Dhul",
        "explain": "\"Dhul\" = Land, ground.",
        "explainFr": "« Dhul » = Terre, pays."
      },
      {
        "id": "so-k2c7-m16",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur says: \"Biyo keen.\"",
        "questionFr": "Fais ce que dit Awoowe Nuur : « Biyo keen. »",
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
        "explain": "Talking makes the grandfather thirsty.",
        "explainFr": "Parler donne soif au grand-père.",
        "act": {
          "scene": "obi",
          "line": "Biyo keen.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k2c7-m17",
        "type": "multiple-choice",
        "question": "What does \"Qunyar socde qodaxi ma mudo\" mean?",
        "questionFr": "Que veut dire « Qunyar socde qodaxi ma mudo » ?",
        "correctAnswer": "Whoever walks slowly is not pricked by thorns",
        "options": [
          "Patience",
          "Thorn",
          "Slowly, gently",
          "Whoever walks slowly is not pricked by thorns"
        ],
        "correctAnswerFr": "Qui marche doucement n'est pas piqué par les épines",
        "optionsFr": [
          "Patience",
          "Épine",
          "Doucement",
          "Qui marche doucement n'est pas piqué par les épines"
        ],
        "explain": "\"Socde\" = one who walks, \"qodaxi\" = thorns, \"ma mudo\" = does not prick. Go carefully and patiently.",
        "explainFr": "« Socde » = celui qui marche, « qodaxi » = les épines, « ma mudo » = ne pique pas. Va doucement et patiemment."
      },
      {
        "id": "so-k2c7-m18",
        "type": "type-answer",
        "question": "Type \"Finger\" in Somali",
        "questionFr": "Écris « Doigt » en somali",
        "correctAnswer": "Far",
        "explain": "\"Far\" = Finger.",
        "explainFr": "« Far » = Doigt."
      },
      {
        "id": "so-k2c7-q20",
        "type": "multiple-choice",
        "question": "Awoowe: \"Xikmad baad leedahay!\" What does he say?",
        "questionFr": "Awoowe : « Xikmad baad leedahay ! » Que dit-il ?",
        "correctAnswer": "You have wisdom!",
        "options": [
          "You have wisdom!",
          "You are late!",
          "You are a thorn!",
          "You forgot!"
        ],
        "correctAnswerFr": "Tu as de la sagesse !",
        "optionsFr": [
          "Tu as de la sagesse !",
          "Tu es en retard !",
          "Tu es une épine !",
          "Tu as oublié !"
        ],
        "explain": "\"Baad leedahay\" = you have, \"xikmad\" = wisdom.",
        "explainFr": "« Baad leedahay » = tu as, « xikmad » = sagesse.",
        "talk": {
          "who": "elder",
          "line": "Xikmad baad leedahay!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-2
  // >>> stage-3 (art/lessons/somali_stage3.py)
  {
    "id": "so-k3a-1",
    "stageId": "somali-stage-3",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Dugsiga: at school",
    "titleFr": "Dugsiga : à l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3a1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kaca!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kaca! »",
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
        "explain": "Class starts: \"Kaca!\" = stand up (all of you). Tap yourself.",
        "explainFr": "La classe commence : « Kaca ! » = levez-vous. Touche-toi.",
        "act": {
          "scene": "school",
          "line": "Kaca!"
        }
      },
      {
        "id": "so-k3a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Macallin\" mean?",
        "questionFr": "Que veut dire « Macallin » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Class, classroom",
          "Book",
          "Teacher",
          "School"
        ],
        "correctAnswerFr": "Enseignant(e)",
        "optionsFr": [
          "Classe",
          "Livre",
          "Enseignant(e)",
          "École"
        ],
        "explain": "\"Macallin\" = a (man) teacher; \"macallimad\" = a woman teacher.",
        "explainFr": "« Macallin » = un enseignant ; « macallimad » = une enseignante."
      },
      {
        "id": "so-k3a1-q3",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Subax wanaagsan, macallin",
        "options": [
          "Subax wanaagsan, macallin",
          "Is arag",
          "Habeen wanaagsan",
          "Maya"
        ],
        "explain": "The class stands and greets together; the teacher answers \"Subax wanaagsan\".",
        "explainFr": "La classe se lève et salue ensemble ; l'enseignant répond « Subax wanaagsan »."
      },
      {
        "id": "so-k3a1-q4",
        "type": "multiple-choice",
        "question": "What does \"Arday\" mean?",
        "questionFr": "Que veut dire « Arday » ?",
        "correctAnswer": "Pupil, student",
        "options": [
          "School",
          "Teacher",
          "Bag",
          "Pupil, student"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "École",
          "Enseignant(e)",
          "Sac",
          "Élève"
        ],
        "explain": "\"Arday\" = Pupil, student.",
        "explainFr": "« Arday » = Élève."
      },
      {
        "id": "so-k3a1-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fadhiista.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fadhiista. »",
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
        "explain": "\"Fadhiista\" = sit down (all of you). Tap your bench.",
        "explainFr": "« Fadhiista » = asseyez-vous. Touche ton banc.",
        "act": {
          "scene": "school",
          "line": "Fadhiista.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "so-k3a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Boorso\" mean?",
        "questionFr": "Que veut dire « Boorso » ?",
        "correctAnswer": "Bag",
        "options": [
          "Class, classroom",
          "Bag",
          "School",
          "Board"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Classe",
          "Sac",
          "École",
          "Tableau"
        ],
        "explain": "\"Boorso\" = Bag.",
        "explainFr": "« Boorso » = Sac."
      },
      {
        "id": "so-k3a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Sabuurad\" mean?",
        "questionFr": "Que veut dire « Sabuurad » ?",
        "correctAnswer": "Board",
        "options": [
          "School",
          "Board",
          "Pupil, student",
          "Bag"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "École",
          "Tableau",
          "Élève",
          "Sac"
        ],
        "explain": "\"Sabuurad\" = Board.",
        "explainFr": "« Sabuurad » = Tableau."
      },
      {
        "id": "so-k3a1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Boorsadaada qaado.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Boorsadaada qaado. »",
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
        "explain": "\"Qaado\" = take, \"boorsadaada\" = your bag.",
        "explainFr": "« Qaado » = prends, « boorsadaada » = ton sac.",
        "act": {
          "scene": "school",
          "line": "Boorsadaada qaado."
        }
      },
      {
        "id": "so-k3a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Buug\" mean?",
        "questionFr": "Que veut dire « Buug » ?",
        "correctAnswer": "Book",
        "options": [
          "Class, classroom",
          "School",
          "Pupil, student",
          "Book"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Classe",
          "École",
          "Élève",
          "Livre"
        ],
        "explain": "\"Buug\" comes from English \"book\"; the old word is \"kitaab\".",
        "explainFr": "« Buug » vient de l'anglais « book » ; le mot ancien est « kitaab »."
      },
      {
        "id": "so-k3a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Fasal\" mean?",
        "questionFr": "Que veut dire « Fasal » ?",
        "correctAnswer": "Class, classroom",
        "options": [
          "School",
          "Board",
          "Class, classroom",
          "Teacher"
        ],
        "correctAnswerFr": "Classe",
        "optionsFr": [
          "École",
          "Tableau",
          "Classe",
          "Enseignant(e)"
        ],
        "explain": "\"Fasal\" = Class, classroom.",
        "explainFr": "« Fasal » = Classe."
      },
      {
        "id": "so-k3a1-q11",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sabuuradda tilmaan.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sabuuradda tilmaan. »",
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
        "explain": "\"Tilmaan\" = point out, show.",
        "explainFr": "« Tilmaan » = montre, indique.",
        "act": {
          "scene": "school",
          "line": "Sabuuradda tilmaan."
        }
      },
      {
        "id": "so-k3a1-q12",
        "type": "multiple-choice",
        "question": "What does \"Dugsi\" mean?",
        "questionFr": "Que veut dire « Dugsi » ?",
        "correctAnswer": "School",
        "options": [
          "School",
          "Teacher",
          "Board",
          "Class, classroom"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "École",
          "Enseignant(e)",
          "Tableau",
          "Classe"
        ],
        "explain": "\"Dugsi\" = School.",
        "explainFr": "« Dugsi » = École."
      },
      {
        "id": "so-k3a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Somali?",
        "questionFr": "Comment dit-on « Livre » en somali ?",
        "correctAnswer": "Buug",
        "options": [
          "Buug",
          "Fasal",
          "Macallin",
          "Arday"
        ],
        "explain": "\"Buug\" comes from English \"book\"; the old word is \"kitaab\".",
        "explainFr": "« Buug » vient de l'anglais « book » ; le mot ancien est « kitaab »."
      },
      {
        "id": "so-k3a1-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sabuuradda tirtir.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sabuuradda tirtir. »",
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
        "explain": "\"Tirtir\" = wipe off, erase. Fetch the duster from the table.",
        "explainFr": "« Tirtir » = efface. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Sabuuradda tirtir."
        }
      },
      {
        "id": "so-k3a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Pupil, student\" in Somali?",
        "questionFr": "Comment dit-on « Élève » en somali ?",
        "correctAnswer": "Arday",
        "options": [
          "Arday",
          "Macallin",
          "Buug",
          "Dugsi"
        ],
        "explain": "\"Arday\" = Pupil, student.",
        "explainFr": "« Arday » = Élève."
      },
      {
        "id": "so-k3a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Somali?",
        "questionFr": "Comment dit-on « Enseignant(e) » en somali ?",
        "correctAnswer": "Macallin",
        "options": [
          "Arday",
          "Boorso",
          "Fasal",
          "Macallin"
        ],
        "explain": "\"Macallin\" = a (man) teacher; \"macallimad\" = a woman teacher.",
        "explainFr": "« Macallin » = un enseignant ; « macallimad » = une enseignante."
      },
      {
        "id": "so-k3a1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Magacaaga ku qor sabuuradda.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Magacaaga ku qor sabuuradda. »",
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
        "explain": "\"Qor\" = write, \"magacaaga\" = your name, \"sabuuradda\" = the board.",
        "explainFr": "« Qor » = écris, « magacaaga » = ton nom, « sabuuradda » = le tableau.",
        "act": {
          "scene": "school",
          "line": "Magacaaga ku qor sabuuradda.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "so-k3a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Somali?",
        "questionFr": "Comment dit-on « Sac » en somali ?",
        "correctAnswer": "Boorso",
        "options": [
          "Boorso",
          "Buug",
          "Arday",
          "Sabuurad"
        ],
        "explain": "\"Boorso\" = Bag.",
        "explainFr": "« Boorso » = Sac."
      },
      {
        "id": "so-k3a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Board\" in Somali?",
        "questionFr": "Comment dit-on « Tableau » en somali ?",
        "correctAnswer": "Sabuurad",
        "options": [
          "Buug",
          "Macallin",
          "Sabuurad",
          "Arday"
        ],
        "explain": "\"Sabuurad\" = Board.",
        "explainFr": "« Sabuurad » = Tableau."
      },
      {
        "id": "so-k3a1-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Buuggaaga fur.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Buuggaaga fur. »",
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
        "explain": "\"Fur\" = open (like the door at home).",
        "explainFr": "« Fur » = ouvre (comme la porte à la maison).",
        "act": {
          "scene": "school",
          "line": "Buuggaaga fur."
        }
      }
    ]
  },
  {
    "id": "so-k3a-2",
    "stageId": "somali-stage-3",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Hodan's food stall",
    "titleFr": "L'étal de Hodan",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3a2-q1",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Fadlan, galley i sii.\"",
        "questionFr": "Fais ce que demande Hodan : « Fadlan, galley i sii. »",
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
        "explain": "\"Galley i sii\" = give me maize.",
        "explainFr": "« Galley i sii » = donne-moi du maïs.",
        "act": {
          "scene": "food",
          "line": "Fadlan, galley i sii.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Galley\" mean?",
        "questionFr": "Que veut dire « Galley » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "How much is it?",
          "Food",
          "Money",
          "Corn, maize"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Combien ça coûte ?",
          "Nourriture",
          "Argent",
          "Maïs"
        ],
        "explain": "\"Galley\" = maize: roasted cobs are a street snack.",
        "explainFr": "« Galley » = maïs : grillé, c'est un en-cas de rue."
      },
      {
        "id": "so-k3a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Basbaas\" mean?",
        "questionFr": "Que veut dire « Basbaas » ?",
        "correctAnswer": "Hot pepper",
        "options": [
          "Corn, maize",
          "Hot pepper",
          "Money",
          "Banana"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Maïs",
          "Piment",
          "Argent",
          "Banane"
        ],
        "explain": "\"Basbaas\" = Hot pepper.",
        "explainFr": "« Basbaas » = Piment."
      },
      {
        "id": "so-k3a2-q4",
        "type": "multiple-choice",
        "question": "Do what Cabdi asks: \"Basbaas i sii.\"",
        "questionFr": "Fais ce que demande Cabdi : « Basbaas i sii. »",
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
        "explain": "\"Basbaas\" = hot pepper.",
        "explainFr": "« Basbaas » = piment.",
        "act": {
          "scene": "food",
          "line": "Basbaas i sii.",
          "npc": "ugo"
        }
      },
      {
        "id": "so-k3a2-q5",
        "type": "multiple-choice",
        "question": "What does \"Moos\" mean?",
        "questionFr": "Que veut dire « Moos » ?",
        "correctAnswer": "Banana",
        "options": [
          "Sell",
          "How much is it?",
          "Banana",
          "Hot pepper"
        ],
        "correctAnswerFr": "Banane",
        "optionsFr": [
          "Vends",
          "Combien ça coûte ?",
          "Banane",
          "Piment"
        ],
        "explain": "\"Moos\" = banana: bananas grow along the rivers of the south, near Marka.",
        "explainFr": "« Moos » = banane : on en cultive le long des fleuves du sud, près de Marka."
      },
      {
        "id": "so-k3a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Lacag\" mean?",
        "questionFr": "Que veut dire « Lacag » ?",
        "correctAnswer": "Money",
        "options": [
          "Banana",
          "Sell",
          "How much is it?",
          "Money"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Banane",
          "Vends",
          "Combien ça coûte ?",
          "Argent"
        ],
        "explain": "\"Lacag\" = Money.",
        "explainFr": "« Lacag » = Argent."
      },
      {
        "id": "so-k3a2-q7",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur asks: \"Moos ayaan rabaa, fadlan.\"",
        "questionFr": "Fais ce que demande Awoowe Nuur : « Moos ayaan rabaa, fadlan. »",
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
        "explain": "\"Ayaan rabaa\" = I want, \"moos\" = banana.",
        "explainFr": "« Ayaan rabaa » = je veux, « moos » = banane.",
        "act": {
          "scene": "food",
          "line": "Moos ayaan rabaa, fadlan.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k3a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Cunto\" mean?",
        "questionFr": "Que veut dire « Cunto » ?",
        "correctAnswer": "Food",
        "options": [
          "Food",
          "Corn, maize",
          "Hot pepper",
          "Money"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Nourriture",
          "Maïs",
          "Piment",
          "Argent"
        ],
        "explain": "\"Cunto\" = Food.",
        "explainFr": "« Cunto » = Nourriture."
      },
      {
        "id": "so-k3a2-q9",
        "type": "multiple-choice",
        "question": "What does \"Waa imisa?\" mean?",
        "questionFr": "Que veut dire « Waa imisa? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Money",
          "How much is it?",
          "Hot pepper",
          "Sell"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Argent",
          "Combien ça coûte ?",
          "Piment",
          "Vends"
        ],
        "explain": "\"Waa imisa?\" = it is how much?",
        "explainFr": "« Waa imisa ? » = c'est combien ?"
      },
      {
        "id": "so-k3a2-q10",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Lacagta qaado.\"",
        "questionFr": "Fais ce que demande Hodan : « Lacagta qaado. »",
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
        "explain": "\"Lacagta qaado\" = take the money.",
        "explainFr": "« Lacagta qaado » = prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Lacagta qaado.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "so-k3a2-q11",
        "type": "multiple-choice",
        "question": "What does \"Iibi\" mean?",
        "questionFr": "Que veut dire « Iibi » ?",
        "correctAnswer": "Sell",
        "options": [
          "Hot pepper",
          "Corn, maize",
          "Sell",
          "Banana"
        ],
        "correctAnswerFr": "Vends",
        "optionsFr": [
          "Piment",
          "Maïs",
          "Vends",
          "Banane"
        ],
        "explain": "\"Iibi\" = Sell.",
        "explainFr": "« Iibi » = Vends."
      },
      {
        "id": "so-k3a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Banana\" in Somali?",
        "questionFr": "Comment dit-on « Banane » en somali ?",
        "correctAnswer": "Moos",
        "options": [
          "Galley",
          "Cunto",
          "Lacag",
          "Moos"
        ],
        "explain": "\"Moos\" = banana: bananas grow along the rivers of the south, near Marka.",
        "explainFr": "« Moos » = banane : on en cultive le long des fleuves du sud, près de Marka."
      },
      {
        "id": "so-k3a2-q13",
        "type": "multiple-choice",
        "question": "Do what Awoowe Nuur asks: \"Baradhada i sii, ilmahayga.\"",
        "questionFr": "Fais ce que demande Awoowe Nuur : « Baradhada i sii, ilmahayga. »",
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
        "explain": "\"Baradhada\" = the potatoes (the big roots on the stall). \"Ilmahayga\" = my child.",
        "explainFr": "« Baradhada » = les pommes de terre (les grosses racines sur l'étal). « Ilmahayga » = mon enfant.",
        "act": {
          "scene": "food",
          "line": "Baradhada i sii, ilmahayga.",
          "npc": "elder"
        }
      },
      {
        "id": "so-k3a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Somali?",
        "questionFr": "Comment dit-on « Maïs » en somali ?",
        "correctAnswer": "Galley",
        "options": [
          "Lacag",
          "Waa imisa?",
          "Galley",
          "Iibi"
        ],
        "explain": "\"Galley\" = maize: roasted cobs are a street snack.",
        "explainFr": "« Galley » = maïs : grillé, c'est un en-cas de rue."
      },
      {
        "id": "so-k3a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Somali?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en somali ?",
        "correctAnswer": "Waa imisa?",
        "options": [
          "Cunto",
          "Iibi",
          "Waa imisa?",
          "Moos"
        ],
        "explain": "\"Waa imisa?\" = it is how much?",
        "explainFr": "« Waa imisa ? » = c'est combien ?"
      },
      {
        "id": "so-k3a2-q16",
        "type": "multiple-choice",
        "question": "A customer asks \"Waa imisa?\" What does she want to know?",
        "questionFr": "Une cliente demande « Waa imisa ? » Que veut-elle savoir ?",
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
        "explain": "\"Waa imisa?\" = how much is it? Somalia pays in shillings (shilin); \"kun shilin\" = a thousand shillings. Many people also pay by phone.",
        "explainFr": "« Waa imisa ? » = combien ? En Somalie on paie en shillings (shilin) ; « kun shilin » = mille shillings. Beaucoup paient aussi par téléphone.",
        "talk": {
          "who": "ada",
          "line": "Waa imisa?",
          "reply": "Kun shilin!"
        }
      },
      {
        "id": "so-k3a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Somali?",
        "questionFr": "Comment dit-on « Argent » en somali ?",
        "correctAnswer": "Lacag",
        "options": [
          "Waa imisa?",
          "Iibi",
          "Moos",
          "Lacag"
        ],
        "explain": "\"Lacag\" = Money.",
        "explainFr": "« Lacag » = Argent."
      },
      {
        "id": "so-k3a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Hot pepper\" in Somali?",
        "questionFr": "Comment dit-on « Piment » en somali ?",
        "correctAnswer": "Basbaas",
        "options": [
          "Galley",
          "Waa imisa?",
          "Cunto",
          "Basbaas"
        ],
        "explain": "\"Basbaas\" = Hot pepper.",
        "explainFr": "« Basbaas » = Piment."
      },
      {
        "id": "so-k3a2-q19",
        "type": "multiple-choice",
        "question": "Do what Cabdi asks: \"Mahadsanid! Lacagta qaado.\"",
        "questionFr": "Fais ce que demande Cabdi : « Mahadsanid! Lacagta qaado. »",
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
          "line": "Mahadsanid! Lacagta qaado.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "so-k3a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Somali?",
        "questionFr": "Comment dit-on « Nourriture » en somali ?",
        "correctAnswer": "Cunto",
        "options": [
          "Moos",
          "Cunto",
          "Basbaas",
          "Iibi"
        ],
        "explain": "\"Cunto\" = Food.",
        "explainFr": "« Cunto » = Nourriture."
      }
    ]
  },
  {
    "id": "so-k3a-3",
    "stageId": "somali-stage-3",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Jikada: in the kitchen",
    "titleFr": "Jikada : dans la cuisine",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3a3-q1",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Xaabo i keen.\"",
        "questionFr": "Fais ce que demande Hodan : « Xaabo i keen. »",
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
        "explain": "\"Xaabo\" = firewood, for the fire.",
        "explainFr": "« Xaabo » = bois de chauffe, pour le feu.",
        "act": {
          "scene": "kitchen",
          "line": "Xaabo i keen.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Xaabo\" mean?",
        "questionFr": "Que veut dire « Xaabo » ?",
        "correctAnswer": "Firewood",
        "options": [
          "The food is cooked",
          "Plate, dish",
          "Firewood",
          "Come and eat"
        ],
        "correctAnswerFr": "Bois de chauffe",
        "optionsFr": [
          "Le repas est cuit",
          "Assiette, plat",
          "Bois de chauffe",
          "Viens manger"
        ],
        "explain": "\"Xaabo\" = Firewood.",
        "explainFr": "« Xaabo » = Bois de chauffe."
      },
      {
        "id": "so-k3a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Cusbo\" mean?",
        "questionFr": "Que veut dire « Cusbo » ?",
        "correctAnswer": "Salt",
        "options": [
          "Come and eat",
          "Plate, dish",
          "Salt",
          "The food is cooked"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Viens manger",
          "Assiette, plat",
          "Sel",
          "Le repas est cuit"
        ],
        "explain": "\"Cusbo\" = Salt.",
        "explainFr": "« Cusbo » = Sel."
      },
      {
        "id": "so-k3a3-q4",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Cusbo i keen.\"",
        "questionFr": "Fais ce que demande Hodan : « Cusbo i keen. »",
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
        "explain": "\"Cusbo\" = salt.",
        "explainFr": "« Cusbo » = sel.",
        "act": {
          "scene": "kitchen",
          "line": "Cusbo i keen.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Saxan\" mean?",
        "questionFr": "Que veut dire « Saxan » ?",
        "correctAnswer": "Plate, dish",
        "options": [
          "Come and eat",
          "Fire",
          "Plate, dish",
          "Kitchen"
        ],
        "correctAnswerFr": "Assiette, plat",
        "optionsFr": [
          "Viens manger",
          "Feu",
          "Assiette, plat",
          "Cuisine"
        ],
        "explain": "\"Saxan\" = Plate, dish.",
        "explainFr": "« Saxan » = Assiette, plat."
      },
      {
        "id": "so-k3a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Jiko\" mean?",
        "questionFr": "Que veut dire « Jiko » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Kitchen",
          "Plate, dish",
          "Fire",
          "The food is cooked"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Cuisine",
          "Assiette, plat",
          "Feu",
          "Le repas est cuit"
        ],
        "explain": "\"Jiko\" = Kitchen.",
        "explainFr": "« Jiko » = Cuisine."
      },
      {
        "id": "so-k3a3-q7",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Basbaas i keen.\"",
        "questionFr": "Fais ce que demande Hodan : « Basbaas i keen. »",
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
        "explain": "\"Basbaas\" = pepper: for the sauce.",
        "explainFr": "« Basbaas » = piment : pour la sauce.",
        "act": {
          "scene": "kitchen",
          "line": "Basbaas i keen.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Dab\" mean?",
        "questionFr": "Que veut dire « Dab » ?",
        "correctAnswer": "Fire",
        "options": [
          "Firewood",
          "Salt",
          "Come and eat",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Bois de chauffe",
          "Sel",
          "Viens manger",
          "Feu"
        ],
        "explain": "\"Dab\" = Fire.",
        "explainFr": "« Dab » = Feu."
      },
      {
        "id": "so-k3a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Cuntadu way bislaatay\" mean?",
        "questionFr": "Que veut dire « Cuntadu way bislaatay » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Plate, dish",
          "The food is cooked",
          "Kitchen",
          "Firewood"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Assiette, plat",
          "Le repas est cuit",
          "Cuisine",
          "Bois de chauffe"
        ],
        "explain": "\"Bislaatay\" = it is cooked, it is ripe.",
        "explainFr": "« Bislaatay » = c'est cuit, c'est mûr."
      },
      {
        "id": "so-k3a3-q10",
        "type": "multiple-choice",
        "question": "Do what Cabdi asks: \"Biyo i keen.\"",
        "questionFr": "Fais ce que demande Cabdi : « Biyo i keen. »",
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
        "explain": "\"Biyo\" = water.",
        "explainFr": "« Biyo » = eau.",
        "act": {
          "scene": "kitchen",
          "line": "Biyo i keen.",
          "npc": "ugo"
        }
      },
      {
        "id": "so-k3a3-q11",
        "type": "multiple-choice",
        "question": "What does \"Kaalay wax cun\" mean?",
        "questionFr": "Que veut dire « Kaalay wax cun » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "Salt",
          "Kitchen",
          "The food is cooked",
          "Come and eat"
        ],
        "correctAnswerFr": "Viens manger",
        "optionsFr": [
          "Sel",
          "Cuisine",
          "Le repas est cuit",
          "Viens manger"
        ],
        "explain": "\"Kaalay wax cun\" = come, eat something: the call to every meal.",
        "explainFr": "« Kaalay wax cun » = viens manger quelque chose : l'appel à chaque repas."
      },
      {
        "id": "so-k3a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"The food is cooked\" in Somali?",
        "questionFr": "Comment dit-on « Le repas est cuit » en somali ?",
        "correctAnswer": "Cuntadu way bislaatay",
        "options": [
          "Cuntadu way bislaatay",
          "Kaalay wax cun",
          "Jiko",
          "Dab"
        ],
        "explain": "\"Bislaatay\" = it is cooked, it is ripe.",
        "explainFr": "« Bislaatay » = c'est cuit, c'est mûr."
      },
      {
        "id": "so-k3a3-q13",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Saxamada i keen.\"",
        "questionFr": "Fais ce que demande Hodan : « Saxamada i keen. »",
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
        "explain": "\"Saxamada\" = the plates.",
        "explainFr": "« Saxamada » = les assiettes.",
        "act": {
          "scene": "kitchen",
          "line": "Saxamada i keen.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Somali?",
        "questionFr": "Comment dit-on « Cuisine » en somali ?",
        "correctAnswer": "Jiko",
        "options": [
          "Kaalay wax cun",
          "Xaabo",
          "Jiko",
          "Cusbo"
        ],
        "explain": "\"Jiko\" = Kitchen.",
        "explainFr": "« Jiko » = Cuisine."
      },
      {
        "id": "so-k3a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Somali?",
        "questionFr": "Comment dit-on « Bois de chauffe » en somali ?",
        "correctAnswer": "Xaabo",
        "options": [
          "Jiko",
          "Xaabo",
          "Dab",
          "Cusbo"
        ],
        "explain": "\"Xaabo\" = Firewood.",
        "explainFr": "« Xaabo » = Bois de chauffe."
      },
      {
        "id": "so-k3a3-q16",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Cuntadu way bislaatay. Keen.\"",
        "questionFr": "Fais ce que demande Hodan : « Cuntadu way bislaatay. Keen. »",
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
        "explain": "\"Cuntadu way bislaatay\" = the food is cooked; \"keen\" = bring it.",
        "explainFr": "« Cuntadu way bislaatay » = le repas est cuit ; « keen » = apporte-le.",
        "act": {
          "scene": "kitchen",
          "line": "Cuntadu way bislaatay. Keen.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Somali?",
        "questionFr": "Comment dit-on « Sel » en somali ?",
        "correctAnswer": "Cusbo",
        "options": [
          "Jiko",
          "Kaalay wax cun",
          "Dab",
          "Cusbo"
        ],
        "explain": "\"Cusbo\" = Salt.",
        "explainFr": "« Cusbo » = Sel."
      },
      {
        "id": "so-k3a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Plate, dish\" in Somali?",
        "questionFr": "Comment dit-on « Assiette, plat » en somali ?",
        "correctAnswer": "Saxan",
        "options": [
          "Cuntadu way bislaatay",
          "Saxan",
          "Cusbo",
          "Jiko"
        ],
        "explain": "\"Saxan\" = Plate, dish.",
        "explainFr": "« Saxan » = Assiette, plat."
      },
      {
        "id": "so-k3a3-q19",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Kaalay wax cun! Qaado, fadhiiso.\"",
        "questionFr": "Fais ce que demande Hodan : « Kaalay wax cun! Qaado, fadhiiso. »",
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
        "explain": "\"Kaalay wax cun\" = come and eat; \"qaado, fadhiiso\" = take it and sit.",
        "explainFr": "« Kaalay wax cun » = viens manger ; « qaado, fadhiiso » = prends-le et assieds-toi.",
        "act": {
          "scene": "kitchen",
          "line": "Kaalay wax cun! Qaado, fadhiiso.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Somali?",
        "questionFr": "Comment dit-on « Feu » en somali ?",
        "correctAnswer": "Dab",
        "options": [
          "Xaabo",
          "Jiko",
          "Cuntadu way bislaatay",
          "Dab"
        ],
        "explain": "\"Dab\" = Fire.",
        "explainFr": "« Dab » = Feu."
      }
    ]
  },
  {
    "id": "so-k3a-4",
    "stageId": "somali-stage-3",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Tiri: counting to ten",
    "titleFr": "Tiri : compter jusqu'à dix",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3a4-q1",
        "type": "multiple-choice",
        "question": "What does \"Lix\" mean?",
        "questionFr": "Que veut dire « Lix » ?",
        "correctAnswer": "Six",
        "options": [
          "Seven",
          "Six",
          "Ten",
          "Count"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Sept",
          "Six",
          "Dix",
          "Compte"
        ],
        "explain": "\"Lix\" = Six.",
        "explainFr": "« Lix » = Six."
      },
      {
        "id": "so-k3a4-q2",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Laba moos i sii.\" Give the right number.",
        "questionFr": "Hodan demande : « Laba moos i sii. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Laba moos = two bananas. The number comes first, the thing stays as it is.",
        "explainFr": "Laba moos = deux bananes. Le nombre vient d'abord, la chose ne change pas.",
        "act": {
          "scene": "food",
          "line": "Laba moos i sii.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Toddoba\" mean?",
        "questionFr": "Que veut dire « Toddoba » ?",
        "correctAnswer": "Seven",
        "options": [
          "Eight",
          "Seven",
          "Six",
          "Count"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Huit",
          "Sept",
          "Six",
          "Compte"
        ],
        "explain": "\"Toddoba\" = Seven.",
        "explainFr": "« Toddoba » = Sept."
      },
      {
        "id": "so-k3a4-q4",
        "type": "multiple-choice",
        "question": "What does \"Siddeed\" mean?",
        "questionFr": "Que veut dire « Siddeed » ?",
        "correctAnswer": "Eight",
        "options": [
          "Seven",
          "Eight",
          "Six",
          "Ten"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Sept",
          "Huit",
          "Six",
          "Dix"
        ],
        "explain": "\"Siddeed\" = Eight.",
        "explainFr": "« Siddeed » = Huit."
      },
      {
        "id": "so-k3a4-q5",
        "type": "multiple-choice",
        "question": "Awoowe Nuur asks: \"Saddex moos, fadlan.\" Give the right number.",
        "questionFr": "Awoowe Nuur demande : « Saddex moos, fadlan. » Donne le bon nombre.",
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
          "line": "Saddex moos, fadlan.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Sagaal\" mean?",
        "questionFr": "Que veut dire « Sagaal » ?",
        "correctAnswer": "Nine",
        "options": [
          "Nine",
          "Six",
          "Eight",
          "Ten"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Neuf",
          "Six",
          "Huit",
          "Dix"
        ],
        "explain": "\"Sagaal\" = Nine.",
        "explainFr": "« Sagaal » = Neuf."
      },
      {
        "id": "so-k3a4-q7",
        "type": "multiple-choice",
        "question": "What does \"Toban\" mean?",
        "questionFr": "Que veut dire « Toban » ?",
        "correctAnswer": "Ten",
        "options": [
          "Ten",
          "Nine",
          "Seven",
          "Count"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Dix",
          "Neuf",
          "Sept",
          "Compte"
        ],
        "explain": "\"Toban\" = Ten.",
        "explainFr": "« Toban » = Dix."
      },
      {
        "id": "so-k3a4-q8",
        "type": "multiple-choice",
        "question": "Cabdi asks: \"Afar moos ayaan rabaa.\" Give the right number.",
        "questionFr": "Cabdi demande : « Afar moos ayaan rabaa. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Afar\" = four.",
        "explainFr": "« Afar » = quatre.",
        "act": {
          "scene": "food",
          "line": "Afar moos ayaan rabaa.",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Tiri\" mean?",
        "questionFr": "Que veut dire « Tiri » ?",
        "correctAnswer": "Count",
        "options": [
          "Seven",
          "Count",
          "Ten",
          "Nine"
        ],
        "correctAnswerFr": "Compte",
        "optionsFr": [
          "Sept",
          "Compte",
          "Dix",
          "Neuf"
        ],
        "explain": "\"Tiri\" = Count.",
        "explainFr": "« Tiri » = Compte."
      },
      {
        "id": "so-k3a4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Somali?",
        "questionFr": "Comment dit-on « Six » en somali ?",
        "correctAnswer": "Lix",
        "options": [
          "Tiri",
          "Siddeed",
          "Sagaal",
          "Lix"
        ],
        "explain": "\"Lix\" = Six.",
        "explainFr": "« Lix » = Six."
      },
      {
        "id": "so-k3a4-q11",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Shan saxan i keen.\" Give the right number.",
        "questionFr": "Hodan demande : « Shan saxan i keen. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Five plates for the family dinner: shan saxan.",
        "explainFr": "Cinq assiettes pour le dîner : shan saxan.",
        "act": {
          "scene": "kitchen",
          "line": "Shan saxan i keen.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "so-k3a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Somali?",
        "questionFr": "Comment dit-on « Huit » en somali ?",
        "correctAnswer": "Siddeed",
        "options": [
          "Siddeed",
          "Sagaal",
          "Toddoba",
          "Tiri"
        ],
        "explain": "\"Siddeed\" = Eight.",
        "explainFr": "« Siddeed » = Huit."
      },
      {
        "id": "so-k3a4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Somali?",
        "questionFr": "Comment dit-on « Sept » en somali ?",
        "correctAnswer": "Toddoba",
        "options": [
          "Toddoba",
          "Lix",
          "Tiri",
          "Siddeed"
        ],
        "explain": "\"Toddoba\" = Seven.",
        "explainFr": "« Toddoba » = Sept."
      },
      {
        "id": "so-k3a4-q14",
        "type": "multiple-choice",
        "question": "Awoowe Nuur asks: \"Lix moos i sii.\" Give the right number.",
        "questionFr": "Awoowe Nuur demande : « Lix moos i sii. » Donne le bon nombre.",
        "correctAnswer": "6",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "explain": "\"Lix\" = six.",
        "explainFr": "« Lix » = six.",
        "act": {
          "scene": "food",
          "line": "Lix moos i sii.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3a4-q15",
        "type": "type-answer",
        "question": "Type \"Six\" in Somali",
        "questionFr": "Écris « Six » en somali",
        "correctAnswer": "Lix",
        "explain": "\"Lix\" = Six.",
        "explainFr": "« Lix » = Six."
      },
      {
        "id": "so-k3a4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Count\" in Somali?",
        "questionFr": "Comment dit-on « Compte » en somali ?",
        "correctAnswer": "Tiri",
        "options": [
          "Toddoba",
          "Toban",
          "Tiri",
          "Sagaal"
        ],
        "explain": "\"Tiri\" = Count.",
        "explainFr": "« Tiri » = Compte."
      },
      {
        "id": "so-k3a4-q17",
        "type": "multiple-choice",
        "question": "Cabdi asks: \"Toddoba moos, ilmahayga!\" Give the right number.",
        "questionFr": "Cabdi demande : « Toddoba moos, ilmahayga! » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "\"Toddoba\" = seven.",
        "explainFr": "« Toddoba » = sept.",
        "act": {
          "scene": "food",
          "line": "Toddoba moos, ilmahayga!",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Somali?",
        "questionFr": "Comment dit-on « Neuf » en somali ?",
        "correctAnswer": "Sagaal",
        "options": [
          "Lix",
          "Sagaal",
          "Toddoba",
          "Siddeed"
        ],
        "explain": "\"Sagaal\" = Nine.",
        "explainFr": "« Sagaal » = Neuf."
      },
      {
        "id": "so-k3a4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Somali?",
        "questionFr": "Comment dit-on « Dix » en somali ?",
        "correctAnswer": "Toban",
        "options": [
          "Sagaal",
          "Toban",
          "Lix",
          "Siddeed"
        ],
        "explain": "\"Toban\" = Ten.",
        "explainFr": "« Toban » = Dix."
      },
      {
        "id": "so-k3a4-q20",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Toban moos, fadlan.\" Give the right number.",
        "questionFr": "Hodan demande : « Toban moos, fadlan. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Toban\" = ten. You can count to ten!",
        "explainFr": "« Toban » = dix. Tu sais compter jusqu'à dix !",
        "act": {
          "scene": "food",
          "line": "Toban moos, fadlan.",
          "npc": "woman",
          "count": "plantain"
        }
      }
    ]
  },
  {
    "id": "so-k3a-5",
    "stageId": "somali-stage-3",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the school chest",
    "titleFr": "Révision : le coffre de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3a5-q1",
        "type": "multiple-choice",
        "question": "What does \"Toddoba\" mean?",
        "questionFr": "Que veut dire « Toddoba » ?",
        "correctAnswer": "Seven",
        "options": [
          "Eight",
          "Seven",
          "Six",
          "Count"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Huit",
          "Sept",
          "Six",
          "Compte"
        ],
        "explain": "\"Toddoba\" = Seven.",
        "explainFr": "« Toddoba » = Sept."
      },
      {
        "id": "so-k3a5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Somali?",
        "questionFr": "Comment dit-on « Sel » en somali ?",
        "correctAnswer": "Cusbo",
        "options": [
          "Jiko",
          "Kaalay wax cun",
          "Dab",
          "Cusbo"
        ],
        "explain": "\"Cusbo\" = Salt.",
        "explainFr": "« Cusbo » = Sel."
      },
      {
        "id": "so-k3a5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Banana\" in Somali?",
        "questionFr": "Comment dit-on « Banane » en somali ?",
        "correctAnswer": "Moos",
        "options": [
          "Galley",
          "Cunto",
          "Lacag",
          "Moos"
        ],
        "explain": "\"Moos\" = banana: bananas grow along the rivers of the south, near Marka.",
        "explainFr": "« Moos » = banane : on en cultive le long des fleuves du sud, près de Marka."
      },
      {
        "id": "so-k3a5-q4",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Cusbo i keen.\"",
        "questionFr": "Fais ce que demande Hodan : « Cusbo i keen. »",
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
        "explain": "\"Cusbo\" = salt.",
        "explainFr": "« Cusbo » = sel.",
        "act": {
          "scene": "kitchen",
          "line": "Cusbo i keen.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3a5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Plate, dish\" in Somali?",
        "questionFr": "Comment dit-on « Assiette, plat » en somali ?",
        "correctAnswer": "Saxan",
        "options": [
          "Cuntadu way bislaatay",
          "Saxan",
          "Cusbo",
          "Jiko"
        ],
        "explain": "\"Saxan\" = Plate, dish.",
        "explainFr": "« Saxan » = Assiette, plat."
      },
      {
        "id": "so-k3a5-q6",
        "type": "multiple-choice",
        "question": "What does \"Basbaas\" mean?",
        "questionFr": "Que veut dire « Basbaas » ?",
        "correctAnswer": "Hot pepper",
        "options": [
          "Corn, maize",
          "Hot pepper",
          "Money",
          "Banana"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Maïs",
          "Piment",
          "Argent",
          "Banane"
        ],
        "explain": "\"Basbaas\" = Hot pepper.",
        "explainFr": "« Basbaas » = Piment."
      },
      {
        "id": "so-k3a5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Board\" in Somali?",
        "questionFr": "Comment dit-on « Tableau » en somali ?",
        "correctAnswer": "Sabuurad",
        "options": [
          "Buug",
          "Macallin",
          "Sabuurad",
          "Arday"
        ],
        "explain": "\"Sabuurad\" = Board.",
        "explainFr": "« Sabuurad » = Tableau."
      },
      {
        "id": "so-k3a5-q8",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Lacagta qaado.\"",
        "questionFr": "Fais ce que demande Hodan : « Lacagta qaado. »",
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
        "explain": "\"Lacagta qaado\" = take the money.",
        "explainFr": "« Lacagta qaado » = prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Lacagta qaado.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "so-k3a5-q9",
        "type": "multiple-choice",
        "question": "What does \"Dab\" mean?",
        "questionFr": "Que veut dire « Dab » ?",
        "correctAnswer": "Fire",
        "options": [
          "Firewood",
          "Salt",
          "Come and eat",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Bois de chauffe",
          "Sel",
          "Viens manger",
          "Feu"
        ],
        "explain": "\"Dab\" = Fire.",
        "explainFr": "« Dab » = Feu."
      },
      {
        "id": "so-k3a5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Somali?",
        "questionFr": "Comment dit-on « Bois de chauffe » en somali ?",
        "correctAnswer": "Xaabo",
        "options": [
          "Jiko",
          "Xaabo",
          "Dab",
          "Cusbo"
        ],
        "explain": "\"Xaabo\" = Firewood.",
        "explainFr": "« Xaabo » = Bois de chauffe."
      },
      {
        "id": "so-k3a5-q11",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Laba moos i sii.\" Give the right number.",
        "questionFr": "Hodan demande : « Laba moos i sii. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Laba moos = two bananas. The number comes first, the thing stays as it is.",
        "explainFr": "Laba moos = deux bananes. Le nombre vient d'abord, la chose ne change pas.",
        "act": {
          "scene": "food",
          "line": "Laba moos i sii.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3a5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Somali?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en somali ?",
        "correctAnswer": "Waa imisa?",
        "options": [
          "Cunto",
          "Iibi",
          "Waa imisa?",
          "Moos"
        ],
        "explain": "\"Waa imisa?\" = it is how much?",
        "explainFr": "« Waa imisa ? » = c'est combien ?"
      },
      {
        "id": "so-k3a5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Count\" in Somali?",
        "questionFr": "Comment dit-on « Compte » en somali ?",
        "correctAnswer": "Tiri",
        "options": [
          "Toddoba",
          "Toban",
          "Tiri",
          "Sagaal"
        ],
        "explain": "\"Tiri\" = Count.",
        "explainFr": "« Tiri » = Compte."
      },
      {
        "id": "so-k3a5-q14",
        "type": "multiple-choice",
        "question": "What does \"Lacag\" mean?",
        "questionFr": "Que veut dire « Lacag » ?",
        "correctAnswer": "Money",
        "options": [
          "Banana",
          "Sell",
          "How much is it?",
          "Money"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Banane",
          "Vends",
          "Combien ça coûte ?",
          "Argent"
        ],
        "explain": "\"Lacag\" = Money.",
        "explainFr": "« Lacag » = Argent."
      },
      {
        "id": "so-k3a5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Somali?",
        "questionFr": "Comment dit-on « Enseignant(e) » en somali ?",
        "correctAnswer": "Macallin",
        "options": [
          "Arday",
          "Boorso",
          "Fasal",
          "Macallin"
        ],
        "explain": "\"Macallin\" = a (man) teacher; \"macallimad\" = a woman teacher.",
        "explainFr": "« Macallin » = un enseignant ; « macallimad » = une enseignante."
      },
      {
        "id": "so-k3a5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Somali?",
        "questionFr": "Comment dit-on « Dix » en somali ?",
        "correctAnswer": "Toban",
        "options": [
          "Sagaal",
          "Toban",
          "Lix",
          "Siddeed"
        ],
        "explain": "\"Toban\" = Ten.",
        "explainFr": "« Toban » = Dix."
      },
      {
        "id": "so-k3a5-q17",
        "type": "multiple-choice",
        "question": "What does \"Fasal\" mean?",
        "questionFr": "Que veut dire « Fasal » ?",
        "correctAnswer": "Class, classroom",
        "options": [
          "School",
          "Board",
          "Class, classroom",
          "Teacher"
        ],
        "correctAnswerFr": "Classe",
        "optionsFr": [
          "École",
          "Tableau",
          "Classe",
          "Enseignant(e)"
        ],
        "explain": "\"Fasal\" = Class, classroom.",
        "explainFr": "« Fasal » = Classe."
      },
      {
        "id": "so-k3a5-q18",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Boorsadaada qaado.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Boorsadaada qaado. »",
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
        "explain": "\"Qaado\" = take, \"boorsadaada\" = your bag.",
        "explainFr": "« Qaado » = prends, « boorsadaada » = ton sac.",
        "act": {
          "scene": "school",
          "line": "Boorsadaada qaado."
        }
      },
      {
        "id": "so-k3a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Somali?",
        "questionFr": "Comment dit-on « Livre » en somali ?",
        "correctAnswer": "Buug",
        "options": [
          "Buug",
          "Fasal",
          "Macallin",
          "Arday"
        ],
        "explain": "\"Buug\" comes from English \"book\"; the old word is \"kitaab\".",
        "explainFr": "« Buug » vient de l'anglais « book » ; le mot ancien est « kitaab »."
      },
      {
        "id": "so-k3a5-q20",
        "type": "type-answer",
        "question": "Type \"Six\" in Somali",
        "questionFr": "Écris « Six » en somali",
        "correctAnswer": "Lix",
        "explain": "\"Lix\" = Six.",
        "explainFr": "« Lix » = Six."
      }
    ]
  },
  {
    "id": "so-k3a-6",
    "stageId": "somali-stage-3",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "School, stall and home: a full day",
    "titleFr": "L'école, l'étal et la maison : une journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3a6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kaca! Subax wanaagsan!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kaca! Subax wanaagsan! »",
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
          "line": "Kaca! Subax wanaagsan!"
        }
      },
      {
        "id": "so-k3a6-q2",
        "type": "multiple-choice",
        "question": "What does \"Kaalay wax cun\" mean?",
        "questionFr": "Que veut dire « Kaalay wax cun » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "Salt",
          "Kitchen",
          "The food is cooked",
          "Come and eat"
        ],
        "correctAnswerFr": "Viens manger",
        "optionsFr": [
          "Sel",
          "Cuisine",
          "Le repas est cuit",
          "Viens manger"
        ],
        "explain": "\"Kaalay wax cun\" = come, eat something: the call to every meal.",
        "explainFr": "« Kaalay wax cun » = viens manger quelque chose : l'appel à chaque repas."
      },
      {
        "id": "so-k3a6-q3",
        "type": "multiple-choice",
        "question": "What does \"Galley\" mean?",
        "questionFr": "Que veut dire « Galley » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "How much is it?",
          "Food",
          "Money",
          "Corn, maize"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Combien ça coûte ?",
          "Nourriture",
          "Argent",
          "Maïs"
        ],
        "explain": "\"Galley\" = maize: roasted cobs are a street snack.",
        "explainFr": "« Galley » = maïs : grillé, c'est un en-cas de rue."
      },
      {
        "id": "so-k3a6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Buuggaaga fur.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Buuggaaga fur. »",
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
          "line": "Buuggaaga fur."
        }
      },
      {
        "id": "so-k3a6-q5",
        "type": "type-answer",
        "question": "Type \"Six\" in Somali",
        "questionFr": "Écris « Six » en somali",
        "correctAnswer": "Lix",
        "explain": "\"Lix\" = Six.",
        "explainFr": "« Lix » = Six."
      },
      {
        "id": "so-k3a6-q6",
        "type": "multiple-choice",
        "question": "What does \"Siddeed\" mean?",
        "questionFr": "Que veut dire « Siddeed » ?",
        "correctAnswer": "Eight",
        "options": [
          "Seven",
          "Eight",
          "Six",
          "Ten"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Sept",
          "Huit",
          "Six",
          "Dix"
        ],
        "explain": "\"Siddeed\" = Eight.",
        "explainFr": "« Siddeed » = Huit."
      },
      {
        "id": "so-k3a6-q7",
        "type": "multiple-choice",
        "question": "Do what Cabdi asks: \"Galley i sii.\"",
        "questionFr": "Fais ce que demande Cabdi : « Galley i sii. »",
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
        "explain": "After school, at Hodan's stall.",
        "explainFr": "Après l'école, à l'étal de Hodan.",
        "act": {
          "scene": "food",
          "line": "Galley i sii.",
          "npc": "ugo"
        }
      },
      {
        "id": "so-k3a6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Somali?",
        "questionFr": "Comment dit-on « Dix » en somali ?",
        "correctAnswer": "Toban",
        "options": [
          "Sagaal",
          "Toban",
          "Lix",
          "Siddeed"
        ],
        "explain": "\"Toban\" = Ten.",
        "explainFr": "« Toban » = Dix."
      },
      {
        "id": "so-k3a6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Somali?",
        "questionFr": "Comment dit-on « Bois de chauffe » en somali ?",
        "correctAnswer": "Xaabo",
        "options": [
          "Jiko",
          "Xaabo",
          "Dab",
          "Cusbo"
        ],
        "explain": "\"Xaabo\" = Firewood.",
        "explainFr": "« Xaabo » = Bois de chauffe."
      },
      {
        "id": "so-k3a6-q10",
        "type": "multiple-choice",
        "question": "Do what Cabdi asks: \"Lacagta qaado.\"",
        "questionFr": "Fais ce que demande Cabdi : « Lacagta qaado. »",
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
          "line": "Lacagta qaado.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "so-k3a6-q11",
        "type": "multiple-choice",
        "question": "What does \"Fasal\" mean?",
        "questionFr": "Que veut dire « Fasal » ?",
        "correctAnswer": "Class, classroom",
        "options": [
          "School",
          "Board",
          "Class, classroom",
          "Teacher"
        ],
        "correctAnswerFr": "Classe",
        "optionsFr": [
          "École",
          "Tableau",
          "Classe",
          "Enseignant(e)"
        ],
        "explain": "\"Fasal\" = Class, classroom.",
        "explainFr": "« Fasal » = Classe."
      },
      {
        "id": "so-k3a6-q12",
        "type": "multiple-choice",
        "question": "Awoowe Nuur asks: \"Saddex moos i sii.\" Give the right number.",
        "questionFr": "Awoowe Nuur demande : « Saddex moos i sii. » Donne le bon nombre.",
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
          "line": "Saddex moos i sii.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3a6-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Somali?",
        "questionFr": "Comment dit-on « Sac » en somali ?",
        "correctAnswer": "Boorso",
        "options": [
          "Boorso",
          "Buug",
          "Arday",
          "Sabuurad"
        ],
        "explain": "\"Boorso\" = Bag.",
        "explainFr": "« Boorso » = Sac."
      },
      {
        "id": "so-k3a6-q14",
        "type": "multiple-choice",
        "question": "What does \"Cusbo\" mean?",
        "questionFr": "Que veut dire « Cusbo » ?",
        "correctAnswer": "Salt",
        "options": [
          "Come and eat",
          "Plate, dish",
          "Salt",
          "The food is cooked"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Viens manger",
          "Assiette, plat",
          "Sel",
          "Le repas est cuit"
        ],
        "explain": "\"Cusbo\" = Salt.",
        "explainFr": "« Cusbo » = Sel."
      },
      {
        "id": "so-k3a6-q15",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Xaabo i keen.\"",
        "questionFr": "Fais ce que demande Hodan : « Xaabo i keen. »",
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
          "line": "Xaabo i keen.",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3a6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Somali?",
        "questionFr": "Comment dit-on « Sept » en somali ?",
        "correctAnswer": "Toddoba",
        "options": [
          "Toddoba",
          "Lix",
          "Tiri",
          "Siddeed"
        ],
        "explain": "\"Toddoba\" = Seven.",
        "explainFr": "« Toddoba » = Sept."
      },
      {
        "id": "so-k3a6-q17",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Afar baan nahay. Afar saxan i keen.\" Give the right number.",
        "questionFr": "Hodan demande : « Afar baan nahay. Afar saxan i keen. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Afar baan nahay\" = we are four.",
        "explainFr": "« Afar baan nahay » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Afar baan nahay. Afar saxan i keen.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "so-k3a6-q18",
        "type": "multiple-choice",
        "question": "What does \"Saxan\" mean?",
        "questionFr": "Que veut dire « Saxan » ?",
        "correctAnswer": "Plate, dish",
        "options": [
          "Come and eat",
          "Fire",
          "Plate, dish",
          "Kitchen"
        ],
        "correctAnswerFr": "Assiette, plat",
        "optionsFr": [
          "Viens manger",
          "Feu",
          "Assiette, plat",
          "Cuisine"
        ],
        "explain": "\"Saxan\" = Plate, dish.",
        "explainFr": "« Saxan » = Assiette, plat."
      },
      {
        "id": "so-k3a6-q19",
        "type": "multiple-choice",
        "question": "What does \"Buug\" mean?",
        "questionFr": "Que veut dire « Buug » ?",
        "correctAnswer": "Book",
        "options": [
          "Class, classroom",
          "School",
          "Pupil, student",
          "Book"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Classe",
          "École",
          "Élève",
          "Livre"
        ],
        "explain": "\"Buug\" comes from English \"book\"; the old word is \"kitaab\".",
        "explainFr": "« Buug » vient de l'anglais « book » ; le mot ancien est « kitaab »."
      },
      {
        "id": "so-k3a6-q20",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Kaalay wax cun! Qaado, fadhiiso.\"",
        "questionFr": "Fais ce que demande Hodan : « Kaalay wax cun! Qaado, fadhiiso. »",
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
          "line": "Kaalay wax cun! Qaado, fadhiiso.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "so-k3a-7",
    "stageId": "somali-stage-3",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The school test",
    "titleFr": "L'épreuve de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3a7-q1",
        "type": "multiple-choice",
        "question": "The school test. The teacher: \"Kow ilaa toban tiri.\" What must you do?",
        "questionFr": "L'épreuve de l'école. L'enseignant : « Kow ilaa toban tiri. » Que dois-tu faire ?",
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
        "explain": "\"Tiri\" = count, \"kow ilaa toban\" = one to ten.",
        "explainFr": "« Tiri » = compte, « kow ilaa toban » = de un à dix.",
        "talk": {
          "who": "elder",
          "line": "Kow ilaa toban tiri.",
          "reply": "Waa fiican!"
        }
      },
      {
        "id": "so-k3a7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Somali?",
        "questionFr": "Comment dit-on « Enseignant(e) » en somali ?",
        "correctAnswer": "Macallin",
        "options": [
          "Arday",
          "Boorso",
          "Fasal",
          "Macallin"
        ],
        "explain": "\"Macallin\" = a (man) teacher; \"macallimad\" = a woman teacher.",
        "explainFr": "« Macallin » = un enseignant ; « macallimad » = une enseignante."
      },
      {
        "id": "so-k3a7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Somali?",
        "questionFr": "Comment dit-on « Huit » en somali ?",
        "correctAnswer": "Siddeed",
        "options": [
          "Siddeed",
          "Sagaal",
          "Toddoba",
          "Tiri"
        ],
        "explain": "\"Siddeed\" = Eight.",
        "explainFr": "« Siddeed » = Huit."
      },
      {
        "id": "so-k3a7-m3",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kaca! Subax wanaagsan!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kaca! Subax wanaagsan! »",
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
          "line": "Kaca! Subax wanaagsan!"
        }
      },
      {
        "id": "so-k3a7-m4",
        "type": "multiple-choice",
        "question": "What does \"Moos\" mean?",
        "questionFr": "Que veut dire « Moos » ?",
        "correctAnswer": "Banana",
        "options": [
          "Sell",
          "How much is it?",
          "Banana",
          "Hot pepper"
        ],
        "correctAnswerFr": "Banane",
        "optionsFr": [
          "Vends",
          "Combien ça coûte ?",
          "Banane",
          "Piment"
        ],
        "explain": "\"Moos\" = banana: bananas grow along the rivers of the south, near Marka.",
        "explainFr": "« Moos » = banane : on en cultive le long des fleuves du sud, près de Marka."
      },
      {
        "id": "so-k3a7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Somali?",
        "questionFr": "Comment dit-on « Sel » en somali ?",
        "correctAnswer": "Cusbo",
        "options": [
          "Jiko",
          "Kaalay wax cun",
          "Dab",
          "Cusbo"
        ],
        "explain": "\"Cusbo\" = Salt.",
        "explainFr": "« Cusbo » = Sel."
      },
      {
        "id": "so-k3a7-m6",
        "type": "multiple-choice",
        "question": "What does \"Basbaas\" mean?",
        "questionFr": "Que veut dire « Basbaas » ?",
        "correctAnswer": "Hot pepper",
        "options": [
          "Corn, maize",
          "Hot pepper",
          "Money",
          "Banana"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Maïs",
          "Piment",
          "Argent",
          "Banane"
        ],
        "explain": "\"Basbaas\" = Hot pepper.",
        "explainFr": "« Basbaas » = Piment."
      },
      {
        "id": "so-k3a7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Somali?",
        "questionFr": "Comment dit-on « Bois de chauffe » en somali ?",
        "correctAnswer": "Xaabo",
        "options": [
          "Jiko",
          "Xaabo",
          "Dab",
          "Cusbo"
        ],
        "explain": "\"Xaabo\" = Firewood.",
        "explainFr": "« Xaabo » = Bois de chauffe."
      },
      {
        "id": "so-k3a7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Somali?",
        "questionFr": "Comment dit-on « Cuisine » en somali ?",
        "correctAnswer": "Jiko",
        "options": [
          "Kaalay wax cun",
          "Xaabo",
          "Jiko",
          "Cusbo"
        ],
        "explain": "\"Jiko\" = Kitchen.",
        "explainFr": "« Jiko » = Cuisine."
      },
      {
        "id": "so-k3a7-m9",
        "type": "multiple-choice",
        "question": "What does \"Dugsi\" mean?",
        "questionFr": "Que veut dire « Dugsi » ?",
        "correctAnswer": "School",
        "options": [
          "School",
          "Teacher",
          "Board",
          "Class, classroom"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "École",
          "Enseignant(e)",
          "Tableau",
          "Classe"
        ],
        "explain": "\"Dugsi\" = School.",
        "explainFr": "« Dugsi » = École."
      },
      {
        "id": "so-k3a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Pupil, student\" in Somali?",
        "questionFr": "Comment dit-on « Élève » en somali ?",
        "correctAnswer": "Arday",
        "options": [
          "Arday",
          "Macallin",
          "Buug",
          "Dugsi"
        ],
        "explain": "\"Arday\" = Pupil, student.",
        "explainFr": "« Arday » = Élève."
      },
      {
        "id": "so-k3a7-m11",
        "type": "type-answer",
        "question": "Type \"Six\" in Somali",
        "questionFr": "Écris « Six » en somali",
        "correctAnswer": "Lix",
        "explain": "\"Lix\" = Six.",
        "explainFr": "« Lix » = Six."
      },
      {
        "id": "so-k3a7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Somali?",
        "questionFr": "Comment dit-on « Dix » en somali ?",
        "correctAnswer": "Toban",
        "options": [
          "Sagaal",
          "Toban",
          "Lix",
          "Siddeed"
        ],
        "explain": "\"Toban\" = Ten.",
        "explainFr": "« Toban » = Dix."
      },
      {
        "id": "so-k3a7-m13",
        "type": "multiple-choice",
        "question": "Do what Cabdi asks: \"Galley i sii.\"",
        "questionFr": "Fais ce que demande Cabdi : « Galley i sii. »",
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
        "explain": "After school, at Hodan's stall.",
        "explainFr": "Après l'école, à l'étal de Hodan.",
        "act": {
          "scene": "food",
          "line": "Galley i sii.",
          "npc": "ugo"
        }
      },
      {
        "id": "so-k3a7-m14",
        "type": "multiple-choice",
        "question": "What does \"Macallin\" mean?",
        "questionFr": "Que veut dire « Macallin » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Class, classroom",
          "Book",
          "Teacher",
          "School"
        ],
        "correctAnswerFr": "Enseignant(e)",
        "optionsFr": [
          "Classe",
          "Livre",
          "Enseignant(e)",
          "École"
        ],
        "explain": "\"Macallin\" = a (man) teacher; \"macallimad\" = a woman teacher.",
        "explainFr": "« Macallin » = un enseignant ; « macallimad » = une enseignante."
      },
      {
        "id": "so-k3a7-m15",
        "type": "multiple-choice",
        "question": "What does \"Waa imisa?\" mean?",
        "questionFr": "Que veut dire « Waa imisa? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Money",
          "How much is it?",
          "Hot pepper",
          "Sell"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Argent",
          "Combien ça coûte ?",
          "Piment",
          "Vends"
        ],
        "explain": "\"Waa imisa?\" = it is how much?",
        "explainFr": "« Waa imisa ? » = c'est combien ?"
      },
      {
        "id": "so-k3a7-m16",
        "type": "multiple-choice",
        "question": "What does \"Siddeed\" mean?",
        "questionFr": "Que veut dire « Siddeed » ?",
        "correctAnswer": "Eight",
        "options": [
          "Seven",
          "Eight",
          "Six",
          "Ten"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Sept",
          "Huit",
          "Six",
          "Dix"
        ],
        "explain": "\"Siddeed\" = Eight.",
        "explainFr": "« Siddeed » = Huit."
      },
      {
        "id": "so-k3a7-m17",
        "type": "multiple-choice",
        "question": "What does \"Kaalay wax cun\" mean?",
        "questionFr": "Que veut dire « Kaalay wax cun » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "Salt",
          "Kitchen",
          "The food is cooked",
          "Come and eat"
        ],
        "correctAnswerFr": "Viens manger",
        "optionsFr": [
          "Sel",
          "Cuisine",
          "Le repas est cuit",
          "Viens manger"
        ],
        "explain": "\"Kaalay wax cun\" = come, eat something: the call to every meal.",
        "explainFr": "« Kaalay wax cun » = viens manger quelque chose : l'appel à chaque repas."
      },
      {
        "id": "so-k3a7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Banana\" in Somali?",
        "questionFr": "Comment dit-on « Banane » en somali ?",
        "correctAnswer": "Moos",
        "options": [
          "Galley",
          "Cunto",
          "Lacag",
          "Moos"
        ],
        "explain": "\"Moos\" = banana: bananas grow along the rivers of the south, near Marka.",
        "explainFr": "« Moos » = banane : on en cultive le long des fleuves du sud, près de Marka."
      },
      {
        "id": "so-k3a7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Arday wanaagsan baad tahay!\" What are you?",
        "questionFr": "L'enseignant : « Arday wanaagsan baad tahay ! » Que es-tu ?",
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
        "explain": "\"Arday wanaagsan\" = a good student: your title for this stage!",
        "explainFr": "« Arday wanaagsan » = un bon élève : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Arday wanaagsan baad tahay!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "so-k3b-1",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Akhri, qor: read and write",
    "titleFr": "Akhri, qor : lire et écrire",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3b1-q1",
        "type": "multiple-choice",
        "question": "The teacher says \"Buugga akhri.\" What must you do?",
        "questionFr": "L'enseignant dit « Buugga akhri. » Que dois-tu faire ?",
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
        ],
        "explain": "\"Akhri\" = read; \"buugga\" = the book.",
        "explainFr": "« Akhri » = lis ; « buugga » = le livre."
      },
      {
        "id": "so-k3b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Akhri\" mean?",
        "questionFr": "Que veut dire « Akhri » ?",
        "correctAnswer": "Read",
        "options": [
          "Teach; learn (baro)",
          "Read",
          "Letter (of the alphabet)",
          "Pen, pencil"
        ],
        "correctAnswerFr": "Lis",
        "optionsFr": [
          "Enseigne ; apprends (baro)",
          "Lis",
          "Lettre (de l'alphabet)",
          "Stylo, crayon"
        ],
        "explain": "\"Akhri\" = Read.",
        "explainFr": "« Akhri » = Lis."
      },
      {
        "id": "so-k3b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Qor\" mean?",
        "questionFr": "Que veut dire « Qor » ?",
        "correctAnswer": "Write",
        "options": [
          "Pen, pencil",
          "Letter (of the alphabet)",
          "Write",
          "Read"
        ],
        "correctAnswerFr": "Écris",
        "optionsFr": [
          "Stylo, crayon",
          "Lettre (de l'alphabet)",
          "Écris",
          "Lis"
        ],
        "explain": "\"Qor\" = Write.",
        "explainFr": "« Qor » = Écris."
      },
      {
        "id": "so-k3b1-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Buuggaaga fur, akhri.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Buuggaaga fur, akhri. »",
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
          "line": "Buuggaaga fur, akhri."
        }
      },
      {
        "id": "so-k3b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Bar\" mean?",
        "questionFr": "Que veut dire « Bar » ?",
        "correctAnswer": "Teach; learn (baro)",
        "options": [
          "Pen, pencil",
          "Read",
          "Lesson",
          "Teach; learn (baro)"
        ],
        "correctAnswerFr": "Enseigne ; apprends (baro)",
        "optionsFr": [
          "Stylo, crayon",
          "Lis",
          "Leçon",
          "Enseigne ; apprends (baro)"
        ],
        "explain": "\"Bar\" = teach; \"baro\" = learn..",
        "explainFr": "« Bar » = enseigner ; « baro » = apprendre."
      },
      {
        "id": "so-k3b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Xaraf\" mean?",
        "questionFr": "Que veut dire « Xaraf » ?",
        "correctAnswer": "Letter (of the alphabet)",
        "options": [
          "Write",
          "Letter (of the alphabet)",
          "Lesson",
          "Pen, pencil"
        ],
        "correctAnswerFr": "Lettre (de l'alphabet)",
        "optionsFr": [
          "Écris",
          "Lettre (de l'alphabet)",
          "Leçon",
          "Stylo, crayon"
        ],
        "explain": "\"Xaraf\" = Letter (of the alphabet).",
        "explainFr": "« Xaraf » = Lettre (de l'alphabet)."
      },
      {
        "id": "so-k3b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Qalin\" mean?",
        "questionFr": "Que veut dire « Qalin » ?",
        "correctAnswer": "Pen, pencil",
        "options": [
          "Teach; learn (baro)",
          "Write",
          "Pen, pencil",
          "Letter (of the alphabet)"
        ],
        "correctAnswerFr": "Stylo, crayon",
        "optionsFr": [
          "Enseigne ; apprends (baro)",
          "Écris",
          "Stylo, crayon",
          "Lettre (de l'alphabet)"
        ],
        "explain": "\"Qalin\" = Pen, pencil.",
        "explainFr": "« Qalin » = Stylo, crayon."
      },
      {
        "id": "so-k3b1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Magacaaga qor.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Magacaaga qor. »",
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
        "explain": "\"Magacaaga qor\" = write your name.",
        "explainFr": "« Magacaaga qor » = écris ton nom.",
        "act": {
          "scene": "school",
          "line": "Magacaaga qor.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "so-k3b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Cashar\" mean?",
        "questionFr": "Que veut dire « Cashar » ?",
        "correctAnswer": "Lesson",
        "options": [
          "Lesson",
          "Pen, pencil",
          "Teach; learn (baro)",
          "Read"
        ],
        "correctAnswerFr": "Leçon",
        "optionsFr": [
          "Leçon",
          "Stylo, crayon",
          "Enseigne ; apprends (baro)",
          "Lis"
        ],
        "explain": "\"Cashar\" = Lesson.",
        "explainFr": "« Cashar » = Leçon."
      },
      {
        "id": "so-k3b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Lesson\" in Somali?",
        "questionFr": "Comment dit-on « Leçon » en somali ?",
        "correctAnswer": "Cashar",
        "options": [
          "Akhri",
          "Cashar",
          "Xaraf",
          "Qor"
        ],
        "explain": "\"Cashar\" = Lesson.",
        "explainFr": "« Cashar » = Leçon."
      },
      {
        "id": "so-k3b1-q11",
        "type": "type-answer",
        "question": "Type \"Write\" in Somali",
        "questionFr": "Écris « Écris » en somali",
        "correctAnswer": "Qor",
        "explain": "\"Qor\" = Write.",
        "explainFr": "« Qor » = Écris."
      },
      {
        "id": "so-k3b1-q12",
        "type": "multiple-choice",
        "question": "Hodan: \"Af Soomaali ayaan baranayaa.\" What is she doing?",
        "questionFr": "Hodan : « Af Soomaali ayaan baranayaa. » Que fait-elle ?",
        "correctAnswer": "Learning Somali",
        "options": [
          "Learning Somali",
          "Cooking",
          "Selling maize",
          "Sleeping"
        ],
        "correctAnswerFr": "Elle apprend le somali",
        "optionsFr": [
          "Elle apprend le somali",
          "Elle cuisine",
          "Elle vend du maïs",
          "Elle dort"
        ],
        "explain": "\"Af Soomaali\" = the Somali language (af = mouth, language); \"baranayaa\" = I am learning.",
        "explainFr": "« Af Soomaali » = la langue somalie (af = bouche, langue) ; « baranayaa » = j'apprends.",
        "talk": {
          "who": "ada",
          "line": "Af Soomaali ayaan baranayaa!",
          "wave": true
        }
      },
      {
        "id": "so-k3b1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Pen, pencil\" in Somali?",
        "questionFr": "Comment dit-on « Stylo, crayon » en somali ?",
        "correctAnswer": "Qalin",
        "options": [
          "Qor",
          "Qalin",
          "Akhri",
          "Cashar"
        ],
        "explain": "\"Qalin\" = Pen, pencil.",
        "explainFr": "« Qalin » = Stylo, crayon."
      },
      {
        "id": "so-k3b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Teach; learn (baro)\" in Somali?",
        "questionFr": "Comment dit-on « Enseigne ; apprends (baro) » en somali ?",
        "correctAnswer": "Bar",
        "options": [
          "Akhri",
          "Qalin",
          "Bar",
          "Xaraf"
        ],
        "explain": "\"Bar\" = teach; \"baro\" = learn..",
        "explainFr": "« Bar » = enseigner ; « baro » = apprendre."
      },
      {
        "id": "so-k3b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Somali?",
        "questionFr": "Comment dit-on « Écris » en somali ?",
        "correctAnswer": "Qor",
        "options": [
          "Xaraf",
          "Qalin",
          "Cashar",
          "Qor"
        ],
        "explain": "\"Qor\" = Write.",
        "explainFr": "« Qor » = Écris."
      },
      {
        "id": "so-k3b1-q16",
        "type": "multiple-choice",
        "question": "You need something to write with. What do you ask for?",
        "questionFr": "Il te faut de quoi écrire. Que demandes-tu ?",
        "correctAnswer": "Qalin",
        "options": [
          "Qalin",
          "Kubbad",
          "Moos",
          "Xaabo"
        ]
      },
      {
        "id": "so-k3b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Read\" in Somali?",
        "questionFr": "Comment dit-on « Lis » en somali ?",
        "correctAnswer": "Akhri",
        "options": [
          "Xaraf",
          "Qor",
          "Cashar",
          "Akhri"
        ],
        "explain": "\"Akhri\" = Read.",
        "explainFr": "« Akhri » = Lis."
      },
      {
        "id": "so-k3b1-q18",
        "type": "type-answer",
        "question": "Type \"Teach; learn (baro)\" in Somali",
        "questionFr": "Écris « Enseigne ; apprends (baro) » en somali",
        "correctAnswer": "Bar",
        "explain": "\"Bar\" = teach; \"baro\" = learn..",
        "explainFr": "« Bar » = enseigner ; « baro » = apprendre."
      },
      {
        "id": "so-k3b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Letter (of the alphabet)\" in Somali?",
        "questionFr": "Comment dit-on « Lettre (de l'alphabet) » en somali ?",
        "correctAnswer": "Xaraf",
        "options": [
          "Akhri",
          "Qor",
          "Xaraf",
          "Cashar"
        ],
        "explain": "\"Xaraf\" = Letter (of the alphabet).",
        "explainFr": "« Xaraf » = Lettre (de l'alphabet)."
      },
      {
        "id": "so-k3b1-q20",
        "type": "type-answer",
        "question": "Type \"Read\" in Somali",
        "questionFr": "Écris « Lis » en somali",
        "correctAnswer": "Akhri",
        "explain": "\"Akhri\" = Read.",
        "explainFr": "« Akhri » = Lis."
      }
    ]
  },
  {
    "id": "so-k3b-2",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Dhegeysta! Aamusa! Class commands",
    "titleFr": "Dhegeysta ! Aamusa ! Les ordres de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3b2-q1",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Aamusa!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Aamusa ! » Que veut-il ?",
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
        "id": "so-k3b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Dhegeysta\" mean?",
        "questionFr": "Que veut dire « Dhegeysta » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Listen (all of you)",
          "Sit down (all of you)",
          "Be quiet (all of you)",
          "Well done (all of you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Écoutez",
          "Asseyez-vous",
          "Taisez-vous",
          "Bravo (à tous)"
        ],
        "explain": "\"-a\" at the end = all of you: dhegayso = listen, dhegeysta = listen, everyone.",
        "explainFr": "« -a » à la fin = vous tous : dhegayso = écoute, dhegeysta = écoutez."
      },
      {
        "id": "so-k3b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Aamusa\" mean?",
        "questionFr": "Que veut dire « Aamusa » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Sit down (all of you)",
          "Well done (to one)",
          "Stand up (all of you)",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Asseyez-vous",
          "Bravo (à un seul)",
          "Levez-vous",
          "Taisez-vous"
        ],
        "explain": "\"Aamus\" = be silent; \"aamusa\" = be silent, all of you.",
        "explainFr": "« Aamus » = tais-toi ; « aamusa » = taisez-vous."
      },
      {
        "id": "so-k3b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Kaca\" mean?",
        "questionFr": "Que veut dire « Kaca » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Be quiet (all of you)",
          "Well done (to one)",
          "Stand up (all of you)",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Taisez-vous",
          "Bravo (à un seul)",
          "Levez-vous",
          "Écoutez"
        ],
        "explain": "\"Kaca\" = Stand up (all of you).",
        "explainFr": "« Kaca » = Levez-vous."
      },
      {
        "id": "so-k3b2-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kaca!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kaca! »",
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
          "line": "Kaca!"
        }
      },
      {
        "id": "so-k3b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Fadhiista\" mean?",
        "questionFr": "Que veut dire « Fadhiista » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Stand up (all of you)",
          "Well done (all of you)",
          "Sit down (all of you)",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Levez-vous",
          "Bravo (à tous)",
          "Asseyez-vous",
          "Taisez-vous"
        ],
        "explain": "\"Fadhiista\" = Sit down (all of you).",
        "explainFr": "« Fadhiista » = Asseyez-vous."
      },
      {
        "id": "so-k3b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Si fiican baad u samayseen\" mean?",
        "questionFr": "Que veut dire « Si fiican baad u samayseen » ?",
        "correctAnswer": "Well done (all of you)",
        "options": [
          "Well done (to one)",
          "Well done (all of you)",
          "Be quiet (all of you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Bravo (à tous)",
        "optionsFr": [
          "Bravo (à un seul)",
          "Bravo (à tous)",
          "Taisez-vous",
          "Asseyez-vous"
        ],
        "explain": "\"Si fiican\" = well, \"baad u samayseen\" = you (all) did it.",
        "explainFr": "« Si fiican » = bien, « baad u samayseen » = vous l'avez fait."
      },
      {
        "id": "so-k3b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Si fiican baad u samaysay\" mean?",
        "questionFr": "Que veut dire « Si fiican baad u samaysay » ?",
        "correctAnswer": "Well done (to one)",
        "options": [
          "Well done (all of you)",
          "Well done (to one)",
          "Listen (all of you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Bravo (à un seul)",
        "optionsFr": [
          "Bravo (à tous)",
          "Bravo (à un seul)",
          "Écoutez",
          "Asseyez-vous"
        ],
        "explain": "\"Si fiican baad u samaysay\" = Well done (to one).",
        "explainFr": "« Si fiican baad u samaysay » = Bravo (à un seul)."
      },
      {
        "id": "so-k3b2-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fadhiista.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fadhiista. »",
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
          "line": "Fadhiista.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "so-k3b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Somali?",
        "questionFr": "Comment dit-on « Taisez-vous » en somali ?",
        "correctAnswer": "Aamusa",
        "options": [
          "Aamusa",
          "Fadhiista",
          "Dhegeysta",
          "Si fiican baad u samayseen"
        ],
        "explain": "\"Aamus\" = be silent; \"aamusa\" = be silent, all of you.",
        "explainFr": "« Aamus » = tais-toi ; « aamusa » = taisez-vous."
      },
      {
        "id": "so-k3b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Somali?",
        "questionFr": "Comment dit-on « Asseyez-vous » en somali ?",
        "correctAnswer": "Fadhiista",
        "options": [
          "Kaca",
          "Fadhiista",
          "Si fiican baad u samaysay",
          "Si fiican baad u samayseen"
        ],
        "explain": "\"Fadhiista\" = Sit down (all of you).",
        "explainFr": "« Fadhiista » = Asseyez-vous."
      },
      {
        "id": "so-k3b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Well done (all of you)\" in Somali?",
        "questionFr": "Comment dit-on « Bravo (à tous) » en somali ?",
        "correctAnswer": "Si fiican baad u samayseen",
        "options": [
          "Kaca",
          "Dhegeysta",
          "Si fiican baad u samayseen",
          "Si fiican baad u samaysay"
        ],
        "explain": "\"Si fiican\" = well, \"baad u samayseen\" = you (all) did it.",
        "explainFr": "« Si fiican » = bien, « baad u samayseen » = vous l'avez fait."
      },
      {
        "id": "so-k3b2-q13",
        "type": "multiple-choice",
        "question": "You answer well. The teacher says \"Si fiican baad u samaysay!\" What do you answer?",
        "questionFr": "Tu réponds bien. L'enseignant dit « Si fiican baad u samaysay ! » Que réponds-tu ?",
        "correctAnswer": "Mahadsanid, macallin",
        "options": [
          "Mahadsanid, macallin",
          "Si fiican baad u samaysay",
          "Maya",
          "Iga raali ahaw"
        ],
        "talk": {
          "who": "elder",
          "line": "Si fiican baad u samaysay!",
          "wave": true,
          "reply": "Mahadsanid, macallin!"
        }
      },
      {
        "id": "so-k3b2-q14",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Somali",
        "questionFr": "Écris « Levez-vous » en somali",
        "correctAnswer": "Kaca",
        "explain": "\"Kaca\" = Stand up (all of you).",
        "explainFr": "« Kaca » = Levez-vous."
      },
      {
        "id": "so-k3b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Somali?",
        "questionFr": "Comment dit-on « Levez-vous » en somali ?",
        "correctAnswer": "Kaca",
        "options": [
          "Fadhiista",
          "Kaca",
          "Si fiican baad u samaysay",
          "Aamusa"
        ],
        "explain": "\"Kaca\" = Stand up (all of you).",
        "explainFr": "« Kaca » = Levez-vous."
      },
      {
        "id": "so-k3b2-q16",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Somali",
        "questionFr": "Écris « Taisez-vous » en somali",
        "correctAnswer": "Aamusa",
        "explain": "\"Aamus\" = be silent; \"aamusa\" = be silent, all of you.",
        "explainFr": "« Aamus » = tais-toi ; « aamusa » = taisez-vous."
      },
      {
        "id": "so-k3b2-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Dhegeysta! Sabuuradda tilmaan.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Dhegeysta! Sabuuradda tilmaan. »",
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
          "line": "Dhegeysta! Sabuuradda tilmaan."
        }
      },
      {
        "id": "so-k3b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Somali?",
        "questionFr": "Comment dit-on « Écoutez » en somali ?",
        "correctAnswer": "Dhegeysta",
        "options": [
          "Fadhiista",
          "Dhegeysta",
          "Si fiican baad u samayseen",
          "Aamusa"
        ],
        "explain": "\"-a\" at the end = all of you: dhegayso = listen, dhegeysta = listen, everyone.",
        "explainFr": "« -a » à la fin = vous tous : dhegayso = écoute, dhegeysta = écoutez."
      },
      {
        "id": "so-k3b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Well done (to one)\" in Somali?",
        "questionFr": "Comment dit-on « Bravo (à un seul) » en somali ?",
        "correctAnswer": "Si fiican baad u samaysay",
        "options": [
          "Fadhiista",
          "Kaca",
          "Dhegeysta",
          "Si fiican baad u samaysay"
        ],
        "explain": "\"Si fiican baad u samaysay\" = Well done (to one).",
        "explainFr": "« Si fiican baad u samaysay » = Bravo (à un seul)."
      },
      {
        "id": "so-k3b2-q20",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Somali",
        "questionFr": "Écris « Écoutez » en somali",
        "correctAnswer": "Dhegeysta",
        "explain": "\"-a\" at the end = all of you: dhegayso = listen, dhegeysta = listen, everyone.",
        "explainFr": "« -a » à la fin = vous tous : dhegayso = écoute, dhegeysta = écoutez."
      }
    ]
  },
  {
    "id": "so-k3b-3",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ma aqaan: when you do not know",
    "titleFr": "Ma aqaan : quand tu ne sais pas",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Ma aqaan\" mean?",
        "questionFr": "Que veut dire « Ma aqaan » ?",
        "correctAnswer": "I don't know",
        "options": [
          "Say it again",
          "I don't understand",
          "I don't know",
          "Slowly"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Redis-le",
          "Je ne comprends pas",
          "Je ne sais pas",
          "Doucement"
        ],
        "explain": "\"Waan aqaan\" = I know; \"ma aqaan\" = I do not know (ma = not).",
        "explainFr": "« Waan aqaan » = je sais ; « ma aqaan » = je ne sais pas (ma = ne ... pas)."
      },
      {
        "id": "so-k3b3-q2",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "Ma aqaan",
        "options": [
          "Ma aqaan",
          "Waan aqaan",
          "Si fiican baad u samaysay",
          "Mahadsanid"
        ]
      },
      {
        "id": "so-k3b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Waan aqaan\" mean?",
        "questionFr": "Que veut dire « Waan aqaan » ?",
        "correctAnswer": "I know",
        "options": [
          "I know",
          "I don't know",
          "I have a question",
          "I don't understand"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Je sais",
          "Je ne sais pas",
          "J'ai une question",
          "Je ne comprends pas"
        ],
        "explain": "\"Waan aqaan\" = I know.",
        "explainFr": "« Waan aqaan » = Je sais."
      },
      {
        "id": "so-k3b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Ma fahmin\" mean?",
        "questionFr": "Que veut dire « Ma fahmin » ?",
        "correctAnswer": "I don't understand",
        "options": [
          "I don't understand",
          "I don't know",
          "Say it again",
          "Slowly"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne comprends pas",
          "Je ne sais pas",
          "Redis-le",
          "Doucement"
        ],
        "explain": "\"Ma fahmin\" = I don't understand.",
        "explainFr": "« Ma fahmin » = Je ne comprends pas."
      },
      {
        "id": "so-k3b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Su'aal baan qabaa\" mean?",
        "questionFr": "Que veut dire « Su'aal baan qabaa » ?",
        "correctAnswer": "I have a question",
        "options": [
          "I have a question",
          "I don't know",
          "I know",
          "I don't understand"
        ],
        "correctAnswerFr": "J'ai une question",
        "optionsFr": [
          "J'ai une question",
          "Je ne sais pas",
          "Je sais",
          "Je ne comprends pas"
        ],
        "explain": "\"Su'aal\" = a question, \"baan qabaa\" = I have.",
        "explainFr": "« Su'aal » = une question, « baan qabaa » = j'ai."
      },
      {
        "id": "so-k3b3-q6",
        "type": "multiple-choice",
        "question": "You put up your hand to ask something. What do you say?",
        "questionFr": "Tu lèves la main pour demander quelque chose. Que dis-tu ?",
        "correctAnswer": "Macallin, su'aal baan qabaa",
        "options": [
          "Macallin, su'aal baan qabaa",
          "Macallin, is arag",
          "Macallin, habeen wanaagsan",
          "Macallin, qaado"
        ]
      },
      {
        "id": "so-k3b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Mar kale dheh\" mean?",
        "questionFr": "Que veut dire « Mar kale dheh » ?",
        "correctAnswer": "Say it again",
        "options": [
          "I don't know",
          "I don't understand",
          "Say it again",
          "I know"
        ],
        "correctAnswerFr": "Redis-le",
        "optionsFr": [
          "Je ne sais pas",
          "Je ne comprends pas",
          "Redis-le",
          "Je sais"
        ],
        "explain": "\"Mar kale\" = another time, \"dheh\" = say.",
        "explainFr": "« Mar kale » = une autre fois, « dheh » = dis."
      },
      {
        "id": "so-k3b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Tartiib\" mean?",
        "questionFr": "Que veut dire « Tartiib » ?",
        "correctAnswer": "Slowly",
        "options": [
          "Slowly",
          "I have a question",
          "I don't know",
          "Say it again"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Doucement",
          "J'ai une question",
          "Je ne sais pas",
          "Redis-le"
        ],
        "explain": "\"Tartiib\" = Slowly.",
        "explainFr": "« Tartiib » = Doucement."
      },
      {
        "id": "so-k3b3-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Somali?",
        "questionFr": "Comment dit-on « Je ne sais pas » en somali ?",
        "correctAnswer": "Ma aqaan",
        "options": [
          "Ma fahmin",
          "Ma aqaan",
          "Tartiib",
          "Su'aal baan qabaa"
        ],
        "explain": "\"Waan aqaan\" = I know; \"ma aqaan\" = I do not know (ma = not).",
        "explainFr": "« Waan aqaan » = je sais ; « ma aqaan » = je ne sais pas (ma = ne ... pas)."
      },
      {
        "id": "so-k3b3-q10",
        "type": "multiple-choice",
        "question": "The teacher speaks too fast. What do you say?",
        "questionFr": "L'enseignant parle trop vite. Que dis-tu ?",
        "correctAnswer": "Fadlan, tartiib mar kale dheh",
        "options": [
          "Fadlan, tartiib mar kale dheh",
          "Ma aqaan",
          "Si fiican baad u samaysay",
          "Aamusa"
        ]
      },
      {
        "id": "so-k3b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Somali?",
        "questionFr": "Comment dit-on « J'ai une question » en somali ?",
        "correctAnswer": "Su'aal baan qabaa",
        "options": [
          "Mar kale dheh",
          "Su'aal baan qabaa",
          "Ma fahmin",
          "Ma aqaan"
        ],
        "explain": "\"Su'aal\" = a question, \"baan qabaa\" = I have.",
        "explainFr": "« Su'aal » = une question, « baan qabaa » = j'ai."
      },
      {
        "id": "so-k3b3-q12",
        "type": "type-answer",
        "question": "Type \"I don't know\" in Somali",
        "questionFr": "Écris « Je ne sais pas » en somali",
        "correctAnswer": "Ma aqaan",
        "explain": "\"Waan aqaan\" = I know; \"ma aqaan\" = I do not know (ma = not).",
        "explainFr": "« Waan aqaan » = je sais ; « ma aqaan » = je ne sais pas (ma = ne ... pas)."
      },
      {
        "id": "so-k3b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Somali?",
        "questionFr": "Comment dit-on « Je sais » en somali ?",
        "correctAnswer": "Waan aqaan",
        "options": [
          "Mar kale dheh",
          "Ma fahmin",
          "Tartiib",
          "Waan aqaan"
        ],
        "explain": "\"Waan aqaan\" = I know.",
        "explainFr": "« Waan aqaan » = Je sais."
      },
      {
        "id": "so-k3b3-q14",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "Ma fahmin"
      },
      {
        "id": "so-k3b3-q15",
        "type": "type-answer",
        "question": "Type \"I don't understand\" in Somali",
        "questionFr": "Écris « Je ne comprends pas » en somali",
        "correctAnswer": "Ma fahmin",
        "explain": "\"Ma fahmin\" = I don't understand.",
        "explainFr": "« Ma fahmin » = Je ne comprends pas."
      },
      {
        "id": "so-k3b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I don't understand\" in Somali?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en somali ?",
        "correctAnswer": "Ma fahmin",
        "options": [
          "Mar kale dheh",
          "Ma fahmin",
          "Ma aqaan",
          "Su'aal baan qabaa"
        ],
        "explain": "\"Ma fahmin\" = I don't understand.",
        "explainFr": "« Ma fahmin » = Je ne comprends pas."
      },
      {
        "id": "so-k3b3-q17",
        "type": "type-answer",
        "question": "Type \"I know\" in Somali",
        "questionFr": "Écris « Je sais » en somali",
        "correctAnswer": "Waan aqaan",
        "explain": "\"Waan aqaan\" = I know.",
        "explainFr": "« Waan aqaan » = Je sais."
      },
      {
        "id": "so-k3b3-q18",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "Waan aqaan",
        "options": [
          "Waan aqaan",
          "Ma aqaan",
          "Ma fahmin",
          "Mar kale dheh"
        ]
      },
      {
        "id": "so-k3b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Somali?",
        "questionFr": "Comment dit-on « Doucement » en somali ?",
        "correctAnswer": "Tartiib",
        "options": [
          "Tartiib",
          "Mar kale dheh",
          "Waan aqaan",
          "Ma aqaan"
        ],
        "explain": "\"Tartiib\" = Slowly.",
        "explainFr": "« Tartiib » = Doucement."
      },
      {
        "id": "so-k3b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Somali?",
        "questionFr": "Comment dit-on « Redis-le » en somali ?",
        "correctAnswer": "Mar kale dheh",
        "options": [
          "Ma aqaan",
          "Su'aal baan qabaa",
          "Ma fahmin",
          "Mar kale dheh"
        ],
        "explain": "\"Mar kale\" = another time, \"dheh\" = say.",
        "explainFr": "« Mar kale » = une autre fois, « dheh » = dis."
      }
    ]
  },
  {
    "id": "so-k3b-4",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Qalin ma haysaa? School things",
    "titleFr": "Qalin ma haysaa ? Les affaires d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3b4-q1",
        "type": "multiple-choice",
        "question": "Cabdi: \"Qalin ma haysaa?\" What does he ask?",
        "questionFr": "Cabdi : « Qalin ma haysaa ? » Que demande-t-il ?",
        "correctAnswer": "Do you have a pen?",
        "options": [
          "Do you have a pen?",
          "Is this your book?",
          "Where is the school?",
          "Are you hungry?"
        ],
        "correctAnswerFr": "As-tu un stylo ?",
        "optionsFr": [
          "As-tu un stylo ?",
          "C'est ton livre ?",
          "Où est l'école ?",
          "As-tu faim ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Qalin ma haysaa?",
          "reply": "Haa, waan haystaa!"
        }
      },
      {
        "id": "so-k3b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Qalin ma haysaa?\" mean?",
        "questionFr": "Que veut dire « Qalin ma haysaa? » ?",
        "correctAnswer": "Do you have a pen?",
        "options": [
          "Do you have a pen?",
          "Table, desk",
          "Break, rest",
          "I don't have (any)"
        ],
        "correctAnswerFr": "As-tu un stylo ?",
        "optionsFr": [
          "As-tu un stylo ?",
          "Table, bureau",
          "Récréation, repos",
          "Je n'en ai pas"
        ],
        "explain": "\"Ma haysaa?\" = do you have? \"Ma\" at the start makes a yes / no question.",
        "explainFr": "« Ma haysaa ? » = as-tu ? « Ma » au début pose une question oui / non."
      },
      {
        "id": "so-k3b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Waan haystaa\" mean?",
        "questionFr": "Que veut dire « Waan haystaa » ?",
        "correctAnswer": "I have it",
        "options": [
          "Table, desk",
          "Do you have a pen?",
          "I have it",
          "Lend me"
        ],
        "correctAnswerFr": "Je l'ai",
        "optionsFr": [
          "Table, bureau",
          "As-tu un stylo ?",
          "Je l'ai",
          "Prête-moi"
        ],
        "explain": "\"Waan haystaa\" = I have it.",
        "explainFr": "« Waan haystaa » = Je l'ai."
      },
      {
        "id": "so-k3b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Ma haysto\" mean?",
        "questionFr": "Que veut dire « Ma haysto » ?",
        "correctAnswer": "I don't have (any)",
        "options": [
          "Lend me",
          "I don't have (any)",
          "Do you have a pen?",
          "Break, rest"
        ],
        "correctAnswerFr": "Je n'en ai pas",
        "optionsFr": [
          "Prête-moi",
          "Je n'en ai pas",
          "As-tu un stylo ?",
          "Récréation, repos"
        ],
        "explain": "\"Ma haysto\" = I don't have (any).",
        "explainFr": "« Ma haysto » = Je n'en ai pas."
      },
      {
        "id": "so-k3b4-q5",
        "type": "multiple-choice",
        "question": "You have no pen. What do you answer?",
        "questionFr": "Tu n'as pas de stylo. Que réponds-tu ?",
        "correctAnswer": "Maya, ma haysto",
        "options": [
          "Maya, ma haysto",
          "Haa, waan haystaa",
          "Waan aqaan",
          "Si fiican baad u samaysay"
        ]
      },
      {
        "id": "so-k3b4-q6",
        "type": "multiple-choice",
        "question": "What does \"I amaahi\" mean?",
        "questionFr": "Que veut dire « I amaahi » ?",
        "correctAnswer": "Lend me",
        "options": [
          "Do you have a pen?",
          "Break, rest",
          "I don't have (any)",
          "Lend me"
        ],
        "correctAnswerFr": "Prête-moi",
        "optionsFr": [
          "As-tu un stylo ?",
          "Récréation, repos",
          "Je n'en ai pas",
          "Prête-moi"
        ],
        "explain": "\"I amaahi\" = Lend me.",
        "explainFr": "« I amaahi » = Prête-moi."
      },
      {
        "id": "so-k3b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Miis\" mean?",
        "questionFr": "Que veut dire « Miis » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "Do you have a pen?",
          "Table, desk",
          "Lend me",
          "Break, rest"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "As-tu un stylo ?",
          "Table, bureau",
          "Prête-moi",
          "Récréation, repos"
        ],
        "explain": "\"Miis\" = Table, desk.",
        "explainFr": "« Miis » = Table, bureau."
      },
      {
        "id": "so-k3b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Nasasho\" mean?",
        "questionFr": "Que veut dire « Nasasho » ?",
        "correctAnswer": "Break, rest",
        "options": [
          "Table, desk",
          "I don't have (any)",
          "Lend me",
          "Break, rest"
        ],
        "correctAnswerFr": "Récréation, repos",
        "optionsFr": [
          "Table, bureau",
          "Je n'en ai pas",
          "Prête-moi",
          "Récréation, repos"
        ],
        "explain": "\"Nasasho\" = rest: \"waqtiga nasashada\" = break time.",
        "explainFr": "« Nasasho » = repos : « waqtiga nasashada » = la récréation."
      },
      {
        "id": "so-k3b4-q9",
        "type": "multiple-choice",
        "question": "Hodan: \"Qalinkaaga i amaahi.\" What does she want?",
        "questionFr": "Hodan : « Qalinkaaga i amaahi. » Que veut-elle ?",
        "correctAnswer": "To borrow your pen",
        "options": [
          "To borrow your pen",
          "To buy your book",
          "To sit at your desk",
          "To go home"
        ],
        "correctAnswerFr": "Emprunter ton stylo",
        "optionsFr": [
          "Emprunter ton stylo",
          "Acheter ton livre",
          "S'asseoir à ton bureau",
          "Rentrer"
        ]
      },
      {
        "id": "so-k3b4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"I have it\" in Somali?",
        "questionFr": "Comment dit-on « Je l'ai » en somali ?",
        "correctAnswer": "Waan haystaa",
        "options": [
          "Nasasho",
          "I amaahi",
          "Waan haystaa",
          "Qalin ma haysaa?"
        ],
        "explain": "\"Waan haystaa\" = I have it.",
        "explainFr": "« Waan haystaa » = Je l'ai."
      },
      {
        "id": "so-k3b4-q11",
        "type": "type-answer",
        "question": "Type \"I have it\" in Somali",
        "questionFr": "Écris « Je l'ai » en somali",
        "correctAnswer": "Waan haystaa",
        "explain": "\"Waan haystaa\" = I have it.",
        "explainFr": "« Waan haystaa » = Je l'ai."
      },
      {
        "id": "so-k3b4-q12",
        "type": "type-answer",
        "question": "Type \"I don't have (any)\" in Somali",
        "questionFr": "Écris « Je n'en ai pas » en somali",
        "correctAnswer": "Ma haysto",
        "explain": "\"Ma haysto\" = I don't have (any).",
        "explainFr": "« Ma haysto » = Je n'en ai pas."
      },
      {
        "id": "so-k3b4-q13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Waa waqtiga nasashada! Boorsadaada qaado.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Waa waqtiga nasashada! Boorsadaada qaado. »",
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
          "line": "Waa waqtiga nasashada! Boorsadaada qaado."
        }
      },
      {
        "id": "so-k3b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Somali?",
        "questionFr": "Comment dit-on « Prête-moi » en somali ?",
        "correctAnswer": "I amaahi",
        "options": [
          "I amaahi",
          "Qalin ma haysaa?",
          "Miis",
          "Waan haystaa"
        ],
        "explain": "\"I amaahi\" = Lend me.",
        "explainFr": "« I amaahi » = Prête-moi."
      },
      {
        "id": "so-k3b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have (any)\" in Somali?",
        "questionFr": "Comment dit-on « Je n'en ai pas » en somali ?",
        "correctAnswer": "Ma haysto",
        "options": [
          "Nasasho",
          "Ma haysto",
          "Miis",
          "Waan haystaa"
        ],
        "explain": "\"Ma haysto\" = I don't have (any).",
        "explainFr": "« Ma haysto » = Je n'en ai pas."
      },
      {
        "id": "so-k3b4-q16",
        "type": "type-answer",
        "question": "Type \"Do you have a pen?\" in Somali",
        "questionFr": "Écris « As-tu un stylo ? » en somali",
        "correctAnswer": "Qalin ma haysaa",
        "explain": "\"Ma haysaa?\" = do you have? \"Ma\" at the start makes a yes / no question.",
        "explainFr": "« Ma haysaa ? » = as-tu ? « Ma » au début pose une question oui / non."
      },
      {
        "id": "so-k3b4-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fadlan, sabuuradda tirtir.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fadlan, sabuuradda tirtir. »",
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
          "line": "Fadlan, sabuuradda tirtir."
        }
      },
      {
        "id": "so-k3b4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Break, rest\" in Somali?",
        "questionFr": "Comment dit-on « Récréation, repos » en somali ?",
        "correctAnswer": "Nasasho",
        "options": [
          "Qalin ma haysaa?",
          "Nasasho",
          "Ma haysto",
          "I amaahi"
        ],
        "explain": "\"Nasasho\" = rest: \"waqtiga nasashada\" = break time.",
        "explainFr": "« Nasasho » = repos : « waqtiga nasashada » = la récréation."
      },
      {
        "id": "so-k3b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Somali?",
        "questionFr": "Comment dit-on « Table, bureau » en somali ?",
        "correctAnswer": "Miis",
        "options": [
          "Waan haystaa",
          "Miis",
          "I amaahi",
          "Ma haysto"
        ],
        "explain": "\"Miis\" = Table, desk.",
        "explainFr": "« Miis » = Table, bureau."
      },
      {
        "id": "so-k3b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Do you have a pen?\" in Somali?",
        "questionFr": "Comment dit-on « As-tu un stylo ? » en somali ?",
        "correctAnswer": "Qalin ma haysaa?",
        "options": [
          "Miis",
          "I amaahi",
          "Waan haystaa",
          "Qalin ma haysaa?"
        ],
        "explain": "\"Ma haysaa?\" = do you have? \"Ma\" at the start makes a yes / no question.",
        "explainFr": "« Ma haysaa ? » = as-tu ? « Ma » au début pose une question oui / non."
      }
    ]
  },
  {
    "id": "so-k3b-5",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the classroom chest",
    "titleFr": "Révision : le coffre de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3b5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Somali?",
        "questionFr": "Comment dit-on « Prête-moi » en somali ?",
        "correctAnswer": "I amaahi",
        "options": [
          "I amaahi",
          "Qalin ma haysaa?",
          "Miis",
          "Waan haystaa"
        ],
        "explain": "\"I amaahi\" = Lend me.",
        "explainFr": "« I amaahi » = Prête-moi."
      },
      {
        "id": "so-k3b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Miis\" mean?",
        "questionFr": "Que veut dire « Miis » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "Do you have a pen?",
          "Table, desk",
          "Lend me",
          "Break, rest"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "As-tu un stylo ?",
          "Table, bureau",
          "Prête-moi",
          "Récréation, repos"
        ],
        "explain": "\"Miis\" = Table, desk.",
        "explainFr": "« Miis » = Table, bureau."
      },
      {
        "id": "so-k3b5-q3",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Magacaaga qor.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Magacaaga qor. »",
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
        "explain": "\"Magacaaga qor\" = write your name.",
        "explainFr": "« Magacaaga qor » = écris ton nom.",
        "act": {
          "scene": "school",
          "line": "Magacaaga qor.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "so-k3b5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Somali?",
        "questionFr": "Comment dit-on « Je sais » en somali ?",
        "correctAnswer": "Waan aqaan",
        "options": [
          "Mar kale dheh",
          "Ma fahmin",
          "Tartiib",
          "Waan aqaan"
        ],
        "explain": "\"Waan aqaan\" = I know.",
        "explainFr": "« Waan aqaan » = Je sais."
      },
      {
        "id": "so-k3b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Somali?",
        "questionFr": "Comment dit-on « Je ne sais pas » en somali ?",
        "correctAnswer": "Ma aqaan",
        "options": [
          "Ma fahmin",
          "Ma aqaan",
          "Tartiib",
          "Su'aal baan qabaa"
        ],
        "explain": "\"Waan aqaan\" = I know; \"ma aqaan\" = I do not know (ma = not).",
        "explainFr": "« Waan aqaan » = je sais ; « ma aqaan » = je ne sais pas (ma = ne ... pas)."
      },
      {
        "id": "so-k3b5-q6",
        "type": "multiple-choice",
        "question": "What does \"Bar\" mean?",
        "questionFr": "Que veut dire « Bar » ?",
        "correctAnswer": "Teach; learn (baro)",
        "options": [
          "Pen, pencil",
          "Read",
          "Lesson",
          "Teach; learn (baro)"
        ],
        "correctAnswerFr": "Enseigne ; apprends (baro)",
        "optionsFr": [
          "Stylo, crayon",
          "Lis",
          "Leçon",
          "Enseigne ; apprends (baro)"
        ],
        "explain": "\"Bar\" = teach; \"baro\" = learn..",
        "explainFr": "« Bar » = enseigner ; « baro » = apprendre."
      },
      {
        "id": "so-k3b5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Somali?",
        "questionFr": "Comment dit-on « Écoutez » en somali ?",
        "correctAnswer": "Dhegeysta",
        "options": [
          "Fadhiista",
          "Dhegeysta",
          "Si fiican baad u samayseen",
          "Aamusa"
        ],
        "explain": "\"-a\" at the end = all of you: dhegayso = listen, dhegeysta = listen, everyone.",
        "explainFr": "« -a » à la fin = vous tous : dhegayso = écoute, dhegeysta = écoutez."
      },
      {
        "id": "so-k3b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Si fiican baad u samayseen\" mean?",
        "questionFr": "Que veut dire « Si fiican baad u samayseen » ?",
        "correctAnswer": "Well done (all of you)",
        "options": [
          "Well done (to one)",
          "Well done (all of you)",
          "Be quiet (all of you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Bravo (à tous)",
        "optionsFr": [
          "Bravo (à un seul)",
          "Bravo (à tous)",
          "Taisez-vous",
          "Asseyez-vous"
        ],
        "explain": "\"Si fiican\" = well, \"baad u samayseen\" = you (all) did it.",
        "explainFr": "« Si fiican » = bien, « baad u samayseen » = vous l'avez fait."
      },
      {
        "id": "so-k3b5-q9",
        "type": "multiple-choice",
        "question": "What does \"Waan aqaan\" mean?",
        "questionFr": "Que veut dire « Waan aqaan » ?",
        "correctAnswer": "I know",
        "options": [
          "I know",
          "I don't know",
          "I have a question",
          "I don't understand"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Je sais",
          "Je ne sais pas",
          "J'ai une question",
          "Je ne comprends pas"
        ],
        "explain": "\"Waan aqaan\" = I know.",
        "explainFr": "« Waan aqaan » = Je sais."
      },
      {
        "id": "so-k3b5-q10",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Somali",
        "questionFr": "Écris « Taisez-vous » en somali",
        "correctAnswer": "Aamusa",
        "explain": "\"Aamus\" = be silent; \"aamusa\" = be silent, all of you.",
        "explainFr": "« Aamus » = tais-toi ; « aamusa » = taisez-vous."
      },
      {
        "id": "so-k3b5-q11",
        "type": "multiple-choice",
        "question": "What does \"Qalin\" mean?",
        "questionFr": "Que veut dire « Qalin » ?",
        "correctAnswer": "Pen, pencil",
        "options": [
          "Teach; learn (baro)",
          "Write",
          "Pen, pencil",
          "Letter (of the alphabet)"
        ],
        "correctAnswerFr": "Stylo, crayon",
        "optionsFr": [
          "Enseigne ; apprends (baro)",
          "Écris",
          "Stylo, crayon",
          "Lettre (de l'alphabet)"
        ],
        "explain": "\"Qalin\" = Pen, pencil.",
        "explainFr": "« Qalin » = Stylo, crayon."
      },
      {
        "id": "so-k3b5-q12",
        "type": "type-answer",
        "question": "Type \"I know\" in Somali",
        "questionFr": "Écris « Je sais » en somali",
        "correctAnswer": "Waan aqaan",
        "explain": "\"Waan aqaan\" = I know.",
        "explainFr": "« Waan aqaan » = Je sais."
      },
      {
        "id": "so-k3b5-q13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Waa waqtiga nasashada! Boorsadaada qaado.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Waa waqtiga nasashada! Boorsadaada qaado. »",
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
          "line": "Waa waqtiga nasashada! Boorsadaada qaado."
        }
      },
      {
        "id": "so-k3b5-q14",
        "type": "multiple-choice",
        "question": "What does \"Xaraf\" mean?",
        "questionFr": "Que veut dire « Xaraf » ?",
        "correctAnswer": "Letter (of the alphabet)",
        "options": [
          "Write",
          "Letter (of the alphabet)",
          "Lesson",
          "Pen, pencil"
        ],
        "correctAnswerFr": "Lettre (de l'alphabet)",
        "optionsFr": [
          "Écris",
          "Lettre (de l'alphabet)",
          "Leçon",
          "Stylo, crayon"
        ],
        "explain": "\"Xaraf\" = Letter (of the alphabet).",
        "explainFr": "« Xaraf » = Lettre (de l'alphabet)."
      },
      {
        "id": "so-k3b5-q15",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kaca!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kaca! »",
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
          "line": "Kaca!"
        }
      },
      {
        "id": "so-k3b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Do you have a pen?\" in Somali?",
        "questionFr": "Comment dit-on « As-tu un stylo ? » en somali ?",
        "correctAnswer": "Qalin ma haysaa?",
        "options": [
          "Miis",
          "I amaahi",
          "Waan haystaa",
          "Qalin ma haysaa?"
        ],
        "explain": "\"Ma haysaa?\" = do you have? \"Ma\" at the start makes a yes / no question.",
        "explainFr": "« Ma haysaa ? » = as-tu ? « Ma » au début pose une question oui / non."
      },
      {
        "id": "so-k3b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Read\" in Somali?",
        "questionFr": "Comment dit-on « Lis » en somali ?",
        "correctAnswer": "Akhri",
        "options": [
          "Xaraf",
          "Qor",
          "Cashar",
          "Akhri"
        ],
        "explain": "\"Akhri\" = Read.",
        "explainFr": "« Akhri » = Lis."
      },
      {
        "id": "so-k3b5-q18",
        "type": "multiple-choice",
        "question": "What does \"Si fiican baad u samaysay\" mean?",
        "questionFr": "Que veut dire « Si fiican baad u samaysay » ?",
        "correctAnswer": "Well done (to one)",
        "options": [
          "Well done (all of you)",
          "Well done (to one)",
          "Listen (all of you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Bravo (à un seul)",
        "optionsFr": [
          "Bravo (à tous)",
          "Bravo (à un seul)",
          "Écoutez",
          "Asseyez-vous"
        ],
        "explain": "\"Si fiican baad u samaysay\" = Well done (to one).",
        "explainFr": "« Si fiican baad u samaysay » = Bravo (à un seul)."
      },
      {
        "id": "so-k3b5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I have it\" in Somali?",
        "questionFr": "Comment dit-on « Je l'ai » en somali ?",
        "correctAnswer": "Waan haystaa",
        "options": [
          "Nasasho",
          "I amaahi",
          "Waan haystaa",
          "Qalin ma haysaa?"
        ],
        "explain": "\"Waan haystaa\" = I have it.",
        "explainFr": "« Waan haystaa » = Je l'ai."
      },
      {
        "id": "so-k3b5-q20",
        "type": "multiple-choice",
        "question": "You put up your hand to ask something. What do you say?",
        "questionFr": "Tu lèves la main pour demander quelque chose. Que dis-tu ?",
        "correctAnswer": "Macallin, su'aal baan qabaa",
        "options": [
          "Macallin, su'aal baan qabaa",
          "Macallin, is arag",
          "Macallin, habeen wanaagsan",
          "Macallin, qaado"
        ]
      }
    ]
  },
  {
    "id": "so-k3b-6",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A school day",
    "titleFr": "Une journée d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3b6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Dhegeysta! Kaca!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Dhegeysta! Kaca! »",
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
          "line": "Dhegeysta! Kaca!"
        }
      },
      {
        "id": "so-k3b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Xaraf\" mean?",
        "questionFr": "Que veut dire « Xaraf » ?",
        "correctAnswer": "Letter (of the alphabet)",
        "options": [
          "Write",
          "Letter (of the alphabet)",
          "Lesson",
          "Pen, pencil"
        ],
        "correctAnswerFr": "Lettre (de l'alphabet)",
        "optionsFr": [
          "Écris",
          "Lettre (de l'alphabet)",
          "Leçon",
          "Stylo, crayon"
        ],
        "explain": "\"Xaraf\" = Letter (of the alphabet).",
        "explainFr": "« Xaraf » = Lettre (de l'alphabet)."
      },
      {
        "id": "so-k3b6-q3",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Somali",
        "questionFr": "Écris « Levez-vous » en somali",
        "correctAnswer": "Kaca",
        "explain": "\"Kaca\" = Stand up (all of you).",
        "explainFr": "« Kaca » = Levez-vous."
      },
      {
        "id": "so-k3b6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fadhiista, buugaagtiinna fura.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fadhiista, buugaagtiinna fura. »",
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
        "explain": "Sit and open your books (\"fura\" = open, all of you).",
        "explainFr": "Asseyez-vous et ouvrez vos livres (« fura » = ouvrez).",
        "act": {
          "scene": "school",
          "line": "Fadhiista, buugaagtiinna fura."
        }
      },
      {
        "id": "so-k3b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Somali?",
        "questionFr": "Comment dit-on « Prête-moi » en somali ?",
        "correctAnswer": "I amaahi",
        "options": [
          "I amaahi",
          "Qalin ma haysaa?",
          "Miis",
          "Waan haystaa"
        ],
        "explain": "\"I amaahi\" = Lend me.",
        "explainFr": "« I amaahi » = Prête-moi."
      },
      {
        "id": "so-k3b6-q6",
        "type": "type-answer",
        "question": "Type \"Write\" in Somali",
        "questionFr": "Écris « Écris » en somali",
        "correctAnswer": "Qor",
        "explain": "\"Qor\" = Write.",
        "explainFr": "« Qor » = Écris."
      },
      {
        "id": "so-k3b6-q7",
        "type": "multiple-choice",
        "question": "Hodan has no pen. What does she ask you?",
        "questionFr": "Hodan n'a pas de stylo. Que te demande-t-elle ?",
        "correctAnswer": "Qalin i amaahi",
        "options": [
          "Qalin i amaahi",
          "Aamusa",
          "Si fiican baad u samaysay",
          "Ma aqaan"
        ]
      },
      {
        "id": "so-k3b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Miis\" mean?",
        "questionFr": "Que veut dire « Miis » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "Do you have a pen?",
          "Table, desk",
          "Lend me",
          "Break, rest"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "As-tu un stylo ?",
          "Table, bureau",
          "Prête-moi",
          "Récréation, repos"
        ],
        "explain": "\"Miis\" = Table, desk.",
        "explainFr": "« Miis » = Table, bureau."
      },
      {
        "id": "so-k3b6-q9",
        "type": "multiple-choice",
        "question": "What does \"Waan haystaa\" mean?",
        "questionFr": "Que veut dire « Waan haystaa » ?",
        "correctAnswer": "I have it",
        "options": [
          "Table, desk",
          "Do you have a pen?",
          "I have it",
          "Lend me"
        ],
        "correctAnswerFr": "Je l'ai",
        "optionsFr": [
          "Table, bureau",
          "As-tu un stylo ?",
          "Je l'ai",
          "Prête-moi"
        ],
        "explain": "\"Waan haystaa\" = I have it.",
        "explainFr": "« Waan haystaa » = Je l'ai."
      },
      {
        "id": "so-k3b6-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Magacaaga ku qor sabuuradda.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Magacaaga ku qor sabuuradda. »",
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
          "line": "Magacaaga ku qor sabuuradda.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "so-k3b6-q11",
        "type": "multiple-choice",
        "question": "What does \"Cashar\" mean?",
        "questionFr": "Que veut dire « Cashar » ?",
        "correctAnswer": "Lesson",
        "options": [
          "Lesson",
          "Pen, pencil",
          "Teach; learn (baro)",
          "Read"
        ],
        "correctAnswerFr": "Leçon",
        "optionsFr": [
          "Leçon",
          "Stylo, crayon",
          "Enseigne ; apprends (baro)",
          "Lis"
        ],
        "explain": "\"Cashar\" = Lesson.",
        "explainFr": "« Cashar » = Leçon."
      },
      {
        "id": "so-k3b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Qalin ma haysaa?\" mean?",
        "questionFr": "Que veut dire « Qalin ma haysaa? » ?",
        "correctAnswer": "Do you have a pen?",
        "options": [
          "Do you have a pen?",
          "Table, desk",
          "Break, rest",
          "I don't have (any)"
        ],
        "correctAnswerFr": "As-tu un stylo ?",
        "optionsFr": [
          "As-tu un stylo ?",
          "Table, bureau",
          "Récréation, repos",
          "Je n'en ai pas"
        ],
        "explain": "\"Ma haysaa?\" = do you have? \"Ma\" at the start makes a yes / no question.",
        "explainFr": "« Ma haysaa ? » = as-tu ? « Ma » au début pose une question oui / non."
      },
      {
        "id": "so-k3b6-q13",
        "type": "multiple-choice",
        "question": "The teacher: \"Si fiican baad u samaysay!\" You answer:",
        "questionFr": "L'enseignant : « Si fiican baad u samaysay ! » Tu réponds :",
        "correctAnswer": "Mahadsanid",
        "options": [
          "Mahadsanid",
          "Si fiican baad u samaysay",
          "Iga raali ahaw",
          "Maya"
        ]
      },
      {
        "id": "so-k3b6-q14",
        "type": "multiple-choice",
        "question": "What does \"Nasasho\" mean?",
        "questionFr": "Que veut dire « Nasasho » ?",
        "correctAnswer": "Break, rest",
        "options": [
          "Table, desk",
          "I don't have (any)",
          "Lend me",
          "Break, rest"
        ],
        "correctAnswerFr": "Récréation, repos",
        "optionsFr": [
          "Table, bureau",
          "Je n'en ai pas",
          "Prête-moi",
          "Récréation, repos"
        ],
        "explain": "\"Nasasho\" = rest: \"waqtiga nasashada\" = break time.",
        "explainFr": "« Nasasho » = repos : « waqtiga nasashada » = la récréation."
      },
      {
        "id": "so-k3b6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Somali?",
        "questionFr": "Comment dit-on « Je ne sais pas » en somali ?",
        "correctAnswer": "Ma aqaan",
        "options": [
          "Ma fahmin",
          "Ma aqaan",
          "Tartiib",
          "Su'aal baan qabaa"
        ],
        "explain": "\"Waan aqaan\" = I know; \"ma aqaan\" = I do not know (ma = not).",
        "explainFr": "« Waan aqaan » = je sais ; « ma aqaan » = je ne sais pas (ma = ne ... pas)."
      },
      {
        "id": "so-k3b6-q16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Waa waqtiga nasashada! Boorsadaada qaado.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Waa waqtiga nasashada! Boorsadaada qaado. »",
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
          "line": "Waa waqtiga nasashada! Boorsadaada qaado."
        }
      },
      {
        "id": "so-k3b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Somali?",
        "questionFr": "Comment dit-on « J'ai une question » en somali ?",
        "correctAnswer": "Su'aal baan qabaa",
        "options": [
          "Mar kale dheh",
          "Su'aal baan qabaa",
          "Ma fahmin",
          "Ma aqaan"
        ],
        "explain": "\"Su'aal\" = a question, \"baan qabaa\" = I have.",
        "explainFr": "« Su'aal » = une question, « baan qabaa » = j'ai."
      },
      {
        "id": "so-k3b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I have it\" in Somali?",
        "questionFr": "Comment dit-on « Je l'ai » en somali ?",
        "correctAnswer": "Waan haystaa",
        "options": [
          "Nasasho",
          "I amaahi",
          "Waan haystaa",
          "Qalin ma haysaa?"
        ],
        "explain": "\"Waan haystaa\" = I have it.",
        "explainFr": "« Waan haystaa » = Je l'ai."
      },
      {
        "id": "so-k3b6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Read\" in Somali?",
        "questionFr": "Comment dit-on « Lis » en somali ?",
        "correctAnswer": "Akhri",
        "options": [
          "Xaraf",
          "Qor",
          "Cashar",
          "Akhri"
        ],
        "explain": "\"Akhri\" = Read.",
        "explainFr": "« Akhri » = Lis."
      },
      {
        "id": "so-k3b6-q20",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Somali",
        "questionFr": "Écris « Taisez-vous » en somali",
        "correctAnswer": "Aamusa",
        "explain": "\"Aamus\" = be silent; \"aamusa\" = be silent, all of you.",
        "explainFr": "« Aamus » = tais-toi ; « aamusa » = taisez-vous."
      }
    ]
  },
  {
    "id": "so-k3b-7",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The classroom test",
    "titleFr": "L'épreuve de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3b7-q1",
        "type": "multiple-choice",
        "question": "The classroom test. The teacher asks a word you do not know. Best answer?",
        "questionFr": "L'épreuve de la classe. L'enseignant demande un mot que tu ne connais pas. Meilleure réponse ?",
        "correctAnswer": "Ma aqaan, mar kale dheh",
        "options": [
          "Ma aqaan, mar kale dheh",
          "Si fiican baad u samaysay",
          "Aamusa",
          "Is arag"
        ],
        "talk": {
          "who": "elder",
          "line": "Waa maxay qodax?"
        }
      },
      {
        "id": "so-k3b7-m1",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Somali",
        "questionFr": "Écris « Taisez-vous » en somali",
        "correctAnswer": "Aamusa",
        "explain": "\"Aamus\" = be silent; \"aamusa\" = be silent, all of you.",
        "explainFr": "« Aamus » = tais-toi ; « aamusa » = taisez-vous."
      },
      {
        "id": "so-k3b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Somali?",
        "questionFr": "Comment dit-on « J'ai une question » en somali ?",
        "correctAnswer": "Su'aal baan qabaa",
        "options": [
          "Mar kale dheh",
          "Su'aal baan qabaa",
          "Ma fahmin",
          "Ma aqaan"
        ],
        "explain": "\"Su'aal\" = a question, \"baan qabaa\" = I have.",
        "explainFr": "« Su'aal » = une question, « baan qabaa » = j'ai."
      },
      {
        "id": "so-k3b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Ma aqaan\" mean?",
        "questionFr": "Que veut dire « Ma aqaan » ?",
        "correctAnswer": "I don't know",
        "options": [
          "Say it again",
          "I don't understand",
          "I don't know",
          "Slowly"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Redis-le",
          "Je ne comprends pas",
          "Je ne sais pas",
          "Doucement"
        ],
        "explain": "\"Waan aqaan\" = I know; \"ma aqaan\" = I do not know (ma = not).",
        "explainFr": "« Waan aqaan » = je sais ; « ma aqaan » = je ne sais pas (ma = ne ... pas)."
      },
      {
        "id": "so-k3b7-m4",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "Waan aqaan",
        "options": [
          "Waan aqaan",
          "Ma aqaan",
          "Ma fahmin",
          "Mar kale dheh"
        ]
      },
      {
        "id": "so-k3b7-m5",
        "type": "multiple-choice",
        "question": "What does \"I amaahi\" mean?",
        "questionFr": "Que veut dire « I amaahi » ?",
        "correctAnswer": "Lend me",
        "options": [
          "Do you have a pen?",
          "Break, rest",
          "I don't have (any)",
          "Lend me"
        ],
        "correctAnswerFr": "Prête-moi",
        "optionsFr": [
          "As-tu un stylo ?",
          "Récréation, repos",
          "Je n'en ai pas",
          "Prête-moi"
        ],
        "explain": "\"I amaahi\" = Lend me.",
        "explainFr": "« I amaahi » = Prête-moi."
      },
      {
        "id": "so-k3b7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have (any)\" in Somali?",
        "questionFr": "Comment dit-on « Je n'en ai pas » en somali ?",
        "correctAnswer": "Ma haysto",
        "options": [
          "Nasasho",
          "Ma haysto",
          "Miis",
          "Waan haystaa"
        ],
        "explain": "\"Ma haysto\" = I don't have (any).",
        "explainFr": "« Ma haysto » = Je n'en ai pas."
      },
      {
        "id": "so-k3b7-m7",
        "type": "type-answer",
        "question": "Type \"Read\" in Somali",
        "questionFr": "Écris « Lis » en somali",
        "correctAnswer": "Akhri",
        "explain": "\"Akhri\" = Read.",
        "explainFr": "« Akhri » = Lis."
      },
      {
        "id": "so-k3b7-m8",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Somali",
        "questionFr": "Écris « Écoutez » en somali",
        "correctAnswer": "Dhegeysta",
        "explain": "\"-a\" at the end = all of you: dhegayso = listen, dhegeysta = listen, everyone.",
        "explainFr": "« -a » à la fin = vous tous : dhegayso = écoute, dhegeysta = écoutez."
      },
      {
        "id": "so-k3b7-m9",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "Ma aqaan",
        "options": [
          "Ma aqaan",
          "Waan aqaan",
          "Si fiican baad u samaysay",
          "Mahadsanid"
        ]
      },
      {
        "id": "so-k3b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Qalin\" mean?",
        "questionFr": "Que veut dire « Qalin » ?",
        "correctAnswer": "Pen, pencil",
        "options": [
          "Teach; learn (baro)",
          "Write",
          "Pen, pencil",
          "Letter (of the alphabet)"
        ],
        "correctAnswerFr": "Stylo, crayon",
        "optionsFr": [
          "Enseigne ; apprends (baro)",
          "Écris",
          "Stylo, crayon",
          "Lettre (de l'alphabet)"
        ],
        "explain": "\"Qalin\" = Pen, pencil.",
        "explainFr": "« Qalin » = Stylo, crayon."
      },
      {
        "id": "so-k3b7-m11",
        "type": "type-answer",
        "question": "Type \"Teach; learn (baro)\" in Somali",
        "questionFr": "Écris « Enseigne ; apprends (baro) » en somali",
        "correctAnswer": "Bar",
        "explain": "\"Bar\" = teach; \"baro\" = learn..",
        "explainFr": "« Bar » = enseigner ; « baro » = apprendre."
      },
      {
        "id": "so-k3b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Lesson\" in Somali?",
        "questionFr": "Comment dit-on « Leçon » en somali ?",
        "correctAnswer": "Cashar",
        "options": [
          "Akhri",
          "Cashar",
          "Xaraf",
          "Qor"
        ],
        "explain": "\"Cashar\" = Lesson.",
        "explainFr": "« Cashar » = Leçon."
      },
      {
        "id": "so-k3b7-m13",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Somali",
        "questionFr": "Écris « Levez-vous » en somali",
        "correctAnswer": "Kaca",
        "explain": "\"Kaca\" = Stand up (all of you).",
        "explainFr": "« Kaca » = Levez-vous."
      },
      {
        "id": "so-k3b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Somali?",
        "questionFr": "Comment dit-on « Taisez-vous » en somali ?",
        "correctAnswer": "Aamusa",
        "options": [
          "Aamusa",
          "Fadhiista",
          "Dhegeysta",
          "Si fiican baad u samayseen"
        ],
        "explain": "\"Aamus\" = be silent; \"aamusa\" = be silent, all of you.",
        "explainFr": "« Aamus » = tais-toi ; « aamusa » = taisez-vous."
      },
      {
        "id": "so-k3b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"I have it\" in Somali?",
        "questionFr": "Comment dit-on « Je l'ai » en somali ?",
        "correctAnswer": "Waan haystaa",
        "options": [
          "Nasasho",
          "I amaahi",
          "Waan haystaa",
          "Qalin ma haysaa?"
        ],
        "explain": "\"Waan haystaa\" = I have it.",
        "explainFr": "« Waan haystaa » = Je l'ai."
      },
      {
        "id": "so-k3b7-m16",
        "type": "multiple-choice",
        "question": "What does \"Waan haystaa\" mean?",
        "questionFr": "Que veut dire « Waan haystaa » ?",
        "correctAnswer": "I have it",
        "options": [
          "Table, desk",
          "Do you have a pen?",
          "I have it",
          "Lend me"
        ],
        "correctAnswerFr": "Je l'ai",
        "optionsFr": [
          "Table, bureau",
          "As-tu un stylo ?",
          "Je l'ai",
          "Prête-moi"
        ],
        "explain": "\"Waan haystaa\" = I have it.",
        "explainFr": "« Waan haystaa » = Je l'ai."
      },
      {
        "id": "so-k3b7-m17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fadhiista, buugaagtiinna fura.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fadhiista, buugaagtiinna fura. »",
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
        "explain": "Sit and open your books (\"fura\" = open, all of you).",
        "explainFr": "Asseyez-vous et ouvrez vos livres (« fura » = ouvrez).",
        "act": {
          "scene": "school",
          "line": "Fadhiista, buugaagtiinna fura."
        }
      },
      {
        "id": "so-k3b7-m18",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Magacaaga ku qor sabuuradda.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Magacaaga ku qor sabuuradda. »",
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
          "line": "Magacaaga ku qor sabuuradda.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "so-k3b7-q20",
        "type": "multiple-choice",
        "question": "The teacher smiles: \"Si fiican baad wax u baratay!\" What does he say?",
        "questionFr": "L'enseignant sourit : « Si fiican baad wax u baratay ! » Que dit-il ?",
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
          "line": "Si fiican baad wax u baratay!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "so-k3c-1",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Kow iyo toban: numbers 8-15",
    "titleFr": "Kow iyo toban : les nombres 8-15",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3c1-q1",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Somali?",
        "questionFr": "Comment se forme « onze » en somali ?",
        "correctAnswer": "One and ten: kow iyo toban",
        "options": [
          "One and ten: kow iyo toban",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Un et dix : kow iyo toban",
        "optionsFr": [
          "Un et dix : kow iyo toban",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "so-k3c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Kow iyo toban\" mean?",
        "questionFr": "Que veut dire « Kow iyo toban » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Fourteen",
          "Thirteen",
          "Twelve",
          "Eleven"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Quatorze",
          "Treize",
          "Douze",
          "Onze"
        ],
        "explain": "\"Kow iyo toban\" = one and ten: eleven. \"Iyo\" = and.",
        "explainFr": "« Kow iyo toban » = un et dix : onze. « Iyo » = et."
      },
      {
        "id": "so-k3c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Laba iyo toban\" mean?",
        "questionFr": "Que veut dire « Laba iyo toban » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Eleven",
          "Twelve",
          "Eight",
          "Fifteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Onze",
          "Douze",
          "Huit",
          "Quinze"
        ],
        "explain": "\"Laba iyo toban\" = Twelve.",
        "explainFr": "« Laba iyo toban » = Douze."
      },
      {
        "id": "so-k3c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Saddex iyo toban\" mean?",
        "questionFr": "Que veut dire « Saddex iyo toban » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Fourteen",
          "Twelve",
          "Eleven",
          "Thirteen"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Quatorze",
          "Douze",
          "Onze",
          "Treize"
        ],
        "explain": "\"Saddex iyo toban\" = Thirteen.",
        "explainFr": "« Saddex iyo toban » = Treize."
      },
      {
        "id": "so-k3c1-q5",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Siddeed moos i sii.\" Give the right number.",
        "questionFr": "Hodan demande : « Siddeed moos i sii. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Siddeed\" = eight.",
        "explainFr": "« Siddeed » = huit.",
        "act": {
          "scene": "food",
          "line": "Siddeed moos i sii.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Afar iyo toban\" mean?",
        "questionFr": "Que veut dire « Afar iyo toban » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Twelve",
          "Thirteen",
          "Fifteen",
          "Fourteen"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Douze",
          "Treize",
          "Quinze",
          "Quatorze"
        ],
        "explain": "\"Afar iyo toban\" = Fourteen.",
        "explainFr": "« Afar iyo toban » = Quatorze."
      },
      {
        "id": "so-k3c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Shan iyo toban\" mean?",
        "questionFr": "Que veut dire « Shan iyo toban » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Eight",
          "Thirteen",
          "Fifteen",
          "Fourteen"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Huit",
          "Treize",
          "Quinze",
          "Quatorze"
        ],
        "explain": "\"Shan iyo toban\" = Fifteen.",
        "explainFr": "« Shan iyo toban » = Quinze."
      },
      {
        "id": "so-k3c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Siddeed\" mean?",
        "questionFr": "Que veut dire « Siddeed » ?",
        "correctAnswer": "Eight",
        "options": [
          "Twelve",
          "Thirteen",
          "Eight",
          "Fifteen"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Douze",
          "Treize",
          "Huit",
          "Quinze"
        ],
        "explain": "\"Siddeed\" = Eight.",
        "explainFr": "« Siddeed » = Huit."
      },
      {
        "id": "so-k3c1-q9",
        "type": "multiple-choice",
        "question": "Awoowe Nuur asks: \"Sagaal moos, fadlan.\" Give the right number.",
        "questionFr": "Awoowe Nuur demande : « Sagaal moos, fadlan. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Sagaal\" = nine.",
        "explainFr": "« Sagaal » = neuf.",
        "act": {
          "scene": "food",
          "line": "Sagaal moos, fadlan.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Somali?",
        "questionFr": "Comment dit-on « Quatorze » en somali ?",
        "correctAnswer": "Afar iyo toban",
        "options": [
          "Afar iyo toban",
          "Kow iyo toban",
          "Saddex iyo toban",
          "Laba iyo toban"
        ],
        "explain": "\"Afar iyo toban\" = Fourteen.",
        "explainFr": "« Afar iyo toban » = Quatorze."
      },
      {
        "id": "so-k3c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Somali?",
        "questionFr": "Comment dit-on « Quinze » en somali ?",
        "correctAnswer": "Shan iyo toban",
        "options": [
          "Laba iyo toban",
          "Shan iyo toban",
          "Saddex iyo toban",
          "Siddeed"
        ],
        "explain": "\"Shan iyo toban\" = Fifteen.",
        "explainFr": "« Shan iyo toban » = Quinze."
      },
      {
        "id": "so-k3c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Somali?",
        "questionFr": "Comment dit-on « Treize » en somali ?",
        "correctAnswer": "Saddex iyo toban",
        "options": [
          "Kow iyo toban",
          "Afar iyo toban",
          "Shan iyo toban",
          "Saddex iyo toban"
        ],
        "explain": "\"Saddex iyo toban\" = Thirteen.",
        "explainFr": "« Saddex iyo toban » = Treize."
      },
      {
        "id": "so-k3c1-q13",
        "type": "multiple-choice",
        "question": "What is \"laba iyo toban\"?",
        "questionFr": "Que vaut « laba iyo toban » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "so-k3c1-q14",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Somali",
        "questionFr": "Écris « Onze » en somali",
        "correctAnswer": "Kow iyo toban",
        "explain": "\"Kow iyo toban\" = one and ten: eleven. \"Iyo\" = and.",
        "explainFr": "« Kow iyo toban » = un et dix : onze. « Iyo » = et."
      },
      {
        "id": "so-k3c1-q15",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Somali",
        "questionFr": "Écris « Douze » en somali",
        "correctAnswer": "Laba iyo toban",
        "explain": "\"Laba iyo toban\" = Twelve.",
        "explainFr": "« Laba iyo toban » = Douze."
      },
      {
        "id": "so-k3c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Somali?",
        "questionFr": "Comment dit-on « Douze » en somali ?",
        "correctAnswer": "Laba iyo toban",
        "options": [
          "Afar iyo toban",
          "Shan iyo toban",
          "Laba iyo toban",
          "Saddex iyo toban"
        ],
        "explain": "\"Laba iyo toban\" = Twelve.",
        "explainFr": "« Laba iyo toban » = Douze."
      },
      {
        "id": "so-k3c1-q17",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Toban saxan i keen.\" Give the right number.",
        "questionFr": "Hodan demande : « Toban saxan i keen. » Donne le bon nombre.",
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
          "line": "Toban saxan i keen.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "so-k3c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Somali?",
        "questionFr": "Comment dit-on « Huit » en somali ?",
        "correctAnswer": "Siddeed",
        "options": [
          "Saddex iyo toban",
          "Laba iyo toban",
          "Kow iyo toban",
          "Siddeed"
        ],
        "explain": "\"Siddeed\" = Eight.",
        "explainFr": "« Siddeed » = Huit."
      },
      {
        "id": "so-k3c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Somali?",
        "questionFr": "Comment dit-on « Onze » en somali ?",
        "correctAnswer": "Kow iyo toban",
        "options": [
          "Afar iyo toban",
          "Kow iyo toban",
          "Shan iyo toban",
          "Laba iyo toban"
        ],
        "explain": "\"Kow iyo toban\" = one and ten: eleven. \"Iyo\" = and.",
        "explainFr": "« Kow iyo toban » = un et dix : onze. « Iyo » = et."
      },
      {
        "id": "so-k3c1-q20",
        "type": "type-answer",
        "question": "Type \"Thirteen\" in Somali",
        "questionFr": "Écris « Treize » en somali",
        "correctAnswer": "Saddex iyo toban",
        "explain": "\"Saddex iyo toban\" = Thirteen.",
        "explainFr": "« Saddex iyo toban » = Treize."
      }
    ]
  },
  {
    "id": "so-k3c-2",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Labaatan: numbers to twenty",
    "titleFr": "Labaatan : les nombres jusqu'à vingt",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3c2-q1",
        "type": "multiple-choice",
        "question": "What does \"Lix iyo toban\" mean?",
        "questionFr": "Que veut dire « Lix iyo toban » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Seventeen",
          "Twenty",
          "Sixteen",
          "All of us"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Dix-sept",
          "Vingt",
          "Seize",
          "Nous tous"
        ],
        "explain": "\"Lix iyo toban\" = Sixteen.",
        "explainFr": "« Lix iyo toban » = Seize."
      },
      {
        "id": "so-k3c2-q2",
        "type": "multiple-choice",
        "question": "Which number is \"labaatan\"?",
        "questionFr": "Quel nombre est « labaatan » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "so-k3c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Toddoba iyo toban\" mean?",
        "questionFr": "Que veut dire « Toddoba iyo toban » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Seventeen",
          "All of us",
          "Eighteen",
          "Number"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-sept",
          "Nous tous",
          "Dix-huit",
          "Nombre"
        ],
        "explain": "\"Toddoba iyo toban\" = Seventeen.",
        "explainFr": "« Toddoba iyo toban » = Dix-sept."
      },
      {
        "id": "so-k3c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Siddeed iyo toban\" mean?",
        "questionFr": "Que veut dire « Siddeed iyo toban » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Sixteen",
          "All of us",
          "Eighteen",
          "Number"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Seize",
          "Nous tous",
          "Dix-huit",
          "Nombre"
        ],
        "explain": "\"Siddeed iyo toban\" = Eighteen.",
        "explainFr": "« Siddeed iyo toban » = Dix-huit."
      },
      {
        "id": "so-k3c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Sagaal iyo toban\" mean?",
        "questionFr": "Que veut dire « Sagaal iyo toban » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "All of us",
          "Twenty",
          "Number",
          "Nineteen"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Nous tous",
          "Vingt",
          "Nombre",
          "Dix-neuf"
        ],
        "explain": "\"Sagaal iyo toban\" = Nineteen.",
        "explainFr": "« Sagaal iyo toban » = Dix-neuf."
      },
      {
        "id": "so-k3c2-q6",
        "type": "multiple-choice",
        "question": "Count on: shan iyo toban, lix iyo toban, ...?",
        "questionFr": "Continue : shan iyo toban, lix iyo toban, ... ?",
        "correctAnswer": "Toddoba iyo toban",
        "options": [
          "Toddoba iyo toban",
          "Afar iyo toban",
          "Labaatan",
          "Kow iyo toban"
        ]
      },
      {
        "id": "so-k3c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Labaatan\" mean?",
        "questionFr": "Que veut dire « Labaatan » ?",
        "correctAnswer": "Twenty",
        "options": [
          "All of us",
          "Number",
          "Twenty",
          "Eighteen"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Nous tous",
          "Nombre",
          "Vingt",
          "Dix-huit"
        ],
        "explain": "\"Labaatan\" = Twenty.",
        "explainFr": "« Labaatan » = Vingt."
      },
      {
        "id": "so-k3c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Dhammaanteen\" mean?",
        "questionFr": "Que veut dire « Dhammaanteen » ?",
        "correctAnswer": "All of us",
        "options": [
          "All of us",
          "Eighteen",
          "Nineteen",
          "Sixteen"
        ],
        "correctAnswerFr": "Nous tous",
        "optionsFr": [
          "Nous tous",
          "Dix-huit",
          "Dix-neuf",
          "Seize"
        ],
        "explain": "\"Dhammaanteen\" = All of us.",
        "explainFr": "« Dhammaanteen » = Nous tous."
      },
      {
        "id": "so-k3c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Tiro\" mean?",
        "questionFr": "Que veut dire « Tiro » ?",
        "correctAnswer": "Number",
        "options": [
          "Sixteen",
          "Seventeen",
          "Number",
          "Nineteen"
        ],
        "correctAnswerFr": "Nombre",
        "optionsFr": [
          "Seize",
          "Dix-sept",
          "Nombre",
          "Dix-neuf"
        ],
        "explain": "\"Tiro\" = Number.",
        "explainFr": "« Tiro » = Nombre."
      },
      {
        "id": "so-k3c2-q10",
        "type": "multiple-choice",
        "question": "Hodan has 19 oranges. How does she say 19?",
        "questionFr": "Hodan a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "Sagaal iyo toban",
        "options": [
          "Sagaal iyo toban",
          "Siddeed iyo toban",
          "Sagaal",
          "Labaatan"
        ]
      },
      {
        "id": "so-k3c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"All of us\" in Somali?",
        "questionFr": "Comment dit-on « Nous tous » en somali ?",
        "correctAnswer": "Dhammaanteen",
        "options": [
          "Dhammaanteen",
          "Sagaal iyo toban",
          "Siddeed iyo toban",
          "Tiro"
        ],
        "explain": "\"Dhammaanteen\" = All of us.",
        "explainFr": "« Dhammaanteen » = Nous tous."
      },
      {
        "id": "so-k3c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Somali?",
        "questionFr": "Comment dit-on « Dix-neuf » en somali ?",
        "correctAnswer": "Sagaal iyo toban",
        "options": [
          "Tiro",
          "Labaatan",
          "Sagaal iyo toban",
          "Siddeed iyo toban"
        ],
        "explain": "\"Sagaal iyo toban\" = Nineteen.",
        "explainFr": "« Sagaal iyo toban » = Dix-neuf."
      },
      {
        "id": "so-k3c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Somali?",
        "questionFr": "Comment dit-on « Seize » en somali ?",
        "correctAnswer": "Lix iyo toban",
        "options": [
          "Tiro",
          "Lix iyo toban",
          "Siddeed iyo toban",
          "Labaatan"
        ],
        "explain": "\"Lix iyo toban\" = Sixteen.",
        "explainFr": "« Lix iyo toban » = Seize."
      },
      {
        "id": "so-k3c2-q14",
        "type": "multiple-choice",
        "question": "Cabdi counts 20 mangoes on the tree. How does he say 20?",
        "questionFr": "Cabdi compte 20 mangues sur l'arbre. Comment dit-il 20 ?",
        "correctAnswer": "Labaatan",
        "options": [
          "Labaatan",
          "Laba iyo toban",
          "Laba",
          "Toban"
        ]
      },
      {
        "id": "so-k3c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Somali?",
        "questionFr": "Comment dit-on « Vingt » en somali ?",
        "correctAnswer": "Labaatan",
        "options": [
          "Toddoba iyo toban",
          "Sagaal iyo toban",
          "Labaatan",
          "Dhammaanteen"
        ],
        "explain": "\"Labaatan\" = Twenty.",
        "explainFr": "« Labaatan » = Vingt."
      },
      {
        "id": "so-k3c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Somali?",
        "questionFr": "Comment dit-on « Dix-sept » en somali ?",
        "correctAnswer": "Toddoba iyo toban",
        "options": [
          "Dhammaanteen",
          "Sagaal iyo toban",
          "Toddoba iyo toban",
          "Lix iyo toban"
        ],
        "explain": "\"Toddoba iyo toban\" = Seventeen.",
        "explainFr": "« Toddoba iyo toban » = Dix-sept."
      },
      {
        "id": "so-k3c2-q17",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Somali",
        "questionFr": "Écris « Seize » en somali",
        "correctAnswer": "Lix iyo toban",
        "explain": "\"Lix iyo toban\" = Sixteen.",
        "explainFr": "« Lix iyo toban » = Seize."
      },
      {
        "id": "so-k3c2-q18",
        "type": "multiple-choice",
        "question": "\"Dhammaanteen, labaatan baan nahay.\" How many are you?",
        "questionFr": "« Dhammaanteen, labaatan baan nahay. » Combien êtes-vous ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "10",
          "2"
        ],
        "explain": "\"Dhammaanteen\" = all of us, \"... baan nahay\" = we are ....",
        "explainFr": "« Dhammaanteen » = nous tous, « ... baan nahay » = nous sommes ...."
      },
      {
        "id": "so-k3c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Somali?",
        "questionFr": "Comment dit-on « Dix-huit » en somali ?",
        "correctAnswer": "Siddeed iyo toban",
        "options": [
          "Dhammaanteen",
          "Siddeed iyo toban",
          "Tiro",
          "Labaatan"
        ],
        "explain": "\"Siddeed iyo toban\" = Eighteen.",
        "explainFr": "« Siddeed iyo toban » = Dix-huit."
      },
      {
        "id": "so-k3c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Number\" in Somali?",
        "questionFr": "Comment dit-on « Nombre » en somali ?",
        "correctAnswer": "Tiro",
        "options": [
          "Toddoba iyo toban",
          "Tiro",
          "Lix iyo toban",
          "Labaatan"
        ],
        "explain": "\"Tiro\" = Number.",
        "explainFr": "« Tiro » = Nombre."
      }
    ]
  },
  {
    "id": "so-k3c-3",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Immisa jir baad tahay? How old are you?",
    "titleFr": "Immisa jir baad tahay ? Quel âge as-tu ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3c3-q1",
        "type": "multiple-choice",
        "question": "Cabdi: \"Immisa jir baad tahay?\" What does he ask?",
        "questionFr": "Cabdi : « Immisa jir baad tahay ? » Que demande-t-il ?",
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
          "line": "Immisa jir baad tahay?",
          "reply": "Laba iyo toban jir baan ahay!"
        }
      },
      {
        "id": "so-k3c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Immisa jir baad tahay?\" mean?",
        "questionFr": "Que veut dire « Immisa jir baad tahay? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "Younger than",
          "Year",
          "How old are you?",
          "Young, small"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Plus jeune que",
          "Année",
          "Quel âge as-tu ?",
          "Jeune, petit"
        ],
        "explain": "\"Immisa jir\" = how many years old, \"baad tahay\" = are you.",
        "explainFr": "« Immisa jir » = de combien d'années, « baad tahay » = es-tu."
      },
      {
        "id": "so-k3c3-q3",
        "type": "multiple-choice",
        "question": "What does \"... jir baan ahay\" mean?",
        "questionFr": "Que veut dire « ... jir baan ahay » ?",
        "correctAnswer": "I am ... years old",
        "options": [
          "Young, small",
          "I am ... years old",
          "Older than",
          "Younger than"
        ],
        "correctAnswerFr": "J'ai ... ans",
        "optionsFr": [
          "Jeune, petit",
          "J'ai ... ans",
          "Plus âgé que",
          "Plus jeune que"
        ],
        "explain": "\"Toban jir baan ahay\" = I am ten. The number comes before jir: laba iyo toban jir = 12 years old.",
        "explainFr": "« Toban jir baan ahay » = j'ai dix ans. Le nombre vient avant jir : laba iyo toban jir = 12 ans."
      },
      {
        "id": "so-k3c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Sano\" mean?",
        "questionFr": "Que veut dire « Sano » ?",
        "correctAnswer": "Year",
        "options": [
          "I am ... years old",
          "Year",
          "Older than",
          "Young, small"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "J'ai ... ans",
          "Année",
          "Plus âgé que",
          "Jeune, petit"
        ],
        "explain": "\"Sano\" = Year.",
        "explainFr": "« Sano » = Année."
      },
      {
        "id": "so-k3c3-q5",
        "type": "multiple-choice",
        "question": "Cabdi: \"Laba iyo toban jir baan ahay.\" How old is he?",
        "questionFr": "Cabdi : « Laba iyo toban jir baan ahay. » Quel âge a-t-il ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "so-k3c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ka weyn\" mean?",
        "questionFr": "Que veut dire « Ka weyn » ?",
        "correctAnswer": "Older than",
        "options": [
          "I am ... years old",
          "Older than",
          "How old are you?",
          "Younger than"
        ],
        "correctAnswerFr": "Plus âgé que",
        "optionsFr": [
          "J'ai ... ans",
          "Plus âgé que",
          "Quel âge as-tu ?",
          "Plus jeune que"
        ],
        "explain": "\"Weyn\" = big, old; \"ka weyn\" = bigger, older than.",
        "explainFr": "« Weyn » = grand, âgé ; « ka weyn » = plus grand, plus âgé que."
      },
      {
        "id": "so-k3c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ka yar\" mean?",
        "questionFr": "Que veut dire « Ka yar » ?",
        "correctAnswer": "Younger than",
        "options": [
          "Younger than",
          "I am ... years old",
          "How old are you?",
          "Year"
        ],
        "correctAnswerFr": "Plus jeune que",
        "optionsFr": [
          "Plus jeune que",
          "J'ai ... ans",
          "Quel âge as-tu ?",
          "Année"
        ],
        "explain": "\"Ka yar\" = Younger than.",
        "explainFr": "« Ka yar » = Plus jeune que."
      },
      {
        "id": "so-k3c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Yar\" mean?",
        "questionFr": "Que veut dire « Yar » ?",
        "correctAnswer": "Young, small",
        "options": [
          "I am ... years old",
          "Older than",
          "Young, small",
          "Year"
        ],
        "correctAnswerFr": "Jeune, petit",
        "optionsFr": [
          "J'ai ... ans",
          "Plus âgé que",
          "Jeune, petit",
          "Année"
        ],
        "explain": "\"Yar\" = Young, small.",
        "explainFr": "« Yar » = Jeune, petit."
      },
      {
        "id": "so-k3c3-q9",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "Toban jir baan ahay"
      },
      {
        "id": "so-k3c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Young, small\" in Somali?",
        "questionFr": "Comment dit-on « Jeune, petit » en somali ?",
        "correctAnswer": "Yar",
        "options": [
          "Sano",
          "Ka yar",
          "... jir baan ahay",
          "Yar"
        ],
        "explain": "\"Yar\" = Young, small.",
        "explainFr": "« Yar » = Jeune, petit."
      },
      {
        "id": "so-k3c3-q11",
        "type": "type-answer",
        "question": "Type \"Younger than\" in Somali",
        "questionFr": "Écris « Plus jeune que » en somali",
        "correctAnswer": "Ka yar",
        "explain": "\"Ka yar\" = Younger than.",
        "explainFr": "« Ka yar » = Plus jeune que."
      },
      {
        "id": "so-k3c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Older than\" in Somali?",
        "questionFr": "Comment dit-on « Plus âgé que » en somali ?",
        "correctAnswer": "Ka weyn",
        "options": [
          "Yar",
          "Immisa jir baad tahay?",
          "Sano",
          "Ka weyn"
        ],
        "explain": "\"Weyn\" = big, old; \"ka weyn\" = bigger, older than.",
        "explainFr": "« Weyn » = grand, âgé ; « ka weyn » = plus grand, plus âgé que."
      },
      {
        "id": "so-k3c3-q13",
        "type": "multiple-choice",
        "question": "Hodan is 14, Cabdi 12. Who is older?",
        "questionFr": "Hodan a 14 ans, Cabdi 12. Qui est le plus âgé ?",
        "correctAnswer": "Hodan",
        "options": [
          "Hodan",
          "Cabdi",
          "Both",
          "Nobody"
        ],
        "correctAnswerFr": "Hodan",
        "optionsFr": [
          "Hodan",
          "Cabdi",
          "Les deux",
          "Personne"
        ],
        "explain": "\"Hodan waa ka weyn tahay Cabdi\" = Hodan is older than Cabdi. Cabdi is \"ka yar\", younger.",
        "explainFr": "« Hodan waa ka weyn tahay Cabdi » = Hodan est plus âgée que Cabdi. Cabdi est « ka yar », plus jeune."
      },
      {
        "id": "so-k3c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am ... years old\" in Somali?",
        "questionFr": "Comment dit-on « J'ai ... ans » en somali ?",
        "correctAnswer": "... jir baan ahay",
        "options": [
          "Yar",
          "Ka yar",
          "Immisa jir baad tahay?",
          "... jir baan ahay"
        ],
        "explain": "\"Toban jir baan ahay\" = I am ten. The number comes before jir: laba iyo toban jir = 12 years old.",
        "explainFr": "« Toban jir baan ahay » = j'ai dix ans. Le nombre vient avant jir : laba iyo toban jir = 12 ans."
      },
      {
        "id": "so-k3c3-q15",
        "type": "type-answer",
        "question": "Type \"Older than\" in Somali",
        "questionFr": "Écris « Plus âgé que » en somali",
        "correctAnswer": "Ka weyn",
        "explain": "\"Weyn\" = big, old; \"ka weyn\" = bigger, older than.",
        "explainFr": "« Weyn » = grand, âgé ; « ka weyn » = plus grand, plus âgé que."
      },
      {
        "id": "so-k3c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Somali?",
        "questionFr": "Comment dit-on « Année » en somali ?",
        "correctAnswer": "Sano",
        "options": [
          "Immisa jir baad tahay?",
          "Ka yar",
          "Sano",
          "... jir baan ahay"
        ],
        "explain": "\"Sano\" = Year.",
        "explainFr": "« Sano » = Année."
      },
      {
        "id": "so-k3c3-q17",
        "type": "multiple-choice",
        "question": "Awoowe Nuur: \"Toddobaatan jir baan ahay.\" Is he young?",
        "questionFr": "Awoowe Nuur : « Toddobaatan jir baan ahay. » Est-il jeune ?",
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
        "explain": "\"Toddobaatan\" = seventy (toddoba = seven, -aatan = tens).",
        "explainFr": "« Toddobaatan » = soixante-dix (toddoba = sept, -aatan = dizaines)."
      },
      {
        "id": "so-k3c3-q18",
        "type": "type-answer",
        "question": "Type \"Year\" in Somali",
        "questionFr": "Écris « Année » en somali",
        "correctAnswer": "Sano",
        "explain": "\"Sano\" = Year.",
        "explainFr": "« Sano » = Année."
      },
      {
        "id": "so-k3c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Younger than\" in Somali?",
        "questionFr": "Comment dit-on « Plus jeune que » en somali ?",
        "correctAnswer": "Ka yar",
        "options": [
          "... jir baan ahay",
          "Immisa jir baad tahay?",
          "Ka yar",
          "Yar"
        ],
        "explain": "\"Ka yar\" = Younger than.",
        "explainFr": "« Ka yar » = Plus jeune que."
      },
      {
        "id": "so-k3c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Somali?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en somali ?",
        "correctAnswer": "Immisa jir baad tahay?",
        "options": [
          "Immisa jir baad tahay?",
          "Ka weyn",
          "Yar",
          "Ka yar"
        ],
        "explain": "\"Immisa jir\" = how many years old, \"baad tahay\" = are you.",
        "explainFr": "« Immisa jir » = de combien d'années, « baad tahay » = es-tu."
      }
    ]
  },
  {
    "id": "so-k3c-4",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Dhalasho: birthdays",
    "titleFr": "Dhalasho : les anniversaires",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3c4-q1",
        "type": "multiple-choice",
        "question": "Hodan: \"Maanta waa dhalashadayda!\" What do you say?",
        "questionFr": "Hodan : « Maanta waa dhalashadayda ! » Que dis-tu ?",
        "correctAnswer": "Dhalasho wanaagsan!",
        "options": [
          "Dhalasho wanaagsan!",
          "Is arag!",
          "Iga raali ahaw!",
          "Aamusa!"
        ],
        "talk": {
          "who": "ada",
          "line": "Maanta waa dhalashadayda!",
          "wave": true,
          "reply": "Mahadsanid!"
        }
      },
      {
        "id": "so-k3c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Dhalasho\" mean?",
        "questionFr": "Que veut dire « Dhalasho » ?",
        "correctAnswer": "Birth, birthday",
        "options": [
          "Happy birthday",
          "God bless you",
          "Gift",
          "Birth, birthday"
        ],
        "correctAnswerFr": "Naissance, anniversaire",
        "optionsFr": [
          "Joyeux anniversaire",
          "Que Dieu te bénisse",
          "Cadeau",
          "Naissance, anniversaire"
        ],
        "explain": "\"Dhalasho\" = birth; \"maalinta dhalashada\" = the birthday.",
        "explainFr": "« Dhalasho » = naissance ; « maalinta dhalashada » = l'anniversaire."
      },
      {
        "id": "so-k3c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Dhalasho wanaagsan\" mean?",
        "questionFr": "Que veut dire « Dhalasho wanaagsan » ?",
        "correctAnswer": "Happy birthday",
        "options": [
          "Happy birthday",
          "Gift",
          "Today is my birthday",
          "God bless you"
        ],
        "correctAnswerFr": "Joyeux anniversaire",
        "optionsFr": [
          "Joyeux anniversaire",
          "Cadeau",
          "Aujourd'hui c'est mon anniversaire",
          "Que Dieu te bénisse"
        ],
        "explain": "\"Dhalasho wanaagsan\" = Happy birthday.",
        "explainFr": "« Dhalasho wanaagsan » = Joyeux anniversaire."
      },
      {
        "id": "so-k3c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Cimrigaagu ha raago\" mean?",
        "questionFr": "Que veut dire « Cimrigaagu ha raago » ?",
        "correctAnswer": "May your life be long",
        "options": [
          "Joy",
          "Gift",
          "God bless you",
          "May your life be long"
        ],
        "correctAnswerFr": "Longue vie à toi",
        "optionsFr": [
          "Joie",
          "Cadeau",
          "Que Dieu te bénisse",
          "Longue vie à toi"
        ],
        "explain": "\"Cimri\" = a lifetime, \"ha raago\" = may it last long: the blessing for a birthday.",
        "explainFr": "« Cimri » = une vie, « ha raago » = qu'elle dure longtemps : la bénédiction pour un anniversaire."
      },
      {
        "id": "so-k3c4-q5",
        "type": "multiple-choice",
        "question": "You give Hodan a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Hodan. Comment ça se dit ?",
        "correctAnswer": "Hadiyad",
        "options": [
          "Hadiyad",
          "Farxad",
          "Sano",
          "Tiro"
        ]
      },
      {
        "id": "so-k3c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Ilaahay ha ku barakeeyo\" mean?",
        "questionFr": "Que veut dire « Ilaahay ha ku barakeeyo » ?",
        "correctAnswer": "God bless you",
        "options": [
          "Today is my birthday",
          "May your life be long",
          "Joy",
          "God bless you"
        ],
        "correctAnswerFr": "Que Dieu te bénisse",
        "optionsFr": [
          "Aujourd'hui c'est mon anniversaire",
          "Longue vie à toi",
          "Joie",
          "Que Dieu te bénisse"
        ],
        "explain": "\"Ilaahay ha ku barakeeyo\" = God bless you.",
        "explainFr": "« Ilaahay ha ku barakeeyo » = Que Dieu te bénisse."
      },
      {
        "id": "so-k3c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Hadiyad\" mean?",
        "questionFr": "Que veut dire « Hadiyad » ?",
        "correctAnswer": "Gift",
        "options": [
          "Joy",
          "Happy birthday",
          "Gift",
          "May your life be long"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Joie",
          "Joyeux anniversaire",
          "Cadeau",
          "Longue vie à toi"
        ],
        "explain": "\"Hadiyad\" = Gift.",
        "explainFr": "« Hadiyad » = Cadeau."
      },
      {
        "id": "so-k3c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Farxad\" mean?",
        "questionFr": "Que veut dire « Farxad » ?",
        "correctAnswer": "Joy",
        "options": [
          "Gift",
          "Today is my birthday",
          "Joy",
          "Birth, birthday"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Cadeau",
          "Aujourd'hui c'est mon anniversaire",
          "Joie",
          "Naissance, anniversaire"
        ],
        "explain": "\"Farxad\" = Joy.",
        "explainFr": "« Farxad » = Joie."
      },
      {
        "id": "so-k3c4-q9",
        "type": "multiple-choice",
        "question": "Hodan is 13 today. How does she say it?",
        "questionFr": "Hodan a 13 ans aujourd'hui. Comment le dit-elle ?",
        "correctAnswer": "Saddex iyo toban jir baan ahay",
        "options": [
          "Saddex iyo toban jir baan ahay",
          "Saddex jir baan ahay",
          "Soddon jir baan ahay",
          "Toban jir baan ahay"
        ]
      },
      {
        "id": "so-k3c4-q10",
        "type": "multiple-choice",
        "question": "What does \"Maanta waa dhalashadayda\" mean?",
        "questionFr": "Que veut dire « Maanta waa dhalashadayda » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "May your life be long",
          "God bless you",
          "Today is my birthday",
          "Gift"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Longue vie à toi",
          "Que Dieu te bénisse",
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau"
        ],
        "explain": "\"Maanta waa dhalashadayda\" = Today is my birthday.",
        "explainFr": "« Maanta waa dhalashadayda » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "so-k3c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"God bless you\" in Somali?",
        "questionFr": "Comment dit-on « Que Dieu te bénisse » en somali ?",
        "correctAnswer": "Ilaahay ha ku barakeeyo",
        "options": [
          "Farxad",
          "Maanta waa dhalashadayda",
          "Ilaahay ha ku barakeeyo",
          "Dhalasho"
        ],
        "explain": "\"Ilaahay ha ku barakeeyo\" = God bless you.",
        "explainFr": "« Ilaahay ha ku barakeeyo » = Que Dieu te bénisse."
      },
      {
        "id": "so-k3c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Birth, birthday\" in Somali?",
        "questionFr": "Comment dit-on « Naissance, anniversaire » en somali ?",
        "correctAnswer": "Dhalasho",
        "options": [
          "Ilaahay ha ku barakeeyo",
          "Cimrigaagu ha raago",
          "Dhalasho",
          "Maanta waa dhalashadayda"
        ],
        "explain": "\"Dhalasho\" = birth; \"maalinta dhalashada\" = the birthday.",
        "explainFr": "« Dhalasho » = naissance ; « maalinta dhalashada » = l'anniversaire."
      },
      {
        "id": "so-k3c4-q13",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Cuntada keen, waa farxad!\"",
        "questionFr": "Fais ce que demande Hodan : « Cuntada keen, waa farxad! »",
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
        "explain": "A birthday meal: bring the food (\"waa farxad\" = it is a joy).",
        "explainFr": "Un repas d'anniversaire : apporte le repas (« waa farxad » = c'est la joie).",
        "act": {
          "scene": "kitchen",
          "line": "Cuntada keen, waa farxad!",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Happy birthday\" in Somali?",
        "questionFr": "Comment dit-on « Joyeux anniversaire » en somali ?",
        "correctAnswer": "Dhalasho wanaagsan",
        "options": [
          "Dhalasho",
          "Cimrigaagu ha raago",
          "Farxad",
          "Dhalasho wanaagsan"
        ],
        "explain": "\"Dhalasho wanaagsan\" = Happy birthday.",
        "explainFr": "« Dhalasho wanaagsan » = Joyeux anniversaire."
      },
      {
        "id": "so-k3c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Joy\" in Somali?",
        "questionFr": "Comment dit-on « Joie » en somali ?",
        "correctAnswer": "Farxad",
        "options": [
          "Dhalasho",
          "Dhalasho wanaagsan",
          "Farxad",
          "Ilaahay ha ku barakeeyo"
        ],
        "explain": "\"Farxad\" = Joy.",
        "explainFr": "« Farxad » = Joie."
      },
      {
        "id": "so-k3c4-q16",
        "type": "type-answer",
        "question": "Type \"Birth, birthday\" in Somali",
        "questionFr": "Écris « Naissance, anniversaire » en somali",
        "correctAnswer": "Dhalasho",
        "explain": "\"Dhalasho\" = birth; \"maalinta dhalashada\" = the birthday.",
        "explainFr": "« Dhalasho » = naissance ; « maalinta dhalashada » = l'anniversaire."
      },
      {
        "id": "so-k3c4-q17",
        "type": "type-answer",
        "question": "Wish Hodan a long life for her birthday.",
        "questionFr": "Souhaite longue vie à Hodan pour son anniversaire.",
        "correctAnswer": "Cimrigaagu ha raago"
      },
      {
        "id": "so-k3c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Somali?",
        "questionFr": "Comment dit-on « Cadeau » en somali ?",
        "correctAnswer": "Hadiyad",
        "options": [
          "Maanta waa dhalashadayda",
          "Dhalasho",
          "Farxad",
          "Hadiyad"
        ],
        "explain": "\"Hadiyad\" = Gift.",
        "explainFr": "« Hadiyad » = Cadeau."
      },
      {
        "id": "so-k3c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"May your life be long\" in Somali?",
        "questionFr": "Comment dit-on « Longue vie à toi » en somali ?",
        "correctAnswer": "Cimrigaagu ha raago",
        "options": [
          "Dhalasho",
          "Hadiyad",
          "Cimrigaagu ha raago",
          "Maanta waa dhalashadayda"
        ],
        "explain": "\"Cimri\" = a lifetime, \"ha raago\" = may it last long: the blessing for a birthday.",
        "explainFr": "« Cimri » = une vie, « ha raago » = qu'elle dure longtemps : la bénédiction pour un anniversaire."
      },
      {
        "id": "so-k3c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Somali?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en somali ?",
        "correctAnswer": "Maanta waa dhalashadayda",
        "options": [
          "Dhalasho wanaagsan",
          "Ilaahay ha ku barakeeyo",
          "Cimrigaagu ha raago",
          "Maanta waa dhalashadayda"
        ],
        "explain": "\"Maanta waa dhalashadayda\" = Today is my birthday.",
        "explainFr": "« Maanta waa dhalashadayda » = Aujourd'hui c'est mon anniversaire."
      }
    ]
  },
  {
    "id": "so-k3c-5",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the numbers chest",
    "titleFr": "Révision : le coffre des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3c5-q1",
        "type": "multiple-choice",
        "question": "Do what Hodan asks: \"Cuntada keen, waa farxad!\"",
        "questionFr": "Fais ce que demande Hodan : « Cuntada keen, waa farxad! »",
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
        "explain": "A birthday meal: bring the food (\"waa farxad\" = it is a joy).",
        "explainFr": "Un repas d'anniversaire : apporte le repas (« waa farxad » = c'est la joie).",
        "act": {
          "scene": "kitchen",
          "line": "Cuntada keen, waa farxad!",
          "npc": "woman"
        }
      },
      {
        "id": "so-k3c5-q2",
        "type": "multiple-choice",
        "question": "\"Dhammaanteen, labaatan baan nahay.\" How many are you?",
        "questionFr": "« Dhammaanteen, labaatan baan nahay. » Combien êtes-vous ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "10",
          "2"
        ],
        "explain": "\"Dhammaanteen\" = all of us, \"... baan nahay\" = we are ....",
        "explainFr": "« Dhammaanteen » = nous tous, « ... baan nahay » = nous sommes ...."
      },
      {
        "id": "so-k3c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Birth, birthday\" in Somali?",
        "questionFr": "Comment dit-on « Naissance, anniversaire » en somali ?",
        "correctAnswer": "Dhalasho",
        "options": [
          "Ilaahay ha ku barakeeyo",
          "Cimrigaagu ha raago",
          "Dhalasho",
          "Maanta waa dhalashadayda"
        ],
        "explain": "\"Dhalasho\" = birth; \"maalinta dhalashada\" = the birthday.",
        "explainFr": "« Dhalasho » = naissance ; « maalinta dhalashada » = l'anniversaire."
      },
      {
        "id": "so-k3c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Toddoba iyo toban\" mean?",
        "questionFr": "Que veut dire « Toddoba iyo toban » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Seventeen",
          "All of us",
          "Eighteen",
          "Number"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-sept",
          "Nous tous",
          "Dix-huit",
          "Nombre"
        ],
        "explain": "\"Toddoba iyo toban\" = Seventeen.",
        "explainFr": "« Toddoba iyo toban » = Dix-sept."
      },
      {
        "id": "so-k3c5-q5",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "Toban jir baan ahay"
      },
      {
        "id": "so-k3c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Ka yar\" mean?",
        "questionFr": "Que veut dire « Ka yar » ?",
        "correctAnswer": "Younger than",
        "options": [
          "Younger than",
          "I am ... years old",
          "How old are you?",
          "Year"
        ],
        "correctAnswerFr": "Plus jeune que",
        "optionsFr": [
          "Plus jeune que",
          "J'ai ... ans",
          "Quel âge as-tu ?",
          "Année"
        ],
        "explain": "\"Ka yar\" = Younger than.",
        "explainFr": "« Ka yar » = Plus jeune que."
      },
      {
        "id": "so-k3c5-q7",
        "type": "multiple-choice",
        "question": "What does \"... jir baan ahay\" mean?",
        "questionFr": "Que veut dire « ... jir baan ahay » ?",
        "correctAnswer": "I am ... years old",
        "options": [
          "Young, small",
          "I am ... years old",
          "Older than",
          "Younger than"
        ],
        "correctAnswerFr": "J'ai ... ans",
        "optionsFr": [
          "Jeune, petit",
          "J'ai ... ans",
          "Plus âgé que",
          "Plus jeune que"
        ],
        "explain": "\"Toban jir baan ahay\" = I am ten. The number comes before jir: laba iyo toban jir = 12 years old.",
        "explainFr": "« Toban jir baan ahay » = j'ai dix ans. Le nombre vient avant jir : laba iyo toban jir = 12 ans."
      },
      {
        "id": "so-k3c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Somali?",
        "questionFr": "Comment dit-on « Dix-neuf » en somali ?",
        "correctAnswer": "Sagaal iyo toban",
        "options": [
          "Tiro",
          "Labaatan",
          "Sagaal iyo toban",
          "Siddeed iyo toban"
        ],
        "explain": "\"Sagaal iyo toban\" = Nineteen.",
        "explainFr": "« Sagaal iyo toban » = Dix-neuf."
      },
      {
        "id": "so-k3c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Labaatan\" mean?",
        "questionFr": "Que veut dire « Labaatan » ?",
        "correctAnswer": "Twenty",
        "options": [
          "All of us",
          "Number",
          "Twenty",
          "Eighteen"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Nous tous",
          "Nombre",
          "Vingt",
          "Dix-huit"
        ],
        "explain": "\"Labaatan\" = Twenty.",
        "explainFr": "« Labaatan » = Vingt."
      },
      {
        "id": "so-k3c5-q10",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Somali",
        "questionFr": "Écris « Douze » en somali",
        "correctAnswer": "Laba iyo toban",
        "explain": "\"Laba iyo toban\" = Twelve.",
        "explainFr": "« Laba iyo toban » = Douze."
      },
      {
        "id": "so-k3c5-q11",
        "type": "multiple-choice",
        "question": "What does \"Dhalasho wanaagsan\" mean?",
        "questionFr": "Que veut dire « Dhalasho wanaagsan » ?",
        "correctAnswer": "Happy birthday",
        "options": [
          "Happy birthday",
          "Gift",
          "Today is my birthday",
          "God bless you"
        ],
        "correctAnswerFr": "Joyeux anniversaire",
        "optionsFr": [
          "Joyeux anniversaire",
          "Cadeau",
          "Aujourd'hui c'est mon anniversaire",
          "Que Dieu te bénisse"
        ],
        "explain": "\"Dhalasho wanaagsan\" = Happy birthday.",
        "explainFr": "« Dhalasho wanaagsan » = Joyeux anniversaire."
      },
      {
        "id": "so-k3c5-q12",
        "type": "multiple-choice",
        "question": "Hodan has 19 oranges. How does she say 19?",
        "questionFr": "Hodan a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "Sagaal iyo toban",
        "options": [
          "Sagaal iyo toban",
          "Siddeed iyo toban",
          "Sagaal",
          "Labaatan"
        ]
      },
      {
        "id": "so-k3c5-q13",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Siddeed moos i sii.\" Give the right number.",
        "questionFr": "Hodan demande : « Siddeed moos i sii. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Siddeed\" = eight.",
        "explainFr": "« Siddeed » = huit.",
        "act": {
          "scene": "food",
          "line": "Siddeed moos i sii.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3c5-q14",
        "type": "multiple-choice",
        "question": "What does \"Afar iyo toban\" mean?",
        "questionFr": "Que veut dire « Afar iyo toban » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Twelve",
          "Thirteen",
          "Fifteen",
          "Fourteen"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Douze",
          "Treize",
          "Quinze",
          "Quatorze"
        ],
        "explain": "\"Afar iyo toban\" = Fourteen.",
        "explainFr": "« Afar iyo toban » = Quatorze."
      },
      {
        "id": "so-k3c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Somali?",
        "questionFr": "Comment dit-on « Huit » en somali ?",
        "correctAnswer": "Siddeed",
        "options": [
          "Saddex iyo toban",
          "Laba iyo toban",
          "Kow iyo toban",
          "Siddeed"
        ],
        "explain": "\"Siddeed\" = Eight.",
        "explainFr": "« Siddeed » = Huit."
      },
      {
        "id": "so-k3c5-q16",
        "type": "multiple-choice",
        "question": "What does \"Dhalasho\" mean?",
        "questionFr": "Que veut dire « Dhalasho » ?",
        "correctAnswer": "Birth, birthday",
        "options": [
          "Happy birthday",
          "God bless you",
          "Gift",
          "Birth, birthday"
        ],
        "correctAnswerFr": "Naissance, anniversaire",
        "optionsFr": [
          "Joyeux anniversaire",
          "Que Dieu te bénisse",
          "Cadeau",
          "Naissance, anniversaire"
        ],
        "explain": "\"Dhalasho\" = birth; \"maalinta dhalashada\" = the birthday.",
        "explainFr": "« Dhalasho » = naissance ; « maalinta dhalashada » = l'anniversaire."
      },
      {
        "id": "so-k3c5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Older than\" in Somali?",
        "questionFr": "Comment dit-on « Plus âgé que » en somali ?",
        "correctAnswer": "Ka weyn",
        "options": [
          "Yar",
          "Immisa jir baad tahay?",
          "Sano",
          "Ka weyn"
        ],
        "explain": "\"Weyn\" = big, old; \"ka weyn\" = bigger, older than.",
        "explainFr": "« Weyn » = grand, âgé ; « ka weyn » = plus grand, plus âgé que."
      },
      {
        "id": "so-k3c5-q18",
        "type": "type-answer",
        "question": "Type \"Year\" in Somali",
        "questionFr": "Écris « Année » en somali",
        "correctAnswer": "Sano",
        "explain": "\"Sano\" = Year.",
        "explainFr": "« Sano » = Année."
      },
      {
        "id": "so-k3c5-q19",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Somali?",
        "questionFr": "Comment se forme « onze » en somali ?",
        "correctAnswer": "One and ten: kow iyo toban",
        "options": [
          "One and ten: kow iyo toban",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Un et dix : kow iyo toban",
        "optionsFr": [
          "Un et dix : kow iyo toban",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "so-k3c5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"God bless you\" in Somali?",
        "questionFr": "Comment dit-on « Que Dieu te bénisse » en somali ?",
        "correctAnswer": "Ilaahay ha ku barakeeyo",
        "options": [
          "Farxad",
          "Maanta waa dhalashadayda",
          "Ilaahay ha ku barakeeyo",
          "Dhalasho"
        ],
        "explain": "\"Ilaahay ha ku barakeeyo\" = God bless you.",
        "explainFr": "« Ilaahay ha ku barakeeyo » = Que Dieu te bénisse."
      }
    ]
  },
  {
    "id": "so-k3c-6",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Hodan's birthday",
    "titleFr": "L'anniversaire de Hodan",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3c6-q1",
        "type": "multiple-choice",
        "question": "Hodan's birthday party. Cabdi asks her \"Immisa jir baad tahay?\" She is 13. What does she say?",
        "questionFr": "La fête de Hodan. Cabdi lui demande « Immisa jir baad tahay ? » Elle a 13 ans. Que dit-elle ?",
        "correctAnswer": "Saddex iyo toban jir baan ahay",
        "options": [
          "Saddex iyo toban jir baan ahay",
          "Lix iyo toban jir baan ahay",
          "Labaatan jir baan ahay",
          "Ma aqaan"
        ]
      },
      {
        "id": "so-k3c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Young, small\" in Somali?",
        "questionFr": "Comment dit-on « Jeune, petit » en somali ?",
        "correctAnswer": "Yar",
        "options": [
          "Sano",
          "Ka yar",
          "... jir baan ahay",
          "Yar"
        ],
        "explain": "\"Yar\" = Young, small.",
        "explainFr": "« Yar » = Jeune, petit."
      },
      {
        "id": "so-k3c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Hadiyad\" mean?",
        "questionFr": "Que veut dire « Hadiyad » ?",
        "correctAnswer": "Gift",
        "options": [
          "Joy",
          "Happy birthday",
          "Gift",
          "May your life be long"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Joie",
          "Joyeux anniversaire",
          "Cadeau",
          "Longue vie à toi"
        ],
        "explain": "\"Hadiyad\" = Gift.",
        "explainFr": "« Hadiyad » = Cadeau."
      },
      {
        "id": "so-k3c6-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Somali?",
        "questionFr": "Comment dit-on « Douze » en somali ?",
        "correctAnswer": "Laba iyo toban",
        "options": [
          "Afar iyo toban",
          "Shan iyo toban",
          "Laba iyo toban",
          "Saddex iyo toban"
        ],
        "explain": "\"Laba iyo toban\" = Twelve.",
        "explainFr": "« Laba iyo toban » = Douze."
      },
      {
        "id": "so-k3c6-q5",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Toban saxan i keen.\" Give the right number.",
        "questionFr": "Hodan demande : « Toban saxan i keen. » Donne le bon nombre.",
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
          "line": "Toban saxan i keen.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "so-k3c6-q6",
        "type": "multiple-choice",
        "question": "What does \"... jir baan ahay\" mean?",
        "questionFr": "Que veut dire « ... jir baan ahay » ?",
        "correctAnswer": "I am ... years old",
        "options": [
          "Young, small",
          "I am ... years old",
          "Older than",
          "Younger than"
        ],
        "correctAnswerFr": "J'ai ... ans",
        "optionsFr": [
          "Jeune, petit",
          "J'ai ... ans",
          "Plus âgé que",
          "Plus jeune que"
        ],
        "explain": "\"Toban jir baan ahay\" = I am ten. The number comes before jir: laba iyo toban jir = 12 years old.",
        "explainFr": "« Toban jir baan ahay » = j'ai dix ans. Le nombre vient avant jir : laba iyo toban jir = 12 ans."
      },
      {
        "id": "so-k3c6-q7",
        "type": "multiple-choice",
        "question": "What does \"Sano\" mean?",
        "questionFr": "Que veut dire « Sano » ?",
        "correctAnswer": "Year",
        "options": [
          "I am ... years old",
          "Year",
          "Older than",
          "Young, small"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "J'ai ... ans",
          "Année",
          "Plus âgé que",
          "Jeune, petit"
        ],
        "explain": "\"Sano\" = Year.",
        "explainFr": "« Sano » = Année."
      },
      {
        "id": "so-k3c6-q8",
        "type": "multiple-choice",
        "question": "What does \"Laba iyo toban\" mean?",
        "questionFr": "Que veut dire « Laba iyo toban » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Eleven",
          "Twelve",
          "Eight",
          "Fifteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Onze",
          "Douze",
          "Huit",
          "Quinze"
        ],
        "explain": "\"Laba iyo toban\" = Twelve.",
        "explainFr": "« Laba iyo toban » = Douze."
      },
      {
        "id": "so-k3c6-q9",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Siddeed moos i sii.\" Give the right number.",
        "questionFr": "Hodan demande : « Siddeed moos i sii. » Donne le bon nombre.",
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
          "line": "Siddeed moos i sii.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3c6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Number\" in Somali?",
        "questionFr": "Comment dit-on « Nombre » en somali ?",
        "correctAnswer": "Tiro",
        "options": [
          "Toddoba iyo toban",
          "Tiro",
          "Lix iyo toban",
          "Labaatan"
        ],
        "explain": "\"Tiro\" = Number.",
        "explainFr": "« Tiro » = Nombre."
      },
      {
        "id": "so-k3c6-q11",
        "type": "multiple-choice",
        "question": "What does \"Tiro\" mean?",
        "questionFr": "Que veut dire « Tiro » ?",
        "correctAnswer": "Number",
        "options": [
          "Sixteen",
          "Seventeen",
          "Number",
          "Nineteen"
        ],
        "correctAnswerFr": "Nombre",
        "optionsFr": [
          "Seize",
          "Dix-sept",
          "Nombre",
          "Dix-neuf"
        ],
        "explain": "\"Tiro\" = Number.",
        "explainFr": "« Tiro » = Nombre."
      },
      {
        "id": "so-k3c6-q12",
        "type": "multiple-choice",
        "question": "What does \"Toddoba iyo toban\" mean?",
        "questionFr": "Que veut dire « Toddoba iyo toban » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Seventeen",
          "All of us",
          "Eighteen",
          "Number"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-sept",
          "Nous tous",
          "Dix-huit",
          "Nombre"
        ],
        "explain": "\"Toddoba iyo toban\" = Seventeen.",
        "explainFr": "« Toddoba iyo toban » = Dix-sept."
      },
      {
        "id": "so-k3c6-q13",
        "type": "multiple-choice",
        "question": "Everyone blesses Hodan. What do they say?",
        "questionFr": "Tout le monde bénit Hodan. Que disent-ils ?",
        "correctAnswer": "Cimrigaagu ha raago",
        "options": [
          "Cimrigaagu ha raago",
          "Is arag",
          "Habeen wanaagsan",
          "Iga raali ahaw"
        ]
      },
      {
        "id": "so-k3c6-q14",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Somali",
        "questionFr": "Écris « Onze » en somali",
        "correctAnswer": "Kow iyo toban",
        "explain": "\"Kow iyo toban\" = one and ten: eleven. \"Iyo\" = and.",
        "explainFr": "« Kow iyo toban » = un et dix : onze. « Iyo » = et."
      },
      {
        "id": "so-k3c6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"God bless you\" in Somali?",
        "questionFr": "Comment dit-on « Que Dieu te bénisse » en somali ?",
        "correctAnswer": "Ilaahay ha ku barakeeyo",
        "options": [
          "Farxad",
          "Maanta waa dhalashadayda",
          "Ilaahay ha ku barakeeyo",
          "Dhalasho"
        ],
        "explain": "\"Ilaahay ha ku barakeeyo\" = God bless you.",
        "explainFr": "« Ilaahay ha ku barakeeyo » = Que Dieu te bénisse."
      },
      {
        "id": "so-k3c6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Somali?",
        "questionFr": "Comment dit-on « Dix-sept » en somali ?",
        "correctAnswer": "Toddoba iyo toban",
        "options": [
          "Dhammaanteen",
          "Sagaal iyo toban",
          "Toddoba iyo toban",
          "Lix iyo toban"
        ],
        "explain": "\"Toddoba iyo toban\" = Seventeen.",
        "explainFr": "« Toddoba iyo toban » = Dix-sept."
      },
      {
        "id": "so-k3c6-q17",
        "type": "multiple-choice",
        "question": "20 friends come. How many?",
        "questionFr": "20 amis viennent. Combien ?",
        "correctAnswer": "Labaatan",
        "options": [
          "Labaatan",
          "Laba iyo toban",
          "Toban",
          "Shan iyo toban"
        ]
      },
      {
        "id": "so-k3c6-q18",
        "type": "type-answer",
        "question": "Type \"Thirteen\" in Somali",
        "questionFr": "Écris « Treize » en somali",
        "correctAnswer": "Saddex iyo toban",
        "explain": "\"Saddex iyo toban\" = Thirteen.",
        "explainFr": "« Saddex iyo toban » = Treize."
      },
      {
        "id": "so-k3c6-q19",
        "type": "multiple-choice",
        "question": "Cabdi counts 20 mangoes on the tree. How does he say 20?",
        "questionFr": "Cabdi compte 20 mangues sur l'arbre. Comment dit-il 20 ?",
        "correctAnswer": "Labaatan",
        "options": [
          "Labaatan",
          "Laba iyo toban",
          "Laba",
          "Toban"
        ]
      },
      {
        "id": "so-k3c6-q20",
        "type": "multiple-choice",
        "question": "What does \"Shan iyo toban\" mean?",
        "questionFr": "Que veut dire « Shan iyo toban » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Eight",
          "Thirteen",
          "Fifteen",
          "Fourteen"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Huit",
          "Treize",
          "Quinze",
          "Quatorze"
        ],
        "explain": "\"Shan iyo toban\" = Fifteen.",
        "explainFr": "« Shan iyo toban » = Quinze."
      }
    ]
  },
  {
    "id": "so-k3c-7",
    "stageId": "somali-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The numbers test",
    "titleFr": "L'épreuve des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "so-k3c7-q1",
        "type": "multiple-choice",
        "question": "The numbers test. The teacher writes 15. What is it?",
        "questionFr": "L'épreuve des nombres. L'enseignant écrit 15. Qu'est-ce que c'est ?",
        "correctAnswer": "Shan iyo toban",
        "options": [
          "Shan iyo toban",
          "Afar iyo toban",
          "Shan",
          "Labaatan"
        ],
        "talk": {
          "who": "elder",
          "line": "Tirodan waa maxay?"
        }
      },
      {
        "id": "so-k3c7-m1",
        "type": "multiple-choice",
        "question": "What does \"Laba iyo toban\" mean?",
        "questionFr": "Que veut dire « Laba iyo toban » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Eleven",
          "Twelve",
          "Eight",
          "Fifteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Onze",
          "Douze",
          "Huit",
          "Quinze"
        ],
        "explain": "\"Laba iyo toban\" = Twelve.",
        "explainFr": "« Laba iyo toban » = Douze."
      },
      {
        "id": "so-k3c7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Somali?",
        "questionFr": "Comment dit-on « Quatorze » en somali ?",
        "correctAnswer": "Afar iyo toban",
        "options": [
          "Afar iyo toban",
          "Kow iyo toban",
          "Saddex iyo toban",
          "Laba iyo toban"
        ],
        "explain": "\"Afar iyo toban\" = Fourteen.",
        "explainFr": "« Afar iyo toban » = Quatorze."
      },
      {
        "id": "so-k3c7-m3",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "Toban jir baan ahay"
      },
      {
        "id": "so-k3c7-m4",
        "type": "multiple-choice",
        "question": "Hodan is 14, Cabdi 12. Who is older?",
        "questionFr": "Hodan a 14 ans, Cabdi 12. Qui est le plus âgé ?",
        "correctAnswer": "Hodan",
        "options": [
          "Hodan",
          "Cabdi",
          "Both",
          "Nobody"
        ],
        "correctAnswerFr": "Hodan",
        "optionsFr": [
          "Hodan",
          "Cabdi",
          "Les deux",
          "Personne"
        ],
        "explain": "\"Hodan waa ka weyn tahay Cabdi\" = Hodan is older than Cabdi. Cabdi is \"ka yar\", younger.",
        "explainFr": "« Hodan waa ka weyn tahay Cabdi » = Hodan est plus âgée que Cabdi. Cabdi est « ka yar », plus jeune."
      },
      {
        "id": "so-k3c7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"May your life be long\" in Somali?",
        "questionFr": "Comment dit-on « Longue vie à toi » en somali ?",
        "correctAnswer": "Cimrigaagu ha raago",
        "options": [
          "Dhalasho",
          "Hadiyad",
          "Cimrigaagu ha raago",
          "Maanta waa dhalashadayda"
        ],
        "explain": "\"Cimri\" = a lifetime, \"ha raago\" = may it last long: the blessing for a birthday.",
        "explainFr": "« Cimri » = une vie, « ha raago » = qu'elle dure longtemps : la bénédiction pour un anniversaire."
      },
      {
        "id": "so-k3c7-m6",
        "type": "multiple-choice",
        "question": "Hodan has 19 oranges. How does she say 19?",
        "questionFr": "Hodan a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "Sagaal iyo toban",
        "options": [
          "Sagaal iyo toban",
          "Siddeed iyo toban",
          "Sagaal",
          "Labaatan"
        ]
      },
      {
        "id": "so-k3c7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Somali?",
        "questionFr": "Comment dit-on « Dix-huit » en somali ?",
        "correctAnswer": "Siddeed iyo toban",
        "options": [
          "Dhammaanteen",
          "Siddeed iyo toban",
          "Tiro",
          "Labaatan"
        ],
        "explain": "\"Siddeed iyo toban\" = Eighteen.",
        "explainFr": "« Siddeed iyo toban » = Dix-huit."
      },
      {
        "id": "so-k3c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Somali?",
        "questionFr": "Comment dit-on « Dix-sept » en somali ?",
        "correctAnswer": "Toddoba iyo toban",
        "options": [
          "Dhammaanteen",
          "Sagaal iyo toban",
          "Toddoba iyo toban",
          "Lix iyo toban"
        ],
        "explain": "\"Toddoba iyo toban\" = Seventeen.",
        "explainFr": "« Toddoba iyo toban » = Dix-sept."
      },
      {
        "id": "so-k3c7-m9",
        "type": "type-answer",
        "question": "Type \"Birth, birthday\" in Somali",
        "questionFr": "Écris « Naissance, anniversaire » en somali",
        "correctAnswer": "Dhalasho",
        "explain": "\"Dhalasho\" = birth; \"maalinta dhalashada\" = the birthday.",
        "explainFr": "« Dhalasho » = naissance ; « maalinta dhalashada » = l'anniversaire."
      },
      {
        "id": "so-k3c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Joy\" in Somali?",
        "questionFr": "Comment dit-on « Joie » en somali ?",
        "correctAnswer": "Farxad",
        "options": [
          "Dhalasho",
          "Dhalasho wanaagsan",
          "Farxad",
          "Ilaahay ha ku barakeeyo"
        ],
        "explain": "\"Farxad\" = Joy.",
        "explainFr": "« Farxad » = Joie."
      },
      {
        "id": "so-k3c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Immisa jir baad tahay?\" mean?",
        "questionFr": "Que veut dire « Immisa jir baad tahay? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "Younger than",
          "Year",
          "How old are you?",
          "Young, small"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Plus jeune que",
          "Année",
          "Quel âge as-tu ?",
          "Jeune, petit"
        ],
        "explain": "\"Immisa jir\" = how many years old, \"baad tahay\" = are you.",
        "explainFr": "« Immisa jir » = de combien d'années, « baad tahay » = es-tu."
      },
      {
        "id": "so-k3c7-m12",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Toban saxan i keen.\" Give the right number.",
        "questionFr": "Hodan demande : « Toban saxan i keen. » Donne le bon nombre.",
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
          "line": "Toban saxan i keen.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "so-k3c7-m13",
        "type": "multiple-choice",
        "question": "Hodan asks: \"Siddeed moos i sii.\" Give the right number.",
        "questionFr": "Hodan demande : « Siddeed moos i sii. » Donne le bon nombre.",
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
          "line": "Siddeed moos i sii.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "so-k3c7-m14",
        "type": "multiple-choice",
        "question": "What does \"Labaatan\" mean?",
        "questionFr": "Que veut dire « Labaatan » ?",
        "correctAnswer": "Twenty",
        "options": [
          "All of us",
          "Number",
          "Twenty",
          "Eighteen"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Nous tous",
          "Nombre",
          "Vingt",
          "Dix-huit"
        ],
        "explain": "\"Labaatan\" = Twenty.",
        "explainFr": "« Labaatan » = Vingt."
      },
      {
        "id": "so-k3c7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"God bless you\" in Somali?",
        "questionFr": "Comment dit-on « Que Dieu te bénisse » en somali ?",
        "correctAnswer": "Ilaahay ha ku barakeeyo",
        "options": [
          "Farxad",
          "Maanta waa dhalashadayda",
          "Ilaahay ha ku barakeeyo",
          "Dhalasho"
        ],
        "explain": "\"Ilaahay ha ku barakeeyo\" = God bless you.",
        "explainFr": "« Ilaahay ha ku barakeeyo » = Que Dieu te bénisse."
      },
      {
        "id": "so-k3c7-m16",
        "type": "multiple-choice",
        "question": "What does \"Kow iyo toban\" mean?",
        "questionFr": "Que veut dire « Kow iyo toban » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Fourteen",
          "Thirteen",
          "Twelve",
          "Eleven"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Quatorze",
          "Treize",
          "Douze",
          "Onze"
        ],
        "explain": "\"Kow iyo toban\" = one and ten: eleven. \"Iyo\" = and.",
        "explainFr": "« Kow iyo toban » = un et dix : onze. « Iyo » = et."
      },
      {
        "id": "so-k3c7-m17",
        "type": "multiple-choice",
        "question": "What does \"Siddeed\" mean?",
        "questionFr": "Que veut dire « Siddeed » ?",
        "correctAnswer": "Eight",
        "options": [
          "Twelve",
          "Thirteen",
          "Eight",
          "Fifteen"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Douze",
          "Treize",
          "Huit",
          "Quinze"
        ],
        "explain": "\"Siddeed\" = Eight.",
        "explainFr": "« Siddeed » = Huit."
      },
      {
        "id": "so-k3c7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Young, small\" in Somali?",
        "questionFr": "Comment dit-on « Jeune, petit » en somali ?",
        "correctAnswer": "Yar",
        "options": [
          "Sano",
          "Ka yar",
          "... jir baan ahay",
          "Yar"
        ],
        "explain": "\"Yar\" = Young, small.",
        "explainFr": "« Yar » = Jeune, petit."
      },
      {
        "id": "so-k3c7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Tirinta waad taqaannaa!\" What does he say?",
        "questionFr": "L'enseignant : « Tirinta waad taqaannaa ! » Que dit-il ?",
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
        "explain": "\"Tirinta\" = counting, \"waad taqaannaa\" = you know.",
        "explainFr": "« Tirinta » = le comptage, « waad taqaannaa » = tu sais.",
        "talk": {
          "who": "elder",
          "line": "Tirinta waad taqaannaa!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-3
  // <<< new course end
  // Stage 1, Mission 1: Greetings
  {
    id: 'so-vocab-1-1',
    stageId: 'somali-stage-1',
    lessonNumber: 1,
    type: 'vocabulary',
    title: 'Basic Greetings',
    titleFr: 'Salutations de base',
    xpReward: 10,
    exercises: [
      {
        id: 'so-v1-1-1',
        type: 'multiple-choice',
        question: 'How do you say "Hello" in Somali?',
        questionFr: 'Comment dit-on "Bonjour" en Somali?',
        correctAnswer: 'Salaan',
        correctAnswerFr: 'Salaan',
        options: ['Salaan', 'Nabadgelyo', 'Mahadsanid', 'Fadlan']
      },
      {
        id: 'so-v1-1-2',
        type: 'multiple-choice',
        question: 'What does "Salaan" mean?',
        questionFr: 'Que signifie "Salaan"?',
        correctAnswer: 'Hello',
        correctAnswerFr: 'Bonjour',
        options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
        optionsFr: ['Bonjour', 'Au revoir', 'Merci', 'S\'il vous plaît']
      },
      {
        id: 'so-v1-1-3',
        type: 'type-answer',
        question: 'Type the Somali word for "Goodbye"',
        questionFr: 'Tapez le mot Somali pour "Au revoir"',
        correctAnswer: 'Nabadgelyo',
        correctAnswerFr: 'Nabadgelyo'
      },
      {
        id: 'so-v1-1-4',
        type: 'multiple-choice',
        question: 'What is "Good morning" in Somali?',
        questionFr: 'Comment dit-on "Bonjour" (matin) en Somali?',
        correctAnswer: 'Subax wanaagsan',
        correctAnswerFr: 'Subax wanaagsan',
        options: ['Subax wanaagsan', 'Galab wanaagsan', 'Habeen wanaagsan', 'Salaan']
      },
      {
        id: 'so-v1-1-5',
        type: 'multiple-choice',
        question: '"Sidee tahay?" means:',
        questionFr: '"Sidee tahay?" signifie:',
        correctAnswer: 'How are you?',
        correctAnswerFr: 'Comment allez-vous?',
        options: ['Hello', 'How are you?', 'Thank you', 'Goodbye'],
        optionsFr: ['Bonjour', 'Comment allez-vous?', 'Merci', 'Au revoir']
      },
      {
        id: 'so-v1-1-6',
        type: 'type-answer',
        question: 'Type "Thank you" in Somali',
        questionFr: 'Tapez "Merci" en Somali',
        correctAnswer: 'Mahadsanid',
        correctAnswerFr: 'Mahadsanid'
      },
      {
        id: 'so-v1-1-7',
        type: 'multiple-choice',
        question: 'What is "Please" in Somali?',
        questionFr: 'Comment dit-on "S\'il vous plaît" en Somali?',
        correctAnswer: 'Fadlan',
        correctAnswerFr: 'Fadlan',
        options: ['Fadlan', 'Mahadsanid', 'Nabadgelyo', 'Salaan']
      },
      {
        id: 'so-v1-1-8',
        type: 'multiple-choice',
        question: 'How do you respond to "Sidee tahay?"?',
        questionFr: 'Comment répondez-vous à "Sidee tahay?"?',
        correctAnswer: 'Waan fiicanahay',
        correctAnswerFr: 'Waan fiicanahay',
        options: ['Waan fiicanahay', 'Salaan', 'Nabadgelyo', 'Mahadsanid']
      },
      {
        id: 'so-v1-1-9',
        type: 'type-answer',
        question: 'Type "Excuse me" in Somali',
        questionFr: 'Tapez "Excusez-moi" en Somali',
        correctAnswer: 'Iga raali ahow',
        correctAnswerFr: 'Iga raali ahow'
      },
      {
        id: 'so-v1-1-10',
        type: 'multiple-choice',
        question: 'What is "Sorry" in Somali?',
        questionFr: 'Comment dit-on "Désolé" en Somali?',
        correctAnswer: 'Waan ka xumahay',
        correctAnswerFr: 'Waan ka xumahay',
        options: ['Waan ka xumahay', 'Mahadsanid', 'Fadlan', 'Nabadgelyo']
      },
      {
        id: 'so-v1-1-11',
        type: 'multiple-choice',
        question: 'How do you say "Nice to meet you" in Somali?',
        questionFr: 'Comment dit-on "Ravi de vous rencontrer" en Somali?',
        correctAnswer: 'Waan ku faraxsanahay inaan ku barto',
        correctAnswerFr: 'Waan ku faraxsanahay inaan ku barto',
        options: ['Waan ku faraxsanahay inaan ku barto', 'Sidee tahay?', 'Salaan', 'Nabadgelyo']
      },
      {
        id: 'so-v1-1-12',
        type: 'type-answer',
        question: 'Type "See you later" in Somali',
        questionFr: 'Tapez "À bientôt" en Somali',
        correctAnswer: 'Is arag dambe',
        correctAnswerFr: 'Is arag dambe'
      },
      {
        id: 'so-v1-1-13',
        type: 'multiple-choice',
        question: 'What is "You\'re welcome" in Somali?',
        questionFr: 'Comment dit-on "De rien" en Somali?',
        correctAnswer: 'Adiga ayaa mudan',
        correctAnswerFr: 'Adiga ayaa mudan',
        options: ['Adiga ayaa mudan', 'Fadlan', 'Raali ahaan', 'Salaan']
      },
      {
        id: 'so-v1-1-14',
        type: 'multiple-choice',
        question: 'How do you say "Good evening" in Somali?',
        questionFr: 'Comment dit-on "Bonsoir" en Somali?',
        correctAnswer: 'Fiid wanaagsan',
        correctAnswerFr: 'Fiid wanaagsan',
        options: ['Fiid wanaagsan', 'Subax wanaagsan', 'Habeen wanaagsan', 'Salaan']
      },
      {
        id: 'so-v1-1-15',
        type: 'type-answer',
        question: 'Type "Good night" in Somali',
        questionFr: 'Tapez "Bonne nuit" en Somali',
        correctAnswer: 'Habeen wanaagsan',
        correctAnswerFr: 'Habeen wanaagsan'
      },
      {
        id: 'so-v1-1-16',
        type: 'multiple-choice',
        question: 'What is "Yes" in Somali?',
        questionFr: 'Comment dit-on "Oui" en Somali?',
        correctAnswer: 'Haa',
        correctAnswerFr: 'Haa',
        options: ['Haa', 'Maya', 'Mahadsanid', 'Salaan']
      },
      {
        id: 'so-v1-1-17',
        type: 'multiple-choice',
        question: 'How do you say "No" in Somali?',
        questionFr: 'Comment dit-on "Non" en Somali?',
        correctAnswer: 'Maya',
        correctAnswerFr: 'Maya',
        options: ['Maya', 'Haa', 'Nabadgelyo', 'Fadlan']
      },
      {
        id: 'so-v1-1-18',
        type: 'type-answer',
        question: 'Type "Maybe" in Somali',
        questionFr: 'Tapez "Peut-être" en Somali',
        correctAnswer: 'Laga yaabaa',
        correctAnswerFr: 'Laga yaabaa'
      },
      {
        id: 'so-v1-1-19',
        type: 'multiple-choice',
        question: 'What is "I don\'t understand" in Somali?',
        questionFr: 'Comment dit-on "Je ne comprends pas" en Somali?',
        correctAnswer: 'Ma fahmin',
        correctAnswerFr: 'Ma fahmin',
        options: ['Ma fahmin', 'Mahadsanid', 'Nabadgelyo', 'Raali ahaan']
      },
      {
        id: 'so-v1-1-20',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t know" in Somali?',
        questionFr: 'Comment dit-on "Je ne sais pas" en Somali?',
        correctAnswer: 'Ma aqaan',
        correctAnswerFr: 'Ma aqaan',
        options: ['Ma aqaan', 'Mahadsanid', 'Nabadgelyo', 'Raali ahaan']
      }
    ]
  },
  // Stage 1, Mission 2: Common Phrases
  {
    id: 'so-vocab-1-2',
    stageId: 'somali-stage-1',
    lessonNumber: 2,
    type: 'vocabulary',
    title: 'Common Phrases',
    titleFr: 'Phrases courantes',
    xpReward: 10,
    exercises: [
      {
        id: 'so-v1-2-1',
        type: 'multiple-choice',
        question: 'How do you say "What is your name?" in Somali?',
        questionFr: 'Comment dit-on "Comment vous appelez-vous?" en Somali?',
        correctAnswer: 'Magacaagu waa maxay?',
        correctAnswerFr: 'Magacaagu waa maxay?',
        options: ['Magacaagu waa maxay?', 'Mahadsanid maxay?', 'Nabadgelyo maxay?', 'Fadlan maxay?']
      },
      {
        id: 'so-v1-2-2',
        type: 'type-answer',
        question: 'Type "My name is..." in Somali',
        questionFr: 'Tapez "Je m\'appelle..." en Somali',
        correctAnswer: 'Magacaygu waa...',
        correctAnswerFr: 'Magacaygu waa...'
      },
      {
        id: 'so-v1-2-3',
        type: 'multiple-choice',
        question: 'What is "Where are you from?" in Somali?',
        questionFr: 'Comment dit-on "D\'où venez-vous?" en Somali?',
        correctAnswer: 'Halkee ka timid?',
        correctAnswerFr: 'Halkee ka timid?',
        options: ['Halkee ka timid?', 'Mahadsanid ka timid?', 'Nabadgelyo ka timid?', 'Fadlan ka timid?']
      },
      {
        id: 'so-v1-2-4',
        type: 'type-answer',
        question: 'Type "I am from..." in Somali',
        questionFr: 'Tapez "Je viens de..." en Somali',
        correctAnswer: 'Waxaan ka imid...',
        correctAnswerFr: 'Waxaan ka imid...'
      },
      {
        id: 'so-v1-2-5',
        type: 'multiple-choice',
        question: 'How do you say "How old are you?" in Somali?',
        questionFr: 'Comment dit-on "Quel âge avez-vous?" en Somali?',
        correctAnswer: 'Imisa jir ayaad tahay?',
        correctAnswerFr: 'Imisa jir ayaad tahay?',
        options: ['Imisa jir ayaad tahay?', 'Mahadsanid jir?', 'Nabadgelyo jir?', 'Fadlan jir?']
      },
      {
        id: 'so-v1-2-6',
        type: 'type-answer',
        question: 'Type "I am ... years old" in Somali',
        questionFr: 'Tapez "J\'ai ... ans" en Somali',
        correctAnswer: 'Waxaan ahay ... jir',
        correctAnswerFr: 'Waxaan ahay ... jir'
      },
      {
        id: 'so-v1-2-7',
        type: 'multiple-choice',
        question: 'What is "Where do you live?" in Somali?',
        questionFr: 'Comment dit-on "Où habitez-vous?" en Somali?',
        correctAnswer: 'Halkee ku nooshahay?',
        correctAnswerFr: 'Halkee ku nooshahay?',
        options: ['Halkee ku nooshahay?', 'Mahadsanid ku nooshahay?', 'Nabadgelyo ku nooshahay?', 'Fadlan ku nooshahay?']
      },
      {
        id: 'so-v1-2-8',
        type: 'type-answer',
        question: 'Type "I live in..." in Somali',
        questionFr: 'Tapez "J\'habite à..." en Somali',
        correctAnswer: 'Waxaan ku noolahay...',
        correctAnswerFr: 'Waxaan ku noolahay...'
      },
      {
        id: 'so-v1-2-9',
        type: 'multiple-choice',
        question: 'How do you say "What do you do?" in Somali?',
        questionFr: 'Comment dit-on "Que faites-vous?" en Somali?',
        correctAnswer: 'Maxaad samaysaa?',
        correctAnswerFr: 'Maxaad samaysaa?',
        options: ['Maxaad samaysaa?', 'Mahadsanid samaysaa?', 'Nabadgelyo samaysaa?', 'Fadlan samaysaa?']
      },
      {
        id: 'so-v1-2-10',
        type: 'type-answer',
        question: 'Type "I am a student" in Somali',
        questionFr: 'Tapez "Je suis étudiant" en Somali',
        correctAnswer: 'Waxaan ahay arday',
        correctAnswerFr: 'Waxaan ahay arday'
      },
      {
        id: 'so-v1-2-11',
        type: 'multiple-choice',
        question: 'What is "I am learning Somali" in Somali?',
        questionFr: 'Comment dit-on "J\'apprends le Somali" en Somali?',
        correctAnswer: 'Waxaan baranayaa Soomaali',
        correctAnswerFr: 'Waxaan baranayaa Soomaali',
        options: ['Waxaan baranayaa Soomaali', 'Mahadsanid Soomaali', 'Nabadgelyo Soomaali', 'Fadlan Soomaali']
      },
      {
        id: 'so-v1-2-12',
        type: 'type-answer',
        question: 'Type "I speak a little Somali" in Somali',
        questionFr: 'Tapez "Je parle un peu Somali" en Somali',
        correctAnswer: 'Waxaan ku hadlaa Soomaali yar',
        correctAnswerFr: 'Waxaan ku hadlaa Soomaali yar'
      },
      {
        id: 'so-v1-2-13',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t speak Somali well" in Somali?',
        questionFr: 'Comment dit-on "Je ne parle pas bien Somali" en Somali?',
        correctAnswer: 'Ma ku hadli karo Soomaali si fiican',
        correctAnswerFr: 'Ma ku hadli karo Soomaali si fiican',
        options: ['Ma ku hadli karo Soomaali si fiican', 'Mahadsanid Soomaali', 'Nabadgelyo Soomaali', 'Fadlan Soomaali']
      },
      {
        id: 'so-v1-2-14',
        type: 'type-answer',
        question: 'Type "Can you help me?" in Somali',
        questionFr: 'Tapez "Pouvez-vous m\'aider?" en Somali',
        correctAnswer: 'Ma i caawin kartaa?',
        correctAnswerFr: 'Ma i caawin kartaa?'
      },
      {
        id: 'so-v1-2-15',
        type: 'multiple-choice',
        question: 'What is "Of course" in Somali?',
        questionFr: 'Comment dit-on "Bien sûr" en Somali?',
        correctAnswer: 'Hubaal',
        correctAnswerFr: 'Hubaal',
        options: ['Hubaal', 'Maya', 'Mahadsanid', 'Fadlan']
      },
      {
        id: 'so-v1-2-16',
        type: 'multiple-choice',
        question: 'How do you say "I need help" in Somali?',
        questionFr: 'Comment dit-on "J\'ai besoin d\'aide" en Somali?',
        correctAnswer: 'Waxaan u baahanahay caawimaad',
        correctAnswerFr: 'Waxaan u baahanahay caawimaad',
        options: ['Waxaan u baahanahay caawimaad', 'Mahadsanid caawimaad', 'Nabadgelyo caawimaad', 'Fadlan caawimaad']
      },
      {
        id: 'so-v1-2-17',
        type: 'type-answer',
        question: 'Type "Can you repeat that?" in Somali',
        questionFr: 'Tapez "Pouvez-vous répéter?" en Somali',
        correctAnswer: 'Ma dib u dhihi kartaa?',
        correctAnswerFr: 'Ma dib u dhihi kartaa?'
      },
      {
        id: 'so-v1-2-18',
        type: 'multiple-choice',
        question: 'What is "Speak slowly" in Somali?',
        questionFr: 'Comment dit-on "Parlez lentement" en Somali?',
        correctAnswer: 'Ku hadal si tartiib ah',
        correctAnswerFr: 'Ku hadal si tartiib ah',
        options: ['Ku hadal si tartiib ah', 'Ku hadal mahadsanid', 'Ku hadal nabadgelyo', 'Ku hadal fadlan']
      },
      {
        id: 'so-v1-2-19',
        type: 'type-answer',
        question: 'Type "I understand" in Somali',
        questionFr: 'Tapez "Je comprends" en Somali',
        correctAnswer: 'Waan fahmay',
        correctAnswerFr: 'Waan fahmay'
      },
      {
        id: 'so-v1-2-20',
        type: 'multiple-choice',
        question: 'How do you say "That\'s correct" in Somali?',
        questionFr: 'Comment dit-on "C\'est correct" en Somali?',
        correctAnswer: 'Waa sax',
        correctAnswerFr: 'Waa sax',
        options: ['Waa sax', 'Waa khalad', 'Mahadsanid', 'Fadlan']
      }
    ]
  },
  // Stage 1, Mission 3: Basic Words
  {
    id: 'so-vocab-1-3',
    stageId: 'somali-stage-1',
    lessonNumber: 3,
    type: 'vocabulary',
    title: 'Basic Words',
    titleFr: 'Mots de base',
    xpReward: 10,
    exercises: [
      {
        id: 'so-v1-3-1',
        type: 'multiple-choice',
        question: 'What is "water" in Somali?',
        questionFr: 'Comment dit-on "eau" en Somali?',
        correctAnswer: 'Biyo',
        correctAnswerFr: 'Biyo',
        options: ['Biyo', 'Cunto', 'Guri', 'Qalin']
      },
      {
        id: 'so-v1-3-2',
        type: 'multiple-choice',
        question: 'What is "food" in Somali?',
        questionFr: 'Comment dit-on "nourriture" en Somali?',
        correctAnswer: 'Cunto',
        correctAnswerFr: 'Cunto',
        options: ['Cunto', 'Biyo', 'Guri', 'Qalin']
      },
      {
        id: 'so-v1-3-3',
        type: 'type-answer',
        question: 'Type "house" in Somali',
        questionFr: 'Tapez "maison" en Somali',
        correctAnswer: 'Guri',
        correctAnswerFr: 'Guri'
      },
      {
        id: 'so-v1-3-4',
        type: 'multiple-choice',
        question: 'What is "book" in Somali?',
        questionFr: 'Comment dit-on "livre" en Somali?',
        correctAnswer: 'Buug',
        correctAnswerFr: 'Buug',
        options: ['Buug', 'Qalin', 'Guri', 'Biyo']
      },
      {
        id: 'so-v1-3-5',
        type: 'multiple-choice',
        question: 'What is "pen" in Somali?',
        questionFr: 'Comment dit-on "stylo" en Somali?',
        correctAnswer: 'Qalin',
        correctAnswerFr: 'Qalin',
        options: ['Qalin', 'Buug', 'Guri', 'Biyo']
      },
      {
        id: 'so-v1-3-6',
        type: 'type-answer',
        question: 'Type "car" in Somali',
        questionFr: 'Tapez "voiture" en Somali',
        correctAnswer: 'Baabuur',
        correctAnswerFr: 'Baabuur'
      },
      {
        id: 'so-v1-3-7',
        type: 'multiple-choice',
        question: 'What is "money" in Somali?',
        questionFr: 'Comment dit-on "argent" en Somali?',
        correctAnswer: 'Lacag',
        correctAnswerFr: 'Lacag',
        options: ['Lacag', 'Baabuur', 'Guri', 'Biyo']
      },
      {
        id: 'so-v1-3-8',
        type: 'multiple-choice',
        question: 'What is "time" in Somali?',
        questionFr: 'Comment dit-on "temps" en Somali?',
        correctAnswer: 'Waqti',
        correctAnswerFr: 'Waqti',
        options: ['Waqti', 'Lacag', 'Baabuur', 'Guri']
      },
      {
        id: 'so-v1-3-9',
        type: 'type-answer',
        question: 'Type "day" in Somali',
        questionFr: 'Tapez "jour" en Somali',
        correctAnswer: 'Maalin',
        correctAnswerFr: 'Maalin'
      },
      {
        id: 'so-v1-3-10',
        type: 'multiple-choice',
        question: 'What is "night" in Somali?',
        questionFr: 'Comment dit-on "nuit" en Somali?',
        correctAnswer: 'Habeen',
        correctAnswerFr: 'Habeen',
        options: ['Habeen', 'Maalin', 'Waqti', 'Lacag']
      },
      {
        id: 'so-v1-3-11',
        type: 'multiple-choice',
        question: 'What is "family" in Somali?',
        questionFr: 'Comment dit-on "famille" en Somali?',
        correctAnswer: 'Qoys',
        correctAnswerFr: 'Qoys',
        options: ['Qoys', 'Habeen', 'Maalin', 'Waqti']
      },
      {
        id: 'so-v1-3-12',
        type: 'type-answer',
        question: 'Type "mother" in Somali',
        questionFr: 'Tapez "mère" en Somali',
        correctAnswer: 'Hooyo',
        correctAnswerFr: 'Hooyo'
      },
      {
        id: 'so-v1-3-13',
        type: 'multiple-choice',
        question: 'What is "father" in Somali?',
        questionFr: 'Comment dit-on "père" en Somali?',
        correctAnswer: 'Aabo',
        correctAnswerFr: 'Aabo',
        options: ['Aabo', 'Hooyo', 'Qoys', 'Habeen']
      },
      {
        id: 'so-v1-3-14',
        type: 'multiple-choice',
        question: 'What is "brother" in Somali?',
        questionFr: 'Comment dit-on "frère" en Somali?',
        correctAnswer: 'Walaalka',
        acceptedAnswers: ['Walaal'],
        correctAnswerFr: 'Walaalka',
        options: ['Walaalka', 'Aabo', 'Hooyo', 'Qoys']
      },
      {
        id: 'so-v1-3-15',
        type: 'type-answer',
        question: 'Type "sister" in Somali',
        questionFr: 'Tapez "sœur" en Somali',
        correctAnswer: 'Walaasha',
        correctAnswerFr: 'Walaasha'
      },
      {
        id: 'so-v1-3-16',
        type: 'multiple-choice',
        question: 'What is "friend" in Somali?',
        questionFr: 'Comment dit-on "ami" en Somali?',
        correctAnswer: 'Saaxiib',
        correctAnswerFr: 'Saaxiib',
        options: ['Saaxiib', 'Walaal', 'Aabo', 'Hooyo']
      },
      {
        id: 'so-v1-3-17',
        type: 'multiple-choice',
        question: 'What is "school" in Somali?',
        questionFr: 'Comment dit-on "école" en Somali?',
        correctAnswer: 'Dugsi',
        correctAnswerFr: 'Dugsi',
        options: ['Dugsi', 'Saaxiib', 'Walaal', 'Aabo']
      },
      {
        id: 'so-v1-3-18',
        type: 'type-answer',
        question: 'Type "teacher" in Somali',
        questionFr: 'Tapez "enseignant" en Somali',
        correctAnswer: 'Macallin',
        correctAnswerFr: 'Macallin'
      },
      {
        id: 'so-v1-3-19',
        type: 'multiple-choice',
        question: 'What is "student" in Somali?',
        questionFr: 'Comment dit-on "étudiant" en Somali?',
        correctAnswer: 'Arday',
        correctAnswerFr: 'Arday',
        options: ['Arday', 'Macallin', 'Dugsi', 'Saaxiib']
      },
      {
        id: 'so-v1-3-20',
        type: 'multiple-choice',
        question: 'What is "work" in Somali?',
        questionFr: 'Comment dit-on "travail" en Somali?',
        correctAnswer: 'Shaqo',
        correctAnswerFr: 'Shaqo',
        options: ['Shaqo', 'Arday', 'Macallin', 'Dugsi']
      }
    ]
  },
  // Stage 1, Mission 4: Essential Vocabulary
  {
    id: 'so-vocab-1-4',
    stageId: 'somali-stage-1',
    lessonNumber: 4,
    type: 'vocabulary',
    title: 'Essential Vocabulary',
    titleFr: 'Vocabulaire essentiel',
    xpReward: 10,
    exercises: [
      {
        id: 'so-v1-4-1',
        type: 'multiple-choice',
        question: 'What is "big" in Somali?',
        questionFr: 'Comment dit-on "grand" en Somali?',
        correctAnswer: 'Weyn',
        correctAnswerFr: 'Weyn',
        options: ['Weyn', 'Yar', 'Cusub', 'Qadiim']
      },
      {
        id: 'so-v1-4-2',
        type: 'multiple-choice',
        question: 'What is "small" in Somali?',
        questionFr: 'Comment dit-on "petit" en Somali?',
        correctAnswer: 'Yar',
        correctAnswerFr: 'Yar',
        options: ['Yar', 'Weyn', 'Cusub', 'Qadiim']
      },
      {
        id: 'so-v1-4-3',
        type: 'type-answer',
        question: 'Type "good" in Somali',
        questionFr: 'Tapez "bon" en Somali',
        correctAnswer: 'Wanaagsan',
        correctAnswerFr: 'Wanaagsan'
      },
      {
        id: 'so-v1-4-4',
        type: 'multiple-choice',
        question: 'What is "bad" in Somali?',
        questionFr: 'Comment dit-on "mauvais" en Somali?',
        correctAnswer: 'Xun',
        correctAnswerFr: 'Xun',
        options: ['Xun', 'Wanaagsan', 'Yar', 'Weyn']
      },
      {
        id: 'so-v1-4-5',
        type: 'multiple-choice',
        question: 'What is "new" in Somali?',
        questionFr: 'Comment dit-on "nouveau" en Somali?',
        correctAnswer: 'Cusub',
        correctAnswerFr: 'Cusub',
        options: ['Cusub', 'Qadiim', 'Xun', 'Wanaagsan']
      },
      {
        id: 'so-v1-4-6',
        type: 'type-answer',
        question: 'Type "old" in Somali',
        questionFr: 'Tapez "vieux" en Somali',
        correctAnswer: 'Duug',
        acceptedAnswers: ['Qadiim'],
        correctAnswerFr: 'Duug'
      },
      {
        id: 'so-v1-4-7',
        type: 'multiple-choice',
        question: 'What is "hot" in Somali?',
        questionFr: 'Comment dit-on "chaud" en Somali?',
        correctAnswer: 'Kulul',
        correctAnswerFr: 'Kulul',
        options: ['Kulul', 'Qabow', 'Cusub', 'Qadiim']
      },
      {
        id: 'so-v1-4-8',
        type: 'multiple-choice',
        question: 'What is "cold" in Somali?',
        questionFr: 'Comment dit-on "froid" en Somali?',
        correctAnswer: 'Qabow',
        correctAnswerFr: 'Qabow',
        options: ['Qabow', 'Kulul', 'Cusub', 'Qadiim']
      },
      {
        id: 'so-v1-4-9',
        type: 'type-answer',
        question: 'Type "fast" in Somali',
        questionFr: 'Tapez "rapide" en Somali',
        correctAnswer: 'Dhaqso',
        correctAnswerFr: 'Dhaqso'
      },
      {
        id: 'so-v1-4-10',
        type: 'multiple-choice',
        question: 'What is "slow" in Somali?',
        questionFr: 'Comment dit-on "lent" en Somali?',
        correctAnswer: 'Gaabis',
        correctAnswerFr: 'Gaabis',
        options: ['Gaabis', 'Dhaqso', 'Qabow', 'Kulul']
      },
      {
        id: 'so-v1-4-11',
        type: 'multiple-choice',
        question: 'What is "beautiful" in Somali?',
        questionFr: 'Comment dit-on "beau" en Somali?',
        correctAnswer: 'Qurux badan',
        correctAnswerFr: 'Qurux badan',
        options: ['Qurux badan', 'Gaagaaban', 'Dhaqso', 'Qabow']
      },
      {
        id: 'so-v1-4-12',
        type: 'type-answer',
        question: 'Type "ugly" in Somali',
        questionFr: 'Tapez "laid" en Somali',
        correctAnswer: 'Fool xun',
        correctAnswerFr: 'Fool xun'
      },
      {
        id: 'so-v1-4-13',
        type: 'multiple-choice',
        question: 'What is "easy" in Somali?',
        questionFr: 'Comment dit-on "facile" en Somali?',
        correctAnswer: 'Fudud',
        correctAnswerFr: 'Fudud',
        options: ['Fudud', 'Adag', 'Qurux la\'aan', 'Qurux badan']
      },
      {
        id: 'so-v1-4-14',
        type: 'multiple-choice',
        question: 'What is "difficult" in Somali?',
        questionFr: 'Comment dit-on "difficile" en Somali?',
        correctAnswer: 'Adag',
        correctAnswerFr: 'Adag',
        options: ['Adag', 'Fudud', 'Qurux la\'aan', 'Qurux badan']
      },
      {
        id: 'so-v1-4-15',
        type: 'type-answer',
        question: 'Type "expensive" in Somali',
        questionFr: 'Tapez "cher" en Somali',
        correctAnswer: 'Qiimo badan',
        correctAnswerFr: 'Qiimo badan'
      },
      {
        id: 'so-v1-4-16',
        type: 'multiple-choice',
        question: 'What is "cheap" in Somali?',
        questionFr: 'Comment dit-on "bon marché" en Somali?',
        correctAnswer: 'Qiimo yar',
        correctAnswerFr: 'Qiimo yar',
        options: ['Qiimo yar', 'Qiimo badan', 'Adag', 'Fudud']
      },
      {
        id: 'so-v1-4-17',
        type: 'multiple-choice',
        question: 'What is "clean" in Somali?',
        questionFr: 'Comment dit-on "propre" en Somali?',
        correctAnswer: 'Nadiif',
        correctAnswerFr: 'Nadiif',
        options: ['Nadiif', 'Wasakh', 'Qiimo yar', 'Qiimo badan']
      },
      {
        id: 'so-v1-4-18',
        type: 'type-answer',
        question: 'Type "dirty" in Somali',
        questionFr: 'Tapez "sale" en Somali',
        correctAnswer: 'Wasakh',
        correctAnswerFr: 'Wasakh'
      },
      {
        id: 'so-v1-4-19',
        type: 'multiple-choice',
        question: 'What is "full" in Somali?',
        questionFr: 'Comment dit-on "plein" en Somali?',
        correctAnswer: 'Buuxa',
        correctAnswerFr: 'Buuxa',
        options: ['Buuxa', 'Madhan', 'Wasakh', 'Nadiif']
      },
      {
        id: 'so-v1-4-20',
        type: 'multiple-choice',
        question: 'What is "empty" in Somali?',
        questionFr: 'Comment dit-on "vide" en Somali?',
        correctAnswer: 'Madhan',
        correctAnswerFr: 'Madhan',
        options: ['Madhan', 'Buuxa', 'Wasakh', 'Nadiif']
      }
    ]
  },
  // Stage 1, Mission 5: Practice & Review
  {
    id: 'so-vocab-1-5',
    stageId: 'somali-stage-1',
    lessonNumber: 5,
    type: 'vocabulary',
    title: 'Practice & Review',
    titleFr: 'Pratique et révision',
    xpReward: 15,
    exercises: [
      {
        id: 'so-v1-5-1',
        type: 'multiple-choice',
        question: 'What is "one" in Somali?',
        questionFr: 'Comment dit-on "un" en Somali?',
        correctAnswer: 'Kow',
        correctAnswerFr: 'Kow',
        options: ['Kow', 'Laba', 'Saddex', 'Afar']
      },
      {
        id: 'so-v1-5-2',
        type: 'multiple-choice',
        question: 'What is "two" in Somali?',
        questionFr: 'Comment dit-on "deux" en Somali?',
        correctAnswer: 'Laba',
        correctAnswerFr: 'Laba',
        options: ['Laba', 'Kow', 'Saddex', 'Afar']
      },
      {
        id: 'so-v1-5-3',
        type: 'type-answer',
        question: 'Type "three" in Somali',
        questionFr: 'Tapez "trois" en Somali',
        correctAnswer: 'Saddex',
        correctAnswerFr: 'Saddex'
      },
      {
        id: 'so-v1-5-4',
        type: 'multiple-choice',
        question: 'What is "four" in Somali?',
        questionFr: 'Comment dit-on "quatre" en Somali?',
        correctAnswer: 'Afar',
        correctAnswerFr: 'Afar',
        options: ['Afar', 'Saddex', 'Laba', 'Kow']
      },
      {
        id: 'so-v1-5-5',
        type: 'multiple-choice',
        question: 'What is "five" in Somali?',
        questionFr: 'Comment dit-on "cinq" en Somali?',
        correctAnswer: 'Shan',
        correctAnswerFr: 'Shan',
        options: ['Shan', 'Afar', 'Saddex', 'Laba']
      },
      {
        id: 'so-v1-5-6',
        type: 'type-answer',
        question: 'Type "six" in Somali',
        questionFr: 'Tapez "six" en Somali',
        correctAnswer: 'Lix',
        correctAnswerFr: 'Lix'
      },
      {
        id: 'so-v1-5-7',
        type: 'multiple-choice',
        question: 'What is "seven" in Somali?',
        questionFr: 'Comment dit-on "sept" en Somali?',
        correctAnswer: 'Todoba',
        correctAnswerFr: 'Todoba',
        options: ['Todoba', 'Lix', 'Shan', 'Afar']
      },
      {
        id: 'so-v1-5-8',
        type: 'multiple-choice',
        question: 'What is "eight" in Somali?',
        questionFr: 'Comment dit-on "huit" en Somali?',
        correctAnswer: 'Siddeed',
        correctAnswerFr: 'Siddeed',
        options: ['Siddeed', 'Todoba', 'Lix', 'Shan']
      },
      {
        id: 'so-v1-5-9',
        type: 'type-answer',
        question: 'Type "nine" in Somali',
        questionFr: 'Tapez "neuf" en Somali',
        correctAnswer: 'Sagaal',
        correctAnswerFr: 'Sagaal'
      },
      {
        id: 'so-v1-5-10',
        type: 'multiple-choice',
        question: 'What is "ten" in Somali?',
        questionFr: 'Comment dit-on "dix" en Somali?',
        correctAnswer: 'Toban',
        correctAnswerFr: 'Toban',
        options: ['Toban', 'Sagaal', 'Siddeed', 'Todoba']
      },
      {
        id: 'so-v1-5-11',
        type: 'multiple-choice',
        question: 'What is "red" in Somali?',
        questionFr: 'Comment dit-on "rouge" en Somali?',
        correctAnswer: 'Casaan',
        correctAnswerFr: 'Casaan',
        options: ['Casaan', 'Cagaar', 'Buluug', 'Caddaan']
      },
      {
        id: 'so-v1-5-12',
        type: 'type-answer',
        question: 'Type "blue" in Somali',
        questionFr: 'Tapez "bleu" en Somali',
        correctAnswer: 'Buluug',
        correctAnswerFr: 'Buluug'
      },
      {
        id: 'so-v1-5-13',
        type: 'multiple-choice',
        question: 'What is "green" in Somali?',
        questionFr: 'Comment dit-on "vert" en Somali?',
        correctAnswer: 'Cagaar',
        correctAnswerFr: 'Cagaar',
        options: ['Cagaar', 'Buluug', 'Casaan', 'Caddaan']
      },
      {
        id: 'so-v1-5-14',
        type: 'multiple-choice',
        question: 'What is "white" in Somali?',
        questionFr: 'Comment dit-on "blanc" en Somali?',
        correctAnswer: 'Caddaan',
        correctAnswerFr: 'Caddaan',
        options: ['Caddaan', 'Cagaar', 'Buluug', 'Casaan']
      },
      {
        id: 'so-v1-5-15',
        type: 'type-answer',
        question: 'Type "black" in Somali',
        questionFr: 'Tapez "noir" en Somali',
        correctAnswer: 'Madow',
        correctAnswerFr: 'Madow'
      },
      {
        id: 'so-v1-5-16',
        type: 'multiple-choice',
        question: 'What is "yellow" in Somali?',
        questionFr: 'Comment dit-on "jaune" en Somali?',
        correctAnswer: 'Jaale',
        correctAnswerFr: 'Jaale',
        options: ['Jaale', 'Madow', 'Caddaan', 'Cagaar']
      },
      {
        id: 'so-v1-5-17',
        type: 'multiple-choice',
        question: 'What is "orange" in Somali?',
        questionFr: 'Comment dit-on "orange" en Somali?',
        correctAnswer: 'Liimi',
        correctAnswerFr: 'Liimi',
        options: ['Liimi', 'Jaale', 'Madow', 'Caddaan']
      },
      {
        id: 'so-v1-5-18',
        type: 'type-answer',
        question: 'Type "purple" in Somali',
        questionFr: 'Tapez "violet" en Somali',
        correctAnswer: 'Basali',
        acceptedAnswers: ['Guduud'],
        correctAnswerFr: 'Basali'
      },
      {
        id: 'so-v1-5-19',
        type: 'multiple-choice',
        question: 'What is "brown" in Somali?',
        questionFr: 'Comment dit-on "marron" en Somali?',
        correctAnswer: 'Bunni',
        correctAnswerFr: 'Bunni',
        options: ['Bunni', 'Midabka', 'Liimi', 'Jaale']
      },
      {
        id: 'so-v1-5-20',
        type: 'multiple-choice',
        question: 'What is "gray" in Somali?',
        questionFr: 'Comment dit-on "gris" en Somali?',
        correctAnswer: 'Cawl',
        correctAnswerFr: 'Cawl',
        options: ['Cawl', 'Bunni', 'Midabka', 'Liimi']
      }
    ]
  }
  ,
  // Stage 1, Lesson 6: Self Introductions
  {
    id: 'so-s1-6',
    stageId: 'somali-stage-1',
    lessonNumber: 6,
    type: 'vocabulary',
    title: 'Self Introductions',
    titleFr: 'Se présenter',
    xpReward: 10,
    exercises: [
      {
        id: 'so-s1-6-1',
        type: 'multiple-choice',
        question: 'How do you say "My name is..." in Somali?',
        questionFr: 'Comment dit-on "Je m\'appelle..." en Somali?',
        correctAnswer: 'Magacaygu waa...',
        options: ['Magacaygu waa...', 'Magacaagu waa maxay?', 'Waxaan ahay...', 'Ku soo dhawoow']
      },
      {
        id: 'so-s1-6-2',
        type: 'multiple-choice',
        question: 'What does "Magacaygu waa..." mean?',
        questionFr: 'Que signifie "Magacaygu waa..."?',
        correctAnswer: 'My name is...',
        options: ['My name is...', 'I am from...', 'How old are you?', 'Welcome']
      },
      {
        id: 'so-s1-6-3',
        type: 'type-answer',
        question: 'Type "I am from..." in Somali',
        questionFr: 'Tapez "Je viens de..." en Somali',
        correctAnswer: 'Waxaan ka imid...'
      },
      {
        id: 'so-s1-6-4',
        type: 'multiple-choice',
        question: 'How do you ask "How old are you?" in Somali?',
        questionFr: 'Comment demande-t-on "Quel âge avez-vous?" en Somali?',
        correctAnswer: 'Imisa jir baad tahay?',
        options: ['Imisa jir baad tahay?', 'Magacaagu waa maxay?', 'Halkee ka timid?', 'Sidee tahay?']
      },
      {
        id: 'so-s1-6-5',
        type: 'fill-blank',
        question: 'Complete: "I am 25 years old" in Somali → Waxaan ahay ___ jir',
        questionFr: 'Complétez: "J\'ai 25 ans" en Somali → Waxaan ahay ___ jir',
        correctAnswer: '25',
        hint: 'Enter the number',
        hintFr: 'Entrez le nombre'
      },
      {
        id: 'so-s1-6-6',
        type: 'multiple-choice',
        question: 'What does "Waxaan ahay... jir" mean?',
        questionFr: 'Que signifie "Waxaan ahay... jir"?',
        correctAnswer: 'I am ... years old',
        options: ['I am ... years old', 'I am from...', 'My name is...', 'How old are you?']
      },
      {
        id: 'so-s1-6-7',
        type: 'type-answer',
        question: 'Type "Welcome" in Somali',
        questionFr: 'Tapez "Bienvenue" en Somali',
        correctAnswer: 'Ku soo dhawoow'
      },
      {
        id: 'so-s1-6-8',
        type: 'multiple-choice',
        question: 'How do you say "Welcome" in Somali?',
        questionFr: 'Comment dit-on "Bienvenue" en Somali?',
        correctAnswer: 'Ku soo dhawoow',
        options: ['Ku soo dhawoow', 'Nabadgelyo', 'Mahadsanid', 'Salaan']
      },
      {
        id: 'so-s1-6-9',
        type: 'multiple-choice',
        question: 'What is the correct phrase for "What is your name?" in Somali?',
        questionFr: 'Quelle est la phrase correcte pour "Comment vous appelez-vous?" en Somali?',
        correctAnswer: 'Magacaagu waa maxay?',
        options: ['Magacaagu waa maxay?', 'Sidee tahay?', 'Imisa jir baad tahay?', 'Halkee ka timid?']
      },
      {
        id: 'so-s1-6-10',
        type: 'fill-blank',
        question: 'Complete the phrase: "___ waa..." (My name is...)',
        questionFr: 'Complétez la phrase: "___ waa..." (Je m\'appelle...)',
        correctAnswer: 'Magacaygu',
        hint: 'First word meaning "my name"',
        hintFr: 'Premier mot signifiant "mon prénom"'
      },
      {
        id: 'so-s1-6-11',
        type: 'type-answer',
        question: 'Type "I am from..." in Somali (the phrase, not a specific place)',
        questionFr: 'Tapez "Je suis de..." en Somali (la phrase, pas un lieu précis)',
        correctAnswer: 'Waxaan ka imid...'
      },
      {
        id: 'so-s1-6-12',
        type: 'multiple-choice',
        question: '"Imisa jir baad tahay?" translates to:',
        questionFr: '"Imisa jir baad tahay?" se traduit par:',
        correctAnswer: 'How old are you?',
        options: ['How old are you?', 'Where are you from?', 'What is your name?', 'How are you?']
      },
      {
        id: 'so-s1-6-13',
        type: 'multiple-choice',
        question: 'To say "My name is Ali" in Somali you say:',
        questionFr: 'Pour dire "Je m\'appelle Ali" en Somali on dit:',
        correctAnswer: 'Magacaygu waa Ali',
        options: ['Magacaygu waa Ali', 'Magacaagu waa Ali?', 'Waxaan ahay Ali jir', 'Ku soo dhawoow Ali']
      },
      {
        id: 'so-s1-6-14',
        type: 'fill-blank',
        question: 'Complete: "Ku soo ___" (Welcome)',
        questionFr: 'Complétez: "Ku soo ___" (Bienvenue)',
        correctAnswer: 'dhawoow',
        hint: 'Second part of the welcome phrase',
        hintFr: 'Deuxième partie de la phrase de bienvenue'
      },
      {
        id: 'so-s1-6-15',
        type: 'type-answer',
        question: 'Type "How old are you?" in Somali',
        questionFr: 'Tapez "Quel âge avez-vous?" en Somali',
        correctAnswer: 'Imisa jir baad tahay?'
      },
      {
        id: 'so-s1-6-16',
        type: 'multiple-choice',
        question: 'Which phrase means "I am from Somalia"?',
        questionFr: 'Quelle phrase signifie "Je viens de Somalie"?',
        correctAnswer: 'Waxaan ka imid Soomaaliya',
        options: ['Waxaan ka imid Soomaaliya', 'Magacaygu waa Soomaaliya', 'Ku soo dhawoow Soomaaliya', 'Imisa jir Soomaaliya?']
      },
      {
        id: 'so-s1-6-17',
        type: 'multiple-choice',
        question: 'Which is the correct Somali question for "What is your name?"',
        questionFr: 'Quelle est la bonne question Somali pour "Comment vous appelez-vous?"',
        correctAnswer: 'Magacaagu waa maxay?',
        options: ['Magacaagu waa maxay?', 'Magacaygu waa maxay?', 'Waxaan ahay maxay?', 'Imisa jir maxay?']
      },
      {
        id: 'so-s1-6-18',
        type: 'fill-blank',
        question: 'Fill in: "Waxaan ahay ___ jir" (I am 30 years old)',
        questionFr: 'Remplissez: "Waxaan ahay ___ jir" (J\'ai 30 ans)',
        correctAnswer: '30',
        hint: 'Enter the number thirty',
        hintFr: 'Entrez le nombre trente'
      },
      {
        id: 'so-s1-6-19',
        type: 'type-answer',
        question: 'Type "Welcome" in Somali',
        questionFr: 'Tapez "Bienvenue" en Somali',
        correctAnswer: 'Ku soo dhawoow'
      },
      {
        id: 'so-s1-6-20',
        type: 'multiple-choice',
        question: '"Ku soo dhawoow" is used to express:',
        questionFr: '"Ku soo dhawoow" s\'utilise pour exprimer:',
        correctAnswer: 'Welcome',
        options: ['Welcome', 'Goodbye', 'Thank you', 'Sorry']
      }
    ]
  },
  // Stage 1, Lesson 7: Daily Phrases
  {
    id: 'so-s1-7',
    stageId: 'somali-stage-1',
    lessonNumber: 7,
    type: 'vocabulary',
    title: 'Daily Phrases',
    titleFr: 'Phrases quotidiennes',
    xpReward: 10,
    exercises: [
      {
        id: 'so-s1-7-1',
        type: 'multiple-choice',
        question: 'How do you say "Good morning" in Somali?',
        questionFr: 'Comment dit-on "Bonjour" (matin) en Somali?',
        correctAnswer: 'Subax wanaagsan',
        options: ['Subax wanaagsan', 'Galabnimo wanaagsan', 'Habeennimo wanaagsan', 'Nabadgelyo']
      },
      {
        id: 'so-s1-7-2',
        type: 'multiple-choice',
        question: 'What does "Subax wanaagsan" mean?',
        questionFr: 'Que signifie "Subax wanaagsan"?',
        correctAnswer: 'Good morning',
        options: ['Good morning', 'Good afternoon', 'Good night', 'Goodbye']
      },
      {
        id: 'so-s1-7-3',
        type: 'type-answer',
        question: 'Type "Good afternoon" in Somali',
        questionFr: 'Tapez "Bonne après-midi" en Somali',
        correctAnswer: 'Galabnimo wanaagsan'
      },
      {
        id: 'so-s1-7-4',
        type: 'multiple-choice',
        question: 'How do you say "Good night" in Somali?',
        questionFr: 'Comment dit-on "Bonne nuit" en Somali?',
        correctAnswer: 'Habeennimo wanaagsan',
        options: ['Habeennimo wanaagsan', 'Galabnimo wanaagsan', 'Subax wanaagsan', 'Nabad gelyo']
      },
      {
        id: 'so-s1-7-5',
        type: 'fill-blank',
        question: 'Complete: "___ wanaagsan" (Good morning)',
        questionFr: 'Complétez: "___ wanaagsan" (Bonjour - matin)',
        correctAnswer: 'Subax',
        hint: 'The word for "morning"',
        hintFr: 'Le mot pour "matin"'
      },
      {
        id: 'so-s1-7-6',
        type: 'multiple-choice',
        question: 'What does "Nabad gelyo" mean?',
        questionFr: 'Que signifie "Nabad gelyo"?',
        correctAnswer: 'Goodbye',
        options: ['Goodbye', 'Good morning', 'Good night', 'Good afternoon']
      },
      {
        id: 'so-s1-7-7',
        type: 'type-answer',
        question: 'Type "Goodbye" in Somali',
        questionFr: 'Tapez "Au revoir" en Somali',
        correctAnswer: 'Nabad gelyo'
      },
      {
        id: 'so-s1-7-8',
        type: 'multiple-choice',
        question: 'What does "Inshallah" mean?',
        questionFr: 'Que signifie "Inshallah"?',
        correctAnswer: 'God willing',
        options: ['God willing', 'Thank you', 'Sorry', 'Goodbye']
      },
      {
        id: 'so-s1-7-9',
        type: 'fill-blank',
        question: 'Complete: "Galabnimo ___" (Good afternoon)',
        questionFr: 'Complétez: "Galabnimo ___" (Bonne après-midi)',
        correctAnswer: 'wanaagsan',
        hint: 'The word meaning "good"',
        hintFr: 'Le mot signifiant "bon"'
      },
      {
        id: 'so-s1-7-10',
        type: 'type-answer',
        question: 'Type "God willing" in Somali/Arabic as used in Somali speech',
        questionFr: 'Tapez "Si Dieu le veut" en Somali/Arabe tel qu\'utilisé en Somali',
        correctAnswer: 'Inshallah'
      },
      {
        id: 'so-s1-7-11',
        type: 'multiple-choice',
        question: 'Which phrase is used in the evening?',
        questionFr: 'Quelle phrase utilise-t-on le soir?',
        correctAnswer: 'Fiid wanaagsan',
        options: ['Fiid wanaagsan', 'Subax wanaagsan', 'Nabad gelyo', 'Inshallah']
      },
      {
        id: 'so-s1-7-12',
        type: 'multiple-choice',
        question: '"Habeennimo wanaagsan" is said:',
        questionFr: '"Habeennimo wanaagsan" se dit:',
        correctAnswer: 'At night before sleep',
        options: ['At night before sleep', 'In the morning', 'In the afternoon', 'When leaving']
      },
      {
        id: 'so-s1-7-13',
        type: 'fill-blank',
        question: 'Complete: "Habeennimo ___" (Good night)',
        questionFr: 'Complétez: "Habeennimo ___" (Bonne nuit)',
        correctAnswer: 'wanaagsan',
        hint: 'Same word as in Subax wanaagsan',
        hintFr: 'Même mot que dans Subax wanaagsan'
      },
      {
        id: 'so-s1-7-14',
        type: 'type-answer',
        question: 'Type "Good morning" in Somali',
        questionFr: 'Tapez "Bonjour" (matin) en Somali',
        correctAnswer: 'Subax wanaagsan'
      },
      {
        id: 'so-s1-7-15',
        type: 'multiple-choice',
        question: 'What is "Nabad gelyo" used for?',
        questionFr: 'À quoi sert "Nabad gelyo"?',
        correctAnswer: 'Saying goodbye',
        options: ['Saying goodbye', 'Saying hello', 'Saying good morning', 'Saying good night']
      },
      {
        id: 'so-s1-7-16',
        type: 'multiple-choice',
        question: 'Which phrase is appropriate at sunrise?',
        questionFr: 'Quelle phrase est appropriée au lever du soleil?',
        correctAnswer: 'Subax wanaagsan',
        options: ['Subax wanaagsan', 'Habeennimo wanaagsan', 'Galabnimo wanaagsan', 'Nabad gelyo']
      },
      {
        id: 'so-s1-7-17',
        type: 'fill-blank',
        question: 'Fill in: "___ gelyo" (Goodbye)',
        questionFr: 'Remplissez: "___ gelyo" (Au revoir)',
        correctAnswer: 'Nabad',
        hint: 'The word for "peace"',
        hintFr: 'Le mot pour "paix"'
      },
      {
        id: 'so-s1-7-18',
        type: 'type-answer',
        question: 'Type "Good night" in Somali',
        questionFr: 'Tapez "Bonne nuit" en Somali',
        correctAnswer: 'Habeennimo wanaagsan'
      },
      {
        id: 'so-s1-7-19',
        type: 'multiple-choice',
        question: '"Inshallah" is borrowed from which language?',
        questionFr: '"Inshallah" est emprunté à quelle langue?',
        correctAnswer: 'Arabic',
        options: ['Arabic', 'English', 'French', 'Swahili']
      },
      {
        id: 'so-s1-7-20',
        type: 'type-answer',
        question: 'Type "Good afternoon" in Somali',
        questionFr: 'Tapez "Bonne après-midi" en Somali',
        correctAnswer: 'Galabnimo wanaagsan'
      }
    ]
  },
  // ── STAGE 2 ────────────────────────────────────────────────────────────────
  // Stage 2, Lesson 1: Please & Thank You
  {
    id: 'so-s2-1',
    stageId: 'somali-stage-2',
    lessonNumber: 1,
    type: 'vocabulary',
    title: 'Please & Thank You',
    titleFr: 'S\'il vous plaît & Merci',
    xpReward: 15,
    exercises: [
      {
        id: 'so-s2-1-1',
        type: 'multiple-choice',
        question: 'How do you say "Please" in Somali?',
        questionFr: 'Comment dit-on "S\'il vous plaît" en Somali?',
        correctAnswer: 'Fadlan',
        options: ['Fadlan', 'Mahadsanid', 'Adiga ayaa mudan', 'Waad ku mahadsan tahay']
      },
      {
        id: 'so-s2-1-2',
        type: 'multiple-choice',
        question: 'What does "Mahadsanid" mean?',
        questionFr: 'Que signifie "Mahadsanid"?',
        correctAnswer: 'Thank you',
        options: ['Thank you', 'Please', 'You\'re welcome', 'Sorry']
      },
      {
        id: 'so-s2-1-3',
        type: 'type-answer',
        question: 'Type "Thank you very much" in Somali',
        questionFr: 'Tapez "Merci beaucoup" en Somali',
        correctAnswer: 'Aad ayaad u mahadsan tahay'
      },
      {
        id: 'so-s2-1-4',
        type: 'multiple-choice',
        question: 'How do you say "You\'re welcome" in Somali?',
        questionFr: 'Comment dit-on "De rien" en Somali?',
        correctAnswer: 'Adiga ayaa mudan',
        options: ['Adiga ayaa mudan', 'Mahadsanid', 'Fadlan', 'Waan ku mahadsan tahay']
      },
      {
        id: 'so-s2-1-5',
        type: 'fill-blank',
        question: 'Complete: "___ ayaa mudan" (You\'re welcome)',
        questionFr: 'Complétez: "___ ayaa mudan" (De rien)',
        correctAnswer: 'Adiga',
        hint: 'The Somali word for "you"',
        hintFr: 'Le mot Somali pour "toi/vous"'
      },
      {
        id: 'so-s2-1-6',
        type: 'multiple-choice',
        question: '"Waad ku mahadsan tahay" means:',
        questionFr: '"Waad ku mahadsan tahay" signifie:',
        correctAnswer: 'I thank you',
        options: ['I thank you', 'Thank you very much', 'You\'re welcome', 'Please']
      },
      {
        id: 'so-s2-1-7',
        type: 'type-answer',
        question: 'Type "Please" in Somali',
        questionFr: 'Tapez "S\'il vous plaît" en Somali',
        correctAnswer: 'Fadlan'
      },
      {
        id: 'so-s2-1-8',
        type: 'multiple-choice',
        question: 'Which phrase means "Thank you very much"?',
        questionFr: 'Quelle phrase signifie "Merci beaucoup"?',
        correctAnswer: 'Aad ayaad u mahadsan tahay',
        options: ['Aad ayaad u mahadsan tahay', 'Mahadsanid', 'Fadlan', 'Adiga ayaa mudan']
      },
      {
        id: 'so-s2-1-9',
        type: 'fill-blank',
        question: 'Complete: "Aad ayaad u ___ tahay" (Thank you very much)',
        questionFr: 'Complétez: "Aad ayaad u ___ tahay" (Merci beaucoup)',
        correctAnswer: 'mahadsan',
        hint: 'The root word related to "thanks"',
        hintFr: 'Le mot racine lié à "merci"'
      },
      {
        id: 'so-s2-1-10',
        type: 'type-answer',
        question: 'Type "Thank you" in Somali',
        questionFr: 'Tapez "Merci" en Somali',
        correctAnswer: 'Mahadsanid'
      },
      {
        id: 'so-s2-1-11',
        type: 'multiple-choice',
        question: 'When someone says "Mahadsanid" you reply with:',
        questionFr: 'Quand quelqu\'un dit "Mahadsanid" vous répondez:',
        correctAnswer: 'Adiga ayaa mudan',
        options: ['Adiga ayaa mudan', 'Mahadsanid', 'Fadlan', 'Waan ku mahadsan tahay']
      },
      {
        id: 'so-s2-1-12',
        type: 'multiple-choice',
        question: '"Fadlan" is placed in a sentence to mean:',
        questionFr: '"Fadlan" est placé dans une phrase pour signifier:',
        correctAnswer: 'Please',
        options: ['Please', 'Thank you', 'Sorry', 'Welcome']
      },
      {
        id: 'so-s2-1-13',
        type: 'fill-blank',
        question: 'Complete: "Waad ku ___ tahay" (I thank you)',
        questionFr: 'Complétez: "Waad ku ___ tahay" (Je vous remercie)',
        correctAnswer: 'mahadsan',
        hint: 'Related to the word for thanks',
        hintFr: 'Lié au mot pour remerciement'
      },
      {
        id: 'so-s2-1-14',
        type: 'type-answer',
        question: 'Type "You\'re welcome" in Somali',
        questionFr: 'Tapez "De rien" en Somali',
        correctAnswer: 'Adiga ayaa mudan'
      },
      {
        id: 'so-s2-1-15',
        type: 'multiple-choice',
        question: 'Which is the most formal way to say thank you in Somali?',
        questionFr: 'Quelle est la façon la plus formelle de dire merci en Somali?',
        correctAnswer: 'Aad ayaad u mahadsan tahay',
        options: ['Aad ayaad u mahadsan tahay', 'Mahadsanid', 'Fadlan', 'Haa']
      },
      {
        id: 'so-s2-1-16',
        type: 'multiple-choice',
        question: 'To ask someone politely for water you say:',
        questionFr: 'Pour demander poliment de l\'eau vous dites:',
        correctAnswer: 'Fadlan biyo i sii',
        options: ['Fadlan biyo i sii', 'Biyo mahadsanid', 'Adiga biyo mudan', 'Biyo wanaagsan']
      },
      {
        id: 'so-s2-1-17',
        type: 'fill-blank',
        question: 'Fill in: "Mahad___" (Thank you — common short form)',
        questionFr: 'Remplissez: "Mahad___" (Merci — forme courte courante)',
        correctAnswer: 'sanid',
        hint: 'The suffix that completes "thanks"',
        hintFr: 'Le suffixe qui complète "merci"'
      },
      {
        id: 'so-s2-1-18',
        type: 'type-answer',
        question: 'Type "I thank you" in Somali',
        questionFr: 'Tapez "Je vous remercie" en Somali',
        correctAnswer: 'Waan kuu mahadcelinayaa'
      },
      {
        id: 'so-s2-1-19',
        type: 'multiple-choice',
        question: 'What does "Fadlan" translate to?',
        questionFr: 'Que signifie "Fadlan"?',
        correctAnswer: 'Please',
        options: ['Please', 'Thank you', 'Goodbye', 'Welcome']
      },
      {
        id: 'so-s2-1-20',
        type: 'type-answer',
        question: 'Type "Thank you very much" in Somali',
        questionFr: 'Tapez "Merci beaucoup" en Somali',
        correctAnswer: 'Aad ayaad u mahadsan tahay'
      }
    ]
  },
  // Stage 2, Lesson 2: Apologies
  {
    id: 'so-s2-2',
    stageId: 'somali-stage-2',
    lessonNumber: 2,
    type: 'vocabulary',
    title: 'Apologies',
    titleFr: 'Excuses',
    xpReward: 15,
    exercises: [
      {
        id: 'so-s2-2-1',
        type: 'multiple-choice',
        question: 'How do you say "Sorry / Forgive me" in Somali?',
        questionFr: 'Comment dit-on "Pardon / Excuse-moi" en Somali?',
        correctAnswer: 'Raali ka ahow',
        options: ['Raali ka ahow', 'Waa xun tahay', 'Adaa cafis leh', 'Maxaa dhacay?']
      },
      {
        id: 'so-s2-2-2',
        type: 'multiple-choice',
        question: 'What does "Waan ka xumahay" mean?',
        questionFr: 'Que signifie "Waan ka xumahay"?',
        correctAnswer: 'I\'m sorry',
        options: ['I\'m sorry', 'Forgive me', 'No problem', 'You are forgiven']
      },
      {
        id: 'so-s2-2-3',
        type: 'type-answer',
        question: 'Type "Sorry / Forgive me" in Somali',
        questionFr: 'Tapez "Pardon / Excuse-moi" en Somali',
        correctAnswer: 'Raali ka ahow'
      },
      {
        id: 'so-s2-2-4',
        type: 'multiple-choice',
        question: '"Waan ku cafiyay" means:',
        questionFr: '"Waan ku cafiyay" signifie:',
        correctAnswer: 'You are forgiven',
        options: ['You are forgiven', 'I\'m sorry', 'No problem', 'Forgive me']
      },
      {
        id: 'so-s2-2-5',
        type: 'fill-blank',
        question: 'Complete: "Raali ___ ahow" (Sorry / Forgive me)',
        questionFr: 'Complétez: "Raali ___ ahow" (Pardon)',
        correctAnswer: 'ka',
        hint: 'A short preposition meaning "from/of"',
        hintFr: 'Une courte préposition signifiant "de"'
      },
      {
        id: 'so-s2-2-6',
        type: 'multiple-choice',
        question: 'How do you ask "Are you upset?" in Somali?',
        questionFr: 'Comment demande-t-on "Es-tu fâché?" en Somali?',
        correctAnswer: 'Raali ma ahid?',
        options: ['Raali ma ahid?', 'Waa xun tahay?', 'Maxaa dhacay?', 'Adaa cafis leh?']
      },
      {
        id: 'so-s2-2-7',
        type: 'type-answer',
        question: 'Type "I\'m sorry" in Somali',
        questionFr: 'Tapez "Je suis désolé" en Somali',
        correctAnswer: 'Waan ka xumahay'
      },
      {
        id: 'so-s2-2-8',
        type: 'multiple-choice',
        question: '"Maxaa dhacay?" in this context means:',
        questionFr: '"Maxaa dhacay?" dans ce contexte signifie:',
        correctAnswer: 'No problem',
        options: ['No problem', 'What happened?', 'Are you okay?', 'Forgive me']
      },
      {
        id: 'so-s2-2-9',
        type: 'fill-blank',
        question: 'Complete: "Adaa ___ leh" (You are forgiven)',
        questionFr: 'Complétez: "Adaa ___ leh" (Tu es pardonné)',
        correctAnswer: 'cafis',
        hint: 'The word meaning "forgiveness"',
        hintFr: 'Le mot signifiant "pardon/grâce"'
      },
      {
        id: 'so-s2-2-10',
        type: 'type-answer',
        question: 'Type "You are forgiven" in Somali',
        questionFr: 'Tapez "Tu es pardonné" en Somali',
        correctAnswer: 'Waan ku cafiyay'
      },
      {
        id: 'so-s2-2-11',
        type: 'multiple-choice',
        question: 'Which phrase do you use when you accidentally bump into someone?',
        questionFr: 'Quelle phrase utilise-t-on quand on bouscule quelqu\'un accidentellement?',
        correctAnswer: 'Raali ka ahow',
        options: ['Raali ka ahow', 'Adaa cafis leh', 'Mahadsanid', 'Ku soo dhawoow']
      },
      {
        id: 'so-s2-2-12',
        type: 'multiple-choice',
        question: 'To tell someone "no problem" in Somali you say:',
        questionFr: 'Pour dire "pas de problème" en Somali on dit:',
        correctAnswer: 'Dhib ma leh',
        options: ['Dhib ma leh', 'Raali ka ahow', 'Waa xun tahay', 'Raali ma ahid?']
      },
      {
        id: 'so-s2-2-13',
        type: 'fill-blank',
        question: 'Complete: "Waa ___ tahay" (I\'m sorry)',
        questionFr: 'Complétez: "Waa ___ tahay" (Je suis désolé)',
        correctAnswer: 'xun',
        hint: 'Means "bad/unpleasant"',
        hintFr: 'Signifie "mauvais/désagréable"'
      },
      {
        id: 'so-s2-2-14',
        type: 'type-answer',
        question: 'Type "Are you upset?" in Somali',
        questionFr: 'Tapez "Es-tu fâché?" en Somali',
        correctAnswer: 'Raali ma ahid?'
      },
      {
        id: 'so-s2-2-15',
        type: 'multiple-choice',
        question: '"Waan ka xumahay" is most similar in meaning to:',
        questionFr: '"Waan ka xumahay" est le plus proche en sens de:',
        correctAnswer: 'I am sorry',
        options: ['I am sorry', 'No problem', 'You are forgiven', 'Excuse me please']
      },
      {
        id: 'so-s2-2-16',
        type: 'multiple-choice',
        question: 'Which phrase forgives the person who apologized?',
        questionFr: 'Quelle phrase pardonne la personne qui s\'est excusée?',
        correctAnswer: 'Waan ku cafiyay',
        options: ['Waan ku cafiyay', 'Raali ka ahow', 'Waa xun tahay', 'Maxaa dhacay?']
      },
      {
        id: 'so-s2-2-17',
        type: 'fill-blank',
        question: 'Complete: "___ ka ahow" (Forgive me)',
        questionFr: 'Complétez: "___ ka ahow" (Pardonne-moi)',
        correctAnswer: 'Raali',
        hint: 'The first word of the apology phrase',
        hintFr: 'Le premier mot de la phrase d\'excuse'
      },
      {
        id: 'so-s2-2-18',
        type: 'type-answer',
        question: 'Type "No problem" in Somali (the expression used as a response to apologies)',
        questionFr: 'Tapez "Pas de problème" en Somali (l\'expression utilisée en réponse aux excuses)',
        correctAnswer: 'Dhib ma leh'
      },
      {
        id: 'so-s2-2-19',
        type: 'multiple-choice',
        question: 'The phrase "Raali ma ahid?" literally checks if someone:',
        questionFr: 'La phrase "Raali ma ahid?" vérifie littéralement si quelqu\'un:',
        correctAnswer: 'Is not at ease / Is upset',
        options: ['Is not at ease / Is upset', 'Is hungry', 'Is tired', 'Is leaving']
      },
      {
        id: 'so-s2-2-20',
        type: 'type-answer',
        question: 'Type "Sorry / Forgive me" in Somali',
        questionFr: 'Tapez "Désolé / Pardonne-moi" en Somali',
        correctAnswer: 'Raali ka ahow'
      }
    ]
  },
  // Stage 2, Lesson 3: Yes / No / Agreement
  {
    id: 'so-s2-3',
    stageId: 'somali-stage-2',
    lessonNumber: 3,
    type: 'vocabulary',
    title: 'Yes, No & Agreement',
    titleFr: 'Oui, Non & Accord',
    xpReward: 15,
    exercises: [
      {
        id: 'so-s2-3-1',
        type: 'multiple-choice',
        question: 'How do you say "Yes" in Somali?',
        questionFr: 'Comment dit-on "Oui" en Somali?',
        correctAnswer: 'Haa',
        options: ['Haa', 'Maya', 'Sax', 'Hubaal']
      },
      {
        id: 'so-s2-3-2',
        type: 'multiple-choice',
        question: 'What does "Maya" mean?',
        questionFr: 'Que signifie "Maya"?',
        correctAnswer: 'No',
        options: ['No', 'Yes', 'Correct', 'Maybe']
      },
      {
        id: 'so-s2-3-3',
        type: 'type-answer',
        question: 'Type "Correct" in Somali',
        questionFr: 'Tapez "Correct" en Somali',
        correctAnswer: 'Sax'
      },
      {
        id: 'so-s2-3-4',
        type: 'multiple-choice',
        question: '"Hubaal" means:',
        questionFr: '"Hubaal" signifie:',
        correctAnswer: 'Of course',
        options: ['Of course', 'Maybe', 'No', 'I disagree']
      },
      {
        id: 'so-s2-3-5',
        type: 'fill-blank',
        question: 'Complete: "Laga ___" (Maybe)',
        questionFr: 'Complétez: "Laga ___" (Peut-être)',
        correctAnswer: 'yaabo',
        hint: 'Second part of the word for "maybe"',
        hintFr: 'Deuxième partie du mot pour "peut-être"'
      },
      {
        id: 'so-s2-3-6',
        type: 'multiple-choice',
        question: 'How do you say "I agree" in Somali?',
        questionFr: 'Comment dit-on "Je suis d\'accord" en Somali?',
        correctAnswer: 'Waan kugu raacsanahay',
        options: ['Waan kugu raacsanahay', 'Kaama raacin', 'Haa', 'Laga yaabo']
      },
      {
        id: 'so-s2-3-7',
        type: 'type-answer',
        question: 'Type "I disagree" in Somali',
        questionFr: 'Tapez "Je ne suis pas d\'accord" en Somali',
        correctAnswer: 'Kuma raacsani'
      },
      {
        id: 'so-s2-3-8',
        type: 'multiple-choice',
        question: 'What does "Laga yaabo" mean?',
        questionFr: 'Que signifie "Laga yaabo"?',
        correctAnswer: 'Maybe',
        options: ['Maybe', 'Of course', 'Yes', 'I agree']
      },
      {
        id: 'so-s2-3-9',
        type: 'fill-blank',
        question: 'Complete: "Waan ku ___" (I agree)',
        questionFr: 'Complétez: "Waan ku ___" (Je suis d\'accord)',
        correctAnswer: 'raacaanaa',
        hint: 'The verb meaning "to follow/agree"',
        hintFr: 'Le verbe signifiant "suivre/être d\'accord"'
      },
      {
        id: 'so-s2-3-10',
        type: 'type-answer',
        question: 'Type "Of course" in Somali',
        questionFr: 'Tapez "Bien sûr" en Somali',
        correctAnswer: 'Hubaal'
      },
      {
        id: 'so-s2-3-11',
        type: 'multiple-choice',
        question: '"Sax" is used to mean:',
        questionFr: '"Sax" est utilisé pour signifier:',
        correctAnswer: 'Correct',
        options: ['Correct', 'Yes', 'Of course', 'I agree']
      },
      {
        id: 'so-s2-3-12',
        type: 'multiple-choice',
        question: 'If you want to politely disagree you say:',
        questionFr: 'Si vous voulez poliment ne pas être d\'accord vous dites:',
        correctAnswer: 'Kuma raacsani',
        options: ['Kuma raacsani', 'Waan ku raacaanaa', 'Haa', 'Hubaal']
      },
      {
        id: 'so-s2-3-13',
        type: 'fill-blank',
        question: 'Complete: "Kaama ___" (I disagree)',
        questionFr: 'Complétez: "Kaama ___" (Je ne suis pas d\'accord)',
        correctAnswer: 'raacin',
        hint: 'The negative verb form of "to follow/agree"',
        hintFr: 'La forme négative du verbe "suivre/être d\'accord"'
      },
      {
        id: 'so-s2-3-14',
        type: 'type-answer',
        question: 'Type "No" in Somali',
        questionFr: 'Tapez "Non" en Somali',
        correctAnswer: 'Maya'
      },
      {
        id: 'so-s2-3-15',
        type: 'multiple-choice',
        question: 'Which word means "correct" in Somali?',
        questionFr: 'Quel mot signifie "correct" en Somali?',
        correctAnswer: 'Sax',
        options: ['Sax', 'Haa', 'Maya', 'Hubaal']
      },
      {
        id: 'so-s2-3-16',
        type: 'multiple-choice',
        question: '"Haa" and "Hubaal" differ because:',
        questionFr: '"Haa" et "Hubaal" diffèrent parce que:',
        correctAnswer: 'Haa means yes; Hubaal means of course',
        options: ['Haa means yes; Hubaal means of course', 'Haa means correct; Hubaal means yes', 'They are the same', 'Haa means maybe; Hubaal means yes']
      },
      {
        id: 'so-s2-3-17',
        type: 'fill-blank',
        question: 'Complete: "___ yaabo" (Maybe)',
        questionFr: 'Complétez: "___ yaabo" (Peut-être)',
        correctAnswer: 'Laga',
        hint: 'First part of the word for "maybe"',
        hintFr: 'Première partie du mot pour "peut-être"'
      },
      {
        id: 'so-s2-3-18',
        type: 'type-answer',
        question: 'Type "Yes" in Somali',
        questionFr: 'Tapez "Oui" en Somali',
        correctAnswer: 'Haa'
      },
      {
        id: 'so-s2-3-19',
        type: 'multiple-choice',
        question: 'To strongly confirm something you say:',
        questionFr: 'Pour confirmer fermement quelque chose on dit:',
        correctAnswer: 'Hubaal',
        options: ['Hubaal', 'Laga yaabo', 'Maya', 'Kaama raacin']
      },
      {
        id: 'so-s2-3-20',
        type: 'type-answer',
        question: 'Type "I agree" in Somali',
        questionFr: 'Tapez "Je suis d\'accord" en Somali',
        correctAnswer: 'Waan kugu raacsanahay'
      }
    ]
  },
  // Stage 2, Lesson 4: Welcome & Hospitality
  {
    id: 'so-s2-4',
    stageId: 'somali-stage-2',
    lessonNumber: 4,
    type: 'vocabulary',
    title: 'Welcome & Hospitality',
    titleFr: 'Accueil & Hospitalité',
    xpReward: 15,
    exercises: [
      {
        id: 'so-s2-4-1',
        type: 'multiple-choice',
        question: 'How do you say "Welcome" in Somali?',
        questionFr: 'Comment dit-on "Bienvenue" en Somali?',
        correctAnswer: 'Ku soo dhawoow',
        options: ['Ku soo dhawoow', 'Soo gal', 'Fariiso', 'Cunto cunso']
      },
      {
        id: 'so-s2-4-2',
        type: 'multiple-choice',
        question: 'What does "Soo gal" mean?',
        questionFr: 'Que signifie "Soo gal"?',
        correctAnswer: 'Come in',
        options: ['Come in', 'Sit down', 'Please eat', 'Welcome']
      },
      {
        id: 'so-s2-4-3',
        type: 'type-answer',
        question: 'Type "Sit down" in Somali',
        questionFr: 'Tapez "Asseyez-vous" en Somali',
        correctAnswer: 'Fariiso'
      },
      {
        id: 'so-s2-4-4',
        type: 'multiple-choice',
        question: '"Fadlan wax cun" means:',
        questionFr: '"Fadlan wax cun" signifie:',
        correctAnswer: 'Please eat',
        options: ['Please eat', 'Come in', 'Sit down', 'Welcome']
      },
      {
        id: 'so-s2-4-5',
        type: 'fill-blank',
        question: 'Complete: "Gurigayagu waa ___" (Our home is your home)',
        questionFr: 'Complétez: "Gurigayagu waa ___" (Notre maison est la vôtre)',
        correctAnswer: 'gurigaaga',
        hint: 'The phrase meaning "your home"',
        hintFr: 'La phrase signifiant "ta maison"'
      },
      {
        id: 'so-s2-4-6',
        type: 'multiple-choice',
        question: 'How do you say "Come in" in Somali?',
        questionFr: 'Comment dit-on "Entrez" en Somali?',
        correctAnswer: 'Soo gal',
        options: ['Soo gal', 'Fariiso', 'Cunto cunso', 'Ku soo dhawoow']
      },
      {
        id: 'so-s2-4-7',
        type: 'type-answer',
        question: 'Type "Please eat" in Somali',
        questionFr: 'Tapez "Mangez s\'il vous plaît" en Somali',
        correctAnswer: 'Fadlan wax cun'
      },
      {
        id: 'so-s2-4-8',
        type: 'multiple-choice',
        question: '"Gurigayagu waa gurigaaga" is the Somali way of saying:',
        questionFr: '"Gurigayagu waa gurigaaga" est la façon Somali de dire:',
        correctAnswer: 'Our home is your home',
        options: ['Our home is your home', 'Welcome to our home', 'Please sit down', 'Come in please']
      },
      {
        id: 'so-s2-4-9',
        type: 'fill-blank',
        question: 'Complete: "Soo ___" (Come in)',
        questionFr: 'Complétez: "Soo ___" (Entrez)',
        correctAnswer: 'gal',
        hint: 'The verb meaning "to enter"',
        hintFr: 'Le verbe signifiant "entrer"'
      },
      {
        id: 'so-s2-4-10',
        type: 'type-answer',
        question: 'Type "Welcome" in Somali',
        questionFr: 'Tapez "Bienvenue" en Somali',
        correctAnswer: 'Ku soo dhawoow'
      },
      {
        id: 'so-s2-4-11',
        type: 'multiple-choice',
        question: 'A Somali host would say ___ when guests arrive at the door:',
        questionFr: 'Un hôte Somali dirait ___ quand les invités arrivent à la porte:',
        correctAnswer: 'Ku soo dhawoow',
        options: ['Ku soo dhawoow', 'Nabadgelyo', 'Mahadsanid', 'Raali ka ahow']
      },
      {
        id: 'so-s2-4-12',
        type: 'multiple-choice',
        question: 'To invite guests inside you say:',
        questionFr: 'Pour inviter des hôtes à l\'intérieur vous dites:',
        correctAnswer: 'Soo gal',
        options: ['Soo gal', 'Fariiso', 'Cunto cunso', 'Nabad gelyo']
      },
      {
        id: 'so-s2-4-13',
        type: 'fill-blank',
        question: 'Complete: "___ cunso" (Please eat)',
        questionFr: 'Complétez: "___ cunso" (Mangez s\'il vous plaît)',
        correctAnswer: 'Cunto',
        hint: 'The word for "food"',
        hintFr: 'Le mot pour "nourriture"'
      },
      {
        id: 'so-s2-4-14',
        type: 'type-answer',
        question: 'Type "Sit down" in Somali',
        questionFr: 'Tapez "Asseyez-vous" en Somali',
        correctAnswer: 'Fariiso'
      },
      {
        id: 'so-s2-4-15',
        type: 'multiple-choice',
        question: '"Fariiso" is the command meaning:',
        questionFr: '"Fariiso" est le commandement signifiant:',
        correctAnswer: 'Sit down',
        options: ['Sit down', 'Stand up', 'Come in', 'Eat']
      },
      {
        id: 'so-s2-4-16',
        type: 'multiple-choice',
        question: 'Which phrase best expresses Somali hospitality?',
        questionFr: 'Quelle phrase exprime le mieux l\'hospitalité Somali?',
        correctAnswer: 'Gurigayagu waa gurigaaga',
        options: ['Gurigayagu waa gurigaaga', 'Fadlan', 'Mahadsanid', 'Nabadgelyo']
      },
      {
        id: 'so-s2-4-17',
        type: 'fill-blank',
        question: 'Complete: "Gurigayagu waa guriga___" (Our home is your home)',
        questionFr: 'Complétez: "Gurigayagu waa guriga___" (Notre maison est la vôtre)',
        correctAnswer: 'aga',
        hint: 'The suffix meaning "yours"',
        hintFr: 'Le suffixe signifiant "le tien/vôtre"'
      },
      {
        id: 'so-s2-4-18',
        type: 'type-answer',
        question: 'Type "Come in" in Somali',
        questionFr: 'Tapez "Entrez" en Somali',
        correctAnswer: 'Soo gal'
      },
      {
        id: 'so-s2-4-19',
        type: 'multiple-choice',
        question: 'After welcoming guests and seating them, you offer food by saying:',
        questionFr: 'Après avoir accueilli les invités et les avoir assis vous leur offrez à manger en disant:',
        correctAnswer: 'Fadlan wax cun',
        options: ['Fadlan wax cun', 'Soo gal', 'Fariiso', 'Nabadgelyo']
      },
      {
        id: 'so-s2-4-20',
        type: 'type-answer',
        question: 'Type "Our home is your home" in Somali',
        questionFr: 'Tapez "Notre maison est la vôtre" en Somali',
        correctAnswer: 'Gurigayagu waa gurigaaga'
      }
    ]
  },
  // Stage 2, Lesson 5: Requests
  {
    id: 'so-s2-5',
    stageId: 'somali-stage-2',
    lessonNumber: 5,
    type: 'vocabulary',
    title: 'Making Requests',
    titleFr: 'Faire des demandes',
    xpReward: 15,
    exercises: [
      {
        id: 'so-s2-5-1',
        type: 'multiple-choice',
        question: 'How do you say "I want" in Somali?',
        questionFr: 'Comment dit-on "Je veux" en Somali?',
        correctAnswer: 'Waxaan rabaa',
        options: ['Waxaan rabaa', 'Waxaan u baahnahay', 'Ma awoodaa?', 'Waxaan raadinayaa']
      },
      {
        id: 'so-s2-5-2',
        type: 'multiple-choice',
        question: 'What does "Waxaan u baahnahay" mean?',
        questionFr: 'Que signifie "Waxaan u baahnahay"?',
        correctAnswer: 'I need',
        options: ['I need', 'I want', 'Can you?', 'Please help me']
      },
      {
        id: 'so-s2-5-3',
        type: 'type-answer',
        question: 'Type "Can you?" in Somali',
        questionFr: 'Tapez "Pouvez-vous?" en Somali',
        correctAnswer: 'Ma awoodaa?'
      },
      {
        id: 'so-s2-5-4',
        type: 'multiple-choice',
        question: '"Fadlan i caawi" means:',
        questionFr: '"Fadlan i caawi" signifie:',
        correctAnswer: 'Please help me',
        options: ['Please help me', 'I want', 'I need', 'I am looking for']
      },
      {
        id: 'so-s2-5-5',
        type: 'fill-blank',
        question: 'Complete: "Waxaan ___" (I want)',
        questionFr: 'Complétez: "Waxaan ___" (Je veux)',
        correctAnswer: 'rabaa',
        hint: 'The verb meaning "to want"',
        hintFr: 'Le verbe signifiant "vouloir"'
      },
      {
        id: 'so-s2-5-6',
        type: 'multiple-choice',
        question: 'How do you say "I am looking for" in Somali?',
        questionFr: 'Comment dit-on "Je cherche" en Somali?',
        correctAnswer: 'Waxaan raadinayaa',
        options: ['Waxaan raadinayaa', 'Waxaan rabaa', 'Waxaan u baahnahay', 'Ma awoodaa?']
      },
      {
        id: 'so-s2-5-7',
        type: 'type-answer',
        question: 'Type "I need" in Somali',
        questionFr: 'Tapez "J\'ai besoin" en Somali',
        correctAnswer: 'Waxaan u baahnahay'
      },
      {
        id: 'so-s2-5-8',
        type: 'multiple-choice',
        question: '"Ma awoodaa?" is used to:',
        questionFr: '"Ma awoodaa?" est utilisé pour:',
        correctAnswer: 'Ask if someone is able/can do something',
        options: ['Ask if someone is able/can do something', 'Say thank you', 'Ask for food', 'Say welcome']
      },
      {
        id: 'so-s2-5-9',
        type: 'fill-blank',
        question: 'Complete: "Fadlan iiga ___" (Please help me)',
        questionFr: 'Complétez: "Fadlan iiga ___" (Aidez-moi s\'il vous plaît)',
        correctAnswer: 'caawiyo',
        hint: 'The verb meaning "to help" (command form)',
        hintFr: 'Le verbe signifiant "aider" (forme impérative)'
      },
      {
        id: 'so-s2-5-10',
        type: 'type-answer',
        question: 'Type "I am looking for" in Somali',
        questionFr: 'Tapez "Je cherche" en Somali',
        correctAnswer: 'Waxaan raadinayaa'
      },
      {
        id: 'so-s2-5-11',
        type: 'multiple-choice',
        question: 'To express a need (not just a want) you use:',
        questionFr: 'Pour exprimer un besoin (pas seulement un désir) vous utilisez:',
        correctAnswer: 'Waxaan u baahnahay',
        options: ['Waxaan u baahnahay', 'Waxaan rabaa', 'Ma awoodaa?', 'Waxaan raadinayaa']
      },
      {
        id: 'so-s2-5-12',
        type: 'multiple-choice',
        question: 'Which phrase asks for assistance?',
        questionFr: 'Quelle phrase demande de l\'aide?',
        correctAnswer: 'Fadlan i caawi',
        options: ['Fadlan i caawi', 'Waxaan rabaa', 'Ma awoodaa?', 'Waxaan raadinayaa']
      },
      {
        id: 'so-s2-5-13',
        type: 'fill-blank',
        question: 'Complete: "Waxaan u ___" (I need)',
        questionFr: 'Complétez: "Waxaan u ___" (J\'ai besoin)',
        correctAnswer: 'baahnahay',
        hint: 'The verb phrase meaning "to need"',
        hintFr: 'Le groupe verbal signifiant "avoir besoin"'
      },
      {
        id: 'so-s2-5-14',
        type: 'type-answer',
        question: 'Type "Please help me" in Somali',
        questionFr: 'Tapez "Aidez-moi s\'il vous plaît" en Somali',
        correctAnswer: 'Fadlan i caawi'
      },
      {
        id: 'so-s2-5-15',
        type: 'multiple-choice',
        question: '"Waxaan raadinayaa" is used when you are:',
        questionFr: '"Waxaan raadinayaa" est utilisé quand vous:',
        correctAnswer: 'Looking for something',
        options: ['Looking for something', 'Offering food', 'Greeting someone', 'Leaving']
      },
      {
        id: 'so-s2-5-16',
        type: 'multiple-choice',
        question: 'To politely ask a favor you start with:',
        questionFr: 'Pour demander poliment une faveur vous commencez par:',
        correctAnswer: 'Fadlan',
        options: ['Fadlan', 'Haa', 'Maya', 'Hubaal']
      },
      {
        id: 'so-s2-5-17',
        type: 'fill-blank',
        question: 'Complete: "Waxaan ___ayaa" (I am looking for)',
        questionFr: 'Complétez: "Waxaan ___ayaa" (Je cherche)',
        correctAnswer: 'raadin',
        hint: 'The root verb meaning "to search"',
        hintFr: 'Le verbe racine signifiant "chercher"'
      },
      {
        id: 'so-s2-5-18',
        type: 'type-answer',
        question: 'Type "I want" in Somali',
        questionFr: 'Tapez "Je veux" en Somali',
        correctAnswer: 'Waxaan rabaa'
      },
      {
        id: 'so-s2-5-19',
        type: 'multiple-choice',
        question: '"Ma awoodaa?" literally means:',
        questionFr: '"Ma awoodaa?" signifie littéralement:',
        correctAnswer: 'Are you able?',
        options: ['Are you able?', 'Do you want?', 'Do you need?', 'Do you understand?']
      },
      {
        id: 'so-s2-5-20',
        type: 'type-answer',
        question: 'Type "Can you?" in Somali',
        questionFr: 'Tapez "Pouvez-vous?" en Somali',
        correctAnswer: 'Ma awoodaa?'
      }
    ]
  },
  // Stage 2, Lesson 6: Compliments
  {
    id: 'so-s2-6',
    stageId: 'somali-stage-2',
    lessonNumber: 6,
    type: 'vocabulary',
    title: 'Giving Compliments',
    titleFr: 'Faire des compliments',
    xpReward: 15,
    exercises: [
      {
        id: 'so-s2-6-1',
        type: 'multiple-choice',
        question: 'How do you say "I am very happy" in Somali?',
        questionFr: 'Comment dit-on "Je suis très heureux" en Somali?',
        correctAnswer: 'Aad baan ugu faraxsanahay',
        options: ['Aad baan ugu faraxsanahay', 'Waa qurux badan tahay', 'Si fiican ayaad u samaaysay', 'Waa fiican tahay']
      },
      {
        id: 'so-s2-6-2',
        type: 'multiple-choice',
        question: 'What does "Waa qurux badan tahay" mean?',
        questionFr: 'Que signifie "Waa qurux badan tahay"?',
        correctAnswer: 'You are beautiful',
        options: ['You are beautiful', 'You are smart', 'Well done', 'It is good']
      },
      {
        id: 'so-s2-6-3',
        type: 'type-answer',
        question: 'Type "You are very smart" in Somali',
        questionFr: 'Tapez "Vous êtes très intelligent" en Somali',
        correctAnswer: 'Aad ayaad u caqli badan tahay'
      },
      {
        id: 'so-s2-6-4',
        type: 'multiple-choice',
        question: '"Si fiican ayaad u samaaysay" means:',
        questionFr: '"Si fiican ayaad u samaaysay" signifie:',
        correctAnswer: 'Well done',
        options: ['Well done', 'You are beautiful', 'I am happy', 'It is good']
      },
      {
        id: 'so-s2-6-5',
        type: 'fill-blank',
        question: 'Complete: "Waa ___ tahay" (It is good)',
        questionFr: 'Complétez: "Waa ___ tahay" (C\'est bien)',
        correctAnswer: 'fiican',
        hint: 'The adjective meaning "good/fine"',
        hintFr: 'L\'adjectif signifiant "bien/bon"'
      },
      {
        id: 'so-s2-6-6',
        type: 'multiple-choice',
        question: 'How do you say "It is good" in Somali?',
        questionFr: 'Comment dit-on "C\'est bien" en Somali?',
        correctAnswer: 'Waa fiican yahay',
        options: ['Waa fiican yahay', 'Waa xun tahay', 'Aad baan ugu faraxsanahay', 'Si fiican ayaad u samaaysay']
      },
      {
        id: 'so-s2-6-7',
        type: 'type-answer',
        question: 'Type "You are beautiful" in Somali',
        questionFr: 'Tapez "Tu es beau/belle" en Somali',
        correctAnswer: 'Waad qurux badan tahay'
      },
      {
        id: 'so-s2-6-8',
        type: 'multiple-choice',
        question: '"Aad baan ugu faraxsanahay" expresses:',
        questionFr: '"Aad baan ugu faraxsanahay" exprime:',
        correctAnswer: 'Great happiness',
        options: ['Great happiness', 'Sadness', 'Surprise', 'Disagreement']
      },
      {
        id: 'so-s2-6-9',
        type: 'fill-blank',
        question: 'Complete: "Aad ayaad u ___ tahay" (You are very smart)',
        questionFr: 'Complétez: "Aad ayaad u ___ tahay" (Vous êtes très intelligent)',
        correctAnswer: 'caqoon',
        hint: 'The adjective meaning "smart/wise"',
        hintFr: 'L\'adjectif signifiant "intelligent/sage"'
      },
      {
        id: 'so-s2-6-10',
        type: 'type-answer',
        question: 'Type "Well done" in Somali',
        questionFr: 'Tapez "Bien fait" en Somali',
        correctAnswer: 'Si fiican ayaad u samaysay'
      },
      {
        id: 'so-s2-6-11',
        type: 'multiple-choice',
        question: 'To praise someone\'s work you say:',
        questionFr: 'Pour féliciter quelqu\'un pour son travail vous dites:',
        correctAnswer: 'Si fiican ayaad u samaysay',
        options: ['Si fiican ayaad u samaysay', 'Waa qurux badan tahay', 'Aad baan ugu faraxsanahay', 'Raali ka ahow']
      },
      {
        id: 'so-s2-6-12',
        type: 'multiple-choice',
        question: '"Qurux badan" in Somali means:',
        questionFr: '"Qurux badan" en Somali signifie:',
        correctAnswer: 'Very beautiful',
        options: ['Very beautiful', 'Very smart', 'Very happy', 'Very good']
      },
      {
        id: 'so-s2-6-13',
        type: 'fill-blank',
        question: 'Complete: "Aad baan ugu ___" (I am very happy)',
        questionFr: 'Complétez: "Aad baan ugu ___" (Je suis très heureux)',
        correctAnswer: 'faraxsanahay',
        hint: 'The adjective phrase meaning "happy/joyful"',
        hintFr: 'L\'adjectif signifiant "heureux/joyeux"'
      },
      {
        id: 'so-s2-6-14',
        type: 'type-answer',
        question: 'Type "I am very happy" in Somali',
        questionFr: 'Tapez "Je suis très heureux" en Somali',
        correctAnswer: 'Aad baan ugu faraxsanahay'
      },
      {
        id: 'so-s2-6-15',
        type: 'multiple-choice',
        question: 'Which phrase is a compliment about appearance?',
        questionFr: 'Quelle phrase est un compliment sur l\'apparence?',
        correctAnswer: 'Waad qurux badan tahay',
        options: ['Waad qurux badan tahay', 'Si fiican ayaad u samaaysay', 'Aad baan ugu faraxsanahay', 'Waa fiican tahay']
      },
      {
        id: 'so-s2-6-16',
        type: 'multiple-choice',
        question: 'Which phrase is a compliment about intelligence?',
        questionFr: 'Quelle phrase est un compliment sur l\'intelligence?',
        correctAnswer: 'Aad ayaad u caqli badan tahay',
        options: ['Aad ayaad u caqli badan tahay', 'Waa qurux badan tahay', 'Si fiican ayaad u samaaysay', 'Aad baan ugu faraxsanahay']
      },
      {
        id: 'so-s2-6-17',
        type: 'fill-blank',
        question: 'Complete: "Si ___ ayaad u samaaysay" (Well done)',
        questionFr: 'Complétez: "Si ___ ayaad u samaaysay" (Bien fait)',
        correctAnswer: 'fiican',
        hint: 'Means "good/well"',
        hintFr: 'Signifie "bien/bon"'
      },
      {
        id: 'so-s2-6-18',
        type: 'type-answer',
        question: 'Type "It is good" in Somali',
        questionFr: 'Tapez "C\'est bien" en Somali',
        correctAnswer: 'Waa fiican yahay'
      },
      {
        id: 'so-s2-6-19',
        type: 'multiple-choice',
        question: '"Caqli" in Somali refers to:',
        questionFr: '"Caqli" en Somali fait référence à:',
        correctAnswer: 'Being smart/wise',
        options: ['Being smart/wise', 'Being beautiful', 'Being happy', 'Being kind']
      },
      {
        id: 'so-s2-6-20',
        type: 'type-answer',
        question: 'Type "You are very smart" in Somali',
        questionFr: 'Tapez "Vous êtes très intelligent" en Somali',
        correctAnswer: 'Aad ayaad u caqli badan tahay'
      }
    ]
  },
  // Stage 2, Lesson 7: Review — Polite & Formal Speech
  {
    id: 'so-s2-7',
    stageId: 'somali-stage-2',
    lessonNumber: 7,
    type: 'vocabulary',
    title: 'Stage 2 Review',
    titleFr: 'Révision Étape 2',
    xpReward: 20,
    exercises: [
      {
        id: 'so-s2-7-1',
        type: 'multiple-choice',
        question: 'What is "Please" in Somali?',
        questionFr: 'Comment dit-on "S\'il vous plaît" en Somali?',
        correctAnswer: 'Fadlan',
        options: ['Fadlan', 'Mahadsanid', 'Raali ka ahow', 'Haa']
      },
      {
        id: 'so-s2-7-2',
        type: 'multiple-choice',
        question: 'What does "Raali ka ahow" mean?',
        questionFr: 'Que signifie "Raali ka ahow"?',
        correctAnswer: 'Sorry / Forgive me',
        options: ['Sorry / Forgive me', 'Thank you', 'Welcome', 'Sit down']
      },
      {
        id: 'so-s2-7-3',
        type: 'type-answer',
        question: 'Type "You\'re welcome" in Somali',
        questionFr: 'Tapez "De rien" en Somali',
        correctAnswer: 'Adiga ayaa mudan'
      },
      {
        id: 'so-s2-7-4',
        type: 'multiple-choice',
        question: '"Fariiso" means:',
        questionFr: '"Fariiso" signifie:',
        correctAnswer: 'Sit down',
        options: ['Sit down', 'Come in', 'Please eat', 'Welcome']
      },
      {
        id: 'so-s2-7-5',
        type: 'fill-blank',
        question: 'Complete: "Waxaan ___" (I want)',
        questionFr: 'Complétez: "Waxaan ___" (Je veux)',
        correctAnswer: 'rabaa',
        hint: 'The verb for "want"',
        hintFr: 'Le verbe pour "vouloir"'
      },
      {
        id: 'so-s2-7-6',
        type: 'multiple-choice',
        question: 'How do you say "Of course" in Somali?',
        questionFr: 'Comment dit-on "Bien sûr" en Somali?',
        correctAnswer: 'Hubaal',
        options: ['Hubaal', 'Haa', 'Sax', 'Laga yaabo']
      },
      {
        id: 'so-s2-7-7',
        type: 'type-answer',
        question: 'Type "I need" in Somali',
        questionFr: 'Tapez "J\'ai besoin" en Somali',
        correctAnswer: 'Waxaan u baahnahay'
      },
      {
        id: 'so-s2-7-8',
        type: 'multiple-choice',
        question: '"Waan ku cafiyay" is used to say:',
        questionFr: '"Waan ku cafiyay" est utilisé pour dire:',
        correctAnswer: 'You are forgiven',
        options: ['You are forgiven', 'Please help me', 'I agree', 'Come in']
      },
      {
        id: 'so-s2-7-9',
        type: 'fill-blank',
        question: 'Complete: "Aad ayaad u ___ tahay" (You are very smart)',
        questionFr: 'Complétez: "Aad ayaad u ___ tahay" (Vous êtes très intelligent)',
        correctAnswer: 'caqoon',
        hint: 'The word for "smart"',
        hintFr: 'Le mot pour "intelligent"'
      },
      {
        id: 'so-s2-7-10',
        type: 'multiple-choice',
        question: 'Which phrase means "Please help me"?',
        questionFr: 'Quelle phrase signifie "Aidez-moi s\'il vous plaît"?',
        correctAnswer: 'Fadlan i caawi',
        options: ['Fadlan i caawi', 'Ma awoodaa?', 'Waxaan raadinayaa', 'Soo gal']
      },
      {
        id: 'so-s2-7-11',
        type: 'type-answer',
        question: 'Type "Maybe" in Somali',
        questionFr: 'Tapez "Peut-être" en Somali',
        correctAnswer: 'Laga yaabo'
      },
      {
        id: 'so-s2-7-12',
        type: 'multiple-choice',
        question: '"Gurigayagu waa gurigaaga" expresses:',
        questionFr: '"Gurigayagu waa gurigaaga" exprime:',
        correctAnswer: 'Somali hospitality',
        options: ['Somali hospitality', 'An apology', 'A request', 'A compliment on appearance']
      },
      {
        id: 'so-s2-7-13',
        type: 'fill-blank',
        question: 'Complete: "Soo ___" (Come in)',
        questionFr: 'Complétez: "Soo ___" (Entrez)',
        correctAnswer: 'gal',
        hint: 'The verb for "enter"',
        hintFr: 'Le verbe pour "entrer"'
      },
      {
        id: 'so-s2-7-14',
        type: 'type-answer',
        question: 'Type "Well done" in Somali',
        questionFr: 'Tapez "Bien fait" en Somali',
        correctAnswer: 'Si fiican ayaad u samaysay'
      },
      {
        id: 'so-s2-7-15',
        type: 'multiple-choice',
        question: '"Waan ku raacaanaa" means:',
        questionFr: '"Waan ku raacaanaa" signifie:',
        correctAnswer: 'I agree',
        options: ['I agree', 'I disagree', 'Of course', 'Maybe']
      },
      {
        id: 'so-s2-7-16',
        type: 'multiple-choice',
        question: 'To say "Thank you very much" in Somali you say:',
        questionFr: 'Pour dire "Merci beaucoup" en Somali on dit:',
        correctAnswer: 'Aad ayaad u mahadsan tahay',
        options: ['Aad ayaad u mahadsan tahay', 'Mahadsanid', 'Fadlan', 'Waa fiican tahay']
      },
      {
        id: 'so-s2-7-17',
        type: 'fill-blank',
        question: 'Complete: "Waa qurux ___ tahay" (You are beautiful)',
        questionFr: 'Complétez: "Waa qurux ___ tahay" (Tu es beau/belle)',
        correctAnswer: 'badan',
        hint: 'Means "much/many" — here intensifying "beautiful"',
        hintFr: 'Signifie "beaucoup/très" — ici intensifiant "beau"'
      },
      {
        id: 'so-s2-7-18',
        type: 'type-answer',
        question: 'Type "I disagree" in Somali',
        questionFr: 'Tapez "Je ne suis pas d\'accord" en Somali',
        correctAnswer: 'Kuma raacsani'
      },
      {
        id: 'so-s2-7-19',
        type: 'multiple-choice',
        question: '"Fadlan wax cun" is said by a Somali host to:',
        questionFr: '"Fadlan wax cun" est dit par un hôte Somali pour:',
        correctAnswer: 'Invite guests to eat',
        options: ['Invite guests to eat', 'Ask guests to leave', 'Greet guests at the door', 'Apologize to guests']
      },
      {
        id: 'so-s2-7-20',
        type: 'type-answer',
        question: 'Type "I am very happy" in Somali',
        questionFr: 'Tapez "Je suis très heureux" en Somali',
        correctAnswer: 'Aad baan ugu faraxsanahay'
      }
    ]
  }
];
