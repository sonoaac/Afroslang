import { Lesson } from '../../types';

export const lingalaLessons: Lesson[] = [
  // >>> new course (art/lessons/lingala_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/lingala_stage1.py)
  {
    "id": "ln-lesson-1",
    "stageId": "lingala-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Mbote! Meet Kiese and Esengo",
    "titleFr": "Mbote ! Rencontre Kiese et Esengo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-l1-q1",
        "type": "multiple-choice",
        "question": "Kiese waves at you across the street. What is he saying?",
        "questionFr": "Kiese te fait signe de l'autre côté de la rue. Que dit-il ?",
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
        "explain": "\"Mbote!\" = hello. You answer \"Mbote!\" back.",
        "explainFr": "« Mbote ! » = bonjour. Tu réponds « Mbote ! »",
        "talk": {
          "who": "ugo",
          "line": "Mbote!",
          "wave": true,
          "reply": "Mbote!"
        }
      },
      {
        "id": "ln-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"Mbote\" mean?",
        "questionFr": "Que veut dire « Mbote » ?",
        "correctAnswer": "Hello",
        "options": [
          "I am fine",
          "Hello",
          "Are you well?",
          "Thank you"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Je vais bien",
          "Bonjour",
          "Tu vas bien ?",
          "Merci"
        ],
        "explain": "\"Mbote\" = hello, at any time of day. The answer is \"Mbote!\" too.",
        "explainFr": "« Mbote » = bonjour, à toute heure. On répond aussi « Mbote ! »"
      },
      {
        "id": "ln-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"Boni?\" mean?",
        "questionFr": "Que veut dire « Boni? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "What is your name?",
          "Are you well?",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Tu vas bien ?",
          "Comment ça va ?",
          "Je vais bien"
        ],
        "explain": "\"Boni?\" = how? A short \"how are you?\".",
        "explainFr": "« Boni ? » = comment ? Un « ça va ? » court."
      },
      {
        "id": "ln-l1-q4",
        "type": "multiple-choice",
        "question": "Esengo asks you something. What does she want to know?",
        "questionFr": "Esengo te demande quelque chose. Que veut-elle savoir ?",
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
        "explain": "\"Boni?\" = how are you?",
        "explainFr": "« Boni ? » = comment vas-tu ?",
        "talk": {
          "who": "ada",
          "line": "Mbote! Boni?",
          "reply": "Nazali malamu!"
        }
      },
      {
        "id": "ln-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ozali malamu?\" mean?",
        "questionFr": "Que veut dire « Ozali malamu? » ?",
        "correctAnswer": "Are you well?",
        "options": [
          "Are you well?",
          "What is your name?",
          "I am fine",
          "Thank you"
        ],
        "correctAnswerFr": "Tu vas bien ?",
        "optionsFr": [
          "Tu vas bien ?",
          "Comment tu t'appelles ?",
          "Je vais bien",
          "Merci"
        ],
        "explain": "\"O-zali\" = you are, \"malamu\" = good, well.",
        "explainFr": "« O-zali » = tu es, « malamu » = bien."
      },
      {
        "id": "ln-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"Nazali malamu\" mean?",
        "questionFr": "Que veut dire « Nazali malamu » ?",
        "correctAnswer": "I am fine",
        "options": [
          "I am fine",
          "Hello",
          "Thank you",
          "How are you?"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Je vais bien",
          "Bonjour",
          "Merci",
          "Comment ça va ?"
        ],
        "explain": "\"Na-zali\" = I am: na- = I.",
        "explainFr": "« Na-zali » = je suis : na- = je."
      },
      {
        "id": "ln-l1-q7",
        "type": "type-answer",
        "question": "Answer Esengo: tell her you are fine.",
        "questionFr": "Réponds à Esengo : dis-lui que tu vas bien.",
        "correctAnswer": "Nazali malamu",
        "explain": "\"Nazali malamu\" = I am fine. You can add \"Bongo yo?\" = and you?",
        "explainFr": "« Nazali malamu » = je vais bien. Tu peux ajouter « Bongo yo ? » = et toi ?"
      },
      {
        "id": "ln-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"Kombo\" mean?",
        "questionFr": "Que veut dire « Kombo » ?",
        "correctAnswer": "Name",
        "options": [
          "Hello",
          "Thank you",
          "Name",
          "What is your name?"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Bonjour",
          "Merci",
          "Nom",
          "Comment tu t'appelles ?"
        ],
        "explain": "\"Kombo\" = Name.",
        "explainFr": "« Kombo » = Nom."
      },
      {
        "id": "ln-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"Kombo na yo nani?\" mean?",
        "questionFr": "Que veut dire « Kombo na yo nani? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "I am fine",
          "What is your name?",
          "How are you?",
          "Thank you"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Je vais bien",
          "Comment tu t'appelles ?",
          "Comment ça va ?",
          "Merci"
        ],
        "explain": "\"Kombo na yo\" = your name (name of you), \"nani\" = who.",
        "explainFr": "« Kombo na yo » = ton nom (le nom de toi), « nani » = qui."
      },
      {
        "id": "ln-l1-q10",
        "type": "multiple-choice",
        "question": "What does Kiese ask you?",
        "questionFr": "Que te demande Kiese ?",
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
          "line": "Kombo na yo nani?"
        }
      },
      {
        "id": "ln-l1-q11",
        "type": "type-answer",
        "question": "Answer Kiese with YOUR name: \"Kombo na ngai …\"",
        "questionFr": "Réponds à Kiese avec TON prénom : « Kombo na ngai … »",
        "correctAnswer": "Kombo na ngai …",
        "explain": "Kombo na ngai … = My name is … (kombo = name, na ngai = of me, my)",
        "explainFr": "Kombo na ngai … = Je m'appelle … (kombo = nom, na ngai = de moi, mon)",
        "acceptPrefix": "Kombo na ngai",
        "talk": {
          "who": "ugo",
          "line": "Kombo na yo nani?",
          "reply": "Mbote, {name}!"
        }
      },
      {
        "id": "ln-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"Matondi\" mean?",
        "questionFr": "Que veut dire « Matondi » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Are you well?",
          "Name",
          "Thank you",
          "What is your name?"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Tu vas bien ?",
          "Nom",
          "Merci",
          "Comment tu t'appelles ?"
        ],
        "explain": "\"Matondi\" = thank you; \"Matondi mingi\" = thank you very much. You also hear \"Matondo\".",
        "explainFr": "« Matondi » = merci ; « Matondi mingi » = merci beaucoup. On entend aussi « Matondo »."
      },
      {
        "id": "ln-l1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Are you well?\" in Lingala?",
        "questionFr": "Comment dit-on « Tu vas bien ? » en lingala ?",
        "correctAnswer": "Ozali malamu?",
        "options": [
          "Matondi",
          "Ozali malamu?",
          "Mbote",
          "Nazali malamu"
        ],
        "explain": "\"O-zali\" = you are, \"malamu\" = good, well.",
        "explainFr": "« O-zali » = tu es, « malamu » = bien."
      },
      {
        "id": "ln-l1-q14",
        "type": "multiple-choice",
        "question": "What is Esengo telling you?",
        "questionFr": "Que te dit Esengo ?",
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
        "explain": "\"Kombo na ngai Esengo\" = my name is Esengo. (Esengo = joy.)",
        "explainFr": "« Kombo na ngai Esengo » = je m'appelle Esengo. (Esengo = la joie.)",
        "talk": {
          "who": "ada",
          "line": "Kombo na ngai Esengo."
        }
      },
      {
        "id": "ln-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Lingala?",
        "questionFr": "Comment dit-on « Je vais bien » en lingala ?",
        "correctAnswer": "Nazali malamu",
        "options": [
          "Matondi",
          "Kombo",
          "Ozali malamu?",
          "Nazali malamu"
        ],
        "explain": "\"Na-zali\" = I am: na- = I.",
        "explainFr": "« Na-zali » = je suis : na- = je."
      },
      {
        "id": "ln-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Lingala?",
        "questionFr": "Comment dit-on « Bonjour » en lingala ?",
        "correctAnswer": "Mbote",
        "options": [
          "Kombo na yo nani?",
          "Matondi",
          "Mbote",
          "Boni?"
        ],
        "explain": "\"Mbote\" = hello, at any time of day. The answer is \"Mbote!\" too.",
        "explainFr": "« Mbote » = bonjour, à toute heure. On répond aussi « Mbote ! »"
      },
      {
        "id": "ln-l1-q17",
        "type": "multiple-choice",
        "question": "In \"kombo na ngai\", which word means \"me, my\"?",
        "questionFr": "Dans « kombo na ngai », quel mot veut dire « moi, mon » ?",
        "correctAnswer": "ngai",
        "options": [
          "ngai",
          "kombo",
          "yo",
          "nani"
        ],
        "explain": "\"Na ngai\" = of me, my; \"na yo\" = your. In Lingala \"my\" comes AFTER the thing: kombo na ngai = my name (like Igbo aha m).",
        "explainFr": "« Na ngai » = de moi, mon ; « na yo » = ton. En lingala, « mon » vient APRÈS la chose : kombo na ngai = mon nom."
      },
      {
        "id": "ln-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Lingala?",
        "questionFr": "Comment dit-on « Nom » en lingala ?",
        "correctAnswer": "Kombo",
        "options": [
          "Kombo",
          "Ozali malamu?",
          "Boni?",
          "Mbote"
        ],
        "explain": "\"Kombo\" = Name.",
        "explainFr": "« Kombo » = Nom."
      },
      {
        "id": "ln-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Lingala?",
        "questionFr": "Comment dit-on « Comment ça va ? » en lingala ?",
        "correctAnswer": "Boni?",
        "options": [
          "Ozali malamu?",
          "Kombo na yo nani?",
          "Boni?",
          "Nazali malamu"
        ],
        "explain": "\"Boni?\" = how? A short \"how are you?\".",
        "explainFr": "« Boni ? » = comment ? Un « ça va ? » court."
      },
      {
        "id": "ln-l1-q20",
        "type": "multiple-choice",
        "question": "Esengo gives you an orange. What do you say?",
        "questionFr": "Esengo te donne une orange. Que dis-tu ?",
        "correctAnswer": "Matondi",
        "options": [
          "Matondi",
          "Mbote",
          "Nazali malamu",
          "Boni"
        ],
        "talk": {
          "who": "ada",
          "line": "Zwa!",
          "reply": "Matondi!"
        }
      }
    ]
  },
  {
    "id": "ln-lesson-2",
    "stageId": "lingala-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "In Esengo's room: open, close, light",
    "titleFr": "Dans la chambre d'Esengo : ouvrir, fermer, allumer",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"Ekuke\" mean?",
        "questionFr": "Que veut dire « Ekuke » ?",
        "correctAnswer": "Door",
        "options": [
          "Open",
          "Light (a lamp, a fire)",
          "Door",
          "Put out the light"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Ouvre",
          "Allume",
          "Porte",
          "Éteins la lumière"
        ],
        "explain": "\"Ekuke\" = Door.",
        "explainFr": "« Ekuke » = Porte."
      },
      {
        "id": "ln-l2-q2",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Palado, kanga ekuke\" = please, close the door.",
        "explainFr": "« Palado, kanga ekuke » = ferme la porte, s'il te plaît.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Palado, kanga ekuke."
        }
      },
      {
        "id": "ln-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"Mwinda\" mean?",
        "questionFr": "Que veut dire « Mwinda » ?",
        "correctAnswer": "Lamp, light",
        "options": [
          "Close the door",
          "Door",
          "Light (a lamp, a fire)",
          "Lamp, light"
        ],
        "correctAnswerFr": "Lampe, lumière",
        "optionsFr": [
          "Ferme la porte",
          "Porte",
          "Allume",
          "Lampe, lumière"
        ],
        "explain": "\"Mwinda\" = Lamp, light.",
        "explainFr": "« Mwinda » = Lampe, lumière."
      },
      {
        "id": "ln-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"Ndako\" mean?",
        "questionFr": "Que veut dire « Ndako » ?",
        "correctAnswer": "House, room",
        "options": [
          "Open",
          "Close the door",
          "House, room",
          "Put out the light"
        ],
        "correctAnswerFr": "Maison, chambre",
        "optionsFr": [
          "Ouvre",
          "Ferme la porte",
          "Maison, chambre",
          "Éteins la lumière"
        ],
        "explain": "\"Ndako\" = House, room.",
        "explainFr": "« Ndako » = Maison, chambre."
      },
      {
        "id": "ln-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"Fungola\" mean?",
        "questionFr": "Que veut dire « Fungola » ?",
        "correctAnswer": "Open",
        "options": [
          "Open",
          "Door",
          "Lamp, light",
          "House, room"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Ouvre",
          "Porte",
          "Lampe, lumière",
          "Maison, chambre"
        ],
        "explain": "\"Fungola\" = Open.",
        "explainFr": "« Fungola » = Ouvre."
      },
      {
        "id": "ln-l2-q6",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Boma mwinda\" = put out the lamp.",
        "explainFr": "« Boma mwinda » = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Boma mwinda."
        }
      },
      {
        "id": "ln-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"Kanga ekuke\" mean?",
        "questionFr": "Que veut dire « Kanga ekuke » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Close the door",
          "Door",
          "Light (a lamp, a fire)",
          "Lamp, light"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "Ferme la porte",
          "Porte",
          "Allume",
          "Lampe, lumière"
        ],
        "explain": "\"Kanga\" = close, shut; \"ekuke\" = door.",
        "explainFr": "« Kanga » = ferme ; « ekuke » = porte."
      },
      {
        "id": "ln-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"Pelisa\" mean?",
        "questionFr": "Que veut dire « Pelisa » ?",
        "correctAnswer": "Light (a lamp, a fire)",
        "options": [
          "Light (a lamp, a fire)",
          "Close the door",
          "Open",
          "Put out the light"
        ],
        "correctAnswerFr": "Allume",
        "optionsFr": [
          "Allume",
          "Ferme la porte",
          "Ouvre",
          "Éteins la lumière"
        ],
        "explain": "\"Pelisa\" = Light (a lamp, a fire).",
        "explainFr": "« Pelisa » = Allume."
      },
      {
        "id": "ln-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"Boma mwinda\" mean?",
        "questionFr": "Que veut dire « Boma mwinda » ?",
        "correctAnswer": "Put out the light",
        "options": [
          "Please",
          "Put out the light",
          "Door",
          "Open"
        ],
        "correctAnswerFr": "Éteins la lumière",
        "optionsFr": [
          "S'il te plaît",
          "Éteins la lumière",
          "Porte",
          "Ouvre"
        ],
        "explain": "\"Boma\" = kill: in Lingala you \"kill\" the light.",
        "explainFr": "« Boma » = tuer : en lingala on « tue » la lumière."
      },
      {
        "id": "ln-l2-q10",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Fungola ekuke\" = open the door.",
        "explainFr": "« Fungola ekuke » = ouvre la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Palado, fungola ekuke."
        }
      },
      {
        "id": "ln-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"Palado\" mean?",
        "questionFr": "Que veut dire « Palado » ?",
        "correctAnswer": "Please",
        "options": [
          "Door",
          "Please",
          "House, room",
          "Open"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "Porte",
          "S'il te plaît",
          "Maison, chambre",
          "Ouvre"
        ],
        "explain": "\"Palado\" = please, excuse me (from French \"pardon\").",
        "explainFr": "« Palado » = s'il te plaît, pardon (du français « pardon »)."
      },
      {
        "id": "ln-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Light (a lamp, a fire)\" in Lingala?",
        "questionFr": "Comment dit-on « Allume » en lingala ?",
        "correctAnswer": "Pelisa",
        "options": [
          "Pelisa",
          "Mwinda",
          "Ekuke",
          "Boma mwinda"
        ],
        "explain": "\"Pelisa\" = Light (a lamp, a fire).",
        "explainFr": "« Pelisa » = Allume."
      },
      {
        "id": "ln-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Lingala?",
        "questionFr": "Comment dit-on « Ouvre » en lingala ?",
        "correctAnswer": "Fungola",
        "options": [
          "Fungola",
          "Ndako",
          "Kanga ekuke",
          "Ekuke"
        ],
        "explain": "\"Fungola\" = Open.",
        "explainFr": "« Fungola » = Ouvre."
      },
      {
        "id": "ln-l2-q14",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Pelisa mwinda\" = light the lamp.",
        "explainFr": "« Pelisa mwinda » = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Pelisa mwinda."
        }
      },
      {
        "id": "ln-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp, light\" in Lingala?",
        "questionFr": "Comment dit-on « Lampe, lumière » en lingala ?",
        "correctAnswer": "Mwinda",
        "options": [
          "Ekuke",
          "Ndako",
          "Palado",
          "Mwinda"
        ],
        "explain": "\"Mwinda\" = Lamp, light.",
        "explainFr": "« Mwinda » = Lampe, lumière."
      },
      {
        "id": "ln-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Lingala?",
        "questionFr": "Comment dit-on « Porte » en lingala ?",
        "correctAnswer": "Ekuke",
        "options": [
          "Mwinda",
          "Ekuke",
          "Fungola",
          "Ndako"
        ],
        "explain": "\"Ekuke\" = Door.",
        "explainFr": "« Ekuke » = Porte."
      },
      {
        "id": "ln-l2-q17",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "The plain command: \"Kanga ekuke!\" = close the door! \"Palado\" makes it polite.",
        "explainFr": "L'ordre simple : « Kanga ekuke ! » = ferme la porte ! « Palado » le rend poli.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Kanga ekuke."
        }
      },
      {
        "id": "ln-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Lingala?",
        "questionFr": "Comment dit-on « Ferme la porte » en lingala ?",
        "correctAnswer": "Kanga ekuke",
        "options": [
          "Kanga ekuke",
          "Boma mwinda",
          "Palado",
          "Fungola"
        ],
        "explain": "\"Kanga\" = close, shut; \"ekuke\" = door.",
        "explainFr": "« Kanga » = ferme ; « ekuke » = porte."
      },
      {
        "id": "ln-l2-q19",
        "type": "multiple-choice",
        "question": "Esengo says \"Matondi!\" after you help her. What do you answer?",
        "questionFr": "Esengo dit « Matondi ! » après ton aide. Que réponds-tu ?",
        "correctAnswer": "Likambo te",
        "options": [
          "Likambo te",
          "Mbote",
          "Boni",
          "Boma mwinda"
        ],
        "explain": "\"Likambo te\" = no problem (likambo = matter, te = not): a friendly answer to thank you.",
        "explainFr": "« Likambo te » = pas de problème : une réponse amicale à merci.",
        "talk": {
          "who": "ada",
          "line": "Matondi!",
          "reply": "Likambo te!"
        }
      },
      {
        "id": "ln-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"House, room\" in Lingala?",
        "questionFr": "Comment dit-on « Maison, chambre » en lingala ?",
        "correctAnswer": "Ndako",
        "options": [
          "Mwinda",
          "Fungola",
          "Ndako",
          "Ekuke"
        ],
        "explain": "\"Ndako\" = House, room.",
        "explainFr": "« Ndako » = Maison, chambre."
      }
    ]
  },
  {
    "id": "ln-lesson-3",
    "stageId": "lingala-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Mbote, nayoki: the sounds of Lingala",
    "titleFr": "Mbote, nayoki : les sons du lingala",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-l3-q1",
        "type": "multiple-choice",
        "question": "How is \"mb\" said, as in \"Mbote\"?",
        "questionFr": "Comment se dit « mb », comme dans « Mbote » ?",
        "correctAnswer": "As one sound, lips closed first",
        "options": [
          "As one sound, lips closed first",
          "As \"em\" then \"bee\"",
          "The m is silent",
          "Like \"w\""
        ],
        "correctAnswerFr": "Un seul son, lèvres fermées",
        "optionsFr": [
          "Un seul son, lèvres fermées",
          "« em » puis « bé »",
          "Le m est muet",
          "Comme « w »"
        ],
        "explain": "mb, nd, ng, nz, nk are single sounds that start with a hum: m-BO-teh, n-ZA-la.",
        "explainFr": "mb, nd, ng, nz, nk sont des sons uniques qui commencent par un bourdonnement : m-BO-té."
      },
      {
        "id": "ln-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"Malamu\" mean?",
        "questionFr": "Que veut dire « Malamu » ?",
        "correctAnswer": "Good, well",
        "options": [
          "Good, well",
          "I understand",
          "Water",
          "Hunger"
        ],
        "correctAnswerFr": "Bien",
        "optionsFr": [
          "Bien",
          "Je comprends",
          "Eau",
          "Faim"
        ],
        "explain": "Almost every Lingala word ends in a vowel: ma-la-mu.",
        "explainFr": "Presque chaque mot lingala finit par une voyelle : ma-la-mu."
      },
      {
        "id": "ln-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"Mai\" mean?",
        "questionFr": "Que veut dire « Mai » ?",
        "correctAnswer": "Water",
        "options": [
          "Slowly, gently",
          "Good, well",
          "I do not understand",
          "Water"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Doucement",
          "Bien",
          "Je ne comprends pas",
          "Eau"
        ],
        "explain": "\"Mai\" = Water.",
        "explainFr": "« Mai » = Eau."
      },
      {
        "id": "ln-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"Nzala\" mean?",
        "questionFr": "Que veut dire « Nzala » ?",
        "correctAnswer": "Hunger",
        "options": [
          "Water",
          "Stand up",
          "Good, well",
          "Hunger"
        ],
        "correctAnswerFr": "Faim",
        "optionsFr": [
          "Eau",
          "Lève-toi",
          "Bien",
          "Faim"
        ],
        "explain": "\"nz\" is one sound at the start: n-ZA-la.",
        "explainFr": "« nz » est un seul son : n-ZA-la."
      },
      {
        "id": "ln-l3-q5",
        "type": "multiple-choice",
        "question": "Lingala has tones. What does that mean?",
        "questionFr": "Le lingala a des tons. Que veut dire cela ?",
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
        "explain": "High and low pitch matter (moto = person, head or fire!), but everyday spelling does not mark them: listen and copy.",
        "explainFr": "La voix haute ou basse compte (moto = personne, tête ou feu !), mais l'écriture ne la marque pas : écoute et imite."
      },
      {
        "id": "ln-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"Telema\" mean?",
        "questionFr": "Que veut dire « Telema » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Good, well",
          "Water",
          "Stand up",
          "I do not understand"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Bien",
          "Eau",
          "Lève-toi",
          "Je ne comprends pas"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      },
      {
        "id": "ln-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"Nayoki\" mean?",
        "questionFr": "Que veut dire « Nayoki » ?",
        "correctAnswer": "I understand",
        "options": [
          "Stand up",
          "Hunger",
          "I do not understand",
          "I understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Lève-toi",
          "Faim",
          "Je ne comprends pas",
          "Je comprends"
        ],
        "explain": "\"Na-yoki\" = I hear, I understand.",
        "explainFr": "« Na-yoki » = j'entends, je comprends."
      },
      {
        "id": "ln-l3-q8",
        "type": "multiple-choice",
        "question": "How do you make a Lingala sentence negative?",
        "questionFr": "Comment rend-on une phrase lingala négative ?",
        "correctAnswer": "Put te at the end",
        "options": [
          "Put te at the end",
          "Put te at the start",
          "Say it louder",
          "Change nothing"
        ],
        "correctAnswerFr": "Mettre te à la fin",
        "optionsFr": [
          "Mettre te à la fin",
          "Mettre te au début",
          "Le dire plus fort",
          "Ne rien changer"
        ],
        "explain": "\"Nayoki\" = I understand, \"Nayoki te\" = I do not understand.",
        "explainFr": "« Nayoki » = je comprends, « Nayoki te » = je ne comprends pas."
      },
      {
        "id": "ln-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"Nayoki te\" mean?",
        "questionFr": "Que veut dire « Nayoki te » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "Say it again",
          "Slowly, gently",
          "I do not understand",
          "Stand up"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Répète",
          "Doucement",
          "Je ne comprends pas",
          "Lève-toi"
        ],
        "explain": "\"te\" at the END makes it NOT.",
        "explainFr": "« te » à la FIN rend la phrase négative."
      },
      {
        "id": "ln-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"Loba lisusu\" mean?",
        "questionFr": "Que veut dire « Loba lisusu » ?",
        "correctAnswer": "Say it again",
        "options": [
          "Stand up",
          "Say it again",
          "I understand",
          "Good, well"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Lève-toi",
          "Répète",
          "Je comprends",
          "Bien"
        ],
        "explain": "\"Loba\" = speak, say; \"lisusu\" = again.",
        "explainFr": "« Loba » = parle, dis ; « lisusu » = encore."
      },
      {
        "id": "ln-l3-q11",
        "type": "multiple-choice",
        "question": "In \"Nazali\", what does \"na\" at the start mean?",
        "questionFr": "Dans « Nazali », que veut dire « na » au début ?",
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
        "explain": "\"Na-\" = I: nazali = I am, nayoki = I understand. \"O-\" = you: ozali = you are.",
        "explainFr": "« Na- » = je : nazali = je suis, nayoki = je comprends. « O- » = tu : ozali = tu es."
      },
      {
        "id": "ln-l3-q12",
        "type": "multiple-choice",
        "question": "What does \"Malembe\" mean?",
        "questionFr": "Que veut dire « Malembe » ?",
        "correctAnswer": "Slowly, gently",
        "options": [
          "I do not understand",
          "Hunger",
          "Slowly, gently",
          "Water"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Je ne comprends pas",
          "Faim",
          "Doucement",
          "Eau"
        ],
        "explain": "\"Malembe\" = Slowly, gently.",
        "explainFr": "« Malembe » = Doucement."
      },
      {
        "id": "ln-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Lingala?",
        "questionFr": "Comment dit-on « Eau » en lingala ?",
        "correctAnswer": "Mai",
        "options": [
          "Mai",
          "Malembe",
          "Telema",
          "Malamu"
        ],
        "explain": "\"Mai\" = Water.",
        "explainFr": "« Mai » = Eau."
      },
      {
        "id": "ln-l3-q14",
        "type": "multiple-choice",
        "question": "Which word means \"stand up\"?",
        "questionFr": "Quel mot veut dire « lève-toi » ?",
        "correctAnswer": "Telema",
        "options": [
          "Telema",
          "Fungola",
          "Kanga",
          "Pelisa"
        ]
      },
      {
        "id": "ln-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Lingala?",
        "questionFr": "Comment dit-on « Lève-toi » en lingala ?",
        "correctAnswer": "Telema",
        "options": [
          "Loba lisusu",
          "Mai",
          "Malamu",
          "Telema"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      },
      {
        "id": "ln-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Lingala?",
        "questionFr": "Comment dit-on « Je comprends » en lingala ?",
        "correctAnswer": "Nayoki",
        "options": [
          "Loba lisusu",
          "Nayoki te",
          "Malembe",
          "Nayoki"
        ],
        "explain": "\"Na-yoki\" = I hear, I understand.",
        "explainFr": "« Na-yoki » = j'entends, je comprends."
      },
      {
        "id": "ln-l3-q17",
        "type": "multiple-choice",
        "question": "Esengo speaks too fast. What do you say?",
        "questionFr": "Esengo parle trop vite. Que dis-tu ?",
        "correctAnswer": "Palado, loba lisusu",
        "options": [
          "Palado, loba lisusu",
          "Nayoki",
          "Mbote",
          "Matondi"
        ],
        "explain": "\"Palado, loba lisusu\" = please say it again. Add \"malembe\" = slowly.",
        "explainFr": "« Palado, loba lisusu » = répète, s'il te plaît. Ajoute « malembe » = doucement.",
        "talk": {
          "who": "ada",
          "line": "Mbote! Boni? Kombo na yo nani?"
        }
      },
      {
        "id": "ln-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Good, well\" in Lingala?",
        "questionFr": "Comment dit-on « Bien » en lingala ?",
        "correctAnswer": "Malamu",
        "options": [
          "Malamu",
          "Malembe",
          "Telema",
          "Nayoki te"
        ],
        "explain": "Almost every Lingala word ends in a vowel: ma-la-mu.",
        "explainFr": "Presque chaque mot lingala finit par une voyelle : ma-la-mu."
      },
      {
        "id": "ln-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Hunger\" in Lingala?",
        "questionFr": "Comment dit-on « Faim » en lingala ?",
        "correctAnswer": "Nzala",
        "options": [
          "Malamu",
          "Telema",
          "Nzala",
          "Nayoki"
        ],
        "explain": "\"nz\" is one sound at the start: n-ZA-la.",
        "explainFr": "« nz » est un seul son : n-ZA-la."
      },
      {
        "id": "ln-l3-q20",
        "type": "multiple-choice",
        "question": "Kiese explains, and now you understand. What do you say?",
        "questionFr": "Kiese explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Nayoki",
        "options": [
          "Nayoki",
          "Nayoki te",
          "Loba lisusu",
          "Mbote"
        ]
      }
    ]
  },
  {
    "id": "ln-lesson-4",
    "stageId": "lingala-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Zando ezali wapi? Finding the way",
    "titleFr": "Zando ezali wapi ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-l4-q1",
        "type": "multiple-choice",
        "question": "Kiese is lost. What is he asking?",
        "questionFr": "Kiese est perdu. Que demande-t-il ?",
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
        "explain": "\"Zando ezali wapi?\" = where is the market? (ezali = it is, wapi = where)",
        "explainFr": "« Zando ezali wapi ? » = où est le marché ? (ezali = il est, wapi = où)",
        "talk": {
          "who": "ugo",
          "line": "Zando ezali wapi?"
        }
      },
      {
        "id": "ln-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"Zando\" mean?",
        "questionFr": "Que veut dire « Zando » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Chair",
          "Right (hand)",
          "Left (hand)"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Chaise",
          "Droite",
          "Gauche"
        ],
        "explain": "\"Zando\" = Market.",
        "explainFr": "« Zando » = Marché."
      },
      {
        "id": "ln-l4-q3",
        "type": "multiple-choice",
        "question": "Show Kiese the way. Tap the road.",
        "questionFr": "Montre le chemin à Kiese. Touche la route.",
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
        "explain": "\"Kende sembo\" = go straight: the market is ahead.",
        "explainFr": "« Kende sembo » = va tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Kende sembo!"
        }
      },
      {
        "id": "ln-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"Eteyelo\" mean?",
        "questionFr": "Que veut dire « Eteyelo » ?",
        "correctAnswer": "School",
        "options": [
          "Go straight",
          "Market",
          "Right (hand)",
          "School"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Va tout droit",
          "Marché",
          "Droite",
          "École"
        ],
        "explain": "\"Eteyelo\" = School.",
        "explainFr": "« Eteyelo » = École."
      },
      {
        "id": "ln-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"Loboko ya mobali\" mean?",
        "questionFr": "Que veut dire « Loboko ya mobali » ?",
        "correctAnswer": "Right (hand)",
        "options": [
          "Go straight",
          "Chair",
          "Right (hand)",
          "Box, chest"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Va tout droit",
          "Chaise",
          "Droite",
          "Coffre"
        ],
        "explain": "\"Loboko ya mobali\" = the right, literally \"the man's hand\".",
        "explainFr": "« Loboko ya mobali » = la droite, mot à mot « la main de l'homme »."
      },
      {
        "id": "ln-l4-q6",
        "type": "multiple-choice",
        "question": "Show Kiese the way. Tap the road.",
        "questionFr": "Montre le chemin à Kiese. Touche la route.",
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
        "explain": "\"Loboko ya mobali\" = the right: the school.",
        "explainFr": "« Loboko ya mobali » = à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "Kende na loboko ya mobali!"
        }
      },
      {
        "id": "ln-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"Loboko ya mwasi\" mean?",
        "questionFr": "Que veut dire « Loboko ya mwasi » ?",
        "correctAnswer": "Left (hand)",
        "options": [
          "Go straight",
          "Box, chest",
          "School",
          "Left (hand)"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Va tout droit",
          "Coffre",
          "École",
          "Gauche"
        ],
        "explain": "\"Loboko ya mwasi\" = the left, literally \"the woman's hand\".",
        "explainFr": "« Loboko ya mwasi » = la gauche, mot à mot « la main de la femme »."
      },
      {
        "id": "ln-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"Kende sembo\" mean?",
        "questionFr": "Que veut dire « Kende sembo » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Chair",
          "Left (hand)",
          "Go straight",
          "Box, chest"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Chaise",
          "Gauche",
          "Va tout droit",
          "Coffre"
        ],
        "explain": "\"Kende\" = go, \"sembo\" = straight.",
        "explainFr": "« Kende » = va, « sembo » = droit."
      },
      {
        "id": "ln-l4-q9",
        "type": "multiple-choice",
        "question": "Show Kiese the way. Tap the road.",
        "questionFr": "Montre le chemin à Kiese. Touche la route.",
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
        "explain": "\"Loboko ya mwasi\" = the left: home.",
        "explainFr": "« Loboko ya mwasi » = à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Kende na loboko ya mwasi!"
        }
      },
      {
        "id": "ln-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"Kiti\" mean?",
        "questionFr": "Que veut dire « Kiti » ?",
        "correctAnswer": "Chair",
        "options": [
          "Go straight",
          "Right (hand)",
          "Market",
          "Chair"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Va tout droit",
          "Droite",
          "Marché",
          "Chaise"
        ],
        "explain": "\"Kiti\" = Chair.",
        "explainFr": "« Kiti » = Chaise."
      },
      {
        "id": "ln-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"Sanduku\" mean?",
        "questionFr": "Que veut dire « Sanduku » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Left (hand)",
          "Market",
          "Box, chest",
          "School"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Gauche",
          "Marché",
          "Coffre",
          "École"
        ],
        "explain": "\"Sanduku\" = Box, chest.",
        "explainFr": "« Sanduku » = Coffre."
      },
      {
        "id": "ln-l4-q12",
        "type": "multiple-choice",
        "question": "Show Kiese the way. Tap the road.",
        "questionFr": "Montre le chemin à Kiese. Touche la route.",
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
        "explain": "\"Zonga sima\" = go back (zonga = return, sima = behind).",
        "explainFr": "« Zonga sima » = fais demi-tour (zonga = revenir, sima = derrière).",
        "place": {
          "kind": "road",
          "line": "Zonga sima!"
        }
      },
      {
        "id": "ln-l4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Left (hand)\" in Lingala?",
        "questionFr": "Comment dit-on « Gauche » en lingala ?",
        "correctAnswer": "Loboko ya mwasi",
        "options": [
          "Sanduku",
          "Kiti",
          "Loboko ya mwasi",
          "Zando"
        ],
        "explain": "\"Loboko ya mwasi\" = the left, literally \"the woman's hand\".",
        "explainFr": "« Loboko ya mwasi » = la gauche, mot à mot « la main de la femme »."
      },
      {
        "id": "ln-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Lingala?",
        "questionFr": "Comment dit-on « Marché » en lingala ?",
        "correctAnswer": "Zando",
        "options": [
          "Kende sembo",
          "Zando",
          "Loboko ya mwasi",
          "Eteyelo"
        ],
        "explain": "\"Zando\" = Market.",
        "explainFr": "« Zando » = Marché."
      },
      {
        "id": "ln-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Kiese says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kiese. Touche où va le ballon.",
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
        "explain": "\"Likolo ya\" = on top of: on the chair. (ndembo = ball)",
        "explainFr": "« Likolo ya » = sur : sur la chaise. (ndembo = ballon)",
        "place": {
          "kind": "ball",
          "line": "Tia ndembo likolo ya kiti!"
        }
      },
      {
        "id": "ln-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Lingala?",
        "questionFr": "Comment dit-on « École » en lingala ?",
        "correctAnswer": "Eteyelo",
        "options": [
          "Eteyelo",
          "Loboko ya mobali",
          "Kiti",
          "Kende sembo"
        ],
        "explain": "\"Eteyelo\" = School.",
        "explainFr": "« Eteyelo » = École."
      },
      {
        "id": "ln-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Kiese says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kiese. Touche où va le ballon.",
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
        "explain": "\"Na nse ya\" = under.",
        "explainFr": "« Na nse ya » = sous.",
        "place": {
          "kind": "ball",
          "line": "Tia ndembo na nse ya kiti!"
        }
      },
      {
        "id": "ln-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Right (hand)\" in Lingala?",
        "questionFr": "Comment dit-on « Droite » en lingala ?",
        "correctAnswer": "Loboko ya mobali",
        "options": [
          "Kiti",
          "Kende sembo",
          "Sanduku",
          "Loboko ya mobali"
        ],
        "explain": "\"Loboko ya mobali\" = the right, literally \"the man's hand\".",
        "explainFr": "« Loboko ya mobali » = la droite, mot à mot « la main de l'homme »."
      },
      {
        "id": "ln-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Kiese says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kiese. Touche où va le ballon.",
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
        "explain": "\"Na kati ya\" = in, inside: in the box.",
        "explainFr": "« Na kati ya » = dans : dans le coffre.",
        "place": {
          "kind": "ball",
          "line": "Tia ndembo na kati ya sanduku!"
        }
      },
      {
        "id": "ln-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Kiese says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Kiese. Touche où va le ballon.",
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
        "explain": "\"Pembeni ya\" = beside.",
        "explainFr": "« Pembeni ya » = à côté de.",
        "place": {
          "kind": "ball",
          "line": "Tia ndembo pembeni ya kiti!"
        }
      }
    ]
  },
  {
    "id": "ln-lesson-5",
    "stageId": "lingala-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-l5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Lingala?",
        "questionFr": "Comment dit-on « École » en lingala ?",
        "correctAnswer": "Eteyelo",
        "options": [
          "Eteyelo",
          "Loboko ya mobali",
          "Kiti",
          "Kende sembo"
        ],
        "explain": "\"Eteyelo\" = School.",
        "explainFr": "« Eteyelo » = École."
      },
      {
        "id": "ln-l5-q2",
        "type": "multiple-choice",
        "question": "What does \"Loboko ya mobali\" mean?",
        "questionFr": "Que veut dire « Loboko ya mobali » ?",
        "correctAnswer": "Right (hand)",
        "options": [
          "Go straight",
          "Chair",
          "Right (hand)",
          "Box, chest"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Va tout droit",
          "Chaise",
          "Droite",
          "Coffre"
        ],
        "explain": "\"Loboko ya mobali\" = the right, literally \"the man's hand\".",
        "explainFr": "« Loboko ya mobali » = la droite, mot à mot « la main de l'homme »."
      },
      {
        "id": "ln-l5-q3",
        "type": "multiple-choice",
        "question": "What does \"Nayoki te\" mean?",
        "questionFr": "Que veut dire « Nayoki te » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "Say it again",
          "Slowly, gently",
          "I do not understand",
          "Stand up"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Répète",
          "Doucement",
          "Je ne comprends pas",
          "Lève-toi"
        ],
        "explain": "\"te\" at the END makes it NOT.",
        "explainFr": "« te » à la FIN rend la phrase négative."
      },
      {
        "id": "ln-l5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Lingala?",
        "questionFr": "Comment dit-on « Nom » en lingala ?",
        "correctAnswer": "Kombo",
        "options": [
          "Kombo",
          "Ozali malamu?",
          "Boni?",
          "Mbote"
        ],
        "explain": "\"Kombo\" = Name.",
        "explainFr": "« Kombo » = Nom."
      },
      {
        "id": "ln-l5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Left (hand)\" in Lingala?",
        "questionFr": "Comment dit-on « Gauche » en lingala ?",
        "correctAnswer": "Loboko ya mwasi",
        "options": [
          "Sanduku",
          "Kiti",
          "Loboko ya mwasi",
          "Zando"
        ],
        "explain": "\"Loboko ya mwasi\" = the left, literally \"the woman's hand\".",
        "explainFr": "« Loboko ya mwasi » = la gauche, mot à mot « la main de la femme »."
      },
      {
        "id": "ln-l5-q6",
        "type": "multiple-choice",
        "question": "What does \"Mwinda\" mean?",
        "questionFr": "Que veut dire « Mwinda » ?",
        "correctAnswer": "Lamp, light",
        "options": [
          "Close the door",
          "Door",
          "Light (a lamp, a fire)",
          "Lamp, light"
        ],
        "correctAnswerFr": "Lampe, lumière",
        "optionsFr": [
          "Ferme la porte",
          "Porte",
          "Allume",
          "Lampe, lumière"
        ],
        "explain": "\"Mwinda\" = Lamp, light.",
        "explainFr": "« Mwinda » = Lampe, lumière."
      },
      {
        "id": "ln-l5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Lingala?",
        "questionFr": "Comment dit-on « Comment ça va ? » en lingala ?",
        "correctAnswer": "Boni?",
        "options": [
          "Ozali malamu?",
          "Kombo na yo nani?",
          "Boni?",
          "Nazali malamu"
        ],
        "explain": "\"Boni?\" = how? A short \"how are you?\".",
        "explainFr": "« Boni ? » = comment ? Un « ça va ? » court."
      },
      {
        "id": "ln-l5-q8",
        "type": "multiple-choice",
        "question": "In \"kombo na ngai\", which word means \"me, my\"?",
        "questionFr": "Dans « kombo na ngai », quel mot veut dire « moi, mon » ?",
        "correctAnswer": "ngai",
        "options": [
          "ngai",
          "kombo",
          "yo",
          "nani"
        ],
        "explain": "\"Na ngai\" = of me, my; \"na yo\" = your. In Lingala \"my\" comes AFTER the thing: kombo na ngai = my name (like Igbo aha m).",
        "explainFr": "« Na ngai » = de moi, mon ; « na yo » = ton. En lingala, « mon » vient APRÈS la chose : kombo na ngai = mon nom."
      },
      {
        "id": "ln-l5-q9",
        "type": "multiple-choice",
        "question": "Lingala has tones. What does that mean?",
        "questionFr": "Le lingala a des tons. Que veut dire cela ?",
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
        "explain": "High and low pitch matter (moto = person, head or fire!), but everyday spelling does not mark them: listen and copy.",
        "explainFr": "La voix haute ou basse compte (moto = personne, tête ou feu !), mais l'écriture ne la marque pas : écoute et imite."
      },
      {
        "id": "ln-l5-q10",
        "type": "multiple-choice",
        "question": "What does \"Fungola\" mean?",
        "questionFr": "Que veut dire « Fungola » ?",
        "correctAnswer": "Open",
        "options": [
          "Open",
          "Door",
          "Lamp, light",
          "House, room"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Ouvre",
          "Porte",
          "Lampe, lumière",
          "Maison, chambre"
        ],
        "explain": "\"Fungola\" = Open.",
        "explainFr": "« Fungola » = Ouvre."
      },
      {
        "id": "ln-l5-q11",
        "type": "type-answer",
        "question": "Answer Esengo: tell her you are fine.",
        "questionFr": "Réponds à Esengo : dis-lui que tu vas bien.",
        "correctAnswer": "Nazali malamu",
        "explain": "\"Nazali malamu\" = I am fine. You can add \"Bongo yo?\" = and you?",
        "explainFr": "« Nazali malamu » = je vais bien. Tu peux ajouter « Bongo yo ? » = et toi ?"
      },
      {
        "id": "ln-l5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"House, room\" in Lingala?",
        "questionFr": "Comment dit-on « Maison, chambre » en lingala ?",
        "correctAnswer": "Ndako",
        "options": [
          "Mwinda",
          "Fungola",
          "Ndako",
          "Ekuke"
        ],
        "explain": "\"Ndako\" = House, room.",
        "explainFr": "« Ndako » = Maison, chambre."
      },
      {
        "id": "ln-l5-q13",
        "type": "multiple-choice",
        "question": "Show Kiese the way. Tap the road.",
        "questionFr": "Montre le chemin à Kiese. Touche la route.",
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
        "explain": "\"Loboko ya mwasi\" = the left: home.",
        "explainFr": "« Loboko ya mwasi » = à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Kende na loboko ya mwasi!"
        }
      },
      {
        "id": "ln-l5-q14",
        "type": "multiple-choice",
        "question": "What does \"Telema\" mean?",
        "questionFr": "Que veut dire « Telema » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Good, well",
          "Water",
          "Stand up",
          "I do not understand"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Bien",
          "Eau",
          "Lève-toi",
          "Je ne comprends pas"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      },
      {
        "id": "ln-l5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Lingala?",
        "questionFr": "Comment dit-on « Bonjour » en lingala ?",
        "correctAnswer": "Mbote",
        "options": [
          "Kombo na yo nani?",
          "Matondi",
          "Mbote",
          "Boni?"
        ],
        "explain": "\"Mbote\" = hello, at any time of day. The answer is \"Mbote!\" too.",
        "explainFr": "« Mbote » = bonjour, à toute heure. On répond aussi « Mbote ! »"
      },
      {
        "id": "ln-l5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Lingala?",
        "questionFr": "Comment dit-on « Je comprends » en lingala ?",
        "correctAnswer": "Nayoki",
        "options": [
          "Loba lisusu",
          "Nayoki te",
          "Malembe",
          "Nayoki"
        ],
        "explain": "\"Na-yoki\" = I hear, I understand.",
        "explainFr": "« Na-yoki » = j'entends, je comprends."
      },
      {
        "id": "ln-l5-q17",
        "type": "multiple-choice",
        "question": "What does \"Mai\" mean?",
        "questionFr": "Que veut dire « Mai » ?",
        "correctAnswer": "Water",
        "options": [
          "Slowly, gently",
          "Good, well",
          "I do not understand",
          "Water"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Doucement",
          "Bien",
          "Je ne comprends pas",
          "Eau"
        ],
        "explain": "\"Mai\" = Water.",
        "explainFr": "« Mai » = Eau."
      },
      {
        "id": "ln-l5-q18",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Pelisa mwinda\" = light the lamp.",
        "explainFr": "« Pelisa mwinda » = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Pelisa mwinda."
        }
      },
      {
        "id": "ln-l5-q19",
        "type": "multiple-choice",
        "question": "What does \"Kende sembo\" mean?",
        "questionFr": "Que veut dire « Kende sembo » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Chair",
          "Left (hand)",
          "Go straight",
          "Box, chest"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Chaise",
          "Gauche",
          "Va tout droit",
          "Coffre"
        ],
        "explain": "\"Kende\" = go, \"sembo\" = straight.",
        "explainFr": "« Kende » = va, « sembo » = droit."
      },
      {
        "id": "ln-l5-q20",
        "type": "multiple-choice",
        "question": "What does \"Boma mwinda\" mean?",
        "questionFr": "Que veut dire « Boma mwinda » ?",
        "correctAnswer": "Put out the light",
        "options": [
          "Please",
          "Put out the light",
          "Door",
          "Open"
        ],
        "correctAnswerFr": "Éteins la lumière",
        "optionsFr": [
          "S'il te plaît",
          "Éteins la lumière",
          "Porte",
          "Ouvre"
        ],
        "explain": "\"Boma\" = kill: in Lingala you \"kill\" the light.",
        "explainFr": "« Boma » = tuer : en lingala on « tue » la lumière."
      }
    ]
  },
  {
    "id": "ln-lesson-6",
    "stageId": "lingala-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ntongo malamu! A day in the quarter",
    "titleFr": "Ntongo malamu ! Une journée dans le quartier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Kiese greets you. What does he say?",
        "questionFr": "7 h du matin. Kiese te salue. Que dit-il ?",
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
        "explain": "\"Ntongo malamu\" = good morning (ntongo = morning). \"Mbote\" works all day too.",
        "explainFr": "« Ntongo malamu » = bonjour le matin (ntongo = matin). « Mbote » marche toute la journée aussi.",
        "talk": {
          "who": "ugo",
          "line": "Ntongo malamu!",
          "wave": true,
          "reply": "Ntongo malamu!"
        }
      },
      {
        "id": "ln-l6-q2",
        "type": "multiple-choice",
        "question": "What does \"Fungola\" mean?",
        "questionFr": "Que veut dire « Fungola » ?",
        "correctAnswer": "Open",
        "options": [
          "Open",
          "Door",
          "Lamp, light",
          "House, room"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Ouvre",
          "Porte",
          "Lampe, lumière",
          "Maison, chambre"
        ],
        "explain": "\"Fungola\" = Open.",
        "explainFr": "« Fungola » = Ouvre."
      },
      {
        "id": "ln-l6-q3",
        "type": "type-answer",
        "question": "Ask Kiese if he woke up well.",
        "questionFr": "Demande à Kiese s'il s'est bien réveillé.",
        "correctAnswer": "Olamuki malamu?",
        "explain": "\"Olamuki malamu?\" = did you wake up well? (o- = you, lamuka = wake up)",
        "explainFr": "« Olamuki malamu ? » = tu t'es bien réveillé ?"
      },
      {
        "id": "ln-l6-q4",
        "type": "multiple-choice",
        "question": "What does \"Ekuke\" mean?",
        "questionFr": "Que veut dire « Ekuke » ?",
        "correctAnswer": "Door",
        "options": [
          "Open",
          "Light (a lamp, a fire)",
          "Door",
          "Put out the light"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Ouvre",
          "Allume",
          "Porte",
          "Éteins la lumière"
        ],
        "explain": "\"Ekuke\" = Door.",
        "explainFr": "« Ekuke » = Porte."
      },
      {
        "id": "ln-l6-q5",
        "type": "multiple-choice",
        "question": "1 pm. Esengo is back from the market. What does she say?",
        "questionFr": "13 h. Esengo revient du marché. Que dit-elle ?",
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
        "explain": "\"Moi malamu\" = good afternoon (moi = the sun, midday).",
        "explainFr": "« Moi malamu » = bon après-midi (moi = le soleil, midi).",
        "talk": {
          "who": "ada",
          "line": "Moi malamu!",
          "wave": true,
          "reply": "Moi malamu!"
        }
      },
      {
        "id": "ln-l6-q6",
        "type": "multiple-choice",
        "question": "What does \"Kiti\" mean?",
        "questionFr": "Que veut dire « Kiti » ?",
        "correctAnswer": "Chair",
        "options": [
          "Go straight",
          "Right (hand)",
          "Market",
          "Chair"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Va tout droit",
          "Droite",
          "Marché",
          "Chaise"
        ],
        "explain": "\"Kiti\" = Chair.",
        "explainFr": "« Kiti » = Chaise."
      },
      {
        "id": "ln-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Kiese at the tap. What do you say?",
        "questionFr": "Tu bouscules Kiese au robinet. Que dis-tu ?",
        "correctAnswer": "Limbisa ngai",
        "options": [
          "Limbisa ngai",
          "Matondi",
          "Mbote",
          "Iyo"
        ],
        "explain": "\"Limbisa ngai\" = forgive me, sorry.",
        "explainFr": "« Limbisa ngai » = pardonne-moi, pardon."
      },
      {
        "id": "ln-l6-q8",
        "type": "multiple-choice",
        "question": "What does \"Boma mwinda\" mean?",
        "questionFr": "Que veut dire « Boma mwinda » ?",
        "correctAnswer": "Put out the light",
        "options": [
          "Please",
          "Put out the light",
          "Door",
          "Open"
        ],
        "correctAnswerFr": "Éteins la lumière",
        "optionsFr": [
          "S'il te plaît",
          "Éteins la lumière",
          "Porte",
          "Ouvre"
        ],
        "explain": "\"Boma\" = kill: in Lingala you \"kill\" the light.",
        "explainFr": "« Boma » = tuer : en lingala on « tue » la lumière."
      },
      {
        "id": "ln-l6-q9",
        "type": "multiple-choice",
        "question": "Esengo is thirsty. What does she ask?",
        "questionFr": "Esengo a soif. Que demande-t-elle ?",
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
        "explain": "\"Palado, pesa ngai mai\": pesa ngai = give me, mai = water.",
        "explainFr": "« Palado, pesa ngai mai » : pesa ngai = donne-moi, mai = eau.",
        "talk": {
          "who": "ada",
          "line": "Palado, pesa ngai mai.",
          "reply": "Matondi!"
        }
      },
      {
        "id": "ln-l6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Lingala?",
        "questionFr": "Comment dit-on « Nom » en lingala ?",
        "correctAnswer": "Kombo",
        "options": [
          "Kombo",
          "Ozali malamu?",
          "Boni?",
          "Mbote"
        ],
        "explain": "\"Kombo\" = Name.",
        "explainFr": "« Kombo » = Nom."
      },
      {
        "id": "ln-l6-q11",
        "type": "type-answer",
        "question": "Esengo shares her peanuts with you. Type thank you.",
        "questionFr": "Esengo partage ses arachides avec toi. Écris merci.",
        "correctAnswer": "Matondi",
        "explain": "\"Matondi\" = thank you; \"Matondi mingi\" = thank you very much.",
        "explainFr": "« Matondi » = merci ; « Matondi mingi » = merci beaucoup."
      },
      {
        "id": "ln-l6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Left (hand)\" in Lingala?",
        "questionFr": "Comment dit-on « Gauche » en lingala ?",
        "correctAnswer": "Loboko ya mwasi",
        "options": [
          "Sanduku",
          "Kiti",
          "Loboko ya mwasi",
          "Zando"
        ],
        "explain": "\"Loboko ya mwasi\" = the left, literally \"the woman's hand\".",
        "explainFr": "« Loboko ya mwasi » = la gauche, mot à mot « la main de la femme »."
      },
      {
        "id": "ln-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Koko Ndombe, the elder, greets you. What does he say?",
        "questionFr": "18 h. Koko Ndombe, l'ancien, te salue. Que dit-il ?",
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
        "explain": "\"Mpokwa malamu, mwana na ngai\" = good evening, my child. You answer \"Mpokwa malamu, Koko!\"",
        "explainFr": "« Mpokwa malamu, mwana na ngai » = bonsoir, mon enfant. Tu réponds « Mpokwa malamu, Koko ! »",
        "talk": {
          "who": "elder",
          "line": "Mpokwa malamu, mwana na ngai.",
          "wave": true,
          "reply": "Mpokwa malamu, Koko!"
        }
      },
      {
        "id": "ln-l6-q14",
        "type": "multiple-choice",
        "question": "What does \"Sanduku\" mean?",
        "questionFr": "Que veut dire « Sanduku » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Left (hand)",
          "Market",
          "Box, chest",
          "School"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Gauche",
          "Marché",
          "Coffre",
          "École"
        ],
        "explain": "\"Sanduku\" = Box, chest.",
        "explainFr": "« Sanduku » = Coffre."
      },
      {
        "id": "ln-l6-q15",
        "type": "multiple-choice",
        "question": "Kiese is going to bed. What do you wish him?",
        "questionFr": "Kiese va se coucher. Que lui souhaites-tu ?",
        "correctAnswer": "Butu malamu",
        "options": [
          "Ntongo malamu",
          "Moi malamu",
          "Mpokwa malamu",
          "Butu malamu"
        ],
        "explain": "Ntongo = morning, Moi = afternoon, Mpokwa = evening, Butu malamu = good night.",
        "explainFr": "Ntongo = le matin, Moi = l'après-midi, Mpokwa = le soir, Butu malamu = bonne nuit."
      },
      {
        "id": "ln-l6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Lingala?",
        "questionFr": "Comment dit-on « Comment ça va ? » en lingala ?",
        "correctAnswer": "Boni?",
        "options": [
          "Ozali malamu?",
          "Kombo na yo nani?",
          "Boni?",
          "Nazali malamu"
        ],
        "explain": "\"Boni?\" = how? A short \"how are you?\".",
        "explainFr": "« Boni ? » = comment ? Un « ça va ? » court."
      },
      {
        "id": "ln-l6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Are you well?\" in Lingala?",
        "questionFr": "Comment dit-on « Tu vas bien ? » en lingala ?",
        "correctAnswer": "Ozali malamu?",
        "options": [
          "Matondi",
          "Ozali malamu?",
          "Mbote",
          "Nazali malamu"
        ],
        "explain": "\"O-zali\" = you are, \"malamu\" = good, well.",
        "explainFr": "« O-zali » = tu es, « malamu » = bien."
      },
      {
        "id": "ln-l6-q18",
        "type": "multiple-choice",
        "question": "9 pm. Esengo goes home to sleep. What does she say?",
        "questionFr": "21 h. Esengo rentre dormir. Que dit-elle ?",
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
        "explain": "\"Butu malamu\" = good night: butu = night, malamu = good.",
        "explainFr": "« Butu malamu » = bonne nuit : butu = nuit, malamu = bonne.",
        "talk": {
          "who": "ada",
          "line": "Butu malamu!",
          "wave": true,
          "reply": "Yo pe!"
        }
      },
      {
        "id": "ln-l6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Right (hand)\" in Lingala?",
        "questionFr": "Comment dit-on « Droite » en lingala ?",
        "correctAnswer": "Loboko ya mobali",
        "options": [
          "Kiti",
          "Kende sembo",
          "Sanduku",
          "Loboko ya mobali"
        ],
        "explain": "\"Loboko ya mobali\" = the right, literally \"the man's hand\".",
        "explainFr": "« Loboko ya mobali » = la droite, mot à mot « la main de l'homme »."
      },
      {
        "id": "ln-l6-q20",
        "type": "multiple-choice",
        "question": "Esengo says \"Tokomonana lobi.\" What does it mean?",
        "questionFr": "Esengo dit « Tokomonana lobi. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Tokomonana\" = we will see each other, \"lobi\" = tomorrow.",
        "explainFr": "« Tokomonana » = nous nous verrons, « lobi » = demain.",
        "talk": {
          "who": "ada",
          "line": "Tokomonana lobi!",
          "wave": true,
          "reply": "Iyo!"
        }
      }
    ]
  },
  {
    "id": "ln-lesson-7",
    "stageId": "lingala-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Koko's test",
    "titleFr": "L'épreuve de Koko",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-l7-q1",
        "type": "type-answer",
        "question": "The elder tests you. Tell him YOUR name: \"Kombo na ngai …\"",
        "questionFr": "L'ancien te met à l'épreuve. Dis-lui TON prénom : « Kombo na ngai … »",
        "correctAnswer": "Kombo na ngai …",
        "explain": "Kombo na ngai … = My name is …",
        "explainFr": "Kombo na ngai … = Je m'appelle …",
        "acceptPrefix": "Kombo na ngai",
        "talk": {
          "who": "elder",
          "line": "Mbote, mwana na ngai! Kombo na yo nani?",
          "wave": true,
          "reply": "Malamu mingi, {name}!"
        }
      },
      {
        "id": "ln-l7-m1",
        "type": "multiple-choice",
        "question": "What does \"Zando\" mean?",
        "questionFr": "Que veut dire « Zando » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Chair",
          "Right (hand)",
          "Left (hand)"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Chaise",
          "Droite",
          "Gauche"
        ],
        "explain": "\"Zando\" = Market.",
        "explainFr": "« Zando » = Marché."
      },
      {
        "id": "ln-l7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp, light\" in Lingala?",
        "questionFr": "Comment dit-on « Lampe, lumière » en lingala ?",
        "correctAnswer": "Mwinda",
        "options": [
          "Ekuke",
          "Ndako",
          "Palado",
          "Mwinda"
        ],
        "explain": "\"Mwinda\" = Lamp, light.",
        "explainFr": "« Mwinda » = Lampe, lumière."
      },
      {
        "id": "ln-l7-m3",
        "type": "multiple-choice",
        "question": "What does \"Ozali malamu?\" mean?",
        "questionFr": "Que veut dire « Ozali malamu? » ?",
        "correctAnswer": "Are you well?",
        "options": [
          "Are you well?",
          "What is your name?",
          "I am fine",
          "Thank you"
        ],
        "correctAnswerFr": "Tu vas bien ?",
        "optionsFr": [
          "Tu vas bien ?",
          "Comment tu t'appelles ?",
          "Je vais bien",
          "Merci"
        ],
        "explain": "\"O-zali\" = you are, \"malamu\" = good, well.",
        "explainFr": "« O-zali » = tu es, « malamu » = bien."
      },
      {
        "id": "ln-l7-m4",
        "type": "multiple-choice",
        "question": "What does \"Boma mwinda\" mean?",
        "questionFr": "Que veut dire « Boma mwinda » ?",
        "correctAnswer": "Put out the light",
        "options": [
          "Please",
          "Put out the light",
          "Door",
          "Open"
        ],
        "correctAnswerFr": "Éteins la lumière",
        "optionsFr": [
          "S'il te plaît",
          "Éteins la lumière",
          "Porte",
          "Ouvre"
        ],
        "explain": "\"Boma\" = kill: in Lingala you \"kill\" the light.",
        "explainFr": "« Boma » = tuer : en lingala on « tue » la lumière."
      },
      {
        "id": "ln-l7-m5",
        "type": "multiple-choice",
        "question": "What does \"Matondi\" mean?",
        "questionFr": "Que veut dire « Matondi » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Are you well?",
          "Name",
          "Thank you",
          "What is your name?"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Tu vas bien ?",
          "Nom",
          "Merci",
          "Comment tu t'appelles ?"
        ],
        "explain": "\"Matondi\" = thank you; \"Matondi mingi\" = thank you very much. You also hear \"Matondo\".",
        "explainFr": "« Matondi » = merci ; « Matondi mingi » = merci beaucoup. On entend aussi « Matondo »."
      },
      {
        "id": "ln-l7-m6",
        "type": "type-answer",
        "question": "Esengo shares her peanuts with you. Type thank you.",
        "questionFr": "Esengo partage ses arachides avec toi. Écris merci.",
        "correctAnswer": "Matondi",
        "explain": "\"Matondi\" = thank you; \"Matondi mingi\" = thank you very much.",
        "explainFr": "« Matondi » = merci ; « Matondi mingi » = merci beaucoup."
      },
      {
        "id": "ln-l7-m7",
        "type": "multiple-choice",
        "question": "What does \"Kombo na yo nani?\" mean?",
        "questionFr": "Que veut dire « Kombo na yo nani? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "I am fine",
          "What is your name?",
          "How are you?",
          "Thank you"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Je vais bien",
          "Comment tu t'appelles ?",
          "Comment ça va ?",
          "Merci"
        ],
        "explain": "\"Kombo na yo\" = your name (name of you), \"nani\" = who.",
        "explainFr": "« Kombo na yo » = ton nom (le nom de toi), « nani » = qui."
      },
      {
        "id": "ln-l7-m8",
        "type": "multiple-choice",
        "question": "What does \"Eteyelo\" mean?",
        "questionFr": "Que veut dire « Eteyelo » ?",
        "correctAnswer": "School",
        "options": [
          "Go straight",
          "Market",
          "Right (hand)",
          "School"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Va tout droit",
          "Marché",
          "Droite",
          "École"
        ],
        "explain": "\"Eteyelo\" = School.",
        "explainFr": "« Eteyelo » = École."
      },
      {
        "id": "ln-l7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Left (hand)\" in Lingala?",
        "questionFr": "Comment dit-on « Gauche » en lingala ?",
        "correctAnswer": "Loboko ya mwasi",
        "options": [
          "Sanduku",
          "Kiti",
          "Loboko ya mwasi",
          "Zando"
        ],
        "explain": "\"Loboko ya mwasi\" = the left, literally \"the woman's hand\".",
        "explainFr": "« Loboko ya mwasi » = la gauche, mot à mot « la main de la femme »."
      },
      {
        "id": "ln-l7-m10",
        "type": "multiple-choice",
        "question": "What does \"Nzala\" mean?",
        "questionFr": "Que veut dire « Nzala » ?",
        "correctAnswer": "Hunger",
        "options": [
          "Water",
          "Stand up",
          "Good, well",
          "Hunger"
        ],
        "correctAnswerFr": "Faim",
        "optionsFr": [
          "Eau",
          "Lève-toi",
          "Bien",
          "Faim"
        ],
        "explain": "\"nz\" is one sound at the start: n-ZA-la.",
        "explainFr": "« nz » est un seul son : n-ZA-la."
      },
      {
        "id": "ln-l7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Good, well\" in Lingala?",
        "questionFr": "Comment dit-on « Bien » en lingala ?",
        "correctAnswer": "Malamu",
        "options": [
          "Malamu",
          "Malembe",
          "Telema",
          "Nayoki te"
        ],
        "explain": "Almost every Lingala word ends in a vowel: ma-la-mu.",
        "explainFr": "Presque chaque mot lingala finit par une voyelle : ma-la-mu."
      },
      {
        "id": "ln-l7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Lingala?",
        "questionFr": "Comment dit-on « Comment ça va ? » en lingala ?",
        "correctAnswer": "Boni?",
        "options": [
          "Ozali malamu?",
          "Kombo na yo nani?",
          "Boni?",
          "Nazali malamu"
        ],
        "explain": "\"Boni?\" = how? A short \"how are you?\".",
        "explainFr": "« Boni ? » = comment ? Un « ça va ? » court."
      },
      {
        "id": "ln-l7-m13",
        "type": "multiple-choice",
        "question": "What does \"Pelisa\" mean?",
        "questionFr": "Que veut dire « Pelisa » ?",
        "correctAnswer": "Light (a lamp, a fire)",
        "options": [
          "Light (a lamp, a fire)",
          "Close the door",
          "Open",
          "Put out the light"
        ],
        "correctAnswerFr": "Allume",
        "optionsFr": [
          "Allume",
          "Ferme la porte",
          "Ouvre",
          "Éteins la lumière"
        ],
        "explain": "\"Pelisa\" = Light (a lamp, a fire).",
        "explainFr": "« Pelisa » = Allume."
      },
      {
        "id": "ln-l7-m14",
        "type": "multiple-choice",
        "question": "What does \"Malembe\" mean?",
        "questionFr": "Que veut dire « Malembe » ?",
        "correctAnswer": "Slowly, gently",
        "options": [
          "I do not understand",
          "Hunger",
          "Slowly, gently",
          "Water"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Je ne comprends pas",
          "Faim",
          "Doucement",
          "Eau"
        ],
        "explain": "\"Malembe\" = Slowly, gently.",
        "explainFr": "« Malembe » = Doucement."
      },
      {
        "id": "ln-l7-m15",
        "type": "multiple-choice",
        "question": "What does \"Fungola\" mean?",
        "questionFr": "Que veut dire « Fungola » ?",
        "correctAnswer": "Open",
        "options": [
          "Open",
          "Door",
          "Lamp, light",
          "House, room"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Ouvre",
          "Porte",
          "Lampe, lumière",
          "Maison, chambre"
        ],
        "explain": "\"Fungola\" = Open.",
        "explainFr": "« Fungola » = Ouvre."
      },
      {
        "id": "ln-l7-m16",
        "type": "type-answer",
        "question": "Answer Esengo: tell her you are fine.",
        "questionFr": "Réponds à Esengo : dis-lui que tu vas bien.",
        "correctAnswer": "Nazali malamu",
        "explain": "\"Nazali malamu\" = I am fine. You can add \"Bongo yo?\" = and you?",
        "explainFr": "« Nazali malamu » = je vais bien. Tu peux ajouter « Bongo yo ? » = et toi ?"
      },
      {
        "id": "ln-l7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Right (hand)\" in Lingala?",
        "questionFr": "Comment dit-on « Droite » en lingala ?",
        "correctAnswer": "Loboko ya mobali",
        "options": [
          "Kiti",
          "Kende sembo",
          "Sanduku",
          "Loboko ya mobali"
        ],
        "explain": "\"Loboko ya mobali\" = the right, literally \"the man's hand\".",
        "explainFr": "« Loboko ya mobali » = la droite, mot à mot « la main de l'homme »."
      },
      {
        "id": "ln-l7-m18",
        "type": "multiple-choice",
        "question": "What does \"Mai\" mean?",
        "questionFr": "Que veut dire « Mai » ?",
        "correctAnswer": "Water",
        "options": [
          "Slowly, gently",
          "Good, well",
          "I do not understand",
          "Water"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Doucement",
          "Bien",
          "Je ne comprends pas",
          "Eau"
        ],
        "explain": "\"Mai\" = Water.",
        "explainFr": "« Mai » = Eau."
      },
      {
        "id": "ln-l7-q20",
        "type": "multiple-choice",
        "question": "The elder is happy with you. What does \"Osali malamu\" mean?",
        "questionFr": "L'ancien est content. Que veut dire « Osali malamu » ?",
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
        "explain": "\"Osali malamu\" = you have done well (o- = you, sala = do). Now you are a child of the town: Mwana mboka!",
        "explainFr": "« Osali malamu » = tu as bien fait. Te voilà enfant de la ville : Mwana mboka !",
        "talk": {
          "who": "elder",
          "line": "Osali malamu, mwana na ngai!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ln-s1b-1",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ntongo: the morning",
    "titleFr": "Ntongo : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn in the quarter. Kiese comes out of his house. What does he ask after Mbote?",
        "questionFr": "L'aube dans le quartier. Kiese sort de chez lui. Que demande-t-il après Mbote ?",
        "correctAnswer": "Did you wake up well?",
        "options": [
          "Did you wake up well?",
          "Are you hungry?",
          "Where are you going?",
          "Who are you?"
        ],
        "correctAnswerFr": "Tu t'es bien réveillé ?",
        "optionsFr": [
          "Tu t'es bien réveillé ?",
          "Tu as faim ?",
          "Où vas-tu ?",
          "Qui es-tu ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Mbote! Olamuki malamu?",
          "wave": true,
          "reply": "Iyo, nalamuki malamu!"
        }
      },
      {
        "id": "ln-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ntongo\" mean?",
        "questionFr": "Que veut dire « Ntongo » ?",
        "correctAnswer": "Morning",
        "options": [
          "Morning",
          "I woke up well",
          "Yes",
          "No, not"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Le matin",
          "Je me suis bien réveillé",
          "Oui",
          "Non, ne pas"
        ],
        "explain": "\"Ntongo\" = Morning.",
        "explainFr": "« Ntongo » = Le matin."
      },
      {
        "id": "ln-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Olamuki malamu?\" mean?",
        "questionFr": "Que veut dire « Olamuki malamu? » ?",
        "correctAnswer": "Did you wake up well?",
        "options": [
          "I woke up well",
          "Very good",
          "Did you wake up well?",
          "No, not"
        ],
        "correctAnswerFr": "Tu t'es bien réveillé ?",
        "optionsFr": [
          "Je me suis bien réveillé",
          "Très bien",
          "Tu t'es bien réveillé ?",
          "Non, ne pas"
        ],
        "explain": "\"O-lamuki\" = you woke up: a morning greeting.",
        "explainFr": "« O-lamuki » = tu t'es réveillé : une salutation du matin."
      },
      {
        "id": "ln-s1b1-q4",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Moi ebimi\" = the sun is out. Boma mwinda = put out the lamp.",
        "explainFr": "« Moi ebimi » = le soleil est levé. Boma mwinda = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Moi ebimi. Boma mwinda."
        }
      },
      {
        "id": "ln-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Nalamuki malamu\" mean?",
        "questionFr": "Que veut dire « Nalamuki malamu » ?",
        "correctAnswer": "I woke up well",
        "options": [
          "I woke up well",
          "Did you wake up well?",
          "Morning",
          "Very good"
        ],
        "correctAnswerFr": "Je me suis bien réveillé",
        "optionsFr": [
          "Je me suis bien réveillé",
          "Tu t'es bien réveillé ?",
          "Le matin",
          "Très bien"
        ],
        "explain": "\"Nalamuki malamu\" = I woke up well.",
        "explainFr": "« Nalamuki malamu » = Je me suis bien réveillé."
      },
      {
        "id": "ln-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Malamu mingi\" mean?",
        "questionFr": "Que veut dire « Malamu mingi » ?",
        "correctAnswer": "Very good",
        "options": [
          "Morning",
          "No, not",
          "Did you wake up well?",
          "Very good"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Le matin",
          "Non, ne pas",
          "Tu t'es bien réveillé ?",
          "Très bien"
        ],
        "explain": "\"Mingi\" = a lot, very.",
        "explainFr": "« Mingi » = beaucoup, très."
      },
      {
        "id": "ln-s1b1-q7",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Palado, fungola ekuke."
        }
      },
      {
        "id": "ln-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Te\" mean?",
        "questionFr": "Que veut dire « Te » ?",
        "correctAnswer": "No, not",
        "options": [
          "Did you wake up well?",
          "Morning",
          "No, not",
          "I woke up well"
        ],
        "correctAnswerFr": "Non, ne pas",
        "optionsFr": [
          "Tu t'es bien réveillé ?",
          "Le matin",
          "Non, ne pas",
          "Je me suis bien réveillé"
        ],
        "explain": "\"Te\" = No, not.",
        "explainFr": "« Te » = Non, ne pas."
      },
      {
        "id": "ln-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Iyo\" mean?",
        "questionFr": "Que veut dire « Iyo » ?",
        "correctAnswer": "Yes",
        "options": [
          "Did you wake up well?",
          "Very good",
          "Yes",
          "Morning"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Tu t'es bien réveillé ?",
          "Très bien",
          "Oui",
          "Le matin"
        ],
        "explain": "\"Iyo\" = Yes.",
        "explainFr": "« Iyo » = Oui."
      },
      {
        "id": "ln-s1b1-q10",
        "type": "multiple-choice",
        "question": "You did NOT wake up well. What can you answer?",
        "questionFr": "Tu ne t'es PAS bien réveillé. Que peux-tu répondre ?",
        "correctAnswer": "Te, nalamuki malamu te",
        "options": [
          "Te, nalamuki malamu te",
          "Iyo, nalamuki malamu",
          "Matondi",
          "Butu malamu"
        ],
        "explain": "\"Te\" = no, and \"te\" at the end = not: nalamuki malamu te = I did not wake up well.",
        "explainFr": "« Te » = non, et « te » à la fin = pas : nalamuki malamu te = je ne me suis pas bien réveillé."
      },
      {
        "id": "ln-s1b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I woke up well\" in Lingala?",
        "questionFr": "Comment dit-on « Je me suis bien réveillé » en lingala ?",
        "correctAnswer": "Nalamuki malamu",
        "options": [
          "Te",
          "Olamuki malamu?",
          "Nalamuki malamu",
          "Iyo"
        ],
        "explain": "\"Nalamuki malamu\" = I woke up well.",
        "explainFr": "« Nalamuki malamu » = Je me suis bien réveillé."
      },
      {
        "id": "ln-s1b1-q12",
        "type": "type-answer",
        "question": "Type \"Morning\" in Lingala",
        "questionFr": "Écris « Le matin » en lingala",
        "correctAnswer": "Ntongo",
        "explain": "\"Ntongo\" = Morning.",
        "explainFr": "« Ntongo » = Le matin."
      },
      {
        "id": "ln-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Mbote, mwana na ngai. Fanda.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Mbote, mwana na ngai. Fanda. »",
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
        "explain": "The elder greets you and says \"Fanda\" = sit down.",
        "explainFr": "L'ancien te salue et dit « Fanda » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Mbote, mwana na ngai. Fanda.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Lingala?",
        "questionFr": "Comment dit-on « Oui » en lingala ?",
        "correctAnswer": "Iyo",
        "options": [
          "Olamuki malamu?",
          "Ntongo",
          "Te",
          "Iyo"
        ],
        "explain": "\"Iyo\" = Yes.",
        "explainFr": "« Iyo » = Oui."
      },
      {
        "id": "ln-s1b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"No, not\" in Lingala?",
        "questionFr": "Comment dit-on « Non, ne pas » en lingala ?",
        "correctAnswer": "Te",
        "options": [
          "Nalamuki malamu",
          "Olamuki malamu?",
          "Te",
          "Ntongo"
        ],
        "explain": "\"Te\" = No, not.",
        "explainFr": "« Te » = Non, ne pas."
      },
      {
        "id": "ln-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the elder: very good.",
        "questionFr": "Réponds à l'ancien : très bien.",
        "correctAnswer": "Malamu mingi",
        "talk": {
          "who": "elder",
          "line": "Lelo ozali boni?",
          "reply": "Malamu!"
        }
      },
      {
        "id": "ln-s1b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Lingala?",
        "questionFr": "Comment dit-on « Le matin » en lingala ?",
        "correctAnswer": "Ntongo",
        "options": [
          "Ntongo",
          "Olamuki malamu?",
          "Malamu mingi",
          "Te"
        ],
        "explain": "\"Ntongo\" = Morning.",
        "explainFr": "« Ntongo » = Le matin."
      },
      {
        "id": "ln-s1b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Lingala?",
        "questionFr": "Comment dit-on « Très bien » en lingala ?",
        "correctAnswer": "Malamu mingi",
        "options": [
          "Olamuki malamu?",
          "Iyo",
          "Malamu mingi",
          "Nalamuki malamu"
        ],
        "explain": "\"Mingi\" = a lot, very.",
        "explainFr": "« Mingi » = beaucoup, très."
      },
      {
        "id": "ln-s1b1-q19",
        "type": "type-answer",
        "question": "Type \"Did you wake up well?\" in Lingala",
        "questionFr": "Écris « Tu t'es bien réveillé ? » en lingala",
        "correctAnswer": "Olamuki malamu",
        "explain": "\"O-lamuki\" = you woke up: a morning greeting.",
        "explainFr": "« O-lamuki » = tu t'es réveillé : une salutation du matin."
      },
      {
        "id": "ln-s1b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Did you wake up well?\" in Lingala?",
        "questionFr": "Comment dit-on « Tu t'es bien réveillé ? » en lingala ?",
        "correctAnswer": "Olamuki malamu?",
        "options": [
          "Olamuki malamu?",
          "Malamu mingi",
          "Iyo",
          "Te"
        ],
        "explain": "\"O-lamuki\" = you woke up: a morning greeting.",
        "explainFr": "« O-lamuki » = tu t'es réveillé : une salutation du matin."
      }
    ]
  },
  {
    "id": "ln-s1b-2",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Moi: the afternoon",
    "titleFr": "Moi : l'après-midi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1b2-q1",
        "type": "multiple-choice",
        "question": "Midday heat. Esengo comes in from the sun. What does she say?",
        "questionFr": "La chaleur de midi. Esengo rentre du soleil. Que dit-elle ?",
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
          "line": "Moi malamu! Ezali molunge!",
          "wave": true,
          "reply": "Moi malamu!"
        }
      },
      {
        "id": "ln-s1b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Moi malamu\" mean?",
        "questionFr": "Que veut dire « Moi malamu » ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Rest",
          "Bring water",
          "Good afternoon",
          "It is hot"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Repose-toi",
          "Apporte de l'eau",
          "Bon après-midi",
          "Il fait chaud"
        ],
        "explain": "\"Moi\" = the sun: good afternoon, from midday.",
        "explainFr": "« Moi » = le soleil : bon après-midi, à partir de midi."
      },
      {
        "id": "ln-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Moi\" mean?",
        "questionFr": "Que veut dire « Moi » ?",
        "correctAnswer": "Sun, midday",
        "options": [
          "Sun, midday",
          "Bring water",
          "Rest",
          "Come here"
        ],
        "correctAnswerFr": "Soleil, midi",
        "optionsFr": [
          "Soleil, midi",
          "Apporte de l'eau",
          "Repose-toi",
          "Viens ici"
        ],
        "explain": "\"Moi\" = Sun, midday.",
        "explainFr": "« Moi » = Soleil, midi."
      },
      {
        "id": "ln-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Ezali molunge\" mean?",
        "questionFr": "Que veut dire « Ezali molunge » ?",
        "correctAnswer": "It is hot",
        "options": [
          "Come here",
          "It is hot",
          "Good afternoon",
          "Bring water"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Bon après-midi",
          "Apporte de l'eau"
        ],
        "explain": "\"Molunge\" = heat.",
        "explainFr": "« Molunge » = la chaleur."
      },
      {
        "id": "ln-s1b2-q5",
        "type": "multiple-choice",
        "question": "Koko is in the shade. Kiese says \"Koko, pema.\" What does it mean?",
        "questionFr": "Koko est à l'ombre. Kiese dit « Koko, pema. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Pema\" = rest, breathe; \"Koko\" = grandparent, the respectful word for an old person.",
        "explainFr": "« Pema » = repose-toi ; « Koko » = grand-parent."
      },
      {
        "id": "ln-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Yaka awa\" mean?",
        "questionFr": "Que veut dire « Yaka awa » ?",
        "correctAnswer": "Come here",
        "options": [
          "Come here",
          "It is hot",
          "Sun, midday",
          "Bring water"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Soleil, midi",
          "Apporte de l'eau"
        ],
        "explain": "\"Yaka\" = come, \"awa\" = here.",
        "explainFr": "« Yaka » = viens, « awa » = ici."
      },
      {
        "id": "ln-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Mema mai\" mean?",
        "questionFr": "Que veut dire « Mema mai » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Rest",
          "Come here",
          "Bring water",
          "Good afternoon"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Repose-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Bon après-midi"
        ],
        "explain": "\"Mema\" = carry, bring.",
        "explainFr": "« Mema » = porte, apporte."
      },
      {
        "id": "ln-s1b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Pema\" mean?",
        "questionFr": "Que veut dire « Pema » ?",
        "correctAnswer": "Rest",
        "options": [
          "Sun, midday",
          "It is hot",
          "Rest",
          "Good afternoon"
        ],
        "correctAnswerFr": "Repose-toi",
        "optionsFr": [
          "Soleil, midi",
          "Il fait chaud",
          "Repose-toi",
          "Bon après-midi"
        ],
        "explain": "\"Pema\" = Rest.",
        "explainFr": "« Pema » = Repose-toi."
      },
      {
        "id": "ln-s1b2-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Lingala?",
        "questionFr": "Comment dit-on « Bon après-midi » en lingala ?",
        "correctAnswer": "Moi malamu",
        "options": [
          "Moi",
          "Mema mai",
          "Pema",
          "Moi malamu"
        ],
        "explain": "\"Moi\" = the sun: good afternoon, from midday.",
        "explainFr": "« Moi » = le soleil : bon après-midi, à partir de midi."
      },
      {
        "id": "ln-s1b2-q10",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Lingala",
        "questionFr": "Écris « Il fait chaud » en lingala",
        "correctAnswer": "Ezali molunge",
        "explain": "\"Molunge\" = heat.",
        "explainFr": "« Molunge » = la chaleur."
      },
      {
        "id": "ln-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Yaka awa!\"",
        "questionFr": "Fais ce que dit Esengo : « Yaka awa! »",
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
        "explain": "\"Yaka awa\" = come here.",
        "explainFr": "« Yaka awa » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Yaka awa!",
          "npc": "woman"
        }
      },
      {
        "id": "ln-s1b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Lingala?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en lingala ?",
        "correctAnswer": "Mema mai",
        "options": [
          "Moi",
          "Yaka awa",
          "Moi malamu",
          "Mema mai"
        ],
        "explain": "\"Mema\" = carry, bring.",
        "explainFr": "« Mema » = porte, apporte."
      },
      {
        "id": "ln-s1b2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Lingala?",
        "questionFr": "Comment dit-on « Repose-toi » en lingala ?",
        "correctAnswer": "Pema",
        "options": [
          "Yaka awa",
          "Mema mai",
          "Moi",
          "Pema"
        ],
        "explain": "\"Pema\" = Rest.",
        "explainFr": "« Pema » = Repose-toi."
      },
      {
        "id": "ln-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Palado, mema mai.\"",
        "questionFr": "Fais ce que dit Esengo : « Palado, mema mai. »",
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
        "explain": "\"Mema mai\" = bring water.",
        "explainFr": "« Mema mai » = apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Palado, mema mai.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-s1b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Sun, midday\" in Lingala?",
        "questionFr": "Comment dit-on « Soleil, midi » en lingala ?",
        "correctAnswer": "Moi",
        "options": [
          "Ezali molunge",
          "Pema",
          "Mema mai",
          "Moi"
        ],
        "explain": "\"Moi\" = Sun, midday.",
        "explainFr": "« Moi » = Soleil, midi."
      },
      {
        "id": "ln-s1b2-q16",
        "type": "type-answer",
        "question": "Type \"Good afternoon\" in Lingala",
        "questionFr": "Écris « Bon après-midi » en lingala",
        "correctAnswer": "Moi malamu",
        "explain": "\"Moi\" = the sun: good afternoon, from midday.",
        "explainFr": "« Moi » = le soleil : bon après-midi, à partir de midi."
      },
      {
        "id": "ln-s1b2-q17",
        "type": "multiple-choice",
        "question": "2 pm. You meet Kiese on the street. Which greeting fits?",
        "questionFr": "14 h. Tu croises Kiese dans la rue. Quelle salutation convient ?",
        "correctAnswer": "Moi malamu",
        "options": [
          "Moi malamu",
          "Ntongo malamu",
          "Mpokwa malamu",
          "Butu malamu"
        ]
      },
      {
        "id": "ln-s1b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Lingala?",
        "questionFr": "Comment dit-on « Il fait chaud » en lingala ?",
        "correctAnswer": "Ezali molunge",
        "options": [
          "Pema",
          "Yaka awa",
          "Mema mai",
          "Ezali molunge"
        ],
        "explain": "\"Molunge\" = heat.",
        "explainFr": "« Molunge » = la chaleur."
      },
      {
        "id": "ln-s1b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Lingala?",
        "questionFr": "Comment dit-on « Viens ici » en lingala ?",
        "correctAnswer": "Yaka awa",
        "options": [
          "Moi malamu",
          "Yaka awa",
          "Ezali molunge",
          "Mema mai"
        ],
        "explain": "\"Yaka\" = come, \"awa\" = here.",
        "explainFr": "« Yaka » = viens, « awa » = ici."
      },
      {
        "id": "ln-s1b2-q20",
        "type": "type-answer",
        "question": "Type \"Sun, midday\" in Lingala",
        "questionFr": "Écris « Soleil, midi » en lingala",
        "correctAnswer": "Moi",
        "explain": "\"Moi\" = Sun, midday.",
        "explainFr": "« Moi » = Soleil, midi."
      }
    ]
  },
  {
    "id": "ln-s1b-3",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Mpokwa, butu: evening and night",
    "titleFr": "Mpokwa, butu : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Mpokwa malamu\" mean?",
        "questionFr": "Que veut dire « Mpokwa malamu » ?",
        "correctAnswer": "Good evening",
        "options": [
          "You too",
          "I am tired",
          "Evening",
          "Good evening"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Toi aussi",
          "Je suis fatigué",
          "Le soir",
          "Bonsoir"
        ],
        "explain": "\"Mpokwa\" = evening.",
        "explainFr": "« Mpokwa » = le soir."
      },
      {
        "id": "ln-s1b3-q2",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Ezali molili\" = it is dark. Pelisa mwinda = light the lamp.",
        "explainFr": "« Ezali molili » = il fait sombre. Pelisa mwinda = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Ezali molili. Pelisa mwinda."
        }
      },
      {
        "id": "ln-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Mpokwa\" mean?",
        "questionFr": "Que veut dire « Mpokwa » ?",
        "correctAnswer": "Evening",
        "options": [
          "I am tired",
          "Night",
          "Evening",
          "Good evening"
        ],
        "correctAnswerFr": "Le soir",
        "optionsFr": [
          "Je suis fatigué",
          "La nuit",
          "Le soir",
          "Bonsoir"
        ],
        "explain": "\"Mpokwa\" = Evening.",
        "explainFr": "« Mpokwa » = Le soir."
      },
      {
        "id": "ln-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Butu\" mean?",
        "questionFr": "Que veut dire « Butu » ?",
        "correctAnswer": "Night",
        "options": [
          "Good evening",
          "Night",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "Bonsoir",
          "La nuit",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Butu\" = Night.",
        "explainFr": "« Butu » = La nuit."
      },
      {
        "id": "ln-s1b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Butu malamu\" mean?",
        "questionFr": "Que veut dire « Butu malamu » ?",
        "correctAnswer": "Good night",
        "options": [
          "Good night",
          "Good evening",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonne nuit",
          "Bonsoir",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Butu malamu\" = Good night.",
        "explainFr": "« Butu malamu » = Bonne nuit."
      },
      {
        "id": "ln-s1b3-q6",
        "type": "multiple-choice",
        "question": "Kiese yawns: \"Nalembi.\" How is he?",
        "questionFr": "Kiese bâille : « Nalembi. » Comment va-t-il ?",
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
          "line": "Nalembi."
        }
      },
      {
        "id": "ln-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ezali molili\" mean?",
        "questionFr": "Que veut dire « Ezali molili » ?",
        "correctAnswer": "It is dark",
        "options": [
          "You too",
          "Good night",
          "It is dark",
          "Evening"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Toi aussi",
          "Bonne nuit",
          "Il fait sombre",
          "Le soir"
        ],
        "explain": "\"Ezali molili\" = It is dark.",
        "explainFr": "« Ezali molili » = Il fait sombre."
      },
      {
        "id": "ln-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Nalembi\" mean?",
        "questionFr": "Que veut dire « Nalembi » ?",
        "correctAnswer": "I am tired",
        "options": [
          "I am tired",
          "Good evening",
          "Evening",
          "Good night"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Je suis fatigué",
          "Bonsoir",
          "Le soir",
          "Bonne nuit"
        ],
        "explain": "\"Nalembi\" = I am tired.",
        "explainFr": "« Nalembi » = Je suis fatigué."
      },
      {
        "id": "ln-s1b3-q9",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Butu malamu\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Butu malamu » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Kanga ekuke. Butu malamu!"
        }
      },
      {
        "id": "ln-s1b3-q10",
        "type": "multiple-choice",
        "question": "What does \"Yo pe\" mean?",
        "questionFr": "Que veut dire « Yo pe » ?",
        "correctAnswer": "You too",
        "options": [
          "I am tired",
          "Good night",
          "You too",
          "Night"
        ],
        "correctAnswerFr": "Toi aussi",
        "optionsFr": [
          "Je suis fatigué",
          "Bonne nuit",
          "Toi aussi",
          "La nuit"
        ],
        "explain": "\"Yo pe\" = you too: the answer to Butu malamu.",
        "explainFr": "« Yo pe » = toi aussi : la réponse à Butu malamu."
      },
      {
        "id": "ln-s1b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Lingala?",
        "questionFr": "Comment dit-on « Il fait sombre » en lingala ?",
        "correctAnswer": "Ezali molili",
        "options": [
          "Mpokwa malamu",
          "Nalembi",
          "Yo pe",
          "Ezali molili"
        ],
        "explain": "\"Ezali molili\" = It is dark.",
        "explainFr": "« Ezali molili » = Il fait sombre."
      },
      {
        "id": "ln-s1b3-q12",
        "type": "multiple-choice",
        "question": "Esengo says \"Butu malamu!\" What do you answer?",
        "questionFr": "Esengo dit « Butu malamu ! » Que réponds-tu ?",
        "correctAnswer": "Yo pe",
        "options": [
          "Yo pe",
          "Ntongo malamu",
          "Moi malamu",
          "Limbisa ngai"
        ],
        "talk": {
          "who": "ada",
          "line": "Butu malamu!",
          "wave": true,
          "reply": "Yo pe!"
        }
      },
      {
        "id": "ln-s1b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Lingala?",
        "questionFr": "Comment dit-on « Je suis fatigué » en lingala ?",
        "correctAnswer": "Nalembi",
        "options": [
          "Yo pe",
          "Mpokwa",
          "Nalembi",
          "Ezali molili"
        ],
        "explain": "\"Nalembi\" = I am tired.",
        "explainFr": "« Nalembi » = Je suis fatigué."
      },
      {
        "id": "ln-s1b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Lingala?",
        "questionFr": "Comment dit-on « La nuit » en lingala ?",
        "correctAnswer": "Butu",
        "options": [
          "Nalembi",
          "Butu malamu",
          "Ezali molili",
          "Butu"
        ],
        "explain": "\"Butu\" = Night.",
        "explainFr": "« Butu » = La nuit."
      },
      {
        "id": "ln-s1b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Good evening\" in Lingala?",
        "questionFr": "Comment dit-on « Bonsoir » en lingala ?",
        "correctAnswer": "Mpokwa malamu",
        "options": [
          "Butu",
          "Yo pe",
          "Nalembi",
          "Mpokwa malamu"
        ],
        "explain": "\"Mpokwa\" = evening.",
        "explainFr": "« Mpokwa » = le soir."
      },
      {
        "id": "ln-s1b3-q16",
        "type": "multiple-choice",
        "question": "6 pm. You meet Esengo at the tap. What do you say?",
        "questionFr": "18 h. Tu croises Esengo au robinet. Que dis-tu ?",
        "correctAnswer": "Mpokwa malamu",
        "options": [
          "Ntongo malamu",
          "Moi malamu",
          "Mpokwa malamu",
          "Butu malamu"
        ],
        "explain": "Evening: Mpokwa malamu. Going to bed: Butu malamu.",
        "explainFr": "Le soir : Mpokwa malamu. Au coucher : Butu malamu."
      },
      {
        "id": "ln-s1b3-q17",
        "type": "type-answer",
        "question": "Type \"Good evening\" in Lingala",
        "questionFr": "Écris « Bonsoir » en lingala",
        "correctAnswer": "Mpokwa malamu",
        "explain": "\"Mpokwa\" = evening.",
        "explainFr": "« Mpokwa » = le soir."
      },
      {
        "id": "ln-s1b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Lingala?",
        "questionFr": "Comment dit-on « Le soir » en lingala ?",
        "correctAnswer": "Mpokwa",
        "options": [
          "Mpokwa",
          "Butu malamu",
          "Butu",
          "Mpokwa malamu"
        ],
        "explain": "\"Mpokwa\" = Evening.",
        "explainFr": "« Mpokwa » = Le soir."
      },
      {
        "id": "ln-s1b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Lingala?",
        "questionFr": "Comment dit-on « Bonne nuit » en lingala ?",
        "correctAnswer": "Butu malamu",
        "options": [
          "Butu malamu",
          "Ezali molili",
          "Mpokwa malamu",
          "Yo pe"
        ],
        "explain": "\"Butu malamu\" = Good night.",
        "explainFr": "« Butu malamu » = Bonne nuit."
      },
      {
        "id": "ln-s1b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"You too\" in Lingala?",
        "questionFr": "Comment dit-on « Toi aussi » en lingala ?",
        "correctAnswer": "Yo pe",
        "options": [
          "Nalembi",
          "Yo pe",
          "Mpokwa malamu",
          "Ezali molili"
        ],
        "explain": "\"Yo pe\" = you too: the answer to Butu malamu.",
        "explainFr": "« Yo pe » = toi aussi : la réponse à Butu malamu."
      }
    ]
  },
  {
    "id": "ln-s1b-4",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Lelo, lobi: today, tomorrow, yesterday",
    "titleFr": "Lelo, lobi : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1b4-q1",
        "type": "multiple-choice",
        "question": "Kiese says \"Tokomonana lobi!\" When will you meet?",
        "questionFr": "Kiese dit « Tokomonana lobi ! » Quand vous verrez-vous ?",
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
        "explain": "\"Toko-\" = we will: the future, so here \"lobi\" = tomorrow.",
        "explainFr": "« Toko- » = nous allons : le futur, donc ici « lobi » = demain.",
        "talk": {
          "who": "ugo",
          "line": "Tokomonana lobi!",
          "wave": true,
          "reply": "Iyo!"
        }
      },
      {
        "id": "ln-s1b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Lelo\" mean?",
        "questionFr": "Que veut dire « Lelo » ?",
        "correctAnswer": "Today",
        "options": [
          "Basket",
          "We will see each other",
          "Today",
          "Let's go"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Panier",
          "Nous nous verrons",
          "Aujourd'hui",
          "Allons-y"
        ],
        "explain": "\"Lelo\" = Today.",
        "explainFr": "« Lelo » = Aujourd'hui."
      },
      {
        "id": "ln-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Lobi\" mean?",
        "questionFr": "Que veut dire « Lobi » ?",
        "correctAnswer": "Tomorrow, yesterday",
        "options": [
          "Today",
          "Stand up",
          "Tomorrow, yesterday",
          "Basket"
        ],
        "correctAnswerFr": "Demain, hier",
        "optionsFr": [
          "Aujourd'hui",
          "Lève-toi",
          "Demain, hier",
          "Panier"
        ],
        "explain": "\"Lobi\" = tomorrow AND yesterday: the verb tells you which.",
        "explainFr": "« Lobi » = demain ET hier : le verbe dit lequel."
      },
      {
        "id": "ln-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Tokomonana\" mean?",
        "questionFr": "Que veut dire « Tokomonana » ?",
        "correctAnswer": "We will see each other",
        "options": [
          "We will see each other",
          "Basket",
          "Tomorrow, yesterday",
          "Let's go"
        ],
        "correctAnswerFr": "Nous nous verrons",
        "optionsFr": [
          "Nous nous verrons",
          "Panier",
          "Demain, hier",
          "Allons-y"
        ],
        "explain": "\"To-ko-monana\" = we-will-see each other.",
        "explainFr": "« To-ko-monana » = nous-allons-nous voir."
      },
      {
        "id": "ln-s1b4-q5",
        "type": "multiple-choice",
        "question": "\"Lobi nakendeki na zando.\" When did it happen?",
        "questionFr": "« Lobi nakendeki na zando. » Quand est-ce arrivé ?",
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
        "explain": "\"Nakendeki\" = I went: the past (-aki), so \"lobi\" = yesterday here. \"Na zando\" = to the market.",
        "explainFr": "« Nakendeki » = je suis allé : le passé (-aki), donc ici « lobi » = hier. « Na zando » = au marché."
      },
      {
        "id": "ln-s1b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Tokende\" mean?",
        "questionFr": "Que veut dire « Tokende » ?",
        "correctAnswer": "Let's go",
        "options": [
          "Basket",
          "Stand up",
          "Tomorrow, yesterday",
          "Let's go"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Panier",
          "Lève-toi",
          "Demain, hier",
          "Allons-y"
        ],
        "explain": "\"Tokende\" = Let's go.",
        "explainFr": "« Tokende » = Allons-y."
      },
      {
        "id": "ln-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Telema\" mean?",
        "questionFr": "Que veut dire « Telema » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Let's go",
          "Stand up",
          "We will see each other",
          "Basket"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Allons-y",
          "Lève-toi",
          "Nous nous verrons",
          "Panier"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      },
      {
        "id": "ln-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Kitunga\" mean?",
        "questionFr": "Que veut dire « Kitunga » ?",
        "correctAnswer": "Basket",
        "options": [
          "Let's go",
          "We will see each other",
          "Basket",
          "Stand up"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Allons-y",
          "Nous nous verrons",
          "Panier",
          "Lève-toi"
        ],
        "explain": "\"Kitunga\" = Basket.",
        "explainFr": "« Kitunga » = Panier."
      },
      {
        "id": "ln-s1b4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow, yesterday\" in Lingala?",
        "questionFr": "Comment dit-on « Demain, hier » en lingala ?",
        "correctAnswer": "Lobi",
        "options": [
          "Lelo",
          "Telema",
          "Lobi",
          "Kitunga"
        ],
        "explain": "\"Lobi\" = tomorrow AND yesterday: the verb tells you which.",
        "explainFr": "« Lobi » = demain ET hier : le verbe dit lequel."
      },
      {
        "id": "ln-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Palado, memela ngai kitunga.\"",
        "questionFr": "Fais ce que dit Esengo : « Palado, memela ngai kitunga. »",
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
        "explain": "\"Memela ngai\" = carry for me, \"kitunga\" = basket.",
        "explainFr": "« Memela ngai » = porte pour moi, « kitunga » = panier.",
        "act": {
          "scene": "obi",
          "line": "Palado, memela ngai kitunga.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-s1b4-q11",
        "type": "type-answer",
        "question": "Type \"Tomorrow, yesterday\" in Lingala",
        "questionFr": "Écris « Demain, hier » en lingala",
        "correctAnswer": "Lobi",
        "explain": "\"Lobi\" = tomorrow AND yesterday: the verb tells you which.",
        "explainFr": "« Lobi » = demain ET hier : le verbe dit lequel."
      },
      {
        "id": "ln-s1b4-q12",
        "type": "type-answer",
        "question": "Type \"We will see each other\" in Lingala",
        "questionFr": "Écris « Nous nous verrons » en lingala",
        "correctAnswer": "Tokomonana",
        "explain": "\"To-ko-monana\" = we-will-see each other.",
        "explainFr": "« To-ko-monana » = nous-allons-nous voir."
      },
      {
        "id": "ln-s1b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Lingala?",
        "questionFr": "Comment dit-on « Aujourd'hui » en lingala ?",
        "correctAnswer": "Lelo",
        "options": [
          "Lelo",
          "Tokende",
          "Telema",
          "Kitunga"
        ],
        "explain": "\"Lelo\" = Today.",
        "explainFr": "« Lelo » = Aujourd'hui."
      },
      {
        "id": "ln-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Lelo",
        "options": [
          "Lelo",
          "Lobi",
          "Butu",
          "Mpokwa"
        ]
      },
      {
        "id": "ln-s1b4-q15",
        "type": "type-answer",
        "question": "Type \"Today\" in Lingala",
        "questionFr": "Écris « Aujourd'hui » en lingala",
        "correctAnswer": "Lelo",
        "explain": "\"Lelo\" = Today.",
        "explainFr": "« Lelo » = Aujourd'hui."
      },
      {
        "id": "ln-s1b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"We will see each other\" in Lingala?",
        "questionFr": "Comment dit-on « Nous nous verrons » en lingala ?",
        "correctAnswer": "Tokomonana",
        "options": [
          "Telema",
          "Lobi",
          "Tokomonana",
          "Tokende"
        ],
        "explain": "\"To-ko-monana\" = we-will-see each other.",
        "explainFr": "« To-ko-monana » = nous-allons-nous voir."
      },
      {
        "id": "ln-s1b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Lingala?",
        "questionFr": "Comment dit-on « Panier » en lingala ?",
        "correctAnswer": "Kitunga",
        "options": [
          "Tokende",
          "Kitunga",
          "Telema",
          "Lelo"
        ],
        "explain": "\"Kitunga\" = Basket.",
        "explainFr": "« Kitunga » = Panier."
      },
      {
        "id": "ln-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Kiese says: \"Telema! Tokende.\"",
        "questionFr": "Fais ce que dit Kiese : « Telema! Tokende. »",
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
        "explain": "\"Telema\" = stand up, \"tokende\" = let us go.",
        "explainFr": "« Telema » = lève-toi, « tokende » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Telema! Tokende.",
          "npc": "ugo"
        }
      },
      {
        "id": "ln-s1b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Lingala?",
        "questionFr": "Comment dit-on « Allons-y » en lingala ?",
        "correctAnswer": "Tokende",
        "options": [
          "Kitunga",
          "Tokomonana",
          "Tokende",
          "Lobi"
        ],
        "explain": "\"Tokende\" = Let's go.",
        "explainFr": "« Tokende » = Allons-y."
      },
      {
        "id": "ln-s1b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Lingala?",
        "questionFr": "Comment dit-on « Lève-toi » en lingala ?",
        "correctAnswer": "Telema",
        "options": [
          "Kitunga",
          "Tokende",
          "Lobi",
          "Telema"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      }
    ]
  },
  {
    "id": "ln-s1b-5",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1b5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Lingala?",
        "questionFr": "Comment dit-on « Repose-toi » en lingala ?",
        "correctAnswer": "Pema",
        "options": [
          "Yaka awa",
          "Mema mai",
          "Moi",
          "Pema"
        ],
        "explain": "\"Pema\" = Rest.",
        "explainFr": "« Pema » = Repose-toi."
      },
      {
        "id": "ln-s1b5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Lingala?",
        "questionFr": "Comment dit-on « Oui » en lingala ?",
        "correctAnswer": "Iyo",
        "options": [
          "Olamuki malamu?",
          "Ntongo",
          "Te",
          "Iyo"
        ],
        "explain": "\"Iyo\" = Yes.",
        "explainFr": "« Iyo » = Oui."
      },
      {
        "id": "ln-s1b5-q3",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Mbote, mwana na ngai. Fanda.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Mbote, mwana na ngai. Fanda. »",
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
        "explain": "The elder greets you and says \"Fanda\" = sit down.",
        "explainFr": "L'ancien te salue et dit « Fanda » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Mbote, mwana na ngai. Fanda.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1b5-q4",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Palado, memela ngai kitunga.\"",
        "questionFr": "Fais ce que dit Esengo : « Palado, memela ngai kitunga. »",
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
        "explain": "\"Memela ngai\" = carry for me, \"kitunga\" = basket.",
        "explainFr": "« Memela ngai » = porte pour moi, « kitunga » = panier.",
        "act": {
          "scene": "obi",
          "line": "Palado, memela ngai kitunga.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-s1b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Lingala?",
        "questionFr": "Comment dit-on « Allons-y » en lingala ?",
        "correctAnswer": "Tokende",
        "options": [
          "Kitunga",
          "Tokomonana",
          "Tokende",
          "Lobi"
        ],
        "explain": "\"Tokende\" = Let's go.",
        "explainFr": "« Tokende » = Allons-y."
      },
      {
        "id": "ln-s1b5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"No, not\" in Lingala?",
        "questionFr": "Comment dit-on « Non, ne pas » en lingala ?",
        "correctAnswer": "Te",
        "options": [
          "Nalamuki malamu",
          "Olamuki malamu?",
          "Te",
          "Ntongo"
        ],
        "explain": "\"Te\" = No, not.",
        "explainFr": "« Te » = Non, ne pas."
      },
      {
        "id": "ln-s1b5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Lingala?",
        "questionFr": "Comment dit-on « Panier » en lingala ?",
        "correctAnswer": "Kitunga",
        "options": [
          "Tokende",
          "Kitunga",
          "Telema",
          "Lelo"
        ],
        "explain": "\"Kitunga\" = Basket.",
        "explainFr": "« Kitunga » = Panier."
      },
      {
        "id": "ln-s1b5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Lingala?",
        "questionFr": "Comment dit-on « Il fait sombre » en lingala ?",
        "correctAnswer": "Ezali molili",
        "options": [
          "Mpokwa malamu",
          "Nalembi",
          "Yo pe",
          "Ezali molili"
        ],
        "explain": "\"Ezali molili\" = It is dark.",
        "explainFr": "« Ezali molili » = Il fait sombre."
      },
      {
        "id": "ln-s1b5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Lingala?",
        "questionFr": "Comment dit-on « Lève-toi » en lingala ?",
        "correctAnswer": "Telema",
        "options": [
          "Kitunga",
          "Tokende",
          "Lobi",
          "Telema"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      },
      {
        "id": "ln-s1b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"You too\" in Lingala?",
        "questionFr": "Comment dit-on « Toi aussi » en lingala ?",
        "correctAnswer": "Yo pe",
        "options": [
          "Nalembi",
          "Yo pe",
          "Mpokwa malamu",
          "Ezali molili"
        ],
        "explain": "\"Yo pe\" = you too: the answer to Butu malamu.",
        "explainFr": "« Yo pe » = toi aussi : la réponse à Butu malamu."
      },
      {
        "id": "ln-s1b5-q11",
        "type": "type-answer",
        "question": "Type \"Good afternoon\" in Lingala",
        "questionFr": "Écris « Bon après-midi » en lingala",
        "correctAnswer": "Moi malamu",
        "explain": "\"Moi\" = the sun: good afternoon, from midday.",
        "explainFr": "« Moi » = le soleil : bon après-midi, à partir de midi."
      },
      {
        "id": "ln-s1b5-q12",
        "type": "type-answer",
        "question": "Type \"Good evening\" in Lingala",
        "questionFr": "Écris « Bonsoir » en lingala",
        "correctAnswer": "Mpokwa malamu",
        "explain": "\"Mpokwa\" = evening.",
        "explainFr": "« Mpokwa » = le soir."
      },
      {
        "id": "ln-s1b5-q13",
        "type": "multiple-choice",
        "question": "What does \"Olamuki malamu?\" mean?",
        "questionFr": "Que veut dire « Olamuki malamu? » ?",
        "correctAnswer": "Did you wake up well?",
        "options": [
          "I woke up well",
          "Very good",
          "Did you wake up well?",
          "No, not"
        ],
        "correctAnswerFr": "Tu t'es bien réveillé ?",
        "optionsFr": [
          "Je me suis bien réveillé",
          "Très bien",
          "Tu t'es bien réveillé ?",
          "Non, ne pas"
        ],
        "explain": "\"O-lamuki\" = you woke up: a morning greeting.",
        "explainFr": "« O-lamuki » = tu t'es réveillé : une salutation du matin."
      },
      {
        "id": "ln-s1b5-q14",
        "type": "multiple-choice",
        "question": "What does \"Mema mai\" mean?",
        "questionFr": "Que veut dire « Mema mai » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Rest",
          "Come here",
          "Bring water",
          "Good afternoon"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Repose-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Bon après-midi"
        ],
        "explain": "\"Mema\" = carry, bring.",
        "explainFr": "« Mema » = porte, apporte."
      },
      {
        "id": "ln-s1b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Lingala?",
        "questionFr": "Comment dit-on « Très bien » en lingala ?",
        "correctAnswer": "Malamu mingi",
        "options": [
          "Olamuki malamu?",
          "Iyo",
          "Malamu mingi",
          "Nalamuki malamu"
        ],
        "explain": "\"Mingi\" = a lot, very.",
        "explainFr": "« Mingi » = beaucoup, très."
      },
      {
        "id": "ln-s1b5-q16",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Palado, mema mai.\"",
        "questionFr": "Fais ce que dit Esengo : « Palado, mema mai. »",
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
        "explain": "\"Mema mai\" = bring water.",
        "explainFr": "« Mema mai » = apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Palado, mema mai.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-s1b5-q17",
        "type": "type-answer",
        "question": "Type \"Today\" in Lingala",
        "questionFr": "Écris « Aujourd'hui » en lingala",
        "correctAnswer": "Lelo",
        "explain": "\"Lelo\" = Today.",
        "explainFr": "« Lelo » = Aujourd'hui."
      },
      {
        "id": "ln-s1b5-q18",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Butu malamu\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Butu malamu » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Kanga ekuke. Butu malamu!"
        }
      },
      {
        "id": "ln-s1b5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Good evening\" in Lingala?",
        "questionFr": "Comment dit-on « Bonsoir » en lingala ?",
        "correctAnswer": "Mpokwa malamu",
        "options": [
          "Butu",
          "Yo pe",
          "Nalembi",
          "Mpokwa malamu"
        ],
        "explain": "\"Mpokwa\" = evening.",
        "explainFr": "« Mpokwa » = le soir."
      },
      {
        "id": "ln-s1b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Moi\" mean?",
        "questionFr": "Que veut dire « Moi » ?",
        "correctAnswer": "Sun, midday",
        "options": [
          "Sun, midday",
          "Bring water",
          "Rest",
          "Come here"
        ],
        "correctAnswerFr": "Soleil, midi",
        "optionsFr": [
          "Soleil, midi",
          "Apporte de l'eau",
          "Repose-toi",
          "Viens ici"
        ],
        "explain": "\"Moi\" = Sun, midday.",
        "explainFr": "« Moi » = Soleil, midi."
      }
    ]
  },
  {
    "id": "ln-s1b-6",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Mokolo mobimba: a day of greetings",
    "titleFr": "Mokolo mobimba : une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning. Kiese asks \"Olamuki malamu?\" What do you answer?",
        "questionFr": "Le matin. Kiese demande « Olamuki malamu ? » Que réponds-tu ?",
        "correctAnswer": "Iyo, nalamuki malamu",
        "options": [
          "Iyo, nalamuki malamu",
          "Butu malamu",
          "Mpokwa malamu",
          "Limbisa ngai"
        ],
        "talk": {
          "who": "ugo",
          "line": "Olamuki malamu?",
          "wave": true,
          "reply": "Malamu!"
        }
      },
      {
        "id": "ln-s1b6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Lingala?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en lingala ?",
        "correctAnswer": "Mema mai",
        "options": [
          "Moi",
          "Yaka awa",
          "Moi malamu",
          "Mema mai"
        ],
        "explain": "\"Mema\" = carry, bring.",
        "explainFr": "« Mema » = porte, apporte."
      },
      {
        "id": "ln-s1b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Kitunga\" mean?",
        "questionFr": "Que veut dire « Kitunga » ?",
        "correctAnswer": "Basket",
        "options": [
          "Let's go",
          "We will see each other",
          "Basket",
          "Stand up"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Allons-y",
          "Nous nous verrons",
          "Panier",
          "Lève-toi"
        ],
        "explain": "\"Kitunga\" = Basket.",
        "explainFr": "« Kitunga » = Panier."
      },
      {
        "id": "ln-s1b6-q4",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Moi ebimi. Boma mwinda."
        }
      },
      {
        "id": "ln-s1b6-q5",
        "type": "multiple-choice",
        "question": "What does \"Ntongo\" mean?",
        "questionFr": "Que veut dire « Ntongo » ?",
        "correctAnswer": "Morning",
        "options": [
          "Morning",
          "I woke up well",
          "Yes",
          "No, not"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Le matin",
          "Je me suis bien réveillé",
          "Oui",
          "Non, ne pas"
        ],
        "explain": "\"Ntongo\" = Morning.",
        "explainFr": "« Ntongo » = Le matin."
      },
      {
        "id": "ln-s1b6-q6",
        "type": "type-answer",
        "question": "Type \"Good afternoon\" in Lingala",
        "questionFr": "Écris « Bon après-midi » en lingala",
        "correctAnswer": "Moi malamu",
        "explain": "\"Moi\" = the sun: good afternoon, from midday.",
        "explainFr": "« Moi » = le soleil : bon après-midi, à partir de midi."
      },
      {
        "id": "ln-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Mwana na ngai, palado, mema mai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Mwana na ngai, palado, mema mai. »",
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
          "line": "Mwana na ngai, palado, mema mai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Yo pe\" mean?",
        "questionFr": "Que veut dire « Yo pe » ?",
        "correctAnswer": "You too",
        "options": [
          "I am tired",
          "Good night",
          "You too",
          "Night"
        ],
        "correctAnswerFr": "Toi aussi",
        "optionsFr": [
          "Je suis fatigué",
          "Bonne nuit",
          "Toi aussi",
          "La nuit"
        ],
        "explain": "\"Yo pe\" = you too: the answer to Butu malamu.",
        "explainFr": "« Yo pe » = toi aussi : la réponse à Butu malamu."
      },
      {
        "id": "ln-s1b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Lingala?",
        "questionFr": "Comment dit-on « Repose-toi » en lingala ?",
        "correctAnswer": "Pema",
        "options": [
          "Yaka awa",
          "Mema mai",
          "Moi",
          "Pema"
        ],
        "explain": "\"Pema\" = Rest.",
        "explainFr": "« Pema » = Repose-toi."
      },
      {
        "id": "ln-s1b6-q10",
        "type": "multiple-choice",
        "question": "1 pm: Esengo comes by.",
        "questionFr": "13 h : Esengo passe.",
        "correctAnswer": "Moi malamu",
        "options": [
          "Ntongo malamu",
          "Moi malamu",
          "Mpokwa malamu",
          "Butu malamu"
        ],
        "talk": {
          "who": "ada",
          "line": "Moi malamu!",
          "wave": true
        }
      },
      {
        "id": "ln-s1b6-q11",
        "type": "multiple-choice",
        "question": "What does \"Moi\" mean?",
        "questionFr": "Que veut dire « Moi » ?",
        "correctAnswer": "Sun, midday",
        "options": [
          "Sun, midday",
          "Bring water",
          "Rest",
          "Come here"
        ],
        "correctAnswerFr": "Soleil, midi",
        "optionsFr": [
          "Soleil, midi",
          "Apporte de l'eau",
          "Repose-toi",
          "Viens ici"
        ],
        "explain": "\"Moi\" = Sun, midday.",
        "explainFr": "« Moi » = Soleil, midi."
      },
      {
        "id": "ln-s1b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sun, midday\" in Lingala?",
        "questionFr": "Comment dit-on « Soleil, midi » en lingala ?",
        "correctAnswer": "Moi",
        "options": [
          "Ezali molunge",
          "Pema",
          "Mema mai",
          "Moi"
        ],
        "explain": "\"Moi\" = Sun, midday.",
        "explainFr": "« Moi » = Soleil, midi."
      },
      {
        "id": "ln-s1b6-q13",
        "type": "multiple-choice",
        "question": "7 pm: Koko Ndombe walks past.",
        "questionFr": "19 h : Koko Ndombe passe.",
        "correctAnswer": "Mpokwa malamu",
        "options": [
          "Ntongo malamu",
          "Moi malamu",
          "Mpokwa malamu",
          "Butu malamu"
        ]
      },
      {
        "id": "ln-s1b6-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Lelo",
        "options": [
          "Lelo",
          "Lobi",
          "Butu",
          "Mpokwa"
        ]
      },
      {
        "id": "ln-s1b6-q15",
        "type": "type-answer",
        "question": "Type \"Tomorrow, yesterday\" in Lingala",
        "questionFr": "Écris « Demain, hier » en lingala",
        "correctAnswer": "Lobi",
        "explain": "\"Lobi\" = tomorrow AND yesterday: the verb tells you which.",
        "explainFr": "« Lobi » = demain ET hier : le verbe dit lequel."
      },
      {
        "id": "ln-s1b6-q16",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Ezali molili. Pelisa mwinda."
        }
      },
      {
        "id": "ln-s1b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"No, not\" in Lingala?",
        "questionFr": "Comment dit-on « Non, ne pas » en lingala ?",
        "correctAnswer": "Te",
        "options": [
          "Nalamuki malamu",
          "Olamuki malamu?",
          "Te",
          "Ntongo"
        ],
        "explain": "\"Te\" = No, not.",
        "explainFr": "« Te » = Non, ne pas."
      },
      {
        "id": "ln-s1b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Lingala?",
        "questionFr": "Comment dit-on « Bon après-midi » en lingala ?",
        "correctAnswer": "Moi malamu",
        "options": [
          "Moi",
          "Mema mai",
          "Pema",
          "Moi malamu"
        ],
        "explain": "\"Moi\" = the sun: good afternoon, from midday.",
        "explainFr": "« Moi » = le soleil : bon après-midi, à partir de midi."
      },
      {
        "id": "ln-s1b6-q19",
        "type": "multiple-choice",
        "question": "Night. Esengo says \"Butu malamu!\" What do you answer?",
        "questionFr": "La nuit. Esengo dit « Butu malamu ! » Que réponds-tu ?",
        "correctAnswer": "Yo pe",
        "options": [
          "Yo pe",
          "Ntongo malamu",
          "Moi malamu",
          "Limbisa ngai"
        ],
        "talk": {
          "who": "ada",
          "line": "Butu malamu!",
          "wave": true
        }
      },
      {
        "id": "ln-s1b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Telema\" mean?",
        "questionFr": "Que veut dire « Telema » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Let's go",
          "Stand up",
          "We will see each other",
          "Basket"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Allons-y",
          "Lève-toi",
          "Nous nous verrons",
          "Panier"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      }
    ]
  },
  {
    "id": "ln-s1b-7",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The greetings test",
    "titleFr": "L'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1b7-q1",
        "type": "multiple-choice",
        "question": "The greetings test. Koko Ndombe says \"Ntongo malamu!\" What is the best answer?",
        "questionFr": "L'épreuve des salutations. Koko Ndombe dit « Ntongo malamu ! » Quelle est la meilleure réponse ?",
        "correctAnswer": "Ntongo malamu, Koko",
        "options": [
          "Ntongo malamu, Koko",
          "Ntongo malamu, ndeko",
          "Butu malamu",
          "Te"
        ],
        "explain": "He is an elder, so add \"Koko\" (grandparent). \"Ndeko\" (friend, sibling) is for someone your age.",
        "explainFr": "C'est un ancien, alors ajoute « Koko » (grand-parent). « Ndeko » (ami, frère) est pour quelqu'un de ton âge.",
        "talk": {
          "who": "elder",
          "line": "Ntongo malamu!",
          "wave": true,
          "reply": "Malamu!"
        }
      },
      {
        "id": "ln-s1b7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Lingala?",
        "questionFr": "Comment dit-on « Il fait sombre » en lingala ?",
        "correctAnswer": "Ezali molili",
        "options": [
          "Mpokwa malamu",
          "Nalembi",
          "Yo pe",
          "Ezali molili"
        ],
        "explain": "\"Ezali molili\" = It is dark.",
        "explainFr": "« Ezali molili » = Il fait sombre."
      },
      {
        "id": "ln-s1b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Lingala?",
        "questionFr": "Comment dit-on « Très bien » en lingala ?",
        "correctAnswer": "Malamu mingi",
        "options": [
          "Olamuki malamu?",
          "Iyo",
          "Malamu mingi",
          "Nalamuki malamu"
        ],
        "explain": "\"Mingi\" = a lot, very.",
        "explainFr": "« Mingi » = beaucoup, très."
      },
      {
        "id": "ln-s1b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Tokomonana\" mean?",
        "questionFr": "Que veut dire « Tokomonana » ?",
        "correctAnswer": "We will see each other",
        "options": [
          "We will see each other",
          "Basket",
          "Tomorrow, yesterday",
          "Let's go"
        ],
        "correctAnswerFr": "Nous nous verrons",
        "optionsFr": [
          "Nous nous verrons",
          "Panier",
          "Demain, hier",
          "Allons-y"
        ],
        "explain": "\"To-ko-monana\" = we-will-see each other.",
        "explainFr": "« To-ko-monana » = nous-allons-nous voir."
      },
      {
        "id": "ln-s1b7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Lingala?",
        "questionFr": "Comment dit-on « Le matin » en lingala ?",
        "correctAnswer": "Ntongo",
        "options": [
          "Ntongo",
          "Olamuki malamu?",
          "Malamu mingi",
          "Te"
        ],
        "explain": "\"Ntongo\" = Morning.",
        "explainFr": "« Ntongo » = Le matin."
      },
      {
        "id": "ln-s1b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Lingala?",
        "questionFr": "Comment dit-on « Allons-y » en lingala ?",
        "correctAnswer": "Tokende",
        "options": [
          "Kitunga",
          "Tokomonana",
          "Tokende",
          "Lobi"
        ],
        "explain": "\"Tokende\" = Let's go.",
        "explainFr": "« Tokende » = Allons-y."
      },
      {
        "id": "ln-s1b7-m6",
        "type": "multiple-choice",
        "question": "What does \"Butu malamu\" mean?",
        "questionFr": "Que veut dire « Butu malamu » ?",
        "correctAnswer": "Good night",
        "options": [
          "Good night",
          "Good evening",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonne nuit",
          "Bonsoir",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Butu malamu\" = Good night.",
        "explainFr": "« Butu malamu » = Bonne nuit."
      },
      {
        "id": "ln-s1b7-m7",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Mwana na ngai, palado, mema mai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Mwana na ngai, palado, mema mai. »",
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
          "line": "Mwana na ngai, palado, mema mai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1b7-m8",
        "type": "multiple-choice",
        "question": "What does \"Butu\" mean?",
        "questionFr": "Que veut dire « Butu » ?",
        "correctAnswer": "Night",
        "options": [
          "Good evening",
          "Night",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "Bonsoir",
          "La nuit",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Butu\" = Night.",
        "explainFr": "« Butu » = La nuit."
      },
      {
        "id": "ln-s1b7-m9",
        "type": "multiple-choice",
        "question": "What does \"Iyo\" mean?",
        "questionFr": "Que veut dire « Iyo » ?",
        "correctAnswer": "Yes",
        "options": [
          "Did you wake up well?",
          "Very good",
          "Yes",
          "Morning"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Tu t'es bien réveillé ?",
          "Très bien",
          "Oui",
          "Le matin"
        ],
        "explain": "\"Iyo\" = Yes.",
        "explainFr": "« Iyo » = Oui."
      },
      {
        "id": "ln-s1b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Yaka awa\" mean?",
        "questionFr": "Que veut dire « Yaka awa » ?",
        "correctAnswer": "Come here",
        "options": [
          "Come here",
          "It is hot",
          "Sun, midday",
          "Bring water"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Viens ici",
          "Il fait chaud",
          "Soleil, midi",
          "Apporte de l'eau"
        ],
        "explain": "\"Yaka\" = come, \"awa\" = here.",
        "explainFr": "« Yaka » = viens, « awa » = ici."
      },
      {
        "id": "ln-s1b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Lingala?",
        "questionFr": "Comment dit-on « Panier » en lingala ?",
        "correctAnswer": "Kitunga",
        "options": [
          "Tokende",
          "Kitunga",
          "Telema",
          "Lelo"
        ],
        "explain": "\"Kitunga\" = Basket.",
        "explainFr": "« Kitunga » = Panier."
      },
      {
        "id": "ln-s1b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Sun, midday\" in Lingala?",
        "questionFr": "Comment dit-on « Soleil, midi » en lingala ?",
        "correctAnswer": "Moi",
        "options": [
          "Ezali molunge",
          "Pema",
          "Mema mai",
          "Moi"
        ],
        "explain": "\"Moi\" = Sun, midday.",
        "explainFr": "« Moi » = Soleil, midi."
      },
      {
        "id": "ln-s1b7-m13",
        "type": "type-answer",
        "question": "Type \"Good afternoon\" in Lingala",
        "questionFr": "Écris « Bon après-midi » en lingala",
        "correctAnswer": "Moi malamu",
        "explain": "\"Moi\" = the sun: good afternoon, from midday.",
        "explainFr": "« Moi » = le soleil : bon après-midi, à partir de midi."
      },
      {
        "id": "ln-s1b7-m14",
        "type": "type-answer",
        "question": "Type \"Did you wake up well?\" in Lingala",
        "questionFr": "Écris « Tu t'es bien réveillé ? » en lingala",
        "correctAnswer": "Olamuki malamu",
        "explain": "\"O-lamuki\" = you woke up: a morning greeting.",
        "explainFr": "« O-lamuki » = tu t'es réveillé : une salutation du matin."
      },
      {
        "id": "ln-s1b7-m15",
        "type": "multiple-choice",
        "question": "What does \"Pema\" mean?",
        "questionFr": "Que veut dire « Pema » ?",
        "correctAnswer": "Rest",
        "options": [
          "Sun, midday",
          "It is hot",
          "Rest",
          "Good afternoon"
        ],
        "correctAnswerFr": "Repose-toi",
        "optionsFr": [
          "Soleil, midi",
          "Il fait chaud",
          "Repose-toi",
          "Bon après-midi"
        ],
        "explain": "\"Pema\" = Rest.",
        "explainFr": "« Pema » = Repose-toi."
      },
      {
        "id": "ln-s1b7-m16",
        "type": "multiple-choice",
        "question": "What does \"Telema\" mean?",
        "questionFr": "Que veut dire « Telema » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Let's go",
          "Stand up",
          "We will see each other",
          "Basket"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Allons-y",
          "Lève-toi",
          "Nous nous verrons",
          "Panier"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      },
      {
        "id": "ln-s1b7-m17",
        "type": "multiple-choice",
        "question": "6 pm. You meet Esengo at the tap. What do you say?",
        "questionFr": "18 h. Tu croises Esengo au robinet. Que dis-tu ?",
        "correctAnswer": "Mpokwa malamu",
        "options": [
          "Ntongo malamu",
          "Moi malamu",
          "Mpokwa malamu",
          "Butu malamu"
        ],
        "explain": "Evening: Mpokwa malamu. Going to bed: Butu malamu.",
        "explainFr": "Le soir : Mpokwa malamu. Au coucher : Butu malamu."
      },
      {
        "id": "ln-s1b7-m18",
        "type": "multiple-choice",
        "question": "Esengo asks you to do something. Tap it in her room.",
        "questionFr": "Esengo te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Ezali molili. Pelisa mwinda."
        }
      },
      {
        "id": "ln-s1b7-q20",
        "type": "multiple-choice",
        "question": "The elder nods: \"Oyebi kopesa mbote!\" What does he say?",
        "questionFr": "L'ancien hoche la tête : « Oyebi kopesa mbote ! » Que dit-il ?",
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
        "explain": "\"Oyebi\" = you know, \"kopesa mbote\" = to give greetings, to greet.",
        "explainFr": "« Oyebi » = tu sais, « kopesa mbote » = donner le bonjour, saluer.",
        "talk": {
          "who": "elder",
          "line": "Oyebi kopesa mbote!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ln-s1c-1",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Sango nini? Everyday and polite",
    "titleFr": "Sango nini ? Familier et poli",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1c1-q1",
        "type": "multiple-choice",
        "question": "Kiese, your friend, calls out to you. What is he asking?",
        "questionFr": "Kiese, ton ami, te lance un mot. Que demande-t-il ?",
        "correctAnswer": "What's new?",
        "options": [
          "What's new?",
          "Where are you?",
          "Are you hungry?",
          "Who is that?"
        ],
        "correctAnswerFr": "Quoi de neuf ?",
        "optionsFr": [
          "Quoi de neuf ?",
          "Où es-tu ?",
          "Tu as faim ?",
          "C'est qui ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Mbote ndeko! Sango nini?",
          "wave": true,
          "reply": "Sango malamu!"
        }
      },
      {
        "id": "ln-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Sango nini?\" mean?",
        "questionFr": "Que veut dire « Sango nini? » ?",
        "correctAnswer": "What's new?",
        "options": [
          "What's new?",
          "Friend, brother, sister",
          "Hello, sir",
          "My child"
        ],
        "correctAnswerFr": "Quoi de neuf ?",
        "optionsFr": [
          "Quoi de neuf ?",
          "Ami, frère, sœur",
          "Bonjour, monsieur",
          "Mon enfant"
        ],
        "explain": "\"Sango\" = news: \"Sango nini?\" = what news? A friendly greeting.",
        "explainFr": "« Sango » = nouvelles : « Sango nini ? » = quelles nouvelles ? Un salut amical."
      },
      {
        "id": "ln-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Sango malamu\" mean?",
        "questionFr": "Que veut dire « Sango malamu » ?",
        "correctAnswer": "Good news, all is well",
        "options": [
          "Good news, all is well",
          "Long time no see",
          "My child",
          "Hello, sir"
        ],
        "correctAnswerFr": "Bonnes nouvelles, tout va bien",
        "optionsFr": [
          "Bonnes nouvelles, tout va bien",
          "Ça fait longtemps",
          "Mon enfant",
          "Bonjour, monsieur"
        ],
        "explain": "\"Sango malamu\" = Good news, all is well.",
        "explainFr": "« Sango malamu » = Bonnes nouvelles, tout va bien."
      },
      {
        "id": "ln-s1c1-q4",
        "type": "multiple-choice",
        "question": "How do you greet an older man politely?",
        "questionFr": "Comment salues-tu poliment un homme plus âgé ?",
        "correctAnswer": "Mbote, Tata",
        "options": [
          "Mbote, Tata",
          "Sango nini?",
          "Mbote, ndeko",
          "Yo pe"
        ],
        "explain": "\"Sango nini?\" is friendly, for friends. For an older person: \"Mbote, Tata\" or \"Mbote, Mama\".",
        "explainFr": "« Sango nini ? » est amical, pour les amis. Pour une personne plus âgée : « Mbote, Tata » ou « Mbote, Mama »."
      },
      {
        "id": "ln-s1c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ntango molai\" mean?",
        "questionFr": "Que veut dire « Ntango molai » ?",
        "correctAnswer": "Long time no see",
        "options": [
          "Long time no see",
          "Good news, all is well",
          "Friend, brother, sister",
          "What's new?"
        ],
        "correctAnswerFr": "Ça fait longtemps",
        "optionsFr": [
          "Ça fait longtemps",
          "Bonnes nouvelles, tout va bien",
          "Ami, frère, sœur",
          "Quoi de neuf ?"
        ],
        "explain": "\"Ntango\" = time, \"molai\" = long.",
        "explainFr": "« Ntango » = temps, « molai » = long."
      },
      {
        "id": "ln-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Mbote, Tata\" mean?",
        "questionFr": "Que veut dire « Mbote, Tata » ?",
        "correctAnswer": "Hello, sir",
        "options": [
          "What's new?",
          "Hello, sir",
          "Good news, all is well",
          "Friend, brother, sister"
        ],
        "correctAnswerFr": "Bonjour, monsieur",
        "optionsFr": [
          "Quoi de neuf ?",
          "Bonjour, monsieur",
          "Bonnes nouvelles, tout va bien",
          "Ami, frère, sœur"
        ],
        "explain": "\"Tata\" = father; also how you greet any older man.",
        "explainFr": "« Tata » = père ; aussi pour saluer tout homme plus âgé."
      },
      {
        "id": "ln-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndeko\" mean?",
        "questionFr": "Que veut dire « Ndeko » ?",
        "correctAnswer": "Friend, brother, sister",
        "options": [
          "What's new?",
          "Good news, all is well",
          "My child",
          "Friend, brother, sister"
        ],
        "correctAnswerFr": "Ami, frère, sœur",
        "optionsFr": [
          "Quoi de neuf ?",
          "Bonnes nouvelles, tout va bien",
          "Mon enfant",
          "Ami, frère, sœur"
        ],
        "explain": "\"Ndeko\" = Friend, brother, sister.",
        "explainFr": "« Ndeko » = Ami, frère, sœur."
      },
      {
        "id": "ln-s1c1-q8",
        "type": "multiple-choice",
        "question": "You have not seen Esengo for weeks. What does she say?",
        "questionFr": "Tu n'as pas vu Esengo depuis des semaines. Que dit-elle ?",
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
          "line": "Mbote! Ntango molai!",
          "wave": true,
          "reply": "Ntango molai!"
        }
      },
      {
        "id": "ln-s1c1-q9",
        "type": "multiple-choice",
        "question": "What does \"Mwana na ngai\" mean?",
        "questionFr": "Que veut dire « Mwana na ngai » ?",
        "correctAnswer": "My child",
        "options": [
          "Long time no see",
          "Hello, sir",
          "My child",
          "Friend, brother, sister"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Ça fait longtemps",
          "Bonjour, monsieur",
          "Mon enfant",
          "Ami, frère, sœur"
        ],
        "explain": "\"Mwana na ngai\" = My child.",
        "explainFr": "« Mwana na ngai » = Mon enfant."
      },
      {
        "id": "ln-s1c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Hello, sir\" in Lingala?",
        "questionFr": "Comment dit-on « Bonjour, monsieur » en lingala ?",
        "correctAnswer": "Mbote, Tata",
        "options": [
          "Sango malamu",
          "Mbote, Tata",
          "Sango nini?",
          "Mwana na ngai"
        ],
        "explain": "\"Tata\" = father; also how you greet any older man.",
        "explainFr": "« Tata » = père ; aussi pour saluer tout homme plus âgé."
      },
      {
        "id": "ln-s1c1-q11",
        "type": "type-answer",
        "question": "Type \"Good news, all is well\" in Lingala",
        "questionFr": "Écris « Bonnes nouvelles, tout va bien » en lingala",
        "correctAnswer": "Sango malamu",
        "explain": "\"Sango malamu\" = Good news, all is well.",
        "explainFr": "« Sango malamu » = Bonnes nouvelles, tout va bien."
      },
      {
        "id": "ln-s1c1-q12",
        "type": "type-answer",
        "question": "Kiese asks \"Sango nini?\" Answer: good news.",
        "questionFr": "Kiese demande « Sango nini ? » Réponds : bonnes nouvelles.",
        "correctAnswer": "Sango malamu"
      },
      {
        "id": "ln-s1c1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Friend, brother, sister\" in Lingala?",
        "questionFr": "Comment dit-on « Ami, frère, sœur » en lingala ?",
        "correctAnswer": "Ndeko",
        "options": [
          "Sango malamu",
          "Mwana na ngai",
          "Ntango molai",
          "Ndeko"
        ],
        "explain": "\"Ndeko\" = Friend, brother, sister.",
        "explainFr": "« Ndeko » = Ami, frère, sœur."
      },
      {
        "id": "ln-s1c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"What's new?\" in Lingala?",
        "questionFr": "Comment dit-on « Quoi de neuf ? » en lingala ?",
        "correctAnswer": "Sango nini?",
        "options": [
          "Sango nini?",
          "Sango malamu",
          "Ntango molai",
          "Mbote, Tata"
        ],
        "explain": "\"Sango\" = news: \"Sango nini?\" = what news? A friendly greeting.",
        "explainFr": "« Sango » = nouvelles : « Sango nini ? » = quelles nouvelles ? Un salut amical."
      },
      {
        "id": "ln-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Lingala?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en lingala ?",
        "correctAnswer": "Ntango molai",
        "options": [
          "Ntango molai",
          "Ndeko",
          "Mbote, Tata",
          "Mwana na ngai"
        ],
        "explain": "\"Ntango\" = time, \"molai\" = long.",
        "explainFr": "« Ntango » = temps, « molai » = long."
      },
      {
        "id": "ln-s1c1-q16",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Mbote, mwana na ngai. Fanda.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Mbote, mwana na ngai. Fanda. »",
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
        "explain": "\"Mwana na ngai\" = my child: elders call young people this. \"Fanda\" = sit down.",
        "explainFr": "« Mwana na ngai » = mon enfant : les anciens appellent ainsi les jeunes. « Fanda » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Mbote, mwana na ngai. Fanda.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1c1-q17",
        "type": "type-answer",
        "question": "Type \"What's new?\" in Lingala",
        "questionFr": "Écris « Quoi de neuf ? » en lingala",
        "correctAnswer": "Sango nini",
        "explain": "\"Sango\" = news: \"Sango nini?\" = what news? A friendly greeting.",
        "explainFr": "« Sango » = nouvelles : « Sango nini ? » = quelles nouvelles ? Un salut amical."
      },
      {
        "id": "ln-s1c1-q18",
        "type": "type-answer",
        "question": "Type \"Long time no see\" in Lingala",
        "questionFr": "Écris « Ça fait longtemps » en lingala",
        "correctAnswer": "Ntango molai",
        "explain": "\"Ntango\" = time, \"molai\" = long.",
        "explainFr": "« Ntango » = temps, « molai » = long."
      },
      {
        "id": "ln-s1c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Lingala?",
        "questionFr": "Comment dit-on « Mon enfant » en lingala ?",
        "correctAnswer": "Mwana na ngai",
        "options": [
          "Mbote, Tata",
          "Sango nini?",
          "Mwana na ngai",
          "Ntango molai"
        ],
        "explain": "\"Mwana na ngai\" = My child.",
        "explainFr": "« Mwana na ngai » = Mon enfant."
      },
      {
        "id": "ln-s1c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Good news, all is well\" in Lingala?",
        "questionFr": "Comment dit-on « Bonnes nouvelles, tout va bien » en lingala ?",
        "correctAnswer": "Sango malamu",
        "options": [
          "Ndeko",
          "Sango malamu",
          "Mbote, Tata",
          "Mwana na ngai"
        ],
        "explain": "\"Sango malamu\" = Good news, all is well.",
        "explainFr": "« Sango malamu » = Bonnes nouvelles, tout va bien."
      }
    ]
  },
  {
    "id": "ln-s1c-2",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Tata, Mama, Koko: greeting elders",
    "titleFr": "Tata, Mama, Koko : saluer les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1c2-q1",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"Mbote!\" What do you answer?",
        "questionFr": "Une femme plus âgée te salue : « Mbote ! » Que réponds-tu ?",
        "correctAnswer": "Mbote, Mama",
        "options": [
          "Mbote, Mama",
          "Mbote, leki",
          "Mbote, Tata",
          "Matondi"
        ],
        "explain": "Add who greeted you: an older woman = \"Mama\".",
        "explainFr": "Ajoute qui t'a salué : une femme plus âgée = « Mama »."
      },
      {
        "id": "ln-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Tata\" mean?",
        "questionFr": "Que veut dire « Tata » ?",
        "correctAnswer": "Father, sir",
        "options": [
          "Younger brother, younger sister",
          "Older brother, older sister",
          "Mother, madam",
          "Father, sir"
        ],
        "correctAnswerFr": "Père, monsieur",
        "optionsFr": [
          "Petit frère, petite sœur",
          "Grand frère, grande sœur",
          "Mère, madame",
          "Père, monsieur"
        ],
        "explain": "\"Tata\" = Father, sir.",
        "explainFr": "« Tata » = Père, monsieur."
      },
      {
        "id": "ln-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Mama\" mean?",
        "questionFr": "Que veut dire « Mama » ?",
        "correctAnswer": "Mother, madam",
        "options": [
          "Younger brother, younger sister",
          "Father, sir",
          "Mother, madam",
          "Grandparent"
        ],
        "correctAnswerFr": "Mère, madame",
        "optionsFr": [
          "Petit frère, petite sœur",
          "Père, monsieur",
          "Mère, madame",
          "Grand-parent"
        ],
        "explain": "\"Mama\" = mother; also how you greet any older woman.",
        "explainFr": "« Mama » = mère ; aussi pour saluer toute femme plus âgée."
      },
      {
        "id": "ln-s1c2-q4",
        "type": "multiple-choice",
        "question": "Kiese's father greets you: \"Moi malamu!\" What do you answer?",
        "questionFr": "Le père de Kiese te salue : « Moi malamu ! » Que réponds-tu ?",
        "correctAnswer": "Moi malamu, Tata",
        "options": [
          "Moi malamu, Tata",
          "Moi malamu, Mama",
          "Moi malamu, leki",
          "Butu malamu"
        ]
      },
      {
        "id": "ln-s1c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Koko\" mean?",
        "questionFr": "Que veut dire « Koko » ?",
        "correctAnswer": "Grandparent",
        "options": [
          "Grandparent",
          "Older brother, older sister",
          "Mother, madam",
          "Both hands"
        ],
        "correctAnswerFr": "Grand-parent",
        "optionsFr": [
          "Grand-parent",
          "Grand frère, grande sœur",
          "Mère, madame",
          "Les deux mains"
        ],
        "explain": "\"Koko\" = grandparent, and the respect word for a very old person.",
        "explainFr": "« Koko » = grand-parent, et le mot de respect pour une personne très âgée."
      },
      {
        "id": "ln-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Yaya\" mean?",
        "questionFr": "Que veut dire « Yaya » ?",
        "correctAnswer": "Older brother, older sister",
        "options": [
          "Younger brother, younger sister",
          "Both hands",
          "Mother, madam",
          "Older brother, older sister"
        ],
        "correctAnswerFr": "Grand frère, grande sœur",
        "optionsFr": [
          "Petit frère, petite sœur",
          "Les deux mains",
          "Mère, madame",
          "Grand frère, grande sœur"
        ],
        "explain": "\"Yaya\" = Older brother, older sister.",
        "explainFr": "« Yaya » = Grand frère, grande sœur."
      },
      {
        "id": "ln-s1c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Leki\" mean?",
        "questionFr": "Que veut dire « Leki » ?",
        "correctAnswer": "Younger brother, younger sister",
        "options": [
          "Mother, madam",
          "Younger brother, younger sister",
          "Both hands",
          "Father, sir"
        ],
        "correctAnswerFr": "Petit frère, petite sœur",
        "optionsFr": [
          "Mère, madame",
          "Petit frère, petite sœur",
          "Les deux mains",
          "Père, monsieur"
        ],
        "explain": "\"Leki\" = Younger brother, younger sister.",
        "explainFr": "« Leki » = Petit frère, petite sœur."
      },
      {
        "id": "ln-s1c2-q8",
        "type": "multiple-choice",
        "question": "Koko Ndombe greets you. What do you answer?",
        "questionFr": "Koko Ndombe te salue. Que réponds-tu ?",
        "correctAnswer": "Mbote, Koko",
        "options": [
          "Mbote, Koko",
          "Mbote, leki",
          "Yo pe",
          "Limbisa ngai"
        ],
        "talk": {
          "who": "elder",
          "line": "Mpokwa malamu, mwana na ngai!",
          "wave": true,
          "reply": "Malamu!"
        }
      },
      {
        "id": "ln-s1c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Maboko mibale\" mean?",
        "questionFr": "Que veut dire « Maboko mibale » ?",
        "correctAnswer": "Both hands",
        "options": [
          "Mother, madam",
          "Both hands",
          "Older brother, older sister",
          "Grandparent"
        ],
        "correctAnswerFr": "Les deux mains",
        "optionsFr": [
          "Mère, madame",
          "Les deux mains",
          "Grand frère, grande sœur",
          "Grand-parent"
        ],
        "explain": "\"Maboko\" = hands, \"mibale\" = two.",
        "explainFr": "« Maboko » = mains, « mibale » = deux."
      },
      {
        "id": "ln-s1c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Older brother, older sister\" in Lingala?",
        "questionFr": "Comment dit-on « Grand frère, grande sœur » en lingala ?",
        "correctAnswer": "Yaya",
        "options": [
          "Maboko mibale",
          "Leki",
          "Yaya",
          "Mama"
        ],
        "explain": "\"Yaya\" = Older brother, older sister.",
        "explainFr": "« Yaya » = Grand frère, grande sœur."
      },
      {
        "id": "ln-s1c2-q11",
        "type": "type-answer",
        "question": "Type \"Father, sir\" in Lingala",
        "questionFr": "Écris « Père, monsieur » en lingala",
        "correctAnswer": "Tata",
        "explain": "\"Tata\" = Father, sir.",
        "explainFr": "« Tata » = Père, monsieur."
      },
      {
        "id": "ln-s1c2-q12",
        "type": "multiple-choice",
        "question": "You are sitting and Koko walks in. What do you do?",
        "questionFr": "Tu es assis et Koko entre. Que fais-tu ?",
        "correctAnswer": "Stand up and greet him",
        "options": [
          "Stand up and greet him",
          "Stay seated, say nothing",
          "Leave the room",
          "Call him by his first name"
        ],
        "correctAnswerFr": "Te lever et le saluer",
        "optionsFr": [
          "Te lever et le saluer",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Lui dire son prénom"
        ],
        "explain": "Young people stand up when an elder comes in, then greet: \"Mbote, Koko\".",
        "explainFr": "Les jeunes se lèvent quand un ancien entre, puis saluent : « Mbote, Koko »."
      },
      {
        "id": "ln-s1c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Mother, madam\" in Lingala?",
        "questionFr": "Comment dit-on « Mère, madame » en lingala ?",
        "correctAnswer": "Mama",
        "options": [
          "Mama",
          "Yaya",
          "Koko",
          "Maboko mibale"
        ],
        "explain": "\"Mama\" = mother; also how you greet any older woman.",
        "explainFr": "« Mama » = mère ; aussi pour saluer toute femme plus âgée."
      },
      {
        "id": "ln-s1c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Both hands\" in Lingala?",
        "questionFr": "Comment dit-on « Les deux mains » en lingala ?",
        "correctAnswer": "Maboko mibale",
        "options": [
          "Yaya",
          "Tata",
          "Leki",
          "Maboko mibale"
        ],
        "explain": "\"Maboko\" = hands, \"mibale\" = two.",
        "explainFr": "« Maboko » = mains, « mibale » = deux."
      },
      {
        "id": "ln-s1c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Grandparent\" in Lingala?",
        "questionFr": "Comment dit-on « Grand-parent » en lingala ?",
        "correctAnswer": "Koko",
        "options": [
          "Maboko mibale",
          "Mama",
          "Koko",
          "Tata"
        ],
        "explain": "\"Koko\" = grandparent, and the respect word for a very old person.",
        "explainFr": "« Koko » = grand-parent, et le mot de respect pour une personne très âgée."
      },
      {
        "id": "ln-s1c2-q16",
        "type": "multiple-choice",
        "question": "You hand Koko a cup. How do you give it?",
        "questionFr": "Tu tends une tasse à Koko. Comment la donnes-tu ?",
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
        "explain": "\"Maboko mibale\" = both hands: give and take with both hands (or the right) to show respect.",
        "explainFr": "« Maboko mibale » = les deux mains : donne et prends avec les deux mains (ou la droite) par respect."
      },
      {
        "id": "ln-s1c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Lingala?",
        "questionFr": "Comment dit-on « Père, monsieur » en lingala ?",
        "correctAnswer": "Tata",
        "options": [
          "Tata",
          "Leki",
          "Mama",
          "Yaya"
        ],
        "explain": "\"Tata\" = Father, sir.",
        "explainFr": "« Tata » = Père, monsieur."
      },
      {
        "id": "ln-s1c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Younger brother, younger sister\" in Lingala?",
        "questionFr": "Comment dit-on « Petit frère, petite sœur » en lingala ?",
        "correctAnswer": "Leki",
        "options": [
          "Koko",
          "Tata",
          "Leki",
          "Mama"
        ],
        "explain": "\"Leki\" = Younger brother, younger sister.",
        "explainFr": "« Leki » = Petit frère, petite sœur."
      },
      {
        "id": "ln-s1c2-q19",
        "type": "type-answer",
        "question": "Type \"Grandparent\" in Lingala",
        "questionFr": "Écris « Grand-parent » en lingala",
        "correctAnswer": "Koko",
        "explain": "\"Koko\" = grandparent, and the respect word for a very old person.",
        "explainFr": "« Koko » = grand-parent, et le mot de respect pour une personne très âgée."
      },
      {
        "id": "ln-s1c2-q20",
        "type": "type-answer",
        "question": "Type \"Mother, madam\" in Lingala",
        "questionFr": "Écris « Mère, madame » en lingala",
        "correctAnswer": "Mama",
        "explain": "\"Mama\" = mother; also how you greet any older woman.",
        "explainFr": "« Mama » = mère ; aussi pour saluer toute femme plus âgée."
      }
    ]
  },
  {
    "id": "ln-s1c-3",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Mbote na bino: a group, hello and goodbye",
    "titleFr": "Mbote na bino : un groupe, bonjour et au revoir",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1c3-q1",
        "type": "multiple-choice",
        "question": "Koko asks the group \"Bozali malamu?\" What do you all answer?",
        "questionFr": "Koko demande au groupe « Bozali malamu ? » Que répondez-vous tous ?",
        "correctAnswer": "Tozali malamu",
        "options": [
          "Tozali malamu",
          "Nazali malamu",
          "Butu malamu",
          "Yo pe"
        ],
        "talk": {
          "who": "elder",
          "line": "Mbote na bino! Bozali malamu?",
          "wave": true,
          "reply": "Malamu!"
        }
      },
      {
        "id": "ln-s1c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Mbote na bino\" mean?",
        "questionFr": "Que veut dire « Mbote na bino » ?",
        "correctAnswer": "Hello everyone",
        "options": [
          "Stay well, goodbye",
          "We are fine",
          "Go well, goodbye",
          "Hello everyone"
        ],
        "correctAnswerFr": "Bonjour à tous",
        "optionsFr": [
          "Reste bien, au revoir",
          "Nous allons bien",
          "Va bien, au revoir",
          "Bonjour à tous"
        ],
        "explain": "\"Bino\" = you all (and a polite you).",
        "explainFr": "« Bino » = vous (plusieurs, ou poli)."
      },
      {
        "id": "ln-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Bozali malamu?\" mean?",
        "questionFr": "Que veut dire « Bozali malamu? » ?",
        "correctAnswer": "Are you all well?",
        "options": [
          "I am off, I am going",
          "Hello everyone",
          "Stay well, goodbye",
          "Are you all well?"
        ],
        "correctAnswerFr": "Vous allez bien ?",
        "optionsFr": [
          "Je m'en vais",
          "Bonjour à tous",
          "Reste bien, au revoir",
          "Vous allez bien ?"
        ],
        "explain": "\"Bozali malamu?\" = Are you all well?",
        "explainFr": "« Bozali malamu? » = Vous allez bien ?"
      },
      {
        "id": "ln-s1c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Tozali malamu\" mean?",
        "questionFr": "Que veut dire « Tozali malamu » ?",
        "correctAnswer": "We are fine",
        "options": [
          "We are fine",
          "Stay well, goodbye",
          "I am off, I am going",
          "Hello everyone"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Nous allons bien",
          "Reste bien, au revoir",
          "Je m'en vais",
          "Bonjour à tous"
        ],
        "explain": "\"To-\" = we: tozali = we are.",
        "explainFr": "« To- » = nous : tozali = nous sommes."
      },
      {
        "id": "ln-s1c3-q5",
        "type": "type-answer",
        "question": "Greet a room of people.",
        "questionFr": "Salue une pièce pleine de monde.",
        "correctAnswer": "Mbote na bino"
      },
      {
        "id": "ln-s1c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Nakei\" mean?",
        "questionFr": "Que veut dire « Nakei » ?",
        "correctAnswer": "I am off, I am going",
        "options": [
          "Are you all well?",
          "Go well, goodbye",
          "I am off, I am going",
          "Welcome"
        ],
        "correctAnswerFr": "Je m'en vais",
        "optionsFr": [
          "Vous allez bien ?",
          "Va bien, au revoir",
          "Je m'en vais",
          "Bienvenue"
        ],
        "explain": "\"Nakei\" = I am off, I am going.",
        "explainFr": "« Nakei » = Je m'en vais."
      },
      {
        "id": "ln-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Kende malamu\" mean?",
        "questionFr": "Que veut dire « Kende malamu » ?",
        "correctAnswer": "Go well, goodbye",
        "options": [
          "Go well, goodbye",
          "Welcome",
          "Are you all well?",
          "Hello everyone"
        ],
        "correctAnswerFr": "Va bien, au revoir",
        "optionsFr": [
          "Va bien, au revoir",
          "Bienvenue",
          "Vous allez bien ?",
          "Bonjour à tous"
        ],
        "explain": "\"Kende malamu\" = go well: said to the one who leaves.",
        "explainFr": "« Kende malamu » = va bien : à celui qui part."
      },
      {
        "id": "ln-s1c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Tikala malamu\" mean?",
        "questionFr": "Que veut dire « Tikala malamu » ?",
        "correctAnswer": "Stay well, goodbye",
        "options": [
          "Go well, goodbye",
          "Stay well, goodbye",
          "Welcome",
          "We are fine"
        ],
        "correctAnswerFr": "Reste bien, au revoir",
        "optionsFr": [
          "Va bien, au revoir",
          "Reste bien, au revoir",
          "Bienvenue",
          "Nous allons bien"
        ],
        "explain": "\"Tikala malamu\" = stay well: said by the one who leaves.",
        "explainFr": "« Tikala malamu » = reste bien : dit par celui qui part."
      },
      {
        "id": "ln-s1c3-q9",
        "type": "multiple-choice",
        "question": "Esengo says \"Nakei.\" What is happening?",
        "questionFr": "Esengo dit « Nakei. » Que se passe-t-il ?",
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
          "line": "Nakei.",
          "wave": true,
          "reply": "Kende malamu!"
        }
      },
      {
        "id": "ln-s1c3-q10",
        "type": "multiple-choice",
        "question": "What does \"Oyei malamu\" mean?",
        "questionFr": "Que veut dire « Oyei malamu » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Go well, goodbye",
          "Hello everyone",
          "Welcome",
          "I am off, I am going"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Va bien, au revoir",
          "Bonjour à tous",
          "Bienvenue",
          "Je m'en vais"
        ],
        "explain": "\"Oyei malamu\" = you came well: welcome (to one person).",
        "explainFr": "« Oyei malamu » = tu es bien venu : bienvenue (à une personne)."
      },
      {
        "id": "ln-s1c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Hello everyone\" in Lingala?",
        "questionFr": "Comment dit-on « Bonjour à tous » en lingala ?",
        "correctAnswer": "Mbote na bino",
        "options": [
          "Tozali malamu",
          "Oyei malamu",
          "Kende malamu",
          "Mbote na bino"
        ],
        "explain": "\"Bino\" = you all (and a polite you).",
        "explainFr": "« Bino » = vous (plusieurs, ou poli)."
      },
      {
        "id": "ln-s1c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Lingala?",
        "questionFr": "Comment dit-on « Bienvenue » en lingala ?",
        "correctAnswer": "Oyei malamu",
        "options": [
          "Tozali malamu",
          "Bozali malamu?",
          "Mbote na bino",
          "Oyei malamu"
        ],
        "explain": "\"Oyei malamu\" = you came well: welcome (to one person).",
        "explainFr": "« Oyei malamu » = tu es bien venu : bienvenue (à une personne)."
      },
      {
        "id": "ln-s1c3-q13",
        "type": "multiple-choice",
        "question": "You are leaving Koko's house. What do you say to him?",
        "questionFr": "Tu quittes la maison de Koko. Que lui dis-tu ?",
        "correctAnswer": "Tikala malamu",
        "options": [
          "Tikala malamu",
          "Kende malamu",
          "Oyei malamu",
          "Ntongo malamu"
        ],
        "explain": "The one who leaves says \"Tikala malamu\" (stay well); the one who stays answers \"Kende malamu\" (go well).",
        "explainFr": "Celui qui part dit « Tikala malamu » (reste bien) ; celui qui reste répond « Kende malamu » (va bien)."
      },
      {
        "id": "ln-s1c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Lingala?",
        "questionFr": "Comment dit-on « Je m'en vais » en lingala ?",
        "correctAnswer": "Nakei",
        "options": [
          "Mbote na bino",
          "Tikala malamu",
          "Kende malamu",
          "Nakei"
        ],
        "explain": "\"Nakei\" = I am off, I am going.",
        "explainFr": "« Nakei » = Je m'en vais."
      },
      {
        "id": "ln-s1c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Stay well, goodbye\" in Lingala?",
        "questionFr": "Comment dit-on « Reste bien, au revoir » en lingala ?",
        "correctAnswer": "Tikala malamu",
        "options": [
          "Bozali malamu?",
          "Tikala malamu",
          "Oyei malamu",
          "Kende malamu"
        ],
        "explain": "\"Tikala malamu\" = stay well: said by the one who leaves.",
        "explainFr": "« Tikala malamu » = reste bien : dit par celui qui part."
      },
      {
        "id": "ln-s1c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Go well, goodbye\" in Lingala?",
        "questionFr": "Comment dit-on « Va bien, au revoir » en lingala ?",
        "correctAnswer": "Kende malamu",
        "options": [
          "Kende malamu",
          "Oyei malamu",
          "Bozali malamu?",
          "Tozali malamu"
        ],
        "explain": "\"Kende malamu\" = go well: said to the one who leaves.",
        "explainFr": "« Kende malamu » = va bien : à celui qui part."
      },
      {
        "id": "ln-s1c3-q17",
        "type": "multiple-choice",
        "question": "Kiese is back from Matadi. What do you say?",
        "questionFr": "Kiese revient de Matadi. Que dis-tu ?",
        "correctAnswer": "Oyei malamu",
        "options": [
          "Oyei malamu",
          "Kende malamu",
          "Butu malamu",
          "Limbisa ngai"
        ],
        "explain": "\"Oyei malamu\" = welcome. \"Nazongi\" = I am back.",
        "explainFr": "« Oyei malamu » = bienvenue. « Nazongi » = je suis revenu.",
        "talk": {
          "who": "ugo",
          "line": "Nazongi!",
          "wave": true,
          "reply": "Oyei malamu!"
        }
      },
      {
        "id": "ln-s1c3-q18",
        "type": "type-answer",
        "question": "Type \"Hello everyone\" in Lingala",
        "questionFr": "Écris « Bonjour à tous » en lingala",
        "correctAnswer": "Mbote na bino",
        "explain": "\"Bino\" = you all (and a polite you).",
        "explainFr": "« Bino » = vous (plusieurs, ou poli)."
      },
      {
        "id": "ln-s1c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Are you all well?\" in Lingala?",
        "questionFr": "Comment dit-on « Vous allez bien ? » en lingala ?",
        "correctAnswer": "Bozali malamu?",
        "options": [
          "Kende malamu",
          "Bozali malamu?",
          "Tikala malamu",
          "Nakei"
        ],
        "explain": "\"Bozali malamu?\" = Are you all well?",
        "explainFr": "« Bozali malamu? » = Vous allez bien ?"
      },
      {
        "id": "ln-s1c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"We are fine\" in Lingala?",
        "questionFr": "Comment dit-on « Nous allons bien » en lingala ?",
        "correctAnswer": "Tozali malamu",
        "options": [
          "Bozali malamu?",
          "Tikala malamu",
          "Nakei",
          "Tozali malamu"
        ],
        "explain": "\"To-\" = we: tozali = we are.",
        "explainFr": "« To- » = nous : tozali = nous sommes."
      }
    ]
  },
  {
    "id": "ln-s1c-4",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Libota na yo? Asking after the family",
    "titleFr": "Libota na yo ? Demander des nouvelles de la famille",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1c4-q1",
        "type": "multiple-choice",
        "question": "Koko asks you something. What does he want to know?",
        "questionFr": "Koko te demande quelque chose. Que veut-il savoir ?",
        "correctAnswer": "If your family is well",
        "options": [
          "If your family is well",
          "Your name",
          "Where the market is",
          "If you are hungry"
        ],
        "correctAnswerFr": "Si ta famille va bien",
        "optionsFr": [
          "Si ta famille va bien",
          "Ton nom",
          "Où est le marché",
          "Si tu as faim"
        ],
        "talk": {
          "who": "elder",
          "line": "Libota na yo ezali malamu?",
          "reply": "Iyo, ezali malamu!"
        }
      },
      {
        "id": "ln-s1c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Libota\" mean?",
        "questionFr": "Que veut dire « Libota » ?",
        "correctAnswer": "Family",
        "options": [
          "Greet your mother for me",
          "So sorry (for your pain)",
          "Your mother",
          "Family"
        ],
        "correctAnswerFr": "Famille",
        "optionsFr": [
          "Salue ta mère de ma part",
          "Désolé (pour ta peine)",
          "Ta mère",
          "Famille"
        ],
        "explain": "\"Libota\" = Family.",
        "explainFr": "« Libota » = Famille."
      },
      {
        "id": "ln-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Libota na yo ezali malamu?\" mean?",
        "questionFr": "Que veut dire « Libota na yo ezali malamu? » ?",
        "correctAnswer": "Is your family well?",
        "options": [
          "So sorry (for your pain)",
          "Family",
          "Is your family well?",
          "Sorry, forgive me"
        ],
        "correctAnswerFr": "Ta famille va bien ?",
        "optionsFr": [
          "Désolé (pour ta peine)",
          "Famille",
          "Ta famille va bien ?",
          "Pardon, pardonne-moi"
        ],
        "explain": "\"Libota na yo ezali malamu?\" = Is your family well?",
        "explainFr": "« Libota na yo ezali malamu? » = Ta famille va bien ?"
      },
      {
        "id": "ln-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Mama na yo\" mean?",
        "questionFr": "Que veut dire « Mama na yo » ?",
        "correctAnswer": "Your mother",
        "options": [
          "Greet your mother for me",
          "Is your family well?",
          "Your mother",
          "So sorry (for your pain)"
        ],
        "correctAnswerFr": "Ta mère",
        "optionsFr": [
          "Salue ta mère de ma part",
          "Ta famille va bien ?",
          "Ta mère",
          "Désolé (pour ta peine)"
        ],
        "explain": "\"Mama na yo\" = Your mother.",
        "explainFr": "« Mama na yo » = Ta mère."
      },
      {
        "id": "ln-s1c4-q5",
        "type": "multiple-choice",
        "question": "Esengo says goodbye: \"Pesa mama na yo mbote!\" What does she ask?",
        "questionFr": "Esengo dit au revoir : « Pesa mama na yo mbote ! » Que demande-t-elle ?",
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
          "line": "Pesa mama na yo mbote!",
          "wave": true,
          "reply": "Iyo!"
        }
      },
      {
        "id": "ln-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Pesa mama na yo mbote\" mean?",
        "questionFr": "Que veut dire « Pesa mama na yo mbote » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Sorry, forgive me",
          "Greet your mother for me",
          "Family",
          "Your mother"
        ],
        "correctAnswerFr": "Salue ta mère de ma part",
        "optionsFr": [
          "Pardon, pardonne-moi",
          "Salue ta mère de ma part",
          "Famille",
          "Ta mère"
        ],
        "explain": "\"Pesa mbote\" = give greetings.",
        "explainFr": "« Pesa mbote » = donner le bonjour."
      },
      {
        "id": "ln-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Limbisa ngai\" mean?",
        "questionFr": "Que veut dire « Limbisa ngai » ?",
        "correctAnswer": "Sorry, forgive me",
        "options": [
          "So sorry (for your pain)",
          "Greet your mother for me",
          "Is your family well?",
          "Sorry, forgive me"
        ],
        "correctAnswerFr": "Pardon, pardonne-moi",
        "optionsFr": [
          "Désolé (pour ta peine)",
          "Salue ta mère de ma part",
          "Ta famille va bien ?",
          "Pardon, pardonne-moi"
        ],
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      },
      {
        "id": "ln-s1c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Mawa\" mean?",
        "questionFr": "Que veut dire « Mawa » ?",
        "correctAnswer": "So sorry (for your pain)",
        "options": [
          "So sorry (for your pain)",
          "Is your family well?",
          "Family",
          "Sorry, forgive me"
        ],
        "correctAnswerFr": "Désolé (pour ta peine)",
        "optionsFr": [
          "Désolé (pour ta peine)",
          "Ta famille va bien ?",
          "Famille",
          "Pardon, pardonne-moi"
        ],
        "explain": "\"Mawa\" = pity, sorrow: say it when someone is hurt or sad.",
        "explainFr": "« Mawa » = pitié, tristesse : dis-le quand quelqu'un a mal ou est triste."
      },
      {
        "id": "ln-s1c4-q9",
        "type": "multiple-choice",
        "question": "Kiese falls and hurts his knee. What do you say?",
        "questionFr": "Kiese tombe et se fait mal au genou. Que dis-tu ?",
        "correctAnswer": "Mawa",
        "options": [
          "Mawa",
          "Limbisa ngai",
          "Matondi",
          "Oyei malamu"
        ],
        "explain": "\"Mawa\" = so sorry, I feel for you. \"Limbisa ngai\" is for your own mistake.",
        "explainFr": "« Mawa » = désolé, je compatis. « Limbisa ngai » est pour ta propre erreur.",
        "talk": {
          "who": "ugo",
          "line": "Aaa!",
          "reply": "Mawa!"
        }
      },
      {
        "id": "ln-s1c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry, forgive me\" in Lingala?",
        "questionFr": "Comment dit-on « Pardon, pardonne-moi » en lingala ?",
        "correctAnswer": "Limbisa ngai",
        "options": [
          "Pesa mama na yo mbote",
          "Mama na yo",
          "Limbisa ngai",
          "Libota"
        ],
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      },
      {
        "id": "ln-s1c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Is your family well?\" in Lingala?",
        "questionFr": "Comment dit-on « Ta famille va bien ? » en lingala ?",
        "correctAnswer": "Libota na yo ezali malamu?",
        "options": [
          "Libota na yo ezali malamu?",
          "Mawa",
          "Limbisa ngai",
          "Libota"
        ],
        "explain": "\"Libota na yo ezali malamu?\" = Is your family well?",
        "explainFr": "« Libota na yo ezali malamu? » = Ta famille va bien ?"
      },
      {
        "id": "ln-s1c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Lingala?",
        "questionFr": "Comment dit-on « Salue ta mère de ma part » en lingala ?",
        "correctAnswer": "Pesa mama na yo mbote",
        "options": [
          "Pesa mama na yo mbote",
          "Libota na yo ezali malamu?",
          "Limbisa ngai",
          "Mawa"
        ],
        "explain": "\"Pesa mbote\" = give greetings.",
        "explainFr": "« Pesa mbote » = donner le bonjour."
      },
      {
        "id": "ln-s1c4-q13",
        "type": "multiple-choice",
        "question": "You step on Esengo's foot. What do you say?",
        "questionFr": "Tu marches sur le pied d'Esengo. Que dis-tu ?",
        "correctAnswer": "Limbisa ngai",
        "options": [
          "Limbisa ngai",
          "Mawa",
          "Kende malamu",
          "Moi malamu"
        ]
      },
      {
        "id": "ln-s1c4-q14",
        "type": "type-answer",
        "question": "Type \"Family\" in Lingala",
        "questionFr": "Écris « Famille » en lingala",
        "correctAnswer": "Libota",
        "explain": "\"Libota\" = Family.",
        "explainFr": "« Libota » = Famille."
      },
      {
        "id": "ln-s1c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Your mother\" in Lingala?",
        "questionFr": "Comment dit-on « Ta mère » en lingala ?",
        "correctAnswer": "Mama na yo",
        "options": [
          "Pesa mama na yo mbote",
          "Mama na yo",
          "Libota",
          "Mawa"
        ],
        "explain": "\"Mama na yo\" = Your mother.",
        "explainFr": "« Mama na yo » = Ta mère."
      },
      {
        "id": "ln-s1c4-q16",
        "type": "type-answer",
        "question": "Type \"Your mother\" in Lingala",
        "questionFr": "Écris « Ta mère » en lingala",
        "correctAnswer": "Mama na yo",
        "explain": "\"Mama na yo\" = Your mother.",
        "explainFr": "« Mama na yo » = Ta mère."
      },
      {
        "id": "ln-s1c4-q17",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Palado, mema mai, mwana na ngai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Palado, mema mai, mwana na ngai. »",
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
          "line": "Palado, mema mai, mwana na ngai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Family\" in Lingala?",
        "questionFr": "Comment dit-on « Famille » en lingala ?",
        "correctAnswer": "Libota",
        "options": [
          "Libota na yo ezali malamu?",
          "Libota",
          "Mama na yo",
          "Mawa"
        ],
        "explain": "\"Libota\" = Family.",
        "explainFr": "« Libota » = Famille."
      },
      {
        "id": "ln-s1c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry (for your pain)\" in Lingala?",
        "questionFr": "Comment dit-on « Désolé (pour ta peine) » en lingala ?",
        "correctAnswer": "Mawa",
        "options": [
          "Libota",
          "Mama na yo",
          "Mawa",
          "Libota na yo ezali malamu?"
        ],
        "explain": "\"Mawa\" = pity, sorrow: say it when someone is hurt or sad.",
        "explainFr": "« Mawa » = pitié, tristesse : dis-le quand quelqu'un a mal ou est triste."
      },
      {
        "id": "ln-s1c4-q20",
        "type": "type-answer",
        "question": "Type \"Sorry, forgive me\" in Lingala",
        "questionFr": "Écris « Pardon, pardonne-moi » en lingala",
        "correctAnswer": "Limbisa ngai",
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      }
    ]
  },
  {
    "id": "ln-s1c-5",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1c5-q1",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Mbote, mwana na ngai. Fanda.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Mbote, mwana na ngai. Fanda. »",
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
        "explain": "\"Mwana na ngai\" = my child: elders call young people this. \"Fanda\" = sit down.",
        "explainFr": "« Mwana na ngai » = mon enfant : les anciens appellent ainsi les jeunes. « Fanda » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Mbote, mwana na ngai. Fanda.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1c5-q2",
        "type": "multiple-choice",
        "question": "What does \"Nakei\" mean?",
        "questionFr": "Que veut dire « Nakei » ?",
        "correctAnswer": "I am off, I am going",
        "options": [
          "Are you all well?",
          "Go well, goodbye",
          "I am off, I am going",
          "Welcome"
        ],
        "correctAnswerFr": "Je m'en vais",
        "optionsFr": [
          "Vous allez bien ?",
          "Va bien, au revoir",
          "Je m'en vais",
          "Bienvenue"
        ],
        "explain": "\"Nakei\" = I am off, I am going.",
        "explainFr": "« Nakei » = Je m'en vais."
      },
      {
        "id": "ln-s1c5-q3",
        "type": "multiple-choice",
        "question": "What does \"Libota na yo ezali malamu?\" mean?",
        "questionFr": "Que veut dire « Libota na yo ezali malamu? » ?",
        "correctAnswer": "Is your family well?",
        "options": [
          "So sorry (for your pain)",
          "Family",
          "Is your family well?",
          "Sorry, forgive me"
        ],
        "correctAnswerFr": "Ta famille va bien ?",
        "optionsFr": [
          "Désolé (pour ta peine)",
          "Famille",
          "Ta famille va bien ?",
          "Pardon, pardonne-moi"
        ],
        "explain": "\"Libota na yo ezali malamu?\" = Is your family well?",
        "explainFr": "« Libota na yo ezali malamu? » = Ta famille va bien ?"
      },
      {
        "id": "ln-s1c5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Lingala?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en lingala ?",
        "correctAnswer": "Ntango molai",
        "options": [
          "Ntango molai",
          "Ndeko",
          "Mbote, Tata",
          "Mwana na ngai"
        ],
        "explain": "\"Ntango\" = time, \"molai\" = long.",
        "explainFr": "« Ntango » = temps, « molai » = long."
      },
      {
        "id": "ln-s1c5-q5",
        "type": "multiple-choice",
        "question": "What does \"Bozali malamu?\" mean?",
        "questionFr": "Que veut dire « Bozali malamu? » ?",
        "correctAnswer": "Are you all well?",
        "options": [
          "I am off, I am going",
          "Hello everyone",
          "Stay well, goodbye",
          "Are you all well?"
        ],
        "correctAnswerFr": "Vous allez bien ?",
        "optionsFr": [
          "Je m'en vais",
          "Bonjour à tous",
          "Reste bien, au revoir",
          "Vous allez bien ?"
        ],
        "explain": "\"Bozali malamu?\" = Are you all well?",
        "explainFr": "« Bozali malamu? » = Vous allez bien ?"
      },
      {
        "id": "ln-s1c5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Hello, sir\" in Lingala?",
        "questionFr": "Comment dit-on « Bonjour, monsieur » en lingala ?",
        "correctAnswer": "Mbote, Tata",
        "options": [
          "Sango malamu",
          "Mbote, Tata",
          "Sango nini?",
          "Mwana na ngai"
        ],
        "explain": "\"Tata\" = father; also how you greet any older man.",
        "explainFr": "« Tata » = père ; aussi pour saluer tout homme plus âgé."
      },
      {
        "id": "ln-s1c5-q7",
        "type": "multiple-choice",
        "question": "What does \"Mbote, Tata\" mean?",
        "questionFr": "Que veut dire « Mbote, Tata » ?",
        "correctAnswer": "Hello, sir",
        "options": [
          "What's new?",
          "Hello, sir",
          "Good news, all is well",
          "Friend, brother, sister"
        ],
        "correctAnswerFr": "Bonjour, monsieur",
        "optionsFr": [
          "Quoi de neuf ?",
          "Bonjour, monsieur",
          "Bonnes nouvelles, tout va bien",
          "Ami, frère, sœur"
        ],
        "explain": "\"Tata\" = father; also how you greet any older man.",
        "explainFr": "« Tata » = père ; aussi pour saluer tout homme plus âgé."
      },
      {
        "id": "ln-s1c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Mother, madam\" in Lingala?",
        "questionFr": "Comment dit-on « Mère, madame » en lingala ?",
        "correctAnswer": "Mama",
        "options": [
          "Mama",
          "Yaya",
          "Koko",
          "Maboko mibale"
        ],
        "explain": "\"Mama\" = mother; also how you greet any older woman.",
        "explainFr": "« Mama » = mère ; aussi pour saluer toute femme plus âgée."
      },
      {
        "id": "ln-s1c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Tozali malamu\" mean?",
        "questionFr": "Que veut dire « Tozali malamu » ?",
        "correctAnswer": "We are fine",
        "options": [
          "We are fine",
          "Stay well, goodbye",
          "I am off, I am going",
          "Hello everyone"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Nous allons bien",
          "Reste bien, au revoir",
          "Je m'en vais",
          "Bonjour à tous"
        ],
        "explain": "\"To-\" = we: tozali = we are.",
        "explainFr": "« To- » = nous : tozali = nous sommes."
      },
      {
        "id": "ln-s1c5-q10",
        "type": "multiple-choice",
        "question": "What does \"Tikala malamu\" mean?",
        "questionFr": "Que veut dire « Tikala malamu » ?",
        "correctAnswer": "Stay well, goodbye",
        "options": [
          "Go well, goodbye",
          "Stay well, goodbye",
          "Welcome",
          "We are fine"
        ],
        "correctAnswerFr": "Reste bien, au revoir",
        "optionsFr": [
          "Va bien, au revoir",
          "Reste bien, au revoir",
          "Bienvenue",
          "Nous allons bien"
        ],
        "explain": "\"Tikala malamu\" = stay well: said by the one who leaves.",
        "explainFr": "« Tikala malamu » = reste bien : dit par celui qui part."
      },
      {
        "id": "ln-s1c5-q11",
        "type": "type-answer",
        "question": "Type \"Your mother\" in Lingala",
        "questionFr": "Écris « Ta mère » en lingala",
        "correctAnswer": "Mama na yo",
        "explain": "\"Mama na yo\" = Your mother.",
        "explainFr": "« Mama na yo » = Ta mère."
      },
      {
        "id": "ln-s1c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Family\" in Lingala?",
        "questionFr": "Comment dit-on « Famille » en lingala ?",
        "correctAnswer": "Libota",
        "options": [
          "Libota na yo ezali malamu?",
          "Libota",
          "Mama na yo",
          "Mawa"
        ],
        "explain": "\"Libota\" = Family.",
        "explainFr": "« Libota » = Famille."
      },
      {
        "id": "ln-s1c5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I am off, I am going\" in Lingala?",
        "questionFr": "Comment dit-on « Je m'en vais » en lingala ?",
        "correctAnswer": "Nakei",
        "options": [
          "Mbote na bino",
          "Tikala malamu",
          "Kende malamu",
          "Nakei"
        ],
        "explain": "\"Nakei\" = I am off, I am going.",
        "explainFr": "« Nakei » = Je m'en vais."
      },
      {
        "id": "ln-s1c5-q14",
        "type": "multiple-choice",
        "question": "What does \"Pesa mama na yo mbote\" mean?",
        "questionFr": "Que veut dire « Pesa mama na yo mbote » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Sorry, forgive me",
          "Greet your mother for me",
          "Family",
          "Your mother"
        ],
        "correctAnswerFr": "Salue ta mère de ma part",
        "optionsFr": [
          "Pardon, pardonne-moi",
          "Salue ta mère de ma part",
          "Famille",
          "Ta mère"
        ],
        "explain": "\"Pesa mbote\" = give greetings.",
        "explainFr": "« Pesa mbote » = donner le bonjour."
      },
      {
        "id": "ln-s1c5-q15",
        "type": "multiple-choice",
        "question": "What does \"Mama\" mean?",
        "questionFr": "Que veut dire « Mama » ?",
        "correctAnswer": "Mother, madam",
        "options": [
          "Younger brother, younger sister",
          "Father, sir",
          "Mother, madam",
          "Grandparent"
        ],
        "correctAnswerFr": "Mère, madame",
        "optionsFr": [
          "Petit frère, petite sœur",
          "Père, monsieur",
          "Mère, madame",
          "Grand-parent"
        ],
        "explain": "\"Mama\" = mother; also how you greet any older woman.",
        "explainFr": "« Mama » = mère ; aussi pour saluer toute femme plus âgée."
      },
      {
        "id": "ln-s1c5-q16",
        "type": "type-answer",
        "question": "Type \"Mother, madam\" in Lingala",
        "questionFr": "Écris « Mère, madame » en lingala",
        "correctAnswer": "Mama",
        "explain": "\"Mama\" = mother; also how you greet any older woman.",
        "explainFr": "« Mama » = mère ; aussi pour saluer toute femme plus âgée."
      },
      {
        "id": "ln-s1c5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Younger brother, younger sister\" in Lingala?",
        "questionFr": "Comment dit-on « Petit frère, petite sœur » en lingala ?",
        "correctAnswer": "Leki",
        "options": [
          "Koko",
          "Tata",
          "Leki",
          "Mama"
        ],
        "explain": "\"Leki\" = Younger brother, younger sister.",
        "explainFr": "« Leki » = Petit frère, petite sœur."
      },
      {
        "id": "ln-s1c5-q18",
        "type": "multiple-choice",
        "question": "What does \"Yaya\" mean?",
        "questionFr": "Que veut dire « Yaya » ?",
        "correctAnswer": "Older brother, older sister",
        "options": [
          "Younger brother, younger sister",
          "Both hands",
          "Mother, madam",
          "Older brother, older sister"
        ],
        "correctAnswerFr": "Grand frère, grande sœur",
        "optionsFr": [
          "Petit frère, petite sœur",
          "Les deux mains",
          "Mère, madame",
          "Grand frère, grande sœur"
        ],
        "explain": "\"Yaya\" = Older brother, older sister.",
        "explainFr": "« Yaya » = Grand frère, grande sœur."
      },
      {
        "id": "ln-s1c5-q19",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Palado, mema mai, mwana na ngai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Palado, mema mai, mwana na ngai. »",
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
          "line": "Palado, mema mai, mwana na ngai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1c5-q20",
        "type": "type-answer",
        "question": "Kiese asks \"Sango nini?\" Answer: good news.",
        "questionFr": "Kiese demande « Sango nini ? » Réponds : bonnes nouvelles.",
        "correctAnswer": "Sango malamu"
      }
    ]
  },
  {
    "id": "ln-s1c-6",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A visit to Koko Ndombe",
    "titleFr": "Une visite chez Koko Ndombe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1c6-q1",
        "type": "multiple-choice",
        "question": "You arrive at Koko Ndombe's house in the morning. What do you say?",
        "questionFr": "Tu arrives chez Koko Ndombe le matin. Que dis-tu ?",
        "correctAnswer": "Ntongo malamu, Koko",
        "options": [
          "Ntongo malamu, Koko",
          "Butu malamu, Koko",
          "Kende malamu, Koko",
          "Limbisa ngai, Koko"
        ],
        "talk": {
          "who": "elder",
          "line": "Oyei malamu, mwana na ngai!",
          "wave": true
        }
      },
      {
        "id": "ln-s1c6-q2",
        "type": "type-answer",
        "question": "Type \"What's new?\" in Lingala",
        "questionFr": "Écris « Quoi de neuf ? » en lingala",
        "correctAnswer": "Sango nini",
        "explain": "\"Sango\" = news: \"Sango nini?\" = what news? A friendly greeting.",
        "explainFr": "« Sango » = nouvelles : « Sango nini ? » = quelles nouvelles ? Un salut amical."
      },
      {
        "id": "ln-s1c6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"We are fine\" in Lingala?",
        "questionFr": "Comment dit-on « Nous allons bien » en lingala ?",
        "correctAnswer": "Tozali malamu",
        "options": [
          "Bozali malamu?",
          "Tikala malamu",
          "Nakei",
          "Tozali malamu"
        ],
        "explain": "\"To-\" = we: tozali = we are.",
        "explainFr": "« To- » = nous : tozali = nous sommes."
      },
      {
        "id": "ln-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Fanda, mwana na ngai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Fanda, mwana na ngai. »",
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
        "explain": "\"Fanda\" = sit down.",
        "explainFr": "« Fanda » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Fanda, mwana na ngai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1c6-q5",
        "type": "multiple-choice",
        "question": "You hand Koko a cup. How do you give it?",
        "questionFr": "Tu tends une tasse à Koko. Comment la donnes-tu ?",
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
        "explain": "\"Maboko mibale\" = both hands: give and take with both hands (or the right) to show respect.",
        "explainFr": "« Maboko mibale » = les deux mains : donne et prends avec les deux mains (ou la droite) par respect."
      },
      {
        "id": "ln-s1c6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Long time no see\" in Lingala?",
        "questionFr": "Comment dit-on « Ça fait longtemps » en lingala ?",
        "correctAnswer": "Ntango molai",
        "options": [
          "Ntango molai",
          "Ndeko",
          "Mbote, Tata",
          "Mwana na ngai"
        ],
        "explain": "\"Ntango\" = time, \"molai\" = long.",
        "explainFr": "« Ntango » = temps, « molai » = long."
      },
      {
        "id": "ln-s1c6-q7",
        "type": "multiple-choice",
        "question": "An older woman comes in: \"Mbote!\" What do you answer?",
        "questionFr": "Une femme âgée entre : « Mbote ! » Que réponds-tu ?",
        "correctAnswer": "Mbote, Mama",
        "options": [
          "Mbote, Mama",
          "Mbote, Tata",
          "Mbote, leki",
          "Mawa"
        ]
      },
      {
        "id": "ln-s1c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Are you all well?\" in Lingala?",
        "questionFr": "Comment dit-on « Vous allez bien ? » en lingala ?",
        "correctAnswer": "Bozali malamu?",
        "options": [
          "Kende malamu",
          "Bozali malamu?",
          "Tikala malamu",
          "Nakei"
        ],
        "explain": "\"Bozali malamu?\" = Are you all well?",
        "explainFr": "« Bozali malamu? » = Vous allez bien ?"
      },
      {
        "id": "ln-s1c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Is your family well?\" in Lingala?",
        "questionFr": "Comment dit-on « Ta famille va bien ? » en lingala ?",
        "correctAnswer": "Libota na yo ezali malamu?",
        "options": [
          "Libota na yo ezali malamu?",
          "Mawa",
          "Limbisa ngai",
          "Libota"
        ],
        "explain": "\"Libota na yo ezali malamu?\" = Is your family well?",
        "explainFr": "« Libota na yo ezali malamu? » = Ta famille va bien ?"
      },
      {
        "id": "ln-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Palado, mema mai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Palado, mema mai. »",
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
          "line": "Palado, mema mai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry (for your pain)\" in Lingala?",
        "questionFr": "Comment dit-on « Désolé (pour ta peine) » en lingala ?",
        "correctAnswer": "Mawa",
        "options": [
          "Libota",
          "Mama na yo",
          "Mawa",
          "Libota na yo ezali malamu?"
        ],
        "explain": "\"Mawa\" = pity, sorrow: say it when someone is hurt or sad.",
        "explainFr": "« Mawa » = pitié, tristesse : dis-le quand quelqu'un a mal ou est triste."
      },
      {
        "id": "ln-s1c6-q12",
        "type": "multiple-choice",
        "question": "What does \"Tikala malamu\" mean?",
        "questionFr": "Que veut dire « Tikala malamu » ?",
        "correctAnswer": "Stay well, goodbye",
        "options": [
          "Go well, goodbye",
          "Stay well, goodbye",
          "Welcome",
          "We are fine"
        ],
        "correctAnswerFr": "Reste bien, au revoir",
        "optionsFr": [
          "Va bien, au revoir",
          "Reste bien, au revoir",
          "Bienvenue",
          "Nous allons bien"
        ],
        "explain": "\"Tikala malamu\" = stay well: said by the one who leaves.",
        "explainFr": "« Tikala malamu » = reste bien : dit par celui qui part."
      },
      {
        "id": "ln-s1c6-q13",
        "type": "multiple-choice",
        "question": "Koko tells you his leg hurts. What do you say?",
        "questionFr": "Koko te dit que sa jambe lui fait mal. Que dis-tu ?",
        "correctAnswer": "Mawa, Koko",
        "options": [
          "Mawa, Koko",
          "Limbisa ngai, Koko",
          "Oyei malamu, Koko",
          "Tokende, Koko"
        ]
      },
      {
        "id": "ln-s1c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Maboko mibale\" mean?",
        "questionFr": "Que veut dire « Maboko mibale » ?",
        "correctAnswer": "Both hands",
        "options": [
          "Mother, madam",
          "Both hands",
          "Older brother, older sister",
          "Grandparent"
        ],
        "correctAnswerFr": "Les deux mains",
        "optionsFr": [
          "Mère, madame",
          "Les deux mains",
          "Grand frère, grande sœur",
          "Grand-parent"
        ],
        "explain": "\"Maboko\" = hands, \"mibale\" = two.",
        "explainFr": "« Maboko » = mains, « mibale » = deux."
      },
      {
        "id": "ln-s1c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Limbisa ngai\" mean?",
        "questionFr": "Que veut dire « Limbisa ngai » ?",
        "correctAnswer": "Sorry, forgive me",
        "options": [
          "So sorry (for your pain)",
          "Greet your mother for me",
          "Is your family well?",
          "Sorry, forgive me"
        ],
        "correctAnswerFr": "Pardon, pardonne-moi",
        "optionsFr": [
          "Désolé (pour ta peine)",
          "Salue ta mère de ma part",
          "Ta famille va bien ?",
          "Pardon, pardonne-moi"
        ],
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      },
      {
        "id": "ln-s1c6-q16",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Telema, mwana na ngai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Telema, mwana na ngai. »",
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
        "explain": "\"Telema\" = stand up: it is time to go.",
        "explainFr": "« Telema » = lève-toi : il est l'heure de partir.",
        "act": {
          "scene": "obi",
          "line": "Telema, mwana na ngai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1c6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Family\" in Lingala?",
        "questionFr": "Comment dit-on « Famille » en lingala ?",
        "correctAnswer": "Libota",
        "options": [
          "Libota na yo ezali malamu?",
          "Libota",
          "Mama na yo",
          "Mawa"
        ],
        "explain": "\"Libota\" = Family.",
        "explainFr": "« Libota » = Famille."
      },
      {
        "id": "ln-s1c6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Hello, sir\" in Lingala?",
        "questionFr": "Comment dit-on « Bonjour, monsieur » en lingala ?",
        "correctAnswer": "Mbote, Tata",
        "options": [
          "Sango malamu",
          "Mbote, Tata",
          "Sango nini?",
          "Mwana na ngai"
        ],
        "explain": "\"Tata\" = father; also how you greet any older man.",
        "explainFr": "« Tata » = père ; aussi pour saluer tout homme plus âgé."
      },
      {
        "id": "ln-s1c6-q19",
        "type": "multiple-choice",
        "question": "You leave. What do you say to Koko?",
        "questionFr": "Tu pars. Que dis-tu à Koko ?",
        "correctAnswer": "Tikala malamu, Koko",
        "options": [
          "Tikala malamu, Koko",
          "Oyei malamu, Koko",
          "Limbisa ngai, Koko",
          "Ntongo malamu, Koko"
        ]
      },
      {
        "id": "ln-s1c6-q20",
        "type": "type-answer",
        "question": "Type \"Mother, madam\" in Lingala",
        "questionFr": "Écris « Mère, madame » en lingala",
        "correctAnswer": "Mama",
        "explain": "\"Mama\" = mother; also how you greet any older woman.",
        "explainFr": "« Mama » = mère ; aussi pour saluer toute femme plus âgée."
      }
    ]
  },
  {
    "id": "ln-s1c-7",
    "stageId": "lingala-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Koko's respect test",
    "titleFr": "L'épreuve du respect de Koko",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-s1c7-q1",
        "type": "multiple-choice",
        "question": "The elder's respect test. He offers you a plate of food. What do you do?",
        "questionFr": "L'épreuve du respect. L'ancien t'offre une assiette. Que fais-tu ?",
        "correctAnswer": "Take it with both hands and say Matondi",
        "options": [
          "Take it with both hands and say Matondi",
          "Grab it with one hand, saying nothing",
          "Say Kende malamu and leave",
          "Say Te"
        ],
        "correctAnswerFr": "La prendre des deux mains et dire Matondi",
        "optionsFr": [
          "La prendre des deux mains et dire Matondi",
          "L'attraper d'une main sans rien dire",
          "Dire Kende malamu et partir",
          "Dire Te"
        ],
        "talk": {
          "who": "elder",
          "line": "Zwa, mwana na ngai.",
          "wave": true,
          "reply": "Matondi, Koko!"
        }
      },
      {
        "id": "ln-s1c7-m1",
        "type": "type-answer",
        "question": "Type \"Grandparent\" in Lingala",
        "questionFr": "Écris « Grand-parent » en lingala",
        "correctAnswer": "Koko",
        "explain": "\"Koko\" = grandparent, and the respect word for a very old person.",
        "explainFr": "« Koko » = grand-parent, et le mot de respect pour une personne très âgée."
      },
      {
        "id": "ln-s1c7-m2",
        "type": "multiple-choice",
        "question": "What does \"Maboko mibale\" mean?",
        "questionFr": "Que veut dire « Maboko mibale » ?",
        "correctAnswer": "Both hands",
        "options": [
          "Mother, madam",
          "Both hands",
          "Older brother, older sister",
          "Grandparent"
        ],
        "correctAnswerFr": "Les deux mains",
        "optionsFr": [
          "Mère, madame",
          "Les deux mains",
          "Grand frère, grande sœur",
          "Grand-parent"
        ],
        "explain": "\"Maboko\" = hands, \"mibale\" = two.",
        "explainFr": "« Maboko » = mains, « mibale » = deux."
      },
      {
        "id": "ln-s1c7-m3",
        "type": "multiple-choice",
        "question": "You are leaving Koko's house. What do you say to him?",
        "questionFr": "Tu quittes la maison de Koko. Que lui dis-tu ?",
        "correctAnswer": "Tikala malamu",
        "options": [
          "Tikala malamu",
          "Kende malamu",
          "Oyei malamu",
          "Ntongo malamu"
        ],
        "explain": "The one who leaves says \"Tikala malamu\" (stay well); the one who stays answers \"Kende malamu\" (go well).",
        "explainFr": "Celui qui part dit « Tikala malamu » (reste bien) ; celui qui reste répond « Kende malamu » (va bien)."
      },
      {
        "id": "ln-s1c7-m4",
        "type": "type-answer",
        "question": "Type \"Long time no see\" in Lingala",
        "questionFr": "Écris « Ça fait longtemps » en lingala",
        "correctAnswer": "Ntango molai",
        "explain": "\"Ntango\" = time, \"molai\" = long.",
        "explainFr": "« Ntango » = temps, « molai » = long."
      },
      {
        "id": "ln-s1c7-m5",
        "type": "multiple-choice",
        "question": "What does \"Mwana na ngai\" mean?",
        "questionFr": "Que veut dire « Mwana na ngai » ?",
        "correctAnswer": "My child",
        "options": [
          "Long time no see",
          "Hello, sir",
          "My child",
          "Friend, brother, sister"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Ça fait longtemps",
          "Bonjour, monsieur",
          "Mon enfant",
          "Ami, frère, sœur"
        ],
        "explain": "\"Mwana na ngai\" = My child.",
        "explainFr": "« Mwana na ngai » = Mon enfant."
      },
      {
        "id": "ln-s1c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Is your family well?\" in Lingala?",
        "questionFr": "Comment dit-on « Ta famille va bien ? » en lingala ?",
        "correctAnswer": "Libota na yo ezali malamu?",
        "options": [
          "Libota na yo ezali malamu?",
          "Mawa",
          "Limbisa ngai",
          "Libota"
        ],
        "explain": "\"Libota na yo ezali malamu?\" = Is your family well?",
        "explainFr": "« Libota na yo ezali malamu? » = Ta famille va bien ?"
      },
      {
        "id": "ln-s1c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Bozali malamu?\" mean?",
        "questionFr": "Que veut dire « Bozali malamu? » ?",
        "correctAnswer": "Are you all well?",
        "options": [
          "I am off, I am going",
          "Hello everyone",
          "Stay well, goodbye",
          "Are you all well?"
        ],
        "correctAnswerFr": "Vous allez bien ?",
        "optionsFr": [
          "Je m'en vais",
          "Bonjour à tous",
          "Reste bien, au revoir",
          "Vous allez bien ?"
        ],
        "explain": "\"Bozali malamu?\" = Are you all well?",
        "explainFr": "« Bozali malamu? » = Vous allez bien ?"
      },
      {
        "id": "ln-s1c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Stay well, goodbye\" in Lingala?",
        "questionFr": "Comment dit-on « Reste bien, au revoir » en lingala ?",
        "correctAnswer": "Tikala malamu",
        "options": [
          "Bozali malamu?",
          "Tikala malamu",
          "Oyei malamu",
          "Kende malamu"
        ],
        "explain": "\"Tikala malamu\" = stay well: said by the one who leaves.",
        "explainFr": "« Tikala malamu » = reste bien : dit par celui qui part."
      },
      {
        "id": "ln-s1c7-m9",
        "type": "type-answer",
        "question": "Type \"Family\" in Lingala",
        "questionFr": "Écris « Famille » en lingala",
        "correctAnswer": "Libota",
        "explain": "\"Libota\" = Family.",
        "explainFr": "« Libota » = Famille."
      },
      {
        "id": "ln-s1c7-m10",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"Mbote!\" What do you answer?",
        "questionFr": "Une femme plus âgée te salue : « Mbote ! » Que réponds-tu ?",
        "correctAnswer": "Mbote, Mama",
        "options": [
          "Mbote, Mama",
          "Mbote, leki",
          "Mbote, Tata",
          "Matondi"
        ],
        "explain": "Add who greeted you: an older woman = \"Mama\".",
        "explainFr": "Ajoute qui t'a salué : une femme plus âgée = « Mama »."
      },
      {
        "id": "ln-s1c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Tikala malamu\" mean?",
        "questionFr": "Que veut dire « Tikala malamu » ?",
        "correctAnswer": "Stay well, goodbye",
        "options": [
          "Go well, goodbye",
          "Stay well, goodbye",
          "Welcome",
          "We are fine"
        ],
        "correctAnswerFr": "Reste bien, au revoir",
        "optionsFr": [
          "Va bien, au revoir",
          "Reste bien, au revoir",
          "Bienvenue",
          "Nous allons bien"
        ],
        "explain": "\"Tikala malamu\" = stay well: said by the one who leaves.",
        "explainFr": "« Tikala malamu » = reste bien : dit par celui qui part."
      },
      {
        "id": "ln-s1c7-m12",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Fanda, mwana na ngai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Fanda, mwana na ngai. »",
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
        "explain": "\"Fanda\" = sit down.",
        "explainFr": "« Fanda » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Fanda, mwana na ngai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1c7-m13",
        "type": "multiple-choice",
        "question": "What does \"Ndeko\" mean?",
        "questionFr": "Que veut dire « Ndeko » ?",
        "correctAnswer": "Friend, brother, sister",
        "options": [
          "What's new?",
          "Good news, all is well",
          "My child",
          "Friend, brother, sister"
        ],
        "correctAnswerFr": "Ami, frère, sœur",
        "optionsFr": [
          "Quoi de neuf ?",
          "Bonnes nouvelles, tout va bien",
          "Mon enfant",
          "Ami, frère, sœur"
        ],
        "explain": "\"Ndeko\" = Friend, brother, sister.",
        "explainFr": "« Ndeko » = Ami, frère, sœur."
      },
      {
        "id": "ln-s1c7-m14",
        "type": "multiple-choice",
        "question": "What does \"Mbote, Tata\" mean?",
        "questionFr": "Que veut dire « Mbote, Tata » ?",
        "correctAnswer": "Hello, sir",
        "options": [
          "What's new?",
          "Hello, sir",
          "Good news, all is well",
          "Friend, brother, sister"
        ],
        "correctAnswerFr": "Bonjour, monsieur",
        "optionsFr": [
          "Quoi de neuf ?",
          "Bonjour, monsieur",
          "Bonnes nouvelles, tout va bien",
          "Ami, frère, sœur"
        ],
        "explain": "\"Tata\" = father; also how you greet any older man.",
        "explainFr": "« Tata » = père ; aussi pour saluer tout homme plus âgé."
      },
      {
        "id": "ln-s1c7-m15",
        "type": "multiple-choice",
        "question": "What does \"Pesa mama na yo mbote\" mean?",
        "questionFr": "Que veut dire « Pesa mama na yo mbote » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Sorry, forgive me",
          "Greet your mother for me",
          "Family",
          "Your mother"
        ],
        "correctAnswerFr": "Salue ta mère de ma part",
        "optionsFr": [
          "Pardon, pardonne-moi",
          "Salue ta mère de ma part",
          "Famille",
          "Ta mère"
        ],
        "explain": "\"Pesa mbote\" = give greetings.",
        "explainFr": "« Pesa mbote » = donner le bonjour."
      },
      {
        "id": "ln-s1c7-m16",
        "type": "type-answer",
        "question": "Type \"Sorry, forgive me\" in Lingala",
        "questionFr": "Écris « Pardon, pardonne-moi » en lingala",
        "correctAnswer": "Limbisa ngai",
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      },
      {
        "id": "ln-s1c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Younger brother, younger sister\" in Lingala?",
        "questionFr": "Comment dit-on « Petit frère, petite sœur » en lingala ?",
        "correctAnswer": "Leki",
        "options": [
          "Koko",
          "Tata",
          "Leki",
          "Mama"
        ],
        "explain": "\"Leki\" = Younger brother, younger sister.",
        "explainFr": "« Leki » = Petit frère, petite sœur."
      },
      {
        "id": "ln-s1c7-m18",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Palado, mema mai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Palado, mema mai. »",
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
          "line": "Palado, mema mai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-s1c7-q20",
        "type": "multiple-choice",
        "question": "The elder smiles: \"Ozali mwana malamu!\" What does it mean?",
        "questionFr": "L'ancien sourit : « Ozali mwana malamu ! » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Ozali\" = you are, \"mwana malamu\" = a good child. That is you now!",
        "explainFr": "« Ozali » = tu es, « mwana malamu » = un bon enfant. C'est toi maintenant !",
        "talk": {
          "who": "elder",
          "line": "Ozali mwana malamu!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // <<< new course end
  // Stage 1, Mission 1: Basic Greetings
  {
    id: 'li-vocab-1-1',
    stageId: 'lingala-stage-1',
    lessonNumber: 1,
    type: 'vocabulary',
    title: 'Basic Greetings',
    titleFr: 'Salutations de base',
    xpReward: 10,
    exercises: [
      {
        id: 'li-v1-1-1',
        type: 'multiple-choice',
        question: 'How do you say "Hello" in Lingala?',
        questionFr: 'Comment dit-on "Bonjour" en Lingala?',
        correctAnswer: 'Mbote',
        correctAnswerFr: 'Mbote',
        options: ['Mbote', 'Tikala malamu', 'Limbisa ngai', 'Butu malamu']
      },
      {
        id: 'li-v1-1-2',
        type: 'multiple-choice',
        question: 'What does "Mbote" mean?',
        questionFr: 'Que signifie "Mbote"?',
        correctAnswer: 'Hello',
        correctAnswerFr: 'Bonjour',
        options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
        optionsFr: ['Bonjour', 'Au revoir', 'Merci', 'S\'il vous plaît']
      },
      {
        id: 'li-v1-1-3',
        type: 'type-answer',
        question: 'Type the Lingala word for "Goodbye"',
        questionFr: 'Tapez le mot Lingala pour "Au revoir"',
        correctAnswer: 'Tikala malamu',
        correctAnswerFr: 'Tikala malamu',
        acceptedAnswers: ['Kende malamu']
      },
      {
        id: 'li-v1-1-4',
        type: 'multiple-choice',
        question: 'What is "Good morning" in Lingala?',
        questionFr: 'Comment dit-on "Bonjour" (matin) en Lingala?',
        correctAnswer: 'Ntongo malamu',
        correctAnswerFr: 'Ntongo malamu',
        options: ['Ntongo malamu', 'Limbisa ngai', 'Butu malamu', 'Nayebi te']
      },
      {
        id: 'li-v1-1-5',
        type: 'multiple-choice',
        question: '"Ozali malamu?" means:',
        questionFr: '"Ozali malamu?" signifie:',
        correctAnswer: 'How are you?',
        correctAnswerFr: 'Comment allez-vous?',
        options: ['Hello', 'How are you?', 'Thank you', 'Goodbye'],
        optionsFr: ['Bonjour', 'Comment allez-vous?', 'Merci', 'Au revoir']
      },
      {
        id: 'li-v1-1-6',
        type: 'type-answer',
        question: 'Type "Thank you" in Lingala',
        questionFr: 'Tapez "Merci" en Lingala',
        correctAnswer: 'Matondo',
        correctAnswerFr: 'Matondo',
        acceptedAnswers: ['Melesi']
      },
      {
        id: 'li-v1-1-7',
        type: 'multiple-choice',
        question: 'What is "Please" in Lingala?',
        questionFr: 'Comment dit-on "S\'il vous plaît" en Lingala?',
        correctAnswer: 'Palado',
        correctAnswerFr: 'Palado',
        options: ['Palado', 'Butu malamu', 'Nayebi te', 'Nazali malamu']
      },
      {
        id: 'li-v1-1-8',
        type: 'multiple-choice',
        question: 'How do you respond to "Ozali malamu?"?',
        questionFr: 'Comment répondez-vous à "Ozali malamu?"?',
        correctAnswer: 'Nazali malamu',
        correctAnswerFr: 'Nazali malamu',
        options: ['Nazali malamu', 'Tikala malamu', 'Nasepeli koyeba yo', 'Iyo']
      },
      {
        id: 'li-v1-1-9',
        type: 'type-answer',
        question: 'Type "Excuse me" in Lingala',
        questionFr: 'Tapez "Excusez-moi" en Lingala',
        correctAnswer: 'Limbisa ngai',
        correctAnswerFr: 'Limbisa ngai'
      },
      {
        id: 'li-v1-1-10',
        type: 'multiple-choice',
        question: 'What is "Sorry" in Lingala?',
        questionFr: 'Comment dit-on "Désolé" en Lingala?',
        correctAnswer: 'Limbisa ngai',
        correctAnswerFr: 'Limbisa ngai',
        options: ['Limbisa ngai', 'Nayebi te', 'Palado', 'Mpokwa malamu']
      },
      {
        id: 'li-v1-1-11',
        type: 'multiple-choice',
        question: 'How do you say "Nice to meet you" in Lingala?',
        questionFr: 'Comment dit-on "Ravi de vous rencontrer" en Lingala?',
        correctAnswer: 'Nasepeli koyeba yo',
        correctAnswerFr: 'Nasepeli koyeba yo',
        options: ['Nasepeli koyeba yo', 'Limbisa ngai', 'Iyo', 'Mbote']
      },
      {
        id: 'li-v1-1-12',
        type: 'type-answer',
        question: 'Type "See you later" in Lingala',
        questionFr: 'Tapez "À bientôt" en Lingala',
        correctAnswer: 'Tokomonana',
        correctAnswerFr: 'Tokomonana'
      },
      {
        id: 'li-v1-1-13',
        type: 'multiple-choice',
        question: 'What is "You\'re welcome" in Lingala?',
        questionFr: 'Comment dit-on "De rien" en Lingala?',
        correctAnswer: 'Likambo te',
        correctAnswerFr: 'Likambo te',
        options: ['Likambo te', 'Palado', 'Mpokwa malamu', 'Nasosoli te']
      },
      {
        id: 'li-v1-1-14',
        type: 'multiple-choice',
        question: 'How do you say "Good evening" in Lingala?',
        questionFr: 'Comment dit-on "Bonsoir" en Lingala?',
        correctAnswer: 'Mpokwa malamu',
        correctAnswerFr: 'Mpokwa malamu',
        options: ['Mpokwa malamu', 'Iyo', 'Mbote', 'Nazali malamu']
      },
      {
        id: 'li-v1-1-15',
        type: 'type-answer',
        question: 'Type "Good night" in Lingala',
        questionFr: 'Tapez "Bonne nuit" en Lingala',
        correctAnswer: 'Butu malamu',
        correctAnswerFr: 'Butu malamu'
      },
      {
        id: 'li-v1-1-16',
        type: 'multiple-choice',
        question: 'What is "Yes" in Lingala?',
        questionFr: 'Comment dit-on "Oui" en Lingala?',
        correctAnswer: 'Iyo',
        correctAnswerFr: 'Iyo',
        options: ['Iyo', 'Likambo te', 'Nasosoli te', 'Matondo']
      },
      {
        id: 'li-v1-1-17',
        type: 'multiple-choice',
        question: 'How do you say "No" in Lingala?',
        questionFr: 'Comment dit-on "Non" en Lingala?',
        correctAnswer: 'Te',
        correctAnswerFr: 'Te',
        options: ['Te', 'Mbote', 'Nazali malamu', 'Mpokwa malamu']
      },
      {
        id: 'li-v1-1-18',
        type: 'type-answer',
        question: 'Type "Maybe" in Lingala',
        questionFr: 'Tapez "Peut-être" en Lingala',
        correctAnswer: 'Tango mosusu',
        correctAnswerFr: 'Tango mosusu'
      },
      {
        id: 'li-v1-1-19',
        type: 'multiple-choice',
        question: 'What is "I don\'t understand" in Lingala?',
        questionFr: 'Comment dit-on "Je ne comprends pas" en Lingala?',
        correctAnswer: 'Nasosoli te',
        correctAnswerFr: 'Nasosoli te',
        options: ['Nasosoli te', 'Tango mosusu', 'Matondo', 'Tokomonana']
      },
      {
        id: 'li-v1-1-20',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t know" in Lingala?',
        questionFr: 'Comment dit-on "Je ne sais pas" en Lingala?',
        correctAnswer: 'Nayebi te',
        correctAnswerFr: 'Nayebi te',
        options: ['Nayebi te', 'Nazali malamu', 'Mpokwa malamu', 'Nasosoli te']
      }
    ]
  },
  // Stage 1, Mission 2: Common Phrases
  {
    id: 'li-vocab-1-2',
    stageId: 'lingala-stage-1',
    lessonNumber: 2,
    type: 'vocabulary',
    title: 'Common Phrases',
    titleFr: 'Phrases courantes',
    xpReward: 10,
    exercises: [
      {
        id: 'li-v1-2-1',
        type: 'multiple-choice',
        question: 'How do you say "What is your name?" in Lingala?',
        questionFr: 'Comment dit-on "Comment vous appelez-vous?" en Lingala?',
        correctAnswer: 'Nkombo na yo nani?',
        correctAnswerFr: 'Nkombo na yo nani?',
        options: ['Nkombo na yo nani?', 'Osalaka nini?', 'Okoki kosalisa ngai?', 'Nasosoli']
      },
      {
        id: 'li-v1-2-2',
        type: 'type-answer',
        question: 'Type "My name is..." in Lingala',
        questionFr: 'Tapez "Je m\'appelle..." en Lingala',
        correctAnswer: 'Nkombo na ngai...',
        correctAnswerFr: 'Nkombo na ngai...'
      },
      {
        id: 'li-v1-2-3',
        type: 'multiple-choice',
        question: 'What is "Where are you from?" in Lingala?',
        questionFr: 'Comment dit-on "D\'où venez-vous?" en Lingala?',
        correctAnswer: 'Outi wapi?',
        correctAnswerFr: 'Outi wapi?',
        options: ['Outi wapi?', 'Nauti...', 'Osalaka nini?', 'Okoki kosalisa ngai?']
      },
      {
        id: 'li-v1-2-4',
        type: 'type-answer',
        question: 'Type "I am from..." in Lingala',
        questionFr: 'Tapez "Je viens de..." en Lingala',
        correctAnswer: 'Nauti...',
        correctAnswerFr: 'Nauti...'
      },
      {
        id: 'li-v1-2-5',
        type: 'multiple-choice',
        question: 'How do you say "How old are you?" in Lingala?',
        questionFr: 'Comment dit-on "Quel âge avez-vous?" en Lingala?',
        correctAnswer: 'Ozali na mbula boni?',
        correctAnswerFr: 'Ozali na mbula boni?',
        options: ['Ozali na mbula boni?', 'Loba malembe', 'Outi wapi?', 'Osalaka nini?']
      },
      {
        id: 'li-v1-2-6',
        type: 'type-answer',
        question: 'Type "I am ... years old" in Lingala',
        questionFr: 'Tapez "J\'ai ... ans" en Lingala',
        correctAnswer: 'Nazali na mbula...',
        correctAnswerFr: 'Nazali na mbula...'
      },
      {
        id: 'li-v1-2-7',
        type: 'multiple-choice',
        question: 'What is "Where do you live?" in Lingala?',
        questionFr: 'Comment dit-on "Où habitez-vous?" en Lingala?',
        correctAnswer: 'Ofandaka wapi?',
        correctAnswerFr: 'Ofandaka wapi?',
        options: ['Ofandaka wapi?', 'Nalobaka Lingala malamu te', 'Loba malembe', 'Outi wapi?']
      },
      {
        id: 'li-v1-2-8',
        type: 'type-answer',
        question: 'Type "I live in..." in Lingala',
        questionFr: 'Tapez "J\'habite à..." en Lingala',
        correctAnswer: 'Nafandaka na...',
        correctAnswerFr: 'Nafandaka na...'
      },
      {
        id: 'li-v1-2-9',
        type: 'multiple-choice',
        question: 'How do you say "What do you do?" in Lingala?',
        questionFr: 'Comment dit-on "Que faites-vous?" en Lingala?',
        correctAnswer: 'Osalaka nini?',
        correctAnswerFr: 'Osalaka nini?',
        options: ['Osalaka nini?', 'Ofandaka wapi?', 'Nalobaka Lingala malamu te', 'Loba malembe']
      },
      {
        id: 'li-v1-2-10',
        type: 'type-answer',
        question: 'Type "I am a student" in Lingala',
        questionFr: 'Tapez "Je suis étudiant" en Lingala',
        correctAnswer: 'Nazali moyekoli',
        correctAnswerFr: 'Nazali moyekoli'
      },
      {
        id: 'li-v1-2-11',
        type: 'multiple-choice',
        question: 'What is "I am learning Lingala" in Lingala?',
        questionFr: 'Comment dit-on "J\'apprends le Lingala" en Lingala?',
        correctAnswer: 'Nazali koyekola Lingala',
        correctAnswerFr: 'Nazali koyekola Lingala',
        options: ['Nazali koyekola Lingala', 'Nkombo na ngai...', 'Ofandaka wapi?', 'Nalobaka Lingala malamu te']
      },
      {
        id: 'li-v1-2-12',
        type: 'type-answer',
        question: 'Type "I speak a little Lingala" in Lingala',
        questionFr: 'Tapez "Je parle un peu Lingala" en Lingala',
        correctAnswer: 'Nalobaka Lingala moke',
        correctAnswerFr: 'Nalobaka Lingala moke'
      },
      {
        id: 'li-v1-2-13',
        type: 'multiple-choice',
        question: 'How do you say "I don\'t speak Lingala well" in Lingala?',
        questionFr: 'Comment dit-on "Je ne parle pas bien Lingala" en Lingala?',
        correctAnswer: 'Nalobaka Lingala malamu te',
        correctAnswerFr: 'Nalobaka Lingala malamu te',
        options: ['Nalobaka Lingala malamu te', 'Okoki koloba lisusu?', 'Nkombo na ngai...', 'Ofandaka wapi?']
      },
      {
        id: 'li-v1-2-14',
        type: 'type-answer',
        question: 'Type "Can you help me?" in Lingala',
        questionFr: 'Tapez "Pouvez-vous m\'aider?" en Lingala',
        correctAnswer: 'Okoki kosalisa ngai?',
        correctAnswerFr: 'Okoki kosalisa ngai?'
      },
      {
        id: 'li-v1-2-15',
        type: 'multiple-choice',
        question: 'What is "Of course" in Lingala?',
        questionFr: 'Comment dit-on "Bien sûr" en Lingala?',
        correctAnswer: 'Ya solo',
        correctAnswerFr: 'Ya solo',
        options: ['Ya solo', 'Nazali koyekola Lingala', 'Okoki koloba lisusu?', 'Nkombo na ngai...']
      },
      {
        id: 'li-v1-2-16',
        type: 'multiple-choice',
        question: 'How do you say "I need help" in Lingala?',
        questionFr: 'Comment dit-on "J\'ai besoin d\'aide" en Lingala?',
        correctAnswer: 'Nazali na mposa ya lisalisi',
        correctAnswerFr: 'Nazali na mposa ya lisalisi',
        options: ['Nazali na mposa ya lisalisi', 'Nasosoli', 'Nauti...', 'Osalaka nini?']
      },
      {
        id: 'li-v1-2-17',
        type: 'type-answer',
        question: 'Type "Can you repeat that?" in Lingala',
        questionFr: 'Tapez "Pouvez-vous répéter?" en Lingala',
        correctAnswer: 'Okoki koloba lisusu?',
        correctAnswerFr: 'Okoki koloba lisusu?'
      },
      {
        id: 'li-v1-2-18',
        type: 'multiple-choice',
        question: 'What is "Speak slowly" in Lingala?',
        questionFr: 'Comment dit-on "Parlez lentement" en Lingala?',
        correctAnswer: 'Loba malembe',
        correctAnswerFr: 'Loba malembe',
        options: ['Loba malembe', 'Nalobaka Lingala malamu te', 'Nasosoli', 'Nauti...']
      },
      {
        id: 'li-v1-2-19',
        type: 'type-answer',
        question: 'Type "I understand" in Lingala',
        questionFr: 'Tapez "Je comprends" en Lingala',
        correctAnswer: 'Nasosoli',
        correctAnswerFr: 'Nasosoli'
      },
      {
        id: 'li-v1-2-20',
        type: 'multiple-choice',
        question: 'How do you say "That\'s correct" in Lingala?',
        questionFr: 'Comment dit-on "C\'est correct" en Lingala?',
        correctAnswer: 'Ezali bongo',
        correctAnswerFr: 'Ezali bongo',
        options: ['Ezali bongo', 'Nafandaka na...', 'Nalobaka Lingala malamu te', 'Loba malembe']
      }
    ]
  }
];
