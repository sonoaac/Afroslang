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
  // >>> stage-2 (art/lessons/moore_stage2.py)
  {
    "id": "mo-k2a-1",
    "stageId": "moore-stage-2",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ne y waoongo! Arriving at the chief's courtyard",
    "titleFr": "Ne y waoongo ! Arriver à la cour du chef",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2a1-q1",
        "type": "multiple-choice",
        "question": "You arrive at the chief's courtyard. Rasmata says \"Ne y waoongo! Kẽ!\" What does she mean?",
        "questionFr": "Tu arrives à la cour du chef. Rasmata dit « Ne y waoongo ! Kẽ ! » Que veut-elle dire ?",
        "correctAnswer": "Welcome! Come in!",
        "options": [
          "Welcome! Come in!",
          "Goodbye! Go home!",
          "Sit down! Eat!",
          "Good night! Sleep!"
        ],
        "correctAnswerFr": "Bienvenue ! Entre !",
        "optionsFr": [
          "Bienvenue ! Entre !",
          "Au revoir ! Rentre !",
          "Assieds-toi ! Mange !",
          "Bonne nuit ! Dors !"
        ],
        "talk": {
          "who": "ada",
          "line": "Ne y waoongo! Kẽ!",
          "wave": true,
          "reply": "Barka!"
        }
      },
      {
        "id": "mo-k2a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Na-yiri\" mean?",
        "questionFr": "Que veut dire « Na-yiri » ?",
        "correctAnswer": "The chief's house, the palace",
        "options": [
          "Hospitality",
          "Guest, stranger",
          "Sit here",
          "The chief's house, the palace"
        ],
        "correctAnswerFr": "La cour du chef, le palais",
        "optionsFr": [
          "Hospitalité",
          "Invité, étranger",
          "Assieds-toi ici",
          "La cour du chef, le palais"
        ],
        "explain": "\"Naaba\" = chief, \"yiri\" = house: na-yiri = the chief's house.",
        "explainFr": "« Naaba » = chef, « yiri » = maison : na-yiri = la maison du chef."
      },
      {
        "id": "mo-k2a1-q3",
        "type": "multiple-choice",
        "question": "What does \"Sãana\" mean?",
        "questionFr": "Que veut dire « Sãana » ?",
        "correctAnswer": "Guest, stranger",
        "options": [
          "Come in, enter",
          "Hospitality",
          "The chief's house, the palace",
          "Guest, stranger"
        ],
        "correctAnswerFr": "Invité, étranger",
        "optionsFr": [
          "Entre",
          "Hospitalité",
          "La cour du chef, le palais",
          "Invité, étranger"
        ],
        "explain": "\"Sãana\" = Guest, stranger.",
        "explainFr": "« Sãana » = Invité, étranger."
      },
      {
        "id": "mo-k2a1-q4",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Ne y waoongo. Zĩnd ka.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Ne y waoongo. Zĩnd ka. »",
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
        "explain": "The chief welcomes you and asks you to sit here.",
        "explainFr": "Le chef t'accueille et te demande de t'asseoir ici.",
        "act": {
          "scene": "obi",
          "line": "Ne y waoongo. Zĩnd ka.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2a1-q5",
        "type": "multiple-choice",
        "question": "What does \"Sãan-deegre\" mean?",
        "questionFr": "Que veut dire « Sãan-deegre » ?",
        "correctAnswer": "Hospitality",
        "options": [
          "Guest, stranger",
          "Hospitality",
          "Chief",
          "The chief's house, the palace"
        ],
        "correctAnswerFr": "Hospitalité",
        "optionsFr": [
          "Invité, étranger",
          "Hospitalité",
          "Chef",
          "La cour du chef, le palais"
        ],
        "explain": "\"Sãana\" = guest, \"deegre\" = welcome: taking care of the guest.",
        "explainFr": "« Sãana » = invité, « deegre » = accueil : bien recevoir l'invité."
      },
      {
        "id": "mo-k2a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Kẽ\" mean?",
        "questionFr": "Que veut dire « Kẽ » ?",
        "correctAnswer": "Come in, enter",
        "options": [
          "Chief",
          "Hospitality",
          "Come in, enter",
          "Sit here"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Chef",
          "Hospitalité",
          "Entre",
          "Assieds-toi ici"
        ],
        "explain": "\"Kẽ\" = Come in, enter.",
        "explainFr": "« Kẽ » = Entre."
      },
      {
        "id": "mo-k2a1-q7",
        "type": "multiple-choice",
        "question": "A guest arrives. What do the Mossi give first?",
        "questionFr": "Un invité arrive. Que donnent les Mossi en premier ?",
        "correctAnswer": "Water to drink",
        "options": [
          "Water to drink",
          "A gift of money",
          "Nothing until he asks",
          "A song"
        ],
        "correctAnswerFr": "De l'eau à boire",
        "optionsFr": [
          "De l'eau à boire",
          "Un cadeau d'argent",
          "Rien jusqu'à ce qu'il demande",
          "Une chanson"
        ],
        "explain": "Sãan-deegre: the guest is first given fresh water (koom) to drink, with both hands, and only then asked for news.",
        "explainFr": "Sãan-deegre : on donne d'abord à l'invité de l'eau fraîche (koom) à boire, des deux mains, et ensuite seulement on demande les nouvelles."
      },
      {
        "id": "mo-k2a1-q8",
        "type": "multiple-choice",
        "question": "What does \"Zĩnd ka\" mean?",
        "questionFr": "Que veut dire « Zĩnd ka » ?",
        "correctAnswer": "Sit here",
        "options": [
          "Chief",
          "Come in, enter",
          "The chief's house, the palace",
          "Sit here"
        ],
        "correctAnswerFr": "Assieds-toi ici",
        "optionsFr": [
          "Chef",
          "Entre",
          "La cour du chef, le palais",
          "Assieds-toi ici"
        ],
        "explain": "\"Zĩnd\" = sit, \"ka\" = here.",
        "explainFr": "« Zĩnd » = assieds-toi, « ka » = ici."
      },
      {
        "id": "mo-k2a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Naaba\" mean?",
        "questionFr": "Que veut dire « Naaba » ?",
        "correctAnswer": "Chief",
        "options": [
          "Guest, stranger",
          "Sit here",
          "Hospitality",
          "Chief"
        ],
        "correctAnswerFr": "Chef",
        "optionsFr": [
          "Invité, étranger",
          "Assieds-toi ici",
          "Hospitalité",
          "Chef"
        ],
        "explain": "\"Naaba\" = chief; the Mogho Naaba is the king of the Mossi in Ouagadougou.",
        "explainFr": "« Naaba » = chef ; le Mogho Naaba est le roi des Mossi à Ouagadougou."
      },
      {
        "id": "mo-k2a1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Chief\" in Mooré?",
        "questionFr": "Comment dit-on « Chef » en mooré ?",
        "correctAnswer": "Naaba",
        "options": [
          "Zĩnd ka",
          "Sãan-deegre",
          "Naaba",
          "Sãana"
        ],
        "explain": "\"Naaba\" = chief; the Mogho Naaba is the king of the Mossi in Ouagadougou.",
        "explainFr": "« Naaba » = chef ; le Mogho Naaba est le roi des Mossi à Ouagadougou."
      },
      {
        "id": "mo-k2a1-q11",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Wa ne koom n kõ sãana.\"",
        "questionFr": "Fais ce que dit Rasmata : « Wa ne koom n kõ sãana. »",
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
        "explain": "\"Wa ne koom n kõ sãana\" = bring water and give it to the guest.",
        "explainFr": "« Wa ne koom n kõ sãana » = apporte de l'eau et donne-la à l'invité.",
        "act": {
          "scene": "obi",
          "line": "Wa ne koom n kõ sãana.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2a1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Come in, enter\" in Mooré?",
        "questionFr": "Comment dit-on « Entre » en mooré ?",
        "correctAnswer": "Kẽ",
        "options": [
          "Sãan-deegre",
          "Kẽ",
          "Sãana",
          "Na-yiri"
        ],
        "explain": "\"Kẽ\" = Come in, enter.",
        "explainFr": "« Kẽ » = Entre."
      },
      {
        "id": "mo-k2a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Hospitality\" in Mooré?",
        "questionFr": "Comment dit-on « Hospitalité » en mooré ?",
        "correctAnswer": "Sãan-deegre",
        "options": [
          "Naaba",
          "Kẽ",
          "Na-yiri",
          "Sãan-deegre"
        ],
        "explain": "\"Sãana\" = guest, \"deegre\" = welcome: taking care of the guest.",
        "explainFr": "« Sãana » = invité, « deegre » = accueil : bien recevoir l'invité."
      },
      {
        "id": "mo-k2a1-q14",
        "type": "multiple-choice",
        "question": "Which word means \"guest\"?",
        "questionFr": "Quel mot veut dire « invité » ?",
        "correctAnswer": "Sãana",
        "options": [
          "Sãana",
          "Naaba",
          "Zoa",
          "Biiga"
        ]
      },
      {
        "id": "mo-k2a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Sit here\" in Mooré?",
        "questionFr": "Comment dit-on « Assieds-toi ici » en mooré ?",
        "correctAnswer": "Zĩnd ka",
        "options": [
          "Naaba",
          "Sãana",
          "Zĩnd ka",
          "Kẽ"
        ],
        "explain": "\"Zĩnd\" = sit, \"ka\" = here.",
        "explainFr": "« Zĩnd » = assieds-toi, « ka » = ici."
      },
      {
        "id": "mo-k2a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"The chief's house, the palace\" in Mooré?",
        "questionFr": "Comment dit-on « La cour du chef, le palais » en mooré ?",
        "correctAnswer": "Na-yiri",
        "options": [
          "Sãan-deegre",
          "Kẽ",
          "Na-yiri",
          "Zĩnd ka"
        ],
        "explain": "\"Naaba\" = chief, \"yiri\" = house: na-yiri = the chief's house.",
        "explainFr": "« Naaba » = chef, « yiri » = maison : na-yiri = la maison du chef."
      },
      {
        "id": "mo-k2a1-q17",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Sãana, wa ka.\"",
        "questionFr": "Fais ce que dit Rasmata : « Sãana, wa ka. »",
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
        "explain": "Rasmata calls the guest over: you!",
        "explainFr": "Rasmata appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "Sãana, wa ka.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2a1-q18",
        "type": "type-answer",
        "question": "Type \"Guest, stranger\" in Mooré",
        "questionFr": "Écris « Invité, étranger » en mooré",
        "correctAnswer": "Sãana",
        "explain": "\"Sãana\" = Guest, stranger.",
        "explainFr": "« Sãana » = Invité, étranger."
      },
      {
        "id": "mo-k2a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, stranger\" in Mooré?",
        "questionFr": "Comment dit-on « Invité, étranger » en mooré ?",
        "correctAnswer": "Sãana",
        "options": [
          "Na-yiri",
          "Zĩnd ka",
          "Naaba",
          "Sãana"
        ],
        "explain": "\"Sãana\" = Guest, stranger.",
        "explainFr": "« Sãana » = Invité, étranger."
      },
      {
        "id": "mo-k2a1-q20",
        "type": "type-answer",
        "question": "Type \"The chief's house, the palace\" in Mooré",
        "questionFr": "Écris « La cour du chef, le palais » en mooré",
        "correctAnswer": "Na-yiri",
        "explain": "\"Naaba\" = chief, \"yiri\" = house: na-yiri = the chief's house.",
        "explainFr": "« Naaba » = chef, « yiri » = maison : na-yiri = la maison du chef."
      }
    ]
  },
  {
    "id": "mo-k2a-2",
    "stageId": "moore-stage-2",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Barka wʋsgo, yel ka be: thank you and no problem",
    "titleFr": "Barka wʋsgo, yel ka be : merci et pas de problème",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2a2-q1",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Kõ-m koom tɩ m yũ.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Kõ-m koom tɩ m yũ. »",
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
        "explain": "\"Kõ-m koom tɩ m yũ\" = give me water to drink: the chief asks.",
        "explainFr": "« Kõ-m koom tɩ m yũ » = donne-moi de l'eau à boire : le chef demande.",
        "act": {
          "scene": "obi",
          "line": "Kõ-m koom tɩ m yũ.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Barka wʋsgo\" mean?",
        "questionFr": "Que veut dire « Barka wʋsgo » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Give me",
          "Thank you very much",
          "Yam",
          "Take"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Donne-moi",
          "Merci beaucoup",
          "Igname",
          "Prends"
        ],
        "explain": "\"Wʋsgo\" = a lot: thank you very much.",
        "explainFr": "« Wʋsgo » = beaucoup : merci beaucoup."
      },
      {
        "id": "mo-k2a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Yel ka be\" mean?",
        "questionFr": "Que veut dire « Yel ka be » ?",
        "correctAnswer": "No problem",
        "options": [
          "No problem",
          "Peanuts, groundnuts",
          "Yam",
          "Take"
        ],
        "correctAnswerFr": "Pas de problème",
        "optionsFr": [
          "Pas de problème",
          "Arachides",
          "Igname",
          "Prends"
        ],
        "explain": "\"Yelle\" = a problem, \"ka be\" = is not there: there is no problem.",
        "explainFr": "« Yelle » = un problème, « ka be » = n'est pas là : pas de problème."
      },
      {
        "id": "mo-k2a2-q4",
        "type": "multiple-choice",
        "question": "What does \"Ku\" mean?",
        "questionFr": "Que veut dire « Ku » ?",
        "correctAnswer": "Yam",
        "options": [
          "Take",
          "Peanuts, groundnuts",
          "Thank you very much",
          "Yam"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Prends",
          "Arachides",
          "Merci beaucoup",
          "Igname"
        ],
        "explain": "\"Ku\" = Yam.",
        "explainFr": "« Ku » = Igname."
      },
      {
        "id": "mo-k2a2-q5",
        "type": "multiple-choice",
        "question": "The chief thanks you: \"Barka wʋsgo!\" What do you answer?",
        "questionFr": "Le chef te remercie : « Barka wʋsgo ! » Que réponds-tu ?",
        "correctAnswer": "Yel ka be",
        "options": [
          "Yel ka be",
          "Barka wʋsgo",
          "Ne y yibeoogo",
          "Kẽ"
        ],
        "explain": "\"Yel ka be\" = no problem, it is nothing.",
        "explainFr": "« Yel ka be » = pas de problème, ce n'est rien.",
        "talk": {
          "who": "elder",
          "line": "Barka wʋsgo!",
          "wave": true,
          "reply": "Yel ka be!"
        }
      },
      {
        "id": "mo-k2a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Kõ-m\" mean?",
        "questionFr": "Que veut dire « Kõ-m » ?",
        "correctAnswer": "Give me",
        "options": [
          "No problem",
          "Give me",
          "Yam",
          "Take"
        ],
        "correctAnswerFr": "Donne-moi",
        "optionsFr": [
          "Pas de problème",
          "Donne-moi",
          "Igname",
          "Prends"
        ],
        "explain": "\"Kõ\" = give, \"-m\" = me.",
        "explainFr": "« Kõ » = donne, « -m » = moi."
      },
      {
        "id": "mo-k2a2-q7",
        "type": "multiple-choice",
        "question": "What does \"Rɩk\" mean?",
        "questionFr": "Que veut dire « Rɩk » ?",
        "correctAnswer": "Take",
        "options": [
          "Give me",
          "Peanuts, groundnuts",
          "Thank you very much",
          "Take"
        ],
        "correctAnswerFr": "Prends",
        "optionsFr": [
          "Donne-moi",
          "Arachides",
          "Merci beaucoup",
          "Prends"
        ],
        "explain": "\"Rɩk\" = Take.",
        "explainFr": "« Rɩk » = Prends."
      },
      {
        "id": "mo-k2a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Nanguri\" mean?",
        "questionFr": "Que veut dire « Nanguri » ?",
        "correctAnswer": "Peanuts, groundnuts",
        "options": [
          "Peanuts, groundnuts",
          "Take",
          "Give me",
          "No problem"
        ],
        "correctAnswerFr": "Arachides",
        "optionsFr": [
          "Arachides",
          "Prends",
          "Donne-moi",
          "Pas de problème"
        ],
        "explain": "\"Nanguri\" = Peanuts, groundnuts.",
        "explainFr": "« Nanguri » = Arachides."
      },
      {
        "id": "mo-k2a2-q9",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Wa ne ku n kõ-m.\"",
        "questionFr": "Fais ce que dit Rasmata : « Wa ne ku n kõ-m. »",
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
        "explain": "\"Wa ne ku n kõ-m\" = bring the yam and give it to me.",
        "explainFr": "« Wa ne ku n kõ-m » = apporte l'igname et donne-la-moi.",
        "act": {
          "scene": "obi",
          "line": "Wa ne ku n kõ-m.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2a2-q10",
        "type": "type-answer",
        "question": "Type \"Yam\" in Mooré",
        "questionFr": "Écris « Igname » en mooré",
        "correctAnswer": "Ku",
        "explain": "\"Ku\" = Yam.",
        "explainFr": "« Ku » = Igname."
      },
      {
        "id": "mo-k2a2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Peanuts, groundnuts\" in Mooré?",
        "questionFr": "Comment dit-on « Arachides » en mooré ?",
        "correctAnswer": "Nanguri",
        "options": [
          "Rɩk",
          "Nanguri",
          "Kõ-m",
          "Ku"
        ],
        "explain": "\"Nanguri\" = Peanuts, groundnuts.",
        "explainFr": "« Nanguri » = Arachides."
      },
      {
        "id": "mo-k2a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Take\" in Mooré?",
        "questionFr": "Comment dit-on « Prends » en mooré ?",
        "correctAnswer": "Rɩk",
        "options": [
          "Barka wʋsgo",
          "Rɩk",
          "Kõ-m",
          "Nanguri"
        ],
        "explain": "\"Rɩk\" = Take.",
        "explainFr": "« Rɩk » = Prends."
      },
      {
        "id": "mo-k2a2-q13",
        "type": "multiple-choice",
        "question": "Noaga holds out peanuts: \"Rɩk!\" What does he say?",
        "questionFr": "Noaga tend des arachides : « Rɩk ! » Que dit-il ?",
        "correctAnswer": "Take!",
        "options": [
          "Take!",
          "Give!",
          "Eat!",
          "Go!"
        ],
        "correctAnswerFr": "Prends !",
        "optionsFr": [
          "Prends !",
          "Donne !",
          "Mange !",
          "Va !"
        ],
        "talk": {
          "who": "ugo",
          "line": "Rɩk nanguri!",
          "reply": "Barka!"
        }
      },
      {
        "id": "mo-k2a2-q14",
        "type": "type-answer",
        "question": "Type \"No problem\" in Mooré",
        "questionFr": "Écris « Pas de problème » en mooré",
        "correctAnswer": "Yel ka be",
        "explain": "\"Yelle\" = a problem, \"ka be\" = is not there: there is no problem.",
        "explainFr": "« Yelle » = un problème, « ka be » = n'est pas là : pas de problème."
      },
      {
        "id": "mo-k2a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"No problem\" in Mooré?",
        "questionFr": "Comment dit-on « Pas de problème » en mooré ?",
        "correctAnswer": "Yel ka be",
        "options": [
          "Kõ-m",
          "Yel ka be",
          "Barka wʋsgo",
          "Ku"
        ],
        "explain": "\"Yelle\" = a problem, \"ka be\" = is not there: there is no problem.",
        "explainFr": "« Yelle » = un problème, « ka be » = n'est pas là : pas de problème."
      },
      {
        "id": "mo-k2a2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Yam\" in Mooré?",
        "questionFr": "Comment dit-on « Igname » en mooré ?",
        "correctAnswer": "Ku",
        "options": [
          "Nanguri",
          "Ku",
          "Yel ka be",
          "Kõ-m"
        ],
        "explain": "\"Ku\" = Yam.",
        "explainFr": "« Ku » = Igname."
      },
      {
        "id": "mo-k2a2-q17",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Rɩk gũndgu. »",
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
        "explain": "Help her: take the basket.",
        "explainFr": "Aide-la : prends le panier.",
        "act": {
          "scene": "obi",
          "line": "Rɩk gũndgu.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2a2-q18",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Mooré",
        "questionFr": "Écris « Merci beaucoup » en mooré",
        "correctAnswer": "Barka wʋsgo",
        "explain": "\"Wʋsgo\" = a lot: thank you very much.",
        "explainFr": "« Wʋsgo » = beaucoup : merci beaucoup."
      },
      {
        "id": "mo-k2a2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Mooré?",
        "questionFr": "Comment dit-on « Merci beaucoup » en mooré ?",
        "correctAnswer": "Barka wʋsgo",
        "options": [
          "Barka wʋsgo",
          "Kõ-m",
          "Nanguri",
          "Yel ka be"
        ],
        "explain": "\"Wʋsgo\" = a lot: thank you very much.",
        "explainFr": "« Wʋsgo » = beaucoup : merci beaucoup."
      },
      {
        "id": "mo-k2a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Give me\" in Mooré?",
        "questionFr": "Comment dit-on « Donne-moi » en mooré ?",
        "correctAnswer": "Kõ-m",
        "options": [
          "Yel ka be",
          "Kõ-m",
          "Barka wʋsgo",
          "Nanguri"
        ],
        "explain": "\"Kõ\" = give, \"-m\" = me.",
        "explainFr": "« Kõ » = donne, « -m » = moi."
      }
    ]
  },
  {
    "id": "mo-k2a-3",
    "stageId": "moore-stage-2",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Maan-m sugri! Saying sorry",
    "titleFr": "Maan-m sugri ! Demander pardon",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2a3-q1",
        "type": "multiple-choice",
        "question": "What does \"Mam tudgame\" mean?",
        "questionFr": "Que veut dire « Mam tudgame » ?",
        "correctAnswer": "I made a mistake",
        "options": [
          "It fell",
          "Sorry",
          "Forgive me",
          "I made a mistake"
        ],
        "correctAnswerFr": "Je me suis trompé",
        "optionsFr": [
          "Ça est tombé",
          "Désolé",
          "Pardonne-moi",
          "Je me suis trompé"
        ],
        "explain": "\"Tudgi\" = make a mistake.",
        "explainFr": "« Tudgi » = se tromper."
      },
      {
        "id": "mo-k2a3-q2",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Gũndgã lʋɩɩme! Rɩk-a.\"",
        "questionFr": "Fais ce que dit Rasmata : « Gũndgã lʋɩɩme! Rɩk-a. »",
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
        "explain": "\"Lʋɩɩme\" = it fell; \"rɩk-a\" = pick it up.",
        "explainFr": "« Lʋɩɩme » = c'est tombé ; « rɩk-a » = ramasse-le.",
        "act": {
          "scene": "obi",
          "line": "Gũndgã lʋɩɩme! Rɩk-a.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2a3-q3",
        "type": "multiple-choice",
        "question": "What does \"A lʋɩɩme\" mean?",
        "questionFr": "Que veut dire « A lʋɩɩme » ?",
        "correctAnswer": "It fell",
        "options": [
          "It fell",
          "Do not worry",
          "Sorry",
          "Be careful"
        ],
        "correctAnswerFr": "Ça est tombé",
        "optionsFr": [
          "Ça est tombé",
          "Ne t'inquiète pas",
          "Désolé",
          "Fais attention à toi"
        ],
        "explain": "\"Lʋɩ\" = fall.",
        "explainFr": "« Lʋɩ » = tomber."
      },
      {
        "id": "mo-k2a3-q4",
        "type": "multiple-choice",
        "question": "What does \"Maan-m sugri\" mean?",
        "questionFr": "Que veut dire « Maan-m sugri » ?",
        "correctAnswer": "Forgive me",
        "options": [
          "It fell",
          "Forgive me",
          "I made a mistake",
          "Do not worry"
        ],
        "correctAnswerFr": "Pardonne-moi",
        "optionsFr": [
          "Ça est tombé",
          "Pardonne-moi",
          "Je me suis trompé",
          "Ne t'inquiète pas"
        ],
        "explain": "\"Maan-m sugri\" = Forgive me.",
        "explainFr": "« Maan-m sugri » = Pardonne-moi."
      },
      {
        "id": "mo-k2a3-q5",
        "type": "multiple-choice",
        "question": "You give the chief salt instead of water. What do you say?",
        "questionFr": "Tu donnes du sel au chef au lieu de l'eau. Que dis-tu ?",
        "correctAnswer": "Mam tudgame, maan-m sugri",
        "options": [
          "Mam tudgame, maan-m sugri",
          "Yel ka be",
          "Barka wʋsgo",
          "Ne y waoongo"
        ],
        "explain": "\"Mam tudgame\" = I made a mistake; \"maan-m sugri\" = forgive me.",
        "explainFr": "« Mam tudgame » = je me suis trompé ; « maan-m sugri » = pardonne-moi."
      },
      {
        "id": "mo-k2a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Da maan yɩɩre\" mean?",
        "questionFr": "Que veut dire « Da maan yɩɩre » ?",
        "correctAnswer": "Do not worry",
        "options": [
          "I made a mistake",
          "Do not worry",
          "Sorry",
          "Be careful"
        ],
        "correctAnswerFr": "Ne t'inquiète pas",
        "optionsFr": [
          "Je me suis trompé",
          "Ne t'inquiète pas",
          "Désolé",
          "Fais attention à toi"
        ],
        "explain": "\"Yɩɩre\" = worry; \"da … \" = do not.",
        "explainFr": "« Yɩɩre » = souci ; « da … » = ne … pas."
      },
      {
        "id": "mo-k2a3-q7",
        "type": "multiple-choice",
        "question": "What does \"Gũus f menga\" mean?",
        "questionFr": "Que veut dire « Gũus f menga » ?",
        "correctAnswer": "Be careful",
        "options": [
          "It fell",
          "Forgive me",
          "Do not worry",
          "Be careful"
        ],
        "correctAnswerFr": "Fais attention à toi",
        "optionsFr": [
          "Ça est tombé",
          "Pardonne-moi",
          "Ne t'inquiète pas",
          "Fais attention à toi"
        ],
        "explain": "\"Gũus\" = watch, \"f menga\" = yourself.",
        "explainFr": "« Gũus » = surveille, « f menga » = toi-même."
      },
      {
        "id": "mo-k2a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Yaafa\" mean?",
        "questionFr": "Que veut dire « Yaafa » ?",
        "correctAnswer": "Sorry",
        "options": [
          "It fell",
          "I made a mistake",
          "Be careful",
          "Sorry"
        ],
        "correctAnswerFr": "Désolé",
        "optionsFr": [
          "Ça est tombé",
          "Je me suis trompé",
          "Fais attention à toi",
          "Désolé"
        ],
        "explain": "\"Yaafa\" = Sorry.",
        "explainFr": "« Yaafa » = Désolé."
      },
      {
        "id": "mo-k2a3-q9",
        "type": "multiple-choice",
        "question": "The chief answers \"Da maan yɩɩre.\" What does he mean?",
        "questionFr": "Le chef répond « Da maan yɩɩre. » Que veut-il dire ?",
        "correctAnswer": "Do not worry",
        "options": [
          "Do not worry",
          "Go away",
          "Bring more",
          "Sit down"
        ],
        "correctAnswerFr": "Ne t'inquiète pas",
        "optionsFr": [
          "Ne t'inquiète pas",
          "Va-t-en",
          "Apporte encore",
          "Assieds-toi"
        ],
        "talk": {
          "who": "elder",
          "line": "Da maan yɩɩre."
        }
      },
      {
        "id": "mo-k2a3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Do not worry\" in Mooré?",
        "questionFr": "Comment dit-on « Ne t'inquiète pas » en mooré ?",
        "correctAnswer": "Da maan yɩɩre",
        "options": [
          "Da maan yɩɩre",
          "Gũus f menga",
          "Yaafa",
          "A lʋɩɩme"
        ],
        "explain": "\"Yɩɩre\" = worry; \"da … \" = do not.",
        "explainFr": "« Yɩɩre » = souci ; « da … » = ne … pas."
      },
      {
        "id": "mo-k2a3-q11",
        "type": "type-answer",
        "question": "Type \"Forgive me\" in Mooré",
        "questionFr": "Écris « Pardonne-moi » en mooré",
        "correctAnswer": "Maan-m sugri",
        "explain": "\"Maan-m sugri\" = Forgive me.",
        "explainFr": "« Maan-m sugri » = Pardonne-moi."
      },
      {
        "id": "mo-k2a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Be careful\" in Mooré?",
        "questionFr": "Comment dit-on « Fais attention à toi » en mooré ?",
        "correctAnswer": "Gũus f menga",
        "options": [
          "A lʋɩɩme",
          "Gũus f menga",
          "Da maan yɩɩre",
          "Mam tudgame"
        ],
        "explain": "\"Gũus\" = watch, \"f menga\" = yourself.",
        "explainFr": "« Gũus » = surveille, « f menga » = toi-même."
      },
      {
        "id": "mo-k2a3-q13",
        "type": "multiple-choice",
        "question": "Rasmata cuts her hand. What do you say?",
        "questionFr": "Rasmata se coupe la main. Que dis-tu ?",
        "correctAnswer": "Yaafa",
        "options": [
          "Yaafa",
          "Mam tudgame",
          "Ne y waoongo",
          "Rɩk"
        ],
        "explain": "\"Yaafa\" = sorry, when someone is hurt. \"Maan-m sugri\" = forgive me, for your own mistake.",
        "explainFr": "« Yaafa » = désolé, quand quelqu'un a mal. « Maan-m sugri » = pardonne-moi, pour ta propre erreur."
      },
      {
        "id": "mo-k2a3-q14",
        "type": "type-answer",
        "question": "Type \"It fell\" in Mooré",
        "questionFr": "Écris « Ça est tombé » en mooré",
        "correctAnswer": "A lʋɩɩme",
        "explain": "\"Lʋɩ\" = fall.",
        "explainFr": "« Lʋɩ » = tomber."
      },
      {
        "id": "mo-k2a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Mooré?",
        "questionFr": "Comment dit-on « Désolé » en mooré ?",
        "correctAnswer": "Yaafa",
        "options": [
          "Yaafa",
          "Da maan yɩɩre",
          "A lʋɩɩme",
          "Mam tudgame"
        ],
        "explain": "\"Yaafa\" = Sorry.",
        "explainFr": "« Yaafa » = Désolé."
      },
      {
        "id": "mo-k2a3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Mooré?",
        "questionFr": "Comment dit-on « Je me suis trompé » en mooré ?",
        "correctAnswer": "Mam tudgame",
        "options": [
          "Maan-m sugri",
          "Yaafa",
          "Mam tudgame",
          "Gũus f menga"
        ],
        "explain": "\"Tudgi\" = make a mistake.",
        "explainFr": "« Tudgi » = se tromper."
      },
      {
        "id": "mo-k2a3-q17",
        "type": "multiple-choice",
        "question": "The ground is slippery. Noaga says \"Gũus f menga!\" What does he mean?",
        "questionFr": "Le sol est glissant. Noaga dit « Gũus f menga ! » Que veut-il dire ?",
        "correctAnswer": "Be careful!",
        "options": [
          "Be careful!",
          "Run!",
          "Sit down!",
          "Thank you!"
        ],
        "correctAnswerFr": "Fais attention !",
        "optionsFr": [
          "Fais attention !",
          "Cours !",
          "Assieds-toi !",
          "Merci !"
        ],
        "talk": {
          "who": "ugo",
          "line": "Gũus f menga!"
        }
      },
      {
        "id": "mo-k2a3-q18",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Mooré",
        "questionFr": "Écris « Je me suis trompé » en mooré",
        "correctAnswer": "Mam tudgame",
        "explain": "\"Tudgi\" = make a mistake.",
        "explainFr": "« Tudgi » = se tromper."
      },
      {
        "id": "mo-k2a3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Forgive me\" in Mooré?",
        "questionFr": "Comment dit-on « Pardonne-moi » en mooré ?",
        "correctAnswer": "Maan-m sugri",
        "options": [
          "Maan-m sugri",
          "Da maan yɩɩre",
          "Gũus f menga",
          "A lʋɩɩme"
        ],
        "explain": "\"Maan-m sugri\" = Forgive me.",
        "explainFr": "« Maan-m sugri » = Pardonne-moi."
      },
      {
        "id": "mo-k2a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It fell\" in Mooré?",
        "questionFr": "Comment dit-on « Ça est tombé » en mooré ?",
        "correctAnswer": "A lʋɩɩme",
        "options": [
          "A lʋɩɩme",
          "Mam tudgame",
          "Yaafa",
          "Maan-m sugri"
        ],
        "explain": "\"Lʋɩ\" = fall.",
        "explainFr": "« Lʋɩ » = tomber."
      }
    ]
  },
  {
    "id": "mo-k2a-4",
    "stageId": "moore-stage-2",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Wa! Kẽng! Tibo's bendre and the warba",
    "titleFr": "Wa ! Kẽng ! Le bendre de Tibo et la warba",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2a4-q1",
        "type": "multiple-choice",
        "question": "Tibo beats his bendre. What is a bendre?",
        "questionFr": "Tibo frappe son bendre. Qu'est-ce qu'un bendre ?",
        "correctAnswer": "A calabash drum",
        "options": [
          "A calabash drum",
          "A flute",
          "A cooking pot",
          "A chair"
        ],
        "correctAnswerFr": "Un tambour-calebasse",
        "optionsFr": [
          "Un tambour-calebasse",
          "Une flûte",
          "Une marmite",
          "Une chaise"
        ]
      },
      {
        "id": "mo-k2a4-q2",
        "type": "multiple-choice",
        "question": "What does \"Bendre\" mean?",
        "questionFr": "Que veut dire « Bendre » ?",
        "correctAnswer": "Calabash drum",
        "options": [
          "Come",
          "Song",
          "Calabash drum",
          "Dance"
        ],
        "correctAnswerFr": "Tambour-calebasse",
        "optionsFr": [
          "Viens",
          "Chanson",
          "Tambour-calebasse",
          "Danse"
        ],
        "explain": "\"Bendre\" = a big calabash with a skin on top: the talking drum of the Mossi court.",
        "explainFr": "« Bendre » = une grande calebasse couverte d'une peau : le tambour parleur de la cour mossi."
      },
      {
        "id": "mo-k2a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Warba\" mean?",
        "questionFr": "Que veut dire « Warba » ?",
        "correctAnswer": "Warba (a Mossi dance)",
        "options": [
          "Calabash drum",
          "Now",
          "Warba (a Mossi dance)",
          "Go"
        ],
        "correctAnswerFr": "Warba (une danse mossi)",
        "optionsFr": [
          "Tambour-calebasse",
          "Maintenant",
          "Warba (une danse mossi)",
          "Va"
        ],
        "explain": "\"Warba\" = a Mossi dance with quick steps and shaking shoulders, to drums.",
        "explainFr": "« Warba » = une danse mossi aux pas rapides, les épaules qui vibrent, au son des tambours."
      },
      {
        "id": "mo-k2a4-q4",
        "type": "multiple-choice",
        "question": "Do what Tibo says: \"Yik!\"",
        "questionFr": "Fais ce que dit Tibo : « Yik! »",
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
        "explain": "\"Yik\" = stand up.",
        "explainFr": "« Yik » = lève-toi.",
        "act": {
          "scene": "obi",
          "line": "Yik!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "mo-k2a4-q5",
        "type": "multiple-choice",
        "question": "What does \"Sao\" mean?",
        "questionFr": "Que veut dire « Sao » ?",
        "correctAnswer": "Dance",
        "options": [
          "Dance",
          "Calabash drum",
          "Song",
          "Come"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Danse",
          "Tambour-calebasse",
          "Chanson",
          "Viens"
        ],
        "explain": "\"Sao\" = Dance.",
        "explainFr": "« Sao » = Danse."
      },
      {
        "id": "mo-k2a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Yɩɩlle\" mean?",
        "questionFr": "Que veut dire « Yɩɩlle » ?",
        "correctAnswer": "Song",
        "options": [
          "Calabash drum",
          "Now",
          "Song",
          "Warba (a Mossi dance)"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Tambour-calebasse",
          "Maintenant",
          "Chanson",
          "Warba (une danse mossi)"
        ],
        "explain": "\"Yɩɩlle\" = Song.",
        "explainFr": "« Yɩɩlle » = Chanson."
      },
      {
        "id": "mo-k2a4-q7",
        "type": "multiple-choice",
        "question": "Do what Tibo says: \"Wa ka!\"",
        "questionFr": "Fais ce que dit Tibo : « Wa ka! »",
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
        "explain": "\"Wa ka\" = come here.",
        "explainFr": "« Wa ka » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Wa ka!",
          "npc": "obinna"
        }
      },
      {
        "id": "mo-k2a4-q8",
        "type": "multiple-choice",
        "question": "What does \"Wa\" mean?",
        "questionFr": "Que veut dire « Wa » ?",
        "correctAnswer": "Come",
        "options": [
          "Calabash drum",
          "Come",
          "Now",
          "Dance"
        ],
        "correctAnswerFr": "Viens",
        "optionsFr": [
          "Tambour-calebasse",
          "Viens",
          "Maintenant",
          "Danse"
        ],
        "explain": "\"Wa\" = Come.",
        "explainFr": "« Wa » = Viens."
      },
      {
        "id": "mo-k2a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Kẽng\" mean?",
        "questionFr": "Que veut dire « Kẽng » ?",
        "correctAnswer": "Go",
        "options": [
          "Go",
          "Warba (a Mossi dance)",
          "Dance",
          "Come"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "Va",
          "Warba (une danse mossi)",
          "Danse",
          "Viens"
        ],
        "explain": "\"Kẽng\" = Go.",
        "explainFr": "« Kẽng » = Va."
      },
      {
        "id": "mo-k2a4-q10",
        "type": "multiple-choice",
        "question": "Do what Tibo says: \"Kẽng rɩtgo!\"",
        "questionFr": "Fais ce que dit Tibo : « Kẽng rɩtgo! »",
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
        "explain": "\"Kẽng rɩtgo\" = go to the right.",
        "explainFr": "« Kẽng rɩtgo » = va à droite.",
        "act": {
          "scene": "obi",
          "line": "Kẽng rɩtgo!",
          "npc": "obinna"
        }
      },
      {
        "id": "mo-k2a4-q11",
        "type": "multiple-choice",
        "question": "What does \"Masã\" mean?",
        "questionFr": "Que veut dire « Masã » ?",
        "correctAnswer": "Now",
        "options": [
          "Dance",
          "Go",
          "Warba (a Mossi dance)",
          "Now"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "Danse",
          "Va",
          "Warba (une danse mossi)",
          "Maintenant"
        ],
        "explain": "\"Masã\" = Now.",
        "explainFr": "« Masã » = Maintenant."
      },
      {
        "id": "mo-k2a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Go\" in Mooré?",
        "questionFr": "Comment dit-on « Va » en mooré ?",
        "correctAnswer": "Kẽng",
        "options": [
          "Yɩɩlle",
          "Masã",
          "Kẽng",
          "Wa"
        ],
        "explain": "\"Kẽng\" = Go.",
        "explainFr": "« Kẽng » = Va."
      },
      {
        "id": "mo-k2a4-q13",
        "type": "multiple-choice",
        "question": "Do what Tibo says: \"Kẽng goabga!\"",
        "questionFr": "Fais ce que dit Tibo : « Kẽng goabga! »",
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
        "explain": "\"Kẽng goabga\" = go to the left.",
        "explainFr": "« Kẽng goabga » = va à gauche.",
        "act": {
          "scene": "obi",
          "line": "Kẽng goabga!",
          "npc": "obinna"
        }
      },
      {
        "id": "mo-k2a4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Come\" in Mooré?",
        "questionFr": "Comment dit-on « Viens » en mooré ?",
        "correctAnswer": "Wa",
        "options": [
          "Sao",
          "Yɩɩlle",
          "Wa",
          "Masã"
        ],
        "explain": "\"Wa\" = Come.",
        "explainFr": "« Wa » = Viens."
      },
      {
        "id": "mo-k2a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Dance\" in Mooré?",
        "questionFr": "Comment dit-on « Danse » en mooré ?",
        "correctAnswer": "Sao",
        "options": [
          "Yɩɩlle",
          "Masã",
          "Sao",
          "Bendre"
        ],
        "explain": "\"Sao\" = Dance.",
        "explainFr": "« Sao » = Danse."
      },
      {
        "id": "mo-k2a4-q16",
        "type": "multiple-choice",
        "question": "Do what Tibo says: \"Sao warba!\"",
        "questionFr": "Fais ce que dit Tibo : « Sao warba! »",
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
        "explain": "\"Sao!\" = dance!",
        "explainFr": "« Sao ! » = danse !",
        "act": {
          "scene": "obi",
          "line": "Sao warba!",
          "npc": "obinna"
        }
      },
      {
        "id": "mo-k2a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Song\" in Mooré?",
        "questionFr": "Comment dit-on « Chanson » en mooré ?",
        "correctAnswer": "Yɩɩlle",
        "options": [
          "Yɩɩlle",
          "Kẽng",
          "Warba",
          "Wa"
        ],
        "explain": "\"Yɩɩlle\" = Song.",
        "explainFr": "« Yɩɩlle » = Chanson."
      },
      {
        "id": "mo-k2a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Calabash drum\" in Mooré?",
        "questionFr": "Comment dit-on « Tambour-calebasse » en mooré ?",
        "correctAnswer": "Bendre",
        "options": [
          "Sao",
          "Bendre",
          "Wa",
          "Kẽng"
        ],
        "explain": "\"Bendre\" = a big calabash with a skin on top: the talking drum of the Mossi court.",
        "explainFr": "« Bendre » = une grande calebasse couverte d'une peau : le tambour parleur de la cour mossi."
      },
      {
        "id": "mo-k2a4-q19",
        "type": "multiple-choice",
        "question": "Do what Tibo says: \"Yaa sõama! Masã, zĩnd.\"",
        "questionFr": "Fais ce que dit Tibo : « Yaa sõama! Masã, zĩnd. »",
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
        "explain": "\"Masã\" = now; \"zĩnd\" = sit down.",
        "explainFr": "« Masã » = maintenant ; « zĩnd » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Yaa sõama! Masã, zĩnd.",
          "npc": "obinna"
        }
      },
      {
        "id": "mo-k2a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Warba (a Mossi dance)\" in Mooré?",
        "questionFr": "Comment dit-on « Warba (une danse mossi) » en mooré ?",
        "correctAnswer": "Warba",
        "options": [
          "Yɩɩlle",
          "Masã",
          "Kẽng",
          "Warba"
        ],
        "explain": "\"Warba\" = a Mossi dance with quick steps and shaking shoulders, to drums.",
        "explainFr": "« Warba » = une danse mossi aux pas rapides, les épaules qui vibrent, au son des tambours."
      }
    ]
  },
  {
    "id": "mo-k2a-5",
    "stageId": "moore-stage-2",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the chief's chest",
    "titleFr": "Révision : le coffre du chef",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2a5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Take\" in Mooré?",
        "questionFr": "Comment dit-on « Prends » en mooré ?",
        "correctAnswer": "Rɩk",
        "options": [
          "Barka wʋsgo",
          "Rɩk",
          "Kõ-m",
          "Nanguri"
        ],
        "explain": "\"Rɩk\" = Take.",
        "explainFr": "« Rɩk » = Prends."
      },
      {
        "id": "mo-k2a5-q2",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Gũndgã lʋɩɩme! Rɩk-a.\"",
        "questionFr": "Fais ce que dit Rasmata : « Gũndgã lʋɩɩme! Rɩk-a. »",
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
        "explain": "\"Lʋɩɩme\" = it fell; \"rɩk-a\" = pick it up.",
        "explainFr": "« Lʋɩɩme » = c'est tombé ; « rɩk-a » = ramasse-le.",
        "act": {
          "scene": "obi",
          "line": "Gũndgã lʋɩɩme! Rɩk-a.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2a5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Give me\" in Mooré?",
        "questionFr": "Comment dit-on « Donne-moi » en mooré ?",
        "correctAnswer": "Kõ-m",
        "options": [
          "Yel ka be",
          "Kõ-m",
          "Barka wʋsgo",
          "Nanguri"
        ],
        "explain": "\"Kõ\" = give, \"-m\" = me.",
        "explainFr": "« Kõ » = donne, « -m » = moi."
      },
      {
        "id": "mo-k2a5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Calabash drum\" in Mooré?",
        "questionFr": "Comment dit-on « Tambour-calebasse » en mooré ?",
        "correctAnswer": "Bendre",
        "options": [
          "Sao",
          "Bendre",
          "Wa",
          "Kẽng"
        ],
        "explain": "\"Bendre\" = a big calabash with a skin on top: the talking drum of the Mossi court.",
        "explainFr": "« Bendre » = une grande calebasse couverte d'une peau : le tambour parleur de la cour mossi."
      },
      {
        "id": "mo-k2a5-q5",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Rɩk gũndgu. »",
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
        "explain": "Help her: take the basket.",
        "explainFr": "Aide-la : prends le panier.",
        "act": {
          "scene": "obi",
          "line": "Rɩk gũndgu.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2a5-q6",
        "type": "multiple-choice",
        "question": "What does \"Zĩnd ka\" mean?",
        "questionFr": "Que veut dire « Zĩnd ka » ?",
        "correctAnswer": "Sit here",
        "options": [
          "Chief",
          "Come in, enter",
          "The chief's house, the palace",
          "Sit here"
        ],
        "correctAnswerFr": "Assieds-toi ici",
        "optionsFr": [
          "Chef",
          "Entre",
          "La cour du chef, le palais",
          "Assieds-toi ici"
        ],
        "explain": "\"Zĩnd\" = sit, \"ka\" = here.",
        "explainFr": "« Zĩnd » = assieds-toi, « ka » = ici."
      },
      {
        "id": "mo-k2a5-q7",
        "type": "multiple-choice",
        "question": "Do what Tibo says: \"Sao warba!\"",
        "questionFr": "Fais ce que dit Tibo : « Sao warba! »",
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
        "explain": "\"Sao!\" = dance!",
        "explainFr": "« Sao ! » = danse !",
        "act": {
          "scene": "obi",
          "line": "Sao warba!",
          "npc": "obinna"
        }
      },
      {
        "id": "mo-k2a5-q8",
        "type": "multiple-choice",
        "question": "What does \"Masã\" mean?",
        "questionFr": "Que veut dire « Masã » ?",
        "correctAnswer": "Now",
        "options": [
          "Dance",
          "Go",
          "Warba (a Mossi dance)",
          "Now"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "Danse",
          "Va",
          "Warba (une danse mossi)",
          "Maintenant"
        ],
        "explain": "\"Masã\" = Now.",
        "explainFr": "« Masã » = Maintenant."
      },
      {
        "id": "mo-k2a5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Come in, enter\" in Mooré?",
        "questionFr": "Comment dit-on « Entre » en mooré ?",
        "correctAnswer": "Kẽ",
        "options": [
          "Sãan-deegre",
          "Kẽ",
          "Sãana",
          "Na-yiri"
        ],
        "explain": "\"Kẽ\" = Come in, enter.",
        "explainFr": "« Kẽ » = Entre."
      },
      {
        "id": "mo-k2a5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry\" in Mooré?",
        "questionFr": "Comment dit-on « Désolé » en mooré ?",
        "correctAnswer": "Yaafa",
        "options": [
          "Yaafa",
          "Da maan yɩɩre",
          "A lʋɩɩme",
          "Mam tudgame"
        ],
        "explain": "\"Yaafa\" = Sorry.",
        "explainFr": "« Yaafa » = Désolé."
      },
      {
        "id": "mo-k2a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Sit here\" in Mooré?",
        "questionFr": "Comment dit-on « Assieds-toi ici » en mooré ?",
        "correctAnswer": "Zĩnd ka",
        "options": [
          "Naaba",
          "Sãana",
          "Zĩnd ka",
          "Kẽ"
        ],
        "explain": "\"Zĩnd\" = sit, \"ka\" = here.",
        "explainFr": "« Zĩnd » = assieds-toi, « ka » = ici."
      },
      {
        "id": "mo-k2a5-q12",
        "type": "multiple-choice",
        "question": "What does \"Sãan-deegre\" mean?",
        "questionFr": "Que veut dire « Sãan-deegre » ?",
        "correctAnswer": "Hospitality",
        "options": [
          "Guest, stranger",
          "Hospitality",
          "Chief",
          "The chief's house, the palace"
        ],
        "correctAnswerFr": "Hospitalité",
        "optionsFr": [
          "Invité, étranger",
          "Hospitalité",
          "Chef",
          "La cour du chef, le palais"
        ],
        "explain": "\"Sãana\" = guest, \"deegre\" = welcome: taking care of the guest.",
        "explainFr": "« Sãana » = invité, « deegre » = accueil : bien recevoir l'invité."
      },
      {
        "id": "mo-k2a5-q13",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Sãana, wa ka.\"",
        "questionFr": "Fais ce que dit Rasmata : « Sãana, wa ka. »",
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
        "explain": "Rasmata calls the guest over: you!",
        "explainFr": "Rasmata appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "Sãana, wa ka.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2a5-q14",
        "type": "type-answer",
        "question": "Type \"No problem\" in Mooré",
        "questionFr": "Écris « Pas de problème » en mooré",
        "correctAnswer": "Yel ka be",
        "explain": "\"Yelle\" = a problem, \"ka be\" = is not there: there is no problem.",
        "explainFr": "« Yelle » = un problème, « ka be » = n'est pas là : pas de problème."
      },
      {
        "id": "mo-k2a5-q15",
        "type": "multiple-choice",
        "question": "What does \"Kẽng\" mean?",
        "questionFr": "Que veut dire « Kẽng » ?",
        "correctAnswer": "Go",
        "options": [
          "Go",
          "Warba (a Mossi dance)",
          "Dance",
          "Come"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "Va",
          "Warba (une danse mossi)",
          "Danse",
          "Viens"
        ],
        "explain": "\"Kẽng\" = Go.",
        "explainFr": "« Kẽng » = Va."
      },
      {
        "id": "mo-k2a5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Forgive me\" in Mooré?",
        "questionFr": "Comment dit-on « Pardonne-moi » en mooré ?",
        "correctAnswer": "Maan-m sugri",
        "options": [
          "Maan-m sugri",
          "Da maan yɩɩre",
          "Gũus f menga",
          "A lʋɩɩme"
        ],
        "explain": "\"Maan-m sugri\" = Forgive me.",
        "explainFr": "« Maan-m sugri » = Pardonne-moi."
      },
      {
        "id": "mo-k2a5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Do not worry\" in Mooré?",
        "questionFr": "Comment dit-on « Ne t'inquiète pas » en mooré ?",
        "correctAnswer": "Da maan yɩɩre",
        "options": [
          "Da maan yɩɩre",
          "Gũus f menga",
          "Yaafa",
          "A lʋɩɩme"
        ],
        "explain": "\"Yɩɩre\" = worry; \"da … \" = do not.",
        "explainFr": "« Yɩɩre » = souci ; « da … » = ne … pas."
      },
      {
        "id": "mo-k2a5-q18",
        "type": "multiple-choice",
        "question": "You give the chief salt instead of water. What do you say?",
        "questionFr": "Tu donnes du sel au chef au lieu de l'eau. Que dis-tu ?",
        "correctAnswer": "Mam tudgame, maan-m sugri",
        "options": [
          "Mam tudgame, maan-m sugri",
          "Yel ka be",
          "Barka wʋsgo",
          "Ne y waoongo"
        ],
        "explain": "\"Mam tudgame\" = I made a mistake; \"maan-m sugri\" = forgive me.",
        "explainFr": "« Mam tudgame » = je me suis trompé ; « maan-m sugri » = pardonne-moi."
      },
      {
        "id": "mo-k2a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Go\" in Mooré?",
        "questionFr": "Comment dit-on « Va » en mooré ?",
        "correctAnswer": "Kẽng",
        "options": [
          "Yɩɩlle",
          "Masã",
          "Kẽng",
          "Wa"
        ],
        "explain": "\"Kẽng\" = Go.",
        "explainFr": "« Kẽng » = Va."
      },
      {
        "id": "mo-k2a5-q20",
        "type": "multiple-choice",
        "question": "What does \"Ku\" mean?",
        "questionFr": "Que veut dire « Ku » ?",
        "correctAnswer": "Yam",
        "options": [
          "Take",
          "Peanuts, groundnuts",
          "Thank you very much",
          "Yam"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Prends",
          "Arachides",
          "Merci beaucoup",
          "Igname"
        ],
        "explain": "\"Ku\" = Yam.",
        "explainFr": "« Ku » = Igname."
      }
    ]
  },
  {
    "id": "mo-k2a-6",
    "stageId": "moore-stage-2",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Gʋya: an evening at the chief's courtyard",
    "titleFr": "Gʋya : une soirée à la cour du chef",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2a6-q1",
        "type": "multiple-choice",
        "question": "Evening at the chief's courtyard. He asks \"Ne y zaabre! Laafɩ bee?\" What do you answer?",
        "questionFr": "Le soir à la cour du chef. Il demande « Ne y zaabre ! Laafɩ bee ? » Que réponds-tu ?",
        "correctAnswer": "Laafɩ bala, Naaba",
        "options": [
          "Laafɩ bala, Naaba",
          "Laafɩ bala, zoa",
          "Wẽnd na gãneg-y bãane",
          "Rɩk"
        ],
        "talk": {
          "who": "elder",
          "line": "Ne y zaabre! Laafɩ bee?",
          "wave": true,
          "reply": "Laafɩ bala, Naaba!"
        }
      },
      {
        "id": "mo-k2a6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Warba (a Mossi dance)\" in Mooré?",
        "questionFr": "Comment dit-on « Warba (une danse mossi) » en mooré ?",
        "correctAnswer": "Warba",
        "options": [
          "Yɩɩlle",
          "Masã",
          "Kẽng",
          "Warba"
        ],
        "explain": "\"Warba\" = a Mossi dance with quick steps and shaking shoulders, to drums.",
        "explainFr": "« Warba » = une danse mossi aux pas rapides, les épaules qui vibrent, au son des tambours."
      },
      {
        "id": "mo-k2a6-q3",
        "type": "multiple-choice",
        "question": "What does \"A lʋɩɩme\" mean?",
        "questionFr": "Que veut dire « A lʋɩɩme » ?",
        "correctAnswer": "It fell",
        "options": [
          "It fell",
          "Do not worry",
          "Sorry",
          "Be careful"
        ],
        "correctAnswerFr": "Ça est tombé",
        "optionsFr": [
          "Ça est tombé",
          "Ne t'inquiète pas",
          "Désolé",
          "Fais attention à toi"
        ],
        "explain": "\"Lʋɩ\" = fall.",
        "explainFr": "« Lʋɩ » = tomber."
      },
      {
        "id": "mo-k2a6-q4",
        "type": "multiple-choice",
        "question": "The chief offers the guest kola nuts (gʋya). What do they mean?",
        "questionFr": "Le chef offre des noix de cola (gʋya) à l'invité. Que veulent-elles dire ?",
        "correctAnswer": "Welcome and friendship",
        "options": [
          "Welcome and friendship",
          "Go away",
          "You must pay",
          "Nothing"
        ],
        "correctAnswerFr": "Bienvenue et amitié",
        "optionsFr": [
          "Bienvenue et amitié",
          "Va-t-en",
          "Tu dois payer",
          "Rien"
        ],
        "explain": "Gʋʋre (the kola nut, plural gʋya) is shared with guests and at weddings and namings: a sign of welcome and good will.",
        "explainFr": "La gʋʋre (noix de cola, pluriel gʋya) se partage avec les invités, aux mariages et aux baptêmes : un signe d'accueil et d'amitié."
      },
      {
        "id": "mo-k2a6-q5",
        "type": "multiple-choice",
        "question": "What does \"Kẽng\" mean?",
        "questionFr": "Que veut dire « Kẽng » ?",
        "correctAnswer": "Go",
        "options": [
          "Go",
          "Warba (a Mossi dance)",
          "Dance",
          "Come"
        ],
        "correctAnswerFr": "Va",
        "optionsFr": [
          "Va",
          "Warba (une danse mossi)",
          "Danse",
          "Viens"
        ],
        "explain": "\"Kẽng\" = Go.",
        "explainFr": "« Kẽng » = Va."
      },
      {
        "id": "mo-k2a6-q6",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Zĩnd ka.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Zĩnd ka. »",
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
          "line": "Zĩnd ka.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2a6-q7",
        "type": "multiple-choice",
        "question": "Rasmata cuts her hand. What do you say?",
        "questionFr": "Rasmata se coupe la main. Que dis-tu ?",
        "correctAnswer": "Yaafa",
        "options": [
          "Yaafa",
          "Mam tudgame",
          "Ne y waoongo",
          "Rɩk"
        ],
        "explain": "\"Yaafa\" = sorry, when someone is hurt. \"Maan-m sugri\" = forgive me, for your own mistake.",
        "explainFr": "« Yaafa » = désolé, quand quelqu'un a mal. « Maan-m sugri » = pardonne-moi, pour ta propre erreur."
      },
      {
        "id": "mo-k2a6-q8",
        "type": "multiple-choice",
        "question": "What does \"Warba\" mean?",
        "questionFr": "Que veut dire « Warba » ?",
        "correctAnswer": "Warba (a Mossi dance)",
        "options": [
          "Calabash drum",
          "Now",
          "Warba (a Mossi dance)",
          "Go"
        ],
        "correctAnswerFr": "Warba (une danse mossi)",
        "optionsFr": [
          "Tambour-calebasse",
          "Maintenant",
          "Warba (une danse mossi)",
          "Va"
        ],
        "explain": "\"Warba\" = a Mossi dance with quick steps and shaking shoulders, to drums.",
        "explainFr": "« Warba » = une danse mossi aux pas rapides, les épaules qui vibrent, au son des tambours."
      },
      {
        "id": "mo-k2a6-q9",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Wa ne koom n kõ sãana.\"",
        "questionFr": "Fais ce que dit Rasmata : « Wa ne koom n kõ sãana. »",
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
        "explain": "Water for the guest first.",
        "explainFr": "D'abord l'eau pour l'invité.",
        "act": {
          "scene": "obi",
          "line": "Wa ne koom n kõ sãana.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2a6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Yam\" in Mooré?",
        "questionFr": "Comment dit-on « Igname » en mooré ?",
        "correctAnswer": "Ku",
        "options": [
          "Nanguri",
          "Ku",
          "Yel ka be",
          "Kõ-m"
        ],
        "explain": "\"Ku\" = Yam.",
        "explainFr": "« Ku » = Igname."
      },
      {
        "id": "mo-k2a6-q11",
        "type": "multiple-choice",
        "question": "Tibo beats his bendre. What is a bendre?",
        "questionFr": "Tibo frappe son bendre. Qu'est-ce qu'un bendre ?",
        "correctAnswer": "A calabash drum",
        "options": [
          "A calabash drum",
          "A flute",
          "A cooking pot",
          "A chair"
        ],
        "correctAnswerFr": "Un tambour-calebasse",
        "optionsFr": [
          "Un tambour-calebasse",
          "Une flûte",
          "Une marmite",
          "Une chaise"
        ]
      },
      {
        "id": "mo-k2a6-q12",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Wa ne ku n kõ-m.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Wa ne ku n kõ-m. »",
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
        "explain": "The chief asks for the yam.",
        "explainFr": "Le chef demande l'igname.",
        "act": {
          "scene": "obi",
          "line": "Wa ne ku n kõ-m.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2a6-q13",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Mooré",
        "questionFr": "Écris « Merci beaucoup » en mooré",
        "correctAnswer": "Barka wʋsgo",
        "explain": "\"Wʋsgo\" = a lot: thank you very much.",
        "explainFr": "« Wʋsgo » = beaucoup : merci beaucoup."
      },
      {
        "id": "mo-k2a6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"The chief's house, the palace\" in Mooré?",
        "questionFr": "Comment dit-on « La cour du chef, le palais » en mooré ?",
        "correctAnswer": "Na-yiri",
        "options": [
          "Sãan-deegre",
          "Kẽ",
          "Na-yiri",
          "Zĩnd ka"
        ],
        "explain": "\"Naaba\" = chief, \"yiri\" = house: na-yiri = the chief's house.",
        "explainFr": "« Naaba » = chef, « yiri » = maison : na-yiri = la maison du chef."
      },
      {
        "id": "mo-k2a6-q15",
        "type": "multiple-choice",
        "question": "Do what Tibo says: \"Yik! Sao!\"",
        "questionFr": "Fais ce que dit Tibo : « Yik! Sao! »",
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
        "explain": "Tibo plays the bendre: dance!",
        "explainFr": "Tibo joue du bendre : danse !",
        "act": {
          "scene": "obi",
          "line": "Yik! Sao!",
          "npc": "obinna"
        }
      },
      {
        "id": "mo-k2a6-q16",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Mooré",
        "questionFr": "Écris « Je me suis trompé » en mooré",
        "correctAnswer": "Mam tudgame",
        "explain": "\"Tudgi\" = make a mistake.",
        "explainFr": "« Tudgi » = se tromper."
      },
      {
        "id": "mo-k2a6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Chief\" in Mooré?",
        "questionFr": "Comment dit-on « Chef » en mooré ?",
        "correctAnswer": "Naaba",
        "options": [
          "Zĩnd ka",
          "Sãan-deegre",
          "Naaba",
          "Sãana"
        ],
        "explain": "\"Naaba\" = chief; the Mogho Naaba is the king of the Mossi in Ouagadougou.",
        "explainFr": "« Naaba » = chef ; le Mogho Naaba est le roi des Mossi à Ouagadougou."
      },
      {
        "id": "mo-k2a6-q18",
        "type": "multiple-choice",
        "question": "You step on Noaga's foot while dancing. What do you say?",
        "questionFr": "Tu marches sur le pied de Noaga en dansant. Que dis-tu ?",
        "correctAnswer": "Maan-m sugri",
        "options": [
          "Maan-m sugri",
          "Ne y waoongo",
          "Kẽ",
          "Sao"
        ]
      },
      {
        "id": "mo-k2a6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Come in, enter\" in Mooré?",
        "questionFr": "Comment dit-on « Entre » en mooré ?",
        "correctAnswer": "Kẽ",
        "options": [
          "Sãan-deegre",
          "Kẽ",
          "Sãana",
          "Na-yiri"
        ],
        "explain": "\"Kẽ\" = Come in, enter.",
        "explainFr": "« Kẽ » = Entre."
      },
      {
        "id": "mo-k2a6-q20",
        "type": "multiple-choice",
        "question": "What does \"Sao\" mean?",
        "questionFr": "Que veut dire « Sao » ?",
        "correctAnswer": "Dance",
        "options": [
          "Dance",
          "Calabash drum",
          "Song",
          "Come"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Danse",
          "Tambour-calebasse",
          "Chanson",
          "Viens"
        ],
        "explain": "\"Sao\" = Dance.",
        "explainFr": "« Sao » = Danse."
      }
    ]
  },
  {
    "id": "mo-k2a-7",
    "stageId": "moore-stage-2",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The chief's test",
    "titleFr": "L'épreuve du chef",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2a7-q1",
        "type": "multiple-choice",
        "question": "The chief's test. You arrive while the chief and two old men sit in the shade. What do you do?",
        "questionFr": "L'épreuve du chef. Tu arrives quand le chef et deux vieillards sont assis à l'ombre. Que fais-tu ?",
        "correctAnswer": "Crouch a little and greet them all, the chief first",
        "options": [
          "Crouch a little and greet them all, the chief first",
          "Greet only the youngest",
          "Say nothing and sit",
          "Shout from the street"
        ],
        "correctAnswerFr": "T'accroupir un peu et les saluer tous, le chef en premier",
        "optionsFr": [
          "T'accroupir un peu et les saluer tous, le chef en premier",
          "Saluer seulement le plus jeune",
          "Ne rien dire et s'asseoir",
          "Crier depuis la rue"
        ],
        "explain": "Come close, crouch a little (rõbende) and greet them all, the chief first: \"Ne y yibeoogo, Naaba\".",
        "explainFr": "Approche, accroupis-toi un peu (rõbende) et salue-les tous, le chef en premier : « Ne y yibeoogo, Naaba ».",
        "talk": {
          "who": "elder",
          "line": "Ne y waoongo!",
          "wave": true,
          "reply": "Barka, Naaba!"
        }
      },
      {
        "id": "mo-k2a7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Come in, enter\" in Mooré?",
        "questionFr": "Comment dit-on « Entre » en mooré ?",
        "correctAnswer": "Kẽ",
        "options": [
          "Sãan-deegre",
          "Kẽ",
          "Sãana",
          "Na-yiri"
        ],
        "explain": "\"Kẽ\" = Come in, enter.",
        "explainFr": "« Kẽ » = Entre."
      },
      {
        "id": "mo-k2a7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Chief\" in Mooré?",
        "questionFr": "Comment dit-on « Chef » en mooré ?",
        "correctAnswer": "Naaba",
        "options": [
          "Zĩnd ka",
          "Sãan-deegre",
          "Naaba",
          "Sãana"
        ],
        "explain": "\"Naaba\" = chief; the Mogho Naaba is the king of the Mossi in Ouagadougou.",
        "explainFr": "« Naaba » = chef ; le Mogho Naaba est le roi des Mossi à Ouagadougou."
      },
      {
        "id": "mo-k2a7-m3",
        "type": "multiple-choice",
        "question": "What does \"Zĩnd ka\" mean?",
        "questionFr": "Que veut dire « Zĩnd ka » ?",
        "correctAnswer": "Sit here",
        "options": [
          "Chief",
          "Come in, enter",
          "The chief's house, the palace",
          "Sit here"
        ],
        "correctAnswerFr": "Assieds-toi ici",
        "optionsFr": [
          "Chef",
          "Entre",
          "La cour du chef, le palais",
          "Assieds-toi ici"
        ],
        "explain": "\"Zĩnd\" = sit, \"ka\" = here.",
        "explainFr": "« Zĩnd » = assieds-toi, « ka » = ici."
      },
      {
        "id": "mo-k2a7-m4",
        "type": "multiple-choice",
        "question": "What does \"Da maan yɩɩre\" mean?",
        "questionFr": "Que veut dire « Da maan yɩɩre » ?",
        "correctAnswer": "Do not worry",
        "options": [
          "I made a mistake",
          "Do not worry",
          "Sorry",
          "Be careful"
        ],
        "correctAnswerFr": "Ne t'inquiète pas",
        "optionsFr": [
          "Je me suis trompé",
          "Ne t'inquiète pas",
          "Désolé",
          "Fais attention à toi"
        ],
        "explain": "\"Yɩɩre\" = worry; \"da … \" = do not.",
        "explainFr": "« Yɩɩre » = souci ; « da … » = ne … pas."
      },
      {
        "id": "mo-k2a7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Calabash drum\" in Mooré?",
        "questionFr": "Comment dit-on « Tambour-calebasse » en mooré ?",
        "correctAnswer": "Bendre",
        "options": [
          "Sao",
          "Bendre",
          "Wa",
          "Kẽng"
        ],
        "explain": "\"Bendre\" = a big calabash with a skin on top: the talking drum of the Mossi court.",
        "explainFr": "« Bendre » = une grande calebasse couverte d'une peau : le tambour parleur de la cour mossi."
      },
      {
        "id": "mo-k2a7-m6",
        "type": "multiple-choice",
        "question": "What does \"Sao\" mean?",
        "questionFr": "Que veut dire « Sao » ?",
        "correctAnswer": "Dance",
        "options": [
          "Dance",
          "Calabash drum",
          "Song",
          "Come"
        ],
        "correctAnswerFr": "Danse",
        "optionsFr": [
          "Danse",
          "Tambour-calebasse",
          "Chanson",
          "Viens"
        ],
        "explain": "\"Sao\" = Dance.",
        "explainFr": "« Sao » = Danse."
      },
      {
        "id": "mo-k2a7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Mooré?",
        "questionFr": "Comment dit-on « Merci beaucoup » en mooré ?",
        "correctAnswer": "Barka wʋsgo",
        "options": [
          "Barka wʋsgo",
          "Kõ-m",
          "Nanguri",
          "Yel ka be"
        ],
        "explain": "\"Wʋsgo\" = a lot: thank you very much.",
        "explainFr": "« Wʋsgo » = beaucoup : merci beaucoup."
      },
      {
        "id": "mo-k2a7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Do not worry\" in Mooré?",
        "questionFr": "Comment dit-on « Ne t'inquiète pas » en mooré ?",
        "correctAnswer": "Da maan yɩɩre",
        "options": [
          "Da maan yɩɩre",
          "Gũus f menga",
          "Yaafa",
          "A lʋɩɩme"
        ],
        "explain": "\"Yɩɩre\" = worry; \"da … \" = do not.",
        "explainFr": "« Yɩɩre » = souci ; « da … » = ne … pas."
      },
      {
        "id": "mo-k2a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Yam\" in Mooré?",
        "questionFr": "Comment dit-on « Igname » en mooré ?",
        "correctAnswer": "Ku",
        "options": [
          "Nanguri",
          "Ku",
          "Yel ka be",
          "Kõ-m"
        ],
        "explain": "\"Ku\" = Yam.",
        "explainFr": "« Ku » = Igname."
      },
      {
        "id": "mo-k2a7-m10",
        "type": "multiple-choice",
        "question": "A guest arrives. What do the Mossi give first?",
        "questionFr": "Un invité arrive. Que donnent les Mossi en premier ?",
        "correctAnswer": "Water to drink",
        "options": [
          "Water to drink",
          "A gift of money",
          "Nothing until he asks",
          "A song"
        ],
        "correctAnswerFr": "De l'eau à boire",
        "optionsFr": [
          "De l'eau à boire",
          "Un cadeau d'argent",
          "Rien jusqu'à ce qu'il demande",
          "Une chanson"
        ],
        "explain": "Sãan-deegre: the guest is first given fresh water (koom) to drink, with both hands, and only then asked for news.",
        "explainFr": "Sãan-deegre : on donne d'abord à l'invité de l'eau fraîche (koom) à boire, des deux mains, et ensuite seulement on demande les nouvelles."
      },
      {
        "id": "mo-k2a7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"It fell\" in Mooré?",
        "questionFr": "Comment dit-on « Ça est tombé » en mooré ?",
        "correctAnswer": "A lʋɩɩme",
        "options": [
          "A lʋɩɩme",
          "Mam tudgame",
          "Yaafa",
          "Maan-m sugri"
        ],
        "explain": "\"Lʋɩ\" = fall.",
        "explainFr": "« Lʋɩ » = tomber."
      },
      {
        "id": "mo-k2a7-m12",
        "type": "multiple-choice",
        "question": "What does \"Yɩɩlle\" mean?",
        "questionFr": "Que veut dire « Yɩɩlle » ?",
        "correctAnswer": "Song",
        "options": [
          "Calabash drum",
          "Now",
          "Song",
          "Warba (a Mossi dance)"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Tambour-calebasse",
          "Maintenant",
          "Chanson",
          "Warba (une danse mossi)"
        ],
        "explain": "\"Yɩɩlle\" = Song.",
        "explainFr": "« Yɩɩlle » = Chanson."
      },
      {
        "id": "mo-k2a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Peanuts, groundnuts\" in Mooré?",
        "questionFr": "Comment dit-on « Arachides » en mooré ?",
        "correctAnswer": "Nanguri",
        "options": [
          "Rɩk",
          "Nanguri",
          "Kõ-m",
          "Ku"
        ],
        "explain": "\"Nanguri\" = Peanuts, groundnuts.",
        "explainFr": "« Nanguri » = Arachides."
      },
      {
        "id": "mo-k2a7-m14",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Wa ne koom n kõ sãana.\"",
        "questionFr": "Fais ce que dit Rasmata : « Wa ne koom n kõ sãana. »",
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
        "explain": "Water for the guest first.",
        "explainFr": "D'abord l'eau pour l'invité.",
        "act": {
          "scene": "obi",
          "line": "Wa ne koom n kõ sãana.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2a7-m15",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Mooré",
        "questionFr": "Écris « Merci beaucoup » en mooré",
        "correctAnswer": "Barka wʋsgo",
        "explain": "\"Wʋsgo\" = a lot: thank you very much.",
        "explainFr": "« Wʋsgo » = beaucoup : merci beaucoup."
      },
      {
        "id": "mo-k2a7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Forgive me\" in Mooré?",
        "questionFr": "Comment dit-on « Pardonne-moi » en mooré ?",
        "correctAnswer": "Maan-m sugri",
        "options": [
          "Maan-m sugri",
          "Da maan yɩɩre",
          "Gũus f menga",
          "A lʋɩɩme"
        ],
        "explain": "\"Maan-m sugri\" = Forgive me.",
        "explainFr": "« Maan-m sugri » = Pardonne-moi."
      },
      {
        "id": "mo-k2a7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Come\" in Mooré?",
        "questionFr": "Comment dit-on « Viens » en mooré ?",
        "correctAnswer": "Wa",
        "options": [
          "Sao",
          "Yɩɩlle",
          "Wa",
          "Masã"
        ],
        "explain": "\"Wa\" = Come.",
        "explainFr": "« Wa » = Viens."
      },
      {
        "id": "mo-k2a7-m18",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Wa ne ku n kõ-m.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Wa ne ku n kõ-m. »",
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
        "explain": "The chief asks for the yam.",
        "explainFr": "Le chef demande l'igname.",
        "act": {
          "scene": "obi",
          "line": "Wa ne ku n kõ-m.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2a7-q20",
        "type": "multiple-choice",
        "question": "The chief: \"Fo yaa biig sõngo!\" What are you?",
        "questionFr": "Le chef : « Fo yaa biig sõngo ! » Que es-tu ?",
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
        "explain": "\"Biig sõngo\" = a good, well-behaved child. Your title for this stage!",
        "explainFr": "« Biig sõngo » = un bon enfant, bien élevé. Ton titre !",
        "talk": {
          "who": "elder",
          "line": "Yaa sõama! Fo yaa biig sõngo!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "mo-k2b-1",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ãnda? Bõe? Who and what",
    "titleFr": "Ãnda ? Bõe ? Qui et quoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2b1-q1",
        "type": "multiple-choice",
        "question": "Someone knocks. The chief asks \"Ãnd n wa?\" What does he want to know?",
        "questionFr": "On frappe. Le chef demande « Ãnd n wa ? » Que veut-il savoir ?",
        "correctAnswer": "Who came",
        "options": [
          "Who came",
          "What time it is",
          "Where you live",
          "How you are"
        ],
        "correctAnswerFr": "Qui est venu",
        "optionsFr": [
          "Qui est venu",
          "Quelle heure il est",
          "Où tu habites",
          "Comment tu vas"
        ],
        "talk": {
          "who": "elder",
          "line": "Ãnd n wa?",
          "reply": "Mam la!"
        }
      },
      {
        "id": "mo-k2b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ãnda?\" mean?",
        "questionFr": "Que veut dire « Ãnda? » ?",
        "correctAnswer": "Who?",
        "options": [
          "Who came?",
          "What?",
          "What is it?",
          "Who?"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Qui est venu ?",
          "Quoi ?",
          "Qu'est-ce que c'est ?",
          "Qui ?"
        ],
        "explain": "\"Ãnda?\" = Who?",
        "explainFr": "« Ãnda? » = Qui ?"
      },
      {
        "id": "mo-k2b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Bõe?\" mean?",
        "questionFr": "Que veut dire « Bõe? » ?",
        "correctAnswer": "What?",
        "options": [
          "What?",
          "Like this, so",
          "What is it?",
          "Who came?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Quoi ?",
          "Comme ça",
          "Qu'est-ce que c'est ?",
          "Qui est venu ?"
        ],
        "explain": "\"Bõe?\" = What?",
        "explainFr": "« Bõe? » = Quoi ?"
      },
      {
        "id": "mo-k2b1-q4",
        "type": "multiple-choice",
        "question": "Noaga holds up a calabash drum. \"Yaa bõe?\" What is the answer?",
        "questionFr": "Noaga montre un tambour-calebasse. « Yaa bõe ? » Quelle est la réponse ?",
        "correctAnswer": "Yaa bendre",
        "options": [
          "Yaa bendre",
          "Yaa ku",
          "Yaa koom",
          "Yaa goeele"
        ],
        "talk": {
          "who": "ugo",
          "line": "Yaa bõe?"
        }
      },
      {
        "id": "mo-k2b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Yaa bõe?\" mean?",
        "questionFr": "Que veut dire « Yaa bõe? » ?",
        "correctAnswer": "What is it?",
        "options": [
          "Who?",
          "What is it?",
          "It is true",
          "What?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "C'est vrai",
          "Quoi ?"
        ],
        "explain": "\"Yaa\" = it is, \"bõe\" = what.",
        "explainFr": "« Yaa » = c'est, « bõe » = quoi."
      },
      {
        "id": "mo-k2b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ãnd n wa?\" mean?",
        "questionFr": "Que veut dire « Ãnd n wa? » ?",
        "correctAnswer": "Who came?",
        "options": [
          "What?",
          "Who?",
          "Who came?",
          "What is it?"
        ],
        "correctAnswerFr": "Qui est venu ?",
        "optionsFr": [
          "Quoi ?",
          "Qui ?",
          "Qui est venu ?",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Ãnd n wa?\" = Who came?",
        "explainFr": "« Ãnd n wa? » = Qui est venu ?"
      },
      {
        "id": "mo-k2b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Woto\" mean?",
        "questionFr": "Que veut dire « Woto » ?",
        "correctAnswer": "Like this, so",
        "options": [
          "Like this, so",
          "What is it?",
          "Who came?",
          "Who?"
        ],
        "correctAnswerFr": "Comme ça",
        "optionsFr": [
          "Comme ça",
          "Qu'est-ce que c'est ?",
          "Qui est venu ?",
          "Qui ?"
        ],
        "explain": "\"Woto\" = Like this, so.",
        "explainFr": "« Woto » = Comme ça."
      },
      {
        "id": "mo-k2b1-q8",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Ãnda",
        "options": [
          "Ãnda",
          "Bõe",
          "Bɛɛ",
          "Wãna"
        ]
      },
      {
        "id": "mo-k2b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Yaa sɩda\" mean?",
        "questionFr": "Que veut dire « Yaa sɩda » ?",
        "correctAnswer": "It is true",
        "options": [
          "What?",
          "Who?",
          "Who came?",
          "It is true"
        ],
        "correctAnswerFr": "C'est vrai",
        "optionsFr": [
          "Quoi ?",
          "Qui ?",
          "Qui est venu ?",
          "C'est vrai"
        ],
        "explain": "\"Sɩda\" = the truth.",
        "explainFr": "« Sɩda » = la vérité."
      },
      {
        "id": "mo-k2b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"What is it?\" in Mooré?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en mooré ?",
        "correctAnswer": "Yaa bõe?",
        "options": [
          "Ãnda?",
          "Yaa bõe?",
          "Yaa sɩda",
          "Bõe?"
        ],
        "explain": "\"Yaa\" = it is, \"bõe\" = what.",
        "explainFr": "« Yaa » = c'est, « bõe » = quoi."
      },
      {
        "id": "mo-k2b1-q11",
        "type": "multiple-choice",
        "question": "Rasmata: \"Tibo yaa bendre maanda.\" Noaga answers \"Yaa sɩda!\" What does he say?",
        "questionFr": "Rasmata : « Tibo yaa bendre maanda. » Noaga répond « Yaa sɩda ! » Que dit-il ?",
        "correctAnswer": "It is true!",
        "options": [
          "It is true!",
          "It is a lie!",
          "I do not know!",
          "Who?"
        ],
        "correctAnswerFr": "C'est vrai !",
        "optionsFr": [
          "C'est vrai !",
          "C'est faux !",
          "Je ne sais pas !",
          "Qui ?"
        ]
      },
      {
        "id": "mo-k2b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Mooré?",
        "questionFr": "Comment dit-on « Quoi ? » en mooré ?",
        "correctAnswer": "Bõe?",
        "options": [
          "Bõe?",
          "Ãnd n wa?",
          "Woto",
          "Yaa sɩda"
        ],
        "explain": "\"Bõe?\" = What?",
        "explainFr": "« Bõe? » = Quoi ?"
      },
      {
        "id": "mo-k2b1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Who came?\" in Mooré?",
        "questionFr": "Comment dit-on « Qui est venu ? » en mooré ?",
        "correctAnswer": "Ãnd n wa?",
        "options": [
          "Bõe?",
          "Ãnd n wa?",
          "Woto",
          "Yaa sɩda"
        ],
        "explain": "\"Ãnd n wa?\" = Who came?",
        "explainFr": "« Ãnd n wa? » = Qui est venu ?"
      },
      {
        "id": "mo-k2b1-q14",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Kõ-m koom tɩ m yũ.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Kõ-m koom tɩ m yũ. »",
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
        "explain": "The chief is thirsty.",
        "explainFr": "Le chef a soif.",
        "act": {
          "scene": "obi",
          "line": "Kõ-m koom tɩ m yũ.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"It is true\" in Mooré?",
        "questionFr": "Comment dit-on « C'est vrai » en mooré ?",
        "correctAnswer": "Yaa sɩda",
        "options": [
          "Yaa sɩda",
          "Ãnd n wa?",
          "Yaa bõe?",
          "Bõe?"
        ],
        "explain": "\"Sɩda\" = the truth.",
        "explainFr": "« Sɩda » = la vérité."
      },
      {
        "id": "mo-k2b1-q16",
        "type": "type-answer",
        "question": "Type \"Who?\" in Mooré",
        "questionFr": "Écris « Qui ? » en mooré",
        "correctAnswer": "Ãnda",
        "explain": "\"Ãnda?\" = Who?",
        "explainFr": "« Ãnda? » = Qui ?"
      },
      {
        "id": "mo-k2b1-q17",
        "type": "type-answer",
        "question": "Ask \"What is it?\"",
        "questionFr": "Demande « Qu'est-ce que c'est ? »",
        "correctAnswer": "Yaa bõe"
      },
      {
        "id": "mo-k2b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Like this, so\" in Mooré?",
        "questionFr": "Comment dit-on « Comme ça » en mooré ?",
        "correctAnswer": "Woto",
        "options": [
          "Ãnd n wa?",
          "Yaa bõe?",
          "Woto",
          "Yaa sɩda"
        ],
        "explain": "\"Woto\" = Like this, so.",
        "explainFr": "« Woto » = Comme ça."
      },
      {
        "id": "mo-k2b1-q19",
        "type": "type-answer",
        "question": "Type \"What?\" in Mooré",
        "questionFr": "Écris « Quoi ? » en mooré",
        "correctAnswer": "Bõe",
        "explain": "\"Bõe?\" = What?",
        "explainFr": "« Bõe? » = Quoi ?"
      },
      {
        "id": "mo-k2b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Mooré?",
        "questionFr": "Comment dit-on « Qui ? » en mooré ?",
        "correctAnswer": "Ãnda?",
        "options": [
          "Ãnda?",
          "Woto",
          "Yaa sɩda",
          "Yaa bõe?"
        ],
        "explain": "\"Ãnda?\" = Who?",
        "explainFr": "« Ãnda? » = Qui ?"
      }
    ]
  },
  {
    "id": "mo-k2b-2",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Bɛɛ? Fo kẽnda yɛ? Where",
    "titleFr": "Bɛɛ ? Fo kẽnda yɛ ? Où",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2b2-q1",
        "type": "multiple-choice",
        "question": "Noaga meets you on the road. What does he ask?",
        "questionFr": "Noaga te croise sur la route. Que demande-t-il ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Where are you going?",
          "What is your name?",
          "How are you?",
          "Who came?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Où vas-tu ?",
          "Comment tu t'appelles ?",
          "Ça va ?",
          "Qui est venu ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Fo kẽnda yɛ?",
          "reply": "Mam kẽnda zakẽ!"
        }
      },
      {
        "id": "mo-k2b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Bɛɛ?\" mean?",
        "questionFr": "Que veut dire « Bɛɛ? » ?",
        "correctAnswer": "Where is?",
        "options": [
          "Where?",
          "Where are you going?",
          "Near",
          "Where is?"
        ],
        "correctAnswerFr": "Où est ?",
        "optionsFr": [
          "Où ?",
          "Où vas-tu ?",
          "Près",
          "Où est ?"
        ],
        "explain": "\"Raagã bɛɛ?\" = where is the market?",
        "explainFr": "« Raagã bɛɛ ? » = où est le marché ?"
      },
      {
        "id": "mo-k2b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Yɛ?\" mean?",
        "questionFr": "Que veut dire « Yɛ? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Far",
          "Where?",
          "Where are you going?",
          "Near"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Loin",
          "Où ?",
          "Où vas-tu ?",
          "Près"
        ],
        "explain": "\"Yɛ?\" = Where?",
        "explainFr": "« Yɛ? » = Où ?"
      },
      {
        "id": "mo-k2b2-q4",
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
        "explain": "Where is the market? Go straight.",
        "explainFr": "Où est le marché ? Va tout droit.",
        "place": {
          "kind": "road",
          "line": "Raagã bɛɛ? Kẽng susi!"
        }
      },
      {
        "id": "mo-k2b2-q5",
        "type": "multiple-choice",
        "question": "What does \"Fo kẽnda yɛ?\" mean?",
        "questionFr": "Que veut dire « Fo kẽnda yɛ? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Near",
          "Where are you going?",
          "Where?",
          "Far"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Près",
          "Où vas-tu ?",
          "Où ?",
          "Loin"
        ],
        "explain": "\"Kẽnda\" = are going.",
        "explainFr": "« Kẽnda » = vas."
      },
      {
        "id": "mo-k2b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Mam kẽnda zakẽ\" mean?",
        "questionFr": "Que veut dire « Mam kẽnda zakẽ » ?",
        "correctAnswer": "I am going home",
        "options": [
          "I am going home",
          "Where?",
          "Where are you going?",
          "Where is?"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Je rentre à la maison",
          "Où ?",
          "Où vas-tu ?",
          "Où est ?"
        ],
        "explain": "\"Zakẽ\" = at home, to the house.",
        "explainFr": "« Zakẽ » = à la maison."
      },
      {
        "id": "mo-k2b2-q7",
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
        "explain": "Where is the school? Turn right.",
        "explainFr": "Où est l'école ? Tourne à droite.",
        "place": {
          "kind": "road",
          "line": "Lekollã bɛɛ? Gõdg rɩtgo!"
        }
      },
      {
        "id": "mo-k2b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Pẽ\" mean?",
        "questionFr": "Que veut dire « Pẽ » ?",
        "correctAnswer": "Near",
        "options": [
          "Where?",
          "Where are you going?",
          "Near",
          "Far"
        ],
        "correctAnswerFr": "Près",
        "optionsFr": [
          "Où ?",
          "Où vas-tu ?",
          "Près",
          "Loin"
        ],
        "explain": "\"Pẽ\" = Near.",
        "explainFr": "« Pẽ » = Près."
      },
      {
        "id": "mo-k2b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Zãrga\" mean?",
        "questionFr": "Que veut dire « Zãrga » ?",
        "correctAnswer": "Far",
        "options": [
          "Where are you going?",
          "Far",
          "I am going home",
          "Near"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Où vas-tu ?",
          "Loin",
          "Je rentre à la maison",
          "Près"
        ],
        "explain": "\"Zãrga\" = Far.",
        "explainFr": "« Zãrga » = Loin."
      },
      {
        "id": "mo-k2b2-q10",
        "type": "multiple-choice",
        "question": "\"Lekollã pẽ.\" Is the school near or far?",
        "questionFr": "« Lekollã pẽ. » L'école est près ou loin ?",
        "correctAnswer": "Near",
        "options": [
          "Near",
          "Far",
          "Closed",
          "New"
        ],
        "correctAnswerFr": "Près",
        "optionsFr": [
          "Près",
          "Loin",
          "Fermée",
          "Nouvelle"
        ]
      },
      {
        "id": "mo-k2b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Near\" in Mooré?",
        "questionFr": "Comment dit-on « Près » en mooré ?",
        "correctAnswer": "Pẽ",
        "options": [
          "Yɛ?",
          "Zãrga",
          "Pẽ",
          "Mam kẽnda zakẽ"
        ],
        "explain": "\"Pẽ\" = Near.",
        "explainFr": "« Pẽ » = Près."
      },
      {
        "id": "mo-k2b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Mooré?",
        "questionFr": "Comment dit-on « Loin » en mooré ?",
        "correctAnswer": "Zãrga",
        "options": [
          "Yɛ?",
          "Zãrga",
          "Pẽ",
          "Bɛɛ?"
        ],
        "explain": "\"Zãrga\" = Far.",
        "explainFr": "« Zãrga » = Loin."
      },
      {
        "id": "mo-k2b2-q13",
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
        "explain": "Where is home? Turn left.",
        "explainFr": "Où est la maison ? Tourne à gauche.",
        "place": {
          "kind": "road",
          "line": "Zakã bɛɛ? Gõdg goabga!"
        }
      },
      {
        "id": "mo-k2b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Mooré?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en mooré ?",
        "correctAnswer": "Mam kẽnda zakẽ",
        "options": [
          "Fo kẽnda yɛ?",
          "Yɛ?",
          "Mam kẽnda zakẽ",
          "Pẽ"
        ],
        "explain": "\"Zakẽ\" = at home, to the house.",
        "explainFr": "« Zakẽ » = à la maison."
      },
      {
        "id": "mo-k2b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Mooré?",
        "questionFr": "Comment dit-on « Où ? » en mooré ?",
        "correctAnswer": "Yɛ?",
        "options": [
          "Fo kẽnda yɛ?",
          "Bɛɛ?",
          "Yɛ?",
          "Mam kẽnda zakẽ"
        ],
        "explain": "\"Yɛ?\" = Where?",
        "explainFr": "« Yɛ? » = Où ?"
      },
      {
        "id": "mo-k2b2-q16",
        "type": "multiple-choice",
        "question": "Ouagadougou is a day away on foot. Is it near or far?",
        "questionFr": "Ouagadougou est à un jour de marche. Près ou loin ?",
        "correctAnswer": "Zãrga",
        "options": [
          "Zãrga",
          "Pẽ",
          "Ka",
          "Zakẽ"
        ]
      },
      {
        "id": "mo-k2b2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Where is?\" in Mooré?",
        "questionFr": "Comment dit-on « Où est ? » en mooré ?",
        "correctAnswer": "Bɛɛ?",
        "options": [
          "Zãrga",
          "Bɛɛ?",
          "Fo kẽnda yɛ?",
          "Pẽ"
        ],
        "explain": "\"Raagã bɛɛ?\" = where is the market?",
        "explainFr": "« Raagã bɛɛ ? » = où est le marché ?"
      },
      {
        "id": "mo-k2b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Mooré?",
        "questionFr": "Comment dit-on « Où vas-tu ? » en mooré ?",
        "correctAnswer": "Fo kẽnda yɛ?",
        "options": [
          "Mam kẽnda zakẽ",
          "Pẽ",
          "Fo kẽnda yɛ?",
          "Bɛɛ?"
        ],
        "explain": "\"Kẽnda\" = are going.",
        "explainFr": "« Kẽnda » = vas."
      },
      {
        "id": "mo-k2b2-q19",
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
        "explain": "Go back home.",
        "explainFr": "Retourne à la maison.",
        "place": {
          "kind": "road",
          "line": "Lebg n kuili!"
        }
      },
      {
        "id": "mo-k2b2-q20",
        "type": "type-answer",
        "question": "Type \"Where is?\" in Mooré",
        "questionFr": "Écris « Où est ? » en mooré",
        "correctAnswer": "Bɛɛ",
        "explain": "\"Raagã bɛɛ?\" = where is the market?",
        "explainFr": "« Raagã bɛɛ ? » = où est le marché ?"
      }
    ]
  },
  {
    "id": "mo-k2b-3",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Wãna? Counting yams",
    "titleFr": "Wãna ? Compter les ignames",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Wãna?\" mean?",
        "questionFr": "Que veut dire « Wãna? » ?",
        "correctAnswer": "How many? How much?",
        "options": [
          "Two",
          "Three",
          "How many? How much?",
          "Five"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Deux",
          "Trois",
          "Combien ?",
          "Cinq"
        ],
        "explain": "\"Wãna?\" = How many? How much?",
        "explainFr": "« Wãna? » = Combien ?"
      },
      {
        "id": "mo-k2b3-q2",
        "type": "multiple-choice",
        "question": "Yaaba Kulga asks: \"Kõ-m ku a ye.\" Give the right number.",
        "questionFr": "Yaaba Kulga demande : « Kõ-m ku a ye. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Ku a ye\" = one yam. The number comes AFTER the thing.",
        "explainFr": "« Ku a ye » = une igname. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "obi",
          "line": "Kõ-m ku a ye.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "mo-k2b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Yembre\" mean?",
        "questionFr": "Que veut dire « Yembre » ?",
        "correctAnswer": "One",
        "options": [
          "One",
          "Five",
          "How many? How much?",
          "Four"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Un",
          "Cinq",
          "Combien ?",
          "Quatre"
        ],
        "explain": "\"Yembre\" = one when you count; with things \"a ye\": ku a ye = one yam.",
        "explainFr": "« Yembre » = un quand on compte ; avec les choses « a ye » : ku a ye = une igname."
      },
      {
        "id": "mo-k2b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Yiibu\" mean?",
        "questionFr": "Que veut dire « Yiibu » ?",
        "correctAnswer": "Two",
        "options": [
          "How many? How much?",
          "Three",
          "Two",
          "Five"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Combien ?",
          "Trois",
          "Deux",
          "Cinq"
        ],
        "explain": "\"Ku a yiibu\" = two yams: the number comes AFTER the thing, with \"a\".",
        "explainFr": "« Ku a yiibu » = deux ignames : le nombre vient APRÈS la chose, avec « a »."
      },
      {
        "id": "mo-k2b3-q5",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Wa ne ku a yiibu.\" Give the right number.",
        "questionFr": "Rasmata demande : « Wa ne ku a yiibu. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Ku a yiibu = two yams.",
        "explainFr": "Ku a yiibu = deux ignames.",
        "act": {
          "scene": "obi",
          "line": "Wa ne ku a yiibu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "mo-k2b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Tãabo\" mean?",
        "questionFr": "Que veut dire « Tãabo » ?",
        "correctAnswer": "Three",
        "options": [
          "Three",
          "Five",
          "One",
          "How many? How much?"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Trois",
          "Cinq",
          "Un",
          "Combien ?"
        ],
        "explain": "\"Tãabo\" = Three.",
        "explainFr": "« Tãabo » = Trois."
      },
      {
        "id": "mo-k2b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Naase\" mean?",
        "questionFr": "Que veut dire « Naase » ?",
        "correctAnswer": "Four",
        "options": [
          "How many? How much?",
          "Four",
          "Five",
          "One"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Combien ?",
          "Quatre",
          "Cinq",
          "Un"
        ],
        "explain": "\"Naase\" = Four.",
        "explainFr": "« Naase » = Quatre."
      },
      {
        "id": "mo-k2b3-q8",
        "type": "multiple-choice",
        "question": "Noaga asks: \"Kõ-m ku a tãabo.\" Give the right number.",
        "questionFr": "Noaga demande : « Kõ-m ku a tãabo. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Ku a tãabo = three yams.",
        "explainFr": "Ku a tãabo = trois ignames.",
        "act": {
          "scene": "obi",
          "line": "Kõ-m ku a tãabo.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "mo-k2b3-q9",
        "type": "multiple-choice",
        "question": "What does \"Nu\" mean?",
        "questionFr": "Que veut dire « Nu » ?",
        "correctAnswer": "Five",
        "options": [
          "Five",
          "Four",
          "Three",
          "How many? How much?"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Cinq",
          "Quatre",
          "Trois",
          "Combien ?"
        ],
        "explain": "\"Nu\" = Five.",
        "explainFr": "« Nu » = Cinq."
      },
      {
        "id": "mo-k2b3-q10",
        "type": "type-answer",
        "question": "Type \"How many? How much?\" in Mooré",
        "questionFr": "Écris « Combien ? » en mooré",
        "correctAnswer": "Wãna",
        "explain": "\"Wãna?\" = How many? How much?",
        "explainFr": "« Wãna? » = Combien ?"
      },
      {
        "id": "mo-k2b3-q11",
        "type": "multiple-choice",
        "question": "Count in Mooré: yembre, yiibu, … What comes next?",
        "questionFr": "Compte en mooré : yembre, yiibu, … Qu'est-ce qui vient ensuite ?",
        "correctAnswer": "Tãabo",
        "options": [
          "Tãabo",
          "Naase",
          "Nu",
          "Yembre"
        ]
      },
      {
        "id": "mo-k2b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Mooré?",
        "questionFr": "Comment dit-on « Quatre » en mooré ?",
        "correctAnswer": "Naase",
        "options": [
          "Naase",
          "Tãabo",
          "Nu",
          "Yiibu"
        ],
        "explain": "\"Naase\" = Four.",
        "explainFr": "« Naase » = Quatre."
      },
      {
        "id": "mo-k2b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Mooré?",
        "questionFr": "Comment dit-on « Trois » en mooré ?",
        "correctAnswer": "Tãabo",
        "options": [
          "Yiibu",
          "Tãabo",
          "Naase",
          "Yembre"
        ],
        "explain": "\"Tãabo\" = Three.",
        "explainFr": "« Tãabo » = Trois."
      },
      {
        "id": "mo-k2b3-q14",
        "type": "multiple-choice",
        "question": "Yaaba Kulga asks: \"Mam data ku a naase.\" Give the right number.",
        "questionFr": "Yaaba Kulga demande : « Mam data ku a naase. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Mam data\" = I want. Ku a naase = four yams.",
        "explainFr": "« Mam data » = je veux. Ku a naase = quatre ignames.",
        "act": {
          "scene": "obi",
          "line": "Mam data ku a naase.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "mo-k2b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How many? How much?\" in Mooré?",
        "questionFr": "Comment dit-on « Combien ? » en mooré ?",
        "correctAnswer": "Wãna?",
        "options": [
          "Wãna?",
          "Naase",
          "Yiibu",
          "Tãabo"
        ],
        "explain": "\"Wãna?\" = How many? How much?",
        "explainFr": "« Wãna? » = Combien ?"
      },
      {
        "id": "mo-k2b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Mooré?",
        "questionFr": "Comment dit-on « Un » en mooré ?",
        "correctAnswer": "Yembre",
        "options": [
          "Naase",
          "Yembre",
          "Nu",
          "Yiibu"
        ],
        "explain": "\"Yembre\" = one when you count; with things \"a ye\": ku a ye = one yam.",
        "explainFr": "« Yembre » = un quand on compte ; avec les choses « a ye » : ku a ye = une igname."
      },
      {
        "id": "mo-k2b3-q17",
        "type": "type-answer",
        "question": "Type \"One\" in Mooré",
        "questionFr": "Écris « Un » en mooré",
        "correctAnswer": "Yembre",
        "explain": "\"Yembre\" = one when you count; with things \"a ye\": ku a ye = one yam.",
        "explainFr": "« Yembre » = un quand on compte ; avec les choses « a ye » : ku a ye = une igname."
      },
      {
        "id": "mo-k2b3-q18",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Wa ne ku a nu.\" Give the right number.",
        "questionFr": "Rasmata demande : « Wa ne ku a nu. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Ku a nu = five yams.",
        "explainFr": "Ku a nu = cinq ignames.",
        "act": {
          "scene": "obi",
          "line": "Wa ne ku a nu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "mo-k2b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Mooré?",
        "questionFr": "Comment dit-on « Cinq » en mooré ?",
        "correctAnswer": "Nu",
        "options": [
          "Yembre",
          "Wãna?",
          "Nu",
          "Naase"
        ],
        "explain": "\"Nu\" = Five.",
        "explainFr": "« Nu » = Cinq."
      },
      {
        "id": "mo-k2b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Mooré?",
        "questionFr": "Comment dit-on « Deux » en mooré ?",
        "correctAnswer": "Yiibu",
        "options": [
          "Wãna?",
          "Yiibu",
          "Tãabo",
          "Yembre"
        ],
        "explain": "\"Ku a yiibu\" = two yams: the number comes AFTER the thing, with \"a\".",
        "explainFr": "« Ku a yiibu » = deux ignames : le nombre vient APRÈS la chose, avec « a »."
      }
    ]
  },
  {
    "id": "mo-k2b-4",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Wakat bõe? Bõe yĩnga? When and why",
    "titleFr": "Wakat bõe ? Bõe yĩnga ? Quand et pourquoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2b4-q1",
        "type": "multiple-choice",
        "question": "Noaga asks \"Bõe yĩnga?\" What does he want to know?",
        "questionFr": "Noaga demande « Bõe yĩnga ? » Que veut-il savoir ?",
        "correctAnswer": "Why",
        "options": [
          "Why",
          "When",
          "Who",
          "Where"
        ],
        "correctAnswerFr": "Pourquoi",
        "optionsFr": [
          "Pourquoi",
          "Quand",
          "Qui",
          "Où"
        ]
      },
      {
        "id": "mo-k2b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Wakat bõe?\" mean?",
        "questionFr": "Que veut dire « Wakat bõe? » ?",
        "correctAnswer": "When? What time?",
        "options": [
          "The rain is coming",
          "Thirst",
          "Because",
          "When? What time?"
        ],
        "correctAnswerFr": "Quand ? Quelle heure ?",
        "optionsFr": [
          "La pluie arrive",
          "Soif",
          "Parce que",
          "Quand ? Quelle heure ?"
        ],
        "explain": "\"Wakat\" = time.",
        "explainFr": "« Wakat » = le temps, l'heure."
      },
      {
        "id": "mo-k2b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Bõe yĩnga?\" mean?",
        "questionFr": "Que veut dire « Bõe yĩnga? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Thirst",
          "The rain is coming",
          "Why?",
          "Because"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Soif",
          "La pluie arrive",
          "Pourquoi ?",
          "Parce que"
        ],
        "explain": "\"Bõe yĩnga\" = for what.",
        "explainFr": "« Bõe yĩnga » = pour quoi."
      },
      {
        "id": "mo-k2b4-q4",
        "type": "multiple-choice",
        "question": "\"Mam ka kẽng raagã ye, bala saagã watame.\" Why does Rasmata stay home?",
        "questionFr": "« Mam ka kẽng raagã ye, bala saagã watame. » Pourquoi Rasmata reste-t-elle ?",
        "correctAnswer": "Because the rain is coming",
        "options": [
          "Because the rain is coming",
          "Because she is hungry",
          "Because it is night",
          "Because the market is far"
        ],
        "correctAnswerFr": "Parce que la pluie arrive",
        "optionsFr": [
          "Parce que la pluie arrive",
          "Parce qu'elle a faim",
          "Parce qu'il fait nuit",
          "Parce que le marché est loin"
        ],
        "talk": {
          "who": "ada",
          "line": "Mam ka kẽng raagã ye, bala saagã watame."
        }
      },
      {
        "id": "mo-k2b4-q5",
        "type": "multiple-choice",
        "question": "What does \"Bala\" mean?",
        "questionFr": "Que veut dire « Bala » ?",
        "correctAnswer": "Because",
        "options": [
          "Thirst",
          "I am hungry",
          "When? What time?",
          "Because"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Soif",
          "J'ai faim",
          "Quand ? Quelle heure ?",
          "Parce que"
        ],
        "explain": "\"Bala\" = Because.",
        "explainFr": "« Bala » = Parce que."
      },
      {
        "id": "mo-k2b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Saagã watame\" mean?",
        "questionFr": "Que veut dire « Saagã watame » ?",
        "correctAnswer": "The rain is coming",
        "options": [
          "I am hungry",
          "Because",
          "Thirst",
          "The rain is coming"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "J'ai faim",
          "Parce que",
          "Soif",
          "La pluie arrive"
        ],
        "explain": "\"Saaga\" = rain, \"watame\" = is coming.",
        "explainFr": "« Saaga » = pluie, « watame » = arrive."
      },
      {
        "id": "mo-k2b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Kom n tar-m\" mean?",
        "questionFr": "Que veut dire « Kom n tar-m » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "When? What time?",
          "Thirst",
          "I am hungry",
          "The rain is coming"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "Quand ? Quelle heure ?",
          "Soif",
          "J'ai faim",
          "La pluie arrive"
        ],
        "explain": "\"Kom\" = hunger: hunger has me.",
        "explainFr": "« Kom » = la faim : la faim me tient."
      },
      {
        "id": "mo-k2b4-q8",
        "type": "multiple-choice",
        "question": "Noaga rubs his belly: \"Kom n tar-m!\" What is wrong?",
        "questionFr": "Noaga se frotte le ventre : « Kom n tar-m ! » Qu'est-ce qui ne va pas ?",
        "correctAnswer": "He is hungry",
        "options": [
          "He is hungry",
          "He is thirsty",
          "He is tired",
          "He is cold"
        ],
        "correctAnswerFr": "Il a faim",
        "optionsFr": [
          "Il a faim",
          "Il a soif",
          "Il est fatigué",
          "Il a froid"
        ],
        "talk": {
          "who": "ugo",
          "line": "Kom n tar-m!"
        }
      },
      {
        "id": "mo-k2b4-q9",
        "type": "multiple-choice",
        "question": "What does \"Ko-yũudu\" mean?",
        "questionFr": "Que veut dire « Ko-yũudu » ?",
        "correctAnswer": "Thirst",
        "options": [
          "Thirst",
          "Why?",
          "Because",
          "I am hungry"
        ],
        "correctAnswerFr": "Soif",
        "optionsFr": [
          "Soif",
          "Pourquoi ?",
          "Parce que",
          "J'ai faim"
        ],
        "explain": "\"Ko-yũudu\" = Thirst.",
        "explainFr": "« Ko-yũudu » = Soif."
      },
      {
        "id": "mo-k2b4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"The rain is coming\" in Mooré?",
        "questionFr": "Comment dit-on « La pluie arrive » en mooré ?",
        "correctAnswer": "Saagã watame",
        "options": [
          "Bõe yĩnga?",
          "Bala",
          "Saagã watame",
          "Ko-yũudu"
        ],
        "explain": "\"Saaga\" = rain, \"watame\" = is coming.",
        "explainFr": "« Saaga » = pluie, « watame » = arrive."
      },
      {
        "id": "mo-k2b4-q11",
        "type": "multiple-choice",
        "question": "Which words ask \"when?\"",
        "questionFr": "Quels mots demandent « quand ? »",
        "correctAnswer": "Wakat bõe",
        "options": [
          "Wakat bõe",
          "Bõe yĩnga",
          "Ãnda",
          "Wãna"
        ]
      },
      {
        "id": "mo-k2b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Mooré?",
        "questionFr": "Comment dit-on « J'ai faim » en mooré ?",
        "correctAnswer": "Kom n tar-m",
        "options": [
          "Bala",
          "Wakat bõe?",
          "Kom n tar-m",
          "Saagã watame"
        ],
        "explain": "\"Kom\" = hunger: hunger has me.",
        "explainFr": "« Kom » = la faim : la faim me tient."
      },
      {
        "id": "mo-k2b4-q13",
        "type": "type-answer",
        "question": "Type \"When? What time?\" in Mooré",
        "questionFr": "Écris « Quand ? Quelle heure ? » en mooré",
        "correctAnswer": "Wakat bõe",
        "explain": "\"Wakat\" = time.",
        "explainFr": "« Wakat » = le temps, l'heure."
      },
      {
        "id": "mo-k2b4-q14",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Saagã watame! Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Saagã watame! Rɩk gũndgu. »",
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
        "explain": "The rain is coming: take the basket in.",
        "explainFr": "La pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Saagã watame! Rɩk gũndgu.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Mooré?",
        "questionFr": "Comment dit-on « Pourquoi ? » en mooré ?",
        "correctAnswer": "Bõe yĩnga?",
        "options": [
          "Bõe yĩnga?",
          "Ko-yũudu",
          "Bala",
          "Wakat bõe?"
        ],
        "explain": "\"Bõe yĩnga\" = for what.",
        "explainFr": "« Bõe yĩnga » = pour quoi."
      },
      {
        "id": "mo-k2b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Thirst\" in Mooré?",
        "questionFr": "Comment dit-on « Soif » en mooré ?",
        "correctAnswer": "Ko-yũudu",
        "options": [
          "Ko-yũudu",
          "Bala",
          "Bõe yĩnga?",
          "Saagã watame"
        ],
        "explain": "\"Ko-yũudu\" = Thirst.",
        "explainFr": "« Ko-yũudu » = Soif."
      },
      {
        "id": "mo-k2b4-q17",
        "type": "type-answer",
        "question": "Type \"Why?\" in Mooré",
        "questionFr": "Écris « Pourquoi ? » en mooré",
        "correctAnswer": "Bõe yĩnga",
        "explain": "\"Bõe yĩnga\" = for what.",
        "explainFr": "« Bõe yĩnga » = pour quoi."
      },
      {
        "id": "mo-k2b4-q18",
        "type": "multiple-choice",
        "question": "You walked far in the sun. What do you need?",
        "questionFr": "Tu as marché loin au soleil. De quoi as-tu besoin ?",
        "correctAnswer": "Koom",
        "options": [
          "Koom",
          "Bugum",
          "Saaga",
          "Goeele"
        ],
        "explain": "Ko-yũudu = thirst: you need koom (water).",
        "explainFr": "Ko-yũudu = la soif : il te faut du koom (eau)."
      },
      {
        "id": "mo-k2b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Mooré?",
        "questionFr": "Comment dit-on « Parce que » en mooré ?",
        "correctAnswer": "Bala",
        "options": [
          "Saagã watame",
          "Ko-yũudu",
          "Bala",
          "Bõe yĩnga?"
        ],
        "explain": "\"Bala\" = Because.",
        "explainFr": "« Bala » = Parce que."
      },
      {
        "id": "mo-k2b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"When? What time?\" in Mooré?",
        "questionFr": "Comment dit-on « Quand ? Quelle heure ? » en mooré ?",
        "correctAnswer": "Wakat bõe?",
        "options": [
          "Bala",
          "Wakat bõe?",
          "Kom n tar-m",
          "Ko-yũudu"
        ],
        "explain": "\"Wakat\" = time.",
        "explainFr": "« Wakat » = le temps, l'heure."
      }
    ]
  },
  {
    "id": "mo-k2b-5",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the questions chest",
    "titleFr": "Révision : le coffre des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Mam kẽnda zakẽ\" mean?",
        "questionFr": "Que veut dire « Mam kẽnda zakẽ » ?",
        "correctAnswer": "I am going home",
        "options": [
          "I am going home",
          "Where?",
          "Where are you going?",
          "Where is?"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Je rentre à la maison",
          "Où ?",
          "Où vas-tu ?",
          "Où est ?"
        ],
        "explain": "\"Zakẽ\" = at home, to the house.",
        "explainFr": "« Zakẽ » = à la maison."
      },
      {
        "id": "mo-k2b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Zãrga\" mean?",
        "questionFr": "Que veut dire « Zãrga » ?",
        "correctAnswer": "Far",
        "options": [
          "Where are you going?",
          "Far",
          "I am going home",
          "Near"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Où vas-tu ?",
          "Loin",
          "Je rentre à la maison",
          "Près"
        ],
        "explain": "\"Zãrga\" = Far.",
        "explainFr": "« Zãrga » = Loin."
      },
      {
        "id": "mo-k2b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Mooré?",
        "questionFr": "Comment dit-on « Parce que » en mooré ?",
        "correctAnswer": "Bala",
        "options": [
          "Saagã watame",
          "Ko-yũudu",
          "Bala",
          "Bõe yĩnga?"
        ],
        "explain": "\"Bala\" = Because.",
        "explainFr": "« Bala » = Parce que."
      },
      {
        "id": "mo-k2b5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"The rain is coming\" in Mooré?",
        "questionFr": "Comment dit-on « La pluie arrive » en mooré ?",
        "correctAnswer": "Saagã watame",
        "options": [
          "Bõe yĩnga?",
          "Bala",
          "Saagã watame",
          "Ko-yũudu"
        ],
        "explain": "\"Saaga\" = rain, \"watame\" = is coming.",
        "explainFr": "« Saaga » = pluie, « watame » = arrive."
      },
      {
        "id": "mo-k2b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Like this, so\" in Mooré?",
        "questionFr": "Comment dit-on « Comme ça » en mooré ?",
        "correctAnswer": "Woto",
        "options": [
          "Ãnd n wa?",
          "Yaa bõe?",
          "Woto",
          "Yaa sɩda"
        ],
        "explain": "\"Woto\" = Like this, so.",
        "explainFr": "« Woto » = Comme ça."
      },
      {
        "id": "mo-k2b5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Mooré?",
        "questionFr": "Comment dit-on « Quatre » en mooré ?",
        "correctAnswer": "Naase",
        "options": [
          "Naase",
          "Tãabo",
          "Nu",
          "Yiibu"
        ],
        "explain": "\"Naase\" = Four.",
        "explainFr": "« Naase » = Quatre."
      },
      {
        "id": "mo-k2b5-q7",
        "type": "type-answer",
        "question": "Type \"One\" in Mooré",
        "questionFr": "Écris « Un » en mooré",
        "correctAnswer": "Yembre",
        "explain": "\"Yembre\" = one when you count; with things \"a ye\": ku a ye = one yam.",
        "explainFr": "« Yembre » = un quand on compte ; avec les choses « a ye » : ku a ye = une igname."
      },
      {
        "id": "mo-k2b5-q8",
        "type": "multiple-choice",
        "question": "Rasmata: \"Tibo yaa bendre maanda.\" Noaga answers \"Yaa sɩda!\" What does he say?",
        "questionFr": "Rasmata : « Tibo yaa bendre maanda. » Noaga répond « Yaa sɩda ! » Que dit-il ?",
        "correctAnswer": "It is true!",
        "options": [
          "It is true!",
          "It is a lie!",
          "I do not know!",
          "Who?"
        ],
        "correctAnswerFr": "C'est vrai !",
        "optionsFr": [
          "C'est vrai !",
          "C'est faux !",
          "Je ne sais pas !",
          "Qui ?"
        ]
      },
      {
        "id": "mo-k2b5-q9",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Wa ne ku a yiibu.\" Give the right number.",
        "questionFr": "Rasmata demande : « Wa ne ku a yiibu. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Ku a yiibu = two yams.",
        "explainFr": "Ku a yiibu = deux ignames.",
        "act": {
          "scene": "obi",
          "line": "Wa ne ku a yiibu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "mo-k2b5-q10",
        "type": "multiple-choice",
        "question": "What does \"Pẽ\" mean?",
        "questionFr": "Que veut dire « Pẽ » ?",
        "correctAnswer": "Near",
        "options": [
          "Where?",
          "Where are you going?",
          "Near",
          "Far"
        ],
        "correctAnswerFr": "Près",
        "optionsFr": [
          "Où ?",
          "Où vas-tu ?",
          "Près",
          "Loin"
        ],
        "explain": "\"Pẽ\" = Near.",
        "explainFr": "« Pẽ » = Près."
      },
      {
        "id": "mo-k2b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Mooré?",
        "questionFr": "Comment dit-on « Cinq » en mooré ?",
        "correctAnswer": "Nu",
        "options": [
          "Yembre",
          "Wãna?",
          "Nu",
          "Naase"
        ],
        "explain": "\"Nu\" = Five.",
        "explainFr": "« Nu » = Cinq."
      },
      {
        "id": "mo-k2b5-q12",
        "type": "multiple-choice",
        "question": "What does \"Bala\" mean?",
        "questionFr": "Que veut dire « Bala » ?",
        "correctAnswer": "Because",
        "options": [
          "Thirst",
          "I am hungry",
          "When? What time?",
          "Because"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Soif",
          "J'ai faim",
          "Quand ? Quelle heure ?",
          "Parce que"
        ],
        "explain": "\"Bala\" = Because.",
        "explainFr": "« Bala » = Parce que."
      },
      {
        "id": "mo-k2b5-q13",
        "type": "multiple-choice",
        "question": "Ouagadougou is a day away on foot. Is it near or far?",
        "questionFr": "Ouagadougou est à un jour de marche. Près ou loin ?",
        "correctAnswer": "Zãrga",
        "options": [
          "Zãrga",
          "Pẽ",
          "Ka",
          "Zakẽ"
        ]
      },
      {
        "id": "mo-k2b5-q14",
        "type": "type-answer",
        "question": "Ask \"What is it?\"",
        "questionFr": "Demande « Qu'est-ce que c'est ? »",
        "correctAnswer": "Yaa bõe"
      },
      {
        "id": "mo-k2b5-q15",
        "type": "multiple-choice",
        "question": "What does \"Saagã watame\" mean?",
        "questionFr": "Que veut dire « Saagã watame » ?",
        "correctAnswer": "The rain is coming",
        "options": [
          "I am hungry",
          "Because",
          "Thirst",
          "The rain is coming"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "J'ai faim",
          "Parce que",
          "Soif",
          "La pluie arrive"
        ],
        "explain": "\"Saaga\" = rain, \"watame\" = is coming.",
        "explainFr": "« Saaga » = pluie, « watame » = arrive."
      },
      {
        "id": "mo-k2b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Mooré?",
        "questionFr": "Comment dit-on « Trois » en mooré ?",
        "correctAnswer": "Tãabo",
        "options": [
          "Yiibu",
          "Tãabo",
          "Naase",
          "Yembre"
        ],
        "explain": "\"Tãabo\" = Three.",
        "explainFr": "« Tãabo » = Trois."
      },
      {
        "id": "mo-k2b5-q17",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Kõ-m koom tɩ m yũ.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Kõ-m koom tɩ m yũ. »",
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
        "explain": "The chief is thirsty.",
        "explainFr": "Le chef a soif.",
        "act": {
          "scene": "obi",
          "line": "Kõ-m koom tɩ m yũ.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2b5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"What is it?\" in Mooré?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en mooré ?",
        "correctAnswer": "Yaa bõe?",
        "options": [
          "Ãnda?",
          "Yaa bõe?",
          "Yaa sɩda",
          "Bõe?"
        ],
        "explain": "\"Yaa\" = it is, \"bõe\" = what.",
        "explainFr": "« Yaa » = c'est, « bõe » = quoi."
      },
      {
        "id": "mo-k2b5-q19",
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
        "explain": "Where is the school? Turn right.",
        "explainFr": "Où est l'école ? Tourne à droite.",
        "place": {
          "kind": "road",
          "line": "Lekollã bɛɛ? Gõdg rɩtgo!"
        }
      },
      {
        "id": "mo-k2b5-q20",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Saagã watame! Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Saagã watame! Rɩk gũndgu. »",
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
        "explain": "The rain is coming: take the basket in.",
        "explainFr": "La pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Saagã watame! Rɩk gũndgu.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "mo-k2b-6",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A day of questions",
    "titleFr": "Une journée de questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2b6-q1",
        "type": "multiple-choice",
        "question": "The chief asks \"Ãnd n wa?\" when you arrive. What do you say?",
        "questionFr": "Le chef demande « Ãnd n wa ? » à ton arrivée. Que dis-tu ?",
        "correctAnswer": "Mam la",
        "options": [
          "Mam la",
          "Yaa bõe",
          "Bõe yĩnga",
          "Wãna"
        ],
        "explain": "\"Mam la\" = it is me.",
        "explainFr": "« Mam la » = c'est moi.",
        "talk": {
          "who": "elder",
          "line": "Ãnd n wa?"
        }
      },
      {
        "id": "mo-k2b6-q2",
        "type": "type-answer",
        "question": "Type \"Who?\" in Mooré",
        "questionFr": "Écris « Qui ? » en mooré",
        "correctAnswer": "Ãnda",
        "explain": "\"Ãnda?\" = Who?",
        "explainFr": "« Ãnda? » = Qui ?"
      },
      {
        "id": "mo-k2b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"The rain is coming\" in Mooré?",
        "questionFr": "Comment dit-on « La pluie arrive » en mooré ?",
        "correctAnswer": "Saagã watame",
        "options": [
          "Bõe yĩnga?",
          "Bala",
          "Saagã watame",
          "Ko-yũudu"
        ],
        "explain": "\"Saaga\" = rain, \"watame\" = is coming.",
        "explainFr": "« Saaga » = pluie, « watame » = arrive."
      },
      {
        "id": "mo-k2b6-q4",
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
        "explain": "Show Noaga the way to the market.",
        "explainFr": "Montre à Noaga le chemin du marché.",
        "place": {
          "kind": "road",
          "line": "Raagã bɛɛ? Kẽng susi!"
        }
      },
      {
        "id": "mo-k2b6-q5",
        "type": "type-answer",
        "question": "Ask \"What is it?\"",
        "questionFr": "Demande « Qu'est-ce que c'est ? »",
        "correctAnswer": "Yaa bõe"
      },
      {
        "id": "mo-k2b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Yiibu\" mean?",
        "questionFr": "Que veut dire « Yiibu » ?",
        "correctAnswer": "Two",
        "options": [
          "How many? How much?",
          "Three",
          "Two",
          "Five"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Combien ?",
          "Trois",
          "Deux",
          "Cinq"
        ],
        "explain": "\"Ku a yiibu\" = two yams: the number comes AFTER the thing, with \"a\".",
        "explainFr": "« Ku a yiibu » = deux ignames : le nombre vient APRÈS la chose, avec « a »."
      },
      {
        "id": "mo-k2b6-q7",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Kõ-m ku a yiibu.\" Give the right number.",
        "questionFr": "Rasmata demande : « Kõ-m ku a yiibu. » Donne le bon nombre.",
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
          "line": "Kõ-m ku a yiibu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "mo-k2b6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"It is true\" in Mooré?",
        "questionFr": "Comment dit-on « C'est vrai » en mooré ?",
        "correctAnswer": "Yaa sɩda",
        "options": [
          "Yaa sɩda",
          "Ãnd n wa?",
          "Yaa bõe?",
          "Bõe?"
        ],
        "explain": "\"Sɩda\" = the truth.",
        "explainFr": "« Sɩda » = la vérité."
      },
      {
        "id": "mo-k2b6-q9",
        "type": "multiple-choice",
        "question": "What does \"Zãrga\" mean?",
        "questionFr": "Que veut dire « Zãrga » ?",
        "correctAnswer": "Far",
        "options": [
          "Where are you going?",
          "Far",
          "I am going home",
          "Near"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Où vas-tu ?",
          "Loin",
          "Je rentre à la maison",
          "Près"
        ],
        "explain": "\"Zãrga\" = Far.",
        "explainFr": "« Zãrga » = Loin."
      },
      {
        "id": "mo-k2b6-q10",
        "type": "multiple-choice",
        "question": "Rasmata asks \"Fo kẽnda yɛ?\" What do you answer?",
        "questionFr": "Rasmata demande « Fo kẽnda yɛ ? » Que réponds-tu ?",
        "correctAnswer": "Mam kẽnda zakẽ",
        "options": [
          "Mam kẽnda zakẽ",
          "Yaa sɩda",
          "Ku a yiibu",
          "Bala"
        ]
      },
      {
        "id": "mo-k2b6-q11",
        "type": "multiple-choice",
        "question": "What does \"Yaa sɩda\" mean?",
        "questionFr": "Que veut dire « Yaa sɩda » ?",
        "correctAnswer": "It is true",
        "options": [
          "What?",
          "Who?",
          "Who came?",
          "It is true"
        ],
        "correctAnswerFr": "C'est vrai",
        "optionsFr": [
          "Quoi ?",
          "Qui ?",
          "Qui est venu ?",
          "C'est vrai"
        ],
        "explain": "\"Sɩda\" = the truth.",
        "explainFr": "« Sɩda » = la vérité."
      },
      {
        "id": "mo-k2b6-q12",
        "type": "multiple-choice",
        "question": "Count in Mooré: yembre, yiibu, … What comes next?",
        "questionFr": "Compte en mooré : yembre, yiibu, … Qu'est-ce qui vient ensuite ?",
        "correctAnswer": "Tãabo",
        "options": [
          "Tãabo",
          "Naase",
          "Nu",
          "Yembre"
        ]
      },
      {
        "id": "mo-k2b6-q13",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Saagã watame! Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Saagã watame! Rɩk gũndgu. »",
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
        "explain": "Help her before the rain.",
        "explainFr": "Aide-la avant la pluie.",
        "act": {
          "scene": "obi",
          "line": "Saagã watame! Rɩk gũndgu.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2b6-q14",
        "type": "multiple-choice",
        "question": "You walked far in the sun. What do you need?",
        "questionFr": "Tu as marché loin au soleil. De quoi as-tu besoin ?",
        "correctAnswer": "Koom",
        "options": [
          "Koom",
          "Bugum",
          "Saaga",
          "Goeele"
        ],
        "explain": "Ko-yũudu = thirst: you need koom (water).",
        "explainFr": "Ko-yũudu = la soif : il te faut du koom (eau)."
      },
      {
        "id": "mo-k2b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Yembre\" mean?",
        "questionFr": "Que veut dire « Yembre » ?",
        "correctAnswer": "One",
        "options": [
          "One",
          "Five",
          "How many? How much?",
          "Four"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Un",
          "Cinq",
          "Combien ?",
          "Quatre"
        ],
        "explain": "\"Yembre\" = one when you count; with things \"a ye\": ku a ye = one yam.",
        "explainFr": "« Yembre » = un quand on compte ; avec les choses « a ye » : ku a ye = une igname."
      },
      {
        "id": "mo-k2b6-q16",
        "type": "multiple-choice",
        "question": "Yaaba Kulga asks: \"Mam data ku a tãabo.\" Give the right number.",
        "questionFr": "Yaaba Kulga demande : « Mam data ku a tãabo. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three yams for the chief.",
        "explainFr": "Trois ignames pour le chef.",
        "act": {
          "scene": "obi",
          "line": "Mam data ku a tãabo.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "mo-k2b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Mooré?",
        "questionFr": "Comment dit-on « Trois » en mooré ?",
        "correctAnswer": "Tãabo",
        "options": [
          "Yiibu",
          "Tãabo",
          "Naase",
          "Yembre"
        ],
        "explain": "\"Tãabo\" = Three.",
        "explainFr": "« Tãabo » = Trois."
      },
      {
        "id": "mo-k2b6-q18",
        "type": "type-answer",
        "question": "Type \"What?\" in Mooré",
        "questionFr": "Écris « Quoi ? » en mooré",
        "correctAnswer": "Bõe",
        "explain": "\"Bõe?\" = What?",
        "explainFr": "« Bõe? » = Quoi ?"
      },
      {
        "id": "mo-k2b6-q19",
        "type": "multiple-choice",
        "question": "The chief asks why you are late. You answer \"… bala saagã watame.\" What did you say?",
        "questionFr": "Le chef demande pourquoi tu es en retard. Tu réponds « … bala saagã watame. » Qu'as-tu dit ?",
        "correctAnswer": "Because the rain came",
        "options": [
          "Because the rain came",
          "Because I was hungry",
          "Because it is far",
          "Because of the drum"
        ],
        "correctAnswerFr": "Parce que la pluie est venue",
        "optionsFr": [
          "Parce que la pluie est venue",
          "Parce que j'avais faim",
          "Parce que c'est loin",
          "À cause du tambour"
        ]
      },
      {
        "id": "mo-k2b6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Where is?\" in Mooré?",
        "questionFr": "Comment dit-on « Où est ? » en mooré ?",
        "correctAnswer": "Bɛɛ?",
        "options": [
          "Zãrga",
          "Bɛɛ?",
          "Fo kẽnda yɛ?",
          "Pẽ"
        ],
        "explain": "\"Raagã bɛɛ?\" = where is the market?",
        "explainFr": "« Raagã bɛɛ ? » = où est le marché ?"
      }
    ]
  },
  {
    "id": "mo-k2b-7",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The chief's questions test",
    "titleFr": "L'épreuve des questions du chef",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2b7-q1",
        "type": "multiple-choice",
        "question": "The questions test. The chief holds up four kola nuts: \"Gʋya wãna?\" What is the answer?",
        "questionFr": "L'épreuve des questions. Le chef montre quatre noix de cola : « Gʋya wãna ? » Quelle est la réponse ?",
        "correctAnswer": "Gʋya a naase",
        "options": [
          "Gʋya a naase",
          "Gʋya a tãabo",
          "Gʋya a nu",
          "Gʋya a yiibu"
        ],
        "explain": "\"Wãna?\" = how many? Four = naase: gʋya a naase.",
        "explainFr": "« Wãna ? » = combien ? Quatre = naase : gʋya a naase.",
        "talk": {
          "who": "elder",
          "line": "Gʋya wãna?"
        }
      },
      {
        "id": "mo-k2b7-m1",
        "type": "multiple-choice",
        "question": "Count in Mooré: yembre, yiibu, … What comes next?",
        "questionFr": "Compte en mooré : yembre, yiibu, … Qu'est-ce qui vient ensuite ?",
        "correctAnswer": "Tãabo",
        "options": [
          "Tãabo",
          "Naase",
          "Nu",
          "Yembre"
        ]
      },
      {
        "id": "mo-k2b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"It is true\" in Mooré?",
        "questionFr": "Comment dit-on « C'est vrai » en mooré ?",
        "correctAnswer": "Yaa sɩda",
        "options": [
          "Yaa sɩda",
          "Ãnd n wa?",
          "Yaa bõe?",
          "Bõe?"
        ],
        "explain": "\"Sɩda\" = the truth.",
        "explainFr": "« Sɩda » = la vérité."
      },
      {
        "id": "mo-k2b7-m3",
        "type": "type-answer",
        "question": "Type \"When? What time?\" in Mooré",
        "questionFr": "Écris « Quand ? Quelle heure ? » en mooré",
        "correctAnswer": "Wakat bõe",
        "explain": "\"Wakat\" = time.",
        "explainFr": "« Wakat » = le temps, l'heure."
      },
      {
        "id": "mo-k2b7-m4",
        "type": "multiple-choice",
        "question": "Yaaba Kulga asks: \"Mam data ku a tãabo.\" Give the right number.",
        "questionFr": "Yaaba Kulga demande : « Mam data ku a tãabo. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three yams for the chief.",
        "explainFr": "Trois ignames pour le chef.",
        "act": {
          "scene": "obi",
          "line": "Mam data ku a tãabo.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "mo-k2b7-m5",
        "type": "multiple-choice",
        "question": "What does \"Yɛ?\" mean?",
        "questionFr": "Que veut dire « Yɛ? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Far",
          "Where?",
          "Where are you going?",
          "Near"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Loin",
          "Où ?",
          "Où vas-tu ?",
          "Près"
        ],
        "explain": "\"Yɛ?\" = Where?",
        "explainFr": "« Yɛ? » = Où ?"
      },
      {
        "id": "mo-k2b7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"When? What time?\" in Mooré?",
        "questionFr": "Comment dit-on « Quand ? Quelle heure ? » en mooré ?",
        "correctAnswer": "Wakat bõe?",
        "options": [
          "Bala",
          "Wakat bõe?",
          "Kom n tar-m",
          "Ko-yũudu"
        ],
        "explain": "\"Wakat\" = time.",
        "explainFr": "« Wakat » = le temps, l'heure."
      },
      {
        "id": "mo-k2b7-m7",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Kõ-m ku a yiibu.\" Give the right number.",
        "questionFr": "Rasmata demande : « Kõ-m ku a yiibu. » Donne le bon nombre.",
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
          "line": "Kõ-m ku a yiibu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "mo-k2b7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Mooré?",
        "questionFr": "Comment dit-on « Quoi ? » en mooré ?",
        "correctAnswer": "Bõe?",
        "options": [
          "Bõe?",
          "Ãnd n wa?",
          "Woto",
          "Yaa sɩda"
        ],
        "explain": "\"Bõe?\" = What?",
        "explainFr": "« Bõe? » = Quoi ?"
      },
      {
        "id": "mo-k2b7-m9",
        "type": "multiple-choice",
        "question": "Ouagadougou is a day away on foot. Is it near or far?",
        "questionFr": "Ouagadougou est à un jour de marche. Près ou loin ?",
        "correctAnswer": "Zãrga",
        "options": [
          "Zãrga",
          "Pẽ",
          "Ka",
          "Zakẽ"
        ]
      },
      {
        "id": "mo-k2b7-m10",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "Ãnda",
        "options": [
          "Ãnda",
          "Bõe",
          "Bɛɛ",
          "Wãna"
        ]
      },
      {
        "id": "mo-k2b7-m11",
        "type": "multiple-choice",
        "question": "Noaga asks \"Bõe yĩnga?\" What does he want to know?",
        "questionFr": "Noaga demande « Bõe yĩnga ? » Que veut-il savoir ?",
        "correctAnswer": "Why",
        "options": [
          "Why",
          "When",
          "Who",
          "Where"
        ],
        "correctAnswerFr": "Pourquoi",
        "optionsFr": [
          "Pourquoi",
          "Quand",
          "Qui",
          "Où"
        ]
      },
      {
        "id": "mo-k2b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Mooré?",
        "questionFr": "Comment dit-on « Deux » en mooré ?",
        "correctAnswer": "Yiibu",
        "options": [
          "Wãna?",
          "Yiibu",
          "Tãabo",
          "Yembre"
        ],
        "explain": "\"Ku a yiibu\" = two yams: the number comes AFTER the thing, with \"a\".",
        "explainFr": "« Ku a yiibu » = deux ignames : le nombre vient APRÈS la chose, avec « a »."
      },
      {
        "id": "mo-k2b7-m13",
        "type": "multiple-choice",
        "question": "What does \"Tãabo\" mean?",
        "questionFr": "Que veut dire « Tãabo » ?",
        "correctAnswer": "Three",
        "options": [
          "Three",
          "Five",
          "One",
          "How many? How much?"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Trois",
          "Cinq",
          "Un",
          "Combien ?"
        ],
        "explain": "\"Tãabo\" = Three.",
        "explainFr": "« Tãabo » = Trois."
      },
      {
        "id": "mo-k2b7-m14",
        "type": "multiple-choice",
        "question": "What does \"Fo kẽnda yɛ?\" mean?",
        "questionFr": "Que veut dire « Fo kẽnda yɛ? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Near",
          "Where are you going?",
          "Where?",
          "Far"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Près",
          "Où vas-tu ?",
          "Où ?",
          "Loin"
        ],
        "explain": "\"Kẽnda\" = are going.",
        "explainFr": "« Kẽnda » = vas."
      },
      {
        "id": "mo-k2b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Mooré?",
        "questionFr": "Comment dit-on « Loin » en mooré ?",
        "correctAnswer": "Zãrga",
        "options": [
          "Yɛ?",
          "Zãrga",
          "Pẽ",
          "Bɛɛ?"
        ],
        "explain": "\"Zãrga\" = Far.",
        "explainFr": "« Zãrga » = Loin."
      },
      {
        "id": "mo-k2b7-m16",
        "type": "type-answer",
        "question": "Ask \"What is it?\"",
        "questionFr": "Demande « Qu'est-ce que c'est ? »",
        "correctAnswer": "Yaa bõe"
      },
      {
        "id": "mo-k2b7-m17",
        "type": "multiple-choice",
        "question": "Which words ask \"when?\"",
        "questionFr": "Quels mots demandent « quand ? »",
        "correctAnswer": "Wakat bõe",
        "options": [
          "Wakat bõe",
          "Bõe yĩnga",
          "Ãnda",
          "Wãna"
        ]
      },
      {
        "id": "mo-k2b7-m18",
        "type": "multiple-choice",
        "question": "What does \"Wãna?\" mean?",
        "questionFr": "Que veut dire « Wãna? » ?",
        "correctAnswer": "How many? How much?",
        "options": [
          "Two",
          "Three",
          "How many? How much?",
          "Five"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Deux",
          "Trois",
          "Combien ?",
          "Cinq"
        ],
        "explain": "\"Wãna?\" = How many? How much?",
        "explainFr": "« Wãna? » = Combien ?"
      },
      {
        "id": "mo-k2b7-q20",
        "type": "multiple-choice",
        "question": "The chief smiles: \"Fo bãngame!\" What does he say?",
        "questionFr": "Le chef sourit : « Fo bãngame ! » Que dit-il ?",
        "correctAnswer": "You know it!",
        "options": [
          "You know it!",
          "You are wrong!",
          "Go home!",
          "Ask again!"
        ],
        "correctAnswerFr": "Tu le sais !",
        "optionsFr": [
          "Tu le sais !",
          "Tu te trompes !",
          "Rentre chez toi !",
          "Redemande !"
        ],
        "explain": "\"Bãnge\" = know: fo bãngame = you know (it).",
        "explainFr": "« Bãnge » = savoir : fo bãngame = tu sais.",
        "talk": {
          "who": "elder",
          "line": "Fo bãngame!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "mo-k2c-1",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Yel-bũndi: what proverbs are",
    "titleFr": "Yel-bũndi : ce que sont les proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2c1-q1",
        "type": "multiple-choice",
        "question": "The chief says \"Kelg yel-bũndi.\" What is he going to do?",
        "questionFr": "Le chef dit « Kelg yel-bũndi. » Que va-t-il faire ?",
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
          "line": "Kelg yel-bũndi."
        }
      },
      {
        "id": "mo-k2c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Yel-bũndi\" mean?",
        "questionFr": "Que veut dire « Yel-bũndi » ?",
        "correctAnswer": "A proverb, saying",
        "options": [
          "Words",
          "Elder, senior",
          "Listen",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Paroles",
          "Ancien, aîné",
          "Écoute",
          "Un proverbe"
        ],
        "explain": "\"Yel-bũndi\" = a proverb (plural yel-bũna); \"sɩɩlga\" = a proverb or a riddle.",
        "explainFr": "« Yel-bũndi » = un proverbe (pluriel yel-bũna) ; « sɩɩlga » = un proverbe ou une devinette."
      },
      {
        "id": "mo-k2c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Kelg\" mean?",
        "questionFr": "Que veut dire « Kelg » ?",
        "correctAnswer": "Listen",
        "options": [
          "Words",
          "Elder, senior",
          "Listen",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Paroles",
          "Ancien, aîné",
          "Écoute",
          "Un proverbe"
        ],
        "explain": "\"Kelg\" = Listen.",
        "explainFr": "« Kelg » = Écoute."
      },
      {
        "id": "mo-k2c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Kãsma\" mean?",
        "questionFr": "Que veut dire « Kãsma » ?",
        "correctAnswer": "Elder, senior",
        "options": [
          "The ancestors",
          "Words",
          "Wisdom, calm",
          "Elder, senior"
        ],
        "correctAnswerFr": "Ancien, aîné",
        "optionsFr": [
          "Les ancêtres",
          "Paroles",
          "Sagesse, calme",
          "Ancien, aîné"
        ],
        "explain": "\"Kãsma\" = Elder, senior.",
        "explainFr": "« Kãsma » = Ancien, aîné."
      },
      {
        "id": "mo-k2c1-q5",
        "type": "multiple-choice",
        "question": "Where do the proverbs come from?",
        "questionFr": "D'où viennent les proverbes ?",
        "correctAnswer": "From the ancestors",
        "options": [
          "From the ancestors",
          "From the radio",
          "From the children",
          "From books only"
        ],
        "correctAnswerFr": "Des ancêtres",
        "optionsFr": [
          "Des ancêtres",
          "De la radio",
          "Des enfants",
          "Seulement des livres"
        ],
        "explain": "Yel-bũna are the words of the yaab-rãmba (ancestors), passed from elder to child.",
        "explainFr": "Les yel-bũna sont les paroles des yaab-rãmba (ancêtres), transmises des anciens aux enfants."
      },
      {
        "id": "mo-k2c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Yaab-rãmba\" mean?",
        "questionFr": "Que veut dire « Yaab-rãmba » ?",
        "correctAnswer": "The ancestors",
        "options": [
          "A proverb, saying",
          "The ancestors",
          "Elder, senior",
          "Words"
        ],
        "correctAnswerFr": "Les ancêtres",
        "optionsFr": [
          "Un proverbe",
          "Les ancêtres",
          "Ancien, aîné",
          "Paroles"
        ],
        "explain": "\"Yaaba\" = grandparent; \"yaab-rãmba\" = the grandparents, the ancestors.",
        "explainFr": "« Yaaba » = grand-parent ; « yaab-rãmba » = les ancêtres."
      },
      {
        "id": "mo-k2c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Sũ-maasga\" mean?",
        "questionFr": "Que veut dire « Sũ-maasga » ?",
        "correctAnswer": "Wisdom, calm",
        "options": [
          "The ancestors",
          "Listen",
          "A proverb, saying",
          "Wisdom, calm"
        ],
        "correctAnswerFr": "Sagesse, calme",
        "optionsFr": [
          "Les ancêtres",
          "Écoute",
          "Un proverbe",
          "Sagesse, calme"
        ],
        "explain": "\"Sũ-maasga\" = a cool heart: calm and wisdom.",
        "explainFr": "« Sũ-maasga » = un cœur frais : le calme et la sagesse."
      },
      {
        "id": "mo-k2c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Goama\" mean?",
        "questionFr": "Que veut dire « Goama » ?",
        "correctAnswer": "Words",
        "options": [
          "Wisdom, calm",
          "Words",
          "A proverb, saying",
          "The ancestors"
        ],
        "correctAnswerFr": "Paroles",
        "optionsFr": [
          "Sagesse, calme",
          "Paroles",
          "Un proverbe",
          "Les ancêtres"
        ],
        "explain": "\"Goama\" = Words.",
        "explainFr": "« Goama » = Paroles."
      },
      {
        "id": "mo-k2c1-q9",
        "type": "multiple-choice",
        "question": "Who usually speaks in proverbs at the chief's courtyard?",
        "questionFr": "Qui parle souvent en proverbes à la cour du chef ?",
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
        "explain": "The kãsma (elders) give advice with proverbs, without pointing at anyone.",
        "explainFr": "Les kãsma (anciens) conseillent avec des proverbes, sans viser personne."
      },
      {
        "id": "mo-k2c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"The ancestors\" in Mooré?",
        "questionFr": "Comment dit-on « Les ancêtres » en mooré ?",
        "correctAnswer": "Yaab-rãmba",
        "options": [
          "Yaab-rãmba",
          "Goama",
          "Kelg",
          "Yel-bũndi"
        ],
        "explain": "\"Yaaba\" = grandparent; \"yaab-rãmba\" = the grandparents, the ancestors.",
        "explainFr": "« Yaaba » = grand-parent ; « yaab-rãmba » = les ancêtres."
      },
      {
        "id": "mo-k2c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, senior\" in Mooré?",
        "questionFr": "Comment dit-on « Ancien, aîné » en mooré ?",
        "correctAnswer": "Kãsma",
        "options": [
          "Yaab-rãmba",
          "Kãsma",
          "Yel-bũndi",
          "Kelg"
        ],
        "explain": "\"Kãsma\" = Elder, senior.",
        "explainFr": "« Kãsma » = Ancien, aîné."
      },
      {
        "id": "mo-k2c1-q12",
        "type": "type-answer",
        "question": "Type \"A proverb, saying\" in Mooré",
        "questionFr": "Écris « Un proverbe » en mooré",
        "correctAnswer": "Yel-bũndi",
        "explain": "\"Yel-bũndi\" = a proverb (plural yel-bũna); \"sɩɩlga\" = a proverb or a riddle.",
        "explainFr": "« Yel-bũndi » = un proverbe (pluriel yel-bũna) ; « sɩɩlga » = un proverbe ou une devinette."
      },
      {
        "id": "mo-k2c1-q13",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Zĩnd, kelg yel-bũndi.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Zĩnd, kelg yel-bũndi. »",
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
        "explain": "\"Zĩnd, kelg\" = sit and listen.",
        "explainFr": "« Zĩnd, kelg » = assieds-toi et écoute.",
        "act": {
          "scene": "obi",
          "line": "Zĩnd, kelg yel-bũndi.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2c1-q14",
        "type": "type-answer",
        "question": "Type \"Elder, senior\" in Mooré",
        "questionFr": "Écris « Ancien, aîné » en mooré",
        "correctAnswer": "Kãsma",
        "explain": "\"Kãsma\" = Elder, senior.",
        "explainFr": "« Kãsma » = Ancien, aîné."
      },
      {
        "id": "mo-k2c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom, calm\" in Mooré?",
        "questionFr": "Comment dit-on « Sagesse, calme » en mooré ?",
        "correctAnswer": "Sũ-maasga",
        "options": [
          "Sũ-maasga",
          "Yel-bũndi",
          "Goama",
          "Kãsma"
        ],
        "explain": "\"Sũ-maasga\" = a cool heart: calm and wisdom.",
        "explainFr": "« Sũ-maasga » = un cœur frais : le calme et la sagesse."
      },
      {
        "id": "mo-k2c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"A proverb, saying\" in Mooré?",
        "questionFr": "Comment dit-on « Un proverbe » en mooré ?",
        "correctAnswer": "Yel-bũndi",
        "options": [
          "Sũ-maasga",
          "Kãsma",
          "Goama",
          "Yel-bũndi"
        ],
        "explain": "\"Yel-bũndi\" = a proverb (plural yel-bũna); \"sɩɩlga\" = a proverb or a riddle.",
        "explainFr": "« Yel-bũndi » = un proverbe (pluriel yel-bũna) ; « sɩɩlga » = un proverbe ou une devinette."
      },
      {
        "id": "mo-k2c1-q17",
        "type": "multiple-choice",
        "question": "Which word means \"listen\"?",
        "questionFr": "Quel mot veut dire « écoute » ?",
        "correctAnswer": "Kelg",
        "options": [
          "Kelg",
          "Kẽng",
          "Kẽ",
          "Kiis"
        ]
      },
      {
        "id": "mo-k2c1-q18",
        "type": "type-answer",
        "question": "Type \"Listen\" in Mooré",
        "questionFr": "Écris « Écoute » en mooré",
        "correctAnswer": "Kelg",
        "explain": "\"Kelg\" = Listen.",
        "explainFr": "« Kelg » = Écoute."
      },
      {
        "id": "mo-k2c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Mooré?",
        "questionFr": "Comment dit-on « Écoute » en mooré ?",
        "correctAnswer": "Kelg",
        "options": [
          "Yel-bũndi",
          "Sũ-maasga",
          "Goama",
          "Kelg"
        ],
        "explain": "\"Kelg\" = Listen.",
        "explainFr": "« Kelg » = Écoute."
      },
      {
        "id": "mo-k2c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Words\" in Mooré?",
        "questionFr": "Comment dit-on « Paroles » en mooré ?",
        "correctAnswer": "Goama",
        "options": [
          "Goama",
          "Yaab-rãmba",
          "Yel-bũndi",
          "Kelg"
        ],
        "explain": "\"Goama\" = Words.",
        "explainFr": "« Goama » = Paroles."
      }
    ]
  },
  {
    "id": "mo-k2c-2",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Sõng-taaba: helping each other",
    "titleFr": "Sõng-taaba : l'entraide",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2c2-q1",
        "type": "multiple-choice",
        "question": "The chief: \"Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo.\" What does it teach?",
        "questionFr": "Le chef : « Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo. » Que veut-il apprendre ?",
        "correctAnswer": "Helping each other makes life sweet",
        "options": [
          "Helping each other makes life sweet",
          "Work alone",
          "Life is short",
          "Eat slowly"
        ],
        "correctAnswerFr": "L'entraide rend la vie douce",
        "optionsFr": [
          "L'entraide rend la vie douce",
          "Travaille seul",
          "La vie est courte",
          "Mange lentement"
        ],
        "talk": {
          "who": "elder",
          "line": "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo."
        }
      },
      {
        "id": "mo-k2c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Sõng-taaba\" mean?",
        "questionFr": "Que veut dire « Sõng-taaba » ?",
        "correctAnswer": "Helping each other",
        "options": [
          "Work",
          "Helping each other",
          "Sweet, pleasant",
          "Life"
        ],
        "correctAnswerFr": "L'entraide",
        "optionsFr": [
          "Travail",
          "L'entraide",
          "Agréable, doux",
          "La vie"
        ],
        "explain": "\"Sõng\" = help, \"taaba\" = each other.",
        "explainFr": "« Sõng » = aider, « taaba » = les uns les autres."
      },
      {
        "id": "mo-k2c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Vɩɩm\" mean?",
        "questionFr": "Que veut dire « Vɩɩm » ?",
        "correctAnswer": "Life",
        "options": [
          "Life",
          "Work",
          "Helping each other",
          "Helping each other makes life pleasant"
        ],
        "correctAnswerFr": "La vie",
        "optionsFr": [
          "La vie",
          "Travail",
          "L'entraide",
          "L'entraide rend la vie agréable"
        ],
        "explain": "\"Vɩɩm\" = Life.",
        "explainFr": "« Vɩɩm » = La vie."
      },
      {
        "id": "mo-k2c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Noogo\" mean?",
        "questionFr": "Que veut dire « Noogo » ?",
        "correctAnswer": "Sweet, pleasant",
        "options": [
          "Come and help me",
          "Sweet, pleasant",
          "Life",
          "Work"
        ],
        "correctAnswerFr": "Agréable, doux",
        "optionsFr": [
          "Viens m'aider",
          "Agréable, doux",
          "La vie",
          "Travail"
        ],
        "explain": "\"Noogo\" = Sweet, pleasant.",
        "explainFr": "« Noogo » = Agréable, doux."
      },
      {
        "id": "mo-k2c2-q5",
        "type": "multiple-choice",
        "question": "In the proverb, what does \"vɩɩm\" mean?",
        "questionFr": "Dans le proverbe, que veut dire « vɩɩm » ?",
        "correctAnswer": "Life",
        "options": [
          "Life",
          "Work",
          "Water",
          "Help"
        ],
        "correctAnswerFr": "La vie",
        "optionsFr": [
          "La vie",
          "Le travail",
          "L'eau",
          "L'aide"
        ]
      },
      {
        "id": "mo-k2c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo\" mean?",
        "questionFr": "Que veut dire « Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo » ?",
        "correctAnswer": "Helping each other makes life pleasant",
        "options": [
          "Work",
          "Helping each other makes life pleasant",
          "Come and help me",
          "Sweet, pleasant"
        ],
        "correctAnswerFr": "L'entraide rend la vie agréable",
        "optionsFr": [
          "Travail",
          "L'entraide rend la vie agréable",
          "Viens m'aider",
          "Agréable, doux"
        ],
        "explain": "The dictionary's own example: helping one another is what makes life sweet.",
        "explainFr": "L'exemple du dictionnaire : c'est l'entraide qui rend la vie douce."
      },
      {
        "id": "mo-k2c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Tʋʋmde\" mean?",
        "questionFr": "Que veut dire « Tʋʋmde » ?",
        "correctAnswer": "Work",
        "options": [
          "Helping each other makes life pleasant",
          "Life",
          "Helping each other",
          "Work"
        ],
        "correctAnswerFr": "Travail",
        "optionsFr": [
          "L'entraide rend la vie agréable",
          "La vie",
          "L'entraide",
          "Travail"
        ],
        "explain": "\"Tʋʋmde\" = Work.",
        "explainFr": "« Tʋʋmde » = Travail."
      },
      {
        "id": "mo-k2c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Wa lɩɩs-m\" mean?",
        "questionFr": "Que veut dire « Wa lɩɩs-m » ?",
        "correctAnswer": "Come and help me",
        "options": [
          "Helping each other makes life pleasant",
          "Come and help me",
          "Work",
          "Sweet, pleasant"
        ],
        "correctAnswerFr": "Viens m'aider",
        "optionsFr": [
          "L'entraide rend la vie agréable",
          "Viens m'aider",
          "Travail",
          "Agréable, doux"
        ],
        "explain": "\"Lɩɩse\" = help.",
        "explainFr": "« Lɩɩse » = aider."
      },
      {
        "id": "mo-k2c2-q9",
        "type": "multiple-choice",
        "question": "Rasmata carries a heavy basket alone. Which proverb fits?",
        "questionFr": "Rasmata porte seule un lourd panier. Quel proverbe convient ?",
        "correctAnswer": "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
        "options": [
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
          "Gãm rũndã são gãm beoogo",
          "Yik pĩnd são kẽn-fãoodem",
          "Yol-vɩʋʋg pa tilgd ye"
        ]
      },
      {
        "id": "mo-k2c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Life\" in Mooré?",
        "questionFr": "Comment dit-on « La vie » en mooré ?",
        "correctAnswer": "Vɩɩm",
        "options": [
          "Sõng-taaba",
          "Noogo",
          "Vɩɩm",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo"
        ],
        "explain": "\"Vɩɩm\" = Life.",
        "explainFr": "« Vɩɩm » = La vie."
      },
      {
        "id": "mo-k2c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Work\" in Mooré?",
        "questionFr": "Comment dit-on « Travail » en mooré ?",
        "correctAnswer": "Tʋʋmde",
        "options": [
          "Noogo",
          "Sõng-taaba",
          "Tʋʋmde",
          "Wa lɩɩs-m"
        ],
        "explain": "\"Tʋʋmde\" = Work.",
        "explainFr": "« Tʋʋmde » = Travail."
      },
      {
        "id": "mo-k2c2-q12",
        "type": "type-answer",
        "question": "Type \"Sweet, pleasant\" in Mooré",
        "questionFr": "Écris « Agréable, doux » en mooré",
        "correctAnswer": "Noogo",
        "explain": "\"Noogo\" = Sweet, pleasant.",
        "explainFr": "« Noogo » = Agréable, doux."
      },
      {
        "id": "mo-k2c2-q13",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Wa lɩɩs-m. Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Wa lɩɩs-m. Rɩk gũndgu. »",
        "correctAnswer": "Pick up the basket",
        "options": [
          "Sit down",
          "Stand up",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Ramasse le panier",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"Wa lɩɩs-m\" = come and help me.",
        "explainFr": "« Wa lɩɩs-m » = viens m'aider.",
        "act": {
          "scene": "obi",
          "line": "Wa lɩɩs-m. Rɩk gũndgu.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2c2-q14",
        "type": "type-answer",
        "question": "Type \"Life\" in Mooré",
        "questionFr": "Écris « La vie » en mooré",
        "correctAnswer": "Vɩɩm",
        "explain": "\"Vɩɩm\" = Life.",
        "explainFr": "« Vɩɩm » = La vie."
      },
      {
        "id": "mo-k2c2-q15",
        "type": "type-answer",
        "question": "Type \"Helping each other\" in Mooré",
        "questionFr": "Écris « L'entraide » en mooré",
        "correctAnswer": "Sõng-taaba",
        "explain": "\"Sõng\" = help, \"taaba\" = each other.",
        "explainFr": "« Sõng » = aider, « taaba » = les uns les autres."
      },
      {
        "id": "mo-k2c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Sweet, pleasant\" in Mooré?",
        "questionFr": "Comment dit-on « Agréable, doux » en mooré ?",
        "correctAnswer": "Noogo",
        "options": [
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
          "Wa lɩɩs-m",
          "Noogo",
          "Tʋʋmde"
        ],
        "explain": "\"Noogo\" = Sweet, pleasant.",
        "explainFr": "« Noogo » = Agréable, doux."
      },
      {
        "id": "mo-k2c2-q17",
        "type": "multiple-choice",
        "question": "People greet someone at work with \"Ne y tʋʋmde!\" What does it mean?",
        "questionFr": "On salue quelqu'un au travail par « Ne y tʋʋmde ! » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Good work! (well done)",
        "options": [
          "Good work! (well done)",
          "Stop working!",
          "Go home!",
          "Good night!"
        ],
        "correctAnswerFr": "Bon travail ! (courage)",
        "optionsFr": [
          "Bon travail ! (courage)",
          "Arrête de travailler !",
          "Rentre !",
          "Bonne nuit !"
        ],
        "explain": "\"Ne y tʋʋmde\" = with you and the work: a greeting to someone working. A man answers \"Naaba\", a woman \"Ẽyyn\".",
        "explainFr": "« Ne y tʋʋmde » = avec vous et le travail : une salutation à quelqu'un qui travaille. Un homme répond « Naaba », une femme « Ẽyyn ».",
        "talk": {
          "who": "ada",
          "line": "Ne y tʋʋmde!",
          "wave": true,
          "reply": "Naaba!"
        }
      },
      {
        "id": "mo-k2c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Helping each other\" in Mooré?",
        "questionFr": "Comment dit-on « L'entraide » en mooré ?",
        "correctAnswer": "Sõng-taaba",
        "options": [
          "Noogo",
          "Sõng-taaba",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
          "Vɩɩm"
        ],
        "explain": "\"Sõng\" = help, \"taaba\" = each other.",
        "explainFr": "« Sõng » = aider, « taaba » = les uns les autres."
      },
      {
        "id": "mo-k2c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Helping each other makes life pleasant\" in Mooré?",
        "questionFr": "Comment dit-on « L'entraide rend la vie agréable » en mooré ?",
        "correctAnswer": "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
        "options": [
          "Wa lɩɩs-m",
          "Sõng-taaba",
          "Vɩɩm",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo"
        ],
        "explain": "The dictionary's own example: helping one another is what makes life sweet.",
        "explainFr": "L'exemple du dictionnaire : c'est l'entraide qui rend la vie douce."
      },
      {
        "id": "mo-k2c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Come and help me\" in Mooré?",
        "questionFr": "Comment dit-on « Viens m'aider » en mooré ?",
        "correctAnswer": "Wa lɩɩs-m",
        "options": [
          "Wa lɩɩs-m",
          "Noogo",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
          "Tʋʋmde"
        ],
        "explain": "\"Lɩɩse\" = help.",
        "explainFr": "« Lɩɩse » = aider."
      }
    ]
  },
  {
    "id": "mo-k2c-3",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Yik pĩnd: rising early beats rushing",
    "titleFr": "Yik pĩnd : se lever tôt vaut mieux que se précipiter",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2c3-q1",
        "type": "multiple-choice",
        "question": "The chief: \"Yik pĩnd são kẽn-fãoodem.\" What does it teach?",
        "questionFr": "Le chef : « Yik pĩnd são kẽn-fãoodem. » Que veut-il apprendre ?",
        "correctAnswer": "Start early instead of rushing",
        "options": [
          "Start early instead of rushing",
          "Sleep a lot",
          "Walk fast",
          "Never travel"
        ],
        "correctAnswerFr": "Commencer tôt au lieu de se presser",
        "optionsFr": [
          "Commencer tôt au lieu de se presser",
          "Dormir beaucoup",
          "Marcher vite",
          "Ne jamais voyager"
        ],
        "talk": {
          "who": "elder",
          "line": "Yik pĩnd são kẽn-fãoodem."
        }
      },
      {
        "id": "mo-k2c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Pĩnda\" mean?",
        "questionFr": "Que veut dire « Pĩnda » ?",
        "correctAnswer": "Early",
        "options": [
          "Rising early beats rushing",
          "Early",
          "Rushing, haste",
          "Is better than"
        ],
        "correctAnswerFr": "Tôt",
        "optionsFr": [
          "Se lever tôt vaut mieux que se précipiter",
          "Tôt",
          "La précipitation",
          "Vaut mieux que"
        ],
        "explain": "\"Pĩnda\" = Early.",
        "explainFr": "« Pĩnda » = Tôt."
      },
      {
        "id": "mo-k2c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Kẽn-fãoodem\" mean?",
        "questionFr": "Que veut dire « Kẽn-fãoodem » ?",
        "correctAnswer": "Rushing, haste",
        "options": [
          "Road, way",
          "Is better than",
          "Rising early beats rushing",
          "Rushing, haste"
        ],
        "correctAnswerFr": "La précipitation",
        "optionsFr": [
          "Route, chemin",
          "Vaut mieux que",
          "Se lever tôt vaut mieux que se précipiter",
          "La précipitation"
        ],
        "explain": "\"Kẽn-fãoodem\" = Rushing, haste.",
        "explainFr": "« Kẽn-fãoodem » = La précipitation."
      },
      {
        "id": "mo-k2c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Yik pĩnd são kẽn-fãoodem\" mean?",
        "questionFr": "Que veut dire « Yik pĩnd são kẽn-fãoodem » ?",
        "correctAnswer": "Rising early beats rushing",
        "options": [
          "Road, way",
          "Early",
          "Rising early beats rushing",
          "Watch, pay attention"
        ],
        "correctAnswerFr": "Se lever tôt vaut mieux que se précipiter",
        "optionsFr": [
          "Route, chemin",
          "Tôt",
          "Se lever tôt vaut mieux que se précipiter",
          "Fais attention"
        ],
        "explain": "From the dictionary: when you have a journey, leave early instead of hurrying on the road.",
        "explainFr": "Du dictionnaire : pour un voyage, pars tôt au lieu de te presser en route."
      },
      {
        "id": "mo-k2c3-q5",
        "type": "multiple-choice",
        "question": "In the proverb, what does \"são\" mean?",
        "questionFr": "Dans le proverbe, que veut dire « são » ?",
        "correctAnswer": "Is better than",
        "options": [
          "Is better than",
          "Is the same as",
          "Is not",
          "Comes after"
        ],
        "correctAnswerFr": "Vaut mieux que",
        "optionsFr": [
          "Vaut mieux que",
          "Est pareil que",
          "N'est pas",
          "Vient après"
        ]
      },
      {
        "id": "mo-k2c3-q6",
        "type": "multiple-choice",
        "question": "What does \"São\" mean?",
        "questionFr": "Que veut dire « São » ?",
        "correctAnswer": "Is better than",
        "options": [
          "Rising early beats rushing",
          "Is better than",
          "Road, way",
          "Watch, pay attention"
        ],
        "correctAnswerFr": "Vaut mieux que",
        "optionsFr": [
          "Se lever tôt vaut mieux que se précipiter",
          "Vaut mieux que",
          "Route, chemin",
          "Fais attention"
        ],
        "explain": "\"São\" = Is better than.",
        "explainFr": "« São » = Vaut mieux que."
      },
      {
        "id": "mo-k2c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Sore\" mean?",
        "questionFr": "Que veut dire « Sore » ?",
        "correctAnswer": "Road, way",
        "options": [
          "Rising early beats rushing",
          "Road, way",
          "Is better than",
          "Watch, pay attention"
        ],
        "correctAnswerFr": "Route, chemin",
        "optionsFr": [
          "Se lever tôt vaut mieux que se précipiter",
          "Route, chemin",
          "Vaut mieux que",
          "Fais attention"
        ],
        "explain": "\"Sore\" = Road, way.",
        "explainFr": "« Sore » = Route, chemin."
      },
      {
        "id": "mo-k2c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Gũus\" mean?",
        "questionFr": "Que veut dire « Gũus » ?",
        "correctAnswer": "Watch, pay attention",
        "options": [
          "Watch, pay attention",
          "Rising early beats rushing",
          "Early",
          "Road, way"
        ],
        "correctAnswerFr": "Fais attention",
        "optionsFr": [
          "Fais attention",
          "Se lever tôt vaut mieux que se précipiter",
          "Tôt",
          "Route, chemin"
        ],
        "explain": "\"Gũus\" = Watch, pay attention.",
        "explainFr": "« Gũus » = Fais attention."
      },
      {
        "id": "mo-k2c3-q9",
        "type": "multiple-choice",
        "question": "Noaga has a long trip tomorrow. Which proverb do you tell him?",
        "questionFr": "Noaga a un long voyage demain. Quel proverbe lui dis-tu ?",
        "correctAnswer": "Yik pĩnd são kẽn-fãoodem",
        "options": [
          "Yik pĩnd são kẽn-fãoodem",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
          "Gãm rũndã são gãm beoogo",
          "Yol-vɩʋʋg pa tilgd ye"
        ]
      },
      {
        "id": "mo-k2c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Mooré?",
        "questionFr": "Comment dit-on « Route, chemin » en mooré ?",
        "correctAnswer": "Sore",
        "options": [
          "Sore",
          "São",
          "Pĩnda",
          "Gũus"
        ],
        "explain": "\"Sore\" = Road, way.",
        "explainFr": "« Sore » = Route, chemin."
      },
      {
        "id": "mo-k2c3-q11",
        "type": "type-answer",
        "question": "Type \"Rushing, haste\" in Mooré",
        "questionFr": "Écris « La précipitation » en mooré",
        "correctAnswer": "Kẽn-fãoodem",
        "explain": "\"Kẽn-fãoodem\" = Rushing, haste.",
        "explainFr": "« Kẽn-fãoodem » = La précipitation."
      },
      {
        "id": "mo-k2c3-q12",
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
        "explain": "Watch yourself and go straight.",
        "explainFr": "Fais attention à toi et va tout droit.",
        "place": {
          "kind": "road",
          "line": "Gũus f menga! Kẽng susi."
        }
      },
      {
        "id": "mo-k2c3-q13",
        "type": "type-answer",
        "question": "Type \"Early\" in Mooré",
        "questionFr": "Écris « Tôt » en mooré",
        "correctAnswer": "Pĩnda",
        "explain": "\"Pĩnda\" = Early.",
        "explainFr": "« Pĩnda » = Tôt."
      },
      {
        "id": "mo-k2c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Rushing, haste\" in Mooré?",
        "questionFr": "Comment dit-on « La précipitation » en mooré ?",
        "correctAnswer": "Kẽn-fãoodem",
        "options": [
          "Gũus",
          "Yik pĩnd são kẽn-fãoodem",
          "Kẽn-fãoodem",
          "Sore"
        ],
        "explain": "\"Kẽn-fãoodem\" = Rushing, haste.",
        "explainFr": "« Kẽn-fãoodem » = La précipitation."
      },
      {
        "id": "mo-k2c3-q15",
        "type": "type-answer",
        "question": "Type \"Is better than\" in Mooré",
        "questionFr": "Écris « Vaut mieux que » en mooré",
        "correctAnswer": "São",
        "explain": "\"São\" = Is better than.",
        "explainFr": "« São » = Vaut mieux que."
      },
      {
        "id": "mo-k2c3-q16",
        "type": "multiple-choice",
        "question": "Which word means \"road\"?",
        "questionFr": "Quel mot veut dire « route » ?",
        "correctAnswer": "Sore",
        "options": [
          "Sore",
          "Saaga",
          "Sao",
          "Sãana"
        ]
      },
      {
        "id": "mo-k2c3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Watch, pay attention\" in Mooré?",
        "questionFr": "Comment dit-on « Fais attention » en mooré ?",
        "correctAnswer": "Gũus",
        "options": [
          "São",
          "Gũus",
          "Sore",
          "Yik pĩnd são kẽn-fãoodem"
        ],
        "explain": "\"Gũus\" = Watch, pay attention.",
        "explainFr": "« Gũus » = Fais attention."
      },
      {
        "id": "mo-k2c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Is better than\" in Mooré?",
        "questionFr": "Comment dit-on « Vaut mieux que » en mooré ?",
        "correctAnswer": "São",
        "options": [
          "Sore",
          "Pĩnda",
          "São",
          "Gũus"
        ],
        "explain": "\"São\" = Is better than.",
        "explainFr": "« São » = Vaut mieux que."
      },
      {
        "id": "mo-k2c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Early\" in Mooré?",
        "questionFr": "Comment dit-on « Tôt » en mooré ?",
        "correctAnswer": "Pĩnda",
        "options": [
          "São",
          "Sore",
          "Pĩnda",
          "Gũus"
        ],
        "explain": "\"Pĩnda\" = Early.",
        "explainFr": "« Pĩnda » = Tôt."
      },
      {
        "id": "mo-k2c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Rising early beats rushing\" in Mooré?",
        "questionFr": "Comment dit-on « Se lever tôt vaut mieux que se précipiter » en mooré ?",
        "correctAnswer": "Yik pĩnd são kẽn-fãoodem",
        "options": [
          "São",
          "Kẽn-fãoodem",
          "Gũus",
          "Yik pĩnd são kẽn-fãoodem"
        ],
        "explain": "From the dictionary: when you have a journey, leave early instead of hurrying on the road.",
        "explainFr": "Du dictionnaire : pour un voyage, pars tôt au lieu de te presser en route."
      }
    ]
  },
  {
    "id": "mo-k2c-4",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Gãm rũndã, yol-vɩʋʋgo: today and the empty bag",
    "titleFr": "Gãm rũndã, yol-vɩʋʋgo : aujourd'hui et le sac vide",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2c4-q1",
        "type": "multiple-choice",
        "question": "The chief: \"Gãm rũndã são gãm beoogo.\" What does it teach?",
        "questionFr": "Le chef : « Gãm rũndã são gãm beoogo. » Que veut-il apprendre ?",
        "correctAnswer": "What you have today is worth more than tomorrow's promise",
        "options": [
          "What you have today is worth more than tomorrow's promise",
          "Wait for tomorrow",
          "Give everything away",
          "Today is a holiday"
        ],
        "correctAnswerFr": "Ce que tu as aujourd'hui vaut plus que la promesse de demain",
        "optionsFr": [
          "Ce que tu as aujourd'hui vaut plus que la promesse de demain",
          "Attends demain",
          "Donne tout",
          "Aujourd'hui est un jour de fête"
        ],
        "talk": {
          "who": "elder",
          "line": "Gãm rũndã são gãm beoogo."
        }
      },
      {
        "id": "mo-k2c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Gãm rũndã são gãm beoogo\" mean?",
        "questionFr": "Que veut dire « Gãm rũndã são gãm beoogo » ?",
        "correctAnswer": "A hold today beats a hold tomorrow",
        "options": [
          "Know",
          "Wisdom, calm",
          "A hold today beats a hold tomorrow",
          "An empty bag does not stand up"
        ],
        "correctAnswerFr": "Le tiens d'aujourd'hui vaut mieux que le tiens de demain",
        "optionsFr": [
          "Savoir",
          "Sagesse, calme",
          "Le tiens d'aujourd'hui vaut mieux que le tiens de demain",
          "Un sac vide ne tient pas debout"
        ],
        "explain": "From the dictionary: what you hold today is worth more than a promise for tomorrow (\"a bird in the hand\").",
        "explainFr": "Du dictionnaire : un tiens vaut mieux que deux tu l'auras."
      },
      {
        "id": "mo-k2c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Gãm\" mean?",
        "questionFr": "Que veut dire « Gãm » ?",
        "correctAnswer": "What you hold",
        "options": [
          "A hold today beats a hold tomorrow",
          "An empty bag does not stand up",
          "Wisdom, calm",
          "What you hold"
        ],
        "correctAnswerFr": "Ce que tu tiens",
        "optionsFr": [
          "Le tiens d'aujourd'hui vaut mieux que le tiens de demain",
          "Un sac vide ne tient pas debout",
          "Sagesse, calme",
          "Ce que tu tiens"
        ],
        "explain": "\"Gãm\" = What you hold.",
        "explainFr": "« Gãm » = Ce que tu tiens."
      },
      {
        "id": "mo-k2c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Yol-vɩʋʋg pa tilgd ye\" mean?",
        "questionFr": "Que veut dire « Yol-vɩʋʋg pa tilgd ye » ?",
        "correctAnswer": "An empty bag does not stand up",
        "options": [
          "Know",
          "A hold today beats a hold tomorrow",
          "Wisdom, calm",
          "An empty bag does not stand up"
        ],
        "correctAnswerFr": "Un sac vide ne tient pas debout",
        "optionsFr": [
          "Savoir",
          "Le tiens d'aujourd'hui vaut mieux que le tiens de demain",
          "Sagesse, calme",
          "Un sac vide ne tient pas debout"
        ],
        "explain": "From the dictionary: get ready first; without what you need, you cannot hope to succeed.",
        "explainFr": "Du dictionnaire : prépare-toi d'abord ; sans le nécessaire, on ne peut réussir."
      },
      {
        "id": "mo-k2c4-q5",
        "type": "multiple-choice",
        "question": "The chief: \"Yol-vɩʋʋg pa tilgd ye.\" What does it teach?",
        "questionFr": "Le chef : « Yol-vɩʋʋg pa tilgd ye. » Que veut-il apprendre ?",
        "correctAnswer": "Get ready before you start",
        "options": [
          "Get ready before you start",
          "Bags are heavy",
          "Do not buy bags",
          "Sit down"
        ],
        "correctAnswerFr": "Se préparer avant de commencer",
        "optionsFr": [
          "Se préparer avant de commencer",
          "Les sacs sont lourds",
          "N'achète pas de sacs",
          "Assieds-toi"
        ],
        "talk": {
          "who": "elder",
          "line": "Yol-vɩʋʋg pa tilgd ye."
        }
      },
      {
        "id": "mo-k2c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Yol-vɩʋʋgo\" mean?",
        "questionFr": "Que veut dire « Yol-vɩʋʋgo » ?",
        "correctAnswer": "An empty bag",
        "options": [
          "What you hold",
          "An empty bag",
          "An empty bag does not stand up",
          "A hold today beats a hold tomorrow"
        ],
        "correctAnswerFr": "Un sac vide",
        "optionsFr": [
          "Ce que tu tiens",
          "Un sac vide",
          "Un sac vide ne tient pas debout",
          "Le tiens d'aujourd'hui vaut mieux que le tiens de demain"
        ],
        "explain": "\"Yol-vɩʋʋgo\" = An empty bag.",
        "explainFr": "« Yol-vɩʋʋgo » = Un sac vide."
      },
      {
        "id": "mo-k2c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Bãnge\" mean?",
        "questionFr": "Que veut dire « Bãnge » ?",
        "correctAnswer": "Know",
        "options": [
          "Wisdom, calm",
          "An empty bag does not stand up",
          "Know",
          "A hold today beats a hold tomorrow"
        ],
        "correctAnswerFr": "Savoir",
        "optionsFr": [
          "Sagesse, calme",
          "Un sac vide ne tient pas debout",
          "Savoir",
          "Le tiens d'aujourd'hui vaut mieux que le tiens de demain"
        ],
        "explain": "\"Bãnge\" = Know.",
        "explainFr": "« Bãnge » = Savoir."
      },
      {
        "id": "mo-k2c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Sũ-maasga\" mean?",
        "questionFr": "Que veut dire « Sũ-maasga » ?",
        "correctAnswer": "Wisdom, calm",
        "options": [
          "Wisdom, calm",
          "An empty bag",
          "Know",
          "What you hold"
        ],
        "correctAnswerFr": "Sagesse, calme",
        "optionsFr": [
          "Sagesse, calme",
          "Un sac vide",
          "Savoir",
          "Ce que tu tiens"
        ],
        "explain": "\"Sũ-maasga\" = Wisdom, calm.",
        "explainFr": "« Sũ-maasga » = Sagesse, calme."
      },
      {
        "id": "mo-k2c4-q9",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Saagã watame! Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Saagã watame! Rɩk gũndgu. »",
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
        "explain": "The rain is coming: help Rasmata with her basket.",
        "explainFr": "La pluie arrive : aide Rasmata avec son panier.",
        "act": {
          "scene": "obi",
          "line": "Saagã watame! Rɩk gũndgu.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"An empty bag does not stand up\" in Mooré?",
        "questionFr": "Comment dit-on « Un sac vide ne tient pas debout » en mooré ?",
        "correctAnswer": "Yol-vɩʋʋg pa tilgd ye",
        "options": [
          "Bãnge",
          "Gãm",
          "Gãm rũndã são gãm beoogo",
          "Yol-vɩʋʋg pa tilgd ye"
        ],
        "explain": "From the dictionary: get ready first; without what you need, you cannot hope to succeed.",
        "explainFr": "Du dictionnaire : prépare-toi d'abord ; sans le nécessaire, on ne peut réussir."
      },
      {
        "id": "mo-k2c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Know\" in Mooré?",
        "questionFr": "Comment dit-on « Savoir » en mooré ?",
        "correctAnswer": "Bãnge",
        "options": [
          "Sũ-maasga",
          "Bãnge",
          "Yol-vɩʋʋgo",
          "Gãm"
        ],
        "explain": "\"Bãnge\" = Know.",
        "explainFr": "« Bãnge » = Savoir."
      },
      {
        "id": "mo-k2c4-q12",
        "type": "multiple-choice",
        "question": "Noaga wants to go to school with no pen and no book. Which proverb fits?",
        "questionFr": "Noaga veut aller à l'école sans stylo ni cahier. Quel proverbe convient ?",
        "correctAnswer": "Yol-vɩʋʋg pa tilgd ye",
        "options": [
          "Yol-vɩʋʋg pa tilgd ye",
          "Yik pĩnd são kẽn-fãoodem",
          "Gãm rũndã são gãm beoogo",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo"
        ]
      },
      {
        "id": "mo-k2c4-q13",
        "type": "type-answer",
        "question": "Type \"What you hold\" in Mooré",
        "questionFr": "Écris « Ce que tu tiens » en mooré",
        "correctAnswer": "Gãm",
        "explain": "\"Gãm\" = What you hold.",
        "explainFr": "« Gãm » = Ce que tu tiens."
      },
      {
        "id": "mo-k2c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"What you hold\" in Mooré?",
        "questionFr": "Comment dit-on « Ce que tu tiens » en mooré ?",
        "correctAnswer": "Gãm",
        "options": [
          "Yol-vɩʋʋg pa tilgd ye",
          "Yol-vɩʋʋgo",
          "Gãm",
          "Sũ-maasga"
        ],
        "explain": "\"Gãm\" = What you hold.",
        "explainFr": "« Gãm » = Ce que tu tiens."
      },
      {
        "id": "mo-k2c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"An empty bag\" in Mooré?",
        "questionFr": "Comment dit-on « Un sac vide » en mooré ?",
        "correctAnswer": "Yol-vɩʋʋgo",
        "options": [
          "Bãnge",
          "Yol-vɩʋʋg pa tilgd ye",
          "Yol-vɩʋʋgo",
          "Sũ-maasga"
        ],
        "explain": "\"Yol-vɩʋʋgo\" = An empty bag.",
        "explainFr": "« Yol-vɩʋʋgo » = Un sac vide."
      },
      {
        "id": "mo-k2c4-q16",
        "type": "multiple-choice",
        "question": "A trader offers you 100 francs now or \"maybe 200 tomorrow\". Which proverb fits?",
        "questionFr": "Un marchand t'offre 100 francs maintenant ou « peut-être 200 demain ». Quel proverbe convient ?",
        "correctAnswer": "Gãm rũndã são gãm beoogo",
        "options": [
          "Gãm rũndã são gãm beoogo",
          "Yol-vɩʋʋg pa tilgd ye",
          "Yik pĩnd são kẽn-fãoodem",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo"
        ]
      },
      {
        "id": "mo-k2c4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"A hold today beats a hold tomorrow\" in Mooré?",
        "questionFr": "Comment dit-on « Le tiens d'aujourd'hui vaut mieux que le tiens de demain » en mooré ?",
        "correctAnswer": "Gãm rũndã são gãm beoogo",
        "options": [
          "Gãm rũndã são gãm beoogo",
          "Yol-vɩʋʋg pa tilgd ye",
          "Yol-vɩʋʋgo",
          "Sũ-maasga"
        ],
        "explain": "From the dictionary: what you hold today is worth more than a promise for tomorrow (\"a bird in the hand\").",
        "explainFr": "Du dictionnaire : un tiens vaut mieux que deux tu l'auras."
      },
      {
        "id": "mo-k2c4-q18",
        "type": "type-answer",
        "question": "Type \"An empty bag\" in Mooré",
        "questionFr": "Écris « Un sac vide » en mooré",
        "correctAnswer": "Yol-vɩʋʋgo",
        "explain": "\"Yol-vɩʋʋgo\" = An empty bag.",
        "explainFr": "« Yol-vɩʋʋgo » = Un sac vide."
      },
      {
        "id": "mo-k2c4-q19",
        "type": "type-answer",
        "question": "Type \"Know\" in Mooré",
        "questionFr": "Écris « Savoir » en mooré",
        "correctAnswer": "Bãnge",
        "explain": "\"Bãnge\" = Know.",
        "explainFr": "« Bãnge » = Savoir."
      },
      {
        "id": "mo-k2c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom, calm\" in Mooré?",
        "questionFr": "Comment dit-on « Sagesse, calme » en mooré ?",
        "correctAnswer": "Sũ-maasga",
        "options": [
          "Bãnge",
          "Sũ-maasga",
          "Yol-vɩʋʋgo",
          "Gãm"
        ],
        "explain": "\"Sũ-maasga\" = Wisdom, calm.",
        "explainFr": "« Sũ-maasga » = Sagesse, calme."
      }
    ]
  },
  {
    "id": "mo-k2c-5",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the proverbs chest",
    "titleFr": "Révision : le coffre des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Words\" in Mooré?",
        "questionFr": "Comment dit-on « Paroles » en mooré ?",
        "correctAnswer": "Goama",
        "options": [
          "Goama",
          "Yaab-rãmba",
          "Yel-bũndi",
          "Kelg"
        ],
        "explain": "\"Goama\" = Words.",
        "explainFr": "« Goama » = Paroles."
      },
      {
        "id": "mo-k2c5-q2",
        "type": "multiple-choice",
        "question": "What does \"Sore\" mean?",
        "questionFr": "Que veut dire « Sore » ?",
        "correctAnswer": "Road, way",
        "options": [
          "Rising early beats rushing",
          "Road, way",
          "Is better than",
          "Watch, pay attention"
        ],
        "correctAnswerFr": "Route, chemin",
        "optionsFr": [
          "Se lever tôt vaut mieux que se précipiter",
          "Route, chemin",
          "Vaut mieux que",
          "Fais attention"
        ],
        "explain": "\"Sore\" = Road, way.",
        "explainFr": "« Sore » = Route, chemin."
      },
      {
        "id": "mo-k2c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Sweet, pleasant\" in Mooré?",
        "questionFr": "Comment dit-on « Agréable, doux » en mooré ?",
        "correctAnswer": "Noogo",
        "options": [
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
          "Wa lɩɩs-m",
          "Noogo",
          "Tʋʋmde"
        ],
        "explain": "\"Noogo\" = Sweet, pleasant.",
        "explainFr": "« Noogo » = Agréable, doux."
      },
      {
        "id": "mo-k2c5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Rushing, haste\" in Mooré?",
        "questionFr": "Comment dit-on « La précipitation » en mooré ?",
        "correctAnswer": "Kẽn-fãoodem",
        "options": [
          "Gũus",
          "Yik pĩnd são kẽn-fãoodem",
          "Kẽn-fãoodem",
          "Sore"
        ],
        "explain": "\"Kẽn-fãoodem\" = Rushing, haste.",
        "explainFr": "« Kẽn-fãoodem » = La précipitation."
      },
      {
        "id": "mo-k2c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"A hold today beats a hold tomorrow\" in Mooré?",
        "questionFr": "Comment dit-on « Le tiens d'aujourd'hui vaut mieux que le tiens de demain » en mooré ?",
        "correctAnswer": "Gãm rũndã são gãm beoogo",
        "options": [
          "Gãm rũndã são gãm beoogo",
          "Yol-vɩʋʋg pa tilgd ye",
          "Yol-vɩʋʋgo",
          "Sũ-maasga"
        ],
        "explain": "From the dictionary: what you hold today is worth more than a promise for tomorrow (\"a bird in the hand\").",
        "explainFr": "Du dictionnaire : un tiens vaut mieux que deux tu l'auras."
      },
      {
        "id": "mo-k2c5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom, calm\" in Mooré?",
        "questionFr": "Comment dit-on « Sagesse, calme » en mooré ?",
        "correctAnswer": "Sũ-maasga",
        "options": [
          "Sũ-maasga",
          "Yel-bũndi",
          "Goama",
          "Kãsma"
        ],
        "explain": "\"Sũ-maasga\" = a cool heart: calm and wisdom.",
        "explainFr": "« Sũ-maasga » = un cœur frais : le calme et la sagesse."
      },
      {
        "id": "mo-k2c5-q7",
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
        "explain": "Watch yourself and go straight.",
        "explainFr": "Fais attention à toi et va tout droit.",
        "place": {
          "kind": "road",
          "line": "Gũus f menga! Kẽng susi."
        }
      },
      {
        "id": "mo-k2c5-q8",
        "type": "multiple-choice",
        "question": "What does \"Kãsma\" mean?",
        "questionFr": "Que veut dire « Kãsma » ?",
        "correctAnswer": "Elder, senior",
        "options": [
          "The ancestors",
          "Words",
          "Wisdom, calm",
          "Elder, senior"
        ],
        "correctAnswerFr": "Ancien, aîné",
        "optionsFr": [
          "Les ancêtres",
          "Paroles",
          "Sagesse, calme",
          "Ancien, aîné"
        ],
        "explain": "\"Kãsma\" = Elder, senior.",
        "explainFr": "« Kãsma » = Ancien, aîné."
      },
      {
        "id": "mo-k2c5-q9",
        "type": "multiple-choice",
        "question": "What does \"Pĩnda\" mean?",
        "questionFr": "Que veut dire « Pĩnda » ?",
        "correctAnswer": "Early",
        "options": [
          "Rising early beats rushing",
          "Early",
          "Rushing, haste",
          "Is better than"
        ],
        "correctAnswerFr": "Tôt",
        "optionsFr": [
          "Se lever tôt vaut mieux que se précipiter",
          "Tôt",
          "La précipitation",
          "Vaut mieux que"
        ],
        "explain": "\"Pĩnda\" = Early.",
        "explainFr": "« Pĩnda » = Tôt."
      },
      {
        "id": "mo-k2c5-q10",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Zĩnd, kelg yel-bũndi.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Zĩnd, kelg yel-bũndi. »",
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
        "explain": "\"Zĩnd, kelg\" = sit and listen.",
        "explainFr": "« Zĩnd, kelg » = assieds-toi et écoute.",
        "act": {
          "scene": "obi",
          "line": "Zĩnd, kelg yel-bũndi.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2c5-q11",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Wa lɩɩs-m. Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Wa lɩɩs-m. Rɩk gũndgu. »",
        "correctAnswer": "Pick up the basket",
        "options": [
          "Sit down",
          "Stand up",
          "Bring water",
          "Pick up the basket"
        ],
        "correctAnswerFr": "Ramasse le panier",
        "optionsFr": [
          "Assieds-toi",
          "Lève-toi",
          "Apporte de l'eau",
          "Ramasse le panier"
        ],
        "explain": "\"Wa lɩɩs-m\" = come and help me.",
        "explainFr": "« Wa lɩɩs-m » = viens m'aider.",
        "act": {
          "scene": "obi",
          "line": "Wa lɩɩs-m. Rɩk gũndgu.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Is better than\" in Mooré?",
        "questionFr": "Comment dit-on « Vaut mieux que » en mooré ?",
        "correctAnswer": "São",
        "options": [
          "Sore",
          "Pĩnda",
          "São",
          "Gũus"
        ],
        "explain": "\"São\" = Is better than.",
        "explainFr": "« São » = Vaut mieux que."
      },
      {
        "id": "mo-k2c5-q13",
        "type": "multiple-choice",
        "question": "A trader offers you 100 francs now or \"maybe 200 tomorrow\". Which proverb fits?",
        "questionFr": "Un marchand t'offre 100 francs maintenant ou « peut-être 200 demain ». Quel proverbe convient ?",
        "correctAnswer": "Gãm rũndã são gãm beoogo",
        "options": [
          "Gãm rũndã são gãm beoogo",
          "Yol-vɩʋʋg pa tilgd ye",
          "Yik pĩnd são kẽn-fãoodem",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo"
        ]
      },
      {
        "id": "mo-k2c5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Helping each other\" in Mooré?",
        "questionFr": "Comment dit-on « L'entraide » en mooré ?",
        "correctAnswer": "Sõng-taaba",
        "options": [
          "Noogo",
          "Sõng-taaba",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
          "Vɩɩm"
        ],
        "explain": "\"Sõng\" = help, \"taaba\" = each other.",
        "explainFr": "« Sõng » = aider, « taaba » = les uns les autres."
      },
      {
        "id": "mo-k2c5-q15",
        "type": "multiple-choice",
        "question": "Do what Rasmata says: \"Saagã watame! Rɩk gũndgu.\"",
        "questionFr": "Fais ce que dit Rasmata : « Saagã watame! Rɩk gũndgu. »",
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
        "explain": "The rain is coming: help Rasmata with her basket.",
        "explainFr": "La pluie arrive : aide Rasmata avec son panier.",
        "act": {
          "scene": "obi",
          "line": "Saagã watame! Rɩk gũndgu.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k2c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"An empty bag does not stand up\" in Mooré?",
        "questionFr": "Comment dit-on « Un sac vide ne tient pas debout » en mooré ?",
        "correctAnswer": "Yol-vɩʋʋg pa tilgd ye",
        "options": [
          "Bãnge",
          "Gãm",
          "Gãm rũndã são gãm beoogo",
          "Yol-vɩʋʋg pa tilgd ye"
        ],
        "explain": "From the dictionary: get ready first; without what you need, you cannot hope to succeed.",
        "explainFr": "Du dictionnaire : prépare-toi d'abord ; sans le nécessaire, on ne peut réussir."
      },
      {
        "id": "mo-k2c5-q17",
        "type": "multiple-choice",
        "question": "In the proverb, what does \"vɩɩm\" mean?",
        "questionFr": "Dans le proverbe, que veut dire « vɩɩm » ?",
        "correctAnswer": "Life",
        "options": [
          "Life",
          "Work",
          "Water",
          "Help"
        ],
        "correctAnswerFr": "La vie",
        "optionsFr": [
          "La vie",
          "Le travail",
          "L'eau",
          "L'aide"
        ]
      },
      {
        "id": "mo-k2c5-q18",
        "type": "multiple-choice",
        "question": "Which word means \"listen\"?",
        "questionFr": "Quel mot veut dire « écoute » ?",
        "correctAnswer": "Kelg",
        "options": [
          "Kelg",
          "Kẽng",
          "Kẽ",
          "Kiis"
        ]
      },
      {
        "id": "mo-k2c5-q19",
        "type": "multiple-choice",
        "question": "What does \"Gãm\" mean?",
        "questionFr": "Que veut dire « Gãm » ?",
        "correctAnswer": "What you hold",
        "options": [
          "A hold today beats a hold tomorrow",
          "An empty bag does not stand up",
          "Wisdom, calm",
          "What you hold"
        ],
        "correctAnswerFr": "Ce que tu tiens",
        "optionsFr": [
          "Le tiens d'aujourd'hui vaut mieux que le tiens de demain",
          "Un sac vide ne tient pas debout",
          "Sagesse, calme",
          "Ce que tu tiens"
        ],
        "explain": "\"Gãm\" = What you hold.",
        "explainFr": "« Gãm » = Ce que tu tiens."
      },
      {
        "id": "mo-k2c5-q20",
        "type": "multiple-choice",
        "question": "What does \"Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo\" mean?",
        "questionFr": "Que veut dire « Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo » ?",
        "correctAnswer": "Helping each other makes life pleasant",
        "options": [
          "Work",
          "Helping each other makes life pleasant",
          "Come and help me",
          "Sweet, pleasant"
        ],
        "correctAnswerFr": "L'entraide rend la vie agréable",
        "optionsFr": [
          "Travail",
          "L'entraide rend la vie agréable",
          "Viens m'aider",
          "Agréable, doux"
        ],
        "explain": "The dictionary's own example: helping one another is what makes life sweet.",
        "explainFr": "L'exemple du dictionnaire : c'est l'entraide qui rend la vie douce."
      }
    ]
  },
  {
    "id": "mo-k2c-6",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "An evening of proverbs",
    "titleFr": "Une soirée de proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2c6-q1",
        "type": "multiple-choice",
        "question": "Evening under the tree. The chief says \"Kelg.\" What do you do?",
        "questionFr": "Le soir sous l'arbre. Le chef dit « Kelg. » Que fais-tu ?",
        "correctAnswer": "Listen",
        "options": [
          "Listen",
          "Leave",
          "Sing",
          "Sleep"
        ],
        "correctAnswerFr": "Écouter",
        "optionsFr": [
          "Écouter",
          "Partir",
          "Chanter",
          "Dormir"
        ],
        "talk": {
          "who": "elder",
          "line": "Kelg."
        }
      },
      {
        "id": "mo-k2c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"The ancestors\" in Mooré?",
        "questionFr": "Comment dit-on « Les ancêtres » en mooré ?",
        "correctAnswer": "Yaab-rãmba",
        "options": [
          "Yaab-rãmba",
          "Goama",
          "Kelg",
          "Yel-bũndi"
        ],
        "explain": "\"Yaaba\" = grandparent; \"yaab-rãmba\" = the grandparents, the ancestors.",
        "explainFr": "« Yaaba » = grand-parent ; « yaab-rãmba » = les ancêtres."
      },
      {
        "id": "mo-k2c6-q3",
        "type": "multiple-choice",
        "question": "In the proverb, what does \"são\" mean?",
        "questionFr": "Dans le proverbe, que veut dire « são » ?",
        "correctAnswer": "Is better than",
        "options": [
          "Is better than",
          "Is the same as",
          "Is not",
          "Comes after"
        ],
        "correctAnswerFr": "Vaut mieux que",
        "optionsFr": [
          "Vaut mieux que",
          "Est pareil que",
          "N'est pas",
          "Vient après"
        ]
      },
      {
        "id": "mo-k2c6-q4",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Zĩnd, kelg.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Zĩnd, kelg. »",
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
          "line": "Zĩnd, kelg.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"What you hold\" in Mooré?",
        "questionFr": "Comment dit-on « Ce que tu tiens » en mooré ?",
        "correctAnswer": "Gãm",
        "options": [
          "Yol-vɩʋʋg pa tilgd ye",
          "Yol-vɩʋʋgo",
          "Gãm",
          "Sũ-maasga"
        ],
        "explain": "\"Gãm\" = What you hold.",
        "explainFr": "« Gãm » = Ce que tu tiens."
      },
      {
        "id": "mo-k2c6-q6",
        "type": "type-answer",
        "question": "Type \"What you hold\" in Mooré",
        "questionFr": "Écris « Ce que tu tiens » en mooré",
        "correctAnswer": "Gãm",
        "explain": "\"Gãm\" = What you hold.",
        "explainFr": "« Gãm » = Ce que tu tiens."
      },
      {
        "id": "mo-k2c6-q7",
        "type": "multiple-choice",
        "question": "Rasmata needs help with the millet. What does she say?",
        "questionFr": "Rasmata a besoin d'aide avec le mil. Que dit-elle ?",
        "correctAnswer": "Wa lɩɩs-m",
        "options": [
          "Wa lɩɩs-m",
          "Kelg",
          "Gũus",
          "Yel ka be"
        ]
      },
      {
        "id": "mo-k2c6-q8",
        "type": "multiple-choice",
        "question": "What does \"Sũ-maasga\" mean?",
        "questionFr": "Que veut dire « Sũ-maasga » ?",
        "correctAnswer": "Wisdom, calm",
        "options": [
          "The ancestors",
          "Listen",
          "A proverb, saying",
          "Wisdom, calm"
        ],
        "correctAnswerFr": "Sagesse, calme",
        "optionsFr": [
          "Les ancêtres",
          "Écoute",
          "Un proverbe",
          "Sagesse, calme"
        ],
        "explain": "\"Sũ-maasga\" = a cool heart: calm and wisdom.",
        "explainFr": "« Sũ-maasga » = un cœur frais : le calme et la sagesse."
      },
      {
        "id": "mo-k2c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Watch, pay attention\" in Mooré?",
        "questionFr": "Comment dit-on « Fais attention » en mooré ?",
        "correctAnswer": "Gũus",
        "options": [
          "São",
          "Gũus",
          "Sore",
          "Yik pĩnd são kẽn-fãoodem"
        ],
        "explain": "\"Gũus\" = Watch, pay attention.",
        "explainFr": "« Gũus » = Fais attention."
      },
      {
        "id": "mo-k2c6-q10",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Kõ-m koom tɩ m yũ.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Kõ-m koom tɩ m yũ. »",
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
        "explain": "Talking makes the chief thirsty.",
        "explainFr": "Parler donne soif au chef.",
        "act": {
          "scene": "obi",
          "line": "Kõ-m koom tɩ m yũ.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2c6-q11",
        "type": "multiple-choice",
        "question": "Which word means \"listen\"?",
        "questionFr": "Quel mot veut dire « écoute » ?",
        "correctAnswer": "Kelg",
        "options": [
          "Kelg",
          "Kẽng",
          "Kẽ",
          "Kiis"
        ]
      },
      {
        "id": "mo-k2c6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"A proverb, saying\" in Mooré?",
        "questionFr": "Comment dit-on « Un proverbe » en mooré ?",
        "correctAnswer": "Yel-bũndi",
        "options": [
          "Sũ-maasga",
          "Kãsma",
          "Goama",
          "Yel-bũndi"
        ],
        "explain": "\"Yel-bũndi\" = a proverb (plural yel-bũna); \"sɩɩlga\" = a proverb or a riddle.",
        "explainFr": "« Yel-bũndi » = un proverbe (pluriel yel-bũna) ; « sɩɩlga » = un proverbe ou une devinette."
      },
      {
        "id": "mo-k2c6-q13",
        "type": "multiple-choice",
        "question": "Noaga rushes off late. What does the chief tell him?",
        "questionFr": "Noaga part en courant, en retard. Que lui dit le chef ?",
        "correctAnswer": "Yik pĩnd são kẽn-fãoodem",
        "options": [
          "Yik pĩnd são kẽn-fãoodem",
          "Gãm rũndã são gãm beoogo",
          "Yel ka be",
          "Ne y waoongo"
        ]
      },
      {
        "id": "mo-k2c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Yik pĩnd são kẽn-fãoodem\" mean?",
        "questionFr": "Que veut dire « Yik pĩnd são kẽn-fãoodem » ?",
        "correctAnswer": "Rising early beats rushing",
        "options": [
          "Road, way",
          "Early",
          "Rising early beats rushing",
          "Watch, pay attention"
        ],
        "correctAnswerFr": "Se lever tôt vaut mieux que se précipiter",
        "optionsFr": [
          "Route, chemin",
          "Tôt",
          "Se lever tôt vaut mieux que se précipiter",
          "Fais attention"
        ],
        "explain": "From the dictionary: when you have a journey, leave early instead of hurrying on the road.",
        "explainFr": "Du dictionnaire : pour un voyage, pars tôt au lieu de te presser en route."
      },
      {
        "id": "mo-k2c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Yol-vɩʋʋg pa tilgd ye\" mean?",
        "questionFr": "Que veut dire « Yol-vɩʋʋg pa tilgd ye » ?",
        "correctAnswer": "An empty bag does not stand up",
        "options": [
          "Know",
          "A hold today beats a hold tomorrow",
          "Wisdom, calm",
          "An empty bag does not stand up"
        ],
        "correctAnswerFr": "Un sac vide ne tient pas debout",
        "optionsFr": [
          "Savoir",
          "Le tiens d'aujourd'hui vaut mieux que le tiens de demain",
          "Sagesse, calme",
          "Un sac vide ne tient pas debout"
        ],
        "explain": "From the dictionary: get ready first; without what you need, you cannot hope to succeed.",
        "explainFr": "Du dictionnaire : prépare-toi d'abord ; sans le nécessaire, on ne peut réussir."
      },
      {
        "id": "mo-k2c6-q16",
        "type": "multiple-choice",
        "question": "\"Yel-bũna yaa yaab-rãmbã goama.\" What does the chief say?",
        "questionFr": "« Yel-bũna yaa yaab-rãmbã goama. » Que dit le chef ?",
        "correctAnswer": "Proverbs are the words of the ancestors",
        "options": [
          "Proverbs are the words of the ancestors",
          "Proverbs are for children",
          "Proverbs are songs",
          "Proverbs are new"
        ],
        "correctAnswerFr": "Les proverbes sont les paroles des ancêtres",
        "optionsFr": [
          "Les proverbes sont les paroles des ancêtres",
          "Les proverbes sont pour les enfants",
          "Les proverbes sont des chansons",
          "Les proverbes sont nouveaux"
        ]
      },
      {
        "id": "mo-k2c6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom, calm\" in Mooré?",
        "questionFr": "Comment dit-on « Sagesse, calme » en mooré ?",
        "correctAnswer": "Sũ-maasga",
        "options": [
          "Bãnge",
          "Sũ-maasga",
          "Yol-vɩʋʋgo",
          "Gãm"
        ],
        "explain": "\"Sũ-maasga\" = Wisdom, calm.",
        "explainFr": "« Sũ-maasga » = Sagesse, calme."
      },
      {
        "id": "mo-k2c6-q18",
        "type": "multiple-choice",
        "question": "What does \"Kãsma\" mean?",
        "questionFr": "Que veut dire « Kãsma » ?",
        "correctAnswer": "Elder, senior",
        "options": [
          "The ancestors",
          "Words",
          "Wisdom, calm",
          "Elder, senior"
        ],
        "correctAnswerFr": "Ancien, aîné",
        "optionsFr": [
          "Les ancêtres",
          "Paroles",
          "Sagesse, calme",
          "Ancien, aîné"
        ],
        "explain": "\"Kãsma\" = Elder, senior.",
        "explainFr": "« Kãsma » = Ancien, aîné."
      },
      {
        "id": "mo-k2c6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Come and help me\" in Mooré?",
        "questionFr": "Comment dit-on « Viens m'aider » en mooré ?",
        "correctAnswer": "Wa lɩɩs-m",
        "options": [
          "Wa lɩɩs-m",
          "Noogo",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
          "Tʋʋmde"
        ],
        "explain": "\"Lɩɩse\" = help.",
        "explainFr": "« Lɩɩse » = aider."
      },
      {
        "id": "mo-k2c6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Life\" in Mooré?",
        "questionFr": "Comment dit-on « La vie » en mooré ?",
        "correctAnswer": "Vɩɩm",
        "options": [
          "Sõng-taaba",
          "Noogo",
          "Vɩɩm",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo"
        ],
        "explain": "\"Vɩɩm\" = Life.",
        "explainFr": "« Vɩɩm » = La vie."
      }
    ]
  },
  {
    "id": "mo-k2c-7",
    "stageId": "moore-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The chief's proverbs test",
    "titleFr": "L'épreuve des proverbes du chef",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k2c7-q1",
        "type": "multiple-choice",
        "question": "The proverbs test. Finish the proverb: \"Yik pĩnd são …\"",
        "questionFr": "L'épreuve des proverbes. Termine le proverbe : « Yik pĩnd são … »",
        "correctAnswer": "kẽn-fãoodem",
        "options": [
          "kẽn-fãoodem",
          "gãm beoogo",
          "vɩɩmã",
          "tilgd ye"
        ],
        "explain": "\"Yik pĩnd são kẽn-fãoodem\" = rising early beats rushing.",
        "explainFr": "« Yik pĩnd são kẽn-fãoodem » = se lever tôt vaut mieux que se précipiter.",
        "talk": {
          "who": "elder",
          "line": "Yik pĩnd são …"
        }
      },
      {
        "id": "mo-k2c7-m1",
        "type": "type-answer",
        "question": "Type \"Elder, senior\" in Mooré",
        "questionFr": "Écris « Ancien, aîné » en mooré",
        "correctAnswer": "Kãsma",
        "explain": "\"Kãsma\" = Elder, senior.",
        "explainFr": "« Kãsma » = Ancien, aîné."
      },
      {
        "id": "mo-k2c7-m2",
        "type": "multiple-choice",
        "question": "In the proverb, what does \"vɩɩm\" mean?",
        "questionFr": "Dans le proverbe, que veut dire « vɩɩm » ?",
        "correctAnswer": "Life",
        "options": [
          "Life",
          "Work",
          "Water",
          "Help"
        ],
        "correctAnswerFr": "La vie",
        "optionsFr": [
          "La vie",
          "Le travail",
          "L'eau",
          "L'aide"
        ]
      },
      {
        "id": "mo-k2c7-m3",
        "type": "type-answer",
        "question": "Type \"A proverb, saying\" in Mooré",
        "questionFr": "Écris « Un proverbe » en mooré",
        "correctAnswer": "Yel-bũndi",
        "explain": "\"Yel-bũndi\" = a proverb (plural yel-bũna); \"sɩɩlga\" = a proverb or a riddle.",
        "explainFr": "« Yel-bũndi » = un proverbe (pluriel yel-bũna) ; « sɩɩlga » = un proverbe ou une devinette."
      },
      {
        "id": "mo-k2c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Life\" in Mooré?",
        "questionFr": "Comment dit-on « La vie » en mooré ?",
        "correctAnswer": "Vɩɩm",
        "options": [
          "Sõng-taaba",
          "Noogo",
          "Vɩɩm",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo"
        ],
        "explain": "\"Vɩɩm\" = Life.",
        "explainFr": "« Vɩɩm » = La vie."
      },
      {
        "id": "mo-k2c7-m5",
        "type": "multiple-choice",
        "question": "Noaga has a long trip tomorrow. Which proverb do you tell him?",
        "questionFr": "Noaga a un long voyage demain. Quel proverbe lui dis-tu ?",
        "correctAnswer": "Yik pĩnd são kẽn-fãoodem",
        "options": [
          "Yik pĩnd são kẽn-fãoodem",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
          "Gãm rũndã são gãm beoogo",
          "Yol-vɩʋʋg pa tilgd ye"
        ]
      },
      {
        "id": "mo-k2c7-m6",
        "type": "multiple-choice",
        "question": "What does \"São\" mean?",
        "questionFr": "Que veut dire « São » ?",
        "correctAnswer": "Is better than",
        "options": [
          "Rising early beats rushing",
          "Is better than",
          "Road, way",
          "Watch, pay attention"
        ],
        "correctAnswerFr": "Vaut mieux que",
        "optionsFr": [
          "Se lever tôt vaut mieux que se précipiter",
          "Vaut mieux que",
          "Route, chemin",
          "Fais attention"
        ],
        "explain": "\"São\" = Is better than.",
        "explainFr": "« São » = Vaut mieux que."
      },
      {
        "id": "mo-k2c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Yol-vɩʋʋgo\" mean?",
        "questionFr": "Que veut dire « Yol-vɩʋʋgo » ?",
        "correctAnswer": "An empty bag",
        "options": [
          "What you hold",
          "An empty bag",
          "An empty bag does not stand up",
          "A hold today beats a hold tomorrow"
        ],
        "correctAnswerFr": "Un sac vide",
        "optionsFr": [
          "Ce que tu tiens",
          "Un sac vide",
          "Un sac vide ne tient pas debout",
          "Le tiens d'aujourd'hui vaut mieux que le tiens de demain"
        ],
        "explain": "\"Yol-vɩʋʋgo\" = An empty bag.",
        "explainFr": "« Yol-vɩʋʋgo » = Un sac vide."
      },
      {
        "id": "mo-k2c7-m8",
        "type": "type-answer",
        "question": "Type \"An empty bag\" in Mooré",
        "questionFr": "Écris « Un sac vide » en mooré",
        "correctAnswer": "Yol-vɩʋʋgo",
        "explain": "\"Yol-vɩʋʋgo\" = An empty bag.",
        "explainFr": "« Yol-vɩʋʋgo » = Un sac vide."
      },
      {
        "id": "mo-k2c7-m9",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Kõ-m koom tɩ m yũ.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Kõ-m koom tɩ m yũ. »",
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
        "explain": "Talking makes the chief thirsty.",
        "explainFr": "Parler donne soif au chef.",
        "act": {
          "scene": "obi",
          "line": "Kõ-m koom tɩ m yũ.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Is better than\" in Mooré?",
        "questionFr": "Comment dit-on « Vaut mieux que » en mooré ?",
        "correctAnswer": "São",
        "options": [
          "Sore",
          "Pĩnda",
          "São",
          "Gũus"
        ],
        "explain": "\"São\" = Is better than.",
        "explainFr": "« São » = Vaut mieux que."
      },
      {
        "id": "mo-k2c7-m11",
        "type": "type-answer",
        "question": "Type \"Sweet, pleasant\" in Mooré",
        "questionFr": "Écris « Agréable, doux » en mooré",
        "correctAnswer": "Noogo",
        "explain": "\"Noogo\" = Sweet, pleasant.",
        "explainFr": "« Noogo » = Agréable, doux."
      },
      {
        "id": "mo-k2c7-m12",
        "type": "multiple-choice",
        "question": "What does \"Yol-vɩʋʋg pa tilgd ye\" mean?",
        "questionFr": "Que veut dire « Yol-vɩʋʋg pa tilgd ye » ?",
        "correctAnswer": "An empty bag does not stand up",
        "options": [
          "Know",
          "A hold today beats a hold tomorrow",
          "Wisdom, calm",
          "An empty bag does not stand up"
        ],
        "correctAnswerFr": "Un sac vide ne tient pas debout",
        "optionsFr": [
          "Savoir",
          "Le tiens d'aujourd'hui vaut mieux que le tiens de demain",
          "Sagesse, calme",
          "Un sac vide ne tient pas debout"
        ],
        "explain": "From the dictionary: get ready first; without what you need, you cannot hope to succeed.",
        "explainFr": "Du dictionnaire : prépare-toi d'abord ; sans le nécessaire, on ne peut réussir."
      },
      {
        "id": "mo-k2c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Mooré?",
        "questionFr": "Comment dit-on « Route, chemin » en mooré ?",
        "correctAnswer": "Sore",
        "options": [
          "Sore",
          "São",
          "Pĩnda",
          "Gũus"
        ],
        "explain": "\"Sore\" = Road, way.",
        "explainFr": "« Sore » = Route, chemin."
      },
      {
        "id": "mo-k2c7-m14",
        "type": "multiple-choice",
        "question": "Noaga wants to go to school with no pen and no book. Which proverb fits?",
        "questionFr": "Noaga veut aller à l'école sans stylo ni cahier. Quel proverbe convient ?",
        "correctAnswer": "Yol-vɩʋʋg pa tilgd ye",
        "options": [
          "Yol-vɩʋʋg pa tilgd ye",
          "Yik pĩnd são kẽn-fãoodem",
          "Gãm rũndã são gãm beoogo",
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo"
        ]
      },
      {
        "id": "mo-k2c7-m15",
        "type": "multiple-choice",
        "question": "What does \"Kãsma\" mean?",
        "questionFr": "Que veut dire « Kãsma » ?",
        "correctAnswer": "Elder, senior",
        "options": [
          "The ancestors",
          "Words",
          "Wisdom, calm",
          "Elder, senior"
        ],
        "correctAnswerFr": "Ancien, aîné",
        "optionsFr": [
          "Les ancêtres",
          "Paroles",
          "Sagesse, calme",
          "Ancien, aîné"
        ],
        "explain": "\"Kãsma\" = Elder, senior.",
        "explainFr": "« Kãsma » = Ancien, aîné."
      },
      {
        "id": "mo-k2c7-m16",
        "type": "multiple-choice",
        "question": "Rasmata carries a heavy basket alone. Which proverb fits?",
        "questionFr": "Rasmata porte seule un lourd panier. Quel proverbe convient ?",
        "correctAnswer": "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
        "options": [
          "Sõng-taabã yĩng yɩt tɩ vɩɩmã yaa noogo",
          "Gãm rũndã são gãm beoogo",
          "Yik pĩnd são kẽn-fãoodem",
          "Yol-vɩʋʋg pa tilgd ye"
        ]
      },
      {
        "id": "mo-k2c7-m17",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga says: \"Zĩnd, kelg.\"",
        "questionFr": "Fais ce que dit Yaaba Kulga : « Zĩnd, kelg. »",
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
          "line": "Zĩnd, kelg.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k2c7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"A proverb, saying\" in Mooré?",
        "questionFr": "Comment dit-on « Un proverbe » en mooré ?",
        "correctAnswer": "Yel-bũndi",
        "options": [
          "Sũ-maasga",
          "Kãsma",
          "Goama",
          "Yel-bũndi"
        ],
        "explain": "\"Yel-bũndi\" = a proverb (plural yel-bũna); \"sɩɩlga\" = a proverb or a riddle.",
        "explainFr": "« Yel-bũndi » = un proverbe (pluriel yel-bũna) ; « sɩɩlga » = un proverbe ou une devinette."
      },
      {
        "id": "mo-k2c7-q20",
        "type": "multiple-choice",
        "question": "The chief: \"Fo tara sũ-maasga!\" What does he say?",
        "questionFr": "Le chef : « Fo tara sũ-maasga ! » Que dit-il ?",
        "correctAnswer": "You have wisdom!",
        "options": [
          "You have wisdom!",
          "You are tired!",
          "You talk too much!",
          "You are late!"
        ],
        "correctAnswerFr": "Tu as la sagesse !",
        "optionsFr": [
          "Tu as la sagesse !",
          "Tu es fatigué !",
          "Tu parles trop !",
          "Tu es en retard !"
        ],
        "explain": "\"Fo tara\" = you have, \"sũ-maasga\" = a calm heart, wisdom.",
        "explainFr": "« Fo tara » = tu as, « sũ-maasga » = un cœur calme, la sagesse.",
        "talk": {
          "who": "elder",
          "line": "Fo tara sũ-maasga!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-2
  // >>> stage-3 (art/lessons/moore_stage3.py)
  {
    "id": "mo-k3a-1",
    "stageId": "moore-stage-3",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Lekolle: at school",
    "titleFr": "Lekolle : à l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3a1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Yik-y!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Yik-y! »",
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
        "explain": "Class starts: \"Yik-y!\" = stand up (all of you). Tap yourself.",
        "explainFr": "La classe commence : « Yik-y ! » = levez-vous. Touche-toi.",
        "act": {
          "scene": "school",
          "line": "Yik-y!"
        }
      },
      {
        "id": "mo-k3a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Karen-saamba\" mean?",
        "questionFr": "Que veut dire « Karen-saamba » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Bag",
          "Teacher",
          "Pupil, student",
          "Writing board, slate"
        ],
        "correctAnswerFr": "Enseignant(e)",
        "optionsFr": [
          "Sac",
          "Enseignant(e)",
          "Élève",
          "Ardoise, tableau"
        ],
        "explain": "\"Karen-saamba\" = the one who teaches reading: a teacher.",
        "explainFr": "« Karen-saamba » = celui qui enseigne la lecture : un enseignant."
      },
      {
        "id": "mo-k3a1-q3",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Ne y yibeoogo, karen-saamba",
        "options": [
          "Ne y yibeoogo, karen-saamba",
          "Wẽnd na kõ-d bilfu",
          "Ne y yʋngo",
          "Ayo"
        ],
        "explain": "The class stands and greets together; the teacher answers \"Naaba\" (a man) or \"Ẽyyn\" (a woman).",
        "explainFr": "La classe se lève et salue ensemble ; l'enseignant répond « Naaba » (un homme) ou « Ẽyyn » (une femme)."
      },
      {
        "id": "mo-k3a1-q4",
        "type": "multiple-choice",
        "question": "What does \"Karen-biiga\" mean?",
        "questionFr": "Que veut dire « Karen-biiga » ?",
        "correctAnswer": "Pupil, student",
        "options": [
          "Chalk",
          "Bag",
          "School",
          "Pupil, student"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Craie",
          "Sac",
          "École",
          "Élève"
        ],
        "explain": "\"Karen\" = reading, \"biiga\" = child: a school child.",
        "explainFr": "« Karen » = lecture, « biiga » = enfant : un écolier."
      },
      {
        "id": "mo-k3a1-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Zĩnd-y.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Zĩnd-y. »",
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
        "explain": "\"Zĩnd-y\" = sit down (all of you). Tap your bench.",
        "explainFr": "« Zĩnd-y » = asseyez-vous. Touche ton banc.",
        "act": {
          "scene": "school",
          "line": "Zĩnd-y.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "mo-k3a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Korgo\" mean?",
        "questionFr": "Que veut dire « Korgo » ?",
        "correctAnswer": "Bag",
        "options": [
          "Bag",
          "School",
          "Teacher",
          "Writing board, slate"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Sac",
          "École",
          "Enseignant(e)",
          "Ardoise, tableau"
        ],
        "explain": "\"Korgo\" = Bag.",
        "explainFr": "« Korgo » = Sac."
      },
      {
        "id": "mo-k3a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Walga\" mean?",
        "questionFr": "Que veut dire « Walga » ?",
        "correctAnswer": "Writing board, slate",
        "options": [
          "School",
          "Writing board, slate",
          "Book",
          "Pupil, student"
        ],
        "correctAnswerFr": "Ardoise, tableau",
        "optionsFr": [
          "École",
          "Ardoise, tableau",
          "Livre",
          "Élève"
        ],
        "explain": "\"Walga\" = Writing board, slate.",
        "explainFr": "« Walga » = Ardoise, tableau."
      },
      {
        "id": "mo-k3a1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Rɩk f korgo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Rɩk f korgo. »",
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
        "explain": "\"Rɩk\" = take, \"f korgo\" = your bag.",
        "explainFr": "« Rɩk » = prends, « f korgo » = ton sac.",
        "act": {
          "scene": "school",
          "line": "Rɩk f korgo."
        }
      },
      {
        "id": "mo-k3a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Sebre\" mean?",
        "questionFr": "Que veut dire « Sebre » ?",
        "correctAnswer": "Book",
        "options": [
          "Bag",
          "Teacher",
          "Pupil, student",
          "Book"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Sac",
          "Enseignant(e)",
          "Élève",
          "Livre"
        ],
        "explain": "\"Sebre\" = Book.",
        "explainFr": "« Sebre » = Livre."
      },
      {
        "id": "mo-k3a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Lekolle\" mean?",
        "questionFr": "Que veut dire « Lekolle » ?",
        "correctAnswer": "School",
        "options": [
          "School",
          "Book",
          "Writing board, slate",
          "Teacher"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "École",
          "Livre",
          "Ardoise, tableau",
          "Enseignant(e)"
        ],
        "explain": "\"Lekolle\" comes from French \"l'école\".",
        "explainFr": "« Lekolle » vient du français « l'école »."
      },
      {
        "id": "mo-k3a1-q11",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Wilg walgã.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Wilg walgã. »",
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
        "explain": "\"Wilg\" = show, point out; \"walgã\" = the board.",
        "explainFr": "« Wilg » = montre ; « walgã » = le tableau.",
        "act": {
          "scene": "school",
          "line": "Wilg walgã."
        }
      },
      {
        "id": "mo-k3a1-q12",
        "type": "multiple-choice",
        "question": "What does \"Lakrɛ\" mean?",
        "questionFr": "Que veut dire « Lakrɛ » ?",
        "correctAnswer": "Chalk",
        "options": [
          "School",
          "Chalk",
          "Bag",
          "Teacher"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "École",
          "Craie",
          "Sac",
          "Enseignant(e)"
        ],
        "explain": "\"Lakrɛ\" = Chalk.",
        "explainFr": "« Lakrɛ » = Craie."
      },
      {
        "id": "mo-k3a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Mooré?",
        "questionFr": "Comment dit-on « Enseignant(e) » en mooré ?",
        "correctAnswer": "Karen-saamba",
        "options": [
          "Sebre",
          "Karen-saamba",
          "Walga",
          "Karen-biiga"
        ],
        "explain": "\"Karen-saamba\" = the one who teaches reading: a teacher.",
        "explainFr": "« Karen-saamba » = celui qui enseigne la lecture : un enseignant."
      },
      {
        "id": "mo-k3a1-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Yẽes walgã.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Yẽes walgã. »",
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
        "explain": "\"Yẽes\" = wipe off, erase. Fetch the duster from the table.",
        "explainFr": "« Yẽes » = efface. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Yẽes walgã."
        }
      },
      {
        "id": "mo-k3a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Pupil, student\" in Mooré?",
        "questionFr": "Comment dit-on « Élève » en mooré ?",
        "correctAnswer": "Karen-biiga",
        "options": [
          "Walga",
          "Karen-biiga",
          "Sebre",
          "Korgo"
        ],
        "explain": "\"Karen\" = reading, \"biiga\" = child: a school child.",
        "explainFr": "« Karen » = lecture, « biiga » = enfant : un écolier."
      },
      {
        "id": "mo-k3a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Mooré?",
        "questionFr": "Comment dit-on « Livre » en mooré ?",
        "correctAnswer": "Sebre",
        "options": [
          "Karen-biiga",
          "Walga",
          "Sebre",
          "Korgo"
        ],
        "explain": "\"Sebre\" = Book.",
        "explainFr": "« Sebre » = Livre."
      },
      {
        "id": "mo-k3a1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Gʋls f yʋʋr walgã zugu.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Gʋls f yʋʋr walgã zugu. »",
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
        "explain": "\"Gʋls\" = write, \"f yʋʋr\" = your name, \"walgã zugu\" = on the board.",
        "explainFr": "« Gʋls » = écris, « f yʋʋr » = ton nom, « walgã zugu » = sur le tableau.",
        "act": {
          "scene": "school",
          "line": "Gʋls f yʋʋr walgã zugu.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "mo-k3a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Mooré?",
        "questionFr": "Comment dit-on « Sac » en mooré ?",
        "correctAnswer": "Korgo",
        "options": [
          "Lakrɛ",
          "Korgo",
          "Walga",
          "Lekolle"
        ],
        "explain": "\"Korgo\" = Bag.",
        "explainFr": "« Korgo » = Sac."
      },
      {
        "id": "mo-k3a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Writing board, slate\" in Mooré?",
        "questionFr": "Comment dit-on « Ardoise, tableau » en mooré ?",
        "correctAnswer": "Walga",
        "options": [
          "Walga",
          "Lekolle",
          "Karen-biiga",
          "Sebre"
        ],
        "explain": "\"Walga\" = Writing board, slate.",
        "explainFr": "« Walga » = Ardoise, tableau."
      },
      {
        "id": "mo-k3a1-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Lak f sebrã.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Lak f sebrã. »",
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
        "explain": "\"Lak f sebrã\" = open your book: the dictionary's own example.",
        "explainFr": "« Lak f sebrã » = ouvre ton livre : l'exemple du dictionnaire.",
        "act": {
          "scene": "school",
          "line": "Lak f sebrã."
        }
      }
    ]
  },
  {
    "id": "mo-k3a-2",
    "stageId": "moore-stage-3",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Rasmata's food stall",
    "titleFr": "L'étal de Rasmata",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3a2-q1",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Kõ-m kamaana.\"",
        "questionFr": "Fais ce que demande Rasmata : « Kõ-m kamaana. »",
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
        "explain": "\"Kõ-m kamaana\" = give me maize.",
        "explainFr": "« Kõ-m kamaana » = donne-moi du maïs.",
        "act": {
          "scene": "food",
          "line": "Kõ-m kamaana.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Kamaana\" mean?",
        "questionFr": "Que veut dire « Kamaana » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Money",
          "How much is it?",
          "Corn, maize",
          "Plantain"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Argent",
          "Combien ça coûte ?",
          "Maïs",
          "Banane plantain"
        ],
        "explain": "\"Kamaana\" = maize; \"kamaande\" = one cob, roasted on coals by the road.",
        "explainFr": "« Kamaana » = maïs ; « kamaande » = un épi, grillé sur la braise au bord de la route."
      },
      {
        "id": "mo-k3a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Kipare\" mean?",
        "questionFr": "Que veut dire « Kipare » ?",
        "correctAnswer": "Hot pepper",
        "options": [
          "Money",
          "Corn, maize",
          "Hot pepper",
          "Plantain"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Argent",
          "Maïs",
          "Piment",
          "Banane plantain"
        ],
        "explain": "\"Kipare\" = Hot pepper.",
        "explainFr": "« Kipare » = Piment."
      },
      {
        "id": "mo-k3a2-q4",
        "type": "multiple-choice",
        "question": "Do what Noaga asks: \"Kõ-m kipare.\"",
        "questionFr": "Fais ce que demande Noaga : « Kõ-m kipare. »",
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
        "explain": "\"Kipare\" = hot pepper.",
        "explainFr": "« Kipare » = piment.",
        "act": {
          "scene": "food",
          "line": "Kõ-m kipare.",
          "npc": "ugo"
        }
      },
      {
        "id": "mo-k3a2-q5",
        "type": "multiple-choice",
        "question": "What does \"Bordɩ\" mean?",
        "questionFr": "Que veut dire « Bordɩ » ?",
        "correctAnswer": "Plantain",
        "options": [
          "Plantain",
          "How much is it?",
          "Food",
          "Corn, maize"
        ],
        "correctAnswerFr": "Banane plantain",
        "optionsFr": [
          "Banane plantain",
          "Combien ça coûte ?",
          "Nourriture",
          "Maïs"
        ],
        "explain": "\"Bordɩ\" = Plantain.",
        "explainFr": "« Bordɩ » = Banane plantain."
      },
      {
        "id": "mo-k3a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ligdi\" mean?",
        "questionFr": "Que veut dire « Ligdi » ?",
        "correctAnswer": "Money",
        "options": [
          "Food",
          "How much is it?",
          "Money",
          "Hot pepper"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Nourriture",
          "Combien ça coûte ?",
          "Argent",
          "Piment"
        ],
        "explain": "\"Ligdi\" = Money.",
        "explainFr": "« Ligdi » = Argent."
      },
      {
        "id": "mo-k3a2-q7",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga asks: \"Mam data bordɩ.\"",
        "questionFr": "Fais ce que demande Yaaba Kulga : « Mam data bordɩ. »",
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
        "explain": "\"Mam data\" = I want, \"bordɩ\" = plantain.",
        "explainFr": "« Mam data » = je veux, « bordɩ » = banane plantain.",
        "act": {
          "scene": "food",
          "line": "Mam data bordɩ.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k3a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Rɩɩbo\" mean?",
        "questionFr": "Que veut dire « Rɩɩbo » ?",
        "correctAnswer": "Food",
        "options": [
          "Money",
          "Food",
          "Corn, maize",
          "How much is it?"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Argent",
          "Nourriture",
          "Maïs",
          "Combien ça coûte ?"
        ],
        "explain": "\"Rɩɩbo\" = Food.",
        "explainFr": "« Rɩɩbo » = Nourriture."
      },
      {
        "id": "mo-k3a2-q9",
        "type": "multiple-choice",
        "question": "What does \"Yaa wãna?\" mean?",
        "questionFr": "Que veut dire « Yaa wãna? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Plantain",
          "Corn, maize",
          "How much is it?",
          "Hot pepper"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Banane plantain",
          "Maïs",
          "Combien ça coûte ?",
          "Piment"
        ],
        "explain": "\"Yaa\" = it is, \"wãna\" = how much.",
        "explainFr": "« Yaa » = c'est, « wãna » = combien."
      },
      {
        "id": "mo-k3a2-q10",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Rɩk ligdã.\"",
        "questionFr": "Fais ce que demande Rasmata : « Rɩk ligdã. »",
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
        "explain": "\"Rɩk ligdã\" = take the money.",
        "explainFr": "« Rɩk ligdã » = prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Rɩk ligdã.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "mo-k3a2-q11",
        "type": "multiple-choice",
        "question": "What does \"Koose\" mean?",
        "questionFr": "Que veut dire « Koose » ?",
        "correctAnswer": "Sell",
        "options": [
          "Sell",
          "Plantain",
          "Food",
          "Hot pepper"
        ],
        "correctAnswerFr": "Vendre",
        "optionsFr": [
          "Vendre",
          "Banane plantain",
          "Nourriture",
          "Piment"
        ],
        "explain": "\"Koose\" = Sell.",
        "explainFr": "« Koose » = Vendre."
      },
      {
        "id": "mo-k3a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Mooré?",
        "questionFr": "Comment dit-on « Nourriture » en mooré ?",
        "correctAnswer": "Rɩɩbo",
        "options": [
          "Kipare",
          "Ligdi",
          "Rɩɩbo",
          "Bordɩ"
        ],
        "explain": "\"Rɩɩbo\" = Food.",
        "explainFr": "« Rɩɩbo » = Nourriture."
      },
      {
        "id": "mo-k3a2-q13",
        "type": "multiple-choice",
        "question": "Do what Yaaba Kulga asks: \"Kõ-m ku, m biiga.\"",
        "questionFr": "Fais ce que demande Yaaba Kulga : « Kõ-m ku, m biiga. »",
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
        "explain": "\"Ku\" = yam. \"M biiga\" = my child.",
        "explainFr": "« Ku » = igname. « M biiga » = mon enfant.",
        "act": {
          "scene": "food",
          "line": "Kõ-m ku, m biiga.",
          "npc": "elder"
        }
      },
      {
        "id": "mo-k3a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Hot pepper\" in Mooré?",
        "questionFr": "Comment dit-on « Piment » en mooré ?",
        "correctAnswer": "Kipare",
        "options": [
          "Rɩɩbo",
          "Yaa wãna?",
          "Kipare",
          "Koose"
        ],
        "explain": "\"Kipare\" = Hot pepper.",
        "explainFr": "« Kipare » = Piment."
      },
      {
        "id": "mo-k3a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Plantain\" in Mooré?",
        "questionFr": "Comment dit-on « Banane plantain » en mooré ?",
        "correctAnswer": "Bordɩ",
        "options": [
          "Kipare",
          "Bordɩ",
          "Yaa wãna?",
          "Kamaana"
        ],
        "explain": "\"Bordɩ\" = Plantain.",
        "explainFr": "« Bordɩ » = Banane plantain."
      },
      {
        "id": "mo-k3a2-q16",
        "type": "multiple-choice",
        "question": "A customer asks \"Yaa wãna?\" What does she want to know?",
        "questionFr": "Une cliente demande « Yaa wãna ? » Que veut-elle savoir ?",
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
        "explain": "\"Yaa wãna?\" = how much is it? Mossi count money in 5-franc pieces: \"pisi\" = twenty = 100 francs CFA.",
        "explainFr": "« Yaa wãna ? » = combien ? Les Mossi comptent l'argent en pièces de 5 francs : « pisi » = vingt = 100 francs CFA.",
        "talk": {
          "who": "ada",
          "line": "Yaa wãna?",
          "reply": "Pisi!"
        }
      },
      {
        "id": "mo-k3a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Mooré?",
        "questionFr": "Comment dit-on « Argent » en mooré ?",
        "correctAnswer": "Ligdi",
        "options": [
          "Bordɩ",
          "Rɩɩbo",
          "Ligdi",
          "Kipare"
        ],
        "explain": "\"Ligdi\" = Money.",
        "explainFr": "« Ligdi » = Argent."
      },
      {
        "id": "mo-k3a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Mooré?",
        "questionFr": "Comment dit-on « Maïs » en mooré ?",
        "correctAnswer": "Kamaana",
        "options": [
          "Koose",
          "Yaa wãna?",
          "Kamaana",
          "Bordɩ"
        ],
        "explain": "\"Kamaana\" = maize; \"kamaande\" = one cob, roasted on coals by the road.",
        "explainFr": "« Kamaana » = maïs ; « kamaande » = un épi, grillé sur la braise au bord de la route."
      },
      {
        "id": "mo-k3a2-q19",
        "type": "multiple-choice",
        "question": "Do what Noaga asks: \"Barka! Rɩk ligdã.\"",
        "questionFr": "Fais ce que demande Noaga : « Barka! Rɩk ligdã. »",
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
          "line": "Barka! Rɩk ligdã.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "mo-k3a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Mooré?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en mooré ?",
        "correctAnswer": "Yaa wãna?",
        "options": [
          "Kamaana",
          "Kipare",
          "Yaa wãna?",
          "Koose"
        ],
        "explain": "\"Yaa\" = it is, \"wãna\" = how much.",
        "explainFr": "« Yaa » = c'est, « wãna » = combien."
      }
    ]
  },
  {
    "id": "mo-k3a-3",
    "stageId": "moore-stage-3",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Sɛgl roogo: in the kitchen",
    "titleFr": "Sɛgl roogo : dans la cuisine",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3a3-q1",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Wa ne raado.\"",
        "questionFr": "Fais ce que demande Rasmata : « Wa ne raado. »",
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
        "explain": "\"Wa ne raado\" = bring firewood, for the fire.",
        "explainFr": "« Wa ne raado » = apporte du bois, pour le feu.",
        "act": {
          "scene": "kitchen",
          "line": "Wa ne raado.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Raado\" mean?",
        "questionFr": "Que veut dire « Raado » ?",
        "correctAnswer": "Firewood",
        "options": [
          "Firewood",
          "Kitchen",
          "Salt",
          "The food is cooked"
        ],
        "correctAnswerFr": "Bois de chauffe",
        "optionsFr": [
          "Bois de chauffe",
          "Cuisine",
          "Sel",
          "Le repas est cuit"
        ],
        "explain": "\"Raado\" = Firewood.",
        "explainFr": "« Raado » = Bois de chauffe."
      },
      {
        "id": "mo-k3a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Yamsem\" mean?",
        "questionFr": "Que veut dire « Yamsem » ?",
        "correctAnswer": "Salt",
        "options": [
          "Fire",
          "The food is cooked",
          "Salt",
          "Come and eat"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Feu",
          "Le repas est cuit",
          "Sel",
          "Viens manger"
        ],
        "explain": "\"Yamsem\" = Salt.",
        "explainFr": "« Yamsem » = Sel."
      },
      {
        "id": "mo-k3a3-q4",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Wa ne yamsem.\"",
        "questionFr": "Fais ce que demande Rasmata : « Wa ne yamsem. »",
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
        "explain": "\"Yamsem\" = salt.",
        "explainFr": "« Yamsem » = sel.",
        "act": {
          "scene": "kitchen",
          "line": "Wa ne yamsem.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Laaga\" mean?",
        "questionFr": "Que veut dire « Laaga » ?",
        "correctAnswer": "Plate, dish",
        "options": [
          "Fire",
          "Plate, dish",
          "Come and eat",
          "Salt"
        ],
        "correctAnswerFr": "Assiette, plat",
        "optionsFr": [
          "Feu",
          "Assiette, plat",
          "Viens manger",
          "Sel"
        ],
        "explain": "\"Laaga\" = a plate; plural \"laase\".",
        "explainFr": "« Laaga » = une assiette ; pluriel « laase »."
      },
      {
        "id": "mo-k3a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Sɛgl roogo\" mean?",
        "questionFr": "Que veut dire « Sɛgl roogo » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Kitchen",
          "The food is cooked",
          "Fire",
          "Come and eat"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Cuisine",
          "Le repas est cuit",
          "Feu",
          "Viens manger"
        ],
        "explain": "\"Sɛgle\" = cook, \"roogo\" = room, house.",
        "explainFr": "« Sɛgle » = cuisiner, « roogo » = pièce, case."
      },
      {
        "id": "mo-k3a3-q7",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Wa ne kipare.\"",
        "questionFr": "Fais ce que demande Rasmata : « Wa ne kipare. »",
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
        "explain": "\"Kipare\" = pepper: for the sauce (zẽedo).",
        "explainFr": "« Kipare » = piment : pour la sauce (zẽedo).",
        "act": {
          "scene": "kitchen",
          "line": "Wa ne kipare.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Bugum\" mean?",
        "questionFr": "Que veut dire « Bugum » ?",
        "correctAnswer": "Fire",
        "options": [
          "The food is cooked",
          "Fire",
          "Firewood",
          "Kitchen"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Le repas est cuit",
          "Feu",
          "Bois de chauffe",
          "Cuisine"
        ],
        "explain": "\"Bugum\" = Fire.",
        "explainFr": "« Bugum » = Feu."
      },
      {
        "id": "mo-k3a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Rɩɩbã bɩɩme\" mean?",
        "questionFr": "Que veut dire « Rɩɩbã bɩɩme » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Fire",
          "Kitchen",
          "Come and eat",
          "The food is cooked"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Feu",
          "Cuisine",
          "Viens manger",
          "Le repas est cuit"
        ],
        "explain": "\"Bɩ\" = be cooked, be ripe.",
        "explainFr": "« Bɩ » = être cuit, être mûr."
      },
      {
        "id": "mo-k3a3-q10",
        "type": "multiple-choice",
        "question": "Do what Noaga asks: \"Wa ne koom.\"",
        "questionFr": "Fais ce que demande Noaga : « Wa ne koom. »",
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
        "explain": "\"Koom\" = water.",
        "explainFr": "« Koom » = eau.",
        "act": {
          "scene": "kitchen",
          "line": "Wa ne koom.",
          "npc": "ugo"
        }
      },
      {
        "id": "mo-k3a3-q11",
        "type": "multiple-choice",
        "question": "What does \"Wa n rɩ\" mean?",
        "questionFr": "Que veut dire « Wa n rɩ » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "Come and eat",
          "Kitchen",
          "Plate, dish",
          "Fire"
        ],
        "correctAnswerFr": "Viens manger",
        "optionsFr": [
          "Viens manger",
          "Cuisine",
          "Assiette, plat",
          "Feu"
        ],
        "explain": "\"Wa\" = come, \"rɩ\" = eat.",
        "explainFr": "« Wa » = viens, « rɩ » = manger."
      },
      {
        "id": "mo-k3a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Mooré?",
        "questionFr": "Comment dit-on « Feu » en mooré ?",
        "correctAnswer": "Bugum",
        "options": [
          "Laaga",
          "Yamsem",
          "Bugum",
          "Wa n rɩ"
        ],
        "explain": "\"Bugum\" = Fire.",
        "explainFr": "« Bugum » = Feu."
      },
      {
        "id": "mo-k3a3-q13",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Wa ne laasã.\"",
        "questionFr": "Fais ce que demande Rasmata : « Wa ne laasã. »",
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
        "explain": "\"Laasã\" = the plates.",
        "explainFr": "« Laasã » = les assiettes.",
        "act": {
          "scene": "kitchen",
          "line": "Wa ne laasã.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Mooré?",
        "questionFr": "Comment dit-on « Sel » en mooré ?",
        "correctAnswer": "Yamsem",
        "options": [
          "Wa n rɩ",
          "Yamsem",
          "Sɛgl roogo",
          "Bugum"
        ],
        "explain": "\"Yamsem\" = Salt.",
        "explainFr": "« Yamsem » = Sel."
      },
      {
        "id": "mo-k3a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Mooré?",
        "questionFr": "Comment dit-on « Cuisine » en mooré ?",
        "correctAnswer": "Sɛgl roogo",
        "options": [
          "Laaga",
          "Wa n rɩ",
          "Sɛgl roogo",
          "Bugum"
        ],
        "explain": "\"Sɛgle\" = cook, \"roogo\" = room, house.",
        "explainFr": "« Sɛgle » = cuisiner, « roogo » = pièce, case."
      },
      {
        "id": "mo-k3a3-q16",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Rɩɩbã bɩɩme. Wa ne.\"",
        "questionFr": "Fais ce que demande Rasmata : « Rɩɩbã bɩɩme. Wa ne. »",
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
        "explain": "\"Rɩɩbã bɩɩme\" = the food is cooked; \"wa ne\" = bring it.",
        "explainFr": "« Rɩɩbã bɩɩme » = le repas est cuit ; « wa ne » = apporte-le.",
        "act": {
          "scene": "kitchen",
          "line": "Rɩɩbã bɩɩme. Wa ne.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Mooré?",
        "questionFr": "Comment dit-on « Bois de chauffe » en mooré ?",
        "correctAnswer": "Raado",
        "options": [
          "Bugum",
          "Rɩɩbã bɩɩme",
          "Sɛgl roogo",
          "Raado"
        ],
        "explain": "\"Raado\" = Firewood.",
        "explainFr": "« Raado » = Bois de chauffe."
      },
      {
        "id": "mo-k3a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Plate, dish\" in Mooré?",
        "questionFr": "Comment dit-on « Assiette, plat » en mooré ?",
        "correctAnswer": "Laaga",
        "options": [
          "Bugum",
          "Laaga",
          "Raado",
          "Sɛgl roogo"
        ],
        "explain": "\"Laaga\" = a plate; plural \"laase\".",
        "explainFr": "« Laaga » = une assiette ; pluriel « laase »."
      },
      {
        "id": "mo-k3a3-q19",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Wa n rɩ! Rɩk n zĩnd.\"",
        "questionFr": "Fais ce que demande Rasmata : « Wa n rɩ! Rɩk n zĩnd. »",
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
        "explain": "\"Wa n rɩ\" = come and eat; \"rɩk n zĩnd\" = take it and sit.",
        "explainFr": "« Wa n rɩ » = viens manger ; « rɩk n zĩnd » = prends-le et assieds-toi.",
        "act": {
          "scene": "kitchen",
          "line": "Wa n rɩ! Rɩk n zĩnd.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"The food is cooked\" in Mooré?",
        "questionFr": "Comment dit-on « Le repas est cuit » en mooré ?",
        "correctAnswer": "Rɩɩbã bɩɩme",
        "options": [
          "Rɩɩbã bɩɩme",
          "Wa n rɩ",
          "Raado",
          "Laaga"
        ],
        "explain": "\"Bɩ\" = be cooked, be ripe.",
        "explainFr": "« Bɩ » = être cuit, être mûr."
      }
    ]
  },
  {
    "id": "mo-k3a-4",
    "stageId": "moore-stage-3",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Sõde: counting to ten",
    "titleFr": "Sõde : compter jusqu'à dix",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3a4-q1",
        "type": "multiple-choice",
        "question": "What does \"Yoobe\" mean?",
        "questionFr": "Que veut dire « Yoobe » ?",
        "correctAnswer": "Six",
        "options": [
          "Count",
          "Six",
          "Eight",
          "Seven"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Compter",
          "Six",
          "Huit",
          "Sept"
        ],
        "explain": "\"Yoobe\" = Six.",
        "explainFr": "« Yoobe » = Six."
      },
      {
        "id": "mo-k3a4-q2",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Kõ-m bordɩ a yiibu.\" Give the right number.",
        "questionFr": "Rasmata demande : « Kõ-m bordɩ a yiibu. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Bordɩ a yiibu = two plantains. The number comes AFTER the thing.",
        "explainFr": "Bordɩ a yiibu = deux bananes plantains. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "food",
          "line": "Kõ-m bordɩ a yiibu.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Yopoe\" mean?",
        "questionFr": "Que veut dire « Yopoe » ?",
        "correctAnswer": "Seven",
        "options": [
          "Six",
          "Nine",
          "Seven",
          "Ten"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Six",
          "Neuf",
          "Sept",
          "Dix"
        ],
        "explain": "\"Yopoe\" = Seven.",
        "explainFr": "« Yopoe » = Sept."
      },
      {
        "id": "mo-k3a4-q4",
        "type": "multiple-choice",
        "question": "What does \"Nii\" mean?",
        "questionFr": "Que veut dire « Nii » ?",
        "correctAnswer": "Eight",
        "options": [
          "Nine",
          "Eight",
          "Seven",
          "Six"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Neuf",
          "Huit",
          "Sept",
          "Six"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3a4-q5",
        "type": "multiple-choice",
        "question": "Yaaba Kulga asks: \"Bordɩ a tãabo.\" Give the right number.",
        "questionFr": "Yaaba Kulga demande : « Bordɩ a tãabo. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three plantains.",
        "explainFr": "Trois bananes plantains.",
        "act": {
          "scene": "food",
          "line": "Bordɩ a tãabo.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Wɛ\" mean?",
        "questionFr": "Que veut dire « Wɛ » ?",
        "correctAnswer": "Nine",
        "options": [
          "Nine",
          "Count",
          "Six",
          "Eight"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Neuf",
          "Compter",
          "Six",
          "Huit"
        ],
        "explain": "\"Wɛ\" = Nine.",
        "explainFr": "« Wɛ » = Neuf."
      },
      {
        "id": "mo-k3a4-q7",
        "type": "multiple-choice",
        "question": "What does \"Piiga\" mean?",
        "questionFr": "Que veut dire « Piiga » ?",
        "correctAnswer": "Ten",
        "options": [
          "Nine",
          "Eight",
          "Six",
          "Ten"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Neuf",
          "Huit",
          "Six",
          "Dix"
        ],
        "explain": "\"Piiga\" = Ten.",
        "explainFr": "« Piiga » = Dix."
      },
      {
        "id": "mo-k3a4-q8",
        "type": "multiple-choice",
        "question": "Noaga asks: \"Mam data bordɩ a naase.\" Give the right number.",
        "questionFr": "Noaga demande : « Mam data bordɩ a naase. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Naase\" = four.",
        "explainFr": "« Naase » = quatre.",
        "act": {
          "scene": "food",
          "line": "Mam data bordɩ a naase.",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Sõde\" mean?",
        "questionFr": "Que veut dire « Sõde » ?",
        "correctAnswer": "Count",
        "options": [
          "Eight",
          "Count",
          "Six",
          "Nine"
        ],
        "correctAnswerFr": "Compter",
        "optionsFr": [
          "Huit",
          "Compter",
          "Six",
          "Neuf"
        ],
        "explain": "\"Sõde\" = Count.",
        "explainFr": "« Sõde » = Compter."
      },
      {
        "id": "mo-k3a4-q10",
        "type": "type-answer",
        "question": "Type \"Six\" in Mooré",
        "questionFr": "Écris « Six » en mooré",
        "correctAnswer": "Yoobe",
        "explain": "\"Yoobe\" = Six.",
        "explainFr": "« Yoobe » = Six."
      },
      {
        "id": "mo-k3a4-q11",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Wa ne laas a nu.\" Give the right number.",
        "questionFr": "Rasmata demande : « Wa ne laas a nu. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Five plates for the family dinner: laas a nu.",
        "explainFr": "Cinq assiettes pour le dîner : laas a nu.",
        "act": {
          "scene": "kitchen",
          "line": "Wa ne laas a nu.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "mo-k3a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Mooré?",
        "questionFr": "Comment dit-on « Six » en mooré ?",
        "correctAnswer": "Yoobe",
        "options": [
          "Yoobe",
          "Yopoe",
          "Piiga",
          "Wɛ"
        ],
        "explain": "\"Yoobe\" = Six.",
        "explainFr": "« Yoobe » = Six."
      },
      {
        "id": "mo-k3a4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Mooré?",
        "questionFr": "Comment dit-on « Neuf » en mooré ?",
        "correctAnswer": "Wɛ",
        "options": [
          "Yopoe",
          "Sõde",
          "Wɛ",
          "Piiga"
        ],
        "explain": "\"Wɛ\" = Nine.",
        "explainFr": "« Wɛ » = Neuf."
      },
      {
        "id": "mo-k3a4-q14",
        "type": "multiple-choice",
        "question": "Yaaba Kulga asks: \"Kõ-m bordɩ a yoobe.\" Give the right number.",
        "questionFr": "Yaaba Kulga demande : « Kõ-m bordɩ a yoobe. » Donne le bon nombre.",
        "correctAnswer": "6",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "explain": "\"Yoobe\" = six.",
        "explainFr": "« Yoobe » = six.",
        "act": {
          "scene": "food",
          "line": "Kõ-m bordɩ a yoobe.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Count\" in Mooré?",
        "questionFr": "Comment dit-on « Compter » en mooré ?",
        "correctAnswer": "Sõde",
        "options": [
          "Yoobe",
          "Yopoe",
          "Sõde",
          "Wɛ"
        ],
        "explain": "\"Sõde\" = Count.",
        "explainFr": "« Sõde » = Compter."
      },
      {
        "id": "mo-k3a4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Mooré?",
        "questionFr": "Comment dit-on « Dix » en mooré ?",
        "correctAnswer": "Piiga",
        "options": [
          "Nii",
          "Yopoe",
          "Wɛ",
          "Piiga"
        ],
        "explain": "\"Piiga\" = Ten.",
        "explainFr": "« Piiga » = Dix."
      },
      {
        "id": "mo-k3a4-q17",
        "type": "multiple-choice",
        "question": "Noaga asks: \"Bordɩ a yopoe, m biiga!\" Give the right number.",
        "questionFr": "Noaga demande : « Bordɩ a yopoe, m biiga! » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "\"Yopoe\" = seven.",
        "explainFr": "« Yopoe » = sept.",
        "act": {
          "scene": "food",
          "line": "Bordɩ a yopoe, m biiga!",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Mooré?",
        "questionFr": "Comment dit-on « Sept » en mooré ?",
        "correctAnswer": "Yopoe",
        "options": [
          "Piiga",
          "Yopoe",
          "Nii",
          "Yoobe"
        ],
        "explain": "\"Yopoe\" = Seven.",
        "explainFr": "« Yopoe » = Sept."
      },
      {
        "id": "mo-k3a4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Mooré?",
        "questionFr": "Comment dit-on « Huit » en mooré ?",
        "correctAnswer": "Nii",
        "options": [
          "Yopoe",
          "Wɛ",
          "Sõde",
          "Nii"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3a4-q20",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Kõ-m bordɩ a piiga.\" Give the right number.",
        "questionFr": "Rasmata demande : « Kõ-m bordɩ a piiga. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Piiga\" = ten. You can count to ten!",
        "explainFr": "« Piiga » = dix. Tu sais compter jusqu'à dix !",
        "act": {
          "scene": "food",
          "line": "Kõ-m bordɩ a piiga.",
          "npc": "woman",
          "count": "plantain"
        }
      }
    ]
  },
  {
    "id": "mo-k3a-5",
    "stageId": "moore-stage-3",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the school chest",
    "titleFr": "Révision : le coffre de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3a5-q1",
        "type": "multiple-choice",
        "question": "What does \"Yaa wãna?\" mean?",
        "questionFr": "Que veut dire « Yaa wãna? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Plantain",
          "Corn, maize",
          "How much is it?",
          "Hot pepper"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Banane plantain",
          "Maïs",
          "Combien ça coûte ?",
          "Piment"
        ],
        "explain": "\"Yaa\" = it is, \"wãna\" = how much.",
        "explainFr": "« Yaa » = c'est, « wãna » = combien."
      },
      {
        "id": "mo-k3a5-q2",
        "type": "multiple-choice",
        "question": "What does \"Kipare\" mean?",
        "questionFr": "Que veut dire « Kipare » ?",
        "correctAnswer": "Hot pepper",
        "options": [
          "Money",
          "Corn, maize",
          "Hot pepper",
          "Plantain"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Argent",
          "Maïs",
          "Piment",
          "Banane plantain"
        ],
        "explain": "\"Kipare\" = Hot pepper.",
        "explainFr": "« Kipare » = Piment."
      },
      {
        "id": "mo-k3a5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"The food is cooked\" in Mooré?",
        "questionFr": "Comment dit-on « Le repas est cuit » en mooré ?",
        "correctAnswer": "Rɩɩbã bɩɩme",
        "options": [
          "Rɩɩbã bɩɩme",
          "Wa n rɩ",
          "Raado",
          "Laaga"
        ],
        "explain": "\"Bɩ\" = be cooked, be ripe.",
        "explainFr": "« Bɩ » = être cuit, être mûr."
      },
      {
        "id": "mo-k3a5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Mooré?",
        "questionFr": "Comment dit-on « Dix » en mooré ?",
        "correctAnswer": "Piiga",
        "options": [
          "Nii",
          "Yopoe",
          "Wɛ",
          "Piiga"
        ],
        "explain": "\"Piiga\" = Ten.",
        "explainFr": "« Piiga » = Dix."
      },
      {
        "id": "mo-k3a5-q5",
        "type": "multiple-choice",
        "question": "Do what Noaga asks: \"Kõ-m kipare.\"",
        "questionFr": "Fais ce que demande Noaga : « Kõ-m kipare. »",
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
        "explain": "\"Kipare\" = hot pepper.",
        "explainFr": "« Kipare » = piment.",
        "act": {
          "scene": "food",
          "line": "Kõ-m kipare.",
          "npc": "ugo"
        }
      },
      {
        "id": "mo-k3a5-q6",
        "type": "multiple-choice",
        "question": "What does \"Raado\" mean?",
        "questionFr": "Que veut dire « Raado » ?",
        "correctAnswer": "Firewood",
        "options": [
          "Firewood",
          "Kitchen",
          "Salt",
          "The food is cooked"
        ],
        "correctAnswerFr": "Bois de chauffe",
        "optionsFr": [
          "Bois de chauffe",
          "Cuisine",
          "Sel",
          "Le repas est cuit"
        ],
        "explain": "\"Raado\" = Firewood.",
        "explainFr": "« Raado » = Bois de chauffe."
      },
      {
        "id": "mo-k3a5-q7",
        "type": "multiple-choice",
        "question": "What does \"Lakrɛ\" mean?",
        "questionFr": "Que veut dire « Lakrɛ » ?",
        "correctAnswer": "Chalk",
        "options": [
          "School",
          "Chalk",
          "Bag",
          "Teacher"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "École",
          "Craie",
          "Sac",
          "Enseignant(e)"
        ],
        "explain": "\"Lakrɛ\" = Chalk.",
        "explainFr": "« Lakrɛ » = Craie."
      },
      {
        "id": "mo-k3a5-q8",
        "type": "multiple-choice",
        "question": "What does \"Rɩɩbã bɩɩme\" mean?",
        "questionFr": "Que veut dire « Rɩɩbã bɩɩme » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Fire",
          "Kitchen",
          "Come and eat",
          "The food is cooked"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Feu",
          "Cuisine",
          "Viens manger",
          "Le repas est cuit"
        ],
        "explain": "\"Bɩ\" = be cooked, be ripe.",
        "explainFr": "« Bɩ » = être cuit, être mûr."
      },
      {
        "id": "mo-k3a5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Mooré?",
        "questionFr": "Comment dit-on « Huit » en mooré ?",
        "correctAnswer": "Nii",
        "options": [
          "Yopoe",
          "Wɛ",
          "Sõde",
          "Nii"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3a5-q10",
        "type": "multiple-choice",
        "question": "What does \"Sõde\" mean?",
        "questionFr": "Que veut dire « Sõde » ?",
        "correctAnswer": "Count",
        "options": [
          "Eight",
          "Count",
          "Six",
          "Nine"
        ],
        "correctAnswerFr": "Compter",
        "optionsFr": [
          "Huit",
          "Compter",
          "Six",
          "Neuf"
        ],
        "explain": "\"Sõde\" = Count.",
        "explainFr": "« Sõde » = Compter."
      },
      {
        "id": "mo-k3a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Mooré?",
        "questionFr": "Comment dit-on « Feu » en mooré ?",
        "correctAnswer": "Bugum",
        "options": [
          "Laaga",
          "Yamsem",
          "Bugum",
          "Wa n rɩ"
        ],
        "explain": "\"Bugum\" = Fire.",
        "explainFr": "« Bugum » = Feu."
      },
      {
        "id": "mo-k3a5-q12",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Kõ-m bordɩ a yiibu.\" Give the right number.",
        "questionFr": "Rasmata demande : « Kõ-m bordɩ a yiibu. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Bordɩ a yiibu = two plantains. The number comes AFTER the thing.",
        "explainFr": "Bordɩ a yiibu = deux bananes plantains. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "food",
          "line": "Kõ-m bordɩ a yiibu.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3a5-q13",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Wa ne kipare.\"",
        "questionFr": "Fais ce que demande Rasmata : « Wa ne kipare. »",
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
        "explain": "\"Kipare\" = pepper: for the sauce (zẽedo).",
        "explainFr": "« Kipare » = piment : pour la sauce (zẽedo).",
        "act": {
          "scene": "kitchen",
          "line": "Wa ne kipare.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3a5-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Wilg walgã.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Wilg walgã. »",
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
        "explain": "\"Wilg\" = show, point out; \"walgã\" = the board.",
        "explainFr": "« Wilg » = montre ; « walgã » = le tableau.",
        "act": {
          "scene": "school",
          "line": "Wilg walgã."
        }
      },
      {
        "id": "mo-k3a5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Mooré?",
        "questionFr": "Comment dit-on « Enseignant(e) » en mooré ?",
        "correctAnswer": "Karen-saamba",
        "options": [
          "Sebre",
          "Karen-saamba",
          "Walga",
          "Karen-biiga"
        ],
        "explain": "\"Karen-saamba\" = the one who teaches reading: a teacher.",
        "explainFr": "« Karen-saamba » = celui qui enseigne la lecture : un enseignant."
      },
      {
        "id": "mo-k3a5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Count\" in Mooré?",
        "questionFr": "Comment dit-on « Compter » en mooré ?",
        "correctAnswer": "Sõde",
        "options": [
          "Yoobe",
          "Yopoe",
          "Sõde",
          "Wɛ"
        ],
        "explain": "\"Sõde\" = Count.",
        "explainFr": "« Sõde » = Compter."
      },
      {
        "id": "mo-k3a5-q17",
        "type": "multiple-choice",
        "question": "What does \"Karen-biiga\" mean?",
        "questionFr": "Que veut dire « Karen-biiga » ?",
        "correctAnswer": "Pupil, student",
        "options": [
          "Chalk",
          "Bag",
          "School",
          "Pupil, student"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Craie",
          "Sac",
          "École",
          "Élève"
        ],
        "explain": "\"Karen\" = reading, \"biiga\" = child: a school child.",
        "explainFr": "« Karen » = lecture, « biiga » = enfant : un écolier."
      },
      {
        "id": "mo-k3a5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Plantain\" in Mooré?",
        "questionFr": "Comment dit-on « Banane plantain » en mooré ?",
        "correctAnswer": "Bordɩ",
        "options": [
          "Kipare",
          "Bordɩ",
          "Yaa wãna?",
          "Kamaana"
        ],
        "explain": "\"Bordɩ\" = Plantain.",
        "explainFr": "« Bordɩ » = Banane plantain."
      },
      {
        "id": "mo-k3a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Pupil, student\" in Mooré?",
        "questionFr": "Comment dit-on « Élève » en mooré ?",
        "correctAnswer": "Karen-biiga",
        "options": [
          "Walga",
          "Karen-biiga",
          "Sebre",
          "Korgo"
        ],
        "explain": "\"Karen\" = reading, \"biiga\" = child: a school child.",
        "explainFr": "« Karen » = lecture, « biiga » = enfant : un écolier."
      },
      {
        "id": "mo-k3a5-q20",
        "type": "multiple-choice",
        "question": "What does \"Bordɩ\" mean?",
        "questionFr": "Que veut dire « Bordɩ » ?",
        "correctAnswer": "Plantain",
        "options": [
          "Plantain",
          "How much is it?",
          "Food",
          "Corn, maize"
        ],
        "correctAnswerFr": "Banane plantain",
        "optionsFr": [
          "Banane plantain",
          "Combien ça coûte ?",
          "Nourriture",
          "Maïs"
        ],
        "explain": "\"Bordɩ\" = Plantain.",
        "explainFr": "« Bordɩ » = Banane plantain."
      }
    ]
  },
  {
    "id": "mo-k3a-6",
    "stageId": "moore-stage-3",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "School, stall and home: a full day",
    "titleFr": "L'école, l'étal et la maison : une journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3a6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Yik-y! Ne y yibeoogo!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Yik-y! Ne y yibeoogo! »",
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
          "line": "Yik-y! Ne y yibeoogo!"
        }
      },
      {
        "id": "mo-k3a6-q2",
        "type": "multiple-choice",
        "question": "What does \"Kamaana\" mean?",
        "questionFr": "Que veut dire « Kamaana » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Money",
          "How much is it?",
          "Corn, maize",
          "Plantain"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Argent",
          "Combien ça coûte ?",
          "Maïs",
          "Banane plantain"
        ],
        "explain": "\"Kamaana\" = maize; \"kamaande\" = one cob, roasted on coals by the road.",
        "explainFr": "« Kamaana » = maïs ; « kamaande » = un épi, grillé sur la braise au bord de la route."
      },
      {
        "id": "mo-k3a6-q3",
        "type": "multiple-choice",
        "question": "What does \"Wa n rɩ\" mean?",
        "questionFr": "Que veut dire « Wa n rɩ » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "Come and eat",
          "Kitchen",
          "Plate, dish",
          "Fire"
        ],
        "correctAnswerFr": "Viens manger",
        "optionsFr": [
          "Viens manger",
          "Cuisine",
          "Assiette, plat",
          "Feu"
        ],
        "explain": "\"Wa\" = come, \"rɩ\" = eat.",
        "explainFr": "« Wa » = viens, « rɩ » = manger."
      },
      {
        "id": "mo-k3a6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Lak f sebrã.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Lak f sebrã. »",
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
          "line": "Lak f sebrã."
        }
      },
      {
        "id": "mo-k3a6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Mooré?",
        "questionFr": "Comment dit-on « Maïs » en mooré ?",
        "correctAnswer": "Kamaana",
        "options": [
          "Koose",
          "Yaa wãna?",
          "Kamaana",
          "Bordɩ"
        ],
        "explain": "\"Kamaana\" = maize; \"kamaande\" = one cob, roasted on coals by the road.",
        "explainFr": "« Kamaana » = maïs ; « kamaande » = un épi, grillé sur la braise au bord de la route."
      },
      {
        "id": "mo-k3a6-q6",
        "type": "multiple-choice",
        "question": "What does \"Laaga\" mean?",
        "questionFr": "Que veut dire « Laaga » ?",
        "correctAnswer": "Plate, dish",
        "options": [
          "Fire",
          "Plate, dish",
          "Come and eat",
          "Salt"
        ],
        "correctAnswerFr": "Assiette, plat",
        "optionsFr": [
          "Feu",
          "Assiette, plat",
          "Viens manger",
          "Sel"
        ],
        "explain": "\"Laaga\" = a plate; plural \"laase\".",
        "explainFr": "« Laaga » = une assiette ; pluriel « laase »."
      },
      {
        "id": "mo-k3a6-q7",
        "type": "multiple-choice",
        "question": "Do what Noaga asks: \"Kõ-m kamaana.\"",
        "questionFr": "Fais ce que demande Noaga : « Kõ-m kamaana. »",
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
        "explain": "After school, at Rasmata's stall.",
        "explainFr": "Après l'école, à l'étal de Rasmata.",
        "act": {
          "scene": "food",
          "line": "Kõ-m kamaana.",
          "npc": "ugo"
        }
      },
      {
        "id": "mo-k3a6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Mooré?",
        "questionFr": "Comment dit-on « Huit » en mooré ?",
        "correctAnswer": "Nii",
        "options": [
          "Yopoe",
          "Wɛ",
          "Sõde",
          "Nii"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3a6-q9",
        "type": "multiple-choice",
        "question": "What does \"Lakrɛ\" mean?",
        "questionFr": "Que veut dire « Lakrɛ » ?",
        "correctAnswer": "Chalk",
        "options": [
          "School",
          "Chalk",
          "Bag",
          "Teacher"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "École",
          "Craie",
          "Sac",
          "Enseignant(e)"
        ],
        "explain": "\"Lakrɛ\" = Chalk.",
        "explainFr": "« Lakrɛ » = Craie."
      },
      {
        "id": "mo-k3a6-q10",
        "type": "multiple-choice",
        "question": "Do what Noaga asks: \"Rɩk ligdã.\"",
        "questionFr": "Fais ce que demande Noaga : « Rɩk ligdã. »",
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
          "line": "Rɩk ligdã.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "mo-k3a6-q11",
        "type": "multiple-choice",
        "question": "What does \"Bordɩ\" mean?",
        "questionFr": "Que veut dire « Bordɩ » ?",
        "correctAnswer": "Plantain",
        "options": [
          "Plantain",
          "How much is it?",
          "Food",
          "Corn, maize"
        ],
        "correctAnswerFr": "Banane plantain",
        "optionsFr": [
          "Banane plantain",
          "Combien ça coûte ?",
          "Nourriture",
          "Maïs"
        ],
        "explain": "\"Bordɩ\" = Plantain.",
        "explainFr": "« Bordɩ » = Banane plantain."
      },
      {
        "id": "mo-k3a6-q12",
        "type": "multiple-choice",
        "question": "Yaaba Kulga asks: \"Kõ-m bordɩ a tãabo.\" Give the right number.",
        "questionFr": "Yaaba Kulga demande : « Kõ-m bordɩ a tãabo. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three plantains.",
        "explainFr": "Trois bananes plantains.",
        "act": {
          "scene": "food",
          "line": "Kõ-m bordɩ a tãabo.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3a6-q13",
        "type": "multiple-choice",
        "question": "What does \"Wɛ\" mean?",
        "questionFr": "Que veut dire « Wɛ » ?",
        "correctAnswer": "Nine",
        "options": [
          "Nine",
          "Count",
          "Six",
          "Eight"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Neuf",
          "Compter",
          "Six",
          "Huit"
        ],
        "explain": "\"Wɛ\" = Nine.",
        "explainFr": "« Wɛ » = Neuf."
      },
      {
        "id": "mo-k3a6-q14",
        "type": "multiple-choice",
        "question": "What does \"Korgo\" mean?",
        "questionFr": "Que veut dire « Korgo » ?",
        "correctAnswer": "Bag",
        "options": [
          "Bag",
          "School",
          "Teacher",
          "Writing board, slate"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Sac",
          "École",
          "Enseignant(e)",
          "Ardoise, tableau"
        ],
        "explain": "\"Korgo\" = Bag.",
        "explainFr": "« Korgo » = Sac."
      },
      {
        "id": "mo-k3a6-q15",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Wa ne raado.\"",
        "questionFr": "Fais ce que demande Rasmata : « Wa ne raado. »",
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
          "line": "Wa ne raado.",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Rɩɩbo\" mean?",
        "questionFr": "Que veut dire « Rɩɩbo » ?",
        "correctAnswer": "Food",
        "options": [
          "Money",
          "Food",
          "Corn, maize",
          "How much is it?"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Argent",
          "Nourriture",
          "Maïs",
          "Combien ça coûte ?"
        ],
        "explain": "\"Rɩɩbo\" = Food.",
        "explainFr": "« Rɩɩbo » = Nourriture."
      },
      {
        "id": "mo-k3a6-q17",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Tõnd yaa a naase. Wa ne laas a naase.\" Give the right number.",
        "questionFr": "Rasmata demande : « Tõnd yaa a naase. Wa ne laas a naase. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Tõnd yaa a naase\" = we are four.",
        "explainFr": "« Tõnd yaa a naase » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Tõnd yaa a naase. Wa ne laas a naase.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "mo-k3a6-q18",
        "type": "multiple-choice",
        "question": "What does \"Nii\" mean?",
        "questionFr": "Que veut dire « Nii » ?",
        "correctAnswer": "Eight",
        "options": [
          "Nine",
          "Eight",
          "Seven",
          "Six"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Neuf",
          "Huit",
          "Sept",
          "Six"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3a6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Mooré?",
        "questionFr": "Comment dit-on « Nourriture » en mooré ?",
        "correctAnswer": "Rɩɩbo",
        "options": [
          "Kipare",
          "Ligdi",
          "Rɩɩbo",
          "Bordɩ"
        ],
        "explain": "\"Rɩɩbo\" = Food.",
        "explainFr": "« Rɩɩbo » = Nourriture."
      },
      {
        "id": "mo-k3a6-q20",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Wa n rɩ! Rɩk n zĩnd.\"",
        "questionFr": "Fais ce que demande Rasmata : « Wa n rɩ! Rɩk n zĩnd. »",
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
          "line": "Wa n rɩ! Rɩk n zĩnd.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "mo-k3a-7",
    "stageId": "moore-stage-3",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The school test",
    "titleFr": "L'épreuve de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3a7-q1",
        "type": "multiple-choice",
        "question": "The school test. The teacher: \"Sõd yembre n tʋg piiga.\" What must you do?",
        "questionFr": "L'épreuve de l'école. L'enseignant : « Sõd yembre n tʋg piiga. » Que dois-tu faire ?",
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
        "explain": "\"Sõd\" = count, \"yembre n tʋg piiga\" = one up to ten.",
        "explainFr": "« Sõd » = compte, « yembre n tʋg piiga » = de un jusqu'à dix.",
        "talk": {
          "who": "elder",
          "line": "Sõd yembre n tʋg piiga.",
          "reply": "Yaa sõama!"
        }
      },
      {
        "id": "mo-k3a7-m1",
        "type": "multiple-choice",
        "question": "Yaaba Kulga asks: \"Kõ-m bordɩ a tãabo.\" Give the right number.",
        "questionFr": "Yaaba Kulga demande : « Kõ-m bordɩ a tãabo. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three plantains.",
        "explainFr": "Trois bananes plantains.",
        "act": {
          "scene": "food",
          "line": "Kõ-m bordɩ a tãabo.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3a7-m2",
        "type": "multiple-choice",
        "question": "What does \"Rɩɩbã bɩɩme\" mean?",
        "questionFr": "Que veut dire « Rɩɩbã bɩɩme » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Fire",
          "Kitchen",
          "Come and eat",
          "The food is cooked"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Feu",
          "Cuisine",
          "Viens manger",
          "Le repas est cuit"
        ],
        "explain": "\"Bɩ\" = be cooked, be ripe.",
        "explainFr": "« Bɩ » = être cuit, être mûr."
      },
      {
        "id": "mo-k3a7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Mooré?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en mooré ?",
        "correctAnswer": "Yaa wãna?",
        "options": [
          "Kamaana",
          "Kipare",
          "Yaa wãna?",
          "Koose"
        ],
        "explain": "\"Yaa\" = it is, \"wãna\" = how much.",
        "explainFr": "« Yaa » = c'est, « wãna » = combien."
      },
      {
        "id": "mo-k3a7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Mooré?",
        "questionFr": "Comment dit-on « Enseignant(e) » en mooré ?",
        "correctAnswer": "Karen-saamba",
        "options": [
          "Sebre",
          "Karen-saamba",
          "Walga",
          "Karen-biiga"
        ],
        "explain": "\"Karen-saamba\" = the one who teaches reading: a teacher.",
        "explainFr": "« Karen-saamba » = celui qui enseigne la lecture : un enseignant."
      },
      {
        "id": "mo-k3a7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Writing board, slate\" in Mooré?",
        "questionFr": "Comment dit-on « Ardoise, tableau » en mooré ?",
        "correctAnswer": "Walga",
        "options": [
          "Walga",
          "Lekolle",
          "Karen-biiga",
          "Sebre"
        ],
        "explain": "\"Walga\" = Writing board, slate.",
        "explainFr": "« Walga » = Ardoise, tableau."
      },
      {
        "id": "mo-k3a7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Mooré?",
        "questionFr": "Comment dit-on « Nourriture » en mooré ?",
        "correctAnswer": "Rɩɩbo",
        "options": [
          "Kipare",
          "Ligdi",
          "Rɩɩbo",
          "Bordɩ"
        ],
        "explain": "\"Rɩɩbo\" = Food.",
        "explainFr": "« Rɩɩbo » = Nourriture."
      },
      {
        "id": "mo-k3a7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Count\" in Mooré?",
        "questionFr": "Comment dit-on « Compter » en mooré ?",
        "correctAnswer": "Sõde",
        "options": [
          "Yoobe",
          "Yopoe",
          "Sõde",
          "Wɛ"
        ],
        "explain": "\"Sõde\" = Count.",
        "explainFr": "« Sõde » = Compter."
      },
      {
        "id": "mo-k3a7-m8",
        "type": "multiple-choice",
        "question": "What does \"Lakrɛ\" mean?",
        "questionFr": "Que veut dire « Lakrɛ » ?",
        "correctAnswer": "Chalk",
        "options": [
          "School",
          "Chalk",
          "Bag",
          "Teacher"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "École",
          "Craie",
          "Sac",
          "Enseignant(e)"
        ],
        "explain": "\"Lakrɛ\" = Chalk.",
        "explainFr": "« Lakrɛ » = Craie."
      },
      {
        "id": "mo-k3a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Mooré?",
        "questionFr": "Comment dit-on « Livre » en mooré ?",
        "correctAnswer": "Sebre",
        "options": [
          "Karen-biiga",
          "Walga",
          "Sebre",
          "Korgo"
        ],
        "explain": "\"Sebre\" = Book.",
        "explainFr": "« Sebre » = Livre."
      },
      {
        "id": "mo-k3a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Mooré?",
        "questionFr": "Comment dit-on « Six » en mooré ?",
        "correctAnswer": "Yoobe",
        "options": [
          "Yoobe",
          "Yopoe",
          "Piiga",
          "Wɛ"
        ],
        "explain": "\"Yoobe\" = Six.",
        "explainFr": "« Yoobe » = Six."
      },
      {
        "id": "mo-k3a7-m11",
        "type": "multiple-choice",
        "question": "What does \"Yoobe\" mean?",
        "questionFr": "Que veut dire « Yoobe » ?",
        "correctAnswer": "Six",
        "options": [
          "Count",
          "Six",
          "Eight",
          "Seven"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Compter",
          "Six",
          "Huit",
          "Sept"
        ],
        "explain": "\"Yoobe\" = Six.",
        "explainFr": "« Yoobe » = Six."
      },
      {
        "id": "mo-k3a7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Mooré?",
        "questionFr": "Comment dit-on « Bois de chauffe » en mooré ?",
        "correctAnswer": "Raado",
        "options": [
          "Bugum",
          "Rɩɩbã bɩɩme",
          "Sɛgl roogo",
          "Raado"
        ],
        "explain": "\"Raado\" = Firewood.",
        "explainFr": "« Raado » = Bois de chauffe."
      },
      {
        "id": "mo-k3a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Mooré?",
        "questionFr": "Comment dit-on « Feu » en mooré ?",
        "correctAnswer": "Bugum",
        "options": [
          "Laaga",
          "Yamsem",
          "Bugum",
          "Wa n rɩ"
        ],
        "explain": "\"Bugum\" = Fire.",
        "explainFr": "« Bugum » = Feu."
      },
      {
        "id": "mo-k3a7-m14",
        "type": "multiple-choice",
        "question": "Do what Noaga asks: \"Kõ-m kamaana.\"",
        "questionFr": "Fais ce que demande Noaga : « Kõ-m kamaana. »",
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
        "explain": "After school, at Rasmata's stall.",
        "explainFr": "Après l'école, à l'étal de Rasmata.",
        "act": {
          "scene": "food",
          "line": "Kõ-m kamaana.",
          "npc": "ugo"
        }
      },
      {
        "id": "mo-k3a7-m15",
        "type": "multiple-choice",
        "question": "What does \"Bordɩ\" mean?",
        "questionFr": "Que veut dire « Bordɩ » ?",
        "correctAnswer": "Plantain",
        "options": [
          "Plantain",
          "How much is it?",
          "Food",
          "Corn, maize"
        ],
        "correctAnswerFr": "Banane plantain",
        "optionsFr": [
          "Banane plantain",
          "Combien ça coûte ?",
          "Nourriture",
          "Maïs"
        ],
        "explain": "\"Bordɩ\" = Plantain.",
        "explainFr": "« Bordɩ » = Banane plantain."
      },
      {
        "id": "mo-k3a7-m16",
        "type": "multiple-choice",
        "question": "What does \"Wa n rɩ\" mean?",
        "questionFr": "Que veut dire « Wa n rɩ » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "Come and eat",
          "Kitchen",
          "Plate, dish",
          "Fire"
        ],
        "correctAnswerFr": "Viens manger",
        "optionsFr": [
          "Viens manger",
          "Cuisine",
          "Assiette, plat",
          "Feu"
        ],
        "explain": "\"Wa\" = come, \"rɩ\" = eat.",
        "explainFr": "« Wa » = viens, « rɩ » = manger."
      },
      {
        "id": "mo-k3a7-m17",
        "type": "multiple-choice",
        "question": "What does \"Kipare\" mean?",
        "questionFr": "Que veut dire « Kipare » ?",
        "correctAnswer": "Hot pepper",
        "options": [
          "Money",
          "Corn, maize",
          "Hot pepper",
          "Plantain"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Argent",
          "Maïs",
          "Piment",
          "Banane plantain"
        ],
        "explain": "\"Kipare\" = Hot pepper.",
        "explainFr": "« Kipare » = Piment."
      },
      {
        "id": "mo-k3a7-m18",
        "type": "multiple-choice",
        "question": "What does \"Piiga\" mean?",
        "questionFr": "Que veut dire « Piiga » ?",
        "correctAnswer": "Ten",
        "options": [
          "Nine",
          "Eight",
          "Six",
          "Ten"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Neuf",
          "Huit",
          "Six",
          "Dix"
        ],
        "explain": "\"Piiga\" = Ten.",
        "explainFr": "« Piiga » = Dix."
      },
      {
        "id": "mo-k3a7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Fo yaa karen-bi-sõngo!\" What are you?",
        "questionFr": "L'enseignant : « Fo yaa karen-bi-sõngo ! » Que es-tu ?",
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
        "explain": "\"Karen-biiga\" = a pupil, \"sõngo\" = good: your title for this stage!",
        "explainFr": "« Karen-biiga » = un élève, « sõngo » = bon : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Yaa sõama! Fo yaa karen-bi-sõngo!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "mo-k3b-1",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Karme, gʋlse: read and write",
    "titleFr": "Karme, gʋlse : lire et écrire",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3b1-q1",
        "type": "multiple-choice",
        "question": "The teacher says \"Karm sebrã.\" What must you do?",
        "questionFr": "L'enseignant dit « Karm sebrã. » Que dois-tu faire ?",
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
        "explain": "\"Karm\" = read; \"sebrã\" = the book.",
        "explainFr": "« Karm » = lis ; « sebrã » = le livre."
      },
      {
        "id": "mo-k3b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Karme\" mean?",
        "questionFr": "Que veut dire « Karme » ?",
        "correctAnswer": "Read, study",
        "options": [
          "Reading, lesson",
          "Read, study",
          "Learn",
          "Pen, pencil"
        ],
        "correctAnswerFr": "Lire, étudier",
        "optionsFr": [
          "Lecture, leçon",
          "Lire, étudier",
          "Apprendre",
          "Stylo, crayon"
        ],
        "explain": "\"Karme\" = Read, study.",
        "explainFr": "« Karme » = Lire, étudier."
      },
      {
        "id": "mo-k3b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Gʋlse\" mean?",
        "questionFr": "Que veut dire « Gʋlse » ?",
        "correctAnswer": "Write",
        "options": [
          "Learn",
          "Letter (of the alphabet)",
          "Reading, lesson",
          "Write"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Apprendre",
          "Lettre (de l'alphabet)",
          "Lecture, leçon",
          "Écrire"
        ],
        "explain": "\"Gʋlse\" = Write.",
        "explainFr": "« Gʋlse » = Écrire."
      },
      {
        "id": "mo-k3b1-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Lak f sebrã n karme.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Lak f sebrã n karme. »",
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
          "line": "Lak f sebrã n karme."
        }
      },
      {
        "id": "mo-k3b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Zãmse\" mean?",
        "questionFr": "Que veut dire « Zãmse » ?",
        "correctAnswer": "Learn",
        "options": [
          "Read, study",
          "Learn",
          "Pen, pencil",
          "Letter (of the alphabet)"
        ],
        "correctAnswerFr": "Apprendre",
        "optionsFr": [
          "Lire, étudier",
          "Apprendre",
          "Stylo, crayon",
          "Lettre (de l'alphabet)"
        ],
        "explain": "\"Zãmse\" = Learn.",
        "explainFr": "« Zãmse » = Apprendre."
      },
      {
        "id": "mo-k3b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Gʋls-bila\" mean?",
        "questionFr": "Que veut dire « Gʋls-bila » ?",
        "correctAnswer": "Letter (of the alphabet)",
        "options": [
          "Letter (of the alphabet)",
          "Pen, pencil",
          "Write",
          "Read, study"
        ],
        "correctAnswerFr": "Lettre (de l'alphabet)",
        "optionsFr": [
          "Lettre (de l'alphabet)",
          "Stylo, crayon",
          "Écrire",
          "Lire, étudier"
        ],
        "explain": "\"Gʋls-bila\" = Letter (of the alphabet).",
        "explainFr": "« Gʋls-bila » = Lettre (de l'alphabet)."
      },
      {
        "id": "mo-k3b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Gʋls-moogo\" mean?",
        "questionFr": "Que veut dire « Gʋls-moogo » ?",
        "correctAnswer": "Pen, pencil",
        "options": [
          "Pen, pencil",
          "Read, study",
          "Reading, lesson",
          "Learn"
        ],
        "correctAnswerFr": "Stylo, crayon",
        "optionsFr": [
          "Stylo, crayon",
          "Lire, étudier",
          "Lecture, leçon",
          "Apprendre"
        ],
        "explain": "\"Gʋls-moogo\" = Pen, pencil.",
        "explainFr": "« Gʋls-moogo » = Stylo, crayon."
      },
      {
        "id": "mo-k3b1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Gʋls f yʋʋre.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Gʋls f yʋʋre. »",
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
        "explain": "\"Gʋls f yʋʋre\" = write your name.",
        "explainFr": "« Gʋls f yʋʋre » = écris ton nom.",
        "act": {
          "scene": "school",
          "line": "Gʋls f yʋʋre.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "mo-k3b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Kaorengo\" mean?",
        "questionFr": "Que veut dire « Kaorengo » ?",
        "correctAnswer": "Reading, lesson",
        "options": [
          "Write",
          "Pen, pencil",
          "Reading, lesson",
          "Letter (of the alphabet)"
        ],
        "correctAnswerFr": "Lecture, leçon",
        "optionsFr": [
          "Écrire",
          "Stylo, crayon",
          "Lecture, leçon",
          "Lettre (de l'alphabet)"
        ],
        "explain": "\"Kaorengo\" = Reading, lesson.",
        "explainFr": "« Kaorengo » = Lecture, leçon."
      },
      {
        "id": "mo-k3b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Mooré?",
        "questionFr": "Comment dit-on « Écrire » en mooré ?",
        "correctAnswer": "Gʋlse",
        "options": [
          "Gʋlse",
          "Gʋls-moogo",
          "Karme",
          "Kaorengo"
        ],
        "explain": "\"Gʋlse\" = Write.",
        "explainFr": "« Gʋlse » = Écrire."
      },
      {
        "id": "mo-k3b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Letter (of the alphabet)\" in Mooré?",
        "questionFr": "Comment dit-on « Lettre (de l'alphabet) » en mooré ?",
        "correctAnswer": "Gʋls-bila",
        "options": [
          "Kaorengo",
          "Gʋls-moogo",
          "Karme",
          "Gʋls-bila"
        ],
        "explain": "\"Gʋls-bila\" = Letter (of the alphabet).",
        "explainFr": "« Gʋls-bila » = Lettre (de l'alphabet)."
      },
      {
        "id": "mo-k3b1-q12",
        "type": "multiple-choice",
        "question": "Rasmata: \"Mam zãmsda moore.\" What is she doing?",
        "questionFr": "Rasmata : « Mam zãmsda moore. » Que fait-elle ?",
        "correctAnswer": "Learning Mooré",
        "options": [
          "Learning Mooré",
          "Cooking",
          "Selling maize",
          "Sleeping"
        ],
        "correctAnswerFr": "Elle apprend le mooré",
        "optionsFr": [
          "Elle apprend le mooré",
          "Elle cuisine",
          "Elle vend du maïs",
          "Elle dort"
        ],
        "explain": "\"Zãmse\" = learn; \"zãmsda\" = am learning. The dictionary: \"A zãmsa moor kaoreng n bãnge\" = he learned to read Mooré.",
        "explainFr": "« Zãmse » = apprendre ; « zãmsda » = j'apprends. Le dictionnaire : « A zãmsa moor kaoreng n bãnge » = il a appris à lire le mooré.",
        "talk": {
          "who": "ada",
          "line": "Mam zãmsda moore!",
          "wave": true
        }
      },
      {
        "id": "mo-k3b1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Learn\" in Mooré?",
        "questionFr": "Comment dit-on « Apprendre » en mooré ?",
        "correctAnswer": "Zãmse",
        "options": [
          "Gʋls-moogo",
          "Gʋlse",
          "Zãmse",
          "Kaorengo"
        ],
        "explain": "\"Zãmse\" = Learn.",
        "explainFr": "« Zãmse » = Apprendre."
      },
      {
        "id": "mo-k3b1-q14",
        "type": "type-answer",
        "question": "Type \"Read, study\" in Mooré",
        "questionFr": "Écris « Lire, étudier » en mooré",
        "correctAnswer": "Karme",
        "explain": "\"Karme\" = Read, study.",
        "explainFr": "« Karme » = Lire, étudier."
      },
      {
        "id": "mo-k3b1-q15",
        "type": "type-answer",
        "question": "Type \"Learn\" in Mooré",
        "questionFr": "Écris « Apprendre » en mooré",
        "correctAnswer": "Zãmse",
        "explain": "\"Zãmse\" = Learn.",
        "explainFr": "« Zãmse » = Apprendre."
      },
      {
        "id": "mo-k3b1-q16",
        "type": "multiple-choice",
        "question": "You need something to write with. What do you ask for?",
        "questionFr": "Il te faut de quoi écrire. Que demandes-tu ?",
        "correctAnswer": "Gʋls-moogo",
        "options": [
          "Gʋls-moogo",
          "Ballã",
          "Bordɩ",
          "Raado"
        ]
      },
      {
        "id": "mo-k3b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Pen, pencil\" in Mooré?",
        "questionFr": "Comment dit-on « Stylo, crayon » en mooré ?",
        "correctAnswer": "Gʋls-moogo",
        "options": [
          "Karme",
          "Kaorengo",
          "Gʋls-moogo",
          "Zãmse"
        ],
        "explain": "\"Gʋls-moogo\" = Pen, pencil.",
        "explainFr": "« Gʋls-moogo » = Stylo, crayon."
      },
      {
        "id": "mo-k3b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Read, study\" in Mooré?",
        "questionFr": "Comment dit-on « Lire, étudier » en mooré ?",
        "correctAnswer": "Karme",
        "options": [
          "Gʋls-bila",
          "Karme",
          "Kaorengo",
          "Zãmse"
        ],
        "explain": "\"Karme\" = Read, study.",
        "explainFr": "« Karme » = Lire, étudier."
      },
      {
        "id": "mo-k3b1-q19",
        "type": "type-answer",
        "question": "Type \"Write\" in Mooré",
        "questionFr": "Écris « Écrire » en mooré",
        "correctAnswer": "Gʋlse",
        "explain": "\"Gʋlse\" = Write.",
        "explainFr": "« Gʋlse » = Écrire."
      },
      {
        "id": "mo-k3b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Reading, lesson\" in Mooré?",
        "questionFr": "Comment dit-on « Lecture, leçon » en mooré ?",
        "correctAnswer": "Kaorengo",
        "options": [
          "Gʋls-bila",
          "Karme",
          "Kaorengo",
          "Zãmse"
        ],
        "explain": "\"Kaorengo\" = Reading, lesson.",
        "explainFr": "« Kaorengo » = Lecture, leçon."
      }
    ]
  },
  {
    "id": "mo-k3b-2",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Kelg-y! Sĩnd-y! Class commands",
    "titleFr": "Kelg-y ! Sĩnd-y ! Les ordres de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3b2-q1",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"Sĩnd-y!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « Sĩnd-y ! » Que veut-il ?",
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
        "id": "mo-k3b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Kelg-y\" mean?",
        "questionFr": "Que veut dire « Kelg-y » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Slowly, little by little",
          "Well done, it is good",
          "Be quiet (all of you)",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Doucement, petit à petit",
          "C'est bien, bravo",
          "Taisez-vous",
          "Écoutez"
        ],
        "explain": "\"-y\" at the end = all of you: kelg = listen, kelg-y = listen, everyone.",
        "explainFr": "« -y » à la fin = vous tous : kelg = écoute, kelg-y = écoutez."
      },
      {
        "id": "mo-k3b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Sĩnd-y\" mean?",
        "questionFr": "Que veut dire « Sĩnd-y » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Be quiet (all of you)",
          "Well done, it is good",
          "Stand up (all of you)",
          "Slowly, little by little"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Taisez-vous",
          "C'est bien, bravo",
          "Levez-vous",
          "Doucement, petit à petit"
        ],
        "explain": "\"Sĩndi\" = be quiet; \"sĩnd-y\" = be quiet, all of you.",
        "explainFr": "« Sĩndi » = se taire ; « sĩnd-y » = taisez-vous."
      },
      {
        "id": "mo-k3b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Yik-y\" mean?",
        "questionFr": "Que veut dire « Yik-y » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Well done, it is good",
          "Stand up (all of you)",
          "Listen (all of you)",
          "Slowly, little by little"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "C'est bien, bravo",
          "Levez-vous",
          "Écoutez",
          "Doucement, petit à petit"
        ],
        "explain": "\"Yik-y\" = Stand up (all of you).",
        "explainFr": "« Yik-y » = Levez-vous."
      },
      {
        "id": "mo-k3b2-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Yik-y!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Yik-y! »",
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
          "line": "Yik-y!"
        }
      },
      {
        "id": "mo-k3b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Zĩnd-y\" mean?",
        "questionFr": "Que veut dire « Zĩnd-y » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Well done, it is good",
          "Listen (all of you)",
          "Sit down (all of you)",
          "Slowly, little by little"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "C'est bien, bravo",
          "Écoutez",
          "Asseyez-vous",
          "Doucement, petit à petit"
        ],
        "explain": "\"Zĩnd-y\" = Sit down (all of you).",
        "explainFr": "« Zĩnd-y » = Asseyez-vous."
      },
      {
        "id": "mo-k3b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Yaa sõama\" mean?",
        "questionFr": "Que veut dire « Yaa sõama » ?",
        "correctAnswer": "Well done, it is good",
        "options": [
          "Be quiet (all of you)",
          "Listen (all of you)",
          "Stand up (all of you)",
          "Well done, it is good"
        ],
        "correctAnswerFr": "C'est bien, bravo",
        "optionsFr": [
          "Taisez-vous",
          "Écoutez",
          "Levez-vous",
          "C'est bien, bravo"
        ],
        "explain": "\"Yaa sõama\" = Well done, it is good.",
        "explainFr": "« Yaa sõama » = C'est bien, bravo."
      },
      {
        "id": "mo-k3b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Bilf-bilfu\" mean?",
        "questionFr": "Que veut dire « Bilf-bilfu » ?",
        "correctAnswer": "Slowly, little by little",
        "options": [
          "Well done, it is good",
          "Be quiet (all of you)",
          "Slowly, little by little",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Doucement, petit à petit",
        "optionsFr": [
          "C'est bien, bravo",
          "Taisez-vous",
          "Doucement, petit à petit",
          "Écoutez"
        ],
        "explain": "\"Bilf-bilfu\" = Slowly, little by little.",
        "explainFr": "« Bilf-bilfu » = Doucement, petit à petit."
      },
      {
        "id": "mo-k3b2-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Zĩnd-y.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Zĩnd-y. »",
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
          "line": "Zĩnd-y.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "mo-k3b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Well done, it is good\" in Mooré?",
        "questionFr": "Comment dit-on « C'est bien, bravo » en mooré ?",
        "correctAnswer": "Yaa sõama",
        "options": [
          "Kelg-y",
          "Sĩnd-y",
          "Yaa sõama",
          "Bilf-bilfu"
        ],
        "explain": "\"Yaa sõama\" = Well done, it is good.",
        "explainFr": "« Yaa sõama » = C'est bien, bravo."
      },
      {
        "id": "mo-k3b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Mooré?",
        "questionFr": "Comment dit-on « Asseyez-vous » en mooré ?",
        "correctAnswer": "Zĩnd-y",
        "options": [
          "Bilf-bilfu",
          "Zĩnd-y",
          "Kelg-y",
          "Yik-y"
        ],
        "explain": "\"Zĩnd-y\" = Sit down (all of you).",
        "explainFr": "« Zĩnd-y » = Asseyez-vous."
      },
      {
        "id": "mo-k3b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Mooré?",
        "questionFr": "Comment dit-on « Écoutez » en mooré ?",
        "correctAnswer": "Kelg-y",
        "options": [
          "Sĩnd-y",
          "Bilf-bilfu",
          "Zĩnd-y",
          "Kelg-y"
        ],
        "explain": "\"-y\" at the end = all of you: kelg = listen, kelg-y = listen, everyone.",
        "explainFr": "« -y » à la fin = vous tous : kelg = écoute, kelg-y = écoutez."
      },
      {
        "id": "mo-k3b2-q13",
        "type": "multiple-choice",
        "question": "You answer well. The teacher says \"Yaa sõama!\" What do you answer?",
        "questionFr": "Tu réponds bien. L'enseignant dit « Yaa sõama ! » Que réponds-tu ?",
        "correctAnswer": "Barka, karen-saamba",
        "options": [
          "Barka, karen-saamba",
          "Yaa sõama",
          "Ayo",
          "Maan-m sugri"
        ],
        "talk": {
          "who": "elder",
          "line": "Yaa sõama!",
          "wave": true,
          "reply": "Barka, karen-saamba!"
        }
      },
      {
        "id": "mo-k3b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Mooré?",
        "questionFr": "Comment dit-on « Taisez-vous » en mooré ?",
        "correctAnswer": "Sĩnd-y",
        "options": [
          "Bilf-bilfu",
          "Kelg-y",
          "Yik-y",
          "Sĩnd-y"
        ],
        "explain": "\"Sĩndi\" = be quiet; \"sĩnd-y\" = be quiet, all of you.",
        "explainFr": "« Sĩndi » = se taire ; « sĩnd-y » = taisez-vous."
      },
      {
        "id": "mo-k3b2-q15",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Mooré",
        "questionFr": "Écris « Écoutez » en mooré",
        "correctAnswer": "Kelg-y",
        "explain": "\"-y\" at the end = all of you: kelg = listen, kelg-y = listen, everyone.",
        "explainFr": "« -y » à la fin = vous tous : kelg = écoute, kelg-y = écoutez."
      },
      {
        "id": "mo-k3b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly, little by little\" in Mooré?",
        "questionFr": "Comment dit-on « Doucement, petit à petit » en mooré ?",
        "correctAnswer": "Bilf-bilfu",
        "options": [
          "Zĩnd-y",
          "Yaa sõama",
          "Yik-y",
          "Bilf-bilfu"
        ],
        "explain": "\"Bilf-bilfu\" = Slowly, little by little.",
        "explainFr": "« Bilf-bilfu » = Doucement, petit à petit."
      },
      {
        "id": "mo-k3b2-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kelg-y! Wilg walgã.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kelg-y! Wilg walgã. »",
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
          "line": "Kelg-y! Wilg walgã."
        }
      },
      {
        "id": "mo-k3b2-q18",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Mooré",
        "questionFr": "Écris « Levez-vous » en mooré",
        "correctAnswer": "Yik-y",
        "explain": "\"Yik-y\" = Stand up (all of you).",
        "explainFr": "« Yik-y » = Levez-vous."
      },
      {
        "id": "mo-k3b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Mooré?",
        "questionFr": "Comment dit-on « Levez-vous » en mooré ?",
        "correctAnswer": "Yik-y",
        "options": [
          "Yik-y",
          "Yaa sõama",
          "Bilf-bilfu",
          "Sĩnd-y"
        ],
        "explain": "\"Yik-y\" = Stand up (all of you).",
        "explainFr": "« Yik-y » = Levez-vous."
      },
      {
        "id": "mo-k3b2-q20",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Mooré",
        "questionFr": "Écris « Taisez-vous » en mooré",
        "correctAnswer": "Sĩnd-y",
        "explain": "\"Sĩndi\" = be quiet; \"sĩnd-y\" = be quiet, all of you.",
        "explainFr": "« Sĩndi » = se taire ; « sĩnd-y » = taisez-vous."
      }
    ]
  },
  {
    "id": "mo-k3b-3",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "M ka mi ye: when you do not know",
    "titleFr": "M ka mi ye : quand tu ne sais pas",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3b3-q1",
        "type": "multiple-choice",
        "question": "What does \"M ka mi ye\" mean?",
        "questionFr": "Que veut dire « M ka mi ye » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I don't know",
          "I don't understand",
          "I know (it)",
          "I see, I understand"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Je ne sais pas",
          "Je ne comprends pas",
          "Je sais",
          "Je vois, j'ai compris"
        ],
        "explain": "\"Mi\" = know; \"ka … ye\" = not. The dictionary: \"M ka mi …ye\" = I don't know ….",
        "explainFr": "« Mi » = savoir ; « ka … ye » = ne … pas."
      },
      {
        "id": "mo-k3b3-q2",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "M ka mi ye",
        "options": [
          "M ka mi ye",
          "M bãngame",
          "Yaa sõama",
          "Barka"
        ]
      },
      {
        "id": "mo-k3b3-q3",
        "type": "multiple-choice",
        "question": "What does \"M bãngame\" mean?",
        "questionFr": "Que veut dire « M bãngame » ?",
        "correctAnswer": "I know (it)",
        "options": [
          "I see, I understand",
          "Word, speech",
          "I don't understand",
          "I know (it)"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Je vois, j'ai compris",
          "Parole, mot",
          "Je ne comprends pas",
          "Je sais"
        ],
        "explain": "\"M bãngame\" = I know (it).",
        "explainFr": "« M bãngame » = Je sais."
      },
      {
        "id": "mo-k3b3-q4",
        "type": "multiple-choice",
        "question": "What does \"M ka wʋm ye\" mean?",
        "questionFr": "Que veut dire « M ka wʋm ye » ?",
        "correctAnswer": "I don't understand",
        "options": [
          "I don't know",
          "I know (it)",
          "I don't understand",
          "Word, speech"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne sais pas",
          "Je sais",
          "Je ne comprends pas",
          "Parole, mot"
        ],
        "explain": "\"Wʋm\" = hear, understand.",
        "explainFr": "« Wʋm » = entendre, comprendre."
      },
      {
        "id": "mo-k3b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Õhõo\" mean?",
        "questionFr": "Que veut dire « Õhõo » ?",
        "correctAnswer": "I see, I understand",
        "options": [
          "Say it again",
          "I see, I understand",
          "I know (it)",
          "I don't understand"
        ],
        "correctAnswerFr": "Je vois, j'ai compris",
        "optionsFr": [
          "Redis-le",
          "Je vois, j'ai compris",
          "Je sais",
          "Je ne comprends pas"
        ],
        "explain": "\"Õhõo\" = I see, I understand.",
        "explainFr": "« Õhõo » = Je vois, j'ai compris."
      },
      {
        "id": "mo-k3b3-q6",
        "type": "multiple-choice",
        "question": "The teacher explains. Now you get it. What do you say?",
        "questionFr": "L'enseignant explique. Maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Õhõo!",
        "options": [
          "Õhõo!",
          "M ka wʋm ye",
          "Sĩnd-y",
          "Yel ka be"
        ]
      },
      {
        "id": "mo-k3b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Maneg n togs\" mean?",
        "questionFr": "Que veut dire « Maneg n togs » ?",
        "correctAnswer": "Say it again",
        "options": [
          "Say it again",
          "I know (it)",
          "I don't understand",
          "Word, speech"
        ],
        "correctAnswerFr": "Redis-le",
        "optionsFr": [
          "Redis-le",
          "Je sais",
          "Je ne comprends pas",
          "Parole, mot"
        ],
        "explain": "The dictionary's own example: \"Maneg n togs\" = say it once more.",
        "explainFr": "L'exemple du dictionnaire : « Maneg n togs » = dis-le encore une fois."
      },
      {
        "id": "mo-k3b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Gomde\" mean?",
        "questionFr": "Que veut dire « Gomde » ?",
        "correctAnswer": "Word, speech",
        "options": [
          "I don't understand",
          "I see, I understand",
          "Say it again",
          "Word, speech"
        ],
        "correctAnswerFr": "Parole, mot",
        "optionsFr": [
          "Je ne comprends pas",
          "Je vois, j'ai compris",
          "Redis-le",
          "Parole, mot"
        ],
        "explain": "\"Gomde\" = Word, speech.",
        "explainFr": "« Gomde » = Parole, mot."
      },
      {
        "id": "mo-k3b3-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I see, I understand\" in Mooré?",
        "questionFr": "Comment dit-on « Je vois, j'ai compris » en mooré ?",
        "correctAnswer": "Õhõo",
        "options": [
          "Õhõo",
          "M ka mi ye",
          "M ka wʋm ye",
          "M bãngame"
        ],
        "explain": "\"Õhõo\" = I see, I understand.",
        "explainFr": "« Õhõo » = Je vois, j'ai compris."
      },
      {
        "id": "mo-k3b3-q10",
        "type": "multiple-choice",
        "question": "The teacher speaks too fast. What do you say?",
        "questionFr": "L'enseignant parle trop vite. Que dis-tu ?",
        "correctAnswer": "Bilf-bilfu, maneg n togs",
        "options": [
          "Bilf-bilfu, maneg n togs",
          "M ka mi ye",
          "Yaa sõama",
          "Sĩnd-y"
        ]
      },
      {
        "id": "mo-k3b3-q11",
        "type": "type-answer",
        "question": "Type \"Say it again\" in Mooré",
        "questionFr": "Écris « Redis-le » en mooré",
        "correctAnswer": "Maneg n togs",
        "explain": "The dictionary's own example: \"Maneg n togs\" = say it once more.",
        "explainFr": "L'exemple du dictionnaire : « Maneg n togs » = dis-le encore une fois."
      },
      {
        "id": "mo-k3b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Mooré?",
        "questionFr": "Comment dit-on « Je ne sais pas » en mooré ?",
        "correctAnswer": "M ka mi ye",
        "options": [
          "Maneg n togs",
          "M bãngame",
          "M ka mi ye",
          "Õhõo"
        ],
        "explain": "\"Mi\" = know; \"ka … ye\" = not. The dictionary: \"M ka mi …ye\" = I don't know ….",
        "explainFr": "« Mi » = savoir ; « ka … ye » = ne … pas."
      },
      {
        "id": "mo-k3b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Mooré?",
        "questionFr": "Comment dit-on « Redis-le » en mooré ?",
        "correctAnswer": "Maneg n togs",
        "options": [
          "Maneg n togs",
          "M bãngame",
          "Gomde",
          "M ka mi ye"
        ],
        "explain": "The dictionary's own example: \"Maneg n togs\" = say it once more.",
        "explainFr": "L'exemple du dictionnaire : « Maneg n togs » = dis-le encore une fois."
      },
      {
        "id": "mo-k3b3-q14",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "M ka wʋm ye"
      },
      {
        "id": "mo-k3b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I don't understand\" in Mooré?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en mooré ?",
        "correctAnswer": "M ka wʋm ye",
        "options": [
          "Õhõo",
          "M ka mi ye",
          "Maneg n togs",
          "M ka wʋm ye"
        ],
        "explain": "\"Wʋm\" = hear, understand.",
        "explainFr": "« Wʋm » = entendre, comprendre."
      },
      {
        "id": "mo-k3b3-q16",
        "type": "type-answer",
        "question": "Type \"I see, I understand\" in Mooré",
        "questionFr": "Écris « Je vois, j'ai compris » en mooré",
        "correctAnswer": "Õhõo",
        "explain": "\"Õhõo\" = I see, I understand.",
        "explainFr": "« Õhõo » = Je vois, j'ai compris."
      },
      {
        "id": "mo-k3b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I know (it)\" in Mooré?",
        "questionFr": "Comment dit-on « Je sais » en mooré ?",
        "correctAnswer": "M bãngame",
        "options": [
          "M ka mi ye",
          "Õhõo",
          "M bãngame",
          "M ka wʋm ye"
        ],
        "explain": "\"M bãngame\" = I know (it).",
        "explainFr": "« M bãngame » = Je sais."
      },
      {
        "id": "mo-k3b3-q18",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "M bãngame",
        "options": [
          "M bãngame",
          "M ka mi ye",
          "M ka wʋm ye",
          "Maneg n togs"
        ]
      },
      {
        "id": "mo-k3b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Word, speech\" in Mooré?",
        "questionFr": "Comment dit-on « Parole, mot » en mooré ?",
        "correctAnswer": "Gomde",
        "options": [
          "M ka mi ye",
          "Gomde",
          "Maneg n togs",
          "M bãngame"
        ],
        "explain": "\"Gomde\" = Word, speech.",
        "explainFr": "« Gomde » = Parole, mot."
      },
      {
        "id": "mo-k3b3-q20",
        "type": "type-answer",
        "question": "Type \"I know (it)\" in Mooré",
        "questionFr": "Écris « Je sais » en mooré",
        "correctAnswer": "M bãngame",
        "explain": "\"M bãngame\" = I know (it).",
        "explainFr": "« M bãngame » = Je sais."
      }
    ]
  },
  {
    "id": "mo-k3b-4",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Fo tara gʋls-moogo? School things",
    "titleFr": "Fo tara gʋls-moogo ? Les affaires d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3b4-q1",
        "type": "multiple-choice",
        "question": "Noaga: \"Fo tara gʋls-moogo?\" What does he ask?",
        "questionFr": "Noaga : « Fo tara gʋls-moogo ? » Que demande-t-il ?",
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
          "line": "Fo tara gʋls-moogo?",
          "reply": "N-ye, m tara!"
        }
      },
      {
        "id": "mo-k3b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Fo tara gʋls-moogo?\" mean?",
        "questionFr": "Que veut dire « Fo tara gʋls-moogo? » ?",
        "correctAnswer": "Do you have a pen?",
        "options": [
          "No, I don't have (one)",
          "Do you have a pen?",
          "Yes, I have (one)",
          "Table, desk"
        ],
        "correctAnswerFr": "As-tu un stylo ?",
        "optionsFr": [
          "Non, je n'en ai pas",
          "As-tu un stylo ?",
          "Oui, j'en ai",
          "Table, bureau"
        ],
        "explain": "\"Fo tara\" = you have.",
        "explainFr": "« Fo tara » = tu as."
      },
      {
        "id": "mo-k3b4-q3",
        "type": "multiple-choice",
        "question": "What does \"N-ye, m tara\" mean?",
        "questionFr": "Que veut dire « N-ye, m tara » ?",
        "correctAnswer": "Yes, I have (one)",
        "options": [
          "Yes, I have (one)",
          "No, I don't have (one)",
          "Rest, break",
          "Do you have a pen?"
        ],
        "correctAnswerFr": "Oui, j'en ai",
        "optionsFr": [
          "Oui, j'en ai",
          "Non, je n'en ai pas",
          "Repos, récréation",
          "As-tu un stylo ?"
        ],
        "explain": "\"N-ye\" = yes.",
        "explainFr": "« N-ye » = oui."
      },
      {
        "id": "mo-k3b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Ayo, m ka tar ye\" mean?",
        "questionFr": "Que veut dire « Ayo, m ka tar ye » ?",
        "correctAnswer": "No, I don't have (one)",
        "options": [
          "No, I don't have (one)",
          "Rest, break",
          "Yes, I have (one)",
          "Lend me"
        ],
        "correctAnswerFr": "Non, je n'en ai pas",
        "optionsFr": [
          "Non, je n'en ai pas",
          "Repos, récréation",
          "Oui, j'en ai",
          "Prête-moi"
        ],
        "explain": "\"Ayo, m ka tar ye\" = No, I don't have (one).",
        "explainFr": "« Ayo, m ka tar ye » = Non, je n'en ai pas."
      },
      {
        "id": "mo-k3b4-q5",
        "type": "multiple-choice",
        "question": "You have no pen. What do you answer?",
        "questionFr": "Tu n'as pas de stylo. Que réponds-tu ?",
        "correctAnswer": "Ayo, m ka tar ye",
        "options": [
          "Ayo, m ka tar ye",
          "N-ye, m tara",
          "M bãngame",
          "Yaa sõama"
        ]
      },
      {
        "id": "mo-k3b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Pẽng-m\" mean?",
        "questionFr": "Que veut dire « Pẽng-m » ?",
        "correctAnswer": "Lend me",
        "options": [
          "Lend me",
          "Rest, break",
          "No, I don't have (one)",
          "Table, desk"
        ],
        "correctAnswerFr": "Prête-moi",
        "optionsFr": [
          "Prête-moi",
          "Repos, récréation",
          "Non, je n'en ai pas",
          "Table, bureau"
        ],
        "explain": "\"Penge\" = lend, borrow.",
        "explainFr": "« Penge » = prêter, emprunter."
      },
      {
        "id": "mo-k3b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Taable\" mean?",
        "questionFr": "Que veut dire « Taable » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "No, I don't have (one)",
          "Rest, break",
          "Table, desk",
          "Lend me"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Non, je n'en ai pas",
          "Repos, récréation",
          "Table, bureau",
          "Prête-moi"
        ],
        "explain": "\"Taable\" = Table, desk.",
        "explainFr": "« Taable » = Table, bureau."
      },
      {
        "id": "mo-k3b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Vʋʋsg\" mean?",
        "questionFr": "Que veut dire « Vʋʋsg » ?",
        "correctAnswer": "Rest, break",
        "options": [
          "No, I don't have (one)",
          "Rest, break",
          "Do you have a pen?",
          "Yes, I have (one)"
        ],
        "correctAnswerFr": "Repos, récréation",
        "optionsFr": [
          "Non, je n'en ai pas",
          "Repos, récréation",
          "As-tu un stylo ?",
          "Oui, j'en ai"
        ],
        "explain": "\"Vʋʋsg\" = Rest, break.",
        "explainFr": "« Vʋʋsg » = Repos, récréation."
      },
      {
        "id": "mo-k3b4-q9",
        "type": "multiple-choice",
        "question": "Rasmata: \"Pẽng-m f gʋls-moogã.\" What does she want?",
        "questionFr": "Rasmata : « Pẽng-m f gʋls-moogã. » Que veut-elle ?",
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
        "id": "mo-k3b4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"No, I don't have (one)\" in Mooré?",
        "questionFr": "Comment dit-on « Non, je n'en ai pas » en mooré ?",
        "correctAnswer": "Ayo, m ka tar ye",
        "options": [
          "N-ye, m tara",
          "Pẽng-m",
          "Ayo, m ka tar ye",
          "Taable"
        ],
        "explain": "\"Ayo, m ka tar ye\" = No, I don't have (one).",
        "explainFr": "« Ayo, m ka tar ye » = Non, je n'en ai pas."
      },
      {
        "id": "mo-k3b4-q11",
        "type": "type-answer",
        "question": "Type \"Lend me\" in Mooré",
        "questionFr": "Écris « Prête-moi » en mooré",
        "correctAnswer": "Pẽng-m",
        "explain": "\"Penge\" = lend, borrow.",
        "explainFr": "« Penge » = prêter, emprunter."
      },
      {
        "id": "mo-k3b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Yes, I have (one)\" in Mooré?",
        "questionFr": "Comment dit-on « Oui, j'en ai » en mooré ?",
        "correctAnswer": "N-ye, m tara",
        "options": [
          "Fo tara gʋls-moogo?",
          "Taable",
          "N-ye, m tara",
          "Vʋʋsg"
        ],
        "explain": "\"N-ye\" = yes.",
        "explainFr": "« N-ye » = oui."
      },
      {
        "id": "mo-k3b4-q13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vʋʋsg wakat ta! Rɩk f korgo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vʋʋsg wakat ta! Rɩk f korgo. »",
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
          "line": "Vʋʋsg wakat ta! Rɩk f korgo."
        }
      },
      {
        "id": "mo-k3b4-q14",
        "type": "type-answer",
        "question": "Type \"Yes, I have (one)\" in Mooré",
        "questionFr": "Écris « Oui, j'en ai » en mooré",
        "correctAnswer": "N-ye, m tara",
        "explain": "\"N-ye\" = yes.",
        "explainFr": "« N-ye » = oui."
      },
      {
        "id": "mo-k3b4-q15",
        "type": "type-answer",
        "question": "Type \"Do you have a pen?\" in Mooré",
        "questionFr": "Écris « As-tu un stylo ? » en mooré",
        "correctAnswer": "Fo tara gʋls-moogo",
        "explain": "\"Fo tara\" = you have.",
        "explainFr": "« Fo tara » = tu as."
      },
      {
        "id": "mo-k3b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Rest, break\" in Mooré?",
        "questionFr": "Comment dit-on « Repos, récréation » en mooré ?",
        "correctAnswer": "Vʋʋsg",
        "options": [
          "Vʋʋsg",
          "Pẽng-m",
          "Ayo, m ka tar ye",
          "Fo tara gʋls-moogo?"
        ],
        "explain": "\"Vʋʋsg\" = Rest, break.",
        "explainFr": "« Vʋʋsg » = Repos, récréation."
      },
      {
        "id": "mo-k3b4-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Yẽes walgã, m biiga.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Yẽes walgã, m biiga. »",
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
        "explain": "Wipe the board, my child.",
        "explainFr": "Efface le tableau, mon enfant.",
        "act": {
          "scene": "school",
          "line": "Yẽes walgã, m biiga."
        }
      },
      {
        "id": "mo-k3b4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Do you have a pen?\" in Mooré?",
        "questionFr": "Comment dit-on « As-tu un stylo ? » en mooré ?",
        "correctAnswer": "Fo tara gʋls-moogo?",
        "options": [
          "Ayo, m ka tar ye",
          "N-ye, m tara",
          "Fo tara gʋls-moogo?",
          "Pẽng-m"
        ],
        "explain": "\"Fo tara\" = you have.",
        "explainFr": "« Fo tara » = tu as."
      },
      {
        "id": "mo-k3b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Mooré?",
        "questionFr": "Comment dit-on « Table, bureau » en mooré ?",
        "correctAnswer": "Taable",
        "options": [
          "Pẽng-m",
          "Taable",
          "N-ye, m tara",
          "Vʋʋsg"
        ],
        "explain": "\"Taable\" = Table, desk.",
        "explainFr": "« Taable » = Table, bureau."
      },
      {
        "id": "mo-k3b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Mooré?",
        "questionFr": "Comment dit-on « Prête-moi » en mooré ?",
        "correctAnswer": "Pẽng-m",
        "options": [
          "Ayo, m ka tar ye",
          "Pẽng-m",
          "Taable",
          "Vʋʋsg"
        ],
        "explain": "\"Penge\" = lend, borrow.",
        "explainFr": "« Penge » = prêter, emprunter."
      }
    ]
  },
  {
    "id": "mo-k3b-5",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the classroom chest",
    "titleFr": "Révision : le coffre de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3b5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"I don't understand\" in Mooré?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en mooré ?",
        "correctAnswer": "M ka wʋm ye",
        "options": [
          "Õhõo",
          "M ka mi ye",
          "Maneg n togs",
          "M ka wʋm ye"
        ],
        "explain": "\"Wʋm\" = hear, understand.",
        "explainFr": "« Wʋm » = entendre, comprendre."
      },
      {
        "id": "mo-k3b5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Mooré?",
        "questionFr": "Comment dit-on « Écrire » en mooré ?",
        "correctAnswer": "Gʋlse",
        "options": [
          "Gʋlse",
          "Gʋls-moogo",
          "Karme",
          "Kaorengo"
        ],
        "explain": "\"Gʋlse\" = Write.",
        "explainFr": "« Gʋlse » = Écrire."
      },
      {
        "id": "mo-k3b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Mooré?",
        "questionFr": "Comment dit-on « Taisez-vous » en mooré ?",
        "correctAnswer": "Sĩnd-y",
        "options": [
          "Bilf-bilfu",
          "Kelg-y",
          "Yik-y",
          "Sĩnd-y"
        ],
        "explain": "\"Sĩndi\" = be quiet; \"sĩnd-y\" = be quiet, all of you.",
        "explainFr": "« Sĩndi » = se taire ; « sĩnd-y » = taisez-vous."
      },
      {
        "id": "mo-k3b5-q4",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "M bãngame",
        "options": [
          "M bãngame",
          "M ka mi ye",
          "M ka wʋm ye",
          "Maneg n togs"
        ]
      },
      {
        "id": "mo-k3b5-q5",
        "type": "type-answer",
        "question": "Type \"Do you have a pen?\" in Mooré",
        "questionFr": "Écris « As-tu un stylo ? » en mooré",
        "correctAnswer": "Fo tara gʋls-moogo",
        "explain": "\"Fo tara\" = you have.",
        "explainFr": "« Fo tara » = tu as."
      },
      {
        "id": "mo-k3b5-q6",
        "type": "multiple-choice",
        "question": "What does \"M bãngame\" mean?",
        "questionFr": "Que veut dire « M bãngame » ?",
        "correctAnswer": "I know (it)",
        "options": [
          "I see, I understand",
          "Word, speech",
          "I don't understand",
          "I know (it)"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Je vois, j'ai compris",
          "Parole, mot",
          "Je ne comprends pas",
          "Je sais"
        ],
        "explain": "\"M bãngame\" = I know (it).",
        "explainFr": "« M bãngame » = Je sais."
      },
      {
        "id": "mo-k3b5-q7",
        "type": "multiple-choice",
        "question": "What does \"Yik-y\" mean?",
        "questionFr": "Que veut dire « Yik-y » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Well done, it is good",
          "Stand up (all of you)",
          "Listen (all of you)",
          "Slowly, little by little"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "C'est bien, bravo",
          "Levez-vous",
          "Écoutez",
          "Doucement, petit à petit"
        ],
        "explain": "\"Yik-y\" = Stand up (all of you).",
        "explainFr": "« Yik-y » = Levez-vous."
      },
      {
        "id": "mo-k3b5-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vʋʋsg wakat ta! Rɩk f korgo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vʋʋsg wakat ta! Rɩk f korgo. »",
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
          "line": "Vʋʋsg wakat ta! Rɩk f korgo."
        }
      },
      {
        "id": "mo-k3b5-q9",
        "type": "multiple-choice",
        "question": "What does \"Zĩnd-y\" mean?",
        "questionFr": "Que veut dire « Zĩnd-y » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Well done, it is good",
          "Listen (all of you)",
          "Sit down (all of you)",
          "Slowly, little by little"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "C'est bien, bravo",
          "Écoutez",
          "Asseyez-vous",
          "Doucement, petit à petit"
        ],
        "explain": "\"Zĩnd-y\" = Sit down (all of you).",
        "explainFr": "« Zĩnd-y » = Asseyez-vous."
      },
      {
        "id": "mo-k3b5-q10",
        "type": "type-answer",
        "question": "Type \"Learn\" in Mooré",
        "questionFr": "Écris « Apprendre » en mooré",
        "correctAnswer": "Zãmse",
        "explain": "\"Zãmse\" = Learn.",
        "explainFr": "« Zãmse » = Apprendre."
      },
      {
        "id": "mo-k3b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Pen, pencil\" in Mooré?",
        "questionFr": "Comment dit-on « Stylo, crayon » en mooré ?",
        "correctAnswer": "Gʋls-moogo",
        "options": [
          "Karme",
          "Kaorengo",
          "Gʋls-moogo",
          "Zãmse"
        ],
        "explain": "\"Gʋls-moogo\" = Pen, pencil.",
        "explainFr": "« Gʋls-moogo » = Stylo, crayon."
      },
      {
        "id": "mo-k3b5-q12",
        "type": "multiple-choice",
        "question": "What does \"N-ye, m tara\" mean?",
        "questionFr": "Que veut dire « N-ye, m tara » ?",
        "correctAnswer": "Yes, I have (one)",
        "options": [
          "Yes, I have (one)",
          "No, I don't have (one)",
          "Rest, break",
          "Do you have a pen?"
        ],
        "correctAnswerFr": "Oui, j'en ai",
        "optionsFr": [
          "Oui, j'en ai",
          "Non, je n'en ai pas",
          "Repos, récréation",
          "As-tu un stylo ?"
        ],
        "explain": "\"N-ye\" = yes.",
        "explainFr": "« N-ye » = oui."
      },
      {
        "id": "mo-k3b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Read, study\" in Mooré?",
        "questionFr": "Comment dit-on « Lire, étudier » en mooré ?",
        "correctAnswer": "Karme",
        "options": [
          "Gʋls-bila",
          "Karme",
          "Kaorengo",
          "Zãmse"
        ],
        "explain": "\"Karme\" = Read, study.",
        "explainFr": "« Karme » = Lire, étudier."
      },
      {
        "id": "mo-k3b5-q14",
        "type": "multiple-choice",
        "question": "What does \"Ayo, m ka tar ye\" mean?",
        "questionFr": "Que veut dire « Ayo, m ka tar ye » ?",
        "correctAnswer": "No, I don't have (one)",
        "options": [
          "No, I don't have (one)",
          "Rest, break",
          "Yes, I have (one)",
          "Lend me"
        ],
        "correctAnswerFr": "Non, je n'en ai pas",
        "optionsFr": [
          "Non, je n'en ai pas",
          "Repos, récréation",
          "Oui, j'en ai",
          "Prête-moi"
        ],
        "explain": "\"Ayo, m ka tar ye\" = No, I don't have (one).",
        "explainFr": "« Ayo, m ka tar ye » = Non, je n'en ai pas."
      },
      {
        "id": "mo-k3b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Mooré?",
        "questionFr": "Comment dit-on « Écoutez » en mooré ?",
        "correctAnswer": "Kelg-y",
        "options": [
          "Sĩnd-y",
          "Bilf-bilfu",
          "Zĩnd-y",
          "Kelg-y"
        ],
        "explain": "\"-y\" at the end = all of you: kelg = listen, kelg-y = listen, everyone.",
        "explainFr": "« -y » à la fin = vous tous : kelg = écoute, kelg-y = écoutez."
      },
      {
        "id": "mo-k3b5-q16",
        "type": "multiple-choice",
        "question": "Rasmata: \"Pẽng-m f gʋls-moogã.\" What does she want?",
        "questionFr": "Rasmata : « Pẽng-m f gʋls-moogã. » Que veut-elle ?",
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
        "id": "mo-k3b5-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kelg-y! Wilg walgã.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kelg-y! Wilg walgã. »",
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
          "line": "Kelg-y! Wilg walgã."
        }
      },
      {
        "id": "mo-k3b5-q18",
        "type": "multiple-choice",
        "question": "What does \"M ka wʋm ye\" mean?",
        "questionFr": "Que veut dire « M ka wʋm ye » ?",
        "correctAnswer": "I don't understand",
        "options": [
          "I don't know",
          "I know (it)",
          "I don't understand",
          "Word, speech"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne sais pas",
          "Je sais",
          "Je ne comprends pas",
          "Parole, mot"
        ],
        "explain": "\"Wʋm\" = hear, understand.",
        "explainFr": "« Wʋm » = entendre, comprendre."
      },
      {
        "id": "mo-k3b5-q19",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Lak f sebrã n karme.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Lak f sebrã n karme. »",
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
          "line": "Lak f sebrã n karme."
        }
      },
      {
        "id": "mo-k3b5-q20",
        "type": "type-answer",
        "question": "Type \"Say it again\" in Mooré",
        "questionFr": "Écris « Redis-le » en mooré",
        "correctAnswer": "Maneg n togs",
        "explain": "The dictionary's own example: \"Maneg n togs\" = say it once more.",
        "explainFr": "L'exemple du dictionnaire : « Maneg n togs » = dis-le encore une fois."
      }
    ]
  },
  {
    "id": "mo-k3b-6",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A school day",
    "titleFr": "Une journée d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3b6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kelg-y! Yik-y!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kelg-y! Yik-y! »",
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
          "line": "Kelg-y! Yik-y!"
        }
      },
      {
        "id": "mo-k3b6-q2",
        "type": "multiple-choice",
        "question": "What does \"M ka wʋm ye\" mean?",
        "questionFr": "Que veut dire « M ka wʋm ye » ?",
        "correctAnswer": "I don't understand",
        "options": [
          "I don't know",
          "I know (it)",
          "I don't understand",
          "Word, speech"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne sais pas",
          "Je sais",
          "Je ne comprends pas",
          "Parole, mot"
        ],
        "explain": "\"Wʋm\" = hear, understand.",
        "explainFr": "« Wʋm » = entendre, comprendre."
      },
      {
        "id": "mo-k3b6-q3",
        "type": "type-answer",
        "question": "Type \"Read, study\" in Mooré",
        "questionFr": "Écris « Lire, étudier » en mooré",
        "correctAnswer": "Karme",
        "explain": "\"Karme\" = Read, study.",
        "explainFr": "« Karme » = Lire, étudier."
      },
      {
        "id": "mo-k3b6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Zĩnd-y. Lak f sebrã.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Zĩnd-y. Lak f sebrã. »",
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
        "explain": "Sit and open your book.",
        "explainFr": "Asseyez-vous et ouvre ton livre.",
        "act": {
          "scene": "school",
          "line": "Zĩnd-y. Lak f sebrã."
        }
      },
      {
        "id": "mo-k3b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Read, study\" in Mooré?",
        "questionFr": "Comment dit-on « Lire, étudier » en mooré ?",
        "correctAnswer": "Karme",
        "options": [
          "Gʋls-bila",
          "Karme",
          "Kaorengo",
          "Zãmse"
        ],
        "explain": "\"Karme\" = Read, study.",
        "explainFr": "« Karme » = Lire, étudier."
      },
      {
        "id": "mo-k3b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Mooré?",
        "questionFr": "Comment dit-on « Prête-moi » en mooré ?",
        "correctAnswer": "Pẽng-m",
        "options": [
          "Ayo, m ka tar ye",
          "Pẽng-m",
          "Taable",
          "Vʋʋsg"
        ],
        "explain": "\"Penge\" = lend, borrow.",
        "explainFr": "« Penge » = prêter, emprunter."
      },
      {
        "id": "mo-k3b6-q7",
        "type": "multiple-choice",
        "question": "Rasmata has no pen. What does she ask you?",
        "questionFr": "Rasmata n'a pas de stylo. Que te demande-t-elle ?",
        "correctAnswer": "Pẽng-m gʋls-moogo",
        "options": [
          "Pẽng-m gʋls-moogo",
          "Sĩnd-y",
          "Yaa sõama",
          "M ka mi ye"
        ]
      },
      {
        "id": "mo-k3b6-q8",
        "type": "type-answer",
        "question": "Type \"Yes, I have (one)\" in Mooré",
        "questionFr": "Écris « Oui, j'en ai » en mooré",
        "correctAnswer": "N-ye, m tara",
        "explain": "\"N-ye\" = yes.",
        "explainFr": "« N-ye » = oui."
      },
      {
        "id": "mo-k3b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I see, I understand\" in Mooré?",
        "questionFr": "Comment dit-on « Je vois, j'ai compris » en mooré ?",
        "correctAnswer": "Õhõo",
        "options": [
          "Õhõo",
          "M ka mi ye",
          "M ka wʋm ye",
          "M bãngame"
        ],
        "explain": "\"Õhõo\" = I see, I understand.",
        "explainFr": "« Õhõo » = Je vois, j'ai compris."
      },
      {
        "id": "mo-k3b6-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Gʋls f yʋʋr walgã zugu.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Gʋls f yʋʋr walgã zugu. »",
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
          "line": "Gʋls f yʋʋr walgã zugu.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "mo-k3b6-q11",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Mooré",
        "questionFr": "Écris « Écoutez » en mooré",
        "correctAnswer": "Kelg-y",
        "explain": "\"-y\" at the end = all of you: kelg = listen, kelg-y = listen, everyone.",
        "explainFr": "« -y » à la fin = vous tous : kelg = écoute, kelg-y = écoutez."
      },
      {
        "id": "mo-k3b6-q12",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Mooré",
        "questionFr": "Écris « Taisez-vous » en mooré",
        "correctAnswer": "Sĩnd-y",
        "explain": "\"Sĩndi\" = be quiet; \"sĩnd-y\" = be quiet, all of you.",
        "explainFr": "« Sĩndi » = se taire ; « sĩnd-y » = taisez-vous."
      },
      {
        "id": "mo-k3b6-q13",
        "type": "multiple-choice",
        "question": "The teacher: \"Yaa sõama!\" You answer:",
        "questionFr": "L'enseignant : « Yaa sõama ! » Tu réponds :",
        "correctAnswer": "Barka",
        "options": [
          "Barka",
          "Yaa sõama",
          "Maan-m sugri",
          "Ayo"
        ]
      },
      {
        "id": "mo-k3b6-q14",
        "type": "multiple-choice",
        "question": "What does \"Zãmse\" mean?",
        "questionFr": "Que veut dire « Zãmse » ?",
        "correctAnswer": "Learn",
        "options": [
          "Read, study",
          "Learn",
          "Pen, pencil",
          "Letter (of the alphabet)"
        ],
        "correctAnswerFr": "Apprendre",
        "optionsFr": [
          "Lire, étudier",
          "Apprendre",
          "Stylo, crayon",
          "Lettre (de l'alphabet)"
        ],
        "explain": "\"Zãmse\" = Learn.",
        "explainFr": "« Zãmse » = Apprendre."
      },
      {
        "id": "mo-k3b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Karme\" mean?",
        "questionFr": "Que veut dire « Karme » ?",
        "correctAnswer": "Read, study",
        "options": [
          "Reading, lesson",
          "Read, study",
          "Learn",
          "Pen, pencil"
        ],
        "correctAnswerFr": "Lire, étudier",
        "optionsFr": [
          "Lecture, leçon",
          "Lire, étudier",
          "Apprendre",
          "Stylo, crayon"
        ],
        "explain": "\"Karme\" = Read, study.",
        "explainFr": "« Karme » = Lire, étudier."
      },
      {
        "id": "mo-k3b6-q16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vʋʋsg wakat ta! Rɩk f korgo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vʋʋsg wakat ta! Rɩk f korgo. »",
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
          "line": "Vʋʋsg wakat ta! Rɩk f korgo."
        }
      },
      {
        "id": "mo-k3b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Letter (of the alphabet)\" in Mooré?",
        "questionFr": "Comment dit-on « Lettre (de l'alphabet) » en mooré ?",
        "correctAnswer": "Gʋls-bila",
        "options": [
          "Kaorengo",
          "Gʋls-moogo",
          "Karme",
          "Gʋls-bila"
        ],
        "explain": "\"Gʋls-bila\" = Letter (of the alphabet).",
        "explainFr": "« Gʋls-bila » = Lettre (de l'alphabet)."
      },
      {
        "id": "mo-k3b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Mooré?",
        "questionFr": "Comment dit-on « Levez-vous » en mooré ?",
        "correctAnswer": "Yik-y",
        "options": [
          "Yik-y",
          "Yaa sõama",
          "Bilf-bilfu",
          "Sĩnd-y"
        ],
        "explain": "\"Yik-y\" = Stand up (all of you).",
        "explainFr": "« Yik-y » = Levez-vous."
      },
      {
        "id": "mo-k3b6-q19",
        "type": "multiple-choice",
        "question": "The teacher explains. Now you get it. What do you say?",
        "questionFr": "L'enseignant explique. Maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Õhõo!",
        "options": [
          "Õhõo!",
          "M ka wʋm ye",
          "Sĩnd-y",
          "Yel ka be"
        ]
      },
      {
        "id": "mo-k3b6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Mooré?",
        "questionFr": "Comment dit-on « Écrire » en mooré ?",
        "correctAnswer": "Gʋlse",
        "options": [
          "Gʋlse",
          "Gʋls-moogo",
          "Karme",
          "Kaorengo"
        ],
        "explain": "\"Gʋlse\" = Write.",
        "explainFr": "« Gʋlse » = Écrire."
      }
    ]
  },
  {
    "id": "mo-k3b-7",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The classroom test",
    "titleFr": "L'épreuve de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3b7-q1",
        "type": "multiple-choice",
        "question": "The classroom test. The teacher asks a word you do not know. Best answer?",
        "questionFr": "L'épreuve de la classe. L'enseignant demande un mot que tu ne connais pas. Meilleure réponse ?",
        "correctAnswer": "M ka mi ye, maneg n togs",
        "options": [
          "M ka mi ye, maneg n togs",
          "Yaa sõama",
          "Sĩnd-y",
          "Ne y zaabre"
        ],
        "talk": {
          "who": "elder",
          "line": "Gomd-kãngã võor yaa bõe?"
        }
      },
      {
        "id": "mo-k3b7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Mooré?",
        "questionFr": "Comment dit-on « Écrire » en mooré ?",
        "correctAnswer": "Gʋlse",
        "options": [
          "Gʋlse",
          "Gʋls-moogo",
          "Karme",
          "Kaorengo"
        ],
        "explain": "\"Gʋlse\" = Write.",
        "explainFr": "« Gʋlse » = Écrire."
      },
      {
        "id": "mo-k3b7-m2",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vʋʋsg wakat ta! Rɩk f korgo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vʋʋsg wakat ta! Rɩk f korgo. »",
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
          "line": "Vʋʋsg wakat ta! Rɩk f korgo."
        }
      },
      {
        "id": "mo-k3b7-m3",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Kelg-y! Yik-y!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Kelg-y! Yik-y! »",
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
          "line": "Kelg-y! Yik-y!"
        }
      },
      {
        "id": "mo-k3b7-m4",
        "type": "multiple-choice",
        "question": "What does \"N-ye, m tara\" mean?",
        "questionFr": "Que veut dire « N-ye, m tara » ?",
        "correctAnswer": "Yes, I have (one)",
        "options": [
          "Yes, I have (one)",
          "No, I don't have (one)",
          "Rest, break",
          "Do you have a pen?"
        ],
        "correctAnswerFr": "Oui, j'en ai",
        "optionsFr": [
          "Oui, j'en ai",
          "Non, je n'en ai pas",
          "Repos, récréation",
          "As-tu un stylo ?"
        ],
        "explain": "\"N-ye\" = yes.",
        "explainFr": "« N-ye » = oui."
      },
      {
        "id": "mo-k3b7-m5",
        "type": "type-answer",
        "question": "Type \"Yes, I have (one)\" in Mooré",
        "questionFr": "Écris « Oui, j'en ai » en mooré",
        "correctAnswer": "N-ye, m tara",
        "explain": "\"N-ye\" = yes.",
        "explainFr": "« N-ye » = oui."
      },
      {
        "id": "mo-k3b7-m6",
        "type": "type-answer",
        "question": "Type \"I know (it)\" in Mooré",
        "questionFr": "Écris « Je sais » en mooré",
        "correctAnswer": "M bãngame",
        "explain": "\"M bãngame\" = I know (it).",
        "explainFr": "« M bãngame » = Je sais."
      },
      {
        "id": "mo-k3b7-m7",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Mooré",
        "questionFr": "Écris « Écoutez » en mooré",
        "correctAnswer": "Kelg-y",
        "explain": "\"-y\" at the end = all of you: kelg = listen, kelg-y = listen, everyone.",
        "explainFr": "« -y » à la fin = vous tous : kelg = écoute, kelg-y = écoutez."
      },
      {
        "id": "mo-k3b7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again\" in Mooré?",
        "questionFr": "Comment dit-on « Redis-le » en mooré ?",
        "correctAnswer": "Maneg n togs",
        "options": [
          "Maneg n togs",
          "M bãngame",
          "Gomde",
          "M ka mi ye"
        ],
        "explain": "The dictionary's own example: \"Maneg n togs\" = say it once more.",
        "explainFr": "L'exemple du dictionnaire : « Maneg n togs » = dis-le encore une fois."
      },
      {
        "id": "mo-k3b7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Mooré?",
        "questionFr": "Comment dit-on « Levez-vous » en mooré ?",
        "correctAnswer": "Yik-y",
        "options": [
          "Yik-y",
          "Yaa sõama",
          "Bilf-bilfu",
          "Sĩnd-y"
        ],
        "explain": "\"Yik-y\" = Stand up (all of you).",
        "explainFr": "« Yik-y » = Levez-vous."
      },
      {
        "id": "mo-k3b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Gʋlse\" mean?",
        "questionFr": "Que veut dire « Gʋlse » ?",
        "correctAnswer": "Write",
        "options": [
          "Learn",
          "Letter (of the alphabet)",
          "Reading, lesson",
          "Write"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Apprendre",
          "Lettre (de l'alphabet)",
          "Lecture, leçon",
          "Écrire"
        ],
        "explain": "\"Gʋlse\" = Write.",
        "explainFr": "« Gʋlse » = Écrire."
      },
      {
        "id": "mo-k3b7-m11",
        "type": "multiple-choice",
        "question": "You have no pen. What do you answer?",
        "questionFr": "Tu n'as pas de stylo. Que réponds-tu ?",
        "correctAnswer": "Ayo, m ka tar ye",
        "options": [
          "Ayo, m ka tar ye",
          "N-ye, m tara",
          "M bãngame",
          "Yaa sõama"
        ]
      },
      {
        "id": "mo-k3b7-m12",
        "type": "multiple-choice",
        "question": "What does \"Zĩnd-y\" mean?",
        "questionFr": "Que veut dire « Zĩnd-y » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Well done, it is good",
          "Listen (all of you)",
          "Sit down (all of you)",
          "Slowly, little by little"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "C'est bien, bravo",
          "Écoutez",
          "Asseyez-vous",
          "Doucement, petit à petit"
        ],
        "explain": "\"Zĩnd-y\" = Sit down (all of you).",
        "explainFr": "« Zĩnd-y » = Asseyez-vous."
      },
      {
        "id": "mo-k3b7-m13",
        "type": "multiple-choice",
        "question": "What does \"Kelg-y\" mean?",
        "questionFr": "Que veut dire « Kelg-y » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Slowly, little by little",
          "Well done, it is good",
          "Be quiet (all of you)",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Doucement, petit à petit",
          "C'est bien, bravo",
          "Taisez-vous",
          "Écoutez"
        ],
        "explain": "\"-y\" at the end = all of you: kelg = listen, kelg-y = listen, everyone.",
        "explainFr": "« -y » à la fin = vous tous : kelg = écoute, kelg-y = écoutez."
      },
      {
        "id": "mo-k3b7-m14",
        "type": "multiple-choice",
        "question": "What does \"Maneg n togs\" mean?",
        "questionFr": "Que veut dire « Maneg n togs » ?",
        "correctAnswer": "Say it again",
        "options": [
          "Say it again",
          "I know (it)",
          "I don't understand",
          "Word, speech"
        ],
        "correctAnswerFr": "Redis-le",
        "optionsFr": [
          "Redis-le",
          "Je sais",
          "Je ne comprends pas",
          "Parole, mot"
        ],
        "explain": "The dictionary's own example: \"Maneg n togs\" = say it once more.",
        "explainFr": "L'exemple du dictionnaire : « Maneg n togs » = dis-le encore une fois."
      },
      {
        "id": "mo-k3b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Word, speech\" in Mooré?",
        "questionFr": "Comment dit-on « Parole, mot » en mooré ?",
        "correctAnswer": "Gomde",
        "options": [
          "M ka mi ye",
          "Gomde",
          "Maneg n togs",
          "M bãngame"
        ],
        "explain": "\"Gomde\" = Word, speech.",
        "explainFr": "« Gomde » = Parole, mot."
      },
      {
        "id": "mo-k3b7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Learn\" in Mooré?",
        "questionFr": "Comment dit-on « Apprendre » en mooré ?",
        "correctAnswer": "Zãmse",
        "options": [
          "Gʋls-moogo",
          "Gʋlse",
          "Zãmse",
          "Kaorengo"
        ],
        "explain": "\"Zãmse\" = Learn.",
        "explainFr": "« Zãmse » = Apprendre."
      },
      {
        "id": "mo-k3b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Read, study\" in Mooré?",
        "questionFr": "Comment dit-on « Lire, étudier » en mooré ?",
        "correctAnswer": "Karme",
        "options": [
          "Gʋls-bila",
          "Karme",
          "Kaorengo",
          "Zãmse"
        ],
        "explain": "\"Karme\" = Read, study.",
        "explainFr": "« Karme » = Lire, étudier."
      },
      {
        "id": "mo-k3b7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me\" in Mooré?",
        "questionFr": "Comment dit-on « Prête-moi » en mooré ?",
        "correctAnswer": "Pẽng-m",
        "options": [
          "Ayo, m ka tar ye",
          "Pẽng-m",
          "Taable",
          "Vʋʋsg"
        ],
        "explain": "\"Penge\" = lend, borrow.",
        "explainFr": "« Penge » = prêter, emprunter."
      },
      {
        "id": "mo-k3b7-q20",
        "type": "multiple-choice",
        "question": "The teacher smiles: \"Fo zãmsa sõama!\" What does he say?",
        "questionFr": "L'enseignant sourit : « Fo zãmsa sõama ! » Que dit-il ?",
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
          "line": "Fo zãmsa sõama!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "mo-k3c-1",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Piig la a ye: numbers 8-15",
    "titleFr": "Piig la a ye : les nombres 8-15",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3c1-q1",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Mooré?",
        "questionFr": "Comment se forme « onze » en mooré ?",
        "correctAnswer": "Ten and one: piig la a ye",
        "options": [
          "Ten and one: piig la a ye",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix et un : piig la a ye",
        "optionsFr": [
          "Dix et un : piig la a ye",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "mo-k3c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Piig la a ye\" mean?",
        "questionFr": "Que veut dire « Piig la a ye » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Eleven",
          "Fifteen",
          "Thirteen",
          "Fourteen"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Onze",
          "Quinze",
          "Treize",
          "Quatorze"
        ],
        "explain": "\"Piig la a ye\" = ten and one: eleven.",
        "explainFr": "« Piig la a ye » = dix et un : onze."
      },
      {
        "id": "mo-k3c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Piig la a yiibu\" mean?",
        "questionFr": "Que veut dire « Piig la a yiibu » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Twelve",
          "Thirteen",
          "Nine",
          "Fifteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Douze",
          "Treize",
          "Neuf",
          "Quinze"
        ],
        "explain": "\"Piig la a yiibu\" = Twelve.",
        "explainFr": "« Piig la a yiibu » = Douze."
      },
      {
        "id": "mo-k3c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Piig la a tãabo\" mean?",
        "questionFr": "Que veut dire « Piig la a tãabo » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Eleven",
          "Fourteen",
          "Thirteen",
          "Twelve"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Onze",
          "Quatorze",
          "Treize",
          "Douze"
        ],
        "explain": "\"Piig la a tãabo\" = Thirteen.",
        "explainFr": "« Piig la a tãabo » = Treize."
      },
      {
        "id": "mo-k3c1-q5",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Kõ-m bordɩ a nii.\" Give the right number.",
        "questionFr": "Rasmata demande : « Kõ-m bordɩ a nii. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Nii\" = eight.",
        "explainFr": "« Nii » = huit.",
        "act": {
          "scene": "food",
          "line": "Kõ-m bordɩ a nii.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Piig la a naase\" mean?",
        "questionFr": "Que veut dire « Piig la a naase » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Nine",
          "Fourteen",
          "Twelve",
          "Thirteen"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Neuf",
          "Quatorze",
          "Douze",
          "Treize"
        ],
        "explain": "\"Piig la a naase\" = Fourteen.",
        "explainFr": "« Piig la a naase » = Quatorze."
      },
      {
        "id": "mo-k3c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Piig la a nu\" mean?",
        "questionFr": "Que veut dire « Piig la a nu » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Eleven",
          "Fifteen",
          "Fourteen",
          "Thirteen"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Onze",
          "Quinze",
          "Quatorze",
          "Treize"
        ],
        "explain": "\"Piig la a nu\" = Fifteen.",
        "explainFr": "« Piig la a nu » = Quinze."
      },
      {
        "id": "mo-k3c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Nii\" mean?",
        "questionFr": "Que veut dire « Nii » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eight",
          "Twelve",
          "Thirteen",
          "Eleven"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Huit",
          "Douze",
          "Treize",
          "Onze"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3c1-q9",
        "type": "multiple-choice",
        "question": "Yaaba Kulga asks: \"Bordɩ a wɛ.\" Give the right number.",
        "questionFr": "Yaaba Kulga demande : « Bordɩ a wɛ. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Wɛ\" = nine.",
        "explainFr": "« Wɛ » = neuf.",
        "act": {
          "scene": "food",
          "line": "Bordɩ a wɛ.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3c1-q10",
        "type": "multiple-choice",
        "question": "What does \"Wɛ\" mean?",
        "questionFr": "Que veut dire « Wɛ » ?",
        "correctAnswer": "Nine",
        "options": [
          "Fourteen",
          "Nine",
          "Fifteen",
          "Eight"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Quatorze",
          "Neuf",
          "Quinze",
          "Huit"
        ],
        "explain": "\"Wɛ\" = Nine.",
        "explainFr": "« Wɛ » = Neuf."
      },
      {
        "id": "mo-k3c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Mooré?",
        "questionFr": "Comment dit-on « Treize » en mooré ?",
        "correctAnswer": "Piig la a tãabo",
        "options": [
          "Piig la a nu",
          "Piig la a tãabo",
          "Piig la a naase",
          "Wɛ"
        ],
        "explain": "\"Piig la a tãabo\" = Thirteen.",
        "explainFr": "« Piig la a tãabo » = Treize."
      },
      {
        "id": "mo-k3c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Mooré?",
        "questionFr": "Comment dit-on « Quinze » en mooré ?",
        "correctAnswer": "Piig la a nu",
        "options": [
          "Piig la a ye",
          "Wɛ",
          "Piig la a nu",
          "Nii"
        ],
        "explain": "\"Piig la a nu\" = Fifteen.",
        "explainFr": "« Piig la a nu » = Quinze."
      },
      {
        "id": "mo-k3c1-q13",
        "type": "multiple-choice",
        "question": "What is \"piig la a yiibu\"?",
        "questionFr": "Que vaut « piig la a yiibu » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "mo-k3c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Mooré?",
        "questionFr": "Comment dit-on « Huit » en mooré ?",
        "correctAnswer": "Nii",
        "options": [
          "Wɛ",
          "Piig la a tãabo",
          "Piig la a naase",
          "Nii"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Mooré?",
        "questionFr": "Comment dit-on « Quatorze » en mooré ?",
        "correctAnswer": "Piig la a naase",
        "options": [
          "Piig la a naase",
          "Piig la a ye",
          "Piig la a yiibu",
          "Wɛ"
        ],
        "explain": "\"Piig la a naase\" = Fourteen.",
        "explainFr": "« Piig la a naase » = Quatorze."
      },
      {
        "id": "mo-k3c1-q16",
        "type": "type-answer",
        "question": "Type \"Eight\" in Mooré",
        "questionFr": "Écris « Huit » en mooré",
        "correctAnswer": "Nii",
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3c1-q17",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Wa ne laas a piiga.\" Give the right number.",
        "questionFr": "Rasmata demande : « Wa ne laas a piiga. » Donne le bon nombre.",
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
          "line": "Wa ne laas a piiga.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "mo-k3c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Mooré?",
        "questionFr": "Comment dit-on « Neuf » en mooré ?",
        "correctAnswer": "Wɛ",
        "options": [
          "Wɛ",
          "Piig la a ye",
          "Piig la a naase",
          "Piig la a nu"
        ],
        "explain": "\"Wɛ\" = Nine.",
        "explainFr": "« Wɛ » = Neuf."
      },
      {
        "id": "mo-k3c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Mooré?",
        "questionFr": "Comment dit-on « Onze » en mooré ?",
        "correctAnswer": "Piig la a ye",
        "options": [
          "Nii",
          "Piig la a ye",
          "Piig la a naase",
          "Piig la a nu"
        ],
        "explain": "\"Piig la a ye\" = ten and one: eleven.",
        "explainFr": "« Piig la a ye » = dix et un : onze."
      },
      {
        "id": "mo-k3c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Mooré?",
        "questionFr": "Comment dit-on « Douze » en mooré ?",
        "correctAnswer": "Piig la a yiibu",
        "options": [
          "Piig la a yiibu",
          "Piig la a tãabo",
          "Wɛ",
          "Nii"
        ],
        "explain": "\"Piig la a yiibu\" = Twelve.",
        "explainFr": "« Piig la a yiibu » = Douze."
      }
    ]
  },
  {
    "id": "mo-k3c-2",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Pisi: numbers to twenty",
    "titleFr": "Pisi : les nombres jusqu'à vingt",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3c2-q1",
        "type": "multiple-choice",
        "question": "What does \"Piig la a yoobe\" mean?",
        "questionFr": "Que veut dire « Piig la a yoobe » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Twenty",
          "Sixteen",
          "Seventeen",
          "All of us"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Vingt",
          "Seize",
          "Dix-sept",
          "Nous tous"
        ],
        "explain": "\"Piig la a yoobe\" = Sixteen.",
        "explainFr": "« Piig la a yoobe » = Seize."
      },
      {
        "id": "mo-k3c2-q2",
        "type": "multiple-choice",
        "question": "Which number is \"pisi\"?",
        "questionFr": "Quel nombre est « pisi » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "mo-k3c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Piig la a yopoe\" mean?",
        "questionFr": "Que veut dire « Piig la a yopoe » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Nineteen",
          "Sixteen",
          "All of us",
          "Seventeen"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Dix-neuf",
          "Seize",
          "Nous tous",
          "Dix-sept"
        ],
        "explain": "\"Piig la a yopoe\" = Seventeen.",
        "explainFr": "« Piig la a yopoe » = Dix-sept."
      },
      {
        "id": "mo-k3c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Piig la a nii\" mean?",
        "questionFr": "Que veut dire « Piig la a nii » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Eighteen",
          "All of us",
          "Nineteen",
          "Sixteen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Dix-huit",
          "Nous tous",
          "Dix-neuf",
          "Seize"
        ],
        "explain": "\"Piig la a nii\" = Eighteen.",
        "explainFr": "« Piig la a nii » = Dix-huit."
      },
      {
        "id": "mo-k3c2-q5",
        "type": "multiple-choice",
        "question": "What does \"Piig la a wɛ\" mean?",
        "questionFr": "Que veut dire « Piig la a wɛ » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "All of us",
          "Eighteen",
          "Seventeen",
          "Nineteen"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Nous tous",
          "Dix-huit",
          "Dix-sept",
          "Dix-neuf"
        ],
        "explain": "\"Piig la a wɛ\" = Nineteen.",
        "explainFr": "« Piig la a wɛ » = Dix-neuf."
      },
      {
        "id": "mo-k3c2-q6",
        "type": "multiple-choice",
        "question": "Count on: piig la a nu, piig la a yoobe, ...?",
        "questionFr": "Continue : piig la a nu, piig la a yoobe, ... ?",
        "correctAnswer": "Piig la a yopoe",
        "options": [
          "Piig la a yopoe",
          "Piig la a naase",
          "Pisi",
          "Piig la a ye"
        ]
      },
      {
        "id": "mo-k3c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Pisi\" mean?",
        "questionFr": "Que veut dire « Pisi » ?",
        "correctAnswer": "Twenty",
        "options": [
          "Eighteen",
          "Seventeen",
          "Twenty",
          "Number, digit"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Dix-huit",
          "Dix-sept",
          "Vingt",
          "Chiffre"
        ],
        "explain": "\"Pisi\" = twenty. In money it also means 100 francs CFA.",
        "explainFr": "« Pisi » = vingt. En argent, cela veut aussi dire 100 francs CFA."
      },
      {
        "id": "mo-k3c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Tõnd fãa\" mean?",
        "questionFr": "Que veut dire « Tõnd fãa » ?",
        "correctAnswer": "All of us",
        "options": [
          "Twenty",
          "Number, digit",
          "Nineteen",
          "All of us"
        ],
        "correctAnswerFr": "Nous tous",
        "optionsFr": [
          "Vingt",
          "Chiffre",
          "Dix-neuf",
          "Nous tous"
        ],
        "explain": "\"Tõnd fãa\" = All of us.",
        "explainFr": "« Tõnd fãa » = Nous tous."
      },
      {
        "id": "mo-k3c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Sõd-bila\" mean?",
        "questionFr": "Que veut dire « Sõd-bila » ?",
        "correctAnswer": "Number, digit",
        "options": [
          "Number, digit",
          "Eighteen",
          "Twenty",
          "Sixteen"
        ],
        "correctAnswerFr": "Chiffre",
        "optionsFr": [
          "Chiffre",
          "Dix-huit",
          "Vingt",
          "Seize"
        ],
        "explain": "\"Sõd-bila\" = Number, digit.",
        "explainFr": "« Sõd-bila » = Chiffre."
      },
      {
        "id": "mo-k3c2-q10",
        "type": "multiple-choice",
        "question": "Rasmata has 19 mangoes. How does she say 19?",
        "questionFr": "Rasmata a 19 mangues. Comment dit-elle 19 ?",
        "correctAnswer": "Piig la a wɛ",
        "options": [
          "Piig la a wɛ",
          "Piig la a nii",
          "Wɛ",
          "Pisi"
        ]
      },
      {
        "id": "mo-k3c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"All of us\" in Mooré?",
        "questionFr": "Comment dit-on « Nous tous » en mooré ?",
        "correctAnswer": "Tõnd fãa",
        "options": [
          "Piig la a yoobe",
          "Piig la a wɛ",
          "Pisi",
          "Tõnd fãa"
        ],
        "explain": "\"Tõnd fãa\" = All of us.",
        "explainFr": "« Tõnd fãa » = Nous tous."
      },
      {
        "id": "mo-k3c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Mooré?",
        "questionFr": "Comment dit-on « Vingt » en mooré ?",
        "correctAnswer": "Pisi",
        "options": [
          "Piig la a wɛ",
          "Pisi",
          "Piig la a yopoe",
          "Piig la a yoobe"
        ],
        "explain": "\"Pisi\" = twenty. In money it also means 100 francs CFA.",
        "explainFr": "« Pisi » = vingt. En argent, cela veut aussi dire 100 francs CFA."
      },
      {
        "id": "mo-k3c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Number, digit\" in Mooré?",
        "questionFr": "Comment dit-on « Chiffre » en mooré ?",
        "correctAnswer": "Sõd-bila",
        "options": [
          "Piig la a yoobe",
          "Sõd-bila",
          "Piig la a nii",
          "Piig la a wɛ"
        ],
        "explain": "\"Sõd-bila\" = Number, digit.",
        "explainFr": "« Sõd-bila » = Chiffre."
      },
      {
        "id": "mo-k3c2-q14",
        "type": "multiple-choice",
        "question": "At the market, Noaga pays \"pisi\". How much is that in francs CFA?",
        "questionFr": "Au marché, Noaga paie « pisi ». Combien de francs CFA ?",
        "correctAnswer": "100 francs",
        "options": [
          "100 francs",
          "20 francs",
          "2 francs",
          "1000 francs"
        ],
        "explain": "Mossi count money in 5-franc pieces: pisi (20) = 100 F, piiga (10) = 50 F. The dictionary gives both meanings.",
        "explainFr": "Les Mossi comptent l'argent en pièces de 5 F : pisi (20) = 100 F, piiga (10) = 50 F. Le dictionnaire donne les deux sens."
      },
      {
        "id": "mo-k3c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Mooré?",
        "questionFr": "Comment dit-on « Dix-neuf » en mooré ?",
        "correctAnswer": "Piig la a wɛ",
        "options": [
          "Piig la a yoobe",
          "Piig la a nii",
          "Tõnd fãa",
          "Piig la a wɛ"
        ],
        "explain": "\"Piig la a wɛ\" = Nineteen.",
        "explainFr": "« Piig la a wɛ » = Dix-neuf."
      },
      {
        "id": "mo-k3c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Mooré?",
        "questionFr": "Comment dit-on « Seize » en mooré ?",
        "correctAnswer": "Piig la a yoobe",
        "options": [
          "Pisi",
          "Piig la a yoobe",
          "Piig la a wɛ",
          "Piig la a yopoe"
        ],
        "explain": "\"Piig la a yoobe\" = Sixteen.",
        "explainFr": "« Piig la a yoobe » = Seize."
      },
      {
        "id": "mo-k3c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Mooré?",
        "questionFr": "Comment dit-on « Dix-sept » en mooré ?",
        "correctAnswer": "Piig la a yopoe",
        "options": [
          "Piig la a nii",
          "Tõnd fãa",
          "Piig la a yopoe",
          "Pisi"
        ],
        "explain": "\"Piig la a yopoe\" = Seventeen.",
        "explainFr": "« Piig la a yopoe » = Dix-sept."
      },
      {
        "id": "mo-k3c2-q18",
        "type": "multiple-choice",
        "question": "\"Tõnd fãa, tõnd yaa a pisi.\" How many are you?",
        "questionFr": "« Tõnd fãa, tõnd yaa a pisi. » Combien êtes-vous ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "10",
          "2"
        ],
        "explain": "\"Tõnd fãa\" = all of us, \"tõnd yaa a …\" = we are ….",
        "explainFr": "« Tõnd fãa » = nous tous, « tõnd yaa a … » = nous sommes …."
      },
      {
        "id": "mo-k3c2-q19",
        "type": "type-answer",
        "question": "Type \"Twenty\" in Mooré",
        "questionFr": "Écris « Vingt » en mooré",
        "correctAnswer": "Pisi",
        "explain": "\"Pisi\" = twenty. In money it also means 100 francs CFA.",
        "explainFr": "« Pisi » = vingt. En argent, cela veut aussi dire 100 francs CFA."
      },
      {
        "id": "mo-k3c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Mooré?",
        "questionFr": "Comment dit-on « Dix-huit » en mooré ?",
        "correctAnswer": "Piig la a nii",
        "options": [
          "Piig la a yoobe",
          "Piig la a nii",
          "Tõnd fãa",
          "Sõd-bila"
        ],
        "explain": "\"Piig la a nii\" = Eighteen.",
        "explainFr": "« Piig la a nii » = Dix-huit."
      }
    ]
  },
  {
    "id": "mo-k3c-3",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Fo tara yʋʋm a wãna? How old are you?",
    "titleFr": "Fo tara yʋʋm a wãna ? Quel âge as-tu ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3c3-q1",
        "type": "multiple-choice",
        "question": "Noaga: \"Fo tara yʋʋm a wãna?\" What does he ask?",
        "questionFr": "Noaga : « Fo tara yʋʋm a wãna ? » Que demande-t-il ?",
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
          "line": "Fo tara yʋʋm a wãna?",
          "reply": "M tara yʋʋm a piig la a yiibu!"
        }
      },
      {
        "id": "mo-k3c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Fo tara yʋʋm a wãna?\" mean?",
        "questionFr": "Que veut dire « Fo tara yʋʋm a wãna? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "Younger brother or sister",
          "How old are you?",
          "Year",
          "Older brother or sister"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "Cadet(te)",
          "Quel âge as-tu ?",
          "Année",
          "Aîné(e)"
        ],
        "explain": "The dictionary's own example: \"you have years how many?\"",
        "explainFr": "L'exemple du dictionnaire : « tu as combien d'années ? »"
      },
      {
        "id": "mo-k3c3-q3",
        "type": "multiple-choice",
        "question": "What does \"M tara yʋʋm a …\" mean?",
        "questionFr": "Que veut dire « M tara yʋʋm a … » ?",
        "correctAnswer": "I am … years old",
        "options": [
          "Younger brother or sister",
          "I am … years old",
          "Small, young",
          "Older brother or sister"
        ],
        "correctAnswerFr": "J'ai … ans",
        "optionsFr": [
          "Cadet(te)",
          "J'ai … ans",
          "Petit, jeune",
          "Aîné(e)"
        ],
        "explain": "\"M tara yʋʋm a piiga\" = I am ten (I have ten years).",
        "explainFr": "« M tara yʋʋm a piiga » = j'ai dix ans."
      },
      {
        "id": "mo-k3c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Yʋʋmde\" mean?",
        "questionFr": "Que veut dire « Yʋʋmde » ?",
        "correctAnswer": "Year",
        "options": [
          "Older brother or sister",
          "I am … years old",
          "Small, young",
          "Year"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "Aîné(e)",
          "J'ai … ans",
          "Petit, jeune",
          "Année"
        ],
        "explain": "\"Yʋʋmde\" = a year; plural \"yʋʋma\".",
        "explainFr": "« Yʋʋmde » = une année ; pluriel « yʋʋma »."
      },
      {
        "id": "mo-k3c3-q5",
        "type": "multiple-choice",
        "question": "Noaga: \"M tara yʋʋm a piig la a yiibu.\" How old is he?",
        "questionFr": "Noaga : « M tara yʋʋm a piig la a yiibu. » Quel âge a-t-il ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "mo-k3c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Kẽema\" mean?",
        "questionFr": "Que veut dire « Kẽema » ?",
        "correctAnswer": "Older brother or sister",
        "options": [
          "Small, young",
          "Older brother or sister",
          "Younger brother or sister",
          "I am … years old"
        ],
        "correctAnswerFr": "Aîné(e)",
        "optionsFr": [
          "Petit, jeune",
          "Aîné(e)",
          "Cadet(te)",
          "J'ai … ans"
        ],
        "explain": "\"Kẽema\" = Older brother or sister.",
        "explainFr": "« Kẽema » = Aîné(e)."
      },
      {
        "id": "mo-k3c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Yao\" mean?",
        "questionFr": "Que veut dire « Yao » ?",
        "correctAnswer": "Younger brother or sister",
        "options": [
          "How old are you?",
          "Younger brother or sister",
          "Older brother or sister",
          "Small, young"
        ],
        "correctAnswerFr": "Cadet(te)",
        "optionsFr": [
          "Quel âge as-tu ?",
          "Cadet(te)",
          "Aîné(e)",
          "Petit, jeune"
        ],
        "explain": "\"Yao\" = Younger brother or sister.",
        "explainFr": "« Yao » = Cadet(te)."
      },
      {
        "id": "mo-k3c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Bila\" mean?",
        "questionFr": "Que veut dire « Bila » ?",
        "correctAnswer": "Small, young",
        "options": [
          "Small, young",
          "Year",
          "Older brother or sister",
          "Younger brother or sister"
        ],
        "correctAnswerFr": "Petit, jeune",
        "optionsFr": [
          "Petit, jeune",
          "Année",
          "Aîné(e)",
          "Cadet(te)"
        ],
        "explain": "\"Bila\" = Small, young.",
        "explainFr": "« Bila » = Petit, jeune."
      },
      {
        "id": "mo-k3c3-q9",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "M tara yʋʋm a piiga"
      },
      {
        "id": "mo-k3c3-q10",
        "type": "type-answer",
        "question": "Type \"Younger brother or sister\" in Mooré",
        "questionFr": "Écris « Cadet(te) » en mooré",
        "correctAnswer": "Yao",
        "explain": "\"Yao\" = Younger brother or sister.",
        "explainFr": "« Yao » = Cadet(te)."
      },
      {
        "id": "mo-k3c3-q11",
        "type": "type-answer",
        "question": "Type \"Year\" in Mooré",
        "questionFr": "Écris « Année » en mooré",
        "correctAnswer": "Yʋʋmde",
        "explain": "\"Yʋʋmde\" = a year; plural \"yʋʋma\".",
        "explainFr": "« Yʋʋmde » = une année ; pluriel « yʋʋma »."
      },
      {
        "id": "mo-k3c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Small, young\" in Mooré?",
        "questionFr": "Comment dit-on « Petit, jeune » en mooré ?",
        "correctAnswer": "Bila",
        "options": [
          "M tara yʋʋm a …",
          "Bila",
          "Yʋʋmde",
          "Kẽema"
        ],
        "explain": "\"Bila\" = Small, young.",
        "explainFr": "« Bila » = Petit, jeune."
      },
      {
        "id": "mo-k3c3-q13",
        "type": "multiple-choice",
        "question": "Rasmata is 14, Noaga 12. What is Rasmata to Noaga?",
        "questionFr": "Rasmata a 14 ans, Noaga 12. Que représente Rasmata pour Noaga ?",
        "correctAnswer": "Kẽema",
        "options": [
          "Kẽema",
          "Yao",
          "Naaba",
          "Sãana"
        ],
        "explain": "\"Kẽema\" = the older brother or sister; Noaga is her \"yao\", the younger one.",
        "explainFr": "« Kẽema » = l'aîné(e) ; Noaga est son « yao », le cadet."
      },
      {
        "id": "mo-k3c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Mooré?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en mooré ?",
        "correctAnswer": "Fo tara yʋʋm a wãna?",
        "options": [
          "Fo tara yʋʋm a wãna?",
          "M tara yʋʋm a …",
          "Kẽema",
          "Bila"
        ],
        "explain": "The dictionary's own example: \"you have years how many?\"",
        "explainFr": "L'exemple du dictionnaire : « tu as combien d'années ? »"
      },
      {
        "id": "mo-k3c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Older brother or sister\" in Mooré?",
        "questionFr": "Comment dit-on « Aîné(e) » en mooré ?",
        "correctAnswer": "Kẽema",
        "options": [
          "Yʋʋmde",
          "Bila",
          "Fo tara yʋʋm a wãna?",
          "Kẽema"
        ],
        "explain": "\"Kẽema\" = Older brother or sister.",
        "explainFr": "« Kẽema » = Aîné(e)."
      },
      {
        "id": "mo-k3c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am … years old\" in Mooré?",
        "questionFr": "Comment dit-on « J'ai … ans » en mooré ?",
        "correctAnswer": "M tara yʋʋm a …",
        "options": [
          "Yʋʋmde",
          "Yao",
          "M tara yʋʋm a …",
          "Fo tara yʋʋm a wãna?"
        ],
        "explain": "\"M tara yʋʋm a piiga\" = I am ten (I have ten years).",
        "explainFr": "« M tara yʋʋm a piiga » = j'ai dix ans."
      },
      {
        "id": "mo-k3c3-q17",
        "type": "multiple-choice",
        "question": "Yaaba Kulga: \"M tara yʋʋm pis-yoobe.\" Is she young?",
        "questionFr": "Yaaba Kulga : « M tara yʋʋm pis-yoobe. » Est-elle jeune ?",
        "correctAnswer": "No, she is 60",
        "options": [
          "No, she is 60",
          "Yes, she is 6",
          "Yes, she is 16",
          "No, she is 20"
        ],
        "correctAnswerFr": "Non, elle a 60 ans",
        "optionsFr": [
          "Non, elle a 60 ans",
          "Oui, elle a 6 ans",
          "Oui, elle a 16 ans",
          "Non, elle a 20 ans"
        ],
        "explain": "\"Pis-yoobe\" = sixty: \"pis-\" = tens, \"yoobe\" = six.",
        "explainFr": "« Pis-yoobe » = soixante : « pis- » = dizaines, « yoobe » = six."
      },
      {
        "id": "mo-k3c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Younger brother or sister\" in Mooré?",
        "questionFr": "Comment dit-on « Cadet(te) » en mooré ?",
        "correctAnswer": "Yao",
        "options": [
          "M tara yʋʋm a …",
          "Kẽema",
          "Bila",
          "Yao"
        ],
        "explain": "\"Yao\" = Younger brother or sister.",
        "explainFr": "« Yao » = Cadet(te)."
      },
      {
        "id": "mo-k3c3-q19",
        "type": "type-answer",
        "question": "Type \"Older brother or sister\" in Mooré",
        "questionFr": "Écris « Aîné(e) » en mooré",
        "correctAnswer": "Kẽema",
        "explain": "\"Kẽema\" = Older brother or sister.",
        "explainFr": "« Kẽema » = Aîné(e)."
      },
      {
        "id": "mo-k3c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Mooré?",
        "questionFr": "Comment dit-on « Année » en mooré ?",
        "correctAnswer": "Yʋʋmde",
        "options": [
          "Fo tara yʋʋm a wãna?",
          "Yao",
          "M tara yʋʋm a …",
          "Yʋʋmde"
        ],
        "explain": "\"Yʋʋmde\" = a year; plural \"yʋʋma\".",
        "explainFr": "« Yʋʋmde » = une année ; pluriel « yʋʋma »."
      }
    ]
  },
  {
    "id": "mo-k3c-4",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Daar tẽegre: birthdays",
    "titleFr": "Daar tẽegre : les anniversaires",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3c4-q1",
        "type": "multiple-choice",
        "question": "Rasmata: \"Rũndã yaa m daar tẽegre!\" What do you say?",
        "questionFr": "Rasmata : « Rũndã yaa m daar tẽegre ! » Que dis-tu ?",
        "correctAnswer": "Wẽnd na kõ-f yõ-woko!",
        "options": [
          "Wẽnd na kõ-f yõ-woko!",
          "Wẽnd na kõ-d bilfu!",
          "Maan-m sugri!",
          "Sĩnd-y!"
        ],
        "talk": {
          "who": "ada",
          "line": "Rũndã yaa m daar tẽegre!",
          "wave": true,
          "reply": "Barka!"
        }
      },
      {
        "id": "mo-k3c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Daar tẽegre\" mean?",
        "questionFr": "Que veut dire « Daar tẽegre » ?",
        "correctAnswer": "Birthday, anniversary",
        "options": [
          "Birthday, anniversary",
          "Joy, happiness",
          "Today is my birthday",
          "Today"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Anniversaire",
          "Joie, bonheur",
          "Aujourd'hui c'est mon anniversaire",
          "Aujourd'hui"
        ],
        "explain": "\"Daare\" = day, \"tẽegre\" = remembering: the day you remember.",
        "explainFr": "« Daare » = jour, « tẽegre » = souvenir : le jour dont on se souvient."
      },
      {
        "id": "mo-k3c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Wẽnd na kõ-f yõ-woko\" mean?",
        "questionFr": "Que veut dire « Wẽnd na kõ-f yõ-woko » ?",
        "correctAnswer": "May God give you a long life",
        "options": [
          "Joy, happiness",
          "Today",
          "May God give you a long life",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Que Dieu te donne longue vie",
        "optionsFr": [
          "Joie, bonheur",
          "Aujourd'hui",
          "Que Dieu te donne longue vie",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "From the dictionary: the blessing for a long life (\"a long nose\" = a long breath of life).",
        "explainFr": "Du dictionnaire : la bénédiction pour une longue vie."
      },
      {
        "id": "mo-k3c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Kũuni\" mean?",
        "questionFr": "Que veut dire « Kũuni » ?",
        "correctAnswer": "Gift",
        "options": [
          "Today",
          "Gift",
          "Birthday, anniversary",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Aujourd'hui",
          "Cadeau",
          "Anniversaire",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Kũuni\" = Gift.",
        "explainFr": "« Kũuni » = Cadeau."
      },
      {
        "id": "mo-k3c4-q5",
        "type": "multiple-choice",
        "question": "You give Rasmata a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Rasmata. Comment ça se dit ?",
        "correctAnswer": "Kũuni",
        "options": [
          "Kũuni",
          "Sũ-noogo",
          "Yʋʋmde",
          "Sõd-bila"
        ]
      },
      {
        "id": "mo-k3c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Sũ-noogo\" mean?",
        "questionFr": "Que veut dire « Sũ-noogo » ?",
        "correctAnswer": "Joy, happiness",
        "options": [
          "Joy, happiness",
          "Birthday, anniversary",
          "Gift",
          "Today"
        ],
        "correctAnswerFr": "Joie, bonheur",
        "optionsFr": [
          "Joie, bonheur",
          "Anniversaire",
          "Cadeau",
          "Aujourd'hui"
        ],
        "explain": "\"Sũuri\" = heart, \"noogo\" = sweet: a sweet heart.",
        "explainFr": "« Sũuri » = cœur, « noogo » = doux : un cœur doux."
      },
      {
        "id": "mo-k3c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Rũnda\" mean?",
        "questionFr": "Que veut dire « Rũnda » ?",
        "correctAnswer": "Today",
        "options": [
          "Gift",
          "May God give you a long life",
          "Today",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Cadeau",
          "Que Dieu te donne longue vie",
          "Aujourd'hui",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Rũnda\" = Today.",
        "explainFr": "« Rũnda » = Aujourd'hui."
      },
      {
        "id": "mo-k3c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Rũndã yaa m daar tẽegre\" mean?",
        "questionFr": "Que veut dire « Rũndã yaa m daar tẽegre » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "Gift",
          "Birthday, anniversary",
          "May God give you a long life",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Cadeau",
          "Anniversaire",
          "Que Dieu te donne longue vie",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Rũndã yaa m daar tẽegre\" = Today is my birthday.",
        "explainFr": "« Rũndã yaa m daar tẽegre » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "mo-k3c4-q9",
        "type": "multiple-choice",
        "question": "Rasmata is 13 today. How does she say it?",
        "questionFr": "Rasmata a 13 ans aujourd'hui. Comment le dit-elle ?",
        "correctAnswer": "M tara yʋʋm a piig la a tãabo",
        "options": [
          "M tara yʋʋm a piig la a tãabo",
          "M tara yʋʋm a tãabo",
          "M tara yʋʋm a pisi",
          "M tara yʋʋm a piiga"
        ]
      },
      {
        "id": "mo-k3c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Mooré?",
        "questionFr": "Comment dit-on « Cadeau » en mooré ?",
        "correctAnswer": "Kũuni",
        "options": [
          "Daar tẽegre",
          "Kũuni",
          "Rũndã yaa m daar tẽegre",
          "Rũnda"
        ],
        "explain": "\"Kũuni\" = Gift.",
        "explainFr": "« Kũuni » = Cadeau."
      },
      {
        "id": "mo-k3c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Mooré?",
        "questionFr": "Comment dit-on « Aujourd'hui » en mooré ?",
        "correctAnswer": "Rũnda",
        "options": [
          "Kũuni",
          "Wẽnd na kõ-f yõ-woko",
          "Daar tẽegre",
          "Rũnda"
        ],
        "explain": "\"Rũnda\" = Today.",
        "explainFr": "« Rũnda » = Aujourd'hui."
      },
      {
        "id": "mo-k3c4-q12",
        "type": "type-answer",
        "question": "Type \"Birthday, anniversary\" in Mooré",
        "questionFr": "Écris « Anniversaire » en mooré",
        "correctAnswer": "Daar tẽegre",
        "explain": "\"Daare\" = day, \"tẽegre\" = remembering: the day you remember.",
        "explainFr": "« Daare » = jour, « tẽegre » = souvenir : le jour dont on se souvient."
      },
      {
        "id": "mo-k3c4-q13",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Wa ne rɩɩbã, yaa sũ-noogo!\"",
        "questionFr": "Fais ce que demande Rasmata : « Wa ne rɩɩbã, yaa sũ-noogo! »",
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
        "explain": "A birthday meal: bring the food (\"yaa sũ-noogo\" = it is a joy).",
        "explainFr": "Un repas d'anniversaire : apporte le repas (« yaa sũ-noogo » = c'est la joie).",
        "act": {
          "scene": "kitchen",
          "line": "Wa ne rɩɩbã, yaa sũ-noogo!",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Mooré?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en mooré ?",
        "correctAnswer": "Rũndã yaa m daar tẽegre",
        "options": [
          "Kũuni",
          "Wẽnd na kõ-f yõ-woko",
          "Rũndã yaa m daar tẽegre",
          "Daar tẽegre"
        ],
        "explain": "\"Rũndã yaa m daar tẽegre\" = Today is my birthday.",
        "explainFr": "« Rũndã yaa m daar tẽegre » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "mo-k3c4-q15",
        "type": "type-answer",
        "question": "Type \"Joy, happiness\" in Mooré",
        "questionFr": "Écris « Joie, bonheur » en mooré",
        "correctAnswer": "Sũ-noogo",
        "explain": "\"Sũuri\" = heart, \"noogo\" = sweet: a sweet heart.",
        "explainFr": "« Sũuri » = cœur, « noogo » = doux : un cœur doux."
      },
      {
        "id": "mo-k3c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"May God give you a long life\" in Mooré?",
        "questionFr": "Comment dit-on « Que Dieu te donne longue vie » en mooré ?",
        "correctAnswer": "Wẽnd na kõ-f yõ-woko",
        "options": [
          "Sũ-noogo",
          "Kũuni",
          "Rũndã yaa m daar tẽegre",
          "Wẽnd na kõ-f yõ-woko"
        ],
        "explain": "From the dictionary: the blessing for a long life (\"a long nose\" = a long breath of life).",
        "explainFr": "Du dictionnaire : la bénédiction pour une longue vie."
      },
      {
        "id": "mo-k3c4-q17",
        "type": "type-answer",
        "question": "Wish Rasmata a long life for her birthday.",
        "questionFr": "Souhaite longue vie à Rasmata pour son anniversaire.",
        "correctAnswer": "Wẽnd na kõ-f yõ-woko"
      },
      {
        "id": "mo-k3c4-q18",
        "type": "type-answer",
        "question": "Type \"Gift\" in Mooré",
        "questionFr": "Écris « Cadeau » en mooré",
        "correctAnswer": "Kũuni",
        "explain": "\"Kũuni\" = Gift.",
        "explainFr": "« Kũuni » = Cadeau."
      },
      {
        "id": "mo-k3c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Joy, happiness\" in Mooré?",
        "questionFr": "Comment dit-on « Joie, bonheur » en mooré ?",
        "correctAnswer": "Sũ-noogo",
        "options": [
          "Sũ-noogo",
          "Kũuni",
          "Daar tẽegre",
          "Rũnda"
        ],
        "explain": "\"Sũuri\" = heart, \"noogo\" = sweet: a sweet heart.",
        "explainFr": "« Sũuri » = cœur, « noogo » = doux : un cœur doux."
      },
      {
        "id": "mo-k3c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday, anniversary\" in Mooré?",
        "questionFr": "Comment dit-on « Anniversaire » en mooré ?",
        "correctAnswer": "Daar tẽegre",
        "options": [
          "Wẽnd na kõ-f yõ-woko",
          "Sũ-noogo",
          "Daar tẽegre",
          "Rũnda"
        ],
        "explain": "\"Daare\" = day, \"tẽegre\" = remembering: the day you remember.",
        "explainFr": "« Daare » = jour, « tẽegre » = souvenir : le jour dont on se souvient."
      }
    ]
  },
  {
    "id": "mo-k3c-5",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the numbers chest",
    "titleFr": "Révision : le coffre des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3c5-q1",
        "type": "multiple-choice",
        "question": "Yaaba Kulga: \"M tara yʋʋm pis-yoobe.\" Is she young?",
        "questionFr": "Yaaba Kulga : « M tara yʋʋm pis-yoobe. » Est-elle jeune ?",
        "correctAnswer": "No, she is 60",
        "options": [
          "No, she is 60",
          "Yes, she is 6",
          "Yes, she is 16",
          "No, she is 20"
        ],
        "correctAnswerFr": "Non, elle a 60 ans",
        "optionsFr": [
          "Non, elle a 60 ans",
          "Oui, elle a 6 ans",
          "Oui, elle a 16 ans",
          "Non, elle a 20 ans"
        ],
        "explain": "\"Pis-yoobe\" = sixty: \"pis-\" = tens, \"yoobe\" = six.",
        "explainFr": "« Pis-yoobe » = soixante : « pis- » = dizaines, « yoobe » = six."
      },
      {
        "id": "mo-k3c5-q2",
        "type": "multiple-choice",
        "question": "Count on: piig la a nu, piig la a yoobe, ...?",
        "questionFr": "Continue : piig la a nu, piig la a yoobe, ... ?",
        "correctAnswer": "Piig la a yopoe",
        "options": [
          "Piig la a yopoe",
          "Piig la a naase",
          "Pisi",
          "Piig la a ye"
        ]
      },
      {
        "id": "mo-k3c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday, anniversary\" in Mooré?",
        "questionFr": "Comment dit-on « Anniversaire » en mooré ?",
        "correctAnswer": "Daar tẽegre",
        "options": [
          "Wẽnd na kõ-f yõ-woko",
          "Sũ-noogo",
          "Daar tẽegre",
          "Rũnda"
        ],
        "explain": "\"Daare\" = day, \"tẽegre\" = remembering: the day you remember.",
        "explainFr": "« Daare » = jour, « tẽegre » = souvenir : le jour dont on se souvient."
      },
      {
        "id": "mo-k3c5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Mooré?",
        "questionFr": "Comment dit-on « Dix-huit » en mooré ?",
        "correctAnswer": "Piig la a nii",
        "options": [
          "Piig la a yoobe",
          "Piig la a nii",
          "Tõnd fãa",
          "Sõd-bila"
        ],
        "explain": "\"Piig la a nii\" = Eighteen.",
        "explainFr": "« Piig la a nii » = Dix-huit."
      },
      {
        "id": "mo-k3c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"I am … years old\" in Mooré?",
        "questionFr": "Comment dit-on « J'ai … ans » en mooré ?",
        "correctAnswer": "M tara yʋʋm a …",
        "options": [
          "Yʋʋmde",
          "Yao",
          "M tara yʋʋm a …",
          "Fo tara yʋʋm a wãna?"
        ],
        "explain": "\"M tara yʋʋm a piiga\" = I am ten (I have ten years).",
        "explainFr": "« M tara yʋʋm a piiga » = j'ai dix ans."
      },
      {
        "id": "mo-k3c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Kũuni\" mean?",
        "questionFr": "Que veut dire « Kũuni » ?",
        "correctAnswer": "Gift",
        "options": [
          "Today",
          "Gift",
          "Birthday, anniversary",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Aujourd'hui",
          "Cadeau",
          "Anniversaire",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Kũuni\" = Gift.",
        "explainFr": "« Kũuni » = Cadeau."
      },
      {
        "id": "mo-k3c5-q7",
        "type": "multiple-choice",
        "question": "You give Rasmata a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Rasmata. Comment ça se dit ?",
        "correctAnswer": "Kũuni",
        "options": [
          "Kũuni",
          "Sũ-noogo",
          "Yʋʋmde",
          "Sõd-bila"
        ]
      },
      {
        "id": "mo-k3c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Mooré?",
        "questionFr": "Comment dit-on « Quatorze » en mooré ?",
        "correctAnswer": "Piig la a naase",
        "options": [
          "Piig la a naase",
          "Piig la a ye",
          "Piig la a yiibu",
          "Wɛ"
        ],
        "explain": "\"Piig la a naase\" = Fourteen.",
        "explainFr": "« Piig la a naase » = Quatorze."
      },
      {
        "id": "mo-k3c5-q9",
        "type": "multiple-choice",
        "question": "Yaaba Kulga asks: \"Bordɩ a wɛ.\" Give the right number.",
        "questionFr": "Yaaba Kulga demande : « Bordɩ a wɛ. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Wɛ\" = nine.",
        "explainFr": "« Wɛ » = neuf.",
        "act": {
          "scene": "food",
          "line": "Bordɩ a wɛ.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Mooré?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en mooré ?",
        "correctAnswer": "Fo tara yʋʋm a wãna?",
        "options": [
          "Fo tara yʋʋm a wãna?",
          "M tara yʋʋm a …",
          "Kẽema",
          "Bila"
        ],
        "explain": "The dictionary's own example: \"you have years how many?\"",
        "explainFr": "L'exemple du dictionnaire : « tu as combien d'années ? »"
      },
      {
        "id": "mo-k3c5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Mooré?",
        "questionFr": "Comment dit-on « Quinze » en mooré ?",
        "correctAnswer": "Piig la a nu",
        "options": [
          "Piig la a ye",
          "Wɛ",
          "Piig la a nu",
          "Nii"
        ],
        "explain": "\"Piig la a nu\" = Fifteen.",
        "explainFr": "« Piig la a nu » = Quinze."
      },
      {
        "id": "mo-k3c5-q12",
        "type": "multiple-choice",
        "question": "What does \"Piig la a ye\" mean?",
        "questionFr": "Que veut dire « Piig la a ye » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Eleven",
          "Fifteen",
          "Thirteen",
          "Fourteen"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Onze",
          "Quinze",
          "Treize",
          "Quatorze"
        ],
        "explain": "\"Piig la a ye\" = ten and one: eleven.",
        "explainFr": "« Piig la a ye » = dix et un : onze."
      },
      {
        "id": "mo-k3c5-q13",
        "type": "multiple-choice",
        "question": "What does \"Tõnd fãa\" mean?",
        "questionFr": "Que veut dire « Tõnd fãa » ?",
        "correctAnswer": "All of us",
        "options": [
          "Twenty",
          "Number, digit",
          "Nineteen",
          "All of us"
        ],
        "correctAnswerFr": "Nous tous",
        "optionsFr": [
          "Vingt",
          "Chiffre",
          "Dix-neuf",
          "Nous tous"
        ],
        "explain": "\"Tõnd fãa\" = All of us.",
        "explainFr": "« Tõnd fãa » = Nous tous."
      },
      {
        "id": "mo-k3c5-q14",
        "type": "type-answer",
        "question": "Type \"Year\" in Mooré",
        "questionFr": "Écris « Année » en mooré",
        "correctAnswer": "Yʋʋmde",
        "explain": "\"Yʋʋmde\" = a year; plural \"yʋʋma\".",
        "explainFr": "« Yʋʋmde » = une année ; pluriel « yʋʋma »."
      },
      {
        "id": "mo-k3c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Mooré?",
        "questionFr": "Comment dit-on « Huit » en mooré ?",
        "correctAnswer": "Nii",
        "options": [
          "Wɛ",
          "Piig la a tãabo",
          "Piig la a naase",
          "Nii"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3c5-q16",
        "type": "multiple-choice",
        "question": "Do what Rasmata asks: \"Wa ne rɩɩbã, yaa sũ-noogo!\"",
        "questionFr": "Fais ce que demande Rasmata : « Wa ne rɩɩbã, yaa sũ-noogo! »",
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
        "explain": "A birthday meal: bring the food (\"yaa sũ-noogo\" = it is a joy).",
        "explainFr": "Un repas d'anniversaire : apporte le repas (« yaa sũ-noogo » = c'est la joie).",
        "act": {
          "scene": "kitchen",
          "line": "Wa ne rɩɩbã, yaa sũ-noogo!",
          "npc": "woman"
        }
      },
      {
        "id": "mo-k3c5-q17",
        "type": "type-answer",
        "question": "Type \"Birthday, anniversary\" in Mooré",
        "questionFr": "Écris « Anniversaire » en mooré",
        "correctAnswer": "Daar tẽegre",
        "explain": "\"Daare\" = day, \"tẽegre\" = remembering: the day you remember.",
        "explainFr": "« Daare » = jour, « tẽegre » = souvenir : le jour dont on se souvient."
      },
      {
        "id": "mo-k3c5-q18",
        "type": "multiple-choice",
        "question": "What does \"Piig la a wɛ\" mean?",
        "questionFr": "Que veut dire « Piig la a wɛ » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "All of us",
          "Eighteen",
          "Seventeen",
          "Nineteen"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Nous tous",
          "Dix-huit",
          "Dix-sept",
          "Dix-neuf"
        ],
        "explain": "\"Piig la a wɛ\" = Nineteen.",
        "explainFr": "« Piig la a wɛ » = Dix-neuf."
      },
      {
        "id": "mo-k3c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Mooré?",
        "questionFr": "Comment dit-on « Dix-neuf » en mooré ?",
        "correctAnswer": "Piig la a wɛ",
        "options": [
          "Piig la a yoobe",
          "Piig la a nii",
          "Tõnd fãa",
          "Piig la a wɛ"
        ],
        "explain": "\"Piig la a wɛ\" = Nineteen.",
        "explainFr": "« Piig la a wɛ » = Dix-neuf."
      },
      {
        "id": "mo-k3c5-q20",
        "type": "multiple-choice",
        "question": "What does \"M tara yʋʋm a …\" mean?",
        "questionFr": "Que veut dire « M tara yʋʋm a … » ?",
        "correctAnswer": "I am … years old",
        "options": [
          "Younger brother or sister",
          "I am … years old",
          "Small, young",
          "Older brother or sister"
        ],
        "correctAnswerFr": "J'ai … ans",
        "optionsFr": [
          "Cadet(te)",
          "J'ai … ans",
          "Petit, jeune",
          "Aîné(e)"
        ],
        "explain": "\"M tara yʋʋm a piiga\" = I am ten (I have ten years).",
        "explainFr": "« M tara yʋʋm a piiga » = j'ai dix ans."
      }
    ]
  },
  {
    "id": "mo-k3c-6",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Rasmata's birthday",
    "titleFr": "L'anniversaire de Rasmata",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3c6-q1",
        "type": "multiple-choice",
        "question": "Rasmata's birthday party. Noaga asks her \"Fo tara yʋʋm a wãna?\" She is 13. What does she say?",
        "questionFr": "La fête de Rasmata. Noaga lui demande « Fo tara yʋʋm a wãna ? » Elle a 13 ans. Que dit-elle ?",
        "correctAnswer": "M tara yʋʋm a piig la a tãabo",
        "options": [
          "M tara yʋʋm a piig la a tãabo",
          "M tara yʋʋm a piig la a yoobe",
          "M tara yʋʋm a pisi",
          "M ka mi ye"
        ]
      },
      {
        "id": "mo-k3c6-q2",
        "type": "type-answer",
        "question": "Type \"Twenty\" in Mooré",
        "questionFr": "Écris « Vingt » en mooré",
        "correctAnswer": "Pisi",
        "explain": "\"Pisi\" = twenty. In money it also means 100 francs CFA.",
        "explainFr": "« Pisi » = vingt. En argent, cela veut aussi dire 100 francs CFA."
      },
      {
        "id": "mo-k3c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Daar tẽegre\" mean?",
        "questionFr": "Que veut dire « Daar tẽegre » ?",
        "correctAnswer": "Birthday, anniversary",
        "options": [
          "Birthday, anniversary",
          "Joy, happiness",
          "Today is my birthday",
          "Today"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Anniversaire",
          "Joie, bonheur",
          "Aujourd'hui c'est mon anniversaire",
          "Aujourd'hui"
        ],
        "explain": "\"Daare\" = day, \"tẽegre\" = remembering: the day you remember.",
        "explainFr": "« Daare » = jour, « tẽegre » = souvenir : le jour dont on se souvient."
      },
      {
        "id": "mo-k3c6-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Mooré?",
        "questionFr": "Comment dit-on « Cadeau » en mooré ?",
        "correctAnswer": "Kũuni",
        "options": [
          "Daar tẽegre",
          "Kũuni",
          "Rũndã yaa m daar tẽegre",
          "Rũnda"
        ],
        "explain": "\"Kũuni\" = Gift.",
        "explainFr": "« Kũuni » = Cadeau."
      },
      {
        "id": "mo-k3c6-q5",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Wa ne laas a piiga.\" Give the right number.",
        "questionFr": "Rasmata demande : « Wa ne laas a piiga. » Donne le bon nombre.",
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
          "line": "Wa ne laas a piiga.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "mo-k3c6-q6",
        "type": "multiple-choice",
        "question": "At the market, Noaga pays \"pisi\". How much is that in francs CFA?",
        "questionFr": "Au marché, Noaga paie « pisi ». Combien de francs CFA ?",
        "correctAnswer": "100 francs",
        "options": [
          "100 francs",
          "20 francs",
          "2 francs",
          "1000 francs"
        ],
        "explain": "Mossi count money in 5-franc pieces: pisi (20) = 100 F, piiga (10) = 50 F. The dictionary gives both meanings.",
        "explainFr": "Les Mossi comptent l'argent en pièces de 5 F : pisi (20) = 100 F, piiga (10) = 50 F. Le dictionnaire donne les deux sens."
      },
      {
        "id": "mo-k3c6-q7",
        "type": "multiple-choice",
        "question": "What does \"Kũuni\" mean?",
        "questionFr": "Que veut dire « Kũuni » ?",
        "correctAnswer": "Gift",
        "options": [
          "Today",
          "Gift",
          "Birthday, anniversary",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Aujourd'hui",
          "Cadeau",
          "Anniversaire",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Kũuni\" = Gift.",
        "explainFr": "« Kũuni » = Cadeau."
      },
      {
        "id": "mo-k3c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Mooré?",
        "questionFr": "Comment dit-on « Dix-huit » en mooré ?",
        "correctAnswer": "Piig la a nii",
        "options": [
          "Piig la a yoobe",
          "Piig la a nii",
          "Tõnd fãa",
          "Sõd-bila"
        ],
        "explain": "\"Piig la a nii\" = Eighteen.",
        "explainFr": "« Piig la a nii » = Dix-huit."
      },
      {
        "id": "mo-k3c6-q9",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Kõ-m bordɩ a nii.\" Give the right number.",
        "questionFr": "Rasmata demande : « Kõ-m bordɩ a nii. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Eight plantains for the party.",
        "explainFr": "Huit bananes plantains pour la fête.",
        "act": {
          "scene": "food",
          "line": "Kõ-m bordɩ a nii.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3c6-q10",
        "type": "type-answer",
        "question": "Type \"Year\" in Mooré",
        "questionFr": "Écris « Année » en mooré",
        "correctAnswer": "Yʋʋmde",
        "explain": "\"Yʋʋmde\" = a year; plural \"yʋʋma\".",
        "explainFr": "« Yʋʋmde » = une année ; pluriel « yʋʋma »."
      },
      {
        "id": "mo-k3c6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Mooré?",
        "questionFr": "Comment dit-on « Quinze » en mooré ?",
        "correctAnswer": "Piig la a nu",
        "options": [
          "Piig la a ye",
          "Wɛ",
          "Piig la a nu",
          "Nii"
        ],
        "explain": "\"Piig la a nu\" = Fifteen.",
        "explainFr": "« Piig la a nu » = Quinze."
      },
      {
        "id": "mo-k3c6-q12",
        "type": "multiple-choice",
        "question": "What does \"Nii\" mean?",
        "questionFr": "Que veut dire « Nii » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eight",
          "Twelve",
          "Thirteen",
          "Eleven"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Huit",
          "Douze",
          "Treize",
          "Onze"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3c6-q13",
        "type": "multiple-choice",
        "question": "Everyone blesses Rasmata. What do they say?",
        "questionFr": "Tout le monde bénit Rasmata. Que disent-ils ?",
        "correctAnswer": "Wẽnd na kõ-f yõ-woko",
        "options": [
          "Wẽnd na kõ-f yõ-woko",
          "Ne y yʋngo",
          "Maan-m sugri",
          "Sĩnd-y"
        ]
      },
      {
        "id": "mo-k3c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Mooré?",
        "questionFr": "Comment dit-on « Huit » en mooré ?",
        "correctAnswer": "Nii",
        "options": [
          "Wɛ",
          "Piig la a tãabo",
          "Piig la a naase",
          "Nii"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3c6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Mooré?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en mooré ?",
        "correctAnswer": "Fo tara yʋʋm a wãna?",
        "options": [
          "Fo tara yʋʋm a wãna?",
          "M tara yʋʋm a …",
          "Kẽema",
          "Bila"
        ],
        "explain": "The dictionary's own example: \"you have years how many?\"",
        "explainFr": "L'exemple du dictionnaire : « tu as combien d'années ? »"
      },
      {
        "id": "mo-k3c6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Mooré?",
        "questionFr": "Comment dit-on « Année » en mooré ?",
        "correctAnswer": "Yʋʋmde",
        "options": [
          "Fo tara yʋʋm a wãna?",
          "Yao",
          "M tara yʋʋm a …",
          "Yʋʋmde"
        ],
        "explain": "\"Yʋʋmde\" = a year; plural \"yʋʋma\".",
        "explainFr": "« Yʋʋmde » = une année ; pluriel « yʋʋma »."
      },
      {
        "id": "mo-k3c6-q17",
        "type": "multiple-choice",
        "question": "20 friends come. How many?",
        "questionFr": "20 amis viennent. Combien ?",
        "correctAnswer": "Pisi",
        "options": [
          "Pisi",
          "Piig la a yiibu",
          "Piiga",
          "Piig la a nu"
        ]
      },
      {
        "id": "mo-k3c6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Mooré?",
        "questionFr": "Comment dit-on « Neuf » en mooré ?",
        "correctAnswer": "Wɛ",
        "options": [
          "Wɛ",
          "Piig la a ye",
          "Piig la a naase",
          "Piig la a nu"
        ],
        "explain": "\"Wɛ\" = Nine.",
        "explainFr": "« Wɛ » = Neuf."
      },
      {
        "id": "mo-k3c6-q19",
        "type": "type-answer",
        "question": "Type \"Older brother or sister\" in Mooré",
        "questionFr": "Écris « Aîné(e) » en mooré",
        "correctAnswer": "Kẽema",
        "explain": "\"Kẽema\" = Older brother or sister.",
        "explainFr": "« Kẽema » = Aîné(e)."
      },
      {
        "id": "mo-k3c6-q20",
        "type": "multiple-choice",
        "question": "What does \"Rũnda\" mean?",
        "questionFr": "Que veut dire « Rũnda » ?",
        "correctAnswer": "Today",
        "options": [
          "Gift",
          "May God give you a long life",
          "Today",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Cadeau",
          "Que Dieu te donne longue vie",
          "Aujourd'hui",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Rũnda\" = Today.",
        "explainFr": "« Rũnda » = Aujourd'hui."
      }
    ]
  },
  {
    "id": "mo-k3c-7",
    "stageId": "moore-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The numbers test",
    "titleFr": "L'épreuve des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "mo-k3c7-q1",
        "type": "multiple-choice",
        "question": "The numbers test. The teacher writes 15. What is it?",
        "questionFr": "L'épreuve des nombres. L'enseignant écrit 15. Qu'est-ce que c'est ?",
        "correctAnswer": "Piig la a nu",
        "options": [
          "Piig la a nu",
          "Piig la a naase",
          "Nu",
          "Pisi"
        ],
        "talk": {
          "who": "elder",
          "line": "Sõd-bil-kãngã yaa wãna?"
        }
      },
      {
        "id": "mo-k3c7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Mooré?",
        "questionFr": "Comment dit-on « Huit » en mooré ?",
        "correctAnswer": "Nii",
        "options": [
          "Wɛ",
          "Piig la a tãabo",
          "Piig la a naase",
          "Nii"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3c7-m2",
        "type": "multiple-choice",
        "question": "What does \"Rũndã yaa m daar tẽegre\" mean?",
        "questionFr": "Que veut dire « Rũndã yaa m daar tẽegre » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "Gift",
          "Birthday, anniversary",
          "May God give you a long life",
          "Today is my birthday"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Cadeau",
          "Anniversaire",
          "Que Dieu te donne longue vie",
          "Aujourd'hui c'est mon anniversaire"
        ],
        "explain": "\"Rũndã yaa m daar tẽegre\" = Today is my birthday.",
        "explainFr": "« Rũndã yaa m daar tẽegre » = Aujourd'hui c'est mon anniversaire."
      },
      {
        "id": "mo-k3c7-m3",
        "type": "multiple-choice",
        "question": "What does \"Piig la a tãabo\" mean?",
        "questionFr": "Que veut dire « Piig la a tãabo » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Eleven",
          "Fourteen",
          "Thirteen",
          "Twelve"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Onze",
          "Quatorze",
          "Treize",
          "Douze"
        ],
        "explain": "\"Piig la a tãabo\" = Thirteen.",
        "explainFr": "« Piig la a tãabo » = Treize."
      },
      {
        "id": "mo-k3c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Mooré?",
        "questionFr": "Comment dit-on « Vingt » en mooré ?",
        "correctAnswer": "Pisi",
        "options": [
          "Piig la a wɛ",
          "Pisi",
          "Piig la a yopoe",
          "Piig la a yoobe"
        ],
        "explain": "\"Pisi\" = twenty. In money it also means 100 francs CFA.",
        "explainFr": "« Pisi » = vingt. En argent, cela veut aussi dire 100 francs CFA."
      },
      {
        "id": "mo-k3c7-m5",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Kõ-m bordɩ a nii.\" Give the right number.",
        "questionFr": "Rasmata demande : « Kõ-m bordɩ a nii. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Eight plantains for the party.",
        "explainFr": "Huit bananes plantains pour la fête.",
        "act": {
          "scene": "food",
          "line": "Kõ-m bordɩ a nii.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "mo-k3c7-m6",
        "type": "type-answer",
        "question": "Type \"Joy, happiness\" in Mooré",
        "questionFr": "Écris « Joie, bonheur » en mooré",
        "correctAnswer": "Sũ-noogo",
        "explain": "\"Sũuri\" = heart, \"noogo\" = sweet: a sweet heart.",
        "explainFr": "« Sũuri » = cœur, « noogo » = doux : un cœur doux."
      },
      {
        "id": "mo-k3c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Sũ-noogo\" mean?",
        "questionFr": "Que veut dire « Sũ-noogo » ?",
        "correctAnswer": "Joy, happiness",
        "options": [
          "Joy, happiness",
          "Birthday, anniversary",
          "Gift",
          "Today"
        ],
        "correctAnswerFr": "Joie, bonheur",
        "optionsFr": [
          "Joie, bonheur",
          "Anniversaire",
          "Cadeau",
          "Aujourd'hui"
        ],
        "explain": "\"Sũuri\" = heart, \"noogo\" = sweet: a sweet heart.",
        "explainFr": "« Sũuri » = cœur, « noogo » = doux : un cœur doux."
      },
      {
        "id": "mo-k3c7-m8",
        "type": "type-answer",
        "question": "Wish Rasmata a long life for her birthday.",
        "questionFr": "Souhaite longue vie à Rasmata pour son anniversaire.",
        "correctAnswer": "Wẽnd na kõ-f yõ-woko"
      },
      {
        "id": "mo-k3c7-m9",
        "type": "multiple-choice",
        "question": "What does \"Nii\" mean?",
        "questionFr": "Que veut dire « Nii » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eight",
          "Twelve",
          "Thirteen",
          "Eleven"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Huit",
          "Douze",
          "Treize",
          "Onze"
        ],
        "explain": "\"Nii\" = Eight.",
        "explainFr": "« Nii » = Huit."
      },
      {
        "id": "mo-k3c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Mooré?",
        "questionFr": "Comment dit-on « Dix-neuf » en mooré ?",
        "correctAnswer": "Piig la a wɛ",
        "options": [
          "Piig la a yoobe",
          "Piig la a nii",
          "Tõnd fãa",
          "Piig la a wɛ"
        ],
        "explain": "\"Piig la a wɛ\" = Nineteen.",
        "explainFr": "« Piig la a wɛ » = Dix-neuf."
      },
      {
        "id": "mo-k3c7-m11",
        "type": "multiple-choice",
        "question": "Rasmata asks: \"Wa ne laas a piiga.\" Give the right number.",
        "questionFr": "Rasmata demande : « Wa ne laas a piiga. » Donne le bon nombre.",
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
          "line": "Wa ne laas a piiga.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "mo-k3c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Mooré?",
        "questionFr": "Comment dit-on « Dix-sept » en mooré ?",
        "correctAnswer": "Piig la a yopoe",
        "options": [
          "Piig la a nii",
          "Tõnd fãa",
          "Piig la a yopoe",
          "Pisi"
        ],
        "explain": "\"Piig la a yopoe\" = Seventeen.",
        "explainFr": "« Piig la a yopoe » = Dix-sept."
      },
      {
        "id": "mo-k3c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Mooré?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en mooré ?",
        "correctAnswer": "Fo tara yʋʋm a wãna?",
        "options": [
          "Fo tara yʋʋm a wãna?",
          "M tara yʋʋm a …",
          "Kẽema",
          "Bila"
        ],
        "explain": "The dictionary's own example: \"you have years how many?\"",
        "explainFr": "L'exemple du dictionnaire : « tu as combien d'années ? »"
      },
      {
        "id": "mo-k3c7-m14",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "M tara yʋʋm a piiga"
      },
      {
        "id": "mo-k3c7-m15",
        "type": "multiple-choice",
        "question": "What does \"Piig la a naase\" mean?",
        "questionFr": "Que veut dire « Piig la a naase » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Nine",
          "Fourteen",
          "Twelve",
          "Thirteen"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Neuf",
          "Quatorze",
          "Douze",
          "Treize"
        ],
        "explain": "\"Piig la a naase\" = Fourteen.",
        "explainFr": "« Piig la a naase » = Quatorze."
      },
      {
        "id": "mo-k3c7-m16",
        "type": "multiple-choice",
        "question": "What does \"Tõnd fãa\" mean?",
        "questionFr": "Que veut dire « Tõnd fãa » ?",
        "correctAnswer": "All of us",
        "options": [
          "Twenty",
          "Number, digit",
          "Nineteen",
          "All of us"
        ],
        "correctAnswerFr": "Nous tous",
        "optionsFr": [
          "Vingt",
          "Chiffre",
          "Dix-neuf",
          "Nous tous"
        ],
        "explain": "\"Tõnd fãa\" = All of us.",
        "explainFr": "« Tõnd fãa » = Nous tous."
      },
      {
        "id": "mo-k3c7-m17",
        "type": "multiple-choice",
        "question": "Yaaba Kulga: \"M tara yʋʋm pis-yoobe.\" Is she young?",
        "questionFr": "Yaaba Kulga : « M tara yʋʋm pis-yoobe. » Est-elle jeune ?",
        "correctAnswer": "No, she is 60",
        "options": [
          "No, she is 60",
          "Yes, she is 6",
          "Yes, she is 16",
          "No, she is 20"
        ],
        "correctAnswerFr": "Non, elle a 60 ans",
        "optionsFr": [
          "Non, elle a 60 ans",
          "Oui, elle a 6 ans",
          "Oui, elle a 16 ans",
          "Non, elle a 20 ans"
        ],
        "explain": "\"Pis-yoobe\" = sixty: \"pis-\" = tens, \"yoobe\" = six.",
        "explainFr": "« Pis-yoobe » = soixante : « pis- » = dizaines, « yoobe » = six."
      },
      {
        "id": "mo-k3c7-m18",
        "type": "type-answer",
        "question": "Type \"Younger brother or sister\" in Mooré",
        "questionFr": "Écris « Cadet(te) » en mooré",
        "correctAnswer": "Yao",
        "explain": "\"Yao\" = Younger brother or sister.",
        "explainFr": "« Yao » = Cadet(te)."
      },
      {
        "id": "mo-k3c7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"Fo bãngame n sõdẽ!\" What does he say?",
        "questionFr": "L'enseignant : « Fo bãngame n sõdẽ ! » Que dit-il ?",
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
        "explain": "\"Fo bãngame\" = you know, \"n sõdẽ\" = how to count.",
        "explainFr": "« Fo bãngame » = tu sais, « n sõdẽ » = compter.",
        "talk": {
          "who": "elder",
          "line": "Fo bãngame n sõdẽ!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-3
  // <<< new course end
  // Stage 1, Mission 1: Basic Greetings
  // Stage 1, Mission 2: Common Phrases
];
