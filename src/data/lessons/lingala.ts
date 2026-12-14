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
  // >>> stage-2 (art/lessons/lingala_stage2.py)
  {
    "id": "ln-k2a-1",
    "stageId": "lingala-stage-2",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Oyei malamu! Arriving at Koko's compound",
    "titleFr": "Oyei malamu ! Arriver à la parcelle de Koko",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2a1-q1",
        "type": "multiple-choice",
        "question": "You reach Koko Ndombe's compound. He greets you at the gate. What does he say?",
        "questionFr": "Tu arrives à la parcelle de Koko Ndombe. Il t'accueille au portail. Que dit-il ?",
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
          "line": "Oyei malamu, mwana na ngai!",
          "wave": true,
          "reply": "Matondi, Koko!"
        }
      },
      {
        "id": "ln-k2a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Lopango\" mean?",
        "questionFr": "Que veut dire « Lopango » ?",
        "correctAnswer": "Compound, yard",
        "options": [
          "Come in",
          "Compound, yard",
          "Welcome",
          "Elder, old person"
        ],
        "correctAnswerFr": "Parcelle, cour",
        "optionsFr": [
          "Entre",
          "Parcelle, cour",
          "Bienvenue",
          "Ancien, vieillard"
        ],
        "explain": "\"Lopango\" = the family compound: houses around a yard, behind a wall.",
        "explainFr": "« Lopango » = la parcelle : des maisons autour d'une cour."
      },
      {
        "id": "ln-k2a1-q3",
        "type": "multiple-choice",
        "question": "What does \"Mobange\" mean?",
        "questionFr": "Que veut dire « Mobange » ?",
        "correctAnswer": "Elder, old person",
        "options": [
          "Elder, old person",
          "Guest, visitor",
          "Welcome",
          "Sit down"
        ],
        "correctAnswerFr": "Ancien, vieillard",
        "optionsFr": [
          "Ancien, vieillard",
          "Invité, visiteur",
          "Bienvenue",
          "Assieds-toi"
        ],
        "explain": "\"Mobange\" = Elder, old person.",
        "explainFr": "« Mobange » = Ancien, vieillard."
      },
      {
        "id": "ln-k2a1-q4",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Oyei malamu. Fanda.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Oyei malamu. Fanda. »",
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
          "line": "Oyei malamu. Fanda.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2a1-q5",
        "type": "multiple-choice",
        "question": "What does \"Oyei malamu\" mean?",
        "questionFr": "Que veut dire « Oyei malamu » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Come in",
          "Sit down",
          "Guest, visitor",
          "Welcome"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Entre",
          "Assieds-toi",
          "Invité, visiteur",
          "Bienvenue"
        ],
        "explain": "\"Oyei malamu\" = Welcome.",
        "explainFr": "« Oyei malamu » = Bienvenue."
      },
      {
        "id": "ln-k2a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Fanda\" mean?",
        "questionFr": "Que veut dire « Fanda » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Sit down",
          "Guest, visitor",
          "Compound, yard",
          "Welcome"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Assieds-toi",
          "Invité, visiteur",
          "Parcelle, cour",
          "Bienvenue"
        ],
        "explain": "\"Fanda\" = sit, stay, live.",
        "explainFr": "« Fanda » = s'asseoir, rester, habiter."
      },
      {
        "id": "ln-k2a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Mopaya\" mean?",
        "questionFr": "Que veut dire « Mopaya » ?",
        "correctAnswer": "Guest, visitor",
        "options": [
          "Sit down",
          "Come in",
          "Guest, visitor",
          "Compound, yard"
        ],
        "correctAnswerFr": "Invité, visiteur",
        "optionsFr": [
          "Assieds-toi",
          "Entre",
          "Invité, visiteur",
          "Parcelle, cour"
        ],
        "explain": "\"Mopaya\" = Guest, visitor.",
        "explainFr": "« Mopaya » = Invité, visiteur."
      },
      {
        "id": "ln-k2a1-q8",
        "type": "multiple-choice",
        "question": "A guest sits down in a Congolese home. What comes first?",
        "questionFr": "Un invité s'assoit dans une maison congolaise. Que vient-il en premier ?",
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
        "explain": "The host offers water first, then asks \"Sango nini?\" = what news (why have you come)?",
        "explainFr": "L'hôte offre d'abord de l'eau, puis demande « Sango nini ? » = quelles nouvelles (pourquoi viens-tu) ?"
      },
      {
        "id": "ln-k2a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Kota\" mean?",
        "questionFr": "Que veut dire « Kota » ?",
        "correctAnswer": "Come in",
        "options": [
          "Compound, yard",
          "Elder, old person",
          "Come in",
          "Welcome"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Parcelle, cour",
          "Ancien, vieillard",
          "Entre",
          "Bienvenue"
        ],
        "explain": "\"Kota\" = Come in.",
        "explainFr": "« Kota » = Entre."
      },
      {
        "id": "ln-k2a1-q10",
        "type": "type-answer",
        "question": "Type \"Compound, yard\" in Lingala",
        "questionFr": "Écris « Parcelle, cour » en lingala",
        "correctAnswer": "Lopango",
        "explain": "\"Lopango\" = the family compound: houses around a yard, behind a wall.",
        "explainFr": "« Lopango » = la parcelle : des maisons autour d'une cour."
      },
      {
        "id": "ln-k2a1-q11",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Mema mai mpo na mopaya.\"",
        "questionFr": "Fais ce que dit Esengo : « Mema mai mpo na mopaya. »",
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
        "explain": "\"Mpo na mopaya\" = for the guest.",
        "explainFr": "« Mpo na mopaya » = pour l'invité.",
        "act": {
          "scene": "obi",
          "line": "Mema mai mpo na mopaya.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2a1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Lingala?",
        "questionFr": "Comment dit-on « Assieds-toi » en lingala ?",
        "correctAnswer": "Fanda",
        "options": [
          "Mopaya",
          "Fanda",
          "Lopango",
          "Mobange"
        ],
        "explain": "\"Fanda\" = sit, stay, live.",
        "explainFr": "« Fanda » = s'asseoir, rester, habiter."
      },
      {
        "id": "ln-k2a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Compound, yard\" in Lingala?",
        "questionFr": "Comment dit-on « Parcelle, cour » en lingala ?",
        "correctAnswer": "Lopango",
        "options": [
          "Lopango",
          "Mopaya",
          "Kota",
          "Mobange"
        ],
        "explain": "\"Lopango\" = the family compound: houses around a yard, behind a wall.",
        "explainFr": "« Lopango » = la parcelle : des maisons autour d'une cour."
      },
      {
        "id": "ln-k2a1-q14",
        "type": "multiple-choice",
        "question": "Koko says \"Kota!\" at the gate. What does he mean?",
        "questionFr": "Koko dit « Kota ! » au portail. Que veut-il dire ?",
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
          "line": "Kota!",
          "wave": true
        }
      },
      {
        "id": "ln-k2a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Come in\" in Lingala?",
        "questionFr": "Comment dit-on « Entre » en lingala ?",
        "correctAnswer": "Kota",
        "options": [
          "Mobange",
          "Mopaya",
          "Fanda",
          "Kota"
        ],
        "explain": "\"Kota\" = Come in.",
        "explainFr": "« Kota » = Entre."
      },
      {
        "id": "ln-k2a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, old person\" in Lingala?",
        "questionFr": "Comment dit-on « Ancien, vieillard » en lingala ?",
        "correctAnswer": "Mobange",
        "options": [
          "Fanda",
          "Mobange",
          "Mopaya",
          "Kota"
        ],
        "explain": "\"Mobange\" = Elder, old person.",
        "explainFr": "« Mobange » = Ancien, vieillard."
      },
      {
        "id": "ln-k2a1-q17",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Yaka awa, mopaya.\"",
        "questionFr": "Fais ce que dit Esengo : « Yaka awa, mopaya. »",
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
        "explain": "Esengo calls the guest over: you!",
        "explainFr": "Esengo appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "Yaka awa, mopaya.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2a1-q18",
        "type": "type-answer",
        "question": "Type \"Elder, old person\" in Lingala",
        "questionFr": "Écris « Ancien, vieillard » en lingala",
        "correctAnswer": "Mobange",
        "explain": "\"Mobange\" = Elder, old person.",
        "explainFr": "« Mobange » = Ancien, vieillard."
      },
      {
        "id": "ln-k2a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Lingala?",
        "questionFr": "Comment dit-on « Bienvenue » en lingala ?",
        "correctAnswer": "Oyei malamu",
        "options": [
          "Mobange",
          "Mopaya",
          "Lopango",
          "Oyei malamu"
        ],
        "explain": "\"Oyei malamu\" = Welcome.",
        "explainFr": "« Oyei malamu » = Bienvenue."
      },
      {
        "id": "ln-k2a1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, visitor\" in Lingala?",
        "questionFr": "Comment dit-on « Invité, visiteur » en lingala ?",
        "correctAnswer": "Mopaya",
        "options": [
          "Fanda",
          "Oyei malamu",
          "Mopaya",
          "Kota"
        ],
        "explain": "\"Mopaya\" = Guest, visitor.",
        "explainFr": "« Mopaya » = Invité, visiteur."
      }
    ]
  },
  {
    "id": "ln-k2a-2",
    "stageId": "lingala-stage-2",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Palado na Matondi: please and thank you",
    "titleFr": "Palado na Matondi : s'il te plaît et merci",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2a2-q1",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Palado, pesa ngai mai, mwana na ngai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Palado, pesa ngai mai, mwana na ngai. »",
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
        "explain": "\"Pesa ngai mai\" = give me water: the elder asks politely.",
        "explainFr": "« Pesa ngai mai » = donne-moi de l'eau : l'ancien demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Palado, pesa ngai mai, mwana na ngai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Nabondeli yo\" mean?",
        "questionFr": "Que veut dire « Nabondeli yo » ?",
        "correctAnswer": "Please, I beg you",
        "options": [
          "Please, I beg you",
          "Take",
          "No problem, you're welcome",
          "Thank you very much"
        ],
        "correctAnswerFr": "Je t'en prie",
        "optionsFr": [
          "Je t'en prie",
          "Prends",
          "Pas de problème, de rien",
          "Merci beaucoup"
        ],
        "explain": "\"Nabondeli yo\" = I beg you: a very polite please.",
        "explainFr": "« Nabondeli yo » = je t'en prie : un s'il te plaît très poli."
      },
      {
        "id": "ln-k2a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Matondi mingi\" mean?",
        "questionFr": "Que veut dire « Matondi mingi » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Thank you very much",
          "Bring me",
          "Yam, tuber",
          "Please, I beg you"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Merci beaucoup",
          "Apporte-moi",
          "Igname, tubercule",
          "Je t'en prie"
        ],
        "explain": "\"Matondi mingi\" = Thank you very much.",
        "explainFr": "« Matondi mingi » = Merci beaucoup."
      },
      {
        "id": "ln-k2a2-q4",
        "type": "multiple-choice",
        "question": "What does \"Likambo te\" mean?",
        "questionFr": "Que veut dire « Likambo te » ?",
        "correctAnswer": "No problem, you're welcome",
        "options": [
          "Take",
          "No problem, you're welcome",
          "Yam, tuber",
          "Please, I beg you"
        ],
        "correctAnswerFr": "Pas de problème, de rien",
        "optionsFr": [
          "Prends",
          "Pas de problème, de rien",
          "Igname, tubercule",
          "Je t'en prie"
        ],
        "explain": "\"Likambo te\" = No problem, you're welcome.",
        "explainFr": "« Likambo te » = Pas de problème, de rien."
      },
      {
        "id": "ln-k2a2-q5",
        "type": "multiple-choice",
        "question": "Koko says \"Matondi mingi!\" What do you answer?",
        "questionFr": "Koko dit « Matondi mingi ! » Que réponds-tu ?",
        "correctAnswer": "Likambo te",
        "options": [
          "Likambo te",
          "Oyei malamu",
          "Fanda",
          "Limbisa ngai"
        ],
        "talk": {
          "who": "elder",
          "line": "Matondi mingi!",
          "wave": true,
          "reply": "Likambo te, Koko!"
        }
      },
      {
        "id": "ln-k2a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Mbala\" mean?",
        "questionFr": "Que veut dire « Mbala » ?",
        "correctAnswer": "Yam, tuber",
        "options": [
          "No problem, you're welcome",
          "Thank you very much",
          "Yam, tuber",
          "Take"
        ],
        "correctAnswerFr": "Igname, tubercule",
        "optionsFr": [
          "Pas de problème, de rien",
          "Merci beaucoup",
          "Igname, tubercule",
          "Prends"
        ],
        "explain": "\"Mbala\" = a tuber: yam, also cassava root.",
        "explainFr": "« Mbala » = un tubercule : igname, aussi manioc."
      },
      {
        "id": "ln-k2a2-q7",
        "type": "multiple-choice",
        "question": "What does \"Memela ngai\" mean?",
        "questionFr": "Que veut dire « Memela ngai » ?",
        "correctAnswer": "Bring me",
        "options": [
          "Thank you very much",
          "No problem, you're welcome",
          "Bring me",
          "Yam, tuber"
        ],
        "correctAnswerFr": "Apporte-moi",
        "optionsFr": [
          "Merci beaucoup",
          "Pas de problème, de rien",
          "Apporte-moi",
          "Igname, tubercule"
        ],
        "explain": "\"Memela ngai\" = Bring me.",
        "explainFr": "« Memela ngai » = Apporte-moi."
      },
      {
        "id": "ln-k2a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Zwa\" mean?",
        "questionFr": "Que veut dire « Zwa » ?",
        "correctAnswer": "Take",
        "options": [
          "Take",
          "Bring me",
          "Yam, tuber",
          "Please, I beg you"
        ],
        "correctAnswerFr": "Prends",
        "optionsFr": [
          "Prends",
          "Apporte-moi",
          "Igname, tubercule",
          "Je t'en prie"
        ],
        "explain": "\"Zwa\" = Take.",
        "explainFr": "« Zwa » = Prends."
      },
      {
        "id": "ln-k2a2-q9",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Palado, memela ngai mbala.\"",
        "questionFr": "Fais ce que dit Esengo : « Palado, memela ngai mbala. »",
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
        "explain": "\"Memela ngai mbala\" = bring me the yam.",
        "explainFr": "« Memela ngai mbala » = apporte-moi l'igname.",
        "act": {
          "scene": "obi",
          "line": "Palado, memela ngai mbala.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2a2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"No problem, you're welcome\" in Lingala?",
        "questionFr": "Comment dit-on « Pas de problème, de rien » en lingala ?",
        "correctAnswer": "Likambo te",
        "options": [
          "Memela ngai",
          "Zwa",
          "Matondi mingi",
          "Likambo te"
        ],
        "explain": "\"Likambo te\" = No problem, you're welcome.",
        "explainFr": "« Likambo te » = Pas de problème, de rien."
      },
      {
        "id": "ln-k2a2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Yam, tuber\" in Lingala?",
        "questionFr": "Comment dit-on « Igname, tubercule » en lingala ?",
        "correctAnswer": "Mbala",
        "options": [
          "Memela ngai",
          "Matondi mingi",
          "Mbala",
          "Likambo te"
        ],
        "explain": "\"Mbala\" = a tuber: yam, also cassava root.",
        "explainFr": "« Mbala » = un tubercule : igname, aussi manioc."
      },
      {
        "id": "ln-k2a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Lingala?",
        "questionFr": "Comment dit-on « Merci beaucoup » en lingala ?",
        "correctAnswer": "Matondi mingi",
        "options": [
          "Likambo te",
          "Matondi mingi",
          "Nabondeli yo",
          "Memela ngai"
        ],
        "explain": "\"Matondi mingi\" = Thank you very much.",
        "explainFr": "« Matondi mingi » = Merci beaucoup."
      },
      {
        "id": "ln-k2a2-q13",
        "type": "multiple-choice",
        "question": "Kiese hands you a yam: \"Zwa!\" What does he mean?",
        "questionFr": "Kiese te tend une igname : « Zwa ! » Que veut-il dire ?",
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
          "line": "Zwa!",
          "reply": "Matondi!"
        }
      },
      {
        "id": "ln-k2a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Please, I beg you\" in Lingala?",
        "questionFr": "Comment dit-on « Je t'en prie » en lingala ?",
        "correctAnswer": "Nabondeli yo",
        "options": [
          "Zwa",
          "Nabondeli yo",
          "Mbala",
          "Memela ngai"
        ],
        "explain": "\"Nabondeli yo\" = I beg you: a very polite please.",
        "explainFr": "« Nabondeli yo » = je t'en prie : un s'il te plaît très poli."
      },
      {
        "id": "ln-k2a2-q15",
        "type": "type-answer",
        "question": "Type \"No problem, you're welcome\" in Lingala",
        "questionFr": "Écris « Pas de problème, de rien » en lingala",
        "correctAnswer": "Likambo te",
        "explain": "\"Likambo te\" = No problem, you're welcome.",
        "explainFr": "« Likambo te » = Pas de problème, de rien."
      },
      {
        "id": "ln-k2a2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Take\" in Lingala?",
        "questionFr": "Comment dit-on « Prends » en lingala ?",
        "correctAnswer": "Zwa",
        "options": [
          "Nabondeli yo",
          "Likambo te",
          "Mbala",
          "Zwa"
        ],
        "explain": "\"Zwa\" = Take.",
        "explainFr": "« Zwa » = Prends."
      },
      {
        "id": "ln-k2a2-q17",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Nabondeli yo, zwa kitunga na ngai.\"",
        "questionFr": "Fais ce que dit Esengo : « Nabondeli yo, zwa kitunga na ngai. »",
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
          "line": "Nabondeli yo, zwa kitunga na ngai.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Bring me\" in Lingala?",
        "questionFr": "Comment dit-on « Apporte-moi » en lingala ?",
        "correctAnswer": "Memela ngai",
        "options": [
          "Matondi mingi",
          "Mbala",
          "Likambo te",
          "Memela ngai"
        ],
        "explain": "\"Memela ngai\" = Bring me.",
        "explainFr": "« Memela ngai » = Apporte-moi."
      },
      {
        "id": "ln-k2a2-q19",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Lingala",
        "questionFr": "Écris « Merci beaucoup » en lingala",
        "correctAnswer": "Matondi mingi",
        "explain": "\"Matondi mingi\" = Thank you very much.",
        "explainFr": "« Matondi mingi » = Merci beaucoup."
      },
      {
        "id": "ln-k2a2-q20",
        "type": "type-answer",
        "question": "Type \"Please, I beg you\" in Lingala",
        "questionFr": "Écris « Je t'en prie » en lingala",
        "correctAnswer": "Nabondeli yo",
        "explain": "\"Nabondeli yo\" = I beg you: a very polite please.",
        "explainFr": "« Nabondeli yo » = je t'en prie : un s'il te plaît très poli."
      }
    ]
  },
  {
    "id": "ln-k2a-3",
    "stageId": "lingala-stage-2",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Limbisa ngai! Saying sorry",
    "titleFr": "Limbisa ngai ! Demander pardon",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2a3-q1",
        "type": "multiple-choice",
        "question": "What does \"Limbisa ngai\" mean?",
        "questionFr": "Que veut dire « Limbisa ngai » ?",
        "correctAnswer": "Sorry, forgive me",
        "options": [
          "So sorry",
          "Sorry, forgive me",
          "Leave it, never mind",
          "Pain, hardship"
        ],
        "correctAnswerFr": "Pardon, pardonne-moi",
        "optionsFr": [
          "Vraiment désolé",
          "Pardon, pardonne-moi",
          "Laisse, ce n'est rien",
          "Douleur, peine"
        ],
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      },
      {
        "id": "ln-k2a3-q2",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Kitunga ekweyi! Palado, lokota yango.\"",
        "questionFr": "Fais ce que dit Esengo : « Kitunga ekweyi! Palado, lokota yango. »",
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
        "explain": "\"Ekweyi\" = it fell; \"lokota yango\" = pick it up.",
        "explainFr": "« Ekweyi » = c'est tombé ; « lokota yango » = ramasse-le.",
        "act": {
          "scene": "obi",
          "line": "Kitunga ekweyi! Palado, lokota yango.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Nabungi\" mean?",
        "questionFr": "Que veut dire « Nabungi » ?",
        "correctAnswer": "I made a mistake",
        "options": [
          "I made a mistake",
          "Sorry, forgive me",
          "So sorry",
          "It fell"
        ],
        "correctAnswerFr": "Je me suis trompé",
        "optionsFr": [
          "Je me suis trompé",
          "Pardon, pardonne-moi",
          "Vraiment désolé",
          "Ça est tombé"
        ],
        "explain": "\"Na-bungi\" = I got it wrong, I am lost.",
        "explainFr": "« Na-bungi » = je me suis trompé, je suis perdu."
      },
      {
        "id": "ln-k2a3-q4",
        "type": "multiple-choice",
        "question": "What does \"Ekweyi\" mean?",
        "questionFr": "Que veut dire « Ekweyi » ?",
        "correctAnswer": "It fell",
        "options": [
          "So sorry",
          "Leave it, never mind",
          "Pain, hardship",
          "It fell"
        ],
        "correctAnswerFr": "Ça est tombé",
        "optionsFr": [
          "Vraiment désolé",
          "Laisse, ce n'est rien",
          "Douleur, peine",
          "Ça est tombé"
        ],
        "explain": "\"Ekweyi\" = It fell.",
        "explainFr": "« Ekweyi » = Ça est tombé."
      },
      {
        "id": "ln-k2a3-q5",
        "type": "multiple-choice",
        "question": "You knock over Koko's cup. What do you say?",
        "questionFr": "Tu renverses la tasse de Koko. Que dis-tu ?",
        "correctAnswer": "Limbisa ngai, Koko",
        "options": [
          "Limbisa ngai, Koko",
          "Mawa mingi, Koko",
          "Oyei malamu, Koko",
          "Kota, Koko"
        ],
        "explain": "Your own mistake: \"Limbisa ngai\" = forgive me. \"Mawa\" is for someone else's pain.",
        "explainFr": "Ta propre erreur : « Limbisa ngai » = pardonne-moi. « Mawa » est pour la peine d'un autre."
      },
      {
        "id": "ln-k2a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Pasi\" mean?",
        "questionFr": "Que veut dire « Pasi » ?",
        "correctAnswer": "Pain, hardship",
        "options": [
          "Leave it, never mind",
          "Pain, hardship",
          "Sorry, forgive me",
          "It fell"
        ],
        "correctAnswerFr": "Douleur, peine",
        "optionsFr": [
          "Laisse, ce n'est rien",
          "Douleur, peine",
          "Pardon, pardonne-moi",
          "Ça est tombé"
        ],
        "explain": "\"Pasi\" = Pain, hardship.",
        "explainFr": "« Pasi » = Douleur, peine."
      },
      {
        "id": "ln-k2a3-q7",
        "type": "multiple-choice",
        "question": "What does \"Tika\" mean?",
        "questionFr": "Que veut dire « Tika » ?",
        "correctAnswer": "Leave it, never mind",
        "options": [
          "Pain, hardship",
          "Leave it, never mind",
          "So sorry",
          "Sorry, forgive me"
        ],
        "correctAnswerFr": "Laisse, ce n'est rien",
        "optionsFr": [
          "Douleur, peine",
          "Laisse, ce n'est rien",
          "Vraiment désolé",
          "Pardon, pardonne-moi"
        ],
        "explain": "\"Tika\" = Leave it, never mind.",
        "explainFr": "« Tika » = Laisse, ce n'est rien."
      },
      {
        "id": "ln-k2a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Mawa mingi\" mean?",
        "questionFr": "Que veut dire « Mawa mingi » ?",
        "correctAnswer": "So sorry",
        "options": [
          "Leave it, never mind",
          "So sorry",
          "Sorry, forgive me",
          "I made a mistake"
        ],
        "correctAnswerFr": "Vraiment désolé",
        "optionsFr": [
          "Laisse, ce n'est rien",
          "Vraiment désolé",
          "Pardon, pardonne-moi",
          "Je me suis trompé"
        ],
        "explain": "\"Mawa mingi\" = So sorry.",
        "explainFr": "« Mawa mingi » = Vraiment désolé."
      },
      {
        "id": "ln-k2a3-q9",
        "type": "multiple-choice",
        "question": "Koko answers \"Tika, likambo te.\" What does he mean?",
        "questionFr": "Koko répond « Tika, likambo te. » Que veut-il dire ?",
        "correctAnswer": "Never mind, no problem",
        "options": [
          "Never mind, no problem",
          "Go home now",
          "Pay for the cup",
          "Say it again"
        ],
        "correctAnswerFr": "Laisse, pas de problème",
        "optionsFr": [
          "Laisse, pas de problème",
          "Rentre maintenant",
          "Paie la tasse",
          "Répète"
        ],
        "talk": {
          "who": "elder",
          "line": "Tika, likambo te."
        }
      },
      {
        "id": "ln-k2a3-q10",
        "type": "type-answer",
        "question": "Type \"Sorry, forgive me\" in Lingala",
        "questionFr": "Écris « Pardon, pardonne-moi » en lingala",
        "correctAnswer": "Limbisa ngai",
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      },
      {
        "id": "ln-k2a3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry\" in Lingala?",
        "questionFr": "Comment dit-on « Vraiment désolé » en lingala ?",
        "correctAnswer": "Mawa mingi",
        "options": [
          "Nabungi",
          "Mawa mingi",
          "Pasi",
          "Ekweyi"
        ],
        "explain": "\"Mawa mingi\" = So sorry.",
        "explainFr": "« Mawa mingi » = Vraiment désolé."
      },
      {
        "id": "ln-k2a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Lingala?",
        "questionFr": "Comment dit-on « Je me suis trompé » en lingala ?",
        "correctAnswer": "Nabungi",
        "options": [
          "Ekweyi",
          "Pasi",
          "Nabungi",
          "Limbisa ngai"
        ],
        "explain": "\"Na-bungi\" = I got it wrong, I am lost.",
        "explainFr": "« Na-bungi » = je me suis trompé, je suis perdu."
      },
      {
        "id": "ln-k2a3-q13",
        "type": "multiple-choice",
        "question": "You gave the wrong answer. What do you say?",
        "questionFr": "Tu as donné la mauvaise réponse. Que dis-tu ?",
        "correctAnswer": "Nabungi",
        "options": [
          "Nabungi",
          "Ekweyi",
          "Kota",
          "Zwa"
        ]
      },
      {
        "id": "ln-k2a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"It fell\" in Lingala?",
        "questionFr": "Comment dit-on « Ça est tombé » en lingala ?",
        "correctAnswer": "Ekweyi",
        "options": [
          "Mawa mingi",
          "Tika",
          "Pasi",
          "Ekweyi"
        ],
        "explain": "\"Ekweyi\" = It fell.",
        "explainFr": "« Ekweyi » = Ça est tombé."
      },
      {
        "id": "ln-k2a3-q15",
        "type": "type-answer",
        "question": "Type \"It fell\" in Lingala",
        "questionFr": "Écris « Ça est tombé » en lingala",
        "correctAnswer": "Ekweyi",
        "explain": "\"Ekweyi\" = It fell.",
        "explainFr": "« Ekweyi » = Ça est tombé."
      },
      {
        "id": "ln-k2a3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry, forgive me\" in Lingala?",
        "questionFr": "Comment dit-on « Pardon, pardonne-moi » en lingala ?",
        "correctAnswer": "Limbisa ngai",
        "options": [
          "Ekweyi",
          "Limbisa ngai",
          "Nabungi",
          "Tika"
        ],
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      },
      {
        "id": "ln-k2a3-q17",
        "type": "multiple-choice",
        "question": "Esengo cut her finger in the kitchen. What do you say?",
        "questionFr": "Esengo s'est coupé le doigt à la cuisine. Que dis-tu ?",
        "correctAnswer": "Mawa mingi",
        "options": [
          "Mawa mingi",
          "Nabungi",
          "Likambo te",
          "Kota"
        ],
        "talk": {
          "who": "ada",
          "line": "Pasi!",
          "reply": "Mawa mingi!"
        }
      },
      {
        "id": "ln-k2a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Leave it, never mind\" in Lingala?",
        "questionFr": "Comment dit-on « Laisse, ce n'est rien » en lingala ?",
        "correctAnswer": "Tika",
        "options": [
          "Pasi",
          "Nabungi",
          "Tika",
          "Limbisa ngai"
        ],
        "explain": "\"Tika\" = Leave it, never mind.",
        "explainFr": "« Tika » = Laisse, ce n'est rien."
      },
      {
        "id": "ln-k2a3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Pain, hardship\" in Lingala?",
        "questionFr": "Comment dit-on « Douleur, peine » en lingala ?",
        "correctAnswer": "Pasi",
        "options": [
          "Pasi",
          "Ekweyi",
          "Nabungi",
          "Mawa mingi"
        ],
        "explain": "\"Pasi\" = Pain, hardship.",
        "explainFr": "« Pasi » = Douleur, peine."
      },
      {
        "id": "ln-k2a3-q20",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Lingala",
        "questionFr": "Écris « Je me suis trompé » en lingala",
        "correctAnswer": "Nabungi",
        "explain": "\"Na-bungi\" = I got it wrong, I am lost.",
        "explainFr": "« Na-bungi » = je me suis trompé, je suis perdu."
      }
    ]
  },
  {
    "id": "ln-k2a-4",
    "stageId": "lingala-stage-2",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Yaka! Kende! Fiston's mbonda and the ndombolo",
    "titleFr": "Yaka ! Kende ! Le mbonda de Fiston et le ndombolo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2a4-q1",
        "type": "multiple-choice",
        "question": "Fiston beats the mbonda and calls \"Tobina!\" What does he want?",
        "questionFr": "Fiston frappe le mbonda et crie « Tobina ! » Que veut-il ?",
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
        "explain": "\"To-bina\" = let us dance. Kinshasa is famous for its music: Congolese rumba is on the UNESCO heritage list.",
        "explainFr": "« To-bina » = dansons. Kinshasa est célèbre pour sa musique : la rumba congolaise est au patrimoine de l'UNESCO."
      },
      {
        "id": "ln-k2a4-q2",
        "type": "multiple-choice",
        "question": "What does \"Mbonda\" mean?",
        "questionFr": "Que veut dire « Mbonda » ?",
        "correctAnswer": "Drum",
        "options": [
          "Dance",
          "Drum",
          "Stand up",
          "Go"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "Danse",
          "Tambour",
          "Lève-toi",
          "Va"
        ],
        "explain": "\"Mbonda\" = Drum.",
        "explainFr": "« Mbonda » = Tambour."
      },
      {
        "id": "ln-k2a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Bina\" mean?",
        "questionFr": "Que veut dire « Bina » ?",
        "correctAnswer": "Dance",
        "options": [
          "Dance",
          "Stand up",
          "Go",
          "Ndombolo dance"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Danse",
          "Lève-toi",
          "Va",
          "Danse ndombolo"
        ],
        "explain": "\"Bina\" = dance! \"Tobina\" = let's dance.",
        "explainFr": "« Bina » = danse ! « Tobina » = dansons."
      },
      {
        "id": "ln-k2a4-q4",
        "type": "multiple-choice",
        "question": "Do what Fiston says: \"Telema!\"",
        "questionFr": "Fais ce que dit Fiston : « Telema! »",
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
        "explain": "\"Telema\" = stand up.",
        "explainFr": "« Telema » = lève-toi.",
        "act": {
          "scene": "obi",
          "line": "Telema!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "ln-k2a4-q5",
        "type": "multiple-choice",
        "question": "What does \"Ndombolo\" mean?",
        "questionFr": "Que veut dire « Ndombolo » ?",
        "correctAnswer": "Ndombolo dance",
        "options": [
          "Stand up",
          "Ndombolo dance",
          "Music",
          "Dance"
        ],
        "correctAnswerFr": "Danse ndombolo",
        "optionsFr": [
          "Lève-toi",
          "Danse ndombolo",
          "Musique",
          "Danse"
        ],
        "explain": "\"Ndombolo\" = the fast Congolese dance: hips and shoulders move with the guitar.",
        "explainFr": "« Ndombolo » = la danse congolaise rapide : les hanches et les épaules suivent la guitare."
      },
      {
        "id": "ln-k2a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Miziki\" mean?",
        "questionFr": "Que veut dire « Miziki » ?",
        "correctAnswer": "Music",
        "options": [
          "Music",
          "Drum",
          "Go",
          "Dance"
        ],
        "correctAnswerFr": "Musique",
        "optionsFr": [
          "Musique",
          "Tambour",
          "Va",
          "Danse"
        ],
        "explain": "\"Miziki\" = Music.",
        "explainFr": "« Miziki » = Musique."
      },
      {
        "id": "ln-k2a4-q7",
        "type": "multiple-choice",
        "question": "Do what Fiston says: \"Yaka awa!\"",
        "questionFr": "Fais ce que dit Fiston : « Yaka awa! »",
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
        "explain": "\"Yaka awa\" = come here.",
        "explainFr": "« Yaka awa » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Yaka awa!",
          "npc": "obinna"
        }
      },
      {
        "id": "ln-k2a4-q8",
        "type": "multiple-choice",
        "question": "What does \"Telema\" mean?",
        "questionFr": "Que veut dire « Telema » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Come",
          "Stand up",
          "Go",
          "Dance"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Viens",
          "Lève-toi",
          "Va",
          "Danse"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      },
      {
        "id": "ln-k2a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Yaka\" mean?",
        "questionFr": "Que veut dire « Yaka » ?",
        "correctAnswer": "Come",
        "options": [
          "Go",
          "Stand up",
          "Come",
          "Music"
        ],
        "correctAnswerFr": "Viens",
        "optionsFr": [
          "Va",
          "Lève-toi",
          "Viens",
          "Musique"
        ],
        "explain": "\"Yaka\" = Come.",
        "explainFr": "« Yaka » = Viens."
      },
      {
        "id": "ln-k2a4-q10",
        "type": "multiple-choice",
        "question": "Do what Fiston says: \"Kende na loboko ya mobali!\"",
        "questionFr": "Fais ce que dit Fiston : « Kende na loboko ya mobali! »",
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
        "explain": "\"Loboko ya mobali\" = the right.",
        "explainFr": "« Loboko ya mobali » = la droite.",
        "act": {
          "scene": "obi",
          "line": "Kende na loboko ya mobali!",
          "npc": "obinna"
        }
      },
      {
        "id": "ln-k2a4-q11",
        "type": "multiple-choice",
        "question": "What does \"Kende\" mean?",
        "questionFr": "Que veut dire « Kende » ?",
        "correctAnswer": "Go",
        "options": [
          "Go",
          "Come",
          "Ndombolo dance",
          "Dance"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "Va",
          "Viens",
          "Danse ndombolo",
          "Danse"
        ],
        "explain": "\"Kende\" = Go.",
        "explainFr": "« Kende » = Va."
      },
      {
        "id": "ln-k2a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Lingala?",
        "questionFr": "Comment dit-on « Lève-toi » en lingala ?",
        "correctAnswer": "Telema",
        "options": [
          "Ndombolo",
          "Telema",
          "Yaka",
          "Miziki"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      },
      {
        "id": "ln-k2a4-q13",
        "type": "multiple-choice",
        "question": "Do what Fiston says: \"Kende na loboko ya mwasi!\"",
        "questionFr": "Fais ce que dit Fiston : « Kende na loboko ya mwasi! »",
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
        "explain": "\"Loboko ya mwasi\" = the left.",
        "explainFr": "« Loboko ya mwasi » = la gauche.",
        "act": {
          "scene": "obi",
          "line": "Kende na loboko ya mwasi!",
          "npc": "obinna"
        }
      },
      {
        "id": "ln-k2a4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Dance\" in Lingala?",
        "questionFr": "Comment dit-on « Danse » en lingala ?",
        "correctAnswer": "Bina",
        "options": [
          "Bina",
          "Mbonda",
          "Ndombolo",
          "Miziki"
        ],
        "explain": "\"Bina\" = dance! \"Tobina\" = let's dance.",
        "explainFr": "« Bina » = danse ! « Tobina » = dansons."
      },
      {
        "id": "ln-k2a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Ndombolo dance\" in Lingala?",
        "questionFr": "Comment dit-on « Danse ndombolo » en lingala ?",
        "correctAnswer": "Ndombolo",
        "options": [
          "Telema",
          "Bina",
          "Kende",
          "Ndombolo"
        ],
        "explain": "\"Ndombolo\" = the fast Congolese dance: hips and shoulders move with the guitar.",
        "explainFr": "« Ndombolo » = la danse congolaise rapide : les hanches et les épaules suivent la guitare."
      },
      {
        "id": "ln-k2a4-q16",
        "type": "multiple-choice",
        "question": "Do what Fiston says: \"Bina ndombolo!\"",
        "questionFr": "Fais ce que dit Fiston : « Bina ndombolo! »",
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
        "explain": "\"Bina ndombolo!\" = dance the ndombolo!",
        "explainFr": "« Bina ndombolo ! » = danse le ndombolo !",
        "act": {
          "scene": "obi",
          "line": "Bina ndombolo!",
          "npc": "obinna"
        }
      },
      {
        "id": "ln-k2a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Music\" in Lingala?",
        "questionFr": "Comment dit-on « Musique » en lingala ?",
        "correctAnswer": "Miziki",
        "options": [
          "Telema",
          "Miziki",
          "Kende",
          "Mbonda"
        ],
        "explain": "\"Miziki\" = Music.",
        "explainFr": "« Miziki » = Musique."
      },
      {
        "id": "ln-k2a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Drum\" in Lingala?",
        "questionFr": "Comment dit-on « Tambour » en lingala ?",
        "correctAnswer": "Mbonda",
        "options": [
          "Telema",
          "Bina",
          "Mbonda",
          "Kende"
        ],
        "explain": "\"Mbonda\" = Drum.",
        "explainFr": "« Mbonda » = Tambour."
      },
      {
        "id": "ln-k2a4-q19",
        "type": "multiple-choice",
        "question": "Do what Fiston says: \"Malamu! Sikoyo fanda.\"",
        "questionFr": "Fais ce que dit Fiston : « Malamu! Sikoyo fanda. »",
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
        "explain": "\"Sikoyo\" = now.",
        "explainFr": "« Sikoyo » = maintenant.",
        "act": {
          "scene": "obi",
          "line": "Malamu! Sikoyo fanda.",
          "npc": "obinna"
        }
      },
      {
        "id": "ln-k2a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Come\" in Lingala?",
        "questionFr": "Comment dit-on « Viens » en lingala ?",
        "correctAnswer": "Yaka",
        "options": [
          "Kende",
          "Miziki",
          "Yaka",
          "Bina"
        ],
        "explain": "\"Yaka\" = Come.",
        "explainFr": "« Yaka » = Viens."
      }
    ]
  },
  {
    "id": "ln-k2a-5",
    "stageId": "lingala-stage-2",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the compound chest",
    "titleFr": "Révision : le coffre de la parcelle",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2a5-q1",
        "type": "multiple-choice",
        "question": "What does \"Memela ngai\" mean?",
        "questionFr": "Que veut dire « Memela ngai » ?",
        "correctAnswer": "Bring me",
        "options": [
          "Thank you very much",
          "No problem, you're welcome",
          "Bring me",
          "Yam, tuber"
        ],
        "correctAnswerFr": "Apporte-moi",
        "optionsFr": [
          "Merci beaucoup",
          "Pas de problème, de rien",
          "Apporte-moi",
          "Igname, tubercule"
        ],
        "explain": "\"Memela ngai\" = Bring me.",
        "explainFr": "« Memela ngai » = Apporte-moi."
      },
      {
        "id": "ln-k2a5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Lingala?",
        "questionFr": "Comment dit-on « Je me suis trompé » en lingala ?",
        "correctAnswer": "Nabungi",
        "options": [
          "Ekweyi",
          "Pasi",
          "Nabungi",
          "Limbisa ngai"
        ],
        "explain": "\"Na-bungi\" = I got it wrong, I am lost.",
        "explainFr": "« Na-bungi » = je me suis trompé, je suis perdu."
      },
      {
        "id": "ln-k2a5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, visitor\" in Lingala?",
        "questionFr": "Comment dit-on « Invité, visiteur » en lingala ?",
        "correctAnswer": "Mopaya",
        "options": [
          "Fanda",
          "Oyei malamu",
          "Mopaya",
          "Kota"
        ],
        "explain": "\"Mopaya\" = Guest, visitor.",
        "explainFr": "« Mopaya » = Invité, visiteur."
      },
      {
        "id": "ln-k2a5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Yam, tuber\" in Lingala?",
        "questionFr": "Comment dit-on « Igname, tubercule » en lingala ?",
        "correctAnswer": "Mbala",
        "options": [
          "Memela ngai",
          "Matondi mingi",
          "Mbala",
          "Likambo te"
        ],
        "explain": "\"Mbala\" = a tuber: yam, also cassava root.",
        "explainFr": "« Mbala » = un tubercule : igname, aussi manioc."
      },
      {
        "id": "ln-k2a5-q5",
        "type": "multiple-choice",
        "question": "What does \"Miziki\" mean?",
        "questionFr": "Que veut dire « Miziki » ?",
        "correctAnswer": "Music",
        "options": [
          "Music",
          "Drum",
          "Go",
          "Dance"
        ],
        "correctAnswerFr": "Musique",
        "optionsFr": [
          "Musique",
          "Tambour",
          "Va",
          "Danse"
        ],
        "explain": "\"Miziki\" = Music.",
        "explainFr": "« Miziki » = Musique."
      },
      {
        "id": "ln-k2a5-q6",
        "type": "multiple-choice",
        "question": "What does \"Bina\" mean?",
        "questionFr": "Que veut dire « Bina » ?",
        "correctAnswer": "Dance",
        "options": [
          "Dance",
          "Stand up",
          "Go",
          "Ndombolo dance"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Danse",
          "Lève-toi",
          "Va",
          "Danse ndombolo"
        ],
        "explain": "\"Bina\" = dance! \"Tobina\" = let's dance.",
        "explainFr": "« Bina » = danse ! « Tobina » = dansons."
      },
      {
        "id": "ln-k2a5-q7",
        "type": "multiple-choice",
        "question": "Do what Fiston says: \"Kende na loboko ya mobali!\"",
        "questionFr": "Fais ce que dit Fiston : « Kende na loboko ya mobali! »",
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
        "explain": "\"Loboko ya mobali\" = the right.",
        "explainFr": "« Loboko ya mobali » = la droite.",
        "act": {
          "scene": "obi",
          "line": "Kende na loboko ya mobali!",
          "npc": "obinna"
        }
      },
      {
        "id": "ln-k2a5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Lingala?",
        "questionFr": "Comment dit-on « Merci beaucoup » en lingala ?",
        "correctAnswer": "Matondi mingi",
        "options": [
          "Likambo te",
          "Matondi mingi",
          "Nabondeli yo",
          "Memela ngai"
        ],
        "explain": "\"Matondi mingi\" = Thank you very much.",
        "explainFr": "« Matondi mingi » = Merci beaucoup."
      },
      {
        "id": "ln-k2a5-q9",
        "type": "multiple-choice",
        "question": "What does \"Ekweyi\" mean?",
        "questionFr": "Que veut dire « Ekweyi » ?",
        "correctAnswer": "It fell",
        "options": [
          "So sorry",
          "Leave it, never mind",
          "Pain, hardship",
          "It fell"
        ],
        "correctAnswerFr": "Ça est tombé",
        "optionsFr": [
          "Vraiment désolé",
          "Laisse, ce n'est rien",
          "Douleur, peine",
          "Ça est tombé"
        ],
        "explain": "\"Ekweyi\" = It fell.",
        "explainFr": "« Ekweyi » = Ça est tombé."
      },
      {
        "id": "ln-k2a5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"It fell\" in Lingala?",
        "questionFr": "Comment dit-on « Ça est tombé » en lingala ?",
        "correctAnswer": "Ekweyi",
        "options": [
          "Mawa mingi",
          "Tika",
          "Pasi",
          "Ekweyi"
        ],
        "explain": "\"Ekweyi\" = It fell.",
        "explainFr": "« Ekweyi » = Ça est tombé."
      },
      {
        "id": "ln-k2a5-q11",
        "type": "multiple-choice",
        "question": "What does \"Kota\" mean?",
        "questionFr": "Que veut dire « Kota » ?",
        "correctAnswer": "Come in",
        "options": [
          "Compound, yard",
          "Elder, old person",
          "Come in",
          "Welcome"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Parcelle, cour",
          "Ancien, vieillard",
          "Entre",
          "Bienvenue"
        ],
        "explain": "\"Kota\" = Come in.",
        "explainFr": "« Kota » = Entre."
      },
      {
        "id": "ln-k2a5-q12",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Kitunga ekweyi! Palado, lokota yango.\"",
        "questionFr": "Fais ce que dit Esengo : « Kitunga ekweyi! Palado, lokota yango. »",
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
        "explain": "\"Ekweyi\" = it fell; \"lokota yango\" = pick it up.",
        "explainFr": "« Ekweyi » = c'est tombé ; « lokota yango » = ramasse-le.",
        "act": {
          "scene": "obi",
          "line": "Kitunga ekweyi! Palado, lokota yango.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2a5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Music\" in Lingala?",
        "questionFr": "Comment dit-on « Musique » en lingala ?",
        "correctAnswer": "Miziki",
        "options": [
          "Telema",
          "Miziki",
          "Kende",
          "Mbonda"
        ],
        "explain": "\"Miziki\" = Music.",
        "explainFr": "« Miziki » = Musique."
      },
      {
        "id": "ln-k2a5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Please, I beg you\" in Lingala?",
        "questionFr": "Comment dit-on « Je t'en prie » en lingala ?",
        "correctAnswer": "Nabondeli yo",
        "options": [
          "Zwa",
          "Nabondeli yo",
          "Mbala",
          "Memela ngai"
        ],
        "explain": "\"Nabondeli yo\" = I beg you: a very polite please.",
        "explainFr": "« Nabondeli yo » = je t'en prie : un s'il te plaît très poli."
      },
      {
        "id": "ln-k2a5-q15",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Oyei malamu. Fanda.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Oyei malamu. Fanda. »",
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
          "line": "Oyei malamu. Fanda.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2a5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Lingala?",
        "questionFr": "Comment dit-on « Lève-toi » en lingala ?",
        "correctAnswer": "Telema",
        "options": [
          "Ndombolo",
          "Telema",
          "Yaka",
          "Miziki"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      },
      {
        "id": "ln-k2a5-q17",
        "type": "multiple-choice",
        "question": "What does \"Oyei malamu\" mean?",
        "questionFr": "Que veut dire « Oyei malamu » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Come in",
          "Sit down",
          "Guest, visitor",
          "Welcome"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Entre",
          "Assieds-toi",
          "Invité, visiteur",
          "Bienvenue"
        ],
        "explain": "\"Oyei malamu\" = Welcome.",
        "explainFr": "« Oyei malamu » = Bienvenue."
      },
      {
        "id": "ln-k2a5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Pain, hardship\" in Lingala?",
        "questionFr": "Comment dit-on « Douleur, peine » en lingala ?",
        "correctAnswer": "Pasi",
        "options": [
          "Pasi",
          "Ekweyi",
          "Nabungi",
          "Mawa mingi"
        ],
        "explain": "\"Pasi\" = Pain, hardship.",
        "explainFr": "« Pasi » = Douleur, peine."
      },
      {
        "id": "ln-k2a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Lingala?",
        "questionFr": "Comment dit-on « Bienvenue » en lingala ?",
        "correctAnswer": "Oyei malamu",
        "options": [
          "Mobange",
          "Mopaya",
          "Lopango",
          "Oyei malamu"
        ],
        "explain": "\"Oyei malamu\" = Welcome.",
        "explainFr": "« Oyei malamu » = Bienvenue."
      },
      {
        "id": "ln-k2a5-q20",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Palado, memela ngai mbala.\"",
        "questionFr": "Fais ce que dit Esengo : « Palado, memela ngai mbala. »",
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
        "explain": "\"Memela ngai mbala\" = bring me the yam.",
        "explainFr": "« Memela ngai mbala » = apporte-moi l'igname.",
        "act": {
          "scene": "obi",
          "line": "Palado, memela ngai mbala.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "ln-k2a-6",
    "stageId": "lingala-stage-2",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Mpokwa na lopango: an evening at Koko's",
    "titleFr": "Mpokwa na lopango : une soirée chez Koko",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2a6-q1",
        "type": "multiple-choice",
        "question": "Evening at Koko's compound. He greets you. What do you answer?",
        "questionFr": "Le soir à la parcelle de Koko. Il te salue. Que réponds-tu ?",
        "correctAnswer": "Mpokwa malamu, Koko",
        "options": [
          "Mpokwa malamu, Koko",
          "Mpokwa malamu, ndeko",
          "Butu malamu",
          "Zwa"
        ],
        "talk": {
          "who": "elder",
          "line": "Mpokwa malamu, mwana na ngai!",
          "wave": true,
          "reply": "Oyei malamu!"
        }
      },
      {
        "id": "ln-k2a6-q2",
        "type": "type-answer",
        "question": "Type \"Elder, old person\" in Lingala",
        "questionFr": "Écris « Ancien, vieillard » en lingala",
        "correctAnswer": "Mobange",
        "explain": "\"Mobange\" = Elder, old person.",
        "explainFr": "« Mobange » = Ancien, vieillard."
      },
      {
        "id": "ln-k2a6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"No problem, you're welcome\" in Lingala?",
        "questionFr": "Comment dit-on « Pas de problème, de rien » en lingala ?",
        "correctAnswer": "Likambo te",
        "options": [
          "Memela ngai",
          "Zwa",
          "Matondi mingi",
          "Likambo te"
        ],
        "explain": "\"Likambo te\" = No problem, you're welcome.",
        "explainFr": "« Likambo te » = Pas de problème, de rien."
      },
      {
        "id": "ln-k2a6-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Compound, yard\" in Lingala?",
        "questionFr": "Comment dit-on « Parcelle, cour » en lingala ?",
        "correctAnswer": "Lopango",
        "options": [
          "Lopango",
          "Mopaya",
          "Kota",
          "Mobange"
        ],
        "explain": "\"Lopango\" = the family compound: houses around a yard, behind a wall.",
        "explainFr": "« Lopango » = la parcelle : des maisons autour d'une cour."
      },
      {
        "id": "ln-k2a6-q5",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Fanda.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Fanda. »",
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
          "line": "Fanda.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2a6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Yam, tuber\" in Lingala?",
        "questionFr": "Comment dit-on « Igname, tubercule » en lingala ?",
        "correctAnswer": "Mbala",
        "options": [
          "Memela ngai",
          "Matondi mingi",
          "Mbala",
          "Likambo te"
        ],
        "explain": "\"Mbala\" = a tuber: yam, also cassava root.",
        "explainFr": "« Mbala » = un tubercule : igname, aussi manioc."
      },
      {
        "id": "ln-k2a6-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndombolo\" mean?",
        "questionFr": "Que veut dire « Ndombolo » ?",
        "correctAnswer": "Ndombolo dance",
        "options": [
          "Stand up",
          "Ndombolo dance",
          "Music",
          "Dance"
        ],
        "correctAnswerFr": "Danse ndombolo",
        "optionsFr": [
          "Lève-toi",
          "Danse ndombolo",
          "Musique",
          "Danse"
        ],
        "explain": "\"Ndombolo\" = the fast Congolese dance: hips and shoulders move with the guitar.",
        "explainFr": "« Ndombolo » = la danse congolaise rapide : les hanches et les épaules suivent la guitare."
      },
      {
        "id": "ln-k2a6-q8",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Mema mai mpo na bapaya.\"",
        "questionFr": "Fais ce que dit Esengo : « Mema mai mpo na bapaya. »",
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
        "explain": "\"Bapaya\" = guests (many).",
        "explainFr": "« Bapaya » = les invités.",
        "act": {
          "scene": "obi",
          "line": "Mema mai mpo na bapaya.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2a6-q9",
        "type": "multiple-choice",
        "question": "What does \"Miziki\" mean?",
        "questionFr": "Que veut dire « Miziki » ?",
        "correctAnswer": "Music",
        "options": [
          "Music",
          "Drum",
          "Go",
          "Dance"
        ],
        "correctAnswerFr": "Musique",
        "optionsFr": [
          "Musique",
          "Tambour",
          "Va",
          "Danse"
        ],
        "explain": "\"Miziki\" = Music.",
        "explainFr": "« Miziki » = Musique."
      },
      {
        "id": "ln-k2a6-q10",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Lingala",
        "questionFr": "Écris « Merci beaucoup » en lingala",
        "correctAnswer": "Matondi mingi",
        "explain": "\"Matondi mingi\" = Thank you very much.",
        "explainFr": "« Matondi mingi » = Merci beaucoup."
      },
      {
        "id": "ln-k2a6-q11",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Palado, memela ngai mbala.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Palado, memela ngai mbala. »",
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
        "explain": "The elder asks for the yam.",
        "explainFr": "L'ancien demande l'igname.",
        "act": {
          "scene": "obi",
          "line": "Palado, memela ngai mbala.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2a6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Ndombolo dance\" in Lingala?",
        "questionFr": "Comment dit-on « Danse ndombolo » en lingala ?",
        "correctAnswer": "Ndombolo",
        "options": [
          "Telema",
          "Bina",
          "Kende",
          "Ndombolo"
        ],
        "explain": "\"Ndombolo\" = the fast Congolese dance: hips and shoulders move with the guitar.",
        "explainFr": "« Ndombolo » = la danse congolaise rapide : les hanches et les épaules suivent la guitare."
      },
      {
        "id": "ln-k2a6-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Come in\" in Lingala?",
        "questionFr": "Comment dit-on « Entre » en lingala ?",
        "correctAnswer": "Kota",
        "options": [
          "Mobange",
          "Mopaya",
          "Fanda",
          "Kota"
        ],
        "explain": "\"Kota\" = Come in.",
        "explainFr": "« Kota » = Entre."
      },
      {
        "id": "ln-k2a6-q14",
        "type": "multiple-choice",
        "question": "Do what Fiston says: \"Telema! Bina!\"",
        "questionFr": "Fais ce que dit Fiston : « Telema! Bina! »",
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
        "explain": "Fiston plays: dance!",
        "explainFr": "Fiston joue : danse !",
        "act": {
          "scene": "obi",
          "line": "Telema! Bina!",
          "npc": "obinna"
        }
      },
      {
        "id": "ln-k2a6-q15",
        "type": "multiple-choice",
        "question": "Fiston beats the mbonda and calls \"Tobina!\" What does he want?",
        "questionFr": "Fiston frappe le mbonda et crie « Tobina ! » Que veut-il ?",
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
        "explain": "\"To-bina\" = let us dance. Kinshasa is famous for its music: Congolese rumba is on the UNESCO heritage list.",
        "explainFr": "« To-bina » = dansons. Kinshasa est célèbre pour sa musique : la rumba congolaise est au patrimoine de l'UNESCO."
      },
      {
        "id": "ln-k2a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Matondi mingi\" mean?",
        "questionFr": "Que veut dire « Matondi mingi » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Thank you very much",
          "Bring me",
          "Yam, tuber",
          "Please, I beg you"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Merci beaucoup",
          "Apporte-moi",
          "Igname, tubercule",
          "Je t'en prie"
        ],
        "explain": "\"Matondi mingi\" = Thank you very much.",
        "explainFr": "« Matondi mingi » = Merci beaucoup."
      },
      {
        "id": "ln-k2a6-q17",
        "type": "multiple-choice",
        "question": "You step on Kiese's foot while dancing. What do you say?",
        "questionFr": "Tu marches sur le pied de Kiese en dansant. Que dis-tu ?",
        "correctAnswer": "Limbisa ngai",
        "options": [
          "Limbisa ngai",
          "Oyei malamu",
          "Kota",
          "Bina"
        ]
      },
      {
        "id": "ln-k2a6-q18",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Lingala",
        "questionFr": "Écris « Je me suis trompé » en lingala",
        "correctAnswer": "Nabungi",
        "explain": "\"Na-bungi\" = I got it wrong, I am lost.",
        "explainFr": "« Na-bungi » = je me suis trompé, je suis perdu."
      },
      {
        "id": "ln-k2a6-q19",
        "type": "multiple-choice",
        "question": "A guest sits down in a Congolese home. What comes first?",
        "questionFr": "Un invité s'assoit dans une maison congolaise. Que vient-il en premier ?",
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
        "explain": "The host offers water first, then asks \"Sango nini?\" = what news (why have you come)?",
        "explainFr": "L'hôte offre d'abord de l'eau, puis demande « Sango nini ? » = quelles nouvelles (pourquoi viens-tu) ?"
      },
      {
        "id": "ln-k2a6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry, forgive me\" in Lingala?",
        "questionFr": "Comment dit-on « Pardon, pardonne-moi » en lingala ?",
        "correctAnswer": "Limbisa ngai",
        "options": [
          "Ekweyi",
          "Limbisa ngai",
          "Nabungi",
          "Tika"
        ],
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      }
    ]
  },
  {
    "id": "ln-k2a-7",
    "stageId": "lingala-stage-2",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Koko Ndombe's test",
    "titleFr": "L'épreuve de Koko Ndombe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2a7-q1",
        "type": "multiple-choice",
        "question": "Koko's test. You arrive while Koko and two old men sit on the veranda. What do you do?",
        "questionFr": "L'épreuve de Koko. Tu arrives quand Koko et deux vieillards sont assis sous la véranda. Que fais-tu ?",
        "correctAnswer": "Greet them all: Mbote na bino",
        "options": [
          "Greet them all: Mbote na bino",
          "Greet only the youngest",
          "Say nothing and sit",
          "Shout Sango nini from the gate"
        ],
        "correctAnswerFr": "Les saluer tous : Mbote na bino",
        "optionsFr": [
          "Les saluer tous : Mbote na bino",
          "Saluer seulement le plus jeune",
          "Ne rien dire et s'asseoir",
          "Crier Sango nini du portail"
        ],
        "explain": "Walk up and greet them all politely: \"Mbote na bino\" (bino = you all, the polite you).",
        "explainFr": "Approche et salue-les tous poliment : « Mbote na bino » (bino = vous).",
        "talk": {
          "who": "elder",
          "line": "Oyei malamu, mwana na ngai!",
          "wave": true,
          "reply": "Matondi!"
        }
      },
      {
        "id": "ln-k2a7-m1",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Lingala",
        "questionFr": "Écris « Merci beaucoup » en lingala",
        "correctAnswer": "Matondi mingi",
        "explain": "\"Matondi mingi\" = Thank you very much.",
        "explainFr": "« Matondi mingi » = Merci beaucoup."
      },
      {
        "id": "ln-k2a7-m2",
        "type": "multiple-choice",
        "question": "Do what Fiston says: \"Telema! Bina!\"",
        "questionFr": "Fais ce que dit Fiston : « Telema! Bina! »",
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
        "explain": "Fiston plays: dance!",
        "explainFr": "Fiston joue : danse !",
        "act": {
          "scene": "obi",
          "line": "Telema! Bina!",
          "npc": "obinna"
        }
      },
      {
        "id": "ln-k2a7-m3",
        "type": "multiple-choice",
        "question": "What does \"Yaka\" mean?",
        "questionFr": "Que veut dire « Yaka » ?",
        "correctAnswer": "Come",
        "options": [
          "Go",
          "Stand up",
          "Come",
          "Music"
        ],
        "correctAnswerFr": "Viens",
        "optionsFr": [
          "Va",
          "Lève-toi",
          "Viens",
          "Musique"
        ],
        "explain": "\"Yaka\" = Come.",
        "explainFr": "« Yaka » = Viens."
      },
      {
        "id": "ln-k2a7-m4",
        "type": "type-answer",
        "question": "Type \"Sorry, forgive me\" in Lingala",
        "questionFr": "Écris « Pardon, pardonne-moi » en lingala",
        "correctAnswer": "Limbisa ngai",
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      },
      {
        "id": "ln-k2a7-m5",
        "type": "multiple-choice",
        "question": "What does \"Mbonda\" mean?",
        "questionFr": "Que veut dire « Mbonda » ?",
        "correctAnswer": "Drum",
        "options": [
          "Dance",
          "Drum",
          "Stand up",
          "Go"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "Danse",
          "Tambour",
          "Lève-toi",
          "Va"
        ],
        "explain": "\"Mbonda\" = Drum.",
        "explainFr": "« Mbonda » = Tambour."
      },
      {
        "id": "ln-k2a7-m6",
        "type": "multiple-choice",
        "question": "What does \"Limbisa ngai\" mean?",
        "questionFr": "Que veut dire « Limbisa ngai » ?",
        "correctAnswer": "Sorry, forgive me",
        "options": [
          "So sorry",
          "Sorry, forgive me",
          "Leave it, never mind",
          "Pain, hardship"
        ],
        "correctAnswerFr": "Pardon, pardonne-moi",
        "optionsFr": [
          "Vraiment désolé",
          "Pardon, pardonne-moi",
          "Laisse, ce n'est rien",
          "Douleur, peine"
        ],
        "explain": "\"Limbisa ngai\" = Sorry, forgive me.",
        "explainFr": "« Limbisa ngai » = Pardon, pardonne-moi."
      },
      {
        "id": "ln-k2a7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"No problem, you're welcome\" in Lingala?",
        "questionFr": "Comment dit-on « Pas de problème, de rien » en lingala ?",
        "correctAnswer": "Likambo te",
        "options": [
          "Memela ngai",
          "Zwa",
          "Matondi mingi",
          "Likambo te"
        ],
        "explain": "\"Likambo te\" = No problem, you're welcome.",
        "explainFr": "« Likambo te » = Pas de problème, de rien."
      },
      {
        "id": "ln-k2a7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Pain, hardship\" in Lingala?",
        "questionFr": "Comment dit-on « Douleur, peine » en lingala ?",
        "correctAnswer": "Pasi",
        "options": [
          "Pasi",
          "Ekweyi",
          "Nabungi",
          "Mawa mingi"
        ],
        "explain": "\"Pasi\" = Pain, hardship.",
        "explainFr": "« Pasi » = Douleur, peine."
      },
      {
        "id": "ln-k2a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, visitor\" in Lingala?",
        "questionFr": "Comment dit-on « Invité, visiteur » en lingala ?",
        "correctAnswer": "Mopaya",
        "options": [
          "Fanda",
          "Oyei malamu",
          "Mopaya",
          "Kota"
        ],
        "explain": "\"Mopaya\" = Guest, visitor.",
        "explainFr": "« Mopaya » = Invité, visiteur."
      },
      {
        "id": "ln-k2a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry\" in Lingala?",
        "questionFr": "Comment dit-on « Vraiment désolé » en lingala ?",
        "correctAnswer": "Mawa mingi",
        "options": [
          "Nabungi",
          "Mawa mingi",
          "Pasi",
          "Ekweyi"
        ],
        "explain": "\"Mawa mingi\" = So sorry.",
        "explainFr": "« Mawa mingi » = Vraiment désolé."
      },
      {
        "id": "ln-k2a7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Compound, yard\" in Lingala?",
        "questionFr": "Comment dit-on « Parcelle, cour » en lingala ?",
        "correctAnswer": "Lopango",
        "options": [
          "Lopango",
          "Mopaya",
          "Kota",
          "Mobange"
        ],
        "explain": "\"Lopango\" = the family compound: houses around a yard, behind a wall.",
        "explainFr": "« Lopango » = la parcelle : des maisons autour d'une cour."
      },
      {
        "id": "ln-k2a7-m12",
        "type": "multiple-choice",
        "question": "What does \"Kende\" mean?",
        "questionFr": "Que veut dire « Kende » ?",
        "correctAnswer": "Go",
        "options": [
          "Go",
          "Come",
          "Ndombolo dance",
          "Dance"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "Va",
          "Viens",
          "Danse ndombolo",
          "Danse"
        ],
        "explain": "\"Kende\" = Go.",
        "explainFr": "« Kende » = Va."
      },
      {
        "id": "ln-k2a7-m13",
        "type": "multiple-choice",
        "question": "What does \"Telema\" mean?",
        "questionFr": "Que veut dire « Telema » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Come",
          "Stand up",
          "Go",
          "Dance"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Viens",
          "Lève-toi",
          "Va",
          "Danse"
        ],
        "explain": "\"Telema\" = Stand up.",
        "explainFr": "« Telema » = Lève-toi."
      },
      {
        "id": "ln-k2a7-m14",
        "type": "multiple-choice",
        "question": "What does \"Likambo te\" mean?",
        "questionFr": "Que veut dire « Likambo te » ?",
        "correctAnswer": "No problem, you're welcome",
        "options": [
          "Take",
          "No problem, you're welcome",
          "Yam, tuber",
          "Please, I beg you"
        ],
        "correctAnswerFr": "Pas de problème, de rien",
        "optionsFr": [
          "Prends",
          "Pas de problème, de rien",
          "Igname, tubercule",
          "Je t'en prie"
        ],
        "explain": "\"Likambo te\" = No problem, you're welcome.",
        "explainFr": "« Likambo te » = Pas de problème, de rien."
      },
      {
        "id": "ln-k2a7-m15",
        "type": "type-answer",
        "question": "Type \"No problem, you're welcome\" in Lingala",
        "questionFr": "Écris « Pas de problème, de rien » en lingala",
        "correctAnswer": "Likambo te",
        "explain": "\"Likambo te\" = No problem, you're welcome.",
        "explainFr": "« Likambo te » = Pas de problème, de rien."
      },
      {
        "id": "ln-k2a7-m16",
        "type": "multiple-choice",
        "question": "What does \"Kota\" mean?",
        "questionFr": "Que veut dire « Kota » ?",
        "correctAnswer": "Come in",
        "options": [
          "Compound, yard",
          "Elder, old person",
          "Come in",
          "Welcome"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Parcelle, cour",
          "Ancien, vieillard",
          "Entre",
          "Bienvenue"
        ],
        "explain": "\"Kota\" = Come in.",
        "explainFr": "« Kota » = Entre."
      },
      {
        "id": "ln-k2a7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, old person\" in Lingala?",
        "questionFr": "Comment dit-on « Ancien, vieillard » en lingala ?",
        "correctAnswer": "Mobange",
        "options": [
          "Fanda",
          "Mobange",
          "Mopaya",
          "Kota"
        ],
        "explain": "\"Mobange\" = Elder, old person.",
        "explainFr": "« Mobange » = Ancien, vieillard."
      },
      {
        "id": "ln-k2a7-m18",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Mema mai mpo na bapaya.\"",
        "questionFr": "Fais ce que dit Esengo : « Mema mai mpo na bapaya. »",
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
        "explain": "\"Bapaya\" = guests (many).",
        "explainFr": "« Bapaya » = les invités.",
        "act": {
          "scene": "obi",
          "line": "Mema mai mpo na bapaya.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2a7-q20",
        "type": "multiple-choice",
        "question": "Koko Ndombe: \"Ozali mwana malamu!\" What are you?",
        "questionFr": "Koko Ndombe : « Ozali mwana malamu ! » Que es-tu ?",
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
        "explain": "\"Mwana malamu\" = a good child: your title for this stage!",
        "explainFr": "« Mwana malamu » = un bon enfant : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Malamu! Ozali mwana malamu!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ln-k2b-1",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Nani? Nini? Who and what",
    "titleFr": "Nani ? Nini ? Qui et quoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2b1-q1",
        "type": "multiple-choice",
        "question": "Someone knocks. Esengo asks \"Ezali nani?\" What does she want to know?",
        "questionFr": "On frappe. Esengo demande « Ezali nani ? » Que veut-elle savoir ?",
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
          "line": "Ezali nani?",
          "reply": "Ezali ngai!"
        }
      },
      {
        "id": "ln-k2b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Nani?\" mean?",
        "questionFr": "Que veut dire « Nani? » ?",
        "correctAnswer": "Who?",
        "options": [
          "Who is it?",
          "Who?",
          "What is this?",
          "This"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Qui est-ce ?",
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "Ceci"
        ],
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "ln-k2b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Nini?\" mean?",
        "questionFr": "Que veut dire « Nini? » ?",
        "correctAnswer": "What?",
        "options": [
          "What?",
          "What is this?",
          "It is true, that is right",
          "Who is it?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Quoi ?",
          "Qu'est-ce que c'est ?",
          "C'est vrai",
          "Qui est-ce ?"
        ],
        "explain": "\"Nini?\" = What?",
        "explainFr": "« Nini? » = Quoi ?"
      },
      {
        "id": "ln-k2b1-q4",
        "type": "multiple-choice",
        "question": "What does \"Oyo nini?\" mean?",
        "questionFr": "Que veut dire « Oyo nini? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "Who?",
          "It is true, that is right",
          "What is this?",
          "Who is it?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qui ?",
          "C'est vrai",
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Oyo\" = this.",
        "explainFr": "« Oyo » = ceci."
      },
      {
        "id": "ln-k2b1-q5",
        "type": "multiple-choice",
        "question": "Kiese holds up a strange fruit: \"Oyo nini?\" What does he ask?",
        "questionFr": "Kiese montre un fruit étrange : « Oyo nini ? » Que demande-t-il ?",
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
          "line": "Oyo nini?"
        }
      },
      {
        "id": "ln-k2b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ezali nani?\" mean?",
        "questionFr": "Que veut dire « Ezali nani? » ?",
        "correctAnswer": "Who is it?",
        "options": [
          "It is true, that is right",
          "What is this?",
          "This",
          "Who is it?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "C'est vrai",
          "Qu'est-ce que c'est ?",
          "Ceci",
          "Qui est-ce ?"
        ],
        "explain": "\"Ezali nani?\" = Who is it?",
        "explainFr": "« Ezali nani? » = Qui est-ce ?"
      },
      {
        "id": "ln-k2b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Oyo\" mean?",
        "questionFr": "Que veut dire « Oyo » ?",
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
        "explain": "\"Oyo\" = This.",
        "explainFr": "« Oyo » = Ceci."
      },
      {
        "id": "ln-k2b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Ya solo\" mean?",
        "questionFr": "Que veut dire « Ya solo » ?",
        "correctAnswer": "It is true, that is right",
        "options": [
          "What is this?",
          "It is true, that is right",
          "This",
          "Who?"
        ],
        "correctAnswerFr": "C'est vrai",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "C'est vrai",
          "Ceci",
          "Qui ?"
        ],
        "explain": "\"Solo\" = truth.",
        "explainFr": "« Solo » = la vérité."
      },
      {
        "id": "ln-k2b1-q9",
        "type": "multiple-choice",
        "question": "Esengo: \"Oyo Koko Ndombe?\" You agree. What do you say?",
        "questionFr": "Esengo : « Oyo Koko Ndombe ? » Tu es d'accord. Que dis-tu ?",
        "correctAnswer": "Iyo, ya solo",
        "options": [
          "Iyo, ya solo",
          "Te",
          "Limbisa ngai",
          "Zwa"
        ],
        "explain": "\"Ya solo\" = it is true, that is right.",
        "explainFr": "« Ya solo » = c'est vrai."
      },
      {
        "id": "ln-k2b1-q10",
        "type": "type-answer",
        "question": "Type \"Who?\" in Lingala",
        "questionFr": "Écris « Qui ? » en lingala",
        "correctAnswer": "Nani",
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "ln-k2b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Lingala?",
        "questionFr": "Comment dit-on « Quoi ? » en lingala ?",
        "correctAnswer": "Nini?",
        "options": [
          "Nani?",
          "Oyo",
          "Nini?",
          "Ya solo"
        ],
        "explain": "\"Nini?\" = What?",
        "explainFr": "« Nini? » = Quoi ?"
      },
      {
        "id": "ln-k2b1-q12",
        "type": "type-answer",
        "question": "Type \"What?\" in Lingala",
        "questionFr": "Écris « Quoi ? » en lingala",
        "correctAnswer": "Nini",
        "explain": "\"Nini?\" = What?",
        "explainFr": "« Nini? » = Quoi ?"
      },
      {
        "id": "ln-k2b1-q13",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Palado, pesa ngai kopo oyo.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Palado, pesa ngai kopo oyo. »",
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
        "explain": "\"Kopo oyo\" = this cup.",
        "explainFr": "« Kopo oyo » = cette tasse.",
        "act": {
          "scene": "obi",
          "line": "Palado, pesa ngai kopo oyo.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Lingala?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en lingala ?",
        "correctAnswer": "Ezali nani?",
        "options": [
          "Oyo",
          "Ya solo",
          "Ezali nani?",
          "Oyo nini?"
        ],
        "explain": "\"Ezali nani?\" = Who is it?",
        "explainFr": "« Ezali nani? » = Qui est-ce ?"
      },
      {
        "id": "ln-k2b1-q15",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Lingala",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en lingala",
        "correctAnswer": "Oyo nini",
        "explain": "\"Oyo\" = this.",
        "explainFr": "« Oyo » = ceci."
      },
      {
        "id": "ln-k2b1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Lingala?",
        "questionFr": "Comment dit-on « Qui ? » en lingala ?",
        "correctAnswer": "Nani?",
        "options": [
          "Nani?",
          "Oyo",
          "Ya solo",
          "Nini?"
        ],
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "ln-k2b1-q17",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Nani",
        "options": [
          "Nani",
          "Nini",
          "Wapi",
          "Boni"
        ]
      },
      {
        "id": "ln-k2b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"It is true, that is right\" in Lingala?",
        "questionFr": "Comment dit-on « C'est vrai » en lingala ?",
        "correctAnswer": "Ya solo",
        "options": [
          "Oyo nini?",
          "Ezali nani?",
          "Ya solo",
          "Nini?"
        ],
        "explain": "\"Solo\" = truth.",
        "explainFr": "« Solo » = la vérité."
      },
      {
        "id": "ln-k2b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"What is this?\" in Lingala?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en lingala ?",
        "correctAnswer": "Oyo nini?",
        "options": [
          "Oyo",
          "Oyo nini?",
          "Ezali nani?",
          "Ya solo"
        ],
        "explain": "\"Oyo\" = this.",
        "explainFr": "« Oyo » = ceci."
      },
      {
        "id": "ln-k2b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"This\" in Lingala?",
        "questionFr": "Comment dit-on « Ceci » en lingala ?",
        "correctAnswer": "Oyo",
        "options": [
          "Oyo",
          "Ya solo",
          "Nini?",
          "Oyo nini?"
        ],
        "explain": "\"Oyo\" = This.",
        "explainFr": "« Oyo » = Ceci."
      }
    ]
  },
  {
    "id": "ln-k2b-2",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Wapi? Where, near and far",
    "titleFr": "Wapi ? Où, près et loin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2b2-q1",
        "type": "multiple-choice",
        "question": "Kiese meets you on the road: \"Ozali kokende wapi?\" What does he ask?",
        "questionFr": "Kiese te croise sur la route : « Ozali kokende wapi ? » Que demande-t-il ?",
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
          "line": "Ozali kokende wapi?",
          "reply": "Nazali kozonga na ndako!"
        }
      },
      {
        "id": "ln-k2b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Wapi?\" mean?",
        "questionFr": "Que veut dire « Wapi? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where is it?",
          "Near, close by",
          "Where are you going?",
          "Where?"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où est-ce ?",
          "Tout près",
          "Où vas-tu ?",
          "Où ?"
        ],
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      },
      {
        "id": "ln-k2b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ezali wapi?\" mean?",
        "questionFr": "Que veut dire « Ezali wapi? » ?",
        "correctAnswer": "Where is it?",
        "options": [
          "Where are you going?",
          "I am going home",
          "Where is it?",
          "Near, close by"
        ],
        "correctAnswerFr": "Où est-ce ?",
        "optionsFr": [
          "Où vas-tu ?",
          "Je rentre à la maison",
          "Où est-ce ?",
          "Tout près"
        ],
        "explain": "\"Ezali wapi?\" = Where is it?",
        "explainFr": "« Ezali wapi? » = Où est-ce ?"
      },
      {
        "id": "ln-k2b2-q4",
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
        "explain": "\"Eteyelo ezali na loboko ya mobali\" = the school is on the right. \"Kuna\" = there.",
        "explainFr": "« Eteyelo ezali na loboko ya mobali » = l'école est à droite. « Kuna » = là-bas.",
        "place": {
          "kind": "road",
          "line": "Eteyelo ezali na loboko ya mobali. Kende kuna!"
        }
      },
      {
        "id": "ln-k2b2-q5",
        "type": "multiple-choice",
        "question": "What does \"Ozali kokende wapi?\" mean?",
        "questionFr": "Que veut dire « Ozali kokende wapi? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Where?",
          "Far",
          "Where are you going?",
          "Where is it?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Où ?",
          "Loin",
          "Où vas-tu ?",
          "Où est-ce ?"
        ],
        "explain": "\"Ozali kokende\" = you are going.",
        "explainFr": "« Ozali kokende » = tu es en train d'aller."
      },
      {
        "id": "ln-k2b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Nazali kozonga na ndako\" mean?",
        "questionFr": "Que veut dire « Nazali kozonga na ndako » ?",
        "correctAnswer": "I am going home",
        "options": [
          "Near, close by",
          "I am going home",
          "Where is it?",
          "Where are you going?"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Tout près",
          "Je rentre à la maison",
          "Où est-ce ?",
          "Où vas-tu ?"
        ],
        "explain": "\"Nazali kozonga na ndako\" = I am going home.",
        "explainFr": "« Nazali kozonga na ndako » = Je rentre à la maison."
      },
      {
        "id": "ln-k2b2-q7",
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
        "explain": "The market: go straight on.",
        "explainFr": "Le marché : va tout droit.",
        "place": {
          "kind": "road",
          "line": "Zando? Kende sembo!"
        }
      },
      {
        "id": "ln-k2b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Penepene\" mean?",
        "questionFr": "Que veut dire « Penepene » ?",
        "correctAnswer": "Near, close by",
        "options": [
          "Where?",
          "I am going home",
          "Near, close by",
          "Far"
        ],
        "correctAnswerFr": "Tout près",
        "optionsFr": [
          "Où ?",
          "Je rentre à la maison",
          "Tout près",
          "Loin"
        ],
        "explain": "\"Penepene\" = Near, close by.",
        "explainFr": "« Penepene » = Tout près."
      },
      {
        "id": "ln-k2b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Mosika\" mean?",
        "questionFr": "Que veut dire « Mosika » ?",
        "correctAnswer": "Far",
        "options": [
          "Where?",
          "I am going home",
          "Far",
          "Near, close by"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Où ?",
          "Je rentre à la maison",
          "Loin",
          "Tout près"
        ],
        "explain": "\"Mosika\" = Far.",
        "explainFr": "« Mosika » = Loin."
      },
      {
        "id": "ln-k2b2-q10",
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
        "explain": "\"Ndako na yo\" = your home: on the left.",
        "explainFr": "« Ndako na yo » = ta maison : à gauche.",
        "place": {
          "kind": "road",
          "line": "Ndako na yo ezali na loboko ya mwasi."
        }
      },
      {
        "id": "ln-k2b2-q11",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Lingala",
        "questionFr": "Écris « Où est-ce ? » en lingala",
        "correctAnswer": "Ezali wapi",
        "explain": "\"Ezali wapi?\" = Where is it?",
        "explainFr": "« Ezali wapi? » = Où est-ce ?"
      },
      {
        "id": "ln-k2b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Near, close by\" in Lingala?",
        "questionFr": "Comment dit-on « Tout près » en lingala ?",
        "correctAnswer": "Penepene",
        "options": [
          "Ozali kokende wapi?",
          "Mosika",
          "Nazali kozonga na ndako",
          "Penepene"
        ],
        "explain": "\"Penepene\" = Near, close by.",
        "explainFr": "« Penepene » = Tout près."
      },
      {
        "id": "ln-k2b2-q13",
        "type": "multiple-choice",
        "question": "Is the market near? Esengo: \"Te, ezali mosika.\" What does she mean?",
        "questionFr": "Le marché est-il près ? Esengo : « Te, ezali mosika. » Que veut-elle dire ?",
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
        "id": "ln-k2b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Lingala?",
        "questionFr": "Comment dit-on « Où est-ce ? » en lingala ?",
        "correctAnswer": "Ezali wapi?",
        "options": [
          "Nazali kozonga na ndako",
          "Ozali kokende wapi?",
          "Ezali wapi?",
          "Mosika"
        ],
        "explain": "\"Ezali wapi?\" = Where is it?",
        "explainFr": "« Ezali wapi? » = Où est-ce ?"
      },
      {
        "id": "ln-k2b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Lingala?",
        "questionFr": "Comment dit-on « Où ? » en lingala ?",
        "correctAnswer": "Wapi?",
        "options": [
          "Penepene",
          "Nazali kozonga na ndako",
          "Wapi?",
          "Ezali wapi?"
        ],
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      },
      {
        "id": "ln-k2b2-q16",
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
        "explain": "\"Obungi\" = you are lost: go back.",
        "explainFr": "« Obungi » = tu es perdu : fais demi-tour.",
        "place": {
          "kind": "road",
          "line": "Obungi! Zonga sima!"
        }
      },
      {
        "id": "ln-k2b2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Lingala?",
        "questionFr": "Comment dit-on « Loin » en lingala ?",
        "correctAnswer": "Mosika",
        "options": [
          "Ezali wapi?",
          "Wapi?",
          "Mosika",
          "Penepene"
        ],
        "explain": "\"Mosika\" = Far.",
        "explainFr": "« Mosika » = Loin."
      },
      {
        "id": "ln-k2b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Lingala?",
        "questionFr": "Comment dit-on « Où vas-tu ? » en lingala ?",
        "correctAnswer": "Ozali kokende wapi?",
        "options": [
          "Penepene",
          "Ozali kokende wapi?",
          "Mosika",
          "Wapi?"
        ],
        "explain": "\"Ozali kokende\" = you are going.",
        "explainFr": "« Ozali kokende » = tu es en train d'aller."
      },
      {
        "id": "ln-k2b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Lingala?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en lingala ?",
        "correctAnswer": "Nazali kozonga na ndako",
        "options": [
          "Nazali kozonga na ndako",
          "Wapi?",
          "Penepene",
          "Mosika"
        ],
        "explain": "\"Nazali kozonga na ndako\" = I am going home.",
        "explainFr": "« Nazali kozonga na ndako » = Je rentre à la maison."
      },
      {
        "id": "ln-k2b2-q20",
        "type": "type-answer",
        "question": "Type \"Where?\" in Lingala",
        "questionFr": "Écris « Où ? » en lingala",
        "correctAnswer": "Wapi",
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      }
    ]
  },
  {
    "id": "ln-k2b-3",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Boni? Counting yams at Koko's",
    "titleFr": "Boni ? Compter les ignames chez Koko",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Boni?\" mean?",
        "questionFr": "Que veut dire « Boni? » ?",
        "correctAnswer": "How many? How much?",
        "options": [
          "Five",
          "How many? How much?",
          "One",
          "Four"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Cinq",
          "Combien ?",
          "Un",
          "Quatre"
        ],
        "explain": "\"Boni\" = how, and how many.",
        "explainFr": "« Boni » = comment, et combien."
      },
      {
        "id": "ln-k2b3-q2",
        "type": "multiple-choice",
        "question": "Koko Ndombe asks: \"Pesa ngai mbala moko.\" Give the right number.",
        "questionFr": "Koko Ndombe demande : « Pesa ngai mbala moko. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Moko\" = one: mbala moko = one yam. The number comes AFTER the thing.",
        "explainFr": "« Moko » = un : mbala moko = une igname. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "obi",
          "line": "Pesa ngai mbala moko.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ln-k2b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Moko\" mean?",
        "questionFr": "Que veut dire « Moko » ?",
        "correctAnswer": "One",
        "options": [
          "Five",
          "One",
          "Three",
          "Four"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Cinq",
          "Un",
          "Trois",
          "Quatre"
        ],
        "explain": "\"Moko\" = One.",
        "explainFr": "« Moko » = Un."
      },
      {
        "id": "ln-k2b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Mibale\" mean?",
        "questionFr": "Que veut dire « Mibale » ?",
        "correctAnswer": "Two",
        "options": [
          "One",
          "Five",
          "Two",
          "Three"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Un",
          "Cinq",
          "Deux",
          "Trois"
        ],
        "explain": "\"Mibale\" = Two.",
        "explainFr": "« Mibale » = Deux."
      },
      {
        "id": "ln-k2b3-q5",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Memela ngai mbala mibale.\" Give the right number.",
        "questionFr": "Esengo demande : « Memela ngai mbala mibale. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Mbala mibale = two yams.",
        "explainFr": "Mbala mibale = deux ignames.",
        "act": {
          "scene": "obi",
          "line": "Memela ngai mbala mibale.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "ln-k2b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Misato\" mean?",
        "questionFr": "Que veut dire « Misato » ?",
        "correctAnswer": "Three",
        "options": [
          "How many? How much?",
          "One",
          "Five",
          "Three"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Combien ?",
          "Un",
          "Cinq",
          "Trois"
        ],
        "explain": "\"Misato\" = Three.",
        "explainFr": "« Misato » = Trois."
      },
      {
        "id": "ln-k2b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Minei\" mean?",
        "questionFr": "Que veut dire « Minei » ?",
        "correctAnswer": "Four",
        "options": [
          "Two",
          "Four",
          "One",
          "Three"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Deux",
          "Quatre",
          "Un",
          "Trois"
        ],
        "explain": "\"Minei\" = Four.",
        "explainFr": "« Minei » = Quatre."
      },
      {
        "id": "ln-k2b3-q8",
        "type": "multiple-choice",
        "question": "Kiese asks: \"Mbala misato, palado.\" Give the right number.",
        "questionFr": "Kiese demande : « Mbala misato, palado. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Mbala misato = three yams.",
        "explainFr": "Mbala misato = trois ignames.",
        "act": {
          "scene": "obi",
          "line": "Mbala misato, palado.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "ln-k2b3-q9",
        "type": "multiple-choice",
        "question": "What does \"Mitano\" mean?",
        "questionFr": "Que veut dire « Mitano » ?",
        "correctAnswer": "Five",
        "options": [
          "Two",
          "One",
          "Five",
          "Four"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Deux",
          "Un",
          "Cinq",
          "Quatre"
        ],
        "explain": "\"Mitano\" = Five.",
        "explainFr": "« Mitano » = Cinq."
      },
      {
        "id": "ln-k2b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Lingala?",
        "questionFr": "Comment dit-on « Cinq » en lingala ?",
        "correctAnswer": "Mitano",
        "options": [
          "Misato",
          "Mitano",
          "Moko",
          "Minei"
        ],
        "explain": "\"Mitano\" = Five.",
        "explainFr": "« Mitano » = Cinq."
      },
      {
        "id": "ln-k2b3-q11",
        "type": "multiple-choice",
        "question": "Koko asks \"Ozali na mbala boni?\" What does he want to know?",
        "questionFr": "Koko demande « Ozali na mbala boni ? » Que veut-il savoir ?",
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
        ],
        "explain": "\"Ozali na\" = you have (you are with), \"boni\" = how many.",
        "explainFr": "« Ozali na » = tu as (tu es avec), « boni » = combien."
      },
      {
        "id": "ln-k2b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Lingala?",
        "questionFr": "Comment dit-on « Quatre » en lingala ?",
        "correctAnswer": "Minei",
        "options": [
          "Moko",
          "Mitano",
          "Minei",
          "Misato"
        ],
        "explain": "\"Minei\" = Four.",
        "explainFr": "« Minei » = Quatre."
      },
      {
        "id": "ln-k2b3-q13",
        "type": "type-answer",
        "question": "Type \"How many? How much?\" in Lingala",
        "questionFr": "Écris « Combien ? » en lingala",
        "correctAnswer": "Boni",
        "explain": "\"Boni\" = how, and how many.",
        "explainFr": "« Boni » = comment, et combien."
      },
      {
        "id": "ln-k2b3-q14",
        "type": "multiple-choice",
        "question": "Koko Ndombe asks: \"Nalingi mbala minei.\" Give the right number.",
        "questionFr": "Koko Ndombe demande : « Nalingi mbala minei. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Nalingi\" = I want. Mbala minei = four yams.",
        "explainFr": "« Nalingi » = je veux. Mbala minei = quatre ignames.",
        "act": {
          "scene": "obi",
          "line": "Nalingi mbala minei.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ln-k2b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Lingala?",
        "questionFr": "Comment dit-on « Deux » en lingala ?",
        "correctAnswer": "Mibale",
        "options": [
          "Minei",
          "Mitano",
          "Mibale",
          "Misato"
        ],
        "explain": "\"Mibale\" = Two.",
        "explainFr": "« Mibale » = Deux."
      },
      {
        "id": "ln-k2b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How many? How much?\" in Lingala?",
        "questionFr": "Comment dit-on « Combien ? » en lingala ?",
        "correctAnswer": "Boni?",
        "options": [
          "Moko",
          "Misato",
          "Boni?",
          "Mitano"
        ],
        "explain": "\"Boni\" = how, and how many.",
        "explainFr": "« Boni » = comment, et combien."
      },
      {
        "id": "ln-k2b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Lingala?",
        "questionFr": "Comment dit-on « Trois » en lingala ?",
        "correctAnswer": "Misato",
        "options": [
          "Mitano",
          "Misato",
          "Minei",
          "Boni?"
        ],
        "explain": "\"Misato\" = Three.",
        "explainFr": "« Misato » = Trois."
      },
      {
        "id": "ln-k2b3-q18",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Memela ngai mbala mitano.\" Give the right number.",
        "questionFr": "Esengo demande : « Memela ngai mbala mitano. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Mbala mitano = five yams.",
        "explainFr": "Mbala mitano = cinq ignames.",
        "act": {
          "scene": "obi",
          "line": "Memela ngai mbala mitano.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "ln-k2b3-q19",
        "type": "type-answer",
        "question": "Type \"One\" in Lingala",
        "questionFr": "Écris « Un » en lingala",
        "correctAnswer": "Moko",
        "explain": "\"Moko\" = One.",
        "explainFr": "« Moko » = Un."
      },
      {
        "id": "ln-k2b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Lingala?",
        "questionFr": "Comment dit-on « Un » en lingala ?",
        "correctAnswer": "Moko",
        "options": [
          "Boni?",
          "Mibale",
          "Moko",
          "Misato"
        ],
        "explain": "\"Moko\" = One.",
        "explainFr": "« Moko » = Un."
      }
    ]
  },
  {
    "id": "ln-k2b-4",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ntango nini? Mpo na nini? When and why",
    "titleFr": "Ntango nini ? Mpo na nini ? Quand et pourquoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2b4-q1",
        "type": "multiple-choice",
        "question": "Esengo: \"Okoya ntango nini?\" What does she ask?",
        "questionFr": "Esengo : « Okoya ntango nini ? » Que demande-t-elle ?",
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
          "line": "Okoya ntango nini?",
          "reply": "Lobi!"
        }
      },
      {
        "id": "ln-k2b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Ntango nini?\" mean?",
        "questionFr": "Que veut dire « Ntango nini? » ?",
        "correctAnswer": "When?",
        "options": [
          "Now",
          "I am hungry",
          "Rain is coming",
          "When?"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "La pluie arrive",
          "Quand ?"
        ],
        "explain": "\"Ntango nini\" = what time, when.",
        "explainFr": "« Ntango nini » = quel moment, quand."
      },
      {
        "id": "ln-k2b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Mpo na nini?\" mean?",
        "questionFr": "Que veut dire « Mpo na nini? » ?",
        "correctAnswer": "Why?",
        "options": [
          "I am hungry",
          "Because",
          "Now",
          "Why?"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "J'ai faim",
          "Parce que",
          "Maintenant",
          "Pourquoi ?"
        ],
        "explain": "\"Mpo na nini\" = for what, why.",
        "explainFr": "« Mpo na nini » = pour quoi, pourquoi."
      },
      {
        "id": "ln-k2b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Mpo\" mean?",
        "questionFr": "Que veut dire « Mpo » ?",
        "correctAnswer": "Because",
        "options": [
          "When?",
          "I am hungry",
          "Why?",
          "Because"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Quand ?",
          "J'ai faim",
          "Pourquoi ?",
          "Parce que"
        ],
        "explain": "\"Mpo\" = Because.",
        "explainFr": "« Mpo » = Parce que."
      },
      {
        "id": "ln-k2b4-q5",
        "type": "multiple-choice",
        "question": "Kiese: \"Mpo na nini ozali kolela?\" What does he ask?",
        "questionFr": "Kiese : « Mpo na nini ozali kolela ? » Que demande-t-il ?",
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
        "id": "ln-k2b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Mbula ezali koya\" mean?",
        "questionFr": "Que veut dire « Mbula ezali koya » ?",
        "correctAnswer": "Rain is coming",
        "options": [
          "When?",
          "Now",
          "I am hungry",
          "Rain is coming"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "Quand ?",
          "Maintenant",
          "J'ai faim",
          "La pluie arrive"
        ],
        "explain": "\"Mbula ezali koya\" = Rain is coming.",
        "explainFr": "« Mbula ezali koya » = La pluie arrive."
      },
      {
        "id": "ln-k2b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Nazali na nzala\" mean?",
        "questionFr": "Que veut dire « Nazali na nzala » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "Now",
          "I am hungry",
          "Rain is coming",
          "When?"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "La pluie arrive",
          "Quand ?"
        ],
        "explain": "\"Nazali na nzala\" = I am with hunger: I am hungry.",
        "explainFr": "« Nazali na nzala » = je suis avec la faim : j'ai faim."
      },
      {
        "id": "ln-k2b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Sikoyo\" mean?",
        "questionFr": "Que veut dire « Sikoyo » ?",
        "correctAnswer": "Now",
        "options": [
          "Now",
          "Why?",
          "When?",
          "I am hungry"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "Maintenant",
          "Pourquoi ?",
          "Quand ?",
          "J'ai faim"
        ],
        "explain": "\"Sikoyo\" = Now.",
        "explainFr": "« Sikoyo » = Maintenant."
      },
      {
        "id": "ln-k2b4-q9",
        "type": "multiple-choice",
        "question": "\"Nazali kozonga na ndako mpo nazali na nzala.\" Why is he going home?",
        "questionFr": "« Nazali kozonga na ndako mpo nazali na nzala. » Pourquoi rentre-t-il ?",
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
        "explain": "\"Mpo\" = because; \"nazali na nzala\" = I am hungry.",
        "explainFr": "« Mpo » = parce que ; « nazali na nzala » = j'ai faim."
      },
      {
        "id": "ln-k2b4-q10",
        "type": "type-answer",
        "question": "Type \"Because\" in Lingala",
        "questionFr": "Écris « Parce que » en lingala",
        "correctAnswer": "Mpo",
        "explain": "\"Mpo\" = Because.",
        "explainFr": "« Mpo » = Parce que."
      },
      {
        "id": "ln-k2b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Lingala?",
        "questionFr": "Comment dit-on « Parce que » en lingala ?",
        "correctAnswer": "Mpo",
        "options": [
          "Ntango nini?",
          "Mpo na nini?",
          "Sikoyo",
          "Mpo"
        ],
        "explain": "\"Mpo\" = Because.",
        "explainFr": "« Mpo » = Parce que."
      },
      {
        "id": "ln-k2b4-q12",
        "type": "type-answer",
        "question": "Type \"Why?\" in Lingala",
        "questionFr": "Écris « Pourquoi ? » en lingala",
        "correctAnswer": "Mpo na nini",
        "explain": "\"Mpo na nini\" = for what, why.",
        "explainFr": "« Mpo na nini » = pour quoi, pourquoi."
      },
      {
        "id": "ln-k2b4-q13",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Mbula ezali koya! Zwa kitunga.\"",
        "questionFr": "Fais ce que dit Esengo : « Mbula ezali koya! Zwa kitunga. »",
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
        "explain": "\"Mbula ezali koya\" = the rain is coming: take the basket in.",
        "explainFr": "« Mbula ezali koya » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Mbula ezali koya! Zwa kitunga.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Lingala?",
        "questionFr": "Comment dit-on « Pourquoi ? » en lingala ?",
        "correctAnswer": "Mpo na nini?",
        "options": [
          "Ntango nini?",
          "Mpo",
          "Mbula ezali koya",
          "Mpo na nini?"
        ],
        "explain": "\"Mpo na nini\" = for what, why.",
        "explainFr": "« Mpo na nini » = pour quoi, pourquoi."
      },
      {
        "id": "ln-k2b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Now\" in Lingala?",
        "questionFr": "Comment dit-on « Maintenant » en lingala ?",
        "correctAnswer": "Sikoyo",
        "options": [
          "Mbula ezali koya",
          "Nazali na nzala",
          "Sikoyo",
          "Mpo"
        ],
        "explain": "\"Sikoyo\" = Now.",
        "explainFr": "« Sikoyo » = Maintenant."
      },
      {
        "id": "ln-k2b4-q16",
        "type": "type-answer",
        "question": "Type \"When?\" in Lingala",
        "questionFr": "Écris « Quand ? » en lingala",
        "correctAnswer": "Ntango nini",
        "explain": "\"Ntango nini\" = what time, when.",
        "explainFr": "« Ntango nini » = quel moment, quand."
      },
      {
        "id": "ln-k2b4-q17",
        "type": "multiple-choice",
        "question": "Which word means \"because\"?",
        "questionFr": "Quel mot veut dire « parce que » ?",
        "correctAnswer": "Mpo",
        "options": [
          "Mpo",
          "Wapi",
          "Sikoyo",
          "Nani"
        ]
      },
      {
        "id": "ln-k2b4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Lingala?",
        "questionFr": "Comment dit-on « J'ai faim » en lingala ?",
        "correctAnswer": "Nazali na nzala",
        "options": [
          "Nazali na nzala",
          "Mpo na nini?",
          "Sikoyo",
          "Mbula ezali koya"
        ],
        "explain": "\"Nazali na nzala\" = I am with hunger: I am hungry.",
        "explainFr": "« Nazali na nzala » = je suis avec la faim : j'ai faim."
      },
      {
        "id": "ln-k2b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Rain is coming\" in Lingala?",
        "questionFr": "Comment dit-on « La pluie arrive » en lingala ?",
        "correctAnswer": "Mbula ezali koya",
        "options": [
          "Mbula ezali koya",
          "Mpo na nini?",
          "Nazali na nzala",
          "Ntango nini?"
        ],
        "explain": "\"Mbula ezali koya\" = Rain is coming.",
        "explainFr": "« Mbula ezali koya » = La pluie arrive."
      },
      {
        "id": "ln-k2b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Lingala?",
        "questionFr": "Comment dit-on « Quand ? » en lingala ?",
        "correctAnswer": "Ntango nini?",
        "options": [
          "Ntango nini?",
          "Mpo",
          "Nazali na nzala",
          "Mbula ezali koya"
        ],
        "explain": "\"Ntango nini\" = what time, when.",
        "explainFr": "« Ntango nini » = quel moment, quand."
      }
    ]
  },
  {
    "id": "ln-k2b-5",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the questions chest",
    "titleFr": "Révision : le coffre des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2b5-q1",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Nani",
        "options": [
          "Nani",
          "Nini",
          "Wapi",
          "Boni"
        ]
      },
      {
        "id": "ln-k2b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Nazali na nzala\" mean?",
        "questionFr": "Que veut dire « Nazali na nzala » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "Now",
          "I am hungry",
          "Rain is coming",
          "When?"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "La pluie arrive",
          "Quand ?"
        ],
        "explain": "\"Nazali na nzala\" = I am with hunger: I am hungry.",
        "explainFr": "« Nazali na nzala » = je suis avec la faim : j'ai faim."
      },
      {
        "id": "ln-k2b5-q3",
        "type": "multiple-choice",
        "question": "Is the market near? Esengo: \"Te, ezali mosika.\" What does she mean?",
        "questionFr": "Le marché est-il près ? Esengo : « Te, ezali mosika. » Que veut-elle dire ?",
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
        "id": "ln-k2b5-q4",
        "type": "multiple-choice",
        "question": "Koko Ndombe asks: \"Nalingi mbala minei.\" Give the right number.",
        "questionFr": "Koko Ndombe demande : « Nalingi mbala minei. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Nalingi\" = I want. Mbala minei = four yams.",
        "explainFr": "« Nalingi » = je veux. Mbala minei = quatre ignames.",
        "act": {
          "scene": "obi",
          "line": "Nalingi mbala minei.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ln-k2b5-q5",
        "type": "multiple-choice",
        "question": "What does \"Oyo nini?\" mean?",
        "questionFr": "Que veut dire « Oyo nini? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "Who?",
          "It is true, that is right",
          "What is this?",
          "Who is it?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qui ?",
          "C'est vrai",
          "Qu'est-ce que c'est ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Oyo\" = this.",
        "explainFr": "« Oyo » = ceci."
      },
      {
        "id": "ln-k2b5-q6",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Mbula ezali koya! Zwa kitunga.\"",
        "questionFr": "Fais ce que dit Esengo : « Mbula ezali koya! Zwa kitunga. »",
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
        "explain": "\"Mbula ezali koya\" = the rain is coming: take the basket in.",
        "explainFr": "« Mbula ezali koya » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Mbula ezali koya! Zwa kitunga.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2b5-q7",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Palado, pesa ngai kopo oyo.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Palado, pesa ngai kopo oyo. »",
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
        "explain": "\"Kopo oyo\" = this cup.",
        "explainFr": "« Kopo oyo » = cette tasse.",
        "act": {
          "scene": "obi",
          "line": "Palado, pesa ngai kopo oyo.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2b5-q8",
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
        "explain": "\"Eteyelo ezali na loboko ya mobali\" = the school is on the right. \"Kuna\" = there.",
        "explainFr": "« Eteyelo ezali na loboko ya mobali » = l'école est à droite. « Kuna » = là-bas.",
        "place": {
          "kind": "road",
          "line": "Eteyelo ezali na loboko ya mobali. Kende kuna!"
        }
      },
      {
        "id": "ln-k2b5-q9",
        "type": "multiple-choice",
        "question": "What does \"Mosika\" mean?",
        "questionFr": "Que veut dire « Mosika » ?",
        "correctAnswer": "Far",
        "options": [
          "Where?",
          "I am going home",
          "Far",
          "Near, close by"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Où ?",
          "Je rentre à la maison",
          "Loin",
          "Tout près"
        ],
        "explain": "\"Mosika\" = Far.",
        "explainFr": "« Mosika » = Loin."
      },
      {
        "id": "ln-k2b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Lingala?",
        "questionFr": "Comment dit-on « Trois » en lingala ?",
        "correctAnswer": "Misato",
        "options": [
          "Mitano",
          "Misato",
          "Minei",
          "Boni?"
        ],
        "explain": "\"Misato\" = Three.",
        "explainFr": "« Misato » = Trois."
      },
      {
        "id": "ln-k2b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Lingala?",
        "questionFr": "Comment dit-on « Un » en lingala ?",
        "correctAnswer": "Moko",
        "options": [
          "Boni?",
          "Mibale",
          "Moko",
          "Misato"
        ],
        "explain": "\"Moko\" = One.",
        "explainFr": "« Moko » = Un."
      },
      {
        "id": "ln-k2b5-q12",
        "type": "multiple-choice",
        "question": "What does \"Nazali kozonga na ndako\" mean?",
        "questionFr": "Que veut dire « Nazali kozonga na ndako » ?",
        "correctAnswer": "I am going home",
        "options": [
          "Near, close by",
          "I am going home",
          "Where is it?",
          "Where are you going?"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Tout près",
          "Je rentre à la maison",
          "Où est-ce ?",
          "Où vas-tu ?"
        ],
        "explain": "\"Nazali kozonga na ndako\" = I am going home.",
        "explainFr": "« Nazali kozonga na ndako » = Je rentre à la maison."
      },
      {
        "id": "ln-k2b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Who is it?\" in Lingala?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en lingala ?",
        "correctAnswer": "Ezali nani?",
        "options": [
          "Oyo",
          "Ya solo",
          "Ezali nani?",
          "Oyo nini?"
        ],
        "explain": "\"Ezali nani?\" = Who is it?",
        "explainFr": "« Ezali nani? » = Qui est-ce ?"
      },
      {
        "id": "ln-k2b5-q14",
        "type": "type-answer",
        "question": "Type \"How many? How much?\" in Lingala",
        "questionFr": "Écris « Combien ? » en lingala",
        "correctAnswer": "Boni",
        "explain": "\"Boni\" = how, and how many.",
        "explainFr": "« Boni » = comment, et combien."
      },
      {
        "id": "ln-k2b5-q15",
        "type": "multiple-choice",
        "question": "What does \"Mpo\" mean?",
        "questionFr": "Que veut dire « Mpo » ?",
        "correctAnswer": "Because",
        "options": [
          "When?",
          "I am hungry",
          "Why?",
          "Because"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Quand ?",
          "J'ai faim",
          "Pourquoi ?",
          "Parce que"
        ],
        "explain": "\"Mpo\" = Because.",
        "explainFr": "« Mpo » = Parce que."
      },
      {
        "id": "ln-k2b5-q16",
        "type": "multiple-choice",
        "question": "What does \"Mibale\" mean?",
        "questionFr": "Que veut dire « Mibale » ?",
        "correctAnswer": "Two",
        "options": [
          "One",
          "Five",
          "Two",
          "Three"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Un",
          "Cinq",
          "Deux",
          "Trois"
        ],
        "explain": "\"Mibale\" = Two.",
        "explainFr": "« Mibale » = Deux."
      },
      {
        "id": "ln-k2b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Lingala?",
        "questionFr": "Comment dit-on « Quand ? » en lingala ?",
        "correctAnswer": "Ntango nini?",
        "options": [
          "Ntango nini?",
          "Mpo",
          "Nazali na nzala",
          "Mbula ezali koya"
        ],
        "explain": "\"Ntango nini\" = what time, when.",
        "explainFr": "« Ntango nini » = quel moment, quand."
      },
      {
        "id": "ln-k2b5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Lingala?",
        "questionFr": "Comment dit-on « Où vas-tu ? » en lingala ?",
        "correctAnswer": "Ozali kokende wapi?",
        "options": [
          "Penepene",
          "Ozali kokende wapi?",
          "Mosika",
          "Wapi?"
        ],
        "explain": "\"Ozali kokende\" = you are going.",
        "explainFr": "« Ozali kokende » = tu es en train d'aller."
      },
      {
        "id": "ln-k2b5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It is true, that is right\" in Lingala?",
        "questionFr": "Comment dit-on « C'est vrai » en lingala ?",
        "correctAnswer": "Ya solo",
        "options": [
          "Oyo nini?",
          "Ezali nani?",
          "Ya solo",
          "Nini?"
        ],
        "explain": "\"Solo\" = truth.",
        "explainFr": "« Solo » = la vérité."
      },
      {
        "id": "ln-k2b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Ntango nini?\" mean?",
        "questionFr": "Que veut dire « Ntango nini? » ?",
        "correctAnswer": "When?",
        "options": [
          "Now",
          "I am hungry",
          "Rain is coming",
          "When?"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "La pluie arrive",
          "Quand ?"
        ],
        "explain": "\"Ntango nini\" = what time, when.",
        "explainFr": "« Ntango nini » = quel moment, quand."
      }
    ]
  },
  {
    "id": "ln-k2b-6",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Mituna na lopango: questions at the compound",
    "titleFr": "Mituna na lopango : des questions à la parcelle",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2b6-q1",
        "type": "multiple-choice",
        "question": "Kiese: \"Ozali kokende wapi?\" You are going to the market. What do you say?",
        "questionFr": "Kiese : « Ozali kokende wapi ? » Tu vas au marché. Que dis-tu ?",
        "correctAnswer": "Nazali kokende na zando",
        "options": [
          "Nazali kokende na zando",
          "Nazali kozonga na ndako",
          "Nazali kokende na eteyelo",
          "Ezali nani"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ozali kokende wapi?"
        }
      },
      {
        "id": "ln-k2b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Minei\" mean?",
        "questionFr": "Que veut dire « Minei » ?",
        "correctAnswer": "Four",
        "options": [
          "Two",
          "Four",
          "One",
          "Three"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Deux",
          "Quatre",
          "Un",
          "Trois"
        ],
        "explain": "\"Minei\" = Four.",
        "explainFr": "« Minei » = Quatre."
      },
      {
        "id": "ln-k2b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Lingala?",
        "questionFr": "Comment dit-on « Où ? » en lingala ?",
        "correctAnswer": "Wapi?",
        "options": [
          "Penepene",
          "Nazali kozonga na ndako",
          "Wapi?",
          "Ezali wapi?"
        ],
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      },
      {
        "id": "ln-k2b6-q4",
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
        "explain": "Straight on to the market.",
        "explainFr": "Tout droit vers le marché.",
        "place": {
          "kind": "road",
          "line": "Kende sembo!"
        }
      },
      {
        "id": "ln-k2b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Lingala?",
        "questionFr": "Comment dit-on « Deux » en lingala ?",
        "correctAnswer": "Mibale",
        "options": [
          "Minei",
          "Mitano",
          "Mibale",
          "Misato"
        ],
        "explain": "\"Mibale\" = Two.",
        "explainFr": "« Mibale » = Deux."
      },
      {
        "id": "ln-k2b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Boni?\" mean?",
        "questionFr": "Que veut dire « Boni? » ?",
        "correctAnswer": "How many? How much?",
        "options": [
          "Five",
          "How many? How much?",
          "One",
          "Four"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Cinq",
          "Combien ?",
          "Un",
          "Quatre"
        ],
        "explain": "\"Boni\" = how, and how many.",
        "explainFr": "« Boni » = comment, et combien."
      },
      {
        "id": "ln-k2b6-q7",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Pesa ngai mbala mibale.\" Give the right number.",
        "questionFr": "Esengo demande : « Pesa ngai mbala mibale. » Donne le bon nombre.",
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
          "line": "Pesa ngai mbala mibale.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "ln-k2b6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Lingala?",
        "questionFr": "Comment dit-on « Quand ? » en lingala ?",
        "correctAnswer": "Ntango nini?",
        "options": [
          "Ntango nini?",
          "Mpo",
          "Nazali na nzala",
          "Mbula ezali koya"
        ],
        "explain": "\"Ntango nini\" = what time, when.",
        "explainFr": "« Ntango nini » = quel moment, quand."
      },
      {
        "id": "ln-k2b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Lingala?",
        "questionFr": "Comment dit-on « Où vas-tu ? » en lingala ?",
        "correctAnswer": "Ozali kokende wapi?",
        "options": [
          "Penepene",
          "Ozali kokende wapi?",
          "Mosika",
          "Wapi?"
        ],
        "explain": "\"Ozali kokende\" = you are going.",
        "explainFr": "« Ozali kokende » = tu es en train d'aller."
      },
      {
        "id": "ln-k2b6-q10",
        "type": "multiple-choice",
        "question": "Koko holds up his cane: \"Oyo nini?\" What is he asking?",
        "questionFr": "Koko lève sa canne : « Oyo nini ? » Que demande-t-il ?",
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
        "id": "ln-k2b6-q11",
        "type": "multiple-choice",
        "question": "What does \"Nazali na nzala\" mean?",
        "questionFr": "Que veut dire « Nazali na nzala » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "Now",
          "I am hungry",
          "Rain is coming",
          "When?"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "La pluie arrive",
          "Quand ?"
        ],
        "explain": "\"Nazali na nzala\" = I am with hunger: I am hungry.",
        "explainFr": "« Nazali na nzala » = je suis avec la faim : j'ai faim."
      },
      {
        "id": "ln-k2b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Mitano\" mean?",
        "questionFr": "Que veut dire « Mitano » ?",
        "correctAnswer": "Five",
        "options": [
          "Two",
          "One",
          "Five",
          "Four"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Deux",
          "Un",
          "Cinq",
          "Quatre"
        ],
        "explain": "\"Mitano\" = Five.",
        "explainFr": "« Mitano » = Cinq."
      },
      {
        "id": "ln-k2b6-q13",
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
        "explain": "Left to go home.",
        "explainFr": "À gauche pour rentrer.",
        "place": {
          "kind": "road",
          "line": "Kende na loboko ya mwasi, zonga na ndako."
        }
      },
      {
        "id": "ln-k2b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"This\" in Lingala?",
        "questionFr": "Comment dit-on « Ceci » en lingala ?",
        "correctAnswer": "Oyo",
        "options": [
          "Oyo",
          "Ya solo",
          "Nini?",
          "Oyo nini?"
        ],
        "explain": "\"Oyo\" = This.",
        "explainFr": "« Oyo » = Ceci."
      },
      {
        "id": "ln-k2b6-q15",
        "type": "type-answer",
        "question": "Type \"When?\" in Lingala",
        "questionFr": "Écris « Quand ? » en lingala",
        "correctAnswer": "Ntango nini",
        "explain": "\"Ntango nini\" = what time, when.",
        "explainFr": "« Ntango nini » = quel moment, quand."
      },
      {
        "id": "ln-k2b6-q16",
        "type": "multiple-choice",
        "question": "Koko Ndombe asks: \"Nalingi mbala misato.\" Give the right number.",
        "questionFr": "Koko Ndombe demande : « Nalingi mbala misato. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three yams for Koko.",
        "explainFr": "Trois ignames pour Koko.",
        "act": {
          "scene": "obi",
          "line": "Nalingi mbala misato.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ln-k2b6-q17",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Nani",
        "options": [
          "Nani",
          "Nini",
          "Wapi",
          "Boni"
        ]
      },
      {
        "id": "ln-k2b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Now\" in Lingala?",
        "questionFr": "Comment dit-on « Maintenant » en lingala ?",
        "correctAnswer": "Sikoyo",
        "options": [
          "Mbula ezali koya",
          "Nazali na nzala",
          "Sikoyo",
          "Mpo"
        ],
        "explain": "\"Sikoyo\" = Now.",
        "explainFr": "« Sikoyo » = Maintenant."
      },
      {
        "id": "ln-k2b6-q19",
        "type": "multiple-choice",
        "question": "\"Mpo na nini oyei?\" The best answer:",
        "questionFr": "« Mpo na nini oyei ? » La meilleure réponse :",
        "correctAnswer": "Mpo nalingi komona yo",
        "options": [
          "Mpo nalingi komona yo",
          "Boni",
          "Nani",
          "Oyo nini"
        ],
        "explain": "\"Mpo na nini oyei?\" = why did you come? \"Because I want to see you.\"",
        "explainFr": "« Mpo na nini oyei ? » = pourquoi es-tu venu ? « Parce que je veux te voir. »"
      },
      {
        "id": "ln-k2b6-q20",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Lingala",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en lingala",
        "correctAnswer": "Oyo nini",
        "explain": "\"Oyo\" = this.",
        "explainFr": "« Oyo » = ceci."
      }
    ]
  },
  {
    "id": "ln-k2b-7",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The questions test",
    "titleFr": "L'épreuve des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2b7-q1",
        "type": "multiple-choice",
        "question": "The questions test. Koko points at the market road: \"Zando ezali wapi?\" Where is it?",
        "questionFr": "L'épreuve des questions. Koko montre la route du marché : « Zando ezali wapi ? » Où est-il ?",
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
          "line": "Zando ezali wapi?"
        }
      },
      {
        "id": "ln-k2b7-m1",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Nani",
        "options": [
          "Nani",
          "Nini",
          "Wapi",
          "Boni"
        ]
      },
      {
        "id": "ln-k2b7-m2",
        "type": "type-answer",
        "question": "Type \"How many? How much?\" in Lingala",
        "questionFr": "Écris « Combien ? » en lingala",
        "correctAnswer": "Boni",
        "explain": "\"Boni\" = how, and how many.",
        "explainFr": "« Boni » = comment, et combien."
      },
      {
        "id": "ln-k2b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Nazali na nzala\" mean?",
        "questionFr": "Que veut dire « Nazali na nzala » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "Now",
          "I am hungry",
          "Rain is coming",
          "When?"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "Maintenant",
          "J'ai faim",
          "La pluie arrive",
          "Quand ?"
        ],
        "explain": "\"Nazali na nzala\" = I am with hunger: I am hungry.",
        "explainFr": "« Nazali na nzala » = je suis avec la faim : j'ai faim."
      },
      {
        "id": "ln-k2b7-m4",
        "type": "multiple-choice",
        "question": "What does \"Nini?\" mean?",
        "questionFr": "Que veut dire « Nini? » ?",
        "correctAnswer": "What?",
        "options": [
          "What?",
          "What is this?",
          "It is true, that is right",
          "Who is it?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Quoi ?",
          "Qu'est-ce que c'est ?",
          "C'est vrai",
          "Qui est-ce ?"
        ],
        "explain": "\"Nini?\" = What?",
        "explainFr": "« Nini? » = Quoi ?"
      },
      {
        "id": "ln-k2b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Lingala?",
        "questionFr": "Comment dit-on « Quand ? » en lingala ?",
        "correctAnswer": "Ntango nini?",
        "options": [
          "Ntango nini?",
          "Mpo",
          "Nazali na nzala",
          "Mbula ezali koya"
        ],
        "explain": "\"Ntango nini\" = what time, when.",
        "explainFr": "« Ntango nini » = quel moment, quand."
      },
      {
        "id": "ln-k2b7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Lingala?",
        "questionFr": "Comment dit-on « Où est-ce ? » en lingala ?",
        "correctAnswer": "Ezali wapi?",
        "options": [
          "Nazali kozonga na ndako",
          "Ozali kokende wapi?",
          "Ezali wapi?",
          "Mosika"
        ],
        "explain": "\"Ezali wapi?\" = Where is it?",
        "explainFr": "« Ezali wapi? » = Où est-ce ?"
      },
      {
        "id": "ln-k2b7-m7",
        "type": "type-answer",
        "question": "Type \"Where?\" in Lingala",
        "questionFr": "Écris « Où ? » en lingala",
        "correctAnswer": "Wapi",
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      },
      {
        "id": "ln-k2b7-m8",
        "type": "type-answer",
        "question": "Type \"What is this?\" in Lingala",
        "questionFr": "Écris « Qu'est-ce que c'est ? » en lingala",
        "correctAnswer": "Oyo nini",
        "explain": "\"Oyo\" = this.",
        "explainFr": "« Oyo » = ceci."
      },
      {
        "id": "ln-k2b7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Rain is coming\" in Lingala?",
        "questionFr": "Comment dit-on « La pluie arrive » en lingala ?",
        "correctAnswer": "Mbula ezali koya",
        "options": [
          "Mbula ezali koya",
          "Mpo na nini?",
          "Nazali na nzala",
          "Ntango nini?"
        ],
        "explain": "\"Mbula ezali koya\" = Rain is coming.",
        "explainFr": "« Mbula ezali koya » = La pluie arrive."
      },
      {
        "id": "ln-k2b7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Lingala?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en lingala ?",
        "correctAnswer": "Nazali kozonga na ndako",
        "options": [
          "Nazali kozonga na ndako",
          "Wapi?",
          "Penepene",
          "Mosika"
        ],
        "explain": "\"Nazali kozonga na ndako\" = I am going home.",
        "explainFr": "« Nazali kozonga na ndako » = Je rentre à la maison."
      },
      {
        "id": "ln-k2b7-m11",
        "type": "type-answer",
        "question": "Type \"Why?\" in Lingala",
        "questionFr": "Écris « Pourquoi ? » en lingala",
        "correctAnswer": "Mpo na nini",
        "explain": "\"Mpo na nini\" = for what, why.",
        "explainFr": "« Mpo na nini » = pour quoi, pourquoi."
      },
      {
        "id": "ln-k2b7-m12",
        "type": "multiple-choice",
        "question": "What does \"Moko\" mean?",
        "questionFr": "Que veut dire « Moko » ?",
        "correctAnswer": "One",
        "options": [
          "Five",
          "One",
          "Three",
          "Four"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Cinq",
          "Un",
          "Trois",
          "Quatre"
        ],
        "explain": "\"Moko\" = One.",
        "explainFr": "« Moko » = Un."
      },
      {
        "id": "ln-k2b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Lingala?",
        "questionFr": "Comment dit-on « Qui ? » en lingala ?",
        "correctAnswer": "Nani?",
        "options": [
          "Nani?",
          "Oyo",
          "Ya solo",
          "Nini?"
        ],
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "ln-k2b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Lingala?",
        "questionFr": "Comment dit-on « Deux » en lingala ?",
        "correctAnswer": "Mibale",
        "options": [
          "Minei",
          "Mitano",
          "Mibale",
          "Misato"
        ],
        "explain": "\"Mibale\" = Two.",
        "explainFr": "« Mibale » = Deux."
      },
      {
        "id": "ln-k2b7-m15",
        "type": "multiple-choice",
        "question": "Koko Ndombe asks: \"Nalingi mbala misato.\" Give the right number.",
        "questionFr": "Koko Ndombe demande : « Nalingi mbala misato. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three yams for Koko.",
        "explainFr": "Trois ignames pour Koko.",
        "act": {
          "scene": "obi",
          "line": "Nalingi mbala misato.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "ln-k2b7-m16",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Pesa ngai mbala mibale.\" Give the right number.",
        "questionFr": "Esengo demande : « Pesa ngai mbala mibale. » Donne le bon nombre.",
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
          "line": "Pesa ngai mbala mibale.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "ln-k2b7-m17",
        "type": "multiple-choice",
        "question": "What does \"Ozali kokende wapi?\" mean?",
        "questionFr": "Que veut dire « Ozali kokende wapi? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Where?",
          "Far",
          "Where are you going?",
          "Where is it?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Où ?",
          "Loin",
          "Où vas-tu ?",
          "Où est-ce ?"
        ],
        "explain": "\"Ozali kokende\" = you are going.",
        "explainFr": "« Ozali kokende » = tu es en train d'aller."
      },
      {
        "id": "ln-k2b7-m18",
        "type": "multiple-choice",
        "question": "What does \"Boni?\" mean?",
        "questionFr": "Que veut dire « Boni? » ?",
        "correctAnswer": "How many? How much?",
        "options": [
          "Five",
          "How many? How much?",
          "One",
          "Four"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Cinq",
          "Combien ?",
          "Un",
          "Quatre"
        ],
        "explain": "\"Boni\" = how, and how many.",
        "explainFr": "« Boni » = comment, et combien."
      },
      {
        "id": "ln-k2b7-q20",
        "type": "multiple-choice",
        "question": "Koko nods: \"Oyebi kotuna!\" What does he say?",
        "questionFr": "Koko hoche la tête : « Oyebi kotuna ! » Que dit-il ?",
        "correctAnswer": "You know how to ask!",
        "options": [
          "You know how to ask!",
          "You are lost!",
          "Go home!",
          "Bring the yam!"
        ],
        "correctAnswerFr": "Tu sais poser des questions !",
        "optionsFr": [
          "Tu sais poser des questions !",
          "Tu es perdu !",
          "Rentre !",
          "Apporte l'igname !"
        ],
        "explain": "\"Oyebi\" = you know, \"kotuna\" = to ask.",
        "explainFr": "« Oyebi » = tu sais, « kotuna » = demander.",
        "talk": {
          "who": "elder",
          "line": "Oyebi kotuna!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ln-k2c-1",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Masese: what sayings are",
    "titleFr": "Masese : ce que sont les proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2c1-q1",
        "type": "multiple-choice",
        "question": "Koko says \"Yoka lisese oyo.\" What is he going to do?",
        "questionFr": "Koko dit « Yoka lisese oyo. » Que va-t-il faire ?",
        "correctAnswer": "Tell a saying",
        "options": [
          "Tell a saying",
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
          "line": "Yoka lisese oyo, mwana na ngai."
        }
      },
      {
        "id": "ln-k2c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Lisese\" mean?",
        "questionFr": "Que veut dire « Lisese » ?",
        "correctAnswer": "A saying, proverb",
        "options": [
          "A saying, proverb",
          "The ancestors",
          "Listen, hear",
          "Cleverness, intelligence"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Un proverbe",
          "Les ancêtres",
          "Écoute",
          "Intelligence"
        ],
        "explain": "\"Lisese\" (plural masese) = a saying, a proverb.",
        "explainFr": "« Lisese » (pluriel masese) = un proverbe."
      },
      {
        "id": "ln-k2c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Masese\" mean?",
        "questionFr": "Que veut dire « Masese » ?",
        "correctAnswer": "Sayings, proverbs",
        "options": [
          "The ancestors",
          "Sayings, proverbs",
          "A saying, proverb",
          "Wisdom"
        ],
        "correctAnswerFr": "Proverbes",
        "optionsFr": [
          "Les ancêtres",
          "Proverbes",
          "Un proverbe",
          "Sagesse"
        ],
        "explain": "\"Masese\" = Sayings, proverbs.",
        "explainFr": "« Masese » = Proverbes."
      },
      {
        "id": "ln-k2c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Bwanya\" mean?",
        "questionFr": "Que veut dire « Bwanya » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Sayings, proverbs",
          "The ancestors",
          "Wisdom",
          "Cleverness, intelligence"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Proverbes",
          "Les ancêtres",
          "Sagesse",
          "Intelligence"
        ],
        "explain": "\"Bwanya\" = Wisdom.",
        "explainFr": "« Bwanya » = Sagesse."
      },
      {
        "id": "ln-k2c1-q5",
        "type": "multiple-choice",
        "question": "Koko: \"Masese ezali bwanya ya bankoko.\" What does he mean?",
        "questionFr": "Koko : « Masese ezali bwanya ya bankoko. » Que veut-il dire ?",
        "correctAnswer": "Sayings are the wisdom of the ancestors",
        "options": [
          "Sayings are the wisdom of the ancestors",
          "Sayings are for children only",
          "Sayings are songs",
          "Sayings are new"
        ],
        "correctAnswerFr": "Les proverbes sont la sagesse des ancêtres",
        "optionsFr": [
          "Les proverbes sont la sagesse des ancêtres",
          "Les proverbes sont pour les enfants",
          "Les proverbes sont des chansons",
          "Les proverbes sont nouveaux"
        ]
      },
      {
        "id": "ln-k2c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Mayele\" mean?",
        "questionFr": "Que veut dire « Mayele » ?",
        "correctAnswer": "Cleverness, intelligence",
        "options": [
          "A saying, proverb",
          "Cleverness, intelligence",
          "Listen, hear",
          "Sayings, proverbs"
        ],
        "correctAnswerFr": "Intelligence",
        "optionsFr": [
          "Un proverbe",
          "Intelligence",
          "Écoute",
          "Proverbes"
        ],
        "explain": "\"Mayele\" = Cleverness, intelligence.",
        "explainFr": "« Mayele » = Intelligence."
      },
      {
        "id": "ln-k2c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Bankoko\" mean?",
        "questionFr": "Que veut dire « Bankoko » ?",
        "correctAnswer": "The ancestors",
        "options": [
          "The ancestors",
          "A saying, proverb",
          "Sayings, proverbs",
          "Wisdom"
        ],
        "correctAnswerFr": "Les ancêtres",
        "optionsFr": [
          "Les ancêtres",
          "Un proverbe",
          "Proverbes",
          "Sagesse"
        ],
        "explain": "\"Bankoko\" = grandparents, the ancestors.",
        "explainFr": "« Bankoko » = les grands-parents, les ancêtres."
      },
      {
        "id": "ln-k2c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Yoka\" mean?",
        "questionFr": "Que veut dire « Yoka » ?",
        "correctAnswer": "Listen, hear",
        "options": [
          "Wisdom",
          "Listen, hear",
          "The ancestors",
          "A saying, proverb"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Sagesse",
          "Écoute",
          "Les ancêtres",
          "Un proverbe"
        ],
        "explain": "\"Yoka\" = Listen, hear.",
        "explainFr": "« Yoka » = Écoute."
      },
      {
        "id": "ln-k2c1-q9",
        "type": "multiple-choice",
        "question": "Who usually speaks in sayings at a family meeting?",
        "questionFr": "Qui parle souvent en proverbes à une réunion de famille ?",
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
        "explain": "Elders use masese to give advice without pointing at anyone: listen for the meaning.",
        "explainFr": "Les anciens utilisent les masese pour conseiller sans viser personne : écoute le sens."
      },
      {
        "id": "ln-k2c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"The ancestors\" in Lingala?",
        "questionFr": "Comment dit-on « Les ancêtres » en lingala ?",
        "correctAnswer": "Bankoko",
        "options": [
          "Bwanya",
          "Bankoko",
          "Masese",
          "Mayele"
        ],
        "explain": "\"Bankoko\" = grandparents, the ancestors.",
        "explainFr": "« Bankoko » = les grands-parents, les ancêtres."
      },
      {
        "id": "ln-k2c1-q11",
        "type": "type-answer",
        "question": "Type \"A saying, proverb\" in Lingala",
        "questionFr": "Écris « Un proverbe » en lingala",
        "correctAnswer": "Lisese",
        "explain": "\"Lisese\" (plural masese) = a saying, a proverb.",
        "explainFr": "« Lisese » (pluriel masese) = un proverbe."
      },
      {
        "id": "ln-k2c1-q12",
        "type": "type-answer",
        "question": "Type \"Sayings, proverbs\" in Lingala",
        "questionFr": "Écris « Proverbes » en lingala",
        "correctAnswer": "Masese",
        "explain": "\"Masese\" = Sayings, proverbs.",
        "explainFr": "« Masese » = Proverbes."
      },
      {
        "id": "ln-k2c1-q13",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Fanda, yoka lisese.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Fanda, yoka lisese. »",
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
        "explain": "\"Fanda, yoka\" = sit and listen.",
        "explainFr": "« Fanda, yoka » = assieds-toi et écoute.",
        "act": {
          "scene": "obi",
          "line": "Fanda, yoka lisese.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Listen, hear\" in Lingala?",
        "questionFr": "Comment dit-on « Écoute » en lingala ?",
        "correctAnswer": "Yoka",
        "options": [
          "Lisese",
          "Yoka",
          "Masese",
          "Bwanya"
        ],
        "explain": "\"Yoka\" = Listen, hear.",
        "explainFr": "« Yoka » = Écoute."
      },
      {
        "id": "ln-k2c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Sayings, proverbs\" in Lingala?",
        "questionFr": "Comment dit-on « Proverbes » en lingala ?",
        "correctAnswer": "Masese",
        "options": [
          "Yoka",
          "Bankoko",
          "Mayele",
          "Masese"
        ],
        "explain": "\"Masese\" = Sayings, proverbs.",
        "explainFr": "« Masese » = Proverbes."
      },
      {
        "id": "ln-k2c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Cleverness, intelligence\" in Lingala?",
        "questionFr": "Comment dit-on « Intelligence » en lingala ?",
        "correctAnswer": "Mayele",
        "options": [
          "Masese",
          "Mayele",
          "Bankoko",
          "Bwanya"
        ],
        "explain": "\"Mayele\" = Cleverness, intelligence.",
        "explainFr": "« Mayele » = Intelligence."
      },
      {
        "id": "ln-k2c1-q17",
        "type": "multiple-choice",
        "question": "Which word means \"wisdom\"?",
        "questionFr": "Quel mot veut dire « sagesse » ?",
        "correctAnswer": "Bwanya",
        "options": [
          "Bwanya",
          "Mbula",
          "Mbonda",
          "Lopango"
        ]
      },
      {
        "id": "ln-k2c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Lingala?",
        "questionFr": "Comment dit-on « Sagesse » en lingala ?",
        "correctAnswer": "Bwanya",
        "options": [
          "Bwanya",
          "Masese",
          "Mayele",
          "Lisese"
        ],
        "explain": "\"Bwanya\" = Wisdom.",
        "explainFr": "« Bwanya » = Sagesse."
      },
      {
        "id": "ln-k2c1-q19",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Lingala",
        "questionFr": "Écris « Sagesse » en lingala",
        "correctAnswer": "Bwanya",
        "explain": "\"Bwanya\" = Wisdom.",
        "explainFr": "« Bwanya » = Sagesse."
      },
      {
        "id": "ln-k2c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"A saying, proverb\" in Lingala?",
        "questionFr": "Comment dit-on « Un proverbe » en lingala ?",
        "correctAnswer": "Lisese",
        "options": [
          "Lisese",
          "Bwanya",
          "Yoka",
          "Mayele"
        ],
        "explain": "\"Lisese\" (plural masese) = a saying, a proverb.",
        "explainFr": "« Lisese » (pluriel masese) = un proverbe."
      }
    ]
  },
  {
    "id": "ln-k2c-2",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Nzete moko: together we are strong",
    "titleFr": "Nzete moko : ensemble nous sommes forts",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2c2-q1",
        "type": "multiple-choice",
        "question": "Koko: \"Nzete moko esalaka zamba te.\" What does it say?",
        "questionFr": "Koko : « Nzete moko esalaka zamba te. » Que dit-il ?",
        "correctAnswer": "One tree does not make a forest",
        "options": [
          "One tree does not make a forest",
          "Trees grow fast",
          "The forest is dark",
          "Cut the tree"
        ],
        "correctAnswerFr": "Un arbre ne fait pas une forêt",
        "optionsFr": [
          "Un arbre ne fait pas une forêt",
          "Les arbres poussent vite",
          "La forêt est sombre",
          "Coupe l'arbre"
        ],
        "talk": {
          "who": "elder",
          "line": "Nzete moko esalaka zamba te."
        }
      },
      {
        "id": "ln-k2c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Nzete\" mean?",
        "questionFr": "Que veut dire « Nzete » ?",
        "correctAnswer": "Tree",
        "options": [
          "Tree",
          "One tree does not make a forest",
          "It makes, it does",
          "Forest"
        ],
        "correctAnswerFr": "Arbre",
        "optionsFr": [
          "Arbre",
          "Un arbre ne fait pas une forêt",
          "Il fait",
          "Forêt"
        ],
        "explain": "\"Nzete\" = Tree.",
        "explainFr": "« Nzete » = Arbre."
      },
      {
        "id": "ln-k2c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Zamba\" mean?",
        "questionFr": "Que veut dire « Zamba » ?",
        "correctAnswer": "Forest",
        "options": [
          "Forest",
          "It makes, it does",
          "Tree",
          "Strong, strength"
        ],
        "correctAnswerFr": "Forêt",
        "optionsFr": [
          "Forêt",
          "Il fait",
          "Arbre",
          "Fort, force"
        ],
        "explain": "\"Zamba\" = Forest.",
        "explainFr": "« Zamba » = Forêt."
      },
      {
        "id": "ln-k2c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Esalaka\" mean?",
        "questionFr": "Que veut dire « Esalaka » ?",
        "correctAnswer": "It makes, it does",
        "options": [
          "Strong, strength",
          "One tree does not make a forest",
          "It makes, it does",
          "Forest"
        ],
        "correctAnswerFr": "Il fait",
        "optionsFr": [
          "Fort, force",
          "Un arbre ne fait pas une forêt",
          "Il fait",
          "Forêt"
        ],
        "explain": "\"E-sal-aka\" = it (always) makes: -aka = something that always happens.",
        "explainFr": "« E-sal-aka » = il fait (toujours) : -aka = une chose habituelle."
      },
      {
        "id": "ln-k2c2-q5",
        "type": "multiple-choice",
        "question": "What does the saying teach?",
        "questionFr": "Que nous apprend ce proverbe ?",
        "correctAnswer": "Together we are strong",
        "options": [
          "Together we are strong",
          "Stay alone",
          "Trees are better than people",
          "Never plant trees"
        ],
        "correctAnswerFr": "Ensemble nous sommes forts",
        "optionsFr": [
          "Ensemble nous sommes forts",
          "Reste seul",
          "Les arbres valent mieux que les gens",
          "Ne plante jamais d'arbres"
        ],
        "explain": "One person alone cannot do everything: \"Elongo tozali makasi\" = together we are strong.",
        "explainFr": "Une personne seule ne peut pas tout faire : « Elongo tozali makasi » = ensemble nous sommes forts."
      },
      {
        "id": "ln-k2c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Nzete moko esalaka zamba te\" mean?",
        "questionFr": "Que veut dire « Nzete moko esalaka zamba te » ?",
        "correctAnswer": "One tree does not make a forest",
        "options": [
          "Tree",
          "Forest",
          "One tree does not make a forest",
          "Together"
        ],
        "correctAnswerFr": "Un arbre ne fait pas une forêt",
        "optionsFr": [
          "Arbre",
          "Forêt",
          "Un arbre ne fait pas une forêt",
          "Ensemble"
        ],
        "explain": "\"Nzete moko esalaka zamba te\" = One tree does not make a forest.",
        "explainFr": "« Nzete moko esalaka zamba te » = Un arbre ne fait pas une forêt."
      },
      {
        "id": "ln-k2c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Elongo\" mean?",
        "questionFr": "Que veut dire « Elongo » ?",
        "correctAnswer": "Together",
        "options": [
          "Together",
          "It makes, it does",
          "Forest",
          "Tree"
        ],
        "correctAnswerFr": "Ensemble",
        "optionsFr": [
          "Ensemble",
          "Il fait",
          "Forêt",
          "Arbre"
        ],
        "explain": "\"Elongo\" = Together.",
        "explainFr": "« Elongo » = Ensemble."
      },
      {
        "id": "ln-k2c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Makasi\" mean?",
        "questionFr": "Que veut dire « Makasi » ?",
        "correctAnswer": "Strong, strength",
        "options": [
          "One tree does not make a forest",
          "Forest",
          "Strong, strength",
          "Together"
        ],
        "correctAnswerFr": "Fort, force",
        "optionsFr": [
          "Un arbre ne fait pas une forêt",
          "Forêt",
          "Fort, force",
          "Ensemble"
        ],
        "explain": "\"Makasi\" = Strong, strength.",
        "explainFr": "« Makasi » = Fort, force."
      },
      {
        "id": "ln-k2c2-q9",
        "type": "multiple-choice",
        "question": "The whole street helps to fix Koko's roof. Which saying fits?",
        "questionFr": "Toute la rue aide à réparer le toit de Koko. Quel proverbe convient ?",
        "correctAnswer": "Nzete moko esalaka zamba te",
        "options": [
          "Nzete moko esalaka zamba te",
          "Mbula ezali koya",
          "Nazali na nzala",
          "Likambo te"
        ]
      },
      {
        "id": "ln-k2c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Lingala?",
        "questionFr": "Comment dit-on « Ensemble » en lingala ?",
        "correctAnswer": "Elongo",
        "options": [
          "Makasi",
          "Esalaka",
          "Nzete moko esalaka zamba te",
          "Elongo"
        ],
        "explain": "\"Elongo\" = Together.",
        "explainFr": "« Elongo » = Ensemble."
      },
      {
        "id": "ln-k2c2-q11",
        "type": "type-answer",
        "question": "Type \"It makes, it does\" in Lingala",
        "questionFr": "Écris « Il fait » en lingala",
        "correctAnswer": "Esalaka",
        "explain": "\"E-sal-aka\" = it (always) makes: -aka = something that always happens.",
        "explainFr": "« E-sal-aka » = il fait (toujours) : -aka = une chose habituelle."
      },
      {
        "id": "ln-k2c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"One tree does not make a forest\" in Lingala?",
        "questionFr": "Comment dit-on « Un arbre ne fait pas une forêt » en lingala ?",
        "correctAnswer": "Nzete moko esalaka zamba te",
        "options": [
          "Nzete moko esalaka zamba te",
          "Esalaka",
          "Elongo",
          "Makasi"
        ],
        "explain": "\"Nzete moko esalaka zamba te\" = One tree does not make a forest.",
        "explainFr": "« Nzete moko esalaka zamba te » = Un arbre ne fait pas une forêt."
      },
      {
        "id": "ln-k2c2-q13",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Yaka, tosala elongo.\"",
        "questionFr": "Fais ce que dit Esengo : « Yaka, tosala elongo. »",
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
        "explain": "\"Tosala elongo\" = let us work together.",
        "explainFr": "« Tosala elongo » = travaillons ensemble.",
        "act": {
          "scene": "obi",
          "line": "Yaka, tosala elongo.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Strong, strength\" in Lingala?",
        "questionFr": "Comment dit-on « Fort, force » en lingala ?",
        "correctAnswer": "Makasi",
        "options": [
          "Makasi",
          "Esalaka",
          "Elongo",
          "Nzete"
        ],
        "explain": "\"Makasi\" = Strong, strength.",
        "explainFr": "« Makasi » = Fort, force."
      },
      {
        "id": "ln-k2c2-q15",
        "type": "type-answer",
        "question": "Type \"Tree\" in Lingala",
        "questionFr": "Écris « Arbre » en lingala",
        "correctAnswer": "Nzete",
        "explain": "\"Nzete\" = Tree.",
        "explainFr": "« Nzete » = Arbre."
      },
      {
        "id": "ln-k2c2-q16",
        "type": "type-answer",
        "question": "Type \"Forest\" in Lingala",
        "questionFr": "Écris « Forêt » en lingala",
        "correctAnswer": "Zamba",
        "explain": "\"Zamba\" = Forest.",
        "explainFr": "« Zamba » = Forêt."
      },
      {
        "id": "ln-k2c2-q17",
        "type": "multiple-choice",
        "question": "Which word means \"together\"?",
        "questionFr": "Quel mot veut dire « ensemble » ?",
        "correctAnswer": "Elongo",
        "options": [
          "Elongo",
          "Zamba",
          "Nzete",
          "Mosika"
        ]
      },
      {
        "id": "ln-k2c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Tree\" in Lingala?",
        "questionFr": "Comment dit-on « Arbre » en lingala ?",
        "correctAnswer": "Nzete",
        "options": [
          "Nzete",
          "Zamba",
          "Makasi",
          "Elongo"
        ],
        "explain": "\"Nzete\" = Tree.",
        "explainFr": "« Nzete » = Arbre."
      },
      {
        "id": "ln-k2c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It makes, it does\" in Lingala?",
        "questionFr": "Comment dit-on « Il fait » en lingala ?",
        "correctAnswer": "Esalaka",
        "options": [
          "Elongo",
          "Nzete moko esalaka zamba te",
          "Esalaka",
          "Makasi"
        ],
        "explain": "\"E-sal-aka\" = it (always) makes: -aka = something that always happens.",
        "explainFr": "« E-sal-aka » = il fait (toujours) : -aka = une chose habituelle."
      },
      {
        "id": "ln-k2c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Forest\" in Lingala?",
        "questionFr": "Comment dit-on « Forêt » en lingala ?",
        "correctAnswer": "Zamba",
        "options": [
          "Nzete moko esalaka zamba te",
          "Elongo",
          "Zamba",
          "Nzete"
        ],
        "explain": "\"Zamba\" = Forest.",
        "explainFr": "« Zamba » = Forêt."
      }
    ]
  },
  {
    "id": "ln-k2c-3",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Kotuna nzela: ask the way",
    "titleFr": "Kotuna nzela : demande le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2c3-q1",
        "type": "multiple-choice",
        "question": "Koko: \"Moto oyo atunaka nzela abungaka te.\" What does it say?",
        "questionFr": "Koko : « Moto oyo atunaka nzela abungaka te. » Que dit-il ?",
        "correctAnswer": "Whoever asks the way does not get lost",
        "options": [
          "Whoever asks the way does not get lost",
          "Roads are long",
          "Never ask anything",
          "Stay at home"
        ],
        "correctAnswerFr": "Qui demande le chemin ne se perd pas",
        "optionsFr": [
          "Qui demande le chemin ne se perd pas",
          "Les routes sont longues",
          "Ne demande jamais rien",
          "Reste à la maison"
        ],
        "talk": {
          "who": "elder",
          "line": "Moto oyo atunaka nzela abungaka te."
        }
      },
      {
        "id": "ln-k2c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Nzela\" mean?",
        "questionFr": "Que veut dire « Nzela » ?",
        "correctAnswer": "Road, way",
        "options": [
          "Does not get lost",
          "Person",
          "He asks, she asks (always)",
          "Road, way"
        ],
        "correctAnswerFr": "Route, chemin",
        "optionsFr": [
          "Ne se perd pas",
          "Personne",
          "Il demande (toujours)",
          "Route, chemin"
        ],
        "explain": "\"Nzela\" = Road, way.",
        "explainFr": "« Nzela » = Route, chemin."
      },
      {
        "id": "ln-k2c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Kotuna\" mean?",
        "questionFr": "Que veut dire « Kotuna » ?",
        "correctAnswer": "To ask",
        "options": [
          "Person",
          "To ask",
          "Whoever asks the way does not get lost",
          "He asks, she asks (always)"
        ],
        "correctAnswerFr": "Demander",
        "optionsFr": [
          "Personne",
          "Demander",
          "Qui demande le chemin ne se perd pas",
          "Il demande (toujours)"
        ],
        "explain": "\"Kotuna\" = To ask.",
        "explainFr": "« Kotuna » = Demander."
      },
      {
        "id": "ln-k2c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Atunaka\" mean?",
        "questionFr": "Que veut dire « Atunaka » ?",
        "correctAnswer": "He asks, she asks (always)",
        "options": [
          "Whoever asks the way does not get lost",
          "To ask",
          "Road, way",
          "He asks, she asks (always)"
        ],
        "correctAnswerFr": "Il demande (toujours)",
        "optionsFr": [
          "Qui demande le chemin ne se perd pas",
          "Demander",
          "Route, chemin",
          "Il demande (toujours)"
        ],
        "explain": "\"Atunaka\" = He asks, she asks (always).",
        "explainFr": "« Atunaka » = Il demande (toujours)."
      },
      {
        "id": "ln-k2c3-q5",
        "type": "multiple-choice",
        "question": "What does the saying teach?",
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
        "id": "ln-k2c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Abungaka te\" mean?",
        "questionFr": "Que veut dire « Abungaka te » ?",
        "correctAnswer": "Does not get lost",
        "options": [
          "Person",
          "Road, way",
          "Does not get lost",
          "To ask"
        ],
        "correctAnswerFr": "Ne se perd pas",
        "optionsFr": [
          "Personne",
          "Route, chemin",
          "Ne se perd pas",
          "Demander"
        ],
        "explain": "\"Abungaka te\" = Does not get lost.",
        "explainFr": "« Abungaka te » = Ne se perd pas."
      },
      {
        "id": "ln-k2c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Moto\" mean?",
        "questionFr": "Que veut dire « Moto » ?",
        "correctAnswer": "Person",
        "options": [
          "Whoever asks the way does not get lost",
          "Person",
          "He asks, she asks (always)",
          "To ask"
        ],
        "correctAnswerFr": "Personne",
        "optionsFr": [
          "Qui demande le chemin ne se perd pas",
          "Personne",
          "Il demande (toujours)",
          "Demander"
        ],
        "explain": "\"Moto\" = person (also head, and fire: the tone is different).",
        "explainFr": "« Moto » = personne (aussi tête, et feu : le ton change)."
      },
      {
        "id": "ln-k2c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Moto oyo atunaka nzela abungaka te\" mean?",
        "questionFr": "Que veut dire « Moto oyo atunaka nzela abungaka te » ?",
        "correctAnswer": "Whoever asks the way does not get lost",
        "options": [
          "Does not get lost",
          "Person",
          "To ask",
          "Whoever asks the way does not get lost"
        ],
        "correctAnswerFr": "Qui demande le chemin ne se perd pas",
        "optionsFr": [
          "Ne se perd pas",
          "Personne",
          "Demander",
          "Qui demande le chemin ne se perd pas"
        ],
        "explain": "\"Moto oyo atunaka nzela abungaka te\" = Whoever asks the way does not get lost.",
        "explainFr": "« Moto oyo atunaka nzela abungaka te » = Qui demande le chemin ne se perd pas."
      },
      {
        "id": "ln-k2c3-q9",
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
        "explain": "\"Otuni nzela\" = you asked the way: good! Go straight.",
        "explainFr": "« Otuni nzela » = tu as demandé le chemin : bien ! Va tout droit.",
        "place": {
          "kind": "road",
          "line": "Otuni nzela? Malamu! Kende sembo."
        }
      },
      {
        "id": "ln-k2c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Lingala?",
        "questionFr": "Comment dit-on « Route, chemin » en lingala ?",
        "correctAnswer": "Nzela",
        "options": [
          "Moto",
          "Kotuna",
          "Abungaka te",
          "Nzela"
        ],
        "explain": "\"Nzela\" = Road, way.",
        "explainFr": "« Nzela » = Route, chemin."
      },
      {
        "id": "ln-k2c3-q11",
        "type": "type-answer",
        "question": "Type \"To ask\" in Lingala",
        "questionFr": "Écris « Demander » en lingala",
        "correctAnswer": "Kotuna",
        "explain": "\"Kotuna\" = To ask.",
        "explainFr": "« Kotuna » = Demander."
      },
      {
        "id": "ln-k2c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Whoever asks the way does not get lost\" in Lingala?",
        "questionFr": "Comment dit-on « Qui demande le chemin ne se perd pas » en lingala ?",
        "correctAnswer": "Moto oyo atunaka nzela abungaka te",
        "options": [
          "Nzela",
          "Moto",
          "Abungaka te",
          "Moto oyo atunaka nzela abungaka te"
        ],
        "explain": "\"Moto oyo atunaka nzela abungaka te\" = Whoever asks the way does not get lost.",
        "explainFr": "« Moto oyo atunaka nzela abungaka te » = Qui demande le chemin ne se perd pas."
      },
      {
        "id": "ln-k2c3-q13",
        "type": "multiple-choice",
        "question": "You don't understand the teacher. Which saying tells you to ask?",
        "questionFr": "Tu ne comprends pas le maître. Quel proverbe te dit de demander ?",
        "correctAnswer": "Moto oyo atunaka nzela abungaka te",
        "options": [
          "Moto oyo atunaka nzela abungaka te",
          "Nzete moko esalaka zamba te",
          "Mbula ezali koya",
          "Likambo te"
        ]
      },
      {
        "id": "ln-k2c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Person\" in Lingala?",
        "questionFr": "Comment dit-on « Personne » en lingala ?",
        "correctAnswer": "Moto",
        "options": [
          "Kotuna",
          "Moto",
          "Moto oyo atunaka nzela abungaka te",
          "Nzela"
        ],
        "explain": "\"Moto\" = person (also head, and fire: the tone is different).",
        "explainFr": "« Moto » = personne (aussi tête, et feu : le ton change)."
      },
      {
        "id": "ln-k2c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"To ask\" in Lingala?",
        "questionFr": "Comment dit-on « Demander » en lingala ?",
        "correctAnswer": "Kotuna",
        "options": [
          "Abungaka te",
          "Kotuna",
          "Atunaka",
          "Moto oyo atunaka nzela abungaka te"
        ],
        "explain": "\"Kotuna\" = To ask.",
        "explainFr": "« Kotuna » = Demander."
      },
      {
        "id": "ln-k2c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Does not get lost\" in Lingala?",
        "questionFr": "Comment dit-on « Ne se perd pas » en lingala ?",
        "correctAnswer": "Abungaka te",
        "options": [
          "Moto",
          "Abungaka te",
          "Atunaka",
          "Kotuna"
        ],
        "explain": "\"Abungaka te\" = Does not get lost.",
        "explainFr": "« Abungaka te » = Ne se perd pas."
      },
      {
        "id": "ln-k2c3-q17",
        "type": "multiple-choice",
        "question": "Which word means \"road, way\"?",
        "questionFr": "Quel mot veut dire « route, chemin » ?",
        "correctAnswer": "Nzela",
        "options": [
          "Nzela",
          "Zamba",
          "Nzete",
          "Lopango"
        ]
      },
      {
        "id": "ln-k2c3-q18",
        "type": "type-answer",
        "question": "Type \"Road, way\" in Lingala",
        "questionFr": "Écris « Route, chemin » en lingala",
        "correctAnswer": "Nzela",
        "explain": "\"Nzela\" = Road, way.",
        "explainFr": "« Nzela » = Route, chemin."
      },
      {
        "id": "ln-k2c3-q19",
        "type": "type-answer",
        "question": "Type \"He asks, she asks (always)\" in Lingala",
        "questionFr": "Écris « Il demande (toujours) » en lingala",
        "correctAnswer": "Atunaka",
        "explain": "\"Atunaka\" = He asks, she asks (always).",
        "explainFr": "« Atunaka » = Il demande (toujours)."
      },
      {
        "id": "ln-k2c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"He asks, she asks (always)\" in Lingala?",
        "questionFr": "Comment dit-on « Il demande (toujours) » en lingala ?",
        "correctAnswer": "Atunaka",
        "options": [
          "Abungaka te",
          "Nzela",
          "Atunaka",
          "Moto"
        ],
        "explain": "\"Atunaka\" = He asks, she asks (always).",
        "explainFr": "« Atunaka » = Il demande (toujours)."
      }
    ]
  },
  {
    "id": "ln-k2c-4",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "The rain and the true friend",
    "titleFr": "La pluie et le vrai ami",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2c4-q1",
        "type": "multiple-choice",
        "question": "Koko: \"Mbula enokelaka moto moko te.\" What does it mean?",
        "questionFr": "Koko : « Mbula enokelaka moto moko te. » Que veut-il dire ?",
        "correctAnswer": "Troubles come to everyone, so help each other",
        "options": [
          "Troubles come to everyone, so help each other",
          "Take an umbrella",
          "It never rains",
          "Stay inside"
        ],
        "correctAnswerFr": "Les malheurs arrivent à tous, alors aidons-nous",
        "optionsFr": [
          "Les malheurs arrivent à tous, alors aidons-nous",
          "Prends un parapluie",
          "Il ne pleut jamais",
          "Reste dedans"
        ],
        "talk": {
          "who": "elder",
          "line": "Mbula enokelaka moto moko te."
        }
      },
      {
        "id": "ln-k2c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Mbula\" mean?",
        "questionFr": "Que veut dire « Mbula » ?",
        "correctAnswer": "Rain",
        "options": [
          "A true friend",
          "Is known",
          "Rain",
          "It falls (rain, always)"
        ],
        "correctAnswerFr": "Pluie",
        "optionsFr": [
          "Un vrai ami",
          "Se fait connaître",
          "Pluie",
          "Elle tombe (la pluie)"
        ],
        "explain": "\"Mbula\" = Rain.",
        "explainFr": "« Mbula » = Pluie."
      },
      {
        "id": "ln-k2c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Enokelaka\" mean?",
        "questionFr": "Que veut dire « Enokelaka » ?",
        "correctAnswer": "It falls (rain, always)",
        "options": [
          "Is known",
          "It falls (rain, always)",
          "Hardship, suffering",
          "Rain"
        ],
        "correctAnswerFr": "Elle tombe (la pluie)",
        "optionsFr": [
          "Se fait connaître",
          "Elle tombe (la pluie)",
          "Souffrance, difficulté",
          "Pluie"
        ],
        "explain": "\"Enokelaka\" = It falls (rain, always).",
        "explainFr": "« Enokelaka » = Elle tombe (la pluie)."
      },
      {
        "id": "ln-k2c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Mbula enokelaka moto moko te\" mean?",
        "questionFr": "Que veut dire « Mbula enokelaka moto moko te » ?",
        "correctAnswer": "Rain does not fall on one person only",
        "options": [
          "Hardship, suffering",
          "Rain",
          "Rain does not fall on one person only",
          "A true friend"
        ],
        "correctAnswerFr": "La pluie ne tombe pas sur une seule personne",
        "optionsFr": [
          "Souffrance, difficulté",
          "Pluie",
          "La pluie ne tombe pas sur une seule personne",
          "Un vrai ami"
        ],
        "explain": "\"Mbula enokelaka moto moko te\" = Rain does not fall on one person only.",
        "explainFr": "« Mbula enokelaka moto moko te » = La pluie ne tombe pas sur une seule personne."
      },
      {
        "id": "ln-k2c4-q5",
        "type": "multiple-choice",
        "question": "Koko: \"Ndeko ya solo ayebanaka na mpasi.\" What does it say?",
        "questionFr": "Koko : « Ndeko ya solo ayebanaka na mpasi. » Que dit-il ?",
        "correctAnswer": "A true friend is known in hard times",
        "options": [
          "A true friend is known in hard times",
          "Friends are always rich",
          "Never have friends",
          "Hard times never end"
        ],
        "correctAnswerFr": "On reconnaît un vrai ami dans les difficultés",
        "optionsFr": [
          "On reconnaît un vrai ami dans les difficultés",
          "Les amis sont toujours riches",
          "N'aie jamais d'amis",
          "Les difficultés ne finissent jamais"
        ]
      },
      {
        "id": "ln-k2c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Mpasi\" mean?",
        "questionFr": "Que veut dire « Mpasi » ?",
        "correctAnswer": "Hardship, suffering",
        "options": [
          "It falls (rain, always)",
          "Hardship, suffering",
          "Rain does not fall on one person only",
          "A true friend"
        ],
        "correctAnswerFr": "Souffrance, difficulté",
        "optionsFr": [
          "Elle tombe (la pluie)",
          "Souffrance, difficulté",
          "La pluie ne tombe pas sur une seule personne",
          "Un vrai ami"
        ],
        "explain": "\"Mpasi\" = Hardship, suffering.",
        "explainFr": "« Mpasi » = Souffrance, difficulté."
      },
      {
        "id": "ln-k2c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ndeko ya solo\" mean?",
        "questionFr": "Que veut dire « Ndeko ya solo » ?",
        "correctAnswer": "A true friend",
        "options": [
          "Rain does not fall on one person only",
          "Hardship, suffering",
          "Is known",
          "A true friend"
        ],
        "correctAnswerFr": "Un vrai ami",
        "optionsFr": [
          "La pluie ne tombe pas sur une seule personne",
          "Souffrance, difficulté",
          "Se fait connaître",
          "Un vrai ami"
        ],
        "explain": "\"Ndeko ya solo\" = A true friend.",
        "explainFr": "« Ndeko ya solo » = Un vrai ami."
      },
      {
        "id": "ln-k2c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Ayebanaka\" mean?",
        "questionFr": "Que veut dire « Ayebanaka » ?",
        "correctAnswer": "Is known",
        "options": [
          "Is known",
          "Rain",
          "A true friend",
          "It falls (rain, always)"
        ],
        "correctAnswerFr": "Se fait connaître",
        "optionsFr": [
          "Se fait connaître",
          "Pluie",
          "Un vrai ami",
          "Elle tombe (la pluie)"
        ],
        "explain": "\"Ayebanaka\" = Is known.",
        "explainFr": "« Ayebanaka » = Se fait connaître."
      },
      {
        "id": "ln-k2c4-q9",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Mbula ezali koya! Memela ngai kitunga.\"",
        "questionFr": "Fais ce que dit Esengo : « Mbula ezali koya! Memela ngai kitunga. »",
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
        "explain": "The rain is coming: help Esengo with her basket.",
        "explainFr": "La pluie arrive : aide Esengo avec son panier.",
        "act": {
          "scene": "obi",
          "line": "Mbula ezali koya! Memela ngai kitunga.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2c4-q10",
        "type": "type-answer",
        "question": "Type \"Hardship, suffering\" in Lingala",
        "questionFr": "Écris « Souffrance, difficulté » en lingala",
        "correctAnswer": "Mpasi",
        "explain": "\"Mpasi\" = Hardship, suffering.",
        "explainFr": "« Mpasi » = Souffrance, difficulté."
      },
      {
        "id": "ln-k2c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Rain does not fall on one person only\" in Lingala?",
        "questionFr": "Comment dit-on « La pluie ne tombe pas sur une seule personne » en lingala ?",
        "correctAnswer": "Mbula enokelaka moto moko te",
        "options": [
          "Ndeko ya solo",
          "Mbula",
          "Enokelaka",
          "Mbula enokelaka moto moko te"
        ],
        "explain": "\"Mbula enokelaka moto moko te\" = Rain does not fall on one person only.",
        "explainFr": "« Mbula enokelaka moto moko te » = La pluie ne tombe pas sur une seule personne."
      },
      {
        "id": "ln-k2c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Is known\" in Lingala?",
        "questionFr": "Comment dit-on « Se fait connaître » en lingala ?",
        "correctAnswer": "Ayebanaka",
        "options": [
          "Ayebanaka",
          "Ndeko ya solo",
          "Mbula",
          "Enokelaka"
        ],
        "explain": "\"Ayebanaka\" = Is known.",
        "explainFr": "« Ayebanaka » = Se fait connaître."
      },
      {
        "id": "ln-k2c4-q13",
        "type": "multiple-choice",
        "question": "Kiese is sick and you bring him food every day. Which saying fits you?",
        "questionFr": "Kiese est malade et tu lui apportes à manger chaque jour. Quel proverbe te va ?",
        "correctAnswer": "Ndeko ya solo ayebanaka na mpasi",
        "options": [
          "Ndeko ya solo ayebanaka na mpasi",
          "Moto oyo atunaka nzela abungaka te",
          "Nzete moko esalaka zamba te",
          "Mbula ezali koya"
        ]
      },
      {
        "id": "ln-k2c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Rain\" in Lingala?",
        "questionFr": "Comment dit-on « Pluie » en lingala ?",
        "correctAnswer": "Mbula",
        "options": [
          "Enokelaka",
          "Mbula",
          "Mbula enokelaka moto moko te",
          "Ayebanaka"
        ],
        "explain": "\"Mbula\" = Rain.",
        "explainFr": "« Mbula » = Pluie."
      },
      {
        "id": "ln-k2c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"A true friend\" in Lingala?",
        "questionFr": "Comment dit-on « Un vrai ami » en lingala ?",
        "correctAnswer": "Ndeko ya solo",
        "options": [
          "Ndeko ya solo",
          "Enokelaka",
          "Mpasi",
          "Ayebanaka"
        ],
        "explain": "\"Ndeko ya solo\" = A true friend.",
        "explainFr": "« Ndeko ya solo » = Un vrai ami."
      },
      {
        "id": "ln-k2c4-q16",
        "type": "type-answer",
        "question": "Type \"Rain\" in Lingala",
        "questionFr": "Écris « Pluie » en lingala",
        "correctAnswer": "Mbula",
        "explain": "\"Mbula\" = Rain.",
        "explainFr": "« Mbula » = Pluie."
      },
      {
        "id": "ln-k2c4-q17",
        "type": "multiple-choice",
        "question": "Which word means \"rain\"?",
        "questionFr": "Quel mot veut dire « pluie » ?",
        "correctAnswer": "Mbula",
        "options": [
          "Mbula",
          "Mpasi",
          "Nzela",
          "Bwanya"
        ]
      },
      {
        "id": "ln-k2c4-q18",
        "type": "type-answer",
        "question": "Type \"It falls (rain, always)\" in Lingala",
        "questionFr": "Écris « Elle tombe (la pluie) » en lingala",
        "correctAnswer": "Enokelaka",
        "explain": "\"Enokelaka\" = It falls (rain, always).",
        "explainFr": "« Enokelaka » = Elle tombe (la pluie)."
      },
      {
        "id": "ln-k2c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Hardship, suffering\" in Lingala?",
        "questionFr": "Comment dit-on « Souffrance, difficulté » en lingala ?",
        "correctAnswer": "Mpasi",
        "options": [
          "Mpasi",
          "Ndeko ya solo",
          "Ayebanaka",
          "Mbula enokelaka moto moko te"
        ],
        "explain": "\"Mpasi\" = Hardship, suffering.",
        "explainFr": "« Mpasi » = Souffrance, difficulté."
      },
      {
        "id": "ln-k2c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It falls (rain, always)\" in Lingala?",
        "questionFr": "Comment dit-on « Elle tombe (la pluie) » en lingala ?",
        "correctAnswer": "Enokelaka",
        "options": [
          "Mbula",
          "Mpasi",
          "Enokelaka",
          "Ayebanaka"
        ],
        "explain": "\"Enokelaka\" = It falls (rain, always).",
        "explainFr": "« Enokelaka » = Elle tombe (la pluie)."
      }
    ]
  },
  {
    "id": "ln-k2c-5",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the sayings chest",
    "titleFr": "Révision : le coffre des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2c5-q1",
        "type": "multiple-choice",
        "question": "You don't understand the teacher. Which saying tells you to ask?",
        "questionFr": "Tu ne comprends pas le maître. Quel proverbe te dit de demander ?",
        "correctAnswer": "Moto oyo atunaka nzela abungaka te",
        "options": [
          "Moto oyo atunaka nzela abungaka te",
          "Nzete moko esalaka zamba te",
          "Mbula ezali koya",
          "Likambo te"
        ]
      },
      {
        "id": "ln-k2c5-q2",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Mbula ezali koya! Memela ngai kitunga.\"",
        "questionFr": "Fais ce que dit Esengo : « Mbula ezali koya! Memela ngai kitunga. »",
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
        "explain": "The rain is coming: help Esengo with her basket.",
        "explainFr": "La pluie arrive : aide Esengo avec son panier.",
        "act": {
          "scene": "obi",
          "line": "Mbula ezali koya! Memela ngai kitunga.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Rain\" in Lingala?",
        "questionFr": "Comment dit-on « Pluie » en lingala ?",
        "correctAnswer": "Mbula",
        "options": [
          "Enokelaka",
          "Mbula",
          "Mbula enokelaka moto moko te",
          "Ayebanaka"
        ],
        "explain": "\"Mbula\" = Rain.",
        "explainFr": "« Mbula » = Pluie."
      },
      {
        "id": "ln-k2c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Esalaka\" mean?",
        "questionFr": "Que veut dire « Esalaka » ?",
        "correctAnswer": "It makes, it does",
        "options": [
          "Strong, strength",
          "One tree does not make a forest",
          "It makes, it does",
          "Forest"
        ],
        "correctAnswerFr": "Il fait",
        "optionsFr": [
          "Fort, force",
          "Un arbre ne fait pas une forêt",
          "Il fait",
          "Forêt"
        ],
        "explain": "\"E-sal-aka\" = it (always) makes: -aka = something that always happens.",
        "explainFr": "« E-sal-aka » = il fait (toujours) : -aka = une chose habituelle."
      },
      {
        "id": "ln-k2c5-q5",
        "type": "type-answer",
        "question": "Type \"He asks, she asks (always)\" in Lingala",
        "questionFr": "Écris « Il demande (toujours) » en lingala",
        "correctAnswer": "Atunaka",
        "explain": "\"Atunaka\" = He asks, she asks (always).",
        "explainFr": "« Atunaka » = Il demande (toujours)."
      },
      {
        "id": "ln-k2c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Enokelaka\" mean?",
        "questionFr": "Que veut dire « Enokelaka » ?",
        "correctAnswer": "It falls (rain, always)",
        "options": [
          "Is known",
          "It falls (rain, always)",
          "Hardship, suffering",
          "Rain"
        ],
        "correctAnswerFr": "Elle tombe (la pluie)",
        "optionsFr": [
          "Se fait connaître",
          "Elle tombe (la pluie)",
          "Souffrance, difficulté",
          "Pluie"
        ],
        "explain": "\"Enokelaka\" = It falls (rain, always).",
        "explainFr": "« Enokelaka » = Elle tombe (la pluie)."
      },
      {
        "id": "ln-k2c5-q7",
        "type": "multiple-choice",
        "question": "Which word means \"wisdom\"?",
        "questionFr": "Quel mot veut dire « sagesse » ?",
        "correctAnswer": "Bwanya",
        "options": [
          "Bwanya",
          "Mbula",
          "Mbonda",
          "Lopango"
        ]
      },
      {
        "id": "ln-k2c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"A true friend\" in Lingala?",
        "questionFr": "Comment dit-on « Un vrai ami » en lingala ?",
        "correctAnswer": "Ndeko ya solo",
        "options": [
          "Ndeko ya solo",
          "Enokelaka",
          "Mpasi",
          "Ayebanaka"
        ],
        "explain": "\"Ndeko ya solo\" = A true friend.",
        "explainFr": "« Ndeko ya solo » = Un vrai ami."
      },
      {
        "id": "ln-k2c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Does not get lost\" in Lingala?",
        "questionFr": "Comment dit-on « Ne se perd pas » en lingala ?",
        "correctAnswer": "Abungaka te",
        "options": [
          "Moto",
          "Abungaka te",
          "Atunaka",
          "Kotuna"
        ],
        "explain": "\"Abungaka te\" = Does not get lost.",
        "explainFr": "« Abungaka te » = Ne se perd pas."
      },
      {
        "id": "ln-k2c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"One tree does not make a forest\" in Lingala?",
        "questionFr": "Comment dit-on « Un arbre ne fait pas une forêt » en lingala ?",
        "correctAnswer": "Nzete moko esalaka zamba te",
        "options": [
          "Nzete moko esalaka zamba te",
          "Esalaka",
          "Elongo",
          "Makasi"
        ],
        "explain": "\"Nzete moko esalaka zamba te\" = One tree does not make a forest.",
        "explainFr": "« Nzete moko esalaka zamba te » = Un arbre ne fait pas une forêt."
      },
      {
        "id": "ln-k2c5-q11",
        "type": "multiple-choice",
        "question": "Do what Esengo says: \"Yaka, tosala elongo.\"",
        "questionFr": "Fais ce que dit Esengo : « Yaka, tosala elongo. »",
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
        "explain": "\"Tosala elongo\" = let us work together.",
        "explainFr": "« Tosala elongo » = travaillons ensemble.",
        "act": {
          "scene": "obi",
          "line": "Yaka, tosala elongo.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k2c5-q12",
        "type": "type-answer",
        "question": "Type \"A saying, proverb\" in Lingala",
        "questionFr": "Écris « Un proverbe » en lingala",
        "correctAnswer": "Lisese",
        "explain": "\"Lisese\" (plural masese) = a saying, a proverb.",
        "explainFr": "« Lisese » (pluriel masese) = un proverbe."
      },
      {
        "id": "ln-k2c5-q13",
        "type": "multiple-choice",
        "question": "Which word means \"together\"?",
        "questionFr": "Quel mot veut dire « ensemble » ?",
        "correctAnswer": "Elongo",
        "options": [
          "Elongo",
          "Zamba",
          "Nzete",
          "Mosika"
        ]
      },
      {
        "id": "ln-k2c5-q14",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Fanda, yoka lisese.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Fanda, yoka lisese. »",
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
        "explain": "\"Fanda, yoka\" = sit and listen.",
        "explainFr": "« Fanda, yoka » = assieds-toi et écoute.",
        "act": {
          "scene": "obi",
          "line": "Fanda, yoka lisese.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2c5-q15",
        "type": "multiple-choice",
        "question": "What does \"Bankoko\" mean?",
        "questionFr": "Que veut dire « Bankoko » ?",
        "correctAnswer": "The ancestors",
        "options": [
          "The ancestors",
          "A saying, proverb",
          "Sayings, proverbs",
          "Wisdom"
        ],
        "correctAnswerFr": "Les ancêtres",
        "optionsFr": [
          "Les ancêtres",
          "Un proverbe",
          "Proverbes",
          "Sagesse"
        ],
        "explain": "\"Bankoko\" = grandparents, the ancestors.",
        "explainFr": "« Bankoko » = les grands-parents, les ancêtres."
      },
      {
        "id": "ln-k2c5-q16",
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
        "explain": "\"Otuni nzela\" = you asked the way: good! Go straight.",
        "explainFr": "« Otuni nzela » = tu as demandé le chemin : bien ! Va tout droit.",
        "place": {
          "kind": "road",
          "line": "Otuni nzela? Malamu! Kende sembo."
        }
      },
      {
        "id": "ln-k2c5-q17",
        "type": "multiple-choice",
        "question": "What does \"Atunaka\" mean?",
        "questionFr": "Que veut dire « Atunaka » ?",
        "correctAnswer": "He asks, she asks (always)",
        "options": [
          "Whoever asks the way does not get lost",
          "To ask",
          "Road, way",
          "He asks, she asks (always)"
        ],
        "correctAnswerFr": "Il demande (toujours)",
        "optionsFr": [
          "Qui demande le chemin ne se perd pas",
          "Demander",
          "Route, chemin",
          "Il demande (toujours)"
        ],
        "explain": "\"Atunaka\" = He asks, she asks (always).",
        "explainFr": "« Atunaka » = Il demande (toujours)."
      },
      {
        "id": "ln-k2c5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Lingala?",
        "questionFr": "Comment dit-on « Ensemble » en lingala ?",
        "correctAnswer": "Elongo",
        "options": [
          "Makasi",
          "Esalaka",
          "Nzete moko esalaka zamba te",
          "Elongo"
        ],
        "explain": "\"Elongo\" = Together.",
        "explainFr": "« Elongo » = Ensemble."
      },
      {
        "id": "ln-k2c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"A saying, proverb\" in Lingala?",
        "questionFr": "Comment dit-on « Un proverbe » en lingala ?",
        "correctAnswer": "Lisese",
        "options": [
          "Lisese",
          "Bwanya",
          "Yoka",
          "Mayele"
        ],
        "explain": "\"Lisese\" (plural masese) = a saying, a proverb.",
        "explainFr": "« Lisese » (pluriel masese) = un proverbe."
      },
      {
        "id": "ln-k2c5-q20",
        "type": "multiple-choice",
        "question": "What does \"Mpasi\" mean?",
        "questionFr": "Que veut dire « Mpasi » ?",
        "correctAnswer": "Hardship, suffering",
        "options": [
          "It falls (rain, always)",
          "Hardship, suffering",
          "Rain does not fall on one person only",
          "A true friend"
        ],
        "correctAnswerFr": "Souffrance, difficulté",
        "optionsFr": [
          "Elle tombe (la pluie)",
          "Souffrance, difficulté",
          "La pluie ne tombe pas sur une seule personne",
          "Un vrai ami"
        ],
        "explain": "\"Mpasi\" = Hardship, suffering.",
        "explainFr": "« Mpasi » = Souffrance, difficulté."
      }
    ]
  },
  {
    "id": "ln-k2c-6",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Masese na butu: sayings at night",
    "titleFr": "Masese na butu : des proverbes la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2c6-q1",
        "type": "multiple-choice",
        "question": "Night at Koko's. He says \"Yoka masese.\" What will he do?",
        "questionFr": "La nuit chez Koko. Il dit « Yoka masese. » Que va-t-il faire ?",
        "correctAnswer": "Tell sayings",
        "options": [
          "Tell sayings",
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
          "line": "Yoka masese, mwana na ngai."
        }
      },
      {
        "id": "ln-k2c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Whoever asks the way does not get lost\" in Lingala?",
        "questionFr": "Comment dit-on « Qui demande le chemin ne se perd pas » en lingala ?",
        "correctAnswer": "Moto oyo atunaka nzela abungaka te",
        "options": [
          "Nzela",
          "Moto",
          "Abungaka te",
          "Moto oyo atunaka nzela abungaka te"
        ],
        "explain": "\"Moto oyo atunaka nzela abungaka te\" = Whoever asks the way does not get lost.",
        "explainFr": "« Moto oyo atunaka nzela abungaka te » = Qui demande le chemin ne se perd pas."
      },
      {
        "id": "ln-k2c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Bankoko\" mean?",
        "questionFr": "Que veut dire « Bankoko » ?",
        "correctAnswer": "The ancestors",
        "options": [
          "The ancestors",
          "A saying, proverb",
          "Sayings, proverbs",
          "Wisdom"
        ],
        "correctAnswerFr": "Les ancêtres",
        "optionsFr": [
          "Les ancêtres",
          "Un proverbe",
          "Proverbes",
          "Sagesse"
        ],
        "explain": "\"Bankoko\" = grandparents, the ancestors.",
        "explainFr": "« Bankoko » = les grands-parents, les ancêtres."
      },
      {
        "id": "ln-k2c6-q4",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Fanda, yoka.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Fanda, yoka. »",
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
          "line": "Fanda, yoka.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Forest\" in Lingala?",
        "questionFr": "Comment dit-on « Forêt » en lingala ?",
        "correctAnswer": "Zamba",
        "options": [
          "Nzete moko esalaka zamba te",
          "Elongo",
          "Zamba",
          "Nzete"
        ],
        "explain": "\"Zamba\" = Forest.",
        "explainFr": "« Zamba » = Forêt."
      },
      {
        "id": "ln-k2c6-q6",
        "type": "multiple-choice",
        "question": "What does the saying teach?",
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
        "id": "ln-k2c6-q7",
        "type": "multiple-choice",
        "question": "Three friends build a stall together. Which saying fits?",
        "questionFr": "Trois amis construisent un étal ensemble. Quel proverbe convient ?",
        "correctAnswer": "Nzete moko esalaka zamba te",
        "options": [
          "Nzete moko esalaka zamba te",
          "Moto oyo atunaka nzela abungaka te",
          "Ndeko ya solo ayebanaka na mpasi",
          "Mbula ezali koya"
        ]
      },
      {
        "id": "ln-k2c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"He asks, she asks (always)\" in Lingala?",
        "questionFr": "Comment dit-on « Il demande (toujours) » en lingala ?",
        "correctAnswer": "Atunaka",
        "options": [
          "Abungaka te",
          "Nzela",
          "Atunaka",
          "Moto"
        ],
        "explain": "\"Atunaka\" = He asks, she asks (always).",
        "explainFr": "« Atunaka » = Il demande (toujours)."
      },
      {
        "id": "ln-k2c6-q9",
        "type": "multiple-choice",
        "question": "Which word means \"rain\"?",
        "questionFr": "Quel mot veut dire « pluie » ?",
        "correctAnswer": "Mbula",
        "options": [
          "Mbula",
          "Mpasi",
          "Nzela",
          "Bwanya"
        ]
      },
      {
        "id": "ln-k2c6-q10",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Mema mai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Mema mai. »",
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
          "line": "Mema mai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2c6-q11",
        "type": "multiple-choice",
        "question": "Koko: \"Masese ezali bwanya ya bankoko.\" What does he mean?",
        "questionFr": "Koko : « Masese ezali bwanya ya bankoko. » Que veut-il dire ?",
        "correctAnswer": "Sayings are the wisdom of the ancestors",
        "options": [
          "Sayings are the wisdom of the ancestors",
          "Sayings are for children only",
          "Sayings are songs",
          "Sayings are new"
        ],
        "correctAnswerFr": "Les proverbes sont la sagesse des ancêtres",
        "optionsFr": [
          "Les proverbes sont la sagesse des ancêtres",
          "Les proverbes sont pour les enfants",
          "Les proverbes sont des chansons",
          "Les proverbes sont nouveaux"
        ]
      },
      {
        "id": "ln-k2c6-q12",
        "type": "type-answer",
        "question": "Type \"To ask\" in Lingala",
        "questionFr": "Écris « Demander » en lingala",
        "correctAnswer": "Kotuna",
        "explain": "\"Kotuna\" = To ask.",
        "explainFr": "« Kotuna » = Demander."
      },
      {
        "id": "ln-k2c6-q13",
        "type": "multiple-choice",
        "question": "You are new in Kinshasa and ask people the way. Which saying fits?",
        "questionFr": "Tu es nouveau à Kinshasa et tu demandes le chemin. Quel proverbe convient ?",
        "correctAnswer": "Moto oyo atunaka nzela abungaka te",
        "options": [
          "Moto oyo atunaka nzela abungaka te",
          "Nzete moko esalaka zamba te",
          "Mbula enokelaka moto moko te",
          "Likambo te"
        ]
      },
      {
        "id": "ln-k2c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Hardship, suffering\" in Lingala?",
        "questionFr": "Comment dit-on « Souffrance, difficulté » en lingala ?",
        "correctAnswer": "Mpasi",
        "options": [
          "Mpasi",
          "Ndeko ya solo",
          "Ayebanaka",
          "Mbula enokelaka moto moko te"
        ],
        "explain": "\"Mpasi\" = Hardship, suffering.",
        "explainFr": "« Mpasi » = Souffrance, difficulté."
      },
      {
        "id": "ln-k2c6-q15",
        "type": "type-answer",
        "question": "Type \"Hardship, suffering\" in Lingala",
        "questionFr": "Écris « Souffrance, difficulté » en lingala",
        "correctAnswer": "Mpasi",
        "explain": "\"Mpasi\" = Hardship, suffering.",
        "explainFr": "« Mpasi » = Souffrance, difficulté."
      },
      {
        "id": "ln-k2c6-q16",
        "type": "multiple-choice",
        "question": "The flood hit the whole street, and everyone helps everyone. Which saying fits?",
        "questionFr": "L'inondation a touché toute la rue, et chacun aide chacun. Quel proverbe convient ?",
        "correctAnswer": "Mbula enokelaka moto moko te",
        "options": [
          "Mbula enokelaka moto moko te",
          "Moto oyo atunaka nzela abungaka te",
          "Nazali na nzala",
          "Ozali kokende wapi"
        ]
      },
      {
        "id": "ln-k2c6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"It makes, it does\" in Lingala?",
        "questionFr": "Comment dit-on « Il fait » en lingala ?",
        "correctAnswer": "Esalaka",
        "options": [
          "Elongo",
          "Nzete moko esalaka zamba te",
          "Esalaka",
          "Makasi"
        ],
        "explain": "\"E-sal-aka\" = it (always) makes: -aka = something that always happens.",
        "explainFr": "« E-sal-aka » = il fait (toujours) : -aka = une chose habituelle."
      },
      {
        "id": "ln-k2c6-q18",
        "type": "multiple-choice",
        "question": "What does \"Ayebanaka\" mean?",
        "questionFr": "Que veut dire « Ayebanaka » ?",
        "correctAnswer": "Is known",
        "options": [
          "Is known",
          "Rain",
          "A true friend",
          "It falls (rain, always)"
        ],
        "correctAnswerFr": "Se fait connaître",
        "optionsFr": [
          "Se fait connaître",
          "Pluie",
          "Un vrai ami",
          "Elle tombe (la pluie)"
        ],
        "explain": "\"Ayebanaka\" = Is known.",
        "explainFr": "« Ayebanaka » = Se fait connaître."
      },
      {
        "id": "ln-k2c6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It falls (rain, always)\" in Lingala?",
        "questionFr": "Comment dit-on « Elle tombe (la pluie) » en lingala ?",
        "correctAnswer": "Enokelaka",
        "options": [
          "Mbula",
          "Mpasi",
          "Enokelaka",
          "Ayebanaka"
        ],
        "explain": "\"Enokelaka\" = It falls (rain, always).",
        "explainFr": "« Enokelaka » = Elle tombe (la pluie)."
      },
      {
        "id": "ln-k2c6-q20",
        "type": "multiple-choice",
        "question": "Kiese is sick and you bring him food every day. Which saying fits you?",
        "questionFr": "Kiese est malade et tu lui apportes à manger chaque jour. Quel proverbe te va ?",
        "correctAnswer": "Ndeko ya solo ayebanaka na mpasi",
        "options": [
          "Ndeko ya solo ayebanaka na mpasi",
          "Moto oyo atunaka nzela abungaka te",
          "Nzete moko esalaka zamba te",
          "Mbula ezali koya"
        ]
      }
    ]
  },
  {
    "id": "ln-k2c-7",
    "stageId": "lingala-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The sayings test",
    "titleFr": "L'épreuve des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k2c7-q1",
        "type": "multiple-choice",
        "question": "The sayings test. Koko: \"Nzete moko...\" Finish it.",
        "questionFr": "L'épreuve des proverbes. Koko : « Nzete moko... » Termine-le.",
        "correctAnswer": "Nzete moko esalaka zamba te",
        "options": [
          "Nzete moko esalaka zamba te",
          "Nzete moko abungaka te",
          "Nzete moko ayebanaka na mpasi",
          "Nzete moko enokelaka"
        ],
        "talk": {
          "who": "elder",
          "line": "Nzete moko..."
        }
      },
      {
        "id": "ln-k2c7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"It makes, it does\" in Lingala?",
        "questionFr": "Comment dit-on « Il fait » en lingala ?",
        "correctAnswer": "Esalaka",
        "options": [
          "Elongo",
          "Nzete moko esalaka zamba te",
          "Esalaka",
          "Makasi"
        ],
        "explain": "\"E-sal-aka\" = it (always) makes: -aka = something that always happens.",
        "explainFr": "« E-sal-aka » = il fait (toujours) : -aka = une chose habituelle."
      },
      {
        "id": "ln-k2c7-m2",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Fanda, yoka.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Fanda, yoka. »",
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
          "line": "Fanda, yoka.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2c7-m3",
        "type": "multiple-choice",
        "question": "What does \"Mbula enokelaka moto moko te\" mean?",
        "questionFr": "Que veut dire « Mbula enokelaka moto moko te » ?",
        "correctAnswer": "Rain does not fall on one person only",
        "options": [
          "Hardship, suffering",
          "Rain",
          "Rain does not fall on one person only",
          "A true friend"
        ],
        "correctAnswerFr": "La pluie ne tombe pas sur une seule personne",
        "optionsFr": [
          "Souffrance, difficulté",
          "Pluie",
          "La pluie ne tombe pas sur une seule personne",
          "Un vrai ami"
        ],
        "explain": "\"Mbula enokelaka moto moko te\" = Rain does not fall on one person only.",
        "explainFr": "« Mbula enokelaka moto moko te » = La pluie ne tombe pas sur une seule personne."
      },
      {
        "id": "ln-k2c7-m4",
        "type": "type-answer",
        "question": "Type \"To ask\" in Lingala",
        "questionFr": "Écris « Demander » en lingala",
        "correctAnswer": "Kotuna",
        "explain": "\"Kotuna\" = To ask.",
        "explainFr": "« Kotuna » = Demander."
      },
      {
        "id": "ln-k2c7-m5",
        "type": "multiple-choice",
        "question": "Who usually speaks in sayings at a family meeting?",
        "questionFr": "Qui parle souvent en proverbes à une réunion de famille ?",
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
        "explain": "Elders use masese to give advice without pointing at anyone: listen for the meaning.",
        "explainFr": "Les anciens utilisent les masese pour conseiller sans viser personne : écoute le sens."
      },
      {
        "id": "ln-k2c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"The ancestors\" in Lingala?",
        "questionFr": "Comment dit-on « Les ancêtres » en lingala ?",
        "correctAnswer": "Bankoko",
        "options": [
          "Bwanya",
          "Bankoko",
          "Masese",
          "Mayele"
        ],
        "explain": "\"Bankoko\" = grandparents, the ancestors.",
        "explainFr": "« Bankoko » = les grands-parents, les ancêtres."
      },
      {
        "id": "ln-k2c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Nzete moko esalaka zamba te\" mean?",
        "questionFr": "Que veut dire « Nzete moko esalaka zamba te » ?",
        "correctAnswer": "One tree does not make a forest",
        "options": [
          "Tree",
          "Forest",
          "One tree does not make a forest",
          "Together"
        ],
        "correctAnswerFr": "Un arbre ne fait pas une forêt",
        "optionsFr": [
          "Arbre",
          "Forêt",
          "Un arbre ne fait pas une forêt",
          "Ensemble"
        ],
        "explain": "\"Nzete moko esalaka zamba te\" = One tree does not make a forest.",
        "explainFr": "« Nzete moko esalaka zamba te » = Un arbre ne fait pas une forêt."
      },
      {
        "id": "ln-k2c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"To ask\" in Lingala?",
        "questionFr": "Comment dit-on « Demander » en lingala ?",
        "correctAnswer": "Kotuna",
        "options": [
          "Abungaka te",
          "Kotuna",
          "Atunaka",
          "Moto oyo atunaka nzela abungaka te"
        ],
        "explain": "\"Kotuna\" = To ask.",
        "explainFr": "« Kotuna » = Demander."
      },
      {
        "id": "ln-k2c7-m9",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe says: \"Mema mai.\"",
        "questionFr": "Fais ce que dit Koko Ndombe : « Mema mai. »",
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
          "line": "Mema mai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k2c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"It falls (rain, always)\" in Lingala?",
        "questionFr": "Comment dit-on « Elle tombe (la pluie) » en lingala ?",
        "correctAnswer": "Enokelaka",
        "options": [
          "Mbula",
          "Mpasi",
          "Enokelaka",
          "Ayebanaka"
        ],
        "explain": "\"Enokelaka\" = It falls (rain, always).",
        "explainFr": "« Enokelaka » = Elle tombe (la pluie)."
      },
      {
        "id": "ln-k2c7-m11",
        "type": "multiple-choice",
        "question": "Which word means \"road, way\"?",
        "questionFr": "Quel mot veut dire « route, chemin » ?",
        "correctAnswer": "Nzela",
        "options": [
          "Nzela",
          "Zamba",
          "Nzete",
          "Lopango"
        ]
      },
      {
        "id": "ln-k2c7-m12",
        "type": "multiple-choice",
        "question": "Which word means \"together\"?",
        "questionFr": "Quel mot veut dire « ensemble » ?",
        "correctAnswer": "Elongo",
        "options": [
          "Elongo",
          "Zamba",
          "Nzete",
          "Mosika"
        ]
      },
      {
        "id": "ln-k2c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Hardship, suffering\" in Lingala?",
        "questionFr": "Comment dit-on « Souffrance, difficulté » en lingala ?",
        "correctAnswer": "Mpasi",
        "options": [
          "Mpasi",
          "Ndeko ya solo",
          "Ayebanaka",
          "Mbula enokelaka moto moko te"
        ],
        "explain": "\"Mpasi\" = Hardship, suffering.",
        "explainFr": "« Mpasi » = Souffrance, difficulté."
      },
      {
        "id": "ln-k2c7-m14",
        "type": "multiple-choice",
        "question": "What does \"Mbula\" mean?",
        "questionFr": "Que veut dire « Mbula » ?",
        "correctAnswer": "Rain",
        "options": [
          "A true friend",
          "Is known",
          "Rain",
          "It falls (rain, always)"
        ],
        "correctAnswerFr": "Pluie",
        "optionsFr": [
          "Un vrai ami",
          "Se fait connaître",
          "Pluie",
          "Elle tombe (la pluie)"
        ],
        "explain": "\"Mbula\" = Rain.",
        "explainFr": "« Mbula » = Pluie."
      },
      {
        "id": "ln-k2c7-m15",
        "type": "multiple-choice",
        "question": "What does \"Nzete\" mean?",
        "questionFr": "Que veut dire « Nzete » ?",
        "correctAnswer": "Tree",
        "options": [
          "Tree",
          "One tree does not make a forest",
          "It makes, it does",
          "Forest"
        ],
        "correctAnswerFr": "Arbre",
        "optionsFr": [
          "Arbre",
          "Un arbre ne fait pas une forêt",
          "Il fait",
          "Forêt"
        ],
        "explain": "\"Nzete\" = Tree.",
        "explainFr": "« Nzete » = Arbre."
      },
      {
        "id": "ln-k2c7-m16",
        "type": "type-answer",
        "question": "Type \"Wisdom\" in Lingala",
        "questionFr": "Écris « Sagesse » en lingala",
        "correctAnswer": "Bwanya",
        "explain": "\"Bwanya\" = Wisdom.",
        "explainFr": "« Bwanya » = Sagesse."
      },
      {
        "id": "ln-k2c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Does not get lost\" in Lingala?",
        "questionFr": "Comment dit-on « Ne se perd pas » en lingala ?",
        "correctAnswer": "Abungaka te",
        "options": [
          "Moto",
          "Abungaka te",
          "Atunaka",
          "Kotuna"
        ],
        "explain": "\"Abungaka te\" = Does not get lost.",
        "explainFr": "« Abungaka te » = Ne se perd pas."
      },
      {
        "id": "ln-k2c7-m18",
        "type": "multiple-choice",
        "question": "What does \"Bwanya\" mean?",
        "questionFr": "Que veut dire « Bwanya » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Sayings, proverbs",
          "The ancestors",
          "Wisdom",
          "Cleverness, intelligence"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Proverbes",
          "Les ancêtres",
          "Sagesse",
          "Intelligence"
        ],
        "explain": "\"Bwanya\" = Wisdom.",
        "explainFr": "« Bwanya » = Sagesse."
      },
      {
        "id": "ln-k2c7-q20",
        "type": "multiple-choice",
        "question": "Koko: \"Ozali na bwanya!\" What does he say?",
        "questionFr": "Koko : « Ozali na bwanya ! » Que dit-il ?",
        "correctAnswer": "You have wisdom!",
        "options": [
          "You have wisdom!",
          "You are late!",
          "You are a tree!",
          "You forgot!"
        ],
        "correctAnswerFr": "Tu as de la sagesse !",
        "optionsFr": [
          "Tu as de la sagesse !",
          "Tu es en retard !",
          "Tu es un arbre !",
          "Tu as oublié !"
        ],
        "explain": "\"Ozali na\" = you have, \"bwanya\" = wisdom.",
        "explainFr": "« Ozali na » = tu as, « bwanya » = sagesse.",
        "talk": {
          "who": "elder",
          "line": "Ozali na bwanya, mwana na ngai!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-2
  // >>> stage-3 (art/lessons/lingala_stage3.py)
  {
    "id": "ln-k3a-1",
    "stageId": "lingala-stage-3",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Eteyelo: at school",
    "titleFr": "Eteyelo : à l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3a1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Botelema!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Botelema! »",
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
        "explain": "Class starts: \"Botelema!\" = stand up (all of you). Tap yourself.",
        "explainFr": "La classe commence : « Botelema ! » = levez-vous. Touche-toi.",
        "act": {
          "scene": "school",
          "line": "Botelema!"
        }
      },
      {
        "id": "ln-k3a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Molakisi\" mean?",
        "questionFr": "Que veut dire « Molakisi » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Chalk",
          "Teacher",
          "Board",
          "Class, classroom"
        ],
        "correctAnswerFr": "Enseignant(e)",
        "optionsFr": [
          "Craie",
          "Enseignant(e)",
          "Tableau",
          "Classe"
        ],
        "explain": "\"Molakisi\" = teacher: from kolakisa = to show, to teach.",
        "explainFr": "« Molakisi » = enseignant : de kolakisa = montrer, enseigner."
      },
      {
        "id": "ln-k3a1-q3",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Mbote, Tata molakisi",
        "options": [
          "Mbote, Tata molakisi",
          "Kende malamu",
          "Tikala malamu",
          "Te"
        ],
        "explain": "\"Tata molakisi\" = sir teacher, \"Mama molakisi\" = madam teacher. The class says it together.",
        "explainFr": "« Tata molakisi » = monsieur, « Mama molakisi » = madame. Toute la classe le dit."
      },
      {
        "id": "ln-k3a1-q4",
        "type": "multiple-choice",
        "question": "What does \"Moyekoli\" mean?",
        "questionFr": "Que veut dire « Moyekoli » ?",
        "correctAnswer": "Student",
        "options": [
          "Class, classroom",
          "Student",
          "Bag",
          "Board"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Classe",
          "Élève",
          "Sac",
          "Tableau"
        ],
        "explain": "\"Moyekoli\" = student: from koyekola = to learn.",
        "explainFr": "« Moyekoli » = élève : de koyekola = apprendre."
      },
      {
        "id": "ln-k3a1-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bofanda.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bofanda. »",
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
        "explain": "\"Bofanda\" = sit down (all of you). Tap your bench.",
        "explainFr": "« Bofanda » = asseyez-vous. Touche ton banc.",
        "act": {
          "scene": "school",
          "line": "Bofanda.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "ln-k3a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Saki\" mean?",
        "questionFr": "Que veut dire « Saki » ?",
        "correctAnswer": "Bag",
        "options": [
          "Board",
          "Book",
          "Bag",
          "Teacher"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Tableau",
          "Livre",
          "Sac",
          "Enseignant(e)"
        ],
        "explain": "\"Saki\" = Bag.",
        "explainFr": "« Saki » = Sac."
      },
      {
        "id": "ln-k3a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Tablo\" mean?",
        "questionFr": "Que veut dire « Tablo » ?",
        "correctAnswer": "Board",
        "options": [
          "Bag",
          "Teacher",
          "Board",
          "Chalk"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "Sac",
          "Enseignant(e)",
          "Tableau",
          "Craie"
        ],
        "explain": "\"Tablo\" = Board.",
        "explainFr": "« Tablo » = Tableau."
      },
      {
        "id": "ln-k3a1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Zwa saki na yo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Zwa saki na yo. »",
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
        "explain": "\"Zwa\" = take, \"saki na yo\" = your bag.",
        "explainFr": "« Zwa » = prends, « saki na yo » = ton sac.",
        "act": {
          "scene": "school",
          "line": "Zwa saki na yo."
        }
      },
      {
        "id": "ln-k3a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Buku\" mean?",
        "questionFr": "Que veut dire « Buku » ?",
        "correctAnswer": "Book",
        "options": [
          "Chalk",
          "Bag",
          "Board",
          "Book"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Craie",
          "Sac",
          "Tableau",
          "Livre"
        ],
        "explain": "\"Buku\" = Book.",
        "explainFr": "« Buku » = Livre."
      },
      {
        "id": "ln-k3a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Kreyo\" mean?",
        "questionFr": "Que veut dire « Kreyo » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Bag",
          "Book",
          "Chalk",
          "Student"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Sac",
          "Livre",
          "Craie",
          "Élève"
        ],
        "explain": "\"Kreyo\" = Chalk.",
        "explainFr": "« Kreyo » = Craie."
      },
      {
        "id": "ln-k3a1-q11",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Lakisa tablo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Lakisa tablo. »",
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
        "explain": "\"Lakisa\" = point at, show.",
        "explainFr": "« Lakisa » = montre.",
        "act": {
          "scene": "school",
          "line": "Lakisa tablo."
        }
      },
      {
        "id": "ln-k3a1-q12",
        "type": "multiple-choice",
        "question": "What does \"Kelasi\" mean?",
        "questionFr": "Que veut dire « Kelasi » ?",
        "correctAnswer": "Class, classroom",
        "options": [
          "Student",
          "Board",
          "Class, classroom",
          "Chalk"
        ],
        "correctAnswerFr": "Classe",
        "optionsFr": [
          "Élève",
          "Tableau",
          "Classe",
          "Craie"
        ],
        "explain": "\"Kelasi\" = Class, classroom.",
        "explainFr": "« Kelasi » = Classe."
      },
      {
        "id": "ln-k3a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Board\" in Lingala?",
        "questionFr": "Comment dit-on « Tableau » en lingala ?",
        "correctAnswer": "Tablo",
        "options": [
          "Kelasi",
          "Moyekoli",
          "Tablo",
          "Molakisi"
        ],
        "explain": "\"Tablo\" = Board.",
        "explainFr": "« Tablo » = Tableau."
      },
      {
        "id": "ln-k3a1-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Pangusa tablo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Pangusa tablo. »",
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
        "explain": "\"Pangusa\" = wipe. Fetch the duster from the table.",
        "explainFr": "« Pangusa » = efface. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Pangusa tablo."
        }
      },
      {
        "id": "ln-k3a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Lingala?",
        "questionFr": "Comment dit-on « Enseignant(e) » en lingala ?",
        "correctAnswer": "Molakisi",
        "options": [
          "Moyekoli",
          "Buku",
          "Tablo",
          "Molakisi"
        ],
        "explain": "\"Molakisi\" = teacher: from kolakisa = to show, to teach.",
        "explainFr": "« Molakisi » = enseignant : de kolakisa = montrer, enseigner."
      },
      {
        "id": "ln-k3a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Lingala?",
        "questionFr": "Comment dit-on « Livre » en lingala ?",
        "correctAnswer": "Buku",
        "options": [
          "Moyekoli",
          "Saki",
          "Buku",
          "Kelasi"
        ],
        "explain": "\"Buku\" = Book.",
        "explainFr": "« Buku » = Livre."
      },
      {
        "id": "ln-k3a1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Koma kombo na yo na tablo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Koma kombo na yo na tablo. »",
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
        "explain": "\"Koma\" = write, \"kombo na yo\" = your name, \"na tablo\" = on the board.",
        "explainFr": "« Koma » = écris, « kombo na yo » = ton nom, « na tablo » = au tableau.",
        "act": {
          "scene": "school",
          "line": "Koma kombo na yo na tablo.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ln-k3a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Lingala?",
        "questionFr": "Comment dit-on « Élève » en lingala ?",
        "correctAnswer": "Moyekoli",
        "options": [
          "Kelasi",
          "Moyekoli",
          "Molakisi",
          "Buku"
        ],
        "explain": "\"Moyekoli\" = student: from koyekola = to learn.",
        "explainFr": "« Moyekoli » = élève : de koyekola = apprendre."
      },
      {
        "id": "ln-k3a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Lingala?",
        "questionFr": "Comment dit-on « Sac » en lingala ?",
        "correctAnswer": "Saki",
        "options": [
          "Kelasi",
          "Saki",
          "Molakisi",
          "Tablo"
        ],
        "explain": "\"Saki\" = Bag.",
        "explainFr": "« Saki » = Sac."
      },
      {
        "id": "ln-k3a1-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fungola buku na yo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fungola buku na yo. »",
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
        "explain": "\"Fungola\" = open (like the door at home).",
        "explainFr": "« Fungola » = ouvre (comme la porte à la maison).",
        "act": {
          "scene": "school",
          "line": "Fungola buku na yo."
        }
      }
    ]
  },
  {
    "id": "ln-k3a-2",
    "stageId": "lingala-stage-3",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Esengo's food stall",
    "titleFr": "L'étal d'Esengo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3a2-q1",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Palado, pesa ngai masangu.\"",
        "questionFr": "Fais ce que demande Esengo : « Palado, pesa ngai masangu. »",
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
        "explain": "\"Pesa ngai masangu\" = give me corn.",
        "explainFr": "« Pesa ngai masangu » = donne-moi du maïs.",
        "act": {
          "scene": "food",
          "line": "Palado, pesa ngai masangu.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Masangu\" mean?",
        "questionFr": "Que veut dire « Masangu » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Plantain",
          "Food",
          "Corn, maize",
          "Money"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Banane plantain",
          "Nourriture",
          "Maïs",
          "Argent"
        ],
        "explain": "\"Masangu\" = maize: roasted corn is a Kinshasa street snack.",
        "explainFr": "« Masangu » = maïs : grillé, c'est un en-cas de Kinshasa."
      },
      {
        "id": "ln-k3a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Pilipili\" mean?",
        "questionFr": "Que veut dire « Pilipili » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Corn, maize",
          "How much is it?",
          "Small market, stall",
          "Pepper"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Maïs",
          "Combien ça coûte ?",
          "Petit marché, étal",
          "Piment"
        ],
        "explain": "\"Pilipili\" = Pepper.",
        "explainFr": "« Pilipili » = Piment."
      },
      {
        "id": "ln-k3a2-q4",
        "type": "multiple-choice",
        "question": "Do what Kiese asks: \"Pesa ngai pilipili.\"",
        "questionFr": "Fais ce que demande Kiese : « Pesa ngai pilipili. »",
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
        "explain": "\"Pilipili\" = pepper.",
        "explainFr": "« Pilipili » = piment.",
        "act": {
          "scene": "food",
          "line": "Pesa ngai pilipili.",
          "npc": "ugo"
        }
      },
      {
        "id": "ln-k3a2-q5",
        "type": "multiple-choice",
        "question": "What does \"Likemba\" mean?",
        "questionFr": "Que veut dire « Likemba » ?",
        "correctAnswer": "Plantain",
        "options": [
          "Food",
          "Small market, stall",
          "Plantain",
          "How much is it?"
        ],
        "correctAnswerFr": "Banane plantain",
        "optionsFr": [
          "Nourriture",
          "Petit marché, étal",
          "Banane plantain",
          "Combien ça coûte ?"
        ],
        "explain": "\"Likemba\" = one plantain, \"makemba\" = plantains.",
        "explainFr": "« Likemba » = une banane plantain, « makemba » = des plantains."
      },
      {
        "id": "ln-k3a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Mbongo\" mean?",
        "questionFr": "Que veut dire « Mbongo » ?",
        "correctAnswer": "Money",
        "options": [
          "How much is it?",
          "Money",
          "Corn, maize",
          "Food"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Combien ça coûte ?",
          "Argent",
          "Maïs",
          "Nourriture"
        ],
        "explain": "\"Mbongo\" = Money.",
        "explainFr": "« Mbongo » = Argent."
      },
      {
        "id": "ln-k3a2-q7",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe asks: \"Nalingi likemba, palado.\"",
        "questionFr": "Fais ce que demande Koko Ndombe : « Nalingi likemba, palado. »",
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
        "explain": "\"Nalingi\" = I want, \"likemba\" = plantain.",
        "explainFr": "« Nalingi » = je veux, « likemba » = plantain.",
        "act": {
          "scene": "food",
          "line": "Nalingi likemba, palado.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k3a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Bilei\" mean?",
        "questionFr": "Que veut dire « Bilei » ?",
        "correctAnswer": "Food",
        "options": [
          "Corn, maize",
          "Small market, stall",
          "Money",
          "Food"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Maïs",
          "Petit marché, étal",
          "Argent",
          "Nourriture"
        ],
        "explain": "\"Bilei\" = Food.",
        "explainFr": "« Bilei » = Nourriture."
      },
      {
        "id": "ln-k3a2-q9",
        "type": "multiple-choice",
        "question": "What does \"Ntalo boni?\" mean?",
        "questionFr": "Que veut dire « Ntalo boni? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "How much is it?",
          "Pepper",
          "Food",
          "Plantain"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Combien ça coûte ?",
          "Piment",
          "Nourriture",
          "Banane plantain"
        ],
        "explain": "\"Ntalo\" = price, \"boni\" = how much.",
        "explainFr": "« Ntalo » = prix, « boni » = combien."
      },
      {
        "id": "ln-k3a2-q10",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Zwa mbongo.\"",
        "questionFr": "Fais ce que demande Esengo : « Zwa mbongo. »",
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
        "explain": "\"Zwa mbongo\" = take the money.",
        "explainFr": "« Zwa mbongo » = prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Zwa mbongo.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "ln-k3a2-q11",
        "type": "multiple-choice",
        "question": "What does \"Wenze\" mean?",
        "questionFr": "Que veut dire « Wenze » ?",
        "correctAnswer": "Small market, stall",
        "options": [
          "Corn, maize",
          "Small market, stall",
          "How much is it?",
          "Money"
        ],
        "correctAnswerFr": "Petit marché, étal",
        "optionsFr": [
          "Maïs",
          "Petit marché, étal",
          "Combien ça coûte ?",
          "Argent"
        ],
        "explain": "\"Wenze\" = Small market, stall.",
        "explainFr": "« Wenze » = Petit marché, étal."
      },
      {
        "id": "ln-k3a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Plantain\" in Lingala?",
        "questionFr": "Comment dit-on « Banane plantain » en lingala ?",
        "correctAnswer": "Likemba",
        "options": [
          "Likemba",
          "Bilei",
          "Ntalo boni?",
          "Masangu"
        ],
        "explain": "\"Likemba\" = one plantain, \"makemba\" = plantains.",
        "explainFr": "« Likemba » = une banane plantain, « makemba » = des plantains."
      },
      {
        "id": "ln-k3a2-q13",
        "type": "multiple-choice",
        "question": "Do what Koko Ndombe asks: \"Pesa ngai mbala, mwana na ngai.\"",
        "questionFr": "Fais ce que demande Koko Ndombe : « Pesa ngai mbala, mwana na ngai. »",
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
        "explain": "\"Mbala\" = yam (the big root on the stall).",
        "explainFr": "« Mbala » = igname.",
        "act": {
          "scene": "food",
          "line": "Pesa ngai mbala, mwana na ngai.",
          "npc": "elder"
        }
      },
      {
        "id": "ln-k3a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Lingala?",
        "questionFr": "Comment dit-on « Argent » en lingala ?",
        "correctAnswer": "Mbongo",
        "options": [
          "Ntalo boni?",
          "Wenze",
          "Mbongo",
          "Bilei"
        ],
        "explain": "\"Mbongo\" = Money.",
        "explainFr": "« Mbongo » = Argent."
      },
      {
        "id": "ln-k3a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Lingala?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en lingala ?",
        "correctAnswer": "Ntalo boni?",
        "options": [
          "Mbongo",
          "Ntalo boni?",
          "Bilei",
          "Wenze"
        ],
        "explain": "\"Ntalo\" = price, \"boni\" = how much.",
        "explainFr": "« Ntalo » = prix, « boni » = combien."
      },
      {
        "id": "ln-k3a2-q16",
        "type": "multiple-choice",
        "question": "A customer asks \"Ntalo boni?\" What does she want to know?",
        "questionFr": "Une cliente demande « Ntalo boni ? » Que veut-elle savoir ?",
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
        "explain": "\"Ntalo boni?\" = how much is it? The answer is in Congolese francs: \"Falanga nkoto moko\" = one thousand francs.",
        "explainFr": "« Ntalo boni ? » = combien ? On répond en francs congolais : « Falanga nkoto moko » = mille francs.",
        "talk": {
          "who": "ada",
          "line": "Ntalo boni?",
          "reply": "Falanga nkoto moko!"
        }
      },
      {
        "id": "ln-k3a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Lingala?",
        "questionFr": "Comment dit-on « Nourriture » en lingala ?",
        "correctAnswer": "Bilei",
        "options": [
          "Bilei",
          "Pilipili",
          "Masangu",
          "Likemba"
        ],
        "explain": "\"Bilei\" = Food.",
        "explainFr": "« Bilei » = Nourriture."
      },
      {
        "id": "ln-k3a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Lingala?",
        "questionFr": "Comment dit-on « Maïs » en lingala ?",
        "correctAnswer": "Masangu",
        "options": [
          "Pilipili",
          "Mbongo",
          "Masangu",
          "Wenze"
        ],
        "explain": "\"Masangu\" = maize: roasted corn is a Kinshasa street snack.",
        "explainFr": "« Masangu » = maïs : grillé, c'est un en-cas de Kinshasa."
      },
      {
        "id": "ln-k3a2-q19",
        "type": "multiple-choice",
        "question": "Do what Kiese asks: \"Matondi! Zwa mbongo.\"",
        "questionFr": "Fais ce que demande Kiese : « Matondi! Zwa mbongo. »",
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
          "line": "Matondi! Zwa mbongo.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "ln-k3a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Pepper\" in Lingala?",
        "questionFr": "Comment dit-on « Piment » en lingala ?",
        "correctAnswer": "Pilipili",
        "options": [
          "Likemba",
          "Pilipili",
          "Wenze",
          "Ntalo boni?"
        ],
        "explain": "\"Pilipili\" = Pepper.",
        "explainFr": "« Pilipili » = Piment."
      }
    ]
  },
  {
    "id": "ln-k3a-3",
    "stageId": "lingala-stage-3",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Kuku: in Mama's kitchen",
    "titleFr": "Kuku : dans la cuisine de Maman",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3a3-q1",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Memela ngai nkoni.\"",
        "questionFr": "Fais ce que demande Esengo : « Memela ngai nkoni. »",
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
        "explain": "\"Nkoni\" = firewood, for the fire.",
        "explainFr": "« Nkoni » = bois de chauffe, pour le feu.",
        "act": {
          "scene": "kitchen",
          "line": "Memela ngai nkoni.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Nkoni\" mean?",
        "questionFr": "Que veut dire « Nkoni » ?",
        "correctAnswer": "Firewood",
        "options": [
          "Kitchen",
          "Firewood",
          "Come and eat",
          "The food is cooked"
        ],
        "correctAnswerFr": "Bois de chauffe",
        "optionsFr": [
          "Cuisine",
          "Bois de chauffe",
          "Viens manger",
          "Le repas est cuit"
        ],
        "explain": "\"Nkoni\" = Firewood.",
        "explainFr": "« Nkoni » = Bois de chauffe."
      },
      {
        "id": "ln-k3a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Mungwa\" mean?",
        "questionFr": "Que veut dire « Mungwa » ?",
        "correctAnswer": "Salt",
        "options": [
          "The food is cooked",
          "Salt",
          "Plate",
          "Firewood"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Le repas est cuit",
          "Sel",
          "Assiette",
          "Bois de chauffe"
        ],
        "explain": "\"Mungwa\" = Salt.",
        "explainFr": "« Mungwa » = Sel."
      },
      {
        "id": "ln-k3a3-q4",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Memela ngai mungwa.\"",
        "questionFr": "Fais ce que demande Esengo : « Memela ngai mungwa. »",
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
        "explain": "\"Mungwa\" = salt.",
        "explainFr": "« Mungwa » = sel.",
        "act": {
          "scene": "kitchen",
          "line": "Memela ngai mungwa.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Sani\" mean?",
        "questionFr": "Que veut dire « Sani » ?",
        "correctAnswer": "Plate",
        "options": [
          "Plate",
          "Come and eat",
          "The food is cooked",
          "Firewood"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Assiette",
          "Viens manger",
          "Le repas est cuit",
          "Bois de chauffe"
        ],
        "explain": "\"Sani\" = Plate.",
        "explainFr": "« Sani » = Assiette."
      },
      {
        "id": "ln-k3a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Kuku\" mean?",
        "questionFr": "Que veut dire « Kuku » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Salt",
          "Kitchen",
          "The food is cooked",
          "Come and eat"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Sel",
          "Cuisine",
          "Le repas est cuit",
          "Viens manger"
        ],
        "explain": "\"Kuku\" = kitchen (from French cuisine).",
        "explainFr": "« Kuku » = cuisine (du français)."
      },
      {
        "id": "ln-k3a3-q7",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Memela ngai pilipili.\"",
        "questionFr": "Fais ce que demande Esengo : « Memela ngai pilipili. »",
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
        "explain": "\"Pilipili\" = pepper: for the sauce.",
        "explainFr": "« Pilipili » = piment : pour la sauce.",
        "act": {
          "scene": "kitchen",
          "line": "Memela ngai pilipili.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Moto\" mean?",
        "questionFr": "Que veut dire « Moto » ?",
        "correctAnswer": "Fire",
        "options": [
          "Come and eat",
          "Kitchen",
          "The food is cooked",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Viens manger",
          "Cuisine",
          "Le repas est cuit",
          "Feu"
        ],
        "explain": "\"Moto\" = fire; the same letters also mean person and head.",
        "explainFr": "« Moto » = feu ; les mêmes lettres veulent aussi dire personne et tête."
      },
      {
        "id": "ln-k3a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Bilei ebeli\" mean?",
        "questionFr": "Que veut dire « Bilei ebeli » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Plate",
          "The food is cooked",
          "Firewood",
          "Salt"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Assiette",
          "Le repas est cuit",
          "Bois de chauffe",
          "Sel"
        ],
        "explain": "\"Ebeli\" = it is cooked, ripe.",
        "explainFr": "« Ebeli » = c'est cuit, mûr."
      },
      {
        "id": "ln-k3a3-q10",
        "type": "multiple-choice",
        "question": "Do what Kiese asks: \"Memela ngai mai.\"",
        "questionFr": "Fais ce que demande Kiese : « Memela ngai mai. »",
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
        "explain": "\"Mai\" = water.",
        "explainFr": "« Mai » = eau.",
        "act": {
          "scene": "kitchen",
          "line": "Memela ngai mai.",
          "npc": "ugo"
        }
      },
      {
        "id": "ln-k3a3-q11",
        "type": "multiple-choice",
        "question": "What does \"Yaka kolia\" mean?",
        "questionFr": "Que veut dire « Yaka kolia » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "The food is cooked",
          "Salt",
          "Come and eat",
          "Plate"
        ],
        "correctAnswerFr": "Viens manger",
        "optionsFr": [
          "Le repas est cuit",
          "Sel",
          "Viens manger",
          "Assiette"
        ],
        "explain": "\"Yaka kolia\" = come and eat: the call to every meal.",
        "explainFr": "« Yaka kolia » = viens manger : l'appel à chaque repas."
      },
      {
        "id": "ln-k3a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Lingala?",
        "questionFr": "Comment dit-on « Bois de chauffe » en lingala ?",
        "correctAnswer": "Nkoni",
        "options": [
          "Moto",
          "Nkoni",
          "Kuku",
          "Sani"
        ],
        "explain": "\"Nkoni\" = Firewood.",
        "explainFr": "« Nkoni » = Bois de chauffe."
      },
      {
        "id": "ln-k3a3-q13",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Memela ngai sani.\"",
        "questionFr": "Fais ce que demande Esengo : « Memela ngai sani. »",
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
        "explain": "\"Sani\" = plate.",
        "explainFr": "« Sani » = assiette.",
        "act": {
          "scene": "kitchen",
          "line": "Memela ngai sani.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Lingala?",
        "questionFr": "Comment dit-on « Assiette » en lingala ?",
        "correctAnswer": "Sani",
        "options": [
          "Yaka kolia",
          "Sani",
          "Nkoni",
          "Kuku"
        ],
        "explain": "\"Sani\" = Plate.",
        "explainFr": "« Sani » = Assiette."
      },
      {
        "id": "ln-k3a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"The food is cooked\" in Lingala?",
        "questionFr": "Comment dit-on « Le repas est cuit » en lingala ?",
        "correctAnswer": "Bilei ebeli",
        "options": [
          "Moto",
          "Bilei ebeli",
          "Kuku",
          "Yaka kolia"
        ],
        "explain": "\"Ebeli\" = it is cooked, ripe.",
        "explainFr": "« Ebeli » = c'est cuit, mûr."
      },
      {
        "id": "ln-k3a3-q16",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Bilei ebeli. Memela yango.\"",
        "questionFr": "Fais ce que demande Esengo : « Bilei ebeli. Memela yango. »",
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
        "explain": "\"Bilei ebeli\" = the food is cooked; \"memela yango\" = bring it.",
        "explainFr": "« Bilei ebeli » = le repas est cuit ; « memela yango » = apporte-le.",
        "act": {
          "scene": "kitchen",
          "line": "Bilei ebeli. Memela yango.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Lingala?",
        "questionFr": "Comment dit-on « Cuisine » en lingala ?",
        "correctAnswer": "Kuku",
        "options": [
          "Yaka kolia",
          "Moto",
          "Kuku",
          "Mungwa"
        ],
        "explain": "\"Kuku\" = kitchen (from French cuisine).",
        "explainFr": "« Kuku » = cuisine (du français)."
      },
      {
        "id": "ln-k3a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Lingala?",
        "questionFr": "Comment dit-on « Sel » en lingala ?",
        "correctAnswer": "Mungwa",
        "options": [
          "Bilei ebeli",
          "Mungwa",
          "Kuku",
          "Nkoni"
        ],
        "explain": "\"Mungwa\" = Salt.",
        "explainFr": "« Mungwa » = Sel."
      },
      {
        "id": "ln-k3a3-q19",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Yaka kolia! Zwa, fanda.\"",
        "questionFr": "Fais ce que demande Esengo : « Yaka kolia! Zwa, fanda. »",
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
        "explain": "\"Yaka kolia\" = come and eat; \"zwa, fanda\" = take it and sit.",
        "explainFr": "« Yaka kolia » = viens manger ; « zwa, fanda » = prends-le et assieds-toi.",
        "act": {
          "scene": "kitchen",
          "line": "Yaka kolia! Zwa, fanda.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Lingala?",
        "questionFr": "Comment dit-on « Feu » en lingala ?",
        "correctAnswer": "Moto",
        "options": [
          "Nkoni",
          "Moto",
          "Sani",
          "Mungwa"
        ],
        "explain": "\"Moto\" = fire; the same letters also mean person and head.",
        "explainFr": "« Moto » = feu ; les mêmes lettres veulent aussi dire personne et tête."
      }
    ]
  },
  {
    "id": "ln-k3a-4",
    "stageId": "lingala-stage-3",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Kotanga: counting to ten",
    "titleFr": "Kotanga : compter jusqu'à dix",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3a4-q1",
        "type": "multiple-choice",
        "question": "What does \"Motoba\" mean?",
        "questionFr": "Que veut dire « Motoba » ?",
        "correctAnswer": "Six",
        "options": [
          "Count, read",
          "Nine",
          "Eight",
          "Six"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Compte, lis",
          "Neuf",
          "Huit",
          "Six"
        ],
        "explain": "\"Motoba\" = Six.",
        "explainFr": "« Motoba » = Six."
      },
      {
        "id": "ln-k3a4-q2",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Pesa ngai makemba mibale.\" Give the right number.",
        "questionFr": "Esengo demande : « Pesa ngai makemba mibale. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Makemba mibale = two plantains. The number comes AFTER the thing.",
        "explainFr": "Makemba mibale = deux plantains. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "food",
          "line": "Pesa ngai makemba mibale.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ln-k3a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Nsambo\" mean?",
        "questionFr": "Que veut dire « Nsambo » ?",
        "correctAnswer": "Seven",
        "options": [
          "Count, read",
          "Six",
          "Eight",
          "Seven"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Compte, lis",
          "Six",
          "Huit",
          "Sept"
        ],
        "explain": "\"Nsambo\" = Seven.",
        "explainFr": "« Nsambo » = Sept."
      },
      {
        "id": "ln-k3a4-q4",
        "type": "multiple-choice",
        "question": "What does \"Mwambe\" mean?",
        "questionFr": "Que veut dire « Mwambe » ?",
        "correctAnswer": "Eight",
        "options": [
          "Seven",
          "Eight",
          "Nine",
          "Ten"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Sept",
          "Huit",
          "Neuf",
          "Dix"
        ],
        "explain": "\"Mwambe\" = eight, and also the palm-nut sauce (moambe).",
        "explainFr": "« Mwambe » = huit, et aussi la sauce de noix de palme (moambe)."
      },
      {
        "id": "ln-k3a4-q5",
        "type": "multiple-choice",
        "question": "Koko Ndombe asks: \"Makemba misato, palado.\" Give the right number.",
        "questionFr": "Koko Ndombe demande : « Makemba misato, palado. » Donne le bon nombre.",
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
          "line": "Makemba misato, palado.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "ln-k3a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Libwa\" mean?",
        "questionFr": "Que veut dire « Libwa » ?",
        "correctAnswer": "Nine",
        "options": [
          "Eight",
          "Nine",
          "Count, read",
          "Seven"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Huit",
          "Neuf",
          "Compte, lis",
          "Sept"
        ],
        "explain": "\"Libwa\" = Nine.",
        "explainFr": "« Libwa » = Neuf."
      },
      {
        "id": "ln-k3a4-q7",
        "type": "multiple-choice",
        "question": "What does \"Zomi\" mean?",
        "questionFr": "Que veut dire « Zomi » ?",
        "correctAnswer": "Ten",
        "options": [
          "Ten",
          "Eight",
          "Count, read",
          "Seven"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Dix",
          "Huit",
          "Compte, lis",
          "Sept"
        ],
        "explain": "\"Zomi\" = Ten.",
        "explainFr": "« Zomi » = Dix."
      },
      {
        "id": "ln-k3a4-q8",
        "type": "multiple-choice",
        "question": "Kiese asks: \"Nalingi pilipili minei.\" Give the right number.",
        "questionFr": "Kiese demande : « Nalingi pilipili minei. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Minei\" = four.",
        "explainFr": "« Minei » = quatre.",
        "act": {
          "scene": "food",
          "line": "Nalingi pilipili minei.",
          "npc": "ugo",
          "count": "pepper"
        }
      },
      {
        "id": "ln-k3a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Tanga\" mean?",
        "questionFr": "Que veut dire « Tanga » ?",
        "correctAnswer": "Count, read",
        "options": [
          "Count, read",
          "Nine",
          "Six",
          "Seven"
        ],
        "correctAnswerFr": "Compte, lis",
        "optionsFr": [
          "Compte, lis",
          "Neuf",
          "Six",
          "Sept"
        ],
        "explain": "\"Kotanga\" = to count, and to read.",
        "explainFr": "« Kotanga » = compter, et lire."
      },
      {
        "id": "ln-k3a4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Lingala?",
        "questionFr": "Comment dit-on « Huit » en lingala ?",
        "correctAnswer": "Mwambe",
        "options": [
          "Motoba",
          "Libwa",
          "Tanga",
          "Mwambe"
        ],
        "explain": "\"Mwambe\" = eight, and also the palm-nut sauce (moambe).",
        "explainFr": "« Mwambe » = huit, et aussi la sauce de noix de palme (moambe)."
      },
      {
        "id": "ln-k3a4-q11",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Memela ngai sani mitano.\" Give the right number.",
        "questionFr": "Esengo demande : « Memela ngai sani mitano. » Donne le bon nombre.",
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
          "line": "Memela ngai sani mitano.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ln-k3a4-q12",
        "type": "type-answer",
        "question": "Type \"Six\" in Lingala",
        "questionFr": "Écris « Six » en lingala",
        "correctAnswer": "Motoba",
        "explain": "\"Motoba\" = Six.",
        "explainFr": "« Motoba » = Six."
      },
      {
        "id": "ln-k3a4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Lingala?",
        "questionFr": "Comment dit-on « Dix » en lingala ?",
        "correctAnswer": "Zomi",
        "options": [
          "Mwambe",
          "Zomi",
          "Motoba",
          "Libwa"
        ],
        "explain": "\"Zomi\" = Ten.",
        "explainFr": "« Zomi » = Dix."
      },
      {
        "id": "ln-k3a4-q14",
        "type": "multiple-choice",
        "question": "Koko Ndombe asks: \"Pesa ngai pilipili motoba.\" Give the right number.",
        "questionFr": "Koko Ndombe demande : « Pesa ngai pilipili motoba. » Donne le bon nombre.",
        "correctAnswer": "6",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "explain": "\"Motoba\" = six.",
        "explainFr": "« Motoba » = six.",
        "act": {
          "scene": "food",
          "line": "Pesa ngai pilipili motoba.",
          "npc": "elder",
          "count": "pepper"
        }
      },
      {
        "id": "ln-k3a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Lingala?",
        "questionFr": "Comment dit-on « Sept » en lingala ?",
        "correctAnswer": "Nsambo",
        "options": [
          "Mwambe",
          "Libwa",
          "Motoba",
          "Nsambo"
        ],
        "explain": "\"Nsambo\" = Seven.",
        "explainFr": "« Nsambo » = Sept."
      },
      {
        "id": "ln-k3a4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Lingala?",
        "questionFr": "Comment dit-on « Neuf » en lingala ?",
        "correctAnswer": "Libwa",
        "options": [
          "Motoba",
          "Mwambe",
          "Nsambo",
          "Libwa"
        ],
        "explain": "\"Libwa\" = Nine.",
        "explainFr": "« Libwa » = Neuf."
      },
      {
        "id": "ln-k3a4-q17",
        "type": "multiple-choice",
        "question": "Kiese asks: \"Makemba nsambo, mwana na ngai!\" Give the right number.",
        "questionFr": "Kiese demande : « Makemba nsambo, mwana na ngai! » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "\"Nsambo\" = seven.",
        "explainFr": "« Nsambo » = sept.",
        "act": {
          "scene": "food",
          "line": "Makemba nsambo, mwana na ngai!",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "ln-k3a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Count, read\" in Lingala?",
        "questionFr": "Comment dit-on « Compte, lis » en lingala ?",
        "correctAnswer": "Tanga",
        "options": [
          "Tanga",
          "Mwambe",
          "Libwa",
          "Motoba"
        ],
        "explain": "\"Kotanga\" = to count, and to read.",
        "explainFr": "« Kotanga » = compter, et lire."
      },
      {
        "id": "ln-k3a4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Lingala?",
        "questionFr": "Comment dit-on « Six » en lingala ?",
        "correctAnswer": "Motoba",
        "options": [
          "Tanga",
          "Zomi",
          "Motoba",
          "Nsambo"
        ],
        "explain": "\"Motoba\" = Six.",
        "explainFr": "« Motoba » = Six."
      },
      {
        "id": "ln-k3a4-q20",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Pilipili zomi, palado.\" Give the right number.",
        "questionFr": "Esengo demande : « Pilipili zomi, palado. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Zomi\" = ten. You can count to ten!",
        "explainFr": "« Zomi » = dix. Tu sais compter jusqu'à dix !",
        "act": {
          "scene": "food",
          "line": "Pilipili zomi, palado.",
          "npc": "woman",
          "count": "pepper"
        }
      }
    ]
  },
  {
    "id": "ln-k3a-5",
    "stageId": "lingala-stage-3",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the school chest",
    "titleFr": "Révision : le coffre de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3a5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Lingala?",
        "questionFr": "Comment dit-on « Huit » en lingala ?",
        "correctAnswer": "Mwambe",
        "options": [
          "Motoba",
          "Libwa",
          "Tanga",
          "Mwambe"
        ],
        "explain": "\"Mwambe\" = eight, and also the palm-nut sauce (moambe).",
        "explainFr": "« Mwambe » = huit, et aussi la sauce de noix de palme (moambe)."
      },
      {
        "id": "ln-k3a5-q2",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Mbote, Tata molakisi",
        "options": [
          "Mbote, Tata molakisi",
          "Kende malamu",
          "Tikala malamu",
          "Te"
        ],
        "explain": "\"Tata molakisi\" = sir teacher, \"Mama molakisi\" = madam teacher. The class says it together.",
        "explainFr": "« Tata molakisi » = monsieur, « Mama molakisi » = madame. Toute la classe le dit."
      },
      {
        "id": "ln-k3a5-q3",
        "type": "multiple-choice",
        "question": "What does \"Molakisi\" mean?",
        "questionFr": "Que veut dire « Molakisi » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Chalk",
          "Teacher",
          "Board",
          "Class, classroom"
        ],
        "correctAnswerFr": "Enseignant(e)",
        "optionsFr": [
          "Craie",
          "Enseignant(e)",
          "Tableau",
          "Classe"
        ],
        "explain": "\"Molakisi\" = teacher: from kolakisa = to show, to teach.",
        "explainFr": "« Molakisi » = enseignant : de kolakisa = montrer, enseigner."
      },
      {
        "id": "ln-k3a5-q4",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Palado, pesa ngai masangu.\"",
        "questionFr": "Fais ce que demande Esengo : « Palado, pesa ngai masangu. »",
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
        "explain": "\"Pesa ngai masangu\" = give me corn.",
        "explainFr": "« Pesa ngai masangu » = donne-moi du maïs.",
        "act": {
          "scene": "food",
          "line": "Palado, pesa ngai masangu.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3a5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Lingala?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en lingala ?",
        "correctAnswer": "Ntalo boni?",
        "options": [
          "Mbongo",
          "Ntalo boni?",
          "Bilei",
          "Wenze"
        ],
        "explain": "\"Ntalo\" = price, \"boni\" = how much.",
        "explainFr": "« Ntalo » = prix, « boni » = combien."
      },
      {
        "id": "ln-k3a5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Lingala?",
        "questionFr": "Comment dit-on « Dix » en lingala ?",
        "correctAnswer": "Zomi",
        "options": [
          "Mwambe",
          "Zomi",
          "Motoba",
          "Libwa"
        ],
        "explain": "\"Zomi\" = Ten.",
        "explainFr": "« Zomi » = Dix."
      },
      {
        "id": "ln-k3a5-q7",
        "type": "multiple-choice",
        "question": "What does \"Tanga\" mean?",
        "questionFr": "Que veut dire « Tanga » ?",
        "correctAnswer": "Count, read",
        "options": [
          "Count, read",
          "Nine",
          "Six",
          "Seven"
        ],
        "correctAnswerFr": "Compte, lis",
        "optionsFr": [
          "Compte, lis",
          "Neuf",
          "Six",
          "Sept"
        ],
        "explain": "\"Kotanga\" = to count, and to read.",
        "explainFr": "« Kotanga » = compter, et lire."
      },
      {
        "id": "ln-k3a5-q8",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Memela ngai sani mitano.\" Give the right number.",
        "questionFr": "Esengo demande : « Memela ngai sani mitano. » Donne le bon nombre.",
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
          "line": "Memela ngai sani mitano.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ln-k3a5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Lingala?",
        "questionFr": "Comment dit-on « Neuf » en lingala ?",
        "correctAnswer": "Libwa",
        "options": [
          "Motoba",
          "Mwambe",
          "Nsambo",
          "Libwa"
        ],
        "explain": "\"Libwa\" = Nine.",
        "explainFr": "« Libwa » = Neuf."
      },
      {
        "id": "ln-k3a5-q10",
        "type": "multiple-choice",
        "question": "What does \"Tablo\" mean?",
        "questionFr": "Que veut dire « Tablo » ?",
        "correctAnswer": "Board",
        "options": [
          "Bag",
          "Teacher",
          "Board",
          "Chalk"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "Sac",
          "Enseignant(e)",
          "Tableau",
          "Craie"
        ],
        "explain": "\"Tablo\" = Board.",
        "explainFr": "« Tablo » = Tableau."
      },
      {
        "id": "ln-k3a5-q11",
        "type": "multiple-choice",
        "question": "What does \"Mbongo\" mean?",
        "questionFr": "Que veut dire « Mbongo » ?",
        "correctAnswer": "Money",
        "options": [
          "How much is it?",
          "Money",
          "Corn, maize",
          "Food"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Combien ça coûte ?",
          "Argent",
          "Maïs",
          "Nourriture"
        ],
        "explain": "\"Mbongo\" = Money.",
        "explainFr": "« Mbongo » = Argent."
      },
      {
        "id": "ln-k3a5-q12",
        "type": "multiple-choice",
        "question": "What does \"Mungwa\" mean?",
        "questionFr": "Que veut dire « Mungwa » ?",
        "correctAnswer": "Salt",
        "options": [
          "The food is cooked",
          "Salt",
          "Plate",
          "Firewood"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Le repas est cuit",
          "Sel",
          "Assiette",
          "Bois de chauffe"
        ],
        "explain": "\"Mungwa\" = Salt.",
        "explainFr": "« Mungwa » = Sel."
      },
      {
        "id": "ln-k3a5-q13",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Bilei ebeli. Memela yango.\"",
        "questionFr": "Fais ce que demande Esengo : « Bilei ebeli. Memela yango. »",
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
        "explain": "\"Bilei ebeli\" = the food is cooked; \"memela yango\" = bring it.",
        "explainFr": "« Bilei ebeli » = le repas est cuit ; « memela yango » = apporte-le.",
        "act": {
          "scene": "kitchen",
          "line": "Bilei ebeli. Memela yango.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3a5-q14",
        "type": "multiple-choice",
        "question": "What does \"Wenze\" mean?",
        "questionFr": "Que veut dire « Wenze » ?",
        "correctAnswer": "Small market, stall",
        "options": [
          "Corn, maize",
          "Small market, stall",
          "How much is it?",
          "Money"
        ],
        "correctAnswerFr": "Petit marché, étal",
        "optionsFr": [
          "Maïs",
          "Petit marché, étal",
          "Combien ça coûte ?",
          "Argent"
        ],
        "explain": "\"Wenze\" = Small market, stall.",
        "explainFr": "« Wenze » = Petit marché, étal."
      },
      {
        "id": "ln-k3a5-q15",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Pangusa tablo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Pangusa tablo. »",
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
        "explain": "\"Pangusa\" = wipe. Fetch the duster from the table.",
        "explainFr": "« Pangusa » = efface. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Pangusa tablo."
        }
      },
      {
        "id": "ln-k3a5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Lingala?",
        "questionFr": "Comment dit-on « Feu » en lingala ?",
        "correctAnswer": "Moto",
        "options": [
          "Nkoni",
          "Moto",
          "Sani",
          "Mungwa"
        ],
        "explain": "\"Moto\" = fire; the same letters also mean person and head.",
        "explainFr": "« Moto » = feu ; les mêmes lettres veulent aussi dire personne et tête."
      },
      {
        "id": "ln-k3a5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Lingala?",
        "questionFr": "Comment dit-on « Bois de chauffe » en lingala ?",
        "correctAnswer": "Nkoni",
        "options": [
          "Moto",
          "Nkoni",
          "Kuku",
          "Sani"
        ],
        "explain": "\"Nkoni\" = Firewood.",
        "explainFr": "« Nkoni » = Bois de chauffe."
      },
      {
        "id": "ln-k3a5-q18",
        "type": "multiple-choice",
        "question": "What does \"Sani\" mean?",
        "questionFr": "Que veut dire « Sani » ?",
        "correctAnswer": "Plate",
        "options": [
          "Plate",
          "Come and eat",
          "The food is cooked",
          "Firewood"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Assiette",
          "Viens manger",
          "Le repas est cuit",
          "Bois de chauffe"
        ],
        "explain": "\"Sani\" = Plate.",
        "explainFr": "« Sani » = Assiette."
      },
      {
        "id": "ln-k3a5-q19",
        "type": "multiple-choice",
        "question": "What does \"Ntalo boni?\" mean?",
        "questionFr": "Que veut dire « Ntalo boni? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "How much is it?",
          "Pepper",
          "Food",
          "Plantain"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Combien ça coûte ?",
          "Piment",
          "Nourriture",
          "Banane plantain"
        ],
        "explain": "\"Ntalo\" = price, \"boni\" = how much.",
        "explainFr": "« Ntalo » = prix, « boni » = combien."
      },
      {
        "id": "ln-k3a5-q20",
        "type": "multiple-choice",
        "question": "What does \"Kelasi\" mean?",
        "questionFr": "Que veut dire « Kelasi » ?",
        "correctAnswer": "Class, classroom",
        "options": [
          "Student",
          "Board",
          "Class, classroom",
          "Chalk"
        ],
        "correctAnswerFr": "Classe",
        "optionsFr": [
          "Élève",
          "Tableau",
          "Classe",
          "Craie"
        ],
        "explain": "\"Kelasi\" = Class, classroom.",
        "explainFr": "« Kelasi » = Classe."
      }
    ]
  },
  {
    "id": "ln-k3a-6",
    "stageId": "lingala-stage-3",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "School, stall and home: a full day",
    "titleFr": "L'école, l'étal et la maison : une journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3a6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Botelema! Mbote!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Botelema! Mbote! »",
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
          "line": "Botelema! Mbote!"
        }
      },
      {
        "id": "ln-k3a6-q2",
        "type": "multiple-choice",
        "question": "What does \"Kreyo\" mean?",
        "questionFr": "Que veut dire « Kreyo » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Bag",
          "Book",
          "Chalk",
          "Student"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Sac",
          "Livre",
          "Craie",
          "Élève"
        ],
        "explain": "\"Kreyo\" = Chalk.",
        "explainFr": "« Kreyo » = Craie."
      },
      {
        "id": "ln-k3a6-q3",
        "type": "multiple-choice",
        "question": "What does \"Bilei\" mean?",
        "questionFr": "Que veut dire « Bilei » ?",
        "correctAnswer": "Food",
        "options": [
          "Corn, maize",
          "Small market, stall",
          "Money",
          "Food"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Maïs",
          "Petit marché, étal",
          "Argent",
          "Nourriture"
        ],
        "explain": "\"Bilei\" = Food.",
        "explainFr": "« Bilei » = Nourriture."
      },
      {
        "id": "ln-k3a6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fungola buku na yo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fungola buku na yo. »",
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
          "line": "Fungola buku na yo."
        }
      },
      {
        "id": "ln-k3a6-q5",
        "type": "multiple-choice",
        "question": "What does \"Motoba\" mean?",
        "questionFr": "Que veut dire « Motoba » ?",
        "correctAnswer": "Six",
        "options": [
          "Count, read",
          "Nine",
          "Eight",
          "Six"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Compte, lis",
          "Neuf",
          "Huit",
          "Six"
        ],
        "explain": "\"Motoba\" = Six.",
        "explainFr": "« Motoba » = Six."
      },
      {
        "id": "ln-k3a6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Count, read\" in Lingala?",
        "questionFr": "Comment dit-on « Compte, lis » en lingala ?",
        "correctAnswer": "Tanga",
        "options": [
          "Tanga",
          "Mwambe",
          "Libwa",
          "Motoba"
        ],
        "explain": "\"Kotanga\" = to count, and to read.",
        "explainFr": "« Kotanga » = compter, et lire."
      },
      {
        "id": "ln-k3a6-q7",
        "type": "multiple-choice",
        "question": "Do what Kiese asks: \"Pesa ngai masangu.\"",
        "questionFr": "Fais ce que demande Kiese : « Pesa ngai masangu. »",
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
        "explain": "After school, at Esengo's stall.",
        "explainFr": "Après l'école, à l'étal d'Esengo.",
        "act": {
          "scene": "food",
          "line": "Pesa ngai masangu.",
          "npc": "ugo"
        }
      },
      {
        "id": "ln-k3a6-q8",
        "type": "multiple-choice",
        "question": "What does \"Mwambe\" mean?",
        "questionFr": "Que veut dire « Mwambe » ?",
        "correctAnswer": "Eight",
        "options": [
          "Seven",
          "Eight",
          "Nine",
          "Ten"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Sept",
          "Huit",
          "Neuf",
          "Dix"
        ],
        "explain": "\"Mwambe\" = eight, and also the palm-nut sauce (moambe).",
        "explainFr": "« Mwambe » = huit, et aussi la sauce de noix de palme (moambe)."
      },
      {
        "id": "ln-k3a6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Lingala?",
        "questionFr": "Comment dit-on « Élève » en lingala ?",
        "correctAnswer": "Moyekoli",
        "options": [
          "Kelasi",
          "Moyekoli",
          "Molakisi",
          "Buku"
        ],
        "explain": "\"Moyekoli\" = student: from koyekola = to learn.",
        "explainFr": "« Moyekoli » = élève : de koyekola = apprendre."
      },
      {
        "id": "ln-k3a6-q10",
        "type": "multiple-choice",
        "question": "Do what Kiese asks: \"Zwa mbongo.\"",
        "questionFr": "Fais ce que demande Kiese : « Zwa mbongo. »",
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
          "line": "Zwa mbongo.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "ln-k3a6-q11",
        "type": "type-answer",
        "question": "Type \"Six\" in Lingala",
        "questionFr": "Écris « Six » en lingala",
        "correctAnswer": "Motoba",
        "explain": "\"Motoba\" = Six.",
        "explainFr": "« Motoba » = Six."
      },
      {
        "id": "ln-k3a6-q12",
        "type": "multiple-choice",
        "question": "Koko Ndombe asks: \"Pesa ngai makemba misato.\" Give the right number.",
        "questionFr": "Koko Ndombe demande : « Pesa ngai makemba misato. » Donne le bon nombre.",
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
          "line": "Pesa ngai makemba misato.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "ln-k3a6-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Lingala?",
        "questionFr": "Comment dit-on « Assiette » en lingala ?",
        "correctAnswer": "Sani",
        "options": [
          "Yaka kolia",
          "Sani",
          "Nkoni",
          "Kuku"
        ],
        "explain": "\"Sani\" = Plate.",
        "explainFr": "« Sani » = Assiette."
      },
      {
        "id": "ln-k3a6-q14",
        "type": "multiple-choice",
        "question": "What does \"Libwa\" mean?",
        "questionFr": "Que veut dire « Libwa » ?",
        "correctAnswer": "Nine",
        "options": [
          "Eight",
          "Nine",
          "Count, read",
          "Seven"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Huit",
          "Neuf",
          "Compte, lis",
          "Sept"
        ],
        "explain": "\"Libwa\" = Nine.",
        "explainFr": "« Libwa » = Neuf."
      },
      {
        "id": "ln-k3a6-q15",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Memela ngai nkoni.\"",
        "questionFr": "Fais ce que demande Esengo : « Memela ngai nkoni. »",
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
        "explain": "Home: Mama needs firewood.",
        "explainFr": "À la maison : Maman a besoin de bois.",
        "act": {
          "scene": "kitchen",
          "line": "Memela ngai nkoni.",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Mungwa\" mean?",
        "questionFr": "Que veut dire « Mungwa » ?",
        "correctAnswer": "Salt",
        "options": [
          "The food is cooked",
          "Salt",
          "Plate",
          "Firewood"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Le repas est cuit",
          "Sel",
          "Assiette",
          "Bois de chauffe"
        ],
        "explain": "\"Mungwa\" = Salt.",
        "explainFr": "« Mungwa » = Sel."
      },
      {
        "id": "ln-k3a6-q17",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Tozali bato minei. Memela sani minei.\" Give the right number.",
        "questionFr": "Esengo demande : « Tozali bato minei. Memela sani minei. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Tozali bato minei\" = we are four people.",
        "explainFr": "« Tozali bato minei » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Tozali bato minei. Memela sani minei.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ln-k3a6-q18",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Mbote, Tata molakisi",
        "options": [
          "Mbote, Tata molakisi",
          "Kende malamu",
          "Tikala malamu",
          "Te"
        ],
        "explain": "\"Tata molakisi\" = sir teacher, \"Mama molakisi\" = madam teacher. The class says it together.",
        "explainFr": "« Tata molakisi » = monsieur, « Mama molakisi » = madame. Toute la classe le dit."
      },
      {
        "id": "ln-k3a6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Lingala?",
        "questionFr": "Comment dit-on « Maïs » en lingala ?",
        "correctAnswer": "Masangu",
        "options": [
          "Pilipili",
          "Mbongo",
          "Masangu",
          "Wenze"
        ],
        "explain": "\"Masangu\" = maize: roasted corn is a Kinshasa street snack.",
        "explainFr": "« Masangu » = maïs : grillé, c'est un en-cas de Kinshasa."
      },
      {
        "id": "ln-k3a6-q20",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Yaka kolia! Zwa, fanda.\"",
        "questionFr": "Fais ce que demande Esengo : « Yaka kolia! Zwa, fanda. »",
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
          "line": "Yaka kolia! Zwa, fanda.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "ln-k3a-7",
    "stageId": "lingala-stage-3",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The school test",
    "titleFr": "L'épreuve de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3a7-q1",
        "type": "multiple-choice",
        "question": "The school test. The teacher: \"Tanga banda moko tii zomi.\" What must you do?",
        "questionFr": "L'épreuve de l'école. L'enseignant : « Tanga banda moko tii zomi. » Que dois-tu faire ?",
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
        "explain": "\"Tanga\" = count, \"banda ... tii\" = from ... to.",
        "explainFr": "« Tanga » = compte, « banda ... tii » = de ... à.",
        "talk": {
          "who": "elder",
          "line": "Tanga banda moko tii zomi.",
          "reply": "Malamu!"
        }
      },
      {
        "id": "ln-k3a7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"The food is cooked\" in Lingala?",
        "questionFr": "Comment dit-on « Le repas est cuit » en lingala ?",
        "correctAnswer": "Bilei ebeli",
        "options": [
          "Moto",
          "Bilei ebeli",
          "Kuku",
          "Yaka kolia"
        ],
        "explain": "\"Ebeli\" = it is cooked, ripe.",
        "explainFr": "« Ebeli » = c'est cuit, mûr."
      },
      {
        "id": "ln-k3a7-m2",
        "type": "multiple-choice",
        "question": "What does \"Tablo\" mean?",
        "questionFr": "Que veut dire « Tablo » ?",
        "correctAnswer": "Board",
        "options": [
          "Bag",
          "Teacher",
          "Board",
          "Chalk"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "Sac",
          "Enseignant(e)",
          "Tableau",
          "Craie"
        ],
        "explain": "\"Tablo\" = Board.",
        "explainFr": "« Tablo » = Tableau."
      },
      {
        "id": "ln-k3a7-m3",
        "type": "multiple-choice",
        "question": "What does \"Ntalo boni?\" mean?",
        "questionFr": "Que veut dire « Ntalo boni? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "How much is it?",
          "Pepper",
          "Food",
          "Plantain"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Combien ça coûte ?",
          "Piment",
          "Nourriture",
          "Banane plantain"
        ],
        "explain": "\"Ntalo\" = price, \"boni\" = how much.",
        "explainFr": "« Ntalo » = prix, « boni » = combien."
      },
      {
        "id": "ln-k3a7-m4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fungola buku na yo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fungola buku na yo. »",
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
          "line": "Fungola buku na yo."
        }
      },
      {
        "id": "ln-k3a7-m5",
        "type": "multiple-choice",
        "question": "What does \"Libwa\" mean?",
        "questionFr": "Que veut dire « Libwa » ?",
        "correctAnswer": "Nine",
        "options": [
          "Eight",
          "Nine",
          "Count, read",
          "Seven"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Huit",
          "Neuf",
          "Compte, lis",
          "Sept"
        ],
        "explain": "\"Libwa\" = Nine.",
        "explainFr": "« Libwa » = Neuf."
      },
      {
        "id": "ln-k3a7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Lingala?",
        "questionFr": "Comment dit-on « Élève » en lingala ?",
        "correctAnswer": "Moyekoli",
        "options": [
          "Kelasi",
          "Moyekoli",
          "Molakisi",
          "Buku"
        ],
        "explain": "\"Moyekoli\" = student: from koyekola = to learn.",
        "explainFr": "« Moyekoli » = élève : de koyekola = apprendre."
      },
      {
        "id": "ln-k3a7-m7",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Botelema! Mbote!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Botelema! Mbote! »",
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
          "line": "Botelema! Mbote!"
        }
      },
      {
        "id": "ln-k3a7-m8",
        "type": "multiple-choice",
        "question": "What does \"Sani\" mean?",
        "questionFr": "Que veut dire « Sani » ?",
        "correctAnswer": "Plate",
        "options": [
          "Plate",
          "Come and eat",
          "The food is cooked",
          "Firewood"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Assiette",
          "Viens manger",
          "Le repas est cuit",
          "Bois de chauffe"
        ],
        "explain": "\"Sani\" = Plate.",
        "explainFr": "« Sani » = Assiette."
      },
      {
        "id": "ln-k3a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Lingala?",
        "questionFr": "Comment dit-on « Cuisine » en lingala ?",
        "correctAnswer": "Kuku",
        "options": [
          "Yaka kolia",
          "Moto",
          "Kuku",
          "Mungwa"
        ],
        "explain": "\"Kuku\" = kitchen (from French cuisine).",
        "explainFr": "« Kuku » = cuisine (du français)."
      },
      {
        "id": "ln-k3a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Lingala?",
        "questionFr": "Comment dit-on « Bois de chauffe » en lingala ?",
        "correctAnswer": "Nkoni",
        "options": [
          "Moto",
          "Nkoni",
          "Kuku",
          "Sani"
        ],
        "explain": "\"Nkoni\" = Firewood.",
        "explainFr": "« Nkoni » = Bois de chauffe."
      },
      {
        "id": "ln-k3a7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Board\" in Lingala?",
        "questionFr": "Comment dit-on « Tableau » en lingala ?",
        "correctAnswer": "Tablo",
        "options": [
          "Kelasi",
          "Moyekoli",
          "Tablo",
          "Molakisi"
        ],
        "explain": "\"Tablo\" = Board.",
        "explainFr": "« Tablo » = Tableau."
      },
      {
        "id": "ln-k3a7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Lingala?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en lingala ?",
        "correctAnswer": "Ntalo boni?",
        "options": [
          "Mbongo",
          "Ntalo boni?",
          "Bilei",
          "Wenze"
        ],
        "explain": "\"Ntalo\" = price, \"boni\" = how much.",
        "explainFr": "« Ntalo » = prix, « boni » = combien."
      },
      {
        "id": "ln-k3a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Count, read\" in Lingala?",
        "questionFr": "Comment dit-on « Compte, lis » en lingala ?",
        "correctAnswer": "Tanga",
        "options": [
          "Tanga",
          "Mwambe",
          "Libwa",
          "Motoba"
        ],
        "explain": "\"Kotanga\" = to count, and to read.",
        "explainFr": "« Kotanga » = compter, et lire."
      },
      {
        "id": "ln-k3a7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Lingala?",
        "questionFr": "Comment dit-on « Dix » en lingala ?",
        "correctAnswer": "Zomi",
        "options": [
          "Mwambe",
          "Zomi",
          "Motoba",
          "Libwa"
        ],
        "explain": "\"Zomi\" = Ten.",
        "explainFr": "« Zomi » = Dix."
      },
      {
        "id": "ln-k3a7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Lingala?",
        "questionFr": "Comment dit-on « Maïs » en lingala ?",
        "correctAnswer": "Masangu",
        "options": [
          "Pilipili",
          "Mbongo",
          "Masangu",
          "Wenze"
        ],
        "explain": "\"Masangu\" = maize: roasted corn is a Kinshasa street snack.",
        "explainFr": "« Masangu » = maïs : grillé, c'est un en-cas de Kinshasa."
      },
      {
        "id": "ln-k3a7-m16",
        "type": "multiple-choice",
        "question": "What does \"Molakisi\" mean?",
        "questionFr": "Que veut dire « Molakisi » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Chalk",
          "Teacher",
          "Board",
          "Class, classroom"
        ],
        "correctAnswerFr": "Enseignant(e)",
        "optionsFr": [
          "Craie",
          "Enseignant(e)",
          "Tableau",
          "Classe"
        ],
        "explain": "\"Molakisi\" = teacher: from kolakisa = to show, to teach.",
        "explainFr": "« Molakisi » = enseignant : de kolakisa = montrer, enseigner."
      },
      {
        "id": "ln-k3a7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Lingala?",
        "questionFr": "Comment dit-on « Nourriture » en lingala ?",
        "correctAnswer": "Bilei",
        "options": [
          "Bilei",
          "Pilipili",
          "Masangu",
          "Likemba"
        ],
        "explain": "\"Bilei\" = Food.",
        "explainFr": "« Bilei » = Nourriture."
      },
      {
        "id": "ln-k3a7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Lingala?",
        "questionFr": "Comment dit-on « Six » en lingala ?",
        "correctAnswer": "Motoba",
        "options": [
          "Tanga",
          "Zomi",
          "Motoba",
          "Nsambo"
        ],
        "explain": "\"Motoba\" = Six.",
        "explainFr": "« Motoba » = Six."
      },
      {
        "id": "ln-k3a7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Ozali moyekoli malamu!\" What are you?",
        "questionFr": "L'enseignant : « Ozali moyekoli malamu ! » Que es-tu ?",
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
        "explain": "\"Moyekoli malamu\" = a good student: your title for this stage!",
        "explainFr": "« Moyekoli malamu » = un bon élève : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Ozali moyekoli malamu!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ln-k3b-1",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Kotanga, kokoma: read and write",
    "titleFr": "Kotanga, kokoma : lire et écrire",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3b1-q1",
        "type": "multiple-choice",
        "question": "The teacher says \"Tanga buku.\" What must you do?",
        "questionFr": "L'enseignant dit « Tanga buku. » Que dois-tu faire ?",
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
        "id": "ln-k3b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Kotanga\" mean?",
        "questionFr": "Que veut dire « Kotanga » ?",
        "correctAnswer": "To read, to count",
        "options": [
          "To learn",
          "To write",
          "To read, to count",
          "Letter, paper, document"
        ],
        "correctAnswerFr": "Lire, compter",
        "optionsFr": [
          "Apprendre",
          "Écrire",
          "Lire, compter",
          "Lettre, papier"
        ],
        "explain": "\"Kotanga\" = To read, to count.",
        "explainFr": "« Kotanga » = Lire, compter."
      },
      {
        "id": "ln-k3b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Kokoma\" mean?",
        "questionFr": "Que veut dire « Kokoma » ?",
        "correctAnswer": "To write",
        "options": [
          "Lesson",
          "Letter, paper, document",
          "To write",
          "To learn"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Leçon",
          "Lettre, papier",
          "Écrire",
          "Apprendre"
        ],
        "explain": "\"Kokoma\" = To write.",
        "explainFr": "« Kokoma » = Écrire."
      },
      {
        "id": "ln-k3b1-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fungola buku na yo, tanga.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fungola buku na yo, tanga. »",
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
          "line": "Fungola buku na yo, tanga."
        }
      },
      {
        "id": "ln-k3b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Koyekola\" mean?",
        "questionFr": "Que veut dire « Koyekola » ?",
        "correctAnswer": "To learn",
        "options": [
          "To write",
          "Pencil",
          "To learn",
          "To read, to count"
        ],
        "correctAnswerFr": "Apprendre",
        "optionsFr": [
          "Écrire",
          "Crayon",
          "Apprendre",
          "Lire, compter"
        ],
        "explain": "\"Koyekola\" = To learn.",
        "explainFr": "« Koyekola » = Apprendre."
      },
      {
        "id": "ln-k3b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Mokanda\" mean?",
        "questionFr": "Que veut dire « Mokanda » ?",
        "correctAnswer": "Letter, paper, document",
        "options": [
          "To read, to count",
          "Letter, paper, document",
          "Pencil",
          "Lesson"
        ],
        "correctAnswerFr": "Lettre, papier",
        "optionsFr": [
          "Lire, compter",
          "Lettre, papier",
          "Crayon",
          "Leçon"
        ],
        "explain": "\"Mokanda\" = Letter, paper, document.",
        "explainFr": "« Mokanda » = Lettre, papier."
      },
      {
        "id": "ln-k3b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Krayo\" mean?",
        "questionFr": "Que veut dire « Krayo » ?",
        "correctAnswer": "Pencil",
        "options": [
          "To read, to count",
          "Letter, paper, document",
          "Pencil",
          "Lesson"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Lire, compter",
          "Lettre, papier",
          "Crayon",
          "Leçon"
        ],
        "explain": "\"Krayo\" = Pencil.",
        "explainFr": "« Krayo » = Crayon."
      },
      {
        "id": "ln-k3b1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Koma kombo na yo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Koma kombo na yo. »",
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
        "explain": "\"Koma kombo na yo\" = write your name.",
        "explainFr": "« Koma kombo na yo » = écris ton nom.",
        "act": {
          "scene": "school",
          "line": "Koma kombo na yo.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ln-k3b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Liteya\" mean?",
        "questionFr": "Que veut dire « Liteya » ?",
        "correctAnswer": "Lesson",
        "options": [
          "Pencil",
          "Lesson",
          "To learn",
          "To read, to count"
        ],
        "correctAnswerFr": "Leçon",
        "optionsFr": [
          "Crayon",
          "Leçon",
          "Apprendre",
          "Lire, compter"
        ],
        "explain": "\"Liteya\" = Lesson.",
        "explainFr": "« Liteya » = Leçon."
      },
      {
        "id": "ln-k3b1-q10",
        "type": "type-answer",
        "question": "Type \"To learn\" in Lingala",
        "questionFr": "Écris « Apprendre » en lingala",
        "correctAnswer": "Koyekola",
        "explain": "\"Koyekola\" = To learn.",
        "explainFr": "« Koyekola » = Apprendre."
      },
      {
        "id": "ln-k3b1-q11",
        "type": "type-answer",
        "question": "Type \"To read, to count\" in Lingala",
        "questionFr": "Écris « Lire, compter » en lingala",
        "correctAnswer": "Kotanga",
        "explain": "\"Kotanga\" = To read, to count.",
        "explainFr": "« Kotanga » = Lire, compter."
      },
      {
        "id": "ln-k3b1-q12",
        "type": "multiple-choice",
        "question": "Esengo: \"Nazali koyekola Lingala.\" What is she doing?",
        "questionFr": "Esengo : « Nazali koyekola Lingala. » Que fait-elle ?",
        "correctAnswer": "Learning Lingala",
        "options": [
          "Learning Lingala",
          "Cooking",
          "Selling corn",
          "Sleeping"
        ],
        "correctAnswerFr": "Elle apprend le lingala",
        "optionsFr": [
          "Elle apprend le lingala",
          "Elle cuisine",
          "Elle vend du maïs",
          "Elle dort"
        ],
        "talk": {
          "who": "ada",
          "line": "Nazali koyekola Lingala!",
          "wave": true
        }
      },
      {
        "id": "ln-k3b1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Letter, paper, document\" in Lingala?",
        "questionFr": "Comment dit-on « Lettre, papier » en lingala ?",
        "correctAnswer": "Mokanda",
        "options": [
          "Kotanga",
          "Krayo",
          "Mokanda",
          "Kokoma"
        ],
        "explain": "\"Mokanda\" = Letter, paper, document.",
        "explainFr": "« Mokanda » = Lettre, papier."
      },
      {
        "id": "ln-k3b1-q14",
        "type": "type-answer",
        "question": "Type \"To write\" in Lingala",
        "questionFr": "Écris « Écrire » en lingala",
        "correctAnswer": "Kokoma",
        "explain": "\"Kokoma\" = To write.",
        "explainFr": "« Kokoma » = Écrire."
      },
      {
        "id": "ln-k3b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"To learn\" in Lingala?",
        "questionFr": "Comment dit-on « Apprendre » en lingala ?",
        "correctAnswer": "Koyekola",
        "options": [
          "Koyekola",
          "Kotanga",
          "Mokanda",
          "Kokoma"
        ],
        "explain": "\"Koyekola\" = To learn.",
        "explainFr": "« Koyekola » = Apprendre."
      },
      {
        "id": "ln-k3b1-q16",
        "type": "multiple-choice",
        "question": "You need something to write with. What do you ask for?",
        "questionFr": "Il te faut de quoi écrire. Que demandes-tu ?",
        "correctAnswer": "Krayo",
        "options": [
          "Krayo",
          "Balo",
          "Likemba",
          "Nkoni"
        ]
      },
      {
        "id": "ln-k3b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Lesson\" in Lingala?",
        "questionFr": "Comment dit-on « Leçon » en lingala ?",
        "correctAnswer": "Liteya",
        "options": [
          "Kokoma",
          "Liteya",
          "Kotanga",
          "Krayo"
        ],
        "explain": "\"Liteya\" = Lesson.",
        "explainFr": "« Liteya » = Leçon."
      },
      {
        "id": "ln-k3b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Lingala?",
        "questionFr": "Comment dit-on « Crayon » en lingala ?",
        "correctAnswer": "Krayo",
        "options": [
          "Liteya",
          "Krayo",
          "Kokoma",
          "Kotanga"
        ],
        "explain": "\"Krayo\" = Pencil.",
        "explainFr": "« Krayo » = Crayon."
      },
      {
        "id": "ln-k3b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"To read, to count\" in Lingala?",
        "questionFr": "Comment dit-on « Lire, compter » en lingala ?",
        "correctAnswer": "Kotanga",
        "options": [
          "Mokanda",
          "Kotanga",
          "Koyekola",
          "Krayo"
        ],
        "explain": "\"Kotanga\" = To read, to count.",
        "explainFr": "« Kotanga » = Lire, compter."
      },
      {
        "id": "ln-k3b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"To write\" in Lingala?",
        "questionFr": "Comment dit-on « Écrire » en lingala ?",
        "correctAnswer": "Kokoma",
        "options": [
          "Krayo",
          "Kokoma",
          "Kotanga",
          "Koyekola"
        ],
        "explain": "\"Kokoma\" = To write.",
        "explainFr": "« Kokoma » = Écrire."
      }
    ]
  },
  {
    "id": "ln-k3b-2",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Boyoka! Bokanga minoko! Class commands",
    "titleFr": "Boyoka ! Bokanga minoko ! Les ordres de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3b2-q1",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Bokanga minoko!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Bokanga minoko ! » Que veut-il ?",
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
        "id": "ln-k3b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Boyoka\" mean?",
        "questionFr": "Que veut dire « Boyoka » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Sit down (all of you)",
          "Be quiet (all of you)",
          "Listen (all of you)",
          "Well done (you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Asseyez-vous",
          "Taisez-vous",
          "Écoutez",
          "Bravo (toi)"
        ],
        "explain": "\"Bo-\" = all of you: Boyoka = listen, everyone.",
        "explainFr": "« Bo- » = vous tous : Boyoka = écoutez."
      },
      {
        "id": "ln-k3b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Bokanga minoko\" mean?",
        "questionFr": "Que veut dire « Bokanga minoko » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Well done, all",
          "Stand up (all of you)",
          "Be quiet (all of you)",
          "Well done (you)"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Bravo à tous",
          "Levez-vous",
          "Taisez-vous",
          "Bravo (toi)"
        ],
        "explain": "\"Bokanga minoko\" = close your mouths.",
        "explainFr": "« Bokanga minoko » = fermez vos bouches."
      },
      {
        "id": "ln-k3b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Botelema\" mean?",
        "questionFr": "Que veut dire « Botelema » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Well done (you)",
          "Well done, all",
          "Stand up (all of you)",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Bravo (toi)",
          "Bravo à tous",
          "Levez-vous",
          "Écoutez"
        ],
        "explain": "\"Botelema\" = Stand up (all of you).",
        "explainFr": "« Botelema » = Levez-vous."
      },
      {
        "id": "ln-k3b2-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Botelema!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Botelema! »",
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
          "line": "Botelema!"
        }
      },
      {
        "id": "ln-k3b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Bofanda\" mean?",
        "questionFr": "Que veut dire « Bofanda » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Stand up (all of you)",
          "Sit down (all of you)",
          "Well done (you)",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Levez-vous",
          "Asseyez-vous",
          "Bravo (toi)",
          "Taisez-vous"
        ],
        "explain": "\"Bofanda\" = Sit down (all of you).",
        "explainFr": "« Bofanda » = Asseyez-vous."
      },
      {
        "id": "ln-k3b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Bosali malamu\" mean?",
        "questionFr": "Que veut dire « Bosali malamu » ?",
        "correctAnswer": "Well done, all",
        "options": [
          "Stand up (all of you)",
          "Well done (you)",
          "Sit down (all of you)",
          "Well done, all"
        ],
        "correctAnswerFr": "Bravo à tous",
        "optionsFr": [
          "Levez-vous",
          "Bravo (toi)",
          "Asseyez-vous",
          "Bravo à tous"
        ],
        "explain": "\"Bosali malamu\" = you (all) did well.",
        "explainFr": "« Bosali malamu » = vous avez bien fait."
      },
      {
        "id": "ln-k3b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Osali malamu\" mean?",
        "questionFr": "Que veut dire « Osali malamu » ?",
        "correctAnswer": "Well done (you)",
        "options": [
          "Stand up (all of you)",
          "Well done (you)",
          "Be quiet (all of you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Bravo (toi)",
        "optionsFr": [
          "Levez-vous",
          "Bravo (toi)",
          "Taisez-vous",
          "Asseyez-vous"
        ],
        "explain": "\"Osali malamu\" = Well done (you).",
        "explainFr": "« Osali malamu » = Bravo (toi)."
      },
      {
        "id": "ln-k3b2-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bofanda.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bofanda. »",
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
          "line": "Bofanda.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "ln-k3b2-q10",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Lingala",
        "questionFr": "Écris « Écoutez » en lingala",
        "correctAnswer": "Boyoka",
        "explain": "\"Bo-\" = all of you: Boyoka = listen, everyone.",
        "explainFr": "« Bo- » = vous tous : Boyoka = écoutez."
      },
      {
        "id": "ln-k3b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Lingala?",
        "questionFr": "Comment dit-on « Levez-vous » en lingala ?",
        "correctAnswer": "Botelema",
        "options": [
          "Boyoka",
          "Bosali malamu",
          "Bofanda",
          "Botelema"
        ],
        "explain": "\"Botelema\" = Stand up (all of you).",
        "explainFr": "« Botelema » = Levez-vous."
      },
      {
        "id": "ln-k3b2-q12",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Lingala",
        "questionFr": "Écris « Levez-vous » en lingala",
        "correctAnswer": "Botelema",
        "explain": "\"Botelema\" = Stand up (all of you).",
        "explainFr": "« Botelema » = Levez-vous."
      },
      {
        "id": "ln-k3b2-q13",
        "type": "multiple-choice",
        "question": "You answer well. The teacher says \"Osali malamu!\" What do you answer?",
        "questionFr": "Tu réponds bien. L'enseignant dit « Osali malamu ! » Que réponds-tu ?",
        "correctAnswer": "Matondi, Tata",
        "options": [
          "Matondi, Tata",
          "Osali malamu",
          "Te",
          "Limbisa ngai"
        ],
        "talk": {
          "who": "elder",
          "line": "Osali malamu!",
          "wave": true,
          "reply": "Matondi, Tata!"
        }
      },
      {
        "id": "ln-k3b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Lingala?",
        "questionFr": "Comment dit-on « Taisez-vous » en lingala ?",
        "correctAnswer": "Bokanga minoko",
        "options": [
          "Bofanda",
          "Botelema",
          "Bokanga minoko",
          "Osali malamu"
        ],
        "explain": "\"Bokanga minoko\" = close your mouths.",
        "explainFr": "« Bokanga minoko » = fermez vos bouches."
      },
      {
        "id": "ln-k3b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Lingala?",
        "questionFr": "Comment dit-on « Écoutez » en lingala ?",
        "correctAnswer": "Boyoka",
        "options": [
          "Bofanda",
          "Botelema",
          "Boyoka",
          "Bosali malamu"
        ],
        "explain": "\"Bo-\" = all of you: Boyoka = listen, everyone.",
        "explainFr": "« Bo- » = vous tous : Boyoka = écoutez."
      },
      {
        "id": "ln-k3b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Well done, all\" in Lingala?",
        "questionFr": "Comment dit-on « Bravo à tous » en lingala ?",
        "correctAnswer": "Bosali malamu",
        "options": [
          "Bokanga minoko",
          "Boyoka",
          "Bofanda",
          "Bosali malamu"
        ],
        "explain": "\"Bosali malamu\" = you (all) did well.",
        "explainFr": "« Bosali malamu » = vous avez bien fait."
      },
      {
        "id": "ln-k3b2-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Boyoka! Lakisa tablo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Boyoka! Lakisa tablo. »",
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
          "line": "Boyoka! Lakisa tablo."
        }
      },
      {
        "id": "ln-k3b2-q18",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Lingala",
        "questionFr": "Écris « Taisez-vous » en lingala",
        "correctAnswer": "Bokanga minoko",
        "explain": "\"Bokanga minoko\" = close your mouths.",
        "explainFr": "« Bokanga minoko » = fermez vos bouches."
      },
      {
        "id": "ln-k3b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Lingala?",
        "questionFr": "Comment dit-on « Asseyez-vous » en lingala ?",
        "correctAnswer": "Bofanda",
        "options": [
          "Boyoka",
          "Osali malamu",
          "Bofanda",
          "Bosali malamu"
        ],
        "explain": "\"Bofanda\" = Sit down (all of you).",
        "explainFr": "« Bofanda » = Asseyez-vous."
      },
      {
        "id": "ln-k3b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Well done (you)\" in Lingala?",
        "questionFr": "Comment dit-on « Bravo (toi) » en lingala ?",
        "correctAnswer": "Osali malamu",
        "options": [
          "Botelema",
          "Boyoka",
          "Osali malamu",
          "Bokanga minoko"
        ],
        "explain": "\"Osali malamu\" = Well done (you).",
        "explainFr": "« Osali malamu » = Bravo (toi)."
      }
    ]
  },
  {
    "id": "ln-k3b-3",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Nayebi te: when you do not know",
    "titleFr": "Nayebi te : quand tu ne sais pas",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Nayebi te\" mean?",
        "questionFr": "Que veut dire « Nayebi te » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I do not understand",
          "Say it again",
          "I have a question",
          "I don't know"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Je ne comprends pas",
          "Répète",
          "J'ai une question",
          "Je ne sais pas"
        ],
        "explain": "\"Nayebi\" = I know; \"te\" at the end makes it not.",
        "explainFr": "« Nayebi » = je sais ; « te » à la fin fait la négation."
      },
      {
        "id": "ln-k3b3-q2",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "Nayebi te",
        "options": [
          "Nayebi te",
          "Nayebi",
          "Osali malamu",
          "Matondi"
        ]
      },
      {
        "id": "ln-k3b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Nayebi\" mean?",
        "questionFr": "Que veut dire « Nayebi » ?",
        "correctAnswer": "I know",
        "options": [
          "Say it again",
          "I have a question",
          "Slowly",
          "I know"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Répète",
          "J'ai une question",
          "Doucement",
          "Je sais"
        ],
        "explain": "\"Nayebi\" = I know.",
        "explainFr": "« Nayebi » = Je sais."
      },
      {
        "id": "ln-k3b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Nasosoli te\" mean?",
        "questionFr": "Que veut dire « Nasosoli te » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "I have a question",
          "I know",
          "Say it again",
          "I do not understand"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "J'ai une question",
          "Je sais",
          "Répète",
          "Je ne comprends pas"
        ],
        "explain": "\"Nasosoli te\" = I do not understand.",
        "explainFr": "« Nasosoli te » = Je ne comprends pas."
      },
      {
        "id": "ln-k3b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Nazali na motuna\" mean?",
        "questionFr": "Que veut dire « Nazali na motuna » ?",
        "correctAnswer": "I have a question",
        "options": [
          "Say it again",
          "I have a question",
          "Slowly",
          "I know"
        ],
        "correctAnswerFr": "J'ai une question",
        "optionsFr": [
          "Répète",
          "J'ai une question",
          "Doucement",
          "Je sais"
        ],
        "explain": "\"Motuna\" = a question.",
        "explainFr": "« Motuna » = une question."
      },
      {
        "id": "ln-k3b3-q6",
        "type": "multiple-choice",
        "question": "You put up your hand to ask something. What do you say?",
        "questionFr": "Tu lèves la main pour demander quelque chose. Que dis-tu ?",
        "correctAnswer": "Tata, nazali na motuna",
        "options": [
          "Tata, nazali na motuna",
          "Tata, kende malamu",
          "Tata, tikala malamu",
          "Tata, zwa"
        ]
      },
      {
        "id": "ln-k3b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Loba lisusu\" mean?",
        "questionFr": "Que veut dire « Loba lisusu » ?",
        "correctAnswer": "Say it again",
        "options": [
          "I do not understand",
          "Say it again",
          "I have a question",
          "Slowly"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Je ne comprends pas",
          "Répète",
          "J'ai une question",
          "Doucement"
        ],
        "explain": "\"Loba lisusu\" = Say it again.",
        "explainFr": "« Loba lisusu » = Répète."
      },
      {
        "id": "ln-k3b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Malembe\" mean?",
        "questionFr": "Que veut dire « Malembe » ?",
        "correctAnswer": "Slowly",
        "options": [
          "I know",
          "I don't know",
          "I have a question",
          "Slowly"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Je sais",
          "Je ne sais pas",
          "J'ai une question",
          "Doucement"
        ],
        "explain": "\"Malembe\" = Slowly.",
        "explainFr": "« Malembe » = Doucement."
      },
      {
        "id": "ln-k3b3-q9",
        "type": "type-answer",
        "question": "Type \"I know\" in Lingala",
        "questionFr": "Écris « Je sais » en lingala",
        "correctAnswer": "Nayebi",
        "explain": "\"Nayebi\" = I know.",
        "explainFr": "« Nayebi » = Je sais."
      },
      {
        "id": "ln-k3b3-q10",
        "type": "multiple-choice",
        "question": "The teacher speaks too fast. What do you say?",
        "questionFr": "L'enseignant parle trop vite. Que dis-tu ?",
        "correctAnswer": "Palado, loba lisusu malembe",
        "options": [
          "Palado, loba lisusu malembe",
          "Nayebi te",
          "Osali malamu",
          "Bokanga minoko"
        ]
      },
      {
        "id": "ln-k3b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Lingala?",
        "questionFr": "Comment dit-on « Je sais » en lingala ?",
        "correctAnswer": "Nayebi",
        "options": [
          "Nayebi",
          "Loba lisusu",
          "Nayebi te",
          "Nazali na motuna"
        ],
        "explain": "\"Nayebi\" = I know.",
        "explainFr": "« Nayebi » = Je sais."
      },
      {
        "id": "ln-k3b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Lingala?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en lingala ?",
        "correctAnswer": "Nasosoli te",
        "options": [
          "Nayebi te",
          "Nasosoli te",
          "Malembe",
          "Nayebi"
        ],
        "explain": "\"Nasosoli te\" = I do not understand.",
        "explainFr": "« Nasosoli te » = Je ne comprends pas."
      },
      {
        "id": "ln-k3b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Lingala?",
        "questionFr": "Comment dit-on « Doucement » en lingala ?",
        "correctAnswer": "Malembe",
        "options": [
          "Nayebi",
          "Loba lisusu",
          "Nasosoli te",
          "Malembe"
        ],
        "explain": "\"Malembe\" = Slowly.",
        "explainFr": "« Malembe » = Doucement."
      },
      {
        "id": "ln-k3b3-q14",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "Nasosoli te"
      },
      {
        "id": "ln-k3b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Lingala?",
        "questionFr": "Comment dit-on « Répète » en lingala ?",
        "correctAnswer": "Loba lisusu",
        "options": [
          "Nayebi te",
          "Nazali na motuna",
          "Loba lisusu",
          "Nasosoli te"
        ],
        "explain": "\"Loba lisusu\" = Say it again.",
        "explainFr": "« Loba lisusu » = Répète."
      },
      {
        "id": "ln-k3b3-q16",
        "type": "type-answer",
        "question": "Type \"I don't know\" in Lingala",
        "questionFr": "Écris « Je ne sais pas » en lingala",
        "correctAnswer": "Nayebi te",
        "explain": "\"Nayebi\" = I know; \"te\" at the end makes it not.",
        "explainFr": "« Nayebi » = je sais ; « te » à la fin fait la négation."
      },
      {
        "id": "ln-k3b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Lingala?",
        "questionFr": "Comment dit-on « Je ne sais pas » en lingala ?",
        "correctAnswer": "Nayebi te",
        "options": [
          "Nayebi te",
          "Nasosoli te",
          "Loba lisusu",
          "Malembe"
        ],
        "explain": "\"Nayebi\" = I know; \"te\" at the end makes it not.",
        "explainFr": "« Nayebi » = je sais ; « te » à la fin fait la négation."
      },
      {
        "id": "ln-k3b3-q18",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "Nayebi",
        "options": [
          "Nayebi",
          "Nayebi te",
          "Nasosoli te",
          "Loba lisusu"
        ]
      },
      {
        "id": "ln-k3b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Lingala?",
        "questionFr": "Comment dit-on « J'ai une question » en lingala ?",
        "correctAnswer": "Nazali na motuna",
        "options": [
          "Malembe",
          "Nazali na motuna",
          "Nasosoli te",
          "Nayebi te"
        ],
        "explain": "\"Motuna\" = a question.",
        "explainFr": "« Motuna » = une question."
      },
      {
        "id": "ln-k3b3-q20",
        "type": "type-answer",
        "question": "Type \"I do not understand\" in Lingala",
        "questionFr": "Écris « Je ne comprends pas » en lingala",
        "correctAnswer": "Nasosoli te",
        "explain": "\"Nasosoli te\" = I do not understand.",
        "explainFr": "« Nasosoli te » = Je ne comprends pas."
      }
    ]
  },
  {
    "id": "ln-k3b-4",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ozali na krayo? School things",
    "titleFr": "Ozali na krayo ? Les affaires d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3b4-q1",
        "type": "multiple-choice",
        "question": "Kiese: \"Ozali na krayo?\" What does he ask?",
        "questionFr": "Kiese : « Ozali na krayo ? » Que demande-t-il ?",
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
          "line": "Ozali na krayo?",
          "reply": "Iyo, nazali na yango!"
        }
      },
      {
        "id": "ln-k3b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Ozali na krayo?\" mean?",
        "questionFr": "Que veut dire « Ozali na krayo? » ?",
        "correctAnswer": "Do you have a pencil?",
        "options": [
          "Do you have a pencil?",
          "Table, desk",
          "I don't have it",
          "Break time"
        ],
        "correctAnswerFr": "As-tu un crayon ?",
        "optionsFr": [
          "As-tu un crayon ?",
          "Table, bureau",
          "Je ne l'ai pas",
          "La récréation"
        ],
        "explain": "\"Ozali na\" = you have (you are with).",
        "explainFr": "« Ozali na » = tu as (tu es avec)."
      },
      {
        "id": "ln-k3b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Nazali na yango\" mean?",
        "questionFr": "Que veut dire « Nazali na yango » ?",
        "correctAnswer": "I have it",
        "options": [
          "Do you have a pencil?",
          "Lend me",
          "I have it",
          "Table, desk"
        ],
        "correctAnswerFr": "Je l'ai",
        "optionsFr": [
          "As-tu un crayon ?",
          "Prête-moi",
          "Je l'ai",
          "Table, bureau"
        ],
        "explain": "\"Nazali na yango\" = I have it.",
        "explainFr": "« Nazali na yango » = Je l'ai."
      },
      {
        "id": "ln-k3b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Nazali na yango te\" mean?",
        "questionFr": "Que veut dire « Nazali na yango te » ?",
        "correctAnswer": "I don't have it",
        "options": [
          "I have it",
          "Lend me",
          "Break time",
          "I don't have it"
        ],
        "correctAnswerFr": "Je ne l'ai pas",
        "optionsFr": [
          "Je l'ai",
          "Prête-moi",
          "La récréation",
          "Je ne l'ai pas"
        ],
        "explain": "\"Nazali na yango te\" = I don't have it.",
        "explainFr": "« Nazali na yango te » = Je ne l'ai pas."
      },
      {
        "id": "ln-k3b4-q5",
        "type": "multiple-choice",
        "question": "You have no pencil. What do you answer?",
        "questionFr": "Tu n'as pas de crayon. Que réponds-tu ?",
        "correctAnswer": "Te, nazali na yango te",
        "options": [
          "Te, nazali na yango te",
          "Iyo, nazali na yango",
          "Nayebi",
          "Osali malamu"
        ]
      },
      {
        "id": "ln-k3b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Defisa ngai\" mean?",
        "questionFr": "Que veut dire « Defisa ngai » ?",
        "correctAnswer": "Lend me",
        "options": [
          "I have it",
          "Lend me",
          "Break time",
          "I don't have it"
        ],
        "correctAnswerFr": "Prête-moi",
        "optionsFr": [
          "Je l'ai",
          "Prête-moi",
          "La récréation",
          "Je ne l'ai pas"
        ],
        "explain": "\"Defisa ngai\" = Lend me.",
        "explainFr": "« Defisa ngai » = Prête-moi."
      },
      {
        "id": "ln-k3b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Mesa\" mean?",
        "questionFr": "Que veut dire « Mesa » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "I have it",
          "Break time",
          "Lend me",
          "Table, desk"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Je l'ai",
          "La récréation",
          "Prête-moi",
          "Table, bureau"
        ],
        "explain": "\"Mesa\" = Table, desk.",
        "explainFr": "« Mesa » = Table, bureau."
      },
      {
        "id": "ln-k3b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Ntango ya kopema\" mean?",
        "questionFr": "Que veut dire « Ntango ya kopema » ?",
        "correctAnswer": "Break time",
        "options": [
          "I have it",
          "Break time",
          "I don't have it",
          "Table, desk"
        ],
        "correctAnswerFr": "La récréation",
        "optionsFr": [
          "Je l'ai",
          "La récréation",
          "Je ne l'ai pas",
          "Table, bureau"
        ],
        "explain": "\"Kopema\" = to rest, to breathe.",
        "explainFr": "« Kopema » = se reposer, respirer."
      },
      {
        "id": "ln-k3b4-q9",
        "type": "multiple-choice",
        "question": "Esengo: \"Defisa ngai krayo na yo.\" What does she want?",
        "questionFr": "Esengo : « Defisa ngai krayo na yo. » Que veut-elle ?",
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
        "id": "ln-k3b4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Lingala?",
        "questionFr": "Comment dit-on « Prête-moi » en lingala ?",
        "correctAnswer": "Defisa ngai",
        "options": [
          "Ntango ya kopema",
          "Nazali na yango te",
          "Defisa ngai",
          "Ozali na krayo?"
        ],
        "explain": "\"Defisa ngai\" = Lend me.",
        "explainFr": "« Defisa ngai » = Prête-moi."
      },
      {
        "id": "ln-k3b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Do you have a pencil?\" in Lingala?",
        "questionFr": "Comment dit-on « As-tu un crayon ? » en lingala ?",
        "correctAnswer": "Ozali na krayo?",
        "options": [
          "Nazali na yango",
          "Ntango ya kopema",
          "Ozali na krayo?",
          "Defisa ngai"
        ],
        "explain": "\"Ozali na\" = you have (you are with).",
        "explainFr": "« Ozali na » = tu as (tu es avec)."
      },
      {
        "id": "ln-k3b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have it\" in Lingala?",
        "questionFr": "Comment dit-on « Je ne l'ai pas » en lingala ?",
        "correctAnswer": "Nazali na yango te",
        "options": [
          "Nazali na yango te",
          "Nazali na yango",
          "Mesa",
          "Ozali na krayo?"
        ],
        "explain": "\"Nazali na yango te\" = I don't have it.",
        "explainFr": "« Nazali na yango te » = Je ne l'ai pas."
      },
      {
        "id": "ln-k3b4-q13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ntango ya kopema! Zwa saki na yo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Ntango ya kopema! Zwa saki na yo. »",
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
          "line": "Ntango ya kopema! Zwa saki na yo."
        }
      },
      {
        "id": "ln-k3b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Break time\" in Lingala?",
        "questionFr": "Comment dit-on « La récréation » en lingala ?",
        "correctAnswer": "Ntango ya kopema",
        "options": [
          "Mesa",
          "Defisa ngai",
          "Nazali na yango",
          "Ntango ya kopema"
        ],
        "explain": "\"Kopema\" = to rest, to breathe.",
        "explainFr": "« Kopema » = se reposer, respirer."
      },
      {
        "id": "ln-k3b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Lingala?",
        "questionFr": "Comment dit-on « Table, bureau » en lingala ?",
        "correctAnswer": "Mesa",
        "options": [
          "Defisa ngai",
          "Mesa",
          "Nazali na yango te",
          "Ozali na krayo?"
        ],
        "explain": "\"Mesa\" = Table, desk.",
        "explainFr": "« Mesa » = Table, bureau."
      },
      {
        "id": "ln-k3b4-q16",
        "type": "type-answer",
        "question": "Type \"I have it\" in Lingala",
        "questionFr": "Écris « Je l'ai » en lingala",
        "correctAnswer": "Nazali na yango",
        "explain": "\"Nazali na yango\" = I have it.",
        "explainFr": "« Nazali na yango » = Je l'ai."
      },
      {
        "id": "ln-k3b4-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Palado, pangusa tablo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Palado, pangusa tablo. »",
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
          "line": "Palado, pangusa tablo."
        }
      },
      {
        "id": "ln-k3b4-q18",
        "type": "type-answer",
        "question": "Type \"Do you have a pencil?\" in Lingala",
        "questionFr": "Écris « As-tu un crayon ? » en lingala",
        "correctAnswer": "Ozali na krayo",
        "explain": "\"Ozali na\" = you have (you are with).",
        "explainFr": "« Ozali na » = tu as (tu es avec)."
      },
      {
        "id": "ln-k3b4-q19",
        "type": "type-answer",
        "question": "Type \"Lend me\" in Lingala",
        "questionFr": "Écris « Prête-moi » en lingala",
        "correctAnswer": "Defisa ngai",
        "explain": "\"Defisa ngai\" = Lend me.",
        "explainFr": "« Defisa ngai » = Prête-moi."
      },
      {
        "id": "ln-k3b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I have it\" in Lingala?",
        "questionFr": "Comment dit-on « Je l'ai » en lingala ?",
        "correctAnswer": "Nazali na yango",
        "options": [
          "Defisa ngai",
          "Ntango ya kopema",
          "Nazali na yango",
          "Nazali na yango te"
        ],
        "explain": "\"Nazali na yango\" = I have it.",
        "explainFr": "« Nazali na yango » = Je l'ai."
      }
    ]
  },
  {
    "id": "ln-k3b-5",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the classroom chest",
    "titleFr": "Révision : le coffre de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3b5-q1",
        "type": "multiple-choice",
        "question": "Esengo: \"Defisa ngai krayo na yo.\" What does she want?",
        "questionFr": "Esengo : « Defisa ngai krayo na yo. » Que veut-elle ?",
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
        "id": "ln-k3b5-q2",
        "type": "type-answer",
        "question": "Type \"I have it\" in Lingala",
        "questionFr": "Écris « Je l'ai » en lingala",
        "correctAnswer": "Nazali na yango",
        "explain": "\"Nazali na yango\" = I have it.",
        "explainFr": "« Nazali na yango » = Je l'ai."
      },
      {
        "id": "ln-k3b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Lingala?",
        "questionFr": "Comment dit-on « Répète » en lingala ?",
        "correctAnswer": "Loba lisusu",
        "options": [
          "Nayebi te",
          "Nazali na motuna",
          "Loba lisusu",
          "Nasosoli te"
        ],
        "explain": "\"Loba lisusu\" = Say it again.",
        "explainFr": "« Loba lisusu » = Répète."
      },
      {
        "id": "ln-k3b5-q4",
        "type": "multiple-choice",
        "question": "What does \"Loba lisusu\" mean?",
        "questionFr": "Que veut dire « Loba lisusu » ?",
        "correctAnswer": "Say it again",
        "options": [
          "I do not understand",
          "Say it again",
          "I have a question",
          "Slowly"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Je ne comprends pas",
          "Répète",
          "J'ai une question",
          "Doucement"
        ],
        "explain": "\"Loba lisusu\" = Say it again.",
        "explainFr": "« Loba lisusu » = Répète."
      },
      {
        "id": "ln-k3b5-q5",
        "type": "multiple-choice",
        "question": "What does \"Malembe\" mean?",
        "questionFr": "Que veut dire « Malembe » ?",
        "correctAnswer": "Slowly",
        "options": [
          "I know",
          "I don't know",
          "I have a question",
          "Slowly"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Je sais",
          "Je ne sais pas",
          "J'ai une question",
          "Doucement"
        ],
        "explain": "\"Malembe\" = Slowly.",
        "explainFr": "« Malembe » = Doucement."
      },
      {
        "id": "ln-k3b5-q6",
        "type": "multiple-choice",
        "question": "What does \"Mokanda\" mean?",
        "questionFr": "Que veut dire « Mokanda » ?",
        "correctAnswer": "Letter, paper, document",
        "options": [
          "To read, to count",
          "Letter, paper, document",
          "Pencil",
          "Lesson"
        ],
        "correctAnswerFr": "Lettre, papier",
        "optionsFr": [
          "Lire, compter",
          "Lettre, papier",
          "Crayon",
          "Leçon"
        ],
        "explain": "\"Mokanda\" = Letter, paper, document.",
        "explainFr": "« Mokanda » = Lettre, papier."
      },
      {
        "id": "ln-k3b5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Lingala?",
        "questionFr": "Comment dit-on « Prête-moi » en lingala ?",
        "correctAnswer": "Defisa ngai",
        "options": [
          "Ntango ya kopema",
          "Nazali na yango te",
          "Defisa ngai",
          "Ozali na krayo?"
        ],
        "explain": "\"Defisa ngai\" = Lend me.",
        "explainFr": "« Defisa ngai » = Prête-moi."
      },
      {
        "id": "ln-k3b5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Lingala?",
        "questionFr": "Comment dit-on « Écoutez » en lingala ?",
        "correctAnswer": "Boyoka",
        "options": [
          "Bofanda",
          "Botelema",
          "Boyoka",
          "Bosali malamu"
        ],
        "explain": "\"Bo-\" = all of you: Boyoka = listen, everyone.",
        "explainFr": "« Bo- » = vous tous : Boyoka = écoutez."
      },
      {
        "id": "ln-k3b5-q9",
        "type": "multiple-choice",
        "question": "What does \"Bofanda\" mean?",
        "questionFr": "Que veut dire « Bofanda » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Stand up (all of you)",
          "Sit down (all of you)",
          "Well done (you)",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Levez-vous",
          "Asseyez-vous",
          "Bravo (toi)",
          "Taisez-vous"
        ],
        "explain": "\"Bofanda\" = Sit down (all of you).",
        "explainFr": "« Bofanda » = Asseyez-vous."
      },
      {
        "id": "ln-k3b5-q10",
        "type": "type-answer",
        "question": "Type \"To read, to count\" in Lingala",
        "questionFr": "Écris « Lire, compter » en lingala",
        "correctAnswer": "Kotanga",
        "explain": "\"Kotanga\" = To read, to count.",
        "explainFr": "« Kotanga » = Lire, compter."
      },
      {
        "id": "ln-k3b5-q11",
        "type": "multiple-choice",
        "question": "What does \"Nazali na yango te\" mean?",
        "questionFr": "Que veut dire « Nazali na yango te » ?",
        "correctAnswer": "I don't have it",
        "options": [
          "I have it",
          "Lend me",
          "Break time",
          "I don't have it"
        ],
        "correctAnswerFr": "Je ne l'ai pas",
        "optionsFr": [
          "Je l'ai",
          "Prête-moi",
          "La récréation",
          "Je ne l'ai pas"
        ],
        "explain": "\"Nazali na yango te\" = I don't have it.",
        "explainFr": "« Nazali na yango te » = Je ne l'ai pas."
      },
      {
        "id": "ln-k3b5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Lingala?",
        "questionFr": "Comment dit-on « Doucement » en lingala ?",
        "correctAnswer": "Malembe",
        "options": [
          "Nayebi",
          "Loba lisusu",
          "Nasosoli te",
          "Malembe"
        ],
        "explain": "\"Malembe\" = Slowly.",
        "explainFr": "« Malembe » = Doucement."
      },
      {
        "id": "ln-k3b5-q13",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Bokanga minoko!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Bokanga minoko ! » Que veut-il ?",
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
        "id": "ln-k3b5-q14",
        "type": "multiple-choice",
        "question": "What does \"Botelema\" mean?",
        "questionFr": "Que veut dire « Botelema » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Well done (you)",
          "Well done, all",
          "Stand up (all of you)",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Bravo (toi)",
          "Bravo à tous",
          "Levez-vous",
          "Écoutez"
        ],
        "explain": "\"Botelema\" = Stand up (all of you).",
        "explainFr": "« Botelema » = Levez-vous."
      },
      {
        "id": "ln-k3b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"To learn\" in Lingala?",
        "questionFr": "Comment dit-on « Apprendre » en lingala ?",
        "correctAnswer": "Koyekola",
        "options": [
          "Koyekola",
          "Kotanga",
          "Mokanda",
          "Kokoma"
        ],
        "explain": "\"Koyekola\" = To learn.",
        "explainFr": "« Koyekola » = Apprendre."
      },
      {
        "id": "ln-k3b5-q16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Boyoka! Lakisa tablo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Boyoka! Lakisa tablo. »",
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
          "line": "Boyoka! Lakisa tablo."
        }
      },
      {
        "id": "ln-k3b5-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ntango ya kopema! Zwa saki na yo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Ntango ya kopema! Zwa saki na yo. »",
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
          "line": "Ntango ya kopema! Zwa saki na yo."
        }
      },
      {
        "id": "ln-k3b5-q18",
        "type": "multiple-choice",
        "question": "What does \"Krayo\" mean?",
        "questionFr": "Que veut dire « Krayo » ?",
        "correctAnswer": "Pencil",
        "options": [
          "To read, to count",
          "Letter, paper, document",
          "Pencil",
          "Lesson"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Lire, compter",
          "Lettre, papier",
          "Crayon",
          "Leçon"
        ],
        "explain": "\"Krayo\" = Pencil.",
        "explainFr": "« Krayo » = Crayon."
      },
      {
        "id": "ln-k3b5-q19",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Fungola buku na yo, tanga.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Fungola buku na yo, tanga. »",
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
          "line": "Fungola buku na yo, tanga."
        }
      },
      {
        "id": "ln-k3b5-q20",
        "type": "multiple-choice",
        "question": "You put up your hand to ask something. What do you say?",
        "questionFr": "Tu lèves la main pour demander quelque chose. Que dis-tu ?",
        "correctAnswer": "Tata, nazali na motuna",
        "options": [
          "Tata, nazali na motuna",
          "Tata, kende malamu",
          "Tata, tikala malamu",
          "Tata, zwa"
        ]
      }
    ]
  },
  {
    "id": "ln-k3b-6",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A school day",
    "titleFr": "Une journée d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3b6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Boyoka! Botelema!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Boyoka! Botelema! »",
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
          "line": "Boyoka! Botelema!"
        }
      },
      {
        "id": "ln-k3b6-q2",
        "type": "type-answer",
        "question": "Type \"To learn\" in Lingala",
        "questionFr": "Écris « Apprendre » en lingala",
        "correctAnswer": "Koyekola",
        "explain": "\"Koyekola\" = To learn.",
        "explainFr": "« Koyekola » = Apprendre."
      },
      {
        "id": "ln-k3b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Nazali na yango\" mean?",
        "questionFr": "Que veut dire « Nazali na yango » ?",
        "correctAnswer": "I have it",
        "options": [
          "Do you have a pencil?",
          "Lend me",
          "I have it",
          "Table, desk"
        ],
        "correctAnswerFr": "Je l'ai",
        "optionsFr": [
          "As-tu un crayon ?",
          "Prête-moi",
          "Je l'ai",
          "Table, bureau"
        ],
        "explain": "\"Nazali na yango\" = I have it.",
        "explainFr": "« Nazali na yango » = Je l'ai."
      },
      {
        "id": "ln-k3b6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bofanda, bofungola babuku.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bofanda, bofungola babuku. »",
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
          "line": "Bofanda, bofungola babuku."
        }
      },
      {
        "id": "ln-k3b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Well done, all\" in Lingala?",
        "questionFr": "Comment dit-on « Bravo à tous » en lingala ?",
        "correctAnswer": "Bosali malamu",
        "options": [
          "Bokanga minoko",
          "Boyoka",
          "Bofanda",
          "Bosali malamu"
        ],
        "explain": "\"Bosali malamu\" = you (all) did well.",
        "explainFr": "« Bosali malamu » = vous avez bien fait."
      },
      {
        "id": "ln-k3b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Lesson\" in Lingala?",
        "questionFr": "Comment dit-on « Leçon » en lingala ?",
        "correctAnswer": "Liteya",
        "options": [
          "Kokoma",
          "Liteya",
          "Kotanga",
          "Krayo"
        ],
        "explain": "\"Liteya\" = Lesson.",
        "explainFr": "« Liteya » = Leçon."
      },
      {
        "id": "ln-k3b6-q7",
        "type": "multiple-choice",
        "question": "Esengo has no pencil. What does she ask you?",
        "questionFr": "Esengo n'a pas de crayon. Que te demande-t-elle ?",
        "correctAnswer": "Defisa ngai krayo",
        "options": [
          "Defisa ngai krayo",
          "Bokanga minoko",
          "Osali malamu",
          "Nayebi te"
        ]
      },
      {
        "id": "ln-k3b6-q8",
        "type": "type-answer",
        "question": "Type \"Do you have a pencil?\" in Lingala",
        "questionFr": "Écris « As-tu un crayon ? » en lingala",
        "correctAnswer": "Ozali na krayo",
        "explain": "\"Ozali na\" = you have (you are with).",
        "explainFr": "« Ozali na » = tu as (tu es avec)."
      },
      {
        "id": "ln-k3b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Lingala?",
        "questionFr": "Comment dit-on « J'ai une question » en lingala ?",
        "correctAnswer": "Nazali na motuna",
        "options": [
          "Malembe",
          "Nazali na motuna",
          "Nasosoli te",
          "Nayebi te"
        ],
        "explain": "\"Motuna\" = a question.",
        "explainFr": "« Motuna » = une question."
      },
      {
        "id": "ln-k3b6-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Koma kombo na yo na tablo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Koma kombo na yo na tablo. »",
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
          "line": "Koma kombo na yo na tablo.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "ln-k3b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Break time\" in Lingala?",
        "questionFr": "Comment dit-on « La récréation » en lingala ?",
        "correctAnswer": "Ntango ya kopema",
        "options": [
          "Mesa",
          "Defisa ngai",
          "Nazali na yango",
          "Ntango ya kopema"
        ],
        "explain": "\"Kopema\" = to rest, to breathe.",
        "explainFr": "« Kopema » = se reposer, respirer."
      },
      {
        "id": "ln-k3b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Lingala?",
        "questionFr": "Comment dit-on « Répète » en lingala ?",
        "correctAnswer": "Loba lisusu",
        "options": [
          "Nayebi te",
          "Nazali na motuna",
          "Loba lisusu",
          "Nasosoli te"
        ],
        "explain": "\"Loba lisusu\" = Say it again.",
        "explainFr": "« Loba lisusu » = Répète."
      },
      {
        "id": "ln-k3b6-q13",
        "type": "multiple-choice",
        "question": "The teacher: \"Osali malamu!\" You answer:",
        "questionFr": "L'enseignant : « Osali malamu ! » Tu réponds :",
        "correctAnswer": "Matondi",
        "options": [
          "Matondi",
          "Osali malamu",
          "Limbisa ngai",
          "Te"
        ]
      },
      {
        "id": "ln-k3b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Well done (you)\" in Lingala?",
        "questionFr": "Comment dit-on « Bravo (toi) » en lingala ?",
        "correctAnswer": "Osali malamu",
        "options": [
          "Botelema",
          "Boyoka",
          "Osali malamu",
          "Bokanga minoko"
        ],
        "explain": "\"Osali malamu\" = Well done (you).",
        "explainFr": "« Osali malamu » = Bravo (toi)."
      },
      {
        "id": "ln-k3b6-q15",
        "type": "type-answer",
        "question": "Type \"I have it\" in Lingala",
        "questionFr": "Écris « Je l'ai » en lingala",
        "correctAnswer": "Nazali na yango",
        "explain": "\"Nazali na yango\" = I have it.",
        "explainFr": "« Nazali na yango » = Je l'ai."
      },
      {
        "id": "ln-k3b6-q16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ntango ya kopema! Zwa saki na yo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Ntango ya kopema! Zwa saki na yo. »",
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
          "line": "Ntango ya kopema! Zwa saki na yo."
        }
      },
      {
        "id": "ln-k3b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Kotanga\" mean?",
        "questionFr": "Que veut dire « Kotanga » ?",
        "correctAnswer": "To read, to count",
        "options": [
          "To learn",
          "To write",
          "To read, to count",
          "Letter, paper, document"
        ],
        "correctAnswerFr": "Lire, compter",
        "optionsFr": [
          "Apprendre",
          "Écrire",
          "Lire, compter",
          "Lettre, papier"
        ],
        "explain": "\"Kotanga\" = To read, to count.",
        "explainFr": "« Kotanga » = Lire, compter."
      },
      {
        "id": "ln-k3b6-q18",
        "type": "multiple-choice",
        "question": "What does \"Kokoma\" mean?",
        "questionFr": "Que veut dire « Kokoma » ?",
        "correctAnswer": "To write",
        "options": [
          "Lesson",
          "Letter, paper, document",
          "To write",
          "To learn"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Leçon",
          "Lettre, papier",
          "Écrire",
          "Apprendre"
        ],
        "explain": "\"Kokoma\" = To write.",
        "explainFr": "« Kokoma » = Écrire."
      },
      {
        "id": "ln-k3b6-q19",
        "type": "multiple-choice",
        "question": "What does \"Krayo\" mean?",
        "questionFr": "Que veut dire « Krayo » ?",
        "correctAnswer": "Pencil",
        "options": [
          "To read, to count",
          "Letter, paper, document",
          "Pencil",
          "Lesson"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Lire, compter",
          "Lettre, papier",
          "Crayon",
          "Leçon"
        ],
        "explain": "\"Krayo\" = Pencil.",
        "explainFr": "« Krayo » = Crayon."
      },
      {
        "id": "ln-k3b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Bokanga minoko\" mean?",
        "questionFr": "Que veut dire « Bokanga minoko » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Well done, all",
          "Stand up (all of you)",
          "Be quiet (all of you)",
          "Well done (you)"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Bravo à tous",
          "Levez-vous",
          "Taisez-vous",
          "Bravo (toi)"
        ],
        "explain": "\"Bokanga minoko\" = close your mouths.",
        "explainFr": "« Bokanga minoko » = fermez vos bouches."
      }
    ]
  },
  {
    "id": "ln-k3b-7",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The classroom test",
    "titleFr": "L'épreuve de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3b7-q1",
        "type": "multiple-choice",
        "question": "The classroom test. The teacher asks a word you do not know. Best answer?",
        "questionFr": "L'épreuve de la classe. L'enseignant demande un mot que tu ne connais pas. Meilleure réponse ?",
        "correctAnswer": "Nayebi te, palado loba lisusu",
        "options": [
          "Nayebi te, palado loba lisusu",
          "Osali malamu",
          "Bokanga minoko",
          "Kende malamu"
        ],
        "talk": {
          "who": "elder",
          "line": "Nzete ezali nini?"
        }
      },
      {
        "id": "ln-k3b7-m1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Ntango ya kopema! Zwa saki na yo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Ntango ya kopema! Zwa saki na yo. »",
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
          "line": "Ntango ya kopema! Zwa saki na yo."
        }
      },
      {
        "id": "ln-k3b7-m2",
        "type": "multiple-choice",
        "question": "What does \"Ozali na krayo?\" mean?",
        "questionFr": "Que veut dire « Ozali na krayo? » ?",
        "correctAnswer": "Do you have a pencil?",
        "options": [
          "Do you have a pencil?",
          "Table, desk",
          "I don't have it",
          "Break time"
        ],
        "correctAnswerFr": "As-tu un crayon ?",
        "optionsFr": [
          "As-tu un crayon ?",
          "Table, bureau",
          "Je ne l'ai pas",
          "La récréation"
        ],
        "explain": "\"Ozali na\" = you have (you are with).",
        "explainFr": "« Ozali na » = tu as (tu es avec)."
      },
      {
        "id": "ln-k3b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Bosali malamu\" mean?",
        "questionFr": "Que veut dire « Bosali malamu » ?",
        "correctAnswer": "Well done, all",
        "options": [
          "Stand up (all of you)",
          "Well done (you)",
          "Sit down (all of you)",
          "Well done, all"
        ],
        "correctAnswerFr": "Bravo à tous",
        "optionsFr": [
          "Levez-vous",
          "Bravo (toi)",
          "Asseyez-vous",
          "Bravo à tous"
        ],
        "explain": "\"Bosali malamu\" = you (all) did well.",
        "explainFr": "« Bosali malamu » = vous avez bien fait."
      },
      {
        "id": "ln-k3b7-m4",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Lingala",
        "questionFr": "Écris « Écoutez » en lingala",
        "correctAnswer": "Boyoka",
        "explain": "\"Bo-\" = all of you: Boyoka = listen, everyone.",
        "explainFr": "« Bo- » = vous tous : Boyoka = écoutez."
      },
      {
        "id": "ln-k3b7-m5",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "Nasosoli te"
      },
      {
        "id": "ln-k3b7-m6",
        "type": "multiple-choice",
        "question": "What does \"Mokanda\" mean?",
        "questionFr": "Que veut dire « Mokanda » ?",
        "correctAnswer": "Letter, paper, document",
        "options": [
          "To read, to count",
          "Letter, paper, document",
          "Pencil",
          "Lesson"
        ],
        "correctAnswerFr": "Lettre, papier",
        "optionsFr": [
          "Lire, compter",
          "Lettre, papier",
          "Crayon",
          "Leçon"
        ],
        "explain": "\"Mokanda\" = Letter, paper, document.",
        "explainFr": "« Mokanda » = Lettre, papier."
      },
      {
        "id": "ln-k3b7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"I have it\" in Lingala?",
        "questionFr": "Comment dit-on « Je l'ai » en lingala ?",
        "correctAnswer": "Nazali na yango",
        "options": [
          "Defisa ngai",
          "Ntango ya kopema",
          "Nazali na yango",
          "Nazali na yango te"
        ],
        "explain": "\"Nazali na yango\" = I have it.",
        "explainFr": "« Nazali na yango » = Je l'ai."
      },
      {
        "id": "ln-k3b7-m8",
        "type": "type-answer",
        "question": "Type \"Do you have a pencil?\" in Lingala",
        "questionFr": "Écris « As-tu un crayon ? » en lingala",
        "correctAnswer": "Ozali na krayo",
        "explain": "\"Ozali na\" = you have (you are with).",
        "explainFr": "« Ozali na » = tu as (tu es avec)."
      },
      {
        "id": "ln-k3b7-m9",
        "type": "multiple-choice",
        "question": "You need something to write with. What do you ask for?",
        "questionFr": "Il te faut de quoi écrire. Que demandes-tu ?",
        "correctAnswer": "Krayo",
        "options": [
          "Krayo",
          "Balo",
          "Likemba",
          "Nkoni"
        ]
      },
      {
        "id": "ln-k3b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Krayo\" mean?",
        "questionFr": "Que veut dire « Krayo » ?",
        "correctAnswer": "Pencil",
        "options": [
          "To read, to count",
          "Letter, paper, document",
          "Pencil",
          "Lesson"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Lire, compter",
          "Lettre, papier",
          "Crayon",
          "Leçon"
        ],
        "explain": "\"Krayo\" = Pencil.",
        "explainFr": "« Krayo » = Crayon."
      },
      {
        "id": "ln-k3b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Lingala?",
        "questionFr": "Comment dit-on « Doucement » en lingala ?",
        "correctAnswer": "Malembe",
        "options": [
          "Nayebi",
          "Loba lisusu",
          "Nasosoli te",
          "Malembe"
        ],
        "explain": "\"Malembe\" = Slowly.",
        "explainFr": "« Malembe » = Doucement."
      },
      {
        "id": "ln-k3b7-m12",
        "type": "multiple-choice",
        "question": "What does \"Osali malamu\" mean?",
        "questionFr": "Que veut dire « Osali malamu » ?",
        "correctAnswer": "Well done (you)",
        "options": [
          "Stand up (all of you)",
          "Well done (you)",
          "Be quiet (all of you)",
          "Sit down (all of you)"
        ],
        "correctAnswerFr": "Bravo (toi)",
        "optionsFr": [
          "Levez-vous",
          "Bravo (toi)",
          "Taisez-vous",
          "Asseyez-vous"
        ],
        "explain": "\"Osali malamu\" = Well done (you).",
        "explainFr": "« Osali malamu » = Bravo (toi)."
      },
      {
        "id": "ln-k3b7-m13",
        "type": "multiple-choice",
        "question": "What does \"Koyekola\" mean?",
        "questionFr": "Que veut dire « Koyekola » ?",
        "correctAnswer": "To learn",
        "options": [
          "To write",
          "Pencil",
          "To learn",
          "To read, to count"
        ],
        "correctAnswerFr": "Apprendre",
        "optionsFr": [
          "Écrire",
          "Crayon",
          "Apprendre",
          "Lire, compter"
        ],
        "explain": "\"Koyekola\" = To learn.",
        "explainFr": "« Koyekola » = Apprendre."
      },
      {
        "id": "ln-k3b7-m14",
        "type": "type-answer",
        "question": "Type \"I don't know\" in Lingala",
        "questionFr": "Écris « Je ne sais pas » en lingala",
        "correctAnswer": "Nayebi te",
        "explain": "\"Nayebi\" = I know; \"te\" at the end makes it not.",
        "explainFr": "« Nayebi » = je sais ; « te » à la fin fait la négation."
      },
      {
        "id": "ln-k3b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"I have a question\" in Lingala?",
        "questionFr": "Comment dit-on « J'ai une question » en lingala ?",
        "correctAnswer": "Nazali na motuna",
        "options": [
          "Malembe",
          "Nazali na motuna",
          "Nasosoli te",
          "Nayebi te"
        ],
        "explain": "\"Motuna\" = a question.",
        "explainFr": "« Motuna » = une question."
      },
      {
        "id": "ln-k3b7-m16",
        "type": "multiple-choice",
        "question": "Esengo: \"Defisa ngai krayo na yo.\" What does she want?",
        "questionFr": "Esengo : « Defisa ngai krayo na yo. » Que veut-elle ?",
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
        "id": "ln-k3b7-m17",
        "type": "multiple-choice",
        "question": "What does \"Bofanda\" mean?",
        "questionFr": "Que veut dire « Bofanda » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Stand up (all of you)",
          "Sit down (all of you)",
          "Well done (you)",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Levez-vous",
          "Asseyez-vous",
          "Bravo (toi)",
          "Taisez-vous"
        ],
        "explain": "\"Bofanda\" = Sit down (all of you).",
        "explainFr": "« Bofanda » = Asseyez-vous."
      },
      {
        "id": "ln-k3b7-m18",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bofanda, bofungola babuku.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bofanda, bofungola babuku. »",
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
          "line": "Bofanda, bofungola babuku."
        }
      },
      {
        "id": "ln-k3b7-q20",
        "type": "multiple-choice",
        "question": "The teacher smiles: \"Oyekoli malamu!\" What does he say?",
        "questionFr": "L'enseignant sourit : « Oyekoli malamu ! » Que dit-il ?",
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
          "line": "Oyekoli malamu!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "ln-k3c-1",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Zomi na moko: numbers 8-15",
    "titleFr": "Zomi na moko : les nombres 8-15",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3c1-q1",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Lingala?",
        "questionFr": "Comment se forme « onze » en lingala ?",
        "correctAnswer": "Ten and one: zomi na moko",
        "options": [
          "Ten and one: zomi na moko",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix et un : zomi na moko",
        "optionsFr": [
          "Dix et un : zomi na moko",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "ln-k3c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Zomi na moko\" mean?",
        "questionFr": "Que veut dire « Zomi na moko » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Eleven",
          "Eight",
          "Fourteen",
          "Thirteen"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Onze",
          "Huit",
          "Quatorze",
          "Treize"
        ],
        "explain": "\"Zomi na moko\" = ten and one: eleven.",
        "explainFr": "« Zomi na moko » = dix et un : onze."
      },
      {
        "id": "ln-k3c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Zomi na mibale\" mean?",
        "questionFr": "Que veut dire « Zomi na mibale » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Twelve",
          "Eight",
          "Fifteen",
          "Eleven"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Douze",
          "Huit",
          "Quinze",
          "Onze"
        ],
        "explain": "\"Zomi na mibale\" = Twelve.",
        "explainFr": "« Zomi na mibale » = Douze."
      },
      {
        "id": "ln-k3c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Zomi na misato\" mean?",
        "questionFr": "Que veut dire « Zomi na misato » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Eight",
          "Fourteen",
          "Fifteen",
          "Thirteen"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Huit",
          "Quatorze",
          "Quinze",
          "Treize"
        ],
        "explain": "\"Zomi na misato\" = Thirteen.",
        "explainFr": "« Zomi na misato » = Treize."
      },
      {
        "id": "ln-k3c1-q5",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Pesa ngai makemba mwambe.\" Give the right number.",
        "questionFr": "Esengo demande : « Pesa ngai makemba mwambe. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Mwambe\" = eight.",
        "explainFr": "« Mwambe » = huit.",
        "act": {
          "scene": "food",
          "line": "Pesa ngai makemba mwambe.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ln-k3c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Zomi na minei\" mean?",
        "questionFr": "Que veut dire « Zomi na minei » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Fourteen",
          "Eleven",
          "Fifteen",
          "Twelve"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Quatorze",
          "Onze",
          "Quinze",
          "Douze"
        ],
        "explain": "\"Zomi na minei\" = Fourteen.",
        "explainFr": "« Zomi na minei » = Quatorze."
      },
      {
        "id": "ln-k3c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Zomi na mitano\" mean?",
        "questionFr": "Que veut dire « Zomi na mitano » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Thirteen",
          "Twelve",
          "Fifteen",
          "Eight"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Treize",
          "Douze",
          "Quinze",
          "Huit"
        ],
        "explain": "\"Zomi na mitano\" = Fifteen.",
        "explainFr": "« Zomi na mitano » = Quinze."
      },
      {
        "id": "ln-k3c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Mwambe\" mean?",
        "questionFr": "Que veut dire « Mwambe » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eight",
          "Thirteen",
          "Fourteen",
          "Eleven"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Huit",
          "Treize",
          "Quatorze",
          "Onze"
        ],
        "explain": "\"Mwambe\" = Eight.",
        "explainFr": "« Mwambe » = Huit."
      },
      {
        "id": "ln-k3c1-q9",
        "type": "multiple-choice",
        "question": "Koko Ndombe asks: \"Pilipili libwa, palado.\" Give the right number.",
        "questionFr": "Koko Ndombe demande : « Pilipili libwa, palado. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Libwa\" = nine.",
        "explainFr": "« Libwa » = neuf.",
        "act": {
          "scene": "food",
          "line": "Pilipili libwa, palado.",
          "npc": "elder",
          "count": "pepper"
        }
      },
      {
        "id": "ln-k3c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Lingala?",
        "questionFr": "Comment dit-on « Douze » en lingala ?",
        "correctAnswer": "Zomi na mibale",
        "options": [
          "Zomi na mitano",
          "Zomi na moko",
          "Zomi na mibale",
          "Zomi na misato"
        ],
        "explain": "\"Zomi na mibale\" = Twelve.",
        "explainFr": "« Zomi na mibale » = Douze."
      },
      {
        "id": "ln-k3c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Lingala?",
        "questionFr": "Comment dit-on « Quinze » en lingala ?",
        "correctAnswer": "Zomi na mitano",
        "options": [
          "Zomi na minei",
          "Zomi na misato",
          "Mwambe",
          "Zomi na mitano"
        ],
        "explain": "\"Zomi na mitano\" = Fifteen.",
        "explainFr": "« Zomi na mitano » = Quinze."
      },
      {
        "id": "ln-k3c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Lingala?",
        "questionFr": "Comment dit-on « Onze » en lingala ?",
        "correctAnswer": "Zomi na moko",
        "options": [
          "Zomi na moko",
          "Mwambe",
          "Zomi na mitano",
          "Zomi na mibale"
        ],
        "explain": "\"Zomi na moko\" = ten and one: eleven.",
        "explainFr": "« Zomi na moko » = dix et un : onze."
      },
      {
        "id": "ln-k3c1-q13",
        "type": "multiple-choice",
        "question": "What is \"zomi na mibale\"?",
        "questionFr": "Que vaut « zomi na mibale » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "ln-k3c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Lingala?",
        "questionFr": "Comment dit-on « Quatorze » en lingala ?",
        "correctAnswer": "Zomi na minei",
        "options": [
          "Zomi na mitano",
          "Zomi na mibale",
          "Zomi na minei",
          "Mwambe"
        ],
        "explain": "\"Zomi na minei\" = Fourteen.",
        "explainFr": "« Zomi na minei » = Quatorze."
      },
      {
        "id": "ln-k3c1-q15",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Lingala",
        "questionFr": "Écris « Onze » en lingala",
        "correctAnswer": "Zomi na moko",
        "explain": "\"Zomi na moko\" = ten and one: eleven.",
        "explainFr": "« Zomi na moko » = dix et un : onze."
      },
      {
        "id": "ln-k3c1-q16",
        "type": "type-answer",
        "question": "Type \"Twelve\" in Lingala",
        "questionFr": "Écris « Douze » en lingala",
        "correctAnswer": "Zomi na mibale",
        "explain": "\"Zomi na mibale\" = Twelve.",
        "explainFr": "« Zomi na mibale » = Douze."
      },
      {
        "id": "ln-k3c1-q17",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Memela ngai sani zomi.\" Give the right number.",
        "questionFr": "Esengo demande : « Memela ngai sani zomi. » Donne le bon nombre.",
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
          "line": "Memela ngai sani zomi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ln-k3c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Lingala?",
        "questionFr": "Comment dit-on « Huit » en lingala ?",
        "correctAnswer": "Mwambe",
        "options": [
          "Zomi na misato",
          "Mwambe",
          "Zomi na moko",
          "Zomi na minei"
        ],
        "explain": "\"Mwambe\" = Eight.",
        "explainFr": "« Mwambe » = Huit."
      },
      {
        "id": "ln-k3c1-q19",
        "type": "type-answer",
        "question": "Type \"Thirteen\" in Lingala",
        "questionFr": "Écris « Treize » en lingala",
        "correctAnswer": "Zomi na misato",
        "explain": "\"Zomi na misato\" = Thirteen.",
        "explainFr": "« Zomi na misato » = Treize."
      },
      {
        "id": "ln-k3c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Lingala?",
        "questionFr": "Comment dit-on « Treize » en lingala ?",
        "correctAnswer": "Zomi na misato",
        "options": [
          "Zomi na misato",
          "Zomi na minei",
          "Zomi na mitano",
          "Zomi na mibale"
        ],
        "explain": "\"Zomi na misato\" = Thirteen.",
        "explainFr": "« Zomi na misato » = Treize."
      }
    ]
  },
  {
    "id": "ln-k3c-2",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ntuku mibale: numbers to twenty",
    "titleFr": "Ntuku mibale : les nombres jusqu'à vingt",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3c2-q1",
        "type": "multiple-choice",
        "question": "What does \"Zomi na motoba\" mean?",
        "questionFr": "Que veut dire « Zomi na motoba » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Twenty",
          "Sixteen",
          "Seventeen",
          "Nineteen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Vingt",
          "Seize",
          "Dix-sept",
          "Dix-neuf"
        ],
        "explain": "\"Zomi na motoba\" = Sixteen.",
        "explainFr": "« Zomi na motoba » = Seize."
      },
      {
        "id": "ln-k3c2-q2",
        "type": "multiple-choice",
        "question": "Which number is \"ntuku mibale\"?",
        "questionFr": "Quel nombre est « ntuku mibale » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "ln-k3c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Zomi na nsambo\" mean?",
        "questionFr": "Que veut dire « Zomi na nsambo » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Eighteen",
          "Twenty",
          "Seventeen",
          "All, everything"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-huit",
          "Vingt",
          "Dix-sept",
          "Tout"
        ],
        "explain": "\"Zomi na nsambo\" = Seventeen.",
        "explainFr": "« Zomi na nsambo » = Dix-sept."
      },
      {
        "id": "ln-k3c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Zomi na mwambe\" mean?",
        "questionFr": "Que veut dire « Zomi na mwambe » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Sixteen",
          "Twenty",
          "Eighteen",
          "All, everything"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Seize",
          "Vingt",
          "Dix-huit",
          "Tout"
        ],
        "explain": "\"Zomi na mwambe\" = Eighteen.",
        "explainFr": "« Zomi na mwambe » = Dix-huit."
      },
      {
        "id": "ln-k3c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Zomi na libwa\" mean?",
        "questionFr": "Que veut dire « Zomi na libwa » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "Nineteen",
          "Eighteen",
          "Twenty",
          "Seventeen"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Dix-neuf",
          "Dix-huit",
          "Vingt",
          "Dix-sept"
        ],
        "explain": "\"Zomi na libwa\" = Nineteen.",
        "explainFr": "« Zomi na libwa » = Dix-neuf."
      },
      {
        "id": "ln-k3c2-q6",
        "type": "multiple-choice",
        "question": "Count on: zomi na mitano, zomi na motoba, ...?",
        "questionFr": "Continue : zomi na mitano, zomi na motoba, ... ?",
        "correctAnswer": "Zomi na nsambo",
        "options": [
          "Zomi na nsambo",
          "Zomi na minei",
          "Ntuku mibale",
          "Zomi na moko"
        ]
      },
      {
        "id": "ln-k3c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Ntuku mibale\" mean?",
        "questionFr": "Que veut dire « Ntuku mibale » ?",
        "correctAnswer": "Twenty",
        "options": [
          "Nineteen",
          "All, everything",
          "Twenty",
          "Sixteen"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Dix-neuf",
          "Tout",
          "Vingt",
          "Seize"
        ],
        "explain": "\"Ntuku mibale\" = two tens: twenty.",
        "explainFr": "« Ntuku mibale » = deux dizaines : vingt."
      },
      {
        "id": "ln-k3c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Nyonso\" mean?",
        "questionFr": "Que veut dire « Nyonso » ?",
        "correctAnswer": "All, everything",
        "options": [
          "All, everything",
          "Seventeen",
          "Nineteen",
          "Sixteen"
        ],
        "correctAnswerFr": "Tout",
        "optionsFr": [
          "Tout",
          "Dix-sept",
          "Dix-neuf",
          "Seize"
        ],
        "explain": "\"Nyonso\" = All, everything.",
        "explainFr": "« Nyonso » = Tout."
      },
      {
        "id": "ln-k3c2-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Lingala?",
        "questionFr": "Comment dit-on « Dix-sept » en lingala ?",
        "correctAnswer": "Zomi na nsambo",
        "options": [
          "Zomi na mwambe",
          "Nyonso",
          "Zomi na nsambo",
          "Zomi na motoba"
        ],
        "explain": "\"Zomi na nsambo\" = Seventeen.",
        "explainFr": "« Zomi na nsambo » = Dix-sept."
      },
      {
        "id": "ln-k3c2-q10",
        "type": "multiple-choice",
        "question": "Esengo has 19 oranges. How does she say 19?",
        "questionFr": "Esengo a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "Zomi na libwa",
        "options": [
          "Zomi na libwa",
          "Zomi na mwambe",
          "Libwa",
          "Ntuku mibale"
        ]
      },
      {
        "id": "ln-k3c2-q11",
        "type": "type-answer",
        "question": "Type \"Eighteen\" in Lingala",
        "questionFr": "Écris « Dix-huit » en lingala",
        "correctAnswer": "Zomi na mwambe",
        "explain": "\"Zomi na mwambe\" = Eighteen.",
        "explainFr": "« Zomi na mwambe » = Dix-huit."
      },
      {
        "id": "ln-k3c2-q12",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Lingala",
        "questionFr": "Écris « Seize » en lingala",
        "correctAnswer": "Zomi na motoba",
        "explain": "\"Zomi na motoba\" = Sixteen.",
        "explainFr": "« Zomi na motoba » = Seize."
      },
      {
        "id": "ln-k3c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Lingala?",
        "questionFr": "Comment dit-on « Vingt » en lingala ?",
        "correctAnswer": "Ntuku mibale",
        "options": [
          "Zomi na motoba",
          "Zomi na nsambo",
          "Ntuku mibale",
          "Zomi na mwambe"
        ],
        "explain": "\"Ntuku mibale\" = two tens: twenty.",
        "explainFr": "« Ntuku mibale » = deux dizaines : vingt."
      },
      {
        "id": "ln-k3c2-q14",
        "type": "type-answer",
        "question": "Type \"twenty\" in Lingala.",
        "questionFr": "Écris « vingt » en lingala.",
        "correctAnswer": "Ntuku mibale"
      },
      {
        "id": "ln-k3c2-q15",
        "type": "type-answer",
        "question": "Type \"Seventeen\" in Lingala",
        "questionFr": "Écris « Dix-sept » en lingala",
        "correctAnswer": "Zomi na nsambo",
        "explain": "\"Zomi na nsambo\" = Seventeen.",
        "explainFr": "« Zomi na nsambo » = Dix-sept."
      },
      {
        "id": "ln-k3c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Lingala?",
        "questionFr": "Comment dit-on « Dix-huit » en lingala ?",
        "correctAnswer": "Zomi na mwambe",
        "options": [
          "Zomi na libwa",
          "Ntuku mibale",
          "Nyonso",
          "Zomi na mwambe"
        ],
        "explain": "\"Zomi na mwambe\" = Eighteen.",
        "explainFr": "« Zomi na mwambe » = Dix-huit."
      },
      {
        "id": "ln-k3c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Lingala?",
        "questionFr": "Comment dit-on « Seize » en lingala ?",
        "correctAnswer": "Zomi na motoba",
        "options": [
          "Zomi na libwa",
          "Zomi na mwambe",
          "Nyonso",
          "Zomi na motoba"
        ],
        "explain": "\"Zomi na motoba\" = Sixteen.",
        "explainFr": "« Zomi na motoba » = Seize."
      },
      {
        "id": "ln-k3c2-q18",
        "type": "multiple-choice",
        "question": "\"Biso nyonso tozali ntuku mibale.\" How many are you?",
        "questionFr": "« Biso nyonso tozali ntuku mibale. » Combien êtes-vous ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "10",
          "2"
        ],
        "explain": "\"Biso nyonso\" = all of us.",
        "explainFr": "« Biso nyonso » = nous tous."
      },
      {
        "id": "ln-k3c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Lingala?",
        "questionFr": "Comment dit-on « Dix-neuf » en lingala ?",
        "correctAnswer": "Zomi na libwa",
        "options": [
          "Zomi na libwa",
          "Zomi na motoba",
          "Zomi na mwambe",
          "Zomi na nsambo"
        ],
        "explain": "\"Zomi na libwa\" = Nineteen.",
        "explainFr": "« Zomi na libwa » = Dix-neuf."
      },
      {
        "id": "ln-k3c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"All, everything\" in Lingala?",
        "questionFr": "Comment dit-on « Tout » en lingala ?",
        "correctAnswer": "Nyonso",
        "options": [
          "Nyonso",
          "Zomi na nsambo",
          "Zomi na libwa",
          "Zomi na motoba"
        ],
        "explain": "\"Nyonso\" = All, everything.",
        "explainFr": "« Nyonso » = Tout."
      }
    ]
  },
  {
    "id": "ln-k3c-3",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ozali na mibu boni? How old are you?",
    "titleFr": "Ozali na mibu boni ? Quel âge as-tu ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3c3-q1",
        "type": "multiple-choice",
        "question": "Kiese: \"Ozali na mibu boni?\" What does he ask?",
        "questionFr": "Kiese : « Ozali na mibu boni ? » Que demande-t-il ?",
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
          "line": "Ozali na mibu boni?",
          "reply": "Nazali na mibu zomi na mibale!"
        }
      },
      {
        "id": "ln-k3c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ozali na mibu boni?\" mean?",
        "questionFr": "Que veut dire « Ozali na mibu boni? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "How old are you?",
          "Older brother or sister",
          "I am ... years old",
          "Year"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Grand frère, grande sœur",
          "J'ai ... ans",
          "Année"
        ],
        "explain": "\"Ozali na mibu boni?\" = you are with how many years?",
        "explainFr": "« Ozali na mibu boni ? » = tu as combien d'années ?"
      },
      {
        "id": "ln-k3c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Nazali na mibu\" mean?",
        "questionFr": "Que veut dire « Nazali na mibu » ?",
        "correctAnswer": "I am ... years old",
        "options": [
          "I am ... years old",
          "How old are you?",
          "Older brother or sister",
          "Younger brother or sister"
        ],
        "correctAnswerFr": "J'ai ... ans",
        "optionsFr": [
          "J'ai ... ans",
          "Quel âge as-tu ?",
          "Grand frère, grande sœur",
          "Petit frère, petite sœur"
        ],
        "explain": "\"Nazali na mibu zomi\" = I am ten.",
        "explainFr": "« Nazali na mibu zomi » = j'ai dix ans."
      },
      {
        "id": "ln-k3c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Mibu\" mean?",
        "questionFr": "Que veut dire « Mibu » ?",
        "correctAnswer": "Years",
        "options": [
          "Years",
          "Older brother or sister",
          "I am ... years old",
          "How old are you?"
        ],
        "correctAnswerFr": "Ans",
        "optionsFr": [
          "Ans",
          "Grand frère, grande sœur",
          "J'ai ... ans",
          "Quel âge as-tu ?"
        ],
        "explain": "\"Mibu\" = Years.",
        "explainFr": "« Mibu » = Ans."
      },
      {
        "id": "ln-k3c3-q5",
        "type": "multiple-choice",
        "question": "Kiese: \"Nazali na mibu zomi na mibale.\" How old is he?",
        "questionFr": "Kiese : « Nazali na mibu zomi na mibale. » Quel âge a-t-il ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "ln-k3c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Mobu\" mean?",
        "questionFr": "Que veut dire « Mobu » ?",
        "correctAnswer": "Year",
        "options": [
          "How old are you?",
          "Older brother or sister",
          "Years",
          "Year"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Grand frère, grande sœur",
          "Ans",
          "Année"
        ],
        "explain": "\"Mobu\" = Year.",
        "explainFr": "« Mobu » = Année."
      },
      {
        "id": "ln-k3c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Yaya\" mean?",
        "questionFr": "Que veut dire « Yaya » ?",
        "correctAnswer": "Older brother or sister",
        "options": [
          "Younger brother or sister",
          "I am ... years old",
          "Older brother or sister",
          "Year"
        ],
        "correctAnswerFr": "Grand frère, grande sœur",
        "optionsFr": [
          "Petit frère, petite sœur",
          "J'ai ... ans",
          "Grand frère, grande sœur",
          "Année"
        ],
        "explain": "\"Yaya\" = Older brother or sister.",
        "explainFr": "« Yaya » = Grand frère, grande sœur."
      },
      {
        "id": "ln-k3c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Leki\" mean?",
        "questionFr": "Que veut dire « Leki » ?",
        "correctAnswer": "Younger brother or sister",
        "options": [
          "Older brother or sister",
          "I am ... years old",
          "How old are you?",
          "Younger brother or sister"
        ],
        "correctAnswerFr": "Petit frère, petite sœur",
        "optionsFr": [
          "Grand frère, grande sœur",
          "J'ai ... ans",
          "Quel âge as-tu ?",
          "Petit frère, petite sœur"
        ],
        "explain": "\"Leki\" = Younger brother or sister.",
        "explainFr": "« Leki » = Petit frère, petite sœur."
      },
      {
        "id": "ln-k3c3-q9",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "Nazali na mibu zomi"
      },
      {
        "id": "ln-k3c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Younger brother or sister\" in Lingala?",
        "questionFr": "Comment dit-on « Petit frère, petite sœur » en lingala ?",
        "correctAnswer": "Leki",
        "options": [
          "Yaya",
          "Leki",
          "Ozali na mibu boni?",
          "Nazali na mibu"
        ],
        "explain": "\"Leki\" = Younger brother or sister.",
        "explainFr": "« Leki » = Petit frère, petite sœur."
      },
      {
        "id": "ln-k3c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Years\" in Lingala?",
        "questionFr": "Comment dit-on « Ans » en lingala ?",
        "correctAnswer": "Mibu",
        "options": [
          "Mibu",
          "Yaya",
          "Mobu",
          "Nazali na mibu"
        ],
        "explain": "\"Mibu\" = Years.",
        "explainFr": "« Mibu » = Ans."
      },
      {
        "id": "ln-k3c3-q12",
        "type": "type-answer",
        "question": "Type \"Year\" in Lingala",
        "questionFr": "Écris « Année » en lingala",
        "correctAnswer": "Mobu",
        "explain": "\"Mobu\" = Year.",
        "explainFr": "« Mobu » = Année."
      },
      {
        "id": "ln-k3c3-q13",
        "type": "multiple-choice",
        "question": "Esengo is 14, Kiese 12. Who is the \"yaya\"?",
        "questionFr": "Esengo a 14 ans, Kiese 12. Qui est le « yaya » ?",
        "correctAnswer": "Esengo",
        "options": [
          "Esengo",
          "Kiese",
          "Both",
          "Nobody"
        ],
        "correctAnswerFr": "Esengo",
        "optionsFr": [
          "Esengo",
          "Kiese",
          "Les deux",
          "Personne"
        ],
        "explain": "\"Yaya\" = the older one: Esengo. Kiese is her \"leki\".",
        "explainFr": "« Yaya » = l'aînée : Esengo. Kiese est son « leki »."
      },
      {
        "id": "ln-k3c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Lingala?",
        "questionFr": "Comment dit-on « Année » en lingala ?",
        "correctAnswer": "Mobu",
        "options": [
          "Mobu",
          "Yaya",
          "Mibu",
          "Ozali na mibu boni?"
        ],
        "explain": "\"Mobu\" = Year.",
        "explainFr": "« Mobu » = Année."
      },
      {
        "id": "ln-k3c3-q15",
        "type": "type-answer",
        "question": "Type \"I am ... years old\" in Lingala",
        "questionFr": "Écris « J'ai ... ans » en lingala",
        "correctAnswer": "Nazali na mibu",
        "explain": "\"Nazali na mibu zomi\" = I am ten.",
        "explainFr": "« Nazali na mibu zomi » = j'ai dix ans."
      },
      {
        "id": "ln-k3c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Older brother or sister\" in Lingala?",
        "questionFr": "Comment dit-on « Grand frère, grande sœur » en lingala ?",
        "correctAnswer": "Yaya",
        "options": [
          "Yaya",
          "Mibu",
          "Leki",
          "Mobu"
        ],
        "explain": "\"Yaya\" = Older brother or sister.",
        "explainFr": "« Yaya » = Grand frère, grande sœur."
      },
      {
        "id": "ln-k3c3-q17",
        "type": "multiple-choice",
        "question": "Koko: \"Nazali na mibu ntuku nsambo.\" Is he young?",
        "questionFr": "Koko : « Nazali na mibu ntuku nsambo. » Est-il jeune ?",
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
        "explain": "\"Ntuku nsambo\" = seven tens: seventy.",
        "explainFr": "« Ntuku nsambo » = sept dizaines : soixante-dix."
      },
      {
        "id": "ln-k3c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Lingala?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en lingala ?",
        "correctAnswer": "Ozali na mibu boni?",
        "options": [
          "Leki",
          "Mobu",
          "Ozali na mibu boni?",
          "Nazali na mibu"
        ],
        "explain": "\"Ozali na mibu boni?\" = you are with how many years?",
        "explainFr": "« Ozali na mibu boni ? » = tu as combien d'années ?"
      },
      {
        "id": "ln-k3c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I am ... years old\" in Lingala?",
        "questionFr": "Comment dit-on « J'ai ... ans » en lingala ?",
        "correctAnswer": "Nazali na mibu",
        "options": [
          "Nazali na mibu",
          "Ozali na mibu boni?",
          "Leki",
          "Yaya"
        ],
        "explain": "\"Nazali na mibu zomi\" = I am ten.",
        "explainFr": "« Nazali na mibu zomi » = j'ai dix ans."
      },
      {
        "id": "ln-k3c3-q20",
        "type": "type-answer",
        "question": "Type \"Years\" in Lingala",
        "questionFr": "Écris « Ans » en lingala",
        "correctAnswer": "Mibu",
        "explain": "\"Mibu\" = Years.",
        "explainFr": "« Mibu » = Ans."
      }
    ]
  },
  {
    "id": "ln-k3c-4",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Mbotama malamu! Birthdays",
    "titleFr": "Mbotama malamu ! Les anniversaires",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3c4-q1",
        "type": "multiple-choice",
        "question": "Esengo: \"Lelo ezali mokolo ya mbotama na ngai!\" What do you say?",
        "questionFr": "Esengo : « Lelo ezali mokolo ya mbotama na ngai ! » Que dis-tu ?",
        "correctAnswer": "Mbotama malamu!",
        "options": [
          "Mbotama malamu!",
          "Kende malamu!",
          "Limbisa ngai!",
          "Bokanga minoko!"
        ],
        "talk": {
          "who": "ada",
          "line": "Lelo ezali mokolo ya mbotama na ngai!",
          "wave": true,
          "reply": "Matondi!"
        }
      },
      {
        "id": "ln-k3c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Mokolo ya mbotama\" mean?",
        "questionFr": "Que veut dire « Mokolo ya mbotama » ?",
        "correctAnswer": "Birthday",
        "options": [
          "Birthday",
          "Joy",
          "Today is my birthday",
          "God bless you"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Anniversaire",
          "Joie",
          "Aujourd'hui c'est mon anniversaire",
          "Que Dieu te bénisse"
        ],
        "explain": "\"Mokolo\" = day, \"mbotama\" = birth.",
        "explainFr": "« Mokolo » = jour, « mbotama » = naissance."
      },
      {
        "id": "ln-k3c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Mbotama malamu\" mean?",
        "questionFr": "Que veut dire « Mbotama malamu » ?",
        "correctAnswer": "Happy birthday",
        "options": [
          "Birthday",
          "Happy birthday",
          "Today is my birthday",
          "Gift"
        ],
        "correctAnswerFr": "Joyeux anniversaire",
        "optionsFr": [
          "Anniversaire",
          "Joyeux anniversaire",
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau"
        ],
        "explain": "\"Mbotama malamu\" = Happy birthday.",
        "explainFr": "« Mbotama malamu » = Joyeux anniversaire."
      },
      {
        "id": "ln-k3c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Nzambe apambola yo\" mean?",
        "questionFr": "Que veut dire « Nzambe apambola yo » ?",
        "correctAnswer": "God bless you",
        "options": [
          "Birthday",
          "Joy",
          "God bless you",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Que Dieu te bénisse",
        "optionsFr": [
          "Anniversaire",
          "Joie",
          "Que Dieu te bénisse",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Nzambe apambola yo\" = may God bless you: said at birthdays and feasts.",
        "explainFr": "« Nzambe apambola yo » = que Dieu te bénisse : aux anniversaires et aux fêtes."
      },
      {
        "id": "ln-k3c4-q5",
        "type": "multiple-choice",
        "question": "You give Esengo a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Esengo. Comment ça se dit ?",
        "correctAnswer": "Likabo",
        "options": [
          "Likabo",
          "Esengo",
          "Mbotama",
          "Mobu"
        ]
      },
      {
        "id": "ln-k3c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Likabo\" mean?",
        "questionFr": "Que veut dire « Likabo » ?",
        "correctAnswer": "Gift",
        "options": [
          "Happy birthday",
          "Gift",
          "Birthday",
          "God bless you"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Joyeux anniversaire",
          "Cadeau",
          "Anniversaire",
          "Que Dieu te bénisse"
        ],
        "explain": "\"Likabo\" = Gift.",
        "explainFr": "« Likabo » = Cadeau."
      },
      {
        "id": "ln-k3c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Esengo\" mean?",
        "questionFr": "Que veut dire « Esengo » ?",
        "correctAnswer": "Joy",
        "options": [
          "God bless you",
          "Birthday",
          "Today is my birthday",
          "Joy"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Que Dieu te bénisse",
          "Anniversaire",
          "Aujourd'hui c'est mon anniversaire",
          "Joie"
        ],
        "explain": "\"Esengo\" = joy: it is also a name, like our Esengo.",
        "explainFr": "« Esengo » = joie : c'est aussi un prénom, comme notre Esengo."
      },
      {
        "id": "ln-k3c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Lelo ezali mokolo ya mbotama na ngai\" mean?",
        "questionFr": "Que veut dire « Lelo ezali mokolo ya mbotama na ngai » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "Today is my birthday",
          "Gift",
          "Happy birthday",
          "Birthday"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau",
          "Joyeux anniversaire",
          "Anniversaire"
        ],
        "explain": "\"Lelo ezali mokolo ya mbotama na ngai\" = Today is my birthday.",
        "explainFr": "« Lelo ezali mokolo ya mbotama na ngai » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "ln-k3c4-q9",
        "type": "multiple-choice",
        "question": "Esengo is 13 today. How does she say it?",
        "questionFr": "Esengo a 13 ans aujourd'hui. Comment le dit-elle ?",
        "correctAnswer": "Nazali na mibu zomi na misato",
        "options": [
          "Nazali na mibu zomi na misato",
          "Nazali na mibu misato",
          "Nazali na mibu ntuku misato",
          "Nazali na mibu zomi"
        ]
      },
      {
        "id": "ln-k3c4-q10",
        "type": "type-answer",
        "question": "Type \"God bless you\" in Lingala",
        "questionFr": "Écris « Que Dieu te bénisse » en lingala",
        "correctAnswer": "Nzambe apambola yo",
        "explain": "\"Nzambe apambola yo\" = may God bless you: said at birthdays and feasts.",
        "explainFr": "« Nzambe apambola yo » = que Dieu te bénisse : aux anniversaires et aux fêtes."
      },
      {
        "id": "ln-k3c4-q11",
        "type": "type-answer",
        "question": "Type \"Birthday\" in Lingala",
        "questionFr": "Écris « Anniversaire » en lingala",
        "correctAnswer": "Mokolo ya mbotama",
        "explain": "\"Mokolo\" = day, \"mbotama\" = birth.",
        "explainFr": "« Mokolo » = jour, « mbotama » = naissance."
      },
      {
        "id": "ln-k3c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Lingala?",
        "questionFr": "Comment dit-on « Cadeau » en lingala ?",
        "correctAnswer": "Likabo",
        "options": [
          "Likabo",
          "Mbotama malamu",
          "Mokolo ya mbotama",
          "Esengo"
        ],
        "explain": "\"Likabo\" = Gift.",
        "explainFr": "« Likabo » = Cadeau."
      },
      {
        "id": "ln-k3c4-q13",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Memela bilei, ezali mokolo ya mbotama ya Esengo!\"",
        "questionFr": "Fais ce que demande Esengo : « Memela bilei, ezali mokolo ya mbotama ya Esengo! »",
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
          "line": "Memela bilei, ezali mokolo ya mbotama ya Esengo!",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Joy\" in Lingala?",
        "questionFr": "Comment dit-on « Joie » en lingala ?",
        "correctAnswer": "Esengo",
        "options": [
          "Esengo",
          "Mokolo ya mbotama",
          "Lelo ezali mokolo ya mbotama na ngai",
          "Nzambe apambola yo"
        ],
        "explain": "\"Esengo\" = joy: it is also a name, like our Esengo.",
        "explainFr": "« Esengo » = joie : c'est aussi un prénom, comme notre Esengo."
      },
      {
        "id": "ln-k3c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Happy birthday\" in Lingala?",
        "questionFr": "Comment dit-on « Joyeux anniversaire » en lingala ?",
        "correctAnswer": "Mbotama malamu",
        "options": [
          "Likabo",
          "Lelo ezali mokolo ya mbotama na ngai",
          "Mbotama malamu",
          "Nzambe apambola yo"
        ],
        "explain": "\"Mbotama malamu\" = Happy birthday.",
        "explainFr": "« Mbotama malamu » = Joyeux anniversaire."
      },
      {
        "id": "ln-k3c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday\" in Lingala?",
        "questionFr": "Comment dit-on « Anniversaire » en lingala ?",
        "correctAnswer": "Mokolo ya mbotama",
        "options": [
          "Likabo",
          "Esengo",
          "Mokolo ya mbotama",
          "Lelo ezali mokolo ya mbotama na ngai"
        ],
        "explain": "\"Mokolo\" = day, \"mbotama\" = birth.",
        "explainFr": "« Mokolo » = jour, « mbotama » = naissance."
      },
      {
        "id": "ln-k3c4-q17",
        "type": "type-answer",
        "question": "Wish Esengo a happy birthday.",
        "questionFr": "Souhaite un joyeux anniversaire à Esengo.",
        "correctAnswer": "Mbotama malamu"
      },
      {
        "id": "ln-k3c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Lingala?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en lingala ?",
        "correctAnswer": "Lelo ezali mokolo ya mbotama na ngai",
        "options": [
          "Likabo",
          "Mbotama malamu",
          "Nzambe apambola yo",
          "Lelo ezali mokolo ya mbotama na ngai"
        ],
        "explain": "\"Lelo ezali mokolo ya mbotama na ngai\" = Today is my birthday.",
        "explainFr": "« Lelo ezali mokolo ya mbotama na ngai » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "ln-k3c4-q19",
        "type": "type-answer",
        "question": "Type \"Happy birthday\" in Lingala",
        "questionFr": "Écris « Joyeux anniversaire » en lingala",
        "correctAnswer": "Mbotama malamu",
        "explain": "\"Mbotama malamu\" = Happy birthday.",
        "explainFr": "« Mbotama malamu » = Joyeux anniversaire."
      },
      {
        "id": "ln-k3c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"God bless you\" in Lingala?",
        "questionFr": "Comment dit-on « Que Dieu te bénisse » en lingala ?",
        "correctAnswer": "Nzambe apambola yo",
        "options": [
          "Lelo ezali mokolo ya mbotama na ngai",
          "Likabo",
          "Mokolo ya mbotama",
          "Nzambe apambola yo"
        ],
        "explain": "\"Nzambe apambola yo\" = may God bless you: said at birthdays and feasts.",
        "explainFr": "« Nzambe apambola yo » = que Dieu te bénisse : aux anniversaires et aux fêtes."
      }
    ]
  },
  {
    "id": "ln-k3c-5",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the numbers chest",
    "titleFr": "Révision : le coffre des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Lingala?",
        "questionFr": "Comment dit-on « Huit » en lingala ?",
        "correctAnswer": "Mwambe",
        "options": [
          "Zomi na misato",
          "Mwambe",
          "Zomi na moko",
          "Zomi na minei"
        ],
        "explain": "\"Mwambe\" = Eight.",
        "explainFr": "« Mwambe » = Huit."
      },
      {
        "id": "ln-k3c5-q2",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Lingala?",
        "questionFr": "Comment se forme « onze » en lingala ?",
        "correctAnswer": "Ten and one: zomi na moko",
        "options": [
          "Ten and one: zomi na moko",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix et un : zomi na moko",
        "optionsFr": [
          "Dix et un : zomi na moko",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "ln-k3c5-q3",
        "type": "multiple-choice",
        "question": "Do what Esengo asks: \"Memela bilei, ezali mokolo ya mbotama ya Esengo!\"",
        "questionFr": "Fais ce que demande Esengo : « Memela bilei, ezali mokolo ya mbotama ya Esengo! »",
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
          "line": "Memela bilei, ezali mokolo ya mbotama ya Esengo!",
          "npc": "woman"
        }
      },
      {
        "id": "ln-k3c5-q4",
        "type": "type-answer",
        "question": "Type \"Eighteen\" in Lingala",
        "questionFr": "Écris « Dix-huit » en lingala",
        "correctAnswer": "Zomi na mwambe",
        "explain": "\"Zomi na mwambe\" = Eighteen.",
        "explainFr": "« Zomi na mwambe » = Dix-huit."
      },
      {
        "id": "ln-k3c5-q5",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Lingala",
        "questionFr": "Écris « Seize » en lingala",
        "correctAnswer": "Zomi na motoba",
        "explain": "\"Zomi na motoba\" = Sixteen.",
        "explainFr": "« Zomi na motoba » = Seize."
      },
      {
        "id": "ln-k3c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Nazali na mibu\" mean?",
        "questionFr": "Que veut dire « Nazali na mibu » ?",
        "correctAnswer": "I am ... years old",
        "options": [
          "I am ... years old",
          "How old are you?",
          "Older brother or sister",
          "Younger brother or sister"
        ],
        "correctAnswerFr": "J'ai ... ans",
        "optionsFr": [
          "J'ai ... ans",
          "Quel âge as-tu ?",
          "Grand frère, grande sœur",
          "Petit frère, petite sœur"
        ],
        "explain": "\"Nazali na mibu zomi\" = I am ten.",
        "explainFr": "« Nazali na mibu zomi » = j'ai dix ans."
      },
      {
        "id": "ln-k3c5-q7",
        "type": "multiple-choice",
        "question": "Esengo has 19 oranges. How does she say 19?",
        "questionFr": "Esengo a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "Zomi na libwa",
        "options": [
          "Zomi na libwa",
          "Zomi na mwambe",
          "Libwa",
          "Ntuku mibale"
        ]
      },
      {
        "id": "ln-k3c5-q8",
        "type": "multiple-choice",
        "question": "What does \"Nzambe apambola yo\" mean?",
        "questionFr": "Que veut dire « Nzambe apambola yo » ?",
        "correctAnswer": "God bless you",
        "options": [
          "Birthday",
          "Joy",
          "God bless you",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Que Dieu te bénisse",
        "optionsFr": [
          "Anniversaire",
          "Joie",
          "Que Dieu te bénisse",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Nzambe apambola yo\" = may God bless you: said at birthdays and feasts.",
        "explainFr": "« Nzambe apambola yo » = que Dieu te bénisse : aux anniversaires et aux fêtes."
      },
      {
        "id": "ln-k3c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Happy birthday\" in Lingala?",
        "questionFr": "Comment dit-on « Joyeux anniversaire » en lingala ?",
        "correctAnswer": "Mbotama malamu",
        "options": [
          "Likabo",
          "Lelo ezali mokolo ya mbotama na ngai",
          "Mbotama malamu",
          "Nzambe apambola yo"
        ],
        "explain": "\"Mbotama malamu\" = Happy birthday.",
        "explainFr": "« Mbotama malamu » = Joyeux anniversaire."
      },
      {
        "id": "ln-k3c5-q10",
        "type": "multiple-choice",
        "question": "You give Esengo a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Esengo. Comment ça se dit ?",
        "correctAnswer": "Likabo",
        "options": [
          "Likabo",
          "Esengo",
          "Mbotama",
          "Mobu"
        ]
      },
      {
        "id": "ln-k3c5-q11",
        "type": "multiple-choice",
        "question": "What does \"Lelo ezali mokolo ya mbotama na ngai\" mean?",
        "questionFr": "Que veut dire « Lelo ezali mokolo ya mbotama na ngai » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "Today is my birthday",
          "Gift",
          "Happy birthday",
          "Birthday"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau",
          "Joyeux anniversaire",
          "Anniversaire"
        ],
        "explain": "\"Lelo ezali mokolo ya mbotama na ngai\" = Today is my birthday.",
        "explainFr": "« Lelo ezali mokolo ya mbotama na ngai » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "ln-k3c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Lingala?",
        "questionFr": "Comment dit-on « Seize » en lingala ?",
        "correctAnswer": "Zomi na motoba",
        "options": [
          "Zomi na libwa",
          "Zomi na mwambe",
          "Nyonso",
          "Zomi na motoba"
        ],
        "explain": "\"Zomi na motoba\" = Sixteen.",
        "explainFr": "« Zomi na motoba » = Seize."
      },
      {
        "id": "ln-k3c5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Lingala?",
        "questionFr": "Comment dit-on « Année » en lingala ?",
        "correctAnswer": "Mobu",
        "options": [
          "Mobu",
          "Yaya",
          "Mibu",
          "Ozali na mibu boni?"
        ],
        "explain": "\"Mobu\" = Year.",
        "explainFr": "« Mobu » = Année."
      },
      {
        "id": "ln-k3c5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Lingala?",
        "questionFr": "Comment dit-on « Onze » en lingala ?",
        "correctAnswer": "Zomi na moko",
        "options": [
          "Zomi na moko",
          "Mwambe",
          "Zomi na mitano",
          "Zomi na mibale"
        ],
        "explain": "\"Zomi na moko\" = ten and one: eleven.",
        "explainFr": "« Zomi na moko » = dix et un : onze."
      },
      {
        "id": "ln-k3c5-q15",
        "type": "multiple-choice",
        "question": "Koko: \"Nazali na mibu ntuku nsambo.\" Is he young?",
        "questionFr": "Koko : « Nazali na mibu ntuku nsambo. » Est-il jeune ?",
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
        "explain": "\"Ntuku nsambo\" = seven tens: seventy.",
        "explainFr": "« Ntuku nsambo » = sept dizaines : soixante-dix."
      },
      {
        "id": "ln-k3c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Lingala?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en lingala ?",
        "correctAnswer": "Ozali na mibu boni?",
        "options": [
          "Leki",
          "Mobu",
          "Ozali na mibu boni?",
          "Nazali na mibu"
        ],
        "explain": "\"Ozali na mibu boni?\" = you are with how many years?",
        "explainFr": "« Ozali na mibu boni ? » = tu as combien d'années ?"
      },
      {
        "id": "ln-k3c5-q17",
        "type": "multiple-choice",
        "question": "What does \"Zomi na mibale\" mean?",
        "questionFr": "Que veut dire « Zomi na mibale » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Twelve",
          "Eight",
          "Fifteen",
          "Eleven"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Douze",
          "Huit",
          "Quinze",
          "Onze"
        ],
        "explain": "\"Zomi na mibale\" = Twelve.",
        "explainFr": "« Zomi na mibale » = Douze."
      },
      {
        "id": "ln-k3c5-q18",
        "type": "multiple-choice",
        "question": "Esengo is 14, Kiese 12. Who is the \"yaya\"?",
        "questionFr": "Esengo a 14 ans, Kiese 12. Qui est le « yaya » ?",
        "correctAnswer": "Esengo",
        "options": [
          "Esengo",
          "Kiese",
          "Both",
          "Nobody"
        ],
        "correctAnswerFr": "Esengo",
        "optionsFr": [
          "Esengo",
          "Kiese",
          "Les deux",
          "Personne"
        ],
        "explain": "\"Yaya\" = the older one: Esengo. Kiese is her \"leki\".",
        "explainFr": "« Yaya » = l'aînée : Esengo. Kiese est son « leki »."
      },
      {
        "id": "ln-k3c5-q19",
        "type": "multiple-choice",
        "question": "What does \"Zomi na mwambe\" mean?",
        "questionFr": "Que veut dire « Zomi na mwambe » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Sixteen",
          "Twenty",
          "Eighteen",
          "All, everything"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Seize",
          "Vingt",
          "Dix-huit",
          "Tout"
        ],
        "explain": "\"Zomi na mwambe\" = Eighteen.",
        "explainFr": "« Zomi na mwambe » = Dix-huit."
      },
      {
        "id": "ln-k3c5-q20",
        "type": "multiple-choice",
        "question": "Koko Ndombe asks: \"Pilipili libwa, palado.\" Give the right number.",
        "questionFr": "Koko Ndombe demande : « Pilipili libwa, palado. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Libwa\" = nine.",
        "explainFr": "« Libwa » = neuf.",
        "act": {
          "scene": "food",
          "line": "Pilipili libwa, palado.",
          "npc": "elder",
          "count": "pepper"
        }
      }
    ]
  },
  {
    "id": "ln-k3c-6",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Esengo's birthday",
    "titleFr": "L'anniversaire d'Esengo",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3c6-q1",
        "type": "multiple-choice",
        "question": "Esengo's birthday party. Kiese asks her \"Ozali na mibu boni?\" She is 13. What does she say?",
        "questionFr": "La fête d'Esengo. Kiese lui demande « Ozali na mibu boni ? » Elle a 13 ans. Que dit-elle ?",
        "correctAnswer": "Nazali na mibu zomi na misato",
        "options": [
          "Nazali na mibu zomi na misato",
          "Nazali na mibu zomi na motoba",
          "Nazali na mibu ntuku mibale",
          "Nayebi te"
        ]
      },
      {
        "id": "ln-k3c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Lingala?",
        "questionFr": "Comment dit-on « Vingt » en lingala ?",
        "correctAnswer": "Ntuku mibale",
        "options": [
          "Zomi na motoba",
          "Zomi na nsambo",
          "Ntuku mibale",
          "Zomi na mwambe"
        ],
        "explain": "\"Ntuku mibale\" = two tens: twenty.",
        "explainFr": "« Ntuku mibale » = deux dizaines : vingt."
      },
      {
        "id": "ln-k3c6-q3",
        "type": "multiple-choice",
        "question": "Koko: \"Nazali na mibu ntuku nsambo.\" Is he young?",
        "questionFr": "Koko : « Nazali na mibu ntuku nsambo. » Est-il jeune ?",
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
        "explain": "\"Ntuku nsambo\" = seven tens: seventy.",
        "explainFr": "« Ntuku nsambo » = sept dizaines : soixante-dix."
      },
      {
        "id": "ln-k3c6-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday\" in Lingala?",
        "questionFr": "Comment dit-on « Anniversaire » en lingala ?",
        "correctAnswer": "Mokolo ya mbotama",
        "options": [
          "Likabo",
          "Esengo",
          "Mokolo ya mbotama",
          "Lelo ezali mokolo ya mbotama na ngai"
        ],
        "explain": "\"Mokolo\" = day, \"mbotama\" = birth.",
        "explainFr": "« Mokolo » = jour, « mbotama » = naissance."
      },
      {
        "id": "ln-k3c6-q5",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Memela ngai sani zomi.\" Give the right number.",
        "questionFr": "Esengo demande : « Memela ngai sani zomi. » Donne le bon nombre.",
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
          "line": "Memela ngai sani zomi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ln-k3c6-q6",
        "type": "type-answer",
        "question": "Wish Esengo a happy birthday.",
        "questionFr": "Souhaite un joyeux anniversaire à Esengo.",
        "correctAnswer": "Mbotama malamu"
      },
      {
        "id": "ln-k3c6-q7",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Lingala",
        "questionFr": "Écris « Onze » en lingala",
        "correctAnswer": "Zomi na moko",
        "explain": "\"Zomi na moko\" = ten and one: eleven.",
        "explainFr": "« Zomi na moko » = dix et un : onze."
      },
      {
        "id": "ln-k3c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Lingala?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en lingala ?",
        "correctAnswer": "Ozali na mibu boni?",
        "options": [
          "Leki",
          "Mobu",
          "Ozali na mibu boni?",
          "Nazali na mibu"
        ],
        "explain": "\"Ozali na mibu boni?\" = you are with how many years?",
        "explainFr": "« Ozali na mibu boni ? » = tu as combien d'années ?"
      },
      {
        "id": "ln-k3c6-q9",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Pesa ngai makemba mwambe.\" Give the right number.",
        "questionFr": "Esengo demande : « Pesa ngai makemba mwambe. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Eight plantains to fry.",
        "explainFr": "Huit plantains à frire.",
        "act": {
          "scene": "food",
          "line": "Pesa ngai makemba mwambe.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ln-k3c6-q10",
        "type": "type-answer",
        "question": "Type \"God bless you\" in Lingala",
        "questionFr": "Écris « Que Dieu te bénisse » en lingala",
        "correctAnswer": "Nzambe apambola yo",
        "explain": "\"Nzambe apambola yo\" = may God bless you: said at birthdays and feasts.",
        "explainFr": "« Nzambe apambola yo » = que Dieu te bénisse : aux anniversaires et aux fêtes."
      },
      {
        "id": "ln-k3c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Lingala?",
        "questionFr": "Comment dit-on « Huit » en lingala ?",
        "correctAnswer": "Mwambe",
        "options": [
          "Zomi na misato",
          "Mwambe",
          "Zomi na moko",
          "Zomi na minei"
        ],
        "explain": "\"Mwambe\" = Eight.",
        "explainFr": "« Mwambe » = Huit."
      },
      {
        "id": "ln-k3c6-q12",
        "type": "multiple-choice",
        "question": "What does \"Zomi na nsambo\" mean?",
        "questionFr": "Que veut dire « Zomi na nsambo » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Eighteen",
          "Twenty",
          "Seventeen",
          "All, everything"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-huit",
          "Vingt",
          "Dix-sept",
          "Tout"
        ],
        "explain": "\"Zomi na nsambo\" = Seventeen.",
        "explainFr": "« Zomi na nsambo » = Dix-sept."
      },
      {
        "id": "ln-k3c6-q13",
        "type": "multiple-choice",
        "question": "Everyone sings for Esengo. What do they say?",
        "questionFr": "Tout le monde chante pour Esengo. Que disent-ils ?",
        "correctAnswer": "Mbotama malamu",
        "options": [
          "Mbotama malamu",
          "Kende malamu",
          "Tikala malamu",
          "Limbisa ngai"
        ]
      },
      {
        "id": "ln-k3c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Nyonso\" mean?",
        "questionFr": "Que veut dire « Nyonso » ?",
        "correctAnswer": "All, everything",
        "options": [
          "All, everything",
          "Seventeen",
          "Nineteen",
          "Sixteen"
        ],
        "correctAnswerFr": "Tout",
        "optionsFr": [
          "Tout",
          "Dix-sept",
          "Dix-neuf",
          "Seize"
        ],
        "explain": "\"Nyonso\" = All, everything.",
        "explainFr": "« Nyonso » = Tout."
      },
      {
        "id": "ln-k3c6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I am ... years old\" in Lingala?",
        "questionFr": "Comment dit-on « J'ai ... ans » en lingala ?",
        "correctAnswer": "Nazali na mibu",
        "options": [
          "Nazali na mibu",
          "Ozali na mibu boni?",
          "Leki",
          "Yaya"
        ],
        "explain": "\"Nazali na mibu zomi\" = I am ten.",
        "explainFr": "« Nazali na mibu zomi » = j'ai dix ans."
      },
      {
        "id": "ln-k3c6-q16",
        "type": "multiple-choice",
        "question": "What does \"Ozali na mibu boni?\" mean?",
        "questionFr": "Que veut dire « Ozali na mibu boni? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "How old are you?",
          "Older brother or sister",
          "I am ... years old",
          "Year"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Grand frère, grande sœur",
          "J'ai ... ans",
          "Année"
        ],
        "explain": "\"Ozali na mibu boni?\" = you are with how many years?",
        "explainFr": "« Ozali na mibu boni ? » = tu as combien d'années ?"
      },
      {
        "id": "ln-k3c6-q17",
        "type": "multiple-choice",
        "question": "20 friends come. How many?",
        "questionFr": "20 amis viennent. Combien ?",
        "correctAnswer": "Ntuku mibale",
        "options": [
          "Ntuku mibale",
          "Zomi na mibale",
          "Zomi",
          "Zomi na mitano"
        ]
      },
      {
        "id": "ln-k3c6-q18",
        "type": "multiple-choice",
        "question": "What does \"Zomi na mwambe\" mean?",
        "questionFr": "Que veut dire « Zomi na mwambe » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Sixteen",
          "Twenty",
          "Eighteen",
          "All, everything"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Seize",
          "Vingt",
          "Dix-huit",
          "Tout"
        ],
        "explain": "\"Zomi na mwambe\" = Eighteen.",
        "explainFr": "« Zomi na mwambe » = Dix-huit."
      },
      {
        "id": "ln-k3c6-q19",
        "type": "multiple-choice",
        "question": "You give Esengo a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Esengo. Comment ça se dit ?",
        "correctAnswer": "Likabo",
        "options": [
          "Likabo",
          "Esengo",
          "Mbotama",
          "Mobu"
        ]
      },
      {
        "id": "ln-k3c6-q20",
        "type": "multiple-choice",
        "question": "Count on: zomi na mitano, zomi na motoba, ...?",
        "questionFr": "Continue : zomi na mitano, zomi na motoba, ... ?",
        "correctAnswer": "Zomi na nsambo",
        "options": [
          "Zomi na nsambo",
          "Zomi na minei",
          "Ntuku mibale",
          "Zomi na moko"
        ]
      }
    ]
  },
  {
    "id": "ln-k3c-7",
    "stageId": "lingala-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The numbers test",
    "titleFr": "L'épreuve des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "ln-k3c7-q1",
        "type": "multiple-choice",
        "question": "The numbers test. The teacher writes 15. What is it?",
        "questionFr": "L'épreuve des nombres. L'enseignant écrit 15. Qu'est-ce que c'est ?",
        "correctAnswer": "Zomi na mitano",
        "options": [
          "Zomi na mitano",
          "Zomi na minei",
          "Mitano",
          "Ntuku mibale"
        ],
        "talk": {
          "who": "elder",
          "line": "Oyo ezali boni?"
        }
      },
      {
        "id": "ln-k3c7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Lingala?",
        "questionFr": "Comment dit-on « Année » en lingala ?",
        "correctAnswer": "Mobu",
        "options": [
          "Mobu",
          "Yaya",
          "Mibu",
          "Ozali na mibu boni?"
        ],
        "explain": "\"Mobu\" = Year.",
        "explainFr": "« Mobu » = Année."
      },
      {
        "id": "ln-k3c7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Lingala?",
        "questionFr": "Comment dit-on « Cadeau » en lingala ?",
        "correctAnswer": "Likabo",
        "options": [
          "Likabo",
          "Mbotama malamu",
          "Mokolo ya mbotama",
          "Esengo"
        ],
        "explain": "\"Likabo\" = Gift.",
        "explainFr": "« Likabo » = Cadeau."
      },
      {
        "id": "ln-k3c7-m3",
        "type": "type-answer",
        "question": "Type \"I am ... years old\" in Lingala",
        "questionFr": "Écris « J'ai ... ans » en lingala",
        "correctAnswer": "Nazali na mibu",
        "explain": "\"Nazali na mibu zomi\" = I am ten.",
        "explainFr": "« Nazali na mibu zomi » = j'ai dix ans."
      },
      {
        "id": "ln-k3c7-m4",
        "type": "multiple-choice",
        "question": "What does \"Nyonso\" mean?",
        "questionFr": "Que veut dire « Nyonso » ?",
        "correctAnswer": "All, everything",
        "options": [
          "All, everything",
          "Seventeen",
          "Nineteen",
          "Sixteen"
        ],
        "correctAnswerFr": "Tout",
        "optionsFr": [
          "Tout",
          "Dix-sept",
          "Dix-neuf",
          "Seize"
        ],
        "explain": "\"Nyonso\" = All, everything.",
        "explainFr": "« Nyonso » = Tout."
      },
      {
        "id": "ln-k3c7-m5",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Lingala?",
        "questionFr": "Comment se forme « onze » en lingala ?",
        "correctAnswer": "Ten and one: zomi na moko",
        "options": [
          "Ten and one: zomi na moko",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix et un : zomi na moko",
        "optionsFr": [
          "Dix et un : zomi na moko",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "ln-k3c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"All, everything\" in Lingala?",
        "questionFr": "Comment dit-on « Tout » en lingala ?",
        "correctAnswer": "Nyonso",
        "options": [
          "Nyonso",
          "Zomi na nsambo",
          "Zomi na libwa",
          "Zomi na motoba"
        ],
        "explain": "\"Nyonso\" = All, everything.",
        "explainFr": "« Nyonso » = Tout."
      },
      {
        "id": "ln-k3c7-m7",
        "type": "multiple-choice",
        "question": "You give Esengo a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Esengo. Comment ça se dit ?",
        "correctAnswer": "Likabo",
        "options": [
          "Likabo",
          "Esengo",
          "Mbotama",
          "Mobu"
        ]
      },
      {
        "id": "ln-k3c7-m8",
        "type": "type-answer",
        "question": "Type \"Happy birthday\" in Lingala",
        "questionFr": "Écris « Joyeux anniversaire » en lingala",
        "correctAnswer": "Mbotama malamu",
        "explain": "\"Mbotama malamu\" = Happy birthday.",
        "explainFr": "« Mbotama malamu » = Joyeux anniversaire."
      },
      {
        "id": "ln-k3c7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Lingala?",
        "questionFr": "Comment dit-on « Onze » en lingala ?",
        "correctAnswer": "Zomi na moko",
        "options": [
          "Zomi na moko",
          "Mwambe",
          "Zomi na mitano",
          "Zomi na mibale"
        ],
        "explain": "\"Zomi na moko\" = ten and one: eleven.",
        "explainFr": "« Zomi na moko » = dix et un : onze."
      },
      {
        "id": "ln-k3c7-m10",
        "type": "multiple-choice",
        "question": "Kiese: \"Nazali na mibu zomi na mibale.\" How old is he?",
        "questionFr": "Kiese : « Nazali na mibu zomi na mibale. » Quel âge a-t-il ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "ln-k3c7-m11",
        "type": "multiple-choice",
        "question": "Esengo has 19 oranges. How does she say 19?",
        "questionFr": "Esengo a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "Zomi na libwa",
        "options": [
          "Zomi na libwa",
          "Zomi na mwambe",
          "Libwa",
          "Ntuku mibale"
        ]
      },
      {
        "id": "ln-k3c7-m12",
        "type": "multiple-choice",
        "question": "What is \"zomi na mibale\"?",
        "questionFr": "Que vaut « zomi na mibale » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "ln-k3c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Lingala?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en lingala ?",
        "correctAnswer": "Ozali na mibu boni?",
        "options": [
          "Leki",
          "Mobu",
          "Ozali na mibu boni?",
          "Nazali na mibu"
        ],
        "explain": "\"Ozali na mibu boni?\" = you are with how many years?",
        "explainFr": "« Ozali na mibu boni ? » = tu as combien d'années ?"
      },
      {
        "id": "ln-k3c7-m14",
        "type": "multiple-choice",
        "question": "What does \"Zomi na mitano\" mean?",
        "questionFr": "Que veut dire « Zomi na mitano » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Thirteen",
          "Twelve",
          "Fifteen",
          "Eight"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Treize",
          "Douze",
          "Quinze",
          "Huit"
        ],
        "explain": "\"Zomi na mitano\" = Fifteen.",
        "explainFr": "« Zomi na mitano » = Quinze."
      },
      {
        "id": "ln-k3c7-m15",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Lingala",
        "questionFr": "Écris « Seize » en lingala",
        "correctAnswer": "Zomi na motoba",
        "explain": "\"Zomi na motoba\" = Sixteen.",
        "explainFr": "« Zomi na motoba » = Seize."
      },
      {
        "id": "ln-k3c7-m16",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Pesa ngai makemba mwambe.\" Give the right number.",
        "questionFr": "Esengo demande : « Pesa ngai makemba mwambe. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Eight plantains to fry.",
        "explainFr": "Huit plantains à frire.",
        "act": {
          "scene": "food",
          "line": "Pesa ngai makemba mwambe.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "ln-k3c7-m17",
        "type": "multiple-choice",
        "question": "What does \"Nzambe apambola yo\" mean?",
        "questionFr": "Que veut dire « Nzambe apambola yo » ?",
        "correctAnswer": "God bless you",
        "options": [
          "Birthday",
          "Joy",
          "God bless you",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Que Dieu te bénisse",
        "optionsFr": [
          "Anniversaire",
          "Joie",
          "Que Dieu te bénisse",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Nzambe apambola yo\" = may God bless you: said at birthdays and feasts.",
        "explainFr": "« Nzambe apambola yo » = que Dieu te bénisse : aux anniversaires et aux fêtes."
      },
      {
        "id": "ln-k3c7-m18",
        "type": "multiple-choice",
        "question": "Esengo asks: \"Memela ngai sani zomi.\" Give the right number.",
        "questionFr": "Esengo demande : « Memela ngai sani zomi. » Donne le bon nombre.",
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
          "line": "Memela ngai sani zomi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "ln-k3c7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Oyebi kotanga!\" What does he say?",
        "questionFr": "L'enseignant : « Oyebi kotanga ! » Que dit-il ?",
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
        "explain": "\"Kotanga\" = to count (and to read).",
        "explainFr": "« Kotanga » = compter (et lire).",
        "talk": {
          "who": "elder",
          "line": "Oyebi kotanga!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-3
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
