import { Lesson } from '../../types';

export const mooreLessons: Lesson[] = [
  // >>> new course (art/lessons/moore_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/moore_stage1.py)
  {
    "id": "mo-lesson-1",
    "stageId": "moore-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ne y yibeoogo! Meet Noaga and Rasmata",
    "titleFr": "Ne y yibeoogo ! Rencontre Noaga et Rasmata",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-l1-q1",
        "type": "multiple-choice",
        "question": "Noaga waves at you across the street. What is he saying?",
        "questionFr": "Noaga te fait signe de l'autre côté de la rue. Que dit-il ?",
        "correctAnswer": "Good morning",
        "options": [
          "Good morning",
          "Goodbye",
          "Thank you",
          "Sorry"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Bonjour",
          "Au revoir",
          "Merci",
          "Pardon"
        ],
        "explain": "\"Ne y yibeoogo!\" = good morning. A boy answers \"Naaba!\", a girl \"Ẽyyn!\"",
        "explainFr": "« Ne y yibeoogo ! » = bonjour. Un garçon répond « Naaba ! », une fille « Ẽyyn ! »",
        "talk": {
          "who": "ugo",
          "line": "Ne y yibeoogo!",
          "wave": true,
          "reply": "Naaba!"
        }
      },
      {
        "id": "mo-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ne y yibeoogo\" mean?",
        "questionFr": "Que veut dire « Ne y yibeoogo » ?",
        "correctAnswer": "Good morning",
        "options": [
          "Good morning",
          "What is your name?",
          "Yes, thank you (a man answers)",
          "Thank you"
        ],
        "correctAnswerFr": "Bonjour (le matin)",
        "optionsFr": [
          "Bonjour (le matin)",
          "Comment tu t'appelles ?",
          "Oui, merci (réponse d'un homme)",
          "Merci"
        ],
        "explain": "\"Ne y yibeoogo\" = with you and the morning: good morning, to anyone.",
        "explainFr": "« Ne y yibeoogo » = avec vous et le matin : bonjour, à tout le monde."
      },
      {
        "id": "mo-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"Naaba\" mean?",
        "questionFr": "Que veut dire « Naaba » ?",
        "correctAnswer": "Yes, thank you (a man answers)",
        "options": [
          "Yes, thank you (a man answers)",
          "Thank you",
          "What is your name?",
          "Good morning"
        ],
        "correctAnswerFr": "Oui, merci (réponse d'un homme)",
        "optionsFr": [
          "Oui, merci (réponse d'un homme)",
          "Merci",
          "Comment tu t'appelles ?",
          "Bonjour (le matin)"
        ],
        "explain": "A man answers a greeting with \"Naaba\", a woman with \"Ẽyyn\": both mean yes, thank you, I greet you too.",
        "explainFr": "Un homme répond à une salutation par « Naaba », une femme par « Ẽyyn » : oui, merci, je te salue aussi."
      },
      {
        "id": "mo-l1-q4",
        "type": "multiple-choice",
        "question": "Rasmata asks you something. What does she want to know?",
        "questionFr": "Rasmata te demande quelque chose. Que veut-elle savoir ?",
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
        "explain": "\"Laafɩ bee?\" = how are you?",
        "explainFr": "« Laafɩ bee ? » = ça va ?",
        "talk": {
          "who": "ada",
          "line": "Ne y yibeoogo! Laafɩ bee?",
          "reply": "Laafɩ bala!"
        }
      },
      {
        "id": "mo-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ẽyyn\" mean?",
        "questionFr": "Que veut dire « Ẽyyn » ?",
        "correctAnswer": "Yes, thank you (a woman answers)",
        "options": [
          "Yes, thank you (a woman answers)",
          "Yes, thank you (a man answers)",
          "How are you?",
          "Name"
        ],
        "correctAnswerFr": "Oui, merci (réponse d'une femme)",
        "optionsFr": [
          "Oui, merci (réponse d'une femme)",
          "Oui, merci (réponse d'un homme)",
          "Ça va ?",
          "Nom"
        ],
        "explain": "A man answers a greeting with \"Naaba\", a woman with \"Ẽyyn\": both mean yes, thank you, I greet you too.",
        "explainFr": "Un homme répond à une salutation par « Naaba », une femme par « Ẽyyn » : oui, merci, je te salue aussi."
      },
      {
        "id": "mo-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"Laafɩ bee?\" mean?",
        "questionFr": "Que veut dire « Laafɩ bee? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "Thank you",
          "Name",
          "How are you?",
          "Yes, thank you (a man answers)"
        ],
        "correctAnswerFr": "Ça va ?",
        "optionsFr": [
          "Merci",
          "Nom",
          "Ça va ?",
          "Oui, merci (réponse d'un homme)"
        ],
        "explain": "\"Laafɩ\" = health, peace; \"bee\" = is there: is there peace? How are you?",
        "explainFr": "« Laafɩ » = santé, paix ; « bee » = il y a : y a-t-il la paix ? Ça va ?"
      },
      {
        "id": "mo-l1-q7",
        "type": "type-answer",
        "question": "Answer Rasmata: tell her you are fine.",
        "questionFr": "Réponds à Rasmata : dis-lui que tu vas bien.",
        "correctAnswer": "Laafɩ bala",
        "explain": "\"Laafɩ bala\" = I am fine (only peace).",
        "explainFr": "« Laafɩ bala » = ça va bien (la paix seulement)."
      },
      {
        "id": "mo-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"Laafɩ bala\" mean?",
        "questionFr": "Que veut dire « Laafɩ bala » ?",
        "correctAnswer": "I am fine",
        "options": [
          "I am fine",
          "How are you?",
          "Name",
          "Good morning"
        ],
        "correctAnswerFr": "Ça va bien",
        "optionsFr": [
          "Ça va bien",
          "Ça va ?",
          "Nom",
          "Bonjour (le matin)"
        ],
        "explain": "\"Laafɩ bala\" = peace only: all is fine.",
        "explainFr": "« Laafɩ bala » = la paix seulement : tout va bien."
      },
      {
        "id": "mo-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"Yʋʋre\" mean?",
        "questionFr": "Que veut dire « Yʋʋre » ?",
        "correctAnswer": "Name",
        "options": [
          "I am fine",
          "Thank you",
          "Good morning",
          "Name"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Ça va bien",
          "Merci",
          "Bonjour (le matin)",
          "Nom"
        ],
        "explain": "\"Yʋʋre\" = Name.",
        "explainFr": "« Yʋʋre » = Nom."
      },
      {
        "id": "mo-l1-q10",
        "type": "multiple-choice",
        "question": "What does Noaga ask you?",
        "questionFr": "Que te demande Noaga ?",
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
          "line": "Fo yʋʋr la bõe?"
        }
      },
      {
        "id": "mo-l1-q11",
        "type": "type-answer",
        "question": "Answer Noaga with YOUR name: \"Mam yʋʋr la a…\"",
        "questionFr": "Réponds à Noaga avec TON prénom : « Mam yʋʋr la a… »",
        "correctAnswer": "Mam yʋʋr la a …",
        "explain": "Mam yʋʋr la a… = My name is … (mam = I, my; yʋʋr = name; la = is).",
        "explainFr": "Mam yʋʋr la a… = Je m'appelle … (mam = je, mon ; yʋʋr = nom ; la = est).",
        "acceptPrefix": "Mam yʋʋr la a",
        "talk": {
          "who": "ugo",
          "line": "Fo yʋʋr la bõe?",
          "reply": "Ne y waoongo, {name}!"
        }
      },
      {
        "id": "mo-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"Fo yʋʋr la bõe?\" mean?",
        "questionFr": "Que veut dire « Fo yʋʋr la bõe? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "Yes, thank you (a man answers)",
          "What is your name?",
          "I am fine"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Oui, merci (réponse d'un homme)",
          "Comment tu t'appelles ?",
          "Ça va bien"
        ],
        "explain": "\"Fo\" = your, \"yʋʋr\" = name, \"bõe\" = what: your name is what?",
        "explainFr": "« Fo » = ton, « yʋʋr » = nom, « bõe » = quoi : ton nom est quoi ?"
      },
      {
        "id": "mo-l1-q13",
        "type": "multiple-choice",
        "question": "What does \"Barka\" mean?",
        "questionFr": "Que veut dire « Barka » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Name",
          "Thank you",
          "Yes, thank you (a woman answers)",
          "I am fine"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Nom",
          "Merci",
          "Oui, merci (réponse d'une femme)",
          "Ça va bien"
        ],
        "explain": "\"Barka\" = thank you; \"Y barka\" = thank you (to you, politely).",
        "explainFr": "« Barka » = merci ; « Y barka » = merci (à vous, poliment)."
      },
      {
        "id": "mo-l1-q14",
        "type": "multiple-choice",
        "question": "What is Rasmata telling you?",
        "questionFr": "Que te dit Rasmata ?",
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
        "explain": "\"Mam yʋʋr la a Rasmata\" = my name is Rasmata.",
        "explainFr": "« Mam yʋʋr la a Rasmata » = je m'appelle Rasmata.",
        "talk": {
          "who": "ada",
          "line": "Mam yʋʋr la a Rasmata."
        }
      },
      {
        "id": "mo-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Yes, thank you (a man answers)\" in Mooré?",
        "questionFr": "Comment dit-on « Oui, merci (réponse d'un homme) » en mooré ?",
        "correctAnswer": "Naaba",
        "options": [
          "Ne y yibeoogo",
          "Laafɩ bala",
          "Ẽyyn",
          "Naaba"
        ],
        "explain": "A man answers a greeting with \"Naaba\", a woman with \"Ẽyyn\": both mean yes, thank you, I greet you too.",
        "explainFr": "Un homme répond à une salutation par « Naaba », une femme par « Ẽyyn » : oui, merci, je te salue aussi."
      },
      {
        "id": "mo-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Mooré?",
        "questionFr": "Comment dit-on « Ça va ? » en mooré ?",
        "correctAnswer": "Laafɩ bee?",
        "options": [
          "Laafɩ bee?",
          "Naaba",
          "Yʋʋre",
          "Barka"
        ],
        "explain": "\"Laafɩ\" = health, peace; \"bee\" = is there: is there peace? How are you?",
        "explainFr": "« Laafɩ » = santé, paix ; « bee » = il y a : y a-t-il la paix ? Ça va ?"
      },
      {
        "id": "mo-l1-q17",
        "type": "multiple-choice",
        "question": "In \"Mam yʋʋr la a Rasmata\", which word means \"my\"?",
        "questionFr": "Dans « Mam yʋʋr la a Rasmata », quel mot veut dire « mon » ?",
        "correctAnswer": "Mam",
        "options": [
          "Mam",
          "yʋʋr",
          "la",
          "a"
        ],
        "explain": "\"Mam\" = I, my; \"fo\" = you, your: fo yʋʋr = your name. \"a\" comes before a name: a Rasmata.",
        "explainFr": "« Mam » = je, mon ; « fo » = tu, ton : fo yʋʋr = ton nom. « a » vient devant un prénom : a Rasmata."
      },
      {
        "id": "mo-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning\" in Mooré?",
        "questionFr": "Comment dit-on « Bonjour (le matin) » en mooré ?",
        "correctAnswer": "Ne y yibeoogo",
        "options": [
          "Barka",
          "Naaba",
          "Ne y yibeoogo",
          "Laafɩ bala"
        ],
        "explain": "\"Ne y yibeoogo\" = with you and the morning: good morning, to anyone.",
        "explainFr": "« Ne y yibeoogo » = avec vous et le matin : bonjour, à tout le monde."
      },
      {
        "id": "mo-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Yes, thank you (a woman answers)\" in Mooré?",
        "questionFr": "Comment dit-on « Oui, merci (réponse d'une femme) » en mooré ?",
        "correctAnswer": "Ẽyyn",
        "options": [
          "Yʋʋre",
          "Ẽyyn",
          "Naaba",
          "Barka"
        ],
        "explain": "A man answers a greeting with \"Naaba\", a woman with \"Ẽyyn\": both mean yes, thank you, I greet you too.",
        "explainFr": "Un homme répond à une salutation par « Naaba », une femme par « Ẽyyn » : oui, merci, je te salue aussi."
      },
      {
        "id": "mo-l1-q20",
        "type": "multiple-choice",
        "question": "Rasmata gives you a banana. What do you say?",
        "questionFr": "Rasmata te donne une banane. Que dis-tu ?",
        "correctAnswer": "Barka",
        "options": [
          "Barka",
          "Ne y yibeoogo",
          "Laafɩ bala",
          "Laafɩ bee"
        ],
        "talk": {
          "who": "ada",
          "line": "Rɩk!",
          "reply": "Barka!"
        }
      }
    ]
  },
  {
    "id": "mo-lesson-2",
    "stageId": "moore-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "In Rasmata's room: open, close, light",
    "titleFr": "Dans la chambre de Rasmata : ouvrir, fermer, allumer",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"Kʋɩlenga\" mean?",
        "questionFr": "Que veut dire « Kʋɩlenga » ?",
        "correctAnswer": "Door",
        "options": [
          "Door",
          "Put out the light",
          "Open",
          "Room, house"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Porte",
          "Éteins la lumière",
          "Ouvre",
          "Chambre, case"
        ],
        "explain": "\"Kʋɩlenga\" = Door.",
        "explainFr": "« Kʋɩlenga » = Porte."
      },
      {
        "id": "mo-l2-q2",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Pag kʋɩlengã\" = close the door.",
        "explainFr": "« Pag kʋɩlengã » = ferme la porte.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Pag kʋɩlengã."
        }
      },
      {
        "id": "mo-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"Bugum\" mean?",
        "questionFr": "Que veut dire « Bugum » ?",
        "correctAnswer": "Fire, light",
        "options": [
          "Fire, light",
          "Door",
          "Lamp",
          "Switch on, light"
        ],
        "correctAnswerFr": "Feu, lumière",
        "optionsFr": [
          "Feu, lumière",
          "Porte",
          "Lampe",
          "Allume"
        ],
        "explain": "\"Bugum\" = Fire, light.",
        "explainFr": "« Bugum » = Feu, lumière."
      },
      {
        "id": "mo-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"Roogo\" mean?",
        "questionFr": "Que veut dire « Roogo » ?",
        "correctAnswer": "Room, house",
        "options": [
          "Room, house",
          "Close the door",
          "Lamp",
          "Open"
        ],
        "correctAnswerFr": "Chambre, case",
        "optionsFr": [
          "Chambre, case",
          "Ferme la porte",
          "Lampe",
          "Ouvre"
        ],
        "explain": "\"Roogo\" = Room, house.",
        "explainFr": "« Roogo » = Chambre, case."
      },
      {
        "id": "mo-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"Pak\" mean?",
        "questionFr": "Que veut dire « Pak » ?",
        "correctAnswer": "Open",
        "options": [
          "Close the door",
          "Switch on, light",
          "Open",
          "Room, house"
        ],
        "correctAnswerFr": "Ouvre",
        "optionsFr": [
          "Ferme la porte",
          "Allume",
          "Ouvre",
          "Chambre, case"
        ],
        "explain": "\"Pak\" = open! Mooré commands are the bare verb.",
        "explainFr": "« Pak » = ouvre ! Les ordres en mooré sont le verbe tout seul."
      },
      {
        "id": "mo-l2-q6",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Kiis bugmã\" = put out the light.",
        "explainFr": "« Kiis bugmã » = éteins la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Kiis bugmã."
        }
      },
      {
        "id": "mo-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"Pag kʋɩlengã\" mean?",
        "questionFr": "Que veut dire « Pag kʋɩlengã » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Put out the light",
          "Close the door",
          "Open",
          "Switch on, light"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "Éteins la lumière",
          "Ferme la porte",
          "Ouvre",
          "Allume"
        ],
        "explain": "\"Pag\" = close; \"kʋɩlengã\" = the door. The ending \"-ã\" = the.",
        "explainFr": "« Pag » = ferme ; « kʋɩlengã » = la porte. La terminaison « -ã » = le, la."
      },
      {
        "id": "mo-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"Widg\" mean?",
        "questionFr": "Que veut dire « Widg » ?",
        "correctAnswer": "Switch on, light",
        "options": [
          "Fire, light",
          "Open",
          "Switch on, light",
          "Put out the light"
        ],
        "correctAnswerFr": "Allume",
        "optionsFr": [
          "Feu, lumière",
          "Ouvre",
          "Allume",
          "Éteins la lumière"
        ],
        "explain": "\"Widg\" = Switch on, light.",
        "explainFr": "« Widg » = Allume."
      },
      {
        "id": "mo-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"Kiis bugmã\" mean?",
        "questionFr": "Que veut dire « Kiis bugmã » ?",
        "correctAnswer": "Put out the light",
        "options": [
          "Switch on, light",
          "Fire, light",
          "Close the door",
          "Put out the light"
        ],
        "correctAnswerFr": "Éteins la lumière",
        "optionsFr": [
          "Allume",
          "Feu, lumière",
          "Ferme la porte",
          "Éteins la lumière"
        ],
        "explain": "\"Kiis\" = put out; \"bugmã\" = the light, the fire.",
        "explainFr": "« Kiis » = éteins ; « bugmã » = la lumière, le feu."
      },
      {
        "id": "mo-l2-q10",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Pak kʋɩlengã\" = open the door.",
        "explainFr": "« Pak kʋɩlengã » = ouvre la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Pak kʋɩlengã."
        }
      },
      {
        "id": "mo-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"Fɩtla\" mean?",
        "questionFr": "Que veut dire « Fɩtla » ?",
        "correctAnswer": "Lamp",
        "options": [
          "Close the door",
          "Fire, light",
          "Put out the light",
          "Lamp"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "Ferme la porte",
          "Feu, lumière",
          "Éteins la lumière",
          "Lampe"
        ],
        "explain": "\"Fɩtla\" = Lamp.",
        "explainFr": "« Fɩtla » = Lampe."
      },
      {
        "id": "mo-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Mooré?",
        "questionFr": "Comment dit-on « Ouvre » en mooré ?",
        "correctAnswer": "Pak",
        "options": [
          "Roogo",
          "Kiis bugmã",
          "Fɩtla",
          "Pak"
        ],
        "explain": "\"Pak\" = open! Mooré commands are the bare verb.",
        "explainFr": "« Pak » = ouvre ! Les ordres en mooré sont le verbe tout seul."
      },
      {
        "id": "mo-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Mooré?",
        "questionFr": "Comment dit-on « Porte » en mooré ?",
        "correctAnswer": "Kʋɩlenga",
        "options": [
          "Pak",
          "Bugum",
          "Kʋɩlenga",
          "Widg"
        ],
        "explain": "\"Kʋɩlenga\" = Door.",
        "explainFr": "« Kʋɩlenga » = Porte."
      },
      {
        "id": "mo-l2-q14",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Widg bugmã\" = switch on the light.",
        "explainFr": "« Widg bugmã » = allume la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Widg bugmã."
        }
      },
      {
        "id": "mo-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Mooré?",
        "questionFr": "Comment dit-on « Ferme la porte » en mooré ?",
        "correctAnswer": "Pag kʋɩlengã",
        "options": [
          "Pag kʋɩlengã",
          "Kiis bugmã",
          "Fɩtla",
          "Roogo"
        ],
        "explain": "\"Pag\" = close; \"kʋɩlengã\" = the door. The ending \"-ã\" = the.",
        "explainFr": "« Pag » = ferme ; « kʋɩlengã » = la porte. La terminaison « -ã » = le, la."
      },
      {
        "id": "mo-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Switch on, light\" in Mooré?",
        "questionFr": "Comment dit-on « Allume » en mooré ?",
        "correctAnswer": "Widg",
        "options": [
          "Widg",
          "Bugum",
          "Pak",
          "Kiis bugmã"
        ],
        "explain": "\"Widg\" = Switch on, light.",
        "explainFr": "« Widg » = Allume."
      },
      {
        "id": "mo-l2-q17",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Widg bugmã tɩ yaa lika\" = switch on the light, it is dark (lika = dark).",
        "explainFr": "« Widg bugmã tɩ yaa lika » = allume la lumière, il fait sombre (lika = sombre).",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Widg bugmã tɩ yaa lika."
        }
      },
      {
        "id": "mo-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Fire, light\" in Mooré?",
        "questionFr": "Comment dit-on « Feu, lumière » en mooré ?",
        "correctAnswer": "Bugum",
        "options": [
          "Bugum",
          "Kʋɩlenga",
          "Fɩtla",
          "Pag kʋɩlengã"
        ],
        "explain": "\"Bugum\" = Fire, light.",
        "explainFr": "« Bugum » = Feu, lumière."
      },
      {
        "id": "mo-l2-q19",
        "type": "multiple-choice",
        "question": "Rasmata says \"Y barka!\" after you help her. What does it mean?",
        "questionFr": "Rasmata dit « Y barka ! » après ton aide. Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Thank you",
        "options": [
          "Thank you",
          "Good morning",
          "Close the door",
          "Sit down"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Merci",
          "Bonjour",
          "Ferme la porte",
          "Assieds-toi"
        ],
        "explain": "\"Y barka\" = thank you, said politely (\"y\" = you, polite).",
        "explainFr": "« Y barka » = merci, dit poliment (« y » = vous, poli).",
        "talk": {
          "who": "ada",
          "line": "Y barka!",
          "reply": "Naaba!"
        }
      },
      {
        "id": "mo-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Room, house\" in Mooré?",
        "questionFr": "Comment dit-on « Chambre, case » en mooré ?",
        "correctAnswer": "Roogo",
        "options": [
          "Roogo",
          "Bugum",
          "Pag kʋɩlengã",
          "Fɩtla"
        ],
        "explain": "\"Roogo\" = Room, house.",
        "explainFr": "« Roogo » = Chambre, case."
      }
    ]
  },
  {
    "id": "mo-lesson-3",
    "stageId": "moore-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Yaa sõama, mam wʋmame: the sounds of Mooré",
    "titleFr": "Yaa sõama, mam wʋmame : les sons du mooré",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-l3-q1",
        "type": "multiple-choice",
        "question": "How is \"ʋ\" said, as in \"wʋm\" (hear)?",
        "questionFr": "Comment se dit « ʋ », comme dans « wʋm » (entendre) ?",
        "correctAnswer": "Between u and o",
        "options": [
          "Between u and o",
          "Like the v in van",
          "Like \"y\"",
          "It is silent"
        ],
        "correctAnswerFr": "Entre u et o",
        "optionsFr": [
          "Entre u et o",
          "Comme le v de « vélo »",
          "Comme « y »",
          "Il est muet"
        ],
        "explain": "ʋ = an open u, between u and o (as in \"put\"). ɩ = an open i, between i and e (as in \"bit\"). ɛ = the e of \"bed\".",
        "explainFr": "ʋ = un u ouvert, entre u et o. ɩ = un i ouvert, entre i et é. ɛ = le è de « mère »."
      },
      {
        "id": "mo-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"Yaa sõama\" mean?",
        "questionFr": "Que veut dire « Yaa sõama » ?",
        "correctAnswer": "It is good",
        "options": [
          "It is good",
          "I understand",
          "Slowly",
          "Water"
        ],
        "correctAnswerFr": "C'est bien",
        "optionsFr": [
          "C'est bien",
          "Je comprends",
          "Doucement",
          "Eau"
        ],
        "explain": "\"Yaa\" = it is, \"sõama\" = good, well. \"õ\" is a nasal o, as in French \"bon\".",
        "explainFr": "« Yaa » = c'est, « sõama » = bien. « õ » est un o nasal, comme dans « bon »."
      },
      {
        "id": "mo-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"Bĩisim\" mean?",
        "questionFr": "Que veut dire « Bĩisim » ?",
        "correctAnswer": "Milk",
        "options": [
          "Say it again",
          "It is good",
          "I understand",
          "Milk"
        ],
        "correctAnswerFr": "Lait",
        "optionsFr": [
          "Répète",
          "C'est bien",
          "Je comprends",
          "Lait"
        ],
        "explain": "\"ĩ\" is a nasal i: the air goes through the nose, as in French \"vin\".",
        "explainFr": "« ĩ » est un i nasal : l'air passe par le nez, comme dans « vin »."
      },
      {
        "id": "mo-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"Koom\" mean?",
        "questionFr": "Que veut dire « Koom » ?",
        "correctAnswer": "Water",
        "options": [
          "Stand up",
          "Milk",
          "I do not understand",
          "Water"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Lève-toi",
          "Lait",
          "Je ne comprends pas",
          "Eau"
        ],
        "explain": "\"oo\" is long: KOHM.",
        "explainFr": "« oo » est long."
      },
      {
        "id": "mo-l3-q5",
        "type": "multiple-choice",
        "question": "What does the wavy mark mean, as in \"bĩisim\" or \"sõama\"?",
        "questionFr": "Que veut dire le tilde, comme dans « bĩisim » ou « sõama » ?",
        "correctAnswer": "The vowel goes through the nose",
        "options": [
          "The vowel goes through the nose",
          "The word is shouted",
          "The letter is silent",
          "Nothing"
        ],
        "correctAnswerFr": "La voyelle passe par le nez",
        "optionsFr": [
          "La voyelle passe par le nez",
          "Le mot est crié",
          "La lettre est muette",
          "Rien"
        ],
        "explain": "ã ẽ ĩ õ ũ are nasal vowels, as in French \"an, vin, bon\". Double vowels are long: koom (water).",
        "explainFr": "ã ẽ ĩ õ ũ sont des voyelles nasales, comme « an, vin, bon ». Les voyelles doubles sont longues : koom (eau)."
      },
      {
        "id": "mo-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"Yik\" mean?",
        "questionFr": "Que veut dire « Yik » ?",
        "correctAnswer": "Stand up",
        "options": [
          "It is good",
          "Stand up",
          "Say it again",
          "Slowly"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "C'est bien",
          "Lève-toi",
          "Répète",
          "Doucement"
        ],
        "explain": "\"Yik\" = Stand up.",
        "explainFr": "« Yik » = Lève-toi."
      },
      {
        "id": "mo-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"Mam wʋmame\" mean?",
        "questionFr": "Que veut dire « Mam wʋmame » ?",
        "correctAnswer": "I understand",
        "options": [
          "Water",
          "I understand",
          "Milk",
          "I do not understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Eau",
          "Je comprends",
          "Lait",
          "Je ne comprends pas"
        ],
        "explain": "\"Wʋm\" = hear, understand; \"mam wʋmame\" = I have heard: I understand.",
        "explainFr": "« Wʋm » = entendre, comprendre ; « mam wʋmame » = j'ai entendu : je comprends."
      },
      {
        "id": "mo-l3-q8",
        "type": "multiple-choice",
        "question": "How do you say \"not\" with a Mooré verb?",
        "questionFr": "Comment dit-on « ne ... pas » avec un verbe mooré ?",
        "correctAnswer": "Put ka before the verb and ye at the end",
        "options": [
          "Put ka before the verb and ye at the end",
          "Put ka after the verb",
          "Say it louder",
          "Change nothing"
        ],
        "correctAnswerFr": "Mettre ka avant le verbe et ye à la fin",
        "optionsFr": [
          "Mettre ka avant le verbe et ye à la fin",
          "Mettre ka après le verbe",
          "Le dire plus fort",
          "Ne rien changer"
        ],
        "explain": "\"Mam wʋmame\" = I understand, \"Mam ka wʋmd ye\" = I do not understand.",
        "explainFr": "« Mam wʋmame » = je comprends, « Mam ka wʋmd ye » = je ne comprends pas."
      },
      {
        "id": "mo-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"Mam ka wʋmd ye\" mean?",
        "questionFr": "Que veut dire « Mam ka wʋmd ye » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "I understand",
          "I do not understand",
          "Water",
          "Say it again"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je comprends",
          "Je ne comprends pas",
          "Eau",
          "Répète"
        ],
        "explain": "\"Ka … ye\" around the verb = not.",
        "explainFr": "« Ka … ye » autour du verbe = ne … pas."
      },
      {
        "id": "mo-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"Maneg n togs\" mean?",
        "questionFr": "Que veut dire « Maneg n togs » ?",
        "correctAnswer": "Say it again",
        "options": [
          "I do not understand",
          "Stand up",
          "Say it again",
          "Water"
        ],
        "correctAnswerFr": "Répète",
        "optionsFr": [
          "Je ne comprends pas",
          "Lève-toi",
          "Répète",
          "Eau"
        ],
        "explain": "\"Maneg\" = again, \"togs\" = say: say it again.",
        "explainFr": "« Maneg » = encore, « togs » = dis : redis-le."
      },
      {
        "id": "mo-l3-q11",
        "type": "multiple-choice",
        "question": "In \"Mam wʋmame\", what does \"mam\" mean?",
        "questionFr": "Dans « Mam wʋmame », que veut dire « mam » ?",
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
        "explain": "\"Mam\" = I (short form \"m\"); \"fo\" = you (short form \"f\").",
        "explainFr": "« Mam » = je (forme courte « m ») ; « fo » = tu (forme courte « f »)."
      },
      {
        "id": "mo-l3-q12",
        "type": "multiple-choice",
        "question": "What does \"Bilf-bilfu\" mean?",
        "questionFr": "Que veut dire « Bilf-bilfu » ?",
        "correctAnswer": "Slowly",
        "options": [
          "It is good",
          "Say it again",
          "Milk",
          "Slowly"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "C'est bien",
          "Répète",
          "Lait",
          "Doucement"
        ],
        "explain": "\"Bilf-bilfu\" = Slowly.",
        "explainFr": "« Bilf-bilfu » = Doucement."
      },
      {
        "id": "mo-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Mooré?",
        "questionFr": "Comment dit-on « Je comprends » en mooré ?",
        "correctAnswer": "Mam wʋmame",
        "options": [
          "Mam wʋmame",
          "Yaa sõama",
          "Bĩisim",
          "Bilf-bilfu"
        ],
        "explain": "\"Wʋm\" = hear, understand; \"mam wʋmame\" = I have heard: I understand.",
        "explainFr": "« Wʋm » = entendre, comprendre ; « mam wʋmame » = j'ai entendu : je comprends."
      },
      {
        "id": "mo-l3-q14",
        "type": "multiple-choice",
        "question": "Which word means \"stand up\"?",
        "questionFr": "Quel mot veut dire « lève-toi » ?",
        "correctAnswer": "Yik",
        "options": [
          "Yik",
          "Pak",
          "Pag",
          "Widg"
        ]
      },
      {
        "id": "mo-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Mooré?",
        "questionFr": "Comment dit-on « Eau » en mooré ?",
        "correctAnswer": "Koom",
        "options": [
          "Yaa sõama",
          "Bilf-bilfu",
          "Koom",
          "Maneg n togs"
        ],
        "explain": "\"oo\" is long: KOHM.",
        "explainFr": "« oo » est long."
      },
      {
        "id": "mo-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"It is good\" in Mooré?",
        "questionFr": "Comment dit-on « C'est bien » en mooré ?",
        "correctAnswer": "Yaa sõama",
        "options": [
          "Maneg n togs",
          "Yik",
          "Mam ka wʋmd ye",
          "Yaa sõama"
        ],
        "explain": "\"Yaa\" = it is, \"sõama\" = good, well. \"õ\" is a nasal o, as in French \"bon\".",
        "explainFr": "« Yaa » = c'est, « sõama » = bien. « õ » est un o nasal, comme dans « bon »."
      },
      {
        "id": "mo-l3-q17",
        "type": "multiple-choice",
        "question": "Rasmata speaks too fast. What do you say?",
        "questionFr": "Rasmata parle trop vite. Que dis-tu ?",
        "correctAnswer": "Maneg n togs",
        "options": [
          "Maneg n togs",
          "Mam wʋmame",
          "Ne y yibeoogo",
          "Barka"
        ],
        "explain": "\"Maneg n togs\" = say it again. Add \"bilf-bilfu\" = slowly.",
        "explainFr": "« Maneg n togs » = répète. Ajoute « bilf-bilfu » = doucement.",
        "talk": {
          "who": "ada",
          "line": "Ne y yibeoogo! Laafɩ bee? Fo yʋʋr la bõe?"
        }
      },
      {
        "id": "mo-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Milk\" in Mooré?",
        "questionFr": "Comment dit-on « Lait » en mooré ?",
        "correctAnswer": "Bĩisim",
        "options": [
          "Koom",
          "Bĩisim",
          "Mam ka wʋmd ye",
          "Bilf-bilfu"
        ],
        "explain": "\"ĩ\" is a nasal i: the air goes through the nose, as in French \"vin\".",
        "explainFr": "« ĩ » est un i nasal : l'air passe par le nez, comme dans « vin »."
      },
      {
        "id": "mo-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Mooré?",
        "questionFr": "Comment dit-on « Lève-toi » en mooré ?",
        "correctAnswer": "Yik",
        "options": [
          "Yik",
          "Bilf-bilfu",
          "Maneg n togs",
          "Koom"
        ],
        "explain": "\"Yik\" = Stand up.",
        "explainFr": "« Yik » = Lève-toi."
      },
      {
        "id": "mo-l3-q20",
        "type": "multiple-choice",
        "question": "Noaga explains, and now you understand. What do you say?",
        "questionFr": "Noaga explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Mam wʋmame",
        "options": [
          "Mam wʋmame",
          "Mam ka wʋmd ye",
          "Maneg n togs",
          "Ne y yibeoogo"
        ]
      }
    ]
  },
  {
    "id": "mo-lesson-4",
    "stageId": "moore-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Raagã bɛɛ? Finding the way",
    "titleFr": "Raagã bɛɛ ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-l4-q1",
        "type": "multiple-choice",
        "question": "Noaga is lost. What is he asking?",
        "questionFr": "Noaga est perdu. Que demande-t-il ?",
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
        "explain": "\"Raagã bɛɛ?\" = where is the market? (bɛɛ = where is)",
        "explainFr": "« Raagã bɛɛ ? » = où est le marché ? (bɛɛ = où est)",
        "talk": {
          "who": "ugo",
          "line": "Raagã bɛɛ?"
        }
      },
      {
        "id": "mo-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"Raaga\" mean?",
        "questionFr": "Que veut dire « Raaga » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Left",
          "School",
          "Go straight"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Gauche",
          "École",
          "Va tout droit"
        ],
        "explain": "\"Raaga\" = Market.",
        "explainFr": "« Raaga » = Marché."
      },
      {
        "id": "mo-l4-q3",
        "type": "multiple-choice",
        "question": "Show Noaga the way. Tap the road.",
        "questionFr": "Montre le chemin à Noaga. Touche la route.",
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
        "explain": "\"Kẽng susi\" = go straight: the market is ahead.",
        "explainFr": "« Kẽng susi » = va tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Kẽng susi!"
        }
      },
      {
        "id": "mo-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"Lekolle\" mean?",
        "questionFr": "Que veut dire « Lekolle » ?",
        "correctAnswer": "School",
        "options": [
          "Market",
          "Chair",
          "Left",
          "School"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Marché",
          "Chaise",
          "Gauche",
          "École"
        ],
        "explain": "\"Lekolle\" comes from French \"l'école\".",
        "explainFr": "« Lekolle » vient du français « l'école »."
      },
      {
        "id": "mo-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"Rɩtgo\" mean?",
        "questionFr": "Que veut dire « Rɩtgo » ?",
        "correctAnswer": "Right",
        "options": [
          "Chair",
          "Right",
          "Market",
          "Go straight"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Chaise",
          "Droite",
          "Marché",
          "Va tout droit"
        ],
        "explain": "\"Gõdg rɩtgo\" = turn right.",
        "explainFr": "« Gõdg rɩtgo » = tourne à droite."
      },
      {
        "id": "mo-l4-q6",
        "type": "multiple-choice",
        "question": "Show Noaga the way. Tap the road.",
        "questionFr": "Montre le chemin à Noaga. Touche la route.",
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
        "explain": "\"Gõdg rɩtgo\" = turn to the right: the school.",
        "explainFr": "« Gõdg rɩtgo » = tourne à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "Gõdg rɩtgo!"
        }
      },
      {
        "id": "mo-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"Goabga\" mean?",
        "questionFr": "Que veut dire « Goabga » ?",
        "correctAnswer": "Left",
        "options": [
          "Chair",
          "Left",
          "Market",
          "School"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Chaise",
          "Gauche",
          "Marché",
          "École"
        ],
        "explain": "\"Gõdg goabga\" = turn left.",
        "explainFr": "« Gõdg goabga » = tourne à gauche."
      },
      {
        "id": "mo-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"Kẽng susi\" mean?",
        "questionFr": "Que veut dire « Kẽng susi » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Box, chest",
          "Go straight",
          "School",
          "Left"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Boîte, coffre",
          "Va tout droit",
          "École",
          "Gauche"
        ],
        "explain": "\"Kẽng\" = go, \"susi\" = straight: go straight on.",
        "explainFr": "« Kẽng » = va, « susi » = tout droit."
      },
      {
        "id": "mo-l4-q9",
        "type": "multiple-choice",
        "question": "Show Noaga the way. Tap the road.",
        "questionFr": "Montre le chemin à Noaga. Touche la route.",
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
        "explain": "\"Gõdg goabga\" = turn to the left: home.",
        "explainFr": "« Gõdg goabga » = tourne à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Gõdg goabga!"
        }
      },
      {
        "id": "mo-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"Goeele\" mean?",
        "questionFr": "Que veut dire « Goeele » ?",
        "correctAnswer": "Chair",
        "options": [
          "Right",
          "School",
          "Chair",
          "Market"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Droite",
          "École",
          "Chaise",
          "Marché"
        ],
        "explain": "\"Goeele\" = Chair.",
        "explainFr": "« Goeele » = Chaise."
      },
      {
        "id": "mo-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"Boata\" mean?",
        "questionFr": "Que veut dire « Boata » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Left",
          "Market",
          "Box, chest",
          "Right"
        ],
        "correctAnswerFr": "Boîte, coffre",
        "optionsFr": [
          "Gauche",
          "Marché",
          "Boîte, coffre",
          "Droite"
        ],
        "explain": "\"Boata\" = Box, chest.",
        "explainFr": "« Boata » = Boîte, coffre."
      },
      {
        "id": "mo-l4-q12",
        "type": "multiple-choice",
        "question": "Show Noaga the way. Tap the road.",
        "questionFr": "Montre le chemin à Noaga. Touche la route.",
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
        "explain": "\"Lebg n kuili\" = go back home (lebg = go back).",
        "explainFr": "« Lebg n kuili » = retourne à la maison (lebg = retourne).",
        "place": {
          "kind": "road",
          "line": "Lebg n kuili!"
        }
      },
      {
        "id": "mo-l4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Mooré?",
        "questionFr": "Comment dit-on « Marché » en mooré ?",
        "correctAnswer": "Raaga",
        "options": [
          "Goabga",
          "Lekolle",
          "Raaga",
          "Rɩtgo"
        ],
        "explain": "\"Raaga\" = Market.",
        "explainFr": "« Raaga » = Marché."
      },
      {
        "id": "mo-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Mooré?",
        "questionFr": "Comment dit-on « Droite » en mooré ?",
        "correctAnswer": "Rɩtgo",
        "options": [
          "Lekolle",
          "Kẽng susi",
          "Boata",
          "Rɩtgo"
        ],
        "explain": "\"Gõdg rɩtgo\" = turn right.",
        "explainFr": "« Gõdg rɩtgo » = tourne à droite."
      },
      {
        "id": "mo-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Noaga says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Noaga. Touche où va le ballon.",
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
        "explain": "\"Zugu\" = on top: goeelã zugu = on the chair. (ning = put, ballã = the ball)",
        "explainFr": "« Zugu » = dessus : goeelã zugu = sur la chaise. (ning = mets, ballã = le ballon)",
        "place": {
          "kind": "ball",
          "line": "Ning ballã goeelã zugu!"
        }
      },
      {
        "id": "mo-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Mooré?",
        "questionFr": "Comment dit-on « Gauche » en mooré ?",
        "correctAnswer": "Goabga",
        "options": [
          "Goabga",
          "Rɩtgo",
          "Lekolle",
          "Boata"
        ],
        "explain": "\"Gõdg goabga\" = turn left.",
        "explainFr": "« Gõdg goabga » = tourne à gauche."
      },
      {
        "id": "mo-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Noaga says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Noaga. Touche où va le ballon.",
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
        "explain": "\"Tẽngre\" = under.",
        "explainFr": "« Tẽngre » = sous.",
        "place": {
          "kind": "ball",
          "line": "Ning ballã goeelã tẽngre!"
        }
      },
      {
        "id": "mo-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Mooré?",
        "questionFr": "Comment dit-on « École » en mooré ?",
        "correctAnswer": "Lekolle",
        "options": [
          "Lekolle",
          "Kẽng susi",
          "Goabga",
          "Boata"
        ],
        "explain": "\"Lekolle\" comes from French \"l'école\".",
        "explainFr": "« Lekolle » vient du français « l'école »."
      },
      {
        "id": "mo-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Noaga says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Noaga. Touche où va le ballon.",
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
        "explain": "\"Pʋgẽ\" = inside: boatã pʋgẽ = in the box.",
        "explainFr": "« Pʋgẽ » = dedans : boatã pʋgẽ = dans la boîte.",
        "place": {
          "kind": "ball",
          "line": "Ning ballã boatã pʋgẽ!"
        }
      },
      {
        "id": "mo-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Noaga says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Noaga. Touche où va le ballon.",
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
        "explain": "\"Saeegẽ\" = beside, near.",
        "explainFr": "« Saeegẽ » = à côté, près.",
        "place": {
          "kind": "ball",
          "line": "Ning ballã goeelã saeegẽ!"
        }
      }
    ]
  },
  {
    "id": "mo-lesson-5",
    "stageId": "moore-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-l5-q1",
        "type": "multiple-choice",
        "question": "What does \"Fo yʋʋr la bõe?\" mean?",
        "questionFr": "Que veut dire « Fo yʋʋr la bõe? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "Yes, thank you (a man answers)",
          "What is your name?",
          "I am fine"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Oui, merci (réponse d'un homme)",
          "Comment tu t'appelles ?",
          "Ça va bien"
        ],
        "explain": "\"Fo\" = your, \"yʋʋr\" = name, \"bõe\" = what: your name is what?",
        "explainFr": "« Fo » = ton, « yʋʋr » = nom, « bõe » = quoi : ton nom est quoi ?"
      },
      {
        "id": "mo-l5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Yes, thank you (a man answers)\" in Mooré?",
        "questionFr": "Comment dit-on « Oui, merci (réponse d'un homme) » en mooré ?",
        "correctAnswer": "Naaba",
        "options": [
          "Ne y yibeoogo",
          "Laafɩ bala",
          "Ẽyyn",
          "Naaba"
        ],
        "explain": "A man answers a greeting with \"Naaba\", a woman with \"Ẽyyn\": both mean yes, thank you, I greet you too.",
        "explainFr": "Un homme répond à une salutation par « Naaba », une femme par « Ẽyyn » : oui, merci, je te salue aussi."
      },
      {
        "id": "mo-l5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Room, house\" in Mooré?",
        "questionFr": "Comment dit-on « Chambre, case » en mooré ?",
        "correctAnswer": "Roogo",
        "options": [
          "Roogo",
          "Bugum",
          "Pag kʋɩlengã",
          "Fɩtla"
        ],
        "explain": "\"Roogo\" = Room, house.",
        "explainFr": "« Roogo » = Chambre, case."
      },
      {
        "id": "mo-l5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"not\" with a Mooré verb?",
        "questionFr": "Comment dit-on « ne ... pas » avec un verbe mooré ?",
        "correctAnswer": "Put ka before the verb and ye at the end",
        "options": [
          "Put ka before the verb and ye at the end",
          "Put ka after the verb",
          "Say it louder",
          "Change nothing"
        ],
        "correctAnswerFr": "Mettre ka avant le verbe et ye à la fin",
        "optionsFr": [
          "Mettre ka avant le verbe et ye à la fin",
          "Mettre ka après le verbe",
          "Le dire plus fort",
          "Ne rien changer"
        ],
        "explain": "\"Mam wʋmame\" = I understand, \"Mam ka wʋmd ye\" = I do not understand.",
        "explainFr": "« Mam wʋmame » = je comprends, « Mam ka wʋmd ye » = je ne comprends pas."
      },
      {
        "id": "mo-l5-q5",
        "type": "multiple-choice",
        "question": "Which word means \"stand up\"?",
        "questionFr": "Quel mot veut dire « lève-toi » ?",
        "correctAnswer": "Yik",
        "options": [
          "Yik",
          "Pak",
          "Pag",
          "Widg"
        ]
      },
      {
        "id": "mo-l5-q6",
        "type": "multiple-choice",
        "question": "What does \"Ne y yibeoogo\" mean?",
        "questionFr": "Que veut dire « Ne y yibeoogo » ?",
        "correctAnswer": "Good morning",
        "options": [
          "Good morning",
          "What is your name?",
          "Yes, thank you (a man answers)",
          "Thank you"
        ],
        "correctAnswerFr": "Bonjour (le matin)",
        "optionsFr": [
          "Bonjour (le matin)",
          "Comment tu t'appelles ?",
          "Oui, merci (réponse d'un homme)",
          "Merci"
        ],
        "explain": "\"Ne y yibeoogo\" = with you and the morning: good morning, to anyone.",
        "explainFr": "« Ne y yibeoogo » = avec vous et le matin : bonjour, à tout le monde."
      },
      {
        "id": "mo-l5-q7",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Widg bugmã\" = switch on the light.",
        "explainFr": "« Widg bugmã » = allume la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Widg bugmã."
        }
      },
      {
        "id": "mo-l5-q8",
        "type": "multiple-choice",
        "question": "Do what Noaga says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Noaga. Touche où va le ballon.",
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
        "explain": "\"Saeegẽ\" = beside, near.",
        "explainFr": "« Saeegẽ » = à côté, près.",
        "place": {
          "kind": "ball",
          "line": "Ning ballã goeelã saeegẽ!"
        }
      },
      {
        "id": "mo-l5-q9",
        "type": "multiple-choice",
        "question": "What does \"Roogo\" mean?",
        "questionFr": "Que veut dire « Roogo » ?",
        "correctAnswer": "Room, house",
        "options": [
          "Room, house",
          "Close the door",
          "Lamp",
          "Open"
        ],
        "correctAnswerFr": "Chambre, case",
        "optionsFr": [
          "Chambre, case",
          "Ferme la porte",
          "Lampe",
          "Ouvre"
        ],
        "explain": "\"Roogo\" = Room, house.",
        "explainFr": "« Roogo » = Chambre, case."
      },
      {
        "id": "mo-l5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Mooré?",
        "questionFr": "Comment dit-on « École » en mooré ?",
        "correctAnswer": "Lekolle",
        "options": [
          "Lekolle",
          "Kẽng susi",
          "Goabga",
          "Boata"
        ],
        "explain": "\"Lekolle\" comes from French \"l'école\".",
        "explainFr": "« Lekolle » vient du français « l'école »."
      },
      {
        "id": "mo-l5-q11",
        "type": "multiple-choice",
        "question": "What does \"Raaga\" mean?",
        "questionFr": "Que veut dire « Raaga » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Left",
          "School",
          "Go straight"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Gauche",
          "École",
          "Va tout droit"
        ],
        "explain": "\"Raaga\" = Market.",
        "explainFr": "« Raaga » = Marché."
      },
      {
        "id": "mo-l5-q12",
        "type": "multiple-choice",
        "question": "Noaga explains, and now you understand. What do you say?",
        "questionFr": "Noaga explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Mam wʋmame",
        "options": [
          "Mam wʋmame",
          "Mam ka wʋmd ye",
          "Maneg n togs",
          "Ne y yibeoogo"
        ]
      },
      {
        "id": "mo-l5-q13",
        "type": "multiple-choice",
        "question": "In \"Mam wʋmame\", what does \"mam\" mean?",
        "questionFr": "Dans « Mam wʋmame », que veut dire « mam » ?",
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
        "explain": "\"Mam\" = I (short form \"m\"); \"fo\" = you (short form \"f\").",
        "explainFr": "« Mam » = je (forme courte « m ») ; « fo » = tu (forme courte « f »)."
      },
      {
        "id": "mo-l5-q14",
        "type": "multiple-choice",
        "question": "What does \"Yik\" mean?",
        "questionFr": "Que veut dire « Yik » ?",
        "correctAnswer": "Stand up",
        "options": [
          "It is good",
          "Stand up",
          "Say it again",
          "Slowly"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "C'est bien",
          "Lève-toi",
          "Répète",
          "Doucement"
        ],
        "explain": "\"Yik\" = Stand up.",
        "explainFr": "« Yik » = Lève-toi."
      },
      {
        "id": "mo-l5-q15",
        "type": "multiple-choice",
        "question": "What does \"Pag kʋɩlengã\" mean?",
        "questionFr": "Que veut dire « Pag kʋɩlengã » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Put out the light",
          "Close the door",
          "Open",
          "Switch on, light"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "Éteins la lumière",
          "Ferme la porte",
          "Ouvre",
          "Allume"
        ],
        "explain": "\"Pag\" = close; \"kʋɩlengã\" = the door. The ending \"-ã\" = the.",
        "explainFr": "« Pag » = ferme ; « kʋɩlengã » = la porte. La terminaison « -ã » = le, la."
      },
      {
        "id": "mo-l5-q16",
        "type": "multiple-choice",
        "question": "What does \"Lekolle\" mean?",
        "questionFr": "Que veut dire « Lekolle » ?",
        "correctAnswer": "School",
        "options": [
          "Market",
          "Chair",
          "Left",
          "School"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Marché",
          "Chaise",
          "Gauche",
          "École"
        ],
        "explain": "\"Lekolle\" comes from French \"l'école\".",
        "explainFr": "« Lekolle » vient du français « l'école »."
      },
      {
        "id": "mo-l5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning\" in Mooré?",
        "questionFr": "Comment dit-on « Bonjour (le matin) » en mooré ?",
        "correctAnswer": "Ne y yibeoogo",
        "options": [
          "Barka",
          "Naaba",
          "Ne y yibeoogo",
          "Laafɩ bala"
        ],
        "explain": "\"Ne y yibeoogo\" = with you and the morning: good morning, to anyone.",
        "explainFr": "« Ne y yibeoogo » = avec vous et le matin : bonjour, à tout le monde."
      },
      {
        "id": "mo-l5-q18",
        "type": "multiple-choice",
        "question": "What does \"Laafɩ bee?\" mean?",
        "questionFr": "Que veut dire « Laafɩ bee? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "Thank you",
          "Name",
          "How are you?",
          "Yes, thank you (a man answers)"
        ],
        "correctAnswerFr": "Ça va ?",
        "optionsFr": [
          "Merci",
          "Nom",
          "Ça va ?",
          "Oui, merci (réponse d'un homme)"
        ],
        "explain": "\"Laafɩ\" = health, peace; \"bee\" = is there: is there peace? How are you?",
        "explainFr": "« Laafɩ » = santé, paix ; « bee » = il y a : y a-t-il la paix ? Ça va ?"
      },
      {
        "id": "mo-l5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Mooré?",
        "questionFr": "Comment dit-on « Ouvre » en mooré ?",
        "correctAnswer": "Pak",
        "options": [
          "Roogo",
          "Kiis bugmã",
          "Fɩtla",
          "Pak"
        ],
        "explain": "\"Pak\" = open! Mooré commands are the bare verb.",
        "explainFr": "« Pak » = ouvre ! Les ordres en mooré sont le verbe tout seul."
      },
      {
        "id": "mo-l5-q20",
        "type": "multiple-choice",
        "question": "What does \"Goeele\" mean?",
        "questionFr": "Que veut dire « Goeele » ?",
        "correctAnswer": "Chair",
        "options": [
          "Right",
          "School",
          "Chair",
          "Market"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Droite",
          "École",
          "Chaise",
          "Marché"
        ],
        "explain": "\"Goeele\" = Chair.",
        "explainFr": "« Goeele » = Chaise."
      }
    ]
  },
  {
    "id": "mo-lesson-6",
    "stageId": "moore-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ne y yibeoogo! A day in the town",
    "titleFr": "Ne y yibeoogo ! Une journée en ville",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Noaga greets you. What does he say?",
        "questionFr": "7 h du matin. Noaga te salue. Que dit-il ?",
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
        "explain": "\"Ne y yibeoogo\" = good morning (yibeoogo = the morning). You answer \"Naaba!\" (a boy) or \"Ẽyyn!\" (a girl).",
        "explainFr": "« Ne y yibeoogo » = bonjour (yibeoogo = le matin). Tu réponds « Naaba ! » (un garçon) ou « Ẽyyn ! » (une fille).",
        "talk": {
          "who": "ugo",
          "line": "Ne y yibeoogo!",
          "wave": true,
          "reply": "Naaba!"
        }
      },
      {
        "id": "mo-l6-q2",
        "type": "multiple-choice",
        "question": "What does \"Barka\" mean?",
        "questionFr": "Que veut dire « Barka » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Name",
          "Thank you",
          "Yes, thank you (a woman answers)",
          "I am fine"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Nom",
          "Merci",
          "Oui, merci (réponse d'une femme)",
          "Ça va bien"
        ],
        "explain": "\"Barka\" = thank you; \"Y barka\" = thank you (to you, politely).",
        "explainFr": "« Barka » = merci ; « Y barka » = merci (à vous, poliment)."
      },
      {
        "id": "mo-l6-q3",
        "type": "type-answer",
        "question": "Greet Noaga in the morning.",
        "questionFr": "Salue Noaga le matin.",
        "correctAnswer": "Ne y yibeoogo",
        "explain": "\"Ne y yibeoogo\" = good morning.",
        "explainFr": "« Ne y yibeoogo » = bonjour (le matin)."
      },
      {
        "id": "mo-l6-q4",
        "type": "multiple-choice",
        "question": "What does \"Goeele\" mean?",
        "questionFr": "Que veut dire « Goeele » ?",
        "correctAnswer": "Chair",
        "options": [
          "Right",
          "School",
          "Chair",
          "Market"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Droite",
          "École",
          "Chaise",
          "Marché"
        ],
        "explain": "\"Goeele\" = Chair.",
        "explainFr": "« Goeele » = Chaise."
      },
      {
        "id": "mo-l6-q5",
        "type": "multiple-choice",
        "question": "1 pm. Rasmata is back from the market. What does she say?",
        "questionFr": "13 h. Rasmata revient du marché. Que dit-elle ?",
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
        "explain": "\"Ne y wĩndga\" = good afternoon, the midday greeting (wĩndga = the sun, the day).",
        "explainFr": "« Ne y wĩndga » = bon après-midi, la salutation de midi (wĩndga = le soleil, le jour).",
        "talk": {
          "who": "ada",
          "line": "Ne y wĩndga!",
          "wave": true,
          "reply": "Ẽyyn!"
        }
      },
      {
        "id": "mo-l6-q6",
        "type": "multiple-choice",
        "question": "What does \"Kʋɩlenga\" mean?",
        "questionFr": "Que veut dire « Kʋɩlenga » ?",
        "correctAnswer": "Door",
        "options": [
          "Door",
          "Put out the light",
          "Open",
          "Room, house"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Porte",
          "Éteins la lumière",
          "Ouvre",
          "Chambre, case"
        ],
        "explain": "\"Kʋɩlenga\" = Door.",
        "explainFr": "« Kʋɩlenga » = Porte."
      },
      {
        "id": "mo-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Noaga at the well. What do you say?",
        "questionFr": "Tu bouscules Noaga au puits. Que dis-tu ?",
        "correctAnswer": "Maan-m sugri",
        "options": [
          "Maan-m sugri",
          "Ne y yibeoogo",
          "N-ye",
          "D kẽnge"
        ],
        "explain": "\"Maan-m sugri\" = forgive me, excuse me: for your own mistake.",
        "explainFr": "« Maan-m sugri » = pardonne-moi, excuse-moi : pour ta propre erreur."
      },
      {
        "id": "mo-l6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning\" in Mooré?",
        "questionFr": "Comment dit-on « Bonjour (le matin) » en mooré ?",
        "correctAnswer": "Ne y yibeoogo",
        "options": [
          "Barka",
          "Naaba",
          "Ne y yibeoogo",
          "Laafɩ bala"
        ],
        "explain": "\"Ne y yibeoogo\" = with you and the morning: good morning, to anyone.",
        "explainFr": "« Ne y yibeoogo » = avec vous et le matin : bonjour, à tout le monde."
      },
      {
        "id": "mo-l6-q9",
        "type": "multiple-choice",
        "question": "Rasmata is thirsty. What does she ask?",
        "questionFr": "Rasmata a soif. Que demande-t-elle ?",
        "correctAnswer": "Give me water to drink",
        "options": [
          "Give me water to drink",
          "Where is the water?",
          "Thank you for the water",
          "I am going home"
        ],
        "correctAnswerFr": "Donne-moi de l'eau à boire",
        "optionsFr": [
          "Donne-moi de l'eau à boire",
          "Où est l'eau ?",
          "Merci pour l'eau",
          "Je rentre à la maison"
        ],
        "explain": "\"Kõ-m koom tɩ m yũ\": kõ-m = give me, koom = water, tɩ m yũ = so that I drink.",
        "explainFr": "« Kõ-m koom tɩ m yũ » : kõ-m = donne-moi, koom = eau, tɩ m yũ = pour que je boive.",
        "talk": {
          "who": "ada",
          "line": "Kõ-m koom tɩ m yũ.",
          "reply": "Barka!"
        }
      },
      {
        "id": "mo-l6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Yes, thank you (a man answers)\" in Mooré?",
        "questionFr": "Comment dit-on « Oui, merci (réponse d'un homme) » en mooré ?",
        "correctAnswer": "Naaba",
        "options": [
          "Ne y yibeoogo",
          "Laafɩ bala",
          "Ẽyyn",
          "Naaba"
        ],
        "explain": "A man answers a greeting with \"Naaba\", a woman with \"Ẽyyn\": both mean yes, thank you, I greet you too.",
        "explainFr": "Un homme répond à une salutation par « Naaba », une femme par « Ẽyyn » : oui, merci, je te salue aussi."
      },
      {
        "id": "mo-l6-q11",
        "type": "type-answer",
        "question": "Rasmata shares her peanuts with you. Type thank you.",
        "questionFr": "Rasmata partage ses arachides avec toi. Écris merci.",
        "correctAnswer": "Barka",
        "explain": "\"Barka\" = thank you; \"Y barka\" = thank you (politely).",
        "explainFr": "« Barka » = merci."
      },
      {
        "id": "mo-l6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Mooré?",
        "questionFr": "Comment dit-on « Gauche » en mooré ?",
        "correctAnswer": "Goabga",
        "options": [
          "Goabga",
          "Rɩtgo",
          "Lekolle",
          "Boata"
        ],
        "explain": "\"Gõdg goabga\" = turn left.",
        "explainFr": "« Gõdg goabga » = tourne à gauche."
      },
      {
        "id": "mo-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Yaaba Kulga, the grandfather, greets you. What does he say?",
        "questionFr": "18 h. Yaaba Kulga, le grand-père, te salue. Que dit-il ?",
        "correctAnswer": "Good evening! How are you?",
        "options": [
          "Good evening! How are you?",
          "Good night, my friend",
          "Thank you, my father",
          "Welcome to my house"
        ],
        "correctAnswerFr": "Bonsoir ! Ça va ?",
        "optionsFr": [
          "Bonsoir ! Ça va ?",
          "Bonne nuit, mon ami",
          "Merci, mon père",
          "Bienvenue chez moi"
        ],
        "explain": "\"Ne y zaabre! Laafɩ bee?\" = good evening, how are you? You answer \"Laafɩ bala, Yaaba!\"",
        "explainFr": "« Ne y zaabre ! Laafɩ bee ? » = bonsoir, ça va ? Tu réponds « Laafɩ bala, Yaaba ! »",
        "talk": {
          "who": "elder",
          "line": "Ne y zaabre! Laafɩ bee?",
          "wave": true,
          "reply": "Laafɩ bala, Yaaba!"
        }
      },
      {
        "id": "mo-l6-q14",
        "type": "multiple-choice",
        "question": "What does \"Ne y yibeoogo\" mean?",
        "questionFr": "Que veut dire « Ne y yibeoogo » ?",
        "correctAnswer": "Good morning",
        "options": [
          "Good morning",
          "What is your name?",
          "Yes, thank you (a man answers)",
          "Thank you"
        ],
        "correctAnswerFr": "Bonjour (le matin)",
        "optionsFr": [
          "Bonjour (le matin)",
          "Comment tu t'appelles ?",
          "Oui, merci (réponse d'un homme)",
          "Merci"
        ],
        "explain": "\"Ne y yibeoogo\" = with you and the morning: good morning, to anyone.",
        "explainFr": "« Ne y yibeoogo » = avec vous et le matin : bonjour, à tout le monde."
      },
      {
        "id": "mo-l6-q15",
        "type": "multiple-choice",
        "question": "9 pm. You meet Noaga in the dark street. What do you say?",
        "questionFr": "21 h. Tu croises Noaga dans la rue sombre. Que dis-tu ?",
        "correctAnswer": "Ne y yʋngo",
        "options": [
          "Ne y yibeoogo",
          "Ne y wĩndga",
          "Ne y zaabre",
          "Ne y yʋngo"
        ],
        "explain": "Ne y yibeoogo = morning, Ne y wĩndga = midday, Ne y zaabre = afternoon to evening, Ne y yʋngo = at night (yʋngo = the night).",
        "explainFr": "Ne y yibeoogo = le matin, Ne y wĩndga = à midi, Ne y zaabre = l'après-midi et le soir, Ne y yʋngo = la nuit (yʋngo = la nuit)."
      },
      {
        "id": "mo-l6-q16",
        "type": "multiple-choice",
        "question": "What does \"Pag kʋɩlengã\" mean?",
        "questionFr": "Que veut dire « Pag kʋɩlengã » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Put out the light",
          "Close the door",
          "Open",
          "Switch on, light"
        ],
        "correctAnswerFr": "Ferme la porte",
        "optionsFr": [
          "Éteins la lumière",
          "Ferme la porte",
          "Ouvre",
          "Allume"
        ],
        "explain": "\"Pag\" = close; \"kʋɩlengã\" = the door. The ending \"-ã\" = the.",
        "explainFr": "« Pag » = ferme ; « kʋɩlengã » = la porte. La terminaison « -ã » = le, la."
      },
      {
        "id": "mo-l6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Yes, thank you (a woman answers)\" in Mooré?",
        "questionFr": "Comment dit-on « Oui, merci (réponse d'une femme) » en mooré ?",
        "correctAnswer": "Ẽyyn",
        "options": [
          "Yʋʋre",
          "Ẽyyn",
          "Naaba",
          "Barka"
        ],
        "explain": "A man answers a greeting with \"Naaba\", a woman with \"Ẽyyn\": both mean yes, thank you, I greet you too.",
        "explainFr": "Un homme répond à une salutation par « Naaba », une femme par « Ẽyyn » : oui, merci, je te salue aussi."
      },
      {
        "id": "mo-l6-q18",
        "type": "multiple-choice",
        "question": "Rasmata goes home to sleep: \"Wẽnd na gãneg-y bãane!\" What does she say?",
        "questionFr": "Rasmata rentre dormir : « Wẽnd na gãneg-y bãane ! » Que dit-elle ?",
        "correctAnswer": "Good night (sleep in peace)",
        "options": [
          "Good night (sleep in peace)",
          "Good morning",
          "Come here",
          "Sit down"
        ],
        "correctAnswerFr": "Bonne nuit (dors en paix)",
        "optionsFr": [
          "Bonne nuit (dors en paix)",
          "Bonjour",
          "Viens ici",
          "Assieds-toi"
        ],
        "explain": "\"Wẽnd na gãneg-y bãane\" = may God lay you down in peace: good night, said when going to bed.",
        "explainFr": "« Wẽnd na gãneg-y bãane » = que Dieu vous couche en paix : bonne nuit, au coucher.",
        "talk": {
          "who": "ada",
          "line": "Wẽnd na gãneg-y bãane!",
          "wave": true,
          "reply": "Ẽyyn!"
        }
      },
      {
        "id": "mo-l6-q19",
        "type": "multiple-choice",
        "question": "What does \"Boata\" mean?",
        "questionFr": "Que veut dire « Boata » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Left",
          "Market",
          "Box, chest",
          "Right"
        ],
        "correctAnswerFr": "Boîte, coffre",
        "optionsFr": [
          "Gauche",
          "Marché",
          "Boîte, coffre",
          "Droite"
        ],
        "explain": "\"Boata\" = Box, chest.",
        "explainFr": "« Boata » = Boîte, coffre."
      },
      {
        "id": "mo-l6-q20",
        "type": "multiple-choice",
        "question": "Rasmata says \"Wẽnd na kõ-d bilfu.\" What does it mean?",
        "questionFr": "Rasmata dit « Wẽnd na kõ-d bilfu. » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "See you soon",
        "options": [
          "See you soon",
          "Good morning",
          "Come here",
          "Sit down"
        ],
        "correctAnswerFr": "À bientôt",
        "optionsFr": [
          "À bientôt",
          "Bonjour",
          "Viens ici",
          "Assieds-toi"
        ],
        "explain": "\"Wẽnd na kõ-d bilfu\" = may God give us a little (time): see you soon.",
        "explainFr": "« Wẽnd na kõ-d bilfu » = que Dieu nous donne un peu (de temps) : à bientôt.",
        "talk": {
          "who": "ada",
          "line": "Wẽnd na kõ-d bilfu!",
          "wave": true,
          "reply": "N-ye!"
        }
      }
    ]
  },
  {
    "id": "mo-lesson-7",
    "stageId": "moore-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Yaaba Kulga's test",
    "titleFr": "L'épreuve de Yaaba Kulga",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-l7-q1",
        "type": "type-answer",
        "question": "The grandfather tests you. Tell him YOUR name: \"Mam yʋʋr la a…\"",
        "questionFr": "Le grand-père te met à l'épreuve. Dis-lui TON prénom : « Mam yʋʋr la a… »",
        "correctAnswer": "Mam yʋʋr la a …",
        "explain": "Mam yʋʋr la a… = My name is …",
        "explainFr": "Mam yʋʋr la a… = Je m'appelle …",
        "acceptPrefix": "Mam yʋʋr la a",
        "talk": {
          "who": "elder",
          "line": "Ne y yibeoogo! Fo yʋʋr la bõe?",
          "wave": true,
          "reply": "Yaa sõama, {name}!"
        }
      },
      {
        "id": "mo-l7-m1",
        "type": "multiple-choice",
        "question": "What does \"Kʋɩlenga\" mean?",
        "questionFr": "Que veut dire « Kʋɩlenga » ?",
        "correctAnswer": "Door",
        "options": [
          "Door",
          "Put out the light",
          "Open",
          "Room, house"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Porte",
          "Éteins la lumière",
          "Ouvre",
          "Chambre, case"
        ],
        "explain": "\"Kʋɩlenga\" = Door.",
        "explainFr": "« Kʋɩlenga » = Porte."
      },
      {
        "id": "mo-l7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Yes, thank you (a man answers)\" in Mooré?",
        "questionFr": "Comment dit-on « Oui, merci (réponse d'un homme) » en mooré ?",
        "correctAnswer": "Naaba",
        "options": [
          "Ne y yibeoogo",
          "Laafɩ bala",
          "Ẽyyn",
          "Naaba"
        ],
        "explain": "A man answers a greeting with \"Naaba\", a woman with \"Ẽyyn\": both mean yes, thank you, I greet you too.",
        "explainFr": "Un homme répond à une salutation par « Naaba », une femme par « Ẽyyn » : oui, merci, je te salue aussi."
      },
      {
        "id": "mo-l7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Mooré?",
        "questionFr": "Comment dit-on « Ferme la porte » en mooré ?",
        "correctAnswer": "Pag kʋɩlengã",
        "options": [
          "Pag kʋɩlengã",
          "Kiis bugmã",
          "Fɩtla",
          "Roogo"
        ],
        "explain": "\"Pag\" = close; \"kʋɩlengã\" = the door. The ending \"-ã\" = the.",
        "explainFr": "« Pag » = ferme ; « kʋɩlengã » = la porte. La terminaison « -ã » = le, la."
      },
      {
        "id": "mo-l7-m4",
        "type": "multiple-choice",
        "question": "What does \"Barka\" mean?",
        "questionFr": "Que veut dire « Barka » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Name",
          "Thank you",
          "Yes, thank you (a woman answers)",
          "I am fine"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Nom",
          "Merci",
          "Oui, merci (réponse d'une femme)",
          "Ça va bien"
        ],
        "explain": "\"Barka\" = thank you; \"Y barka\" = thank you (to you, politely).",
        "explainFr": "« Barka » = merci ; « Y barka » = merci (à vous, poliment)."
      },
      {
        "id": "mo-l7-m5",
        "type": "multiple-choice",
        "question": "9 pm. You meet Noaga in the dark street. What do you say?",
        "questionFr": "21 h. Tu croises Noaga dans la rue sombre. Que dis-tu ?",
        "correctAnswer": "Ne y yʋngo",
        "options": [
          "Ne y yibeoogo",
          "Ne y wĩndga",
          "Ne y zaabre",
          "Ne y yʋngo"
        ],
        "explain": "Ne y yibeoogo = morning, Ne y wĩndga = midday, Ne y zaabre = afternoon to evening, Ne y yʋngo = at night (yʋngo = the night).",
        "explainFr": "Ne y yibeoogo = le matin, Ne y wĩndga = à midi, Ne y zaabre = l'après-midi et le soir, Ne y yʋngo = la nuit (yʋngo = la nuit)."
      },
      {
        "id": "mo-l7-m6",
        "type": "multiple-choice",
        "question": "What does \"Kẽng susi\" mean?",
        "questionFr": "Que veut dire « Kẽng susi » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Box, chest",
          "Go straight",
          "School",
          "Left"
        ],
        "correctAnswerFr": "Va tout droit",
        "optionsFr": [
          "Boîte, coffre",
          "Va tout droit",
          "École",
          "Gauche"
        ],
        "explain": "\"Kẽng\" = go, \"susi\" = straight: go straight on.",
        "explainFr": "« Kẽng » = va, « susi » = tout droit."
      },
      {
        "id": "mo-l7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Mooré?",
        "questionFr": "Comment dit-on « Ouvre » en mooré ?",
        "correctAnswer": "Pak",
        "options": [
          "Roogo",
          "Kiis bugmã",
          "Fɩtla",
          "Pak"
        ],
        "explain": "\"Pak\" = open! Mooré commands are the bare verb.",
        "explainFr": "« Pak » = ouvre ! Les ordres en mooré sont le verbe tout seul."
      },
      {
        "id": "mo-l7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Mooré?",
        "questionFr": "Comment dit-on « Droite » en mooré ?",
        "correctAnswer": "Rɩtgo",
        "options": [
          "Lekolle",
          "Kẽng susi",
          "Boata",
          "Rɩtgo"
        ],
        "explain": "\"Gõdg rɩtgo\" = turn right.",
        "explainFr": "« Gõdg rɩtgo » = tourne à droite."
      },
      {
        "id": "mo-l7-m9",
        "type": "multiple-choice",
        "question": "What does \"Bilf-bilfu\" mean?",
        "questionFr": "Que veut dire « Bilf-bilfu » ?",
        "correctAnswer": "Slowly",
        "options": [
          "It is good",
          "Say it again",
          "Milk",
          "Slowly"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "C'est bien",
          "Répète",
          "Lait",
          "Doucement"
        ],
        "explain": "\"Bilf-bilfu\" = Slowly.",
        "explainFr": "« Bilf-bilfu » = Doucement."
      },
      {
        "id": "mo-l7-m10",
        "type": "multiple-choice",
        "question": "What does \"Yaa sõama\" mean?",
        "questionFr": "Que veut dire « Yaa sõama » ?",
        "correctAnswer": "It is good",
        "options": [
          "It is good",
          "I understand",
          "Slowly",
          "Water"
        ],
        "correctAnswerFr": "C'est bien",
        "optionsFr": [
          "C'est bien",
          "Je comprends",
          "Doucement",
          "Eau"
        ],
        "explain": "\"Yaa\" = it is, \"sõama\" = good, well. \"õ\" is a nasal o, as in French \"bon\".",
        "explainFr": "« Yaa » = c'est, « sõama » = bien. « õ » est un o nasal, comme dans « bon »."
      },
      {
        "id": "mo-l7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Mooré?",
        "questionFr": "Comment dit-on « Je comprends » en mooré ?",
        "correctAnswer": "Mam wʋmame",
        "options": [
          "Mam wʋmame",
          "Yaa sõama",
          "Bĩisim",
          "Bilf-bilfu"
        ],
        "explain": "\"Wʋm\" = hear, understand; \"mam wʋmame\" = I have heard: I understand.",
        "explainFr": "« Wʋm » = entendre, comprendre ; « mam wʋmame » = j'ai entendu : je comprends."
      },
      {
        "id": "mo-l7-m12",
        "type": "multiple-choice",
        "question": "What does \"Yʋʋre\" mean?",
        "questionFr": "Que veut dire « Yʋʋre » ?",
        "correctAnswer": "Name",
        "options": [
          "I am fine",
          "Thank you",
          "Good morning",
          "Name"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Ça va bien",
          "Merci",
          "Bonjour (le matin)",
          "Nom"
        ],
        "explain": "\"Yʋʋre\" = Name.",
        "explainFr": "« Yʋʋre » = Nom."
      },
      {
        "id": "mo-l7-m13",
        "type": "multiple-choice",
        "question": "How is \"ʋ\" said, as in \"wʋm\" (hear)?",
        "questionFr": "Comment se dit « ʋ », comme dans « wʋm » (entendre) ?",
        "correctAnswer": "Between u and o",
        "options": [
          "Between u and o",
          "Like the v in van",
          "Like \"y\"",
          "It is silent"
        ],
        "correctAnswerFr": "Entre u et o",
        "optionsFr": [
          "Entre u et o",
          "Comme le v de « vélo »",
          "Comme « y »",
          "Il est muet"
        ],
        "explain": "ʋ = an open u, between u and o (as in \"put\"). ɩ = an open i, between i and e (as in \"bit\"). ɛ = the e of \"bed\".",
        "explainFr": "ʋ = un u ouvert, entre u et o. ɩ = un i ouvert, entre i et é. ɛ = le è de « mère »."
      },
      {
        "id": "mo-l7-m14",
        "type": "multiple-choice",
        "question": "What does \"Fo yʋʋr la bõe?\" mean?",
        "questionFr": "Que veut dire « Fo yʋʋr la bõe? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Name",
          "Yes, thank you (a man answers)",
          "What is your name?",
          "I am fine"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Nom",
          "Oui, merci (réponse d'un homme)",
          "Comment tu t'appelles ?",
          "Ça va bien"
        ],
        "explain": "\"Fo\" = your, \"yʋʋr\" = name, \"bõe\" = what: your name is what?",
        "explainFr": "« Fo » = ton, « yʋʋr » = nom, « bõe » = quoi : ton nom est quoi ?"
      },
      {
        "id": "mo-l7-m15",
        "type": "multiple-choice",
        "question": "What does \"Bugum\" mean?",
        "questionFr": "Que veut dire « Bugum » ?",
        "correctAnswer": "Fire, light",
        "options": [
          "Fire, light",
          "Door",
          "Lamp",
          "Switch on, light"
        ],
        "correctAnswerFr": "Feu, lumière",
        "optionsFr": [
          "Feu, lumière",
          "Porte",
          "Lampe",
          "Allume"
        ],
        "explain": "\"Bugum\" = Fire, light.",
        "explainFr": "« Bugum » = Feu, lumière."
      },
      {
        "id": "mo-l7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Mooré?",
        "questionFr": "Comment dit-on « Marché » en mooré ?",
        "correctAnswer": "Raaga",
        "options": [
          "Goabga",
          "Lekolle",
          "Raaga",
          "Rɩtgo"
        ],
        "explain": "\"Raaga\" = Market.",
        "explainFr": "« Raaga » = Marché."
      },
      {
        "id": "mo-l7-m17",
        "type": "multiple-choice",
        "question": "What does \"Ne y yibeoogo\" mean?",
        "questionFr": "Que veut dire « Ne y yibeoogo » ?",
        "correctAnswer": "Good morning",
        "options": [
          "Good morning",
          "What is your name?",
          "Yes, thank you (a man answers)",
          "Thank you"
        ],
        "correctAnswerFr": "Bonjour (le matin)",
        "optionsFr": [
          "Bonjour (le matin)",
          "Comment tu t'appelles ?",
          "Oui, merci (réponse d'un homme)",
          "Merci"
        ],
        "explain": "\"Ne y yibeoogo\" = with you and the morning: good morning, to anyone.",
        "explainFr": "« Ne y yibeoogo » = avec vous et le matin : bonjour, à tout le monde."
      },
      {
        "id": "mo-l7-m18",
        "type": "multiple-choice",
        "question": "What does \"Boata\" mean?",
        "questionFr": "Que veut dire « Boata » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Left",
          "Market",
          "Box, chest",
          "Right"
        ],
        "correctAnswerFr": "Boîte, coffre",
        "optionsFr": [
          "Gauche",
          "Marché",
          "Boîte, coffre",
          "Droite"
        ],
        "explain": "\"Boata\" = Box, chest.",
        "explainFr": "« Boata » = Boîte, coffre."
      },
      {
        "id": "mo-l7-q20",
        "type": "multiple-choice",
        "question": "The grandfather is happy with you. What does \"Yaa sõama wʋsgo\" mean?",
        "questionFr": "Le grand-père est content. Que veut dire « Yaa sõama wʋsgo » ?",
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
        "explain": "\"Yaa sõama\" = it is good, \"wʋsgo\" = a lot. Now you are a child of the town: Tẽng biiga!",
        "explainFr": "« Yaa sõama » = c'est bien, « wʋsgo » = beaucoup. Te voilà enfant de la ville : Tẽng biiga !",
        "talk": {
          "who": "elder",
          "line": "Yaa sõama wʋsgo!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "mo-s1b-1",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Yibeoogo: the morning",
    "titleFr": "Yibeoogo : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn in the town. Noaga comes out of his house. What does he ask?",
        "questionFr": "L'aube en ville. Noaga sort de chez lui. Que demande-t-il ?",
        "correctAnswer": "How is your morning?",
        "options": [
          "How is your morning?",
          "Are you hungry?",
          "Where are you going?",
          "Who are you?"
        ],
        "correctAnswerFr": "Comment va ton matin ?",
        "optionsFr": [
          "Comment va ton matin ?",
          "Tu as faim ?",
          "Où vas-tu ?",
          "Qui es-tu ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ne y yibeoogo! Y yibeoog yaa laafɩ?",
          "wave": true,
          "reply": "Laafɩ bala!"
        }
      },
      {
        "id": "mo-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Yibeoogo\" mean?",
        "questionFr": "Que veut dire « Yibeoogo » ?",
        "correctAnswer": "Morning",
        "options": [
          "Yes",
          "Morning",
          "Very good",
          "Health, peace"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Oui",
          "Le matin",
          "Très bien",
          "Santé, paix"
        ],
        "explain": "\"Yibeoogo\" = Morning.",
        "explainFr": "« Yibeoogo » = Le matin."
      },
      {
        "id": "mo-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Y yibeoog yaa laafɩ?\" mean?",
        "questionFr": "Que veut dire « Y yibeoog yaa laafɩ? » ?",
        "correctAnswer": "How is your morning?",
        "options": [
          "Morning",
          "How is your morning?",
          "Very good",
          "No"
        ],
        "correctAnswerFr": "Comment va ton matin ?",
        "optionsFr": [
          "Le matin",
          "Comment va ton matin ?",
          "Très bien",
          "Non"
        ],
        "explain": "\"Y yibeoog yaa laafɩ?\" = is your morning peace? The morning \"how are you?\".",
        "explainFr": "« Y yibeoog yaa laafɩ ? » = ton matin est-il paisible ? Le « ça va ? » du matin."
      },
      {
        "id": "mo-s1b1-q4",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Yibeoog yaa\" = it is morning. Kiis bugmã = put out the light.",
        "explainFr": "« Yibeoog yaa » = c'est le matin. Kiis bugmã = éteins la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Yibeoog yaa. Kiis bugmã."
        }
      },
      {
        "id": "mo-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Laafɩ\" mean?",
        "questionFr": "Que veut dire « Laafɩ » ?",
        "correctAnswer": "Health, peace",
        "options": [
          "No",
          "Health, peace",
          "Morning",
          "How is your morning?"
        ],
        "correctAnswerFr": "Santé, paix",
        "optionsFr": [
          "Non",
          "Santé, paix",
          "Le matin",
          "Comment va ton matin ?"
        ],
        "explain": "\"Laafɩ\" = Health, peace.",
        "explainFr": "« Laafɩ » = Santé, paix."
      },
      {
        "id": "mo-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Yaa sõama wʋsgo\" mean?",
        "questionFr": "Que veut dire « Yaa sõama wʋsgo » ?",
        "correctAnswer": "Very good",
        "options": [
          "Health, peace",
          "How is your morning?",
          "Very good",
          "Morning"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Santé, paix",
          "Comment va ton matin ?",
          "Très bien",
          "Le matin"
        ],
        "explain": "\"Wʋsgo\" = a lot, very.",
        "explainFr": "« Wʋsgo » = beaucoup, très."
      },
      {
        "id": "mo-s1b1-q7",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Pak kʋɩlengã."
        }
      },
      {
        "id": "mo-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Ayo\" mean?",
        "questionFr": "Que veut dire « Ayo » ?",
        "correctAnswer": "No",
        "options": [
          "Very good",
          "Morning",
          "Health, peace",
          "No"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Très bien",
          "Le matin",
          "Santé, paix",
          "Non"
        ],
        "explain": "\"Ayo\" = No.",
        "explainFr": "« Ayo » = Non."
      },
      {
        "id": "mo-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"N-ye\" mean?",
        "questionFr": "Que veut dire « N-ye » ?",
        "correctAnswer": "Yes",
        "options": [
          "Morning",
          "Health, peace",
          "Yes",
          "How is your morning?"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Le matin",
          "Santé, paix",
          "Oui",
          "Comment va ton matin ?"
        ],
        "explain": "\"N-ye\" = Yes.",
        "explainFr": "« N-ye » = Oui."
      },
      {
        "id": "mo-s1b1-q10",
        "type": "multiple-choice",
        "question": "You did NOT sleep well. What can you answer?",
        "questionFr": "Tu n'as PAS bien dormi. Que peux-tu répondre ?",
        "correctAnswer": "Ayo, mam ka gũs sõama ye",
        "options": [
          "Ayo, mam ka gũs sõama ye",
          "N-ye, laafɩ bala",
          "Barka",
          "Ne y yʋngo"
        ],
        "explain": "\"Ayo\" = no; \"mam ka gũs … ye\" = I did not sleep (ka … ye = not); \"sõama\" = well.",
        "explainFr": "« Ayo » = non ; « mam ka gũs … ye » = je n'ai pas dormi (ka … ye = ne … pas) ; « sõama » = bien."
      },
      {
        "id": "mo-s1b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"How is your morning?\" in Mooré?",
        "questionFr": "Comment dit-on « Comment va ton matin ? » en mooré ?",
        "correctAnswer": "Y yibeoog yaa laafɩ?",
        "options": [
          "Yibeoogo",
          "Y yibeoog yaa laafɩ?",
          "Laafɩ",
          "Yaa sõama wʋsgo"
        ],
        "explain": "\"Y yibeoog yaa laafɩ?\" = is your morning peace? The morning \"how are you?\".",
        "explainFr": "« Y yibeoog yaa laafɩ ? » = ton matin est-il paisible ? Le « ça va ? » du matin."
      },
      {
        "id": "mo-s1b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Mooré?",
        "questionFr": "Comment dit-on « Le matin » en mooré ?",
        "correctAnswer": "Yibeoogo",
        "options": [
          "Yibeoogo",
          "Laafɩ",
          "Y yibeoog yaa laafɩ?",
          "Ayo"
        ],
        "explain": "\"Yibeoogo\" = Morning.",
        "explainFr": "« Yibeoogo » = Le matin."
      },
      {
        "id": "mo-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Ne y yibeoogo! Zĩnd.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Ne y yibeoogo! Zĩnd. »",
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
        "explain": "The grandfather greets you and says \"Zĩnd\" = sit down.",
        "explainFr": "Le grand-père te salue et dit « Zĩnd » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Ne y yibeoogo! Zĩnd.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Mooré?",
        "questionFr": "Comment dit-on « Non » en mooré ?",
        "correctAnswer": "Ayo",
        "options": [
          "Ayo",
          "Y yibeoog yaa laafɩ?",
          "Yibeoogo",
          "Yaa sõama wʋsgo"
        ],
        "explain": "\"Ayo\" = No.",
        "explainFr": "« Ayo » = Non."
      },
      {
        "id": "mo-s1b1-q15",
        "type": "type-answer",
        "question": "Type \"Morning\" in Mooré",
        "questionFr": "Écris « Le matin » en mooré",
        "correctAnswer": "Yibeoogo",
        "explain": "\"Yibeoogo\" = Morning.",
        "explainFr": "« Yibeoogo » = Le matin."
      },
      {
        "id": "mo-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the grandfather: very good.",
        "questionFr": "Réponds au grand-père : très bien.",
        "correctAnswer": "Yaa sõama wʋsgo",
        "talk": {
          "who": "elder",
          "line": "Rũndã laafɩ bee?",
          "reply": "Yaa sõama!"
        }
      },
      {
        "id": "mo-s1b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Mooré?",
        "questionFr": "Comment dit-on « Très bien » en mooré ?",
        "correctAnswer": "Yaa sõama wʋsgo",
        "options": [
          "Yibeoogo",
          "Yaa sõama wʋsgo",
          "N-ye",
          "Y yibeoog yaa laafɩ?"
        ],
        "explain": "\"Wʋsgo\" = a lot, very.",
        "explainFr": "« Wʋsgo » = beaucoup, très."
      },
      {
        "id": "mo-s1b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Mooré?",
        "questionFr": "Comment dit-on « Oui » en mooré ?",
        "correctAnswer": "N-ye",
        "options": [
          "Laafɩ",
          "Yaa sõama wʋsgo",
          "N-ye",
          "Ayo"
        ],
        "explain": "\"N-ye\" = Yes.",
        "explainFr": "« N-ye » = Oui."
      },
      {
        "id": "mo-s1b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Health, peace\" in Mooré?",
        "questionFr": "Comment dit-on « Santé, paix » en mooré ?",
        "correctAnswer": "Laafɩ",
        "options": [
          "N-ye",
          "Laafɩ",
          "Ayo",
          "Y yibeoog yaa laafɩ?"
        ],
        "explain": "\"Laafɩ\" = Health, peace.",
        "explainFr": "« Laafɩ » = Santé, paix."
      },
      {
        "id": "mo-s1b1-q20",
        "type": "type-answer",
        "question": "Type \"Health, peace\" in Mooré",
        "questionFr": "Écris « Santé, paix » en mooré",
        "correctAnswer": "Laafɩ",
        "explain": "\"Laafɩ\" = Health, peace.",
        "explainFr": "« Laafɩ » = Santé, paix."
      }
    ]
  },
  {
    "id": "mo-s1b-2",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Wĩndga: midday",
    "titleFr": "Wĩndga : midi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1b2-q1",
        "type": "multiple-choice",
        "question": "Midday heat. Rasmata comes in from the sun. What does she say?",
        "questionFr": "La chaleur de midi. Rasmata rentre du soleil. Que dit-elle ?",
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
          "line": "Ne y wĩndga! Yaa tʋʋlga!",
          "wave": true,
          "reply": "Ẽyyn!"
        }
      },
      {
        "id": "mo-s1b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Wĩndga\" mean?",
        "questionFr": "Que veut dire « Wĩndga » ?",
        "correctAnswer": "Sun, midday",
        "options": [
          "Rest",
          "Sun, midday",
          "Come here",
          "Good afternoon"
        ],
        "correctAnswerFr": "Soleil, midi",
        "optionsFr": [
          "Repose-toi",
          "Soleil, midi",
          "Viens ici",
          "Bon après-midi"
        ],
        "explain": "\"Wĩndga\" = Sun, midday.",
        "explainFr": "« Wĩndga » = Soleil, midi."
      },
      {
        "id": "mo-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ne y wĩndga\" mean?",
        "questionFr": "Que veut dire « Ne y wĩndga » ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Come here",
          "Sun, midday",
          "Good afternoon",
          "Rest"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Viens ici",
          "Soleil, midi",
          "Bon après-midi",
          "Repose-toi"
        ],
        "explain": "The midday greeting: \"wĩndga\" = the sun.",
        "explainFr": "La salutation de midi : « wĩndga » = le soleil."
      },
      {
        "id": "mo-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Yaa tʋʋlga\" mean?",
        "questionFr": "Que veut dire « Yaa tʋʋlga » ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is hot",
          "Rest",
          "Good afternoon",
          "Come here"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Il fait chaud",
          "Repose-toi",
          "Bon après-midi",
          "Viens ici"
        ],
        "explain": "\"Yaa tʋʋlga\" = It is hot.",
        "explainFr": "« Yaa tʋʋlga » = Il fait chaud."
      },
      {
        "id": "mo-s1b2-q5",
        "type": "multiple-choice",
        "question": "Yaaba Kulga sits in the shade. Noaga says \"Yaaba, vʋʋse.\" What does it mean?",
        "questionFr": "Yaaba Kulga est à l'ombre. Noaga dit « Yaaba, vʋʋse. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Vʋʋse\" = rest; \"Yaaba\" = grandfather (grandparent).",
        "explainFr": "« Vʋʋse » = repose-toi ; « Yaaba » = grand-père (grand-parent)."
      },
      {
        "id": "mo-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Wa ka\" mean?",
        "questionFr": "Que veut dire « Wa ka » ?",
        "correctAnswer": "Come here",
        "options": [
          "Come here",
          "Rest",
          "Bring water",
          "Sun, midday"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Viens ici",
          "Repose-toi",
          "Apporte de l'eau",
          "Soleil, midi"
        ],
        "explain": "\"Wa\" = come, \"ka\" = here.",
        "explainFr": "« Wa » = viens, « ka » = ici."
      },
      {
        "id": "mo-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Wa ne koom\" mean?",
        "questionFr": "Que veut dire « Wa ne koom » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Sun, midday",
          "Bring water",
          "Rest",
          "Come here"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Soleil, midi",
          "Apporte de l'eau",
          "Repose-toi",
          "Viens ici"
        ],
        "explain": "\"Wa ne\" = come with: bring.",
        "explainFr": "« Wa ne » = viens avec : apporte."
      },
      {
        "id": "mo-s1b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Vʋʋse\" mean?",
        "questionFr": "Que veut dire « Vʋʋse » ?",
        "correctAnswer": "Rest",
        "options": [
          "Sun, midday",
          "It is hot",
          "Good afternoon",
          "Rest"
        ],
        "correctAnswerFr": "Repose-toi",
        "optionsFr": [
          "Soleil, midi",
          "Il fait chaud",
          "Bon après-midi",
          "Repose-toi"
        ],
        "explain": "\"Vʋʋse\" = Rest.",
        "explainFr": "« Vʋʋse » = Repose-toi."
      },
      {
        "id": "mo-s1b2-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Mooré?",
        "questionFr": "Comment dit-on « Viens ici » en mooré ?",
        "correctAnswer": "Wa ka",
        "options": [
          "Wa ka",
          "Wa ne koom",
          "Ne y wĩndga",
          "Vʋʋse"
        ],
        "explain": "\"Wa\" = come, \"ka\" = here.",
        "explainFr": "« Wa » = viens, « ka » = ici."
      },
      {
        "id": "mo-s1b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Mooré?",
        "questionFr": "Comment dit-on « Repose-toi » en mooré ?",
        "correctAnswer": "Vʋʋse",
        "options": [
          "Wĩndga",
          "Vʋʋse",
          "Wa ne koom",
          "Ne y wĩndga"
        ],
        "explain": "\"Vʋʋse\" = Rest.",
        "explainFr": "« Vʋʋse » = Repose-toi."
      },
      {
        "id": "mo-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Wa ka!\"",
        "questionFr": "Fais ce que dit Rasmata : « Wa ka! »",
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
        "explain": "\"Wa ka\" = come here.",
        "explainFr": "« Wa ka » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Wa ka!",
          "npc": "woman"
        }
      },
      {
        "id": "mo-s1b2-q12",
        "type": "type-answer",
        "question": "Type \"Good afternoon\" in Mooré",
        "questionFr": "Écris « Bon après-midi » en mooré",
        "correctAnswer": "Ne y wĩndga",
        "explain": "The midday greeting: \"wĩndga\" = the sun.",
        "explainFr": "La salutation de midi : « wĩndga » = le soleil."
      },
      {
        "id": "mo-s1b2-q13",
        "type": "type-answer",
        "question": "Type \"Sun, midday\" in Mooré",
        "questionFr": "Écris « Soleil, midi » en mooré",
        "correctAnswer": "Wĩndga",
        "explain": "\"Wĩndga\" = Sun, midday.",
        "explainFr": "« Wĩndga » = Soleil, midi."
      },
      {
        "id": "mo-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Wa ne koom.\"",
        "questionFr": "Fais ce que dit Rasmata : « Wa ne koom. »",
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
        "explain": "\"Wa ne koom\" = bring water.",
        "explainFr": "« Wa ne koom » = apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Wa ne koom.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-s1b2-q15",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Mooré",
        "questionFr": "Écris « Il fait chaud » en mooré",
        "correctAnswer": "Yaa tʋʋlga",
        "explain": "\"Yaa tʋʋlga\" = It is hot.",
        "explainFr": "« Yaa tʋʋlga » = Il fait chaud."
      },
      {
        "id": "mo-s1b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Mooré?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en mooré ?",
        "correctAnswer": "Wa ne koom",
        "options": [
          "Wĩndga",
          "Wa ne koom",
          "Wa ka",
          "Yaa tʋʋlga"
        ],
        "explain": "\"Wa ne\" = come with: bring.",
        "explainFr": "« Wa ne » = viens avec : apporte."
      },
      {
        "id": "mo-s1b2-q17",
        "type": "multiple-choice",
        "question": "1 pm. You meet Noaga in the street. Which greeting fits?",
        "questionFr": "13 h. Tu croises Noaga dans la rue. Quelle salutation convient ?",
        "correctAnswer": "Ne y wĩndga",
        "options": [
          "Ne y wĩndga",
          "Ne y yibeoogo",
          "Ne y yʋngo",
          "Wẽnd na gãneg-y bãane"
        ]
      },
      {
        "id": "mo-s1b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Mooré?",
        "questionFr": "Comment dit-on « Bon après-midi » en mooré ?",
        "correctAnswer": "Ne y wĩndga",
        "options": [
          "Vʋʋse",
          "Wa ne koom",
          "Ne y wĩndga",
          "Yaa tʋʋlga"
        ],
        "explain": "The midday greeting: \"wĩndga\" = the sun.",
        "explainFr": "La salutation de midi : « wĩndga » = le soleil."
      },
      {
        "id": "mo-s1b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sun, midday\" in Mooré?",
        "questionFr": "Comment dit-on « Soleil, midi » en mooré ?",
        "correctAnswer": "Wĩndga",
        "options": [
          "Ne y wĩndga",
          "Wa ne koom",
          "Yaa tʋʋlga",
          "Wĩndga"
        ],
        "explain": "\"Wĩndga\" = Sun, midday.",
        "explainFr": "« Wĩndga » = Soleil, midi."
      },
      {
        "id": "mo-s1b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Mooré?",
        "questionFr": "Comment dit-on « Il fait chaud » en mooré ?",
        "correctAnswer": "Yaa tʋʋlga",
        "options": [
          "Vʋʋse",
          "Yaa tʋʋlga",
          "Wa ne koom",
          "Wa ka"
        ],
        "explain": "\"Yaa tʋʋlga\" = It is hot.",
        "explainFr": "« Yaa tʋʋlga » = Il fait chaud."
      }
    ]
  },
  {
    "id": "mo-s1b-3",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Zaabre, yʋngo: evening and night",
    "titleFr": "Zaabre, yʋngo : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Zaabre\" mean?",
        "questionFr": "Que veut dire « Zaabre » ?",
        "correctAnswer": "Evening",
        "options": [
          "Good night",
          "Evening",
          "You too",
          "Night"
        ],
        "correctAnswerFr": "Le soir",
        "optionsFr": [
          "Bonne nuit",
          "Le soir",
          "Toi aussi",
          "La nuit"
        ],
        "explain": "\"Zaabre\" = Evening.",
        "explainFr": "« Zaabre » = Le soir."
      },
      {
        "id": "mo-s1b3-q2",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Yaa lika\" = it is dark. Widg bugmã = switch on the light.",
        "explainFr": "« Yaa lika » = il fait sombre. Widg bugmã = allume la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Yaa lika. Widg bugmã."
        }
      },
      {
        "id": "mo-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Yʋngo\" mean?",
        "questionFr": "Que veut dire « Yʋngo » ?",
        "correctAnswer": "Night",
        "options": [
          "Evening",
          "Good night",
          "Night",
          "You too"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "Le soir",
          "Bonne nuit",
          "La nuit",
          "Toi aussi"
        ],
        "explain": "\"Yʋngo\" = Night.",
        "explainFr": "« Yʋngo » = La nuit."
      },
      {
        "id": "mo-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Wẽnd na gãneg-y bãane\" mean?",
        "questionFr": "Que veut dire « Wẽnd na gãneg-y bãane » ?",
        "correctAnswer": "Good night",
        "options": [
          "Evening",
          "Good night",
          "You too",
          "Night"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Le soir",
          "Bonne nuit",
          "Toi aussi",
          "La nuit"
        ],
        "explain": "\"May God lay you down in peace\": said when someone goes to bed.",
        "explainFr": "« Que Dieu vous couche en paix » : au coucher."
      },
      {
        "id": "mo-s1b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Yaa lika\" mean?",
        "questionFr": "Que veut dire « Yaa lika » ?",
        "correctAnswer": "It is dark",
        "options": [
          "Good night",
          "It is dark",
          "Evening",
          "I am tired"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Bonne nuit",
          "Il fait sombre",
          "Le soir",
          "Je suis fatigué"
        ],
        "explain": "\"Yaa lika\" = It is dark.",
        "explainFr": "« Yaa lika » = Il fait sombre."
      },
      {
        "id": "mo-s1b3-q6",
        "type": "multiple-choice",
        "question": "Noaga yawns: \"Mam yaame.\" How is he?",
        "questionFr": "Noaga bâille : « Mam yaame. » Comment va-t-il ?",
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
          "line": "Mam yaame."
        }
      },
      {
        "id": "mo-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Mam yaame\" mean?",
        "questionFr": "Que veut dire « Mam yaame » ?",
        "correctAnswer": "I am tired",
        "options": [
          "It is dark",
          "Good night",
          "I am tired",
          "You too"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Il fait sombre",
          "Bonne nuit",
          "Je suis fatigué",
          "Toi aussi"
        ],
        "explain": "\"Mam yaame\" = I am tired.",
        "explainFr": "« Mam yaame » = Je suis fatigué."
      },
      {
        "id": "mo-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Fo me\" mean?",
        "questionFr": "Que veut dire « Fo me » ?",
        "correctAnswer": "You too",
        "options": [
          "Evening",
          "I am tired",
          "Night",
          "You too"
        ],
        "correctAnswerFr": "Toi aussi",
        "optionsFr": [
          "Le soir",
          "Je suis fatigué",
          "La nuit",
          "Toi aussi"
        ],
        "explain": "\"Me\" = also: fo me = you too.",
        "explainFr": "« Me » = aussi : fo me = toi aussi."
      },
      {
        "id": "mo-s1b3-q9",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Wẽnd na gãneg-y bãane\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Wẽnd na gãneg-y bãane » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Pag kʋɩlengã. Wẽnd na gãneg-y bãane!"
        }
      },
      {
        "id": "mo-s1b3-q10",
        "type": "type-answer",
        "question": "Type \"It is dark\" in Mooré",
        "questionFr": "Écris « Il fait sombre » en mooré",
        "correctAnswer": "Yaa lika",
        "explain": "\"Yaa lika\" = It is dark.",
        "explainFr": "« Yaa lika » = Il fait sombre."
      },
      {
        "id": "mo-s1b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Mooré?",
        "questionFr": "Comment dit-on « La nuit » en mooré ?",
        "correctAnswer": "Yʋngo",
        "options": [
          "Fo me",
          "Yʋngo",
          "Zaabre",
          "Yaa lika"
        ],
        "explain": "\"Yʋngo\" = Night.",
        "explainFr": "« Yʋngo » = La nuit."
      },
      {
        "id": "mo-s1b3-q12",
        "type": "multiple-choice",
        "question": "Rasmata says \"Wẽnd na gãneg-y bãane!\" What do you answer?",
        "questionFr": "Rasmata dit « Wẽnd na gãneg-y bãane ! » Que réponds-tu ?",
        "correctAnswer": "Fo me",
        "options": [
          "Fo me",
          "Ne y yibeoogo",
          "Ne y wĩndga",
          "Maan-m sugri"
        ],
        "talk": {
          "who": "ada",
          "line": "Wẽnd na gãneg-y bãane!",
          "wave": true,
          "reply": "Fo me!"
        }
      },
      {
        "id": "mo-s1b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Mooré?",
        "questionFr": "Comment dit-on « Je suis fatigué » en mooré ?",
        "correctAnswer": "Mam yaame",
        "options": [
          "Mam yaame",
          "Zaabre",
          "Wẽnd na gãneg-y bãane",
          "Yaa lika"
        ],
        "explain": "\"Mam yaame\" = I am tired.",
        "explainFr": "« Mam yaame » = Je suis fatigué."
      },
      {
        "id": "mo-s1b3-q14",
        "type": "type-answer",
        "question": "Type \"Night\" in Mooré",
        "questionFr": "Écris « La nuit » en mooré",
        "correctAnswer": "Yʋngo",
        "explain": "\"Yʋngo\" = Night.",
        "explainFr": "« Yʋngo » = La nuit."
      },
      {
        "id": "mo-s1b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"You too\" in Mooré?",
        "questionFr": "Comment dit-on « Toi aussi » en mooré ?",
        "correctAnswer": "Fo me",
        "options": [
          "Zaabre",
          "Mam yaame",
          "Yaa lika",
          "Fo me"
        ],
        "explain": "\"Me\" = also: fo me = you too.",
        "explainFr": "« Me » = aussi : fo me = toi aussi."
      },
      {
        "id": "mo-s1b3-q16",
        "type": "multiple-choice",
        "question": "6 pm. You meet Rasmata at the well. What do you say?",
        "questionFr": "18 h. Tu croises Rasmata au puits. Que dis-tu ?",
        "correctAnswer": "Ne y zaabre",
        "options": [
          "Ne y yibeoogo",
          "Ne y wĩndga",
          "Ne y zaabre",
          "Ne y yʋngo"
        ],
        "explain": "Late afternoon and evening: Ne y zaabre. At night: Ne y yʋngo.",
        "explainFr": "L'après-midi et le soir : Ne y zaabre. La nuit : Ne y yʋngo."
      },
      {
        "id": "mo-s1b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Mooré?",
        "questionFr": "Comment dit-on « Il fait sombre » en mooré ?",
        "correctAnswer": "Yaa lika",
        "options": [
          "Yaa lika",
          "Mam yaame",
          "Zaabre",
          "Fo me"
        ],
        "explain": "\"Yaa lika\" = It is dark.",
        "explainFr": "« Yaa lika » = Il fait sombre."
      },
      {
        "id": "mo-s1b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Mooré?",
        "questionFr": "Comment dit-on « Bonne nuit » en mooré ?",
        "correctAnswer": "Wẽnd na gãneg-y bãane",
        "options": [
          "Wẽnd na gãneg-y bãane",
          "Yaa lika",
          "Mam yaame",
          "Zaabre"
        ],
        "explain": "\"May God lay you down in peace\": said when someone goes to bed.",
        "explainFr": "« Que Dieu vous couche en paix » : au coucher."
      },
      {
        "id": "mo-s1b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Mooré?",
        "questionFr": "Comment dit-on « Le soir » en mooré ?",
        "correctAnswer": "Zaabre",
        "options": [
          "Zaabre",
          "Wẽnd na gãneg-y bãane",
          "Mam yaame",
          "Yʋngo"
        ],
        "explain": "\"Zaabre\" = Evening.",
        "explainFr": "« Zaabre » = Le soir."
      },
      {
        "id": "mo-s1b3-q20",
        "type": "type-answer",
        "question": "Type \"Evening\" in Mooré",
        "questionFr": "Écris « Le soir » en mooré",
        "correctAnswer": "Zaabre",
        "explain": "\"Zaabre\" = Evening.",
        "explainFr": "« Zaabre » = Le soir."
      }
    ]
  },
  {
    "id": "mo-s1b-4",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Rũndã, beoogo, zaame: today, tomorrow, yesterday",
    "titleFr": "Rũndã, beoogo, zaame : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1b4-q1",
        "type": "multiple-choice",
        "question": "Noaga says \"Mam na n wa beoogo!\" When will he come?",
        "questionFr": "Noaga dit « Mam na n wa beoogo ! » Quand viendra-t-il ?",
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
        "explain": "\"Beoogo\" = tomorrow; \"mam na n wa\" = I will come.",
        "explainFr": "« Beoogo » = demain ; « mam na n wa » = je viendrai.",
        "talk": {
          "who": "ugo",
          "line": "Mam na n wa beoogo!",
          "wave": true,
          "reply": "N-ye!"
        }
      },
      {
        "id": "mo-s1b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Rũndã\" mean?",
        "questionFr": "Que veut dire « Rũndã » ?",
        "correctAnswer": "Today",
        "options": [
          "Basket",
          "Yesterday",
          "Tomorrow",
          "Today"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Panier",
          "Hier",
          "Demain",
          "Aujourd'hui"
        ],
        "explain": "\"Rũndã\" = Today.",
        "explainFr": "« Rũndã » = Aujourd'hui."
      },
      {
        "id": "mo-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Beoogo\" mean?",
        "questionFr": "Que veut dire « Beoogo » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Yesterday",
          "Tomorrow",
          "See you soon",
          "Basket"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Hier",
          "Demain",
          "À bientôt",
          "Panier"
        ],
        "explain": "\"Beoogo\" = Tomorrow.",
        "explainFr": "« Beoogo » = Demain."
      },
      {
        "id": "mo-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Zaame\" mean?",
        "questionFr": "Que veut dire « Zaame » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Yesterday",
          "Tomorrow",
          "Let's go",
          "Basket"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Hier",
          "Demain",
          "Allons-y",
          "Panier"
        ],
        "explain": "\"Zaame\" = Yesterday.",
        "explainFr": "« Zaame » = Hier."
      },
      {
        "id": "mo-s1b4-q5",
        "type": "multiple-choice",
        "question": "\"Mam kẽnga raagã zaame.\" When did it happen?",
        "questionFr": "« Mam kẽnga raagã zaame. » Quand est-ce arrivé ?",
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
        "explain": "\"Zaame\" = yesterday; \"mam kẽnga\" = I went; \"raagã\" = the market.",
        "explainFr": "« Zaame » = hier ; « mam kẽnga » = je suis allé ; « raagã » = le marché."
      },
      {
        "id": "mo-s1b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Wẽnd na kõ-d bilfu\" mean?",
        "questionFr": "Que veut dire « Wẽnd na kõ-d bilfu » ?",
        "correctAnswer": "See you soon",
        "options": [
          "Yesterday",
          "Let's go",
          "Basket",
          "See you soon"
        ],
        "correctAnswerFr": "À bientôt",
        "optionsFr": [
          "Hier",
          "Allons-y",
          "Panier",
          "À bientôt"
        ],
        "explain": "\"May God give us a little (time)\": see you soon.",
        "explainFr": "« Que Dieu nous donne un peu (de temps) » : à bientôt."
      },
      {
        "id": "mo-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"D kẽnge\" mean?",
        "questionFr": "Que veut dire « D kẽnge » ?",
        "correctAnswer": "Let's go",
        "options": [
          "Tomorrow",
          "Basket",
          "Let's go",
          "Yesterday"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Demain",
          "Panier",
          "Allons-y",
          "Hier"
        ],
        "explain": "\"D\" = we, \"kẽnge\" = go: let us go.",
        "explainFr": "« D » = nous, « kẽnge » = aller : allons-y."
      },
      {
        "id": "mo-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Gũndgu\" mean?",
        "questionFr": "Que veut dire « Gũndgu » ?",
        "correctAnswer": "Basket",
        "options": [
          "Yesterday",
          "Let's go",
          "Basket",
          "Today"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Hier",
          "Allons-y",
          "Panier",
          "Aujourd'hui"
        ],
        "explain": "\"Gũndgu\" = Basket.",
        "explainFr": "« Gũndgu » = Panier."
      },
      {
        "id": "mo-s1b4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Mooré?",
        "questionFr": "Comment dit-on « Allons-y » en mooré ?",
        "correctAnswer": "D kẽnge",
        "options": [
          "Wẽnd na kõ-d bilfu",
          "D kẽnge",
          "Gũndgu",
          "Zaame"
        ],
        "explain": "\"D\" = we, \"kẽnge\" = go: let us go.",
        "explainFr": "« D » = nous, « kẽnge » = aller : allons-y."
      },
      {
        "id": "mo-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Rɩk gũndgu. »",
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
        "explain": "\"Rɩk\" = take, \"gũndgu\" = basket.",
        "explainFr": "« Rɩk » = prends, « gũndgu » = panier.",
        "act": {
          "scene": "obi",
          "line": "Rɩk gũndgu.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-s1b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Mooré?",
        "questionFr": "Comment dit-on « Hier » en mooré ?",
        "correctAnswer": "Zaame",
        "options": [
          "Wẽnd na kõ-d bilfu",
          "Gũndgu",
          "Zaame",
          "Beoogo"
        ],
        "explain": "\"Zaame\" = Yesterday.",
        "explainFr": "« Zaame » = Hier."
      },
      {
        "id": "mo-s1b4-q12",
        "type": "type-answer",
        "question": "Type \"Yesterday\" in Mooré",
        "questionFr": "Écris « Hier » en mooré",
        "correctAnswer": "Zaame",
        "explain": "\"Zaame\" = Yesterday.",
        "explainFr": "« Zaame » = Hier."
      },
      {
        "id": "mo-s1b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Mooré?",
        "questionFr": "Comment dit-on « Panier » en mooré ?",
        "correctAnswer": "Gũndgu",
        "options": [
          "Rũndã",
          "Gũndgu",
          "Beoogo",
          "Zaame"
        ],
        "explain": "\"Gũndgu\" = Basket.",
        "explainFr": "« Gũndgu » = Panier."
      },
      {
        "id": "mo-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Rũndã",
        "options": [
          "Rũndã",
          "Beoogo",
          "Zaame",
          "Yʋngo"
        ]
      },
      {
        "id": "mo-s1b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"See you soon\" in Mooré?",
        "questionFr": "Comment dit-on « À bientôt » en mooré ?",
        "correctAnswer": "Wẽnd na kõ-d bilfu",
        "options": [
          "D kẽnge",
          "Gũndgu",
          "Beoogo",
          "Wẽnd na kõ-d bilfu"
        ],
        "explain": "\"May God give us a little (time)\": see you soon.",
        "explainFr": "« Que Dieu nous donne un peu (de temps) » : à bientôt."
      },
      {
        "id": "mo-s1b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Mooré?",
        "questionFr": "Comment dit-on « Demain » en mooré ?",
        "correctAnswer": "Beoogo",
        "options": [
          "Beoogo",
          "Wẽnd na kõ-d bilfu",
          "Rũndã",
          "D kẽnge"
        ],
        "explain": "\"Beoogo\" = Tomorrow.",
        "explainFr": "« Beoogo » = Demain."
      },
      {
        "id": "mo-s1b4-q17",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Mooré",
        "questionFr": "Écris « Demain » en mooré",
        "correctAnswer": "Beoogo",
        "explain": "\"Beoogo\" = Tomorrow.",
        "explainFr": "« Beoogo » = Demain."
      },
      {
        "id": "mo-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Noaga says: \"Yik! D kẽnge.\"",
        "questionFr": "Fais ce que dit Noaga : « Yik! D kẽnge. »",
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
        "explain": "\"Yik\" = stand up, \"d kẽnge\" = let us go.",
        "explainFr": "« Yik » = lève-toi, « d kẽnge » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Yik! D kẽnge.",
          "npc": "ugo"
        }
      },
      {
        "id": "mo-s1b4-q19",
        "type": "type-answer",
        "question": "Type \"Today\" in Mooré",
        "questionFr": "Écris « Aujourd'hui » en mooré",
        "correctAnswer": "Rũndã",
        "explain": "\"Rũndã\" = Today.",
        "explainFr": "« Rũndã » = Aujourd'hui."
      },
      {
        "id": "mo-s1b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Mooré?",
        "questionFr": "Comment dit-on « Aujourd'hui » en mooré ?",
        "correctAnswer": "Rũndã",
        "options": [
          "Beoogo",
          "Rũndã",
          "D kẽnge",
          "Wẽnd na kõ-d bilfu"
        ],
        "explain": "\"Rũndã\" = Today.",
        "explainFr": "« Rũndã » = Aujourd'hui."
      }
    ]
  },
  {
    "id": "mo-s1b-5",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1b5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"How is your morning?\" in Mooré?",
        "questionFr": "Comment dit-on « Comment va ton matin ? » en mooré ?",
        "correctAnswer": "Y yibeoog yaa laafɩ?",
        "options": [
          "Yibeoogo",
          "Y yibeoog yaa laafɩ?",
          "Laafɩ",
          "Yaa sõama wʋsgo"
        ],
        "explain": "\"Y yibeoog yaa laafɩ?\" = is your morning peace? The morning \"how are you?\".",
        "explainFr": "« Y yibeoog yaa laafɩ ? » = ton matin est-il paisible ? Le « ça va ? » du matin."
      },
      {
        "id": "mo-s1b5-q2",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Yaa lika\" = it is dark. Widg bugmã = switch on the light.",
        "explainFr": "« Yaa lika » = il fait sombre. Widg bugmã = allume la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Yaa lika. Widg bugmã."
        }
      },
      {
        "id": "mo-s1b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"You too\" in Mooré?",
        "questionFr": "Comment dit-on « Toi aussi » en mooré ?",
        "correctAnswer": "Fo me",
        "options": [
          "Zaabre",
          "Mam yaame",
          "Yaa lika",
          "Fo me"
        ],
        "explain": "\"Me\" = also: fo me = you too.",
        "explainFr": "« Me » = aussi : fo me = toi aussi."
      },
      {
        "id": "mo-s1b5-q4",
        "type": "multiple-choice",
        "question": "What does \"Beoogo\" mean?",
        "questionFr": "Que veut dire « Beoogo » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Yesterday",
          "Tomorrow",
          "See you soon",
          "Basket"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Hier",
          "Demain",
          "À bientôt",
          "Panier"
        ],
        "explain": "\"Beoogo\" = Tomorrow.",
        "explainFr": "« Beoogo » = Demain."
      },
      {
        "id": "mo-s1b5-q5",
        "type": "multiple-choice",
        "question": "What does \"N-ye\" mean?",
        "questionFr": "Que veut dire « N-ye » ?",
        "correctAnswer": "Yes",
        "options": [
          "Morning",
          "Health, peace",
          "Yes",
          "How is your morning?"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Le matin",
          "Santé, paix",
          "Oui",
          "Comment va ton matin ?"
        ],
        "explain": "\"N-ye\" = Yes.",
        "explainFr": "« N-ye » = Oui."
      },
      {
        "id": "mo-s1b5-q6",
        "type": "multiple-choice",
        "question": "What does \"Vʋʋse\" mean?",
        "questionFr": "Que veut dire « Vʋʋse » ?",
        "correctAnswer": "Rest",
        "options": [
          "Sun, midday",
          "It is hot",
          "Good afternoon",
          "Rest"
        ],
        "correctAnswerFr": "Repose-toi",
        "optionsFr": [
          "Soleil, midi",
          "Il fait chaud",
          "Bon après-midi",
          "Repose-toi"
        ],
        "explain": "\"Vʋʋse\" = Rest.",
        "explainFr": "« Vʋʋse » = Repose-toi."
      },
      {
        "id": "mo-s1b5-q7",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Rɩk gũndgu. »",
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
        "explain": "\"Rɩk\" = take, \"gũndgu\" = basket.",
        "explainFr": "« Rɩk » = prends, « gũndgu » = panier.",
        "act": {
          "scene": "obi",
          "line": "Rɩk gũndgu.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-s1b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Rũndã\" mean?",
        "questionFr": "Que veut dire « Rũndã » ?",
        "correctAnswer": "Today",
        "options": [
          "Basket",
          "Yesterday",
          "Tomorrow",
          "Today"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Panier",
          "Hier",
          "Demain",
          "Aujourd'hui"
        ],
        "explain": "\"Rũndã\" = Today.",
        "explainFr": "« Rũndã » = Aujourd'hui."
      },
      {
        "id": "mo-s1b5-q9",
        "type": "multiple-choice",
        "question": "\"Mam kẽnga raagã zaame.\" When did it happen?",
        "questionFr": "« Mam kẽnga raagã zaame. » Quand est-ce arrivé ?",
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
        "explain": "\"Zaame\" = yesterday; \"mam kẽnga\" = I went; \"raagã\" = the market.",
        "explainFr": "« Zaame » = hier ; « mam kẽnga » = je suis allé ; « raagã » = le marché."
      },
      {
        "id": "mo-s1b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Mooré?",
        "questionFr": "Comment dit-on « La nuit » en mooré ?",
        "correctAnswer": "Yʋngo",
        "options": [
          "Fo me",
          "Yʋngo",
          "Zaabre",
          "Yaa lika"
        ],
        "explain": "\"Yʋngo\" = Night.",
        "explainFr": "« Yʋngo » = La nuit."
      },
      {
        "id": "mo-s1b5-q11",
        "type": "type-answer",
        "question": "Type \"Evening\" in Mooré",
        "questionFr": "Écris « Le soir » en mooré",
        "correctAnswer": "Zaabre",
        "explain": "\"Zaabre\" = Evening.",
        "explainFr": "« Zaabre » = Le soir."
      },
      {
        "id": "mo-s1b5-q12",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Yibeoog yaa\" = it is morning. Kiis bugmã = put out the light.",
        "explainFr": "« Yibeoog yaa » = c'est le matin. Kiis bugmã = éteins la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Yibeoog yaa. Kiis bugmã."
        }
      },
      {
        "id": "mo-s1b5-q13",
        "type": "multiple-choice",
        "question": "What does \"Wa ne koom\" mean?",
        "questionFr": "Que veut dire « Wa ne koom » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Sun, midday",
          "Bring water",
          "Rest",
          "Come here"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Soleil, midi",
          "Apporte de l'eau",
          "Repose-toi",
          "Viens ici"
        ],
        "explain": "\"Wa ne\" = come with: bring.",
        "explainFr": "« Wa ne » = viens avec : apporte."
      },
      {
        "id": "mo-s1b5-q14",
        "type": "multiple-choice",
        "question": "What does \"Zaabre\" mean?",
        "questionFr": "Que veut dire « Zaabre » ?",
        "correctAnswer": "Evening",
        "options": [
          "Good night",
          "Evening",
          "You too",
          "Night"
        ],
        "correctAnswerFr": "Le soir",
        "optionsFr": [
          "Bonne nuit",
          "Le soir",
          "Toi aussi",
          "La nuit"
        ],
        "explain": "\"Zaabre\" = Evening.",
        "explainFr": "« Zaabre » = Le soir."
      },
      {
        "id": "mo-s1b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Mooré?",
        "questionFr": "Comment dit-on « Il fait chaud » en mooré ?",
        "correctAnswer": "Yaa tʋʋlga",
        "options": [
          "Vʋʋse",
          "Yaa tʋʋlga",
          "Wa ne koom",
          "Wa ka"
        ],
        "explain": "\"Yaa tʋʋlga\" = It is hot.",
        "explainFr": "« Yaa tʋʋlga » = Il fait chaud."
      },
      {
        "id": "mo-s1b5-q16",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Mooré",
        "questionFr": "Écris « Demain » en mooré",
        "correctAnswer": "Beoogo",
        "explain": "\"Beoogo\" = Tomorrow.",
        "explainFr": "« Beoogo » = Demain."
      },
      {
        "id": "mo-s1b5-q17",
        "type": "multiple-choice",
        "question": "What does \"Yaa tʋʋlga\" mean?",
        "questionFr": "Que veut dire « Yaa tʋʋlga » ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is hot",
          "Rest",
          "Good afternoon",
          "Come here"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Il fait chaud",
          "Repose-toi",
          "Bon après-midi",
          "Viens ici"
        ],
        "explain": "\"Yaa tʋʋlga\" = It is hot.",
        "explainFr": "« Yaa tʋʋlga » = Il fait chaud."
      },
      {
        "id": "mo-s1b5-q18",
        "type": "type-answer",
        "question": "Type \"Health, peace\" in Mooré",
        "questionFr": "Écris « Santé, paix » en mooré",
        "correctAnswer": "Laafɩ",
        "explain": "\"Laafɩ\" = Health, peace.",
        "explainFr": "« Laafɩ » = Santé, paix."
      },
      {
        "id": "mo-s1b5-q19",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Wa ne koom.\"",
        "questionFr": "Fais ce que dit Rasmata : « Wa ne koom. »",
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
        "explain": "\"Wa ne koom\" = bring water.",
        "explainFr": "« Wa ne koom » = apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Wa ne koom.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-s1b5-q20",
        "type": "multiple-choice",
        "question": "You did NOT sleep well. What can you answer?",
        "questionFr": "Tu n'as PAS bien dormi. Que peux-tu répondre ?",
        "correctAnswer": "Ayo, mam ka gũs sõama ye",
        "options": [
          "Ayo, mam ka gũs sõama ye",
          "N-ye, laafɩ bala",
          "Barka",
          "Ne y yʋngo"
        ],
        "explain": "\"Ayo\" = no; \"mam ka gũs … ye\" = I did not sleep (ka … ye = not); \"sõama\" = well.",
        "explainFr": "« Ayo » = non ; « mam ka gũs … ye » = je n'ai pas dormi (ka … ye = ne … pas) ; « sõama » = bien."
      }
    ]
  },
  {
    "id": "mo-s1b-6",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A day of greetings",
    "titleFr": "Une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning. Noaga asks \"Y yibeoog yaa laafɩ?\" What do you answer?",
        "questionFr": "Le matin. Noaga demande « Y yibeoog yaa laafɩ ? » Que réponds-tu ?",
        "correctAnswer": "Laafɩ bala",
        "options": [
          "Laafɩ bala",
          "Wẽnd na gãneg-y bãane",
          "Ne y zaabre",
          "Maan-m sugri"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ne y yibeoogo! Y yibeoog yaa laafɩ?",
          "wave": true,
          "reply": "Yaa sõama!"
        }
      },
      {
        "id": "mo-s1b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Y yibeoog yaa laafɩ?\" mean?",
        "questionFr": "Que veut dire « Y yibeoog yaa laafɩ? » ?",
        "correctAnswer": "How is your morning?",
        "options": [
          "Morning",
          "How is your morning?",
          "Very good",
          "No"
        ],
        "correctAnswerFr": "Comment va ton matin ?",
        "optionsFr": [
          "Le matin",
          "Comment va ton matin ?",
          "Très bien",
          "Non"
        ],
        "explain": "\"Y yibeoog yaa laafɩ?\" = is your morning peace? The morning \"how are you?\".",
        "explainFr": "« Y yibeoog yaa laafɩ ? » = ton matin est-il paisible ? Le « ça va ? » du matin."
      },
      {
        "id": "mo-s1b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Mooré?",
        "questionFr": "Comment dit-on « Repose-toi » en mooré ?",
        "correctAnswer": "Vʋʋse",
        "options": [
          "Wĩndga",
          "Vʋʋse",
          "Wa ne koom",
          "Ne y wĩndga"
        ],
        "explain": "\"Vʋʋse\" = Rest.",
        "explainFr": "« Vʋʋse » = Repose-toi."
      },
      {
        "id": "mo-s1b6-q4",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is morning: put out the light.",
        "explainFr": "C'est le matin : éteins la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Yibeoog yaa. Kiis bugmã."
        }
      },
      {
        "id": "mo-s1b6-q5",
        "type": "multiple-choice",
        "question": "What does \"Wĩndga\" mean?",
        "questionFr": "Que veut dire « Wĩndga » ?",
        "correctAnswer": "Sun, midday",
        "options": [
          "Rest",
          "Sun, midday",
          "Come here",
          "Good afternoon"
        ],
        "correctAnswerFr": "Soleil, midi",
        "optionsFr": [
          "Repose-toi",
          "Soleil, midi",
          "Viens ici",
          "Bon après-midi"
        ],
        "explain": "\"Wĩndga\" = Sun, midday.",
        "explainFr": "« Wĩndga » = Soleil, midi."
      },
      {
        "id": "mo-s1b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Health, peace\" in Mooré?",
        "questionFr": "Comment dit-on « Santé, paix » en mooré ?",
        "correctAnswer": "Laafɩ",
        "options": [
          "N-ye",
          "Laafɩ",
          "Ayo",
          "Y yibeoog yaa laafɩ?"
        ],
        "explain": "\"Laafɩ\" = Health, peace.",
        "explainFr": "« Laafɩ » = Santé, paix."
      },
      {
        "id": "mo-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Wa ne koom.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Wa ne koom. »",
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
          "line": "Wa ne koom.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1b6-q8",
        "type": "type-answer",
        "question": "Type \"Good afternoon\" in Mooré",
        "questionFr": "Écris « Bon après-midi » en mooré",
        "correctAnswer": "Ne y wĩndga",
        "explain": "The midday greeting: \"wĩndga\" = the sun.",
        "explainFr": "La salutation de midi : « wĩndga » = le soleil."
      },
      {
        "id": "mo-s1b6-q9",
        "type": "multiple-choice",
        "question": "What does \"Vʋʋse\" mean?",
        "questionFr": "Que veut dire « Vʋʋse » ?",
        "correctAnswer": "Rest",
        "options": [
          "Sun, midday",
          "It is hot",
          "Good afternoon",
          "Rest"
        ],
        "correctAnswerFr": "Repose-toi",
        "optionsFr": [
          "Soleil, midi",
          "Il fait chaud",
          "Bon après-midi",
          "Repose-toi"
        ],
        "explain": "\"Vʋʋse\" = Rest.",
        "explainFr": "« Vʋʋse » = Repose-toi."
      },
      {
        "id": "mo-s1b6-q10",
        "type": "multiple-choice",
        "question": "1 pm: Rasmata comes by.",
        "questionFr": "13 h : Rasmata passe.",
        "correctAnswer": "Ne y wĩndga",
        "options": [
          "Ne y yibeoogo",
          "Ne y wĩndga",
          "Ne y zaabre",
          "Ne y yʋngo"
        ],
        "talk": {
          "who": "ada",
          "line": "Ne y wĩndga!",
          "wave": true
        }
      },
      {
        "id": "mo-s1b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Sun, midday\" in Mooré?",
        "questionFr": "Comment dit-on « Soleil, midi » en mooré ?",
        "correctAnswer": "Wĩndga",
        "options": [
          "Ne y wĩndga",
          "Wa ne koom",
          "Yaa tʋʋlga",
          "Wĩndga"
        ],
        "explain": "\"Wĩndga\" = Sun, midday.",
        "explainFr": "« Wĩndga » = Soleil, midi."
      },
      {
        "id": "mo-s1b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Mooré?",
        "questionFr": "Comment dit-on « Il fait sombre » en mooré ?",
        "correctAnswer": "Yaa lika",
        "options": [
          "Yaa lika",
          "Mam yaame",
          "Zaabre",
          "Fo me"
        ],
        "explain": "\"Yaa lika\" = It is dark.",
        "explainFr": "« Yaa lika » = Il fait sombre."
      },
      {
        "id": "mo-s1b6-q13",
        "type": "multiple-choice",
        "question": "6 pm: Yaaba Kulga walks past.",
        "questionFr": "18 h : Yaaba Kulga passe.",
        "correctAnswer": "Ne y zaabre",
        "options": [
          "Ne y yibeoogo",
          "Ne y wĩndga",
          "Ne y zaabre",
          "Ne y yʋngo"
        ]
      },
      {
        "id": "mo-s1b6-q14",
        "type": "multiple-choice",
        "question": "1 pm. You meet Noaga in the street. Which greeting fits?",
        "questionFr": "13 h. Tu croises Noaga dans la rue. Quelle salutation convient ?",
        "correctAnswer": "Ne y wĩndga",
        "options": [
          "Ne y wĩndga",
          "Ne y yibeoogo",
          "Ne y yʋngo",
          "Wẽnd na gãneg-y bãane"
        ]
      },
      {
        "id": "mo-s1b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Wa ka\" mean?",
        "questionFr": "Que veut dire « Wa ka » ?",
        "correctAnswer": "Come here",
        "options": [
          "Come here",
          "Rest",
          "Bring water",
          "Sun, midday"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Viens ici",
          "Repose-toi",
          "Apporte de l'eau",
          "Soleil, midi"
        ],
        "explain": "\"Wa\" = come, \"ka\" = here.",
        "explainFr": "« Wa » = viens, « ka » = ici."
      },
      {
        "id": "mo-s1b6-q16",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Yaa lika. Widg bugmã."
        }
      },
      {
        "id": "mo-s1b6-q17",
        "type": "multiple-choice",
        "question": "What does \"N-ye\" mean?",
        "questionFr": "Que veut dire « N-ye » ?",
        "correctAnswer": "Yes",
        "options": [
          "Morning",
          "Health, peace",
          "Yes",
          "How is your morning?"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Le matin",
          "Santé, paix",
          "Oui",
          "Comment va ton matin ?"
        ],
        "explain": "\"N-ye\" = Yes.",
        "explainFr": "« N-ye » = Oui."
      },
      {
        "id": "mo-s1b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Mooré?",
        "questionFr": "Comment dit-on « Panier » en mooré ?",
        "correctAnswer": "Gũndgu",
        "options": [
          "Rũndã",
          "Gũndgu",
          "Beoogo",
          "Zaame"
        ],
        "explain": "\"Gũndgu\" = Basket.",
        "explainFr": "« Gũndgu » = Panier."
      },
      {
        "id": "mo-s1b6-q19",
        "type": "multiple-choice",
        "question": "Night. Rasmata says \"Wẽnd na gãneg-y bãane!\" What do you answer?",
        "questionFr": "La nuit. Rasmata dit « Wẽnd na gãneg-y bãane ! » Que réponds-tu ?",
        "correctAnswer": "Fo me",
        "options": [
          "Fo me",
          "Ne y yibeoogo",
          "Ne y wĩndga",
          "Maan-m sugri"
        ],
        "talk": {
          "who": "ada",
          "line": "Wẽnd na gãneg-y bãane!",
          "wave": true
        }
      },
      {
        "id": "mo-s1b6-q20",
        "type": "multiple-choice",
        "question": "You did NOT sleep well. What can you answer?",
        "questionFr": "Tu n'as PAS bien dormi. Que peux-tu répondre ?",
        "correctAnswer": "Ayo, mam ka gũs sõama ye",
        "options": [
          "Ayo, mam ka gũs sõama ye",
          "N-ye, laafɩ bala",
          "Barka",
          "Ne y yʋngo"
        ],
        "explain": "\"Ayo\" = no; \"mam ka gũs … ye\" = I did not sleep (ka … ye = not); \"sõama\" = well.",
        "explainFr": "« Ayo » = non ; « mam ka gũs … ye » = je n'ai pas dormi (ka … ye = ne … pas) ; « sõama » = bien."
      }
    ]
  },
  {
    "id": "mo-s1b-7",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The greetings test",
    "titleFr": "L'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1b7-q1",
        "type": "multiple-choice",
        "question": "The greetings test. Yaaba Kulga says \"Ne y yibeoogo! Laafɩ bee?\" What is the best answer?",
        "questionFr": "L'épreuve des salutations. Yaaba Kulga dit « Ne y yibeoogo ! Laafɩ bee ? » Quelle est la meilleure réponse ?",
        "correctAnswer": "Laafɩ bala, Yaaba",
        "options": [
          "Laafɩ bala, Yaaba",
          "Laafɩ bala, zoa",
          "Wẽnd na gãneg-y bãane",
          "Ayo"
        ],
        "explain": "He is your grandfather, so add \"Yaaba\". \"Zoa\" (friend) is for someone your age.",
        "explainFr": "C'est ton grand-père, alors ajoute « Yaaba ». « Zoa » (ami) est pour quelqu'un de ton âge.",
        "talk": {
          "who": "elder",
          "line": "Ne y yibeoogo! Laafɩ bee?",
          "wave": true,
          "reply": "Yaa sõama!"
        }
      },
      {
        "id": "mo-s1b7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Mooré?",
        "questionFr": "Comment dit-on « Demain » en mooré ?",
        "correctAnswer": "Beoogo",
        "options": [
          "Beoogo",
          "Wẽnd na kõ-d bilfu",
          "Rũndã",
          "D kẽnge"
        ],
        "explain": "\"Beoogo\" = Tomorrow.",
        "explainFr": "« Beoogo » = Demain."
      },
      {
        "id": "mo-s1b7-m2",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is morning: put out the light.",
        "explainFr": "C'est le matin : éteins la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Yibeoog yaa. Kiis bugmã."
        }
      },
      {
        "id": "mo-s1b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Yibeoogo\" mean?",
        "questionFr": "Que veut dire « Yibeoogo » ?",
        "correctAnswer": "Morning",
        "options": [
          "Yes",
          "Morning",
          "Very good",
          "Health, peace"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Oui",
          "Le matin",
          "Très bien",
          "Santé, paix"
        ],
        "explain": "\"Yibeoogo\" = Morning.",
        "explainFr": "« Yibeoogo » = Le matin."
      },
      {
        "id": "mo-s1b7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Mooré?",
        "questionFr": "Comment dit-on « Le soir » en mooré ?",
        "correctAnswer": "Zaabre",
        "options": [
          "Zaabre",
          "Wẽnd na gãneg-y bãane",
          "Mam yaame",
          "Yʋngo"
        ],
        "explain": "\"Zaabre\" = Evening.",
        "explainFr": "« Zaabre » = Le soir."
      },
      {
        "id": "mo-s1b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Laafɩ\" mean?",
        "questionFr": "Que veut dire « Laafɩ » ?",
        "correctAnswer": "Health, peace",
        "options": [
          "No",
          "Health, peace",
          "Morning",
          "How is your morning?"
        ],
        "correctAnswerFr": "Santé, paix",
        "optionsFr": [
          "Non",
          "Santé, paix",
          "Le matin",
          "Comment va ton matin ?"
        ],
        "explain": "\"Laafɩ\" = Health, peace.",
        "explainFr": "« Laafɩ » = Santé, paix."
      },
      {
        "id": "mo-s1b7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Mooré?",
        "questionFr": "Comment dit-on « Repose-toi » en mooré ?",
        "correctAnswer": "Vʋʋse",
        "options": [
          "Wĩndga",
          "Vʋʋse",
          "Wa ne koom",
          "Ne y wĩndga"
        ],
        "explain": "\"Vʋʋse\" = Rest.",
        "explainFr": "« Vʋʋse » = Repose-toi."
      },
      {
        "id": "mo-s1b7-m7",
        "type": "type-answer",
        "question": "Type \"Morning\" in Mooré",
        "questionFr": "Écris « Le matin » en mooré",
        "correctAnswer": "Yibeoogo",
        "explain": "\"Yibeoogo\" = Morning.",
        "explainFr": "« Yibeoogo » = Le matin."
      },
      {
        "id": "mo-s1b7-m8",
        "type": "multiple-choice",
        "question": "Yaaba Kulga sits in the shade. Noaga says \"Yaaba, vʋʋse.\" What does it mean?",
        "questionFr": "Yaaba Kulga est à l'ombre. Noaga dit « Yaaba, vʋʋse. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Vʋʋse\" = rest; \"Yaaba\" = grandfather (grandparent).",
        "explainFr": "« Vʋʋse » = repose-toi ; « Yaaba » = grand-père (grand-parent)."
      },
      {
        "id": "mo-s1b7-m9",
        "type": "multiple-choice",
        "question": "What does \"Yaa tʋʋlga\" mean?",
        "questionFr": "Que veut dire « Yaa tʋʋlga » ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is hot",
          "Rest",
          "Good afternoon",
          "Come here"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Il fait chaud",
          "Repose-toi",
          "Bon après-midi",
          "Viens ici"
        ],
        "explain": "\"Yaa tʋʋlga\" = It is hot.",
        "explainFr": "« Yaa tʋʋlga » = Il fait chaud."
      },
      {
        "id": "mo-s1b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Wẽnd na gãneg-y bãane\" mean?",
        "questionFr": "Que veut dire « Wẽnd na gãneg-y bãane » ?",
        "correctAnswer": "Good night",
        "options": [
          "Evening",
          "Good night",
          "You too",
          "Night"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Le soir",
          "Bonne nuit",
          "Toi aussi",
          "La nuit"
        ],
        "explain": "\"May God lay you down in peace\": said when someone goes to bed.",
        "explainFr": "« Que Dieu vous couche en paix » : au coucher."
      },
      {
        "id": "mo-s1b7-m11",
        "type": "type-answer",
        "question": "Type \"Evening\" in Mooré",
        "questionFr": "Écris « Le soir » en mooré",
        "correctAnswer": "Zaabre",
        "explain": "\"Zaabre\" = Evening.",
        "explainFr": "« Zaabre » = Le soir."
      },
      {
        "id": "mo-s1b7-m12",
        "type": "multiple-choice",
        "question": "Rasmata asks you to do something. Tap it in her room.",
        "questionFr": "Rasmata te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Yaa lika. Widg bugmã."
        }
      },
      {
        "id": "mo-s1b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Mooré?",
        "questionFr": "Comment dit-on « Aujourd'hui » en mooré ?",
        "correctAnswer": "Rũndã",
        "options": [
          "Beoogo",
          "Rũndã",
          "D kẽnge",
          "Wẽnd na kõ-d bilfu"
        ],
        "explain": "\"Rũndã\" = Today.",
        "explainFr": "« Rũndã » = Aujourd'hui."
      },
      {
        "id": "mo-s1b7-m14",
        "type": "multiple-choice",
        "question": "6 pm. You meet Rasmata at the well. What do you say?",
        "questionFr": "18 h. Tu croises Rasmata au puits. Que dis-tu ?",
        "correctAnswer": "Ne y zaabre",
        "options": [
          "Ne y yibeoogo",
          "Ne y wĩndga",
          "Ne y zaabre",
          "Ne y yʋngo"
        ],
        "explain": "Late afternoon and evening: Ne y zaabre. At night: Ne y yʋngo.",
        "explainFr": "L'après-midi et le soir : Ne y zaabre. La nuit : Ne y yʋngo."
      },
      {
        "id": "mo-s1b7-m15",
        "type": "type-answer",
        "question": "Type \"Sun, midday\" in Mooré",
        "questionFr": "Écris « Soleil, midi » en mooré",
        "correctAnswer": "Wĩndga",
        "explain": "\"Wĩndga\" = Sun, midday.",
        "explainFr": "« Wĩndga » = Soleil, midi."
      },
      {
        "id": "mo-s1b7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Mooré?",
        "questionFr": "Comment dit-on « Le matin » en mooré ?",
        "correctAnswer": "Yibeoogo",
        "options": [
          "Yibeoogo",
          "Laafɩ",
          "Y yibeoog yaa laafɩ?",
          "Ayo"
        ],
        "explain": "\"Yibeoogo\" = Morning.",
        "explainFr": "« Yibeoogo » = Le matin."
      },
      {
        "id": "mo-s1b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"See you soon\" in Mooré?",
        "questionFr": "Comment dit-on « À bientôt » en mooré ?",
        "correctAnswer": "Wẽnd na kõ-d bilfu",
        "options": [
          "D kẽnge",
          "Gũndgu",
          "Beoogo",
          "Wẽnd na kõ-d bilfu"
        ],
        "explain": "\"May God give us a little (time)\": see you soon.",
        "explainFr": "« Que Dieu nous donne un peu (de temps) » : à bientôt."
      },
      {
        "id": "mo-s1b7-m18",
        "type": "multiple-choice",
        "question": "\"Mam kẽnga raagã zaame.\" When did it happen?",
        "questionFr": "« Mam kẽnga raagã zaame. » Quand est-ce arrivé ?",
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
        "explain": "\"Zaame\" = yesterday; \"mam kẽnga\" = I went; \"raagã\" = the market.",
        "explainFr": "« Zaame » = hier ; « mam kẽnga » = je suis allé ; « raagã » = le marché."
      },
      {
        "id": "mo-s1b7-q20",
        "type": "multiple-choice",
        "question": "The grandfather nods: \"Fo pʋʋsda sõama!\" What does he say?",
        "questionFr": "Le grand-père hoche la tête : « Fo pʋʋsda sõama ! » Que dit-il ?",
        "correctAnswer": "You greet well!",
        "options": [
          "You greet well!",
          "You are late!",
          "Go to school!",
          "Bring water!"
        ],
        "correctAnswerFr": "Tu salues bien !",
        "optionsFr": [
          "Tu salues bien !",
          "Tu es en retard !",
          "Va à l'école !",
          "Apporte de l'eau !"
        ],
        "explain": "\"Pʋʋse\" = greet, \"sõama\" = well: fo pʋʋsda sõama = you greet well.",
        "explainFr": "« Pʋʋse » = saluer, « sõama » = bien : fo pʋʋsda sõama = tu salues bien.",
        "talk": {
          "who": "elder",
          "line": "Fo pʋʋsda sõama!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "mo-s1c-1",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Laafɩ bee? Ne y yaamse! Everyday and warm",
    "titleFr": "Laafɩ bee ? Ne y yaamse ! Familier et chaleureux",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1c1-q1",
        "type": "multiple-choice",
        "question": "Noaga, your friend, calls out to you. What is he asking?",
        "questionFr": "Noaga, ton ami, te lance un mot. Que demande-t-il ?",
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
          "line": "Zoa, laafɩ bee?",
          "wave": true,
          "reply": "Laafɩ bala!"
        }
      },
      {
        "id": "mo-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Zoa\" mean?",
        "questionFr": "Que veut dire « Zoa » ?",
        "correctAnswer": "Friend",
        "options": [
          "Child",
          "Grandparent",
          "Friend",
          "Hello (to someone who is tired)"
        ],
        "correctAnswerFr": "Ami",
        "optionsFr": [
          "Enfant",
          "Grand-parent",
          "Ami",
          "Bonjour (à quelqu’un de fatigué)"
        ],
        "explain": "\"Zoa\" = Friend.",
        "explainFr": "« Zoa » = Ami."
      },
      {
        "id": "mo-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Biiga\" mean?",
        "questionFr": "Que veut dire « Biiga » ?",
        "correctAnswer": "Child",
        "options": [
          "Hello (to someone who is tired)",
          "Sit down",
          "Welcome",
          "Child"
        ],
        "correctAnswerFr": "Enfant",
        "optionsFr": [
          "Bonjour (à quelqu’un de fatigué)",
          "Assieds-toi",
          "Bienvenue",
          "Enfant"
        ],
        "explain": "\"Biiga\" = Child.",
        "explainFr": "« Biiga » = Enfant."
      },
      {
        "id": "mo-s1c1-q4",
        "type": "multiple-choice",
        "question": "How do you greet the grandfather politely in the morning?",
        "questionFr": "Comment salues-tu poliment le grand-père le matin ?",
        "correctAnswer": "Ne y yibeoogo, Yaaba",
        "options": [
          "Ne y yibeoogo, Yaaba",
          "Laafɩ bee, zoa",
          "Wẽnd na kõ-d bilfu",
          "Fo me"
        ],
        "explain": "With an elder, use the full greeting and a title: Yaaba (grandparent), Ba (father), Ma (mother). \"Zoa\" is for friends.",
        "explainFr": "Avec un ancien, utilise la salutation entière et un titre : Yaaba (grand-parent), Ba (père), Ma (mère). « Zoa » est pour les amis."
      },
      {
        "id": "mo-s1c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ne y yaamse\" mean?",
        "questionFr": "Que veut dire « Ne y yaamse » ?",
        "correctAnswer": "Hello (to someone who is tired)",
        "options": [
          "Friend",
          "Hello (to someone who is tired)",
          "Sit down",
          "Child"
        ],
        "correctAnswerFr": "Bonjour (à quelqu’un de fatigué)",
        "optionsFr": [
          "Ami",
          "Bonjour (à quelqu’un de fatigué)",
          "Assieds-toi",
          "Enfant"
        ],
        "explain": "\"Yaamse\" = tiredness: said to someone coming back from work, with respect for their effort.",
        "explainFr": "« Yaamse » = fatigue : dit à quelqu'un qui rentre du travail, par respect pour son effort."
      },
      {
        "id": "mo-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Yaaba\" mean?",
        "questionFr": "Que veut dire « Yaaba » ?",
        "correctAnswer": "Grandparent",
        "options": [
          "Sit down",
          "Grandparent",
          "Child",
          "Friend"
        ],
        "correctAnswerFr": "Grand-parent",
        "optionsFr": [
          "Assieds-toi",
          "Grand-parent",
          "Enfant",
          "Ami"
        ],
        "explain": "\"Yaaba\" = grandfather or grandmother, and a respect word for a very old person.",
        "explainFr": "« Yaaba » = grand-père ou grand-mère, et un mot de respect pour une personne très âgée."
      },
      {
        "id": "mo-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Ne y waoongo\" mean?",
        "questionFr": "Que veut dire « Ne y waoongo » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Welcome",
          "Grandparent",
          "Friend",
          "Hello (to someone who is tired)"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Bienvenue",
          "Grand-parent",
          "Ami",
          "Bonjour (à quelqu’un de fatigué)"
        ],
        "explain": "\"Ne y waoongo\" = Welcome.",
        "explainFr": "« Ne y waoongo » = Bienvenue."
      },
      {
        "id": "mo-s1c1-q8",
        "type": "multiple-choice",
        "question": "Rasmata is back from the fields. What does she say to you?",
        "questionFr": "Rasmata revient des champs. Que te dit-elle ?",
        "correctAnswer": "Hello (you must be tired)",
        "options": [
          "Hello (you must be tired)",
          "See you tomorrow!",
          "Good night!",
          "Sit down!"
        ],
        "correctAnswerFr": "Bonjour (tu dois être fatigué)",
        "optionsFr": [
          "Bonjour (tu dois être fatigué)",
          "À demain !",
          "Bonne nuit !",
          "Assieds-toi !"
        ],
        "talk": {
          "who": "ada",
          "line": "Ne y yaamse!",
          "wave": true,
          "reply": "Naaba!"
        }
      },
      {
        "id": "mo-s1c1-q9",
        "type": "multiple-choice",
        "question": "What does \"Zĩnd\" mean?",
        "questionFr": "Que veut dire « Zĩnd » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Friend",
          "Sit down",
          "Child",
          "Hello (to someone who is tired)"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Ami",
          "Assieds-toi",
          "Enfant",
          "Bonjour (à quelqu’un de fatigué)"
        ],
        "explain": "\"Zĩnd\" = Sit down.",
        "explainFr": "« Zĩnd » = Assieds-toi."
      },
      {
        "id": "mo-s1c1-q10",
        "type": "type-answer",
        "question": "Type \"Child\" in Mooré",
        "questionFr": "Écris « Enfant » en mooré",
        "correctAnswer": "Biiga",
        "explain": "\"Biiga\" = Child.",
        "explainFr": "« Biiga » = Enfant."
      },
      {
        "id": "mo-s1c1-q11",
        "type": "type-answer",
        "question": "Type \"Friend\" in Mooré",
        "questionFr": "Écris « Ami » en mooré",
        "correctAnswer": "Zoa",
        "explain": "\"Zoa\" = Friend.",
        "explainFr": "« Zoa » = Ami."
      },
      {
        "id": "mo-s1c1-q12",
        "type": "type-answer",
        "question": "Yaaba asks \"Laafɩ bee?\" Answer: I am fine.",
        "questionFr": "Yaaba demande « Laafɩ bee ? » Réponds : ça va bien.",
        "correctAnswer": "Laafɩ bala",
        "talk": {
          "who": "elder",
          "line": "Laafɩ bee?"
        }
      },
      {
        "id": "mo-s1c1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Grandparent\" in Mooré?",
        "questionFr": "Comment dit-on « Grand-parent » en mooré ?",
        "correctAnswer": "Yaaba",
        "options": [
          "Yaaba",
          "Ne y yaamse",
          "Ne y waoongo",
          "Zoa"
        ],
        "explain": "\"Yaaba\" = grandfather or grandmother, and a respect word for a very old person.",
        "explainFr": "« Yaaba » = grand-père ou grand-mère, et un mot de respect pour une personne très âgée."
      },
      {
        "id": "mo-s1c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Mooré?",
        "questionFr": "Comment dit-on « Enfant » en mooré ?",
        "correctAnswer": "Biiga",
        "options": [
          "Ne y waoongo",
          "Zĩnd",
          "Zoa",
          "Biiga"
        ],
        "explain": "\"Biiga\" = Child.",
        "explainFr": "« Biiga » = Enfant."
      },
      {
        "id": "mo-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Mooré?",
        "questionFr": "Comment dit-on « Assieds-toi » en mooré ?",
        "correctAnswer": "Zĩnd",
        "options": [
          "Zoa",
          "Ne y yaamse",
          "Biiga",
          "Zĩnd"
        ],
        "explain": "\"Zĩnd\" = Sit down.",
        "explainFr": "« Zĩnd » = Assieds-toi."
      },
      {
        "id": "mo-s1c1-q16",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Ne y waoongo. Zĩnd.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Ne y waoongo. Zĩnd. »",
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
        "explain": "The grandfather welcomes you and says \"Zĩnd\" = sit down.",
        "explainFr": "Le grand-père t'accueille et dit « Zĩnd » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Ne y waoongo. Zĩnd.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1c1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Friend\" in Mooré?",
        "questionFr": "Comment dit-on « Ami » en mooré ?",
        "correctAnswer": "Zoa",
        "options": [
          "Zoa",
          "Yaaba",
          "Ne y waoongo",
          "Ne y yaamse"
        ],
        "explain": "\"Zoa\" = Friend.",
        "explainFr": "« Zoa » = Ami."
      },
      {
        "id": "mo-s1c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Hello (to someone who is tired)\" in Mooré?",
        "questionFr": "Comment dit-on « Bonjour (à quelqu’un de fatigué) » en mooré ?",
        "correctAnswer": "Ne y yaamse",
        "options": [
          "Ne y waoongo",
          "Ne y yaamse",
          "Zoa",
          "Zĩnd"
        ],
        "explain": "\"Yaamse\" = tiredness: said to someone coming back from work, with respect for their effort.",
        "explainFr": "« Yaamse » = fatigue : dit à quelqu'un qui rentre du travail, par respect pour son effort."
      },
      {
        "id": "mo-s1c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Mooré?",
        "questionFr": "Comment dit-on « Bienvenue » en mooré ?",
        "correctAnswer": "Ne y waoongo",
        "options": [
          "Yaaba",
          "Ne y waoongo",
          "Zoa",
          "Zĩnd"
        ],
        "explain": "\"Ne y waoongo\" = Welcome.",
        "explainFr": "« Ne y waoongo » = Bienvenue."
      },
      {
        "id": "mo-s1c1-q20",
        "type": "type-answer",
        "question": "Type \"Hello (to someone who is tired)\" in Mooré",
        "questionFr": "Écris « Bonjour (à quelqu’un de fatigué) » en mooré",
        "correctAnswer": "Ne y yaamse",
        "explain": "\"Yaamse\" = tiredness: said to someone coming back from work, with respect for their effort.",
        "explainFr": "« Yaamse » = fatigue : dit à quelqu'un qui rentre du travail, par respect pour son effort."
      }
    ]
  },
  {
    "id": "mo-s1c-2",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ba, Ma, Yaaba: greeting elders",
    "titleFr": "Ba, Ma, Yaaba : saluer les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1c2-q1",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"Ne y yibeoogo!\" What do you answer, if you are a girl?",
        "questionFr": "Une femme âgée te salue : « Ne y yibeoogo ! » Que réponds-tu, si tu es une fille ?",
        "correctAnswer": "Ẽyyn, Ma",
        "options": [
          "Ẽyyn, Ma",
          "Naaba, zoa",
          "Ẽyyn, Ba",
          "Barka"
        ],
        "explain": "A girl answers \"Ẽyyn\", and an older woman is called \"Ma\". A boy would say \"Naaba, Ma\".",
        "explainFr": "Une fille répond « Ẽyyn », et on appelle une femme âgée « Ma ». Un garçon dirait « Naaba, Ma »."
      },
      {
        "id": "mo-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Ba\" mean?",
        "questionFr": "Que veut dire « Ba » ?",
        "correctAnswer": "Father",
        "options": [
          "Father",
          "Mother",
          "Grandfather",
          "Aunt (father's sister)"
        ],
        "correctAnswerFr": "Père",
        "optionsFr": [
          "Père",
          "Mère",
          "Grand-père",
          "Tante (sœur du père)"
        ],
        "explain": "\"Ba\" = father, and a respect word for an older man.",
        "explainFr": "« Ba » = père, et un mot de respect pour un homme plus âgé."
      },
      {
        "id": "mo-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ma\" mean?",
        "questionFr": "Que veut dire « Ma » ?",
        "correctAnswer": "Mother",
        "options": [
          "Grandfather",
          "Mother",
          "Aunt (father's sister)",
          "Uncle (father's younger brother)"
        ],
        "correctAnswerFr": "Mère",
        "optionsFr": [
          "Grand-père",
          "Mère",
          "Tante (sœur du père)",
          "Oncle (frère cadet du père)"
        ],
        "explain": "\"Ma\" = mother, and a respect word for an older woman.",
        "explainFr": "« Ma » = mère, et un mot de respect pour une femme plus âgée."
      },
      {
        "id": "mo-s1c2-q4",
        "type": "multiple-choice",
        "question": "Noaga's father greets you: \"Ne y wĩndga!\" What do you answer, if you are a boy?",
        "questionFr": "Le père de Noaga te salue : « Ne y wĩndga ! » Que réponds-tu, si tu es un garçon ?",
        "correctAnswer": "Naaba, Ba",
        "options": [
          "Naaba, Ba",
          "Ẽyyn, Ma",
          "Naaba, zoa",
          "Wẽnd na gãneg-y bãane"
        ]
      },
      {
        "id": "mo-s1c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Yaab-raoogo\" mean?",
        "questionFr": "Que veut dire « Yaab-raoogo » ?",
        "correctAnswer": "Grandfather",
        "options": [
          "Grandmother",
          "Grandfather",
          "Uncle (father's younger brother)",
          "Crouch, bow down"
        ],
        "correctAnswerFr": "Grand-père",
        "optionsFr": [
          "Grand-mère",
          "Grand-père",
          "Oncle (frère cadet du père)",
          "S'accroupir, s'incliner"
        ],
        "explain": "\"Yaaba\" + \"raoogo\" (male) = grandfather.",
        "explainFr": "« Yaaba » + « raoogo » (mâle) = grand-père."
      },
      {
        "id": "mo-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Yaab-poaka\" mean?",
        "questionFr": "Que veut dire « Yaab-poaka » ?",
        "correctAnswer": "Grandmother",
        "options": [
          "Aunt (father's sister)",
          "Mother",
          "Grandmother",
          "Grandfather"
        ],
        "correctAnswerFr": "Grand-mère",
        "optionsFr": [
          "Tante (sœur du père)",
          "Mère",
          "Grand-mère",
          "Grand-père"
        ],
        "explain": "\"Yaaba\" + \"poaka\" (female) = grandmother.",
        "explainFr": "« Yaaba » + « poaka » (femelle) = grand-mère."
      },
      {
        "id": "mo-s1c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Ba-bila\" mean?",
        "questionFr": "Que veut dire « Ba-bila » ?",
        "correctAnswer": "Uncle (father's younger brother)",
        "options": [
          "Grandfather",
          "Mother",
          "Grandmother",
          "Uncle (father's younger brother)"
        ],
        "correctAnswerFr": "Oncle (frère cadet du père)",
        "optionsFr": [
          "Grand-père",
          "Mère",
          "Grand-mère",
          "Oncle (frère cadet du père)"
        ],
        "explain": "\"Ba-bila\" = little father: your father's younger brother.",
        "explainFr": "« Ba-bila » = petit père : le frère cadet de ton père."
      },
      {
        "id": "mo-s1c2-q8",
        "type": "multiple-choice",
        "question": "Yaaba Kulga greets you. What do you answer?",
        "questionFr": "Yaaba Kulga te salue. Que réponds-tu ?",
        "correctAnswer": "Laafɩ bala, Yaaba",
        "options": [
          "Laafɩ bala, Yaaba",
          "Laafɩ bala, zoa",
          "Fo me",
          "Maan-m sugri"
        ],
        "talk": {
          "who": "elder",
          "line": "Ne y zaabre! Laafɩ bee?",
          "wave": true,
          "reply": "Yaa sõama!"
        }
      },
      {
        "id": "mo-s1c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Pʋgdba\" mean?",
        "questionFr": "Que veut dire « Pʋgdba » ?",
        "correctAnswer": "Aunt (father's sister)",
        "options": [
          "Grandmother",
          "Aunt (father's sister)",
          "Father",
          "Grandfather"
        ],
        "correctAnswerFr": "Tante (sœur du père)",
        "optionsFr": [
          "Grand-mère",
          "Tante (sœur du père)",
          "Père",
          "Grand-père"
        ],
        "explain": "\"Pʋgdba\" = Aunt (father's sister).",
        "explainFr": "« Pʋgdba » = Tante (sœur du père)."
      },
      {
        "id": "mo-s1c2-q10",
        "type": "multiple-choice",
        "question": "What does \"Rõbende\" mean?",
        "questionFr": "Que veut dire « Rõbende » ?",
        "correctAnswer": "Crouch, bow down",
        "options": [
          "Mother",
          "Aunt (father's sister)",
          "Father",
          "Crouch, bow down"
        ],
        "correctAnswerFr": "S'accroupir, s'incliner",
        "optionsFr": [
          "Mère",
          "Tante (sœur du père)",
          "Père",
          "S'accroupir, s'incliner"
        ],
        "explain": "To greet an elder you crouch or bow a little: rõbende.",
        "explainFr": "Pour saluer un ancien, on s'accroupit ou on s'incline un peu : rõbende."
      },
      {
        "id": "mo-s1c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Grandmother\" in Mooré?",
        "questionFr": "Comment dit-on « Grand-mère » en mooré ?",
        "correctAnswer": "Yaab-poaka",
        "options": [
          "Ma",
          "Ba",
          "Yaab-poaka",
          "Yaab-raoogo"
        ],
        "explain": "\"Yaaba\" + \"poaka\" (female) = grandmother.",
        "explainFr": "« Yaaba » + « poaka » (femelle) = grand-mère."
      },
      {
        "id": "mo-s1c2-q12",
        "type": "multiple-choice",
        "question": "You are sitting and Yaab-poaka walks in. What do you do?",
        "questionFr": "Tu es assis et Yaab-poaka entre. Que fais-tu ?",
        "correctAnswer": "Get up, bow a little and greet first",
        "options": [
          "Get up, bow a little and greet first",
          "Stay seated, say nothing",
          "Leave the room",
          "Call her by her first name"
        ],
        "correctAnswerFr": "Te lever, t'incliner un peu et saluer en premier",
        "optionsFr": [
          "Te lever, t'incliner un peu et saluer en premier",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Dire son prénom"
        ],
        "explain": "The younger person greets first, bowing or crouching a little (rõbende): \"Ne y yibeoogo, Yaaba\".",
        "explainFr": "Le plus jeune salue en premier, en s'inclinant ou en s'accroupissant un peu (rõbende) : « Ne y yibeoogo, Yaaba »."
      },
      {
        "id": "mo-s1c2-q13",
        "type": "type-answer",
        "question": "Type \"Father\" in Mooré",
        "questionFr": "Écris « Père » en mooré",
        "correctAnswer": "Ba",
        "explain": "\"Ba\" = father, and a respect word for an older man.",
        "explainFr": "« Ba » = père, et un mot de respect pour un homme plus âgé."
      },
      {
        "id": "mo-s1c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Uncle (father's younger brother)\" in Mooré?",
        "questionFr": "Comment dit-on « Oncle (frère cadet du père) » en mooré ?",
        "correctAnswer": "Ba-bila",
        "options": [
          "Ba-bila",
          "Yaab-poaka",
          "Ba",
          "Yaab-raoogo"
        ],
        "explain": "\"Ba-bila\" = little father: your father's younger brother.",
        "explainFr": "« Ba-bila » = petit père : le frère cadet de ton père."
      },
      {
        "id": "mo-s1c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Mother\" in Mooré?",
        "questionFr": "Comment dit-on « Mère » en mooré ?",
        "correctAnswer": "Ma",
        "options": [
          "Yaab-poaka",
          "Ma",
          "Ba-bila",
          "Ba"
        ],
        "explain": "\"Ma\" = mother, and a respect word for an older woman.",
        "explainFr": "« Ma » = mère, et un mot de respect pour une femme plus âgée."
      },
      {
        "id": "mo-s1c2-q16",
        "type": "multiple-choice",
        "question": "You hand Yaaba a calabash of water. How do you give it?",
        "questionFr": "Tu tends une calebasse d'eau à Yaaba. Comment la donnes-tu ?",
        "correctAnswer": "With both hands, bowing a little",
        "options": [
          "With both hands, bowing a little",
          "With the left hand",
          "You throw it",
          "You leave it on the floor"
        ],
        "correctAnswerFr": "Des deux mains, en t'inclinant un peu",
        "optionsFr": [
          "Des deux mains, en t'inclinant un peu",
          "De la main gauche",
          "Tu la lances",
          "Tu la poses par terre"
        ],
        "explain": "Give to an elder with both hands (or the right hand), bowing a little. Never with the left hand alone.",
        "explainFr": "On donne à un ancien des deux mains (ou de la main droite), en s'inclinant un peu. Jamais de la main gauche seule."
      },
      {
        "id": "mo-s1c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Crouch, bow down\" in Mooré?",
        "questionFr": "Comment dit-on « S'accroupir, s'incliner » en mooré ?",
        "correctAnswer": "Rõbende",
        "options": [
          "Rõbende",
          "Ma",
          "Ba-bila",
          "Ba"
        ],
        "explain": "To greet an elder you crouch or bow a little: rõbende.",
        "explainFr": "Pour saluer un ancien, on s'accroupit ou on s'incline un peu : rõbende."
      },
      {
        "id": "mo-s1c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Grandfather\" in Mooré?",
        "questionFr": "Comment dit-on « Grand-père » en mooré ?",
        "correctAnswer": "Yaab-raoogo",
        "options": [
          "Yaab-raoogo",
          "Yaab-poaka",
          "Ma",
          "Rõbende"
        ],
        "explain": "\"Yaaba\" + \"raoogo\" (male) = grandfather.",
        "explainFr": "« Yaaba » + « raoogo » (mâle) = grand-père."
      },
      {
        "id": "mo-s1c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Aunt (father's sister)\" in Mooré?",
        "questionFr": "Comment dit-on « Tante (sœur du père) » en mooré ?",
        "correctAnswer": "Pʋgdba",
        "options": [
          "Pʋgdba",
          "Yaab-raoogo",
          "Ba-bila",
          "Rõbende"
        ],
        "explain": "\"Pʋgdba\" = Aunt (father's sister).",
        "explainFr": "« Pʋgdba » = Tante (sœur du père)."
      },
      {
        "id": "mo-s1c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Father\" in Mooré?",
        "questionFr": "Comment dit-on « Père » en mooré ?",
        "correctAnswer": "Ba",
        "options": [
          "Rõbende",
          "Ba",
          "Yaab-poaka",
          "Ma"
        ],
        "explain": "\"Ba\" = father, and a respect word for an older man.",
        "explainFr": "« Ba » = père, et un mot de respect pour un homme plus âgé."
      }
    ]
  },
  {
    "id": "mo-s1c-3",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Neba fãa: a group, hello and goodbye",
    "titleFr": "Neba fãa : un groupe, bonjour et au revoir",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1c3-q1",
        "type": "multiple-choice",
        "question": "Yaaba greets the whole group: \"Ne y zaabre, neba fãa! Laafɩ bee?\" What do you all answer?",
        "questionFr": "Yaaba salue tout le groupe : « Ne y zaabre, neba fãa ! Laafɩ bee ? » Que répondez-vous ?",
        "correctAnswer": "Laafɩ bala",
        "options": [
          "Laafɩ bala",
          "Wẽnd na gãneg-y bãane",
          "Maan-m sugri",
          "Fo me"
        ],
        "talk": {
          "who": "elder",
          "line": "Ne y zaabre, neba fãa! Laafɩ bee?",
          "wave": true,
          "reply": "Yaa sõama!"
        }
      },
      {
        "id": "mo-s1c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Neba fãa\" mean?",
        "questionFr": "Que veut dire « Neba fãa » ?",
        "correctAnswer": "Everyone",
        "options": [
          "Go home",
          "Everyone",
          "I have come",
          "Excuse me, I must go"
        ],
        "correctAnswerFr": "Tout le monde",
        "optionsFr": [
          "Rentrer chez soi",
          "Tout le monde",
          "Je suis venu",
          "Excusez-moi, je dois partir"
        ],
        "explain": "\"Neba\" = people, \"fãa\" = all.",
        "explainFr": "« Neba » = les gens, « fãa » = tous."
      },
      {
        "id": "mo-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ne y zaabre\" mean?",
        "questionFr": "Que veut dire « Ne y zaabre » ?",
        "correctAnswer": "Good evening",
        "options": [
          "Excuse me, I must go",
          "I have come",
          "Goodbye",
          "Good evening"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Excusez-moi, je dois partir",
          "Je suis venu",
          "Au revoir",
          "Bonsoir"
        ],
        "explain": "\"Y\" = you, polite or many: the same greeting works for a whole group.",
        "explainFr": "« Y » = vous, poli ou pluriel : la même salutation marche pour un groupe."
      },
      {
        "id": "mo-s1c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Y kabr tɩ m looge\" mean?",
        "questionFr": "Que veut dire « Y kabr tɩ m looge » ?",
        "correctAnswer": "Excuse me, I must go",
        "options": [
          "Excuse me, I must go",
          "Go home",
          "Goodbye",
          "Good evening"
        ],
        "correctAnswerFr": "Excusez-moi, je dois partir",
        "optionsFr": [
          "Excusez-moi, je dois partir",
          "Rentrer chez soi",
          "Au revoir",
          "Bonsoir"
        ],
        "explain": "\"Y kabr\" = excuse me; \"tɩ m looge\" = so that I leave.",
        "explainFr": "« Y kabr » = excusez-moi ; « tɩ m looge » = que je parte."
      },
      {
        "id": "mo-s1c3-q5",
        "type": "type-answer",
        "question": "Greet a room full of people in the morning.",
        "questionFr": "Salue une pièce pleine de monde le matin.",
        "correctAnswer": "Ne y yibeoogo, neba fãa"
      },
      {
        "id": "mo-s1c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Wẽnd na kõ-d nindaare\" mean?",
        "questionFr": "Que veut dire « Wẽnd na kõ-d nindaare » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "Excuse me, I must go",
          "I have come",
          "Good evening",
          "Goodbye"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Excusez-moi, je dois partir",
          "Je suis venu",
          "Bonsoir",
          "Au revoir"
        ],
        "explain": "\"May God give us another day\": goodbye.",
        "explainFr": "« Que Dieu nous donne un autre jour » : au revoir."
      },
      {
        "id": "mo-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Mam waame\" mean?",
        "questionFr": "Que veut dire « Mam waame » ?",
        "correctAnswer": "I have come",
        "options": [
          "I have come",
          "Excuse me, I must go",
          "Goodbye",
          "Good evening"
        ],
        "correctAnswerFr": "Je suis venu",
        "optionsFr": [
          "Je suis venu",
          "Excusez-moi, je dois partir",
          "Au revoir",
          "Bonsoir"
        ],
        "explain": "\"Mam waame\" = I have come.",
        "explainFr": "« Mam waame » = Je suis venu."
      },
      {
        "id": "mo-s1c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Kuili\" mean?",
        "questionFr": "Que veut dire « Kuili » ?",
        "correctAnswer": "Go home",
        "options": [
          "I have come",
          "Go home",
          "Everyone",
          "Good evening"
        ],
        "correctAnswerFr": "Rentrer chez soi",
        "optionsFr": [
          "Je suis venu",
          "Rentrer chez soi",
          "Tout le monde",
          "Bonsoir"
        ],
        "explain": "\"Kuili\" = Go home.",
        "explainFr": "« Kuili » = Rentrer chez soi."
      },
      {
        "id": "mo-s1c3-q9",
        "type": "multiple-choice",
        "question": "Rasmata says \"Y kabr tɩ m looge.\" What is happening?",
        "questionFr": "Rasmata dit « Y kabr tɩ m looge. » Que se passe-t-il ?",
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
          "line": "Y kabr tɩ m looge.",
          "wave": true,
          "reply": "Wẽnd na kõ-d nindaare!"
        }
      },
      {
        "id": "mo-s1c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye\" in Mooré?",
        "questionFr": "Comment dit-on « Au revoir » en mooré ?",
        "correctAnswer": "Wẽnd na kõ-d nindaare",
        "options": [
          "Y kabr tɩ m looge",
          "Neba fãa",
          "Wẽnd na kõ-d nindaare",
          "Ne y zaabre"
        ],
        "explain": "\"May God give us another day\": goodbye.",
        "explainFr": "« Que Dieu nous donne un autre jour » : au revoir."
      },
      {
        "id": "mo-s1c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Go home\" in Mooré?",
        "questionFr": "Comment dit-on « Rentrer chez soi » en mooré ?",
        "correctAnswer": "Kuili",
        "options": [
          "Wẽnd na kõ-d nindaare",
          "Mam waame",
          "Y kabr tɩ m looge",
          "Kuili"
        ],
        "explain": "\"Kuili\" = Go home.",
        "explainFr": "« Kuili » = Rentrer chez soi."
      },
      {
        "id": "mo-s1c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Good evening\" in Mooré?",
        "questionFr": "Comment dit-on « Bonsoir » en mooré ?",
        "correctAnswer": "Ne y zaabre",
        "options": [
          "Kuili",
          "Y kabr tɩ m looge",
          "Ne y zaabre",
          "Neba fãa"
        ],
        "explain": "\"Y\" = you, polite or many: the same greeting works for a whole group.",
        "explainFr": "« Y » = vous, poli ou pluriel : la même salutation marche pour un groupe."
      },
      {
        "id": "mo-s1c3-q13",
        "type": "multiple-choice",
        "question": "You are leaving Yaaba's house. What do you say?",
        "questionFr": "Tu quittes la maison de Yaaba. Que dis-tu ?",
        "correctAnswer": "Wẽnd na kõ-d nindaare",
        "options": [
          "Wẽnd na kõ-d nindaare",
          "Ne y waoongo",
          "Ne y yibeoogo",
          "Zĩnd"
        ],
        "explain": "\"Wẽnd na kõ-d nindaare\" = may God give us another day: goodbye.",
        "explainFr": "« Wẽnd na kõ-d nindaare » = que Dieu nous donne un autre jour : au revoir."
      },
      {
        "id": "mo-s1c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Excuse me, I must go\" in Mooré?",
        "questionFr": "Comment dit-on « Excusez-moi, je dois partir » en mooré ?",
        "correctAnswer": "Y kabr tɩ m looge",
        "options": [
          "Y kabr tɩ m looge",
          "Kuili",
          "Ne y zaabre",
          "Mam waame"
        ],
        "explain": "\"Y kabr\" = excuse me; \"tɩ m looge\" = so that I leave.",
        "explainFr": "« Y kabr » = excusez-moi ; « tɩ m looge » = que je parte."
      },
      {
        "id": "mo-s1c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I have come\" in Mooré?",
        "questionFr": "Comment dit-on « Je suis venu » en mooré ?",
        "correctAnswer": "Mam waame",
        "options": [
          "Kuili",
          "Mam waame",
          "Y kabr tɩ m looge",
          "Neba fãa"
        ],
        "explain": "\"Mam waame\" = I have come.",
        "explainFr": "« Mam waame » = Je suis venu."
      },
      {
        "id": "mo-s1c3-q16",
        "type": "type-answer",
        "question": "Type \"I have come\" in Mooré",
        "questionFr": "Écris « Je suis venu » en mooré",
        "correctAnswer": "Mam waame",
        "explain": "\"Mam waame\" = I have come.",
        "explainFr": "« Mam waame » = Je suis venu."
      },
      {
        "id": "mo-s1c3-q17",
        "type": "multiple-choice",
        "question": "Noaga is back from Ouagadougou: \"Mam waame!\" What do you say?",
        "questionFr": "Noaga revient de Ouagadougou : « Mam waame ! » Que dis-tu ?",
        "correctAnswer": "Ne y waoongo",
        "options": [
          "Ne y waoongo",
          "Wẽnd na kõ-d nindaare",
          "Wẽnd na gãneg-y bãane",
          "Maan-m sugri"
        ],
        "explain": "\"Ne y waoongo\" = welcome. \"Mam waame\" = I have come.",
        "explainFr": "« Ne y waoongo » = bienvenue. « Mam waame » = je suis venu.",
        "talk": {
          "who": "ugo",
          "line": "Mam waame!",
          "wave": true,
          "reply": "Ne y waoongo!"
        }
      },
      {
        "id": "mo-s1c3-q18",
        "type": "type-answer",
        "question": "Type \"Everyone\" in Mooré",
        "questionFr": "Écris « Tout le monde » en mooré",
        "correctAnswer": "Neba fãa",
        "explain": "\"Neba\" = people, \"fãa\" = all.",
        "explainFr": "« Neba » = les gens, « fãa » = tous."
      },
      {
        "id": "mo-s1c3-q19",
        "type": "type-answer",
        "question": "Type \"Good evening\" in Mooré",
        "questionFr": "Écris « Bonsoir » en mooré",
        "correctAnswer": "Ne y zaabre",
        "explain": "\"Y\" = you, polite or many: the same greeting works for a whole group.",
        "explainFr": "« Y » = vous, poli ou pluriel : la même salutation marche pour un groupe."
      },
      {
        "id": "mo-s1c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Everyone\" in Mooré?",
        "questionFr": "Comment dit-on « Tout le monde » en mooré ?",
        "correctAnswer": "Neba fãa",
        "options": [
          "Ne y zaabre",
          "Y kabr tɩ m looge",
          "Neba fãa",
          "Kuili"
        ],
        "explain": "\"Neba\" = people, \"fãa\" = all.",
        "explainFr": "« Neba » = les gens, « fãa » = tous."
      }
    ]
  },
  {
    "id": "mo-s1c-4",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Zak rãmbã laafɩ? Asking after the family",
    "titleFr": "Zak rãmbã laafɩ ? Demander des nouvelles de la famille",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1c4-q1",
        "type": "multiple-choice",
        "question": "Yaaba asks you something. What does he want to know?",
        "questionFr": "Yaaba te demande quelque chose. Que veut-il savoir ?",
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
          "line": "Zak rãmbã laafɩ?",
          "reply": "Laafɩ bala!"
        }
      },
      {
        "id": "mo-s1c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Zak rãmba\" mean?",
        "questionFr": "Que veut dire « Zak rãmba » ?",
        "correctAnswer": "Family (the household)",
        "options": [
          "Children",
          "Sorry",
          "Family (the household)",
          "Is the family well?"
        ],
        "correctAnswerFr": "Famille (la maisonnée)",
        "optionsFr": [
          "Enfants",
          "Désolé",
          "Famille (la maisonnée)",
          "La famille va bien ?"
        ],
        "explain": "\"Zaka\" = the compound, the home; \"rãmba\" = the people: the household.",
        "explainFr": "« Zaka » = la concession, la maison ; « rãmba » = les gens : la maisonnée."
      },
      {
        "id": "mo-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Zak rãmbã laafɩ?\" mean?",
        "questionFr": "Que veut dire « Zak rãmbã laafɩ? » ?",
        "correctAnswer": "Is the family well?",
        "options": [
          "Greet your mother for me",
          "Is the family well?",
          "Your mother",
          "Family (the household)"
        ],
        "correctAnswerFr": "La famille va bien ?",
        "optionsFr": [
          "Salue ta mère pour moi",
          "La famille va bien ?",
          "Ta mère",
          "Famille (la maisonnée)"
        ],
        "explain": "\"Zak rãmbã laafɩ?\" = Is the family well?",
        "explainFr": "« Zak rãmbã laafɩ? » = La famille va bien ?"
      },
      {
        "id": "mo-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Fo ma\" mean?",
        "questionFr": "Que veut dire « Fo ma » ?",
        "correctAnswer": "Your mother",
        "options": [
          "Children",
          "Greet your mother for me",
          "Your mother",
          "Family (the household)"
        ],
        "correctAnswerFr": "Ta mère",
        "optionsFr": [
          "Enfants",
          "Salue ta mère pour moi",
          "Ta mère",
          "Famille (la maisonnée)"
        ],
        "explain": "\"Fo\" = your, \"ma\" = mother.",
        "explainFr": "« Fo » = ta, « ma » = mère."
      },
      {
        "id": "mo-s1c4-q5",
        "type": "multiple-choice",
        "question": "Rasmata says goodbye: \"Pʋʋs fo ma!\" What does she ask?",
        "questionFr": "Rasmata dit au revoir : « Pʋʋs fo ma ! » Que demande-t-elle ?",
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
          "line": "Pʋʋs fo ma!",
          "wave": true,
          "reply": "N-ye!"
        }
      },
      {
        "id": "mo-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Pʋʋs fo ma\" mean?",
        "questionFr": "Que veut dire « Pʋʋs fo ma » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Family (the household)",
          "Your mother",
          "Greet your mother for me",
          "Children"
        ],
        "correctAnswerFr": "Salue ta mère pour moi",
        "optionsFr": [
          "Famille (la maisonnée)",
          "Ta mère",
          "Salue ta mère pour moi",
          "Enfants"
        ],
        "explain": "\"Pʋʋs\" = greet: greet your mother.",
        "explainFr": "« Pʋʋs » = salue : salue ta mère."
      },
      {
        "id": "mo-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Yaafa\" mean?",
        "questionFr": "Que veut dire « Yaafa » ?",
        "correctAnswer": "Sorry",
        "options": [
          "Your mother",
          "Is the family well?",
          "Sorry",
          "Family (the household)"
        ],
        "correctAnswerFr": "Désolé",
        "optionsFr": [
          "Ta mère",
          "La famille va bien ?",
          "Désolé",
          "Famille (la maisonnée)"
        ],
        "explain": "\"Yaafa\" = sorry, pardon: when someone is hurt or sad.",
        "explainFr": "« Yaafa » = désolé, pardon : quand quelqu'un a mal ou est triste."
      },
      {
        "id": "mo-s1c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Kamba\" mean?",
        "questionFr": "Que veut dire « Kamba » ?",
        "correctAnswer": "Children",
        "options": [
          "Family (the household)",
          "Is the family well?",
          "Children",
          "Greet your mother for me"
        ],
        "correctAnswerFr": "Enfants",
        "optionsFr": [
          "Famille (la maisonnée)",
          "La famille va bien ?",
          "Enfants",
          "Salue ta mère pour moi"
        ],
        "explain": "\"Biiga\" = a child, \"kamba\" = children.",
        "explainFr": "« Biiga » = un enfant, « kamba » = des enfants."
      },
      {
        "id": "mo-s1c4-q9",
        "type": "multiple-choice",
        "question": "Noaga falls and hurts his knee. What do you say?",
        "questionFr": "Noaga tombe et se fait mal au genou. Que dis-tu ?",
        "correctAnswer": "Yaafa",
        "options": [
          "Yaafa",
          "Ne y waoongo",
          "Ne y yibeoogo",
          "D kẽnge"
        ],
        "explain": "\"Yaafa\" = sorry: when someone is hurt. \"Maan-m sugri\" = forgive me, for your own mistake.",
        "explainFr": "« Yaafa » = désolé : quand quelqu'un a mal. « Maan-m sugri » = pardonne-moi, pour ta propre erreur."
      },
      {
        "id": "mo-s1c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Mooré?",
        "questionFr": "Comment dit-on « Désolé » en mooré ?",
        "correctAnswer": "Yaafa",
        "options": [
          "Pʋʋs fo ma",
          "Kamba",
          "Yaafa",
          "Zak rãmba"
        ],
        "explain": "\"Yaafa\" = sorry, pardon: when someone is hurt or sad.",
        "explainFr": "« Yaafa » = désolé, pardon : quand quelqu'un a mal ou est triste."
      },
      {
        "id": "mo-s1c4-q11",
        "type": "type-answer",
        "question": "Type \"Your mother\" in Mooré",
        "questionFr": "Écris « Ta mère » en mooré",
        "correctAnswer": "Fo ma",
        "explain": "\"Fo\" = your, \"ma\" = mother.",
        "explainFr": "« Fo » = ta, « ma » = mère."
      },
      {
        "id": "mo-s1c4-q12",
        "type": "type-answer",
        "question": "Type \"Family (the household)\" in Mooré",
        "questionFr": "Écris « Famille (la maisonnée) » en mooré",
        "correctAnswer": "Zak rãmba",
        "explain": "\"Zaka\" = the compound, the home; \"rãmba\" = the people: the household.",
        "explainFr": "« Zaka » = la concession, la maison ; « rãmba » = les gens : la maisonnée."
      },
      {
        "id": "mo-s1c4-q13",
        "type": "multiple-choice",
        "question": "Which words mean \"family\"?",
        "questionFr": "Quels mots veulent dire « famille » ?",
        "correctAnswer": "Zak rãmba",
        "options": [
          "Zak rãmba",
          "Biiga",
          "Gũndgu",
          "Raaga"
        ]
      },
      {
        "id": "mo-s1c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Children\" in Mooré?",
        "questionFr": "Comment dit-on « Enfants » en mooré ?",
        "correctAnswer": "Kamba",
        "options": [
          "Pʋʋs fo ma",
          "Zak rãmba",
          "Kamba",
          "Yaafa"
        ],
        "explain": "\"Biiga\" = a child, \"kamba\" = children.",
        "explainFr": "« Biiga » = un enfant, « kamba » = des enfants."
      },
      {
        "id": "mo-s1c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Greet your mother for me\" in Mooré?",
        "questionFr": "Comment dit-on « Salue ta mère pour moi » en mooré ?",
        "correctAnswer": "Pʋʋs fo ma",
        "options": [
          "Pʋʋs fo ma",
          "Zak rãmbã laafɩ?",
          "Kamba",
          "Yaafa"
        ],
        "explain": "\"Pʋʋs\" = greet: greet your mother.",
        "explainFr": "« Pʋʋs » = salue : salue ta mère."
      },
      {
        "id": "mo-s1c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Is the family well?\" in Mooré?",
        "questionFr": "Comment dit-on « La famille va bien ? » en mooré ?",
        "correctAnswer": "Zak rãmbã laafɩ?",
        "options": [
          "Zak rãmbã laafɩ?",
          "Zak rãmba",
          "Kamba",
          "Pʋʋs fo ma"
        ],
        "explain": "\"Zak rãmbã laafɩ?\" = Is the family well?",
        "explainFr": "« Zak rãmbã laafɩ? » = La famille va bien ?"
      },
      {
        "id": "mo-s1c4-q17",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Wa ne koom.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Wa ne koom. »",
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
        "explain": "Bring the grandfather water, with both hands.",
        "explainFr": "Apporte de l'eau au grand-père, des deux mains.",
        "act": {
          "scene": "obi",
          "line": "Wa ne koom.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Your mother\" in Mooré?",
        "questionFr": "Comment dit-on « Ta mère » en mooré ?",
        "correctAnswer": "Fo ma",
        "options": [
          "Pʋʋs fo ma",
          "Zak rãmba",
          "Yaafa",
          "Fo ma"
        ],
        "explain": "\"Fo\" = your, \"ma\" = mother.",
        "explainFr": "« Fo » = ta, « ma » = mère."
      },
      {
        "id": "mo-s1c4-q19",
        "type": "type-answer",
        "question": "Type \"Is the family well?\" in Mooré",
        "questionFr": "Écris « La famille va bien ? » en mooré",
        "correctAnswer": "Zak rãmbã laafɩ",
        "explain": "\"Zak rãmbã laafɩ?\" = Is the family well?",
        "explainFr": "« Zak rãmbã laafɩ? » = La famille va bien ?"
      },
      {
        "id": "mo-s1c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Family (the household)\" in Mooré?",
        "questionFr": "Comment dit-on « Famille (la maisonnée) » en mooré ?",
        "correctAnswer": "Zak rãmba",
        "options": [
          "Zak rãmba",
          "Pʋʋs fo ma",
          "Yaafa",
          "Zak rãmbã laafɩ?"
        ],
        "explain": "\"Zaka\" = the compound, the home; \"rãmba\" = the people: the household.",
        "explainFr": "« Zaka » = la concession, la maison ; « rãmba » = les gens : la maisonnée."
      }
    ]
  },
  {
    "id": "mo-s1c-5",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Aunt (father's sister)\" in Mooré?",
        "questionFr": "Comment dit-on « Tante (sœur du père) » en mooré ?",
        "correctAnswer": "Pʋgdba",
        "options": [
          "Pʋgdba",
          "Yaab-raoogo",
          "Ba-bila",
          "Rõbende"
        ],
        "explain": "\"Pʋgdba\" = Aunt (father's sister).",
        "explainFr": "« Pʋgdba » = Tante (sœur du père)."
      },
      {
        "id": "mo-s1c5-q2",
        "type": "multiple-choice",
        "question": "What does \"Pʋʋs fo ma\" mean?",
        "questionFr": "Que veut dire « Pʋʋs fo ma » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Family (the household)",
          "Your mother",
          "Greet your mother for me",
          "Children"
        ],
        "correctAnswerFr": "Salue ta mère pour moi",
        "optionsFr": [
          "Famille (la maisonnée)",
          "Ta mère",
          "Salue ta mère pour moi",
          "Enfants"
        ],
        "explain": "\"Pʋʋs\" = greet: greet your mother.",
        "explainFr": "« Pʋʋs » = salue : salue ta mère."
      },
      {
        "id": "mo-s1c5-q3",
        "type": "multiple-choice",
        "question": "Noaga falls and hurts his knee. What do you say?",
        "questionFr": "Noaga tombe et se fait mal au genou. Que dis-tu ?",
        "correctAnswer": "Yaafa",
        "options": [
          "Yaafa",
          "Ne y waoongo",
          "Ne y yibeoogo",
          "D kẽnge"
        ],
        "explain": "\"Yaafa\" = sorry: when someone is hurt. \"Maan-m sugri\" = forgive me, for your own mistake.",
        "explainFr": "« Yaafa » = désolé : quand quelqu'un a mal. « Maan-m sugri » = pardonne-moi, pour ta propre erreur."
      },
      {
        "id": "mo-s1c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Yaab-raoogo\" mean?",
        "questionFr": "Que veut dire « Yaab-raoogo » ?",
        "correctAnswer": "Grandfather",
        "options": [
          "Grandmother",
          "Grandfather",
          "Uncle (father's younger brother)",
          "Crouch, bow down"
        ],
        "correctAnswerFr": "Grand-père",
        "optionsFr": [
          "Grand-mère",
          "Grand-père",
          "Oncle (frère cadet du père)",
          "S'accroupir, s'incliner"
        ],
        "explain": "\"Yaaba\" + \"raoogo\" (male) = grandfather.",
        "explainFr": "« Yaaba » + « raoogo » (mâle) = grand-père."
      },
      {
        "id": "mo-s1c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Hello (to someone who is tired)\" in Mooré?",
        "questionFr": "Comment dit-on « Bonjour (à quelqu’un de fatigué) » en mooré ?",
        "correctAnswer": "Ne y yaamse",
        "options": [
          "Ne y waoongo",
          "Ne y yaamse",
          "Zoa",
          "Zĩnd"
        ],
        "explain": "\"Yaamse\" = tiredness: said to someone coming back from work, with respect for their effort.",
        "explainFr": "« Yaamse » = fatigue : dit à quelqu'un qui rentre du travail, par respect pour son effort."
      },
      {
        "id": "mo-s1c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Yaafa\" mean?",
        "questionFr": "Que veut dire « Yaafa » ?",
        "correctAnswer": "Sorry",
        "options": [
          "Your mother",
          "Is the family well?",
          "Sorry",
          "Family (the household)"
        ],
        "correctAnswerFr": "Désolé",
        "optionsFr": [
          "Ta mère",
          "La famille va bien ?",
          "Désolé",
          "Famille (la maisonnée)"
        ],
        "explain": "\"Yaafa\" = sorry, pardon: when someone is hurt or sad.",
        "explainFr": "« Yaafa » = désolé, pardon : quand quelqu'un a mal ou est triste."
      },
      {
        "id": "mo-s1c5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Mooré?",
        "questionFr": "Comment dit-on « Assieds-toi » en mooré ?",
        "correctAnswer": "Zĩnd",
        "options": [
          "Zoa",
          "Ne y yaamse",
          "Biiga",
          "Zĩnd"
        ],
        "explain": "\"Zĩnd\" = Sit down.",
        "explainFr": "« Zĩnd » = Assieds-toi."
      },
      {
        "id": "mo-s1c5-q8",
        "type": "multiple-choice",
        "question": "What does \"Wẽnd na kõ-d nindaare\" mean?",
        "questionFr": "Que veut dire « Wẽnd na kõ-d nindaare » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "Excuse me, I must go",
          "I have come",
          "Good evening",
          "Goodbye"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Excusez-moi, je dois partir",
          "Je suis venu",
          "Bonsoir",
          "Au revoir"
        ],
        "explain": "\"May God give us another day\": goodbye.",
        "explainFr": "« Que Dieu nous donne un autre jour » : au revoir."
      },
      {
        "id": "mo-s1c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Grandmother\" in Mooré?",
        "questionFr": "Comment dit-on « Grand-mère » en mooré ?",
        "correctAnswer": "Yaab-poaka",
        "options": [
          "Ma",
          "Ba",
          "Yaab-poaka",
          "Yaab-raoogo"
        ],
        "explain": "\"Yaaba\" + \"poaka\" (female) = grandmother.",
        "explainFr": "« Yaaba » + « poaka » (femelle) = grand-mère."
      },
      {
        "id": "mo-s1c5-q10",
        "type": "multiple-choice",
        "question": "What does \"Ne y zaabre\" mean?",
        "questionFr": "Que veut dire « Ne y zaabre » ?",
        "correctAnswer": "Good evening",
        "options": [
          "Excuse me, I must go",
          "I have come",
          "Goodbye",
          "Good evening"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Excusez-moi, je dois partir",
          "Je suis venu",
          "Au revoir",
          "Bonsoir"
        ],
        "explain": "\"Y\" = you, polite or many: the same greeting works for a whole group.",
        "explainFr": "« Y » = vous, poli ou pluriel : la même salutation marche pour un groupe."
      },
      {
        "id": "mo-s1c5-q11",
        "type": "multiple-choice",
        "question": "What does \"Zoa\" mean?",
        "questionFr": "Que veut dire « Zoa » ?",
        "correctAnswer": "Friend",
        "options": [
          "Child",
          "Grandparent",
          "Friend",
          "Hello (to someone who is tired)"
        ],
        "correctAnswerFr": "Ami",
        "optionsFr": [
          "Enfant",
          "Grand-parent",
          "Ami",
          "Bonjour (à quelqu’un de fatigué)"
        ],
        "explain": "\"Zoa\" = Friend.",
        "explainFr": "« Zoa » = Ami."
      },
      {
        "id": "mo-s1c5-q12",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"Ne y yibeoogo!\" What do you answer, if you are a girl?",
        "questionFr": "Une femme âgée te salue : « Ne y yibeoogo ! » Que réponds-tu, si tu es une fille ?",
        "correctAnswer": "Ẽyyn, Ma",
        "options": [
          "Ẽyyn, Ma",
          "Naaba, zoa",
          "Ẽyyn, Ba",
          "Barka"
        ],
        "explain": "A girl answers \"Ẽyyn\", and an older woman is called \"Ma\". A boy would say \"Naaba, Ma\".",
        "explainFr": "Une fille répond « Ẽyyn », et on appelle une femme âgée « Ma ». Un garçon dirait « Naaba, Ma »."
      },
      {
        "id": "mo-s1c5-q13",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Wa ne koom.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Wa ne koom. »",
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
        "explain": "Bring the grandfather water, with both hands.",
        "explainFr": "Apporte de l'eau au grand-père, des deux mains.",
        "act": {
          "scene": "obi",
          "line": "Wa ne koom.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1c5-q14",
        "type": "type-answer",
        "question": "Type \"Friend\" in Mooré",
        "questionFr": "Écris « Ami » en mooré",
        "correctAnswer": "Zoa",
        "explain": "\"Zoa\" = Friend.",
        "explainFr": "« Zoa » = Ami."
      },
      {
        "id": "mo-s1c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Excuse me, I must go\" in Mooré?",
        "questionFr": "Comment dit-on « Excusez-moi, je dois partir » en mooré ?",
        "correctAnswer": "Y kabr tɩ m looge",
        "options": [
          "Y kabr tɩ m looge",
          "Kuili",
          "Ne y zaabre",
          "Mam waame"
        ],
        "explain": "\"Y kabr\" = excuse me; \"tɩ m looge\" = so that I leave.",
        "explainFr": "« Y kabr » = excusez-moi ; « tɩ m looge » = que je parte."
      },
      {
        "id": "mo-s1c5-q16",
        "type": "multiple-choice",
        "question": "Which words mean \"family\"?",
        "questionFr": "Quels mots veulent dire « famille » ?",
        "correctAnswer": "Zak rãmba",
        "options": [
          "Zak rãmba",
          "Biiga",
          "Gũndgu",
          "Raaga"
        ]
      },
      {
        "id": "mo-s1c5-q17",
        "type": "type-answer",
        "question": "Type \"Everyone\" in Mooré",
        "questionFr": "Écris « Tout le monde » en mooré",
        "correctAnswer": "Neba fãa",
        "explain": "\"Neba\" = people, \"fãa\" = all.",
        "explainFr": "« Neba » = les gens, « fãa » = tous."
      },
      {
        "id": "mo-s1c5-q18",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Ne y waoongo. Zĩnd.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Ne y waoongo. Zĩnd. »",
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
        "explain": "The grandfather welcomes you and says \"Zĩnd\" = sit down.",
        "explainFr": "Le grand-père t'accueille et dit « Zĩnd » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Ne y waoongo. Zĩnd.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1c5-q19",
        "type": "multiple-choice",
        "question": "You are sitting and Yaab-poaka walks in. What do you do?",
        "questionFr": "Tu es assis et Yaab-poaka entre. Que fais-tu ?",
        "correctAnswer": "Get up, bow a little and greet first",
        "options": [
          "Get up, bow a little and greet first",
          "Stay seated, say nothing",
          "Leave the room",
          "Call her by her first name"
        ],
        "correctAnswerFr": "Te lever, t'incliner un peu et saluer en premier",
        "optionsFr": [
          "Te lever, t'incliner un peu et saluer en premier",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Dire son prénom"
        ],
        "explain": "The younger person greets first, bowing or crouching a little (rõbende): \"Ne y yibeoogo, Yaaba\".",
        "explainFr": "Le plus jeune salue en premier, en s'inclinant ou en s'accroupissant un peu (rõbende) : « Ne y yibeoogo, Yaaba »."
      },
      {
        "id": "mo-s1c5-q20",
        "type": "multiple-choice",
        "question": "What does \"Mam waame\" mean?",
        "questionFr": "Que veut dire « Mam waame » ?",
        "correctAnswer": "I have come",
        "options": [
          "I have come",
          "Excuse me, I must go",
          "Goodbye",
          "Good evening"
        ],
        "correctAnswerFr": "Je suis venu",
        "optionsFr": [
          "Je suis venu",
          "Excusez-moi, je dois partir",
          "Au revoir",
          "Bonsoir"
        ],
        "explain": "\"Mam waame\" = I have come.",
        "explainFr": "« Mam waame » = Je suis venu."
      }
    ]
  },
  {
    "id": "mo-s1c-6",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A visit to Yaaba Kulga",
    "titleFr": "Une visite chez Yaaba Kulga",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1c6-q1",
        "type": "multiple-choice",
        "question": "You arrive at Yaaba Kulga's house in the morning. What do you say?",
        "questionFr": "Tu arrives chez Yaaba Kulga le matin. Que dis-tu ?",
        "correctAnswer": "Ne y yibeoogo, Yaaba",
        "options": [
          "Ne y yibeoogo, Yaaba",
          "Ne y yʋngo, Yaaba",
          "Wẽnd na kõ-d nindaare, Yaaba",
          "Maan-m sugri, Yaaba"
        ],
        "talk": {
          "who": "elder",
          "line": "Ne y waoongo!",
          "wave": true
        }
      },
      {
        "id": "mo-s1c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Mooré?",
        "questionFr": "Comment dit-on « Enfant » en mooré ?",
        "correctAnswer": "Biiga",
        "options": [
          "Ne y waoongo",
          "Zĩnd",
          "Zoa",
          "Biiga"
        ],
        "explain": "\"Biiga\" = Child.",
        "explainFr": "« Biiga » = Enfant."
      },
      {
        "id": "mo-s1c6-q3",
        "type": "multiple-choice",
        "question": "How do you greet the grandfather politely in the morning?",
        "questionFr": "Comment salues-tu poliment le grand-père le matin ?",
        "correctAnswer": "Ne y yibeoogo, Yaaba",
        "options": [
          "Ne y yibeoogo, Yaaba",
          "Laafɩ bee, zoa",
          "Wẽnd na kõ-d bilfu",
          "Fo me"
        ],
        "explain": "With an elder, use the full greeting and a title: Yaaba (grandparent), Ba (father), Ma (mother). \"Zoa\" is for friends.",
        "explainFr": "Avec un ancien, utilise la salutation entière et un titre : Yaaba (grand-parent), Ba (père), Ma (mère). « Zoa » est pour les amis."
      },
      {
        "id": "mo-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Zĩnd.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Zĩnd. »",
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
        "explain": "\"Zĩnd\" = sit down.",
        "explainFr": "« Zĩnd » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Zĩnd.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1c6-q5",
        "type": "type-answer",
        "question": "Type \"Family (the household)\" in Mooré",
        "questionFr": "Écris « Famille (la maisonnée) » en mooré",
        "correctAnswer": "Zak rãmba",
        "explain": "\"Zaka\" = the compound, the home; \"rãmba\" = the people: the household.",
        "explainFr": "« Zaka » = la concession, la maison ; « rãmba » = les gens : la maisonnée."
      },
      {
        "id": "mo-s1c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Zĩnd\" mean?",
        "questionFr": "Que veut dire « Zĩnd » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Friend",
          "Sit down",
          "Child",
          "Hello (to someone who is tired)"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Ami",
          "Assieds-toi",
          "Enfant",
          "Bonjour (à quelqu’un de fatigué)"
        ],
        "explain": "\"Zĩnd\" = Sit down.",
        "explainFr": "« Zĩnd » = Assieds-toi."
      },
      {
        "id": "mo-s1c6-q7",
        "type": "multiple-choice",
        "question": "An older woman comes in: \"Ne y yibeoogo!\" What do you answer, if you are a boy?",
        "questionFr": "Une femme âgée entre : « Ne y yibeoogo ! » Que réponds-tu, si tu es un garçon ?",
        "correctAnswer": "Naaba, Ma",
        "options": [
          "Naaba, Ma",
          "Naaba, Ba",
          "Naaba, zoa",
          "Maan-m sugri"
        ]
      },
      {
        "id": "mo-s1c6-q8",
        "type": "multiple-choice",
        "question": "What does \"Kuili\" mean?",
        "questionFr": "Que veut dire « Kuili » ?",
        "correctAnswer": "Go home",
        "options": [
          "I have come",
          "Go home",
          "Everyone",
          "Good evening"
        ],
        "correctAnswerFr": "Rentrer chez soi",
        "optionsFr": [
          "Je suis venu",
          "Rentrer chez soi",
          "Tout le monde",
          "Bonsoir"
        ],
        "explain": "\"Kuili\" = Go home.",
        "explainFr": "« Kuili » = Rentrer chez soi."
      },
      {
        "id": "mo-s1c6-q9",
        "type": "multiple-choice",
        "question": "What does \"Kamba\" mean?",
        "questionFr": "Que veut dire « Kamba » ?",
        "correctAnswer": "Children",
        "options": [
          "Family (the household)",
          "Is the family well?",
          "Children",
          "Greet your mother for me"
        ],
        "correctAnswerFr": "Enfants",
        "optionsFr": [
          "Famille (la maisonnée)",
          "La famille va bien ?",
          "Enfants",
          "Salue ta mère pour moi"
        ],
        "explain": "\"Biiga\" = a child, \"kamba\" = children.",
        "explainFr": "« Biiga » = un enfant, « kamba » = des enfants."
      },
      {
        "id": "mo-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Wa ne koom.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Wa ne koom. »",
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
        "explain": "Bring the grandfather water, with both hands.",
        "explainFr": "Apporte de l'eau au grand-père, des deux mains.",
        "act": {
          "scene": "obi",
          "line": "Wa ne koom.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1c6-q11",
        "type": "type-answer",
        "question": "Greet a room full of people in the morning.",
        "questionFr": "Salue une pièce pleine de monde le matin.",
        "correctAnswer": "Ne y yibeoogo, neba fãa"
      },
      {
        "id": "mo-s1c6-q12",
        "type": "multiple-choice",
        "question": "What does \"Pʋʋs fo ma\" mean?",
        "questionFr": "Que veut dire « Pʋʋs fo ma » ?",
        "correctAnswer": "Greet your mother for me",
        "options": [
          "Family (the household)",
          "Your mother",
          "Greet your mother for me",
          "Children"
        ],
        "correctAnswerFr": "Salue ta mère pour moi",
        "optionsFr": [
          "Famille (la maisonnée)",
          "Ta mère",
          "Salue ta mère pour moi",
          "Enfants"
        ],
        "explain": "\"Pʋʋs\" = greet: greet your mother.",
        "explainFr": "« Pʋʋs » = salue : salue ta mère."
      },
      {
        "id": "mo-s1c6-q13",
        "type": "multiple-choice",
        "question": "Yaaba tells you his leg hurts. What do you say?",
        "questionFr": "Yaaba te dit que sa jambe lui fait mal. Que dis-tu ?",
        "correctAnswer": "Yaafa, Yaaba",
        "options": [
          "Yaafa, Yaaba",
          "Ne y waoongo, Yaaba",
          "D kẽnge, Yaaba",
          "Ne y yibeoogo, Yaaba"
        ]
      },
      {
        "id": "mo-s1c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Go home\" in Mooré?",
        "questionFr": "Comment dit-on « Rentrer chez soi » en mooré ?",
        "correctAnswer": "Kuili",
        "options": [
          "Wẽnd na kõ-d nindaare",
          "Mam waame",
          "Y kabr tɩ m looge",
          "Kuili"
        ],
        "explain": "\"Kuili\" = Go home.",
        "explainFr": "« Kuili » = Rentrer chez soi."
      },
      {
        "id": "mo-s1c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Zak rãmba\" mean?",
        "questionFr": "Que veut dire « Zak rãmba » ?",
        "correctAnswer": "Family (the household)",
        "options": [
          "Children",
          "Sorry",
          "Family (the household)",
          "Is the family well?"
        ],
        "correctAnswerFr": "Famille (la maisonnée)",
        "optionsFr": [
          "Enfants",
          "Désolé",
          "Famille (la maisonnée)",
          "La famille va bien ?"
        ],
        "explain": "\"Zaka\" = the compound, the home; \"rãmba\" = the people: the household.",
        "explainFr": "« Zaka » = la concession, la maison ; « rãmba » = les gens : la maisonnée."
      },
      {
        "id": "mo-s1c6-q16",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Yik.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Yik. »",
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
        "explain": "\"Yik\" = stand up: it is time to go.",
        "explainFr": "« Yik » = lève-toi : il est l'heure de partir.",
        "act": {
          "scene": "obi",
          "line": "Yik.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1c6-q17",
        "type": "multiple-choice",
        "question": "What does \"Ba\" mean?",
        "questionFr": "Que veut dire « Ba » ?",
        "correctAnswer": "Father",
        "options": [
          "Father",
          "Mother",
          "Grandfather",
          "Aunt (father's sister)"
        ],
        "correctAnswerFr": "Père",
        "optionsFr": [
          "Père",
          "Mère",
          "Grand-père",
          "Tante (sœur du père)"
        ],
        "explain": "\"Ba\" = father, and a respect word for an older man.",
        "explainFr": "« Ba » = père, et un mot de respect pour un homme plus âgé."
      },
      {
        "id": "mo-s1c6-q18",
        "type": "multiple-choice",
        "question": "What does \"Mam waame\" mean?",
        "questionFr": "Que veut dire « Mam waame » ?",
        "correctAnswer": "I have come",
        "options": [
          "I have come",
          "Excuse me, I must go",
          "Goodbye",
          "Good evening"
        ],
        "correctAnswerFr": "Je suis venu",
        "optionsFr": [
          "Je suis venu",
          "Excusez-moi, je dois partir",
          "Au revoir",
          "Bonsoir"
        ],
        "explain": "\"Mam waame\" = I have come.",
        "explainFr": "« Mam waame » = Je suis venu."
      },
      {
        "id": "mo-s1c6-q19",
        "type": "multiple-choice",
        "question": "You leave. What do you say to Yaaba?",
        "questionFr": "Tu pars. Que dis-tu à Yaaba ?",
        "correctAnswer": "Wẽnd na kõ-d nindaare, Yaaba",
        "options": [
          "Wẽnd na kõ-d nindaare, Yaaba",
          "Ne y waoongo, Yaaba",
          "Yaafa, Yaaba",
          "Ne y yibeoogo, Yaaba"
        ]
      },
      {
        "id": "mo-s1c6-q20",
        "type": "multiple-choice",
        "question": "What does \"Rõbende\" mean?",
        "questionFr": "Que veut dire « Rõbende » ?",
        "correctAnswer": "Crouch, bow down",
        "options": [
          "Mother",
          "Aunt (father's sister)",
          "Father",
          "Crouch, bow down"
        ],
        "correctAnswerFr": "S'accroupir, s'incliner",
        "optionsFr": [
          "Mère",
          "Tante (sœur du père)",
          "Père",
          "S'accroupir, s'incliner"
        ],
        "explain": "To greet an elder you crouch or bow a little: rõbende.",
        "explainFr": "Pour saluer un ancien, on s'accroupit ou on s'incline un peu : rõbende."
      }
    ]
  },
  {
    "id": "mo-s1c-7",
    "stageId": "moore-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Yaaba Kulga's respect test",
    "titleFr": "L'épreuve du respect de Yaaba Kulga",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-s1c7-q1",
        "type": "multiple-choice",
        "question": "The grandfather's respect test. He offers you a calabash of water. What do you do?",
        "questionFr": "L'épreuve du respect. Le grand-père t'offre une calebasse d'eau. Que fais-tu ?",
        "correctAnswer": "Take it with both hands and give thanks",
        "options": [
          "Take it with both hands and give thanks",
          "Grab it with the left hand, saying nothing",
          "Say goodbye and leave",
          "Say no"
        ],
        "correctAnswerFr": "La prendre des deux mains et remercier",
        "optionsFr": [
          "La prendre des deux mains et remercier",
          "L'attraper de la main gauche sans rien dire",
          "Dire au revoir et partir",
          "Dire non"
        ],
        "talk": {
          "who": "elder",
          "line": "Rɩk koomã.",
          "wave": true,
          "reply": "Barka, Yaaba!"
        }
      },
      {
        "id": "mo-s1c7-m1",
        "type": "multiple-choice",
        "question": "You are sitting and Yaab-poaka walks in. What do you do?",
        "questionFr": "Tu es assis et Yaab-poaka entre. Que fais-tu ?",
        "correctAnswer": "Get up, bow a little and greet first",
        "options": [
          "Get up, bow a little and greet first",
          "Stay seated, say nothing",
          "Leave the room",
          "Call her by her first name"
        ],
        "correctAnswerFr": "Te lever, t'incliner un peu et saluer en premier",
        "optionsFr": [
          "Te lever, t'incliner un peu et saluer en premier",
          "Rester assis sans rien dire",
          "Quitter la pièce",
          "Dire son prénom"
        ],
        "explain": "The younger person greets first, bowing or crouching a little (rõbende): \"Ne y yibeoogo, Yaaba\".",
        "explainFr": "Le plus jeune salue en premier, en s'inclinant ou en s'accroupissant un peu (rõbende) : « Ne y yibeoogo, Yaaba »."
      },
      {
        "id": "mo-s1c7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Grandfather\" in Mooré?",
        "questionFr": "Comment dit-on « Grand-père » en mooré ?",
        "correctAnswer": "Yaab-raoogo",
        "options": [
          "Yaab-raoogo",
          "Yaab-poaka",
          "Ma",
          "Rõbende"
        ],
        "explain": "\"Yaaba\" + \"raoogo\" (male) = grandfather.",
        "explainFr": "« Yaaba » + « raoogo » (mâle) = grand-père."
      },
      {
        "id": "mo-s1c7-m3",
        "type": "multiple-choice",
        "question": "Which words mean \"family\"?",
        "questionFr": "Quels mots veulent dire « famille » ?",
        "correctAnswer": "Zak rãmba",
        "options": [
          "Zak rãmba",
          "Biiga",
          "Gũndgu",
          "Raaga"
        ]
      },
      {
        "id": "mo-s1c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Mooré?",
        "questionFr": "Comment dit-on « Bienvenue » en mooré ?",
        "correctAnswer": "Ne y waoongo",
        "options": [
          "Yaaba",
          "Ne y waoongo",
          "Zoa",
          "Zĩnd"
        ],
        "explain": "\"Ne y waoongo\" = Welcome.",
        "explainFr": "« Ne y waoongo » = Bienvenue."
      },
      {
        "id": "mo-s1c7-m5",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Wa ne koom.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Wa ne koom. »",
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
        "explain": "Bring the grandfather water, with both hands.",
        "explainFr": "Apporte de l'eau au grand-père, des deux mains.",
        "act": {
          "scene": "obi",
          "line": "Wa ne koom.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1c7-m6",
        "type": "multiple-choice",
        "question": "What does \"Fo ma\" mean?",
        "questionFr": "Que veut dire « Fo ma » ?",
        "correctAnswer": "Your mother",
        "options": [
          "Children",
          "Greet your mother for me",
          "Your mother",
          "Family (the household)"
        ],
        "correctAnswerFr": "Ta mère",
        "optionsFr": [
          "Enfants",
          "Salue ta mère pour moi",
          "Ta mère",
          "Famille (la maisonnée)"
        ],
        "explain": "\"Fo\" = your, \"ma\" = mother.",
        "explainFr": "« Fo » = ta, « ma » = mère."
      },
      {
        "id": "mo-s1c7-m7",
        "type": "multiple-choice",
        "question": "You hand Yaaba a calabash of water. How do you give it?",
        "questionFr": "Tu tends une calebasse d'eau à Yaaba. Comment la donnes-tu ?",
        "correctAnswer": "With both hands, bowing a little",
        "options": [
          "With both hands, bowing a little",
          "With the left hand",
          "You throw it",
          "You leave it on the floor"
        ],
        "correctAnswerFr": "Des deux mains, en t'inclinant un peu",
        "optionsFr": [
          "Des deux mains, en t'inclinant un peu",
          "De la main gauche",
          "Tu la lances",
          "Tu la poses par terre"
        ],
        "explain": "Give to an elder with both hands (or the right hand), bowing a little. Never with the left hand alone.",
        "explainFr": "On donne à un ancien des deux mains (ou de la main droite), en s'inclinant un peu. Jamais de la main gauche seule."
      },
      {
        "id": "mo-s1c7-m8",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Zĩnd.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Zĩnd. »",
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
        "explain": "\"Zĩnd\" = sit down.",
        "explainFr": "« Zĩnd » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Zĩnd.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-s1c7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Grandmother\" in Mooré?",
        "questionFr": "Comment dit-on « Grand-mère » en mooré ?",
        "correctAnswer": "Yaab-poaka",
        "options": [
          "Ma",
          "Ba",
          "Yaab-poaka",
          "Yaab-raoogo"
        ],
        "explain": "\"Yaaba\" + \"poaka\" (female) = grandmother.",
        "explainFr": "« Yaaba » + « poaka » (femelle) = grand-mère."
      },
      {
        "id": "mo-s1c7-m10",
        "type": "type-answer",
        "question": "Type \"Is the family well?\" in Mooré",
        "questionFr": "Écris « La famille va bien ? » en mooré",
        "correctAnswer": "Zak rãmbã laafɩ",
        "explain": "\"Zak rãmbã laafɩ?\" = Is the family well?",
        "explainFr": "« Zak rãmbã laafɩ? » = La famille va bien ?"
      },
      {
        "id": "mo-s1c7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Grandparent\" in Mooré?",
        "questionFr": "Comment dit-on « Grand-parent » en mooré ?",
        "correctAnswer": "Yaaba",
        "options": [
          "Yaaba",
          "Ne y yaamse",
          "Ne y waoongo",
          "Zoa"
        ],
        "explain": "\"Yaaba\" = grandfather or grandmother, and a respect word for a very old person.",
        "explainFr": "« Yaaba » = grand-père ou grand-mère, et un mot de respect pour une personne très âgée."
      },
      {
        "id": "mo-s1c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Mooré?",
        "questionFr": "Comment dit-on « Enfant » en mooré ?",
        "correctAnswer": "Biiga",
        "options": [
          "Ne y waoongo",
          "Zĩnd",
          "Zoa",
          "Biiga"
        ],
        "explain": "\"Biiga\" = Child.",
        "explainFr": "« Biiga » = Enfant."
      },
      {
        "id": "mo-s1c7-m13",
        "type": "multiple-choice",
        "question": "What does \"Ne y yaamse\" mean?",
        "questionFr": "Que veut dire « Ne y yaamse » ?",
        "correctAnswer": "Hello (to someone who is tired)",
        "options": [
          "Friend",
          "Hello (to someone who is tired)",
          "Sit down",
          "Child"
        ],
        "correctAnswerFr": "Bonjour (à quelqu’un de fatigué)",
        "optionsFr": [
          "Ami",
          "Bonjour (à quelqu’un de fatigué)",
          "Assieds-toi",
          "Enfant"
        ],
        "explain": "\"Yaamse\" = tiredness: said to someone coming back from work, with respect for their effort.",
        "explainFr": "« Yaamse » = fatigue : dit à quelqu'un qui rentre du travail, par respect pour son effort."
      },
      {
        "id": "mo-s1c7-m14",
        "type": "multiple-choice",
        "question": "What does \"Wẽnd na kõ-d nindaare\" mean?",
        "questionFr": "Que veut dire « Wẽnd na kõ-d nindaare » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "Excuse me, I must go",
          "I have come",
          "Good evening",
          "Goodbye"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Excusez-moi, je dois partir",
          "Je suis venu",
          "Bonsoir",
          "Au revoir"
        ],
        "explain": "\"May God give us another day\": goodbye.",
        "explainFr": "« Que Dieu nous donne un autre jour » : au revoir."
      },
      {
        "id": "mo-s1c7-m15",
        "type": "type-answer",
        "question": "Type \"Your mother\" in Mooré",
        "questionFr": "Écris « Ta mère » en mooré",
        "correctAnswer": "Fo ma",
        "explain": "\"Fo\" = your, \"ma\" = mother.",
        "explainFr": "« Fo » = ta, « ma » = mère."
      },
      {
        "id": "mo-s1c7-m16",
        "type": "multiple-choice",
        "question": "What does \"Ne y zaabre\" mean?",
        "questionFr": "Que veut dire « Ne y zaabre » ?",
        "correctAnswer": "Good evening",
        "options": [
          "Excuse me, I must go",
          "I have come",
          "Goodbye",
          "Good evening"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Excusez-moi, je dois partir",
          "Je suis venu",
          "Au revoir",
          "Bonsoir"
        ],
        "explain": "\"Y\" = you, polite or many: the same greeting works for a whole group.",
        "explainFr": "« Y » = vous, poli ou pluriel : la même salutation marche pour un groupe."
      },
      {
        "id": "mo-s1c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Everyone\" in Mooré?",
        "questionFr": "Comment dit-on « Tout le monde » en mooré ?",
        "correctAnswer": "Neba fãa",
        "options": [
          "Ne y zaabre",
          "Y kabr tɩ m looge",
          "Neba fãa",
          "Kuili"
        ],
        "explain": "\"Neba\" = people, \"fãa\" = all.",
        "explainFr": "« Neba » = les gens, « fãa » = tous."
      },
      {
        "id": "mo-s1c7-m18",
        "type": "multiple-choice",
        "question": "What does \"Neba fãa\" mean?",
        "questionFr": "Que veut dire « Neba fãa » ?",
        "correctAnswer": "Everyone",
        "options": [
          "Go home",
          "Everyone",
          "I have come",
          "Excuse me, I must go"
        ],
        "correctAnswerFr": "Tout le monde",
        "optionsFr": [
          "Rentrer chez soi",
          "Tout le monde",
          "Je suis venu",
          "Excusez-moi, je dois partir"
        ],
        "explain": "\"Neba\" = people, \"fãa\" = all.",
        "explainFr": "« Neba » = les gens, « fãa » = tous."
      },
      {
        "id": "mo-s1c7-q20",
        "type": "multiple-choice",
        "question": "The grandfather smiles: \"Fo yaa biig sõngo!\" What does it mean?",
        "questionFr": "Le grand-père sourit : « Fo yaa biig sõngo ! » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Fo yaa\" = you are, \"biig sõngo\" = a good child. That is you now!",
        "explainFr": "« Fo yaa » = tu es, « biig sõngo » = un bon enfant. C'est toi maintenant !",
        "talk": {
          "who": "elder",
          "line": "Fo yaa biig sõngo!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // <<< new course end
  // Stage 1, Mission 1: Basic Greetings
  // Stage 1, Mission 2: Common Phrases
];
