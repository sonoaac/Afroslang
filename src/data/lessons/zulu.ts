import { Lesson } from '../../types';

type RawLesson = Omit<Lesson, 'stageId' | 'lessonNumber'> & { level?: number };

// The new Zulu course (12/13, notes/zulu-plan.md), written by art/lessons/zulu_*.py between the markers, comes first.
// Until every stage is built, the old filler lessons below fill the stages after it.
export const zuluLessons: Array<RawLesson | Lesson> = [
  // >>> new course (art/lessons/zulu_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/zulu_stage1.py)
  {
    "id": "zu-lesson-1",
    "stageId": "zulu-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Sawubona! Meet Sipho and Nomsa",
    "titleFr": "Sawubona ! Rencontre Sipho et Nomsa",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-l1-q1",
        "type": "multiple-choice",
        "question": "Sipho waves at you across the meeting place. What is he saying?",
        "questionFr": "Sipho te fait signe de l'autre côté de la place. Que dit-il ?",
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
        "explain": "\"Sawubona!\" = hello (\"I see you\"). The answer: \"Yebo, sawubona!\"",
        "explainFr": "« Sawubona ! » = bonjour (« je te vois »). On répond : « Yebo, sawubona ! »",
        "talk": {
          "who": "ugo",
          "line": "Sawubona!",
          "wave": true,
          "reply": "Yebo, sawubona!"
        }
      },
      {
        "id": "zu-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"Sawubona\" mean?",
        "questionFr": "Que veut dire « Sawubona » ?",
        "correctAnswer": "Hello",
        "options": [
          "Yes",
          "I am well",
          "Hello",
          "Thank you"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Oui",
          "Je vais bien",
          "Bonjour",
          "Merci"
        ],
        "explain": "\"Sawubona\" = hello, to one person. It means \"I see you\".",
        "explainFr": "« Sawubona » = bonjour, à une personne. Ça veut dire « je te vois »."
      },
      {
        "id": "zu-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"Yebo\" mean?",
        "questionFr": "Que veut dire « Yebo » ?",
        "correctAnswer": "Yes",
        "options": [
          "I am well",
          "Yes",
          "What is your name?",
          "Name"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Je vais bien",
          "Oui",
          "Comment tu t'appelles ?",
          "Nom"
        ],
        "explain": "\"Yebo\" = yes. \"Yebo, sawubona\" is the answer to Sawubona: yes, I see you too.",
        "explainFr": "« Yebo » = oui. « Yebo, sawubona » est la réponse à Sawubona : oui, je te vois aussi."
      },
      {
        "id": "zu-l1-q4",
        "type": "multiple-choice",
        "question": "Nomsa asks you something. What does she want to know?",
        "questionFr": "Nomsa te demande quelque chose. Que veut-elle savoir ?",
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
        "explain": "\"Unjani?\" = how are you?",
        "explainFr": "« Unjani ? » = comment vas-tu ?",
        "talk": {
          "who": "ada",
          "line": "Unjani?",
          "reply": "Ngiyaphila!"
        }
      },
      {
        "id": "zu-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"Unjani?\" mean?",
        "questionFr": "Que veut dire « Unjani? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "Yes",
          "How are you?",
          "Name",
          "Hello"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Oui",
          "Comment ça va ?",
          "Nom",
          "Bonjour"
        ],
        "explain": "\"Unjani?\" = how are you? (to one person)",
        "explainFr": "« Unjani ? » = comment vas-tu ? (à une personne)"
      },
      {
        "id": "zu-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ngiyaphila\" mean?",
        "questionFr": "Que veut dire « Ngiyaphila » ?",
        "correctAnswer": "I am well",
        "options": [
          "What is your name?",
          "Hello",
          "How are you?",
          "I am well"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Bonjour",
          "Comment ça va ?",
          "Je vais bien"
        ],
        "explain": "\"Ngi-ya-phila\" = I am living well: the answer to Unjani.",
        "explainFr": "« Ngi-ya-phila » = je vis bien : la réponse à Unjani."
      },
      {
        "id": "zu-l1-q7",
        "type": "type-answer",
        "question": "Answer Nomsa: tell her you are well.",
        "questionFr": "Réponds à Nomsa : dis-lui que tu vas bien.",
        "correctAnswer": "Ngiyaphila",
        "explain": "\"Ngiyaphila\" = I am well. You can add \"wena unjani?\" = and you?",
        "explainFr": "« Ngiyaphila » = je vais bien. Tu peux ajouter « wena unjani ? » = et toi ?"
      },
      {
        "id": "zu-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"Igama\" mean?",
        "questionFr": "Que veut dire « Igama » ?",
        "correctAnswer": "Name",
        "options": [
          "How are you?",
          "Thank you",
          "Yes",
          "Name"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Comment ça va ?",
          "Merci",
          "Oui",
          "Nom"
        ],
        "explain": "\"Igama\" = Name.",
        "explainFr": "« Igama » = Nom."
      },
      {
        "id": "zu-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"Ngubani igama lakho?\" mean?",
        "questionFr": "Que veut dire « Ngubani igama lakho? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "What is your name?",
          "I am well",
          "Yes",
          "Hello"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Je vais bien",
          "Oui",
          "Bonjour"
        ],
        "explain": "\"Ngubani\" = who is it, \"igama lakho\" = your name: \"who is your name?\"",
        "explainFr": "« Ngubani » = qui est-ce, « igama lakho » = ton nom : « qui est ton nom ? »"
      },
      {
        "id": "zu-l1-q10",
        "type": "multiple-choice",
        "question": "What does Sipho ask you?",
        "questionFr": "Que te demande Sipho ?",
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
          "line": "Ngubani igama lakho?"
        }
      },
      {
        "id": "zu-l1-q11",
        "type": "type-answer",
        "question": "Answer Sipho with YOUR name: \"Igama lami ngu…\" (the name joins on: nguSipho)",
        "questionFr": "Réponds à Sipho avec TON prénom : « Igama lami ngu… » (le prénom se colle : nguSipho)",
        "correctAnswer": "Igama lami ngu…",
        "explain": "Igama lami ngu… = My name is … (igama = name, lami = my, ngu- = it is; it joins the name: nguNomsa)",
        "explainFr": "Igama lami ngu… = Je m'appelle … (igama = nom, lami = mon, ngu- = c'est ; il se colle au prénom : nguNomsa)",
        "acceptPrefix": "Igama lami ngu",
        "talk": {
          "who": "ugo",
          "line": "Ngubani igama lakho?",
          "reply": "Siyakwamukela, {name}!"
        }
      },
      {
        "id": "zu-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"Ngiyabonga\" mean?",
        "questionFr": "Que veut dire « Ngiyabonga » ?",
        "correctAnswer": "Thank you",
        "options": [
          "Thank you",
          "How are you?",
          "Yes",
          "Hello"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Merci",
          "Comment ça va ?",
          "Oui",
          "Bonjour"
        ],
        "explain": "\"Ngi-ya-bonga\" = I am thanking.",
        "explainFr": "« Ngi-ya-bonga » = je remercie."
      },
      {
        "id": "zu-l1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Zulu?",
        "questionFr": "Comment dit-on « Oui » en zoulou ?",
        "correctAnswer": "Yebo",
        "options": [
          "Ngiyaphila",
          "Unjani?",
          "Yebo",
          "Ngiyabonga"
        ],
        "explain": "\"Yebo\" = yes. \"Yebo, sawubona\" is the answer to Sawubona: yes, I see you too.",
        "explainFr": "« Yebo » = oui. « Yebo, sawubona » est la réponse à Sawubona : oui, je te vois aussi."
      },
      {
        "id": "zu-l1-q14",
        "type": "multiple-choice",
        "question": "What is Nomsa telling you?",
        "questionFr": "Que te dit Nomsa ?",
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
        "explain": "\"Igama lami nguNomsa\" = my name is Nomsa. (Nomsa means \"kindness\".)",
        "explainFr": "« Igama lami nguNomsa » = je m'appelle Nomsa. (Nomsa veut dire « bonté ».)",
        "talk": {
          "who": "ada",
          "line": "Igama lami nguNomsa."
        }
      },
      {
        "id": "zu-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I am well\" in Zulu?",
        "questionFr": "Comment dit-on « Je vais bien » en zoulou ?",
        "correctAnswer": "Ngiyaphila",
        "options": [
          "Ngubani igama lakho?",
          "Ngiyabonga",
          "Igama",
          "Ngiyaphila"
        ],
        "explain": "\"Ngi-ya-phila\" = I am living well: the answer to Unjani.",
        "explainFr": "« Ngi-ya-phila » = je vis bien : la réponse à Unjani."
      },
      {
        "id": "zu-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Zulu?",
        "questionFr": "Comment dit-on « Nom » en zoulou ?",
        "correctAnswer": "Igama",
        "options": [
          "Igama",
          "Yebo",
          "Ngiyabonga",
          "Sawubona"
        ],
        "explain": "\"Igama\" = Name.",
        "explainFr": "« Igama » = Nom."
      },
      {
        "id": "zu-l1-q17",
        "type": "multiple-choice",
        "question": "In \"igama lami\", which word means \"my\"?",
        "questionFr": "Dans « igama lami », quel mot veut dire « mon » ?",
        "correctAnswer": "lami",
        "options": [
          "lami",
          "igama",
          "lakho",
          "yebo"
        ],
        "explain": "\"Igama\" = name, \"lami\" = my, \"lakho\" = your: the word for \"my\" comes AFTER the thing in Zulu.",
        "explainFr": "« Igama » = nom, « lami » = mon, « lakho » = ton : en zoulou, « mon » vient APRÈS la chose."
      },
      {
        "id": "zu-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Zulu?",
        "questionFr": "Comment dit-on « Comment ça va ? » en zoulou ?",
        "correctAnswer": "Unjani?",
        "options": [
          "Unjani?",
          "Sawubona",
          "Ngiyabonga",
          "Ngiyaphila"
        ],
        "explain": "\"Unjani?\" = how are you? (to one person)",
        "explainFr": "« Unjani ? » = comment vas-tu ? (à une personne)"
      },
      {
        "id": "zu-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Zulu?",
        "questionFr": "Comment dit-on « Bonjour » en zoulou ?",
        "correctAnswer": "Sawubona",
        "options": [
          "Igama",
          "Yebo",
          "Unjani?",
          "Sawubona"
        ],
        "explain": "\"Sawubona\" = hello, to one person. It means \"I see you\".",
        "explainFr": "« Sawubona » = bonjour, à une personne. Ça veut dire « je te vois »."
      },
      {
        "id": "zu-l1-q20",
        "type": "multiple-choice",
        "question": "Nomsa gives you a mango. What do you say?",
        "questionFr": "Nomsa te donne une mangue. Que dis-tu ?",
        "correctAnswer": "Ngiyabonga",
        "options": [
          "Ngiyabonga",
          "Sawubona",
          "Unjani",
          "Yebo"
        ],
        "talk": {
          "who": "ada",
          "line": "Nanti!",
          "reply": "Ngiyabonga!"
        }
      }
    ]
  },
  {
    "id": "zu-lesson-2",
    "stageId": "zulu-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ekamelweni likaNomsa: in Nomsa's room",
    "titleFr": "Ekamelweni likaNomsa : dans la chambre de Nomsa",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"Umnyango\" mean?",
        "questionFr": "Que veut dire « Umnyango » ?",
        "correctAnswer": "Door",
        "options": [
          "Door",
          "Open",
          "Close",
          "Please (I ask)"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Porte",
          "Ouvrir",
          "Fermer",
          "S'il te plaît (je demande)"
        ],
        "explain": "\"Umnyango\" = Door.",
        "explainFr": "« Umnyango » = Porte."
      },
      {
        "id": "zu-l2-q2",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Ngicela uvale umnyango\" = please close the door: vala = close, umnyango = door.",
        "explainFr": "« Ngicela uvale umnyango » = ferme la porte, s'il te plaît : vala = fermer, umnyango = porte.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Ngicela uvale umnyango."
        }
      },
      {
        "id": "zu-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"Isibani\" mean?",
        "questionFr": "Que veut dire « Isibani » ?",
        "correctAnswer": "Lamp, light",
        "options": [
          "Switch on, light",
          "Lamp, light",
          "Door",
          "Close"
        ],
        "correctAnswerFr": "Lampe",
        "optionsFr": [
          "Allumer",
          "Lampe",
          "Porte",
          "Fermer"
        ],
        "explain": "\"Isibani\" = Lamp, light.",
        "explainFr": "« Isibani » = Lampe."
      },
      {
        "id": "zu-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"Ikamelo\" mean?",
        "questionFr": "Que veut dire « Ikamelo » ?",
        "correctAnswer": "Room",
        "options": [
          "Room",
          "Switch on, light",
          "Close",
          "Put out"
        ],
        "correctAnswerFr": "Chambre",
        "optionsFr": [
          "Chambre",
          "Allumer",
          "Fermer",
          "Éteindre"
        ],
        "explain": "\"Ikamelo\" = Room.",
        "explainFr": "« Ikamelo » = Chambre."
      },
      {
        "id": "zu-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"Vula\" mean?",
        "questionFr": "Que veut dire « Vula » ?",
        "correctAnswer": "Open",
        "options": [
          "Open",
          "Close",
          "Please (I ask)",
          "Lamp, light"
        ],
        "correctAnswerFr": "Ouvrir",
        "optionsFr": [
          "Ouvrir",
          "Fermer",
          "S'il te plaît (je demande)",
          "Lampe"
        ],
        "explain": "\"Vula\" = Open.",
        "explainFr": "« Vula » = Ouvrir."
      },
      {
        "id": "zu-l2-q6",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Cisha isibani\" = put out the lamp.",
        "explainFr": "« Cisha isibani » = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Cisha isibani."
        }
      },
      {
        "id": "zu-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"Vala\" mean?",
        "questionFr": "Que veut dire « Vala » ?",
        "correctAnswer": "Close",
        "options": [
          "Put out",
          "Open",
          "Switch on, light",
          "Close"
        ],
        "correctAnswerFr": "Fermer",
        "optionsFr": [
          "Éteindre",
          "Ouvrir",
          "Allumer",
          "Fermer"
        ],
        "explain": "\"Vala\" = close, \"vula\" = open: only one vowel changes.",
        "explainFr": "« Vala » = fermer, « vula » = ouvrir : une seule voyelle change."
      },
      {
        "id": "zu-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"Khanyisa\" mean?",
        "questionFr": "Que veut dire « Khanyisa » ?",
        "correctAnswer": "Switch on, light",
        "options": [
          "Switch on, light",
          "Room",
          "Please (I ask)",
          "Open"
        ],
        "correctAnswerFr": "Allumer",
        "optionsFr": [
          "Allumer",
          "Chambre",
          "S'il te plaît (je demande)",
          "Ouvrir"
        ],
        "explain": "\"Khanyisa\" = Switch on, light.",
        "explainFr": "« Khanyisa » = Allumer."
      },
      {
        "id": "zu-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"Cisha\" mean?",
        "questionFr": "Que veut dire « Cisha » ?",
        "correctAnswer": "Put out",
        "options": [
          "Put out",
          "Lamp, light",
          "Door",
          "Room"
        ],
        "correctAnswerFr": "Éteindre",
        "optionsFr": [
          "Éteindre",
          "Lampe",
          "Porte",
          "Chambre"
        ],
        "explain": "\"Cisha\": c is a click, the \"tsk\" sound of the tongue on the teeth.",
        "explainFr": "« Cisha » : le c est un clic, le « tss » de la langue sur les dents."
      },
      {
        "id": "zu-l2-q10",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Uvule umnyango\" = (that you) open the door: after ngicela, vula becomes uvule.",
        "explainFr": "« Uvule umnyango » = (que tu) ouvres la porte : après ngicela, vula devient uvule.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "Ngicela uvule umnyango."
        }
      },
      {
        "id": "zu-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"Ngicela\" mean?",
        "questionFr": "Que veut dire « Ngicela » ?",
        "correctAnswer": "Please (I ask)",
        "options": [
          "Door",
          "Please (I ask)",
          "Put out",
          "Room"
        ],
        "correctAnswerFr": "S'il te plaît (je demande)",
        "optionsFr": [
          "Porte",
          "S'il te plaît (je demande)",
          "Éteindre",
          "Chambre"
        ],
        "explain": "\"Ngicela\" = I ask for, please: \"Ngicela uvale umnyango\" = please close the door.",
        "explainFr": "« Ngicela » = je demande, s'il te plaît : « Ngicela uvale umnyango » = ferme la porte, s'il te plaît."
      },
      {
        "id": "zu-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp, light\" in Zulu?",
        "questionFr": "Comment dit-on « Lampe » en zoulou ?",
        "correctAnswer": "Isibani",
        "options": [
          "Isibani",
          "Vala",
          "Ikamelo",
          "Umnyango"
        ],
        "explain": "\"Isibani\" = Lamp, light.",
        "explainFr": "« Isibani » = Lampe."
      },
      {
        "id": "zu-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Zulu?",
        "questionFr": "Comment dit-on « Ouvrir » en zoulou ?",
        "correctAnswer": "Vula",
        "options": [
          "Vala",
          "Cisha",
          "Ikamelo",
          "Vula"
        ],
        "explain": "\"Vula\" = Open.",
        "explainFr": "« Vula » = Ouvrir."
      },
      {
        "id": "zu-l2-q14",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Khanyisa isibani\" = switch on the lamp.",
        "explainFr": "« Khanyisa isibani » = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Khanyisa isibani."
        }
      },
      {
        "id": "zu-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Close\" in Zulu?",
        "questionFr": "Comment dit-on « Fermer » en zoulou ?",
        "correctAnswer": "Vala",
        "options": [
          "Khanyisa",
          "Vala",
          "Isibani",
          "Ikamelo"
        ],
        "explain": "\"Vala\" = close, \"vula\" = open: only one vowel changes.",
        "explainFr": "« Vala » = fermer, « vula » = ouvrir : une seule voyelle change."
      },
      {
        "id": "zu-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Room\" in Zulu?",
        "questionFr": "Comment dit-on « Chambre » en zoulou ?",
        "correctAnswer": "Ikamelo",
        "options": [
          "Ngicela",
          "Vula",
          "Cisha",
          "Ikamelo"
        ],
        "explain": "\"Ikamelo\" = Room.",
        "explainFr": "« Ikamelo » = Chambre."
      },
      {
        "id": "zu-l2-q17",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "The plain command: \"Vala umnyango!\" = close the door! \"Ngicela\" makes it polite.",
        "explainFr": "L'ordre simple : « Vala umnyango ! » = ferme la porte ! « Ngicela » le rend poli.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Vala umnyango."
        }
      },
      {
        "id": "zu-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Switch on, light\" in Zulu?",
        "questionFr": "Comment dit-on « Allumer » en zoulou ?",
        "correctAnswer": "Khanyisa",
        "options": [
          "Cisha",
          "Vula",
          "Umnyango",
          "Khanyisa"
        ],
        "explain": "\"Khanyisa\" = Switch on, light.",
        "explainFr": "« Khanyisa » = Allumer."
      },
      {
        "id": "zu-l2-q19",
        "type": "multiple-choice",
        "question": "Nomsa says \"Ngiyabonga!\" after you help her. What do you answer?",
        "questionFr": "Nomsa dit « Ngiyabonga ! » après ton aide. Que réponds-tu ?",
        "correctAnswer": "Kulungile",
        "options": [
          "Kulungile",
          "Sawubona",
          "Unjani",
          "Cisha"
        ],
        "explain": "\"Kulungile\" = it is fine, no problem: a friendly answer to thank you.",
        "explainFr": "« Kulungile » = c'est bon, pas de souci : une réponse amicale à merci.",
        "talk": {
          "who": "ada",
          "line": "Ngiyabonga!",
          "reply": "Kulungile!"
        }
      },
      {
        "id": "zu-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Zulu?",
        "questionFr": "Comment dit-on « Porte » en zoulou ?",
        "correctAnswer": "Umnyango",
        "options": [
          "Ikamelo",
          "Umnyango",
          "Ngicela",
          "Vala"
        ],
        "explain": "\"Umnyango\" = Door.",
        "explainFr": "« Umnyango » = Porte."
      }
    ]
  },
  {
    "id": "zu-lesson-3",
    "stageId": "zulu-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Imisindo: the sounds of Zulu, clicks and all",
    "titleFr": "Imisindo : les sons du zoulou, clics compris",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-l3-q1",
        "type": "multiple-choice",
        "question": "Zulu has three click letters. Which ones?",
        "questionFr": "Le zoulou a trois lettres-clics. Lesquelles ?",
        "correctAnswer": "c, q and x",
        "options": [
          "c, q and x",
          "k, g and h",
          "b, d and p",
          "There are no clicks"
        ],
        "correctAnswerFr": "c, q et x",
        "optionsFr": [
          "c, q et x",
          "k, g et h",
          "b, d et p",
          "Il n'y a pas de clics"
        ],
        "explain": "c = the \"tsk\" on the teeth (cisha), q = a hollow pop (iqanda), x = a side click (ixoxo). They are real letters, said inside words.",
        "explainFr": "c = le « tss » sur les dents (cisha), q = un « plop » creux (iqanda), x = un clic sur le côté (ixoxo). Ce sont de vraies lettres."
      },
      {
        "id": "zu-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"Iqanda\" mean?",
        "questionFr": "Que veut dire « Iqanda » ?",
        "correctAnswer": "Egg",
        "options": [
          "Sit, stay",
          "I understand",
          "I do not understand",
          "Egg"
        ],
        "correctAnswerFr": "Œuf",
        "optionsFr": [
          "S'asseoir, rester",
          "Je comprends",
          "Je ne comprends pas",
          "Œuf"
        ],
        "explain": "\"q\" = a hollow pop of the tongue from the roof of the mouth, like a cork: i-(pop)a-nda.",
        "explainFr": "« q » = un « plop » creux de la langue contre le palais, comme un bouchon."
      },
      {
        "id": "zu-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ixoxo\" mean?",
        "questionFr": "Que veut dire « Ixoxo » ?",
        "correctAnswer": "Frog",
        "options": [
          "Sit, stay",
          "Frog",
          "Egg",
          "Eat"
        ],
        "correctAnswerFr": "Grenouille",
        "optionsFr": [
          "S'asseoir, rester",
          "Grenouille",
          "Œuf",
          "Manger"
        ],
        "explain": "\"x\" = a side click, the sound you make to urge on a horse.",
        "explainFr": "« x » = un clic sur le côté, le bruit pour faire avancer un cheval."
      },
      {
        "id": "zu-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"Hlala\" mean?",
        "questionFr": "Que veut dire « Hlala » ?",
        "correctAnswer": "Sit, stay",
        "options": [
          "Please say it again",
          "Frog",
          "Sit, stay",
          "I understand"
        ],
        "correctAnswerFr": "S'asseoir, rester",
        "optionsFr": [
          "Répète, s'il te plaît",
          "Grenouille",
          "S'asseoir, rester",
          "Je comprends"
        ],
        "explain": "\"hl\" = a breathy \"sl\", air past the side of the tongue.",
        "explainFr": "« hl » = un « sl » soufflé, l'air passe sur le côté de la langue."
      },
      {
        "id": "zu-l3-q5",
        "type": "multiple-choice",
        "question": "Where does the stress fall in most Zulu words?",
        "questionFr": "Où tombe l'accent dans la plupart des mots zoulous ?",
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
        "explain": "sa-wu-BO-na, ngi-ya-BO-nga: the second-last syllable is a little longer.",
        "explainFr": "sa-wu-BO-na, ngi-ya-BO-nga : l'avant-dernière syllabe est un peu plus longue."
      },
      {
        "id": "zu-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"Dla\" mean?",
        "questionFr": "Que veut dire « Dla » ?",
        "correctAnswer": "Eat",
        "options": [
          "Eat",
          "I do not understand",
          "I understand",
          "Please say it again"
        ],
        "correctAnswerFr": "Manger",
        "optionsFr": [
          "Manger",
          "Je ne comprends pas",
          "Je comprends",
          "Répète, s'il te plaît"
        ],
        "explain": "\"dl\" = the voiced partner of hl.",
        "explainFr": "« dl » = le partenaire voisé de hl."
      },
      {
        "id": "zu-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ngiyezwa\" mean?",
        "questionFr": "Que veut dire « Ngiyezwa » ?",
        "correctAnswer": "I understand",
        "options": [
          "Sit, stay",
          "I understand",
          "Frog",
          "Eat"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "S'asseoir, rester",
          "Je comprends",
          "Grenouille",
          "Manger"
        ],
        "explain": "\"Ngi-ya-izwa\" = I hear, I understand.",
        "explainFr": "« Ngiyezwa » = j'entends, je comprends."
      },
      {
        "id": "zu-l3-q8",
        "type": "multiple-choice",
        "question": "Which word has the side click, like urging a horse?",
        "questionFr": "Quel mot a le clic sur le côté, comme pour un cheval ?",
        "correctAnswer": "Ixoxo",
        "options": [
          "Ixoxo",
          "Iqanda",
          "Cisha",
          "Hlala"
        ]
      },
      {
        "id": "zu-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"Angizwa\" mean?",
        "questionFr": "Que veut dire « Angizwa » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "Please say it again",
          "I do not understand",
          "Frog",
          "Egg"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Répète, s'il te plaît",
          "Je ne comprends pas",
          "Grenouille",
          "Œuf"
        ],
        "explain": "\"A-ngi-zwa\" = I do not hear / understand.",
        "explainFr": "« Angizwa » = je n'entends pas / ne comprends pas."
      },
      {
        "id": "zu-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"Ngicela uphinde\" mean?",
        "questionFr": "Que veut dire « Ngicela uphinde » ?",
        "correctAnswer": "Please say it again",
        "options": [
          "Sit, stay",
          "I understand",
          "Eat",
          "Please say it again"
        ],
        "correctAnswerFr": "Répète, s'il te plaît",
        "optionsFr": [
          "S'asseoir, rester",
          "Je comprends",
          "Manger",
          "Répète, s'il te plaît"
        ],
        "explain": "\"Phinda\" = repeat; \"ngicela uphinde\" = please do it again.",
        "explainFr": "« Phinda » = répéter."
      },
      {
        "id": "zu-l3-q11",
        "type": "multiple-choice",
        "question": "Zulu words are long. Why?",
        "questionFr": "Les mots zoulous sont longs. Pourquoi ?",
        "correctAnswer": "Small parts join into one word",
        "options": [
          "Small parts join into one word",
          "Every letter is doubled",
          "Words are shouted",
          "Nobody knows"
        ],
        "correctAnswerFr": "De petites parties se collent en un mot",
        "optionsFr": [
          "De petites parties se collent en un mot",
          "Chaque lettre est doublée",
          "On crie les mots",
          "Personne ne sait"
        ],
        "explain": "ngi-ya-bonga = I - (now) - thank: one word in Zulu, three in English.",
        "explainFr": "ngi-ya-bonga = je - (maintenant) - remercie : un mot en zoulou."
      },
      {
        "id": "zu-l3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Frog\" in Zulu?",
        "questionFr": "Comment dit-on « Grenouille » en zoulou ?",
        "correctAnswer": "Ixoxo",
        "options": [
          "Ngicela uphinde",
          "Ngiyezwa",
          "Ixoxo",
          "Dla"
        ],
        "explain": "\"x\" = a side click, the sound you make to urge on a horse.",
        "explainFr": "« x » = un clic sur le côté, le bruit pour faire avancer un cheval."
      },
      {
        "id": "zu-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Zulu?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en zoulou ?",
        "correctAnswer": "Angizwa",
        "options": [
          "Iqanda",
          "Ixoxo",
          "Hlala",
          "Angizwa"
        ],
        "explain": "\"A-ngi-zwa\" = I do not hear / understand.",
        "explainFr": "« Angizwa » = je n'entends pas / ne comprends pas."
      },
      {
        "id": "zu-l3-q14",
        "type": "multiple-choice",
        "question": "How is \"hl\" in \"hlala\" said?",
        "questionFr": "Comment se dit « hl » dans « hlala » ?",
        "correctAnswer": "A breathy \"sl\"",
        "options": [
          "A breathy \"sl\"",
          "Like h then l",
          "It is silent",
          "Like \"k\""
        ],
        "correctAnswerFr": "Un « sl » soufflé",
        "optionsFr": [
          "Un « sl » soufflé",
          "Comme h puis l",
          "C'est muet",
          "Comme « k »"
        ]
      },
      {
        "id": "zu-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Egg\" in Zulu?",
        "questionFr": "Comment dit-on « Œuf » en zoulou ?",
        "correctAnswer": "Iqanda",
        "options": [
          "Dla",
          "Angizwa",
          "Iqanda",
          "Ngicela uphinde"
        ],
        "explain": "\"q\" = a hollow pop of the tongue from the roof of the mouth, like a cork: i-(pop)a-nda.",
        "explainFr": "« q » = un « plop » creux de la langue contre le palais, comme un bouchon."
      },
      {
        "id": "zu-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Sit, stay\" in Zulu?",
        "questionFr": "Comment dit-on « S'asseoir, rester » en zoulou ?",
        "correctAnswer": "Hlala",
        "options": [
          "Angizwa",
          "Iqanda",
          "Ixoxo",
          "Hlala"
        ],
        "explain": "\"hl\" = a breathy \"sl\", air past the side of the tongue.",
        "explainFr": "« hl » = un « sl » soufflé, l'air passe sur le côté de la langue."
      },
      {
        "id": "zu-l3-q17",
        "type": "multiple-choice",
        "question": "Nomsa speaks too fast. What do you say?",
        "questionFr": "Nomsa parle trop vite. Que dis-tu ?",
        "correctAnswer": "Ngicela uphinde",
        "options": [
          "Ngicela uphinde",
          "Ngiyezwa",
          "Sawubona",
          "Ngiyabonga"
        ],
        "explain": "\"Ngicela uphinde\" = please say it again. Add \"kancane\" = slowly.",
        "explainFr": "« Ngicela uphinde » = répète, s'il te plaît. Ajoute « kancane » = doucement.",
        "talk": {
          "who": "ada",
          "line": "Sawubona! Unjani? Ngubani igama lakho?"
        }
      },
      {
        "id": "zu-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Zulu?",
        "questionFr": "Comment dit-on « Je comprends » en zoulou ?",
        "correctAnswer": "Ngiyezwa",
        "options": [
          "Ngiyezwa",
          "Hlala",
          "Angizwa",
          "Ixoxo"
        ],
        "explain": "\"Ngi-ya-izwa\" = I hear, I understand.",
        "explainFr": "« Ngiyezwa » = j'entends, je comprends."
      },
      {
        "id": "zu-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Eat\" in Zulu?",
        "questionFr": "Comment dit-on « Manger » en zoulou ?",
        "correctAnswer": "Dla",
        "options": [
          "Ngiyezwa",
          "Iqanda",
          "Hlala",
          "Dla"
        ],
        "explain": "\"dl\" = the voiced partner of hl.",
        "explainFr": "« dl » = le partenaire voisé de hl."
      },
      {
        "id": "zu-l3-q20",
        "type": "multiple-choice",
        "question": "Sipho explains, and now you understand. What do you say?",
        "questionFr": "Sipho explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "Ngiyezwa",
        "options": [
          "Ngiyezwa",
          "Angizwa",
          "Ngicela uphinde",
          "Sawubona"
        ]
      }
    ]
  },
  {
    "id": "zu-lesson-4",
    "stageId": "zulu-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Imakethe ikuphi? Finding the way",
    "titleFr": "Imakethe ikuphi ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-l4-q1",
        "type": "multiple-choice",
        "question": "Sipho is lost. What is he asking?",
        "questionFr": "Sipho est perdu. Que demande-t-il ?",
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
        "explain": "\"Imakethe ikuphi?\" = where is the market? (kuphi = where)",
        "explainFr": "« Imakethe ikuphi ? » = où est le marché ? (kuphi = où)",
        "talk": {
          "who": "ugo",
          "line": "Imakethe ikuphi?"
        }
      },
      {
        "id": "zu-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"Imakethe\" mean?",
        "questionFr": "Que veut dire « Imakethe » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Chair",
          "Right",
          "Box, chest"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Chaise",
          "Droite",
          "Coffre"
        ],
        "explain": "\"Imakethe\" = Market.",
        "explainFr": "« Imakethe » = Marché."
      },
      {
        "id": "zu-l4-q3",
        "type": "multiple-choice",
        "question": "Show Sipho the way. Tap the road.",
        "questionFr": "Montre le chemin à Sipho. Touche la route.",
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
        "explain": "\"Qonda phambili\" = go straight on: the market is ahead.",
        "explainFr": "« Qonda phambili » = va tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "Qonda phambili!"
        }
      },
      {
        "id": "zu-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"Ekhaya\" mean?",
        "questionFr": "Que veut dire « Ekhaya » ?",
        "correctAnswer": "At home",
        "options": [
          "School",
          "Box, chest",
          "Market",
          "At home"
        ],
        "correctAnswerFr": "À la maison",
        "optionsFr": [
          "École",
          "Coffre",
          "Marché",
          "À la maison"
        ],
        "explain": "\"Ikhaya\" = home, \"ekhaya\" = at home (e- = at).",
        "explainFr": "« Ikhaya » = maison, « ekhaya » = à la maison (e- = à)."
      },
      {
        "id": "zu-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"Isikole\" mean?",
        "questionFr": "Que veut dire « Isikole » ?",
        "correctAnswer": "School",
        "options": [
          "Market",
          "School",
          "Straight on",
          "Left"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Marché",
          "École",
          "Tout droit",
          "Gauche"
        ],
        "explain": "\"Isikole\" = School.",
        "explainFr": "« Isikole » = École."
      },
      {
        "id": "zu-l4-q6",
        "type": "multiple-choice",
        "question": "Show Sipho the way. Tap the road.",
        "questionFr": "Montre le chemin à Sipho. Touche la route.",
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
        "explain": "\"Jikela kwesokudla\" = turn right: the school.",
        "explainFr": "« Jikela kwesokudla » = tourne à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "Jikela kwesokudla!"
        }
      },
      {
        "id": "zu-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"Kwesokudla\" mean?",
        "questionFr": "Que veut dire « Kwesokudla » ?",
        "correctAnswer": "Right",
        "options": [
          "At home",
          "School",
          "Chair",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "À la maison",
          "École",
          "Chaise",
          "Droite"
        ],
        "explain": "\"Kwesokudla\" = Right.",
        "explainFr": "« Kwesokudla » = Droite."
      },
      {
        "id": "zu-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"Kwesobunxele\" mean?",
        "questionFr": "Que veut dire « Kwesobunxele » ?",
        "correctAnswer": "Left",
        "options": [
          "Chair",
          "School",
          "Left",
          "Straight on"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Chaise",
          "École",
          "Gauche",
          "Tout droit"
        ],
        "explain": "\"Kwesobunxele\" has the side click x.",
        "explainFr": "« Kwesobunxele » a le clic x."
      },
      {
        "id": "zu-l4-q9",
        "type": "multiple-choice",
        "question": "Show Sipho the way. Tap the road.",
        "questionFr": "Montre le chemin à Sipho. Touche la route.",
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
        "explain": "\"Jikela kwesobunxele\" = turn left: home.",
        "explainFr": "« Jikela kwesobunxele » = tourne à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "Jikela kwesobunxele!"
        }
      },
      {
        "id": "zu-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"Qonda phambili\" mean?",
        "questionFr": "Que veut dire « Qonda phambili » ?",
        "correctAnswer": "Straight on",
        "options": [
          "Chair",
          "Straight on",
          "School",
          "Box, chest"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Chaise",
          "Tout droit",
          "École",
          "Coffre"
        ],
        "explain": "\"Qonda\" = go straight, \"phambili\" = ahead.",
        "explainFr": "« Qonda » = va droit, « phambili » = devant."
      },
      {
        "id": "zu-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"Isitulo\" mean?",
        "questionFr": "Que veut dire « Isitulo » ?",
        "correctAnswer": "Chair",
        "options": [
          "Right",
          "Chair",
          "Left",
          "Straight on"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Droite",
          "Chaise",
          "Gauche",
          "Tout droit"
        ],
        "explain": "\"Isitulo\" = Chair.",
        "explainFr": "« Isitulo » = Chaise."
      },
      {
        "id": "zu-l4-q12",
        "type": "multiple-choice",
        "question": "Show Sipho the way. Tap the road.",
        "questionFr": "Montre le chemin à Sipho. Touche la route.",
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
        "explain": "\"Buyela emuva\" = go back.",
        "explainFr": "« Buyela emuva » = reviens en arrière.",
        "place": {
          "kind": "road",
          "line": "Buyela emuva!"
        }
      },
      {
        "id": "zu-l4-q13",
        "type": "multiple-choice",
        "question": "What does \"Ibhokisi\" mean?",
        "questionFr": "Que veut dire « Ibhokisi » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "Chair",
          "Left",
          "At home"
        ],
        "correctAnswerFr": "Coffre",
        "optionsFr": [
          "Coffre",
          "Chaise",
          "Gauche",
          "À la maison"
        ],
        "explain": "\"Ibhokisi\" = Box, chest.",
        "explainFr": "« Ibhokisi » = Coffre."
      },
      {
        "id": "zu-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Zulu?",
        "questionFr": "Comment dit-on « Marché » en zoulou ?",
        "correctAnswer": "Imakethe",
        "options": [
          "Isikole",
          "Kwesobunxele",
          "Qonda phambili",
          "Imakethe"
        ],
        "explain": "\"Imakethe\" = Market.",
        "explainFr": "« Imakethe » = Marché."
      },
      {
        "id": "zu-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Sipho says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Sipho. Touche où va le ballon.",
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
        "explain": "\"Phezu kwe-\" = on top of: on the chair.",
        "explainFr": "« Phezu kwe- » = sur : sur la chaise.",
        "place": {
          "kind": "ball",
          "line": "Beka ibhola phezu kwesitulo!"
        }
      },
      {
        "id": "zu-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Zulu?",
        "questionFr": "Comment dit-on « École » en zoulou ?",
        "correctAnswer": "Isikole",
        "options": [
          "Qonda phambili",
          "Isikole",
          "Isitulo",
          "Imakethe"
        ],
        "explain": "\"Isikole\" = School.",
        "explainFr": "« Isikole » = École."
      },
      {
        "id": "zu-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Sipho says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Sipho. Touche où va le ballon.",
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
        "explain": "\"Ngaphansi kwe-\" = under.",
        "explainFr": "« Ngaphansi kwe- » = sous.",
        "place": {
          "kind": "ball",
          "line": "Beka ibhola ngaphansi kwesitulo!"
        }
      },
      {
        "id": "zu-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"At home\" in Zulu?",
        "questionFr": "Comment dit-on « À la maison » en zoulou ?",
        "correctAnswer": "Ekhaya",
        "options": [
          "Kwesokudla",
          "Ekhaya",
          "Qonda phambili",
          "Kwesobunxele"
        ],
        "explain": "\"Ikhaya\" = home, \"ekhaya\" = at home (e- = at).",
        "explainFr": "« Ikhaya » = maison, « ekhaya » = à la maison (e- = à)."
      },
      {
        "id": "zu-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Sipho says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Sipho. Touche où va le ballon.",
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
        "explain": "\"Ebhokisini\" = in the box: e- ... -ini = in.",
        "explainFr": "« Ebhokisini » = dans le coffre : e- ... -ini = dans.",
        "place": {
          "kind": "ball",
          "line": "Beka ibhola ebhokisini!"
        }
      },
      {
        "id": "zu-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Sipho says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Sipho. Touche où va le ballon.",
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
        "explain": "\"Eduze kwe-\" = next to.",
        "explainFr": "« Eduze kwe- » = à côté de.",
        "place": {
          "kind": "ball",
          "line": "Beka ibhola eduze kwesitulo!"
        }
      }
    ]
  },
  {
    "id": "zu-lesson-5",
    "stageId": "zulu-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-l5-q1",
        "type": "multiple-choice",
        "question": "In \"igama lami\", which word means \"my\"?",
        "questionFr": "Dans « igama lami », quel mot veut dire « mon » ?",
        "correctAnswer": "lami",
        "options": [
          "lami",
          "igama",
          "lakho",
          "yebo"
        ],
        "explain": "\"Igama\" = name, \"lami\" = my, \"lakho\" = your: the word for \"my\" comes AFTER the thing in Zulu.",
        "explainFr": "« Igama » = nom, « lami » = mon, « lakho » = ton : en zoulou, « mon » vient APRÈS la chose."
      },
      {
        "id": "zu-l5-q2",
        "type": "multiple-choice",
        "question": "Where does the stress fall in most Zulu words?",
        "questionFr": "Où tombe l'accent dans la plupart des mots zoulous ?",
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
        "explain": "sa-wu-BO-na, ngi-ya-BO-nga: the second-last syllable is a little longer.",
        "explainFr": "sa-wu-BO-na, ngi-ya-BO-nga : l'avant-dernière syllabe est un peu plus longue."
      },
      {
        "id": "zu-l5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Zulu?",
        "questionFr": "Comment dit-on « Bonjour » en zoulou ?",
        "correctAnswer": "Sawubona",
        "options": [
          "Igama",
          "Yebo",
          "Unjani?",
          "Sawubona"
        ],
        "explain": "\"Sawubona\" = hello, to one person. It means \"I see you\".",
        "explainFr": "« Sawubona » = bonjour, à une personne. Ça veut dire « je te vois »."
      },
      {
        "id": "zu-l5-q4",
        "type": "multiple-choice",
        "question": "What does \"Ekhaya\" mean?",
        "questionFr": "Que veut dire « Ekhaya » ?",
        "correctAnswer": "At home",
        "options": [
          "School",
          "Box, chest",
          "Market",
          "At home"
        ],
        "correctAnswerFr": "À la maison",
        "optionsFr": [
          "École",
          "Coffre",
          "Marché",
          "À la maison"
        ],
        "explain": "\"Ikhaya\" = home, \"ekhaya\" = at home (e- = at).",
        "explainFr": "« Ikhaya » = maison, « ekhaya » = à la maison (e- = à)."
      },
      {
        "id": "zu-l5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp, light\" in Zulu?",
        "questionFr": "Comment dit-on « Lampe » en zoulou ?",
        "correctAnswer": "Isibani",
        "options": [
          "Isibani",
          "Vala",
          "Ikamelo",
          "Umnyango"
        ],
        "explain": "\"Isibani\" = Lamp, light.",
        "explainFr": "« Isibani » = Lampe."
      },
      {
        "id": "zu-l5-q6",
        "type": "multiple-choice",
        "question": "What does \"Ngiyaphila\" mean?",
        "questionFr": "Que veut dire « Ngiyaphila » ?",
        "correctAnswer": "I am well",
        "options": [
          "What is your name?",
          "Hello",
          "How are you?",
          "I am well"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Bonjour",
          "Comment ça va ?",
          "Je vais bien"
        ],
        "explain": "\"Ngi-ya-phila\" = I am living well: the answer to Unjani.",
        "explainFr": "« Ngi-ya-phila » = je vis bien : la réponse à Unjani."
      },
      {
        "id": "zu-l5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Zulu?",
        "questionFr": "Comment dit-on « École » en zoulou ?",
        "correctAnswer": "Isikole",
        "options": [
          "Qonda phambili",
          "Isikole",
          "Isitulo",
          "Imakethe"
        ],
        "explain": "\"Isikole\" = School.",
        "explainFr": "« Isikole » = École."
      },
      {
        "id": "zu-l5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Room\" in Zulu?",
        "questionFr": "Comment dit-on « Chambre » en zoulou ?",
        "correctAnswer": "Ikamelo",
        "options": [
          "Ngicela",
          "Vula",
          "Cisha",
          "Ikamelo"
        ],
        "explain": "\"Ikamelo\" = Room.",
        "explainFr": "« Ikamelo » = Chambre."
      },
      {
        "id": "zu-l5-q9",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Ngicela uvale umnyango\" = please close the door: vala = close, umnyango = door.",
        "explainFr": "« Ngicela uvale umnyango » = ferme la porte, s'il te plaît : vala = fermer, umnyango = porte.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Ngicela uvale umnyango."
        }
      },
      {
        "id": "zu-l5-q10",
        "type": "multiple-choice",
        "question": "Do what Sipho says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Sipho. Touche où va le ballon.",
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
        "explain": "\"Ngaphansi kwe-\" = under.",
        "explainFr": "« Ngaphansi kwe- » = sous.",
        "place": {
          "kind": "ball",
          "line": "Beka ibhola ngaphansi kwesitulo!"
        }
      },
      {
        "id": "zu-l5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I do not understand\" in Zulu?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en zoulou ?",
        "correctAnswer": "Angizwa",
        "options": [
          "Iqanda",
          "Ixoxo",
          "Hlala",
          "Angizwa"
        ],
        "explain": "\"A-ngi-zwa\" = I do not hear / understand.",
        "explainFr": "« Angizwa » = je n'entends pas / ne comprends pas."
      },
      {
        "id": "zu-l5-q12",
        "type": "multiple-choice",
        "question": "What does \"Vala\" mean?",
        "questionFr": "Que veut dire « Vala » ?",
        "correctAnswer": "Close",
        "options": [
          "Put out",
          "Open",
          "Switch on, light",
          "Close"
        ],
        "correctAnswerFr": "Fermer",
        "optionsFr": [
          "Éteindre",
          "Ouvrir",
          "Allumer",
          "Fermer"
        ],
        "explain": "\"Vala\" = close, \"vula\" = open: only one vowel changes.",
        "explainFr": "« Vala » = fermer, « vula » = ouvrir : une seule voyelle change."
      },
      {
        "id": "zu-l5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Eat\" in Zulu?",
        "questionFr": "Comment dit-on « Manger » en zoulou ?",
        "correctAnswer": "Dla",
        "options": [
          "Ngiyezwa",
          "Iqanda",
          "Hlala",
          "Dla"
        ],
        "explain": "\"dl\" = the voiced partner of hl.",
        "explainFr": "« dl » = le partenaire voisé de hl."
      },
      {
        "id": "zu-l5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Zulu?",
        "questionFr": "Comment dit-on « Comment ça va ? » en zoulou ?",
        "correctAnswer": "Unjani?",
        "options": [
          "Unjani?",
          "Sawubona",
          "Ngiyabonga",
          "Ngiyaphila"
        ],
        "explain": "\"Unjani?\" = how are you? (to one person)",
        "explainFr": "« Unjani ? » = comment vas-tu ? (à une personne)"
      },
      {
        "id": "zu-l5-q15",
        "type": "multiple-choice",
        "question": "What does \"Qonda phambili\" mean?",
        "questionFr": "Que veut dire « Qonda phambili » ?",
        "correctAnswer": "Straight on",
        "options": [
          "Chair",
          "Straight on",
          "School",
          "Box, chest"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Chaise",
          "Tout droit",
          "École",
          "Coffre"
        ],
        "explain": "\"Qonda\" = go straight, \"phambili\" = ahead.",
        "explainFr": "« Qonda » = va droit, « phambili » = devant."
      },
      {
        "id": "zu-l5-q16",
        "type": "multiple-choice",
        "question": "What does \"Ixoxo\" mean?",
        "questionFr": "Que veut dire « Ixoxo » ?",
        "correctAnswer": "Frog",
        "options": [
          "Sit, stay",
          "Frog",
          "Egg",
          "Eat"
        ],
        "correctAnswerFr": "Grenouille",
        "optionsFr": [
          "S'asseoir, rester",
          "Grenouille",
          "Œuf",
          "Manger"
        ],
        "explain": "\"x\" = a side click, the sound you make to urge on a horse.",
        "explainFr": "« x » = un clic sur le côté, le bruit pour faire avancer un cheval."
      },
      {
        "id": "zu-l5-q17",
        "type": "multiple-choice",
        "question": "What does \"Isitulo\" mean?",
        "questionFr": "Que veut dire « Isitulo » ?",
        "correctAnswer": "Chair",
        "options": [
          "Right",
          "Chair",
          "Left",
          "Straight on"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Droite",
          "Chaise",
          "Gauche",
          "Tout droit"
        ],
        "explain": "\"Isitulo\" = Chair.",
        "explainFr": "« Isitulo » = Chaise."
      },
      {
        "id": "zu-l5-q18",
        "type": "multiple-choice",
        "question": "Which word has the side click, like urging a horse?",
        "questionFr": "Quel mot a le clic sur le côté, comme pour un cheval ?",
        "correctAnswer": "Ixoxo",
        "options": [
          "Ixoxo",
          "Iqanda",
          "Cisha",
          "Hlala"
        ]
      },
      {
        "id": "zu-l5-q19",
        "type": "multiple-choice",
        "question": "What does \"Unjani?\" mean?",
        "questionFr": "Que veut dire « Unjani? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "Yes",
          "How are you?",
          "Name",
          "Hello"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Oui",
          "Comment ça va ?",
          "Nom",
          "Bonjour"
        ],
        "explain": "\"Unjani?\" = how are you? (to one person)",
        "explainFr": "« Unjani ? » = comment vas-tu ? (à une personne)"
      },
      {
        "id": "zu-l5-q20",
        "type": "multiple-choice",
        "question": "What does \"Khanyisa\" mean?",
        "questionFr": "Que veut dire « Khanyisa » ?",
        "correctAnswer": "Switch on, light",
        "options": [
          "Switch on, light",
          "Room",
          "Please (I ask)",
          "Open"
        ],
        "correctAnswerFr": "Allumer",
        "optionsFr": [
          "Allumer",
          "Chambre",
          "S'il te plaît (je demande)",
          "Ouvrir"
        ],
        "explain": "\"Khanyisa\" = Switch on, light.",
        "explainFr": "« Khanyisa » = Allumer."
      }
    ]
  },
  {
    "id": "zu-lesson-6",
    "stageId": "zulu-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ulale kahle? A day in the village",
    "titleFr": "Ulale kahle ? Une journée au village",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Sipho greets you. What does he ask?",
        "questionFr": "7 h du matin. Sipho te salue. Que demande-t-il ?",
        "correctAnswer": "Did you sleep well?",
        "options": [
          "Did you sleep well?",
          "Hello",
          "Have a good day",
          "Sleep well"
        ],
        "correctAnswerFr": "Tu as bien dormi ?",
        "optionsFr": [
          "Tu as bien dormi ?",
          "Bonjour",
          "Bonne journée",
          "Dors bien"
        ],
        "explain": "\"Ulale kahle?\" = did you sleep well? It is how Zulu says good morning. Answer: \"Yebo, ngilale kahle.\"",
        "explainFr": "« Ulale kahle ? » = as-tu bien dormi ? C'est le bonjour du matin en zoulou. Réponse : « Yebo, ngilale kahle. »",
        "talk": {
          "who": "ugo",
          "line": "Sawubona! Ulale kahle?",
          "wave": true,
          "reply": "Yebo, ngilale kahle!"
        }
      },
      {
        "id": "zu-l6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Name\" in Zulu?",
        "questionFr": "Comment dit-on « Nom » en zoulou ?",
        "correctAnswer": "Igama",
        "options": [
          "Igama",
          "Yebo",
          "Ngiyabonga",
          "Sawubona"
        ],
        "explain": "\"Igama\" = Name.",
        "explainFr": "« Igama » = Nom."
      },
      {
        "id": "zu-l6-q3",
        "type": "type-answer",
        "question": "Answer Sipho: yes, I slept well.",
        "questionFr": "Réponds à Sipho : oui, j'ai bien dormi.",
        "correctAnswer": "Yebo, ngilale kahle"
      },
      {
        "id": "zu-l6-q4",
        "type": "multiple-choice",
        "question": "What does \"Ikamelo\" mean?",
        "questionFr": "Que veut dire « Ikamelo » ?",
        "correctAnswer": "Room",
        "options": [
          "Room",
          "Switch on, light",
          "Close",
          "Put out"
        ],
        "correctAnswerFr": "Chambre",
        "optionsFr": [
          "Chambre",
          "Allumer",
          "Fermer",
          "Éteindre"
        ],
        "explain": "\"Ikamelo\" = Room.",
        "explainFr": "« Ikamelo » = Chambre."
      },
      {
        "id": "zu-l6-q5",
        "type": "multiple-choice",
        "question": "1 pm. Nomsa is back from the river. What does she say?",
        "questionFr": "13 h. Nomsa revient de la rivière. Que dit-elle ?",
        "correctAnswer": "Hello",
        "options": [
          "Did you sleep well?",
          "Hello",
          "Have a good day",
          "Sleep well"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Tu as bien dormi ?",
          "Bonjour",
          "Bonne journée",
          "Dors bien"
        ],
        "explain": "Zulu has no special afternoon greeting: \"Sawubona\" works all day.",
        "explainFr": "Le zoulou n'a pas de salutation spéciale l'après-midi : « Sawubona » marche toute la journée.",
        "talk": {
          "who": "ada",
          "line": "Sawubona!",
          "wave": true,
          "reply": "Yebo, sawubona!"
        }
      },
      {
        "id": "zu-l6-q6",
        "type": "multiple-choice",
        "question": "What does \"Unjani?\" mean?",
        "questionFr": "Que veut dire « Unjani? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "Yes",
          "How are you?",
          "Name",
          "Hello"
        ],
        "correctAnswerFr": "Comment ça va ?",
        "optionsFr": [
          "Oui",
          "Comment ça va ?",
          "Nom",
          "Bonjour"
        ],
        "explain": "\"Unjani?\" = how are you? (to one person)",
        "explainFr": "« Unjani ? » = comment vas-tu ? (à une personne)"
      },
      {
        "id": "zu-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Sipho at the tap. What do you say?",
        "questionFr": "Tu bouscules Sipho au robinet. Que dis-tu ?",
        "correctAnswer": "Uxolo",
        "options": [
          "Uxolo",
          "Ngiyabonga",
          "Sawubona",
          "Yebo"
        ],
        "explain": "\"Uxolo\" = sorry, excuse me (it also means \"peace\").",
        "explainFr": "« Uxolo » = pardon, excuse-moi (ça veut aussi dire « paix »)."
      },
      {
        "id": "zu-l6-q8",
        "type": "multiple-choice",
        "question": "In \"igama lami\", which word means \"my\"?",
        "questionFr": "Dans « igama lami », quel mot veut dire « mon » ?",
        "correctAnswer": "lami",
        "options": [
          "lami",
          "igama",
          "lakho",
          "yebo"
        ],
        "explain": "\"Igama\" = name, \"lami\" = my, \"lakho\" = your: the word for \"my\" comes AFTER the thing in Zulu.",
        "explainFr": "« Igama » = nom, « lami » = mon, « lakho » = ton : en zoulou, « mon » vient APRÈS la chose."
      },
      {
        "id": "zu-l6-q9",
        "type": "multiple-choice",
        "question": "Nomsa is thirsty. What does she ask?",
        "questionFr": "Nomsa a soif. Que demande-t-elle ?",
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
        "explain": "\"Ngicela amanzi\": ngicela = I ask for, amanzi = water.",
        "explainFr": "« Ngicela amanzi » : ngicela = je demande, amanzi = eau.",
        "talk": {
          "who": "ada",
          "line": "Ngicela amanzi.",
          "reply": "Ngiyabonga!"
        }
      },
      {
        "id": "zu-l6-q10",
        "type": "multiple-choice",
        "question": "What does \"Sawubona\" mean?",
        "questionFr": "Que veut dire « Sawubona » ?",
        "correctAnswer": "Hello",
        "options": [
          "Yes",
          "I am well",
          "Hello",
          "Thank you"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Oui",
          "Je vais bien",
          "Bonjour",
          "Merci"
        ],
        "explain": "\"Sawubona\" = hello, to one person. It means \"I see you\".",
        "explainFr": "« Sawubona » = bonjour, à une personne. Ça veut dire « je te vois »."
      },
      {
        "id": "zu-l6-q11",
        "type": "type-answer",
        "question": "Nomsa shares her mealies with you. Type thank you.",
        "questionFr": "Nomsa partage son maïs avec toi. Écris merci.",
        "correctAnswer": "Ngiyabonga",
        "explain": "\"Ngiyabonga\" = thank you; \"Ngiyabonga kakhulu\" = thank you very much.",
        "explainFr": "« Ngiyabonga » = merci ; « Ngiyabonga kakhulu » = merci beaucoup."
      },
      {
        "id": "zu-l6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Lamp, light\" in Zulu?",
        "questionFr": "Comment dit-on « Lampe » en zoulou ?",
        "correctAnswer": "Isibani",
        "options": [
          "Isibani",
          "Vala",
          "Ikamelo",
          "Umnyango"
        ],
        "explain": "\"Isibani\" = Lamp, light.",
        "explainFr": "« Isibani » = Lampe."
      },
      {
        "id": "zu-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Mkhulu Ndlovu, the elder, greets you. What does he say?",
        "questionFr": "18 h. Mkhulu Ndlovu, l'ancien, te salue. Que dit-il ?",
        "correctAnswer": "Hello, my child",
        "options": [
          "Hello, my child",
          "Good night, my friend",
          "Thank you, my father",
          "Welcome to my house"
        ],
        "correctAnswerFr": "Bonjour, mon enfant",
        "optionsFr": [
          "Bonjour, mon enfant",
          "Bonne nuit, mon ami",
          "Merci, mon père",
          "Bienvenue chez moi"
        ],
        "explain": "\"Mntanami\" = my child: elders call young people this.",
        "explainFr": "« Mntanami » = mon enfant : les anciens appellent ainsi les jeunes.",
        "talk": {
          "who": "elder",
          "line": "Sawubona, mntanami.",
          "wave": true,
          "reply": "Yebo, Mkhulu!"
        }
      },
      {
        "id": "zu-l6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"At home\" in Zulu?",
        "questionFr": "Comment dit-on « À la maison » en zoulou ?",
        "correctAnswer": "Ekhaya",
        "options": [
          "Kwesokudla",
          "Ekhaya",
          "Qonda phambili",
          "Kwesobunxele"
        ],
        "explain": "\"Ikhaya\" = home, \"ekhaya\" = at home (e- = at).",
        "explainFr": "« Ikhaya » = maison, « ekhaya » = à la maison (e- = à)."
      },
      {
        "id": "zu-l6-q15",
        "type": "multiple-choice",
        "question": "Sipho is going home at noon. What do you wish him?",
        "questionFr": "Sipho rentre chez lui à midi. Que lui souhaites-tu ?",
        "correctAnswer": "Ube nosuku oluhle",
        "options": [
          "Ulale kahle",
          "Sawubona",
          "Ube nosuku oluhle",
          "Lala kahle"
        ],
        "explain": "Ulale kahle = morning (did you sleep well?), Sawubona = hello any time, Ube nosuku oluhle = have a good day, Lala kahle = sleep well.",
        "explainFr": "Ulale kahle = le matin, Sawubona = bonjour à toute heure, Ube nosuku oluhle = bonne journée, Lala kahle = dors bien."
      },
      {
        "id": "zu-l6-q16",
        "type": "multiple-choice",
        "question": "What does \"Isikole\" mean?",
        "questionFr": "Que veut dire « Isikole » ?",
        "correctAnswer": "School",
        "options": [
          "Market",
          "School",
          "Straight on",
          "Left"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Marché",
          "École",
          "Tout droit",
          "Gauche"
        ],
        "explain": "\"Isikole\" = School.",
        "explainFr": "« Isikole » = École."
      },
      {
        "id": "zu-l6-q17",
        "type": "multiple-choice",
        "question": "What does \"Cisha\" mean?",
        "questionFr": "Que veut dire « Cisha » ?",
        "correctAnswer": "Put out",
        "options": [
          "Put out",
          "Lamp, light",
          "Door",
          "Room"
        ],
        "correctAnswerFr": "Éteindre",
        "optionsFr": [
          "Éteindre",
          "Lampe",
          "Porte",
          "Chambre"
        ],
        "explain": "\"Cisha\": c is a click, the \"tsk\" sound of the tongue on the teeth.",
        "explainFr": "« Cisha » : le c est un clic, le « tss » de la langue sur les dents."
      },
      {
        "id": "zu-l6-q18",
        "type": "multiple-choice",
        "question": "9 pm. Sipho goes home to sleep. What do you say?",
        "questionFr": "21 h. Sipho rentre dormir. Que dis-tu ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Did you sleep well?",
          "Hello",
          "Have a good day",
          "Sleep well"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Tu as bien dormi ?",
          "Bonjour",
          "Bonne journée",
          "Dors bien"
        ],
        "explain": "\"Lala kahle\" = sleep well: lala = sleep, kahle = well.",
        "explainFr": "« Lala kahle » = dors bien : lala = dormir, kahle = bien.",
        "talk": {
          "who": "ugo",
          "line": "Lala kahle!",
          "wave": true,
          "reply": "Nawe!"
        }
      },
      {
        "id": "zu-l6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Zulu?",
        "questionFr": "Comment dit-on « Marché » en zoulou ?",
        "correctAnswer": "Imakethe",
        "options": [
          "Isikole",
          "Kwesobunxele",
          "Qonda phambili",
          "Imakethe"
        ],
        "explain": "\"Imakethe\" = Market.",
        "explainFr": "« Imakethe » = Marché."
      },
      {
        "id": "zu-l6-q20",
        "type": "multiple-choice",
        "question": "Nomsa says \"Sizobonana kusasa.\" What does it mean?",
        "questionFr": "Nomsa dit « Sizobonana kusasa. » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"Sizobonana\" = we will see each other, \"kusasa\" = tomorrow.",
        "explainFr": "« Sizobonana » = nous nous verrons, « kusasa » = demain.",
        "talk": {
          "who": "ada",
          "line": "Sizobonana kusasa!",
          "wave": true,
          "reply": "Yebo!"
        }
      }
    ]
  },
  {
    "id": "zu-lesson-7",
    "stageId": "zulu-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Isivivinyo sikaMkhulu: the elder's test",
    "titleFr": "Isivivinyo sikaMkhulu : l'épreuve de l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-l7-q1",
        "type": "type-answer",
        "question": "The elder tests you. Tell him YOUR name: \"Igama lami ngu…\"",
        "questionFr": "L'ancien te met à l'épreuve. Dis-lui TON prénom : « Igama lami ngu… »",
        "correctAnswer": "Igama lami ngu…",
        "explain": "Igama lami ngu… = My name is …",
        "explainFr": "Igama lami ngu… = Je m'appelle …",
        "acceptPrefix": "Igama lami ngu",
        "talk": {
          "who": "elder",
          "line": "Sawubona, mntanami! Ngubani igama lakho?",
          "wave": true,
          "reply": "Kuhle kakhulu, {name}!"
        }
      },
      {
        "id": "zu-l7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Zulu?",
        "questionFr": "Comment dit-on « Oui » en zoulou ?",
        "correctAnswer": "Yebo",
        "options": [
          "Ngiyaphila",
          "Unjani?",
          "Yebo",
          "Ngiyabonga"
        ],
        "explain": "\"Yebo\" = yes. \"Yebo, sawubona\" is the answer to Sawubona: yes, I see you too.",
        "explainFr": "« Yebo » = oui. « Yebo, sawubona » est la réponse à Sawubona : oui, je te vois aussi."
      },
      {
        "id": "zu-l7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Open\" in Zulu?",
        "questionFr": "Comment dit-on « Ouvrir » en zoulou ?",
        "correctAnswer": "Vula",
        "options": [
          "Vala",
          "Cisha",
          "Ikamelo",
          "Vula"
        ],
        "explain": "\"Vula\" = Open.",
        "explainFr": "« Vula » = Ouvrir."
      },
      {
        "id": "zu-l7-m3",
        "type": "multiple-choice",
        "question": "In \"igama lami\", which word means \"my\"?",
        "questionFr": "Dans « igama lami », quel mot veut dire « mon » ?",
        "correctAnswer": "lami",
        "options": [
          "lami",
          "igama",
          "lakho",
          "yebo"
        ],
        "explain": "\"Igama\" = name, \"lami\" = my, \"lakho\" = your: the word for \"my\" comes AFTER the thing in Zulu.",
        "explainFr": "« Igama » = nom, « lami » = mon, « lakho » = ton : en zoulou, « mon » vient APRÈS la chose."
      },
      {
        "id": "zu-l7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Zulu?",
        "questionFr": "Comment dit-on « Marché » en zoulou ?",
        "correctAnswer": "Imakethe",
        "options": [
          "Isikole",
          "Kwesobunxele",
          "Qonda phambili",
          "Imakethe"
        ],
        "explain": "\"Imakethe\" = Market.",
        "explainFr": "« Imakethe » = Marché."
      },
      {
        "id": "zu-l7-m5",
        "type": "multiple-choice",
        "question": "What does \"Isikole\" mean?",
        "questionFr": "Que veut dire « Isikole » ?",
        "correctAnswer": "School",
        "options": [
          "Market",
          "School",
          "Straight on",
          "Left"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Marché",
          "École",
          "Tout droit",
          "Gauche"
        ],
        "explain": "\"Isikole\" = School.",
        "explainFr": "« Isikole » = École."
      },
      {
        "id": "zu-l7-m6",
        "type": "multiple-choice",
        "question": "What does \"Isitulo\" mean?",
        "questionFr": "Que veut dire « Isitulo » ?",
        "correctAnswer": "Chair",
        "options": [
          "Right",
          "Chair",
          "Left",
          "Straight on"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Droite",
          "Chaise",
          "Gauche",
          "Tout droit"
        ],
        "explain": "\"Isitulo\" = Chair.",
        "explainFr": "« Isitulo » = Chaise."
      },
      {
        "id": "zu-l7-m7",
        "type": "multiple-choice",
        "question": "Zulu words are long. Why?",
        "questionFr": "Les mots zoulous sont longs. Pourquoi ?",
        "correctAnswer": "Small parts join into one word",
        "options": [
          "Small parts join into one word",
          "Every letter is doubled",
          "Words are shouted",
          "Nobody knows"
        ],
        "correctAnswerFr": "De petites parties se collent en un mot",
        "optionsFr": [
          "De petites parties se collent en un mot",
          "Chaque lettre est doublée",
          "On crie les mots",
          "Personne ne sait"
        ],
        "explain": "ngi-ya-bonga = I - (now) - thank: one word in Zulu, three in English.",
        "explainFr": "ngi-ya-bonga = je - (maintenant) - remercie : un mot en zoulou."
      },
      {
        "id": "zu-l7-m8",
        "type": "multiple-choice",
        "question": "What does \"Iqanda\" mean?",
        "questionFr": "Que veut dire « Iqanda » ?",
        "correctAnswer": "Egg",
        "options": [
          "Sit, stay",
          "I understand",
          "I do not understand",
          "Egg"
        ],
        "correctAnswerFr": "Œuf",
        "optionsFr": [
          "S'asseoir, rester",
          "Je comprends",
          "Je ne comprends pas",
          "Œuf"
        ],
        "explain": "\"q\" = a hollow pop of the tongue from the roof of the mouth, like a cork: i-(pop)a-nda.",
        "explainFr": "« q » = un « plop » creux de la langue contre le palais, comme un bouchon."
      },
      {
        "id": "zu-l7-m9",
        "type": "multiple-choice",
        "question": "What does \"Kwesobunxele\" mean?",
        "questionFr": "Que veut dire « Kwesobunxele » ?",
        "correctAnswer": "Left",
        "options": [
          "Chair",
          "School",
          "Left",
          "Straight on"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Chaise",
          "École",
          "Gauche",
          "Tout droit"
        ],
        "explain": "\"Kwesobunxele\" has the side click x.",
        "explainFr": "« Kwesobunxele » a le clic x."
      },
      {
        "id": "zu-l7-m10",
        "type": "multiple-choice",
        "question": "How is \"hl\" in \"hlala\" said?",
        "questionFr": "Comment se dit « hl » dans « hlala » ?",
        "correctAnswer": "A breathy \"sl\"",
        "options": [
          "A breathy \"sl\"",
          "Like h then l",
          "It is silent",
          "Like \"k\""
        ],
        "correctAnswerFr": "Un « sl » soufflé",
        "optionsFr": [
          "Un « sl » soufflé",
          "Comme h puis l",
          "C'est muet",
          "Comme « k »"
        ]
      },
      {
        "id": "zu-l7-m11",
        "type": "multiple-choice",
        "question": "What does \"Khanyisa\" mean?",
        "questionFr": "Que veut dire « Khanyisa » ?",
        "correctAnswer": "Switch on, light",
        "options": [
          "Switch on, light",
          "Room",
          "Please (I ask)",
          "Open"
        ],
        "correctAnswerFr": "Allumer",
        "optionsFr": [
          "Allumer",
          "Chambre",
          "S'il te plaît (je demande)",
          "Ouvrir"
        ],
        "explain": "\"Khanyisa\" = Switch on, light.",
        "explainFr": "« Khanyisa » = Allumer."
      },
      {
        "id": "zu-l7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Frog\" in Zulu?",
        "questionFr": "Comment dit-on « Grenouille » en zoulou ?",
        "correctAnswer": "Ixoxo",
        "options": [
          "Ngicela uphinde",
          "Ngiyezwa",
          "Ixoxo",
          "Dla"
        ],
        "explain": "\"x\" = a side click, the sound you make to urge on a horse.",
        "explainFr": "« x » = un clic sur le côté, le bruit pour faire avancer un cheval."
      },
      {
        "id": "zu-l7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Zulu?",
        "questionFr": "Comment dit-on « Porte » en zoulou ?",
        "correctAnswer": "Umnyango",
        "options": [
          "Ikamelo",
          "Umnyango",
          "Ngicela",
          "Vala"
        ],
        "explain": "\"Umnyango\" = Door.",
        "explainFr": "« Umnyango » = Porte."
      },
      {
        "id": "zu-l7-m14",
        "type": "multiple-choice",
        "question": "What does \"Qonda phambili\" mean?",
        "questionFr": "Que veut dire « Qonda phambili » ?",
        "correctAnswer": "Straight on",
        "options": [
          "Chair",
          "Straight on",
          "School",
          "Box, chest"
        ],
        "correctAnswerFr": "Tout droit",
        "optionsFr": [
          "Chaise",
          "Tout droit",
          "École",
          "Coffre"
        ],
        "explain": "\"Qonda\" = go straight, \"phambili\" = ahead.",
        "explainFr": "« Qonda » = va droit, « phambili » = devant."
      },
      {
        "id": "zu-l7-m15",
        "type": "multiple-choice",
        "question": "What does \"Ngubani igama lakho?\" mean?",
        "questionFr": "Que veut dire « Ngubani igama lakho? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "What is your name?",
          "I am well",
          "Yes",
          "Hello"
        ],
        "correctAnswerFr": "Comment tu t'appelles ?",
        "optionsFr": [
          "Comment tu t'appelles ?",
          "Je vais bien",
          "Oui",
          "Bonjour"
        ],
        "explain": "\"Ngubani\" = who is it, \"igama lakho\" = your name: \"who is your name?\"",
        "explainFr": "« Ngubani » = qui est-ce, « igama lakho » = ton nom : « qui est ton nom ? »"
      },
      {
        "id": "zu-l7-m16",
        "type": "multiple-choice",
        "question": "What does \"Ikamelo\" mean?",
        "questionFr": "Que veut dire « Ikamelo » ?",
        "correctAnswer": "Room",
        "options": [
          "Room",
          "Switch on, light",
          "Close",
          "Put out"
        ],
        "correctAnswerFr": "Chambre",
        "optionsFr": [
          "Chambre",
          "Allumer",
          "Fermer",
          "Éteindre"
        ],
        "explain": "\"Ikamelo\" = Room.",
        "explainFr": "« Ikamelo » = Chambre."
      },
      {
        "id": "zu-l7-m17",
        "type": "multiple-choice",
        "question": "What does \"Sawubona\" mean?",
        "questionFr": "Que veut dire « Sawubona » ?",
        "correctAnswer": "Hello",
        "options": [
          "Yes",
          "I am well",
          "Hello",
          "Thank you"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Oui",
          "Je vais bien",
          "Bonjour",
          "Merci"
        ],
        "explain": "\"Sawubona\" = hello, to one person. It means \"I see you\".",
        "explainFr": "« Sawubona » = bonjour, à une personne. Ça veut dire « je te vois »."
      },
      {
        "id": "zu-l7-m18",
        "type": "multiple-choice",
        "question": "What does \"Vala\" mean?",
        "questionFr": "Que veut dire « Vala » ?",
        "correctAnswer": "Close",
        "options": [
          "Put out",
          "Open",
          "Switch on, light",
          "Close"
        ],
        "correctAnswerFr": "Fermer",
        "optionsFr": [
          "Éteindre",
          "Ouvrir",
          "Allumer",
          "Fermer"
        ],
        "explain": "\"Vala\" = close, \"vula\" = open: only one vowel changes.",
        "explainFr": "« Vala » = fermer, « vula » = ouvrir : une seule voyelle change."
      },
      {
        "id": "zu-l7-q20",
        "type": "multiple-choice",
        "question": "The elder is happy with you. What does \"Wenze kahle\" mean?",
        "questionFr": "L'ancien est content. Que veut dire « Wenze kahle » ?",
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
        "explain": "\"Wenze kahle\" = you have done well. You now belong to the homestead!",
        "explainFr": "« Wenze kahle » = tu as bien fait. Te voilà du foyer !",
        "talk": {
          "who": "elder",
          "line": "Wenze kahle, mntanami!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "zu-s1b-1",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ekuseni: the morning",
    "titleFr": "Ekuseni : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn in the village. Sipho comes out of his house. What does he ask?",
        "questionFr": "L'aube au village. Sipho sort de chez lui. Que demande-t-il ?",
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
          "line": "Sawubona! Ulale kahle?",
          "wave": true,
          "reply": "Yebo, ngilale kahle!"
        }
      },
      {
        "id": "zu-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ekuseni\" mean?",
        "questionFr": "Que veut dire « Ekuseni » ?",
        "correctAnswer": "In the morning",
        "options": [
          "Very good",
          "I slept well",
          "No",
          "In the morning"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Très bien",
          "J'ai bien dormi",
          "Non",
          "Le matin"
        ],
        "explain": "\"Ekuseni\" = In the morning.",
        "explainFr": "« Ekuseni » = Le matin."
      },
      {
        "id": "zu-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ulale kahle?\" mean?",
        "questionFr": "Que veut dire « Ulale kahle? » ?",
        "correctAnswer": "Did you sleep well?",
        "options": [
          "In the morning",
          "Well",
          "Did you sleep well?",
          "No"
        ],
        "correctAnswerFr": "Tu as bien dormi ?",
        "optionsFr": [
          "Le matin",
          "Bien",
          "Tu as bien dormi ?",
          "Non"
        ],
        "explain": "\"Ulale kahle?\" = did you sleep well? The Zulu good morning.",
        "explainFr": "« Ulale kahle ? » = as-tu bien dormi ? Le bonjour du matin."
      },
      {
        "id": "zu-s1b1-q4",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Sekusile\" = it is already morning. Cisha isibani = put out the lamp.",
        "explainFr": "« Sekusile » = c'est déjà le matin. Cisha isibani = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Sekusile. Cisha isibani."
        }
      },
      {
        "id": "zu-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ngilale kahle\" mean?",
        "questionFr": "Que veut dire « Ngilale kahle » ?",
        "correctAnswer": "I slept well",
        "options": [
          "Well",
          "I slept well",
          "No",
          "Very good"
        ],
        "correctAnswerFr": "J'ai bien dormi",
        "optionsFr": [
          "Bien",
          "J'ai bien dormi",
          "Non",
          "Très bien"
        ],
        "explain": "\"Ngilale kahle\" = I slept well.",
        "explainFr": "« Ngilale kahle » = J'ai bien dormi."
      },
      {
        "id": "zu-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Kahle\" mean?",
        "questionFr": "Que veut dire « Kahle » ?",
        "correctAnswer": "Well",
        "options": [
          "I slept well",
          "Well",
          "No",
          "Did you sleep well?"
        ],
        "correctAnswerFr": "Bien",
        "optionsFr": [
          "J'ai bien dormi",
          "Bien",
          "Non",
          "Tu as bien dormi ?"
        ],
        "explain": "\"Kahle\" = Well.",
        "explainFr": "« Kahle » = Bien."
      },
      {
        "id": "zu-s1b1-q7",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Ngicela uvule umnyango."
        }
      },
      {
        "id": "zu-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Kuhle kakhulu\" mean?",
        "questionFr": "Que veut dire « Kuhle kakhulu » ?",
        "correctAnswer": "Very good",
        "options": [
          "I slept well",
          "Did you sleep well?",
          "In the morning",
          "Very good"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "J'ai bien dormi",
          "Tu as bien dormi ?",
          "Le matin",
          "Très bien"
        ],
        "explain": "\"Kuhle\" = it is good, \"kakhulu\" = very.",
        "explainFr": "« Kuhle » = c'est bien, « kakhulu » = très."
      },
      {
        "id": "zu-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Cha\" mean?",
        "questionFr": "Que veut dire « Cha » ?",
        "correctAnswer": "No",
        "options": [
          "Well",
          "Very good",
          "In the morning",
          "No"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Bien",
          "Très bien",
          "Le matin",
          "Non"
        ],
        "explain": "\"Cha\" = No.",
        "explainFr": "« Cha » = Non."
      },
      {
        "id": "zu-s1b1-q10",
        "type": "multiple-choice",
        "question": "Did you sleep badly? What can you answer?",
        "questionFr": "Tu as mal dormi ? Que peux-tu répondre ?",
        "correctAnswer": "Cha, angilalanga kahle",
        "options": [
          "Cha, angilalanga kahle",
          "Yebo, ngilale kahle",
          "Ngiyabonga",
          "Lala kahle"
        ],
        "explain": "\"Cha\" = no, \"angilalanga kahle\" = I did not sleep well.",
        "explainFr": "« Cha » = non, « angilalanga kahle » = je n'ai pas bien dormi."
      },
      {
        "id": "zu-s1b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Did you sleep well?\" in Zulu?",
        "questionFr": "Comment dit-on « Tu as bien dormi ? » en zoulou ?",
        "correctAnswer": "Ulale kahle?",
        "options": [
          "Ulale kahle?",
          "Cha",
          "Kuhle kakhulu",
          "Kahle"
        ],
        "explain": "\"Ulale kahle?\" = did you sleep well? The Zulu good morning.",
        "explainFr": "« Ulale kahle ? » = as-tu bien dormi ? Le bonjour du matin."
      },
      {
        "id": "zu-s1b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I slept well\" in Zulu?",
        "questionFr": "Comment dit-on « J'ai bien dormi » en zoulou ?",
        "correctAnswer": "Ngilale kahle",
        "options": [
          "Kuhle kakhulu",
          "Ngilale kahle",
          "Kahle",
          "Ekuseni"
        ],
        "explain": "\"Ngilale kahle\" = I slept well.",
        "explainFr": "« Ngilale kahle » = J'ai bien dormi."
      },
      {
        "id": "zu-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Sawubona, mntanami. Hlala phansi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Sawubona, mntanami. Hlala phansi. »",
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
        "explain": "The elder greets you and says \"Hlala phansi\" = sit down.",
        "explainFr": "L'ancien te salue et dit « Hlala phansi » = assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Sawubona, mntanami. Hlala phansi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Zulu?",
        "questionFr": "Comment dit-on « Non » en zoulou ?",
        "correctAnswer": "Cha",
        "options": [
          "Kuhle kakhulu",
          "Ulale kahle?",
          "Kahle",
          "Cha"
        ],
        "explain": "\"Cha\" = No.",
        "explainFr": "« Cha » = Non."
      },
      {
        "id": "zu-s1b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"In the morning\" in Zulu?",
        "questionFr": "Comment dit-on « Le matin » en zoulou ?",
        "correctAnswer": "Ekuseni",
        "options": [
          "Cha",
          "Kuhle kakhulu",
          "Ekuseni",
          "Ngilale kahle"
        ],
        "explain": "\"Ekuseni\" = In the morning.",
        "explainFr": "« Ekuseni » = Le matin."
      },
      {
        "id": "zu-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the elder: very good.",
        "questionFr": "Réponds à l'ancien : très bien.",
        "correctAnswer": "Kuhle kakhulu",
        "talk": {
          "who": "elder",
          "line": "Unjani namhlanje?",
          "reply": "Kuhle!"
        }
      },
      {
        "id": "zu-s1b1-q17",
        "type": "type-answer",
        "question": "Type \"Did you sleep well?\" in Zulu",
        "questionFr": "Écris « Tu as bien dormi ? » en zoulou",
        "correctAnswer": "Ulale kahle",
        "explain": "\"Ulale kahle?\" = did you sleep well? The Zulu good morning.",
        "explainFr": "« Ulale kahle ? » = as-tu bien dormi ? Le bonjour du matin."
      },
      {
        "id": "zu-s1b1-q18",
        "type": "type-answer",
        "question": "Type \"In the morning\" in Zulu",
        "questionFr": "Écris « Le matin » en zoulou",
        "correctAnswer": "Ekuseni",
        "explain": "\"Ekuseni\" = In the morning.",
        "explainFr": "« Ekuseni » = Le matin."
      },
      {
        "id": "zu-s1b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Zulu?",
        "questionFr": "Comment dit-on « Très bien » en zoulou ?",
        "correctAnswer": "Kuhle kakhulu",
        "options": [
          "Cha",
          "Kuhle kakhulu",
          "Kahle",
          "Ulale kahle?"
        ],
        "explain": "\"Kuhle\" = it is good, \"kakhulu\" = very.",
        "explainFr": "« Kuhle » = c'est bien, « kakhulu » = très."
      },
      {
        "id": "zu-s1b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Well\" in Zulu?",
        "questionFr": "Comment dit-on « Bien » en zoulou ?",
        "correctAnswer": "Kahle",
        "options": [
          "Cha",
          "Ulale kahle?",
          "Ekuseni",
          "Kahle"
        ],
        "explain": "\"Kahle\" = Well.",
        "explainFr": "« Kahle » = Bien."
      }
    ]
  },
  {
    "id": "zu-s1b-2",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Emini: the middle of the day",
    "titleFr": "Emini : le milieu de la journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1b2-q1",
        "type": "multiple-choice",
        "question": "Midday heat. Nomsa comes in from the sun. What does she say?",
        "questionFr": "La chaleur de midi. Nomsa rentre du soleil. Que dit-elle ?",
        "correctAnswer": "Hello! It is hot!",
        "options": [
          "Hello! It is hot!",
          "Good morning! It is cold!",
          "Good night! It is late!",
          "Goodbye! It is raining!"
        ],
        "correctAnswerFr": "Bonjour ! Il fait chaud !",
        "optionsFr": [
          "Bonjour ! Il fait chaud !",
          "Bonjour ! Il fait froid !",
          "Bonne nuit ! Il est tard !",
          "Au revoir ! Il pleut !"
        ],
        "talk": {
          "who": "ada",
          "line": "Sawubona! Kuyashisa!",
          "wave": true,
          "reply": "Yebo!"
        }
      },
      {
        "id": "zu-s1b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Emini\" mean?",
        "questionFr": "Que veut dire « Emini » ?",
        "correctAnswer": "At midday, in the daytime",
        "options": [
          "Sun",
          "It is hot",
          "Rest",
          "At midday, in the daytime"
        ],
        "correctAnswerFr": "À midi, en journée",
        "optionsFr": [
          "Soleil",
          "Il fait chaud",
          "Se reposer",
          "À midi, en journée"
        ],
        "explain": "\"Emini\" = At midday, in the daytime.",
        "explainFr": "« Emini » = À midi, en journée."
      },
      {
        "id": "zu-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ilanga\" mean?",
        "questionFr": "Que veut dire « Ilanga » ?",
        "correctAnswer": "Sun",
        "options": [
          "It is hot",
          "At midday, in the daytime",
          "Sun",
          "Bring water"
        ],
        "correctAnswerFr": "Soleil",
        "optionsFr": [
          "Il fait chaud",
          "À midi, en journée",
          "Soleil",
          "Apporte de l'eau"
        ],
        "explain": "\"Ilanga\" = Sun.",
        "explainFr": "« Ilanga » = Soleil."
      },
      {
        "id": "zu-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Kuyashisa\" mean?",
        "questionFr": "Que veut dire « Kuyashisa » ?",
        "correctAnswer": "It is hot",
        "options": [
          "Rest",
          "Come here",
          "At midday, in the daytime",
          "It is hot"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Se reposer",
          "Viens ici",
          "À midi, en journée",
          "Il fait chaud"
        ],
        "explain": "\"Kuyashisa\" = It is hot.",
        "explainFr": "« Kuyashisa » = Il fait chaud."
      },
      {
        "id": "zu-s1b2-q5",
        "type": "multiple-choice",
        "question": "Mkhulu is resting in the shade. Sipho says \"Phumula, Mkhulu.\" What does it mean?",
        "questionFr": "Mkhulu se repose à l'ombre. Sipho dit « Phumula, Mkhulu. » Que veut dire ce mot ?",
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
        "explain": "\"Phumula\" = rest; \"Mkhulu\" = grandfather, the respectful word for an old man.",
        "explainFr": "« Phumula » = repose-toi ; « Mkhulu » = grand-père."
      },
      {
        "id": "zu-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Woza lapha\" mean?",
        "questionFr": "Que veut dire « Woza lapha » ?",
        "correctAnswer": "Come here",
        "options": [
          "Sun",
          "It is hot",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Soleil",
          "Il fait chaud",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "\"Woza\" = come, \"lapha\" = here.",
        "explainFr": "« Woza » = viens, « lapha » = ici."
      },
      {
        "id": "zu-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Letha amanzi\" mean?",
        "questionFr": "Que veut dire « Letha amanzi » ?",
        "correctAnswer": "Bring water",
        "options": [
          "Bring water",
          "Rest",
          "It is hot",
          "Sun"
        ],
        "correctAnswerFr": "Apporte de l'eau",
        "optionsFr": [
          "Apporte de l'eau",
          "Se reposer",
          "Il fait chaud",
          "Soleil"
        ],
        "explain": "\"Letha\" = bring, \"amanzi\" = water.",
        "explainFr": "« Letha » = apporte, « amanzi » = eau."
      },
      {
        "id": "zu-s1b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Phumula\" mean?",
        "questionFr": "Que veut dire « Phumula » ?",
        "correctAnswer": "Rest",
        "options": [
          "Bring water",
          "Come here",
          "Sun",
          "Rest"
        ],
        "correctAnswerFr": "Se reposer",
        "optionsFr": [
          "Apporte de l'eau",
          "Viens ici",
          "Soleil",
          "Se reposer"
        ],
        "explain": "\"Phumula\" = Rest.",
        "explainFr": "« Phumula » = Se reposer."
      },
      {
        "id": "zu-s1b2-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Zulu?",
        "questionFr": "Comment dit-on « Viens ici » en zoulou ?",
        "correctAnswer": "Woza lapha",
        "options": [
          "Emini",
          "Kuyashisa",
          "Letha amanzi",
          "Woza lapha"
        ],
        "explain": "\"Woza\" = come, \"lapha\" = here.",
        "explainFr": "« Woza » = viens, « lapha » = ici."
      },
      {
        "id": "zu-s1b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Zulu?",
        "questionFr": "Comment dit-on « Il fait chaud » en zoulou ?",
        "correctAnswer": "Kuyashisa",
        "options": [
          "Woza lapha",
          "Kuyashisa",
          "Ilanga",
          "Phumula"
        ],
        "explain": "\"Kuyashisa\" = It is hot.",
        "explainFr": "« Kuyashisa » = Il fait chaud."
      },
      {
        "id": "zu-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Woza lapha!\"",
        "questionFr": "Fais ce que dit Nomsa : « Woza lapha! »",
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
        "explain": "\"Woza lapha\" = come here.",
        "explainFr": "« Woza lapha » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Woza lapha!",
          "npc": "woman"
        }
      },
      {
        "id": "zu-s1b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Zulu?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en zoulou ?",
        "correctAnswer": "Letha amanzi",
        "options": [
          "Ilanga",
          "Letha amanzi",
          "Woza lapha",
          "Phumula"
        ],
        "explain": "\"Letha\" = bring, \"amanzi\" = water.",
        "explainFr": "« Letha » = apporte, « amanzi » = eau."
      },
      {
        "id": "zu-s1b2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"At midday, in the daytime\" in Zulu?",
        "questionFr": "Comment dit-on « À midi, en journée » en zoulou ?",
        "correctAnswer": "Emini",
        "options": [
          "Ilanga",
          "Emini",
          "Kuyashisa",
          "Woza lapha"
        ],
        "explain": "\"Emini\" = At midday, in the daytime.",
        "explainFr": "« Emini » = À midi, en journée."
      },
      {
        "id": "zu-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Ngicela ulethe amanzi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Ngicela ulethe amanzi. »",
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
        "explain": "\"Ulethe amanzi\" = (that you) bring water: letha becomes ulethe after ngicela.",
        "explainFr": "« Ulethe amanzi » = (que tu) apportes de l'eau : letha devient ulethe après ngicela.",
        "act": {
          "scene": "obi",
          "line": "Ngicela ulethe amanzi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-s1b2-q15",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Zulu",
        "questionFr": "Écris « Il fait chaud » en zoulou",
        "correctAnswer": "Kuyashisa",
        "explain": "\"Kuyashisa\" = It is hot.",
        "explainFr": "« Kuyashisa » = Il fait chaud."
      },
      {
        "id": "zu-s1b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Zulu?",
        "questionFr": "Comment dit-on « Se reposer » en zoulou ?",
        "correctAnswer": "Phumula",
        "options": [
          "Phumula",
          "Emini",
          "Letha amanzi",
          "Woza lapha"
        ],
        "explain": "\"Phumula\" = Rest.",
        "explainFr": "« Phumula » = Se reposer."
      },
      {
        "id": "zu-s1b2-q17",
        "type": "multiple-choice",
        "question": "2 pm. You meet Sipho on the path. Which greeting fits?",
        "questionFr": "14 h. Tu croises Sipho sur le chemin. Quelle salutation convient ?",
        "correctAnswer": "Sawubona",
        "options": [
          "Sawubona",
          "Ulale kahle",
          "Lala kahle",
          "Sala kahle"
        ]
      },
      {
        "id": "zu-s1b2-q18",
        "type": "type-answer",
        "question": "Type \"Sun\" in Zulu",
        "questionFr": "Écris « Soleil » en zoulou",
        "correctAnswer": "Ilanga",
        "explain": "\"Ilanga\" = Sun.",
        "explainFr": "« Ilanga » = Soleil."
      },
      {
        "id": "zu-s1b2-q19",
        "type": "type-answer",
        "question": "Type \"At midday, in the daytime\" in Zulu",
        "questionFr": "Écris « À midi, en journée » en zoulou",
        "correctAnswer": "Emini",
        "explain": "\"Emini\" = At midday, in the daytime.",
        "explainFr": "« Emini » = À midi, en journée."
      },
      {
        "id": "zu-s1b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Sun\" in Zulu?",
        "questionFr": "Comment dit-on « Soleil » en zoulou ?",
        "correctAnswer": "Ilanga",
        "options": [
          "Woza lapha",
          "Emini",
          "Ilanga",
          "Kuyashisa"
        ],
        "explain": "\"Ilanga\" = Sun.",
        "explainFr": "« Ilanga » = Soleil."
      }
    ]
  },
  {
    "id": "zu-s1b-3",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Kusihlwa nobusuku: evening and night",
    "titleFr": "Kusihlwa nobusuku : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Kusihlwa\" mean?",
        "questionFr": "Que veut dire « Kusihlwa » ?",
        "correctAnswer": "Evening, dusk",
        "options": [
          "Evening, dusk",
          "Sleep well",
          "At night",
          "I am tired"
        ],
        "correctAnswerFr": "Le soir, au crépuscule",
        "optionsFr": [
          "Le soir, au crépuscule",
          "Dors bien",
          "La nuit",
          "Je suis fatigué"
        ],
        "explain": "\"Kusihlwa\" = Evening, dusk.",
        "explainFr": "« Kusihlwa » = Le soir, au crépuscule."
      },
      {
        "id": "zu-s1b3-q2",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Kumnyama\" = it is dark. Khanyisa isibani = switch on the lamp.",
        "explainFr": "« Kumnyama » = il fait sombre. Khanyisa isibani = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Kumnyama. Khanyisa isibani."
        }
      },
      {
        "id": "zu-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ebusuku\" mean?",
        "questionFr": "Que veut dire « Ebusuku » ?",
        "correctAnswer": "At night",
        "options": [
          "At night",
          "It is dark",
          "Sleep well",
          "You too"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "La nuit",
          "Il fait sombre",
          "Dors bien",
          "Toi aussi"
        ],
        "explain": "\"Ebusuku\" = At night.",
        "explainFr": "« Ebusuku » = La nuit."
      },
      {
        "id": "zu-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Lala kahle\" mean?",
        "questionFr": "Que veut dire « Lala kahle » ?",
        "correctAnswer": "Sleep well",
        "options": [
          "Sleep well",
          "You too",
          "It is dark",
          "Evening, dusk"
        ],
        "correctAnswerFr": "Dors bien",
        "optionsFr": [
          "Dors bien",
          "Toi aussi",
          "Il fait sombre",
          "Le soir, au crépuscule"
        ],
        "explain": "\"Lala\" = sleep, \"kahle\" = well.",
        "explainFr": "« Lala » = dors, « kahle » = bien."
      },
      {
        "id": "zu-s1b3-q5",
        "type": "multiple-choice",
        "question": "What does \"Kumnyama\" mean?",
        "questionFr": "Que veut dire « Kumnyama » ?",
        "correctAnswer": "It is dark",
        "options": [
          "I am tired",
          "Sleep well",
          "It is dark",
          "At night"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Je suis fatigué",
          "Dors bien",
          "Il fait sombre",
          "La nuit"
        ],
        "explain": "\"Kumnyama\" = It is dark.",
        "explainFr": "« Kumnyama » = Il fait sombre."
      },
      {
        "id": "zu-s1b3-q6",
        "type": "multiple-choice",
        "question": "Sipho yawns: \"Ngikhathele.\" How is he?",
        "questionFr": "Sipho bâille : « Ngikhathele. » Comment va-t-il ?",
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
          "line": "Ngikhathele."
        }
      },
      {
        "id": "zu-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Ngikhathele\" mean?",
        "questionFr": "Que veut dire « Ngikhathele » ?",
        "correctAnswer": "I am tired",
        "options": [
          "I am tired",
          "At night",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Je suis fatigué",
          "La nuit",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Ngikhathele\" = I am tired.",
        "explainFr": "« Ngikhathele » = Je suis fatigué."
      },
      {
        "id": "zu-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Nawe\" mean?",
        "questionFr": "Que veut dire « Nawe » ?",
        "correctAnswer": "You too",
        "options": [
          "It is dark",
          "You too",
          "At night",
          "Sleep well"
        ],
        "correctAnswerFr": "Toi aussi",
        "optionsFr": [
          "Il fait sombre",
          "Toi aussi",
          "La nuit",
          "Dors bien"
        ],
        "explain": "\"Nawe\" = and you, you too: the answer to Lala kahle.",
        "explainFr": "« Nawe » = toi aussi : la réponse à Lala kahle."
      },
      {
        "id": "zu-s1b3-q9",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"Lala kahle\" = sleep well.",
        "explainFr": "La nuit : ferme la porte, puis « Lala kahle » = dors bien.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Vala umnyango. Lala kahle!"
        }
      },
      {
        "id": "zu-s1b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Evening, dusk\" in Zulu?",
        "questionFr": "Comment dit-on « Le soir, au crépuscule » en zoulou ?",
        "correctAnswer": "Kusihlwa",
        "options": [
          "Kusihlwa",
          "Kumnyama",
          "Ngikhathele",
          "Nawe"
        ],
        "explain": "\"Kusihlwa\" = Evening, dusk.",
        "explainFr": "« Kusihlwa » = Le soir, au crépuscule."
      },
      {
        "id": "zu-s1b3-q11",
        "type": "type-answer",
        "question": "Type \"Sleep well\" in Zulu",
        "questionFr": "Écris « Dors bien » en zoulou",
        "correctAnswer": "Lala kahle",
        "explain": "\"Lala\" = sleep, \"kahle\" = well.",
        "explainFr": "« Lala » = dors, « kahle » = bien."
      },
      {
        "id": "zu-s1b3-q12",
        "type": "multiple-choice",
        "question": "Nomsa says \"Lala kahle!\" What do you answer?",
        "questionFr": "Nomsa dit « Lala kahle ! » Que réponds-tu ?",
        "correctAnswer": "Nawe",
        "options": [
          "Nawe",
          "Ulale kahle",
          "Sawubona",
          "Uxolo"
        ],
        "talk": {
          "who": "ada",
          "line": "Lala kahle!",
          "wave": true,
          "reply": "Nawe!"
        }
      },
      {
        "id": "zu-s1b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Zulu?",
        "questionFr": "Comment dit-on « Il fait sombre » en zoulou ?",
        "correctAnswer": "Kumnyama",
        "options": [
          "Ngikhathele",
          "Kumnyama",
          "Kusihlwa",
          "Ebusuku"
        ],
        "explain": "\"Kumnyama\" = It is dark.",
        "explainFr": "« Kumnyama » = Il fait sombre."
      },
      {
        "id": "zu-s1b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Sleep well\" in Zulu?",
        "questionFr": "Comment dit-on « Dors bien » en zoulou ?",
        "correctAnswer": "Lala kahle",
        "options": [
          "Ebusuku",
          "Nawe",
          "Lala kahle",
          "Kusihlwa"
        ],
        "explain": "\"Lala\" = sleep, \"kahle\" = well.",
        "explainFr": "« Lala » = dors, « kahle » = bien."
      },
      {
        "id": "zu-s1b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"At night\" in Zulu?",
        "questionFr": "Comment dit-on « La nuit » en zoulou ?",
        "correctAnswer": "Ebusuku",
        "options": [
          "Kusihlwa",
          "Lala kahle",
          "Ebusuku",
          "Ngikhathele"
        ],
        "explain": "\"Ebusuku\" = At night.",
        "explainFr": "« Ebusuku » = La nuit."
      },
      {
        "id": "zu-s1b3-q16",
        "type": "multiple-choice",
        "question": "9 pm. Your friend goes to bed. What do you say?",
        "questionFr": "21 h. Ton ami va se coucher. Que dis-tu ?",
        "correctAnswer": "Lala kahle",
        "options": [
          "Ulale kahle",
          "Sawubona",
          "Ube nosuku oluhle",
          "Lala kahle"
        ],
        "explain": "At night: Lala kahle (sleep well). In the morning: Ulale kahle? (did you sleep well?)",
        "explainFr": "La nuit : Lala kahle (dors bien). Le matin : Ulale kahle ? (as-tu bien dormi ?)"
      },
      {
        "id": "zu-s1b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Zulu?",
        "questionFr": "Comment dit-on « Je suis fatigué » en zoulou ?",
        "correctAnswer": "Ngikhathele",
        "options": [
          "Ebusuku",
          "Nawe",
          "Kusihlwa",
          "Ngikhathele"
        ],
        "explain": "\"Ngikhathele\" = I am tired.",
        "explainFr": "« Ngikhathele » = Je suis fatigué."
      },
      {
        "id": "zu-s1b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"You too\" in Zulu?",
        "questionFr": "Comment dit-on « Toi aussi » en zoulou ?",
        "correctAnswer": "Nawe",
        "options": [
          "Ebusuku",
          "Ngikhathele",
          "Nawe",
          "Lala kahle"
        ],
        "explain": "\"Nawe\" = and you, you too: the answer to Lala kahle.",
        "explainFr": "« Nawe » = toi aussi : la réponse à Lala kahle."
      },
      {
        "id": "zu-s1b3-q19",
        "type": "type-answer",
        "question": "Type \"Evening, dusk\" in Zulu",
        "questionFr": "Écris « Le soir, au crépuscule » en zoulou",
        "correctAnswer": "Kusihlwa",
        "explain": "\"Kusihlwa\" = Evening, dusk.",
        "explainFr": "« Kusihlwa » = Le soir, au crépuscule."
      },
      {
        "id": "zu-s1b3-q20",
        "type": "type-answer",
        "question": "Type \"At night\" in Zulu",
        "questionFr": "Écris « La nuit » en zoulou",
        "correctAnswer": "Ebusuku",
        "explain": "\"Ebusuku\" = At night.",
        "explainFr": "« Ebusuku » = La nuit."
      }
    ]
  },
  {
    "id": "zu-s1b-4",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Namhlanje, kusasa, izolo: today, tomorrow, yesterday",
    "titleFr": "Namhlanje, kusasa, izolo : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1b4-q1",
        "type": "multiple-choice",
        "question": "Sipho says \"Sobonana kusasa!\" When will you meet?",
        "questionFr": "Sipho dit « Sobonana kusasa ! » Quand vous verrez-vous ?",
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
          "line": "Sobonana kusasa!",
          "wave": true,
          "reply": "Yebo, sobonana!"
        }
      },
      {
        "id": "zu-s1b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Namhlanje\" mean?",
        "questionFr": "Que veut dire « Namhlanje » ?",
        "correctAnswer": "Today",
        "options": [
          "Stand up",
          "Today",
          "Yesterday",
          "Day"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Lève-toi",
          "Aujourd'hui",
          "Hier",
          "Jour"
        ],
        "explain": "\"Namhlanje\" has hl: nam-HLA-nje.",
        "explainFr": "« Namhlanje » a un hl."
      },
      {
        "id": "zu-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Kusasa\" mean?",
        "questionFr": "Que veut dire « Kusasa » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Tomorrow",
          "Let's go",
          "Yesterday",
          "See you"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Demain",
          "Allons-y",
          "Hier",
          "À bientôt"
        ],
        "explain": "\"Kusasa\" = Tomorrow.",
        "explainFr": "« Kusasa » = Demain."
      },
      {
        "id": "zu-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Izolo\" mean?",
        "questionFr": "Que veut dire « Izolo » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "Tomorrow",
          "Yesterday",
          "See you",
          "Today"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "Demain",
          "Hier",
          "À bientôt",
          "Aujourd'hui"
        ],
        "explain": "\"Izolo\" = Yesterday.",
        "explainFr": "« Izolo » = Hier."
      },
      {
        "id": "zu-s1b4-q5",
        "type": "multiple-choice",
        "question": "\"Izolo ngiye emakethe.\" When did it happen?",
        "questionFr": "« Izolo ngiye emakethe. » Quand est-ce arrivé ?",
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
        "explain": "\"Izolo\" = yesterday, \"ngiye\" = I went, \"emakethe\" = to the market.",
        "explainFr": "« Izolo » = hier, « ngiye » = je suis allé, « emakethe » = au marché."
      },
      {
        "id": "zu-s1b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Usuku\" mean?",
        "questionFr": "Que veut dire « Usuku » ?",
        "correctAnswer": "Day",
        "options": [
          "Day",
          "Stand up",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "Jour",
        "optionsFr": [
          "Jour",
          "Lève-toi",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"Usuku\" = Day.",
        "explainFr": "« Usuku » = Jour."
      },
      {
        "id": "zu-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Sobonana\" mean?",
        "questionFr": "Que veut dire « Sobonana » ?",
        "correctAnswer": "See you",
        "options": [
          "Today",
          "See you",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "À bientôt",
        "optionsFr": [
          "Aujourd'hui",
          "À bientôt",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"Sobonana\" = we will see each other.",
        "explainFr": "« Sobonana » = nous nous reverrons."
      },
      {
        "id": "zu-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Asihambe\" mean?",
        "questionFr": "Que veut dire « Asihambe » ?",
        "correctAnswer": "Let's go",
        "options": [
          "Let's go",
          "Today",
          "Stand up",
          "See you"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Allons-y",
          "Aujourd'hui",
          "Lève-toi",
          "À bientôt"
        ],
        "explain": "\"Asihambe\" = Let's go.",
        "explainFr": "« Asihambe » = Allons-y."
      },
      {
        "id": "zu-s1b4-q9",
        "type": "multiple-choice",
        "question": "What does \"Sukuma\" mean?",
        "questionFr": "Que veut dire « Sukuma » ?",
        "correctAnswer": "Stand up",
        "options": [
          "Stand up",
          "Day",
          "Today",
          "Let's go"
        ],
        "correctAnswerFr": "Lève-toi",
        "optionsFr": [
          "Lève-toi",
          "Jour",
          "Aujourd'hui",
          "Allons-y"
        ],
        "explain": "\"Sukuma\" = Stand up.",
        "explainFr": "« Sukuma » = Lève-toi."
      },
      {
        "id": "zu-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Ngicela uthwale ubhasikidi wami.\"",
        "questionFr": "Fais ce que dit Nomsa : « Ngicela uthwale ubhasikidi wami. »",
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
        "explain": "\"Thwala\" = carry on the head or back, \"ubhasikidi wami\" = my basket.",
        "explainFr": "« Thwala » = porter, « ubhasikidi wami » = mon panier.",
        "act": {
          "scene": "obi",
          "line": "Ngicela uthwale ubhasikidi wami.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-s1b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Zulu?",
        "questionFr": "Comment dit-on « Demain » en zoulou ?",
        "correctAnswer": "Kusasa",
        "options": [
          "Sukuma",
          "Izolo",
          "Namhlanje",
          "Kusasa"
        ],
        "explain": "\"Kusasa\" = Tomorrow.",
        "explainFr": "« Kusasa » = Demain."
      },
      {
        "id": "zu-s1b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Zulu?",
        "questionFr": "Comment dit-on « Aujourd'hui » en zoulou ?",
        "correctAnswer": "Namhlanje",
        "options": [
          "Namhlanje",
          "Izolo",
          "Usuku",
          "Sukuma"
        ],
        "explain": "\"Namhlanje\" has hl: nam-HLA-nje.",
        "explainFr": "« Namhlanje » a un hl."
      },
      {
        "id": "zu-s1b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Zulu?",
        "questionFr": "Comment dit-on « Allons-y » en zoulou ?",
        "correctAnswer": "Asihambe",
        "options": [
          "Sobonana",
          "Kusasa",
          "Namhlanje",
          "Asihambe"
        ],
        "explain": "\"Asihambe\" = Let's go.",
        "explainFr": "« Asihambe » = Allons-y."
      },
      {
        "id": "zu-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "Namhlanje",
        "options": [
          "Namhlanje",
          "Kusasa",
          "Izolo",
          "Usuku"
        ]
      },
      {
        "id": "zu-s1b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"See you\" in Zulu?",
        "questionFr": "Comment dit-on « À bientôt » en zoulou ?",
        "correctAnswer": "Sobonana",
        "options": [
          "Sobonana",
          "Namhlanje",
          "Asihambe",
          "Usuku"
        ],
        "explain": "\"Sobonana\" = we will see each other.",
        "explainFr": "« Sobonana » = nous nous reverrons."
      },
      {
        "id": "zu-s1b4-q16",
        "type": "type-answer",
        "question": "Type \"Today\" in Zulu",
        "questionFr": "Écris « Aujourd'hui » en zoulou",
        "correctAnswer": "Namhlanje",
        "explain": "\"Namhlanje\" has hl: nam-HLA-nje.",
        "explainFr": "« Namhlanje » a un hl."
      },
      {
        "id": "zu-s1b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Zulu?",
        "questionFr": "Comment dit-on « Lève-toi » en zoulou ?",
        "correctAnswer": "Sukuma",
        "options": [
          "Asihambe",
          "Sukuma",
          "Kusasa",
          "Usuku"
        ],
        "explain": "\"Sukuma\" = Stand up.",
        "explainFr": "« Sukuma » = Lève-toi."
      },
      {
        "id": "zu-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Sipho says: \"Sukuma! Asihambe.\"",
        "questionFr": "Fais ce que dit Sipho : « Sukuma! Asihambe. »",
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
        "explain": "\"Sukuma\" = stand up, \"asihambe\" = let us go.",
        "explainFr": "« Sukuma » = lève-toi, « asihambe » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "Sukuma! Asihambe.",
          "npc": "ugo"
        }
      },
      {
        "id": "zu-s1b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Day\" in Zulu?",
        "questionFr": "Comment dit-on « Jour » en zoulou ?",
        "correctAnswer": "Usuku",
        "options": [
          "Usuku",
          "Namhlanje",
          "Kusasa",
          "Izolo"
        ],
        "explain": "\"Usuku\" = Day.",
        "explainFr": "« Usuku » = Jour."
      },
      {
        "id": "zu-s1b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Zulu?",
        "questionFr": "Comment dit-on « Hier » en zoulou ?",
        "correctAnswer": "Izolo",
        "options": [
          "Izolo",
          "Namhlanje",
          "Kusasa",
          "Sobonana"
        ],
        "explain": "\"Izolo\" = Yesterday.",
        "explainFr": "« Izolo » = Hier."
      }
    ]
  },
  {
    "id": "zu-s1b-5",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the day chest",
    "titleFr": "Révision : le coffre de la journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Kusasa\" mean?",
        "questionFr": "Que veut dire « Kusasa » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Tomorrow",
          "Let's go",
          "Yesterday",
          "See you"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Demain",
          "Allons-y",
          "Hier",
          "À bientôt"
        ],
        "explain": "\"Kusasa\" = Tomorrow.",
        "explainFr": "« Kusasa » = Demain."
      },
      {
        "id": "zu-s1b5-q2",
        "type": "multiple-choice",
        "question": "What does \"Namhlanje\" mean?",
        "questionFr": "Que veut dire « Namhlanje » ?",
        "correctAnswer": "Today",
        "options": [
          "Stand up",
          "Today",
          "Yesterday",
          "Day"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Lève-toi",
          "Aujourd'hui",
          "Hier",
          "Jour"
        ],
        "explain": "\"Namhlanje\" has hl: nam-HLA-nje.",
        "explainFr": "« Namhlanje » a un hl."
      },
      {
        "id": "zu-s1b5-q3",
        "type": "multiple-choice",
        "question": "What does \"Phumula\" mean?",
        "questionFr": "Que veut dire « Phumula » ?",
        "correctAnswer": "Rest",
        "options": [
          "Bring water",
          "Come here",
          "Sun",
          "Rest"
        ],
        "correctAnswerFr": "Se reposer",
        "optionsFr": [
          "Apporte de l'eau",
          "Viens ici",
          "Soleil",
          "Se reposer"
        ],
        "explain": "\"Phumula\" = Rest.",
        "explainFr": "« Phumula » = Se reposer."
      },
      {
        "id": "zu-s1b5-q4",
        "type": "type-answer",
        "question": "Type \"At midday, in the daytime\" in Zulu",
        "questionFr": "Écris « À midi, en journée » en zoulou",
        "correctAnswer": "Emini",
        "explain": "\"Emini\" = At midday, in the daytime.",
        "explainFr": "« Emini » = À midi, en journée."
      },
      {
        "id": "zu-s1b5-q5",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Kumnyama\" = it is dark. Khanyisa isibani = switch on the lamp.",
        "explainFr": "« Kumnyama » = il fait sombre. Khanyisa isibani = allume la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "Kumnyama. Khanyisa isibani."
        }
      },
      {
        "id": "zu-s1b5-q6",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Woza lapha!\"",
        "questionFr": "Fais ce que dit Nomsa : « Woza lapha! »",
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
        "explain": "\"Woza lapha\" = come here.",
        "explainFr": "« Woza lapha » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Woza lapha!",
          "npc": "woman"
        }
      },
      {
        "id": "zu-s1b5-q7",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Ngicela uthwale ubhasikidi wami.\"",
        "questionFr": "Fais ce que dit Nomsa : « Ngicela uthwale ubhasikidi wami. »",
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
        "explain": "\"Thwala\" = carry on the head or back, \"ubhasikidi wami\" = my basket.",
        "explainFr": "« Thwala » = porter, « ubhasikidi wami » = mon panier.",
        "act": {
          "scene": "obi",
          "line": "Ngicela uthwale ubhasikidi wami.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-s1b5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Zulu?",
        "questionFr": "Comment dit-on « Très bien » en zoulou ?",
        "correctAnswer": "Kuhle kakhulu",
        "options": [
          "Cha",
          "Kuhle kakhulu",
          "Kahle",
          "Ulale kahle?"
        ],
        "explain": "\"Kuhle\" = it is good, \"kakhulu\" = very.",
        "explainFr": "« Kuhle » = c'est bien, « kakhulu » = très."
      },
      {
        "id": "zu-s1b5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water\" in Zulu?",
        "questionFr": "Comment dit-on « Apporte de l'eau » en zoulou ?",
        "correctAnswer": "Letha amanzi",
        "options": [
          "Ilanga",
          "Letha amanzi",
          "Woza lapha",
          "Phumula"
        ],
        "explain": "\"Letha\" = bring, \"amanzi\" = water.",
        "explainFr": "« Letha » = apporte, « amanzi » = eau."
      },
      {
        "id": "zu-s1b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Zulu?",
        "questionFr": "Comment dit-on « Lève-toi » en zoulou ?",
        "correctAnswer": "Sukuma",
        "options": [
          "Asihambe",
          "Sukuma",
          "Kusasa",
          "Usuku"
        ],
        "explain": "\"Sukuma\" = Stand up.",
        "explainFr": "« Sukuma » = Lève-toi."
      },
      {
        "id": "zu-s1b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I slept well\" in Zulu?",
        "questionFr": "Comment dit-on « J'ai bien dormi » en zoulou ?",
        "correctAnswer": "Ngilale kahle",
        "options": [
          "Kuhle kakhulu",
          "Ngilale kahle",
          "Kahle",
          "Ekuseni"
        ],
        "explain": "\"Ngilale kahle\" = I slept well.",
        "explainFr": "« Ngilale kahle » = J'ai bien dormi."
      },
      {
        "id": "zu-s1b5-q12",
        "type": "multiple-choice",
        "question": "What does \"Ekuseni\" mean?",
        "questionFr": "Que veut dire « Ekuseni » ?",
        "correctAnswer": "In the morning",
        "options": [
          "Very good",
          "I slept well",
          "No",
          "In the morning"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Très bien",
          "J'ai bien dormi",
          "Non",
          "Le matin"
        ],
        "explain": "\"Ekuseni\" = In the morning.",
        "explainFr": "« Ekuseni » = Le matin."
      },
      {
        "id": "zu-s1b5-q13",
        "type": "multiple-choice",
        "question": "What does \"Usuku\" mean?",
        "questionFr": "Que veut dire « Usuku » ?",
        "correctAnswer": "Day",
        "options": [
          "Day",
          "Stand up",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "Jour",
        "optionsFr": [
          "Jour",
          "Lève-toi",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"Usuku\" = Day.",
        "explainFr": "« Usuku » = Jour."
      },
      {
        "id": "zu-s1b5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Did you sleep well?\" in Zulu?",
        "questionFr": "Comment dit-on « Tu as bien dormi ? » en zoulou ?",
        "correctAnswer": "Ulale kahle?",
        "options": [
          "Ulale kahle?",
          "Cha",
          "Kuhle kakhulu",
          "Kahle"
        ],
        "explain": "\"Ulale kahle?\" = did you sleep well? The Zulu good morning.",
        "explainFr": "« Ulale kahle ? » = as-tu bien dormi ? Le bonjour du matin."
      },
      {
        "id": "zu-s1b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"At night\" in Zulu?",
        "questionFr": "Comment dit-on « La nuit » en zoulou ?",
        "correctAnswer": "Ebusuku",
        "options": [
          "Kusihlwa",
          "Lala kahle",
          "Ebusuku",
          "Ngikhathele"
        ],
        "explain": "\"Ebusuku\" = At night.",
        "explainFr": "« Ebusuku » = La nuit."
      },
      {
        "id": "zu-s1b5-q16",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Zulu",
        "questionFr": "Écris « Il fait chaud » en zoulou",
        "correctAnswer": "Kuyashisa",
        "explain": "\"Kuyashisa\" = It is hot.",
        "explainFr": "« Kuyashisa » = Il fait chaud."
      },
      {
        "id": "zu-s1b5-q17",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"Sekusile\" = it is already morning. Cisha isibani = put out the lamp.",
        "explainFr": "« Sekusile » = c'est déjà le matin. Cisha isibani = éteins la lampe.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "Sekusile. Cisha isibani."
        }
      },
      {
        "id": "zu-s1b5-q18",
        "type": "type-answer",
        "question": "Type \"At night\" in Zulu",
        "questionFr": "Écris « La nuit » en zoulou",
        "correctAnswer": "Ebusuku",
        "explain": "\"Ebusuku\" = At night.",
        "explainFr": "« Ebusuku » = La nuit."
      },
      {
        "id": "zu-s1b5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Evening, dusk\" in Zulu?",
        "questionFr": "Comment dit-on « Le soir, au crépuscule » en zoulou ?",
        "correctAnswer": "Kusihlwa",
        "options": [
          "Kusihlwa",
          "Kumnyama",
          "Ngikhathele",
          "Nawe"
        ],
        "explain": "\"Kusihlwa\" = Evening, dusk.",
        "explainFr": "« Kusihlwa » = Le soir, au crépuscule."
      },
      {
        "id": "zu-s1b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Ngikhathele\" mean?",
        "questionFr": "Que veut dire « Ngikhathele » ?",
        "correctAnswer": "I am tired",
        "options": [
          "I am tired",
          "At night",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Je suis fatigué",
          "La nuit",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Ngikhathele\" = I am tired.",
        "explainFr": "« Ngikhathele » = Je suis fatigué."
      }
    ]
  },
  {
    "id": "zu-s1b-6",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Usuku lonke: a day of greetings",
    "titleFr": "Usuku lonke : une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning. Sipho asks \"Ulale kahle?\" What do you answer?",
        "questionFr": "Le matin. Sipho demande « Ulale kahle ? » Que réponds-tu ?",
        "correctAnswer": "Yebo, ngilale kahle",
        "options": [
          "Yebo, ngilale kahle",
          "Lala kahle",
          "Sala kahle",
          "Uxolo"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ulale kahle?",
          "wave": true,
          "reply": "Kuhle!"
        }
      },
      {
        "id": "zu-s1b6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Rest\" in Zulu?",
        "questionFr": "Comment dit-on « Se reposer » en zoulou ?",
        "correctAnswer": "Phumula",
        "options": [
          "Phumula",
          "Emini",
          "Letha amanzi",
          "Woza lapha"
        ],
        "explain": "\"Phumula\" = Rest.",
        "explainFr": "« Phumula » = Se reposer."
      },
      {
        "id": "zu-s1b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Emini\" mean?",
        "questionFr": "Que veut dire « Emini » ?",
        "correctAnswer": "At midday, in the daytime",
        "options": [
          "Sun",
          "It is hot",
          "Rest",
          "At midday, in the daytime"
        ],
        "correctAnswerFr": "À midi, en journée",
        "optionsFr": [
          "Soleil",
          "Il fait chaud",
          "Se reposer",
          "À midi, en journée"
        ],
        "explain": "\"Emini\" = At midday, in the daytime.",
        "explainFr": "« Emini » = À midi, en journée."
      },
      {
        "id": "zu-s1b6-q4",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is morning: put out the lamp.",
        "explainFr": "C'est le matin : éteins la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Sekusile. Cisha isibani."
        }
      },
      {
        "id": "zu-s1b6-q5",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Zulu",
        "questionFr": "Écris « Il fait chaud » en zoulou",
        "correctAnswer": "Kuyashisa",
        "explain": "\"Kuyashisa\" = It is hot.",
        "explainFr": "« Kuyashisa » = Il fait chaud."
      },
      {
        "id": "zu-s1b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Sobonana\" mean?",
        "questionFr": "Que veut dire « Sobonana » ?",
        "correctAnswer": "See you",
        "options": [
          "Today",
          "See you",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "À bientôt",
        "optionsFr": [
          "Aujourd'hui",
          "À bientôt",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"Sobonana\" = we will see each other.",
        "explainFr": "« Sobonana » = nous nous reverrons."
      },
      {
        "id": "zu-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Mntanami, ngicela ulethe amanzi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Mntanami, ngicela ulethe amanzi. »",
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
          "line": "Mntanami, ngicela ulethe amanzi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1b6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Zulu?",
        "questionFr": "Comment dit-on « Demain » en zoulou ?",
        "correctAnswer": "Kusasa",
        "options": [
          "Sukuma",
          "Izolo",
          "Namhlanje",
          "Kusasa"
        ],
        "explain": "\"Kusasa\" = Tomorrow.",
        "explainFr": "« Kusasa » = Demain."
      },
      {
        "id": "zu-s1b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up\" in Zulu?",
        "questionFr": "Comment dit-on « Lève-toi » en zoulou ?",
        "correctAnswer": "Sukuma",
        "options": [
          "Asihambe",
          "Sukuma",
          "Kusasa",
          "Usuku"
        ],
        "explain": "\"Sukuma\" = Stand up.",
        "explainFr": "« Sukuma » = Lève-toi."
      },
      {
        "id": "zu-s1b6-q10",
        "type": "multiple-choice",
        "question": "1 pm: Nomsa comes by.",
        "questionFr": "13 h : Nomsa passe.",
        "correctAnswer": "Sawubona",
        "options": [
          "Ulale kahle",
          "Sawubona",
          "Ube nosuku oluhle",
          "Lala kahle"
        ],
        "talk": {
          "who": "ada",
          "line": "Sawubona!",
          "wave": true
        }
      },
      {
        "id": "zu-s1b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Come here\" in Zulu?",
        "questionFr": "Comment dit-on « Viens ici » en zoulou ?",
        "correctAnswer": "Woza lapha",
        "options": [
          "Emini",
          "Kuyashisa",
          "Letha amanzi",
          "Woza lapha"
        ],
        "explain": "\"Woza\" = come, \"lapha\" = here.",
        "explainFr": "« Woza » = viens, « lapha » = ici."
      },
      {
        "id": "zu-s1b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Evening, dusk\" in Zulu?",
        "questionFr": "Comment dit-on « Le soir, au crépuscule » en zoulou ?",
        "correctAnswer": "Kusihlwa",
        "options": [
          "Kusihlwa",
          "Kumnyama",
          "Ngikhathele",
          "Nawe"
        ],
        "explain": "\"Kusihlwa\" = Evening, dusk.",
        "explainFr": "« Kusihlwa » = Le soir, au crépuscule."
      },
      {
        "id": "zu-s1b6-q13",
        "type": "multiple-choice",
        "question": "Midday: Nomsa goes on to the market. Wish her a good day.",
        "questionFr": "Midi : Nomsa continue vers le marché. Souhaite-lui une bonne journée.",
        "correctAnswer": "Ube nosuku oluhle",
        "options": [
          "Ulale kahle",
          "Sawubona",
          "Ube nosuku oluhle",
          "Lala kahle"
        ]
      },
      {
        "id": "zu-s1b6-q14",
        "type": "type-answer",
        "question": "Type \"Today\" in Zulu",
        "questionFr": "Écris « Aujourd'hui » en zoulou",
        "correctAnswer": "Namhlanje",
        "explain": "\"Namhlanje\" has hl: nam-HLA-nje.",
        "explainFr": "« Namhlanje » a un hl."
      },
      {
        "id": "zu-s1b6-q15",
        "type": "multiple-choice",
        "question": "2 pm. You meet Sipho on the path. Which greeting fits?",
        "questionFr": "14 h. Tu croises Sipho sur le chemin. Quelle salutation convient ?",
        "correctAnswer": "Sawubona",
        "options": [
          "Sawubona",
          "Ulale kahle",
          "Lala kahle",
          "Sala kahle"
        ]
      },
      {
        "id": "zu-s1b6-q16",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
          "line": "Kumnyama. Khanyisa isibani."
        }
      },
      {
        "id": "zu-s1b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Kuhle kakhulu\" mean?",
        "questionFr": "Que veut dire « Kuhle kakhulu » ?",
        "correctAnswer": "Very good",
        "options": [
          "I slept well",
          "Did you sleep well?",
          "In the morning",
          "Very good"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "J'ai bien dormi",
          "Tu as bien dormi ?",
          "Le matin",
          "Très bien"
        ],
        "explain": "\"Kuhle\" = it is good, \"kakhulu\" = very.",
        "explainFr": "« Kuhle » = c'est bien, « kakhulu » = très."
      },
      {
        "id": "zu-s1b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Zulu?",
        "questionFr": "Comment dit-on « Hier » en zoulou ?",
        "correctAnswer": "Izolo",
        "options": [
          "Izolo",
          "Namhlanje",
          "Kusasa",
          "Sobonana"
        ],
        "explain": "\"Izolo\" = Yesterday.",
        "explainFr": "« Izolo » = Hier."
      },
      {
        "id": "zu-s1b6-q19",
        "type": "multiple-choice",
        "question": "Night. Nomsa says \"Lala kahle!\" What do you answer?",
        "questionFr": "La nuit. Nomsa dit « Lala kahle ! » Que réponds-tu ?",
        "correctAnswer": "Nawe",
        "options": [
          "Nawe",
          "Ulale kahle",
          "Sawubona",
          "Uxolo"
        ],
        "talk": {
          "who": "ada",
          "line": "Lala kahle!",
          "wave": true
        }
      },
      {
        "id": "zu-s1b6-q20",
        "type": "type-answer",
        "question": "Type \"Evening, dusk\" in Zulu",
        "questionFr": "Écris « Le soir, au crépuscule » en zoulou",
        "correctAnswer": "Kusihlwa",
        "explain": "\"Kusihlwa\" = Evening, dusk.",
        "explainFr": "« Kusihlwa » = Le soir, au crépuscule."
      }
    ]
  },
  {
    "id": "zu-s1b-7",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Isivivinyo sezibingelelo: the greetings test",
    "titleFr": "Isivivinyo sezibingelelo : l'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1b7-q1",
        "type": "multiple-choice",
        "question": "The greetings test. Mkhulu Ndlovu: \"Ulale kahle?\" What is the best answer?",
        "questionFr": "L'épreuve des salutations. Mkhulu Ndlovu : « Ulale kahle ? » Quelle est la meilleure réponse ?",
        "correctAnswer": "Yebo, Mkhulu, ngilale kahle",
        "options": [
          "Yebo, Mkhulu, ngilale kahle",
          "Lala kahle",
          "Sala kahle, Mkhulu",
          "Cha"
        ],
        "talk": {
          "who": "elder",
          "line": "Ulale kahle?",
          "wave": true,
          "reply": "Kuhle!"
        }
      },
      {
        "id": "zu-s1b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Nawe\" mean?",
        "questionFr": "Que veut dire « Nawe » ?",
        "correctAnswer": "You too",
        "options": [
          "It is dark",
          "You too",
          "At night",
          "Sleep well"
        ],
        "correctAnswerFr": "Toi aussi",
        "optionsFr": [
          "Il fait sombre",
          "Toi aussi",
          "La nuit",
          "Dors bien"
        ],
        "explain": "\"Nawe\" = and you, you too: the answer to Lala kahle.",
        "explainFr": "« Nawe » = toi aussi : la réponse à Lala kahle."
      },
      {
        "id": "zu-s1b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Zulu?",
        "questionFr": "Comment dit-on « Non » en zoulou ?",
        "correctAnswer": "Cha",
        "options": [
          "Kuhle kakhulu",
          "Ulale kahle?",
          "Kahle",
          "Cha"
        ],
        "explain": "\"Cha\" = No.",
        "explainFr": "« Cha » = Non."
      },
      {
        "id": "zu-s1b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Ngikhathele\" mean?",
        "questionFr": "Que veut dire « Ngikhathele » ?",
        "correctAnswer": "I am tired",
        "options": [
          "I am tired",
          "At night",
          "You too",
          "It is dark"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Je suis fatigué",
          "La nuit",
          "Toi aussi",
          "Il fait sombre"
        ],
        "explain": "\"Ngikhathele\" = I am tired.",
        "explainFr": "« Ngikhathele » = Je suis fatigué."
      },
      {
        "id": "zu-s1b7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Well\" in Zulu?",
        "questionFr": "Comment dit-on « Bien » en zoulou ?",
        "correctAnswer": "Kahle",
        "options": [
          "Cha",
          "Ulale kahle?",
          "Ekuseni",
          "Kahle"
        ],
        "explain": "\"Kahle\" = Well.",
        "explainFr": "« Kahle » = Bien."
      },
      {
        "id": "zu-s1b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"You too\" in Zulu?",
        "questionFr": "Comment dit-on « Toi aussi » en zoulou ?",
        "correctAnswer": "Nawe",
        "options": [
          "Ebusuku",
          "Ngikhathele",
          "Nawe",
          "Lala kahle"
        ],
        "explain": "\"Nawe\" = and you, you too: the answer to Lala kahle.",
        "explainFr": "« Nawe » = toi aussi : la réponse à Lala kahle."
      },
      {
        "id": "zu-s1b7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Zulu?",
        "questionFr": "Comment dit-on « Aujourd'hui » en zoulou ?",
        "correctAnswer": "Namhlanje",
        "options": [
          "Namhlanje",
          "Izolo",
          "Usuku",
          "Sukuma"
        ],
        "explain": "\"Namhlanje\" has hl: nam-HLA-nje.",
        "explainFr": "« Namhlanje » a un hl."
      },
      {
        "id": "zu-s1b7-m7",
        "type": "type-answer",
        "question": "Type \"Today\" in Zulu",
        "questionFr": "Écris « Aujourd'hui » en zoulou",
        "correctAnswer": "Namhlanje",
        "explain": "\"Namhlanje\" has hl: nam-HLA-nje.",
        "explainFr": "« Namhlanje » a un hl."
      },
      {
        "id": "zu-s1b7-m8",
        "type": "multiple-choice",
        "question": "Nomsa asks you to do something. Tap it in her room.",
        "questionFr": "Nomsa te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is morning: put out the lamp.",
        "explainFr": "C'est le matin : éteins la lampe.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "Sekusile. Cisha isibani."
        }
      },
      {
        "id": "zu-s1b7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Day\" in Zulu?",
        "questionFr": "Comment dit-on « Jour » en zoulou ?",
        "correctAnswer": "Usuku",
        "options": [
          "Usuku",
          "Namhlanje",
          "Kusasa",
          "Izolo"
        ],
        "explain": "\"Usuku\" = Day.",
        "explainFr": "« Usuku » = Jour."
      },
      {
        "id": "zu-s1b7-m10",
        "type": "multiple-choice",
        "question": "What does \"Ekuseni\" mean?",
        "questionFr": "Que veut dire « Ekuseni » ?",
        "correctAnswer": "In the morning",
        "options": [
          "Very good",
          "I slept well",
          "No",
          "In the morning"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Très bien",
          "J'ai bien dormi",
          "Non",
          "Le matin"
        ],
        "explain": "\"Ekuseni\" = In the morning.",
        "explainFr": "« Ekuseni » = Le matin."
      },
      {
        "id": "zu-s1b7-m11",
        "type": "multiple-choice",
        "question": "What does \"Woza lapha\" mean?",
        "questionFr": "Que veut dire « Woza lapha » ?",
        "correctAnswer": "Come here",
        "options": [
          "Sun",
          "It is hot",
          "Come here",
          "Bring water"
        ],
        "correctAnswerFr": "Viens ici",
        "optionsFr": [
          "Soleil",
          "Il fait chaud",
          "Viens ici",
          "Apporte de l'eau"
        ],
        "explain": "\"Woza\" = come, \"lapha\" = here.",
        "explainFr": "« Woza » = viens, « lapha » = ici."
      },
      {
        "id": "zu-s1b7-m12",
        "type": "multiple-choice",
        "question": "What does \"Ilanga\" mean?",
        "questionFr": "Que veut dire « Ilanga » ?",
        "correctAnswer": "Sun",
        "options": [
          "It is hot",
          "At midday, in the daytime",
          "Sun",
          "Bring water"
        ],
        "correctAnswerFr": "Soleil",
        "optionsFr": [
          "Il fait chaud",
          "À midi, en journée",
          "Soleil",
          "Apporte de l'eau"
        ],
        "explain": "\"Ilanga\" = Sun.",
        "explainFr": "« Ilanga » = Soleil."
      },
      {
        "id": "zu-s1b7-m13",
        "type": "multiple-choice",
        "question": "What does \"Emini\" mean?",
        "questionFr": "Que veut dire « Emini » ?",
        "correctAnswer": "At midday, in the daytime",
        "options": [
          "Sun",
          "It is hot",
          "Rest",
          "At midday, in the daytime"
        ],
        "correctAnswerFr": "À midi, en journée",
        "optionsFr": [
          "Soleil",
          "Il fait chaud",
          "Se reposer",
          "À midi, en journée"
        ],
        "explain": "\"Emini\" = At midday, in the daytime.",
        "explainFr": "« Emini » = À midi, en journée."
      },
      {
        "id": "zu-s1b7-m14",
        "type": "multiple-choice",
        "question": "9 pm. Your friend goes to bed. What do you say?",
        "questionFr": "21 h. Ton ami va se coucher. Que dis-tu ?",
        "correctAnswer": "Lala kahle",
        "options": [
          "Ulale kahle",
          "Sawubona",
          "Ube nosuku oluhle",
          "Lala kahle"
        ],
        "explain": "At night: Lala kahle (sleep well). In the morning: Ulale kahle? (did you sleep well?)",
        "explainFr": "La nuit : Lala kahle (dors bien). Le matin : Ulale kahle ? (as-tu bien dormi ?)"
      },
      {
        "id": "zu-s1b7-m15",
        "type": "multiple-choice",
        "question": "What does \"Usuku\" mean?",
        "questionFr": "Que veut dire « Usuku » ?",
        "correctAnswer": "Day",
        "options": [
          "Day",
          "Stand up",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "Jour",
        "optionsFr": [
          "Jour",
          "Lève-toi",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"Usuku\" = Day.",
        "explainFr": "« Usuku » = Jour."
      },
      {
        "id": "zu-s1b7-m16",
        "type": "multiple-choice",
        "question": "What does \"Cha\" mean?",
        "questionFr": "Que veut dire « Cha » ?",
        "correctAnswer": "No",
        "options": [
          "Well",
          "Very good",
          "In the morning",
          "No"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Bien",
          "Très bien",
          "Le matin",
          "Non"
        ],
        "explain": "\"Cha\" = No.",
        "explainFr": "« Cha » = Non."
      },
      {
        "id": "zu-s1b7-m17",
        "type": "multiple-choice",
        "question": "2 pm. You meet Sipho on the path. Which greeting fits?",
        "questionFr": "14 h. Tu croises Sipho sur le chemin. Quelle salutation convient ?",
        "correctAnswer": "Sawubona",
        "options": [
          "Sawubona",
          "Ulale kahle",
          "Lala kahle",
          "Sala kahle"
        ]
      },
      {
        "id": "zu-s1b7-m18",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Mntanami, ngicela ulethe amanzi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Mntanami, ngicela ulethe amanzi. »",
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
          "line": "Mntanami, ngicela ulethe amanzi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1b7-q20",
        "type": "multiple-choice",
        "question": "The elder nods: \"Uyazazi izibingelelo!\" What does he say?",
        "questionFr": "L'ancien hoche la tête : « Uyazazi izibingelelo ! » Que dit-il ?",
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
        "explain": "\"Uyazazi\" = you know them, \"izibingelelo\" = greetings.",
        "explainFr": "« Uyazazi » = tu les connais, « izibingelelo » = salutations.",
        "talk": {
          "who": "elder",
          "line": "Uyazazi izibingelelo!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "zu-s1c-1",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Sanibonani! Greeting elders",
    "titleFr": "Sanibonani ! Saluer les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1c1-q1",
        "type": "multiple-choice",
        "question": "You meet Mkhulu Ndlovu alone at his gate. What is the most respectful greeting?",
        "questionFr": "Tu rencontres Mkhulu Ndlovu seul à son portail. Quelle est la salutation la plus respectueuse ?",
        "correctAnswer": "Sanibonani, Mkhulu",
        "options": [
          "Sanibonani, Mkhulu",
          "Sawubona, mfana",
          "Sala kahle",
          "Lala kahle"
        ],
        "explain": "To an elder, even alone, say \"Sanibonani\" (the plural): it honours him. Add Mkhulu, Gogo, Baba or Mama.",
        "explainFr": "À un ancien, même seul, dis « Sanibonani » (le pluriel) : c'est un honneur. Ajoute Mkhulu, Gogo, Baba ou Mama."
      },
      {
        "id": "zu-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Sanibonani\" mean?",
        "questionFr": "Que veut dire « Sanibonani » ?",
        "correctAnswer": "Hello (to many, or to an elder)",
        "options": [
          "Grandfather",
          "Grandmother",
          "Hello (to many, or to an elder)",
          "Father, sir"
        ],
        "correctAnswerFr": "Bonjour (à plusieurs, ou à un ancien)",
        "optionsFr": [
          "Grand-père",
          "Grand-mère",
          "Bonjour (à plusieurs, ou à un ancien)",
          "Père, monsieur"
        ],
        "explain": "\"Sanibonani\" = hello to many people. Said to ONE elder, it shows respect.",
        "explainFr": "« Sanibonani » = bonjour à plusieurs. Dit à UN ancien, c'est une marque de respect."
      },
      {
        "id": "zu-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Baba\" mean?",
        "questionFr": "Que veut dire « Baba » ?",
        "correctAnswer": "Father, sir",
        "options": [
          "Hello (to many, or to an elder)",
          "Father, sir",
          "My child",
          "Mother, madam"
        ],
        "correctAnswerFr": "Père, monsieur",
        "optionsFr": [
          "Bonjour (à plusieurs, ou à un ancien)",
          "Père, monsieur",
          "Mon enfant",
          "Mère, madame"
        ],
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "zu-s1c1-q4",
        "type": "multiple-choice",
        "question": "The elder answers you. What does he say?",
        "questionFr": "L'ancien te répond. Que dit-il ?",
        "correctAnswer": "Yebo, mntanami",
        "options": [
          "Yebo, mntanami",
          "Sanibonani",
          "Uxolo",
          "Cha"
        ],
        "talk": {
          "who": "elder",
          "line": "Yebo, mntanami!",
          "wave": true
        }
      },
      {
        "id": "zu-s1c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Mama\" mean?",
        "questionFr": "Que veut dire « Mama » ?",
        "correctAnswer": "Mother, madam",
        "options": [
          "Mother, madam",
          "My child",
          "Grandfather",
          "Father, sir"
        ],
        "correctAnswerFr": "Mère, madame",
        "optionsFr": [
          "Mère, madame",
          "Mon enfant",
          "Grand-père",
          "Père, monsieur"
        ],
        "explain": "\"Mama\" = Mother, madam.",
        "explainFr": "« Mama » = Mère, madame."
      },
      {
        "id": "zu-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Gogo\" mean?",
        "questionFr": "Que veut dire « Gogo » ?",
        "correctAnswer": "Grandmother",
        "options": [
          "Grandmother",
          "Hello (to many, or to an elder)",
          "My child",
          "Mother, madam"
        ],
        "correctAnswerFr": "Grand-mère",
        "optionsFr": [
          "Grand-mère",
          "Bonjour (à plusieurs, ou à un ancien)",
          "Mon enfant",
          "Mère, madame"
        ],
        "explain": "\"Gogo\" = Grandmother.",
        "explainFr": "« Gogo » = Grand-mère."
      },
      {
        "id": "zu-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Mkhulu\" mean?",
        "questionFr": "Que veut dire « Mkhulu » ?",
        "correctAnswer": "Grandfather",
        "options": [
          "My child",
          "Hello (to many, or to an elder)",
          "Grandfather",
          "Mother, madam"
        ],
        "correctAnswerFr": "Grand-père",
        "optionsFr": [
          "Mon enfant",
          "Bonjour (à plusieurs, ou à un ancien)",
          "Grand-père",
          "Mère, madame"
        ],
        "explain": "\"Mkhulu\" = Grandfather.",
        "explainFr": "« Mkhulu » = Grand-père."
      },
      {
        "id": "zu-s1c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Mntanami\" mean?",
        "questionFr": "Que veut dire « Mntanami » ?",
        "correctAnswer": "My child",
        "options": [
          "Father, sir",
          "Mother, madam",
          "My child",
          "Grandmother"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Père, monsieur",
          "Mère, madame",
          "Mon enfant",
          "Grand-mère"
        ],
        "explain": "\"Mntanami\" = My child.",
        "explainFr": "« Mntanami » = Mon enfant."
      },
      {
        "id": "zu-s1c1-q9",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Ngicela ulethe isitsha kuMkhulu.\"",
        "questionFr": "Fais ce que dit Nomsa : « Ngicela ulethe isitsha kuMkhulu. »",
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
        "explain": "Bring the dish to Mkhulu: a guest is always offered something.",
        "explainFr": "Apporte le plat à Mkhulu : on offre toujours quelque chose.",
        "act": {
          "scene": "obi",
          "line": "Ngicela ulethe isitsha kuMkhulu.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-s1c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Grandfather\" in Zulu?",
        "questionFr": "Comment dit-on « Grand-père » en zoulou ?",
        "correctAnswer": "Mkhulu",
        "options": [
          "Mntanami",
          "Gogo",
          "Baba",
          "Mkhulu"
        ],
        "explain": "\"Mkhulu\" = Grandfather.",
        "explainFr": "« Mkhulu » = Grand-père."
      },
      {
        "id": "zu-s1c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Mother, madam\" in Zulu?",
        "questionFr": "Comment dit-on « Mère, madame » en zoulou ?",
        "correctAnswer": "Mama",
        "options": [
          "Mkhulu",
          "Mama",
          "Baba",
          "Sanibonani"
        ],
        "explain": "\"Mama\" = Mother, madam.",
        "explainFr": "« Mama » = Mère, madame."
      },
      {
        "id": "zu-s1c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Zulu?",
        "questionFr": "Comment dit-on « Père, monsieur » en zoulou ?",
        "correctAnswer": "Baba",
        "options": [
          "Baba",
          "Mkhulu",
          "Mntanami",
          "Sanibonani"
        ],
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "zu-s1c1-q13",
        "type": "multiple-choice",
        "question": "An old woman passes. What do you call her?",
        "questionFr": "Une vieille dame passe. Comment l'appelles-tu ?",
        "correctAnswer": "Gogo",
        "options": [
          "Gogo",
          "Mkhulu",
          "Mntanami",
          "Baba"
        ]
      },
      {
        "id": "zu-s1c1-q14",
        "type": "type-answer",
        "question": "Type \"Mother, madam\" in Zulu",
        "questionFr": "Écris « Mère, madame » en zoulou",
        "correctAnswer": "Mama",
        "explain": "\"Mama\" = Mother, madam.",
        "explainFr": "« Mama » = Mère, madame."
      },
      {
        "id": "zu-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hello (to many, or to an elder)\" in Zulu?",
        "questionFr": "Comment dit-on « Bonjour (à plusieurs, ou à un ancien) » en zoulou ?",
        "correctAnswer": "Sanibonani",
        "options": [
          "Baba",
          "Mama",
          "Sanibonani",
          "Mntanami"
        ],
        "explain": "\"Sanibonani\" = hello to many people. Said to ONE elder, it shows respect.",
        "explainFr": "« Sanibonani » = bonjour à plusieurs. Dit à UN ancien, c'est une marque de respect."
      },
      {
        "id": "zu-s1c1-q16",
        "type": "type-answer",
        "question": "Type \"Hello (to many, or to an elder)\" in Zulu",
        "questionFr": "Écris « Bonjour (à plusieurs, ou à un ancien) » en zoulou",
        "correctAnswer": "Sanibonani",
        "explain": "\"Sanibonani\" = hello to many people. Said to ONE elder, it shows respect.",
        "explainFr": "« Sanibonani » = bonjour à plusieurs. Dit à UN ancien, c'est une marque de respect."
      },
      {
        "id": "zu-s1c1-q17",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Hlala phansi, mntanami.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Hlala phansi, mntanami. »",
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
        "explain": "The elder tells you to sit down.",
        "explainFr": "L'ancien te dit de t'asseoir.",
        "act": {
          "scene": "obi",
          "line": "Hlala phansi, mntanami.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Grandmother\" in Zulu?",
        "questionFr": "Comment dit-on « Grand-mère » en zoulou ?",
        "correctAnswer": "Gogo",
        "options": [
          "Mama",
          "Gogo",
          "Baba",
          "Sanibonani"
        ],
        "explain": "\"Gogo\" = Grandmother.",
        "explainFr": "« Gogo » = Grand-mère."
      },
      {
        "id": "zu-s1c1-q19",
        "type": "type-answer",
        "question": "Type \"Father, sir\" in Zulu",
        "questionFr": "Écris « Père, monsieur » en zoulou",
        "correctAnswer": "Baba",
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "zu-s1c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Zulu?",
        "questionFr": "Comment dit-on « Mon enfant » en zoulou ?",
        "correctAnswer": "Mntanami",
        "options": [
          "Gogo",
          "Baba",
          "Mama",
          "Mntanami"
        ],
        "explain": "\"Mntanami\" = My child.",
        "explainFr": "« Mntanami » = Mon enfant."
      }
    ]
  },
  {
    "id": "zu-s1c-2",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ninjani? Greeting a group",
    "titleFr": "Ninjani ? Saluer un groupe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1c2-q1",
        "type": "multiple-choice",
        "question": "Nomsa meets you, Sipho and Themba together. What does she ask?",
        "questionFr": "Nomsa vous rencontre, toi, Sipho et Themba. Que demande-t-elle ?",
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
          "line": "Sanibonani! Ninjani?",
          "wave": true,
          "reply": "Siyaphila!"
        }
      },
      {
        "id": "zu-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Ninjani?\" mean?",
        "questionFr": "Que veut dire « Ninjani? » ?",
        "correctAnswer": "How are you all?",
        "options": [
          "We thank you",
          "How are you all?",
          "Friends",
          "Come (to many)"
        ],
        "correctAnswerFr": "Comment allez-vous ?",
        "optionsFr": [
          "Nous vous remercions",
          "Comment allez-vous ?",
          "Amis",
          "Venez"
        ],
        "explain": "\"Ninjani?\" = how are you (many)? \"Ni-\" = you, many.",
        "explainFr": "« Ninjani ? » = comment allez-vous ?"
      },
      {
        "id": "zu-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Siyaphila\" mean?",
        "questionFr": "Que veut dire « Siyaphila » ?",
        "correctAnswer": "We are well",
        "options": [
          "Friends",
          "We thank you",
          "We are well",
          "Come (to many)"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Amis",
          "Nous vous remercions",
          "Nous allons bien",
          "Venez"
        ],
        "explain": "\"Si-ya-phila\" = we are well: the group's answer.",
        "explainFr": "« Siyaphila » = nous allons bien : la réponse du groupe."
      },
      {
        "id": "zu-s1c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Siyabonga\" mean?",
        "questionFr": "Que veut dire « Siyabonga » ?",
        "correctAnswer": "We thank you",
        "options": [
          "How are you all?",
          "Friend",
          "Come (to many)",
          "We thank you"
        ],
        "correctAnswerFr": "Nous vous remercions",
        "optionsFr": [
          "Comment allez-vous ?",
          "Ami",
          "Venez",
          "Nous vous remercions"
        ],
        "explain": "\"Siyabonga\" = We thank you.",
        "explainFr": "« Siyabonga » = Nous vous remercions."
      },
      {
        "id": "zu-s1c2-q5",
        "type": "type-answer",
        "question": "Answer Nomsa for the whole group: we are well.",
        "questionFr": "Réponds à Nomsa pour tout le groupe : nous allons bien.",
        "correctAnswer": "Siyaphila"
      },
      {
        "id": "zu-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Abangane\" mean?",
        "questionFr": "Que veut dire « Abangane » ?",
        "correctAnswer": "Friends",
        "options": [
          "Friends",
          "We are well",
          "We thank you",
          "Come (to many)"
        ],
        "correctAnswerFr": "Amis",
        "optionsFr": [
          "Amis",
          "Nous allons bien",
          "Nous vous remercions",
          "Venez"
        ],
        "explain": "\"Abangane\" = Friends.",
        "explainFr": "« Abangane » = Amis."
      },
      {
        "id": "zu-s1c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Umngane\" mean?",
        "questionFr": "Que veut dire « Umngane » ?",
        "correctAnswer": "Friend",
        "options": [
          "How are you all?",
          "Friend",
          "We are well",
          "We thank you"
        ],
        "correctAnswerFr": "Ami",
        "optionsFr": [
          "Comment allez-vous ?",
          "Ami",
          "Nous allons bien",
          "Nous vous remercions"
        ],
        "explain": "\"Umngane\" = Friend.",
        "explainFr": "« Umngane » = Ami."
      },
      {
        "id": "zu-s1c2-q8",
        "type": "multiple-choice",
        "question": "Mkhulu gives sweets to all of you. What do you all say?",
        "questionFr": "Mkhulu vous donne des bonbons à tous. Que dites-vous ?",
        "correctAnswer": "Siyabonga",
        "options": [
          "Siyabonga",
          "Ngiyabonga",
          "Siyaphila",
          "Sanibonani"
        ],
        "explain": "One person: Ngiyabonga (I thank). A group: Siyabonga (we thank).",
        "explainFr": "Une personne : Ngiyabonga (je remercie). Un groupe : Siyabonga (nous remercions)."
      },
      {
        "id": "zu-s1c2-q9",
        "type": "multiple-choice",
        "question": "What does \"Wozani\" mean?",
        "questionFr": "Que veut dire « Wozani » ?",
        "correctAnswer": "Come (to many)",
        "options": [
          "We are well",
          "How are you all?",
          "Come (to many)",
          "Friends"
        ],
        "correctAnswerFr": "Venez",
        "optionsFr": [
          "Nous allons bien",
          "Comment allez-vous ?",
          "Venez",
          "Amis"
        ],
        "explain": "\"-ni\" at the end = to many: woza -> wozani.",
        "explainFr": "« -ni » à la fin = à plusieurs : woza -> wozani."
      },
      {
        "id": "zu-s1c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Zulu?",
        "questionFr": "Comment dit-on « Comment allez-vous ? » en zoulou ?",
        "correctAnswer": "Ninjani?",
        "options": [
          "Abangane",
          "Umngane",
          "Ninjani?",
          "Siyaphila"
        ],
        "explain": "\"Ninjani?\" = how are you (many)? \"Ni-\" = you, many.",
        "explainFr": "« Ninjani ? » = comment allez-vous ?"
      },
      {
        "id": "zu-s1c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"We are well\" in Zulu?",
        "questionFr": "Comment dit-on « Nous allons bien » en zoulou ?",
        "correctAnswer": "Siyaphila",
        "options": [
          "Siyaphila",
          "Ninjani?",
          "Abangane",
          "Siyabonga"
        ],
        "explain": "\"Si-ya-phila\" = we are well: the group's answer.",
        "explainFr": "« Siyaphila » = nous allons bien : la réponse du groupe."
      },
      {
        "id": "zu-s1c2-q12",
        "type": "multiple-choice",
        "question": "Mkhulu calls all of you. What does he say?",
        "questionFr": "Mkhulu vous appelle tous. Que dit-il ?",
        "correctAnswer": "Wozani!",
        "options": [
          "Wozani!",
          "Woza!",
          "Sala kahle!",
          "Ngiyabonga!"
        ],
        "explain": "Woza to one person, Wozani to many.",
        "explainFr": "Woza à une personne, Wozani à plusieurs.",
        "talk": {
          "who": "elder",
          "line": "Wozani, bantwana bami!",
          "wave": true
        }
      },
      {
        "id": "zu-s1c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"We thank you\" in Zulu?",
        "questionFr": "Comment dit-on « Nous vous remercions » en zoulou ?",
        "correctAnswer": "Siyabonga",
        "options": [
          "Umngane",
          "Wozani",
          "Siyabonga",
          "Ninjani?"
        ],
        "explain": "\"Siyabonga\" = We thank you.",
        "explainFr": "« Siyabonga » = Nous vous remercions."
      },
      {
        "id": "zu-s1c2-q14",
        "type": "type-answer",
        "question": "Type \"We are well\" in Zulu",
        "questionFr": "Écris « Nous allons bien » en zoulou",
        "correctAnswer": "Siyaphila",
        "explain": "\"Si-ya-phila\" = we are well: the group's answer.",
        "explainFr": "« Siyaphila » = nous allons bien : la réponse du groupe."
      },
      {
        "id": "zu-s1c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Friend\" in Zulu?",
        "questionFr": "Comment dit-on « Ami » en zoulou ?",
        "correctAnswer": "Umngane",
        "options": [
          "Abangane",
          "Umngane",
          "Ninjani?",
          "Siyabonga"
        ],
        "explain": "\"Umngane\" = Friend.",
        "explainFr": "« Umngane » = Ami."
      },
      {
        "id": "zu-s1c2-q16",
        "type": "type-answer",
        "question": "Type \"How are you all?\" in Zulu",
        "questionFr": "Écris « Comment allez-vous ? » en zoulou",
        "correctAnswer": "Ninjani",
        "explain": "\"Ninjani?\" = how are you (many)? \"Ni-\" = you, many.",
        "explainFr": "« Ninjani ? » = comment allez-vous ?"
      },
      {
        "id": "zu-s1c2-q17",
        "type": "type-answer",
        "question": "Type \"We thank you\" in Zulu",
        "questionFr": "Écris « Nous vous remercions » en zoulou",
        "correctAnswer": "Siyabonga",
        "explain": "\"Siyabonga\" = We thank you.",
        "explainFr": "« Siyabonga » = Nous vous remercions."
      },
      {
        "id": "zu-s1c2-q18",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Woza lapha, mntanami.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Woza lapha, mntanami. »",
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
          "line": "Woza lapha, mntanami.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Friends\" in Zulu?",
        "questionFr": "Comment dit-on « Amis » en zoulou ?",
        "correctAnswer": "Abangane",
        "options": [
          "Abangane",
          "Ninjani?",
          "Siyabonga",
          "Umngane"
        ],
        "explain": "\"Abangane\" = Friends.",
        "explainFr": "« Abangane » = Amis."
      },
      {
        "id": "zu-s1c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Come (to many)\" in Zulu?",
        "questionFr": "Comment dit-on « Venez » en zoulou ?",
        "correctAnswer": "Wozani",
        "options": [
          "Siyaphila",
          "Abangane",
          "Ninjani?",
          "Wozani"
        ],
        "explain": "\"-ni\" at the end = to many: woza -> wozani.",
        "explainFr": "« -ni » à la fin = à plusieurs : woza -> wozani."
      }
    ]
  },
  {
    "id": "zu-s1c-3",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Sala kahle, Hamba kahle: who is leaving?",
    "titleFr": "Sala kahle, Hamba kahle : qui part ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1c3-q1",
        "type": "multiple-choice",
        "question": "You are leaving Nomsa's house. What do YOU say?",
        "questionFr": "Tu quittes la maison de Nomsa. Que dis-TU ?",
        "correctAnswer": "Sala kahle",
        "options": [
          "Sala kahle",
          "Hamba kahle",
          "Sawubona",
          "Lala kahle"
        ],
        "explain": "You leave, she stays: you say \"Sala kahle\" (stay well), she says \"Hamba kahle\" (go well).",
        "explainFr": "Tu pars, elle reste : tu dis « Sala kahle » (reste bien), elle dit « Hamba kahle » (va bien).",
        "talk": {
          "who": "ada",
          "line": "Hamba kahle!",
          "wave": true
        }
      },
      {
        "id": "zu-s1c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Sala kahle\" mean?",
        "questionFr": "Que veut dire « Sala kahle » ?",
        "correctAnswer": "Goodbye (from the one leaving)",
        "options": [
          "Goodbye (from the one leaving)",
          "Goodbye (leaving many)",
          "It is fine, OK",
          "Goodbye (to many leaving)"
        ],
        "correctAnswerFr": "Au revoir (dit par celui qui part)",
        "optionsFr": [
          "Au revoir (dit par celui qui part)",
          "Au revoir (en quittant plusieurs)",
          "C'est bon, d'accord",
          "Au revoir (à plusieurs qui partent)"
        ],
        "explain": "\"Sala kahle\" = stay well: said by the person who LEAVES.",
        "explainFr": "« Sala kahle » = reste bien : dit par celui qui PART."
      },
      {
        "id": "zu-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Hamba kahle\" mean?",
        "questionFr": "Que veut dire « Hamba kahle » ?",
        "correctAnswer": "Goodbye (to the one leaving)",
        "options": [
          "It is fine, OK",
          "Goodbye (to many leaving)",
          "Goodbye (from the one leaving)",
          "Goodbye (to the one leaving)"
        ],
        "correctAnswerFr": "Au revoir (à celui qui part)",
        "optionsFr": [
          "C'est bon, d'accord",
          "Au revoir (à plusieurs qui partent)",
          "Au revoir (dit par celui qui part)",
          "Au revoir (à celui qui part)"
        ],
        "explain": "\"Hamba kahle\" = go well: said by the person who STAYS.",
        "explainFr": "« Hamba kahle » = va bien : dit par celui qui RESTE."
      },
      {
        "id": "zu-s1c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Salani kahle\" mean?",
        "questionFr": "Que veut dire « Salani kahle » ?",
        "correctAnswer": "Goodbye (leaving many)",
        "options": [
          "Goodbye (leaving many)",
          "Goodbye (to the one leaving)",
          "It is fine, OK",
          "I am going"
        ],
        "correctAnswerFr": "Au revoir (en quittant plusieurs)",
        "optionsFr": [
          "Au revoir (en quittant plusieurs)",
          "Au revoir (à celui qui part)",
          "C'est bon, d'accord",
          "Je m'en vais"
        ],
        "explain": "\"Salani kahle\" = Goodbye (leaving many).",
        "explainFr": "« Salani kahle » = Au revoir (en quittant plusieurs)."
      },
      {
        "id": "zu-s1c3-q5",
        "type": "multiple-choice",
        "question": "Sipho leaves your house. What do you say to him?",
        "questionFr": "Sipho quitte ta maison. Que lui dis-tu ?",
        "correctAnswer": "Hamba kahle",
        "options": [
          "Hamba kahle",
          "Sala kahle",
          "Ngiyahamba",
          "Ulale kahle"
        ]
      },
      {
        "id": "zu-s1c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Hambani kahle\" mean?",
        "questionFr": "Que veut dire « Hambani kahle » ?",
        "correctAnswer": "Goodbye (to many leaving)",
        "options": [
          "Goodbye (to many leaving)",
          "It is fine, OK",
          "Goodbye (leaving many)",
          "Goodbye (to the one leaving)"
        ],
        "correctAnswerFr": "Au revoir (à plusieurs qui partent)",
        "optionsFr": [
          "Au revoir (à plusieurs qui partent)",
          "C'est bon, d'accord",
          "Au revoir (en quittant plusieurs)",
          "Au revoir (à celui qui part)"
        ],
        "explain": "\"Hambani kahle\" = Goodbye (to many leaving).",
        "explainFr": "« Hambani kahle » = Au revoir (à plusieurs qui partent)."
      },
      {
        "id": "zu-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Kulungile\" mean?",
        "questionFr": "Que veut dire « Kulungile » ?",
        "correctAnswer": "It is fine, OK",
        "options": [
          "I am going",
          "Goodbye (from the one leaving)",
          "Goodbye (to many leaving)",
          "It is fine, OK"
        ],
        "correctAnswerFr": "C'est bon, d'accord",
        "optionsFr": [
          "Je m'en vais",
          "Au revoir (dit par celui qui part)",
          "Au revoir (à plusieurs qui partent)",
          "C'est bon, d'accord"
        ],
        "explain": "\"Kulungile\" = It is fine, OK.",
        "explainFr": "« Kulungile » = C'est bon, d'accord."
      },
      {
        "id": "zu-s1c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Ngiyahamba\" mean?",
        "questionFr": "Que veut dire « Ngiyahamba » ?",
        "correctAnswer": "I am going",
        "options": [
          "Goodbye (to many leaving)",
          "I am going",
          "Goodbye (to the one leaving)",
          "Goodbye (from the one leaving)"
        ],
        "correctAnswerFr": "Je m'en vais",
        "optionsFr": [
          "Au revoir (à plusieurs qui partent)",
          "Je m'en vais",
          "Au revoir (à celui qui part)",
          "Au revoir (dit par celui qui part)"
        ],
        "explain": "\"Ngiyahamba\" = I am going.",
        "explainFr": "« Ngiyahamba » = Je m'en vais."
      },
      {
        "id": "zu-s1c3-q9",
        "type": "type-answer",
        "question": "You leave a group of friends. Say goodbye to them all.",
        "questionFr": "Tu quittes un groupe d'amis. Dis-leur au revoir à tous.",
        "correctAnswer": "Salani kahle"
      },
      {
        "id": "zu-s1c3-q10",
        "type": "type-answer",
        "question": "Type \"Goodbye (leaving many)\" in Zulu",
        "questionFr": "Écris « Au revoir (en quittant plusieurs) » en zoulou",
        "correctAnswer": "Salani kahle",
        "explain": "\"Salani kahle\" = Goodbye (leaving many).",
        "explainFr": "« Salani kahle » = Au revoir (en quittant plusieurs)."
      },
      {
        "id": "zu-s1c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (to the one leaving)\" in Zulu?",
        "questionFr": "Comment dit-on « Au revoir (à celui qui part) » en zoulou ?",
        "correctAnswer": "Hamba kahle",
        "options": [
          "Ngiyahamba",
          "Sala kahle",
          "Hambani kahle",
          "Hamba kahle"
        ],
        "explain": "\"Hamba kahle\" = go well: said by the person who STAYS.",
        "explainFr": "« Hamba kahle » = va bien : dit par celui qui RESTE."
      },
      {
        "id": "zu-s1c3-q12",
        "type": "multiple-choice",
        "question": "Sipho says \"Ngiyahamba.\" What is he telling you?",
        "questionFr": "Sipho dit « Ngiyahamba. » Que te dit-il ?",
        "correctAnswer": "He is going",
        "options": [
          "He is going",
          "He is hungry",
          "He is sorry",
          "He is tired"
        ],
        "correctAnswerFr": "Il s'en va",
        "optionsFr": [
          "Il s'en va",
          "Il a faim",
          "Il est désolé",
          "Il est fatigué"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ngiyahamba. Sala kahle!",
          "wave": true,
          "reply": "Hamba kahle!"
        }
      },
      {
        "id": "zu-s1c3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"I am going\" in Zulu?",
        "questionFr": "Comment dit-on « Je m'en vais » en zoulou ?",
        "correctAnswer": "Ngiyahamba",
        "options": [
          "Ngiyahamba",
          "Salani kahle",
          "Hamba kahle",
          "Sala kahle"
        ],
        "explain": "\"Ngiyahamba\" = I am going.",
        "explainFr": "« Ngiyahamba » = Je m'en vais."
      },
      {
        "id": "zu-s1c3-q14",
        "type": "type-answer",
        "question": "Type \"Goodbye (from the one leaving)\" in Zulu",
        "questionFr": "Écris « Au revoir (dit par celui qui part) » en zoulou",
        "correctAnswer": "Sala kahle",
        "explain": "\"Sala kahle\" = stay well: said by the person who LEAVES.",
        "explainFr": "« Sala kahle » = reste bien : dit par celui qui PART."
      },
      {
        "id": "zu-s1c3-q15",
        "type": "type-answer",
        "question": "Type \"Goodbye (to the one leaving)\" in Zulu",
        "questionFr": "Écris « Au revoir (à celui qui part) » en zoulou",
        "correctAnswer": "Hamba kahle",
        "explain": "\"Hamba kahle\" = go well: said by the person who STAYS.",
        "explainFr": "« Hamba kahle » = va bien : dit par celui qui RESTE."
      },
      {
        "id": "zu-s1c3-q16",
        "type": "multiple-choice",
        "question": "Your guests are all leaving. What do you say?",
        "questionFr": "Tous tes invités partent. Que dis-tu ?",
        "correctAnswer": "Hambani kahle",
        "options": [
          "Hambani kahle",
          "Salani kahle",
          "Sawubona",
          "Wozani"
        ]
      },
      {
        "id": "zu-s1c3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (leaving many)\" in Zulu?",
        "questionFr": "Comment dit-on « Au revoir (en quittant plusieurs) » en zoulou ?",
        "correctAnswer": "Salani kahle",
        "options": [
          "Sala kahle",
          "Salani kahle",
          "Kulungile",
          "Hamba kahle"
        ],
        "explain": "\"Salani kahle\" = Goodbye (leaving many).",
        "explainFr": "« Salani kahle » = Au revoir (en quittant plusieurs)."
      },
      {
        "id": "zu-s1c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (from the one leaving)\" in Zulu?",
        "questionFr": "Comment dit-on « Au revoir (dit par celui qui part) » en zoulou ?",
        "correctAnswer": "Sala kahle",
        "options": [
          "Hamba kahle",
          "Kulungile",
          "Ngiyahamba",
          "Sala kahle"
        ],
        "explain": "\"Sala kahle\" = stay well: said by the person who LEAVES.",
        "explainFr": "« Sala kahle » = reste bien : dit par celui qui PART."
      },
      {
        "id": "zu-s1c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (to many leaving)\" in Zulu?",
        "questionFr": "Comment dit-on « Au revoir (à plusieurs qui partent) » en zoulou ?",
        "correctAnswer": "Hambani kahle",
        "options": [
          "Sala kahle",
          "Hambani kahle",
          "Kulungile",
          "Ngiyahamba"
        ],
        "explain": "\"Hambani kahle\" = Goodbye (to many leaving).",
        "explainFr": "« Hambani kahle » = Au revoir (à plusieurs qui partent)."
      },
      {
        "id": "zu-s1c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is fine, OK\" in Zulu?",
        "questionFr": "Comment dit-on « C'est bon, d'accord » en zoulou ?",
        "correctAnswer": "Kulungile",
        "options": [
          "Hambani kahle",
          "Kulungile",
          "Hamba kahle",
          "Salani kahle"
        ],
        "explain": "\"Kulungile\" = It is fine, OK.",
        "explainFr": "« Kulungile » = C'est bon, d'accord."
      }
    ]
  },
  {
    "id": "zu-s1c-4",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Uxolo: sorry, and both hands",
    "titleFr": "Uxolo : pardon, et les deux mains",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1c4-q1",
        "type": "multiple-choice",
        "question": "Sipho falls and hurts his knee. What do you say?",
        "questionFr": "Sipho tombe et se fait mal au genou. Que dis-tu ?",
        "correctAnswer": "Uxolo",
        "options": [
          "Uxolo",
          "Ngiyabonga",
          "Sawubona",
          "Kulungile"
        ],
        "explain": "\"Uxolo\" = sorry: for his pain, or for something you did.",
        "explainFr": "« Uxolo » = pardon, désolé : pour sa douleur, ou pour ce que tu as fait.",
        "talk": {
          "who": "ugo",
          "line": "Hhayi! Idolo lami!",
          "reply": "Ngiyabonga!"
        }
      },
      {
        "id": "zu-s1c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Uxolo\" mean?",
        "questionFr": "Que veut dire « Uxolo » ?",
        "correctAnswer": "Sorry, excuse me",
        "options": [
          "How is it at home?",
          "Respect",
          "With both hands",
          "Sorry, excuse me"
        ],
        "correctAnswerFr": "Pardon, excuse-moi",
        "optionsFr": [
          "Comment ça va à la maison ?",
          "Respecter",
          "Avec les deux mains",
          "Pardon, excuse-moi"
        ],
        "explain": "\"Uxolo\" = sorry, excuse me; it also means \"peace\".",
        "explainFr": "« Uxolo » = pardon, excuse-moi ; ça veut aussi dire « paix »."
      },
      {
        "id": "zu-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Ngiyaxolisa\" mean?",
        "questionFr": "Que veut dire « Ngiyaxolisa » ?",
        "correctAnswer": "I apologise",
        "options": [
          "With both hands",
          "I apologise",
          "Parents",
          "Respect"
        ],
        "correctAnswerFr": "Je m'excuse",
        "optionsFr": [
          "Avec les deux mains",
          "Je m'excuse",
          "Parents",
          "Respecter"
        ],
        "explain": "\"Ngiyaxolisa\" = I apologise: a fuller sorry.",
        "explainFr": "« Ngiyaxolisa » = je m'excuse : un pardon plus fort."
      },
      {
        "id": "zu-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Kunjani ekhaya?\" mean?",
        "questionFr": "Que veut dire « Kunjani ekhaya? » ?",
        "correctAnswer": "How is it at home?",
        "options": [
          "I apologise",
          "How is it at home?",
          "Parents",
          "Sorry, excuse me"
        ],
        "correctAnswerFr": "Comment ça va à la maison ?",
        "optionsFr": [
          "Je m'excuse",
          "Comment ça va à la maison ?",
          "Parents",
          "Pardon, excuse-moi"
        ],
        "explain": "\"Kunjani ekhaya?\" = How is it at home?",
        "explainFr": "« Kunjani ekhaya? » = Comment ça va à la maison ?"
      },
      {
        "id": "zu-s1c4-q5",
        "type": "multiple-choice",
        "question": "You broke Mama's cup. What do you say?",
        "questionFr": "Tu as cassé la tasse de Maman. Que dis-tu ?",
        "correctAnswer": "Ngiyaxolisa, Mama",
        "options": [
          "Ngiyaxolisa, Mama",
          "Sawubona, Mama",
          "Lala kahle, Mama",
          "Hamba kahle, Mama"
        ]
      },
      {
        "id": "zu-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Abazali\" mean?",
        "questionFr": "Que veut dire « Abazali » ?",
        "correctAnswer": "Parents",
        "options": [
          "Sorry, excuse me",
          "Parents",
          "Respect",
          "How is it at home?"
        ],
        "correctAnswerFr": "Parents",
        "optionsFr": [
          "Pardon, excuse-moi",
          "Parents",
          "Respecter",
          "Comment ça va à la maison ?"
        ],
        "explain": "\"Abazali\" = Parents.",
        "explainFr": "« Abazali » = Parents."
      },
      {
        "id": "zu-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ngezandla zombili\" mean?",
        "questionFr": "Que veut dire « Ngezandla zombili » ?",
        "correctAnswer": "With both hands",
        "options": [
          "How is it at home?",
          "Respect",
          "With both hands",
          "Sorry, excuse me"
        ],
        "correctAnswerFr": "Avec les deux mains",
        "optionsFr": [
          "Comment ça va à la maison ?",
          "Respecter",
          "Avec les deux mains",
          "Pardon, excuse-moi"
        ],
        "explain": "\"Ngezandla zombili\" = with both hands: how you give and take things from an elder.",
        "explainFr": "« Ngezandla zombili » = avec les deux mains : on donne et on reçoit ainsi d'un ancien."
      },
      {
        "id": "zu-s1c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Hlonipha\" mean?",
        "questionFr": "Que veut dire « Hlonipha » ?",
        "correctAnswer": "Respect",
        "options": [
          "Respect",
          "I apologise",
          "Parents",
          "With both hands"
        ],
        "correctAnswerFr": "Respecter",
        "optionsFr": [
          "Respecter",
          "Je m'excuse",
          "Parents",
          "Avec les deux mains"
        ],
        "explain": "\"Hlonipha\" = Respect.",
        "explainFr": "« Hlonipha » = Respecter."
      },
      {
        "id": "zu-s1c4-q9",
        "type": "multiple-choice",
        "question": "Nomsa asks \"Kunjani ekhaya?\" What does she want to know?",
        "questionFr": "Nomsa demande « Kunjani ekhaya ? » Que veut-elle savoir ?",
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
          "line": "Kunjani ekhaya?",
          "reply": "Kuhle!"
        }
      },
      {
        "id": "zu-s1c4-q10",
        "type": "type-answer",
        "question": "Type \"I apologise\" in Zulu",
        "questionFr": "Écris « Je m'excuse » en zoulou",
        "correctAnswer": "Ngiyaxolisa",
        "explain": "\"Ngiyaxolisa\" = I apologise: a fuller sorry.",
        "explainFr": "« Ngiyaxolisa » = je m'excuse : un pardon plus fort."
      },
      {
        "id": "zu-s1c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"With both hands\" in Zulu?",
        "questionFr": "Comment dit-on « Avec les deux mains » en zoulou ?",
        "correctAnswer": "Ngezandla zombili",
        "options": [
          "Ngezandla zombili",
          "Kunjani ekhaya?",
          "Ngiyaxolisa",
          "Hlonipha"
        ],
        "explain": "\"Ngezandla zombili\" = with both hands: how you give and take things from an elder.",
        "explainFr": "« Ngezandla zombili » = avec les deux mains : on donne et on reçoit ainsi d'un ancien."
      },
      {
        "id": "zu-s1c4-q12",
        "type": "type-answer",
        "question": "Type \"How is it at home?\" in Zulu",
        "questionFr": "Écris « Comment ça va à la maison ? » en zoulou",
        "correctAnswer": "Kunjani ekhaya",
        "explain": "\"Kunjani ekhaya?\" = How is it at home?",
        "explainFr": "« Kunjani ekhaya? » = Comment ça va à la maison ?"
      },
      {
        "id": "zu-s1c4-q13",
        "type": "multiple-choice",
        "question": "Mkhulu hands you a cup of tea. How do you take it?",
        "questionFr": "Mkhulu te tend une tasse de thé. Comment la prends-tu ?",
        "correctAnswer": "With both hands",
        "options": [
          "With both hands",
          "With one finger",
          "Without looking",
          "From far away"
        ],
        "correctAnswerFr": "Avec les deux mains",
        "optionsFr": [
          "Avec les deux mains",
          "Avec un doigt",
          "Sans regarder",
          "De loin"
        ],
        "explain": "\"Ngezandla zombili\" = with both hands: it shows respect (hlonipha).",
        "explainFr": "« Ngezandla zombili » = avec les deux mains : c'est le respect (hlonipha)."
      },
      {
        "id": "zu-s1c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry, excuse me\" in Zulu?",
        "questionFr": "Comment dit-on « Pardon, excuse-moi » en zoulou ?",
        "correctAnswer": "Uxolo",
        "options": [
          "Ngezandla zombili",
          "Ngiyaxolisa",
          "Uxolo",
          "Kunjani ekhaya?"
        ],
        "explain": "\"Uxolo\" = sorry, excuse me; it also means \"peace\".",
        "explainFr": "« Uxolo » = pardon, excuse-moi ; ça veut aussi dire « paix »."
      },
      {
        "id": "zu-s1c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How is it at home?\" in Zulu?",
        "questionFr": "Comment dit-on « Comment ça va à la maison ? » en zoulou ?",
        "correctAnswer": "Kunjani ekhaya?",
        "options": [
          "Kunjani ekhaya?",
          "Hlonipha",
          "Ngezandla zombili",
          "Abazali"
        ],
        "explain": "\"Kunjani ekhaya?\" = How is it at home?",
        "explainFr": "« Kunjani ekhaya? » = Comment ça va à la maison ?"
      },
      {
        "id": "zu-s1c4-q16",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Yisa amanzi kuMama.\"",
        "questionFr": "Fais ce que dit Nomsa : « Yisa amanzi kuMama. »",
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
        "explain": "\"Yisa ... kuMama\" = take ... to Mother.",
        "explainFr": "« Yisa ... kuMama » = apporte ... à Maman.",
        "act": {
          "scene": "obi",
          "line": "Yisa amanzi kuMama.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-s1c4-q17",
        "type": "type-answer",
        "question": "Type \"Sorry, excuse me\" in Zulu",
        "questionFr": "Écris « Pardon, excuse-moi » en zoulou",
        "correctAnswer": "Uxolo",
        "explain": "\"Uxolo\" = sorry, excuse me; it also means \"peace\".",
        "explainFr": "« Uxolo » = pardon, excuse-moi ; ça veut aussi dire « paix »."
      },
      {
        "id": "zu-s1c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Respect\" in Zulu?",
        "questionFr": "Comment dit-on « Respecter » en zoulou ?",
        "correctAnswer": "Hlonipha",
        "options": [
          "Uxolo",
          "Hlonipha",
          "Abazali",
          "Ngezandla zombili"
        ],
        "explain": "\"Hlonipha\" = Respect.",
        "explainFr": "« Hlonipha » = Respecter."
      },
      {
        "id": "zu-s1c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Parents\" in Zulu?",
        "questionFr": "Comment dit-on « Parents » en zoulou ?",
        "correctAnswer": "Abazali",
        "options": [
          "Abazali",
          "Hlonipha",
          "Uxolo",
          "Ngiyaxolisa"
        ],
        "explain": "\"Abazali\" = Parents.",
        "explainFr": "« Abazali » = Parents."
      },
      {
        "id": "zu-s1c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I apologise\" in Zulu?",
        "questionFr": "Comment dit-on « Je m'excuse » en zoulou ?",
        "correctAnswer": "Ngiyaxolisa",
        "options": [
          "Kunjani ekhaya?",
          "Ngiyaxolisa",
          "Uxolo",
          "Abazali"
        ],
        "explain": "\"Ngiyaxolisa\" = I apologise: a fuller sorry.",
        "explainFr": "« Ngiyaxolisa » = je m'excuse : un pardon plus fort."
      }
    ]
  },
  {
    "id": "zu-s1c-5",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1c5-q1",
        "type": "multiple-choice",
        "question": "What does \"Ngezandla zombili\" mean?",
        "questionFr": "Que veut dire « Ngezandla zombili » ?",
        "correctAnswer": "With both hands",
        "options": [
          "How is it at home?",
          "Respect",
          "With both hands",
          "Sorry, excuse me"
        ],
        "correctAnswerFr": "Avec les deux mains",
        "optionsFr": [
          "Comment ça va à la maison ?",
          "Respecter",
          "Avec les deux mains",
          "Pardon, excuse-moi"
        ],
        "explain": "\"Ngezandla zombili\" = with both hands: how you give and take things from an elder.",
        "explainFr": "« Ngezandla zombili » = avec les deux mains : on donne et on reçoit ainsi d'un ancien."
      },
      {
        "id": "zu-s1c5-q2",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Woza lapha, mntanami.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Woza lapha, mntanami. »",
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
          "line": "Woza lapha, mntanami.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"I apologise\" in Zulu?",
        "questionFr": "Comment dit-on « Je m'excuse » en zoulou ?",
        "correctAnswer": "Ngiyaxolisa",
        "options": [
          "Kunjani ekhaya?",
          "Ngiyaxolisa",
          "Uxolo",
          "Abazali"
        ],
        "explain": "\"Ngiyaxolisa\" = I apologise: a fuller sorry.",
        "explainFr": "« Ngiyaxolisa » = je m'excuse : un pardon plus fort."
      },
      {
        "id": "zu-s1c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Kunjani ekhaya?\" mean?",
        "questionFr": "Que veut dire « Kunjani ekhaya? » ?",
        "correctAnswer": "How is it at home?",
        "options": [
          "I apologise",
          "How is it at home?",
          "Parents",
          "Sorry, excuse me"
        ],
        "correctAnswerFr": "Comment ça va à la maison ?",
        "optionsFr": [
          "Je m'excuse",
          "Comment ça va à la maison ?",
          "Parents",
          "Pardon, excuse-moi"
        ],
        "explain": "\"Kunjani ekhaya?\" = How is it at home?",
        "explainFr": "« Kunjani ekhaya? » = Comment ça va à la maison ?"
      },
      {
        "id": "zu-s1c5-q5",
        "type": "multiple-choice",
        "question": "What does \"Abangane\" mean?",
        "questionFr": "Que veut dire « Abangane » ?",
        "correctAnswer": "Friends",
        "options": [
          "Friends",
          "We are well",
          "We thank you",
          "Come (to many)"
        ],
        "correctAnswerFr": "Amis",
        "optionsFr": [
          "Amis",
          "Nous allons bien",
          "Nous vous remercions",
          "Venez"
        ],
        "explain": "\"Abangane\" = Friends.",
        "explainFr": "« Abangane » = Amis."
      },
      {
        "id": "zu-s1c5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (leaving many)\" in Zulu?",
        "questionFr": "Comment dit-on « Au revoir (en quittant plusieurs) » en zoulou ?",
        "correctAnswer": "Salani kahle",
        "options": [
          "Sala kahle",
          "Salani kahle",
          "Kulungile",
          "Hamba kahle"
        ],
        "explain": "\"Salani kahle\" = Goodbye (leaving many).",
        "explainFr": "« Salani kahle » = Au revoir (en quittant plusieurs)."
      },
      {
        "id": "zu-s1c5-q7",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Hlala phansi, mntanami.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Hlala phansi, mntanami. »",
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
        "explain": "The elder tells you to sit down.",
        "explainFr": "L'ancien te dit de t'asseoir.",
        "act": {
          "scene": "obi",
          "line": "Hlala phansi, mntanami.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1c5-q8",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Yisa amanzi kuMama.\"",
        "questionFr": "Fais ce que dit Nomsa : « Yisa amanzi kuMama. »",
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
        "explain": "\"Yisa ... kuMama\" = take ... to Mother.",
        "explainFr": "« Yisa ... kuMama » = apporte ... à Maman.",
        "act": {
          "scene": "obi",
          "line": "Yisa amanzi kuMama.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-s1c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Father, sir\" in Zulu?",
        "questionFr": "Comment dit-on « Père, monsieur » en zoulou ?",
        "correctAnswer": "Baba",
        "options": [
          "Baba",
          "Mkhulu",
          "Mntanami",
          "Sanibonani"
        ],
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "zu-s1c5-q10",
        "type": "multiple-choice",
        "question": "What does \"Mntanami\" mean?",
        "questionFr": "Que veut dire « Mntanami » ?",
        "correctAnswer": "My child",
        "options": [
          "Father, sir",
          "Mother, madam",
          "My child",
          "Grandmother"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Père, monsieur",
          "Mère, madame",
          "Mon enfant",
          "Grand-mère"
        ],
        "explain": "\"Mntanami\" = My child.",
        "explainFr": "« Mntanami » = Mon enfant."
      },
      {
        "id": "zu-s1c5-q11",
        "type": "multiple-choice",
        "question": "What does \"Hambani kahle\" mean?",
        "questionFr": "Que veut dire « Hambani kahle » ?",
        "correctAnswer": "Goodbye (to many leaving)",
        "options": [
          "Goodbye (to many leaving)",
          "It is fine, OK",
          "Goodbye (leaving many)",
          "Goodbye (to the one leaving)"
        ],
        "correctAnswerFr": "Au revoir (à plusieurs qui partent)",
        "optionsFr": [
          "Au revoir (à plusieurs qui partent)",
          "C'est bon, d'accord",
          "Au revoir (en quittant plusieurs)",
          "Au revoir (à celui qui part)"
        ],
        "explain": "\"Hambani kahle\" = Goodbye (to many leaving).",
        "explainFr": "« Hambani kahle » = Au revoir (à plusieurs qui partent)."
      },
      {
        "id": "zu-s1c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"We are well\" in Zulu?",
        "questionFr": "Comment dit-on « Nous allons bien » en zoulou ?",
        "correctAnswer": "Siyaphila",
        "options": [
          "Siyaphila",
          "Ninjani?",
          "Abangane",
          "Siyabonga"
        ],
        "explain": "\"Si-ya-phila\" = we are well: the group's answer.",
        "explainFr": "« Siyaphila » = nous allons bien : la réponse du groupe."
      },
      {
        "id": "zu-s1c5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"It is fine, OK\" in Zulu?",
        "questionFr": "Comment dit-on « C'est bon, d'accord » en zoulou ?",
        "correctAnswer": "Kulungile",
        "options": [
          "Hambani kahle",
          "Kulungile",
          "Hamba kahle",
          "Salani kahle"
        ],
        "explain": "\"Kulungile\" = It is fine, OK.",
        "explainFr": "« Kulungile » = C'est bon, d'accord."
      },
      {
        "id": "zu-s1c5-q14",
        "type": "multiple-choice",
        "question": "What does \"Uxolo\" mean?",
        "questionFr": "Que veut dire « Uxolo » ?",
        "correctAnswer": "Sorry, excuse me",
        "options": [
          "How is it at home?",
          "Respect",
          "With both hands",
          "Sorry, excuse me"
        ],
        "correctAnswerFr": "Pardon, excuse-moi",
        "optionsFr": [
          "Comment ça va à la maison ?",
          "Respecter",
          "Avec les deux mains",
          "Pardon, excuse-moi"
        ],
        "explain": "\"Uxolo\" = sorry, excuse me; it also means \"peace\".",
        "explainFr": "« Uxolo » = pardon, excuse-moi ; ça veut aussi dire « paix »."
      },
      {
        "id": "zu-s1c5-q15",
        "type": "type-answer",
        "question": "Type \"We are well\" in Zulu",
        "questionFr": "Écris « Nous allons bien » en zoulou",
        "correctAnswer": "Siyaphila",
        "explain": "\"Si-ya-phila\" = we are well: the group's answer.",
        "explainFr": "« Siyaphila » = nous allons bien : la réponse du groupe."
      },
      {
        "id": "zu-s1c5-q16",
        "type": "type-answer",
        "question": "Answer Nomsa for the whole group: we are well.",
        "questionFr": "Réponds à Nomsa pour tout le groupe : nous allons bien.",
        "correctAnswer": "Siyaphila"
      },
      {
        "id": "zu-s1c5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Zulu?",
        "questionFr": "Comment dit-on « Mon enfant » en zoulou ?",
        "correctAnswer": "Mntanami",
        "options": [
          "Gogo",
          "Baba",
          "Mama",
          "Mntanami"
        ],
        "explain": "\"Mntanami\" = My child.",
        "explainFr": "« Mntanami » = Mon enfant."
      },
      {
        "id": "zu-s1c5-q18",
        "type": "type-answer",
        "question": "Type \"Goodbye (from the one leaving)\" in Zulu",
        "questionFr": "Écris « Au revoir (dit par celui qui part) » en zoulou",
        "correctAnswer": "Sala kahle",
        "explain": "\"Sala kahle\" = stay well: said by the person who LEAVES.",
        "explainFr": "« Sala kahle » = reste bien : dit par celui qui PART."
      },
      {
        "id": "zu-s1c5-q19",
        "type": "multiple-choice",
        "question": "What does \"Baba\" mean?",
        "questionFr": "Que veut dire « Baba » ?",
        "correctAnswer": "Father, sir",
        "options": [
          "Hello (to many, or to an elder)",
          "Father, sir",
          "My child",
          "Mother, madam"
        ],
        "correctAnswerFr": "Père, monsieur",
        "optionsFr": [
          "Bonjour (à plusieurs, ou à un ancien)",
          "Père, monsieur",
          "Mon enfant",
          "Mère, madame"
        ],
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "zu-s1c5-q20",
        "type": "multiple-choice",
        "question": "What does \"Ngiyahamba\" mean?",
        "questionFr": "Que veut dire « Ngiyahamba » ?",
        "correctAnswer": "I am going",
        "options": [
          "Goodbye (to many leaving)",
          "I am going",
          "Goodbye (to the one leaving)",
          "Goodbye (from the one leaving)"
        ],
        "correctAnswerFr": "Je m'en vais",
        "optionsFr": [
          "Au revoir (à plusieurs qui partent)",
          "Je m'en vais",
          "Au revoir (à celui qui part)",
          "Au revoir (dit par celui qui part)"
        ],
        "explain": "\"Ngiyahamba\" = I am going.",
        "explainFr": "« Ngiyahamba » = Je m'en vais."
      }
    ]
  },
  {
    "id": "zu-s1c-6",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ekhaya! A visit to Mkhulu",
    "titleFr": "Ekhaya ! Une visite chez Mkhulu",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1c6-q1",
        "type": "multiple-choice",
        "question": "A visit to Mkhulu Ndlovu. You reach his gate. What do you call out?",
        "questionFr": "Une visite chez Mkhulu Ndlovu. Tu arrives à son portail. Que cries-tu ?",
        "correctAnswer": "Ekhaya!",
        "options": [
          "Ekhaya!",
          "Sala kahle!",
          "Lala kahle!",
          "Cha!"
        ],
        "explain": "\"Ekhaya!\" (= home!) is called at the gate to say a visitor is here. The answer from inside: \"Ngena!\" = come in.",
        "explainFr": "« Ekhaya ! » (= maison !) se crie au portail pour annoncer une visite. On répond de l'intérieur : « Ngena ! » = entre.",
        "talk": {
          "who": "elder",
          "line": "Ngena!",
          "wave": true
        }
      },
      {
        "id": "zu-s1c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"My child\" in Zulu?",
        "questionFr": "Comment dit-on « Mon enfant » en zoulou ?",
        "correctAnswer": "Mntanami",
        "options": [
          "Gogo",
          "Baba",
          "Mama",
          "Mntanami"
        ],
        "explain": "\"Mntanami\" = My child.",
        "explainFr": "« Mntanami » = Mon enfant."
      },
      {
        "id": "zu-s1c6-q3",
        "type": "type-answer",
        "question": "Type \"We thank you\" in Zulu",
        "questionFr": "Écris « Nous vous remercions » en zoulou",
        "correctAnswer": "Siyabonga",
        "explain": "\"Siyabonga\" = We thank you.",
        "explainFr": "« Siyabonga » = Nous vous remercions."
      },
      {
        "id": "zu-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Woza lapha, mntanami.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Woza lapha, mntanami. »",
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
          "line": "Woza lapha, mntanami.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Come (to many)\" in Zulu?",
        "questionFr": "Comment dit-on « Venez » en zoulou ?",
        "correctAnswer": "Wozani",
        "options": [
          "Siyaphila",
          "Abangane",
          "Ninjani?",
          "Wozani"
        ],
        "explain": "\"-ni\" at the end = to many: woza -> wozani.",
        "explainFr": "« -ni » à la fin = à plusieurs : woza -> wozani."
      },
      {
        "id": "zu-s1c6-q6",
        "type": "type-answer",
        "question": "Type \"Father, sir\" in Zulu",
        "questionFr": "Écris « Père, monsieur » en zoulou",
        "correctAnswer": "Baba",
        "explain": "\"Baba\" = Father, sir.",
        "explainFr": "« Baba » = Père, monsieur."
      },
      {
        "id": "zu-s1c6-q7",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Hlala phansi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Hlala phansi. »",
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
          "line": "Hlala phansi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1c6-q8",
        "type": "type-answer",
        "question": "Type \"I apologise\" in Zulu",
        "questionFr": "Écris « Je m'excuse » en zoulou",
        "correctAnswer": "Ngiyaxolisa",
        "explain": "\"Ngiyaxolisa\" = I apologise: a fuller sorry.",
        "explainFr": "« Ngiyaxolisa » = je m'excuse : un pardon plus fort."
      },
      {
        "id": "zu-s1c6-q9",
        "type": "multiple-choice",
        "question": "What does \"Abangane\" mean?",
        "questionFr": "Que veut dire « Abangane » ?",
        "correctAnswer": "Friends",
        "options": [
          "Friends",
          "We are well",
          "We thank you",
          "Come (to many)"
        ],
        "correctAnswerFr": "Amis",
        "optionsFr": [
          "Amis",
          "Nous allons bien",
          "Nous vous remercions",
          "Venez"
        ],
        "explain": "\"Abangane\" = Friends.",
        "explainFr": "« Abangane » = Amis."
      },
      {
        "id": "zu-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Ngicela ulethe isitsha kuMkhulu.\"",
        "questionFr": "Fais ce que dit Nomsa : « Ngicela ulethe isitsha kuMkhulu. »",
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
        "explain": "A dish for the elder: welcome and respect.",
        "explainFr": "Un plat pour l'ancien : accueil et respect.",
        "act": {
          "scene": "obi",
          "line": "Ngicela ulethe isitsha kuMkhulu.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-s1c6-q11",
        "type": "multiple-choice",
        "question": "What does \"Mntanami\" mean?",
        "questionFr": "Que veut dire « Mntanami » ?",
        "correctAnswer": "My child",
        "options": [
          "Father, sir",
          "Mother, madam",
          "My child",
          "Grandmother"
        ],
        "correctAnswerFr": "Mon enfant",
        "optionsFr": [
          "Père, monsieur",
          "Mère, madame",
          "Mon enfant",
          "Grand-mère"
        ],
        "explain": "\"Mntanami\" = My child.",
        "explainFr": "« Mntanami » = Mon enfant."
      },
      {
        "id": "zu-s1c6-q12",
        "type": "multiple-choice",
        "question": "What does \"Abazali\" mean?",
        "questionFr": "Que veut dire « Abazali » ?",
        "correctAnswer": "Parents",
        "options": [
          "Sorry, excuse me",
          "Parents",
          "Respect",
          "How is it at home?"
        ],
        "correctAnswerFr": "Parents",
        "optionsFr": [
          "Pardon, excuse-moi",
          "Parents",
          "Respecter",
          "Comment ça va à la maison ?"
        ],
        "explain": "\"Abazali\" = Parents.",
        "explainFr": "« Abazali » = Parents."
      },
      {
        "id": "zu-s1c6-q13",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Letha amanzi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Letha amanzi. »",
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
          "line": "Letha amanzi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1c6-q14",
        "type": "multiple-choice",
        "question": "What does \"Kulungile\" mean?",
        "questionFr": "Que veut dire « Kulungile » ?",
        "correctAnswer": "It is fine, OK",
        "options": [
          "I am going",
          "Goodbye (from the one leaving)",
          "Goodbye (to many leaving)",
          "It is fine, OK"
        ],
        "correctAnswerFr": "C'est bon, d'accord",
        "optionsFr": [
          "Je m'en vais",
          "Au revoir (dit par celui qui part)",
          "Au revoir (à plusieurs qui partent)",
          "C'est bon, d'accord"
        ],
        "explain": "\"Kulungile\" = It is fine, OK.",
        "explainFr": "« Kulungile » = C'est bon, d'accord."
      },
      {
        "id": "zu-s1c6-q15",
        "type": "type-answer",
        "question": "Type \"How are you all?\" in Zulu",
        "questionFr": "Écris « Comment allez-vous ? » en zoulou",
        "correctAnswer": "Ninjani",
        "explain": "\"Ninjani?\" = how are you (many)? \"Ni-\" = you, many.",
        "explainFr": "« Ninjani ? » = comment allez-vous ?"
      },
      {
        "id": "zu-s1c6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Parents\" in Zulu?",
        "questionFr": "Comment dit-on « Parents » en zoulou ?",
        "correctAnswer": "Abazali",
        "options": [
          "Abazali",
          "Hlonipha",
          "Uxolo",
          "Ngiyaxolisa"
        ],
        "explain": "\"Abazali\" = Parents.",
        "explainFr": "« Abazali » = Parents."
      },
      {
        "id": "zu-s1c6-q17",
        "type": "multiple-choice",
        "question": "Time to go. What do you say to the elder?",
        "questionFr": "C'est l'heure de partir. Que dis-tu à l'ancien ?",
        "correctAnswer": "Sala kahle, Mkhulu",
        "options": [
          "Sala kahle, Mkhulu",
          "Hamba kahle, Mkhulu",
          "Wozani",
          "Ekhaya"
        ],
        "talk": {
          "who": "elder",
          "line": "Hamba kahle, mntanami.",
          "wave": true
        }
      },
      {
        "id": "zu-s1c6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (to the one leaving)\" in Zulu?",
        "questionFr": "Comment dit-on « Au revoir (à celui qui part) » en zoulou ?",
        "correctAnswer": "Hamba kahle",
        "options": [
          "Ngiyahamba",
          "Sala kahle",
          "Hambani kahle",
          "Hamba kahle"
        ],
        "explain": "\"Hamba kahle\" = go well: said by the person who STAYS.",
        "explainFr": "« Hamba kahle » = va bien : dit par celui qui RESTE."
      },
      {
        "id": "zu-s1c6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (leaving many)\" in Zulu?",
        "questionFr": "Comment dit-on « Au revoir (en quittant plusieurs) » en zoulou ?",
        "correctAnswer": "Salani kahle",
        "options": [
          "Sala kahle",
          "Salani kahle",
          "Kulungile",
          "Hamba kahle"
        ],
        "explain": "\"Salani kahle\" = Goodbye (leaving many).",
        "explainFr": "« Salani kahle » = Au revoir (en quittant plusieurs)."
      },
      {
        "id": "zu-s1c6-q20",
        "type": "type-answer",
        "question": "Type \"Sorry, excuse me\" in Zulu",
        "questionFr": "Écris « Pardon, excuse-moi » en zoulou",
        "correctAnswer": "Uxolo",
        "explain": "\"Uxolo\" = sorry, excuse me; it also means \"peace\".",
        "explainFr": "« Uxolo » = pardon, excuse-moi ; ça veut aussi dire « paix »."
      }
    ]
  },
  {
    "id": "zu-s1c-7",
    "stageId": "zulu-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Isivivinyo senhlonipho: the elder's respect test",
    "titleFr": "Isivivinyo senhlonipho : l'épreuve du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-s1c7-q1",
        "type": "multiple-choice",
        "question": "The elder's respect test. He offers you a plate of food. What do you do?",
        "questionFr": "L'épreuve du respect. L'ancien t'offre une assiette. Que fais-tu ?",
        "correctAnswer": "Take it with both hands and say Ngiyabonga",
        "options": [
          "Take it with both hands and say Ngiyabonga",
          "Take it with one hand, saying nothing",
          "Say Sala kahle and leave",
          "Say Cha"
        ],
        "correctAnswerFr": "La prendre avec les deux mains et dire Ngiyabonga",
        "optionsFr": [
          "La prendre avec les deux mains et dire Ngiyabonga",
          "La prendre d'une main sans rien dire",
          "Dire Sala kahle et partir",
          "Dire Cha"
        ],
        "talk": {
          "who": "elder",
          "line": "Nanti, mntanami.",
          "wave": true,
          "reply": "Ngiyabonga, Mkhulu!"
        }
      },
      {
        "id": "zu-s1c7-m1",
        "type": "multiple-choice",
        "question": "What does \"Abazali\" mean?",
        "questionFr": "Que veut dire « Abazali » ?",
        "correctAnswer": "Parents",
        "options": [
          "Sorry, excuse me",
          "Parents",
          "Respect",
          "How is it at home?"
        ],
        "correctAnswerFr": "Parents",
        "optionsFr": [
          "Pardon, excuse-moi",
          "Parents",
          "Respecter",
          "Comment ça va à la maison ?"
        ],
        "explain": "\"Abazali\" = Parents.",
        "explainFr": "« Abazali » = Parents."
      },
      {
        "id": "zu-s1c7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (leaving many)\" in Zulu?",
        "questionFr": "Comment dit-on « Au revoir (en quittant plusieurs) » en zoulou ?",
        "correctAnswer": "Salani kahle",
        "options": [
          "Sala kahle",
          "Salani kahle",
          "Kulungile",
          "Hamba kahle"
        ],
        "explain": "\"Salani kahle\" = Goodbye (leaving many).",
        "explainFr": "« Salani kahle » = Au revoir (en quittant plusieurs)."
      },
      {
        "id": "zu-s1c7-m3",
        "type": "multiple-choice",
        "question": "You broke Mama's cup. What do you say?",
        "questionFr": "Tu as cassé la tasse de Maman. Que dis-tu ?",
        "correctAnswer": "Ngiyaxolisa, Mama",
        "options": [
          "Ngiyaxolisa, Mama",
          "Sawubona, Mama",
          "Lala kahle, Mama",
          "Hamba kahle, Mama"
        ]
      },
      {
        "id": "zu-s1c7-m4",
        "type": "multiple-choice",
        "question": "What does \"Sanibonani\" mean?",
        "questionFr": "Que veut dire « Sanibonani » ?",
        "correctAnswer": "Hello (to many, or to an elder)",
        "options": [
          "Grandfather",
          "Grandmother",
          "Hello (to many, or to an elder)",
          "Father, sir"
        ],
        "correctAnswerFr": "Bonjour (à plusieurs, ou à un ancien)",
        "optionsFr": [
          "Grand-père",
          "Grand-mère",
          "Bonjour (à plusieurs, ou à un ancien)",
          "Père, monsieur"
        ],
        "explain": "\"Sanibonani\" = hello to many people. Said to ONE elder, it shows respect.",
        "explainFr": "« Sanibonani » = bonjour à plusieurs. Dit à UN ancien, c'est une marque de respect."
      },
      {
        "id": "zu-s1c7-m5",
        "type": "multiple-choice",
        "question": "Mkhulu gives sweets to all of you. What do you all say?",
        "questionFr": "Mkhulu vous donne des bonbons à tous. Que dites-vous ?",
        "correctAnswer": "Siyabonga",
        "options": [
          "Siyabonga",
          "Ngiyabonga",
          "Siyaphila",
          "Sanibonani"
        ],
        "explain": "One person: Ngiyabonga (I thank). A group: Siyabonga (we thank).",
        "explainFr": "Une personne : Ngiyabonga (je remercie). Un groupe : Siyabonga (nous remercions)."
      },
      {
        "id": "zu-s1c7-m6",
        "type": "multiple-choice",
        "question": "You meet Mkhulu Ndlovu alone at his gate. What is the most respectful greeting?",
        "questionFr": "Tu rencontres Mkhulu Ndlovu seul à son portail. Quelle est la salutation la plus respectueuse ?",
        "correctAnswer": "Sanibonani, Mkhulu",
        "options": [
          "Sanibonani, Mkhulu",
          "Sawubona, mfana",
          "Sala kahle",
          "Lala kahle"
        ],
        "explain": "To an elder, even alone, say \"Sanibonani\" (the plural): it honours him. Add Mkhulu, Gogo, Baba or Mama.",
        "explainFr": "À un ancien, même seul, dis « Sanibonani » (le pluriel) : c'est un honneur. Ajoute Mkhulu, Gogo, Baba ou Mama."
      },
      {
        "id": "zu-s1c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Sala kahle\" mean?",
        "questionFr": "Que veut dire « Sala kahle » ?",
        "correctAnswer": "Goodbye (from the one leaving)",
        "options": [
          "Goodbye (from the one leaving)",
          "Goodbye (leaving many)",
          "It is fine, OK",
          "Goodbye (to many leaving)"
        ],
        "correctAnswerFr": "Au revoir (dit par celui qui part)",
        "optionsFr": [
          "Au revoir (dit par celui qui part)",
          "Au revoir (en quittant plusieurs)",
          "C'est bon, d'accord",
          "Au revoir (à plusieurs qui partent)"
        ],
        "explain": "\"Sala kahle\" = stay well: said by the person who LEAVES.",
        "explainFr": "« Sala kahle » = reste bien : dit par celui qui PART."
      },
      {
        "id": "zu-s1c7-m8",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Woza lapha, mntanami.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Woza lapha, mntanami. »",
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
          "line": "Woza lapha, mntanami.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-s1c7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Mother, madam\" in Zulu?",
        "questionFr": "Comment dit-on « Mère, madame » en zoulou ?",
        "correctAnswer": "Mama",
        "options": [
          "Mkhulu",
          "Mama",
          "Baba",
          "Sanibonani"
        ],
        "explain": "\"Mama\" = Mother, madam.",
        "explainFr": "« Mama » = Mère, madame."
      },
      {
        "id": "zu-s1c7-m10",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Ngicela ulethe isitsha kuMkhulu.\"",
        "questionFr": "Fais ce que dit Nomsa : « Ngicela ulethe isitsha kuMkhulu. »",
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
        "explain": "A dish for the elder: welcome and respect.",
        "explainFr": "Un plat pour l'ancien : accueil et respect.",
        "act": {
          "scene": "obi",
          "line": "Ngicela ulethe isitsha kuMkhulu.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-s1c7-m11",
        "type": "multiple-choice",
        "question": "What does \"Hamba kahle\" mean?",
        "questionFr": "Que veut dire « Hamba kahle » ?",
        "correctAnswer": "Goodbye (to the one leaving)",
        "options": [
          "It is fine, OK",
          "Goodbye (to many leaving)",
          "Goodbye (from the one leaving)",
          "Goodbye (to the one leaving)"
        ],
        "correctAnswerFr": "Au revoir (à celui qui part)",
        "optionsFr": [
          "C'est bon, d'accord",
          "Au revoir (à plusieurs qui partent)",
          "Au revoir (dit par celui qui part)",
          "Au revoir (à celui qui part)"
        ],
        "explain": "\"Hamba kahle\" = go well: said by the person who STAYS.",
        "explainFr": "« Hamba kahle » = va bien : dit par celui qui RESTE."
      },
      {
        "id": "zu-s1c7-m12",
        "type": "multiple-choice",
        "question": "What does \"Uxolo\" mean?",
        "questionFr": "Que veut dire « Uxolo » ?",
        "correctAnswer": "Sorry, excuse me",
        "options": [
          "How is it at home?",
          "Respect",
          "With both hands",
          "Sorry, excuse me"
        ],
        "correctAnswerFr": "Pardon, excuse-moi",
        "optionsFr": [
          "Comment ça va à la maison ?",
          "Respecter",
          "Avec les deux mains",
          "Pardon, excuse-moi"
        ],
        "explain": "\"Uxolo\" = sorry, excuse me; it also means \"peace\".",
        "explainFr": "« Uxolo » = pardon, excuse-moi ; ça veut aussi dire « paix »."
      },
      {
        "id": "zu-s1c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Parents\" in Zulu?",
        "questionFr": "Comment dit-on « Parents » en zoulou ?",
        "correctAnswer": "Abazali",
        "options": [
          "Abazali",
          "Hlonipha",
          "Uxolo",
          "Ngiyaxolisa"
        ],
        "explain": "\"Abazali\" = Parents.",
        "explainFr": "« Abazali » = Parents."
      },
      {
        "id": "zu-s1c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Zulu?",
        "questionFr": "Comment dit-on « Comment allez-vous ? » en zoulou ?",
        "correctAnswer": "Ninjani?",
        "options": [
          "Abangane",
          "Umngane",
          "Ninjani?",
          "Siyaphila"
        ],
        "explain": "\"Ninjani?\" = how are you (many)? \"Ni-\" = you, many.",
        "explainFr": "« Ninjani ? » = comment allez-vous ?"
      },
      {
        "id": "zu-s1c7-m15",
        "type": "multiple-choice",
        "question": "What does \"Kulungile\" mean?",
        "questionFr": "Que veut dire « Kulungile » ?",
        "correctAnswer": "It is fine, OK",
        "options": [
          "I am going",
          "Goodbye (from the one leaving)",
          "Goodbye (to many leaving)",
          "It is fine, OK"
        ],
        "correctAnswerFr": "C'est bon, d'accord",
        "optionsFr": [
          "Je m'en vais",
          "Au revoir (dit par celui qui part)",
          "Au revoir (à plusieurs qui partent)",
          "C'est bon, d'accord"
        ],
        "explain": "\"Kulungile\" = It is fine, OK.",
        "explainFr": "« Kulungile » = C'est bon, d'accord."
      },
      {
        "id": "zu-s1c7-m16",
        "type": "type-answer",
        "question": "Type \"How are you all?\" in Zulu",
        "questionFr": "Écris « Comment allez-vous ? » en zoulou",
        "correctAnswer": "Ninjani",
        "explain": "\"Ninjani?\" = how are you (many)? \"Ni-\" = you, many.",
        "explainFr": "« Ninjani ? » = comment allez-vous ?"
      },
      {
        "id": "zu-s1c7-m17",
        "type": "multiple-choice",
        "question": "What does \"Siyaphila\" mean?",
        "questionFr": "Que veut dire « Siyaphila » ?",
        "correctAnswer": "We are well",
        "options": [
          "Friends",
          "We thank you",
          "We are well",
          "Come (to many)"
        ],
        "correctAnswerFr": "Nous allons bien",
        "optionsFr": [
          "Amis",
          "Nous vous remercions",
          "Nous allons bien",
          "Venez"
        ],
        "explain": "\"Si-ya-phila\" = we are well: the group's answer.",
        "explainFr": "« Siyaphila » = nous allons bien : la réponse du groupe."
      },
      {
        "id": "zu-s1c7-m18",
        "type": "multiple-choice",
        "question": "What does \"Mama\" mean?",
        "questionFr": "Que veut dire « Mama » ?",
        "correctAnswer": "Mother, madam",
        "options": [
          "Mother, madam",
          "My child",
          "Grandfather",
          "Father, sir"
        ],
        "correctAnswerFr": "Mère, madame",
        "optionsFr": [
          "Mère, madame",
          "Mon enfant",
          "Grand-père",
          "Père, monsieur"
        ],
        "explain": "\"Mama\" = Mother, madam.",
        "explainFr": "« Mama » = Mère, madame."
      },
      {
        "id": "zu-s1c7-q20",
        "type": "multiple-choice",
        "question": "The elder smiles: \"Unenhlonipho!\" What does it mean?",
        "questionFr": "L'ancien sourit : « Unenhlonipho ! » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "You are respectful",
        "options": [
          "You are respectful",
          "You are late",
          "You are a drummer",
          "You are hungry"
        ],
        "correctAnswerFr": "Tu es respectueux",
        "optionsFr": [
          "Tu es respectueux",
          "Tu es en retard",
          "Tu es tambourineur",
          "Tu as faim"
        ],
        "explain": "\"Inhlonipho\" = respect; \"unenhlonipho\" = you have respect. That is you now!",
        "explainFr": "« Inhlonipho » = respect ; « unenhlonipho » = tu as du respect. C'est toi maintenant !",
        "talk": {
          "who": "elder",
          "line": "Unenhlonipho, mntanami!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // <<< new course end
  // STAGE 1 - MISSION 1: GREETINGS (20 questions, 10 will be randomly selected)
  {
    id: 'zu-vocab-1',
    type: 'vocabulary',
    title: 'Basic Greetings',
    titleFr: 'Salutations de base',
    level: 1,
    xpReward: 10,
    exercises: [
      {
        id: 'zu-v1',
        type: 'multiple-choice',
        question: 'How do you say "Hello" in Zulu?',
        questionFr: 'Comment dit-on "Bonjour" en Zulu?',
        correctAnswer: 'Sawubona',
        options: ['Sawubona', 'Hamba kahle', 'Ngiyabonga', 'Ngiyacela']
      },
      {
        id: 'zu-v2',
        type: 'multiple-choice',
        question: 'What does "Sawubona" mean?',
        questionFr: 'Que signifie "Sawubona"?',
        correctAnswer: 'Hello',
        options: ['Hello', 'Goodbye', 'Thank you', 'Please']
      },
      {
        id: 'zu-v3',
        type: 'type-answer',
        question: 'Type the Zulu word for "Goodbye"',
        questionFr: 'Tapez le mot Zulu pour "Au revoir"',
        correctAnswer: 'Hamba kahle'
      },
      {
        id: 'zu-v4',
        type: 'multiple-choice',
        question: 'What is "Good morning" in Zulu?',
        questionFr: 'Comment dit-on "Bonjour" (matin) en Zulu?',
        correctAnswer: 'Sawubona',
        options: ['Sawubona', 'Lala kahle', 'Hamba kahle', 'Ngiyabonga']
      },
      {
        id: 'zu-v5',
        type: 'multiple-choice',
        question: '"Sawubona" means:',
        questionFr: '"Sawubona" signifie:',
        correctAnswer: 'Hello/Good morning',
        options: ['Hello/Good morning', 'Good afternoon', 'Good evening', 'Goodbye']
      },
      {
        id: 'zu-v6',
        type: 'multiple-choice',
        question: 'How do you say "Good evening" in Zulu?',
        questionFr: 'Comment dit-on "Bonsoir" en Zulu?',
        correctAnswer: 'Litshonile',
        options: ['Litshonile', 'Sawubona', 'Hamba kahle', 'Ngiyabonga']
      },
      {
        id: 'zu-v7',
        type: 'type-answer',
        question: 'Type "Good night" in Zulu',
        questionFr: 'Tapez "Bonne nuit" en Zulu',
        correctAnswer: 'Lala kahle'
      },
      {
        id: 'zu-v8',
        type: 'multiple-choice',
        question: 'What does "Unjani?" mean?',
        questionFr: 'Que signifie "Unjani?"?',
        correctAnswer: 'How are you?',
        options: ['How are you?', 'What is your name?', 'Where are you?', 'How old are you?']
      },
      {
        id: 'zu-v9',
        type: 'multiple-choice',
        question: 'How do you respond to "Unjani?"',
        questionFr: 'Comment répondre à "Unjani?"?',
        correctAnswer: 'Ngikhona',
        options: ['Ngikhona', 'Igama lami ngu...', 'Ngivela...', 'Ngineminyaka...']
      },
      {
        id: 'zu-v10',
        type: 'type-answer',
        question: 'Type "I am fine" in Zulu',
        questionFr: 'Tapez "Je vais bien" en Zulu',
        correctAnswer: 'Ngikhona'
      },
      {
        id: 'zu-v11',
        type: 'multiple-choice',
        question: 'What is "Welcome" in Zulu?',
        questionFr: 'Comment dit-on "Bienvenue" en Zulu?',
        correctAnswer: 'Siyakwamukela',
        options: ['Siyakwamukela', 'Sawubona', 'Ngiyabonga', 'Ngiyacela']
      },
      {
        id: 'zu-v12',
        type: 'multiple-choice',
        question: '"Siyakwamukela" means:',
        questionFr: '"Siyakwamukela" signifie:',
        correctAnswer: 'Welcome',
        options: ['Hello', 'Welcome', 'Thank you', 'Goodbye']
      },
      {
        id: 'zu-v13',
        type: 'type-answer',
        question: 'Type "See you later" in Zulu',
        questionFr: 'Tapez "À bientôt" en Zulu',
        correctAnswer: 'Sizobonana'
      },
      {
        id: 'zu-v14',
        type: 'multiple-choice',
        question: 'How do you say "Nice to meet you" in Zulu?',
        questionFr: 'Comment dit-on "Ravi de vous rencontrer" en Zulu?',
        correctAnswer: 'Kuhle ukuhlangana nawe',
        options: ['Kuhle ukuhlangana nawe', 'Sawubona', 'Hamba kahle', 'Ngiyabonga']
      },
      {
        id: 'zu-v15',
        type: 'multiple-choice',
        question: 'What does "Kuhle ukuhlangana nawe" mean?',
        questionFr: 'Que signifie "Kuhle ukuhlangana nawe"?',
        correctAnswer: 'Nice to meet you',
        options: ['Nice to meet you', 'How are you?', 'What is your name?', 'Where are you from?']
      },
      {
        id: 'zu-v16',
        type: 'type-answer',
        question: 'Type "Excuse me" in Zulu',
        questionFr: 'Tapez "Excusez-moi" en Zulu',
        correctAnswer: 'Uxolo'
      },
      {
        id: 'zu-v17',
        type: 'multiple-choice',
        question: 'How do you say "Please" in Zulu?',
        questionFr: 'Comment dit-on "S\'il vous plaît" en Zulu?',
        correctAnswer: 'Ngiyacela',
        options: ['Ngiyacela', 'Ngiyabonga', 'Sawubona', 'Hamba kahle']
      },
      {
        id: 'zu-v18',
        type: 'multiple-choice',
        question: 'What is "Sorry" in Zulu?',
        questionFr: 'Comment dit-on "Désolé" en Zulu?',
        correctAnswer: 'Uxolo',
        options: ['Uxolo', 'Ngiyacela', 'Ngiyabonga', 'Sawubona']
      },
      {
        id: 'zu-v19',
        type: 'type-answer',
        question: 'Type "Thank you very much" in Zulu',
        questionFr: 'Tapez "Merci beaucoup" en Zulu',
        correctAnswer: 'Ngiyabonga kakhulu'
      },
      {
        id: 'zu-v20',
        type: 'multiple-choice',
        question: 'How do you say "You\'re welcome" in Zulu?',
        questionFr: 'Comment dit-on "De rien" en Zulu?',
        correctAnswer: 'Kulungile',
        acceptedAnswers: ['Wamukelekile'],
        options: ['Kulungile', 'Sawubona', 'Hamba kahle', 'Ngiyabonga']
      }
    ]
  },

  // STAGE 1 - MISSION 2: COMMON PHRASES (20 questions, 10 will be randomly selected)
  {
    id: 'zu-vocab-2',
    type: 'vocabulary',
    title: 'Common Phrases',
    titleFr: 'Phrases courantes',
    level: 1,
    xpReward: 10,
    exercises: [
      {
        id: 'zu-v21',
        type: 'multiple-choice',
        question: 'How do you say "What is your name?" in Zulu?',
        questionFr: 'Comment dit-on "Comment vous appelez-vous?" en Zulu?',
        correctAnswer: 'Ubani igama lakho?',
        options: ['Ubani igama lakho?', 'Unjani?', 'Uhlala kuphi?', 'Uneminyaka emingaki?']
      },
      {
        id: 'zu-v22',
        type: 'multiple-choice',
        question: 'What does "Ubani igama lakho?" mean?',
        questionFr: 'Que signifie "Ubani igama lakho?"?',
        correctAnswer: 'What is your name?',
        options: ['What is your name?', 'How are you?', 'Where do you live?', 'How old are you?']
      },
      {
        id: 'zu-v23',
        type: 'type-answer',
        question: 'Type "My name is..." in Zulu',
        questionFr: 'Tapez "Je m\'appelle..." en Zulu',
        correctAnswer: 'Igama lami ngu...'
      },
      {
        id: 'zu-v24',
        type: 'multiple-choice',
        question: 'How do you say "Where are you from?" in Zulu?',
        questionFr: 'Comment dit-on "D\'où venez-vous?" en Zulu?',
        correctAnswer: 'Uvela kuphi?',
        options: ['Uvela kuphi?', 'Ubani igama lakho?', 'Unjani?', 'Uhlala kuphi?']
      },
      {
        id: 'zu-v25',
        type: 'multiple-choice',
        question: '"Uvela kuphi?" means:',
        questionFr: '"Uvela kuphi?" signifie:',
        correctAnswer: 'Where are you from?',
        options: ['Where are you from?', 'Where do you live?', 'Where are you going?', 'Where is it?']
      },
      {
        id: 'zu-v26',
        type: 'type-answer',
        question: 'Type "I am from..." in Zulu',
        questionFr: 'Tapez "Je viens de..." en Zulu',
        correctAnswer: 'Ngivela...'
      },
      {
        id: 'zu-v27',
        type: 'multiple-choice',
        question: 'How do you say "How old are you?" in Zulu?',
        questionFr: 'Comment dit-on "Quel âge avez-vous?" en Zulu?',
        correctAnswer: 'Uneminyaka emingaki?',
        options: ['Uneminyaka emingaki?', 'Ubani igama lakho?', 'Unjani?', 'Uvela kuphi?']
      },
      {
        id: 'zu-v28',
        type: 'multiple-choice',
        question: 'What does "Uneminyaka emingaki?" mean?',
        questionFr: 'Que signifie "Uneminyaka emingaki?"?',
        correctAnswer: 'How old are you?',
        options: ['How old are you?', 'What is your name?', 'How are you?', 'Where are you from?']
      },
      {
        id: 'zu-v29',
        type: 'type-answer',
        question: 'Type "I am ... years old" in Zulu',
        questionFr: 'Tapez "J\'ai ... ans" en Zulu',
        correctAnswer: 'Ngineminyaka...'
      },
      {
        id: 'zu-v30',
        type: 'multiple-choice',
        question: 'How do you say "Where do you live?" in Zulu?',
        questionFr: 'Comment dit-on "Où habitez-vous?" en Zulu?',
        correctAnswer: 'Uhlala kuphi?',
        options: ['Uhlala kuphi?', 'Uvela kuphi?', 'Uya kuphi?', 'Ukuphi?']
      },
      {
        id: 'zu-v31',
        type: 'multiple-choice',
        question: '"Uhlala kuphi?" means:',
        questionFr: '"Uhlala kuphi?" signifie:',
        correctAnswer: 'Where do you live?',
        options: ['Where do you live?', 'Where are you from?', 'Where are you going?', 'Where is it?']
      },
      {
        id: 'zu-v32',
        type: 'type-answer',
        question: 'Type "I live in..." in Zulu',
        questionFr: 'Tapez "J\'habite à..." en Zulu',
        correctAnswer: 'Ngihlala...'
      },
      {
        id: 'zu-v33',
        type: 'multiple-choice',
        question: 'How do you say "What do you do?" in Zulu?',
        questionFr: 'Comment dit-on "Que faites-vous?" en Zulu?',
        correctAnswer: 'Wenzani?',
        acceptedAnswers: ['Usebenza ini?'],
        options: ['Wenzani?', 'Ubani igama lakho?', 'Unjani?', 'Uvela kuphi?']
      },
      {
        id: 'zu-v34',
        type: 'multiple-choice',
        question: 'What does "Wenza nini?" mean?',
        questionFr: 'Que signifie "Wenza nini?"?',
        correctAnswer: 'What do you do?',
        options: ['What do you do?', 'What is your name?', 'How are you?', 'Where are you from?']
      },
      {
        id: 'zu-v35',
        type: 'type-answer',
        question: 'Type "I am a student" in Zulu',
        questionFr: 'Tapez "Je suis étudiant" en Zulu',
        correctAnswer: 'Ngingumfundi'
      },
      {
        id: 'zu-v36',
        type: 'multiple-choice',
        question: 'How do you say "I am a teacher" in Zulu?',
        questionFr: 'Comment dit-on "Je suis enseignant" en Zulu?',
        correctAnswer: 'Nginguthisha',
        options: ['Nginguthisha', 'Ngingumfundi', 'Ngingudokotela', 'Ngingumsebenzi']
      },
      {
        id: 'zu-v37',
        type: 'multiple-choice',
        question: 'What does "Nginguthisha" mean?',
        questionFr: 'Que signifie "Nginguthisha"?',
        correctAnswer: 'I am a teacher',
        options: ['I am a teacher', 'I am a student', 'I am a doctor', 'I am a worker']
      },
      {
        id: 'zu-v38',
        type: 'type-answer',
        question: 'Type "I am a doctor" in Zulu',
        questionFr: 'Tapez "Je suis médecin" en Zulu',
        correctAnswer: 'Ngingudokotela'
      },
      {
        id: 'zu-v39',
        type: 'multiple-choice',
        question: 'How do you say "I am learning Zulu" in Zulu?',
        questionFr: 'Comment dit-on "J\'apprends le Zulu" en Zulu?',
        correctAnswer: 'Ngifunda isiZulu',
        options: ['Ngifunda isiZulu', 'Ngifunda isiNgisi', 'Ngifunda isiFulentshi', 'Ngifunda isiArabhu']
      },
      {
        id: 'zu-v40',
        type: 'multiple-choice',
        question: 'What does "Ngifunda isiZulu" mean?',
        questionFr: 'Que signifie "Ngifunda isiZulu"?',
        correctAnswer: 'I am learning Zulu',
        options: ['I am learning Zulu', 'I am learning English', 'I am learning French', 'I am learning Arabic']
      }
    ]
  },

  // STAGE 1 - MISSION 3: BASIC WORDS (20 questions, 10 will be randomly selected)
  {
    id: 'zu-vocab-3',
    type: 'vocabulary',
    title: 'Basic Words',
    titleFr: 'Mots de base',
    level: 1,
    xpReward: 10,
    exercises: [
      {
        id: 'zu-v41',
        type: 'multiple-choice',
        question: 'How do you say "Yes" in Zulu?',
        questionFr: 'Comment dit-on "Oui" en Zulu?',
        correctAnswer: 'Yebo',
        options: ['Yebo', 'Cha', 'Ngiyacela', 'Sawubona']
      },
      {
        id: 'zu-v42',
        type: 'multiple-choice',
        question: 'What does "Yebo" mean?',
        questionFr: 'Que signifie "Yebo"?',
        correctAnswer: 'Yes',
        options: ['Yes', 'No', 'Please', 'Hello']
      },
      {
        id: 'zu-v43',
        type: 'type-answer',
        question: 'Type "No" in Zulu',
        questionFr: 'Tapez "Non" en Zulu',
        correctAnswer: 'Cha'
      },
      {
        id: 'zu-v44',
        type: 'multiple-choice',
        question: 'How do you say "Water" in Zulu?',
        questionFr: 'Comment dit-on "Eau" en Zulu?',
        correctAnswer: 'Amanzi',
        options: ['Amanzi', 'Ukudla', 'Indlu', 'Imali']
      },
      {
        id: 'zu-v45',
        type: 'multiple-choice',
        question: '"Amanzi" means:',
        questionFr: '"Amanzi" signifie:',
        correctAnswer: 'Water',
        options: ['Water', 'Food', 'House', 'Money']
      },
      {
        id: 'zu-v46',
        type: 'type-answer',
        question: 'Type "Food" in Zulu',
        questionFr: 'Tapez "Nourriture" en Zulu',
        correctAnswer: 'Ukudla'
      },
      {
        id: 'zu-v47',
        type: 'multiple-choice',
        question: 'How do you say "House" in Zulu?',
        questionFr: 'Comment dit-on "Maison" en Zulu?',
        correctAnswer: 'Indlu',
        options: ['Indlu', 'Amanzi', 'Ukudla', 'Imali']
      },
      {
        id: 'zu-v48',
        type: 'multiple-choice',
        question: 'What does "Indlu" mean?',
        questionFr: 'Que signifie "Indlu"?',
        correctAnswer: 'House',
        options: ['House', 'Water', 'Food', 'Money']
      },
      {
        id: 'zu-v49',
        type: 'type-answer',
        question: 'Type "Money" in Zulu',
        questionFr: 'Tapez "Argent" en Zulu',
        correctAnswer: 'Imali'
      },
      {
        id: 'zu-v50',
        type: 'multiple-choice',
        question: 'How do you say "Book" in Zulu?',
        questionFr: 'Comment dit-on "Livre" en Zulu?',
        correctAnswer: 'Incwadi',
        options: ['Incwadi', 'Imali', 'Indlu', 'Ukudla']
      },
      {
        id: 'zu-v51',
        type: 'multiple-choice',
        question: '"Incwadi" means:',
        questionFr: '"Incwadi" signifie:',
        correctAnswer: 'Book',
        options: ['Book', 'Money', 'House', 'Food']
      },
      {
        id: 'zu-v52',
        type: 'type-answer',
        question: 'Type "Car" in Zulu',
        questionFr: 'Tapez "Voiture" en Zulu',
        correctAnswer: 'Imoto'
      },
      {
        id: 'zu-v53',
        type: 'multiple-choice',
        question: 'How do you say "Tree" in Zulu?',
        questionFr: 'Comment dit-on "Arbre" en Zulu?',
        correctAnswer: 'Isihlahla',
        options: ['Isihlahla', 'Imoto', 'Incwadi', 'Imali']
      },
      {
        id: 'zu-v54',
        type: 'multiple-choice',
        question: 'What does "Isihlahla" mean?',
        questionFr: 'Que signifie "Isihlahla"?',
        correctAnswer: 'Tree',
        options: ['Tree', 'Car', 'Book', 'Money']
      },
      {
        id: 'zu-v55',
        type: 'type-answer',
        question: 'Type "Sun" in Zulu',
        questionFr: 'Tapez "Soleil" en Zulu',
        correctAnswer: 'Ilanga'
      },
      {
        id: 'zu-v56',
        type: 'multiple-choice',
        question: 'How do you say "Moon" in Zulu?',
        questionFr: 'Comment dit-on "Lune" en Zulu?',
        correctAnswer: 'Inyanga',
        options: ['Inyanga', 'Ilanga', 'Isihlahla', 'Imoto']
      },
      {
        id: 'zu-v57',
        type: 'multiple-choice',
        question: 'What does "Inyanga" mean?',
        questionFr: 'Que signifie "Inyanga"?',
        correctAnswer: 'Moon',
        options: ['Moon', 'Sun', 'Tree', 'Car']
      },
      {
        id: 'zu-v58',
        type: 'type-answer',
        question: 'Type "Fire" in Zulu',
        questionFr: 'Tapez "Feu" en Zulu',
        correctAnswer: 'Umlilo'
      },
      {
        id: 'zu-v59',
        type: 'multiple-choice',
        question: 'How do you say "Earth" in Zulu?',
        questionFr: 'Comment dit-on "Terre" en Zulu?',
        correctAnswer: 'Umhlaba',
        options: ['Umhlaba', 'Umlilo', 'Inyanga', 'Ilanga']
      },
      {
        id: 'zu-v60',
        type: 'multiple-choice',
        question: 'What does "Umhlaba" mean?',
        questionFr: 'Que signifie "Umhlaba"?',
        correctAnswer: 'Earth',
        options: ['Earth', 'Fire', 'Moon', 'Sun']
      }
    ]
  },

  // STAGE 1 - MISSION 4: ESSENTIAL VOCABULARY (20 questions, 10 will be randomly selected)
  {
    id: 'zu-vocab-4',
    type: 'vocabulary',
    title: 'Essential Vocabulary',
    titleFr: 'Vocabulaire essentiel',
    level: 1,
    xpReward: 10,
    exercises: [
      {
        id: 'zu-v61',
        type: 'multiple-choice',
        question: 'How do you say "Family" in Zulu?',
        questionFr: 'Comment dit-on "Famille" en Zulu?',
        correctAnswer: 'Umndeni',
        options: ['Umndeni', 'Abangane', 'Abasebenzi', 'Othisha']
      },
      {
        id: 'zu-v62',
        type: 'multiple-choice',
        question: 'What does "Umndeni" mean?',
        questionFr: 'Que signifie "Umndeni"?',
        correctAnswer: 'Family',
        options: ['Family', 'Friends', 'Workers', 'Teachers']
      },
      {
        id: 'zu-v63',
        type: 'type-answer',
        question: 'Type "Mother" in Zulu',
        questionFr: 'Tapez "Mère" en Zulu',
        correctAnswer: 'Umama'
      },
      {
        id: 'zu-v64',
        type: 'multiple-choice',
        question: 'How do you say "Father" in Zulu?',
        questionFr: 'Comment dit-on "Père" en Zulu?',
        correctAnswer: 'Ubaba',
        options: ['Ubaba', 'Umama', 'Umntwana', 'Umfowethu']
      },
      {
        id: 'zu-v65',
        type: 'multiple-choice',
        question: '"Ubaba" means:',
        questionFr: '"Ubaba" signifie:',
        correctAnswer: 'Father',
        options: ['Father', 'Mother', 'Child', 'Brother']
      },
      {
        id: 'zu-v66',
        type: 'type-answer',
        question: 'Type "Child" in Zulu',
        questionFr: 'Tapez "Enfant" en Zulu',
        correctAnswer: 'Umntwana'
      },
      {
        id: 'zu-v67',
        type: 'multiple-choice',
        question: 'How do you say "Brother" in Zulu?',
        questionFr: 'Comment dit-on "Frère" en Zulu?',
        correctAnswer: 'Umfowethu',
        options: ['Umfowethu', 'Udade wethu', 'Ubaba', 'Umama']
      },
      {
        id: 'zu-v68',
        type: 'multiple-choice',
        question: 'What does "Umfowethu" mean?',
        questionFr: 'Que signifie "Umfowethu"?',
        correctAnswer: 'Brother',
        options: ['Brother', 'Sister', 'Father', 'Mother']
      },
      {
        id: 'zu-v69',
        type: 'type-answer',
        question: 'Type "Sister" in Zulu',
        questionFr: 'Tapez "Sœur" en Zulu',
        correctAnswer: 'Udade wethu'
      },
      {
        id: 'zu-v70',
        type: 'multiple-choice',
        question: 'How do you say "Friend" in Zulu?',
        questionFr: 'Comment dit-on "Ami" en Zulu?',
        correctAnswer: 'Umngane',
        options: ['Umngane', 'Umndeni', 'Umsebenzi', 'Uthisha']
      },
      {
        id: 'zu-v71',
        type: 'multiple-choice',
        question: '"Umngane" means:',
        questionFr: '"Umngane" signifie:',
        correctAnswer: 'Friend',
        options: ['Friend', 'Family', 'Worker', 'Teacher']
      },
      {
        id: 'zu-v72',
        type: 'type-answer',
        question: 'Type "Work" in Zulu',
        questionFr: 'Tapez "Travail" en Zulu',
        correctAnswer: 'Umsebenzi'
      },
      {
        id: 'zu-v73',
        type: 'multiple-choice',
        question: 'How do you say "School" in Zulu?',
        questionFr: 'Comment dit-on "École" en Zulu?',
        correctAnswer: 'Isikole',
        options: ['Isikole', 'Ihhovisi', 'Imakethe', 'Isibhedlela']
      },
      {
        id: 'zu-v74',
        type: 'multiple-choice',
        question: 'What does "Isikole" mean?',
        questionFr: 'Que signifie "Isikole"?',
        correctAnswer: 'School',
        options: ['School', 'Office', 'Market', 'Hospital']
      },
      {
        id: 'zu-v75',
        type: 'type-answer',
        question: 'Type "Market" in Zulu',
        questionFr: 'Tapez "Marché" en Zulu',
        correctAnswer: 'Imakethe'
      },
      {
        id: 'zu-v76',
        type: 'multiple-choice',
        question: 'How do you say "Hospital" in Zulu?',
        questionFr: 'Comment dit-on "Hôpital" en Zulu?',
        correctAnswer: 'Isibhedlela',
        options: ['Isibhedlela', 'Isikole', 'Ihhovisi', 'Imakethe']
      },
      {
        id: 'zu-v77',
        type: 'multiple-choice',
        question: 'What does "Isibhedlela" mean?',
        questionFr: 'Que signifie "Isibhedlela"?',
        correctAnswer: 'Hospital',
        options: ['Hospital', 'School', 'Office', 'Market']
      },
      {
        id: 'zu-v78',
        type: 'type-answer',
        question: 'Type "Church" in Zulu',
        questionFr: 'Tapez "Église" en Zulu',
        correctAnswer: 'Isonto'
      },
      {
        id: 'zu-v79',
        type: 'multiple-choice',
        question: 'How do you say "Time" in Zulu?',
        questionFr: 'Comment dit-on "Temps" en Zulu?',
        correctAnswer: 'Isikhathi',
        options: ['Isikhathi', 'Usuku', 'Inyanga', 'Unyaka']
      },
      {
        id: 'zu-v80',
        type: 'multiple-choice',
        question: 'What does "Isikhathi" mean?',
        questionFr: 'Que signifie "Isikhathi"?',
        correctAnswer: 'Time',
        options: ['Time', 'Day', 'Month', 'Year']
      }
    ]
  },

  // STAGE 1 - MISSION 5: PRACTICE & REVIEW (20 questions, 10 will be randomly selected)
  {
    id: 'zu-vocab-5',
    type: 'vocabulary',
    title: 'Practice & Review',
    titleFr: 'Pratique et révision',
    level: 1,
    xpReward: 15,
    exercises: [
      {
        id: 'zu-v81',
        type: 'multiple-choice',
        question: 'Complete: "Sawubona, ___?"',
        questionFr: 'Compléter: "Sawubona, ___?"',
        correctAnswer: 'unjani',
        options: ['unjani', 'ubani', 'kuphi', 'mingaki']
      },
      {
        id: 'zu-v82',
        type: 'multiple-choice',
        question: 'What is the correct response to "Unjani?"',
        questionFr: 'Quelle est la bonne réponse à "Unjani?"?',
        correctAnswer: 'Ngikhona',
        options: ['Ngikhona', 'Igama lami ngu...', 'Ngivela...', 'Ngihlala...']
      },
      {
        id: 'zu-v83',
        type: 'type-answer',
        question: 'Type the Zulu word for "Thank you"',
        questionFr: 'Tapez le mot Zulu pour "Merci"',
        correctAnswer: 'Ngiyabonga'
      },
      {
        id: 'zu-v84',
        type: 'multiple-choice',
        question: 'How do you say "Good morning" in Zulu?',
        questionFr: 'Comment dit-on "Bonjour" (matin) en Zulu?',
        correctAnswer: 'Sawubona',
        options: ['Sawubona', 'Lala kahle', 'Hamba kahle', 'Ngiyabonga']
      },
      {
        id: 'zu-v85',
        type: 'multiple-choice',
        question: 'What does "Hamba kahle" mean?',
        questionFr: 'Que signifie "Hamba kahle"?',
        correctAnswer: 'Goodbye',
        options: ['Goodbye', 'Hello', 'Thank you', 'Please']
      },
      {
        id: 'zu-v86',
        type: 'type-answer',
        question: 'Type "Please" in Zulu',
        questionFr: 'Tapez "S\'il vous plaît" en Zulu',
        correctAnswer: 'Ngiyacela'
      },
      {
        id: 'zu-v87',
        type: 'multiple-choice',
        question: 'How do you say "Water" in Zulu?',
        questionFr: 'Comment dit-on "Eau" en Zulu?',
        correctAnswer: 'Amanzi',
        options: ['Amanzi', 'Ukudla', 'Indlu', 'Imali']
      },
      {
        id: 'zu-v88',
        type: 'multiple-choice',
        question: 'What does "Ukudla" mean?',
        questionFr: 'Que signifie "Ukudla"?',
        correctAnswer: 'Food',
        options: ['Food', 'Water', 'House', 'Money']
      },
      {
        id: 'zu-v89',
        type: 'type-answer',
        question: 'Type "House" in Zulu',
        questionFr: 'Tapez "Maison" en Zulu',
        correctAnswer: 'Indlu'
      },
      {
        id: 'zu-v90',
        type: 'multiple-choice',
        question: 'How do you say "Family" in Zulu?',
        questionFr: 'Comment dit-on "Famille" en Zulu?',
        correctAnswer: 'Umndeni',
        options: ['Umndeni', 'Abangane', 'Abasebenzi', 'Othisha']
      },
      {
        id: 'zu-v91',
        type: 'multiple-choice',
        question: 'What does "Umama" mean?',
        questionFr: 'Que signifie "Umama"?',
        correctAnswer: 'Mother',
        options: ['Mother', 'Father', 'Child', 'Sister']
      },
      {
        id: 'zu-v92',
        type: 'type-answer',
        question: 'Type "Father" in Zulu',
        questionFr: 'Tapez "Père" en Zulu',
        correctAnswer: 'Ubaba'
      },
      {
        id: 'zu-v93',
        type: 'multiple-choice',
        question: 'How do you say "School" in Zulu?',
        questionFr: 'Comment dit-on "École" en Zulu?',
        correctAnswer: 'Isikole',
        options: ['Isikole', 'Ihhovisi', 'Imakethe', 'Isibhedlela']
      },
      {
        id: 'zu-v94',
        type: 'multiple-choice',
        question: 'What does "Umngane" mean?',
        questionFr: 'Que signifie "Umngane"?',
        correctAnswer: 'Friend',
        options: ['Friend', 'Family', 'Worker', 'Teacher']
      },
      {
        id: 'zu-v95',
        type: 'type-answer',
        question: 'Type "Yes" in Zulu',
        questionFr: 'Tapez "Oui" en Zulu',
        correctAnswer: 'Yebo'
      },
      {
        id: 'zu-v96',
        type: 'multiple-choice',
        question: 'How do you say "No" in Zulu?',
        questionFr: 'Comment dit-on "Non" en Zulu?',
        correctAnswer: 'Cha',
        options: ['Cha', 'Yebo', 'Ngiyacela', 'Sawubona']
      },
      {
        id: 'zu-v97',
        type: 'multiple-choice',
        question: 'What does "Isibhedlela" mean?',
        questionFr: 'Que signifie "Isibhedlela"?',
        correctAnswer: 'Hospital',
        options: ['Hospital', 'School', 'Office', 'Market']
      },
      {
        id: 'zu-v98',
        type: 'type-answer',
        question: 'Type "Time" in Zulu',
        questionFr: 'Tapez "Temps" en Zulu',
        correctAnswer: 'Isikhathi'
      },
      {
        id: 'zu-v99',
        type: 'multiple-choice',
        question: 'Complete: "Igama ___ nguThemba" (My name is Themba)',
        questionFr: 'Complétez : "Igama ___ nguThemba" (Je m\'appelle Themba)',
        correctAnswer: 'lami',
        options: ['lami', 'lakho', 'wami', 'yami']
      },
      {
        id: 'zu-v100',
        type: 'multiple-choice',
        question: 'What is the Zulu word for "Welcome"?',
        questionFr: 'Quel est le mot Zulu pour "Bienvenue"?',
        correctAnswer: 'Siyakwamukela',
        options: ['Siyakwamukela', 'Sawubona', 'Ngiyabonga', 'Ngiyacela']
      }
    ]
  },

  // STAGE 2 - MISSION 6: DAILY LIFE (20 questions, 10 will be randomly selected)
  {
    id: 'zu-vocab-6',
    type: 'vocabulary',
    title: 'Daily Life',
    titleFr: 'Vie quotidienne',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'zu-v101',
        type: 'multiple-choice',
        question: 'How do you say "I wake up" in Zulu?',
        questionFr: 'Comment dit-on "Je me réveille" en Zulu?',
        correctAnswer: 'Ngivuka',
        options: ['Ngivuka', 'Ngiyalala', 'Ngidla', 'Ngiya emsebenzini']
      },
      {
        id: 'zu-v102',
        type: 'multiple-choice',
        question: 'What does "Ngivuka" mean?',
        questionFr: 'Que signifie "Ngivuka"?',
        correctAnswer: 'I wake up',
        options: ['I wake up', 'I sleep', 'I eat', 'I go to work']
      },
      {
        id: 'zu-v103',
        type: 'type-answer',
        question: 'Type "I sleep" in Zulu',
        questionFr: 'Tapez "Je dors" en Zulu',
        correctAnswer: 'Ngiyalala'
      },
      {
        id: 'zu-v104',
        type: 'multiple-choice',
        question: 'How do you say "I eat" in Zulu?',
        questionFr: 'Comment dit-on "Je mange" en Zulu?',
        correctAnswer: 'Ngidla',
        options: ['Ngidla', 'Ngivuka', 'Ngiyalala', 'Ngiya emsebenzini']
      },
      {
        id: 'zu-v105',
        type: 'multiple-choice',
        question: '"Ngidla" means:',
        questionFr: '"Ngidla" signifie:',
        correctAnswer: 'I eat',
        options: ['I eat', 'I wake up', 'I sleep', 'I go to work']
      },
      {
        id: 'zu-v106',
        type: 'type-answer',
        question: 'Type "I go to work" in Zulu',
        questionFr: 'Tapez "Je vais au travail" en Zulu',
        correctAnswer: 'Ngiya emsebenzini'
      },
      {
        id: 'zu-v107',
        type: 'multiple-choice',
        question: 'How do you say "I study" in Zulu?',
        questionFr: 'Comment dit-on "J\'étudie" en Zulu?',
        correctAnswer: 'Ngifunda',
        options: ['Ngifunda', 'Ngiya emsebenzini', 'Ngidla', 'Ngivuka']
      },
      {
        id: 'zu-v108',
        type: 'multiple-choice',
        question: 'What does "Ngifunda" mean?',
        questionFr: 'Que signifie "Ngifunda"?',
        correctAnswer: 'I study',
        options: ['I study', 'I go to work', 'I eat', 'I wake up']
      },
      {
        id: 'zu-v109',
        type: 'type-answer',
        question: 'Type "I play" in Zulu',
        questionFr: 'Tapez "Je joue" en Zulu',
        correctAnswer: 'Ngidlala'
      },
      {
        id: 'zu-v110',
        type: 'multiple-choice',
        question: 'How do you say "I cook" in Zulu?',
        questionFr: 'Comment dit-on "Je cuisine" en Zulu?',
        correctAnswer: 'Ngipheka',
        options: ['Ngipheka', 'Ngidlala', 'Ngifunda', 'Ngiya emsebenzini']
      },
      {
        id: 'zu-v111',
        type: 'multiple-choice',
        question: '"Ngipheka" means:',
        questionFr: '"Ngipheka" signifie:',
        correctAnswer: 'I cook',
        options: ['I cook', 'I play', 'I study', 'I go to work']
      },
      {
        id: 'zu-v112',
        type: 'type-answer',
        question: 'Type "I clean" in Zulu',
        questionFr: 'Tapez "Je nettoie" en Zulu',
        correctAnswer: 'Ngihlanza'
      },
      {
        id: 'zu-v113',
        type: 'multiple-choice',
        question: 'How do you say "I wash" in Zulu?',
        questionFr: 'Comment dit-on "Je lave" en Zulu?',
        correctAnswer: 'Ngigeza',
        options: ['Ngigeza', 'Ngihlanza', 'Ngipheka', 'Ngidlala']
      },
      {
        id: 'zu-v114',
        type: 'multiple-choice',
        question: 'What does "Ngigeza" mean?',
        questionFr: 'Que signifie "Ngigeza"?',
        correctAnswer: 'I wash',
        options: ['I wash', 'I clean', 'I cook', 'I play']
      },
      {
        id: 'zu-v115',
        type: 'type-answer',
        question: 'Type "I read" in Zulu',
        questionFr: 'Tapez "Je lis" en Zulu',
        correctAnswer: 'Ngifunda'
      },
      {
        id: 'zu-v116',
        type: 'multiple-choice',
        question: 'How do you say "I write" in Zulu?',
        questionFr: 'Comment dit-on "J\'écris" en Zulu?',
        correctAnswer: 'Ngibhala',
        options: ['Ngibhala', 'Ngifunda', 'Ngigeza', 'Ngihlanza']
      },
      {
        id: 'zu-v117',
        type: 'multiple-choice',
        question: 'What does "Ngibhala" mean?',
        questionFr: 'Que signifie "Ngibhala"?',
        correctAnswer: 'I write',
        options: ['I write', 'I read', 'I wash', 'I clean']
      },
      {
        id: 'zu-v118',
        type: 'type-answer',
        question: 'Type "I listen" in Zulu',
        questionFr: 'Tapez "J\'écoute" en Zulu',
        correctAnswer: 'Ngiyalalela'
      },
      {
        id: 'zu-v119',
        type: 'multiple-choice',
        question: 'How do you say "I speak" in Zulu?',
        questionFr: 'Comment dit-on "Je parle" en Zulu?',
        correctAnswer: 'Ngikhuluma',
        options: ['Ngikhuluma', 'Ngiyalalela', 'Ngibhala', 'Ngifunda']
      },
      {
        id: 'zu-v120',
        type: 'multiple-choice',
        question: 'What does "Ngikhuluma" mean?',
        questionFr: 'Que signifie "Ngikhuluma"?',
        correctAnswer: 'I speak',
        options: ['I speak', 'I listen', 'I write', 'I read']
      }
    ]
  },

  // STAGE 2 - MISSION 7: MORE PHRASES (20 questions, 10 will be randomly selected)
  {
    id: 'zu-vocab-7',
    type: 'vocabulary',
    title: 'More Phrases',
    titleFr: 'Plus de phrases',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'zu-v121',
        type: 'multiple-choice',
        question: 'How do you say "I am hungry" in Zulu?',
        questionFr: 'Comment dit-on "J\'ai faim" en Zulu?',
        correctAnswer: 'Ngilambile',
        options: ['Ngilambile', 'Ngomile', 'Ngikhathele', 'Ngishisa']
      },
      {
        id: 'zu-v122',
        type: 'multiple-choice',
        question: 'What does "Ngilambile" mean?',
        questionFr: 'Que signifie "Ngilambile"?',
        correctAnswer: 'I am hungry',
        options: ['I am hungry', 'I am thirsty', 'I am tired', 'I am hot']
      },
      {
        id: 'zu-v123',
        type: 'type-answer',
        question: 'Type "I am thirsty" in Zulu',
        questionFr: 'Tapez "J\'ai soif" en Zulu',
        correctAnswer: 'Ngomile'
      },
      {
        id: 'zu-v124',
        type: 'multiple-choice',
        question: 'How do you say "I am tired" in Zulu?',
        questionFr: 'Comment dit-on "Je suis fatigué" en Zulu?',
        correctAnswer: 'Ngikhathele',
        options: ['Ngikhathele', 'Ngilambile', 'Ngomile', 'Ngishisa']
      },
      {
        id: 'zu-v125',
        type: 'multiple-choice',
        question: '"Ngikhathele" means:',
        questionFr: '"Ngikhathele" signifie:',
        correctAnswer: 'I am tired',
        options: ['I am tired', 'I am hungry', 'I am thirsty', 'I am hot']
      },
      {
        id: 'zu-v126',
        type: 'type-answer',
        question: 'Type "I am hot" in Zulu',
        questionFr: 'Tapez "J\'ai chaud" en Zulu',
        correctAnswer: 'Ngizwa ukushisa',
        acceptedAnswers: ['Kuyashisa']
      },
      {
        id: 'zu-v127',
        type: 'multiple-choice',
        question: 'How do you say "I am cold" in Zulu?',
        questionFr: 'Comment dit-on "J\'ai froid" en Zulu?',
        correctAnswer: 'Ngiyagodola',
        acceptedAnswers: ['Ngizwa amakhaza'],
        options: ['Ngiyagodola', 'Ngishisa', 'Ngikhathele', 'Ngilambile']
      },
      {
        id: 'zu-v128',
        type: 'multiple-choice',
        question: 'What does "Ngiyagodola" mean?',
        questionFr: 'Que signifie "Ngiyagodola"?',
        correctAnswer: 'I am cold',
        options: ['I am cold', 'I am hot', 'I am tired', 'I am hungry']
      },
      {
        id: 'zu-v129',
        type: 'type-answer',
        question: 'Type "I am happy" in Zulu',
        questionFr: 'Tapez "Je suis heureux" en Zulu',
        correctAnswer: 'Ngiyajabula'
      },
      {
        id: 'zu-v130',
        type: 'multiple-choice',
        question: 'How do you say "I am sad" in Zulu?',
        questionFr: 'Comment dit-on "Je suis triste" en Zulu?',
        correctAnswer: 'Ngidabukile',
        options: ['Ngidabukile', 'Ngiyajabula', 'Ngibanda', 'Ngishisa']
      },
      {
        id: 'zu-v131',
        type: 'multiple-choice',
        question: '"Ngidabukile" means:',
        questionFr: '"Ngidabukile" signifie:',
        correctAnswer: 'I am sad',
        options: ['I am sad', 'I am happy', 'I am cold', 'I am hot']
      },
      {
        id: 'zu-v132',
        type: 'type-answer',
        question: 'Type "I am angry" in Zulu',
        questionFr: 'Tapez "Je suis en colère" en Zulu',
        correctAnswer: 'Ngithukuthele'
      },
      {
        id: 'zu-v133',
        type: 'multiple-choice',
        question: 'How do you say "I am sick" in Zulu?',
        questionFr: 'Comment dit-on "Je suis malade" en Zulu?',
        correctAnswer: 'Ngigula',
        options: ['Ngigula', 'Ngithukuthele', 'Ngidabukile', 'Ngiyajabula']
      },
      {
        id: 'zu-v134',
        type: 'multiple-choice',
        question: 'What does "Ngigula" mean?',
        questionFr: 'Que signifie "Ngigula"?',
        correctAnswer: 'I am sick',
        options: ['I am sick', 'I am angry', 'I am sad', 'I am happy']
      },
      {
        id: 'zu-v135',
        type: 'type-answer',
        question: 'Type "I am well" in Zulu',
        questionFr: 'Tapez "Je vais bien" en Zulu',
        correctAnswer: 'Ngiphilile'
      },
      {
        id: 'zu-v136',
        type: 'multiple-choice',
        question: 'How do you say "I am busy" in Zulu?',
        questionFr: 'Comment dit-on "Je suis occupé" en Zulu?',
        correctAnswer: 'Ngimatasa',
        options: ['Ngimatasa', 'Ngiphilile', 'Ngigula', 'Ngithukuthele']
      },
      {
        id: 'zu-v137',
        type: 'multiple-choice',
        question: 'What does "Ngimatasa" mean?',
        questionFr: 'Que signifie "Ngimatasa"?',
        correctAnswer: 'I am busy',
        options: ['I am busy', 'I am well', 'I am sick', 'I am angry']
      },
      {
        id: 'zu-v138',
        type: 'type-answer',
        question: 'Type "I am free" in Zulu',
        questionFr: 'Tapez "Je suis libre" en Zulu',
        correctAnswer: 'Anginamsebenzi'
      },
      {
        id: 'zu-v139',
        type: 'multiple-choice',
        question: 'How do you say "I am ready" in Zulu?',
        questionFr: 'Comment dit-on "Je suis prêt" en Zulu?',
        correctAnswer: 'Ngilungile',
        options: ['Ngilungile', 'Anginamsebenzi', 'Ngimatasa', 'Ngiphilile']
      },
      {
        id: 'zu-v140',
        type: 'multiple-choice',
        question: 'What does "Ngilungile" mean?',
        questionFr: 'Que signifie "Ngilungile"?',
        correctAnswer: 'I am ready',
        options: ['I am ready', 'I am free', 'I am busy', 'I am well']
      }
    ]
  },

  // ── STAGE 2: POLITE & FORMAL SPEECH ─────────────────────────────────────

  // Unit 1 — Please & Thank You
  {
    id: 'zu-s2-1',
    type: 'vocabulary',
    title: 'Please & Thank You',
    titleFr: 'S\'il vous plaît et Merci',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'zu-s2-1-1',
        type: 'multiple-choice',
        question: 'How do you say "please" in Zulu?',
        questionFr: 'Comment dit-on "s\'il vous plaît" en Zulu?',
        correctAnswer: 'Ngiyacela',
        options: ['Ngiyacela', 'Ngiyabonga', 'Kulungile', 'Sawubona']
      },
      {
        id: 'zu-s2-1-2',
        type: 'multiple-choice',
        question: 'What does "Ngiyabonga" mean?',
        questionFr: 'Que signifie "Ngiyabonga"?',
        correctAnswer: 'Thank you',
        options: ['Thank you', 'Please', 'Sorry', 'Welcome']
      },
      {
        id: 'zu-s2-1-3',
        type: 'multiple-choice',
        question: 'How do you say "thank you very much" in Zulu?',
        questionFr: 'Comment dit-on "merci beaucoup" en Zulu?',
        correctAnswer: 'Ngiyabonga kakhulu',
        options: ['Ngiyabonga kakhulu', 'Ngiyabonga', 'Ngiyacela', 'Kulungile']
      },
      {
        id: 'zu-s2-1-4',
        type: 'multiple-choice',
        question: 'What does "Kulungile" mean?',
        questionFr: 'Que signifie "Kulungile"?',
        correctAnswer: 'It\'s okay / You\'re welcome',
        options: ['It\'s okay / You\'re welcome', 'Thank you', 'Please', 'Sorry']
      },
      {
        id: 'zu-s2-1-5',
        type: 'multiple-choice',
        question: 'How do you say "well done" in Zulu?',
        questionFr: 'Comment dit-on "bien fait" en Zulu?',
        correctAnswer: 'Wenze kahle',
        options: ['Wenze kahle', 'Ngiyabonga', 'Kulungile', 'Ngiyacela']
      },
      {
        id: 'zu-s2-1-6',
        type: 'fill-blank',
        question: 'Complete: "Ngiya___" = please',
        questionFr: 'Complétez: "Ngiya___" = s\'il vous plaît',
        correctAnswer: 'cela',
        hint: 'The verb for requesting politely',
        hintFr: 'Le verbe pour demander poliment'
      },
      {
        id: 'zu-s2-1-7',
        type: 'multiple-choice',
        question: 'What does "Ngiyabonga kakhulu" mean?',
        questionFr: 'Que signifie "Ngiyabonga kakhulu"?',
        correctAnswer: 'Thank you very much',
        options: ['Thank you very much', 'Thank you', 'You\'re welcome', 'Well done']
      },
      {
        id: 'zu-s2-1-8',
        type: 'multiple-choice',
        question: 'In "Ngiyabonga kakhulu", what does "kakhulu" mean?',
        questionFr: 'Dans "Ngiyabonga kakhulu", que signifie "kakhulu"?',
        correctAnswer: 'Very much',
        options: ['Very much', 'A little', 'Again', 'Always']
      },
      {
        id: 'zu-s2-1-9',
        type: 'multiple-choice',
        question: 'How do you respond when someone thanks you?',
        questionFr: 'Comment répondre quand quelqu\'un vous remercie?',
        correctAnswer: 'Kulungile',
        options: ['Kulungile', 'Ngiyabonga', 'Ngiyacela', 'Wenze kahle']
      },
      {
        id: 'zu-s2-1-10',
        type: 'multiple-choice',
        question: 'How do you formally say "I am grateful" in Zulu?',
        questionFr: 'Comment dire formellement "je suis reconnaissant" en Zulu?',
        correctAnswer: 'Ngibonga kakhulu',
        options: ['Ngibonga kakhulu', 'Ngiyacela', 'Kulungile', 'Wenze kahle']
      },
      {
        id: 'zu-s2-1-11',
        type: 'type-answer',
        question: 'Type "thank you" in Zulu',
        questionFr: 'Tapez "merci" en Zulu',
        correctAnswer: 'Ngiyabonga'
      },
      {
        id: 'zu-s2-1-12',
        type: 'multiple-choice',
        question: 'What does "Wenze kahle" literally mean?',
        questionFr: 'Que signifie littéralement "Wenze kahle"?',
        correctAnswer: 'You did well',
        options: ['You did well', 'You are here', 'You are welcome', 'You are kind']
      },
      {
        id: 'zu-s2-1-13',
        type: 'multiple-choice',
        question: 'How do you say "please give me" in Zulu?',
        questionFr: 'Comment dit-on "donnez-moi s\'il vous plaît" en Zulu?',
        correctAnswer: 'Ngicela unginike',
        options: ['Ngicela unginike', 'Ngiyabonga', 'Kulungile', 'Wenze kahle']
      },
      {
        id: 'zu-s2-1-14',
        type: 'multiple-choice',
        question: 'What does "Ngiyacela" mean?',
        questionFr: 'Que signifie "Ngiyacela"?',
        correctAnswer: 'Please / I request',
        options: ['Please / I request', 'Thank you', 'I agree', 'I am sorry']
      },
      {
        id: 'zu-s2-1-15',
        type: 'fill-blank',
        question: 'Complete: "Ngiyabonga ___" = thank you very much',
        questionFr: 'Complétez: "Ngiyabonga ___" = merci beaucoup',
        correctAnswer: 'kakhulu',
        hint: 'The Zulu word for "very much"',
        hintFr: 'Le mot zulu pour "beaucoup"'
      },
      {
        id: 'zu-s2-1-16',
        type: 'multiple-choice',
        question: 'Which Zulu phrase acknowledges good work?',
        questionFr: 'Quelle phrase zulu reconnaît un bon travail?',
        correctAnswer: 'Wenze kahle',
        options: ['Wenze kahle', 'Ngiyabonga', 'Ngiyacela', 'Kulungile']
      },
      {
        id: 'zu-s2-1-17',
        type: 'multiple-choice',
        question: 'How do you say "please sit down" in Zulu?',
        questionFr: 'Comment dit-on "veuillez vous asseoir" en Zulu?',
        correctAnswer: 'Ngicela uhlale',
        options: ['Ngicela uhlale', 'Ngiyabonga', 'Wenze kahle', 'Kulungile']
      },
      {
        id: 'zu-s2-1-18',
        type: 'multiple-choice',
        question: 'What is the difference between "Ngiyabonga" and "Ngiyabonga kakhulu"?',
        questionFr: 'Quelle est la différence entre "Ngiyabonga" et "Ngiyabonga kakhulu"?',
        correctAnswer: '"Ngiyabonga kakhulu" is more emphatic',
        options: ['"Ngiyabonga kakhulu" is more emphatic', '"Ngiyabonga" is more formal', 'They mean the same thing', '"Ngiyabonga kakhulu" is for elders only']
      },
      {
        id: 'zu-s2-1-19',
        type: 'multiple-choice',
        question: 'In Zulu, "Kulungile" can also mean:',
        questionFr: 'En Zulu, "Kulungile" peut aussi signifier:',
        correctAnswer: 'It\'s fine / No problem',
        options: ['It\'s fine / No problem', 'You\'re right', 'Go ahead', 'I agree']
      },
      {
        id: 'zu-s2-1-20',
        type: 'type-answer',
        question: 'Type "you\'re welcome" in Zulu',
        questionFr: 'Tapez "de rien" en Zulu',
        correctAnswer: 'Kulungile'
      }
    ]
  },

  // Unit 2 — Apologies & Forgiveness
  {
    id: 'zu-s2-2',
    type: 'vocabulary',
    title: 'Apologies & Forgiveness',
    titleFr: 'Excuses et Pardon',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'zu-s2-2-1',
        type: 'multiple-choice',
        question: 'How do you say "sorry" in Zulu?',
        questionFr: 'Comment dit-on "désolé" en Zulu?',
        correctAnswer: 'Uxolo',
        options: ['Uxolo', 'Ngixolele', 'Kulungile', 'Ngiyacela']
      },
      {
        id: 'zu-s2-2-2',
        type: 'multiple-choice',
        question: 'What does "Ngixolele" mean?',
        questionFr: 'Que signifie "Ngixolele"?',
        correctAnswer: 'Forgive me',
        options: ['Forgive me', 'Sorry', 'No problem', 'I\'m okay']
      },
      {
        id: 'zu-s2-2-3',
        type: 'multiple-choice',
        question: 'How do you say "no problem" in Zulu?',
        questionFr: 'Comment dit-on "pas de problème" en Zulu?',
        correctAnswer: 'Akukho ndaba',
        options: ['Akukho ndaba', 'Uxolo', 'Ngixolele', 'Kulungile']
      },
      {
        id: 'zu-s2-2-4',
        type: 'multiple-choice',
        question: 'What does "Uxolo" mean?',
        questionFr: 'Que signifie "Uxolo"?',
        correctAnswer: 'Sorry / Peace',
        options: ['Sorry / Peace', 'Forgive me', 'No problem', 'It\'s okay']
      },
      {
        id: 'zu-s2-2-5',
        type: 'multiple-choice',
        question: 'How do you say "it\'s okay" in Zulu?',
        questionFr: 'Comment dit-on "c\'est bon" en Zulu?',
        correctAnswer: 'Kulungile',
        options: ['Kulungile', 'Uxolo', 'Ngixolele', 'Akukho ndaba']
      },
      {
        id: 'zu-s2-2-6',
        type: 'fill-blank',
        question: 'Complete: "Ngi___" = forgive me',
        questionFr: 'Complétez: "Ngi___" = pardonnez-moi',
        correctAnswer: 'xolele',
        hint: 'The verb for forgiveness',
        hintFr: 'Le verbe pour le pardon'
      },
      {
        id: 'zu-s2-2-7',
        type: 'multiple-choice',
        question: 'What does "Ngiyaxolisa" mean?',
        questionFr: 'Que signifie "Ngiyaxolisa"?',
        correctAnswer: 'I apologize',
        options: ['I apologize', 'I forgive', 'I agree', 'I understand']
      },
      {
        id: 'zu-s2-2-8',
        type: 'multiple-choice',
        question: 'In Zulu, "Uxolo" is also the word for:',
        questionFr: 'En Zulu, "Uxolo" est aussi le mot pour:',
        correctAnswer: 'Peace',
        options: ['Peace', 'Love', 'Joy', 'Hope']
      },
      {
        id: 'zu-s2-2-9',
        type: 'multiple-choice',
        question: 'How do you accept an apology in Zulu?',
        questionFr: 'Comment accepter une excuse en Zulu?',
        correctAnswer: 'Kulungile',
        options: ['Kulungile', 'Uxolo', 'Ngixolele', 'Ngiyacela']
      },
      {
        id: 'zu-s2-2-10',
        type: 'multiple-choice',
        question: 'What does "Akukho ndaba" mean?',
        questionFr: 'Que signifie "Akukho ndaba"?',
        correctAnswer: 'No problem / Never mind',
        options: ['No problem / Never mind', 'I am sorry', 'Forgive me', 'It is fine']
      },
      {
        id: 'zu-s2-2-11',
        type: 'type-answer',
        question: 'Type "forgive me" in Zulu',
        questionFr: 'Tapez "pardonnez-moi" en Zulu',
        correctAnswer: 'Ngixolele'
      },
      {
        id: 'zu-s2-2-12',
        type: 'multiple-choice',
        question: 'What does "Ngiyaxolisa" achieve?',
        questionFr: 'Qu\'exprime "Ngiyaxolisa"?',
        correctAnswer: 'It formally expresses an apology',
        options: ['It formally expresses an apology', 'It requests forgiveness', 'It accepts an apology', 'It greets someone']
      },
      {
        id: 'zu-s2-2-13',
        type: 'multiple-choice',
        question: 'How do you say "I\'m deeply sorry" in Zulu?',
        questionFr: 'Comment dire "je suis profondément désolé" en Zulu?',
        correctAnswer: 'Ngiyaxolisa kakhulu',
        options: ['Ngiyaxolisa kakhulu', 'Uxolo kakhulu', 'Ngixolele kakhulu', 'Kulungile kakhulu']
      },
      {
        id: 'zu-s2-2-14',
        type: 'multiple-choice',
        question: 'What does "Xola" mean on its own?',
        questionFr: 'Que signifie "Xola" seul?',
        correctAnswer: 'Be calm / Forgive (informal)',
        options: ['Be calm / Forgive (informal)', 'Come here', 'Sit down', 'Thank you']
      },
      {
        id: 'zu-s2-2-15',
        type: 'fill-blank',
        question: 'Complete: "U___" = sorry (informal)',
        questionFr: 'Complétez: "U___" = désolé (informel)',
        correctAnswer: 'xolo',
        hint: 'A single-word apology',
        hintFr: 'Une excuse en un seul mot'
      },
      {
        id: 'zu-s2-2-16',
        type: 'multiple-choice',
        question: 'In Zulu culture, apologizing starts with:',
        questionFr: 'Dans la culture zulu, les excuses commencent par:',
        correctAnswer: 'Uxolo',
        options: ['Uxolo', 'Ngiyabonga', 'Sawubona', 'Kulungile']
      },
      {
        id: 'zu-s2-2-17',
        type: 'multiple-choice',
        question: 'What does "Ngikhuluma ngokukhulu ukuzisola" mean?',
        questionFr: 'Que signifie "Ngikhuluma ngokukhulu ukuzisola"?',
        correctAnswer: 'I speak with great regret',
        options: ['I speak with great regret', 'I speak slowly', 'I speak clearly', 'I speak honestly']
      },
      {
        id: 'zu-s2-2-18',
        type: 'multiple-choice',
        question: 'How do you reassure someone after an accident?',
        questionFr: 'Comment rassurer quelqu\'un après un accident?',
        correctAnswer: 'Kulungile, akukho ndaba',
        options: ['Kulungile, akukho ndaba', 'Uxolo, ngixolele', 'Ngiyabonga, wenze kahle', 'Sawubona, ngiyacela']
      },
      {
        id: 'zu-s2-2-19',
        type: 'multiple-choice',
        question: 'What does "Ukuxolela" mean?',
        questionFr: 'Que signifie "Ukuxolela"?',
        correctAnswer: 'Forgiveness',
        options: ['Forgiveness', 'Apology', 'Peace', 'Kindness']
      },
      {
        id: 'zu-s2-2-20',
        type: 'type-answer',
        question: 'Type "sorry" in Zulu',
        questionFr: 'Tapez "désolé" en Zulu',
        correctAnswer: 'Uxolo'
      }
    ]
  },

  // Unit 3 — Yes, No & Agreement
  {
    id: 'zu-s2-3',
    type: 'vocabulary',
    title: 'Yes, No & Agreement',
    titleFr: 'Oui, Non et Accord',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'zu-s2-3-1',
        type: 'multiple-choice',
        question: 'How do you say "yes" in Zulu?',
        questionFr: 'Comment dit-on "oui" en Zulu?',
        correctAnswer: 'Yebo',
        options: ['Yebo', 'Cha', 'Mhlawumbe', 'Kulungile']
      },
      {
        id: 'zu-s2-3-2',
        type: 'multiple-choice',
        question: 'How do you say "no" in Zulu?',
        questionFr: 'Comment dit-on "non" en Zulu?',
        correctAnswer: 'Cha',
        options: ['Cha', 'Yebo', 'Mhlawumbe', 'Ngiyavuma']
      },
      {
        id: 'zu-s2-3-3',
        type: 'multiple-choice',
        question: 'What does "Yebo ngempela" mean?',
        questionFr: 'Que signifie "Yebo ngempela"?',
        correctAnswer: 'Yes indeed / Absolutely',
        options: ['Yes indeed / Absolutely', 'Yes please', 'Yes of course', 'Yes maybe']
      },
      {
        id: 'zu-s2-3-4',
        type: 'multiple-choice',
        question: 'How do you say "maybe" in Zulu?',
        questionFr: 'Comment dit-on "peut-être" en Zulu?',
        correctAnswer: 'Mhlawumbe',
        options: ['Mhlawumbe', 'Yebo', 'Cha', 'Ngiyavuma']
      },
      {
        id: 'zu-s2-3-5',
        type: 'multiple-choice',
        question: 'What does "Ngiyavuma" mean?',
        questionFr: 'Que signifie "Ngiyavuma"?',
        correctAnswer: 'I agree',
        options: ['I agree', 'I disagree', 'I understand', 'I know']
      },
      {
        id: 'zu-s2-3-6',
        type: 'multiple-choice',
        question: 'How do you say "of course" in Zulu?',
        questionFr: 'Comment dit-on "bien sûr" en Zulu?',
        correctAnswer: 'Ngempela',
        options: ['Ngempela', 'Mhlawumbe', 'Cha', 'Yebo']
      },
      {
        id: 'zu-s2-3-7',
        type: 'fill-blank',
        question: 'Complete: "Yebo ___" = yes indeed',
        questionFr: 'Complétez: "Yebo ___" = oui vraiment',
        correctAnswer: 'ngempela',
        hint: 'The word meaning "truly/indeed"',
        hintFr: 'Le mot signifiant "vraiment"'
      },
      {
        id: 'zu-s2-3-8',
        type: 'multiple-choice',
        question: 'What does "Angivumi" mean?',
        questionFr: 'Que signifie "Angivumi"?',
        correctAnswer: 'I don\'t agree',
        options: ['I don\'t agree', 'I agree', 'I don\'t know', 'I don\'t want']
      },
      {
        id: 'zu-s2-3-9',
        type: 'multiple-choice',
        question: 'How do you say "that is correct" in Zulu?',
        questionFr: 'Comment dit-on "c\'est correct" en Zulu?',
        correctAnswer: 'Kulungile / Kunjalo',
        options: ['Kulungile / Kunjalo', 'Yebo yebo', 'Ngempela', 'Mhlawumbe']
      },
      {
        id: 'zu-s2-3-10',
        type: 'multiple-choice',
        question: 'What does "Nami" mean?',
        questionFr: 'Que signifie "Nami"?',
        correctAnswer: 'Me too',
        options: ['Me too', 'You too', 'Us too', 'Them too']
      },
      {
        id: 'zu-s2-3-11',
        type: 'type-answer',
        question: 'Type "yes" in Zulu',
        questionFr: 'Tapez "oui" en Zulu',
        correctAnswer: 'Yebo'
      },
      {
        id: 'zu-s2-3-12',
        type: 'multiple-choice',
        question: 'How do you express "me too" in Zulu?',
        questionFr: 'Comment dire "moi aussi" en Zulu?',
        correctAnswer: 'Nami',
        options: ['Nami', 'Nabo', 'Nawe', 'Naye']
      },
      {
        id: 'zu-s2-3-13',
        type: 'multiple-choice',
        question: 'What does "Kunjalo" mean?',
        questionFr: 'Que signifie "Kunjalo"?',
        correctAnswer: 'That\'s right / Indeed',
        options: ['That\'s right / Indeed', 'That\'s wrong', 'That\'s good', 'That\'s enough']
      },
      {
        id: 'zu-s2-3-14',
        type: 'multiple-choice',
        question: 'What does "Cha" mean?',
        questionFr: 'Que signifie "Cha"?',
        correctAnswer: 'No',
        options: ['No', 'Yes', 'Maybe', 'Never']
      },
      {
        id: 'zu-s2-3-15',
        type: 'fill-blank',
        question: 'Complete: "Ngiya___" = I agree',
        questionFr: 'Complétez: "Ngiya___" = je suis d\'accord',
        correctAnswer: 'vuma',
        hint: 'The verb for agreeing/accepting',
        hintFr: 'Le verbe pour accepter/être d\'accord'
      },
      {
        id: 'zu-s2-3-16',
        type: 'multiple-choice',
        question: 'How do you say "I think so" in Zulu?',
        questionFr: 'Comment dit-on "je pense que oui" en Zulu?',
        correctAnswer: 'Ngicabanga ukuthi kunjalo',
        options: ['Ngicabanga ukuthi kunjalo', 'Mhlawumbe kunjalo', 'Yebo ngempela', 'Ngiyavuma']
      },
      {
        id: 'zu-s2-3-17',
        type: 'multiple-choice',
        question: 'Which phrase shows the strongest agreement?',
        questionFr: 'Quelle phrase montre l\'accord le plus fort?',
        correctAnswer: 'Yebo ngempela',
        options: ['Yebo ngempela', 'Mhlawumbe', 'Ngiyavuma', 'Kunjalo']
      },
      {
        id: 'zu-s2-3-18',
        type: 'multiple-choice',
        question: 'How do you say "maybe" in Zulu?',
        questionFr: 'Comment dit-on "peut-être" en Zulu?',
        correctAnswer: 'Mhlawumbe',
        options: ['Mhlawumbe', 'Yebo', 'Cha', 'Kunjalo']
      },
      {
        id: 'zu-s2-3-19',
        type: 'multiple-choice',
        question: 'What does "Angivumi" signal?',
        questionFr: 'Qu\'indique "Angivumi"?',
        correctAnswer: 'Disagreement or refusal',
        options: ['Disagreement or refusal', 'Agreement', 'Confusion', 'Surprise']
      },
      {
        id: 'zu-s2-3-20',
        type: 'type-answer',
        question: 'Type "of course" in Zulu',
        questionFr: 'Tapez "bien sûr" en Zulu',
        correctAnswer: 'Ngempela'
      }
    ]
  },

  // Unit 4 — Welcome & Hospitality
  {
    id: 'zu-s2-4',
    type: 'vocabulary',
    title: 'Welcome & Hospitality',
    titleFr: 'Bienvenue et Hospitalité',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'zu-s2-4-1',
        type: 'multiple-choice',
        question: 'How do you say "welcome" in Zulu?',
        questionFr: 'Comment dit-on "bienvenue" en Zulu?',
        correctAnswer: 'Wamukelekile',
        options: ['Wamukelekile', 'Ngena', 'Hlala', 'Ngiyabonga']
      },
      {
        id: 'zu-s2-4-2',
        type: 'multiple-choice',
        question: 'What does "Ngena" mean?',
        questionFr: 'Que signifie "Ngena"?',
        correctAnswer: 'Come in',
        options: ['Come in', 'Sit down', 'Welcome', 'Eat']
      },
      {
        id: 'zu-s2-4-3',
        type: 'multiple-choice',
        question: 'How do you say "sit down" in Zulu?',
        questionFr: 'Comment dit-on "asseyez-vous" en Zulu?',
        correctAnswer: 'Hlala',
        options: ['Hlala', 'Ngena', 'Wamukelekile', 'Dlula']
      },
      {
        id: 'zu-s2-4-4',
        type: 'multiple-choice',
        question: 'What does "Yidla" mean?',
        questionFr: 'Que signifie "Yidla"?',
        correctAnswer: 'Please eat',
        options: ['Please eat', 'Please sit', 'Come in', 'Welcome']
      },
      {
        id: 'zu-s2-4-5',
        type: 'multiple-choice',
        question: 'How do you say "let me help you" in Zulu?',
        questionFr: 'Comment dit-on "laissez-moi vous aider" en Zulu?',
        correctAnswer: 'Ake ngikusize',
        options: ['Ake ngikusize', 'Ngiyabonga', 'Wamukelekile', 'Ngiyacela']
      },
      {
        id: 'zu-s2-4-6',
        type: 'fill-blank',
        question: 'Complete: "Wamukel___" = welcome',
        questionFr: 'Complétez: "Wamukel___" = bienvenue',
        correctAnswer: 'ekile',
        hint: 'The Zulu word for welcome is a past-tense form',
        hintFr: 'Le mot zulu pour bienvenue est une forme passée'
      },
      {
        id: 'zu-s2-4-7',
        type: 'multiple-choice',
        question: 'What does "Ikhaya lethu yikhaya lakho" mean?',
        questionFr: 'Que signifie "Ikhaya lethu yikhaya lakho"?',
        correctAnswer: 'Our home is your home',
        options: ['Our home is your home', 'Welcome to our home', 'Please come inside', 'Sit and eat']
      },
      {
        id: 'zu-s2-4-8',
        type: 'multiple-choice',
        question: 'How do you offer food to a guest in Zulu?',
        questionFr: 'Comment offrir de la nourriture à un invité en Zulu?',
        correctAnswer: 'Yidla',
        options: ['Yidla', 'Hlala', 'Ngena', 'Wamukelekile']
      },
      {
        id: 'zu-s2-4-9',
        type: 'multiple-choice',
        question: 'What does "Hlala" mean?',
        questionFr: 'Que signifie "Hlala"?',
        correctAnswer: 'Sit / Stay',
        options: ['Sit / Stay', 'Come in', 'Welcome', 'Eat']
      },
      {
        id: 'zu-s2-4-10',
        type: 'multiple-choice',
        question: 'When a visitor arrives, you say:',
        questionFr: 'Quand un visiteur arrive, vous dites:',
        correctAnswer: 'Wamukelekile',
        options: ['Wamukelekile', 'Sala kahle', 'Ngiyabonga', 'Kulungile']
      },
      {
        id: 'zu-s2-4-11',
        type: 'type-answer',
        question: 'Type "welcome" in Zulu',
        questionFr: 'Tapez "bienvenue" en Zulu',
        correctAnswer: 'Wamukelekile'
      },
      {
        id: 'zu-s2-4-12',
        type: 'multiple-choice',
        question: 'What does "Ngena" literally mean?',
        questionFr: 'Que signifie littéralement "Ngena"?',
        correctAnswer: 'Enter',
        options: ['Enter', 'Stay', 'Go', 'Eat']
      },
      {
        id: 'zu-s2-4-13',
        type: 'multiple-choice',
        question: 'How do you say "please come in and sit"?',
        questionFr: 'Comment dit-on "veuillez entrer et vous asseoir"?',
        correctAnswer: 'Ngena, uhlale',
        options: ['Ngena, uhlale', 'Wamukelekile, yidla', 'Hlala, ngena', 'Yidla, ngena']
      },
      {
        id: 'zu-s2-4-14',
        type: 'multiple-choice',
        question: 'What does "Thatha" mean when offering something?',
        questionFr: 'Que signifie "Thatha" quand on offre quelque chose?',
        correctAnswer: 'Take this',
        options: ['Take this', 'Give this', 'Eat this', 'Drink this']
      },
      {
        id: 'zu-s2-4-15',
        type: 'fill-blank',
        question: 'Complete: "Ake ngiku___" = let me help you',
        questionFr: 'Complétez: "Ake ngiku___" = laissez-moi vous aider',
        correctAnswer: 'size',
        hint: 'The verb for helping',
        hintFr: 'Le verbe pour aider'
      },
      {
        id: 'zu-s2-4-16',
        type: 'multiple-choice',
        question: 'Which phrase expresses Zulu hospitality?',
        questionFr: 'Quelle phrase exprime l\'hospitalité zulu?',
        correctAnswer: 'Izindlu zethu ziyindlu yakho',
        options: ['Izindlu zethu ziyindlu yakho', 'Wamukelekile', 'Ngena', 'Hlala']
      },
      {
        id: 'zu-s2-4-17',
        type: 'multiple-choice',
        question: 'What does "Wamukelwa" mean?',
        questionFr: 'Que signifie "Wamukelwa"?',
        correctAnswer: 'You are received / You are welcomed',
        options: ['You are received / You are welcomed', 'You are eating', 'You are sitting', 'You are coming']
      },
      {
        id: 'zu-s2-4-18',
        type: 'multiple-choice',
        question: 'How do you say "please drink" in Zulu?',
        questionFr: 'Comment dit-on "veuillez boire" en Zulu?',
        correctAnswer: 'Phuza',
        options: ['Phuza', 'Yidla', 'Hlala', 'Ngena']
      },
      {
        id: 'zu-s2-4-19',
        type: 'multiple-choice',
        question: 'Which word is used to invite someone inside?',
        questionFr: 'Quel mot est utilisé pour inviter quelqu\'un à entrer?',
        correctAnswer: 'Ngena',
        options: ['Ngena', 'Hlala', 'Wamukelekile', 'Yidla']
      },
      {
        id: 'zu-s2-4-20',
        type: 'type-answer',
        question: 'Type "come in" in Zulu',
        questionFr: 'Tapez "entrez" en Zulu',
        correctAnswer: 'Ngena'
      }
    ]
  },

  // Unit 5 — Making Polite Requests
  {
    id: 'zu-s2-5',
    type: 'vocabulary',
    title: 'Making Polite Requests',
    titleFr: 'Formuler des Demandes Polies',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'zu-s2-5-1',
        type: 'multiple-choice',
        question: 'How do you say "I want" in Zulu?',
        questionFr: 'Comment dit-on "je veux" en Zulu?',
        correctAnswer: 'Ngifuna',
        options: ['Ngifuna', 'Ngidinga', 'Ngicela', 'Ngiyacela']
      },
      {
        id: 'zu-s2-5-2',
        type: 'multiple-choice',
        question: 'What does "Ngidinga" mean?',
        questionFr: 'Que signifie "Ngidinga"?',
        correctAnswer: 'I need',
        options: ['I need', 'I want', 'I have', 'I go']
      },
      {
        id: 'zu-s2-5-3',
        type: 'multiple-choice',
        question: 'How do you ask "can you help me?" in Zulu?',
        questionFr: 'Comment demander "pouvez-vous m\'aider?" en Zulu?',
        correctAnswer: 'Ungangisiza?',
        options: ['Ungangisiza?', 'Ngifuna usizo', 'Ngicela ukusiza', 'Ngiyacela']
      },
      {
        id: 'zu-s2-5-4',
        type: 'multiple-choice',
        question: 'What does "Ngicela usizo" mean?',
        questionFr: 'Que signifie "Ngicela usizo"?',
        correctAnswer: 'Please help me / I request help',
        options: ['Please help me / I request help', 'Please come here', 'Please wait', 'Please sit']
      },
      {
        id: 'zu-s2-5-5',
        type: 'multiple-choice',
        question: 'How do you say "I am looking for" in Zulu?',
        questionFr: 'Comment dit-on "je cherche" en Zulu?',
        correctAnswer: 'Ngifuna / Ngidinga',
        options: ['Ngifuna / Ngidinga', 'Ngihamba', 'Ngiya', 'Ngifike']
      },
      {
        id: 'zu-s2-5-6',
        type: 'fill-blank',
        question: 'Complete: "Ngi___" = I want',
        questionFr: 'Complétez: "Ngi___" = je veux',
        correctAnswer: 'funa',
        hint: 'The verb for wanting',
        hintFr: 'Le verbe pour vouloir'
      },
      {
        id: 'zu-s2-5-7',
        type: 'multiple-choice',
        question: 'What does "Ungangisiza?" mean?',
        questionFr: 'Que signifie "Ungangisiza?"?',
        correctAnswer: 'Can you help me?',
        options: ['Can you help me?', 'Do you need help?', 'Can I help you?', 'Are you helping me?']
      },
      {
        id: 'zu-s2-5-8',
        type: 'multiple-choice',
        question: 'How do you say "I need water" in Zulu?',
        questionFr: 'Comment dit-on "j\'ai besoin d\'eau" en Zulu?',
        correctAnswer: 'Ngidinga amanzi',
        options: ['Ngidinga amanzi', 'Ngifuna amanzi', 'Ngicela amanzi', 'Ngiphuza amanzi']
      },
      {
        id: 'zu-s2-5-9',
        type: 'multiple-choice',
        question: 'What does "Ngifuna" mean?',
        questionFr: 'Que signifie "Ngifuna"?',
        correctAnswer: 'I want',
        options: ['I want', 'I need', 'I have', 'I see']
      },
      {
        id: 'zu-s2-5-10',
        type: 'multiple-choice',
        question: 'How do you politely say "please give me" in Zulu?',
        questionFr: 'Comment dire poliment "donnez-moi s\'il vous plaît" en Zulu?',
        correctAnswer: 'Ngicela unginike',
        options: ['Ngicela unginike', 'Ngifuna okunika', 'Ngidinga unike', 'Ngiyacela unike']
      },
      {
        id: 'zu-s2-5-11',
        type: 'type-answer',
        question: 'Type "I need" in Zulu',
        questionFr: 'Tapez "j\'ai besoin" en Zulu',
        correctAnswer: 'Ngidinga'
      },
      {
        id: 'zu-s2-5-12',
        type: 'multiple-choice',
        question: 'What is the difference between "Ngifuna" and "Ngidinga"?',
        questionFr: 'Quelle est la différence entre "Ngifuna" et "Ngidinga"?',
        correctAnswer: '"Ngifuna" = want, "Ngidinga" = need',
        options: ['"Ngifuna" = want, "Ngidinga" = need', '"Ngifuna" = need, "Ngidinga" = want', 'They mean the same thing', '"Ngidinga" is more polite']
      },
      {
        id: 'zu-s2-5-13',
        type: 'multiple-choice',
        question: 'How do you say "please help me" in Zulu?',
        questionFr: 'Comment dit-on "aidez-moi s\'il vous plaît" en Zulu?',
        correctAnswer: 'Ngicela usizo',
        options: ['Ngicela usizo', 'Ngifuna ukusiza', 'Ungangisiza', 'Ngidinga wena']
      },
      {
        id: 'zu-s2-5-14',
        type: 'multiple-choice',
        question: 'What does "Ngicela" mean at the start of a request?',
        questionFr: 'Que signifie "Ngicela" au début d\'une demande?',
        correctAnswer: 'Please / I request',
        options: ['Please / I request', 'I want', 'I need', 'Thank you']
      },
      {
        id: 'zu-s2-5-15',
        type: 'fill-blank',
        question: 'Complete: "Ngi___" = I need',
        questionFr: 'Complétez: "Ngi___" = j\'ai besoin',
        correctAnswer: 'dinga',
        hint: 'The Zulu verb for needing',
        hintFr: 'Le verbe zulu pour avoir besoin'
      },
      {
        id: 'zu-s2-5-16',
        type: 'multiple-choice',
        question: 'How do you say "can you please?" in Zulu?',
        questionFr: 'Comment dit-on "pouvez-vous s\'il vous plaît?" en Zulu?',
        correctAnswer: 'Ungakwazi...?',
        options: ['Ungakwazi...?', 'Ungafuna?', 'Unganika?', 'Ungadinga?']
      },
      {
        id: 'zu-s2-5-17',
        type: 'multiple-choice',
        question: 'What does "Usizo" mean?',
        questionFr: 'Que signifie "Usizo"?',
        correctAnswer: 'Help / Assistance',
        options: ['Help / Assistance', 'Water', 'Food', 'Place']
      },
      {
        id: 'zu-s2-5-18',
        type: 'multiple-choice',
        question: 'How do you say "I want to go" in Zulu?',
        questionFr: 'Comment dit-on "je veux partir" en Zulu?',
        correctAnswer: 'Ngifuna ukuhamba',
        options: ['Ngifuna ukuhamba', 'Ngidinga ukuhamba', 'Ngicela ukuhamba', 'Ngiyahamba']
      },
      {
        id: 'zu-s2-5-19',
        type: 'multiple-choice',
        question: 'Which phrase is used to begin a polite request?',
        questionFr: 'Quelle phrase est utilisée pour commencer une demande polie?',
        correctAnswer: 'Ngicela',
        options: ['Ngicela', 'Ngifuna', 'Ngidinga', 'Ngiyabonga']
      },
      {
        id: 'zu-s2-5-20',
        type: 'type-answer',
        question: 'Type "please help me" in Zulu',
        questionFr: 'Tapez "aidez-moi s\'il vous plaît" en Zulu',
        correctAnswer: 'Ngicela usizo'
      }
    ]
  },

  // Unit 6 — Compliments & Encouragement
  {
    id: 'zu-s2-6',
    type: 'vocabulary',
    title: 'Compliments & Encouragement',
    titleFr: 'Compliments et Encouragement',
    level: 2,
    xpReward: 15,
    exercises: [
      {
        id: 'zu-s2-6-1',
        type: 'multiple-choice',
        question: 'How do you say "well done" in Zulu?',
        questionFr: 'Comment dit-on "bien fait" en Zulu?',
        correctAnswer: 'Wenze kahle',
        options: ['Wenze kahle', 'Muhle', 'Ngiyajabula', 'Kulungile']
      },
      {
        id: 'zu-s2-6-2',
        type: 'multiple-choice',
        question: 'What does "Muhle" mean?',
        questionFr: 'Que signifie "Muhle"?',
        correctAnswer: 'Beautiful / Good-looking',
        options: ['Beautiful / Good-looking', 'Smart', 'Strong', 'Kind']
      },
      {
        id: 'zu-s2-6-3',
        type: 'multiple-choice',
        question: 'How do you say "you are smart" in Zulu?',
        questionFr: 'Comment dit-on "tu es intelligent" en Zulu?',
        correctAnswer: 'Uhlakanipha',
        options: ['Uhlakanipha', 'Umuhle', 'Unamandla', 'Unomusa']
      },
      {
        id: 'zu-s2-6-4',
        type: 'multiple-choice',
        question: 'What does "Ngiyajabula" mean?',
        questionFr: 'Que signifie "Ngiyajabula"?',
        correctAnswer: 'I am happy',
        options: ['I am happy', 'I am sad', 'I am tired', 'I am ready']
      },
      {
        id: 'zu-s2-6-5',
        type: 'multiple-choice',
        question: 'How do you say "very good" in Zulu?',
        questionFr: 'Comment dit-on "très bien" en Zulu?',
        correctAnswer: 'Kuhle kakhulu',
        options: ['Kuhle kakhulu', 'Wenze kahle kakhulu', 'Muhle kakhulu', 'Yebo kakhulu']
      },
      {
        id: 'zu-s2-6-6',
        type: 'fill-blank',
        question: 'Complete: "Wenze ___" = well done',
        questionFr: 'Complétez: "Wenze ___" = bien fait',
        correctAnswer: 'kahle',
        hint: 'The word meaning "well/nicely"',
        hintFr: 'Le mot signifiant "bien"'
      },
      {
        id: 'zu-s2-6-7',
        type: 'multiple-choice',
        question: 'How do you say "you are beautiful" in Zulu?',
        questionFr: 'Comment dit-on "tu es beau/belle" en Zulu?',
        correctAnswer: 'Umuhle',
        options: ['Umuhle', 'Uhlakanipha', 'Unamandla', 'Unomusa']
      },
      {
        id: 'zu-s2-6-8',
        type: 'multiple-choice',
        question: 'What does "Unamandla" mean?',
        questionFr: 'Que signifie "Unamandla"?',
        correctAnswer: 'You are strong',
        options: ['You are strong', 'You are smart', 'You are beautiful', 'You are kind']
      },
      {
        id: 'zu-s2-6-9',
        type: 'multiple-choice',
        question: 'How do you encourage someone in Zulu?',
        questionFr: 'Comment encourager quelqu\'un en Zulu?',
        correctAnswer: 'Qhubeka, wenza kahle',
        options: ['Qhubeka, wenza kahle', 'Yebo, kulungile', 'Ngiyabonga, muhle', 'Uxolo, ngena']
      },
      {
        id: 'zu-s2-6-10',
        type: 'multiple-choice',
        question: 'What does "Ngiyakuthanda" mean?',
        questionFr: 'Que signifie "Ngiyakuthanda"?',
        correctAnswer: 'I love you / I like you',
        options: ['I love you / I like you', 'I see you', 'I need you', 'I thank you']
      },
      {
        id: 'zu-s2-6-11',
        type: 'type-answer',
        question: 'Type "beautiful" in Zulu',
        questionFr: 'Tapez "beau/belle" en Zulu',
        correctAnswer: 'Muhle'
      },
      {
        id: 'zu-s2-6-12',
        type: 'multiple-choice',
        question: 'What does "Unomusa" mean?',
        questionFr: 'Que signifie "Unomusa"?',
        correctAnswer: 'You are kind',
        options: ['You are kind', 'You are smart', 'You are strong', 'You are beautiful']
      },
      {
        id: 'zu-s2-6-13',
        type: 'multiple-choice',
        question: 'How do you say "I am proud of you" in Zulu?',
        questionFr: 'Comment dit-on "je suis fier de toi" en Zulu?',
        correctAnswer: 'Ngiyaziqhenya ngawe',
        options: ['Ngiyaziqhenya ngawe', 'Ngiyakuthanda', 'Wenze kahle', 'Ngiyajabula']
      },
      {
        id: 'zu-s2-6-14',
        type: 'multiple-choice',
        question: 'What does "Wenze kahle" literally mean?',
        questionFr: 'Que signifie littéralement "Wenze kahle"?',
        correctAnswer: 'You did well',
        options: ['You did well', 'You are good', 'You are beautiful', 'You are kind']
      },
      {
        id: 'zu-s2-6-15',
        type: 'fill-blank',
        question: 'Complete: "U___" = you are beautiful',
        questionFr: 'Complétez: "U___" = tu es beau/belle',
        correctAnswer: 'muhle',
        hint: 'The Zulu word for beautiful',
        hintFr: 'Le mot zulu pour beau/belle'
      },
      {
        id: 'zu-s2-6-16',
        type: 'multiple-choice',
        question: 'How do you say "keep going" in Zulu?',
        questionFr: 'Comment dit-on "continue" en Zulu?',
        correctAnswer: 'Qhubeka',
        options: ['Qhubeka', 'Hlala', 'Ngena', 'Yidla']
      },
      {
        id: 'zu-s2-6-17',
        type: 'multiple-choice',
        question: 'What does "Uhlakanipha" mean?',
        questionFr: 'Que signifie "Uhlakanipha"?',
        correctAnswer: 'You are smart / intelligent',
        options: ['You are smart / intelligent', 'You are beautiful', 'You are strong', 'You are kind']
      },
      {
        id: 'zu-s2-6-18',
        type: 'multiple-choice',
        question: 'How do you express joy in Zulu?',
        questionFr: 'Comment exprimer la joie en Zulu?',
        correctAnswer: 'Ngiyajabula',
        options: ['Ngiyajabula', 'Ngiyadabuka', 'Ngiyacela', 'Ngidinga']
      },
      {
        id: 'zu-s2-6-19',
        type: 'multiple-choice',
        question: 'What does "Kahle" mean on its own?',
        questionFr: 'Que signifie "Kahle" seul?',
        correctAnswer: 'Well / Nicely / Slowly',
        options: ['Well / Nicely / Slowly', 'Good', 'Beautiful', 'Smart']
      },
      {
        id: 'zu-s2-6-20',
        type: 'type-answer',
        question: 'Type "well done" in Zulu',
        questionFr: 'Tapez "bien fait" en Zulu',
        correctAnswer: 'Wenze kahle'
      }
    ]
  },

  // Unit 7 — Polite Speech Review
  {
    id: 'zu-s2-7',
    type: 'vocabulary',
    title: 'Polite Speech Review',
    titleFr: 'Révision du Discours Poli',
    level: 2,
    xpReward: 20,
    exercises: [
      {
        id: 'zu-s2-7-1',
        type: 'multiple-choice',
        question: 'How do you say "please" in Zulu?',
        questionFr: 'Comment dit-on "s\'il vous plaît" en Zulu?',
        correctAnswer: 'Ngiyacela',
        options: ['Ngiyacela', 'Ngiyabonga', 'Kulungile', 'Wamukelekile']
      },
      {
        id: 'zu-s2-7-2',
        type: 'multiple-choice',
        question: 'What does "Ngiyabonga" mean?',
        questionFr: 'Que signifie "Ngiyabonga"?',
        correctAnswer: 'Thank you',
        options: ['Thank you', 'Please', 'Sorry', 'You\'re welcome']
      },
      {
        id: 'zu-s2-7-3',
        type: 'multiple-choice',
        question: 'How do you say "sorry" in Zulu?',
        questionFr: 'Comment dit-on "désolé" en Zulu?',
        correctAnswer: 'Uxolo',
        options: ['Uxolo', 'Ngixolele', 'Kulungile', 'Ngiyacela']
      },
      {
        id: 'zu-s2-7-4',
        type: 'multiple-choice',
        question: 'What does "Yebo" mean?',
        questionFr: 'Que signifie "Yebo"?',
        correctAnswer: 'Yes',
        options: ['Yes', 'No', 'Maybe', 'Of course']
      },
      {
        id: 'zu-s2-7-5',
        type: 'multiple-choice',
        question: 'How do you say "welcome" in Zulu?',
        questionFr: 'Comment dit-on "bienvenue" en Zulu?',
        correctAnswer: 'Wamukelekile',
        options: ['Wamukelekile', 'Ngena', 'Hlala', 'Ngiyabonga']
      },
      {
        id: 'zu-s2-7-6',
        type: 'multiple-choice',
        question: 'What does "Ngifuna" mean?',
        questionFr: 'Que signifie "Ngifuna"?',
        correctAnswer: 'I want',
        options: ['I want', 'I need', 'I have', 'I go']
      },
      {
        id: 'zu-s2-7-7',
        type: 'multiple-choice',
        question: 'How do you say "well done" in Zulu?',
        questionFr: 'Comment dit-on "bien fait" en Zulu?',
        correctAnswer: 'Wenze kahle',
        options: ['Wenze kahle', 'Muhle', 'Ngiyajabula', 'Kulungile']
      },
      {
        id: 'zu-s2-7-8',
        type: 'fill-blank',
        question: 'Complete: "Ngiyabonga ___" = thank you very much',
        questionFr: 'Complétez: "Ngiyabonga ___" = merci beaucoup',
        correctAnswer: 'kakhulu',
        hint: 'The word meaning "very much"',
        hintFr: 'Le mot signifiant "beaucoup"'
      },
      {
        id: 'zu-s2-7-9',
        type: 'multiple-choice',
        question: 'What does "Ngixolele" mean?',
        questionFr: 'Que signifie "Ngixolele"?',
        correctAnswer: 'Forgive me',
        options: ['Forgive me', 'Help me', 'Greet me', 'Thank me']
      },
      {
        id: 'zu-s2-7-10',
        type: 'multiple-choice',
        question: 'How do you say "I agree" in Zulu?',
        questionFr: 'Comment dit-on "je suis d\'accord" en Zulu?',
        correctAnswer: 'Ngiyavuma',
        options: ['Ngiyavuma', 'Angivumi', 'Yebo', 'Kulungile']
      },
      {
        id: 'zu-s2-7-11',
        type: 'multiple-choice',
        question: 'What does "Ngena" mean?',
        questionFr: 'Que signifie "Ngena"?',
        correctAnswer: 'Come in',
        options: ['Come in', 'Sit down', 'Welcome', 'Please eat']
      },
      {
        id: 'zu-s2-7-12',
        type: 'multiple-choice',
        question: 'How do you say "I need" in Zulu?',
        questionFr: 'Comment dit-on "j\'ai besoin" en Zulu?',
        correctAnswer: 'Ngidinga',
        options: ['Ngidinga', 'Ngifuna', 'Ngicela', 'Ngihamba']
      },
      {
        id: 'zu-s2-7-13',
        type: 'type-answer',
        question: 'Type "thank you very much" in Zulu',
        questionFr: 'Tapez "merci beaucoup" en Zulu',
        correctAnswer: 'Ngiyabonga kakhulu'
      },
      {
        id: 'zu-s2-7-14',
        type: 'multiple-choice',
        question: 'What does "Mhlawumbe" mean?',
        questionFr: 'Que signifie "Mhlawumbe"?',
        correctAnswer: 'Maybe',
        options: ['Maybe', 'Never', 'Always', 'Of course']
      },
      {
        id: 'zu-s2-7-15',
        type: 'multiple-choice',
        question: 'How do you say "I am happy" in Zulu?',
        questionFr: 'Comment dit-on "je suis heureux" en Zulu?',
        correctAnswer: 'Ngiyajabula',
        options: ['Ngiyajabula', 'Ngiyadabuka', 'Ngiyacela', 'Ngidinga']
      },
      {
        id: 'zu-s2-7-16',
        type: 'fill-blank',
        question: 'Complete: "H___" = sit down',
        questionFr: 'Complétez: "H___" = asseyez-vous',
        correctAnswer: 'lala',
        hint: 'Also means "stay"',
        hintFr: 'Signifie aussi "rester"'
      },
      {
        id: 'zu-s2-7-17',
        type: 'multiple-choice',
        question: 'What does "Kulungile" mean?',
        questionFr: 'Que signifie "Kulungile"?',
        correctAnswer: 'It\'s okay / You\'re welcome',
        options: ['It\'s okay / You\'re welcome', 'I am sorry', 'I am grateful', 'I am happy']
      },
      {
        id: 'zu-s2-7-18',
        type: 'multiple-choice',
        question: 'How do you say "no" in Zulu?',
        questionFr: 'Comment dit-on "non" en Zulu?',
        correctAnswer: 'Cha',
        options: ['Cha', 'Yebo', 'Mhlawumbe', 'Kulungile']
      },
      {
        id: 'zu-s2-7-19',
        type: 'multiple-choice',
        question: 'What does "Muhle" mean?',
        questionFr: 'Que signifie "Muhle"?',
        correctAnswer: 'Beautiful',
        options: ['Beautiful', 'Good', 'Smart', 'Happy']
      },
      {
        id: 'zu-s2-7-20',
        type: 'type-answer',
        question: 'Type "forgive me" in Zulu',
        questionFr: 'Tapez "pardonnez-moi" en Zulu',
        correctAnswer: 'Ngixolele'
      }
    ]
  }
];
