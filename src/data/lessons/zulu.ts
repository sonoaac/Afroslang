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
  // >>> stage-2 (art/lessons/zulu_stage2.py)
  {
    "id": "zu-k2a-1",
    "stageId": "zulu-stage-2",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ekhaya! Ngena: at the elder's gate",
    "titleFr": "Ekhaya ! Ngena : au portail de l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2a1-q1",
        "type": "multiple-choice",
        "question": "You reach Mkhulu Ndlovu's gate. What do you call out?",
        "questionFr": "Tu arrives au portail de Mkhulu Ndlovu. Que cries-tu ?",
        "correctAnswer": "Ekhaya!",
        "options": [
          "Ekhaya!",
          "Sala kahle!",
          "Lala kahle!",
          "Wozani!"
        ],
        "explain": "\"Ekhaya!\" called at the gate = a visitor is here. Inside they answer \"Ngena!\"",
        "explainFr": "« Ekhaya ! » crié au portail = un visiteur est là. On répond « Ngena ! »",
        "talk": {
          "who": "elder",
          "line": "Ngena! Siyakwamukela!",
          "wave": true,
          "reply": "Ngiyabonga, Mkhulu!"
        }
      },
      {
        "id": "zu-k2a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ngena\" mean?",
        "questionFr": "Que veut dire « Ngena » ?",
        "correctAnswer": "Come in",
        "options": [
          "Homestead",
          "Sit down",
          "Welcome",
          "Come in"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Foyer, enclos familial",
          "Assieds-toi",
          "Bienvenue",
          "Entre"
        ],
        "explain": "\"Ngena\" = come in, enter.",
        "explainFr": "« Ngena » = entre."
      },
      {
        "id": "zu-k2a1-q3",
        "type": "multiple-choice",
        "question": "What does \"Isivakashi\" mean?",
        "questionFr": "Que veut dire « Isivakashi » ?",
        "correctAnswer": "Visitor, guest",
        "options": [
          "House",
          "Come in",
          "Sit down",
          "Visitor, guest"
        ],
        "correctAnswerFr": "Visiteur, invité",
        "optionsFr": [
          "Maison",
          "Entre",
          "Assieds-toi",
          "Visiteur, invité"
        ],
        "explain": "\"Isivakashi\" = Visitor, guest.",
        "explainFr": "« Isivakashi » = Visiteur, invité."
      },
      {
        "id": "zu-k2a1-q4",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Ngena, mntanami. Hlala phansi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Ngena, mntanami. Hlala phansi. »",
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
          "line": "Ngena, mntanami. Hlala phansi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a1-q5",
        "type": "multiple-choice",
        "question": "What does \"Indlu\" mean?",
        "questionFr": "Que veut dire « Indlu » ?",
        "correctAnswer": "House",
        "options": [
          "Visitor, guest",
          "House",
          "Homestead",
          "Come in"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Visiteur, invité",
          "Maison",
          "Foyer, enclos familial",
          "Entre"
        ],
        "explain": "\"Indlu\" = House.",
        "explainFr": "« Indlu » = Maison."
      },
      {
        "id": "zu-k2a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Indlunkulu\" mean?",
        "questionFr": "Que veut dire « Indlunkulu » ?",
        "correctAnswer": "The great house",
        "options": [
          "Sit down",
          "House",
          "The great house",
          "Visitor, guest"
        ],
        "correctAnswerFr": "La grande maison",
        "optionsFr": [
          "Assieds-toi",
          "Maison",
          "La grande maison",
          "Visiteur, invité"
        ],
        "explain": "\"Indlunkulu\" = the great house: the main house of the homestead, at the top of the circle.",
        "explainFr": "« Indlunkulu » = la grande maison : la maison principale du foyer, en haut du cercle."
      },
      {
        "id": "zu-k2a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Umuzi\" mean?",
        "questionFr": "Que veut dire « Umuzi » ?",
        "correctAnswer": "Homestead",
        "options": [
          "House",
          "Homestead",
          "Sit down",
          "Welcome"
        ],
        "correctAnswerFr": "Foyer, enclos familial",
        "optionsFr": [
          "Maison",
          "Foyer, enclos familial",
          "Assieds-toi",
          "Bienvenue"
        ],
        "explain": "\"Umuzi\" = the homestead: houses in a circle around the cattle kraal.",
        "explainFr": "« Umuzi » = le foyer : des maisons en cercle autour de l'enclos du bétail."
      },
      {
        "id": "zu-k2a1-q8",
        "type": "multiple-choice",
        "question": "Mkhulu says \"Siyakwamukela, sivakashi.\" What does it mean?",
        "questionFr": "Mkhulu dit « Siyakwamukela, sivakashi. » Que veut dire cette phrase ?",
        "correctAnswer": "Welcome, visitor",
        "options": [
          "Welcome, visitor",
          "Go home, child",
          "Pay now, guest",
          "Sleep well, friend"
        ],
        "correctAnswerFr": "Bienvenue, visiteur",
        "optionsFr": [
          "Bienvenue, visiteur",
          "Rentre, enfant",
          "Paie maintenant, invité",
          "Dors bien, ami"
        ],
        "talk": {
          "who": "elder",
          "line": "Siyakwamukela, sivakashi.",
          "reply": "Ngiyabonga!"
        }
      },
      {
        "id": "zu-k2a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Siyakwamukela\" mean?",
        "questionFr": "Que veut dire « Siyakwamukela » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Welcome",
          "Visitor, guest",
          "Sit down",
          "Homestead"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Bienvenue",
          "Visiteur, invité",
          "Assieds-toi",
          "Foyer, enclos familial"
        ],
        "explain": "\"Siyakwamukela\" = we welcome you.",
        "explainFr": "« Siyakwamukela » = nous t'accueillons."
      },
      {
        "id": "zu-k2a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Hlala phansi\" mean?",
        "questionFr": "Que veut dire « Hlala phansi » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Visitor, guest",
          "Welcome",
          "Sit down",
          "House"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Visiteur, invité",
          "Bienvenue",
          "Assieds-toi",
          "Maison"
        ],
        "explain": "\"Hlala phansi\" = Sit down.",
        "explainFr": "« Hlala phansi » = Assieds-toi."
      },
      {
        "id": "zu-k2a1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Come in\" in Zulu?",
        "questionFr": "Comment dit-on « Entre » en zoulou ?",
        "correctAnswer": "Ngena",
        "options": [
          "Indlu",
          "Ngena",
          "Umuzi",
          "Indlunkulu"
        ],
        "explain": "\"Ngena\" = come in, enter.",
        "explainFr": "« Ngena » = entre."
      },
      {
        "id": "zu-k2a1-q12",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Woza lapha, sivakashi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Woza lapha, sivakashi. »",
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
        "explain": "Nomsa calls the visitor over: you!",
        "explainFr": "Nomsa appelle le visiteur : toi !",
        "act": {
          "scene": "obi",
          "line": "Woza lapha, sivakashi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"House\" in Zulu?",
        "questionFr": "Comment dit-on « Maison » en zoulou ?",
        "correctAnswer": "Indlu",
        "options": [
          "Siyakwamukela",
          "Hlala phansi",
          "Isivakashi",
          "Indlu"
        ],
        "explain": "\"Indlu\" = House.",
        "explainFr": "« Indlu » = Maison."
      },
      {
        "id": "zu-k2a1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Zulu?",
        "questionFr": "Comment dit-on « Bienvenue » en zoulou ?",
        "correctAnswer": "Siyakwamukela",
        "options": [
          "Isivakashi",
          "Siyakwamukela",
          "Ngena",
          "Indlunkulu"
        ],
        "explain": "\"Siyakwamukela\" = we welcome you.",
        "explainFr": "« Siyakwamukela » = nous t'accueillons."
      },
      {
        "id": "zu-k2a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Homestead\" in Zulu?",
        "questionFr": "Comment dit-on « Foyer, enclos familial » en zoulou ?",
        "correctAnswer": "Umuzi",
        "options": [
          "Umuzi",
          "Isivakashi",
          "Hlala phansi",
          "Ngena"
        ],
        "explain": "\"Umuzi\" = the homestead: houses in a circle around the cattle kraal.",
        "explainFr": "« Umuzi » = le foyer : des maisons en cercle autour de l'enclos du bétail."
      },
      {
        "id": "zu-k2a1-q16",
        "type": "multiple-choice",
        "question": "Why is the great house at the top of the homestead circle?",
        "questionFr": "Pourquoi la grande maison est-elle en haut du cercle ?",
        "correctAnswer": "It is the head of the family's house",
        "options": [
          "It is the head of the family's house",
          "It is the shop",
          "It keeps the rain off",
          "It is for the goats"
        ],
        "correctAnswerFr": "C'est la maison du chef de famille",
        "optionsFr": [
          "C'est la maison du chef de famille",
          "C'est la boutique",
          "Elle protège de la pluie",
          "C'est pour les chèvres"
        ],
        "explain": "In a Zulu umuzi the houses stand in a circle around the cattle kraal; the great house (indlunkulu) faces the gate from the top.",
        "explainFr": "Dans un umuzi zoulou, les maisons forment un cercle autour de l'enclos ; la grande maison (indlunkulu) fait face au portail."
      },
      {
        "id": "zu-k2a1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"The great house\" in Zulu?",
        "questionFr": "Comment dit-on « La grande maison » en zoulou ?",
        "correctAnswer": "Indlunkulu",
        "options": [
          "Isivakashi",
          "Ngena",
          "Indlu",
          "Indlunkulu"
        ],
        "explain": "\"Indlunkulu\" = the great house: the main house of the homestead, at the top of the circle.",
        "explainFr": "« Indlunkulu » = la grande maison : la maison principale du foyer, en haut du cercle."
      },
      {
        "id": "zu-k2a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Visitor, guest\" in Zulu?",
        "questionFr": "Comment dit-on « Visiteur, invité » en zoulou ?",
        "correctAnswer": "Isivakashi",
        "options": [
          "Indlu",
          "Indlunkulu",
          "Siyakwamukela",
          "Isivakashi"
        ],
        "explain": "\"Isivakashi\" = Visitor, guest.",
        "explainFr": "« Isivakashi » = Visiteur, invité."
      },
      {
        "id": "zu-k2a1-q19",
        "type": "type-answer",
        "question": "Mkhulu says \"Ngena!\" What does he want you to do? Type the word that means come in.",
        "questionFr": "Mkhulu dit « Ngena ! » Écris le mot qui veut dire entre.",
        "correctAnswer": "Ngena"
      },
      {
        "id": "zu-k2a1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down\" in Zulu?",
        "questionFr": "Comment dit-on « Assieds-toi » en zoulou ?",
        "correctAnswer": "Hlala phansi",
        "options": [
          "Umuzi",
          "Siyakwamukela",
          "Indlunkulu",
          "Hlala phansi"
        ],
        "explain": "\"Hlala phansi\" = Sit down.",
        "explainFr": "« Hlala phansi » = Assieds-toi."
      }
    ]
  },
  {
    "id": "zu-k2a-2",
    "stageId": "zulu-stage-2",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ngicela, ngiyabonga: asking and thanking",
    "titleFr": "Ngicela, ngiyabonga : demander et remercier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2a2-q1",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Ngicela amanzi, mntanami.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Ngicela amanzi, mntanami. »",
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
        "explain": "\"Ngicela amanzi\" = may I have water: the elder asks politely.",
        "explainFr": "« Ngicela amanzi » = puis-je avoir de l'eau : l'ancien demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Ngicela amanzi, mntanami.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Ngicela amanzi\" mean?",
        "questionFr": "Que veut dire « Ngicela amanzi » ?",
        "correctAnswer": "May I have water?",
        "options": [
          "May I have water?",
          "Taro (amadumbe)",
          "Take",
          "Thank you very much"
        ],
        "correctAnswerFr": "Puis-je avoir de l'eau ?",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "Taro (amadumbe)",
          "Prends",
          "Merci beaucoup"
        ],
        "explain": "\"Ngicela\" = I ask for: the polite way to ask.",
        "explainFr": "« Ngicela » = je demande : la façon polie."
      },
      {
        "id": "zu-k2a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ngiyabonga kakhulu\" mean?",
        "questionFr": "Que veut dire « Ngiyabonga kakhulu » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Give",
          "It is fine, no problem",
          "Taro (amadumbe)",
          "Thank you very much"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Donne",
          "C'est bon, pas de souci",
          "Taro (amadumbe)",
          "Merci beaucoup"
        ],
        "explain": "\"Ngiyabonga kakhulu\" = Thank you very much.",
        "explainFr": "« Ngiyabonga kakhulu » = Merci beaucoup."
      },
      {
        "id": "zu-k2a2-q4",
        "type": "multiple-choice",
        "question": "What does \"Kulungile\" mean?",
        "questionFr": "Que veut dire « Kulungile » ?",
        "correctAnswer": "It is fine, no problem",
        "options": [
          "Thank you very much",
          "It is fine, no problem",
          "Taro (amadumbe)",
          "May I have water?"
        ],
        "correctAnswerFr": "C'est bon, pas de souci",
        "optionsFr": [
          "Merci beaucoup",
          "C'est bon, pas de souci",
          "Taro (amadumbe)",
          "Puis-je avoir de l'eau ?"
        ],
        "explain": "\"Kulungile\" = It is fine, no problem.",
        "explainFr": "« Kulungile » = C'est bon, pas de souci."
      },
      {
        "id": "zu-k2a2-q5",
        "type": "multiple-choice",
        "question": "You give Nomsa water. She says \"Ngiyabonga kakhulu!\" What do you answer?",
        "questionFr": "Tu donnes de l'eau à Nomsa. Elle dit « Ngiyabonga kakhulu ! » Que réponds-tu ?",
        "correctAnswer": "Kulungile",
        "options": [
          "Kulungile",
          "Ekhaya",
          "Uxolo",
          "Sala kahle"
        ],
        "explain": "\"Kulungile\" = it is fine: a friendly answer to a thank you.",
        "explainFr": "« Kulungile » = c'est bon : une réponse amicale à un merci.",
        "talk": {
          "who": "ada",
          "line": "Ngiyabonga kakhulu!",
          "reply": "Kulungile!"
        }
      },
      {
        "id": "zu-k2a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Thatha\" mean?",
        "questionFr": "Que veut dire « Thatha » ?",
        "correctAnswer": "Take",
        "options": [
          "May I have water?",
          "It is fine, no problem",
          "Taro (amadumbe)",
          "Take"
        ],
        "correctAnswerFr": "Prends",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "C'est bon, pas de souci",
          "Taro (amadumbe)",
          "Prends"
        ],
        "explain": "\"Thatha\" = Take.",
        "explainFr": "« Thatha » = Prends."
      },
      {
        "id": "zu-k2a2-q7",
        "type": "multiple-choice",
        "question": "What does \"Idumbe\" mean?",
        "questionFr": "Que veut dire « Idumbe » ?",
        "correctAnswer": "Taro (amadumbe)",
        "options": [
          "May I have water?",
          "Give",
          "It is fine, no problem",
          "Taro (amadumbe)"
        ],
        "correctAnswerFr": "Taro (amadumbe)",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "Donne",
          "C'est bon, pas de souci",
          "Taro (amadumbe)"
        ],
        "explain": "\"Idumbe\" = a taro root; many = amadumbe, a favourite in KwaZulu-Natal.",
        "explainFr": "« Idumbe » = une racine de taro ; plusieurs = amadumbe."
      },
      {
        "id": "zu-k2a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Nika\" mean?",
        "questionFr": "Que veut dire « Nika » ?",
        "correctAnswer": "Give",
        "options": [
          "Thank you very much",
          "May I have water?",
          "Give",
          "It is fine, no problem"
        ],
        "correctAnswerFr": "Donne",
        "optionsFr": [
          "Merci beaucoup",
          "Puis-je avoir de l'eau ?",
          "Donne",
          "C'est bon, pas de souci"
        ],
        "explain": "\"Nika\" = Give.",
        "explainFr": "« Nika » = Donne."
      },
      {
        "id": "zu-k2a2-q9",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Ngicela ulethe idumbe.\"",
        "questionFr": "Fais ce que dit Nomsa : « Ngicela ulethe idumbe. »",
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
        "explain": "\"Ulethe idumbe\" = bring the taro root.",
        "explainFr": "« Ulethe idumbe » = apporte le taro.",
        "act": {
          "scene": "obi",
          "line": "Ngicela ulethe idumbe.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2a2-q10",
        "type": "type-answer",
        "question": "Type \"It is fine, no problem\" in Zulu",
        "questionFr": "Écris « C'est bon, pas de souci » en zoulou",
        "correctAnswer": "Kulungile",
        "explain": "\"Kulungile\" = It is fine, no problem.",
        "explainFr": "« Kulungile » = C'est bon, pas de souci."
      },
      {
        "id": "zu-k2a2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Take\" in Zulu?",
        "questionFr": "Comment dit-on « Prends » en zoulou ?",
        "correctAnswer": "Thatha",
        "options": [
          "Nika",
          "Ngicela amanzi",
          "Ngiyabonga kakhulu",
          "Thatha"
        ],
        "explain": "\"Thatha\" = Take.",
        "explainFr": "« Thatha » = Prends."
      },
      {
        "id": "zu-k2a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Zulu?",
        "questionFr": "Comment dit-on « Merci beaucoup » en zoulou ?",
        "correctAnswer": "Ngiyabonga kakhulu",
        "options": [
          "Idumbe",
          "Kulungile",
          "Thatha",
          "Ngiyabonga kakhulu"
        ],
        "explain": "\"Ngiyabonga kakhulu\" = Thank you very much.",
        "explainFr": "« Ngiyabonga kakhulu » = Merci beaucoup."
      },
      {
        "id": "zu-k2a2-q13",
        "type": "multiple-choice",
        "question": "Which is the most polite way to ask for water?",
        "questionFr": "Quelle est la façon la plus polie de demander de l'eau ?",
        "correctAnswer": "Ngicela amanzi",
        "options": [
          "Ngicela amanzi",
          "Amanzi!",
          "Letha amanzi manje",
          "Nika amanzi"
        ]
      },
      {
        "id": "zu-k2a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"It is fine, no problem\" in Zulu?",
        "questionFr": "Comment dit-on « C'est bon, pas de souci » en zoulou ?",
        "correctAnswer": "Kulungile",
        "options": [
          "Kulungile",
          "Idumbe",
          "Ngiyabonga kakhulu",
          "Thatha"
        ],
        "explain": "\"Kulungile\" = It is fine, no problem.",
        "explainFr": "« Kulungile » = C'est bon, pas de souci."
      },
      {
        "id": "zu-k2a2-q15",
        "type": "type-answer",
        "question": "Type \"May I have water?\" in Zulu",
        "questionFr": "Écris « Puis-je avoir de l'eau ? » en zoulou",
        "correctAnswer": "Ngicela amanzi",
        "explain": "\"Ngicela\" = I ask for: the polite way to ask.",
        "explainFr": "« Ngicela » = je demande : la façon polie."
      },
      {
        "id": "zu-k2a2-q16",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Zulu",
        "questionFr": "Écris « Merci beaucoup » en zoulou",
        "correctAnswer": "Ngiyabonga kakhulu",
        "explain": "\"Ngiyabonga kakhulu\" = Thank you very much.",
        "explainFr": "« Ngiyabonga kakhulu » = Merci beaucoup."
      },
      {
        "id": "zu-k2a2-q17",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Ngicela uthathe ubhasikidi wami.\"",
        "questionFr": "Fais ce que dit Nomsa : « Ngicela uthathe ubhasikidi wami. »",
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
          "line": "Ngicela uthathe ubhasikidi wami.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"May I have water?\" in Zulu?",
        "questionFr": "Comment dit-on « Puis-je avoir de l'eau ? » en zoulou ?",
        "correctAnswer": "Ngicela amanzi",
        "options": [
          "Ngicela amanzi",
          "Ngiyabonga kakhulu",
          "Thatha",
          "Nika"
        ],
        "explain": "\"Ngicela\" = I ask for: the polite way to ask.",
        "explainFr": "« Ngicela » = je demande : la façon polie."
      },
      {
        "id": "zu-k2a2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Taro (amadumbe)\" in Zulu?",
        "questionFr": "Comment dit-on « Taro (amadumbe) » en zoulou ?",
        "correctAnswer": "Idumbe",
        "options": [
          "Idumbe",
          "Ngicela amanzi",
          "Nika",
          "Thatha"
        ],
        "explain": "\"Idumbe\" = a taro root; many = amadumbe, a favourite in KwaZulu-Natal.",
        "explainFr": "« Idumbe » = une racine de taro ; plusieurs = amadumbe."
      },
      {
        "id": "zu-k2a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Give\" in Zulu?",
        "questionFr": "Comment dit-on « Donne » en zoulou ?",
        "correctAnswer": "Nika",
        "options": [
          "Idumbe",
          "Nika",
          "Thatha",
          "Ngicela amanzi"
        ],
        "explain": "\"Nika\" = Give.",
        "explainFr": "« Nika » = Donne."
      }
    ]
  },
  {
    "id": "zu-k2a-3",
    "stageId": "zulu-stage-2",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Itiye endlunkulu: tea at the great house",
    "titleFr": "Itiye endlunkulu : le thé à la grande maison",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2a3-q1",
        "type": "multiple-choice",
        "question": "Afternoon at the great house. Nomsa pours tea. What is she asking?",
        "questionFr": "L'après-midi à la grande maison. Nomsa sert le thé. Que demande-t-elle ?",
        "correctAnswer": "Milk and sugar?",
        "options": [
          "Milk and sugar?",
          "Where is the door?",
          "Who are you?",
          "Are you tired?"
        ],
        "correctAnswerFr": "Du lait et du sucre ?",
        "optionsFr": [
          "Du lait et du sucre ?",
          "Où est la porte ?",
          "Qui es-tu ?",
          "Tu es fatigué ?"
        ],
        "explain": "\"Ubisi noshukela?\" = milk and sugar? (na- = and: ubisi + na + ushukela = ubisi noshukela)",
        "explainFr": "« Ubisi noshukela ? » = du lait et du sucre ? (na- = et)",
        "talk": {
          "who": "ada",
          "line": "Ubisi noshukela?",
          "reply": "Yebo, ngiyabonga!"
        }
      },
      {
        "id": "zu-k2a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Itiye\" mean?",
        "questionFr": "Que veut dire « Itiye » ?",
        "correctAnswer": "Tea",
        "options": [
          "It is tasty, nice",
          "It is hot",
          "Tea",
          "Milk"
        ],
        "correctAnswerFr": "Thé",
        "optionsFr": [
          "C'est bon, délicieux",
          "C'est chaud",
          "Thé",
          "Lait"
        ],
        "explain": "\"Itiye\" = Tea.",
        "explainFr": "« Itiye » = Thé."
      },
      {
        "id": "zu-k2a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Inkomishi\" mean?",
        "questionFr": "Que veut dire « Inkomishi » ?",
        "correctAnswer": "Cup",
        "options": [
          "It is hot",
          "Tea",
          "Cup",
          "It is tasty, nice"
        ],
        "correctAnswerFr": "Tasse",
        "optionsFr": [
          "C'est chaud",
          "Thé",
          "Tasse",
          "C'est bon, délicieux"
        ],
        "explain": "\"Inkomishi\" = Cup.",
        "explainFr": "« Inkomishi » = Tasse."
      },
      {
        "id": "zu-k2a3-q4",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Ngicela ulethe isitsha kuMkhulu.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Ngicela ulethe isitsha kuMkhulu. »",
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
        "explain": "A dish of amadumbe goes with the tea: bring it.",
        "explainFr": "Un plat d'amadumbe va avec le thé : apporte-le.",
        "act": {
          "scene": "obi",
          "line": "Ngicela ulethe isitsha kuMkhulu.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Ushukela\" mean?",
        "questionFr": "Que veut dire « Ushukela » ?",
        "correctAnswer": "Sugar",
        "options": [
          "Sugar",
          "Cup",
          "Dish, bowl",
          "It is hot"
        ],
        "correctAnswerFr": "Sucre",
        "optionsFr": [
          "Sucre",
          "Tasse",
          "Plat, bol",
          "C'est chaud"
        ],
        "explain": "\"Ushukela\" = Sugar.",
        "explainFr": "« Ushukela » = Sucre."
      },
      {
        "id": "zu-k2a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ubisi\" mean?",
        "questionFr": "Que veut dire « Ubisi » ?",
        "correctAnswer": "Milk",
        "options": [
          "Cup",
          "It is hot",
          "Milk",
          "Tea"
        ],
        "correctAnswerFr": "Lait",
        "optionsFr": [
          "Tasse",
          "C'est chaud",
          "Lait",
          "Thé"
        ],
        "explain": "\"Ubisi\" = Milk.",
        "explainFr": "« Ubisi » = Lait."
      },
      {
        "id": "zu-k2a3-q7",
        "type": "multiple-choice",
        "question": "What does \"Kuyashisa\" mean?",
        "questionFr": "Que veut dire « Kuyashisa » ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is hot",
          "Milk",
          "It is tasty, nice",
          "Sugar"
        ],
        "correctAnswerFr": "C'est chaud",
        "optionsFr": [
          "C'est chaud",
          "Lait",
          "C'est bon, délicieux",
          "Sucre"
        ],
        "explain": "\"Kuyashisa\" = It is hot.",
        "explainFr": "« Kuyashisa » = C'est chaud."
      },
      {
        "id": "zu-k2a3-q8",
        "type": "multiple-choice",
        "question": "Mkhulu sips: \"Itiye liyashisa!\" What does he say?",
        "questionFr": "Mkhulu boit : « Itiye liyashisa ! » Que dit-il ?",
        "correctAnswer": "The tea is hot!",
        "options": [
          "The tea is hot!",
          "The tea is cold!",
          "The tea is sweet!",
          "The tea is gone!"
        ],
        "correctAnswerFr": "Le thé est chaud !",
        "optionsFr": [
          "Le thé est chaud !",
          "Le thé est froid !",
          "Le thé est sucré !",
          "Il n'y a plus de thé !"
        ],
        "talk": {
          "who": "elder",
          "line": "Itiye liyashisa!"
        }
      },
      {
        "id": "zu-k2a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Kumnandi\" mean?",
        "questionFr": "Que veut dire « Kumnandi » ?",
        "correctAnswer": "It is tasty, nice",
        "options": [
          "It is tasty, nice",
          "Tea",
          "Dish, bowl",
          "Milk"
        ],
        "correctAnswerFr": "C'est bon, délicieux",
        "optionsFr": [
          "C'est bon, délicieux",
          "Thé",
          "Plat, bol",
          "Lait"
        ],
        "explain": "\"Kumnandi\" = It is tasty, nice.",
        "explainFr": "« Kumnandi » = C'est bon, délicieux."
      },
      {
        "id": "zu-k2a3-q10",
        "type": "multiple-choice",
        "question": "What does \"Isitsha\" mean?",
        "questionFr": "Que veut dire « Isitsha » ?",
        "correctAnswer": "Dish, bowl",
        "options": [
          "Cup",
          "Dish, bowl",
          "Tea",
          "It is hot"
        ],
        "correctAnswerFr": "Plat, bol",
        "optionsFr": [
          "Tasse",
          "Plat, bol",
          "Thé",
          "C'est chaud"
        ],
        "explain": "\"Isitsha\" = Dish, bowl.",
        "explainFr": "« Isitsha » = Plat, bol."
      },
      {
        "id": "zu-k2a3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Sugar\" in Zulu?",
        "questionFr": "Comment dit-on « Sucre » en zoulou ?",
        "correctAnswer": "Ushukela",
        "options": [
          "Kuyashisa",
          "Ushukela",
          "Isitsha",
          "Kumnandi"
        ],
        "explain": "\"Ushukela\" = Sugar.",
        "explainFr": "« Ushukela » = Sucre."
      },
      {
        "id": "zu-k2a3-q12",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Letha inkomishi yamanzi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Letha inkomishi yamanzi. »",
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
        "explain": "\"Inkomishi yamanzi\" = a cup of water.",
        "explainFr": "« Inkomishi yamanzi » = une tasse d'eau.",
        "act": {
          "scene": "obi",
          "line": "Letha inkomishi yamanzi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2a3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Dish, bowl\" in Zulu?",
        "questionFr": "Comment dit-on « Plat, bol » en zoulou ?",
        "correctAnswer": "Isitsha",
        "options": [
          "Inkomishi",
          "Ushukela",
          "Kumnandi",
          "Isitsha"
        ],
        "explain": "\"Isitsha\" = Dish, bowl.",
        "explainFr": "« Isitsha » = Plat, bol."
      },
      {
        "id": "zu-k2a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Tea\" in Zulu?",
        "questionFr": "Comment dit-on « Thé » en zoulou ?",
        "correctAnswer": "Itiye",
        "options": [
          "Ushukela",
          "Isitsha",
          "Itiye",
          "Ubisi"
        ],
        "explain": "\"Itiye\" = Tea.",
        "explainFr": "« Itiye » = Thé."
      },
      {
        "id": "zu-k2a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"It is tasty, nice\" in Zulu?",
        "questionFr": "Comment dit-on « C'est bon, délicieux » en zoulou ?",
        "correctAnswer": "Kumnandi",
        "options": [
          "Itiye",
          "Kumnandi",
          "Kuyashisa",
          "Ushukela"
        ],
        "explain": "\"Kumnandi\" = It is tasty, nice.",
        "explainFr": "« Kumnandi » = C'est bon, délicieux."
      },
      {
        "id": "zu-k2a3-q16",
        "type": "multiple-choice",
        "question": "Nomsa tastes the amadumbe: \"Kumnandi kakhulu!\" What does she think?",
        "questionFr": "Nomsa goûte les amadumbe : « Kumnandi kakhulu ! » Qu'en pense-t-elle ?",
        "correctAnswer": "It is very tasty",
        "options": [
          "It is very tasty",
          "It is very hot",
          "It is very old",
          "It is very big"
        ],
        "correctAnswerFr": "C'est très bon",
        "optionsFr": [
          "C'est très bon",
          "C'est très chaud",
          "C'est très vieux",
          "C'est très gros"
        ],
        "talk": {
          "who": "ada",
          "line": "Kumnandi kakhulu!"
        }
      },
      {
        "id": "zu-k2a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Cup\" in Zulu?",
        "questionFr": "Comment dit-on « Tasse » en zoulou ?",
        "correctAnswer": "Inkomishi",
        "options": [
          "Itiye",
          "Inkomishi",
          "Isitsha",
          "Kuyashisa"
        ],
        "explain": "\"Inkomishi\" = Cup.",
        "explainFr": "« Inkomishi » = Tasse."
      },
      {
        "id": "zu-k2a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Milk\" in Zulu?",
        "questionFr": "Comment dit-on « Lait » en zoulou ?",
        "correctAnswer": "Ubisi",
        "options": [
          "Ubisi",
          "Kuyashisa",
          "Ushukela",
          "Inkomishi"
        ],
        "explain": "\"Ubisi\" = Milk.",
        "explainFr": "« Ubisi » = Lait."
      },
      {
        "id": "zu-k2a3-q19",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Hlala phansi nathi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Hlala phansi nathi. »",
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
        "explain": "\"Nathi\" = with us: sit down with us.",
        "explainFr": "« Nathi » = avec nous : assieds-toi avec nous.",
        "act": {
          "scene": "obi",
          "line": "Hlala phansi nathi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Zulu?",
        "questionFr": "Comment dit-on « C'est chaud » en zoulou ?",
        "correctAnswer": "Kuyashisa",
        "options": [
          "Kumnandi",
          "Ubisi",
          "Inkomishi",
          "Kuyashisa"
        ],
        "explain": "\"Kuyashisa\" = It is hot.",
        "explainFr": "« Kuyashisa » = C'est chaud."
      }
    ]
  },
  {
    "id": "zu-k2a-4",
    "stageId": "zulu-stage-2",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Isigubhu sikaThemba: Themba's drum",
    "titleFr": "Isigubhu sikaThemba : le tambour de Themba",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2a4-q1",
        "type": "multiple-choice",
        "question": "Themba brings his drum to the great house. What is it called?",
        "questionFr": "Themba apporte son tambour à la grande maison. Comment s'appelle-t-il ?",
        "correctAnswer": "Isigubhu",
        "options": [
          "Isigubhu",
          "Iculo",
          "Itiye",
          "Indlu"
        ]
      },
      {
        "id": "zu-k2a4-q2",
        "type": "multiple-choice",
        "question": "What does \"Isigubhu\" mean?",
        "questionFr": "Que veut dire « Isigubhu » ?",
        "correctAnswer": "Drum",
        "options": [
          "The Zulu stamping dance",
          "Drum",
          "Sing",
          "Hit, beat"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "La danse zouloue frappée",
          "Tambour",
          "Chanter",
          "Frapper"
        ],
        "explain": "\"Isigubhu\" = Drum.",
        "explainFr": "« Isigubhu » = Tambour."
      },
      {
        "id": "zu-k2a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Indlamu\" mean?",
        "questionFr": "Que veut dire « Indlamu » ?",
        "correctAnswer": "The Zulu stamping dance",
        "options": [
          "Hit, beat",
          "Song",
          "Dance",
          "The Zulu stamping dance"
        ],
        "correctAnswerFr": "La danse zouloue frappée",
        "optionsFr": [
          "Frapper",
          "Chanson",
          "Danser",
          "La danse zouloue frappée"
        ],
        "explain": "\"Indlamu\" = the dance where the leg is kicked high and stamped down hard.",
        "explainFr": "« Indlamu » = la danse où la jambe monte haut puis frappe le sol."
      },
      {
        "id": "zu-k2a4-q4",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Sukuma!\"",
        "questionFr": "Fais ce que dit Themba : « Sukuma! »",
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
        "explain": "\"Sukuma\" = stand up.",
        "explainFr": "« Sukuma » = lève-toi.",
        "act": {
          "scene": "obi",
          "line": "Sukuma!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "zu-k2a4-q5",
        "type": "multiple-choice",
        "question": "What does \"Gida\" mean?",
        "questionFr": "Que veut dire « Gida » ?",
        "correctAnswer": "Dance",
        "options": [
          "Song",
          "Sing",
          "The Zulu stamping dance",
          "Dance"
        ],
        "correctAnswerFr": "Danser",
        "optionsFr": [
          "Chanson",
          "Chanter",
          "La danse zouloue frappée",
          "Danser"
        ],
        "explain": "\"Gida\" = Dance.",
        "explainFr": "« Gida » = Danser."
      },
      {
        "id": "zu-k2a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Shaya\" mean?",
        "questionFr": "Que veut dire « Shaya » ?",
        "correctAnswer": "Hit, beat",
        "options": [
          "Joy",
          "Hit, beat",
          "Drum",
          "Song"
        ],
        "correctAnswerFr": "Frapper",
        "optionsFr": [
          "Joie",
          "Frapper",
          "Tambour",
          "Chanson"
        ],
        "explain": "\"Shaya\" = Hit, beat.",
        "explainFr": "« Shaya » = Frapper."
      },
      {
        "id": "zu-k2a4-q7",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Woza lapha!\"",
        "questionFr": "Fais ce que dit Themba : « Woza lapha! »",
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
        "explain": "\"Woza lapha\" = come here.",
        "explainFr": "« Woza lapha » = viens ici.",
        "act": {
          "scene": "obi",
          "line": "Woza lapha!",
          "npc": "obinna"
        }
      },
      {
        "id": "zu-k2a4-q8",
        "type": "multiple-choice",
        "question": "What does \"Iculo\" mean?",
        "questionFr": "Que veut dire « Iculo » ?",
        "correctAnswer": "Song",
        "options": [
          "Sing",
          "Drum",
          "Dance",
          "Song"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Chanter",
          "Tambour",
          "Danser",
          "Chanson"
        ],
        "explain": "\"Iculo\" = Song.",
        "explainFr": "« Iculo » = Chanson."
      },
      {
        "id": "zu-k2a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Cula\" mean?",
        "questionFr": "Que veut dire « Cula » ?",
        "correctAnswer": "Sing",
        "options": [
          "Joy",
          "The Zulu stamping dance",
          "Drum",
          "Sing"
        ],
        "correctAnswerFr": "Chanter",
        "optionsFr": [
          "Joie",
          "La danse zouloue frappée",
          "Tambour",
          "Chanter"
        ],
        "explain": "\"Cula\" = Sing.",
        "explainFr": "« Cula » = Chanter."
      },
      {
        "id": "zu-k2a4-q10",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Hamba kwesokudla!\"",
        "questionFr": "Fais ce que dit Themba : « Hamba kwesokudla! »",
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
        "explain": "\"Hamba kwesokudla\" = go to the right.",
        "explainFr": "« Hamba kwesokudla » = va à droite.",
        "act": {
          "scene": "obi",
          "line": "Hamba kwesokudla!",
          "npc": "obinna"
        }
      },
      {
        "id": "zu-k2a4-q11",
        "type": "multiple-choice",
        "question": "What does \"Injabulo\" mean?",
        "questionFr": "Que veut dire « Injabulo » ?",
        "correctAnswer": "Joy",
        "options": [
          "Joy",
          "Drum",
          "Sing",
          "Dance"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Joie",
          "Tambour",
          "Chanter",
          "Danser"
        ],
        "explain": "\"Injabulo\" = Joy.",
        "explainFr": "« Injabulo » = Joie."
      },
      {
        "id": "zu-k2a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"The Zulu stamping dance\" in Zulu?",
        "questionFr": "Comment dit-on « La danse zouloue frappée » en zoulou ?",
        "correctAnswer": "Indlamu",
        "options": [
          "Gida",
          "Shaya",
          "Indlamu",
          "Isigubhu"
        ],
        "explain": "\"Indlamu\" = the dance where the leg is kicked high and stamped down hard.",
        "explainFr": "« Indlamu » = la danse où la jambe monte haut puis frappe le sol."
      },
      {
        "id": "zu-k2a4-q13",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Hamba kwesobunxele!\"",
        "questionFr": "Fais ce que dit Themba : « Hamba kwesobunxele! »",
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
        "explain": "\"Hamba kwesobunxele\" = go to the left.",
        "explainFr": "« Hamba kwesobunxele » = va à gauche.",
        "act": {
          "scene": "obi",
          "line": "Hamba kwesobunxele!",
          "npc": "obinna"
        }
      },
      {
        "id": "zu-k2a4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Hit, beat\" in Zulu?",
        "questionFr": "Comment dit-on « Frapper » en zoulou ?",
        "correctAnswer": "Shaya",
        "options": [
          "Iculo",
          "Indlamu",
          "Shaya",
          "Isigubhu"
        ],
        "explain": "\"Shaya\" = Hit, beat.",
        "explainFr": "« Shaya » = Frapper."
      },
      {
        "id": "zu-k2a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Song\" in Zulu?",
        "questionFr": "Comment dit-on « Chanson » en zoulou ?",
        "correctAnswer": "Iculo",
        "options": [
          "Shaya",
          "Injabulo",
          "Iculo",
          "Cula"
        ],
        "explain": "\"Iculo\" = Song.",
        "explainFr": "« Iculo » = Chanson."
      },
      {
        "id": "zu-k2a4-q16",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Gida!\"",
        "questionFr": "Fais ce que dit Themba : « Gida! »",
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
        "explain": "\"Gida!\" = dance! Kick high, stamp hard: indlamu.",
        "explainFr": "« Gida ! » = danse ! Lève la jambe, frappe fort : indlamu.",
        "act": {
          "scene": "obi",
          "line": "Gida!",
          "npc": "obinna"
        }
      },
      {
        "id": "zu-k2a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Drum\" in Zulu?",
        "questionFr": "Comment dit-on « Tambour » en zoulou ?",
        "correctAnswer": "Isigubhu",
        "options": [
          "Gida",
          "Shaya",
          "Isigubhu",
          "Indlamu"
        ],
        "explain": "\"Isigubhu\" = Drum.",
        "explainFr": "« Isigubhu » = Tambour."
      },
      {
        "id": "zu-k2a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Dance\" in Zulu?",
        "questionFr": "Comment dit-on « Danser » en zoulou ?",
        "correctAnswer": "Gida",
        "options": [
          "Iculo",
          "Shaya",
          "Isigubhu",
          "Gida"
        ],
        "explain": "\"Gida\" = Dance.",
        "explainFr": "« Gida » = Danser."
      },
      {
        "id": "zu-k2a4-q19",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Kuhle! Hlala phansi manje.\"",
        "questionFr": "Fais ce que dit Themba : « Kuhle! Hlala phansi manje. »",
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
        "explain": "\"Manje\" = now.",
        "explainFr": "« Manje » = maintenant.",
        "act": {
          "scene": "obi",
          "line": "Kuhle! Hlala phansi manje.",
          "npc": "obinna"
        }
      },
      {
        "id": "zu-k2a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Sing\" in Zulu?",
        "questionFr": "Comment dit-on « Chanter » en zoulou ?",
        "correctAnswer": "Cula",
        "options": [
          "Injabulo",
          "Cula",
          "Iculo",
          "Shaya"
        ],
        "explain": "\"Cula\" = Sing.",
        "explainFr": "« Cula » = Chanter."
      }
    ]
  },
  {
    "id": "zu-k2a-5",
    "stageId": "zulu-stage-2",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the elder's chest",
    "titleFr": "Révision : le coffre de l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2a5-q1",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Hlala phansi nathi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Hlala phansi nathi. »",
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
        "explain": "\"Nathi\" = with us: sit down with us.",
        "explainFr": "« Nathi » = avec nous : assieds-toi avec nous.",
        "act": {
          "scene": "obi",
          "line": "Hlala phansi nathi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a5-q2",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Ngena, mntanami. Hlala phansi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Ngena, mntanami. Hlala phansi. »",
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
          "line": "Ngena, mntanami. Hlala phansi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a5-q3",
        "type": "multiple-choice",
        "question": "What does \"Isigubhu\" mean?",
        "questionFr": "Que veut dire « Isigubhu » ?",
        "correctAnswer": "Drum",
        "options": [
          "The Zulu stamping dance",
          "Drum",
          "Sing",
          "Hit, beat"
        ],
        "correctAnswerFr": "Tambour",
        "optionsFr": [
          "La danse zouloue frappée",
          "Tambour",
          "Chanter",
          "Frapper"
        ],
        "explain": "\"Isigubhu\" = Drum.",
        "explainFr": "« Isigubhu » = Tambour."
      },
      {
        "id": "zu-k2a5-q4",
        "type": "multiple-choice",
        "question": "What does \"Iculo\" mean?",
        "questionFr": "Que veut dire « Iculo » ?",
        "correctAnswer": "Song",
        "options": [
          "Sing",
          "Drum",
          "Dance",
          "Song"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Chanter",
          "Tambour",
          "Danser",
          "Chanson"
        ],
        "explain": "\"Iculo\" = Song.",
        "explainFr": "« Iculo » = Chanson."
      },
      {
        "id": "zu-k2a5-q5",
        "type": "multiple-choice",
        "question": "What does \"Isivakashi\" mean?",
        "questionFr": "Que veut dire « Isivakashi » ?",
        "correctAnswer": "Visitor, guest",
        "options": [
          "House",
          "Come in",
          "Sit down",
          "Visitor, guest"
        ],
        "correctAnswerFr": "Visiteur, invité",
        "optionsFr": [
          "Maison",
          "Entre",
          "Assieds-toi",
          "Visiteur, invité"
        ],
        "explain": "\"Isivakashi\" = Visitor, guest.",
        "explainFr": "« Isivakashi » = Visiteur, invité."
      },
      {
        "id": "zu-k2a5-q6",
        "type": "multiple-choice",
        "question": "What does \"Ngicela amanzi\" mean?",
        "questionFr": "Que veut dire « Ngicela amanzi » ?",
        "correctAnswer": "May I have water?",
        "options": [
          "May I have water?",
          "Taro (amadumbe)",
          "Take",
          "Thank you very much"
        ],
        "correctAnswerFr": "Puis-je avoir de l'eau ?",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "Taro (amadumbe)",
          "Prends",
          "Merci beaucoup"
        ],
        "explain": "\"Ngicela\" = I ask for: the polite way to ask.",
        "explainFr": "« Ngicela » = je demande : la façon polie."
      },
      {
        "id": "zu-k2a5-q7",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Ngicela amanzi, mntanami.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Ngicela amanzi, mntanami. »",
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
        "explain": "\"Ngicela amanzi\" = may I have water: the elder asks politely.",
        "explainFr": "« Ngicela amanzi » = puis-je avoir de l'eau : l'ancien demande poliment.",
        "act": {
          "scene": "obi",
          "line": "Ngicela amanzi, mntanami.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a5-q8",
        "type": "multiple-choice",
        "question": "What does \"Ushukela\" mean?",
        "questionFr": "Que veut dire « Ushukela » ?",
        "correctAnswer": "Sugar",
        "options": [
          "Sugar",
          "Cup",
          "Dish, bowl",
          "It is hot"
        ],
        "correctAnswerFr": "Sucre",
        "optionsFr": [
          "Sucre",
          "Tasse",
          "Plat, bol",
          "C'est chaud"
        ],
        "explain": "\"Ushukela\" = Sugar.",
        "explainFr": "« Ushukela » = Sucre."
      },
      {
        "id": "zu-k2a5-q9",
        "type": "multiple-choice",
        "question": "Which is the most polite way to ask for water?",
        "questionFr": "Quelle est la façon la plus polie de demander de l'eau ?",
        "correctAnswer": "Ngicela amanzi",
        "options": [
          "Ngicela amanzi",
          "Amanzi!",
          "Letha amanzi manje",
          "Nika amanzi"
        ]
      },
      {
        "id": "zu-k2a5-q10",
        "type": "multiple-choice",
        "question": "What does \"Idumbe\" mean?",
        "questionFr": "Que veut dire « Idumbe » ?",
        "correctAnswer": "Taro (amadumbe)",
        "options": [
          "May I have water?",
          "Give",
          "It is fine, no problem",
          "Taro (amadumbe)"
        ],
        "correctAnswerFr": "Taro (amadumbe)",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "Donne",
          "C'est bon, pas de souci",
          "Taro (amadumbe)"
        ],
        "explain": "\"Idumbe\" = a taro root; many = amadumbe, a favourite in KwaZulu-Natal.",
        "explainFr": "« Idumbe » = une racine de taro ; plusieurs = amadumbe."
      },
      {
        "id": "zu-k2a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Hit, beat\" in Zulu?",
        "questionFr": "Comment dit-on « Frapper » en zoulou ?",
        "correctAnswer": "Shaya",
        "options": [
          "Iculo",
          "Indlamu",
          "Shaya",
          "Isigubhu"
        ],
        "explain": "\"Shaya\" = Hit, beat.",
        "explainFr": "« Shaya » = Frapper."
      },
      {
        "id": "zu-k2a5-q12",
        "type": "multiple-choice",
        "question": "What does \"Ngena\" mean?",
        "questionFr": "Que veut dire « Ngena » ?",
        "correctAnswer": "Come in",
        "options": [
          "Homestead",
          "Sit down",
          "Welcome",
          "Come in"
        ],
        "correctAnswerFr": "Entre",
        "optionsFr": [
          "Foyer, enclos familial",
          "Assieds-toi",
          "Bienvenue",
          "Entre"
        ],
        "explain": "\"Ngena\" = come in, enter.",
        "explainFr": "« Ngena » = entre."
      },
      {
        "id": "zu-k2a5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Zulu?",
        "questionFr": "Comment dit-on « Bienvenue » en zoulou ?",
        "correctAnswer": "Siyakwamukela",
        "options": [
          "Isivakashi",
          "Siyakwamukela",
          "Ngena",
          "Indlunkulu"
        ],
        "explain": "\"Siyakwamukela\" = we welcome you.",
        "explainFr": "« Siyakwamukela » = nous t'accueillons."
      },
      {
        "id": "zu-k2a5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Sugar\" in Zulu?",
        "questionFr": "Comment dit-on « Sucre » en zoulou ?",
        "correctAnswer": "Ushukela",
        "options": [
          "Kuyashisa",
          "Ushukela",
          "Isitsha",
          "Kumnandi"
        ],
        "explain": "\"Ushukela\" = Sugar.",
        "explainFr": "« Ushukela » = Sucre."
      },
      {
        "id": "zu-k2a5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"House\" in Zulu?",
        "questionFr": "Comment dit-on « Maison » en zoulou ?",
        "correctAnswer": "Indlu",
        "options": [
          "Siyakwamukela",
          "Hlala phansi",
          "Isivakashi",
          "Indlu"
        ],
        "explain": "\"Indlu\" = House.",
        "explainFr": "« Indlu » = Maison."
      },
      {
        "id": "zu-k2a5-q16",
        "type": "multiple-choice",
        "question": "What does \"Thatha\" mean?",
        "questionFr": "Que veut dire « Thatha » ?",
        "correctAnswer": "Take",
        "options": [
          "May I have water?",
          "It is fine, no problem",
          "Taro (amadumbe)",
          "Take"
        ],
        "correctAnswerFr": "Prends",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "C'est bon, pas de souci",
          "Taro (amadumbe)",
          "Prends"
        ],
        "explain": "\"Thatha\" = Take.",
        "explainFr": "« Thatha » = Prends."
      },
      {
        "id": "zu-k2a5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"It is tasty, nice\" in Zulu?",
        "questionFr": "Comment dit-on « C'est bon, délicieux » en zoulou ?",
        "correctAnswer": "Kumnandi",
        "options": [
          "Itiye",
          "Kumnandi",
          "Kuyashisa",
          "Ushukela"
        ],
        "explain": "\"Kumnandi\" = It is tasty, nice.",
        "explainFr": "« Kumnandi » = C'est bon, délicieux."
      },
      {
        "id": "zu-k2a5-q18",
        "type": "multiple-choice",
        "question": "What does \"Indlamu\" mean?",
        "questionFr": "Que veut dire « Indlamu » ?",
        "correctAnswer": "The Zulu stamping dance",
        "options": [
          "Hit, beat",
          "Song",
          "Dance",
          "The Zulu stamping dance"
        ],
        "correctAnswerFr": "La danse zouloue frappée",
        "optionsFr": [
          "Frapper",
          "Chanson",
          "Danser",
          "La danse zouloue frappée"
        ],
        "explain": "\"Indlamu\" = the dance where the leg is kicked high and stamped down hard.",
        "explainFr": "« Indlamu » = la danse où la jambe monte haut puis frappe le sol."
      },
      {
        "id": "zu-k2a5-q19",
        "type": "multiple-choice",
        "question": "What does \"Ubisi\" mean?",
        "questionFr": "Que veut dire « Ubisi » ?",
        "correctAnswer": "Milk",
        "options": [
          "Cup",
          "It is hot",
          "Milk",
          "Tea"
        ],
        "correctAnswerFr": "Lait",
        "optionsFr": [
          "Tasse",
          "C'est chaud",
          "Lait",
          "Thé"
        ],
        "explain": "\"Ubisi\" = Milk.",
        "explainFr": "« Ubisi » = Lait."
      },
      {
        "id": "zu-k2a5-q20",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Kuhle! Hlala phansi manje.\"",
        "questionFr": "Fais ce que dit Themba : « Kuhle! Hlala phansi manje. »",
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
        "explain": "\"Manje\" = now.",
        "explainFr": "« Manje » = maintenant.",
        "act": {
          "scene": "obi",
          "line": "Kuhle! Hlala phansi manje.",
          "npc": "obinna"
        }
      }
    ]
  },
  {
    "id": "zu-k2a-6",
    "stageId": "zulu-stage-2",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ntambama kwaMkhulu: an afternoon at the elder's",
    "titleFr": "Ntambama kwaMkhulu : un après-midi chez l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2a6-q1",
        "type": "multiple-choice",
        "question": "A whole afternoon at Mkhulu's. At the gate you call:",
        "questionFr": "Tout un après-midi chez Mkhulu. Au portail, tu cries :",
        "correctAnswer": "Ekhaya!",
        "options": [
          "Ekhaya!",
          "Lala kahle!",
          "Hambani kahle!",
          "Cha!"
        ],
        "talk": {
          "who": "elder",
          "line": "Ngena!",
          "wave": true
        }
      },
      {
        "id": "zu-k2a6-q2",
        "type": "type-answer",
        "question": "Type \"It is fine, no problem\" in Zulu",
        "questionFr": "Écris « C'est bon, pas de souci » en zoulou",
        "correctAnswer": "Kulungile",
        "explain": "\"Kulungile\" = It is fine, no problem.",
        "explainFr": "« Kulungile » = C'est bon, pas de souci."
      },
      {
        "id": "zu-k2a6-q3",
        "type": "type-answer",
        "question": "Greet the elder with respect (the plural hello).",
        "questionFr": "Salue l'ancien avec respect (le bonjour au pluriel).",
        "correctAnswer": "Sanibonani",
        "talk": {
          "who": "elder",
          "line": "Siyakwamukela, mntanami.",
          "wave": true,
          "reply": "Yebo!"
        }
      },
      {
        "id": "zu-k2a6-q4",
        "type": "multiple-choice",
        "question": "How do you say \"House\" in Zulu?",
        "questionFr": "Comment dit-on « Maison » en zoulou ?",
        "correctAnswer": "Indlu",
        "options": [
          "Siyakwamukela",
          "Hlala phansi",
          "Isivakashi",
          "Indlu"
        ],
        "explain": "\"Indlu\" = House.",
        "explainFr": "« Indlu » = Maison."
      },
      {
        "id": "zu-k2a6-q5",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Hlala phansi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Hlala phansi. »",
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
          "line": "Hlala phansi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a6-q6",
        "type": "multiple-choice",
        "question": "What does \"Thatha\" mean?",
        "questionFr": "Que veut dire « Thatha » ?",
        "correctAnswer": "Take",
        "options": [
          "May I have water?",
          "It is fine, no problem",
          "Taro (amadumbe)",
          "Take"
        ],
        "correctAnswerFr": "Prends",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "C'est bon, pas de souci",
          "Taro (amadumbe)",
          "Prends"
        ],
        "explain": "\"Thatha\" = Take.",
        "explainFr": "« Thatha » = Prends."
      },
      {
        "id": "zu-k2a6-q7",
        "type": "multiple-choice",
        "question": "What does \"Nika\" mean?",
        "questionFr": "Que veut dire « Nika » ?",
        "correctAnswer": "Give",
        "options": [
          "Thank you very much",
          "May I have water?",
          "Give",
          "It is fine, no problem"
        ],
        "correctAnswerFr": "Donne",
        "optionsFr": [
          "Merci beaucoup",
          "Puis-je avoir de l'eau ?",
          "Donne",
          "C'est bon, pas de souci"
        ],
        "explain": "\"Nika\" = Give.",
        "explainFr": "« Nika » = Donne."
      },
      {
        "id": "zu-k2a6-q8",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Ngicela ulethe isitsha kubavakashi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Ngicela ulethe isitsha kubavakashi. »",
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
        "explain": "\"Kubavakashi\" = to the visitors.",
        "explainFr": "« Kubavakashi » = aux visiteurs.",
        "act": {
          "scene": "obi",
          "line": "Ngicela ulethe isitsha kubavakashi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2a6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Zulu?",
        "questionFr": "Comment dit-on « Bienvenue » en zoulou ?",
        "correctAnswer": "Siyakwamukela",
        "options": [
          "Isivakashi",
          "Siyakwamukela",
          "Ngena",
          "Indlunkulu"
        ],
        "explain": "\"Siyakwamukela\" = we welcome you.",
        "explainFr": "« Siyakwamukela » = nous t'accueillons."
      },
      {
        "id": "zu-k2a6-q10",
        "type": "multiple-choice",
        "question": "What does \"Siyakwamukela\" mean?",
        "questionFr": "Que veut dire « Siyakwamukela » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Welcome",
          "Visitor, guest",
          "Sit down",
          "Homestead"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Bienvenue",
          "Visiteur, invité",
          "Assieds-toi",
          "Foyer, enclos familial"
        ],
        "explain": "\"Siyakwamukela\" = we welcome you.",
        "explainFr": "« Siyakwamukela » = nous t'accueillons."
      },
      {
        "id": "zu-k2a6-q11",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Ngicela amanzi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Ngicela amanzi. »",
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
          "line": "Ngicela amanzi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a6-q12",
        "type": "multiple-choice",
        "question": "Why is the great house at the top of the homestead circle?",
        "questionFr": "Pourquoi la grande maison est-elle en haut du cercle ?",
        "correctAnswer": "It is the head of the family's house",
        "options": [
          "It is the head of the family's house",
          "It is the shop",
          "It keeps the rain off",
          "It is for the goats"
        ],
        "correctAnswerFr": "C'est la maison du chef de famille",
        "optionsFr": [
          "C'est la maison du chef de famille",
          "C'est la boutique",
          "Elle protège de la pluie",
          "C'est pour les chèvres"
        ],
        "explain": "In a Zulu umuzi the houses stand in a circle around the cattle kraal; the great house (indlunkulu) faces the gate from the top.",
        "explainFr": "Dans un umuzi zoulou, les maisons forment un cercle autour de l'enclos ; la grande maison (indlunkulu) fait face au portail."
      },
      {
        "id": "zu-k2a6-q13",
        "type": "multiple-choice",
        "question": "How do you say \"The Zulu stamping dance\" in Zulu?",
        "questionFr": "Comment dit-on « La danse zouloue frappée » en zoulou ?",
        "correctAnswer": "Indlamu",
        "options": [
          "Gida",
          "Shaya",
          "Indlamu",
          "Isigubhu"
        ],
        "explain": "\"Indlamu\" = the dance where the leg is kicked high and stamped down hard.",
        "explainFr": "« Indlamu » = la danse où la jambe monte haut puis frappe le sol."
      },
      {
        "id": "zu-k2a6-q14",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Sukuma! Gida!\"",
        "questionFr": "Fais ce que dit Themba : « Sukuma! Gida! »",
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
        "explain": "Themba plays: dance!",
        "explainFr": "Themba joue : danse !",
        "act": {
          "scene": "obi",
          "line": "Sukuma! Gida!",
          "npc": "obinna"
        }
      },
      {
        "id": "zu-k2a6-q15",
        "type": "multiple-choice",
        "question": "What does \"Isitsha\" mean?",
        "questionFr": "Que veut dire « Isitsha » ?",
        "correctAnswer": "Dish, bowl",
        "options": [
          "Cup",
          "Dish, bowl",
          "Tea",
          "It is hot"
        ],
        "correctAnswerFr": "Plat, bol",
        "optionsFr": [
          "Tasse",
          "Plat, bol",
          "Thé",
          "C'est chaud"
        ],
        "explain": "\"Isitsha\" = Dish, bowl.",
        "explainFr": "« Isitsha » = Plat, bol."
      },
      {
        "id": "zu-k2a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Idumbe\" mean?",
        "questionFr": "Que veut dire « Idumbe » ?",
        "correctAnswer": "Taro (amadumbe)",
        "options": [
          "May I have water?",
          "Give",
          "It is fine, no problem",
          "Taro (amadumbe)"
        ],
        "correctAnswerFr": "Taro (amadumbe)",
        "optionsFr": [
          "Puis-je avoir de l'eau ?",
          "Donne",
          "C'est bon, pas de souci",
          "Taro (amadumbe)"
        ],
        "explain": "\"Idumbe\" = a taro root; many = amadumbe, a favourite in KwaZulu-Natal.",
        "explainFr": "« Idumbe » = une racine de taro ; plusieurs = amadumbe."
      },
      {
        "id": "zu-k2a6-q17",
        "type": "multiple-choice",
        "question": "The elder thanks you: \"Ngiyabonga, mntanami.\" What do you answer?",
        "questionFr": "L'ancien te remercie : « Ngiyabonga, mntanami. » Que réponds-tu ?",
        "correctAnswer": "Kulungile, Mkhulu",
        "options": [
          "Kulungile, Mkhulu",
          "Ekhaya, Mkhulu",
          "Wozani, Mkhulu",
          "Uxolo, Mkhulu"
        ]
      },
      {
        "id": "zu-k2a6-q18",
        "type": "multiple-choice",
        "question": "Themba brings his drum to the great house. What is it called?",
        "questionFr": "Themba apporte son tambour à la grande maison. Comment s'appelle-t-il ?",
        "correctAnswer": "Isigubhu",
        "options": [
          "Isigubhu",
          "Iculo",
          "Itiye",
          "Indlu"
        ]
      },
      {
        "id": "zu-k2a6-q19",
        "type": "type-answer",
        "question": "Mkhulu says \"Ngena!\" What does he want you to do? Type the word that means come in.",
        "questionFr": "Mkhulu dit « Ngena ! » Écris le mot qui veut dire entre.",
        "correctAnswer": "Ngena"
      },
      {
        "id": "zu-k2a6-q20",
        "type": "multiple-choice",
        "question": "You leave. What do you say to Mkhulu, who stays?",
        "questionFr": "Tu pars. Que dis-tu à Mkhulu, qui reste ?",
        "correctAnswer": "Sala kahle, Mkhulu",
        "options": [
          "Sala kahle, Mkhulu",
          "Hamba kahle, Mkhulu",
          "Ngena, Mkhulu",
          "Gida, Mkhulu"
        ],
        "talk": {
          "who": "elder",
          "line": "Hamba kahle, sivakashi sami.",
          "wave": true,
          "reply": "Sala kahle!"
        }
      }
    ]
  },
  {
    "id": "zu-k2a-7",
    "stageId": "zulu-stage-2",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Isivivinyo sikaMkhulu Ndlovu: the elder's test",
    "titleFr": "Isivivinyo sikaMkhulu Ndlovu : l'épreuve de l'ancien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2a7-q1",
        "type": "multiple-choice",
        "question": "The elder's test. You arrive while Mkhulu and two old friends sit by the great house. What do you say?",
        "questionFr": "L'épreuve de l'ancien. Tu arrives quand Mkhulu et deux vieux amis sont assis devant la grande maison. Que dis-tu ?",
        "correctAnswer": "Sanibonani, bomkhulu",
        "options": [
          "Sanibonani, bomkhulu",
          "Sawubona, mfana",
          "Lala kahle",
          "Hamba kahle"
        ],
        "explain": "\"Bomkhulu\" = grandfathers (more than one). Sanibonani to elders, always.",
        "explainFr": "« Bomkhulu » = grands-pères (plusieurs). Sanibonani aux anciens, toujours.",
        "talk": {
          "who": "elder",
          "line": "Yebo, mntanami! Ngena.",
          "wave": true,
          "reply": "Ngiyabonga!"
        }
      },
      {
        "id": "zu-k2a7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Come in\" in Zulu?",
        "questionFr": "Comment dit-on « Entre » en zoulou ?",
        "correctAnswer": "Ngena",
        "options": [
          "Indlu",
          "Ngena",
          "Umuzi",
          "Indlunkulu"
        ],
        "explain": "\"Ngena\" = come in, enter.",
        "explainFr": "« Ngena » = entre."
      },
      {
        "id": "zu-k2a7-m2",
        "type": "multiple-choice",
        "question": "What does \"Gida\" mean?",
        "questionFr": "Que veut dire « Gida » ?",
        "correctAnswer": "Dance",
        "options": [
          "Song",
          "Sing",
          "The Zulu stamping dance",
          "Dance"
        ],
        "correctAnswerFr": "Danser",
        "optionsFr": [
          "Chanson",
          "Chanter",
          "La danse zouloue frappée",
          "Danser"
        ],
        "explain": "\"Gida\" = Dance.",
        "explainFr": "« Gida » = Danser."
      },
      {
        "id": "zu-k2a7-m3",
        "type": "multiple-choice",
        "question": "What does \"Kuyashisa\" mean?",
        "questionFr": "Que veut dire « Kuyashisa » ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is hot",
          "Milk",
          "It is tasty, nice",
          "Sugar"
        ],
        "correctAnswerFr": "C'est chaud",
        "optionsFr": [
          "C'est chaud",
          "Lait",
          "C'est bon, délicieux",
          "Sucre"
        ],
        "explain": "\"Kuyashisa\" = It is hot.",
        "explainFr": "« Kuyashisa » = C'est chaud."
      },
      {
        "id": "zu-k2a7-m4",
        "type": "multiple-choice",
        "question": "What does \"Injabulo\" mean?",
        "questionFr": "Que veut dire « Injabulo » ?",
        "correctAnswer": "Joy",
        "options": [
          "Joy",
          "Drum",
          "Sing",
          "Dance"
        ],
        "correctAnswerFr": "Joie",
        "optionsFr": [
          "Joie",
          "Tambour",
          "Chanter",
          "Danser"
        ],
        "explain": "\"Injabulo\" = Joy.",
        "explainFr": "« Injabulo » = Joie."
      },
      {
        "id": "zu-k2a7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Take\" in Zulu?",
        "questionFr": "Comment dit-on « Prends » en zoulou ?",
        "correctAnswer": "Thatha",
        "options": [
          "Nika",
          "Ngicela amanzi",
          "Ngiyabonga kakhulu",
          "Thatha"
        ],
        "explain": "\"Thatha\" = Take.",
        "explainFr": "« Thatha » = Prends."
      },
      {
        "id": "zu-k2a7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Homestead\" in Zulu?",
        "questionFr": "Comment dit-on « Foyer, enclos familial » en zoulou ?",
        "correctAnswer": "Umuzi",
        "options": [
          "Umuzi",
          "Isivakashi",
          "Hlala phansi",
          "Ngena"
        ],
        "explain": "\"Umuzi\" = the homestead: houses in a circle around the cattle kraal.",
        "explainFr": "« Umuzi » = le foyer : des maisons en cercle autour de l'enclos du bétail."
      },
      {
        "id": "zu-k2a7-m7",
        "type": "multiple-choice",
        "question": "What does \"Iculo\" mean?",
        "questionFr": "Que veut dire « Iculo » ?",
        "correctAnswer": "Song",
        "options": [
          "Sing",
          "Drum",
          "Dance",
          "Song"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Chanter",
          "Tambour",
          "Danser",
          "Chanson"
        ],
        "explain": "\"Iculo\" = Song.",
        "explainFr": "« Iculo » = Chanson."
      },
      {
        "id": "zu-k2a7-m8",
        "type": "multiple-choice",
        "question": "What does \"Indlu\" mean?",
        "questionFr": "Que veut dire « Indlu » ?",
        "correctAnswer": "House",
        "options": [
          "Visitor, guest",
          "House",
          "Homestead",
          "Come in"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Visiteur, invité",
          "Maison",
          "Foyer, enclos familial",
          "Entre"
        ],
        "explain": "\"Indlu\" = House.",
        "explainFr": "« Indlu » = Maison."
      },
      {
        "id": "zu-k2a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Taro (amadumbe)\" in Zulu?",
        "questionFr": "Comment dit-on « Taro (amadumbe) » en zoulou ?",
        "correctAnswer": "Idumbe",
        "options": [
          "Idumbe",
          "Ngicela amanzi",
          "Nika",
          "Thatha"
        ],
        "explain": "\"Idumbe\" = a taro root; many = amadumbe, a favourite in KwaZulu-Natal.",
        "explainFr": "« Idumbe » = une racine de taro ; plusieurs = amadumbe."
      },
      {
        "id": "zu-k2a7-m10",
        "type": "multiple-choice",
        "question": "What does \"Ubisi\" mean?",
        "questionFr": "Que veut dire « Ubisi » ?",
        "correctAnswer": "Milk",
        "options": [
          "Cup",
          "It is hot",
          "Milk",
          "Tea"
        ],
        "correctAnswerFr": "Lait",
        "optionsFr": [
          "Tasse",
          "C'est chaud",
          "Lait",
          "Thé"
        ],
        "explain": "\"Ubisi\" = Milk.",
        "explainFr": "« Ubisi » = Lait."
      },
      {
        "id": "zu-k2a7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Cup\" in Zulu?",
        "questionFr": "Comment dit-on « Tasse » en zoulou ?",
        "correctAnswer": "Inkomishi",
        "options": [
          "Itiye",
          "Inkomishi",
          "Isitsha",
          "Kuyashisa"
        ],
        "explain": "\"Inkomishi\" = Cup.",
        "explainFr": "« Inkomishi » = Tasse."
      },
      {
        "id": "zu-k2a7-m12",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Hlala phansi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Hlala phansi. »",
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
          "line": "Hlala phansi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"The Zulu stamping dance\" in Zulu?",
        "questionFr": "Comment dit-on « La danse zouloue frappée » en zoulou ?",
        "correctAnswer": "Indlamu",
        "options": [
          "Gida",
          "Shaya",
          "Indlamu",
          "Isigubhu"
        ],
        "explain": "\"Indlamu\" = the dance where the leg is kicked high and stamped down hard.",
        "explainFr": "« Indlamu » = la danse où la jambe monte haut puis frappe le sol."
      },
      {
        "id": "zu-k2a7-m14",
        "type": "multiple-choice",
        "question": "What does \"Ushukela\" mean?",
        "questionFr": "Que veut dire « Ushukela » ?",
        "correctAnswer": "Sugar",
        "options": [
          "Sugar",
          "Cup",
          "Dish, bowl",
          "It is hot"
        ],
        "correctAnswerFr": "Sucre",
        "optionsFr": [
          "Sucre",
          "Tasse",
          "Plat, bol",
          "C'est chaud"
        ],
        "explain": "\"Ushukela\" = Sugar.",
        "explainFr": "« Ushukela » = Sucre."
      },
      {
        "id": "zu-k2a7-m15",
        "type": "multiple-choice",
        "question": "What does \"Hlala phansi\" mean?",
        "questionFr": "Que veut dire « Hlala phansi » ?",
        "correctAnswer": "Sit down",
        "options": [
          "Visitor, guest",
          "Welcome",
          "Sit down",
          "House"
        ],
        "correctAnswerFr": "Assieds-toi",
        "optionsFr": [
          "Visiteur, invité",
          "Bienvenue",
          "Assieds-toi",
          "Maison"
        ],
        "explain": "\"Hlala phansi\" = Sit down.",
        "explainFr": "« Hlala phansi » = Assieds-toi."
      },
      {
        "id": "zu-k2a7-m16",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Ngicela amanzi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Ngicela amanzi. »",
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
          "line": "Ngicela amanzi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2a7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Zulu?",
        "questionFr": "Comment dit-on « Merci beaucoup » en zoulou ?",
        "correctAnswer": "Ngiyabonga kakhulu",
        "options": [
          "Idumbe",
          "Kulungile",
          "Thatha",
          "Ngiyabonga kakhulu"
        ],
        "explain": "\"Ngiyabonga kakhulu\" = Thank you very much.",
        "explainFr": "« Ngiyabonga kakhulu » = Merci beaucoup."
      },
      {
        "id": "zu-k2a7-m18",
        "type": "multiple-choice",
        "question": "What does \"Nika\" mean?",
        "questionFr": "Que veut dire « Nika » ?",
        "correctAnswer": "Give",
        "options": [
          "Thank you very much",
          "May I have water?",
          "Give",
          "It is fine, no problem"
        ],
        "correctAnswerFr": "Donne",
        "optionsFr": [
          "Merci beaucoup",
          "Puis-je avoir de l'eau ?",
          "Donne",
          "C'est bon, pas de souci"
        ],
        "explain": "\"Nika\" = Give.",
        "explainFr": "« Nika » = Donne."
      },
      {
        "id": "zu-k2a7-q20",
        "type": "multiple-choice",
        "question": "Mkhulu Ndlovu: \"Unenhlonipho!\" What are you?",
        "questionFr": "Mkhulu Ndlovu : « Unenhlonipho ! » Que es-tu ?",
        "correctAnswer": "Respectful",
        "options": [
          "Respectful",
          "Hungry",
          "Late",
          "Lost"
        ],
        "correctAnswerFr": "Respectueux",
        "optionsFr": [
          "Respectueux",
          "Affamé",
          "En retard",
          "Perdu"
        ],
        "explain": "\"Onenhlonipho\" = one who has respect: your title for this stage!",
        "explainFr": "« Onenhlonipho » = celui qui a du respect : ton titre !",
        "talk": {
          "who": "elder",
          "line": "Kuhle! Unenhlonipho!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "zu-k2b-1",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ubani? Yini? Who and what",
    "titleFr": "Ubani ? Yini ? Qui et quoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2b1-q1",
        "type": "multiple-choice",
        "question": "Sipho points at Themba. What is he asking?",
        "questionFr": "Sipho montre Themba du doigt. Que demande-t-il ?",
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
          "line": "Ngubani lo?",
          "reply": "NguThemba!"
        }
      },
      {
        "id": "zu-k2b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Ubani?\" mean?",
        "questionFr": "Que veut dire « Ubani? » ?",
        "correctAnswer": "Who?",
        "options": [
          "What is this?",
          "What?",
          "Who?",
          "Who is this?"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Quoi ?",
          "Qui ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Ubani?\" = Who?",
        "explainFr": "« Ubani? » = Qui ?"
      },
      {
        "id": "zu-k2b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Yini?\" mean?",
        "questionFr": "Que veut dire « Yini? » ?",
        "correctAnswer": "What?",
        "options": [
          "What is this?",
          "This is my friend",
          "What?",
          "Who is this?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "C'est mon ami",
          "Quoi ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Yini?\" = What?",
        "explainFr": "« Yini? » = Quoi ?"
      },
      {
        "id": "zu-k2b1-q4",
        "type": "multiple-choice",
        "question": "What does \"Ngubani lo?\" mean?",
        "questionFr": "Que veut dire « Ngubani lo? » ?",
        "correctAnswer": "Who is this?",
        "options": [
          "This is my friend",
          "Who is this?",
          "It is a chair",
          "Who?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "C'est mon ami",
          "Qui est-ce ?",
          "C'est une chaise",
          "Qui ?"
        ],
        "explain": "\"Lo\" = this (person).",
        "explainFr": "« Lo » = celui-ci (une personne)."
      },
      {
        "id": "zu-k2b1-q5",
        "type": "multiple-choice",
        "question": "Nomsa holds up a cup: \"Yini lena?\" Answer:",
        "questionFr": "Nomsa montre une tasse : « Yini lena ? » Réponds :",
        "correctAnswer": "Yinkomishi",
        "options": [
          "Yinkomishi",
          "Yisitulo",
          "Umnyango",
          "Isibani"
        ],
        "explain": "\"Yinkomishi\" = it is a cup (yi- + inkomishi).",
        "explainFr": "« Yinkomishi » = c'est une tasse.",
        "talk": {
          "who": "ada",
          "line": "Yini lena?"
        }
      },
      {
        "id": "zu-k2b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Yini lena?\" mean?",
        "questionFr": "Que veut dire « Yini lena? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "Who?",
          "This is my friend",
          "Who is this?",
          "What is this?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qui ?",
          "C'est mon ami",
          "Qui est-ce ?",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Lena\" = this (thing, in the i- / in- class).",
        "explainFr": "« Lena » = ceci (une chose)."
      },
      {
        "id": "zu-k2b1-q7",
        "type": "multiple-choice",
        "question": "What does \"Lo ngumngane wami\" mean?",
        "questionFr": "Que veut dire « Lo ngumngane wami » ?",
        "correctAnswer": "This is my friend",
        "options": [
          "Who?",
          "It is a chair",
          "This is my friend",
          "What?"
        ],
        "correctAnswerFr": "C'est mon ami",
        "optionsFr": [
          "Qui ?",
          "C'est une chaise",
          "C'est mon ami",
          "Quoi ?"
        ],
        "explain": "\"Lo ngumngane wami\" = This is my friend.",
        "explainFr": "« Lo ngumngane wami » = C'est mon ami."
      },
      {
        "id": "zu-k2b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Yisitulo\" mean?",
        "questionFr": "Que veut dire « Yisitulo » ?",
        "correctAnswer": "It is a chair",
        "options": [
          "Who is this?",
          "This is my friend",
          "It is a chair",
          "Who?"
        ],
        "correctAnswerFr": "C'est une chaise",
        "optionsFr": [
          "Qui est-ce ?",
          "C'est mon ami",
          "C'est une chaise",
          "Qui ?"
        ],
        "explain": "\"Yi-\" = it is: isitulo -> yisitulo.",
        "explainFr": "« Yi- » = c'est : isitulo -> yisitulo."
      },
      {
        "id": "zu-k2b1-q9",
        "type": "multiple-choice",
        "question": "\"Ngu-\" or \"yi-\": which one goes in front of a person's name?",
        "questionFr": "« Ngu- » ou « yi- » : lequel devant le nom d'une personne ?",
        "correctAnswer": "Ngu-",
        "options": [
          "Ngu-",
          "Yi-",
          "Both",
          "Neither"
        ],
        "correctAnswerFr": "Ngu-",
        "optionsFr": [
          "Ngu-",
          "Yi-",
          "Les deux",
          "Aucun"
        ],
        "explain": "\"It is\" joins the word: nguSipho, nguMkhulu, ngumngane (people, u- words) but yisitulo, yinkomishi (i- words).",
        "explainFr": "« C'est » se colle au mot : nguSipho, ngumngane (mots en u-) mais yisitulo, yinkomishi (mots en i-)."
      },
      {
        "id": "zu-k2b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"It is a chair\" in Zulu?",
        "questionFr": "Comment dit-on « C'est une chaise » en zoulou ?",
        "correctAnswer": "Yisitulo",
        "options": [
          "Yisitulo",
          "Ngubani lo?",
          "Lo ngumngane wami",
          "Yini lena?"
        ],
        "explain": "\"Yi-\" = it is: isitulo -> yisitulo.",
        "explainFr": "« Yi- » = c'est : isitulo -> yisitulo."
      },
      {
        "id": "zu-k2b1-q11",
        "type": "type-answer",
        "question": "Type \"Who is this?\" in Zulu",
        "questionFr": "Écris « Qui est-ce ? » en zoulou",
        "correctAnswer": "Ngubani lo",
        "explain": "\"Lo\" = this (person).",
        "explainFr": "« Lo » = celui-ci (une personne)."
      },
      {
        "id": "zu-k2b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"This is my friend\" in Zulu?",
        "questionFr": "Comment dit-on « C'est mon ami » en zoulou ?",
        "correctAnswer": "Lo ngumngane wami",
        "options": [
          "Ngubani lo?",
          "Yisitulo",
          "Lo ngumngane wami",
          "Yini?"
        ],
        "explain": "\"Lo ngumngane wami\" = This is my friend.",
        "explainFr": "« Lo ngumngane wami » = C'est mon ami."
      },
      {
        "id": "zu-k2b1-q13",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Letha leya nkomishi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Letha leya nkomishi. »",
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
        "explain": "\"Leya\" = that (over there).",
        "explainFr": "« Leya » = celle-là.",
        "act": {
          "scene": "obi",
          "line": "Letha leya nkomishi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2b1-q14",
        "type": "type-answer",
        "question": "Type \"What?\" in Zulu",
        "questionFr": "Écris « Quoi ? » en zoulou",
        "correctAnswer": "Yini",
        "explain": "\"Yini?\" = What?",
        "explainFr": "« Yini? » = Quoi ?"
      },
      {
        "id": "zu-k2b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"What is this?\" in Zulu?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en zoulou ?",
        "correctAnswer": "Yini lena?",
        "options": [
          "Yisitulo",
          "Ubani?",
          "Yini lena?",
          "Ngubani lo?"
        ],
        "explain": "\"Lena\" = this (thing, in the i- / in- class).",
        "explainFr": "« Lena » = ceci (une chose)."
      },
      {
        "id": "zu-k2b1-q16",
        "type": "type-answer",
        "question": "Type \"Who?\" in Zulu",
        "questionFr": "Écris « Qui ? » en zoulou",
        "correctAnswer": "Ubani",
        "explain": "\"Ubani?\" = Who?",
        "explainFr": "« Ubani? » = Qui ?"
      },
      {
        "id": "zu-k2b1-q17",
        "type": "type-answer",
        "question": "Ask: \"What is this?\"",
        "questionFr": "Demande : « Qu'est-ce que c'est ? »",
        "correctAnswer": "Yini lena"
      },
      {
        "id": "zu-k2b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Who is this?\" in Zulu?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en zoulou ?",
        "correctAnswer": "Ngubani lo?",
        "options": [
          "Lo ngumngane wami",
          "Ubani?",
          "Yini?",
          "Ngubani lo?"
        ],
        "explain": "\"Lo\" = this (person).",
        "explainFr": "« Lo » = celui-ci (une personne)."
      },
      {
        "id": "zu-k2b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Zulu?",
        "questionFr": "Comment dit-on « Quoi ? » en zoulou ?",
        "correctAnswer": "Yini?",
        "options": [
          "Yini lena?",
          "Lo ngumngane wami",
          "Yini?",
          "Ubani?"
        ],
        "explain": "\"Yini?\" = What?",
        "explainFr": "« Yini? » = Quoi ?"
      },
      {
        "id": "zu-k2b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Zulu?",
        "questionFr": "Comment dit-on « Qui ? » en zoulou ?",
        "correctAnswer": "Ubani?",
        "options": [
          "Ubani?",
          "Yisitulo",
          "Yini?",
          "Lo ngumngane wami"
        ],
        "explain": "\"Ubani?\" = Who?",
        "explainFr": "« Ubani? » = Qui ?"
      }
    ]
  },
  {
    "id": "zu-k2b-2",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Ikuphi? Where is it?",
    "titleFr": "Ikuphi ? Où est-ce ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2b2-q1",
        "type": "multiple-choice",
        "question": "What does \"Kuphi?\" mean?",
        "questionFr": "Que veut dire « Kuphi? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where?",
          "Where are you going?",
          "Near",
          "Far"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où ?",
          "Où vas-tu ?",
          "Près",
          "Loin"
        ],
        "explain": "\"Kuphi?\" = Where?",
        "explainFr": "« Kuphi? » = Où ?"
      },
      {
        "id": "zu-k2b2-q2",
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
        "explain": "The market is ahead: \"iphambili\" = it is in front.",
        "explainFr": "Le marché est devant : « iphambili » = il est devant.",
        "place": {
          "kind": "road",
          "line": "Imakethe iphambili. Qonda!"
        }
      },
      {
        "id": "zu-k2b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ikuphi?\" mean?",
        "questionFr": "Que veut dire « Ikuphi? » ?",
        "correctAnswer": "Where is it?",
        "options": [
          "Ahead, in front",
          "Far",
          "Where are you going?",
          "Where is it?"
        ],
        "correctAnswerFr": "Où est-elle ?",
        "optionsFr": [
          "Devant",
          "Loin",
          "Où vas-tu ?",
          "Où est-elle ?"
        ],
        "explain": "\"Ikuphi?\" = Where is it?",
        "explainFr": "« Ikuphi? » = Où est-elle ?"
      },
      {
        "id": "zu-k2b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Phambili\" mean?",
        "questionFr": "Que veut dire « Phambili » ?",
        "correctAnswer": "Ahead, in front",
        "options": [
          "Where?",
          "Where are you going?",
          "Far",
          "Ahead, in front"
        ],
        "correctAnswerFr": "Devant",
        "optionsFr": [
          "Où ?",
          "Où vas-tu ?",
          "Loin",
          "Devant"
        ],
        "explain": "\"Phambili\" = Ahead, in front.",
        "explainFr": "« Phambili » = Devant."
      },
      {
        "id": "zu-k2b2-q5",
        "type": "multiple-choice",
        "question": "Sipho asks \"Uyaphi?\" What does he want to know?",
        "questionFr": "Sipho demande « Uyaphi ? » Que veut-il savoir ?",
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
          "line": "Uyaphi?",
          "reply": "Emakethe!"
        }
      },
      {
        "id": "zu-k2b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Eduze\" mean?",
        "questionFr": "Que veut dire « Eduze » ?",
        "correctAnswer": "Near",
        "options": [
          "Far",
          "Where?",
          "Ahead, in front",
          "Near"
        ],
        "correctAnswerFr": "Près",
        "optionsFr": [
          "Loin",
          "Où ?",
          "Devant",
          "Près"
        ],
        "explain": "\"Eduze\" = Near.",
        "explainFr": "« Eduze » = Près."
      },
      {
        "id": "zu-k2b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Kude\" mean?",
        "questionFr": "Que veut dire « Kude » ?",
        "correctAnswer": "Far",
        "options": [
          "Ahead, in front",
          "Where are you going?",
          "Far",
          "Near"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Devant",
          "Où vas-tu ?",
          "Loin",
          "Près"
        ],
        "explain": "\"Kude\" = Far.",
        "explainFr": "« Kude » = Loin."
      },
      {
        "id": "zu-k2b2-q8",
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
        "explain": "The school is on the right.",
        "explainFr": "L'école est à droite.",
        "place": {
          "kind": "road",
          "line": "Isikole sikwesokudla."
        }
      },
      {
        "id": "zu-k2b2-q9",
        "type": "multiple-choice",
        "question": "What does \"Uyaphi?\" mean?",
        "questionFr": "Que veut dire « Uyaphi? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Near",
          "Far",
          "Where is it?",
          "Where are you going?"
        ],
        "correctAnswerFr": "Où vas-tu ?",
        "optionsFr": [
          "Près",
          "Loin",
          "Où est-elle ?",
          "Où vas-tu ?"
        ],
        "explain": "\"Uya-phi?\" = you are going where?",
        "explainFr": "« Uya-phi ? » = tu vas où ?"
      },
      {
        "id": "zu-k2b2-q10",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Zulu",
        "questionFr": "Écris « Où est-elle ? » en zoulou",
        "correctAnswer": "Ikuphi",
        "explain": "\"Ikuphi?\" = Where is it?",
        "explainFr": "« Ikuphi? » = Où est-elle ?"
      },
      {
        "id": "zu-k2b2-q11",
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
        "explain": "Home is to the left.",
        "explainFr": "La maison est à gauche.",
        "place": {
          "kind": "road",
          "line": "Ekhaya kukwesobunxele."
        }
      },
      {
        "id": "zu-k2b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Zulu?",
        "questionFr": "Comment dit-on « Loin » en zoulou ?",
        "correctAnswer": "Kude",
        "options": [
          "Eduze",
          "Uyaphi?",
          "Kude",
          "Kuphi?"
        ],
        "explain": "\"Kude\" = Far.",
        "explainFr": "« Kude » = Loin."
      },
      {
        "id": "zu-k2b2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Zulu?",
        "questionFr": "Comment dit-on « Où vas-tu ? » en zoulou ?",
        "correctAnswer": "Uyaphi?",
        "options": [
          "Phambili",
          "Kude",
          "Eduze",
          "Uyaphi?"
        ],
        "explain": "\"Uya-phi?\" = you are going where?",
        "explainFr": "« Uya-phi ? » = tu vas où ?"
      },
      {
        "id": "zu-k2b2-q14",
        "type": "multiple-choice",
        "question": "\"Imakethe ikude?\" \"Cha, iseduze.\" Is the market far?",
        "questionFr": "« Imakethe ikude ? » « Cha, iseduze. » Le marché est-il loin ?",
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
        "id": "zu-k2b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Zulu?",
        "questionFr": "Comment dit-on « Où ? » en zoulou ?",
        "correctAnswer": "Kuphi?",
        "options": [
          "Uyaphi?",
          "Eduze",
          "Phambili",
          "Kuphi?"
        ],
        "explain": "\"Kuphi?\" = Where?",
        "explainFr": "« Kuphi? » = Où ?"
      },
      {
        "id": "zu-k2b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Where is it?\" in Zulu?",
        "questionFr": "Comment dit-on « Où est-elle ? » en zoulou ?",
        "correctAnswer": "Ikuphi?",
        "options": [
          "Kuphi?",
          "Uyaphi?",
          "Ikuphi?",
          "Phambili"
        ],
        "explain": "\"Ikuphi?\" = Where is it?",
        "explainFr": "« Ikuphi? » = Où est-elle ?"
      },
      {
        "id": "zu-k2b2-q17",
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
          "line": "Cha! Buyela emuva."
        }
      },
      {
        "id": "zu-k2b2-q18",
        "type": "type-answer",
        "question": "Type \"Where?\" in Zulu",
        "questionFr": "Écris « Où ? » en zoulou",
        "correctAnswer": "Kuphi",
        "explain": "\"Kuphi?\" = Where?",
        "explainFr": "« Kuphi? » = Où ?"
      },
      {
        "id": "zu-k2b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Near\" in Zulu?",
        "questionFr": "Comment dit-on « Près » en zoulou ?",
        "correctAnswer": "Eduze",
        "options": [
          "Kuphi?",
          "Phambili",
          "Ikuphi?",
          "Eduze"
        ],
        "explain": "\"Eduze\" = Near.",
        "explainFr": "« Eduze » = Près."
      },
      {
        "id": "zu-k2b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Ahead, in front\" in Zulu?",
        "questionFr": "Comment dit-on « Devant » en zoulou ?",
        "correctAnswer": "Phambili",
        "options": [
          "Uyaphi?",
          "Eduze",
          "Phambili",
          "Kude"
        ],
        "explain": "\"Phambili\" = Ahead, in front.",
        "explainFr": "« Phambili » = Devant."
      }
    ]
  },
  {
    "id": "zu-k2b-3",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Mangaki? Counting things",
    "titleFr": "Mangaki ? Compter les choses",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2b3-q1",
        "type": "multiple-choice",
        "question": "What does \"Mangaki?\" mean?",
        "questionFr": "Que veut dire « Mangaki? » ?",
        "correctAnswer": "How many?",
        "options": [
          "Two (things)",
          "Three (things)",
          "Five (things)",
          "How many?"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Deux (objets)",
          "Trois (objets)",
          "Cinq (objets)",
          "Combien ?"
        ],
        "explain": "\"-ngaki\" = how many; it takes the class: amadumbe mangaki? (how many taro roots?)",
        "explainFr": "« -ngaki » = combien ; il prend la classe : amadumbe mangaki ?"
      },
      {
        "id": "zu-k2b3-q2",
        "type": "multiple-choice",
        "question": "Mkhulu Ndlovu asks: \"Nginike idumbe linye.\" Give the right number.",
        "questionFr": "Mkhulu Ndlovu demande : « Nginike idumbe linye. » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"Linye\" = one: idumbe linye = one taro root. The number comes AFTER the thing.",
        "explainFr": "« Linye » = un : idumbe linye = un taro. Le nombre vient APRÈS la chose.",
        "act": {
          "scene": "obi",
          "line": "Nginike idumbe linye.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "zu-k2b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Linye\" mean?",
        "questionFr": "Que veut dire « Linye » ?",
        "correctAnswer": "One (thing)",
        "options": [
          "Three (things)",
          "Taro roots",
          "Five (things)",
          "One (thing)"
        ],
        "correctAnswerFr": "Un (objet)",
        "optionsFr": [
          "Trois (objets)",
          "Racines de taro",
          "Cinq (objets)",
          "Un (objet)"
        ],
        "explain": "\"Linye\" = one, for an i- thing: idumbe linye.",
        "explainFr": "« Linye » = un, pour un objet en i- : idumbe linye."
      },
      {
        "id": "zu-k2b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Amabili\" mean?",
        "questionFr": "Que veut dire « Amabili » ?",
        "correctAnswer": "Two (things)",
        "options": [
          "Five (things)",
          "Four (things)",
          "How many?",
          "Two (things)"
        ],
        "correctAnswerFr": "Deux (objets)",
        "optionsFr": [
          "Cinq (objets)",
          "Quatre (objets)",
          "Combien ?",
          "Deux (objets)"
        ],
        "explain": "\"Amabili\" = two, for ama- things: amadumbe amabili.",
        "explainFr": "« Amabili » = deux, pour des objets en ama- : amadumbe amabili."
      },
      {
        "id": "zu-k2b3-q5",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Nginike amadumbe amabili.\" Give the right number.",
        "questionFr": "Nomsa demande : « Nginike amadumbe amabili. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Amadumbe amabili = two taro roots.",
        "explainFr": "Amadumbe amabili = deux taros.",
        "act": {
          "scene": "obi",
          "line": "Nginike amadumbe amabili.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "zu-k2b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Amathathu\" mean?",
        "questionFr": "Que veut dire « Amathathu » ?",
        "correctAnswer": "Three (things)",
        "options": [
          "Three (things)",
          "Four (things)",
          "One (thing)",
          "Taro roots"
        ],
        "correctAnswerFr": "Trois (objets)",
        "optionsFr": [
          "Trois (objets)",
          "Quatre (objets)",
          "Un (objet)",
          "Racines de taro"
        ],
        "explain": "\"Amathathu\" = Three (things).",
        "explainFr": "« Amathathu » = Trois (objets)."
      },
      {
        "id": "zu-k2b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Amane\" mean?",
        "questionFr": "Que veut dire « Amane » ?",
        "correctAnswer": "Four (things)",
        "options": [
          "Taro roots",
          "How many?",
          "Five (things)",
          "Four (things)"
        ],
        "correctAnswerFr": "Quatre (objets)",
        "optionsFr": [
          "Racines de taro",
          "Combien ?",
          "Cinq (objets)",
          "Quatre (objets)"
        ],
        "explain": "\"Amane\" = Four (things).",
        "explainFr": "« Amane » = Quatre (objets)."
      },
      {
        "id": "zu-k2b3-q8",
        "type": "multiple-choice",
        "question": "Sipho asks: \"Amadumbe amathathu, ngicela.\" Give the right number.",
        "questionFr": "Sipho demande : « Amadumbe amathathu, ngicela. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Amadumbe amathathu = three taro roots.",
        "explainFr": "Amadumbe amathathu = trois taros.",
        "act": {
          "scene": "obi",
          "line": "Amadumbe amathathu, ngicela.",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "zu-k2b3-q9",
        "type": "multiple-choice",
        "question": "What does \"Amahlanu\" mean?",
        "questionFr": "Que veut dire « Amahlanu » ?",
        "correctAnswer": "Five (things)",
        "options": [
          "Taro roots",
          "Three (things)",
          "Five (things)",
          "How many?"
        ],
        "correctAnswerFr": "Cinq (objets)",
        "optionsFr": [
          "Racines de taro",
          "Trois (objets)",
          "Cinq (objets)",
          "Combien ?"
        ],
        "explain": "\"Amahlanu\" = Five (things).",
        "explainFr": "« Amahlanu » = Cinq (objets)."
      },
      {
        "id": "zu-k2b3-q10",
        "type": "multiple-choice",
        "question": "What does \"Amadumbe\" mean?",
        "questionFr": "Que veut dire « Amadumbe » ?",
        "correctAnswer": "Taro roots",
        "options": [
          "One (thing)",
          "How many?",
          "Two (things)",
          "Taro roots"
        ],
        "correctAnswerFr": "Racines de taro",
        "optionsFr": [
          "Un (objet)",
          "Combien ?",
          "Deux (objets)",
          "Racines de taro"
        ],
        "explain": "\"Amadumbe\" = Taro roots.",
        "explainFr": "« Amadumbe » = Racines de taro."
      },
      {
        "id": "zu-k2b3-q11",
        "type": "multiple-choice",
        "question": "Why \"amabili\" and not \"kubili\" with amadumbe?",
        "questionFr": "Pourquoi « amabili » et pas « kubili » avec amadumbe ?",
        "correctAnswer": "The number takes the ama- of amadumbe",
        "options": [
          "The number takes the ama- of amadumbe",
          "It is a mistake",
          "It means three",
          "It is the past tense"
        ],
        "correctAnswerFr": "Le nombre prend le ama- de amadumbe",
        "optionsFr": [
          "Le nombre prend le ama- de amadumbe",
          "C'est une erreur",
          "Ça veut dire trois",
          "C'est le passé"
        ],
        "explain": "Counting out loud you say kunye, kubili, kuthathu. With a thing the number agrees: amadumbe amabili, abantu ababili (two people).",
        "explainFr": "Pour compter, on dit kunye, kubili, kuthathu. Avec une chose, le nombre s'accorde : amadumbe amabili, abantu ababili."
      },
      {
        "id": "zu-k2b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"One (thing)\" in Zulu?",
        "questionFr": "Comment dit-on « Un (objet) » en zoulou ?",
        "correctAnswer": "Linye",
        "options": [
          "Amathathu",
          "Linye",
          "Amane",
          "Amahlanu"
        ],
        "explain": "\"Linye\" = one, for an i- thing: idumbe linye.",
        "explainFr": "« Linye » = un, pour un objet en i- : idumbe linye."
      },
      {
        "id": "zu-k2b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Four (things)\" in Zulu?",
        "questionFr": "Comment dit-on « Quatre (objets) » en zoulou ?",
        "correctAnswer": "Amane",
        "options": [
          "Amane",
          "Amathathu",
          "Amabili",
          "Amahlanu"
        ],
        "explain": "\"Amane\" = Four (things).",
        "explainFr": "« Amane » = Quatre (objets)."
      },
      {
        "id": "zu-k2b3-q14",
        "type": "multiple-choice",
        "question": "Mkhulu Ndlovu asks: \"Ngifuna amadumbe amane.\" Give the right number.",
        "questionFr": "Mkhulu Ndlovu demande : « Ngifuna amadumbe amane. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Ngifuna\" = I want. Amadumbe amane = four taro roots.",
        "explainFr": "« Ngifuna » = je veux. Amadumbe amane = quatre taros.",
        "act": {
          "scene": "obi",
          "line": "Ngifuna amadumbe amane.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "zu-k2b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Two (things)\" in Zulu?",
        "questionFr": "Comment dit-on « Deux (objets) » en zoulou ?",
        "correctAnswer": "Amabili",
        "options": [
          "Amadumbe",
          "Amathathu",
          "Amane",
          "Amabili"
        ],
        "explain": "\"Amabili\" = two, for ama- things: amadumbe amabili.",
        "explainFr": "« Amabili » = deux, pour des objets en ama- : amadumbe amabili."
      },
      {
        "id": "zu-k2b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Three (things)\" in Zulu?",
        "questionFr": "Comment dit-on « Trois (objets) » en zoulou ?",
        "correctAnswer": "Amathathu",
        "options": [
          "Linye",
          "Mangaki?",
          "Amane",
          "Amathathu"
        ],
        "explain": "\"Amathathu\" = Three (things).",
        "explainFr": "« Amathathu » = Trois (objets)."
      },
      {
        "id": "zu-k2b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"How many?\" in Zulu?",
        "questionFr": "Comment dit-on « Combien ? » en zoulou ?",
        "correctAnswer": "Mangaki?",
        "options": [
          "Amane",
          "Amahlanu",
          "Mangaki?",
          "Amadumbe"
        ],
        "explain": "\"-ngaki\" = how many; it takes the class: amadumbe mangaki? (how many taro roots?)",
        "explainFr": "« -ngaki » = combien ; il prend la classe : amadumbe mangaki ?"
      },
      {
        "id": "zu-k2b3-q18",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Letha amadumbe amahlanu.\" Give the right number.",
        "questionFr": "Nomsa demande : « Letha amadumbe amahlanu. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Amadumbe amahlanu = five taro roots.",
        "explainFr": "Amadumbe amahlanu = cinq taros.",
        "act": {
          "scene": "obi",
          "line": "Letha amadumbe amahlanu.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "zu-k2b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Taro roots\" in Zulu?",
        "questionFr": "Comment dit-on « Racines de taro » en zoulou ?",
        "correctAnswer": "Amadumbe",
        "options": [
          "Amane",
          "Amabili",
          "Amadumbe",
          "Amahlanu"
        ],
        "explain": "\"Amadumbe\" = Taro roots.",
        "explainFr": "« Amadumbe » = Racines de taro."
      },
      {
        "id": "zu-k2b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Five (things)\" in Zulu?",
        "questionFr": "Comment dit-on « Cinq (objets) » en zoulou ?",
        "correctAnswer": "Amahlanu",
        "options": [
          "Mangaki?",
          "Linye",
          "Amahlanu",
          "Amane"
        ],
        "explain": "\"Amahlanu\" = Five (things).",
        "explainFr": "« Amahlanu » = Cinq (objets)."
      }
    ]
  },
  {
    "id": "zu-k2b-4",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Nini? Kungani? When and why",
    "titleFr": "Nini ? Kungani ? Quand et pourquoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2b4-q1",
        "type": "multiple-choice",
        "question": "Nomsa sees Sipho wet through. What does she ask?",
        "questionFr": "Nomsa voit Sipho tout mouillé. Que demande-t-elle ?",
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
          "line": "Kwenzenjani?",
          "reply": "Imvula!"
        }
      },
      {
        "id": "zu-k2b4-q2",
        "type": "multiple-choice",
        "question": "What does \"Nini?\" mean?",
        "questionFr": "Que veut dire « Nini? » ?",
        "correctAnswer": "When?",
        "options": [
          "When?",
          "What happened?",
          "Because",
          "Why?"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "Quand ?",
          "Qu'est-ce qui s'est passé ?",
          "Parce que",
          "Pourquoi ?"
        ],
        "explain": "\"Nini?\" = When?",
        "explainFr": "« Nini? » = Quand ?"
      },
      {
        "id": "zu-k2b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Kungani?\" mean?",
        "questionFr": "Que veut dire « Kungani? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Why?",
          "When?",
          "What time is it?",
          "Rain"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Pourquoi ?",
          "Quand ?",
          "Quelle heure est-il ?",
          "Pluie"
        ],
        "explain": "\"Kungani?\" = Why?",
        "explainFr": "« Kungani? » = Pourquoi ?"
      },
      {
        "id": "zu-k2b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Ngoba\" mean?",
        "questionFr": "Que veut dire « Ngoba » ?",
        "correctAnswer": "Because",
        "options": [
          "Because",
          "What time is it?",
          "Rain",
          "What happened?"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Parce que",
          "Quelle heure est-il ?",
          "Pluie",
          "Qu'est-ce qui s'est passé ?"
        ],
        "explain": "\"Ngoba\" = Because.",
        "explainFr": "« Ngoba » = Parce que."
      },
      {
        "id": "zu-k2b4-q5",
        "type": "multiple-choice",
        "question": "\"Kungani ufike sekwephuzile?\" \"Ngoba bekunemvula.\" Why is Sipho late?",
        "questionFr": "« Kungani ufike sekwephuzile ? » « Ngoba bekunemvula. » Pourquoi Sipho est-il en retard ?",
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
          "line": "Ngoba bekunemvula."
        }
      },
      {
        "id": "zu-k2b4-q6",
        "type": "multiple-choice",
        "question": "What does \"Kwenzenjani?\" mean?",
        "questionFr": "Que veut dire « Kwenzenjani? » ?",
        "correctAnswer": "What happened?",
        "options": [
          "Why?",
          "When?",
          "What happened?",
          "Rain"
        ],
        "correctAnswerFr": "Qu'est-ce qui s'est passé ?",
        "optionsFr": [
          "Pourquoi ?",
          "Quand ?",
          "Qu'est-ce qui s'est passé ?",
          "Pluie"
        ],
        "explain": "\"Kwenzenjani?\" = What happened?",
        "explainFr": "« Kwenzenjani? » = Qu'est-ce qui s'est passé ?"
      },
      {
        "id": "zu-k2b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Imvula\" mean?",
        "questionFr": "Que veut dire « Imvula » ?",
        "correctAnswer": "Rain",
        "options": [
          "Why?",
          "Because",
          "Rain",
          "When?"
        ],
        "correctAnswerFr": "Pluie",
        "optionsFr": [
          "Pourquoi ?",
          "Parce que",
          "Pluie",
          "Quand ?"
        ],
        "explain": "\"Imvula\" = Rain.",
        "explainFr": "« Imvula » = Pluie."
      },
      {
        "id": "zu-k2b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Yisikhathi sini?\" mean?",
        "questionFr": "Que veut dire « Yisikhathi sini? » ?",
        "correctAnswer": "What time is it?",
        "options": [
          "Because",
          "When?",
          "What time is it?",
          "Why?"
        ],
        "correctAnswerFr": "Quelle heure est-il ?",
        "optionsFr": [
          "Parce que",
          "Quand ?",
          "Quelle heure est-il ?",
          "Pourquoi ?"
        ],
        "explain": "\"Isikhathi\" = time; \"sini?\" = which?",
        "explainFr": "« Isikhathi » = temps, heure ; « sini ? » = lequel ?"
      },
      {
        "id": "zu-k2b4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Zulu?",
        "questionFr": "Comment dit-on « Parce que » en zoulou ?",
        "correctAnswer": "Ngoba",
        "options": [
          "Nini?",
          "Ngoba",
          "Imvula",
          "Yisikhathi sini?"
        ],
        "explain": "\"Ngoba\" = Because.",
        "explainFr": "« Ngoba » = Parce que."
      },
      {
        "id": "zu-k2b4-q10",
        "type": "multiple-choice",
        "question": "Mkhulu asks \"Uzobuya nini?\" What does he want to know?",
        "questionFr": "Mkhulu demande « Uzobuya nini ? » Que veut-il savoir ?",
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
          "line": "Uzobuya nini?",
          "reply": "Kusasa!"
        }
      },
      {
        "id": "zu-k2b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Rain\" in Zulu?",
        "questionFr": "Comment dit-on « Pluie » en zoulou ?",
        "correctAnswer": "Imvula",
        "options": [
          "Yisikhathi sini?",
          "Kungani?",
          "Ngoba",
          "Imvula"
        ],
        "explain": "\"Imvula\" = Rain.",
        "explainFr": "« Imvula » = Pluie."
      },
      {
        "id": "zu-k2b4-q12",
        "type": "type-answer",
        "question": "Type \"When?\" in Zulu",
        "questionFr": "Écris « Quand ? » en zoulou",
        "correctAnswer": "Nini",
        "explain": "\"Nini?\" = When?",
        "explainFr": "« Nini? » = Quand ?"
      },
      {
        "id": "zu-k2b4-q13",
        "type": "type-answer",
        "question": "Type \"Because\" in Zulu",
        "questionFr": "Écris « Parce que » en zoulou",
        "correctAnswer": "Ngoba",
        "explain": "\"Ngoba\" = Because.",
        "explainFr": "« Ngoba » = Parce que."
      },
      {
        "id": "zu-k2b4-q14",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Imvula iyeza! Letha ubhasikidi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Imvula iyeza! Letha ubhasikidi. »",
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
        "explain": "\"Imvula iyeza\" = the rain is coming: bring the basket in.",
        "explainFr": "« Imvula iyeza » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Imvula iyeza! Letha ubhasikidi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"What happened?\" in Zulu?",
        "questionFr": "Comment dit-on « Qu'est-ce qui s'est passé ? » en zoulou ?",
        "correctAnswer": "Kwenzenjani?",
        "options": [
          "Nini?",
          "Kwenzenjani?",
          "Ngoba",
          "Kungani?"
        ],
        "explain": "\"Kwenzenjani?\" = What happened?",
        "explainFr": "« Kwenzenjani? » = Qu'est-ce qui s'est passé ?"
      },
      {
        "id": "zu-k2b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Zulu?",
        "questionFr": "Comment dit-on « Pourquoi ? » en zoulou ?",
        "correctAnswer": "Kungani?",
        "options": [
          "Kungani?",
          "Kwenzenjani?",
          "Imvula",
          "Ngoba"
        ],
        "explain": "\"Kungani?\" = Why?",
        "explainFr": "« Kungani? » = Pourquoi ?"
      },
      {
        "id": "zu-k2b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"What time is it?\" in Zulu?",
        "questionFr": "Comment dit-on « Quelle heure est-il ? » en zoulou ?",
        "correctAnswer": "Yisikhathi sini?",
        "options": [
          "Yisikhathi sini?",
          "Kungani?",
          "Imvula",
          "Kwenzenjani?"
        ],
        "explain": "\"Isikhathi\" = time; \"sini?\" = which?",
        "explainFr": "« Isikhathi » = temps, heure ; « sini ? » = lequel ?"
      },
      {
        "id": "zu-k2b4-q18",
        "type": "type-answer",
        "question": "Ask Sipho: \"Why?\"",
        "questionFr": "Demande à Sipho : « Pourquoi ? »",
        "correctAnswer": "Kungani"
      },
      {
        "id": "zu-k2b4-q19",
        "type": "type-answer",
        "question": "Type \"Why?\" in Zulu",
        "questionFr": "Écris « Pourquoi ? » en zoulou",
        "correctAnswer": "Kungani",
        "explain": "\"Kungani?\" = Why?",
        "explainFr": "« Kungani? » = Pourquoi ?"
      },
      {
        "id": "zu-k2b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Zulu?",
        "questionFr": "Comment dit-on « Quand ? » en zoulou ?",
        "correctAnswer": "Nini?",
        "options": [
          "Yisikhathi sini?",
          "Kwenzenjani?",
          "Kungani?",
          "Nini?"
        ],
        "explain": "\"Nini?\" = When?",
        "explainFr": "« Nini? » = Quand ?"
      }
    ]
  },
  {
    "id": "zu-k2b-5",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the question chest",
    "titleFr": "Révision : le coffre des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2b5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"One (thing)\" in Zulu?",
        "questionFr": "Comment dit-on « Un (objet) » en zoulou ?",
        "correctAnswer": "Linye",
        "options": [
          "Amathathu",
          "Linye",
          "Amane",
          "Amahlanu"
        ],
        "explain": "\"Linye\" = one, for an i- thing: idumbe linye.",
        "explainFr": "« Linye » = un, pour un objet en i- : idumbe linye."
      },
      {
        "id": "zu-k2b5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Near\" in Zulu?",
        "questionFr": "Comment dit-on « Près » en zoulou ?",
        "correctAnswer": "Eduze",
        "options": [
          "Kuphi?",
          "Phambili",
          "Ikuphi?",
          "Eduze"
        ],
        "explain": "\"Eduze\" = Near.",
        "explainFr": "« Eduze » = Près."
      },
      {
        "id": "zu-k2b5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Who is this?\" in Zulu?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en zoulou ?",
        "correctAnswer": "Ngubani lo?",
        "options": [
          "Lo ngumngane wami",
          "Ubani?",
          "Yini?",
          "Ngubani lo?"
        ],
        "explain": "\"Lo\" = this (person).",
        "explainFr": "« Lo » = celui-ci (une personne)."
      },
      {
        "id": "zu-k2b5-q4",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Letha leya nkomishi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Letha leya nkomishi. »",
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
        "explain": "\"Leya\" = that (over there).",
        "explainFr": "« Leya » = celle-là.",
        "act": {
          "scene": "obi",
          "line": "Letha leya nkomishi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2b5-q5",
        "type": "multiple-choice",
        "question": "What does \"Kungani?\" mean?",
        "questionFr": "Que veut dire « Kungani? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Why?",
          "When?",
          "What time is it?",
          "Rain"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Pourquoi ?",
          "Quand ?",
          "Quelle heure est-il ?",
          "Pluie"
        ],
        "explain": "\"Kungani?\" = Why?",
        "explainFr": "« Kungani? » = Pourquoi ?"
      },
      {
        "id": "zu-k2b5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"What is this?\" in Zulu?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en zoulou ?",
        "correctAnswer": "Yini lena?",
        "options": [
          "Yisitulo",
          "Ubani?",
          "Yini lena?",
          "Ngubani lo?"
        ],
        "explain": "\"Lena\" = this (thing, in the i- / in- class).",
        "explainFr": "« Lena » = ceci (une chose)."
      },
      {
        "id": "zu-k2b5-q7",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Zulu",
        "questionFr": "Écris « Où est-elle ? » en zoulou",
        "correctAnswer": "Ikuphi",
        "explain": "\"Ikuphi?\" = Where is it?",
        "explainFr": "« Ikuphi? » = Où est-elle ?"
      },
      {
        "id": "zu-k2b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Kwenzenjani?\" mean?",
        "questionFr": "Que veut dire « Kwenzenjani? » ?",
        "correctAnswer": "What happened?",
        "options": [
          "Why?",
          "When?",
          "What happened?",
          "Rain"
        ],
        "correctAnswerFr": "Qu'est-ce qui s'est passé ?",
        "optionsFr": [
          "Pourquoi ?",
          "Quand ?",
          "Qu'est-ce qui s'est passé ?",
          "Pluie"
        ],
        "explain": "\"Kwenzenjani?\" = What happened?",
        "explainFr": "« Kwenzenjani? » = Qu'est-ce qui s'est passé ?"
      },
      {
        "id": "zu-k2b5-q9",
        "type": "multiple-choice",
        "question": "What does \"Amahlanu\" mean?",
        "questionFr": "Que veut dire « Amahlanu » ?",
        "correctAnswer": "Five (things)",
        "options": [
          "Taro roots",
          "Three (things)",
          "Five (things)",
          "How many?"
        ],
        "correctAnswerFr": "Cinq (objets)",
        "optionsFr": [
          "Racines de taro",
          "Trois (objets)",
          "Cinq (objets)",
          "Combien ?"
        ],
        "explain": "\"Amahlanu\" = Five (things).",
        "explainFr": "« Amahlanu » = Cinq (objets)."
      },
      {
        "id": "zu-k2b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Five (things)\" in Zulu?",
        "questionFr": "Comment dit-on « Cinq (objets) » en zoulou ?",
        "correctAnswer": "Amahlanu",
        "options": [
          "Mangaki?",
          "Linye",
          "Amahlanu",
          "Amane"
        ],
        "explain": "\"Amahlanu\" = Five (things).",
        "explainFr": "« Amahlanu » = Cinq (objets)."
      },
      {
        "id": "zu-k2b5-q11",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Imvula iyeza! Letha ubhasikidi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Imvula iyeza! Letha ubhasikidi. »",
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
        "explain": "\"Imvula iyeza\" = the rain is coming: bring the basket in.",
        "explainFr": "« Imvula iyeza » = la pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "Imvula iyeza! Letha ubhasikidi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2b5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Zulu?",
        "questionFr": "Comment dit-on « Parce que » en zoulou ?",
        "correctAnswer": "Ngoba",
        "options": [
          "Nini?",
          "Ngoba",
          "Imvula",
          "Yisikhathi sini?"
        ],
        "explain": "\"Ngoba\" = Because.",
        "explainFr": "« Ngoba » = Parce que."
      },
      {
        "id": "zu-k2b5-q13",
        "type": "type-answer",
        "question": "Ask: \"What is this?\"",
        "questionFr": "Demande : « Qu'est-ce que c'est ? »",
        "correctAnswer": "Yini lena"
      },
      {
        "id": "zu-k2b5-q14",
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
        "explain": "Home is to the left.",
        "explainFr": "La maison est à gauche.",
        "place": {
          "kind": "road",
          "line": "Ekhaya kukwesobunxele."
        }
      },
      {
        "id": "zu-k2b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Zulu?",
        "questionFr": "Comment dit-on « Quand ? » en zoulou ?",
        "correctAnswer": "Nini?",
        "options": [
          "Yisikhathi sini?",
          "Kwenzenjani?",
          "Kungani?",
          "Nini?"
        ],
        "explain": "\"Nini?\" = When?",
        "explainFr": "« Nini? » = Quand ?"
      },
      {
        "id": "zu-k2b5-q16",
        "type": "multiple-choice",
        "question": "What does \"Amane\" mean?",
        "questionFr": "Que veut dire « Amane » ?",
        "correctAnswer": "Four (things)",
        "options": [
          "Taro roots",
          "How many?",
          "Five (things)",
          "Four (things)"
        ],
        "correctAnswerFr": "Quatre (objets)",
        "optionsFr": [
          "Racines de taro",
          "Combien ?",
          "Cinq (objets)",
          "Quatre (objets)"
        ],
        "explain": "\"Amane\" = Four (things).",
        "explainFr": "« Amane » = Quatre (objets)."
      },
      {
        "id": "zu-k2b5-q17",
        "type": "multiple-choice",
        "question": "Mkhulu Ndlovu asks: \"Ngifuna amadumbe amane.\" Give the right number.",
        "questionFr": "Mkhulu Ndlovu demande : « Ngifuna amadumbe amane. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Ngifuna\" = I want. Amadumbe amane = four taro roots.",
        "explainFr": "« Ngifuna » = je veux. Amadumbe amane = quatre taros.",
        "act": {
          "scene": "obi",
          "line": "Ngifuna amadumbe amane.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "zu-k2b5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Zulu?",
        "questionFr": "Comment dit-on « Où ? » en zoulou ?",
        "correctAnswer": "Kuphi?",
        "options": [
          "Uyaphi?",
          "Eduze",
          "Phambili",
          "Kuphi?"
        ],
        "explain": "\"Kuphi?\" = Where?",
        "explainFr": "« Kuphi? » = Où ?"
      },
      {
        "id": "zu-k2b5-q19",
        "type": "multiple-choice",
        "question": "What does \"Kuphi?\" mean?",
        "questionFr": "Que veut dire « Kuphi? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where?",
          "Where are you going?",
          "Near",
          "Far"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où ?",
          "Où vas-tu ?",
          "Près",
          "Loin"
        ],
        "explain": "\"Kuphi?\" = Where?",
        "explainFr": "« Kuphi? » = Où ?"
      },
      {
        "id": "zu-k2b5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Zulu?",
        "questionFr": "Comment dit-on « Quoi ? » en zoulou ?",
        "correctAnswer": "Yini?",
        "options": [
          "Yini lena?",
          "Lo ngumngane wami",
          "Yini?",
          "Ubani?"
        ],
        "explain": "\"Yini?\" = What?",
        "explainFr": "« Yini? » = Quoi ?"
      }
    ]
  },
  {
    "id": "zu-k2b-6",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Usuku lwemibuzo: a day of questions",
    "titleFr": "Usuku lwemibuzo : une journée de questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2b6-q1",
        "type": "multiple-choice",
        "question": "A day of questions. A new boy sits by the great house. Ask Sipho:",
        "questionFr": "Une journée de questions. Un nouveau garçon est devant la grande maison. Demande à Sipho :",
        "correctAnswer": "Ngubani lo?",
        "options": [
          "Ngubani lo?",
          "Yini lena?",
          "Ikuphi?",
          "Yisikhathi sini?"
        ]
      },
      {
        "id": "zu-k2b6-q2",
        "type": "multiple-choice",
        "question": "What does \"Kuphi?\" mean?",
        "questionFr": "Que veut dire « Kuphi? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where?",
          "Where are you going?",
          "Near",
          "Far"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où ?",
          "Où vas-tu ?",
          "Près",
          "Loin"
        ],
        "explain": "\"Kuphi?\" = Where?",
        "explainFr": "« Kuphi? » = Où ?"
      },
      {
        "id": "zu-k2b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Ubani?\" mean?",
        "questionFr": "Que veut dire « Ubani? » ?",
        "correctAnswer": "Who?",
        "options": [
          "What is this?",
          "What?",
          "Who?",
          "Who is this?"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Quoi ?",
          "Qui ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Ubani?\" = Who?",
        "explainFr": "« Ubani? » = Qui ?"
      },
      {
        "id": "zu-k2b6-q4",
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
        "explain": "School: on the right.",
        "explainFr": "L'école : à droite.",
        "place": {
          "kind": "road",
          "line": "Isikole sikwesokudla."
        }
      },
      {
        "id": "zu-k2b6-q5",
        "type": "multiple-choice",
        "question": "What does \"Ngubani lo?\" mean?",
        "questionFr": "Que veut dire « Ngubani lo? » ?",
        "correctAnswer": "Who is this?",
        "options": [
          "This is my friend",
          "Who is this?",
          "It is a chair",
          "Who?"
        ],
        "correctAnswerFr": "Qui est-ce ?",
        "optionsFr": [
          "C'est mon ami",
          "Qui est-ce ?",
          "C'est une chaise",
          "Qui ?"
        ],
        "explain": "\"Lo\" = this (person).",
        "explainFr": "« Lo » = celui-ci (une personne)."
      },
      {
        "id": "zu-k2b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Four (things)\" in Zulu?",
        "questionFr": "Comment dit-on « Quatre (objets) » en zoulou ?",
        "correctAnswer": "Amane",
        "options": [
          "Amane",
          "Amathathu",
          "Amabili",
          "Amahlanu"
        ],
        "explain": "\"Amane\" = Four (things).",
        "explainFr": "« Amane » = Quatre (objets)."
      },
      {
        "id": "zu-k2b6-q7",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Nginike amadumbe amabili.\" Give the right number.",
        "questionFr": "Nomsa demande : « Nginike amadumbe amabili. » Donne le bon nombre.",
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
          "line": "Nginike amadumbe amabili.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "zu-k2b6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Who is this?\" in Zulu?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en zoulou ?",
        "correctAnswer": "Ngubani lo?",
        "options": [
          "Lo ngumngane wami",
          "Ubani?",
          "Yini?",
          "Ngubani lo?"
        ],
        "explain": "\"Lo\" = this (person).",
        "explainFr": "« Lo » = celui-ci (une personne)."
      },
      {
        "id": "zu-k2b6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Ahead, in front\" in Zulu?",
        "questionFr": "Comment dit-on « Devant » en zoulou ?",
        "correctAnswer": "Phambili",
        "options": [
          "Uyaphi?",
          "Eduze",
          "Phambili",
          "Kude"
        ],
        "explain": "\"Phambili\" = Ahead, in front.",
        "explainFr": "« Phambili » = Devant."
      },
      {
        "id": "zu-k2b6-q10",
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
        "explain": "Market: straight on.",
        "explainFr": "Le marché : tout droit.",
        "place": {
          "kind": "road",
          "line": "Imakethe iphambili. Qonda!"
        }
      },
      {
        "id": "zu-k2b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Zulu?",
        "questionFr": "Comment dit-on « Qui ? » en zoulou ?",
        "correctAnswer": "Ubani?",
        "options": [
          "Ubani?",
          "Yisitulo",
          "Yini?",
          "Lo ngumngane wami"
        ],
        "explain": "\"Ubani?\" = Who?",
        "explainFr": "« Ubani? » = Qui ?"
      },
      {
        "id": "zu-k2b6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Zulu?",
        "questionFr": "Comment dit-on « Pourquoi ? » en zoulou ?",
        "correctAnswer": "Kungani?",
        "options": [
          "Kungani?",
          "Kwenzenjani?",
          "Imvula",
          "Ngoba"
        ],
        "explain": "\"Kungani?\" = Why?",
        "explainFr": "« Kungani? » = Pourquoi ?"
      },
      {
        "id": "zu-k2b6-q13",
        "type": "multiple-choice",
        "question": "Nomsa asks \"Kwenzenjani?\" Sipho answers \"Liyana.\" What is happening?",
        "questionFr": "Nomsa demande « Kwenzenjani ? » Sipho répond « Liyana. » Que se passe-t-il ?",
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
        ],
        "explain": "\"Liyana\" = it is raining (the sky is raining).",
        "explainFr": "« Liyana » = il pleut."
      },
      {
        "id": "zu-k2b6-q14",
        "type": "type-answer",
        "question": "Type \"Where is it?\" in Zulu",
        "questionFr": "Écris « Où est-elle ? » en zoulou",
        "correctAnswer": "Ikuphi",
        "explain": "\"Ikuphi?\" = Where is it?",
        "explainFr": "« Ikuphi? » = Où est-elle ?"
      },
      {
        "id": "zu-k2b6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"It is a chair\" in Zulu?",
        "questionFr": "Comment dit-on « C'est une chaise » en zoulou ?",
        "correctAnswer": "Yisitulo",
        "options": [
          "Yisitulo",
          "Ngubani lo?",
          "Lo ngumngane wami",
          "Yini lena?"
        ],
        "explain": "\"Yi-\" = it is: isitulo -> yisitulo.",
        "explainFr": "« Yi- » = c'est : isitulo -> yisitulo."
      },
      {
        "id": "zu-k2b6-q16",
        "type": "multiple-choice",
        "question": "Mkhulu Ndlovu asks: \"Ngifuna amadumbe amathathu.\" Give the right number.",
        "questionFr": "Mkhulu Ndlovu demande : « Ngifuna amadumbe amathathu. » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three taro roots for Mkhulu.",
        "explainFr": "Trois taros pour Mkhulu.",
        "act": {
          "scene": "obi",
          "line": "Ngifuna amadumbe amathathu.",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "zu-k2b6-q17",
        "type": "multiple-choice",
        "question": "What does \"Yini?\" mean?",
        "questionFr": "Que veut dire « Yini? » ?",
        "correctAnswer": "What?",
        "options": [
          "What is this?",
          "This is my friend",
          "What?",
          "Who is this?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "C'est mon ami",
          "Quoi ?",
          "Qui est-ce ?"
        ],
        "explain": "\"Yini?\" = What?",
        "explainFr": "« Yini? » = Quoi ?"
      },
      {
        "id": "zu-k2b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Taro roots\" in Zulu?",
        "questionFr": "Comment dit-on « Racines de taro » en zoulou ?",
        "correctAnswer": "Amadumbe",
        "options": [
          "Amane",
          "Amabili",
          "Amadumbe",
          "Amahlanu"
        ],
        "explain": "\"Amadumbe\" = Taro roots.",
        "explainFr": "« Amadumbe » = Racines de taro."
      },
      {
        "id": "zu-k2b6-q19",
        "type": "multiple-choice",
        "question": "You want to know the time. What do you ask?",
        "questionFr": "Tu veux savoir l'heure. Que demandes-tu ?",
        "correctAnswer": "Yisikhathi sini?",
        "options": [
          "Yisikhathi sini?",
          "Kungani?",
          "Ngubani lo?",
          "Uyaphi?"
        ]
      },
      {
        "id": "zu-k2b6-q20",
        "type": "type-answer",
        "question": "Ask: \"What is this?\"",
        "questionFr": "Demande : « Qu'est-ce que c'est ? »",
        "correctAnswer": "Yini lena"
      }
    ]
  },
  {
    "id": "zu-k2b-7",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Isivivinyo semibuzo: the question test",
    "titleFr": "Isivivinyo semibuzo : l'épreuve des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2b7-q1",
        "type": "multiple-choice",
        "question": "The question test. Mkhulu holds a taro root: \"Yini lena?\"",
        "questionFr": "L'épreuve des questions. Mkhulu tient un taro : « Yini lena ? »",
        "correctAnswer": "Yidumbe",
        "options": [
          "Yidumbe",
          "Yinkomishi",
          "Yisitulo",
          "Yisigubhu"
        ],
        "explain": "\"Yidumbe\" = it is a taro root (yi- + idumbe).",
        "explainFr": "« Yidumbe » = c'est un taro.",
        "talk": {
          "who": "elder",
          "line": "Yini lena?",
          "reply": "Kuhle!"
        }
      },
      {
        "id": "zu-k2b7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"It is a chair\" in Zulu?",
        "questionFr": "Comment dit-on « C'est une chaise » en zoulou ?",
        "correctAnswer": "Yisitulo",
        "options": [
          "Yisitulo",
          "Ngubani lo?",
          "Lo ngumngane wami",
          "Yini lena?"
        ],
        "explain": "\"Yi-\" = it is: isitulo -> yisitulo.",
        "explainFr": "« Yi- » = c'est : isitulo -> yisitulo."
      },
      {
        "id": "zu-k2b7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Who is this?\" in Zulu?",
        "questionFr": "Comment dit-on « Qui est-ce ? » en zoulou ?",
        "correctAnswer": "Ngubani lo?",
        "options": [
          "Lo ngumngane wami",
          "Ubani?",
          "Yini?",
          "Ngubani lo?"
        ],
        "explain": "\"Lo\" = this (person).",
        "explainFr": "« Lo » = celui-ci (une personne)."
      },
      {
        "id": "zu-k2b7-m3",
        "type": "multiple-choice",
        "question": "What does \"Kuphi?\" mean?",
        "questionFr": "Que veut dire « Kuphi? » ?",
        "correctAnswer": "Where?",
        "options": [
          "Where?",
          "Where are you going?",
          "Near",
          "Far"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Où ?",
          "Où vas-tu ?",
          "Près",
          "Loin"
        ],
        "explain": "\"Kuphi?\" = Where?",
        "explainFr": "« Kuphi? » = Où ?"
      },
      {
        "id": "zu-k2b7-m4",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Nginike amadumbe amabili.\" Give the right number.",
        "questionFr": "Nomsa demande : « Nginike amadumbe amabili. » Donne le bon nombre.",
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
          "line": "Nginike amadumbe amabili.",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "zu-k2b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Three (things)\" in Zulu?",
        "questionFr": "Comment dit-on « Trois (objets) » en zoulou ?",
        "correctAnswer": "Amathathu",
        "options": [
          "Linye",
          "Mangaki?",
          "Amane",
          "Amathathu"
        ],
        "explain": "\"Amathathu\" = Three (things).",
        "explainFr": "« Amathathu » = Trois (objets)."
      },
      {
        "id": "zu-k2b7-m6",
        "type": "multiple-choice",
        "question": "What does \"Kwenzenjani?\" mean?",
        "questionFr": "Que veut dire « Kwenzenjani? » ?",
        "correctAnswer": "What happened?",
        "options": [
          "Why?",
          "When?",
          "What happened?",
          "Rain"
        ],
        "correctAnswerFr": "Qu'est-ce qui s'est passé ?",
        "optionsFr": [
          "Pourquoi ?",
          "Quand ?",
          "Qu'est-ce qui s'est passé ?",
          "Pluie"
        ],
        "explain": "\"Kwenzenjani?\" = What happened?",
        "explainFr": "« Kwenzenjani? » = Qu'est-ce qui s'est passé ?"
      },
      {
        "id": "zu-k2b7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"What time is it?\" in Zulu?",
        "questionFr": "Comment dit-on « Quelle heure est-il ? » en zoulou ?",
        "correctAnswer": "Yisikhathi sini?",
        "options": [
          "Yisikhathi sini?",
          "Kungani?",
          "Imvula",
          "Kwenzenjani?"
        ],
        "explain": "\"Isikhathi\" = time; \"sini?\" = which?",
        "explainFr": "« Isikhathi » = temps, heure ; « sini ? » = lequel ?"
      },
      {
        "id": "zu-k2b7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"What is this?\" in Zulu?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en zoulou ?",
        "correctAnswer": "Yini lena?",
        "options": [
          "Yisitulo",
          "Ubani?",
          "Yini lena?",
          "Ngubani lo?"
        ],
        "explain": "\"Lena\" = this (thing, in the i- / in- class).",
        "explainFr": "« Lena » = ceci (une chose)."
      },
      {
        "id": "zu-k2b7-m9",
        "type": "type-answer",
        "question": "Type \"Where?\" in Zulu",
        "questionFr": "Écris « Où ? » en zoulou",
        "correctAnswer": "Kuphi",
        "explain": "\"Kuphi?\" = Where?",
        "explainFr": "« Kuphi? » = Où ?"
      },
      {
        "id": "zu-k2b7-m10",
        "type": "type-answer",
        "question": "Type \"When?\" in Zulu",
        "questionFr": "Écris « Quand ? » en zoulou",
        "correctAnswer": "Nini",
        "explain": "\"Nini?\" = When?",
        "explainFr": "« Nini? » = Quand ?"
      },
      {
        "id": "zu-k2b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Five (things)\" in Zulu?",
        "questionFr": "Comment dit-on « Cinq (objets) » en zoulou ?",
        "correctAnswer": "Amahlanu",
        "options": [
          "Mangaki?",
          "Linye",
          "Amahlanu",
          "Amane"
        ],
        "explain": "\"Amahlanu\" = Five (things).",
        "explainFr": "« Amahlanu » = Cinq (objets)."
      },
      {
        "id": "zu-k2b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Two (things)\" in Zulu?",
        "questionFr": "Comment dit-on « Deux (objets) » en zoulou ?",
        "correctAnswer": "Amabili",
        "options": [
          "Amadumbe",
          "Amathathu",
          "Amane",
          "Amabili"
        ],
        "explain": "\"Amabili\" = two, for ama- things: amadumbe amabili.",
        "explainFr": "« Amabili » = deux, pour des objets en ama- : amadumbe amabili."
      },
      {
        "id": "zu-k2b7-m13",
        "type": "multiple-choice",
        "question": "Why \"amabili\" and not \"kubili\" with amadumbe?",
        "questionFr": "Pourquoi « amabili » et pas « kubili » avec amadumbe ?",
        "correctAnswer": "The number takes the ama- of amadumbe",
        "options": [
          "The number takes the ama- of amadumbe",
          "It is a mistake",
          "It means three",
          "It is the past tense"
        ],
        "correctAnswerFr": "Le nombre prend le ama- de amadumbe",
        "optionsFr": [
          "Le nombre prend le ama- de amadumbe",
          "C'est une erreur",
          "Ça veut dire trois",
          "C'est le passé"
        ],
        "explain": "Counting out loud you say kunye, kubili, kuthathu. With a thing the number agrees: amadumbe amabili, abantu ababili (two people).",
        "explainFr": "Pour compter, on dit kunye, kubili, kuthathu. Avec une chose, le nombre s'accorde : amadumbe amabili, abantu ababili."
      },
      {
        "id": "zu-k2b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Zulu?",
        "questionFr": "Comment dit-on « Loin » en zoulou ?",
        "correctAnswer": "Kude",
        "options": [
          "Eduze",
          "Uyaphi?",
          "Kude",
          "Kuphi?"
        ],
        "explain": "\"Kude\" = Far.",
        "explainFr": "« Kude » = Loin."
      },
      {
        "id": "zu-k2b7-m15",
        "type": "multiple-choice",
        "question": "What does \"Yini lena?\" mean?",
        "questionFr": "Que veut dire « Yini lena? » ?",
        "correctAnswer": "What is this?",
        "options": [
          "Who?",
          "This is my friend",
          "Who is this?",
          "What is this?"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "Qui ?",
          "C'est mon ami",
          "Qui est-ce ?",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"Lena\" = this (thing, in the i- / in- class).",
        "explainFr": "« Lena » = ceci (une chose)."
      },
      {
        "id": "zu-k2b7-m16",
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
        "explain": "School: on the right.",
        "explainFr": "L'école : à droite.",
        "place": {
          "kind": "road",
          "line": "Isikole sikwesokudla."
        }
      },
      {
        "id": "zu-k2b7-m17",
        "type": "multiple-choice",
        "question": "What does \"Yisikhathi sini?\" mean?",
        "questionFr": "Que veut dire « Yisikhathi sini? » ?",
        "correctAnswer": "What time is it?",
        "options": [
          "Because",
          "When?",
          "What time is it?",
          "Why?"
        ],
        "correctAnswerFr": "Quelle heure est-il ?",
        "optionsFr": [
          "Parce que",
          "Quand ?",
          "Quelle heure est-il ?",
          "Pourquoi ?"
        ],
        "explain": "\"Isikhathi\" = time; \"sini?\" = which?",
        "explainFr": "« Isikhathi » = temps, heure ; « sini ? » = lequel ?"
      },
      {
        "id": "zu-k2b7-m18",
        "type": "multiple-choice",
        "question": "What does \"Kude\" mean?",
        "questionFr": "Que veut dire « Kude » ?",
        "correctAnswer": "Far",
        "options": [
          "Ahead, in front",
          "Where are you going?",
          "Far",
          "Near"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Devant",
          "Où vas-tu ?",
          "Loin",
          "Près"
        ],
        "explain": "\"Kude\" = Far.",
        "explainFr": "« Kude » = Loin."
      },
      {
        "id": "zu-k2b7-q20",
        "type": "multiple-choice",
        "question": "The elder laughs: \"Ubuza kahle!\" What does he say?",
        "questionFr": "L'ancien rit : « Ubuza kahle ! » Que dit-il ?",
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
          "line": "Ubuza kahle!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "zu-k2c-1",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Izaga: what proverbs are",
    "titleFr": "Izaga : ce que sont les proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2c1-q1",
        "type": "multiple-choice",
        "question": "Mkhulu: \"Lalela lesi saga.\" What will he tell you?",
        "questionFr": "Mkhulu : « Lalela lesi saga. » Que va-t-il te dire ?",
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
          "line": "Lalela lesi saga, mntanami."
        }
      },
      {
        "id": "zu-k2c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Isaga\" mean?",
        "questionFr": "Que veut dire « Isaga » ?",
        "correctAnswer": "Proverb",
        "options": [
          "Wisdom",
          "Proverb",
          "People",
          "Meaning"
        ],
        "correctAnswerFr": "Proverbe",
        "optionsFr": [
          "Sagesse",
          "Proverbe",
          "Les gens",
          "Sens"
        ],
        "explain": "\"Isaga\" = a proverb (many: izaga): short wise words the elders use to teach.",
        "explainFr": "« Isaga » = un proverbe (plusieurs : izaga)."
      },
      {
        "id": "zu-k2c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Ukuhlakanipha\" mean?",
        "questionFr": "Que veut dire « Ukuhlakanipha » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Person",
          "Meaning",
          "Wisdom",
          "Proverb"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Personne",
          "Sens",
          "Sagesse",
          "Proverbe"
        ],
        "explain": "\"Ukuhlakanipha\" = Wisdom.",
        "explainFr": "« Ukuhlakanipha » = Sagesse."
      },
      {
        "id": "zu-k2c1-q4",
        "type": "multiple-choice",
        "question": "\"Umuntu ngumuntu ngabantu.\" What does it teach?",
        "questionFr": "« Umuntu ngumuntu ngabantu. » Qu'est-ce que ça enseigne ?",
        "correctAnswer": "We are who we are through others",
        "options": [
          "We are who we are through others",
          "Eat quickly",
          "Never share",
          "Live alone"
        ],
        "correctAnswerFr": "Nous sommes ce que nous sommes grâce aux autres",
        "optionsFr": [
          "Nous sommes ce que nous sommes grâce aux autres",
          "Mange vite",
          "Ne partage jamais",
          "Vis seul"
        ],
        "explain": "\"A person is a person through people\": this is ubuntu. You grow by caring for others.",
        "explainFr": "« Une personne est une personne grâce aux autres » : c'est l'ubuntu.",
        "talk": {
          "who": "elder",
          "line": "Umuntu ngumuntu ngabantu."
        }
      },
      {
        "id": "zu-k2c1-q5",
        "type": "multiple-choice",
        "question": "What does \"Incazelo\" mean?",
        "questionFr": "Que veut dire « Incazelo » ?",
        "correctAnswer": "Meaning",
        "options": [
          "Humanity, kindness to others",
          "Meaning",
          "Listen",
          "People"
        ],
        "correctAnswerFr": "Sens",
        "optionsFr": [
          "Humanité, bonté envers les autres",
          "Sens",
          "Écoute",
          "Les gens"
        ],
        "explain": "\"Incazelo\" = Meaning.",
        "explainFr": "« Incazelo » = Sens."
      },
      {
        "id": "zu-k2c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Lalela\" mean?",
        "questionFr": "Que veut dire « Lalela » ?",
        "correctAnswer": "Listen",
        "options": [
          "Proverb",
          "Listen",
          "Meaning",
          "Wisdom"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Proverbe",
          "Écoute",
          "Sens",
          "Sagesse"
        ],
        "explain": "\"Lalela\" = Listen.",
        "explainFr": "« Lalela » = Écoute."
      },
      {
        "id": "zu-k2c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Umuntu\" mean?",
        "questionFr": "Que veut dire « Umuntu » ?",
        "correctAnswer": "Person",
        "options": [
          "Proverb",
          "Humanity, kindness to others",
          "Listen",
          "Person"
        ],
        "correctAnswerFr": "Personne",
        "optionsFr": [
          "Proverbe",
          "Humanité, bonté envers les autres",
          "Écoute",
          "Personne"
        ],
        "explain": "\"Umuntu\" = Person.",
        "explainFr": "« Umuntu » = Personne."
      },
      {
        "id": "zu-k2c1-q8",
        "type": "multiple-choice",
        "question": "Sipho shares his food with a hungry boy. Which word fits?",
        "questionFr": "Sipho partage son repas avec un garçon affamé. Quel mot convient ?",
        "correctAnswer": "Ubuntu",
        "options": [
          "Ubuntu",
          "Imvula",
          "Kude",
          "Itiye"
        ]
      },
      {
        "id": "zu-k2c1-q9",
        "type": "multiple-choice",
        "question": "What does \"Abantu\" mean?",
        "questionFr": "Que veut dire « Abantu » ?",
        "correctAnswer": "People",
        "options": [
          "People",
          "Proverb",
          "Person",
          "Listen"
        ],
        "correctAnswerFr": "Les gens",
        "optionsFr": [
          "Les gens",
          "Proverbe",
          "Personne",
          "Écoute"
        ],
        "explain": "\"Abantu\" = People.",
        "explainFr": "« Abantu » = Les gens."
      },
      {
        "id": "zu-k2c1-q10",
        "type": "multiple-choice",
        "question": "What does \"Ubuntu\" mean?",
        "questionFr": "Que veut dire « Ubuntu » ?",
        "correctAnswer": "Humanity, kindness to others",
        "options": [
          "People",
          "Humanity, kindness to others",
          "Wisdom",
          "Proverb"
        ],
        "correctAnswerFr": "Humanité, bonté envers les autres",
        "optionsFr": [
          "Les gens",
          "Humanité, bonté envers les autres",
          "Sagesse",
          "Proverbe"
        ],
        "explain": "\"Ubuntu\" = being human through caring for others.",
        "explainFr": "« Ubuntu » = être humain en prenant soin des autres."
      },
      {
        "id": "zu-k2c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Humanity, kindness to others\" in Zulu?",
        "questionFr": "Comment dit-on « Humanité, bonté envers les autres » en zoulou ?",
        "correctAnswer": "Ubuntu",
        "options": [
          "Ubuntu",
          "Ukuhlakanipha",
          "Incazelo",
          "Lalela"
        ],
        "explain": "\"Ubuntu\" = being human through caring for others.",
        "explainFr": "« Ubuntu » = être humain en prenant soin des autres."
      },
      {
        "id": "zu-k2c1-q12",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Lalela, uhlale phansi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Lalela, uhlale phansi. »",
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
        "explain": "\"Lalela, uhlale phansi\" = listen and sit down.",
        "explainFr": "« Lalela, uhlale phansi » = écoute et assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Lalela, uhlale phansi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2c1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"People\" in Zulu?",
        "questionFr": "Comment dit-on « Les gens » en zoulou ?",
        "correctAnswer": "Abantu",
        "options": [
          "Abantu",
          "Incazelo",
          "Ukuhlakanipha",
          "Ubuntu"
        ],
        "explain": "\"Abantu\" = People.",
        "explainFr": "« Abantu » = Les gens."
      },
      {
        "id": "zu-k2c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Zulu?",
        "questionFr": "Comment dit-on « Écoute » en zoulou ?",
        "correctAnswer": "Lalela",
        "options": [
          "Lalela",
          "Abantu",
          "Incazelo",
          "Umuntu"
        ],
        "explain": "\"Lalela\" = Listen.",
        "explainFr": "« Lalela » = Écoute."
      },
      {
        "id": "zu-k2c1-q15",
        "type": "type-answer",
        "question": "Type \"Proverb\" in Zulu",
        "questionFr": "Écris « Proverbe » en zoulou",
        "correctAnswer": "Isaga",
        "explain": "\"Isaga\" = a proverb (many: izaga): short wise words the elders use to teach.",
        "explainFr": "« Isaga » = un proverbe (plusieurs : izaga)."
      },
      {
        "id": "zu-k2c1-q16",
        "type": "multiple-choice",
        "question": "What is the \"incazelo\" of a proverb?",
        "questionFr": "Qu'est-ce que l'« incazelo » d'un proverbe ?",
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
        "id": "zu-k2c1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Person\" in Zulu?",
        "questionFr": "Comment dit-on « Personne » en zoulou ?",
        "correctAnswer": "Umuntu",
        "options": [
          "Isaga",
          "Umuntu",
          "Abantu",
          "Incazelo"
        ],
        "explain": "\"Umuntu\" = Person.",
        "explainFr": "« Umuntu » = Personne."
      },
      {
        "id": "zu-k2c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Zulu?",
        "questionFr": "Comment dit-on « Sagesse » en zoulou ?",
        "correctAnswer": "Ukuhlakanipha",
        "options": [
          "Abantu",
          "Umuntu",
          "Incazelo",
          "Ukuhlakanipha"
        ],
        "explain": "\"Ukuhlakanipha\" = Wisdom.",
        "explainFr": "« Ukuhlakanipha » = Sagesse."
      },
      {
        "id": "zu-k2c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Proverb\" in Zulu?",
        "questionFr": "Comment dit-on « Proverbe » en zoulou ?",
        "correctAnswer": "Isaga",
        "options": [
          "Abantu",
          "Umuntu",
          "Isaga",
          "Ukuhlakanipha"
        ],
        "explain": "\"Isaga\" = a proverb (many: izaga): short wise words the elders use to teach.",
        "explainFr": "« Isaga » = un proverbe (plusieurs : izaga)."
      },
      {
        "id": "zu-k2c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Meaning\" in Zulu?",
        "questionFr": "Comment dit-on « Sens » en zoulou ?",
        "correctAnswer": "Incazelo",
        "options": [
          "Ukuhlakanipha",
          "Abantu",
          "Incazelo",
          "Isaga"
        ],
        "explain": "\"Incazelo\" = Meaning.",
        "explainFr": "« Incazelo » = Sens."
      }
    ]
  },
  {
    "id": "zu-k2c-2",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Kancane kancane: little by little",
    "titleFr": "Kancane kancane : petit à petit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2c2-q1",
        "type": "multiple-choice",
        "question": "\"Kancane kancane kuyahanjwa.\" What does it say?",
        "questionFr": "« Kancane kancane kuyahanjwa. » Que dit-il ?",
        "correctAnswer": "Slowly you get there",
        "options": [
          "Slowly you get there",
          "Run to the market",
          "Sleep early",
          "Speak loudly"
        ],
        "correctAnswerFr": "Doucement, on arrive",
        "optionsFr": [
          "Doucement, on arrive",
          "Cours au marché",
          "Dors tôt",
          "Parle fort"
        ],
        "explain": "\"Little by little one walks\": steady work gets you there.",
        "explainFr": "« Petit à petit on avance » : le travail régulier mène au but.",
        "talk": {
          "who": "elder",
          "line": "Kancane kancane kuyahanjwa."
        }
      },
      {
        "id": "zu-k2c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Kancane kancane\" mean?",
        "questionFr": "Que veut dire « Kancane kancane » ?",
        "correctAnswer": "Little by little, slowly",
        "options": [
          "Way, road",
          "Quickly",
          "Little by little, slowly",
          "Those ahead (who went before)"
        ],
        "correctAnswerFr": "Petit à petit, doucement",
        "optionsFr": [
          "Chemin, route",
          "Vite",
          "Petit à petit, doucement",
          "Ceux qui sont devant"
        ],
        "explain": "\"Kancane kancane\" = Little by little, slowly.",
        "explainFr": "« Kancane kancane » = Petit à petit, doucement."
      },
      {
        "id": "zu-k2c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ngokushesha\" mean?",
        "questionFr": "Que veut dire « Ngokushesha » ?",
        "correctAnswer": "Quickly",
        "options": [
          "Way, road",
          "Quickly",
          "Those ahead (who went before)",
          "Ask"
        ],
        "correctAnswerFr": "Vite",
        "optionsFr": [
          "Chemin, route",
          "Vite",
          "Ceux qui sont devant",
          "Demander"
        ],
        "explain": "\"Ngokushesha\" = Quickly.",
        "explainFr": "« Ngokushesha » = Vite."
      },
      {
        "id": "zu-k2c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Ukubekezela\" mean?",
        "questionFr": "Que veut dire « Ukubekezela » ?",
        "correctAnswer": "Patience",
        "options": [
          "Patience",
          "Ask",
          "Little by little, slowly",
          "Those ahead (who went before)"
        ],
        "correctAnswerFr": "Patience",
        "optionsFr": [
          "Patience",
          "Demander",
          "Petit à petit, doucement",
          "Ceux qui sont devant"
        ],
        "explain": "\"Ukubekezela\" = Patience.",
        "explainFr": "« Ukubekezela » = Patience."
      },
      {
        "id": "zu-k2c2-q5",
        "type": "multiple-choice",
        "question": "\"Indlela ibuzwa kwabaphambili.\" What does it teach?",
        "questionFr": "« Indlela ibuzwa kwabaphambili. » Qu'est-ce que ça enseigne ?",
        "correctAnswer": "Ask the people who went before you",
        "options": [
          "Ask the people who went before you",
          "Never ask the way",
          "Walk at night",
          "Roads are long"
        ],
        "correctAnswerFr": "Demande à ceux qui sont passés avant toi",
        "optionsFr": [
          "Demande à ceux qui sont passés avant toi",
          "Ne demande jamais le chemin",
          "Marche la nuit",
          "Les routes sont longues"
        ],
        "explain": "\"The way is asked from those ahead\": learn from elders and people with experience.",
        "explainFr": "« On demande le chemin à ceux qui sont devant » : apprends des anciens."
      },
      {
        "id": "zu-k2c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Indlela\" mean?",
        "questionFr": "Que veut dire « Indlela » ?",
        "correctAnswer": "Way, road",
        "options": [
          "Little by little, slowly",
          "Ask",
          "Quickly",
          "Way, road"
        ],
        "correctAnswerFr": "Chemin, route",
        "optionsFr": [
          "Petit à petit, doucement",
          "Demander",
          "Vite",
          "Chemin, route"
        ],
        "explain": "\"Indlela\" = Way, road.",
        "explainFr": "« Indlela » = Chemin, route."
      },
      {
        "id": "zu-k2c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Buza\" mean?",
        "questionFr": "Que veut dire « Buza » ?",
        "correctAnswer": "Ask",
        "options": [
          "Patience",
          "Little by little, slowly",
          "Ask",
          "Those ahead (who went before)"
        ],
        "correctAnswerFr": "Demander",
        "optionsFr": [
          "Patience",
          "Petit à petit, doucement",
          "Demander",
          "Ceux qui sont devant"
        ],
        "explain": "\"Buza\" = Ask.",
        "explainFr": "« Buza » = Demander."
      },
      {
        "id": "zu-k2c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Kwabaphambili\" mean?",
        "questionFr": "Que veut dire « Kwabaphambili » ?",
        "correctAnswer": "Those ahead (who went before)",
        "options": [
          "Way, road",
          "Quickly",
          "Patience",
          "Those ahead (who went before)"
        ],
        "correctAnswerFr": "Ceux qui sont devant",
        "optionsFr": [
          "Chemin, route",
          "Vite",
          "Patience",
          "Ceux qui sont devant"
        ],
        "explain": "\"Kwabaphambili\" = Those ahead (who went before).",
        "explainFr": "« Kwabaphambili » = Ceux qui sont devant."
      },
      {
        "id": "zu-k2c2-q9",
        "type": "multiple-choice",
        "question": "Nomsa waits for the pot to boil and does not lift the lid. What does she have?",
        "questionFr": "Nomsa attend que la marmite bouille sans lever le couvercle. Qu'a-t-elle ?",
        "correctAnswer": "Ukubekezela",
        "options": [
          "Ukubekezela",
          "Ngokushesha",
          "Imvula",
          "Isigubhu"
        ],
        "explain": "\"Ukubekezela\" = patience.",
        "explainFr": "« Ukubekezela » = la patience."
      },
      {
        "id": "zu-k2c2-q10",
        "type": "type-answer",
        "question": "Type \"Quickly\" in Zulu",
        "questionFr": "Écris « Vite » en zoulou",
        "correctAnswer": "Ngokushesha",
        "explain": "\"Ngokushesha\" = Quickly.",
        "explainFr": "« Ngokushesha » = Vite."
      },
      {
        "id": "zu-k2c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Those ahead (who went before)\" in Zulu?",
        "questionFr": "Comment dit-on « Ceux qui sont devant » en zoulou ?",
        "correctAnswer": "Kwabaphambili",
        "options": [
          "Kwabaphambili",
          "Kancane kancane",
          "Indlela",
          "Ukubekezela"
        ],
        "explain": "\"Kwabaphambili\" = Those ahead (who went before).",
        "explainFr": "« Kwabaphambili » = Ceux qui sont devant."
      },
      {
        "id": "zu-k2c2-q12",
        "type": "type-answer",
        "question": "Type \"Patience\" in Zulu",
        "questionFr": "Écris « Patience » en zoulou",
        "correctAnswer": "Ukubekezela",
        "explain": "\"Ukubekezela\" = Patience.",
        "explainFr": "« Ukubekezela » = Patience."
      },
      {
        "id": "zu-k2c2-q13",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Kancane! Hlala phansi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Kancane! Hlala phansi. »",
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
        "explain": "\"Kancane\" = slowly, gently.",
        "explainFr": "« Kancane » = doucement.",
        "act": {
          "scene": "obi",
          "line": "Kancane! Hlala phansi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2c2-q14",
        "type": "type-answer",
        "question": "Type \"Little by little, slowly\" in Zulu",
        "questionFr": "Écris « Petit à petit, doucement » en zoulou",
        "correctAnswer": "Kancane kancane",
        "explain": "\"Kancane kancane\" = Little by little, slowly.",
        "explainFr": "« Kancane kancane » = Petit à petit, doucement."
      },
      {
        "id": "zu-k2c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Little by little, slowly\" in Zulu?",
        "questionFr": "Comment dit-on « Petit à petit, doucement » en zoulou ?",
        "correctAnswer": "Kancane kancane",
        "options": [
          "Kwabaphambili",
          "Kancane kancane",
          "Buza",
          "Ukubekezela"
        ],
        "explain": "\"Kancane kancane\" = Little by little, slowly.",
        "explainFr": "« Kancane kancane » = Petit à petit, doucement."
      },
      {
        "id": "zu-k2c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Ask\" in Zulu?",
        "questionFr": "Comment dit-on « Demander » en zoulou ?",
        "correctAnswer": "Buza",
        "options": [
          "Ukubekezela",
          "Ngokushesha",
          "Buza",
          "Indlela"
        ],
        "explain": "\"Buza\" = Ask.",
        "explainFr": "« Buza » = Demander."
      },
      {
        "id": "zu-k2c2-q17",
        "type": "multiple-choice",
        "question": "Sipho is new at school and does not know the rules. Which proverb fits?",
        "questionFr": "Sipho est nouveau à l'école et ne connaît pas les règles. Quel proverbe convient ?",
        "correctAnswer": "Indlela ibuzwa kwabaphambili",
        "options": [
          "Indlela ibuzwa kwabaphambili",
          "Kancane kancane kuyahanjwa",
          "Siyakwamukela",
          "Lala kahle"
        ]
      },
      {
        "id": "zu-k2c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Quickly\" in Zulu?",
        "questionFr": "Comment dit-on « Vite » en zoulou ?",
        "correctAnswer": "Ngokushesha",
        "options": [
          "Kancane kancane",
          "Indlela",
          "Ngokushesha",
          "Kwabaphambili"
        ],
        "explain": "\"Ngokushesha\" = Quickly.",
        "explainFr": "« Ngokushesha » = Vite."
      },
      {
        "id": "zu-k2c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Patience\" in Zulu?",
        "questionFr": "Comment dit-on « Patience » en zoulou ?",
        "correctAnswer": "Ukubekezela",
        "options": [
          "Kancane kancane",
          "Ngokushesha",
          "Buza",
          "Ukubekezela"
        ],
        "explain": "\"Ukubekezela\" = Patience.",
        "explainFr": "« Ukubekezela » = Patience."
      },
      {
        "id": "zu-k2c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Way, road\" in Zulu?",
        "questionFr": "Comment dit-on « Chemin, route » en zoulou ?",
        "correctAnswer": "Indlela",
        "options": [
          "Kancane kancane",
          "Kwabaphambili",
          "Ukubekezela",
          "Indlela"
        ],
        "explain": "\"Indlela\" = Way, road.",
        "explainFr": "« Indlela » = Chemin, route."
      }
    ]
  },
  {
    "id": "zu-k2c-3",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Izandla ziyagezana: hands wash each other",
    "titleFr": "Izandla ziyagezana : les mains se lavent l'une l'autre",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2c3-q1",
        "type": "multiple-choice",
        "question": "\"Izandla ziyagezana.\" What does it mean?",
        "questionFr": "« Izandla ziyagezana. » Que veut-il dire ?",
        "correctAnswer": "We help each other",
        "options": [
          "We help each other",
          "Wash your hands",
          "Hands are small",
          "Count your fingers"
        ],
        "correctAnswerFr": "Nous nous aidons les uns les autres",
        "optionsFr": [
          "Nous nous aidons les uns les autres",
          "Lave-toi les mains",
          "Les mains sont petites",
          "Compte tes doigts"
        ],
        "explain": "\"Hands wash each other\": one hand cannot wash itself; people need each other.",
        "explainFr": "« Les mains se lavent l'une l'autre » : une main ne se lave pas seule ; on a besoin les uns des autres.",
        "talk": {
          "who": "elder",
          "line": "Izandla ziyagezana."
        }
      },
      {
        "id": "zu-k2c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Izandla\" mean?",
        "questionFr": "Que veut dire « Izandla » ?",
        "correctAnswer": "Hands",
        "options": [
          "Together",
          "Hands",
          "Wash each other",
          "Help"
        ],
        "correctAnswerFr": "Mains",
        "optionsFr": [
          "Ensemble",
          "Mains",
          "Se lavent l'une l'autre",
          "Aider"
        ],
        "explain": "\"Izandla\" = Hands.",
        "explainFr": "« Izandla » = Mains."
      },
      {
        "id": "zu-k2c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Ziyagezana\" mean?",
        "questionFr": "Que veut dire « Ziyagezana » ?",
        "correctAnswer": "Wash each other",
        "options": [
          "Strength, power",
          "Help",
          "Wash each other",
          "Hands"
        ],
        "correctAnswerFr": "Se lavent l'une l'autre",
        "optionsFr": [
          "Force",
          "Aider",
          "Se lavent l'une l'autre",
          "Mains"
        ],
        "explain": "\"Ziyagezana\" = Wash each other.",
        "explainFr": "« Ziyagezana » = Se lavent l'une l'autre."
      },
      {
        "id": "zu-k2c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Ndawonye\" mean?",
        "questionFr": "Que veut dire « Ndawonye » ?",
        "correctAnswer": "Together",
        "options": [
          "Together",
          "Help",
          "Strength, power",
          "Back (of the body)"
        ],
        "correctAnswerFr": "Ensemble",
        "optionsFr": [
          "Ensemble",
          "Aider",
          "Force",
          "Dos"
        ],
        "explain": "\"Ndawonye\" = Together.",
        "explainFr": "« Ndawonye » = Ensemble."
      },
      {
        "id": "zu-k2c3-q5",
        "type": "multiple-choice",
        "question": "\"Akukho qili lazikhotha emhlane.\" What does it mean?",
        "questionFr": "« Akukho qili lazikhotha emhlane. » Que veut-il dire ?",
        "correctAnswer": "Even clever people need help",
        "options": [
          "Even clever people need help",
          "Never lick a plate",
          "Clever people are rude",
          "Your back hurts"
        ],
        "correctAnswerFr": "Même les malins ont besoin d'aide",
        "optionsFr": [
          "Même les malins ont besoin d'aide",
          "Ne lèche jamais une assiette",
          "Les malins sont impolis",
          "Tu as mal au dos"
        ],
        "explain": "\"No clever one ever licked his own back\": however clever you are, some things need another person.",
        "explainFr": "« Aucun malin ne s'est léché le dos » : si malin qu'on soit, on a besoin des autres."
      },
      {
        "id": "zu-k2c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Siza\" mean?",
        "questionFr": "Que veut dire « Siza » ?",
        "correctAnswer": "Help",
        "options": [
          "Back (of the body)",
          "Strength, power",
          "Together",
          "Help"
        ],
        "correctAnswerFr": "Aider",
        "optionsFr": [
          "Dos",
          "Force",
          "Ensemble",
          "Aider"
        ],
        "explain": "\"Siza\" = Help.",
        "explainFr": "« Siza » = Aider."
      },
      {
        "id": "zu-k2c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Amandla\" mean?",
        "questionFr": "Que veut dire « Amandla » ?",
        "correctAnswer": "Strength, power",
        "options": [
          "Hands",
          "Strength, power",
          "Wash each other",
          "Help"
        ],
        "correctAnswerFr": "Force",
        "optionsFr": [
          "Mains",
          "Force",
          "Se lavent l'une l'autre",
          "Aider"
        ],
        "explain": "\"Amandla\" = Strength, power.",
        "explainFr": "« Amandla » = Force."
      },
      {
        "id": "zu-k2c3-q8",
        "type": "multiple-choice",
        "question": "What does \"Umhlane\" mean?",
        "questionFr": "Que veut dire « Umhlane » ?",
        "correctAnswer": "Back (of the body)",
        "options": [
          "Hands",
          "Wash each other",
          "Help",
          "Back (of the body)"
        ],
        "correctAnswerFr": "Dos",
        "optionsFr": [
          "Mains",
          "Se lavent l'une l'autre",
          "Aider",
          "Dos"
        ],
        "explain": "\"Umhlane\" = Back (of the body).",
        "explainFr": "« Umhlane » = Dos."
      },
      {
        "id": "zu-k2c3-q9",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Masisizane! Thatha ubhasikidi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Masisizane! Thatha ubhasikidi. »",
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
        "explain": "\"Masisizane\" = let us help each other.",
        "explainFr": "« Masisizane » = aidons-nous.",
        "act": {
          "scene": "obi",
          "line": "Masisizane! Thatha ubhasikidi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2c3-q10",
        "type": "type-answer",
        "question": "Type \"Hands\" in Zulu",
        "questionFr": "Écris « Mains » en zoulou",
        "correctAnswer": "Izandla",
        "explain": "\"Izandla\" = Hands.",
        "explainFr": "« Izandla » = Mains."
      },
      {
        "id": "zu-k2c3-q11",
        "type": "type-answer",
        "question": "Type \"Wash each other\" in Zulu",
        "questionFr": "Écris « Se lavent l'une l'autre » en zoulou",
        "correctAnswer": "Ziyagezana",
        "explain": "\"Ziyagezana\" = Wash each other.",
        "explainFr": "« Ziyagezana » = Se lavent l'une l'autre."
      },
      {
        "id": "zu-k2c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Hands\" in Zulu?",
        "questionFr": "Comment dit-on « Mains » en zoulou ?",
        "correctAnswer": "Izandla",
        "options": [
          "Ziyagezana",
          "Izandla",
          "Siza",
          "Amandla"
        ],
        "explain": "\"Izandla\" = Hands.",
        "explainFr": "« Izandla » = Mains."
      },
      {
        "id": "zu-k2c3-q13",
        "type": "multiple-choice",
        "question": "Sipho and Themba carry the heavy drum together. Which word fits?",
        "questionFr": "Sipho et Themba portent ensemble le lourd tambour. Quel mot convient ?",
        "correctAnswer": "Ndawonye",
        "options": [
          "Ndawonye",
          "Ngokushesha",
          "Kude",
          "Kusasa"
        ]
      },
      {
        "id": "zu-k2c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Zulu?",
        "questionFr": "Comment dit-on « Ensemble » en zoulou ?",
        "correctAnswer": "Ndawonye",
        "options": [
          "Umhlane",
          "Izandla",
          "Ziyagezana",
          "Ndawonye"
        ],
        "explain": "\"Ndawonye\" = Together.",
        "explainFr": "« Ndawonye » = Ensemble."
      },
      {
        "id": "zu-k2c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Back (of the body)\" in Zulu?",
        "questionFr": "Comment dit-on « Dos » en zoulou ?",
        "correctAnswer": "Umhlane",
        "options": [
          "Umhlane",
          "Amandla",
          "Ndawonye",
          "Izandla"
        ],
        "explain": "\"Umhlane\" = Back (of the body).",
        "explainFr": "« Umhlane » = Dos."
      },
      {
        "id": "zu-k2c3-q16",
        "type": "type-answer",
        "question": "Type \"Together\" in Zulu",
        "questionFr": "Écris « Ensemble » en zoulou",
        "correctAnswer": "Ndawonye",
        "explain": "\"Ndawonye\" = Together.",
        "explainFr": "« Ndawonye » = Ensemble."
      },
      {
        "id": "zu-k2c3-q17",
        "type": "multiple-choice",
        "question": "Do what Sipho says: \"Woza, sikwenze ndawonye.\"",
        "questionFr": "Fais ce que dit Sipho : « Woza, sikwenze ndawonye. »",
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
        "explain": "\"Sikwenze ndawonye\" = let us do it together.",
        "explainFr": "« Sikwenze ndawonye » = faisons-le ensemble.",
        "act": {
          "scene": "obi",
          "line": "Woza, sikwenze ndawonye.",
          "npc": "ugo"
        }
      },
      {
        "id": "zu-k2c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Help\" in Zulu?",
        "questionFr": "Comment dit-on « Aider » en zoulou ?",
        "correctAnswer": "Siza",
        "options": [
          "Siza",
          "Amandla",
          "Umhlane",
          "Izandla"
        ],
        "explain": "\"Siza\" = Help.",
        "explainFr": "« Siza » = Aider."
      },
      {
        "id": "zu-k2c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Wash each other\" in Zulu?",
        "questionFr": "Comment dit-on « Se lavent l'une l'autre » en zoulou ?",
        "correctAnswer": "Ziyagezana",
        "options": [
          "Ziyagezana",
          "Izandla",
          "Amandla",
          "Ndawonye"
        ],
        "explain": "\"Ziyagezana\" = Wash each other.",
        "explainFr": "« Ziyagezana » = Se lavent l'une l'autre."
      },
      {
        "id": "zu-k2c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Strength, power\" in Zulu?",
        "questionFr": "Comment dit-on « Force » en zoulou ?",
        "correctAnswer": "Amandla",
        "options": [
          "Ndawonye",
          "Izandla",
          "Ziyagezana",
          "Amandla"
        ],
        "explain": "\"Amandla\" = Strength, power.",
        "explainFr": "« Amandla » = Force."
      }
    ]
  },
  {
    "id": "zu-k2c-4",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Lalela abadala: listen to the elders",
    "titleFr": "Lalela abadala : écoute les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2c4-q1",
        "type": "multiple-choice",
        "question": "\"Isalakutshelwa sibona ngomopho.\" What does it warn?",
        "questionFr": "« Isalakutshelwa sibona ngomopho. » Contre quoi met-il en garde ?",
        "correctAnswer": "Who ignores advice learns the hard way",
        "options": [
          "Who ignores advice learns the hard way",
          "Blood is red",
          "Never talk",
          "Eyes see far"
        ],
        "correctAnswerFr": "Qui ignore les conseils apprend à ses dépens",
        "optionsFr": [
          "Qui ignore les conseils apprend à ses dépens",
          "Le sang est rouge",
          "Ne parle jamais",
          "Les yeux voient loin"
        ],
        "explain": "\"The one who will not be told sees by the blood\": listen to advice, or you learn by getting hurt.",
        "explainFr": "« Celui qui refuse d'écouter voit par le sang » : écoute les conseils, ou tu apprendras en te faisant mal.",
        "talk": {
          "who": "elder",
          "line": "Isalakutshelwa sibona ngomopho.",
          "wave": true
        }
      },
      {
        "id": "zu-k2c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Isalakutshelwa\" mean?",
        "questionFr": "Que veut dire « Isalakutshelwa » ?",
        "correctAnswer": "One who will not be told",
        "options": [
          "Advice",
          "Elders, older people",
          "Sees by the blood (learns the hard way)",
          "One who will not be told"
        ],
        "correctAnswerFr": "Celui qui refuse les conseils",
        "optionsFr": [
          "Conseil",
          "Les anciens",
          "Voit par le sang (apprend à ses dépens)",
          "Celui qui refuse les conseils"
        ],
        "explain": "\"Isalakutshelwa\" = One who will not be told.",
        "explainFr": "« Isalakutshelwa » = Celui qui refuse les conseils."
      },
      {
        "id": "zu-k2c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Sibona ngomopho\" mean?",
        "questionFr": "Que veut dire « Sibona ngomopho » ?",
        "correctAnswer": "Sees by the blood (learns the hard way)",
        "options": [
          "Sees by the blood (learns the hard way)",
          "Respect the elders",
          "Advice",
          "One who will not be told"
        ],
        "correctAnswerFr": "Voit par le sang (apprend à ses dépens)",
        "optionsFr": [
          "Voit par le sang (apprend à ses dépens)",
          "Respecte les anciens",
          "Conseil",
          "Celui qui refuse les conseils"
        ],
        "explain": "\"Sibona ngomopho\" = Sees by the blood (learns the hard way).",
        "explainFr": "« Sibona ngomopho » = Voit par le sang (apprend à ses dépens)."
      },
      {
        "id": "zu-k2c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Iseluleko\" mean?",
        "questionFr": "Que veut dire « Iseluleko » ?",
        "correctAnswer": "Advice",
        "options": [
          "Sees by the blood (learns the hard way)",
          "Respect the elders",
          "Advice",
          "One who will not be told"
        ],
        "correctAnswerFr": "Conseil",
        "optionsFr": [
          "Voit par le sang (apprend à ses dépens)",
          "Respecte les anciens",
          "Conseil",
          "Celui qui refuse les conseils"
        ],
        "explain": "\"Iseluleko\" = Advice.",
        "explainFr": "« Iseluleko » = Conseil."
      },
      {
        "id": "zu-k2c4-q5",
        "type": "multiple-choice",
        "question": "Mkhulu warns Sipho: \"The river is full, do not cross.\" Sipho goes anyway and falls in. Which proverb?",
        "questionFr": "Mkhulu prévient Sipho : « La rivière est pleine, ne traverse pas. » Sipho y va et tombe. Quel proverbe ?",
        "correctAnswer": "Isalakutshelwa sibona ngomopho",
        "options": [
          "Isalakutshelwa sibona ngomopho",
          "Izandla ziyagezana",
          "Umuntu ngumuntu ngabantu",
          "Siyakwamukela"
        ]
      },
      {
        "id": "zu-k2c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Abadala\" mean?",
        "questionFr": "Que veut dire « Abadala » ?",
        "correctAnswer": "Elders, older people",
        "options": [
          "Listening, obedience",
          "Respect the elders",
          "Advice",
          "Elders, older people"
        ],
        "correctAnswerFr": "Les anciens",
        "optionsFr": [
          "L'écoute, l'obéissance",
          "Respecte les anciens",
          "Conseil",
          "Les anciens"
        ],
        "explain": "\"Abadala\" = Elders, older people.",
        "explainFr": "« Abadala » = Les anciens."
      },
      {
        "id": "zu-k2c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Hlonipha abadala\" mean?",
        "questionFr": "Que veut dire « Hlonipha abadala » ?",
        "correctAnswer": "Respect the elders",
        "options": [
          "Advice",
          "Sees by the blood (learns the hard way)",
          "Elders, older people",
          "Respect the elders"
        ],
        "correctAnswerFr": "Respecte les anciens",
        "optionsFr": [
          "Conseil",
          "Voit par le sang (apprend à ses dépens)",
          "Les anciens",
          "Respecte les anciens"
        ],
        "explain": "\"Hlonipha abadala\" = Respect the elders.",
        "explainFr": "« Hlonipha abadala » = Respecte les anciens."
      },
      {
        "id": "zu-k2c4-q8",
        "type": "multiple-choice",
        "question": "What does \"Ukulalela\" mean?",
        "questionFr": "Que veut dire « Ukulalela » ?",
        "correctAnswer": "Listening, obedience",
        "options": [
          "One who will not be told",
          "Listening, obedience",
          "Elders, older people",
          "Respect the elders"
        ],
        "correctAnswerFr": "L'écoute, l'obéissance",
        "optionsFr": [
          "Celui qui refuse les conseils",
          "L'écoute, l'obéissance",
          "Les anciens",
          "Respecte les anciens"
        ],
        "explain": "\"Ukulalela\" = Listening, obedience.",
        "explainFr": "« Ukulalela » = L'écoute, l'obéissance."
      },
      {
        "id": "zu-k2c4-q9",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Isivakashi sifikile. Letha isitsha.\"",
        "questionFr": "Fais ce que dit Nomsa : « Isivakashi sifikile. Letha isitsha. »",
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
        "explain": "\"Isivakashi sifikile\" = a visitor has arrived.",
        "explainFr": "« Isivakashi sifikile » = un visiteur est arrivé.",
        "act": {
          "scene": "obi",
          "line": "Isivakashi sifikile. Letha isitsha.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2c4-q10",
        "type": "type-answer",
        "question": "Type \"One who will not be told\" in Zulu",
        "questionFr": "Écris « Celui qui refuse les conseils » en zoulou",
        "correctAnswer": "Isalakutshelwa",
        "explain": "\"Isalakutshelwa\" = One who will not be told.",
        "explainFr": "« Isalakutshelwa » = Celui qui refuse les conseils."
      },
      {
        "id": "zu-k2c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Elders, older people\" in Zulu?",
        "questionFr": "Comment dit-on « Les anciens » en zoulou ?",
        "correctAnswer": "Abadala",
        "options": [
          "Ukulalela",
          "Hlonipha abadala",
          "Iseluleko",
          "Abadala"
        ],
        "explain": "\"Abadala\" = Elders, older people.",
        "explainFr": "« Abadala » = Les anciens."
      },
      {
        "id": "zu-k2c4-q12",
        "type": "type-answer",
        "question": "Type \"Advice\" in Zulu",
        "questionFr": "Écris « Conseil » en zoulou",
        "correctAnswer": "Iseluleko",
        "explain": "\"Iseluleko\" = Advice.",
        "explainFr": "« Iseluleko » = Conseil."
      },
      {
        "id": "zu-k2c4-q13",
        "type": "multiple-choice",
        "question": "Sipho greets the elder with Sanibonani and takes the cup with both hands. What is he showing?",
        "questionFr": "Sipho salue l'ancien avec Sanibonani et prend la tasse à deux mains. Que montre-t-il ?",
        "correctAnswer": "Inhlonipho",
        "options": [
          "Inhlonipho",
          "Ngokushesha",
          "Imvula",
          "Itiye"
        ],
        "explain": "\"Inhlonipho\" = respect.",
        "explainFr": "« Inhlonipho » = respect."
      },
      {
        "id": "zu-k2c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Listening, obedience\" in Zulu?",
        "questionFr": "Comment dit-on « L'écoute, l'obéissance » en zoulou ?",
        "correctAnswer": "Ukulalela",
        "options": [
          "Iseluleko",
          "Abadala",
          "Ukulalela",
          "Sibona ngomopho"
        ],
        "explain": "\"Ukulalela\" = Listening, obedience.",
        "explainFr": "« Ukulalela » = L'écoute, l'obéissance."
      },
      {
        "id": "zu-k2c4-q15",
        "type": "type-answer",
        "question": "Type \"Sees by the blood (learns the hard way)\" in Zulu",
        "questionFr": "Écris « Voit par le sang (apprend à ses dépens) » en zoulou",
        "correctAnswer": "Sibona ngomopho",
        "explain": "\"Sibona ngomopho\" = Sees by the blood (learns the hard way).",
        "explainFr": "« Sibona ngomopho » = Voit par le sang (apprend à ses dépens)."
      },
      {
        "id": "zu-k2c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Sees by the blood (learns the hard way)\" in Zulu?",
        "questionFr": "Comment dit-on « Voit par le sang (apprend à ses dépens) » en zoulou ?",
        "correctAnswer": "Sibona ngomopho",
        "options": [
          "Iseluleko",
          "Hlonipha abadala",
          "Sibona ngomopho",
          "Isalakutshelwa"
        ],
        "explain": "\"Sibona ngomopho\" = Sees by the blood (learns the hard way).",
        "explainFr": "« Sibona ngomopho » = Voit par le sang (apprend à ses dépens)."
      },
      {
        "id": "zu-k2c4-q17",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Hlala phansi, sivakashi sami.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Hlala phansi, sivakashi sami. »",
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
        "explain": "The elder honours the visitor.",
        "explainFr": "L'ancien honore le visiteur.",
        "act": {
          "scene": "obi",
          "line": "Hlala phansi, sivakashi sami.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"One who will not be told\" in Zulu?",
        "questionFr": "Comment dit-on « Celui qui refuse les conseils » en zoulou ?",
        "correctAnswer": "Isalakutshelwa",
        "options": [
          "Isalakutshelwa",
          "Hlonipha abadala",
          "Ukulalela",
          "Sibona ngomopho"
        ],
        "explain": "\"Isalakutshelwa\" = One who will not be told.",
        "explainFr": "« Isalakutshelwa » = Celui qui refuse les conseils."
      },
      {
        "id": "zu-k2c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Advice\" in Zulu?",
        "questionFr": "Comment dit-on « Conseil » en zoulou ?",
        "correctAnswer": "Iseluleko",
        "options": [
          "Abadala",
          "Isalakutshelwa",
          "Hlonipha abadala",
          "Iseluleko"
        ],
        "explain": "\"Iseluleko\" = Advice.",
        "explainFr": "« Iseluleko » = Conseil."
      },
      {
        "id": "zu-k2c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Respect the elders\" in Zulu?",
        "questionFr": "Comment dit-on « Respecte les anciens » en zoulou ?",
        "correctAnswer": "Hlonipha abadala",
        "options": [
          "Iseluleko",
          "Abadala",
          "Hlonipha abadala",
          "Sibona ngomopho"
        ],
        "explain": "\"Hlonipha abadala\" = Respect the elders.",
        "explainFr": "« Hlonipha abadala » = Respecte les anciens."
      }
    ]
  },
  {
    "id": "zu-k2c-5",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the proverb chest",
    "titleFr": "Révision : le coffre des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2c5-q1",
        "type": "multiple-choice",
        "question": "What does \"Ubuntu\" mean?",
        "questionFr": "Que veut dire « Ubuntu » ?",
        "correctAnswer": "Humanity, kindness to others",
        "options": [
          "People",
          "Humanity, kindness to others",
          "Wisdom",
          "Proverb"
        ],
        "correctAnswerFr": "Humanité, bonté envers les autres",
        "optionsFr": [
          "Les gens",
          "Humanité, bonté envers les autres",
          "Sagesse",
          "Proverbe"
        ],
        "explain": "\"Ubuntu\" = being human through caring for others.",
        "explainFr": "« Ubuntu » = être humain en prenant soin des autres."
      },
      {
        "id": "zu-k2c5-q2",
        "type": "multiple-choice",
        "question": "What does \"Lalela\" mean?",
        "questionFr": "Que veut dire « Lalela » ?",
        "correctAnswer": "Listen",
        "options": [
          "Proverb",
          "Listen",
          "Meaning",
          "Wisdom"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Proverbe",
          "Écoute",
          "Sens",
          "Sagesse"
        ],
        "explain": "\"Lalela\" = Listen.",
        "explainFr": "« Lalela » = Écoute."
      },
      {
        "id": "zu-k2c5-q3",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Kancane! Hlala phansi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Kancane! Hlala phansi. »",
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
        "explain": "\"Kancane\" = slowly, gently.",
        "explainFr": "« Kancane » = doucement.",
        "act": {
          "scene": "obi",
          "line": "Kancane! Hlala phansi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2c5-q4",
        "type": "multiple-choice",
        "question": "What does \"Sibona ngomopho\" mean?",
        "questionFr": "Que veut dire « Sibona ngomopho » ?",
        "correctAnswer": "Sees by the blood (learns the hard way)",
        "options": [
          "Sees by the blood (learns the hard way)",
          "Respect the elders",
          "Advice",
          "One who will not be told"
        ],
        "correctAnswerFr": "Voit par le sang (apprend à ses dépens)",
        "optionsFr": [
          "Voit par le sang (apprend à ses dépens)",
          "Respecte les anciens",
          "Conseil",
          "Celui qui refuse les conseils"
        ],
        "explain": "\"Sibona ngomopho\" = Sees by the blood (learns the hard way).",
        "explainFr": "« Sibona ngomopho » = Voit par le sang (apprend à ses dépens)."
      },
      {
        "id": "zu-k2c5-q5",
        "type": "type-answer",
        "question": "Type \"Sees by the blood (learns the hard way)\" in Zulu",
        "questionFr": "Écris « Voit par le sang (apprend à ses dépens) » en zoulou",
        "correctAnswer": "Sibona ngomopho",
        "explain": "\"Sibona ngomopho\" = Sees by the blood (learns the hard way).",
        "explainFr": "« Sibona ngomopho » = Voit par le sang (apprend à ses dépens)."
      },
      {
        "id": "zu-k2c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Siza\" mean?",
        "questionFr": "Que veut dire « Siza » ?",
        "correctAnswer": "Help",
        "options": [
          "Back (of the body)",
          "Strength, power",
          "Together",
          "Help"
        ],
        "correctAnswerFr": "Aider",
        "optionsFr": [
          "Dos",
          "Force",
          "Ensemble",
          "Aider"
        ],
        "explain": "\"Siza\" = Help.",
        "explainFr": "« Siza » = Aider."
      },
      {
        "id": "zu-k2c5-q7",
        "type": "multiple-choice",
        "question": "Sipho is new at school and does not know the rules. Which proverb fits?",
        "questionFr": "Sipho est nouveau à l'école et ne connaît pas les règles. Quel proverbe convient ?",
        "correctAnswer": "Indlela ibuzwa kwabaphambili",
        "options": [
          "Indlela ibuzwa kwabaphambili",
          "Kancane kancane kuyahanjwa",
          "Siyakwamukela",
          "Lala kahle"
        ]
      },
      {
        "id": "zu-k2c5-q8",
        "type": "multiple-choice",
        "question": "Nomsa waits for the pot to boil and does not lift the lid. What does she have?",
        "questionFr": "Nomsa attend que la marmite bouille sans lever le couvercle. Qu'a-t-elle ?",
        "correctAnswer": "Ukubekezela",
        "options": [
          "Ukubekezela",
          "Ngokushesha",
          "Imvula",
          "Isigubhu"
        ],
        "explain": "\"Ukubekezela\" = patience.",
        "explainFr": "« Ukubekezela » = la patience."
      },
      {
        "id": "zu-k2c5-q9",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Isivakashi sifikile. Letha isitsha.\"",
        "questionFr": "Fais ce que dit Nomsa : « Isivakashi sifikile. Letha isitsha. »",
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
        "explain": "\"Isivakashi sifikile\" = a visitor has arrived.",
        "explainFr": "« Isivakashi sifikile » = un visiteur est arrivé.",
        "act": {
          "scene": "obi",
          "line": "Isivakashi sifikile. Letha isitsha.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2c5-q10",
        "type": "type-answer",
        "question": "Type \"Hands\" in Zulu",
        "questionFr": "Écris « Mains » en zoulou",
        "correctAnswer": "Izandla",
        "explain": "\"Izandla\" = Hands.",
        "explainFr": "« Izandla » = Mains."
      },
      {
        "id": "zu-k2c5-q11",
        "type": "multiple-choice",
        "question": "What does \"Abadala\" mean?",
        "questionFr": "Que veut dire « Abadala » ?",
        "correctAnswer": "Elders, older people",
        "options": [
          "Listening, obedience",
          "Respect the elders",
          "Advice",
          "Elders, older people"
        ],
        "correctAnswerFr": "Les anciens",
        "optionsFr": [
          "L'écoute, l'obéissance",
          "Respecte les anciens",
          "Conseil",
          "Les anciens"
        ],
        "explain": "\"Abadala\" = Elders, older people.",
        "explainFr": "« Abadala » = Les anciens."
      },
      {
        "id": "zu-k2c5-q12",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Lalela, uhlale phansi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Lalela, uhlale phansi. »",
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
        "explain": "\"Lalela, uhlale phansi\" = listen and sit down.",
        "explainFr": "« Lalela, uhlale phansi » = écoute et assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Lalela, uhlale phansi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2c5-q13",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Masisizane! Thatha ubhasikidi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Masisizane! Thatha ubhasikidi. »",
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
        "explain": "\"Masisizane\" = let us help each other.",
        "explainFr": "« Masisizane » = aidons-nous.",
        "act": {
          "scene": "obi",
          "line": "Masisizane! Thatha ubhasikidi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2c5-q14",
        "type": "type-answer",
        "question": "Type \"Patience\" in Zulu",
        "questionFr": "Écris « Patience » en zoulou",
        "correctAnswer": "Ukubekezela",
        "explain": "\"Ukubekezela\" = Patience.",
        "explainFr": "« Ukubekezela » = Patience."
      },
      {
        "id": "zu-k2c5-q15",
        "type": "multiple-choice",
        "question": "Sipho shares his food with a hungry boy. Which word fits?",
        "questionFr": "Sipho partage son repas avec un garçon affamé. Quel mot convient ?",
        "correctAnswer": "Ubuntu",
        "options": [
          "Ubuntu",
          "Imvula",
          "Kude",
          "Itiye"
        ]
      },
      {
        "id": "zu-k2c5-q16",
        "type": "multiple-choice",
        "question": "What does \"Hlonipha abadala\" mean?",
        "questionFr": "Que veut dire « Hlonipha abadala » ?",
        "correctAnswer": "Respect the elders",
        "options": [
          "Advice",
          "Sees by the blood (learns the hard way)",
          "Elders, older people",
          "Respect the elders"
        ],
        "correctAnswerFr": "Respecte les anciens",
        "optionsFr": [
          "Conseil",
          "Voit par le sang (apprend à ses dépens)",
          "Les anciens",
          "Respecte les anciens"
        ],
        "explain": "\"Hlonipha abadala\" = Respect the elders.",
        "explainFr": "« Hlonipha abadala » = Respecte les anciens."
      },
      {
        "id": "zu-k2c5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Humanity, kindness to others\" in Zulu?",
        "questionFr": "Comment dit-on « Humanité, bonté envers les autres » en zoulou ?",
        "correctAnswer": "Ubuntu",
        "options": [
          "Ubuntu",
          "Ukuhlakanipha",
          "Incazelo",
          "Lalela"
        ],
        "explain": "\"Ubuntu\" = being human through caring for others.",
        "explainFr": "« Ubuntu » = être humain en prenant soin des autres."
      },
      {
        "id": "zu-k2c5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Little by little, slowly\" in Zulu?",
        "questionFr": "Comment dit-on « Petit à petit, doucement » en zoulou ?",
        "correctAnswer": "Kancane kancane",
        "options": [
          "Kwabaphambili",
          "Kancane kancane",
          "Buza",
          "Ukubekezela"
        ],
        "explain": "\"Kancane kancane\" = Little by little, slowly.",
        "explainFr": "« Kancane kancane » = Petit à petit, doucement."
      },
      {
        "id": "zu-k2c5-q19",
        "type": "type-answer",
        "question": "Type \"Together\" in Zulu",
        "questionFr": "Écris « Ensemble » en zoulou",
        "correctAnswer": "Ndawonye",
        "explain": "\"Ndawonye\" = Together.",
        "explainFr": "« Ndawonye » = Ensemble."
      },
      {
        "id": "zu-k2c5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Together\" in Zulu?",
        "questionFr": "Comment dit-on « Ensemble » en zoulou ?",
        "correctAnswer": "Ndawonye",
        "options": [
          "Umhlane",
          "Izandla",
          "Ziyagezana",
          "Ndawonye"
        ],
        "explain": "\"Ndawonye\" = Together.",
        "explainFr": "« Ndawonye » = Ensemble."
      }
    ]
  },
  {
    "id": "zu-k2c-6",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Kusihlwa kwezaga: an evening of proverbs",
    "titleFr": "Kusihlwa kwezaga : une soirée de proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2c6-q1",
        "type": "multiple-choice",
        "question": "An evening of proverbs at the great house. Mkhulu says \"Lalelani!\" Who must listen?",
        "questionFr": "Soirée de proverbes à la grande maison. Mkhulu dit « Lalelani ! » Qui doit écouter ?",
        "correctAnswer": "Everyone (all of you)",
        "options": [
          "Everyone (all of you)",
          "Only Sipho",
          "Nobody",
          "The drum"
        ],
        "correctAnswerFr": "Tout le monde (vous tous)",
        "optionsFr": [
          "Tout le monde (vous tous)",
          "Seulement Sipho",
          "Personne",
          "Le tambour"
        ],
        "explain": "\"-ni\" at the end = to many: lalela -> lalelani.",
        "explainFr": "« -ni » à la fin = à plusieurs : lalela -> lalelani.",
        "talk": {
          "who": "elder",
          "line": "Lalelani, bantwana bami!",
          "wave": true
        }
      },
      {
        "id": "zu-k2c6-q2",
        "type": "multiple-choice",
        "question": "What does \"Ukuhlakanipha\" mean?",
        "questionFr": "Que veut dire « Ukuhlakanipha » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Person",
          "Meaning",
          "Wisdom",
          "Proverb"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Personne",
          "Sens",
          "Sagesse",
          "Proverbe"
        ],
        "explain": "\"Ukuhlakanipha\" = Wisdom.",
        "explainFr": "« Ukuhlakanipha » = Sagesse."
      },
      {
        "id": "zu-k2c6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Quickly\" in Zulu?",
        "questionFr": "Comment dit-on « Vite » en zoulou ?",
        "correctAnswer": "Ngokushesha",
        "options": [
          "Kancane kancane",
          "Indlela",
          "Ngokushesha",
          "Kwabaphambili"
        ],
        "explain": "\"Ngokushesha\" = Quickly.",
        "explainFr": "« Ngokushesha » = Vite."
      },
      {
        "id": "zu-k2c6-q4",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu says: \"Hlala phansi.\"",
        "questionFr": "Fais ce que dit Mkhulu Ndlovu : « Hlala phansi. »",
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
        "explain": "Sit down.",
        "explainFr": "Assieds-toi.",
        "act": {
          "scene": "obi",
          "line": "Hlala phansi.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k2c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Strength, power\" in Zulu?",
        "questionFr": "Comment dit-on « Force » en zoulou ?",
        "correctAnswer": "Amandla",
        "options": [
          "Ndawonye",
          "Izandla",
          "Ziyagezana",
          "Amandla"
        ],
        "explain": "\"Amandla\" = Strength, power.",
        "explainFr": "« Amandla » = Force."
      },
      {
        "id": "zu-k2c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Ngokushesha\" mean?",
        "questionFr": "Que veut dire « Ngokushesha » ?",
        "correctAnswer": "Quickly",
        "options": [
          "Way, road",
          "Quickly",
          "Those ahead (who went before)",
          "Ask"
        ],
        "correctAnswerFr": "Vite",
        "optionsFr": [
          "Chemin, route",
          "Vite",
          "Ceux qui sont devant",
          "Demander"
        ],
        "explain": "\"Ngokushesha\" = Quickly.",
        "explainFr": "« Ngokushesha » = Vite."
      },
      {
        "id": "zu-k2c6-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Ask\" in Zulu?",
        "questionFr": "Comment dit-on « Demander » en zoulou ?",
        "correctAnswer": "Buza",
        "options": [
          "Ukubekezela",
          "Ngokushesha",
          "Buza",
          "Indlela"
        ],
        "explain": "\"Buza\" = Ask.",
        "explainFr": "« Buza » = Demander."
      },
      {
        "id": "zu-k2c6-q8",
        "type": "multiple-choice",
        "question": "Sipho wants to learn all of Zulu in one day. Mkhulu says:",
        "questionFr": "Sipho veut apprendre tout le zoulou en un jour. Mkhulu dit :",
        "correctAnswer": "Kancane kancane kuyahanjwa",
        "options": [
          "Kancane kancane kuyahanjwa",
          "Isalakutshelwa sibona ngomopho",
          "Sala kahle",
          "Ulale kahle"
        ]
      },
      {
        "id": "zu-k2c6-q9",
        "type": "multiple-choice",
        "question": "Sipho shares his food with a hungry boy. Which word fits?",
        "questionFr": "Sipho partage son repas avec un garçon affamé. Quel mot convient ?",
        "correctAnswer": "Ubuntu",
        "options": [
          "Ubuntu",
          "Imvula",
          "Kude",
          "Itiye"
        ]
      },
      {
        "id": "zu-k2c6-q10",
        "type": "multiple-choice",
        "question": "What does \"Lalela\" mean?",
        "questionFr": "Que veut dire « Lalela » ?",
        "correctAnswer": "Listen",
        "options": [
          "Proverb",
          "Listen",
          "Meaning",
          "Wisdom"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Proverbe",
          "Écoute",
          "Sens",
          "Sagesse"
        ],
        "explain": "\"Lalela\" = Listen.",
        "explainFr": "« Lalela » = Écoute."
      },
      {
        "id": "zu-k2c6-q11",
        "type": "multiple-choice",
        "question": "What is the \"incazelo\" of a proverb?",
        "questionFr": "Qu'est-ce que l'« incazelo » d'un proverbe ?",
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
        "id": "zu-k2c6-q12",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Isivakashi sifikile. Letha isitsha.\"",
        "questionFr": "Fais ce que dit Nomsa : « Isivakashi sifikile. Letha isitsha. »",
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
        "explain": "A visitor: bring the dish.",
        "explainFr": "Un visiteur : apporte le plat.",
        "act": {
          "scene": "obi",
          "line": "Isivakashi sifikile. Letha isitsha.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2c6-q13",
        "type": "multiple-choice",
        "question": "What does \"Ziyagezana\" mean?",
        "questionFr": "Que veut dire « Ziyagezana » ?",
        "correctAnswer": "Wash each other",
        "options": [
          "Strength, power",
          "Help",
          "Wash each other",
          "Hands"
        ],
        "correctAnswerFr": "Se lavent l'une l'autre",
        "optionsFr": [
          "Force",
          "Aider",
          "Se lavent l'une l'autre",
          "Mains"
        ],
        "explain": "\"Ziyagezana\" = Wash each other.",
        "explainFr": "« Ziyagezana » = Se lavent l'une l'autre."
      },
      {
        "id": "zu-k2c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Meaning\" in Zulu?",
        "questionFr": "Comment dit-on « Sens » en zoulou ?",
        "correctAnswer": "Incazelo",
        "options": [
          "Ukuhlakanipha",
          "Abantu",
          "Incazelo",
          "Isaga"
        ],
        "explain": "\"Incazelo\" = Meaning.",
        "explainFr": "« Incazelo » = Sens."
      },
      {
        "id": "zu-k2c6-q15",
        "type": "multiple-choice",
        "question": "What does \"Isalakutshelwa\" mean?",
        "questionFr": "Que veut dire « Isalakutshelwa » ?",
        "correctAnswer": "One who will not be told",
        "options": [
          "Advice",
          "Elders, older people",
          "Sees by the blood (learns the hard way)",
          "One who will not be told"
        ],
        "correctAnswerFr": "Celui qui refuse les conseils",
        "optionsFr": [
          "Conseil",
          "Les anciens",
          "Voit par le sang (apprend à ses dépens)",
          "Celui qui refuse les conseils"
        ],
        "explain": "\"Isalakutshelwa\" = One who will not be told.",
        "explainFr": "« Isalakutshelwa » = Celui qui refuse les conseils."
      },
      {
        "id": "zu-k2c6-q16",
        "type": "multiple-choice",
        "question": "Themba cannot lift the drum alone. Mkhulu says:",
        "questionFr": "Themba ne peut pas soulever le tambour seul. Mkhulu dit :",
        "correctAnswer": "Izandla ziyagezana",
        "options": [
          "Izandla ziyagezana",
          "Kancane kancane kuyahanjwa",
          "Lala kahle",
          "Ekhaya"
        ]
      },
      {
        "id": "zu-k2c6-q17",
        "type": "multiple-choice",
        "question": "Sipho and Themba carry the heavy drum together. Which word fits?",
        "questionFr": "Sipho et Themba portent ensemble le lourd tambour. Quel mot convient ?",
        "correctAnswer": "Ndawonye",
        "options": [
          "Ndawonye",
          "Ngokushesha",
          "Kude",
          "Kusasa"
        ]
      },
      {
        "id": "zu-k2c6-q18",
        "type": "multiple-choice",
        "question": "What does \"Umuntu\" mean?",
        "questionFr": "Que veut dire « Umuntu » ?",
        "correctAnswer": "Person",
        "options": [
          "Proverb",
          "Humanity, kindness to others",
          "Listen",
          "Person"
        ],
        "correctAnswerFr": "Personne",
        "optionsFr": [
          "Proverbe",
          "Humanité, bonté envers les autres",
          "Écoute",
          "Personne"
        ],
        "explain": "\"Umuntu\" = Person.",
        "explainFr": "« Umuntu » = Personne."
      },
      {
        "id": "zu-k2c6-q19",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Masisizane! Thatha ubhasikidi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Masisizane! Thatha ubhasikidi. »",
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
          "line": "Masisizane! Thatha ubhasikidi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2c6-q20",
        "type": "multiple-choice",
        "question": "What does \"Izandla\" mean?",
        "questionFr": "Que veut dire « Izandla » ?",
        "correctAnswer": "Hands",
        "options": [
          "Together",
          "Hands",
          "Wash each other",
          "Help"
        ],
        "correctAnswerFr": "Mains",
        "optionsFr": [
          "Ensemble",
          "Mains",
          "Se lavent l'une l'autre",
          "Aider"
        ],
        "explain": "\"Izandla\" = Hands.",
        "explainFr": "« Izandla » = Mains."
      }
    ]
  },
  {
    "id": "zu-k2c-7",
    "stageId": "zulu-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Isivivinyo sezaga: the proverb test",
    "titleFr": "Isivivinyo sezaga : l'épreuve des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k2c7-q1",
        "type": "multiple-choice",
        "question": "The proverb test. Nomsa helps an old woman carry water home. Which proverb?",
        "questionFr": "L'épreuve des proverbes. Nomsa aide une vieille dame à porter l'eau. Quel proverbe ?",
        "correctAnswer": "Umuntu ngumuntu ngabantu",
        "options": [
          "Umuntu ngumuntu ngabantu",
          "Isalakutshelwa sibona ngomopho",
          "Kancane kancane kuyahanjwa",
          "Indlela ibuzwa kwabaphambili"
        ],
        "talk": {
          "who": "elder",
          "line": "Sho isaga, mntanami.",
          "reply": "Kuhle!"
        }
      },
      {
        "id": "zu-k2c7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Patience\" in Zulu?",
        "questionFr": "Comment dit-on « Patience » en zoulou ?",
        "correctAnswer": "Ukubekezela",
        "options": [
          "Kancane kancane",
          "Ngokushesha",
          "Buza",
          "Ukubekezela"
        ],
        "explain": "\"Ukubekezela\" = Patience.",
        "explainFr": "« Ukubekezela » = Patience."
      },
      {
        "id": "zu-k2c7-m2",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Isivakashi sifikile. Letha isitsha.\"",
        "questionFr": "Fais ce que dit Nomsa : « Isivakashi sifikile. Letha isitsha. »",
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
        "explain": "A visitor: bring the dish.",
        "explainFr": "Un visiteur : apporte le plat.",
        "act": {
          "scene": "obi",
          "line": "Isivakashi sifikile. Letha isitsha.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2c7-m3",
        "type": "type-answer",
        "question": "Type \"Together\" in Zulu",
        "questionFr": "Écris « Ensemble » en zoulou",
        "correctAnswer": "Ndawonye",
        "explain": "\"Ndawonye\" = Together.",
        "explainFr": "« Ndawonye » = Ensemble."
      },
      {
        "id": "zu-k2c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Humanity, kindness to others\" in Zulu?",
        "questionFr": "Comment dit-on « Humanité, bonté envers les autres » en zoulou ?",
        "correctAnswer": "Ubuntu",
        "options": [
          "Ubuntu",
          "Ukuhlakanipha",
          "Incazelo",
          "Lalela"
        ],
        "explain": "\"Ubuntu\" = being human through caring for others.",
        "explainFr": "« Ubuntu » = être humain en prenant soin des autres."
      },
      {
        "id": "zu-k2c7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Ask\" in Zulu?",
        "questionFr": "Comment dit-on « Demander » en zoulou ?",
        "correctAnswer": "Buza",
        "options": [
          "Ukubekezela",
          "Ngokushesha",
          "Buza",
          "Indlela"
        ],
        "explain": "\"Buza\" = Ask.",
        "explainFr": "« Buza » = Demander."
      },
      {
        "id": "zu-k2c7-m6",
        "type": "type-answer",
        "question": "Type \"Patience\" in Zulu",
        "questionFr": "Écris « Patience » en zoulou",
        "correctAnswer": "Ukubekezela",
        "explain": "\"Ukubekezela\" = Patience.",
        "explainFr": "« Ukubekezela » = Patience."
      },
      {
        "id": "zu-k2c7-m7",
        "type": "multiple-choice",
        "question": "\"Akukho qili lazikhotha emhlane.\" What does it mean?",
        "questionFr": "« Akukho qili lazikhotha emhlane. » Que veut-il dire ?",
        "correctAnswer": "Even clever people need help",
        "options": [
          "Even clever people need help",
          "Never lick a plate",
          "Clever people are rude",
          "Your back hurts"
        ],
        "correctAnswerFr": "Même les malins ont besoin d'aide",
        "optionsFr": [
          "Même les malins ont besoin d'aide",
          "Ne lèche jamais une assiette",
          "Les malins sont impolis",
          "Tu as mal au dos"
        ],
        "explain": "\"No clever one ever licked his own back\": however clever you are, some things need another person.",
        "explainFr": "« Aucun malin ne s'est léché le dos » : si malin qu'on soit, on a besoin des autres."
      },
      {
        "id": "zu-k2c7-m8",
        "type": "multiple-choice",
        "question": "Nomsa waits for the pot to boil and does not lift the lid. What does she have?",
        "questionFr": "Nomsa attend que la marmite bouille sans lever le couvercle. Qu'a-t-elle ?",
        "correctAnswer": "Ukubekezela",
        "options": [
          "Ukubekezela",
          "Ngokushesha",
          "Imvula",
          "Isigubhu"
        ],
        "explain": "\"Ukubekezela\" = patience.",
        "explainFr": "« Ukubekezela » = la patience."
      },
      {
        "id": "zu-k2c7-m9",
        "type": "type-answer",
        "question": "Type \"Hands\" in Zulu",
        "questionFr": "Écris « Mains » en zoulou",
        "correctAnswer": "Izandla",
        "explain": "\"Izandla\" = Hands.",
        "explainFr": "« Izandla » = Mains."
      },
      {
        "id": "zu-k2c7-m10",
        "type": "multiple-choice",
        "question": "What does \"Hlonipha abadala\" mean?",
        "questionFr": "Que veut dire « Hlonipha abadala » ?",
        "correctAnswer": "Respect the elders",
        "options": [
          "Advice",
          "Sees by the blood (learns the hard way)",
          "Elders, older people",
          "Respect the elders"
        ],
        "correctAnswerFr": "Respecte les anciens",
        "optionsFr": [
          "Conseil",
          "Voit par le sang (apprend à ses dépens)",
          "Les anciens",
          "Respecte les anciens"
        ],
        "explain": "\"Hlonipha abadala\" = Respect the elders.",
        "explainFr": "« Hlonipha abadala » = Respecte les anciens."
      },
      {
        "id": "zu-k2c7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Listen\" in Zulu?",
        "questionFr": "Comment dit-on « Écoute » en zoulou ?",
        "correctAnswer": "Lalela",
        "options": [
          "Lalela",
          "Abantu",
          "Incazelo",
          "Umuntu"
        ],
        "explain": "\"Lalela\" = Listen.",
        "explainFr": "« Lalela » = Écoute."
      },
      {
        "id": "zu-k2c7-m12",
        "type": "multiple-choice",
        "question": "What does \"Siza\" mean?",
        "questionFr": "Que veut dire « Siza » ?",
        "correctAnswer": "Help",
        "options": [
          "Back (of the body)",
          "Strength, power",
          "Together",
          "Help"
        ],
        "correctAnswerFr": "Aider",
        "optionsFr": [
          "Dos",
          "Force",
          "Ensemble",
          "Aider"
        ],
        "explain": "\"Siza\" = Help.",
        "explainFr": "« Siza » = Aider."
      },
      {
        "id": "zu-k2c7-m13",
        "type": "multiple-choice",
        "question": "What does \"Lalela\" mean?",
        "questionFr": "Que veut dire « Lalela » ?",
        "correctAnswer": "Listen",
        "options": [
          "Proverb",
          "Listen",
          "Meaning",
          "Wisdom"
        ],
        "correctAnswerFr": "Écoute",
        "optionsFr": [
          "Proverbe",
          "Écoute",
          "Sens",
          "Sagesse"
        ],
        "explain": "\"Lalela\" = Listen.",
        "explainFr": "« Lalela » = Écoute."
      },
      {
        "id": "zu-k2c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Person\" in Zulu?",
        "questionFr": "Comment dit-on « Personne » en zoulou ?",
        "correctAnswer": "Umuntu",
        "options": [
          "Isaga",
          "Umuntu",
          "Abantu",
          "Incazelo"
        ],
        "explain": "\"Umuntu\" = Person.",
        "explainFr": "« Umuntu » = Personne."
      },
      {
        "id": "zu-k2c7-m15",
        "type": "multiple-choice",
        "question": "Sipho greets the elder with Sanibonani and takes the cup with both hands. What is he showing?",
        "questionFr": "Sipho salue l'ancien avec Sanibonani et prend la tasse à deux mains. Que montre-t-il ?",
        "correctAnswer": "Inhlonipho",
        "options": [
          "Inhlonipho",
          "Ngokushesha",
          "Imvula",
          "Itiye"
        ],
        "explain": "\"Inhlonipho\" = respect.",
        "explainFr": "« Inhlonipho » = respect."
      },
      {
        "id": "zu-k2c7-m16",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Masisizane! Thatha ubhasikidi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Masisizane! Thatha ubhasikidi. »",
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
          "line": "Masisizane! Thatha ubhasikidi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k2c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"One who will not be told\" in Zulu?",
        "questionFr": "Comment dit-on « Celui qui refuse les conseils » en zoulou ?",
        "correctAnswer": "Isalakutshelwa",
        "options": [
          "Isalakutshelwa",
          "Hlonipha abadala",
          "Ukulalela",
          "Sibona ngomopho"
        ],
        "explain": "\"Isalakutshelwa\" = One who will not be told.",
        "explainFr": "« Isalakutshelwa » = Celui qui refuse les conseils."
      },
      {
        "id": "zu-k2c7-m18",
        "type": "multiple-choice",
        "question": "What does \"Iseluleko\" mean?",
        "questionFr": "Que veut dire « Iseluleko » ?",
        "correctAnswer": "Advice",
        "options": [
          "Sees by the blood (learns the hard way)",
          "Respect the elders",
          "Advice",
          "One who will not be told"
        ],
        "correctAnswerFr": "Conseil",
        "optionsFr": [
          "Voit par le sang (apprend à ses dépens)",
          "Respecte les anciens",
          "Conseil",
          "Celui qui refuse les conseils"
        ],
        "explain": "\"Iseluleko\" = Advice.",
        "explainFr": "« Iseluleko » = Conseil."
      },
      {
        "id": "zu-k2c7-q20",
        "type": "multiple-choice",
        "question": "Mkhulu: \"Unokuhlakanipha!\" What do you have?",
        "questionFr": "Mkhulu : « Unokuhlakanipha ! » Qu'as-tu ?",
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
          "line": "Unokuhlakanipha, mntanami!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-2
  // >>> stage-3 (art/lessons/zulu_stage3.py)
  {
    "id": "zu-k3a-1",
    "stageId": "zulu-stage-3",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Esikoleni: at school",
    "titleFr": "Esikoleni : à l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3a1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sukumani!\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sukumani! »",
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
        "explain": "Class starts: \"Sukumani!\" = stand up (to the whole class: -ni). Tap yourself.",
        "explainFr": "La classe commence : « Sukumani ! » = levez-vous (à toute la classe : -ni). Touche-toi.",
        "act": {
          "scene": "school",
          "line": "Sukumani!"
        }
      },
      {
        "id": "zu-k3a1-q2",
        "type": "multiple-choice",
        "question": "What does \"Uthisha\" mean?",
        "questionFr": "Que veut dire « Uthisha » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Chalk",
          "Teacher",
          "Board",
          "Bag"
        ],
        "correctAnswerFr": "Enseignant(e)",
        "optionsFr": [
          "Craie",
          "Enseignant(e)",
          "Tableau",
          "Sac"
        ],
        "explain": "\"Uthisha\" = teacher. Pupils call them \"Thisha\".",
        "explainFr": "« Uthisha » = enseignant. Les élèves disent « Thisha »."
      },
      {
        "id": "zu-k3a1-q3",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Sawubona, Thisha",
        "options": [
          "Sawubona, Thisha",
          "Lala kahle",
          "Hamba kahle",
          "Cha"
        ],
        "explain": "The whole class greets together: \"Sawubona, Thisha!\" The teacher answers \"Sanibonani, bafundi!\"",
        "explainFr": "Toute la classe salue : « Sawubona, Thisha ! » L'enseignant répond « Sanibonani, bafundi ! »"
      },
      {
        "id": "zu-k3a1-q4",
        "type": "multiple-choice",
        "question": "What does \"Umfundi\" mean?",
        "questionFr": "Que veut dire « Umfundi » ?",
        "correctAnswer": "Student",
        "options": [
          "Teacher",
          "Bag",
          "Classroom",
          "Student"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Enseignant(e)",
          "Sac",
          "Salle de classe",
          "Élève"
        ],
        "explain": "\"Umfundi\" = student: from funda = learn, read.",
        "explainFr": "« Umfundi » = élève : de funda = apprendre, lire."
      },
      {
        "id": "zu-k3a1-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Hlalani phansi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Hlalani phansi. »",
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
        "explain": "\"Hlalani phansi\" = sit down (all of you). Tap your bench.",
        "explainFr": "« Hlalani phansi » = asseyez-vous. Touche ton banc.",
        "act": {
          "scene": "school",
          "line": "Hlalani phansi.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "zu-k3a1-q6",
        "type": "multiple-choice",
        "question": "What does \"Isikhwama\" mean?",
        "questionFr": "Que veut dire « Isikhwama » ?",
        "correctAnswer": "Bag",
        "options": [
          "Chalk",
          "Student",
          "Board",
          "Bag"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Craie",
          "Élève",
          "Tableau",
          "Sac"
        ],
        "explain": "\"Isikhwama\" = Bag.",
        "explainFr": "« Isikhwama » = Sac."
      },
      {
        "id": "zu-k3a1-q7",
        "type": "multiple-choice",
        "question": "What does \"Ibhodi\" mean?",
        "questionFr": "Que veut dire « Ibhodi » ?",
        "correctAnswer": "Board",
        "options": [
          "Board",
          "Teacher",
          "Student",
          "Classroom"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "Tableau",
          "Enseignant(e)",
          "Élève",
          "Salle de classe"
        ],
        "explain": "\"Ibhodi\" = Board.",
        "explainFr": "« Ibhodi » = Tableau."
      },
      {
        "id": "zu-k3a1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Thatha isikhwama sakho.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Thatha isikhwama sakho. »",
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
        "explain": "\"Thatha\" = take, \"isikhwama sakho\" = your bag.",
        "explainFr": "« Thatha » = prends, « isikhwama sakho » = ton sac.",
        "act": {
          "scene": "school",
          "line": "Thatha isikhwama sakho."
        }
      },
      {
        "id": "zu-k3a1-q9",
        "type": "multiple-choice",
        "question": "What does \"Incwadi\" mean?",
        "questionFr": "Que veut dire « Incwadi » ?",
        "correctAnswer": "Book, letter",
        "options": [
          "Student",
          "Bag",
          "Teacher",
          "Book, letter"
        ],
        "correctAnswerFr": "Livre, lettre",
        "optionsFr": [
          "Élève",
          "Sac",
          "Enseignant(e)",
          "Livre, lettre"
        ],
        "explain": "\"Incwadi\" = a book, and also a letter you send.",
        "explainFr": "« Incwadi » = un livre, et aussi une lettre."
      },
      {
        "id": "zu-k3a1-q10",
        "type": "multiple-choice",
        "question": "What does \"Ishoki\" mean?",
        "questionFr": "Que veut dire « Ishoki » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Bag",
          "Chalk",
          "Student",
          "Board"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Sac",
          "Craie",
          "Élève",
          "Tableau"
        ],
        "explain": "\"Ishoki\" = Chalk.",
        "explainFr": "« Ishoki » = Craie."
      },
      {
        "id": "zu-k3a1-q11",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Khomba ibhodi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Khomba ibhodi. »",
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
        "explain": "\"Khomba\" = point at.",
        "explainFr": "« Khomba » = montre du doigt.",
        "act": {
          "scene": "school",
          "line": "Khomba ibhodi."
        }
      },
      {
        "id": "zu-k3a1-q12",
        "type": "multiple-choice",
        "question": "What does \"Ikilasi\" mean?",
        "questionFr": "Que veut dire « Ikilasi » ?",
        "correctAnswer": "Classroom",
        "options": [
          "Board",
          "Bag",
          "Classroom",
          "Student"
        ],
        "correctAnswerFr": "Salle de classe",
        "optionsFr": [
          "Tableau",
          "Sac",
          "Salle de classe",
          "Élève"
        ],
        "explain": "\"Ikilasi\" = Classroom.",
        "explainFr": "« Ikilasi » = Salle de classe."
      },
      {
        "id": "zu-k3a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Zulu?",
        "questionFr": "Comment dit-on « Élève » en zoulou ?",
        "correctAnswer": "Umfundi",
        "options": [
          "Umfundi",
          "Uthisha",
          "Ibhodi",
          "Incwadi"
        ],
        "explain": "\"Umfundi\" = student: from funda = learn, read.",
        "explainFr": "« Umfundi » = élève : de funda = apprendre, lire."
      },
      {
        "id": "zu-k3a1-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sula ibhodi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sula ibhodi. »",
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
        "explain": "\"Sula\" = wipe. Fetch the duster from the table.",
        "explainFr": "« Sula » = efface. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Sula ibhodi."
        }
      },
      {
        "id": "zu-k3a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Zulu?",
        "questionFr": "Comment dit-on « Sac » en zoulou ?",
        "correctAnswer": "Isikhwama",
        "options": [
          "Isikhwama",
          "Ibhodi",
          "Uthisha",
          "Incwadi"
        ],
        "explain": "\"Isikhwama\" = Bag.",
        "explainFr": "« Isikhwama » = Sac."
      },
      {
        "id": "zu-k3a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Zulu?",
        "questionFr": "Comment dit-on « Enseignant(e) » en zoulou ?",
        "correctAnswer": "Uthisha",
        "options": [
          "Ikilasi",
          "Uthisha",
          "Ibhodi",
          "Incwadi"
        ],
        "explain": "\"Uthisha\" = teacher. Pupils call them \"Thisha\".",
        "explainFr": "« Uthisha » = enseignant. Les élèves disent « Thisha »."
      },
      {
        "id": "zu-k3a1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bhala igama lakho ebhodini.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bhala igama lakho ebhodini. »",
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
        "explain": "\"Bhala\" = write, \"igama lakho\" = your name, \"ebhodini\" = on the board.",
        "explainFr": "« Bhala » = écris, « igama lakho » = ton nom, « ebhodini » = au tableau.",
        "act": {
          "scene": "school",
          "line": "Bhala igama lakho ebhodini.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "zu-k3a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Board\" in Zulu?",
        "questionFr": "Comment dit-on « Tableau » en zoulou ?",
        "correctAnswer": "Ibhodi",
        "options": [
          "Umfundi",
          "Ishoki",
          "Ibhodi",
          "Uthisha"
        ],
        "explain": "\"Ibhodi\" = Board.",
        "explainFr": "« Ibhodi » = Tableau."
      },
      {
        "id": "zu-k3a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Book, letter\" in Zulu?",
        "questionFr": "Comment dit-on « Livre, lettre » en zoulou ?",
        "correctAnswer": "Incwadi",
        "options": [
          "Ibhodi",
          "Incwadi",
          "Uthisha",
          "Isikhwama"
        ],
        "explain": "\"Incwadi\" = a book, and also a letter you send.",
        "explainFr": "« Incwadi » = un livre, et aussi une lettre."
      },
      {
        "id": "zu-k3a1-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vula incwadi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vula incwadi. »",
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
        "explain": "\"Vula\" = open (like the door at home).",
        "explainFr": "« Vula » = ouvre (comme la porte à la maison).",
        "act": {
          "scene": "school",
          "line": "Vula incwadi."
        }
      }
    ]
  },
  {
    "id": "zu-k3a-2",
    "stageId": "zulu-stage-3",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Isitolo sokudla: at the food stall",
    "titleFr": "Isitolo sokudla : à l'étal",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3a2-q1",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Ngicela umbila.\"",
        "questionFr": "Fais ce que demande Nomsa : « Ngicela umbila. »",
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
        "explain": "\"Ngicela umbila\" = may I have corn.",
        "explainFr": "« Ngicela umbila » = puis-je avoir du maïs.",
        "act": {
          "scene": "food",
          "line": "Ngicela umbila.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k3a2-q2",
        "type": "multiple-choice",
        "question": "What does \"Umbila\" mean?",
        "questionFr": "Que veut dire « Umbila » ?",
        "correctAnswer": "Corn, mealies",
        "options": [
          "Pepper",
          "Shop, stall",
          "How much?",
          "Corn, mealies"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Piment",
          "Boutique, étal",
          "Combien ?",
          "Maïs"
        ],
        "explain": "\"Umbila\" = maize: roasted mealies are a street snack.",
        "explainFr": "« Umbila » = maïs : le maïs grillé est un en-cas de rue."
      },
      {
        "id": "zu-k3a2-q3",
        "type": "multiple-choice",
        "question": "What does \"Upelepele\" mean?",
        "questionFr": "Que veut dire « Upelepele » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Banana, plantain",
          "Pepper",
          "Shop, stall",
          "Food; to eat"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Banane, plantain",
          "Piment",
          "Boutique, étal",
          "Nourriture ; manger"
        ],
        "explain": "\"Upelepele\" = Pepper.",
        "explainFr": "« Upelepele » = Piment."
      },
      {
        "id": "zu-k3a2-q4",
        "type": "multiple-choice",
        "question": "Do what Sipho asks: \"Nginike upelepele.\"",
        "questionFr": "Fais ce que demande Sipho : « Nginike upelepele. »",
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
        "explain": "\"Upelepele\" = pepper.",
        "explainFr": "« Upelepele » = piment.",
        "act": {
          "scene": "food",
          "line": "Nginike upelepele.",
          "npc": "ugo"
        }
      },
      {
        "id": "zu-k3a2-q5",
        "type": "multiple-choice",
        "question": "What does \"Ubhanana\" mean?",
        "questionFr": "Que veut dire « Ubhanana » ?",
        "correctAnswer": "Banana, plantain",
        "options": [
          "Pepper",
          "Banana, plantain",
          "Money",
          "Food; to eat"
        ],
        "correctAnswerFr": "Banane, plantain",
        "optionsFr": [
          "Piment",
          "Banane, plantain",
          "Argent",
          "Nourriture ; manger"
        ],
        "explain": "\"Ubhanana\" = Banana, plantain.",
        "explainFr": "« Ubhanana » = Banane, plantain."
      },
      {
        "id": "zu-k3a2-q6",
        "type": "multiple-choice",
        "question": "What does \"Imali\" mean?",
        "questionFr": "Que veut dire « Imali » ?",
        "correctAnswer": "Money",
        "options": [
          "Pepper",
          "How much?",
          "Food; to eat",
          "Money"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Piment",
          "Combien ?",
          "Nourriture ; manger",
          "Argent"
        ],
        "explain": "\"Imali\" = Money.",
        "explainFr": "« Imali » = Argent."
      },
      {
        "id": "zu-k3a2-q7",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu asks: \"Ngifuna ubhanana, ngicela.\"",
        "questionFr": "Fais ce que demande Mkhulu Ndlovu : « Ngifuna ubhanana, ngicela. »",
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
        "explain": "\"Ngifuna\" = I want, \"ubhanana\" = banana, plantain.",
        "explainFr": "« Ngifuna » = je veux, « ubhanana » = banane.",
        "act": {
          "scene": "food",
          "line": "Ngifuna ubhanana, ngicela.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k3a2-q8",
        "type": "multiple-choice",
        "question": "What does \"Ukudla\" mean?",
        "questionFr": "Que veut dire « Ukudla » ?",
        "correctAnswer": "Food; to eat",
        "options": [
          "Food; to eat",
          "Banana, plantain",
          "Pepper",
          "Corn, mealies"
        ],
        "correctAnswerFr": "Nourriture ; manger",
        "optionsFr": [
          "Nourriture ; manger",
          "Banane, plantain",
          "Piment",
          "Maïs"
        ],
        "explain": "\"Ukudla\" = food, and also \"to eat\".",
        "explainFr": "« Ukudla » = nourriture, et aussi « manger »."
      },
      {
        "id": "zu-k3a2-q9",
        "type": "multiple-choice",
        "question": "What does \"Malini?\" mean?",
        "questionFr": "Que veut dire « Malini? » ?",
        "correctAnswer": "How much?",
        "options": [
          "How much?",
          "Corn, mealies",
          "Shop, stall",
          "Food; to eat"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Combien ?",
          "Maïs",
          "Boutique, étal",
          "Nourriture ; manger"
        ],
        "explain": "\"Malini?\" = how much money?",
        "explainFr": "« Malini ? » = combien d'argent ?"
      },
      {
        "id": "zu-k3a2-q10",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Thatha imali.\"",
        "questionFr": "Fais ce que demande Nomsa : « Thatha imali. »",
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
        "explain": "\"Thatha imali\" = take the money.",
        "explainFr": "« Thatha imali » = prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Thatha imali.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "zu-k3a2-q11",
        "type": "multiple-choice",
        "question": "What does \"Isitolo\" mean?",
        "questionFr": "Que veut dire « Isitolo » ?",
        "correctAnswer": "Shop, stall",
        "options": [
          "Shop, stall",
          "Banana, plantain",
          "Food; to eat",
          "Corn, mealies"
        ],
        "correctAnswerFr": "Boutique, étal",
        "optionsFr": [
          "Boutique, étal",
          "Banane, plantain",
          "Nourriture ; manger",
          "Maïs"
        ],
        "explain": "\"Isitolo\" = Shop, stall.",
        "explainFr": "« Isitolo » = Boutique, étal."
      },
      {
        "id": "zu-k3a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Pepper\" in Zulu?",
        "questionFr": "Comment dit-on « Piment » en zoulou ?",
        "correctAnswer": "Upelepele",
        "options": [
          "Malini?",
          "Umbila",
          "Upelepele",
          "Imali"
        ],
        "explain": "\"Upelepele\" = Pepper.",
        "explainFr": "« Upelepele » = Piment."
      },
      {
        "id": "zu-k3a2-q13",
        "type": "multiple-choice",
        "question": "Do what Mkhulu Ndlovu asks: \"Nginike idumbe, mntanami.\"",
        "questionFr": "Fais ce que demande Mkhulu Ndlovu : « Nginike idumbe, mntanami. »",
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
        "explain": "\"Idumbe\" = taro root (the big root on the stall).",
        "explainFr": "« Idumbe » = taro.",
        "act": {
          "scene": "food",
          "line": "Nginike idumbe, mntanami.",
          "npc": "elder"
        }
      },
      {
        "id": "zu-k3a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Food; to eat\" in Zulu?",
        "questionFr": "Comment dit-on « Nourriture ; manger » en zoulou ?",
        "correctAnswer": "Ukudla",
        "options": [
          "Imali",
          "Malini?",
          "Ubhanana",
          "Ukudla"
        ],
        "explain": "\"Ukudla\" = food, and also \"to eat\".",
        "explainFr": "« Ukudla » = nourriture, et aussi « manger »."
      },
      {
        "id": "zu-k3a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Banana, plantain\" in Zulu?",
        "questionFr": "Comment dit-on « Banane, plantain » en zoulou ?",
        "correctAnswer": "Ubhanana",
        "options": [
          "Imali",
          "Umbila",
          "Ubhanana",
          "Malini?"
        ],
        "explain": "\"Ubhanana\" = Banana, plantain.",
        "explainFr": "« Ubhanana » = Banane, plantain."
      },
      {
        "id": "zu-k3a2-q16",
        "type": "multiple-choice",
        "question": "A customer asks \"Malini?\" What does she want to know?",
        "questionFr": "Une cliente demande « Malini ? » Que veut-elle savoir ?",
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
        "explain": "\"Malini?\" = how much? The answer is in rand: \"Amarandi amahlanu\" = five rand.",
        "explainFr": "« Malini ? » = combien ? On répond en rands : « Amarandi amahlanu » = cinq rands.",
        "talk": {
          "who": "ada",
          "line": "Malini?",
          "reply": "Amarandi amahlanu!"
        }
      },
      {
        "id": "zu-k3a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Zulu?",
        "questionFr": "Comment dit-on « Argent » en zoulou ?",
        "correctAnswer": "Imali",
        "options": [
          "Malini?",
          "Imali",
          "Ubhanana",
          "Isitolo"
        ],
        "explain": "\"Imali\" = Money.",
        "explainFr": "« Imali » = Argent."
      },
      {
        "id": "zu-k3a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, mealies\" in Zulu?",
        "questionFr": "Comment dit-on « Maïs » en zoulou ?",
        "correctAnswer": "Umbila",
        "options": [
          "Isitolo",
          "Imali",
          "Ukudla",
          "Umbila"
        ],
        "explain": "\"Umbila\" = maize: roasted mealies are a street snack.",
        "explainFr": "« Umbila » = maïs : le maïs grillé est un en-cas de rue."
      },
      {
        "id": "zu-k3a2-q19",
        "type": "multiple-choice",
        "question": "Do what Sipho asks: \"Ngiyabonga! Thatha imali.\"",
        "questionFr": "Fais ce que demande Sipho : « Ngiyabonga! Thatha imali. »",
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
          "line": "Ngiyabonga! Thatha imali.",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "zu-k3a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"How much?\" in Zulu?",
        "questionFr": "Comment dit-on « Combien ? » en zoulou ?",
        "correctAnswer": "Malini?",
        "options": [
          "Ukudla",
          "Malini?",
          "Isitolo",
          "Imali"
        ],
        "explain": "\"Malini?\" = how much money?",
        "explainFr": "« Malini ? » = combien d'argent ?"
      }
    ]
  },
  {
    "id": "zu-k3a-3",
    "stageId": "zulu-stage-3",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Ekhishini: in the kitchen",
    "titleFr": "Ekhishini : à la cuisine",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3a3-q1",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Letha izinkuni zomlilo.\"",
        "questionFr": "Fais ce que demande Nomsa : « Letha izinkuni zomlilo. »",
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
        "explain": "\"Letha izinkuni\" = bring firewood, \"zomlilo\" = for the fire.",
        "explainFr": "« Letha izinkuni » = apporte du bois, « zomlilo » = pour le feu.",
        "act": {
          "scene": "kitchen",
          "line": "Letha izinkuni zomlilo.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k3a3-q2",
        "type": "multiple-choice",
        "question": "What does \"Ikhishi\" mean?",
        "questionFr": "Que veut dire « Ikhishi » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Kitchen",
          "It is cooked",
          "Cooking pot",
          "Firewood"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Cuisine",
          "C'est cuit",
          "Marmite",
          "Bois de chauffe"
        ],
        "explain": "\"Ikhishi\" = Kitchen.",
        "explainFr": "« Ikhishi » = Cuisine."
      },
      {
        "id": "zu-k3a3-q3",
        "type": "multiple-choice",
        "question": "What does \"Izinkuni\" mean?",
        "questionFr": "Que veut dire « Izinkuni » ?",
        "correctAnswer": "Firewood",
        "options": [
          "Firewood",
          "Kitchen",
          "It is cooked",
          "Salt"
        ],
        "correctAnswerFr": "Bois de chauffe",
        "optionsFr": [
          "Bois de chauffe",
          "Cuisine",
          "C'est cuit",
          "Sel"
        ],
        "explain": "\"Izinkuni\" = Firewood.",
        "explainFr": "« Izinkuni » = Bois de chauffe."
      },
      {
        "id": "zu-k3a3-q4",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Letha usawoti.\"",
        "questionFr": "Fais ce que demande Nomsa : « Letha usawoti. »",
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
        "explain": "\"Usawoti\" = salt.",
        "explainFr": "« Usawoti » = sel.",
        "act": {
          "scene": "kitchen",
          "line": "Letha usawoti.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k3a3-q5",
        "type": "multiple-choice",
        "question": "What does \"Usawoti\" mean?",
        "questionFr": "Que veut dire « Usawoti » ?",
        "correctAnswer": "Salt",
        "options": [
          "Stew",
          "It is cooked",
          "Salt",
          "Kitchen"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Ragoût",
          "C'est cuit",
          "Sel",
          "Cuisine"
        ],
        "explain": "\"Usawoti\" = Salt.",
        "explainFr": "« Usawoti » = Sel."
      },
      {
        "id": "zu-k3a3-q6",
        "type": "multiple-choice",
        "question": "What does \"Ipuleti\" mean?",
        "questionFr": "Que veut dire « Ipuleti » ?",
        "correctAnswer": "Plate",
        "options": [
          "Kitchen",
          "Salt",
          "Plate",
          "Stew"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Cuisine",
          "Sel",
          "Assiette",
          "Ragoût"
        ],
        "explain": "\"Ipuleti\" = plate; many: \"amapuleti\".",
        "explainFr": "« Ipuleti » = assiette ; plusieurs : « amapuleti »."
      },
      {
        "id": "zu-k3a3-q7",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Letha upelepele.\"",
        "questionFr": "Fais ce que demande Nomsa : « Letha upelepele. »",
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
        "explain": "\"Upelepele\" = pepper: for the stew.",
        "explainFr": "« Upelepele » = piment : pour le ragoût.",
        "act": {
          "scene": "kitchen",
          "line": "Letha upelepele.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k3a3-q8",
        "type": "multiple-choice",
        "question": "What does \"Ibhodwe\" mean?",
        "questionFr": "Que veut dire « Ibhodwe » ?",
        "correctAnswer": "Cooking pot",
        "options": [
          "Cooking pot",
          "Firewood",
          "Plate",
          "Stew"
        ],
        "correctAnswerFr": "Marmite",
        "optionsFr": [
          "Marmite",
          "Bois de chauffe",
          "Assiette",
          "Ragoût"
        ],
        "explain": "\"Ibhodwe\" = Cooking pot.",
        "explainFr": "« Ibhodwe » = Marmite."
      },
      {
        "id": "zu-k3a3-q9",
        "type": "multiple-choice",
        "question": "What does \"Kuvuthiwe\" mean?",
        "questionFr": "Que veut dire « Kuvuthiwe » ?",
        "correctAnswer": "It is cooked",
        "options": [
          "Kitchen",
          "Firewood",
          "Salt",
          "It is cooked"
        ],
        "correctAnswerFr": "C'est cuit",
        "optionsFr": [
          "Cuisine",
          "Bois de chauffe",
          "Sel",
          "C'est cuit"
        ],
        "explain": "\"Kuvuthiwe\" = It is cooked.",
        "explainFr": "« Kuvuthiwe » = C'est cuit."
      },
      {
        "id": "zu-k3a3-q10",
        "type": "multiple-choice",
        "question": "Do what Sipho asks: \"Letha amanzi.\"",
        "questionFr": "Fais ce que demande Sipho : « Letha amanzi. »",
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
        "explain": "\"Amanzi\" = water.",
        "explainFr": "« Amanzi » = eau.",
        "act": {
          "scene": "kitchen",
          "line": "Letha amanzi.",
          "npc": "ugo"
        }
      },
      {
        "id": "zu-k3a3-q11",
        "type": "multiple-choice",
        "question": "What does \"Isitshulu\" mean?",
        "questionFr": "Que veut dire « Isitshulu » ?",
        "correctAnswer": "Stew",
        "options": [
          "It is cooked",
          "Kitchen",
          "Firewood",
          "Stew"
        ],
        "correctAnswerFr": "Ragoût",
        "optionsFr": [
          "C'est cuit",
          "Cuisine",
          "Bois de chauffe",
          "Ragoût"
        ],
        "explain": "\"Isitshulu\" = stew, served with uphuthu (crumbly maize porridge).",
        "explainFr": "« Isitshulu » = ragoût, servi avec l'uphuthu (bouillie de maïs émiettée)."
      },
      {
        "id": "zu-k3a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Zulu?",
        "questionFr": "Comment dit-on « Bois de chauffe » en zoulou ?",
        "correctAnswer": "Izinkuni",
        "options": [
          "Usawoti",
          "Isitshulu",
          "Ikhishi",
          "Izinkuni"
        ],
        "explain": "\"Izinkuni\" = Firewood.",
        "explainFr": "« Izinkuni » = Bois de chauffe."
      },
      {
        "id": "zu-k3a3-q13",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Letha amapuleti.\"",
        "questionFr": "Fais ce que demande Nomsa : « Letha amapuleti. »",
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
        "explain": "\"Amapuleti\" = plates.",
        "explainFr": "« Amapuleti » = assiettes.",
        "act": {
          "scene": "kitchen",
          "line": "Letha amapuleti.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k3a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Zulu?",
        "questionFr": "Comment dit-on « Cuisine » en zoulou ?",
        "correctAnswer": "Ikhishi",
        "options": [
          "Ikhishi",
          "Izinkuni",
          "Usawoti",
          "Ipuleti"
        ],
        "explain": "\"Ikhishi\" = Kitchen.",
        "explainFr": "« Ikhishi » = Cuisine."
      },
      {
        "id": "zu-k3a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"It is cooked\" in Zulu?",
        "questionFr": "Comment dit-on « C'est cuit » en zoulou ?",
        "correctAnswer": "Kuvuthiwe",
        "options": [
          "Ikhishi",
          "Isitshulu",
          "Kuvuthiwe",
          "Ibhodwe"
        ],
        "explain": "\"Kuvuthiwe\" = It is cooked.",
        "explainFr": "« Kuvuthiwe » = C'est cuit."
      },
      {
        "id": "zu-k3a3-q16",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Ukudla kuvuthiwe. Kulethe.\"",
        "questionFr": "Fais ce que demande Nomsa : « Ukudla kuvuthiwe. Kulethe. »",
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
        "explain": "\"Kuvuthiwe\" = it is cooked; \"kulethe\" = bring it.",
        "explainFr": "« Kuvuthiwe » = c'est cuit ; « kulethe » = apporte-le.",
        "act": {
          "scene": "kitchen",
          "line": "Ukudla kuvuthiwe. Kulethe.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k3a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Cooking pot\" in Zulu?",
        "questionFr": "Comment dit-on « Marmite » en zoulou ?",
        "correctAnswer": "Ibhodwe",
        "options": [
          "Isitshulu",
          "Kuvuthiwe",
          "Ipuleti",
          "Ibhodwe"
        ],
        "explain": "\"Ibhodwe\" = Cooking pot.",
        "explainFr": "« Ibhodwe » = Marmite."
      },
      {
        "id": "zu-k3a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Zulu?",
        "questionFr": "Comment dit-on « Sel » en zoulou ?",
        "correctAnswer": "Usawoti",
        "options": [
          "Ipuleti",
          "Usawoti",
          "Kuvuthiwe",
          "Ibhodwe"
        ],
        "explain": "\"Usawoti\" = Salt.",
        "explainFr": "« Usawoti » = Sel."
      },
      {
        "id": "zu-k3a3-q19",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Woza udle! Thatha, uhlale.\"",
        "questionFr": "Fais ce que demande Nomsa : « Woza udle! Thatha, uhlale. »",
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
        "explain": "\"Woza udle\" = come and eat; \"thatha, uhlale\" = take it and sit.",
        "explainFr": "« Woza udle » = viens manger ; « thatha, uhlale » = prends et assieds-toi.",
        "act": {
          "scene": "kitchen",
          "line": "Woza udle! Thatha, uhlale.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k3a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Zulu?",
        "questionFr": "Comment dit-on « Assiette » en zoulou ?",
        "correctAnswer": "Ipuleti",
        "options": [
          "Ibhodwe",
          "Kuvuthiwe",
          "Ipuleti",
          "Isitshulu"
        ],
        "explain": "\"Ipuleti\" = plate; many: \"amapuleti\".",
        "explainFr": "« Ipuleti » = assiette ; plusieurs : « amapuleti »."
      }
    ]
  },
  {
    "id": "zu-k3a-4",
    "stageId": "zulu-stage-3",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Ukubala: counting 1-10",
    "titleFr": "Ukubala : compter jusqu'à 10",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3a4-q1",
        "type": "multiple-choice",
        "question": "What does \"Kunye\" mean?",
        "questionFr": "Que veut dire « Kunye » ?",
        "correctAnswer": "One",
        "options": [
          "Two",
          "Six",
          "One",
          "Seven"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Deux",
          "Six",
          "Un",
          "Sept"
        ],
        "explain": "\"Kunye, kubili, kuthathu\" = one, two, three: counting out loud.",
        "explainFr": "« Kunye, kubili, kuthathu » = un, deux, trois : compter à voix haute."
      },
      {
        "id": "zu-k3a4-q2",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Nginike obhanana ababili.\" Give the right number.",
        "questionFr": "Nomsa demande : « Nginike obhanana ababili. » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Obhanana ababili = two plantains. The number comes AFTER the thing and takes its aba-.",
        "explainFr": "Obhanana ababili = deux plantains. Le nombre vient APRÈS la chose et prend son aba-.",
        "act": {
          "scene": "food",
          "line": "Nginike obhanana ababili.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "zu-k3a4-q3",
        "type": "multiple-choice",
        "question": "What does \"Kubili\" mean?",
        "questionFr": "Que veut dire « Kubili » ?",
        "correctAnswer": "Two",
        "options": [
          "Five",
          "Two",
          "Ten",
          "Six"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Cinq",
          "Deux",
          "Dix",
          "Six"
        ],
        "explain": "\"Kubili\" = Two.",
        "explainFr": "« Kubili » = Deux."
      },
      {
        "id": "zu-k3a4-q4",
        "type": "multiple-choice",
        "question": "What does \"Kuthathu\" mean?",
        "questionFr": "Que veut dire « Kuthathu » ?",
        "correctAnswer": "Three",
        "options": [
          "Three",
          "Two",
          "Six",
          "One"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Trois",
          "Deux",
          "Six",
          "Un"
        ],
        "explain": "\"Kuthathu\" = Three.",
        "explainFr": "« Kuthathu » = Trois."
      },
      {
        "id": "zu-k3a4-q5",
        "type": "multiple-choice",
        "question": "Mkhulu Ndlovu asks: \"Obhanana abathathu, ngicela.\" Give the right number.",
        "questionFr": "Mkhulu Ndlovu demande : « Obhanana abathathu, ngicela. » Donne le bon nombre.",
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
          "line": "Obhanana abathathu, ngicela.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "zu-k3a4-q6",
        "type": "multiple-choice",
        "question": "What does \"Kune\" mean?",
        "questionFr": "Que veut dire « Kune » ?",
        "correctAnswer": "Four",
        "options": [
          "Five",
          "Three",
          "Four",
          "Seven"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Cinq",
          "Trois",
          "Quatre",
          "Sept"
        ],
        "explain": "\"Kune\" = Four.",
        "explainFr": "« Kune » = Quatre."
      },
      {
        "id": "zu-k3a4-q7",
        "type": "multiple-choice",
        "question": "What does \"Kuhlanu\" mean?",
        "questionFr": "Que veut dire « Kuhlanu » ?",
        "correctAnswer": "Five",
        "options": [
          "Three",
          "Four",
          "Five",
          "Seven"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Trois",
          "Quatre",
          "Cinq",
          "Sept"
        ],
        "explain": "\"Kuhlanu\" = Five.",
        "explainFr": "« Kuhlanu » = Cinq."
      },
      {
        "id": "zu-k3a4-q8",
        "type": "multiple-choice",
        "question": "Sipho asks: \"Ngifuna opelepele abane.\" Give the right number.",
        "questionFr": "Sipho demande : « Ngifuna opelepele abane. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Abane\" = four (people-like words).",
        "explainFr": "« Abane » = quatre.",
        "act": {
          "scene": "food",
          "line": "Ngifuna opelepele abane.",
          "npc": "ugo",
          "count": "pepper"
        }
      },
      {
        "id": "zu-k3a4-q9",
        "type": "multiple-choice",
        "question": "What does \"Isithupha\" mean?",
        "questionFr": "Que veut dire « Isithupha » ?",
        "correctAnswer": "Six",
        "options": [
          "Three",
          "Six",
          "Four",
          "Two"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Trois",
          "Six",
          "Quatre",
          "Deux"
        ],
        "explain": "\"Isithupha\" = six: it also means thumb (five fingers, then the thumb of the other hand).",
        "explainFr": "« Isithupha » = six : ça veut aussi dire pouce (cinq doigts, puis le pouce de l'autre main)."
      },
      {
        "id": "zu-k3a4-q10",
        "type": "multiple-choice",
        "question": "What does \"Isikhombisa\" mean?",
        "questionFr": "Que veut dire « Isikhombisa » ?",
        "correctAnswer": "Seven",
        "options": [
          "Seven",
          "Three",
          "Six",
          "One"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Sept",
          "Trois",
          "Six",
          "Un"
        ],
        "explain": "\"Isikhombisa\" = seven: the pointing finger (khomba = point).",
        "explainFr": "« Isikhombisa » = sept : le doigt qui montre (khomba = montrer)."
      },
      {
        "id": "zu-k3a4-q11",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Letha amapuleti amahlanu.\" Give the right number.",
        "questionFr": "Nomsa demande : « Letha amapuleti amahlanu. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Five plates for the family dinner (ama- words take ama-hlanu).",
        "explainFr": "Cinq assiettes pour le dîner.",
        "act": {
          "scene": "kitchen",
          "line": "Letha amapuleti amahlanu.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "zu-k3a4-q12",
        "type": "multiple-choice",
        "question": "What does \"Ishumi\" mean?",
        "questionFr": "Que veut dire « Ishumi » ?",
        "correctAnswer": "Ten",
        "options": [
          "Ten",
          "Two",
          "Six",
          "Five"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Dix",
          "Deux",
          "Six",
          "Cinq"
        ],
        "explain": "\"Ishumi\" = Ten.",
        "explainFr": "« Ishumi » = Dix."
      },
      {
        "id": "zu-k3a4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Zulu?",
        "questionFr": "Comment dit-on « Un » en zoulou ?",
        "correctAnswer": "Kunye",
        "options": [
          "Kunye",
          "Ishumi",
          "Kuthathu",
          "Isikhombisa"
        ],
        "explain": "\"Kunye, kubili, kuthathu\" = one, two, three: counting out loud.",
        "explainFr": "« Kunye, kubili, kuthathu » = un, deux, trois : compter à voix haute."
      },
      {
        "id": "zu-k3a4-q14",
        "type": "multiple-choice",
        "question": "Mkhulu Ndlovu asks: \"Nginike opelepele abayisithupha.\" Give the right number.",
        "questionFr": "Mkhulu Ndlovu demande : « Nginike opelepele abayisithupha. » Donne le bon nombre.",
        "correctAnswer": "6",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "explain": "\"Abayisithupha\" = six (aba + yi + isithupha).",
        "explainFr": "« Abayisithupha » = six.",
        "act": {
          "scene": "food",
          "line": "Nginike opelepele abayisithupha.",
          "npc": "elder",
          "count": "pepper"
        }
      },
      {
        "id": "zu-k3a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Zulu?",
        "questionFr": "Comment dit-on « Quatre » en zoulou ?",
        "correctAnswer": "Kune",
        "options": [
          "Kune",
          "Ishumi",
          "Kuthathu",
          "Isikhombisa"
        ],
        "explain": "\"Kune\" = Four.",
        "explainFr": "« Kune » = Quatre."
      },
      {
        "id": "zu-k3a4-q16",
        "type": "multiple-choice",
        "question": "Count on: kuhlanu, isithupha, isikhombisa, isishiyagalombili ... What comes next?",
        "questionFr": "Continue : kuhlanu, isithupha, isikhombisa, isishiyagalombili ... Quel nombre vient ensuite ?",
        "correctAnswer": "Isishiyagalolunye",
        "options": [
          "Isishiyagalolunye",
          "Ishumi",
          "Kune",
          "Kunye"
        ],
        "explain": "isishiyagalombili = 8 (leave out two), isishiyagalolunye = 9 (leave out one), ishumi = 10.",
        "explainFr": "isishiyagalombili = 8 (en laisser deux), isishiyagalolunye = 9 (en laisser un), ishumi = 10."
      },
      {
        "id": "zu-k3a4-q17",
        "type": "multiple-choice",
        "question": "Sipho asks: \"Obhanana abayisikhombisa, mntanami!\" Give the right number.",
        "questionFr": "Sipho demande : « Obhanana abayisikhombisa, mntanami! » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "\"Isikhombisa\" = seven.",
        "explainFr": "« Isikhombisa » = sept.",
        "act": {
          "scene": "food",
          "line": "Obhanana abayisikhombisa, mntanami!",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "zu-k3a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Zulu?",
        "questionFr": "Comment dit-on « Trois » en zoulou ?",
        "correctAnswer": "Kuthathu",
        "options": [
          "Kuhlanu",
          "Kubili",
          "Ishumi",
          "Kuthathu"
        ],
        "explain": "\"Kuthathu\" = Three.",
        "explainFr": "« Kuthathu » = Trois."
      },
      {
        "id": "zu-k3a4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Zulu?",
        "questionFr": "Comment dit-on « Deux » en zoulou ?",
        "correctAnswer": "Kubili",
        "options": [
          "Isithupha",
          "Kuthathu",
          "Kubili",
          "Ishumi"
        ],
        "explain": "\"Kubili\" = Two.",
        "explainFr": "« Kubili » = Deux."
      },
      {
        "id": "zu-k3a4-q20",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Opelepele abayishumi, ngicela.\" Give the right number.",
        "questionFr": "Nomsa demande : « Opelepele abayishumi, ngicela. » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Ishumi\" = ten. You can count to ten!",
        "explainFr": "« Ishumi » = dix. Tu sais compter jusqu'à dix !",
        "act": {
          "scene": "food",
          "line": "Opelepele abayishumi, ngicela.",
          "npc": "woman",
          "count": "pepper"
        }
      }
    ]
  },
  {
    "id": "zu-k3a-5",
    "stageId": "zulu-stage-3",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the school chest",
    "titleFr": "Révision : le coffre de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3a5-q1",
        "type": "multiple-choice",
        "question": "What does \"Kunye\" mean?",
        "questionFr": "Que veut dire « Kunye » ?",
        "correctAnswer": "One",
        "options": [
          "Two",
          "Six",
          "One",
          "Seven"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Deux",
          "Six",
          "Un",
          "Sept"
        ],
        "explain": "\"Kunye, kubili, kuthathu\" = one, two, three: counting out loud.",
        "explainFr": "« Kunye, kubili, kuthathu » = un, deux, trois : compter à voix haute."
      },
      {
        "id": "zu-k3a5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Plate\" in Zulu?",
        "questionFr": "Comment dit-on « Assiette » en zoulou ?",
        "correctAnswer": "Ipuleti",
        "options": [
          "Ibhodwe",
          "Kuvuthiwe",
          "Ipuleti",
          "Isitshulu"
        ],
        "explain": "\"Ipuleti\" = plate; many: \"amapuleti\".",
        "explainFr": "« Ipuleti » = assiette ; plusieurs : « amapuleti »."
      },
      {
        "id": "zu-k3a5-q3",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sula ibhodi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sula ibhodi. »",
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
        "explain": "\"Sula\" = wipe. Fetch the duster from the table.",
        "explainFr": "« Sula » = efface. Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "Sula ibhodi."
        }
      },
      {
        "id": "zu-k3a5-q4",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Letha upelepele.\"",
        "questionFr": "Fais ce que demande Nomsa : « Letha upelepele. »",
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
        "explain": "\"Upelepele\" = pepper: for the stew.",
        "explainFr": "« Upelepele » = piment : pour le ragoût.",
        "act": {
          "scene": "kitchen",
          "line": "Letha upelepele.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k3a5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Zulu?",
        "questionFr": "Comment dit-on « Trois » en zoulou ?",
        "correctAnswer": "Kuthathu",
        "options": [
          "Kuhlanu",
          "Kubili",
          "Ishumi",
          "Kuthathu"
        ],
        "explain": "\"Kuthathu\" = Three.",
        "explainFr": "« Kuthathu » = Trois."
      },
      {
        "id": "zu-k3a5-q6",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Letha amapuleti amahlanu.\" Give the right number.",
        "questionFr": "Nomsa demande : « Letha amapuleti amahlanu. » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Five plates for the family dinner (ama- words take ama-hlanu).",
        "explainFr": "Cinq assiettes pour le dîner.",
        "act": {
          "scene": "kitchen",
          "line": "Letha amapuleti amahlanu.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "zu-k3a5-q7",
        "type": "multiple-choice",
        "question": "What does \"Umbila\" mean?",
        "questionFr": "Que veut dire « Umbila » ?",
        "correctAnswer": "Corn, mealies",
        "options": [
          "Pepper",
          "Shop, stall",
          "How much?",
          "Corn, mealies"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Piment",
          "Boutique, étal",
          "Combien ?",
          "Maïs"
        ],
        "explain": "\"Umbila\" = maize: roasted mealies are a street snack.",
        "explainFr": "« Umbila » = maïs : le maïs grillé est un en-cas de rue."
      },
      {
        "id": "zu-k3a5-q8",
        "type": "multiple-choice",
        "question": "What does \"Isikhwama\" mean?",
        "questionFr": "Que veut dire « Isikhwama » ?",
        "correctAnswer": "Bag",
        "options": [
          "Chalk",
          "Student",
          "Board",
          "Bag"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Craie",
          "Élève",
          "Tableau",
          "Sac"
        ],
        "explain": "\"Isikhwama\" = Bag.",
        "explainFr": "« Isikhwama » = Sac."
      },
      {
        "id": "zu-k3a5-q9",
        "type": "multiple-choice",
        "question": "What does \"Ikilasi\" mean?",
        "questionFr": "Que veut dire « Ikilasi » ?",
        "correctAnswer": "Classroom",
        "options": [
          "Board",
          "Bag",
          "Classroom",
          "Student"
        ],
        "correctAnswerFr": "Salle de classe",
        "optionsFr": [
          "Tableau",
          "Sac",
          "Salle de classe",
          "Élève"
        ],
        "explain": "\"Ikilasi\" = Classroom.",
        "explainFr": "« Ikilasi » = Salle de classe."
      },
      {
        "id": "zu-k3a5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood\" in Zulu?",
        "questionFr": "Comment dit-on « Bois de chauffe » en zoulou ?",
        "correctAnswer": "Izinkuni",
        "options": [
          "Usawoti",
          "Isitshulu",
          "Ikhishi",
          "Izinkuni"
        ],
        "explain": "\"Izinkuni\" = Firewood.",
        "explainFr": "« Izinkuni » = Bois de chauffe."
      },
      {
        "id": "zu-k3a5-q11",
        "type": "multiple-choice",
        "question": "What does \"Ibhodwe\" mean?",
        "questionFr": "Que veut dire « Ibhodwe » ?",
        "correctAnswer": "Cooking pot",
        "options": [
          "Cooking pot",
          "Firewood",
          "Plate",
          "Stew"
        ],
        "correctAnswerFr": "Marmite",
        "optionsFr": [
          "Marmite",
          "Bois de chauffe",
          "Assiette",
          "Ragoût"
        ],
        "explain": "\"Ibhodwe\" = Cooking pot.",
        "explainFr": "« Ibhodwe » = Marmite."
      },
      {
        "id": "zu-k3a5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Zulu?",
        "questionFr": "Comment dit-on « Enseignant(e) » en zoulou ?",
        "correctAnswer": "Uthisha",
        "options": [
          "Ikilasi",
          "Uthisha",
          "Ibhodi",
          "Incwadi"
        ],
        "explain": "\"Uthisha\" = teacher. Pupils call them \"Thisha\".",
        "explainFr": "« Uthisha » = enseignant. Les élèves disent « Thisha »."
      },
      {
        "id": "zu-k3a5-q13",
        "type": "multiple-choice",
        "question": "What does \"Isikhombisa\" mean?",
        "questionFr": "Que veut dire « Isikhombisa » ?",
        "correctAnswer": "Seven",
        "options": [
          "Seven",
          "Three",
          "Six",
          "One"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Sept",
          "Trois",
          "Six",
          "Un"
        ],
        "explain": "\"Isikhombisa\" = seven: the pointing finger (khomba = point).",
        "explainFr": "« Isikhombisa » = sept : le doigt qui montre (khomba = montrer)."
      },
      {
        "id": "zu-k3a5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Student\" in Zulu?",
        "questionFr": "Comment dit-on « Élève » en zoulou ?",
        "correctAnswer": "Umfundi",
        "options": [
          "Umfundi",
          "Uthisha",
          "Ibhodi",
          "Incwadi"
        ],
        "explain": "\"Umfundi\" = student: from funda = learn, read.",
        "explainFr": "« Umfundi » = élève : de funda = apprendre, lire."
      },
      {
        "id": "zu-k3a5-q15",
        "type": "multiple-choice",
        "question": "Do what Sipho asks: \"Nginike upelepele.\"",
        "questionFr": "Fais ce que demande Sipho : « Nginike upelepele. »",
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
        "explain": "\"Upelepele\" = pepper.",
        "explainFr": "« Upelepele » = piment.",
        "act": {
          "scene": "food",
          "line": "Nginike upelepele.",
          "npc": "ugo"
        }
      },
      {
        "id": "zu-k3a5-q16",
        "type": "multiple-choice",
        "question": "What does \"Ubhanana\" mean?",
        "questionFr": "Que veut dire « Ubhanana » ?",
        "correctAnswer": "Banana, plantain",
        "options": [
          "Pepper",
          "Banana, plantain",
          "Money",
          "Food; to eat"
        ],
        "correctAnswerFr": "Banane, plantain",
        "optionsFr": [
          "Piment",
          "Banane, plantain",
          "Argent",
          "Nourriture ; manger"
        ],
        "explain": "\"Ubhanana\" = Banana, plantain.",
        "explainFr": "« Ubhanana » = Banane, plantain."
      },
      {
        "id": "zu-k3a5-q17",
        "type": "multiple-choice",
        "question": "What does \"Kuhlanu\" mean?",
        "questionFr": "Que veut dire « Kuhlanu » ?",
        "correctAnswer": "Five",
        "options": [
          "Three",
          "Four",
          "Five",
          "Seven"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Trois",
          "Quatre",
          "Cinq",
          "Sept"
        ],
        "explain": "\"Kuhlanu\" = Five.",
        "explainFr": "« Kuhlanu » = Cinq."
      },
      {
        "id": "zu-k3a5-q18",
        "type": "multiple-choice",
        "question": "What does \"Usawoti\" mean?",
        "questionFr": "Que veut dire « Usawoti » ?",
        "correctAnswer": "Salt",
        "options": [
          "Stew",
          "It is cooked",
          "Salt",
          "Kitchen"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Ragoût",
          "C'est cuit",
          "Sel",
          "Cuisine"
        ],
        "explain": "\"Usawoti\" = Salt.",
        "explainFr": "« Usawoti » = Sel."
      },
      {
        "id": "zu-k3a5-q19",
        "type": "multiple-choice",
        "question": "What does \"Imali\" mean?",
        "questionFr": "Que veut dire « Imali » ?",
        "correctAnswer": "Money",
        "options": [
          "Pepper",
          "How much?",
          "Food; to eat",
          "Money"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Piment",
          "Combien ?",
          "Nourriture ; manger",
          "Argent"
        ],
        "explain": "\"Imali\" = Money.",
        "explainFr": "« Imali » = Argent."
      },
      {
        "id": "zu-k3a5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, mealies\" in Zulu?",
        "questionFr": "Comment dit-on « Maïs » en zoulou ?",
        "correctAnswer": "Umbila",
        "options": [
          "Isitolo",
          "Imali",
          "Ukudla",
          "Umbila"
        ],
        "explain": "\"Umbila\" = maize: roasted mealies are a street snack.",
        "explainFr": "« Umbila » = maïs : le maïs grillé est un en-cas de rue."
      }
    ]
  },
  {
    "id": "zu-k3a-6",
    "stageId": "zulu-stage-3",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Usuku lwesikole: a school day",
    "titleFr": "Usuku lwesikole : une journée d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3a6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sanibonani! Hlalani phansi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sanibonani! Hlalani phansi. »",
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
        "explain": "Morning: class starts.",
        "explainFr": "Le matin : la classe commence.",
        "act": {
          "scene": "school",
          "line": "Sanibonani! Hlalani phansi.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "zu-k3a6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Zulu?",
        "questionFr": "Comment dit-on « Sac » en zoulou ?",
        "correctAnswer": "Isikhwama",
        "options": [
          "Isikhwama",
          "Ibhodi",
          "Uthisha",
          "Incwadi"
        ],
        "explain": "\"Isikhwama\" = Bag.",
        "explainFr": "« Isikhwama » = Sac."
      },
      {
        "id": "zu-k3a6-q3",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vula incwadi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vula incwadi. »",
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
        "explain": "Reading time.",
        "explainFr": "L'heure de la lecture.",
        "act": {
          "scene": "school",
          "line": "Vula incwadi."
        }
      },
      {
        "id": "zu-k3a6-q4",
        "type": "multiple-choice",
        "question": "What does \"Isithupha\" mean?",
        "questionFr": "Que veut dire « Isithupha » ?",
        "correctAnswer": "Six",
        "options": [
          "Three",
          "Six",
          "Four",
          "Two"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Trois",
          "Six",
          "Quatre",
          "Deux"
        ],
        "explain": "\"Isithupha\" = six: it also means thumb (five fingers, then the thumb of the other hand).",
        "explainFr": "« Isithupha » = six : ça veut aussi dire pouce (cinq doigts, puis le pouce de l'autre main)."
      },
      {
        "id": "zu-k3a6-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bhala igama lakho ebhodini.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bhala igama lakho ebhodini. »",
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
        "explain": "Your turn at the board.",
        "explainFr": "Ton tour au tableau.",
        "act": {
          "scene": "school",
          "line": "Bhala igama lakho ebhodini.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "zu-k3a6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"It is cooked\" in Zulu?",
        "questionFr": "Comment dit-on « C'est cuit » en zoulou ?",
        "correctAnswer": "Kuvuthiwe",
        "options": [
          "Ikhishi",
          "Isitshulu",
          "Kuvuthiwe",
          "Ibhodwe"
        ],
        "explain": "\"Kuvuthiwe\" = It is cooked.",
        "explainFr": "« Kuvuthiwe » = C'est cuit."
      },
      {
        "id": "zu-k3a6-q7",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Hambani kahle! Thatha isikhwama sakho.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Hambani kahle! Thatha isikhwama sakho. »",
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
        "explain": "Home time: take your bag.",
        "explainFr": "L'heure de rentrer : prends ton sac.",
        "act": {
          "scene": "school",
          "line": "Hambani kahle! Thatha isikhwama sakho."
        }
      },
      {
        "id": "zu-k3a6-q8",
        "type": "multiple-choice",
        "question": "What does \"Ukudla\" mean?",
        "questionFr": "Que veut dire « Ukudla » ?",
        "correctAnswer": "Food; to eat",
        "options": [
          "Food; to eat",
          "Banana, plantain",
          "Pepper",
          "Corn, mealies"
        ],
        "correctAnswerFr": "Nourriture ; manger",
        "optionsFr": [
          "Nourriture ; manger",
          "Banane, plantain",
          "Piment",
          "Maïs"
        ],
        "explain": "\"Ukudla\" = food, and also \"to eat\".",
        "explainFr": "« Ukudla » = nourriture, et aussi « manger »."
      },
      {
        "id": "zu-k3a6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Food; to eat\" in Zulu?",
        "questionFr": "Comment dit-on « Nourriture ; manger » en zoulou ?",
        "correctAnswer": "Ukudla",
        "options": [
          "Imali",
          "Malini?",
          "Ubhanana",
          "Ukudla"
        ],
        "explain": "\"Ukudla\" = food, and also \"to eat\".",
        "explainFr": "« Ukudla » = nourriture, et aussi « manger »."
      },
      {
        "id": "zu-k3a6-q10",
        "type": "multiple-choice",
        "question": "Do what Sipho asks: \"Ngicela umbila.\"",
        "questionFr": "Fais ce que demande Sipho : « Ngicela umbila. »",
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
        "explain": "Afternoon at the stall.",
        "explainFr": "L'après-midi à l'étal.",
        "act": {
          "scene": "food",
          "line": "Ngicela umbila.",
          "npc": "ugo"
        }
      },
      {
        "id": "zu-k3a6-q11",
        "type": "multiple-choice",
        "question": "What does \"Umfundi\" mean?",
        "questionFr": "Que veut dire « Umfundi » ?",
        "correctAnswer": "Student",
        "options": [
          "Teacher",
          "Bag",
          "Classroom",
          "Student"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Enseignant(e)",
          "Sac",
          "Salle de classe",
          "Élève"
        ],
        "explain": "\"Umfundi\" = student: from funda = learn, read.",
        "explainFr": "« Umfundi » = élève : de funda = apprendre, lire."
      },
      {
        "id": "zu-k3a6-q12",
        "type": "multiple-choice",
        "question": "Mkhulu Ndlovu asks: \"Nginike obhanana abathathu.\" Give the right number.",
        "questionFr": "Mkhulu Ndlovu demande : « Nginike obhanana abathathu. » Donne le bon nombre.",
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
          "line": "Nginike obhanana abathathu.",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "zu-k3a6-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Banana, plantain\" in Zulu?",
        "questionFr": "Comment dit-on « Banane, plantain » en zoulou ?",
        "correctAnswer": "Ubhanana",
        "options": [
          "Imali",
          "Umbila",
          "Ubhanana",
          "Malini?"
        ],
        "explain": "\"Ubhanana\" = Banana, plantain.",
        "explainFr": "« Ubhanana » = Banane, plantain."
      },
      {
        "id": "zu-k3a6-q14",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Thatha imali.\"",
        "questionFr": "Fais ce que demande Nomsa : « Thatha imali. »",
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
        "explain": "Take the money.",
        "explainFr": "Prends l'argent.",
        "act": {
          "scene": "food",
          "line": "Thatha imali.",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "zu-k3a6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Zulu?",
        "questionFr": "Comment dit-on « Enseignant(e) » en zoulou ?",
        "correctAnswer": "Uthisha",
        "options": [
          "Ikilasi",
          "Uthisha",
          "Ibhodi",
          "Incwadi"
        ],
        "explain": "\"Uthisha\" = teacher. Pupils call them \"Thisha\".",
        "explainFr": "« Uthisha » = enseignant. Les élèves disent « Thisha »."
      },
      {
        "id": "zu-k3a6-q16",
        "type": "multiple-choice",
        "question": "What does \"Kuthathu\" mean?",
        "questionFr": "Que veut dire « Kuthathu » ?",
        "correctAnswer": "Three",
        "options": [
          "Three",
          "Two",
          "Six",
          "One"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Trois",
          "Deux",
          "Six",
          "Un"
        ],
        "explain": "\"Kuthathu\" = Three.",
        "explainFr": "« Kuthathu » = Trois."
      },
      {
        "id": "zu-k3a6-q17",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Sibane. Letha amapuleti amane.\" Give the right number.",
        "questionFr": "Nomsa demande : « Sibane. Letha amapuleti amane. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Sibane\" = we are four.",
        "explainFr": "« Sibane » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Sibane. Letha amapuleti amane.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "zu-k3a6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Zulu?",
        "questionFr": "Comment dit-on « Un » en zoulou ?",
        "correctAnswer": "Kunye",
        "options": [
          "Kunye",
          "Ishumi",
          "Kuthathu",
          "Isikhombisa"
        ],
        "explain": "\"Kunye, kubili, kuthathu\" = one, two, three: counting out loud.",
        "explainFr": "« Kunye, kubili, kuthathu » = un, deux, trois : compter à voix haute."
      },
      {
        "id": "zu-k3a6-q19",
        "type": "multiple-choice",
        "question": "What does \"Isikhombisa\" mean?",
        "questionFr": "Que veut dire « Isikhombisa » ?",
        "correctAnswer": "Seven",
        "options": [
          "Seven",
          "Three",
          "Six",
          "One"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Sept",
          "Trois",
          "Six",
          "Un"
        ],
        "explain": "\"Isikhombisa\" = seven: the pointing finger (khomba = point).",
        "explainFr": "« Isikhombisa » = sept : le doigt qui montre (khomba = montrer)."
      },
      {
        "id": "zu-k3a6-q20",
        "type": "multiple-choice",
        "question": "Do what Nomsa asks: \"Woza udle! Thatha, uhlale. Masidle!\"",
        "questionFr": "Fais ce que demande Nomsa : « Woza udle! Thatha, uhlale. Masidle! »",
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
        "explain": "Dinner: \"Masidle!\" = let us eat!",
        "explainFr": "Le dîner : « Masidle ! » = mangeons !",
        "act": {
          "scene": "kitchen",
          "line": "Woza udle! Thatha, uhlale. Masidle!",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "zu-k3a-7",
    "stageId": "zulu-stage-3",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Isivivinyo: the school test",
    "titleFr": "Isivivinyo : l'examen de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3a7-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sanibonani! Sukumani. Namhlanje kunesivivinyo.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sanibonani! Sukumani. Namhlanje kunesivivinyo. »",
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
        "explain": "\"Namhlanje kunesivivinyo\" = today there is a test. Stand up!",
        "explainFr": "« Namhlanje kunesivivinyo » = aujourd'hui, il y a une épreuve. Lève-toi !",
        "act": {
          "scene": "school",
          "line": "Sanibonani! Sukumani. Namhlanje kunesivivinyo."
        }
      },
      {
        "id": "zu-k3a7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Zulu?",
        "questionFr": "Comment dit-on « Quatre » en zoulou ?",
        "correctAnswer": "Kune",
        "options": [
          "Kune",
          "Ishumi",
          "Kuthathu",
          "Isikhombisa"
        ],
        "explain": "\"Kune\" = Four.",
        "explainFr": "« Kune » = Quatre."
      },
      {
        "id": "zu-k3a7-m2",
        "type": "multiple-choice",
        "question": "What does \"Ikhishi\" mean?",
        "questionFr": "Que veut dire « Ikhishi » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Kitchen",
          "It is cooked",
          "Cooking pot",
          "Firewood"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Cuisine",
          "C'est cuit",
          "Marmite",
          "Bois de chauffe"
        ],
        "explain": "\"Ikhishi\" = Kitchen.",
        "explainFr": "« Ikhishi » = Cuisine."
      },
      {
        "id": "zu-k3a7-m3",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Sibane. Letha amapuleti amane.\" Give the right number.",
        "questionFr": "Nomsa demande : « Sibane. Letha amapuleti amane. » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"Sibane\" = we are four.",
        "explainFr": "« Sibane » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "Sibane. Letha amapuleti amane.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "zu-k3a7-m4",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "Sawubona, Thisha",
        "options": [
          "Sawubona, Thisha",
          "Lala kahle",
          "Hamba kahle",
          "Cha"
        ],
        "explain": "The whole class greets together: \"Sawubona, Thisha!\" The teacher answers \"Sanibonani, bafundi!\"",
        "explainFr": "Toute la classe salue : « Sawubona, Thisha ! » L'enseignant répond « Sanibonani, bafundi ! »"
      },
      {
        "id": "zu-k3a7-m5",
        "type": "multiple-choice",
        "question": "What does \"Ishoki\" mean?",
        "questionFr": "Que veut dire « Ishoki » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Bag",
          "Chalk",
          "Student",
          "Board"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Sac",
          "Craie",
          "Élève",
          "Tableau"
        ],
        "explain": "\"Ishoki\" = Chalk.",
        "explainFr": "« Ishoki » = Craie."
      },
      {
        "id": "zu-k3a7-m6",
        "type": "multiple-choice",
        "question": "What does \"Ibhodwe\" mean?",
        "questionFr": "Que veut dire « Ibhodwe » ?",
        "correctAnswer": "Cooking pot",
        "options": [
          "Cooking pot",
          "Firewood",
          "Plate",
          "Stew"
        ],
        "correctAnswerFr": "Marmite",
        "optionsFr": [
          "Marmite",
          "Bois de chauffe",
          "Assiette",
          "Ragoût"
        ],
        "explain": "\"Ibhodwe\" = Cooking pot.",
        "explainFr": "« Ibhodwe » = Marmite."
      },
      {
        "id": "zu-k3a7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Food; to eat\" in Zulu?",
        "questionFr": "Comment dit-on « Nourriture ; manger » en zoulou ?",
        "correctAnswer": "Ukudla",
        "options": [
          "Imali",
          "Malini?",
          "Ubhanana",
          "Ukudla"
        ],
        "explain": "\"Ukudla\" = food, and also \"to eat\".",
        "explainFr": "« Ukudla » = nourriture, et aussi « manger »."
      },
      {
        "id": "zu-k3a7-m8",
        "type": "multiple-choice",
        "question": "What does \"Ukudla\" mean?",
        "questionFr": "Que veut dire « Ukudla » ?",
        "correctAnswer": "Food; to eat",
        "options": [
          "Food; to eat",
          "Banana, plantain",
          "Pepper",
          "Corn, mealies"
        ],
        "correctAnswerFr": "Nourriture ; manger",
        "optionsFr": [
          "Nourriture ; manger",
          "Banane, plantain",
          "Piment",
          "Maïs"
        ],
        "explain": "\"Ukudla\" = food, and also \"to eat\".",
        "explainFr": "« Ukudla » = nourriture, et aussi « manger »."
      },
      {
        "id": "zu-k3a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Zulu?",
        "questionFr": "Comment dit-on « Trois » en zoulou ?",
        "correctAnswer": "Kuthathu",
        "options": [
          "Kuhlanu",
          "Kubili",
          "Ishumi",
          "Kuthathu"
        ],
        "explain": "\"Kuthathu\" = Three.",
        "explainFr": "« Kuthathu » = Trois."
      },
      {
        "id": "zu-k3a7-m10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sanibonani! Hlalani phansi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sanibonani! Hlalani phansi. »",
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
        "explain": "Morning: class starts.",
        "explainFr": "Le matin : la classe commence.",
        "act": {
          "scene": "school",
          "line": "Sanibonani! Hlalani phansi.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "zu-k3a7-m11",
        "type": "multiple-choice",
        "question": "What does \"Usawoti\" mean?",
        "questionFr": "Que veut dire « Usawoti » ?",
        "correctAnswer": "Salt",
        "options": [
          "Stew",
          "It is cooked",
          "Salt",
          "Kitchen"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Ragoût",
          "C'est cuit",
          "Sel",
          "Cuisine"
        ],
        "explain": "\"Usawoti\" = Salt.",
        "explainFr": "« Usawoti » = Sel."
      },
      {
        "id": "zu-k3a7-m12",
        "type": "multiple-choice",
        "question": "What does \"Kuvuthiwe\" mean?",
        "questionFr": "Que veut dire « Kuvuthiwe » ?",
        "correctAnswer": "It is cooked",
        "options": [
          "Kitchen",
          "Firewood",
          "Salt",
          "It is cooked"
        ],
        "correctAnswerFr": "C'est cuit",
        "optionsFr": [
          "Cuisine",
          "Bois de chauffe",
          "Sel",
          "C'est cuit"
        ],
        "explain": "\"Kuvuthiwe\" = It is cooked.",
        "explainFr": "« Kuvuthiwe » = C'est cuit."
      },
      {
        "id": "zu-k3a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Book, letter\" in Zulu?",
        "questionFr": "Comment dit-on « Livre, lettre » en zoulou ?",
        "correctAnswer": "Incwadi",
        "options": [
          "Ibhodi",
          "Incwadi",
          "Uthisha",
          "Isikhwama"
        ],
        "explain": "\"Incwadi\" = a book, and also a letter you send.",
        "explainFr": "« Incwadi » = un livre, et aussi une lettre."
      },
      {
        "id": "zu-k3a7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, mealies\" in Zulu?",
        "questionFr": "Comment dit-on « Maïs » en zoulou ?",
        "correctAnswer": "Umbila",
        "options": [
          "Isitolo",
          "Imali",
          "Ukudla",
          "Umbila"
        ],
        "explain": "\"Umbila\" = maize: roasted mealies are a street snack.",
        "explainFr": "« Umbila » = maïs : le maïs grillé est un en-cas de rue."
      },
      {
        "id": "zu-k3a7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Zulu?",
        "questionFr": "Comment dit-on « Un » en zoulou ?",
        "correctAnswer": "Kunye",
        "options": [
          "Kunye",
          "Ishumi",
          "Kuthathu",
          "Isikhombisa"
        ],
        "explain": "\"Kunye, kubili, kuthathu\" = one, two, three: counting out loud.",
        "explainFr": "« Kunye, kubili, kuthathu » = un, deux, trois : compter à voix haute."
      },
      {
        "id": "zu-k3a7-m16",
        "type": "multiple-choice",
        "question": "Count on: kuhlanu, isithupha, isikhombisa, isishiyagalombili ... What comes next?",
        "questionFr": "Continue : kuhlanu, isithupha, isikhombisa, isishiyagalombili ... Quel nombre vient ensuite ?",
        "correctAnswer": "Isishiyagalolunye",
        "options": [
          "Isishiyagalolunye",
          "Ishumi",
          "Kune",
          "Kunye"
        ],
        "explain": "isishiyagalombili = 8 (leave out two), isishiyagalolunye = 9 (leave out one), ishumi = 10.",
        "explainFr": "isishiyagalombili = 8 (en laisser deux), isishiyagalolunye = 9 (en laisser un), ishumi = 10."
      },
      {
        "id": "zu-k3a7-m17",
        "type": "multiple-choice",
        "question": "What does \"Upelepele\" mean?",
        "questionFr": "Que veut dire « Upelepele » ?",
        "correctAnswer": "Pepper",
        "options": [
          "Banana, plantain",
          "Pepper",
          "Shop, stall",
          "Food; to eat"
        ],
        "correctAnswerFr": "Piment",
        "optionsFr": [
          "Banane, plantain",
          "Piment",
          "Boutique, étal",
          "Nourriture ; manger"
        ],
        "explain": "\"Upelepele\" = Pepper.",
        "explainFr": "« Upelepele » = Piment."
      },
      {
        "id": "zu-k3a7-m18",
        "type": "multiple-choice",
        "question": "What does \"Incwadi\" mean?",
        "questionFr": "Que veut dire « Incwadi » ?",
        "correctAnswer": "Book, letter",
        "options": [
          "Student",
          "Bag",
          "Teacher",
          "Book, letter"
        ],
        "correctAnswerFr": "Livre, lettre",
        "optionsFr": [
          "Élève",
          "Sac",
          "Enseignant(e)",
          "Livre, lettre"
        ],
        "explain": "\"Incwadi\" = a book, and also a letter you send.",
        "explainFr": "« Incwadi » = un livre, et aussi une lettre."
      },
      {
        "id": "zu-k3a7-q20",
        "type": "multiple-choice",
        "question": "Thisha smiles: \"Ungumfundi ohlakaniphile!\" What are you?",
        "questionFr": "Thisha sourit : « Ungumfundi ohlakaniphile ! » Que es-tu ?",
        "correctAnswer": "A clever student",
        "options": [
          "A clever student",
          "A late student",
          "A new teacher",
          "A trader"
        ],
        "correctAnswerFr": "Un élève doué",
        "optionsFr": [
          "Un élève doué",
          "Un élève en retard",
          "Un nouvel enseignant",
          "Un commerçant"
        ],
        "explain": "\"Ohlakaniphile\" = clever, wise. You are now Umfundi!",
        "explainFr": "« Ohlakaniphile » = doué, sage. Te voilà Umfundi !"
      }
    ]
  },
  {
    "id": "zu-k3b-1",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Funda ubhale: read and write",
    "titleFr": "Funda ubhale : lire et écrire",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3b1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vula incwadi, uyifunde.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vula incwadi, uyifunde. »",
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
        "explain": "\"Uyifunde\" = and read it.",
        "explainFr": "« Uyifunde » = et lis-le.",
        "act": {
          "scene": "school",
          "line": "Vula incwadi, uyifunde."
        }
      },
      {
        "id": "zu-k3b1-q2",
        "type": "multiple-choice",
        "question": "What does \"Funda\" mean?",
        "questionFr": "Que veut dire « Funda » ?",
        "correctAnswer": "Read, learn",
        "options": [
          "Read, learn",
          "Words, names",
          "Write",
          "Pen"
        ],
        "correctAnswerFr": "Lire, apprendre",
        "optionsFr": [
          "Lire, apprendre",
          "Mots, noms",
          "Écrire",
          "Stylo"
        ],
        "explain": "\"Funda\" = read AND learn: a student is umfundi.",
        "explainFr": "« Funda » = lire ET apprendre : un élève est umfundi."
      },
      {
        "id": "zu-k3b1-q3",
        "type": "multiple-choice",
        "question": "What does \"Bhala\" mean?",
        "questionFr": "Que veut dire « Bhala » ?",
        "correctAnswer": "Write",
        "options": [
          "Exercise book",
          "Read, learn",
          "Letter (of the alphabet)",
          "Write"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Cahier",
          "Lire, apprendre",
          "Lettre (de l'alphabet)",
          "Écrire"
        ],
        "explain": "\"Bhala\" = Write.",
        "explainFr": "« Bhala » = Écrire."
      },
      {
        "id": "zu-k3b1-q4",
        "type": "multiple-choice",
        "question": "Zulu is written in which letters?",
        "questionFr": "Le zoulou s'écrit avec quelles lettres ?",
        "correctAnswer": "Latin letters (a b c)",
        "options": [
          "Latin letters (a b c)",
          "Only Arabic letters",
          "Chinese characters",
          "It is never written"
        ],
        "correctAnswerFr": "Lettres latines (a b c)",
        "optionsFr": [
          "Lettres latines (a b c)",
          "Seulement en lettres arabes",
          "Caractères chinois",
          "Il ne s'écrit jamais"
        ],
        "explain": "Zulu is written in Latin letters; the clicks get their own letters: c, q and x.",
        "explainFr": "Le zoulou s'écrit en lettres latines ; les clics ont leurs propres lettres : c, q et x."
      },
      {
        "id": "zu-k3b1-q5",
        "type": "multiple-choice",
        "question": "What does \"Ipeni\" mean?",
        "questionFr": "Que veut dire « Ipeni » ?",
        "correctAnswer": "Pen",
        "options": [
          "Exercise book",
          "Read, learn",
          "Pen",
          "Words, names"
        ],
        "correctAnswerFr": "Stylo",
        "optionsFr": [
          "Cahier",
          "Lire, apprendre",
          "Stylo",
          "Mots, noms"
        ],
        "explain": "\"Ipeni\" = Pen.",
        "explainFr": "« Ipeni » = Stylo."
      },
      {
        "id": "zu-k3b1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ibhuku\" mean?",
        "questionFr": "Que veut dire « Ibhuku » ?",
        "correctAnswer": "Exercise book",
        "options": [
          "Pen",
          "Exercise book",
          "Read, learn",
          "Write"
        ],
        "correctAnswerFr": "Cahier",
        "optionsFr": [
          "Stylo",
          "Cahier",
          "Lire, apprendre",
          "Écrire"
        ],
        "explain": "\"Ibhuku\" = Exercise book.",
        "explainFr": "« Ibhuku » = Cahier."
      },
      {
        "id": "zu-k3b1-q7",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bhala igama lakho ebhodini.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bhala igama lakho ebhodini. »",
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
        "explain": "\"Bhala\" = write.",
        "explainFr": "« Bhala » = écris.",
        "act": {
          "scene": "school",
          "line": "Bhala igama lakho ebhodini.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "zu-k3b1-q8",
        "type": "multiple-choice",
        "question": "What does \"Uhlamvu\" mean?",
        "questionFr": "Que veut dire « Uhlamvu » ?",
        "correctAnswer": "Letter (of the alphabet)",
        "options": [
          "Letter (of the alphabet)",
          "Pen",
          "Exercise book",
          "Read, learn"
        ],
        "correctAnswerFr": "Lettre (de l'alphabet)",
        "optionsFr": [
          "Lettre (de l'alphabet)",
          "Stylo",
          "Cahier",
          "Lire, apprendre"
        ],
        "explain": "\"Uhlamvu\" = Letter (of the alphabet).",
        "explainFr": "« Uhlamvu » = Lettre (de l'alphabet)."
      },
      {
        "id": "zu-k3b1-q9",
        "type": "multiple-choice",
        "question": "What does \"Amagama\" mean?",
        "questionFr": "Que veut dire « Amagama » ?",
        "correctAnswer": "Words, names",
        "options": [
          "Write",
          "Read, learn",
          "Words, names",
          "Pen"
        ],
        "correctAnswerFr": "Mots, noms",
        "optionsFr": [
          "Écrire",
          "Lire, apprendre",
          "Mots, noms",
          "Stylo"
        ],
        "explain": "\"Igama\" = name AND word; many: \"amagama\".",
        "explainFr": "« Igama » = nom ET mot ; plusieurs : « amagama »."
      },
      {
        "id": "zu-k3b1-q10",
        "type": "type-answer",
        "question": "Type \"Read, learn\" in Zulu",
        "questionFr": "Écris « Lire, apprendre » en zoulou",
        "correctAnswer": "Funda",
        "explain": "\"Funda\" = read AND learn: a student is umfundi.",
        "explainFr": "« Funda » = lire ET apprendre : un élève est umfundi."
      },
      {
        "id": "zu-k3b1-q11",
        "type": "multiple-choice",
        "question": "Thisha: \"Fundani ngokuzwakalayo.\" What must the class do?",
        "questionFr": "Thisha : « Fundani ngokuzwakalayo. » Que doit faire la classe ?",
        "correctAnswer": "Read out loud",
        "options": [
          "Read out loud",
          "Write quietly",
          "Go outside",
          "Close the books"
        ],
        "correctAnswerFr": "Lire à voix haute",
        "optionsFr": [
          "Lire à voix haute",
          "Écrire en silence",
          "Sortir",
          "Fermer les livres"
        ],
        "explain": "\"Fundani\" = read (all of you), \"ngokuzwakalayo\" = so it is heard: out loud.",
        "explainFr": "« Fundani » = lisez, « ngokuzwakalayo » = à voix haute."
      },
      {
        "id": "zu-k3b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Letter (of the alphabet)\" in Zulu?",
        "questionFr": "Comment dit-on « Lettre (de l'alphabet) » en zoulou ?",
        "correctAnswer": "Uhlamvu",
        "options": [
          "Ibhuku",
          "Ipeni",
          "Uhlamvu",
          "Funda"
        ],
        "explain": "\"Uhlamvu\" = Letter (of the alphabet).",
        "explainFr": "« Uhlamvu » = Lettre (de l'alphabet)."
      },
      {
        "id": "zu-k3b1-q13",
        "type": "type-answer",
        "question": "Type \"Write\" in Zulu",
        "questionFr": "Écris « Écrire » en zoulou",
        "correctAnswer": "Bhala",
        "explain": "\"Bhala\" = Write.",
        "explainFr": "« Bhala » = Écrire."
      },
      {
        "id": "zu-k3b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Zulu?",
        "questionFr": "Comment dit-on « Écrire » en zoulou ?",
        "correctAnswer": "Bhala",
        "options": [
          "Amagama",
          "Ipeni",
          "Bhala",
          "Funda"
        ],
        "explain": "\"Bhala\" = Write.",
        "explainFr": "« Bhala » = Écrire."
      },
      {
        "id": "zu-k3b1-q15",
        "type": "multiple-choice",
        "question": "Which one do you write WITH: ipeni or ibhuku?",
        "questionFr": "Avec lequel écris-tu : ipeni ou ibhuku ?",
        "correctAnswer": "Ipeni",
        "options": [
          "Ipeni",
          "Ibhuku",
          "Uhlamvu",
          "Ikilasi"
        ],
        "explain": "Ipeni = pen; ibhuku = exercise book (you write IN it).",
        "explainFr": "Ipeni = stylo ; ibhuku = cahier (on écrit DEDANS)."
      },
      {
        "id": "zu-k3b1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Read, learn\" in Zulu?",
        "questionFr": "Comment dit-on « Lire, apprendre » en zoulou ?",
        "correctAnswer": "Funda",
        "options": [
          "Bhala",
          "Amagama",
          "Ibhuku",
          "Funda"
        ],
        "explain": "\"Funda\" = read AND learn: a student is umfundi.",
        "explainFr": "« Funda » = lire ET apprendre : un élève est umfundi."
      },
      {
        "id": "zu-k3b1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sula ibhodi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sula ibhodi. »",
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
        "explain": "Wipe the board.",
        "explainFr": "Efface le tableau.",
        "act": {
          "scene": "school",
          "line": "Sula ibhodi."
        }
      },
      {
        "id": "zu-k3b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Pen\" in Zulu?",
        "questionFr": "Comment dit-on « Stylo » en zoulou ?",
        "correctAnswer": "Ipeni",
        "options": [
          "Ipeni",
          "Bhala",
          "Uhlamvu",
          "Amagama"
        ],
        "explain": "\"Ipeni\" = Pen.",
        "explainFr": "« Ipeni » = Stylo."
      },
      {
        "id": "zu-k3b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Exercise book\" in Zulu?",
        "questionFr": "Comment dit-on « Cahier » en zoulou ?",
        "correctAnswer": "Ibhuku",
        "options": [
          "Uhlamvu",
          "Amagama",
          "Ipeni",
          "Ibhuku"
        ],
        "explain": "\"Ibhuku\" = Exercise book.",
        "explainFr": "« Ibhuku » = Cahier."
      },
      {
        "id": "zu-k3b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Words, names\" in Zulu?",
        "questionFr": "Comment dit-on « Mots, noms » en zoulou ?",
        "correctAnswer": "Amagama",
        "options": [
          "Bhala",
          "Ibhuku",
          "Uhlamvu",
          "Amagama"
        ],
        "explain": "\"Igama\" = name AND word; many: \"amagama\".",
        "explainFr": "« Igama » = nom ET mot ; plusieurs : « amagama »."
      }
    ]
  },
  {
    "id": "zu-k3b-2",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Lalelani! Listen, I do not understand",
    "titleFr": "Lalelani ! Écoutez, je ne comprends pas",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3b2-q1",
        "type": "multiple-choice",
        "question": "The class is noisy. Thisha says \"Thulani!\" What does she want?",
        "questionFr": "La classe est bruyante. Thisha dit « Thulani ! » Que veut-elle ?",
        "correctAnswer": "Quiet",
        "options": [
          "Quiet",
          "Singing",
          "Running",
          "Eating"
        ],
        "correctAnswerFr": "Du silence",
        "optionsFr": [
          "Du silence",
          "Des chants",
          "Des courses",
          "Manger"
        ]
      },
      {
        "id": "zu-k3b2-q2",
        "type": "multiple-choice",
        "question": "What does \"Lalelani\" mean?",
        "questionFr": "Que veut dire « Lalelani » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Listen (all of you)",
          "I know",
          "Slowly",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Écoutez",
          "Je sais",
          "Lentement",
          "Taisez-vous"
        ],
        "explain": "\"Lalelani\" = Listen (all of you).",
        "explainFr": "« Lalelani » = Écoutez."
      },
      {
        "id": "zu-k3b2-q3",
        "type": "multiple-choice",
        "question": "What does \"Thulani\" mean?",
        "questionFr": "Que veut dire « Thulani » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Listen (all of you)",
          "Slowly",
          "I don't understand",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Écoutez",
          "Lentement",
          "Je ne comprends pas",
          "Taisez-vous"
        ],
        "explain": "\"Thulani\" = Be quiet (all of you).",
        "explainFr": "« Thulani » = Taisez-vous."
      },
      {
        "id": "zu-k3b2-q4",
        "type": "multiple-choice",
        "question": "What does \"Angazi\" mean?",
        "questionFr": "Que veut dire « Angazi » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I don't know",
          "I don't understand",
          "Be quiet (all of you)",
          "I know"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "Je ne sais pas",
          "Je ne comprends pas",
          "Taisez-vous",
          "Je sais"
        ],
        "explain": "\"Angazi\" = I do not know; \"Ngiyazi\" = I know.",
        "explainFr": "« Angazi » = je ne sais pas ; « Ngiyazi » = je sais."
      },
      {
        "id": "zu-k3b2-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Hlalani phansi, nilalele.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Hlalani phansi, nilalele. »",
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
        "explain": "\"Nilalele\" = and listen (all of you).",
        "explainFr": "« Nilalele » = et écoutez.",
        "act": {
          "scene": "school",
          "line": "Hlalani phansi, nilalele.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "zu-k3b2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ngiyazi\" mean?",
        "questionFr": "Que veut dire « Ngiyazi » ?",
        "correctAnswer": "I know",
        "options": [
          "Listen (all of you)",
          "Be quiet (all of you)",
          "I know",
          "I don't know"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Écoutez",
          "Taisez-vous",
          "Je sais",
          "Je ne sais pas"
        ],
        "explain": "\"Ngiyazi\" = I know.",
        "explainFr": "« Ngiyazi » = Je sais."
      },
      {
        "id": "zu-k3b2-q7",
        "type": "multiple-choice",
        "question": "What does \"Angiqondi\" mean?",
        "questionFr": "Que veut dire « Angiqondi » ?",
        "correctAnswer": "I don't understand",
        "options": [
          "I know",
          "Slowly",
          "Be quiet (all of you)",
          "I don't understand"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je sais",
          "Lentement",
          "Taisez-vous",
          "Je ne comprends pas"
        ],
        "explain": "\"Angiqondi\" = I do not understand (qonda = understand, also go straight).",
        "explainFr": "« Angiqondi » = je ne comprends pas (qonda = comprendre, aussi aller droit)."
      },
      {
        "id": "zu-k3b2-q8",
        "type": "multiple-choice",
        "question": "What does \"Kancane\" mean?",
        "questionFr": "Que veut dire « Kancane » ?",
        "correctAnswer": "Slowly",
        "options": [
          "Slowly",
          "I know",
          "I don't understand",
          "I don't know"
        ],
        "correctAnswerFr": "Lentement",
        "optionsFr": [
          "Lentement",
          "Je sais",
          "Je ne comprends pas",
          "Je ne sais pas"
        ],
        "explain": "\"Kancane\" = Slowly.",
        "explainFr": "« Kancane » = Lentement."
      },
      {
        "id": "zu-k3b2-q9",
        "type": "multiple-choice",
        "question": "Thisha asks a question and you have no idea. What do you say?",
        "questionFr": "Thisha pose une question et tu n'en as aucune idée. Que dis-tu ?",
        "correctAnswer": "Angazi",
        "options": [
          "Angazi",
          "Ngiyazi",
          "Yebo",
          "Ekhaya"
        ]
      },
      {
        "id": "zu-k3b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Zulu?",
        "questionFr": "Comment dit-on « Je ne sais pas » en zoulou ?",
        "correctAnswer": "Angazi",
        "options": [
          "Kancane",
          "Angazi",
          "Lalelani",
          "Ngiyazi"
        ],
        "explain": "\"Angazi\" = I do not know; \"Ngiyazi\" = I know.",
        "explainFr": "« Angazi » = je ne sais pas ; « Ngiyazi » = je sais."
      },
      {
        "id": "zu-k3b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Zulu?",
        "questionFr": "Comment dit-on « Taisez-vous » en zoulou ?",
        "correctAnswer": "Thulani",
        "options": [
          "Thulani",
          "Angiqondi",
          "Angazi",
          "Ngiyazi"
        ],
        "explain": "\"Thulani\" = Be quiet (all of you).",
        "explainFr": "« Thulani » = Taisez-vous."
      },
      {
        "id": "zu-k3b2-q12",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Zulu",
        "questionFr": "Écris « Écoutez » en zoulou",
        "correctAnswer": "Lalelani",
        "explain": "\"Lalelani\" = Listen (all of you).",
        "explainFr": "« Lalelani » = Écoutez."
      },
      {
        "id": "zu-k3b2-q13",
        "type": "multiple-choice",
        "question": "Thisha speaks too fast. What do you ask?",
        "questionFr": "Thisha parle trop vite. Que demandes-tu ?",
        "correctAnswer": "Kancane, ngicela",
        "options": [
          "Kancane, ngicela",
          "Ngokushesha, ngicela",
          "Hamba kahle",
          "Siyakwamukela"
        ]
      },
      {
        "id": "zu-k3b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Zulu?",
        "questionFr": "Comment dit-on « Je sais » en zoulou ?",
        "correctAnswer": "Ngiyazi",
        "options": [
          "Ngiyazi",
          "Lalelani",
          "Thulani",
          "Angazi"
        ],
        "explain": "\"Ngiyazi\" = I know.",
        "explainFr": "« Ngiyazi » = Je sais."
      },
      {
        "id": "zu-k3b2-q15",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Zulu",
        "questionFr": "Écris « Taisez-vous » en zoulou",
        "correctAnswer": "Thulani",
        "explain": "\"Thulani\" = Be quiet (all of you).",
        "explainFr": "« Thulani » = Taisez-vous."
      },
      {
        "id": "zu-k3b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Zulu?",
        "questionFr": "Comment dit-on « Lentement » en zoulou ?",
        "correctAnswer": "Kancane",
        "options": [
          "Lalelani",
          "Ngiyazi",
          "Angiqondi",
          "Kancane"
        ],
        "explain": "\"Kancane\" = Slowly.",
        "explainFr": "« Kancane » = Lentement."
      },
      {
        "id": "zu-k3b2-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Khomba impendulo ebhodini.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Khomba impendulo ebhodini. »",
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
        "explain": "Point at the answer on the board.",
        "explainFr": "Montre la réponse au tableau.",
        "act": {
          "scene": "school",
          "line": "Khomba impendulo ebhodini."
        }
      },
      {
        "id": "zu-k3b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Zulu?",
        "questionFr": "Comment dit-on « Écoutez » en zoulou ?",
        "correctAnswer": "Lalelani",
        "options": [
          "Kancane",
          "Ngiyazi",
          "Lalelani",
          "Thulani"
        ],
        "explain": "\"Lalelani\" = Listen (all of you).",
        "explainFr": "« Lalelani » = Écoutez."
      },
      {
        "id": "zu-k3b2-q19",
        "type": "type-answer",
        "question": "Type \"I don't know\" in Zulu",
        "questionFr": "Écris « Je ne sais pas » en zoulou",
        "correctAnswer": "Angazi",
        "explain": "\"Angazi\" = I do not know; \"Ngiyazi\" = I know.",
        "explainFr": "« Angazi » = je ne sais pas ; « Ngiyazi » = je sais."
      },
      {
        "id": "zu-k3b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I don't understand\" in Zulu?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en zoulou ?",
        "correctAnswer": "Angiqondi",
        "options": [
          "Kancane",
          "Angiqondi",
          "Thulani",
          "Angazi"
        ],
        "explain": "\"Angiqondi\" = I do not understand (qonda = understand, also go straight).",
        "explainFr": "« Angiqondi » = je ne comprends pas (qonda = comprendre, aussi aller droit)."
      }
    ]
  },
  {
    "id": "zu-k3b-3",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Umbuzo nempendulo: questions and answers",
    "titleFr": "Umbuzo nempendulo : questions et réponses",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3b3-q1",
        "type": "multiple-choice",
        "question": "You want to ask Thisha something. What do you say first?",
        "questionFr": "Tu veux demander quelque chose à Thisha. Que dis-tu d'abord ?",
        "correctAnswer": "Ngicela ukubuza umbuzo",
        "options": [
          "Ngicela ukubuza umbuzo",
          "Thulani",
          "Hamba kahle",
          "Lala kahle"
        ],
        "explain": "\"Ngicela ukubuza umbuzo\" = may I ask a question.",
        "explainFr": "« Ngicela ukubuza umbuzo » = puis-je poser une question."
      },
      {
        "id": "zu-k3b3-q2",
        "type": "multiple-choice",
        "question": "What does \"Umbuzo\" mean?",
        "questionFr": "Que veut dire « Umbuzo » ?",
        "correctAnswer": "Question",
        "options": [
          "Answer",
          "Mistake",
          "Try again",
          "Question"
        ],
        "correctAnswerFr": "Question",
        "optionsFr": [
          "Réponse",
          "Erreur",
          "Réessaie",
          "Question"
        ],
        "explain": "\"Umbuzo\" = Question.",
        "explainFr": "« Umbuzo » = Question."
      },
      {
        "id": "zu-k3b3-q3",
        "type": "multiple-choice",
        "question": "What does \"Impendulo\" mean?",
        "questionFr": "Que veut dire « Impendulo » ?",
        "correctAnswer": "Answer",
        "options": [
          "Answer",
          "Mistake",
          "Question",
          "Try again"
        ],
        "correctAnswerFr": "Réponse",
        "optionsFr": [
          "Réponse",
          "Erreur",
          "Question",
          "Réessaie"
        ],
        "explain": "\"Impendulo\" = Answer.",
        "explainFr": "« Impendulo » = Réponse."
      },
      {
        "id": "zu-k3b3-q4",
        "type": "multiple-choice",
        "question": "What does \"Kulungile\" mean?",
        "questionFr": "Que veut dire « Kulungile » ?",
        "correctAnswer": "Right, OK",
        "options": [
          "Right, OK",
          "Try again",
          "Mistake",
          "Ask"
        ],
        "correctAnswerFr": "C'est juste, d'accord",
        "optionsFr": [
          "C'est juste, d'accord",
          "Réessaie",
          "Erreur",
          "Demande"
        ],
        "explain": "\"Kulungile\" = Right, OK.",
        "explainFr": "« Kulungile » = C'est juste, d'accord."
      },
      {
        "id": "zu-k3b3-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Unombuzo? Sukuma.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Unombuzo? Sukuma. »",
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
        "explain": "\"Unombuzo?\" = do you have a question? Stand to ask it.",
        "explainFr": "« Unombuzo ? » = tu as une question ? Lève-toi pour la poser.",
        "act": {
          "scene": "school",
          "line": "Unombuzo? Sukuma."
        }
      },
      {
        "id": "zu-k3b3-q6",
        "type": "multiple-choice",
        "question": "What does \"Iphutha\" mean?",
        "questionFr": "Que veut dire « Iphutha » ?",
        "correctAnswer": "Mistake",
        "options": [
          "Mistake",
          "Try again",
          "Question",
          "Ask"
        ],
        "correctAnswerFr": "Erreur",
        "optionsFr": [
          "Erreur",
          "Réessaie",
          "Question",
          "Demande"
        ],
        "explain": "\"Iphutha\" = Mistake.",
        "explainFr": "« Iphutha » = Erreur."
      },
      {
        "id": "zu-k3b3-q7",
        "type": "multiple-choice",
        "question": "What does \"Buza\" mean?",
        "questionFr": "Que veut dire « Buza » ?",
        "correctAnswer": "Ask",
        "options": [
          "Answer",
          "Right, OK",
          "Ask",
          "Question"
        ],
        "correctAnswerFr": "Demande",
        "optionsFr": [
          "Réponse",
          "C'est juste, d'accord",
          "Demande",
          "Question"
        ],
        "explain": "\"Buza\" = Ask.",
        "explainFr": "« Buza » = Demande."
      },
      {
        "id": "zu-k3b3-q8",
        "type": "multiple-choice",
        "question": "What does \"Zama futhi\" mean?",
        "questionFr": "Que veut dire « Zama futhi » ?",
        "correctAnswer": "Try again",
        "options": [
          "Answer",
          "Right, OK",
          "Question",
          "Try again"
        ],
        "correctAnswerFr": "Réessaie",
        "optionsFr": [
          "Réponse",
          "C'est juste, d'accord",
          "Question",
          "Réessaie"
        ],
        "explain": "\"Zama futhi\" = Try again.",
        "explainFr": "« Zama futhi » = Réessaie."
      },
      {
        "id": "zu-k3b3-q9",
        "type": "multiple-choice",
        "question": "You answer and Thisha says \"Kulungile impela!\" Was it right?",
        "questionFr": "Tu réponds et Thisha dit « Kulungile impela ! » Était-ce juste ?",
        "correctAnswer": "Yes, exactly right",
        "options": [
          "Yes, exactly right",
          "No, it was wrong",
          "She did not hear",
          "It is home time"
        ],
        "correctAnswerFr": "Oui, tout à fait juste",
        "optionsFr": [
          "Oui, tout à fait juste",
          "Non, c'était faux",
          "Elle n'a pas entendu",
          "C'est l'heure de rentrer"
        ]
      },
      {
        "id": "zu-k3b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Answer\" in Zulu?",
        "questionFr": "Comment dit-on « Réponse » en zoulou ?",
        "correctAnswer": "Impendulo",
        "options": [
          "Zama futhi",
          "Buza",
          "Impendulo",
          "Kulungile"
        ],
        "explain": "\"Impendulo\" = Answer.",
        "explainFr": "« Impendulo » = Réponse."
      },
      {
        "id": "zu-k3b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Ask\" in Zulu?",
        "questionFr": "Comment dit-on « Demande » en zoulou ?",
        "correctAnswer": "Buza",
        "options": [
          "Umbuzo",
          "Zama futhi",
          "Buza",
          "Impendulo"
        ],
        "explain": "\"Buza\" = Ask.",
        "explainFr": "« Buza » = Demande."
      },
      {
        "id": "zu-k3b3-q12",
        "type": "type-answer",
        "question": "Type \"Right, OK\" in Zulu",
        "questionFr": "Écris « C'est juste, d'accord » en zoulou",
        "correctAnswer": "Kulungile",
        "explain": "\"Kulungile\" = Right, OK.",
        "explainFr": "« Kulungile » = C'est juste, d'accord."
      },
      {
        "id": "zu-k3b3-q13",
        "type": "multiple-choice",
        "question": "Sipho makes a mistake. Thisha says \"Akunandaba, zama futhi.\" What does she mean?",
        "questionFr": "Sipho fait une erreur. Thisha dit « Akunandaba, zama futhi. » Que veut-elle dire ?",
        "correctAnswer": "Never mind, try again",
        "options": [
          "Never mind, try again",
          "Go home",
          "Be quiet",
          "Sit down"
        ],
        "correctAnswerFr": "Pas grave, réessaie",
        "optionsFr": [
          "Pas grave, réessaie",
          "Rentre",
          "Tais-toi",
          "Assieds-toi"
        ]
      },
      {
        "id": "zu-k3b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Question\" in Zulu?",
        "questionFr": "Comment dit-on « Question » en zoulou ?",
        "correctAnswer": "Umbuzo",
        "options": [
          "Iphutha",
          "Impendulo",
          "Buza",
          "Umbuzo"
        ],
        "explain": "\"Umbuzo\" = Question.",
        "explainFr": "« Umbuzo » = Question."
      },
      {
        "id": "zu-k3b3-q15",
        "type": "type-answer",
        "question": "Type \"Question\" in Zulu",
        "questionFr": "Écris « Question » en zoulou",
        "correctAnswer": "Umbuzo",
        "explain": "\"Umbuzo\" = Question.",
        "explainFr": "« Umbuzo » = Question."
      },
      {
        "id": "zu-k3b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Mistake\" in Zulu?",
        "questionFr": "Comment dit-on « Erreur » en zoulou ?",
        "correctAnswer": "Iphutha",
        "options": [
          "Buza",
          "Kulungile",
          "Iphutha",
          "Impendulo"
        ],
        "explain": "\"Iphutha\" = Mistake.",
        "explainFr": "« Iphutha » = Erreur."
      },
      {
        "id": "zu-k3b3-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bhala impendulo ebhodini.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bhala impendulo ebhodini. »",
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
        "explain": "Write the answer on the board.",
        "explainFr": "Écris la réponse au tableau.",
        "act": {
          "scene": "school",
          "line": "Bhala impendulo ebhodini.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "zu-k3b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Right, OK\" in Zulu?",
        "questionFr": "Comment dit-on « C'est juste, d'accord » en zoulou ?",
        "correctAnswer": "Kulungile",
        "options": [
          "Kulungile",
          "Iphutha",
          "Umbuzo",
          "Buza"
        ],
        "explain": "\"Kulungile\" = Right, OK.",
        "explainFr": "« Kulungile » = C'est juste, d'accord."
      },
      {
        "id": "zu-k3b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Try again\" in Zulu?",
        "questionFr": "Comment dit-on « Réessaie » en zoulou ?",
        "correctAnswer": "Zama futhi",
        "options": [
          "Zama futhi",
          "Umbuzo",
          "Impendulo",
          "Iphutha"
        ],
        "explain": "\"Zama futhi\" = Try again.",
        "explainFr": "« Zama futhi » = Réessaie."
      },
      {
        "id": "zu-k3b3-q20",
        "type": "type-answer",
        "question": "Type \"Answer\" in Zulu",
        "questionFr": "Écris « Réponse » en zoulou",
        "correctAnswer": "Impendulo",
        "explain": "\"Impendulo\" = Answer.",
        "explainFr": "« Impendulo » = Réponse."
      }
    ]
  },
  {
    "id": "zu-k3b-4",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Izinto zesikole: school things",
    "titleFr": "Izinto zesikole : les affaires d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3b4-q1",
        "type": "multiple-choice",
        "question": "What does \"Itafula\" mean?",
        "questionFr": "Que veut dire « Itafula » ?",
        "correctAnswer": "Table",
        "options": [
          "Break time",
          "Table",
          "Pencil",
          "Ruler"
        ],
        "correctAnswerFr": "Table",
        "optionsFr": [
          "Récréation",
          "Table",
          "Crayon",
          "Règle"
        ],
        "explain": "\"Itafula\" = Table.",
        "explainFr": "« Itafula » = Table."
      },
      {
        "id": "zu-k3b4-q2",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Thatha isikhwama, ukhiphe ipensela.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Thatha isikhwama, ukhiphe ipensela. »",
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
        "explain": "\"Ukhiphe\" = and take out. First, take your bag.",
        "explainFr": "« Ukhiphe » = et sors. D'abord, prends ton sac.",
        "act": {
          "scene": "school",
          "line": "Thatha isikhwama, ukhiphe ipensela."
        }
      },
      {
        "id": "zu-k3b4-q3",
        "type": "multiple-choice",
        "question": "What does \"Irabha\" mean?",
        "questionFr": "Que veut dire « Irabha » ?",
        "correctAnswer": "Eraser",
        "options": [
          "Ruler",
          "Break time",
          "Bell",
          "Eraser"
        ],
        "correctAnswerFr": "Gomme",
        "optionsFr": [
          "Règle",
          "Récréation",
          "Cloche",
          "Gomme"
        ],
        "explain": "\"Irabha\" = Eraser.",
        "explainFr": "« Irabha » = Gomme."
      },
      {
        "id": "zu-k3b4-q4",
        "type": "multiple-choice",
        "question": "What does \"Irula\" mean?",
        "questionFr": "Que veut dire « Irula » ?",
        "correctAnswer": "Ruler",
        "options": [
          "Pencil",
          "Table",
          "Eraser",
          "Ruler"
        ],
        "correctAnswerFr": "Règle",
        "optionsFr": [
          "Crayon",
          "Table",
          "Gomme",
          "Règle"
        ],
        "explain": "\"Irula\" = Ruler.",
        "explainFr": "« Irula » = Règle."
      },
      {
        "id": "zu-k3b4-q5",
        "type": "multiple-choice",
        "question": "What does \"Ipensela\" mean?",
        "questionFr": "Que veut dire « Ipensela » ?",
        "correctAnswer": "Pencil",
        "options": [
          "Table",
          "Ruler",
          "Pencil",
          "Bell"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Table",
          "Règle",
          "Crayon",
          "Cloche"
        ],
        "explain": "\"Ipensela\" = Pencil.",
        "explainFr": "« Ipensela » = Crayon."
      },
      {
        "id": "zu-k3b4-q6",
        "type": "multiple-choice",
        "question": "The insimbi rings at 10. What time is it?",
        "questionFr": "L'insimbi sonne à 10 h. Quelle heure est-ce ?",
        "correctAnswer": "Break time",
        "options": [
          "Break time",
          "Bedtime",
          "Market day",
          "Prayer time"
        ],
        "correctAnswerFr": "La récréation",
        "optionsFr": [
          "La récréation",
          "L'heure du coucher",
          "Jour de marché",
          "L'heure de la prière"
        ],
        "talk": {
          "who": "ugo",
          "line": "Insimbi! Yikhefu!",
          "wave": true,
          "reply": "Asihambe!"
        }
      },
      {
        "id": "zu-k3b4-q7",
        "type": "multiple-choice",
        "question": "What does \"Ikhefu\" mean?",
        "questionFr": "Que veut dire « Ikhefu » ?",
        "correctAnswer": "Break time",
        "options": [
          "Pencil",
          "Break time",
          "Table",
          "Bell"
        ],
        "correctAnswerFr": "Récréation",
        "optionsFr": [
          "Crayon",
          "Récréation",
          "Table",
          "Cloche"
        ],
        "explain": "\"Ikhefu\" = Break time.",
        "explainFr": "« Ikhefu » = Récréation."
      },
      {
        "id": "zu-k3b4-q8",
        "type": "multiple-choice",
        "question": "What does \"Insimbi\" mean?",
        "questionFr": "Que veut dire « Insimbi » ?",
        "correctAnswer": "Bell",
        "options": [
          "Pencil",
          "Table",
          "Bell",
          "Eraser"
        ],
        "correctAnswerFr": "Cloche",
        "optionsFr": [
          "Crayon",
          "Table",
          "Cloche",
          "Gomme"
        ],
        "explain": "\"Insimbi\" = iron, metal: the school bell.",
        "explainFr": "« Insimbi » = fer, métal : la cloche de l'école."
      },
      {
        "id": "zu-k3b4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Bell\" in Zulu?",
        "questionFr": "Comment dit-on « Cloche » en zoulou ?",
        "correctAnswer": "Insimbi",
        "options": [
          "Insimbi",
          "Ipensela",
          "Ikhefu",
          "Irula"
        ],
        "explain": "\"Insimbi\" = iron, metal: the school bell.",
        "explainFr": "« Insimbi » = fer, métal : la cloche de l'école."
      },
      {
        "id": "zu-k3b4-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vula incwadi yezindaba.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vula incwadi yezindaba. »",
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
        "explain": "\"Incwadi yezindaba\" = storybook.",
        "explainFr": "« Incwadi yezindaba » = livre d'histoires.",
        "act": {
          "scene": "school",
          "line": "Vula incwadi yezindaba."
        }
      },
      {
        "id": "zu-k3b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Table\" in Zulu?",
        "questionFr": "Comment dit-on « Table » en zoulou ?",
        "correctAnswer": "Itafula",
        "options": [
          "Ipensela",
          "Itafula",
          "Irabha",
          "Insimbi"
        ],
        "explain": "\"Itafula\" = Table.",
        "explainFr": "« Itafula » = Table."
      },
      {
        "id": "zu-k3b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Zulu?",
        "questionFr": "Comment dit-on « Crayon » en zoulou ?",
        "correctAnswer": "Ipensela",
        "options": [
          "Insimbi",
          "Irula",
          "Ipensela",
          "Itafula"
        ],
        "explain": "\"Ipensela\" = Pencil.",
        "explainFr": "« Ipensela » = Crayon."
      },
      {
        "id": "zu-k3b4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Eraser\" in Zulu?",
        "questionFr": "Comment dit-on « Gomme » en zoulou ?",
        "correctAnswer": "Irabha",
        "options": [
          "Irula",
          "Itafula",
          "Irabha",
          "Ipensela"
        ],
        "explain": "\"Irabha\" = Eraser.",
        "explainFr": "« Irabha » = Gomme."
      },
      {
        "id": "zu-k3b4-q14",
        "type": "multiple-choice",
        "question": "You wrote a wrong letter. What do you need?",
        "questionFr": "Tu as écrit une mauvaise lettre. De quoi as-tu besoin ?",
        "correctAnswer": "Irabha",
        "options": [
          "Irabha",
          "Irula",
          "Itafula",
          "Insimbi"
        ]
      },
      {
        "id": "zu-k3b4-q15",
        "type": "type-answer",
        "question": "Type \"Ruler\" in Zulu",
        "questionFr": "Écris « Règle » en zoulou",
        "correctAnswer": "Irula",
        "explain": "\"Irula\" = Ruler.",
        "explainFr": "« Irula » = Règle."
      },
      {
        "id": "zu-k3b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Ruler\" in Zulu?",
        "questionFr": "Comment dit-on « Règle » en zoulou ?",
        "correctAnswer": "Irula",
        "options": [
          "Itafula",
          "Insimbi",
          "Irabha",
          "Irula"
        ],
        "explain": "\"Irula\" = Ruler.",
        "explainFr": "« Irula » = Règle."
      },
      {
        "id": "zu-k3b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Break time\" in Zulu?",
        "questionFr": "Comment dit-on « Récréation » en zoulou ?",
        "correctAnswer": "Ikhefu",
        "options": [
          "Ikhefu",
          "Insimbi",
          "Irabha",
          "Itafula"
        ],
        "explain": "\"Ikhefu\" = Break time.",
        "explainFr": "« Ikhefu » = Récréation."
      },
      {
        "id": "zu-k3b4-q18",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sukuma, uphume ekilasini.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sukuma, uphume ekilasini. »",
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
        "explain": "\"Uphume ekilasini\" = and go out of the class. Stand up first!",
        "explainFr": "« Uphume ekilasini » = et sors de la classe. Lève-toi d'abord !",
        "act": {
          "scene": "school",
          "line": "Sukuma, uphume ekilasini."
        }
      },
      {
        "id": "zu-k3b4-q19",
        "type": "type-answer",
        "question": "Type \"Table\" in Zulu",
        "questionFr": "Écris « Table » en zoulou",
        "correctAnswer": "Itafula",
        "explain": "\"Itafula\" = Table.",
        "explainFr": "« Itafula » = Table."
      },
      {
        "id": "zu-k3b4-q20",
        "type": "type-answer",
        "question": "Type \"Eraser\" in Zulu",
        "questionFr": "Écris « Gomme » en zoulou",
        "correctAnswer": "Irabha",
        "explain": "\"Irabha\" = Eraser.",
        "explainFr": "« Irabha » = Gomme."
      }
    ]
  },
  {
    "id": "zu-k3b-5",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the classroom chest",
    "titleFr": "Révision : le coffre de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3b5-q1",
        "type": "multiple-choice",
        "question": "What does \"Umbuzo\" mean?",
        "questionFr": "Que veut dire « Umbuzo » ?",
        "correctAnswer": "Question",
        "options": [
          "Answer",
          "Mistake",
          "Try again",
          "Question"
        ],
        "correctAnswerFr": "Question",
        "optionsFr": [
          "Réponse",
          "Erreur",
          "Réessaie",
          "Question"
        ],
        "explain": "\"Umbuzo\" = Question.",
        "explainFr": "« Umbuzo » = Question."
      },
      {
        "id": "zu-k3b5-q2",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Zulu",
        "questionFr": "Écris « Taisez-vous » en zoulou",
        "correctAnswer": "Thulani",
        "explain": "\"Thulani\" = Be quiet (all of you).",
        "explainFr": "« Thulani » = Taisez-vous."
      },
      {
        "id": "zu-k3b5-q3",
        "type": "multiple-choice",
        "question": "Zulu is written in which letters?",
        "questionFr": "Le zoulou s'écrit avec quelles lettres ?",
        "correctAnswer": "Latin letters (a b c)",
        "options": [
          "Latin letters (a b c)",
          "Only Arabic letters",
          "Chinese characters",
          "It is never written"
        ],
        "correctAnswerFr": "Lettres latines (a b c)",
        "optionsFr": [
          "Lettres latines (a b c)",
          "Seulement en lettres arabes",
          "Caractères chinois",
          "Il ne s'écrit jamais"
        ],
        "explain": "Zulu is written in Latin letters; the clicks get their own letters: c, q and x.",
        "explainFr": "Le zoulou s'écrit en lettres latines ; les clics ont leurs propres lettres : c, q et x."
      },
      {
        "id": "zu-k3b5-q4",
        "type": "type-answer",
        "question": "Type \"Write\" in Zulu",
        "questionFr": "Écris « Écrire » en zoulou",
        "correctAnswer": "Bhala",
        "explain": "\"Bhala\" = Write.",
        "explainFr": "« Bhala » = Écrire."
      },
      {
        "id": "zu-k3b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Ask\" in Zulu?",
        "questionFr": "Comment dit-on « Demande » en zoulou ?",
        "correctAnswer": "Buza",
        "options": [
          "Umbuzo",
          "Zama futhi",
          "Buza",
          "Impendulo"
        ],
        "explain": "\"Buza\" = Ask.",
        "explainFr": "« Buza » = Demande."
      },
      {
        "id": "zu-k3b5-q6",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Hlalani phansi, nilalele.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Hlalani phansi, nilalele. »",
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
        "explain": "\"Nilalele\" = and listen (all of you).",
        "explainFr": "« Nilalele » = et écoutez.",
        "act": {
          "scene": "school",
          "line": "Hlalani phansi, nilalele.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "zu-k3b5-q7",
        "type": "type-answer",
        "question": "Type \"Table\" in Zulu",
        "questionFr": "Écris « Table » en zoulou",
        "correctAnswer": "Itafula",
        "explain": "\"Itafula\" = Table.",
        "explainFr": "« Itafula » = Table."
      },
      {
        "id": "zu-k3b5-q8",
        "type": "multiple-choice",
        "question": "What does \"Irabha\" mean?",
        "questionFr": "Que veut dire « Irabha » ?",
        "correctAnswer": "Eraser",
        "options": [
          "Ruler",
          "Break time",
          "Bell",
          "Eraser"
        ],
        "correctAnswerFr": "Gomme",
        "optionsFr": [
          "Règle",
          "Récréation",
          "Cloche",
          "Gomme"
        ],
        "explain": "\"Irabha\" = Eraser.",
        "explainFr": "« Irabha » = Gomme."
      },
      {
        "id": "zu-k3b5-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Unombuzo? Sukuma.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Unombuzo? Sukuma. »",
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
        "explain": "\"Unombuzo?\" = do you have a question? Stand to ask it.",
        "explainFr": "« Unombuzo ? » = tu as une question ? Lève-toi pour la poser.",
        "act": {
          "scene": "school",
          "line": "Unombuzo? Sukuma."
        }
      },
      {
        "id": "zu-k3b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Right, OK\" in Zulu?",
        "questionFr": "Comment dit-on « C'est juste, d'accord » en zoulou ?",
        "correctAnswer": "Kulungile",
        "options": [
          "Kulungile",
          "Iphutha",
          "Umbuzo",
          "Buza"
        ],
        "explain": "\"Kulungile\" = Right, OK.",
        "explainFr": "« Kulungile » = C'est juste, d'accord."
      },
      {
        "id": "zu-k3b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Table\" in Zulu?",
        "questionFr": "Comment dit-on « Table » en zoulou ?",
        "correctAnswer": "Itafula",
        "options": [
          "Ipensela",
          "Itafula",
          "Irabha",
          "Insimbi"
        ],
        "explain": "\"Itafula\" = Table.",
        "explainFr": "« Itafula » = Table."
      },
      {
        "id": "zu-k3b5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Zulu?",
        "questionFr": "Comment dit-on « Écrire » en zoulou ?",
        "correctAnswer": "Bhala",
        "options": [
          "Amagama",
          "Ipeni",
          "Bhala",
          "Funda"
        ],
        "explain": "\"Bhala\" = Write.",
        "explainFr": "« Bhala » = Écrire."
      },
      {
        "id": "zu-k3b5-q13",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Zulu",
        "questionFr": "Écris « Écoutez » en zoulou",
        "correctAnswer": "Lalelani",
        "explain": "\"Lalelani\" = Listen (all of you).",
        "explainFr": "« Lalelani » = Écoutez."
      },
      {
        "id": "zu-k3b5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Zulu?",
        "questionFr": "Comment dit-on « Je sais » en zoulou ?",
        "correctAnswer": "Ngiyazi",
        "options": [
          "Ngiyazi",
          "Lalelani",
          "Thulani",
          "Angazi"
        ],
        "explain": "\"Ngiyazi\" = I know.",
        "explainFr": "« Ngiyazi » = Je sais."
      },
      {
        "id": "zu-k3b5-q15",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bhala igama lakho ebhodini.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bhala igama lakho ebhodini. »",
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
        "explain": "\"Bhala\" = write.",
        "explainFr": "« Bhala » = écris.",
        "act": {
          "scene": "school",
          "line": "Bhala igama lakho ebhodini.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "zu-k3b5-q16",
        "type": "multiple-choice",
        "question": "What does \"Zama futhi\" mean?",
        "questionFr": "Que veut dire « Zama futhi » ?",
        "correctAnswer": "Try again",
        "options": [
          "Answer",
          "Right, OK",
          "Question",
          "Try again"
        ],
        "correctAnswerFr": "Réessaie",
        "optionsFr": [
          "Réponse",
          "C'est juste, d'accord",
          "Question",
          "Réessaie"
        ],
        "explain": "\"Zama futhi\" = Try again.",
        "explainFr": "« Zama futhi » = Réessaie."
      },
      {
        "id": "zu-k3b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Exercise book\" in Zulu?",
        "questionFr": "Comment dit-on « Cahier » en zoulou ?",
        "correctAnswer": "Ibhuku",
        "options": [
          "Uhlamvu",
          "Amagama",
          "Ipeni",
          "Ibhuku"
        ],
        "explain": "\"Ibhuku\" = Exercise book.",
        "explainFr": "« Ibhuku » = Cahier."
      },
      {
        "id": "zu-k3b5-q18",
        "type": "multiple-choice",
        "question": "Thisha speaks too fast. What do you ask?",
        "questionFr": "Thisha parle trop vite. Que demandes-tu ?",
        "correctAnswer": "Kancane, ngicela",
        "options": [
          "Kancane, ngicela",
          "Ngokushesha, ngicela",
          "Hamba kahle",
          "Siyakwamukela"
        ]
      },
      {
        "id": "zu-k3b5-q19",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sukuma, uphume ekilasini.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sukuma, uphume ekilasini. »",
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
        "explain": "\"Uphume ekilasini\" = and go out of the class. Stand up first!",
        "explainFr": "« Uphume ekilasini » = et sors de la classe. Lève-toi d'abord !",
        "act": {
          "scene": "school",
          "line": "Sukuma, uphume ekilasini."
        }
      },
      {
        "id": "zu-k3b5-q20",
        "type": "multiple-choice",
        "question": "What does \"Insimbi\" mean?",
        "questionFr": "Que veut dire « Insimbi » ?",
        "correctAnswer": "Bell",
        "options": [
          "Pencil",
          "Table",
          "Bell",
          "Eraser"
        ],
        "correctAnswerFr": "Cloche",
        "optionsFr": [
          "Crayon",
          "Table",
          "Cloche",
          "Gomme"
        ],
        "explain": "\"Insimbi\" = iron, metal: the school bell.",
        "explainFr": "« Insimbi » = fer, métal : la cloche de l'école."
      }
    ]
  },
  {
    "id": "zu-k3b-6",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Ekilasini: a day in class",
    "titleFr": "Ekilasini : une journée en classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3b6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sanibonani! Hlalani phansi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sanibonani! Hlalani phansi. »",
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
        "explain": "Class starts.",
        "explainFr": "La classe commence.",
        "act": {
          "scene": "school",
          "line": "Sanibonani! Hlalani phansi.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "zu-k3b6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Letter (of the alphabet)\" in Zulu?",
        "questionFr": "Comment dit-on « Lettre (de l'alphabet) » en zoulou ?",
        "correctAnswer": "Uhlamvu",
        "options": [
          "Ibhuku",
          "Ipeni",
          "Uhlamvu",
          "Funda"
        ],
        "explain": "\"Uhlamvu\" = Letter (of the alphabet).",
        "explainFr": "« Uhlamvu » = Lettre (de l'alphabet)."
      },
      {
        "id": "zu-k3b6-q3",
        "type": "multiple-choice",
        "question": "What does \"Kancane\" mean?",
        "questionFr": "Que veut dire « Kancane » ?",
        "correctAnswer": "Slowly",
        "options": [
          "Slowly",
          "I know",
          "I don't understand",
          "I don't know"
        ],
        "correctAnswerFr": "Lentement",
        "optionsFr": [
          "Lentement",
          "Je sais",
          "Je ne comprends pas",
          "Je ne sais pas"
        ],
        "explain": "\"Kancane\" = Slowly.",
        "explainFr": "« Kancane » = Lentement."
      },
      {
        "id": "zu-k3b6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Vula incwadi, uyifunde.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Vula incwadi, uyifunde. »",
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
        "explain": "Reading time.",
        "explainFr": "L'heure de la lecture.",
        "act": {
          "scene": "school",
          "line": "Vula incwadi, uyifunde."
        }
      },
      {
        "id": "zu-k3b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"I don't understand\" in Zulu?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en zoulou ?",
        "correctAnswer": "Angiqondi",
        "options": [
          "Kancane",
          "Angiqondi",
          "Thulani",
          "Angazi"
        ],
        "explain": "\"Angiqondi\" = I do not understand (qonda = understand, also go straight).",
        "explainFr": "« Angiqondi » = je ne comprends pas (qonda = comprendre, aussi aller droit)."
      },
      {
        "id": "zu-k3b6-q6",
        "type": "multiple-choice",
        "question": "What does \"Amagama\" mean?",
        "questionFr": "Que veut dire « Amagama » ?",
        "correctAnswer": "Words, names",
        "options": [
          "Write",
          "Read, learn",
          "Words, names",
          "Pen"
        ],
        "correctAnswerFr": "Mots, noms",
        "optionsFr": [
          "Écrire",
          "Lire, apprendre",
          "Mots, noms",
          "Stylo"
        ],
        "explain": "\"Igama\" = name AND word; many: \"amagama\".",
        "explainFr": "« Igama » = nom ET mot ; plusieurs : « amagama »."
      },
      {
        "id": "zu-k3b6-q7",
        "type": "multiple-choice",
        "question": "Thisha: \"Lithini igama elithi ibhodi?\" What is she asking?",
        "questionFr": "Thisha : « Lithini igama elithi ibhodi ? » Que demande-t-elle ?",
        "correctAnswer": "What the word ibhodi means",
        "options": [
          "What the word ibhodi means",
          "Where the board is",
          "Who wrote it",
          "How old you are"
        ],
        "correctAnswerFr": "Ce que veut dire le mot ibhodi",
        "optionsFr": [
          "Ce que veut dire le mot ibhodi",
          "Où est le tableau",
          "Qui l'a écrit",
          "Quel âge tu as"
        ]
      },
      {
        "id": "zu-k3b6-q8",
        "type": "multiple-choice",
        "question": "What does \"Itafula\" mean?",
        "questionFr": "Que veut dire « Itafula » ?",
        "correctAnswer": "Table",
        "options": [
          "Break time",
          "Table",
          "Pencil",
          "Ruler"
        ],
        "correctAnswerFr": "Table",
        "optionsFr": [
          "Récréation",
          "Table",
          "Crayon",
          "Règle"
        ],
        "explain": "\"Itafula\" = Table.",
        "explainFr": "« Itafula » = Table."
      },
      {
        "id": "zu-k3b6-q9",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Zulu",
        "questionFr": "Écris « Taisez-vous » en zoulou",
        "correctAnswer": "Thulani",
        "explain": "\"Thulani\" = Be quiet (all of you).",
        "explainFr": "« Thulani » = Taisez-vous."
      },
      {
        "id": "zu-k3b6-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Bhala igama lakho ebhodini.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Bhala igama lakho ebhodini. »",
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
        "explain": "Your turn at the board.",
        "explainFr": "Ton tour au tableau.",
        "act": {
          "scene": "school",
          "line": "Bhala igama lakho ebhodini.",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "zu-k3b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Mistake\" in Zulu?",
        "questionFr": "Comment dit-on « Erreur » en zoulou ?",
        "correctAnswer": "Iphutha",
        "options": [
          "Buza",
          "Kulungile",
          "Iphutha",
          "Impendulo"
        ],
        "explain": "\"Iphutha\" = Mistake.",
        "explainFr": "« Iphutha » = Erreur."
      },
      {
        "id": "zu-k3b6-q12",
        "type": "multiple-choice",
        "question": "Sipho makes a mistake. Thisha says \"Akunandaba, zama futhi.\" What does she mean?",
        "questionFr": "Sipho fait une erreur. Thisha dit « Akunandaba, zama futhi. » Que veut-elle dire ?",
        "correctAnswer": "Never mind, try again",
        "options": [
          "Never mind, try again",
          "Go home",
          "Be quiet",
          "Sit down"
        ],
        "correctAnswerFr": "Pas grave, réessaie",
        "optionsFr": [
          "Pas grave, réessaie",
          "Rentre",
          "Tais-toi",
          "Assieds-toi"
        ]
      },
      {
        "id": "zu-k3b6-q13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sula ibhodi, ngicela.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sula ibhodi, ngicela. »",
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
        "explain": "Clean the board.",
        "explainFr": "Efface le tableau.",
        "act": {
          "scene": "school",
          "line": "Sula ibhodi, ngicela."
        }
      },
      {
        "id": "zu-k3b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Pen\" in Zulu?",
        "questionFr": "Comment dit-on « Stylo » en zoulou ?",
        "correctAnswer": "Ipeni",
        "options": [
          "Ipeni",
          "Bhala",
          "Uhlamvu",
          "Amagama"
        ],
        "explain": "\"Ipeni\" = Pen.",
        "explainFr": "« Ipeni » = Stylo."
      },
      {
        "id": "zu-k3b6-q15",
        "type": "multiple-choice",
        "question": "What does \"Ipeni\" mean?",
        "questionFr": "Que veut dire « Ipeni » ?",
        "correctAnswer": "Pen",
        "options": [
          "Exercise book",
          "Read, learn",
          "Pen",
          "Words, names"
        ],
        "correctAnswerFr": "Stylo",
        "optionsFr": [
          "Cahier",
          "Lire, apprendre",
          "Stylo",
          "Mots, noms"
        ],
        "explain": "\"Ipeni\" = Pen.",
        "explainFr": "« Ipeni » = Stylo."
      },
      {
        "id": "zu-k3b6-q16",
        "type": "multiple-choice",
        "question": "The bell rings! What does Sipho shout?",
        "questionFr": "La cloche sonne ! Que crie Sipho ?",
        "correctAnswer": "Yikhefu!",
        "options": [
          "Yikhefu!",
          "Thulani!",
          "Angazi!",
          "Ekhaya!"
        ]
      },
      {
        "id": "zu-k3b6-q17",
        "type": "type-answer",
        "question": "Type \"Question\" in Zulu",
        "questionFr": "Écris « Question » en zoulou",
        "correctAnswer": "Umbuzo",
        "explain": "\"Umbuzo\" = Question.",
        "explainFr": "« Umbuzo » = Question."
      },
      {
        "id": "zu-k3b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Write\" in Zulu?",
        "questionFr": "Comment dit-on « Écrire » en zoulou ?",
        "correctAnswer": "Bhala",
        "options": [
          "Amagama",
          "Ipeni",
          "Bhala",
          "Funda"
        ],
        "explain": "\"Bhala\" = Write.",
        "explainFr": "« Bhala » = Écrire."
      },
      {
        "id": "zu-k3b6-q19",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Hambani kahle! Thatha isikhwama sakho.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Hambani kahle! Thatha isikhwama sakho. »",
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
        "explain": "Home time.",
        "explainFr": "L'heure de rentrer.",
        "act": {
          "scene": "school",
          "line": "Hambani kahle! Thatha isikhwama sakho."
        }
      },
      {
        "id": "zu-k3b6-q20",
        "type": "multiple-choice",
        "question": "Thisha speaks too fast. What do you ask?",
        "questionFr": "Thisha parle trop vite. Que demandes-tu ?",
        "correctAnswer": "Kancane, ngicela",
        "options": [
          "Kancane, ngicela",
          "Ngokushesha, ngicela",
          "Hamba kahle",
          "Siyakwamukela"
        ]
      }
    ]
  },
  {
    "id": "zu-k3b-7",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Isivivinyo sekilasi: the classroom test",
    "titleFr": "Isivivinyo sekilasi : l'épreuve de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3b7-q1",
        "type": "multiple-choice",
        "question": "The classroom test. Thisha asks something you do not understand. What do you say?",
        "questionFr": "L'épreuve de la classe. Thisha demande quelque chose que tu ne comprends pas. Que dis-tu ?",
        "correctAnswer": "Angiqondi, ngicela uphinde",
        "options": [
          "Angiqondi, ngicela uphinde",
          "Thulani",
          "Yikhefu",
          "Hamba kahle"
        ]
      },
      {
        "id": "zu-k3b7-m1",
        "type": "multiple-choice",
        "question": "What does \"Insimbi\" mean?",
        "questionFr": "Que veut dire « Insimbi » ?",
        "correctAnswer": "Bell",
        "options": [
          "Pencil",
          "Table",
          "Bell",
          "Eraser"
        ],
        "correctAnswerFr": "Cloche",
        "optionsFr": [
          "Crayon",
          "Table",
          "Cloche",
          "Gomme"
        ],
        "explain": "\"Insimbi\" = iron, metal: the school bell.",
        "explainFr": "« Insimbi » = fer, métal : la cloche de l'école."
      },
      {
        "id": "zu-k3b7-m2",
        "type": "multiple-choice",
        "question": "What does \"Funda\" mean?",
        "questionFr": "Que veut dire « Funda » ?",
        "correctAnswer": "Read, learn",
        "options": [
          "Read, learn",
          "Words, names",
          "Write",
          "Pen"
        ],
        "correctAnswerFr": "Lire, apprendre",
        "optionsFr": [
          "Lire, apprendre",
          "Mots, noms",
          "Écrire",
          "Stylo"
        ],
        "explain": "\"Funda\" = read AND learn: a student is umfundi.",
        "explainFr": "« Funda » = lire ET apprendre : un élève est umfundi."
      },
      {
        "id": "zu-k3b7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Zulu?",
        "questionFr": "Comment dit-on « Crayon » en zoulou ?",
        "correctAnswer": "Ipensela",
        "options": [
          "Insimbi",
          "Irula",
          "Ipensela",
          "Itafula"
        ],
        "explain": "\"Ipensela\" = Pencil.",
        "explainFr": "« Ipensela » = Crayon."
      },
      {
        "id": "zu-k3b7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly\" in Zulu?",
        "questionFr": "Comment dit-on « Lentement » en zoulou ?",
        "correctAnswer": "Kancane",
        "options": [
          "Lalelani",
          "Ngiyazi",
          "Angiqondi",
          "Kancane"
        ],
        "explain": "\"Kancane\" = Slowly.",
        "explainFr": "« Kancane » = Lentement."
      },
      {
        "id": "zu-k3b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Question\" in Zulu?",
        "questionFr": "Comment dit-on « Question » en zoulou ?",
        "correctAnswer": "Umbuzo",
        "options": [
          "Iphutha",
          "Impendulo",
          "Buza",
          "Umbuzo"
        ],
        "explain": "\"Umbuzo\" = Question.",
        "explainFr": "« Umbuzo » = Question."
      },
      {
        "id": "zu-k3b7-m6",
        "type": "multiple-choice",
        "question": "How do you say \"Exercise book\" in Zulu?",
        "questionFr": "Comment dit-on « Cahier » en zoulou ?",
        "correctAnswer": "Ibhuku",
        "options": [
          "Uhlamvu",
          "Amagama",
          "Ipeni",
          "Ibhuku"
        ],
        "explain": "\"Ibhuku\" = Exercise book.",
        "explainFr": "« Ibhuku » = Cahier."
      },
      {
        "id": "zu-k3b7-m7",
        "type": "type-answer",
        "question": "Type \"Read, learn\" in Zulu",
        "questionFr": "Écris « Lire, apprendre » en zoulou",
        "correctAnswer": "Funda",
        "explain": "\"Funda\" = read AND learn: a student is umfundi.",
        "explainFr": "« Funda » = lire ET apprendre : un élève est umfundi."
      },
      {
        "id": "zu-k3b7-m8",
        "type": "multiple-choice",
        "question": "What does \"Umbuzo\" mean?",
        "questionFr": "Que veut dire « Umbuzo » ?",
        "correctAnswer": "Question",
        "options": [
          "Answer",
          "Mistake",
          "Try again",
          "Question"
        ],
        "correctAnswerFr": "Question",
        "optionsFr": [
          "Réponse",
          "Erreur",
          "Réessaie",
          "Question"
        ],
        "explain": "\"Umbuzo\" = Question.",
        "explainFr": "« Umbuzo » = Question."
      },
      {
        "id": "zu-k3b7-m9",
        "type": "multiple-choice",
        "question": "You wrote a wrong letter. What do you need?",
        "questionFr": "Tu as écrit une mauvaise lettre. De quoi as-tu besoin ?",
        "correctAnswer": "Irabha",
        "options": [
          "Irabha",
          "Irula",
          "Itafula",
          "Insimbi"
        ]
      },
      {
        "id": "zu-k3b7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Answer\" in Zulu?",
        "questionFr": "Comment dit-on « Réponse » en zoulou ?",
        "correctAnswer": "Impendulo",
        "options": [
          "Zama futhi",
          "Buza",
          "Impendulo",
          "Kulungile"
        ],
        "explain": "\"Impendulo\" = Answer.",
        "explainFr": "« Impendulo » = Réponse."
      },
      {
        "id": "zu-k3b7-m11",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Hambani kahle! Thatha isikhwama sakho.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Hambani kahle! Thatha isikhwama sakho. »",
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
        "explain": "Home time.",
        "explainFr": "L'heure de rentrer.",
        "act": {
          "scene": "school",
          "line": "Hambani kahle! Thatha isikhwama sakho."
        }
      },
      {
        "id": "zu-k3b7-m12",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sanibonani! Hlalani phansi.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sanibonani! Hlalani phansi. »",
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
        "explain": "Class starts.",
        "explainFr": "La classe commence.",
        "act": {
          "scene": "school",
          "line": "Sanibonani! Hlalani phansi.",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "zu-k3b7-m13",
        "type": "type-answer",
        "question": "Type \"Table\" in Zulu",
        "questionFr": "Écris « Table » en zoulou",
        "correctAnswer": "Itafula",
        "explain": "\"Itafula\" = Table.",
        "explainFr": "« Itafula » = Table."
      },
      {
        "id": "zu-k3b7-m14",
        "type": "multiple-choice",
        "question": "What does \"Iphutha\" mean?",
        "questionFr": "Que veut dire « Iphutha » ?",
        "correctAnswer": "Mistake",
        "options": [
          "Mistake",
          "Try again",
          "Question",
          "Ask"
        ],
        "correctAnswerFr": "Erreur",
        "optionsFr": [
          "Erreur",
          "Réessaie",
          "Question",
          "Demande"
        ],
        "explain": "\"Iphutha\" = Mistake.",
        "explainFr": "« Iphutha » = Erreur."
      },
      {
        "id": "zu-k3b7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Read, learn\" in Zulu?",
        "questionFr": "Comment dit-on « Lire, apprendre » en zoulou ?",
        "correctAnswer": "Funda",
        "options": [
          "Bhala",
          "Amagama",
          "Ibhuku",
          "Funda"
        ],
        "explain": "\"Funda\" = read AND learn: a student is umfundi.",
        "explainFr": "« Funda » = lire ET apprendre : un élève est umfundi."
      },
      {
        "id": "zu-k3b7-m16",
        "type": "multiple-choice",
        "question": "Thisha asks a question and you have no idea. What do you say?",
        "questionFr": "Thisha pose une question et tu n'en as aucune idée. Que dis-tu ?",
        "correctAnswer": "Angazi",
        "options": [
          "Angazi",
          "Ngiyazi",
          "Yebo",
          "Ekhaya"
        ]
      },
      {
        "id": "zu-k3b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"I don't understand\" in Zulu?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en zoulou ?",
        "correctAnswer": "Angiqondi",
        "options": [
          "Kancane",
          "Angiqondi",
          "Thulani",
          "Angazi"
        ],
        "explain": "\"Angiqondi\" = I do not understand (qonda = understand, also go straight).",
        "explainFr": "« Angiqondi » = je ne comprends pas (qonda = comprendre, aussi aller droit)."
      },
      {
        "id": "zu-k3b7-m18",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Zulu",
        "questionFr": "Écris « Écoutez » en zoulou",
        "correctAnswer": "Lalelani",
        "explain": "\"Lalelani\" = Listen (all of you).",
        "explainFr": "« Lalelani » = Écoutez."
      },
      {
        "id": "zu-k3b7-q20",
        "type": "multiple-choice",
        "question": "Thisha: \"Ufunde kahle!\" What did you do?",
        "questionFr": "Thisha : « Ufunde kahle ! » Qu'as-tu fait ?",
        "correctAnswer": "You read well",
        "options": [
          "You read well",
          "You ran fast",
          "You sang loudly",
          "You ate everything"
        ],
        "correctAnswerFr": "Tu as bien lu",
        "optionsFr": [
          "Tu as bien lu",
          "Tu as couru vite",
          "Tu as chanté fort",
          "Tu as tout mangé"
        ]
      }
    ]
  },
  {
    "id": "zu-k3c-1",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Ishumi nanye: numbers 8-15",
    "titleFr": "Ishumi nanye : les nombres 8-15",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3c1-q1",
        "type": "multiple-choice",
        "question": "How do you make 11 in Zulu?",
        "questionFr": "Comment dit-on 11 en zoulou ?",
        "correctAnswer": "Ten and one",
        "options": [
          "Ten and one",
          "Two ones",
          "Twelve minus one",
          "It has its own word"
        ],
        "correctAnswerFr": "Dix et un",
        "optionsFr": [
          "Dix et un",
          "Deux uns",
          "Douze moins un",
          "Il a son propre mot"
        ],
        "explain": "11 = ishumi nanye (ten and one), 12 = ishumi nambili ... up to 19.",
        "explainFr": "11 = ishumi nanye (dix et un), 12 = ishumi nambili ... jusqu'à 19."
      },
      {
        "id": "zu-k3c1-q2",
        "type": "multiple-choice",
        "question": "What does \"Isishiyagalombili\" mean?",
        "questionFr": "Que veut dire « Isishiyagalombili » ?",
        "correctAnswer": "Eight",
        "options": [
          "Nine",
          "Fifteen",
          "Twelve",
          "Eight"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Neuf",
          "Quinze",
          "Douze",
          "Huit"
        ],
        "explain": "\"Isishiyagalombili\" = eight: \"leave out two\" (of ten).",
        "explainFr": "« Isishiyagalombili » = huit : « en laisser deux »."
      },
      {
        "id": "zu-k3c1-q3",
        "type": "multiple-choice",
        "question": "What does \"Isishiyagalolunye\" mean?",
        "questionFr": "Que veut dire « Isishiyagalolunye » ?",
        "correctAnswer": "Nine",
        "options": [
          "Nine",
          "Fifteen",
          "Eleven",
          "Twelve"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Neuf",
          "Quinze",
          "Onze",
          "Douze"
        ],
        "explain": "\"Isishiyagalolunye\" = nine: \"leave out one\".",
        "explainFr": "« Isishiyagalolunye » = neuf : « en laisser un »."
      },
      {
        "id": "zu-k3c1-q4",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nanye\" mean?",
        "questionFr": "Que veut dire « Ishumi nanye » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Eight",
          "Eleven",
          "Nine",
          "Twelve"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Huit",
          "Onze",
          "Neuf",
          "Douze"
        ],
        "explain": "\"Ishumi nanye\" = ten and one: eleven.",
        "explainFr": "« Ishumi nanye » = dix et un : onze."
      },
      {
        "id": "zu-k3c1-q5",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Nginike obhanana abayisishiyagalombili.\" Give the right number.",
        "questionFr": "Nomsa demande : « Nginike obhanana abayisishiyagalombili. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Isishiyagalombili\" = eight.",
        "explainFr": "« Isishiyagalombili » = huit.",
        "act": {
          "scene": "food",
          "line": "Nginike obhanana abayisishiyagalombili.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "zu-k3c1-q6",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nambili\" mean?",
        "questionFr": "Que veut dire « Ishumi nambili » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Eleven",
          "Nine",
          "Twelve",
          "Fifteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Onze",
          "Neuf",
          "Douze",
          "Quinze"
        ],
        "explain": "\"Ishumi nambili\" = Twelve.",
        "explainFr": "« Ishumi nambili » = Douze."
      },
      {
        "id": "zu-k3c1-q7",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nantathu\" mean?",
        "questionFr": "Que veut dire « Ishumi nantathu » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Thirteen",
          "Nine",
          "Eleven",
          "Twelve"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Treize",
          "Neuf",
          "Onze",
          "Douze"
        ],
        "explain": "\"Ishumi nantathu\" = Thirteen.",
        "explainFr": "« Ishumi nantathu » = Treize."
      },
      {
        "id": "zu-k3c1-q8",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nanhlanu\" mean?",
        "questionFr": "Que veut dire « Ishumi nanhlanu » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Nine",
          "Thirteen",
          "Eight",
          "Fifteen"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Neuf",
          "Treize",
          "Huit",
          "Quinze"
        ],
        "explain": "\"Ishumi nanhlanu\" = Fifteen.",
        "explainFr": "« Ishumi nanhlanu » = Quinze."
      },
      {
        "id": "zu-k3c1-q9",
        "type": "multiple-choice",
        "question": "Mkhulu Ndlovu asks: \"Opelepele abayisishiyagalolunye, ngicela.\" Give the right number.",
        "questionFr": "Mkhulu Ndlovu demande : « Opelepele abayisishiyagalolunye, ngicela. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Isishiyagalolunye\" = nine.",
        "explainFr": "« Isishiyagalolunye » = neuf.",
        "act": {
          "scene": "food",
          "line": "Opelepele abayisishiyagalolunye, ngicela.",
          "npc": "elder",
          "count": "pepper"
        }
      },
      {
        "id": "zu-k3c1-q10",
        "type": "type-answer",
        "question": "Type \"Nine\" in Zulu",
        "questionFr": "Écris « Neuf » en zoulou",
        "correctAnswer": "Isishiyagalolunye",
        "explain": "\"Isishiyagalolunye\" = nine: \"leave out one\".",
        "explainFr": "« Isishiyagalolunye » = neuf : « en laisser un »."
      },
      {
        "id": "zu-k3c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Zulu?",
        "questionFr": "Comment dit-on « Quinze » en zoulou ?",
        "correctAnswer": "Ishumi nanhlanu",
        "options": [
          "Ishumi nanhlanu",
          "Ishumi nantathu",
          "Ishumi nambili",
          "Isishiyagalombili"
        ],
        "explain": "\"Ishumi nanhlanu\" = Fifteen.",
        "explainFr": "« Ishumi nanhlanu » = Quinze."
      },
      {
        "id": "zu-k3c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Zulu?",
        "questionFr": "Comment dit-on « Onze » en zoulou ?",
        "correctAnswer": "Ishumi nanye",
        "options": [
          "Ishumi nanye",
          "Isishiyagalombili",
          "Isishiyagalolunye",
          "Ishumi nantathu"
        ],
        "explain": "\"Ishumi nanye\" = ten and one: eleven.",
        "explainFr": "« Ishumi nanye » = dix et un : onze."
      },
      {
        "id": "zu-k3c1-q13",
        "type": "multiple-choice",
        "question": "Nomsa: \"Obhanana abayishumi nambili.\" How many?",
        "questionFr": "Nomsa : « Obhanana abayishumi nambili. » Combien ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "10",
          "20"
        ]
      },
      {
        "id": "zu-k3c1-q14",
        "type": "type-answer",
        "question": "Type \"Eight\" in Zulu",
        "questionFr": "Écris « Huit » en zoulou",
        "correctAnswer": "Isishiyagalombili",
        "explain": "\"Isishiyagalombili\" = eight: \"leave out two\" (of ten).",
        "explainFr": "« Isishiyagalombili » = huit : « en laisser deux »."
      },
      {
        "id": "zu-k3c1-q15",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Zulu",
        "questionFr": "Écris « Onze » en zoulou",
        "correctAnswer": "Ishumi nanye",
        "explain": "\"Ishumi nanye\" = ten and one: eleven.",
        "explainFr": "« Ishumi nanye » = dix et un : onze."
      },
      {
        "id": "zu-k3c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Zulu?",
        "questionFr": "Comment dit-on « Neuf » en zoulou ?",
        "correctAnswer": "Isishiyagalolunye",
        "options": [
          "Isishiyagalolunye",
          "Isishiyagalombili",
          "Ishumi nambili",
          "Ishumi nanhlanu"
        ],
        "explain": "\"Isishiyagalolunye\" = nine: \"leave out one\".",
        "explainFr": "« Isishiyagalolunye » = neuf : « en laisser un »."
      },
      {
        "id": "zu-k3c1-q17",
        "type": "multiple-choice",
        "question": "Which number is \"ishumi nanhlanu\"?",
        "questionFr": "Quel nombre est « ishumi nanhlanu » ?",
        "correctAnswer": "15",
        "options": [
          "15",
          "5",
          "50",
          "14"
        ]
      },
      {
        "id": "zu-k3c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Zulu?",
        "questionFr": "Comment dit-on « Douze » en zoulou ?",
        "correctAnswer": "Ishumi nambili",
        "options": [
          "Ishumi nanhlanu",
          "Isishiyagalolunye",
          "Ishumi nambili",
          "Ishumi nantathu"
        ],
        "explain": "\"Ishumi nambili\" = Twelve.",
        "explainFr": "« Ishumi nambili » = Douze."
      },
      {
        "id": "zu-k3c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Zulu?",
        "questionFr": "Comment dit-on « Huit » en zoulou ?",
        "correctAnswer": "Isishiyagalombili",
        "options": [
          "Isishiyagalolunye",
          "Isishiyagalombili",
          "Ishumi nanhlanu",
          "Ishumi nambili"
        ],
        "explain": "\"Isishiyagalombili\" = eight: \"leave out two\" (of ten).",
        "explainFr": "« Isishiyagalombili » = huit : « en laisser deux »."
      },
      {
        "id": "zu-k3c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Zulu?",
        "questionFr": "Comment dit-on « Treize » en zoulou ?",
        "correctAnswer": "Ishumi nantathu",
        "options": [
          "Isishiyagalolunye",
          "Isishiyagalombili",
          "Ishumi nantathu",
          "Ishumi nanhlanu"
        ],
        "explain": "\"Ishumi nantathu\" = Thirteen.",
        "explainFr": "« Ishumi nantathu » = Treize."
      }
    ]
  },
  {
    "id": "zu-k3c-2",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Kuya kumashumi amabili: up to twenty",
    "titleFr": "Kuya kumashumi amabili : jusqu'à vingt",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3c2-q1",
        "type": "multiple-choice",
        "question": "Sipho counts: ishumi nesithupha, ishumi nesikhombisa, ... What comes next?",
        "questionFr": "Sipho compte : ishumi nesithupha, ishumi nesikhombisa, ... Quel nombre vient ensuite ?",
        "correctAnswer": "Ishumi nesishiyagalombili",
        "options": [
          "Ishumi nesishiyagalombili",
          "Ishumi nantathu",
          "Amashumi amabili",
          "Ishumi"
        ]
      },
      {
        "id": "zu-k3c2-q2",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesithupha\" mean?",
        "questionFr": "Que veut dire « Ishumi nesithupha » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Nineteen",
          "Sixteen",
          "Twenty",
          "Seventeen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Dix-neuf",
          "Seize",
          "Vingt",
          "Dix-sept"
        ],
        "explain": "\"Ishumi nesithupha\" = Sixteen.",
        "explainFr": "« Ishumi nesithupha » = Seize."
      },
      {
        "id": "zu-k3c2-q3",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesikhombisa\" mean?",
        "questionFr": "Que veut dire « Ishumi nesikhombisa » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Twenty",
          "Sixteen",
          "Seventeen",
          "Rand"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Vingt",
          "Seize",
          "Dix-sept",
          "Rand"
        ],
        "explain": "\"Ishumi nesikhombisa\" = Seventeen.",
        "explainFr": "« Ishumi nesikhombisa » = Dix-sept."
      },
      {
        "id": "zu-k3c2-q4",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesishiyagalombili\" mean?",
        "questionFr": "Que veut dire « Ishumi nesishiyagalombili » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Eighteen",
          "Twenty",
          "Nineteen",
          "Seventeen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Dix-huit",
          "Vingt",
          "Dix-neuf",
          "Dix-sept"
        ],
        "explain": "\"Ishumi nesishiyagalombili\" = Eighteen.",
        "explainFr": "« Ishumi nesishiyagalombili » = Dix-huit."
      },
      {
        "id": "zu-k3c2-q5",
        "type": "multiple-choice",
        "question": "Which number is \"amashumi amabili\"?",
        "questionFr": "Quel nombre est « amashumi amabili » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "200"
        ]
      },
      {
        "id": "zu-k3c2-q6",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesishiyagalolunye\" mean?",
        "questionFr": "Que veut dire « Ishumi nesishiyagalolunye » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "Sixteen",
          "Rand",
          "Nineteen",
          "Twenty"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Seize",
          "Rand",
          "Dix-neuf",
          "Vingt"
        ],
        "explain": "\"Ishumi nesishiyagalolunye\" = Nineteen.",
        "explainFr": "« Ishumi nesishiyagalolunye » = Dix-neuf."
      },
      {
        "id": "zu-k3c2-q7",
        "type": "multiple-choice",
        "question": "What does \"Amashumi amabili\" mean?",
        "questionFr": "Que veut dire « Amashumi amabili » ?",
        "correctAnswer": "Twenty",
        "options": [
          "Twenty",
          "Nineteen",
          "Sixteen",
          "Eighteen"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Vingt",
          "Dix-neuf",
          "Seize",
          "Dix-huit"
        ],
        "explain": "\"Amashumi amabili\" = two tens: twenty.",
        "explainFr": "« Amashumi amabili » = deux dizaines : vingt."
      },
      {
        "id": "zu-k3c2-q8",
        "type": "multiple-choice",
        "question": "What does \"Irandi\" mean?",
        "questionFr": "Que veut dire « Irandi » ?",
        "correctAnswer": "Rand",
        "options": [
          "Seventeen",
          "Twenty",
          "Rand",
          "Sixteen"
        ],
        "correctAnswerFr": "Rand",
        "optionsFr": [
          "Dix-sept",
          "Vingt",
          "Rand",
          "Seize"
        ],
        "explain": "\"Irandi\" = the rand, South Africa's money; many: \"amarandi\".",
        "explainFr": "« Irandi » = le rand, la monnaie sud-africaine ; plusieurs : « amarandi »."
      },
      {
        "id": "zu-k3c2-q9",
        "type": "multiple-choice",
        "question": "The corn costs \"amarandi ayishumi nanhlanu\". How much?",
        "questionFr": "Le maïs coûte « amarandi ayishumi nanhlanu ». Combien ?",
        "correctAnswer": "R15",
        "options": [
          "R15",
          "R50",
          "R5",
          "R10"
        ],
        "talk": {
          "who": "ada",
          "line": "Amarandi ayishumi nanhlanu!"
        }
      },
      {
        "id": "zu-k3c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Zulu?",
        "questionFr": "Comment dit-on « Seize » en zoulou ?",
        "correctAnswer": "Ishumi nesithupha",
        "options": [
          "Irandi",
          "Amashumi amabili",
          "Ishumi nesishiyagalombili",
          "Ishumi nesithupha"
        ],
        "explain": "\"Ishumi nesithupha\" = Sixteen.",
        "explainFr": "« Ishumi nesithupha » = Seize."
      },
      {
        "id": "zu-k3c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Zulu?",
        "questionFr": "Comment dit-on « Vingt » en zoulou ?",
        "correctAnswer": "Amashumi amabili",
        "options": [
          "Ishumi nesithupha",
          "Irandi",
          "Amashumi amabili",
          "Ishumi nesishiyagalombili"
        ],
        "explain": "\"Amashumi amabili\" = two tens: twenty.",
        "explainFr": "« Amashumi amabili » = deux dizaines : vingt."
      },
      {
        "id": "zu-k3c2-q12",
        "type": "type-answer",
        "question": "Type \"Seventeen\" in Zulu",
        "questionFr": "Écris « Dix-sept » en zoulou",
        "correctAnswer": "Ishumi nesikhombisa",
        "explain": "\"Ishumi nesikhombisa\" = Seventeen.",
        "explainFr": "« Ishumi nesikhombisa » = Dix-sept."
      },
      {
        "id": "zu-k3c2-q13",
        "type": "multiple-choice",
        "question": "Ten plus nine. Say it in Zulu.",
        "questionFr": "Dix plus neuf. Dis-le en zoulou.",
        "correctAnswer": "Ishumi nesishiyagalolunye",
        "options": [
          "Ishumi nesishiyagalolunye",
          "Ishumi nane",
          "Isishiyagalolunye",
          "Amashumi amabili"
        ]
      },
      {
        "id": "zu-k3c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Zulu?",
        "questionFr": "Comment dit-on « Dix-huit » en zoulou ?",
        "correctAnswer": "Ishumi nesishiyagalombili",
        "options": [
          "Ishumi nesithupha",
          "Amashumi amabili",
          "Irandi",
          "Ishumi nesishiyagalombili"
        ],
        "explain": "\"Ishumi nesishiyagalombili\" = Eighteen.",
        "explainFr": "« Ishumi nesishiyagalombili » = Dix-huit."
      },
      {
        "id": "zu-k3c2-q15",
        "type": "type-answer",
        "question": "Type \"Twenty\" in Zulu",
        "questionFr": "Écris « Vingt » en zoulou",
        "correctAnswer": "Amashumi amabili",
        "explain": "\"Amashumi amabili\" = two tens: twenty.",
        "explainFr": "« Amashumi amabili » = deux dizaines : vingt."
      },
      {
        "id": "zu-k3c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Zulu?",
        "questionFr": "Comment dit-on « Dix-neuf » en zoulou ?",
        "correctAnswer": "Ishumi nesishiyagalolunye",
        "options": [
          "Ishumi nesishiyagalolunye",
          "Ishumi nesishiyagalombili",
          "Irandi",
          "Amashumi amabili"
        ],
        "explain": "\"Ishumi nesishiyagalolunye\" = Nineteen.",
        "explainFr": "« Ishumi nesishiyagalolunye » = Dix-neuf."
      },
      {
        "id": "zu-k3c2-q17",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Letha amapuleti ayishumi.\" Give the right number.",
        "questionFr": "Nomsa demande : « Letha amapuleti ayishumi. » Donne le bon nombre.",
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
          "line": "Letha amapuleti ayishumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "zu-k3c2-q18",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Zulu",
        "questionFr": "Écris « Seize » en zoulou",
        "correctAnswer": "Ishumi nesithupha",
        "explain": "\"Ishumi nesithupha\" = Sixteen.",
        "explainFr": "« Ishumi nesithupha » = Seize."
      },
      {
        "id": "zu-k3c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Rand\" in Zulu?",
        "questionFr": "Comment dit-on « Rand » en zoulou ?",
        "correctAnswer": "Irandi",
        "options": [
          "Irandi",
          "Amashumi amabili",
          "Ishumi nesishiyagalolunye",
          "Ishumi nesithupha"
        ],
        "explain": "\"Irandi\" = the rand, South Africa's money; many: \"amarandi\".",
        "explainFr": "« Irandi » = le rand, la monnaie sud-africaine ; plusieurs : « amarandi »."
      },
      {
        "id": "zu-k3c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Zulu?",
        "questionFr": "Comment dit-on « Dix-sept » en zoulou ?",
        "correctAnswer": "Ishumi nesikhombisa",
        "options": [
          "Irandi",
          "Ishumi nesishiyagalolunye",
          "Amashumi amabili",
          "Ishumi nesikhombisa"
        ],
        "explain": "\"Ishumi nesikhombisa\" = Seventeen.",
        "explainFr": "« Ishumi nesikhombisa » = Dix-sept."
      }
    ]
  },
  {
    "id": "zu-k3c-3",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "Uneminyaka emingaki? Your age",
    "titleFr": "Uneminyaka emingaki ? Ton âge",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3c3-q1",
        "type": "multiple-choice",
        "question": "Nomsa asks you something. What does she want to know?",
        "questionFr": "Nomsa te demande quelque chose. Que veut-elle savoir ?",
        "correctAnswer": "Your age",
        "options": [
          "Your age",
          "Your name",
          "Your town",
          "Your school"
        ],
        "correctAnswerFr": "Ton âge",
        "optionsFr": [
          "Ton âge",
          "Ton prénom",
          "Ta ville",
          "Ton école"
        ],
        "talk": {
          "who": "ada",
          "line": "Uneminyaka emingaki?"
        }
      },
      {
        "id": "zu-k3c3-q2",
        "type": "multiple-choice",
        "question": "What does \"Iminyaka\" mean?",
        "questionFr": "Que veut dire « Iminyaka » ?",
        "correctAnswer": "Years",
        "options": [
          "Than",
          "How old are you?",
          "Older",
          "Years"
        ],
        "correctAnswerFr": "Années, ans",
        "optionsFr": [
          "Que",
          "Quel âge as-tu ?",
          "Plus âgé",
          "Années, ans"
        ],
        "explain": "\"Unyaka\" = year; many: \"iminyaka\".",
        "explainFr": "« Unyaka » = année ; plusieurs : « iminyaka »."
      },
      {
        "id": "zu-k3c3-q3",
        "type": "multiple-choice",
        "question": "What does \"Uneminyaka emingaki?\" mean?",
        "questionFr": "Que veut dire « Uneminyaka emingaki? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "I am ten years old",
          "Than",
          "How old are you?",
          "Years"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "J'ai dix ans",
          "Que",
          "Quel âge as-tu ?",
          "Années, ans"
        ],
        "explain": "\"Une-\" = you have, \"iminyaka emingaki\" = how many years.",
        "explainFr": "« Une- » = tu as, « iminyaka emingaki » = combien d'années."
      },
      {
        "id": "zu-k3c3-q4",
        "type": "multiple-choice",
        "question": "What does \"Ngineminyaka eyishumi\" mean?",
        "questionFr": "Que veut dire « Ngineminyaka eyishumi » ?",
        "correctAnswer": "I am ten years old",
        "options": [
          "Younger, small",
          "Than",
          "I am ten years old",
          "Years"
        ],
        "correctAnswerFr": "J'ai dix ans",
        "optionsFr": [
          "Plus jeune, petit",
          "Que",
          "J'ai dix ans",
          "Années, ans"
        ],
        "explain": "\"Ngine-\" = I have: you HAVE years in Zulu, like in French.",
        "explainFr": "« Ngine- » = j'ai : on A des années, comme en français."
      },
      {
        "id": "zu-k3c3-q5",
        "type": "multiple-choice",
        "question": "What does \"Omdala\" mean?",
        "questionFr": "Que veut dire « Omdala » ?",
        "correctAnswer": "Older",
        "options": [
          "How old are you?",
          "I am ten years old",
          "Years",
          "Older"
        ],
        "correctAnswerFr": "Plus âgé",
        "optionsFr": [
          "Quel âge as-tu ?",
          "J'ai dix ans",
          "Années, ans",
          "Plus âgé"
        ],
        "explain": "\"Omdala\" = Older.",
        "explainFr": "« Omdala » = Plus âgé."
      },
      {
        "id": "zu-k3c3-q6",
        "type": "multiple-choice",
        "question": "What does \"Omncane\" mean?",
        "questionFr": "Que veut dire « Omncane » ?",
        "correctAnswer": "Younger, small",
        "options": [
          "I am ten years old",
          "Younger, small",
          "Years",
          "How old are you?"
        ],
        "correctAnswerFr": "Plus jeune, petit",
        "optionsFr": [
          "J'ai dix ans",
          "Plus jeune, petit",
          "Années, ans",
          "Quel âge as-tu ?"
        ],
        "explain": "\"Omncane\" = Younger, small.",
        "explainFr": "« Omncane » = Plus jeune, petit."
      },
      {
        "id": "zu-k3c3-q7",
        "type": "multiple-choice",
        "question": "What does \"Kuno\" mean?",
        "questionFr": "Que veut dire « Kuno » ?",
        "correctAnswer": "Than",
        "options": [
          "Younger, small",
          "How old are you?",
          "Than",
          "I am ten years old"
        ],
        "correctAnswerFr": "Que",
        "optionsFr": [
          "Plus jeune, petit",
          "Quel âge as-tu ?",
          "Que",
          "J'ai dix ans"
        ],
        "explain": "\"Kuno\" = Than.",
        "explainFr": "« Kuno » = Que."
      },
      {
        "id": "zu-k3c3-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Older\" in Zulu?",
        "questionFr": "Comment dit-on « Plus âgé » en zoulou ?",
        "correctAnswer": "Omdala",
        "options": [
          "Omdala",
          "Uneminyaka emingaki?",
          "Ngineminyaka eyishumi",
          "Iminyaka"
        ],
        "explain": "\"Omdala\" = Older.",
        "explainFr": "« Omdala » = Plus âgé."
      },
      {
        "id": "zu-k3c3-q9",
        "type": "multiple-choice",
        "question": "Sipho: \"Ngineminyaka eyishumi nambili.\" How old is he?",
        "questionFr": "Sipho : « Ngineminyaka eyishumi nambili. » Quel âge a-t-il ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "10",
          "2",
          "20"
        ],
        "talk": {
          "who": "ugo",
          "line": "Ngineminyaka eyishumi nambili."
        }
      },
      {
        "id": "zu-k3c3-q10",
        "type": "type-answer",
        "question": "Type \"How old are you?\" in Zulu",
        "questionFr": "Écris « Quel âge as-tu ? » en zoulou",
        "correctAnswer": "Uneminyaka emingaki",
        "explain": "\"Une-\" = you have, \"iminyaka emingaki\" = how many years.",
        "explainFr": "« Une- » = tu as, « iminyaka emingaki » = combien d'années."
      },
      {
        "id": "zu-k3c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Than\" in Zulu?",
        "questionFr": "Comment dit-on « Que » en zoulou ?",
        "correctAnswer": "Kuno",
        "options": [
          "Kuno",
          "Uneminyaka emingaki?",
          "Omncane",
          "Iminyaka"
        ],
        "explain": "\"Kuno\" = Than.",
        "explainFr": "« Kuno » = Que."
      },
      {
        "id": "zu-k3c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Years\" in Zulu?",
        "questionFr": "Comment dit-on « Années, ans » en zoulou ?",
        "correctAnswer": "Iminyaka",
        "options": [
          "Kuno",
          "Iminyaka",
          "Ngineminyaka eyishumi",
          "Omdala"
        ],
        "explain": "\"Unyaka\" = year; many: \"iminyaka\".",
        "explainFr": "« Unyaka » = année ; plusieurs : « iminyaka »."
      },
      {
        "id": "zu-k3c3-q13",
        "type": "multiple-choice",
        "question": "\"USipho mdala kunoNomsa.\" Who is older?",
        "questionFr": "« USipho mdala kunoNomsa. » Qui est le plus âgé ?",
        "correctAnswer": "Sipho",
        "options": [
          "Sipho",
          "Nomsa",
          "Both the same",
          "Nobody"
        ],
        "correctAnswerFr": "Sipho",
        "optionsFr": [
          "Sipho",
          "Nomsa",
          "Le même âge",
          "Personne"
        ],
        "explain": "\"Kuno-\" = than: older than Nomsa.",
        "explainFr": "« Kuno- » = que : plus âgé que Nomsa."
      },
      {
        "id": "zu-k3c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you?\" in Zulu?",
        "questionFr": "Comment dit-on « Quel âge as-tu ? » en zoulou ?",
        "correctAnswer": "Uneminyaka emingaki?",
        "options": [
          "Uneminyaka emingaki?",
          "Omncane",
          "Ngineminyaka eyishumi",
          "Omdala"
        ],
        "explain": "\"Une-\" = you have, \"iminyaka emingaki\" = how many years.",
        "explainFr": "« Une- » = tu as, « iminyaka emingaki » = combien d'années."
      },
      {
        "id": "zu-k3c3-q15",
        "type": "type-answer",
        "question": "Type \"I am ten years old\" in Zulu",
        "questionFr": "Écris « J'ai dix ans » en zoulou",
        "correctAnswer": "Ngineminyaka eyishumi",
        "explain": "\"Ngine-\" = I have: you HAVE years in Zulu, like in French.",
        "explainFr": "« Ngine- » = j'ai : on A des années, comme en français."
      },
      {
        "id": "zu-k3c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Younger, small\" in Zulu?",
        "questionFr": "Comment dit-on « Plus jeune, petit » en zoulou ?",
        "correctAnswer": "Omncane",
        "options": [
          "Omdala",
          "Omncane",
          "Ngineminyaka eyishumi",
          "Kuno"
        ],
        "explain": "\"Omncane\" = Younger, small.",
        "explainFr": "« Omncane » = Plus jeune, petit."
      },
      {
        "id": "zu-k3c3-q17",
        "type": "multiple-choice",
        "question": "Themba is 8 and his sister is 6. Which word fits her?",
        "questionFr": "Themba a 8 ans et sa soeur 6. Quel mot lui convient ?",
        "correctAnswer": "Omncane",
        "options": [
          "Omncane",
          "Omdala",
          "Mkhulu",
          "Thisha"
        ]
      },
      {
        "id": "zu-k3c3-q18",
        "type": "type-answer",
        "question": "Type \"Years\" in Zulu",
        "questionFr": "Écris « Années, ans » en zoulou",
        "correctAnswer": "Iminyaka",
        "explain": "\"Unyaka\" = year; many: \"iminyaka\".",
        "explainFr": "« Unyaka » = année ; plusieurs : « iminyaka »."
      },
      {
        "id": "zu-k3c3-q19",
        "type": "type-answer",
        "question": "Type \"Older\" in Zulu",
        "questionFr": "Écris « Plus âgé » en zoulou",
        "correctAnswer": "Omdala",
        "explain": "\"Omdala\" = Older.",
        "explainFr": "« Omdala » = Plus âgé."
      },
      {
        "id": "zu-k3c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I am ten years old\" in Zulu?",
        "questionFr": "Comment dit-on « J'ai dix ans » en zoulou ?",
        "correctAnswer": "Ngineminyaka eyishumi",
        "options": [
          "Ngineminyaka eyishumi",
          "Uneminyaka emingaki?",
          "Iminyaka",
          "Omncane"
        ],
        "explain": "\"Ngine-\" = I have: you HAVE years in Zulu, like in French.",
        "explainFr": "« Ngine- » = j'ai : on A des années, comme en français."
      }
    ]
  },
  {
    "id": "zu-k3c-4",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Usuku lokuzalwa: birthdays",
    "titleFr": "Usuku lokuzalwa : les anniversaires",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3c4-q1",
        "type": "multiple-choice",
        "question": "It is Sipho's birthday. What do you say?",
        "questionFr": "C'est l'anniversaire de Sipho. Que dis-tu ?",
        "correctAnswer": "Halala! Usuku lokuzalwa oluhle!",
        "options": [
          "Halala! Usuku lokuzalwa oluhle!",
          "Lala kahle!",
          "Uxolo kakhulu!",
          "Sala kahle!"
        ],
        "talk": {
          "who": "ugo",
          "line": "Namhlanje wusuku lwami lokuzalwa!",
          "wave": true,
          "reply": "Ngiyabonga!"
        }
      },
      {
        "id": "zu-k3c4-q2",
        "type": "multiple-choice",
        "question": "What does \"Usuku lokuzalwa\" mean?",
        "questionFr": "Que veut dire « Usuku lokuzalwa » ?",
        "correctAnswer": "Birthday",
        "options": [
          "Party, celebration",
          "Hooray, congratulations",
          "Month, moon",
          "Birthday"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Fête",
          "Bravo, félicitations",
          "Mois, lune",
          "Anniversaire"
        ],
        "explain": "\"Usuku lokuzalwa\" = the day of being born.",
        "explainFr": "« Usuku lokuzalwa » = le jour de la naissance."
      },
      {
        "id": "zu-k3c4-q3",
        "type": "multiple-choice",
        "question": "What does \"Halala\" mean?",
        "questionFr": "Que veut dire « Halala » ?",
        "correctAnswer": "Hooray, congratulations",
        "options": [
          "Hooray, congratulations",
          "Cake",
          "Month, moon",
          "Gift"
        ],
        "correctAnswerFr": "Bravo, félicitations",
        "optionsFr": [
          "Bravo, félicitations",
          "Gâteau",
          "Mois, lune",
          "Cadeau"
        ],
        "explain": "\"Halala!\" = hooray: for birthdays, weddings, good news.",
        "explainFr": "« Halala ! » = bravo : pour les anniversaires, les mariages, les bonnes nouvelles."
      },
      {
        "id": "zu-k3c4-q4",
        "type": "multiple-choice",
        "question": "What does \"Ikhekhe\" mean?",
        "questionFr": "Que veut dire « Ikhekhe » ?",
        "correctAnswer": "Cake",
        "options": [
          "Party, celebration",
          "Hooray, congratulations",
          "Month, moon",
          "Cake"
        ],
        "correctAnswerFr": "Gâteau",
        "optionsFr": [
          "Fête",
          "Bravo, félicitations",
          "Mois, lune",
          "Gâteau"
        ],
        "explain": "\"Ikhekhe\" = Cake.",
        "explainFr": "« Ikhekhe » = Gâteau."
      },
      {
        "id": "zu-k3c4-q5",
        "type": "multiple-choice",
        "question": "What does \"Isipho\" mean?",
        "questionFr": "Que veut dire « Isipho » ?",
        "correctAnswer": "Gift",
        "options": [
          "Hooray, congratulations",
          "Gift",
          "Party, celebration",
          "Month, moon"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Bravo, félicitations",
          "Cadeau",
          "Fête",
          "Mois, lune"
        ],
        "explain": "\"Isipho\" = gift: also the name Sipho!",
        "explainFr": "« Isipho » = cadeau : c'est aussi le prénom Sipho !"
      },
      {
        "id": "zu-k3c4-q6",
        "type": "multiple-choice",
        "question": "What does \"Umcimbi\" mean?",
        "questionFr": "Que veut dire « Umcimbi » ?",
        "correctAnswer": "Party, celebration",
        "options": [
          "Hooray, congratulations",
          "Gift",
          "Cake",
          "Party, celebration"
        ],
        "correctAnswerFr": "Fête",
        "optionsFr": [
          "Bravo, félicitations",
          "Cadeau",
          "Gâteau",
          "Fête"
        ],
        "explain": "\"Umcimbi\" = Party, celebration.",
        "explainFr": "« Umcimbi » = Fête."
      },
      {
        "id": "zu-k3c4-q7",
        "type": "multiple-choice",
        "question": "What does \"Inyanga\" mean?",
        "questionFr": "Que veut dire « Inyanga » ?",
        "correctAnswer": "Month, moon",
        "options": [
          "Month, moon",
          "Party, celebration",
          "Birthday",
          "Cake"
        ],
        "correctAnswerFr": "Mois, lune",
        "optionsFr": [
          "Mois, lune",
          "Fête",
          "Anniversaire",
          "Gâteau"
        ],
        "explain": "\"Inyanga\" = Month, moon.",
        "explainFr": "« Inyanga » = Mois, lune."
      },
      {
        "id": "zu-k3c4-q8",
        "type": "type-answer",
        "question": "Type \"Gift\" in Zulu",
        "questionFr": "Écris « Cadeau » en zoulou",
        "correctAnswer": "Isipho",
        "explain": "\"Isipho\" = gift: also the name Sipho!",
        "explainFr": "« Isipho » = cadeau : c'est aussi le prénom Sipho !"
      },
      {
        "id": "zu-k3c4-q9",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Letha amanzi kubavakashi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Letha amanzi kubavakashi. »",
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
        "explain": "Guests are coming to the party: bring water.",
        "explainFr": "Des invités viennent à la fête : apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Letha amanzi kubavakashi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k3c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Party, celebration\" in Zulu?",
        "questionFr": "Comment dit-on « Fête » en zoulou ?",
        "correctAnswer": "Umcimbi",
        "options": [
          "Ikhekhe",
          "Isipho",
          "Usuku lokuzalwa",
          "Umcimbi"
        ],
        "explain": "\"Umcimbi\" = Party, celebration.",
        "explainFr": "« Umcimbi » = Fête."
      },
      {
        "id": "zu-k3c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Month, moon\" in Zulu?",
        "questionFr": "Comment dit-on « Mois, lune » en zoulou ?",
        "correctAnswer": "Inyanga",
        "options": [
          "Umcimbi",
          "Halala",
          "Inyanga",
          "Usuku lokuzalwa"
        ],
        "explain": "\"Inyanga\" = Month, moon.",
        "explainFr": "« Inyanga » = Mois, lune."
      },
      {
        "id": "zu-k3c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Cake\" in Zulu?",
        "questionFr": "Comment dit-on « Gâteau » en zoulou ?",
        "correctAnswer": "Ikhekhe",
        "options": [
          "Usuku lokuzalwa",
          "Halala",
          "Isipho",
          "Ikhekhe"
        ],
        "explain": "\"Ikhekhe\" = Cake.",
        "explainFr": "« Ikhekhe » = Gâteau."
      },
      {
        "id": "zu-k3c4-q13",
        "type": "multiple-choice",
        "question": "\"Umcimbi ukusasa.\" When is the party?",
        "questionFr": "« Umcimbi ukusasa. » Quand est la fête ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Tomorrow",
          "Today",
          "Yesterday",
          "Next year"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Hier",
          "L'an prochain"
        ]
      },
      {
        "id": "zu-k3c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Zulu?",
        "questionFr": "Comment dit-on « Cadeau » en zoulou ?",
        "correctAnswer": "Isipho",
        "options": [
          "Inyanga",
          "Isipho",
          "Ikhekhe",
          "Halala"
        ],
        "explain": "\"Isipho\" = gift: also the name Sipho!",
        "explainFr": "« Isipho » = cadeau : c'est aussi le prénom Sipho !"
      },
      {
        "id": "zu-k3c4-q15",
        "type": "type-answer",
        "question": "Type \"Birthday\" in Zulu",
        "questionFr": "Écris « Anniversaire » en zoulou",
        "correctAnswer": "Usuku lokuzalwa",
        "explain": "\"Usuku lokuzalwa\" = the day of being born.",
        "explainFr": "« Usuku lokuzalwa » = le jour de la naissance."
      },
      {
        "id": "zu-k3c4-q16",
        "type": "type-answer",
        "question": "Type \"Cake\" in Zulu",
        "questionFr": "Écris « Gâteau » en zoulou",
        "correctAnswer": "Ikhekhe",
        "explain": "\"Ikhekhe\" = Cake.",
        "explainFr": "« Ikhekhe » = Gâteau."
      },
      {
        "id": "zu-k3c4-q17",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Gida! Ngumcimbi!\"",
        "questionFr": "Fais ce que dit Themba : « Gida! Ngumcimbi! »",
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
        "explain": "A party: dance!",
        "explainFr": "Une fête : danse !",
        "act": {
          "scene": "obi",
          "line": "Gida! Ngumcimbi!",
          "npc": "obinna"
        }
      },
      {
        "id": "zu-k3c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday\" in Zulu?",
        "questionFr": "Comment dit-on « Anniversaire » en zoulou ?",
        "correctAnswer": "Usuku lokuzalwa",
        "options": [
          "Inyanga",
          "Usuku lokuzalwa",
          "Halala",
          "Umcimbi"
        ],
        "explain": "\"Usuku lokuzalwa\" = the day of being born.",
        "explainFr": "« Usuku lokuzalwa » = le jour de la naissance."
      },
      {
        "id": "zu-k3c4-q19",
        "type": "type-answer",
        "question": "Type \"Hooray, congratulations\" in Zulu",
        "questionFr": "Écris « Bravo, félicitations » en zoulou",
        "correctAnswer": "Halala",
        "explain": "\"Halala!\" = hooray: for birthdays, weddings, good news.",
        "explainFr": "« Halala ! » = bravo : pour les anniversaires, les mariages, les bonnes nouvelles."
      },
      {
        "id": "zu-k3c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Hooray, congratulations\" in Zulu?",
        "questionFr": "Comment dit-on « Bravo, félicitations » en zoulou ?",
        "correctAnswer": "Halala",
        "options": [
          "Usuku lokuzalwa",
          "Halala",
          "Umcimbi",
          "Isipho"
        ],
        "explain": "\"Halala!\" = hooray: for birthdays, weddings, good news.",
        "explainFr": "« Halala ! » = bravo : pour les anniversaires, les mariages, les bonnes nouvelles."
      }
    ]
  },
  {
    "id": "zu-k3c-5",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the numbers chest",
    "titleFr": "Révision : le coffre des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3c5-q1",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesishiyagalolunye\" mean?",
        "questionFr": "Que veut dire « Ishumi nesishiyagalolunye » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "Sixteen",
          "Rand",
          "Nineteen",
          "Twenty"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Seize",
          "Rand",
          "Dix-neuf",
          "Vingt"
        ],
        "explain": "\"Ishumi nesishiyagalolunye\" = Nineteen.",
        "explainFr": "« Ishumi nesishiyagalolunye » = Dix-neuf."
      },
      {
        "id": "zu-k3c5-q2",
        "type": "multiple-choice",
        "question": "What does \"Kuno\" mean?",
        "questionFr": "Que veut dire « Kuno » ?",
        "correctAnswer": "Than",
        "options": [
          "Younger, small",
          "How old are you?",
          "Than",
          "I am ten years old"
        ],
        "correctAnswerFr": "Que",
        "optionsFr": [
          "Plus jeune, petit",
          "Quel âge as-tu ?",
          "Que",
          "J'ai dix ans"
        ],
        "explain": "\"Kuno\" = Than.",
        "explainFr": "« Kuno » = Que."
      },
      {
        "id": "zu-k3c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Zulu?",
        "questionFr": "Comment dit-on « Treize » en zoulou ?",
        "correctAnswer": "Ishumi nantathu",
        "options": [
          "Isishiyagalolunye",
          "Isishiyagalombili",
          "Ishumi nantathu",
          "Ishumi nanhlanu"
        ],
        "explain": "\"Ishumi nantathu\" = Thirteen.",
        "explainFr": "« Ishumi nantathu » = Treize."
      },
      {
        "id": "zu-k3c5-q4",
        "type": "multiple-choice",
        "question": "\"Umcimbi ukusasa.\" When is the party?",
        "questionFr": "« Umcimbi ukusasa. » Quand est la fête ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Tomorrow",
          "Today",
          "Yesterday",
          "Next year"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Hier",
          "L'an prochain"
        ]
      },
      {
        "id": "zu-k3c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Zulu?",
        "questionFr": "Comment dit-on « Dix-neuf » en zoulou ?",
        "correctAnswer": "Ishumi nesishiyagalolunye",
        "options": [
          "Ishumi nesishiyagalolunye",
          "Ishumi nesishiyagalombili",
          "Irandi",
          "Amashumi amabili"
        ],
        "explain": "\"Ishumi nesishiyagalolunye\" = Nineteen.",
        "explainFr": "« Ishumi nesishiyagalolunye » = Dix-neuf."
      },
      {
        "id": "zu-k3c5-q6",
        "type": "multiple-choice",
        "question": "What does \"Halala\" mean?",
        "questionFr": "Que veut dire « Halala » ?",
        "correctAnswer": "Hooray, congratulations",
        "options": [
          "Hooray, congratulations",
          "Cake",
          "Month, moon",
          "Gift"
        ],
        "correctAnswerFr": "Bravo, félicitations",
        "optionsFr": [
          "Bravo, félicitations",
          "Gâteau",
          "Mois, lune",
          "Cadeau"
        ],
        "explain": "\"Halala!\" = hooray: for birthdays, weddings, good news.",
        "explainFr": "« Halala ! » = bravo : pour les anniversaires, les mariages, les bonnes nouvelles."
      },
      {
        "id": "zu-k3c5-q7",
        "type": "multiple-choice",
        "question": "\"USipho mdala kunoNomsa.\" Who is older?",
        "questionFr": "« USipho mdala kunoNomsa. » Qui est le plus âgé ?",
        "correctAnswer": "Sipho",
        "options": [
          "Sipho",
          "Nomsa",
          "Both the same",
          "Nobody"
        ],
        "correctAnswerFr": "Sipho",
        "optionsFr": [
          "Sipho",
          "Nomsa",
          "Le même âge",
          "Personne"
        ],
        "explain": "\"Kuno-\" = than: older than Nomsa.",
        "explainFr": "« Kuno- » = que : plus âgé que Nomsa."
      },
      {
        "id": "zu-k3c5-q8",
        "type": "multiple-choice",
        "question": "What does \"Usuku lokuzalwa\" mean?",
        "questionFr": "Que veut dire « Usuku lokuzalwa » ?",
        "correctAnswer": "Birthday",
        "options": [
          "Party, celebration",
          "Hooray, congratulations",
          "Month, moon",
          "Birthday"
        ],
        "correctAnswerFr": "Anniversaire",
        "optionsFr": [
          "Fête",
          "Bravo, félicitations",
          "Mois, lune",
          "Anniversaire"
        ],
        "explain": "\"Usuku lokuzalwa\" = the day of being born.",
        "explainFr": "« Usuku lokuzalwa » = le jour de la naissance."
      },
      {
        "id": "zu-k3c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Zulu?",
        "questionFr": "Comment dit-on « Neuf » en zoulou ?",
        "correctAnswer": "Isishiyagalolunye",
        "options": [
          "Isishiyagalolunye",
          "Isishiyagalombili",
          "Ishumi nambili",
          "Ishumi nanhlanu"
        ],
        "explain": "\"Isishiyagalolunye\" = nine: \"leave out one\".",
        "explainFr": "« Isishiyagalolunye » = neuf : « en laisser un »."
      },
      {
        "id": "zu-k3c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Month, moon\" in Zulu?",
        "questionFr": "Comment dit-on « Mois, lune » en zoulou ?",
        "correctAnswer": "Inyanga",
        "options": [
          "Umcimbi",
          "Halala",
          "Inyanga",
          "Usuku lokuzalwa"
        ],
        "explain": "\"Inyanga\" = Month, moon.",
        "explainFr": "« Inyanga » = Mois, lune."
      },
      {
        "id": "zu-k3c5-q11",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Letha amapuleti ayishumi.\" Give the right number.",
        "questionFr": "Nomsa demande : « Letha amapuleti ayishumi. » Donne le bon nombre.",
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
          "line": "Letha amapuleti ayishumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "zu-k3c5-q12",
        "type": "multiple-choice",
        "question": "Do what Nomsa says: \"Letha amanzi kubavakashi.\"",
        "questionFr": "Fais ce que dit Nomsa : « Letha amanzi kubavakashi. »",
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
        "explain": "Guests are coming to the party: bring water.",
        "explainFr": "Des invités viennent à la fête : apporte de l'eau.",
        "act": {
          "scene": "obi",
          "line": "Letha amanzi kubavakashi.",
          "npc": "woman"
        }
      },
      {
        "id": "zu-k3c5-q13",
        "type": "type-answer",
        "question": "Type \"Nine\" in Zulu",
        "questionFr": "Écris « Neuf » en zoulou",
        "correctAnswer": "Isishiyagalolunye",
        "explain": "\"Isishiyagalolunye\" = nine: \"leave out one\".",
        "explainFr": "« Isishiyagalolunye » = neuf : « en laisser un »."
      },
      {
        "id": "zu-k3c5-q14",
        "type": "multiple-choice",
        "question": "What does \"Omdala\" mean?",
        "questionFr": "Que veut dire « Omdala » ?",
        "correctAnswer": "Older",
        "options": [
          "How old are you?",
          "I am ten years old",
          "Years",
          "Older"
        ],
        "correctAnswerFr": "Plus âgé",
        "optionsFr": [
          "Quel âge as-tu ?",
          "J'ai dix ans",
          "Années, ans",
          "Plus âgé"
        ],
        "explain": "\"Omdala\" = Older.",
        "explainFr": "« Omdala » = Plus âgé."
      },
      {
        "id": "zu-k3c5-q15",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesishiyagalombili\" mean?",
        "questionFr": "Que veut dire « Ishumi nesishiyagalombili » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Eighteen",
          "Twenty",
          "Nineteen",
          "Seventeen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Dix-huit",
          "Vingt",
          "Dix-neuf",
          "Dix-sept"
        ],
        "explain": "\"Ishumi nesishiyagalombili\" = Eighteen.",
        "explainFr": "« Ishumi nesishiyagalombili » = Dix-huit."
      },
      {
        "id": "zu-k3c5-q16",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesithupha\" mean?",
        "questionFr": "Que veut dire « Ishumi nesithupha » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Nineteen",
          "Sixteen",
          "Twenty",
          "Seventeen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Dix-neuf",
          "Seize",
          "Vingt",
          "Dix-sept"
        ],
        "explain": "\"Ishumi nesithupha\" = Sixteen.",
        "explainFr": "« Ishumi nesithupha » = Seize."
      },
      {
        "id": "zu-k3c5-q17",
        "type": "multiple-choice",
        "question": "What does \"Ngineminyaka eyishumi\" mean?",
        "questionFr": "Que veut dire « Ngineminyaka eyishumi » ?",
        "correctAnswer": "I am ten years old",
        "options": [
          "Younger, small",
          "Than",
          "I am ten years old",
          "Years"
        ],
        "correctAnswerFr": "J'ai dix ans",
        "optionsFr": [
          "Plus jeune, petit",
          "Que",
          "J'ai dix ans",
          "Années, ans"
        ],
        "explain": "\"Ngine-\" = I have: you HAVE years in Zulu, like in French.",
        "explainFr": "« Ngine- » = j'ai : on A des années, comme en français."
      },
      {
        "id": "zu-k3c5-q18",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nambili\" mean?",
        "questionFr": "Que veut dire « Ishumi nambili » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Eleven",
          "Nine",
          "Twelve",
          "Fifteen"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Onze",
          "Neuf",
          "Douze",
          "Quinze"
        ],
        "explain": "\"Ishumi nambili\" = Twelve.",
        "explainFr": "« Ishumi nambili » = Douze."
      },
      {
        "id": "zu-k3c5-q19",
        "type": "multiple-choice",
        "question": "Mkhulu Ndlovu asks: \"Opelepele abayisishiyagalolunye, ngicela.\" Give the right number.",
        "questionFr": "Mkhulu Ndlovu demande : « Opelepele abayisishiyagalolunye, ngicela. » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"Isishiyagalolunye\" = nine.",
        "explainFr": "« Isishiyagalolunye » = neuf.",
        "act": {
          "scene": "food",
          "line": "Opelepele abayisishiyagalolunye, ngicela.",
          "npc": "elder",
          "count": "pepper"
        }
      },
      {
        "id": "zu-k3c5-q20",
        "type": "type-answer",
        "question": "Type \"I am ten years old\" in Zulu",
        "questionFr": "Écris « J'ai dix ans » en zoulou",
        "correctAnswer": "Ngineminyaka eyishumi",
        "explain": "\"Ngine-\" = I have: you HAVE years in Zulu, like in French.",
        "explainFr": "« Ngine- » = j'ai : on A des années, comme en français."
      }
    ]
  },
  {
    "id": "zu-k3c-6",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Umcimbi kaSipho: Sipho's birthday",
    "titleFr": "Umcimbi kaSipho : l'anniversaire de Sipho",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3c6-q1",
        "type": "multiple-choice",
        "question": "Sipho's birthday at school. Thisha asks how old he is. He answers:",
        "questionFr": "L'anniversaire de Sipho à l'école. Thisha demande son âge. Il répond :",
        "correctAnswer": "Ngineminyaka eyishumi nantathu",
        "options": [
          "Ngineminyaka eyishumi nantathu",
          "Igama lami nguSipho",
          "Angazi",
          "Sala kahle"
        ]
      },
      {
        "id": "zu-k3c6-q2",
        "type": "multiple-choice",
        "question": "Which number is \"ishumi nanhlanu\"?",
        "questionFr": "Quel nombre est « ishumi nanhlanu » ?",
        "correctAnswer": "15",
        "options": [
          "15",
          "5",
          "50",
          "14"
        ]
      },
      {
        "id": "zu-k3c6-q3",
        "type": "multiple-choice",
        "question": "What does \"Isipho\" mean?",
        "questionFr": "Que veut dire « Isipho » ?",
        "correctAnswer": "Gift",
        "options": [
          "Hooray, congratulations",
          "Gift",
          "Party, celebration",
          "Month, moon"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Bravo, félicitations",
          "Cadeau",
          "Fête",
          "Mois, lune"
        ],
        "explain": "\"Isipho\" = gift: also the name Sipho!",
        "explainFr": "« Isipho » = cadeau : c'est aussi le prénom Sipho !"
      },
      {
        "id": "zu-k3c6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"Sukumani! Asimculele uSipho.\"",
        "questionFr": "Fais ce que dit l'enseignant : « Sukumani! Asimculele uSipho. »",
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
        "explain": "\"Asimculele uSipho\" = let us sing for Sipho. Stand up!",
        "explainFr": "« Asimculele uSipho » = chantons pour Sipho. Debout !",
        "act": {
          "scene": "school",
          "line": "Sukumani! Asimculele uSipho."
        }
      },
      {
        "id": "zu-k3c6-q5",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesikhombisa\" mean?",
        "questionFr": "Que veut dire « Ishumi nesikhombisa » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Twenty",
          "Sixteen",
          "Seventeen",
          "Rand"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Vingt",
          "Seize",
          "Dix-sept",
          "Rand"
        ],
        "explain": "\"Ishumi nesikhombisa\" = Seventeen.",
        "explainFr": "« Ishumi nesikhombisa » = Dix-sept."
      },
      {
        "id": "zu-k3c6-q6",
        "type": "multiple-choice",
        "question": "What does \"Ngineminyaka eyishumi\" mean?",
        "questionFr": "Que veut dire « Ngineminyaka eyishumi » ?",
        "correctAnswer": "I am ten years old",
        "options": [
          "Younger, small",
          "Than",
          "I am ten years old",
          "Years"
        ],
        "correctAnswerFr": "J'ai dix ans",
        "optionsFr": [
          "Plus jeune, petit",
          "Que",
          "J'ai dix ans",
          "Années, ans"
        ],
        "explain": "\"Ngine-\" = I have: you HAVE years in Zulu, like in French.",
        "explainFr": "« Ngine- » = j'ai : on A des années, comme en français."
      },
      {
        "id": "zu-k3c6-q7",
        "type": "multiple-choice",
        "question": "The class sings. What do they shout at the end?",
        "questionFr": "La classe chante. Que crie-t-elle à la fin ?",
        "correctAnswer": "Halala!",
        "options": [
          "Halala!",
          "Lala kahle!",
          "Sanibonani!",
          "Thulani!"
        ]
      },
      {
        "id": "zu-k3c6-q8",
        "type": "type-answer",
        "question": "Type \"How old are you?\" in Zulu",
        "questionFr": "Écris « Quel âge as-tu ? » en zoulou",
        "correctAnswer": "Uneminyaka emingaki",
        "explain": "\"Une-\" = you have, \"iminyaka emingaki\" = how many years.",
        "explainFr": "« Une- » = tu as, « iminyaka emingaki » = combien d'années."
      },
      {
        "id": "zu-k3c6-q9",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesithupha\" mean?",
        "questionFr": "Que veut dire « Ishumi nesithupha » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Nineteen",
          "Sixteen",
          "Twenty",
          "Seventeen"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Dix-neuf",
          "Seize",
          "Vingt",
          "Dix-sept"
        ],
        "explain": "\"Ishumi nesithupha\" = Sixteen.",
        "explainFr": "« Ishumi nesithupha » = Seize."
      },
      {
        "id": "zu-k3c6-q10",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Nginike obhanana abayisishiyagalombili bomcimbi.\" Give the right number.",
        "questionFr": "Nomsa demande : « Nginike obhanana abayisishiyagalombili bomcimbi. » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "Eight plantains for the party.",
        "explainFr": "Huit plantains pour la fête.",
        "act": {
          "scene": "food",
          "line": "Nginike obhanana abayisishiyagalombili bomcimbi.",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "zu-k3c6-q11",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nanhlanu\" mean?",
        "questionFr": "Que veut dire « Ishumi nanhlanu » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Nine",
          "Thirteen",
          "Eight",
          "Fifteen"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Neuf",
          "Treize",
          "Huit",
          "Quinze"
        ],
        "explain": "\"Ishumi nanhlanu\" = Fifteen.",
        "explainFr": "« Ishumi nanhlanu » = Quinze."
      },
      {
        "id": "zu-k3c6-q12",
        "type": "type-answer",
        "question": "Type \"Eight\" in Zulu",
        "questionFr": "Écris « Huit » en zoulou",
        "correctAnswer": "Isishiyagalombili",
        "explain": "\"Isishiyagalombili\" = eight: \"leave out two\" (of ten).",
        "explainFr": "« Isishiyagalombili » = huit : « en laisser deux »."
      },
      {
        "id": "zu-k3c6-q13",
        "type": "multiple-choice",
        "question": "Twelve children come to the party. Say twelve.",
        "questionFr": "Douze enfants viennent à la fête. Dis douze.",
        "correctAnswer": "Ishumi nambili",
        "options": [
          "Ishumi nambili",
          "Amashumi amabili",
          "Kubili",
          "Ishumi"
        ]
      },
      {
        "id": "zu-k3c6-q14",
        "type": "type-answer",
        "question": "Type \"Twenty\" in Zulu",
        "questionFr": "Écris « Vingt » en zoulou",
        "correctAnswer": "Amashumi amabili",
        "explain": "\"Amashumi amabili\" = two tens: twenty.",
        "explainFr": "« Amashumi amabili » = deux dizaines : vingt."
      },
      {
        "id": "zu-k3c6-q15",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Zulu",
        "questionFr": "Écris « Onze » en zoulou",
        "correctAnswer": "Ishumi nanye",
        "explain": "\"Ishumi nanye\" = ten and one: eleven.",
        "explainFr": "« Ishumi nanye » = dix et un : onze."
      },
      {
        "id": "zu-k3c6-q16",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Letha amapuleti ayishumi.\" Give the right number.",
        "questionFr": "Nomsa demande : « Letha amapuleti ayishumi. » Donne le bon nombre.",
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
          "line": "Letha amapuleti ayishumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "zu-k3c6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Hooray, congratulations\" in Zulu?",
        "questionFr": "Comment dit-on « Bravo, félicitations » en zoulou ?",
        "correctAnswer": "Halala",
        "options": [
          "Usuku lokuzalwa",
          "Halala",
          "Umcimbi",
          "Isipho"
        ],
        "explain": "\"Halala!\" = hooray: for birthdays, weddings, good news.",
        "explainFr": "« Halala ! » = bravo : pour les anniversaires, les mariages, les bonnes nouvelles."
      },
      {
        "id": "zu-k3c6-q18",
        "type": "multiple-choice",
        "question": "\"Umcimbi ukusasa.\" When is the party?",
        "questionFr": "« Umcimbi ukusasa. » Quand est la fête ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Tomorrow",
          "Today",
          "Yesterday",
          "Next year"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Demain",
          "Aujourd'hui",
          "Hier",
          "L'an prochain"
        ]
      },
      {
        "id": "zu-k3c6-q19",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Gida! Ngumcimbi!\"",
        "questionFr": "Fais ce que dit Themba : « Gida! Ngumcimbi! »",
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
        "explain": "Dance at the party!",
        "explainFr": "Danse à la fête !",
        "act": {
          "scene": "obi",
          "line": "Gida! Ngumcimbi!",
          "npc": "obinna"
        }
      },
      {
        "id": "zu-k3c6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Zulu?",
        "questionFr": "Comment dit-on « Seize » en zoulou ?",
        "correctAnswer": "Ishumi nesithupha",
        "options": [
          "Irandi",
          "Amashumi amabili",
          "Ishumi nesishiyagalombili",
          "Ishumi nesithupha"
        ],
        "explain": "\"Ishumi nesithupha\" = Sixteen.",
        "explainFr": "« Ishumi nesithupha » = Seize."
      }
    ]
  },
  {
    "id": "zu-k3c-7",
    "stageId": "zulu-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Isivivinyo sezinombolo: the numbers test",
    "titleFr": "Isivivinyo sezinombolo : l'épreuve des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "zu-k3c7-q1",
        "type": "multiple-choice",
        "question": "The numbers test. Nomsa: \"Amarandi angamashumi amabili.\" How much?",
        "questionFr": "L'épreuve des nombres. Nomsa : « Amarandi angamashumi amabili. » Combien ?",
        "correctAnswer": "R20",
        "options": [
          "R20",
          "R12",
          "R2",
          "R200"
        ],
        "talk": {
          "who": "ada",
          "line": "Amarandi angamashumi amabili."
        }
      },
      {
        "id": "zu-k3c7-m1",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesishiyagalolunye\" mean?",
        "questionFr": "Que veut dire « Ishumi nesishiyagalolunye » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "Sixteen",
          "Rand",
          "Nineteen",
          "Twenty"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Seize",
          "Rand",
          "Dix-neuf",
          "Vingt"
        ],
        "explain": "\"Ishumi nesishiyagalolunye\" = Nineteen.",
        "explainFr": "« Ishumi nesishiyagalolunye » = Dix-neuf."
      },
      {
        "id": "zu-k3c7-m2",
        "type": "multiple-choice",
        "question": "What does \"Halala\" mean?",
        "questionFr": "Que veut dire « Halala » ?",
        "correctAnswer": "Hooray, congratulations",
        "options": [
          "Hooray, congratulations",
          "Cake",
          "Month, moon",
          "Gift"
        ],
        "correctAnswerFr": "Bravo, félicitations",
        "optionsFr": [
          "Bravo, félicitations",
          "Gâteau",
          "Mois, lune",
          "Cadeau"
        ],
        "explain": "\"Halala!\" = hooray: for birthdays, weddings, good news.",
        "explainFr": "« Halala ! » = bravo : pour les anniversaires, les mariages, les bonnes nouvelles."
      },
      {
        "id": "zu-k3c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Zulu?",
        "questionFr": "Comment dit-on « Cadeau » en zoulou ?",
        "correctAnswer": "Isipho",
        "options": [
          "Inyanga",
          "Isipho",
          "Ikhekhe",
          "Halala"
        ],
        "explain": "\"Isipho\" = gift: also the name Sipho!",
        "explainFr": "« Isipho » = cadeau : c'est aussi le prénom Sipho !"
      },
      {
        "id": "zu-k3c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Zulu?",
        "questionFr": "Comment dit-on « Neuf » en zoulou ?",
        "correctAnswer": "Isishiyagalolunye",
        "options": [
          "Isishiyagalolunye",
          "Isishiyagalombili",
          "Ishumi nambili",
          "Ishumi nanhlanu"
        ],
        "explain": "\"Isishiyagalolunye\" = nine: \"leave out one\".",
        "explainFr": "« Isishiyagalolunye » = neuf : « en laisser un »."
      },
      {
        "id": "zu-k3c7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Zulu?",
        "questionFr": "Comment dit-on « Treize » en zoulou ?",
        "correctAnswer": "Ishumi nantathu",
        "options": [
          "Isishiyagalolunye",
          "Isishiyagalombili",
          "Ishumi nantathu",
          "Ishumi nanhlanu"
        ],
        "explain": "\"Ishumi nantathu\" = Thirteen.",
        "explainFr": "« Ishumi nantathu » = Treize."
      },
      {
        "id": "zu-k3c7-m6",
        "type": "multiple-choice",
        "question": "What does \"Uneminyaka emingaki?\" mean?",
        "questionFr": "Que veut dire « Uneminyaka emingaki? » ?",
        "correctAnswer": "How old are you?",
        "options": [
          "I am ten years old",
          "Than",
          "How old are you?",
          "Years"
        ],
        "correctAnswerFr": "Quel âge as-tu ?",
        "optionsFr": [
          "J'ai dix ans",
          "Que",
          "Quel âge as-tu ?",
          "Années, ans"
        ],
        "explain": "\"Une-\" = you have, \"iminyaka emingaki\" = how many years.",
        "explainFr": "« Une- » = tu as, « iminyaka emingaki » = combien d'années."
      },
      {
        "id": "zu-k3c7-m7",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nesishiyagalombili\" mean?",
        "questionFr": "Que veut dire « Ishumi nesishiyagalombili » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Eighteen",
          "Twenty",
          "Nineteen",
          "Seventeen"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Dix-huit",
          "Vingt",
          "Dix-neuf",
          "Dix-sept"
        ],
        "explain": "\"Ishumi nesishiyagalombili\" = Eighteen.",
        "explainFr": "« Ishumi nesishiyagalombili » = Dix-huit."
      },
      {
        "id": "zu-k3c7-m8",
        "type": "multiple-choice",
        "question": "What does \"Ikhekhe\" mean?",
        "questionFr": "Que veut dire « Ikhekhe » ?",
        "correctAnswer": "Cake",
        "options": [
          "Party, celebration",
          "Hooray, congratulations",
          "Month, moon",
          "Cake"
        ],
        "correctAnswerFr": "Gâteau",
        "optionsFr": [
          "Fête",
          "Bravo, félicitations",
          "Mois, lune",
          "Gâteau"
        ],
        "explain": "\"Ikhekhe\" = Cake.",
        "explainFr": "« Ikhekhe » = Gâteau."
      },
      {
        "id": "zu-k3c7-m9",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nantathu\" mean?",
        "questionFr": "Que veut dire « Ishumi nantathu » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Thirteen",
          "Nine",
          "Eleven",
          "Twelve"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Treize",
          "Neuf",
          "Onze",
          "Douze"
        ],
        "explain": "\"Ishumi nantathu\" = Thirteen.",
        "explainFr": "« Ishumi nantathu » = Treize."
      },
      {
        "id": "zu-k3c7-m10",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Zulu",
        "questionFr": "Écris « Seize » en zoulou",
        "correctAnswer": "Ishumi nesithupha",
        "explain": "\"Ishumi nesithupha\" = Sixteen.",
        "explainFr": "« Ishumi nesithupha » = Seize."
      },
      {
        "id": "zu-k3c7-m11",
        "type": "multiple-choice",
        "question": "Nomsa asks: \"Letha amapuleti ayishumi.\" Give the right number.",
        "questionFr": "Nomsa demande : « Letha amapuleti ayishumi. » Donne le bon nombre.",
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
          "line": "Letha amapuleti ayishumi.",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "zu-k3c7-m12",
        "type": "multiple-choice",
        "question": "\"USipho mdala kunoNomsa.\" Who is older?",
        "questionFr": "« USipho mdala kunoNomsa. » Qui est le plus âgé ?",
        "correctAnswer": "Sipho",
        "options": [
          "Sipho",
          "Nomsa",
          "Both the same",
          "Nobody"
        ],
        "correctAnswerFr": "Sipho",
        "optionsFr": [
          "Sipho",
          "Nomsa",
          "Le même âge",
          "Personne"
        ],
        "explain": "\"Kuno-\" = than: older than Nomsa.",
        "explainFr": "« Kuno- » = que : plus âgé que Nomsa."
      },
      {
        "id": "zu-k3c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Month, moon\" in Zulu?",
        "questionFr": "Comment dit-on « Mois, lune » en zoulou ?",
        "correctAnswer": "Inyanga",
        "options": [
          "Umcimbi",
          "Halala",
          "Inyanga",
          "Usuku lokuzalwa"
        ],
        "explain": "\"Inyanga\" = Month, moon.",
        "explainFr": "« Inyanga » = Mois, lune."
      },
      {
        "id": "zu-k3c7-m14",
        "type": "multiple-choice",
        "question": "Do what Themba says: \"Gida! Ngumcimbi!\"",
        "questionFr": "Fais ce que dit Themba : « Gida! Ngumcimbi! »",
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
        "explain": "Dance at the party!",
        "explainFr": "Danse à la fête !",
        "act": {
          "scene": "obi",
          "line": "Gida! Ngumcimbi!",
          "npc": "obinna"
        }
      },
      {
        "id": "zu-k3c7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"I am ten years old\" in Zulu?",
        "questionFr": "Comment dit-on « J'ai dix ans » en zoulou ?",
        "correctAnswer": "Ngineminyaka eyishumi",
        "options": [
          "Ngineminyaka eyishumi",
          "Uneminyaka emingaki?",
          "Iminyaka",
          "Omncane"
        ],
        "explain": "\"Ngine-\" = I have: you HAVE years in Zulu, like in French.",
        "explainFr": "« Ngine- » = j'ai : on A des années, comme en français."
      },
      {
        "id": "zu-k3c7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Rand\" in Zulu?",
        "questionFr": "Comment dit-on « Rand » en zoulou ?",
        "correctAnswer": "Irandi",
        "options": [
          "Irandi",
          "Amashumi amabili",
          "Ishumi nesishiyagalolunye",
          "Ishumi nesithupha"
        ],
        "explain": "\"Irandi\" = the rand, South Africa's money; many: \"amarandi\".",
        "explainFr": "« Irandi » = le rand, la monnaie sud-africaine ; plusieurs : « amarandi »."
      },
      {
        "id": "zu-k3c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Than\" in Zulu?",
        "questionFr": "Comment dit-on « Que » en zoulou ?",
        "correctAnswer": "Kuno",
        "options": [
          "Kuno",
          "Uneminyaka emingaki?",
          "Omncane",
          "Iminyaka"
        ],
        "explain": "\"Kuno\" = Than.",
        "explainFr": "« Kuno » = Que."
      },
      {
        "id": "zu-k3c7-m18",
        "type": "multiple-choice",
        "question": "What does \"Ishumi nanye\" mean?",
        "questionFr": "Que veut dire « Ishumi nanye » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Eight",
          "Eleven",
          "Nine",
          "Twelve"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Huit",
          "Onze",
          "Neuf",
          "Douze"
        ],
        "explain": "\"Ishumi nanye\" = ten and one: eleven.",
        "explainFr": "« Ishumi nanye » = dix et un : onze."
      },
      {
        "id": "zu-k3c7-q20",
        "type": "multiple-choice",
        "question": "Thisha: \"Uyakwazi ukubala!\" What can you do?",
        "questionFr": "Thisha : « Uyakwazi ukubala ! » Que sais-tu faire ?",
        "correctAnswer": "Count",
        "options": [
          "Count",
          "Sing",
          "Cook",
          "Find the way home"
        ],
        "correctAnswerFr": "Compter",
        "optionsFr": [
          "Compter",
          "Chanter",
          "Cuisiner",
          "Trouver le chemin de la maison"
        ]
      }
    ]
  },
  // <<< stage-3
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
