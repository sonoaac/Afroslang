import { Lesson } from '../../types';

type RawLesson = Omit<Lesson, 'stageId' | 'lessonNumber'> & { level?: number };

// The new Swahili course (12/13, notes/swahili-plan.md), written by art/lessons/swahili_*.py between the markers.
// Until every stage is built, the old structured course (swahili-structured.ts) fills the stages after it (index.ts).
export const swahiliLessons: Array<RawLesson | Lesson> = [
  // >>> new course (art/lessons/swahili_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/swahili_stage1.py)
  {
    "id": "sw-lesson-1",
    "stageId": "swahili-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Jambo! Meet Juma and Zawadi",
    "titleFr": "Jambo ! Rencontre Juma et Zawadi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-l1-q1",
        "type": "multiple-choice",
        "question": "Juma waves at you from the baraza. What is he saying?",
        "questionFr": "Juma te fait signe depuis le baraza. Que dit-il ?",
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
        "explain": "\"Jambo!\" = hello! You can answer \"Jambo!\" too.",
        "explainFr": "« Jambo ! » = bonjour ! Tu peux répondre « Jambo ! » aussi.",
        "talk": {
          "who": "ugo",
          "line": "Jambo!",
          "wave": true,
          "reply": "Jambo!"
        }
      },
      {
        "id": "sw-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"Jambo\" mean?",
        "questionFr": "Que veut dire « Jambo » ?",
        "correctAnswer": "Hello",
        "options": [
          "How are you?",
          "I am fine",
          "Hello",
          "Name"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Comment ça va ?",
          "Ça va bien",
          "Bonjour",
          "Nom"
        ],
        "explain": "\"Jambo\" = hello: the short, friendly greeting you hear everywhere on the coast.",
        "explainFr": "« Jambo » = bonjour : la salutation courte et amicale qu'on entend partout sur la côte."
      },
      {
        "id": "sw-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"Hujambo?\" mean?",
        "questionFr": "Que veut dire « Hujambo? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "How are you?",
          "Goodbye",
          "Hello",
          "Welcome"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Comment ça va ?",
          "Au revoir",
          "Bonjour",
          "Bienvenue"
        ],
        "explain": "\"Hujambo?\" = are you without trouble? It is said to one person.",
        "explainFr": "« Hujambo ? » = tu n'as pas de souci ? Ça se dit à une personne."
      },
      {
        "id": "sw-l1-q4",
        "type": "multiple-choice",
        "question": "Zawadi asks you something. What does she want to know?",
        "questionFr": "Zawadi te demande quelque chose. Que veut-elle savoir ?",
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
        "explain": "\"Hujambo?\" = how are you? (are you without trouble?)",
        "explainFr": "« Hujambo ? » = comment ça va ?",
        "talk": {
          "who": "ada",
          "line": "Hujambo?",
          "reply": "Sijambo!"
        }
      },
      {
        "id": "sw-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"Sijambo\" mean?",
        "questionFr": "Que veut dire « Sijambo » ?",
        "correctAnswer": "I am fine",
        "options": [
          "Name",
          "What is your name?",
          "Goodbye",
          "I am fine"
        ],
        "correctAnswerFr": "Ça va bien",
        "optionsFr": [
          "Nom",
          "Comment tu t'appelles ?",
          "Au revoir",
          "Ça va bien"
        ],
        "explain": "\"Sijambo\" = I have no trouble: the answer to Hujambo.",
        "explainFr": "« Sijambo » = je n'ai pas de souci : la réponse à Hujambo."
      },
      {
        "id": "sw-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"Jina\" mean?",
        "questionFr": "Que veut dire « Jina » ?",
        "correctAnswer": "Name",
        "options": [
          "Name",
          "Hello",
          "What is your name?",
          "I am fine"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Nom",
          "Bonjour",
          "Comment tu t'appelles ?",
          "Ça va bien"
        ],
        "explain": "\"Jina\" = Name.",
        "explainFr": "« Jina » = Nom."
      },
      {
        "id": "sw-l1-q7",
        "type": "type-answer",
        "question": "Answer Zawadi: tell her you are fine.",
        "questionFr": "Réponds à Zawadi : dis-lui que ça va bien.",
        "correctAnswer": "Sijambo",
        "explain": "\"Sijambo\" = I am fine (I have no trouble).",
        "explainFr": "« Sijambo » = ça va bien."
      },
      {
        "id": "sw-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"Jina lako nani?\" mean?",
        "questionFr": "Que veut dire « Jina lako nani? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Hello",
          "What is your name?",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Bonjour",
          "Comment tu t'appelles ?",
          "Comment ça va ?",
          "Ça va bien"
        ],
        "explain": "\"Jina lako\" = your name, \"nani\" = who: \"your name is who?\"",
        "explainFr": "« Jina lako » = ton nom, « nani » = qui : « ton nom est qui ? »"
      },
      {
        "id": "sw-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"Karibu\" mean?",
        "questionFr": "Que veut dire « Karibu » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Name",
          "Hello",
          "How are you?",
          "Welcome"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Nom",
          "Bonjour",
          "Comment ça va ?",
          "Bienvenue"
        ],
        "explain": "\"Karibu\" = welcome, come in. It is also the answer to \"Asante\": you are welcome.",
        "explainFr": "« Karibu » = bienvenue, entre. C'est aussi la réponse à « Asante » : de rien."
      },
      {
        "id": "sw-l1-q10",
        "type": "multiple-choice",
        "question": "What does Juma ask you?",
        "questionFr": "Que te demande Juma ?",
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
          "line": "Jina lako nani?"
        }
      },
      {
        "id": "sw-l1-q11",
        "type": "type-answer",
        "question": "Answer Juma with YOUR name: \"Jina langu ni …\"",
        "questionFr": "Réponds à Juma avec TON prénom : « Jina langu ni … »",
        "correctAnswer": "Jina langu ni …",
        "explain": "Jina langu ni … = My name is … (jina = name, langu = my, ni = is)",
        "explainFr": "Jina langu ni … = Je m'appelle … (jina = nom, langu = mon, ni = est)",
        "acceptPrefix": "Jina langu ni",
        "talk": {
          "who": "ugo",
          "line": "Jina lako nani?",
          "reply": "Karibu, {name}!"
        }
      },
      {
        "id": "sw-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"Kwa heri\" mean?",
        "questionFr": "Que veut dire « Kwa heri » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "What is your name?",
          "Goodbye",
          "Welcome",
          "I am fine"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Au revoir",
          "Bienvenue",
          "Ça va bien"
        ],
        "explain": "\"Kwa heri\" = with blessing: goodbye.",
        "explainFr": "« Kwa heri » = avec bénédiction : au revoir."
      },
      {
        "id": "sw-l1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"What is your name?\" in Swahili?",
        "questionFr": "Comment dit-on « Comment tu t'appelles ? » en swahili ?",
        "correctAnswer": "Jina lako nani?",
        "options": [
          "Jina lako nani?",
          "Sijambo",
          "Karibu",
          "Kwa heri"
        ],
        "explain": "\"Jina lako\" = your name, \"nani\" = who: \"your name is who?\"",
        "explainFr": "« Jina lako » = ton nom, « nani » = qui : « ton nom est qui ? »"
      },
      {
        "id": "sw-l1-q14",
        "type": "multiple-choice",
        "question": "What is Zawadi telling you?",
        "questionFr": "Que te dit Zawadi ?",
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
        "explain": "\"Jina langu ni Zawadi\" = my name is Zawadi. (Zawadi also means \"gift\".)",
        "explainFr": "« Jina langu ni Zawadi » = je m'appelle Zawadi. (Zawadi veut aussi dire « cadeau ».)",
        "talk": {
          "who": "ada",
          "line": "Jina langu ni Zawadi."
        }
      },
      {
        "id": "sw-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Swahili?",
        "questionFr": "Comment dit-on « Bonjour » en swahili ?",
        "correctAnswer": "Jambo",
        "options": [
          "Jambo",
          "Kwa heri",
          "Hujambo?",
          "Jina"
        ],
        "explain": "\"Jambo\" = hello: the short, friendly greeting you hear everywhere on the coast.",
        "explainFr": "« Jambo » = bonjour : la salutation courte et amicale qu'on entend partout sur la côte."
      },
      {
        "id": "sw-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Swahili?",
        "questionFr": "Comment dit-on « Ça va bien » en swahili ?",
        "correctAnswer": "Sijambo",
        "options": [
          "Hujambo?",
          "Jina lako nani?",
          "Jina",
          "Sijambo"
        ],
        "explain": "\"Sijambo\" = I have no trouble: the answer to Hujambo.",
        "explainFr": "« Sijambo » = je n'ai pas de souci : la réponse à Hujambo."
      },
      {
        "id": "sw-l1-q17",
        "type": "multiple-choice",
        "question": "In \"Jina langu\", which word means \"my\"?",
        "questionFr": "Dans « Jina langu », quel mot veut dire « mon » ?",
        "correctAnswer": "langu",
        "options": [
          "langu",
          "jina",
          "ni",
          "nani"
        ],
        "explain": "\"Jina\" = name, \"langu\" = my: the word for \"my\" comes AFTER the thing in Swahili.",
        "explainFr": "« Jina » = nom, « langu » = mon : en swahili, « mon » vient APRÈS la chose."
      },
      {
        "id": "sw-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Swahili?",
        "questionFr": "Comment dit-on « Comment ça va ? » en swahili ?",
        "correctAnswer": "Hujambo?",
        "options": [
          "Hujambo?",
          "Jina lako nani?",
          "Jambo",
          "Sijambo"
        ],
        "explain": "\"Hujambo?\" = are you without trouble? It is said to one person.",
        "explainFr": "« Hujambo ? » = tu n'as pas de souci ? Ça se dit à une personne."
      },
      {
        "id": "sw-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Swahili?",
        "questionFr": "Comment dit-on « Nom » en swahili ?",
        "correctAnswer": "Jina",
        "options": [
          "Jambo",
          "Jina lako nani?",
          "Jina",
          "Kwa heri"
        ],
        "explain": "\"Jina\" = Name.",
        "explainFr": "« Jina » = Nom."
      },
      {
        "id": "sw-l1-q20",
        "type": "multiple-choice",
        "question": "Zawadi is leaving. What does she say?",
        "questionFr": "Zawadi s'en va. Que dit-elle ?",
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
          "line": "Kwa heri!",
          "wave": true,
          "reply": "Kwa heri!"
        }
      }
    ]
  },
  {
    "id": "sw-lesson-2",
    "stageId": "swahili-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Chumbani kwa Zawadi: in Zawadi's room",
    "titleFr": "Chumbani kwa Zawadi : dans la chambre de Zawadi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"Mlango\" mean?",
        "questionFr": "Que veut dire « Mlango » ?",
        "correctAnswer": "Door",
        "options": [
          "Door",
          "Switch on",
          "Room",
          "Close"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Porte",
          "Allumer",
          "Chambre",
          "Fermer"
        ],
        "explain": "\"Mlango\" = Door.",
        "explainFr": "« Mlango » = Porte."
      },
      {
        "id": "sw-l2-q2",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Funga mlango\" = close the door: funga = close, mlango = door.",
        "explainFr": "« Funga mlango » = ferme la porte : funga = fermer, mlango = porte.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Tafadhali, funga mlango."
        }
      },
      {
        "id": "sw-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"Taa\" mean?",
        "questionFr": "Que veut dire « Taa » ?",
        "correctAnswer": "Lamp",
        "options": [
          "Please",
          "Lamp",
          "Door",
          "Put out"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "S'il te plaît",
          "Lampe",
          "Porte",
          "Éteindre"
        ],
        "explain": "\"Taa\" = Lamp.",
        "explainFr": "« Taa » = Lampe."
      },
      {
        "id": "sw-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"Chumba\" mean?",
        "questionFr": "Que veut dire « Chumba » ?",
        "correctAnswer": "Room",
        "options": [
          "Room",
          "Put out",
          "Open",
          "Lamp"
        ],
        "correctAnswerFr": "Chambre",
        "optionsFr": [
          "Chambre",
          "Éteindre",
          "Ouvrir",
          "Lampe"
        ],
        "explain": "\"Chumba\" = Room.",
        "explainFr": "« Chumba » = Chambre."
      },
      {
        "id": "sw-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"Fungua\" mean?",
        "questionFr": "Que veut dire « Fungua » ?",
        "correctAnswer": "Open",
        "options": [
          "Door",
          "Lamp",
          "Open",
          "Close"
        ],
        "correctAnswerFr": "Ouvrir",
        "optionsFr": [
          "Porte",
          "Lampe",
          "Ouvrir",
          "Fermer"
        ],
        "explain": "\"Fungua\" = Open.",
        "explainFr": "« Fungua » = Ouvrir."
      },
      {
        "id": "sw-l2-q6",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Zima taa\" = put out the lamp: zima = put out, taa = lamp.",
        "explainFr": "« Zima taa » = éteins la lampe : zima = éteindre, taa = lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Zima taa."
        }
      },
      {
        "id": "sw-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"Funga\" mean?",
        "questionFr": "Que veut dire « Funga » ?",
        "correctAnswer": "Close",
        "options": [
          "Lamp",
          "Close",
          "Room",
          "Put out"
        ],
        "correctAnswerFr": "Fermer",
        "optionsFr": [
          "Lampe",
          "Fermer",
          "Chambre",
          "Éteindre"
        ],
        "explain": "\"Funga\" = close, shut; \"fungua\" (with -ua) = undo it: open.",
        "explainFr": "« Funga » = fermer ; « fungua » (avec -ua) = défaire : ouvrir."
      },
      {
        "id": "sw-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"Washa\" mean?",
        "questionFr": "Que veut dire « Washa » ?",
        "correctAnswer": "Switch on",
        "options": [
          "Please",
          "Switch on",
          "Lamp",
          "Put out"
        ],
        "correctAnswerFr": "Allumer",
        "optionsFr": [
          "S'il te plaît",
          "Allumer",
          "Lampe",
          "Éteindre"
        ],
        "explain": "\"Washa\" = Switch on.",
        "explainFr": "« Washa » = Allumer."
      },
      {
        "id": "sw-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"Zima\" mean?",
        "questionFr": "Que veut dire « Zima » ?",
        "correctAnswer": "Put out",
        "options": [
          "Room",
          "Lamp",
          "Put out",
          "Switch on"
        ],
        "correctAnswerFr": "Éteindre",
        "optionsFr": [
          "Chambre",
          "Lampe",
          "Éteindre",
          "Allumer"
        ],
        "explain": "\"Zima\" = Put out.",
        "explainFr": "« Zima » = Éteindre."
      },
      {
        "id": "sw-l2-q10",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Fungua mlango\" = open the door.",
        "explainFr": "« Fungua mlango » = ouvre la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Tafadhali, fungua mlango."
        }
      },
      {
        "id": "sw-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"Tafadhali\" mean?",
        "questionFr": "Que veut dire « Tafadhali » ?",
        "correctAnswer": "Please",
        "options": [
          "Close",
          "Please",
          "Lamp",
          "Room"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "Fermer",
          "S'il te plaît",
          "Lampe",
          "Chambre"
        ],
        "explain": "\"Tafadhali\" = please, to anyone.",
        "explainFr": "« Tafadhali » = s'il te plaît, à tout le monde."
      },
      {
        "id": "sw-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Swahili?",
        "questionFr": "Comment dit-on « Porte » en swahili ?",
        "correctAnswer": "Mlango",
        "options": [
          "Washa",
          "Chumba",
          "Tafadhali",
          "Mlango"
        ],
        "explain": "\"Mlango\" = Door.",
        "explainFr": "« Mlango » = Porte."
      },
      {
        "id": "sw-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Room\" in Swahili?",
        "questionFr": "Comment dit-on « Chambre » en swahili ?",
        "correctAnswer": "Chumba",
        "options": [
          "Funga",
          "Washa",
          "Mlango",
          "Chumba"
        ],
        "explain": "\"Chumba\" = Room.",
        "explainFr": "« Chumba » = Chambre."
      },
      {
        "id": "sw-l2-q14",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Washa taa\" = switch on the lamp.",
        "explainFr": "« Washa taa » = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Washa taa."
        }
      },
      {
        "id": "sw-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Switch on\" in Swahili?",
        "questionFr": "Comment dit-on « Allumer » en swahili ?",
        "correctAnswer": "Washa",
        "options": [
          "Tafadhali",
          "Washa",
          "Mlango",
          "Chumba"
        ],
        "explain": "\"Washa\" = Switch on.",
        "explainFr": "« Washa » = Allumer."
      },
      {
        "id": "sw-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Close\" in Swahili?",
        "questionFr": "Comment dit-on « Fermer » en swahili ?",
        "correctAnswer": "Funga",
        "options": [
          "Funga",
          "Tafadhali",
          "Chumba",
          "Washa"
        ],
        "explain": "\"Funga\" = close, shut; \"fungua\" (with -ua) = undo it: open.",
        "explainFr": "« Funga » = fermer ; « fungua » (avec -ua) = défaire : ouvrir."
      },
      {
        "id": "sw-l2-q17",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Tafadhali\" can come first or last: it is still please.",
        "explainFr": "« Tafadhali » peut venir au début ou à la fin : c'est toujours s'il te plaît.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Funga mlango, tafadhali."
        }
      },
      {
        "id": "sw-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp\" in Swahili?",
        "questionFr": "Comment dit-on « Lampe » en swahili ?",
        "correctAnswer": "Taa",
        "options": [
          "Fungua",
          "Taa",
          "Chumba",
          "Mlango"
        ],
        "explain": "\"Taa\" = Lamp.",
        "explainFr": "« Taa » = Lampe."
      },
      {
        "id": "sw-l2-q19",
        "type": "multiple-choice",
        "question": "Zawadi says \"Asante!\" after you help her. What does it mean?",
        "questionFr": "Zawadi dit « Asante ! » après ton aide. Que veut dire ce mot ?",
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
        "explain": "\"Asante\" = thank you. The answer: \"Karibu\" (you are welcome).",
        "explainFr": "« Asante » = merci. On répond : « Karibu » (de rien).",
        "talk": {
          "who": "ada",
          "line": "Asante!",
          "reply": "Karibu!"
        }
      },
      {
        "id": "sw-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Swahili?",
        "questionFr": "Comment dit-on « Ouvrir » en swahili ?",
        "correctAnswer": "Fungua",
        "options": [
          "Zima",
          "Tafadhali",
          "Taa",
          "Fungua"
        ],
        "explain": "\"Fungua\" = Open.",
        "explainFr": "« Fungua » = Ouvrir."
      }
    ]
  },
  {
    "id": "sw-lesson-3",
    "stageId": "swahili-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Sauti: the sounds of Swahili",
    "titleFr": "Sauti : les sons du swahili",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-l3-q1",
        "type": "multiple-choice",
        "question": "Swahili has five vowels: a e i o u. How are they said?",
        "questionFr": "Le swahili a cinq voyelles : a e i o u. Comment se disent-elles ?",
        "correctAnswer": "Always the same, clear and short",
        "options": [
          "Always the same, clear and short",
          "Like English, it changes",
          "Some are silent",
          "Only a and o are said"
        ],
        "correctAnswerFr": "Toujours pareil, clair et court",
        "optionsFr": [
          "Toujours pareil, clair et court",
          "Comme l'anglais, ça change",
          "Certaines sont muettes",
          "Seuls a et o se disent"
        ],
        "explain": "a as in \"father\", e as in \"bed\", i as in \"ski\", o as in \"or\", u as in \"rule\". Every vowel is said, every time.",
        "explainFr": "a comme « papa », e comme « été », i comme « ski », o comme « or », u comme « ou ». Chaque voyelle se dit, toujours."
      },
      {
        "id": "sw-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ng'ombe\" mean?",
        "questionFr": "Que veut dire « Ng'ombe » ?",
        "correctAnswer": "Cow",
        "options": [
          "Cow",
          "Tea",
          "I understand",
          "I do not understand"
        ],
        "correctAnswerFr": "Vache",
        "optionsFr": [
          "Vache",
          "Thé",
          "Je comprends",
          "Je ne comprends pas"
        ],
        "explain": "\"Ng'\" is the \"ng\" of \"singer\", at the start of a word: ng'ombe.",
        "explainFr": "« Ng' » est le « ng » de « parking », en début de mot : ng'ombe."
      },
      {
        "id": "sw-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"Nyumba\" mean?",
        "questionFr": "Que veut dire « Nyumba » ?",
        "correctAnswer": "House",
        "options": [
          "Expensive",
          "House",
          "Tea",
          "Please say it again"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Cher",
          "Maison",
          "Thé",
          "Répète, s'il te plaît"
        ],
        "explain": "\"Ny\" as in \"canyon\": nyumba.",
        "explainFr": "« Ny » comme « gn » dans « montagne » : nyumba."
      },
      {
        "id": "sw-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"Ghali\" mean?",
        "questionFr": "Que veut dire « Ghali » ?",
        "correctAnswer": "Expensive",
        "options": [
          "I do not understand",
          "Cow",
          "Tea",
          "Expensive"
        ],
        "correctAnswerFr": "Cher",
        "optionsFr": [
          "Je ne comprends pas",
          "Vache",
          "Thé",
          "Cher"
        ],
        "explain": "\"Gh\" is a soft g from the throat (from Arabic).",
        "explainFr": "« Gh » est un g doux de la gorge (de l'arabe)."
      },
      {
        "id": "sw-l3-q5",
        "type": "multiple-choice",
        "question": "Where does the stress fall in most Swahili words?",
        "questionFr": "Où tombe l'accent dans la plupart des mots swahili ?",
        "correctAnswer": "On the second-last syllable",
        "options": [
          "On the second-last syllable",
          "On the first syllable",
          "On the last syllable",
          "Nowhere"
        ],
        "correctAnswerFr": "Sur l'avant-dernière syllabe",
        "optionsFr": [
          "Sur l'avant-dernière syllabe",
          "Sur la première syllabe",
          "Sur la dernière syllabe",
          "Nulle part"
        ],
        "explain": "ha-BA-ri, a-SAN-te, ka-RI-bu: the second-last syllable is a little stronger.",
        "explainFr": "ha-BA-ri, a-SAN-te, ka-RI-bu : l'avant-dernière syllabe est un peu plus forte."
      },
      {
        "id": "sw-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"Chai\" mean?",
        "questionFr": "Que veut dire « Chai » ?",
        "correctAnswer": "Tea",
        "options": [
          "House",
          "I understand",
          "Please say it again",
          "Tea"
        ],
        "correctAnswerFr": "Thé",
        "optionsFr": [
          "Maison",
          "Je comprends",
          "Répète, s'il te plaît",
          "Thé"
        ],
        "explain": "\"Ch\" as in \"chair\": chai.",
        "explainFr": "« Ch » comme « tch » : chai."
      },
      {
        "id": "sw-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ninaelewa\" mean?",
        "questionFr": "Que veut dire « Ninaelewa » ?",
        "correctAnswer": "I understand",
        "options": [
          "I do not understand",
          "Cow",
          "House",
          "I understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Je ne comprends pas",
          "Vache",
          "Maison",
          "Je comprends"
        ],
        "explain": "\"Ni-na-elewa\" = I - now - understand.",
        "explainFr": "« Ni-na-elewa » = je - en ce moment - comprendre."
      },
      {
        "id": "sw-l3-q8",
        "type": "multiple-choice",
        "question": "\"ng'ombe\" (cow) and \"ngoma\" (drum): what is different?",
        "questionFr": "« ng'ombe » (vache) et « ngoma » (tambour) : quelle différence ?",
        "correctAnswer": "ng' has no g sound after it",
        "options": [
          "ng' has no g sound after it",
          "Nothing at all",
          "ng is silent",
          "ng' is said like k"
        ],
        "correctAnswerFr": "ng' n'a pas de son g après",
        "optionsFr": [
          "ng' n'a pas de son g après",
          "Rien du tout",
          "ng est muet",
          "ng' se dit comme k"
        ],
        "explain": "ng' = the \"ng\" of \"singer\"; ng = the \"ng\" of \"finger\" (with a g). The little mark shows which one.",
        "explainFr": "ng' = le « ng » de « parking » ; ng = « ng » suivi d'un g. La petite marque montre lequel."
      },
      {
        "id": "sw-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"Sielewi\" mean?",
        "questionFr": "Que veut dire « Sielewi » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "I do not understand",
          "House",
          "Expensive",
          "I understand"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne comprends pas",
          "Maison",
          "Cher",
          "Je comprends"
        ],
        "explain": "\"Si-\" = I ... not: sielewi = I do not understand.",
        "explainFr": "« Si- » = je ne ... pas : sielewi = je ne comprends pas."
      },
      {
        "id": "sw-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"Tafadhali rudia\" mean?",
        "questionFr": "Que veut dire « Tafadhali rudia » ?",
        "correctAnswer": "Please say it again",
        "options": [
          "Tea",
          "Please say it again",
          "Cow",
          "Expensive"
        ],
        "correctAnswerFr": "Répète, s'il te plaît",
        "optionsFr": [
          "Thé",
          "Répète, s'il te plaît",
          "Vache",
          "Cher"
        ],
        "explain": "\"Rudia\" = repeat, say again.",
        "explainFr": "« Rudia » = répéter."
      },
      {
        "id": "sw-l3-q11",
        "type": "multiple-choice",
        "question": "Does Swahili use tones, like Yoruba or Hausa?",
        "questionFr": "Le swahili utilise-t-il des tons, comme le yoruba ou le haoussa ?",
        "correctAnswer": "No, it has no tones",
        "options": [
          "No, it has no tones",
          "Yes, high and low",
          "Only in questions",
          "Only for names"
        ],
        "correctAnswerFr": "Non, il n'a pas de tons",
        "optionsFr": [
          "Non, il n'a pas de tons",
          "Oui, haut et bas",
          "Seulement dans les questions",
          "Seulement pour les noms"
        ],
        "explain": "Swahili is one of the few big African languages without tones: the stress on the second-last syllable does the work.",
        "explainFr": "Le swahili est l'une des rares grandes langues africaines sans tons : l'accent sur l'avant-dernière syllabe fait le travail."
      },
      {
        "id": "sw-l3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Tea\" in Swahili?",
        "questionFr": "Comment dit-on « Thé » en swahili ?",
        "correctAnswer": "Chai",
        "options": [
          "Sielewi",
          "Ghali",
          "Nyumba",
          "Chai"
        ],
        "explain": "\"Ch\" as in \"chair\": chai.",
        "explainFr": "« Ch » comme « tch » : chai."
      },
      {
        "id": "sw-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Swahili?",
        "questionFr": "Comment dit-on « Je comprends » en swahili ?",
        "correctAnswer": "Ninaelewa",
        "options": [
          "Nyumba",
          "Sielewi",
          "Ninaelewa",
          "Ghali"
        ],
        "explain": "\"Ni-na-elewa\" = I - now - understand.",
        "explainFr": "« Ni-na-elewa » = je - en ce moment - comprendre."
      },
      {
        "id": "sw-l3-q14",
        "type": "multiple-choice",
        "question": "Many Swahili words come from Arabic, like \"dh\" in \"tafadhali\". How is \"dh\" said?",
        "questionFr": "Beaucoup de mots viennent de l'arabe, comme « dh » dans « tafadhali ». Comment se dit « dh » ?",
        "correctAnswer": "Like \"th\" in \"this\"",
        "options": [
          "Like \"th\" in \"this\"",
          "Like d in \"dog\"",
          "Like z in \"zoo\"",
          "It is silent"
        ],
        "correctAnswerFr": "Comme « th » anglais dans « this »",
        "optionsFr": [
          "Comme « th » anglais dans « this »",
          "Comme d dans « dos »",
          "Comme z dans « zoo »",
          "C'est muet"
        ],
        "explain": "\"dh\" = the soft \"th\" of \"this\"; \"th\" = the \"th\" of \"think\".",
        "explainFr": "« dh » = le « th » doux de « this » ; « th » = le « th » de « think »."
      },
      {
        "id": "sw-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"House\" in Swahili?",
        "questionFr": "Comment dit-on « Maison » en swahili ?",
        "correctAnswer": "Nyumba",
        "options": [
          "Nyumba",
          "Tafadhali rudia",
          "Ghali",
          "Ninaelewa"
        ],
        "explain": "\"Ny\" as in \"canyon\": nyumba.",
        "explainFr": "« Ny » comme « gn » dans « montagne » : nyumba."
      },
      {
        "id": "sw-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Swahili?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en swahili ?",
        "correctAnswer": "Sielewi",
        "options": [
          "Chai",
          "Sielewi",
          "Ninaelewa",
          "Ghali"
        ],
        "explain": "\"Si-\" = I ... not: sielewi = I do not understand.",
        "explainFr": "« Si- » = je ne ... pas : sielewi = je ne comprends pas."
      },
      {
        "id": "sw-l3-q17",
        "type": "multiple-choice",
        "question": "Zawadi speaks too fast. What do you say?",
        "questionFr": "Zawadi parle trop vite. Que dis-tu ?",
        "correctAnswer": "Tafadhali rudia",
        "options": [
          "Tafadhali rudia",
          "Ninaelewa",
          "Kwa heri",
          "Karibu"
        ],
        "explain": "\"Tafadhali rudia\" = please say it again. You can add \"pole pole\" = slowly.",
        "explainFr": "« Tafadhali rudia » = répète, s'il te plaît. Tu peux ajouter « pole pole » = doucement.",
        "talk": {
          "who": "ada",
          "line": "Habari? Jina lako nani? Unatoka wapi?"
        }
      },
      {
        "id": "sw-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Cow\" in Swahili?",
        "questionFr": "Comment dit-on « Vache » en swahili ?",
        "correctAnswer": "Ng'ombe",
        "options": [
          "Ng'ombe",
          "Sielewi",
          "Chai",
          "Nyumba"
        ],
        "explain": "\"Ng'\" is the \"ng\" of \"singer\", at the start of a word: ng'ombe.",
        "explainFr": "« Ng' » est le « ng » de « parking », en début de mot : ng'ombe."
      },
      {
        "id": "sw-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Expensive\" in Swahili?",
        "questionFr": "Comment dit-on « Cher » en swahili ?",
        "correctAnswer": "Ghali",
        "options": [
          "Tafadhali rudia",
          "Ninaelewa",
          "Nyumba",
          "Ghali"
        ],
        "explain": "\"Gh\" is a soft g from the throat (from Arabic).",
        "explainFr": "« Gh » est un g doux de la gorge (de l'arabe)."
      },
      {
        "id": "sw-l3-q20",
        "type": "multiple-choice",
        "question": "Juma explains, and now you understand. What do you say?",
        "questionFr": "Juma explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Ninaelewa",
        "options": [
          "Ninaelewa",
          "Sielewi",
          "Tafadhali rudia",
          "Jambo"
        ]
      }
    ]
  },
  {
    "id": "sw-lesson-4",
    "stageId": "swahili-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Soko liko wapi? Finding the way",
    "titleFr": "Soko liko wapi ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-l4-q1",
        "type": "multiple-choice",
        "question": "Juma is lost. What is he asking?",
        "questionFr": "Juma est perdu. Que demande-t-il ?",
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
        "explain": "\"... liko wapi?\" = where is ...? Soko = market.",
        "explainFr": "« ... liko wapi ? » = où est ... ? Soko = marché.",
        "talk": {
          "who": "ugo",
          "line": "Soko liko wapi?"
        }
      },
      {
        "id": "sw-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"Soko\" mean?",
        "questionFr": "Que veut dire « Soko » ?",
        "correctAnswer": "Market",
        "options": [
          "School",
          "At home",
          "Chair",
          "Market"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "École",
          "À la maison",
          "Chaise",
          "Marché"
        ],
        "explain": "\"Soko\" = Market.",
        "explainFr": "« Soko » = Marché."
      },
      {
        "id": "sw-l4-q3",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
        "explain": "\"Nenda moja kwa moja\" = go straight on: the market is ahead.",
        "explainFr": "« Nenda moja kwa moja » = va tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Nenda moja kwa moja!"
        }
      },
      {
        "id": "sw-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"Nyumbani\" mean?",
        "questionFr": "Que veut dire « Nyumbani » ?",
        "correctAnswer": "At home",
        "options": [
          "At home",
          "Left",
          "Box, chest",
          "Right"
        ],
        "correctAnswerFr": "À la maison",
        "optionsFr": [
          "À la maison",
          "Gauche",
          "Coffre",
          "Droite"
        ],
        "explain": "\"Nyumba\" = house, \"nyumbani\" = at home (-ni = at, in).",
        "explainFr": "« Nyumba » = maison, « nyumbani » = à la maison (-ni = à, dans)."
      },
      {
        "id": "sw-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"Shule\" mean?",
        "questionFr": "Que veut dire « Shule » ?",
        "correctAnswer": "School",
        "options": [
          "At home",
          "Box, chest",
          "Market",
          "School"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "À la maison",
          "Coffre",
          "Marché",
          "École"
        ],
        "explain": "\"Shule\" = School.",
        "explainFr": "« Shule » = École."
      },
      {
        "id": "sw-l4-q6",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
        "explain": "\"Pinda kulia\" = turn right: the school.",
        "explainFr": "« Pinda kulia » = tourne à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "Pinda kulia!"
        }
      },
      {
        "id": "sw-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"Kulia\" mean?",
        "questionFr": "Que veut dire « Kulia » ?",
        "correctAnswer": "Right",
        "options": [
          "Right",
          "School",
          "At home",
          "Box, chest"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Droite",
          "École",
          "À la maison",
          "Coffre"
        ],
        "explain": "\"Kulia\" = Right.",
        "explainFr": "« Kulia » = Droite."
      },
      {
        "id": "sw-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"Kushoto\" mean?",
        "questionFr": "Que veut dire « Kushoto » ?",
        "correctAnswer": "Left",
        "options": [
          "Left",
          "At home",
          "Straight on",
          "Chair"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Gauche",
          "À la maison",
          "Tout droit",
          "Chaise"
        ],
        "explain": "\"Kushoto\" = Left.",
        "explainFr": "« Kushoto » = Gauche."
      },
      {
        "id": "sw-l4-q9",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
        "explain": "\"Pinda kushoto\" = turn left: home.",
        "explainFr": "« Pinda kushoto » = tourne à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Pinda kushoto!"
        }
      },
      {
        "id": "sw-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"Moja kwa moja\" mean?",
        "questionFr": "Que veut dire « Moja kwa moja » ?",
        "correctAnswer": "Straight on",
        "options": [
          "Chair",
          "Straight on",
          "At home",
          "Market"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Chaise",
          "Tout droit",
          "À la maison",
          "Marché"
        ],
        "explain": "\"Moja kwa moja\" = one by one: straight on.",
        "explainFr": "« Moja kwa moja » = un par un : tout droit."
      },
      {
        "id": "sw-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"Kiti\" mean?",
        "questionFr": "Que veut dire « Kiti » ?",
        "correctAnswer": "Chair",
        "options": [
          "Right",
          "Box, chest",
          "Left",
          "Chair"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Droite",
          "Coffre",
          "Gauche",
          "Chaise"
        ],
        "explain": "\"Kiti\" = Chair.",
        "explainFr": "« Kiti » = Chaise."
      },
      {
        "id": "sw-l4-q12",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
        "explain": "\"Rudi nyuma\" = go back: rudi = return, nyuma = behind.",
        "explainFr": "« Rudi nyuma » = reviens : rudi = revenir, nyuma = derrière.",
        "place": {
          "kind": "road",
          "line": "Rudi nyuma!"
        }
      },
      {
        "id": "sw-l4-q13",
        "type": "multiple-choice",
        "question": "What does \"Sanduku\" mean?",
        "questionFr": "Que veut dire « Sanduku » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "School",
          "Box, chest",
          "Chair",
          "Left"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "École",
          "Coffre",
          "Chaise",
          "Gauche"
        ],
        "explain": "\"Sanduku\" = Box, chest.",
        "explainFr": "« Sanduku » = Coffre."
      },
      {
        "id": "sw-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Swahili?",
        "questionFr": "Comment dit-on « Marché » en swahili ?",
        "correctAnswer": "Soko",
        "options": [
          "Soko",
          "Nyumbani",
          "Kushoto",
          "Kulia"
        ],
        "explain": "\"Soko\" = Market.",
        "explainFr": "« Soko » = Marché."
      },
      {
        "id": "sw-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Juma says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Juma. Touche où va le ballon.",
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
        "explain": "\"Juu ya\" = on top of: on the chair.",
        "explainFr": "« Juu ya » = sur : sur la chaise.",
        "place": {
          "kind": "ball",
          "line": "Weka mpira juu ya kiti!"
        }
      },
      {
        "id": "sw-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"At home\" in Swahili?",
        "questionFr": "Comment dit-on « À la maison » en swahili ?",
        "correctAnswer": "Nyumbani",
        "options": [
          "Kiti",
          "Moja kwa moja",
          "Nyumbani",
          "Soko"
        ],
        "explain": "\"Nyumba\" = house, \"nyumbani\" = at home (-ni = at, in).",
        "explainFr": "« Nyumba » = maison, « nyumbani » = à la maison (-ni = à, dans)."
      },
      {
        "id": "sw-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Juma says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Juma. Touche où va le ballon.",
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
        "explain": "\"Chini ya\" = under.",
        "explainFr": "« Chini ya » = sous.",
        "place": {
          "kind": "ball",
          "line": "Weka mpira chini ya kiti!"
        }
      },
      {
        "id": "sw-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Swahili?",
        "questionFr": "Comment dit-on « École » en swahili ?",
        "correctAnswer": "Shule",
        "options": [
          "Kiti",
          "Moja kwa moja",
          "Shule",
          "Kushoto"
        ],
        "explain": "\"Shule\" = School.",
        "explainFr": "« Shule » = École."
      },
      {
        "id": "sw-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Juma says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Juma. Touche où va le ballon.",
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
        "explain": "\"Ndani ya\" = inside: into the chest.",
        "explainFr": "« Ndani ya » = dans : dans le coffre.",
        "place": {
          "kind": "ball",
          "line": "Weka mpira ndani ya sanduku!"
        }
      },
      {
        "id": "sw-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Juma says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Juma. Touche où va le ballon.",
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
        "explain": "\"Kando ya\" = beside.",
        "explainFr": "« Kando ya » = à côté de.",
        "place": {
          "kind": "ball",
          "line": "Weka mpira kando ya kiti!"
        }
      }
    ]
  },
  {
    "id": "sw-lesson-5",
    "stageId": "swahili-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-l5-q1",
        "type": "multiple-choice",
        "question": "What does \"Fungua\" mean?",
        "questionFr": "Que veut dire « Fungua » ?",
        "correctAnswer": "Open",
        "options": [
          "Door",
          "Lamp",
          "Open",
          "Close"
        ],
        "correctAnswerFr": "Ouvrir",
        "optionsFr": [
          "Porte",
          "Lampe",
          "Ouvrir",
          "Fermer"
        ],
        "explain": "\"Fungua\" = Open.",
        "explainFr": "« Fungua » = Ouvrir."
      },
      {
        "id": "sw-l5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"House\" in Swahili?",
        "questionFr": "Comment dit-on « Maison » en swahili ?",
        "correctAnswer": "Nyumba",
        "options": [
          "Nyumba",
          "Tafadhali rudia",
          "Ghali",
          "Ninaelewa"
        ],
        "explain": "\"Ny\" as in \"canyon\": nyumba.",
        "explainFr": "« Ny » comme « gn » dans « montagne » : nyumba."
      },
      {
        "id": "sw-l5-q3",
        "type": "multiple-choice",
        "question": "What does \"Tafadhali\" mean?",
        "questionFr": "Que veut dire « Tafadhali » ?",
        "correctAnswer": "Please",
        "options": [
          "Close",
          "Please",
          "Lamp",
          "Room"
        ],
        "correctAnswerFr": "S'il te plaît",
        "optionsFr": [
          "Fermer",
          "S'il te plaît",
          "Lampe",
          "Chambre"
        ],
        "explain": "\"Tafadhali\" = please, to anyone.",
        "explainFr": "« Tafadhali » = s'il te plaît, à tout le monde."
      },
      {
        "id": "sw-l5-q4",
        "type": "multiple-choice",
        "question": "In \"Jina langu\", which word means \"my\"?",
        "questionFr": "Dans « Jina langu », quel mot veut dire « mon » ?",
        "correctAnswer": "langu",
        "options": [
          "langu",
          "jina",
          "ni",
          "nani"
        ],
        "explain": "\"Jina\" = name, \"langu\" = my: the word for \"my\" comes AFTER the thing in Swahili.",
        "explainFr": "« Jina » = nom, « langu » = mon : en swahili, « mon » vient APRÈS la chose."
      },
      {
        "id": "sw-l5-q5",
        "type": "multiple-choice",
        "question": "What does \"Ng'ombe\" mean?",
        "questionFr": "Que veut dire « Ng'ombe » ?",
        "correctAnswer": "Cow",
        "options": [
          "Cow",
          "Tea",
          "I understand",
          "I do not understand"
        ],
        "correctAnswerFr": "Vache",
        "optionsFr": [
          "Vache",
          "Thé",
          "Je comprends",
          "Je ne comprends pas"
        ],
        "explain": "\"Ng'\" is the \"ng\" of \"singer\", at the start of a word: ng'ombe.",
        "explainFr": "« Ng' » est le « ng » de « parking », en début de mot : ng'ombe."
      },
      {
        "id": "sw-l5-q6",
        "type": "multiple-choice",
        "question": "What does \"Taa\" mean?",
        "questionFr": "Que veut dire « Taa » ?",
        "correctAnswer": "Lamp",
        "options": [
          "Please",
          "Lamp",
          "Door",
          "Put out"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "S'il te plaît",
          "Lampe",
          "Porte",
          "Éteindre"
        ],
        "explain": "\"Taa\" = Lamp.",
        "explainFr": "« Taa » = Lampe."
      },
      {
        "id": "sw-l5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Swahili?",
        "questionFr": "Comment dit-on « École » en swahili ?",
        "correctAnswer": "Shule",
        "options": [
          "Kiti",
          "Moja kwa moja",
          "Shule",
          "Kushoto"
        ],
        "explain": "\"Shule\" = School.",
        "explainFr": "« Shule » = École."
      },
      {
        "id": "sw-l5-q8",
        "type": "multiple-choice",
        "question": "Does Swahili use tones, like Yoruba or Hausa?",
        "questionFr": "Le swahili utilise-t-il des tons, comme le yoruba ou le haoussa ?",
        "correctAnswer": "No, it has no tones",
        "options": [
          "No, it has no tones",
          "Yes, high and low",
          "Only in questions",
          "Only for names"
        ],
        "correctAnswerFr": "Non, il n'a pas de tons",
        "optionsFr": [
          "Non, il n'a pas de tons",
          "Oui, haut et bas",
          "Seulement dans les questions",
          "Seulement pour les noms"
        ],
        "explain": "Swahili is one of the few big African languages without tones: the stress on the second-last syllable does the work.",
        "explainFr": "Le swahili est l'une des rares grandes langues africaines sans tons : l'accent sur l'avant-dernière syllabe fait le travail."
      },
      {
        "id": "sw-l5-q9",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Zima taa\" = put out the lamp: zima = put out, taa = lamp.",
        "explainFr": "« Zima taa » = éteins la lampe : zima = éteindre, taa = lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Zima taa."
        }
      },
      {
        "id": "sw-l5-q10",
        "type": "multiple-choice",
        "question": "What does \"Jina\" mean?",
        "questionFr": "Que veut dire « Jina » ?",
        "correctAnswer": "Name",
        "options": [
          "Name",
          "Hello",
          "What is your name?",
          "I am fine"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Nom",
          "Bonjour",
          "Comment tu t'appelles ?",
          "Ça va bien"
        ],
        "explain": "\"Jina\" = Name.",
        "explainFr": "« Jina » = Nom."
      },
      {
        "id": "sw-l5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Expensive\" in Swahili?",
        "questionFr": "Comment dit-on « Cher » en swahili ?",
        "correctAnswer": "Ghali",
        "options": [
          "Tafadhali rudia",
          "Ninaelewa",
          "Nyumba",
          "Ghali"
        ],
        "explain": "\"Gh\" is a soft g from the throat (from Arabic).",
        "explainFr": "« Gh » est un g doux de la gorge (de l'arabe)."
      },
      {
        "id": "sw-l5-q12",
        "type": "type-answer",
        "question": "Answer Zawadi: tell her you are fine.",
        "questionFr": "Réponds à Zawadi : dis-lui que ça va bien.",
        "correctAnswer": "Sijambo",
        "explain": "\"Sijambo\" = I am fine (I have no trouble).",
        "explainFr": "« Sijambo » = ça va bien."
      },
      {
        "id": "sw-l5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"At home\" in Swahili?",
        "questionFr": "Comment dit-on « À la maison » en swahili ?",
        "correctAnswer": "Nyumbani",
        "options": [
          "Kiti",
          "Moja kwa moja",
          "Nyumbani",
          "Soko"
        ],
        "explain": "\"Nyumba\" = house, \"nyumbani\" = at home (-ni = at, in).",
        "explainFr": "« Nyumba » = maison, « nyumbani » = à la maison (-ni = à, dans)."
      },
      {
        "id": "sw-l5-q14",
        "type": "multiple-choice",
        "question": "What does \"Jina lako nani?\" mean?",
        "questionFr": "Que veut dire « Jina lako nani? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Hello",
          "What is your name?",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Bonjour",
          "Comment tu t'appelles ?",
          "Comment ça va ?",
          "Ça va bien"
        ],
        "explain": "\"Jina lako\" = your name, \"nani\" = who: \"your name is who?\"",
        "explainFr": "« Jina lako » = ton nom, « nani » = qui : « ton nom est qui ? »"
      },
      {
        "id": "sw-l5-q15",
        "type": "multiple-choice",
        "question": "Do what Juma says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Juma. Touche où va le ballon.",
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
        "explain": "\"Juu ya\" = on top of: on the chair.",
        "explainFr": "« Juu ya » = sur : sur la chaise.",
        "place": {
          "kind": "ball",
          "line": "Weka mpira juu ya kiti!"
        }
      },
      {
        "id": "sw-l5-q16",
        "type": "multiple-choice",
        "question": "What does \"Nyumbani\" mean?",
        "questionFr": "Que veut dire « Nyumbani » ?",
        "correctAnswer": "At home",
        "options": [
          "At home",
          "Left",
          "Box, chest",
          "Right"
        ],
        "correctAnswerFr": "À la maison",
        "optionsFr": [
          "À la maison",
          "Gauche",
          "Coffre",
          "Droite"
        ],
        "explain": "\"Nyumba\" = house, \"nyumbani\" = at home (-ni = at, in).",
        "explainFr": "« Nyumba » = maison, « nyumbani » = à la maison (-ni = à, dans)."
      },
      {
        "id": "sw-l5-q17",
        "type": "multiple-choice",
        "question": "What does \"Zima\" mean?",
        "questionFr": "Que veut dire « Zima » ?",
        "correctAnswer": "Put out",
        "options": [
          "Room",
          "Lamp",
          "Put out",
          "Switch on"
        ],
        "correctAnswerFr": "Éteindre",
        "optionsFr": [
          "Chambre",
          "Lampe",
          "Éteindre",
          "Allumer"
        ],
        "explain": "\"Zima\" = Put out.",
        "explainFr": "« Zima » = Éteindre."
      },
      {
        "id": "sw-l5-q18",
        "type": "multiple-choice",
        "question": "What does \"Sanduku\" mean?",
        "questionFr": "Que veut dire « Sanduku » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "School",
          "Box, chest",
          "Chair",
          "Left"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "École",
          "Coffre",
          "Chaise",
          "Gauche"
        ],
        "explain": "\"Sanduku\" = Box, chest.",
        "explainFr": "« Sanduku » = Coffre."
      },
      {
        "id": "sw-l5-q19",
        "type": "multiple-choice",
        "question": "What does \"Kwa heri\" mean?",
        "questionFr": "Que veut dire « Kwa heri » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "What is your name?",
          "Goodbye",
          "Welcome",
          "I am fine"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Au revoir",
          "Bienvenue",
          "Ça va bien"
        ],
        "explain": "\"Kwa heri\" = with blessing: goodbye.",
        "explainFr": "« Kwa heri » = avec bénédiction : au revoir."
      },
      {
        "id": "sw-l5-q20",
        "type": "multiple-choice",
        "question": "What does \"Chai\" mean?",
        "questionFr": "Que veut dire « Chai » ?",
        "correctAnswer": "Tea",
        "options": [
          "House",
          "I understand",
          "Please say it again",
          "Tea"
        ],
        "correctAnswerFr": "Thé",
        "optionsFr": [
          "Maison",
          "Je comprends",
          "Répète, s'il te plaît",
          "Thé"
        ],
        "explain": "\"Ch\" as in \"chair\": chai.",
        "explainFr": "« Ch » comme « tch » : chai."
      }
    ]
  },
  {
    "id": "sw-lesson-6",
    "stageId": "swahili-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Habari za asubuhi! A day in the town",
    "titleFr": "Habari za asubuhi ! Une journée en ville",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Juma greets you. What does he say?",
        "questionFr": "7 h du matin. Juma te salue. Que dit-il ?",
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
        "explain": "\"Habari za asubuhi?\" = good morning (\"news of the morning?\"). Answer: \"Nzuri\" (good).",
        "explainFr": "« Habari za asubuhi ? » = bonjour (« des nouvelles du matin ? »). Réponse : « Nzuri » (bien).",
        "talk": {
          "who": "ugo",
          "line": "Habari za asubuhi!",
          "wave": true,
          "reply": "Nzuri!"
        }
      },
      {
        "id": "sw-l6-q2",
        "type": "multiple-choice",
        "question": "What does \"Zima\" mean?",
        "questionFr": "Que veut dire « Zima » ?",
        "correctAnswer": "Put out",
        "options": [
          "Room",
          "Lamp",
          "Put out",
          "Switch on"
        ],
        "correctAnswerFr": "Éteindre",
        "optionsFr": [
          "Chambre",
          "Lampe",
          "Éteindre",
          "Allumer"
        ],
        "explain": "\"Zima\" = Put out.",
        "explainFr": "« Zima » = Éteindre."
      },
      {
        "id": "sw-l6-q3",
        "type": "type-answer",
        "question": "Answer Juma: the news is good.",
        "questionFr": "Réponds à Juma : les nouvelles sont bonnes.",
        "correctAnswer": "Nzuri"
      },
      {
        "id": "sw-l6-q4",
        "type": "multiple-choice",
        "question": "What does \"Kushoto\" mean?",
        "questionFr": "Que veut dire « Kushoto » ?",
        "correctAnswer": "Left",
        "options": [
          "Left",
          "At home",
          "Straight on",
          "Chair"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Gauche",
          "À la maison",
          "Tout droit",
          "Chaise"
        ],
        "explain": "\"Kushoto\" = Left.",
        "explainFr": "« Kushoto » = Gauche."
      },
      {
        "id": "sw-l6-q5",
        "type": "multiple-choice",
        "question": "1 pm. Zawadi is back from the well. What does she say?",
        "questionFr": "13 h. Zawadi revient du puits. Que dit-elle ?",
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
        "explain": "\"Habari za mchana?\" = good afternoon (\"news of the afternoon?\").",
        "explainFr": "« Habari za mchana ? » = bon après-midi.",
        "talk": {
          "who": "ada",
          "line": "Habari za mchana!",
          "wave": true,
          "reply": "Nzuri!"
        }
      },
      {
        "id": "sw-l6-q6",
        "type": "multiple-choice",
        "question": "What does \"Kwa heri\" mean?",
        "questionFr": "Que veut dire « Kwa heri » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "What is your name?",
          "Goodbye",
          "Welcome",
          "I am fine"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Au revoir",
          "Bienvenue",
          "Ça va bien"
        ],
        "explain": "\"Kwa heri\" = with blessing: goodbye.",
        "explainFr": "« Kwa heri » = avec bénédiction : au revoir."
      },
      {
        "id": "sw-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Juma at the well. What do you say?",
        "questionFr": "Tu bouscules Juma au puits. Que dis-tu ?",
        "correctAnswer": "Samahani",
        "options": [
          "Samahani",
          "Asante",
          "Karibu",
          "Kwa heri"
        ],
        "explain": "\"Samahani\" = excuse me, I am sorry (for something you did). Asante = thank you, Karibu = welcome, Kwa heri = goodbye.",
        "explainFr": "« Samahani » = excuse-moi, pardon (pour ce que tu as fait). Asante = merci, Karibu = bienvenue, Kwa heri = au revoir."
      },
      {
        "id": "sw-l6-q8",
        "type": "multiple-choice",
        "question": "What does \"Jina lako nani?\" mean?",
        "questionFr": "Que veut dire « Jina lako nani? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "Hello",
          "What is your name?",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Bonjour",
          "Comment tu t'appelles ?",
          "Comment ça va ?",
          "Ça va bien"
        ],
        "explain": "\"Jina lako\" = your name, \"nani\" = who: \"your name is who?\"",
        "explainFr": "« Jina lako » = ton nom, « nani » = qui : « ton nom est qui ? »"
      },
      {
        "id": "sw-l6-q9",
        "type": "multiple-choice",
        "question": "Zawadi is thirsty. What does she ask?",
        "questionFr": "Zawadi a soif. Que demande-t-elle ?",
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
        "explain": "\"Tafadhali, nipe maji\": tafadhali = please, nipe = give me, maji = water.",
        "explainFr": "« Tafadhali, nipe maji » : tafadhali = s'il te plaît, nipe = donne-moi, maji = eau.",
        "talk": {
          "who": "ada",
          "line": "Tafadhali, nipe maji.",
          "reply": "Asante!"
        }
      },
      {
        "id": "sw-l6-q10",
        "type": "multiple-choice",
        "question": "What does \"Sijambo\" mean?",
        "questionFr": "Que veut dire « Sijambo » ?",
        "correctAnswer": "I am fine",
        "options": [
          "Name",
          "What is your name?",
          "Goodbye",
          "I am fine"
        ],
        "correctAnswerFr": "Ça va bien",
        "optionsFr": [
          "Nom",
          "Comment tu t'appelles ?",
          "Au revoir",
          "Ça va bien"
        ],
        "explain": "\"Sijambo\" = I have no trouble: the answer to Hujambo.",
        "explainFr": "« Sijambo » = je n'ai pas de souci : la réponse à Hujambo."
      },
      {
        "id": "sw-l6-q11",
        "type": "type-answer",
        "question": "Zawadi shares her mangoes with you. Type thank you.",
        "questionFr": "Zawadi partage ses mangues avec toi. Écris merci.",
        "correctAnswer": "Asante",
        "explain": "\"Asante\" = thank you; \"Asante sana\" = thank you very much.",
        "explainFr": "« Asante » = merci ; « Asante sana » = merci beaucoup."
      },
      {
        "id": "sw-l6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Room\" in Swahili?",
        "questionFr": "Comment dit-on « Chambre » en swahili ?",
        "correctAnswer": "Chumba",
        "options": [
          "Funga",
          "Washa",
          "Mlango",
          "Chumba"
        ],
        "explain": "\"Chumba\" = Room.",
        "explainFr": "« Chumba » = Chambre."
      },
      {
        "id": "sw-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Mzee Bakari, the elder, greets you. What does he say?",
        "questionFr": "18 h. Mzee Bakari, l'ancien, te salue. Que dit-il ?",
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
        "explain": "\"Habari za jioni\" = good evening, \"mwanangu\" = my child. Elders call young people \"mwanangu\".",
        "explainFr": "« Habari za jioni » = bonsoir, « mwanangu » = mon enfant.",
        "talk": {
          "who": "elder",
          "line": "Habari za jioni, mwanangu.",
          "wave": true,
          "reply": "Nzuri, Mzee!"
        }
      },
      {
        "id": "sw-l6-q14",
        "type": "multiple-choice",
        "question": "In \"Jina langu\", which word means \"my\"?",
        "questionFr": "Dans « Jina langu », quel mot veut dire « mon » ?",
        "correctAnswer": "langu",
        "options": [
          "langu",
          "jina",
          "ni",
          "nani"
        ],
        "explain": "\"Jina\" = name, \"langu\" = my: the word for \"my\" comes AFTER the thing in Swahili.",
        "explainFr": "« Jina » = nom, « langu » = mon : en swahili, « mon » vient APRÈS la chose."
      },
      {
        "id": "sw-l6-q15",
        "type": "multiple-choice",
        "question": "Greet the elder back: it is evening.",
        "questionFr": "Réponds à l'ancien : c'est le soir.",
        "correctAnswer": "Habari za jioni",
        "options": [
          "Habari za asubuhi",
          "Habari za mchana",
          "Habari za jioni",
          "Usiku mwema"
        ],
        "explain": "Habari za asubuhi = morning, Habari za mchana = afternoon, Habari za jioni = evening, Usiku mwema = good night.",
        "explainFr": "Habari za asubuhi = matin, Habari za mchana = après-midi, Habari za jioni = soir, Usiku mwema = bonne nuit."
      },
      {
        "id": "sw-l6-q16",
        "type": "multiple-choice",
        "question": "What does \"Fungua\" mean?",
        "questionFr": "Que veut dire « Fungua » ?",
        "correctAnswer": "Open",
        "options": [
          "Door",
          "Lamp",
          "Open",
          "Close"
        ],
        "correctAnswerFr": "Ouvrir",
        "optionsFr": [
          "Porte",
          "Lampe",
          "Ouvrir",
          "Fermer"
        ],
        "explain": "\"Fungua\" = Open.",
        "explainFr": "« Fungua » = Ouvrir."
      },
      {
        "id": "sw-l6-q17",
        "type": "multiple-choice",
        "question": "What does \"Hujambo?\" mean?",
        "questionFr": "Que veut dire « Hujambo? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "How are you?",
          "Goodbye",
          "Hello",
          "Welcome"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Comment ça va ?",
          "Au revoir",
          "Bonjour",
          "Bienvenue"
        ],
        "explain": "\"Hujambo?\" = are you without trouble? It is said to one person.",
        "explainFr": "« Hujambo ? » = tu n'as pas de souci ? Ça se dit à une personne."
      },
      {
        "id": "sw-l6-q18",
        "type": "multiple-choice",
        "question": "9 pm. Juma goes home to sleep. What does he say?",
        "questionFr": "21 h. Juma rentre dormir. Que dit-il ?",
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
        "explain": "\"Usiku mwema\" = good night: \"a good night\".",
        "explainFr": "« Usiku mwema » = bonne nuit.",
        "talk": {
          "who": "ugo",
          "line": "Usiku mwema!",
          "wave": true,
          "reply": "Usiku mwema!"
        }
      },
      {
        "id": "sw-l6-q19",
        "type": "multiple-choice",
        "question": "What does \"Washa\" mean?",
        "questionFr": "Que veut dire « Washa » ?",
        "correctAnswer": "Switch on",
        "options": [
          "Please",
          "Switch on",
          "Lamp",
          "Put out"
        ],
        "correctAnswerFr": "Allumer",
        "optionsFr": [
          "S'il te plaît",
          "Allumer",
          "Lampe",
          "Éteindre"
        ],
        "explain": "\"Washa\" = Switch on.",
        "explainFr": "« Washa » = Allumer."
      },
      {
        "id": "sw-l6-q20",
        "type": "multiple-choice",
        "question": "Zawadi says \"Kwa heri! Tutaonana kesho.\" What is \"Tutaonana kesho\"?",
        "questionFr": "Zawadi dit « Kwa heri ! Tutaonana kesho. » Que veut dire « Tutaonana kesho » ?",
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
        "explain": "\"Tutaonana\" = we will see each other, \"kesho\" = tomorrow.",
        "explainFr": "« Tutaonana » = nous nous verrons, « kesho » = demain.",
        "talk": {
          "who": "ada",
          "line": "Kwa heri! Tutaonana kesho.",
          "wave": true,
          "reply": "Tutaonana!"
        }
      }
    ]
  },
  {
    "id": "sw-lesson-7",
    "stageId": "swahili-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Mtihani wa Mzee: the elder's test",
    "titleFr": "Mtihani wa Mzee : l'épreuve de l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-l7-q1",
        "type": "type-answer",
        "question": "The elder tests you. Tell him YOUR name: \"Jina langu ni …\"",
        "questionFr": "L'ancien te met à l'épreuve. Dis-lui TON prénom : « Jina langu ni … »",
        "correctAnswer": "Jina langu ni …",
        "explain": "Jina langu ni … = My name is …",
        "explainFr": "Jina langu ni … = Je m'appelle …",
        "acceptPrefix": "Jina langu ni",
        "talk": {
          "who": "elder",
          "line": "Karibu, mwanangu! Jina lako nani?",
          "wave": true,
          "reply": "Vizuri sana, {name}!"
        }
      },
      {
        "id": "sw-l7-m1",
        "type": "multiple-choice",
        "question": "What does \"Kulia\" mean?",
        "questionFr": "Que veut dire « Kulia » ?",
        "correctAnswer": "Right",
        "options": [
          "Right",
          "School",
          "At home",
          "Box, chest"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Droite",
          "École",
          "À la maison",
          "Coffre"
        ],
        "explain": "\"Kulia\" = Right.",
        "explainFr": "« Kulia » = Droite."
      },
      {
        "id": "sw-l7-m2",
        "type": "multiple-choice",
        "question": "What does \"Funga\" mean?",
        "questionFr": "Que veut dire « Funga » ?",
        "correctAnswer": "Close",
        "options": [
          "Lamp",
          "Close",
          "Room",
          "Put out"
        ],
        "correctAnswerFr": "Fermer",
        "optionsFr": [
          "Lampe",
          "Fermer",
          "Chambre",
          "Éteindre"
        ],
        "explain": "\"Funga\" = close, shut; \"fungua\" (with -ua) = undo it: open.",
        "explainFr": "« Funga » = fermer ; « fungua » (avec -ua) = défaire : ouvrir."
      },
      {
        "id": "sw-l7-m3",
        "type": "multiple-choice",
        "question": "What does \"Sijambo\" mean?",
        "questionFr": "Que veut dire « Sijambo » ?",
        "correctAnswer": "I am fine",
        "options": [
          "Name",
          "What is your name?",
          "Goodbye",
          "I am fine"
        ],
        "correctAnswerFr": "Ça va bien",
        "optionsFr": [
          "Nom",
          "Comment tu t'appelles ?",
          "Au revoir",
          "Ça va bien"
        ],
        "explain": "\"Sijambo\" = I have no trouble: the answer to Hujambo.",
        "explainFr": "« Sijambo » = je n'ai pas de souci : la réponse à Hujambo."
      },
      {
        "id": "sw-l7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"At home\" in Swahili?",
        "questionFr": "Comment dit-on « À la maison » en swahili ?",
        "correctAnswer": "Nyumbani",
        "options": [
          "Kiti",
          "Moja kwa moja",
          "Nyumbani",
          "Soko"
        ],
        "explain": "\"Nyumba\" = house, \"nyumbani\" = at home (-ni = at, in).",
        "explainFr": "« Nyumba » = maison, « nyumbani » = à la maison (-ni = à, dans)."
      },
      {
        "id": "sw-l7-m5",
        "type": "type-answer",
        "question": "Zawadi shares her mangoes with you. Type thank you.",
        "questionFr": "Zawadi partage ses mangues avec toi. Écris merci.",
        "correctAnswer": "Asante",
        "explain": "\"Asante\" = thank you; \"Asante sana\" = thank you very much.",
        "explainFr": "« Asante » = merci ; « Asante sana » = merci beaucoup."
      },
      {
        "id": "sw-l7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Swahili?",
        "questionFr": "Comment dit-on « Ouvrir » en swahili ?",
        "correctAnswer": "Fungua",
        "options": [
          "Zima",
          "Tafadhali",
          "Taa",
          "Fungua"
        ],
        "explain": "\"Fungua\" = Open.",
        "explainFr": "« Fungua » = Ouvrir."
      },
      {
        "id": "sw-l7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Room\" in Swahili?",
        "questionFr": "Comment dit-on « Chambre » en swahili ?",
        "correctAnswer": "Chumba",
        "options": [
          "Funga",
          "Washa",
          "Mlango",
          "Chumba"
        ],
        "explain": "\"Chumba\" = Room.",
        "explainFr": "« Chumba » = Chambre."
      },
      {
        "id": "sw-l7-m8",
        "type": "multiple-choice",
        "question": "What does \"Ghali\" mean?",
        "questionFr": "Que veut dire « Ghali » ?",
        "correctAnswer": "Expensive",
        "options": [
          "I do not understand",
          "Cow",
          "Tea",
          "Expensive"
        ],
        "correctAnswerFr": "Cher",
        "optionsFr": [
          "Je ne comprends pas",
          "Vache",
          "Thé",
          "Cher"
        ],
        "explain": "\"Gh\" is a soft g from the throat (from Arabic).",
        "explainFr": "« Gh » est un g doux de la gorge (de l'arabe)."
      },
      {
        "id": "sw-l7-m9",
        "type": "multiple-choice",
        "question": "What does \"Nyumbani\" mean?",
        "questionFr": "Que veut dire « Nyumbani » ?",
        "correctAnswer": "At home",
        "options": [
          "At home",
          "Left",
          "Box, chest",
          "Right"
        ],
        "correctAnswerFr": "À la maison",
        "optionsFr": [
          "À la maison",
          "Gauche",
          "Coffre",
          "Droite"
        ],
        "explain": "\"Nyumba\" = house, \"nyumbani\" = at home (-ni = at, in).",
        "explainFr": "« Nyumba » = maison, « nyumbani » = à la maison (-ni = à, dans)."
      },
      {
        "id": "sw-l7-m10",
        "type": "multiple-choice",
        "question": "Greet the elder back: it is evening.",
        "questionFr": "Réponds à l'ancien : c'est le soir.",
        "correctAnswer": "Habari za jioni",
        "options": [
          "Habari za asubuhi",
          "Habari za mchana",
          "Habari za jioni",
          "Usiku mwema"
        ],
        "explain": "Habari za asubuhi = morning, Habari za mchana = afternoon, Habari za jioni = evening, Usiku mwema = good night.",
        "explainFr": "Habari za asubuhi = matin, Habari za mchana = après-midi, Habari za jioni = soir, Usiku mwema = bonne nuit."
      },
      {
        "id": "sw-l7-m11",
        "type": "multiple-choice",
        "question": "What does \"Karibu\" mean?",
        "questionFr": "Que veut dire « Karibu » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Name",
          "Hello",
          "How are you?",
          "Welcome"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Nom",
          "Bonjour",
          "Comment ça va ?",
          "Bienvenue"
        ],
        "explain": "\"Karibu\" = welcome, come in. It is also the answer to \"Asante\": you are welcome.",
        "explainFr": "« Karibu » = bienvenue, entre. C'est aussi la réponse à « Asante » : de rien."
      },
      {
        "id": "sw-l7-m12",
        "type": "multiple-choice",
        "question": "In \"Jina langu\", which word means \"my\"?",
        "questionFr": "Dans « Jina langu », quel mot veut dire « mon » ?",
        "correctAnswer": "langu",
        "options": [
          "langu",
          "jina",
          "ni",
          "nani"
        ],
        "explain": "\"Jina\" = name, \"langu\" = my: the word for \"my\" comes AFTER the thing in Swahili.",
        "explainFr": "« Jina » = nom, « langu » = mon : en swahili, « mon » vient APRÈS la chose."
      },
      {
        "id": "sw-l7-m13",
        "type": "multiple-choice",
        "question": "Many Swahili words come from Arabic, like \"dh\" in \"tafadhali\". How is \"dh\" said?",
        "questionFr": "Beaucoup de mots viennent de l'arabe, comme « dh » dans « tafadhali ». Comment se dit « dh » ?",
        "correctAnswer": "Like \"th\" in \"this\"",
        "options": [
          "Like \"th\" in \"this\"",
          "Like d in \"dog\"",
          "Like z in \"zoo\"",
          "It is silent"
        ],
        "correctAnswerFr": "Comme « th » anglais dans « this »",
        "optionsFr": [
          "Comme « th » anglais dans « this »",
          "Comme d dans « dos »",
          "Comme z dans « zoo »",
          "C'est muet"
        ],
        "explain": "\"dh\" = the soft \"th\" of \"this\"; \"th\" = the \"th\" of \"think\".",
        "explainFr": "« dh » = le « th » doux de « this » ; « th » = le « th » de « think »."
      },
      {
        "id": "sw-l7-m14",
        "type": "multiple-choice",
        "question": "What does \"Sanduku\" mean?",
        "questionFr": "Que veut dire « Sanduku » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "School",
          "Box, chest",
          "Chair",
          "Left"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "École",
          "Coffre",
          "Chaise",
          "Gauche"
        ],
        "explain": "\"Sanduku\" = Box, chest.",
        "explainFr": "« Sanduku » = Coffre."
      },
      {
        "id": "sw-l7-m15",
        "type": "multiple-choice",
        "question": "What does \"Chai\" mean?",
        "questionFr": "Que veut dire « Chai » ?",
        "correctAnswer": "Tea",
        "options": [
          "House",
          "I understand",
          "Please say it again",
          "Tea"
        ],
        "correctAnswerFr": "Thé",
        "optionsFr": [
          "Maison",
          "Je comprends",
          "Répète, s'il te plaît",
          "Thé"
        ],
        "explain": "\"Ch\" as in \"chair\": chai.",
        "explainFr": "« Ch » comme « tch » : chai."
      },
      {
        "id": "sw-l7-m16",
        "type": "multiple-choice",
        "question": "What does \"Fungua\" mean?",
        "questionFr": "Que veut dire « Fungua » ?",
        "correctAnswer": "Open",
        "options": [
          "Door",
          "Lamp",
          "Open",
          "Close"
        ],
        "correctAnswerFr": "Ouvrir",
        "optionsFr": [
          "Porte",
          "Lampe",
          "Ouvrir",
          "Fermer"
        ],
        "explain": "\"Fungua\" = Open.",
        "explainFr": "« Fungua » = Ouvrir."
      },
      {
        "id": "sw-l7-m17",
        "type": "multiple-choice",
        "question": "What does \"Kwa heri\" mean?",
        "questionFr": "Que veut dire « Kwa heri » ?",
        "correctAnswer": "Goodbye",
        "options": [
          "What is your name?",
          "Goodbye",
          "Welcome",
          "I am fine"
        ],
        "correctAnswerFr": "Au revoir",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Au revoir",
          "Bienvenue",
          "Ça va bien"
        ],
        "explain": "\"Kwa heri\" = with blessing: goodbye.",
        "explainFr": "« Kwa heri » = avec bénédiction : au revoir."
      },
      {
        "id": "sw-l7-m18",
        "type": "multiple-choice",
        "question": "What does \"Tafadhali rudia\" mean?",
        "questionFr": "Que veut dire « Tafadhali rudia » ?",
        "correctAnswer": "Please say it again",
        "options": [
          "Tea",
          "Please say it again",
          "Cow",
          "Expensive"
        ],
        "correctAnswerFr": "Répète, s'il te plaît",
        "optionsFr": [
          "Thé",
          "Répète, s'il te plaît",
          "Vache",
          "Cher"
        ],
        "explain": "\"Rudia\" = repeat, say again.",
        "explainFr": "« Rudia » = répéter."
      },
      {
        "id": "sw-l7-q20",
        "type": "multiple-choice",
        "question": "The elder is happy with you. What does \"Umefanya vizuri\" mean?",
        "questionFr": "L'ancien est content. Que veut dire « Umefanya vizuri » ?",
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
        "explain": "\"Umefanya vizuri\" = you have done well. You are now Mwenyeji, a local of the town!",
        "explainFr": "« Umefanya vizuri » = tu as bien fait. Te voilà Mwenyeji, un enfant de la ville !",
        "talk": {
          "who": "elder",
          "line": "Umefanya vizuri! Sasa wewe ni mwenyeji.",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "sw-s1b-1",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Asubuhi: the morning",
    "titleFr": "Asubuhi : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn in the town. Juma comes out of his house. What does he say?",
        "questionFr": "L'aube en ville. Juma sort de chez lui. Que dit-il ?",
        "correctAnswer": "Good morning! How did you wake up?",
        "options": [
          "Good morning! How did you wake up?",
          "Good night! Sleep well.",
          "Good afternoon! Are you hungry?",
          "Welcome! Sit down."
        ],
        "correctAnswerFr": "Bonjour ! Comment t'es-tu réveillé ?",
        "optionsFr": [
          "Bonjour ! Comment t'es-tu réveillé ?",
          "Bonne nuit ! Dors bien.",
          "Bon après-midi ! Tu as faim ?",
          "Bienvenue ! Assieds-toi."
        ],
        "talk": {
          "who": "ugo",
          "line": "Habari za asubuhi! Umeamkaje?",
          "wave": true,
          "reply": "Salama!"
        }
      },
      {
        "id": "sw-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Asubuhi\" mean?",
        "questionFr": "Que veut dire « Asubuhi » ?",
        "correctAnswer": "Morning",
        "options": [
          "Morning",
          "Good morning",
          "Very well",
          "No"
        ],
        "correctAnswerFr": "Matin",
        "optionsFr": [
          "Matin",
          "Bonjour (matin)",
          "Très bien",
          "Non"
        ],
        "explain": "\"Asubuhi\" = Morning.",
        "explainFr": "« Asubuhi » = Matin."
      },
      {
        "id": "sw-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Habari za asubuhi\" mean?",
        "questionFr": "Que veut dire « Habari za asubuhi » ?",
        "correctAnswer": "Good morning",
        "options": [
          "Peacefully, well",
          "Very well",
          "Good morning",
          "Yes"
        ],
        "correctAnswerFr": "Bonjour (matin)",
        "optionsFr": [
          "En paix, bien",
          "Très bien",
          "Bonjour (matin)",
          "Oui"
        ],
        "explain": "\"Habari za asubuhi?\" = news of the morning? Said until about noon.",
        "explainFr": "« Habari za asubuhi ? » = des nouvelles du matin ? Jusqu'à midi environ."
      },
      {
        "id": "sw-s1b1-q4",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Kumekucha\" = it has dawned. Zima taa = put out the lamp.",
        "explainFr": "« Kumekucha » = le jour s'est levé. Zima taa = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Kumekucha. Zima taa."
        }
      },
      {
        "id": "sw-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Umeamkaje?\" mean?",
        "questionFr": "Que veut dire « Umeamkaje? » ?",
        "correctAnswer": "How did you wake up?",
        "options": [
          "Peacefully, well",
          "Yes",
          "How did you wake up?",
          "No"
        ],
        "correctAnswerFr": "Comment t'es-tu réveillé ?",
        "optionsFr": [
          "En paix, bien",
          "Oui",
          "Comment t'es-tu réveillé ?",
          "Non"
        ],
        "explain": "\"Umeamkaje?\" = how have you woken up? A warm morning question.",
        "explainFr": "« Umeamkaje ? » = comment t'es-tu réveillé ? Une question chaleureuse du matin."
      },
      {
        "id": "sw-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Salama\" mean?",
        "questionFr": "Que veut dire « Salama » ?",
        "correctAnswer": "Peacefully, well",
        "options": [
          "Yes",
          "Morning",
          "Peacefully, well",
          "Good morning"
        ],
        "correctAnswerFr": "En paix, bien",
        "optionsFr": [
          "Oui",
          "Matin",
          "En paix, bien",
          "Bonjour (matin)"
        ],
        "explain": "\"Salama\" = peace, safely: \"Nimeamka salama\" = I woke up well.",
        "explainFr": "« Salama » = paix : « Nimeamka salama » = je me suis bien réveillé."
      },
      {
        "id": "sw-s1b1-q7",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Fungua mlango, tafadhali."
        }
      },
      {
        "id": "sw-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Vizuri sana\" mean?",
        "questionFr": "Que veut dire « Vizuri sana » ?",
        "correctAnswer": "Very well",
        "options": [
          "How did you wake up?",
          "Peacefully, well",
          "Very well",
          "Morning"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Comment t'es-tu réveillé ?",
          "En paix, bien",
          "Très bien",
          "Matin"
        ],
        "explain": "\"Vizuri\" = well, \"sana\" = very.",
        "explainFr": "« Vizuri » = bien, « sana » = très."
      },
      {
        "id": "sw-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Ndiyo\" mean?",
        "questionFr": "Que veut dire « Ndiyo » ?",
        "correctAnswer": "Yes",
        "options": [
          "Peacefully, well",
          "Yes",
          "Very well",
          "Morning"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "En paix, bien",
          "Oui",
          "Très bien",
          "Matin"
        ],
        "explain": "\"Ndiyo\" = Yes.",
        "explainFr": "« Ndiyo » = Oui."
      },
      {
        "id": "sw-s1b1-q10",
        "type": "multiple-choice",
        "question": "What does \"Habari za asubuhi?\" really ask?",
        "questionFr": "Que demande vraiment « Habari za asubuhi ? » ?",
        "correctAnswer": "What is the news this morning?",
        "options": [
          "What is the news this morning?",
          "Where are you going?",
          "Did you eat?",
          "What time is it?"
        ],
        "correctAnswerFr": "Quelles sont les nouvelles ce matin ?",
        "optionsFr": [
          "Quelles sont les nouvelles ce matin ?",
          "Où vas-tu ?",
          "Tu as mangé ?",
          "Quelle heure est-il ?"
        ],
        "explain": "\"Habari\" = news, \"za\" = of, \"asubuhi\" = morning. The usual answer is \"Nzuri\" (good), even on a hard day.",
        "explainFr": "« Habari » = nouvelles, « za » = de, « asubuhi » = matin. On répond d'habitude « Nzuri » (bien), même un jour difficile."
      },
      {
        "id": "sw-s1b1-q11",
        "type": "multiple-choice",
        "question": "What does \"Hapana\" mean?",
        "questionFr": "Que veut dire « Hapana » ?",
        "correctAnswer": "No",
        "options": [
          "Peacefully, well",
          "How did you wake up?",
          "Good morning",
          "No"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "En paix, bien",
          "Comment t'es-tu réveillé ?",
          "Bonjour (matin)",
          "Non"
        ],
        "explain": "\"Hapana\" = No.",
        "explainFr": "« Hapana » = Non."
      },
      {
        "id": "sw-s1b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"How did you wake up?\" in Swahili?",
        "questionFr": "Comment dit-on « Comment t'es-tu réveillé ? » en swahili ?",
        "correctAnswer": "Umeamkaje?",
        "options": [
          "Hapana",
          "Habari za asubuhi",
          "Umeamkaje?",
          "Asubuhi"
        ],
        "explain": "\"Umeamkaje?\" = how have you woken up? A warm morning question.",
        "explainFr": "« Umeamkaje ? » = comment t'es-tu réveillé ? Une question chaleureuse du matin."
      },
      {
        "id": "sw-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Habari za asubuhi, mwanangu. Kaa.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Habari za asubuhi, mwanangu. Kaa. »",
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
        "explain": "The elder greets you and says \"Kaa\" = sit down.",
        "explainFr": "L'ancien te salue et dit « Kaa » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Habari za asubuhi, mwanangu. Kaa.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-s1b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Very well\" in Swahili?",
        "questionFr": "Comment dit-on « Très bien » en swahili ?",
        "correctAnswer": "Vizuri sana",
        "options": [
          "Asubuhi",
          "Vizuri sana",
          "Salama",
          "Habari za asubuhi"
        ],
        "explain": "\"Vizuri\" = well, \"sana\" = very.",
        "explainFr": "« Vizuri » = bien, « sana » = très."
      },
      {
        "id": "sw-s1b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning\" in Swahili?",
        "questionFr": "Comment dit-on « Bonjour (matin) » en swahili ?",
        "correctAnswer": "Habari za asubuhi",
        "options": [
          "Asubuhi",
          "Hapana",
          "Vizuri sana",
          "Habari za asubuhi"
        ],
        "explain": "\"Habari za asubuhi?\" = news of the morning? Said until about noon.",
        "explainFr": "« Habari za asubuhi ? » = des nouvelles du matin ? Jusqu'à midi environ."
      },
      {
        "id": "sw-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the elder: very well.",
        "questionFr": "Réponds à l'ancien : très bien.",
        "correctAnswer": "Vizuri sana",
        "talk": {
          "who": "elder",
          "line": "Umeamkaje?",
          "reply": "Vizuri!"
        }
      },
      {
        "id": "sw-s1b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Swahili?",
        "questionFr": "Comment dit-on « Oui » en swahili ?",
        "correctAnswer": "Ndiyo",
        "options": [
          "Ndiyo",
          "Vizuri sana",
          "Habari za asubuhi",
          "Umeamkaje?"
        ],
        "explain": "\"Ndiyo\" = Yes.",
        "explainFr": "« Ndiyo » = Oui."
      },
      {
        "id": "sw-s1b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Swahili?",
        "questionFr": "Comment dit-on « Matin » en swahili ?",
        "correctAnswer": "Asubuhi",
        "options": [
          "Ndiyo",
          "Asubuhi",
          "Salama",
          "Umeamkaje?"
        ],
        "explain": "\"Asubuhi\" = Morning.",
        "explainFr": "« Asubuhi » = Matin."
      },
      {
        "id": "sw-s1b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Swahili?",
        "questionFr": "Comment dit-on « Non » en swahili ?",
        "correctAnswer": "Hapana",
        "options": [
          "Asubuhi",
          "Hapana",
          "Vizuri sana",
          "Habari za asubuhi"
        ],
        "explain": "\"Hapana\" = No.",
        "explainFr": "« Hapana » = Non."
      },
      {
        "id": "sw-s1b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Peacefully, well\" in Swahili?",
        "questionFr": "Comment dit-on « En paix, bien » en swahili ?",
        "correctAnswer": "Salama",
        "options": [
          "Asubuhi",
          "Hapana",
          "Salama",
          "Habari za asubuhi"
        ],
        "explain": "\"Salama\" = peace, safely: \"Nimeamka salama\" = I woke up well.",
        "explainFr": "« Salama » = paix : « Nimeamka salama » = je me suis bien réveillé."
      }
    ]
  },
  {
    "id": "sw-s1b-2",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Mchana: the afternoon",
    "titleFr": "Mchana : l'après-midi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1b2-q1",
        "type": "multiple-choice",
        "question": "Midday heat. Zawadi comes in from the sun. What does she say?",
        "questionFr": "La chaleur de midi. Zawadi rentre du soleil. Que dit-elle ?",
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
          "line": "Habari za mchana! Kuna joto!",
          "wave": true,
          "reply": "Nzuri!"
        }
      },
      {
        "id": "sw-s1b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Mchana\" mean?",
        "questionFr": "Que veut dire « Mchana » ?",
        "correctAnswer": "Afternoon, daytime",
        "options": [
          "Rest",
          "Heat",
          "Good afternoon",
          "Afternoon, daytime"
        ],
        "correctAnswerFr": "Après-midi, journée",
        "optionsFr": [
          "Se reposer",
          "Chaleur",
          "Bon après-midi",
          "Après-midi, journée"
        ],
        "explain": "\"Mchana\" = Afternoon, daytime.",
        "explainFr": "« Mchana » = Après-midi, journée."
      },
      {
        "id": "sw-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Habari za mchana\" mean?",
        "questionFr": "Que veut dire « Habari za mchana » ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Good afternoon",
          "Heat",
          "Bring water",
          "Afternoon, daytime"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Bon après-midi",
          "Chaleur",
          "Apporte de l'eau",
          "Après-midi, journée"
        ],
        "explain": "\"Habari za mchana?\" = news of the afternoon? From midday to about 4 pm.",
        "explainFr": "« Habari za mchana ? » = des nouvelles de l'après-midi ? De midi à 16 h environ."
      },
      {
        "id": "sw-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Jua\" mean?",
        "questionFr": "Que veut dire « Jua » ?",
        "correctAnswer": "Sun",
        "options": [
          "Heat",
          "Afternoon, daytime",
          "Sun",
          "Come here"
        ],
        "correctAnswerFr": "Soleil",
        "optionsFr": [
          "Chaleur",
          "Après-midi, journée",
          "Soleil",
          "Viens ici"
        ],
        "explain": "\"Jua\" = Sun.",
        "explainFr": "« Jua » = Soleil."
      },
      {
        "id": "sw-s1b2-q5",
        "type": "multiple-choice",
        "question": "Mzee Bakari is resting on the baraza in the heat. Juma says \"Pumzika, Mzee.\" What does it mean?",
        "questionFr": "Mzee Bakari se repose sur le baraza. Juma dit « Pumzika, Mzee. » Que veut dire ce mot ?",
        "correctAnswer": "Rest, sir",
        "options": [
          "Rest, sir",
          "Get up, sir",
          "Eat, sir",
          "Go home, sir"
        ],
        "correctAnswerFr": "Repose-toi, monsieur",
        "optionsFr": [
          "Repose-toi, monsieur",
          "Lève-toi, monsieur",
          "Mange, monsieur",
          "Rentre, monsieur"
        ],
        "explain": "\"Pumzika\" = rest; \"Mzee\" = elder, sir: the respectful word for an older man.",
        "explainFr": "« Pumzika » = repose-toi ; « Mzee » = ancien, monsieur."
      },
      {
        "id": "sw-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Joto\" mean?",
        "questionFr": "Que veut dire « Joto » ?",
        "correctAnswer": "Heat",
        "options": [
          "Heat",
          "Afternoon, daytime",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Chaleur",
        "optionsFr": [
          "Chaleur",
          "Après-midi, journée",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "\"Joto\" = Heat.",
        "explainFr": "« Joto » = Chaleur."
      },
      {
        "id": "sw-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Njoo hapa\" mean?",
        "questionFr": "Que veut dire « Njoo hapa » ?",
        "correctAnswer": "Come here",
        "options": [
          "Heat",
          "Good afternoon",
          "Bring water",
          "Come here"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Chaleur",
          "Bon après-midi",
          "Apporte de l'eau",
          "Viens ici"
        ],
        "explain": "\"Njoo\" = come, \"hapa\" = here.",
        "explainFr": "« Njoo » = viens, « hapa » = ici."
      },
      {
        "id": "sw-s1b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Lete maji\" mean?",
        "questionFr": "Que veut dire « Lete maji » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Heat",
          "Bring water",
          "Good afternoon",
          "Sun"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Chaleur",
          "Apporte de l'eau",
          "Bon après-midi",
          "Soleil"
        ],
        "explain": "\"Lete\" = bring, \"maji\" = water.",
        "explainFr": "« Lete » = apporte, « maji » = eau."
      },
      {
        "id": "sw-s1b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Pumzika\" mean?",
        "questionFr": "Que veut dire « Pumzika » ?",
        "correctAnswer": "Rest",
        "options": [
          "Rest",
          "Heat",
          "Sun",
          "Come here"
        ],
        "correctAnswerFr": "Se reposer",
        "optionsFr": [
          "Se reposer",
          "Chaleur",
          "Soleil",
          "Viens ici"
        ],
        "explain": "\"Pumzika\" = Rest.",
        "explainFr": "« Pumzika » = Se reposer."
      },
      {
        "id": "sw-s1b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Afternoon, daytime\" in Swahili?",
        "questionFr": "Comment dit-on « Après-midi, journée » en swahili ?",
        "correctAnswer": "Mchana",
        "options": [
          "Pumzika",
          "Jua",
          "Mchana",
          "Joto"
        ],
        "explain": "\"Mchana\" = Afternoon, daytime.",
        "explainFr": "« Mchana » = Après-midi, journée."
      },
      {
        "id": "sw-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Njoo hapa!\"",
        "questionFr": "Fais ce que dit Zawadi : « Njoo hapa! »",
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
        "explain": "\"Njoo hapa\" = come here: njoo = come, hapa = here.",
        "explainFr": "« Njoo hapa » = viens ici : njoo = viens, hapa = ici.",
        "act": {
          "scene": "obi",
          "line": "Njoo hapa!",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sun\" in Swahili?",
        "questionFr": "Comment dit-on « Soleil » en swahili ?",
        "correctAnswer": "Jua",
        "options": [
          "Habari za mchana",
          "Njoo hapa",
          "Mchana",
          "Jua"
        ],
        "explain": "\"Jua\" = Sun.",
        "explainFr": "« Jua » = Soleil."
      },
      {
        "id": "sw-s1b2-q13",
        "type": "type-answer",
        "question": "Type \"Afternoon, daytime\" in Swahili",
        "questionFr": "Écris « Après-midi, journée » en swahili",
        "correctAnswer": "Mchana",
        "explain": "\"Mchana\" = Afternoon, daytime.",
        "explainFr": "« Mchana » = Après-midi, journée."
      },
      {
        "id": "sw-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Tafadhali, lete maji.\"",
        "questionFr": "Fais ce que dit Zawadi : « Tafadhali, lete maji. »",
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
        "explain": "\"Lete maji\" = bring water: lete = bring, maji = water.",
        "explainFr": "« Lete maji » = apporte de l'eau : lete = apporte, maji = eau.",
        "act": {
          "scene": "obi",
          "line": "Tafadhali, lete maji.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Swahili?",
        "questionFr": "Comment dit-on « Bon après-midi » en swahili ?",
        "correctAnswer": "Habari za mchana",
        "options": [
          "Jua",
          "Pumzika",
          "Habari za mchana",
          "Njoo hapa"
        ],
        "explain": "\"Habari za mchana?\" = news of the afternoon? From midday to about 4 pm.",
        "explainFr": "« Habari za mchana ? » = des nouvelles de l'après-midi ? De midi à 16 h environ."
      },
      {
        "id": "sw-s1b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Swahili?",
        "questionFr": "Comment dit-on « Se reposer » en swahili ?",
        "correctAnswer": "Pumzika",
        "options": [
          "Habari za mchana",
          "Pumzika",
          "Njoo hapa",
          "Mchana"
        ],
        "explain": "\"Pumzika\" = Rest.",
        "explainFr": "« Pumzika » = Se reposer."
      },
      {
        "id": "sw-s1b2-q17",
        "type": "multiple-choice",
        "question": "2 pm. Which greeting fits best?",
        "questionFr": "14 h. Quelle salutation convient le mieux ?",
        "correctAnswer": "Habari za mchana",
        "options": [
          "Habari za mchana",
          "Habari za asubuhi",
          "Usiku mwema",
          "Kwa heri"
        ]
      },
      {
        "id": "sw-s1b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Swahili?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en swahili ?",
        "correctAnswer": "Lete maji",
        "options": [
          "Lete maji",
          "Pumzika",
          "Mchana",
          "Joto"
        ],
        "explain": "\"Lete\" = bring, \"maji\" = water.",
        "explainFr": "« Lete » = apporte, « maji » = eau."
      },
      {
        "id": "sw-s1b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Heat\" in Swahili?",
        "questionFr": "Comment dit-on « Chaleur » en swahili ?",
        "correctAnswer": "Joto",
        "options": [
          "Mchana",
          "Habari za mchana",
          "Pumzika",
          "Joto"
        ],
        "explain": "\"Joto\" = Heat.",
        "explainFr": "« Joto » = Chaleur."
      },
      {
        "id": "sw-s1b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Swahili?",
        "questionFr": "Comment dit-on « Viens ici » en swahili ?",
        "correctAnswer": "Njoo hapa",
        "options": [
          "Jua",
          "Habari za mchana",
          "Njoo hapa",
          "Pumzika"
        ],
        "explain": "\"Njoo\" = come, \"hapa\" = here.",
        "explainFr": "« Njoo » = viens, « hapa » = ici."
      }
    ]
  },
  {
    "id": "sw-s1b-3",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Jioni na usiku: evening and night",
    "titleFr": "Jioni na usiku : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Jioni\" mean?",
        "questionFr": "Que veut dire « Jioni » ?",
        "correctAnswer": "Evening",
        "options": [
          "Good night",
          "Sleep well",
          "Evening",
          "Good evening"
        ],
        "correctAnswerFr": "Soir",
        "optionsFr": [
          "Bonne nuit",
          "Dors bien",
          "Soir",
          "Bonsoir"
        ],
        "explain": "\"Jioni\" = Evening.",
        "explainFr": "« Jioni » = Soir."
      },
      {
        "id": "sw-s1b3-q2",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Kuna giza\" = it is dark. Washa taa = switch on the lamp.",
        "explainFr": "« Kuna giza » = il fait sombre. Washa taa = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Kuna giza. Washa taa."
        }
      },
      {
        "id": "sw-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Habari za jioni\" mean?",
        "questionFr": "Que veut dire « Habari za jioni » ?",
        "correctAnswer": "Good evening",
        "options": [
          "Darkness",
          "Sleep well",
          "Good night",
          "Good evening"
        ],
        "correctAnswerFr": "Bonsoir",
        "optionsFr": [
          "Obscurité",
          "Dors bien",
          "Bonne nuit",
          "Bonsoir"
        ],
        "explain": "\"Habari za jioni\" = Good evening.",
        "explainFr": "« Habari za jioni » = Bonsoir."
      },
      {
        "id": "sw-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Usiku\" mean?",
        "questionFr": "Que veut dire « Usiku » ?",
        "correctAnswer": "Night",
        "options": [
          "Darkness",
          "Good evening",
          "Night",
          "Evening"
        ],
        "correctAnswerFr": "Nuit",
        "optionsFr": [
          "Obscurité",
          "Bonsoir",
          "Nuit",
          "Soir"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = Nuit."
      },
      {
        "id": "sw-s1b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Usiku mwema\" mean?",
        "questionFr": "Que veut dire « Usiku mwema » ?",
        "correctAnswer": "Good night",
        "options": [
          "Sleep well",
          "Good night",
          "Night",
          "Darkness"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Dors bien",
          "Bonne nuit",
          "Nuit",
          "Obscurité"
        ],
        "explain": "\"Usiku mwema\" = a good night.",
        "explainFr": "« Usiku mwema » = une bonne nuit."
      },
      {
        "id": "sw-s1b3-q6",
        "type": "multiple-choice",
        "question": "Juma yawns: \"Nimechoka.\" How is he?",
        "questionFr": "Juma bâille : « Nimechoka. » Comment va-t-il ?",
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
          "line": "Nimechoka."
        }
      },
      {
        "id": "sw-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Lala salama\" mean?",
        "questionFr": "Que veut dire « Lala salama » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Good evening",
          "Sleep well",
          "Good night",
          "Get tired"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Bonsoir",
          "Dors bien",
          "Bonne nuit",
          "Se fatiguer"
        ],
        "explain": "\"Lala\" = sleep, \"salama\" = in peace.",
        "explainFr": "« Lala » = dors, « salama » = en paix."
      },
      {
        "id": "sw-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Giza\" mean?",
        "questionFr": "Que veut dire « Giza » ?",
        "correctAnswer": "Darkness",
        "options": [
          "Darkness",
          "Good evening",
          "Night",
          "Sleep well"
        ],
        "correctAnswerFr": "Obscurité",
        "optionsFr": [
          "Obscurité",
          "Bonsoir",
          "Nuit",
          "Dors bien"
        ],
        "explain": "\"Giza\" = Darkness.",
        "explainFr": "« Giza » = Obscurité."
      },
      {
        "id": "sw-s1b3-q9",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Usiku mwema\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Usiku mwema » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Funga mlango. Usiku mwema!"
        }
      },
      {
        "id": "sw-s1b3-q10",
        "type": "multiple-choice",
        "question": "What does \"Choka\" mean?",
        "questionFr": "Que veut dire « Choka » ?",
        "correctAnswer": "Get tired",
        "options": [
          "Darkness",
          "Night",
          "Sleep well",
          "Get tired"
        ],
        "correctAnswerFr": "Se fatiguer",
        "optionsFr": [
          "Obscurité",
          "Nuit",
          "Dors bien",
          "Se fatiguer"
        ],
        "explain": "\"Nimechoka\" = I am tired.",
        "explainFr": "« Nimechoka » = je suis fatigué."
      },
      {
        "id": "sw-s1b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Swahili?",
        "questionFr": "Comment dit-on « Nuit » en swahili ?",
        "correctAnswer": "Usiku",
        "options": [
          "Habari za jioni",
          "Jioni",
          "Usiku",
          "Giza"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = Nuit."
      },
      {
        "id": "sw-s1b3-q12",
        "type": "multiple-choice",
        "question": "Zawadi says \"Lala salama!\" when?",
        "questionFr": "Zawadi dit « Lala salama ! » quand ?",
        "correctAnswer": "When someone goes to bed",
        "options": [
          "When someone goes to bed",
          "In the morning",
          "At lunch",
          "When she arrives"
        ],
        "correctAnswerFr": "Quand quelqu'un va se coucher",
        "optionsFr": [
          "Quand quelqu'un va se coucher",
          "Le matin",
          "Au déjeuner",
          "Quand elle arrive"
        ],
        "talk": {
          "who": "ada",
          "line": "Lala salama!",
          "wave": true,
          "reply": "Nawe pia!"
        }
      },
      {
        "id": "sw-s1b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Sleep well\" in Swahili?",
        "questionFr": "Comment dit-on « Dors bien » en swahili ?",
        "correctAnswer": "Lala salama",
        "options": [
          "Usiku mwema",
          "Giza",
          "Lala salama",
          "Choka"
        ],
        "explain": "\"Lala\" = sleep, \"salama\" = in peace.",
        "explainFr": "« Lala » = dors, « salama » = en paix."
      },
      {
        "id": "sw-s1b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Get tired\" in Swahili?",
        "questionFr": "Comment dit-on « Se fatiguer » en swahili ?",
        "correctAnswer": "Choka",
        "options": [
          "Usiku",
          "Usiku mwema",
          "Jioni",
          "Choka"
        ],
        "explain": "\"Nimechoka\" = I am tired.",
        "explainFr": "« Nimechoka » = je suis fatigué."
      },
      {
        "id": "sw-s1b3-q15",
        "type": "type-answer",
        "question": "Type \"Evening\" in Swahili",
        "questionFr": "Écris « Soir » en swahili",
        "correctAnswer": "Jioni",
        "explain": "\"Jioni\" = Evening.",
        "explainFr": "« Jioni » = Soir."
      },
      {
        "id": "sw-s1b3-q16",
        "type": "multiple-choice",
        "question": "9 pm. Which greeting is the best fit now?",
        "questionFr": "21 h. Quelle salutation convient le mieux ?",
        "correctAnswer": "Usiku mwema",
        "options": [
          "Habari za asubuhi",
          "Habari za mchana",
          "Habari za jioni",
          "Usiku mwema"
        ],
        "explain": "At night: Usiku mwema (good night) or Lala salama (sleep well).",
        "explainFr": "La nuit : Usiku mwema (bonne nuit) ou Lala salama (dors bien)."
      },
      {
        "id": "sw-s1b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Swahili?",
        "questionFr": "Comment dit-on « Bonne nuit » en swahili ?",
        "correctAnswer": "Usiku mwema",
        "options": [
          "Lala salama",
          "Usiku mwema",
          "Giza",
          "Jioni"
        ],
        "explain": "\"Usiku mwema\" = a good night.",
        "explainFr": "« Usiku mwema » = une bonne nuit."
      },
      {
        "id": "sw-s1b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Swahili?",
        "questionFr": "Comment dit-on « Soir » en swahili ?",
        "correctAnswer": "Jioni",
        "options": [
          "Usiku",
          "Lala salama",
          "Jioni",
          "Giza"
        ],
        "explain": "\"Jioni\" = Evening.",
        "explainFr": "« Jioni » = Soir."
      },
      {
        "id": "sw-s1b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Good evening\" in Swahili?",
        "questionFr": "Comment dit-on « Bonsoir » en swahili ?",
        "correctAnswer": "Habari za jioni",
        "options": [
          "Usiku",
          "Lala salama",
          "Giza",
          "Habari za jioni"
        ],
        "explain": "\"Habari za jioni\" = Good evening.",
        "explainFr": "« Habari za jioni » = Bonsoir."
      },
      {
        "id": "sw-s1b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Darkness\" in Swahili?",
        "questionFr": "Comment dit-on « Obscurité » en swahili ?",
        "correctAnswer": "Giza",
        "options": [
          "Lala salama",
          "Choka",
          "Giza",
          "Habari za jioni"
        ],
        "explain": "\"Giza\" = Darkness.",
        "explainFr": "« Giza » = Obscurité."
      }
    ]
  },
  {
    "id": "sw-s1b-4",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Leo, kesho, jana: today, tomorrow, yesterday",
    "titleFr": "Leo, kesho, jana : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1b4-q1",
        "type": "multiple-choice",
        "question": "Juma says \"Tutaonana kesho!\" When will you meet?",
        "questionFr": "Juma dit « Tutaonana kesho ! » Quand vous verrez-vous ?",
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
          "line": "Tutaonana kesho!",
          "wave": true,
          "reply": "Haya, tutaonana!"
        }
      },
      {
        "id": "sw-s1b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Leo\" mean?",
        "questionFr": "Que veut dire « Leo » ?",
        "correctAnswer": "Today",
        "options": [
          "Stand up",
          "Day",
          "Today",
          "Yesterday"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Lève-toi",
          "Jour",
          "Aujourd'hui",
          "Hier"
        ],
        "explain": "\"Leo\" = Today.",
        "explainFr": "« Leo » = Aujourd'hui."
      },
      {
        "id": "sw-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Kesho\" mean?",
        "questionFr": "Que veut dire « Kesho » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Stand up",
          "Let's go",
          "Yesterday",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Lève-toi",
          "Allons-y",
          "Hier",
          "Demain"
        ],
        "explain": "\"Kesho\" = Tomorrow.",
        "explainFr": "« Kesho » = Demain."
      },
      {
        "id": "sw-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Jana\" mean?",
        "questionFr": "Que veut dire « Jana » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Tomorrow",
          "See you",
          "Yesterday",
          "Today"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Demain",
          "À bientôt",
          "Hier",
          "Aujourd'hui"
        ],
        "explain": "\"Jana\" = Yesterday.",
        "explainFr": "« Jana » = Hier."
      },
      {
        "id": "sw-s1b4-q5",
        "type": "multiple-choice",
        "question": "\"Jana nilikwenda sokoni.\" When did it happen?",
        "questionFr": "« Jana nilikwenda sokoni. » Quand est-ce arrivé ?",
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
        "explain": "\"Jana\" = yesterday, \"nilikwenda\" = I went, \"sokoni\" = to the market.",
        "explainFr": "« Jana » = hier, « nilikwenda » = je suis allé, « sokoni » = au marché."
      },
      {
        "id": "sw-s1b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Siku\" mean?",
        "questionFr": "Que veut dire « Siku » ?",
        "correctAnswer": "Day",
        "options": [
          "Let's go",
          "Day",
          "Stand up",
          "Today"
        ],
        "correctAnswerFr": "Jour",
        "optionsFr": [
          "Allons-y",
          "Jour",
          "Lève-toi",
          "Aujourd'hui"
        ],
        "explain": "\"Siku\" = Day.",
        "explainFr": "« Siku » = Jour."
      },
      {
        "id": "sw-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Tutaonana\" mean?",
        "questionFr": "Que veut dire « Tutaonana » ?",
        "correctAnswer": "See you",
        "options": [
          "See you",
          "Let's go",
          "Today",
          "Yesterday"
        ],
        "correctAnswerFr": "À bientôt",
        "optionsFr": [
          "À bientôt",
          "Allons-y",
          "Aujourd'hui",
          "Hier"
        ],
        "explain": "\"Tutaonana\" = we will see each other.",
        "explainFr": "« Tutaonana » = nous nous reverrons."
      },
      {
        "id": "sw-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Twende\" mean?",
        "questionFr": "Que veut dire « Twende » ?",
        "correctAnswer": "Let's go",
        "options": [
          "See you",
          "Let's go",
          "Tomorrow",
          "Today"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "À bientôt",
          "Allons-y",
          "Demain",
          "Aujourd'hui"
        ],
        "explain": "\"Twende\" = Let's go.",
        "explainFr": "« Twende » = Allons-y."
      },
      {
        "id": "sw-s1b4-q9",
        "type": "multiple-choice",
        "question": "What does \"Simama\" mean?",
        "questionFr": "Que veut dire « Simama » ?",
        "correctAnswer": "Stand up",
        "options": [
          "See you",
          "Yesterday",
          "Stand up",
          "Tomorrow"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "À bientôt",
          "Hier",
          "Lève-toi",
          "Demain"
        ],
        "explain": "\"Simama\" = Stand up.",
        "explainFr": "« Simama » = Lève-toi."
      },
      {
        "id": "sw-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Tafadhali, beba kikapu changu.\"",
        "questionFr": "Fais ce que dit Zawadi : « Tafadhali, beba kikapu changu. »",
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
        "explain": "\"Beba\" = carry, \"kikapu changu\" = my basket.",
        "explainFr": "« Beba » = porte, « kikapu changu » = mon panier.",
        "act": {
          "scene": "obi",
          "line": "Tafadhali, beba kikapu changu.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Swahili?",
        "questionFr": "Comment dit-on « Allons-y » en swahili ?",
        "correctAnswer": "Twende",
        "options": [
          "Kesho",
          "Twende",
          "Siku",
          "Jana"
        ],
        "explain": "\"Twende\" = Let's go.",
        "explainFr": "« Twende » = Allons-y."
      },
      {
        "id": "sw-s1b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Day\" in Swahili?",
        "questionFr": "Comment dit-on « Jour » en swahili ?",
        "correctAnswer": "Siku",
        "options": [
          "Kesho",
          "Jana",
          "Siku",
          "Leo"
        ],
        "explain": "\"Siku\" = Day.",
        "explainFr": "« Siku » = Jour."
      },
      {
        "id": "sw-s1b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Swahili?",
        "questionFr": "Comment dit-on « Demain » en swahili ?",
        "correctAnswer": "Kesho",
        "options": [
          "Siku",
          "Simama",
          "Kesho",
          "Twende"
        ],
        "explain": "\"Kesho\" = Tomorrow.",
        "explainFr": "« Kesho » = Demain."
      },
      {
        "id": "sw-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Leo",
        "options": [
          "Leo",
          "Kesho",
          "Jana",
          "Siku"
        ]
      },
      {
        "id": "sw-s1b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Swahili?",
        "questionFr": "Comment dit-on « Aujourd'hui » en swahili ?",
        "correctAnswer": "Leo",
        "options": [
          "Simama",
          "Jana",
          "Leo",
          "Twende"
        ],
        "explain": "\"Leo\" = Today.",
        "explainFr": "« Leo » = Aujourd'hui."
      },
      {
        "id": "sw-s1b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Swahili?",
        "questionFr": "Comment dit-on « Hier » en swahili ?",
        "correctAnswer": "Jana",
        "options": [
          "Kesho",
          "Jana",
          "Siku",
          "Leo"
        ],
        "explain": "\"Jana\" = Yesterday.",
        "explainFr": "« Jana » = Hier."
      },
      {
        "id": "sw-s1b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Swahili?",
        "questionFr": "Comment dit-on « Lève-toi » en swahili ?",
        "correctAnswer": "Simama",
        "options": [
          "Siku",
          "Simama",
          "Jana",
          "Twende"
        ],
        "explain": "\"Simama\" = Stand up.",
        "explainFr": "« Simama » = Lève-toi."
      },
      {
        "id": "sw-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Juma says: \"Simama! Twende.\"",
        "questionFr": "Fais ce que dit Juma : « Simama! Twende. »",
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
        "explain": "\"Simama\" = stand up, \"twende\" = let us go.",
        "explainFr": "« Simama » = lève-toi, « twende » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Simama! Twende.",
          "npc": "ugo"
        }
      },
      {
        "id": "sw-s1b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"See you\" in Swahili?",
        "questionFr": "Comment dit-on « À bientôt » en swahili ?",
        "correctAnswer": "Tutaonana",
        "options": [
          "Twende",
          "Kesho",
          "Tutaonana",
          "Jana"
        ],
        "explain": "\"Tutaonana\" = we will see each other.",
        "explainFr": "« Tutaonana » = nous nous reverrons."
      },
      {
        "id": "sw-s1b4-q20",
        "type": "type-answer",
        "question": "Type \"Today\" in Swahili",
        "questionFr": "Écris « Aujourd'hui » en swahili",
        "correctAnswer": "Leo",
        "explain": "\"Leo\" = Today.",
        "explainFr": "« Leo » = Aujourd'hui."
      }
    ]
  },
  {
    "id": "sw-s1b-5",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the day chest",
    "titleFr": "Révision : le coffre de la journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Jioni\" mean?",
        "questionFr": "Que veut dire « Jioni » ?",
        "correctAnswer": "Evening",
        "options": [
          "Good night",
          "Sleep well",
          "Evening",
          "Good evening"
        ],
        "correctAnswerFr": "Soir",
        "optionsFr": [
          "Bonne nuit",
          "Dors bien",
          "Soir",
          "Bonsoir"
        ],
        "explain": "\"Jioni\" = Evening.",
        "explainFr": "« Jioni » = Soir."
      },
      {
        "id": "sw-s1b5-q2",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Habari za asubuhi, mwanangu. Kaa.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Habari za asubuhi, mwanangu. Kaa. »",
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
        "explain": "The elder greets you and says \"Kaa\" = sit down.",
        "explainFr": "L'ancien te salue et dit « Kaa » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Habari za asubuhi, mwanangu. Kaa.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-s1b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning\" in Swahili?",
        "questionFr": "Comment dit-on « Bonjour (matin) » en swahili ?",
        "correctAnswer": "Habari za asubuhi",
        "options": [
          "Asubuhi",
          "Hapana",
          "Vizuri sana",
          "Habari za asubuhi"
        ],
        "explain": "\"Habari za asubuhi?\" = news of the morning? Said until about noon.",
        "explainFr": "« Habari za asubuhi ? » = des nouvelles du matin ? Jusqu'à midi environ."
      },
      {
        "id": "sw-s1b5-q4",
        "type": "multiple-choice",
        "question": "Do what Juma says: \"Simama! Twende.\"",
        "questionFr": "Fais ce que dit Juma : « Simama! Twende. »",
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
        "explain": "\"Simama\" = stand up, \"twende\" = let us go.",
        "explainFr": "« Simama » = lève-toi, « twende » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Simama! Twende.",
          "npc": "ugo"
        }
      },
      {
        "id": "sw-s1b5-q5",
        "type": "multiple-choice",
        "question": "What does \"Habari za mchana\" mean?",
        "questionFr": "Que veut dire « Habari za mchana » ?",
        "correctAnswer": "Good afternoon",
        "options": [
          "Good afternoon",
          "Heat",
          "Bring water",
          "Afternoon, daytime"
        ],
        "correctAnswerFr": "Bon après-midi",
        "optionsFr": [
          "Bon après-midi",
          "Chaleur",
          "Apporte de l'eau",
          "Après-midi, journée"
        ],
        "explain": "\"Habari za mchana?\" = news of the afternoon? From midday to about 4 pm.",
        "explainFr": "« Habari za mchana ? » = des nouvelles de l'après-midi ? De midi à 16 h environ."
      },
      {
        "id": "sw-s1b5-q6",
        "type": "multiple-choice",
        "question": "What does \"Hapana\" mean?",
        "questionFr": "Que veut dire « Hapana » ?",
        "correctAnswer": "No",
        "options": [
          "Peacefully, well",
          "How did you wake up?",
          "Good morning",
          "No"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "En paix, bien",
          "Comment t'es-tu réveillé ?",
          "Bonjour (matin)",
          "Non"
        ],
        "explain": "\"Hapana\" = No.",
        "explainFr": "« Hapana » = Non."
      },
      {
        "id": "sw-s1b5-q7",
        "type": "multiple-choice",
        "question": "What does \"Choka\" mean?",
        "questionFr": "Que veut dire « Choka » ?",
        "correctAnswer": "Get tired",
        "options": [
          "Darkness",
          "Night",
          "Sleep well",
          "Get tired"
        ],
        "correctAnswerFr": "Se fatiguer",
        "optionsFr": [
          "Obscurité",
          "Nuit",
          "Dors bien",
          "Se fatiguer"
        ],
        "explain": "\"Nimechoka\" = I am tired.",
        "explainFr": "« Nimechoka » = je suis fatigué."
      },
      {
        "id": "sw-s1b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Tutaonana\" mean?",
        "questionFr": "Que veut dire « Tutaonana » ?",
        "correctAnswer": "See you",
        "options": [
          "See you",
          "Let's go",
          "Today",
          "Yesterday"
        ],
        "correctAnswerFr": "À bientôt",
        "optionsFr": [
          "À bientôt",
          "Allons-y",
          "Aujourd'hui",
          "Hier"
        ],
        "explain": "\"Tutaonana\" = we will see each other.",
        "explainFr": "« Tutaonana » = nous nous reverrons."
      },
      {
        "id": "sw-s1b5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Swahili?",
        "questionFr": "Comment dit-on « Non » en swahili ?",
        "correctAnswer": "Hapana",
        "options": [
          "Asubuhi",
          "Hapana",
          "Vizuri sana",
          "Habari za asubuhi"
        ],
        "explain": "\"Hapana\" = No.",
        "explainFr": "« Hapana » = Non."
      },
      {
        "id": "sw-s1b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Afternoon, daytime\" in Swahili?",
        "questionFr": "Comment dit-on « Après-midi, journée » en swahili ?",
        "correctAnswer": "Mchana",
        "options": [
          "Pumzika",
          "Jua",
          "Mchana",
          "Joto"
        ],
        "explain": "\"Mchana\" = Afternoon, daytime.",
        "explainFr": "« Mchana » = Après-midi, journée."
      },
      {
        "id": "sw-s1b5-q11",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Usiku mwema\" = good night.",
        "explainFr": "La nuit : ferme la porte, puis « Usiku mwema » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Funga mlango. Usiku mwema!"
        }
      },
      {
        "id": "sw-s1b5-q12",
        "type": "multiple-choice",
        "question": "What does \"Leo\" mean?",
        "questionFr": "Que veut dire « Leo » ?",
        "correctAnswer": "Today",
        "options": [
          "Stand up",
          "Day",
          "Today",
          "Yesterday"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Lève-toi",
          "Jour",
          "Aujourd'hui",
          "Hier"
        ],
        "explain": "\"Leo\" = Today.",
        "explainFr": "« Leo » = Aujourd'hui."
      },
      {
        "id": "sw-s1b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Swahili?",
        "questionFr": "Comment dit-on « Lève-toi » en swahili ?",
        "correctAnswer": "Simama",
        "options": [
          "Siku",
          "Simama",
          "Jana",
          "Twende"
        ],
        "explain": "\"Simama\" = Stand up.",
        "explainFr": "« Simama » = Lève-toi."
      },
      {
        "id": "sw-s1b5-q14",
        "type": "type-answer",
        "question": "Type \"Today\" in Swahili",
        "questionFr": "Écris « Aujourd'hui » en swahili",
        "correctAnswer": "Leo",
        "explain": "\"Leo\" = Today.",
        "explainFr": "« Leo » = Aujourd'hui."
      },
      {
        "id": "sw-s1b5-q15",
        "type": "multiple-choice",
        "question": "What does \"Usiku mwema\" mean?",
        "questionFr": "Que veut dire « Usiku mwema » ?",
        "correctAnswer": "Good night",
        "options": [
          "Sleep well",
          "Good night",
          "Night",
          "Darkness"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Dors bien",
          "Bonne nuit",
          "Nuit",
          "Obscurité"
        ],
        "explain": "\"Usiku mwema\" = a good night.",
        "explainFr": "« Usiku mwema » = une bonne nuit."
      },
      {
        "id": "sw-s1b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Swahili?",
        "questionFr": "Comment dit-on « Matin » en swahili ?",
        "correctAnswer": "Asubuhi",
        "options": [
          "Ndiyo",
          "Asubuhi",
          "Salama",
          "Umeamkaje?"
        ],
        "explain": "\"Asubuhi\" = Morning.",
        "explainFr": "« Asubuhi » = Matin."
      },
      {
        "id": "sw-s1b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Swahili?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en swahili ?",
        "correctAnswer": "Lete maji",
        "options": [
          "Lete maji",
          "Pumzika",
          "Mchana",
          "Joto"
        ],
        "explain": "\"Lete\" = bring, \"maji\" = water.",
        "explainFr": "« Lete » = apporte, « maji » = eau."
      },
      {
        "id": "sw-s1b5-q18",
        "type": "multiple-choice",
        "question": "What does \"Giza\" mean?",
        "questionFr": "Que veut dire « Giza » ?",
        "correctAnswer": "Darkness",
        "options": [
          "Darkness",
          "Good evening",
          "Night",
          "Sleep well"
        ],
        "correctAnswerFr": "Obscurité",
        "optionsFr": [
          "Obscurité",
          "Bonsoir",
          "Nuit",
          "Dors bien"
        ],
        "explain": "\"Giza\" = Darkness.",
        "explainFr": "« Giza » = Obscurité."
      },
      {
        "id": "sw-s1b5-q19",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Njoo hapa!\"",
        "questionFr": "Fais ce que dit Zawadi : « Njoo hapa! »",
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
        "explain": "\"Njoo hapa\" = come here: njoo = come, hapa = here.",
        "explainFr": "« Njoo hapa » = viens ici : njoo = viens, hapa = ici.",
        "act": {
          "scene": "obi",
          "line": "Njoo hapa!",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1b5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Swahili?",
        "questionFr": "Comment dit-on « Bon après-midi » en swahili ?",
        "correctAnswer": "Habari za mchana",
        "options": [
          "Jua",
          "Pumzika",
          "Habari za mchana",
          "Njoo hapa"
        ],
        "explain": "\"Habari za mchana?\" = news of the afternoon? From midday to about 4 pm.",
        "explainFr": "« Habari za mchana ? » = des nouvelles de l'après-midi ? De midi à 16 h environ."
      }
    ]
  },
  {
    "id": "sw-s1b-6",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Siku nzima: a day of greetings",
    "titleFr": "Siku nzima : une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning on the baraza. Juma greets you. What do you answer?",
        "questionFr": "Le matin sur le baraza. Juma te salue. Que réponds-tu ?",
        "correctAnswer": "Nzuri",
        "options": [
          "Nzuri",
          "Usiku mwema",
          "Kwa heri",
          "Samahani"
        ],
        "talk": {
          "who": "ugo",
          "line": "Habari za asubuhi!",
          "wave": true,
          "reply": "Nzuri!"
        }
      },
      {
        "id": "sw-s1b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Pumzika\" mean?",
        "questionFr": "Que veut dire « Pumzika » ?",
        "correctAnswer": "Rest",
        "options": [
          "Rest",
          "Heat",
          "Sun",
          "Come here"
        ],
        "correctAnswerFr": "Se reposer",
        "optionsFr": [
          "Se reposer",
          "Chaleur",
          "Soleil",
          "Viens ici"
        ],
        "explain": "\"Pumzika\" = Rest.",
        "explainFr": "« Pumzika » = Se reposer."
      },
      {
        "id": "sw-s1b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Jua\" mean?",
        "questionFr": "Que veut dire « Jua » ?",
        "correctAnswer": "Sun",
        "options": [
          "Heat",
          "Afternoon, daytime",
          "Sun",
          "Come here"
        ],
        "correctAnswerFr": "Soleil",
        "optionsFr": [
          "Chaleur",
          "Après-midi, journée",
          "Soleil",
          "Viens ici"
        ],
        "explain": "\"Jua\" = Sun.",
        "explainFr": "« Jua » = Soleil."
      },
      {
        "id": "sw-s1b6-q4",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It has dawned: put out the lamp.",
        "explainFr": "Le jour s'est levé : éteins la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Kumekucha. Zima taa."
        }
      },
      {
        "id": "sw-s1b6-q5",
        "type": "multiple-choice",
        "question": "What does \"Tutaonana\" mean?",
        "questionFr": "Que veut dire « Tutaonana » ?",
        "correctAnswer": "See you",
        "options": [
          "See you",
          "Let's go",
          "Today",
          "Yesterday"
        ],
        "correctAnswerFr": "À bientôt",
        "optionsFr": [
          "À bientôt",
          "Allons-y",
          "Aujourd'hui",
          "Hier"
        ],
        "explain": "\"Tutaonana\" = we will see each other.",
        "explainFr": "« Tutaonana » = nous nous reverrons."
      },
      {
        "id": "sw-s1b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Sun\" in Swahili?",
        "questionFr": "Comment dit-on « Soleil » en swahili ?",
        "correctAnswer": "Jua",
        "options": [
          "Habari za mchana",
          "Njoo hapa",
          "Mchana",
          "Jua"
        ],
        "explain": "\"Jua\" = Sun.",
        "explainFr": "« Jua » = Soleil."
      },
      {
        "id": "sw-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Mwanangu, lete maji, tafadhali.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Mwanangu, lete maji, tafadhali. »",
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
          "line": "Mwanangu, lete maji, tafadhali.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-s1b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Lala salama\" mean?",
        "questionFr": "Que veut dire « Lala salama » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Good evening",
          "Sleep well",
          "Good night",
          "Get tired"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Bonsoir",
          "Dors bien",
          "Bonne nuit",
          "Se fatiguer"
        ],
        "explain": "\"Lala\" = sleep, \"salama\" = in peace.",
        "explainFr": "« Lala » = dors, « salama » = en paix."
      },
      {
        "id": "sw-s1b6-q9",
        "type": "multiple-choice",
        "question": "What does \"Kesho\" mean?",
        "questionFr": "Que veut dire « Kesho » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Stand up",
          "Let's go",
          "Yesterday",
          "Tomorrow"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Lève-toi",
          "Allons-y",
          "Hier",
          "Demain"
        ],
        "explain": "\"Kesho\" = Tomorrow.",
        "explainFr": "« Kesho » = Demain."
      },
      {
        "id": "sw-s1b6-q10",
        "type": "multiple-choice",
        "question": "1 pm: Zawadi comes by.",
        "questionFr": "13 h : Zawadi passe.",
        "correctAnswer": "Habari za mchana",
        "options": [
          "Habari za asubuhi",
          "Habari za mchana",
          "Habari za jioni",
          "Usiku mwema"
        ],
        "talk": {
          "who": "ada",
          "line": "Habari!",
          "wave": true
        }
      },
      {
        "id": "sw-s1b6-q11",
        "type": "multiple-choice",
        "question": "2 pm. Which greeting fits best?",
        "questionFr": "14 h. Quelle salutation convient le mieux ?",
        "correctAnswer": "Habari za mchana",
        "options": [
          "Habari za mchana",
          "Habari za asubuhi",
          "Usiku mwema",
          "Kwa heri"
        ]
      },
      {
        "id": "sw-s1b6-q12",
        "type": "multiple-choice",
        "question": "What does \"Njoo hapa\" mean?",
        "questionFr": "Que veut dire « Njoo hapa » ?",
        "correctAnswer": "Come here",
        "options": [
          "Heat",
          "Good afternoon",
          "Bring water",
          "Come here"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Chaleur",
          "Bon après-midi",
          "Apporte de l'eau",
          "Viens ici"
        ],
        "explain": "\"Njoo\" = come, \"hapa\" = here.",
        "explainFr": "« Njoo » = viens, « hapa » = ici."
      },
      {
        "id": "sw-s1b6-q13",
        "type": "multiple-choice",
        "question": "6 pm: the elder walks by.",
        "questionFr": "18 h : l'ancien passe.",
        "correctAnswer": "Habari za jioni",
        "options": [
          "Habari za asubuhi",
          "Habari za mchana",
          "Habari za jioni",
          "Usiku mwema"
        ],
        "talk": {
          "who": "elder",
          "line": "Mwanangu!",
          "wave": true
        }
      },
      {
        "id": "sw-s1b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Swahili?",
        "questionFr": "Comment dit-on « Aujourd'hui » en swahili ?",
        "correctAnswer": "Leo",
        "options": [
          "Simama",
          "Jana",
          "Leo",
          "Twende"
        ],
        "explain": "\"Leo\" = Today.",
        "explainFr": "« Leo » = Aujourd'hui."
      },
      {
        "id": "sw-s1b6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Swahili?",
        "questionFr": "Comment dit-on « Oui » en swahili ?",
        "correctAnswer": "Ndiyo",
        "options": [
          "Ndiyo",
          "Vizuri sana",
          "Habari za asubuhi",
          "Umeamkaje?"
        ],
        "explain": "\"Ndiyo\" = Yes.",
        "explainFr": "« Ndiyo » = Oui."
      },
      {
        "id": "sw-s1b6-q16",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is dark: switch on the lamp.",
        "explainFr": "Il fait sombre : allume la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Kuna giza. Washa taa."
        }
      },
      {
        "id": "sw-s1b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Ndiyo\" mean?",
        "questionFr": "Que veut dire « Ndiyo » ?",
        "correctAnswer": "Yes",
        "options": [
          "Peacefully, well",
          "Yes",
          "Very well",
          "Morning"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "En paix, bien",
          "Oui",
          "Très bien",
          "Matin"
        ],
        "explain": "\"Ndiyo\" = Yes.",
        "explainFr": "« Ndiyo » = Oui."
      },
      {
        "id": "sw-s1b6-q18",
        "type": "type-answer",
        "question": "Type \"Evening\" in Swahili",
        "questionFr": "Écris « Soir » en swahili",
        "correctAnswer": "Jioni",
        "explain": "\"Jioni\" = Evening.",
        "explainFr": "« Jioni » = Soir."
      },
      {
        "id": "sw-s1b6-q19",
        "type": "multiple-choice",
        "question": "Night. Zawadi says \"Lala salama!\" What do you answer?",
        "questionFr": "La nuit. Zawadi dit « Lala salama ! » Que réponds-tu ?",
        "correctAnswer": "Usiku mwema",
        "options": [
          "Usiku mwema",
          "Habari za asubuhi",
          "Karibu",
          "Samahani"
        ],
        "talk": {
          "who": "ada",
          "line": "Lala salama!",
          "wave": true
        }
      },
      {
        "id": "sw-s1b6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Get tired\" in Swahili?",
        "questionFr": "Comment dit-on « Se fatiguer » en swahili ?",
        "correctAnswer": "Choka",
        "options": [
          "Usiku",
          "Usiku mwema",
          "Jioni",
          "Choka"
        ],
        "explain": "\"Nimechoka\" = I am tired.",
        "explainFr": "« Nimechoka » = je suis fatigué."
      }
    ]
  },
  {
    "id": "sw-s1b-7",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Mtihani wa salamu: the greetings test",
    "titleFr": "Mtihani wa salamu : l'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1b7-q1",
        "type": "multiple-choice",
        "question": "The greetings test. Mzee Bakari: \"Habari za asubuhi?\" What is the best answer?",
        "questionFr": "L'épreuve des salutations. Mzee Bakari : « Habari za asubuhi ? » Quelle est la meilleure réponse ?",
        "correctAnswer": "Nzuri, Mzee",
        "options": [
          "Nzuri, Mzee",
          "Usiku mwema",
          "Kwa heri, Mzee",
          "Hapana"
        ],
        "talk": {
          "who": "elder",
          "line": "Habari za asubuhi?",
          "wave": true,
          "reply": "Vizuri!"
        }
      },
      {
        "id": "sw-s1b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Giza\" mean?",
        "questionFr": "Que veut dire « Giza » ?",
        "correctAnswer": "Darkness",
        "options": [
          "Darkness",
          "Good evening",
          "Night",
          "Sleep well"
        ],
        "correctAnswerFr": "Obscurité",
        "optionsFr": [
          "Obscurité",
          "Bonsoir",
          "Nuit",
          "Dors bien"
        ],
        "explain": "\"Giza\" = Darkness.",
        "explainFr": "« Giza » = Obscurité."
      },
      {
        "id": "sw-s1b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Swahili?",
        "questionFr": "Comment dit-on « Lève-toi » en swahili ?",
        "correctAnswer": "Simama",
        "options": [
          "Siku",
          "Simama",
          "Jana",
          "Twende"
        ],
        "explain": "\"Simama\" = Stand up.",
        "explainFr": "« Simama » = Lève-toi."
      },
      {
        "id": "sw-s1b7-m3",
        "type": "type-answer",
        "question": "Type \"Today\" in Swahili",
        "questionFr": "Écris « Aujourd'hui » en swahili",
        "correctAnswer": "Leo",
        "explain": "\"Leo\" = Today.",
        "explainFr": "« Leo » = Aujourd'hui."
      },
      {
        "id": "sw-s1b7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon\" in Swahili?",
        "questionFr": "Comment dit-on « Bon après-midi » en swahili ?",
        "correctAnswer": "Habari za mchana",
        "options": [
          "Jua",
          "Pumzika",
          "Habari za mchana",
          "Njoo hapa"
        ],
        "explain": "\"Habari za mchana?\" = news of the afternoon? From midday to about 4 pm.",
        "explainFr": "« Habari za mchana ? » = des nouvelles de l'après-midi ? De midi à 16 h environ."
      },
      {
        "id": "sw-s1b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Swahili?",
        "questionFr": "Comment dit-on « Demain » en swahili ?",
        "correctAnswer": "Kesho",
        "options": [
          "Siku",
          "Simama",
          "Kesho",
          "Twende"
        ],
        "explain": "\"Kesho\" = Tomorrow.",
        "explainFr": "« Kesho » = Demain."
      },
      {
        "id": "sw-s1b7-m6",
        "type": "multiple-choice",
        "question": "Mzee Bakari is resting on the baraza in the heat. Juma says \"Pumzika, Mzee.\" What does it mean?",
        "questionFr": "Mzee Bakari se repose sur le baraza. Juma dit « Pumzika, Mzee. » Que veut dire ce mot ?",
        "correctAnswer": "Rest, sir",
        "options": [
          "Rest, sir",
          "Get up, sir",
          "Eat, sir",
          "Go home, sir"
        ],
        "correctAnswerFr": "Repose-toi, monsieur",
        "optionsFr": [
          "Repose-toi, monsieur",
          "Lève-toi, monsieur",
          "Mange, monsieur",
          "Rentre, monsieur"
        ],
        "explain": "\"Pumzika\" = rest; \"Mzee\" = elder, sir: the respectful word for an older man.",
        "explainFr": "« Pumzika » = repose-toi ; « Mzee » = ancien, monsieur."
      },
      {
        "id": "sw-s1b7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Swahili?",
        "questionFr": "Comment dit-on « Viens ici » en swahili ?",
        "correctAnswer": "Njoo hapa",
        "options": [
          "Jua",
          "Habari za mchana",
          "Njoo hapa",
          "Pumzika"
        ],
        "explain": "\"Njoo\" = come, \"hapa\" = here.",
        "explainFr": "« Njoo » = viens, « hapa » = ici."
      },
      {
        "id": "sw-s1b7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Swahili?",
        "questionFr": "Comment dit-on « Nuit » en swahili ?",
        "correctAnswer": "Usiku",
        "options": [
          "Habari za jioni",
          "Jioni",
          "Usiku",
          "Giza"
        ],
        "explain": "\"Usiku\" = Night.",
        "explainFr": "« Usiku » = Nuit."
      },
      {
        "id": "sw-s1b7-m9",
        "type": "multiple-choice",
        "question": "What does \"Simama\" mean?",
        "questionFr": "Que veut dire « Simama » ?",
        "correctAnswer": "Stand up",
        "options": [
          "See you",
          "Yesterday",
          "Stand up",
          "Tomorrow"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "À bientôt",
          "Hier",
          "Lève-toi",
          "Demain"
        ],
        "explain": "\"Simama\" = Stand up.",
        "explainFr": "« Simama » = Lève-toi."
      },
      {
        "id": "sw-s1b7-m10",
        "type": "multiple-choice",
        "question": "Zawadi asks you to do something. Tap it in her room.",
        "questionFr": "Zawadi te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It has dawned: put out the lamp.",
        "explainFr": "Le jour s'est levé : éteins la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Kumekucha. Zima taa."
        }
      },
      {
        "id": "sw-s1b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Get tired\" in Swahili?",
        "questionFr": "Comment dit-on « Se fatiguer » en swahili ?",
        "correctAnswer": "Choka",
        "options": [
          "Usiku",
          "Usiku mwema",
          "Jioni",
          "Choka"
        ],
        "explain": "\"Nimechoka\" = I am tired.",
        "explainFr": "« Nimechoka » = je suis fatigué."
      },
      {
        "id": "sw-s1b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Sun\" in Swahili?",
        "questionFr": "Comment dit-on « Soleil » en swahili ?",
        "correctAnswer": "Jua",
        "options": [
          "Habari za mchana",
          "Njoo hapa",
          "Mchana",
          "Jua"
        ],
        "explain": "\"Jua\" = Sun.",
        "explainFr": "« Jua » = Soleil."
      },
      {
        "id": "sw-s1b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Very well\" in Swahili?",
        "questionFr": "Comment dit-on « Très bien » en swahili ?",
        "correctAnswer": "Vizuri sana",
        "options": [
          "Asubuhi",
          "Vizuri sana",
          "Salama",
          "Habari za asubuhi"
        ],
        "explain": "\"Vizuri\" = well, \"sana\" = very.",
        "explainFr": "« Vizuri » = bien, « sana » = très."
      },
      {
        "id": "sw-s1b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Swahili?",
        "questionFr": "Comment dit-on « Matin » en swahili ?",
        "correctAnswer": "Asubuhi",
        "options": [
          "Ndiyo",
          "Asubuhi",
          "Salama",
          "Umeamkaje?"
        ],
        "explain": "\"Asubuhi\" = Morning.",
        "explainFr": "« Asubuhi » = Matin."
      },
      {
        "id": "sw-s1b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Swahili?",
        "questionFr": "Comment dit-on « Non » en swahili ?",
        "correctAnswer": "Hapana",
        "options": [
          "Asubuhi",
          "Hapana",
          "Vizuri sana",
          "Habari za asubuhi"
        ],
        "explain": "\"Hapana\" = No.",
        "explainFr": "« Hapana » = Non."
      },
      {
        "id": "sw-s1b7-m16",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Mwanangu, lete maji, tafadhali.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Mwanangu, lete maji, tafadhali. »",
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
          "line": "Mwanangu, lete maji, tafadhali.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-s1b7-m17",
        "type": "multiple-choice",
        "question": "What does \"Habari za asubuhi?\" really ask?",
        "questionFr": "Que demande vraiment « Habari za asubuhi ? » ?",
        "correctAnswer": "What is the news this morning?",
        "options": [
          "What is the news this morning?",
          "Where are you going?",
          "Did you eat?",
          "What time is it?"
        ],
        "correctAnswerFr": "Quelles sont les nouvelles ce matin ?",
        "optionsFr": [
          "Quelles sont les nouvelles ce matin ?",
          "Où vas-tu ?",
          "Tu as mangé ?",
          "Quelle heure est-il ?"
        ],
        "explain": "\"Habari\" = news, \"za\" = of, \"asubuhi\" = morning. The usual answer is \"Nzuri\" (good), even on a hard day.",
        "explainFr": "« Habari » = nouvelles, « za » = de, « asubuhi » = matin. On répond d'habitude « Nzuri » (bien), même un jour difficile."
      },
      {
        "id": "sw-s1b7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Darkness\" in Swahili?",
        "questionFr": "Comment dit-on « Obscurité » en swahili ?",
        "correctAnswer": "Giza",
        "options": [
          "Lala salama",
          "Choka",
          "Giza",
          "Habari za jioni"
        ],
        "explain": "\"Giza\" = Darkness.",
        "explainFr": "« Giza » = Obscurité."
      },
      {
        "id": "sw-s1b7-q20",
        "type": "multiple-choice",
        "question": "The elder nods: \"Unajua salamu!\" What does he say?",
        "questionFr": "L'ancien hoche la tête : « Unajua salamu ! » Que dit-il ?",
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
        "explain": "\"Unajua\" = you know, \"salamu\" = greetings.",
        "explainFr": "« Unajua » = tu connais, « salamu » = salutations.",
        "talk": {
          "who": "elder",
          "line": "Unajua salamu!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "sw-s1c-1",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Shikamoo! Greeting elders",
    "titleFr": "Shikamoo ! Saluer les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1c1-q1",
        "type": "multiple-choice",
        "question": "You meet Mzee Bakari on the baraza. What do you say first?",
        "questionFr": "Tu rencontres Mzee Bakari sur le baraza. Que dis-tu d'abord ?",
        "correctAnswer": "Shikamoo",
        "options": [
          "Shikamoo",
          "Mambo",
          "Kwa heri",
          "Poa"
        ],
        "explain": "To an elder you always say \"Shikamoo\" first. \"Mambo?\" and \"Poa\" are only for friends your age.",
        "explainFr": "À un ancien, on dit toujours « Shikamoo » d'abord. « Mambo ? » et « Poa » sont seulement pour les amis de ton âge."
      },
      {
        "id": "sw-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Shikamoo\" mean?",
        "questionFr": "Que veut dire « Shikamoo » ?",
        "correctAnswer": "Greetings (to an elder)",
        "options": [
          "My child",
          "Grandmother, lady",
          "Greetings (to an elder)",
          "Elder, sir"
        ],
        "correctAnswerFr": "Mes respects (à un ancien)",
        "optionsFr": [
          "Mon enfant",
          "Grand-mère, madame",
          "Mes respects (à un ancien)",
          "Ancien, monsieur"
        ],
        "explain": "\"Shikamoo\" = the respectful greeting to an older person (\"I hold your feet\").",
        "explainFr": "« Shikamoo » = la salutation respectueuse à une personne plus âgée (« je tiens tes pieds »)."
      },
      {
        "id": "sw-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Marahaba\" mean?",
        "questionFr": "Que veut dire « Marahaba » ?",
        "correctAnswer": "Delighted (the elder's answer)",
        "options": [
          "Elder, sir",
          "Delighted (the elder's answer)",
          "My child",
          "Grandmother, lady"
        ],
        "correctAnswerFr": "Ravi (la réponse de l'ancien)",
        "optionsFr": [
          "Ancien, monsieur",
          "Ravi (la réponse de l'ancien)",
          "Mon enfant",
          "Grand-mère, madame"
        ],
        "explain": "\"Marahaba\" = the elder's answer to Shikamoo: delighted, welcome.",
        "explainFr": "« Marahaba » = la réponse de l'ancien à Shikamoo : ravi."
      },
      {
        "id": "sw-s1c1-q4",
        "type": "multiple-choice",
        "question": "The elder answers your Shikamoo. What does he say?",
        "questionFr": "L'ancien répond à ton Shikamoo. Que dit-il ?",
        "correctAnswer": "Marahaba",
        "options": [
          "Marahaba",
          "Shikamoo",
          "Samahani",
          "Hapana"
        ],
        "talk": {
          "who": "elder",
          "line": "Marahaba, mwanangu!",
          "wave": true
        }
      },
      {
        "id": "sw-s1c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Mzee\" mean?",
        "questionFr": "Que veut dire « Mzee » ?",
        "correctAnswer": "Elder, sir",
        "options": [
          "Elder, sir",
          "Greetings (to an elder)",
          "Delighted (the elder's answer)",
          "Grandfather"
        ],
        "correctAnswerFr": "Ancien, monsieur",
        "optionsFr": [
          "Ancien, monsieur",
          "Mes respects (à un ancien)",
          "Ravi (la réponse de l'ancien)",
          "Grand-père"
        ],
        "explain": "\"Mzee\" = Elder, sir.",
        "explainFr": "« Mzee » = Ancien, monsieur."
      },
      {
        "id": "sw-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Bibi\" mean?",
        "questionFr": "Que veut dire « Bibi » ?",
        "correctAnswer": "Grandmother, lady",
        "options": [
          "Elder, sir",
          "Grandmother, lady",
          "Delighted (the elder's answer)",
          "My child"
        ],
        "correctAnswerFr": "Grand-mère, madame",
        "optionsFr": [
          "Ancien, monsieur",
          "Grand-mère, madame",
          "Ravi (la réponse de l'ancien)",
          "Mon enfant"
        ],
        "explain": "\"Bibi\" = Grandmother, lady.",
        "explainFr": "« Bibi » = Grand-mère, madame."
      },
      {
        "id": "sw-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Babu\" mean?",
        "questionFr": "Que veut dire « Babu » ?",
        "correctAnswer": "Grandfather",
        "options": [
          "Grandfather",
          "Grandmother, lady",
          "Delighted (the elder's answer)",
          "My child"
        ],
        "correctAnswerFr": "Grand-père",
        "optionsFr": [
          "Grand-père",
          "Grand-mère, madame",
          "Ravi (la réponse de l'ancien)",
          "Mon enfant"
        ],
        "explain": "\"Babu\" = Grandfather.",
        "explainFr": "« Babu » = Grand-père."
      },
      {
        "id": "sw-s1c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Mwanangu\" mean?",
        "questionFr": "Que veut dire « Mwanangu » ?",
        "correctAnswer": "My child",
        "options": [
          "Delighted (the elder's answer)",
          "Grandfather",
          "Elder, sir",
          "My child"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Ravi (la réponse de l'ancien)",
          "Grand-père",
          "Ancien, monsieur",
          "Mon enfant"
        ],
        "explain": "\"Mwana\" = child, \"-ngu\" = my.",
        "explainFr": "« Mwana » = enfant, « -ngu » = mon."
      },
      {
        "id": "sw-s1c1-q9",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Tafadhali, lete tende.\"",
        "questionFr": "Fais ce que dit Zawadi : « Tafadhali, lete tende. »",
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
        "explain": "\"Tende\" = dates: offered with coffee when an elder visits.",
        "explainFr": "« Tende » = dattes : offertes avec le café quand un ancien vient.",
        "act": {
          "scene": "obi",
          "line": "Tafadhali, lete tende.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, sir\" in Swahili?",
        "questionFr": "Comment dit-on « Ancien, monsieur » en swahili ?",
        "correctAnswer": "Mzee",
        "options": [
          "Shikamoo",
          "Marahaba",
          "Babu",
          "Mzee"
        ],
        "explain": "\"Mzee\" = Elder, sir.",
        "explainFr": "« Mzee » = Ancien, monsieur."
      },
      {
        "id": "sw-s1c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Swahili?",
        "questionFr": "Comment dit-on « Mon enfant » en swahili ?",
        "correctAnswer": "Mwanangu",
        "options": [
          "Babu",
          "Mzee",
          "Bibi",
          "Mwanangu"
        ],
        "explain": "\"Mwana\" = child, \"-ngu\" = my.",
        "explainFr": "« Mwana » = enfant, « -ngu » = mon."
      },
      {
        "id": "sw-s1c1-q12",
        "type": "type-answer",
        "question": "Type \"Greetings (to an elder)\" in Swahili",
        "questionFr": "Écris « Mes respects (à un ancien) » en swahili",
        "correctAnswer": "Shikamoo",
        "explain": "\"Shikamoo\" = the respectful greeting to an older person (\"I hold your feet\").",
        "explainFr": "« Shikamoo » = la salutation respectueuse à une personne plus âgée (« je tiens tes pieds »)."
      },
      {
        "id": "sw-s1c1-q13",
        "type": "multiple-choice",
        "question": "Who do you greet with \"Shikamoo\"?",
        "questionFr": "Qui salues-tu avec « Shikamoo » ?",
        "correctAnswer": "Someone older than you",
        "options": [
          "Someone older than you",
          "A small child",
          "Your best friend",
          "Nobody, it is rude"
        ],
        "correctAnswerFr": "Quelqu'un de plus âgé que toi",
        "optionsFr": [
          "Quelqu'un de plus âgé que toi",
          "Un petit enfant",
          "Ton meilleur ami",
          "Personne, c'est impoli"
        ]
      },
      {
        "id": "sw-s1c1-q14",
        "type": "type-answer",
        "question": "Type \"Elder, sir\" in Swahili",
        "questionFr": "Écris « Ancien, monsieur » en swahili",
        "correctAnswer": "Mzee",
        "explain": "\"Mzee\" = Elder, sir.",
        "explainFr": "« Mzee » = Ancien, monsieur."
      },
      {
        "id": "sw-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings (to an elder)\" in Swahili?",
        "questionFr": "Comment dit-on « Mes respects (à un ancien) » en swahili ?",
        "correctAnswer": "Shikamoo",
        "options": [
          "Marahaba",
          "Shikamoo",
          "Mzee",
          "Bibi"
        ],
        "explain": "\"Shikamoo\" = the respectful greeting to an older person (\"I hold your feet\").",
        "explainFr": "« Shikamoo » = la salutation respectueuse à une personne plus âgée (« je tiens tes pieds »)."
      },
      {
        "id": "sw-s1c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Delighted (the elder's answer)\" in Swahili?",
        "questionFr": "Comment dit-on « Ravi (la réponse de l'ancien) » en swahili ?",
        "correctAnswer": "Marahaba",
        "options": [
          "Shikamoo",
          "Bibi",
          "Marahaba",
          "Babu"
        ],
        "explain": "\"Marahaba\" = the elder's answer to Shikamoo: delighted, welcome.",
        "explainFr": "« Marahaba » = la réponse de l'ancien à Shikamoo : ravi."
      },
      {
        "id": "sw-s1c1-q17",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Kaa, mwanangu.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Kaa, mwanangu. »",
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
        "explain": "The elder tells you to sit: \"kaa\".",
        "explainFr": "L'ancien te dit de t'asseoir : « kaa ».",
        "act": {
          "scene": "obi",
          "line": "Kaa, mwanangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-s1c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Grandmother, lady\" in Swahili?",
        "questionFr": "Comment dit-on « Grand-mère, madame » en swahili ?",
        "correctAnswer": "Bibi",
        "options": [
          "Mzee",
          "Mwanangu",
          "Babu",
          "Bibi"
        ],
        "explain": "\"Bibi\" = Grandmother, lady.",
        "explainFr": "« Bibi » = Grand-mère, madame."
      },
      {
        "id": "sw-s1c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Grandfather\" in Swahili?",
        "questionFr": "Comment dit-on « Grand-père » en swahili ?",
        "correctAnswer": "Babu",
        "options": [
          "Marahaba",
          "Mzee",
          "Babu",
          "Shikamoo"
        ],
        "explain": "\"Babu\" = Grandfather.",
        "explainFr": "« Babu » = Grand-père."
      },
      {
        "id": "sw-s1c1-q20",
        "type": "type-answer",
        "question": "Type \"Delighted (the elder's answer)\" in Swahili",
        "questionFr": "Écris « Ravi (la réponse de l'ancien) » en swahili",
        "correctAnswer": "Marahaba",
        "explain": "\"Marahaba\" = the elder's answer to Shikamoo: delighted, welcome.",
        "explainFr": "« Marahaba » = la réponse de l'ancien à Shikamoo : ravi."
      }
    ]
  },
  {
    "id": "sw-s1c-2",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Hamjambo? Greeting a group",
    "titleFr": "Hamjambo ? Saluer un groupe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1c2-q1",
        "type": "multiple-choice",
        "question": "Zawadi meets you, Juma and Hamisi together. What does she ask?",
        "questionFr": "Zawadi vous rencontre, toi, Juma et Hamisi. Que demande-t-elle ?",
        "correctAnswer": "How are you all?",
        "options": [
          "How are you all?",
          "Where are you going?",
          "What are your names?",
          "Are you hungry?"
        ],
        "correctAnswerFr": "Comment allez-vous ?",
        "optionsFr": [
          "Comment allez-vous ?",
          "Où allez-vous ?",
          "Quels sont vos noms ?",
          "Vous avez faim ?"
        ],
        "talk": {
          "who": "ada",
          "line": "Hamjambo?",
          "wave": true,
          "reply": "Hatujambo!"
        }
      },
      {
        "id": "sw-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Hamjambo?\" mean?",
        "questionFr": "Que veut dire « Hamjambo? » ?",
        "correctAnswer": "How are you all?",
        "options": [
          "Thank you (to many)",
          "Friend",
          "How are you all?",
          "Welcome (to many)"
        ],
        "correctAnswerFr": "Comment allez-vous ?",
        "optionsFr": [
          "Merci (à plusieurs)",
          "Ami",
          "Comment allez-vous ?",
          "Bienvenue (à plusieurs)"
        ],
        "explain": "\"Hamjambo?\" = are you all without trouble? (to a group)",
        "explainFr": "« Hamjambo ? » = vous n'avez pas de souci ? (à un groupe)"
      },
      {
        "id": "sw-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Hatujambo\" mean?",
        "questionFr": "Que veut dire « Hatujambo » ?",
        "correctAnswer": "We are fine",
        "options": [
          "How are you all?",
          "Welcome (to many)",
          "Goodbye (to many)",
          "We are fine"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Comment allez-vous ?",
          "Bienvenue (à plusieurs)",
          "Au revoir (à plusieurs)",
          "Nous allons bien"
        ],
        "explain": "\"Hatujambo\" = we have no trouble: the group's answer.",
        "explainFr": "« Hatujambo » = nous n'avons pas de souci : la réponse du groupe."
      },
      {
        "id": "sw-s1c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Karibuni\" mean?",
        "questionFr": "Que veut dire « Karibuni » ?",
        "correctAnswer": "Welcome (to many)",
        "options": [
          "We are fine",
          "Welcome (to many)",
          "Goodbye (to many)",
          "How are you all?"
        ],
        "correctAnswerFr": "Bienvenue (à plusieurs)",
        "optionsFr": [
          "Nous allons bien",
          "Bienvenue (à plusieurs)",
          "Au revoir (à plusieurs)",
          "Comment allez-vous ?"
        ],
        "explain": "\"-ni\" at the end = to many people: karibu -> karibuni.",
        "explainFr": "« -ni » à la fin = à plusieurs : karibu -> karibuni."
      },
      {
        "id": "sw-s1c2-q5",
        "type": "type-answer",
        "question": "Answer Zawadi for the whole group: we are fine.",
        "questionFr": "Réponds à Zawadi pour tout le groupe : nous allons bien.",
        "correctAnswer": "Hatujambo"
      },
      {
        "id": "sw-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Asanteni\" mean?",
        "questionFr": "Que veut dire « Asanteni » ?",
        "correctAnswer": "Thank you (to many)",
        "options": [
          "We are fine",
          "Friend",
          "Thank you (to many)",
          "Welcome (to many)"
        ],
        "correctAnswerFr": "Merci (à plusieurs)",
        "optionsFr": [
          "Nous allons bien",
          "Ami",
          "Merci (à plusieurs)",
          "Bienvenue (à plusieurs)"
        ],
        "explain": "\"Asanteni\" = Thank you (to many).",
        "explainFr": "« Asanteni » = Merci (à plusieurs)."
      },
      {
        "id": "sw-s1c2-q7",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Simama! Mzee amekuja.\"",
        "questionFr": "Fais ce que dit Zawadi : « Simama! Mzee amekuja. »",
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
        "explain": "\"Mzee amekuja\" = the elder has come: young people stand up.",
        "explainFr": "« Mzee amekuja » = l'ancien est arrivé : les jeunes se lèvent.",
        "act": {
          "scene": "obi",
          "line": "Simama! Mzee amekuja.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Kwa herini\" mean?",
        "questionFr": "Que veut dire « Kwa herini » ?",
        "correctAnswer": "Goodbye (to many)",
        "options": [
          "We are fine",
          "Goodbye (to many)",
          "Welcome (to many)",
          "Thank you (to many)"
        ],
        "correctAnswerFr": "Au revoir (à plusieurs)",
        "optionsFr": [
          "Nous allons bien",
          "Au revoir (à plusieurs)",
          "Bienvenue (à plusieurs)",
          "Merci (à plusieurs)"
        ],
        "explain": "\"Kwa herini\" = Goodbye (to many).",
        "explainFr": "« Kwa herini » = Au revoir (à plusieurs)."
      },
      {
        "id": "sw-s1c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Rafiki\" mean?",
        "questionFr": "Que veut dire « Rafiki » ?",
        "correctAnswer": "Friend",
        "options": [
          "Friend",
          "Welcome (to many)",
          "How are you all?",
          "Goodbye (to many)"
        ],
        "correctAnswerFr": "Ami",
        "optionsFr": [
          "Ami",
          "Bienvenue (à plusieurs)",
          "Comment allez-vous ?",
          "Au revoir (à plusieurs)"
        ],
        "explain": "\"Rafiki\" = Friend.",
        "explainFr": "« Rafiki » = Ami."
      },
      {
        "id": "sw-s1c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Friend\" in Swahili?",
        "questionFr": "Comment dit-on « Ami » en swahili ?",
        "correctAnswer": "Rafiki",
        "options": [
          "Hatujambo",
          "Hamjambo?",
          "Asanteni",
          "Rafiki"
        ],
        "explain": "\"Rafiki\" = Friend.",
        "explainFr": "« Rafiki » = Ami."
      },
      {
        "id": "sw-s1c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome (to many)\" in Swahili?",
        "questionFr": "Comment dit-on « Bienvenue (à plusieurs) » en swahili ?",
        "correctAnswer": "Karibuni",
        "options": [
          "Hamjambo?",
          "Karibuni",
          "Hatujambo",
          "Asanteni"
        ],
        "explain": "\"-ni\" at the end = to many people: karibu -> karibuni.",
        "explainFr": "« -ni » à la fin = à plusieurs : karibu -> karibuni."
      },
      {
        "id": "sw-s1c2-q12",
        "type": "multiple-choice",
        "question": "Mzee Bakari welcomes all of you. What does he say?",
        "questionFr": "Mzee Bakari vous accueille tous. Que dit-il ?",
        "correctAnswer": "Karibuni",
        "options": [
          "Karibuni",
          "Karibu",
          "Kwa heri",
          "Asante"
        ],
        "explain": "Karibu to one person, Karibuni to many.",
        "explainFr": "Karibu à une personne, Karibuni à plusieurs.",
        "talk": {
          "who": "elder",
          "line": "Karibuni, wanangu!",
          "wave": true
        }
      },
      {
        "id": "sw-s1c2-q13",
        "type": "type-answer",
        "question": "Type \"We are fine\" in Swahili",
        "questionFr": "Écris « Nous allons bien » en swahili",
        "correctAnswer": "Hatujambo",
        "explain": "\"Hatujambo\" = we have no trouble: the group's answer.",
        "explainFr": "« Hatujambo » = nous n'avons pas de souci : la réponse du groupe."
      },
      {
        "id": "sw-s1c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Swahili?",
        "questionFr": "Comment dit-on « Comment allez-vous ? » en swahili ?",
        "correctAnswer": "Hamjambo?",
        "options": [
          "Kwa herini",
          "Karibuni",
          "Hamjambo?",
          "Hatujambo"
        ],
        "explain": "\"Hamjambo?\" = are you all without trouble? (to a group)",
        "explainFr": "« Hamjambo ? » = vous n'avez pas de souci ? (à un groupe)"
      },
      {
        "id": "sw-s1c2-q15",
        "type": "type-answer",
        "question": "Type \"How are you all?\" in Swahili",
        "questionFr": "Écris « Comment allez-vous ? » en swahili",
        "correctAnswer": "Hamjambo",
        "explain": "\"Hamjambo?\" = are you all without trouble? (to a group)",
        "explainFr": "« Hamjambo ? » = vous n'avez pas de souci ? (à un groupe)"
      },
      {
        "id": "sw-s1c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"We are fine\" in Swahili?",
        "questionFr": "Comment dit-on « Nous allons bien » en swahili ?",
        "correctAnswer": "Hatujambo",
        "options": [
          "Kwa herini",
          "Hatujambo",
          "Asanteni",
          "Rafiki"
        ],
        "explain": "\"Hatujambo\" = we have no trouble: the group's answer.",
        "explainFr": "« Hatujambo » = nous n'avons pas de souci : la réponse du groupe."
      },
      {
        "id": "sw-s1c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you (to many)\" in Swahili?",
        "questionFr": "Comment dit-on « Merci (à plusieurs) » en swahili ?",
        "correctAnswer": "Asanteni",
        "options": [
          "Hatujambo",
          "Rafiki",
          "Asanteni",
          "Hamjambo?"
        ],
        "explain": "\"Asanteni\" = Thank you (to many).",
        "explainFr": "« Asanteni » = Merci (à plusieurs)."
      },
      {
        "id": "sw-s1c2-q18",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Njoo hapa, mwanangu.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Njoo hapa, mwanangu. »",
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
          "line": "Njoo hapa, mwanangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-s1c2-q19",
        "type": "type-answer",
        "question": "Type \"Welcome (to many)\" in Swahili",
        "questionFr": "Écris « Bienvenue (à plusieurs) » en swahili",
        "correctAnswer": "Karibuni",
        "explain": "\"-ni\" at the end = to many people: karibu -> karibuni.",
        "explainFr": "« -ni » à la fin = à plusieurs : karibu -> karibuni."
      },
      {
        "id": "sw-s1c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (to many)\" in Swahili?",
        "questionFr": "Comment dit-on « Au revoir (à plusieurs) » en swahili ?",
        "correctAnswer": "Kwa herini",
        "options": [
          "Rafiki",
          "Kwa herini",
          "Asanteni",
          "Hatujambo"
        ],
        "explain": "\"Kwa herini\" = Goodbye (to many).",
        "explainFr": "« Kwa herini » = Au revoir (à plusieurs)."
      }
    ]
  },
  {
    "id": "sw-s1c-3",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Mambo? Poa! Friends and elders",
    "titleFr": "Mambo ? Poa ! Amis et anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1c3-q1",
        "type": "multiple-choice",
        "question": "Juma meets his friend Hamisi in the lane. What does he say?",
        "questionFr": "Juma croise son ami Hamisi dans la ruelle. Que dit-il ?",
        "correctAnswer": "What's up?",
        "options": [
          "What's up?",
          "Good night",
          "Thank you, sir",
          "Welcome, all"
        ],
        "correctAnswerFr": "Quoi de neuf ?",
        "optionsFr": [
          "Quoi de neuf ?",
          "Bonne nuit",
          "Merci, monsieur",
          "Bienvenue, à tous"
        ],
        "talk": {
          "who": "ugo",
          "line": "Mambo?",
          "wave": true,
          "reply": "Poa!"
        }
      },
      {
        "id": "sw-s1c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Mambo?\" mean?",
        "questionFr": "Que veut dire « Mambo? » ?",
        "correctAnswer": "What's up?",
        "options": [
          "Fine, clean",
          "Cool, fine",
          "What's up?",
          "Good, fine"
        ],
        "correctAnswerFr": "Quoi de neuf ?",
        "optionsFr": [
          "Nickel, propre",
          "Cool, ça va",
          "Quoi de neuf ?",
          "Bien"
        ],
        "explain": "\"Mambo?\" = things? How are things: only with friends your age.",
        "explainFr": "« Mambo ? » = les choses ? Quoi de neuf : seulement entre amis du même âge."
      },
      {
        "id": "sw-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Poa\" mean?",
        "questionFr": "Que veut dire « Poa » ?",
        "correctAnswer": "Cool, fine",
        "options": [
          "Fine, clean",
          "And? (asking back)",
          "Good, fine",
          "Cool, fine"
        ],
        "correctAnswerFr": "Cool, ça va",
        "optionsFr": [
          "Nickel, propre",
          "Et ? (en retour)",
          "Bien",
          "Cool, ça va"
        ],
        "explain": "\"Poa\" = cool: the answer to Mambo.",
        "explainFr": "« Poa » = cool : la réponse à Mambo."
      },
      {
        "id": "sw-s1c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Safi\" mean?",
        "questionFr": "Que veut dire « Safi » ?",
        "correctAnswer": "Fine, clean",
        "options": [
          "How are things?",
          "Fine, clean",
          "What's up?",
          "And? (asking back)"
        ],
        "correctAnswerFr": "Nickel, propre",
        "optionsFr": [
          "Comment ça va ?",
          "Nickel, propre",
          "Quoi de neuf ?",
          "Et ? (en retour)"
        ],
        "explain": "\"Safi\" = Fine, clean.",
        "explainFr": "« Safi » = Nickel, propre."
      },
      {
        "id": "sw-s1c3-q5",
        "type": "multiple-choice",
        "question": "Can you say \"Mambo?\" to Mzee Bakari?",
        "questionFr": "Peux-tu dire « Mambo ? » à Mzee Bakari ?",
        "correctAnswer": "No: say Shikamoo",
        "options": [
          "No: say Shikamoo",
          "Yes, always",
          "Only at night",
          "Only at the market"
        ],
        "correctAnswerFr": "Non : dis Shikamoo",
        "optionsFr": [
          "Non : dis Shikamoo",
          "Oui, toujours",
          "Seulement la nuit",
          "Seulement au marché"
        ],
        "explain": "\"Mambo\" is street talk for friends. To an elder: Shikamoo, or \"Habari gani, Mzee?\"",
        "explainFr": "« Mambo » est le langage de la rue entre amis. À un ancien : Shikamoo, ou « Habari gani, Mzee ? »"
      },
      {
        "id": "sw-s1c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Habari gani?\" mean?",
        "questionFr": "Que veut dire « Habari gani? » ?",
        "correctAnswer": "How are things?",
        "options": [
          "How are things?",
          "Good, fine",
          "Cool, fine",
          "What's up?"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Comment ça va ?",
          "Bien",
          "Cool, ça va",
          "Quoi de neuf ?"
        ],
        "explain": "\"Habari gani?\" = what news? It fits anyone.",
        "explainFr": "« Habari gani ? » = quelles nouvelles ? Ça convient à tout le monde."
      },
      {
        "id": "sw-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Nzuri\" mean?",
        "questionFr": "Que veut dire « Nzuri » ?",
        "correctAnswer": "Good, fine",
        "options": [
          "And? (asking back)",
          "Fine, clean",
          "How are things?",
          "Good, fine"
        ],
        "correctAnswerFr": "Bien",
        "optionsFr": [
          "Et ? (en retour)",
          "Nickel, propre",
          "Comment ça va ?",
          "Bien"
        ],
        "explain": "\"Nzuri\" = Good, fine.",
        "explainFr": "« Nzuri » = Bien."
      },
      {
        "id": "sw-s1c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Je?\" mean?",
        "questionFr": "Que veut dire « Je? » ?",
        "correctAnswer": "And? (asking back)",
        "options": [
          "And? (asking back)",
          "Good, fine",
          "Cool, fine",
          "How are things?"
        ],
        "correctAnswerFr": "Et ? (en retour)",
        "optionsFr": [
          "Et ? (en retour)",
          "Bien",
          "Cool, ça va",
          "Comment ça va ?"
        ],
        "explain": "\"Je?\" turns a statement into a question: \"Na wewe je?\" = and you?",
        "explainFr": "« Je ? » fait une question : « Na wewe je ? » = et toi ?"
      },
      {
        "id": "sw-s1c3-q9",
        "type": "type-answer",
        "question": "Hamisi asks \"Mambo?\" Answer like a friend.",
        "questionFr": "Hamisi demande « Mambo ? » Réponds comme un ami.",
        "correctAnswer": "Poa",
        "acceptedAnswers": [
          "Safi"
        ]
      },
      {
        "id": "sw-s1c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Good, fine\" in Swahili?",
        "questionFr": "Comment dit-on « Bien » en swahili ?",
        "correctAnswer": "Nzuri",
        "options": [
          "Nzuri",
          "Poa",
          "Je?",
          "Safi"
        ],
        "explain": "\"Nzuri\" = Good, fine.",
        "explainFr": "« Nzuri » = Bien."
      },
      {
        "id": "sw-s1c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"How are things?\" in Swahili?",
        "questionFr": "Comment dit-on « Comment ça va ? » en swahili ?",
        "correctAnswer": "Habari gani?",
        "options": [
          "Je?",
          "Nzuri",
          "Poa",
          "Habari gani?"
        ],
        "explain": "\"Habari gani?\" = what news? It fits anyone.",
        "explainFr": "« Habari gani ? » = quelles nouvelles ? Ça convient à tout le monde."
      },
      {
        "id": "sw-s1c3-q12",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Mambo! Kaa hapa.\"",
        "questionFr": "Fais ce que dit Zawadi : « Mambo! Kaa hapa. »",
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
        "explain": "Friends on the baraza: sit with them.",
        "explainFr": "Des amis sur le baraza : assieds-toi avec eux.",
        "act": {
          "scene": "obi",
          "line": "Mambo! Kaa hapa.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1c3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Cool, fine\" in Swahili?",
        "questionFr": "Comment dit-on « Cool, ça va » en swahili ?",
        "correctAnswer": "Poa",
        "options": [
          "Habari gani?",
          "Poa",
          "Nzuri",
          "Je?"
        ],
        "explain": "\"Poa\" = cool: the answer to Mambo.",
        "explainFr": "« Poa » = cool : la réponse à Mambo."
      },
      {
        "id": "sw-s1c3-q14",
        "type": "type-answer",
        "question": "Type \"Cool, fine\" in Swahili",
        "questionFr": "Écris « Cool, ça va » en swahili",
        "correctAnswer": "Poa",
        "explain": "\"Poa\" = cool: the answer to Mambo.",
        "explainFr": "« Poa » = cool : la réponse à Mambo."
      },
      {
        "id": "sw-s1c3-q15",
        "type": "type-answer",
        "question": "Type \"Fine, clean\" in Swahili",
        "questionFr": "Écris « Nickel, propre » en swahili",
        "correctAnswer": "Safi",
        "explain": "\"Safi\" = Fine, clean.",
        "explainFr": "« Safi » = Nickel, propre."
      },
      {
        "id": "sw-s1c3-q16",
        "type": "multiple-choice",
        "question": "Zawadi: \"Habari gani?\" What does she ask?",
        "questionFr": "Zawadi : « Habari gani ? » Que demande-t-elle ?",
        "correctAnswer": "How are things?",
        "options": [
          "How are things?",
          "What is your name?",
          "Where is the market?",
          "Who is that?"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Comment ça va ?",
          "Comment tu t'appelles ?",
          "Où est le marché ?",
          "Qui est-ce ?"
        ],
        "talk": {
          "who": "ada",
          "line": "Habari gani?",
          "reply": "Nzuri!"
        }
      },
      {
        "id": "sw-s1c3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"And? (asking back)\" in Swahili?",
        "questionFr": "Comment dit-on « Et ? (en retour) » en swahili ?",
        "correctAnswer": "Je?",
        "options": [
          "Mambo?",
          "Je?",
          "Nzuri",
          "Safi"
        ],
        "explain": "\"Je?\" turns a statement into a question: \"Na wewe je?\" = and you?",
        "explainFr": "« Je ? » fait une question : « Na wewe je ? » = et toi ?"
      },
      {
        "id": "sw-s1c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Fine, clean\" in Swahili?",
        "questionFr": "Comment dit-on « Nickel, propre » en swahili ?",
        "correctAnswer": "Safi",
        "options": [
          "Nzuri",
          "Habari gani?",
          "Safi",
          "Mambo?"
        ],
        "explain": "\"Safi\" = Fine, clean.",
        "explainFr": "« Safi » = Nickel, propre."
      },
      {
        "id": "sw-s1c3-q19",
        "type": "type-answer",
        "question": "Type \"What's up?\" in Swahili",
        "questionFr": "Écris « Quoi de neuf ? » en swahili",
        "correctAnswer": "Mambo",
        "explain": "\"Mambo?\" = things? How are things: only with friends your age.",
        "explainFr": "« Mambo ? » = les choses ? Quoi de neuf : seulement entre amis du même âge."
      },
      {
        "id": "sw-s1c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"What's up?\" in Swahili?",
        "questionFr": "Comment dit-on « Quoi de neuf ? » en swahili ?",
        "correctAnswer": "Mambo?",
        "options": [
          "Poa",
          "Safi",
          "Mambo?",
          "Nzuri"
        ],
        "explain": "\"Mambo?\" = things? How are things: only with friends your age.",
        "explainFr": "« Mambo ? » = les choses ? Quoi de neuf : seulement entre amis du même âge."
      }
    ]
  },
  {
    "id": "sw-s1c-4",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Pole na samahani: sorry and excuse me",
    "titleFr": "Pole na samahani : désolé et pardon",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1c4-q1",
        "type": "multiple-choice",
        "question": "Juma falls and hurts his knee. What do you say?",
        "questionFr": "Juma tombe et se fait mal au genou. Que dis-tu ?",
        "correctAnswer": "Pole",
        "options": [
          "Pole",
          "Samahani",
          "Asante",
          "Karibu"
        ],
        "explain": "\"Pole\" = sorry for your pain. \"Samahani\" is for something YOU did wrong.",
        "explainFr": "« Pole » = désolé pour ta douleur. « Samahani », c'est pour ce que TU as fait de mal.",
        "talk": {
          "who": "ugo",
          "line": "Aah! Mguu wangu!",
          "reply": "Asante!"
        }
      },
      {
        "id": "sw-s1c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Pole\" mean?",
        "questionFr": "Que veut dire « Pole » ?",
        "correctAnswer": "Sorry (for your trouble)",
        "options": [
          "Parents",
          "Mother",
          "Father",
          "Sorry (for your trouble)"
        ],
        "correctAnswerFr": "Désolé (pour toi)",
        "optionsFr": [
          "Parents",
          "Mère",
          "Père",
          "Désolé (pour toi)"
        ],
        "explain": "\"Pole\" = I feel for you: when someone is hurt, tired or sad. It is not \"I did it\".",
        "explainFr": "« Pole » = je compatis : quand quelqu'un a mal, est fatigué ou triste. Ce n'est pas « c'est ma faute »."
      },
      {
        "id": "sw-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Pole sana\" mean?",
        "questionFr": "Que veut dire « Pole sana » ?",
        "correctAnswer": "So sorry",
        "options": [
          "So sorry",
          "Parents",
          "How is the family?",
          "Sorry (for your trouble)"
        ],
        "correctAnswerFr": "Vraiment désolé",
        "optionsFr": [
          "Vraiment désolé",
          "Parents",
          "Comment va la famille ?",
          "Désolé (pour toi)"
        ],
        "explain": "\"Pole sana\" = So sorry.",
        "explainFr": "« Pole sana » = Vraiment désolé."
      },
      {
        "id": "sw-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Samahani\" mean?",
        "questionFr": "Que veut dire « Samahani » ?",
        "correctAnswer": "Excuse me, sorry",
        "options": [
          "How is the family?",
          "Sorry (for your trouble)",
          "Mother",
          "Excuse me, sorry"
        ],
        "correctAnswerFr": "Excuse-moi, pardon",
        "optionsFr": [
          "Comment va la famille ?",
          "Désolé (pour toi)",
          "Mère",
          "Excuse-moi, pardon"
        ],
        "explain": "\"Samahani\" = excuse me, or sorry for a fault you made.",
        "explainFr": "« Samahani » = excuse-moi, ou pardon pour ta faute."
      },
      {
        "id": "sw-s1c4-q5",
        "type": "multiple-choice",
        "question": "You step on Zawadi's foot. What do you say?",
        "questionFr": "Tu marches sur le pied de Zawadi. Que dis-tu ?",
        "correctAnswer": "Samahani",
        "options": [
          "Samahani",
          "Pole sana",
          "Shikamoo",
          "Karibuni"
        ]
      },
      {
        "id": "sw-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Habari za nyumbani?\" mean?",
        "questionFr": "Que veut dire « Habari za nyumbani? » ?",
        "correctAnswer": "How is the family?",
        "options": [
          "Parents",
          "How is the family?",
          "Sorry (for your trouble)",
          "So sorry"
        ],
        "correctAnswerFr": "Comment va la famille ?",
        "optionsFr": [
          "Parents",
          "Comment va la famille ?",
          "Désolé (pour toi)",
          "Vraiment désolé"
        ],
        "explain": "\"Habari za nyumbani?\" = news of home?",
        "explainFr": "« Habari za nyumbani ? » = des nouvelles de la maison ?"
      },
      {
        "id": "sw-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Wazazi\" mean?",
        "questionFr": "Que veut dire « Wazazi » ?",
        "correctAnswer": "Parents",
        "options": [
          "How is the family?",
          "Parents",
          "Mother",
          "Father"
        ],
        "correctAnswerFr": "Parents",
        "optionsFr": [
          "Comment va la famille ?",
          "Parents",
          "Mère",
          "Père"
        ],
        "explain": "\"Wazazi\" = Parents.",
        "explainFr": "« Wazazi » = Parents."
      },
      {
        "id": "sw-s1c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Mama\" mean?",
        "questionFr": "Que veut dire « Mama » ?",
        "correctAnswer": "Mother",
        "options": [
          "Sorry (for your trouble)",
          "Father",
          "So sorry",
          "Mother"
        ],
        "correctAnswerFr": "Mère",
        "optionsFr": [
          "Désolé (pour toi)",
          "Père",
          "Vraiment désolé",
          "Mère"
        ],
        "explain": "\"Mama\" = Mother.",
        "explainFr": "« Mama » = Mère."
      },
      {
        "id": "sw-s1c4-q9",
        "type": "multiple-choice",
        "question": "Zawadi asks \"Habari za nyumbani?\" What does she want to know?",
        "questionFr": "Zawadi demande « Habari za nyumbani ? » Que veut-elle savoir ?",
        "correctAnswer": "How your family is",
        "options": [
          "How your family is",
          "Where your house is",
          "What you ate",
          "When you sleep"
        ],
        "correctAnswerFr": "Comment va ta famille",
        "optionsFr": [
          "Comment va ta famille",
          "Où est ta maison",
          "Ce que tu as mangé",
          "Quand tu dors"
        ],
        "talk": {
          "who": "ada",
          "line": "Habari za nyumbani?",
          "reply": "Nzuri!"
        }
      },
      {
        "id": "sw-s1c4-q10",
        "type": "multiple-choice",
        "question": "What does \"Baba\" mean?",
        "questionFr": "Que veut dire « Baba » ?",
        "correctAnswer": "Father",
        "options": [
          "So sorry",
          "Father",
          "Sorry (for your trouble)",
          "Mother"
        ],
        "correctAnswerFr": "Père",
        "optionsFr": [
          "Vraiment désolé",
          "Père",
          "Désolé (pour toi)",
          "Mère"
        ],
        "explain": "\"Baba\" = Father.",
        "explainFr": "« Baba » = Père."
      },
      {
        "id": "sw-s1c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Parents\" in Swahili?",
        "questionFr": "Comment dit-on « Parents » en swahili ?",
        "correctAnswer": "Wazazi",
        "options": [
          "Samahani",
          "Wazazi",
          "Pole",
          "Mama"
        ],
        "explain": "\"Wazazi\" = Parents.",
        "explainFr": "« Wazazi » = Parents."
      },
      {
        "id": "sw-s1c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry (for your trouble)\" in Swahili?",
        "questionFr": "Comment dit-on « Désolé (pour toi) » en swahili ?",
        "correctAnswer": "Pole",
        "options": [
          "Samahani",
          "Baba",
          "Mama",
          "Pole"
        ],
        "explain": "\"Pole\" = I feel for you: when someone is hurt, tired or sad. It is not \"I did it\".",
        "explainFr": "« Pole » = je compatis : quand quelqu'un a mal, est fatigué ou triste. Ce n'est pas « c'est ma faute »."
      },
      {
        "id": "sw-s1c4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Father\" in Swahili?",
        "questionFr": "Comment dit-on « Père » en swahili ?",
        "correctAnswer": "Baba",
        "options": [
          "Mama",
          "Habari za nyumbani?",
          "Wazazi",
          "Baba"
        ],
        "explain": "\"Baba\" = Father.",
        "explainFr": "« Baba » = Père."
      },
      {
        "id": "sw-s1c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Mother\" in Swahili?",
        "questionFr": "Comment dit-on « Mère » en swahili ?",
        "correctAnswer": "Mama",
        "options": [
          "Mama",
          "Pole",
          "Wazazi",
          "Baba"
        ],
        "explain": "\"Mama\" = Mother.",
        "explainFr": "« Mama » = Mère."
      },
      {
        "id": "sw-s1c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How is the family?\" in Swahili?",
        "questionFr": "Comment dit-on « Comment va la famille ? » en swahili ?",
        "correctAnswer": "Habari za nyumbani?",
        "options": [
          "Mama",
          "Habari za nyumbani?",
          "Wazazi",
          "Samahani"
        ],
        "explain": "\"Habari za nyumbani?\" = news of home?",
        "explainFr": "« Habari za nyumbani ? » = des nouvelles de la maison ?"
      },
      {
        "id": "sw-s1c4-q16",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Peleka maji kwa Mama.\"",
        "questionFr": "Fais ce que dit Zawadi : « Peleka maji kwa Mama. »",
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
        "explain": "\"Peleka ... kwa Mama\" = take ... to Mother.",
        "explainFr": "« Peleka ... kwa Mama » = apporte ... à Maman.",
        "act": {
          "scene": "obi",
          "line": "Peleka maji kwa Mama.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1c4-q17",
        "type": "type-answer",
        "question": "Type \"Sorry (for your trouble)\" in Swahili",
        "questionFr": "Écris « Désolé (pour toi) » en swahili",
        "correctAnswer": "Pole",
        "explain": "\"Pole\" = I feel for you: when someone is hurt, tired or sad. It is not \"I did it\".",
        "explainFr": "« Pole » = je compatis : quand quelqu'un a mal, est fatigué ou triste. Ce n'est pas « c'est ma faute »."
      },
      {
        "id": "sw-s1c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry\" in Swahili?",
        "questionFr": "Comment dit-on « Vraiment désolé » en swahili ?",
        "correctAnswer": "Pole sana",
        "options": [
          "Pole sana",
          "Habari za nyumbani?",
          "Samahani",
          "Pole"
        ],
        "explain": "\"Pole sana\" = So sorry.",
        "explainFr": "« Pole sana » = Vraiment désolé."
      },
      {
        "id": "sw-s1c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Excuse me, sorry\" in Swahili?",
        "questionFr": "Comment dit-on « Excuse-moi, pardon » en swahili ?",
        "correctAnswer": "Samahani",
        "options": [
          "Habari za nyumbani?",
          "Pole",
          "Mama",
          "Samahani"
        ],
        "explain": "\"Samahani\" = excuse me, or sorry for a fault you made.",
        "explainFr": "« Samahani » = excuse-moi, ou pardon pour ta faute."
      },
      {
        "id": "sw-s1c4-q20",
        "type": "type-answer",
        "question": "Type \"So sorry\" in Swahili",
        "questionFr": "Écris « Vraiment désolé » en swahili",
        "correctAnswer": "Pole sana",
        "explain": "\"Pole sana\" = So sorry.",
        "explainFr": "« Pole sana » = Vraiment désolé."
      }
    ]
  },
  {
    "id": "sw-s1c-5",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1c5-q1",
        "type": "multiple-choice",
        "question": "What does \"Nzuri\" mean?",
        "questionFr": "Que veut dire « Nzuri » ?",
        "correctAnswer": "Good, fine",
        "options": [
          "And? (asking back)",
          "Fine, clean",
          "How are things?",
          "Good, fine"
        ],
        "correctAnswerFr": "Bien",
        "optionsFr": [
          "Et ? (en retour)",
          "Nickel, propre",
          "Comment ça va ?",
          "Bien"
        ],
        "explain": "\"Nzuri\" = Good, fine.",
        "explainFr": "« Nzuri » = Bien."
      },
      {
        "id": "sw-s1c5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Excuse me, sorry\" in Swahili?",
        "questionFr": "Comment dit-on « Excuse-moi, pardon » en swahili ?",
        "correctAnswer": "Samahani",
        "options": [
          "Habari za nyumbani?",
          "Pole",
          "Mama",
          "Samahani"
        ],
        "explain": "\"Samahani\" = excuse me, or sorry for a fault you made.",
        "explainFr": "« Samahani » = excuse-moi, ou pardon pour ta faute."
      },
      {
        "id": "sw-s1c5-q3",
        "type": "multiple-choice",
        "question": "What does \"Pole sana\" mean?",
        "questionFr": "Que veut dire « Pole sana » ?",
        "correctAnswer": "So sorry",
        "options": [
          "So sorry",
          "Parents",
          "How is the family?",
          "Sorry (for your trouble)"
        ],
        "correctAnswerFr": "Vraiment désolé",
        "optionsFr": [
          "Vraiment désolé",
          "Parents",
          "Comment va la famille ?",
          "Désolé (pour toi)"
        ],
        "explain": "\"Pole sana\" = So sorry.",
        "explainFr": "« Pole sana » = Vraiment désolé."
      },
      {
        "id": "sw-s1c5-q4",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Tafadhali, lete tende.\"",
        "questionFr": "Fais ce que dit Zawadi : « Tafadhali, lete tende. »",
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
        "explain": "\"Tende\" = dates: offered with coffee when an elder visits.",
        "explainFr": "« Tende » = dattes : offertes avec le café quand un ancien vient.",
        "act": {
          "scene": "obi",
          "line": "Tafadhali, lete tende.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1c5-q5",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Simama! Mzee amekuja.\"",
        "questionFr": "Fais ce que dit Zawadi : « Simama! Mzee amekuja. »",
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
        "explain": "\"Mzee amekuja\" = the elder has come: young people stand up.",
        "explainFr": "« Mzee amekuja » = l'ancien est arrivé : les jeunes se lèvent.",
        "act": {
          "scene": "obi",
          "line": "Simama! Mzee amekuja.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1c5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome (to many)\" in Swahili?",
        "questionFr": "Comment dit-on « Bienvenue (à plusieurs) » en swahili ?",
        "correctAnswer": "Karibuni",
        "options": [
          "Hamjambo?",
          "Karibuni",
          "Hatujambo",
          "Asanteni"
        ],
        "explain": "\"-ni\" at the end = to many people: karibu -> karibuni.",
        "explainFr": "« -ni » à la fin = à plusieurs : karibu -> karibuni."
      },
      {
        "id": "sw-s1c5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Fine, clean\" in Swahili?",
        "questionFr": "Comment dit-on « Nickel, propre » en swahili ?",
        "correctAnswer": "Safi",
        "options": [
          "Nzuri",
          "Habari gani?",
          "Safi",
          "Mambo?"
        ],
        "explain": "\"Safi\" = Fine, clean.",
        "explainFr": "« Safi » = Nickel, propre."
      },
      {
        "id": "sw-s1c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"How are things?\" in Swahili?",
        "questionFr": "Comment dit-on « Comment ça va ? » en swahili ?",
        "correctAnswer": "Habari gani?",
        "options": [
          "Je?",
          "Nzuri",
          "Poa",
          "Habari gani?"
        ],
        "explain": "\"Habari gani?\" = what news? It fits anyone.",
        "explainFr": "« Habari gani ? » = quelles nouvelles ? Ça convient à tout le monde."
      },
      {
        "id": "sw-s1c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Friend\" in Swahili?",
        "questionFr": "Comment dit-on « Ami » en swahili ?",
        "correctAnswer": "Rafiki",
        "options": [
          "Hatujambo",
          "Hamjambo?",
          "Asanteni",
          "Rafiki"
        ],
        "explain": "\"Rafiki\" = Friend.",
        "explainFr": "« Rafiki » = Ami."
      },
      {
        "id": "sw-s1c5-q10",
        "type": "multiple-choice",
        "question": "What does \"Marahaba\" mean?",
        "questionFr": "Que veut dire « Marahaba » ?",
        "correctAnswer": "Delighted (the elder's answer)",
        "options": [
          "Elder, sir",
          "Delighted (the elder's answer)",
          "My child",
          "Grandmother, lady"
        ],
        "correctAnswerFr": "Ravi (la réponse de l'ancien)",
        "optionsFr": [
          "Ancien, monsieur",
          "Ravi (la réponse de l'ancien)",
          "Mon enfant",
          "Grand-mère, madame"
        ],
        "explain": "\"Marahaba\" = the elder's answer to Shikamoo: delighted, welcome.",
        "explainFr": "« Marahaba » = la réponse de l'ancien à Shikamoo : ravi."
      },
      {
        "id": "sw-s1c5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"We are fine\" in Swahili?",
        "questionFr": "Comment dit-on « Nous allons bien » en swahili ?",
        "correctAnswer": "Hatujambo",
        "options": [
          "Kwa herini",
          "Hatujambo",
          "Asanteni",
          "Rafiki"
        ],
        "explain": "\"Hatujambo\" = we have no trouble: the group's answer.",
        "explainFr": "« Hatujambo » = nous n'avons pas de souci : la réponse du groupe."
      },
      {
        "id": "sw-s1c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry\" in Swahili?",
        "questionFr": "Comment dit-on « Vraiment désolé » en swahili ?",
        "correctAnswer": "Pole sana",
        "options": [
          "Pole sana",
          "Habari za nyumbani?",
          "Samahani",
          "Pole"
        ],
        "explain": "\"Pole sana\" = So sorry.",
        "explainFr": "« Pole sana » = Vraiment désolé."
      },
      {
        "id": "sw-s1c5-q13",
        "type": "multiple-choice",
        "question": "What does \"Kwa herini\" mean?",
        "questionFr": "Que veut dire « Kwa herini » ?",
        "correctAnswer": "Goodbye (to many)",
        "options": [
          "We are fine",
          "Goodbye (to many)",
          "Welcome (to many)",
          "Thank you (to many)"
        ],
        "correctAnswerFr": "Au revoir (à plusieurs)",
        "optionsFr": [
          "Nous allons bien",
          "Au revoir (à plusieurs)",
          "Bienvenue (à plusieurs)",
          "Merci (à plusieurs)"
        ],
        "explain": "\"Kwa herini\" = Goodbye (to many).",
        "explainFr": "« Kwa herini » = Au revoir (à plusieurs)."
      },
      {
        "id": "sw-s1c5-q14",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Mambo! Kaa hapa.\"",
        "questionFr": "Fais ce que dit Zawadi : « Mambo! Kaa hapa. »",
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
        "explain": "Friends on the baraza: sit with them.",
        "explainFr": "Des amis sur le baraza : assieds-toi avec eux.",
        "act": {
          "scene": "obi",
          "line": "Mambo! Kaa hapa.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Good, fine\" in Swahili?",
        "questionFr": "Comment dit-on « Bien » en swahili ?",
        "correctAnswer": "Nzuri",
        "options": [
          "Nzuri",
          "Poa",
          "Je?",
          "Safi"
        ],
        "explain": "\"Nzuri\" = Good, fine.",
        "explainFr": "« Nzuri » = Bien."
      },
      {
        "id": "sw-s1c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Swahili?",
        "questionFr": "Comment dit-on « Mon enfant » en swahili ?",
        "correctAnswer": "Mwanangu",
        "options": [
          "Babu",
          "Mzee",
          "Bibi",
          "Mwanangu"
        ],
        "explain": "\"Mwana\" = child, \"-ngu\" = my.",
        "explainFr": "« Mwana » = enfant, « -ngu » = mon."
      },
      {
        "id": "sw-s1c5-q17",
        "type": "type-answer",
        "question": "Type \"So sorry\" in Swahili",
        "questionFr": "Écris « Vraiment désolé » en swahili",
        "correctAnswer": "Pole sana",
        "explain": "\"Pole sana\" = So sorry.",
        "explainFr": "« Pole sana » = Vraiment désolé."
      },
      {
        "id": "sw-s1c5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings (to an elder)\" in Swahili?",
        "questionFr": "Comment dit-on « Mes respects (à un ancien) » en swahili ?",
        "correctAnswer": "Shikamoo",
        "options": [
          "Marahaba",
          "Shikamoo",
          "Mzee",
          "Bibi"
        ],
        "explain": "\"Shikamoo\" = the respectful greeting to an older person (\"I hold your feet\").",
        "explainFr": "« Shikamoo » = la salutation respectueuse à une personne plus âgée (« je tiens tes pieds »)."
      },
      {
        "id": "sw-s1c5-q19",
        "type": "type-answer",
        "question": "Type \"Greetings (to an elder)\" in Swahili",
        "questionFr": "Écris « Mes respects (à un ancien) » en swahili",
        "correctAnswer": "Shikamoo",
        "explain": "\"Shikamoo\" = the respectful greeting to an older person (\"I hold your feet\").",
        "explainFr": "« Shikamoo » = la salutation respectueuse à une personne plus âgée (« je tiens tes pieds »)."
      },
      {
        "id": "sw-s1c5-q20",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Peleka maji kwa Mama.\"",
        "questionFr": "Fais ce que dit Zawadi : « Peleka maji kwa Mama. »",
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
        "explain": "\"Peleka ... kwa Mama\" = take ... to Mother.",
        "explainFr": "« Peleka ... kwa Mama » = apporte ... à Maman.",
        "act": {
          "scene": "obi",
          "line": "Peleka maji kwa Mama.",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "sw-s1c-6",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Hodi! A visit to Mzee Bakari",
    "titleFr": "Hodi ! Une visite chez Mzee Bakari",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1c6-q1",
        "type": "multiple-choice",
        "question": "A visit to Mzee Bakari. You reach his carved door. What do you say?",
        "questionFr": "Une visite chez Mzee Bakari. Tu arrives à sa porte sculptée. Que dis-tu ?",
        "correctAnswer": "Hodi!",
        "options": [
          "Hodi!",
          "Mambo!",
          "Kwa heri!",
          "Poa!"
        ],
        "explain": "\"Hodi!\" = may I come in? The answer from inside: \"Karibu!\"",
        "explainFr": "« Hodi ! » = je peux entrer ? On répond de l'intérieur : « Karibu ! »",
        "talk": {
          "who": "elder",
          "line": "Karibu!",
          "wave": true
        }
      },
      {
        "id": "sw-s1c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Mzee\" mean?",
        "questionFr": "Que veut dire « Mzee » ?",
        "correctAnswer": "Elder, sir",
        "options": [
          "Elder, sir",
          "Greetings (to an elder)",
          "Delighted (the elder's answer)",
          "Grandfather"
        ],
        "correctAnswerFr": "Ancien, monsieur",
        "optionsFr": [
          "Ancien, monsieur",
          "Mes respects (à un ancien)",
          "Ravi (la réponse de l'ancien)",
          "Grand-père"
        ],
        "explain": "\"Mzee\" = Elder, sir.",
        "explainFr": "« Mzee » = Ancien, monsieur."
      },
      {
        "id": "sw-s1c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Rafiki\" mean?",
        "questionFr": "Que veut dire « Rafiki » ?",
        "correctAnswer": "Friend",
        "options": [
          "Friend",
          "Welcome (to many)",
          "How are you all?",
          "Goodbye (to many)"
        ],
        "correctAnswerFr": "Ami",
        "optionsFr": [
          "Ami",
          "Bienvenue (à plusieurs)",
          "Comment allez-vous ?",
          "Au revoir (à plusieurs)"
        ],
        "explain": "\"Rafiki\" = Friend.",
        "explainFr": "« Rafiki » = Ami."
      },
      {
        "id": "sw-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Njoo hapa, mwanangu.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Njoo hapa, mwanangu. »",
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
          "line": "Njoo hapa, mwanangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-s1c6-q5",
        "type": "type-answer",
        "question": "Type \"Greetings (to an elder)\" in Swahili",
        "questionFr": "Écris « Mes respects (à un ancien) » en swahili",
        "correctAnswer": "Shikamoo",
        "explain": "\"Shikamoo\" = the respectful greeting to an older person (\"I hold your feet\").",
        "explainFr": "« Shikamoo » = la salutation respectueuse à une personne plus âgée (« je tiens tes pieds »)."
      },
      {
        "id": "sw-s1c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Pole sana\" mean?",
        "questionFr": "Que veut dire « Pole sana » ?",
        "correctAnswer": "So sorry",
        "options": [
          "So sorry",
          "Parents",
          "How is the family?",
          "Sorry (for your trouble)"
        ],
        "correctAnswerFr": "Vraiment désolé",
        "optionsFr": [
          "Vraiment désolé",
          "Parents",
          "Comment va la famille ?",
          "Désolé (pour toi)"
        ],
        "explain": "\"Pole sana\" = So sorry.",
        "explainFr": "« Pole sana » = Vraiment désolé."
      },
      {
        "id": "sw-s1c6-q7",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Kaa.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Kaa. »",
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
          "line": "Kaa.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-s1c6-q8",
        "type": "multiple-choice",
        "question": "What does \"Nzuri\" mean?",
        "questionFr": "Que veut dire « Nzuri » ?",
        "correctAnswer": "Good, fine",
        "options": [
          "And? (asking back)",
          "Fine, clean",
          "How are things?",
          "Good, fine"
        ],
        "correctAnswerFr": "Bien",
        "optionsFr": [
          "Et ? (en retour)",
          "Nickel, propre",
          "Comment ça va ?",
          "Bien"
        ],
        "explain": "\"Nzuri\" = Good, fine.",
        "explainFr": "« Nzuri » = Bien."
      },
      {
        "id": "sw-s1c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry\" in Swahili?",
        "questionFr": "Comment dit-on « Vraiment désolé » en swahili ?",
        "correctAnswer": "Pole sana",
        "options": [
          "Pole sana",
          "Habari za nyumbani?",
          "Samahani",
          "Pole"
        ],
        "explain": "\"Pole sana\" = So sorry.",
        "explainFr": "« Pole sana » = Vraiment désolé."
      },
      {
        "id": "sw-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Tafadhali, lete tende kwa Mzee.\"",
        "questionFr": "Fais ce que dit Zawadi : « Tafadhali, lete tende kwa Mzee. »",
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
        "explain": "Dates for the elder: welcome and respect.",
        "explainFr": "Des dattes pour l'ancien : accueil et respect.",
        "act": {
          "scene": "obi",
          "line": "Tafadhali, lete tende kwa Mzee.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1c6-q11",
        "type": "type-answer",
        "question": "Answer Zawadi for the whole group: we are fine.",
        "questionFr": "Réponds à Zawadi pour tout le groupe : nous allons bien.",
        "correctAnswer": "Hatujambo"
      },
      {
        "id": "sw-s1c6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Grandmother, lady\" in Swahili?",
        "questionFr": "Comment dit-on « Grand-mère, madame » en swahili ?",
        "correctAnswer": "Bibi",
        "options": [
          "Mzee",
          "Mwanangu",
          "Babu",
          "Bibi"
        ],
        "explain": "\"Bibi\" = Grandmother, lady.",
        "explainFr": "« Bibi » = Grand-mère, madame."
      },
      {
        "id": "sw-s1c6-q13",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Lete maji.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Lete maji. »",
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
          "line": "Lete maji.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-s1c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Bibi\" mean?",
        "questionFr": "Que veut dire « Bibi » ?",
        "correctAnswer": "Grandmother, lady",
        "options": [
          "Elder, sir",
          "Grandmother, lady",
          "Delighted (the elder's answer)",
          "My child"
        ],
        "correctAnswerFr": "Grand-mère, madame",
        "optionsFr": [
          "Ancien, monsieur",
          "Grand-mère, madame",
          "Ravi (la réponse de l'ancien)",
          "Mon enfant"
        ],
        "explain": "\"Bibi\" = Grandmother, lady.",
        "explainFr": "« Bibi » = Grand-mère, madame."
      },
      {
        "id": "sw-s1c6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Excuse me, sorry\" in Swahili?",
        "questionFr": "Comment dit-on « Excuse-moi, pardon » en swahili ?",
        "correctAnswer": "Samahani",
        "options": [
          "Habari za nyumbani?",
          "Pole",
          "Mama",
          "Samahani"
        ],
        "explain": "\"Samahani\" = excuse me, or sorry for a fault you made.",
        "explainFr": "« Samahani » = excuse-moi, ou pardon pour ta faute."
      },
      {
        "id": "sw-s1c6-q16",
        "type": "multiple-choice",
        "question": "What does \"Mama\" mean?",
        "questionFr": "Que veut dire « Mama » ?",
        "correctAnswer": "Mother",
        "options": [
          "Sorry (for your trouble)",
          "Father",
          "So sorry",
          "Mother"
        ],
        "correctAnswerFr": "Mère",
        "optionsFr": [
          "Désolé (pour toi)",
          "Père",
          "Vraiment désolé",
          "Mère"
        ],
        "explain": "\"Mama\" = Mother.",
        "explainFr": "« Mama » = Mère."
      },
      {
        "id": "sw-s1c6-q17",
        "type": "multiple-choice",
        "question": "Time to go. What do you say to the elder?",
        "questionFr": "C'est l'heure de partir. Que dis-tu à l'ancien ?",
        "correctAnswer": "Kwa heri, Mzee",
        "options": [
          "Kwa heri, Mzee",
          "Poa",
          "Mambo",
          "Hodi"
        ],
        "talk": {
          "who": "elder",
          "line": "Kwa heri, mwanangu.",
          "wave": true
        }
      },
      {
        "id": "sw-s1c6-q18",
        "type": "type-answer",
        "question": "Type \"Sorry (for your trouble)\" in Swahili",
        "questionFr": "Écris « Désolé (pour toi) » en swahili",
        "correctAnswer": "Pole",
        "explain": "\"Pole\" = I feel for you: when someone is hurt, tired or sad. It is not \"I did it\".",
        "explainFr": "« Pole » = je compatis : quand quelqu'un a mal, est fatigué ou triste. Ce n'est pas « c'est ma faute »."
      },
      {
        "id": "sw-s1c6-q19",
        "type": "multiple-choice",
        "question": "What does \"Habari za nyumbani?\" mean?",
        "questionFr": "Que veut dire « Habari za nyumbani? » ?",
        "correctAnswer": "How is the family?",
        "options": [
          "Parents",
          "How is the family?",
          "Sorry (for your trouble)",
          "So sorry"
        ],
        "correctAnswerFr": "Comment va la famille ?",
        "optionsFr": [
          "Parents",
          "Comment va la famille ?",
          "Désolé (pour toi)",
          "Vraiment désolé"
        ],
        "explain": "\"Habari za nyumbani?\" = news of home?",
        "explainFr": "« Habari za nyumbani ? » = des nouvelles de la maison ?"
      },
      {
        "id": "sw-s1c6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings (to an elder)\" in Swahili?",
        "questionFr": "Comment dit-on « Mes respects (à un ancien) » en swahili ?",
        "correctAnswer": "Shikamoo",
        "options": [
          "Marahaba",
          "Shikamoo",
          "Mzee",
          "Bibi"
        ],
        "explain": "\"Shikamoo\" = the respectful greeting to an older person (\"I hold your feet\").",
        "explainFr": "« Shikamoo » = la salutation respectueuse à une personne plus âgée (« je tiens tes pieds »)."
      }
    ]
  },
  {
    "id": "sw-s1c-7",
    "stageId": "swahili-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Mtihani wa adabu: the elder's respect test",
    "titleFr": "Mtihani wa adabu : l'épreuve du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-s1c7-q1",
        "type": "multiple-choice",
        "question": "The elder's respect test. He walks in while you sit. What do you do first?",
        "questionFr": "L'épreuve du respect. L'ancien entre alors que tu es assis. Que fais-tu d'abord ?",
        "correctAnswer": "Stand up and say Shikamoo",
        "options": [
          "Stand up and say Shikamoo",
          "Stay seated",
          "Say Mambo",
          "Wave from far"
        ],
        "correctAnswerFr": "Me lever et dire Shikamoo",
        "optionsFr": [
          "Me lever et dire Shikamoo",
          "Rester assis",
          "Dire Mambo",
          "Faire signe de loin"
        ],
        "talk": {
          "who": "elder",
          "line": "Marahaba!",
          "wave": true
        }
      },
      {
        "id": "sw-s1c7-m1",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Kaa.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Kaa. »",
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
          "line": "Kaa.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-s1c7-m2",
        "type": "multiple-choice",
        "question": "Who do you greet with \"Shikamoo\"?",
        "questionFr": "Qui salues-tu avec « Shikamoo » ?",
        "correctAnswer": "Someone older than you",
        "options": [
          "Someone older than you",
          "A small child",
          "Your best friend",
          "Nobody, it is rude"
        ],
        "correctAnswerFr": "Quelqu'un de plus âgé que toi",
        "optionsFr": [
          "Quelqu'un de plus âgé que toi",
          "Un petit enfant",
          "Ton meilleur ami",
          "Personne, c'est impoli"
        ]
      },
      {
        "id": "sw-s1c7-m3",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Tafadhali, lete tende kwa Mzee.\"",
        "questionFr": "Fais ce que dit Zawadi : « Tafadhali, lete tende kwa Mzee. »",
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
        "explain": "Dates for the elder: welcome and respect.",
        "explainFr": "Des dattes pour l'ancien : accueil et respect.",
        "act": {
          "scene": "obi",
          "line": "Tafadhali, lete tende kwa Mzee.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-s1c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Excuse me, sorry\" in Swahili?",
        "questionFr": "Comment dit-on « Excuse-moi, pardon » en swahili ?",
        "correctAnswer": "Samahani",
        "options": [
          "Habari za nyumbani?",
          "Pole",
          "Mama",
          "Samahani"
        ],
        "explain": "\"Samahani\" = excuse me, or sorry for a fault you made.",
        "explainFr": "« Samahani » = excuse-moi, ou pardon pour ta faute."
      },
      {
        "id": "sw-s1c7-m5",
        "type": "multiple-choice",
        "question": "What does \"Kwa herini\" mean?",
        "questionFr": "Que veut dire « Kwa herini » ?",
        "correctAnswer": "Goodbye (to many)",
        "options": [
          "We are fine",
          "Goodbye (to many)",
          "Welcome (to many)",
          "Thank you (to many)"
        ],
        "correctAnswerFr": "Au revoir (à plusieurs)",
        "optionsFr": [
          "Nous allons bien",
          "Au revoir (à plusieurs)",
          "Bienvenue (à plusieurs)",
          "Merci (à plusieurs)"
        ],
        "explain": "\"Kwa herini\" = Goodbye (to many).",
        "explainFr": "« Kwa herini » = Au revoir (à plusieurs)."
      },
      {
        "id": "sw-s1c7-m6",
        "type": "multiple-choice",
        "question": "What does \"Shikamoo\" mean?",
        "questionFr": "Que veut dire « Shikamoo » ?",
        "correctAnswer": "Greetings (to an elder)",
        "options": [
          "My child",
          "Grandmother, lady",
          "Greetings (to an elder)",
          "Elder, sir"
        ],
        "correctAnswerFr": "Mes respects (à un ancien)",
        "optionsFr": [
          "Mon enfant",
          "Grand-mère, madame",
          "Mes respects (à un ancien)",
          "Ancien, monsieur"
        ],
        "explain": "\"Shikamoo\" = the respectful greeting to an older person (\"I hold your feet\").",
        "explainFr": "« Shikamoo » = la salutation respectueuse à une personne plus âgée (« je tiens tes pieds »)."
      },
      {
        "id": "sw-s1c7-m7",
        "type": "type-answer",
        "question": "Type \"Greetings (to an elder)\" in Swahili",
        "questionFr": "Écris « Mes respects (à un ancien) » en swahili",
        "correctAnswer": "Shikamoo",
        "explain": "\"Shikamoo\" = the respectful greeting to an older person (\"I hold your feet\").",
        "explainFr": "« Shikamoo » = la salutation respectueuse à une personne plus âgée (« je tiens tes pieds »)."
      },
      {
        "id": "sw-s1c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings (to an elder)\" in Swahili?",
        "questionFr": "Comment dit-on « Mes respects (à un ancien) » en swahili ?",
        "correctAnswer": "Shikamoo",
        "options": [
          "Marahaba",
          "Shikamoo",
          "Mzee",
          "Bibi"
        ],
        "explain": "\"Shikamoo\" = the respectful greeting to an older person (\"I hold your feet\").",
        "explainFr": "« Shikamoo » = la salutation respectueuse à une personne plus âgée (« je tiens tes pieds »)."
      },
      {
        "id": "sw-s1c7-m9",
        "type": "type-answer",
        "question": "Type \"How are you all?\" in Swahili",
        "questionFr": "Écris « Comment allez-vous ? » en swahili",
        "correctAnswer": "Hamjambo",
        "explain": "\"Hamjambo?\" = are you all without trouble? (to a group)",
        "explainFr": "« Hamjambo ? » = vous n'avez pas de souci ? (à un groupe)"
      },
      {
        "id": "sw-s1c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"How is the family?\" in Swahili?",
        "questionFr": "Comment dit-on « Comment va la famille ? » en swahili ?",
        "correctAnswer": "Habari za nyumbani?",
        "options": [
          "Mama",
          "Habari za nyumbani?",
          "Wazazi",
          "Samahani"
        ],
        "explain": "\"Habari za nyumbani?\" = news of home?",
        "explainFr": "« Habari za nyumbani ? » = des nouvelles de la maison ?"
      },
      {
        "id": "sw-s1c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Safi\" mean?",
        "questionFr": "Que veut dire « Safi » ?",
        "correctAnswer": "Fine, clean",
        "options": [
          "How are things?",
          "Fine, clean",
          "What's up?",
          "And? (asking back)"
        ],
        "correctAnswerFr": "Nickel, propre",
        "optionsFr": [
          "Comment ça va ?",
          "Nickel, propre",
          "Quoi de neuf ?",
          "Et ? (en retour)"
        ],
        "explain": "\"Safi\" = Fine, clean.",
        "explainFr": "« Safi » = Nickel, propre."
      },
      {
        "id": "sw-s1c7-m12",
        "type": "multiple-choice",
        "question": "What does \"Karibuni\" mean?",
        "questionFr": "Que veut dire « Karibuni » ?",
        "correctAnswer": "Welcome (to many)",
        "options": [
          "We are fine",
          "Welcome (to many)",
          "Goodbye (to many)",
          "How are you all?"
        ],
        "correctAnswerFr": "Bienvenue (à plusieurs)",
        "optionsFr": [
          "Nous allons bien",
          "Bienvenue (à plusieurs)",
          "Au revoir (à plusieurs)",
          "Comment allez-vous ?"
        ],
        "explain": "\"-ni\" at the end = to many people: karibu -> karibuni.",
        "explainFr": "« -ni » à la fin = à plusieurs : karibu -> karibuni."
      },
      {
        "id": "sw-s1c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"So sorry\" in Swahili?",
        "questionFr": "Comment dit-on « Vraiment désolé » en swahili ?",
        "correctAnswer": "Pole sana",
        "options": [
          "Pole sana",
          "Habari za nyumbani?",
          "Samahani",
          "Pole"
        ],
        "explain": "\"Pole sana\" = So sorry.",
        "explainFr": "« Pole sana » = Vraiment désolé."
      },
      {
        "id": "sw-s1c7-m14",
        "type": "multiple-choice",
        "question": "What does \"Poa\" mean?",
        "questionFr": "Que veut dire « Poa » ?",
        "correctAnswer": "Cool, fine",
        "options": [
          "Fine, clean",
          "And? (asking back)",
          "Good, fine",
          "Cool, fine"
        ],
        "correctAnswerFr": "Cool, ça va",
        "optionsFr": [
          "Nickel, propre",
          "Et ? (en retour)",
          "Bien",
          "Cool, ça va"
        ],
        "explain": "\"Poa\" = cool: the answer to Mambo.",
        "explainFr": "« Poa » = cool : la réponse à Mambo."
      },
      {
        "id": "sw-s1c7-m15",
        "type": "multiple-choice",
        "question": "What does \"Wazazi\" mean?",
        "questionFr": "Que veut dire « Wazazi » ?",
        "correctAnswer": "Parents",
        "options": [
          "How is the family?",
          "Parents",
          "Mother",
          "Father"
        ],
        "correctAnswerFr": "Parents",
        "optionsFr": [
          "Comment va la famille ?",
          "Parents",
          "Mère",
          "Père"
        ],
        "explain": "\"Wazazi\" = Parents.",
        "explainFr": "« Wazazi » = Parents."
      },
      {
        "id": "sw-s1c7-m16",
        "type": "multiple-choice",
        "question": "What does \"Rafiki\" mean?",
        "questionFr": "Que veut dire « Rafiki » ?",
        "correctAnswer": "Friend",
        "options": [
          "Friend",
          "Welcome (to many)",
          "How are you all?",
          "Goodbye (to many)"
        ],
        "correctAnswerFr": "Ami",
        "optionsFr": [
          "Ami",
          "Bienvenue (à plusieurs)",
          "Comment allez-vous ?",
          "Au revoir (à plusieurs)"
        ],
        "explain": "\"Rafiki\" = Friend.",
        "explainFr": "« Rafiki » = Ami."
      },
      {
        "id": "sw-s1c7-m17",
        "type": "type-answer",
        "question": "Type \"Fine, clean\" in Swahili",
        "questionFr": "Écris « Nickel, propre » en swahili",
        "correctAnswer": "Safi",
        "explain": "\"Safi\" = Fine, clean.",
        "explainFr": "« Safi » = Nickel, propre."
      },
      {
        "id": "sw-s1c7-m18",
        "type": "type-answer",
        "question": "Hamisi asks \"Mambo?\" Answer like a friend.",
        "questionFr": "Hamisi demande « Mambo ? » Réponds comme un ami.",
        "correctAnswer": "Poa",
        "acceptedAnswers": [
          "Safi"
        ]
      },
      {
        "id": "sw-s1c7-q20",
        "type": "multiple-choice",
        "question": "The elder smiles. What is \"mtoto mwenye adabu\"?",
        "questionFr": "L'ancien sourit. Qu'est-ce qu'un « mtoto mwenye adabu » ?",
        "correctAnswer": "A well-mannered child",
        "options": [
          "A well-mannered child",
          "A market trader",
          "A drummer",
          "A fisherman"
        ],
        "correctAnswerFr": "Un enfant bien élevé",
        "optionsFr": [
          "Un enfant bien élevé",
          "Un commerçant",
          "Un tambourineur",
          "Un pêcheur"
        ],
        "explain": "\"Mtoto\" = child, \"mwenye adabu\" = with good manners. That is you now!",
        "explainFr": "« Mtoto » = enfant, « mwenye adabu » = qui a de bonnes manières. C'est toi maintenant !",
        "talk": {
          "who": "elder",
          "line": "Wewe ni mtoto mwenye adabu!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // >>> stage-2 (art/lessons/swahili_stage2.py)
  {
    "id": "sw-k2a-1",
    "stageId": "swahili-stage-2",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Hodi! Karibu ndani: at the elder's door",
    "titleFr": "Hodi ! Karibu ndani : à la porte de l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2a1-q1",
        "type": "multiple-choice",
        "question": "You knock at Mzee Bakari's carved door. What do you call out?",
        "questionFr": "Tu frappes à la porte sculptée de Mzee Bakari. Que cries-tu ?",
        "correctAnswer": "Hodi!",
        "options": [
          "Hodi!",
          "Kwa heri!",
          "Mambo!",
          "Usiku mwema!"
        ],
        "talk": {
          "who": "elder",
          "line": "Karibu! Karibu ndani!",
          "wave": true,
          "reply": "Asante, Mzee!"
        }
      },
      {
        "id": "sw-k2a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Hodi\" mean?",
        "questionFr": "Que veut dire « Hodi » ?",
        "correctAnswer": "May I come in?",
        "options": [
          "May I come in?",
          "Sit down (politely)",
          "Make yourself comfortable",
          "Welcome inside"
        ],
        "correctAnswerFr": "Je peux entrer ?",
        "optionsFr": [
          "Je peux entrer ?",
          "Assieds-toi (poliment)",
          "Mets-toi à l'aise",
          "Bienvenue, entre"
        ],
        "explain": "\"Hodi!\" = may I come in? You call it at the door; the answer is \"Karibu!\"",
        "explainFr": "« Hodi ! » = je peux entrer ? On le dit à la porte ; la réponse est « Karibu ! »"
      },
      {
        "id": "sw-k2a1-q3",
        "type": "multiple-choice",
        "question": "What does \"Karibu ndani\" mean?",
        "questionFr": "Que veut dire « Karibu ndani » ?",
        "correctAnswer": "Welcome inside",
        "options": [
          "May I come in?",
          "Guest",
          "Welcome inside",
          "Sit down (politely)"
        ],
        "correctAnswerFr": "Bienvenue, entre",
        "optionsFr": [
          "Je peux entrer ?",
          "Invité",
          "Bienvenue, entre",
          "Assieds-toi (poliment)"
        ],
        "explain": "\"Ndani\" = inside: come in.",
        "explainFr": "« Ndani » = dedans : entre."
      },
      {
        "id": "sw-k2a1-q4",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Karibu ndani. Kaa kitako.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Karibu ndani. Kaa kitako. »",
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
        "explain": "The elder welcomes you in and asks you to sit.",
        "explainFr": "L'ancien t'accueille et te demande de t'asseoir.",
        "act": {
          "scene": "obi",
          "line": "Karibu ndani. Kaa kitako.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2a1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ingia\" mean?",
        "questionFr": "Que veut dire « Ingia » ?",
        "correctAnswer": "Enter",
        "options": [
          "Enter",
          "Guest",
          "Carved door",
          "Sit down (politely)"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Entre",
          "Invité",
          "Porte sculptée",
          "Assieds-toi (poliment)"
        ],
        "explain": "\"Ingia\" = Enter.",
        "explainFr": "« Ingia » = Entre."
      },
      {
        "id": "sw-k2a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Starehe\" mean?",
        "questionFr": "Que veut dire « Starehe » ?",
        "correctAnswer": "Make yourself comfortable",
        "options": [
          "Welcome inside",
          "Guest",
          "Make yourself comfortable",
          "Enter"
        ],
        "correctAnswerFr": "Mets-toi à l'aise",
        "optionsFr": [
          "Bienvenue, entre",
          "Invité",
          "Mets-toi à l'aise",
          "Entre"
        ],
        "explain": "\"Starehe\" = comfort: the host says it so the guest relaxes.",
        "explainFr": "« Starehe » = confort : l'hôte le dit pour que l'invité se détende."
      },
      {
        "id": "sw-k2a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Mgeni\" mean?",
        "questionFr": "Que veut dire « Mgeni » ?",
        "correctAnswer": "Guest",
        "options": [
          "Guest",
          "Welcome inside",
          "Make yourself comfortable",
          "Enter"
        ],
        "correctAnswerFr": "Invité",
        "optionsFr": [
          "Invité",
          "Bienvenue, entre",
          "Mets-toi à l'aise",
          "Entre"
        ],
        "explain": "\"Mgeni\" = Guest.",
        "explainFr": "« Mgeni » = Invité."
      },
      {
        "id": "sw-k2a1-q8",
        "type": "multiple-choice",
        "question": "Mzee Bakari says \"Starehe, mgeni wangu.\" What does he want?",
        "questionFr": "Mzee Bakari dit « Starehe, mgeni wangu. » Que veut-il ?",
        "correctAnswer": "You to feel at home",
        "options": [
          "You to feel at home",
          "You to leave",
          "You to pay",
          "You to cook"
        ],
        "correctAnswerFr": "Que tu te sentes chez toi",
        "optionsFr": [
          "Que tu te sentes chez toi",
          "Que tu partes",
          "Que tu paies",
          "Que tu cuisines"
        ],
        "talk": {
          "who": "elder",
          "line": "Starehe, mgeni wangu.",
          "reply": "Asante!"
        }
      },
      {
        "id": "sw-k2a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Kaa kitako\" mean?",
        "questionFr": "Que veut dire « Kaa kitako » ?",
        "correctAnswer": "Sit down (politely)",
        "options": [
          "Enter",
          "Sit down (politely)",
          "Make yourself comfortable",
          "May I come in?"
        ],
        "correctAnswerFr": "Assieds-toi (poliment)",
        "optionsFr": [
          "Entre",
          "Assieds-toi (poliment)",
          "Mets-toi à l'aise",
          "Je peux entrer ?"
        ],
        "explain": "\"Kaa kitako\" = sit down: a soft, polite way to say it.",
        "explainFr": "« Kaa kitako » = assieds-toi : une façon douce et polie."
      },
      {
        "id": "sw-k2a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Mlango wa kuchonga\" mean?",
        "questionFr": "Que veut dire « Mlango wa kuchonga » ?",
        "correctAnswer": "Carved door",
        "options": [
          "May I come in?",
          "Enter",
          "Carved door",
          "Welcome inside"
        ],
        "correctAnswerFr": "Porte sculptée",
        "optionsFr": [
          "Je peux entrer ?",
          "Entre",
          "Porte sculptée",
          "Bienvenue, entre"
        ],
        "explain": "\"Kuchonga\" = to carve: the heavy carved doors of the Swahili coast.",
        "explainFr": "« Kuchonga » = sculpter : les lourdes portes sculptées de la côte swahili."
      },
      {
        "id": "sw-k2a1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Carved door\" in Swahili?",
        "questionFr": "Comment dit-on « Porte sculptée » en swahili ?",
        "correctAnswer": "Mlango wa kuchonga",
        "options": [
          "Mlango wa kuchonga",
          "Karibu ndani",
          "Starehe",
          "Ingia"
        ],
        "explain": "\"Kuchonga\" = to carve: the heavy carved doors of the Swahili coast.",
        "explainFr": "« Kuchonga » = sculpter : les lourdes portes sculptées de la côte swahili."
      },
      {
        "id": "sw-k2a1-q12",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Njoo hapa, mgeni.\"",
        "questionFr": "Fais ce que dit Zawadi : « Njoo hapa, mgeni. »",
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
        "explain": "Zawadi calls the guest over: you!",
        "explainFr": "Zawadi appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "Njoo hapa, mgeni.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Make yourself comfortable\" in Swahili?",
        "questionFr": "Comment dit-on « Mets-toi à l'aise » en swahili ?",
        "correctAnswer": "Starehe",
        "options": [
          "Mlango wa kuchonga",
          "Karibu ndani",
          "Hodi",
          "Starehe"
        ],
        "explain": "\"Starehe\" = comfort: the host says it so the guest relaxes.",
        "explainFr": "« Starehe » = confort : l'hôte le dit pour que l'invité se détende."
      },
      {
        "id": "sw-k2a1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Guest\" in Swahili?",
        "questionFr": "Comment dit-on « Invité » en swahili ?",
        "correctAnswer": "Mgeni",
        "options": [
          "Hodi",
          "Ingia",
          "Starehe",
          "Mgeni"
        ],
        "explain": "\"Mgeni\" = Guest.",
        "explainFr": "« Mgeni » = Invité."
      },
      {
        "id": "sw-k2a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Enter\" in Swahili?",
        "questionFr": "Comment dit-on « Entre » en swahili ?",
        "correctAnswer": "Ingia",
        "options": [
          "Kaa kitako",
          "Starehe",
          "Ingia",
          "Hodi"
        ],
        "explain": "\"Ingia\" = Enter.",
        "explainFr": "« Ingia » = Entre."
      },
      {
        "id": "sw-k2a1-q16",
        "type": "multiple-choice",
        "question": "Why is the door of Mzee Bakari's house carved?",
        "questionFr": "Pourquoi la porte de Mzee Bakari est-elle sculptée ?",
        "correctAnswer": "It shows the family's pride",
        "options": [
          "It shows the family's pride",
          "To keep out rain",
          "It is a shop sign",
          "For the cows"
        ],
        "correctAnswerFr": "Elle montre la fierté de la famille",
        "optionsFr": [
          "Elle montre la fierté de la famille",
          "Pour la pluie",
          "C'est une enseigne",
          "Pour les vaches"
        ],
        "explain": "On the Swahili coast (Lamu, Zanzibar) the carved door with brass studs is the face of the house: it shows the family and their history.",
        "explainFr": "Sur la côte swahili (Lamu, Zanzibar), la porte sculptée aux clous de cuivre est le visage de la maison."
      },
      {
        "id": "sw-k2a1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome inside\" in Swahili?",
        "questionFr": "Comment dit-on « Bienvenue, entre » en swahili ?",
        "correctAnswer": "Karibu ndani",
        "options": [
          "Mlango wa kuchonga",
          "Karibu ndani",
          "Mgeni",
          "Starehe"
        ],
        "explain": "\"Ndani\" = inside: come in.",
        "explainFr": "« Ndani » = dedans : entre."
      },
      {
        "id": "sw-k2a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"May I come in?\" in Swahili?",
        "questionFr": "Comment dit-on « Je peux entrer ? » en swahili ?",
        "correctAnswer": "Hodi",
        "options": [
          "Mgeni",
          "Karibu ndani",
          "Starehe",
          "Hodi"
        ],
        "explain": "\"Hodi!\" = may I come in? You call it at the door; the answer is \"Karibu!\"",
        "explainFr": "« Hodi ! » = je peux entrer ? On le dit à la porte ; la réponse est « Karibu ! »"
      },
      {
        "id": "sw-k2a1-q19",
        "type": "type-answer",
        "question": "You are at the door. Ask to come in.",
        "questionFr": "Tu es à la porte. Demande à entrer.",
        "correctAnswer": "Hodi"
      },
      {
        "id": "sw-k2a1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (politely)\" in Swahili?",
        "questionFr": "Comment dit-on « Assieds-toi (poliment) » en swahili ?",
        "correctAnswer": "Kaa kitako",
        "options": [
          "Kaa kitako",
          "Mlango wa kuchonga",
          "Hodi",
          "Karibu ndani"
        ],
        "explain": "\"Kaa kitako\" = sit down: a soft, polite way to say it.",
        "explainFr": "« Kaa kitako » = assieds-toi : une façon douce et polie."
      }
    ]
  },
  {
    "id": "sw-k2a-2",
    "stageId": "swahili-stage-2",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Naomba, asante: asking and thanking",
    "titleFr": "Naomba, asante : demander et remercier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2a2-q1",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Naomba maji, mwanangu.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Naomba maji, mwanangu. »",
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
        "explain": "\"Naomba maji\" = may I have water: the elder asks politely.",
        "explainFr": "« Naomba maji » = puis-je avoir de l'eau : l'ancien demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Naomba maji, mwanangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Naomba maji\" mean?",
        "questionFr": "Que veut dire « Naomba maji » ?",
        "correctAnswer": "May I have water?",
        "options": [
          "May I have water?",
          "Thanks, gratitude",
          "Thank you very much",
          "It's nothing"
        ],
        "correctAnswerFr": "Puis-je avoir de l'eau ?",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "Remerciements",
          "Merci beaucoup",
          "Ce n'est rien"
        ],
        "explain": "\"Naomba\" = I ask for, may I have: a polite way to ask.",
        "explainFr": "« Naomba » = je demande, puis-je avoir : une façon polie."
      },
      {
        "id": "sw-k2a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Asante sana\" mean?",
        "questionFr": "Que veut dire « Asante sana » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "May I have water?",
          "Thank you very much",
          "Sweet potato",
          "Thanks, gratitude"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "Merci beaucoup",
          "Patate douce",
          "Remerciements"
        ],
        "explain": "\"Asante sana\" = Thank you very much.",
        "explainFr": "« Asante sana » = Merci beaucoup."
      },
      {
        "id": "sw-k2a2-q4",
        "type": "multiple-choice",
        "question": "What does \"Si kitu\" mean?",
        "questionFr": "Que veut dire « Si kitu » ?",
        "correctAnswer": "It's nothing",
        "options": [
          "It's nothing",
          "Take",
          "Sweet potato",
          "May I have water?"
        ],
        "correctAnswerFr": "Ce n'est rien",
        "optionsFr": [
          "Ce n'est rien",
          "Prends",
          "Patate douce",
          "Puis-je avoir de l'eau ?"
        ],
        "explain": "\"Si kitu\" = it is nothing: another answer to \"Asante\".",
        "explainFr": "« Si kitu » = ce n'est rien : une autre réponse à « Asante »."
      },
      {
        "id": "sw-k2a2-q5",
        "type": "multiple-choice",
        "question": "You give Zawadi water. She says \"Asante sana!\" What do you answer?",
        "questionFr": "Tu donnes de l'eau à Zawadi. Elle dit « Asante sana ! » Que réponds-tu ?",
        "correctAnswer": "Karibu",
        "options": [
          "Karibu",
          "Hodi",
          "Samahani",
          "Kwa heri"
        ],
        "explain": "\"Karibu\" (or \"Si kitu\") answers a thank you.",
        "explainFr": "« Karibu » (ou « Si kitu ») répond à un merci.",
        "talk": {
          "who": "ada",
          "line": "Asante sana!",
          "reply": "Karibu!"
        }
      },
      {
        "id": "sw-k2a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Chukua\" mean?",
        "questionFr": "Que veut dire « Chukua » ?",
        "correctAnswer": "Take",
        "options": [
          "Sweet potato",
          "It's nothing",
          "Take",
          "May I have water?"
        ],
        "correctAnswerFr": "Prends",
        "optionsFr": [
          "Patate douce",
          "Ce n'est rien",
          "Prends",
          "Puis-je avoir de l'eau ?"
        ],
        "explain": "\"Chukua\" = Take.",
        "explainFr": "« Chukua » = Prends."
      },
      {
        "id": "sw-k2a2-q7",
        "type": "multiple-choice",
        "question": "What does \"Kiazi\" mean?",
        "questionFr": "Que veut dire « Kiazi » ?",
        "correctAnswer": "Sweet potato",
        "options": [
          "Thank you very much",
          "Thanks, gratitude",
          "Take",
          "Sweet potato"
        ],
        "correctAnswerFr": "Patate douce",
        "optionsFr": [
          "Merci beaucoup",
          "Remerciements",
          "Prends",
          "Patate douce"
        ],
        "explain": "\"Kiazi\" = a potato or sweet potato; \"kiazi kikuu\" = a yam.",
        "explainFr": "« Kiazi » = une patate (douce) ; « kiazi kikuu » = une igname."
      },
      {
        "id": "sw-k2a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Shukrani\" mean?",
        "questionFr": "Que veut dire « Shukrani » ?",
        "correctAnswer": "Thanks, gratitude",
        "options": [
          "Thank you very much",
          "Thanks, gratitude",
          "Take",
          "May I have water?"
        ],
        "correctAnswerFr": "Remerciements",
        "optionsFr": [
          "Merci beaucoup",
          "Remerciements",
          "Prends",
          "Puis-je avoir de l'eau ?"
        ],
        "explain": "\"Shukrani\" = Thanks, gratitude.",
        "explainFr": "« Shukrani » = Remerciements."
      },
      {
        "id": "sw-k2a2-q9",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Lete kiazi, tafadhali.\"",
        "questionFr": "Fais ce que dit Zawadi : « Lete kiazi, tafadhali. »",
        "correctAnswer": "Take the yam",
        "options": [
          "Sit down",
          "Come here",
          "Bring water",
          "Take the yam"
        ],
        "correctAnswerFr": "Prends l'igname",
        "optionsFr": [
          "Assieds-toi",
          "Viens ici",
          "Apporte de l'eau",
          "Prends l'igname"
        ],
        "explain": "\"Lete kiazi\" = bring the sweet potato.",
        "explainFr": "« Lete kiazi » = apporte la patate douce.",
        "act": {
          "scene": "obi",
          "line": "Lete kiazi, tafadhali.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2a2-q10",
        "type": "type-answer",
        "question": "Type \"It's nothing\" in Swahili",
        "questionFr": "Écris « Ce n'est rien » en swahili",
        "correctAnswer": "Si kitu",
        "explain": "\"Si kitu\" = it is nothing: another answer to \"Asante\".",
        "explainFr": "« Si kitu » = ce n'est rien : une autre réponse à « Asante »."
      },
      {
        "id": "sw-k2a2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Thanks, gratitude\" in Swahili?",
        "questionFr": "Comment dit-on « Remerciements » en swahili ?",
        "correctAnswer": "Shukrani",
        "options": [
          "Kiazi",
          "Naomba maji",
          "Shukrani",
          "Asante sana"
        ],
        "explain": "\"Shukrani\" = Thanks, gratitude.",
        "explainFr": "« Shukrani » = Remerciements."
      },
      {
        "id": "sw-k2a2-q12",
        "type": "type-answer",
        "question": "Type \"May I have water?\" in Swahili",
        "questionFr": "Écris « Puis-je avoir de l'eau ? » en swahili",
        "correctAnswer": "Naomba maji",
        "explain": "\"Naomba\" = I ask for, may I have: a polite way to ask.",
        "explainFr": "« Naomba » = je demande, puis-je avoir : une façon polie."
      },
      {
        "id": "sw-k2a2-q13",
        "type": "multiple-choice",
        "question": "Which is the most polite way to ask for water?",
        "questionFr": "Quelle est la façon la plus polie de demander de l'eau ?",
        "correctAnswer": "Naomba maji, tafadhali",
        "options": [
          "Naomba maji, tafadhali",
          "Maji!",
          "Nipe maji sasa",
          "Lete maji haraka"
        ]
      },
      {
        "id": "sw-k2a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Take\" in Swahili?",
        "questionFr": "Comment dit-on « Prends » en swahili ?",
        "correctAnswer": "Chukua",
        "options": [
          "Shukrani",
          "Kiazi",
          "Chukua",
          "Si kitu"
        ],
        "explain": "\"Chukua\" = Take.",
        "explainFr": "« Chukua » = Prends."
      },
      {
        "id": "sw-k2a2-q15",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Swahili",
        "questionFr": "Écris « Merci beaucoup » en swahili",
        "correctAnswer": "Asante sana",
        "explain": "\"Asante sana\" = Thank you very much.",
        "explainFr": "« Asante sana » = Merci beaucoup."
      },
      {
        "id": "sw-k2a2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Sweet potato\" in Swahili?",
        "questionFr": "Comment dit-on « Patate douce » en swahili ?",
        "correctAnswer": "Kiazi",
        "options": [
          "Si kitu",
          "Kiazi",
          "Chukua",
          "Asante sana"
        ],
        "explain": "\"Kiazi\" = a potato or sweet potato; \"kiazi kikuu\" = a yam.",
        "explainFr": "« Kiazi » = une patate (douce) ; « kiazi kikuu » = une igname."
      },
      {
        "id": "sw-k2a2-q17",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Chukua kikapu changu, tafadhali.\"",
        "questionFr": "Fais ce que dit Zawadi : « Chukua kikapu changu, tafadhali. »",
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
          "line": "Chukua kikapu changu, tafadhali.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"May I have water?\" in Swahili?",
        "questionFr": "Comment dit-on « Puis-je avoir de l'eau ? » en swahili ?",
        "correctAnswer": "Naomba maji",
        "options": [
          "Chukua",
          "Naomba maji",
          "Si kitu",
          "Asante sana"
        ],
        "explain": "\"Naomba\" = I ask for, may I have: a polite way to ask.",
        "explainFr": "« Naomba » = je demande, puis-je avoir : une façon polie."
      },
      {
        "id": "sw-k2a2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Swahili?",
        "questionFr": "Comment dit-on « Merci beaucoup » en swahili ?",
        "correctAnswer": "Asante sana",
        "options": [
          "Kiazi",
          "Asante sana",
          "Naomba maji",
          "Chukua"
        ],
        "explain": "\"Asante sana\" = Thank you very much.",
        "explainFr": "« Asante sana » = Merci beaucoup."
      },
      {
        "id": "sw-k2a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It's nothing\" in Swahili?",
        "questionFr": "Comment dit-on « Ce n'est rien » en swahili ?",
        "correctAnswer": "Si kitu",
        "options": [
          "Si kitu",
          "Shukrani",
          "Kiazi",
          "Naomba maji"
        ],
        "explain": "\"Si kitu\" = it is nothing: another answer to \"Asante\".",
        "explainFr": "« Si kitu » = ce n'est rien : une autre réponse à « Asante »."
      }
    ]
  },
  {
    "id": "sw-k2a-3",
    "stageId": "swahili-stage-2",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Kahawa barazani: coffee on the baraza",
    "titleFr": "Kahawa barazani : le café sur le baraza",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2a3-q1",
        "type": "multiple-choice",
        "question": "Evening on the baraza. The coffee seller pours tiny cups. What is he selling?",
        "questionFr": "Le soir sur le baraza. Le vendeur verse de petites tasses. Que vend-il ?",
        "correctAnswer": "Coffee",
        "options": [
          "Coffee",
          "Water",
          "Milk",
          "Juice"
        ],
        "correctAnswerFr": "Du café",
        "optionsFr": [
          "Du café",
          "De l'eau",
          "Du lait",
          "Du jus"
        ],
        "explain": "On the coast, kahawa is strong black coffee with cardamom, poured from a long-spouted pot into tiny cups.",
        "explainFr": "Sur la côte, le kahawa est un café noir fort à la cardamome, versé d'une cafetière à long bec dans de petites tasses."
      },
      {
        "id": "sw-k2a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Kahawa\" mean?",
        "questionFr": "Que veut dire « Kahawa » ?",
        "correctAnswer": "Coffee",
        "options": [
          "Sweet, tasty",
          "Coconut sweets",
          "Coffee",
          "Dates"
        ],
        "correctAnswerFr": "Café",
        "optionsFr": [
          "Sucré, bon",
          "Bonbons à la noix de coco",
          "Café",
          "Dattes"
        ],
        "explain": "\"Kahawa\" = Coffee.",
        "explainFr": "« Kahawa » = Café."
      },
      {
        "id": "sw-k2a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Kikombe\" mean?",
        "questionFr": "Que veut dire « Kikombe » ?",
        "correctAnswer": "Cup",
        "options": [
          "Dates",
          "Cup",
          "Coffee",
          "Stone bench"
        ],
        "correctAnswerFr": "Tasse",
        "optionsFr": [
          "Dattes",
          "Tasse",
          "Café",
          "Banc de pierre"
        ],
        "explain": "\"Kikombe\" = Cup.",
        "explainFr": "« Kikombe » = Tasse."
      },
      {
        "id": "sw-k2a3-q4",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Lete tende, tafadhali.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Lete tende, tafadhali. »",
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
        "explain": "Dates go with the coffee: bring them.",
        "explainFr": "Les dattes vont avec le café : apporte-les.",
        "act": {
          "scene": "obi",
          "line": "Lete tende, tafadhali.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Tende\" mean?",
        "questionFr": "Que veut dire « Tende » ?",
        "correctAnswer": "Dates",
        "options": [
          "Stone bench",
          "Hot, fire",
          "Dates",
          "Cup"
        ],
        "correctAnswerFr": "Dattes",
        "optionsFr": [
          "Banc de pierre",
          "Chaud, feu",
          "Dattes",
          "Tasse"
        ],
        "explain": "\"Tende\" = Dates.",
        "explainFr": "« Tende » = Dattes."
      },
      {
        "id": "sw-k2a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Kashata\" mean?",
        "questionFr": "Que veut dire « Kashata » ?",
        "correctAnswer": "Coconut sweets",
        "options": [
          "Coffee",
          "Cup",
          "Coconut sweets",
          "Stone bench"
        ],
        "correctAnswerFr": "Bonbons à la noix de coco",
        "optionsFr": [
          "Café",
          "Tasse",
          "Bonbons à la noix de coco",
          "Banc de pierre"
        ],
        "explain": "\"Kashata\" = sweets of coconut and sugar, served with coffee.",
        "explainFr": "« Kashata » = douceurs de coco et sucre, servies avec le café."
      },
      {
        "id": "sw-k2a3-q7",
        "type": "multiple-choice",
        "question": "What does \"Moto\" mean?",
        "questionFr": "Que veut dire « Moto » ?",
        "correctAnswer": "Hot, fire",
        "options": [
          "Dates",
          "Coconut sweets",
          "Coffee",
          "Hot, fire"
        ],
        "correctAnswerFr": "Chaud, feu",
        "optionsFr": [
          "Dattes",
          "Bonbons à la noix de coco",
          "Café",
          "Chaud, feu"
        ],
        "explain": "\"Moto\" = Hot, fire.",
        "explainFr": "« Moto » = Chaud, feu."
      },
      {
        "id": "sw-k2a3-q8",
        "type": "multiple-choice",
        "question": "Mzee Bakari sips: \"Kahawa ni moto!\" What does he say?",
        "questionFr": "Mzee Bakari boit : « Kahawa ni moto ! » Que dit-il ?",
        "correctAnswer": "The coffee is hot!",
        "options": [
          "The coffee is hot!",
          "The coffee is cold!",
          "The coffee is sweet!",
          "The coffee is gone!"
        ],
        "correctAnswerFr": "Le café est chaud !",
        "optionsFr": [
          "Le café est chaud !",
          "Le café est froid !",
          "Le café est sucré !",
          "Il n'y a plus de café !"
        ],
        "talk": {
          "who": "elder",
          "line": "Kahawa ni moto!"
        }
      },
      {
        "id": "sw-k2a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Tamu\" mean?",
        "questionFr": "Que veut dire « Tamu » ?",
        "correctAnswer": "Sweet, tasty",
        "options": [
          "Stone bench",
          "Cup",
          "Dates",
          "Sweet, tasty"
        ],
        "correctAnswerFr": "Sucré, bon",
        "optionsFr": [
          "Banc de pierre",
          "Tasse",
          "Dattes",
          "Sucré, bon"
        ],
        "explain": "\"Tamu\" = Sweet, tasty.",
        "explainFr": "« Tamu » = Sucré, bon."
      },
      {
        "id": "sw-k2a3-q10",
        "type": "multiple-choice",
        "question": "What does \"Baraza\" mean?",
        "questionFr": "Que veut dire « Baraza » ?",
        "correctAnswer": "Stone bench",
        "options": [
          "Dates",
          "Coconut sweets",
          "Sweet, tasty",
          "Stone bench"
        ],
        "correctAnswerFr": "Banc de pierre",
        "optionsFr": [
          "Dattes",
          "Bonbons à la noix de coco",
          "Sucré, bon",
          "Banc de pierre"
        ],
        "explain": "\"Baraza\" = the stone bench along the house front where people sit, drink coffee and talk.",
        "explainFr": "« Baraza » = le banc de pierre devant la maison où l'on s'assoit, boit le café et discute."
      },
      {
        "id": "sw-k2a3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Dates\" in Swahili?",
        "questionFr": "Comment dit-on « Dattes » en swahili ?",
        "correctAnswer": "Tende",
        "options": [
          "Tamu",
          "Kashata",
          "Moto",
          "Tende"
        ],
        "explain": "\"Tende\" = Dates.",
        "explainFr": "« Tende » = Dattes."
      },
      {
        "id": "sw-k2a3-q12",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Lete kikombe cha maji.\"",
        "questionFr": "Fais ce que dit Zawadi : « Lete kikombe cha maji. »",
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
        "explain": "\"Kikombe cha maji\" = a cup of water.",
        "explainFr": "« Kikombe cha maji » = une tasse d'eau.",
        "act": {
          "scene": "obi",
          "line": "Lete kikombe cha maji.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2a3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Coffee\" in Swahili?",
        "questionFr": "Comment dit-on « Café » en swahili ?",
        "correctAnswer": "Kahawa",
        "options": [
          "Kashata",
          "Moto",
          "Kahawa",
          "Kikombe"
        ],
        "explain": "\"Kahawa\" = Coffee.",
        "explainFr": "« Kahawa » = Café."
      },
      {
        "id": "sw-k2a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Hot, fire\" in Swahili?",
        "questionFr": "Comment dit-on « Chaud, feu » en swahili ?",
        "correctAnswer": "Moto",
        "options": [
          "Kahawa",
          "Baraza",
          "Moto",
          "Kikombe"
        ],
        "explain": "\"Moto\" = Hot, fire.",
        "explainFr": "« Moto » = Chaud, feu."
      },
      {
        "id": "sw-k2a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Sweet, tasty\" in Swahili?",
        "questionFr": "Comment dit-on « Sucré, bon » en swahili ?",
        "correctAnswer": "Tamu",
        "options": [
          "Tamu",
          "Moto",
          "Kahawa",
          "Baraza"
        ],
        "explain": "\"Tamu\" = Sweet, tasty.",
        "explainFr": "« Tamu » = Sucré, bon."
      },
      {
        "id": "sw-k2a3-q16",
        "type": "multiple-choice",
        "question": "Zawadi tastes the kashata: \"Tamu sana!\" What does she think?",
        "questionFr": "Zawadi goûte le kashata : « Tamu sana ! » Qu'en pense-t-elle ?",
        "correctAnswer": "It is very sweet",
        "options": [
          "It is very sweet",
          "It is very hot",
          "It is very old",
          "It is very big"
        ],
        "correctAnswerFr": "C'est très sucré",
        "optionsFr": [
          "C'est très sucré",
          "C'est très chaud",
          "C'est très vieux",
          "C'est très gros"
        ],
        "talk": {
          "who": "ada",
          "line": "Tamu sana!"
        }
      },
      {
        "id": "sw-k2a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Stone bench\" in Swahili?",
        "questionFr": "Comment dit-on « Banc de pierre » en swahili ?",
        "correctAnswer": "Baraza",
        "options": [
          "Kikombe",
          "Baraza",
          "Tamu",
          "Kahawa"
        ],
        "explain": "\"Baraza\" = the stone bench along the house front where people sit, drink coffee and talk.",
        "explainFr": "« Baraza » = le banc de pierre devant la maison où l'on s'assoit, boit le café et discute."
      },
      {
        "id": "sw-k2a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Cup\" in Swahili?",
        "questionFr": "Comment dit-on « Tasse » en swahili ?",
        "correctAnswer": "Kikombe",
        "options": [
          "Kahawa",
          "Baraza",
          "Kikombe",
          "Moto"
        ],
        "explain": "\"Kikombe\" = Cup.",
        "explainFr": "« Kikombe » = Tasse."
      },
      {
        "id": "sw-k2a3-q19",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Kaa barazani nasi.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Kaa barazani nasi. »",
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
        "explain": "\"Kaa barazani nasi\" = sit on the baraza with us.",
        "explainFr": "« Kaa barazani nasi » = assieds-toi sur le baraza avec nous.",
        "act": {
          "scene": "obi",
          "line": "Kaa barazani nasi.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Coconut sweets\" in Swahili?",
        "questionFr": "Comment dit-on « Bonbons à la noix de coco » en swahili ?",
        "correctAnswer": "Kashata",
        "options": [
          "Kashata",
          "Kahawa",
          "Baraza",
          "Tende"
        ],
        "explain": "\"Kashata\" = sweets of coconut and sugar, served with coffee.",
        "explainFr": "« Kashata » = douceurs de coco et sucre, servies avec le café."
      }
    ]
  },
  {
    "id": "sw-k2a-4",
    "stageId": "swahili-stage-2",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ngoma ya Hamisi: Hamisi's drum",
    "titleFr": "Ngoma ya Hamisi : le tambour de Hamisi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2a4-q1",
        "type": "multiple-choice",
        "question": "Hamisi brings his tall drum to the baraza. What is it called?",
        "questionFr": "Hamisi apporte son grand tambour sur le baraza. Comment s'appelle-t-il ?",
        "correctAnswer": "Ngoma",
        "options": [
          "Ngoma",
          "Wimbo",
          "Kahawa",
          "Baraza"
        ]
      },
      {
        "id": "sw-k2a4-q2",
        "type": "multiple-choice",
        "question": "What does \"Ngoma\" mean?",
        "questionFr": "Que veut dire « Ngoma » ?",
        "correctAnswer": "Drum, dance",
        "options": [
          "Dance, play",
          "Joy",
          "Drum, dance",
          "Beat, hit"
        ],
        "correctAnswerFr": "Tambour, danse",
        "optionsFr": [
          "Danse, joue",
          "Joie",
          "Tambour, danse",
          "Frappe"
        ],
        "explain": "\"Ngoma\" = the drum, and the dance and music that go with it.",
        "explainFr": "« Ngoma » = le tambour, et la danse et la musique qui vont avec."
      },
      {
        "id": "sw-k2a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Cheza\" mean?",
        "questionFr": "Que veut dire « Cheza » ?",
        "correctAnswer": "Dance, play",
        "options": [
          "Dance, play",
          "Song",
          "Sing",
          "Drum, dance"
        ],
        "correctAnswerFr": "Danse, joue",
        "optionsFr": [
          "Danse, joue",
          "Chanson",
          "Chante",
          "Tambour, danse"
        ],
        "explain": "\"Cheza\" = Dance, play.",
        "explainFr": "« Cheza » = Danse, joue."
      },
      {
        "id": "sw-k2a4-q4",
        "type": "multiple-choice",
        "question": "Do what Hamisi says: \"Simama!\"",
        "questionFr": "Fais ce que dit Hamisi : « Simama! »",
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
        "explain": "\"Simama\" = stand up.",
        "explainFr": "« Simama » = lève-toi.",
        "act": {
          "scene": "obi",
          "line": "Simama!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "sw-k2a4-q5",
        "type": "multiple-choice",
        "question": "What does \"Piga\" mean?",
        "questionFr": "Que veut dire « Piga » ?",
        "correctAnswer": "Beat, hit",
        "options": [
          "Drum, dance",
          "Sing",
          "Beat, hit",
          "Song"
        ],
        "correctAnswerFr": "Frappe",
        "optionsFr": [
          "Tambour, danse",
          "Chante",
          "Frappe",
          "Chanson"
        ],
        "explain": "\"Piga\" = Beat, hit.",
        "explainFr": "« Piga » = Frappe."
      },
      {
        "id": "sw-k2a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Wimbo\" mean?",
        "questionFr": "Que veut dire « Wimbo » ?",
        "correctAnswer": "Song",
        "options": [
          "Song",
          "Dance, play",
          "Joy",
          "Sing"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Chanson",
          "Danse, joue",
          "Joie",
          "Chante"
        ],
        "explain": "\"Wimbo\" = Song.",
        "explainFr": "« Wimbo » = Chanson."
      },
      {
        "id": "sw-k2a4-q7",
        "type": "multiple-choice",
        "question": "Do what Hamisi says: \"Njoo hapa!\"",
        "questionFr": "Fais ce que dit Hamisi : « Njoo hapa! »",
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
        "explain": "\"Njoo hapa\" = come here.",
        "explainFr": "« Njoo hapa » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Njoo hapa!",
          "npc": "obinna"
        }
      },
      {
        "id": "sw-k2a4-q8",
        "type": "multiple-choice",
        "question": "What does \"Imba\" mean?",
        "questionFr": "Que veut dire « Imba » ?",
        "correctAnswer": "Sing",
        "options": [
          "Drum, dance",
          "Sing",
          "Dance, play",
          "Beat, hit"
        ],
        "correctAnswerFr": "Chante",
        "optionsFr": [
          "Tambour, danse",
          "Chante",
          "Danse, joue",
          "Frappe"
        ],
        "explain": "\"Imba\" = Sing.",
        "explainFr": "« Imba » = Chante."
      },
      {
        "id": "sw-k2a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Furaha\" mean?",
        "questionFr": "Que veut dire « Furaha » ?",
        "correctAnswer": "Joy",
        "options": [
          "Joy",
          "Song",
          "Beat, hit",
          "Drum, dance"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Joie",
          "Chanson",
          "Frappe",
          "Tambour, danse"
        ],
        "explain": "\"Furaha\" = Joy.",
        "explainFr": "« Furaha » = Joie."
      },
      {
        "id": "sw-k2a4-q10",
        "type": "multiple-choice",
        "question": "Do what Hamisi says: \"Nenda kulia!\"",
        "questionFr": "Fais ce que dit Hamisi : « Nenda kulia! »",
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
        "explain": "\"Nenda kulia\" = go to the right.",
        "explainFr": "« Nenda kulia » = va à droite.",
        "act": {
          "scene": "obi",
          "line": "Nenda kulia!",
          "npc": "obinna"
        }
      },
      {
        "id": "sw-k2a4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Sing\" in Swahili?",
        "questionFr": "Comment dit-on « Chante » en swahili ?",
        "correctAnswer": "Imba",
        "options": [
          "Imba",
          "Ngoma",
          "Cheza",
          "Furaha"
        ],
        "explain": "\"Imba\" = Sing.",
        "explainFr": "« Imba » = Chante."
      },
      {
        "id": "sw-k2a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Beat, hit\" in Swahili?",
        "questionFr": "Comment dit-on « Frappe » en swahili ?",
        "correctAnswer": "Piga",
        "options": [
          "Cheza",
          "Imba",
          "Ngoma",
          "Piga"
        ],
        "explain": "\"Piga\" = Beat, hit.",
        "explainFr": "« Piga » = Frappe."
      },
      {
        "id": "sw-k2a4-q13",
        "type": "multiple-choice",
        "question": "Do what Hamisi says: \"Nenda kushoto!\"",
        "questionFr": "Fais ce que dit Hamisi : « Nenda kushoto! »",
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
        "explain": "\"Nenda kushoto\" = go to the left.",
        "explainFr": "« Nenda kushoto » = va à gauche.",
        "act": {
          "scene": "obi",
          "line": "Nenda kushoto!",
          "npc": "obinna"
        }
      },
      {
        "id": "sw-k2a4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Song\" in Swahili?",
        "questionFr": "Comment dit-on « Chanson » en swahili ?",
        "correctAnswer": "Wimbo",
        "options": [
          "Wimbo",
          "Cheza",
          "Piga",
          "Ngoma"
        ],
        "explain": "\"Wimbo\" = Song.",
        "explainFr": "« Wimbo » = Chanson."
      },
      {
        "id": "sw-k2a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Dance, play\" in Swahili?",
        "questionFr": "Comment dit-on « Danse, joue » en swahili ?",
        "correctAnswer": "Cheza",
        "options": [
          "Piga",
          "Cheza",
          "Ngoma",
          "Imba"
        ],
        "explain": "\"Cheza\" = Dance, play.",
        "explainFr": "« Cheza » = Danse, joue."
      },
      {
        "id": "sw-k2a4-q16",
        "type": "multiple-choice",
        "question": "Do what Hamisi says: \"Cheza ngoma!\"",
        "questionFr": "Fais ce que dit Hamisi : « Cheza ngoma! »",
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
        "explain": "\"Cheza ngoma\" = dance (to the drum)!",
        "explainFr": "« Cheza ngoma » = danse (au tambour) !",
        "act": {
          "scene": "obi",
          "line": "Cheza ngoma!",
          "npc": "obinna"
        }
      },
      {
        "id": "sw-k2a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Joy\" in Swahili?",
        "questionFr": "Comment dit-on « Joie » en swahili ?",
        "correctAnswer": "Furaha",
        "options": [
          "Piga",
          "Imba",
          "Wimbo",
          "Furaha"
        ],
        "explain": "\"Furaha\" = Joy.",
        "explainFr": "« Furaha » = Joie."
      },
      {
        "id": "sw-k2a4-q18",
        "type": "type-answer",
        "question": "Type \"Drum, dance\" in Swahili",
        "questionFr": "Écris « Tambour, danse » en swahili",
        "correctAnswer": "Ngoma",
        "explain": "\"Ngoma\" = the drum, and the dance and music that go with it.",
        "explainFr": "« Ngoma » = le tambour, et la danse et la musique qui vont avec."
      },
      {
        "id": "sw-k2a4-q19",
        "type": "multiple-choice",
        "question": "Do what Hamisi says: \"Vizuri! Kaa sasa.\"",
        "questionFr": "Fais ce que dit Hamisi : « Vizuri! Kaa sasa. »",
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
        "explain": "\"Sasa\" = now.",
        "explainFr": "« Sasa » = maintenant.",
        "act": {
          "scene": "obi",
          "line": "Vizuri! Kaa sasa.",
          "npc": "obinna"
        }
      },
      {
        "id": "sw-k2a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Drum, dance\" in Swahili?",
        "questionFr": "Comment dit-on « Tambour, danse » en swahili ?",
        "correctAnswer": "Ngoma",
        "options": [
          "Cheza",
          "Wimbo",
          "Ngoma",
          "Imba"
        ],
        "explain": "\"Ngoma\" = the drum, and the dance and music that go with it.",
        "explainFr": "« Ngoma » = le tambour, et la danse et la musique qui vont avec."
      }
    ]
  },
  {
    "id": "sw-k2a-5",
    "stageId": "swahili-stage-2",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the elder's chest",
    "titleFr": "Révision : le coffre de l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2a5-q1",
        "type": "multiple-choice",
        "question": "What does \"Baraza\" mean?",
        "questionFr": "Que veut dire « Baraza » ?",
        "correctAnswer": "Stone bench",
        "options": [
          "Dates",
          "Coconut sweets",
          "Sweet, tasty",
          "Stone bench"
        ],
        "correctAnswerFr": "Banc de pierre",
        "optionsFr": [
          "Dattes",
          "Bonbons à la noix de coco",
          "Sucré, bon",
          "Banc de pierre"
        ],
        "explain": "\"Baraza\" = the stone bench along the house front where people sit, drink coffee and talk.",
        "explainFr": "« Baraza » = le banc de pierre devant la maison où l'on s'assoit, boit le café et discute."
      },
      {
        "id": "sw-k2a5-q2",
        "type": "multiple-choice",
        "question": "What does \"Mlango wa kuchonga\" mean?",
        "questionFr": "Que veut dire « Mlango wa kuchonga » ?",
        "correctAnswer": "Carved door",
        "options": [
          "May I come in?",
          "Enter",
          "Carved door",
          "Welcome inside"
        ],
        "correctAnswerFr": "Porte sculptée",
        "optionsFr": [
          "Je peux entrer ?",
          "Entre",
          "Porte sculptée",
          "Bienvenue, entre"
        ],
        "explain": "\"Kuchonga\" = to carve: the heavy carved doors of the Swahili coast.",
        "explainFr": "« Kuchonga » = sculpter : les lourdes portes sculptées de la côte swahili."
      },
      {
        "id": "sw-k2a5-q3",
        "type": "multiple-choice",
        "question": "Which is the most polite way to ask for water?",
        "questionFr": "Quelle est la façon la plus polie de demander de l'eau ?",
        "correctAnswer": "Naomba maji, tafadhali",
        "options": [
          "Naomba maji, tafadhali",
          "Maji!",
          "Nipe maji sasa",
          "Lete maji haraka"
        ]
      },
      {
        "id": "sw-k2a5-q4",
        "type": "type-answer",
        "question": "Type \"May I have water?\" in Swahili",
        "questionFr": "Écris « Puis-je avoir de l'eau ? » en swahili",
        "correctAnswer": "Naomba maji",
        "explain": "\"Naomba\" = I ask for, may I have: a polite way to ask.",
        "explainFr": "« Naomba » = je demande, puis-je avoir : une façon polie."
      },
      {
        "id": "sw-k2a5-q5",
        "type": "multiple-choice",
        "question": "Why is the door of Mzee Bakari's house carved?",
        "questionFr": "Pourquoi la porte de Mzee Bakari est-elle sculptée ?",
        "correctAnswer": "It shows the family's pride",
        "options": [
          "It shows the family's pride",
          "To keep out rain",
          "It is a shop sign",
          "For the cows"
        ],
        "correctAnswerFr": "Elle montre la fierté de la famille",
        "optionsFr": [
          "Elle montre la fierté de la famille",
          "Pour la pluie",
          "C'est une enseigne",
          "Pour les vaches"
        ],
        "explain": "On the Swahili coast (Lamu, Zanzibar) the carved door with brass studs is the face of the house: it shows the family and their history.",
        "explainFr": "Sur la côte swahili (Lamu, Zanzibar), la porte sculptée aux clous de cuivre est le visage de la maison."
      },
      {
        "id": "sw-k2a5-q6",
        "type": "multiple-choice",
        "question": "What does \"Shukrani\" mean?",
        "questionFr": "Que veut dire « Shukrani » ?",
        "correctAnswer": "Thanks, gratitude",
        "options": [
          "Thank you very much",
          "Thanks, gratitude",
          "Take",
          "May I have water?"
        ],
        "correctAnswerFr": "Remerciements",
        "optionsFr": [
          "Merci beaucoup",
          "Remerciements",
          "Prends",
          "Puis-je avoir de l'eau ?"
        ],
        "explain": "\"Shukrani\" = Thanks, gratitude.",
        "explainFr": "« Shukrani » = Remerciements."
      },
      {
        "id": "sw-k2a5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Song\" in Swahili?",
        "questionFr": "Comment dit-on « Chanson » en swahili ?",
        "correctAnswer": "Wimbo",
        "options": [
          "Wimbo",
          "Cheza",
          "Piga",
          "Ngoma"
        ],
        "explain": "\"Wimbo\" = Song.",
        "explainFr": "« Wimbo » = Chanson."
      },
      {
        "id": "sw-k2a5-q8",
        "type": "multiple-choice",
        "question": "What does \"Moto\" mean?",
        "questionFr": "Que veut dire « Moto » ?",
        "correctAnswer": "Hot, fire",
        "options": [
          "Dates",
          "Coconut sweets",
          "Coffee",
          "Hot, fire"
        ],
        "correctAnswerFr": "Chaud, feu",
        "optionsFr": [
          "Dattes",
          "Bonbons à la noix de coco",
          "Café",
          "Chaud, feu"
        ],
        "explain": "\"Moto\" = Hot, fire.",
        "explainFr": "« Moto » = Chaud, feu."
      },
      {
        "id": "sw-k2a5-q9",
        "type": "multiple-choice",
        "question": "Evening on the baraza. The coffee seller pours tiny cups. What is he selling?",
        "questionFr": "Le soir sur le baraza. Le vendeur verse de petites tasses. Que vend-il ?",
        "correctAnswer": "Coffee",
        "options": [
          "Coffee",
          "Water",
          "Milk",
          "Juice"
        ],
        "correctAnswerFr": "Du café",
        "optionsFr": [
          "Du café",
          "De l'eau",
          "Du lait",
          "Du jus"
        ],
        "explain": "On the coast, kahawa is strong black coffee with cardamom, poured from a long-spouted pot into tiny cups.",
        "explainFr": "Sur la côte, le kahawa est un café noir fort à la cardamome, versé d'une cafetière à long bec dans de petites tasses."
      },
      {
        "id": "sw-k2a5-q10",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Lete tende, tafadhali.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Lete tende, tafadhali. »",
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
        "explain": "Dates go with the coffee: bring them.",
        "explainFr": "Les dattes vont avec le café : apporte-les.",
        "act": {
          "scene": "obi",
          "line": "Lete tende, tafadhali.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2a5-q11",
        "type": "type-answer",
        "question": "Type \"Drum, dance\" in Swahili",
        "questionFr": "Écris « Tambour, danse » en swahili",
        "correctAnswer": "Ngoma",
        "explain": "\"Ngoma\" = the drum, and the dance and music that go with it.",
        "explainFr": "« Ngoma » = le tambour, et la danse et la musique qui vont avec."
      },
      {
        "id": "sw-k2a5-q12",
        "type": "multiple-choice",
        "question": "What does \"Kaa kitako\" mean?",
        "questionFr": "Que veut dire « Kaa kitako » ?",
        "correctAnswer": "Sit down (politely)",
        "options": [
          "Enter",
          "Sit down (politely)",
          "Make yourself comfortable",
          "May I come in?"
        ],
        "correctAnswerFr": "Assieds-toi (poliment)",
        "optionsFr": [
          "Entre",
          "Assieds-toi (poliment)",
          "Mets-toi à l'aise",
          "Je peux entrer ?"
        ],
        "explain": "\"Kaa kitako\" = sit down: a soft, polite way to say it.",
        "explainFr": "« Kaa kitako » = assieds-toi : une façon douce et polie."
      },
      {
        "id": "sw-k2a5-q13",
        "type": "multiple-choice",
        "question": "What does \"Wimbo\" mean?",
        "questionFr": "Que veut dire « Wimbo » ?",
        "correctAnswer": "Song",
        "options": [
          "Song",
          "Dance, play",
          "Joy",
          "Sing"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Chanson",
          "Danse, joue",
          "Joie",
          "Chante"
        ],
        "explain": "\"Wimbo\" = Song.",
        "explainFr": "« Wimbo » = Chanson."
      },
      {
        "id": "sw-k2a5-q14",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Naomba maji, mwanangu.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Naomba maji, mwanangu. »",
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
        "explain": "\"Naomba maji\" = may I have water: the elder asks politely.",
        "explainFr": "« Naomba maji » = puis-je avoir de l'eau : l'ancien demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Naomba maji, mwanangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2a5-q15",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Karibu ndani. Kaa kitako.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Karibu ndani. Kaa kitako. »",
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
        "explain": "The elder welcomes you in and asks you to sit.",
        "explainFr": "L'ancien t'accueille et te demande de t'asseoir.",
        "act": {
          "scene": "obi",
          "line": "Karibu ndani. Kaa kitako.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2a5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Dates\" in Swahili?",
        "questionFr": "Comment dit-on « Dattes » en swahili ?",
        "correctAnswer": "Tende",
        "options": [
          "Tamu",
          "Kashata",
          "Moto",
          "Tende"
        ],
        "explain": "\"Tende\" = Dates.",
        "explainFr": "« Tende » = Dattes."
      },
      {
        "id": "sw-k2a5-q17",
        "type": "multiple-choice",
        "question": "What does \"Kiazi\" mean?",
        "questionFr": "Que veut dire « Kiazi » ?",
        "correctAnswer": "Sweet potato",
        "options": [
          "Thank you very much",
          "Thanks, gratitude",
          "Take",
          "Sweet potato"
        ],
        "correctAnswerFr": "Patate douce",
        "optionsFr": [
          "Merci beaucoup",
          "Remerciements",
          "Prends",
          "Patate douce"
        ],
        "explain": "\"Kiazi\" = a potato or sweet potato; \"kiazi kikuu\" = a yam.",
        "explainFr": "« Kiazi » = une patate (douce) ; « kiazi kikuu » = une igname."
      },
      {
        "id": "sw-k2a5-q18",
        "type": "type-answer",
        "question": "You are at the door. Ask to come in.",
        "questionFr": "Tu es à la porte. Demande à entrer.",
        "correctAnswer": "Hodi"
      },
      {
        "id": "sw-k2a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Drum, dance\" in Swahili?",
        "questionFr": "Comment dit-on « Tambour, danse » en swahili ?",
        "correctAnswer": "Ngoma",
        "options": [
          "Cheza",
          "Wimbo",
          "Ngoma",
          "Imba"
        ],
        "explain": "\"Ngoma\" = the drum, and the dance and music that go with it.",
        "explainFr": "« Ngoma » = le tambour, et la danse et la musique qui vont avec."
      },
      {
        "id": "sw-k2a5-q20",
        "type": "multiple-choice",
        "question": "Do what Hamisi says: \"Nenda kushoto!\"",
        "questionFr": "Fais ce que dit Hamisi : « Nenda kushoto! »",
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
        "explain": "\"Nenda kushoto\" = go to the left.",
        "explainFr": "« Nenda kushoto » = va à gauche.",
        "act": {
          "scene": "obi",
          "line": "Nenda kushoto!",
          "npc": "obinna"
        }
      }
    ]
  },
  {
    "id": "sw-k2a-6",
    "stageId": "swahili-stage-2",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Jioni kwa Mzee: an evening at the elder's",
    "titleFr": "Jioni kwa Mzee : une soirée chez l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2a6-q1",
        "type": "multiple-choice",
        "question": "A whole evening at Mzee Bakari's. At the door you say:",
        "questionFr": "Toute une soirée chez Mzee Bakari. À la porte, tu dis :",
        "correctAnswer": "Hodi!",
        "options": [
          "Hodi!",
          "Poa!",
          "Lala salama!",
          "Kwa herini!"
        ],
        "talk": {
          "who": "elder",
          "line": "Karibu ndani!",
          "wave": true
        }
      },
      {
        "id": "sw-k2a6-q2",
        "type": "multiple-choice",
        "question": "What does \"Ingia\" mean?",
        "questionFr": "Que veut dire « Ingia » ?",
        "correctAnswer": "Enter",
        "options": [
          "Enter",
          "Guest",
          "Carved door",
          "Sit down (politely)"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Entre",
          "Invité",
          "Porte sculptée",
          "Assieds-toi (poliment)"
        ],
        "explain": "\"Ingia\" = Enter.",
        "explainFr": "« Ingia » = Entre."
      },
      {
        "id": "sw-k2a6-q3",
        "type": "type-answer",
        "question": "Greet the elder with respect.",
        "questionFr": "Salue l'ancien avec respect.",
        "correctAnswer": "Shikamoo",
        "talk": {
          "who": "elder",
          "line": "Karibu, mwanangu.",
          "wave": true,
          "reply": "Marahaba!"
        }
      },
      {
        "id": "sw-k2a6-q4",
        "type": "multiple-choice",
        "question": "How do you say \"May I come in?\" in Swahili?",
        "questionFr": "Comment dit-on « Je peux entrer ? » en swahili ?",
        "correctAnswer": "Hodi",
        "options": [
          "Mgeni",
          "Karibu ndani",
          "Starehe",
          "Hodi"
        ],
        "explain": "\"Hodi!\" = may I come in? You call it at the door; the answer is \"Karibu!\"",
        "explainFr": "« Hodi ! » = je peux entrer ? On le dit à la porte ; la réponse est « Karibu ! »"
      },
      {
        "id": "sw-k2a6-q5",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Kaa kitako.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Kaa kitako. »",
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
          "line": "Kaa kitako.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2a6-q6",
        "type": "multiple-choice",
        "question": "What does \"Naomba maji\" mean?",
        "questionFr": "Que veut dire « Naomba maji » ?",
        "correctAnswer": "May I have water?",
        "options": [
          "May I have water?",
          "Thanks, gratitude",
          "Thank you very much",
          "It's nothing"
        ],
        "correctAnswerFr": "Puis-je avoir de l'eau ?",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "Remerciements",
          "Merci beaucoup",
          "Ce n'est rien"
        ],
        "explain": "\"Naomba\" = I ask for, may I have: a polite way to ask.",
        "explainFr": "« Naomba » = je demande, puis-je avoir : une façon polie."
      },
      {
        "id": "sw-k2a6-q7",
        "type": "multiple-choice",
        "question": "What does \"Kaa kitako\" mean?",
        "questionFr": "Que veut dire « Kaa kitako » ?",
        "correctAnswer": "Sit down (politely)",
        "options": [
          "Enter",
          "Sit down (politely)",
          "Make yourself comfortable",
          "May I come in?"
        ],
        "correctAnswerFr": "Assieds-toi (poliment)",
        "optionsFr": [
          "Entre",
          "Assieds-toi (poliment)",
          "Mets-toi à l'aise",
          "Je peux entrer ?"
        ],
        "explain": "\"Kaa kitako\" = sit down: a soft, polite way to say it.",
        "explainFr": "« Kaa kitako » = assieds-toi : une façon douce et polie."
      },
      {
        "id": "sw-k2a6-q8",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Lete tende kwa wageni.\"",
        "questionFr": "Fais ce que dit Zawadi : « Lete tende kwa wageni. »",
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
        "explain": "\"Kwa wageni\" = for the guests.",
        "explainFr": "« Kwa wageni » = pour les invités.",
        "act": {
          "scene": "obi",
          "line": "Lete tende kwa wageni.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2a6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Guest\" in Swahili?",
        "questionFr": "Comment dit-on « Invité » en swahili ?",
        "correctAnswer": "Mgeni",
        "options": [
          "Hodi",
          "Ingia",
          "Starehe",
          "Mgeni"
        ],
        "explain": "\"Mgeni\" = Guest.",
        "explainFr": "« Mgeni » = Invité."
      },
      {
        "id": "sw-k2a6-q10",
        "type": "type-answer",
        "question": "Type \"Drum, dance\" in Swahili",
        "questionFr": "Écris « Tambour, danse » en swahili",
        "correctAnswer": "Ngoma",
        "explain": "\"Ngoma\" = the drum, and the dance and music that go with it.",
        "explainFr": "« Ngoma » = le tambour, et la danse et la musique qui vont avec."
      },
      {
        "id": "sw-k2a6-q11",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Naomba maji.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Naomba maji. »",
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
          "line": "Naomba maji.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2a6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Coconut sweets\" in Swahili?",
        "questionFr": "Comment dit-on « Bonbons à la noix de coco » en swahili ?",
        "correctAnswer": "Kashata",
        "options": [
          "Kashata",
          "Kahawa",
          "Baraza",
          "Tende"
        ],
        "explain": "\"Kashata\" = sweets of coconut and sugar, served with coffee.",
        "explainFr": "« Kashata » = douceurs de coco et sucre, servies avec le café."
      },
      {
        "id": "sw-k2a6-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Hot, fire\" in Swahili?",
        "questionFr": "Comment dit-on « Chaud, feu » en swahili ?",
        "correctAnswer": "Moto",
        "options": [
          "Kahawa",
          "Baraza",
          "Moto",
          "Kikombe"
        ],
        "explain": "\"Moto\" = Hot, fire.",
        "explainFr": "« Moto » = Chaud, feu."
      },
      {
        "id": "sw-k2a6-q14",
        "type": "multiple-choice",
        "question": "Do what Hamisi says: \"Simama! Cheza ngoma!\"",
        "questionFr": "Fais ce que dit Hamisi : « Simama! Cheza ngoma! »",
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
        "explain": "Hamisi plays: dance!",
        "explainFr": "Hamisi joue : danse !",
        "act": {
          "scene": "obi",
          "line": "Simama! Cheza ngoma!",
          "npc": "obinna"
        }
      },
      {
        "id": "sw-k2a6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Take\" in Swahili?",
        "questionFr": "Comment dit-on « Prends » en swahili ?",
        "correctAnswer": "Chukua",
        "options": [
          "Shukrani",
          "Kiazi",
          "Chukua",
          "Si kitu"
        ],
        "explain": "\"Chukua\" = Take.",
        "explainFr": "« Chukua » = Prends."
      },
      {
        "id": "sw-k2a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Kashata\" mean?",
        "questionFr": "Que veut dire « Kashata » ?",
        "correctAnswer": "Coconut sweets",
        "options": [
          "Coffee",
          "Cup",
          "Coconut sweets",
          "Stone bench"
        ],
        "correctAnswerFr": "Bonbons à la noix de coco",
        "optionsFr": [
          "Café",
          "Tasse",
          "Bonbons à la noix de coco",
          "Banc de pierre"
        ],
        "explain": "\"Kashata\" = sweets of coconut and sugar, served with coffee.",
        "explainFr": "« Kashata » = douceurs de coco et sucre, servies avec le café."
      },
      {
        "id": "sw-k2a6-q17",
        "type": "multiple-choice",
        "question": "The elder thanks you: \"Asante, mwanangu.\" What do you answer?",
        "questionFr": "L'ancien te remercie : « Asante, mwanangu. » Que réponds-tu ?",
        "correctAnswer": "Si kitu, Mzee",
        "options": [
          "Si kitu, Mzee",
          "Hodi, Mzee",
          "Mambo, Mzee",
          "Pole, Mzee"
        ]
      },
      {
        "id": "sw-k2a6-q18",
        "type": "multiple-choice",
        "question": "What does \"Cheza\" mean?",
        "questionFr": "Que veut dire « Cheza » ?",
        "correctAnswer": "Dance, play",
        "options": [
          "Dance, play",
          "Song",
          "Sing",
          "Drum, dance"
        ],
        "correctAnswerFr": "Danse, joue",
        "optionsFr": [
          "Danse, joue",
          "Chanson",
          "Chante",
          "Tambour, danse"
        ],
        "explain": "\"Cheza\" = Dance, play.",
        "explainFr": "« Cheza » = Danse, joue."
      },
      {
        "id": "sw-k2a6-q19",
        "type": "multiple-choice",
        "question": "Hamisi brings his tall drum to the baraza. What is it called?",
        "questionFr": "Hamisi apporte son grand tambour sur le baraza. Comment s'appelle-t-il ?",
        "correctAnswer": "Ngoma",
        "options": [
          "Ngoma",
          "Wimbo",
          "Kahawa",
          "Baraza"
        ]
      },
      {
        "id": "sw-k2a6-q20",
        "type": "multiple-choice",
        "question": "You leave. The elder says \"Kwa heri, mgeni wangu.\" Who is \"mgeni wangu\"?",
        "questionFr": "Tu pars. L'ancien dit « Kwa heri, mgeni wangu. » Qui est « mgeni wangu » ?",
        "correctAnswer": "You, his guest",
        "options": [
          "You, his guest",
          "His wife",
          "His dog",
          "The drummer"
        ],
        "correctAnswerFr": "Toi, son invité",
        "optionsFr": [
          "Toi, son invité",
          "Sa femme",
          "Son chien",
          "Le tambourineur"
        ],
        "talk": {
          "who": "elder",
          "line": "Kwa heri, mgeni wangu.",
          "wave": true,
          "reply": "Kwa heri, Mzee!"
        }
      }
    ]
  },
  {
    "id": "sw-k2a-7",
    "stageId": "swahili-stage-2",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Mtihani wa Mzee Bakari: the elder's test",
    "titleFr": "Mtihani wa Mzee Bakari : l'épreuve de l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2a7-q1",
        "type": "multiple-choice",
        "question": "The elder's test. You arrive while Mzee Bakari and two friends sit on the baraza. What do you say?",
        "questionFr": "L'épreuve de l'ancien. Tu arrives quand Mzee Bakari et deux amis sont assis sur le baraza. Que dis-tu ?",
        "correctAnswer": "Shikamoo, wazee",
        "options": [
          "Shikamoo, wazee",
          "Mambo, wazee",
          "Poa",
          "Kwa heri"
        ],
        "explain": "\"Wazee\" = elders (more than one). Shikamoo to elders, always.",
        "explainFr": "« Wazee » = les anciens (plusieurs). Shikamoo aux anciens, toujours.",
        "talk": {
          "who": "elder",
          "line": "Marahaba! Karibu.",
          "wave": true,
          "reply": "Asante!"
        }
      },
      {
        "id": "sw-k2a7-m1",
        "type": "multiple-choice",
        "question": "What does \"Si kitu\" mean?",
        "questionFr": "Que veut dire « Si kitu » ?",
        "correctAnswer": "It's nothing",
        "options": [
          "It's nothing",
          "Take",
          "Sweet potato",
          "May I have water?"
        ],
        "correctAnswerFr": "Ce n'est rien",
        "optionsFr": [
          "Ce n'est rien",
          "Prends",
          "Patate douce",
          "Puis-je avoir de l'eau ?"
        ],
        "explain": "\"Si kitu\" = it is nothing: another answer to \"Asante\".",
        "explainFr": "« Si kitu » = ce n'est rien : une autre réponse à « Asante »."
      },
      {
        "id": "sw-k2a7-m2",
        "type": "multiple-choice",
        "question": "What does \"Furaha\" mean?",
        "questionFr": "Que veut dire « Furaha » ?",
        "correctAnswer": "Joy",
        "options": [
          "Joy",
          "Song",
          "Beat, hit",
          "Drum, dance"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Joie",
          "Chanson",
          "Frappe",
          "Tambour, danse"
        ],
        "explain": "\"Furaha\" = Joy.",
        "explainFr": "« Furaha » = Joie."
      },
      {
        "id": "sw-k2a7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Make yourself comfortable\" in Swahili?",
        "questionFr": "Comment dit-on « Mets-toi à l'aise » en swahili ?",
        "correctAnswer": "Starehe",
        "options": [
          "Mlango wa kuchonga",
          "Karibu ndani",
          "Hodi",
          "Starehe"
        ],
        "explain": "\"Starehe\" = comfort: the host says it so the guest relaxes.",
        "explainFr": "« Starehe » = confort : l'hôte le dit pour que l'invité se détende."
      },
      {
        "id": "sw-k2a7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Carved door\" in Swahili?",
        "questionFr": "Comment dit-on « Porte sculptée » en swahili ?",
        "correctAnswer": "Mlango wa kuchonga",
        "options": [
          "Mlango wa kuchonga",
          "Karibu ndani",
          "Starehe",
          "Ingia"
        ],
        "explain": "\"Kuchonga\" = to carve: the heavy carved doors of the Swahili coast.",
        "explainFr": "« Kuchonga » = sculpter : les lourdes portes sculptées de la côte swahili."
      },
      {
        "id": "sw-k2a7-m5",
        "type": "multiple-choice",
        "question": "Hamisi brings his tall drum to the baraza. What is it called?",
        "questionFr": "Hamisi apporte son grand tambour sur le baraza. Comment s'appelle-t-il ?",
        "correctAnswer": "Ngoma",
        "options": [
          "Ngoma",
          "Wimbo",
          "Kahawa",
          "Baraza"
        ]
      },
      {
        "id": "sw-k2a7-m6",
        "type": "multiple-choice",
        "question": "What does \"Moto\" mean?",
        "questionFr": "Que veut dire « Moto » ?",
        "correctAnswer": "Hot, fire",
        "options": [
          "Dates",
          "Coconut sweets",
          "Coffee",
          "Hot, fire"
        ],
        "correctAnswerFr": "Chaud, feu",
        "optionsFr": [
          "Dattes",
          "Bonbons à la noix de coco",
          "Café",
          "Chaud, feu"
        ],
        "explain": "\"Moto\" = Hot, fire.",
        "explainFr": "« Moto » = Chaud, feu."
      },
      {
        "id": "sw-k2a7-m7",
        "type": "multiple-choice",
        "question": "What does \"Kikombe\" mean?",
        "questionFr": "Que veut dire « Kikombe » ?",
        "correctAnswer": "Cup",
        "options": [
          "Dates",
          "Cup",
          "Coffee",
          "Stone bench"
        ],
        "correctAnswerFr": "Tasse",
        "optionsFr": [
          "Dattes",
          "Tasse",
          "Café",
          "Banc de pierre"
        ],
        "explain": "\"Kikombe\" = Cup.",
        "explainFr": "« Kikombe » = Tasse."
      },
      {
        "id": "sw-k2a7-m8",
        "type": "multiple-choice",
        "question": "What does \"Shukrani\" mean?",
        "questionFr": "Que veut dire « Shukrani » ?",
        "correctAnswer": "Thanks, gratitude",
        "options": [
          "Thank you very much",
          "Thanks, gratitude",
          "Take",
          "May I have water?"
        ],
        "correctAnswerFr": "Remerciements",
        "optionsFr": [
          "Merci beaucoup",
          "Remerciements",
          "Prends",
          "Puis-je avoir de l'eau ?"
        ],
        "explain": "\"Shukrani\" = Thanks, gratitude.",
        "explainFr": "« Shukrani » = Remerciements."
      },
      {
        "id": "sw-k2a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Joy\" in Swahili?",
        "questionFr": "Comment dit-on « Joie » en swahili ?",
        "correctAnswer": "Furaha",
        "options": [
          "Piga",
          "Imba",
          "Wimbo",
          "Furaha"
        ],
        "explain": "\"Furaha\" = Joy.",
        "explainFr": "« Furaha » = Joie."
      },
      {
        "id": "sw-k2a7-m10",
        "type": "multiple-choice",
        "question": "Do what Hamisi says: \"Simama! Cheza ngoma!\"",
        "questionFr": "Fais ce que dit Hamisi : « Simama! Cheza ngoma! »",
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
        "explain": "Hamisi plays: dance!",
        "explainFr": "Hamisi joue : danse !",
        "act": {
          "scene": "obi",
          "line": "Simama! Cheza ngoma!",
          "npc": "obinna"
        }
      },
      {
        "id": "sw-k2a7-m11",
        "type": "multiple-choice",
        "question": "What does \"Chukua\" mean?",
        "questionFr": "Que veut dire « Chukua » ?",
        "correctAnswer": "Take",
        "options": [
          "Sweet potato",
          "It's nothing",
          "Take",
          "May I have water?"
        ],
        "correctAnswerFr": "Prends",
        "optionsFr": [
          "Patate douce",
          "Ce n'est rien",
          "Prends",
          "Puis-je avoir de l'eau ?"
        ],
        "explain": "\"Chukua\" = Take.",
        "explainFr": "« Chukua » = Prends."
      },
      {
        "id": "sw-k2a7-m12",
        "type": "multiple-choice",
        "question": "What does \"Mlango wa kuchonga\" mean?",
        "questionFr": "Que veut dire « Mlango wa kuchonga » ?",
        "correctAnswer": "Carved door",
        "options": [
          "May I come in?",
          "Enter",
          "Carved door",
          "Welcome inside"
        ],
        "correctAnswerFr": "Porte sculptée",
        "optionsFr": [
          "Je peux entrer ?",
          "Entre",
          "Porte sculptée",
          "Bienvenue, entre"
        ],
        "explain": "\"Kuchonga\" = to carve: the heavy carved doors of the Swahili coast.",
        "explainFr": "« Kuchonga » = sculpter : les lourdes portes sculptées de la côte swahili."
      },
      {
        "id": "sw-k2a7-m13",
        "type": "multiple-choice",
        "question": "What does \"Cheza\" mean?",
        "questionFr": "Que veut dire « Cheza » ?",
        "correctAnswer": "Dance, play",
        "options": [
          "Dance, play",
          "Song",
          "Sing",
          "Drum, dance"
        ],
        "correctAnswerFr": "Danse, joue",
        "optionsFr": [
          "Danse, joue",
          "Chanson",
          "Chante",
          "Tambour, danse"
        ],
        "explain": "\"Cheza\" = Dance, play.",
        "explainFr": "« Cheza » = Danse, joue."
      },
      {
        "id": "sw-k2a7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Sweet, tasty\" in Swahili?",
        "questionFr": "Comment dit-on « Sucré, bon » en swahili ?",
        "correctAnswer": "Tamu",
        "options": [
          "Tamu",
          "Moto",
          "Kahawa",
          "Baraza"
        ],
        "explain": "\"Tamu\" = Sweet, tasty.",
        "explainFr": "« Tamu » = Sucré, bon."
      },
      {
        "id": "sw-k2a7-m15",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Kaa kitako.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Kaa kitako. »",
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
          "line": "Kaa kitako.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2a7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Coffee\" in Swahili?",
        "questionFr": "Comment dit-on « Café » en swahili ?",
        "correctAnswer": "Kahawa",
        "options": [
          "Kashata",
          "Moto",
          "Kahawa",
          "Kikombe"
        ],
        "explain": "\"Kahawa\" = Coffee.",
        "explainFr": "« Kahawa » = Café."
      },
      {
        "id": "sw-k2a7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (politely)\" in Swahili?",
        "questionFr": "Comment dit-on « Assieds-toi (poliment) » en swahili ?",
        "correctAnswer": "Kaa kitako",
        "options": [
          "Kaa kitako",
          "Mlango wa kuchonga",
          "Hodi",
          "Karibu ndani"
        ],
        "explain": "\"Kaa kitako\" = sit down: a soft, polite way to say it.",
        "explainFr": "« Kaa kitako » = assieds-toi : une façon douce et polie."
      },
      {
        "id": "sw-k2a7-m18",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Swahili",
        "questionFr": "Écris « Merci beaucoup » en swahili",
        "correctAnswer": "Asante sana",
        "explain": "\"Asante sana\" = Thank you very much.",
        "explainFr": "« Asante sana » = Merci beaucoup."
      },
      {
        "id": "sw-k2a7-q20",
        "type": "multiple-choice",
        "question": "Mzee Bakari: \"Wewe ni mwenye adabu!\" What are you?",
        "questionFr": "Mzee Bakari : « Wewe ni mwenye adabu ! » Que es-tu ?",
        "correctAnswer": "Well-mannered",
        "options": [
          "Well-mannered",
          "Hungry",
          "Late",
          "Lost"
        ],
        "correctAnswerFr": "Bien élevé",
        "optionsFr": [
          "Bien élevé",
          "Affamé",
          "En retard",
          "Perdu"
        ],
        "explain": "\"Mwenye adabu\" = one with good manners: your title for this stage!",
        "explainFr": "« Mwenye adabu » = qui a de bonnes manières : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Vizuri! Wewe ni mwenye adabu!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "sw-k2b-1",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Nani? Nini? Who and what",
    "titleFr": "Nani ? Nini ? Qui et quoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2b1-q1",
        "type": "multiple-choice",
        "question": "Juma points at Hamisi. What is he asking?",
        "questionFr": "Juma montre Hamisi du doigt. Que demande-t-il ?",
        "correctAnswer": "Who is this?",
        "options": [
          "Who is this?",
          "What is this?",
          "Where is he?",
          "How many?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qui est-ce ?",
          "Qu'est-ce que c'est ?",
          "Où est-il ?",
          "Combien ?"
        ],
        "talk": {
          "who": "ugo",
          "line": "Huyu ni nani?",
          "reply": "Ni Hamisi!"
        }
      },
      {
        "id": "sw-k2b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Nani?\" mean?",
        "questionFr": "Que veut dire « Nani? » ?",
        "correctAnswer": "Who?",
        "options": [
          "What is this?",
          "This is a chair",
          "Who is this?",
          "Who?"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "C'est une chaise",
          "Qui est-ce ?",
          "Qui ?"
        ],
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "sw-k2b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Nini?\" mean?",
        "questionFr": "Que veut dire « Nini? » ?",
        "correctAnswer": "What?",
        "options": [
          "Who?",
          "What?",
          "What is this?",
          "This is my friend"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Qui ?",
          "Quoi ?",
          "Qu'est-ce que c'est ?",
          "C'est mon ami"
        ],
        "explain": "\"Nini?\" = What?",
        "explainFr": "« Nini? » = Quoi ?"
      },
      {
        "id": "sw-k2b1-q4",
        "type": "multiple-choice",
        "question": "What does \"Huyu ni nani?\" mean?",
        "questionFr": "Que veut dire « Huyu ni nani? » ?",
        "correctAnswer": "Who is this?",
        "options": [
          "Who is this?",
          "This is a chair",
          "This is my friend",
          "What is this?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "Qui est-ce ?",
          "C'est une chaise",
          "C'est mon ami",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Huyu\" = this (person).",
        "explainFr": "« Huyu » = celui-ci (une personne)."
      },
      {
        "id": "sw-k2b1-q5",
        "type": "multiple-choice",
        "question": "Zawadi holds up a cup: \"Hiki ni nini?\" Answer:",
        "questionFr": "Zawadi montre une tasse : « Hiki ni nini ? » Réponds :",
        "correctAnswer": "Ni kikombe",
        "options": [
          "Ni kikombe",
          "Ni kiti",
          "Ni mlango",
          "Ni taa"
        ],
        "talk": {
          "who": "ada",
          "line": "Hiki ni nini?"
        }
      },
      {
        "id": "sw-k2b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Hiki ni nini?\" mean?",
        "questionFr": "Que veut dire « Hiki ni nini? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "This is a chair",
          "What is this?",
          "What?",
          "Who?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "C'est une chaise",
          "Qu'est-ce que c'est ?",
          "Quoi ?",
          "Qui ?"
        ],
        "explain": "\"Hiki\" = this (thing).",
        "explainFr": "« Hiki » = ceci (une chose)."
      },
      {
        "id": "sw-k2b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Huyu ni rafiki yangu\" mean?",
        "questionFr": "Que veut dire « Huyu ni rafiki yangu » ?",
        "correctAnswer": "This is my friend",
        "options": [
          "This is my friend",
          "Who is this?",
          "This is a chair",
          "What?"
        ],
        "correctAnswerFr": "C'est mon ami",
        "optionsFr": [
          "C'est mon ami",
          "Qui est-ce ?",
          "C'est une chaise",
          "Quoi ?"
        ],
        "explain": "\"Huyu ni rafiki yangu\" = This is my friend.",
        "explainFr": "« Huyu ni rafiki yangu » = C'est mon ami."
      },
      {
        "id": "sw-k2b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Hiki ni kiti\" mean?",
        "questionFr": "Que veut dire « Hiki ni kiti » ?",
        "correctAnswer": "This is a chair",
        "options": [
          "What?",
          "Who?",
          "What is this?",
          "This is a chair"
        ],
        "correctAnswerFr": "C'est une chaise",
        "optionsFr": [
          "Quoi ?",
          "Qui ?",
          "Qu'est-ce que c'est ?",
          "C'est une chaise"
        ],
        "explain": "\"Hiki ni kiti\" = This is a chair.",
        "explainFr": "« Hiki ni kiti » = C'est une chaise."
      },
      {
        "id": "sw-k2b1-q9",
        "type": "multiple-choice",
        "question": "\"Huyu\" or \"hiki\": which one for a person?",
        "questionFr": "« Huyu » ou « hiki » : lequel pour une personne ?",
        "correctAnswer": "Huyu",
        "options": [
          "Huyu",
          "Hiki",
          "Both",
          "Neither"
        ],
        "correctAnswerFr": "Huyu",
        "optionsFr": [
          "Huyu",
          "Hiki",
          "Les deux",
          "Aucun"
        ],
        "explain": "Swahili nouns come in classes: people (huyu, mtu) and things like kiti / kikombe (hiki). The word for \"this\" changes with the class.",
        "explainFr": "Les noms swahili sont en classes : les personnes (huyu, mtu) et des choses comme kiti / kikombe (hiki). Le mot « ce » change avec la classe."
      },
      {
        "id": "sw-k2b1-q10",
        "type": "type-answer",
        "question": "Type \"What?\" in Swahili",
        "questionFr": "Écris « Quoi ? » en swahili",
        "correctAnswer": "Nini",
        "explain": "\"Nini?\" = What?",
        "explainFr": "« Nini? » = Quoi ?"
      },
      {
        "id": "sw-k2b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"This is a chair\" in Swahili?",
        "questionFr": "Comment dit-on « C'est une chaise » en swahili ?",
        "correctAnswer": "Hiki ni kiti",
        "options": [
          "Nani?",
          "Hiki ni nini?",
          "Hiki ni kiti",
          "Nini?"
        ],
        "explain": "\"Hiki ni kiti\" = This is a chair.",
        "explainFr": "« Hiki ni kiti » = C'est une chaise."
      },
      {
        "id": "sw-k2b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Who is this?\" in Swahili?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en swahili ?",
        "correctAnswer": "Huyu ni nani?",
        "options": [
          "Nani?",
          "Nini?",
          "Huyu ni rafiki yangu",
          "Huyu ni nani?"
        ],
        "explain": "\"Huyu\" = this (person).",
        "explainFr": "« Huyu » = celui-ci (une personne)."
      },
      {
        "id": "sw-k2b1-q13",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Lete kile kikombe.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Lete kile kikombe. »",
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
        "explain": "\"Kile\" = that (thing).",
        "explainFr": "« Kile » = cela (une chose).",
        "act": {
          "scene": "obi",
          "line": "Lete kile kikombe.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Swahili?",
        "questionFr": "Comment dit-on « Quoi ? » en swahili ?",
        "correctAnswer": "Nini?",
        "options": [
          "Nani?",
          "Huyu ni rafiki yangu",
          "Nini?",
          "Hiki ni kiti"
        ],
        "explain": "\"Nini?\" = What?",
        "explainFr": "« Nini? » = Quoi ?"
      },
      {
        "id": "sw-k2b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"This is my friend\" in Swahili?",
        "questionFr": "Comment dit-on « C'est mon ami » en swahili ?",
        "correctAnswer": "Huyu ni rafiki yangu",
        "options": [
          "Nini?",
          "Huyu ni rafiki yangu",
          "Huyu ni nani?",
          "Hiki ni kiti"
        ],
        "explain": "\"Huyu ni rafiki yangu\" = This is my friend.",
        "explainFr": "« Huyu ni rafiki yangu » = C'est mon ami."
      },
      {
        "id": "sw-k2b1-q16",
        "type": "type-answer",
        "question": "Type \"Who is this?\" in Swahili",
        "questionFr": "Écris « Qui est-ce ? » en swahili",
        "correctAnswer": "Huyu ni nani",
        "explain": "\"Huyu\" = this (person).",
        "explainFr": "« Huyu » = celui-ci (une personne)."
      },
      {
        "id": "sw-k2b1-q17",
        "type": "type-answer",
        "question": "Ask: \"What is this?\"",
        "questionFr": "Demande : « Qu'est-ce que c'est ? »",
        "correctAnswer": "Hiki ni nini"
      },
      {
        "id": "sw-k2b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Swahili?",
        "questionFr": "Comment dit-on « Qui ? » en swahili ?",
        "correctAnswer": "Nani?",
        "options": [
          "Hiki ni nini?",
          "Hiki ni kiti",
          "Nani?",
          "Huyu ni nani?"
        ],
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "sw-k2b1-q19",
        "type": "type-answer",
        "question": "Type \"Who?\" in Swahili",
        "questionFr": "Écris « Qui ? » en swahili",
        "correctAnswer": "Nani",
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "sw-k2b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"What is this?\" in Swahili?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en swahili ?",
        "correctAnswer": "Hiki ni nini?",
        "options": [
          "Hiki ni kiti",
          "Huyu ni nani?",
          "Hiki ni nini?",
          "Nani?"
        ],
        "explain": "\"Hiki\" = this (thing).",
        "explainFr": "« Hiki » = ceci (une chose)."
      }
    ]
  },
  {
    "id": "sw-k2b-2",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Iko wapi? Where is it?",
    "titleFr": "Iko wapi ? Où est-ce ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2b2-q1",
        "type": "multiple-choice",
        "question": "What does \"Wapi?\" mean?",
        "questionFr": "Que veut dire « Wapi? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where is it?",
          "Where?",
          "Near",
          "In front, ahead"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où est-il ?",
          "Où ?",
          "Près de",
          "Devant"
        ],
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      },
      {
        "id": "sw-k2b2-q2",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
        "explain": "The market is ahead: \"liko mbele\" = it is in front.",
        "explainFr": "Le marché est devant : « liko mbele » = il est devant.",
        "place": {
          "kind": "road",
          "line": "Soko liko mbele. Nenda!"
        }
      },
      {
        "id": "sw-k2b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Iko wapi?\" mean?",
        "questionFr": "Que veut dire « Iko wapi? » ?",
        "correctAnswer": "Where is it?",
        "options": [
          "Where are you going?",
          "Where is it?",
          "Near",
          "Where?"
        ],
        "correctAnswerFr": "Où est-il ?",
        "optionsFr": [
          "Où vas-tu ?",
          "Où est-il ?",
          "Près de",
          "Où ?"
        ],
        "explain": "\"Iko wapi?\" = where is it (a thing in class n-, like shule, nyumba).",
        "explainFr": "« Iko wapi ? » = où est-ce ?"
      },
      {
        "id": "sw-k2b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Mbele\" mean?",
        "questionFr": "Que veut dire « Mbele » ?",
        "correctAnswer": "In front, ahead",
        "options": [
          "Where is it?",
          "Far",
          "Where?",
          "In front, ahead"
        ],
        "correctAnswerFr": "Devant",
        "optionsFr": [
          "Où est-il ?",
          "Loin",
          "Où ?",
          "Devant"
        ],
        "explain": "\"Mbele\" = In front, ahead.",
        "explainFr": "« Mbele » = Devant."
      },
      {
        "id": "sw-k2b2-q5",
        "type": "multiple-choice",
        "question": "Juma asks \"Unaenda wapi?\" What does he want to know?",
        "questionFr": "Juma demande « Unaenda wapi ? » Que veut-il savoir ?",
        "correctAnswer": "Where you are going",
        "options": [
          "Where you are going",
          "Who you are",
          "What you eat",
          "When you sleep"
        ],
        "correctAnswerFr": "Où tu vas",
        "optionsFr": [
          "Où tu vas",
          "Qui tu es",
          "Ce que tu manges",
          "Quand tu dors"
        ],
        "talk": {
          "who": "ugo",
          "line": "Unaenda wapi?",
          "reply": "Sokoni!"
        }
      },
      {
        "id": "sw-k2b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Karibu na\" mean?",
        "questionFr": "Que veut dire « Karibu na » ?",
        "correctAnswer": "Near",
        "options": [
          "Where is it?",
          "Near",
          "Far",
          "In front, ahead"
        ],
        "correctAnswerFr": "Près de",
        "optionsFr": [
          "Où est-il ?",
          "Près de",
          "Loin",
          "Devant"
        ],
        "explain": "\"Karibu na\" = near to (karibu also = welcome).",
        "explainFr": "« Karibu na » = près de (karibu = aussi bienvenue)."
      },
      {
        "id": "sw-k2b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Mbali\" mean?",
        "questionFr": "Que veut dire « Mbali » ?",
        "correctAnswer": "Far",
        "options": [
          "In front, ahead",
          "Where?",
          "Far",
          "Where are you going?"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Devant",
          "Où ?",
          "Loin",
          "Où vas-tu ?"
        ],
        "explain": "\"Mbali\" = Far.",
        "explainFr": "« Mbali » = Loin."
      },
      {
        "id": "sw-k2b2-q8",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
          "line": "Shule iko kulia."
        }
      },
      {
        "id": "sw-k2b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Unaenda wapi?\" mean?",
        "questionFr": "Que veut dire « Unaenda wapi? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "In front, ahead",
          "Where is it?",
          "Near",
          "Where are you going?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Devant",
          "Où est-il ?",
          "Près de",
          "Où vas-tu ?"
        ],
        "explain": "\"Unaenda wapi?\" = Where are you going?",
        "explainFr": "« Unaenda wapi? » = Où vas-tu ?"
      },
      {
        "id": "sw-k2b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Swahili?",
        "questionFr": "Comment dit-on « Où vas-tu ? » en swahili ?",
        "correctAnswer": "Unaenda wapi?",
        "options": [
          "Karibu na",
          "Wapi?",
          "Unaenda wapi?",
          "Iko wapi?"
        ],
        "explain": "\"Unaenda wapi?\" = Where are you going?",
        "explainFr": "« Unaenda wapi? » = Où vas-tu ?"
      },
      {
        "id": "sw-k2b2-q11",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
        "explain": "Home is to the left.",
        "explainFr": "La maison est à gauche.",
        "place": {
          "kind": "road",
          "line": "Nyumbani ni kushoto."
        }
      },
      {
        "id": "sw-k2b2-q12",
        "type": "type-answer",
        "question": "Type \"Where?\" in Swahili",
        "questionFr": "Écris « Où ? » en swahili",
        "correctAnswer": "Wapi",
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      },
      {
        "id": "sw-k2b2-q13",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Swahili",
        "questionFr": "Écris « Où est-il ? » en swahili",
        "correctAnswer": "Iko wapi",
        "explain": "\"Iko wapi?\" = where is it (a thing in class n-, like shule, nyumba).",
        "explainFr": "« Iko wapi ? » = où est-ce ?"
      },
      {
        "id": "sw-k2b2-q14",
        "type": "multiple-choice",
        "question": "\"Soko ni mbali?\" \"Hapana, ni karibu.\" Is the market far?",
        "questionFr": "« Soko ni mbali ? » « Hapana, ni karibu. » Le marché est-il loin ?",
        "correctAnswer": "No, it is near",
        "options": [
          "No, it is near",
          "Yes, very far",
          "It is closed",
          "It is behind you"
        ],
        "correctAnswerFr": "Non, il est près",
        "optionsFr": [
          "Non, il est près",
          "Oui, très loin",
          "Il est fermé",
          "Il est derrière toi"
        ]
      },
      {
        "id": "sw-k2b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"In front, ahead\" in Swahili?",
        "questionFr": "Comment dit-on « Devant » en swahili ?",
        "correctAnswer": "Mbele",
        "options": [
          "Mbele",
          "Mbali",
          "Wapi?",
          "Karibu na"
        ],
        "explain": "\"Mbele\" = In front, ahead.",
        "explainFr": "« Mbele » = Devant."
      },
      {
        "id": "sw-k2b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Near\" in Swahili?",
        "questionFr": "Comment dit-on « Près de » en swahili ?",
        "correctAnswer": "Karibu na",
        "options": [
          "Iko wapi?",
          "Mbele",
          "Karibu na",
          "Wapi?"
        ],
        "explain": "\"Karibu na\" = near to (karibu also = welcome).",
        "explainFr": "« Karibu na » = près de (karibu = aussi bienvenue)."
      },
      {
        "id": "sw-k2b2-q17",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
        "explain": "\"Rudi nyuma\" = go back.",
        "explainFr": "« Rudi nyuma » = reviens en arrière.",
        "place": {
          "kind": "road",
          "line": "Hapana! Rudi nyuma."
        }
      },
      {
        "id": "sw-k2b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Swahili?",
        "questionFr": "Comment dit-on « Loin » en swahili ?",
        "correctAnswer": "Mbali",
        "options": [
          "Mbali",
          "Iko wapi?",
          "Karibu na",
          "Mbele"
        ],
        "explain": "\"Mbali\" = Far.",
        "explainFr": "« Mbali » = Loin."
      },
      {
        "id": "sw-k2b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Swahili?",
        "questionFr": "Comment dit-on « Où ? » en swahili ?",
        "correctAnswer": "Wapi?",
        "options": [
          "Mbele",
          "Iko wapi?",
          "Wapi?",
          "Unaenda wapi?"
        ],
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      },
      {
        "id": "sw-k2b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Swahili?",
        "questionFr": "Comment dit-on « Où est-il ? » en swahili ?",
        "correctAnswer": "Iko wapi?",
        "options": [
          "Mbali",
          "Iko wapi?",
          "Wapi?",
          "Unaenda wapi?"
        ],
        "explain": "\"Iko wapi?\" = where is it (a thing in class n-, like shule, nyumba).",
        "explainFr": "« Iko wapi ? » = où est-ce ?"
      }
    ]
  },
  {
    "id": "sw-k2b-3",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ngapi? Counting things",
    "titleFr": "Ngapi ? Compter les choses",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Ngapi?\" mean?",
        "questionFr": "Que veut dire « Ngapi? » ?",
        "correctAnswer": "How many?",
        "options": [
          "One (thing)",
          "How many?",
          "Sweet potatoes",
          "Five (things)"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Un (objet)",
          "Combien ?",
          "Patates douces",
          "Cinq (objets)"
        ],
        "explain": "\"-ngapi\" = how many; it takes the class prefix: viazi vingapi? (how many sweet potatoes?)",
        "explainFr": "« -ngapi » = combien ; il prend le préfixe : viazi vingapi ?"
      },
      {
        "id": "sw-k2b3-q2",
        "type": "multiple-choice",
        "question": "Mzee Bakari asks: \"Nipe kiazi kimoja.\" Give the right number.",
        "questionFr": "Mzee Bakari demande : « Nipe kiazi kimoja. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Kimoja\" = one: kiazi kimoja = one sweet potato. The number comes AFTER the thing.",
        "explainFr": "« Kimoja » = un : kiazi kimoja = une patate douce. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "obi",
          "line": "Nipe kiazi kimoja.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "sw-k2b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Kimoja\" mean?",
        "questionFr": "Que veut dire « Kimoja » ?",
        "correctAnswer": "One (thing)",
        "options": [
          "Two (things)",
          "Five (things)",
          "How many?",
          "One (thing)"
        ],
        "correctAnswerFr": "Un (objet)",
        "optionsFr": [
          "Deux (objets)",
          "Cinq (objets)",
          "Combien ?",
          "Un (objet)"
        ],
        "explain": "\"Kimoja\" = one, for a ki- thing: kiazi kimoja.",
        "explainFr": "« Kimoja » = un, pour un objet en ki- : kiazi kimoja."
      },
      {
        "id": "sw-k2b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Viwili\" mean?",
        "questionFr": "Que veut dire « Viwili » ?",
        "correctAnswer": "Two (things)",
        "options": [
          "How many?",
          "Two (things)",
          "Four (things)",
          "Three (things)"
        ],
        "correctAnswerFr": "Deux (objets)",
        "optionsFr": [
          "Combien ?",
          "Deux (objets)",
          "Quatre (objets)",
          "Trois (objets)"
        ],
        "explain": "\"Viwili\" = two, for vi- things: viazi viwili.",
        "explainFr": "« Viwili » = deux, pour des objets en vi- : viazi viwili."
      },
      {
        "id": "sw-k2b3-q5",
        "type": "multiple-choice",
        "question": "Zawadi asks: \"Nipe viazi viwili.\" Give the right number.",
        "questionFr": "Zawadi demande : « Nipe viazi viwili. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Viazi viwili = two sweet potatoes (mbili becomes viwili with vi- things).",
        "explainFr": "Viazi viwili = deux patates douces.",
        "act": {
          "scene": "obi",
          "line": "Nipe viazi viwili.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "sw-k2b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Vitatu\" mean?",
        "questionFr": "Que veut dire « Vitatu » ?",
        "correctAnswer": "Three (things)",
        "options": [
          "How many?",
          "One (thing)",
          "Sweet potatoes",
          "Three (things)"
        ],
        "correctAnswerFr": "Trois (objets)",
        "optionsFr": [
          "Combien ?",
          "Un (objet)",
          "Patates douces",
          "Trois (objets)"
        ],
        "explain": "\"Vitatu\" = Three (things).",
        "explainFr": "« Vitatu » = Trois (objets)."
      },
      {
        "id": "sw-k2b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Vinne\" mean?",
        "questionFr": "Que veut dire « Vinne » ?",
        "correctAnswer": "Four (things)",
        "options": [
          "Sweet potatoes",
          "Four (things)",
          "Three (things)",
          "One (thing)"
        ],
        "correctAnswerFr": "Quatre (objets)",
        "optionsFr": [
          "Patates douces",
          "Quatre (objets)",
          "Trois (objets)",
          "Un (objet)"
        ],
        "explain": "\"Vinne\" = Four (things).",
        "explainFr": "« Vinne » = Quatre (objets)."
      },
      {
        "id": "sw-k2b3-q8",
        "type": "multiple-choice",
        "question": "Juma asks: \"Viazi vitatu, tafadhali.\" Give the right number.",
        "questionFr": "Juma demande : « Viazi vitatu, tafadhali. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Viazi vitatu = three sweet potatoes.",
        "explainFr": "Viazi vitatu = trois patates douces.",
        "act": {
          "scene": "obi",
          "line": "Viazi vitatu, tafadhali.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "sw-k2b3-q9",
        "type": "multiple-choice",
        "question": "What does \"Vitano\" mean?",
        "questionFr": "Que veut dire « Vitano » ?",
        "correctAnswer": "Five (things)",
        "options": [
          "Four (things)",
          "Five (things)",
          "How many?",
          "Sweet potatoes"
        ],
        "correctAnswerFr": "Cinq (objets)",
        "optionsFr": [
          "Quatre (objets)",
          "Cinq (objets)",
          "Combien ?",
          "Patates douces"
        ],
        "explain": "\"Vitano\" = Five (things).",
        "explainFr": "« Vitano » = Cinq (objets)."
      },
      {
        "id": "sw-k2b3-q10",
        "type": "multiple-choice",
        "question": "What does \"Viazi\" mean?",
        "questionFr": "Que veut dire « Viazi » ?",
        "correctAnswer": "Sweet potatoes",
        "options": [
          "Sweet potatoes",
          "Two (things)",
          "One (thing)",
          "Three (things)"
        ],
        "correctAnswerFr": "Patates douces",
        "optionsFr": [
          "Patates douces",
          "Deux (objets)",
          "Un (objet)",
          "Trois (objets)"
        ],
        "explain": "\"Viazi\" = Sweet potatoes.",
        "explainFr": "« Viazi » = Patates douces."
      },
      {
        "id": "sw-k2b3-q11",
        "type": "multiple-choice",
        "question": "Why \"viwili\" and not \"mbili\" with viazi?",
        "questionFr": "Pourquoi « viwili » et pas « mbili » avec viazi ?",
        "correctAnswer": "The number takes the vi- of viazi",
        "options": [
          "The number takes the vi- of viazi",
          "It is a mistake",
          "It means three",
          "It is the past tense"
        ],
        "correctAnswerFr": "Le nombre prend le vi- de viazi",
        "optionsFr": [
          "Le nombre prend le vi- de viazi",
          "C'est une erreur",
          "Ça veut dire trois",
          "C'est le passé"
        ],
        "explain": "In Swahili the number agrees with the noun: viazi viwili, vitatu, vinne, vitano. With other classes it is ndizi mbili, watoto wawili.",
        "explainFr": "En swahili, le nombre s'accorde avec le nom : viazi viwili, vitatu, vinne, vitano. Avec d'autres classes : ndizi mbili, watoto wawili."
      },
      {
        "id": "sw-k2b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sweet potatoes\" in Swahili?",
        "questionFr": "Comment dit-on « Patates douces » en swahili ?",
        "correctAnswer": "Viazi",
        "options": [
          "Vinne",
          "Vitano",
          "Ngapi?",
          "Viazi"
        ],
        "explain": "\"Viazi\" = Sweet potatoes.",
        "explainFr": "« Viazi » = Patates douces."
      },
      {
        "id": "sw-k2b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Two (things)\" in Swahili?",
        "questionFr": "Comment dit-on « Deux (objets) » en swahili ?",
        "correctAnswer": "Viwili",
        "options": [
          "Kimoja",
          "Vitatu",
          "Vitano",
          "Viwili"
        ],
        "explain": "\"Viwili\" = two, for vi- things: viazi viwili.",
        "explainFr": "« Viwili » = deux, pour des objets en vi- : viazi viwili."
      },
      {
        "id": "sw-k2b3-q14",
        "type": "multiple-choice",
        "question": "Mzee Bakari asks: \"Nataka viazi vinne.\" Give the right number.",
        "questionFr": "Mzee Bakari demande : « Nataka viazi vinne. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Nataka\" = I want. Viazi vinne = four sweet potatoes.",
        "explainFr": "« Nataka » = je veux. Viazi vinne = quatre patates douces.",
        "act": {
          "scene": "obi",
          "line": "Nataka viazi vinne.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "sw-k2b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Four (things)\" in Swahili?",
        "questionFr": "Comment dit-on « Quatre (objets) » en swahili ?",
        "correctAnswer": "Vinne",
        "options": [
          "Vitano",
          "Viazi",
          "Vinne",
          "Viwili"
        ],
        "explain": "\"Vinne\" = Four (things).",
        "explainFr": "« Vinne » = Quatre (objets)."
      },
      {
        "id": "sw-k2b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Swahili?",
        "questionFr": "Comment dit-on « Combien ? » en swahili ?",
        "correctAnswer": "Ngapi?",
        "options": [
          "Kimoja",
          "Viwili",
          "Vitano",
          "Ngapi?"
        ],
        "explain": "\"-ngapi\" = how many; it takes the class prefix: viazi vingapi? (how many sweet potatoes?)",
        "explainFr": "« -ngapi » = combien ; il prend le préfixe : viazi vingapi ?"
      },
      {
        "id": "sw-k2b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"One (thing)\" in Swahili?",
        "questionFr": "Comment dit-on « Un (objet) » en swahili ?",
        "correctAnswer": "Kimoja",
        "options": [
          "Viwili",
          "Kimoja",
          "Vinne",
          "Ngapi?"
        ],
        "explain": "\"Kimoja\" = one, for a ki- thing: kiazi kimoja.",
        "explainFr": "« Kimoja » = un, pour un objet en ki- : kiazi kimoja."
      },
      {
        "id": "sw-k2b3-q18",
        "type": "multiple-choice",
        "question": "Zawadi asks: \"Lete viazi vitano.\" Give the right number.",
        "questionFr": "Zawadi demande : « Lete viazi vitano. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Viazi vitano = five sweet potatoes.",
        "explainFr": "Viazi vitano = cinq patates douces.",
        "act": {
          "scene": "obi",
          "line": "Lete viazi vitano.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "sw-k2b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Three (things)\" in Swahili?",
        "questionFr": "Comment dit-on « Trois (objets) » en swahili ?",
        "correctAnswer": "Vitatu",
        "options": [
          "Kimoja",
          "Viazi",
          "Vinne",
          "Vitatu"
        ],
        "explain": "\"Vitatu\" = Three (things).",
        "explainFr": "« Vitatu » = Trois (objets)."
      },
      {
        "id": "sw-k2b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Five (things)\" in Swahili?",
        "questionFr": "Comment dit-on « Cinq (objets) » en swahili ?",
        "correctAnswer": "Vitano",
        "options": [
          "Vitatu",
          "Kimoja",
          "Viazi",
          "Vitano"
        ],
        "explain": "\"Vitano\" = Five (things).",
        "explainFr": "« Vitano » = Cinq (objets)."
      }
    ]
  },
  {
    "id": "sw-k2b-4",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Lini? Kwa nini? When and why",
    "titleFr": "Lini ? Kwa nini ? Quand et pourquoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2b4-q1",
        "type": "multiple-choice",
        "question": "Zawadi sees Juma wet through. What does she ask?",
        "questionFr": "Zawadi voit Juma tout mouillé. Que demande-t-elle ?",
        "correctAnswer": "What happened?",
        "options": [
          "What happened?",
          "Where are you going?",
          "What time is it?",
          "Who is this?"
        ],
        "correctAnswerFr": "Qu'est-ce qui s'est passé ?",
        "optionsFr": [
          "Qu'est-ce qui s'est passé ?",
          "Où vas-tu ?",
          "Quelle heure est-il ?",
          "Qui est-ce ?"
        ],
        "talk": {
          "who": "ada",
          "line": "Nini kimetokea?",
          "reply": "Mvua!"
        }
      },
      {
        "id": "sw-k2b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Lini?\" mean?",
        "questionFr": "Que veut dire « Lini? » ?",
        "correctAnswer": "When?",
        "options": [
          "What happened?",
          "Why?",
          "When?",
          "What time?"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "Qu'est-ce qui s'est passé ?",
          "Pourquoi ?",
          "Quand ?",
          "Quelle heure ?"
        ],
        "explain": "\"Lini?\" = When?",
        "explainFr": "« Lini? » = Quand ?"
      },
      {
        "id": "sw-k2b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Kwa nini?\" mean?",
        "questionFr": "Que veut dire « Kwa nini? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Why?",
          "Because",
          "What time?",
          "Rain"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Pourquoi ?",
          "Parce que",
          "Quelle heure ?",
          "Pluie"
        ],
        "explain": "\"Kwa nini\" = for what: why.",
        "explainFr": "« Kwa nini » = pour quoi : pourquoi."
      },
      {
        "id": "sw-k2b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Kwa sababu\" mean?",
        "questionFr": "Que veut dire « Kwa sababu » ?",
        "correctAnswer": "Because",
        "options": [
          "What happened?",
          "Because",
          "Rain",
          "Why?"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Qu'est-ce qui s'est passé ?",
          "Parce que",
          "Pluie",
          "Pourquoi ?"
        ],
        "explain": "\"Kwa sababu\" = Because.",
        "explainFr": "« Kwa sababu » = Parce que."
      },
      {
        "id": "sw-k2b4-q5",
        "type": "multiple-choice",
        "question": "\"Kwa nini umechelewa?\" \"Kwa sababu ya mvua.\" Why is Juma late?",
        "questionFr": "« Kwa nini umechelewa ? » « Kwa sababu ya mvua. » Pourquoi Juma est-il en retard ?",
        "correctAnswer": "Because of the rain",
        "options": [
          "Because of the rain",
          "Because he slept",
          "Because of the drum",
          "Because he ate"
        ],
        "correctAnswerFr": "À cause de la pluie",
        "optionsFr": [
          "À cause de la pluie",
          "Parce qu'il a dormi",
          "À cause du tambour",
          "Parce qu'il a mangé"
        ],
        "talk": {
          "who": "ugo",
          "line": "Kwa sababu ya mvua."
        }
      },
      {
        "id": "sw-k2b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Nini kimetokea?\" mean?",
        "questionFr": "Que veut dire « Nini kimetokea? » ?",
        "correctAnswer": "What happened?",
        "options": [
          "What happened?",
          "When?",
          "What time?",
          "Why?"
        ],
        "correctAnswerFr": "Qu'est-ce qui s'est passé ?",
        "optionsFr": [
          "Qu'est-ce qui s'est passé ?",
          "Quand ?",
          "Quelle heure ?",
          "Pourquoi ?"
        ],
        "explain": "\"Nini kimetokea?\" = What happened?",
        "explainFr": "« Nini kimetokea? » = Qu'est-ce qui s'est passé ?"
      },
      {
        "id": "sw-k2b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Mvua\" mean?",
        "questionFr": "Que veut dire « Mvua » ?",
        "correctAnswer": "Rain",
        "options": [
          "What happened?",
          "Why?",
          "What time?",
          "Rain"
        ],
        "correctAnswerFr": "Pluie",
        "optionsFr": [
          "Qu'est-ce qui s'est passé ?",
          "Pourquoi ?",
          "Quelle heure ?",
          "Pluie"
        ],
        "explain": "\"Mvua\" = Rain.",
        "explainFr": "« Mvua » = Pluie."
      },
      {
        "id": "sw-k2b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Saa ngapi?\" mean?",
        "questionFr": "Que veut dire « Saa ngapi? » ?",
        "correctAnswer": "What time?",
        "options": [
          "Why?",
          "When?",
          "Because",
          "What time?"
        ],
        "correctAnswerFr": "Quelle heure ?",
        "optionsFr": [
          "Pourquoi ?",
          "Quand ?",
          "Parce que",
          "Quelle heure ?"
        ],
        "explain": "\"Saa\" = hour, clock; \"saa ngapi?\" = what time?",
        "explainFr": "« Saa » = heure ; « saa ngapi ? » = quelle heure ?"
      },
      {
        "id": "sw-k2b4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"What happened?\" in Swahili?",
        "questionFr": "Comment dit-on « Qu'est-ce qui s'est passé ? » en swahili ?",
        "correctAnswer": "Nini kimetokea?",
        "options": [
          "Mvua",
          "Nini kimetokea?",
          "Kwa sababu",
          "Saa ngapi?"
        ],
        "explain": "\"Nini kimetokea?\" = What happened?",
        "explainFr": "« Nini kimetokea? » = Qu'est-ce qui s'est passé ?"
      },
      {
        "id": "sw-k2b4-q10",
        "type": "multiple-choice",
        "question": "Mzee Bakari asks \"Utarudi lini?\" What does he want to know?",
        "questionFr": "Mzee Bakari demande « Utarudi lini ? » Que veut-il savoir ?",
        "correctAnswer": "When you will come back",
        "options": [
          "When you will come back",
          "Why you came",
          "Where you live",
          "What you want"
        ],
        "correctAnswerFr": "Quand tu reviendras",
        "optionsFr": [
          "Quand tu reviendras",
          "Pourquoi tu es venu",
          "Où tu habites",
          "Ce que tu veux"
        ],
        "talk": {
          "who": "elder",
          "line": "Utarudi lini?",
          "reply": "Kesho!"
        }
      },
      {
        "id": "sw-k2b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Swahili?",
        "questionFr": "Comment dit-on « Pourquoi ? » en swahili ?",
        "correctAnswer": "Kwa nini?",
        "options": [
          "Lini?",
          "Kwa nini?",
          "Mvua",
          "Saa ngapi?"
        ],
        "explain": "\"Kwa nini\" = for what: why.",
        "explainFr": "« Kwa nini » = pour quoi : pourquoi."
      },
      {
        "id": "sw-k2b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"What time?\" in Swahili?",
        "questionFr": "Comment dit-on « Quelle heure ? » en swahili ?",
        "correctAnswer": "Saa ngapi?",
        "options": [
          "Mvua",
          "Kwa sababu",
          "Saa ngapi?",
          "Kwa nini?"
        ],
        "explain": "\"Saa\" = hour, clock; \"saa ngapi?\" = what time?",
        "explainFr": "« Saa » = heure ; « saa ngapi ? » = quelle heure ?"
      },
      {
        "id": "sw-k2b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Swahili?",
        "questionFr": "Comment dit-on « Parce que » en swahili ?",
        "correctAnswer": "Kwa sababu",
        "options": [
          "Kwa nini?",
          "Kwa sababu",
          "Mvua",
          "Nini kimetokea?"
        ],
        "explain": "\"Kwa sababu\" = Because.",
        "explainFr": "« Kwa sababu » = Parce que."
      },
      {
        "id": "sw-k2b4-q14",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Mvua inakuja! Lete kikapu.\"",
        "questionFr": "Fais ce que dit Zawadi : « Mvua inakuja! Lete kikapu. »",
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
        "explain": "\"Mvua inakuja\" = the rain is coming: bring the basket in.",
        "explainFr": "« Mvua inakuja » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Mvua inakuja! Lete kikapu.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2b4-q15",
        "type": "type-answer",
        "question": "Type \"When?\" in Swahili",
        "questionFr": "Écris « Quand ? » en swahili",
        "correctAnswer": "Lini",
        "explain": "\"Lini?\" = When?",
        "explainFr": "« Lini? » = Quand ?"
      },
      {
        "id": "sw-k2b4-q16",
        "type": "type-answer",
        "question": "Type \"Why?\" in Swahili",
        "questionFr": "Écris « Pourquoi ? » en swahili",
        "correctAnswer": "Kwa nini",
        "explain": "\"Kwa nini\" = for what: why.",
        "explainFr": "« Kwa nini » = pour quoi : pourquoi."
      },
      {
        "id": "sw-k2b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Swahili?",
        "questionFr": "Comment dit-on « Quand ? » en swahili ?",
        "correctAnswer": "Lini?",
        "options": [
          "Lini?",
          "Mvua",
          "Nini kimetokea?",
          "Kwa sababu"
        ],
        "explain": "\"Lini?\" = When?",
        "explainFr": "« Lini? » = Quand ?"
      },
      {
        "id": "sw-k2b4-q18",
        "type": "type-answer",
        "question": "Ask Juma: \"Why?\"",
        "questionFr": "Demande à Juma : « Pourquoi ? »",
        "correctAnswer": "Kwa nini"
      },
      {
        "id": "sw-k2b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Rain\" in Swahili?",
        "questionFr": "Comment dit-on « Pluie » en swahili ?",
        "correctAnswer": "Mvua",
        "options": [
          "Saa ngapi?",
          "Mvua",
          "Kwa sababu",
          "Kwa nini?"
        ],
        "explain": "\"Mvua\" = Rain.",
        "explainFr": "« Mvua » = Pluie."
      },
      {
        "id": "sw-k2b4-q20",
        "type": "type-answer",
        "question": "Type \"Because\" in Swahili",
        "questionFr": "Écris « Parce que » en swahili",
        "correctAnswer": "Kwa sababu",
        "explain": "\"Kwa sababu\" = Because.",
        "explainFr": "« Kwa sababu » = Parce que."
      }
    ]
  },
  {
    "id": "sw-k2b-5",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the question chest",
    "titleFr": "Révision : le coffre des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Viwili\" mean?",
        "questionFr": "Que veut dire « Viwili » ?",
        "correctAnswer": "Two (things)",
        "options": [
          "How many?",
          "Two (things)",
          "Four (things)",
          "Three (things)"
        ],
        "correctAnswerFr": "Deux (objets)",
        "optionsFr": [
          "Combien ?",
          "Deux (objets)",
          "Quatre (objets)",
          "Trois (objets)"
        ],
        "explain": "\"Viwili\" = two, for vi- things: viazi viwili.",
        "explainFr": "« Viwili » = deux, pour des objets en vi- : viazi viwili."
      },
      {
        "id": "sw-k2b5-q2",
        "type": "multiple-choice",
        "question": "Mzee Bakari asks: \"Nipe kiazi kimoja.\" Give the right number.",
        "questionFr": "Mzee Bakari demande : « Nipe kiazi kimoja. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Kimoja\" = one: kiazi kimoja = one sweet potato. The number comes AFTER the thing.",
        "explainFr": "« Kimoja » = un : kiazi kimoja = une patate douce. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "obi",
          "line": "Nipe kiazi kimoja.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "sw-k2b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Swahili?",
        "questionFr": "Comment dit-on « Où est-il ? » en swahili ?",
        "correctAnswer": "Iko wapi?",
        "options": [
          "Mbali",
          "Iko wapi?",
          "Wapi?",
          "Unaenda wapi?"
        ],
        "explain": "\"Iko wapi?\" = where is it (a thing in class n-, like shule, nyumba).",
        "explainFr": "« Iko wapi ? » = où est-ce ?"
      },
      {
        "id": "sw-k2b5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"What happened?\" in Swahili?",
        "questionFr": "Comment dit-on « Qu'est-ce qui s'est passé ? » en swahili ?",
        "correctAnswer": "Nini kimetokea?",
        "options": [
          "Mvua",
          "Nini kimetokea?",
          "Kwa sababu",
          "Saa ngapi?"
        ],
        "explain": "\"Nini kimetokea?\" = What happened?",
        "explainFr": "« Nini kimetokea? » = Qu'est-ce qui s'est passé ?"
      },
      {
        "id": "sw-k2b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Five (things)\" in Swahili?",
        "questionFr": "Comment dit-on « Cinq (objets) » en swahili ?",
        "correctAnswer": "Vitano",
        "options": [
          "Vitatu",
          "Kimoja",
          "Viazi",
          "Vitano"
        ],
        "explain": "\"Vitano\" = Five (things).",
        "explainFr": "« Vitano » = Cinq (objets)."
      },
      {
        "id": "sw-k2b5-q6",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Lete kile kikombe.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Lete kile kikombe. »",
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
        "explain": "\"Kile\" = that (thing).",
        "explainFr": "« Kile » = cela (une chose).",
        "act": {
          "scene": "obi",
          "line": "Lete kile kikombe.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2b5-q7",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Mvua inakuja! Lete kikapu.\"",
        "questionFr": "Fais ce que dit Zawadi : « Mvua inakuja! Lete kikapu. »",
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
        "explain": "\"Mvua inakuja\" = the rain is coming: bring the basket in.",
        "explainFr": "« Mvua inakuja » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Mvua inakuja! Lete kikapu.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Vitatu\" mean?",
        "questionFr": "Que veut dire « Vitatu » ?",
        "correctAnswer": "Three (things)",
        "options": [
          "How many?",
          "One (thing)",
          "Sweet potatoes",
          "Three (things)"
        ],
        "correctAnswerFr": "Trois (objets)",
        "optionsFr": [
          "Combien ?",
          "Un (objet)",
          "Patates douces",
          "Trois (objets)"
        ],
        "explain": "\"Vitatu\" = Three (things).",
        "explainFr": "« Vitatu » = Trois (objets)."
      },
      {
        "id": "sw-k2b5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Near\" in Swahili?",
        "questionFr": "Comment dit-on « Près de » en swahili ?",
        "correctAnswer": "Karibu na",
        "options": [
          "Iko wapi?",
          "Mbele",
          "Karibu na",
          "Wapi?"
        ],
        "explain": "\"Karibu na\" = near to (karibu also = welcome).",
        "explainFr": "« Karibu na » = près de (karibu = aussi bienvenue)."
      },
      {
        "id": "sw-k2b5-q10",
        "type": "multiple-choice",
        "question": "\"Huyu\" or \"hiki\": which one for a person?",
        "questionFr": "« Huyu » ou « hiki » : lequel pour une personne ?",
        "correctAnswer": "Huyu",
        "options": [
          "Huyu",
          "Hiki",
          "Both",
          "Neither"
        ],
        "correctAnswerFr": "Huyu",
        "optionsFr": [
          "Huyu",
          "Hiki",
          "Les deux",
          "Aucun"
        ],
        "explain": "Swahili nouns come in classes: people (huyu, mtu) and things like kiti / kikombe (hiki). The word for \"this\" changes with the class.",
        "explainFr": "Les noms swahili sont en classes : les personnes (huyu, mtu) et des choses comme kiti / kikombe (hiki). Le mot « ce » change avec la classe."
      },
      {
        "id": "sw-k2b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Swahili?",
        "questionFr": "Comment dit-on « Où ? » en swahili ?",
        "correctAnswer": "Wapi?",
        "options": [
          "Mbele",
          "Iko wapi?",
          "Wapi?",
          "Unaenda wapi?"
        ],
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      },
      {
        "id": "sw-k2b5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"What time?\" in Swahili?",
        "questionFr": "Comment dit-on « Quelle heure ? » en swahili ?",
        "correctAnswer": "Saa ngapi?",
        "options": [
          "Mvua",
          "Kwa sababu",
          "Saa ngapi?",
          "Kwa nini?"
        ],
        "explain": "\"Saa\" = hour, clock; \"saa ngapi?\" = what time?",
        "explainFr": "« Saa » = heure ; « saa ngapi ? » = quelle heure ?"
      },
      {
        "id": "sw-k2b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"In front, ahead\" in Swahili?",
        "questionFr": "Comment dit-on « Devant » en swahili ?",
        "correctAnswer": "Mbele",
        "options": [
          "Mbele",
          "Mbali",
          "Wapi?",
          "Karibu na"
        ],
        "explain": "\"Mbele\" = In front, ahead.",
        "explainFr": "« Mbele » = Devant."
      },
      {
        "id": "sw-k2b5-q14",
        "type": "multiple-choice",
        "question": "What does \"Saa ngapi?\" mean?",
        "questionFr": "Que veut dire « Saa ngapi? » ?",
        "correctAnswer": "What time?",
        "options": [
          "Why?",
          "When?",
          "Because",
          "What time?"
        ],
        "correctAnswerFr": "Quelle heure ?",
        "optionsFr": [
          "Pourquoi ?",
          "Quand ?",
          "Parce que",
          "Quelle heure ?"
        ],
        "explain": "\"Saa\" = hour, clock; \"saa ngapi?\" = what time?",
        "explainFr": "« Saa » = heure ; « saa ngapi ? » = quelle heure ?"
      },
      {
        "id": "sw-k2b5-q15",
        "type": "type-answer",
        "question": "Type \"Who?\" in Swahili",
        "questionFr": "Écris « Qui ? » en swahili",
        "correctAnswer": "Nani",
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "sw-k2b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Swahili?",
        "questionFr": "Comment dit-on « Qui ? » en swahili ?",
        "correctAnswer": "Nani?",
        "options": [
          "Hiki ni nini?",
          "Hiki ni kiti",
          "Nani?",
          "Huyu ni nani?"
        ],
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "sw-k2b5-q17",
        "type": "multiple-choice",
        "question": "What does \"Nini?\" mean?",
        "questionFr": "Que veut dire « Nini? » ?",
        "correctAnswer": "What?",
        "options": [
          "Who?",
          "What?",
          "What is this?",
          "This is my friend"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Qui ?",
          "Quoi ?",
          "Qu'est-ce que c'est ?",
          "C'est mon ami"
        ],
        "explain": "\"Nini?\" = What?",
        "explainFr": "« Nini? » = Quoi ?"
      },
      {
        "id": "sw-k2b5-q18",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
        "explain": "The market is ahead: \"liko mbele\" = it is in front.",
        "explainFr": "Le marché est devant : « liko mbele » = il est devant.",
        "place": {
          "kind": "road",
          "line": "Soko liko mbele. Nenda!"
        }
      },
      {
        "id": "sw-k2b5-q19",
        "type": "multiple-choice",
        "question": "What does \"Viazi\" mean?",
        "questionFr": "Que veut dire « Viazi » ?",
        "correctAnswer": "Sweet potatoes",
        "options": [
          "Sweet potatoes",
          "Two (things)",
          "One (thing)",
          "Three (things)"
        ],
        "correctAnswerFr": "Patates douces",
        "optionsFr": [
          "Patates douces",
          "Deux (objets)",
          "Un (objet)",
          "Trois (objets)"
        ],
        "explain": "\"Viazi\" = Sweet potatoes.",
        "explainFr": "« Viazi » = Patates douces."
      },
      {
        "id": "sw-k2b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Kwa sababu\" mean?",
        "questionFr": "Que veut dire « Kwa sababu » ?",
        "correctAnswer": "Because",
        "options": [
          "What happened?",
          "Because",
          "Rain",
          "Why?"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Qu'est-ce qui s'est passé ?",
          "Parce que",
          "Pluie",
          "Pourquoi ?"
        ],
        "explain": "\"Kwa sababu\" = Because.",
        "explainFr": "« Kwa sababu » = Parce que."
      }
    ]
  },
  {
    "id": "sw-k2b-6",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Siku ya maswali: a day of questions",
    "titleFr": "Siku ya maswali : une journée de questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2b6-q1",
        "type": "multiple-choice",
        "question": "A day of questions. A new boy sits on the baraza. Ask Juma:",
        "questionFr": "Une journée de questions. Un nouveau garçon est sur le baraza. Demande à Juma :",
        "correctAnswer": "Huyu ni nani?",
        "options": [
          "Huyu ni nani?",
          "Hiki ni nini?",
          "Iko wapi?",
          "Saa ngapi?"
        ]
      },
      {
        "id": "sw-k2b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Karibu na\" mean?",
        "questionFr": "Que veut dire « Karibu na » ?",
        "correctAnswer": "Near",
        "options": [
          "Where is it?",
          "Near",
          "Far",
          "In front, ahead"
        ],
        "correctAnswerFr": "Près de",
        "optionsFr": [
          "Où est-il ?",
          "Près de",
          "Loin",
          "Devant"
        ],
        "explain": "\"Karibu na\" = near to (karibu also = welcome).",
        "explainFr": "« Karibu na » = près de (karibu = aussi bienvenue)."
      },
      {
        "id": "sw-k2b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Two (things)\" in Swahili?",
        "questionFr": "Comment dit-on « Deux (objets) » en swahili ?",
        "correctAnswer": "Viwili",
        "options": [
          "Kimoja",
          "Vitatu",
          "Vitano",
          "Viwili"
        ],
        "explain": "\"Viwili\" = two, for vi- things: viazi viwili.",
        "explainFr": "« Viwili » = deux, pour des objets en vi- : viazi viwili."
      },
      {
        "id": "sw-k2b6-q4",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
        "explain": "School: on the right.",
        "explainFr": "L'école : à droite.",
        "place": {
          "kind": "road",
          "line": "Shule iko kulia."
        }
      },
      {
        "id": "sw-k2b6-q5",
        "type": "type-answer",
        "question": "Ask: \"What is this?\"",
        "questionFr": "Demande : « Qu'est-ce que c'est ? »",
        "correctAnswer": "Hiki ni nini"
      },
      {
        "id": "sw-k2b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Wapi?\" mean?",
        "questionFr": "Que veut dire « Wapi? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where is it?",
          "Where?",
          "Near",
          "In front, ahead"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où est-il ?",
          "Où ?",
          "Près de",
          "Devant"
        ],
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      },
      {
        "id": "sw-k2b6-q7",
        "type": "multiple-choice",
        "question": "Zawadi asks: \"Nipe viazi viwili.\" Give the right number.",
        "questionFr": "Zawadi demande : « Nipe viazi viwili. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Two sweet potatoes.",
        "explainFr": "Deux patates douces.",
        "act": {
          "scene": "obi",
          "line": "Nipe viazi viwili.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "sw-k2b6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Swahili?",
        "questionFr": "Comment dit-on « Parce que » en swahili ?",
        "correctAnswer": "Kwa sababu",
        "options": [
          "Kwa nini?",
          "Kwa sababu",
          "Mvua",
          "Nini kimetokea?"
        ],
        "explain": "\"Kwa sababu\" = Because.",
        "explainFr": "« Kwa sababu » = Parce que."
      },
      {
        "id": "sw-k2b6-q9",
        "type": "type-answer",
        "question": "Ask Juma: \"Why?\"",
        "questionFr": "Demande à Juma : « Pourquoi ? »",
        "correctAnswer": "Kwa nini"
      },
      {
        "id": "sw-k2b6-q10",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
          "line": "Soko liko mbele. Nenda!"
        }
      },
      {
        "id": "sw-k2b6-q11",
        "type": "multiple-choice",
        "question": "What does \"Nini kimetokea?\" mean?",
        "questionFr": "Que veut dire « Nini kimetokea? » ?",
        "correctAnswer": "What happened?",
        "options": [
          "What happened?",
          "When?",
          "What time?",
          "Why?"
        ],
        "correctAnswerFr": "Qu'est-ce qui s'est passé ?",
        "optionsFr": [
          "Qu'est-ce qui s'est passé ?",
          "Quand ?",
          "Quelle heure ?",
          "Pourquoi ?"
        ],
        "explain": "\"Nini kimetokea?\" = What happened?",
        "explainFr": "« Nini kimetokea? » = Qu'est-ce qui s'est passé ?"
      },
      {
        "id": "sw-k2b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Swahili?",
        "questionFr": "Comment dit-on « Quoi ? » en swahili ?",
        "correctAnswer": "Nini?",
        "options": [
          "Nani?",
          "Huyu ni rafiki yangu",
          "Nini?",
          "Hiki ni kiti"
        ],
        "explain": "\"Nini?\" = What?",
        "explainFr": "« Nini? » = Quoi ?"
      },
      {
        "id": "sw-k2b6-q13",
        "type": "multiple-choice",
        "question": "Mvua! Zawadi asks \"Nini kimetokea?\" Juma answers \"Mvua inanyesha.\" What is happening?",
        "questionFr": "Mvua ! Zawadi demande « Nini kimetokea ? » Juma répond « Mvua inanyesha. » Que se passe-t-il ?",
        "correctAnswer": "It is raining",
        "options": [
          "It is raining",
          "It is night",
          "It is hot",
          "It is market day"
        ],
        "correctAnswerFr": "Il pleut",
        "optionsFr": [
          "Il pleut",
          "C'est la nuit",
          "Il fait chaud",
          "C'est jour de marché"
        ]
      },
      {
        "id": "sw-k2b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Sweet potatoes\" in Swahili?",
        "questionFr": "Comment dit-on « Patates douces » en swahili ?",
        "correctAnswer": "Viazi",
        "options": [
          "Vinne",
          "Vitano",
          "Ngapi?",
          "Viazi"
        ],
        "explain": "\"Viazi\" = Sweet potatoes.",
        "explainFr": "« Viazi » = Patates douces."
      },
      {
        "id": "sw-k2b6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Swahili?",
        "questionFr": "Comment dit-on « Pourquoi ? » en swahili ?",
        "correctAnswer": "Kwa nini?",
        "options": [
          "Lini?",
          "Kwa nini?",
          "Mvua",
          "Saa ngapi?"
        ],
        "explain": "\"Kwa nini\" = for what: why.",
        "explainFr": "« Kwa nini » = pour quoi : pourquoi."
      },
      {
        "id": "sw-k2b6-q16",
        "type": "multiple-choice",
        "question": "Mzee Bakari asks: \"Nataka viazi vitatu.\" Give the right number.",
        "questionFr": "Mzee Bakari demande : « Nataka viazi vitatu. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three sweet potatoes for Mzee Bakari.",
        "explainFr": "Trois patates douces pour Mzee Bakari.",
        "act": {
          "scene": "obi",
          "line": "Nataka viazi vitatu.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "sw-k2b6-q17",
        "type": "type-answer",
        "question": "Type \"Who?\" in Swahili",
        "questionFr": "Écris « Qui ? » en swahili",
        "correctAnswer": "Nani",
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "sw-k2b6-q18",
        "type": "type-answer",
        "question": "Type \"Because\" in Swahili",
        "questionFr": "Écris « Parce que » en swahili",
        "correctAnswer": "Kwa sababu",
        "explain": "\"Kwa sababu\" = Because.",
        "explainFr": "« Kwa sababu » = Parce que."
      },
      {
        "id": "sw-k2b6-q19",
        "type": "multiple-choice",
        "question": "You want to know the time. What do you ask?",
        "questionFr": "Tu veux savoir l'heure. Que demandes-tu ?",
        "correctAnswer": "Saa ngapi?",
        "options": [
          "Saa ngapi?",
          "Kwa nini?",
          "Huyu ni nani?",
          "Unaenda wapi?"
        ]
      },
      {
        "id": "sw-k2b6-q20",
        "type": "multiple-choice",
        "question": "What does \"Saa ngapi?\" mean?",
        "questionFr": "Que veut dire « Saa ngapi? » ?",
        "correctAnswer": "What time?",
        "options": [
          "Why?",
          "When?",
          "Because",
          "What time?"
        ],
        "correctAnswerFr": "Quelle heure ?",
        "optionsFr": [
          "Pourquoi ?",
          "Quand ?",
          "Parce que",
          "Quelle heure ?"
        ],
        "explain": "\"Saa\" = hour, clock; \"saa ngapi?\" = what time?",
        "explainFr": "« Saa » = heure ; « saa ngapi ? » = quelle heure ?"
      }
    ]
  },
  {
    "id": "sw-k2b-7",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Mtihani wa maswali: the question test",
    "titleFr": "Mtihani wa maswali : l'épreuve des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2b7-q1",
        "type": "multiple-choice",
        "question": "The question test. Mzee Bakari holds a sweet potato: \"Hiki ni nini?\"",
        "questionFr": "L'épreuve des questions. Mzee Bakari tient une patate douce : « Hiki ni nini ? »",
        "correctAnswer": "Ni kiazi",
        "options": [
          "Ni kiazi",
          "Ni kikombe",
          "Ni kiti",
          "Ni ngoma"
        ],
        "talk": {
          "who": "elder",
          "line": "Hiki ni nini?",
          "reply": "Vizuri!"
        }
      },
      {
        "id": "sw-k2b7-m1",
        "type": "type-answer",
        "question": "Type \"Who is this?\" in Swahili",
        "questionFr": "Écris « Qui est-ce ? » en swahili",
        "correctAnswer": "Huyu ni nani",
        "explain": "\"Huyu\" = this (person).",
        "explainFr": "« Huyu » = celui-ci (une personne)."
      },
      {
        "id": "sw-k2b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Three (things)\" in Swahili?",
        "questionFr": "Comment dit-on « Trois (objets) » en swahili ?",
        "correctAnswer": "Vitatu",
        "options": [
          "Kimoja",
          "Viazi",
          "Vinne",
          "Vitatu"
        ],
        "explain": "\"Vitatu\" = Three (things).",
        "explainFr": "« Vitatu » = Trois (objets)."
      },
      {
        "id": "sw-k2b7-m3",
        "type": "multiple-choice",
        "question": "Mzee Bakari asks: \"Nataka viazi vitatu.\" Give the right number.",
        "questionFr": "Mzee Bakari demande : « Nataka viazi vitatu. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three sweet potatoes for Mzee Bakari.",
        "explainFr": "Trois patates douces pour Mzee Bakari.",
        "act": {
          "scene": "obi",
          "line": "Nataka viazi vitatu.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "sw-k2b7-m4",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Swahili",
        "questionFr": "Écris « Où est-il ? » en swahili",
        "correctAnswer": "Iko wapi",
        "explain": "\"Iko wapi?\" = where is it (a thing in class n-, like shule, nyumba).",
        "explainFr": "« Iko wapi ? » = où est-ce ?"
      },
      {
        "id": "sw-k2b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Swahili?",
        "questionFr": "Comment dit-on « Loin » en swahili ?",
        "correctAnswer": "Mbali",
        "options": [
          "Mbali",
          "Iko wapi?",
          "Karibu na",
          "Mbele"
        ],
        "explain": "\"Mbali\" = Far.",
        "explainFr": "« Mbali » = Loin."
      },
      {
        "id": "sw-k2b7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Swahili?",
        "questionFr": "Comment dit-on « Pourquoi ? » en swahili ?",
        "correctAnswer": "Kwa nini?",
        "options": [
          "Lini?",
          "Kwa nini?",
          "Mvua",
          "Saa ngapi?"
        ],
        "explain": "\"Kwa nini\" = for what: why.",
        "explainFr": "« Kwa nini » = pour quoi : pourquoi."
      },
      {
        "id": "sw-k2b7-m7",
        "type": "multiple-choice",
        "question": "What does \"Viwili\" mean?",
        "questionFr": "Que veut dire « Viwili » ?",
        "correctAnswer": "Two (things)",
        "options": [
          "How many?",
          "Two (things)",
          "Four (things)",
          "Three (things)"
        ],
        "correctAnswerFr": "Deux (objets)",
        "optionsFr": [
          "Combien ?",
          "Deux (objets)",
          "Quatre (objets)",
          "Trois (objets)"
        ],
        "explain": "\"Viwili\" = two, for vi- things: viazi viwili.",
        "explainFr": "« Viwili » = deux, pour des objets en vi- : viazi viwili."
      },
      {
        "id": "sw-k2b7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"What time?\" in Swahili?",
        "questionFr": "Comment dit-on « Quelle heure ? » en swahili ?",
        "correctAnswer": "Saa ngapi?",
        "options": [
          "Mvua",
          "Kwa sababu",
          "Saa ngapi?",
          "Kwa nini?"
        ],
        "explain": "\"Saa\" = hour, clock; \"saa ngapi?\" = what time?",
        "explainFr": "« Saa » = heure ; « saa ngapi ? » = quelle heure ?"
      },
      {
        "id": "sw-k2b7-m9",
        "type": "type-answer",
        "question": "Type \"Who?\" in Swahili",
        "questionFr": "Écris « Qui ? » en swahili",
        "correctAnswer": "Nani",
        "explain": "\"Nani?\" = Who?",
        "explainFr": "« Nani? » = Qui ?"
      },
      {
        "id": "sw-k2b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Kwa nini?\" mean?",
        "questionFr": "Que veut dire « Kwa nini? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Why?",
          "Because",
          "What time?",
          "Rain"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Pourquoi ?",
          "Parce que",
          "Quelle heure ?",
          "Pluie"
        ],
        "explain": "\"Kwa nini\" = for what: why.",
        "explainFr": "« Kwa nini » = pour quoi : pourquoi."
      },
      {
        "id": "sw-k2b7-m11",
        "type": "multiple-choice",
        "question": "What does \"Nini kimetokea?\" mean?",
        "questionFr": "Que veut dire « Nini kimetokea? » ?",
        "correctAnswer": "What happened?",
        "options": [
          "What happened?",
          "When?",
          "What time?",
          "Why?"
        ],
        "correctAnswerFr": "Qu'est-ce qui s'est passé ?",
        "optionsFr": [
          "Qu'est-ce qui s'est passé ?",
          "Quand ?",
          "Quelle heure ?",
          "Pourquoi ?"
        ],
        "explain": "\"Nini kimetokea?\" = What happened?",
        "explainFr": "« Nini kimetokea? » = Qu'est-ce qui s'est passé ?"
      },
      {
        "id": "sw-k2b7-m12",
        "type": "multiple-choice",
        "question": "Show Juma the way. Tap the road.",
        "questionFr": "Montre le chemin à Juma. Touche la route.",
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
        "explain": "School: on the right.",
        "explainFr": "L'école : à droite.",
        "place": {
          "kind": "road",
          "line": "Shule iko kulia."
        }
      },
      {
        "id": "sw-k2b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"This is a chair\" in Swahili?",
        "questionFr": "Comment dit-on « C'est une chaise » en swahili ?",
        "correctAnswer": "Hiki ni kiti",
        "options": [
          "Nani?",
          "Hiki ni nini?",
          "Hiki ni kiti",
          "Nini?"
        ],
        "explain": "\"Hiki ni kiti\" = This is a chair.",
        "explainFr": "« Hiki ni kiti » = C'est une chaise."
      },
      {
        "id": "sw-k2b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Four (things)\" in Swahili?",
        "questionFr": "Comment dit-on « Quatre (objets) » en swahili ?",
        "correctAnswer": "Vinne",
        "options": [
          "Vitano",
          "Viazi",
          "Vinne",
          "Viwili"
        ],
        "explain": "\"Vinne\" = Four (things).",
        "explainFr": "« Vinne » = Quatre (objets)."
      },
      {
        "id": "sw-k2b7-m15",
        "type": "type-answer",
        "question": "Type \"What?\" in Swahili",
        "questionFr": "Écris « Quoi ? » en swahili",
        "correctAnswer": "Nini",
        "explain": "\"Nini?\" = What?",
        "explainFr": "« Nini? » = Quoi ?"
      },
      {
        "id": "sw-k2b7-m16",
        "type": "multiple-choice",
        "question": "What does \"Viazi\" mean?",
        "questionFr": "Que veut dire « Viazi » ?",
        "correctAnswer": "Sweet potatoes",
        "options": [
          "Sweet potatoes",
          "Two (things)",
          "One (thing)",
          "Three (things)"
        ],
        "correctAnswerFr": "Patates douces",
        "optionsFr": [
          "Patates douces",
          "Deux (objets)",
          "Un (objet)",
          "Trois (objets)"
        ],
        "explain": "\"Viazi\" = Sweet potatoes.",
        "explainFr": "« Viazi » = Patates douces."
      },
      {
        "id": "sw-k2b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Near\" in Swahili?",
        "questionFr": "Comment dit-on « Près de » en swahili ?",
        "correctAnswer": "Karibu na",
        "options": [
          "Iko wapi?",
          "Mbele",
          "Karibu na",
          "Wapi?"
        ],
        "explain": "\"Karibu na\" = near to (karibu also = welcome).",
        "explainFr": "« Karibu na » = près de (karibu = aussi bienvenue)."
      },
      {
        "id": "sw-k2b7-m18",
        "type": "multiple-choice",
        "question": "What does \"Wapi?\" mean?",
        "questionFr": "Que veut dire « Wapi? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where is it?",
          "Where?",
          "Near",
          "In front, ahead"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où est-il ?",
          "Où ?",
          "Près de",
          "Devant"
        ],
        "explain": "\"Wapi?\" = Where?",
        "explainFr": "« Wapi? » = Où ?"
      },
      {
        "id": "sw-k2b7-q20",
        "type": "multiple-choice",
        "question": "The elder laughs: \"Unauliza vizuri!\" What does he say?",
        "questionFr": "L'ancien rit : « Unauliza vizuri ! » Que dit-il ?",
        "correctAnswer": "You ask good questions!",
        "options": [
          "You ask good questions!",
          "You talk too much!",
          "You are late!",
          "You are hungry!"
        ],
        "correctAnswerFr": "Tu poses de bonnes questions !",
        "optionsFr": [
          "Tu poses de bonnes questions !",
          "Tu parles trop !",
          "Tu es en retard !",
          "Tu as faim !"
        ],
        "talk": {
          "who": "elder",
          "line": "Unauliza vizuri!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "sw-k2c-1",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Methali: what proverbs are",
    "titleFr": "Methali : ce que sont les proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2c1-q1",
        "type": "multiple-choice",
        "question": "Mzee Bakari: \"Sikiliza methali hii.\" What will he tell you?",
        "questionFr": "Mzee Bakari : « Sikiliza methali hii. » Que va-t-il te dire ?",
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
          "line": "Sikiliza methali hii, mwanangu."
        }
      },
      {
        "id": "sw-k2c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Methali\" mean?",
        "questionFr": "Que veut dire « Methali » ?",
        "correctAnswer": "Proverb",
        "options": [
          "Listen",
          "Wisdom",
          "Proverb",
          "Small measure (cup)"
        ],
        "correctAnswerFr": "Proverbe",
        "optionsFr": [
          "Écoute",
          "Sagesse",
          "Proverbe",
          "Petite mesure"
        ],
        "explain": "\"Methali\" = a proverb: short wise words the elders use to teach.",
        "explainFr": "« Methali » = un proverbe : des mots sages que les anciens utilisent pour enseigner."
      },
      {
        "id": "sw-k2c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Hekima\" mean?",
        "questionFr": "Que veut dire « Hekima » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Wisdom",
          "Proverb",
          "Meaning",
          "Listen"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Sagesse",
          "Proverbe",
          "Sens",
          "Écoute"
        ],
        "explain": "\"Hekima\" = Wisdom.",
        "explainFr": "« Hekima » = Sagesse."
      },
      {
        "id": "sw-k2c1-q4",
        "type": "multiple-choice",
        "question": "\"Haba na haba hujaza kibaba.\" What does it teach?",
        "questionFr": "« Haba na haba hujaza kibaba. » Qu'est-ce que ça enseigne ?",
        "correctAnswer": "Small steps add up",
        "options": [
          "Small steps add up",
          "Eat quickly",
          "Never share",
          "Buy big things"
        ],
        "correctAnswerFr": "Les petits pas s'additionnent",
        "optionsFr": [
          "Les petits pas s'additionnent",
          "Mange vite",
          "Ne partage jamais",
          "Achète de grandes choses"
        ],
        "explain": "\"Little by little fills the measure\": save, learn and work a bit every day.",
        "explainFr": "« Petit à petit on remplit la mesure » : épargne, apprends et travaille un peu chaque jour.",
        "talk": {
          "who": "elder",
          "line": "Haba na haba hujaza kibaba."
        }
      },
      {
        "id": "sw-k2c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Maana\" mean?",
        "questionFr": "Que veut dire « Maana » ?",
        "correctAnswer": "Meaning",
        "options": [
          "Meaning",
          "Proverb",
          "Fills",
          "Listen"
        ],
        "correctAnswerFr": "Sens",
        "optionsFr": [
          "Sens",
          "Proverbe",
          "Remplit",
          "Écoute"
        ],
        "explain": "\"Maana\" = Meaning.",
        "explainFr": "« Maana » = Sens."
      },
      {
        "id": "sw-k2c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Sikiliza\" mean?",
        "questionFr": "Que veut dire « Sikiliza » ?",
        "correctAnswer": "Listen",
        "options": [
          "Little by little",
          "Listen",
          "Small measure (cup)",
          "Fills"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Petit à petit",
          "Écoute",
          "Petite mesure",
          "Remplit"
        ],
        "explain": "\"Sikiliza\" = Listen.",
        "explainFr": "« Sikiliza » = Écoute."
      },
      {
        "id": "sw-k2c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Haba na haba\" mean?",
        "questionFr": "Que veut dire « Haba na haba » ?",
        "correctAnswer": "Little by little",
        "options": [
          "Small measure (cup)",
          "Wisdom",
          "Little by little",
          "Listen"
        ],
        "correctAnswerFr": "Petit à petit",
        "optionsFr": [
          "Petite mesure",
          "Sagesse",
          "Petit à petit",
          "Écoute"
        ],
        "explain": "\"Haba na haba\" = Little by little.",
        "explainFr": "« Haba na haba » = Petit à petit."
      },
      {
        "id": "sw-k2c1-q8",
        "type": "multiple-choice",
        "question": "You learn five new words every day. Which methali fits?",
        "questionFr": "Tu apprends cinq mots chaque jour. Quel methali convient ?",
        "correctAnswer": "Haba na haba hujaza kibaba",
        "options": [
          "Haba na haba hujaza kibaba",
          "Kwa heri",
          "Karibu ndani",
          "Habari za asubuhi"
        ]
      },
      {
        "id": "sw-k2c1-q9",
        "type": "multiple-choice",
        "question": "What does \"Hujaza\" mean?",
        "questionFr": "Que veut dire « Hujaza » ?",
        "correctAnswer": "Fills",
        "options": [
          "Proverb",
          "Meaning",
          "Little by little",
          "Fills"
        ],
        "correctAnswerFr": "Remplit",
        "optionsFr": [
          "Proverbe",
          "Sens",
          "Petit à petit",
          "Remplit"
        ],
        "explain": "\"Hujaza\" = Fills.",
        "explainFr": "« Hujaza » = Remplit."
      },
      {
        "id": "sw-k2c1-q10",
        "type": "multiple-choice",
        "question": "What does \"Kibaba\" mean?",
        "questionFr": "Que veut dire « Kibaba » ?",
        "correctAnswer": "Small measure (cup)",
        "options": [
          "Meaning",
          "Fills",
          "Little by little",
          "Small measure (cup)"
        ],
        "correctAnswerFr": "Petite mesure",
        "optionsFr": [
          "Sens",
          "Remplit",
          "Petit à petit",
          "Petite mesure"
        ],
        "explain": "\"Kibaba\" = a small measure for grain.",
        "explainFr": "« Kibaba » = une petite mesure pour le grain."
      },
      {
        "id": "sw-k2c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Proverb\" in Swahili?",
        "questionFr": "Comment dit-on « Proverbe » en swahili ?",
        "correctAnswer": "Methali",
        "options": [
          "Methali",
          "Kibaba",
          "Hekima",
          "Sikiliza"
        ],
        "explain": "\"Methali\" = a proverb: short wise words the elders use to teach.",
        "explainFr": "« Methali » = un proverbe : des mots sages que les anciens utilisent pour enseigner."
      },
      {
        "id": "sw-k2c1-q12",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Sikiliza na ukae.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Sikiliza na ukae. »",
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
        "explain": "\"Sikiliza na ukae\" = listen and sit down.",
        "explainFr": "« Sikiliza na ukae » = écoute et assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Sikiliza na ukae.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2c1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Swahili?",
        "questionFr": "Comment dit-on « Sagesse » en swahili ?",
        "correctAnswer": "Hekima",
        "options": [
          "Hujaza",
          "Haba na haba",
          "Hekima",
          "Kibaba"
        ],
        "explain": "\"Hekima\" = Wisdom.",
        "explainFr": "« Hekima » = Sagesse."
      },
      {
        "id": "sw-k2c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Fills\" in Swahili?",
        "questionFr": "Comment dit-on « Remplit » en swahili ?",
        "correctAnswer": "Hujaza",
        "options": [
          "Sikiliza",
          "Hujaza",
          "Methali",
          "Maana"
        ],
        "explain": "\"Hujaza\" = Fills.",
        "explainFr": "« Hujaza » = Remplit."
      },
      {
        "id": "sw-k2c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Swahili?",
        "questionFr": "Comment dit-on « Écoute » en swahili ?",
        "correctAnswer": "Sikiliza",
        "options": [
          "Hekima",
          "Hujaza",
          "Haba na haba",
          "Sikiliza"
        ],
        "explain": "\"Sikiliza\" = Listen.",
        "explainFr": "« Sikiliza » = Écoute."
      },
      {
        "id": "sw-k2c1-q16",
        "type": "multiple-choice",
        "question": "What is \"maana\" of a methali?",
        "questionFr": "Qu'est-ce que la « maana » d'un methali ?",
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
        "id": "sw-k2c1-q17",
        "type": "type-answer",
        "question": "Type \"Proverb\" in Swahili",
        "questionFr": "Écris « Proverbe » en swahili",
        "correctAnswer": "Methali",
        "explain": "\"Methali\" = a proverb: short wise words the elders use to teach.",
        "explainFr": "« Methali » = un proverbe : des mots sages que les anciens utilisent pour enseigner."
      },
      {
        "id": "sw-k2c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Small measure (cup)\" in Swahili?",
        "questionFr": "Comment dit-on « Petite mesure » en swahili ?",
        "correctAnswer": "Kibaba",
        "options": [
          "Sikiliza",
          "Kibaba",
          "Maana",
          "Methali"
        ],
        "explain": "\"Kibaba\" = a small measure for grain.",
        "explainFr": "« Kibaba » = une petite mesure pour le grain."
      },
      {
        "id": "sw-k2c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Meaning\" in Swahili?",
        "questionFr": "Comment dit-on « Sens » en swahili ?",
        "correctAnswer": "Maana",
        "options": [
          "Hekima",
          "Methali",
          "Hujaza",
          "Maana"
        ],
        "explain": "\"Maana\" = Meaning.",
        "explainFr": "« Maana » = Sens."
      },
      {
        "id": "sw-k2c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Little by little\" in Swahili?",
        "questionFr": "Comment dit-on « Petit à petit » en swahili ?",
        "correctAnswer": "Haba na haba",
        "options": [
          "Haba na haba",
          "Hujaza",
          "Methali",
          "Hekima"
        ],
        "explain": "\"Haba na haba\" = Little by little.",
        "explainFr": "« Haba na haba » = Petit à petit."
      }
    ]
  },
  {
    "id": "sw-k2c-2",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Pole pole ndio mwendo: slowly is the way",
    "titleFr": "Pole pole ndio mwendo : doucement, c'est le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2c2-q1",
        "type": "multiple-choice",
        "question": "\"Pole pole ndio mwendo.\" What does it say?",
        "questionFr": "« Pole pole ndio mwendo. » Que dit-il ?",
        "correctAnswer": "Slowly is the way to go",
        "options": [
          "Slowly is the way to go",
          "Run to the market",
          "Sleep early",
          "Speak loudly"
        ],
        "correctAnswerFr": "Doucement, c'est la bonne façon",
        "optionsFr": [
          "Doucement, c'est la bonne façon",
          "Cours au marché",
          "Dors tôt",
          "Parle fort"
        ],
        "explain": "\"Slowly slowly is the way\": steady work gets you there.",
        "explainFr": "« Doucement, c'est le chemin » : le travail régulier mène au but.",
        "talk": {
          "who": "elder",
          "line": "Pole pole ndio mwendo."
        }
      },
      {
        "id": "sw-k2c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Pole pole\" mean?",
        "questionFr": "Que veut dire « Pole pole » ?",
        "correctAnswer": "Slowly",
        "options": [
          "Blessing",
          "Journey, the way",
          "Hurry, fast",
          "Slowly"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Bénédiction",
          "Le chemin, la marche",
          "Vite",
          "Doucement"
        ],
        "explain": "\"Pole pole\" = Slowly.",
        "explainFr": "« Pole pole » = Doucement."
      },
      {
        "id": "sw-k2c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Mwendo\" mean?",
        "questionFr": "Que veut dire « Mwendo » ?",
        "correctAnswer": "Journey, the way",
        "options": [
          "Journey, the way",
          "Pulls, brings",
          "Hurry, fast",
          "Blessing"
        ],
        "correctAnswerFr": "Le chemin, la marche",
        "optionsFr": [
          "Le chemin, la marche",
          "Attire",
          "Vite",
          "Bénédiction"
        ],
        "explain": "\"Mwendo\" = Journey, the way.",
        "explainFr": "« Mwendo » = Le chemin, la marche."
      },
      {
        "id": "sw-k2c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Haraka\" mean?",
        "questionFr": "Que veut dire « Haraka » ?",
        "correctAnswer": "Hurry, fast",
        "options": [
          "Slowly",
          "Hurry, fast",
          "Blessing",
          "Patience"
        ],
        "correctAnswerFr": "Vite",
        "optionsFr": [
          "Doucement",
          "Vite",
          "Bénédiction",
          "Patience"
        ],
        "explain": "\"Haraka\" = Hurry, fast.",
        "explainFr": "« Haraka » = Vite."
      },
      {
        "id": "sw-k2c2-q5",
        "type": "multiple-choice",
        "question": "\"Haraka haraka haina baraka.\" What does it warn?",
        "questionFr": "« Haraka haraka haina baraka. » Contre quoi met-il en garde ?",
        "correctAnswer": "Rushing brings no blessing",
        "options": [
          "Rushing brings no blessing",
          "Blessings come fast",
          "Hurry to eat",
          "Never walk"
        ],
        "correctAnswerFr": "Se presser n'apporte rien de bon",
        "optionsFr": [
          "Se presser n'apporte rien de bon",
          "Les bénédictions viennent vite",
          "Dépêche-toi de manger",
          "Ne marche jamais"
        ],
        "explain": "\"Hurry hurry has no blessing\": do things carefully.",
        "explainFr": "« Vite vite n'a pas de bénédiction » : fais les choses avec soin."
      },
      {
        "id": "sw-k2c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Baraka\" mean?",
        "questionFr": "Que veut dire « Baraka » ?",
        "correctAnswer": "Blessing",
        "options": [
          "Blessing",
          "Pulls, brings",
          "Hurry, fast",
          "Journey, the way"
        ],
        "correctAnswerFr": "Bénédiction",
        "optionsFr": [
          "Bénédiction",
          "Attire",
          "Vite",
          "Le chemin, la marche"
        ],
        "explain": "\"Baraka\" = Blessing.",
        "explainFr": "« Baraka » = Bénédiction."
      },
      {
        "id": "sw-k2c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Subira\" mean?",
        "questionFr": "Que veut dire « Subira » ?",
        "correctAnswer": "Patience",
        "options": [
          "Pulls, brings",
          "Patience",
          "Slowly",
          "Journey, the way"
        ],
        "correctAnswerFr": "Patience",
        "optionsFr": [
          "Attire",
          "Patience",
          "Doucement",
          "Le chemin, la marche"
        ],
        "explain": "\"Subira\" = Patience.",
        "explainFr": "« Subira » = Patience."
      },
      {
        "id": "sw-k2c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Huvuta\" mean?",
        "questionFr": "Que veut dire « Huvuta » ?",
        "correctAnswer": "Pulls, brings",
        "options": [
          "Slowly",
          "Patience",
          "Journey, the way",
          "Pulls, brings"
        ],
        "correctAnswerFr": "Attire",
        "optionsFr": [
          "Doucement",
          "Patience",
          "Le chemin, la marche",
          "Attire"
        ],
        "explain": "\"Huvuta\" = Pulls, brings.",
        "explainFr": "« Huvuta » = Attire."
      },
      {
        "id": "sw-k2c2-q9",
        "type": "multiple-choice",
        "question": "\"Subira huvuta heri.\" What brings good fortune?",
        "questionFr": "« Subira huvuta heri. » Qu'est-ce qui attire la chance ?",
        "correctAnswer": "Patience",
        "options": [
          "Patience",
          "Money",
          "Speed",
          "Noise"
        ],
        "correctAnswerFr": "La patience",
        "optionsFr": [
          "La patience",
          "L'argent",
          "La vitesse",
          "Le bruit"
        ],
        "explain": "\"Patience pulls good fortune\": wait well and good things come.",
        "explainFr": "« La patience attire le bonheur » : sache attendre."
      },
      {
        "id": "sw-k2c2-q10",
        "type": "type-answer",
        "question": "Type \"Hurry, fast\" in Swahili",
        "questionFr": "Écris « Vite » en swahili",
        "correctAnswer": "Haraka",
        "explain": "\"Haraka\" = Hurry, fast.",
        "explainFr": "« Haraka » = Vite."
      },
      {
        "id": "sw-k2c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Pulls, brings\" in Swahili?",
        "questionFr": "Comment dit-on « Attire » en swahili ?",
        "correctAnswer": "Huvuta",
        "options": [
          "Haraka",
          "Baraka",
          "Huvuta",
          "Pole pole"
        ],
        "explain": "\"Huvuta\" = Pulls, brings.",
        "explainFr": "« Huvuta » = Attire."
      },
      {
        "id": "sw-k2c2-q12",
        "type": "type-answer",
        "question": "Type \"Journey, the way\" in Swahili",
        "questionFr": "Écris « Le chemin, la marche » en swahili",
        "correctAnswer": "Mwendo",
        "explain": "\"Mwendo\" = Journey, the way.",
        "explainFr": "« Mwendo » = Le chemin, la marche."
      },
      {
        "id": "sw-k2c2-q13",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Pole pole! Kaa chini.\"",
        "questionFr": "Fais ce que dit Zawadi : « Pole pole! Kaa chini. »",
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
        "explain": "\"Kaa chini\" = sit down.",
        "explainFr": "« Kaa chini » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Pole pole! Kaa chini.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Blessing\" in Swahili?",
        "questionFr": "Comment dit-on « Bénédiction » en swahili ?",
        "correctAnswer": "Baraka",
        "options": [
          "Mwendo",
          "Haraka",
          "Baraka",
          "Huvuta"
        ],
        "explain": "\"Baraka\" = Blessing.",
        "explainFr": "« Baraka » = Bénédiction."
      },
      {
        "id": "sw-k2c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Swahili?",
        "questionFr": "Comment dit-on « Doucement » en swahili ?",
        "correctAnswer": "Pole pole",
        "options": [
          "Pole pole",
          "Subira",
          "Mwendo",
          "Baraka"
        ],
        "explain": "\"Pole pole\" = Slowly.",
        "explainFr": "« Pole pole » = Doucement."
      },
      {
        "id": "sw-k2c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Hurry, fast\" in Swahili?",
        "questionFr": "Comment dit-on « Vite » en swahili ?",
        "correctAnswer": "Haraka",
        "options": [
          "Haraka",
          "Pole pole",
          "Mwendo",
          "Subira"
        ],
        "explain": "\"Haraka\" = Hurry, fast.",
        "explainFr": "« Haraka » = Vite."
      },
      {
        "id": "sw-k2c2-q17",
        "type": "multiple-choice",
        "question": "Juma runs and spills the coffee. Which methali does Mzee say?",
        "questionFr": "Juma court et renverse le café. Quel methali dit Mzee ?",
        "correctAnswer": "Haraka haraka haina baraka",
        "options": [
          "Haraka haraka haina baraka",
          "Haba na haba hujaza kibaba",
          "Karibu ndani",
          "Lala salama"
        ]
      },
      {
        "id": "sw-k2c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Journey, the way\" in Swahili?",
        "questionFr": "Comment dit-on « Le chemin, la marche » en swahili ?",
        "correctAnswer": "Mwendo",
        "options": [
          "Subira",
          "Haraka",
          "Pole pole",
          "Mwendo"
        ],
        "explain": "\"Mwendo\" = Journey, the way.",
        "explainFr": "« Mwendo » = Le chemin, la marche."
      },
      {
        "id": "sw-k2c2-q19",
        "type": "type-answer",
        "question": "Type \"Slowly\" in Swahili",
        "questionFr": "Écris « Doucement » en swahili",
        "correctAnswer": "Pole pole",
        "explain": "\"Pole pole\" = Slowly.",
        "explainFr": "« Pole pole » = Doucement."
      },
      {
        "id": "sw-k2c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Patience\" in Swahili?",
        "questionFr": "Comment dit-on « Patience » en swahili ?",
        "correctAnswer": "Subira",
        "options": [
          "Haraka",
          "Subira",
          "Baraka",
          "Huvuta"
        ],
        "explain": "\"Subira\" = Patience.",
        "explainFr": "« Subira » = Patience."
      }
    ]
  },
  {
    "id": "sw-k2c-3",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Umoja ni nguvu: unity is strength",
    "titleFr": "Umoja ni nguvu : l'unité fait la force",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2c3-q1",
        "type": "multiple-choice",
        "question": "\"Kidole kimoja hakivunji chawa.\" What does it mean?",
        "questionFr": "« Kidole kimoja hakivunji chawa. » Que veut-il dire ?",
        "correctAnswer": "We need each other",
        "options": [
          "We need each other",
          "Fingers are small",
          "Wash your hands",
          "Count to one"
        ],
        "correctAnswerFr": "Nous avons besoin les uns des autres",
        "optionsFr": [
          "Nous avons besoin les uns des autres",
          "Les doigts sont petits",
          "Lave-toi les mains",
          "Compte jusqu'à un"
        ],
        "explain": "\"One finger cannot crush a louse\": alone you can do little, together you can do a lot.",
        "explainFr": "« Un doigt seul n'écrase pas un pou » : seul on fait peu, ensemble on fait beaucoup.",
        "talk": {
          "who": "elder",
          "line": "Kidole kimoja hakivunji chawa."
        }
      },
      {
        "id": "sw-k2c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Kidole\" mean?",
        "questionFr": "Que veut dire « Kidole » ?",
        "correctAnswer": "Finger",
        "options": [
          "Together",
          "Strength",
          "Finger",
          "Unity"
        ],
        "correctAnswerFr": "Doigt",
        "optionsFr": [
          "Ensemble",
          "Force",
          "Doigt",
          "Unité"
        ],
        "explain": "\"Kidole\" = Finger.",
        "explainFr": "« Kidole » = Doigt."
      },
      {
        "id": "sw-k2c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Umoja\" mean?",
        "questionFr": "Que veut dire « Umoja » ?",
        "correctAnswer": "Unity",
        "options": [
          "Strength",
          "Unity",
          "Together",
          "Help"
        ],
        "correctAnswerFr": "Unité",
        "optionsFr": [
          "Force",
          "Unité",
          "Ensemble",
          "Aide"
        ],
        "explain": "\"Umoja\" = Unity.",
        "explainFr": "« Umoja » = Unité."
      },
      {
        "id": "sw-k2c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Nguvu\" mean?",
        "questionFr": "Que veut dire « Nguvu » ?",
        "correctAnswer": "Strength",
        "options": [
          "Unity",
          "Strength",
          "Help",
          "Louse"
        ],
        "correctAnswerFr": "Force",
        "optionsFr": [
          "Unité",
          "Force",
          "Aide",
          "Pou"
        ],
        "explain": "\"Nguvu\" = Strength.",
        "explainFr": "« Nguvu » = Force."
      },
      {
        "id": "sw-k2c3-q5",
        "type": "multiple-choice",
        "question": "\"Umoja ni nguvu.\" What is strength?",
        "questionFr": "« Umoja ni nguvu. » Qu'est-ce que la force ?",
        "correctAnswer": "Unity",
        "options": [
          "Unity",
          "Money",
          "Speed",
          "Food"
        ],
        "correctAnswerFr": "L'unité",
        "optionsFr": [
          "L'unité",
          "L'argent",
          "La vitesse",
          "La nourriture"
        ],
        "explain": "\"Umoja ni nguvu, utengano ni udhaifu\" = unity is strength, division is weakness.",
        "explainFr": "« Umoja ni nguvu, utengano ni udhaifu » = l'unité est une force, la division une faiblesse."
      },
      {
        "id": "sw-k2c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Pamoja\" mean?",
        "questionFr": "Que veut dire « Pamoja » ?",
        "correctAnswer": "Together",
        "options": [
          "Louse",
          "Help",
          "Unity",
          "Together"
        ],
        "correctAnswerFr": "Ensemble",
        "optionsFr": [
          "Pou",
          "Aide",
          "Unité",
          "Ensemble"
        ],
        "explain": "\"Pamoja\" = Together.",
        "explainFr": "« Pamoja » = Ensemble."
      },
      {
        "id": "sw-k2c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Saidia\" mean?",
        "questionFr": "Que veut dire « Saidia » ?",
        "correctAnswer": "Help",
        "options": [
          "Help",
          "Together",
          "Finger",
          "Unity"
        ],
        "correctAnswerFr": "Aide",
        "optionsFr": [
          "Aide",
          "Ensemble",
          "Doigt",
          "Unité"
        ],
        "explain": "\"Saidia\" = Help.",
        "explainFr": "« Saidia » = Aide."
      },
      {
        "id": "sw-k2c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Chawa\" mean?",
        "questionFr": "Que veut dire « Chawa » ?",
        "correctAnswer": "Louse",
        "options": [
          "Together",
          "Unity",
          "Louse",
          "Finger"
        ],
        "correctAnswerFr": "Pou",
        "optionsFr": [
          "Ensemble",
          "Unité",
          "Pou",
          "Doigt"
        ],
        "explain": "\"Chawa\" = Louse.",
        "explainFr": "« Chawa » = Pou."
      },
      {
        "id": "sw-k2c3-q9",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Tusaidiane! Beba kikapu.\"",
        "questionFr": "Fais ce que dit Zawadi : « Tusaidiane! Beba kikapu. »",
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
        "explain": "\"Tusaidiane\" = let us help each other.",
        "explainFr": "« Tusaidiane » = aidons-nous.",
        "act": {
          "scene": "obi",
          "line": "Tusaidiane! Beba kikapu.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Louse\" in Swahili?",
        "questionFr": "Comment dit-on « Pou » en swahili ?",
        "correctAnswer": "Chawa",
        "options": [
          "Pamoja",
          "Nguvu",
          "Saidia",
          "Chawa"
        ],
        "explain": "\"Chawa\" = Louse.",
        "explainFr": "« Chawa » = Pou."
      },
      {
        "id": "sw-k2c3-q11",
        "type": "type-answer",
        "question": "Type \"Finger\" in Swahili",
        "questionFr": "Écris « Doigt » en swahili",
        "correctAnswer": "Kidole",
        "explain": "\"Kidole\" = Finger.",
        "explainFr": "« Kidole » = Doigt."
      },
      {
        "id": "sw-k2c3-q12",
        "type": "type-answer",
        "question": "Type \"Strength\" in Swahili",
        "questionFr": "Écris « Force » en swahili",
        "correctAnswer": "Nguvu",
        "explain": "\"Nguvu\" = Strength.",
        "explainFr": "« Nguvu » = Force."
      },
      {
        "id": "sw-k2c3-q13",
        "type": "multiple-choice",
        "question": "Juma and Hamisi carry the heavy drum together. Which word fits?",
        "questionFr": "Juma et Hamisi portent ensemble le lourd tambour. Quel mot convient ?",
        "correctAnswer": "Pamoja",
        "options": [
          "Pamoja",
          "Haraka",
          "Mbali",
          "Kesho"
        ]
      },
      {
        "id": "sw-k2c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Unity\" in Swahili?",
        "questionFr": "Comment dit-on « Unité » en swahili ?",
        "correctAnswer": "Umoja",
        "options": [
          "Chawa",
          "Umoja",
          "Saidia",
          "Nguvu"
        ],
        "explain": "\"Umoja\" = Unity.",
        "explainFr": "« Umoja » = Unité."
      },
      {
        "id": "sw-k2c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Finger\" in Swahili?",
        "questionFr": "Comment dit-on « Doigt » en swahili ?",
        "correctAnswer": "Kidole",
        "options": [
          "Kidole",
          "Nguvu",
          "Pamoja",
          "Saidia"
        ],
        "explain": "\"Kidole\" = Finger.",
        "explainFr": "« Kidole » = Doigt."
      },
      {
        "id": "sw-k2c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Help\" in Swahili?",
        "questionFr": "Comment dit-on « Aide » en swahili ?",
        "correctAnswer": "Saidia",
        "options": [
          "Saidia",
          "Chawa",
          "Kidole",
          "Nguvu"
        ],
        "explain": "\"Saidia\" = Help.",
        "explainFr": "« Saidia » = Aide."
      },
      {
        "id": "sw-k2c3-q17",
        "type": "multiple-choice",
        "question": "Do what Juma says: \"Njoo, tufanye pamoja.\"",
        "questionFr": "Fais ce que dit Juma : « Njoo, tufanye pamoja. »",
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
        "explain": "\"Tufanye pamoja\" = let us do it together.",
        "explainFr": "« Tufanye pamoja » = faisons-le ensemble.",
        "act": {
          "scene": "obi",
          "line": "Njoo, tufanye pamoja.",
          "npc": "ugo"
        }
      },
      {
        "id": "sw-k2c3-q18",
        "type": "type-answer",
        "question": "Type \"Unity\" in Swahili",
        "questionFr": "Écris « Unité » en swahili",
        "correctAnswer": "Umoja",
        "explain": "\"Umoja\" = Unity.",
        "explainFr": "« Umoja » = Unité."
      },
      {
        "id": "sw-k2c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Swahili?",
        "questionFr": "Comment dit-on « Ensemble » en swahili ?",
        "correctAnswer": "Pamoja",
        "options": [
          "Umoja",
          "Chawa",
          "Pamoja",
          "Saidia"
        ],
        "explain": "\"Pamoja\" = Together.",
        "explainFr": "« Pamoja » = Ensemble."
      },
      {
        "id": "sw-k2c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Strength\" in Swahili?",
        "questionFr": "Comment dit-on « Force » en swahili ?",
        "correctAnswer": "Nguvu",
        "options": [
          "Umoja",
          "Chawa",
          "Pamoja",
          "Nguvu"
        ],
        "explain": "\"Nguvu\" = Strength.",
        "explainFr": "« Nguvu » = Force."
      }
    ]
  },
  {
    "id": "sw-k2c-4",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Mgeni njoo: guests and elders",
    "titleFr": "Mgeni njoo : invités et anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2c4-q1",
        "type": "multiple-choice",
        "question": "\"Mgeni njoo, mwenyeji apone.\" What does it say about guests?",
        "questionFr": "« Mgeni njoo, mwenyeji apone. » Que dit-il des invités ?",
        "correctAnswer": "A guest brings good to the home",
        "options": [
          "A guest brings good to the home",
          "Guests must pay",
          "Never open the door",
          "Guests eat too much"
        ],
        "correctAnswerFr": "Un invité apporte du bien à la maison",
        "optionsFr": [
          "Un invité apporte du bien à la maison",
          "Les invités doivent payer",
          "N'ouvre jamais la porte",
          "Les invités mangent trop"
        ],
        "explain": "\"Guest, come, so the host may prosper\": welcoming people is a blessing on the coast.",
        "explainFr": "« Invité, viens, pour que l'hôte prospère » : accueillir est une bénédiction.",
        "talk": {
          "who": "elder",
          "line": "Mgeni njoo, mwenyeji apone!",
          "wave": true
        }
      },
      {
        "id": "sw-k2c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Mgeni njoo\" mean?",
        "questionFr": "Que veut dire « Mgeni njoo » ?",
        "correctAnswer": "Guest, come",
        "options": [
          "Leg",
          "Gets broken",
          "Guest, come",
          "So the host may prosper"
        ],
        "correctAnswerFr": "Invité, viens",
        "optionsFr": [
          "Jambe",
          "Se casse",
          "Invité, viens",
          "Pour que l'hôte prospère"
        ],
        "explain": "\"Mgeni njoo\" = Guest, come.",
        "explainFr": "« Mgeni njoo » = Invité, viens."
      },
      {
        "id": "sw-k2c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Mwenyeji apone\" mean?",
        "questionFr": "Que veut dire « Mwenyeji apone » ?",
        "correctAnswer": "So the host may prosper",
        "options": [
          "So the host may prosper",
          "Respect",
          "Gets broken",
          "Guest, come"
        ],
        "correctAnswerFr": "Pour que l'hôte prospère",
        "optionsFr": [
          "Pour que l'hôte prospère",
          "Respect",
          "Se casse",
          "Invité, viens"
        ],
        "explain": "\"Mwenyeji apone\" = So the host may prosper.",
        "explainFr": "« Mwenyeji apone » = Pour que l'hôte prospère."
      },
      {
        "id": "sw-k2c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Mkuu\" mean?",
        "questionFr": "Que veut dire « Mkuu » ?",
        "correctAnswer": "Elder, chief",
        "options": [
          "Leg",
          "Elder, chief",
          "So the host may prosper",
          "Guest, come"
        ],
        "correctAnswerFr": "Aîné, chef",
        "optionsFr": [
          "Jambe",
          "Aîné, chef",
          "Pour que l'hôte prospère",
          "Invité, viens"
        ],
        "explain": "\"Mkuu\" = Elder, chief.",
        "explainFr": "« Mkuu » = Aîné, chef."
      },
      {
        "id": "sw-k2c4-q5",
        "type": "multiple-choice",
        "question": "\"Asiyesikia la mkuu huvunjika guu.\" Who breaks a leg?",
        "questionFr": "« Asiyesikia la mkuu huvunjika guu. » Qui se casse la jambe ?",
        "correctAnswer": "Whoever does not listen to the elder",
        "options": [
          "Whoever does not listen to the elder",
          "Whoever runs to school",
          "Whoever drinks coffee",
          "Whoever dances"
        ],
        "correctAnswerFr": "Celui qui n'écoute pas l'ancien",
        "optionsFr": [
          "Celui qui n'écoute pas l'ancien",
          "Celui qui court à l'école",
          "Celui qui boit du café",
          "Celui qui danse"
        ],
        "explain": "\"Who does not hear the elder breaks a leg\": listen to advice.",
        "explainFr": "« Qui n'écoute pas l'aîné se casse la jambe » : écoute les conseils."
      },
      {
        "id": "sw-k2c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Huvunjika\" mean?",
        "questionFr": "Que veut dire « Huvunjika » ?",
        "correctAnswer": "Gets broken",
        "options": [
          "Gets broken",
          "Respect",
          "Leg",
          "Guest, come"
        ],
        "correctAnswerFr": "Se casse",
        "optionsFr": [
          "Se casse",
          "Respect",
          "Jambe",
          "Invité, viens"
        ],
        "explain": "\"Huvunjika\" = Gets broken.",
        "explainFr": "« Huvunjika » = Se casse."
      },
      {
        "id": "sw-k2c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Guu\" mean?",
        "questionFr": "Que veut dire « Guu » ?",
        "correctAnswer": "Leg",
        "options": [
          "So the host may prosper",
          "Gets broken",
          "Leg",
          "Guest, come"
        ],
        "correctAnswerFr": "Jambe",
        "optionsFr": [
          "Pour que l'hôte prospère",
          "Se casse",
          "Jambe",
          "Invité, viens"
        ],
        "explain": "\"Guu\" = Leg.",
        "explainFr": "« Guu » = Jambe."
      },
      {
        "id": "sw-k2c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Heshima\" mean?",
        "questionFr": "Que veut dire « Heshima » ?",
        "correctAnswer": "Respect",
        "options": [
          "Gets broken",
          "Leg",
          "Guest, come",
          "Respect"
        ],
        "correctAnswerFr": "Respect",
        "optionsFr": [
          "Se casse",
          "Jambe",
          "Invité, viens",
          "Respect"
        ],
        "explain": "\"Heshima\" = Respect.",
        "explainFr": "« Heshima » = Respect."
      },
      {
        "id": "sw-k2c4-q9",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Mgeni amefika. Lete tende.\"",
        "questionFr": "Fais ce que dit Zawadi : « Mgeni amefika. Lete tende. »",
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
        "explain": "\"Mgeni amefika\" = a guest has arrived.",
        "explainFr": "« Mgeni amefika » = un invité est arrivé.",
        "act": {
          "scene": "obi",
          "line": "Mgeni amefika. Lete tende.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2c4-q10",
        "type": "type-answer",
        "question": "Type \"Elder, chief\" in Swahili",
        "questionFr": "Écris « Aîné, chef » en swahili",
        "correctAnswer": "Mkuu",
        "explain": "\"Mkuu\" = Elder, chief.",
        "explainFr": "« Mkuu » = Aîné, chef."
      },
      {
        "id": "sw-k2c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Gets broken\" in Swahili?",
        "questionFr": "Comment dit-on « Se casse » en swahili ?",
        "correctAnswer": "Huvunjika",
        "options": [
          "Huvunjika",
          "Guu",
          "Mkuu",
          "Heshima"
        ],
        "explain": "\"Huvunjika\" = Gets broken.",
        "explainFr": "« Huvunjika » = Se casse."
      },
      {
        "id": "sw-k2c4-q12",
        "type": "type-answer",
        "question": "Type \"Guest, come\" in Swahili",
        "questionFr": "Écris « Invité, viens » en swahili",
        "correctAnswer": "Mgeni njoo",
        "explain": "\"Mgeni njoo\" = Guest, come.",
        "explainFr": "« Mgeni njoo » = Invité, viens."
      },
      {
        "id": "sw-k2c4-q13",
        "type": "multiple-choice",
        "question": "Juma greets the elder with Shikamoo and stands up. What is he showing?",
        "questionFr": "Juma salue l'ancien avec Shikamoo et se lève. Que montre-t-il ?",
        "correctAnswer": "Heshima",
        "options": [
          "Heshima",
          "Haraka",
          "Mvua",
          "Kahawa"
        ],
        "explain": "\"Heshima\" = respect: greeting first and standing up for an elder.",
        "explainFr": "« Heshima » = respect : saluer d'abord et se lever pour un ancien."
      },
      {
        "id": "sw-k2c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Leg\" in Swahili?",
        "questionFr": "Comment dit-on « Jambe » en swahili ?",
        "correctAnswer": "Guu",
        "options": [
          "Heshima",
          "Guu",
          "Mwenyeji apone",
          "Mgeni njoo"
        ],
        "explain": "\"Guu\" = Leg.",
        "explainFr": "« Guu » = Jambe."
      },
      {
        "id": "sw-k2c4-q15",
        "type": "type-answer",
        "question": "Type \"So the host may prosper\" in Swahili",
        "questionFr": "Écris « Pour que l'hôte prospère » en swahili",
        "correctAnswer": "Mwenyeji apone",
        "explain": "\"Mwenyeji apone\" = So the host may prosper.",
        "explainFr": "« Mwenyeji apone » = Pour que l'hôte prospère."
      },
      {
        "id": "sw-k2c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Respect\" in Swahili?",
        "questionFr": "Comment dit-on « Respect » en swahili ?",
        "correctAnswer": "Heshima",
        "options": [
          "Huvunjika",
          "Heshima",
          "Mkuu",
          "Mwenyeji apone"
        ],
        "explain": "\"Heshima\" = Respect.",
        "explainFr": "« Heshima » = Respect."
      },
      {
        "id": "sw-k2c4-q17",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Kaa, mgeni wangu.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Kaa, mgeni wangu. »",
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
        "explain": "The elder honours the guest.",
        "explainFr": "L'ancien honore l'invité.",
        "act": {
          "scene": "obi",
          "line": "Kaa, mgeni wangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, come\" in Swahili?",
        "questionFr": "Comment dit-on « Invité, viens » en swahili ?",
        "correctAnswer": "Mgeni njoo",
        "options": [
          "Mgeni njoo",
          "Mwenyeji apone",
          "Heshima",
          "Huvunjika"
        ],
        "explain": "\"Mgeni njoo\" = Guest, come.",
        "explainFr": "« Mgeni njoo » = Invité, viens."
      },
      {
        "id": "sw-k2c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"So the host may prosper\" in Swahili?",
        "questionFr": "Comment dit-on « Pour que l'hôte prospère » en swahili ?",
        "correctAnswer": "Mwenyeji apone",
        "options": [
          "Huvunjika",
          "Mwenyeji apone",
          "Mgeni njoo",
          "Mkuu"
        ],
        "explain": "\"Mwenyeji apone\" = So the host may prosper.",
        "explainFr": "« Mwenyeji apone » = Pour que l'hôte prospère."
      },
      {
        "id": "sw-k2c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, chief\" in Swahili?",
        "questionFr": "Comment dit-on « Aîné, chef » en swahili ?",
        "correctAnswer": "Mkuu",
        "options": [
          "Guu",
          "Mkuu",
          "Mwenyeji apone",
          "Huvunjika"
        ],
        "explain": "\"Mkuu\" = Elder, chief.",
        "explainFr": "« Mkuu » = Aîné, chef."
      }
    ]
  },
  {
    "id": "sw-k2c-5",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the methali chest",
    "titleFr": "Révision : le coffre des methali",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2c5-q1",
        "type": "multiple-choice",
        "question": "What does \"Sikiliza\" mean?",
        "questionFr": "Que veut dire « Sikiliza » ?",
        "correctAnswer": "Listen",
        "options": [
          "Little by little",
          "Listen",
          "Small measure (cup)",
          "Fills"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Petit à petit",
          "Écoute",
          "Petite mesure",
          "Remplit"
        ],
        "explain": "\"Sikiliza\" = Listen.",
        "explainFr": "« Sikiliza » = Écoute."
      },
      {
        "id": "sw-k2c5-q2",
        "type": "multiple-choice",
        "question": "Juma greets the elder with Shikamoo and stands up. What is he showing?",
        "questionFr": "Juma salue l'ancien avec Shikamoo et se lève. Que montre-t-il ?",
        "correctAnswer": "Heshima",
        "options": [
          "Heshima",
          "Haraka",
          "Mvua",
          "Kahawa"
        ],
        "explain": "\"Heshima\" = respect: greeting first and standing up for an elder.",
        "explainFr": "« Heshima » = respect : saluer d'abord et se lever pour un ancien."
      },
      {
        "id": "sw-k2c5-q3",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Sikiliza na ukae.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Sikiliza na ukae. »",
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
        "explain": "\"Sikiliza na ukae\" = listen and sit down.",
        "explainFr": "« Sikiliza na ukae » = écoute et assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Sikiliza na ukae.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Mgeni njoo\" mean?",
        "questionFr": "Que veut dire « Mgeni njoo » ?",
        "correctAnswer": "Guest, come",
        "options": [
          "Leg",
          "Gets broken",
          "Guest, come",
          "So the host may prosper"
        ],
        "correctAnswerFr": "Invité, viens",
        "optionsFr": [
          "Jambe",
          "Se casse",
          "Invité, viens",
          "Pour que l'hôte prospère"
        ],
        "explain": "\"Mgeni njoo\" = Guest, come.",
        "explainFr": "« Mgeni njoo » = Invité, viens."
      },
      {
        "id": "sw-k2c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Unity\" in Swahili?",
        "questionFr": "Comment dit-on « Unité » en swahili ?",
        "correctAnswer": "Umoja",
        "options": [
          "Chawa",
          "Umoja",
          "Saidia",
          "Nguvu"
        ],
        "explain": "\"Umoja\" = Unity.",
        "explainFr": "« Umoja » = Unité."
      },
      {
        "id": "sw-k2c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Huvuta\" mean?",
        "questionFr": "Que veut dire « Huvuta » ?",
        "correctAnswer": "Pulls, brings",
        "options": [
          "Slowly",
          "Patience",
          "Journey, the way",
          "Pulls, brings"
        ],
        "correctAnswerFr": "Attire",
        "optionsFr": [
          "Doucement",
          "Patience",
          "Le chemin, la marche",
          "Attire"
        ],
        "explain": "\"Huvuta\" = Pulls, brings.",
        "explainFr": "« Huvuta » = Attire."
      },
      {
        "id": "sw-k2c5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Fills\" in Swahili?",
        "questionFr": "Comment dit-on « Remplit » en swahili ?",
        "correctAnswer": "Hujaza",
        "options": [
          "Sikiliza",
          "Hujaza",
          "Methali",
          "Maana"
        ],
        "explain": "\"Hujaza\" = Fills.",
        "explainFr": "« Hujaza » = Remplit."
      },
      {
        "id": "sw-k2c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Blessing\" in Swahili?",
        "questionFr": "Comment dit-on « Bénédiction » en swahili ?",
        "correctAnswer": "Baraka",
        "options": [
          "Mwendo",
          "Haraka",
          "Baraka",
          "Huvuta"
        ],
        "explain": "\"Baraka\" = Blessing.",
        "explainFr": "« Baraka » = Bénédiction."
      },
      {
        "id": "sw-k2c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Swahili?",
        "questionFr": "Comment dit-on « Écoute » en swahili ?",
        "correctAnswer": "Sikiliza",
        "options": [
          "Hekima",
          "Hujaza",
          "Haba na haba",
          "Sikiliza"
        ],
        "explain": "\"Sikiliza\" = Listen.",
        "explainFr": "« Sikiliza » = Écoute."
      },
      {
        "id": "sw-k2c5-q10",
        "type": "multiple-choice",
        "question": "Do what Juma says: \"Njoo, tufanye pamoja.\"",
        "questionFr": "Fais ce que dit Juma : « Njoo, tufanye pamoja. »",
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
        "explain": "\"Tufanye pamoja\" = let us do it together.",
        "explainFr": "« Tufanye pamoja » = faisons-le ensemble.",
        "act": {
          "scene": "obi",
          "line": "Njoo, tufanye pamoja.",
          "npc": "ugo"
        }
      },
      {
        "id": "sw-k2c5-q11",
        "type": "multiple-choice",
        "question": "What does \"Chawa\" mean?",
        "questionFr": "Que veut dire « Chawa » ?",
        "correctAnswer": "Louse",
        "options": [
          "Together",
          "Unity",
          "Louse",
          "Finger"
        ],
        "correctAnswerFr": "Pou",
        "optionsFr": [
          "Ensemble",
          "Unité",
          "Pou",
          "Doigt"
        ],
        "explain": "\"Chawa\" = Louse.",
        "explainFr": "« Chawa » = Pou."
      },
      {
        "id": "sw-k2c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Proverb\" in Swahili?",
        "questionFr": "Comment dit-on « Proverbe » en swahili ?",
        "correctAnswer": "Methali",
        "options": [
          "Methali",
          "Kibaba",
          "Hekima",
          "Sikiliza"
        ],
        "explain": "\"Methali\" = a proverb: short wise words the elders use to teach.",
        "explainFr": "« Methali » = un proverbe : des mots sages que les anciens utilisent pour enseigner."
      },
      {
        "id": "sw-k2c5-q13",
        "type": "type-answer",
        "question": "Type \"Guest, come\" in Swahili",
        "questionFr": "Écris « Invité, viens » en swahili",
        "correctAnswer": "Mgeni njoo",
        "explain": "\"Mgeni njoo\" = Guest, come.",
        "explainFr": "« Mgeni njoo » = Invité, viens."
      },
      {
        "id": "sw-k2c5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Swahili?",
        "questionFr": "Comment dit-on « Ensemble » en swahili ?",
        "correctAnswer": "Pamoja",
        "options": [
          "Umoja",
          "Chawa",
          "Pamoja",
          "Saidia"
        ],
        "explain": "\"Pamoja\" = Together.",
        "explainFr": "« Pamoja » = Ensemble."
      },
      {
        "id": "sw-k2c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Help\" in Swahili?",
        "questionFr": "Comment dit-on « Aide » en swahili ?",
        "correctAnswer": "Saidia",
        "options": [
          "Saidia",
          "Chawa",
          "Kidole",
          "Nguvu"
        ],
        "explain": "\"Saidia\" = Help.",
        "explainFr": "« Saidia » = Aide."
      },
      {
        "id": "sw-k2c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Respect\" in Swahili?",
        "questionFr": "Comment dit-on « Respect » en swahili ?",
        "correctAnswer": "Heshima",
        "options": [
          "Huvunjika",
          "Heshima",
          "Mkuu",
          "Mwenyeji apone"
        ],
        "explain": "\"Heshima\" = Respect.",
        "explainFr": "« Heshima » = Respect."
      },
      {
        "id": "sw-k2c5-q17",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Pole pole! Kaa chini.\"",
        "questionFr": "Fais ce que dit Zawadi : « Pole pole! Kaa chini. »",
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
        "explain": "\"Kaa chini\" = sit down.",
        "explainFr": "« Kaa chini » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Pole pole! Kaa chini.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2c5-q18",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Kaa, mgeni wangu.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Kaa, mgeni wangu. »",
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
        "explain": "The elder honours the guest.",
        "explainFr": "L'ancien honore l'invité.",
        "act": {
          "scene": "obi",
          "line": "Kaa, mgeni wangu.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2c5-q19",
        "type": "type-answer",
        "question": "Type \"Slowly\" in Swahili",
        "questionFr": "Écris « Doucement » en swahili",
        "correctAnswer": "Pole pole",
        "explain": "\"Pole pole\" = Slowly.",
        "explainFr": "« Pole pole » = Doucement."
      },
      {
        "id": "sw-k2c5-q20",
        "type": "multiple-choice",
        "question": "What does \"Subira\" mean?",
        "questionFr": "Que veut dire « Subira » ?",
        "correctAnswer": "Patience",
        "options": [
          "Pulls, brings",
          "Patience",
          "Slowly",
          "Journey, the way"
        ],
        "correctAnswerFr": "Patience",
        "optionsFr": [
          "Attire",
          "Patience",
          "Doucement",
          "Le chemin, la marche"
        ],
        "explain": "\"Subira\" = Patience.",
        "explainFr": "« Subira » = Patience."
      }
    ]
  },
  {
    "id": "sw-k2c-6",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Jioni ya methali: an evening of proverbs",
    "titleFr": "Jioni ya methali : une soirée de proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2c6-q1",
        "type": "multiple-choice",
        "question": "Evening of methali on the baraza. Mzee Bakari says \"Sikilizeni!\" Who must listen?",
        "questionFr": "Soirée de methali sur le baraza. Mzee Bakari dit « Sikilizeni ! » Qui doit écouter ?",
        "correctAnswer": "Everyone (all of you)",
        "options": [
          "Everyone (all of you)",
          "Only Juma",
          "Nobody",
          "The drum"
        ],
        "correctAnswerFr": "Tout le monde (vous tous)",
        "optionsFr": [
          "Tout le monde (vous tous)",
          "Seulement Juma",
          "Personne",
          "Le tambour"
        ],
        "explain": "\"-ni\" at the end = to many: sikiliza -> sikilizeni.",
        "explainFr": "« -ni » à la fin = à plusieurs : sikiliza -> sikilizeni.",
        "talk": {
          "who": "elder",
          "line": "Sikilizeni, wanangu!",
          "wave": true
        }
      },
      {
        "id": "sw-k2c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Umoja\" mean?",
        "questionFr": "Que veut dire « Umoja » ?",
        "correctAnswer": "Unity",
        "options": [
          "Strength",
          "Unity",
          "Together",
          "Help"
        ],
        "correctAnswerFr": "Unité",
        "optionsFr": [
          "Force",
          "Unité",
          "Ensemble",
          "Aide"
        ],
        "explain": "\"Umoja\" = Unity.",
        "explainFr": "« Umoja » = Unité."
      },
      {
        "id": "sw-k2c6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Journey, the way\" in Swahili?",
        "questionFr": "Comment dit-on « Le chemin, la marche » en swahili ?",
        "correctAnswer": "Mwendo",
        "options": [
          "Subira",
          "Haraka",
          "Pole pole",
          "Mwendo"
        ],
        "explain": "\"Mwendo\" = Journey, the way.",
        "explainFr": "« Mwendo » = Le chemin, la marche."
      },
      {
        "id": "sw-k2c6-q4",
        "type": "multiple-choice",
        "question": "Do what Mzee Bakari says: \"Kaa barazani.\"",
        "questionFr": "Fais ce que dit Mzee Bakari : « Kaa barazani. »",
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
        "explain": "Sit on the baraza.",
        "explainFr": "Assieds-toi sur le baraza.",
        "act": {
          "scene": "obi",
          "line": "Kaa barazani.",
          "npc": "elder"
        }
      },
      {
        "id": "sw-k2c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Pulls, brings\" in Swahili?",
        "questionFr": "Comment dit-on « Attire » en swahili ?",
        "correctAnswer": "Huvuta",
        "options": [
          "Haraka",
          "Baraka",
          "Huvuta",
          "Pole pole"
        ],
        "explain": "\"Huvuta\" = Pulls, brings.",
        "explainFr": "« Huvuta » = Attire."
      },
      {
        "id": "sw-k2c6-q6",
        "type": "multiple-choice",
        "question": "You learn five new words every day. Which methali fits?",
        "questionFr": "Tu apprends cinq mots chaque jour. Quel methali convient ?",
        "correctAnswer": "Haba na haba hujaza kibaba",
        "options": [
          "Haba na haba hujaza kibaba",
          "Kwa heri",
          "Karibu ndani",
          "Habari za asubuhi"
        ]
      },
      {
        "id": "sw-k2c6-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Proverb\" in Swahili?",
        "questionFr": "Comment dit-on « Proverbe » en swahili ?",
        "correctAnswer": "Methali",
        "options": [
          "Methali",
          "Kibaba",
          "Hekima",
          "Sikiliza"
        ],
        "explain": "\"Methali\" = a proverb: short wise words the elders use to teach.",
        "explainFr": "« Methali » = un proverbe : des mots sages que les anciens utilisent pour enseigner."
      },
      {
        "id": "sw-k2c6-q8",
        "type": "multiple-choice",
        "question": "Juma wants to learn all of Swahili in one day. Mzee says:",
        "questionFr": "Juma veut apprendre tout le swahili en un jour. Mzee dit :",
        "correctAnswer": "Pole pole ndio mwendo",
        "options": [
          "Pole pole ndio mwendo",
          "Mgeni njoo, mwenyeji apone",
          "Kwa heri",
          "Habari za jioni"
        ]
      },
      {
        "id": "sw-k2c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Little by little\" in Swahili?",
        "questionFr": "Comment dit-on « Petit à petit » en swahili ?",
        "correctAnswer": "Haba na haba",
        "options": [
          "Haba na haba",
          "Hujaza",
          "Methali",
          "Hekima"
        ],
        "explain": "\"Haba na haba\" = Little by little.",
        "explainFr": "« Haba na haba » = Petit à petit."
      },
      {
        "id": "sw-k2c6-q10",
        "type": "multiple-choice",
        "question": "What does \"Pole pole\" mean?",
        "questionFr": "Que veut dire « Pole pole » ?",
        "correctAnswer": "Slowly",
        "options": [
          "Blessing",
          "Journey, the way",
          "Hurry, fast",
          "Slowly"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Bénédiction",
          "Le chemin, la marche",
          "Vite",
          "Doucement"
        ],
        "explain": "\"Pole pole\" = Slowly.",
        "explainFr": "« Pole pole » = Doucement."
      },
      {
        "id": "sw-k2c6-q11",
        "type": "type-answer",
        "question": "Type \"Hurry, fast\" in Swahili",
        "questionFr": "Écris « Vite » en swahili",
        "correctAnswer": "Haraka",
        "explain": "\"Haraka\" = Hurry, fast.",
        "explainFr": "« Haraka » = Vite."
      },
      {
        "id": "sw-k2c6-q12",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Mgeni amefika. Lete tende.\"",
        "questionFr": "Fais ce que dit Zawadi : « Mgeni amefika. Lete tende. »",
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
        "explain": "A guest: bring dates.",
        "explainFr": "Un invité : apporte des dattes.",
        "act": {
          "scene": "obi",
          "line": "Mgeni amefika. Lete tende.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2c6-q13",
        "type": "type-answer",
        "question": "Type \"Proverb\" in Swahili",
        "questionFr": "Écris « Proverbe » en swahili",
        "correctAnswer": "Methali",
        "explain": "\"Methali\" = a proverb: short wise words the elders use to teach.",
        "explainFr": "« Methali » = un proverbe : des mots sages que les anciens utilisent pour enseigner."
      },
      {
        "id": "sw-k2c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Respect\" in Swahili?",
        "questionFr": "Comment dit-on « Respect » en swahili ?",
        "correctAnswer": "Heshima",
        "options": [
          "Huvunjika",
          "Heshima",
          "Mkuu",
          "Mwenyeji apone"
        ],
        "explain": "\"Heshima\" = Respect.",
        "explainFr": "« Heshima » = Respect."
      },
      {
        "id": "sw-k2c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Nguvu\" mean?",
        "questionFr": "Que veut dire « Nguvu » ?",
        "correctAnswer": "Strength",
        "options": [
          "Unity",
          "Strength",
          "Help",
          "Louse"
        ],
        "correctAnswerFr": "Force",
        "optionsFr": [
          "Unité",
          "Force",
          "Aide",
          "Pou"
        ],
        "explain": "\"Nguvu\" = Strength.",
        "explainFr": "« Nguvu » = Force."
      },
      {
        "id": "sw-k2c6-q16",
        "type": "multiple-choice",
        "question": "Hamisi cannot lift the drum alone. Mzee says:",
        "questionFr": "Hamisi ne peut pas soulever le tambour seul. Mzee dit :",
        "correctAnswer": "Kidole kimoja hakivunji chawa",
        "options": [
          "Kidole kimoja hakivunji chawa",
          "Haraka haraka haina baraka",
          "Lala salama",
          "Hodi"
        ]
      },
      {
        "id": "sw-k2c6-q17",
        "type": "multiple-choice",
        "question": "What does \"Baraka\" mean?",
        "questionFr": "Que veut dire « Baraka » ?",
        "correctAnswer": "Blessing",
        "options": [
          "Blessing",
          "Pulls, brings",
          "Hurry, fast",
          "Journey, the way"
        ],
        "correctAnswerFr": "Bénédiction",
        "optionsFr": [
          "Bénédiction",
          "Attire",
          "Vite",
          "Le chemin, la marche"
        ],
        "explain": "\"Baraka\" = Blessing.",
        "explainFr": "« Baraka » = Bénédiction."
      },
      {
        "id": "sw-k2c6-q18",
        "type": "multiple-choice",
        "question": "Juma greets the elder with Shikamoo and stands up. What is he showing?",
        "questionFr": "Juma salue l'ancien avec Shikamoo et se lève. Que montre-t-il ?",
        "correctAnswer": "Heshima",
        "options": [
          "Heshima",
          "Haraka",
          "Mvua",
          "Kahawa"
        ],
        "explain": "\"Heshima\" = respect: greeting first and standing up for an elder.",
        "explainFr": "« Heshima » = respect : saluer d'abord et se lever pour un ancien."
      },
      {
        "id": "sw-k2c6-q19",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Tusaidiane! Beba kikapu.\"",
        "questionFr": "Fais ce que dit Zawadi : « Tusaidiane! Beba kikapu. »",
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
        "explain": "Help each other.",
        "explainFr": "Aidez-vous.",
        "act": {
          "scene": "obi",
          "line": "Tusaidiane! Beba kikapu.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2c6-q20",
        "type": "type-answer",
        "question": "Type \"So the host may prosper\" in Swahili",
        "questionFr": "Écris « Pour que l'hôte prospère » en swahili",
        "correctAnswer": "Mwenyeji apone",
        "explain": "\"Mwenyeji apone\" = So the host may prosper.",
        "explainFr": "« Mwenyeji apone » = Pour que l'hôte prospère."
      }
    ]
  },
  {
    "id": "sw-k2c-7",
    "stageId": "swahili-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Mtihani wa methali: the proverb test",
    "titleFr": "Mtihani wa methali : l'épreuve des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "sw-k2c7-q1",
        "type": "multiple-choice",
        "question": "The methali test. You save one shilling a day. Which methali?",
        "questionFr": "L'épreuve des methali. Tu économises un shilling par jour. Quel methali ?",
        "correctAnswer": "Haba na haba hujaza kibaba",
        "options": [
          "Haba na haba hujaza kibaba",
          "Haraka haraka haina baraka",
          "Mgeni njoo, mwenyeji apone",
          "Pole pole ndio mwendo"
        ],
        "talk": {
          "who": "elder",
          "line": "Sema methali, mwanangu.",
          "reply": "Vizuri!"
        }
      },
      {
        "id": "sw-k2c7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Swahili?",
        "questionFr": "Comment dit-on « Doucement » en swahili ?",
        "correctAnswer": "Pole pole",
        "options": [
          "Pole pole",
          "Subira",
          "Mwendo",
          "Baraka"
        ],
        "explain": "\"Pole pole\" = Slowly.",
        "explainFr": "« Pole pole » = Doucement."
      },
      {
        "id": "sw-k2c7-m2",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Tusaidiane! Beba kikapu.\"",
        "questionFr": "Fais ce que dit Zawadi : « Tusaidiane! Beba kikapu. »",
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
        "explain": "Help each other.",
        "explainFr": "Aidez-vous.",
        "act": {
          "scene": "obi",
          "line": "Tusaidiane! Beba kikapu.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2c7-m3",
        "type": "type-answer",
        "question": "Type \"Guest, come\" in Swahili",
        "questionFr": "Écris « Invité, viens » en swahili",
        "correctAnswer": "Mgeni njoo",
        "explain": "\"Mgeni njoo\" = Guest, come.",
        "explainFr": "« Mgeni njoo » = Invité, viens."
      },
      {
        "id": "sw-k2c7-m4",
        "type": "multiple-choice",
        "question": "What does \"Mwendo\" mean?",
        "questionFr": "Que veut dire « Mwendo » ?",
        "correctAnswer": "Journey, the way",
        "options": [
          "Journey, the way",
          "Pulls, brings",
          "Hurry, fast",
          "Blessing"
        ],
        "correctAnswerFr": "Le chemin, la marche",
        "optionsFr": [
          "Le chemin, la marche",
          "Attire",
          "Vite",
          "Bénédiction"
        ],
        "explain": "\"Mwendo\" = Journey, the way.",
        "explainFr": "« Mwendo » = Le chemin, la marche."
      },
      {
        "id": "sw-k2c7-m5",
        "type": "type-answer",
        "question": "Type \"Unity\" in Swahili",
        "questionFr": "Écris « Unité » en swahili",
        "correctAnswer": "Umoja",
        "explain": "\"Umoja\" = Unity.",
        "explainFr": "« Umoja » = Unité."
      },
      {
        "id": "sw-k2c7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Blessing\" in Swahili?",
        "questionFr": "Comment dit-on « Bénédiction » en swahili ?",
        "correctAnswer": "Baraka",
        "options": [
          "Mwendo",
          "Haraka",
          "Baraka",
          "Huvuta"
        ],
        "explain": "\"Baraka\" = Blessing.",
        "explainFr": "« Baraka » = Bénédiction."
      },
      {
        "id": "sw-k2c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Haraka\" mean?",
        "questionFr": "Que veut dire « Haraka » ?",
        "correctAnswer": "Hurry, fast",
        "options": [
          "Slowly",
          "Hurry, fast",
          "Blessing",
          "Patience"
        ],
        "correctAnswerFr": "Vite",
        "optionsFr": [
          "Doucement",
          "Vite",
          "Bénédiction",
          "Patience"
        ],
        "explain": "\"Haraka\" = Hurry, fast.",
        "explainFr": "« Haraka » = Vite."
      },
      {
        "id": "sw-k2c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Swahili?",
        "questionFr": "Comment dit-on « Ensemble » en swahili ?",
        "correctAnswer": "Pamoja",
        "options": [
          "Umoja",
          "Chawa",
          "Pamoja",
          "Saidia"
        ],
        "explain": "\"Pamoja\" = Together.",
        "explainFr": "« Pamoja » = Ensemble."
      },
      {
        "id": "sw-k2c7-m9",
        "type": "type-answer",
        "question": "Type \"Finger\" in Swahili",
        "questionFr": "Écris « Doigt » en swahili",
        "correctAnswer": "Kidole",
        "explain": "\"Kidole\" = Finger.",
        "explainFr": "« Kidole » = Doigt."
      },
      {
        "id": "sw-k2c7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"So the host may prosper\" in Swahili?",
        "questionFr": "Comment dit-on « Pour que l'hôte prospère » en swahili ?",
        "correctAnswer": "Mwenyeji apone",
        "options": [
          "Huvunjika",
          "Mwenyeji apone",
          "Mgeni njoo",
          "Mkuu"
        ],
        "explain": "\"Mwenyeji apone\" = So the host may prosper.",
        "explainFr": "« Mwenyeji apone » = Pour que l'hôte prospère."
      },
      {
        "id": "sw-k2c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Sikiliza\" mean?",
        "questionFr": "Que veut dire « Sikiliza » ?",
        "correctAnswer": "Listen",
        "options": [
          "Little by little",
          "Listen",
          "Small measure (cup)",
          "Fills"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Petit à petit",
          "Écoute",
          "Petite mesure",
          "Remplit"
        ],
        "explain": "\"Sikiliza\" = Listen.",
        "explainFr": "« Sikiliza » = Écoute."
      },
      {
        "id": "sw-k2c7-m12",
        "type": "multiple-choice",
        "question": "What does \"Kibaba\" mean?",
        "questionFr": "Que veut dire « Kibaba » ?",
        "correctAnswer": "Small measure (cup)",
        "options": [
          "Meaning",
          "Fills",
          "Little by little",
          "Small measure (cup)"
        ],
        "correctAnswerFr": "Petite mesure",
        "optionsFr": [
          "Sens",
          "Remplit",
          "Petit à petit",
          "Petite mesure"
        ],
        "explain": "\"Kibaba\" = a small measure for grain.",
        "explainFr": "« Kibaba » = une petite mesure pour le grain."
      },
      {
        "id": "sw-k2c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Fills\" in Swahili?",
        "questionFr": "Comment dit-on « Remplit » en swahili ?",
        "correctAnswer": "Hujaza",
        "options": [
          "Sikiliza",
          "Hujaza",
          "Methali",
          "Maana"
        ],
        "explain": "\"Hujaza\" = Fills.",
        "explainFr": "« Hujaza » = Remplit."
      },
      {
        "id": "sw-k2c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Leg\" in Swahili?",
        "questionFr": "Comment dit-on « Jambe » en swahili ?",
        "correctAnswer": "Guu",
        "options": [
          "Heshima",
          "Guu",
          "Mwenyeji apone",
          "Mgeni njoo"
        ],
        "explain": "\"Guu\" = Leg.",
        "explainFr": "« Guu » = Jambe."
      },
      {
        "id": "sw-k2c7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Gets broken\" in Swahili?",
        "questionFr": "Comment dit-on « Se casse » en swahili ?",
        "correctAnswer": "Huvunjika",
        "options": [
          "Huvunjika",
          "Guu",
          "Mkuu",
          "Heshima"
        ],
        "explain": "\"Huvunjika\" = Gets broken.",
        "explainFr": "« Huvunjika » = Se casse."
      },
      {
        "id": "sw-k2c7-m16",
        "type": "multiple-choice",
        "question": "What does \"Saidia\" mean?",
        "questionFr": "Que veut dire « Saidia » ?",
        "correctAnswer": "Help",
        "options": [
          "Help",
          "Together",
          "Finger",
          "Unity"
        ],
        "correctAnswerFr": "Aide",
        "optionsFr": [
          "Aide",
          "Ensemble",
          "Doigt",
          "Unité"
        ],
        "explain": "\"Saidia\" = Help.",
        "explainFr": "« Saidia » = Aide."
      },
      {
        "id": "sw-k2c7-m17",
        "type": "multiple-choice",
        "question": "Do what Zawadi says: \"Mgeni amefika. Lete tende.\"",
        "questionFr": "Fais ce que dit Zawadi : « Mgeni amefika. Lete tende. »",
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
        "explain": "A guest: bring dates.",
        "explainFr": "Un invité : apporte des dattes.",
        "act": {
          "scene": "obi",
          "line": "Mgeni amefika. Lete tende.",
          "npc": "woman"
        }
      },
      {
        "id": "sw-k2c7-m18",
        "type": "multiple-choice",
        "question": "What does \"Hekima\" mean?",
        "questionFr": "Que veut dire « Hekima » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Wisdom",
          "Proverb",
          "Meaning",
          "Listen"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Sagesse",
          "Proverbe",
          "Sens",
          "Écoute"
        ],
        "explain": "\"Hekima\" = Wisdom.",
        "explainFr": "« Hekima » = Sagesse."
      },
      {
        "id": "sw-k2c7-q20",
        "type": "multiple-choice",
        "question": "Mzee Bakari: \"Una hekima!\" What do you have?",
        "questionFr": "Mzee Bakari : « Una hekima ! » Qu'as-tu ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Wisdom",
          "A drum",
          "A cold",
          "Money"
        ],
        "correctAnswerFr": "De la sagesse",
        "optionsFr": [
          "De la sagesse",
          "Un tambour",
          "Un rhume",
          "De l'argent"
        ],
        "talk": {
          "who": "elder",
          "line": "Una hekima, mwanangu!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-2
  // <<< new course end
];
