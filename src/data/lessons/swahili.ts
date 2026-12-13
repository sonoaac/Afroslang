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
  // <<< new course end
];
