import { Lesson } from '../../types';

export const amharicLessons: Lesson[] = [
  // >>> new course (art/lessons/amharic_*.py): stage blocks in order
  // >>> stage-1 (art/lessons/amharic_stage1.py)
  {
    "id": "am-lesson-1",
    "stageId": "amharic-stage-1",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "ሰላም! Meet Dawit and Meron",
    "titleFr": "ሰላም ! Rencontre Dawit et Meron",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-l1-q1",
        "type": "multiple-choice",
        "question": "Dawit waves at you across the square. What is he saying?",
        "questionFr": "Dawit te fait signe de l'autre côté de la place. Que dit-il ?",
        "correctAnswer": "Hello",
        "options": [
          "Hello",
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
        "explain": "\"ሰላም!\" = hello (peace). You answer \"ሰላም!\" too.",
        "explainFr": "« ሰላም ! » = bonjour (paix). Tu réponds « ሰላም ! » aussi.",
        "talk": {
          "who": "ugo",
          "line": "ሰላም!",
          "wave": true,
          "reply": "ሰላም!"
        }
      },
      {
        "id": "am-l1-q2",
        "type": "multiple-choice",
        "question": "What does \"ሰላም\" mean?",
        "questionFr": "Que veut dire « ሰላም » ?",
        "correctAnswer": "Hello",
        "options": [
          "Hello",
          "What is your name?",
          "Thank God (I am fine)",
          "How are you?"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Bonjour",
          "Comment vous appelez-vous ?",
          "Dieu merci (ça va)",
          "Ça va ?"
        ],
        "explain": "\"ሰላም\" (selam) = peace: the everyday hello, to anyone.",
        "explainFr": "« ሰላም » (selam) = paix : le bonjour de tous les jours, pour tout le monde."
      },
      {
        "id": "am-l1-q3",
        "type": "multiple-choice",
        "question": "What does \"ጤና ይስጥልኝ\" mean?",
        "questionFr": "Que veut dire « ጤና ይስጥልኝ » ?",
        "correctAnswer": "Hello (polite)",
        "options": [
          "Thank you",
          "How are you?",
          "Hello (polite)",
          "I am fine"
        ],
        "correctAnswerFr": "Bonjour (poli)",
        "optionsFr": [
          "Merci",
          "Ça va ?",
          "Bonjour (poli)",
          "Je vais bien"
        ],
        "explain": "\"ጤና ይስጥልኝ\" = may God give you health for me: the polite hello, for elders and strangers.",
        "explainFr": "« ጤና ይስጥልኝ » = que Dieu te donne la santé pour moi : le bonjour poli, pour les anciens et les inconnus."
      },
      {
        "id": "am-l1-q4",
        "type": "multiple-choice",
        "question": "Meron asks you something. What does she want to know?",
        "questionFr": "Meron te demande quelque chose. Que veut-elle savoir ?",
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
        "explain": "\"ሰላም ነው?\" = is it peace? How are you?",
        "explainFr": "« ሰላም ነው ? » = est-ce la paix ? Ça va ?",
        "talk": {
          "who": "ada",
          "line": "ሰላም! ሰላም ነው?",
          "reply": "ደህና ነኝ!"
        }
      },
      {
        "id": "am-l1-q5",
        "type": "multiple-choice",
        "question": "What does \"ሰላም ነው?\" mean?",
        "questionFr": "Que veut dire « ሰላም ነው? » ?",
        "correctAnswer": "How are you?",
        "options": [
          "I am fine",
          "Thank you",
          "What is your name?",
          "How are you?"
        ],
        "correctAnswerFr": "Ça va ?",
        "optionsFr": [
          "Je vais bien",
          "Merci",
          "Comment vous appelez-vous ?",
          "Ça va ?"
        ],
        "explain": "\"ሰላም\" = peace, \"ነው\" = is: is it peace? The easy \"how are you\", to anyone.",
        "explainFr": "« ሰላም » = paix, « ነው » = est : est-ce la paix ? Le « ça va ? » facile, pour tout le monde."
      },
      {
        "id": "am-l1-q6",
        "type": "multiple-choice",
        "question": "What does \"ደህና ነኝ\" mean?",
        "questionFr": "Que veut dire « ደህና ነኝ » ?",
        "correctAnswer": "I am fine",
        "options": [
          "Thank God (I am fine)",
          "Hello",
          "Name",
          "I am fine"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Dieu merci (ça va)",
          "Bonjour",
          "Nom",
          "Je vais bien"
        ],
        "explain": "\"ደህና\" = well, \"ነኝ\" = I am.",
        "explainFr": "« ደህና » = bien, « ነኝ » = je suis."
      },
      {
        "id": "am-l1-q7",
        "type": "type-answer",
        "question": "Answer Meron: tell her you are fine.",
        "questionFr": "Réponds à Meron : dis-lui que tu vas bien.",
        "correctAnswer": "ደህና ነኝ",
        "explain": "\"ደህና ነኝ\" = I am fine (ደህና = well, ነኝ = I am). You can type it in Latin: dehna negn.",
        "explainFr": "« ደህና ነኝ » = je vais bien. Tu peux l'écrire en lettres latines : dehna negn."
      },
      {
        "id": "am-l1-q8",
        "type": "multiple-choice",
        "question": "What does \"እግዚአብሔር ይመስገን\" mean?",
        "questionFr": "Que veut dire « እግዚአብሔር ይመስገን » ?",
        "correctAnswer": "Thank God (I am fine)",
        "options": [
          "Thank God (I am fine)",
          "What is your name?",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Dieu merci (ça va)",
        "optionsFr": [
          "Dieu merci (ça va)",
          "Comment vous appelez-vous ?",
          "Ça va ?",
          "Je vais bien"
        ],
        "explain": "The usual answer to \"how are you?\": thank God, all is well.",
        "explainFr": "La réponse habituelle à « ça va ? » : Dieu merci, tout va bien."
      },
      {
        "id": "am-l1-q9",
        "type": "multiple-choice",
        "question": "What does \"ስም\" mean?",
        "questionFr": "Que veut dire « ስም » ?",
        "correctAnswer": "Name",
        "options": [
          "What is your name?",
          "Name",
          "Hello (polite)",
          "I am fine"
        ],
        "correctAnswerFr": "Nom",
        "optionsFr": [
          "Comment vous appelez-vous ?",
          "Nom",
          "Bonjour (poli)",
          "Je vais bien"
        ],
        "explain": "\"ስም\" = Name.",
        "explainFr": "« ስም » = Nom."
      },
      {
        "id": "am-l1-q10",
        "type": "multiple-choice",
        "question": "What does Dawit ask you?",
        "questionFr": "Que te demande Dawit ?",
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
          "line": "ስምዎ ማን ነው?"
        }
      },
      {
        "id": "am-l1-q11",
        "type": "type-answer",
        "question": "Answer Dawit with YOUR name: \"ስሜ … ነው\" (sime … new)",
        "questionFr": "Réponds à Dawit avec TON prénom : « ስሜ … ነው » (sime … new)",
        "correctAnswer": "ስሜ … ነው",
        "explain": "ስሜ … ነው = My name is … (ስሜ = my name, ነው = is). Type it in Latin: sime Mark new.",
        "explainFr": "ስሜ … ነው = Je m'appelle … (ስሜ = mon nom, ነው = est). Écris-le en lettres latines : sime Mark new.",
        "acceptPrefix": "ስሜ",
        "talk": {
          "who": "ugo",
          "line": "ስምዎ ማን ነው?",
          "reply": "እንኳን ደህና መጡ፣ {name}!"
        }
      },
      {
        "id": "am-l1-q12",
        "type": "multiple-choice",
        "question": "What does \"ስምዎ ማን ነው?\" mean?",
        "questionFr": "Que veut dire « ስምዎ ማን ነው? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "How are you?",
          "Hello (polite)",
          "What is your name?",
          "Hello"
        ],
        "correctAnswerFr": "Comment vous appelez-vous ?",
        "optionsFr": [
          "Ça va ?",
          "Bonjour (poli)",
          "Comment vous appelez-vous ?",
          "Bonjour"
        ],
        "explain": "\"ስምዎ\" = your name (polite), \"ማን\" = who, \"ነው\" = is: your name is who?",
        "explainFr": "« ስምዎ » = votre nom (poli), « ማን » = qui, « ነው » = est : votre nom est qui ?"
      },
      {
        "id": "am-l1-q13",
        "type": "multiple-choice",
        "question": "What does \"አመሰግናለሁ\" mean?",
        "questionFr": "Que veut dire « አመሰግናለሁ » ?",
        "correctAnswer": "Thank you",
        "options": [
          "What is your name?",
          "I am fine",
          "Thank you",
          "Hello (polite)"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Comment vous appelez-vous ?",
          "Je vais bien",
          "Merci",
          "Bonjour (poli)"
        ],
        "explain": "\"አመሰግናለሁ\" = I thank (you). \"በጣም አመሰግናለሁ\" = thank you very much.",
        "explainFr": "« አመሰግናለሁ » = je (vous) remercie."
      },
      {
        "id": "am-l1-q14",
        "type": "multiple-choice",
        "question": "What is Meron telling you?",
        "questionFr": "Que te dit Meron ?",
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
        "explain": "\"ስሜ ሜሮን ነው\" = my name is Meron.",
        "explainFr": "« ስሜ ሜሮን ነው » = je m'appelle Meron.",
        "talk": {
          "who": "ada",
          "line": "ስሜ ሜሮን ነው።"
        }
      },
      {
        "id": "am-l1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hello\" in Amharic?",
        "questionFr": "Comment dit-on « Bonjour » en amharique ?",
        "correctAnswer": "ሰላም",
        "options": [
          "ስም",
          "አመሰግናለሁ",
          "ሰላም",
          "ጤና ይስጥልኝ"
        ],
        "explain": "\"ሰላም\" (selam) = peace: the everyday hello, to anyone.",
        "explainFr": "« ሰላም » (selam) = paix : le bonjour de tous les jours, pour tout le monde."
      },
      {
        "id": "am-l1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Amharic?",
        "questionFr": "Comment dit-on « Ça va ? » en amharique ?",
        "correctAnswer": "ሰላም ነው?",
        "options": [
          "ሰላም",
          "ጤና ይስጥልኝ",
          "ሰላም ነው?",
          "እግዚአብሔር ይመስገን"
        ],
        "explain": "\"ሰላም\" = peace, \"ነው\" = is: is it peace? The easy \"how are you\", to anyone.",
        "explainFr": "« ሰላም » = paix, « ነው » = est : est-ce la paix ? Le « ça va ? » facile, pour tout le monde."
      },
      {
        "id": "am-l1-q17",
        "type": "multiple-choice",
        "question": "In \"ስሜ ሜሮን ነው\", which word means \"my name\"?",
        "questionFr": "Dans « ስሜ ሜሮን ነው », quel mot veut dire « mon nom » ?",
        "correctAnswer": "ስሜ",
        "options": [
          "ስሜ",
          "ሜሮን",
          "ነው",
          "ስምዎ"
        ],
        "explain": "\"ስም\" = name; ስሜ = my name, ስምዎ = your name (polite). \"ነው\" = is, and it comes LAST: Amharic puts the verb at the end.",
        "explainFr": "« ስም » = nom ; ስሜ = mon nom, ስምዎ = votre nom (poli). « ነው » = est, et il vient À LA FIN : en amharique le verbe est en dernier."
      },
      {
        "id": "am-l1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Hello (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Bonjour (poli) » en amharique ?",
        "correctAnswer": "ጤና ይስጥልኝ",
        "options": [
          "ሰላም ነው?",
          "ሰላም",
          "ስምዎ ማን ነው?",
          "ጤና ይስጥልኝ"
        ],
        "explain": "\"ጤና ይስጥልኝ\" = may God give you health for me: the polite hello, for elders and strangers.",
        "explainFr": "« ጤና ይስጥልኝ » = que Dieu te donne la santé pour moi : le bonjour poli, pour les anciens et les inconnus."
      },
      {
        "id": "am-l1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Amharic?",
        "questionFr": "Comment dit-on « Je vais bien » en amharique ?",
        "correctAnswer": "ደህና ነኝ",
        "options": [
          "እግዚአብሔር ይመስገን",
          "ስም",
          "ደህና ነኝ",
          "ስምዎ ማን ነው?"
        ],
        "explain": "\"ደህና\" = well, \"ነኝ\" = I am.",
        "explainFr": "« ደህና » = bien, « ነኝ » = je suis."
      },
      {
        "id": "am-l1-q20",
        "type": "multiple-choice",
        "question": "Meron gives you some roasted barley (kolo). What do you say?",
        "questionFr": "Meron te donne de l'orge grillée (kolo). Que dis-tu ?",
        "correctAnswer": "አመሰግናለሁ",
        "options": [
          "አመሰግናለሁ",
          "ሰላም",
          "ደህና ነኝ",
          "ሰላም ነው?"
        ],
        "talk": {
          "who": "ada",
          "line": "ይኸው!",
          "reply": "አመሰግናለሁ!"
        }
      }
    ]
  },
  {
    "id": "am-lesson-2",
    "stageId": "amharic-stage-1",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "In Meron's room: open, close, light",
    "titleFr": "Dans la chambre de Meron : ouvrir, fermer, allumer",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-l2-q1",
        "type": "multiple-choice",
        "question": "What does \"በር\" mean?",
        "questionFr": "Que veut dire « በር » ?",
        "correctAnswer": "Door",
        "options": [
          "Light, lamp",
          "Darkness, dark",
          "Switch on (polite)",
          "Door"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Lumière, lampe",
          "Obscurité, sombre",
          "Allumez",
          "Porte"
        ],
        "explain": "\"በር\" = Door.",
        "explainFr": "« በር » = Porte."
      },
      {
        "id": "am-l2-q2",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"በሩን ይዝጉ\" = close the door.",
        "explainFr": "« በሩን ይዝጉ » = fermez la porte.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "በሩን ይዝጉ።"
        }
      },
      {
        "id": "am-l2-q3",
        "type": "multiple-choice",
        "question": "What does \"መብራት\" mean?",
        "questionFr": "Que veut dire « መብራት » ?",
        "correctAnswer": "Light, lamp",
        "options": [
          "Light, lamp",
          "Room",
          "Switch off the light",
          "Darkness, dark"
        ],
        "correctAnswerFr": "Lumière, lampe",
        "optionsFr": [
          "Lumière, lampe",
          "Chambre, pièce",
          "Éteignez la lumière",
          "Obscurité, sombre"
        ],
        "explain": "\"መብራት\" = Light, lamp.",
        "explainFr": "« መብራት » = Lumière, lampe."
      },
      {
        "id": "am-l2-q4",
        "type": "multiple-choice",
        "question": "What does \"ክፍል\" mean?",
        "questionFr": "Que veut dire « ክፍል » ?",
        "correctAnswer": "Room",
        "options": [
          "Door",
          "Switch on (polite)",
          "Close the door",
          "Room"
        ],
        "correctAnswerFr": "Chambre, pièce",
        "optionsFr": [
          "Porte",
          "Allumez",
          "Fermez la porte",
          "Chambre, pièce"
        ],
        "explain": "\"ክፍል\" = Room.",
        "explainFr": "« ክፍል » = Chambre, pièce."
      },
      {
        "id": "am-l2-q5",
        "type": "multiple-choice",
        "question": "What does \"ይክፈቱ\" mean?",
        "questionFr": "Que veut dire « ይክፈቱ » ?",
        "correctAnswer": "Open (polite)",
        "options": [
          "Close the door",
          "Light, lamp",
          "Open (polite)",
          "Darkness, dark"
        ],
        "correctAnswerFr": "Ouvrez",
        "optionsFr": [
          "Fermez la porte",
          "Lumière, lampe",
          "Ouvrez",
          "Obscurité, sombre"
        ],
        "explain": "\"ይክፈቱ\" = open! (the polite form: it fits anyone).",
        "explainFr": "« ይክፈቱ » = ouvrez ! (la forme polie : elle convient à tous)."
      },
      {
        "id": "am-l2-q6",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"መብራቱን ያጥፉ\" = switch off the light.",
        "explainFr": "« መብራቱን ያጥፉ » = éteignez la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "መብራቱን ያጥፉ።"
        }
      },
      {
        "id": "am-l2-q7",
        "type": "multiple-choice",
        "question": "What does \"በሩን ይዝጉ\" mean?",
        "questionFr": "Que veut dire « በሩን ይዝጉ » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Close the door",
          "Darkness, dark",
          "Open (polite)",
          "Door"
        ],
        "correctAnswerFr": "Fermez la porte",
        "optionsFr": [
          "Fermez la porte",
          "Obscurité, sombre",
          "Ouvrez",
          "Porte"
        ],
        "explain": "\"በሩን\" = the door (the ending -ን marks the thing you act on); \"ይዝጉ\" = close (polite).",
        "explainFr": "« በሩን » = la porte (la terminaison -ን marque la chose sur laquelle on agit) ; « ይዝጉ » = fermez (poli)."
      },
      {
        "id": "am-l2-q8",
        "type": "multiple-choice",
        "question": "What does \"ያብሩ\" mean?",
        "questionFr": "Que veut dire « ያብሩ » ?",
        "correctAnswer": "Switch on (polite)",
        "options": [
          "Darkness, dark",
          "Switch on (polite)",
          "Light, lamp",
          "Open (polite)"
        ],
        "correctAnswerFr": "Allumez",
        "optionsFr": [
          "Obscurité, sombre",
          "Allumez",
          "Lumière, lampe",
          "Ouvrez"
        ],
        "explain": "\"ያብሩ\" = Switch on (polite).",
        "explainFr": "« ያብሩ » = Allumez."
      },
      {
        "id": "am-l2-q9",
        "type": "multiple-choice",
        "question": "What does \"መብራቱን ያጥፉ\" mean?",
        "questionFr": "Que veut dire « መብራቱን ያጥፉ » ?",
        "correctAnswer": "Switch off the light",
        "options": [
          "Light, lamp",
          "Switch off the light",
          "Switch on (polite)",
          "Open (polite)"
        ],
        "correctAnswerFr": "Éteignez la lumière",
        "optionsFr": [
          "Lumière, lampe",
          "Éteignez la lumière",
          "Allumez",
          "Ouvrez"
        ],
        "explain": "\"መብራቱን\" = the light; \"ያጥፉ\" = put out, switch off (polite).",
        "explainFr": "« መብራቱን » = la lumière ; « ያጥፉ » = éteignez (poli)."
      },
      {
        "id": "am-l2-q10",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"በሩን ይክፈቱ\" = open the door.",
        "explainFr": "« በሩን ይክፈቱ » = ouvrez la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "በሩን ይክፈቱ።"
        }
      },
      {
        "id": "am-l2-q11",
        "type": "multiple-choice",
        "question": "What does \"ጨለማ\" mean?",
        "questionFr": "Que veut dire « ጨለማ » ?",
        "correctAnswer": "Darkness, dark",
        "options": [
          "Darkness, dark",
          "Open (polite)",
          "Light, lamp",
          "Switch off the light"
        ],
        "correctAnswerFr": "Obscurité, sombre",
        "optionsFr": [
          "Obscurité, sombre",
          "Ouvrez",
          "Lumière, lampe",
          "Éteignez la lumière"
        ],
        "explain": "\"ጨለማ\" = Darkness, dark.",
        "explainFr": "« ጨለማ » = Obscurité, sombre."
      },
      {
        "id": "am-l2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Open (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Ouvrez » en amharique ?",
        "correctAnswer": "ይክፈቱ",
        "options": [
          "በር",
          "ያብሩ",
          "ይክፈቱ",
          "ጨለማ"
        ],
        "explain": "\"ይክፈቱ\" = open! (the polite form: it fits anyone).",
        "explainFr": "« ይክፈቱ » = ouvrez ! (la forme polie : elle convient à tous)."
      },
      {
        "id": "am-l2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Amharic?",
        "questionFr": "Comment dit-on « Fermez la porte » en amharique ?",
        "correctAnswer": "በሩን ይዝጉ",
        "options": [
          "መብራቱን ያጥፉ",
          "በር",
          "ያብሩ",
          "በሩን ይዝጉ"
        ],
        "explain": "\"በሩን\" = the door (the ending -ን marks the thing you act on); \"ይዝጉ\" = close (polite).",
        "explainFr": "« በሩን » = la porte (la terminaison -ን marque la chose sur laquelle on agit) ; « ይዝጉ » = fermez (poli)."
      },
      {
        "id": "am-l2-q14",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"መብራቱን ያብሩ\" = switch on the light.",
        "explainFr": "« መብራቱን ያብሩ » = allumez la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "መብራቱን ያብሩ።"
        }
      },
      {
        "id": "am-l2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Light, lamp\" in Amharic?",
        "questionFr": "Comment dit-on « Lumière, lampe » en amharique ?",
        "correctAnswer": "መብራት",
        "options": [
          "መብራት",
          "በሩን ይዝጉ",
          "ይክፈቱ",
          "ክፍል"
        ],
        "explain": "\"መብራት\" = Light, lamp.",
        "explainFr": "« መብራት » = Lumière, lampe."
      },
      {
        "id": "am-l2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Room\" in Amharic?",
        "questionFr": "Comment dit-on « Chambre, pièce » en amharique ?",
        "correctAnswer": "ክፍል",
        "options": [
          "መብራት",
          "ይክፈቱ",
          "ጨለማ",
          "ክፍል"
        ],
        "explain": "\"ክፍል\" = Room.",
        "explainFr": "« ክፍል » = Chambre, pièce."
      },
      {
        "id": "am-l2-q17",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"ጨለማ ነው\" = it is dark. Switch on the light.",
        "explainFr": "« ጨለማ ነው » = il fait sombre. Allumez la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "ጨለማ ነው። መብራቱን ያብሩ።"
        }
      },
      {
        "id": "am-l2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Switch on (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Allumez » en amharique ?",
        "correctAnswer": "ያብሩ",
        "options": [
          "መብራቱን ያጥፉ",
          "በር",
          "ያብሩ",
          "በሩን ይዝጉ"
        ],
        "explain": "\"ያብሩ\" = Switch on (polite).",
        "explainFr": "« ያብሩ » = Allumez."
      },
      {
        "id": "am-l2-q19",
        "type": "multiple-choice",
        "question": "Meron says \"በጣም አመሰግናለሁ!\" after you help her. What does it mean?",
        "questionFr": "Meron dit « በጣም አመሰግናለሁ ! » après ton aide. Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Thank you very much",
          "Good morning",
          "Close the door",
          "Sit down"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Merci beaucoup",
          "Bonjour",
          "Ferme la porte",
          "Assieds-toi"
        ],
        "explain": "\"በጣም\" = very, \"አመሰግናለሁ\" = thank you. You answer \"ምንም አይደለም\" = it is nothing.",
        "explainFr": "« በጣም » = très, « አመሰግናለሁ » = merci. Tu réponds « ምንም አይደለም » = ce n'est rien.",
        "talk": {
          "who": "ada",
          "line": "በጣም አመሰግናለሁ!",
          "reply": "ምንም አይደለም!"
        }
      },
      {
        "id": "am-l2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Amharic?",
        "questionFr": "Comment dit-on « Porte » en amharique ?",
        "correctAnswer": "በር",
        "options": [
          "መብራት",
          "መብራቱን ያጥፉ",
          "በር",
          "ያብሩ"
        ],
        "explain": "\"በር\" = Door.",
        "explainFr": "« በር » = Porte."
      }
    ]
  },
  {
    "id": "am-lesson-3",
    "stageId": "amharic-stage-1",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "ጥሩ ነው, ገባኝ: the fidel, letters of Amharic",
    "titleFr": "ጥሩ ነው, ገባኝ : le fidel, les lettres de l’amharique",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-l3-q1",
        "type": "multiple-choice",
        "question": "Amharic letters stand for a whole syllable. How do you read \"ለ\"?",
        "questionFr": "Les lettres amhariques sont des syllabes. Comment lit-on « ለ » ?",
        "correctAnswer": "le",
        "options": [
          "le",
          "l",
          "a",
          "el"
        ],
        "explain": "Each letter = a consonant + a vowel. ለ le, ሉ lu, ሊ li, ላ la, ሌ le, ል l, ሎ lo: the same l, seven vowels.",
        "explainFr": "Chaque lettre = une consonne + une voyelle. ለ le, ሉ lu, ሊ li, ላ la, ሌ le, ል l, ሎ lo : le même l, sept voyelles."
      },
      {
        "id": "am-l3-q2",
        "type": "multiple-choice",
        "question": "What does \"ጥሩ ነው\" mean?",
        "questionFr": "Que veut dire « ጥሩ ነው » ?",
        "correctAnswer": "It is good",
        "options": [
          "Milk",
          "It is good",
          "I understand",
          "Please say it again"
        ],
        "correctAnswerFr": "C'est bien",
        "optionsFr": [
          "Lait",
          "C'est bien",
          "Je comprends",
          "Répétez, s’il vous plaît"
        ],
        "explain": "\"ጥሩ\" = good, \"ነው\" = it is. ጥ is a strong t, said with a click in the throat.",
        "explainFr": "« ጥሩ » = bon, « ነው » = c'est. ጥ est un t fort, avec un coup de gorge."
      },
      {
        "id": "am-l3-q3",
        "type": "multiple-choice",
        "question": "What does \"ውሃ\" mean?",
        "questionFr": "Que veut dire « ውሃ » ?",
        "correctAnswer": "Water",
        "options": [
          "Please say it again",
          "Stand up (polite)",
          "Water",
          "Slowly (polite)"
        ],
        "correctAnswerFr": "Eau",
        "optionsFr": [
          "Répétez, s’il vous plaît",
          "Levez-vous",
          "Eau",
          "Doucement"
        ],
        "explain": "\"ውሃ\" = Water.",
        "explainFr": "« ውሃ » = Eau."
      },
      {
        "id": "am-l3-q4",
        "type": "multiple-choice",
        "question": "What does \"ወተት\" mean?",
        "questionFr": "Que veut dire « ወተት » ?",
        "correctAnswer": "Milk",
        "options": [
          "Stand up (polite)",
          "Milk",
          "Water",
          "It is good"
        ],
        "correctAnswerFr": "Lait",
        "optionsFr": [
          "Levez-vous",
          "Lait",
          "Eau",
          "C'est bien"
        ],
        "explain": "\"ወተት\" = Milk.",
        "explainFr": "« ወተት » = Lait."
      },
      {
        "id": "am-l3-q5",
        "type": "multiple-choice",
        "question": "Look at ለ ሉ ሊ ላ. What changes from one letter to the next?",
        "questionFr": "Regarde ለ ሉ ሊ ላ. Qu'est-ce qui change d'une lettre à l'autre ?",
        "correctAnswer": "The vowel",
        "options": [
          "The vowel",
          "The consonant",
          "Nothing",
          "The size"
        ],
        "correctAnswerFr": "La voyelle",
        "optionsFr": [
          "La voyelle",
          "La consonne",
          "Rien",
          "La taille"
        ],
        "explain": "A little mark on the letter changes the vowel: a foot for u (ሉ), a ring for i (ሊ), a longer leg for a (ላ). The Latin under each word helps you read.",
        "explainFr": "Un petit signe sur la lettre change la voyelle : un pied pour u (ሉ), un rond pour i (ሊ), une jambe plus longue pour a (ላ). Le latin sous chaque mot t'aide à lire."
      },
      {
        "id": "am-l3-q6",
        "type": "multiple-choice",
        "question": "What does \"ይነሱ\" mean?",
        "questionFr": "Que veut dire « ይነሱ » ?",
        "correctAnswer": "Stand up (polite)",
        "options": [
          "Please say it again",
          "I do not understand",
          "Stand up (polite)",
          "It is good"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Répétez, s’il vous plaît",
          "Je ne comprends pas",
          "Levez-vous",
          "C'est bien"
        ],
        "explain": "\"ይነሱ\" = Stand up (polite).",
        "explainFr": "« ይነሱ » = Levez-vous."
      },
      {
        "id": "am-l3-q7",
        "type": "multiple-choice",
        "question": "What does \"ገባኝ\" mean?",
        "questionFr": "Que veut dire « ገባኝ » ?",
        "correctAnswer": "I understand",
        "options": [
          "Milk",
          "Slowly (polite)",
          "I understand",
          "I do not understand"
        ],
        "correctAnswerFr": "Je comprends",
        "optionsFr": [
          "Lait",
          "Doucement",
          "Je comprends",
          "Je ne comprends pas"
        ],
        "explain": "\"ገባኝ\" = it went into me: I understand.",
        "explainFr": "« ገባኝ » = c'est entré en moi : je comprends."
      },
      {
        "id": "am-l3-q8",
        "type": "multiple-choice",
        "question": "How do you say \"not\" with an Amharic verb?",
        "questionFr": "Comment dit-on « ne ... pas » avec un verbe amharique ?",
        "correctAnswer": "Put al- before it and -m at the end",
        "options": [
          "Put al- before it and -m at the end",
          "Put it after the verb",
          "Say it louder",
          "Change nothing"
        ],
        "correctAnswerFr": "Mettre al- devant et -m à la fin",
        "optionsFr": [
          "Mettre al- devant et -m à la fin",
          "Le mettre après le verbe",
          "Le dire plus fort",
          "Ne rien changer"
        ],
        "explain": "\"ገባኝ\" = I understand, \"አልገባኝም\" = I do not understand.",
        "explainFr": "« ገባኝ » = je comprends, « አልገባኝም » = je ne comprends pas."
      },
      {
        "id": "am-l3-q9",
        "type": "multiple-choice",
        "question": "What does \"አልገባኝም\" mean?",
        "questionFr": "Que veut dire « አልገባኝም » ?",
        "correctAnswer": "I do not understand",
        "options": [
          "Stand up (polite)",
          "I do not understand",
          "Slowly (polite)",
          "Milk"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Levez-vous",
          "Je ne comprends pas",
          "Doucement",
          "Lait"
        ],
        "explain": "\"አል-\" before and \"-ም\" after the verb = not.",
        "explainFr": "« አል- » devant et « -ም » après le verbe = ne … pas."
      },
      {
        "id": "am-l3-q10",
        "type": "multiple-choice",
        "question": "What does \"እባክዎ ይድገሙ\" mean?",
        "questionFr": "Que veut dire « እባክዎ ይድገሙ » ?",
        "correctAnswer": "Please say it again",
        "options": [
          "I understand",
          "Slowly (polite)",
          "Water",
          "Please say it again"
        ],
        "correctAnswerFr": "Répétez, s’il vous plaît",
        "optionsFr": [
          "Je comprends",
          "Doucement",
          "Eau",
          "Répétez, s’il vous plaît"
        ],
        "explain": "\"እባክዎ\" = please (polite), \"ይድገሙ\" = repeat.",
        "explainFr": "« እባክዎ » = s'il vous plaît, « ይድገሙ » = répétez."
      },
      {
        "id": "am-l3-q11",
        "type": "multiple-choice",
        "question": "Read it: which word says \"wuha\" (water)?",
        "questionFr": "Lis : quel mot dit « wuha » (eau) ?",
        "correctAnswer": "ውሃ",
        "options": [
          "ውሃ",
          "ወተት",
          "በር",
          "ስም"
        ],
        "explain": "ው = wu, ሃ = ha: ውሃ wuha, water.",
        "explainFr": "ው = wu, ሃ = ha : ውሃ wuha, l'eau."
      },
      {
        "id": "am-l3-q12",
        "type": "multiple-choice",
        "question": "What does \"ቀስ ብለው\" mean?",
        "questionFr": "Que veut dire « ቀስ ብለው » ?",
        "correctAnswer": "Slowly (polite)",
        "options": [
          "I do not understand",
          "Slowly (polite)",
          "Please say it again",
          "I understand"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Je ne comprends pas",
          "Doucement",
          "Répétez, s’il vous plaît",
          "Je comprends"
        ],
        "explain": "\"ቀስ ብለው\" = Slowly (polite).",
        "explainFr": "« ቀስ ብለው » = Doucement."
      },
      {
        "id": "am-l3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Water\" in Amharic?",
        "questionFr": "Comment dit-on « Eau » en amharique ?",
        "correctAnswer": "ውሃ",
        "options": [
          "አልገባኝም",
          "ገባኝ",
          "ውሃ",
          "ቀስ ብለው"
        ],
        "explain": "\"ውሃ\" = Water.",
        "explainFr": "« ውሃ » = Eau."
      },
      {
        "id": "am-l3-q14",
        "type": "multiple-choice",
        "question": "Which word means \"stand up\"?",
        "questionFr": "Quel mot veut dire « lève-toi » ?",
        "correctAnswer": "ይነሱ",
        "options": [
          "ይነሱ",
          "ይክፈቱ",
          "ያብሩ",
          "ያጥፉ"
        ]
      },
      {
        "id": "am-l3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Amharic?",
        "questionFr": "Comment dit-on « Je comprends » en amharique ?",
        "correctAnswer": "ገባኝ",
        "options": [
          "ይነሱ",
          "አልገባኝም",
          "ገባኝ",
          "ቀስ ብለው"
        ],
        "explain": "\"ገባኝ\" = it went into me: I understand.",
        "explainFr": "« ገባኝ » = c'est entré en moi : je comprends."
      },
      {
        "id": "am-l3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Milk\" in Amharic?",
        "questionFr": "Comment dit-on « Lait » en amharique ?",
        "correctAnswer": "ወተት",
        "options": [
          "አልገባኝም",
          "ወተት",
          "ጥሩ ነው",
          "ቀስ ብለው"
        ],
        "explain": "\"ወተት\" = Milk.",
        "explainFr": "« ወተት » = Lait."
      },
      {
        "id": "am-l3-q17",
        "type": "multiple-choice",
        "question": "Meron speaks too fast. What do you say?",
        "questionFr": "Meron parle trop vite. Que dis-tu ?",
        "correctAnswer": "እባክዎ ይድገሙ",
        "options": [
          "እባክዎ ይድገሙ",
          "ገባኝ",
          "ሰላም",
          "አመሰግናለሁ"
        ],
        "explain": "\"እባክዎ ይድገሙ\" = please say it again. Add \"ቀስ ብለው\" = slowly.",
        "explainFr": "« እባክዎ ይድገሙ » = répétez, s'il vous plaît. Ajoute « ቀስ ብለው » = doucement.",
        "talk": {
          "who": "ada",
          "line": "ሰላም! ሰላም ነው? ስምዎ ማን ነው?"
        }
      },
      {
        "id": "am-l3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Levez-vous » en amharique ?",
        "correctAnswer": "ይነሱ",
        "options": [
          "ወተት",
          "ቀስ ብለው",
          "አልገባኝም",
          "ይነሱ"
        ],
        "explain": "\"ይነሱ\" = Stand up (polite).",
        "explainFr": "« ይነሱ » = Levez-vous."
      },
      {
        "id": "am-l3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"It is good\" in Amharic?",
        "questionFr": "Comment dit-on « C'est bien » en amharique ?",
        "correctAnswer": "ጥሩ ነው",
        "options": [
          "አልገባኝም",
          "ይነሱ",
          "ጥሩ ነው",
          "እባክዎ ይድገሙ"
        ],
        "explain": "\"ጥሩ\" = good, \"ነው\" = it is. ጥ is a strong t, said with a click in the throat.",
        "explainFr": "« ጥሩ » = bon, « ነው » = c'est. ጥ est un t fort, avec un coup de gorge."
      },
      {
        "id": "am-l3-q20",
        "type": "multiple-choice",
        "question": "Dawit explains, and now you understand. What do you say?",
        "questionFr": "Dawit explique, et maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "ገባኝ",
        "options": [
          "ገባኝ",
          "አልገባኝም",
          "እባክዎ ይድገሙ",
          "ሰላም"
        ]
      }
    ]
  },
  {
    "id": "am-lesson-4",
    "stageId": "amharic-stage-1",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "ገበያው የት ነው? Finding the way",
    "titleFr": "ገበያው የት ነው ? Trouver le chemin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-l4-q1",
        "type": "multiple-choice",
        "question": "Dawit is lost. What is he asking?",
        "questionFr": "Dawit est perdu. Que demande-t-il ?",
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
        "explain": "\"ገበያው የት ነው?\" = where is the market? (የት = where)",
        "explainFr": "« ገበያው የት ነው ? » = où est le marché ? (የት = où)",
        "talk": {
          "who": "ugo",
          "line": "ገበያው የት ነው?"
        }
      },
      {
        "id": "am-l4-q2",
        "type": "multiple-choice",
        "question": "What does \"ገበያ\" mean?",
        "questionFr": "Que veut dire « ገበያ » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Box, chest",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Boîte, coffre",
          "École",
          "Droite"
        ],
        "explain": "\"ገበያ\" = Market.",
        "explainFr": "« ገበያ » = Marché."
      },
      {
        "id": "am-l4-q3",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explain": "\"በቀጥታ ይሂዱ\" = go straight: the market is ahead.",
        "explainFr": "« በቀጥታ ይሂዱ » = allez tout droit : le marché est devant.",
        "place": {
          "kind": "road",
          "line": "በቀጥታ ይሂዱ!"
        }
      },
      {
        "id": "am-l4-q4",
        "type": "multiple-choice",
        "question": "What does \"ትምህርት ቤት\" mean?",
        "questionFr": "Que veut dire « ትምህርት ቤት » ?",
        "correctAnswer": "School",
        "options": [
          "Right",
          "Chair",
          "Box, chest",
          "School"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Droite",
          "Chaise",
          "Boîte, coffre",
          "École"
        ],
        "explain": "\"ትምህርት\" = learning, \"ቤት\" = house: the house of learning.",
        "explainFr": "« ትምህርት » = l'apprentissage, « ቤት » = maison : la maison du savoir."
      },
      {
        "id": "am-l4-q5",
        "type": "multiple-choice",
        "question": "What does \"ቀኝ\" mean?",
        "questionFr": "Que veut dire « ቀኝ » ?",
        "correctAnswer": "Right",
        "options": [
          "Go straight",
          "Left",
          "Market",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Allez tout droit",
          "Gauche",
          "Marché",
          "Droite"
        ],
        "explain": "\"ወደ ቀኝ\" = to the right.",
        "explainFr": "« ወደ ቀኝ » = vers la droite."
      },
      {
        "id": "am-l4-q6",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explain": "\"ወደ ቀኝ ይታጠፉ\" = turn to the right: the school.",
        "explainFr": "« ወደ ቀኝ ይታጠፉ » = tournez à droite : l'école.",
        "place": {
          "kind": "road",
          "line": "ወደ ቀኝ ይታጠፉ!"
        }
      },
      {
        "id": "am-l4-q7",
        "type": "multiple-choice",
        "question": "What does \"ግራ\" mean?",
        "questionFr": "Que veut dire « ግራ » ?",
        "correctAnswer": "Left",
        "options": [
          "Chair",
          "Go straight",
          "Left",
          "Box, chest"
        ],
        "correctAnswerFr": "Gauche",
        "optionsFr": [
          "Chaise",
          "Allez tout droit",
          "Gauche",
          "Boîte, coffre"
        ],
        "explain": "\"ወደ ግራ\" = to the left.",
        "explainFr": "« ወደ ግራ » = vers la gauche."
      },
      {
        "id": "am-l4-q8",
        "type": "multiple-choice",
        "question": "What does \"በቀጥታ ይሂዱ\" mean?",
        "questionFr": "Que veut dire « በቀጥታ ይሂዱ » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Market",
          "Left",
          "Go straight",
          "Box, chest"
        ],
        "correctAnswerFr": "Allez tout droit",
        "optionsFr": [
          "Marché",
          "Gauche",
          "Allez tout droit",
          "Boîte, coffre"
        ],
        "explain": "\"በቀጥታ\" = straight, \"ይሂዱ\" = go (polite).",
        "explainFr": "« በቀጥታ » = tout droit, « ይሂዱ » = allez (poli)."
      },
      {
        "id": "am-l4-q9",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explain": "\"ወደ ግራ ይታጠፉ\" = turn to the left: home.",
        "explainFr": "« ወደ ግራ ይታጠፉ » = tournez à gauche : la maison.",
        "place": {
          "kind": "road",
          "line": "ወደ ግራ ይታጠፉ!"
        }
      },
      {
        "id": "am-l4-q10",
        "type": "multiple-choice",
        "question": "What does \"ወንበር\" mean?",
        "questionFr": "Que veut dire « ወንበር » ?",
        "correctAnswer": "Chair",
        "options": [
          "Go straight",
          "Chair",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Allez tout droit",
          "Chaise",
          "École",
          "Droite"
        ],
        "explain": "\"ወንበር\" = Chair.",
        "explainFr": "« ወንበር » = Chaise."
      },
      {
        "id": "am-l4-q11",
        "type": "multiple-choice",
        "question": "What does \"ሳጥን\" mean?",
        "questionFr": "Que veut dire « ሳጥን » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "School",
          "Right",
          "Chair"
        ],
        "correctAnswerFr": "Boîte, coffre",
        "optionsFr": [
          "Boîte, coffre",
          "École",
          "Droite",
          "Chaise"
        ],
        "explain": "\"ሳጥን\" = Box, chest.",
        "explainFr": "« ሳጥን » = Boîte, coffre."
      },
      {
        "id": "am-l4-q12",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explain": "\"ወደ ቤት ይመለሱ\" = go back home (ይመለሱ = go back).",
        "explainFr": "« ወደ ቤት ይመለሱ » = rentrez à la maison (ይመለሱ = retournez).",
        "place": {
          "kind": "road",
          "line": "ወደ ቤት ይመለሱ!"
        }
      },
      {
        "id": "am-l4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Amharic?",
        "questionFr": "Comment dit-on « École » en amharique ?",
        "correctAnswer": "ትምህርት ቤት",
        "options": [
          "ትምህርት ቤት",
          "ወንበር",
          "ገበያ",
          "ሳጥን"
        ],
        "explain": "\"ትምህርት\" = learning, \"ቤት\" = house: the house of learning.",
        "explainFr": "« ትምህርት » = l'apprentissage, « ቤት » = maison : la maison du savoir."
      },
      {
        "id": "am-l4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Right\" in Amharic?",
        "questionFr": "Comment dit-on « Droite » en amharique ?",
        "correctAnswer": "ቀኝ",
        "options": [
          "ወንበር",
          "ቀኝ",
          "ትምህርት ቤት",
          "ሳጥን"
        ],
        "explain": "\"ወደ ቀኝ\" = to the right.",
        "explainFr": "« ወደ ቀኝ » = vers la droite."
      },
      {
        "id": "am-l4-q15",
        "type": "multiple-choice",
        "question": "Do what Dawit says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Dawit. Touche où va le ballon.",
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
        "explain": "\"ላይ\" = on: ወንበሩ ላይ = on the chair. (ኳሱን = the ball, ያድርጉ = put)",
        "explainFr": "« ላይ » = sur : ወንበሩ ላይ = sur la chaise. (ኳሱን = le ballon, ያድርጉ = mettez)",
        "place": {
          "kind": "ball",
          "line": "ኳሱን ወንበሩ ላይ ያድርጉ!"
        }
      },
      {
        "id": "am-l4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Left\" in Amharic?",
        "questionFr": "Comment dit-on « Gauche » en amharique ?",
        "correctAnswer": "ግራ",
        "options": [
          "ግራ",
          "ገበያ",
          "ትምህርት ቤት",
          "ወንበር"
        ],
        "explain": "\"ወደ ግራ\" = to the left.",
        "explainFr": "« ወደ ግራ » = vers la gauche."
      },
      {
        "id": "am-l4-q17",
        "type": "multiple-choice",
        "question": "Do what Dawit says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Dawit. Touche où va le ballon.",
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
        "explain": "\"ስር\" = under.",
        "explainFr": "« ስር » = sous.",
        "place": {
          "kind": "ball",
          "line": "ኳሱን ወንበሩ ስር ያድርጉ!"
        }
      },
      {
        "id": "am-l4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Market\" in Amharic?",
        "questionFr": "Comment dit-on « Marché » en amharique ?",
        "correctAnswer": "ገበያ",
        "options": [
          "ትምህርት ቤት",
          "ገበያ",
          "ቀኝ",
          "በቀጥታ ይሂዱ"
        ],
        "explain": "\"ገበያ\" = Market.",
        "explainFr": "« ገበያ » = Marché."
      },
      {
        "id": "am-l4-q19",
        "type": "multiple-choice",
        "question": "Do what Dawit says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Dawit. Touche où va le ballon.",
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
        "explain": "\"ውስጥ\" = inside: ሳጥኑ ውስጥ = in the box.",
        "explainFr": "« ውስጥ » = dedans : ሳጥኑ ውስጥ = dans la boîte.",
        "place": {
          "kind": "ball",
          "line": "ኳሱን ሳጥኑ ውስጥ ያድርጉ!"
        }
      },
      {
        "id": "am-l4-q20",
        "type": "multiple-choice",
        "question": "Do what Dawit says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Dawit. Touche où va le ballon.",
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
        "explain": "\"አጠገብ\" = beside, near.",
        "explainFr": "« አጠገብ » = à côté, près.",
        "place": {
          "kind": "ball",
          "line": "ኳሱን ወንበሩ አጠገብ ያድርጉ!"
        }
      }
    ]
  },
  {
    "id": "am-lesson-5",
    "stageId": "amharic-stage-1",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-l5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Light, lamp\" in Amharic?",
        "questionFr": "Comment dit-on « Lumière, lampe » en amharique ?",
        "correctAnswer": "መብራት",
        "options": [
          "መብራት",
          "በሩን ይዝጉ",
          "ይክፈቱ",
          "ክፍል"
        ],
        "explain": "\"መብራት\" = Light, lamp.",
        "explainFr": "« መብራት » = Lumière, lampe."
      },
      {
        "id": "am-l5-q2",
        "type": "multiple-choice",
        "question": "What does \"እግዚአብሔር ይመስገን\" mean?",
        "questionFr": "Que veut dire « እግዚአብሔር ይመስገን » ?",
        "correctAnswer": "Thank God (I am fine)",
        "options": [
          "Thank God (I am fine)",
          "What is your name?",
          "How are you?",
          "I am fine"
        ],
        "correctAnswerFr": "Dieu merci (ça va)",
        "optionsFr": [
          "Dieu merci (ça va)",
          "Comment vous appelez-vous ?",
          "Ça va ?",
          "Je vais bien"
        ],
        "explain": "The usual answer to \"how are you?\": thank God, all is well.",
        "explainFr": "La réponse habituelle à « ça va ? » : Dieu merci, tout va bien."
      },
      {
        "id": "am-l5-q3",
        "type": "multiple-choice",
        "question": "What does \"ጤና ይስጥልኝ\" mean?",
        "questionFr": "Que veut dire « ጤና ይስጥልኝ » ?",
        "correctAnswer": "Hello (polite)",
        "options": [
          "Thank you",
          "How are you?",
          "Hello (polite)",
          "I am fine"
        ],
        "correctAnswerFr": "Bonjour (poli)",
        "optionsFr": [
          "Merci",
          "Ça va ?",
          "Bonjour (poli)",
          "Je vais bien"
        ],
        "explain": "\"ጤና ይስጥልኝ\" = may God give you health for me: the polite hello, for elders and strangers.",
        "explainFr": "« ጤና ይስጥልኝ » = que Dieu te donne la santé pour moi : le bonjour poli, pour les anciens et les inconnus."
      },
      {
        "id": "am-l5-q4",
        "type": "multiple-choice",
        "question": "What does \"ይነሱ\" mean?",
        "questionFr": "Que veut dire « ይነሱ » ?",
        "correctAnswer": "Stand up (polite)",
        "options": [
          "Please say it again",
          "I do not understand",
          "Stand up (polite)",
          "It is good"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Répétez, s’il vous plaît",
          "Je ne comprends pas",
          "Levez-vous",
          "C'est bien"
        ],
        "explain": "\"ይነሱ\" = Stand up (polite).",
        "explainFr": "« ይነሱ » = Levez-vous."
      },
      {
        "id": "am-l5-q5",
        "type": "multiple-choice",
        "question": "What does \"ሳጥን\" mean?",
        "questionFr": "Que veut dire « ሳጥን » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "School",
          "Right",
          "Chair"
        ],
        "correctAnswerFr": "Boîte, coffre",
        "optionsFr": [
          "Boîte, coffre",
          "École",
          "Droite",
          "Chaise"
        ],
        "explain": "\"ሳጥን\" = Box, chest.",
        "explainFr": "« ሳጥን » = Boîte, coffre."
      },
      {
        "id": "am-l5-q6",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"በሩን ይዝጉ\" = close the door.",
        "explainFr": "« በሩን ይዝጉ » = fermez la porte.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "በሩን ይዝጉ።"
        }
      },
      {
        "id": "am-l5-q7",
        "type": "multiple-choice",
        "question": "What does \"ስምዎ ማን ነው?\" mean?",
        "questionFr": "Que veut dire « ስምዎ ማን ነው? » ?",
        "correctAnswer": "What is your name?",
        "options": [
          "How are you?",
          "Hello (polite)",
          "What is your name?",
          "Hello"
        ],
        "correctAnswerFr": "Comment vous appelez-vous ?",
        "optionsFr": [
          "Ça va ?",
          "Bonjour (poli)",
          "Comment vous appelez-vous ?",
          "Bonjour"
        ],
        "explain": "\"ስምዎ\" = your name (polite), \"ማን\" = who, \"ነው\" = is: your name is who?",
        "explainFr": "« ስምዎ » = votre nom (poli), « ማን » = qui, « ነው » = est : votre nom est qui ?"
      },
      {
        "id": "am-l5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"How are you?\" in Amharic?",
        "questionFr": "Comment dit-on « Ça va ? » en amharique ?",
        "correctAnswer": "ሰላም ነው?",
        "options": [
          "ሰላም",
          "ጤና ይስጥልኝ",
          "ሰላም ነው?",
          "እግዚአብሔር ይመስገን"
        ],
        "explain": "\"ሰላም\" = peace, \"ነው\" = is: is it peace? The easy \"how are you\", to anyone.",
        "explainFr": "« ሰላም » = paix, « ነው » = est : est-ce la paix ? Le « ça va ? » facile, pour tout le monde."
      },
      {
        "id": "am-l5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Hello (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Bonjour (poli) » en amharique ?",
        "correctAnswer": "ጤና ይስጥልኝ",
        "options": [
          "ሰላም ነው?",
          "ሰላም",
          "ስምዎ ማን ነው?",
          "ጤና ይስጥልኝ"
        ],
        "explain": "\"ጤና ይስጥልኝ\" = may God give you health for me: the polite hello, for elders and strangers.",
        "explainFr": "« ጤና ይስጥልኝ » = que Dieu te donne la santé pour moi : le bonjour poli, pour les anciens et les inconnus."
      },
      {
        "id": "am-l5-q10",
        "type": "multiple-choice",
        "question": "Which word means \"stand up\"?",
        "questionFr": "Quel mot veut dire « lève-toi » ?",
        "correctAnswer": "ይነሱ",
        "options": [
          "ይነሱ",
          "ይክፈቱ",
          "ያብሩ",
          "ያጥፉ"
        ]
      },
      {
        "id": "am-l5-q11",
        "type": "multiple-choice",
        "question": "Read it: which word says \"wuha\" (water)?",
        "questionFr": "Lis : quel mot dit « wuha » (eau) ?",
        "correctAnswer": "ውሃ",
        "options": [
          "ውሃ",
          "ወተት",
          "በር",
          "ስም"
        ],
        "explain": "ው = wu, ሃ = ha: ውሃ wuha, water.",
        "explainFr": "ው = wu, ሃ = ha : ውሃ wuha, l'eau."
      },
      {
        "id": "am-l5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Amharic?",
        "questionFr": "Comment dit-on « École » en amharique ?",
        "correctAnswer": "ትምህርት ቤት",
        "options": [
          "ትምህርት ቤት",
          "ወንበር",
          "ገበያ",
          "ሳጥን"
        ],
        "explain": "\"ትምህርት\" = learning, \"ቤት\" = house: the house of learning.",
        "explainFr": "« ትምህርት » = l'apprentissage, « ቤት » = maison : la maison du savoir."
      },
      {
        "id": "am-l5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Open (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Ouvrez » en amharique ?",
        "correctAnswer": "ይክፈቱ",
        "options": [
          "በር",
          "ያብሩ",
          "ይክፈቱ",
          "ጨለማ"
        ],
        "explain": "\"ይክፈቱ\" = open! (the polite form: it fits anyone).",
        "explainFr": "« ይክፈቱ » = ouvrez ! (la forme polie : elle convient à tous)."
      },
      {
        "id": "am-l5-q14",
        "type": "multiple-choice",
        "question": "What does \"መብራቱን ያጥፉ\" mean?",
        "questionFr": "Que veut dire « መብራቱን ያጥፉ » ?",
        "correctAnswer": "Switch off the light",
        "options": [
          "Light, lamp",
          "Switch off the light",
          "Switch on (polite)",
          "Open (polite)"
        ],
        "correctAnswerFr": "Éteignez la lumière",
        "optionsFr": [
          "Lumière, lampe",
          "Éteignez la lumière",
          "Allumez",
          "Ouvrez"
        ],
        "explain": "\"መብራቱን\" = the light; \"ያጥፉ\" = put out, switch off (polite).",
        "explainFr": "« መብራቱን » = la lumière ; « ያጥፉ » = éteignez (poli)."
      },
      {
        "id": "am-l5-q15",
        "type": "multiple-choice",
        "question": "What does \"ቀኝ\" mean?",
        "questionFr": "Que veut dire « ቀኝ » ?",
        "correctAnswer": "Right",
        "options": [
          "Go straight",
          "Left",
          "Market",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Allez tout droit",
          "Gauche",
          "Marché",
          "Droite"
        ],
        "explain": "\"ወደ ቀኝ\" = to the right.",
        "explainFr": "« ወደ ቀኝ » = vers la droite."
      },
      {
        "id": "am-l5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I understand\" in Amharic?",
        "questionFr": "Comment dit-on « Je comprends » en amharique ?",
        "correctAnswer": "ገባኝ",
        "options": [
          "ይነሱ",
          "አልገባኝም",
          "ገባኝ",
          "ቀስ ብለው"
        ],
        "explain": "\"ገባኝ\" = it went into me: I understand.",
        "explainFr": "« ገባኝ » = c'est entré en moi : je comprends."
      },
      {
        "id": "am-l5-q17",
        "type": "multiple-choice",
        "question": "What does \"ገበያ\" mean?",
        "questionFr": "Que veut dire « ገበያ » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Box, chest",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Boîte, coffre",
          "École",
          "Droite"
        ],
        "explain": "\"ገበያ\" = Market.",
        "explainFr": "« ገበያ » = Marché."
      },
      {
        "id": "am-l5-q18",
        "type": "multiple-choice",
        "question": "Do what Dawit says. Tap where the ball goes.",
        "questionFr": "Fais ce que dit Dawit. Touche où va le ballon.",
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
        "explain": "\"ላይ\" = on: ወንበሩ ላይ = on the chair. (ኳሱን = the ball, ያድርጉ = put)",
        "explainFr": "« ላይ » = sur : ወንበሩ ላይ = sur la chaise. (ኳሱን = le ballon, ያድርጉ = mettez)",
        "place": {
          "kind": "ball",
          "line": "ኳሱን ወንበሩ ላይ ያድርጉ!"
        }
      },
      {
        "id": "am-l5-q19",
        "type": "multiple-choice",
        "question": "Amharic letters stand for a whole syllable. How do you read \"ለ\"?",
        "questionFr": "Les lettres amhariques sont des syllabes. Comment lit-on « ለ » ?",
        "correctAnswer": "le",
        "options": [
          "le",
          "l",
          "a",
          "el"
        ],
        "explain": "Each letter = a consonant + a vowel. ለ le, ሉ lu, ሊ li, ላ la, ሌ le, ል l, ሎ lo: the same l, seven vowels.",
        "explainFr": "Chaque lettre = une consonne + une voyelle. ለ le, ሉ lu, ሊ li, ላ la, ሌ le, ል l, ሎ lo : le même l, sept voyelles."
      },
      {
        "id": "am-l5-q20",
        "type": "multiple-choice",
        "question": "What does \"በር\" mean?",
        "questionFr": "Que veut dire « በር » ?",
        "correctAnswer": "Door",
        "options": [
          "Light, lamp",
          "Darkness, dark",
          "Switch on (polite)",
          "Door"
        ],
        "correctAnswerFr": "Porte",
        "optionsFr": [
          "Lumière, lampe",
          "Obscurité, sombre",
          "Allumez",
          "Porte"
        ],
        "explain": "\"በር\" = Door.",
        "explainFr": "« በር » = Porte."
      }
    ]
  },
  {
    "id": "am-lesson-6",
    "stageId": "amharic-stage-1",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "እንደምን አደሩ? A day in the town",
    "titleFr": "እንደምን አደሩ ? Une journée en ville",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-l6-q1",
        "type": "multiple-choice",
        "question": "7 in the morning. Dawit greets you. What does he say?",
        "questionFr": "7 h du matin. Dawit te salue. Que dit-il ?",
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
        "explain": "\"እንደምን አደሩ?\" = how did you spend the night? The morning greeting. You answer \"እግዚአብሔር ይመስገን!\"",
        "explainFr": "« እንደምን አደሩ ? » = comment avez-vous passé la nuit ? Le bonjour du matin. Tu réponds « እግዚአብሔር ይመስገን ! »",
        "talk": {
          "who": "ugo",
          "line": "እንደምን አደሩ?",
          "wave": true,
          "reply": "እግዚአብሔር ይመስገን!"
        }
      },
      {
        "id": "am-l6-q2",
        "type": "multiple-choice",
        "question": "What does \"ጤና ይስጥልኝ\" mean?",
        "questionFr": "Que veut dire « ጤና ይስጥልኝ » ?",
        "correctAnswer": "Hello (polite)",
        "options": [
          "Thank you",
          "How are you?",
          "Hello (polite)",
          "I am fine"
        ],
        "correctAnswerFr": "Bonjour (poli)",
        "optionsFr": [
          "Merci",
          "Ça va ?",
          "Bonjour (poli)",
          "Je vais bien"
        ],
        "explain": "\"ጤና ይስጥልኝ\" = may God give you health for me: the polite hello, for elders and strangers.",
        "explainFr": "« ጤና ይስጥልኝ » = que Dieu te donne la santé pour moi : le bonjour poli, pour les anciens et les inconnus."
      },
      {
        "id": "am-l6-q3",
        "type": "type-answer",
        "question": "Greet Dawit in the morning.",
        "questionFr": "Salue Dawit le matin.",
        "correctAnswer": "እንደምን አደሩ",
        "explain": "\"እንደምን አደሩ?\" = good morning (how was your night?). In Latin: indemin aderu.",
        "explainFr": "« እንደምን አደሩ ? » = bonjour (le matin). En lettres latines : indemin aderu."
      },
      {
        "id": "am-l6-q4",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Amharic?",
        "questionFr": "Comment dit-on « Je vais bien » en amharique ?",
        "correctAnswer": "ደህና ነኝ",
        "options": [
          "እግዚአብሔር ይመስገን",
          "ስም",
          "ደህና ነኝ",
          "ስምዎ ማን ነው?"
        ],
        "explain": "\"ደህና\" = well, \"ነኝ\" = I am.",
        "explainFr": "« ደህና » = bien, « ነኝ » = je suis."
      },
      {
        "id": "am-l6-q5",
        "type": "multiple-choice",
        "question": "1 pm. Meron is back from the market. What does she say?",
        "questionFr": "13 h. Meron revient du marché. Que dit-elle ?",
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
        "explain": "\"እንደምን ዋሉ?\" = how did you spend the day? The afternoon greeting.",
        "explainFr": "« እንደምን ዋሉ ? » = comment avez-vous passé la journée ? La salutation de l'après-midi.",
        "talk": {
          "who": "ada",
          "line": "እንደምን ዋሉ?",
          "wave": true,
          "reply": "እግዚአብሔር ይመስገን!"
        }
      },
      {
        "id": "am-l6-q6",
        "type": "type-answer",
        "question": "Answer Meron: tell her you are fine.",
        "questionFr": "Réponds à Meron : dis-lui que tu vas bien.",
        "correctAnswer": "ደህና ነኝ",
        "explain": "\"ደህና ነኝ\" = I am fine (ደህና = well, ነኝ = I am). You can type it in Latin: dehna negn.",
        "explainFr": "« ደህና ነኝ » = je vais bien. Tu peux l'écrire en lettres latines : dehna negn."
      },
      {
        "id": "am-l6-q7",
        "type": "multiple-choice",
        "question": "You bump into Dawit at the well. What do you say?",
        "questionFr": "Tu bouscules Dawit au puits. Que dis-tu ?",
        "correctAnswer": "ይቅርታ",
        "options": [
          "ይቅርታ",
          "እንደምን አደሩ",
          "አመሰግናለሁ",
          "ሰላም ነው?"
        ],
        "explain": "\"ይቅርታ\" = sorry, excuse me.",
        "explainFr": "« ይቅርታ » = pardon, excuse-moi."
      },
      {
        "id": "am-l6-q8",
        "type": "multiple-choice",
        "question": "What does \"በሩን ይዝጉ\" mean?",
        "questionFr": "Que veut dire « በሩን ይዝጉ » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Close the door",
          "Darkness, dark",
          "Open (polite)",
          "Door"
        ],
        "correctAnswerFr": "Fermez la porte",
        "optionsFr": [
          "Fermez la porte",
          "Obscurité, sombre",
          "Ouvrez",
          "Porte"
        ],
        "explain": "\"በሩን\" = the door (the ending -ን marks the thing you act on); \"ይዝጉ\" = close (polite).",
        "explainFr": "« በሩን » = la porte (la terminaison -ን marque la chose sur laquelle on agit) ; « ይዝጉ » = fermez (poli)."
      },
      {
        "id": "am-l6-q9",
        "type": "multiple-choice",
        "question": "Meron is thirsty. What does she ask?",
        "questionFr": "Meron a soif. Que demande-t-elle ?",
        "correctAnswer": "Give me water, please",
        "options": [
          "Give me water, please",
          "Where is the water?",
          "Thank you for the water",
          "I am going home"
        ],
        "correctAnswerFr": "Donnez-moi de l'eau, s'il vous plaît",
        "optionsFr": [
          "Donnez-moi de l'eau, s'il vous plaît",
          "Où est l'eau ?",
          "Merci pour l'eau",
          "Je rentre à la maison"
        ],
        "explain": "\"እባክዎ ውሃ ይስጡኝ\": እባክዎ = please, ውሃ = water, ይስጡኝ = give me.",
        "explainFr": "« እባክዎ ውሃ ይስጡኝ » : እባክዎ = s'il vous plaît, ውሃ = eau, ይስጡኝ = donnez-moi.",
        "talk": {
          "who": "ada",
          "line": "እባክዎ ውሃ ይስጡኝ።",
          "reply": "አመሰግናለሁ!"
        }
      },
      {
        "id": "am-l6-q10",
        "type": "multiple-choice",
        "question": "What does \"ትምህርት ቤት\" mean?",
        "questionFr": "Que veut dire « ትምህርት ቤት » ?",
        "correctAnswer": "School",
        "options": [
          "Right",
          "Chair",
          "Box, chest",
          "School"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "Droite",
          "Chaise",
          "Boîte, coffre",
          "École"
        ],
        "explain": "\"ትምህርት\" = learning, \"ቤት\" = house: the house of learning.",
        "explainFr": "« ትምህርት » = l'apprentissage, « ቤት » = maison : la maison du savoir."
      },
      {
        "id": "am-l6-q11",
        "type": "type-answer",
        "question": "Meron shares her kolo (roasted barley) with you. Type thank you.",
        "questionFr": "Meron partage son kolo (orge grillée) avec toi. Écris merci.",
        "correctAnswer": "አመሰግናለሁ",
        "explain": "\"አመሰግናለሁ\" = thank you. In Latin: amesegnalehu.",
        "explainFr": "« አመሰግናለሁ » = merci. En lettres latines : amesegnalehu."
      },
      {
        "id": "am-l6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Room\" in Amharic?",
        "questionFr": "Comment dit-on « Chambre, pièce » en amharique ?",
        "correctAnswer": "ክፍል",
        "options": [
          "መብራት",
          "ይክፈቱ",
          "ጨለማ",
          "ክፍል"
        ],
        "explain": "\"ክፍል\" = Room.",
        "explainFr": "« ክፍል » = Chambre, pièce."
      },
      {
        "id": "am-l6-q13",
        "type": "multiple-choice",
        "question": "6 pm. Gash Tesfaye, the grandfather, greets you. What does he say?",
        "questionFr": "18 h. Gash Tesfaye, le grand-père, te salue. Que dit-il ?",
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
        "explain": "\"እንደምን አመሹ? ሰላም ነው?\" = good evening, how are you? You answer \"ደህና ነኝ፣ ጋሽ!\" (ጋሽ = a respect word for an older man)",
        "explainFr": "« እንደምን አመሹ ? ሰላም ነው ? » = bonsoir, ça va ? Tu réponds « ደህና ነኝ፣ ጋሽ ! » (ጋሽ = un mot de respect pour un homme âgé)",
        "talk": {
          "who": "elder",
          "line": "እንደምን አመሹ? ሰላም ነው?",
          "wave": true,
          "reply": "ደህና ነኝ፣ ጋሽ!"
        }
      },
      {
        "id": "am-l6-q14",
        "type": "multiple-choice",
        "question": "What does \"ወንበር\" mean?",
        "questionFr": "Que veut dire « ወንበር » ?",
        "correctAnswer": "Chair",
        "options": [
          "Go straight",
          "Chair",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Chaise",
        "optionsFr": [
          "Allez tout droit",
          "Chaise",
          "École",
          "Droite"
        ],
        "explain": "\"ወንበር\" = Chair.",
        "explainFr": "« ወንበር » = Chaise."
      },
      {
        "id": "am-l6-q15",
        "type": "multiple-choice",
        "question": "10 pm. Dawit goes home to bed. What do you say?",
        "questionFr": "22 h. Dawit rentre se coucher. Que dis-tu ?",
        "correctAnswer": "ደህና እደሩ",
        "options": [
          "እንደምን አደሩ",
          "እንደምን ዋሉ",
          "እንደምን አመሹ",
          "ደህና እደሩ"
        ],
        "explain": "እንደምን አደሩ = morning, እንደምን ዋሉ = afternoon, እንደምን አመሹ = evening, ደህና እደሩ = good night (spend the night well), when someone goes to bed.",
        "explainFr": "እንደምን አደሩ = le matin, እንደምን ዋሉ = l'après-midi, እንደምን አመሹ = le soir, ደህና እደሩ = bonne nuit (passez une bonne nuit), au coucher."
      },
      {
        "id": "am-l6-q16",
        "type": "multiple-choice",
        "question": "What does \"ሳጥን\" mean?",
        "questionFr": "Que veut dire « ሳጥን » ?",
        "correctAnswer": "Box, chest",
        "options": [
          "Box, chest",
          "School",
          "Right",
          "Chair"
        ],
        "correctAnswerFr": "Boîte, coffre",
        "optionsFr": [
          "Boîte, coffre",
          "École",
          "Droite",
          "Chaise"
        ],
        "explain": "\"ሳጥን\" = Box, chest.",
        "explainFr": "« ሳጥን » = Boîte, coffre."
      },
      {
        "id": "am-l6-q17",
        "type": "multiple-choice",
        "question": "What does \"ደህና ነኝ\" mean?",
        "questionFr": "Que veut dire « ደህና ነኝ » ?",
        "correctAnswer": "I am fine",
        "options": [
          "Thank God (I am fine)",
          "Hello",
          "Name",
          "I am fine"
        ],
        "correctAnswerFr": "Je vais bien",
        "optionsFr": [
          "Dieu merci (ça va)",
          "Bonjour",
          "Nom",
          "Je vais bien"
        ],
        "explain": "\"ደህና\" = well, \"ነኝ\" = I am.",
        "explainFr": "« ደህና » = bien, « ነኝ » = je suis."
      },
      {
        "id": "am-l6-q18",
        "type": "multiple-choice",
        "question": "Meron says \"ነገ እንገናኝ!\" What does she say?",
        "questionFr": "Meron dit « ነገ እንገናኝ ! » Que dit-elle ?",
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
        "explain": "\"ነገ\" = tomorrow, \"እንገናኝ\" = let us meet: see you tomorrow.",
        "explainFr": "« ነገ » = demain, « እንገናኝ » = rencontrons-nous : à demain.",
        "talk": {
          "who": "ada",
          "line": "ነገ እንገናኝ!",
          "wave": true,
          "reply": "እሺ!"
        }
      },
      {
        "id": "am-l6-q19",
        "type": "multiple-choice",
        "question": "What does \"ሰላም\" mean?",
        "questionFr": "Que veut dire « ሰላም » ?",
        "correctAnswer": "Hello",
        "options": [
          "Hello",
          "What is your name?",
          "Thank God (I am fine)",
          "How are you?"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Bonjour",
          "Comment vous appelez-vous ?",
          "Dieu merci (ça va)",
          "Ça va ?"
        ],
        "explain": "\"ሰላም\" (selam) = peace: the everyday hello, to anyone.",
        "explainFr": "« ሰላም » (selam) = paix : le bonjour de tous les jours, pour tout le monde."
      },
      {
        "id": "am-l6-q20",
        "type": "multiple-choice",
        "question": "Dawit waves and says \"ቻው!\" What does it mean?",
        "questionFr": "Dawit fait signe et dit « ቻው ! » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Bye",
        "options": [
          "Bye",
          "Good morning",
          "Come here",
          "Sit down"
        ],
        "correctAnswerFr": "Salut (au revoir)",
        "optionsFr": [
          "Salut (au revoir)",
          "Bonjour",
          "Viens ici",
          "Assieds-toi"
        ],
        "explain": "\"ቻው\" = bye, between friends (from Italian ciao). To an elder say \"ደህና ይሁኑ\" = be well, goodbye.",
        "explainFr": "« ቻው » = salut, entre amis (de l'italien ciao). À un ancien, dis « ደህና ይሁኑ » = portez-vous bien, au revoir.",
        "talk": {
          "who": "ugo",
          "line": "ቻው!",
          "wave": true,
          "reply": "ቻው!"
        }
      }
    ]
  },
  {
    "id": "am-lesson-7",
    "stageId": "amharic-stage-1",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Gash Tesfaye's test",
    "titleFr": "L'épreuve de Gash Tesfaye",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-l7-q1",
        "type": "type-answer",
        "question": "The grandfather tests you. Tell him YOUR name: \"ስሜ … ነው\" (sime … new)",
        "questionFr": "Le grand-père te met à l'épreuve. Dis-lui TON prénom : « ስሜ … ነው » (sime … new)",
        "correctAnswer": "ስሜ … ነው",
        "explain": "ስሜ … ነው = My name is …",
        "explainFr": "ስሜ … ነው = Je m'appelle …",
        "acceptPrefix": "ስሜ",
        "talk": {
          "who": "elder",
          "line": "ጤና ይስጥልኝ! ስምዎ ማን ነው?",
          "wave": true,
          "reply": "በጣም ጥሩ፣ {name}!"
        }
      },
      {
        "id": "am-l7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Close the door\" in Amharic?",
        "questionFr": "Comment dit-on « Fermez la porte » en amharique ?",
        "correctAnswer": "በሩን ይዝጉ",
        "options": [
          "መብራቱን ያጥፉ",
          "በር",
          "ያብሩ",
          "በሩን ይዝጉ"
        ],
        "explain": "\"በሩን\" = the door (the ending -ን marks the thing you act on); \"ይዝጉ\" = close (polite).",
        "explainFr": "« በሩን » = la porte (la terminaison -ን marque la chose sur laquelle on agit) ; « ይዝጉ » = fermez (poli)."
      },
      {
        "id": "am-l7-m2",
        "type": "multiple-choice",
        "question": "What does \"ቀኝ\" mean?",
        "questionFr": "Que veut dire « ቀኝ » ?",
        "correctAnswer": "Right",
        "options": [
          "Go straight",
          "Left",
          "Market",
          "Right"
        ],
        "correctAnswerFr": "Droite",
        "optionsFr": [
          "Allez tout droit",
          "Gauche",
          "Marché",
          "Droite"
        ],
        "explain": "\"ወደ ቀኝ\" = to the right.",
        "explainFr": "« ወደ ቀኝ » = vers la droite."
      },
      {
        "id": "am-l7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"not\" with an Amharic verb?",
        "questionFr": "Comment dit-on « ne ... pas » avec un verbe amharique ?",
        "correctAnswer": "Put al- before it and -m at the end",
        "options": [
          "Put al- before it and -m at the end",
          "Put it after the verb",
          "Say it louder",
          "Change nothing"
        ],
        "correctAnswerFr": "Mettre al- devant et -m à la fin",
        "optionsFr": [
          "Mettre al- devant et -m à la fin",
          "Le mettre après le verbe",
          "Le dire plus fort",
          "Ne rien changer"
        ],
        "explain": "\"ገባኝ\" = I understand, \"አልገባኝም\" = I do not understand.",
        "explainFr": "« ገባኝ » = je comprends, « አልገባኝም » = je ne comprends pas."
      },
      {
        "id": "am-l7-m4",
        "type": "multiple-choice",
        "question": "What does \"በቀጥታ ይሂዱ\" mean?",
        "questionFr": "Que veut dire « በቀጥታ ይሂዱ » ?",
        "correctAnswer": "Go straight",
        "options": [
          "Market",
          "Left",
          "Go straight",
          "Box, chest"
        ],
        "correctAnswerFr": "Allez tout droit",
        "optionsFr": [
          "Marché",
          "Gauche",
          "Allez tout droit",
          "Boîte, coffre"
        ],
        "explain": "\"በቀጥታ\" = straight, \"ይሂዱ\" = go (polite).",
        "explainFr": "« በቀጥታ » = tout droit, « ይሂዱ » = allez (poli)."
      },
      {
        "id": "am-l7-m5",
        "type": "multiple-choice",
        "question": "What does \"እባክዎ ይድገሙ\" mean?",
        "questionFr": "Que veut dire « እባክዎ ይድገሙ » ?",
        "correctAnswer": "Please say it again",
        "options": [
          "I understand",
          "Slowly (polite)",
          "Water",
          "Please say it again"
        ],
        "correctAnswerFr": "Répétez, s’il vous plaît",
        "optionsFr": [
          "Je comprends",
          "Doucement",
          "Eau",
          "Répétez, s’il vous plaît"
        ],
        "explain": "\"እባክዎ\" = please (polite), \"ይድገሙ\" = repeat.",
        "explainFr": "« እባክዎ » = s'il vous plaît, « ይድገሙ » = répétez."
      },
      {
        "id": "am-l7-m6",
        "type": "type-answer",
        "question": "Answer Meron: tell her you are fine.",
        "questionFr": "Réponds à Meron : dis-lui que tu vas bien.",
        "correctAnswer": "ደህና ነኝ",
        "explain": "\"ደህና ነኝ\" = I am fine (ደህና = well, ነኝ = I am). You can type it in Latin: dehna negn.",
        "explainFr": "« ደህና ነኝ » = je vais bien. Tu peux l'écrire en lettres latines : dehna negn."
      },
      {
        "id": "am-l7-m7",
        "type": "multiple-choice",
        "question": "In \"ስሜ ሜሮን ነው\", which word means \"my name\"?",
        "questionFr": "Dans « ስሜ ሜሮን ነው », quel mot veut dire « mon nom » ?",
        "correctAnswer": "ስሜ",
        "options": [
          "ስሜ",
          "ሜሮን",
          "ነው",
          "ስምዎ"
        ],
        "explain": "\"ስም\" = name; ስሜ = my name, ስምዎ = your name (polite). \"ነው\" = is, and it comes LAST: Amharic puts the verb at the end.",
        "explainFr": "« ስም » = nom ; ስሜ = mon nom, ስምዎ = votre nom (poli). « ነው » = est, et il vient À LA FIN : en amharique le verbe est en dernier."
      },
      {
        "id": "am-l7-m8",
        "type": "multiple-choice",
        "question": "You bump into Dawit at the well. What do you say?",
        "questionFr": "Tu bouscules Dawit au puits. Que dis-tu ?",
        "correctAnswer": "ይቅርታ",
        "options": [
          "ይቅርታ",
          "እንደምን አደሩ",
          "አመሰግናለሁ",
          "ሰላም ነው?"
        ],
        "explain": "\"ይቅርታ\" = sorry, excuse me.",
        "explainFr": "« ይቅርታ » = pardon, excuse-moi."
      },
      {
        "id": "am-l7-m9",
        "type": "multiple-choice",
        "question": "What does \"አመሰግናለሁ\" mean?",
        "questionFr": "Que veut dire « አመሰግናለሁ » ?",
        "correctAnswer": "Thank you",
        "options": [
          "What is your name?",
          "I am fine",
          "Thank you",
          "Hello (polite)"
        ],
        "correctAnswerFr": "Merci",
        "optionsFr": [
          "Comment vous appelez-vous ?",
          "Je vais bien",
          "Merci",
          "Bonjour (poli)"
        ],
        "explain": "\"አመሰግናለሁ\" = I thank (you). \"በጣም አመሰግናለሁ\" = thank you very much.",
        "explainFr": "« አመሰግናለሁ » = je (vous) remercie."
      },
      {
        "id": "am-l7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"I am fine\" in Amharic?",
        "questionFr": "Comment dit-on « Je vais bien » en amharique ?",
        "correctAnswer": "ደህና ነኝ",
        "options": [
          "እግዚአብሔር ይመስገን",
          "ስም",
          "ደህና ነኝ",
          "ስምዎ ማን ነው?"
        ],
        "explain": "\"ደህና\" = well, \"ነኝ\" = I am.",
        "explainFr": "« ደህና » = bien, « ነኝ » = je suis."
      },
      {
        "id": "am-l7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Open (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Ouvrez » en amharique ?",
        "correctAnswer": "ይክፈቱ",
        "options": [
          "በር",
          "ያብሩ",
          "ይክፈቱ",
          "ጨለማ"
        ],
        "explain": "\"ይክፈቱ\" = open! (the polite form: it fits anyone).",
        "explainFr": "« ይክፈቱ » = ouvrez ! (la forme polie : elle convient à tous)."
      },
      {
        "id": "am-l7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Door\" in Amharic?",
        "questionFr": "Comment dit-on « Porte » en amharique ?",
        "correctAnswer": "በር",
        "options": [
          "መብራት",
          "መብራቱን ያጥፉ",
          "በር",
          "ያብሩ"
        ],
        "explain": "\"በር\" = Door.",
        "explainFr": "« በር » = Porte."
      },
      {
        "id": "am-l7-m13",
        "type": "multiple-choice",
        "question": "What does \"በሩን ይዝጉ\" mean?",
        "questionFr": "Que veut dire « በሩን ይዝጉ » ?",
        "correctAnswer": "Close the door",
        "options": [
          "Close the door",
          "Darkness, dark",
          "Open (polite)",
          "Door"
        ],
        "correctAnswerFr": "Fermez la porte",
        "optionsFr": [
          "Fermez la porte",
          "Obscurité, sombre",
          "Ouvrez",
          "Porte"
        ],
        "explain": "\"በሩን\" = the door (the ending -ን marks the thing you act on); \"ይዝጉ\" = close (polite).",
        "explainFr": "« በሩን » = la porte (la terminaison -ን marque la chose sur laquelle on agit) ; « ይዝጉ » = fermez (poli)."
      },
      {
        "id": "am-l7-m14",
        "type": "multiple-choice",
        "question": "What does \"ጥሩ ነው\" mean?",
        "questionFr": "Que veut dire « ጥሩ ነው » ?",
        "correctAnswer": "It is good",
        "options": [
          "Milk",
          "It is good",
          "I understand",
          "Please say it again"
        ],
        "correctAnswerFr": "C'est bien",
        "optionsFr": [
          "Lait",
          "C'est bien",
          "Je comprends",
          "Répétez, s’il vous plaît"
        ],
        "explain": "\"ጥሩ\" = good, \"ነው\" = it is. ጥ is a strong t, said with a click in the throat.",
        "explainFr": "« ጥሩ » = bon, « ነው » = c'est. ጥ est un t fort, avec un coup de gorge."
      },
      {
        "id": "am-l7-m15",
        "type": "multiple-choice",
        "question": "What does \"ሰላም\" mean?",
        "questionFr": "Que veut dire « ሰላም » ?",
        "correctAnswer": "Hello",
        "options": [
          "Hello",
          "What is your name?",
          "Thank God (I am fine)",
          "How are you?"
        ],
        "correctAnswerFr": "Bonjour",
        "optionsFr": [
          "Bonjour",
          "Comment vous appelez-vous ?",
          "Dieu merci (ça va)",
          "Ça va ?"
        ],
        "explain": "\"ሰላም\" (selam) = peace: the everyday hello, to anyone.",
        "explainFr": "« ሰላም » (selam) = paix : le bonjour de tous les jours, pour tout le monde."
      },
      {
        "id": "am-l7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"School\" in Amharic?",
        "questionFr": "Comment dit-on « École » en amharique ?",
        "correctAnswer": "ትምህርት ቤት",
        "options": [
          "ትምህርት ቤት",
          "ወንበር",
          "ገበያ",
          "ሳጥን"
        ],
        "explain": "\"ትምህርት\" = learning, \"ቤት\" = house: the house of learning.",
        "explainFr": "« ትምህርት » = l'apprentissage, « ቤት » = maison : la maison du savoir."
      },
      {
        "id": "am-l7-m17",
        "type": "multiple-choice",
        "question": "What does \"ገበያ\" mean?",
        "questionFr": "Que veut dire « ገበያ » ?",
        "correctAnswer": "Market",
        "options": [
          "Market",
          "Box, chest",
          "School",
          "Right"
        ],
        "correctAnswerFr": "Marché",
        "optionsFr": [
          "Marché",
          "Boîte, coffre",
          "École",
          "Droite"
        ],
        "explain": "\"ገበያ\" = Market.",
        "explainFr": "« ገበያ » = Marché."
      },
      {
        "id": "am-l7-m18",
        "type": "multiple-choice",
        "question": "Read it: which word says \"wuha\" (water)?",
        "questionFr": "Lis : quel mot dit « wuha » (eau) ?",
        "correctAnswer": "ውሃ",
        "options": [
          "ውሃ",
          "ወተት",
          "በር",
          "ስም"
        ],
        "explain": "ው = wu, ሃ = ha: ውሃ wuha, water.",
        "explainFr": "ው = wu, ሃ = ha : ውሃ wuha, l'eau."
      },
      {
        "id": "am-l7-q20",
        "type": "multiple-choice",
        "question": "The grandfather is happy with you. What does \"ጎበዝ!\" mean?",
        "questionFr": "Le grand-père est content. Que veut dire « ጎበዝ ! » ?",
        "correctAnswer": "Well done, clever one",
        "options": [
          "Well done, clever one",
          "Go home",
          "Sit down",
          "Come back tomorrow"
        ],
        "correctAnswerFr": "Bravo, malin",
        "optionsFr": [
          "Bravo, malin",
          "Rentre chez toi",
          "Assieds-toi",
          "Reviens demain"
        ],
        "explain": "\"ጎበዝ\" = clever, well done. Now you are a child of the neighbourhood: የሰፈር ልጅ!",
        "explainFr": "« ጎበዝ » = malin, bravo. Te voilà enfant du quartier : የሰፈር ልጅ !",
        "talk": {
          "who": "elder",
          "line": "ጎበዝ!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "am-s1b-1",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "ጠዋት: the morning",
    "titleFr": "ጠዋት : le matin",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1b1-q1",
        "type": "multiple-choice",
        "question": "Dawn in the town. Dawit comes out of his house. What does he ask?",
        "questionFr": "L'aube en ville. Dawit sort de chez lui. Que demande-t-il ?",
        "correctAnswer": "How you slept",
        "options": [
          "How you slept",
          "If you are hungry",
          "Where you are going",
          "Who you are"
        ],
        "correctAnswerFr": "Comment tu as dormi",
        "optionsFr": [
          "Comment tu as dormi",
          "Si tu as faim",
          "Où tu vas",
          "Qui tu es"
        ],
        "talk": {
          "who": "ugo",
          "line": "እንደምን አደሩ?",
          "wave": true,
          "reply": "እግዚአብሔር ይመስገን!"
        }
      },
      {
        "id": "am-s1b1-q2",
        "type": "multiple-choice",
        "question": "What does \"ጠዋት\" mean?",
        "questionFr": "Que veut dire « ጠዋት » ?",
        "correctAnswer": "Morning",
        "options": [
          "Coffee",
          "Morning",
          "No",
          "Very good"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Café",
          "Le matin",
          "Non",
          "Très bien"
        ],
        "explain": "\"ጠዋት\" = Morning.",
        "explainFr": "« ጠዋት » = Le matin."
      },
      {
        "id": "am-s1b1-q3",
        "type": "multiple-choice",
        "question": "What does \"እንደምን አደሩ?\" mean?",
        "questionFr": "Que veut dire « እንደምን አደሩ? » ?",
        "correctAnswer": "Good morning (how was your night?)",
        "options": [
          "Good morning (how was your night?)",
          "Very good",
          "Coffee",
          "Morning"
        ],
        "correctAnswerFr": "Bonjour (comment était la nuit ?)",
        "optionsFr": [
          "Bonjour (comment était la nuit ?)",
          "Très bien",
          "Café",
          "Le matin"
        ],
        "explain": "\"How did you spend the night?\": the morning greeting, polite, to anyone.",
        "explainFr": "« Comment avez-vous passé la nuit ? » : le bonjour du matin, poli, pour tous."
      },
      {
        "id": "am-s1b1-q4",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"ጠዋት ነው\" = it is morning. Switch off the light.",
        "explainFr": "« ጠዋት ነው » = c'est le matin. Éteignez la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "on"
          },
          "line": "ጠዋት ነው። መብራቱን ያጥፉ።"
        }
      },
      {
        "id": "am-s1b1-q5",
        "type": "multiple-choice",
        "question": "What does \"በጣም ጥሩ\" mean?",
        "questionFr": "Que veut dire « በጣም ጥሩ » ?",
        "correctAnswer": "Very good",
        "options": [
          "Very good",
          "Morning",
          "Coffee",
          "Good morning (how was your night?)"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Très bien",
          "Le matin",
          "Café",
          "Bonjour (comment était la nuit ?)"
        ],
        "explain": "\"በጣም\" = very, \"ጥሩ\" = good.",
        "explainFr": "« በጣም » = très, « ጥሩ » = bon."
      },
      {
        "id": "am-s1b1-q6",
        "type": "multiple-choice",
        "question": "What does \"አዎ\" mean?",
        "questionFr": "Que veut dire « አዎ » ?",
        "correctAnswer": "Yes",
        "options": [
          "Morning",
          "Coffee",
          "Yes",
          "No"
        ],
        "correctAnswerFr": "Oui",
        "optionsFr": [
          "Le matin",
          "Café",
          "Oui",
          "Non"
        ],
        "explain": "\"አዎ\" = Yes.",
        "explainFr": "« አዎ » = Oui."
      },
      {
        "id": "am-s1b1-q7",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explainFr": "L'air du matin : ouvrez la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "በሩን ይክፈቱ።"
        }
      },
      {
        "id": "am-s1b1-q8",
        "type": "multiple-choice",
        "question": "What does \"አይ\" mean?",
        "questionFr": "Que veut dire « አይ » ?",
        "correctAnswer": "No",
        "options": [
          "Coffee",
          "Very good",
          "Good morning (how was your night?)",
          "No"
        ],
        "correctAnswerFr": "Non",
        "optionsFr": [
          "Café",
          "Très bien",
          "Bonjour (comment était la nuit ?)",
          "Non"
        ],
        "explain": "\"አይ\" = No.",
        "explainFr": "« አይ » = Non."
      },
      {
        "id": "am-s1b1-q9",
        "type": "multiple-choice",
        "question": "What does \"ቡና\" mean?",
        "questionFr": "Que veut dire « ቡና » ?",
        "correctAnswer": "Coffee",
        "options": [
          "Coffee",
          "Good morning (how was your night?)",
          "No",
          "Yes"
        ],
        "correctAnswerFr": "Café",
        "optionsFr": [
          "Café",
          "Bonjour (comment était la nuit ?)",
          "Non",
          "Oui"
        ],
        "explain": "Coffee comes from Ethiopia: \"ቡና\" (buna) is drunk morning, noon and evening.",
        "explainFr": "Le café vient d'Éthiopie : « ቡና » (buna) se boit matin, midi et soir."
      },
      {
        "id": "am-s1b1-q10",
        "type": "multiple-choice",
        "question": "Gash Tesfaye offers you coffee, and you want some. What do you say?",
        "questionFr": "Gash Tesfaye te propose du café, et tu en veux. Que dis-tu ?",
        "correctAnswer": "አዎ፣ አመሰግናለሁ",
        "options": [
          "አዎ፣ አመሰግናለሁ",
          "አይ",
          "ደህና እደሩ",
          "ይቅርታ"
        ],
        "explain": "\"አዎ\" = yes, \"አመሰግናለሁ\" = thank you.",
        "explainFr": "« አዎ » = oui, « አመሰግናለሁ » = merci.",
        "talk": {
          "who": "elder",
          "line": "ቡና?",
          "reply": "አዎ፣ አመሰግናለሁ!"
        }
      },
      {
        "id": "am-s1b1-q11",
        "type": "type-answer",
        "question": "Type \"Morning\" in Amharic",
        "questionFr": "Écris « Le matin » en amharique",
        "correctAnswer": "ጠዋት",
        "explain": "\"ጠዋት\" = Morning.",
        "explainFr": "« ጠዋት » = Le matin."
      },
      {
        "id": "am-s1b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Morning\" in Amharic?",
        "questionFr": "Comment dit-on « Le matin » en amharique ?",
        "correctAnswer": "ጠዋት",
        "options": [
          "ጠዋት",
          "አይ",
          "በጣም ጥሩ",
          "እንደምን አደሩ?"
        ],
        "explain": "\"ጠዋት\" = Morning.",
        "explainFr": "« ጠዋት » = Le matin."
      },
      {
        "id": "am-s1b1-q13",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እንደምን አደሩ? ይቀመጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እንደምን አደሩ? ይቀመጡ። »",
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
        "explain": "The grandfather greets you and says \"ይቀመጡ\" = sit down (polite).",
        "explainFr": "Le grand-père te salue et dit « ይቀመጡ » = asseyez-vous.",
        "act": {
          "scene": "obi",
          "line": "እንደምን አደሩ? ይቀመጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Amharic?",
        "questionFr": "Comment dit-on « Oui » en amharique ?",
        "correctAnswer": "አዎ",
        "options": [
          "በጣም ጥሩ",
          "ቡና",
          "ጠዋት",
          "አዎ"
        ],
        "explain": "\"አዎ\" = Yes.",
        "explainFr": "« አዎ » = Oui."
      },
      {
        "id": "am-s1b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Coffee\" in Amharic?",
        "questionFr": "Comment dit-on « Café » en amharique ?",
        "correctAnswer": "ቡና",
        "options": [
          "እንደምን አደሩ?",
          "አይ",
          "ቡና",
          "ጠዋት"
        ],
        "explain": "Coffee comes from Ethiopia: \"ቡና\" (buna) is drunk morning, noon and evening.",
        "explainFr": "Le café vient d'Éthiopie : « ቡና » (buna) se boit matin, midi et soir."
      },
      {
        "id": "am-s1b1-q16",
        "type": "type-answer",
        "question": "Answer the grandfather: very good.",
        "questionFr": "Réponds au grand-père : très bien.",
        "correctAnswer": "በጣም ጥሩ",
        "talk": {
          "who": "elder",
          "line": "ዛሬ ሰላም ነው?",
          "reply": "በጣም ጥሩ!"
        }
      },
      {
        "id": "am-s1b1-q17",
        "type": "type-answer",
        "question": "Type \"Good morning (how was your night?)\" in Amharic",
        "questionFr": "Écris « Bonjour (comment était la nuit ?) » en amharique",
        "correctAnswer": "እንደምን አደሩ",
        "explain": "\"How did you spend the night?\": the morning greeting, polite, to anyone.",
        "explainFr": "« Comment avez-vous passé la nuit ? » : le bonjour du matin, poli, pour tous."
      },
      {
        "id": "am-s1b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Very good\" in Amharic?",
        "questionFr": "Comment dit-on « Très bien » en amharique ?",
        "correctAnswer": "በጣም ጥሩ",
        "options": [
          "በጣም ጥሩ",
          "ቡና",
          "አይ",
          "ጠዋት"
        ],
        "explain": "\"በጣም\" = very, \"ጥሩ\" = good.",
        "explainFr": "« በጣም » = très, « ጥሩ » = bon."
      },
      {
        "id": "am-s1b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning (how was your night?)\" in Amharic?",
        "questionFr": "Comment dit-on « Bonjour (comment était la nuit ?) » en amharique ?",
        "correctAnswer": "እንደምን አደሩ?",
        "options": [
          "አዎ",
          "እንደምን አደሩ?",
          "ቡና",
          "ጠዋት"
        ],
        "explain": "\"How did you spend the night?\": the morning greeting, polite, to anyone.",
        "explainFr": "« Comment avez-vous passé la nuit ? » : le bonjour du matin, poli, pour tous."
      },
      {
        "id": "am-s1b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"No\" in Amharic?",
        "questionFr": "Comment dit-on « Non » en amharique ?",
        "correctAnswer": "አይ",
        "options": [
          "ቡና",
          "ጠዋት",
          "እንደምን አደሩ?",
          "አይ"
        ],
        "explain": "\"አይ\" = No.",
        "explainFr": "« አይ » = Non."
      }
    ]
  },
  {
    "id": "am-s1b-2",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "ቀን: the day",
    "titleFr": "ቀን : la journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1b2-q1",
        "type": "multiple-choice",
        "question": "Midday heat. Meron comes in from the sun. What does she say?",
        "questionFr": "La chaleur de midi. Meron rentre du soleil. Que dit-elle ?",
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
          "line": "እንደምን ዋሉ? ሞቃት ነው!",
          "wave": true,
          "reply": "እግዚአብሔር ይመስገን!"
        }
      },
      {
        "id": "am-s1b2-q2",
        "type": "multiple-choice",
        "question": "What does \"ቀን\" mean?",
        "questionFr": "Que veut dire « ቀን » ?",
        "correctAnswer": "Day, daytime",
        "options": [
          "It is hot",
          "Good afternoon (how was your day?)",
          "Day, daytime",
          "Come here (polite)"
        ],
        "correctAnswerFr": "Jour, journée",
        "optionsFr": [
          "Il fait chaud",
          "Bon après-midi (comment était la journée ?)",
          "Jour, journée",
          "Venez ici"
        ],
        "explain": "\"ቀን\" = Day, daytime.",
        "explainFr": "« ቀን » = Jour, journée."
      },
      {
        "id": "am-s1b2-q3",
        "type": "multiple-choice",
        "question": "What does \"እንደምን ዋሉ?\" mean?",
        "questionFr": "Que veut dire « እንደምን ዋሉ? » ?",
        "correctAnswer": "Good afternoon (how was your day?)",
        "options": [
          "Good afternoon (how was your day?)",
          "Rest (polite)",
          "Day, daytime",
          "Bring water (polite)"
        ],
        "correctAnswerFr": "Bon après-midi (comment était la journée ?)",
        "optionsFr": [
          "Bon après-midi (comment était la journée ?)",
          "Reposez-vous",
          "Jour, journée",
          "Apportez de l'eau"
        ],
        "explain": "\"How did you spend the day?\": the afternoon greeting.",
        "explainFr": "« Comment avez-vous passé la journée ? » : la salutation de l'après-midi."
      },
      {
        "id": "am-s1b2-q4",
        "type": "multiple-choice",
        "question": "What does \"ሞቃት ነው\" mean?",
        "questionFr": "Que veut dire « ሞቃት ነው » ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is hot",
          "Good afternoon (how was your day?)",
          "Bring water (polite)",
          "Come here (polite)"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Il fait chaud",
          "Bon après-midi (comment était la journée ?)",
          "Apportez de l'eau",
          "Venez ici"
        ],
        "explain": "\"ሞቃት ነው\" = It is hot.",
        "explainFr": "« ሞቃት ነው » = Il fait chaud."
      },
      {
        "id": "am-s1b2-q5",
        "type": "multiple-choice",
        "question": "Gash Tesfaye sits in the shade. Dawit says \"ጋሽ፣ ያርፉ።\" What does it mean?",
        "questionFr": "Gash Tesfaye est à l'ombre. Dawit dit « ጋሽ፣ ያርፉ። » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Rest, sir",
        "options": [
          "Rest, sir",
          "Get up, sir",
          "Eat, sir",
          "Go home, sir"
        ],
        "correctAnswerFr": "Reposez-vous, monsieur",
        "optionsFr": [
          "Reposez-vous, monsieur",
          "Levez-vous, monsieur",
          "Mangez, monsieur",
          "Rentrez, monsieur"
        ],
        "explain": "\"ያርፉ\" = rest (polite); \"ጋሽ\" = a respect word for an older man.",
        "explainFr": "« ያርፉ » = reposez-vous ; « ጋሽ » = un mot de respect pour un homme âgé."
      },
      {
        "id": "am-s1b2-q6",
        "type": "multiple-choice",
        "question": "What does \"ወደዚህ ይምጡ\" mean?",
        "questionFr": "Que veut dire « ወደዚህ ይምጡ » ?",
        "correctAnswer": "Come here (polite)",
        "options": [
          "Bring water (polite)",
          "It is hot",
          "Come here (polite)",
          "Good afternoon (how was your day?)"
        ],
        "correctAnswerFr": "Venez ici",
        "optionsFr": [
          "Apportez de l'eau",
          "Il fait chaud",
          "Venez ici",
          "Bon après-midi (comment était la journée ?)"
        ],
        "explain": "\"ወደዚህ\" = to here, \"ይምጡ\" = come (polite).",
        "explainFr": "« ወደዚህ » = par ici, « ይምጡ » = venez."
      },
      {
        "id": "am-s1b2-q7",
        "type": "multiple-choice",
        "question": "What does \"ውሃ ያምጡ\" mean?",
        "questionFr": "Que veut dire « ውሃ ያምጡ » ?",
        "correctAnswer": "Bring water (polite)",
        "options": [
          "Bring water (polite)",
          "Rest (polite)",
          "Day, daytime",
          "It is hot"
        ],
        "correctAnswerFr": "Apportez de l'eau",
        "optionsFr": [
          "Apportez de l'eau",
          "Reposez-vous",
          "Jour, journée",
          "Il fait chaud"
        ],
        "explain": "\"ያምጡ\" = bring (polite).",
        "explainFr": "« ያምጡ » = apportez."
      },
      {
        "id": "am-s1b2-q8",
        "type": "multiple-choice",
        "question": "What does \"ያርፉ\" mean?",
        "questionFr": "Que veut dire « ያርፉ » ?",
        "correctAnswer": "Rest (polite)",
        "options": [
          "Bring water (polite)",
          "Rest (polite)",
          "Come here (polite)",
          "Day, daytime"
        ],
        "correctAnswerFr": "Reposez-vous",
        "optionsFr": [
          "Apportez de l'eau",
          "Reposez-vous",
          "Venez ici",
          "Jour, journée"
        ],
        "explain": "\"ያርፉ\" = Rest (polite).",
        "explainFr": "« ያርፉ » = Reposez-vous."
      },
      {
        "id": "am-s1b2-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon (how was your day?)\" in Amharic?",
        "questionFr": "Comment dit-on « Bon après-midi (comment était la journée ?) » en amharique ?",
        "correctAnswer": "እንደምን ዋሉ?",
        "options": [
          "ወደዚህ ይምጡ",
          "ያርፉ",
          "እንደምን ዋሉ?",
          "ቀን"
        ],
        "explain": "\"How did you spend the day?\": the afternoon greeting.",
        "explainFr": "« Comment avez-vous passé la journée ? » : la salutation de l'après-midi."
      },
      {
        "id": "am-s1b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Come here (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Venez ici » en amharique ?",
        "correctAnswer": "ወደዚህ ይምጡ",
        "options": [
          "እንደምን ዋሉ?",
          "ወደዚህ ይምጡ",
          "ቀን",
          "ያርፉ"
        ],
        "explain": "\"ወደዚህ\" = to here, \"ይምጡ\" = come (polite).",
        "explainFr": "« ወደዚህ » = par ici, « ይምጡ » = venez."
      },
      {
        "id": "am-s1b2-q11",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ወደዚህ ይምጡ!\"",
        "questionFr": "Fais ce que dit Meron : « ወደዚህ ይምጡ! »",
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
        "explain": "\"ወደዚህ ይምጡ\" = come here.",
        "explainFr": "« ወደዚህ ይምጡ » = venez ici.",
        "act": {
          "scene": "obi",
          "line": "ወደዚህ ይምጡ!",
          "npc": "woman"
        }
      },
      {
        "id": "am-s1b2-q12",
        "type": "type-answer",
        "question": "Type \"It is hot\" in Amharic",
        "questionFr": "Écris « Il fait chaud » en amharique",
        "correctAnswer": "ሞቃት ነው",
        "explain": "\"ሞቃት ነው\" = It is hot.",
        "explainFr": "« ሞቃት ነው » = Il fait chaud."
      },
      {
        "id": "am-s1b2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Day, daytime\" in Amharic?",
        "questionFr": "Comment dit-on « Jour, journée » en amharique ?",
        "correctAnswer": "ቀን",
        "options": [
          "ቀን",
          "ሞቃት ነው",
          "እንደምን ዋሉ?",
          "ወደዚህ ይምጡ"
        ],
        "explain": "\"ቀን\" = Day, daytime.",
        "explainFr": "« ቀን » = Jour, journée."
      },
      {
        "id": "am-s1b2-q14",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ውሃ ያምጡ። »",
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
        "explain": "\"ውሃ ያምጡ\" = bring water.",
        "explainFr": "« ውሃ ያምጡ » = apportez de l'eau.",
        "act": {
          "scene": "obi",
          "line": "ውሃ ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-s1b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot\" in Amharic?",
        "questionFr": "Comment dit-on « Il fait chaud » en amharique ?",
        "correctAnswer": "ሞቃት ነው",
        "options": [
          "ውሃ ያምጡ",
          "ቀን",
          "ወደዚህ ይምጡ",
          "ሞቃት ነው"
        ],
        "explain": "\"ሞቃት ነው\" = It is hot.",
        "explainFr": "« ሞቃት ነው » = Il fait chaud."
      },
      {
        "id": "am-s1b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Rest (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Reposez-vous » en amharique ?",
        "correctAnswer": "ያርፉ",
        "options": [
          "ወደዚህ ይምጡ",
          "ያርፉ",
          "ሞቃት ነው",
          "ውሃ ያምጡ"
        ],
        "explain": "\"ያርፉ\" = Rest (polite).",
        "explainFr": "« ያርፉ » = Reposez-vous."
      },
      {
        "id": "am-s1b2-q17",
        "type": "multiple-choice",
        "question": "1 pm. You meet Dawit in the street. Which greeting fits?",
        "questionFr": "13 h. Tu croises Dawit dans la rue. Quelle salutation convient ?",
        "correctAnswer": "እንደምን ዋሉ",
        "options": [
          "እንደምን ዋሉ",
          "እንደምን አደሩ",
          "ደህና እደሩ",
          "እንደምን አመሹ"
        ]
      },
      {
        "id": "am-s1b2-q18",
        "type": "type-answer",
        "question": "Type \"Good afternoon (how was your day?)\" in Amharic",
        "questionFr": "Écris « Bon après-midi (comment était la journée ?) » en amharique",
        "correctAnswer": "እንደምን ዋሉ",
        "explain": "\"How did you spend the day?\": the afternoon greeting.",
        "explainFr": "« Comment avez-vous passé la journée ? » : la salutation de l'après-midi."
      },
      {
        "id": "am-s1b2-q19",
        "type": "type-answer",
        "question": "Type \"Day, daytime\" in Amharic",
        "questionFr": "Écris « Jour, journée » en amharique",
        "correctAnswer": "ቀን",
        "explain": "\"ቀን\" = Day, daytime.",
        "explainFr": "« ቀን » = Jour, journée."
      },
      {
        "id": "am-s1b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Bring water (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Apportez de l'eau » en amharique ?",
        "correctAnswer": "ውሃ ያምጡ",
        "options": [
          "ውሃ ያምጡ",
          "ቀን",
          "ሞቃት ነው",
          "እንደምን ዋሉ?"
        ],
        "explain": "\"ያምጡ\" = bring (polite).",
        "explainFr": "« ያምጡ » = apportez."
      }
    ]
  },
  {
    "id": "am-s1b-3",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "ማታ, ሌሊት: evening and night",
    "titleFr": "ማታ, ሌሊት : le soir et la nuit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1b3-q1",
        "type": "multiple-choice",
        "question": "What does \"ማታ\" mean?",
        "questionFr": "Que veut dire « ማታ » ?",
        "correctAnswer": "Evening",
        "options": [
          "You too (polite)",
          "I am tired",
          "Evening",
          "It is dark"
        ],
        "correctAnswerFr": "Le soir",
        "optionsFr": [
          "Vous aussi",
          "Je suis fatigué",
          "Le soir",
          "Il fait sombre"
        ],
        "explain": "\"ማታ\" = Evening.",
        "explainFr": "« ማታ » = Le soir."
      },
      {
        "id": "am-s1b3-q2",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "\"ጨለማ ነው\" = it is dark. Switch on the light.",
        "explainFr": "« ጨለማ ነው » = il fait sombre. Allumez la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "off"
          },
          "line": "ጨለማ ነው። መብራቱን ያብሩ።"
        }
      },
      {
        "id": "am-s1b3-q3",
        "type": "multiple-choice",
        "question": "What does \"ሌሊት\" mean?",
        "questionFr": "Que veut dire « ሌሊት » ?",
        "correctAnswer": "Night",
        "options": [
          "It is dark",
          "Evening",
          "Night",
          "I am tired"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "Il fait sombre",
          "Le soir",
          "La nuit",
          "Je suis fatigué"
        ],
        "explain": "\"ሌሊት\" = Night.",
        "explainFr": "« ሌሊት » = La nuit."
      },
      {
        "id": "am-s1b3-q4",
        "type": "multiple-choice",
        "question": "What does \"ደህና እደሩ\" mean?",
        "questionFr": "Que veut dire « ደህና እደሩ » ?",
        "correctAnswer": "Good night",
        "options": [
          "Good night",
          "You too (polite)",
          "It is dark",
          "I am tired"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonne nuit",
          "Vous aussi",
          "Il fait sombre",
          "Je suis fatigué"
        ],
        "explain": "\"Spend the night well\": said when someone goes to bed.",
        "explainFr": "« Passez une bonne nuit » : au coucher."
      },
      {
        "id": "am-s1b3-q5",
        "type": "multiple-choice",
        "question": "What does \"ጨለማ ነው\" mean?",
        "questionFr": "Que veut dire « ጨለማ ነው » ?",
        "correctAnswer": "It is dark",
        "options": [
          "Good night",
          "It is dark",
          "Night",
          "Evening"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Bonne nuit",
          "Il fait sombre",
          "La nuit",
          "Le soir"
        ],
        "explain": "\"ጨለማ ነው\" = It is dark.",
        "explainFr": "« ጨለማ ነው » = Il fait sombre."
      },
      {
        "id": "am-s1b3-q6",
        "type": "multiple-choice",
        "question": "Dawit yawns: \"ደክሞኛል።\" How is he?",
        "questionFr": "Dawit bâille : « ደክሞኛል። » Comment va-t-il ?",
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
          "line": "ደክሞኛል።"
        }
      },
      {
        "id": "am-s1b3-q7",
        "type": "multiple-choice",
        "question": "What does \"ደክሞኛል\" mean?",
        "questionFr": "Que veut dire « ደክሞኛል » ?",
        "correctAnswer": "I am tired",
        "options": [
          "I am tired",
          "Night",
          "You too (polite)",
          "Good night"
        ],
        "correctAnswerFr": "Je suis fatigué",
        "optionsFr": [
          "Je suis fatigué",
          "La nuit",
          "Vous aussi",
          "Bonne nuit"
        ],
        "explain": "\"ደክሞኛል\" = I am tired.",
        "explainFr": "« ደክሞኛል » = Je suis fatigué."
      },
      {
        "id": "am-s1b3-q8",
        "type": "multiple-choice",
        "question": "What does \"እርስዎም\" mean?",
        "questionFr": "Que veut dire « እርስዎም » ?",
        "correctAnswer": "You too (polite)",
        "options": [
          "Good night",
          "I am tired",
          "You too (polite)",
          "It is dark"
        ],
        "correctAnswerFr": "Vous aussi",
        "optionsFr": [
          "Bonne nuit",
          "Je suis fatigué",
          "Vous aussi",
          "Il fait sombre"
        ],
        "explain": "\"እርስዎ\" = you (polite), \"-ም\" = too.",
        "explainFr": "« እርስዎ » = vous (poli), « -ም » = aussi."
      },
      {
        "id": "am-s1b3-q9",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"ደህና እደሩ\" = good night.",
        "explainFr": "La nuit : fermez la porte, puis « ደህና እደሩ » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "በሩን ይዝጉ። ደህና እደሩ!"
        }
      },
      {
        "id": "am-s1b3-q10",
        "type": "type-answer",
        "question": "Type \"Night\" in Amharic",
        "questionFr": "Écris « La nuit » en amharique",
        "correctAnswer": "ሌሊት",
        "explain": "\"ሌሊት\" = Night.",
        "explainFr": "« ሌሊት » = La nuit."
      },
      {
        "id": "am-s1b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Night\" in Amharic?",
        "questionFr": "Comment dit-on « La nuit » en amharique ?",
        "correctAnswer": "ሌሊት",
        "options": [
          "ደህና እደሩ",
          "ሌሊት",
          "ማታ",
          "እርስዎም"
        ],
        "explain": "\"ሌሊት\" = Night.",
        "explainFr": "« ሌሊት » = La nuit."
      },
      {
        "id": "am-s1b3-q12",
        "type": "multiple-choice",
        "question": "Meron says \"ደህና እደሩ!\" What do you answer?",
        "questionFr": "Meron dit « ደህና እደሩ ! » Que réponds-tu ?",
        "correctAnswer": "እርስዎም",
        "options": [
          "እርስዎም",
          "እንደምን አደሩ",
          "እንደምን ዋሉ",
          "ይቅርታ"
        ],
        "talk": {
          "who": "ada",
          "line": "ደህና እደሩ!",
          "wave": true,
          "reply": "እርስዎም!"
        }
      },
      {
        "id": "am-s1b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Amharic?",
        "questionFr": "Comment dit-on « Il fait sombre » en amharique ?",
        "correctAnswer": "ጨለማ ነው",
        "options": [
          "ጨለማ ነው",
          "እርስዎም",
          "ማታ",
          "ደህና እደሩ"
        ],
        "explain": "\"ጨለማ ነው\" = It is dark.",
        "explainFr": "« ጨለማ ነው » = Il fait sombre."
      },
      {
        "id": "am-s1b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"You too (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Vous aussi » en amharique ?",
        "correctAnswer": "እርስዎም",
        "options": [
          "ደህና እደሩ",
          "ደክሞኛል",
          "እርስዎም",
          "ሌሊት"
        ],
        "explain": "\"እርስዎ\" = you (polite), \"-ም\" = too.",
        "explainFr": "« እርስዎ » = vous (poli), « -ም » = aussi."
      },
      {
        "id": "am-s1b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I am tired\" in Amharic?",
        "questionFr": "Comment dit-on « Je suis fatigué » en amharique ?",
        "correctAnswer": "ደክሞኛል",
        "options": [
          "ደህና እደሩ",
          "እርስዎም",
          "ደክሞኛል",
          "ጨለማ ነው"
        ],
        "explain": "\"ደክሞኛል\" = I am tired.",
        "explainFr": "« ደክሞኛል » = Je suis fatigué."
      },
      {
        "id": "am-s1b3-q16",
        "type": "multiple-choice",
        "question": "6 pm. You meet Meron at the well. What do you say?",
        "questionFr": "18 h. Tu croises Meron au puits. Que dis-tu ?",
        "correctAnswer": "እንደምን አመሹ",
        "options": [
          "እንደምን አደሩ",
          "እንደምን ዋሉ",
          "እንደምን አመሹ",
          "ደህና እደሩ"
        ],
        "explain": "Evening: እንደምን አመሹ (how did you spend the evening?). At bedtime: ደህና እደሩ.",
        "explainFr": "Le soir : እንደምን አመሹ. Au coucher : ደህና እደሩ."
      },
      {
        "id": "am-s1b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Amharic?",
        "questionFr": "Comment dit-on « Bonne nuit » en amharique ?",
        "correctAnswer": "ደህና እደሩ",
        "options": [
          "ደክሞኛል",
          "ደህና እደሩ",
          "ማታ",
          "ሌሊት"
        ],
        "explain": "\"Spend the night well\": said when someone goes to bed.",
        "explainFr": "« Passez une bonne nuit » : au coucher."
      },
      {
        "id": "am-s1b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Evening\" in Amharic?",
        "questionFr": "Comment dit-on « Le soir » en amharique ?",
        "correctAnswer": "ማታ",
        "options": [
          "እርስዎም",
          "ማታ",
          "ጨለማ ነው",
          "ሌሊት"
        ],
        "explain": "\"ማታ\" = Evening.",
        "explainFr": "« ማታ » = Le soir."
      },
      {
        "id": "am-s1b3-q19",
        "type": "type-answer",
        "question": "Type \"Good night\" in Amharic",
        "questionFr": "Écris « Bonne nuit » en amharique",
        "correctAnswer": "ደህና እደሩ",
        "explain": "\"Spend the night well\": said when someone goes to bed.",
        "explainFr": "« Passez une bonne nuit » : au coucher."
      },
      {
        "id": "am-s1b3-q20",
        "type": "type-answer",
        "question": "Type \"Evening\" in Amharic",
        "questionFr": "Écris « Le soir » en amharique",
        "correctAnswer": "ማታ",
        "explain": "\"ማታ\" = Evening.",
        "explainFr": "« ማታ » = Le soir."
      }
    ]
  },
  {
    "id": "am-s1b-4",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "ዛሬ, ነገ, ትናንት: today, tomorrow, yesterday",
    "titleFr": "ዛሬ, ነገ, ትናንት : aujourd'hui, demain, hier",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1b4-q1",
        "type": "multiple-choice",
        "question": "Dawit says \"ነገ እመጣለሁ!\" When will he come?",
        "questionFr": "Dawit dit « ነገ እመጣለሁ ! » Quand viendra-t-il ?",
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
        "explain": "\"ነገ\" = tomorrow; \"እመጣለሁ\" = I will come.",
        "explainFr": "« ነገ » = demain ; « እመጣለሁ » = je viendrai.",
        "talk": {
          "who": "ugo",
          "line": "ነገ እመጣለሁ!",
          "wave": true,
          "reply": "እሺ!"
        }
      },
      {
        "id": "am-s1b4-q2",
        "type": "multiple-choice",
        "question": "What does \"ዛሬ\" mean?",
        "questionFr": "Que veut dire « ዛሬ » ?",
        "correctAnswer": "Today",
        "options": [
          "Today",
          "See you tomorrow",
          "Tomorrow",
          "Basket"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Aujourd'hui",
          "À demain",
          "Demain",
          "Panier"
        ],
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-s1b4-q3",
        "type": "multiple-choice",
        "question": "What does \"ነገ\" mean?",
        "questionFr": "Que veut dire « ነገ » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Today",
          "Tomorrow",
          "See you tomorrow",
          "Yesterday"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Aujourd'hui",
          "Demain",
          "À demain",
          "Hier"
        ],
        "explain": "\"ነገ\" = Tomorrow.",
        "explainFr": "« ነገ » = Demain."
      },
      {
        "id": "am-s1b4-q4",
        "type": "multiple-choice",
        "question": "What does \"ትናንት\" mean?",
        "questionFr": "Que veut dire « ትናንት » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "See you tomorrow",
          "Tomorrow",
          "Basket",
          "Yesterday"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "À demain",
          "Demain",
          "Panier",
          "Hier"
        ],
        "explain": "\"ትናንት\" = Yesterday.",
        "explainFr": "« ትናንት » = Hier."
      },
      {
        "id": "am-s1b4-q5",
        "type": "multiple-choice",
        "question": "\"ትናንት ገበያ ሄድኩ።\" When did it happen?",
        "questionFr": "« ትናንት ገበያ ሄድኩ። » Quand est-ce arrivé ?",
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
        "explain": "\"ትናንት\" = yesterday; \"ገበያ\" = market; \"ሄድኩ\" = I went.",
        "explainFr": "« ትናንት » = hier ; « ገበያ » = marché ; « ሄድኩ » = je suis allé."
      },
      {
        "id": "am-s1b4-q6",
        "type": "multiple-choice",
        "question": "What does \"ነገ እንገናኝ\" mean?",
        "questionFr": "Que veut dire « ነገ እንገናኝ » ?",
        "correctAnswer": "See you tomorrow",
        "options": [
          "Let's go",
          "Tomorrow",
          "Basket",
          "See you tomorrow"
        ],
        "correctAnswerFr": "À demain",
        "optionsFr": [
          "Allons-y",
          "Demain",
          "Panier",
          "À demain"
        ],
        "explain": "\"ነገ\" = tomorrow, \"እንገናኝ\" = let us meet.",
        "explainFr": "« ነገ » = demain, « እንገናኝ » = rencontrons-nous."
      },
      {
        "id": "am-s1b4-q7",
        "type": "multiple-choice",
        "question": "What does \"እንሂድ\" mean?",
        "questionFr": "Que veut dire « እንሂድ » ?",
        "correctAnswer": "Let's go",
        "options": [
          "Basket",
          "Today",
          "Tomorrow",
          "Let's go"
        ],
        "correctAnswerFr": "Allons-y",
        "optionsFr": [
          "Panier",
          "Aujourd'hui",
          "Demain",
          "Allons-y"
        ],
        "explain": "\"እንሂድ\" = Let's go.",
        "explainFr": "« እንሂድ » = Allons-y."
      },
      {
        "id": "am-s1b4-q8",
        "type": "multiple-choice",
        "question": "What does \"ቅርጫት\" mean?",
        "questionFr": "Que veut dire « ቅርጫት » ?",
        "correctAnswer": "Basket",
        "options": [
          "Today",
          "See you tomorrow",
          "Basket",
          "Let's go"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Aujourd'hui",
          "À demain",
          "Panier",
          "Allons-y"
        ],
        "explain": "\"ቅርጫት\" = Basket.",
        "explainFr": "« ቅርጫት » = Panier."
      },
      {
        "id": "am-s1b4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Yesterday\" in Amharic?",
        "questionFr": "Comment dit-on « Hier » en amharique ?",
        "correctAnswer": "ትናንት",
        "options": [
          "ነገ",
          "ቅርጫት",
          "እንሂድ",
          "ትናንት"
        ],
        "explain": "\"ትናንት\" = Yesterday.",
        "explainFr": "« ትናንት » = Hier."
      },
      {
        "id": "am-s1b4-q10",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ቅርጫቱን ይውሰዱ።\"",
        "questionFr": "Fais ce que dit Meron : « ቅርጫቱን ይውሰዱ። »",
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
        "explain": "\"ይውሰዱ\" = take (polite), \"ቅርጫቱን\" = the basket.",
        "explainFr": "« ይውሰዱ » = prenez, « ቅርጫቱን » = le panier.",
        "act": {
          "scene": "obi",
          "line": "ቅርጫቱን ይውሰዱ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-s1b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Amharic?",
        "questionFr": "Comment dit-on « Allons-y » en amharique ?",
        "correctAnswer": "እንሂድ",
        "options": [
          "እንሂድ",
          "ቅርጫት",
          "ነገ እንገናኝ",
          "ነገ"
        ],
        "explain": "\"እንሂድ\" = Let's go.",
        "explainFr": "« እንሂድ » = Allons-y."
      },
      {
        "id": "am-s1b4-q12",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Amharic",
        "questionFr": "Écris « Demain » en amharique",
        "correctAnswer": "ነገ",
        "explain": "\"ነገ\" = Tomorrow.",
        "explainFr": "« ነገ » = Demain."
      },
      {
        "id": "am-s1b4-q13",
        "type": "type-answer",
        "question": "Type \"Today\" in Amharic",
        "questionFr": "Écris « Aujourd'hui » en amharique",
        "correctAnswer": "ዛሬ",
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-s1b4-q14",
        "type": "multiple-choice",
        "question": "Which word means \"today\"?",
        "questionFr": "Quel mot veut dire « aujourd'hui » ?",
        "correctAnswer": "ዛሬ",
        "options": [
          "ዛሬ",
          "ነገ",
          "ትናንት",
          "ሌሊት"
        ]
      },
      {
        "id": "am-s1b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"See you tomorrow\" in Amharic?",
        "questionFr": "Comment dit-on « À demain » en amharique ?",
        "correctAnswer": "ነገ እንገናኝ",
        "options": [
          "እንሂድ",
          "ቅርጫት",
          "ትናንት",
          "ነገ እንገናኝ"
        ],
        "explain": "\"ነገ\" = tomorrow, \"እንገናኝ\" = let us meet.",
        "explainFr": "« ነገ » = demain, « እንገናኝ » = rencontrons-nous."
      },
      {
        "id": "am-s1b4-q16",
        "type": "type-answer",
        "question": "Type \"Yesterday\" in Amharic",
        "questionFr": "Écris « Hier » en amharique",
        "correctAnswer": "ትናንት",
        "explain": "\"ትናንት\" = Yesterday.",
        "explainFr": "« ትናንት » = Hier."
      },
      {
        "id": "am-s1b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Amharic?",
        "questionFr": "Comment dit-on « Aujourd'hui » en amharique ?",
        "correctAnswer": "ዛሬ",
        "options": [
          "ዛሬ",
          "ነገ እንገናኝ",
          "እንሂድ",
          "ነገ"
        ],
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-s1b4-q18",
        "type": "multiple-choice",
        "question": "Do what Dawit says: \"ይነሱ! እንሂድ።\"",
        "questionFr": "Fais ce que dit Dawit : « ይነሱ! እንሂድ። »",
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
        "explain": "\"ይነሱ\" = stand up, \"እንሂድ\" = let us go.",
        "explainFr": "« ይነሱ » = levez-vous, « እንሂድ » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "ይነሱ! እንሂድ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-s1b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Amharic?",
        "questionFr": "Comment dit-on « Demain » en amharique ?",
        "correctAnswer": "ነገ",
        "options": [
          "ቅርጫት",
          "ነገ",
          "ዛሬ",
          "ትናንት"
        ],
        "explain": "\"ነገ\" = Tomorrow.",
        "explainFr": "« ነገ » = Demain."
      },
      {
        "id": "am-s1b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Basket\" in Amharic?",
        "questionFr": "Comment dit-on « Panier » en amharique ?",
        "correctAnswer": "ቅርጫት",
        "options": [
          "ነገ እንገናኝ",
          "ትናንት",
          "እንሂድ",
          "ቅርጫት"
        ],
        "explain": "\"ቅርጫት\" = Basket.",
        "explainFr": "« ቅርጫት » = Panier."
      }
    ]
  },
  {
    "id": "am-s1b-5",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the greetings chest",
    "titleFr": "Révision : le coffre des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1b5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Day, daytime\" in Amharic?",
        "questionFr": "Comment dit-on « Jour, journée » en amharique ?",
        "correctAnswer": "ቀን",
        "options": [
          "ቀን",
          "ሞቃት ነው",
          "እንደምን ዋሉ?",
          "ወደዚህ ይምጡ"
        ],
        "explain": "\"ቀን\" = Day, daytime.",
        "explainFr": "« ቀን » = Jour, journée."
      },
      {
        "id": "am-s1b5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Amharic?",
        "questionFr": "Comment dit-on « Oui » en amharique ?",
        "correctAnswer": "አዎ",
        "options": [
          "በጣም ጥሩ",
          "ቡና",
          "ጠዋት",
          "አዎ"
        ],
        "explain": "\"አዎ\" = Yes.",
        "explainFr": "« አዎ » = Oui."
      },
      {
        "id": "am-s1b5-q3",
        "type": "multiple-choice",
        "question": "Do what Dawit says: \"ይነሱ! እንሂድ።\"",
        "questionFr": "Fais ce que dit Dawit : « ይነሱ! እንሂድ። »",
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
        "explain": "\"ይነሱ\" = stand up, \"እንሂድ\" = let us go.",
        "explainFr": "« ይነሱ » = levez-vous, « እንሂድ » = allons-y.",
        "act": {
          "scene": "obi",
          "line": "ይነሱ! እንሂድ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-s1b5-q4",
        "type": "multiple-choice",
        "question": "What does \"ወደዚህ ይምጡ\" mean?",
        "questionFr": "Que veut dire « ወደዚህ ይምጡ » ?",
        "correctAnswer": "Come here (polite)",
        "options": [
          "Bring water (polite)",
          "It is hot",
          "Come here (polite)",
          "Good afternoon (how was your day?)"
        ],
        "correctAnswerFr": "Venez ici",
        "optionsFr": [
          "Apportez de l'eau",
          "Il fait chaud",
          "Venez ici",
          "Bon après-midi (comment était la journée ?)"
        ],
        "explain": "\"ወደዚህ\" = to here, \"ይምጡ\" = come (polite).",
        "explainFr": "« ወደዚህ » = par ici, « ይምጡ » = venez."
      },
      {
        "id": "am-s1b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Amharic?",
        "questionFr": "Comment dit-on « Demain » en amharique ?",
        "correctAnswer": "ነገ",
        "options": [
          "ቅርጫት",
          "ነገ",
          "ዛሬ",
          "ትናንት"
        ],
        "explain": "\"ነገ\" = Tomorrow.",
        "explainFr": "« ነገ » = Demain."
      },
      {
        "id": "am-s1b5-q6",
        "type": "multiple-choice",
        "question": "What does \"ቅርጫት\" mean?",
        "questionFr": "Que veut dire « ቅርጫት » ?",
        "correctAnswer": "Basket",
        "options": [
          "Today",
          "See you tomorrow",
          "Basket",
          "Let's go"
        ],
        "correctAnswerFr": "Panier",
        "optionsFr": [
          "Aujourd'hui",
          "À demain",
          "Panier",
          "Allons-y"
        ],
        "explain": "\"ቅርጫት\" = Basket.",
        "explainFr": "« ቅርጫት » = Panier."
      },
      {
        "id": "am-s1b5-q7",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explainFr": "L'air du matin : ouvrez la porte.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "በሩን ይክፈቱ።"
        }
      },
      {
        "id": "am-s1b5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"It is dark\" in Amharic?",
        "questionFr": "Comment dit-on « Il fait sombre » en amharique ?",
        "correctAnswer": "ጨለማ ነው",
        "options": [
          "ጨለማ ነው",
          "እርስዎም",
          "ማታ",
          "ደህና እደሩ"
        ],
        "explain": "\"ጨለማ ነው\" = It is dark.",
        "explainFr": "« ጨለማ ነው » = Il fait sombre."
      },
      {
        "id": "am-s1b5-q9",
        "type": "multiple-choice",
        "question": "What does \"ጨለማ ነው\" mean?",
        "questionFr": "Que veut dire « ጨለማ ነው » ?",
        "correctAnswer": "It is dark",
        "options": [
          "Good night",
          "It is dark",
          "Night",
          "Evening"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Bonne nuit",
          "Il fait sombre",
          "La nuit",
          "Le soir"
        ],
        "explain": "\"ጨለማ ነው\" = It is dark.",
        "explainFr": "« ጨለማ ነው » = Il fait sombre."
      },
      {
        "id": "am-s1b5-q10",
        "type": "multiple-choice",
        "question": "1 pm. You meet Dawit in the street. Which greeting fits?",
        "questionFr": "13 h. Tu croises Dawit dans la rue. Quelle salutation convient ?",
        "correctAnswer": "እንደምን ዋሉ",
        "options": [
          "እንደምን ዋሉ",
          "እንደምን አደሩ",
          "ደህና እደሩ",
          "እንደምን አመሹ"
        ]
      },
      {
        "id": "am-s1b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon (how was your day?)\" in Amharic?",
        "questionFr": "Comment dit-on « Bon après-midi (comment était la journée ?) » en amharique ?",
        "correctAnswer": "እንደምን ዋሉ?",
        "options": [
          "ወደዚህ ይምጡ",
          "ያርፉ",
          "እንደምን ዋሉ?",
          "ቀን"
        ],
        "explain": "\"How did you spend the day?\": the afternoon greeting.",
        "explainFr": "« Comment avez-vous passé la journée ? » : la salutation de l'après-midi."
      },
      {
        "id": "am-s1b5-q12",
        "type": "multiple-choice",
        "question": "What does \"እርስዎም\" mean?",
        "questionFr": "Que veut dire « እርስዎም » ?",
        "correctAnswer": "You too (polite)",
        "options": [
          "Good night",
          "I am tired",
          "You too (polite)",
          "It is dark"
        ],
        "correctAnswerFr": "Vous aussi",
        "optionsFr": [
          "Bonne nuit",
          "Je suis fatigué",
          "Vous aussi",
          "Il fait sombre"
        ],
        "explain": "\"እርስዎ\" = you (polite), \"-ም\" = too.",
        "explainFr": "« እርስዎ » = vous (poli), « -ም » = aussi."
      },
      {
        "id": "am-s1b5-q13",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ውሃ ያምጡ። »",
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
        "explain": "\"ውሃ ያምጡ\" = bring water.",
        "explainFr": "« ውሃ ያምጡ » = apportez de l'eau.",
        "act": {
          "scene": "obi",
          "line": "ውሃ ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-s1b5-q14",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "Night: close the door, then \"ደህና እደሩ\" = good night.",
        "explainFr": "La nuit : fermez la porte, puis « ደህና እደሩ » = bonne nuit.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "በሩን ይዝጉ። ደህና እደሩ!"
        }
      },
      {
        "id": "am-s1b5-q15",
        "type": "type-answer",
        "question": "Type \"Today\" in Amharic",
        "questionFr": "Écris « Aujourd'hui » en amharique",
        "correctAnswer": "ዛሬ",
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-s1b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Let's go\" in Amharic?",
        "questionFr": "Comment dit-on « Allons-y » en amharique ?",
        "correctAnswer": "እንሂድ",
        "options": [
          "እንሂድ",
          "ቅርጫት",
          "ነገ እንገናኝ",
          "ነገ"
        ],
        "explain": "\"እንሂድ\" = Let's go.",
        "explainFr": "« እንሂድ » = Allons-y."
      },
      {
        "id": "am-s1b5-q17",
        "type": "multiple-choice",
        "question": "What does \"ደህና እደሩ\" mean?",
        "questionFr": "Que veut dire « ደህና እደሩ » ?",
        "correctAnswer": "Good night",
        "options": [
          "Good night",
          "You too (polite)",
          "It is dark",
          "I am tired"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonne nuit",
          "Vous aussi",
          "Il fait sombre",
          "Je suis fatigué"
        ],
        "explain": "\"Spend the night well\": said when someone goes to bed.",
        "explainFr": "« Passez une bonne nuit » : au coucher."
      },
      {
        "id": "am-s1b5-q18",
        "type": "multiple-choice",
        "question": "What does \"እንደምን አደሩ?\" mean?",
        "questionFr": "Que veut dire « እንደምን አደሩ? » ?",
        "correctAnswer": "Good morning (how was your night?)",
        "options": [
          "Good morning (how was your night?)",
          "Very good",
          "Coffee",
          "Morning"
        ],
        "correctAnswerFr": "Bonjour (comment était la nuit ?)",
        "optionsFr": [
          "Bonjour (comment était la nuit ?)",
          "Très bien",
          "Café",
          "Le matin"
        ],
        "explain": "\"How did you spend the night?\": the morning greeting, polite, to anyone.",
        "explainFr": "« Comment avez-vous passé la nuit ? » : le bonjour du matin, poli, pour tous."
      },
      {
        "id": "am-s1b5-q19",
        "type": "multiple-choice",
        "question": "What does \"ቡና\" mean?",
        "questionFr": "Que veut dire « ቡና » ?",
        "correctAnswer": "Coffee",
        "options": [
          "Coffee",
          "Good morning (how was your night?)",
          "No",
          "Yes"
        ],
        "correctAnswerFr": "Café",
        "optionsFr": [
          "Café",
          "Bonjour (comment était la nuit ?)",
          "Non",
          "Oui"
        ],
        "explain": "Coffee comes from Ethiopia: \"ቡና\" (buna) is drunk morning, noon and evening.",
        "explainFr": "Le café vient d'Éthiopie : « ቡና » (buna) se boit matin, midi et soir."
      },
      {
        "id": "am-s1b5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Good morning (how was your night?)\" in Amharic?",
        "questionFr": "Comment dit-on « Bonjour (comment était la nuit ?) » en amharique ?",
        "correctAnswer": "እንደምን አደሩ?",
        "options": [
          "አዎ",
          "እንደምን አደሩ?",
          "ቡና",
          "ጠዋት"
        ],
        "explain": "\"How did you spend the night?\": the morning greeting, polite, to anyone.",
        "explainFr": "« Comment avez-vous passé la nuit ? » : le bonjour du matin, poli, pour tous."
      }
    ]
  },
  {
    "id": "am-s1b-6",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A day of greetings",
    "titleFr": "Une journée de salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1b6-q1",
        "type": "multiple-choice",
        "question": "Morning. Dawit asks \"እንደምን አደሩ?\" What do you answer?",
        "questionFr": "Le matin. Dawit demande « እንደምን አደሩ ? » Que réponds-tu ?",
        "correctAnswer": "እግዚአብሔር ይመስገን",
        "options": [
          "እግዚአብሔር ይመስገን",
          "ደህና እደሩ",
          "እንደምን አመሹ",
          "ይቅርታ"
        ],
        "talk": {
          "who": "ugo",
          "line": "እንደምን አደሩ?",
          "wave": true,
          "reply": "በጣም ጥሩ!"
        }
      },
      {
        "id": "am-s1b6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Coffee\" in Amharic?",
        "questionFr": "Comment dit-on « Café » en amharique ?",
        "correctAnswer": "ቡና",
        "options": [
          "እንደምን አደሩ?",
          "አይ",
          "ቡና",
          "ጠዋት"
        ],
        "explain": "Coffee comes from Ethiopia: \"ቡና\" (buna) is drunk morning, noon and evening.",
        "explainFr": "Le café vient d'Éthiopie : « ቡና » (buna) se boit matin, midi et soir."
      },
      {
        "id": "am-s1b6-q3",
        "type": "multiple-choice",
        "question": "What does \"ዛሬ\" mean?",
        "questionFr": "Que veut dire « ዛሬ » ?",
        "correctAnswer": "Today",
        "options": [
          "Today",
          "See you tomorrow",
          "Tomorrow",
          "Basket"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Aujourd'hui",
          "À demain",
          "Demain",
          "Panier"
        ],
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-s1b6-q4",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is morning: switch off the light.",
        "explainFr": "C'est le matin : éteignez la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "ጠዋት ነው። መብራቱን ያጥፉ።"
        }
      },
      {
        "id": "am-s1b6-q5",
        "type": "multiple-choice",
        "question": "What does \"ደህና እደሩ\" mean?",
        "questionFr": "Que veut dire « ደህና እደሩ » ?",
        "correctAnswer": "Good night",
        "options": [
          "Good night",
          "You too (polite)",
          "It is dark",
          "I am tired"
        ],
        "correctAnswerFr": "Bonne nuit",
        "optionsFr": [
          "Bonne nuit",
          "Vous aussi",
          "Il fait sombre",
          "Je suis fatigué"
        ],
        "explain": "\"Spend the night well\": said when someone goes to bed.",
        "explainFr": "« Passez une bonne nuit » : au coucher."
      },
      {
        "id": "am-s1b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Amharic?",
        "questionFr": "Comment dit-on « Oui » en amharique ?",
        "correctAnswer": "አዎ",
        "options": [
          "በጣም ጥሩ",
          "ቡና",
          "ጠዋት",
          "አዎ"
        ],
        "explain": "\"አዎ\" = Yes.",
        "explainFr": "« አዎ » = Oui."
      },
      {
        "id": "am-s1b6-q7",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ውሃ ያምጡ። »",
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
          "line": "ውሃ ያምጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1b6-q8",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Amharic",
        "questionFr": "Écris « Demain » en amharique",
        "correctAnswer": "ነገ",
        "explain": "\"ነገ\" = Tomorrow.",
        "explainFr": "« ነገ » = Demain."
      },
      {
        "id": "am-s1b6-q9",
        "type": "multiple-choice",
        "question": "What does \"ቀን\" mean?",
        "questionFr": "Que veut dire « ቀን » ?",
        "correctAnswer": "Day, daytime",
        "options": [
          "It is hot",
          "Good afternoon (how was your day?)",
          "Day, daytime",
          "Come here (polite)"
        ],
        "correctAnswerFr": "Jour, journée",
        "optionsFr": [
          "Il fait chaud",
          "Bon après-midi (comment était la journée ?)",
          "Jour, journée",
          "Venez ici"
        ],
        "explain": "\"ቀን\" = Day, daytime.",
        "explainFr": "« ቀን » = Jour, journée."
      },
      {
        "id": "am-s1b6-q10",
        "type": "multiple-choice",
        "question": "1 pm: Meron comes by.",
        "questionFr": "13 h : Meron passe.",
        "correctAnswer": "እንደምን ዋሉ",
        "options": [
          "እንደምን አደሩ",
          "እንደምን ዋሉ",
          "እንደምን አመሹ",
          "ደህና እደሩ"
        ],
        "talk": {
          "who": "ada",
          "line": "እንደምን ዋሉ?",
          "wave": true
        }
      },
      {
        "id": "am-s1b6-q11",
        "type": "type-answer",
        "question": "Type \"Night\" in Amharic",
        "questionFr": "Écris « La nuit » en amharique",
        "correctAnswer": "ሌሊት",
        "explain": "\"ሌሊት\" = Night.",
        "explainFr": "« ሌሊት » = La nuit."
      },
      {
        "id": "am-s1b6-q12",
        "type": "type-answer",
        "question": "Type \"Good afternoon (how was your day?)\" in Amharic",
        "questionFr": "Écris « Bon après-midi (comment était la journée ?) » en amharique",
        "correctAnswer": "እንደምን ዋሉ",
        "explain": "\"How did you spend the day?\": the afternoon greeting.",
        "explainFr": "« Comment avez-vous passé la journée ? » : la salutation de l'après-midi."
      },
      {
        "id": "am-s1b6-q13",
        "type": "multiple-choice",
        "question": "6 pm: Gash Tesfaye walks past.",
        "questionFr": "18 h : Gash Tesfaye passe.",
        "correctAnswer": "እንደምን አመሹ",
        "options": [
          "እንደምን አደሩ",
          "እንደምን ዋሉ",
          "እንደምን አመሹ",
          "ደህና እደሩ"
        ]
      },
      {
        "id": "am-s1b6-q14",
        "type": "type-answer",
        "question": "Type \"Yesterday\" in Amharic",
        "questionFr": "Écris « Hier » en amharique",
        "correctAnswer": "ትናንት",
        "explain": "\"ትናንት\" = Yesterday.",
        "explainFr": "« ትናንት » = Hier."
      },
      {
        "id": "am-s1b6-q15",
        "type": "type-answer",
        "question": "Type \"Evening\" in Amharic",
        "questionFr": "Écris « Le soir » en amharique",
        "correctAnswer": "ማታ",
        "explain": "\"ማታ\" = Evening.",
        "explainFr": "« ማታ » = Le soir."
      },
      {
        "id": "am-s1b6-q16",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explainFr": "Il fait sombre : allumez la lumière.",
        "scene": {
          "start": {
            "door": "closed",
            "lamp": "off"
          },
          "line": "ጨለማ ነው። መብራቱን ያብሩ።"
        }
      },
      {
        "id": "am-s1b6-q17",
        "type": "multiple-choice",
        "question": "What does \"ጨለማ ነው\" mean?",
        "questionFr": "Que veut dire « ጨለማ ነው » ?",
        "correctAnswer": "It is dark",
        "options": [
          "Good night",
          "It is dark",
          "Night",
          "Evening"
        ],
        "correctAnswerFr": "Il fait sombre",
        "optionsFr": [
          "Bonne nuit",
          "Il fait sombre",
          "La nuit",
          "Le soir"
        ],
        "explain": "\"ጨለማ ነው\" = It is dark.",
        "explainFr": "« ጨለማ ነው » = Il fait sombre."
      },
      {
        "id": "am-s1b6-q18",
        "type": "multiple-choice",
        "question": "What does \"ያርፉ\" mean?",
        "questionFr": "Que veut dire « ያርፉ » ?",
        "correctAnswer": "Rest (polite)",
        "options": [
          "Bring water (polite)",
          "Rest (polite)",
          "Come here (polite)",
          "Day, daytime"
        ],
        "correctAnswerFr": "Reposez-vous",
        "optionsFr": [
          "Apportez de l'eau",
          "Reposez-vous",
          "Venez ici",
          "Jour, journée"
        ],
        "explain": "\"ያርፉ\" = Rest (polite).",
        "explainFr": "« ያርፉ » = Reposez-vous."
      },
      {
        "id": "am-s1b6-q19",
        "type": "multiple-choice",
        "question": "Night. Meron says \"ደህና እደሩ!\" What do you answer?",
        "questionFr": "La nuit. Meron dit « ደህና እደሩ ! » Que réponds-tu ?",
        "correctAnswer": "እርስዎም",
        "options": [
          "እርስዎም",
          "እንደምን አደሩ",
          "እንደምን ዋሉ",
          "ይቅርታ"
        ],
        "talk": {
          "who": "ada",
          "line": "ደህና እደሩ!",
          "wave": true
        }
      },
      {
        "id": "am-s1b6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Good night\" in Amharic?",
        "questionFr": "Comment dit-on « Bonne nuit » en amharique ?",
        "correctAnswer": "ደህና እደሩ",
        "options": [
          "ደክሞኛል",
          "ደህና እደሩ",
          "ማታ",
          "ሌሊት"
        ],
        "explain": "\"Spend the night well\": said when someone goes to bed.",
        "explainFr": "« Passez une bonne nuit » : au coucher."
      }
    ]
  },
  {
    "id": "am-s1b-7",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The greetings test",
    "titleFr": "L'épreuve des salutations",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1b7-q1",
        "type": "multiple-choice",
        "question": "The greetings test. Gash Tesfaye says \"እንደምን አደሩ?\" What is the best answer?",
        "questionFr": "L'épreuve des salutations. Gash Tesfaye dit « እንደምን አደሩ ? » Quelle est la meilleure réponse ?",
        "correctAnswer": "እግዚአብሔር ይመስገን፣ ጋሽ",
        "options": [
          "እግዚአብሔር ይመስገን፣ ጋሽ",
          "ቻው",
          "ደህና እደሩ",
          "አይ"
        ],
        "explain": "He is an elder, so add \"ጋሽ\" (sir). \"ቻው\" (bye) is only for friends.",
        "explainFr": "C'est un ancien, alors ajoute « ጋሽ » (monsieur). « ቻው » (salut) est seulement pour les amis.",
        "talk": {
          "who": "elder",
          "line": "እንደምን አደሩ?",
          "wave": true,
          "reply": "በጣም ጥሩ!"
        }
      },
      {
        "id": "am-s1b7-m1",
        "type": "multiple-choice",
        "question": "6 pm. You meet Meron at the well. What do you say?",
        "questionFr": "18 h. Tu croises Meron au puits. Que dis-tu ?",
        "correctAnswer": "እንደምን አመሹ",
        "options": [
          "እንደምን አደሩ",
          "እንደምን ዋሉ",
          "እንደምን አመሹ",
          "ደህና እደሩ"
        ],
        "explain": "Evening: እንደምን አመሹ (how did you spend the evening?). At bedtime: ደህና እደሩ.",
        "explainFr": "Le soir : እንደምን አመሹ. Au coucher : ደህና እደሩ."
      },
      {
        "id": "am-s1b7-m2",
        "type": "multiple-choice",
        "question": "What does \"ያርፉ\" mean?",
        "questionFr": "Que veut dire « ያርፉ » ?",
        "correctAnswer": "Rest (polite)",
        "options": [
          "Bring water (polite)",
          "Rest (polite)",
          "Come here (polite)",
          "Day, daytime"
        ],
        "correctAnswerFr": "Reposez-vous",
        "optionsFr": [
          "Apportez de l'eau",
          "Reposez-vous",
          "Venez ici",
          "Jour, journée"
        ],
        "explain": "\"ያርፉ\" = Rest (polite).",
        "explainFr": "« ያርፉ » = Reposez-vous."
      },
      {
        "id": "am-s1b7-m3",
        "type": "multiple-choice",
        "question": "What does \"በጣም ጥሩ\" mean?",
        "questionFr": "Que veut dire « በጣም ጥሩ » ?",
        "correctAnswer": "Very good",
        "options": [
          "Very good",
          "Morning",
          "Coffee",
          "Good morning (how was your night?)"
        ],
        "correctAnswerFr": "Très bien",
        "optionsFr": [
          "Très bien",
          "Le matin",
          "Café",
          "Bonjour (comment était la nuit ?)"
        ],
        "explain": "\"በጣም\" = very, \"ጥሩ\" = good.",
        "explainFr": "« በጣም » = très, « ጥሩ » = bon."
      },
      {
        "id": "am-s1b7-m4",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ውሃ ያምጡ። »",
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
          "line": "ውሃ ያምጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1b7-m5",
        "type": "multiple-choice",
        "question": "What does \"ጠዋት\" mean?",
        "questionFr": "Que veut dire « ጠዋት » ?",
        "correctAnswer": "Morning",
        "options": [
          "Coffee",
          "Morning",
          "No",
          "Very good"
        ],
        "correctAnswerFr": "Le matin",
        "optionsFr": [
          "Café",
          "Le matin",
          "Non",
          "Très bien"
        ],
        "explain": "\"ጠዋት\" = Morning.",
        "explainFr": "« ጠዋት » = Le matin."
      },
      {
        "id": "am-s1b7-m6",
        "type": "multiple-choice",
        "question": "What does \"ዛሬ\" mean?",
        "questionFr": "Que veut dire « ዛሬ » ?",
        "correctAnswer": "Today",
        "options": [
          "Today",
          "See you tomorrow",
          "Tomorrow",
          "Basket"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Aujourd'hui",
          "À demain",
          "Demain",
          "Panier"
        ],
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-s1b7-m7",
        "type": "multiple-choice",
        "question": "What does \"ሌሊት\" mean?",
        "questionFr": "Que veut dire « ሌሊት » ?",
        "correctAnswer": "Night",
        "options": [
          "It is dark",
          "Evening",
          "Night",
          "I am tired"
        ],
        "correctAnswerFr": "La nuit",
        "optionsFr": [
          "Il fait sombre",
          "Le soir",
          "La nuit",
          "Je suis fatigué"
        ],
        "explain": "\"ሌሊት\" = Night.",
        "explainFr": "« ሌሊት » = La nuit."
      },
      {
        "id": "am-s1b7-m8",
        "type": "multiple-choice",
        "question": "What does \"ትናንት\" mean?",
        "questionFr": "Que veut dire « ትናንት » ?",
        "correctAnswer": "Yesterday",
        "options": [
          "See you tomorrow",
          "Tomorrow",
          "Basket",
          "Yesterday"
        ],
        "correctAnswerFr": "Hier",
        "optionsFr": [
          "À demain",
          "Demain",
          "Panier",
          "Hier"
        ],
        "explain": "\"ትናንት\" = Yesterday.",
        "explainFr": "« ትናንት » = Hier."
      },
      {
        "id": "am-s1b7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Day, daytime\" in Amharic?",
        "questionFr": "Comment dit-on « Jour, journée » en amharique ?",
        "correctAnswer": "ቀን",
        "options": [
          "ቀን",
          "ሞቃት ነው",
          "እንደምን ዋሉ?",
          "ወደዚህ ይምጡ"
        ],
        "explain": "\"ቀን\" = Day, daytime.",
        "explainFr": "« ቀን » = Jour, journée."
      },
      {
        "id": "am-s1b7-m10",
        "type": "type-answer",
        "question": "Type \"Tomorrow\" in Amharic",
        "questionFr": "Écris « Demain » en amharique",
        "correctAnswer": "ነገ",
        "explain": "\"ነገ\" = Tomorrow.",
        "explainFr": "« ነገ » = Demain."
      },
      {
        "id": "am-s1b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Good afternoon (how was your day?)\" in Amharic?",
        "questionFr": "Comment dit-on « Bon après-midi (comment était la journée ?) » en amharique ?",
        "correctAnswer": "እንደምን ዋሉ?",
        "options": [
          "ወደዚህ ይምጡ",
          "ያርፉ",
          "እንደምን ዋሉ?",
          "ቀን"
        ],
        "explain": "\"How did you spend the day?\": the afternoon greeting.",
        "explainFr": "« Comment avez-vous passé la journée ? » : la salutation de l'après-midi."
      },
      {
        "id": "am-s1b7-m12",
        "type": "type-answer",
        "question": "Type \"Good morning (how was your night?)\" in Amharic",
        "questionFr": "Écris « Bonjour (comment était la nuit ?) » en amharique",
        "correctAnswer": "እንደምን አደሩ",
        "explain": "\"How did you spend the night?\": the morning greeting, polite, to anyone.",
        "explainFr": "« Comment avez-vous passé la nuit ? » : le bonjour du matin, poli, pour tous."
      },
      {
        "id": "am-s1b7-m13",
        "type": "multiple-choice",
        "question": "What does \"ወደዚህ ይምጡ\" mean?",
        "questionFr": "Que veut dire « ወደዚህ ይምጡ » ?",
        "correctAnswer": "Come here (polite)",
        "options": [
          "Bring water (polite)",
          "It is hot",
          "Come here (polite)",
          "Good afternoon (how was your day?)"
        ],
        "correctAnswerFr": "Venez ici",
        "optionsFr": [
          "Apportez de l'eau",
          "Il fait chaud",
          "Venez ici",
          "Bon après-midi (comment était la journée ?)"
        ],
        "explain": "\"ወደዚህ\" = to here, \"ይምጡ\" = come (polite).",
        "explainFr": "« ወደዚህ » = par ici, « ይምጡ » = venez."
      },
      {
        "id": "am-s1b7-m14",
        "type": "type-answer",
        "question": "Type \"Evening\" in Amharic",
        "questionFr": "Écris « Le soir » en amharique",
        "correctAnswer": "ማታ",
        "explain": "\"ማታ\" = Evening.",
        "explainFr": "« ማታ » = Le soir."
      },
      {
        "id": "am-s1b7-m15",
        "type": "type-answer",
        "question": "Type \"Good night\" in Amharic",
        "questionFr": "Écris « Bonne nuit » en amharique",
        "correctAnswer": "ደህና እደሩ",
        "explain": "\"Spend the night well\": said when someone goes to bed.",
        "explainFr": "« Passez une bonne nuit » : au coucher."
      },
      {
        "id": "am-s1b7-m16",
        "type": "multiple-choice",
        "question": "Meron asks you to do something. Tap it in her room.",
        "questionFr": "Meron te demande quelque chose. Touche-le dans sa chambre.",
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
        "explain": "It is morning: switch off the light.",
        "explainFr": "C'est le matin : éteignez la lumière.",
        "scene": {
          "start": {
            "door": "open",
            "lamp": "on"
          },
          "line": "ጠዋት ነው። መብራቱን ያጥፉ።"
        }
      },
      {
        "id": "am-s1b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Yes\" in Amharic?",
        "questionFr": "Comment dit-on « Oui » en amharique ?",
        "correctAnswer": "አዎ",
        "options": [
          "በጣም ጥሩ",
          "ቡና",
          "ጠዋት",
          "አዎ"
        ],
        "explain": "\"አዎ\" = Yes.",
        "explainFr": "« አዎ » = Oui."
      },
      {
        "id": "am-s1b7-m18",
        "type": "type-answer",
        "question": "Type \"Today\" in Amharic",
        "questionFr": "Écris « Aujourd'hui » en amharique",
        "correctAnswer": "ዛሬ",
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-s1b7-q20",
        "type": "multiple-choice",
        "question": "The grandfather nods: \"በደንብ ሰላምታ ያቀርባሉ!\" What does he say?",
        "questionFr": "Le grand-père hoche la tête : « በደንብ ሰላምታ ያቀርባሉ ! » Que dit-il ?",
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
        "explain": "\"በደንብ\" = well, \"ሰላምታ\" = greeting, \"ያቀርባሉ\" = you offer (polite): you greet well.",
        "explainFr": "« በደንብ » = bien, « ሰላምታ » = salutation, « ያቀርባሉ » = vous présentez : vous saluez bien.",
        "talk": {
          "who": "elder",
          "line": "በደንብ ሰላምታ ያቀርባሉ!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "am-s1c-1",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "ሰላም and ጤና ይስጥልኝ: everyday and polite",
    "titleFr": "ሰላም et ጤና ይስጥልኝ : familier et poli",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1c1-q1",
        "type": "multiple-choice",
        "question": "Dawit, your friend, calls out to you. What is he asking?",
        "questionFr": "Dawit, ton ami, te lance un mot. Que demande-t-il ?",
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
          "line": "ጓደኛዬ፣ ሰላም ነው?",
          "wave": true,
          "reply": "ሰላም ነው!"
        }
      },
      {
        "id": "am-s1c1-q2",
        "type": "multiple-choice",
        "question": "What does \"ጓደኛ\" mean?",
        "questionFr": "Que veut dire « ጓደኛ » ?",
        "correctAnswer": "Friend",
        "options": [
          "Friend",
          "Sit down (polite)",
          "You (to a boy or man)",
          "Child"
        ],
        "correctAnswerFr": "Ami",
        "optionsFr": [
          "Ami",
          "Asseyez-vous",
          "Tu (à un garçon)",
          "Enfant"
        ],
        "explain": "\"ጓደኛ\" = Friend.",
        "explainFr": "« ጓደኛ » = Ami."
      },
      {
        "id": "am-s1c1-q3",
        "type": "multiple-choice",
        "question": "What does \"ልጅ\" mean?",
        "questionFr": "Que veut dire « ልጅ » ?",
        "correctAnswer": "Child",
        "options": [
          "Friend",
          "Sit down (polite)",
          "Child",
          "You (polite)"
        ],
        "correctAnswerFr": "Enfant",
        "optionsFr": [
          "Ami",
          "Asseyez-vous",
          "Enfant",
          "Vous (poli)"
        ],
        "explain": "\"ልጅ\" = Child.",
        "explainFr": "« ልጅ » = Enfant."
      },
      {
        "id": "am-s1c1-q4",
        "type": "multiple-choice",
        "question": "How do you greet the grandfather politely?",
        "questionFr": "Comment salues-tu poliment le grand-père ?",
        "correctAnswer": "ጤና ይስጥልኝ፣ ጋሽ",
        "options": [
          "ጤና ይስጥልኝ፣ ጋሽ",
          "ሰላም ጓደኛዬ",
          "ቻው",
          "እርስዎም"
        ],
        "explain": "With an elder use the polite hello and a title: ጋሽ (an older man), እትዬ (an older woman). \"ቻው\" and \"ጓደኛዬ\" (my friend) are for friends.",
        "explainFr": "Avec un ancien, utilise le bonjour poli et un titre : ጋሽ (un homme âgé), እትዬ (une femme âgée). « ቻው » et « ጓደኛዬ » (mon ami) sont pour les amis."
      },
      {
        "id": "am-s1c1-q5",
        "type": "multiple-choice",
        "question": "What does \"እርስዎ\" mean?",
        "questionFr": "Que veut dire « እርስዎ » ?",
        "correctAnswer": "You (polite)",
        "options": [
          "You (to a boy or man)",
          "Child",
          "Sit down (polite)",
          "You (polite)"
        ],
        "correctAnswerFr": "Vous (poli)",
        "optionsFr": [
          "Tu (à un garçon)",
          "Enfant",
          "Asseyez-vous",
          "Vous (poli)"
        ],
        "explain": "Ethiopians say \"you\" three ways: አንተ to a boy, አንቺ to a girl, እርስዎ to show respect. The polite one fits anyone.",
        "explainFr": "On dit « tu » de trois façons : አንተ à un garçon, አንቺ à une fille, እርስዎ par respect. La forme polie convient à tous."
      },
      {
        "id": "am-s1c1-q6",
        "type": "multiple-choice",
        "question": "What does \"አንተ\" mean?",
        "questionFr": "Que veut dire « አንተ » ?",
        "correctAnswer": "You (to a boy or man)",
        "options": [
          "Sit down (polite)",
          "You (polite)",
          "You (to a boy or man)",
          "Child"
        ],
        "correctAnswerFr": "Tu (à un garçon)",
        "optionsFr": [
          "Asseyez-vous",
          "Vous (poli)",
          "Tu (à un garçon)",
          "Enfant"
        ],
        "explain": "Ethiopians say \"you\" three ways: አንተ to a boy, አንቺ to a girl, እርስዎ to show respect. The polite one fits anyone.",
        "explainFr": "On dit « tu » de trois façons : አንተ à un garçon, አንቺ à une fille, እርስዎ par respect. La forme polie convient à tous."
      },
      {
        "id": "am-s1c1-q7",
        "type": "multiple-choice",
        "question": "What does \"እንኳን ደህና መጡ\" mean?",
        "questionFr": "Que veut dire « እንኳን ደህና መጡ » ?",
        "correctAnswer": "Welcome",
        "options": [
          "Child",
          "You (polite)",
          "Sit down (polite)",
          "Welcome"
        ],
        "correctAnswerFr": "Bienvenue",
        "optionsFr": [
          "Enfant",
          "Vous (poli)",
          "Asseyez-vous",
          "Bienvenue"
        ],
        "explain": "\"እንኳን ደህና መጡ\" = good that you came safely: welcome.",
        "explainFr": "« እንኳን ደህና መጡ » = heureux que vous soyez bien arrivé : bienvenue."
      },
      {
        "id": "am-s1c1-q8",
        "type": "multiple-choice",
        "question": "Meron calls Dawit \"አንተ\". Why not \"እርስዎ\"?",
        "questionFr": "Meron appelle Dawit « አንተ ». Pourquoi pas « እርስዎ » ?",
        "correctAnswer": "He is a boy her age",
        "options": [
          "He is a boy her age",
          "He is an old man",
          "He is a stranger",
          "He is a teacher"
        ],
        "correctAnswerFr": "Il a son âge",
        "optionsFr": [
          "Il a son âge",
          "C'est un vieil homme",
          "C'est un inconnu",
          "C'est un professeur"
        ],
        "explain": "Ethiopians say \"you\" three ways: አንተ to a boy, አንቺ to a girl, እርስዎ to show respect. The polite one fits anyone.",
        "explainFr": "On dit « tu » de trois façons : አንተ à un garçon, አንቺ à une fille, እርስዎ par respect. La forme polie convient à tous."
      },
      {
        "id": "am-s1c1-q9",
        "type": "multiple-choice",
        "question": "What does \"ይቀመጡ\" mean?",
        "questionFr": "Que veut dire « ይቀመጡ » ?",
        "correctAnswer": "Sit down (polite)",
        "options": [
          "Child",
          "You (to a boy or man)",
          "Sit down (polite)",
          "Welcome"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Enfant",
          "Tu (à un garçon)",
          "Asseyez-vous",
          "Bienvenue"
        ],
        "explain": "\"ይቀመጡ\" = Sit down (polite).",
        "explainFr": "« ይቀመጡ » = Asseyez-vous."
      },
      {
        "id": "am-s1c1-q10",
        "type": "type-answer",
        "question": "Type \"You (polite)\" in Amharic",
        "questionFr": "Écris « Vous (poli) » en amharique",
        "correctAnswer": "እርስዎ",
        "explain": "Ethiopians say \"you\" three ways: አንተ to a boy, አንቺ to a girl, እርስዎ to show respect. The polite one fits anyone.",
        "explainFr": "On dit « tu » de trois façons : አንተ à un garçon, አንቺ à une fille, እርስዎ par respect. La forme polie convient à tous."
      },
      {
        "id": "am-s1c1-q11",
        "type": "type-answer",
        "question": "Type \"Child\" in Amharic",
        "questionFr": "Écris « Enfant » en amharique",
        "correctAnswer": "ልጅ",
        "explain": "\"ልጅ\" = Child.",
        "explainFr": "« ልጅ » = Enfant."
      },
      {
        "id": "am-s1c1-q12",
        "type": "type-answer",
        "question": "Gash Tesfaye asks \"ሰላም ነው?\" Answer: I am fine.",
        "questionFr": "Gash Tesfaye demande « ሰላም ነው ? » Réponds : je vais bien.",
        "correctAnswer": "ደህና ነኝ",
        "talk": {
          "who": "elder",
          "line": "ሰላም ነው?"
        }
      },
      {
        "id": "am-s1c1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Friend\" in Amharic?",
        "questionFr": "Comment dit-on « Ami » en amharique ?",
        "correctAnswer": "ጓደኛ",
        "options": [
          "እንኳን ደህና መጡ",
          "እርስዎ",
          "አንተ",
          "ጓደኛ"
        ],
        "explain": "\"ጓደኛ\" = Friend.",
        "explainFr": "« ጓደኛ » = Ami."
      },
      {
        "id": "am-s1c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Child\" in Amharic?",
        "questionFr": "Comment dit-on « Enfant » en amharique ?",
        "correctAnswer": "ልጅ",
        "options": [
          "ጓደኛ",
          "ልጅ",
          "እርስዎ",
          "አንተ"
        ],
        "explain": "\"ልጅ\" = Child.",
        "explainFr": "« ልጅ » = Enfant."
      },
      {
        "id": "am-s1c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"You (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Vous (poli) » en amharique ?",
        "correctAnswer": "እርስዎ",
        "options": [
          "ይቀመጡ",
          "አንተ",
          "እርስዎ",
          "ጓደኛ"
        ],
        "explain": "Ethiopians say \"you\" three ways: አንተ to a boy, አንቺ to a girl, እርስዎ to show respect. The polite one fits anyone.",
        "explainFr": "On dit « tu » de trois façons : አንተ à un garçon, አንቺ à une fille, እርስዎ par respect. La forme polie convient à tous."
      },
      {
        "id": "am-s1c1-q16",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እንኳን ደህና መጡ። ይቀመጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እንኳን ደህና መጡ። ይቀመጡ። »",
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
        "explain": "The grandfather welcomes you and says \"ይቀመጡ\" = sit down.",
        "explainFr": "Le grand-père t'accueille et dit « ይቀመጡ » = asseyez-vous.",
        "act": {
          "scene": "obi",
          "line": "እንኳን ደህና መጡ። ይቀመጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1c1-q17",
        "type": "type-answer",
        "question": "Type \"Friend\" in Amharic",
        "questionFr": "Écris « Ami » en amharique",
        "correctAnswer": "ጓደኛ",
        "explain": "\"ጓደኛ\" = Friend.",
        "explainFr": "« ጓደኛ » = Ami."
      },
      {
        "id": "am-s1c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Asseyez-vous » en amharique ?",
        "correctAnswer": "ይቀመጡ",
        "options": [
          "እንኳን ደህና መጡ",
          "እርስዎ",
          "ልጅ",
          "ይቀመጡ"
        ],
        "explain": "\"ይቀመጡ\" = Sit down (polite).",
        "explainFr": "« ይቀመጡ » = Asseyez-vous."
      },
      {
        "id": "am-s1c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"You (to a boy or man)\" in Amharic?",
        "questionFr": "Comment dit-on « Tu (à un garçon) » en amharique ?",
        "correctAnswer": "አንተ",
        "options": [
          "ይቀመጡ",
          "አንተ",
          "እርስዎ",
          "ጓደኛ"
        ],
        "explain": "Ethiopians say \"you\" three ways: አንተ to a boy, አንቺ to a girl, እርስዎ to show respect. The polite one fits anyone.",
        "explainFr": "On dit « tu » de trois façons : አንተ à un garçon, አንቺ à une fille, እርስዎ par respect. La forme polie convient à tous."
      },
      {
        "id": "am-s1c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Amharic?",
        "questionFr": "Comment dit-on « Bienvenue » en amharique ?",
        "correctAnswer": "እንኳን ደህና መጡ",
        "options": [
          "እንኳን ደህና መጡ",
          "አንተ",
          "ይቀመጡ",
          "ጓደኛ"
        ],
        "explain": "\"እንኳን ደህና መጡ\" = good that you came safely: welcome.",
        "explainFr": "« እንኳን ደህና መጡ » = heureux que vous soyez bien arrivé : bienvenue."
      }
    ]
  },
  {
    "id": "am-s1c-2",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "ጋሽ, እትዬ, አያት: greeting elders",
    "titleFr": "ጋሽ, እትዬ, አያት : saluer les anciens",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1c2-q1",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"ጤና ይስጥልኝ!\" What do you answer?",
        "questionFr": "Une femme âgée te salue : « ጤና ይስጥልኝ ! » Que réponds-tu ?",
        "correctAnswer": "ጤና ይስጥልኝ፣ እትዬ",
        "options": [
          "ጤና ይስጥልኝ፣ እትዬ",
          "ሰላም ጓደኛዬ",
          "ጤና ይስጥልኝ፣ ጋሽ",
          "አመሰግናለሁ"
        ],
        "explain": "Greet back the same way and call an older woman \"እትዬ\". An older man is \"ጋሽ\".",
        "explainFr": "Réponds de la même façon et appelle une femme âgée « እትዬ ». Un homme âgé est « ጋሽ »."
      },
      {
        "id": "am-s1c2-q2",
        "type": "multiple-choice",
        "question": "What does \"አባት\" mean?",
        "questionFr": "Que veut dire « አባት » ?",
        "correctAnswer": "Father",
        "options": [
          "Aunt",
          "Madam (an older woman)",
          "Father",
          "Mother"
        ],
        "correctAnswerFr": "Père",
        "optionsFr": [
          "Tante",
          "Madame (une femme âgée)",
          "Père",
          "Mère"
        ],
        "explain": "\"አባት\" = Father.",
        "explainFr": "« አባት » = Père."
      },
      {
        "id": "am-s1c2-q3",
        "type": "multiple-choice",
        "question": "What does \"እናት\" mean?",
        "questionFr": "Que veut dire « እናት » ?",
        "correctAnswer": "Mother",
        "options": [
          "Uncle",
          "Madam (an older woman)",
          "Grandparent",
          "Mother"
        ],
        "correctAnswerFr": "Mère",
        "optionsFr": [
          "Oncle",
          "Madame (une femme âgée)",
          "Grand-parent",
          "Mère"
        ],
        "explain": "\"እናት\" = Mother.",
        "explainFr": "« እናት » = Mère."
      },
      {
        "id": "am-s1c2-q4",
        "type": "multiple-choice",
        "question": "Dawit's father greets you: \"እንደምን ዋሉ?\" What do you answer?",
        "questionFr": "Le père de Dawit te salue : « እንደምን ዋሉ ? » Que réponds-tu ?",
        "correctAnswer": "እግዚአብሔር ይመስገን፣ ጋሽ",
        "options": [
          "እግዚአብሔር ይመስገን፣ ጋሽ",
          "እግዚአብሔር ይመስገን፣ እትዬ",
          "ሰላም ጓደኛዬ",
          "ደህና እደሩ"
        ]
      },
      {
        "id": "am-s1c2-q5",
        "type": "multiple-choice",
        "question": "What does \"አያት\" mean?",
        "questionFr": "Que veut dire « አያት » ?",
        "correctAnswer": "Grandparent",
        "options": [
          "Grandparent",
          "Sir (an older man)",
          "Aunt",
          "Madam (an older woman)"
        ],
        "correctAnswerFr": "Grand-parent",
        "optionsFr": [
          "Grand-parent",
          "Monsieur (un homme âgé)",
          "Tante",
          "Madame (une femme âgée)"
        ],
        "explain": "\"አያት\" = grandfather or grandmother.",
        "explainFr": "« አያት » = grand-père ou grand-mère."
      },
      {
        "id": "am-s1c2-q6",
        "type": "multiple-choice",
        "question": "What does \"ጋሽ\" mean?",
        "questionFr": "Que veut dire « ጋሽ » ?",
        "correctAnswer": "Sir (an older man)",
        "options": [
          "Mother",
          "Grandparent",
          "Sir (an older man)",
          "Uncle"
        ],
        "correctAnswerFr": "Monsieur (un homme âgé)",
        "optionsFr": [
          "Mère",
          "Grand-parent",
          "Monsieur (un homme âgé)",
          "Oncle"
        ],
        "explain": "\"ጋሽ\" goes before the name of an older man: ጋሽ ተስፋዬ.",
        "explainFr": "« ጋሽ » se met devant le nom d'un homme âgé : ጋሽ ተስፋዬ."
      },
      {
        "id": "am-s1c2-q7",
        "type": "multiple-choice",
        "question": "What does \"እትዬ\" mean?",
        "questionFr": "Que veut dire « እትዬ » ?",
        "correctAnswer": "Madam (an older woman)",
        "options": [
          "Aunt",
          "Father",
          "Sir (an older man)",
          "Madam (an older woman)"
        ],
        "correctAnswerFr": "Madame (une femme âgée)",
        "optionsFr": [
          "Tante",
          "Père",
          "Monsieur (un homme âgé)",
          "Madame (une femme âgée)"
        ],
        "explain": "\"እትዬ\" goes before the name of an older woman.",
        "explainFr": "« እትዬ » se met devant le nom d'une femme âgée."
      },
      {
        "id": "am-s1c2-q8",
        "type": "multiple-choice",
        "question": "Gash Tesfaye greets you. What do you answer?",
        "questionFr": "Gash Tesfaye te salue. Que réponds-tu ?",
        "correctAnswer": "ደህና ነኝ፣ ጋሽ",
        "options": [
          "ደህና ነኝ፣ ጋሽ",
          "ደህና ነኝ፣ ጓደኛዬ",
          "እርስዎም",
          "ይቅርታ"
        ],
        "talk": {
          "who": "elder",
          "line": "እንደምን አመሹ? ሰላም ነው?",
          "wave": true,
          "reply": "በጣም ጥሩ!"
        }
      },
      {
        "id": "am-s1c2-q9",
        "type": "multiple-choice",
        "question": "What does \"አጎት\" mean?",
        "questionFr": "Que veut dire « አጎት » ?",
        "correctAnswer": "Uncle",
        "options": [
          "Father",
          "Mother",
          "Grandparent",
          "Uncle"
        ],
        "correctAnswerFr": "Oncle",
        "optionsFr": [
          "Père",
          "Mère",
          "Grand-parent",
          "Oncle"
        ],
        "explain": "\"አጎት\" = Uncle.",
        "explainFr": "« አጎት » = Oncle."
      },
      {
        "id": "am-s1c2-q10",
        "type": "multiple-choice",
        "question": "What does \"አክስት\" mean?",
        "questionFr": "Que veut dire « አክስት » ?",
        "correctAnswer": "Aunt",
        "options": [
          "Sir (an older man)",
          "Madam (an older woman)",
          "Aunt",
          "Mother"
        ],
        "correctAnswerFr": "Tante",
        "optionsFr": [
          "Monsieur (un homme âgé)",
          "Madame (une femme âgée)",
          "Tante",
          "Mère"
        ],
        "explain": "\"አክስት\" = Aunt.",
        "explainFr": "« አክስት » = Tante."
      },
      {
        "id": "am-s1c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Grandparent\" in Amharic?",
        "questionFr": "Comment dit-on « Grand-parent » en amharique ?",
        "correctAnswer": "አያት",
        "options": [
          "እትዬ",
          "እናት",
          "አያት",
          "አባት"
        ],
        "explain": "\"አያት\" = grandfather or grandmother.",
        "explainFr": "« አያት » = grand-père ou grand-mère."
      },
      {
        "id": "am-s1c2-q12",
        "type": "multiple-choice",
        "question": "You are sitting and your grandmother walks in. What do you do?",
        "questionFr": "Tu es assis et ta grand-mère entre. Que fais-tu ?",
        "correctAnswer": "Stand up, bow a little and greet first",
        "options": [
          "Stand up, bow a little and greet first",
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
        "explain": "The younger person stands up for an elder, bows a little and greets first: \"ጤና ይስጥልኝ\".",
        "explainFr": "Le plus jeune se lève pour un ancien, s'incline un peu et salue en premier : « ጤና ይስጥልኝ »."
      },
      {
        "id": "am-s1c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Mother\" in Amharic?",
        "questionFr": "Comment dit-on « Mère » en amharique ?",
        "correctAnswer": "እናት",
        "options": [
          "እትዬ",
          "አክስት",
          "አያት",
          "እናት"
        ],
        "explain": "\"እናት\" = Mother.",
        "explainFr": "« እናት » = Mère."
      },
      {
        "id": "am-s1c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Madam (an older woman)\" in Amharic?",
        "questionFr": "Comment dit-on « Madame (une femme âgée) » en amharique ?",
        "correctAnswer": "እትዬ",
        "options": [
          "ጋሽ",
          "እትዬ",
          "እናት",
          "አጎት"
        ],
        "explain": "\"እትዬ\" goes before the name of an older woman.",
        "explainFr": "« እትዬ » se met devant le nom d'une femme âgée."
      },
      {
        "id": "am-s1c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Aunt\" in Amharic?",
        "questionFr": "Comment dit-on « Tante » en amharique ?",
        "correctAnswer": "አክስት",
        "options": [
          "እትዬ",
          "እናት",
          "ጋሽ",
          "አክስት"
        ],
        "explain": "\"አክስት\" = Aunt.",
        "explainFr": "« አክስት » = Tante."
      },
      {
        "id": "am-s1c2-q16",
        "type": "multiple-choice",
        "question": "You hand Gash Tesfaye a cup of coffee. How do you give it?",
        "questionFr": "Tu tends une tasse de café à Gash Tesfaye. Comment la donnes-tu ?",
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
        "explain": "Give to an elder with the right hand, the left hand touching your right arm, or with both hands, bowing a little.",
        "explainFr": "On donne à un ancien de la main droite, la main gauche touchant le bras droit, ou des deux mains, en s'inclinant un peu."
      },
      {
        "id": "am-s1c2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Uncle\" in Amharic?",
        "questionFr": "Comment dit-on « Oncle » en amharique ?",
        "correctAnswer": "አጎት",
        "options": [
          "አጎት",
          "አክስት",
          "አባት",
          "አያት"
        ],
        "explain": "\"አጎት\" = Uncle.",
        "explainFr": "« አጎት » = Oncle."
      },
      {
        "id": "am-s1c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Father\" in Amharic?",
        "questionFr": "Comment dit-on « Père » en amharique ?",
        "correctAnswer": "አባት",
        "options": [
          "አያት",
          "አጎት",
          "አባት",
          "ጋሽ"
        ],
        "explain": "\"አባት\" = Father.",
        "explainFr": "« አባት » = Père."
      },
      {
        "id": "am-s1c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sir (an older man)\" in Amharic?",
        "questionFr": "Comment dit-on « Monsieur (un homme âgé) » en amharique ?",
        "correctAnswer": "ጋሽ",
        "options": [
          "እትዬ",
          "አክስት",
          "አያት",
          "ጋሽ"
        ],
        "explain": "\"ጋሽ\" goes before the name of an older man: ጋሽ ተስፋዬ.",
        "explainFr": "« ጋሽ » se met devant le nom d'un homme âgé : ጋሽ ተስፋዬ."
      },
      {
        "id": "am-s1c2-q20",
        "type": "type-answer",
        "question": "Type \"Father\" in Amharic",
        "questionFr": "Écris « Père » en amharique",
        "correctAnswer": "አባት",
        "explain": "\"አባት\" = Father.",
        "explainFr": "« አባት » = Père."
      }
    ]
  },
  {
    "id": "am-s1c-3",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "ሁላችሁም: a group, hello and goodbye",
    "titleFr": "ሁላችሁም : un groupe, bonjour et au revoir",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1c3-q1",
        "type": "multiple-choice",
        "question": "Gash Tesfaye greets the whole group: \"ሰላም ናችሁ? ሁላችሁም!\" What do you all answer?",
        "questionFr": "Gash Tesfaye salue tout le groupe : « ሰላም ናችሁ ? ሁላችሁም ! » Que répondez-vous ?",
        "correctAnswer": "ደህና ነን",
        "options": [
          "ደህና ነን",
          "ደህና እደሩ",
          "ይቅርታ",
          "እርስዎም"
        ],
        "explain": "\"ደህና ነን\" = we are fine (ነን = we are).",
        "explainFr": "« ደህና ነን » = nous allons bien (ነን = nous sommes).",
        "talk": {
          "who": "elder",
          "line": "ሰላም ናችሁ? ሁላችሁም!",
          "wave": true,
          "reply": "በጣም ጥሩ!"
        }
      },
      {
        "id": "am-s1c3-q2",
        "type": "multiple-choice",
        "question": "What does \"ሁላችሁም\" mean?",
        "questionFr": "Que veut dire « ሁላችሁም » ?",
        "correctAnswer": "All of you",
        "options": [
          "All of you",
          "How are you all?",
          "I must go",
          "House, home"
        ],
        "correctAnswerFr": "Vous tous",
        "optionsFr": [
          "Vous tous",
          "Comment allez-vous tous ?",
          "Je dois partir",
          "Maison"
        ],
        "explain": "\"ሁሉ\" = all; \"ሁላችሁም\" = all of you.",
        "explainFr": "« ሁሉ » = tout ; « ሁላችሁም » = vous tous."
      },
      {
        "id": "am-s1c3-q3",
        "type": "multiple-choice",
        "question": "What does \"ሰላም ናችሁ?\" mean?",
        "questionFr": "Que veut dire « ሰላም ናችሁ? » ?",
        "correctAnswer": "How are you all?",
        "options": [
          "All of you",
          "How are you all?",
          "I have come, I am here",
          "House, home"
        ],
        "correctAnswerFr": "Comment allez-vous tous ?",
        "optionsFr": [
          "Vous tous",
          "Comment allez-vous tous ?",
          "Je suis venu, me voici",
          "Maison"
        ],
        "explain": "\"ናችሁ\" = you are (many).",
        "explainFr": "« ናችሁ » = vous êtes (plusieurs)."
      },
      {
        "id": "am-s1c3-q4",
        "type": "multiple-choice",
        "question": "What does \"ልሂድ\" mean?",
        "questionFr": "Que veut dire « ልሂድ » ?",
        "correctAnswer": "I must go",
        "options": [
          "All of you",
          "How are you all?",
          "I must go",
          "I have come, I am here"
        ],
        "correctAnswerFr": "Je dois partir",
        "optionsFr": [
          "Vous tous",
          "Comment allez-vous tous ?",
          "Je dois partir",
          "Je suis venu, me voici"
        ],
        "explain": "\"ልሂድ\" = let me go: I must go.",
        "explainFr": "« ልሂድ » = que je parte : je dois partir."
      },
      {
        "id": "am-s1c3-q5",
        "type": "type-answer",
        "question": "Say hello to a whole room of people: \"ሰላም ሁላችሁም\".",
        "questionFr": "Dis bonjour à toute une pièce : « ሰላም ሁላችሁም ».",
        "correctAnswer": "ሰላም ሁላችሁም"
      },
      {
        "id": "am-s1c3-q6",
        "type": "multiple-choice",
        "question": "What does \"ደህና ይሁኑ\" mean?",
        "questionFr": "Que veut dire « ደህና ይሁኑ » ?",
        "correctAnswer": "Goodbye (polite)",
        "options": [
          "I have come, I am here",
          "Goodbye (polite)",
          "How are you all?",
          "I must go"
        ],
        "correctAnswerFr": "Au revoir (poli)",
        "optionsFr": [
          "Je suis venu, me voici",
          "Au revoir (poli)",
          "Comment allez-vous tous ?",
          "Je dois partir"
        ],
        "explain": "\"Be well\": the polite goodbye.",
        "explainFr": "« Portez-vous bien » : l'au revoir poli."
      },
      {
        "id": "am-s1c3-q7",
        "type": "multiple-choice",
        "question": "What does \"መጣሁ\" mean?",
        "questionFr": "Que veut dire « መጣሁ » ?",
        "correctAnswer": "I have come, I am here",
        "options": [
          "How are you all?",
          "I have come, I am here",
          "Goodbye (polite)",
          "I must go"
        ],
        "correctAnswerFr": "Je suis venu, me voici",
        "optionsFr": [
          "Comment allez-vous tous ?",
          "Je suis venu, me voici",
          "Au revoir (poli)",
          "Je dois partir"
        ],
        "explain": "\"መጣሁ\" = I have come, I am here.",
        "explainFr": "« መጣሁ » = Je suis venu, me voici."
      },
      {
        "id": "am-s1c3-q8",
        "type": "multiple-choice",
        "question": "What does \"ቤት\" mean?",
        "questionFr": "Que veut dire « ቤት » ?",
        "correctAnswer": "House, home",
        "options": [
          "How are you all?",
          "House, home",
          "All of you",
          "Goodbye (polite)"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Comment allez-vous tous ?",
          "Maison",
          "Vous tous",
          "Au revoir (poli)"
        ],
        "explain": "\"ቤት\" = House, home.",
        "explainFr": "« ቤት » = Maison."
      },
      {
        "id": "am-s1c3-q9",
        "type": "multiple-choice",
        "question": "Meron says \"ይቅርታ፣ ልሂድ።\" What is happening?",
        "questionFr": "Meron dit « ይቅርታ፣ ልሂድ። » Que se passe-t-il ?",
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
          "line": "ይቅርታ፣ ልሂድ።",
          "wave": true,
          "reply": "ደህና ይሁኑ!"
        }
      },
      {
        "id": "am-s1c3-q10",
        "type": "type-answer",
        "question": "Type \"How are you all?\" in Amharic",
        "questionFr": "Écris « Comment allez-vous tous ? » en amharique",
        "correctAnswer": "ሰላም ናችሁ",
        "explain": "\"ናችሁ\" = you are (many).",
        "explainFr": "« ናችሁ » = vous êtes (plusieurs)."
      },
      {
        "id": "am-s1c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"House, home\" in Amharic?",
        "questionFr": "Comment dit-on « Maison » en amharique ?",
        "correctAnswer": "ቤት",
        "options": [
          "ሁላችሁም",
          "ልሂድ",
          "ቤት",
          "ሰላም ናችሁ?"
        ],
        "explain": "\"ቤት\" = House, home.",
        "explainFr": "« ቤት » = Maison."
      },
      {
        "id": "am-s1c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I must go\" in Amharic?",
        "questionFr": "Comment dit-on « Je dois partir » en amharique ?",
        "correctAnswer": "ልሂድ",
        "options": [
          "ቤት",
          "ልሂድ",
          "መጣሁ",
          "ሁላችሁም"
        ],
        "explain": "\"ልሂድ\" = let me go: I must go.",
        "explainFr": "« ልሂድ » = que je parte : je dois partir."
      },
      {
        "id": "am-s1c3-q13",
        "type": "multiple-choice",
        "question": "You are leaving Gash Tesfaye's house. What do you say?",
        "questionFr": "Tu quittes la maison de Gash Tesfaye. Que dis-tu ?",
        "correctAnswer": "ደህና ይሁኑ",
        "options": [
          "ደህና ይሁኑ",
          "እንኳን ደህና መጡ",
          "እንደምን አደሩ",
          "ይቀመጡ"
        ],
        "explain": "\"ደህና ይሁኑ\" = be well: goodbye, politely.",
        "explainFr": "« ደህና ይሁኑ » = portez-vous bien : au revoir, poliment."
      },
      {
        "id": "am-s1c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"All of you\" in Amharic?",
        "questionFr": "Comment dit-on « Vous tous » en amharique ?",
        "correctAnswer": "ሁላችሁም",
        "options": [
          "ሰላም ናችሁ?",
          "ሁላችሁም",
          "ደህና ይሁኑ",
          "መጣሁ"
        ],
        "explain": "\"ሁሉ\" = all; \"ሁላችሁም\" = all of you.",
        "explainFr": "« ሁሉ » = tout ; « ሁላችሁም » = vous tous."
      },
      {
        "id": "am-s1c3-q15",
        "type": "type-answer",
        "question": "Type \"All of you\" in Amharic",
        "questionFr": "Écris « Vous tous » en amharique",
        "correctAnswer": "ሁላችሁም",
        "explain": "\"ሁሉ\" = all; \"ሁላችሁም\" = all of you.",
        "explainFr": "« ሁሉ » = tout ; « ሁላችሁም » = vous tous."
      },
      {
        "id": "am-s1c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I have come, I am here\" in Amharic?",
        "questionFr": "Comment dit-on « Je suis venu, me voici » en amharique ?",
        "correctAnswer": "መጣሁ",
        "options": [
          "ልሂድ",
          "ሁላችሁም",
          "ሰላም ናችሁ?",
          "መጣሁ"
        ],
        "explain": "\"መጣሁ\" = I have come, I am here.",
        "explainFr": "« መጣሁ » = Je suis venu, me voici."
      },
      {
        "id": "am-s1c3-q17",
        "type": "multiple-choice",
        "question": "Dawit is back from Addis Ababa: \"መጣሁ!\" What do you say?",
        "questionFr": "Dawit revient d'Addis-Abeba : « መጣሁ ! » Que dis-tu ?",
        "correctAnswer": "እንኳን ደህና መጡ",
        "options": [
          "እንኳን ደህና መጡ",
          "ደህና ይሁኑ",
          "ደህና እደሩ",
          "ይቅርታ"
        ],
        "explain": "\"እንኳን ደህና መጡ\" = welcome. \"መጣሁ\" = I have come.",
        "explainFr": "« እንኳን ደህና መጡ » = bienvenue. « መጣሁ » = je suis venu.",
        "talk": {
          "who": "ugo",
          "line": "መጣሁ!",
          "wave": true,
          "reply": "እንኳን ደህና መጡ!"
        }
      },
      {
        "id": "am-s1c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Amharic?",
        "questionFr": "Comment dit-on « Comment allez-vous tous ? » en amharique ?",
        "correctAnswer": "ሰላም ናችሁ?",
        "options": [
          "ሰላም ናችሁ?",
          "ሁላችሁም",
          "መጣሁ",
          "ቤት"
        ],
        "explain": "\"ናችሁ\" = you are (many).",
        "explainFr": "« ናችሁ » = vous êtes (plusieurs)."
      },
      {
        "id": "am-s1c3-q19",
        "type": "type-answer",
        "question": "Type \"I must go\" in Amharic",
        "questionFr": "Écris « Je dois partir » en amharique",
        "correctAnswer": "ልሂድ",
        "explain": "\"ልሂድ\" = let me go: I must go.",
        "explainFr": "« ልሂድ » = que je parte : je dois partir."
      },
      {
        "id": "am-s1c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Au revoir (poli) » en amharique ?",
        "correctAnswer": "ደህና ይሁኑ",
        "options": [
          "ደህና ይሁኑ",
          "ቤት",
          "ልሂድ",
          "ሁላችሁም"
        ],
        "explain": "\"Be well\": the polite goodbye.",
        "explainFr": "« Portez-vous bien » : l'au revoir poli."
      }
    ]
  },
  {
    "id": "am-s1c-4",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "ቤተሰብ ደህና ነው? Asking after the family",
    "titleFr": "ቤተሰብ ደህና ነው ? Demander des nouvelles de la famille",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1c4-q1",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks you something. What does he want to know?",
        "questionFr": "Gash Tesfaye te demande quelque chose. Que veut-il savoir ?",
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
          "line": "ቤተሰብ ደህና ነው?",
          "reply": "ደህና ነው!"
        }
      },
      {
        "id": "am-s1c4-q2",
        "type": "multiple-choice",
        "question": "What does \"ቤተሰብ\" mean?",
        "questionFr": "Que veut dire « ቤተሰብ » ?",
        "correctAnswer": "Family",
        "options": [
          "Family",
          "Greetings, regards",
          "Be strong, take heart (to a boy)",
          "Your mother (polite)"
        ],
        "correctAnswerFr": "Famille",
        "optionsFr": [
          "Famille",
          "Salutations",
          "Courage (à un garçon)",
          "Votre mère"
        ],
        "explain": "\"ቤተሰብ\" = house + people: the family.",
        "explainFr": "« ቤተሰብ » = maison + gens : la famille."
      },
      {
        "id": "am-s1c4-q3",
        "type": "multiple-choice",
        "question": "What does \"ቤተሰብ ደህና ነው?\" mean?",
        "questionFr": "Que veut dire « ቤተሰብ ደህና ነው? » ?",
        "correctAnswer": "Is the family well?",
        "options": [
          "Is the family well?",
          "Your mother (polite)",
          "Be strong, take heart (to a boy)",
          "Greetings, regards"
        ],
        "correctAnswerFr": "La famille va bien ?",
        "optionsFr": [
          "La famille va bien ?",
          "Votre mère",
          "Courage (à un garçon)",
          "Salutations"
        ],
        "explain": "\"ቤተሰብ ደህና ነው?\" = Is the family well?",
        "explainFr": "« ቤተሰብ ደህና ነው? » = La famille va bien ?"
      },
      {
        "id": "am-s1c4-q4",
        "type": "multiple-choice",
        "question": "What does \"እናትዎ\" mean?",
        "questionFr": "Que veut dire « እናትዎ » ?",
        "correctAnswer": "Your mother (polite)",
        "options": [
          "Children",
          "Be strong, take heart (to a boy)",
          "Your mother (polite)",
          "Family"
        ],
        "correctAnswerFr": "Votre mère",
        "optionsFr": [
          "Enfants",
          "Courage (à un garçon)",
          "Votre mère",
          "Famille"
        ],
        "explain": "\"እናት\" = mother, \"-ዎ\" = your (polite).",
        "explainFr": "« እናት » = mère, « -ዎ » = votre (poli)."
      },
      {
        "id": "am-s1c4-q5",
        "type": "multiple-choice",
        "question": "Meron says goodbye: \"ለእናትዎ ሰላምታ!\" What does she ask?",
        "questionFr": "Meron dit au revoir : « ለእናትዎ ሰላምታ ! » Que demande-t-elle ?",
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
          "line": "ለእናትዎ ሰላምታ!",
          "wave": true,
          "reply": "እሺ!"
        }
      },
      {
        "id": "am-s1c4-q6",
        "type": "multiple-choice",
        "question": "What does \"ሰላምታ\" mean?",
        "questionFr": "Que veut dire « ሰላምታ » ?",
        "correctAnswer": "Greetings, regards",
        "options": [
          "Greetings, regards",
          "Be strong, take heart (to a boy)",
          "Children",
          "Your mother (polite)"
        ],
        "correctAnswerFr": "Salutations",
        "optionsFr": [
          "Salutations",
          "Courage (à un garçon)",
          "Enfants",
          "Votre mère"
        ],
        "explain": "\"ሰላምታ\" = Greetings, regards.",
        "explainFr": "« ሰላምታ » = Salutations."
      },
      {
        "id": "am-s1c4-q7",
        "type": "multiple-choice",
        "question": "What does \"አይዞህ\" mean?",
        "questionFr": "Que veut dire « አይዞህ » ?",
        "correctAnswer": "Be strong, take heart (to a boy)",
        "options": [
          "Children",
          "Your mother (polite)",
          "Greetings, regards",
          "Be strong, take heart (to a boy)"
        ],
        "correctAnswerFr": "Courage (à un garçon)",
        "optionsFr": [
          "Enfants",
          "Votre mère",
          "Salutations",
          "Courage (à un garçon)"
        ],
        "explain": "\"አይዞህ\" = take heart: when someone is hurt or sad. To a girl: አይዞሽ.",
        "explainFr": "« አይዞህ » = courage : quand quelqu'un a mal ou est triste. À une fille : አይዞሽ."
      },
      {
        "id": "am-s1c4-q8",
        "type": "multiple-choice",
        "question": "What does \"ልጆች\" mean?",
        "questionFr": "Que veut dire « ልጆች » ?",
        "correctAnswer": "Children",
        "options": [
          "Is the family well?",
          "Be strong, take heart (to a boy)",
          "Greetings, regards",
          "Children"
        ],
        "correctAnswerFr": "Enfants",
        "optionsFr": [
          "La famille va bien ?",
          "Courage (à un garçon)",
          "Salutations",
          "Enfants"
        ],
        "explain": "\"ልጅ\" = a child, \"ልጆች\" = children.",
        "explainFr": "« ልጅ » = un enfant, « ልጆች » = des enfants."
      },
      {
        "id": "am-s1c4-q9",
        "type": "multiple-choice",
        "question": "Dawit falls and hurts his knee. What do you say?",
        "questionFr": "Dawit tombe et se fait mal au genou. Que dis-tu ?",
        "correctAnswer": "አይዞህ",
        "options": [
          "አይዞህ",
          "እንኳን ደህና መጡ",
          "እንደምን አደሩ",
          "እንሂድ"
        ],
        "explain": "\"አይዞህ\" = take heart: when someone is hurt. \"ይቅርታ\" = sorry, for your own mistake.",
        "explainFr": "« አይዞህ » = courage : quand quelqu'un a mal. « ይቅርታ » = pardon, pour ta propre erreur."
      },
      {
        "id": "am-s1c4-q10",
        "type": "type-answer",
        "question": "Type \"Your mother (polite)\" in Amharic",
        "questionFr": "Écris « Votre mère » en amharique",
        "correctAnswer": "እናትዎ",
        "explain": "\"እናት\" = mother, \"-ዎ\" = your (polite).",
        "explainFr": "« እናት » = mère, « -ዎ » = votre (poli)."
      },
      {
        "id": "am-s1c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Your mother (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Votre mère » en amharique ?",
        "correctAnswer": "እናትዎ",
        "options": [
          "እናትዎ",
          "ሰላምታ",
          "አይዞህ",
          "ልጆች"
        ],
        "explain": "\"እናት\" = mother, \"-ዎ\" = your (polite).",
        "explainFr": "« እናት » = mère, « -ዎ » = votre (poli)."
      },
      {
        "id": "am-s1c4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings, regards\" in Amharic?",
        "questionFr": "Comment dit-on « Salutations » en amharique ?",
        "correctAnswer": "ሰላምታ",
        "options": [
          "ልጆች",
          "ሰላምታ",
          "ቤተሰብ ደህና ነው?",
          "አይዞህ"
        ],
        "explain": "\"ሰላምታ\" = Greetings, regards.",
        "explainFr": "« ሰላምታ » = Salutations."
      },
      {
        "id": "am-s1c4-q13",
        "type": "multiple-choice",
        "question": "Which word means \"family\"?",
        "questionFr": "Quel mot veut dire « famille » ?",
        "correctAnswer": "ቤተሰብ",
        "options": [
          "ቤተሰብ",
          "ልጅ",
          "ቅርጫት",
          "ገበያ"
        ]
      },
      {
        "id": "am-s1c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Is the family well?\" in Amharic?",
        "questionFr": "Comment dit-on « La famille va bien ? » en amharique ?",
        "correctAnswer": "ቤተሰብ ደህና ነው?",
        "options": [
          "አይዞህ",
          "እናትዎ",
          "ሰላምታ",
          "ቤተሰብ ደህና ነው?"
        ],
        "explain": "\"ቤተሰብ ደህና ነው?\" = Is the family well?",
        "explainFr": "« ቤተሰብ ደህና ነው? » = La famille va bien ?"
      },
      {
        "id": "am-s1c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Children\" in Amharic?",
        "questionFr": "Comment dit-on « Enfants » en amharique ?",
        "correctAnswer": "ልጆች",
        "options": [
          "ቤተሰብ",
          "አይዞህ",
          "ልጆች",
          "ቤተሰብ ደህና ነው?"
        ],
        "explain": "\"ልጅ\" = a child, \"ልጆች\" = children.",
        "explainFr": "« ልጅ » = un enfant, « ልጆች » = des enfants."
      },
      {
        "id": "am-s1c4-q16",
        "type": "type-answer",
        "question": "Type \"Family\" in Amharic",
        "questionFr": "Écris « Famille » en amharique",
        "correctAnswer": "ቤተሰብ",
        "explain": "\"ቤተሰብ\" = house + people: the family.",
        "explainFr": "« ቤተሰብ » = maison + gens : la famille."
      },
      {
        "id": "am-s1c4-q17",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ውሃ ያምጡ። »",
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
          "line": "ውሃ ያምጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1c4-q18",
        "type": "type-answer",
        "question": "Type \"Is the family well?\" in Amharic",
        "questionFr": "Écris « La famille va bien ? » en amharique",
        "correctAnswer": "ቤተሰብ ደህና ነው",
        "explain": "\"ቤተሰብ ደህና ነው?\" = Is the family well?",
        "explainFr": "« ቤተሰብ ደህና ነው? » = La famille va bien ?"
      },
      {
        "id": "am-s1c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Be strong, take heart (to a boy)\" in Amharic?",
        "questionFr": "Comment dit-on « Courage (à un garçon) » en amharique ?",
        "correctAnswer": "አይዞህ",
        "options": [
          "ልጆች",
          "ቤተሰብ ደህና ነው?",
          "አይዞህ",
          "ቤተሰብ"
        ],
        "explain": "\"አይዞህ\" = take heart: when someone is hurt or sad. To a girl: አይዞሽ.",
        "explainFr": "« አይዞህ » = courage : quand quelqu'un a mal ou est triste. À une fille : አይዞሽ."
      },
      {
        "id": "am-s1c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Family\" in Amharic?",
        "questionFr": "Comment dit-on « Famille » en amharique ?",
        "correctAnswer": "ቤተሰብ",
        "options": [
          "አይዞህ",
          "ቤተሰብ",
          "ሰላምታ",
          "ልጆች"
        ],
        "explain": "\"ቤተሰብ\" = house + people: the family.",
        "explainFr": "« ቤተሰብ » = maison + gens : la famille."
      }
    ]
  },
  {
    "id": "am-s1c-5",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the respect chest",
    "titleFr": "Révision : le coffre du respect",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1c5-q1",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ውሃ ያምጡ። »",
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
          "line": "ውሃ ያምጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1c5-q2",
        "type": "type-answer",
        "question": "Say hello to a whole room of people: \"ሰላም ሁላችሁም\".",
        "questionFr": "Dis bonjour à toute une pièce : « ሰላም ሁላችሁም ».",
        "correctAnswer": "ሰላም ሁላችሁም"
      },
      {
        "id": "am-s1c5-q3",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Amharic?",
        "questionFr": "Comment dit-on « Comment allez-vous tous ? » en amharique ?",
        "correctAnswer": "ሰላም ናችሁ?",
        "options": [
          "ሰላም ናችሁ?",
          "ሁላችሁም",
          "መጣሁ",
          "ቤት"
        ],
        "explain": "\"ናችሁ\" = you are (many).",
        "explainFr": "« ናችሁ » = vous êtes (plusieurs)."
      },
      {
        "id": "am-s1c5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"You (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Vous (poli) » en amharique ?",
        "correctAnswer": "እርስዎ",
        "options": [
          "ይቀመጡ",
          "አንተ",
          "እርስዎ",
          "ጓደኛ"
        ],
        "explain": "Ethiopians say \"you\" three ways: አንተ to a boy, አንቺ to a girl, እርስዎ to show respect. The polite one fits anyone.",
        "explainFr": "On dit « tu » de trois façons : አንተ à un garçon, አንቺ à une fille, እርስዎ par respect. La forme polie convient à tous."
      },
      {
        "id": "am-s1c5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Mother\" in Amharic?",
        "questionFr": "Comment dit-on « Mère » en amharique ?",
        "correctAnswer": "እናት",
        "options": [
          "እትዬ",
          "አክስት",
          "አያት",
          "እናት"
        ],
        "explain": "\"እናት\" = Mother.",
        "explainFr": "« እናት » = Mère."
      },
      {
        "id": "am-s1c5-q6",
        "type": "multiple-choice",
        "question": "What does \"ሰላምታ\" mean?",
        "questionFr": "Que veut dire « ሰላምታ » ?",
        "correctAnswer": "Greetings, regards",
        "options": [
          "Greetings, regards",
          "Be strong, take heart (to a boy)",
          "Children",
          "Your mother (polite)"
        ],
        "correctAnswerFr": "Salutations",
        "optionsFr": [
          "Salutations",
          "Courage (à un garçon)",
          "Enfants",
          "Votre mère"
        ],
        "explain": "\"ሰላምታ\" = Greetings, regards.",
        "explainFr": "« ሰላምታ » = Salutations."
      },
      {
        "id": "am-s1c5-q7",
        "type": "multiple-choice",
        "question": "Dawit's father greets you: \"እንደምን ዋሉ?\" What do you answer?",
        "questionFr": "Le père de Dawit te salue : « እንደምን ዋሉ ? » Que réponds-tu ?",
        "correctAnswer": "እግዚአብሔር ይመስገን፣ ጋሽ",
        "options": [
          "እግዚአብሔር ይመስገን፣ ጋሽ",
          "እግዚአብሔር ይመስገን፣ እትዬ",
          "ሰላም ጓደኛዬ",
          "ደህና እደሩ"
        ]
      },
      {
        "id": "am-s1c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"House, home\" in Amharic?",
        "questionFr": "Comment dit-on « Maison » en amharique ?",
        "correctAnswer": "ቤት",
        "options": [
          "ሁላችሁም",
          "ልሂድ",
          "ቤት",
          "ሰላም ናችሁ?"
        ],
        "explain": "\"ቤት\" = House, home.",
        "explainFr": "« ቤት » = Maison."
      },
      {
        "id": "am-s1c5-q9",
        "type": "multiple-choice",
        "question": "What does \"አክስት\" mean?",
        "questionFr": "Que veut dire « አክስት » ?",
        "correctAnswer": "Aunt",
        "options": [
          "Sir (an older man)",
          "Madam (an older woman)",
          "Aunt",
          "Mother"
        ],
        "correctAnswerFr": "Tante",
        "optionsFr": [
          "Monsieur (un homme âgé)",
          "Madame (une femme âgée)",
          "Tante",
          "Mère"
        ],
        "explain": "\"አክስት\" = Aunt.",
        "explainFr": "« አክስት » = Tante."
      },
      {
        "id": "am-s1c5-q10",
        "type": "multiple-choice",
        "question": "What does \"መጣሁ\" mean?",
        "questionFr": "Que veut dire « መጣሁ » ?",
        "correctAnswer": "I have come, I am here",
        "options": [
          "How are you all?",
          "I have come, I am here",
          "Goodbye (polite)",
          "I must go"
        ],
        "correctAnswerFr": "Je suis venu, me voici",
        "optionsFr": [
          "Comment allez-vous tous ?",
          "Je suis venu, me voici",
          "Au revoir (poli)",
          "Je dois partir"
        ],
        "explain": "\"መጣሁ\" = I have come, I am here.",
        "explainFr": "« መጣሁ » = Je suis venu, me voici."
      },
      {
        "id": "am-s1c5-q11",
        "type": "multiple-choice",
        "question": "What does \"አጎት\" mean?",
        "questionFr": "Que veut dire « አጎት » ?",
        "correctAnswer": "Uncle",
        "options": [
          "Father",
          "Mother",
          "Grandparent",
          "Uncle"
        ],
        "correctAnswerFr": "Oncle",
        "optionsFr": [
          "Père",
          "Mère",
          "Grand-parent",
          "Oncle"
        ],
        "explain": "\"አጎት\" = Uncle.",
        "explainFr": "« አጎት » = Oncle."
      },
      {
        "id": "am-s1c5-q12",
        "type": "multiple-choice",
        "question": "What does \"ልጆች\" mean?",
        "questionFr": "Que veut dire « ልጆች » ?",
        "correctAnswer": "Children",
        "options": [
          "Is the family well?",
          "Be strong, take heart (to a boy)",
          "Greetings, regards",
          "Children"
        ],
        "correctAnswerFr": "Enfants",
        "optionsFr": [
          "La famille va bien ?",
          "Courage (à un garçon)",
          "Salutations",
          "Enfants"
        ],
        "explain": "\"ልጅ\" = a child, \"ልጆች\" = children.",
        "explainFr": "« ልጅ » = un enfant, « ልጆች » = des enfants."
      },
      {
        "id": "am-s1c5-q13",
        "type": "type-answer",
        "question": "Type \"You (polite)\" in Amharic",
        "questionFr": "Écris « Vous (poli) » en amharique",
        "correctAnswer": "እርስዎ",
        "explain": "Ethiopians say \"you\" three ways: አንተ to a boy, አንቺ to a girl, እርስዎ to show respect. The polite one fits anyone.",
        "explainFr": "On dit « tu » de trois façons : አንተ à un garçon, አንቺ à une fille, እርስዎ par respect. La forme polie convient à tous."
      },
      {
        "id": "am-s1c5-q14",
        "type": "multiple-choice",
        "question": "What does \"ልጅ\" mean?",
        "questionFr": "Que veut dire « ልጅ » ?",
        "correctAnswer": "Child",
        "options": [
          "Friend",
          "Sit down (polite)",
          "Child",
          "You (polite)"
        ],
        "correctAnswerFr": "Enfant",
        "optionsFr": [
          "Ami",
          "Asseyez-vous",
          "Enfant",
          "Vous (poli)"
        ],
        "explain": "\"ልጅ\" = Child.",
        "explainFr": "« ልጅ » = Enfant."
      },
      {
        "id": "am-s1c5-q15",
        "type": "multiple-choice",
        "question": "You hand Gash Tesfaye a cup of coffee. How do you give it?",
        "questionFr": "Tu tends une tasse de café à Gash Tesfaye. Comment la donnes-tu ?",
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
        "explain": "Give to an elder with the right hand, the left hand touching your right arm, or with both hands, bowing a little.",
        "explainFr": "On donne à un ancien de la main droite, la main gauche touchant le bras droit, ou des deux mains, en s'inclinant un peu."
      },
      {
        "id": "am-s1c5-q16",
        "type": "multiple-choice",
        "question": "You are leaving Gash Tesfaye's house. What do you say?",
        "questionFr": "Tu quittes la maison de Gash Tesfaye. Que dis-tu ?",
        "correctAnswer": "ደህና ይሁኑ",
        "options": [
          "ደህና ይሁኑ",
          "እንኳን ደህና መጡ",
          "እንደምን አደሩ",
          "ይቀመጡ"
        ],
        "explain": "\"ደህና ይሁኑ\" = be well: goodbye, politely.",
        "explainFr": "« ደህና ይሁኑ » = portez-vous bien : au revoir, poliment."
      },
      {
        "id": "am-s1c5-q17",
        "type": "multiple-choice",
        "question": "What does \"አይዞህ\" mean?",
        "questionFr": "Que veut dire « አይዞህ » ?",
        "correctAnswer": "Be strong, take heart (to a boy)",
        "options": [
          "Children",
          "Your mother (polite)",
          "Greetings, regards",
          "Be strong, take heart (to a boy)"
        ],
        "correctAnswerFr": "Courage (à un garçon)",
        "optionsFr": [
          "Enfants",
          "Votre mère",
          "Salutations",
          "Courage (à un garçon)"
        ],
        "explain": "\"አይዞህ\" = take heart: when someone is hurt or sad. To a girl: አይዞሽ.",
        "explainFr": "« አይዞህ » = courage : quand quelqu'un a mal ou est triste. À une fille : አይዞሽ."
      },
      {
        "id": "am-s1c5-q18",
        "type": "multiple-choice",
        "question": "What does \"ጓደኛ\" mean?",
        "questionFr": "Que veut dire « ጓደኛ » ?",
        "correctAnswer": "Friend",
        "options": [
          "Friend",
          "Sit down (polite)",
          "You (to a boy or man)",
          "Child"
        ],
        "correctAnswerFr": "Ami",
        "optionsFr": [
          "Ami",
          "Asseyez-vous",
          "Tu (à un garçon)",
          "Enfant"
        ],
        "explain": "\"ጓደኛ\" = Friend.",
        "explainFr": "« ጓደኛ » = Ami."
      },
      {
        "id": "am-s1c5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Greetings, regards\" in Amharic?",
        "questionFr": "Comment dit-on « Salutations » en amharique ?",
        "correctAnswer": "ሰላምታ",
        "options": [
          "ልጆች",
          "ሰላምታ",
          "ቤተሰብ ደህና ነው?",
          "አይዞህ"
        ],
        "explain": "\"ሰላምታ\" = Greetings, regards.",
        "explainFr": "« ሰላምታ » = Salutations."
      },
      {
        "id": "am-s1c5-q20",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እንኳን ደህና መጡ። ይቀመጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እንኳን ደህና መጡ። ይቀመጡ። »",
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
        "explain": "The grandfather welcomes you and says \"ይቀመጡ\" = sit down.",
        "explainFr": "Le grand-père t'accueille et dit « ይቀመጡ » = asseyez-vous.",
        "act": {
          "scene": "obi",
          "line": "እንኳን ደህና መጡ። ይቀመጡ።",
          "npc": "elder"
        }
      }
    ]
  },
  {
    "id": "am-s1c-6",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A visit to Gash Tesfaye",
    "titleFr": "Une visite chez Gash Tesfaye",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1c6-q1",
        "type": "multiple-choice",
        "question": "You arrive at Gash Tesfaye's house in the morning. What do you say?",
        "questionFr": "Tu arrives chez Gash Tesfaye le matin. Que dis-tu ?",
        "correctAnswer": "እንደምን አደሩ፣ ጋሽ",
        "options": [
          "እንደምን አደሩ፣ ጋሽ",
          "ደህና እደሩ፣ ጋሽ",
          "ደህና ይሁኑ፣ ጋሽ",
          "ይቅርታ፣ ጋሽ"
        ],
        "talk": {
          "who": "elder",
          "line": "እንኳን ደህና መጡ!",
          "wave": true
        }
      },
      {
        "id": "am-s1c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"I must go\" in Amharic?",
        "questionFr": "Comment dit-on « Je dois partir » en amharique ?",
        "correctAnswer": "ልሂድ",
        "options": [
          "ቤት",
          "ልሂድ",
          "መጣሁ",
          "ሁላችሁም"
        ],
        "explain": "\"ልሂድ\" = let me go: I must go.",
        "explainFr": "« ልሂድ » = que je parte : je dois partir."
      },
      {
        "id": "am-s1c6-q3",
        "type": "multiple-choice",
        "question": "What does \"ጋሽ\" mean?",
        "questionFr": "Que veut dire « ጋሽ » ?",
        "correctAnswer": "Sir (an older man)",
        "options": [
          "Mother",
          "Grandparent",
          "Sir (an older man)",
          "Uncle"
        ],
        "correctAnswerFr": "Monsieur (un homme âgé)",
        "optionsFr": [
          "Mère",
          "Grand-parent",
          "Monsieur (un homme âgé)",
          "Oncle"
        ],
        "explain": "\"ጋሽ\" goes before the name of an older man: ጋሽ ተስፋዬ.",
        "explainFr": "« ጋሽ » se met devant le nom d'un homme âgé : ጋሽ ተስፋዬ."
      },
      {
        "id": "am-s1c6-q4",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ይቀመጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ይቀመጡ። »",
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
        "explain": "\"ይቀመጡ\" = sit down.",
        "explainFr": "« ይቀመጡ » = asseyez-vous.",
        "act": {
          "scene": "obi",
          "line": "ይቀመጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1c6-q5",
        "type": "multiple-choice",
        "question": "An older woman greets you: \"ጤና ይስጥልኝ!\" What do you answer?",
        "questionFr": "Une femme âgée te salue : « ጤና ይስጥልኝ ! » Que réponds-tu ?",
        "correctAnswer": "ጤና ይስጥልኝ፣ እትዬ",
        "options": [
          "ጤና ይስጥልኝ፣ እትዬ",
          "ሰላም ጓደኛዬ",
          "ጤና ይስጥልኝ፣ ጋሽ",
          "አመሰግናለሁ"
        ],
        "explain": "Greet back the same way and call an older woman \"እትዬ\". An older man is \"ጋሽ\".",
        "explainFr": "Réponds de la même façon et appelle une femme âgée « እትዬ ». Un homme âgé est « ጋሽ »."
      },
      {
        "id": "am-s1c6-q6",
        "type": "multiple-choice",
        "question": "What does \"አክስት\" mean?",
        "questionFr": "Que veut dire « አክስት » ?",
        "correctAnswer": "Aunt",
        "options": [
          "Sir (an older man)",
          "Madam (an older woman)",
          "Aunt",
          "Mother"
        ],
        "correctAnswerFr": "Tante",
        "optionsFr": [
          "Monsieur (un homme âgé)",
          "Madame (une femme âgée)",
          "Tante",
          "Mère"
        ],
        "explain": "\"አክስት\" = Aunt.",
        "explainFr": "« አክስት » = Tante."
      },
      {
        "id": "am-s1c6-q7",
        "type": "multiple-choice",
        "question": "An older woman comes in: \"ጤና ይስጥልኝ!\" What do you answer?",
        "questionFr": "Une femme âgée entre : « ጤና ይስጥልኝ ! » Que réponds-tu ?",
        "correctAnswer": "ጤና ይስጥልኝ፣ እትዬ",
        "options": [
          "ጤና ይስጥልኝ፣ እትዬ",
          "ጤና ይስጥልኝ፣ ጋሽ",
          "ሰላም ጓደኛዬ",
          "ይቅርታ"
        ]
      },
      {
        "id": "am-s1c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Children\" in Amharic?",
        "questionFr": "Comment dit-on « Enfants » en amharique ?",
        "correctAnswer": "ልጆች",
        "options": [
          "ቤተሰብ",
          "አይዞህ",
          "ልጆች",
          "ቤተሰብ ደህና ነው?"
        ],
        "explain": "\"ልጅ\" = a child, \"ልጆች\" = children.",
        "explainFr": "« ልጅ » = un enfant, « ልጆች » = des enfants."
      },
      {
        "id": "am-s1c6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Mother\" in Amharic?",
        "questionFr": "Comment dit-on « Mère » en amharique ?",
        "correctAnswer": "እናት",
        "options": [
          "እትዬ",
          "አክስት",
          "አያት",
          "እናት"
        ],
        "explain": "\"እናት\" = Mother.",
        "explainFr": "« እናት » = Mère."
      },
      {
        "id": "am-s1c6-q10",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ውሃ ያምጡ። »",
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
          "line": "ውሃ ያምጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1c6-q11",
        "type": "type-answer",
        "question": "Type \"Is the family well?\" in Amharic",
        "questionFr": "Écris « La famille va bien ? » en amharique",
        "correctAnswer": "ቤተሰብ ደህና ነው",
        "explain": "\"ቤተሰብ ደህና ነው?\" = Is the family well?",
        "explainFr": "« ቤተሰብ ደህና ነው? » = La famille va bien ?"
      },
      {
        "id": "am-s1c6-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Father\" in Amharic?",
        "questionFr": "Comment dit-on « Père » en amharique ?",
        "correctAnswer": "አባት",
        "options": [
          "አያት",
          "አጎት",
          "አባት",
          "ጋሽ"
        ],
        "explain": "\"አባት\" = Father.",
        "explainFr": "« አባት » = Père."
      },
      {
        "id": "am-s1c6-q13",
        "type": "multiple-choice",
        "question": "Gash Tesfaye tells you his leg hurts. What do you say?",
        "questionFr": "Gash Tesfaye te dit que sa jambe lui fait mal. Que dis-tu ?",
        "correctAnswer": "ይሻልዎታል",
        "options": [
          "ይሻልዎታል",
          "እንኳን ደህና መጡ",
          "እንሂድ",
          "እንደምን አደሩ"
        ],
        "explain": "\"ይሻልዎታል\" = you will get better (polite): what you say to an elder who is unwell.",
        "explainFr": "« ይሻልዎታል » = vous irez mieux (poli) : ce qu'on dit à un ancien souffrant."
      },
      {
        "id": "am-s1c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"How are you all?\" in Amharic?",
        "questionFr": "Comment dit-on « Comment allez-vous tous ? » en amharique ?",
        "correctAnswer": "ሰላም ናችሁ?",
        "options": [
          "ሰላም ናችሁ?",
          "ሁላችሁም",
          "መጣሁ",
          "ቤት"
        ],
        "explain": "\"ናችሁ\" = you are (many).",
        "explainFr": "« ናችሁ » = vous êtes (plusieurs)."
      },
      {
        "id": "am-s1c6-q15",
        "type": "type-answer",
        "question": "Type \"I must go\" in Amharic",
        "questionFr": "Écris « Je dois partir » en amharique",
        "correctAnswer": "ልሂድ",
        "explain": "\"ልሂድ\" = let me go: I must go.",
        "explainFr": "« ልሂድ » = que je parte : je dois partir."
      },
      {
        "id": "am-s1c6-q16",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ይነሱ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ይነሱ። »",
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
        "explain": "\"ይነሱ\" = stand up: it is time to go.",
        "explainFr": "« ይነሱ » = levez-vous : il est l'heure de partir.",
        "act": {
          "scene": "obi",
          "line": "ይነሱ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1c6-q17",
        "type": "multiple-choice",
        "question": "What does \"ልጅ\" mean?",
        "questionFr": "Que veut dire « ልጅ » ?",
        "correctAnswer": "Child",
        "options": [
          "Friend",
          "Sit down (polite)",
          "Child",
          "You (polite)"
        ],
        "correctAnswerFr": "Enfant",
        "optionsFr": [
          "Ami",
          "Asseyez-vous",
          "Enfant",
          "Vous (poli)"
        ],
        "explain": "\"ልጅ\" = Child.",
        "explainFr": "« ልጅ » = Enfant."
      },
      {
        "id": "am-s1c6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Is the family well?\" in Amharic?",
        "questionFr": "Comment dit-on « La famille va bien ? » en amharique ?",
        "correctAnswer": "ቤተሰብ ደህና ነው?",
        "options": [
          "አይዞህ",
          "እናትዎ",
          "ሰላምታ",
          "ቤተሰብ ደህና ነው?"
        ],
        "explain": "\"ቤተሰብ ደህና ነው?\" = Is the family well?",
        "explainFr": "« ቤተሰብ ደህና ነው? » = La famille va bien ?"
      },
      {
        "id": "am-s1c6-q19",
        "type": "multiple-choice",
        "question": "You leave. What do you say to Gash Tesfaye?",
        "questionFr": "Tu pars. Que dis-tu à Gash Tesfaye ?",
        "correctAnswer": "ደህና ይሁኑ፣ ጋሽ",
        "options": [
          "ደህና ይሁኑ፣ ጋሽ",
          "እንኳን ደህና መጡ፣ ጋሽ",
          "ይሻልዎታል፣ ጋሽ",
          "እንደምን አደሩ፣ ጋሽ"
        ]
      },
      {
        "id": "am-s1c6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"You (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Vous (poli) » en amharique ?",
        "correctAnswer": "እርስዎ",
        "options": [
          "ይቀመጡ",
          "አንተ",
          "እርስዎ",
          "ጓደኛ"
        ],
        "explain": "Ethiopians say \"you\" three ways: አንተ to a boy, አንቺ to a girl, እርስዎ to show respect. The polite one fits anyone.",
        "explainFr": "On dit « tu » de trois façons : አንተ à un garçon, አንቺ à une fille, እርስዎ par respect. La forme polie convient à tous."
      }
    ]
  },
  {
    "id": "am-s1c-7",
    "stageId": "amharic-stage-1",
    "stage": 1,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "Gash Tesfaye's respect test",
    "titleFr": "L'épreuve du respect de Gash Tesfaye",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-s1c7-q1",
        "type": "multiple-choice",
        "question": "The grandfather's respect test. He offers you a cup of coffee. What do you do?",
        "questionFr": "L'épreuve du respect. Le grand-père t'offre une tasse de café. Que fais-tu ?",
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
          "line": "ቡና ይውሰዱ።",
          "wave": true,
          "reply": "አመሰግናለሁ፣ ጋሽ!"
        }
      },
      {
        "id": "am-s1c7-m1",
        "type": "multiple-choice",
        "question": "What does \"መጣሁ\" mean?",
        "questionFr": "Que veut dire « መጣሁ » ?",
        "correctAnswer": "I have come, I am here",
        "options": [
          "How are you all?",
          "I have come, I am here",
          "Goodbye (polite)",
          "I must go"
        ],
        "correctAnswerFr": "Je suis venu, me voici",
        "optionsFr": [
          "Comment allez-vous tous ?",
          "Je suis venu, me voici",
          "Au revoir (poli)",
          "Je dois partir"
        ],
        "explain": "\"መጣሁ\" = I have come, I am here.",
        "explainFr": "« መጣሁ » = Je suis venu, me voici."
      },
      {
        "id": "am-s1c7-m2",
        "type": "type-answer",
        "question": "Type \"Father\" in Amharic",
        "questionFr": "Écris « Père » en amharique",
        "correctAnswer": "አባት",
        "explain": "\"አባት\" = Father.",
        "explainFr": "« አባት » = Père."
      },
      {
        "id": "am-s1c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Friend\" in Amharic?",
        "questionFr": "Comment dit-on « Ami » en amharique ?",
        "correctAnswer": "ጓደኛ",
        "options": [
          "እንኳን ደህና መጡ",
          "እርስዎ",
          "አንተ",
          "ጓደኛ"
        ],
        "explain": "\"ጓደኛ\" = Friend.",
        "explainFr": "« ጓደኛ » = Ami."
      },
      {
        "id": "am-s1c7-m4",
        "type": "multiple-choice",
        "question": "You are sitting and your grandmother walks in. What do you do?",
        "questionFr": "Tu es assis et ta grand-mère entre. Que fais-tu ?",
        "correctAnswer": "Stand up, bow a little and greet first",
        "options": [
          "Stand up, bow a little and greet first",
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
        "explain": "The younger person stands up for an elder, bows a little and greets first: \"ጤና ይስጥልኝ\".",
        "explainFr": "Le plus jeune se lève pour un ancien, s'incline un peu et salue en premier : « ጤና ይስጥልኝ »."
      },
      {
        "id": "am-s1c7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"I must go\" in Amharic?",
        "questionFr": "Comment dit-on « Je dois partir » en amharique ?",
        "correctAnswer": "ልሂድ",
        "options": [
          "ቤት",
          "ልሂድ",
          "መጣሁ",
          "ሁላችሁም"
        ],
        "explain": "\"ልሂድ\" = let me go: I must go.",
        "explainFr": "« ልሂድ » = que je parte : je dois partir."
      },
      {
        "id": "am-s1c7-m6",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ውሃ ያምጡ። »",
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
          "line": "ውሃ ያምጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1c7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Welcome\" in Amharic?",
        "questionFr": "Comment dit-on « Bienvenue » en amharique ?",
        "correctAnswer": "እንኳን ደህና መጡ",
        "options": [
          "እንኳን ደህና መጡ",
          "አንተ",
          "ይቀመጡ",
          "ጓደኛ"
        ],
        "explain": "\"እንኳን ደህና መጡ\" = good that you came safely: welcome.",
        "explainFr": "« እንኳን ደህና መጡ » = heureux que vous soyez bien arrivé : bienvenue."
      },
      {
        "id": "am-s1c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Uncle\" in Amharic?",
        "questionFr": "Comment dit-on « Oncle » en amharique ?",
        "correctAnswer": "አጎት",
        "options": [
          "አጎት",
          "አክስት",
          "አባት",
          "አያት"
        ],
        "explain": "\"አጎት\" = Uncle.",
        "explainFr": "« አጎት » = Oncle."
      },
      {
        "id": "am-s1c7-m9",
        "type": "type-answer",
        "question": "Type \"Child\" in Amharic",
        "questionFr": "Écris « Enfant » en amharique",
        "correctAnswer": "ልጅ",
        "explain": "\"ልጅ\" = Child.",
        "explainFr": "« ልጅ » = Enfant."
      },
      {
        "id": "am-s1c7-m10",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ይነሱ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ይነሱ። »",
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
        "explain": "\"ይነሱ\" = stand up: it is time to go.",
        "explainFr": "« ይነሱ » = levez-vous : il est l'heure de partir.",
        "act": {
          "scene": "obi",
          "line": "ይነሱ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-s1c7-m11",
        "type": "multiple-choice",
        "question": "What does \"ቤት\" mean?",
        "questionFr": "Que veut dire « ቤት » ?",
        "correctAnswer": "House, home",
        "options": [
          "How are you all?",
          "House, home",
          "All of you",
          "Goodbye (polite)"
        ],
        "correctAnswerFr": "Maison",
        "optionsFr": [
          "Comment allez-vous tous ?",
          "Maison",
          "Vous tous",
          "Au revoir (poli)"
        ],
        "explain": "\"ቤት\" = House, home.",
        "explainFr": "« ቤት » = Maison."
      },
      {
        "id": "am-s1c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Your mother (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Votre mère » en amharique ?",
        "correctAnswer": "እናትዎ",
        "options": [
          "እናትዎ",
          "ሰላምታ",
          "አይዞህ",
          "ልጆች"
        ],
        "explain": "\"እናት\" = mother, \"-ዎ\" = your (polite).",
        "explainFr": "« እናት » = mère, « -ዎ » = votre (poli)."
      },
      {
        "id": "am-s1c7-m13",
        "type": "multiple-choice",
        "question": "What does \"ይቀመጡ\" mean?",
        "questionFr": "Que veut dire « ይቀመጡ » ?",
        "correctAnswer": "Sit down (polite)",
        "options": [
          "Child",
          "You (to a boy or man)",
          "Sit down (polite)",
          "Welcome"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Enfant",
          "Tu (à un garçon)",
          "Asseyez-vous",
          "Bienvenue"
        ],
        "explain": "\"ይቀመጡ\" = Sit down (polite).",
        "explainFr": "« ይቀመጡ » = Asseyez-vous."
      },
      {
        "id": "am-s1c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Goodbye (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Au revoir (poli) » en amharique ?",
        "correctAnswer": "ደህና ይሁኑ",
        "options": [
          "ደህና ይሁኑ",
          "ቤት",
          "ልሂድ",
          "ሁላችሁም"
        ],
        "explain": "\"Be well\": the polite goodbye.",
        "explainFr": "« Portez-vous bien » : l'au revoir poli."
      },
      {
        "id": "am-s1c7-m15",
        "type": "multiple-choice",
        "question": "You hand Gash Tesfaye a cup of coffee. How do you give it?",
        "questionFr": "Tu tends une tasse de café à Gash Tesfaye. Comment la donnes-tu ?",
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
        "explain": "Give to an elder with the right hand, the left hand touching your right arm, or with both hands, bowing a little.",
        "explainFr": "On donne à un ancien de la main droite, la main gauche touchant le bras droit, ou des deux mains, en s'inclinant un peu."
      },
      {
        "id": "am-s1c7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Family\" in Amharic?",
        "questionFr": "Comment dit-on « Famille » en amharique ?",
        "correctAnswer": "ቤተሰብ",
        "options": [
          "አይዞህ",
          "ቤተሰብ",
          "ሰላምታ",
          "ልጆች"
        ],
        "explain": "\"ቤተሰብ\" = house + people: the family.",
        "explainFr": "« ቤተሰብ » = maison + gens : la famille."
      },
      {
        "id": "am-s1c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Children\" in Amharic?",
        "questionFr": "Comment dit-on « Enfants » en amharique ?",
        "correctAnswer": "ልጆች",
        "options": [
          "ቤተሰብ",
          "አይዞህ",
          "ልጆች",
          "ቤተሰብ ደህና ነው?"
        ],
        "explain": "\"ልጅ\" = a child, \"ልጆች\" = children.",
        "explainFr": "« ልጅ » = un enfant, « ልጆች » = des enfants."
      },
      {
        "id": "am-s1c7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Be strong, take heart (to a boy)\" in Amharic?",
        "questionFr": "Comment dit-on « Courage (à un garçon) » en amharique ?",
        "correctAnswer": "አይዞህ",
        "options": [
          "ልጆች",
          "ቤተሰብ ደህና ነው?",
          "አይዞህ",
          "ቤተሰብ"
        ],
        "explain": "\"አይዞህ\" = take heart: when someone is hurt or sad. To a girl: አይዞሽ.",
        "explainFr": "« አይዞህ » = courage : quand quelqu'un a mal ou est triste. À une fille : አይዞሽ."
      },
      {
        "id": "am-s1c7-q20",
        "type": "multiple-choice",
        "question": "The grandfather smiles: \"ጥሩ ልጅ ነዎት!\" What does it mean?",
        "questionFr": "Le grand-père sourit : « ጥሩ ልጅ ነዎት ! » Qu'est-ce que ça veut dire ?",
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
        "explain": "\"ጥሩ ልጅ\" = a good child, \"ነዎት\" = you are (polite). That is you now!",
        "explainFr": "« ጥሩ ልጅ » = un bon enfant, « ነዎት » = vous êtes. C'est toi maintenant !",
        "talk": {
          "who": "elder",
          "line": "ጥሩ ልጅ ነዎት!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-1
  // >>> stage-2 (art/lessons/amharic_stage2.py)
  {
    "id": "am-k2a-1",
    "stageId": "amharic-stage-2",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "እንኳን ደህና መጡ! Arriving at Gash Tesfaye's house",
    "titleFr": "እንኳን ደህና መጡ ! Arriver chez Gash Tesfaye",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2a1-q1",
        "type": "multiple-choice",
        "question": "You arrive at Gash Tesfaye's house. Meron says \"እንኳን ደህና መጡ! ይግቡ!\" What does she mean?",
        "questionFr": "Tu arrives chez Gash Tesfaye. Meron dit « እንኳን ደህና መጡ ! ይግቡ ! » Que veut-elle dire ?",
        "correctAnswer": "Welcome! Come in!",
        "options": [
          "Welcome! Come in!",
          "Goodbye! Go home!",
          "Sit down! Eat!",
          "Good night! Sleep!"
        ],
        "correctAnswerFr": "Bienvenue ! Entrez !",
        "optionsFr": [
          "Bienvenue ! Entrez !",
          "Au revoir ! Rentrez !",
          "Asseyez-vous ! Mangez !",
          "Bonne nuit ! Dormez !"
        ],
        "talk": {
          "who": "ada",
          "line": "እንኳን ደህና መጡ! ይግቡ!",
          "wave": true,
          "reply": "አመሰግናለሁ!"
        }
      },
      {
        "id": "am-k2a1-q2",
        "type": "multiple-choice",
        "question": "What does \"እንግዳ\" mean?",
        "questionFr": "Que veut dire « እንግዳ » ?",
        "correctAnswer": "Guest, stranger",
        "options": [
          "Come in (polite)",
          "Your house (polite)",
          "Guest, stranger",
          "Jebena, the clay coffee pot"
        ],
        "correctAnswerFr": "Invité, étranger",
        "optionsFr": [
          "Entrez",
          "Votre maison",
          "Invité, étranger",
          "Jebena, la cafetière en terre"
        ],
        "explain": "\"እንግዳ\" = Guest, stranger.",
        "explainFr": "« እንግዳ » = Invité, étranger."
      },
      {
        "id": "am-k2a1-q3",
        "type": "multiple-choice",
        "question": "What does \"ይግቡ\" mean?",
        "questionFr": "Que veut dire « ይግቡ » ?",
        "correctAnswer": "Come in (polite)",
        "options": [
          "Jebena, the clay coffee pot",
          "Neighbour",
          "Come in (polite)",
          "Your house (polite)"
        ],
        "correctAnswerFr": "Entrez",
        "optionsFr": [
          "Jebena, la cafetière en terre",
          "Voisin",
          "Entrez",
          "Votre maison"
        ],
        "explain": "\"ይግቡ\" = Come in (polite).",
        "explainFr": "« ይግቡ » = Entrez."
      },
      {
        "id": "am-k2a1-q4",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እንኳን ደህና መጡ። እዚህ ይቀመጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እንኳን ደህና መጡ። እዚህ ይቀመጡ። »",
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
        "explain": "The grandfather welcomes you and asks you to sit here.",
        "explainFr": "Le grand-père t'accueille et te demande de t'asseoir ici.",
        "act": {
          "scene": "obi",
          "line": "እንኳን ደህና መጡ። እዚህ ይቀመጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2a1-q5",
        "type": "multiple-choice",
        "question": "What does \"እዚህ ይቀመጡ\" mean?",
        "questionFr": "Que veut dire « እዚህ ይቀመጡ » ?",
        "correctAnswer": "Sit here",
        "options": [
          "Your house (polite)",
          "Jebena, the clay coffee pot",
          "Come in (polite)",
          "Sit here"
        ],
        "correctAnswerFr": "Asseyez-vous ici",
        "optionsFr": [
          "Votre maison",
          "Jebena, la cafetière en terre",
          "Entrez",
          "Asseyez-vous ici"
        ],
        "explain": "\"እዚህ\" = here, \"ይቀመጡ\" = sit (polite).",
        "explainFr": "« እዚህ » = ici, « ይቀመጡ » = asseyez-vous."
      },
      {
        "id": "am-k2a1-q6",
        "type": "multiple-choice",
        "question": "What does \"ጀበና\" mean?",
        "questionFr": "Que veut dire « ጀበና » ?",
        "correctAnswer": "Jebena, the clay coffee pot",
        "options": [
          "Jebena, the clay coffee pot",
          "Guest, stranger",
          "Come in (polite)",
          "Sit here"
        ],
        "correctAnswerFr": "Jebena, la cafetière en terre",
        "optionsFr": [
          "Jebena, la cafetière en terre",
          "Invité, étranger",
          "Entrez",
          "Asseyez-vous ici"
        ],
        "explain": "\"ጀበና\" = the round clay pot the coffee (ቡና) is brewed in for guests.",
        "explainFr": "« ጀበና » = la cafetière ronde en terre où l'on fait le café (ቡና) pour les invités."
      },
      {
        "id": "am-k2a1-q7",
        "type": "multiple-choice",
        "question": "A guest arrives at an Ethiopian home. What happens?",
        "questionFr": "Un invité arrive dans une maison éthiopienne. Que se passe-t-il ?",
        "correctAnswer": "Food or coffee is offered, and it is rude to refuse",
        "options": [
          "Food or coffee is offered, and it is rude to refuse",
          "The guest must bring the food",
          "Nothing until the guest asks",
          "The guest waits outside"
        ],
        "correctAnswerFr": "On offre à manger ou du café, et refuser est impoli",
        "optionsFr": [
          "On offre à manger ou du café, et refuser est impoli",
          "L'invité doit apporter à manger",
          "Rien jusqu'à ce que l'invité demande",
          "L'invité attend dehors"
        ],
        "explain": "A guest is always offered something, food, coffee or water, and should accept it. Hands are washed before the meal.",
        "explainFr": "On offre toujours quelque chose à l'invité, à manger, du café ou de l'eau, et il doit accepter. On se lave les mains avant le repas."
      },
      {
        "id": "am-k2a1-q8",
        "type": "multiple-choice",
        "question": "What does \"ቤትዎ\" mean?",
        "questionFr": "Que veut dire « ቤትዎ » ?",
        "correctAnswer": "Your house (polite)",
        "options": [
          "Jebena, the clay coffee pot",
          "Sit here",
          "Your house (polite)",
          "Neighbour"
        ],
        "correctAnswerFr": "Votre maison",
        "optionsFr": [
          "Jebena, la cafetière en terre",
          "Asseyez-vous ici",
          "Votre maison",
          "Voisin"
        ],
        "explain": "\"ቤት\" = house, \"-ዎ\" = your (polite).",
        "explainFr": "« ቤት » = maison, « -ዎ » = votre (poli)."
      },
      {
        "id": "am-k2a1-q9",
        "type": "multiple-choice",
        "question": "What does \"ጎረቤት\" mean?",
        "questionFr": "Que veut dire « ጎረቤት » ?",
        "correctAnswer": "Neighbour",
        "options": [
          "Neighbour",
          "Sit here",
          "Jebena, the clay coffee pot",
          "Your house (polite)"
        ],
        "correctAnswerFr": "Voisin",
        "optionsFr": [
          "Voisin",
          "Asseyez-vous ici",
          "Jebena, la cafetière en terre",
          "Votre maison"
        ],
        "explain": "\"ጎረቤት\" = Neighbour.",
        "explainFr": "« ጎረቤት » = Voisin."
      },
      {
        "id": "am-k2a1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Guest, stranger\" in Amharic?",
        "questionFr": "Comment dit-on « Invité, étranger » en amharique ?",
        "correctAnswer": "እንግዳ",
        "options": [
          "እንግዳ",
          "ጀበና",
          "እዚህ ይቀመጡ",
          "ቤትዎ"
        ],
        "explain": "\"እንግዳ\" = Guest, stranger.",
        "explainFr": "« እንግዳ » = Invité, étranger."
      },
      {
        "id": "am-k2a1-q11",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ለእንግዳው ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ለእንግዳው ውሃ ያምጡ። »",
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
        "explain": "\"ለእንግዳው ውሃ ያምጡ\" = bring water for the guest.",
        "explainFr": "« ለእንግዳው ውሃ ያምጡ » = apportez de l'eau pour l'invité.",
        "act": {
          "scene": "obi",
          "line": "ለእንግዳው ውሃ ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2a1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Your house (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Votre maison » en amharique ?",
        "correctAnswer": "ቤትዎ",
        "options": [
          "እንግዳ",
          "ቤትዎ",
          "ይግቡ",
          "እዚህ ይቀመጡ"
        ],
        "explain": "\"ቤት\" = house, \"-ዎ\" = your (polite).",
        "explainFr": "« ቤት » = maison, « -ዎ » = votre (poli)."
      },
      {
        "id": "am-k2a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Jebena, the clay coffee pot\" in Amharic?",
        "questionFr": "Comment dit-on « Jebena, la cafetière en terre » en amharique ?",
        "correctAnswer": "ጀበና",
        "options": [
          "ይግቡ",
          "ጀበና",
          "እዚህ ይቀመጡ",
          "ጎረቤት"
        ],
        "explain": "\"ጀበና\" = the round clay pot the coffee (ቡና) is brewed in for guests.",
        "explainFr": "« ጀበና » = la cafetière ronde en terre où l'on fait le café (ቡና) pour les invités."
      },
      {
        "id": "am-k2a1-q14",
        "type": "multiple-choice",
        "question": "Which word means \"guest\"?",
        "questionFr": "Quel mot veut dire « invité » ?",
        "correctAnswer": "እንግዳ",
        "options": [
          "እንግዳ",
          "ጋሽ",
          "ጓደኛ",
          "ልጅ"
        ]
      },
      {
        "id": "am-k2a1-q15",
        "type": "type-answer",
        "question": "Type \"Guest, stranger\" in Amharic",
        "questionFr": "Écris « Invité, étranger » en amharique",
        "correctAnswer": "እንግዳ",
        "explain": "\"እንግዳ\" = Guest, stranger.",
        "explainFr": "« እንግዳ » = Invité, étranger."
      },
      {
        "id": "am-k2a1-q16",
        "type": "type-answer",
        "question": "Type \"Come in (polite)\" in Amharic",
        "questionFr": "Écris « Entrez » en amharique",
        "correctAnswer": "ይግቡ",
        "explain": "\"ይግቡ\" = Come in (polite).",
        "explainFr": "« ይግቡ » = Entrez."
      },
      {
        "id": "am-k2a1-q17",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"እንግዳ፣ ወደዚህ ይምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « እንግዳ፣ ወደዚህ ይምጡ። »",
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
        "explain": "Meron calls the guest over: you!",
        "explainFr": "Meron appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "እንግዳ፣ ወደዚህ ይምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Sit here\" in Amharic?",
        "questionFr": "Comment dit-on « Asseyez-vous ici » en amharique ?",
        "correctAnswer": "እዚህ ይቀመጡ",
        "options": [
          "እንግዳ",
          "ጎረቤት",
          "እዚህ ይቀመጡ",
          "ይግቡ"
        ],
        "explain": "\"እዚህ\" = here, \"ይቀመጡ\" = sit (polite).",
        "explainFr": "« እዚህ » = ici, « ይቀመጡ » = asseyez-vous."
      },
      {
        "id": "am-k2a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Come in (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Entrez » en amharique ?",
        "correctAnswer": "ይግቡ",
        "options": [
          "ጎረቤት",
          "ቤትዎ",
          "ይግቡ",
          "እንግዳ"
        ],
        "explain": "\"ይግቡ\" = Come in (polite).",
        "explainFr": "« ይግቡ » = Entrez."
      },
      {
        "id": "am-k2a1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Neighbour\" in Amharic?",
        "questionFr": "Comment dit-on « Voisin » en amharique ?",
        "correctAnswer": "ጎረቤት",
        "options": [
          "ጎረቤት",
          "ቤትዎ",
          "እንግዳ",
          "እዚህ ይቀመጡ"
        ],
        "explain": "\"ጎረቤት\" = Neighbour.",
        "explainFr": "« ጎረቤት » = Voisin."
      }
    ]
  },
  {
    "id": "am-k2a-2",
    "stageId": "amharic-stage-2",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "በጣም አመሰግናለሁ, ምንም አይደለም: thanks and you are welcome",
    "titleFr": "በጣም አመሰግናለሁ, ምንም አይደለም : merci et de rien",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2a2-q1",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እባክዎ ውሃ ይስጡኝ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እባክዎ ውሃ ይስጡኝ። »",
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
        "explain": "\"እባክዎ ውሃ ይስጡኝ\" = please give me water: the grandfather asks.",
        "explainFr": "« እባክዎ ውሃ ይስጡኝ » = donnez-moi de l'eau, s'il vous plaît : le grand-père demande.",
        "act": {
          "scene": "obi",
          "line": "እባክዎ ውሃ ይስጡኝ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2a2-q2",
        "type": "multiple-choice",
        "question": "What does \"በጣም አመሰግናለሁ\" mean?",
        "questionFr": "Que veut dire « በጣም አመሰግናለሁ » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Kolo, roasted barley",
          "Bread",
          "It is nothing, you're welcome",
          "Thank you very much"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Kolo, orge grillée",
          "Pain",
          "Ce n'est rien, de rien",
          "Merci beaucoup"
        ],
        "explain": "\"በጣም\" = very: thank you very much.",
        "explainFr": "« በጣም » = très : merci beaucoup."
      },
      {
        "id": "am-k2a2-q3",
        "type": "multiple-choice",
        "question": "What does \"ምንም አይደለም\" mean?",
        "questionFr": "Que veut dire « ምንም አይደለም » ?",
        "correctAnswer": "It is nothing, you're welcome",
        "options": [
          "Bread",
          "It is nothing, you're welcome",
          "Kolo, roasted barley",
          "Thank you very much"
        ],
        "correctAnswerFr": "Ce n'est rien, de rien",
        "optionsFr": [
          "Pain",
          "Ce n'est rien, de rien",
          "Kolo, orge grillée",
          "Merci beaucoup"
        ],
        "explain": "\"ምንም\" = nothing, \"አይደለም\" = it is not: it is nothing.",
        "explainFr": "« ምንም » = rien, « አይደለም » = ce n'est pas : ce n'est rien."
      },
      {
        "id": "am-k2a2-q4",
        "type": "multiple-choice",
        "question": "What does \"ዳቦ\" mean?",
        "questionFr": "Que veut dire « ዳቦ » ?",
        "correctAnswer": "Bread",
        "options": [
          "It is nothing, you're welcome",
          "Kolo, roasted barley",
          "Thank you very much",
          "Bread"
        ],
        "correctAnswerFr": "Pain",
        "optionsFr": [
          "Ce n'est rien, de rien",
          "Kolo, orge grillée",
          "Merci beaucoup",
          "Pain"
        ],
        "explain": "\"ዳቦ\" = Bread.",
        "explainFr": "« ዳቦ » = Pain."
      },
      {
        "id": "am-k2a2-q5",
        "type": "multiple-choice",
        "question": "The grandfather thanks you: \"በጣም አመሰግናለሁ!\" What do you answer?",
        "questionFr": "Le grand-père te remercie : « በጣም አመሰግናለሁ ! » Que réponds-tu ?",
        "correctAnswer": "ምንም አይደለም",
        "options": [
          "ምንም አይደለም",
          "በጣም አመሰግናለሁ",
          "እንደምን አደሩ",
          "ይግቡ"
        ],
        "explain": "\"ምንም አይደለም\" = it is nothing, you are welcome.",
        "explainFr": "« ምንም አይደለም » = ce n'est rien, de rien.",
        "talk": {
          "who": "elder",
          "line": "በጣም አመሰግናለሁ!",
          "wave": true,
          "reply": "ምንም አይደለም!"
        }
      },
      {
        "id": "am-k2a2-q6",
        "type": "multiple-choice",
        "question": "What does \"ይስጡኝ\" mean?",
        "questionFr": "Que veut dire « ይስጡኝ » ?",
        "correctAnswer": "Give me (polite)",
        "options": [
          "Take (polite)",
          "Thank you very much",
          "Give me (polite)",
          "Bread"
        ],
        "correctAnswerFr": "Donnez-moi",
        "optionsFr": [
          "Prenez",
          "Merci beaucoup",
          "Donnez-moi",
          "Pain"
        ],
        "explain": "\"ይስጡኝ\" = Give me (polite).",
        "explainFr": "« ይስጡኝ » = Donnez-moi."
      },
      {
        "id": "am-k2a2-q7",
        "type": "multiple-choice",
        "question": "What does \"ይውሰዱ\" mean?",
        "questionFr": "Que veut dire « ይውሰዱ » ?",
        "correctAnswer": "Take (polite)",
        "options": [
          "Take (polite)",
          "Kolo, roasted barley",
          "Bread",
          "Give me (polite)"
        ],
        "correctAnswerFr": "Prenez",
        "optionsFr": [
          "Prenez",
          "Kolo, orge grillée",
          "Pain",
          "Donnez-moi"
        ],
        "explain": "\"ይውሰዱ\" = Take (polite).",
        "explainFr": "« ይውሰዱ » = Prenez."
      },
      {
        "id": "am-k2a2-q8",
        "type": "multiple-choice",
        "question": "What does \"ቆሎ\" mean?",
        "questionFr": "Que veut dire « ቆሎ » ?",
        "correctAnswer": "Kolo, roasted barley",
        "options": [
          "Kolo, roasted barley",
          "Bread",
          "It is nothing, you're welcome",
          "Take (polite)"
        ],
        "correctAnswerFr": "Kolo, orge grillée",
        "optionsFr": [
          "Kolo, orge grillée",
          "Pain",
          "Ce n'est rien, de rien",
          "Prenez"
        ],
        "explain": "\"ቆሎ\" = roasted barley (and chickpeas), the snack served with coffee.",
        "explainFr": "« ቆሎ » = orge grillée (et pois chiches), le grignotage servi avec le café."
      },
      {
        "id": "am-k2a2-q9",
        "type": "multiple-choice",
        "question": "Meron asks: \"አንድ ዳቦ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « አንድ ዳቦ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"አንድ ዳቦ ይስጡኝ\" = give me one loaf of bread. \"አንድ\" = one.",
        "explainFr": "« አንድ ዳቦ ይስጡኝ » = donnez-moi un pain. « አንድ » = un.",
        "act": {
          "scene": "obi",
          "line": "አንድ ዳቦ ይስጡኝ።",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "am-k2a2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Kolo, roasted barley\" in Amharic?",
        "questionFr": "Comment dit-on « Kolo, orge grillée » en amharique ?",
        "correctAnswer": "ቆሎ",
        "options": [
          "ቆሎ",
          "በጣም አመሰግናለሁ",
          "ምንም አይደለም",
          "ይስጡኝ"
        ],
        "explain": "\"ቆሎ\" = roasted barley (and chickpeas), the snack served with coffee.",
        "explainFr": "« ቆሎ » = orge grillée (et pois chiches), le grignotage servi avec le café."
      },
      {
        "id": "am-k2a2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Give me (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Donnez-moi » en amharique ?",
        "correctAnswer": "ይስጡኝ",
        "options": [
          "በጣም አመሰግናለሁ",
          "ዳቦ",
          "ምንም አይደለም",
          "ይስጡኝ"
        ],
        "explain": "\"ይስጡኝ\" = Give me (polite).",
        "explainFr": "« ይስጡኝ » = Donnez-moi."
      },
      {
        "id": "am-k2a2-q12",
        "type": "type-answer",
        "question": "Type \"It is nothing, you're welcome\" in Amharic",
        "questionFr": "Écris « Ce n'est rien, de rien » en amharique",
        "correctAnswer": "ምንም አይደለም",
        "explain": "\"ምንም\" = nothing, \"አይደለም\" = it is not: it is nothing.",
        "explainFr": "« ምንም » = rien, « አይደለም » = ce n'est pas : ce n'est rien."
      },
      {
        "id": "am-k2a2-q13",
        "type": "multiple-choice",
        "question": "Dawit holds out a bowl of kolo: \"ቆሎ ይውሰዱ!\" What does he say?",
        "questionFr": "Dawit tend un bol de kolo : « ቆሎ ይውሰዱ ! » Que dit-il ?",
        "correctAnswer": "Take some kolo!",
        "options": [
          "Take some kolo!",
          "Give me the kolo!",
          "The kolo is gone!",
          "Go home!"
        ],
        "correctAnswerFr": "Prenez du kolo !",
        "optionsFr": [
          "Prenez du kolo !",
          "Donnez-moi le kolo !",
          "Il n'y a plus de kolo !",
          "Rentrez !"
        ],
        "talk": {
          "who": "ugo",
          "line": "ቆሎ ይውሰዱ!",
          "reply": "አመሰግናለሁ!"
        }
      },
      {
        "id": "am-k2a2-q14",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Amharic",
        "questionFr": "Écris « Merci beaucoup » en amharique",
        "correctAnswer": "በጣም አመሰግናለሁ",
        "explain": "\"በጣም\" = very: thank you very much.",
        "explainFr": "« በጣም » = très : merci beaucoup."
      },
      {
        "id": "am-k2a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Bread\" in Amharic?",
        "questionFr": "Comment dit-on « Pain » en amharique ?",
        "correctAnswer": "ዳቦ",
        "options": [
          "ዳቦ",
          "በጣም አመሰግናለሁ",
          "ምንም አይደለም",
          "ቆሎ"
        ],
        "explain": "\"ዳቦ\" = Bread.",
        "explainFr": "« ዳቦ » = Pain."
      },
      {
        "id": "am-k2a2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"It is nothing, you're welcome\" in Amharic?",
        "questionFr": "Comment dit-on « Ce n'est rien, de rien » en amharique ?",
        "correctAnswer": "ምንም አይደለም",
        "options": [
          "ይውሰዱ",
          "ይስጡኝ",
          "ቆሎ",
          "ምንም አይደለም"
        ],
        "explain": "\"ምንም\" = nothing, \"አይደለም\" = it is not: it is nothing.",
        "explainFr": "« ምንም » = rien, « አይደለም » = ce n'est pas : ce n'est rien."
      },
      {
        "id": "am-k2a2-q17",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ቅርጫቱን ይውሰዱ።\"",
        "questionFr": "Fais ce que dit Meron : « ቅርጫቱን ይውሰዱ። »",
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
        "explain": "Help her: take the basket.",
        "explainFr": "Aide-la : prends le panier.",
        "act": {
          "scene": "obi",
          "line": "ቅርጫቱን ይውሰዱ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2a2-q18",
        "type": "type-answer",
        "question": "Type \"Bread\" in Amharic",
        "questionFr": "Écris « Pain » en amharique",
        "correctAnswer": "ዳቦ",
        "explain": "\"ዳቦ\" = Bread.",
        "explainFr": "« ዳቦ » = Pain."
      },
      {
        "id": "am-k2a2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Amharic?",
        "questionFr": "Comment dit-on « Merci beaucoup » en amharique ?",
        "correctAnswer": "በጣም አመሰግናለሁ",
        "options": [
          "ምንም አይደለም",
          "ይስጡኝ",
          "በጣም አመሰግናለሁ",
          "ይውሰዱ"
        ],
        "explain": "\"በጣም\" = very: thank you very much.",
        "explainFr": "« በጣም » = très : merci beaucoup."
      },
      {
        "id": "am-k2a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Take (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Prenez » en amharique ?",
        "correctAnswer": "ይውሰዱ",
        "options": [
          "በጣም አመሰግናለሁ",
          "ዳቦ",
          "ምንም አይደለም",
          "ይውሰዱ"
        ],
        "explain": "\"ይውሰዱ\" = Take (polite).",
        "explainFr": "« ይውሰዱ » = Prenez."
      }
    ]
  },
  {
    "id": "am-k2a-3",
    "stageId": "amharic-stage-2",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "ይቅርታ! Saying sorry",
    "titleFr": "ይቅርታ ! Demander pardon",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2a3-q1",
        "type": "multiple-choice",
        "question": "What does \"ተሳሳትኩ\" mean?",
        "questionFr": "Que veut dire « ተሳሳትኩ » ?",
        "correctAnswer": "I made a mistake",
        "options": [
          "It fell",
          "Be careful (polite)",
          "Sorry, forgive me",
          "I made a mistake"
        ],
        "correctAnswerFr": "Je me suis trompé",
        "optionsFr": [
          "Il est tombé",
          "Faites attention",
          "Pardon, excusez-moi",
          "Je me suis trompé"
        ],
        "explain": "\"ተሳሳትኩ\" = I made a mistake.",
        "explainFr": "« ተሳሳትኩ » = Je me suis trompé."
      },
      {
        "id": "am-k2a3-q2",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ቅርጫቱ ወደቀ! ያንሱት።\"",
        "questionFr": "Fais ce que dit Meron : « ቅርጫቱ ወደቀ! ያንሱት። »",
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
        "explain": "\"ወደቀ\" = it fell; \"ያንሱት\" = pick it up (polite).",
        "explainFr": "« ወደቀ » = c'est tombé ; « ያንሱት » = ramassez-le.",
        "act": {
          "scene": "obi",
          "line": "ቅርጫቱ ወደቀ! ያንሱት።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2a3-q3",
        "type": "multiple-choice",
        "question": "What does \"ወደቀ\" mean?",
        "questionFr": "Que veut dire « ወደቀ » ?",
        "correctAnswer": "It fell",
        "options": [
          "It fell",
          "Be careful (polite)",
          "Sorry, forgive me",
          "Take heart (to a girl)"
        ],
        "correctAnswerFr": "Il est tombé",
        "optionsFr": [
          "Il est tombé",
          "Faites attention",
          "Pardon, excusez-moi",
          "Courage (à une fille)"
        ],
        "explain": "\"ወደቀ\" = It fell.",
        "explainFr": "« ወደቀ » = Il est tombé."
      },
      {
        "id": "am-k2a3-q4",
        "type": "multiple-choice",
        "question": "What does \"ይቅርታ\" mean?",
        "questionFr": "Que veut dire « ይቅርታ » ?",
        "correctAnswer": "Sorry, forgive me",
        "options": [
          "Sorry, forgive me",
          "It fell",
          "No problem",
          "Take heart (to a girl)"
        ],
        "correctAnswerFr": "Pardon, excusez-moi",
        "optionsFr": [
          "Pardon, excusez-moi",
          "Il est tombé",
          "Pas de problème",
          "Courage (à une fille)"
        ],
        "explain": "\"ይቅርታ\" = Sorry, forgive me.",
        "explainFr": "« ይቅርታ » = Pardon, excusez-moi."
      },
      {
        "id": "am-k2a3-q5",
        "type": "multiple-choice",
        "question": "You give the grandfather salt instead of water. What do you say?",
        "questionFr": "Tu donnes du sel au grand-père au lieu de l'eau. Que dis-tu ?",
        "correctAnswer": "ተሳሳትኩ፣ ይቅርታ",
        "options": [
          "ተሳሳትኩ፣ ይቅርታ",
          "ችግር የለም",
          "በጣም አመሰግናለሁ",
          "እንኳን ደህና መጡ"
        ],
        "explain": "\"ተሳሳትኩ\" = I made a mistake; \"ይቅርታ\" = sorry, forgive me.",
        "explainFr": "« ተሳሳትኩ » = je me suis trompé ; « ይቅርታ » = pardon."
      },
      {
        "id": "am-k2a3-q6",
        "type": "multiple-choice",
        "question": "What does \"ችግር የለም\" mean?",
        "questionFr": "Que veut dire « ችግር የለም » ?",
        "correctAnswer": "No problem",
        "options": [
          "Be careful (polite)",
          "It fell",
          "Sorry, forgive me",
          "No problem"
        ],
        "correctAnswerFr": "Pas de problème",
        "optionsFr": [
          "Faites attention",
          "Il est tombé",
          "Pardon, excusez-moi",
          "Pas de problème"
        ],
        "explain": "\"ችግር\" = problem, \"የለም\" = there is not.",
        "explainFr": "« ችግር » = problème, « የለም » = il n'y a pas."
      },
      {
        "id": "am-k2a3-q7",
        "type": "multiple-choice",
        "question": "What does \"ይጠንቀቁ\" mean?",
        "questionFr": "Que veut dire « ይጠንቀቁ » ?",
        "correctAnswer": "Be careful (polite)",
        "options": [
          "Sorry, forgive me",
          "No problem",
          "Be careful (polite)",
          "It fell"
        ],
        "correctAnswerFr": "Faites attention",
        "optionsFr": [
          "Pardon, excusez-moi",
          "Pas de problème",
          "Faites attention",
          "Il est tombé"
        ],
        "explain": "\"ይጠንቀቁ\" = Be careful (polite).",
        "explainFr": "« ይጠንቀቁ » = Faites attention."
      },
      {
        "id": "am-k2a3-q8",
        "type": "multiple-choice",
        "question": "What does \"አይዞሽ\" mean?",
        "questionFr": "Que veut dire « አይዞሽ » ?",
        "correctAnswer": "Take heart (to a girl)",
        "options": [
          "Sorry, forgive me",
          "No problem",
          "Take heart (to a girl)",
          "Be careful (polite)"
        ],
        "correctAnswerFr": "Courage (à une fille)",
        "optionsFr": [
          "Pardon, excusez-moi",
          "Pas de problème",
          "Courage (à une fille)",
          "Faites attention"
        ],
        "explain": "\"አይዞሽ\" to a girl, \"አይዞህ\" to a boy: when someone is hurt or sad.",
        "explainFr": "« አይዞሽ » à une fille, « አይዞህ » à un garçon : quand quelqu'un a mal ou est triste."
      },
      {
        "id": "am-k2a3-q9",
        "type": "multiple-choice",
        "question": "The grandfather answers \"ችግር የለም።\" What does he mean?",
        "questionFr": "Le grand-père répond « ችግር የለም። » Que veut-il dire ?",
        "correctAnswer": "No problem",
        "options": [
          "No problem",
          "Go away",
          "Bring more",
          "Sit down"
        ],
        "correctAnswerFr": "Pas de problème",
        "optionsFr": [
          "Pas de problème",
          "Va-t-en",
          "Apporte encore",
          "Assieds-toi"
        ],
        "talk": {
          "who": "elder",
          "line": "ችግር የለም።"
        }
      },
      {
        "id": "am-k2a3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"It fell\" in Amharic?",
        "questionFr": "Comment dit-on « Il est tombé » en amharique ?",
        "correctAnswer": "ወደቀ",
        "options": [
          "ወደቀ",
          "ችግር የለም",
          "ይቅርታ",
          "ተሳሳትኩ"
        ],
        "explain": "\"ወደቀ\" = It fell.",
        "explainFr": "« ወደቀ » = Il est tombé."
      },
      {
        "id": "am-k2a3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Take heart (to a girl)\" in Amharic?",
        "questionFr": "Comment dit-on « Courage (à une fille) » en amharique ?",
        "correctAnswer": "አይዞሽ",
        "options": [
          "ወደቀ",
          "ተሳሳትኩ",
          "ይቅርታ",
          "አይዞሽ"
        ],
        "explain": "\"አይዞሽ\" to a girl, \"አይዞህ\" to a boy: when someone is hurt or sad.",
        "explainFr": "« አይዞሽ » à une fille, « አይዞህ » à un garçon : quand quelqu'un a mal ou est triste."
      },
      {
        "id": "am-k2a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry, forgive me\" in Amharic?",
        "questionFr": "Comment dit-on « Pardon, excusez-moi » en amharique ?",
        "correctAnswer": "ይቅርታ",
        "options": [
          "ችግር የለም",
          "ይቅርታ",
          "አይዞሽ",
          "ወደቀ"
        ],
        "explain": "\"ይቅርታ\" = Sorry, forgive me.",
        "explainFr": "« ይቅርታ » = Pardon, excusez-moi."
      },
      {
        "id": "am-k2a3-q13",
        "type": "multiple-choice",
        "question": "Meron cuts her hand. What do you say?",
        "questionFr": "Meron se coupe la main. Que dis-tu ?",
        "correctAnswer": "አይዞሽ",
        "options": [
          "አይዞሽ",
          "ተሳሳትኩ",
          "እንኳን ደህና መጡ",
          "ይውሰዱ"
        ],
        "explain": "\"አይዞሽ\" = take heart, to a girl. \"ይቅርታ\" = sorry, for your own mistake.",
        "explainFr": "« አይዞሽ » = courage, à une fille. « ይቅርታ » = pardon, pour ta propre erreur."
      },
      {
        "id": "am-k2a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"No problem\" in Amharic?",
        "questionFr": "Comment dit-on « Pas de problème » en amharique ?",
        "correctAnswer": "ችግር የለም",
        "options": [
          "ችግር የለም",
          "ይቅርታ",
          "አይዞሽ",
          "ወደቀ"
        ],
        "explain": "\"ችግር\" = problem, \"የለም\" = there is not.",
        "explainFr": "« ችግር » = problème, « የለም » = il n'y a pas."
      },
      {
        "id": "am-k2a3-q15",
        "type": "type-answer",
        "question": "Type \"It fell\" in Amharic",
        "questionFr": "Écris « Il est tombé » en amharique",
        "correctAnswer": "ወደቀ",
        "explain": "\"ወደቀ\" = It fell.",
        "explainFr": "« ወደቀ » = Il est tombé."
      },
      {
        "id": "am-k2a3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Be careful (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Faites attention » en amharique ?",
        "correctAnswer": "ይጠንቀቁ",
        "options": [
          "ችግር የለም",
          "ወደቀ",
          "ይቅርታ",
          "ይጠንቀቁ"
        ],
        "explain": "\"ይጠንቀቁ\" = Be careful (polite).",
        "explainFr": "« ይጠንቀቁ » = Faites attention."
      },
      {
        "id": "am-k2a3-q17",
        "type": "multiple-choice",
        "question": "The floor is slippery. Dawit says \"ይጠንቀቁ!\" What does he mean?",
        "questionFr": "Le sol est glissant. Dawit dit « ይጠንቀቁ ! » Que veut-il dire ?",
        "correctAnswer": "Be careful!",
        "options": [
          "Be careful!",
          "Run!",
          "Sit down!",
          "Thank you!"
        ],
        "correctAnswerFr": "Faites attention !",
        "optionsFr": [
          "Faites attention !",
          "Courez !",
          "Asseyez-vous !",
          "Merci !"
        ],
        "talk": {
          "who": "ugo",
          "line": "ይጠንቀቁ!"
        }
      },
      {
        "id": "am-k2a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Amharic?",
        "questionFr": "Comment dit-on « Je me suis trompé » en amharique ?",
        "correctAnswer": "ተሳሳትኩ",
        "options": [
          "ተሳሳትኩ",
          "ይቅርታ",
          "ወደቀ",
          "ይጠንቀቁ"
        ],
        "explain": "\"ተሳሳትኩ\" = I made a mistake.",
        "explainFr": "« ተሳሳትኩ » = Je me suis trompé."
      },
      {
        "id": "am-k2a3-q19",
        "type": "type-answer",
        "question": "Type \"Sorry, forgive me\" in Amharic",
        "questionFr": "Écris « Pardon, excusez-moi » en amharique",
        "correctAnswer": "ይቅርታ",
        "explain": "\"ይቅርታ\" = Sorry, forgive me.",
        "explainFr": "« ይቅርታ » = Pardon, excusez-moi."
      },
      {
        "id": "am-k2a3-q20",
        "type": "type-answer",
        "question": "Type \"I made a mistake\" in Amharic",
        "questionFr": "Écris « Je me suis trompé » en amharique",
        "correctAnswer": "ተሳሳትኩ",
        "explain": "\"ተሳሳትኩ\" = I made a mistake.",
        "explainFr": "« ተሳሳትኩ » = Je me suis trompé."
      }
    ]
  },
  {
    "id": "am-k2a-4",
    "stageId": "amharic-stage-2",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "ይነሱ! ይጨፍሩ! Yonas's kebero and the eskista",
    "titleFr": "ይነሱ ! ይጨፍሩ ! Le kebero de Yonas et l'eskista",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2a4-q1",
        "type": "multiple-choice",
        "question": "Yonas beats his kebero. What is a kebero?",
        "questionFr": "Yonas frappe son kebero. Qu'est-ce qu'un kebero ?",
        "correctAnswer": "A drum",
        "options": [
          "A drum",
          "A flute",
          "A cooking pot",
          "A chair"
        ],
        "correctAnswerFr": "Un tambour",
        "optionsFr": [
          "Un tambour",
          "Une flûte",
          "Une marmite",
          "Une chaise"
        ]
      },
      {
        "id": "am-k2a4-q2",
        "type": "multiple-choice",
        "question": "What does \"ከበሮ\" mean?",
        "questionFr": "Que veut dire « ከበሮ » ?",
        "correctAnswer": "Kebero (drum)",
        "options": [
          "Go (polite)",
          "Dance (polite)",
          "Kebero (drum)",
          "Eskista (shoulder dance)"
        ],
        "correctAnswerFr": "Kebero (tambour)",
        "optionsFr": [
          "Allez",
          "Dansez",
          "Kebero (tambour)",
          "Eskista (danse des épaules)"
        ],
        "explain": "\"ከበሮ\" = the big two-headed drum, played at church feasts and weddings.",
        "explainFr": "« ከበሮ » = le grand tambour à deux peaux, joué aux fêtes d'église et aux mariages."
      },
      {
        "id": "am-k2a4-q3",
        "type": "multiple-choice",
        "question": "What does \"እስክስታ\" mean?",
        "questionFr": "Que veut dire « እስክስታ » ?",
        "correctAnswer": "Eskista (shoulder dance)",
        "options": [
          "Now",
          "Eskista (shoulder dance)",
          "Dance (polite)",
          "Go (polite)"
        ],
        "correctAnswerFr": "Eskista (danse des épaules)",
        "optionsFr": [
          "Maintenant",
          "Eskista (danse des épaules)",
          "Dansez",
          "Allez"
        ],
        "explain": "\"እስክስታ\" = the Amhara dance where the shoulders shake and bounce.",
        "explainFr": "« እስክስታ » = la danse amhara où les épaules tremblent et rebondissent."
      },
      {
        "id": "am-k2a4-q4",
        "type": "multiple-choice",
        "question": "Do what Yonas says: \"ይነሱ!\"",
        "questionFr": "Fais ce que dit Yonas : « ይነሱ! »",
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
        "explain": "\"ይነሱ\" = stand up.",
        "explainFr": "« ይነሱ » = levez-vous.",
        "act": {
          "scene": "obi",
          "line": "ይነሱ!",
          "npc": "obinna",
          "start": {
            "seated": true
          }
        }
      },
      {
        "id": "am-k2a4-q5",
        "type": "multiple-choice",
        "question": "What does \"ጭፈራ\" mean?",
        "questionFr": "Que veut dire « ጭፈራ » ?",
        "correctAnswer": "Dancing",
        "options": [
          "Dancing",
          "Eskista (shoulder dance)",
          "Now",
          "Song"
        ],
        "correctAnswerFr": "La danse",
        "optionsFr": [
          "La danse",
          "Eskista (danse des épaules)",
          "Maintenant",
          "Chanson"
        ],
        "explain": "\"ጭፈራ\" = Dancing.",
        "explainFr": "« ጭፈራ » = La danse."
      },
      {
        "id": "am-k2a4-q6",
        "type": "multiple-choice",
        "question": "What does \"ዘፈን\" mean?",
        "questionFr": "Que veut dire « ዘፈን » ?",
        "correctAnswer": "Song",
        "options": [
          "Eskista (shoulder dance)",
          "Song",
          "Now",
          "Go (polite)"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Eskista (danse des épaules)",
          "Chanson",
          "Maintenant",
          "Allez"
        ],
        "explain": "\"ዘፈን\" = Song.",
        "explainFr": "« ዘፈን » = Chanson."
      },
      {
        "id": "am-k2a4-q7",
        "type": "multiple-choice",
        "question": "Do what Yonas says: \"ወደዚህ ይምጡ!\"",
        "questionFr": "Fais ce que dit Yonas : « ወደዚህ ይምጡ! »",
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
        "explain": "\"ወደዚህ ይምጡ\" = come here.",
        "explainFr": "« ወደዚህ ይምጡ » = venez ici.",
        "act": {
          "scene": "obi",
          "line": "ወደዚህ ይምጡ!",
          "npc": "obinna"
        }
      },
      {
        "id": "am-k2a4-q8",
        "type": "multiple-choice",
        "question": "What does \"ይጨፍሩ\" mean?",
        "questionFr": "Que veut dire « ይጨፍሩ » ?",
        "correctAnswer": "Dance (polite)",
        "options": [
          "Dance (polite)",
          "Song",
          "Go (polite)",
          "Dancing"
        ],
        "correctAnswerFr": "Dansez",
        "optionsFr": [
          "Dansez",
          "Chanson",
          "Allez",
          "La danse"
        ],
        "explain": "\"ይጨፍሩ\" = Dance (polite).",
        "explainFr": "« ይጨፍሩ » = Dansez."
      },
      {
        "id": "am-k2a4-q9",
        "type": "multiple-choice",
        "question": "What does \"ይሂዱ\" mean?",
        "questionFr": "Que veut dire « ይሂዱ » ?",
        "correctAnswer": "Go (polite)",
        "options": [
          "Kebero (drum)",
          "Dancing",
          "Go (polite)",
          "Song"
        ],
        "correctAnswerFr": "Allez",
        "optionsFr": [
          "Kebero (tambour)",
          "La danse",
          "Allez",
          "Chanson"
        ],
        "explain": "\"ይሂዱ\" = Go (polite).",
        "explainFr": "« ይሂዱ » = Allez."
      },
      {
        "id": "am-k2a4-q10",
        "type": "multiple-choice",
        "question": "Do what Yonas says: \"ወደ ቀኝ ይሂዱ!\"",
        "questionFr": "Fais ce que dit Yonas : « ወደ ቀኝ ይሂዱ! »",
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
        "explain": "\"ወደ ቀኝ ይሂዱ\" = go to the right.",
        "explainFr": "« ወደ ቀኝ ይሂዱ » = allez à droite.",
        "act": {
          "scene": "obi",
          "line": "ወደ ቀኝ ይሂዱ!",
          "npc": "obinna"
        }
      },
      {
        "id": "am-k2a4-q11",
        "type": "multiple-choice",
        "question": "What does \"አሁን\" mean?",
        "questionFr": "Que veut dire « አሁን » ?",
        "correctAnswer": "Now",
        "options": [
          "Dancing",
          "Now",
          "Kebero (drum)",
          "Dance (polite)"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "La danse",
          "Maintenant",
          "Kebero (tambour)",
          "Dansez"
        ],
        "explain": "\"አሁን\" = Now.",
        "explainFr": "« አሁን » = Maintenant."
      },
      {
        "id": "am-k2a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Dance (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Dansez » en amharique ?",
        "correctAnswer": "ይጨፍሩ",
        "options": [
          "ይጨፍሩ",
          "ዘፈን",
          "ከበሮ",
          "ይሂዱ"
        ],
        "explain": "\"ይጨፍሩ\" = Dance (polite).",
        "explainFr": "« ይጨፍሩ » = Dansez."
      },
      {
        "id": "am-k2a4-q13",
        "type": "multiple-choice",
        "question": "Do what Yonas says: \"ወደ ግራ ይሂዱ!\"",
        "questionFr": "Fais ce que dit Yonas : « ወደ ግራ ይሂዱ! »",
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
        "explain": "\"ወደ ግራ ይሂዱ\" = go to the left.",
        "explainFr": "« ወደ ግራ ይሂዱ » = allez à gauche.",
        "act": {
          "scene": "obi",
          "line": "ወደ ግራ ይሂዱ!",
          "npc": "obinna"
        }
      },
      {
        "id": "am-k2a4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Go (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Allez » en amharique ?",
        "correctAnswer": "ይሂዱ",
        "options": [
          "ይጨፍሩ",
          "ይሂዱ",
          "ዘፈን",
          "እስክስታ"
        ],
        "explain": "\"ይሂዱ\" = Go (polite).",
        "explainFr": "« ይሂዱ » = Allez."
      },
      {
        "id": "am-k2a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Dancing\" in Amharic?",
        "questionFr": "Comment dit-on « La danse » en amharique ?",
        "correctAnswer": "ጭፈራ",
        "options": [
          "ዘፈን",
          "አሁን",
          "ይጨፍሩ",
          "ጭፈራ"
        ],
        "explain": "\"ጭፈራ\" = Dancing.",
        "explainFr": "« ጭፈራ » = La danse."
      },
      {
        "id": "am-k2a4-q16",
        "type": "multiple-choice",
        "question": "Do what Yonas says: \"እስክስታ ይጨፍሩ!\"",
        "questionFr": "Fais ce que dit Yonas : « እስክስታ ይጨፍሩ! »",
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
        "explain": "\"ይጨፍሩ\" = dance! Shake your shoulders: eskista.",
        "explainFr": "« ይጨፍሩ » = dansez ! Les épaules : l'eskista.",
        "act": {
          "scene": "obi",
          "line": "እስክስታ ይጨፍሩ!",
          "npc": "obinna"
        }
      },
      {
        "id": "am-k2a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Eskista (shoulder dance)\" in Amharic?",
        "questionFr": "Comment dit-on « Eskista (danse des épaules) » en amharique ?",
        "correctAnswer": "እስክስታ",
        "options": [
          "ጭፈራ",
          "አሁን",
          "ይሂዱ",
          "እስክስታ"
        ],
        "explain": "\"እስክስታ\" = the Amhara dance where the shoulders shake and bounce.",
        "explainFr": "« እስክስታ » = la danse amhara où les épaules tremblent et rebondissent."
      },
      {
        "id": "am-k2a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Song\" in Amharic?",
        "questionFr": "Comment dit-on « Chanson » en amharique ?",
        "correctAnswer": "ዘፈን",
        "options": [
          "እስክስታ",
          "ዘፈን",
          "አሁን",
          "ከበሮ"
        ],
        "explain": "\"ዘፈን\" = Song.",
        "explainFr": "« ዘፈን » = Chanson."
      },
      {
        "id": "am-k2a4-q19",
        "type": "multiple-choice",
        "question": "Do what Yonas says: \"ጎበዝ! አሁን ይቀመጡ።\"",
        "questionFr": "Fais ce que dit Yonas : « ጎበዝ! አሁን ይቀመጡ። »",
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
        "explain": "\"አሁን\" = now; \"ይቀመጡ\" = sit down.",
        "explainFr": "« አሁን » = maintenant ; « ይቀመጡ » = asseyez-vous.",
        "act": {
          "scene": "obi",
          "line": "ጎበዝ! አሁን ይቀመጡ።",
          "npc": "obinna"
        }
      },
      {
        "id": "am-k2a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Kebero (drum)\" in Amharic?",
        "questionFr": "Comment dit-on « Kebero (tambour) » en amharique ?",
        "correctAnswer": "ከበሮ",
        "options": [
          "ዘፈን",
          "ከበሮ",
          "ይሂዱ",
          "ይጨፍሩ"
        ],
        "explain": "\"ከበሮ\" = the big two-headed drum, played at church feasts and weddings.",
        "explainFr": "« ከበሮ » = le grand tambour à deux peaux, joué aux fêtes d'église et aux mariages."
      }
    ]
  },
  {
    "id": "am-k2a-5",
    "stageId": "amharic-stage-2",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the grandfather's chest",
    "titleFr": "Révision : le coffre du grand-père",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2a5-q1",
        "type": "multiple-choice",
        "question": "Meron asks: \"አንድ ዳቦ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « አንድ ዳቦ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"አንድ ዳቦ ይስጡኝ\" = give me one loaf of bread. \"አንድ\" = one.",
        "explainFr": "« አንድ ዳቦ ይስጡኝ » = donnez-moi un pain. « አንድ » = un.",
        "act": {
          "scene": "obi",
          "line": "አንድ ዳቦ ይስጡኝ።",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "am-k2a5-q2",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"እንግዳ፣ ወደዚህ ይምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « እንግዳ፣ ወደዚህ ይምጡ። »",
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
        "explain": "Meron calls the guest over: you!",
        "explainFr": "Meron appelle l'invité : toi !",
        "act": {
          "scene": "obi",
          "line": "እንግዳ፣ ወደዚህ ይምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2a5-q3",
        "type": "multiple-choice",
        "question": "You give the grandfather salt instead of water. What do you say?",
        "questionFr": "Tu donnes du sel au grand-père au lieu de l'eau. Que dis-tu ?",
        "correctAnswer": "ተሳሳትኩ፣ ይቅርታ",
        "options": [
          "ተሳሳትኩ፣ ይቅርታ",
          "ችግር የለም",
          "በጣም አመሰግናለሁ",
          "እንኳን ደህና መጡ"
        ],
        "explain": "\"ተሳሳትኩ\" = I made a mistake; \"ይቅርታ\" = sorry, forgive me.",
        "explainFr": "« ተሳሳትኩ » = je me suis trompé ; « ይቅርታ » = pardon."
      },
      {
        "id": "am-k2a5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Sit here\" in Amharic?",
        "questionFr": "Comment dit-on « Asseyez-vous ici » en amharique ?",
        "correctAnswer": "እዚህ ይቀመጡ",
        "options": [
          "እንግዳ",
          "ጎረቤት",
          "እዚህ ይቀመጡ",
          "ይግቡ"
        ],
        "explain": "\"እዚህ\" = here, \"ይቀመጡ\" = sit (polite).",
        "explainFr": "« እዚህ » = ici, « ይቀመጡ » = asseyez-vous."
      },
      {
        "id": "am-k2a5-q5",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ቅርጫቱ ወደቀ! ያንሱት።\"",
        "questionFr": "Fais ce que dit Meron : « ቅርጫቱ ወደቀ! ያንሱት። »",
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
        "explain": "\"ወደቀ\" = it fell; \"ያንሱት\" = pick it up (polite).",
        "explainFr": "« ወደቀ » = c'est tombé ; « ያንሱት » = ramassez-le.",
        "act": {
          "scene": "obi",
          "line": "ቅርጫቱ ወደቀ! ያንሱት።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2a5-q6",
        "type": "multiple-choice",
        "question": "What does \"ይጨፍሩ\" mean?",
        "questionFr": "Que veut dire « ይጨፍሩ » ?",
        "correctAnswer": "Dance (polite)",
        "options": [
          "Dance (polite)",
          "Song",
          "Go (polite)",
          "Dancing"
        ],
        "correctAnswerFr": "Dansez",
        "optionsFr": [
          "Dansez",
          "Chanson",
          "Allez",
          "La danse"
        ],
        "explain": "\"ይጨፍሩ\" = Dance (polite).",
        "explainFr": "« ይጨፍሩ » = Dansez."
      },
      {
        "id": "am-k2a5-q7",
        "type": "type-answer",
        "question": "Type \"Guest, stranger\" in Amharic",
        "questionFr": "Écris « Invité, étranger » en amharique",
        "correctAnswer": "እንግዳ",
        "explain": "\"እንግዳ\" = Guest, stranger.",
        "explainFr": "« እንግዳ » = Invité, étranger."
      },
      {
        "id": "am-k2a5-q8",
        "type": "multiple-choice",
        "question": "What does \"ችግር የለም\" mean?",
        "questionFr": "Que veut dire « ችግር የለም » ?",
        "correctAnswer": "No problem",
        "options": [
          "Be careful (polite)",
          "It fell",
          "Sorry, forgive me",
          "No problem"
        ],
        "correctAnswerFr": "Pas de problème",
        "optionsFr": [
          "Faites attention",
          "Il est tombé",
          "Pardon, excusez-moi",
          "Pas de problème"
        ],
        "explain": "\"ችግር\" = problem, \"የለም\" = there is not.",
        "explainFr": "« ችግር » = problème, « የለም » = il n'y a pas."
      },
      {
        "id": "am-k2a5-q9",
        "type": "multiple-choice",
        "question": "What does \"እዚህ ይቀመጡ\" mean?",
        "questionFr": "Que veut dire « እዚህ ይቀመጡ » ?",
        "correctAnswer": "Sit here",
        "options": [
          "Your house (polite)",
          "Jebena, the clay coffee pot",
          "Come in (polite)",
          "Sit here"
        ],
        "correctAnswerFr": "Asseyez-vous ici",
        "optionsFr": [
          "Votre maison",
          "Jebena, la cafetière en terre",
          "Entrez",
          "Asseyez-vous ici"
        ],
        "explain": "\"እዚህ\" = here, \"ይቀመጡ\" = sit (polite).",
        "explainFr": "« እዚህ » = ici, « ይቀመጡ » = asseyez-vous."
      },
      {
        "id": "am-k2a5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry, forgive me\" in Amharic?",
        "questionFr": "Comment dit-on « Pardon, excusez-moi » en amharique ?",
        "correctAnswer": "ይቅርታ",
        "options": [
          "ችግር የለም",
          "ይቅርታ",
          "አይዞሽ",
          "ወደቀ"
        ],
        "explain": "\"ይቅርታ\" = Sorry, forgive me.",
        "explainFr": "« ይቅርታ » = Pardon, excusez-moi."
      },
      {
        "id": "am-k2a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Amharic?",
        "questionFr": "Comment dit-on « Merci beaucoup » en amharique ?",
        "correctAnswer": "በጣም አመሰግናለሁ",
        "options": [
          "ምንም አይደለም",
          "ይስጡኝ",
          "በጣም አመሰግናለሁ",
          "ይውሰዱ"
        ],
        "explain": "\"በጣም\" = very: thank you very much.",
        "explainFr": "« በጣም » = très : merci beaucoup."
      },
      {
        "id": "am-k2a5-q12",
        "type": "multiple-choice",
        "question": "What does \"ቆሎ\" mean?",
        "questionFr": "Que veut dire « ቆሎ » ?",
        "correctAnswer": "Kolo, roasted barley",
        "options": [
          "Kolo, roasted barley",
          "Bread",
          "It is nothing, you're welcome",
          "Take (polite)"
        ],
        "correctAnswerFr": "Kolo, orge grillée",
        "optionsFr": [
          "Kolo, orge grillée",
          "Pain",
          "Ce n'est rien, de rien",
          "Prenez"
        ],
        "explain": "\"ቆሎ\" = roasted barley (and chickpeas), the snack served with coffee.",
        "explainFr": "« ቆሎ » = orge grillée (et pois chiches), le grignotage servi avec le café."
      },
      {
        "id": "am-k2a5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Give me (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Donnez-moi » en amharique ?",
        "correctAnswer": "ይስጡኝ",
        "options": [
          "በጣም አመሰግናለሁ",
          "ዳቦ",
          "ምንም አይደለም",
          "ይስጡኝ"
        ],
        "explain": "\"ይስጡኝ\" = Give me (polite).",
        "explainFr": "« ይስጡኝ » = Donnez-moi."
      },
      {
        "id": "am-k2a5-q14",
        "type": "multiple-choice",
        "question": "Yonas beats his kebero. What is a kebero?",
        "questionFr": "Yonas frappe son kebero. Qu'est-ce qu'un kebero ?",
        "correctAnswer": "A drum",
        "options": [
          "A drum",
          "A flute",
          "A cooking pot",
          "A chair"
        ],
        "correctAnswerFr": "Un tambour",
        "optionsFr": [
          "Un tambour",
          "Une flûte",
          "Une marmite",
          "Une chaise"
        ]
      },
      {
        "id": "am-k2a5-q15",
        "type": "multiple-choice",
        "question": "What does \"ይሂዱ\" mean?",
        "questionFr": "Que veut dire « ይሂዱ » ?",
        "correctAnswer": "Go (polite)",
        "options": [
          "Kebero (drum)",
          "Dancing",
          "Go (polite)",
          "Song"
        ],
        "correctAnswerFr": "Allez",
        "optionsFr": [
          "Kebero (tambour)",
          "La danse",
          "Allez",
          "Chanson"
        ],
        "explain": "\"ይሂዱ\" = Go (polite).",
        "explainFr": "« ይሂዱ » = Allez."
      },
      {
        "id": "am-k2a5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Take (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Prenez » en amharique ?",
        "correctAnswer": "ይውሰዱ",
        "options": [
          "በጣም አመሰግናለሁ",
          "ዳቦ",
          "ምንም አይደለም",
          "ይውሰዱ"
        ],
        "explain": "\"ይውሰዱ\" = Take (polite).",
        "explainFr": "« ይውሰዱ » = Prenez."
      },
      {
        "id": "am-k2a5-q17",
        "type": "multiple-choice",
        "question": "Do what Yonas says: \"ወደ ግራ ይሂዱ!\"",
        "questionFr": "Fais ce que dit Yonas : « ወደ ግራ ይሂዱ! »",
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
        "explain": "\"ወደ ግራ ይሂዱ\" = go to the left.",
        "explainFr": "« ወደ ግራ ይሂዱ » = allez à gauche.",
        "act": {
          "scene": "obi",
          "line": "ወደ ግራ ይሂዱ!",
          "npc": "obinna"
        }
      },
      {
        "id": "am-k2a5-q18",
        "type": "multiple-choice",
        "question": "What does \"ወደቀ\" mean?",
        "questionFr": "Que veut dire « ወደቀ » ?",
        "correctAnswer": "It fell",
        "options": [
          "It fell",
          "Be careful (polite)",
          "Sorry, forgive me",
          "Take heart (to a girl)"
        ],
        "correctAnswerFr": "Il est tombé",
        "optionsFr": [
          "Il est tombé",
          "Faites attention",
          "Pardon, excusez-moi",
          "Courage (à une fille)"
        ],
        "explain": "\"ወደቀ\" = It fell.",
        "explainFr": "« ወደቀ » = Il est tombé."
      },
      {
        "id": "am-k2a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Eskista (shoulder dance)\" in Amharic?",
        "questionFr": "Comment dit-on « Eskista (danse des épaules) » en amharique ?",
        "correctAnswer": "እስክስታ",
        "options": [
          "ጭፈራ",
          "አሁን",
          "ይሂዱ",
          "እስክስታ"
        ],
        "explain": "\"እስክስታ\" = the Amhara dance where the shoulders shake and bounce.",
        "explainFr": "« እስክስታ » = la danse amhara où les épaules tremblent et rebondissent."
      },
      {
        "id": "am-k2a5-q20",
        "type": "multiple-choice",
        "question": "What does \"ይግቡ\" mean?",
        "questionFr": "Que veut dire « ይግቡ » ?",
        "correctAnswer": "Come in (polite)",
        "options": [
          "Jebena, the clay coffee pot",
          "Neighbour",
          "Come in (polite)",
          "Your house (polite)"
        ],
        "correctAnswerFr": "Entrez",
        "optionsFr": [
          "Jebena, la cafetière en terre",
          "Voisin",
          "Entrez",
          "Votre maison"
        ],
        "explain": "\"ይግቡ\" = Come in (polite).",
        "explainFr": "« ይግቡ » = Entrez."
      }
    ]
  },
  {
    "id": "am-k2a-6",
    "stageId": "amharic-stage-2",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "ቡና: the coffee ceremony",
    "titleFr": "ቡና : la cérémonie du café",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2a6-q1",
        "type": "multiple-choice",
        "question": "Evening at Gash Tesfaye's house. He asks \"እንደምን አመሹ? ሰላም ነው?\" What do you answer?",
        "questionFr": "Le soir chez Gash Tesfaye. Il demande « እንደምን አመሹ ? ሰላም ነው ? » Que réponds-tu ?",
        "correctAnswer": "ደህና ነኝ፣ ጋሽ",
        "options": [
          "ደህና ነኝ፣ ጋሽ",
          "ደህና ነኝ፣ ጓደኛዬ",
          "ደህና እደሩ",
          "ይውሰዱ"
        ],
        "talk": {
          "who": "elder",
          "line": "እንደምን አመሹ? ሰላም ነው?",
          "wave": true,
          "reply": "ደህና ነኝ፣ ጋሽ!"
        }
      },
      {
        "id": "am-k2a6-q2",
        "type": "type-answer",
        "question": "Type \"Bread\" in Amharic",
        "questionFr": "Écris « Pain » en amharique",
        "correctAnswer": "ዳቦ",
        "explain": "\"ዳቦ\" = Bread.",
        "explainFr": "« ዳቦ » = Pain."
      },
      {
        "id": "am-k2a6-q3",
        "type": "multiple-choice",
        "question": "Meron cuts her hand. What do you say?",
        "questionFr": "Meron se coupe la main. Que dis-tu ?",
        "correctAnswer": "አይዞሽ",
        "options": [
          "አይዞሽ",
          "ተሳሳትኩ",
          "እንኳን ደህና መጡ",
          "ይውሰዱ"
        ],
        "explain": "\"አይዞሽ\" = take heart, to a girl. \"ይቅርታ\" = sorry, for your own mistake.",
        "explainFr": "« አይዞሽ » = courage, à une fille. « ይቅርታ » = pardon, pour ta propre erreur."
      },
      {
        "id": "am-k2a6-q4",
        "type": "multiple-choice",
        "question": "Meron makes coffee (ቡና) for the guests. How many cups does each guest drink?",
        "questionFr": "Meron fait le café (ቡና) pour les invités. Combien de tasses boit chaque invité ?",
        "correctAnswer": "Three: abol, tona, bereka",
        "options": [
          "Three: abol, tona, bereka",
          "One, very fast",
          "None: coffee is only for elders",
          "Ten"
        ],
        "correctAnswerFr": "Trois : abol, tona, bereka",
        "optionsFr": [
          "Trois : abol, tona, bereka",
          "Une, très vite",
          "Aucune : le café est pour les anciens",
          "Dix"
        ],
        "explain": "The coffee ceremony: the beans are roasted, the smoke is offered to the guests, ground and brewed in the jebena, then poured three times: abol, tona, bereka (the blessing). Kolo is served with it.",
        "explainFr": "La cérémonie du café : on torréfie les grains, on offre la fumée aux invités, on moud et on infuse dans la jebena, puis on sert trois fois : abol, tona, bereka (la bénédiction). On sert du kolo avec."
      },
      {
        "id": "am-k2a6-q5",
        "type": "multiple-choice",
        "question": "Yonas beats his kebero. What is a kebero?",
        "questionFr": "Yonas frappe son kebero. Qu'est-ce qu'un kebero ?",
        "correctAnswer": "A drum",
        "options": [
          "A drum",
          "A flute",
          "A cooking pot",
          "A chair"
        ],
        "correctAnswerFr": "Un tambour",
        "optionsFr": [
          "Un tambour",
          "Une flûte",
          "Une marmite",
          "Une chaise"
        ]
      },
      {
        "id": "am-k2a6-q6",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እዚህ ይቀመጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እዚህ ይቀመጡ። »",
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
          "line": "እዚህ ይቀመጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2a6-q7",
        "type": "multiple-choice",
        "question": "What does \"ወደቀ\" mean?",
        "questionFr": "Que veut dire « ወደቀ » ?",
        "correctAnswer": "It fell",
        "options": [
          "It fell",
          "Be careful (polite)",
          "Sorry, forgive me",
          "Take heart (to a girl)"
        ],
        "correctAnswerFr": "Il est tombé",
        "optionsFr": [
          "Il est tombé",
          "Faites attention",
          "Pardon, excusez-moi",
          "Courage (à une fille)"
        ],
        "explain": "\"ወደቀ\" = It fell.",
        "explainFr": "« ወደቀ » = Il est tombé."
      },
      {
        "id": "am-k2a6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Come in (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Entrez » en amharique ?",
        "correctAnswer": "ይግቡ",
        "options": [
          "ጎረቤት",
          "ቤትዎ",
          "ይግቡ",
          "እንግዳ"
        ],
        "explain": "\"ይግቡ\" = Come in (polite).",
        "explainFr": "« ይግቡ » = Entrez."
      },
      {
        "id": "am-k2a6-q9",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ለእንግዳው ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ለእንግዳው ውሃ ያምጡ። »",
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
          "line": "ለእንግዳው ውሃ ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2a6-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Amharic?",
        "questionFr": "Comment dit-on « Merci beaucoup » en amharique ?",
        "correctAnswer": "በጣም አመሰግናለሁ",
        "options": [
          "ምንም አይደለም",
          "ይስጡኝ",
          "በጣም አመሰግናለሁ",
          "ይውሰዱ"
        ],
        "explain": "\"በጣም\" = very: thank you very much.",
        "explainFr": "« በጣም » = très : merci beaucoup."
      },
      {
        "id": "am-k2a6-q11",
        "type": "multiple-choice",
        "question": "What does \"ቤትዎ\" mean?",
        "questionFr": "Que veut dire « ቤትዎ » ?",
        "correctAnswer": "Your house (polite)",
        "options": [
          "Jebena, the clay coffee pot",
          "Sit here",
          "Your house (polite)",
          "Neighbour"
        ],
        "correctAnswerFr": "Votre maison",
        "optionsFr": [
          "Jebena, la cafetière en terre",
          "Asseyez-vous ici",
          "Votre maison",
          "Voisin"
        ],
        "explain": "\"ቤት\" = house, \"-ዎ\" = your (polite).",
        "explainFr": "« ቤት » = maison, « -ዎ » = votre (poli)."
      },
      {
        "id": "am-k2a6-q12",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks: \"አንድ ዳቦ ይስጡኝ።\" Give the right number.",
        "questionFr": "Gash Tesfaye demande : « አንድ ዳቦ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "The grandfather asks for one loaf.",
        "explainFr": "Le grand-père demande un pain.",
        "act": {
          "scene": "obi",
          "line": "አንድ ዳቦ ይስጡኝ።",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "am-k2a6-q13",
        "type": "type-answer",
        "question": "Type \"It fell\" in Amharic",
        "questionFr": "Écris « Il est tombé » en amharique",
        "correctAnswer": "ወደቀ",
        "explain": "\"ወደቀ\" = It fell.",
        "explainFr": "« ወደቀ » = Il est tombé."
      },
      {
        "id": "am-k2a6-q14",
        "type": "multiple-choice",
        "question": "What does \"እዚህ ይቀመጡ\" mean?",
        "questionFr": "Que veut dire « እዚህ ይቀመጡ » ?",
        "correctAnswer": "Sit here",
        "options": [
          "Your house (polite)",
          "Jebena, the clay coffee pot",
          "Come in (polite)",
          "Sit here"
        ],
        "correctAnswerFr": "Asseyez-vous ici",
        "optionsFr": [
          "Votre maison",
          "Jebena, la cafetière en terre",
          "Entrez",
          "Asseyez-vous ici"
        ],
        "explain": "\"እዚህ\" = here, \"ይቀመጡ\" = sit (polite).",
        "explainFr": "« እዚህ » = ici, « ይቀመጡ » = asseyez-vous."
      },
      {
        "id": "am-k2a6-q15",
        "type": "multiple-choice",
        "question": "Do what Yonas says: \"ይነሱ! እስክስታ!\"",
        "questionFr": "Fais ce que dit Yonas : « ይነሱ! እስክስታ! »",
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
        "explain": "Yonas plays the kebero: dance!",
        "explainFr": "Yonas joue du kebero : danse !",
        "act": {
          "scene": "obi",
          "line": "ይነሱ! እስክስታ!",
          "npc": "obinna"
        }
      },
      {
        "id": "am-k2a6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Neighbour\" in Amharic?",
        "questionFr": "Comment dit-on « Voisin » en amharique ?",
        "correctAnswer": "ጎረቤት",
        "options": [
          "ጎረቤት",
          "ቤትዎ",
          "እንግዳ",
          "እዚህ ይቀመጡ"
        ],
        "explain": "\"ጎረቤት\" = Neighbour.",
        "explainFr": "« ጎረቤት » = Voisin."
      },
      {
        "id": "am-k2a6-q17",
        "type": "multiple-choice",
        "question": "What does \"ይውሰዱ\" mean?",
        "questionFr": "Que veut dire « ይውሰዱ » ?",
        "correctAnswer": "Take (polite)",
        "options": [
          "Take (polite)",
          "Kolo, roasted barley",
          "Bread",
          "Give me (polite)"
        ],
        "correctAnswerFr": "Prenez",
        "optionsFr": [
          "Prenez",
          "Kolo, orge grillée",
          "Pain",
          "Donnez-moi"
        ],
        "explain": "\"ይውሰዱ\" = Take (polite).",
        "explainFr": "« ይውሰዱ » = Prenez."
      },
      {
        "id": "am-k2a6-q18",
        "type": "multiple-choice",
        "question": "You step on Dawit's foot while dancing. What do you say?",
        "questionFr": "Tu marches sur le pied de Dawit en dansant. Que dis-tu ?",
        "correctAnswer": "ይቅርታ",
        "options": [
          "ይቅርታ",
          "እንኳን ደህና መጡ",
          "ይግቡ",
          "ይጨፍሩ"
        ]
      },
      {
        "id": "am-k2a6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Kebero (drum)\" in Amharic?",
        "questionFr": "Comment dit-on « Kebero (tambour) » en amharique ?",
        "correctAnswer": "ከበሮ",
        "options": [
          "ዘፈን",
          "ከበሮ",
          "ይሂዱ",
          "ይጨፍሩ"
        ],
        "explain": "\"ከበሮ\" = the big two-headed drum, played at church feasts and weddings.",
        "explainFr": "« ከበሮ » = le grand tambour à deux peaux, joué aux fêtes d'église et aux mariages."
      },
      {
        "id": "am-k2a6-q20",
        "type": "multiple-choice",
        "question": "What does \"ይጨፍሩ\" mean?",
        "questionFr": "Que veut dire « ይጨፍሩ » ?",
        "correctAnswer": "Dance (polite)",
        "options": [
          "Dance (polite)",
          "Song",
          "Go (polite)",
          "Dancing"
        ],
        "correctAnswerFr": "Dansez",
        "optionsFr": [
          "Dansez",
          "Chanson",
          "Allez",
          "La danse"
        ],
        "explain": "\"ይጨፍሩ\" = Dance (polite).",
        "explainFr": "« ይጨፍሩ » = Dansez."
      }
    ]
  },
  {
    "id": "am-k2a-7",
    "stageId": "amharic-stage-2",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The grandfather's test",
    "titleFr": "L'épreuve du grand-père",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2a7-q1",
        "type": "multiple-choice",
        "question": "The grandfather's test. You arrive while Gash Tesfaye and two old men sit in the shade. What do you do?",
        "questionFr": "L'épreuve du grand-père. Tu arrives quand Gash Tesfaye et deux vieillards sont assis à l'ombre. Que fais-tu ?",
        "correctAnswer": "Bow a little and greet them all, the eldest first",
        "options": [
          "Bow a little and greet them all, the eldest first",
          "Greet only the youngest",
          "Say nothing and sit",
          "Shout from the street"
        ],
        "correctAnswerFr": "T'incliner un peu et les saluer tous, le plus âgé en premier",
        "optionsFr": [
          "T'incliner un peu et les saluer tous, le plus âgé en premier",
          "Saluer seulement le plus jeune",
          "Ne rien dire et s'asseoir",
          "Crier depuis la rue"
        ],
        "explain": "Come close, bow a little and greet them all, the eldest first: \"ጤና ይስጥልኝ\".",
        "explainFr": "Approche, incline-toi un peu et salue-les tous, le plus âgé en premier : « ጤና ይስጥልኝ ».",
        "talk": {
          "who": "elder",
          "line": "እንኳን ደህና መጡ!",
          "wave": true,
          "reply": "ጤና ይስጥልኝ፣ ጋሽ!"
        }
      },
      {
        "id": "am-k2a7-m1",
        "type": "multiple-choice",
        "question": "Yonas beats his kebero. What is a kebero?",
        "questionFr": "Yonas frappe son kebero. Qu'est-ce qu'un kebero ?",
        "correctAnswer": "A drum",
        "options": [
          "A drum",
          "A flute",
          "A cooking pot",
          "A chair"
        ],
        "correctAnswerFr": "Un tambour",
        "optionsFr": [
          "Un tambour",
          "Une flûte",
          "Une marmite",
          "Une chaise"
        ]
      },
      {
        "id": "am-k2a7-m2",
        "type": "multiple-choice",
        "question": "What does \"ወደቀ\" mean?",
        "questionFr": "Que veut dire « ወደቀ » ?",
        "correctAnswer": "It fell",
        "options": [
          "It fell",
          "Be careful (polite)",
          "Sorry, forgive me",
          "Take heart (to a girl)"
        ],
        "correctAnswerFr": "Il est tombé",
        "optionsFr": [
          "Il est tombé",
          "Faites attention",
          "Pardon, excusez-moi",
          "Courage (à une fille)"
        ],
        "explain": "\"ወደቀ\" = It fell.",
        "explainFr": "« ወደቀ » = Il est tombé."
      },
      {
        "id": "am-k2a7-m3",
        "type": "multiple-choice",
        "question": "What does \"አሁን\" mean?",
        "questionFr": "Que veut dire « አሁን » ?",
        "correctAnswer": "Now",
        "options": [
          "Dancing",
          "Now",
          "Kebero (drum)",
          "Dance (polite)"
        ],
        "correctAnswerFr": "Maintenant",
        "optionsFr": [
          "La danse",
          "Maintenant",
          "Kebero (tambour)",
          "Dansez"
        ],
        "explain": "\"አሁን\" = Now.",
        "explainFr": "« አሁን » = Maintenant."
      },
      {
        "id": "am-k2a7-m4",
        "type": "type-answer",
        "question": "Type \"Guest, stranger\" in Amharic",
        "questionFr": "Écris « Invité, étranger » en amharique",
        "correctAnswer": "እንግዳ",
        "explain": "\"እንግዳ\" = Guest, stranger.",
        "explainFr": "« እንግዳ » = Invité, étranger."
      },
      {
        "id": "am-k2a7-m5",
        "type": "multiple-choice",
        "question": "What does \"ዘፈን\" mean?",
        "questionFr": "Que veut dire « ዘፈን » ?",
        "correctAnswer": "Song",
        "options": [
          "Eskista (shoulder dance)",
          "Song",
          "Now",
          "Go (polite)"
        ],
        "correctAnswerFr": "Chanson",
        "optionsFr": [
          "Eskista (danse des épaules)",
          "Chanson",
          "Maintenant",
          "Allez"
        ],
        "explain": "\"ዘፈን\" = Song.",
        "explainFr": "« ዘፈን » = Chanson."
      },
      {
        "id": "am-k2a7-m6",
        "type": "multiple-choice",
        "question": "What does \"በጣም አመሰግናለሁ\" mean?",
        "questionFr": "Que veut dire « በጣም አመሰግናለሁ » ?",
        "correctAnswer": "Thank you very much",
        "options": [
          "Kolo, roasted barley",
          "Bread",
          "It is nothing, you're welcome",
          "Thank you very much"
        ],
        "correctAnswerFr": "Merci beaucoup",
        "optionsFr": [
          "Kolo, orge grillée",
          "Pain",
          "Ce n'est rien, de rien",
          "Merci beaucoup"
        ],
        "explain": "\"በጣም\" = very: thank you very much.",
        "explainFr": "« በጣም » = très : merci beaucoup."
      },
      {
        "id": "am-k2a7-m7",
        "type": "multiple-choice",
        "question": "What does \"ጭፈራ\" mean?",
        "questionFr": "Que veut dire « ጭፈራ » ?",
        "correctAnswer": "Dancing",
        "options": [
          "Dancing",
          "Eskista (shoulder dance)",
          "Now",
          "Song"
        ],
        "correctAnswerFr": "La danse",
        "optionsFr": [
          "La danse",
          "Eskista (danse des épaules)",
          "Maintenant",
          "Chanson"
        ],
        "explain": "\"ጭፈራ\" = Dancing.",
        "explainFr": "« ጭፈራ » = La danse."
      },
      {
        "id": "am-k2a7-m8",
        "type": "multiple-choice",
        "question": "What does \"ችግር የለም\" mean?",
        "questionFr": "Que veut dire « ችግር የለም » ?",
        "correctAnswer": "No problem",
        "options": [
          "Be careful (polite)",
          "It fell",
          "Sorry, forgive me",
          "No problem"
        ],
        "correctAnswerFr": "Pas de problème",
        "optionsFr": [
          "Faites attention",
          "Il est tombé",
          "Pardon, excusez-moi",
          "Pas de problème"
        ],
        "explain": "\"ችግር\" = problem, \"የለም\" = there is not.",
        "explainFr": "« ችግር » = problème, « የለም » = il n'y a pas."
      },
      {
        "id": "am-k2a7-m9",
        "type": "multiple-choice",
        "question": "What does \"እዚህ ይቀመጡ\" mean?",
        "questionFr": "Que veut dire « እዚህ ይቀመጡ » ?",
        "correctAnswer": "Sit here",
        "options": [
          "Your house (polite)",
          "Jebena, the clay coffee pot",
          "Come in (polite)",
          "Sit here"
        ],
        "correctAnswerFr": "Asseyez-vous ici",
        "optionsFr": [
          "Votre maison",
          "Jebena, la cafetière en terre",
          "Entrez",
          "Asseyez-vous ici"
        ],
        "explain": "\"እዚህ\" = here, \"ይቀመጡ\" = sit (polite).",
        "explainFr": "« እዚህ » = ici, « ይቀመጡ » = asseyez-vous."
      },
      {
        "id": "am-k2a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Sorry, forgive me\" in Amharic?",
        "questionFr": "Comment dit-on « Pardon, excusez-moi » en amharique ?",
        "correctAnswer": "ይቅርታ",
        "options": [
          "ችግር የለም",
          "ይቅርታ",
          "አይዞሽ",
          "ወደቀ"
        ],
        "explain": "\"ይቅርታ\" = Sorry, forgive me.",
        "explainFr": "« ይቅርታ » = Pardon, excusez-moi."
      },
      {
        "id": "am-k2a7-m11",
        "type": "type-answer",
        "question": "Type \"Thank you very much\" in Amharic",
        "questionFr": "Écris « Merci beaucoup » en amharique",
        "correctAnswer": "በጣም አመሰግናለሁ",
        "explain": "\"በጣም\" = very: thank you very much.",
        "explainFr": "« በጣም » = très : merci beaucoup."
      },
      {
        "id": "am-k2a7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Thank you very much\" in Amharic?",
        "questionFr": "Comment dit-on « Merci beaucoup » en amharique ?",
        "correctAnswer": "በጣም አመሰግናለሁ",
        "options": [
          "ምንም አይደለም",
          "ይስጡኝ",
          "በጣም አመሰግናለሁ",
          "ይውሰዱ"
        ],
        "explain": "\"በጣም\" = very: thank you very much.",
        "explainFr": "« በጣም » = très : merci beaucoup."
      },
      {
        "id": "am-k2a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Bread\" in Amharic?",
        "questionFr": "Comment dit-on « Pain » en amharique ?",
        "correctAnswer": "ዳቦ",
        "options": [
          "ዳቦ",
          "በጣም አመሰግናለሁ",
          "ምንም አይደለም",
          "ቆሎ"
        ],
        "explain": "\"ዳቦ\" = Bread.",
        "explainFr": "« ዳቦ » = Pain."
      },
      {
        "id": "am-k2a7-m14",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks: \"አንድ ዳቦ ይስጡኝ።\" Give the right number.",
        "questionFr": "Gash Tesfaye demande : « አንድ ዳቦ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "The grandfather asks for one loaf.",
        "explainFr": "Le grand-père demande un pain.",
        "act": {
          "scene": "obi",
          "line": "አንድ ዳቦ ይስጡኝ።",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "am-k2a7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"I made a mistake\" in Amharic?",
        "questionFr": "Comment dit-on « Je me suis trompé » en amharique ?",
        "correctAnswer": "ተሳሳትኩ",
        "options": [
          "ተሳሳትኩ",
          "ይቅርታ",
          "ወደቀ",
          "ይጠንቀቁ"
        ],
        "explain": "\"ተሳሳትኩ\" = I made a mistake.",
        "explainFr": "« ተሳሳትኩ » = Je me suis trompé."
      },
      {
        "id": "am-k2a7-m16",
        "type": "multiple-choice",
        "question": "Which word means \"guest\"?",
        "questionFr": "Quel mot veut dire « invité » ?",
        "correctAnswer": "እንግዳ",
        "options": [
          "እንግዳ",
          "ጋሽ",
          "ጓደኛ",
          "ልጅ"
        ]
      },
      {
        "id": "am-k2a7-m17",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እዚህ ይቀመጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እዚህ ይቀመጡ። »",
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
          "line": "እዚህ ይቀመጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2a7-m18",
        "type": "multiple-choice",
        "question": "What does \"ጀበና\" mean?",
        "questionFr": "Que veut dire « ጀበና » ?",
        "correctAnswer": "Jebena, the clay coffee pot",
        "options": [
          "Jebena, the clay coffee pot",
          "Guest, stranger",
          "Come in (polite)",
          "Sit here"
        ],
        "correctAnswerFr": "Jebena, la cafetière en terre",
        "optionsFr": [
          "Jebena, la cafetière en terre",
          "Invité, étranger",
          "Entrez",
          "Asseyez-vous ici"
        ],
        "explain": "\"ጀበና\" = the round clay pot the coffee (ቡና) is brewed in for guests.",
        "explainFr": "« ጀበና » = la cafetière ronde en terre où l'on fait le café (ቡና) pour les invités."
      },
      {
        "id": "am-k2a7-q20",
        "type": "multiple-choice",
        "question": "The grandfather: \"ጨዋ ልጅ ነዎት!\" What are you?",
        "questionFr": "Le grand-père : « ጨዋ ልጅ ነዎት ! » Que es-tu ?",
        "correctAnswer": "A well-mannered child",
        "options": [
          "A well-mannered child",
          "A hungry child",
          "A late child",
          "A lost child"
        ],
        "correctAnswerFr": "Un enfant bien élevé",
        "optionsFr": [
          "Un enfant bien élevé",
          "Un enfant affamé",
          "Un enfant en retard",
          "Un enfant perdu"
        ],
        "explain": "\"ጨዋ ልጅ\" = a polite, well-brought-up child. Your title for this stage!",
        "explainFr": "« ጨዋ ልጅ » = un enfant poli, bien élevé. Ton titre !",
        "talk": {
          "who": "elder",
          "line": "ጎበዝ! ጨዋ ልጅ ነዎት!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "am-k2b-1",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "ማን? ምን? Who and what",
    "titleFr": "ማን ? ምን ? Qui et quoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2b1-q1",
        "type": "multiple-choice",
        "question": "Someone knocks. The grandfather asks \"ማን መጣ?\" What does he want to know?",
        "questionFr": "On frappe. Le grand-père demande « ማን መጣ ? » Que veut-il savoir ?",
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
          "line": "ማን መጣ?",
          "reply": "እኔ ነኝ!"
        }
      },
      {
        "id": "am-k2b1-q2",
        "type": "multiple-choice",
        "question": "What does \"ማን?\" mean?",
        "questionFr": "Que veut dire « ማን? » ?",
        "correctAnswer": "Who?",
        "options": [
          "It is true",
          "What?",
          "Who came?",
          "Who?"
        ],
        "correctAnswerFr": "Qui ?",
        "optionsFr": [
          "C'est vrai",
          "Quoi ?",
          "Qui est venu ?",
          "Qui ?"
        ],
        "explain": "\"ማን?\" = Who?",
        "explainFr": "« ማን? » = Qui ?"
      },
      {
        "id": "am-k2b1-q3",
        "type": "multiple-choice",
        "question": "What does \"ምን?\" mean?",
        "questionFr": "Que veut dire « ምን? » ?",
        "correctAnswer": "What?",
        "options": [
          "It is true",
          "Who came?",
          "What?",
          "What is it?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "C'est vrai",
          "Qui est venu ?",
          "Quoi ?",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"ምን?\" = What?",
        "explainFr": "« ምን? » = Quoi ?"
      },
      {
        "id": "am-k2b1-q4",
        "type": "multiple-choice",
        "question": "Dawit holds up a drum. \"ምንድን ነው?\" What is the answer?",
        "questionFr": "Dawit montre un tambour. « ምንድን ነው ? » Quelle est la réponse ?",
        "correctAnswer": "ከበሮ ነው",
        "options": [
          "ከበሮ ነው",
          "ዳቦ ነው",
          "ውሃ ነው",
          "ወንበር ነው"
        ],
        "talk": {
          "who": "ugo",
          "line": "ምንድን ነው?"
        }
      },
      {
        "id": "am-k2b1-q5",
        "type": "multiple-choice",
        "question": "What does \"ምንድን ነው?\" mean?",
        "questionFr": "Que veut dire « ምንድን ነው? » ?",
        "correctAnswer": "What is it?",
        "options": [
          "It is true",
          "What is it?",
          "Who?",
          "It is me"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "C'est vrai",
          "Qu'est-ce que c'est ?",
          "Qui ?",
          "C'est moi"
        ],
        "explain": "\"ምንድን\" = what, \"ነው\" = is it.",
        "explainFr": "« ምንድን » = quoi, « ነው » = est-ce."
      },
      {
        "id": "am-k2b1-q6",
        "type": "multiple-choice",
        "question": "What does \"ማን መጣ?\" mean?",
        "questionFr": "Que veut dire « ማን መጣ? » ?",
        "correctAnswer": "Who came?",
        "options": [
          "What is it?",
          "Who came?",
          "Who?",
          "What?"
        ],
        "correctAnswerFr": "Qui est venu ?",
        "optionsFr": [
          "Qu'est-ce que c'est ?",
          "Qui est venu ?",
          "Qui ?",
          "Quoi ?"
        ],
        "explain": "\"መጣ\" = he came.",
        "explainFr": "« መጣ » = il est venu."
      },
      {
        "id": "am-k2b1-q7",
        "type": "multiple-choice",
        "question": "What does \"እኔ ነኝ\" mean?",
        "questionFr": "Que veut dire « እኔ ነኝ » ?",
        "correctAnswer": "It is me",
        "options": [
          "It is me",
          "It is true",
          "Who came?",
          "What?"
        ],
        "correctAnswerFr": "C'est moi",
        "optionsFr": [
          "C'est moi",
          "C'est vrai",
          "Qui est venu ?",
          "Quoi ?"
        ],
        "explain": "\"እኔ\" = I, \"ነኝ\" = am.",
        "explainFr": "« እኔ » = je, « ነኝ » = suis."
      },
      {
        "id": "am-k2b1-q8",
        "type": "multiple-choice",
        "question": "Which word asks \"who?\"",
        "questionFr": "Quel mot demande « qui ? »",
        "correctAnswer": "ማን",
        "options": [
          "ማን",
          "ምን",
          "የት",
          "ስንት"
        ]
      },
      {
        "id": "am-k2b1-q9",
        "type": "multiple-choice",
        "question": "What does \"እውነት ነው\" mean?",
        "questionFr": "Que veut dire « እውነት ነው » ?",
        "correctAnswer": "It is true",
        "options": [
          "Who came?",
          "Who?",
          "What?",
          "It is true"
        ],
        "correctAnswerFr": "C'est vrai",
        "optionsFr": [
          "Qui est venu ?",
          "Qui ?",
          "Quoi ?",
          "C'est vrai"
        ],
        "explain": "\"እውነት\" = the truth.",
        "explainFr": "« እውነት » = la vérité."
      },
      {
        "id": "am-k2b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"It is true\" in Amharic?",
        "questionFr": "Comment dit-on « C'est vrai » en amharique ?",
        "correctAnswer": "እውነት ነው",
        "options": [
          "እኔ ነኝ",
          "ማን?",
          "ማን መጣ?",
          "እውነት ነው"
        ],
        "explain": "\"እውነት\" = the truth.",
        "explainFr": "« እውነት » = la vérité."
      },
      {
        "id": "am-k2b1-q11",
        "type": "multiple-choice",
        "question": "Meron: \"ዮናስ ከበሮ ይመታል።\" Dawit answers \"እውነት ነው!\" What does he say?",
        "questionFr": "Meron : « ዮናስ ከበሮ ይመታል። » Dawit répond « እውነት ነው ! » Que dit-il ?",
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
        ],
        "explain": "\"ዮናስ ከበሮ ይመታል\" = Yonas beats the drum. \"እውነት ነው\" = it is true.",
        "explainFr": "« ዮናስ ከበሮ ይመታል » = Yonas bat le tambour. « እውነት ነው » = c'est vrai."
      },
      {
        "id": "am-k2b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Who?\" in Amharic?",
        "questionFr": "Comment dit-on « Qui ? » en amharique ?",
        "correctAnswer": "ማን?",
        "options": [
          "ምን?",
          "እውነት ነው",
          "ማን መጣ?",
          "ማን?"
        ],
        "explain": "\"ማን?\" = Who?",
        "explainFr": "« ማን? » = Qui ?"
      },
      {
        "id": "am-k2b1-q13",
        "type": "type-answer",
        "question": "Type \"Who?\" in Amharic",
        "questionFr": "Écris « Qui ? » en amharique",
        "correctAnswer": "ማን",
        "explain": "\"ማን?\" = Who?",
        "explainFr": "« ማን? » = Qui ?"
      },
      {
        "id": "am-k2b1-q14",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እባክዎ ውሃ ይስጡኝ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እባክዎ ውሃ ይስጡኝ። »",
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
        "explain": "The grandfather is thirsty.",
        "explainFr": "Le grand-père a soif.",
        "act": {
          "scene": "obi",
          "line": "እባክዎ ውሃ ይስጡኝ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"What is it?\" in Amharic?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en amharique ?",
        "correctAnswer": "ምንድን ነው?",
        "options": [
          "ማን?",
          "ምን?",
          "ምንድን ነው?",
          "እውነት ነው"
        ],
        "explain": "\"ምንድን\" = what, \"ነው\" = is it.",
        "explainFr": "« ምንድን » = quoi, « ነው » = est-ce."
      },
      {
        "id": "am-k2b1-q16",
        "type": "type-answer",
        "question": "Type \"What?\" in Amharic",
        "questionFr": "Écris « Quoi ? » en amharique",
        "correctAnswer": "ምን",
        "explain": "\"ምን?\" = What?",
        "explainFr": "« ምን? » = Quoi ?"
      },
      {
        "id": "am-k2b1-q17",
        "type": "type-answer",
        "question": "Ask \"What is it?\"",
        "questionFr": "Demande « Qu'est-ce que c'est ? »",
        "correctAnswer": "ምንድን ነው"
      },
      {
        "id": "am-k2b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Amharic?",
        "questionFr": "Comment dit-on « Quoi ? » en amharique ?",
        "correctAnswer": "ምን?",
        "options": [
          "እውነት ነው",
          "እኔ ነኝ",
          "ምን?",
          "ምንድን ነው?"
        ],
        "explain": "\"ምን?\" = What?",
        "explainFr": "« ምን? » = Quoi ?"
      },
      {
        "id": "am-k2b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Who came?\" in Amharic?",
        "questionFr": "Comment dit-on « Qui est venu ? » en amharique ?",
        "correctAnswer": "ማን መጣ?",
        "options": [
          "እኔ ነኝ",
          "ማን መጣ?",
          "ምንድን ነው?",
          "እውነት ነው"
        ],
        "explain": "\"መጣ\" = he came.",
        "explainFr": "« መጣ » = il est venu."
      },
      {
        "id": "am-k2b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is me\" in Amharic?",
        "questionFr": "Comment dit-on « C'est moi » en amharique ?",
        "correctAnswer": "እኔ ነኝ",
        "options": [
          "ማን መጣ?",
          "ማን?",
          "እውነት ነው",
          "እኔ ነኝ"
        ],
        "explain": "\"እኔ\" = I, \"ነኝ\" = am.",
        "explainFr": "« እኔ » = je, « ነኝ » = suis."
      }
    ]
  },
  {
    "id": "am-k2b-2",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "የት? ወዴት? Where",
    "titleFr": "የት ? ወዴት ? Où",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2b2-q1",
        "type": "multiple-choice",
        "question": "Dawit meets you on the road. What does he ask?",
        "questionFr": "Dawit te croise sur la route. Que demande-t-il ?",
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
          "line": "ወዴት ይሄዳሉ?",
          "reply": "ወደ ቤት እሄዳለሁ!"
        }
      },
      {
        "id": "am-k2b2-q2",
        "type": "multiple-choice",
        "question": "What does \"የት?\" mean?",
        "questionFr": "Que veut dire « የት? » ?",
        "correctAnswer": "Where?",
        "options": [
          "I am going home",
          "Far",
          "Near",
          "Where?"
        ],
        "correctAnswerFr": "Où ?",
        "optionsFr": [
          "Je rentre à la maison",
          "Loin",
          "Près",
          "Où ?"
        ],
        "explain": "\"ገበያው የት ነው?\" = where is the market?",
        "explainFr": "« ገበያው የት ነው ? » = où est le marché ?"
      },
      {
        "id": "am-k2b2-q3",
        "type": "multiple-choice",
        "question": "What does \"ወዴት?\" mean?",
        "questionFr": "Que veut dire « ወዴት? » ?",
        "correctAnswer": "Where to?",
        "options": [
          "Where to?",
          "Where?",
          "Far",
          "I am going home"
        ],
        "correctAnswerFr": "Vers où ?",
        "optionsFr": [
          "Vers où ?",
          "Où ?",
          "Loin",
          "Je rentre à la maison"
        ],
        "explain": "\"ወዴት?\" = Where to?",
        "explainFr": "« ወዴት? » = Vers où ?"
      },
      {
        "id": "am-k2b2-q4",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explainFr": "Où est le marché ? Allez tout droit.",
        "place": {
          "kind": "road",
          "line": "ገበያው የት ነው? በቀጥታ ይሂዱ!"
        }
      },
      {
        "id": "am-k2b2-q5",
        "type": "multiple-choice",
        "question": "What does \"ወዴት ይሄዳሉ?\" mean?",
        "questionFr": "Que veut dire « ወዴት ይሄዳሉ? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Far",
          "Where are you going?",
          "I am going home",
          "Near"
        ],
        "correctAnswerFr": "Où allez-vous ?",
        "optionsFr": [
          "Loin",
          "Où allez-vous ?",
          "Je rentre à la maison",
          "Près"
        ],
        "explain": "\"ይሄዳሉ\" = you are going (polite).",
        "explainFr": "« ይሄዳሉ » = vous allez (poli)."
      },
      {
        "id": "am-k2b2-q6",
        "type": "multiple-choice",
        "question": "What does \"ወደ ቤት እሄዳለሁ\" mean?",
        "questionFr": "Que veut dire « ወደ ቤት እሄዳለሁ » ?",
        "correctAnswer": "I am going home",
        "options": [
          "Where to?",
          "Near",
          "I am going home",
          "Far"
        ],
        "correctAnswerFr": "Je rentre à la maison",
        "optionsFr": [
          "Vers où ?",
          "Près",
          "Je rentre à la maison",
          "Loin"
        ],
        "explain": "\"እሄዳለሁ\" = I go, I am going.",
        "explainFr": "« እሄዳለሁ » = je vais."
      },
      {
        "id": "am-k2b2-q7",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explainFr": "Où est l'école ? Tournez à droite.",
        "place": {
          "kind": "road",
          "line": "ትምህርት ቤቱ የት ነው? ወደ ቀኝ ይታጠፉ!"
        }
      },
      {
        "id": "am-k2b2-q8",
        "type": "multiple-choice",
        "question": "What does \"ቅርብ\" mean?",
        "questionFr": "Que veut dire « ቅርብ » ?",
        "correctAnswer": "Near",
        "options": [
          "Where to?",
          "I am going home",
          "Near",
          "Where?"
        ],
        "correctAnswerFr": "Près",
        "optionsFr": [
          "Vers où ?",
          "Je rentre à la maison",
          "Près",
          "Où ?"
        ],
        "explain": "\"ቅርብ\" = Near.",
        "explainFr": "« ቅርብ » = Près."
      },
      {
        "id": "am-k2b2-q9",
        "type": "multiple-choice",
        "question": "What does \"ሩቅ\" mean?",
        "questionFr": "Que veut dire « ሩቅ » ?",
        "correctAnswer": "Far",
        "options": [
          "Near",
          "Where to?",
          "I am going home",
          "Far"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Près",
          "Vers où ?",
          "Je rentre à la maison",
          "Loin"
        ],
        "explain": "\"ሩቅ\" = Far.",
        "explainFr": "« ሩቅ » = Loin."
      },
      {
        "id": "am-k2b2-q10",
        "type": "multiple-choice",
        "question": "\"ትምህርት ቤቱ ቅርብ ነው።\" Is the school near or far?",
        "questionFr": "« ትምህርት ቤቱ ቅርብ ነው። » L'école est près ou loin ?",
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
        "id": "am-k2b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Where are you going?\" in Amharic?",
        "questionFr": "Comment dit-on « Où allez-vous ? » en amharique ?",
        "correctAnswer": "ወዴት ይሄዳሉ?",
        "options": [
          "ወደ ቤት እሄዳለሁ",
          "ወዴት?",
          "ወዴት ይሄዳሉ?",
          "ቅርብ"
        ],
        "explain": "\"ይሄዳሉ\" = you are going (polite).",
        "explainFr": "« ይሄዳሉ » = vous allez (poli)."
      },
      {
        "id": "am-k2b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Where to?\" in Amharic?",
        "questionFr": "Comment dit-on « Vers où ? » en amharique ?",
        "correctAnswer": "ወዴት?",
        "options": [
          "የት?",
          "ወዴት?",
          "ቅርብ",
          "ሩቅ"
        ],
        "explain": "\"ወዴት?\" = Where to?",
        "explainFr": "« ወዴት? » = Vers où ?"
      },
      {
        "id": "am-k2b2-q13",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explainFr": "Où est la maison ? Tournez à gauche.",
        "place": {
          "kind": "road",
          "line": "ቤቱ የት ነው? ወደ ግራ ይታጠፉ!"
        }
      },
      {
        "id": "am-k2b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Amharic?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en amharique ?",
        "correctAnswer": "ወደ ቤት እሄዳለሁ",
        "options": [
          "ቅርብ",
          "ሩቅ",
          "ወደ ቤት እሄዳለሁ",
          "ወዴት?"
        ],
        "explain": "\"እሄዳለሁ\" = I go, I am going.",
        "explainFr": "« እሄዳለሁ » = je vais."
      },
      {
        "id": "am-k2b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Near\" in Amharic?",
        "questionFr": "Comment dit-on « Près » en amharique ?",
        "correctAnswer": "ቅርብ",
        "options": [
          "ወዴት?",
          "ሩቅ",
          "ቅርብ",
          "የት?"
        ],
        "explain": "\"ቅርብ\" = Near.",
        "explainFr": "« ቅርብ » = Près."
      },
      {
        "id": "am-k2b2-q16",
        "type": "multiple-choice",
        "question": "Addis Ababa is a day away by bus. Is it near or far?",
        "questionFr": "Addis-Abeba est à un jour de bus. Près ou loin ?",
        "correctAnswer": "ሩቅ",
        "options": [
          "ሩቅ",
          "ቅርብ",
          "እዚህ",
          "ቤት"
        ]
      },
      {
        "id": "am-k2b2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Where?\" in Amharic?",
        "questionFr": "Comment dit-on « Où ? » en amharique ?",
        "correctAnswer": "የት?",
        "options": [
          "ሩቅ",
          "ወዴት?",
          "የት?",
          "ቅርብ"
        ],
        "explain": "\"ገበያው የት ነው?\" = where is the market?",
        "explainFr": "« ገበያው የት ነው ? » = où est le marché ?"
      },
      {
        "id": "am-k2b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Amharic?",
        "questionFr": "Comment dit-on « Loin » en amharique ?",
        "correctAnswer": "ሩቅ",
        "options": [
          "ወደ ቤት እሄዳለሁ",
          "የት?",
          "ሩቅ",
          "ወዴት?"
        ],
        "explain": "\"ሩቅ\" = Far.",
        "explainFr": "« ሩቅ » = Loin."
      },
      {
        "id": "am-k2b2-q19",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explainFr": "Rentrez à la maison.",
        "place": {
          "kind": "road",
          "line": "ወደ ቤት ይመለሱ!"
        }
      },
      {
        "id": "am-k2b2-q20",
        "type": "type-answer",
        "question": "Type \"Where?\" in Amharic",
        "questionFr": "Écris « Où ? » en amharique",
        "correctAnswer": "የት",
        "explain": "\"ገበያው የት ነው?\" = where is the market?",
        "explainFr": "« ገበያው የት ነው ? » = où est le marché ?"
      }
    ]
  },
  {
    "id": "am-k2b-3",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "ስንት? Counting the bread",
    "titleFr": "ስንት ? Compter les pains",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2b3-q1",
        "type": "multiple-choice",
        "question": "What does \"ስንት?\" mean?",
        "questionFr": "Que veut dire « ስንት? » ?",
        "correctAnswer": "How many? How much?",
        "options": [
          "Five",
          "Three",
          "How many? How much?",
          "One"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Cinq",
          "Trois",
          "Combien ?",
          "Un"
        ],
        "explain": "\"ስንት?\" = How many? How much?",
        "explainFr": "« ስንት? » = Combien ?"
      },
      {
        "id": "am-k2b3-q2",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks: \"አንድ ዳቦ ይስጡኝ።\" Give the right number.",
        "questionFr": "Gash Tesfaye demande : « አንድ ዳቦ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"አንድ ዳቦ\" = one loaf. The number comes BEFORE the thing.",
        "explainFr": "« አንድ ዳቦ » = un pain. Le nombre vient AVANT la chose.",
        "act": {
          "scene": "obi",
          "line": "አንድ ዳቦ ይስጡኝ።",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "am-k2b3-q3",
        "type": "multiple-choice",
        "question": "What does \"አንድ\" mean?",
        "questionFr": "Que veut dire « አንድ » ?",
        "correctAnswer": "One",
        "options": [
          "Four",
          "Three",
          "One",
          "Two"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Quatre",
          "Trois",
          "Un",
          "Deux"
        ],
        "explain": "\"አንድ ዳቦ\" = one loaf: the number comes BEFORE the thing.",
        "explainFr": "« አንድ ዳቦ » = un pain : le nombre vient AVANT la chose."
      },
      {
        "id": "am-k2b3-q4",
        "type": "multiple-choice",
        "question": "What does \"ሁለት\" mean?",
        "questionFr": "Que veut dire « ሁለት » ?",
        "correctAnswer": "Two",
        "options": [
          "Five",
          "Four",
          "One",
          "Two"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Cinq",
          "Quatre",
          "Un",
          "Deux"
        ],
        "explain": "\"ሁለት ዳቦ\" = two loaves (the thing does not change).",
        "explainFr": "« ሁለት ዳቦ » = deux pains (la chose ne change pas)."
      },
      {
        "id": "am-k2b3-q5",
        "type": "multiple-choice",
        "question": "Meron asks: \"ሁለት ዳቦ ያምጡ።\" Give the right number.",
        "questionFr": "Meron demande : « ሁለት ዳቦ ያምጡ። » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "ሁለት ዳቦ = two loaves.",
        "explainFr": "ሁለት ዳቦ = deux pains.",
        "act": {
          "scene": "obi",
          "line": "ሁለት ዳቦ ያምጡ።",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "am-k2b3-q6",
        "type": "multiple-choice",
        "question": "What does \"ሦስት\" mean?",
        "questionFr": "Que veut dire « ሦስት » ?",
        "correctAnswer": "Three",
        "options": [
          "Five",
          "Four",
          "Three",
          "How many? How much?"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Cinq",
          "Quatre",
          "Trois",
          "Combien ?"
        ],
        "explain": "\"ሦስት\" = Three.",
        "explainFr": "« ሦስት » = Trois."
      },
      {
        "id": "am-k2b3-q7",
        "type": "multiple-choice",
        "question": "What does \"አራት\" mean?",
        "questionFr": "Que veut dire « አራት » ?",
        "correctAnswer": "Four",
        "options": [
          "Two",
          "Three",
          "How many? How much?",
          "Four"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Deux",
          "Trois",
          "Combien ?",
          "Quatre"
        ],
        "explain": "\"አራት\" = Four.",
        "explainFr": "« አራት » = Quatre."
      },
      {
        "id": "am-k2b3-q8",
        "type": "multiple-choice",
        "question": "Dawit asks: \"ሦስት ዳቦ ይስጡኝ።\" Give the right number.",
        "questionFr": "Dawit demande : « ሦስት ዳቦ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "ሦስት ዳቦ = three loaves.",
        "explainFr": "ሦስት ዳቦ = trois pains.",
        "act": {
          "scene": "obi",
          "line": "ሦስት ዳቦ ይስጡኝ።",
          "npc": "ugo",
          "count": "yam"
        }
      },
      {
        "id": "am-k2b3-q9",
        "type": "multiple-choice",
        "question": "What does \"አምስት\" mean?",
        "questionFr": "Que veut dire « አምስት » ?",
        "correctAnswer": "Five",
        "options": [
          "Three",
          "How many? How much?",
          "Five",
          "Four"
        ],
        "correctAnswerFr": "Cinq",
        "optionsFr": [
          "Trois",
          "Combien ?",
          "Cinq",
          "Quatre"
        ],
        "explain": "\"አምስት\" = Five.",
        "explainFr": "« አምስት » = Cinq."
      },
      {
        "id": "am-k2b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Amharic?",
        "questionFr": "Comment dit-on « Trois » en amharique ?",
        "correctAnswer": "ሦስት",
        "options": [
          "ሦስት",
          "አራት",
          "ስንት?",
          "አንድ"
        ],
        "explain": "\"ሦስት\" = Three.",
        "explainFr": "« ሦስት » = Trois."
      },
      {
        "id": "am-k2b3-q11",
        "type": "multiple-choice",
        "question": "Count in Amharic: አንድ, ሁለት, … What comes next?",
        "questionFr": "Compte en amharique : አንድ, ሁለት, … Qu'est-ce qui vient ensuite ?",
        "correctAnswer": "ሦስት",
        "options": [
          "ሦስት",
          "አራት",
          "አምስት",
          "አንድ"
        ]
      },
      {
        "id": "am-k2b3-q12",
        "type": "type-answer",
        "question": "Type \"One\" in Amharic",
        "questionFr": "Écris « Un » en amharique",
        "correctAnswer": "አንድ",
        "explain": "\"አንድ ዳቦ\" = one loaf: the number comes BEFORE the thing.",
        "explainFr": "« አንድ ዳቦ » = un pain : le nombre vient AVANT la chose."
      },
      {
        "id": "am-k2b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Amharic?",
        "questionFr": "Comment dit-on « Quatre » en amharique ?",
        "correctAnswer": "አራት",
        "options": [
          "ሁለት",
          "አራት",
          "ሦስት",
          "አንድ"
        ],
        "explain": "\"አራት\" = Four.",
        "explainFr": "« አራት » = Quatre."
      },
      {
        "id": "am-k2b3-q14",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks: \"አራት ዳቦ እፈልጋለሁ።\" Give the right number.",
        "questionFr": "Gash Tesfaye demande : « አራት ዳቦ እፈልጋለሁ። » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"እፈልጋለሁ\" = I want. አራት ዳቦ = four loaves.",
        "explainFr": "« እፈልጋለሁ » = je veux. አራት ዳቦ = quatre pains.",
        "act": {
          "scene": "obi",
          "line": "አራት ዳቦ እፈልጋለሁ።",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "am-k2b3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How many? How much?\" in Amharic?",
        "questionFr": "Comment dit-on « Combien ? » en amharique ?",
        "correctAnswer": "ስንት?",
        "options": [
          "ሁለት",
          "ስንት?",
          "አንድ",
          "አራት"
        ],
        "explain": "\"ስንት?\" = How many? How much?",
        "explainFr": "« ስንት? » = Combien ?"
      },
      {
        "id": "am-k2b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Five\" in Amharic?",
        "questionFr": "Comment dit-on « Cinq » en amharique ?",
        "correctAnswer": "አምስት",
        "options": [
          "አራት",
          "አንድ",
          "ሁለት",
          "አምስት"
        ],
        "explain": "\"አምስት\" = Five.",
        "explainFr": "« አምስት » = Cinq."
      },
      {
        "id": "am-k2b3-q17",
        "type": "type-answer",
        "question": "Type \"How many? How much?\" in Amharic",
        "questionFr": "Écris « Combien ? » en amharique",
        "correctAnswer": "ስንት",
        "explain": "\"ስንት?\" = How many? How much?",
        "explainFr": "« ስንት? » = Combien ?"
      },
      {
        "id": "am-k2b3-q18",
        "type": "multiple-choice",
        "question": "Meron asks: \"አምስት ዳቦ ያምጡ።\" Give the right number.",
        "questionFr": "Meron demande : « አምስት ዳቦ ያምጡ። » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "አምስት ዳቦ = five loaves.",
        "explainFr": "አምስት ዳቦ = cinq pains.",
        "act": {
          "scene": "obi",
          "line": "አምስት ዳቦ ያምጡ።",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "am-k2b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"One\" in Amharic?",
        "questionFr": "Comment dit-on « Un » en amharique ?",
        "correctAnswer": "አንድ",
        "options": [
          "አራት",
          "ሁለት",
          "ሦስት",
          "አንድ"
        ],
        "explain": "\"አንድ ዳቦ\" = one loaf: the number comes BEFORE the thing.",
        "explainFr": "« አንድ ዳቦ » = un pain : le nombre vient AVANT la chose."
      },
      {
        "id": "am-k2b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Amharic?",
        "questionFr": "Comment dit-on « Deux » en amharique ?",
        "correctAnswer": "ሁለት",
        "options": [
          "ሁለት",
          "አራት",
          "ሦስት",
          "አምስት"
        ],
        "explain": "\"ሁለት ዳቦ\" = two loaves (the thing does not change).",
        "explainFr": "« ሁለት ዳቦ » = deux pains (la chose ne change pas)."
      }
    ]
  },
  {
    "id": "am-k2b-4",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "መቼ? ለምን? When and why",
    "titleFr": "መቼ ? ለምን ? Quand et pourquoi",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2b4-q1",
        "type": "multiple-choice",
        "question": "Dawit asks \"ለምን?\" What does he want to know?",
        "questionFr": "Dawit demande « ለምን ? » Que veut-il savoir ?",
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
        "id": "am-k2b4-q2",
        "type": "multiple-choice",
        "question": "What does \"መቼ?\" mean?",
        "questionFr": "Que veut dire « መቼ? » ?",
        "correctAnswer": "When?",
        "options": [
          "I am hungry",
          "When?",
          "Why?",
          "I am thirsty"
        ],
        "correctAnswerFr": "Quand ?",
        "optionsFr": [
          "J'ai faim",
          "Quand ?",
          "Pourquoi ?",
          "J'ai soif"
        ],
        "explain": "\"መቼ?\" = When?",
        "explainFr": "« መቼ? » = Quand ?"
      },
      {
        "id": "am-k2b4-q3",
        "type": "multiple-choice",
        "question": "What does \"ለምን?\" mean?",
        "questionFr": "Que veut dire « ለምን? » ?",
        "correctAnswer": "Why?",
        "options": [
          "Why?",
          "The rain is coming",
          "I am hungry",
          "I am thirsty"
        ],
        "correctAnswerFr": "Pourquoi ?",
        "optionsFr": [
          "Pourquoi ?",
          "La pluie arrive",
          "J'ai faim",
          "J'ai soif"
        ],
        "explain": "\"ለምን?\" = Why?",
        "explainFr": "« ለምን? » = Pourquoi ?"
      },
      {
        "id": "am-k2b4-q4",
        "type": "multiple-choice",
        "question": "\"ገበያ አልሄድም፣ ምክንያቱም ዝናብ ሊመጣ ነው።\" Why does Meron stay home?",
        "questionFr": "« ገበያ አልሄድም፣ ምክንያቱም ዝናብ ሊመጣ ነው። » Pourquoi Meron reste-t-elle ?",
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
          "line": "ገበያ አልሄድም፣ ምክንያቱም ዝናብ ሊመጣ ነው።"
        }
      },
      {
        "id": "am-k2b4-q5",
        "type": "multiple-choice",
        "question": "What does \"ምክንያቱም\" mean?",
        "questionFr": "Que veut dire « ምክንያቱም » ?",
        "correctAnswer": "Because",
        "options": [
          "Because",
          "The rain is coming",
          "When?",
          "I am hungry"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Parce que",
          "La pluie arrive",
          "Quand ?",
          "J'ai faim"
        ],
        "explain": "\"ምክንያቱም\" = Because.",
        "explainFr": "« ምክንያቱም » = Parce que."
      },
      {
        "id": "am-k2b4-q6",
        "type": "multiple-choice",
        "question": "What does \"ዝናብ ሊመጣ ነው\" mean?",
        "questionFr": "Que veut dire « ዝናብ ሊመጣ ነው » ?",
        "correctAnswer": "The rain is coming",
        "options": [
          "Because",
          "I am hungry",
          "I am thirsty",
          "The rain is coming"
        ],
        "correctAnswerFr": "La pluie arrive",
        "optionsFr": [
          "Parce que",
          "J'ai faim",
          "J'ai soif",
          "La pluie arrive"
        ],
        "explain": "\"ዝናብ\" = rain, \"ሊመጣ ነው\" = is about to come.",
        "explainFr": "« ዝናብ » = pluie, « ሊመጣ ነው » = va venir."
      },
      {
        "id": "am-k2b4-q7",
        "type": "multiple-choice",
        "question": "What does \"ርቦኛል\" mean?",
        "questionFr": "Que veut dire « ርቦኛል » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "The rain is coming",
          "Why?",
          "I am hungry",
          "Because"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "La pluie arrive",
          "Pourquoi ?",
          "J'ai faim",
          "Parce que"
        ],
        "explain": "\"ርቦኛል\" = I am hungry.",
        "explainFr": "« ርቦኛል » = J'ai faim."
      },
      {
        "id": "am-k2b4-q8",
        "type": "multiple-choice",
        "question": "Dawit rubs his belly: \"ርቦኛል!\" What is wrong?",
        "questionFr": "Dawit se frotte le ventre : « ርቦኛል ! » Qu'est-ce qui ne va pas ?",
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
          "line": "ርቦኛል!"
        }
      },
      {
        "id": "am-k2b4-q9",
        "type": "multiple-choice",
        "question": "What does \"ጠምቶኛል\" mean?",
        "questionFr": "Que veut dire « ጠምቶኛል » ?",
        "correctAnswer": "I am thirsty",
        "options": [
          "Why?",
          "Because",
          "I am thirsty",
          "I am hungry"
        ],
        "correctAnswerFr": "J'ai soif",
        "optionsFr": [
          "Pourquoi ?",
          "Parce que",
          "J'ai soif",
          "J'ai faim"
        ],
        "explain": "\"ጠምቶኛል\" = I am thirsty.",
        "explainFr": "« ጠምቶኛል » = J'ai soif."
      },
      {
        "id": "am-k2b4-q10",
        "type": "type-answer",
        "question": "Type \"Why?\" in Amharic",
        "questionFr": "Écris « Pourquoi ? » en amharique",
        "correctAnswer": "ለምን",
        "explain": "\"ለምን?\" = Why?",
        "explainFr": "« ለምን? » = Pourquoi ?"
      },
      {
        "id": "am-k2b4-q11",
        "type": "multiple-choice",
        "question": "Which word asks \"when?\"",
        "questionFr": "Quel mot demande « quand ? »",
        "correctAnswer": "መቼ",
        "options": [
          "መቼ",
          "ለምን",
          "ማን",
          "ስንት"
        ]
      },
      {
        "id": "am-k2b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Amharic?",
        "questionFr": "Comment dit-on « Quand ? » en amharique ?",
        "correctAnswer": "መቼ?",
        "options": [
          "መቼ?",
          "ለምን?",
          "ዝናብ ሊመጣ ነው",
          "ምክንያቱም"
        ],
        "explain": "\"መቼ?\" = When?",
        "explainFr": "« መቼ? » = Quand ?"
      },
      {
        "id": "am-k2b4-q13",
        "type": "type-answer",
        "question": "Type \"When?\" in Amharic",
        "questionFr": "Écris « Quand ? » en amharique",
        "correctAnswer": "መቼ",
        "explain": "\"መቼ?\" = When?",
        "explainFr": "« መቼ? » = Quand ?"
      },
      {
        "id": "am-k2b4-q14",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።\"",
        "questionFr": "Fais ce que dit Meron : « ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ። »",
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
        "explain": "The rain is coming: take the basket in.",
        "explainFr": "La pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Why?\" in Amharic?",
        "questionFr": "Comment dit-on « Pourquoi ? » en amharique ?",
        "correctAnswer": "ለምን?",
        "options": [
          "ለምን?",
          "ጠምቶኛል",
          "መቼ?",
          "ርቦኛል"
        ],
        "explain": "\"ለምን?\" = Why?",
        "explainFr": "« ለምን? » = Pourquoi ?"
      },
      {
        "id": "am-k2b4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am thirsty\" in Amharic?",
        "questionFr": "Comment dit-on « J'ai soif » en amharique ?",
        "correctAnswer": "ጠምቶኛል",
        "options": [
          "መቼ?",
          "ጠምቶኛል",
          "ርቦኛል",
          "ለምን?"
        ],
        "explain": "\"ጠምቶኛል\" = I am thirsty.",
        "explainFr": "« ጠምቶኛል » = J'ai soif."
      },
      {
        "id": "am-k2b4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Amharic?",
        "questionFr": "Comment dit-on « J'ai faim » en amharique ?",
        "correctAnswer": "ርቦኛል",
        "options": [
          "ጠምቶኛል",
          "መቼ?",
          "ርቦኛል",
          "ምክንያቱም"
        ],
        "explain": "\"ርቦኛል\" = I am hungry.",
        "explainFr": "« ርቦኛል » = J'ai faim."
      },
      {
        "id": "am-k2b4-q18",
        "type": "multiple-choice",
        "question": "You walked far in the sun: \"ጠምቶኛል!\" What do you need?",
        "questionFr": "Tu as marché loin au soleil : « ጠምቶኛል ! » De quoi as-tu besoin ?",
        "correctAnswer": "ውሃ",
        "options": [
          "ውሃ",
          "መብራት",
          "ዝናብ",
          "ወንበር"
        ],
        "explain": "\"ጠምቶኛል\" = I am thirsty: you need ውሃ (water).",
        "explainFr": "« ጠምቶኛል » = j'ai soif : il te faut de l'ውሃ (eau)."
      },
      {
        "id": "am-k2b4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"The rain is coming\" in Amharic?",
        "questionFr": "Comment dit-on « La pluie arrive » en amharique ?",
        "correctAnswer": "ዝናብ ሊመጣ ነው",
        "options": [
          "ለምን?",
          "ዝናብ ሊመጣ ነው",
          "ርቦኛል",
          "ጠምቶኛል"
        ],
        "explain": "\"ዝናብ\" = rain, \"ሊመጣ ነው\" = is about to come.",
        "explainFr": "« ዝናብ » = pluie, « ሊመጣ ነው » = va venir."
      },
      {
        "id": "am-k2b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Amharic?",
        "questionFr": "Comment dit-on « Parce que » en amharique ?",
        "correctAnswer": "ምክንያቱም",
        "options": [
          "መቼ?",
          "ምክንያቱም",
          "ጠምቶኛል",
          "ዝናብ ሊመጣ ነው"
        ],
        "explain": "\"ምክንያቱም\" = Because.",
        "explainFr": "« ምክንያቱም » = Parce que."
      }
    ]
  },
  {
    "id": "am-k2b-5",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the questions chest",
    "titleFr": "Révision : le coffre des questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2b5-q1",
        "type": "multiple-choice",
        "question": "What does \"ሩቅ\" mean?",
        "questionFr": "Que veut dire « ሩቅ » ?",
        "correctAnswer": "Far",
        "options": [
          "Near",
          "Where to?",
          "I am going home",
          "Far"
        ],
        "correctAnswerFr": "Loin",
        "optionsFr": [
          "Près",
          "Vers où ?",
          "Je rentre à la maison",
          "Loin"
        ],
        "explain": "\"ሩቅ\" = Far.",
        "explainFr": "« ሩቅ » = Loin."
      },
      {
        "id": "am-k2b5-q2",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።\"",
        "questionFr": "Fais ce que dit Meron : « ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ። »",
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
        "explain": "The rain is coming: take the basket in.",
        "explainFr": "La pluie arrive : rentre le panier.",
        "act": {
          "scene": "obi",
          "line": "ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2b5-q3",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks: \"አንድ ዳቦ ይስጡኝ።\" Give the right number.",
        "questionFr": "Gash Tesfaye demande : « አንድ ዳቦ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "1",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "\"አንድ ዳቦ\" = one loaf. The number comes BEFORE the thing.",
        "explainFr": "« አንድ ዳቦ » = un pain. Le nombre vient AVANT la chose.",
        "act": {
          "scene": "obi",
          "line": "አንድ ዳቦ ይስጡኝ።",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "am-k2b5-q4",
        "type": "multiple-choice",
        "question": "What does \"ወዴት?\" mean?",
        "questionFr": "Que veut dire « ወዴት? » ?",
        "correctAnswer": "Where to?",
        "options": [
          "Where to?",
          "Where?",
          "Far",
          "I am going home"
        ],
        "correctAnswerFr": "Vers où ?",
        "optionsFr": [
          "Vers où ?",
          "Où ?",
          "Loin",
          "Je rentre à la maison"
        ],
        "explain": "\"ወዴት?\" = Where to?",
        "explainFr": "« ወዴት? » = Vers où ?"
      },
      {
        "id": "am-k2b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"I am thirsty\" in Amharic?",
        "questionFr": "Comment dit-on « J'ai soif » en amharique ?",
        "correctAnswer": "ጠምቶኛል",
        "options": [
          "መቼ?",
          "ጠምቶኛል",
          "ርቦኛል",
          "ለምን?"
        ],
        "explain": "\"ጠምቶኛል\" = I am thirsty.",
        "explainFr": "« ጠምቶኛል » = J'ai soif."
      },
      {
        "id": "am-k2b5-q6",
        "type": "multiple-choice",
        "question": "What does \"ርቦኛል\" mean?",
        "questionFr": "Que veut dire « ርቦኛል » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "The rain is coming",
          "Why?",
          "I am hungry",
          "Because"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "La pluie arrive",
          "Pourquoi ?",
          "J'ai faim",
          "Parce que"
        ],
        "explain": "\"ርቦኛል\" = I am hungry.",
        "explainFr": "« ርቦኛል » = J'ai faim."
      },
      {
        "id": "am-k2b5-q7",
        "type": "type-answer",
        "question": "Type \"One\" in Amharic",
        "questionFr": "Écris « Un » en amharique",
        "correctAnswer": "አንድ",
        "explain": "\"አንድ ዳቦ\" = one loaf: the number comes BEFORE the thing.",
        "explainFr": "« አንድ ዳቦ » = un pain : le nombre vient AVANT la chose."
      },
      {
        "id": "am-k2b5-q8",
        "type": "multiple-choice",
        "question": "What does \"ምክንያቱም\" mean?",
        "questionFr": "Que veut dire « ምክንያቱም » ?",
        "correctAnswer": "Because",
        "options": [
          "Because",
          "The rain is coming",
          "When?",
          "I am hungry"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Parce que",
          "La pluie arrive",
          "Quand ?",
          "J'ai faim"
        ],
        "explain": "\"ምክንያቱም\" = Because.",
        "explainFr": "« ምክንያቱም » = Parce que."
      },
      {
        "id": "am-k2b5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Because\" in Amharic?",
        "questionFr": "Comment dit-on « Parce que » en amharique ?",
        "correctAnswer": "ምክንያቱም",
        "options": [
          "መቼ?",
          "ምክንያቱም",
          "ጠምቶኛል",
          "ዝናብ ሊመጣ ነው"
        ],
        "explain": "\"ምክንያቱም\" = Because.",
        "explainFr": "« ምክንያቱም » = Parce que."
      },
      {
        "id": "am-k2b5-q10",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እባክዎ ውሃ ይስጡኝ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እባክዎ ውሃ ይስጡኝ። »",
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
        "explain": "The grandfather is thirsty.",
        "explainFr": "Le grand-père a soif.",
        "act": {
          "scene": "obi",
          "line": "እባክዎ ውሃ ይስጡኝ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2b5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"It is true\" in Amharic?",
        "questionFr": "Comment dit-on « C'est vrai » en amharique ?",
        "correctAnswer": "እውነት ነው",
        "options": [
          "እኔ ነኝ",
          "ማን?",
          "ማን መጣ?",
          "እውነት ነው"
        ],
        "explain": "\"እውነት\" = the truth.",
        "explainFr": "« እውነት » = la vérité."
      },
      {
        "id": "am-k2b5-q12",
        "type": "multiple-choice",
        "question": "What does \"ሦስት\" mean?",
        "questionFr": "Que veut dire « ሦስት » ?",
        "correctAnswer": "Three",
        "options": [
          "Five",
          "Four",
          "Three",
          "How many? How much?"
        ],
        "correctAnswerFr": "Trois",
        "optionsFr": [
          "Cinq",
          "Quatre",
          "Trois",
          "Combien ?"
        ],
        "explain": "\"ሦስት\" = Three.",
        "explainFr": "« ሦስት » = Trois."
      },
      {
        "id": "am-k2b5-q13",
        "type": "type-answer",
        "question": "Type \"What?\" in Amharic",
        "questionFr": "Écris « Quoi ? » en amharique",
        "correctAnswer": "ምን",
        "explain": "\"ምን?\" = What?",
        "explainFr": "« ምን? » = Quoi ?"
      },
      {
        "id": "am-k2b5-q14",
        "type": "multiple-choice",
        "question": "What does \"አንድ\" mean?",
        "questionFr": "Que veut dire « አንድ » ?",
        "correctAnswer": "One",
        "options": [
          "Four",
          "Three",
          "One",
          "Two"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Quatre",
          "Trois",
          "Un",
          "Deux"
        ],
        "explain": "\"አንድ ዳቦ\" = one loaf: the number comes BEFORE the thing.",
        "explainFr": "« አንድ ዳቦ » = un pain : le nombre vient AVANT la chose."
      },
      {
        "id": "am-k2b5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Four\" in Amharic?",
        "questionFr": "Comment dit-on « Quatre » en amharique ?",
        "correctAnswer": "አራት",
        "options": [
          "ሁለት",
          "አራት",
          "ሦስት",
          "አንድ"
        ],
        "explain": "\"አራት\" = Four.",
        "explainFr": "« አራት » = Quatre."
      },
      {
        "id": "am-k2b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Amharic?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en amharique ?",
        "correctAnswer": "ወደ ቤት እሄዳለሁ",
        "options": [
          "ቅርብ",
          "ሩቅ",
          "ወደ ቤት እሄዳለሁ",
          "ወዴት?"
        ],
        "explain": "\"እሄዳለሁ\" = I go, I am going.",
        "explainFr": "« እሄዳለሁ » = je vais."
      },
      {
        "id": "am-k2b5-q17",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explainFr": "Où est l'école ? Tournez à droite.",
        "place": {
          "kind": "road",
          "line": "ትምህርት ቤቱ የት ነው? ወደ ቀኝ ይታጠፉ!"
        }
      },
      {
        "id": "am-k2b5-q18",
        "type": "multiple-choice",
        "question": "What does \"ወዴት ይሄዳሉ?\" mean?",
        "questionFr": "Que veut dire « ወዴት ይሄዳሉ? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Far",
          "Where are you going?",
          "I am going home",
          "Near"
        ],
        "correctAnswerFr": "Où allez-vous ?",
        "optionsFr": [
          "Loin",
          "Où allez-vous ?",
          "Je rentre à la maison",
          "Près"
        ],
        "explain": "\"ይሄዳሉ\" = you are going (polite).",
        "explainFr": "« ይሄዳሉ » = vous allez (poli)."
      },
      {
        "id": "am-k2b5-q19",
        "type": "type-answer",
        "question": "Type \"Who?\" in Amharic",
        "questionFr": "Écris « Qui ? » en amharique",
        "correctAnswer": "ማን",
        "explain": "\"ማን?\" = Who?",
        "explainFr": "« ማን? » = Qui ?"
      },
      {
        "id": "am-k2b5-q20",
        "type": "multiple-choice",
        "question": "What does \"ምንድን ነው?\" mean?",
        "questionFr": "Que veut dire « ምንድን ነው? » ?",
        "correctAnswer": "What is it?",
        "options": [
          "It is true",
          "What is it?",
          "Who?",
          "It is me"
        ],
        "correctAnswerFr": "Qu'est-ce que c'est ?",
        "optionsFr": [
          "C'est vrai",
          "Qu'est-ce que c'est ?",
          "Qui ?",
          "C'est moi"
        ],
        "explain": "\"ምንድን\" = what, \"ነው\" = is it.",
        "explainFr": "« ምንድን » = quoi, « ነው » = est-ce."
      }
    ]
  },
  {
    "id": "am-k2b-6",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A day of questions",
    "titleFr": "Une journée de questions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2b6-q1",
        "type": "multiple-choice",
        "question": "The grandfather asks \"ማን መጣ?\" when you arrive. What do you say?",
        "questionFr": "Le grand-père demande « ማን መጣ ? » à ton arrivée. Que dis-tu ?",
        "correctAnswer": "እኔ ነኝ",
        "options": [
          "እኔ ነኝ",
          "ምንድን ነው",
          "ለምን",
          "ስንት"
        ],
        "explain": "\"እኔ ነኝ\" = it is me.",
        "explainFr": "« እኔ ነኝ » = c'est moi.",
        "talk": {
          "who": "elder",
          "line": "ማን መጣ?"
        }
      },
      {
        "id": "am-k2b6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Amharic?",
        "questionFr": "Comment dit-on « Deux » en amharique ?",
        "correctAnswer": "ሁለት",
        "options": [
          "ሁለት",
          "አራት",
          "ሦስት",
          "አምስት"
        ],
        "explain": "\"ሁለት ዳቦ\" = two loaves (the thing does not change).",
        "explainFr": "« ሁለት ዳቦ » = deux pains (la chose ne change pas)."
      },
      {
        "id": "am-k2b6-q3",
        "type": "multiple-choice",
        "question": "What does \"ሁለት\" mean?",
        "questionFr": "Que veut dire « ሁለት » ?",
        "correctAnswer": "Two",
        "options": [
          "Five",
          "Four",
          "One",
          "Two"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Cinq",
          "Quatre",
          "Un",
          "Deux"
        ],
        "explain": "\"ሁለት ዳቦ\" = two loaves (the thing does not change).",
        "explainFr": "« ሁለት ዳቦ » = deux pains (la chose ne change pas)."
      },
      {
        "id": "am-k2b6-q4",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explain": "Show Dawit the way to the market.",
        "explainFr": "Montre à Dawit le chemin du marché.",
        "place": {
          "kind": "road",
          "line": "ገበያው የት ነው? በቀጥታ ይሂዱ!"
        }
      },
      {
        "id": "am-k2b6-q5",
        "type": "multiple-choice",
        "question": "What does \"ስንት?\" mean?",
        "questionFr": "Que veut dire « ስንት? » ?",
        "correctAnswer": "How many? How much?",
        "options": [
          "Five",
          "Three",
          "How many? How much?",
          "One"
        ],
        "correctAnswerFr": "Combien ?",
        "optionsFr": [
          "Cinq",
          "Trois",
          "Combien ?",
          "Un"
        ],
        "explain": "\"ስንት?\" = How many? How much?",
        "explainFr": "« ስንት? » = Combien ?"
      },
      {
        "id": "am-k2b6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Far\" in Amharic?",
        "questionFr": "Comment dit-on « Loin » en amharique ?",
        "correctAnswer": "ሩቅ",
        "options": [
          "ወደ ቤት እሄዳለሁ",
          "የት?",
          "ሩቅ",
          "ወዴት?"
        ],
        "explain": "\"ሩቅ\" = Far.",
        "explainFr": "« ሩቅ » = Loin."
      },
      {
        "id": "am-k2b6-q7",
        "type": "multiple-choice",
        "question": "Meron asks: \"ሁለት ዳቦ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « ሁለት ዳቦ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Two loaves.",
        "explainFr": "Deux pains.",
        "act": {
          "scene": "obi",
          "line": "ሁለት ዳቦ ይስጡኝ።",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "am-k2b6-q8",
        "type": "type-answer",
        "question": "Type \"One\" in Amharic",
        "questionFr": "Écris « Un » en amharique",
        "correctAnswer": "አንድ",
        "explain": "\"አንድ ዳቦ\" = one loaf: the number comes BEFORE the thing.",
        "explainFr": "« አንድ ዳቦ » = un pain : le nombre vient AVANT la chose."
      },
      {
        "id": "am-k2b6-q9",
        "type": "type-answer",
        "question": "Type \"What?\" in Amharic",
        "questionFr": "Écris « Quoi ? » en amharique",
        "correctAnswer": "ምን",
        "explain": "\"ምን?\" = What?",
        "explainFr": "« ምን? » = Quoi ?"
      },
      {
        "id": "am-k2b6-q10",
        "type": "multiple-choice",
        "question": "Meron asks \"ወዴት ይሄዳሉ?\" What do you answer?",
        "questionFr": "Meron demande « ወዴት ይሄዳሉ ? » Que réponds-tu ?",
        "correctAnswer": "ወደ ቤት እሄዳለሁ",
        "options": [
          "ወደ ቤት እሄዳለሁ",
          "እውነት ነው",
          "ሁለት ዳቦ",
          "ምክንያቱም"
        ]
      },
      {
        "id": "am-k2b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Who came?\" in Amharic?",
        "questionFr": "Comment dit-on « Qui est venu ? » en amharique ?",
        "correctAnswer": "ማን መጣ?",
        "options": [
          "እኔ ነኝ",
          "ማን መጣ?",
          "ምንድን ነው?",
          "እውነት ነው"
        ],
        "explain": "\"መጣ\" = he came.",
        "explainFr": "« መጣ » = il est venu."
      },
      {
        "id": "am-k2b6-q12",
        "type": "multiple-choice",
        "question": "What does \"ምክንያቱም\" mean?",
        "questionFr": "Que veut dire « ምክንያቱም » ?",
        "correctAnswer": "Because",
        "options": [
          "Because",
          "The rain is coming",
          "When?",
          "I am hungry"
        ],
        "correctAnswerFr": "Parce que",
        "optionsFr": [
          "Parce que",
          "La pluie arrive",
          "Quand ?",
          "J'ai faim"
        ],
        "explain": "\"ምክንያቱም\" = Because.",
        "explainFr": "« ምክንያቱም » = Parce que."
      },
      {
        "id": "am-k2b6-q13",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።\"",
        "questionFr": "Fais ce que dit Meron : « ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ። »",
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
        "explain": "Help her before the rain.",
        "explainFr": "Aide-la avant la pluie.",
        "act": {
          "scene": "obi",
          "line": "ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2b6-q14",
        "type": "multiple-choice",
        "question": "What does \"ምን?\" mean?",
        "questionFr": "Que veut dire « ምን? » ?",
        "correctAnswer": "What?",
        "options": [
          "It is true",
          "Who came?",
          "What?",
          "What is it?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "C'est vrai",
          "Qui est venu ?",
          "Quoi ?",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"ምን?\" = What?",
        "explainFr": "« ምን? » = Quoi ?"
      },
      {
        "id": "am-k2b6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Three\" in Amharic?",
        "questionFr": "Comment dit-on « Trois » en amharique ?",
        "correctAnswer": "ሦስት",
        "options": [
          "ሦስት",
          "አራት",
          "ስንት?",
          "አንድ"
        ],
        "explain": "\"ሦስት\" = Three.",
        "explainFr": "« ሦስት » = Trois."
      },
      {
        "id": "am-k2b6-q16",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks: \"ሦስት ዳቦ እፈልጋለሁ።\" Give the right number.",
        "questionFr": "Gash Tesfaye demande : « ሦስት ዳቦ እፈልጋለሁ። » Donne le bon nombre.",
        "correctAnswer": "3",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "explain": "Three loaves for the grandfather.",
        "explainFr": "Trois pains pour le grand-père.",
        "act": {
          "scene": "obi",
          "line": "ሦስት ዳቦ እፈልጋለሁ።",
          "npc": "elder",
          "count": "yam"
        }
      },
      {
        "id": "am-k2b6-q17",
        "type": "multiple-choice",
        "question": "What does \"አራት\" mean?",
        "questionFr": "Que veut dire « አራት » ?",
        "correctAnswer": "Four",
        "options": [
          "Two",
          "Three",
          "How many? How much?",
          "Four"
        ],
        "correctAnswerFr": "Quatre",
        "optionsFr": [
          "Deux",
          "Trois",
          "Combien ?",
          "Quatre"
        ],
        "explain": "\"አራት\" = Four.",
        "explainFr": "« አራት » = Quatre."
      },
      {
        "id": "am-k2b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"I am hungry\" in Amharic?",
        "questionFr": "Comment dit-on « J'ai faim » en amharique ?",
        "correctAnswer": "ርቦኛል",
        "options": [
          "ጠምቶኛል",
          "መቼ?",
          "ርቦኛል",
          "ምክንያቱም"
        ],
        "explain": "\"ርቦኛል\" = I am hungry.",
        "explainFr": "« ርቦኛል » = J'ai faim."
      },
      {
        "id": "am-k2b6-q19",
        "type": "multiple-choice",
        "question": "The grandfather asks why you are late. You answer \"… ምክንያቱም ዝናብ መጣ።\" What did you say?",
        "questionFr": "Le grand-père demande pourquoi tu es en retard. Tu réponds « … ምክንያቱም ዝናብ መጣ። » Qu'as-tu dit ?",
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
        "id": "am-k2b6-q20",
        "type": "multiple-choice",
        "question": "Dawit asks \"ለምን?\" What does he want to know?",
        "questionFr": "Dawit demande « ለምን ? » Que veut-il savoir ?",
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
      }
    ]
  },
  {
    "id": "am-k2b-7",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The grandfather's questions test",
    "titleFr": "L'épreuve des questions du grand-père",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2b7-q1",
        "type": "multiple-choice",
        "question": "The questions test. The grandfather holds up four coffee cups: \"ስንት ሲኒ?\" What is the answer?",
        "questionFr": "L'épreuve des questions. Le grand-père montre quatre tasses à café : « ስንት ሲኒ ? » Quelle est la réponse ?",
        "correctAnswer": "አራት ሲኒ",
        "options": [
          "አራት ሲኒ",
          "ሦስት ሲኒ",
          "አምስት ሲኒ",
          "ሁለት ሲኒ"
        ],
        "explain": "\"ስንት?\" = how many? Four = አራት; ሲኒ = a little coffee cup: አራት ሲኒ.",
        "explainFr": "« ስንት ? » = combien ? Quatre = አራት ; ሲኒ = une petite tasse à café : አራት ሲኒ.",
        "talk": {
          "who": "elder",
          "line": "ስንት ሲኒ?"
        }
      },
      {
        "id": "am-k2b7-m1",
        "type": "type-answer",
        "question": "Type \"Why?\" in Amharic",
        "questionFr": "Écris « Pourquoi ? » en amharique",
        "correctAnswer": "ለምን",
        "explain": "\"ለምን?\" = Why?",
        "explainFr": "« ለምን? » = Pourquoi ?"
      },
      {
        "id": "am-k2b7-m2",
        "type": "multiple-choice",
        "question": "What does \"ርቦኛል\" mean?",
        "questionFr": "Que veut dire « ርቦኛል » ?",
        "correctAnswer": "I am hungry",
        "options": [
          "The rain is coming",
          "Why?",
          "I am hungry",
          "Because"
        ],
        "correctAnswerFr": "J'ai faim",
        "optionsFr": [
          "La pluie arrive",
          "Pourquoi ?",
          "J'ai faim",
          "Parce que"
        ],
        "explain": "\"ርቦኛል\" = I am hungry.",
        "explainFr": "« ርቦኛል » = J'ai faim."
      },
      {
        "id": "am-k2b7-m3",
        "type": "multiple-choice",
        "question": "What does \"አንድ\" mean?",
        "questionFr": "Que veut dire « አንድ » ?",
        "correctAnswer": "One",
        "options": [
          "Four",
          "Three",
          "One",
          "Two"
        ],
        "correctAnswerFr": "Un",
        "optionsFr": [
          "Quatre",
          "Trois",
          "Un",
          "Deux"
        ],
        "explain": "\"አንድ ዳቦ\" = one loaf: the number comes BEFORE the thing.",
        "explainFr": "« አንድ ዳቦ » = un pain : le nombre vient AVANT la chose."
      },
      {
        "id": "am-k2b7-m4",
        "type": "multiple-choice",
        "question": "What does \"ወዴት ይሄዳሉ?\" mean?",
        "questionFr": "Que veut dire « ወዴት ይሄዳሉ? » ?",
        "correctAnswer": "Where are you going?",
        "options": [
          "Far",
          "Where are you going?",
          "I am going home",
          "Near"
        ],
        "correctAnswerFr": "Où allez-vous ?",
        "optionsFr": [
          "Loin",
          "Où allez-vous ?",
          "Je rentre à la maison",
          "Près"
        ],
        "explain": "\"ይሄዳሉ\" = you are going (polite).",
        "explainFr": "« ይሄዳሉ » = vous allez (poli)."
      },
      {
        "id": "am-k2b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"I am going home\" in Amharic?",
        "questionFr": "Comment dit-on « Je rentre à la maison » en amharique ?",
        "correctAnswer": "ወደ ቤት እሄዳለሁ",
        "options": [
          "ቅርብ",
          "ሩቅ",
          "ወደ ቤት እሄዳለሁ",
          "ወዴት?"
        ],
        "explain": "\"እሄዳለሁ\" = I go, I am going.",
        "explainFr": "« እሄዳለሁ » = je vais."
      },
      {
        "id": "am-k2b7-m6",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።\"",
        "questionFr": "Fais ce que dit Meron : « ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ። »",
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
        "explain": "Help her before the rain.",
        "explainFr": "Aide-la avant la pluie.",
        "act": {
          "scene": "obi",
          "line": "ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2b7-m7",
        "type": "multiple-choice",
        "question": "What does \"ምን?\" mean?",
        "questionFr": "Que veut dire « ምን? » ?",
        "correctAnswer": "What?",
        "options": [
          "It is true",
          "Who came?",
          "What?",
          "What is it?"
        ],
        "correctAnswerFr": "Quoi ?",
        "optionsFr": [
          "C'est vrai",
          "Qui est venu ?",
          "Quoi ?",
          "Qu'est-ce que c'est ?"
        ],
        "explain": "\"ምን?\" = What?",
        "explainFr": "« ምን? » = Quoi ?"
      },
      {
        "id": "am-k2b7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"What?\" in Amharic?",
        "questionFr": "Comment dit-on « Quoi ? » en amharique ?",
        "correctAnswer": "ምን?",
        "options": [
          "እውነት ነው",
          "እኔ ነኝ",
          "ምን?",
          "ምንድን ነው?"
        ],
        "explain": "\"ምን?\" = What?",
        "explainFr": "« ምን? » = Quoi ?"
      },
      {
        "id": "am-k2b7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"When?\" in Amharic?",
        "questionFr": "Comment dit-on « Quand ? » en amharique ?",
        "correctAnswer": "መቼ?",
        "options": [
          "መቼ?",
          "ለምን?",
          "ዝናብ ሊመጣ ነው",
          "ምክንያቱም"
        ],
        "explain": "\"መቼ?\" = When?",
        "explainFr": "« መቼ? » = Quand ?"
      },
      {
        "id": "am-k2b7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Two\" in Amharic?",
        "questionFr": "Comment dit-on « Deux » en amharique ?",
        "correctAnswer": "ሁለት",
        "options": [
          "ሁለት",
          "አራት",
          "ሦስት",
          "አምስት"
        ],
        "explain": "\"ሁለት ዳቦ\" = two loaves (the thing does not change).",
        "explainFr": "« ሁለት ዳቦ » = deux pains (la chose ne change pas)."
      },
      {
        "id": "am-k2b7-m11",
        "type": "multiple-choice",
        "question": "Count in Amharic: አንድ, ሁለት, … What comes next?",
        "questionFr": "Compte en amharique : አንድ, ሁለት, … Qu'est-ce qui vient ensuite ?",
        "correctAnswer": "ሦስት",
        "options": [
          "ሦስት",
          "አራት",
          "አምስት",
          "አንድ"
        ]
      },
      {
        "id": "am-k2b7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"It is me\" in Amharic?",
        "questionFr": "Comment dit-on « C'est moi » en amharique ?",
        "correctAnswer": "እኔ ነኝ",
        "options": [
          "ማን መጣ?",
          "ማን?",
          "እውነት ነው",
          "እኔ ነኝ"
        ],
        "explain": "\"እኔ\" = I, \"ነኝ\" = am.",
        "explainFr": "« እኔ » = je, « ነኝ » = suis."
      },
      {
        "id": "am-k2b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"What is it?\" in Amharic?",
        "questionFr": "Comment dit-on « Qu'est-ce que c'est ? » en amharique ?",
        "correctAnswer": "ምንድን ነው?",
        "options": [
          "ማን?",
          "ምን?",
          "ምንድን ነው?",
          "እውነት ነው"
        ],
        "explain": "\"ምንድን\" = what, \"ነው\" = is it.",
        "explainFr": "« ምንድን » = quoi, « ነው » = est-ce."
      },
      {
        "id": "am-k2b7-m14",
        "type": "multiple-choice",
        "question": "What does \"ጠምቶኛል\" mean?",
        "questionFr": "Que veut dire « ጠምቶኛል » ?",
        "correctAnswer": "I am thirsty",
        "options": [
          "Why?",
          "Because",
          "I am thirsty",
          "I am hungry"
        ],
        "correctAnswerFr": "J'ai soif",
        "optionsFr": [
          "Pourquoi ?",
          "Parce que",
          "J'ai soif",
          "J'ai faim"
        ],
        "explain": "\"ጠምቶኛል\" = I am thirsty.",
        "explainFr": "« ጠምቶኛል » = J'ai soif."
      },
      {
        "id": "am-k2b7-m15",
        "type": "multiple-choice",
        "question": "Meron asks: \"ሁለት ዳቦ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « ሁለት ዳቦ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "Two loaves.",
        "explainFr": "Deux pains.",
        "act": {
          "scene": "obi",
          "line": "ሁለት ዳቦ ይስጡኝ።",
          "npc": "woman",
          "count": "yam"
        }
      },
      {
        "id": "am-k2b7-m16",
        "type": "multiple-choice",
        "question": "What does \"ሁለት\" mean?",
        "questionFr": "Que veut dire « ሁለት » ?",
        "correctAnswer": "Two",
        "options": [
          "Five",
          "Four",
          "One",
          "Two"
        ],
        "correctAnswerFr": "Deux",
        "optionsFr": [
          "Cinq",
          "Quatre",
          "Un",
          "Deux"
        ],
        "explain": "\"ሁለት ዳቦ\" = two loaves (the thing does not change).",
        "explainFr": "« ሁለት ዳቦ » = deux pains (la chose ne change pas)."
      },
      {
        "id": "am-k2b7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Where to?\" in Amharic?",
        "questionFr": "Comment dit-on « Vers où ? » en amharique ?",
        "correctAnswer": "ወዴት?",
        "options": [
          "የት?",
          "ወዴት?",
          "ቅርብ",
          "ሩቅ"
        ],
        "explain": "\"ወዴት?\" = Where to?",
        "explainFr": "« ወዴት? » = Vers où ?"
      },
      {
        "id": "am-k2b7-m18",
        "type": "multiple-choice",
        "question": "\"ትምህርት ቤቱ ቅርብ ነው።\" Is the school near or far?",
        "questionFr": "« ትምህርት ቤቱ ቅርብ ነው። » L'école est près ou loin ?",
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
        "id": "am-k2b7-q20",
        "type": "multiple-choice",
        "question": "The grandfather smiles: \"ያውቃሉ!\" What does he say?",
        "questionFr": "Le grand-père sourit : « ያውቃሉ ! » Que dit-il ?",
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
        "explain": "\"ያውቃሉ\" = you know (polite).",
        "explainFr": "« ያውቃሉ » = vous savez (poli).",
        "talk": {
          "who": "elder",
          "line": "ያውቃሉ!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "am-k2c-1",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "ምሳሌ: what proverbs are",
    "titleFr": "ምሳሌ : ce que sont les proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2c1-q1",
        "type": "multiple-choice",
        "question": "The grandfather says \"ምሳሌ ያዳምጡ።\" What is he going to do?",
        "questionFr": "Le grand-père dit « ምሳሌ ያዳምጡ። » Que va-t-il faire ?",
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
          "line": "ምሳሌ ያዳምጡ።"
        }
      },
      {
        "id": "am-k2c1-q2",
        "type": "multiple-choice",
        "question": "What does \"ምሳሌ\" mean?",
        "questionFr": "Que veut dire « ምሳሌ » ?",
        "correctAnswer": "A proverb, saying",
        "options": [
          "Elder, old man",
          "A proverb, saying",
          "Wisdom",
          "Word"
        ],
        "correctAnswerFr": "Un proverbe",
        "optionsFr": [
          "Ancien, vieillard",
          "Un proverbe",
          "Sagesse",
          "Parole, mot"
        ],
        "explain": "\"ምሳሌ\" = A proverb, saying.",
        "explainFr": "« ምሳሌ » = Un proverbe."
      },
      {
        "id": "am-k2c1-q3",
        "type": "multiple-choice",
        "question": "What does \"ያዳምጡ\" mean?",
        "questionFr": "Que veut dire « ያዳምጡ » ?",
        "correctAnswer": "Listen (polite)",
        "options": [
          "Word",
          "Listen (polite)",
          "Elder, old man",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Parole, mot",
          "Écoutez",
          "Ancien, vieillard",
          "Un proverbe"
        ],
        "explain": "\"ያዳምጡ\" = Listen (polite).",
        "explainFr": "« ያዳምጡ » = Écoutez."
      },
      {
        "id": "am-k2c1-q4",
        "type": "multiple-choice",
        "question": "What does \"ሽማግሌ\" mean?",
        "questionFr": "Que veut dire « ሽማግሌ » ?",
        "correctAnswer": "Elder, old man",
        "options": [
          "The fathers, the forefathers",
          "Wisdom",
          "Elder, old man",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Ancien, vieillard",
        "optionsFr": [
          "Les pères, les aïeux",
          "Sagesse",
          "Ancien, vieillard",
          "Un proverbe"
        ],
        "explain": "\"ሽማግሌ\" = an elder; elders also settle quarrels.",
        "explainFr": "« ሽማግሌ » = un ancien ; les anciens règlent aussi les disputes."
      },
      {
        "id": "am-k2c1-q5",
        "type": "multiple-choice",
        "question": "Where do the proverbs come from?",
        "questionFr": "D'où viennent les proverbes ?",
        "correctAnswer": "From the forefathers",
        "options": [
          "From the forefathers",
          "From the radio",
          "From the children",
          "From books only"
        ],
        "correctAnswerFr": "Des aïeux",
        "optionsFr": [
          "Des aïeux",
          "De la radio",
          "Des enfants",
          "Seulement des livres"
        ],
        "explain": "ምሳሌ are the words of the አባቶች (forefathers), passed from elder to child.",
        "explainFr": "Les ምሳሌ sont les paroles des አባቶች (aïeux), transmises des anciens aux enfants."
      },
      {
        "id": "am-k2c1-q6",
        "type": "multiple-choice",
        "question": "What does \"አባቶች\" mean?",
        "questionFr": "Que veut dire « አባቶች » ?",
        "correctAnswer": "The fathers, the forefathers",
        "options": [
          "Word",
          "A proverb, saying",
          "Listen (polite)",
          "The fathers, the forefathers"
        ],
        "correctAnswerFr": "Les pères, les aïeux",
        "optionsFr": [
          "Parole, mot",
          "Un proverbe",
          "Écoutez",
          "Les pères, les aïeux"
        ],
        "explain": "\"አባቶች\" = The fathers, the forefathers.",
        "explainFr": "« አባቶች » = Les pères, les aïeux."
      },
      {
        "id": "am-k2c1-q7",
        "type": "multiple-choice",
        "question": "What does \"ጥበብ\" mean?",
        "questionFr": "Que veut dire « ጥበብ » ?",
        "correctAnswer": "Wisdom",
        "options": [
          "Word",
          "Wisdom",
          "Elder, old man",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Sagesse",
        "optionsFr": [
          "Parole, mot",
          "Sagesse",
          "Ancien, vieillard",
          "Un proverbe"
        ],
        "explain": "\"ጥበብ\" = Wisdom.",
        "explainFr": "« ጥበብ » = Sagesse."
      },
      {
        "id": "am-k2c1-q8",
        "type": "multiple-choice",
        "question": "What does \"ቃል\" mean?",
        "questionFr": "Que veut dire « ቃል » ?",
        "correctAnswer": "Word",
        "options": [
          "Elder, old man",
          "The fathers, the forefathers",
          "Wisdom",
          "Word"
        ],
        "correctAnswerFr": "Parole, mot",
        "optionsFr": [
          "Ancien, vieillard",
          "Les pères, les aïeux",
          "Sagesse",
          "Parole, mot"
        ],
        "explain": "\"ቃል\" = Word.",
        "explainFr": "« ቃል » = Parole, mot."
      },
      {
        "id": "am-k2c1-q9",
        "type": "multiple-choice",
        "question": "Who usually speaks in proverbs in the town?",
        "questionFr": "Qui parle souvent en proverbes en ville ?",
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
        "explain": "The ሽማግሌ (elders) give advice with proverbs, without pointing at anyone.",
        "explainFr": "Les ሽማግሌ (anciens) conseillent avec des proverbes, sans viser personne."
      },
      {
        "id": "am-k2c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Écoutez » en amharique ?",
        "correctAnswer": "ያዳምጡ",
        "options": [
          "ምሳሌ",
          "ያዳምጡ",
          "ሽማግሌ",
          "ጥበብ"
        ],
        "explain": "\"ያዳምጡ\" = Listen (polite).",
        "explainFr": "« ያዳምጡ » = Écoutez."
      },
      {
        "id": "am-k2c1-q11",
        "type": "type-answer",
        "question": "Type \"Elder, old man\" in Amharic",
        "questionFr": "Écris « Ancien, vieillard » en amharique",
        "correctAnswer": "ሽማግሌ",
        "explain": "\"ሽማግሌ\" = an elder; elders also settle quarrels.",
        "explainFr": "« ሽማግሌ » = un ancien ; les anciens règlent aussi les disputes."
      },
      {
        "id": "am-k2c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Amharic?",
        "questionFr": "Comment dit-on « Sagesse » en amharique ?",
        "correctAnswer": "ጥበብ",
        "options": [
          "ቃል",
          "ጥበብ",
          "ምሳሌ",
          "ያዳምጡ"
        ],
        "explain": "\"ጥበብ\" = Wisdom.",
        "explainFr": "« ጥበብ » = Sagesse."
      },
      {
        "id": "am-k2c1-q13",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ይቀመጡ፣ ያዳምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ይቀመጡ፣ ያዳምጡ። »",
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
        "explain": "\"ይቀመጡ፣ ያዳምጡ\" = sit and listen.",
        "explainFr": "« ይቀመጡ፣ ያዳምጡ » = asseyez-vous et écoutez.",
        "act": {
          "scene": "obi",
          "line": "ይቀመጡ፣ ያዳምጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"The fathers, the forefathers\" in Amharic?",
        "questionFr": "Comment dit-on « Les pères, les aïeux » en amharique ?",
        "correctAnswer": "አባቶች",
        "options": [
          "ምሳሌ",
          "ያዳምጡ",
          "አባቶች",
          "ጥበብ"
        ],
        "explain": "\"አባቶች\" = The fathers, the forefathers.",
        "explainFr": "« አባቶች » = Les pères, les aïeux."
      },
      {
        "id": "am-k2c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"A proverb, saying\" in Amharic?",
        "questionFr": "Comment dit-on « Un proverbe » en amharique ?",
        "correctAnswer": "ምሳሌ",
        "options": [
          "ምሳሌ",
          "ጥበብ",
          "ያዳምጡ",
          "ሽማግሌ"
        ],
        "explain": "\"ምሳሌ\" = A proverb, saying.",
        "explainFr": "« ምሳሌ » = Un proverbe."
      },
      {
        "id": "am-k2c1-q16",
        "type": "type-answer",
        "question": "Type \"A proverb, saying\" in Amharic",
        "questionFr": "Écris « Un proverbe » en amharique",
        "correctAnswer": "ምሳሌ",
        "explain": "\"ምሳሌ\" = A proverb, saying.",
        "explainFr": "« ምሳሌ » = Un proverbe."
      },
      {
        "id": "am-k2c1-q17",
        "type": "multiple-choice",
        "question": "Which word means \"listen\"?",
        "questionFr": "Quel mot veut dire « écoute » ?",
        "correctAnswer": "ያዳምጡ",
        "options": [
          "ያዳምጡ",
          "ይሂዱ",
          "ይግቡ",
          "ያጥፉ"
        ]
      },
      {
        "id": "am-k2c1-q18",
        "type": "type-answer",
        "question": "Type \"Listen (polite)\" in Amharic",
        "questionFr": "Écris « Écoutez » en amharique",
        "correctAnswer": "ያዳምጡ",
        "explain": "\"ያዳምጡ\" = Listen (polite).",
        "explainFr": "« ያዳምጡ » = Écoutez."
      },
      {
        "id": "am-k2c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Elder, old man\" in Amharic?",
        "questionFr": "Comment dit-on « Ancien, vieillard » en amharique ?",
        "correctAnswer": "ሽማግሌ",
        "options": [
          "ያዳምጡ",
          "ቃል",
          "ሽማግሌ",
          "አባቶች"
        ],
        "explain": "\"ሽማግሌ\" = an elder; elders also settle quarrels.",
        "explainFr": "« ሽማግሌ » = un ancien ; les anciens règlent aussi les disputes."
      },
      {
        "id": "am-k2c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Word\" in Amharic?",
        "questionFr": "Comment dit-on « Parole, mot » en amharique ?",
        "correctAnswer": "ቃል",
        "options": [
          "ሽማግሌ",
          "ያዳምጡ",
          "ምሳሌ",
          "ቃል"
        ],
        "explain": "\"ቃል\" = Word.",
        "explainFr": "« ቃል » = Parole, mot."
      }
    ]
  },
  {
    "id": "am-k2c-2",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "አንድ እጅ: helping each other",
    "titleFr": "አንድ እጅ : l'entraide",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2c2-q1",
        "type": "multiple-choice",
        "question": "The grandfather: \"አንድ እጅ እድፍ አያወጣም።\" What does it teach?",
        "questionFr": "Le grand-père : « አንድ እጅ እድፍ አያወጣም። » Que veut-il apprendre ?",
        "correctAnswer": "People need to help each other",
        "options": [
          "People need to help each other",
          "Wash your hands",
          "Work alone",
          "Eat slowly"
        ],
        "correctAnswerFr": "On a besoin de s'entraider",
        "optionsFr": [
          "On a besoin de s'entraider",
          "Lave-toi les mains",
          "Travaille seul",
          "Mange lentement"
        ],
        "talk": {
          "who": "elder",
          "line": "አንድ እጅ እድፍ አያወጣም።"
        }
      },
      {
        "id": "am-k2c2-q2",
        "type": "multiple-choice",
        "question": "What does \"አንድ እጅ እድፍ አያወጣም\" mean?",
        "questionFr": "Que veut dire « አንድ እጅ እድፍ አያወጣም » ?",
        "correctAnswer": "One hand cannot wash out dirt",
        "options": [
          "Work",
          "Dirt, stain",
          "Helping each other",
          "One hand cannot wash out dirt"
        ],
        "correctAnswerFr": "Une seule main ne lave pas la saleté",
        "optionsFr": [
          "Travail",
          "Saleté, tache",
          "L'entraide",
          "Une seule main ne lave pas la saleté"
        ],
        "explain": "A proverb: one hand alone cannot wash itself clean; people need each other.",
        "explainFr": "Un proverbe : une main seule ne se lave pas ; on a besoin les uns des autres."
      },
      {
        "id": "am-k2c2-q3",
        "type": "multiple-choice",
        "question": "What does \"እጅ\" mean?",
        "questionFr": "Que veut dire « እጅ » ?",
        "correctAnswer": "Hand",
        "options": [
          "Work",
          "One hand cannot wash out dirt",
          "Hand",
          "Help me (polite)"
        ],
        "correctAnswerFr": "Main",
        "optionsFr": [
          "Travail",
          "Une seule main ne lave pas la saleté",
          "Main",
          "Aidez-moi"
        ],
        "explain": "\"እጅ\" = Hand.",
        "explainFr": "« እጅ » = Main."
      },
      {
        "id": "am-k2c2-q4",
        "type": "multiple-choice",
        "question": "What does \"እድፍ\" mean?",
        "questionFr": "Que veut dire « እድፍ » ?",
        "correctAnswer": "Dirt, stain",
        "options": [
          "Helping each other",
          "Help me (polite)",
          "Hand",
          "Dirt, stain"
        ],
        "correctAnswerFr": "Saleté, tache",
        "optionsFr": [
          "L'entraide",
          "Aidez-moi",
          "Main",
          "Saleté, tache"
        ],
        "explain": "\"እድፍ\" = Dirt, stain.",
        "explainFr": "« እድፍ » = Saleté, tache."
      },
      {
        "id": "am-k2c2-q5",
        "type": "multiple-choice",
        "question": "In the proverb, what does \"እጅ\" mean?",
        "questionFr": "Dans le proverbe, que veut dire « እጅ » ?",
        "correctAnswer": "Hand",
        "options": [
          "Hand",
          "Work",
          "Water",
          "Help"
        ],
        "correctAnswerFr": "Main",
        "optionsFr": [
          "Main",
          "Travail",
          "Eau",
          "Aide"
        ]
      },
      {
        "id": "am-k2c2-q6",
        "type": "multiple-choice",
        "question": "What does \"መረዳዳት\" mean?",
        "questionFr": "Que veut dire « መረዳዳት » ?",
        "correctAnswer": "Helping each other",
        "options": [
          "Helping each other",
          "Hand",
          "Dirt, stain",
          "Help me (polite)"
        ],
        "correctAnswerFr": "L'entraide",
        "optionsFr": [
          "L'entraide",
          "Main",
          "Saleté, tache",
          "Aidez-moi"
        ],
        "explain": "\"መረዳዳት\" = Helping each other.",
        "explainFr": "« መረዳዳት » = L'entraide."
      },
      {
        "id": "am-k2c2-q7",
        "type": "multiple-choice",
        "question": "What does \"ሥራ\" mean?",
        "questionFr": "Que veut dire « ሥራ » ?",
        "correctAnswer": "Work",
        "options": [
          "One hand cannot wash out dirt",
          "Help me (polite)",
          "Dirt, stain",
          "Work"
        ],
        "correctAnswerFr": "Travail",
        "optionsFr": [
          "Une seule main ne lave pas la saleté",
          "Aidez-moi",
          "Saleté, tache",
          "Travail"
        ],
        "explain": "\"ሥራ\" = Work.",
        "explainFr": "« ሥራ » = Travail."
      },
      {
        "id": "am-k2c2-q8",
        "type": "multiple-choice",
        "question": "What does \"ይርዱኝ\" mean?",
        "questionFr": "Que veut dire « ይርዱኝ » ?",
        "correctAnswer": "Help me (polite)",
        "options": [
          "One hand cannot wash out dirt",
          "Help me (polite)",
          "Work",
          "Hand"
        ],
        "correctAnswerFr": "Aidez-moi",
        "optionsFr": [
          "Une seule main ne lave pas la saleté",
          "Aidez-moi",
          "Travail",
          "Main"
        ],
        "explain": "\"ይርዱኝ\" = Help me (polite).",
        "explainFr": "« ይርዱኝ » = Aidez-moi."
      },
      {
        "id": "am-k2c2-q9",
        "type": "multiple-choice",
        "question": "Meron carries a heavy basket alone. Which proverb fits?",
        "questionFr": "Meron porte seule un lourd panier. Quel proverbe convient ?",
        "correctAnswer": "አንድ እጅ እድፍ አያወጣም",
        "options": [
          "አንድ እጅ እድፍ አያወጣም",
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "የአባይ ልጅ ውሃ ጠማው",
          "ጅብ ከሄደ ውሻ ጮኸ"
        ]
      },
      {
        "id": "am-k2c2-q10",
        "type": "type-answer",
        "question": "Type \"Hand\" in Amharic",
        "questionFr": "Écris « Main » en amharique",
        "correctAnswer": "እጅ",
        "explain": "\"እጅ\" = Hand.",
        "explainFr": "« እጅ » = Main."
      },
      {
        "id": "am-k2c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Work\" in Amharic?",
        "questionFr": "Comment dit-on « Travail » en amharique ?",
        "correctAnswer": "ሥራ",
        "options": [
          "አንድ እጅ እድፍ አያወጣም",
          "እጅ",
          "ይርዱኝ",
          "ሥራ"
        ],
        "explain": "\"ሥራ\" = Work.",
        "explainFr": "« ሥራ » = Travail."
      },
      {
        "id": "am-k2c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Dirt, stain\" in Amharic?",
        "questionFr": "Comment dit-on « Saleté, tache » en amharique ?",
        "correctAnswer": "እድፍ",
        "options": [
          "እጅ",
          "ሥራ",
          "እድፍ",
          "መረዳዳት"
        ],
        "explain": "\"እድፍ\" = Dirt, stain.",
        "explainFr": "« እድፍ » = Saleté, tache."
      },
      {
        "id": "am-k2c2-q13",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ይርዱኝ! ቅርጫቱን ይውሰዱ።\"",
        "questionFr": "Fais ce que dit Meron : « ይርዱኝ! ቅርጫቱን ይውሰዱ። »",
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
        "explain": "\"ይርዱኝ\" = help me.",
        "explainFr": "« ይርዱኝ » = aidez-moi.",
        "act": {
          "scene": "obi",
          "line": "ይርዱኝ! ቅርጫቱን ይውሰዱ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2c2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Helping each other\" in Amharic?",
        "questionFr": "Comment dit-on « L'entraide » en amharique ?",
        "correctAnswer": "መረዳዳት",
        "options": [
          "አንድ እጅ እድፍ አያወጣም",
          "እድፍ",
          "እጅ",
          "መረዳዳት"
        ],
        "explain": "\"መረዳዳት\" = Helping each other.",
        "explainFr": "« መረዳዳት » = L'entraide."
      },
      {
        "id": "am-k2c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hand\" in Amharic?",
        "questionFr": "Comment dit-on « Main » en amharique ?",
        "correctAnswer": "እጅ",
        "options": [
          "እጅ",
          "እድፍ",
          "አንድ እጅ እድፍ አያወጣም",
          "ይርዱኝ"
        ],
        "explain": "\"እጅ\" = Hand.",
        "explainFr": "« እጅ » = Main."
      },
      {
        "id": "am-k2c2-q16",
        "type": "type-answer",
        "question": "Type \"Dirt, stain\" in Amharic",
        "questionFr": "Écris « Saleté, tache » en amharique",
        "correctAnswer": "እድፍ",
        "explain": "\"እድፍ\" = Dirt, stain.",
        "explainFr": "« እድፍ » = Saleté, tache."
      },
      {
        "id": "am-k2c2-q17",
        "type": "multiple-choice",
        "question": "People greet someone at work with \"በርቱ!\" What does it mean?",
        "questionFr": "On salue quelqu'un au travail par « በርቱ ! » Qu'est-ce que ça veut dire ?",
        "correctAnswer": "Keep it up! (be strong)",
        "options": [
          "Keep it up! (be strong)",
          "Stop working!",
          "Go home!",
          "Good night!"
        ],
        "correctAnswerFr": "Courage ! (tenez bon)",
        "optionsFr": [
          "Courage ! (tenez bon)",
          "Arrêtez de travailler !",
          "Rentrez !",
          "Bonne nuit !"
        ],
        "explain": "\"በርቱ\" = be strong: said to someone who is working. The answer: \"አመሰግናለሁ\".",
        "explainFr": "« በርቱ » = soyez forts : dit à quelqu'un qui travaille. La réponse : « አመሰግናለሁ ».",
        "talk": {
          "who": "ada",
          "line": "በርቱ!",
          "wave": true,
          "reply": "አመሰግናለሁ!"
        }
      },
      {
        "id": "am-k2c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Help me (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Aidez-moi » en amharique ?",
        "correctAnswer": "ይርዱኝ",
        "options": [
          "መረዳዳት",
          "ይርዱኝ",
          "እጅ",
          "እድፍ"
        ],
        "explain": "\"ይርዱኝ\" = Help me (polite).",
        "explainFr": "« ይርዱኝ » = Aidez-moi."
      },
      {
        "id": "am-k2c2-q19",
        "type": "type-answer",
        "question": "Type \"Helping each other\" in Amharic",
        "questionFr": "Écris « L'entraide » en amharique",
        "correctAnswer": "መረዳዳት",
        "explain": "\"መረዳዳት\" = Helping each other.",
        "explainFr": "« መረዳዳት » = L'entraide."
      },
      {
        "id": "am-k2c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"One hand cannot wash out dirt\" in Amharic?",
        "questionFr": "Comment dit-on « Une seule main ne lave pas la saleté » en amharique ?",
        "correctAnswer": "አንድ እጅ እድፍ አያወጣም",
        "options": [
          "እጅ",
          "አንድ እጅ እድፍ አያወጣም",
          "ይርዱኝ",
          "ሥራ"
        ],
        "explain": "A proverb: one hand alone cannot wash itself clean; people need each other.",
        "explainFr": "Un proverbe : une main seule ne se lave pas ; on a besoin les uns des autres."
      }
    ]
  },
  {
    "id": "am-k2c-3",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "ቀስ በቀስ: little by little",
    "titleFr": "ቀስ በቀስ : petit à petit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2c3-q1",
        "type": "multiple-choice",
        "question": "The grandfather: \"ቀስ በቀስ እንቁላል በእግሩ ይሄዳል።\" What does it teach?",
        "questionFr": "Le grand-père : « ቀስ በቀስ እንቁላል በእግሩ ይሄዳል። » Que veut-il apprendre ?",
        "correctAnswer": "Be patient: big things come little by little",
        "options": [
          "Be patient: big things come little by little",
          "Eggs are food",
          "Walk fast",
          "Never travel"
        ],
        "correctAnswerFr": "Sois patient : les grandes choses viennent petit à petit",
        "optionsFr": [
          "Sois patient : les grandes choses viennent petit à petit",
          "Les œufs se mangent",
          "Marche vite",
          "Ne voyage jamais"
        ],
        "talk": {
          "who": "elder",
          "line": "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል።"
        }
      },
      {
        "id": "am-k2c3-q2",
        "type": "multiple-choice",
        "question": "What does \"ቀስ በቀስ እንቁላል በእግሩ ይሄዳል\" mean?",
        "questionFr": "Que veut dire « ቀስ በቀስ እንቁላል በእግሩ ይሄዳል » ?",
        "correctAnswer": "Slowly, slowly, the egg walks on its own legs",
        "options": [
          "Egg",
          "Road, way",
          "Slowly, slowly, the egg walks on its own legs",
          "Little by little"
        ],
        "correctAnswerFr": "Petit à petit, l'œuf marche sur ses pattes",
        "optionsFr": [
          "Œuf",
          "Route, chemin",
          "Petit à petit, l'œuf marche sur ses pattes",
          "Petit à petit"
        ],
        "explain": "A proverb: be patient; an egg becomes a chick that walks. Big things come little by little.",
        "explainFr": "Un proverbe : sois patient ; l'œuf devient un poussin qui marche. Les grandes choses viennent petit à petit."
      },
      {
        "id": "am-k2c3-q3",
        "type": "multiple-choice",
        "question": "What does \"ቀስ በቀስ\" mean?",
        "questionFr": "Que veut dire « ቀስ በቀስ » ?",
        "correctAnswer": "Little by little",
        "options": [
          "Leg, foot",
          "Little by little",
          "Road, way",
          "Patience"
        ],
        "correctAnswerFr": "Petit à petit",
        "optionsFr": [
          "Jambe, pied",
          "Petit à petit",
          "Route, chemin",
          "Patience"
        ],
        "explain": "\"ቀስ በቀስ\" = Little by little.",
        "explainFr": "« ቀስ በቀስ » = Petit à petit."
      },
      {
        "id": "am-k2c3-q4",
        "type": "multiple-choice",
        "question": "What does \"እንቁላል\" mean?",
        "questionFr": "Que veut dire « እንቁላል » ?",
        "correctAnswer": "Egg",
        "options": [
          "Road, way",
          "Slowly, slowly, the egg walks on its own legs",
          "Little by little",
          "Egg"
        ],
        "correctAnswerFr": "Œuf",
        "optionsFr": [
          "Route, chemin",
          "Petit à petit, l'œuf marche sur ses pattes",
          "Petit à petit",
          "Œuf"
        ],
        "explain": "\"እንቁላል\" = Egg.",
        "explainFr": "« እንቁላል » = Œuf."
      },
      {
        "id": "am-k2c3-q5",
        "type": "multiple-choice",
        "question": "In the proverb, what does \"እንቁላል\" mean?",
        "questionFr": "Dans le proverbe, que veut dire « እንቁላል » ?",
        "correctAnswer": "Egg",
        "options": [
          "Egg",
          "Road",
          "Leg",
          "Bread"
        ],
        "correctAnswerFr": "Œuf",
        "optionsFr": [
          "Œuf",
          "Route",
          "Jambe",
          "Pain"
        ]
      },
      {
        "id": "am-k2c3-q6",
        "type": "multiple-choice",
        "question": "What does \"እግር\" mean?",
        "questionFr": "Que veut dire « እግር » ?",
        "correctAnswer": "Leg, foot",
        "options": [
          "Egg",
          "Slowly, slowly, the egg walks on its own legs",
          "Leg, foot",
          "Little by little"
        ],
        "correctAnswerFr": "Jambe, pied",
        "optionsFr": [
          "Œuf",
          "Petit à petit, l'œuf marche sur ses pattes",
          "Jambe, pied",
          "Petit à petit"
        ],
        "explain": "\"እግር\" = Leg, foot.",
        "explainFr": "« እግር » = Jambe, pied."
      },
      {
        "id": "am-k2c3-q7",
        "type": "multiple-choice",
        "question": "What does \"ትዕግሥት\" mean?",
        "questionFr": "Que veut dire « ትዕግሥት » ?",
        "correctAnswer": "Patience",
        "options": [
          "Egg",
          "Road, way",
          "Leg, foot",
          "Patience"
        ],
        "correctAnswerFr": "Patience",
        "optionsFr": [
          "Œuf",
          "Route, chemin",
          "Jambe, pied",
          "Patience"
        ],
        "explain": "\"ትዕግሥት\" = Patience.",
        "explainFr": "« ትዕግሥት » = Patience."
      },
      {
        "id": "am-k2c3-q8",
        "type": "multiple-choice",
        "question": "What does \"መንገድ\" mean?",
        "questionFr": "Que veut dire « መንገድ » ?",
        "correctAnswer": "Road, way",
        "options": [
          "Egg",
          "Little by little",
          "Road, way",
          "Patience"
        ],
        "correctAnswerFr": "Route, chemin",
        "optionsFr": [
          "Œuf",
          "Petit à petit",
          "Route, chemin",
          "Patience"
        ],
        "explain": "\"መንገድ\" = Road, way.",
        "explainFr": "« መንገድ » = Route, chemin."
      },
      {
        "id": "am-k2c3-q9",
        "type": "multiple-choice",
        "question": "Dawit wants to learn all the fidel letters in one day. Which proverb do you tell him?",
        "questionFr": "Dawit veut apprendre toutes les lettres du fidel en un jour. Quel proverbe lui dis-tu ?",
        "correctAnswer": "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
        "options": [
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "አንድ እጅ እድፍ አያወጣም",
          "የአባይ ልጅ ውሃ ጠማው",
          "ጅብ ከሄደ ውሻ ጮኸ"
        ]
      },
      {
        "id": "am-k2c3-q10",
        "type": "type-answer",
        "question": "Type \"Egg\" in Amharic",
        "questionFr": "Écris « Œuf » en amharique",
        "correctAnswer": "እንቁላል",
        "explain": "\"እንቁላል\" = Egg.",
        "explainFr": "« እንቁላል » = Œuf."
      },
      {
        "id": "am-k2c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Egg\" in Amharic?",
        "questionFr": "Comment dit-on « Œuf » en amharique ?",
        "correctAnswer": "እንቁላል",
        "options": [
          "እግር",
          "መንገድ",
          "ትዕግሥት",
          "እንቁላል"
        ],
        "explain": "\"እንቁላል\" = Egg.",
        "explainFr": "« እንቁላል » = Œuf."
      },
      {
        "id": "am-k2c3-q12",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explain": "Be careful and go straight.",
        "explainFr": "Faites attention et allez tout droit.",
        "place": {
          "kind": "road",
          "line": "ይጠንቀቁ! በቀጥታ ይሂዱ።"
        }
      },
      {
        "id": "am-k2c3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly, slowly, the egg walks on its own legs\" in Amharic?",
        "questionFr": "Comment dit-on « Petit à petit, l'œuf marche sur ses pattes » en amharique ?",
        "correctAnswer": "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
        "options": [
          "ትዕግሥት",
          "ቀስ በቀስ",
          "እግር",
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል"
        ],
        "explain": "A proverb: be patient; an egg becomes a chick that walks. Big things come little by little.",
        "explainFr": "Un proverbe : sois patient ; l'œuf devient un poussin qui marche. Les grandes choses viennent petit à petit."
      },
      {
        "id": "am-k2c3-q14",
        "type": "type-answer",
        "question": "Type \"Leg, foot\" in Amharic",
        "questionFr": "Écris « Jambe, pied » en amharique",
        "correctAnswer": "እግር",
        "explain": "\"እግር\" = Leg, foot.",
        "explainFr": "« እግር » = Jambe, pied."
      },
      {
        "id": "am-k2c3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Patience\" in Amharic?",
        "questionFr": "Comment dit-on « Patience » en amharique ?",
        "correctAnswer": "ትዕግሥት",
        "options": [
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "እግር",
          "ትዕግሥት",
          "መንገድ"
        ],
        "explain": "\"ትዕግሥት\" = Patience.",
        "explainFr": "« ትዕግሥት » = Patience."
      },
      {
        "id": "am-k2c3-q16",
        "type": "multiple-choice",
        "question": "Which word means \"road\"?",
        "questionFr": "Quel mot veut dire « route » ?",
        "correctAnswer": "መንገድ",
        "options": [
          "መንገድ",
          "እግር",
          "እጅ",
          "ቃል"
        ]
      },
      {
        "id": "am-k2c3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Little by little\" in Amharic?",
        "questionFr": "Comment dit-on « Petit à petit » en amharique ?",
        "correctAnswer": "ቀስ በቀስ",
        "options": [
          "ቀስ በቀስ",
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "መንገድ",
          "እንቁላል"
        ],
        "explain": "\"ቀስ በቀስ\" = Little by little.",
        "explainFr": "« ቀስ በቀስ » = Petit à petit."
      },
      {
        "id": "am-k2c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Road, way\" in Amharic?",
        "questionFr": "Comment dit-on « Route, chemin » en amharique ?",
        "correctAnswer": "መንገድ",
        "options": [
          "መንገድ",
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "እንቁላል",
          "እግር"
        ],
        "explain": "\"መንገድ\" = Road, way.",
        "explainFr": "« መንገድ » = Route, chemin."
      },
      {
        "id": "am-k2c3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Leg, foot\" in Amharic?",
        "questionFr": "Comment dit-on « Jambe, pied » en amharique ?",
        "correctAnswer": "እግር",
        "options": [
          "እግር",
          "ቀስ በቀስ",
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "መንገድ"
        ],
        "explain": "\"እግር\" = Leg, foot.",
        "explainFr": "« እግር » = Jambe, pied."
      },
      {
        "id": "am-k2c3-q20",
        "type": "type-answer",
        "question": "Type \"Little by little\" in Amharic",
        "questionFr": "Écris « Petit à petit » en amharique",
        "correctAnswer": "ቀስ በቀስ",
        "explain": "\"ቀስ በቀስ\" = Little by little.",
        "explainFr": "« ቀስ በቀስ » = Petit à petit."
      }
    ]
  },
  {
    "id": "am-k2c-4",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "The Nile and the hyena",
    "titleFr": "Le Nil et la hyène",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2c4-q1",
        "type": "multiple-choice",
        "question": "The grandfather: \"የአባይ ልጅ ውሃ ጠማው።\" What does it teach?",
        "questionFr": "Le grand-père : « የአባይ ልጅ ውሃ ጠማው። » Que veut-il apprendre ?",
        "correctAnswer": "You can lack what is all around you",
        "options": [
          "You can lack what is all around you",
          "Drink a lot of water",
          "Rivers are dangerous",
          "Children are thirsty"
        ],
        "correctAnswerFr": "On peut manquer de ce qui est tout autour de soi",
        "optionsFr": [
          "On peut manquer de ce qui est tout autour de soi",
          "Bois beaucoup d'eau",
          "Les rivières sont dangereuses",
          "Les enfants ont soif"
        ],
        "talk": {
          "who": "elder",
          "line": "የአባይ ልጅ ውሃ ጠማው።"
        }
      },
      {
        "id": "am-k2c4-q2",
        "type": "multiple-choice",
        "question": "What does \"የአባይ ልጅ ውሃ ጠማው\" mean?",
        "questionFr": "Que veut dire « የአባይ ልጅ ውሃ ጠማው » ?",
        "correctAnswer": "The Nile's child is thirsty",
        "options": [
          "The Nile's child is thirsty",
          "Dog",
          "The dog barked after the hyena had gone",
          "Hyena"
        ],
        "correctAnswerFr": "L'enfant du Nil a soif",
        "optionsFr": [
          "L'enfant du Nil a soif",
          "Chien",
          "Le chien a aboyé après le départ de la hyène",
          "Hyène"
        ],
        "explain": "A proverb: having plenty all around you and still going without it. (አባይ = the Blue Nile, which starts in Ethiopia.)",
        "explainFr": "Un proverbe : avoir de tout autour de soi et en manquer quand même. (አባይ = le Nil Bleu, qui naît en Éthiopie.)"
      },
      {
        "id": "am-k2c4-q3",
        "type": "multiple-choice",
        "question": "What does \"አባይ\" mean?",
        "questionFr": "Que veut dire « አባይ » ?",
        "correctAnswer": "The Blue Nile",
        "options": [
          "Dog",
          "He was thirsty",
          "Hyena",
          "The Blue Nile"
        ],
        "correctAnswerFr": "Le Nil Bleu",
        "optionsFr": [
          "Chien",
          "Il avait soif",
          "Hyène",
          "Le Nil Bleu"
        ],
        "explain": "\"አባይ\" = The Blue Nile.",
        "explainFr": "« አባይ » = Le Nil Bleu."
      },
      {
        "id": "am-k2c4-q4",
        "type": "multiple-choice",
        "question": "What does \"ጅብ ከሄደ ውሻ ጮኸ\" mean?",
        "questionFr": "Que veut dire « ጅብ ከሄደ ውሻ ጮኸ » ?",
        "correctAnswer": "The dog barked after the hyena had gone",
        "options": [
          "He was thirsty",
          "The Blue Nile",
          "The dog barked after the hyena had gone",
          "Hyena"
        ],
        "correctAnswerFr": "Le chien a aboyé après le départ de la hyène",
        "optionsFr": [
          "Il avait soif",
          "Le Nil Bleu",
          "Le chien a aboyé après le départ de la hyène",
          "Hyène"
        ],
        "explain": "A proverb: complaining or acting when it is already too late.",
        "explainFr": "Un proverbe : se plaindre ou agir quand il est déjà trop tard."
      },
      {
        "id": "am-k2c4-q5",
        "type": "multiple-choice",
        "question": "The grandfather: \"ጅብ ከሄደ ውሻ ጮኸ።\" What does it teach?",
        "questionFr": "Le grand-père : « ጅብ ከሄደ ውሻ ጮኸ። » Que veut-il apprendre ?",
        "correctAnswer": "Acting when it is too late is no use",
        "options": [
          "Acting when it is too late is no use",
          "Dogs are brave",
          "Hyenas are fast",
          "Sit down"
        ],
        "correctAnswerFr": "Agir trop tard ne sert à rien",
        "optionsFr": [
          "Agir trop tard ne sert à rien",
          "Les chiens sont courageux",
          "Les hyènes sont rapides",
          "Assieds-toi"
        ],
        "talk": {
          "who": "elder",
          "line": "ጅብ ከሄደ ውሻ ጮኸ።"
        }
      },
      {
        "id": "am-k2c4-q6",
        "type": "multiple-choice",
        "question": "What does \"ጅብ\" mean?",
        "questionFr": "Que veut dire « ጅብ » ?",
        "correctAnswer": "Hyena",
        "options": [
          "The Blue Nile",
          "He was thirsty",
          "Dog",
          "Hyena"
        ],
        "correctAnswerFr": "Hyène",
        "optionsFr": [
          "Le Nil Bleu",
          "Il avait soif",
          "Chien",
          "Hyène"
        ],
        "explain": "\"ጅብ\" = Hyena.",
        "explainFr": "« ጅብ » = Hyène."
      },
      {
        "id": "am-k2c4-q7",
        "type": "multiple-choice",
        "question": "What does \"ውሻ\" mean?",
        "questionFr": "Que veut dire « ውሻ » ?",
        "correctAnswer": "Dog",
        "options": [
          "Dog",
          "He was thirsty",
          "The Nile's child is thirsty",
          "Hyena"
        ],
        "correctAnswerFr": "Chien",
        "optionsFr": [
          "Chien",
          "Il avait soif",
          "L'enfant du Nil a soif",
          "Hyène"
        ],
        "explain": "\"ውሻ\" = Dog.",
        "explainFr": "« ውሻ » = Chien."
      },
      {
        "id": "am-k2c4-q8",
        "type": "multiple-choice",
        "question": "What does \"ጠማው\" mean?",
        "questionFr": "Que veut dire « ጠማው » ?",
        "correctAnswer": "He was thirsty",
        "options": [
          "He was thirsty",
          "The Blue Nile",
          "Dog",
          "The dog barked after the hyena had gone"
        ],
        "correctAnswerFr": "Il avait soif",
        "optionsFr": [
          "Il avait soif",
          "Le Nil Bleu",
          "Chien",
          "Le chien a aboyé après le départ de la hyène"
        ],
        "explain": "\"ጠማው\" = He was thirsty.",
        "explainFr": "« ጠማው » = Il avait soif."
      },
      {
        "id": "am-k2c4-q9",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።\"",
        "questionFr": "Fais ce que dit Meron : « ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ። »",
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
        "explain": "The rain is coming: help Meron with her basket.",
        "explainFr": "La pluie arrive : aide Meron avec son panier.",
        "act": {
          "scene": "obi",
          "line": "ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2c4-q10",
        "type": "type-answer",
        "question": "Type \"The Blue Nile\" in Amharic",
        "questionFr": "Écris « Le Nil Bleu » en amharique",
        "correctAnswer": "አባይ",
        "explain": "\"አባይ\" = The Blue Nile.",
        "explainFr": "« አባይ » = Le Nil Bleu."
      },
      {
        "id": "am-k2c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"He was thirsty\" in Amharic?",
        "questionFr": "Comment dit-on « Il avait soif » en amharique ?",
        "correctAnswer": "ጠማው",
        "options": [
          "ውሻ",
          "ጅብ ከሄደ ውሻ ጮኸ",
          "ጠማው",
          "ጅብ"
        ],
        "explain": "\"ጠማው\" = He was thirsty.",
        "explainFr": "« ጠማው » = Il avait soif."
      },
      {
        "id": "am-k2c4-q12",
        "type": "multiple-choice",
        "question": "Dawit shouts \"Stop, thief!\" an hour after the thief ran away. Which proverb fits?",
        "questionFr": "Dawit crie « Au voleur ! » une heure après sa fuite. Quel proverbe convient ?",
        "correctAnswer": "ጅብ ከሄደ ውሻ ጮኸ",
        "options": [
          "ጅብ ከሄደ ውሻ ጮኸ",
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "አንድ እጅ እድፍ አያወጣም",
          "የአባይ ልጅ ውሃ ጠማው"
        ]
      },
      {
        "id": "am-k2c4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"The dog barked after the hyena had gone\" in Amharic?",
        "questionFr": "Comment dit-on « Le chien a aboyé après le départ de la hyène » en amharique ?",
        "correctAnswer": "ጅብ ከሄደ ውሻ ጮኸ",
        "options": [
          "ጅብ ከሄደ ውሻ ጮኸ",
          "የአባይ ልጅ ውሃ ጠማው",
          "ጅብ",
          "አባይ"
        ],
        "explain": "A proverb: complaining or acting when it is already too late.",
        "explainFr": "Un proverbe : se plaindre ou agir quand il est déjà trop tard."
      },
      {
        "id": "am-k2c4-q14",
        "type": "type-answer",
        "question": "Type \"Dog\" in Amharic",
        "questionFr": "Écris « Chien » en amharique",
        "correctAnswer": "ውሻ",
        "explain": "\"ውሻ\" = Dog.",
        "explainFr": "« ውሻ » = Chien."
      },
      {
        "id": "am-k2c4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hyena\" in Amharic?",
        "questionFr": "Comment dit-on « Hyène » en amharique ?",
        "correctAnswer": "ጅብ",
        "options": [
          "አባይ",
          "ጠማው",
          "ውሻ",
          "ጅብ"
        ],
        "explain": "\"ጅብ\" = Hyena.",
        "explainFr": "« ጅብ » = Hyène."
      },
      {
        "id": "am-k2c4-q16",
        "type": "multiple-choice",
        "question": "A family grows coffee but has no coffee to drink at home. Which proverb fits?",
        "questionFr": "Une famille cultive le café mais n'en a pas à boire. Quel proverbe convient ?",
        "correctAnswer": "የአባይ ልጅ ውሃ ጠማው",
        "options": [
          "የአባይ ልጅ ውሃ ጠማው",
          "ጅብ ከሄደ ውሻ ጮኸ",
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "አንድ እጅ እድፍ አያወጣም"
        ]
      },
      {
        "id": "am-k2c4-q17",
        "type": "type-answer",
        "question": "Type \"Hyena\" in Amharic",
        "questionFr": "Écris « Hyène » en amharique",
        "correctAnswer": "ጅብ",
        "explain": "\"ጅብ\" = Hyena.",
        "explainFr": "« ጅብ » = Hyène."
      },
      {
        "id": "am-k2c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"The Blue Nile\" in Amharic?",
        "questionFr": "Comment dit-on « Le Nil Bleu » en amharique ?",
        "correctAnswer": "አባይ",
        "options": [
          "የአባይ ልጅ ውሃ ጠማው",
          "ጅብ ከሄደ ውሻ ጮኸ",
          "አባይ",
          "ጅብ"
        ],
        "explain": "\"አባይ\" = The Blue Nile.",
        "explainFr": "« አባይ » = Le Nil Bleu."
      },
      {
        "id": "am-k2c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"The Nile's child is thirsty\" in Amharic?",
        "questionFr": "Comment dit-on « L'enfant du Nil a soif » en amharique ?",
        "correctAnswer": "የአባይ ልጅ ውሃ ጠማው",
        "options": [
          "ጠማው",
          "የአባይ ልጅ ውሃ ጠማው",
          "አባይ",
          "ጅብ"
        ],
        "explain": "A proverb: having plenty all around you and still going without it. (አባይ = the Blue Nile, which starts in Ethiopia.)",
        "explainFr": "Un proverbe : avoir de tout autour de soi et en manquer quand même. (አባይ = le Nil Bleu, qui naît en Éthiopie.)"
      },
      {
        "id": "am-k2c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Dog\" in Amharic?",
        "questionFr": "Comment dit-on « Chien » en amharique ?",
        "correctAnswer": "ውሻ",
        "options": [
          "ጅብ ከሄደ ውሻ ጮኸ",
          "ጠማው",
          "ውሻ",
          "ጅብ"
        ],
        "explain": "\"ውሻ\" = Dog.",
        "explainFr": "« ውሻ » = Chien."
      }
    ]
  },
  {
    "id": "am-k2c-5",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the proverbs chest",
    "titleFr": "Révision : le coffre des proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2c5-q1",
        "type": "multiple-choice",
        "question": "What does \"ይርዱኝ\" mean?",
        "questionFr": "Que veut dire « ይርዱኝ » ?",
        "correctAnswer": "Help me (polite)",
        "options": [
          "One hand cannot wash out dirt",
          "Help me (polite)",
          "Work",
          "Hand"
        ],
        "correctAnswerFr": "Aidez-moi",
        "optionsFr": [
          "Une seule main ne lave pas la saleté",
          "Aidez-moi",
          "Travail",
          "Main"
        ],
        "explain": "\"ይርዱኝ\" = Help me (polite).",
        "explainFr": "« ይርዱኝ » = Aidez-moi."
      },
      {
        "id": "am-k2c5-q2",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።\"",
        "questionFr": "Fais ce que dit Meron : « ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ። »",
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
        "explain": "The rain is coming: help Meron with her basket.",
        "explainFr": "La pluie arrive : aide Meron avec son panier.",
        "act": {
          "scene": "obi",
          "line": "ዝናብ ሊመጣ ነው! ቅርጫቱን ይውሰዱ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2c5-q3",
        "type": "type-answer",
        "question": "Type \"Dirt, stain\" in Amharic",
        "questionFr": "Écris « Saleté, tache » en amharique",
        "correctAnswer": "እድፍ",
        "explain": "\"እድፍ\" = Dirt, stain.",
        "explainFr": "« እድፍ » = Saleté, tache."
      },
      {
        "id": "am-k2c5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Écoutez » en amharique ?",
        "correctAnswer": "ያዳምጡ",
        "options": [
          "ምሳሌ",
          "ያዳምጡ",
          "ሽማግሌ",
          "ጥበብ"
        ],
        "explain": "\"ያዳምጡ\" = Listen (polite).",
        "explainFr": "« ያዳምጡ » = Écoutez."
      },
      {
        "id": "am-k2c5-q5",
        "type": "multiple-choice",
        "question": "Show Dawit the way. Tap the road.",
        "questionFr": "Montre le chemin à Dawit. Touche la route.",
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
        "explain": "Be careful and go straight.",
        "explainFr": "Faites attention et allez tout droit.",
        "place": {
          "kind": "road",
          "line": "ይጠንቀቁ! በቀጥታ ይሂዱ።"
        }
      },
      {
        "id": "am-k2c5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"The Nile's child is thirsty\" in Amharic?",
        "questionFr": "Comment dit-on « L'enfant du Nil a soif » en amharique ?",
        "correctAnswer": "የአባይ ልጅ ውሃ ጠማው",
        "options": [
          "ጠማው",
          "የአባይ ልጅ ውሃ ጠማው",
          "አባይ",
          "ጅብ"
        ],
        "explain": "A proverb: having plenty all around you and still going without it. (አባይ = the Blue Nile, which starts in Ethiopia.)",
        "explainFr": "Un proverbe : avoir de tout autour de soi et en manquer quand même. (አባይ = le Nil Bleu, qui naît en Éthiopie.)"
      },
      {
        "id": "am-k2c5-q7",
        "type": "multiple-choice",
        "question": "In the proverb, what does \"እንቁላል\" mean?",
        "questionFr": "Dans le proverbe, que veut dire « እንቁላል » ?",
        "correctAnswer": "Egg",
        "options": [
          "Egg",
          "Road",
          "Leg",
          "Bread"
        ],
        "correctAnswerFr": "Œuf",
        "optionsFr": [
          "Œuf",
          "Route",
          "Jambe",
          "Pain"
        ]
      },
      {
        "id": "am-k2c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"The dog barked after the hyena had gone\" in Amharic?",
        "questionFr": "Comment dit-on « Le chien a aboyé après le départ de la hyène » en amharique ?",
        "correctAnswer": "ጅብ ከሄደ ውሻ ጮኸ",
        "options": [
          "ጅብ ከሄደ ውሻ ጮኸ",
          "የአባይ ልጅ ውሃ ጠማው",
          "ጅብ",
          "አባይ"
        ],
        "explain": "A proverb: complaining or acting when it is already too late.",
        "explainFr": "Un proverbe : se plaindre ou agir quand il est déjà trop tard."
      },
      {
        "id": "am-k2c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Word\" in Amharic?",
        "questionFr": "Comment dit-on « Parole, mot » en amharique ?",
        "correctAnswer": "ቃል",
        "options": [
          "ሽማግሌ",
          "ያዳምጡ",
          "ምሳሌ",
          "ቃል"
        ],
        "explain": "\"ቃል\" = Word.",
        "explainFr": "« ቃል » = Parole, mot."
      },
      {
        "id": "am-k2c5-q10",
        "type": "type-answer",
        "question": "Type \"Elder, old man\" in Amharic",
        "questionFr": "Écris « Ancien, vieillard » en amharique",
        "correctAnswer": "ሽማግሌ",
        "explain": "\"ሽማግሌ\" = an elder; elders also settle quarrels.",
        "explainFr": "« ሽማግሌ » = un ancien ; les anciens règlent aussi les disputes."
      },
      {
        "id": "am-k2c5-q11",
        "type": "type-answer",
        "question": "Type \"Egg\" in Amharic",
        "questionFr": "Écris « Œuf » en amharique",
        "correctAnswer": "እንቁላል",
        "explain": "\"እንቁላል\" = Egg.",
        "explainFr": "« እንቁላል » = Œuf."
      },
      {
        "id": "am-k2c5-q12",
        "type": "type-answer",
        "question": "Type \"Hyena\" in Amharic",
        "questionFr": "Écris « Hyène » en amharique",
        "correctAnswer": "ጅብ",
        "explain": "\"ጅብ\" = Hyena.",
        "explainFr": "« ጅብ » = Hyène."
      },
      {
        "id": "am-k2c5-q13",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ይቀመጡ፣ ያዳምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ይቀመጡ፣ ያዳምጡ። »",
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
        "explain": "\"ይቀመጡ፣ ያዳምጡ\" = sit and listen.",
        "explainFr": "« ይቀመጡ፣ ያዳምጡ » = asseyez-vous et écoutez.",
        "act": {
          "scene": "obi",
          "line": "ይቀመጡ፣ ያዳምጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2c5-q14",
        "type": "multiple-choice",
        "question": "Which word means \"road\"?",
        "questionFr": "Quel mot veut dire « route » ?",
        "correctAnswer": "መንገድ",
        "options": [
          "መንገድ",
          "እግር",
          "እጅ",
          "ቃል"
        ]
      },
      {
        "id": "am-k2c5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Hyena\" in Amharic?",
        "questionFr": "Comment dit-on « Hyène » en amharique ?",
        "correctAnswer": "ጅብ",
        "options": [
          "አባይ",
          "ጠማው",
          "ውሻ",
          "ጅብ"
        ],
        "explain": "\"ጅብ\" = Hyena.",
        "explainFr": "« ጅብ » = Hyène."
      },
      {
        "id": "am-k2c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly, slowly, the egg walks on its own legs\" in Amharic?",
        "questionFr": "Comment dit-on « Petit à petit, l'œuf marche sur ses pattes » en amharique ?",
        "correctAnswer": "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
        "options": [
          "ትዕግሥት",
          "ቀስ በቀስ",
          "እግር",
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል"
        ],
        "explain": "A proverb: be patient; an egg becomes a chick that walks. Big things come little by little.",
        "explainFr": "Un proverbe : sois patient ; l'œuf devient un poussin qui marche. Les grandes choses viennent petit à petit."
      },
      {
        "id": "am-k2c5-q17",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ይርዱኝ! ቅርጫቱን ይውሰዱ።\"",
        "questionFr": "Fais ce que dit Meron : « ይርዱኝ! ቅርጫቱን ይውሰዱ። »",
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
        "explain": "\"ይርዱኝ\" = help me.",
        "explainFr": "« ይርዱኝ » = aidez-moi.",
        "act": {
          "scene": "obi",
          "line": "ይርዱኝ! ቅርጫቱን ይውሰዱ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k2c5-q18",
        "type": "multiple-choice",
        "question": "What does \"መረዳዳት\" mean?",
        "questionFr": "Que veut dire « መረዳዳት » ?",
        "correctAnswer": "Helping each other",
        "options": [
          "Helping each other",
          "Hand",
          "Dirt, stain",
          "Help me (polite)"
        ],
        "correctAnswerFr": "L'entraide",
        "optionsFr": [
          "L'entraide",
          "Main",
          "Saleté, tache",
          "Aidez-moi"
        ],
        "explain": "\"መረዳዳት\" = Helping each other.",
        "explainFr": "« መረዳዳት » = L'entraide."
      },
      {
        "id": "am-k2c5-q19",
        "type": "type-answer",
        "question": "Type \"Listen (polite)\" in Amharic",
        "questionFr": "Écris « Écoutez » en amharique",
        "correctAnswer": "ያዳምጡ",
        "explain": "\"ያዳምጡ\" = Listen (polite).",
        "explainFr": "« ያዳምጡ » = Écoutez."
      },
      {
        "id": "am-k2c5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Helping each other\" in Amharic?",
        "questionFr": "Comment dit-on « L'entraide » en amharique ?",
        "correctAnswer": "መረዳዳት",
        "options": [
          "አንድ እጅ እድፍ አያወጣም",
          "እድፍ",
          "እጅ",
          "መረዳዳት"
        ],
        "explain": "\"መረዳዳት\" = Helping each other.",
        "explainFr": "« መረዳዳት » = L'entraide."
      }
    ]
  },
  {
    "id": "am-k2c-6",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "An evening of proverbs",
    "titleFr": "Une soirée de proverbes",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2c6-q1",
        "type": "multiple-choice",
        "question": "Evening by the fire. The grandfather says \"ያዳምጡ።\" What do you do?",
        "questionFr": "Le soir près du feu. Le grand-père dit « ያዳምጡ። » Que fais-tu ?",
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
          "line": "ያዳምጡ።"
        }
      },
      {
        "id": "am-k2c6-q2",
        "type": "multiple-choice",
        "question": "What does \"እግር\" mean?",
        "questionFr": "Que veut dire « እግር » ?",
        "correctAnswer": "Leg, foot",
        "options": [
          "Egg",
          "Slowly, slowly, the egg walks on its own legs",
          "Leg, foot",
          "Little by little"
        ],
        "correctAnswerFr": "Jambe, pied",
        "optionsFr": [
          "Œuf",
          "Petit à petit, l'œuf marche sur ses pattes",
          "Jambe, pied",
          "Petit à petit"
        ],
        "explain": "\"እግር\" = Leg, foot.",
        "explainFr": "« እግር » = Jambe, pied."
      },
      {
        "id": "am-k2c6-q3",
        "type": "type-answer",
        "question": "Type \"The Blue Nile\" in Amharic",
        "questionFr": "Écris « Le Nil Bleu » en amharique",
        "correctAnswer": "አባይ",
        "explain": "\"አባይ\" = The Blue Nile.",
        "explainFr": "« አባይ » = Le Nil Bleu."
      },
      {
        "id": "am-k2c6-q4",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ይቀመጡ፣ ያዳምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ይቀመጡ፣ ያዳምጡ። »",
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
        "explainFr": "Asseyez-vous et écoutez.",
        "act": {
          "scene": "obi",
          "line": "ይቀመጡ፣ ያዳምጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2c6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Leg, foot\" in Amharic?",
        "questionFr": "Comment dit-on « Jambe, pied » en amharique ?",
        "correctAnswer": "እግር",
        "options": [
          "እግር",
          "ቀስ በቀስ",
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "መንገድ"
        ],
        "explain": "\"እግር\" = Leg, foot.",
        "explainFr": "« እግር » = Jambe, pied."
      },
      {
        "id": "am-k2c6-q6",
        "type": "multiple-choice",
        "question": "Where do the proverbs come from?",
        "questionFr": "D'où viennent les proverbes ?",
        "correctAnswer": "From the forefathers",
        "options": [
          "From the forefathers",
          "From the radio",
          "From the children",
          "From books only"
        ],
        "correctAnswerFr": "Des aïeux",
        "optionsFr": [
          "Des aïeux",
          "De la radio",
          "Des enfants",
          "Seulement des livres"
        ],
        "explain": "ምሳሌ are the words of the አባቶች (forefathers), passed from elder to child.",
        "explainFr": "Les ምሳሌ sont les paroles des አባቶች (aïeux), transmises des anciens aux enfants."
      },
      {
        "id": "am-k2c6-q7",
        "type": "multiple-choice",
        "question": "Meron needs help carrying the coffee things. What does she say?",
        "questionFr": "Meron a besoin d'aide pour porter le café. Que dit-elle ?",
        "correctAnswer": "ይርዱኝ",
        "options": [
          "ይርዱኝ",
          "ያዳምጡ",
          "ይጠንቀቁ",
          "ችግር የለም"
        ]
      },
      {
        "id": "am-k2c6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Écoutez » en amharique ?",
        "correctAnswer": "ያዳምጡ",
        "options": [
          "ምሳሌ",
          "ያዳምጡ",
          "ሽማግሌ",
          "ጥበብ"
        ],
        "explain": "\"ያዳምጡ\" = Listen (polite).",
        "explainFr": "« ያዳምጡ » = Écoutez."
      },
      {
        "id": "am-k2c6-q9",
        "type": "type-answer",
        "question": "Type \"Hand\" in Amharic",
        "questionFr": "Écris « Main » en amharique",
        "correctAnswer": "እጅ",
        "explain": "\"እጅ\" = Hand.",
        "explainFr": "« እጅ » = Main."
      },
      {
        "id": "am-k2c6-q10",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እባክዎ ውሃ ይስጡኝ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እባክዎ ውሃ ይስጡኝ። »",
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
          "line": "እባክዎ ውሃ ይስጡኝ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2c6-q11",
        "type": "multiple-choice",
        "question": "What does \"እንቁላል\" mean?",
        "questionFr": "Que veut dire « እንቁላል » ?",
        "correctAnswer": "Egg",
        "options": [
          "Road, way",
          "Slowly, slowly, the egg walks on its own legs",
          "Little by little",
          "Egg"
        ],
        "correctAnswerFr": "Œuf",
        "optionsFr": [
          "Route, chemin",
          "Petit à petit, l'œuf marche sur ses pattes",
          "Petit à petit",
          "Œuf"
        ],
        "explain": "\"እንቁላል\" = Egg.",
        "explainFr": "« እንቁላል » = Œuf."
      },
      {
        "id": "am-k2c6-q12",
        "type": "multiple-choice",
        "question": "Dawit wants to learn all the fidel letters in one day. Which proverb do you tell him?",
        "questionFr": "Dawit veut apprendre toutes les lettres du fidel en un jour. Quel proverbe lui dis-tu ?",
        "correctAnswer": "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
        "options": [
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "አንድ እጅ እድፍ አያወጣም",
          "የአባይ ልጅ ውሃ ጠማው",
          "ጅብ ከሄደ ውሻ ጮኸ"
        ]
      },
      {
        "id": "am-k2c6-q13",
        "type": "multiple-choice",
        "question": "Dawit wants everything at once. What does the grandfather tell him?",
        "questionFr": "Dawit veut tout, tout de suite. Que lui dit le grand-père ?",
        "correctAnswer": "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
        "options": [
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "አንድ እጅ እድፍ አያወጣም",
          "የአባይ ልጅ ውሃ ጠማው",
          "ጅብ ከሄደ ውሻ ጮኸ"
        ]
      },
      {
        "id": "am-k2c6-q14",
        "type": "type-answer",
        "question": "Type \"Leg, foot\" in Amharic",
        "questionFr": "Écris « Jambe, pied » en amharique",
        "correctAnswer": "እግር",
        "explain": "\"እግር\" = Leg, foot.",
        "explainFr": "« እግር » = Jambe, pied."
      },
      {
        "id": "am-k2c6-q15",
        "type": "multiple-choice",
        "question": "What does \"መረዳዳት\" mean?",
        "questionFr": "Que veut dire « መረዳዳት » ?",
        "correctAnswer": "Helping each other",
        "options": [
          "Helping each other",
          "Hand",
          "Dirt, stain",
          "Help me (polite)"
        ],
        "correctAnswerFr": "L'entraide",
        "optionsFr": [
          "L'entraide",
          "Main",
          "Saleté, tache",
          "Aidez-moi"
        ],
        "explain": "\"መረዳዳት\" = Helping each other.",
        "explainFr": "« መረዳዳት » = L'entraide."
      },
      {
        "id": "am-k2c6-q16",
        "type": "multiple-choice",
        "question": "\"ምሳሌ የአባቶች ቃል ነው።\" What does the grandfather say?",
        "questionFr": "« ምሳሌ የአባቶች ቃል ነው። » Que dit le grand-père ?",
        "correctAnswer": "Proverbs are the words of the forefathers",
        "options": [
          "Proverbs are the words of the forefathers",
          "Proverbs are for children",
          "Proverbs are songs",
          "Proverbs are new"
        ],
        "correctAnswerFr": "Les proverbes sont les paroles des aïeux",
        "optionsFr": [
          "Les proverbes sont les paroles des aïeux",
          "Les proverbes sont pour les enfants",
          "Les proverbes sont des chansons",
          "Les proverbes sont nouveaux"
        ]
      },
      {
        "id": "am-k2c6-q17",
        "type": "multiple-choice",
        "question": "What does \"እጅ\" mean?",
        "questionFr": "Que veut dire « እጅ » ?",
        "correctAnswer": "Hand",
        "options": [
          "Work",
          "One hand cannot wash out dirt",
          "Hand",
          "Help me (polite)"
        ],
        "correctAnswerFr": "Main",
        "optionsFr": [
          "Travail",
          "Une seule main ne lave pas la saleté",
          "Main",
          "Aidez-moi"
        ],
        "explain": "\"እጅ\" = Hand.",
        "explainFr": "« እጅ » = Main."
      },
      {
        "id": "am-k2c6-q18",
        "type": "multiple-choice",
        "question": "Which word means \"road\"?",
        "questionFr": "Quel mot veut dire « route » ?",
        "correctAnswer": "መንገድ",
        "options": [
          "መንገድ",
          "እግር",
          "እጅ",
          "ቃል"
        ]
      },
      {
        "id": "am-k2c6-q19",
        "type": "multiple-choice",
        "question": "In the proverb, what does \"እጅ\" mean?",
        "questionFr": "Dans le proverbe, que veut dire « እጅ » ?",
        "correctAnswer": "Hand",
        "options": [
          "Hand",
          "Work",
          "Water",
          "Help"
        ],
        "correctAnswerFr": "Main",
        "optionsFr": [
          "Main",
          "Travail",
          "Eau",
          "Aide"
        ]
      },
      {
        "id": "am-k2c6-q20",
        "type": "multiple-choice",
        "question": "What does \"ትዕግሥት\" mean?",
        "questionFr": "Que veut dire « ትዕግሥት » ?",
        "correctAnswer": "Patience",
        "options": [
          "Egg",
          "Road, way",
          "Leg, foot",
          "Patience"
        ],
        "correctAnswerFr": "Patience",
        "optionsFr": [
          "Œuf",
          "Route, chemin",
          "Jambe, pied",
          "Patience"
        ],
        "explain": "\"ትዕግሥት\" = Patience.",
        "explainFr": "« ትዕግሥት » = Patience."
      }
    ]
  },
  {
    "id": "am-k2c-7",
    "stageId": "amharic-stage-2",
    "stage": 2,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The grandfather's proverbs test",
    "titleFr": "L'épreuve des proverbes du grand-père",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k2c7-q1",
        "type": "multiple-choice",
        "question": "The proverbs test. Finish the proverb: \"ቀስ በቀስ እንቁላል …\"",
        "questionFr": "L'épreuve des proverbes. Termine le proverbe : « ቀስ በቀስ እንቁላል … »",
        "correctAnswer": "በእግሩ ይሄዳል",
        "options": [
          "በእግሩ ይሄዳል",
          "እድፍ አያወጣም",
          "ውሃ ጠማው",
          "ውሻ ጮኸ"
        ],
        "explain": "\"ቀስ በቀስ እንቁላል በእግሩ ይሄዳል\" = slowly, slowly, the egg walks on its own legs.",
        "explainFr": "« ቀስ በቀስ እንቁላል በእግሩ ይሄዳል » = petit à petit, l'œuf marche sur ses pattes.",
        "talk": {
          "who": "elder",
          "line": "ቀስ በቀስ እንቁላል …"
        }
      },
      {
        "id": "am-k2c7-m1",
        "type": "multiple-choice",
        "question": "What does \"ሽማግሌ\" mean?",
        "questionFr": "Que veut dire « ሽማግሌ » ?",
        "correctAnswer": "Elder, old man",
        "options": [
          "The fathers, the forefathers",
          "Wisdom",
          "Elder, old man",
          "A proverb, saying"
        ],
        "correctAnswerFr": "Ancien, vieillard",
        "optionsFr": [
          "Les pères, les aïeux",
          "Sagesse",
          "Ancien, vieillard",
          "Un proverbe"
        ],
        "explain": "\"ሽማግሌ\" = an elder; elders also settle quarrels.",
        "explainFr": "« ሽማግሌ » = un ancien ; les anciens règlent aussi les disputes."
      },
      {
        "id": "am-k2c7-m2",
        "type": "type-answer",
        "question": "Type \"The Blue Nile\" in Amharic",
        "questionFr": "Écris « Le Nil Bleu » en amharique",
        "correctAnswer": "አባይ",
        "explain": "\"አባይ\" = The Blue Nile.",
        "explainFr": "« አባይ » = Le Nil Bleu."
      },
      {
        "id": "am-k2c7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Wisdom\" in Amharic?",
        "questionFr": "Comment dit-on « Sagesse » en amharique ?",
        "correctAnswer": "ጥበብ",
        "options": [
          "ቃል",
          "ጥበብ",
          "ምሳሌ",
          "ያዳምጡ"
        ],
        "explain": "\"ጥበብ\" = Wisdom.",
        "explainFr": "« ጥበብ » = Sagesse."
      },
      {
        "id": "am-k2c7-m4",
        "type": "type-answer",
        "question": "Type \"Listen (polite)\" in Amharic",
        "questionFr": "Écris « Écoutez » en amharique",
        "correctAnswer": "ያዳምጡ",
        "explain": "\"ያዳምጡ\" = Listen (polite).",
        "explainFr": "« ያዳምጡ » = Écoutez."
      },
      {
        "id": "am-k2c7-m5",
        "type": "multiple-choice",
        "question": "Dawit shouts \"Stop, thief!\" an hour after the thief ran away. Which proverb fits?",
        "questionFr": "Dawit crie « Au voleur ! » une heure après sa fuite. Quel proverbe convient ?",
        "correctAnswer": "ጅብ ከሄደ ውሻ ጮኸ",
        "options": [
          "ጅብ ከሄደ ውሻ ጮኸ",
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "አንድ እጅ እድፍ አያወጣም",
          "የአባይ ልጅ ውሃ ጠማው"
        ]
      },
      {
        "id": "am-k2c7-m6",
        "type": "type-answer",
        "question": "Type \"Hand\" in Amharic",
        "questionFr": "Écris « Main » en amharique",
        "correctAnswer": "እጅ",
        "explain": "\"እጅ\" = Hand.",
        "explainFr": "« እጅ » = Main."
      },
      {
        "id": "am-k2c7-m7",
        "type": "multiple-choice",
        "question": "What does \"ውሻ\" mean?",
        "questionFr": "Que veut dire « ውሻ » ?",
        "correctAnswer": "Dog",
        "options": [
          "Dog",
          "He was thirsty",
          "The Nile's child is thirsty",
          "Hyena"
        ],
        "correctAnswerFr": "Chien",
        "optionsFr": [
          "Chien",
          "Il avait soif",
          "L'enfant du Nil a soif",
          "Hyène"
        ],
        "explain": "\"ውሻ\" = Dog.",
        "explainFr": "« ውሻ » = Chien."
      },
      {
        "id": "am-k2c7-m8",
        "type": "multiple-choice",
        "question": "How do you say \"Egg\" in Amharic?",
        "questionFr": "Comment dit-on « Œuf » en amharique ?",
        "correctAnswer": "እንቁላል",
        "options": [
          "እግር",
          "መንገድ",
          "ትዕግሥት",
          "እንቁላል"
        ],
        "explain": "\"እንቁላል\" = Egg.",
        "explainFr": "« እንቁላል » = Œuf."
      },
      {
        "id": "am-k2c7-m9",
        "type": "multiple-choice",
        "question": "What does \"ትዕግሥት\" mean?",
        "questionFr": "Que veut dire « ትዕግሥት » ?",
        "correctAnswer": "Patience",
        "options": [
          "Egg",
          "Road, way",
          "Leg, foot",
          "Patience"
        ],
        "correctAnswerFr": "Patience",
        "optionsFr": [
          "Œuf",
          "Route, chemin",
          "Jambe, pied",
          "Patience"
        ],
        "explain": "\"ትዕግሥት\" = Patience.",
        "explainFr": "« ትዕግሥት » = Patience."
      },
      {
        "id": "am-k2c7-m10",
        "type": "type-answer",
        "question": "Type \"Dirt, stain\" in Amharic",
        "questionFr": "Écris « Saleté, tache » en amharique",
        "correctAnswer": "እድፍ",
        "explain": "\"እድፍ\" = Dirt, stain.",
        "explainFr": "« እድፍ » = Saleté, tache."
      },
      {
        "id": "am-k2c7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"The Blue Nile\" in Amharic?",
        "questionFr": "Comment dit-on « Le Nil Bleu » en amharique ?",
        "correctAnswer": "አባይ",
        "options": [
          "የአባይ ልጅ ውሃ ጠማው",
          "ጅብ ከሄደ ውሻ ጮኸ",
          "አባይ",
          "ጅብ"
        ],
        "explain": "\"አባይ\" = The Blue Nile.",
        "explainFr": "« አባይ » = Le Nil Bleu."
      },
      {
        "id": "am-k2c7-m12",
        "type": "multiple-choice",
        "question": "Dawit wants to learn all the fidel letters in one day. Which proverb do you tell him?",
        "questionFr": "Dawit veut apprendre toutes les lettres du fidel en un jour. Quel proverbe lui dis-tu ?",
        "correctAnswer": "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
        "options": [
          "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል",
          "አንድ እጅ እድፍ አያወጣም",
          "የአባይ ልጅ ውሃ ጠማው",
          "ጅብ ከሄደ ውሻ ጮኸ"
        ]
      },
      {
        "id": "am-k2c7-m13",
        "type": "multiple-choice",
        "question": "What does \"እግር\" mean?",
        "questionFr": "Que veut dire « እግር » ?",
        "correctAnswer": "Leg, foot",
        "options": [
          "Egg",
          "Slowly, slowly, the egg walks on its own legs",
          "Leg, foot",
          "Little by little"
        ],
        "correctAnswerFr": "Jambe, pied",
        "optionsFr": [
          "Œuf",
          "Petit à petit, l'œuf marche sur ses pattes",
          "Jambe, pied",
          "Petit à petit"
        ],
        "explain": "\"እግር\" = Leg, foot.",
        "explainFr": "« እግር » = Jambe, pied."
      },
      {
        "id": "am-k2c7-m14",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"እባክዎ ውሃ ይስጡኝ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « እባክዎ ውሃ ይስጡኝ። »",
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
          "line": "እባክዎ ውሃ ይስጡኝ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2c7-m15",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ይቀመጡ፣ ያዳምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ይቀመጡ፣ ያዳምጡ። »",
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
        "explainFr": "Asseyez-vous et écoutez.",
        "act": {
          "scene": "obi",
          "line": "ይቀመጡ፣ ያዳምጡ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k2c7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Word\" in Amharic?",
        "questionFr": "Comment dit-on « Parole, mot » en amharique ?",
        "correctAnswer": "ቃል",
        "options": [
          "ሽማግሌ",
          "ያዳምጡ",
          "ምሳሌ",
          "ቃል"
        ],
        "explain": "\"ቃል\" = Word.",
        "explainFr": "« ቃል » = Parole, mot."
      },
      {
        "id": "am-k2c7-m17",
        "type": "type-answer",
        "question": "Type \"Helping each other\" in Amharic",
        "questionFr": "Écris « L'entraide » en amharique",
        "correctAnswer": "መረዳዳት",
        "explain": "\"መረዳዳት\" = Helping each other.",
        "explainFr": "« መረዳዳት » = L'entraide."
      },
      {
        "id": "am-k2c7-m18",
        "type": "multiple-choice",
        "question": "In the proverb, what does \"እጅ\" mean?",
        "questionFr": "Dans le proverbe, que veut dire « እጅ » ?",
        "correctAnswer": "Hand",
        "options": [
          "Hand",
          "Work",
          "Water",
          "Help"
        ],
        "correctAnswerFr": "Main",
        "optionsFr": [
          "Main",
          "Travail",
          "Eau",
          "Aide"
        ]
      },
      {
        "id": "am-k2c7-q20",
        "type": "multiple-choice",
        "question": "The grandfather: \"ጥበበኛ ነዎት!\" What does he say?",
        "questionFr": "Le grand-père : « ጥበበኛ ነዎት ! » Que dit-il ?",
        "correctAnswer": "You are wise!",
        "options": [
          "You are wise!",
          "You are tired!",
          "You talk too much!",
          "You are late!"
        ],
        "correctAnswerFr": "Tu es sage !",
        "optionsFr": [
          "Tu es sage !",
          "Tu es fatigué !",
          "Tu parles trop !",
          "Tu es en retard !"
        ],
        "explain": "\"ጥበበኛ\" = a wise person (ጥበብ = wisdom), \"ነዎት\" = you are (polite).",
        "explainFr": "« ጥበበኛ » = un sage (ጥበብ = sagesse), « ነዎት » = vous êtes.",
        "talk": {
          "who": "elder",
          "line": "ጥበበኛ ነዎት!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-2
  // >>> stage-3 (art/lessons/amharic_stage3.py)
  {
    "id": "am-k3a-1",
    "stageId": "amharic-stage-3",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "ትምህርት ቤት: at school",
    "titleFr": "ትምህርት ቤት : à l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3a1-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ተነሱ!\"",
        "questionFr": "Fais ce que dit l'enseignant : « ተነሱ! »",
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
        "explain": "Class starts: \"ተነሱ!\" = stand up (all of you). Tap yourself.",
        "explainFr": "La classe commence : « ተነሱ ! » = levez-vous. Touche-toi.",
        "act": {
          "scene": "school",
          "line": "ተነሱ!"
        }
      },
      {
        "id": "am-k3a1-q2",
        "type": "multiple-choice",
        "question": "What does \"መምህር\" mean?",
        "questionFr": "Que veut dire « መምህር » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Bag",
          "Book",
          "School",
          "Teacher"
        ],
        "correctAnswerFr": "Enseignant",
        "optionsFr": [
          "Sac",
          "Livre",
          "École",
          "Enseignant"
        ],
        "explain": "\"መምህር\" = a (man) teacher; a woman teacher is \"መምህርት\".",
        "explainFr": "« መምህር » = un enseignant ; une enseignante = « መምህርት »."
      },
      {
        "id": "am-k3a1-q3",
        "type": "multiple-choice",
        "question": "The class greets the teacher in the morning. What do they say?",
        "questionFr": "La classe salue l'enseignant le matin. Que dit-elle ?",
        "correctAnswer": "እንደምን አደሩ፣ መምህር",
        "options": [
          "እንደምን አደሩ፣ መምህር",
          "ደህና እደሩ፣ መምህር",
          "መልካም ልደት",
          "ቆሎ ይውሰዱ"
        ],
        "explain": "The class stands and greets the teacher together with the polite morning greeting.",
        "explainFr": "La classe se lève et salue l'enseignant ensemble avec la salutation polie du matin."
      },
      {
        "id": "am-k3a1-q4",
        "type": "multiple-choice",
        "question": "What does \"ተማሪ\" mean?",
        "questionFr": "Que veut dire « ተማሪ » ?",
        "correctAnswer": "Pupil, student",
        "options": [
          "Bag",
          "Board, blackboard",
          "Book",
          "Pupil, student"
        ],
        "correctAnswerFr": "Élève",
        "optionsFr": [
          "Sac",
          "Tableau",
          "Livre",
          "Élève"
        ],
        "explain": "\"ተማሪ\" comes from \"መማር\" = to learn: the one who learns.",
        "explainFr": "« ተማሪ » vient de « መማር » = apprendre : celui qui apprend."
      },
      {
        "id": "am-k3a1-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ተቀመጡ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ተቀመጡ። »",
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
        "explain": "\"ተቀመጡ\" = sit down (all of you). Tap your bench.",
        "explainFr": "« ተቀመጡ » = asseyez-vous. Touche ton banc.",
        "act": {
          "scene": "school",
          "line": "ተቀመጡ።",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "am-k3a1-q6",
        "type": "multiple-choice",
        "question": "What does \"ቦርሳ\" mean?",
        "questionFr": "Que veut dire « ቦርሳ » ?",
        "correctAnswer": "Bag",
        "options": [
          "Board, blackboard",
          "Bag",
          "Chalk",
          "School"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Tableau",
          "Sac",
          "Craie",
          "École"
        ],
        "explain": "\"ቦርሳ\" = Bag.",
        "explainFr": "« ቦርሳ » = Sac."
      },
      {
        "id": "am-k3a1-q7",
        "type": "multiple-choice",
        "question": "What does \"ሰሌዳ\" mean?",
        "questionFr": "Que veut dire « ሰሌዳ » ?",
        "correctAnswer": "Board, blackboard",
        "options": [
          "Book",
          "Teacher",
          "Board, blackboard",
          "Chalk"
        ],
        "correctAnswerFr": "Tableau",
        "optionsFr": [
          "Livre",
          "Enseignant",
          "Tableau",
          "Craie"
        ],
        "explain": "\"ሰሌዳ\" = Board, blackboard.",
        "explainFr": "« ሰሌዳ » = Tableau."
      },
      {
        "id": "am-k3a1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ቦርሳዎን ይያዙ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ቦርሳዎን ይያዙ። »",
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
        "explain": "\"ቦርሳዎን\" = your bag, \"ይያዙ\" = take, hold.",
        "explainFr": "« ቦርሳዎን » = votre sac, « ይያዙ » = prenez.",
        "act": {
          "scene": "school",
          "line": "ቦርሳዎን ይያዙ።"
        }
      },
      {
        "id": "am-k3a1-q9",
        "type": "multiple-choice",
        "question": "What does \"መጽሐፍ\" mean?",
        "questionFr": "Que veut dire « መጽሐፍ » ?",
        "correctAnswer": "Book",
        "options": [
          "Bag",
          "Teacher",
          "Book",
          "Chalk"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Sac",
          "Enseignant",
          "Livre",
          "Craie"
        ],
        "explain": "\"መጽሐፍ\" = Book.",
        "explainFr": "« መጽሐፍ » = Livre."
      },
      {
        "id": "am-k3a1-q10",
        "type": "multiple-choice",
        "question": "What does \"ትምህርት ቤት\" mean?",
        "questionFr": "Que veut dire « ትምህርት ቤት » ?",
        "correctAnswer": "School",
        "options": [
          "School",
          "Chalk",
          "Teacher",
          "Board, blackboard"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "École",
          "Craie",
          "Enseignant",
          "Tableau"
        ],
        "explain": "\"ትምህርት\" = learning, lesson; \"ቤት\" = house: the house of learning.",
        "explainFr": "« ትምህርት » = enseignement, leçon ; « ቤት » = maison : la maison du savoir."
      },
      {
        "id": "am-k3a1-q11",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ሰሌዳውን ያሳዩ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ሰሌዳውን ያሳዩ። »",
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
        "explain": "\"ያሳዩ\" = show; \"ሰሌዳውን\" = the board.",
        "explainFr": "« ያሳዩ » = montrez ; « ሰሌዳውን » = le tableau.",
        "act": {
          "scene": "school",
          "line": "ሰሌዳውን ያሳዩ።"
        }
      },
      {
        "id": "am-k3a1-q12",
        "type": "multiple-choice",
        "question": "What does \"ጠመኔ\" mean?",
        "questionFr": "Que veut dire « ጠመኔ » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Book",
          "School",
          "Chalk",
          "Board, blackboard"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Livre",
          "École",
          "Craie",
          "Tableau"
        ],
        "explain": "\"ጠመኔ\" = Chalk.",
        "explainFr": "« ጠመኔ » = Craie."
      },
      {
        "id": "am-k3a1-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Amharic?",
        "questionFr": "Comment dit-on « Sac » en amharique ?",
        "correctAnswer": "ቦርሳ",
        "options": [
          "ቦርሳ",
          "ጠመኔ",
          "መጽሐፍ",
          "መምህር"
        ],
        "explain": "\"ቦርሳ\" = Bag.",
        "explainFr": "« ቦርሳ » = Sac."
      },
      {
        "id": "am-k3a1-q14",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ሰሌዳውን ያጥፉ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ሰሌዳውን ያጥፉ። »",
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
        "explain": "\"ያጥፉ\" = wipe off, erase (and switch off a light). Fetch the duster.",
        "explainFr": "« ያጥፉ » = effacez (et éteignez une lampe). Va chercher la brosse.",
        "act": {
          "scene": "school",
          "line": "ሰሌዳውን ያጥፉ።"
        }
      },
      {
        "id": "am-k3a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Board, blackboard\" in Amharic?",
        "questionFr": "Comment dit-on « Tableau » en amharique ?",
        "correctAnswer": "ሰሌዳ",
        "options": [
          "ሰሌዳ",
          "ጠመኔ",
          "ቦርሳ",
          "ተማሪ"
        ],
        "explain": "\"ሰሌዳ\" = Board, blackboard.",
        "explainFr": "« ሰሌዳ » = Tableau."
      },
      {
        "id": "am-k3a1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Teacher\" in Amharic?",
        "questionFr": "Comment dit-on « Enseignant » en amharique ?",
        "correctAnswer": "መምህር",
        "options": [
          "መምህር",
          "ትምህርት ቤት",
          "ተማሪ",
          "ቦርሳ"
        ],
        "explain": "\"መምህር\" = a (man) teacher; a woman teacher is \"መምህርት\".",
        "explainFr": "« መምህር » = un enseignant ; une enseignante = « መምህርት »."
      },
      {
        "id": "am-k3a1-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ስምዎን በሰሌዳው ላይ ይጻፉ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ስምዎን በሰሌዳው ላይ ይጻፉ። »",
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
        "explain": "\"ይጻፉ\" = write, \"ስምዎን\" = your name, \"በሰሌዳው ላይ\" = on the board.",
        "explainFr": "« ይጻፉ » = écrivez, « ስምዎን » = votre nom, « በሰሌዳው ላይ » = sur le tableau.",
        "act": {
          "scene": "school",
          "line": "ስምዎን በሰሌዳው ላይ ይጻፉ።",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "am-k3a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Amharic?",
        "questionFr": "Comment dit-on « Livre » en amharique ?",
        "correctAnswer": "መጽሐፍ",
        "options": [
          "ትምህርት ቤት",
          "ጠመኔ",
          "መጽሐፍ",
          "ሰሌዳ"
        ],
        "explain": "\"መጽሐፍ\" = Book.",
        "explainFr": "« መጽሐፍ » = Livre."
      },
      {
        "id": "am-k3a1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Pupil, student\" in Amharic?",
        "questionFr": "Comment dit-on « Élève » en amharique ?",
        "correctAnswer": "ተማሪ",
        "options": [
          "መጽሐፍ",
          "ትምህርት ቤት",
          "መምህር",
          "ተማሪ"
        ],
        "explain": "\"ተማሪ\" comes from \"መማር\" = to learn: the one who learns.",
        "explainFr": "« ተማሪ » vient de « መማር » = apprendre : celui qui apprend."
      },
      {
        "id": "am-k3a1-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"መጽሐፍዎን ይክፈቱ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « መጽሐፍዎን ይክፈቱ። »",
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
        "explain": "\"መጽሐፍዎን ይክፈቱ\" = open your book.",
        "explainFr": "« መጽሐፍዎን ይክፈቱ » = ouvrez votre livre.",
        "act": {
          "scene": "school",
          "line": "መጽሐፍዎን ይክፈቱ።"
        }
      }
    ]
  },
  {
    "id": "am-k3a-2",
    "stageId": "amharic-stage-3",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "Meron's food stall",
    "titleFr": "L'étal de Meron",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3a2-q1",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"በቆሎ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « በቆሎ ይስጡኝ። »",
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
        "explain": "\"በቆሎ ይስጡኝ\" = give me maize.",
        "explainFr": "« በቆሎ ይስጡኝ » = donnez-moi du maïs.",
        "act": {
          "scene": "food",
          "line": "በቆሎ ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3a2-q2",
        "type": "multiple-choice",
        "question": "What does \"በቆሎ\" mean?",
        "questionFr": "Que veut dire « በቆሎ » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Green chili pepper",
          "Corn, maize",
          "Money",
          "Yam"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Piment vert",
          "Maïs",
          "Argent",
          "Igname"
        ],
        "explain": "\"በቆሎ\" = maize; roasted cobs are sold by the road.",
        "explainFr": "« በቆሎ » = maïs ; on vend des épis grillés au bord de la route."
      },
      {
        "id": "am-k3a2-q3",
        "type": "multiple-choice",
        "question": "What does \"ቃሪያ\" mean?",
        "questionFr": "Que veut dire « ቃሪያ » ?",
        "correctAnswer": "Green chili pepper",
        "options": [
          "How much is it?",
          "Green chili pepper",
          "Yam",
          "Food"
        ],
        "correctAnswerFr": "Piment vert",
        "optionsFr": [
          "Combien ça coûte ?",
          "Piment vert",
          "Igname",
          "Nourriture"
        ],
        "explain": "\"ቃሪያ\" = the fresh chili; \"በርበሬ\" = the red spice mix.",
        "explainFr": "« ቃሪያ » = le piment frais ; « በርበሬ » = le mélange d'épices rouge."
      },
      {
        "id": "am-k3a2-q4",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ቃሪያ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Dawit : « ቃሪያ ይስጡኝ። »",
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
        "explain": "\"ቃሪያ\" = green chili.",
        "explainFr": "« ቃሪያ » = piment vert.",
        "act": {
          "scene": "food",
          "line": "ቃሪያ ይስጡኝ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k3a2-q5",
        "type": "multiple-choice",
        "question": "What does \"ሙዝ\" mean?",
        "questionFr": "Que veut dire « ሙዝ » ?",
        "correctAnswer": "Banana, plantain",
        "options": [
          "Banana, plantain",
          "Green chili pepper",
          "Food",
          "How much is it?"
        ],
        "correctAnswerFr": "Banane",
        "optionsFr": [
          "Banane",
          "Piment vert",
          "Nourriture",
          "Combien ça coûte ?"
        ],
        "explain": "\"ሙዝ\" = Banana, plantain.",
        "explainFr": "« ሙዝ » = Banane."
      },
      {
        "id": "am-k3a2-q6",
        "type": "multiple-choice",
        "question": "What does \"ገንዘብ\" mean?",
        "questionFr": "Que veut dire « ገንዘብ » ?",
        "correctAnswer": "Money",
        "options": [
          "Money",
          "Yam",
          "Banana, plantain",
          "Green chili pepper"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Argent",
          "Igname",
          "Banane",
          "Piment vert"
        ],
        "explain": "\"ገንዘብ\" = Money.",
        "explainFr": "« ገንዘብ » = Argent."
      },
      {
        "id": "am-k3a2-q7",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ሙዝ እፈልጋለሁ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ሙዝ እፈልጋለሁ። »",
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
        "explain": "\"እፈልጋለሁ\" = I want, \"ሙዝ\" = banana, plantain.",
        "explainFr": "« እፈልጋለሁ » = je veux, « ሙዝ » = banane.",
        "act": {
          "scene": "food",
          "line": "ሙዝ እፈልጋለሁ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k3a2-q8",
        "type": "multiple-choice",
        "question": "What does \"ምግብ\" mean?",
        "questionFr": "Que veut dire « ምግብ » ?",
        "correctAnswer": "Food",
        "options": [
          "Yam",
          "Banana, plantain",
          "Money",
          "Food"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Igname",
          "Banane",
          "Argent",
          "Nourriture"
        ],
        "explain": "\"ምግብ\" = Food.",
        "explainFr": "« ምግብ » = Nourriture."
      },
      {
        "id": "am-k3a2-q9",
        "type": "multiple-choice",
        "question": "What does \"ዋጋው ስንት ነው?\" mean?",
        "questionFr": "Que veut dire « ዋጋው ስንት ነው? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Yam",
          "Corn, maize",
          "How much is it?",
          "Food"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Igname",
          "Maïs",
          "Combien ça coûte ?",
          "Nourriture"
        ],
        "explain": "\"ዋጋው\" = the price, \"ስንት ነው\" = how much is it.",
        "explainFr": "« ዋጋው » = le prix, « ስንት ነው » = c'est combien."
      },
      {
        "id": "am-k3a2-q10",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ገንዘቡን ይውሰዱ።\"",
        "questionFr": "Fais ce que demande Meron : « ገንዘቡን ይውሰዱ። »",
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
        "explain": "\"ገንዘቡን ይውሰዱ\" = take the money.",
        "explainFr": "« ገንዘቡን ይውሰዱ » = prenez l'argent.",
        "act": {
          "scene": "food",
          "line": "ገንዘቡን ይውሰዱ።",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "am-k3a2-q11",
        "type": "multiple-choice",
        "question": "What does \"ቦዬ\" mean?",
        "questionFr": "Que veut dire « ቦዬ » ?",
        "correctAnswer": "Yam",
        "options": [
          "Food",
          "Money",
          "Yam",
          "How much is it?"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Nourriture",
          "Argent",
          "Igname",
          "Combien ça coûte ?"
        ],
        "explain": "\"ቦዬ\" = Yam.",
        "explainFr": "« ቦዬ » = Igname."
      },
      {
        "id": "am-k3a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Amharic?",
        "questionFr": "Comment dit-on « Argent » en amharique ?",
        "correctAnswer": "ገንዘብ",
        "options": [
          "ቦዬ",
          "በቆሎ",
          "ዋጋው ስንት ነው?",
          "ገንዘብ"
        ],
        "explain": "\"ገንዘብ\" = Money.",
        "explainFr": "« ገንዘብ » = Argent."
      },
      {
        "id": "am-k3a2-q13",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ቦዬ ይስጡኝ፣ ልጄ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ቦዬ ይስጡኝ፣ ልጄ። »",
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
        "explain": "\"ቦዬ\" = yam. \"ልጄ\" = my child.",
        "explainFr": "« ቦዬ » = igname. « ልጄ » = mon enfant.",
        "act": {
          "scene": "food",
          "line": "ቦዬ ይስጡኝ፣ ልጄ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k3a2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Banana, plantain\" in Amharic?",
        "questionFr": "Comment dit-on « Banane » en amharique ?",
        "correctAnswer": "ሙዝ",
        "options": [
          "ምግብ",
          "ቦዬ",
          "ሙዝ",
          "ገንዘብ"
        ],
        "explain": "\"ሙዝ\" = Banana, plantain.",
        "explainFr": "« ሙዝ » = Banane."
      },
      {
        "id": "am-k3a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Amharic?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en amharique ?",
        "correctAnswer": "ዋጋው ስንት ነው?",
        "options": [
          "ሙዝ",
          "ዋጋው ስንት ነው?",
          "ምግብ",
          "በቆሎ"
        ],
        "explain": "\"ዋጋው\" = the price, \"ስንት ነው\" = how much is it.",
        "explainFr": "« ዋጋው » = le prix, « ስንት ነው » = c'est combien."
      },
      {
        "id": "am-k3a2-q16",
        "type": "multiple-choice",
        "question": "A customer asks \"ዋጋው ስንት ነው?\" What does she want to know?",
        "questionFr": "Une cliente demande « ዋጋው ስንት ነው ? » Que veut-elle savoir ?",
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
        "explain": "\"ዋጋው ስንት ነው?\" = how much is it? Prices are in birr (ብር).",
        "explainFr": "« ዋጋው ስንት ነው ? » = combien ? Les prix sont en birr (ብር).",
        "talk": {
          "who": "ada",
          "line": "ዋጋው ስንት ነው?",
          "reply": "አስር ብር!"
        }
      },
      {
        "id": "am-k3a2-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Amharic?",
        "questionFr": "Comment dit-on « Nourriture » en amharique ?",
        "correctAnswer": "ምግብ",
        "options": [
          "ገንዘብ",
          "ምግብ",
          "ቃሪያ",
          "ሙዝ"
        ],
        "explain": "\"ምግብ\" = Food.",
        "explainFr": "« ምግብ » = Nourriture."
      },
      {
        "id": "am-k3a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Corn, maize\" in Amharic?",
        "questionFr": "Comment dit-on « Maïs » en amharique ?",
        "correctAnswer": "በቆሎ",
        "options": [
          "ምግብ",
          "ቦዬ",
          "በቆሎ",
          "ገንዘብ"
        ],
        "explain": "\"በቆሎ\" = maize; roasted cobs are sold by the road.",
        "explainFr": "« በቆሎ » = maïs ; on vend des épis grillés au bord de la route."
      },
      {
        "id": "am-k3a2-q19",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"አመሰግናለሁ! ገንዘቡን ይውሰዱ።\"",
        "questionFr": "Fais ce que demande Dawit : « አመሰግናለሁ! ገንዘቡን ይውሰዱ። »",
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
          "line": "አመሰግናለሁ! ገንዘቡን ይውሰዱ።",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "am-k3a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Green chili pepper\" in Amharic?",
        "questionFr": "Comment dit-on « Piment vert » en amharique ?",
        "correctAnswer": "ቃሪያ",
        "options": [
          "ገንዘብ",
          "በቆሎ",
          "ቃሪያ",
          "ሙዝ"
        ],
        "explain": "\"ቃሪያ\" = the fresh chili; \"በርበሬ\" = the red spice mix.",
        "explainFr": "« ቃሪያ » = le piment frais ; « በርበሬ » = le mélange d'épices rouge."
      }
    ]
  },
  {
    "id": "am-k3a-3",
    "stageId": "amharic-stage-3",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "ወጥ ቤት: in the kitchen",
    "titleFr": "ወጥ ቤት : dans la cuisine",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3a3-q1",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"እንጨት ያምጡ።\"",
        "questionFr": "Fais ce que demande Meron : « እንጨት ያምጡ። »",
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
        "explain": "\"እንጨት ያምጡ\" = bring firewood, for the fire.",
        "explainFr": "« እንጨት ያምጡ » = apportez du bois, pour le feu.",
        "act": {
          "scene": "kitchen",
          "line": "እንጨት ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3a3-q2",
        "type": "multiple-choice",
        "question": "What does \"እንጨት\" mean?",
        "questionFr": "Que veut dire « እንጨት » ?",
        "correctAnswer": "Firewood, wood",
        "options": [
          "The food is cooked",
          "Firewood, wood",
          "Salt",
          "Plate, dish"
        ],
        "correctAnswerFr": "Bois",
        "optionsFr": [
          "Le repas est cuit",
          "Bois",
          "Sel",
          "Assiette"
        ],
        "explain": "\"እንጨት\" = Firewood, wood.",
        "explainFr": "« እንጨት » = Bois."
      },
      {
        "id": "am-k3a3-q3",
        "type": "multiple-choice",
        "question": "What does \"ጨው\" mean?",
        "questionFr": "Que veut dire « ጨው » ?",
        "correctAnswer": "Salt",
        "options": [
          "The food is cooked",
          "Plate, dish",
          "Firewood, wood",
          "Salt"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Le repas est cuit",
          "Assiette",
          "Bois",
          "Sel"
        ],
        "explain": "\"ጨው\" = Salt.",
        "explainFr": "« ጨው » = Sel."
      },
      {
        "id": "am-k3a3-q4",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ጨው ያምጡ።\"",
        "questionFr": "Fais ce que demande Meron : « ጨው ያምጡ። »",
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
        "explain": "\"ጨው\" = salt.",
        "explainFr": "« ጨው » = sel.",
        "act": {
          "scene": "kitchen",
          "line": "ጨው ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3a3-q5",
        "type": "multiple-choice",
        "question": "What does \"ሳህን\" mean?",
        "questionFr": "Que veut dire « ሳህን » ?",
        "correctAnswer": "Plate, dish",
        "options": [
          "Fire",
          "Plate, dish",
          "Come and eat",
          "Firewood, wood"
        ],
        "correctAnswerFr": "Assiette",
        "optionsFr": [
          "Feu",
          "Assiette",
          "Venez manger",
          "Bois"
        ],
        "explain": "\"ሳህን\" = a plate; \"ሳህኖቹ\" = the plates.",
        "explainFr": "« ሳህን » = une assiette ; « ሳህኖቹ » = les assiettes."
      },
      {
        "id": "am-k3a3-q6",
        "type": "multiple-choice",
        "question": "What does \"ወጥ ቤት\" mean?",
        "questionFr": "Que veut dire « ወጥ ቤት » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Fire",
          "Plate, dish",
          "Salt",
          "Kitchen"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Feu",
          "Assiette",
          "Sel",
          "Cuisine"
        ],
        "explain": "\"ወጥ\" = stew, \"ቤት\" = house: the stew house.",
        "explainFr": "« ወጥ » = ragoût, « ቤት » = maison : la maison du ragoût."
      },
      {
        "id": "am-k3a3-q7",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ቃሪያ ያምጡ።\"",
        "questionFr": "Fais ce que demande Meron : « ቃሪያ ያምጡ። »",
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
        "explain": "\"ቃሪያ\" = chili: for the ወጥ (stew).",
        "explainFr": "« ቃሪያ » = piment : pour le ወጥ (ragoût).",
        "act": {
          "scene": "kitchen",
          "line": "ቃሪያ ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3a3-q8",
        "type": "multiple-choice",
        "question": "What does \"እሳት\" mean?",
        "questionFr": "Que veut dire « እሳት » ?",
        "correctAnswer": "Fire",
        "options": [
          "The food is cooked",
          "Kitchen",
          "Salt",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Le repas est cuit",
          "Cuisine",
          "Sel",
          "Feu"
        ],
        "explain": "\"እሳት\" = Fire.",
        "explainFr": "« እሳት » = Feu."
      },
      {
        "id": "am-k3a3-q9",
        "type": "multiple-choice",
        "question": "What does \"ምግቡ በሰለ\" mean?",
        "questionFr": "Que veut dire « ምግቡ በሰለ » ?",
        "correctAnswer": "The food is cooked",
        "options": [
          "Come and eat",
          "The food is cooked",
          "Plate, dish",
          "Fire"
        ],
        "correctAnswerFr": "Le repas est cuit",
        "optionsFr": [
          "Venez manger",
          "Le repas est cuit",
          "Assiette",
          "Feu"
        ],
        "explain": "\"በሰለ\" = it is cooked, it is ripe.",
        "explainFr": "« በሰለ » = c'est cuit, c'est mûr."
      },
      {
        "id": "am-k3a3-q10",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que demande Dawit : « ውሃ ያምጡ። »",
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
        "explain": "\"ውሃ\" = water.",
        "explainFr": "« ውሃ » = eau.",
        "act": {
          "scene": "kitchen",
          "line": "ውሃ ያምጡ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k3a3-q11",
        "type": "multiple-choice",
        "question": "What does \"ይምጡ ይብሉ\" mean?",
        "questionFr": "Que veut dire « ይምጡ ይብሉ » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "The food is cooked",
          "Salt",
          "Firewood, wood",
          "Come and eat"
        ],
        "correctAnswerFr": "Venez manger",
        "optionsFr": [
          "Le repas est cuit",
          "Sel",
          "Bois",
          "Venez manger"
        ],
        "explain": "\"ይምጡ\" = come, \"ይብሉ\" = eat (polite).",
        "explainFr": "« ይምጡ » = venez, « ይብሉ » = mangez."
      },
      {
        "id": "am-k3a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Amharic?",
        "questionFr": "Comment dit-on « Sel » en amharique ?",
        "correctAnswer": "ጨው",
        "options": [
          "ይምጡ ይብሉ",
          "ሳህን",
          "ጨው",
          "ወጥ ቤት"
        ],
        "explain": "\"ጨው\" = Salt.",
        "explainFr": "« ጨው » = Sel."
      },
      {
        "id": "am-k3a3-q13",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ሳህኖቹን ያምጡ።\"",
        "questionFr": "Fais ce que demande Meron : « ሳህኖቹን ያምጡ። »",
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
        "explain": "\"ሳህኖቹን\" = the plates.",
        "explainFr": "« ሳህኖቹን » = les assiettes.",
        "act": {
          "scene": "kitchen",
          "line": "ሳህኖቹን ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3a3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"The food is cooked\" in Amharic?",
        "questionFr": "Comment dit-on « Le repas est cuit » en amharique ?",
        "correctAnswer": "ምግቡ በሰለ",
        "options": [
          "ምግቡ በሰለ",
          "ወጥ ቤት",
          "ይምጡ ይብሉ",
          "ሳህን"
        ],
        "explain": "\"በሰለ\" = it is cooked, it is ripe.",
        "explainFr": "« በሰለ » = c'est cuit, c'est mûr."
      },
      {
        "id": "am-k3a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood, wood\" in Amharic?",
        "questionFr": "Comment dit-on « Bois » en amharique ?",
        "correctAnswer": "እንጨት",
        "options": [
          "ምግቡ በሰለ",
          "እንጨት",
          "ወጥ ቤት",
          "ጨው"
        ],
        "explain": "\"እንጨት\" = Firewood, wood.",
        "explainFr": "« እንጨት » = Bois."
      },
      {
        "id": "am-k3a3-q16",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ምግቡ በሰለ። ያምጡት።\"",
        "questionFr": "Fais ce que demande Meron : « ምግቡ በሰለ። ያምጡት። »",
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
        "explain": "\"ምግቡ በሰለ\" = the food is cooked; \"ያምጡት\" = bring it.",
        "explainFr": "« ምግቡ በሰለ » = le repas est cuit ; « ያምጡት » = apportez-le.",
        "act": {
          "scene": "kitchen",
          "line": "ምግቡ በሰለ። ያምጡት።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3a3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Plate, dish\" in Amharic?",
        "questionFr": "Comment dit-on « Assiette » en amharique ?",
        "correctAnswer": "ሳህን",
        "options": [
          "ጨው",
          "ወጥ ቤት",
          "ሳህን",
          "እንጨት"
        ],
        "explain": "\"ሳህን\" = a plate; \"ሳህኖቹ\" = the plates.",
        "explainFr": "« ሳህን » = une assiette ; « ሳህኖቹ » = les assiettes."
      },
      {
        "id": "am-k3a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Amharic?",
        "questionFr": "Comment dit-on « Feu » en amharique ?",
        "correctAnswer": "እሳት",
        "options": [
          "ጨው",
          "ሳህን",
          "እሳት",
          "ወጥ ቤት"
        ],
        "explain": "\"እሳት\" = Fire.",
        "explainFr": "« እሳት » = Feu."
      },
      {
        "id": "am-k3a3-q19",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ይምጡ ይብሉ! ይውሰዱና ይቀመጡ።\"",
        "questionFr": "Fais ce que demande Meron : « ይምጡ ይብሉ! ይውሰዱና ይቀመጡ። »",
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
        "explain": "\"ይምጡ ይብሉ\" = come and eat; \"ይውሰዱና ይቀመጡ\" = take it and sit.",
        "explainFr": "« ይምጡ ይብሉ » = venez manger ; « ይውሰዱና ይቀመጡ » = prenez-le et asseyez-vous.",
        "act": {
          "scene": "kitchen",
          "line": "ይምጡ ይብሉ! ይውሰዱና ይቀመጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3a3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Amharic?",
        "questionFr": "Comment dit-on « Cuisine » en amharique ?",
        "correctAnswer": "ወጥ ቤት",
        "options": [
          "ጨው",
          "ይምጡ ይብሉ",
          "ወጥ ቤት",
          "እንጨት"
        ],
        "explain": "\"ወጥ\" = stew, \"ቤት\" = house: the stew house.",
        "explainFr": "« ወጥ » = ragoût, « ቤት » = maison : la maison du ragoût."
      }
    ]
  },
  {
    "id": "am-k3a-4",
    "stageId": "amharic-stage-3",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "Counting to ten",
    "titleFr": "Compter jusqu'à dix",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3a4-q1",
        "type": "multiple-choice",
        "question": "What does \"ስድስት\" mean?",
        "questionFr": "Que veut dire « ስድስት » ?",
        "correctAnswer": "Six",
        "options": [
          "Nine",
          "Eight",
          "Six",
          "Seven"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Neuf",
          "Huit",
          "Six",
          "Sept"
        ],
        "explain": "\"ስድስት\" = Six.",
        "explainFr": "« ስድስት » = Six."
      },
      {
        "id": "am-k3a4-q2",
        "type": "multiple-choice",
        "question": "Meron asks: \"ሁለት ሙዝ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « ሁለት ሙዝ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "2",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "explain": "ሁለት ሙዝ = two bananas. The number comes BEFORE the thing.",
        "explainFr": "ሁለት ሙዝ = deux bananes. Le nombre vient AVANT la chose.",
        "act": {
          "scene": "food",
          "line": "ሁለት ሙዝ ይስጡኝ።",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3a4-q3",
        "type": "multiple-choice",
        "question": "What does \"ሰባት\" mean?",
        "questionFr": "Que veut dire « ሰባት » ?",
        "correctAnswer": "Seven",
        "options": [
          "Eight",
          "Seven",
          "Ten",
          "Nine"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Huit",
          "Sept",
          "Dix",
          "Neuf"
        ],
        "explain": "\"ሰባት\" = Seven.",
        "explainFr": "« ሰባት » = Sept."
      },
      {
        "id": "am-k3a4-q4",
        "type": "multiple-choice",
        "question": "What does \"ስምንት\" mean?",
        "questionFr": "Que veut dire « ስምንት » ?",
        "correctAnswer": "Eight",
        "options": [
          "Eight",
          "Six",
          "Count (polite)",
          "Ten"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Huit",
          "Six",
          "Comptez",
          "Dix"
        ],
        "explain": "\"ስምንት\" = Eight.",
        "explainFr": "« ስምንት » = Huit."
      },
      {
        "id": "am-k3a4-q5",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks: \"ሦስት ሙዝ።\" Give the right number.",
        "questionFr": "Gash Tesfaye demande : « ሦስት ሙዝ። » Donne le bon nombre.",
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
          "line": "ሦስት ሙዝ።",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3a4-q6",
        "type": "multiple-choice",
        "question": "What does \"ዘጠኝ\" mean?",
        "questionFr": "Que veut dire « ዘጠኝ » ?",
        "correctAnswer": "Nine",
        "options": [
          "Ten",
          "Seven",
          "Nine",
          "Six"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Dix",
          "Sept",
          "Neuf",
          "Six"
        ],
        "explain": "\"ዘጠኝ\" = Nine.",
        "explainFr": "« ዘጠኝ » = Neuf."
      },
      {
        "id": "am-k3a4-q7",
        "type": "multiple-choice",
        "question": "What does \"አስር\" mean?",
        "questionFr": "Que veut dire « አስር » ?",
        "correctAnswer": "Ten",
        "options": [
          "Nine",
          "Ten",
          "Seven",
          "Eight"
        ],
        "correctAnswerFr": "Dix",
        "optionsFr": [
          "Neuf",
          "Dix",
          "Sept",
          "Huit"
        ],
        "explain": "\"አስር\" = Ten.",
        "explainFr": "« አስር » = Dix."
      },
      {
        "id": "am-k3a4-q8",
        "type": "multiple-choice",
        "question": "Dawit asks: \"አራት ሙዝ እፈልጋለሁ።\" Give the right number.",
        "questionFr": "Dawit demande : « አራት ሙዝ እፈልጋለሁ። » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"አራት\" = four.",
        "explainFr": "« አራት » = quatre.",
        "act": {
          "scene": "food",
          "line": "አራት ሙዝ እፈልጋለሁ።",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3a4-q9",
        "type": "multiple-choice",
        "question": "What does \"ይቁጠሩ\" mean?",
        "questionFr": "Que veut dire « ይቁጠሩ » ?",
        "correctAnswer": "Count (polite)",
        "options": [
          "Ten",
          "Count (polite)",
          "Seven",
          "Six"
        ],
        "correctAnswerFr": "Comptez",
        "optionsFr": [
          "Dix",
          "Comptez",
          "Sept",
          "Six"
        ],
        "explain": "\"ይቁጠሩ\" = Count (polite).",
        "explainFr": "« ይቁጠሩ » = Comptez."
      },
      {
        "id": "am-k3a4-q10",
        "type": "type-answer",
        "question": "Type \"Six\" in Amharic",
        "questionFr": "Écris « Six » en amharique",
        "correctAnswer": "ስድስት",
        "explain": "\"ስድስት\" = Six.",
        "explainFr": "« ስድስት » = Six."
      },
      {
        "id": "am-k3a4-q11",
        "type": "multiple-choice",
        "question": "Meron asks: \"አምስት ሳህን ያምጡ።\" Give the right number.",
        "questionFr": "Meron demande : « አምስት ሳህን ያምጡ። » Donne le bon nombre.",
        "correctAnswer": "5",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "explain": "Five plates for the family dinner: አምስት ሳህን.",
        "explainFr": "Cinq assiettes pour le dîner : አምስት ሳህን.",
        "act": {
          "scene": "kitchen",
          "line": "አምስት ሳህን ያምጡ።",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "am-k3a4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Count (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Comptez » en amharique ?",
        "correctAnswer": "ይቁጠሩ",
        "options": [
          "ሰባት",
          "ስድስት",
          "ስምንት",
          "ይቁጠሩ"
        ],
        "explain": "\"ይቁጠሩ\" = Count (polite).",
        "explainFr": "« ይቁጠሩ » = Comptez."
      },
      {
        "id": "am-k3a4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Amharic?",
        "questionFr": "Comment dit-on « Huit » en amharique ?",
        "correctAnswer": "ስምንት",
        "options": [
          "ስድስት",
          "ዘጠኝ",
          "ይቁጠሩ",
          "ስምንት"
        ],
        "explain": "\"ስምንት\" = Eight.",
        "explainFr": "« ስምንት » = Huit."
      },
      {
        "id": "am-k3a4-q14",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks: \"ስድስት ሙዝ ይስጡኝ።\" Give the right number.",
        "questionFr": "Gash Tesfaye demande : « ስድስት ሙዝ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "6",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "explain": "\"ስድስት\" = six.",
        "explainFr": "« ስድስት » = six.",
        "act": {
          "scene": "food",
          "line": "ስድስት ሙዝ ይስጡኝ።",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3a4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Amharic?",
        "questionFr": "Comment dit-on « Neuf » en amharique ?",
        "correctAnswer": "ዘጠኝ",
        "options": [
          "ሰባት",
          "ስድስት",
          "አስር",
          "ዘጠኝ"
        ],
        "explain": "\"ዘጠኝ\" = Nine.",
        "explainFr": "« ዘጠኝ » = Neuf."
      },
      {
        "id": "am-k3a4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Amharic?",
        "questionFr": "Comment dit-on « Six » en amharique ?",
        "correctAnswer": "ስድስት",
        "options": [
          "ዘጠኝ",
          "ስምንት",
          "ስድስት",
          "አስር"
        ],
        "explain": "\"ስድስት\" = Six.",
        "explainFr": "« ስድስት » = Six."
      },
      {
        "id": "am-k3a4-q17",
        "type": "multiple-choice",
        "question": "Dawit asks: \"ሰባት ሙዝ፣ ልጄ!\" Give the right number.",
        "questionFr": "Dawit demande : « ሰባት ሙዝ፣ ልጄ! » Donne le bon nombre.",
        "correctAnswer": "7",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "explain": "\"ሰባት\" = seven.",
        "explainFr": "« ሰባት » = sept.",
        "act": {
          "scene": "food",
          "line": "ሰባት ሙዝ፣ ልጄ!",
          "npc": "ugo",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3a4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Amharic?",
        "questionFr": "Comment dit-on « Sept » en amharique ?",
        "correctAnswer": "ሰባት",
        "options": [
          "ይቁጠሩ",
          "ስድስት",
          "ዘጠኝ",
          "ሰባት"
        ],
        "explain": "\"ሰባት\" = Seven.",
        "explainFr": "« ሰባት » = Sept."
      },
      {
        "id": "am-k3a4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Ten\" in Amharic?",
        "questionFr": "Comment dit-on « Dix » en amharique ?",
        "correctAnswer": "አስር",
        "options": [
          "ስድስት",
          "ሰባት",
          "ስምንት",
          "አስር"
        ],
        "explain": "\"አስር\" = Ten.",
        "explainFr": "« አስር » = Dix."
      },
      {
        "id": "am-k3a4-q20",
        "type": "multiple-choice",
        "question": "Meron asks: \"አስር ሙዝ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « አስር ሙዝ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"አስር\" = ten. You can count to ten!",
        "explainFr": "« አስር » = dix. Tu sais compter jusqu'à dix !",
        "act": {
          "scene": "food",
          "line": "አስር ሙዝ ይስጡኝ።",
          "npc": "woman",
          "count": "plantain"
        }
      }
    ]
  },
  {
    "id": "am-k3a-5",
    "stageId": "amharic-stage-3",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the school chest",
    "titleFr": "Révision : le coffre de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3a5-q1",
        "type": "multiple-choice",
        "question": "What does \"መምህር\" mean?",
        "questionFr": "Que veut dire « መምህር » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Bag",
          "Book",
          "School",
          "Teacher"
        ],
        "correctAnswerFr": "Enseignant",
        "optionsFr": [
          "Sac",
          "Livre",
          "École",
          "Enseignant"
        ],
        "explain": "\"መምህር\" = a (man) teacher; a woman teacher is \"መምህርት\".",
        "explainFr": "« መምህር » = un enseignant ; une enseignante = « መምህርት »."
      },
      {
        "id": "am-k3a5-q2",
        "type": "multiple-choice",
        "question": "What does \"ይቁጠሩ\" mean?",
        "questionFr": "Que veut dire « ይቁጠሩ » ?",
        "correctAnswer": "Count (polite)",
        "options": [
          "Ten",
          "Count (polite)",
          "Seven",
          "Six"
        ],
        "correctAnswerFr": "Comptez",
        "optionsFr": [
          "Dix",
          "Comptez",
          "Sept",
          "Six"
        ],
        "explain": "\"ይቁጠሩ\" = Count (polite).",
        "explainFr": "« ይቁጠሩ » = Comptez."
      },
      {
        "id": "am-k3a5-q3",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ምግቡ በሰለ። ያምጡት።\"",
        "questionFr": "Fais ce que demande Meron : « ምግቡ በሰለ። ያምጡት። »",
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
        "explain": "\"ምግቡ በሰለ\" = the food is cooked; \"ያምጡት\" = bring it.",
        "explainFr": "« ምግቡ በሰለ » = le repas est cuit ; « ያምጡት » = apportez-le.",
        "act": {
          "scene": "kitchen",
          "line": "ምግቡ በሰለ። ያምጡት።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3a5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Amharic?",
        "questionFr": "Comment dit-on « Nourriture » en amharique ?",
        "correctAnswer": "ምግብ",
        "options": [
          "ገንዘብ",
          "ምግብ",
          "ቃሪያ",
          "ሙዝ"
        ],
        "explain": "\"ምግብ\" = Food.",
        "explainFr": "« ምግብ » = Nourriture."
      },
      {
        "id": "am-k3a5-q5",
        "type": "multiple-choice",
        "question": "Meron asks: \"አስር ሙዝ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « አስር ሙዝ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "10",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"አስር\" = ten. You can count to ten!",
        "explainFr": "« አስር » = dix. Tu sais compter jusqu'à dix !",
        "act": {
          "scene": "food",
          "line": "አስር ሙዝ ይስጡኝ።",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3a5-q6",
        "type": "multiple-choice",
        "question": "What does \"ቦዬ\" mean?",
        "questionFr": "Que veut dire « ቦዬ » ?",
        "correctAnswer": "Yam",
        "options": [
          "Food",
          "Money",
          "Yam",
          "How much is it?"
        ],
        "correctAnswerFr": "Igname",
        "optionsFr": [
          "Nourriture",
          "Argent",
          "Igname",
          "Combien ça coûte ?"
        ],
        "explain": "\"ቦዬ\" = Yam.",
        "explainFr": "« ቦዬ » = Igname."
      },
      {
        "id": "am-k3a5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Kitchen\" in Amharic?",
        "questionFr": "Comment dit-on « Cuisine » en amharique ?",
        "correctAnswer": "ወጥ ቤት",
        "options": [
          "ጨው",
          "ይምጡ ይብሉ",
          "ወጥ ቤት",
          "እንጨት"
        ],
        "explain": "\"ወጥ\" = stew, \"ቤት\" = house: the stew house.",
        "explainFr": "« ወጥ » = ragoût, « ቤት » = maison : la maison du ragoût."
      },
      {
        "id": "am-k3a5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Board, blackboard\" in Amharic?",
        "questionFr": "Comment dit-on « Tableau » en amharique ?",
        "correctAnswer": "ሰሌዳ",
        "options": [
          "ሰሌዳ",
          "ጠመኔ",
          "ቦርሳ",
          "ተማሪ"
        ],
        "explain": "\"ሰሌዳ\" = Board, blackboard.",
        "explainFr": "« ሰሌዳ » = Tableau."
      },
      {
        "id": "am-k3a5-q9",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ቃሪያ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Dawit : « ቃሪያ ይስጡኝ። »",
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
        "explain": "\"ቃሪያ\" = green chili.",
        "explainFr": "« ቃሪያ » = piment vert.",
        "act": {
          "scene": "food",
          "line": "ቃሪያ ይስጡኝ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k3a5-q10",
        "type": "multiple-choice",
        "question": "What does \"ጨው\" mean?",
        "questionFr": "Que veut dire « ጨው » ?",
        "correctAnswer": "Salt",
        "options": [
          "The food is cooked",
          "Plate, dish",
          "Firewood, wood",
          "Salt"
        ],
        "correctAnswerFr": "Sel",
        "optionsFr": [
          "Le repas est cuit",
          "Assiette",
          "Bois",
          "Sel"
        ],
        "explain": "\"ጨው\" = Salt.",
        "explainFr": "« ጨው » = Sel."
      },
      {
        "id": "am-k3a5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Salt\" in Amharic?",
        "questionFr": "Comment dit-on « Sel » en amharique ?",
        "correctAnswer": "ጨው",
        "options": [
          "ይምጡ ይብሉ",
          "ሳህን",
          "ጨው",
          "ወጥ ቤት"
        ],
        "explain": "\"ጨው\" = Salt.",
        "explainFr": "« ጨው » = Sel."
      },
      {
        "id": "am-k3a5-q12",
        "type": "multiple-choice",
        "question": "What does \"ሰባት\" mean?",
        "questionFr": "Que veut dire « ሰባት » ?",
        "correctAnswer": "Seven",
        "options": [
          "Eight",
          "Seven",
          "Ten",
          "Nine"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Huit",
          "Sept",
          "Dix",
          "Neuf"
        ],
        "explain": "\"ሰባት\" = Seven.",
        "explainFr": "« ሰባት » = Sept."
      },
      {
        "id": "am-k3a5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Plate, dish\" in Amharic?",
        "questionFr": "Comment dit-on « Assiette » en amharique ?",
        "correctAnswer": "ሳህን",
        "options": [
          "ጨው",
          "ወጥ ቤት",
          "ሳህን",
          "እንጨት"
        ],
        "explain": "\"ሳህን\" = a plate; \"ሳህኖቹ\" = the plates.",
        "explainFr": "« ሳህን » = une assiette ; « ሳህኖቹ » = les assiettes."
      },
      {
        "id": "am-k3a5-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Six\" in Amharic?",
        "questionFr": "Comment dit-on « Six » en amharique ?",
        "correctAnswer": "ስድስት",
        "options": [
          "ዘጠኝ",
          "ስምንት",
          "ስድስት",
          "አስር"
        ],
        "explain": "\"ስድስት\" = Six.",
        "explainFr": "« ስድስት » = Six."
      },
      {
        "id": "am-k3a5-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Amharic?",
        "questionFr": "Comment dit-on « Huit » en amharique ?",
        "correctAnswer": "ስምንት",
        "options": [
          "ስድስት",
          "ዘጠኝ",
          "ይቁጠሩ",
          "ስምንት"
        ],
        "explain": "\"ስምንት\" = Eight.",
        "explainFr": "« ስምንት » = Huit."
      },
      {
        "id": "am-k3a5-q16",
        "type": "multiple-choice",
        "question": "What does \"ቦርሳ\" mean?",
        "questionFr": "Que veut dire « ቦርሳ » ?",
        "correctAnswer": "Bag",
        "options": [
          "Board, blackboard",
          "Bag",
          "Chalk",
          "School"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Tableau",
          "Sac",
          "Craie",
          "École"
        ],
        "explain": "\"ቦርሳ\" = Bag.",
        "explainFr": "« ቦርሳ » = Sac."
      },
      {
        "id": "am-k3a5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Green chili pepper\" in Amharic?",
        "questionFr": "Comment dit-on « Piment vert » en amharique ?",
        "correctAnswer": "ቃሪያ",
        "options": [
          "ገንዘብ",
          "በቆሎ",
          "ቃሪያ",
          "ሙዝ"
        ],
        "explain": "\"ቃሪያ\" = the fresh chili; \"በርበሬ\" = the red spice mix.",
        "explainFr": "« ቃሪያ » = le piment frais ; « በርበሬ » = le mélange d'épices rouge."
      },
      {
        "id": "am-k3a5-q18",
        "type": "multiple-choice",
        "question": "What does \"ትምህርት ቤት\" mean?",
        "questionFr": "Que veut dire « ትምህርት ቤት » ?",
        "correctAnswer": "School",
        "options": [
          "School",
          "Chalk",
          "Teacher",
          "Board, blackboard"
        ],
        "correctAnswerFr": "École",
        "optionsFr": [
          "École",
          "Craie",
          "Enseignant",
          "Tableau"
        ],
        "explain": "\"ትምህርት\" = learning, lesson; \"ቤት\" = house: the house of learning.",
        "explainFr": "« ትምህርት » = enseignement, leçon ; « ቤት » = maison : la maison du savoir."
      },
      {
        "id": "am-k3a5-q19",
        "type": "multiple-choice",
        "question": "What does \"በቆሎ\" mean?",
        "questionFr": "Que veut dire « በቆሎ » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Green chili pepper",
          "Corn, maize",
          "Money",
          "Yam"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Piment vert",
          "Maïs",
          "Argent",
          "Igname"
        ],
        "explain": "\"በቆሎ\" = maize; roasted cobs are sold by the road.",
        "explainFr": "« በቆሎ » = maïs ; on vend des épis grillés au bord de la route."
      },
      {
        "id": "am-k3a5-q20",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ሰሌዳውን ያሳዩ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ሰሌዳውን ያሳዩ። »",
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
        "explain": "\"ያሳዩ\" = show; \"ሰሌዳውን\" = the board.",
        "explainFr": "« ያሳዩ » = montrez ; « ሰሌዳውን » = le tableau.",
        "act": {
          "scene": "school",
          "line": "ሰሌዳውን ያሳዩ።"
        }
      }
    ]
  },
  {
    "id": "am-k3a-6",
    "stageId": "amharic-stage-3",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "School, stall and home: a full day",
    "titleFr": "L'école, l'étal et la maison : une journée",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3a6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ተነሱ! እንደምን አደሩ!\"",
        "questionFr": "Fais ce que dit l'enseignant : « ተነሱ! እንደምን አደሩ! »",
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
          "line": "ተነሱ! እንደምን አደሩ!"
        }
      },
      {
        "id": "am-k3a6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Amharic?",
        "questionFr": "Comment dit-on « Sac » en amharique ?",
        "correctAnswer": "ቦርሳ",
        "options": [
          "ቦርሳ",
          "ጠመኔ",
          "መጽሐፍ",
          "መምህር"
        ],
        "explain": "\"ቦርሳ\" = Bag.",
        "explainFr": "« ቦርሳ » = Sac."
      },
      {
        "id": "am-k3a6-q3",
        "type": "multiple-choice",
        "question": "What does \"ዋጋው ስንት ነው?\" mean?",
        "questionFr": "Que veut dire « ዋጋው ስንት ነው? » ?",
        "correctAnswer": "How much is it?",
        "options": [
          "Yam",
          "Corn, maize",
          "How much is it?",
          "Food"
        ],
        "correctAnswerFr": "Combien ça coûte ?",
        "optionsFr": [
          "Igname",
          "Maïs",
          "Combien ça coûte ?",
          "Nourriture"
        ],
        "explain": "\"ዋጋው\" = the price, \"ስንት ነው\" = how much is it.",
        "explainFr": "« ዋጋው » = le prix, « ስንት ነው » = c'est combien."
      },
      {
        "id": "am-k3a6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"መጽሐፍዎን ይክፈቱ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « መጽሐፍዎን ይክፈቱ። »",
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
          "line": "መጽሐፍዎን ይክፈቱ።"
        }
      },
      {
        "id": "am-k3a6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Seven\" in Amharic?",
        "questionFr": "Comment dit-on « Sept » en amharique ?",
        "correctAnswer": "ሰባት",
        "options": [
          "ይቁጠሩ",
          "ስድስት",
          "ዘጠኝ",
          "ሰባት"
        ],
        "explain": "\"ሰባት\" = Seven.",
        "explainFr": "« ሰባት » = Sept."
      },
      {
        "id": "am-k3a6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Firewood, wood\" in Amharic?",
        "questionFr": "Comment dit-on « Bois » en amharique ?",
        "correctAnswer": "እንጨት",
        "options": [
          "ምግቡ በሰለ",
          "እንጨት",
          "ወጥ ቤት",
          "ጨው"
        ],
        "explain": "\"እንጨት\" = Firewood, wood.",
        "explainFr": "« እንጨት » = Bois."
      },
      {
        "id": "am-k3a6-q7",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"በቆሎ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Dawit : « በቆሎ ይስጡኝ። »",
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
        "explain": "After school, at Meron's stall.",
        "explainFr": "Après l'école, à l'étal de Meron.",
        "act": {
          "scene": "food",
          "line": "በቆሎ ይስጡኝ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k3a6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Book\" in Amharic?",
        "questionFr": "Comment dit-on « Livre » en amharique ?",
        "correctAnswer": "መጽሐፍ",
        "options": [
          "ትምህርት ቤት",
          "ጠመኔ",
          "መጽሐፍ",
          "ሰሌዳ"
        ],
        "explain": "\"መጽሐፍ\" = Book.",
        "explainFr": "« መጽሐፍ » = Livre."
      },
      {
        "id": "am-k3a6-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Green chili pepper\" in Amharic?",
        "questionFr": "Comment dit-on « Piment vert » en amharique ?",
        "correctAnswer": "ቃሪያ",
        "options": [
          "ገንዘብ",
          "በቆሎ",
          "ቃሪያ",
          "ሙዝ"
        ],
        "explain": "\"ቃሪያ\" = the fresh chili; \"በርበሬ\" = the red spice mix.",
        "explainFr": "« ቃሪያ » = le piment frais ; « በርበሬ » = le mélange d'épices rouge."
      },
      {
        "id": "am-k3a6-q10",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ገንዘቡን ይውሰዱ።\"",
        "questionFr": "Fais ce que demande Dawit : « ገንዘቡን ይውሰዱ። »",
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
          "line": "ገንዘቡን ይውሰዱ።",
          "npc": "ugo",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "am-k3a6-q11",
        "type": "multiple-choice",
        "question": "What does \"እሳት\" mean?",
        "questionFr": "Que veut dire « እሳት » ?",
        "correctAnswer": "Fire",
        "options": [
          "The food is cooked",
          "Kitchen",
          "Salt",
          "Fire"
        ],
        "correctAnswerFr": "Feu",
        "optionsFr": [
          "Le repas est cuit",
          "Cuisine",
          "Sel",
          "Feu"
        ],
        "explain": "\"እሳት\" = Fire.",
        "explainFr": "« እሳት » = Feu."
      },
      {
        "id": "am-k3a6-q12",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks: \"ሦስት ሙዝ ይስጡኝ።\" Give the right number.",
        "questionFr": "Gash Tesfaye demande : « ሦስት ሙዝ ይስጡኝ። » Donne le bon nombre.",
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
          "line": "ሦስት ሙዝ ይስጡኝ።",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3a6-q13",
        "type": "multiple-choice",
        "question": "What does \"መጽሐፍ\" mean?",
        "questionFr": "Que veut dire « መጽሐፍ » ?",
        "correctAnswer": "Book",
        "options": [
          "Bag",
          "Teacher",
          "Book",
          "Chalk"
        ],
        "correctAnswerFr": "Livre",
        "optionsFr": [
          "Sac",
          "Enseignant",
          "Livre",
          "Craie"
        ],
        "explain": "\"መጽሐፍ\" = Book.",
        "explainFr": "« መጽሐፍ » = Livre."
      },
      {
        "id": "am-k3a6-q14",
        "type": "multiple-choice",
        "question": "What does \"ስድስት\" mean?",
        "questionFr": "Que veut dire « ስድስት » ?",
        "correctAnswer": "Six",
        "options": [
          "Nine",
          "Eight",
          "Six",
          "Seven"
        ],
        "correctAnswerFr": "Six",
        "optionsFr": [
          "Neuf",
          "Huit",
          "Six",
          "Sept"
        ],
        "explain": "\"ስድስት\" = Six.",
        "explainFr": "« ስድስት » = Six."
      },
      {
        "id": "am-k3a6-q15",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"እንጨት ያምጡ።\"",
        "questionFr": "Fais ce que demande Meron : « እንጨት ያምጡ። »",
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
          "line": "እንጨት ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3a6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Food\" in Amharic?",
        "questionFr": "Comment dit-on « Nourriture » en amharique ?",
        "correctAnswer": "ምግብ",
        "options": [
          "ገንዘብ",
          "ምግብ",
          "ቃሪያ",
          "ሙዝ"
        ],
        "explain": "\"ምግብ\" = Food.",
        "explainFr": "« ምግብ » = Nourriture."
      },
      {
        "id": "am-k3a6-q17",
        "type": "multiple-choice",
        "question": "Meron asks: \"እኛ አራት ነን። አራት ሳህን ያምጡ።\" Give the right number.",
        "questionFr": "Meron demande : « እኛ አራት ነን። አራት ሳህን ያምጡ። » Donne le bon nombre.",
        "correctAnswer": "4",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "explain": "\"እኛ አራት ነን\" = we are four.",
        "explainFr": "« እኛ አራት ነን » = nous sommes quatre.",
        "act": {
          "scene": "kitchen",
          "line": "እኛ አራት ነን። አራት ሳህን ያምጡ።",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "am-k3a6-q18",
        "type": "multiple-choice",
        "question": "What does \"ይምጡ ይብሉ\" mean?",
        "questionFr": "Que veut dire « ይምጡ ይብሉ » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "The food is cooked",
          "Salt",
          "Firewood, wood",
          "Come and eat"
        ],
        "correctAnswerFr": "Venez manger",
        "optionsFr": [
          "Le repas est cuit",
          "Sel",
          "Bois",
          "Venez manger"
        ],
        "explain": "\"ይምጡ\" = come, \"ይብሉ\" = eat (polite).",
        "explainFr": "« ይምጡ » = venez, « ይብሉ » = mangez."
      },
      {
        "id": "am-k3a6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"How much is it?\" in Amharic?",
        "questionFr": "Comment dit-on « Combien ça coûte ? » en amharique ?",
        "correctAnswer": "ዋጋው ስንት ነው?",
        "options": [
          "ሙዝ",
          "ዋጋው ስንት ነው?",
          "ምግብ",
          "በቆሎ"
        ],
        "explain": "\"ዋጋው\" = the price, \"ስንት ነው\" = how much is it.",
        "explainFr": "« ዋጋው » = le prix, « ስንት ነው » = c'est combien."
      },
      {
        "id": "am-k3a6-q20",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ይምጡ ይብሉ! ይውሰዱና ይቀመጡ።\"",
        "questionFr": "Fais ce que demande Meron : « ይምጡ ይብሉ! ይውሰዱና ይቀመጡ። »",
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
          "line": "ይምጡ ይብሉ! ይውሰዱና ይቀመጡ።",
          "npc": "woman"
        }
      }
    ]
  },
  {
    "id": "am-k3a-7",
    "stageId": "amharic-stage-3",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The school test",
    "titleFr": "L'épreuve de l'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3a7-q1",
        "type": "multiple-choice",
        "question": "The school test. The teacher: \"ከአንድ እስከ አስር ይቁጠሩ።\" What must you do?",
        "questionFr": "L'épreuve de l'école. L'enseignant : « ከአንድ እስከ አስር ይቁጠሩ። » Que dois-tu faire ?",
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
        "explain": "\"ይቁጠሩ\" = count, \"ከአንድ እስከ አስር\" = from one up to ten.",
        "explainFr": "« ይቁጠሩ » = comptez, « ከአንድ እስከ አስር » = de un jusqu'à dix.",
        "talk": {
          "who": "elder",
          "line": "ከአንድ እስከ አስር ይቁጠሩ።",
          "reply": "ጎበዝ!"
        }
      },
      {
        "id": "am-k3a7-m1",
        "type": "multiple-choice",
        "question": "What does \"በቆሎ\" mean?",
        "questionFr": "Que veut dire « በቆሎ » ?",
        "correctAnswer": "Corn, maize",
        "options": [
          "Green chili pepper",
          "Corn, maize",
          "Money",
          "Yam"
        ],
        "correctAnswerFr": "Maïs",
        "optionsFr": [
          "Piment vert",
          "Maïs",
          "Argent",
          "Igname"
        ],
        "explain": "\"በቆሎ\" = maize; roasted cobs are sold by the road.",
        "explainFr": "« በቆሎ » = maïs ; on vend des épis grillés au bord de la route."
      },
      {
        "id": "am-k3a7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Bag\" in Amharic?",
        "questionFr": "Comment dit-on « Sac » en amharique ?",
        "correctAnswer": "ቦርሳ",
        "options": [
          "ቦርሳ",
          "ጠመኔ",
          "መጽሐፍ",
          "መምህር"
        ],
        "explain": "\"ቦርሳ\" = Bag.",
        "explainFr": "« ቦርሳ » = Sac."
      },
      {
        "id": "am-k3a7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Amharic?",
        "questionFr": "Comment dit-on « Huit » en amharique ?",
        "correctAnswer": "ስምንት",
        "options": [
          "ስድስት",
          "ዘጠኝ",
          "ይቁጠሩ",
          "ስምንት"
        ],
        "explain": "\"ስምንት\" = Eight.",
        "explainFr": "« ስምንት » = Huit."
      },
      {
        "id": "am-k3a7-m4",
        "type": "multiple-choice",
        "question": "What does \"ሰባት\" mean?",
        "questionFr": "Que veut dire « ሰባት » ?",
        "correctAnswer": "Seven",
        "options": [
          "Eight",
          "Seven",
          "Ten",
          "Nine"
        ],
        "correctAnswerFr": "Sept",
        "optionsFr": [
          "Huit",
          "Sept",
          "Dix",
          "Neuf"
        ],
        "explain": "\"ሰባት\" = Seven.",
        "explainFr": "« ሰባት » = Sept."
      },
      {
        "id": "am-k3a7-m5",
        "type": "multiple-choice",
        "question": "What does \"ወጥ ቤት\" mean?",
        "questionFr": "Que veut dire « ወጥ ቤት » ?",
        "correctAnswer": "Kitchen",
        "options": [
          "Fire",
          "Plate, dish",
          "Salt",
          "Kitchen"
        ],
        "correctAnswerFr": "Cuisine",
        "optionsFr": [
          "Feu",
          "Assiette",
          "Sel",
          "Cuisine"
        ],
        "explain": "\"ወጥ\" = stew, \"ቤት\" = house: the stew house.",
        "explainFr": "« ወጥ » = ragoût, « ቤት » = maison : la maison du ragoût."
      },
      {
        "id": "am-k3a7-m6",
        "type": "multiple-choice",
        "question": "What does \"ገንዘብ\" mean?",
        "questionFr": "Que veut dire « ገንዘብ » ?",
        "correctAnswer": "Money",
        "options": [
          "Money",
          "Yam",
          "Banana, plantain",
          "Green chili pepper"
        ],
        "correctAnswerFr": "Argent",
        "optionsFr": [
          "Argent",
          "Igname",
          "Banane",
          "Piment vert"
        ],
        "explain": "\"ገንዘብ\" = Money.",
        "explainFr": "« ገንዘብ » = Argent."
      },
      {
        "id": "am-k3a7-m7",
        "type": "multiple-choice",
        "question": "What does \"መምህር\" mean?",
        "questionFr": "Que veut dire « መምህር » ?",
        "correctAnswer": "Teacher",
        "options": [
          "Bag",
          "Book",
          "School",
          "Teacher"
        ],
        "correctAnswerFr": "Enseignant",
        "optionsFr": [
          "Sac",
          "Livre",
          "École",
          "Enseignant"
        ],
        "explain": "\"መምህር\" = a (man) teacher; a woman teacher is \"መምህርት\".",
        "explainFr": "« መምህር » = un enseignant ; une enseignante = « መምህርት »."
      },
      {
        "id": "am-k3a7-m8",
        "type": "multiple-choice",
        "question": "What does \"ይምጡ ይብሉ\" mean?",
        "questionFr": "Que veut dire « ይምጡ ይብሉ » ?",
        "correctAnswer": "Come and eat",
        "options": [
          "The food is cooked",
          "Salt",
          "Firewood, wood",
          "Come and eat"
        ],
        "correctAnswerFr": "Venez manger",
        "optionsFr": [
          "Le repas est cuit",
          "Sel",
          "Bois",
          "Venez manger"
        ],
        "explain": "\"ይምጡ\" = come, \"ይብሉ\" = eat (polite).",
        "explainFr": "« ይምጡ » = venez, « ይብሉ » = mangez."
      },
      {
        "id": "am-k3a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Fire\" in Amharic?",
        "questionFr": "Comment dit-on « Feu » en amharique ?",
        "correctAnswer": "እሳት",
        "options": [
          "ጨው",
          "ሳህን",
          "እሳት",
          "ወጥ ቤት"
        ],
        "explain": "\"እሳት\" = Fire.",
        "explainFr": "« እሳት » = Feu."
      },
      {
        "id": "am-k3a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Money\" in Amharic?",
        "questionFr": "Comment dit-on « Argent » en amharique ?",
        "correctAnswer": "ገንዘብ",
        "options": [
          "ቦዬ",
          "በቆሎ",
          "ዋጋው ስንት ነው?",
          "ገንዘብ"
        ],
        "explain": "\"ገንዘብ\" = Money.",
        "explainFr": "« ገንዘብ » = Argent."
      },
      {
        "id": "am-k3a7-m11",
        "type": "multiple-choice",
        "question": "What does \"ቦርሳ\" mean?",
        "questionFr": "Que veut dire « ቦርሳ » ?",
        "correctAnswer": "Bag",
        "options": [
          "Board, blackboard",
          "Bag",
          "Chalk",
          "School"
        ],
        "correctAnswerFr": "Sac",
        "optionsFr": [
          "Tableau",
          "Sac",
          "Craie",
          "École"
        ],
        "explain": "\"ቦርሳ\" = Bag.",
        "explainFr": "« ቦርሳ » = Sac."
      },
      {
        "id": "am-k3a7-m12",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"በቆሎ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Dawit : « በቆሎ ይስጡኝ። »",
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
        "explain": "After school, at Meron's stall.",
        "explainFr": "Après l'école, à l'étal de Meron.",
        "act": {
          "scene": "food",
          "line": "በቆሎ ይስጡኝ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k3a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Count (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Comptez » en amharique ?",
        "correctAnswer": "ይቁጠሩ",
        "options": [
          "ሰባት",
          "ስድስት",
          "ስምንት",
          "ይቁጠሩ"
        ],
        "explain": "\"ይቁጠሩ\" = Count (polite).",
        "explainFr": "« ይቁጠሩ » = Comptez."
      },
      {
        "id": "am-k3a7-m14",
        "type": "multiple-choice",
        "question": "What does \"ጠመኔ\" mean?",
        "questionFr": "Que veut dire « ጠመኔ » ?",
        "correctAnswer": "Chalk",
        "options": [
          "Book",
          "School",
          "Chalk",
          "Board, blackboard"
        ],
        "correctAnswerFr": "Craie",
        "optionsFr": [
          "Livre",
          "École",
          "Craie",
          "Tableau"
        ],
        "explain": "\"ጠመኔ\" = Chalk.",
        "explainFr": "« ጠመኔ » = Craie."
      },
      {
        "id": "am-k3a7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"The food is cooked\" in Amharic?",
        "questionFr": "Comment dit-on « Le repas est cuit » en amharique ?",
        "correctAnswer": "ምግቡ በሰለ",
        "options": [
          "ምግቡ በሰለ",
          "ወጥ ቤት",
          "ይምጡ ይብሉ",
          "ሳህን"
        ],
        "explain": "\"በሰለ\" = it is cooked, it is ripe.",
        "explainFr": "« በሰለ » = c'est cuit, c'est mûr."
      },
      {
        "id": "am-k3a7-m16",
        "type": "multiple-choice",
        "question": "What does \"ምግብ\" mean?",
        "questionFr": "Que veut dire « ምግብ » ?",
        "correctAnswer": "Food",
        "options": [
          "Yam",
          "Banana, plantain",
          "Money",
          "Food"
        ],
        "correctAnswerFr": "Nourriture",
        "optionsFr": [
          "Igname",
          "Banane",
          "Argent",
          "Nourriture"
        ],
        "explain": "\"ምግብ\" = Food.",
        "explainFr": "« ምግብ » = Nourriture."
      },
      {
        "id": "am-k3a7-m17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ተነሱ! እንደምን አደሩ!\"",
        "questionFr": "Fais ce que dit l'enseignant : « ተነሱ! እንደምን አደሩ! »",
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
          "line": "ተነሱ! እንደምን አደሩ!"
        }
      },
      {
        "id": "am-k3a7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Amharic?",
        "questionFr": "Comment dit-on « Neuf » en amharique ?",
        "correctAnswer": "ዘጠኝ",
        "options": [
          "ሰባት",
          "ስድስት",
          "አስር",
          "ዘጠኝ"
        ],
        "explain": "\"ዘጠኝ\" = Nine.",
        "explainFr": "« ዘጠኝ » = Neuf."
      },
      {
        "id": "am-k3a7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"ጎበዝ ተማሪ ነዎት!\" What are you?",
        "questionFr": "L'enseignant : « ጎበዝ ተማሪ ነዎት ! » Que es-tu ?",
        "correctAnswer": "A clever student",
        "options": [
          "A clever student",
          "A late student",
          "A teacher",
          "A trader"
        ],
        "correctAnswerFr": "Un élève doué",
        "optionsFr": [
          "Un élève doué",
          "Un élève en retard",
          "Un enseignant",
          "Un commerçant"
        ],
        "explain": "\"ጎበዝ\" = clever, well done; \"ተማሪ\" = student: your title for this stage!",
        "explainFr": "« ጎበዝ » = doué, bravo ; « ተማሪ » = élève : ton titre !",
        "talk": {
          "who": "elder",
          "line": "ጎበዝ ተማሪ ነዎት!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "am-k3b-1",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "ማንበብ, መጻፍ: read and write",
    "titleFr": "ማንበብ, መጻፍ : lire et écrire",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3b1-q1",
        "type": "multiple-choice",
        "question": "The teacher says \"መጽሐፉን ያንብቡ።\" What must you do?",
        "questionFr": "L'enseignant dit « መጽሐፉን ያንብቡ። » Que dois-tu faire ?",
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
        "explain": "\"ያንብቡ\" = read (polite); \"መጽሐፉን\" = the book.",
        "explainFr": "« ያንብቡ » = lisez ; « መጽሐፉን » = le livre."
      },
      {
        "id": "am-k3b1-q2",
        "type": "multiple-choice",
        "question": "What does \"ማንበብ\" mean?",
        "questionFr": "Que veut dire « ማንበብ » ?",
        "correctAnswer": "To read",
        "options": [
          "Exercise book",
          "To write",
          "To read",
          "Pencil"
        ],
        "correctAnswerFr": "Lire",
        "optionsFr": [
          "Cahier",
          "Écrire",
          "Lire",
          "Crayon"
        ],
        "explain": "\"ማንበብ\" = To read.",
        "explainFr": "« ማንበብ » = Lire."
      },
      {
        "id": "am-k3b1-q3",
        "type": "multiple-choice",
        "question": "What does \"መጻፍ\" mean?",
        "questionFr": "Que veut dire « መጻፍ » ?",
        "correctAnswer": "To write",
        "options": [
          "Exercise book",
          "To write",
          "Letter, the alphabet",
          "To read"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Cahier",
          "Écrire",
          "Lettre, l'alphabet",
          "Lire"
        ],
        "explain": "\"መጻፍ\" = To write.",
        "explainFr": "« መጻፍ » = Écrire."
      },
      {
        "id": "am-k3b1-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"መጽሐፍዎን ይክፈቱና ያንብቡ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « መጽሐፍዎን ይክፈቱና ያንብቡ። »",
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
          "line": "መጽሐፍዎን ይክፈቱና ያንብቡ።"
        }
      },
      {
        "id": "am-k3b1-q5",
        "type": "multiple-choice",
        "question": "What does \"መማር\" mean?",
        "questionFr": "Que veut dire « መማር » ?",
        "correctAnswer": "To learn",
        "options": [
          "Exercise book",
          "Letter, the alphabet",
          "To learn",
          "To read"
        ],
        "correctAnswerFr": "Apprendre",
        "optionsFr": [
          "Cahier",
          "Lettre, l'alphabet",
          "Apprendre",
          "Lire"
        ],
        "explain": "\"መማር\" = To learn.",
        "explainFr": "« መማር » = Apprendre."
      },
      {
        "id": "am-k3b1-q6",
        "type": "multiple-choice",
        "question": "What does \"ፊደል\" mean?",
        "questionFr": "Que veut dire « ፊደል » ?",
        "correctAnswer": "Letter, the alphabet",
        "options": [
          "To read",
          "Pencil",
          "Exercise book",
          "Letter, the alphabet"
        ],
        "correctAnswerFr": "Lettre, l'alphabet",
        "optionsFr": [
          "Lire",
          "Crayon",
          "Cahier",
          "Lettre, l'alphabet"
        ],
        "explain": "\"ፊደል\" = a letter, and the whole Ge'ez alphabet (the fidel).",
        "explainFr": "« ፊደል » = une lettre, et tout l'alphabet guèze (le fidel)."
      },
      {
        "id": "am-k3b1-q7",
        "type": "multiple-choice",
        "question": "What does \"እርሳስ\" mean?",
        "questionFr": "Que veut dire « እርሳስ » ?",
        "correctAnswer": "Pencil",
        "options": [
          "To learn",
          "To read",
          "Pencil",
          "Letter, the alphabet"
        ],
        "correctAnswerFr": "Crayon",
        "optionsFr": [
          "Apprendre",
          "Lire",
          "Crayon",
          "Lettre, l'alphabet"
        ],
        "explain": "\"እርሳስ\" = Pencil.",
        "explainFr": "« እርሳስ » = Crayon."
      },
      {
        "id": "am-k3b1-q8",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ስምዎን ይጻፉ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ስምዎን ይጻፉ። »",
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
        "explain": "\"ስምዎን ይጻፉ\" = write your name.",
        "explainFr": "« ስምዎን ይጻፉ » = écrivez votre nom.",
        "act": {
          "scene": "school",
          "line": "ስምዎን ይጻፉ።",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "am-k3b1-q9",
        "type": "multiple-choice",
        "question": "What does \"ደብተር\" mean?",
        "questionFr": "Que veut dire « ደብተር » ?",
        "correctAnswer": "Exercise book",
        "options": [
          "To read",
          "To learn",
          "Pencil",
          "Exercise book"
        ],
        "correctAnswerFr": "Cahier",
        "optionsFr": [
          "Lire",
          "Apprendre",
          "Crayon",
          "Cahier"
        ],
        "explain": "\"ደብተር\" = Exercise book.",
        "explainFr": "« ደብተር » = Cahier."
      },
      {
        "id": "am-k3b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Pencil\" in Amharic?",
        "questionFr": "Comment dit-on « Crayon » en amharique ?",
        "correctAnswer": "እርሳስ",
        "options": [
          "ደብተር",
          "እርሳስ",
          "ፊደል",
          "መማር"
        ],
        "explain": "\"እርሳስ\" = Pencil.",
        "explainFr": "« እርሳስ » = Crayon."
      },
      {
        "id": "am-k3b1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"To learn\" in Amharic?",
        "questionFr": "Comment dit-on « Apprendre » en amharique ?",
        "correctAnswer": "መማር",
        "options": [
          "ደብተር",
          "ማንበብ",
          "መማር",
          "ፊደል"
        ],
        "explain": "\"መማር\" = To learn.",
        "explainFr": "« መማር » = Apprendre."
      },
      {
        "id": "am-k3b1-q12",
        "type": "multiple-choice",
        "question": "Meron: \"አማርኛ እማራለሁ።\" What is she doing?",
        "questionFr": "Meron : « አማርኛ እማራለሁ። » Que fait-elle ?",
        "correctAnswer": "Learning Amharic",
        "options": [
          "Learning Amharic",
          "Cooking",
          "Selling maize",
          "Sleeping"
        ],
        "correctAnswerFr": "Elle apprend l'amharique",
        "optionsFr": [
          "Elle apprend l'amharique",
          "Elle cuisine",
          "Elle vend du maïs",
          "Elle dort"
        ],
        "explain": "\"እማራለሁ\" = I learn, I am learning (from መማር).",
        "explainFr": "« እማራለሁ » = j'apprends (de መማር).",
        "talk": {
          "who": "ada",
          "line": "አማርኛ እማራለሁ!",
          "wave": true
        }
      },
      {
        "id": "am-k3b1-q13",
        "type": "type-answer",
        "question": "Type \"To learn\" in Amharic",
        "questionFr": "Écris « Apprendre » en amharique",
        "correctAnswer": "መማር",
        "explain": "\"መማር\" = To learn.",
        "explainFr": "« መማር » = Apprendre."
      },
      {
        "id": "am-k3b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Exercise book\" in Amharic?",
        "questionFr": "Comment dit-on « Cahier » en amharique ?",
        "correctAnswer": "ደብተር",
        "options": [
          "እርሳስ",
          "ደብተር",
          "መማር",
          "ፊደል"
        ],
        "explain": "\"ደብተር\" = Exercise book.",
        "explainFr": "« ደብተር » = Cahier."
      },
      {
        "id": "am-k3b1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"To read\" in Amharic?",
        "questionFr": "Comment dit-on « Lire » en amharique ?",
        "correctAnswer": "ማንበብ",
        "options": [
          "ማንበብ",
          "ደብተር",
          "ፊደል",
          "መማር"
        ],
        "explain": "\"ማንበብ\" = To read.",
        "explainFr": "« ማንበብ » = Lire."
      },
      {
        "id": "am-k3b1-q16",
        "type": "multiple-choice",
        "question": "You need something to write with. What do you ask for?",
        "questionFr": "Il te faut de quoi écrire. Que demandes-tu ?",
        "correctAnswer": "እርሳስ",
        "options": [
          "እርሳስ",
          "ቦዬ",
          "ሙዝ",
          "እንጨት"
        ]
      },
      {
        "id": "am-k3b1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Letter, the alphabet\" in Amharic?",
        "questionFr": "Comment dit-on « Lettre, l'alphabet » en amharique ?",
        "correctAnswer": "ፊደል",
        "options": [
          "ማንበብ",
          "ደብተር",
          "ፊደል",
          "እርሳስ"
        ],
        "explain": "\"ፊደል\" = a letter, and the whole Ge'ez alphabet (the fidel).",
        "explainFr": "« ፊደል » = une lettre, et tout l'alphabet guèze (le fidel)."
      },
      {
        "id": "am-k3b1-q18",
        "type": "type-answer",
        "question": "Type \"To write\" in Amharic",
        "questionFr": "Écris « Écrire » en amharique",
        "correctAnswer": "መጻፍ",
        "explain": "\"መጻፍ\" = To write.",
        "explainFr": "« መጻፍ » = Écrire."
      },
      {
        "id": "am-k3b1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"To write\" in Amharic?",
        "questionFr": "Comment dit-on « Écrire » en amharique ?",
        "correctAnswer": "መጻፍ",
        "options": [
          "ደብተር",
          "መማር",
          "እርሳስ",
          "መጻፍ"
        ],
        "explain": "\"መጻፍ\" = To write.",
        "explainFr": "« መጻፍ » = Écrire."
      },
      {
        "id": "am-k3b1-q20",
        "type": "type-answer",
        "question": "Type \"To read\" in Amharic",
        "questionFr": "Écris « Lire » en amharique",
        "correctAnswer": "ማንበብ",
        "explain": "\"ማንበብ\" = To read.",
        "explainFr": "« ማንበብ » = Lire."
      }
    ]
  },
  {
    "id": "am-k3b-2",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "ተነሱ! ዝም በሉ! Class commands",
    "titleFr": "ተነሱ ! ዝም በሉ ! Les ordres de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3b2-q1",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"ዝም በሉ!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « ዝም በሉ ! » Que veut-il ?",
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
        "id": "am-k3b2-q2",
        "type": "multiple-choice",
        "question": "What does \"አዳምጡ\" mean?",
        "questionFr": "Que veut dire « አዳምጡ » ?",
        "correctAnswer": "Listen (all of you)",
        "options": [
          "Students",
          "Slowly (polite)",
          "Listen (all of you)",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Écoutez",
        "optionsFr": [
          "Élèves",
          "Doucement",
          "Écoutez",
          "Levez-vous"
        ],
        "explain": "To the whole class: \"አዳምጡ\". To one person, politely: \"ያዳምጡ\".",
        "explainFr": "À toute la classe : « አዳምጡ ». À une personne, poliment : « ያዳምጡ »."
      },
      {
        "id": "am-k3b2-q3",
        "type": "multiple-choice",
        "question": "What does \"ዝም በሉ\" mean?",
        "questionFr": "Que veut dire « ዝም በሉ » ?",
        "correctAnswer": "Be quiet (all of you)",
        "options": [
          "Slowly (polite)",
          "Sit down (all of you)",
          "Listen (all of you)",
          "Be quiet (all of you)"
        ],
        "correctAnswerFr": "Taisez-vous",
        "optionsFr": [
          "Doucement",
          "Asseyez-vous",
          "Écoutez",
          "Taisez-vous"
        ],
        "explain": "\"ዝም\" = silent, \"በሉ\" = say, do (all of you).",
        "explainFr": "« ዝም » = silencieux, « በሉ » = dites, faites (vous tous)."
      },
      {
        "id": "am-k3b2-q4",
        "type": "multiple-choice",
        "question": "What does \"ተነሱ\" mean?",
        "questionFr": "Que veut dire « ተነሱ » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Slowly (polite)",
          "Be quiet (all of you)",
          "Students",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Doucement",
          "Taisez-vous",
          "Élèves",
          "Levez-vous"
        ],
        "explain": "\"ተነሱ\" = Stand up (all of you).",
        "explainFr": "« ተነሱ » = Levez-vous."
      },
      {
        "id": "am-k3b2-q5",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ተማሪዎች፣ ተነሱ!\"",
        "questionFr": "Fais ce que dit l'enseignant : « ተማሪዎች፣ ተነሱ! »",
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
        "explain": "Stand up, students.",
        "explainFr": "Levez-vous, les élèves.",
        "act": {
          "scene": "school",
          "line": "ተማሪዎች፣ ተነሱ!"
        }
      },
      {
        "id": "am-k3b2-q6",
        "type": "multiple-choice",
        "question": "What does \"ተቀመጡ\" mean?",
        "questionFr": "Que veut dire « ተቀመጡ » ?",
        "correctAnswer": "Sit down (all of you)",
        "options": [
          "Listen (all of you)",
          "Sit down (all of you)",
          "Students",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Asseyez-vous",
        "optionsFr": [
          "Écoutez",
          "Asseyez-vous",
          "Élèves",
          "Levez-vous"
        ],
        "explain": "\"ተቀመጡ\" = Sit down (all of you).",
        "explainFr": "« ተቀመጡ » = Asseyez-vous."
      },
      {
        "id": "am-k3b2-q7",
        "type": "multiple-choice",
        "question": "What does \"ተማሪዎች\" mean?",
        "questionFr": "Que veut dire « ተማሪዎች » ?",
        "correctAnswer": "Students",
        "options": [
          "Sit down (all of you)",
          "Slowly (polite)",
          "Students",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Élèves",
        "optionsFr": [
          "Asseyez-vous",
          "Doucement",
          "Élèves",
          "Levez-vous"
        ],
        "explain": "\"-ዎች\" makes the plural: ተማሪ, ተማሪዎች.",
        "explainFr": "« -ዎች » fait le pluriel : ተማሪ, ተማሪዎች."
      },
      {
        "id": "am-k3b2-q8",
        "type": "multiple-choice",
        "question": "What does \"ቀስ ብለው\" mean?",
        "questionFr": "Que veut dire « ቀስ ብለው » ?",
        "correctAnswer": "Slowly (polite)",
        "options": [
          "Be quiet (all of you)",
          "Slowly (polite)",
          "Sit down (all of you)",
          "Listen (all of you)"
        ],
        "correctAnswerFr": "Doucement",
        "optionsFr": [
          "Taisez-vous",
          "Doucement",
          "Asseyez-vous",
          "Écoutez"
        ],
        "explain": "\"ቀስ ብለው\" = Slowly (polite).",
        "explainFr": "« ቀስ ብለው » = Doucement."
      },
      {
        "id": "am-k3b2-q9",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ተቀመጡ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ተቀመጡ። »",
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
          "line": "ተቀመጡ።",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "am-k3b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Stand up (all of you)\" in Amharic?",
        "questionFr": "Comment dit-on « Levez-vous » en amharique ?",
        "correctAnswer": "ተነሱ",
        "options": [
          "ተነሱ",
          "ዝም በሉ",
          "ተቀመጡ",
          "ተማሪዎች"
        ],
        "explain": "\"ተነሱ\" = Stand up (all of you).",
        "explainFr": "« ተነሱ » = Levez-vous."
      },
      {
        "id": "am-k3b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Listen (all of you)\" in Amharic?",
        "questionFr": "Comment dit-on « Écoutez » en amharique ?",
        "correctAnswer": "አዳምጡ",
        "options": [
          "ዝም በሉ",
          "አዳምጡ",
          "ተቀመጡ",
          "ተነሱ"
        ],
        "explain": "To the whole class: \"አዳምጡ\". To one person, politely: \"ያዳምጡ\".",
        "explainFr": "À toute la classe : « አዳምጡ ». À une personne, poliment : « ያዳምጡ »."
      },
      {
        "id": "am-k3b2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Doucement » en amharique ?",
        "correctAnswer": "ቀስ ብለው",
        "options": [
          "ተቀመጡ",
          "ዝም በሉ",
          "ተነሱ",
          "ቀስ ብለው"
        ],
        "explain": "\"ቀስ ብለው\" = Slowly (polite).",
        "explainFr": "« ቀስ ብለው » = Doucement."
      },
      {
        "id": "am-k3b2-q13",
        "type": "multiple-choice",
        "question": "You answer well. The teacher says \"ጎበዝ!\" What do you answer?",
        "questionFr": "Tu réponds bien. L'enseignant dit « ጎበዝ ! » Que réponds-tu ?",
        "correctAnswer": "አመሰግናለሁ፣ መምህር",
        "options": [
          "አመሰግናለሁ፣ መምህር",
          "ዝም በሉ",
          "ተቀመጡ",
          "ቦዬ ይስጡኝ"
        ],
        "talk": {
          "who": "elder",
          "line": "ጎበዝ!",
          "wave": true,
          "reply": "አመሰግናለሁ፣ መምህር!"
        }
      },
      {
        "id": "am-k3b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Students\" in Amharic?",
        "questionFr": "Comment dit-on « Élèves » en amharique ?",
        "correctAnswer": "ተማሪዎች",
        "options": [
          "አዳምጡ",
          "ተማሪዎች",
          "ተቀመጡ",
          "ተነሱ"
        ],
        "explain": "\"-ዎች\" makes the plural: ተማሪ, ተማሪዎች.",
        "explainFr": "« -ዎች » fait le pluriel : ተማሪ, ተማሪዎች."
      },
      {
        "id": "am-k3b2-q15",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Amharic",
        "questionFr": "Écris « Écoutez » en amharique",
        "correctAnswer": "አዳምጡ",
        "explain": "To the whole class: \"አዳምጡ\". To one person, politely: \"ያዳምጡ\".",
        "explainFr": "À toute la classe : « አዳምጡ ». À une personne, poliment : « ያዳምጡ »."
      },
      {
        "id": "am-k3b2-q16",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Amharic",
        "questionFr": "Écris « Levez-vous » en amharique",
        "correctAnswer": "ተነሱ",
        "explain": "\"ተነሱ\" = Stand up (all of you).",
        "explainFr": "« ተነሱ » = Levez-vous."
      },
      {
        "id": "am-k3b2-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"አዳምጡ! ሰሌዳውን ያሳዩ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « አዳምጡ! ሰሌዳውን ያሳዩ። »",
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
          "line": "አዳምጡ! ሰሌዳውን ያሳዩ።"
        }
      },
      {
        "id": "am-k3b2-q18",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Amharic",
        "questionFr": "Écris « Taisez-vous » en amharique",
        "correctAnswer": "ዝም በሉ",
        "explain": "\"ዝም\" = silent, \"በሉ\" = say, do (all of you).",
        "explainFr": "« ዝም » = silencieux, « በሉ » = dites, faites (vous tous)."
      },
      {
        "id": "am-k3b2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Amharic?",
        "questionFr": "Comment dit-on « Asseyez-vous » en amharique ?",
        "correctAnswer": "ተቀመጡ",
        "options": [
          "ተቀመጡ",
          "ተማሪዎች",
          "ዝም በሉ",
          "ተነሱ"
        ],
        "explain": "\"ተቀመጡ\" = Sit down (all of you).",
        "explainFr": "« ተቀመጡ » = Asseyez-vous."
      },
      {
        "id": "am-k3b2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Amharic?",
        "questionFr": "Comment dit-on « Taisez-vous » en amharique ?",
        "correctAnswer": "ዝም በሉ",
        "options": [
          "አዳምጡ",
          "ተማሪዎች",
          "ዝም በሉ",
          "ተነሱ"
        ],
        "explain": "\"ዝም\" = silent, \"በሉ\" = say, do (all of you).",
        "explainFr": "« ዝም » = silencieux, « በሉ » = dites, faites (vous tous)."
      }
    ]
  },
  {
    "id": "am-k3b-3",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "አላውቅም: when you do not know",
    "titleFr": "አላውቅም : quand tu ne sais pas",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3b3-q1",
        "type": "multiple-choice",
        "question": "What does \"አላውቅም\" mean?",
        "questionFr": "Que veut dire « አላውቅም » ?",
        "correctAnswer": "I don't know",
        "options": [
          "I understand, I get it",
          "Say it again (polite)",
          "Question",
          "I don't know"
        ],
        "correctAnswerFr": "Je ne sais pas",
        "optionsFr": [
          "J'ai compris",
          "Redites-le",
          "Question",
          "Je ne sais pas"
        ],
        "explain": "\"አ-…-ም\" around a verb = not: አውቃለሁ = I know, አላውቅም = I don't know.",
        "explainFr": "« አ-…-ም » autour d'un verbe = ne… pas : አውቃለሁ = je sais, አላውቅም = je ne sais pas."
      },
      {
        "id": "am-k3b3-q2",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "አላውቅም",
        "options": [
          "አላውቅም",
          "አውቃለሁ",
          "ጎበዝ",
          "አመሰግናለሁ"
        ]
      },
      {
        "id": "am-k3b3-q3",
        "type": "multiple-choice",
        "question": "What does \"አውቃለሁ\" mean?",
        "questionFr": "Que veut dire « አውቃለሁ » ?",
        "correctAnswer": "I know",
        "options": [
          "I know",
          "I don't understand",
          "Question",
          "I understand, I get it"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Je sais",
          "Je ne comprends pas",
          "Question",
          "J'ai compris"
        ],
        "explain": "\"አውቃለሁ\" = I know.",
        "explainFr": "« አውቃለሁ » = Je sais."
      },
      {
        "id": "am-k3b3-q4",
        "type": "multiple-choice",
        "question": "What does \"አልገባኝም\" mean?",
        "questionFr": "Que veut dire « አልገባኝም » ?",
        "correctAnswer": "I don't understand",
        "options": [
          "I don't understand",
          "I understand, I get it",
          "I don't know",
          "Say it again (polite)"
        ],
        "correctAnswerFr": "Je ne comprends pas",
        "optionsFr": [
          "Je ne comprends pas",
          "J'ai compris",
          "Je ne sais pas",
          "Redites-le"
        ],
        "explain": "\"ገባኝ\" = it entered me: I understand. \"አልገባኝም\" = it did not enter me.",
        "explainFr": "« ገባኝ » = c'est entré en moi : je comprends. « አልገባኝም » = ce n'est pas entré."
      },
      {
        "id": "am-k3b3-q5",
        "type": "multiple-choice",
        "question": "What does \"ገባኝ\" mean?",
        "questionFr": "Que veut dire « ገባኝ » ?",
        "correctAnswer": "I understand, I get it",
        "options": [
          "Question",
          "I don't know",
          "I understand, I get it",
          "I don't understand"
        ],
        "correctAnswerFr": "J'ai compris",
        "optionsFr": [
          "Question",
          "Je ne sais pas",
          "J'ai compris",
          "Je ne comprends pas"
        ],
        "explain": "\"ገባኝ\" = I understand, I get it.",
        "explainFr": "« ገባኝ » = J'ai compris."
      },
      {
        "id": "am-k3b3-q6",
        "type": "multiple-choice",
        "question": "The teacher explains. Now you get it. What do you say?",
        "questionFr": "L'enseignant explique. Maintenant tu comprends. Que dis-tu ?",
        "correctAnswer": "ገባኝ!",
        "options": [
          "ገባኝ!",
          "አልገባኝም",
          "ዝም በሉ",
          "ይቅርታ"
        ]
      },
      {
        "id": "am-k3b3-q7",
        "type": "multiple-choice",
        "question": "What does \"እንደገና ይናገሩ\" mean?",
        "questionFr": "Que veut dire « እንደገና ይናገሩ » ?",
        "correctAnswer": "Say it again (polite)",
        "options": [
          "I understand, I get it",
          "I know",
          "Say it again (polite)",
          "Question"
        ],
        "correctAnswerFr": "Redites-le",
        "optionsFr": [
          "J'ai compris",
          "Je sais",
          "Redites-le",
          "Question"
        ],
        "explain": "\"እንደገና\" = again, \"ይናገሩ\" = speak.",
        "explainFr": "« እንደገና » = encore, « ይናገሩ » = parlez."
      },
      {
        "id": "am-k3b3-q8",
        "type": "multiple-choice",
        "question": "What does \"ጥያቄ\" mean?",
        "questionFr": "Que veut dire « ጥያቄ » ?",
        "correctAnswer": "Question",
        "options": [
          "Question",
          "I know",
          "I don't know",
          "I don't understand"
        ],
        "correctAnswerFr": "Question",
        "optionsFr": [
          "Question",
          "Je sais",
          "Je ne sais pas",
          "Je ne comprends pas"
        ],
        "explain": "\"ጥያቄ\" = Question.",
        "explainFr": "« ጥያቄ » = Question."
      },
      {
        "id": "am-k3b3-q9",
        "type": "multiple-choice",
        "question": "How do you say \"I understand, I get it\" in Amharic?",
        "questionFr": "Comment dit-on « J'ai compris » en amharique ?",
        "correctAnswer": "ገባኝ",
        "options": [
          "አልገባኝም",
          "እንደገና ይናገሩ",
          "ገባኝ",
          "ጥያቄ"
        ],
        "explain": "\"ገባኝ\" = I understand, I get it.",
        "explainFr": "« ገባኝ » = J'ai compris."
      },
      {
        "id": "am-k3b3-q10",
        "type": "multiple-choice",
        "question": "The teacher speaks too fast. What do you say?",
        "questionFr": "L'enseignant parle trop vite. Que dis-tu ?",
        "correctAnswer": "ቀስ ብለው፣ እንደገና ይናገሩ",
        "options": [
          "ቀስ ብለው፣ እንደገና ይናገሩ",
          "አላውቅም",
          "ጎበዝ",
          "ዝም በሉ"
        ]
      },
      {
        "id": "am-k3b3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Question\" in Amharic?",
        "questionFr": "Comment dit-on « Question » en amharique ?",
        "correctAnswer": "ጥያቄ",
        "options": [
          "ገባኝ",
          "ጥያቄ",
          "እንደገና ይናገሩ",
          "አውቃለሁ"
        ],
        "explain": "\"ጥያቄ\" = Question.",
        "explainFr": "« ጥያቄ » = Question."
      },
      {
        "id": "am-k3b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I don't know\" in Amharic?",
        "questionFr": "Comment dit-on « Je ne sais pas » en amharique ?",
        "correctAnswer": "አላውቅም",
        "options": [
          "ገባኝ",
          "አላውቅም",
          "ጥያቄ",
          "እንደገና ይናገሩ"
        ],
        "explain": "\"አ-…-ም\" around a verb = not: አውቃለሁ = I know, አላውቅም = I don't know.",
        "explainFr": "« አ-…-ም » autour d'un verbe = ne… pas : አውቃለሁ = je sais, አላውቅም = je ne sais pas."
      },
      {
        "id": "am-k3b3-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Say it again (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Redites-le » en amharique ?",
        "correctAnswer": "እንደገና ይናገሩ",
        "options": [
          "እንደገና ይናገሩ",
          "ጥያቄ",
          "አልገባኝም",
          "ገባኝ"
        ],
        "explain": "\"እንደገና\" = again, \"ይናገሩ\" = speak.",
        "explainFr": "« እንደገና » = encore, « ይናገሩ » = parlez."
      },
      {
        "id": "am-k3b3-q14",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "አልገባኝም"
      },
      {
        "id": "am-k3b3-q15",
        "type": "type-answer",
        "question": "Type \"I don't know\" in Amharic",
        "questionFr": "Écris « Je ne sais pas » en amharique",
        "correctAnswer": "አላውቅም",
        "explain": "\"አ-…-ም\" around a verb = not: አውቃለሁ = I know, አላውቅም = I don't know.",
        "explainFr": "« አ-…-ም » autour d'un verbe = ne… pas : አውቃለሁ = je sais, አላውቅም = je ne sais pas."
      },
      {
        "id": "am-k3b3-q16",
        "type": "type-answer",
        "question": "Type \"I know\" in Amharic",
        "questionFr": "Écris « Je sais » en amharique",
        "correctAnswer": "አውቃለሁ",
        "explain": "\"አውቃለሁ\" = I know.",
        "explainFr": "« አውቃለሁ » = Je sais."
      },
      {
        "id": "am-k3b3-q17",
        "type": "multiple-choice",
        "question": "How do you say \"I know\" in Amharic?",
        "questionFr": "Comment dit-on « Je sais » en amharique ?",
        "correctAnswer": "አውቃለሁ",
        "options": [
          "አውቃለሁ",
          "እንደገና ይናገሩ",
          "አልገባኝም",
          "ጥያቄ"
        ],
        "explain": "\"አውቃለሁ\" = I know.",
        "explainFr": "« አውቃለሁ » = Je sais."
      },
      {
        "id": "am-k3b3-q18",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "አውቃለሁ",
        "options": [
          "አውቃለሁ",
          "አላውቅም",
          "አልገባኝም",
          "እንደገና ይናገሩ"
        ]
      },
      {
        "id": "am-k3b3-q19",
        "type": "type-answer",
        "question": "Type \"I don't understand\" in Amharic",
        "questionFr": "Écris « Je ne comprends pas » en amharique",
        "correctAnswer": "አልገባኝም",
        "explain": "\"ገባኝ\" = it entered me: I understand. \"አልገባኝም\" = it did not enter me.",
        "explainFr": "« ገባኝ » = c'est entré en moi : je comprends. « አልገባኝም » = ce n'est pas entré."
      },
      {
        "id": "am-k3b3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I don't understand\" in Amharic?",
        "questionFr": "Comment dit-on « Je ne comprends pas » en amharique ?",
        "correctAnswer": "አልገባኝም",
        "options": [
          "እንደገና ይናገሩ",
          "ገባኝ",
          "አልገባኝም",
          "አላውቅም"
        ],
        "explain": "\"ገባኝ\" = it entered me: I understand. \"አልገባኝም\" = it did not enter me.",
        "explainFr": "« ገባኝ » = c'est entré en moi : je comprends. « አልገባኝም » = ce n'est pas entré."
      }
    ]
  },
  {
    "id": "am-k3b-4",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "እርሳስ አለዎት? School things",
    "titleFr": "እርሳስ አለዎት ? Les affaires d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3b4-q1",
        "type": "multiple-choice",
        "question": "Dawit: \"እርሳስ አለዎት?\" What does he ask?",
        "questionFr": "Dawit : « እርሳስ አለዎት ? » Que demande-t-il ?",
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
          "line": "እርሳስ አለዎት?",
          "reply": "አዎ፣ አለኝ!"
        }
      },
      {
        "id": "am-k3b4-q2",
        "type": "multiple-choice",
        "question": "What does \"እርሳስ አለዎት?\" mean?",
        "questionFr": "Que veut dire « እርሳስ አለዎት? » ?",
        "correctAnswer": "Do you have a pencil? (polite)",
        "options": [
          "Do you have a pencil? (polite)",
          "Yes, I have (one)",
          "Table, desk",
          "I don't have (one)"
        ],
        "correctAnswerFr": "Avez-vous un crayon ?",
        "optionsFr": [
          "Avez-vous un crayon ?",
          "Oui, j'en ai",
          "Table, bureau",
          "Je n'en ai pas"
        ],
        "explain": "\"አለዎት\" = you have (polite).",
        "explainFr": "« አለዎት » = vous avez."
      },
      {
        "id": "am-k3b4-q3",
        "type": "multiple-choice",
        "question": "What does \"አዎ፣ አለኝ\" mean?",
        "questionFr": "Que veut dire « አዎ፣ አለኝ » ?",
        "correctAnswer": "Yes, I have (one)",
        "options": [
          "Rest, break",
          "I don't have (one)",
          "Yes, I have (one)",
          "Do you have a pencil? (polite)"
        ],
        "correctAnswerFr": "Oui, j'en ai",
        "optionsFr": [
          "Repos, récréation",
          "Je n'en ai pas",
          "Oui, j'en ai",
          "Avez-vous un crayon ?"
        ],
        "explain": "\"አዎ\" = yes, \"አለኝ\" = I have.",
        "explainFr": "« አዎ » = oui, « አለኝ » = j'ai."
      },
      {
        "id": "am-k3b4-q4",
        "type": "multiple-choice",
        "question": "What does \"የለኝም\" mean?",
        "questionFr": "Que veut dire « የለኝም » ?",
        "correctAnswer": "I don't have (one)",
        "options": [
          "I don't have (one)",
          "Lend me (polite)",
          "Rest, break",
          "Yes, I have (one)"
        ],
        "correctAnswerFr": "Je n'en ai pas",
        "optionsFr": [
          "Je n'en ai pas",
          "Prêtez-moi",
          "Repos, récréation",
          "Oui, j'en ai"
        ],
        "explain": "\"የለኝም\" = I don't have (one).",
        "explainFr": "« የለኝም » = Je n'en ai pas."
      },
      {
        "id": "am-k3b4-q5",
        "type": "multiple-choice",
        "question": "You have no pencil. What do you answer?",
        "questionFr": "Tu n'as pas de crayon. Que réponds-tu ?",
        "correctAnswer": "የለኝም",
        "options": [
          "የለኝም",
          "አዎ፣ አለኝ",
          "አውቃለሁ",
          "ጎበዝ"
        ]
      },
      {
        "id": "am-k3b4-q6",
        "type": "multiple-choice",
        "question": "What does \"ያውሱኝ\" mean?",
        "questionFr": "Que veut dire « ያውሱኝ » ?",
        "correctAnswer": "Lend me (polite)",
        "options": [
          "Table, desk",
          "Do you have a pencil? (polite)",
          "Lend me (polite)",
          "Yes, I have (one)"
        ],
        "correctAnswerFr": "Prêtez-moi",
        "optionsFr": [
          "Table, bureau",
          "Avez-vous un crayon ?",
          "Prêtez-moi",
          "Oui, j'en ai"
        ],
        "explain": "\"ያውሱኝ\" = Lend me (polite).",
        "explainFr": "« ያውሱኝ » = Prêtez-moi."
      },
      {
        "id": "am-k3b4-q7",
        "type": "multiple-choice",
        "question": "What does \"ጠረጴዛ\" mean?",
        "questionFr": "Que veut dire « ጠረጴዛ » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "Lend me (polite)",
          "Yes, I have (one)",
          "Table, desk",
          "I don't have (one)"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Prêtez-moi",
          "Oui, j'en ai",
          "Table, bureau",
          "Je n'en ai pas"
        ],
        "explain": "\"ጠረጴዛ\" = Table, desk.",
        "explainFr": "« ጠረጴዛ » = Table, bureau."
      },
      {
        "id": "am-k3b4-q8",
        "type": "multiple-choice",
        "question": "What does \"እረፍት\" mean?",
        "questionFr": "Que veut dire « እረፍት » ?",
        "correctAnswer": "Rest, break",
        "options": [
          "Yes, I have (one)",
          "I don't have (one)",
          "Rest, break",
          "Table, desk"
        ],
        "correctAnswerFr": "Repos, récréation",
        "optionsFr": [
          "Oui, j'en ai",
          "Je n'en ai pas",
          "Repos, récréation",
          "Table, bureau"
        ],
        "explain": "\"እረፍት\" = Rest, break.",
        "explainFr": "« እረፍት » = Repos, récréation."
      },
      {
        "id": "am-k3b4-q9",
        "type": "multiple-choice",
        "question": "Meron: \"እርሳስዎን ያውሱኝ።\" What does she want?",
        "questionFr": "Meron : « እርሳስዎን ያውሱኝ። » Que veut-elle ?",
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
        "id": "am-k3b4-q10",
        "type": "type-answer",
        "question": "Type \"I don't have (one)\" in Amharic",
        "questionFr": "Écris « Je n'en ai pas » en amharique",
        "correctAnswer": "የለኝም",
        "explain": "\"የለኝም\" = I don't have (one).",
        "explainFr": "« የለኝም » = Je n'en ai pas."
      },
      {
        "id": "am-k3b4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have (one)\" in Amharic?",
        "questionFr": "Comment dit-on « Je n'en ai pas » en amharique ?",
        "correctAnswer": "የለኝም",
        "options": [
          "ጠረጴዛ",
          "አዎ፣ አለኝ",
          "እረፍት",
          "የለኝም"
        ],
        "explain": "\"የለኝም\" = I don't have (one).",
        "explainFr": "« የለኝም » = Je n'en ai pas."
      },
      {
        "id": "am-k3b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Do you have a pencil? (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Avez-vous un crayon ? » en amharique ?",
        "correctAnswer": "እርሳስ አለዎት?",
        "options": [
          "የለኝም",
          "ጠረጴዛ",
          "ያውሱኝ",
          "እርሳስ አለዎት?"
        ],
        "explain": "\"አለዎት\" = you have (polite).",
        "explainFr": "« አለዎት » = vous avez."
      },
      {
        "id": "am-k3b4-q13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"የእረፍት ሰዓት ነው! ቦርሳዎን ይያዙ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « የእረፍት ሰዓት ነው! ቦርሳዎን ይያዙ። »",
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
        "explainFr": "C'est la récréation : prends ton sac.",
        "act": {
          "scene": "school",
          "line": "የእረፍት ሰዓት ነው! ቦርሳዎን ይያዙ።"
        }
      },
      {
        "id": "am-k3b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Prêtez-moi » en amharique ?",
        "correctAnswer": "ያውሱኝ",
        "options": [
          "እረፍት",
          "አዎ፣ አለኝ",
          "የለኝም",
          "ያውሱኝ"
        ],
        "explain": "\"ያውሱኝ\" = Lend me (polite).",
        "explainFr": "« ያውሱኝ » = Prêtez-moi."
      },
      {
        "id": "am-k3b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Table, desk\" in Amharic?",
        "questionFr": "Comment dit-on « Table, bureau » en amharique ?",
        "correctAnswer": "ጠረጴዛ",
        "options": [
          "አዎ፣ አለኝ",
          "ጠረጴዛ",
          "ያውሱኝ",
          "እርሳስ አለዎት?"
        ],
        "explain": "\"ጠረጴዛ\" = Table, desk.",
        "explainFr": "« ጠረጴዛ » = Table, bureau."
      },
      {
        "id": "am-k3b4-q16",
        "type": "type-answer",
        "question": "Type \"Yes, I have (one)\" in Amharic",
        "questionFr": "Écris « Oui, j'en ai » en amharique",
        "correctAnswer": "አዎ፣ አለኝ",
        "explain": "\"አዎ\" = yes, \"አለኝ\" = I have.",
        "explainFr": "« አዎ » = oui, « አለኝ » = j'ai."
      },
      {
        "id": "am-k3b4-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ሰሌዳውን ያጥፉ፣ ልጄ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ሰሌዳውን ያጥፉ፣ ልጄ። »",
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
          "line": "ሰሌዳውን ያጥፉ፣ ልጄ።"
        }
      },
      {
        "id": "am-k3b4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Yes, I have (one)\" in Amharic?",
        "questionFr": "Comment dit-on « Oui, j'en ai » en amharique ?",
        "correctAnswer": "አዎ፣ አለኝ",
        "options": [
          "እረፍት",
          "ያውሱኝ",
          "እርሳስ አለዎት?",
          "አዎ፣ አለኝ"
        ],
        "explain": "\"አዎ\" = yes, \"አለኝ\" = I have.",
        "explainFr": "« አዎ » = oui, « አለኝ » = j'ai."
      },
      {
        "id": "am-k3b4-q19",
        "type": "type-answer",
        "question": "Type \"Do you have a pencil? (polite)\" in Amharic",
        "questionFr": "Écris « Avez-vous un crayon ? » en amharique",
        "correctAnswer": "እርሳስ አለዎት",
        "explain": "\"አለዎት\" = you have (polite).",
        "explainFr": "« አለዎት » = vous avez."
      },
      {
        "id": "am-k3b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Rest, break\" in Amharic?",
        "questionFr": "Comment dit-on « Repos, récréation » en amharique ?",
        "correctAnswer": "እረፍት",
        "options": [
          "ያውሱኝ",
          "የለኝም",
          "እረፍት",
          "አዎ፣ አለኝ"
        ],
        "explain": "\"እረፍት\" = Rest, break.",
        "explainFr": "« እረፍት » = Repos, récréation."
      }
    ]
  },
  {
    "id": "am-k3b-5",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the classroom chest",
    "titleFr": "Révision : le coffre de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3b5-q1",
        "type": "type-answer",
        "question": "Type \"I know\" in Amharic",
        "questionFr": "Écris « Je sais » en amharique",
        "correctAnswer": "አውቃለሁ",
        "explain": "\"አውቃለሁ\" = I know.",
        "explainFr": "« አውቃለሁ » = Je sais."
      },
      {
        "id": "am-k3b5-q2",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "አውቃለሁ",
        "options": [
          "አውቃለሁ",
          "አላውቅም",
          "አልገባኝም",
          "እንደገና ይናገሩ"
        ]
      },
      {
        "id": "am-k3b5-q3",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Amharic",
        "questionFr": "Écris « Taisez-vous » en amharique",
        "correctAnswer": "ዝም በሉ",
        "explain": "\"ዝም\" = silent, \"በሉ\" = say, do (all of you).",
        "explainFr": "« ዝም » = silencieux, « በሉ » = dites, faites (vous tous)."
      },
      {
        "id": "am-k3b5-q4",
        "type": "multiple-choice",
        "question": "What does \"ገባኝ\" mean?",
        "questionFr": "Que veut dire « ገባኝ » ?",
        "correctAnswer": "I understand, I get it",
        "options": [
          "Question",
          "I don't know",
          "I understand, I get it",
          "I don't understand"
        ],
        "correctAnswerFr": "J'ai compris",
        "optionsFr": [
          "Question",
          "Je ne sais pas",
          "J'ai compris",
          "Je ne comprends pas"
        ],
        "explain": "\"ገባኝ\" = I understand, I get it.",
        "explainFr": "« ገባኝ » = J'ai compris."
      },
      {
        "id": "am-k3b5-q5",
        "type": "multiple-choice",
        "question": "What does \"መጻፍ\" mean?",
        "questionFr": "Que veut dire « መጻፍ » ?",
        "correctAnswer": "To write",
        "options": [
          "Exercise book",
          "To write",
          "Letter, the alphabet",
          "To read"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Cahier",
          "Écrire",
          "Lettre, l'alphabet",
          "Lire"
        ],
        "explain": "\"መጻፍ\" = To write.",
        "explainFr": "« መጻፍ » = Écrire."
      },
      {
        "id": "am-k3b5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Rest, break\" in Amharic?",
        "questionFr": "Comment dit-on « Repos, récréation » en amharique ?",
        "correctAnswer": "እረፍት",
        "options": [
          "ያውሱኝ",
          "የለኝም",
          "እረፍት",
          "አዎ፣ አለኝ"
        ],
        "explain": "\"እረፍት\" = Rest, break.",
        "explainFr": "« እረፍት » = Repos, récréation."
      },
      {
        "id": "am-k3b5-q7",
        "type": "type-answer",
        "question": "Type \"To read\" in Amharic",
        "questionFr": "Écris « Lire » en amharique",
        "correctAnswer": "ማንበብ",
        "explain": "\"ማንበብ\" = To read.",
        "explainFr": "« ማንበብ » = Lire."
      },
      {
        "id": "am-k3b5-q8",
        "type": "multiple-choice",
        "question": "The teacher says \"መጽሐፉን ያንብቡ።\" What must you do?",
        "questionFr": "L'enseignant dit « መጽሐፉን ያንብቡ። » Que dois-tu faire ?",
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
        "explain": "\"ያንብቡ\" = read (polite); \"መጽሐፉን\" = the book.",
        "explainFr": "« ያንብቡ » = lisez ; « መጽሐፉን » = le livre."
      },
      {
        "id": "am-k3b5-q9",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "አልገባኝም"
      },
      {
        "id": "am-k3b5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"To learn\" in Amharic?",
        "questionFr": "Comment dit-on « Apprendre » en amharique ?",
        "correctAnswer": "መማር",
        "options": [
          "ደብተር",
          "ማንበብ",
          "መማር",
          "ፊደል"
        ],
        "explain": "\"መማር\" = To learn.",
        "explainFr": "« መማር » = Apprendre."
      },
      {
        "id": "am-k3b5-q11",
        "type": "type-answer",
        "question": "Type \"Do you have a pencil? (polite)\" in Amharic",
        "questionFr": "Écris « Avez-vous un crayon ? » en amharique",
        "correctAnswer": "እርሳስ አለዎት",
        "explain": "\"አለዎት\" = you have (polite).",
        "explainFr": "« አለዎት » = vous avez."
      },
      {
        "id": "am-k3b5-q12",
        "type": "type-answer",
        "question": "Type \"Stand up (all of you)\" in Amharic",
        "questionFr": "Écris « Levez-vous » en amharique",
        "correctAnswer": "ተነሱ",
        "explain": "\"ተነሱ\" = Stand up (all of you).",
        "explainFr": "« ተነሱ » = Levez-vous."
      },
      {
        "id": "am-k3b5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Prêtez-moi » en amharique ?",
        "correctAnswer": "ያውሱኝ",
        "options": [
          "እረፍት",
          "አዎ፣ አለኝ",
          "የለኝም",
          "ያውሱኝ"
        ],
        "explain": "\"ያውሱኝ\" = Lend me (polite).",
        "explainFr": "« ያውሱኝ » = Prêtez-moi."
      },
      {
        "id": "am-k3b5-q14",
        "type": "type-answer",
        "question": "Type \"I don't understand\" in Amharic",
        "questionFr": "Écris « Je ne comprends pas » en amharique",
        "correctAnswer": "አልገባኝም",
        "explain": "\"ገባኝ\" = it entered me: I understand. \"አልገባኝም\" = it did not enter me.",
        "explainFr": "« ገባኝ » = c'est entré en moi : je comprends. « አልገባኝም » = ce n'est pas entré."
      },
      {
        "id": "am-k3b5-q15",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"ዝም በሉ!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « ዝም በሉ ! » Que veut-il ?",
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
        "id": "am-k3b5-q16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"የእረፍት ሰዓት ነው! ቦርሳዎን ይያዙ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « የእረፍት ሰዓት ነው! ቦርሳዎን ይያዙ። »",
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
        "explainFr": "C'est la récréation : prends ton sac.",
        "act": {
          "scene": "school",
          "line": "የእረፍት ሰዓት ነው! ቦርሳዎን ይያዙ።"
        }
      },
      {
        "id": "am-k3b5-q17",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ተቀመጡ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ተቀመጡ። »",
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
          "line": "ተቀመጡ።",
          "start": {
            "seated": false
          }
        }
      },
      {
        "id": "am-k3b5-q18",
        "type": "multiple-choice",
        "question": "What does \"ተማሪዎች\" mean?",
        "questionFr": "Que veut dire « ተማሪዎች » ?",
        "correctAnswer": "Students",
        "options": [
          "Sit down (all of you)",
          "Slowly (polite)",
          "Students",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Élèves",
        "optionsFr": [
          "Asseyez-vous",
          "Doucement",
          "Élèves",
          "Levez-vous"
        ],
        "explain": "\"-ዎች\" makes the plural: ተማሪ, ተማሪዎች.",
        "explainFr": "« -ዎች » fait le pluriel : ተማሪ, ተማሪዎች."
      },
      {
        "id": "am-k3b5-q19",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"መጽሐፍዎን ይክፈቱና ያንብቡ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « መጽሐፍዎን ይክፈቱና ያንብቡ። »",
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
          "line": "መጽሐፍዎን ይክፈቱና ያንብቡ።"
        }
      },
      {
        "id": "am-k3b5-q20",
        "type": "multiple-choice",
        "question": "What does \"አዎ፣ አለኝ\" mean?",
        "questionFr": "Que veut dire « አዎ፣ አለኝ » ?",
        "correctAnswer": "Yes, I have (one)",
        "options": [
          "Rest, break",
          "I don't have (one)",
          "Yes, I have (one)",
          "Do you have a pencil? (polite)"
        ],
        "correctAnswerFr": "Oui, j'en ai",
        "optionsFr": [
          "Repos, récréation",
          "Je n'en ai pas",
          "Oui, j'en ai",
          "Avez-vous un crayon ?"
        ],
        "explain": "\"አዎ\" = yes, \"አለኝ\" = I have.",
        "explainFr": "« አዎ » = oui, « አለኝ » = j'ai."
      }
    ]
  },
  {
    "id": "am-k3b-6",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A school day",
    "titleFr": "Une journée d'école",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3b6-q1",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"አዳምጡ! ተነሱ!\"",
        "questionFr": "Fais ce que dit l'enseignant : « አዳምጡ! ተነሱ! »",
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
          "line": "አዳምጡ! ተነሱ!"
        }
      },
      {
        "id": "am-k3b6-q2",
        "type": "type-answer",
        "question": "Type \"Listen (all of you)\" in Amharic",
        "questionFr": "Écris « Écoutez » en amharique",
        "correctAnswer": "አዳምጡ",
        "explain": "To the whole class: \"አዳምጡ\". To one person, politely: \"ያዳምጡ\".",
        "explainFr": "À toute la classe : « አዳምጡ ». À une personne, poliment : « ያዳምጡ »."
      },
      {
        "id": "am-k3b6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Lend me (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Prêtez-moi » en amharique ?",
        "correctAnswer": "ያውሱኝ",
        "options": [
          "እረፍት",
          "አዎ፣ አለኝ",
          "የለኝም",
          "ያውሱኝ"
        ],
        "explain": "\"ያውሱኝ\" = Lend me (polite).",
        "explainFr": "« ያውሱኝ » = Prêtez-moi."
      },
      {
        "id": "am-k3b6-q4",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ተቀመጡ። መጽሐፍዎን ይክፈቱ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ተቀመጡ። መጽሐፍዎን ይክፈቱ። »",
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
          "line": "ተቀመጡ። መጽሐፍዎን ይክፈቱ።"
        }
      },
      {
        "id": "am-k3b6-q5",
        "type": "multiple-choice",
        "question": "How do you say \"I understand, I get it\" in Amharic?",
        "questionFr": "Comment dit-on « J'ai compris » en amharique ?",
        "correctAnswer": "ገባኝ",
        "options": [
          "አልገባኝም",
          "እንደገና ይናገሩ",
          "ገባኝ",
          "ጥያቄ"
        ],
        "explain": "\"ገባኝ\" = I understand, I get it.",
        "explainFr": "« ገባኝ » = J'ai compris."
      },
      {
        "id": "am-k3b6-q6",
        "type": "multiple-choice",
        "question": "What does \"ጠረጴዛ\" mean?",
        "questionFr": "Que veut dire « ጠረጴዛ » ?",
        "correctAnswer": "Table, desk",
        "options": [
          "Lend me (polite)",
          "Yes, I have (one)",
          "Table, desk",
          "I don't have (one)"
        ],
        "correctAnswerFr": "Table, bureau",
        "optionsFr": [
          "Prêtez-moi",
          "Oui, j'en ai",
          "Table, bureau",
          "Je n'en ai pas"
        ],
        "explain": "\"ጠረጴዛ\" = Table, desk.",
        "explainFr": "« ጠረጴዛ » = Table, bureau."
      },
      {
        "id": "am-k3b6-q7",
        "type": "multiple-choice",
        "question": "Meron has no pencil. What does she ask you?",
        "questionFr": "Meron n'a pas de crayon. Que te demande-t-elle ?",
        "correctAnswer": "እርሳስ ያውሱኝ",
        "options": [
          "እርሳስ ያውሱኝ",
          "ዝም በሉ",
          "ጎበዝ",
          "አላውቅም"
        ]
      },
      {
        "id": "am-k3b6-q8",
        "type": "type-answer",
        "question": "Type \"I know\" in Amharic",
        "questionFr": "Écris « Je sais » en amharique",
        "correctAnswer": "አውቃለሁ",
        "explain": "\"አውቃለሁ\" = I know.",
        "explainFr": "« አውቃለሁ » = Je sais."
      },
      {
        "id": "am-k3b6-q9",
        "type": "multiple-choice",
        "question": "What does \"ጥያቄ\" mean?",
        "questionFr": "Que veut dire « ጥያቄ » ?",
        "correctAnswer": "Question",
        "options": [
          "Question",
          "I know",
          "I don't know",
          "I don't understand"
        ],
        "correctAnswerFr": "Question",
        "optionsFr": [
          "Question",
          "Je sais",
          "Je ne sais pas",
          "Je ne comprends pas"
        ],
        "explain": "\"ጥያቄ\" = Question.",
        "explainFr": "« ጥያቄ » = Question."
      },
      {
        "id": "am-k3b6-q10",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ስምዎን በሰሌዳው ላይ ይጻፉ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ስምዎን በሰሌዳው ላይ ይጻፉ። »",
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
          "line": "ስምዎን በሰሌዳው ላይ ይጻፉ።",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "am-k3b6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Exercise book\" in Amharic?",
        "questionFr": "Comment dit-on « Cahier » en amharique ?",
        "correctAnswer": "ደብተር",
        "options": [
          "እርሳስ",
          "ደብተር",
          "መማር",
          "ፊደል"
        ],
        "explain": "\"ደብተር\" = Exercise book.",
        "explainFr": "« ደብተር » = Cahier."
      },
      {
        "id": "am-k3b6-q12",
        "type": "multiple-choice",
        "question": "What does \"አውቃለሁ\" mean?",
        "questionFr": "Que veut dire « አውቃለሁ » ?",
        "correctAnswer": "I know",
        "options": [
          "I know",
          "I don't understand",
          "Question",
          "I understand, I get it"
        ],
        "correctAnswerFr": "Je sais",
        "optionsFr": [
          "Je sais",
          "Je ne comprends pas",
          "Question",
          "J'ai compris"
        ],
        "explain": "\"አውቃለሁ\" = I know.",
        "explainFr": "« አውቃለሁ » = Je sais."
      },
      {
        "id": "am-k3b6-q13",
        "type": "multiple-choice",
        "question": "The teacher: \"ጎበዝ!\" You answer:",
        "questionFr": "L'enseignant : « ጎበዝ ! » Tu réponds :",
        "correctAnswer": "አመሰግናለሁ",
        "options": [
          "አመሰግናለሁ",
          "ጎበዝ",
          "ይቅርታ",
          "የለኝም"
        ]
      },
      {
        "id": "am-k3b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Be quiet (all of you)\" in Amharic?",
        "questionFr": "Comment dit-on « Taisez-vous » en amharique ?",
        "correctAnswer": "ዝም በሉ",
        "options": [
          "አዳምጡ",
          "ተማሪዎች",
          "ዝም በሉ",
          "ተነሱ"
        ],
        "explain": "\"ዝም\" = silent, \"በሉ\" = say, do (all of you).",
        "explainFr": "« ዝም » = silencieux, « በሉ » = dites, faites (vous tous)."
      },
      {
        "id": "am-k3b6-q15",
        "type": "multiple-choice",
        "question": "What does \"ገባኝ\" mean?",
        "questionFr": "Que veut dire « ገባኝ » ?",
        "correctAnswer": "I understand, I get it",
        "options": [
          "Question",
          "I don't know",
          "I understand, I get it",
          "I don't understand"
        ],
        "correctAnswerFr": "J'ai compris",
        "optionsFr": [
          "Question",
          "Je ne sais pas",
          "J'ai compris",
          "Je ne comprends pas"
        ],
        "explain": "\"ገባኝ\" = I understand, I get it.",
        "explainFr": "« ገባኝ » = J'ai compris."
      },
      {
        "id": "am-k3b6-q16",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"የእረፍት ሰዓት ነው! ቦርሳዎን ይያዙ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « የእረፍት ሰዓት ነው! ቦርሳዎን ይያዙ። »",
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
          "line": "የእረፍት ሰዓት ነው! ቦርሳዎን ይያዙ።"
        }
      },
      {
        "id": "am-k3b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Rest, break\" in Amharic?",
        "questionFr": "Comment dit-on « Repos, récréation » en amharique ?",
        "correctAnswer": "እረፍት",
        "options": [
          "ያውሱኝ",
          "የለኝም",
          "እረፍት",
          "አዎ፣ አለኝ"
        ],
        "explain": "\"እረፍት\" = Rest, break.",
        "explainFr": "« እረፍት » = Repos, récréation."
      },
      {
        "id": "am-k3b6-q18",
        "type": "multiple-choice",
        "question": "The class is noisy. The teacher says \"ዝም በሉ!\" What does he want?",
        "questionFr": "La classe est bruyante. L'enseignant dit « ዝም በሉ ! » Que veut-il ?",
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
        "id": "am-k3b6-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Sit down (all of you)\" in Amharic?",
        "questionFr": "Comment dit-on « Asseyez-vous » en amharique ?",
        "correctAnswer": "ተቀመጡ",
        "options": [
          "ተቀመጡ",
          "ተማሪዎች",
          "ዝም በሉ",
          "ተነሱ"
        ],
        "explain": "\"ተቀመጡ\" = Sit down (all of you).",
        "explainFr": "« ተቀመጡ » = Asseyez-vous."
      },
      {
        "id": "am-k3b6-q20",
        "type": "multiple-choice",
        "question": "What does \"መጻፍ\" mean?",
        "questionFr": "Que veut dire « መጻፍ » ?",
        "correctAnswer": "To write",
        "options": [
          "Exercise book",
          "To write",
          "Letter, the alphabet",
          "To read"
        ],
        "correctAnswerFr": "Écrire",
        "optionsFr": [
          "Cahier",
          "Écrire",
          "Lettre, l'alphabet",
          "Lire"
        ],
        "explain": "\"መጻፍ\" = To write.",
        "explainFr": "« መጻፍ » = Écrire."
      }
    ]
  },
  {
    "id": "am-k3b-7",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The classroom test",
    "titleFr": "L'épreuve de la classe",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3b7-q1",
        "type": "multiple-choice",
        "question": "The classroom test. The teacher asks a word you do not know. Best answer?",
        "questionFr": "L'épreuve de la classe. L'enseignant demande un mot que tu ne connais pas. Meilleure réponse ?",
        "correctAnswer": "አላውቅም፣ እንደገና ይናገሩ",
        "options": [
          "አላውቅም፣ እንደገና ይናገሩ",
          "ጎበዝ",
          "ዝም በሉ",
          "መልካም ልደት"
        ],
        "talk": {
          "who": "elder",
          "line": "ይህ ቃል ምን ማለት ነው?"
        }
      },
      {
        "id": "am-k3b7-m1",
        "type": "type-answer",
        "question": "Tell the teacher you do not understand.",
        "questionFr": "Dis à l'enseignant que tu ne comprends pas.",
        "correctAnswer": "አልገባኝም"
      },
      {
        "id": "am-k3b7-m2",
        "type": "type-answer",
        "question": "Type \"Be quiet (all of you)\" in Amharic",
        "questionFr": "Écris « Taisez-vous » en amharique",
        "correctAnswer": "ዝም በሉ",
        "explain": "\"ዝም\" = silent, \"በሉ\" = say, do (all of you).",
        "explainFr": "« ዝም » = silencieux, « በሉ » = dites, faites (vous tous)."
      },
      {
        "id": "am-k3b7-m3",
        "type": "multiple-choice",
        "question": "What does \"እርሳስ አለዎት?\" mean?",
        "questionFr": "Que veut dire « እርሳስ አለዎት? » ?",
        "correctAnswer": "Do you have a pencil? (polite)",
        "options": [
          "Do you have a pencil? (polite)",
          "Yes, I have (one)",
          "Table, desk",
          "I don't have (one)"
        ],
        "correctAnswerFr": "Avez-vous un crayon ?",
        "optionsFr": [
          "Avez-vous un crayon ?",
          "Oui, j'en ai",
          "Table, bureau",
          "Je n'en ai pas"
        ],
        "explain": "\"አለዎት\" = you have (polite).",
        "explainFr": "« አለዎት » = vous avez."
      },
      {
        "id": "am-k3b7-m4",
        "type": "multiple-choice",
        "question": "What does \"ተነሱ\" mean?",
        "questionFr": "Que veut dire « ተነሱ » ?",
        "correctAnswer": "Stand up (all of you)",
        "options": [
          "Slowly (polite)",
          "Be quiet (all of you)",
          "Students",
          "Stand up (all of you)"
        ],
        "correctAnswerFr": "Levez-vous",
        "optionsFr": [
          "Doucement",
          "Taisez-vous",
          "Élèves",
          "Levez-vous"
        ],
        "explain": "\"ተነሱ\" = Stand up (all of you).",
        "explainFr": "« ተነሱ » = Levez-vous."
      },
      {
        "id": "am-k3b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Slowly (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Doucement » en amharique ?",
        "correctAnswer": "ቀስ ብለው",
        "options": [
          "ተቀመጡ",
          "ዝም በሉ",
          "ተነሱ",
          "ቀስ ብለው"
        ],
        "explain": "\"ቀስ ብለው\" = Slowly (polite).",
        "explainFr": "« ቀስ ብለው » = Doucement."
      },
      {
        "id": "am-k3b7-m6",
        "type": "multiple-choice",
        "question": "You have no pencil. What do you answer?",
        "questionFr": "Tu n'as pas de crayon. Que réponds-tu ?",
        "correctAnswer": "የለኝም",
        "options": [
          "የለኝም",
          "አዎ፣ አለኝ",
          "አውቃለሁ",
          "ጎበዝ"
        ]
      },
      {
        "id": "am-k3b7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Students\" in Amharic?",
        "questionFr": "Comment dit-on « Élèves » en amharique ?",
        "correctAnswer": "ተማሪዎች",
        "options": [
          "አዳምጡ",
          "ተማሪዎች",
          "ተቀመጡ",
          "ተነሱ"
        ],
        "explain": "\"-ዎች\" makes the plural: ተማሪ, ተማሪዎች.",
        "explainFr": "« -ዎች » fait le pluriel : ተማሪ, ተማሪዎች."
      },
      {
        "id": "am-k3b7-m8",
        "type": "multiple-choice",
        "question": "The teacher asks a hard question. You have no idea. What do you say?",
        "questionFr": "L'enseignant pose une question difficile. Tu n'en sais rien. Que dis-tu ?",
        "correctAnswer": "አላውቅም",
        "options": [
          "አላውቅም",
          "አውቃለሁ",
          "ጎበዝ",
          "አመሰግናለሁ"
        ]
      },
      {
        "id": "am-k3b7-m9",
        "type": "type-answer",
        "question": "Type \"To learn\" in Amharic",
        "questionFr": "Écris « Apprendre » en amharique",
        "correctAnswer": "መማር",
        "explain": "\"መማር\" = To learn.",
        "explainFr": "« መማር » = Apprendre."
      },
      {
        "id": "am-k3b7-m10",
        "type": "multiple-choice",
        "question": "What does \"የለኝም\" mean?",
        "questionFr": "Que veut dire « የለኝም » ?",
        "correctAnswer": "I don't have (one)",
        "options": [
          "I don't have (one)",
          "Lend me (polite)",
          "Rest, break",
          "Yes, I have (one)"
        ],
        "correctAnswerFr": "Je n'en ai pas",
        "optionsFr": [
          "Je n'en ai pas",
          "Prêtez-moi",
          "Repos, récréation",
          "Oui, j'en ai"
        ],
        "explain": "\"የለኝም\" = I don't have (one).",
        "explainFr": "« የለኝም » = Je n'en ai pas."
      },
      {
        "id": "am-k3b7-m11",
        "type": "type-answer",
        "question": "Type \"Do you have a pencil? (polite)\" in Amharic",
        "questionFr": "Écris « Avez-vous un crayon ? » en amharique",
        "correctAnswer": "እርሳስ አለዎት",
        "explain": "\"አለዎት\" = you have (polite).",
        "explainFr": "« አለዎት » = vous avez."
      },
      {
        "id": "am-k3b7-m12",
        "type": "multiple-choice",
        "question": "What does \"ጥያቄ\" mean?",
        "questionFr": "Que veut dire « ጥያቄ » ?",
        "correctAnswer": "Question",
        "options": [
          "Question",
          "I know",
          "I don't know",
          "I don't understand"
        ],
        "correctAnswerFr": "Question",
        "optionsFr": [
          "Question",
          "Je sais",
          "Je ne sais pas",
          "Je ne comprends pas"
        ],
        "explain": "\"ጥያቄ\" = Question.",
        "explainFr": "« ጥያቄ » = Question."
      },
      {
        "id": "am-k3b7-m13",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"አዳምጡ! ተነሱ!\"",
        "questionFr": "Fais ce que dit l'enseignant : « አዳምጡ! ተነሱ! »",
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
          "line": "አዳምጡ! ተነሱ!"
        }
      },
      {
        "id": "am-k3b7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Exercise book\" in Amharic?",
        "questionFr": "Comment dit-on « Cahier » en amharique ?",
        "correctAnswer": "ደብተር",
        "options": [
          "እርሳስ",
          "ደብተር",
          "መማር",
          "ፊደል"
        ],
        "explain": "\"ደብተር\" = Exercise book.",
        "explainFr": "« ደብተር » = Cahier."
      },
      {
        "id": "am-k3b7-m15",
        "type": "multiple-choice",
        "question": "Do what the teacher says: \"ስምዎን በሰሌዳው ላይ ይጻፉ።\"",
        "questionFr": "Fais ce que dit l'enseignant : « ስምዎን በሰሌዳው ላይ ይጻፉ። »",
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
          "line": "ስምዎን በሰሌዳው ላይ ይጻፉ።",
          "start": {
            "board": "clean"
          }
        }
      },
      {
        "id": "am-k3b7-m16",
        "type": "type-answer",
        "question": "Type \"To write\" in Amharic",
        "questionFr": "Écris « Écrire » en amharique",
        "correctAnswer": "መጻፍ",
        "explain": "\"መጻፍ\" = To write.",
        "explainFr": "« መጻፍ » = Écrire."
      },
      {
        "id": "am-k3b7-m17",
        "type": "type-answer",
        "question": "Type \"To read\" in Amharic",
        "questionFr": "Écris « Lire » en amharique",
        "correctAnswer": "ማንበብ",
        "explain": "\"ማንበብ\" = To read.",
        "explainFr": "« ማንበብ » = Lire."
      },
      {
        "id": "am-k3b7-m18",
        "type": "multiple-choice",
        "question": "Now you know the answer. What do you say?",
        "questionFr": "Maintenant tu connais la réponse. Que dis-tu ?",
        "correctAnswer": "አውቃለሁ",
        "options": [
          "አውቃለሁ",
          "አላውቅም",
          "አልገባኝም",
          "እንደገና ይናገሩ"
        ]
      },
      {
        "id": "am-k3b7-q20",
        "type": "multiple-choice",
        "question": "The teacher smiles: \"በደንብ ተማሩ!\" What does he say?",
        "questionFr": "L'enseignant sourit : « በደንብ ተማሩ ! » Que dit-il ?",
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
        "explain": "\"በደንብ\" = well, \"ተማሩ\" = you learned (polite).",
        "explainFr": "« በደንብ » = bien, « ተማሩ » = vous avez appris.",
        "talk": {
          "who": "elder",
          "line": "በደንብ ተማሩ!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "am-k3c-1",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "አስራ አንድ: numbers 8-15",
    "titleFr": "አስራ አንድ : les nombres 8-15",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3c1-q1",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Amharic?",
        "questionFr": "Comment se forme « onze » en amharique ?",
        "correctAnswer": "Ten and one",
        "options": [
          "Ten and one",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix et un",
        "optionsFr": [
          "Dix et un",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "am-k3c1-q2",
        "type": "multiple-choice",
        "question": "What does \"አስራ አንድ\" mean?",
        "questionFr": "Que veut dire « አስራ አንድ » ?",
        "correctAnswer": "Eleven",
        "options": [
          "Thirteen",
          "Fifteen",
          "Fourteen",
          "Eleven"
        ],
        "correctAnswerFr": "Onze",
        "optionsFr": [
          "Treize",
          "Quinze",
          "Quatorze",
          "Onze"
        ],
        "explain": "\"አስራ\" = ten-and: አስራ አንድ = ten and one.",
        "explainFr": "« አስራ » = dix-et : አስራ አንድ = dix et un."
      },
      {
        "id": "am-k3c1-q3",
        "type": "multiple-choice",
        "question": "What does \"አስራ ሁለት\" mean?",
        "questionFr": "Que veut dire « አስራ ሁለት » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Fifteen",
          "Fourteen",
          "Nine",
          "Twelve"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Quinze",
          "Quatorze",
          "Neuf",
          "Douze"
        ],
        "explain": "\"አስራ ሁለት\" = Twelve.",
        "explainFr": "« አስራ ሁለት » = Douze."
      },
      {
        "id": "am-k3c1-q4",
        "type": "multiple-choice",
        "question": "What does \"አስራ ሦስት\" mean?",
        "questionFr": "Que veut dire « አስራ ሦስት » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Eleven",
          "Thirteen",
          "Nine",
          "Fifteen"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Onze",
          "Treize",
          "Neuf",
          "Quinze"
        ],
        "explain": "\"አስራ ሦስት\" = Thirteen.",
        "explainFr": "« አስራ ሦስት » = Treize."
      },
      {
        "id": "am-k3c1-q5",
        "type": "multiple-choice",
        "question": "Meron asks: \"ስምንት ሙዝ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « ስምንት ሙዝ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"ስምንት\" = eight.",
        "explainFr": "« ስምንት » = huit.",
        "act": {
          "scene": "food",
          "line": "ስምንት ሙዝ ይስጡኝ።",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3c1-q6",
        "type": "multiple-choice",
        "question": "What does \"አስራ አራት\" mean?",
        "questionFr": "Que veut dire « አስራ አራት » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Fifteen",
          "Twelve",
          "Fourteen",
          "Eight"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Quinze",
          "Douze",
          "Quatorze",
          "Huit"
        ],
        "explain": "\"አስራ አራት\" = Fourteen.",
        "explainFr": "« አስራ አራት » = Quatorze."
      },
      {
        "id": "am-k3c1-q7",
        "type": "multiple-choice",
        "question": "What does \"አስራ አምስት\" mean?",
        "questionFr": "Que veut dire « አስራ አምስት » ?",
        "correctAnswer": "Fifteen",
        "options": [
          "Eight",
          "Fifteen",
          "Thirteen",
          "Nine"
        ],
        "correctAnswerFr": "Quinze",
        "optionsFr": [
          "Huit",
          "Quinze",
          "Treize",
          "Neuf"
        ],
        "explain": "\"አስራ አምስት\" = Fifteen.",
        "explainFr": "« አስራ አምስት » = Quinze."
      },
      {
        "id": "am-k3c1-q8",
        "type": "multiple-choice",
        "question": "What does \"ስምንት\" mean?",
        "questionFr": "Que veut dire « ስምንት » ?",
        "correctAnswer": "Eight",
        "options": [
          "Twelve",
          "Eight",
          "Fourteen",
          "Eleven"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Douze",
          "Huit",
          "Quatorze",
          "Onze"
        ],
        "explain": "\"ስምንት\" = Eight.",
        "explainFr": "« ስምንት » = Huit."
      },
      {
        "id": "am-k3c1-q9",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks: \"ዘጠኝ ሙዝ።\" Give the right number.",
        "questionFr": "Gash Tesfaye demande : « ዘጠኝ ሙዝ። » Donne le bon nombre.",
        "correctAnswer": "9",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"ዘጠኝ\" = nine.",
        "explainFr": "« ዘጠኝ » = neuf.",
        "act": {
          "scene": "food",
          "line": "ዘጠኝ ሙዝ።",
          "npc": "elder",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3c1-q10",
        "type": "multiple-choice",
        "question": "What does \"ዘጠኝ\" mean?",
        "questionFr": "Que veut dire « ዘጠኝ » ?",
        "correctAnswer": "Nine",
        "options": [
          "Eight",
          "Nine",
          "Twelve",
          "Fourteen"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Huit",
          "Neuf",
          "Douze",
          "Quatorze"
        ],
        "explain": "\"ዘጠኝ\" = Nine.",
        "explainFr": "« ዘጠኝ » = Neuf."
      },
      {
        "id": "am-k3c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Amharic?",
        "questionFr": "Comment dit-on « Treize » en amharique ?",
        "correctAnswer": "አስራ ሦስት",
        "options": [
          "አስራ ሁለት",
          "አስራ አንድ",
          "አስራ ሦስት",
          "አስራ አራት"
        ],
        "explain": "\"አስራ ሦስት\" = Thirteen.",
        "explainFr": "« አስራ ሦስት » = Treize."
      },
      {
        "id": "am-k3c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Nine\" in Amharic?",
        "questionFr": "Comment dit-on « Neuf » en amharique ?",
        "correctAnswer": "ዘጠኝ",
        "options": [
          "አስራ ሁለት",
          "ዘጠኝ",
          "አስራ አራት",
          "አስራ አንድ"
        ],
        "explain": "\"ዘጠኝ\" = Nine.",
        "explainFr": "« ዘጠኝ » = Neuf."
      },
      {
        "id": "am-k3c1-q13",
        "type": "multiple-choice",
        "question": "What is \"አስራ ሁለት\"?",
        "questionFr": "Que vaut « አስራ ሁለት » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "am-k3c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Fourteen\" in Amharic?",
        "questionFr": "Comment dit-on « Quatorze » en amharique ?",
        "correctAnswer": "አስራ አራት",
        "options": [
          "ስምንት",
          "አስራ አንድ",
          "አስራ አራት",
          "ዘጠኝ"
        ],
        "explain": "\"አስራ አራት\" = Fourteen.",
        "explainFr": "« አስራ አራት » = Quatorze."
      },
      {
        "id": "am-k3c1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Eight\" in Amharic?",
        "questionFr": "Comment dit-on « Huit » en amharique ?",
        "correctAnswer": "ስምንት",
        "options": [
          "አስራ አንድ",
          "አስራ አራት",
          "ስምንት",
          "ዘጠኝ"
        ],
        "explain": "\"ስምንት\" = Eight.",
        "explainFr": "« ስምንት » = Huit."
      },
      {
        "id": "am-k3c1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Eleven\" in Amharic?",
        "questionFr": "Comment dit-on « Onze » en amharique ?",
        "correctAnswer": "አስራ አንድ",
        "options": [
          "አስራ አራት",
          "ስምንት",
          "አስራ አንድ",
          "አስራ ሁለት"
        ],
        "explain": "\"አስራ\" = ten-and: አስራ አንድ = ten and one.",
        "explainFr": "« አስራ » = dix-et : አስራ አንድ = dix et un."
      },
      {
        "id": "am-k3c1-q17",
        "type": "multiple-choice",
        "question": "Meron asks: \"አስር ሳህን ያምጡ።\" Give the right number.",
        "questionFr": "Meron demande : « አስር ሳህን ያምጡ። » Donne le bon nombre.",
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
          "line": "አስር ሳህን ያምጡ።",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "am-k3c1-q18",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Amharic",
        "questionFr": "Écris « Onze » en amharique",
        "correctAnswer": "አስራ አንድ",
        "explain": "\"አስራ\" = ten-and: አስራ አንድ = ten and one.",
        "explainFr": "« አስራ » = dix-et : አስራ አንድ = dix et un."
      },
      {
        "id": "am-k3c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Amharic?",
        "questionFr": "Comment dit-on « Quinze » en amharique ?",
        "correctAnswer": "አስራ አምስት",
        "options": [
          "አስራ ሦስት",
          "አስራ ሁለት",
          "አስራ አምስት",
          "አስራ አንድ"
        ],
        "explain": "\"አስራ አምስት\" = Fifteen.",
        "explainFr": "« አስራ አምስት » = Quinze."
      },
      {
        "id": "am-k3c1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Twelve\" in Amharic?",
        "questionFr": "Comment dit-on « Douze » en amharique ?",
        "correctAnswer": "አስራ ሁለት",
        "options": [
          "ስምንት",
          "አስራ ሦስት",
          "አስራ ሁለት",
          "አስራ አንድ"
        ],
        "explain": "\"አስራ ሁለት\" = Twelve.",
        "explainFr": "« አስራ ሁለት » = Douze."
      }
    ]
  },
  {
    "id": "am-k3c-2",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "ሃያ: numbers to twenty",
    "titleFr": "ሃያ : les nombres jusqu'à vingt",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3c2-q1",
        "type": "multiple-choice",
        "question": "What does \"አስራ ስድስት\" mean?",
        "questionFr": "Que veut dire « አስራ ስድስት » ?",
        "correctAnswer": "Sixteen",
        "options": [
          "Sixteen",
          "Eighteen",
          "Nineteen",
          "Number"
        ],
        "correctAnswerFr": "Seize",
        "optionsFr": [
          "Seize",
          "Dix-huit",
          "Dix-neuf",
          "Nombre"
        ],
        "explain": "\"አስራ ስድስት\" = Sixteen.",
        "explainFr": "« አስራ ስድስት » = Seize."
      },
      {
        "id": "am-k3c2-q2",
        "type": "multiple-choice",
        "question": "Which number is \"ሃያ\"?",
        "questionFr": "Quel nombre est « ሃያ » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "am-k3c2-q3",
        "type": "multiple-choice",
        "question": "What does \"አስራ ሰባት\" mean?",
        "questionFr": "Que veut dire « አስራ ሰባት » ?",
        "correctAnswer": "Seventeen",
        "options": [
          "Sixteen",
          "Twenty",
          "Nineteen",
          "Seventeen"
        ],
        "correctAnswerFr": "Dix-sept",
        "optionsFr": [
          "Seize",
          "Vingt",
          "Dix-neuf",
          "Dix-sept"
        ],
        "explain": "\"አስራ ሰባት\" = Seventeen.",
        "explainFr": "« አስራ ሰባት » = Dix-sept."
      },
      {
        "id": "am-k3c2-q4",
        "type": "multiple-choice",
        "question": "What does \"አስራ ስምንት\" mean?",
        "questionFr": "Que veut dire « አስራ ስምንት » ?",
        "correctAnswer": "Eighteen",
        "options": [
          "Number",
          "Twenty",
          "Eighteen",
          "We, us"
        ],
        "correctAnswerFr": "Dix-huit",
        "optionsFr": [
          "Nombre",
          "Vingt",
          "Dix-huit",
          "Nous"
        ],
        "explain": "\"አስራ ስምንት\" = Eighteen.",
        "explainFr": "« አስራ ስምንት » = Dix-huit."
      },
      {
        "id": "am-k3c2-q5",
        "type": "multiple-choice",
        "question": "What does \"አስራ ዘጠኝ\" mean?",
        "questionFr": "Que veut dire « አስራ ዘጠኝ » ?",
        "correctAnswer": "Nineteen",
        "options": [
          "Seventeen",
          "Twenty",
          "Number",
          "Nineteen"
        ],
        "correctAnswerFr": "Dix-neuf",
        "optionsFr": [
          "Dix-sept",
          "Vingt",
          "Nombre",
          "Dix-neuf"
        ],
        "explain": "\"አስራ ዘጠኝ\" = Nineteen.",
        "explainFr": "« አስራ ዘጠኝ » = Dix-neuf."
      },
      {
        "id": "am-k3c2-q6",
        "type": "multiple-choice",
        "question": "Count on: አስራ አምስት, አስራ ስድስት, ...?",
        "questionFr": "Continue : አስራ አምስት, አስራ ስድስት, ... ?",
        "correctAnswer": "አስራ ሰባት",
        "options": [
          "አስራ ሰባት",
          "አስራ አራት",
          "ሃያ",
          "አስራ አንድ"
        ]
      },
      {
        "id": "am-k3c2-q7",
        "type": "multiple-choice",
        "question": "What does \"ሃያ\" mean?",
        "questionFr": "Que veut dire « ሃያ » ?",
        "correctAnswer": "Twenty",
        "options": [
          "Seventeen",
          "Nineteen",
          "We, us",
          "Twenty"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Dix-sept",
          "Dix-neuf",
          "Nous",
          "Vingt"
        ],
        "explain": "\"ሃያ\" = Twenty.",
        "explainFr": "« ሃያ » = Vingt."
      },
      {
        "id": "am-k3c2-q8",
        "type": "multiple-choice",
        "question": "What does \"እኛ\" mean?",
        "questionFr": "Que veut dire « እኛ » ?",
        "correctAnswer": "We, us",
        "options": [
          "Number",
          "Nineteen",
          "Eighteen",
          "We, us"
        ],
        "correctAnswerFr": "Nous",
        "optionsFr": [
          "Nombre",
          "Dix-neuf",
          "Dix-huit",
          "Nous"
        ],
        "explain": "\"እኛ\" = We, us.",
        "explainFr": "« እኛ » = Nous."
      },
      {
        "id": "am-k3c2-q9",
        "type": "multiple-choice",
        "question": "What does \"ቁጥር\" mean?",
        "questionFr": "Que veut dire « ቁጥር » ?",
        "correctAnswer": "Number",
        "options": [
          "We, us",
          "Nineteen",
          "Number",
          "Eighteen"
        ],
        "correctAnswerFr": "Nombre",
        "optionsFr": [
          "Nous",
          "Dix-neuf",
          "Nombre",
          "Dix-huit"
        ],
        "explain": "\"ቁጥር\" = Number.",
        "explainFr": "« ቁጥር » = Nombre."
      },
      {
        "id": "am-k3c2-q10",
        "type": "multiple-choice",
        "question": "Meron has 19 oranges. How does she say 19?",
        "questionFr": "Meron a 19 oranges. Comment dit-elle 19 ?",
        "correctAnswer": "አስራ ዘጠኝ",
        "options": [
          "አስራ ዘጠኝ",
          "አስራ ስምንት",
          "ዘጠኝ",
          "ሃያ"
        ]
      },
      {
        "id": "am-k3c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Amharic?",
        "questionFr": "Comment dit-on « Dix-huit » en amharique ?",
        "correctAnswer": "አስራ ስምንት",
        "options": [
          "አስራ ስምንት",
          "ቁጥር",
          "አስራ ስድስት",
          "አስራ ሰባት"
        ],
        "explain": "\"አስራ ስምንት\" = Eighteen.",
        "explainFr": "« አስራ ስምንት » = Dix-huit."
      },
      {
        "id": "am-k3c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"We, us\" in Amharic?",
        "questionFr": "Comment dit-on « Nous » en amharique ?",
        "correctAnswer": "እኛ",
        "options": [
          "ቁጥር",
          "ሃያ",
          "እኛ",
          "አስራ ዘጠኝ"
        ],
        "explain": "\"እኛ\" = We, us.",
        "explainFr": "« እኛ » = Nous."
      },
      {
        "id": "am-k3c2-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Sixteen\" in Amharic?",
        "questionFr": "Comment dit-on « Seize » en amharique ?",
        "correctAnswer": "አስራ ስድስት",
        "options": [
          "ሃያ",
          "አስራ ስድስት",
          "አስራ ሰባት",
          "እኛ"
        ],
        "explain": "\"አስራ ስድስት\" = Sixteen.",
        "explainFr": "« አስራ ስድስት » = Seize."
      },
      {
        "id": "am-k3c2-q14",
        "type": "multiple-choice",
        "question": "At the stall, Dawit pays \"ሃያ ብር\". How much is that?",
        "questionFr": "À l'étal, Dawit paie « ሃያ ብር ». C'est combien ?",
        "correctAnswer": "20 birr",
        "options": [
          "20 birr",
          "12 birr",
          "2 birr",
          "200 birr"
        ],
        "explain": "\"ብር\" = birr, the Ethiopian money; the number comes first: ሃያ ብር.",
        "explainFr": "« ብር » = le birr, la monnaie éthiopienne ; le nombre vient d'abord : ሃያ ብር."
      },
      {
        "id": "am-k3c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Amharic?",
        "questionFr": "Comment dit-on « Dix-sept » en amharique ?",
        "correctAnswer": "አስራ ሰባት",
        "options": [
          "አስራ ሰባት",
          "አስራ ዘጠኝ",
          "እኛ",
          "ሃያ"
        ],
        "explain": "\"አስራ ሰባት\" = Seventeen.",
        "explainFr": "« አስራ ሰባት » = Dix-sept."
      },
      {
        "id": "am-k3c2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Amharic?",
        "questionFr": "Comment dit-on « Vingt » en amharique ?",
        "correctAnswer": "ሃያ",
        "options": [
          "ሃያ",
          "አስራ ስምንት",
          "አስራ ስድስት",
          "አስራ ዘጠኝ"
        ],
        "explain": "\"ሃያ\" = Twenty.",
        "explainFr": "« ሃያ » = Vingt."
      },
      {
        "id": "am-k3c2-q17",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Amharic",
        "questionFr": "Écris « Seize » en amharique",
        "correctAnswer": "አስራ ስድስት",
        "explain": "\"አስራ ስድስት\" = Sixteen.",
        "explainFr": "« አስራ ስድስት » = Seize."
      },
      {
        "id": "am-k3c2-q18",
        "type": "multiple-choice",
        "question": "\"እኛ ሃያ ነን።\" How many are you?",
        "questionFr": "« እኛ ሃያ ነን። » Combien êtes-vous ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "10",
          "2"
        ],
        "explain": "\"እኛ\" = we, \"… ነን\" = we are ….",
        "explainFr": "« እኛ » = nous, « … ነን » = nous sommes …."
      },
      {
        "id": "am-k3c2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Number\" in Amharic?",
        "questionFr": "Comment dit-on « Nombre » en amharique ?",
        "correctAnswer": "ቁጥር",
        "options": [
          "ቁጥር",
          "አስራ ስድስት",
          "አስራ ስምንት",
          "ሃያ"
        ],
        "explain": "\"ቁጥር\" = Number.",
        "explainFr": "« ቁጥር » = Nombre."
      },
      {
        "id": "am-k3c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Amharic?",
        "questionFr": "Comment dit-on « Dix-neuf » en amharique ?",
        "correctAnswer": "አስራ ዘጠኝ",
        "options": [
          "ቁጥር",
          "ሃያ",
          "አስራ ዘጠኝ",
          "አስራ ሰባት"
        ],
        "explain": "\"አስራ ዘጠኝ\" = Nineteen.",
        "explainFr": "« አስራ ዘጠኝ » = Dix-neuf."
      }
    ]
  },
  {
    "id": "am-k3c-3",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "ዕድሜዎ ስንት ነው? How old are you?",
    "titleFr": "ዕድሜዎ ስንት ነው ? Quel âge avez-vous ?",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3c3-q1",
        "type": "multiple-choice",
        "question": "Dawit: \"ዕድሜዎ ስንት ነው?\" What does he ask?",
        "questionFr": "Dawit : « ዕድሜዎ ስንት ነው ? » Que demande-t-il ?",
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
          "line": "ዕድሜዎ ስንት ነው?",
          "reply": "ዕድሜዬ አስራ ሁለት ነው!"
        }
      },
      {
        "id": "am-k3c3-q2",
        "type": "multiple-choice",
        "question": "What does \"ዕድሜዎ ስንት ነው?\" mean?",
        "questionFr": "Que veut dire « ዕድሜዎ ስንት ነው? » ?",
        "correctAnswer": "How old are you? (polite)",
        "options": [
          "How old are you? (polite)",
          "Older (brother, sister)",
          "I am … years old",
          "Small, young"
        ],
        "correctAnswerFr": "Quel âge avez-vous ?",
        "optionsFr": [
          "Quel âge avez-vous ?",
          "Aîné",
          "J'ai … ans",
          "Petit"
        ],
        "explain": "\"ዕድሜ\" = age, \"-ዎ\" = your (polite), \"ስንት ነው\" = how much is it.",
        "explainFr": "« ዕድሜ » = âge, « -ዎ » = votre, « ስንት ነው » = c'est combien."
      },
      {
        "id": "am-k3c3-q3",
        "type": "multiple-choice",
        "question": "What does \"ዕድሜዬ … ነው\" mean?",
        "questionFr": "Que veut dire « ዕድሜዬ … ነው » ?",
        "correctAnswer": "I am … years old",
        "options": [
          "Year",
          "Older (brother, sister)",
          "Small, young",
          "I am … years old"
        ],
        "correctAnswerFr": "J'ai … ans",
        "optionsFr": [
          "Année",
          "Aîné",
          "Petit",
          "J'ai … ans"
        ],
        "explain": "\"ዕድሜዬ አስር ነው\" = my age is ten.",
        "explainFr": "« ዕድሜዬ አስር ነው » = mon âge est dix."
      },
      {
        "id": "am-k3c3-q4",
        "type": "multiple-choice",
        "question": "What does \"ዓመት\" mean?",
        "questionFr": "Que veut dire « ዓመት » ?",
        "correctAnswer": "Year",
        "options": [
          "Year",
          "Younger (brother, sister)",
          "How old are you? (polite)",
          "I am … years old"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "Année",
          "Cadet",
          "Quel âge avez-vous ?",
          "J'ai … ans"
        ],
        "explain": "\"ዓመት\" = Year.",
        "explainFr": "« ዓመት » = Année."
      },
      {
        "id": "am-k3c3-q5",
        "type": "multiple-choice",
        "question": "Dawit: \"ዕድሜዬ አስራ ሁለት ነው።\" How old is he?",
        "questionFr": "Dawit : « ዕድሜዬ አስራ ሁለት ነው። » Quel âge a-t-il ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "am-k3c3-q6",
        "type": "multiple-choice",
        "question": "What does \"ታላቅ\" mean?",
        "questionFr": "Que veut dire « ታላቅ » ?",
        "correctAnswer": "Older (brother, sister)",
        "options": [
          "How old are you? (polite)",
          "Older (brother, sister)",
          "Younger (brother, sister)",
          "I am … years old"
        ],
        "correctAnswerFr": "Aîné",
        "optionsFr": [
          "Quel âge avez-vous ?",
          "Aîné",
          "Cadet",
          "J'ai … ans"
        ],
        "explain": "\"ታላቅ እህቴ\" = my older sister.",
        "explainFr": "« ታላቅ እህቴ » = ma grande sœur."
      },
      {
        "id": "am-k3c3-q7",
        "type": "multiple-choice",
        "question": "What does \"ታናሽ\" mean?",
        "questionFr": "Que veut dire « ታናሽ » ?",
        "correctAnswer": "Younger (brother, sister)",
        "options": [
          "Younger (brother, sister)",
          "Small, young",
          "Older (brother, sister)",
          "Year"
        ],
        "correctAnswerFr": "Cadet",
        "optionsFr": [
          "Cadet",
          "Petit",
          "Aîné",
          "Année"
        ],
        "explain": "\"ታናሽ\" = Younger (brother, sister).",
        "explainFr": "« ታናሽ » = Cadet."
      },
      {
        "id": "am-k3c3-q8",
        "type": "multiple-choice",
        "question": "What does \"ትንሽ\" mean?",
        "questionFr": "Que veut dire « ትንሽ » ?",
        "correctAnswer": "Small, young",
        "options": [
          "Small, young",
          "I am … years old",
          "Year",
          "Younger (brother, sister)"
        ],
        "correctAnswerFr": "Petit",
        "optionsFr": [
          "Petit",
          "J'ai … ans",
          "Année",
          "Cadet"
        ],
        "explain": "\"ትንሽ\" = Small, young.",
        "explainFr": "« ትንሽ » = Petit."
      },
      {
        "id": "am-k3c3-q9",
        "type": "type-answer",
        "question": "Say you are ten years old.",
        "questionFr": "Dis que tu as dix ans.",
        "correctAnswer": "ዕድሜዬ አስር ነው"
      },
      {
        "id": "am-k3c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Year\" in Amharic?",
        "questionFr": "Comment dit-on « Année » en amharique ?",
        "correctAnswer": "ዓመት",
        "options": [
          "ዓመት",
          "ታላቅ",
          "ትንሽ",
          "ዕድሜዬ … ነው"
        ],
        "explain": "\"ዓመት\" = Year.",
        "explainFr": "« ዓመት » = Année."
      },
      {
        "id": "am-k3c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"I am … years old\" in Amharic?",
        "questionFr": "Comment dit-on « J'ai … ans » en amharique ?",
        "correctAnswer": "ዕድሜዬ … ነው",
        "options": [
          "ታላቅ",
          "ዕድሜዎ ስንት ነው?",
          "ትንሽ",
          "ዕድሜዬ … ነው"
        ],
        "explain": "\"ዕድሜዬ አስር ነው\" = my age is ten.",
        "explainFr": "« ዕድሜዬ አስር ነው » = mon âge est dix."
      },
      {
        "id": "am-k3c3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Small, young\" in Amharic?",
        "questionFr": "Comment dit-on « Petit » en amharique ?",
        "correctAnswer": "ትንሽ",
        "options": [
          "ዓመት",
          "ዕድሜዎ ስንት ነው?",
          "ዕድሜዬ … ነው",
          "ትንሽ"
        ],
        "explain": "\"ትንሽ\" = Small, young.",
        "explainFr": "« ትንሽ » = Petit."
      },
      {
        "id": "am-k3c3-q13",
        "type": "multiple-choice",
        "question": "Meron is 14, Dawit 12. What is Meron to Dawit?",
        "questionFr": "Meron a 14 ans, Dawit 12. Que représente Meron pour Dawit ?",
        "correctAnswer": "ታላቅ እህቱ",
        "options": [
          "ታላቅ እህቱ",
          "ታናሽ እህቱ",
          "መምህሩ",
          "ጎረቤቱ"
        ],
        "explain": "\"ታላቅ እህቱ\" = his older sister; Dawit is her \"ታናሽ ወንድም\", her younger brother.",
        "explainFr": "« ታላቅ እህቱ » = sa grande sœur ; Dawit est son « ታናሽ ወንድም », son petit frère."
      },
      {
        "id": "am-k3c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Older (brother, sister)\" in Amharic?",
        "questionFr": "Comment dit-on « Aîné » en amharique ?",
        "correctAnswer": "ታላቅ",
        "options": [
          "ዕድሜዬ … ነው",
          "ዓመት",
          "ታላቅ",
          "ዕድሜዎ ስንት ነው?"
        ],
        "explain": "\"ታላቅ እህቴ\" = my older sister.",
        "explainFr": "« ታላቅ እህቴ » = ma grande sœur."
      },
      {
        "id": "am-k3c3-q15",
        "type": "type-answer",
        "question": "Type \"Year\" in Amharic",
        "questionFr": "Écris « Année » en amharique",
        "correctAnswer": "ዓመት",
        "explain": "\"ዓመት\" = Year.",
        "explainFr": "« ዓመት » = Année."
      },
      {
        "id": "am-k3c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Younger (brother, sister)\" in Amharic?",
        "questionFr": "Comment dit-on « Cadet » en amharique ?",
        "correctAnswer": "ታናሽ",
        "options": [
          "ትንሽ",
          "ዕድሜዎ ስንት ነው?",
          "ታናሽ",
          "ዓመት"
        ],
        "explain": "\"ታናሽ\" = Younger (brother, sister).",
        "explainFr": "« ታናሽ » = Cadet."
      },
      {
        "id": "am-k3c3-q17",
        "type": "multiple-choice",
        "question": "Gash Tesfaye: \"ዕድሜዬ ስልሳ ነው።\" Is he young?",
        "questionFr": "Gash Tesfaye : « ዕድሜዬ ስልሳ ነው። » Est-il jeune ?",
        "correctAnswer": "No, he is 60",
        "options": [
          "No, he is 60",
          "Yes, he is 6",
          "Yes, he is 16",
          "No, he is 20"
        ],
        "correctAnswerFr": "Non, il a 60 ans",
        "optionsFr": [
          "Non, il a 60 ans",
          "Oui, il a 6 ans",
          "Oui, il a 16 ans",
          "Non, il a 20 ans"
        ],
        "explain": "\"ስልሳ\" = sixty.",
        "explainFr": "« ስልሳ » = soixante."
      },
      {
        "id": "am-k3c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"How old are you? (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Quel âge avez-vous ? » en amharique ?",
        "correctAnswer": "ዕድሜዎ ስንት ነው?",
        "options": [
          "ትንሽ",
          "ዓመት",
          "ዕድሜዎ ስንት ነው?",
          "ታላቅ"
        ],
        "explain": "\"ዕድሜ\" = age, \"-ዎ\" = your (polite), \"ስንት ነው\" = how much is it.",
        "explainFr": "« ዕድሜ » = âge, « -ዎ » = votre, « ስንት ነው » = c'est combien."
      },
      {
        "id": "am-k3c3-q19",
        "type": "type-answer",
        "question": "Type \"I am … years old\" in Amharic",
        "questionFr": "Écris « J'ai … ans » en amharique",
        "correctAnswer": "ዕድሜዬ … ነው",
        "explain": "\"ዕድሜዬ አስር ነው\" = my age is ten.",
        "explainFr": "« ዕድሜዬ አስር ነው » = mon âge est dix."
      },
      {
        "id": "am-k3c3-q20",
        "type": "type-answer",
        "question": "Type \"How old are you? (polite)\" in Amharic",
        "questionFr": "Écris « Quel âge avez-vous ? » en amharique",
        "correctAnswer": "ዕድሜዎ ስንት ነው",
        "explain": "\"ዕድሜ\" = age, \"-ዎ\" = your (polite), \"ስንት ነው\" = how much is it.",
        "explainFr": "« ዕድሜ » = âge, « -ዎ » = votre, « ስንት ነው » = c'est combien."
      }
    ]
  },
  {
    "id": "am-k3c-4",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "መልካም ልደት: birthdays",
    "titleFr": "መልካም ልደት : les anniversaires",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3c4-q1",
        "type": "multiple-choice",
        "question": "Meron: \"ዛሬ ልደቴ ነው!\" What do you say?",
        "questionFr": "Meron : « ዛሬ ልደቴ ነው ! » Que dis-tu ?",
        "correctAnswer": "መልካም ልደት!",
        "options": [
          "መልካም ልደት!",
          "ደህና እደሩ!",
          "ይቅርታ!",
          "ዝም በሉ!"
        ],
        "talk": {
          "who": "ada",
          "line": "ዛሬ ልደቴ ነው!",
          "wave": true,
          "reply": "አመሰግናለሁ!"
        }
      },
      {
        "id": "am-k3c4-q2",
        "type": "multiple-choice",
        "question": "What does \"ልደት\" mean?",
        "questionFr": "Que veut dire « ልደት » ?",
        "correctAnswer": "Birthday, birth",
        "options": [
          "Today",
          "Birthday, birth",
          "Today is my birthday",
          "Joy, happiness"
        ],
        "correctAnswerFr": "Anniversaire, naissance",
        "optionsFr": [
          "Aujourd'hui",
          "Anniversaire, naissance",
          "Aujourd'hui c'est mon anniversaire",
          "Joie, bonheur"
        ],
        "explain": "\"ልደት\" = birth; it is also Christmas (Genna is its other name).",
        "explainFr": "« ልደት » = naissance ; c'est aussi Noël (son autre nom est Genna)."
      },
      {
        "id": "am-k3c4-q3",
        "type": "multiple-choice",
        "question": "What does \"መልካም ልደት\" mean?",
        "questionFr": "Que veut dire « መልካም ልደት » ?",
        "correctAnswer": "Happy birthday",
        "options": [
          "Joy, happiness",
          "Today is my birthday",
          "Gift",
          "Happy birthday"
        ],
        "correctAnswerFr": "Joyeux anniversaire",
        "optionsFr": [
          "Joie, bonheur",
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau",
          "Joyeux anniversaire"
        ],
        "explain": "\"መልካም\" = good, happy.",
        "explainFr": "« መልካም » = bon, heureux."
      },
      {
        "id": "am-k3c4-q4",
        "type": "multiple-choice",
        "question": "What does \"ስጦታ\" mean?",
        "questionFr": "Que veut dire « ስጦታ » ?",
        "correctAnswer": "Gift",
        "options": [
          "Happy birthday",
          "Joy, happiness",
          "Today is my birthday",
          "Gift"
        ],
        "correctAnswerFr": "Cadeau",
        "optionsFr": [
          "Joyeux anniversaire",
          "Joie, bonheur",
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau"
        ],
        "explain": "\"ስጦታ\" = Gift.",
        "explainFr": "« ስጦታ » = Cadeau."
      },
      {
        "id": "am-k3c4-q5",
        "type": "multiple-choice",
        "question": "You give Meron a present. What is it called?",
        "questionFr": "Tu offres un cadeau à Meron. Comment ça se dit ?",
        "correctAnswer": "ስጦታ",
        "options": [
          "ስጦታ",
          "ደስታ",
          "ዓመት",
          "ቁጥር"
        ]
      },
      {
        "id": "am-k3c4-q6",
        "type": "multiple-choice",
        "question": "What does \"ደስታ\" mean?",
        "questionFr": "Que veut dire « ደስታ » ?",
        "correctAnswer": "Joy, happiness",
        "options": [
          "Birthday, birth",
          "Joy, happiness",
          "Gift",
          "Happy birthday"
        ],
        "correctAnswerFr": "Joie, bonheur",
        "optionsFr": [
          "Anniversaire, naissance",
          "Joie, bonheur",
          "Cadeau",
          "Joyeux anniversaire"
        ],
        "explain": "\"ደስታ\" = Joy, happiness.",
        "explainFr": "« ደስታ » = Joie, bonheur."
      },
      {
        "id": "am-k3c4-q7",
        "type": "multiple-choice",
        "question": "What does \"ዛሬ ልደቴ ነው\" mean?",
        "questionFr": "Que veut dire « ዛሬ ልደቴ ነው » ?",
        "correctAnswer": "Today is my birthday",
        "options": [
          "Gift",
          "Today",
          "Today is my birthday",
          "Happy birthday"
        ],
        "correctAnswerFr": "Aujourd'hui c'est mon anniversaire",
        "optionsFr": [
          "Cadeau",
          "Aujourd'hui",
          "Aujourd'hui c'est mon anniversaire",
          "Joyeux anniversaire"
        ],
        "explain": "\"ልደቴ\" = my birthday.",
        "explainFr": "« ልደቴ » = mon anniversaire."
      },
      {
        "id": "am-k3c4-q8",
        "type": "multiple-choice",
        "question": "What does \"ዛሬ\" mean?",
        "questionFr": "Que veut dire « ዛሬ » ?",
        "correctAnswer": "Today",
        "options": [
          "Gift",
          "Happy birthday",
          "Joy, happiness",
          "Today"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Cadeau",
          "Joyeux anniversaire",
          "Joie, bonheur",
          "Aujourd'hui"
        ],
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-k3c4-q9",
        "type": "multiple-choice",
        "question": "Meron is 13 today. How does she say it?",
        "questionFr": "Meron a 13 ans aujourd'hui. Comment le dit-elle ?",
        "correctAnswer": "ዕድሜዬ አስራ ሦስት ነው",
        "options": [
          "ዕድሜዬ አስራ ሦስት ነው",
          "ዕድሜዬ ሦስት ነው",
          "ዕድሜዬ ሃያ ነው",
          "ዕድሜዬ አስር ነው"
        ]
      },
      {
        "id": "am-k3c4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Birthday, birth\" in Amharic?",
        "questionFr": "Comment dit-on « Anniversaire, naissance » en amharique ?",
        "correctAnswer": "ልደት",
        "options": [
          "ዛሬ",
          "ዛሬ ልደቴ ነው",
          "ደስታ",
          "ልደት"
        ],
        "explain": "\"ልደት\" = birth; it is also Christmas (Genna is its other name).",
        "explainFr": "« ልደት » = naissance ; c'est aussi Noël (son autre nom est Genna)."
      },
      {
        "id": "am-k3c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Amharic?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en amharique ?",
        "correctAnswer": "ዛሬ ልደቴ ነው",
        "options": [
          "ደስታ",
          "ዛሬ ልደቴ ነው",
          "መልካም ልደት",
          "ዛሬ"
        ],
        "explain": "\"ልደቴ\" = my birthday.",
        "explainFr": "« ልደቴ » = mon anniversaire."
      },
      {
        "id": "am-k3c4-q12",
        "type": "type-answer",
        "question": "Type \"Happy birthday\" in Amharic",
        "questionFr": "Écris « Joyeux anniversaire » en amharique",
        "correctAnswer": "መልካም ልደት",
        "explain": "\"መልካም\" = good, happy.",
        "explainFr": "« መልካም » = bon, heureux."
      },
      {
        "id": "am-k3c4-q13",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ምግቡን ያምጡ፣ ደስታ ነው!\"",
        "questionFr": "Fais ce que demande Meron : « ምግቡን ያምጡ፣ ደስታ ነው! »",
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
        "explain": "A birthday meal: bring the food (\"ደስታ ነው\" = it is a joy).",
        "explainFr": "Un repas d'anniversaire : apporte le repas (« ደስታ ነው » = c'est la joie).",
        "act": {
          "scene": "kitchen",
          "line": "ምግቡን ያምጡ፣ ደስታ ነው!",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Joy, happiness\" in Amharic?",
        "questionFr": "Comment dit-on « Joie, bonheur » en amharique ?",
        "correctAnswer": "ደስታ",
        "options": [
          "ዛሬ",
          "ደስታ",
          "ዛሬ ልደቴ ነው",
          "መልካም ልደት"
        ],
        "explain": "\"ደስታ\" = Joy, happiness.",
        "explainFr": "« ደስታ » = Joie, bonheur."
      },
      {
        "id": "am-k3c4-q15",
        "type": "type-answer",
        "question": "Type \"Gift\" in Amharic",
        "questionFr": "Écris « Cadeau » en amharique",
        "correctAnswer": "ስጦታ",
        "explain": "\"ስጦታ\" = Gift.",
        "explainFr": "« ስጦታ » = Cadeau."
      },
      {
        "id": "am-k3c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Happy birthday\" in Amharic?",
        "questionFr": "Comment dit-on « Joyeux anniversaire » en amharique ?",
        "correctAnswer": "መልካም ልደት",
        "options": [
          "ደስታ",
          "ዛሬ ልደቴ ነው",
          "መልካም ልደት",
          "ዛሬ"
        ],
        "explain": "\"መልካም\" = good, happy.",
        "explainFr": "« መልካም » = bon, heureux."
      },
      {
        "id": "am-k3c4-q17",
        "type": "type-answer",
        "question": "Wish Meron a happy birthday.",
        "questionFr": "Souhaite un joyeux anniversaire à Meron.",
        "correctAnswer": "መልካም ልደት"
      },
      {
        "id": "am-k3c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Amharic?",
        "questionFr": "Comment dit-on « Cadeau » en amharique ?",
        "correctAnswer": "ስጦታ",
        "options": [
          "ስጦታ",
          "ደስታ",
          "ልደት",
          "መልካም ልደት"
        ],
        "explain": "\"ስጦታ\" = Gift.",
        "explainFr": "« ስጦታ » = Cadeau."
      },
      {
        "id": "am-k3c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Amharic?",
        "questionFr": "Comment dit-on « Aujourd'hui » en amharique ?",
        "correctAnswer": "ዛሬ",
        "options": [
          "ልደት",
          "ዛሬ",
          "መልካም ልደት",
          "ዛሬ ልደቴ ነው"
        ],
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-k3c4-q20",
        "type": "type-answer",
        "question": "Type \"Birthday, birth\" in Amharic",
        "questionFr": "Écris « Anniversaire, naissance » en amharique",
        "correctAnswer": "ልደት",
        "explain": "\"ልደት\" = birth; it is also Christmas (Genna is its other name).",
        "explainFr": "« ልደት » = naissance ; c'est aussi Noël (son autre nom est Genna)."
      }
    ]
  },
  {
    "id": "am-k3c-5",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the numbers chest",
    "titleFr": "Révision : le coffre des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Twenty\" in Amharic?",
        "questionFr": "Comment dit-on « Vingt » en amharique ?",
        "correctAnswer": "ሃያ",
        "options": [
          "ሃያ",
          "አስራ ስምንት",
          "አስራ ስድስት",
          "አስራ ዘጠኝ"
        ],
        "explain": "\"ሃያ\" = Twenty.",
        "explainFr": "« ሃያ » = Vingt."
      },
      {
        "id": "am-k3c5-q2",
        "type": "type-answer",
        "question": "Type \"I am … years old\" in Amharic",
        "questionFr": "Écris « J'ai … ans » en amharique",
        "correctAnswer": "ዕድሜዬ … ነው",
        "explain": "\"ዕድሜዬ አስር ነው\" = my age is ten.",
        "explainFr": "« ዕድሜዬ አስር ነው » = mon âge est dix."
      },
      {
        "id": "am-k3c5-q3",
        "type": "multiple-choice",
        "question": "What does \"ልደት\" mean?",
        "questionFr": "Que veut dire « ልደት » ?",
        "correctAnswer": "Birthday, birth",
        "options": [
          "Today",
          "Birthday, birth",
          "Today is my birthday",
          "Joy, happiness"
        ],
        "correctAnswerFr": "Anniversaire, naissance",
        "optionsFr": [
          "Aujourd'hui",
          "Anniversaire, naissance",
          "Aujourd'hui c'est mon anniversaire",
          "Joie, bonheur"
        ],
        "explain": "\"ልደት\" = birth; it is also Christmas (Genna is its other name).",
        "explainFr": "« ልደት » = naissance ; c'est aussi Noël (son autre nom est Genna)."
      },
      {
        "id": "am-k3c5-q4",
        "type": "type-answer",
        "question": "Wish Meron a happy birthday.",
        "questionFr": "Souhaite un joyeux anniversaire à Meron.",
        "correctAnswer": "መልካም ልደት"
      },
      {
        "id": "am-k3c5-q5",
        "type": "multiple-choice",
        "question": "Meron asks: \"ስምንት ሙዝ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « ስምንት ሙዝ ይስጡኝ። » Donne le bon nombre.",
        "correctAnswer": "8",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "explain": "\"ስምንት\" = eight.",
        "explainFr": "« ስምንት » = huit.",
        "act": {
          "scene": "food",
          "line": "ስምንት ሙዝ ይስጡኝ።",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3c5-q6",
        "type": "multiple-choice",
        "question": "What does \"አስራ ሦስት\" mean?",
        "questionFr": "Que veut dire « አስራ ሦስት » ?",
        "correctAnswer": "Thirteen",
        "options": [
          "Eleven",
          "Thirteen",
          "Nine",
          "Fifteen"
        ],
        "correctAnswerFr": "Treize",
        "optionsFr": [
          "Onze",
          "Treize",
          "Neuf",
          "Quinze"
        ],
        "explain": "\"አስራ ሦስት\" = Thirteen.",
        "explainFr": "« አስራ ሦስት » = Treize."
      },
      {
        "id": "am-k3c5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"Number\" in Amharic?",
        "questionFr": "Comment dit-on « Nombre » en amharique ?",
        "correctAnswer": "ቁጥር",
        "options": [
          "ቁጥር",
          "አስራ ስድስት",
          "አስራ ስምንት",
          "ሃያ"
        ],
        "explain": "\"ቁጥር\" = Number.",
        "explainFr": "« ቁጥር » = Nombre."
      },
      {
        "id": "am-k3c5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Joy, happiness\" in Amharic?",
        "questionFr": "Comment dit-on « Joie, bonheur » en amharique ?",
        "correctAnswer": "ደስታ",
        "options": [
          "ዛሬ",
          "ደስታ",
          "ዛሬ ልደቴ ነው",
          "መልካም ልደት"
        ],
        "explain": "\"ደስታ\" = Joy, happiness.",
        "explainFr": "« ደስታ » = Joie, bonheur."
      },
      {
        "id": "am-k3c5-q9",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Amharic?",
        "questionFr": "Comment dit-on « Cadeau » en amharique ?",
        "correctAnswer": "ስጦታ",
        "options": [
          "ስጦታ",
          "ደስታ",
          "ልደት",
          "መልካም ልደት"
        ],
        "explain": "\"ስጦታ\" = Gift.",
        "explainFr": "« ስጦታ » = Cadeau."
      },
      {
        "id": "am-k3c5-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Amharic?",
        "questionFr": "Comment dit-on « Quinze » en amharique ?",
        "correctAnswer": "አስራ አምስት",
        "options": [
          "አስራ ሦስት",
          "አስራ ሁለት",
          "አስራ አምስት",
          "አስራ አንድ"
        ],
        "explain": "\"አስራ አምስት\" = Fifteen.",
        "explainFr": "« አስራ አምስት » = Quinze."
      },
      {
        "id": "am-k3c5-q11",
        "type": "multiple-choice",
        "question": "\"እኛ ሃያ ነን።\" How many are you?",
        "questionFr": "« እኛ ሃያ ነን። » Combien êtes-vous ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "10",
          "2"
        ],
        "explain": "\"እኛ\" = we, \"… ነን\" = we are ….",
        "explainFr": "« እኛ » = nous, « … ነን » = nous sommes …."
      },
      {
        "id": "am-k3c5-q12",
        "type": "multiple-choice",
        "question": "What is \"አስራ ሁለት\"?",
        "questionFr": "Que vaut « አስራ ሁለት » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "am-k3c5-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Small, young\" in Amharic?",
        "questionFr": "Comment dit-on « Petit » en amharique ?",
        "correctAnswer": "ትንሽ",
        "options": [
          "ዓመት",
          "ዕድሜዎ ስንት ነው?",
          "ዕድሜዬ … ነው",
          "ትንሽ"
        ],
        "explain": "\"ትንሽ\" = Small, young.",
        "explainFr": "« ትንሽ » = Petit."
      },
      {
        "id": "am-k3c5-q14",
        "type": "multiple-choice",
        "question": "Which number is \"ሃያ\"?",
        "questionFr": "Quel nombre est « ሃያ » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "am-k3c5-q15",
        "type": "multiple-choice",
        "question": "What does \"ዕድሜዎ ስንት ነው?\" mean?",
        "questionFr": "Que veut dire « ዕድሜዎ ስንት ነው? » ?",
        "correctAnswer": "How old are you? (polite)",
        "options": [
          "How old are you? (polite)",
          "Older (brother, sister)",
          "I am … years old",
          "Small, young"
        ],
        "correctAnswerFr": "Quel âge avez-vous ?",
        "optionsFr": [
          "Quel âge avez-vous ?",
          "Aîné",
          "J'ai … ans",
          "Petit"
        ],
        "explain": "\"ዕድሜ\" = age, \"-ዎ\" = your (polite), \"ስንት ነው\" = how much is it.",
        "explainFr": "« ዕድሜ » = âge, « -ዎ » = votre, « ስንት ነው » = c'est combien."
      },
      {
        "id": "am-k3c5-q16",
        "type": "multiple-choice",
        "question": "What does \"ሃያ\" mean?",
        "questionFr": "Que veut dire « ሃያ » ?",
        "correctAnswer": "Twenty",
        "options": [
          "Seventeen",
          "Nineteen",
          "We, us",
          "Twenty"
        ],
        "correctAnswerFr": "Vingt",
        "optionsFr": [
          "Dix-sept",
          "Dix-neuf",
          "Nous",
          "Vingt"
        ],
        "explain": "\"ሃያ\" = Twenty.",
        "explainFr": "« ሃያ » = Vingt."
      },
      {
        "id": "am-k3c5-q17",
        "type": "multiple-choice",
        "question": "What does \"ዕድሜዬ … ነው\" mean?",
        "questionFr": "Que veut dire « ዕድሜዬ … ነው » ?",
        "correctAnswer": "I am … years old",
        "options": [
          "Year",
          "Older (brother, sister)",
          "Small, young",
          "I am … years old"
        ],
        "correctAnswerFr": "J'ai … ans",
        "optionsFr": [
          "Année",
          "Aîné",
          "Petit",
          "J'ai … ans"
        ],
        "explain": "\"ዕድሜዬ አስር ነው\" = my age is ten.",
        "explainFr": "« ዕድሜዬ አስር ነው » = mon âge est dix."
      },
      {
        "id": "am-k3c5-q18",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ምግቡን ያምጡ፣ ደስታ ነው!\"",
        "questionFr": "Fais ce que demande Meron : « ምግቡን ያምጡ፣ ደስታ ነው! »",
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
        "explain": "A birthday meal: bring the food (\"ደስታ ነው\" = it is a joy).",
        "explainFr": "Un repas d'anniversaire : apporte le repas (« ደስታ ነው » = c'est la joie).",
        "act": {
          "scene": "kitchen",
          "line": "ምግቡን ያምጡ፣ ደስታ ነው!",
          "npc": "woman"
        }
      },
      {
        "id": "am-k3c5-q19",
        "type": "multiple-choice",
        "question": "What does \"ታላቅ\" mean?",
        "questionFr": "Que veut dire « ታላቅ » ?",
        "correctAnswer": "Older (brother, sister)",
        "options": [
          "How old are you? (polite)",
          "Older (brother, sister)",
          "Younger (brother, sister)",
          "I am … years old"
        ],
        "correctAnswerFr": "Aîné",
        "optionsFr": [
          "Quel âge avez-vous ?",
          "Aîné",
          "Cadet",
          "J'ai … ans"
        ],
        "explain": "\"ታላቅ እህቴ\" = my older sister.",
        "explainFr": "« ታላቅ እህቴ » = ma grande sœur."
      },
      {
        "id": "am-k3c5-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Thirteen\" in Amharic?",
        "questionFr": "Comment dit-on « Treize » en amharique ?",
        "correctAnswer": "አስራ ሦስት",
        "options": [
          "አስራ ሁለት",
          "አስራ አንድ",
          "አስራ ሦስት",
          "አስራ አራት"
        ],
        "explain": "\"አስራ ሦስት\" = Thirteen.",
        "explainFr": "« አስራ ሦስት » = Treize."
      }
    ]
  },
  {
    "id": "am-k3c-6",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Meron's birthday",
    "titleFr": "L'anniversaire de Meron",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3c6-q1",
        "type": "multiple-choice",
        "question": "Meron's birthday party. Dawit asks her \"ዕድሜሽ ስንት ነው?\" She is 13. What does she say?",
        "questionFr": "La fête de Meron. Dawit lui demande « ዕድሜሽ ስንት ነው ? » Elle a 13 ans. Que dit-elle ?",
        "correctAnswer": "ዕድሜዬ አስራ ሦስት ነው",
        "options": [
          "ዕድሜዬ አስራ ሦስት ነው",
          "ዕድሜዬ አስራ ስድስት ነው",
          "ዕድሜዬ ሃያ ነው",
          "አላውቅም"
        ],
        "explain": "\"ዕድሜሽ\" = your age, said to a girl or woman; \"ዕድሜዎ\" is the polite form.",
        "explainFr": "« ዕድሜሽ » = ton âge, à une fille ; « ዕድሜዎ » est la forme polie."
      },
      {
        "id": "am-k3c6-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Number\" in Amharic?",
        "questionFr": "Comment dit-on « Nombre » en amharique ?",
        "correctAnswer": "ቁጥር",
        "options": [
          "ቁጥር",
          "አስራ ስድስት",
          "አስራ ስምንት",
          "ሃያ"
        ],
        "explain": "\"ቁጥር\" = Number.",
        "explainFr": "« ቁጥር » = Nombre."
      },
      {
        "id": "am-k3c6-q3",
        "type": "type-answer",
        "question": "Type \"Happy birthday\" in Amharic",
        "questionFr": "Écris « Joyeux anniversaire » en amharique",
        "correctAnswer": "መልካም ልደት",
        "explain": "\"መልካም\" = good, happy.",
        "explainFr": "« መልካም » = bon, heureux."
      },
      {
        "id": "am-k3c6-q4",
        "type": "multiple-choice",
        "question": "Count on: አስራ አምስት, አስራ ስድስት, ...?",
        "questionFr": "Continue : አስራ አምስት, አስራ ስድስት, ... ?",
        "correctAnswer": "አስራ ሰባት",
        "options": [
          "አስራ ሰባት",
          "አስራ አራት",
          "ሃያ",
          "አስራ አንድ"
        ]
      },
      {
        "id": "am-k3c6-q5",
        "type": "multiple-choice",
        "question": "Meron asks: \"አስር ሳህን ያምጡ።\" Give the right number.",
        "questionFr": "Meron demande : « አስር ሳህን ያምጡ። » Donne le bon nombre.",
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
          "line": "አስር ሳህን ያምጡ።",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "am-k3c6-q6",
        "type": "multiple-choice",
        "question": "What does \"አስራ አራት\" mean?",
        "questionFr": "Que veut dire « አስራ አራት » ?",
        "correctAnswer": "Fourteen",
        "options": [
          "Fifteen",
          "Twelve",
          "Fourteen",
          "Eight"
        ],
        "correctAnswerFr": "Quatorze",
        "optionsFr": [
          "Quinze",
          "Douze",
          "Quatorze",
          "Huit"
        ],
        "explain": "\"አስራ አራት\" = Fourteen.",
        "explainFr": "« አስራ አራት » = Quatorze."
      },
      {
        "id": "am-k3c6-q7",
        "type": "type-answer",
        "question": "Type \"Gift\" in Amharic",
        "questionFr": "Écris « Cadeau » en amharique",
        "correctAnswer": "ስጦታ",
        "explain": "\"ስጦታ\" = Gift.",
        "explainFr": "« ስጦታ » = Cadeau."
      },
      {
        "id": "am-k3c6-q8",
        "type": "multiple-choice",
        "question": "What does \"መልካም ልደት\" mean?",
        "questionFr": "Que veut dire « መልካም ልደት » ?",
        "correctAnswer": "Happy birthday",
        "options": [
          "Joy, happiness",
          "Today is my birthday",
          "Gift",
          "Happy birthday"
        ],
        "correctAnswerFr": "Joyeux anniversaire",
        "optionsFr": [
          "Joie, bonheur",
          "Aujourd'hui c'est mon anniversaire",
          "Cadeau",
          "Joyeux anniversaire"
        ],
        "explain": "\"መልካም\" = good, happy.",
        "explainFr": "« መልካም » = bon, heureux."
      },
      {
        "id": "am-k3c6-q9",
        "type": "multiple-choice",
        "question": "Meron asks: \"ስምንት ሙዝ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « ስምንት ሙዝ ይስጡኝ። » Donne le bon nombre.",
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
          "line": "ስምንት ሙዝ ይስጡኝ።",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3c6-q10",
        "type": "multiple-choice",
        "question": "What does \"ዕድሜዎ ስንት ነው?\" mean?",
        "questionFr": "Que veut dire « ዕድሜዎ ስንት ነው? » ?",
        "correctAnswer": "How old are you? (polite)",
        "options": [
          "How old are you? (polite)",
          "Older (brother, sister)",
          "I am … years old",
          "Small, young"
        ],
        "correctAnswerFr": "Quel âge avez-vous ?",
        "optionsFr": [
          "Quel âge avez-vous ?",
          "Aîné",
          "J'ai … ans",
          "Petit"
        ],
        "explain": "\"ዕድሜ\" = age, \"-ዎ\" = your (polite), \"ስንት ነው\" = how much is it.",
        "explainFr": "« ዕድሜ » = âge, « -ዎ » = votre, « ስንት ነው » = c'est combien."
      },
      {
        "id": "am-k3c6-q11",
        "type": "multiple-choice",
        "question": "What does \"ስምንት\" mean?",
        "questionFr": "Que veut dire « ስምንት » ?",
        "correctAnswer": "Eight",
        "options": [
          "Twelve",
          "Eight",
          "Fourteen",
          "Eleven"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Douze",
          "Huit",
          "Quatorze",
          "Onze"
        ],
        "explain": "\"ስምንት\" = Eight.",
        "explainFr": "« ስምንት » = Huit."
      },
      {
        "id": "am-k3c6-q12",
        "type": "type-answer",
        "question": "Type \"Eleven\" in Amharic",
        "questionFr": "Écris « Onze » en amharique",
        "correctAnswer": "አስራ አንድ",
        "explain": "\"አስራ\" = ten-and: አስራ አንድ = ten and one.",
        "explainFr": "« አስራ » = dix-et : አስራ አንድ = dix et un."
      },
      {
        "id": "am-k3c6-q13",
        "type": "multiple-choice",
        "question": "Everyone wishes Meron well. What do they say?",
        "questionFr": "Tout le monde souhaite le meilleur à Meron. Que disent-ils ?",
        "correctAnswer": "መልካም ልደት",
        "options": [
          "መልካም ልደት",
          "ደህና እደሩ",
          "ይቅርታ",
          "ዝም በሉ"
        ]
      },
      {
        "id": "am-k3c6-q14",
        "type": "multiple-choice",
        "question": "Which number is \"ሃያ\"?",
        "questionFr": "Quel nombre est « ሃያ » ?",
        "correctAnswer": "20",
        "options": [
          "20",
          "12",
          "2",
          "10"
        ]
      },
      {
        "id": "am-k3c6-q15",
        "type": "type-answer",
        "question": "Type \"Sixteen\" in Amharic",
        "questionFr": "Écris « Seize » en amharique",
        "correctAnswer": "አስራ ስድስት",
        "explain": "\"አስራ ስድስት\" = Sixteen.",
        "explainFr": "« አስራ ስድስት » = Seize."
      },
      {
        "id": "am-k3c6-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Amharic?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en amharique ?",
        "correctAnswer": "ዛሬ ልደቴ ነው",
        "options": [
          "ደስታ",
          "ዛሬ ልደቴ ነው",
          "መልካም ልደት",
          "ዛሬ"
        ],
        "explain": "\"ልደቴ\" = my birthday.",
        "explainFr": "« ልደቴ » = mon anniversaire."
      },
      {
        "id": "am-k3c6-q17",
        "type": "multiple-choice",
        "question": "20 friends come. How many?",
        "questionFr": "20 amis viennent. Combien ?",
        "correctAnswer": "ሃያ",
        "options": [
          "ሃያ",
          "አስራ ሁለት",
          "አስር",
          "አስራ አምስት"
        ]
      },
      {
        "id": "am-k3c6-q18",
        "type": "multiple-choice",
        "question": "What does \"ዓመት\" mean?",
        "questionFr": "Que veut dire « ዓመት » ?",
        "correctAnswer": "Year",
        "options": [
          "Year",
          "Younger (brother, sister)",
          "How old are you? (polite)",
          "I am … years old"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "Année",
          "Cadet",
          "Quel âge avez-vous ?",
          "J'ai … ans"
        ],
        "explain": "\"ዓመት\" = Year.",
        "explainFr": "« ዓመት » = Année."
      },
      {
        "id": "am-k3c6-q19",
        "type": "multiple-choice",
        "question": "How is \"eleven\" made in Amharic?",
        "questionFr": "Comment se forme « onze » en amharique ?",
        "correctAnswer": "Ten and one",
        "options": [
          "Ten and one",
          "Two fives",
          "A new word",
          "Twenty minus nine"
        ],
        "correctAnswerFr": "Dix et un",
        "optionsFr": [
          "Dix et un",
          "Deux cinq",
          "Un mot nouveau",
          "Vingt moins neuf"
        ]
      },
      {
        "id": "am-k3c6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Amharic?",
        "questionFr": "Comment dit-on « Dix-huit » en amharique ?",
        "correctAnswer": "አስራ ስምንት",
        "options": [
          "አስራ ስምንት",
          "ቁጥር",
          "አስራ ስድስት",
          "አስራ ሰባት"
        ],
        "explain": "\"አስራ ስምንት\" = Eighteen.",
        "explainFr": "« አስራ ስምንት » = Dix-huit."
      }
    ]
  },
  {
    "id": "am-k3c-7",
    "stageId": "amharic-stage-3",
    "stage": 3,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The numbers test",
    "titleFr": "L'épreuve des nombres",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k3c7-q1",
        "type": "multiple-choice",
        "question": "The numbers test. The teacher writes 15. What is it?",
        "questionFr": "L'épreuve des nombres. L'enseignant écrit 15. Qu'est-ce que c'est ?",
        "correctAnswer": "አስራ አምስት",
        "options": [
          "አስራ አምስት",
          "አስራ አራት",
          "አምስት",
          "ሃያ"
        ],
        "talk": {
          "who": "elder",
          "line": "ይህ ቁጥር ስንት ነው?"
        }
      },
      {
        "id": "am-k3c7-m1",
        "type": "multiple-choice",
        "question": "What is \"አስራ ሁለት\"?",
        "questionFr": "Que vaut « አስራ ሁለት » ?",
        "correctAnswer": "12",
        "options": [
          "12",
          "2",
          "20",
          "11"
        ]
      },
      {
        "id": "am-k3c7-m2",
        "type": "multiple-choice",
        "question": "What does \"ዓመት\" mean?",
        "questionFr": "Que veut dire « ዓመት » ?",
        "correctAnswer": "Year",
        "options": [
          "Year",
          "Younger (brother, sister)",
          "How old are you? (polite)",
          "I am … years old"
        ],
        "correctAnswerFr": "Année",
        "optionsFr": [
          "Année",
          "Cadet",
          "Quel âge avez-vous ?",
          "J'ai … ans"
        ],
        "explain": "\"ዓመት\" = Year.",
        "explainFr": "« ዓመት » = Année."
      },
      {
        "id": "am-k3c7-m3",
        "type": "type-answer",
        "question": "Type \"Happy birthday\" in Amharic",
        "questionFr": "Écris « Joyeux anniversaire » en amharique",
        "correctAnswer": "መልካም ልደት",
        "explain": "\"መልካም\" = good, happy.",
        "explainFr": "« መልካም » = bon, heureux."
      },
      {
        "id": "am-k3c7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"Nineteen\" in Amharic?",
        "questionFr": "Comment dit-on « Dix-neuf » en amharique ?",
        "correctAnswer": "አስራ ዘጠኝ",
        "options": [
          "ቁጥር",
          "ሃያ",
          "አስራ ዘጠኝ",
          "አስራ ሰባት"
        ],
        "explain": "\"አስራ ዘጠኝ\" = Nineteen.",
        "explainFr": "« አስራ ዘጠኝ » = Dix-neuf."
      },
      {
        "id": "am-k3c7-m5",
        "type": "multiple-choice",
        "question": "Meron asks: \"ስምንት ሙዝ ይስጡኝ።\" Give the right number.",
        "questionFr": "Meron demande : « ስምንት ሙዝ ይስጡኝ። » Donne le bon nombre.",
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
          "line": "ስምንት ሙዝ ይስጡኝ።",
          "npc": "woman",
          "count": "plantain"
        }
      },
      {
        "id": "am-k3c7-m6",
        "type": "multiple-choice",
        "question": "Gash Tesfaye: \"ዕድሜዬ ስልሳ ነው።\" Is he young?",
        "questionFr": "Gash Tesfaye : « ዕድሜዬ ስልሳ ነው። » Est-il jeune ?",
        "correctAnswer": "No, he is 60",
        "options": [
          "No, he is 60",
          "Yes, he is 6",
          "Yes, he is 16",
          "No, he is 20"
        ],
        "correctAnswerFr": "Non, il a 60 ans",
        "optionsFr": [
          "Non, il a 60 ans",
          "Oui, il a 6 ans",
          "Oui, il a 16 ans",
          "Non, il a 20 ans"
        ],
        "explain": "\"ስልሳ\" = sixty.",
        "explainFr": "« ስልሳ » = soixante."
      },
      {
        "id": "am-k3c7-m7",
        "type": "multiple-choice",
        "question": "How do you say \"Today is my birthday\" in Amharic?",
        "questionFr": "Comment dit-on « Aujourd'hui c'est mon anniversaire » en amharique ?",
        "correctAnswer": "ዛሬ ልደቴ ነው",
        "options": [
          "ደስታ",
          "ዛሬ ልደቴ ነው",
          "መልካም ልደት",
          "ዛሬ"
        ],
        "explain": "\"ልደቴ\" = my birthday.",
        "explainFr": "« ልደቴ » = mon anniversaire."
      },
      {
        "id": "am-k3c7-m8",
        "type": "multiple-choice",
        "question": "What does \"አስራ ሁለት\" mean?",
        "questionFr": "Que veut dire « አስራ ሁለት » ?",
        "correctAnswer": "Twelve",
        "options": [
          "Fifteen",
          "Fourteen",
          "Nine",
          "Twelve"
        ],
        "correctAnswerFr": "Douze",
        "optionsFr": [
          "Quinze",
          "Quatorze",
          "Neuf",
          "Douze"
        ],
        "explain": "\"አስራ ሁለት\" = Twelve.",
        "explainFr": "« አስራ ሁለት » = Douze."
      },
      {
        "id": "am-k3c7-m9",
        "type": "multiple-choice",
        "question": "What does \"ስምንት\" mean?",
        "questionFr": "Que veut dire « ስምንት » ?",
        "correctAnswer": "Eight",
        "options": [
          "Twelve",
          "Eight",
          "Fourteen",
          "Eleven"
        ],
        "correctAnswerFr": "Huit",
        "optionsFr": [
          "Douze",
          "Huit",
          "Quatorze",
          "Onze"
        ],
        "explain": "\"ስምንት\" = Eight.",
        "explainFr": "« ስምንት » = Huit."
      },
      {
        "id": "am-k3c7-m10",
        "type": "multiple-choice",
        "question": "What does \"ታላቅ\" mean?",
        "questionFr": "Que veut dire « ታላቅ » ?",
        "correctAnswer": "Older (brother, sister)",
        "options": [
          "How old are you? (polite)",
          "Older (brother, sister)",
          "Younger (brother, sister)",
          "I am … years old"
        ],
        "correctAnswerFr": "Aîné",
        "optionsFr": [
          "Quel âge avez-vous ?",
          "Aîné",
          "Cadet",
          "J'ai … ans"
        ],
        "explain": "\"ታላቅ እህቴ\" = my older sister.",
        "explainFr": "« ታላቅ እህቴ » = ma grande sœur."
      },
      {
        "id": "am-k3c7-m11",
        "type": "multiple-choice",
        "question": "Meron asks: \"አስር ሳህን ያምጡ።\" Give the right number.",
        "questionFr": "Meron demande : « አስር ሳህን ያምጡ። » Donne le bon nombre.",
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
          "line": "አስር ሳህን ያምጡ።",
          "npc": "woman",
          "count": "plate"
        }
      },
      {
        "id": "am-k3c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Fifteen\" in Amharic?",
        "questionFr": "Comment dit-on « Quinze » en amharique ?",
        "correctAnswer": "አስራ አምስት",
        "options": [
          "አስራ ሦስት",
          "አስራ ሁለት",
          "አስራ አምስት",
          "አስራ አንድ"
        ],
        "explain": "\"አስራ አምስት\" = Fifteen.",
        "explainFr": "« አስራ አምስት » = Quinze."
      },
      {
        "id": "am-k3c7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"Eighteen\" in Amharic?",
        "questionFr": "Comment dit-on « Dix-huit » en amharique ?",
        "correctAnswer": "አስራ ስምንት",
        "options": [
          "አስራ ስምንት",
          "ቁጥር",
          "አስራ ስድስት",
          "አስራ ሰባት"
        ],
        "explain": "\"አስራ ስምንት\" = Eighteen.",
        "explainFr": "« አስራ ስምንት » = Dix-huit."
      },
      {
        "id": "am-k3c7-m14",
        "type": "multiple-choice",
        "question": "How do you say \"Older (brother, sister)\" in Amharic?",
        "questionFr": "Comment dit-on « Aîné » en amharique ?",
        "correctAnswer": "ታላቅ",
        "options": [
          "ዕድሜዬ … ነው",
          "ዓመት",
          "ታላቅ",
          "ዕድሜዎ ስንት ነው?"
        ],
        "explain": "\"ታላቅ እህቴ\" = my older sister.",
        "explainFr": "« ታላቅ እህቴ » = ma grande sœur."
      },
      {
        "id": "am-k3c7-m15",
        "type": "multiple-choice",
        "question": "How do you say \"Gift\" in Amharic?",
        "questionFr": "Comment dit-on « Cadeau » en amharique ?",
        "correctAnswer": "ስጦታ",
        "options": [
          "ስጦታ",
          "ደስታ",
          "ልደት",
          "መልካም ልደት"
        ],
        "explain": "\"ስጦታ\" = Gift.",
        "explainFr": "« ስጦታ » = Cadeau."
      },
      {
        "id": "am-k3c7-m16",
        "type": "multiple-choice",
        "question": "Count on: አስራ አምስት, አስራ ስድስት, ...?",
        "questionFr": "Continue : አስራ አምስት, አስራ ስድስት, ... ?",
        "correctAnswer": "አስራ ሰባት",
        "options": [
          "አስራ ሰባት",
          "አስራ አራት",
          "ሃያ",
          "አስራ አንድ"
        ]
      },
      {
        "id": "am-k3c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Seventeen\" in Amharic?",
        "questionFr": "Comment dit-on « Dix-sept » en amharique ?",
        "correctAnswer": "አስራ ሰባት",
        "options": [
          "አስራ ሰባት",
          "አስራ ዘጠኝ",
          "እኛ",
          "ሃያ"
        ],
        "explain": "\"አስራ ሰባት\" = Seventeen.",
        "explainFr": "« አስራ ሰባት » = Dix-sept."
      },
      {
        "id": "am-k3c7-m18",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Amharic?",
        "questionFr": "Comment dit-on « Aujourd'hui » en amharique ?",
        "correctAnswer": "ዛሬ",
        "options": [
          "ልደት",
          "ዛሬ",
          "መልካም ልደት",
          "ዛሬ ልደቴ ነው"
        ],
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-k3c7-q20",
        "type": "multiple-choice",
        "question": "The teacher: \"መቁጠር ያውቃሉ!\" What does he say?",
        "questionFr": "L'enseignant : « መቁጠር ያውቃሉ ! » Que dit-il ?",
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
        "explain": "\"መቁጠር\" = to count, \"ያውቃሉ\" = you know.",
        "explainFr": "« መቁጠር » = compter, « ያውቃሉ » = vous savez.",
        "talk": {
          "who": "elder",
          "line": "መቁጠር ያውቃሉ!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-3
  // >>> stage-4 (art/lessons/amharic_stage4.py)
  {
    "id": "am-k4a-1",
    "stageId": "amharic-stage-4",
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "Weyzero Almaz's shop: what is for sale",
    "titleFr": "La boutique de Weyzero Almaz : ce qui est à vendre",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4a1-q1",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ሳሙና ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ሳሙና ይስጡኝ። »",
        "correctAnswer": "Give the soap",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le savon",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "\"ሳሙና\" = soap, \"ይስጡኝ\" = give me.",
        "explainFr": "« ሳሙና » = savon, « ይስጡኝ » = donnez-moi.",
        "act": {
          "scene": "shop",
          "line": "ሳሙና ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4a1-q2",
        "type": "multiple-choice",
        "question": "What does \"ሳሙና\" mean?",
        "questionFr": "Que veut dire « ሳሙና » ?",
        "correctAnswer": "Soap",
        "options": [
          "Soap",
          "Oil",
          "Sugar",
          "Rice"
        ],
        "correctAnswerFr": "Savon",
        "optionsFr": [
          "Savon",
          "Huile",
          "Sucre",
          "Riz"
        ],
        "explain": "\"ሳሙና\" = Soap.",
        "explainFr": "« ሳሙና » = Savon."
      },
      {
        "id": "am-k4a1-q3",
        "type": "multiple-choice",
        "question": "What does \"ዳቦ\" mean?",
        "questionFr": "Que veut dire « ዳቦ » ?",
        "correctAnswer": "Bread",
        "options": [
          "Soap",
          "Bread",
          "Rice",
          "Oil"
        ],
        "correctAnswerFr": "Pain",
        "optionsFr": [
          "Savon",
          "Pain",
          "Riz",
          "Huile"
        ],
        "explain": "\"ዳቦ\" = bread; a big round festive loaf is also called ዳቦ.",
        "explainFr": "« ዳቦ » = pain ; le grand pain rond des fêtes s'appelle aussi ዳቦ."
      },
      {
        "id": "am-k4a1-q4",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ዳቦ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Dawit : « ዳቦ ይስጡኝ። »",
        "correctAnswer": "Give the bread",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the rice",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne le pain",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne le riz",
          "Donne le sucre"
        ],
        "explain": "\"ዳቦ\" = bread.",
        "explainFr": "« ዳቦ » = pain.",
        "act": {
          "scene": "shop",
          "line": "ዳቦ ይስጡኝ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k4a1-q5",
        "type": "multiple-choice",
        "question": "What does \"እንቁላል\" mean?",
        "questionFr": "Que veut dire « እንቁላል » ?",
        "correctAnswer": "Egg",
        "options": [
          "Sugar",
          "Soap",
          "Bread",
          "Egg"
        ],
        "correctAnswerFr": "Œuf",
        "optionsFr": [
          "Sucre",
          "Savon",
          "Pain",
          "Œuf"
        ],
        "explain": "\"እንቁላል\" = Egg.",
        "explainFr": "« እንቁላል » = Œuf."
      },
      {
        "id": "am-k4a1-q6",
        "type": "multiple-choice",
        "question": "What does \"ዘይት\" mean?",
        "questionFr": "Que veut dire « ዘይት » ?",
        "correctAnswer": "Oil",
        "options": [
          "Egg",
          "Sugar",
          "Oil",
          "Shop"
        ],
        "correctAnswerFr": "Huile",
        "optionsFr": [
          "Œuf",
          "Sucre",
          "Huile",
          "Boutique"
        ],
        "explain": "\"ዘይት\" = Oil.",
        "explainFr": "« ዘይት » = Huile."
      },
      {
        "id": "am-k4a1-q7",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"እንቁላል እፈልጋለሁ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « እንቁላል እፈልጋለሁ። »",
        "correctAnswer": "Give the eggs",
        "options": [
          "Give the bread",
          "Give the eggs",
          "Give the oil",
          "Give the rice"
        ],
        "correctAnswerFr": "Donne les œufs",
        "optionsFr": [
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le riz"
        ],
        "explain": "\"እንቁላል\" = egg, \"እፈልጋለሁ\" = I want.",
        "explainFr": "« እንቁላል » = œuf, « እፈልጋለሁ » = je veux.",
        "act": {
          "scene": "shop",
          "line": "እንቁላል እፈልጋለሁ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4a1-q8",
        "type": "multiple-choice",
        "question": "What does \"ሩዝ\" mean?",
        "questionFr": "Que veut dire « ሩዝ » ?",
        "correctAnswer": "Rice",
        "options": [
          "Shop",
          "Egg",
          "Rice",
          "Sugar"
        ],
        "correctAnswerFr": "Riz",
        "optionsFr": [
          "Boutique",
          "Œuf",
          "Riz",
          "Sucre"
        ],
        "explain": "\"ሩዝ\" = Rice.",
        "explainFr": "« ሩዝ » = Riz."
      },
      {
        "id": "am-k4a1-q9",
        "type": "multiple-choice",
        "question": "What does \"ስኳር\" mean?",
        "questionFr": "Que veut dire « ስኳር » ?",
        "correctAnswer": "Sugar",
        "options": [
          "Sugar",
          "Rice",
          "Bread",
          "Shop"
        ],
        "correctAnswerFr": "Sucre",
        "optionsFr": [
          "Sucre",
          "Riz",
          "Pain",
          "Boutique"
        ],
        "explain": "Sugar goes in the coffee (ቡና) at the ceremony.",
        "explainFr": "Le sucre va dans le café (ቡና) de la cérémonie."
      },
      {
        "id": "am-k4a1-q10",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ዘይት ይስጡኝ፣ ልጄ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ዘይት ይስጡኝ፣ ልጄ። »",
        "correctAnswer": "Give the oil",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the oil",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne l'huile",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le sucre"
        ],
        "explain": "\"ዘይት\" = oil.",
        "explainFr": "« ዘይት » = huile.",
        "act": {
          "scene": "shop",
          "line": "ዘይት ይስጡኝ፣ ልጄ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4a1-q11",
        "type": "multiple-choice",
        "question": "What does \"ሱቅ\" mean?",
        "questionFr": "Que veut dire « ሱቅ » ?",
        "correctAnswer": "Shop",
        "options": [
          "Bread",
          "Rice",
          "Egg",
          "Shop"
        ],
        "correctAnswerFr": "Boutique",
        "optionsFr": [
          "Pain",
          "Riz",
          "Œuf",
          "Boutique"
        ],
        "explain": "\"ሱቅ\" = Shop.",
        "explainFr": "« ሱቅ » = Boutique."
      },
      {
        "id": "am-k4a1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Rice\" in Amharic?",
        "questionFr": "Comment dit-on « Riz » en amharique ?",
        "correctAnswer": "ሩዝ",
        "options": [
          "ሳሙና",
          "እንቁላል",
          "ስኳር",
          "ሩዝ"
        ],
        "explain": "\"ሩዝ\" = Rice.",
        "explainFr": "« ሩዝ » = Riz."
      },
      {
        "id": "am-k4a1-q13",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ሩዝ አለ? ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ሩዝ አለ? ይስጡኝ። »",
        "correctAnswer": "Give the rice",
        "options": [
          "Give the bread",
          "Give the oil",
          "Give the rice",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne le riz",
        "optionsFr": [
          "Donne le pain",
          "Donne l'huile",
          "Donne le riz",
          "Donne le sucre"
        ],
        "explain": "\"ሩዝ አለ?\" = is there rice?",
        "explainFr": "« ሩዝ አለ ? » = il y a du riz ?",
        "act": {
          "scene": "shop",
          "line": "ሩዝ አለ? ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4a1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Sugar\" in Amharic?",
        "questionFr": "Comment dit-on « Sucre » en amharique ?",
        "correctAnswer": "ስኳር",
        "options": [
          "እንቁላል",
          "ስኳር",
          "ሳሙና",
          "ዘይት"
        ],
        "explain": "Sugar goes in the coffee (ቡና) at the ceremony.",
        "explainFr": "Le sucre va dans le café (ቡና) de la cérémonie."
      },
      {
        "id": "am-k4a1-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Oil\" in Amharic?",
        "questionFr": "Comment dit-on « Huile » en amharique ?",
        "correctAnswer": "ዘይት",
        "options": [
          "ሳሙና",
          "ዘይት",
          "ሩዝ",
          "ዳቦ"
        ],
        "explain": "\"ዘይት\" = Oil.",
        "explainFr": "« ዘይት » = Huile."
      },
      {
        "id": "am-k4a1-q16",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ትንሽ ስኳር ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Dawit : « ትንሽ ስኳር ይስጡኝ። »",
        "correctAnswer": "Give the sugar",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the rice",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne le sucre",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne le riz",
          "Donne le sucre"
        ],
        "explain": "\"ትንሽ\" = a little, \"ስኳር\" = sugar.",
        "explainFr": "« ትንሽ » = un peu, « ስኳር » = sucre.",
        "act": {
          "scene": "shop",
          "line": "ትንሽ ስኳር ይስጡኝ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k4a1-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Soap\" in Amharic?",
        "questionFr": "Comment dit-on « Savon » en amharique ?",
        "correctAnswer": "ሳሙና",
        "options": [
          "ዘይት",
          "ሱቅ",
          "ሳሙና",
          "ዳቦ"
        ],
        "explain": "\"ሳሙና\" = Soap.",
        "explainFr": "« ሳሙና » = Savon."
      },
      {
        "id": "am-k4a1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Bread\" in Amharic?",
        "questionFr": "Comment dit-on « Pain » en amharique ?",
        "correctAnswer": "ዳቦ",
        "options": [
          "ሳሙና",
          "ሩዝ",
          "ዳቦ",
          "ዘይት"
        ],
        "explain": "\"ዳቦ\" = bread; a big round festive loaf is also called ዳቦ.",
        "explainFr": "« ዳቦ » = pain ; le grand pain rond des fêtes s'appelle aussi ዳቦ."
      },
      {
        "id": "am-k4a1-q19",
        "type": "multiple-choice",
        "question": "Weyzero Almaz says \"አመሰግናለሁ፣ ረዳኸኝ!\" to Dawit. What did he do?",
        "questionFr": "Weyzero Almaz dit « አመሰግናለሁ፣ ረዳኸኝ ! » à Dawit. Qu'a-t-il fait ?",
        "correctAnswer": "He helped her",
        "options": [
          "He helped her",
          "He cooked",
          "He sang",
          "He went home"
        ],
        "correctAnswerFr": "Il l'a aidée",
        "optionsFr": [
          "Il l'a aidée",
          "Il a cuisiné",
          "Il a chanté",
          "Il est rentré"
        ],
        "explain": "\"ረዳ\" = help; \"ረዳኸኝ\" = you helped me (to a boy).",
        "explainFr": "« ረዳ » = aider ; « ረዳኸኝ » = tu m'as aidée (à un garçon)."
      },
      {
        "id": "am-k4a1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Egg\" in Amharic?",
        "questionFr": "Comment dit-on « Œuf » en amharique ?",
        "correctAnswer": "እንቁላል",
        "options": [
          "ዳቦ",
          "ስኳር",
          "ሳሙና",
          "እንቁላል"
        ],
        "explain": "\"እንቁላል\" = Egg.",
        "explainFr": "« እንቁላል » = Œuf."
      }
    ]
  },
  {
    "id": "am-k4a-2",
    "stageId": "amharic-stage-4",
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "ቀይ, ነጭ, ጥቁር: colours",
    "titleFr": "ቀይ, ነጭ, ጥቁር : les couleurs",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4a2-q1",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ቀይ ብርጭቆ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ቀይ ብርጭቆ ይስጡኝ። »",
        "correctAnswer": "Give the red cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse rouge",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"ቀይ ብርጭቆ\" = a red glass: the colour comes first.",
        "explainFr": "« ቀይ ብርጭቆ » = un verre rouge : la couleur vient d'abord.",
        "act": {
          "scene": "shop",
          "line": "ቀይ ብርጭቆ ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4a2-q2",
        "type": "multiple-choice",
        "question": "What does \"ቀይ\" mean?",
        "questionFr": "Que veut dire « ቀይ » ?",
        "correctAnswer": "Red",
        "options": [
          "Yellow",
          "Glass, cup",
          "Red",
          "Green"
        ],
        "correctAnswerFr": "Rouge",
        "optionsFr": [
          "Jaune",
          "Verre",
          "Rouge",
          "Vert"
        ],
        "explain": "The colour comes BEFORE the thing: \"ቀይ ብርጭቆ\" = a red glass.",
        "explainFr": "La couleur vient AVANT la chose : « ቀይ ብርጭቆ » = un verre rouge."
      },
      {
        "id": "am-k4a2-q3",
        "type": "multiple-choice",
        "question": "What does \"ነጭ\" mean?",
        "questionFr": "Que veut dire « ነጭ » ?",
        "correctAnswer": "White",
        "options": [
          "Red",
          "Yellow",
          "Black",
          "White"
        ],
        "correctAnswerFr": "Blanc",
        "optionsFr": [
          "Rouge",
          "Jaune",
          "Noir",
          "Blanc"
        ],
        "explain": "\"ነጭ\" = White.",
        "explainFr": "« ነጭ » = Blanc."
      },
      {
        "id": "am-k4a2-q4",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ነጭ ብርጭቆ እፈልጋለሁ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ነጭ ብርጭቆ እፈልጋለሁ። »",
        "correctAnswer": "Give the white cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse blanche",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"ነጭ\" = white.",
        "explainFr": "« ነጭ » = blanc.",
        "act": {
          "scene": "shop",
          "line": "ነጭ ብርጭቆ እፈልጋለሁ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4a2-q5",
        "type": "multiple-choice",
        "question": "What does \"ጥቁር\" mean?",
        "questionFr": "Que veut dire « ጥቁር » ?",
        "correctAnswer": "Black",
        "options": [
          "Black",
          "Red",
          "Yellow",
          "Glass, cup"
        ],
        "correctAnswerFr": "Noir",
        "optionsFr": [
          "Noir",
          "Rouge",
          "Jaune",
          "Verre"
        ],
        "explain": "\"ጥቁር\" = Black.",
        "explainFr": "« ጥቁር » = Noir."
      },
      {
        "id": "am-k4a2-q6",
        "type": "multiple-choice",
        "question": "What does \"ቢጫ\" mean?",
        "questionFr": "Que veut dire « ቢጫ » ?",
        "correctAnswer": "Yellow",
        "options": [
          "Glass, cup",
          "Yellow",
          "Black",
          "White"
        ],
        "correctAnswerFr": "Jaune",
        "optionsFr": [
          "Verre",
          "Jaune",
          "Noir",
          "Blanc"
        ],
        "explain": "\"ቢጫ\" = Yellow.",
        "explainFr": "« ቢጫ » = Jaune."
      },
      {
        "id": "am-k4a2-q7",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ጥቁር ብርጭቆ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Dawit : « ጥቁር ብርጭቆ ይስጡኝ። »",
        "correctAnswer": "Give the black cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse noire",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"ጥቁር\" = black.",
        "explainFr": "« ጥቁር » = noir.",
        "act": {
          "scene": "shop",
          "line": "ጥቁር ብርጭቆ ይስጡኝ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k4a2-q8",
        "type": "multiple-choice",
        "question": "What does \"አረንጓዴ\" mean?",
        "questionFr": "Que veut dire « አረንጓዴ » ?",
        "correctAnswer": "Green",
        "options": [
          "Black",
          "Green",
          "Red",
          "White"
        ],
        "correctAnswerFr": "Vert",
        "optionsFr": [
          "Noir",
          "Vert",
          "Rouge",
          "Blanc"
        ],
        "explain": "\"አረንጓዴ\" = Green.",
        "explainFr": "« አረንጓዴ » = Vert."
      },
      {
        "id": "am-k4a2-q9",
        "type": "multiple-choice",
        "question": "What does \"ብርጭቆ\" mean?",
        "questionFr": "Que veut dire « ብርጭቆ » ?",
        "correctAnswer": "Glass, cup",
        "options": [
          "Black",
          "Red",
          "Glass, cup",
          "Yellow"
        ],
        "correctAnswerFr": "Verre",
        "optionsFr": [
          "Noir",
          "Rouge",
          "Verre",
          "Jaune"
        ],
        "explain": "\"ብርጭቆ\" = Glass, cup.",
        "explainFr": "« ብርጭቆ » = Verre."
      },
      {
        "id": "am-k4a2-q10",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ቢጫ ብርጭቆ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ቢጫ ብርጭቆ ይስጡኝ። »",
        "correctAnswer": "Give the yellow cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse jaune",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"ቢጫ\" = yellow.",
        "explainFr": "« ቢጫ » = jaune.",
        "act": {
          "scene": "shop",
          "line": "ቢጫ ብርጭቆ ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4a2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Green\" in Amharic?",
        "questionFr": "Comment dit-on « Vert » en amharique ?",
        "correctAnswer": "አረንጓዴ",
        "options": [
          "ብርጭቆ",
          "ቢጫ",
          "ነጭ",
          "አረንጓዴ"
        ],
        "explain": "\"አረንጓዴ\" = Green.",
        "explainFr": "« አረንጓዴ » = Vert."
      },
      {
        "id": "am-k4a2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Yellow\" in Amharic?",
        "questionFr": "Comment dit-on « Jaune » en amharique ?",
        "correctAnswer": "ቢጫ",
        "options": [
          "ቢጫ",
          "ጥቁር",
          "ብርጭቆ",
          "ነጭ"
        ],
        "explain": "\"ቢጫ\" = Yellow.",
        "explainFr": "« ቢጫ » = Jaune."
      },
      {
        "id": "am-k4a2-q13",
        "type": "multiple-choice",
        "question": "Ethiopia's flag is green, yellow and red, with a blue disc and a star. Which word is yellow?",
        "questionFr": "Le drapeau de l'Éthiopie est vert, jaune et rouge, avec un disque bleu et une étoile. Quel mot veut dire jaune ?",
        "correctAnswer": "ቢጫ",
        "options": [
          "ቢጫ",
          "ቀይ",
          "አረንጓዴ",
          "ጥቁር"
        ],
        "explain": "\"ሰንደቅ ዓላማ\" = the flag: አረንጓዴ (green), ቢጫ (yellow), ቀይ (red), and a ሰማያዊ (blue) disc.",
        "explainFr": "« ሰንደቅ ዓላማ » = le drapeau : አረንጓዴ (vert), ቢጫ (jaune), ቀይ (rouge) et un disque ሰማያዊ (bleu)."
      },
      {
        "id": "am-k4a2-q14",
        "type": "type-answer",
        "question": "Type \"Red\" in Amharic",
        "questionFr": "Écris « Rouge » en amharique",
        "correctAnswer": "ቀይ",
        "explain": "The colour comes BEFORE the thing: \"ቀይ ብርጭቆ\" = a red glass.",
        "explainFr": "La couleur vient AVANT la chose : « ቀይ ብርጭቆ » = un verre rouge."
      },
      {
        "id": "am-k4a2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"White\" in Amharic?",
        "questionFr": "Comment dit-on « Blanc » en amharique ?",
        "correctAnswer": "ነጭ",
        "options": [
          "ነጭ",
          "ቢጫ",
          "ቀይ",
          "ጥቁር"
        ],
        "explain": "\"ነጭ\" = White.",
        "explainFr": "« ነጭ » = Blanc."
      },
      {
        "id": "am-k4a2-q16",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ቀይ ብርጭቆ፣ ነጭ አይደለም።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ቀይ ብርጭቆ፣ ነጭ አይደለም። »",
        "correctAnswer": "Give the red cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse rouge",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"አይደለም\" = it is not: the red one, not the white one.",
        "explainFr": "« አይደለም » = ce n'est pas : le rouge, pas le blanc.",
        "act": {
          "scene": "shop",
          "line": "ቀይ ብርጭቆ፣ ነጭ አይደለም።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4a2-q17",
        "type": "type-answer",
        "question": "Type \"White\" in Amharic",
        "questionFr": "Écris « Blanc » en amharique",
        "correctAnswer": "ነጭ",
        "explain": "\"ነጭ\" = White.",
        "explainFr": "« ነጭ » = Blanc."
      },
      {
        "id": "am-k4a2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Glass, cup\" in Amharic?",
        "questionFr": "Comment dit-on « Verre » en amharique ?",
        "correctAnswer": "ብርጭቆ",
        "options": [
          "ጥቁር",
          "ቀይ",
          "አረንጓዴ",
          "ብርጭቆ"
        ],
        "explain": "\"ብርጭቆ\" = Glass, cup.",
        "explainFr": "« ብርጭቆ » = Verre."
      },
      {
        "id": "am-k4a2-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Red\" in Amharic?",
        "questionFr": "Comment dit-on « Rouge » en amharique ?",
        "correctAnswer": "ቀይ",
        "options": [
          "ብርጭቆ",
          "ነጭ",
          "ቀይ",
          "አረንጓዴ"
        ],
        "explain": "The colour comes BEFORE the thing: \"ቀይ ብርጭቆ\" = a red glass.",
        "explainFr": "La couleur vient AVANT la chose : « ቀይ ብርጭቆ » = un verre rouge."
      },
      {
        "id": "am-k4a2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Black\" in Amharic?",
        "questionFr": "Comment dit-on « Noir » en amharique ?",
        "correctAnswer": "ጥቁር",
        "options": [
          "ነጭ",
          "ቢጫ",
          "ጥቁር",
          "ብርጭቆ"
        ],
        "explain": "\"ጥቁር\" = Black.",
        "explainFr": "« ጥቁር » = Noir."
      }
    ]
  },
  {
    "id": "am-k4a-3",
    "stageId": "amharic-stage-4",
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "ብር: paying in birr",
    "titleFr": "ብር : payer en birr",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4a3-q1",
        "type": "multiple-choice",
        "question": "What does \"ብር\" mean?",
        "questionFr": "Que veut dire « ብር » ?",
        "correctAnswer": "Birr (money)",
        "options": [
          "Birr (money)",
          "Forty",
          "Change, answer",
          "Pay (polite)"
        ],
        "correctAnswerFr": "Birr (argent)",
        "optionsFr": [
          "Birr (argent)",
          "Quarante",
          "La monnaie, réponse",
          "Payez"
        ],
        "explain": "\"ብር\" = the birr, Ethiopia's money; the word also means silver.",
        "explainFr": "« ብር » = le birr, la monnaie éthiopienne ; le mot veut aussi dire argent (métal)."
      },
      {
        "id": "am-k4a3-q2",
        "type": "multiple-choice",
        "question": "Gash Tesfaye brought things for the shop and says: \"ሃያ ብር።\" Pay in 10-birr notes.",
        "questionFr": "Gash Tesfaye a livré la boutique et dit : « ሃያ ብር። » Paie en billets de 10 birr.",
        "correctAnswer": "20",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "\"ሃያ ብር\" = twenty birr: two 10-birr notes.",
        "explainFr": "« ሃያ ብር » = vingt birr : deux billets de 10.",
        "act": {
          "scene": "shop",
          "line": "ሃያ ብር።",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4a3-q3",
        "type": "multiple-choice",
        "question": "What does \"ሰላሳ\" mean?",
        "questionFr": "Que veut dire « ሰላሳ » ?",
        "correctAnswer": "Thirty",
        "options": [
          "Pay (polite)",
          "Birr (money)",
          "Fifty",
          "Thirty"
        ],
        "correctAnswerFr": "Trente",
        "optionsFr": [
          "Payez",
          "Birr (argent)",
          "Cinquante",
          "Trente"
        ],
        "explain": "\"ሰላሳ\" = Thirty.",
        "explainFr": "« ሰላሳ » = Trente."
      },
      {
        "id": "am-k4a3-q4",
        "type": "multiple-choice",
        "question": "What does \"አርባ\" mean?",
        "questionFr": "Que veut dire « አርባ » ?",
        "correctAnswer": "Forty",
        "options": [
          "Change, answer",
          "Pay (polite)",
          "Thirty",
          "Forty"
        ],
        "correctAnswerFr": "Quarante",
        "optionsFr": [
          "La monnaie, réponse",
          "Payez",
          "Trente",
          "Quarante"
        ],
        "explain": "\"አርባ\" = Forty.",
        "explainFr": "« አርባ » = Quarante."
      },
      {
        "id": "am-k4a3-q5",
        "type": "multiple-choice",
        "question": "What does \"ሃምሳ\" mean?",
        "questionFr": "Que veut dire « ሃምሳ » ?",
        "correctAnswer": "Fifty",
        "options": [
          "Fifty",
          "Pay (polite)",
          "Forty",
          "Change, answer"
        ],
        "correctAnswerFr": "Cinquante",
        "optionsFr": [
          "Cinquante",
          "Payez",
          "Quarante",
          "La monnaie, réponse"
        ],
        "explain": "\"ሃምሳ\" = Fifty.",
        "explainFr": "« ሃምሳ » = Cinquante."
      },
      {
        "id": "am-k4a3-q6",
        "type": "multiple-choice",
        "question": "Meron brought things for the shop and says: \"ሰላሳ ብር ይክፈሉ።\" Pay in 10-birr notes.",
        "questionFr": "Meron a livré la boutique et dit : « ሰላሳ ብር ይክፈሉ። » Paie en billets de 10 birr.",
        "correctAnswer": "30",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "\"ሰላሳ\" = thirty, \"ይክፈሉ\" = pay.",
        "explainFr": "« ሰላሳ » = trente, « ይክፈሉ » = payez.",
        "act": {
          "scene": "shop",
          "line": "ሰላሳ ብር ይክፈሉ።",
          "npc": "woman",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4a3-q7",
        "type": "multiple-choice",
        "question": "What does \"ይክፈሉ\" mean?",
        "questionFr": "Que veut dire « ይክፈሉ » ?",
        "correctAnswer": "Pay (polite)",
        "options": [
          "Fifty",
          "Pay (polite)",
          "Thirty",
          "Forty"
        ],
        "correctAnswerFr": "Payez",
        "optionsFr": [
          "Cinquante",
          "Payez",
          "Trente",
          "Quarante"
        ],
        "explain": "\"ይክፈሉ\" = Pay (polite).",
        "explainFr": "« ይክፈሉ » = Payez."
      },
      {
        "id": "am-k4a3-q8",
        "type": "multiple-choice",
        "question": "What does \"መልስ\" mean?",
        "questionFr": "Que veut dire « መልስ » ?",
        "correctAnswer": "Change, answer",
        "options": [
          "Fifty",
          "Pay (polite)",
          "Birr (money)",
          "Change, answer"
        ],
        "correctAnswerFr": "La monnaie, réponse",
        "optionsFr": [
          "Cinquante",
          "Payez",
          "Birr (argent)",
          "La monnaie, réponse"
        ],
        "explain": "\"መልስ\" = answer, and the change you get back.",
        "explainFr": "« መልስ » = réponse, et la monnaie qu'on vous rend."
      },
      {
        "id": "am-k4a3-q9",
        "type": "type-answer",
        "question": "Type \"Birr (money)\" in Amharic",
        "questionFr": "Écris « Birr (argent) » en amharique",
        "correctAnswer": "ብር",
        "explain": "\"ብር\" = the birr, Ethiopia's money; the word also means silver.",
        "explainFr": "« ብር » = le birr, la monnaie éthiopienne ; le mot veut aussi dire argent (métal)."
      },
      {
        "id": "am-k4a3-q10",
        "type": "multiple-choice",
        "question": "Dawit brought things for the shop and says: \"ሁሉም አርባ ብር።\" Pay in 10-birr notes.",
        "questionFr": "Dawit a livré la boutique et dit : « ሁሉም አርባ ብር። » Paie en billets de 10 birr.",
        "correctAnswer": "40",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "\"ሁሉም\" = all of it: forty birr.",
        "explainFr": "« ሁሉም » = le tout : quarante birr.",
        "act": {
          "scene": "shop",
          "line": "ሁሉም አርባ ብር።",
          "npc": "ugo",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4a3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Fifty\" in Amharic?",
        "questionFr": "Comment dit-on « Cinquante » en amharique ?",
        "correctAnswer": "ሃምሳ",
        "options": [
          "ይክፈሉ",
          "መልስ",
          "አርባ",
          "ሃምሳ"
        ],
        "explain": "\"ሃምሳ\" = Fifty.",
        "explainFr": "« ሃምሳ » = Cinquante."
      },
      {
        "id": "am-k4a3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Thirty\" in Amharic?",
        "questionFr": "Comment dit-on « Trente » en amharique ?",
        "correctAnswer": "ሰላሳ",
        "options": [
          "ብር",
          "ሰላሳ",
          "ሃምሳ",
          "አርባ"
        ],
        "explain": "\"ሰላሳ\" = Thirty.",
        "explainFr": "« ሰላሳ » = Trente."
      },
      {
        "id": "am-k4a3-q13",
        "type": "type-answer",
        "question": "Type \"Thirty\" in Amharic",
        "questionFr": "Écris « Trente » en amharique",
        "correctAnswer": "ሰላሳ",
        "explain": "\"ሰላሳ\" = Thirty.",
        "explainFr": "« ሰላሳ » = Trente."
      },
      {
        "id": "am-k4a3-q14",
        "type": "multiple-choice",
        "question": "Gash Tesfaye brought things for the shop and says: \"ሃምሳ ብር።\" Pay in 10-birr notes.",
        "questionFr": "Gash Tesfaye a livré la boutique et dit : « ሃምሳ ብር። » Paie en billets de 10 birr.",
        "correctAnswer": "50",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "\"ሃምሳ\" = fifty.",
        "explainFr": "« ሃምሳ » = cinquante.",
        "act": {
          "scene": "shop",
          "line": "ሃምሳ ብር።",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4a3-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Change, answer\" in Amharic?",
        "questionFr": "Comment dit-on « La monnaie, réponse » en amharique ?",
        "correctAnswer": "መልስ",
        "options": [
          "ሰላሳ",
          "ይክፈሉ",
          "ብር",
          "መልስ"
        ],
        "explain": "\"መልስ\" = answer, and the change you get back.",
        "explainFr": "« መልስ » = réponse, et la monnaie qu'on vous rend."
      },
      {
        "id": "am-k4a3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Forty\" in Amharic?",
        "questionFr": "Comment dit-on « Quarante » en amharique ?",
        "correctAnswer": "አርባ",
        "options": [
          "ሃምሳ",
          "አርባ",
          "መልስ",
          "ሰላሳ"
        ],
        "explain": "\"አርባ\" = Forty.",
        "explainFr": "« አርባ » = Quarante."
      },
      {
        "id": "am-k4a3-q17",
        "type": "multiple-choice",
        "question": "You paid too much. What do you ask for?",
        "questionFr": "Tu as trop payé. Que demandes-tu ?",
        "correctAnswer": "መልሱን ይስጡኝ",
        "options": [
          "መልሱን ይስጡኝ",
          "ሳሙና ይስጡኝ",
          "ይክፈሉ",
          "ዋጋው ስንት ነው?"
        ],
        "explain": "\"መልሱን\" = the change.",
        "explainFr": "« መልሱን » = la monnaie."
      },
      {
        "id": "am-k4a3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Pay (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Payez » en amharique ?",
        "correctAnswer": "ይክፈሉ",
        "options": [
          "ይክፈሉ",
          "ብር",
          "ሃምሳ",
          "አርባ"
        ],
        "explain": "\"ይክፈሉ\" = Pay (polite).",
        "explainFr": "« ይክፈሉ » = Payez."
      },
      {
        "id": "am-k4a3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Birr (money)\" in Amharic?",
        "questionFr": "Comment dit-on « Birr (argent) » en amharique ?",
        "correctAnswer": "ብር",
        "options": [
          "ብር",
          "ይክፈሉ",
          "ሃምሳ",
          "ሰላሳ"
        ],
        "explain": "\"ብር\" = the birr, Ethiopia's money; the word also means silver.",
        "explainFr": "« ብር » = le birr, la monnaie éthiopienne ; le mot veut aussi dire argent (métal)."
      },
      {
        "id": "am-k4a3-q20",
        "type": "type-answer",
        "question": "Type \"Forty\" in Amharic",
        "questionFr": "Écris « Quarante » en amharique",
        "correctAnswer": "አርባ",
        "explain": "\"አርባ\" = Forty.",
        "explainFr": "« አርባ » = Quarante."
      }
    ]
  },
  {
    "id": "am-k4a-4",
    "stageId": "amharic-stage-4",
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "ላይ, ውስጥ, ስር: on, in, under",
    "titleFr": "ላይ, ውስጥ, ስር : sur, dans, sous",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4a4-q1",
        "type": "multiple-choice",
        "question": "What does \"ያስቀምጡ\" mean?",
        "questionFr": "Que veut dire « ያስቀምጡ » ?",
        "correctAnswer": "Put (polite)",
        "options": [
          "Put (polite)",
          "In, inside",
          "Chair, bench",
          "Table"
        ],
        "correctAnswerFr": "Posez",
        "optionsFr": [
          "Posez",
          "Dans",
          "Chaise, banc",
          "Table"
        ],
        "explain": "\"ያስቀምጡ\" = Put (polite).",
        "explainFr": "« ያስቀምጡ » = Posez."
      },
      {
        "id": "am-k4a4-q2",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ሳሙናውን ጠረጴዛው ላይ ያስቀምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ሳሙናውን ጠረጴዛው ላይ ያስቀምጡ። »",
        "correctAnswer": "Put the soap on the table",
        "options": [
          "Put the soap on the table",
          "Put the soap in the basket",
          "Put the soap under the bench",
          "Put the bread on the table"
        ],
        "correctAnswerFr": "Mets le savon sur la table",
        "optionsFr": [
          "Mets le savon sur la table",
          "Mets le savon dans le panier",
          "Mets le savon sous le banc",
          "Mets le pain sur la table"
        ],
        "explain": "\"ጠረጴዛው ላይ\" = on the table.",
        "explainFr": "« ጠረጴዛው ላይ » = sur la table.",
        "act": {
          "scene": "shop",
          "line": "ሳሙናውን ጠረጴዛው ላይ ያስቀምጡ።",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "am-k4a4-q3",
        "type": "multiple-choice",
        "question": "What does \"ላይ\" mean?",
        "questionFr": "Que veut dire « ላይ » ?",
        "correctAnswer": "On",
        "options": [
          "Table",
          "On",
          "In, inside",
          "Put (polite)"
        ],
        "correctAnswerFr": "Sur",
        "optionsFr": [
          "Table",
          "Sur",
          "Dans",
          "Posez"
        ],
        "explain": "\"ጠረጴዛው ላይ\" = on the table: the place word comes AFTER the thing.",
        "explainFr": "« ጠረጴዛው ላይ » = sur la table : le mot de lieu vient APRÈS la chose."
      },
      {
        "id": "am-k4a4-q4",
        "type": "multiple-choice",
        "question": "What does \"ውስጥ\" mean?",
        "questionFr": "Que veut dire « ውስጥ » ?",
        "correctAnswer": "In, inside",
        "options": [
          "Under",
          "Put (polite)",
          "Table",
          "In, inside"
        ],
        "correctAnswerFr": "Dans",
        "optionsFr": [
          "Sous",
          "Posez",
          "Table",
          "Dans"
        ],
        "explain": "\"በቅርጫቱ ውስጥ\" = in the basket.",
        "explainFr": "« በቅርጫቱ ውስጥ » = dans le panier."
      },
      {
        "id": "am-k4a4-q5",
        "type": "multiple-choice",
        "question": "What does \"ስር\" mean?",
        "questionFr": "Que veut dire « ስር » ?",
        "correctAnswer": "Under",
        "options": [
          "Put (polite)",
          "Under",
          "In, inside",
          "On"
        ],
        "correctAnswerFr": "Sous",
        "optionsFr": [
          "Posez",
          "Sous",
          "Dans",
          "Sur"
        ],
        "explain": "\"ከወንበሩ ስር\" = under the bench.",
        "explainFr": "« ከወንበሩ ስር » = sous le banc."
      },
      {
        "id": "am-k4a4-q6",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ዳቦውን በቅርጫቱ ውስጥ ያስቀምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ዳቦውን በቅርጫቱ ውስጥ ያስቀምጡ። »",
        "correctAnswer": "Put the bread in the basket",
        "options": [
          "Put the bread on the table",
          "Put the bread in the basket",
          "Put the bread under the bench",
          "Put the eggs in the basket"
        ],
        "correctAnswerFr": "Mets le pain dans le panier",
        "optionsFr": [
          "Mets le pain sur la table",
          "Mets le pain dans le panier",
          "Mets le pain sous le banc",
          "Mets les œufs dans le panier"
        ],
        "explain": "\"በቅርጫቱ ውስጥ\" = in the basket.",
        "explainFr": "« በቅርጫቱ ውስጥ » = dans le panier.",
        "act": {
          "scene": "shop",
          "line": "ዳቦውን በቅርጫቱ ውስጥ ያስቀምጡ።",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "am-k4a4-q7",
        "type": "multiple-choice",
        "question": "What does \"ወንበር\" mean?",
        "questionFr": "Que veut dire « ወንበር » ?",
        "correctAnswer": "Chair, bench",
        "options": [
          "Table",
          "In, inside",
          "On",
          "Chair, bench"
        ],
        "correctAnswerFr": "Chaise, banc",
        "optionsFr": [
          "Table",
          "Dans",
          "Sur",
          "Chaise, banc"
        ],
        "explain": "\"ወንበር\" = Chair, bench.",
        "explainFr": "« ወንበር » = Chaise, banc."
      },
      {
        "id": "am-k4a4-q8",
        "type": "multiple-choice",
        "question": "What does \"ጠረጴዛ\" mean?",
        "questionFr": "Que veut dire « ጠረጴዛ » ?",
        "correctAnswer": "Table",
        "options": [
          "On",
          "Chair, bench",
          "In, inside",
          "Table"
        ],
        "correctAnswerFr": "Table",
        "optionsFr": [
          "Sur",
          "Chaise, banc",
          "Dans",
          "Table"
        ],
        "explain": "\"ጠረጴዛ\" = Table.",
        "explainFr": "« ጠረጴዛ » = Table."
      },
      {
        "id": "am-k4a4-q9",
        "type": "multiple-choice",
        "question": "How do you say \"On\" in Amharic?",
        "questionFr": "Comment dit-on « Sur » en amharique ?",
        "correctAnswer": "ላይ",
        "options": [
          "ላይ",
          "ውስጥ",
          "ወንበር",
          "ያስቀምጡ"
        ],
        "explain": "\"ጠረጴዛው ላይ\" = on the table: the place word comes AFTER the thing.",
        "explainFr": "« ጠረጴዛው ላይ » = sur la table : le mot de lieu vient APRÈS la chose."
      },
      {
        "id": "am-k4a4-q10",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye says: \"ዘይቱን ከወንበሩ ስር ያስቀምጡ።\"",
        "questionFr": "Fais ce que dit Gash Tesfaye : « ዘይቱን ከወንበሩ ስር ያስቀምጡ። »",
        "correctAnswer": "Put the oil under the bench",
        "options": [
          "Put the oil on the table",
          "Put the oil in the basket",
          "Put the oil under the bench",
          "Put the rice under the bench"
        ],
        "correctAnswerFr": "Mets l'huile sous le banc",
        "optionsFr": [
          "Mets l'huile sur la table",
          "Mets l'huile dans le panier",
          "Mets l'huile sous le banc",
          "Mets le riz sous le banc"
        ],
        "explain": "\"ከወንበሩ ስር\" = under the bench.",
        "explainFr": "« ከወንበሩ ስር » = sous le banc.",
        "act": {
          "scene": "shop",
          "line": "ዘይቱን ከወንበሩ ስር ያስቀምጡ።",
          "npc": "elder",
          "put": true
        }
      },
      {
        "id": "am-k4a4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Under\" in Amharic?",
        "questionFr": "Comment dit-on « Sous » en amharique ?",
        "correctAnswer": "ስር",
        "options": [
          "ላይ",
          "ስር",
          "ጠረጴዛ",
          "ያስቀምጡ"
        ],
        "explain": "\"ከወንበሩ ስር\" = under the bench.",
        "explainFr": "« ከወንበሩ ስር » = sous le banc."
      },
      {
        "id": "am-k4a4-q12",
        "type": "type-answer",
        "question": "Type \"In, inside\" in Amharic",
        "questionFr": "Écris « Dans » en amharique",
        "correctAnswer": "ውስጥ",
        "explain": "\"በቅርጫቱ ውስጥ\" = in the basket.",
        "explainFr": "« በቅርጫቱ ውስጥ » = dans le panier."
      },
      {
        "id": "am-k4a4-q13",
        "type": "multiple-choice",
        "question": "How do you say \"Put (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Posez » en amharique ?",
        "correctAnswer": "ያስቀምጡ",
        "options": [
          "ላይ",
          "ወንበር",
          "ያስቀምጡ",
          "ጠረጴዛ"
        ],
        "explain": "\"ያስቀምጡ\" = Put (polite).",
        "explainFr": "« ያስቀምጡ » = Posez."
      },
      {
        "id": "am-k4a4-q14",
        "type": "multiple-choice",
        "question": "Do what Dawit says: \"እንቁላሉን ጠረጴዛው ላይ ያስቀምጡ፣ ቀስ ብለው!\"",
        "questionFr": "Fais ce que dit Dawit : « እንቁላሉን ጠረጴዛው ላይ ያስቀምጡ፣ ቀስ ብለው! »",
        "correctAnswer": "Put the eggs on the table",
        "options": [
          "Put the eggs on the table",
          "Put the eggs in the basket",
          "Put the eggs under the bench",
          "Put the sugar on the table"
        ],
        "correctAnswerFr": "Mets les œufs sur la table",
        "optionsFr": [
          "Mets les œufs sur la table",
          "Mets les œufs dans le panier",
          "Mets les œufs sous le banc",
          "Mets le sucre sur la table"
        ],
        "explain": "The eggs on the table: slowly (\"ቀስ ብለው\")!",
        "explainFr": "Les œufs sur la table : doucement (« ቀስ ብለው ») !",
        "act": {
          "scene": "shop",
          "line": "እንቁላሉን ጠረጴዛው ላይ ያስቀምጡ፣ ቀስ ብለው!",
          "npc": "ugo",
          "put": true
        }
      },
      {
        "id": "am-k4a4-q15",
        "type": "type-answer",
        "question": "Type \"On\" in Amharic",
        "questionFr": "Écris « Sur » en amharique",
        "correctAnswer": "ላይ",
        "explain": "\"ጠረጴዛው ላይ\" = on the table: the place word comes AFTER the thing.",
        "explainFr": "« ጠረጴዛው ላይ » = sur la table : le mot de lieu vient APRÈS la chose."
      },
      {
        "id": "am-k4a4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"In, inside\" in Amharic?",
        "questionFr": "Comment dit-on « Dans » en amharique ?",
        "correctAnswer": "ውስጥ",
        "options": [
          "ወንበር",
          "ውስጥ",
          "ስር",
          "ጠረጴዛ"
        ],
        "explain": "\"በቅርጫቱ ውስጥ\" = in the basket.",
        "explainFr": "« በቅርጫቱ ውስጥ » = dans le panier."
      },
      {
        "id": "am-k4a4-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Chair, bench\" in Amharic?",
        "questionFr": "Comment dit-on « Chaise, banc » en amharique ?",
        "correctAnswer": "ወንበር",
        "options": [
          "ወንበር",
          "ላይ",
          "ጠረጴዛ",
          "ውስጥ"
        ],
        "explain": "\"ወንበር\" = Chair, bench.",
        "explainFr": "« ወንበር » = Chaise, banc."
      },
      {
        "id": "am-k4a4-q18",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ስኳሩን በቅርጫቱ ውስጥ ያስቀምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ስኳሩን በቅርጫቱ ውስጥ ያስቀምጡ። »",
        "correctAnswer": "Put the sugar in the basket",
        "options": [
          "Put the soap in the basket",
          "Put the sugar on the table",
          "Put the sugar in the basket",
          "Put the sugar under the bench"
        ],
        "correctAnswerFr": "Mets le sucre dans le panier",
        "optionsFr": [
          "Mets le savon dans le panier",
          "Mets le sucre sur la table",
          "Mets le sucre dans le panier",
          "Mets le sucre sous le banc"
        ],
        "explain": "Sugar in the basket.",
        "explainFr": "Le sucre dans le panier.",
        "act": {
          "scene": "shop",
          "line": "ስኳሩን በቅርጫቱ ውስጥ ያስቀምጡ።",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "am-k4a4-q19",
        "type": "type-answer",
        "question": "Type \"Put (polite)\" in Amharic",
        "questionFr": "Écris « Posez » en amharique",
        "correctAnswer": "ያስቀምጡ",
        "explain": "\"ያስቀምጡ\" = Put (polite).",
        "explainFr": "« ያስቀምጡ » = Posez."
      },
      {
        "id": "am-k4a4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Table\" in Amharic?",
        "questionFr": "Comment dit-on « Table » en amharique ?",
        "correctAnswer": "ጠረጴዛ",
        "options": [
          "ወንበር",
          "ስር",
          "ጠረጴዛ",
          "ላይ"
        ],
        "explain": "\"ጠረጴዛ\" = Table.",
        "explainFr": "« ጠረጴዛ » = Table."
      }
    ]
  },
  {
    "id": "am-k4a-5",
    "stageId": "amharic-stage-4",
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the shop chest",
    "titleFr": "Révision : le coffre de la boutique",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4a5-q1",
        "type": "multiple-choice",
        "question": "What does \"ሩዝ\" mean?",
        "questionFr": "Que veut dire « ሩዝ » ?",
        "correctAnswer": "Rice",
        "options": [
          "Shop",
          "Egg",
          "Rice",
          "Sugar"
        ],
        "correctAnswerFr": "Riz",
        "optionsFr": [
          "Boutique",
          "Œuf",
          "Riz",
          "Sucre"
        ],
        "explain": "\"ሩዝ\" = Rice.",
        "explainFr": "« ሩዝ » = Riz."
      },
      {
        "id": "am-k4a5-q2",
        "type": "multiple-choice",
        "question": "What does \"ስኳር\" mean?",
        "questionFr": "Que veut dire « ስኳር » ?",
        "correctAnswer": "Sugar",
        "options": [
          "Sugar",
          "Rice",
          "Bread",
          "Shop"
        ],
        "correctAnswerFr": "Sucre",
        "optionsFr": [
          "Sucre",
          "Riz",
          "Pain",
          "Boutique"
        ],
        "explain": "Sugar goes in the coffee (ቡና) at the ceremony.",
        "explainFr": "Le sucre va dans le café (ቡና) de la cérémonie."
      },
      {
        "id": "am-k4a5-q3",
        "type": "type-answer",
        "question": "Type \"White\" in Amharic",
        "questionFr": "Écris « Blanc » en amharique",
        "correctAnswer": "ነጭ",
        "explain": "\"ነጭ\" = White.",
        "explainFr": "« ነጭ » = Blanc."
      },
      {
        "id": "am-k4a5-q4",
        "type": "multiple-choice",
        "question": "What does \"ሰላሳ\" mean?",
        "questionFr": "Que veut dire « ሰላሳ » ?",
        "correctAnswer": "Thirty",
        "options": [
          "Pay (polite)",
          "Birr (money)",
          "Fifty",
          "Thirty"
        ],
        "correctAnswerFr": "Trente",
        "optionsFr": [
          "Payez",
          "Birr (argent)",
          "Cinquante",
          "Trente"
        ],
        "explain": "\"ሰላሳ\" = Thirty.",
        "explainFr": "« ሰላሳ » = Trente."
      },
      {
        "id": "am-k4a5-q5",
        "type": "multiple-choice",
        "question": "Gash Tesfaye brought things for the shop and says: \"ሃያ ብር።\" Pay in 10-birr notes.",
        "questionFr": "Gash Tesfaye a livré la boutique et dit : « ሃያ ብር። » Paie en billets de 10 birr.",
        "correctAnswer": "20",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "\"ሃያ ብር\" = twenty birr: two 10-birr notes.",
        "explainFr": "« ሃያ ብር » = vingt birr : deux billets de 10.",
        "act": {
          "scene": "shop",
          "line": "ሃያ ብር።",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4a5-q6",
        "type": "multiple-choice",
        "question": "What does \"ያስቀምጡ\" mean?",
        "questionFr": "Que veut dire « ያስቀምጡ » ?",
        "correctAnswer": "Put (polite)",
        "options": [
          "Put (polite)",
          "In, inside",
          "Chair, bench",
          "Table"
        ],
        "correctAnswerFr": "Posez",
        "optionsFr": [
          "Posez",
          "Dans",
          "Chaise, banc",
          "Table"
        ],
        "explain": "\"ያስቀምጡ\" = Put (polite).",
        "explainFr": "« ያስቀምጡ » = Posez."
      },
      {
        "id": "am-k4a5-q7",
        "type": "multiple-choice",
        "question": "What does \"ላይ\" mean?",
        "questionFr": "Que veut dire « ላይ » ?",
        "correctAnswer": "On",
        "options": [
          "Table",
          "On",
          "In, inside",
          "Put (polite)"
        ],
        "correctAnswerFr": "Sur",
        "optionsFr": [
          "Table",
          "Sur",
          "Dans",
          "Posez"
        ],
        "explain": "\"ጠረጴዛው ላይ\" = on the table: the place word comes AFTER the thing.",
        "explainFr": "« ጠረጴዛው ላይ » = sur la table : le mot de lieu vient APRÈS la chose."
      },
      {
        "id": "am-k4a5-q8",
        "type": "multiple-choice",
        "question": "What does \"ዘይት\" mean?",
        "questionFr": "Que veut dire « ዘይት » ?",
        "correctAnswer": "Oil",
        "options": [
          "Egg",
          "Sugar",
          "Oil",
          "Shop"
        ],
        "correctAnswerFr": "Huile",
        "optionsFr": [
          "Œuf",
          "Sucre",
          "Huile",
          "Boutique"
        ],
        "explain": "\"ዘይት\" = Oil.",
        "explainFr": "« ዘይት » = Huile."
      },
      {
        "id": "am-k4a5-q9",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ነጭ ብርጭቆ እፈልጋለሁ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ነጭ ብርጭቆ እፈልጋለሁ። »",
        "correctAnswer": "Give the white cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse blanche",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"ነጭ\" = white.",
        "explainFr": "« ነጭ » = blanc.",
        "act": {
          "scene": "shop",
          "line": "ነጭ ብርጭቆ እፈልጋለሁ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4a5-q10",
        "type": "multiple-choice",
        "question": "What does \"ብርጭቆ\" mean?",
        "questionFr": "Que veut dire « ብርጭቆ » ?",
        "correctAnswer": "Glass, cup",
        "options": [
          "Black",
          "Red",
          "Glass, cup",
          "Yellow"
        ],
        "correctAnswerFr": "Verre",
        "optionsFr": [
          "Noir",
          "Rouge",
          "Verre",
          "Jaune"
        ],
        "explain": "\"ብርጭቆ\" = Glass, cup.",
        "explainFr": "« ብርጭቆ » = Verre."
      },
      {
        "id": "am-k4a5-q11",
        "type": "multiple-choice",
        "question": "What does \"ቢጫ\" mean?",
        "questionFr": "Que veut dire « ቢጫ » ?",
        "correctAnswer": "Yellow",
        "options": [
          "Glass, cup",
          "Yellow",
          "Black",
          "White"
        ],
        "correctAnswerFr": "Jaune",
        "optionsFr": [
          "Verre",
          "Jaune",
          "Noir",
          "Blanc"
        ],
        "explain": "\"ቢጫ\" = Yellow.",
        "explainFr": "« ቢጫ » = Jaune."
      },
      {
        "id": "am-k4a5-q12",
        "type": "multiple-choice",
        "question": "What does \"ይክፈሉ\" mean?",
        "questionFr": "Que veut dire « ይክፈሉ » ?",
        "correctAnswer": "Pay (polite)",
        "options": [
          "Fifty",
          "Pay (polite)",
          "Thirty",
          "Forty"
        ],
        "correctAnswerFr": "Payez",
        "optionsFr": [
          "Cinquante",
          "Payez",
          "Trente",
          "Quarante"
        ],
        "explain": "\"ይክፈሉ\" = Pay (polite).",
        "explainFr": "« ይክፈሉ » = Payez."
      },
      {
        "id": "am-k4a5-q13",
        "type": "type-answer",
        "question": "Type \"In, inside\" in Amharic",
        "questionFr": "Écris « Dans » en amharique",
        "correctAnswer": "ውስጥ",
        "explain": "\"በቅርጫቱ ውስጥ\" = in the basket.",
        "explainFr": "« በቅርጫቱ ውስጥ » = dans le panier."
      },
      {
        "id": "am-k4a5-q14",
        "type": "multiple-choice",
        "question": "What does \"ውስጥ\" mean?",
        "questionFr": "Que veut dire « ውስጥ » ?",
        "correctAnswer": "In, inside",
        "options": [
          "Under",
          "Put (polite)",
          "Table",
          "In, inside"
        ],
        "correctAnswerFr": "Dans",
        "optionsFr": [
          "Sous",
          "Posez",
          "Table",
          "Dans"
        ],
        "explain": "\"በቅርጫቱ ውስጥ\" = in the basket.",
        "explainFr": "« በቅርጫቱ ውስጥ » = dans le panier."
      },
      {
        "id": "am-k4a5-q15",
        "type": "multiple-choice",
        "question": "What does \"መልስ\" mean?",
        "questionFr": "Que veut dire « መልስ » ?",
        "correctAnswer": "Change, answer",
        "options": [
          "Fifty",
          "Pay (polite)",
          "Birr (money)",
          "Change, answer"
        ],
        "correctAnswerFr": "La monnaie, réponse",
        "optionsFr": [
          "Cinquante",
          "Payez",
          "Birr (argent)",
          "La monnaie, réponse"
        ],
        "explain": "\"መልስ\" = answer, and the change you get back.",
        "explainFr": "« መልስ » = réponse, et la monnaie qu'on vous rend."
      },
      {
        "id": "am-k4a5-q16",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ዳቦውን በቅርጫቱ ውስጥ ያስቀምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ዳቦውን በቅርጫቱ ውስጥ ያስቀምጡ። »",
        "correctAnswer": "Put the bread in the basket",
        "options": [
          "Put the bread on the table",
          "Put the bread in the basket",
          "Put the bread under the bench",
          "Put the eggs in the basket"
        ],
        "correctAnswerFr": "Mets le pain dans le panier",
        "optionsFr": [
          "Mets le pain sur la table",
          "Mets le pain dans le panier",
          "Mets le pain sous le banc",
          "Mets les œufs dans le panier"
        ],
        "explain": "\"በቅርጫቱ ውስጥ\" = in the basket.",
        "explainFr": "« በቅርጫቱ ውስጥ » = dans le panier.",
        "act": {
          "scene": "shop",
          "line": "ዳቦውን በቅርጫቱ ውስጥ ያስቀምጡ።",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "am-k4a5-q17",
        "type": "multiple-choice",
        "question": "What does \"ሱቅ\" mean?",
        "questionFr": "Que veut dire « ሱቅ » ?",
        "correctAnswer": "Shop",
        "options": [
          "Bread",
          "Rice",
          "Egg",
          "Shop"
        ],
        "correctAnswerFr": "Boutique",
        "optionsFr": [
          "Pain",
          "Riz",
          "Œuf",
          "Boutique"
        ],
        "explain": "\"ሱቅ\" = Shop.",
        "explainFr": "« ሱቅ » = Boutique."
      },
      {
        "id": "am-k4a5-q18",
        "type": "multiple-choice",
        "question": "What does \"ነጭ\" mean?",
        "questionFr": "Que veut dire « ነጭ » ?",
        "correctAnswer": "White",
        "options": [
          "Red",
          "Yellow",
          "Black",
          "White"
        ],
        "correctAnswerFr": "Blanc",
        "optionsFr": [
          "Rouge",
          "Jaune",
          "Noir",
          "Blanc"
        ],
        "explain": "\"ነጭ\" = White.",
        "explainFr": "« ነጭ » = Blanc."
      },
      {
        "id": "am-k4a5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Forty\" in Amharic?",
        "questionFr": "Comment dit-on « Quarante » en amharique ?",
        "correctAnswer": "አርባ",
        "options": [
          "ሃምሳ",
          "አርባ",
          "መልስ",
          "ሰላሳ"
        ],
        "explain": "\"አርባ\" = Forty.",
        "explainFr": "« አርባ » = Quarante."
      },
      {
        "id": "am-k4a5-q20",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ዘይት ይስጡኝ፣ ልጄ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ዘይት ይስጡኝ፣ ልጄ። »",
        "correctAnswer": "Give the oil",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the oil",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne l'huile",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le sucre"
        ],
        "explain": "\"ዘይት\" = oil.",
        "explainFr": "« ዘይት » = huile.",
        "act": {
          "scene": "shop",
          "line": "ዘይት ይስጡኝ፣ ልጄ።",
          "npc": "elder"
        }
      }
    ]
  },
  {
    "id": "am-k4a-6",
    "stageId": "amharic-stage-4",
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A day at the shop",
    "titleFr": "Une journée à la boutique",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4a6-q1",
        "type": "multiple-choice",
        "question": "Meron opens Weyzero Almaz's shop: \"እንደምን አደሩ! ይርዱኝ።\" What does she want?",
        "questionFr": "Meron ouvre la boutique de Weyzero Almaz : « እንደምን አደሩ ! ይርዱኝ። » Que veut-elle ?",
        "correctAnswer": "Help",
        "options": [
          "Help",
          "Money",
          "Water",
          "A song"
        ],
        "correctAnswerFr": "De l'aide",
        "optionsFr": [
          "De l'aide",
          "De l'argent",
          "De l'eau",
          "Une chanson"
        ],
        "talk": {
          "who": "ada",
          "line": "እንደምን አደሩ! ይርዱኝ።",
          "wave": true
        }
      },
      {
        "id": "am-k4a6-q2",
        "type": "multiple-choice",
        "question": "What does \"ሰላሳ\" mean?",
        "questionFr": "Que veut dire « ሰላሳ » ?",
        "correctAnswer": "Thirty",
        "options": [
          "Pay (polite)",
          "Birr (money)",
          "Fifty",
          "Thirty"
        ],
        "correctAnswerFr": "Trente",
        "optionsFr": [
          "Payez",
          "Birr (argent)",
          "Cinquante",
          "Trente"
        ],
        "explain": "\"ሰላሳ\" = Thirty.",
        "explainFr": "« ሰላሳ » = Trente."
      },
      {
        "id": "am-k4a6-q3",
        "type": "multiple-choice",
        "question": "Ethiopia's flag is green, yellow and red, with a blue disc and a star. Which word is yellow?",
        "questionFr": "Le drapeau de l'Éthiopie est vert, jaune et rouge, avec un disque bleu et une étoile. Quel mot veut dire jaune ?",
        "correctAnswer": "ቢጫ",
        "options": [
          "ቢጫ",
          "ቀይ",
          "አረንጓዴ",
          "ጥቁር"
        ],
        "explain": "\"ሰንደቅ ዓላማ\" = the flag: አረንጓዴ (green), ቢጫ (yellow), ቀይ (red), and a ሰማያዊ (blue) disc.",
        "explainFr": "« ሰንደቅ ዓላማ » = le drapeau : አረንጓዴ (vert), ቢጫ (jaune), ቀይ (rouge) et un disque ሰማያዊ (bleu)."
      },
      {
        "id": "am-k4a6-q4",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ዳቦ እና እንቁላል… መጀመሪያ ዳቦ።\"",
        "questionFr": "Fais ce que demande Dawit : « ዳቦ እና እንቁላል… መጀመሪያ ዳቦ። »",
        "correctAnswer": "Give the bread",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le pain",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "Bread first (\"መጀመሪያ\" = first).",
        "explainFr": "Le pain d'abord (« መጀመሪያ » = d'abord).",
        "act": {
          "scene": "shop",
          "line": "ዳቦ እና እንቁላል… መጀመሪያ ዳቦ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k4a6-q5",
        "type": "multiple-choice",
        "question": "What does \"አርባ\" mean?",
        "questionFr": "Que veut dire « አርባ » ?",
        "correctAnswer": "Forty",
        "options": [
          "Change, answer",
          "Pay (polite)",
          "Thirty",
          "Forty"
        ],
        "correctAnswerFr": "Quarante",
        "optionsFr": [
          "La monnaie, réponse",
          "Payez",
          "Trente",
          "Quarante"
        ],
        "explain": "\"አርባ\" = Forty.",
        "explainFr": "« አርባ » = Quarante."
      },
      {
        "id": "am-k4a6-q6",
        "type": "type-answer",
        "question": "Type \"Put (polite)\" in Amharic",
        "questionFr": "Écris « Posez » en amharique",
        "correctAnswer": "ያስቀምጡ",
        "explain": "\"ያስቀምጡ\" = Put (polite).",
        "explainFr": "« ያስቀምጡ » = Posez."
      },
      {
        "id": "am-k4a6-q7",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ቢጫ ብርጭቆ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ቢጫ ብርጭቆ። »",
        "correctAnswer": "Give the yellow cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse jaune",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "The yellow glass.",
        "explainFr": "Le verre jaune.",
        "act": {
          "scene": "shop",
          "line": "ቢጫ ብርጭቆ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4a6-q8",
        "type": "multiple-choice",
        "question": "How do you say \"Bread\" in Amharic?",
        "questionFr": "Comment dit-on « Pain » en amharique ?",
        "correctAnswer": "ዳቦ",
        "options": [
          "ሳሙና",
          "ሩዝ",
          "ዳቦ",
          "ዘይት"
        ],
        "explain": "\"ዳቦ\" = bread; a big round festive loaf is also called ዳቦ.",
        "explainFr": "« ዳቦ » = pain ; le grand pain rond des fêtes s'appelle aussi ዳቦ."
      },
      {
        "id": "am-k4a6-q9",
        "type": "multiple-choice",
        "question": "What does \"ስር\" mean?",
        "questionFr": "Que veut dire « ስር » ?",
        "correctAnswer": "Under",
        "options": [
          "Put (polite)",
          "Under",
          "In, inside",
          "On"
        ],
        "correctAnswerFr": "Sous",
        "optionsFr": [
          "Posez",
          "Sous",
          "Dans",
          "Sur"
        ],
        "explain": "\"ከወንበሩ ስር\" = under the bench.",
        "explainFr": "« ከወንበሩ ስር » = sous le banc."
      },
      {
        "id": "am-k4a6-q10",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ሩዙን በቅርጫቱ ውስጥ ያስቀምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ሩዙን በቅርጫቱ ውስጥ ያስቀምጡ። »",
        "correctAnswer": "Put the rice in the basket",
        "options": [
          "Put the soap in the basket",
          "Put the rice on the table",
          "Put the rice in the basket",
          "Put the rice under the bench"
        ],
        "correctAnswerFr": "Mets le riz dans le panier",
        "optionsFr": [
          "Mets le savon dans le panier",
          "Mets le riz sur la table",
          "Mets le riz dans le panier",
          "Mets le riz sous le banc"
        ],
        "explain": "Rice in the basket.",
        "explainFr": "Le riz dans le panier.",
        "act": {
          "scene": "shop",
          "line": "ሩዙን በቅርጫቱ ውስጥ ያስቀምጡ።",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "am-k4a6-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Green\" in Amharic?",
        "questionFr": "Comment dit-on « Vert » en amharique ?",
        "correctAnswer": "አረንጓዴ",
        "options": [
          "ብርጭቆ",
          "ቢጫ",
          "ነጭ",
          "አረንጓዴ"
        ],
        "explain": "\"አረንጓዴ\" = Green.",
        "explainFr": "« አረንጓዴ » = Vert."
      },
      {
        "id": "am-k4a6-q12",
        "type": "multiple-choice",
        "question": "What does \"አረንጓዴ\" mean?",
        "questionFr": "Que veut dire « አረንጓዴ » ?",
        "correctAnswer": "Green",
        "options": [
          "Black",
          "Green",
          "Red",
          "White"
        ],
        "correctAnswerFr": "Vert",
        "optionsFr": [
          "Noir",
          "Vert",
          "Rouge",
          "Blanc"
        ],
        "explain": "\"አረንጓዴ\" = Green.",
        "explainFr": "« አረንጓዴ » = Vert."
      },
      {
        "id": "am-k4a6-q13",
        "type": "multiple-choice",
        "question": "Gash Tesfaye brought things for the shop and says: \"ሰላሳ ብር።\" Pay in 10-birr notes.",
        "questionFr": "Gash Tesfaye a livré la boutique et dit : « ሰላሳ ብር። » Paie en billets de 10 birr.",
        "correctAnswer": "30",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "30 birr for the delivery.",
        "explainFr": "30 birr pour la livraison.",
        "act": {
          "scene": "shop",
          "line": "ሰላሳ ብር።",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4a6-q14",
        "type": "type-answer",
        "question": "Type \"Thirty\" in Amharic",
        "questionFr": "Écris « Trente » en amharique",
        "correctAnswer": "ሰላሳ",
        "explain": "\"ሰላሳ\" = Thirty.",
        "explainFr": "« ሰላሳ » = Trente."
      },
      {
        "id": "am-k4a6-q15",
        "type": "multiple-choice",
        "question": "How do you say \"On\" in Amharic?",
        "questionFr": "Comment dit-on « Sur » en amharique ?",
        "correctAnswer": "ላይ",
        "options": [
          "ላይ",
          "ውስጥ",
          "ወንበር",
          "ያስቀምጡ"
        ],
        "explain": "\"ጠረጴዛው ላይ\" = on the table: the place word comes AFTER the thing.",
        "explainFr": "« ጠረጴዛው ላይ » = sur la table : le mot de lieu vient APRÈS la chose."
      },
      {
        "id": "am-k4a6-q16",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ዘይት ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ዘይት ይስጡኝ። »",
        "correctAnswer": "Give the oil",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the oil",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne l'huile",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le sucre"
        ],
        "explain": "Oil for the cooking.",
        "explainFr": "De l'huile pour la cuisine.",
        "act": {
          "scene": "shop",
          "line": "ዘይት ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4a6-q17",
        "type": "multiple-choice",
        "question": "What does \"ቢጫ\" mean?",
        "questionFr": "Que veut dire « ቢጫ » ?",
        "correctAnswer": "Yellow",
        "options": [
          "Glass, cup",
          "Yellow",
          "Black",
          "White"
        ],
        "correctAnswerFr": "Jaune",
        "optionsFr": [
          "Verre",
          "Jaune",
          "Noir",
          "Blanc"
        ],
        "explain": "\"ቢጫ\" = Yellow.",
        "explainFr": "« ቢጫ » = Jaune."
      },
      {
        "id": "am-k4a6-q18",
        "type": "type-answer",
        "question": "Type \"On\" in Amharic",
        "questionFr": "Écris « Sur » en amharique",
        "correctAnswer": "ላይ",
        "explain": "\"ጠረጴዛው ላይ\" = on the table: the place word comes AFTER the thing.",
        "explainFr": "« ጠረጴዛው ላይ » = sur la table : le mot de lieu vient APRÈS la chose."
      },
      {
        "id": "am-k4a6-q19",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ምግቡን ያምጡ፣ ይምጡ ይብሉ!\"",
        "questionFr": "Fais ce que demande Meron : « ምግቡን ያምጡ፣ ይምጡ ይብሉ! »",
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
        "explain": "Lunch at the shop: bring the food and eat.",
        "explainFr": "Le déjeuner à la boutique : apporte le repas et mange.",
        "act": {
          "scene": "kitchen",
          "line": "ምግቡን ያምጡ፣ ይምጡ ይብሉ!",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4a6-q20",
        "type": "multiple-choice",
        "question": "What does \"ይክፈሉ\" mean?",
        "questionFr": "Que veut dire « ይክፈሉ » ?",
        "correctAnswer": "Pay (polite)",
        "options": [
          "Fifty",
          "Pay (polite)",
          "Thirty",
          "Forty"
        ],
        "correctAnswerFr": "Payez",
        "optionsFr": [
          "Cinquante",
          "Payez",
          "Trente",
          "Quarante"
        ],
        "explain": "\"ይክፈሉ\" = Pay (polite).",
        "explainFr": "« ይክፈሉ » = Payez."
      }
    ]
  },
  {
    "id": "am-k4a-7",
    "stageId": "amharic-stage-4",
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The shop test",
    "titleFr": "L'épreuve de la boutique",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4a7-q1",
        "type": "multiple-choice",
        "question": "The shop test. A woman wants the white glass and some soap. What does she say?",
        "questionFr": "L'épreuve de la boutique. Une femme veut le verre blanc et du savon. Que dit-elle ?",
        "correctAnswer": "ነጭ ብርጭቆ እና ሳሙና ይስጡኝ",
        "options": [
          "ነጭ ብርጭቆ እና ሳሙና ይስጡኝ",
          "ጥቁር ብርጭቆ እና ዳቦ ይስጡኝ",
          "ሩዝ እና ዘይት ይስጡኝ",
          "እንቁላል ይስጡኝ"
        ],
        "explain": "\"እና\" between two things = and: ነጭ ብርጭቆ እና ሳሙና.",
        "explainFr": "« እና » entre deux choses = et : ነጭ ብርጭቆ እና ሳሙና.",
        "talk": {
          "who": "ada",
          "line": "እንደምን ዋሉ…"
        }
      },
      {
        "id": "am-k4a7-m1",
        "type": "multiple-choice",
        "question": "How do you say \"Soap\" in Amharic?",
        "questionFr": "Comment dit-on « Savon » en amharique ?",
        "correctAnswer": "ሳሙና",
        "options": [
          "ዘይት",
          "ሱቅ",
          "ሳሙና",
          "ዳቦ"
        ],
        "explain": "\"ሳሙና\" = Soap.",
        "explainFr": "« ሳሙና » = Savon."
      },
      {
        "id": "am-k4a7-m2",
        "type": "multiple-choice",
        "question": "How do you say \"Egg\" in Amharic?",
        "questionFr": "Comment dit-on « Œuf » en amharique ?",
        "correctAnswer": "እንቁላል",
        "options": [
          "ዳቦ",
          "ስኳር",
          "ሳሙና",
          "እንቁላል"
        ],
        "explain": "\"እንቁላል\" = Egg.",
        "explainFr": "« እንቁላል » = Œuf."
      },
      {
        "id": "am-k4a7-m3",
        "type": "multiple-choice",
        "question": "How do you say \"Red\" in Amharic?",
        "questionFr": "Comment dit-on « Rouge » en amharique ?",
        "correctAnswer": "ቀይ",
        "options": [
          "ብርጭቆ",
          "ነጭ",
          "ቀይ",
          "አረንጓዴ"
        ],
        "explain": "The colour comes BEFORE the thing: \"ቀይ ብርጭቆ\" = a red glass.",
        "explainFr": "La couleur vient AVANT la chose : « ቀይ ብርጭቆ » = un verre rouge."
      },
      {
        "id": "am-k4a7-m4",
        "type": "multiple-choice",
        "question": "What does \"ያስቀምጡ\" mean?",
        "questionFr": "Que veut dire « ያስቀምጡ » ?",
        "correctAnswer": "Put (polite)",
        "options": [
          "Put (polite)",
          "In, inside",
          "Chair, bench",
          "Table"
        ],
        "correctAnswerFr": "Posez",
        "optionsFr": [
          "Posez",
          "Dans",
          "Chaise, banc",
          "Table"
        ],
        "explain": "\"ያስቀምጡ\" = Put (polite).",
        "explainFr": "« ያስቀምጡ » = Posez."
      },
      {
        "id": "am-k4a7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"Rice\" in Amharic?",
        "questionFr": "Comment dit-on « Riz » en amharique ?",
        "correctAnswer": "ሩዝ",
        "options": [
          "ሳሙና",
          "እንቁላል",
          "ስኳር",
          "ሩዝ"
        ],
        "explain": "\"ሩዝ\" = Rice.",
        "explainFr": "« ሩዝ » = Riz."
      },
      {
        "id": "am-k4a7-m6",
        "type": "multiple-choice",
        "question": "What does \"ብር\" mean?",
        "questionFr": "Que veut dire « ብር » ?",
        "correctAnswer": "Birr (money)",
        "options": [
          "Birr (money)",
          "Forty",
          "Change, answer",
          "Pay (polite)"
        ],
        "correctAnswerFr": "Birr (argent)",
        "optionsFr": [
          "Birr (argent)",
          "Quarante",
          "La monnaie, réponse",
          "Payez"
        ],
        "explain": "\"ብር\" = the birr, Ethiopia's money; the word also means silver.",
        "explainFr": "« ብር » = le birr, la monnaie éthiopienne ; le mot veut aussi dire argent (métal)."
      },
      {
        "id": "am-k4a7-m7",
        "type": "multiple-choice",
        "question": "Gash Tesfaye brought things for the shop and says: \"ሰላሳ ብር።\" Pay in 10-birr notes.",
        "questionFr": "Gash Tesfaye a livré la boutique et dit : « ሰላሳ ብር። » Paie en billets de 10 birr.",
        "correctAnswer": "30",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "30 birr for the delivery.",
        "explainFr": "30 birr pour la livraison.",
        "act": {
          "scene": "shop",
          "line": "ሰላሳ ብር።",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4a7-m8",
        "type": "multiple-choice",
        "question": "What does \"መልስ\" mean?",
        "questionFr": "Que veut dire « መልስ » ?",
        "correctAnswer": "Change, answer",
        "options": [
          "Fifty",
          "Pay (polite)",
          "Birr (money)",
          "Change, answer"
        ],
        "correctAnswerFr": "La monnaie, réponse",
        "optionsFr": [
          "Cinquante",
          "Payez",
          "Birr (argent)",
          "La monnaie, réponse"
        ],
        "explain": "\"መልስ\" = answer, and the change you get back.",
        "explainFr": "« መልስ » = réponse, et la monnaie qu'on vous rend."
      },
      {
        "id": "am-k4a7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Green\" in Amharic?",
        "questionFr": "Comment dit-on « Vert » en amharique ?",
        "correctAnswer": "አረንጓዴ",
        "options": [
          "ብርጭቆ",
          "ቢጫ",
          "ነጭ",
          "አረንጓዴ"
        ],
        "explain": "\"አረንጓዴ\" = Green.",
        "explainFr": "« አረንጓዴ » = Vert."
      },
      {
        "id": "am-k4a7-m10",
        "type": "multiple-choice",
        "question": "How do you say \"Chair, bench\" in Amharic?",
        "questionFr": "Comment dit-on « Chaise, banc » en amharique ?",
        "correctAnswer": "ወንበር",
        "options": [
          "ወንበር",
          "ላይ",
          "ጠረጴዛ",
          "ውስጥ"
        ],
        "explain": "\"ወንበር\" = Chair, bench.",
        "explainFr": "« ወንበር » = Chaise, banc."
      },
      {
        "id": "am-k4a7-m11",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ሩዙን በቅርጫቱ ውስጥ ያስቀምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ሩዙን በቅርጫቱ ውስጥ ያስቀምጡ። »",
        "correctAnswer": "Put the rice in the basket",
        "options": [
          "Put the soap in the basket",
          "Put the rice on the table",
          "Put the rice in the basket",
          "Put the rice under the bench"
        ],
        "correctAnswerFr": "Mets le riz dans le panier",
        "optionsFr": [
          "Mets le savon dans le panier",
          "Mets le riz sur la table",
          "Mets le riz dans le panier",
          "Mets le riz sous le banc"
        ],
        "explain": "Rice in the basket.",
        "explainFr": "Le riz dans le panier.",
        "act": {
          "scene": "shop",
          "line": "ሩዙን በቅርጫቱ ውስጥ ያስቀምጡ።",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "am-k4a7-m12",
        "type": "type-answer",
        "question": "Type \"Thirty\" in Amharic",
        "questionFr": "Écris « Trente » en amharique",
        "correctAnswer": "ሰላሳ",
        "explain": "\"ሰላሳ\" = Thirty.",
        "explainFr": "« ሰላሳ » = Trente."
      },
      {
        "id": "am-k4a7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"In, inside\" in Amharic?",
        "questionFr": "Comment dit-on « Dans » en amharique ?",
        "correctAnswer": "ውስጥ",
        "options": [
          "ወንበር",
          "ውስጥ",
          "ስር",
          "ጠረጴዛ"
        ],
        "explain": "\"በቅርጫቱ ውስጥ\" = in the basket.",
        "explainFr": "« በቅርጫቱ ውስጥ » = dans le panier."
      },
      {
        "id": "am-k4a7-m14",
        "type": "multiple-choice",
        "question": "Ethiopia's flag is green, yellow and red, with a blue disc and a star. Which word is yellow?",
        "questionFr": "Le drapeau de l'Éthiopie est vert, jaune et rouge, avec un disque bleu et une étoile. Quel mot veut dire jaune ?",
        "correctAnswer": "ቢጫ",
        "options": [
          "ቢጫ",
          "ቀይ",
          "አረንጓዴ",
          "ጥቁር"
        ],
        "explain": "\"ሰንደቅ ዓላማ\" = the flag: አረንጓዴ (green), ቢጫ (yellow), ቀይ (red), and a ሰማያዊ (blue) disc.",
        "explainFr": "« ሰንደቅ ዓላማ » = le drapeau : አረንጓዴ (vert), ቢጫ (jaune), ቀይ (rouge) et un disque ሰማያዊ (bleu)."
      },
      {
        "id": "am-k4a7-m15",
        "type": "multiple-choice",
        "question": "What does \"ሱቅ\" mean?",
        "questionFr": "Que veut dire « ሱቅ » ?",
        "correctAnswer": "Shop",
        "options": [
          "Bread",
          "Rice",
          "Egg",
          "Shop"
        ],
        "correctAnswerFr": "Boutique",
        "optionsFr": [
          "Pain",
          "Riz",
          "Œuf",
          "Boutique"
        ],
        "explain": "\"ሱቅ\" = Shop.",
        "explainFr": "« ሱቅ » = Boutique."
      },
      {
        "id": "am-k4a7-m16",
        "type": "multiple-choice",
        "question": "How do you say \"Pay (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Payez » en amharique ?",
        "correctAnswer": "ይክፈሉ",
        "options": [
          "ይክፈሉ",
          "ብር",
          "ሃምሳ",
          "አርባ"
        ],
        "explain": "\"ይክፈሉ\" = Pay (polite).",
        "explainFr": "« ይክፈሉ » = Payez."
      },
      {
        "id": "am-k4a7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"Yellow\" in Amharic?",
        "questionFr": "Comment dit-on « Jaune » en amharique ?",
        "correctAnswer": "ቢጫ",
        "options": [
          "ቢጫ",
          "ጥቁር",
          "ብርጭቆ",
          "ነጭ"
        ],
        "explain": "\"ቢጫ\" = Yellow.",
        "explainFr": "« ቢጫ » = Jaune."
      },
      {
        "id": "am-k4a7-m18",
        "type": "multiple-choice",
        "question": "What does \"ወንበር\" mean?",
        "questionFr": "Que veut dire « ወንበር » ?",
        "correctAnswer": "Chair, bench",
        "options": [
          "Table",
          "In, inside",
          "On",
          "Chair, bench"
        ],
        "correctAnswerFr": "Chaise, banc",
        "optionsFr": [
          "Table",
          "Dans",
          "Sur",
          "Chaise, banc"
        ],
        "explain": "\"ወንበር\" = Chair, bench.",
        "explainFr": "« ወንበር » = Chaise, banc."
      },
      {
        "id": "am-k4a7-q20",
        "type": "multiple-choice",
        "question": "Weyzero Almaz: \"ጎበዝ ነጋዴ ነዎት!\" What does she say?",
        "questionFr": "Weyzero Almaz : « ጎበዝ ነጋዴ ነዎት ! » Que dit-elle ?",
        "correctAnswer": "You are a good trader!",
        "options": [
          "You are a good trader!",
          "You are late!",
          "Go home!",
          "Buy bread!"
        ],
        "correctAnswerFr": "Tu es un bon commerçant !",
        "optionsFr": [
          "Tu es un bon commerçant !",
          "Tu es en retard !",
          "Rentre !",
          "Achète du pain !"
        ],
        "explain": "\"ነጋዴ\" = a trader, \"ጎበዝ\" = clever, good: your title for this stage!",
        "explainFr": "« ነጋዴ » = un commerçant, « ጎበዝ » = doué : ton titre !",
        "talk": {
          "who": "ada",
          "line": "በጣም ጥሩ! ጎበዝ ነጋዴ ነዎት!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "am-k4b-1",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "እፈልጋለሁ: I want",
    "titleFr": "እፈልጋለሁ : je veux",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4b1-q1",
        "type": "multiple-choice",
        "question": "Meron asks a customer \"ምን ይፈልጋሉ?\" What does she ask?",
        "questionFr": "Meron demande à un client « ምን ይፈልጋሉ ? » Que demande-t-elle ?",
        "correctAnswer": "What do you want?",
        "options": [
          "What do you want?",
          "Where do you live?",
          "How old are you?",
          "Who are you?"
        ],
        "correctAnswerFr": "Que voulez-vous ?",
        "optionsFr": [
          "Que voulez-vous ?",
          "Où habitez-vous ?",
          "Quel âge avez-vous ?",
          "Qui êtes-vous ?"
        ],
        "talk": {
          "who": "ada",
          "line": "ምን ይፈልጋሉ?",
          "reply": "ዳቦ እፈልጋለሁ!"
        }
      },
      {
        "id": "am-k4b1-q2",
        "type": "multiple-choice",
        "question": "What does \"እፈልጋለሁ\" mean?",
        "questionFr": "Que veut dire « እፈልጋለሁ » ?",
        "correctAnswer": "I want",
        "options": [
          "I don't want",
          "I want",
          "A lot, many",
          "Add (more)"
        ],
        "correctAnswerFr": "Je veux",
        "optionsFr": [
          "Je ne veux pas",
          "Je veux",
          "Beaucoup",
          "Ajoutez"
        ],
        "explain": "\"እፈልጋለሁ\" = I want.",
        "explainFr": "« እፈልጋለሁ » = Je veux."
      },
      {
        "id": "am-k4b1-q3",
        "type": "multiple-choice",
        "question": "What does \"አልፈልግም\" mean?",
        "questionFr": "Que veut dire « አልፈልግም » ?",
        "correctAnswer": "I don't want",
        "options": [
          "I want",
          "Add (more)",
          "A little",
          "I don't want"
        ],
        "correctAnswerFr": "Je ne veux pas",
        "optionsFr": [
          "Je veux",
          "Ajoutez",
          "Un peu",
          "Je ne veux pas"
        ],
        "explain": "\"አል-…-ም\" around a verb = not: እፈልጋለሁ (I want), አልፈልግም (I do not want).",
        "explainFr": "« አል-…-ም » autour d'un verbe = ne … pas : እፈልጋለሁ (je veux), አልፈልግም (je ne veux pas)."
      },
      {
        "id": "am-k4b1-q4",
        "type": "multiple-choice",
        "question": "What does \"ምን ይፈልጋሉ?\" mean?",
        "questionFr": "Que veut dire « ምን ይፈልጋሉ? » ?",
        "correctAnswer": "What do you want? (polite)",
        "options": [
          "What do you want? (polite)",
          "I want",
          "Add (more)",
          "I don't want"
        ],
        "correctAnswerFr": "Que voulez-vous ?",
        "optionsFr": [
          "Que voulez-vous ?",
          "Je veux",
          "Ajoutez",
          "Je ne veux pas"
        ],
        "explain": "\"ምን\" = what, \"ይፈልጋሉ\" = you want (polite).",
        "explainFr": "« ምን » = quoi, « ይፈልጋሉ » = vous voulez."
      },
      {
        "id": "am-k4b1-q5",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ትንሽ ስኳር እፈልጋለሁ።\"",
        "questionFr": "Fais ce que demande Dawit : « ትንሽ ስኳር እፈልጋለሁ። »",
        "correctAnswer": "Give the sugar",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the rice",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne le sucre",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne le riz",
          "Donne le sucre"
        ],
        "explain": "\"ትንሽ\" = a little.",
        "explainFr": "« ትንሽ » = un peu.",
        "act": {
          "scene": "shop",
          "line": "ትንሽ ስኳር እፈልጋለሁ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k4b1-q6",
        "type": "multiple-choice",
        "question": "What does \"ይጨምሩ\" mean?",
        "questionFr": "Que veut dire « ይጨምሩ » ?",
        "correctAnswer": "Add (more)",
        "options": [
          "Add (more)",
          "What do you want? (polite)",
          "I want",
          "A lot, many"
        ],
        "correctAnswerFr": "Ajoutez",
        "optionsFr": [
          "Ajoutez",
          "Que voulez-vous ?",
          "Je veux",
          "Beaucoup"
        ],
        "explain": "\"ይጨምሩ\" = Add (more).",
        "explainFr": "« ይጨምሩ » = Ajoutez."
      },
      {
        "id": "am-k4b1-q7",
        "type": "multiple-choice",
        "question": "What does \"ትንሽ\" mean?",
        "questionFr": "Que veut dire « ትንሽ » ?",
        "correctAnswer": "A little",
        "options": [
          "I don't want",
          "Add (more)",
          "A little",
          "I want"
        ],
        "correctAnswerFr": "Un peu",
        "optionsFr": [
          "Je ne veux pas",
          "Ajoutez",
          "Un peu",
          "Je veux"
        ],
        "explain": "\"ትንሽ\" = A little.",
        "explainFr": "« ትንሽ » = Un peu."
      },
      {
        "id": "am-k4b1-q8",
        "type": "multiple-choice",
        "question": "What does \"ብዙ\" mean?",
        "questionFr": "Que veut dire « ብዙ » ?",
        "correctAnswer": "A lot, many",
        "options": [
          "I want",
          "Add (more)",
          "A little",
          "A lot, many"
        ],
        "correctAnswerFr": "Beaucoup",
        "optionsFr": [
          "Je veux",
          "Ajoutez",
          "Un peu",
          "Beaucoup"
        ],
        "explain": "\"ብዙ\" = A lot, many.",
        "explainFr": "« ብዙ » = Beaucoup."
      },
      {
        "id": "am-k4b1-q9",
        "type": "multiple-choice",
        "question": "You are offered very hot ቃሪያ, but you do not want it. What do you say?",
        "questionFr": "On te propose du ቃሪያ très fort, mais tu n'en veux pas. Que dis-tu ?",
        "correctAnswer": "አይ፣ አመሰግናለሁ",
        "options": [
          "አይ፣ አመሰግናለሁ",
          "አዎ፣ እፈልጋለሁ",
          "ይጨምሩ",
          "ይቅርታ"
        ],
        "explain": "\"አይ\" = no; add \"አመሰግናለሁ\" to be kind.",
        "explainFr": "« አይ » = non ; ajoute « አመሰግናለሁ » pour être gentil."
      },
      {
        "id": "am-k4b1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Add (more)\" in Amharic?",
        "questionFr": "Comment dit-on « Ajoutez » en amharique ?",
        "correctAnswer": "ይጨምሩ",
        "options": [
          "አልፈልግም",
          "ይጨምሩ",
          "እፈልጋለሁ",
          "ምን ይፈልጋሉ?"
        ],
        "explain": "\"ይጨምሩ\" = Add (more).",
        "explainFr": "« ይጨምሩ » = Ajoutez."
      },
      {
        "id": "am-k4b1-q11",
        "type": "type-answer",
        "question": "Type \"I want\" in Amharic",
        "questionFr": "Écris « Je veux » en amharique",
        "correctAnswer": "እፈልጋለሁ",
        "explain": "\"እፈልጋለሁ\" = I want.",
        "explainFr": "« እፈልጋለሁ » = Je veux."
      },
      {
        "id": "am-k4b1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"I don't want\" in Amharic?",
        "questionFr": "Comment dit-on « Je ne veux pas » en amharique ?",
        "correctAnswer": "አልፈልግም",
        "options": [
          "እፈልጋለሁ",
          "ብዙ",
          "ይጨምሩ",
          "አልፈልግም"
        ],
        "explain": "\"አል-…-ም\" around a verb = not: እፈልጋለሁ (I want), አልፈልግም (I do not want).",
        "explainFr": "« አል-…-ም » autour d'un verbe = ne … pas : እፈልጋለሁ (je veux), አልፈልግም (je ne veux pas)."
      },
      {
        "id": "am-k4b1-q13",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ብዙ እንቁላል እፈልጋለሁ!\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ብዙ እንቁላል እፈልጋለሁ! »",
        "correctAnswer": "Give the eggs",
        "options": [
          "Give the bread",
          "Give the eggs",
          "Give the oil",
          "Give the rice"
        ],
        "correctAnswerFr": "Donne les œufs",
        "optionsFr": [
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile",
          "Donne le riz"
        ],
        "explain": "\"ብዙ\" = a lot.",
        "explainFr": "« ብዙ » = beaucoup.",
        "act": {
          "scene": "shop",
          "line": "ብዙ እንቁላል እፈልጋለሁ!",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4b1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"A little\" in Amharic?",
        "questionFr": "Comment dit-on « Un peu » en amharique ?",
        "correctAnswer": "ትንሽ",
        "options": [
          "ትንሽ",
          "ምን ይፈልጋሉ?",
          "እፈልጋለሁ",
          "ብዙ"
        ],
        "explain": "\"ትንሽ\" = A little.",
        "explainFr": "« ትንሽ » = Un peu."
      },
      {
        "id": "am-k4b1-q15",
        "type": "type-answer",
        "question": "Type \"What do you want? (polite)\" in Amharic",
        "questionFr": "Écris « Que voulez-vous ? » en amharique",
        "correctAnswer": "ምን ይፈልጋሉ",
        "explain": "\"ምን\" = what, \"ይፈልጋሉ\" = you want (polite).",
        "explainFr": "« ምን » = quoi, « ይፈልጋሉ » = vous voulez."
      },
      {
        "id": "am-k4b1-q16",
        "type": "multiple-choice",
        "question": "How do you say \"What do you want? (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Que voulez-vous ? » en amharique ?",
        "correctAnswer": "ምን ይፈልጋሉ?",
        "options": [
          "አልፈልግም",
          "ትንሽ",
          "ይጨምሩ",
          "ምን ይፈልጋሉ?"
        ],
        "explain": "\"ምን\" = what, \"ይፈልጋሉ\" = you want (polite).",
        "explainFr": "« ምን » = quoi, « ይፈልጋሉ » = vous voulez."
      },
      {
        "id": "am-k4b1-q17",
        "type": "type-answer",
        "question": "Say you want rice.",
        "questionFr": "Dis que tu veux du riz.",
        "correctAnswer": "ሩዝ እፈልጋለሁ"
      },
      {
        "id": "am-k4b1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"A lot, many\" in Amharic?",
        "questionFr": "Comment dit-on « Beaucoup » en amharique ?",
        "correctAnswer": "ብዙ",
        "options": [
          "ብዙ",
          "እፈልጋለሁ",
          "ትንሽ",
          "አልፈልግም"
        ],
        "explain": "\"ብዙ\" = A lot, many.",
        "explainFr": "« ብዙ » = Beaucoup."
      },
      {
        "id": "am-k4b1-q19",
        "type": "type-answer",
        "question": "Type \"I don't want\" in Amharic",
        "questionFr": "Écris « Je ne veux pas » en amharique",
        "correctAnswer": "አልፈልግም",
        "explain": "\"አል-…-ም\" around a verb = not: እፈልጋለሁ (I want), አልፈልግም (I do not want).",
        "explainFr": "« አል-…-ም » autour d'un verbe = ne … pas : እፈልጋለሁ (je veux), አልፈልግም (je ne veux pas)."
      },
      {
        "id": "am-k4b1-q20",
        "type": "multiple-choice",
        "question": "How do you say \"I want\" in Amharic?",
        "questionFr": "Comment dit-on « Je veux » en amharique ?",
        "correctAnswer": "እፈልጋለሁ",
        "options": [
          "ብዙ",
          "እፈልጋለሁ",
          "አልፈልግም",
          "ትንሽ"
        ],
        "explain": "\"እፈልጋለሁ\" = I want.",
        "explainFr": "« እፈልጋለሁ » = Je veux."
      }
    ]
  },
  {
    "id": "am-k4b-2",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "ገንዘብ አለኝ: having, buying, selling",
    "titleFr": "ገንዘብ አለኝ : avoir, acheter, vendre",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4b2-q1",
        "type": "multiple-choice",
        "question": "Dawit wants bread but says \"ገንዘብ የለኝም።\" What is his problem?",
        "questionFr": "Dawit veut du pain mais dit « ገንዘብ የለኝም። » Quel est son problème ?",
        "correctAnswer": "He has no money",
        "options": [
          "He has no money",
          "He is not hungry",
          "He is lost",
          "He is tired"
        ],
        "correctAnswerFr": "Il n'a pas d'argent",
        "optionsFr": [
          "Il n'a pas d'argent",
          "Il n'a pas faim",
          "Il est perdu",
          "Il est fatigué"
        ],
        "talk": {
          "who": "ugo",
          "line": "ገንዘብ የለኝም…"
        }
      },
      {
        "id": "am-k4b2-q2",
        "type": "multiple-choice",
        "question": "What does \"ገንዘብ አለኝ\" mean?",
        "questionFr": "Que veut dire « ገንዘብ አለኝ » ?",
        "correctAnswer": "I have money",
        "options": [
          "He sells",
          "He buys",
          "Trader, merchant",
          "I have money"
        ],
        "correctAnswerFr": "J'ai de l'argent",
        "optionsFr": [
          "Il vend",
          "Il achète",
          "Commerçant",
          "J'ai de l'argent"
        ],
        "explain": "\"አለኝ\" = I have (word for word: there is to me).",
        "explainFr": "« አለኝ » = j'ai (mot à mot : il y a à moi)."
      },
      {
        "id": "am-k4b2-q3",
        "type": "multiple-choice",
        "question": "What does \"ገንዘብ የለኝም\" mean?",
        "questionFr": "Que veut dire « ገንዘብ የለኝም » ?",
        "correctAnswer": "I don't have money",
        "options": [
          "I don't have money",
          "Buy, he bought",
          "He sells",
          "He buys"
        ],
        "correctAnswerFr": "Je n'ai pas d'argent",
        "optionsFr": [
          "Je n'ai pas d'argent",
          "Acheter, il a acheté",
          "Il vend",
          "Il achète"
        ],
        "explain": "\"የለኝም\" = I do not have.",
        "explainFr": "« የለኝም » = je n'ai pas."
      },
      {
        "id": "am-k4b2-q4",
        "type": "multiple-choice",
        "question": "What does \"ገዛ\" mean?",
        "questionFr": "Que veut dire « ገዛ » ?",
        "correctAnswer": "Buy, he bought",
        "options": [
          "I don't have money",
          "He sells",
          "He buys",
          "Buy, he bought"
        ],
        "correctAnswerFr": "Acheter, il a acheté",
        "optionsFr": [
          "Je n'ai pas d'argent",
          "Il vend",
          "Il achète",
          "Acheter, il a acheté"
        ],
        "explain": "\"ገዛ\" = Buy, he bought.",
        "explainFr": "« ገዛ » = Acheter, il a acheté."
      },
      {
        "id": "am-k4b2-q5",
        "type": "multiple-choice",
        "question": "Which word means \"he sells\"?",
        "questionFr": "Quel mot veut dire « il vend » ?",
        "correctAnswer": "ይሸጣል",
        "options": [
          "ይሸጣል",
          "ይገዛል",
          "ይክፈሉ",
          "ያስቀምጡ"
        ]
      },
      {
        "id": "am-k4b2-q6",
        "type": "multiple-choice",
        "question": "What does \"ነጋዴ\" mean?",
        "questionFr": "Que veut dire « ነጋዴ » ?",
        "correctAnswer": "Trader, merchant",
        "options": [
          "I have money",
          "He buys",
          "Trader, merchant",
          "Buy, he bought"
        ],
        "correctAnswerFr": "Commerçant",
        "optionsFr": [
          "J'ai de l'argent",
          "Il achète",
          "Commerçant",
          "Acheter, il a acheté"
        ],
        "explain": "\"ነጋዴ\" = Trader, merchant.",
        "explainFr": "« ነጋዴ » = Commerçant."
      },
      {
        "id": "am-k4b2-q7",
        "type": "multiple-choice",
        "question": "What does \"ይሸጣል\" mean?",
        "questionFr": "Que veut dire « ይሸጣል » ?",
        "correctAnswer": "He sells",
        "options": [
          "He sells",
          "He buys",
          "I have money",
          "Buy, he bought"
        ],
        "correctAnswerFr": "Il vend",
        "optionsFr": [
          "Il vend",
          "Il achète",
          "J'ai de l'argent",
          "Acheter, il a acheté"
        ],
        "explain": "\"ይሸጣል\" = He sells.",
        "explainFr": "« ይሸጣል » = Il vend."
      },
      {
        "id": "am-k4b2-q8",
        "type": "multiple-choice",
        "question": "What does \"ይገዛል\" mean?",
        "questionFr": "Que veut dire « ይገዛል » ?",
        "correctAnswer": "He buys",
        "options": [
          "He buys",
          "I have money",
          "He sells",
          "I don't have money"
        ],
        "correctAnswerFr": "Il achète",
        "optionsFr": [
          "Il achète",
          "J'ai de l'argent",
          "Il vend",
          "Je n'ai pas d'argent"
        ],
        "explain": "\"ይገዛል\" = He buys.",
        "explainFr": "« ይገዛል » = Il achète."
      },
      {
        "id": "am-k4b2-q9",
        "type": "multiple-choice",
        "question": "\"ወይዘሮ አልማዝ ዳቦ ይሸጣሉ።\" What does she do?",
        "questionFr": "« ወይዘሮ አልማዝ ዳቦ ይሸጣሉ። » Que fait-elle ?",
        "correctAnswer": "She sells bread",
        "options": [
          "She sells bread",
          "She buys bread",
          "She eats bread",
          "She bakes bread"
        ],
        "correctAnswerFr": "Elle vend du pain",
        "optionsFr": [
          "Elle vend du pain",
          "Elle achète du pain",
          "Elle mange du pain",
          "Elle fait du pain"
        ],
        "explain": "\"ይሸጣሉ\" = she sells, the polite form for an older woman (\"ይሸጣል\" for a man).",
        "explainFr": "« ይሸጣሉ » = elle vend, forme polie pour une femme plus âgée."
      },
      {
        "id": "am-k4b2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"He sells\" in Amharic?",
        "questionFr": "Comment dit-on « Il vend » en amharique ?",
        "correctAnswer": "ይሸጣል",
        "options": [
          "ይገዛል",
          "ገንዘብ አለኝ",
          "ገንዘብ የለኝም",
          "ይሸጣል"
        ],
        "explain": "\"ይሸጣል\" = He sells.",
        "explainFr": "« ይሸጣል » = Il vend."
      },
      {
        "id": "am-k4b2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Trader, merchant\" in Amharic?",
        "questionFr": "Comment dit-on « Commerçant » en amharique ?",
        "correctAnswer": "ነጋዴ",
        "options": [
          "ገንዘብ የለኝም",
          "ገንዘብ አለኝ",
          "ይገዛል",
          "ነጋዴ"
        ],
        "explain": "\"ነጋዴ\" = Trader, merchant.",
        "explainFr": "« ነጋዴ » = Commerçant."
      },
      {
        "id": "am-k4b2-q12",
        "type": "type-answer",
        "question": "Type \"I don't have money\" in Amharic",
        "questionFr": "Écris « Je n'ai pas d'argent » en amharique",
        "correctAnswer": "ገንዘብ የለኝም",
        "explain": "\"የለኝም\" = I do not have.",
        "explainFr": "« የለኝም » = je n'ai pas."
      },
      {
        "id": "am-k4b2-q13",
        "type": "multiple-choice",
        "question": "Meron brought things for the shop and says: \"ገንዘብ አለዎት? ሃያ ብር።\" Pay in 10-birr notes.",
        "questionFr": "Meron a livré la boutique et dit : « ገንዘብ አለዎት? ሃያ ብር። » Paie en billets de 10 birr.",
        "correctAnswer": "20",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "\"ገንዘብ አለዎት?\" = do you have money? Twenty birr.",
        "explainFr": "« ገንዘብ አለዎት ? » = vous avez de l'argent ? Vingt birr.",
        "act": {
          "scene": "shop",
          "line": "ገንዘብ አለዎት? ሃያ ብር።",
          "npc": "woman",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4b2-q14",
        "type": "multiple-choice",
        "question": "How do you say \"He buys\" in Amharic?",
        "questionFr": "Comment dit-on « Il achète » en amharique ?",
        "correctAnswer": "ይገዛል",
        "options": [
          "ገንዘብ የለኝም",
          "ገዛ",
          "ገንዘብ አለኝ",
          "ይገዛል"
        ],
        "explain": "\"ይገዛል\" = He buys.",
        "explainFr": "« ይገዛል » = Il achète."
      },
      {
        "id": "am-k4b2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"I have money\" in Amharic?",
        "questionFr": "Comment dit-on « J'ai de l'argent » en amharique ?",
        "correctAnswer": "ገንዘብ አለኝ",
        "options": [
          "ገንዘብ አለኝ",
          "ይሸጣል",
          "ገዛ",
          "ነጋዴ"
        ],
        "explain": "\"አለኝ\" = I have (word for word: there is to me).",
        "explainFr": "« አለኝ » = j'ai (mot à mot : il y a à moi)."
      },
      {
        "id": "am-k4b2-q16",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have money\" in Amharic?",
        "questionFr": "Comment dit-on « Je n'ai pas d'argent » en amharique ?",
        "correctAnswer": "ገንዘብ የለኝም",
        "options": [
          "ገዛ",
          "ይሸጣል",
          "ነጋዴ",
          "ገንዘብ የለኝም"
        ],
        "explain": "\"የለኝም\" = I do not have.",
        "explainFr": "« የለኝም » = je n'ai pas."
      },
      {
        "id": "am-k4b2-q17",
        "type": "type-answer",
        "question": "Say you have money.",
        "questionFr": "Dis que tu as de l'argent.",
        "correctAnswer": "ገንዘብ አለኝ"
      },
      {
        "id": "am-k4b2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Buy, he bought\" in Amharic?",
        "questionFr": "Comment dit-on « Acheter, il a acheté » en amharique ?",
        "correctAnswer": "ገዛ",
        "options": [
          "ገዛ",
          "ይሸጣል",
          "ይገዛል",
          "ገንዘብ የለኝም"
        ],
        "explain": "\"ገዛ\" = Buy, he bought.",
        "explainFr": "« ገዛ » = Acheter, il a acheté."
      },
      {
        "id": "am-k4b2-q19",
        "type": "type-answer",
        "question": "Type \"Buy, he bought\" in Amharic",
        "questionFr": "Écris « Acheter, il a acheté » en amharique",
        "correctAnswer": "ገዛ",
        "explain": "\"ገዛ\" = Buy, he bought.",
        "explainFr": "« ገዛ » = Acheter, il a acheté."
      },
      {
        "id": "am-k4b2-q20",
        "type": "type-answer",
        "question": "Type \"I have money\" in Amharic",
        "questionFr": "Écris « J'ai de l'argent » en amharique",
        "correctAnswer": "ገንዘብ አለኝ",
        "explain": "\"አለኝ\" = I have (word for word: there is to me).",
        "explainFr": "« አለኝ » = j'ai (mot à mot : il y a à moi)."
      }
    ]
  },
  {
    "id": "am-k4b-3",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "አለ, አለቀ: there is, sold out",
    "titleFr": "አለ, አለቀ : il y en a, épuisé",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4b3-q1",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks \"እንቁላል አለ?\" There are eggs. What do you answer?",
        "questionFr": "Gash Tesfaye demande « እንቁላል አለ ? » Il y a des œufs. Que réponds-tu ?",
        "correctAnswer": "አዎ፣ አለ",
        "options": [
          "አዎ፣ አለ",
          "አይ፣ የለም",
          "አለቀ",
          "አይ፣ አመሰግናለሁ"
        ],
        "talk": {
          "who": "elder",
          "line": "እንቁላል አለ?"
        }
      },
      {
        "id": "am-k4b3-q2",
        "type": "multiple-choice",
        "question": "What does \"አለ\" mean?",
        "questionFr": "Que veut dire « አለ » ?",
        "correctAnswer": "There is (some)",
        "options": [
          "There is (some)",
          "There is none, no",
          "Come tomorrow",
          "It is finished, sold out"
        ],
        "correctAnswerFr": "Il y en a",
        "optionsFr": [
          "Il y en a",
          "Il n'y en a pas, non",
          "Venez demain",
          "C'est fini, épuisé"
        ],
        "explain": "\"አለ\" = There is (some).",
        "explainFr": "« አለ » = Il y en a."
      },
      {
        "id": "am-k4b3-q3",
        "type": "multiple-choice",
        "question": "What does \"የለም\" mean?",
        "questionFr": "Que veut dire « የለም » ?",
        "correctAnswer": "There is none, no",
        "options": [
          "Tomorrow",
          "Come tomorrow",
          "There is none, no",
          "It is finished, sold out"
        ],
        "correctAnswerFr": "Il n'y en a pas, non",
        "optionsFr": [
          "Demain",
          "Venez demain",
          "Il n'y en a pas, non",
          "C'est fini, épuisé"
        ],
        "explain": "\"የለም\" = There is none, no.",
        "explainFr": "« የለም » = Il n'y en a pas, non."
      },
      {
        "id": "am-k4b3-q4",
        "type": "multiple-choice",
        "question": "What does \"አለቀ\" mean?",
        "questionFr": "Que veut dire « አለቀ » ?",
        "correctAnswer": "It is finished, sold out",
        "options": [
          "Come tomorrow",
          "Tomorrow",
          "It is finished, sold out",
          "There is none, no"
        ],
        "correctAnswerFr": "C'est fini, épuisé",
        "optionsFr": [
          "Venez demain",
          "Demain",
          "C'est fini, épuisé",
          "Il n'y en a pas, non"
        ],
        "explain": "\"አለቀ\" = It is finished, sold out.",
        "explainFr": "« አለቀ » = C'est fini, épuisé."
      },
      {
        "id": "am-k4b3-q5",
        "type": "multiple-choice",
        "question": "All the bread is sold. What does Meron say?",
        "questionFr": "Tout le pain est vendu. Que dit Meron ?",
        "correctAnswer": "ዳቦ አለቀ",
        "options": [
          "ዳቦ አለቀ",
          "ዳቦ አለ",
          "ዳቦ እፈልጋለሁ",
          "ዳቦ ይገዛል"
        ]
      },
      {
        "id": "am-k4b3-q6",
        "type": "multiple-choice",
        "question": "What does \"ነገ ይምጡ\" mean?",
        "questionFr": "Que veut dire « ነገ ይምጡ » ?",
        "correctAnswer": "Come tomorrow",
        "options": [
          "Come tomorrow",
          "It is finished, sold out",
          "There is none, no",
          "There is (some)"
        ],
        "correctAnswerFr": "Venez demain",
        "optionsFr": [
          "Venez demain",
          "C'est fini, épuisé",
          "Il n'y en a pas, non",
          "Il y en a"
        ],
        "explain": "\"ነገ ይምጡ\" = Come tomorrow.",
        "explainFr": "« ነገ ይምጡ » = Venez demain."
      },
      {
        "id": "am-k4b3-q7",
        "type": "multiple-choice",
        "question": "What does \"ነገ\" mean?",
        "questionFr": "Que veut dire « ነገ » ?",
        "correctAnswer": "Tomorrow",
        "options": [
          "Come tomorrow",
          "Tomorrow",
          "It is finished, sold out",
          "Today"
        ],
        "correctAnswerFr": "Demain",
        "optionsFr": [
          "Venez demain",
          "Demain",
          "C'est fini, épuisé",
          "Aujourd'hui"
        ],
        "explain": "\"ነገ\" = Tomorrow.",
        "explainFr": "« ነገ » = Demain."
      },
      {
        "id": "am-k4b3-q8",
        "type": "multiple-choice",
        "question": "What does \"ዛሬ\" mean?",
        "questionFr": "Que veut dire « ዛሬ » ?",
        "correctAnswer": "Today",
        "options": [
          "Tomorrow",
          "Come tomorrow",
          "It is finished, sold out",
          "Today"
        ],
        "correctAnswerFr": "Aujourd'hui",
        "optionsFr": [
          "Demain",
          "Venez demain",
          "C'est fini, épuisé",
          "Aujourd'hui"
        ],
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-k4b3-q9",
        "type": "multiple-choice",
        "question": "\"ሩዝ የለም። ነገ ይምጡ።\" What should the customer do?",
        "questionFr": "« ሩዝ የለም። ነገ ይምጡ። » Que doit faire le client ?",
        "correctAnswer": "Come back tomorrow",
        "options": [
          "Come back tomorrow",
          "Pay now",
          "Take the rice",
          "Sit down"
        ],
        "correctAnswerFr": "Revenir demain",
        "optionsFr": [
          "Revenir demain",
          "Payer maintenant",
          "Prendre le riz",
          "S'asseoir"
        ]
      },
      {
        "id": "am-k4b3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"It is finished, sold out\" in Amharic?",
        "questionFr": "Comment dit-on « C'est fini, épuisé » en amharique ?",
        "correctAnswer": "አለቀ",
        "options": [
          "አለቀ",
          "ነገ",
          "የለም",
          "ዛሬ"
        ],
        "explain": "\"አለቀ\" = It is finished, sold out.",
        "explainFr": "« አለቀ » = C'est fini, épuisé."
      },
      {
        "id": "am-k4b3-q11",
        "type": "type-answer",
        "question": "Type \"There is none, no\" in Amharic",
        "questionFr": "Écris « Il n'y en a pas, non » en amharique",
        "correctAnswer": "የለም",
        "explain": "\"የለም\" = There is none, no.",
        "explainFr": "« የለም » = Il n'y en a pas, non."
      },
      {
        "id": "am-k4b3-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Amharic?",
        "questionFr": "Comment dit-on « Aujourd'hui » en amharique ?",
        "correctAnswer": "ዛሬ",
        "options": [
          "ነገ",
          "ዛሬ",
          "የለም",
          "ነገ ይምጡ"
        ],
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-k4b3-q13",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ሳሙና አለ? አንድ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ሳሙና አለ? አንድ ይስጡኝ። »",
        "correctAnswer": "Give the soap",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le savon",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "There is soap: give her one (\"አንድ\" = one).",
        "explainFr": "Il y a du savon : donne-lui en un (« አንድ » = un).",
        "act": {
          "scene": "shop",
          "line": "ሳሙና አለ? አንድ ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4b3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"There is none, no\" in Amharic?",
        "questionFr": "Comment dit-on « Il n'y en a pas, non » en amharique ?",
        "correctAnswer": "የለም",
        "options": [
          "ዛሬ",
          "የለም",
          "አለቀ",
          "ነገ ይምጡ"
        ],
        "explain": "\"የለም\" = There is none, no.",
        "explainFr": "« የለም » = Il n'y en a pas, non."
      },
      {
        "id": "am-k4b3-q15",
        "type": "type-answer",
        "question": "Type \"It is finished, sold out\" in Amharic",
        "questionFr": "Écris « C'est fini, épuisé » en amharique",
        "correctAnswer": "አለቀ",
        "explain": "\"አለቀ\" = It is finished, sold out.",
        "explainFr": "« አለቀ » = C'est fini, épuisé."
      },
      {
        "id": "am-k4b3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Tomorrow\" in Amharic?",
        "questionFr": "Comment dit-on « Demain » en amharique ?",
        "correctAnswer": "ነገ",
        "options": [
          "ነገ ይምጡ",
          "ነገ",
          "የለም",
          "አለቀ"
        ],
        "explain": "\"ነገ\" = Tomorrow.",
        "explainFr": "« ነገ » = Demain."
      },
      {
        "id": "am-k4b3-q17",
        "type": "type-answer",
        "question": "Say \"it is sold out\".",
        "questionFr": "Dis « c'est épuisé ».",
        "correctAnswer": "አለቀ"
      },
      {
        "id": "am-k4b3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"There is (some)\" in Amharic?",
        "questionFr": "Comment dit-on « Il y en a » en amharique ?",
        "correctAnswer": "አለ",
        "options": [
          "ነገ ይምጡ",
          "አለ",
          "አለቀ",
          "የለም"
        ],
        "explain": "\"አለ\" = There is (some).",
        "explainFr": "« አለ » = Il y en a."
      },
      {
        "id": "am-k4b3-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Come tomorrow\" in Amharic?",
        "questionFr": "Comment dit-on « Venez demain » en amharique ?",
        "correctAnswer": "ነገ ይምጡ",
        "options": [
          "ነገ ይምጡ",
          "አለ",
          "የለም",
          "ዛሬ"
        ],
        "explain": "\"ነገ ይምጡ\" = Come tomorrow.",
        "explainFr": "« ነገ ይምጡ » = Venez demain."
      },
      {
        "id": "am-k4b3-q20",
        "type": "type-answer",
        "question": "Type \"There is (some)\" in Amharic",
        "questionFr": "Écris « Il y en a » en amharique",
        "correctAnswer": "አለ",
        "explain": "\"አለ\" = There is (some).",
        "explainFr": "« አለ » = Il y en a."
      }
    ]
  },
  {
    "id": "am-k4b-4",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "የእኔ, የእርስዎ: mine and yours",
    "titleFr": "የእኔ, የእርስዎ : à moi et à vous",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4b4-q1",
        "type": "multiple-choice",
        "question": "A bag is left in the shop. Meron asks \"ይህ የማን ነው?\" What does she ask?",
        "questionFr": "Un sac est oublié à la boutique. Meron demande « ይህ የማን ነው ? » Que demande-t-elle ?",
        "correctAnswer": "Whose is this?",
        "options": [
          "Whose is this?",
          "What is this?",
          "How much is this?",
          "Where is this?"
        ],
        "correctAnswerFr": "À qui est-ce ?",
        "optionsFr": [
          "À qui est-ce ?",
          "Qu'est-ce que c'est ?",
          "Combien ça coûte ?",
          "Où est-ce ?"
        ],
        "talk": {
          "who": "ada",
          "line": "ይህ የማን ነው?",
          "reply": "ቦርሳዬ ነው!"
        }
      },
      {
        "id": "am-k4b4-q2",
        "type": "multiple-choice",
        "question": "What does \"የእኔ\" mean?",
        "questionFr": "Que veut dire « የእኔ » ?",
        "correctAnswer": "Mine",
        "options": [
          "My bag",
          "Mine",
          "Whose is this?",
          "Yours (polite)"
        ],
        "correctAnswerFr": "À moi",
        "optionsFr": [
          "Mon sac",
          "À moi",
          "C'est à qui ?",
          "À vous"
        ],
        "explain": "\"የ-\" = of: የእኔ = of me, mine; የእርስዎ = yours (polite).",
        "explainFr": "« የ- » = de : የእኔ = de moi, à moi ; የእርስዎ = à vous."
      },
      {
        "id": "am-k4b4-q3",
        "type": "multiple-choice",
        "question": "What does \"የእርስዎ\" mean?",
        "questionFr": "Que veut dire « የእርስዎ » ?",
        "correctAnswer": "Yours (polite)",
        "options": [
          "My bag",
          "This",
          "Yours (polite)",
          "Mine"
        ],
        "correctAnswerFr": "À vous",
        "optionsFr": [
          "Mon sac",
          "Ceci",
          "À vous",
          "À moi"
        ],
        "explain": "\"የእርስዎ\" = Yours (polite).",
        "explainFr": "« የእርስዎ » = À vous."
      },
      {
        "id": "am-k4b4-q4",
        "type": "multiple-choice",
        "question": "What does \"ይህ የማን ነው?\" mean?",
        "questionFr": "Que veut dire « ይህ የማን ነው? » ?",
        "correctAnswer": "Whose is this?",
        "options": [
          "Whose is this?",
          "My bag",
          "Yours (polite)",
          "Mine"
        ],
        "correctAnswerFr": "C'est à qui ?",
        "optionsFr": [
          "C'est à qui ?",
          "Mon sac",
          "À vous",
          "À moi"
        ],
        "explain": "\"ይህ\" = this, \"የማን\" = whose, \"ነው\" = is.",
        "explainFr": "« ይህ » = ceci, « የማን » = à qui, « ነው » = est."
      },
      {
        "id": "am-k4b4-q5",
        "type": "multiple-choice",
        "question": "The bag is yours. What do you say?",
        "questionFr": "Le sac est à toi. Que dis-tu ?",
        "correctAnswer": "ቦርሳዬ ነው",
        "options": [
          "ቦርሳዬ ነው",
          "የእርስዎ ነው",
          "አለቀ",
          "አይ፣ አመሰግናለሁ"
        ]
      },
      {
        "id": "am-k4b4-q6",
        "type": "multiple-choice",
        "question": "What does \"ይህ\" mean?",
        "questionFr": "Que veut dire « ይህ » ?",
        "correctAnswer": "This",
        "options": [
          "This",
          "Mine",
          "My bag",
          "It is my bag"
        ],
        "correctAnswerFr": "Ceci",
        "optionsFr": [
          "Ceci",
          "À moi",
          "Mon sac",
          "C'est mon sac"
        ],
        "explain": "\"ይህ\" = This.",
        "explainFr": "« ይህ » = Ceci."
      },
      {
        "id": "am-k4b4-q7",
        "type": "multiple-choice",
        "question": "What does \"ቦርሳዬ\" mean?",
        "questionFr": "Que veut dire « ቦርሳዬ » ?",
        "correctAnswer": "My bag",
        "options": [
          "Whose is this?",
          "This",
          "My bag",
          "It is my bag"
        ],
        "correctAnswerFr": "Mon sac",
        "optionsFr": [
          "C'est à qui ?",
          "Ceci",
          "Mon sac",
          "C'est mon sac"
        ],
        "explain": "\"-ዬ\" at the end = my: ቦርሳ (bag), ቦርሳዬ (my bag).",
        "explainFr": "« -ዬ » à la fin = mon : ቦርሳ (sac), ቦርሳዬ (mon sac)."
      },
      {
        "id": "am-k4b4-q8",
        "type": "multiple-choice",
        "question": "What does \"ቦርሳዬ ነው\" mean?",
        "questionFr": "Que veut dire « ቦርሳዬ ነው » ?",
        "correctAnswer": "It is my bag",
        "options": [
          "This",
          "It is my bag",
          "My bag",
          "Yours (polite)"
        ],
        "correctAnswerFr": "C'est mon sac",
        "optionsFr": [
          "Ceci",
          "C'est mon sac",
          "Mon sac",
          "À vous"
        ],
        "explain": "\"ቦርሳዬ ነው\" = It is my bag.",
        "explainFr": "« ቦርሳዬ ነው » = C'est mon sac."
      },
      {
        "id": "am-k4b4-q9",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ቀይ ብርጭቆ የእኔ ነው። ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Dawit : « ቀይ ብርጭቆ የእኔ ነው። ይስጡኝ። »",
        "correctAnswer": "Give the red cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse rouge",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"የእኔ ነው\" = it is mine: the red glass.",
        "explainFr": "« የእኔ ነው » = c'est à moi : le verre rouge.",
        "act": {
          "scene": "shop",
          "line": "ቀይ ብርጭቆ የእኔ ነው። ይስጡኝ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k4b4-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Mine\" in Amharic?",
        "questionFr": "Comment dit-on « À moi » en amharique ?",
        "correctAnswer": "የእኔ",
        "options": [
          "የእኔ",
          "ቦርሳዬ ነው",
          "ይህ",
          "ቦርሳዬ"
        ],
        "explain": "\"የ-\" = of: የእኔ = of me, mine; የእርስዎ = yours (polite).",
        "explainFr": "« የ- » = de : የእኔ = de moi, à moi ; የእርስዎ = à vous."
      },
      {
        "id": "am-k4b4-q11",
        "type": "type-answer",
        "question": "Type \"Whose is this?\" in Amharic",
        "questionFr": "Écris « C'est à qui ? » en amharique",
        "correctAnswer": "ይህ የማን ነው",
        "explain": "\"ይህ\" = this, \"የማን\" = whose, \"ነው\" = is.",
        "explainFr": "« ይህ » = ceci, « የማን » = à qui, « ነው » = est."
      },
      {
        "id": "am-k4b4-q12",
        "type": "multiple-choice",
        "question": "How do you say \"It is my bag\" in Amharic?",
        "questionFr": "Comment dit-on « C'est mon sac » en amharique ?",
        "correctAnswer": "ቦርሳዬ ነው",
        "options": [
          "የእርስዎ",
          "ይህ",
          "ቦርሳዬ ነው",
          "የእኔ"
        ],
        "explain": "\"ቦርሳዬ ነው\" = It is my bag.",
        "explainFr": "« ቦርሳዬ ነው » = C'est mon sac."
      },
      {
        "id": "am-k4b4-q13",
        "type": "multiple-choice",
        "question": "\"ዳቦው የእርስዎ ነው።\" Whose bread?",
        "questionFr": "« ዳቦው የእርስዎ ነው። » À qui est le pain ?",
        "correctAnswer": "Yours",
        "options": [
          "Yours",
          "Mine",
          "Nobody's",
          "Gash Tesfaye's"
        ],
        "correctAnswerFr": "À vous",
        "optionsFr": [
          "À vous",
          "À moi",
          "À personne",
          "À Gash Tesfaye"
        ]
      },
      {
        "id": "am-k4b4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Whose is this?\" in Amharic?",
        "questionFr": "Comment dit-on « C'est à qui ? » en amharique ?",
        "correctAnswer": "ይህ የማን ነው?",
        "options": [
          "የእርስዎ",
          "ቦርሳዬ",
          "ይህ የማን ነው?",
          "ይህ"
        ],
        "explain": "\"ይህ\" = this, \"የማን\" = whose, \"ነው\" = is.",
        "explainFr": "« ይህ » = ceci, « የማን » = à qui, « ነው » = est."
      },
      {
        "id": "am-k4b4-q15",
        "type": "multiple-choice",
        "question": "How do you say \"My bag\" in Amharic?",
        "questionFr": "Comment dit-on « Mon sac » en amharique ?",
        "correctAnswer": "ቦርሳዬ",
        "options": [
          "የእኔ",
          "የእርስዎ",
          "ቦርሳዬ",
          "ይህ"
        ],
        "explain": "\"-ዬ\" at the end = my: ቦርሳ (bag), ቦርሳዬ (my bag).",
        "explainFr": "« -ዬ » à la fin = mon : ቦርሳ (sac), ቦርሳዬ (mon sac)."
      },
      {
        "id": "am-k4b4-q16",
        "type": "type-answer",
        "question": "Type \"Yours (polite)\" in Amharic",
        "questionFr": "Écris « À vous » en amharique",
        "correctAnswer": "የእርስዎ",
        "explain": "\"የእርስዎ\" = Yours (polite).",
        "explainFr": "« የእርስዎ » = À vous."
      },
      {
        "id": "am-k4b4-q17",
        "type": "type-answer",
        "question": "Say \"it is my bag\".",
        "questionFr": "Dis « c'est mon sac ».",
        "correctAnswer": "ቦርሳዬ ነው"
      },
      {
        "id": "am-k4b4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Yours (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « À vous » en amharique ?",
        "correctAnswer": "የእርስዎ",
        "options": [
          "የእኔ",
          "ቦርሳዬ",
          "የእርስዎ",
          "ቦርሳዬ ነው"
        ],
        "explain": "\"የእርስዎ\" = Yours (polite).",
        "explainFr": "« የእርስዎ » = À vous."
      },
      {
        "id": "am-k4b4-q19",
        "type": "type-answer",
        "question": "Type \"Mine\" in Amharic",
        "questionFr": "Écris « À moi » en amharique",
        "correctAnswer": "የእኔ",
        "explain": "\"የ-\" = of: የእኔ = of me, mine; የእርስዎ = yours (polite).",
        "explainFr": "« የ- » = de : የእኔ = de moi, à moi ; የእርስዎ = à vous."
      },
      {
        "id": "am-k4b4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"This\" in Amharic?",
        "questionFr": "Comment dit-on « Ceci » en amharique ?",
        "correctAnswer": "ይህ",
        "options": [
          "ይህ የማን ነው?",
          "የእርስዎ",
          "ይህ",
          "ቦርሳዬ ነው"
        ],
        "explain": "\"ይህ\" = This.",
        "explainFr": "« ይህ » = Ceci."
      }
    ]
  },
  {
    "id": "am-k4b-5",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the wants chest",
    "titleFr": "Révision : le coffre des envies",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4b5-q1",
        "type": "multiple-choice",
        "question": "What does \"የእርስዎ\" mean?",
        "questionFr": "Que veut dire « የእርስዎ » ?",
        "correctAnswer": "Yours (polite)",
        "options": [
          "My bag",
          "This",
          "Yours (polite)",
          "Mine"
        ],
        "correctAnswerFr": "À vous",
        "optionsFr": [
          "Mon sac",
          "Ceci",
          "À vous",
          "À moi"
        ],
        "explain": "\"የእርስዎ\" = Yours (polite).",
        "explainFr": "« የእርስዎ » = À vous."
      },
      {
        "id": "am-k4b5-q2",
        "type": "multiple-choice",
        "question": "What does \"ይጨምሩ\" mean?",
        "questionFr": "Que veut dire « ይጨምሩ » ?",
        "correctAnswer": "Add (more)",
        "options": [
          "Add (more)",
          "What do you want? (polite)",
          "I want",
          "A lot, many"
        ],
        "correctAnswerFr": "Ajoutez",
        "optionsFr": [
          "Ajoutez",
          "Que voulez-vous ?",
          "Je veux",
          "Beaucoup"
        ],
        "explain": "\"ይጨምሩ\" = Add (more).",
        "explainFr": "« ይጨምሩ » = Ajoutez."
      },
      {
        "id": "am-k4b5-q3",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ሳሙና አለ? አንድ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ሳሙና አለ? አንድ ይስጡኝ። »",
        "correctAnswer": "Give the soap",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le savon",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "There is soap: give her one (\"አንድ\" = one).",
        "explainFr": "Il y a du savon : donne-lui en un (« አንድ » = un).",
        "act": {
          "scene": "shop",
          "line": "ሳሙና አለ? አንድ ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4b5-q4",
        "type": "multiple-choice",
        "question": "How do you say \"I have money\" in Amharic?",
        "questionFr": "Comment dit-on « J'ai de l'argent » en amharique ?",
        "correctAnswer": "ገንዘብ አለኝ",
        "options": [
          "ገንዘብ አለኝ",
          "ይሸጣል",
          "ገዛ",
          "ነጋዴ"
        ],
        "explain": "\"አለኝ\" = I have (word for word: there is to me).",
        "explainFr": "« አለኝ » = j'ai (mot à mot : il y a à moi)."
      },
      {
        "id": "am-k4b5-q5",
        "type": "multiple-choice",
        "question": "How do you say \"Yours (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « À vous » en amharique ?",
        "correctAnswer": "የእርስዎ",
        "options": [
          "የእኔ",
          "ቦርሳዬ",
          "የእርስዎ",
          "ቦርሳዬ ነው"
        ],
        "explain": "\"የእርስዎ\" = Yours (polite).",
        "explainFr": "« የእርስዎ » = À vous."
      },
      {
        "id": "am-k4b5-q6",
        "type": "multiple-choice",
        "question": "Which word means \"he sells\"?",
        "questionFr": "Quel mot veut dire « il vend » ?",
        "correctAnswer": "ይሸጣል",
        "options": [
          "ይሸጣል",
          "ይገዛል",
          "ይክፈሉ",
          "ያስቀምጡ"
        ]
      },
      {
        "id": "am-k4b5-q7",
        "type": "multiple-choice",
        "question": "How do you say \"He buys\" in Amharic?",
        "questionFr": "Comment dit-on « Il achète » en amharique ?",
        "correctAnswer": "ይገዛል",
        "options": [
          "ገንዘብ የለኝም",
          "ገዛ",
          "ገንዘብ አለኝ",
          "ይገዛል"
        ],
        "explain": "\"ይገዛል\" = He buys.",
        "explainFr": "« ይገዛል » = Il achète."
      },
      {
        "id": "am-k4b5-q8",
        "type": "multiple-choice",
        "question": "How do you say \"It is finished, sold out\" in Amharic?",
        "questionFr": "Comment dit-on « C'est fini, épuisé » en amharique ?",
        "correctAnswer": "አለቀ",
        "options": [
          "አለቀ",
          "ነገ",
          "የለም",
          "ዛሬ"
        ],
        "explain": "\"አለቀ\" = It is finished, sold out.",
        "explainFr": "« አለቀ » = C'est fini, épuisé."
      },
      {
        "id": "am-k4b5-q9",
        "type": "multiple-choice",
        "question": "What does \"ብዙ\" mean?",
        "questionFr": "Que veut dire « ብዙ » ?",
        "correctAnswer": "A lot, many",
        "options": [
          "I want",
          "Add (more)",
          "A little",
          "A lot, many"
        ],
        "correctAnswerFr": "Beaucoup",
        "optionsFr": [
          "Je veux",
          "Ajoutez",
          "Un peu",
          "Beaucoup"
        ],
        "explain": "\"ብዙ\" = A lot, many.",
        "explainFr": "« ብዙ » = Beaucoup."
      },
      {
        "id": "am-k4b5-q10",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ትንሽ ስኳር እፈልጋለሁ።\"",
        "questionFr": "Fais ce que demande Dawit : « ትንሽ ስኳር እፈልጋለሁ። »",
        "correctAnswer": "Give the sugar",
        "options": [
          "Give the soap",
          "Give the eggs",
          "Give the rice",
          "Give the sugar"
        ],
        "correctAnswerFr": "Donne le sucre",
        "optionsFr": [
          "Donne le savon",
          "Donne les œufs",
          "Donne le riz",
          "Donne le sucre"
        ],
        "explain": "\"ትንሽ\" = a little.",
        "explainFr": "« ትንሽ » = un peu.",
        "act": {
          "scene": "shop",
          "line": "ትንሽ ስኳር እፈልጋለሁ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k4b5-q11",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ቀይ ብርጭቆ የእኔ ነው። ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Dawit : « ቀይ ብርጭቆ የእኔ ነው። ይስጡኝ። »",
        "correctAnswer": "Give the red cup",
        "options": [
          "Give the red cup",
          "Give the white cup",
          "Give the black cup",
          "Give the yellow cup"
        ],
        "correctAnswerFr": "Donne la tasse rouge",
        "optionsFr": [
          "Donne la tasse rouge",
          "Donne la tasse blanche",
          "Donne la tasse noire",
          "Donne la tasse jaune"
        ],
        "explain": "\"የእኔ ነው\" = it is mine: the red glass.",
        "explainFr": "« የእኔ ነው » = c'est à moi : le verre rouge.",
        "act": {
          "scene": "shop",
          "line": "ቀይ ብርጭቆ የእኔ ነው። ይስጡኝ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k4b5-q12",
        "type": "multiple-choice",
        "question": "What does \"ነገ ይምጡ\" mean?",
        "questionFr": "Que veut dire « ነገ ይምጡ » ?",
        "correctAnswer": "Come tomorrow",
        "options": [
          "Come tomorrow",
          "It is finished, sold out",
          "There is none, no",
          "There is (some)"
        ],
        "correctAnswerFr": "Venez demain",
        "optionsFr": [
          "Venez demain",
          "C'est fini, épuisé",
          "Il n'y en a pas, non",
          "Il y en a"
        ],
        "explain": "\"ነገ ይምጡ\" = Come tomorrow.",
        "explainFr": "« ነገ ይምጡ » = Venez demain."
      },
      {
        "id": "am-k4b5-q13",
        "type": "multiple-choice",
        "question": "Meron brought things for the shop and says: \"ገንዘብ አለዎት? ሃያ ብር።\" Pay in 10-birr notes.",
        "questionFr": "Meron a livré la boutique et dit : « ገንዘብ አለዎት? ሃያ ብር። » Paie en billets de 10 birr.",
        "correctAnswer": "20",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "\"ገንዘብ አለዎት?\" = do you have money? Twenty birr.",
        "explainFr": "« ገንዘብ አለዎት ? » = vous avez de l'argent ? Vingt birr.",
        "act": {
          "scene": "shop",
          "line": "ገንዘብ አለዎት? ሃያ ብር።",
          "npc": "woman",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4b5-q14",
        "type": "type-answer",
        "question": "Type \"I want\" in Amharic",
        "questionFr": "Écris « Je veux » en amharique",
        "correctAnswer": "እፈልጋለሁ",
        "explain": "\"እፈልጋለሁ\" = I want.",
        "explainFr": "« እፈልጋለሁ » = Je veux."
      },
      {
        "id": "am-k4b5-q15",
        "type": "multiple-choice",
        "question": "The bag is yours. What do you say?",
        "questionFr": "Le sac est à toi. Que dis-tu ?",
        "correctAnswer": "ቦርሳዬ ነው",
        "options": [
          "ቦርሳዬ ነው",
          "የእርስዎ ነው",
          "አለቀ",
          "አይ፣ አመሰግናለሁ"
        ]
      },
      {
        "id": "am-k4b5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"It is my bag\" in Amharic?",
        "questionFr": "Comment dit-on « C'est mon sac » en amharique ?",
        "correctAnswer": "ቦርሳዬ ነው",
        "options": [
          "የእርስዎ",
          "ይህ",
          "ቦርሳዬ ነው",
          "የእኔ"
        ],
        "explain": "\"ቦርሳዬ ነው\" = It is my bag.",
        "explainFr": "« ቦርሳዬ ነው » = C'est mon sac."
      },
      {
        "id": "am-k4b5-q17",
        "type": "multiple-choice",
        "question": "How do you say \"Today\" in Amharic?",
        "questionFr": "Comment dit-on « Aujourd'hui » en amharique ?",
        "correctAnswer": "ዛሬ",
        "options": [
          "ነገ",
          "ዛሬ",
          "የለም",
          "ነገ ይምጡ"
        ],
        "explain": "\"ዛሬ\" = Today.",
        "explainFr": "« ዛሬ » = Aujourd'hui."
      },
      {
        "id": "am-k4b5-q18",
        "type": "multiple-choice",
        "question": "How do you say \"There is none, no\" in Amharic?",
        "questionFr": "Comment dit-on « Il n'y en a pas, non » en amharique ?",
        "correctAnswer": "የለም",
        "options": [
          "ዛሬ",
          "የለም",
          "አለቀ",
          "ነገ ይምጡ"
        ],
        "explain": "\"የለም\" = There is none, no.",
        "explainFr": "« የለም » = Il n'y en a pas, non."
      },
      {
        "id": "am-k4b5-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Add (more)\" in Amharic?",
        "questionFr": "Comment dit-on « Ajoutez » en amharique ?",
        "correctAnswer": "ይጨምሩ",
        "options": [
          "አልፈልግም",
          "ይጨምሩ",
          "እፈልጋለሁ",
          "ምን ይፈልጋሉ?"
        ],
        "explain": "\"ይጨምሩ\" = Add (more).",
        "explainFr": "« ይጨምሩ » = Ajoutez."
      },
      {
        "id": "am-k4b5-q20",
        "type": "type-answer",
        "question": "Say you have money.",
        "questionFr": "Dis que tu as de l'argent.",
        "correctAnswer": "ገንዘብ አለኝ"
      }
    ]
  },
  {
    "id": "am-k4b-6",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "A busy afternoon at the shop",
    "titleFr": "Un après-midi chargé à la boutique",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4b6-q1",
        "type": "multiple-choice",
        "question": "A child comes in: \"ዳቦ እፈልጋለሁ፣ ግን ገንዘብ የለኝም።\" What does it mean?",
        "questionFr": "Un enfant entre : « ዳቦ እፈልጋለሁ፣ ግን ገንዘብ የለኝም። » Que veut-il dire ?",
        "correctAnswer": "I want bread, but I have no money",
        "options": [
          "I want bread, but I have no money",
          "I have bread and money",
          "I sell bread",
          "I do not want bread"
        ],
        "correctAnswerFr": "Je veux du pain, mais je n'ai pas d'argent",
        "optionsFr": [
          "Je veux du pain, mais je n'ai pas d'argent",
          "J'ai du pain et de l'argent",
          "Je vends du pain",
          "Je ne veux pas de pain"
        ],
        "explain": "\"ግን\" = but.",
        "explainFr": "« ግን » = mais."
      },
      {
        "id": "am-k4b6-q2",
        "type": "multiple-choice",
        "question": "\"ዳቦው የእርስዎ ነው።\" Whose bread?",
        "questionFr": "« ዳቦው የእርስዎ ነው። » À qui est le pain ?",
        "correctAnswer": "Yours",
        "options": [
          "Yours",
          "Mine",
          "Nobody's",
          "Gash Tesfaye's"
        ],
        "correctAnswerFr": "À vous",
        "optionsFr": [
          "À vous",
          "À moi",
          "À personne",
          "À Gash Tesfaye"
        ]
      },
      {
        "id": "am-k4b6-q3",
        "type": "multiple-choice",
        "question": "The bag is yours. What do you say?",
        "questionFr": "Le sac est à toi. Que dis-tu ?",
        "correctAnswer": "ቦርሳዬ ነው",
        "options": [
          "ቦርሳዬ ነው",
          "የእርስዎ ነው",
          "አለቀ",
          "አይ፣ አመሰግናለሁ"
        ]
      },
      {
        "id": "am-k4b6-q4",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ዳቦውን ይስጡት፣ ስጦታ ነው።\"",
        "questionFr": "Fais ce que demande Meron : « ዳቦውን ይስጡት፣ ስጦታ ነው። »",
        "correctAnswer": "Give the bread",
        "options": [
          "Give the soap",
          "Give the bread",
          "Give the eggs",
          "Give the oil"
        ],
        "correctAnswerFr": "Donne le pain",
        "optionsFr": [
          "Donne le savon",
          "Donne le pain",
          "Donne les œufs",
          "Donne l'huile"
        ],
        "explain": "Meron gives it as a gift (\"ስጦታ ነው\" = it is a gift): hand him the bread.",
        "explainFr": "Meron l'offre (« ስጦታ ነው » = c'est un cadeau) : donne-lui le pain.",
        "act": {
          "scene": "shop",
          "line": "ዳቦውን ይስጡት፣ ስጦታ ነው።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4b6-q5",
        "type": "type-answer",
        "question": "Type \"I don't want\" in Amharic",
        "questionFr": "Écris « Je ne veux pas » en amharique",
        "correctAnswer": "አልፈልግም",
        "explain": "\"አል-…-ም\" around a verb = not: እፈልጋለሁ (I want), አልፈልግም (I do not want).",
        "explainFr": "« አል-…-ም » autour d'un verbe = ne … pas : እፈልጋለሁ (je veux), አልፈልግም (je ne veux pas)."
      },
      {
        "id": "am-k4b6-q6",
        "type": "multiple-choice",
        "question": "\"ወይዘሮ አልማዝ ዳቦ ይሸጣሉ።\" What does she do?",
        "questionFr": "« ወይዘሮ አልማዝ ዳቦ ይሸጣሉ። » Que fait-elle ?",
        "correctAnswer": "She sells bread",
        "options": [
          "She sells bread",
          "She buys bread",
          "She eats bread",
          "She bakes bread"
        ],
        "correctAnswerFr": "Elle vend du pain",
        "optionsFr": [
          "Elle vend du pain",
          "Elle achète du pain",
          "Elle mange du pain",
          "Elle fait du pain"
        ],
        "explain": "\"ይሸጣሉ\" = she sells, the polite form for an older woman (\"ይሸጣል\" for a man).",
        "explainFr": "« ይሸጣሉ » = elle vend, forme polie pour une femme plus âgée."
      },
      {
        "id": "am-k4b6-q7",
        "type": "multiple-choice",
        "question": "Gash Tesfaye asks for sugar. It is sold out. What do you say?",
        "questionFr": "Gash Tesfaye demande du sucre. Il n'y en a plus. Que dis-tu ?",
        "correctAnswer": "ስኳር አለቀ፣ ጋሽ",
        "options": [
          "ስኳር አለቀ፣ ጋሽ",
          "ስኳር አለ፣ ጋሽ",
          "ስኳር እፈልጋለሁ፣ ጋሽ",
          "የእኔ ስኳር ነው፣ ጋሽ"
        ]
      },
      {
        "id": "am-k4b6-q8",
        "type": "multiple-choice",
        "question": "What does \"ትንሽ\" mean?",
        "questionFr": "Que veut dire « ትንሽ » ?",
        "correctAnswer": "A little",
        "options": [
          "I don't want",
          "Add (more)",
          "A little",
          "I want"
        ],
        "correctAnswerFr": "Un peu",
        "optionsFr": [
          "Je ne veux pas",
          "Ajoutez",
          "Un peu",
          "Je veux"
        ],
        "explain": "\"ትንሽ\" = A little.",
        "explainFr": "« ትንሽ » = Un peu."
      },
      {
        "id": "am-k4b6-q9",
        "type": "type-answer",
        "question": "Type \"I have money\" in Amharic",
        "questionFr": "Écris « J'ai de l'argent » en amharique",
        "correctAnswer": "ገንዘብ አለኝ",
        "explain": "\"አለኝ\" = I have (word for word: there is to me).",
        "explainFr": "« አለኝ » = j'ai (mot à mot : il y a à moi)."
      },
      {
        "id": "am-k4b6-q10",
        "type": "multiple-choice",
        "question": "Gash Tesfaye brought things for the shop and says: \"ገንዘብ አለዎት? አርባ ብር።\" Pay in 10-birr notes.",
        "questionFr": "Gash Tesfaye a livré la boutique et dit : « ገንዘብ አለዎት? አርባ ብር። » Paie en billets de 10 birr.",
        "correctAnswer": "40",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "40 birr.",
        "explainFr": "40 birr.",
        "act": {
          "scene": "shop",
          "line": "ገንዘብ አለዎት? አርባ ብር።",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4b6-q11",
        "type": "multiple-choice",
        "question": "What does \"ይህ የማን ነው?\" mean?",
        "questionFr": "Que veut dire « ይህ የማን ነው? » ?",
        "correctAnswer": "Whose is this?",
        "options": [
          "Whose is this?",
          "My bag",
          "Yours (polite)",
          "Mine"
        ],
        "correctAnswerFr": "C'est à qui ?",
        "optionsFr": [
          "C'est à qui ?",
          "Mon sac",
          "À vous",
          "À moi"
        ],
        "explain": "\"ይህ\" = this, \"የማን\" = whose, \"ነው\" = is.",
        "explainFr": "« ይህ » = ceci, « የማን » = à qui, « ነው » = est."
      },
      {
        "id": "am-k4b6-q12",
        "type": "type-answer",
        "question": "Type \"There is (some)\" in Amharic",
        "questionFr": "Écris « Il y en a » en amharique",
        "correctAnswer": "አለ",
        "explain": "\"አለ\" = There is (some).",
        "explainFr": "« አለ » = Il y en a."
      },
      {
        "id": "am-k4b6-q13",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ሳሙናውን ከወንበሩ ስር ያስቀምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ሳሙናውን ከወንበሩ ስር ያስቀምጡ። »",
        "correctAnswer": "Put the soap under the bench",
        "options": [
          "Put the soap on the table",
          "Put the soap in the basket",
          "Put the soap under the bench",
          "Put the bread under the bench"
        ],
        "correctAnswerFr": "Mets le savon sous le banc",
        "optionsFr": [
          "Mets le savon sur la table",
          "Mets le savon dans le panier",
          "Mets le savon sous le banc",
          "Mets le pain sous le banc"
        ],
        "explain": "Soap under the bench.",
        "explainFr": "Le savon sous le banc.",
        "act": {
          "scene": "shop",
          "line": "ሳሙናውን ከወንበሩ ስር ያስቀምጡ።",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "am-k4b6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"I have money\" in Amharic?",
        "questionFr": "Comment dit-on « J'ai de l'argent » en amharique ?",
        "correctAnswer": "ገንዘብ አለኝ",
        "options": [
          "ገንዘብ አለኝ",
          "ይሸጣል",
          "ገዛ",
          "ነጋዴ"
        ],
        "explain": "\"አለኝ\" = I have (word for word: there is to me).",
        "explainFr": "« አለኝ » = j'ai (mot à mot : il y a à moi)."
      },
      {
        "id": "am-k4b6-q15",
        "type": "type-answer",
        "question": "Type \"There is none, no\" in Amharic",
        "questionFr": "Écris « Il n'y en a pas, non » en amharique",
        "correctAnswer": "የለም",
        "explain": "\"የለም\" = There is none, no.",
        "explainFr": "« የለም » = Il n'y en a pas, non."
      },
      {
        "id": "am-k4b6-q16",
        "type": "multiple-choice",
        "question": "Closing time. Meron: \"ዛሬ ብዙ ሸጥኩ!\" How was the day?",
        "questionFr": "La fermeture. Meron : « ዛሬ ብዙ ሸጥኩ ! » Comment était la journée ?",
        "correctAnswer": "She sold a lot",
        "options": [
          "She sold a lot",
          "She bought a lot",
          "She slept a lot",
          "She sold nothing"
        ],
        "correctAnswerFr": "Elle a beaucoup vendu",
        "optionsFr": [
          "Elle a beaucoup vendu",
          "Elle a beaucoup acheté",
          "Elle a beaucoup dormi",
          "Elle n'a rien vendu"
        ]
      },
      {
        "id": "am-k4b6-q17",
        "type": "multiple-choice",
        "question": "How do you say \"He sells\" in Amharic?",
        "questionFr": "Comment dit-on « Il vend » en amharique ?",
        "correctAnswer": "ይሸጣል",
        "options": [
          "ይገዛል",
          "ገንዘብ አለኝ",
          "ገንዘብ የለኝም",
          "ይሸጣል"
        ],
        "explain": "\"ይሸጣል\" = He sells.",
        "explainFr": "« ይሸጣል » = Il vend."
      },
      {
        "id": "am-k4b6-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Buy, he bought\" in Amharic?",
        "questionFr": "Comment dit-on « Acheter, il a acheté » en amharique ?",
        "correctAnswer": "ገዛ",
        "options": [
          "ገዛ",
          "ይሸጣል",
          "ይገዛል",
          "ገንዘብ የለኝም"
        ],
        "explain": "\"ገዛ\" = Buy, he bought.",
        "explainFr": "« ገዛ » = Acheter, il a acheté."
      },
      {
        "id": "am-k4b6-q19",
        "type": "type-answer",
        "question": "Say you want rice.",
        "questionFr": "Dis que tu veux du riz.",
        "correctAnswer": "ሩዝ እፈልጋለሁ"
      },
      {
        "id": "am-k4b6-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is my bag\" in Amharic?",
        "questionFr": "Comment dit-on « C'est mon sac » en amharique ?",
        "correctAnswer": "ቦርሳዬ ነው",
        "options": [
          "የእርስዎ",
          "ይህ",
          "ቦርሳዬ ነው",
          "የእኔ"
        ],
        "explain": "\"ቦርሳዬ ነው\" = It is my bag.",
        "explainFr": "« ቦርሳዬ ነው » = C'est mon sac."
      }
    ]
  },
  {
    "id": "am-k4b-7",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 2,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The trader test",
    "titleFr": "L'épreuve du commerçant",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4b7-q1",
        "type": "multiple-choice",
        "question": "The trader test. A customer: \"ሩዝ አለ?\" There is none. Best answer?",
        "questionFr": "L'épreuve du commerçant. Un client : « ሩዝ አለ ? » Il n'y en a pas. Meilleure réponse ?",
        "correctAnswer": "አይ፣ የለም። ነገ ይምጡ",
        "options": [
          "አይ፣ የለም። ነገ ይምጡ",
          "አዎ፣ አለ",
          "ሩዝ እፈልጋለሁ",
          "የእኔ ሩዝ ነው"
        ],
        "talk": {
          "who": "elder",
          "line": "ሩዝ አለ?"
        }
      },
      {
        "id": "am-k4b7-m1",
        "type": "multiple-choice",
        "question": "All the bread is sold. What does Meron say?",
        "questionFr": "Tout le pain est vendu. Que dit Meron ?",
        "correctAnswer": "ዳቦ አለቀ",
        "options": [
          "ዳቦ አለቀ",
          "ዳቦ አለ",
          "ዳቦ እፈልጋለሁ",
          "ዳቦ ይገዛል"
        ]
      },
      {
        "id": "am-k4b7-m2",
        "type": "multiple-choice",
        "question": "Do what Meron says: \"ሳሙናውን ከወንበሩ ስር ያስቀምጡ።\"",
        "questionFr": "Fais ce que dit Meron : « ሳሙናውን ከወንበሩ ስር ያስቀምጡ። »",
        "correctAnswer": "Put the soap under the bench",
        "options": [
          "Put the soap on the table",
          "Put the soap in the basket",
          "Put the soap under the bench",
          "Put the bread under the bench"
        ],
        "correctAnswerFr": "Mets le savon sous le banc",
        "optionsFr": [
          "Mets le savon sur la table",
          "Mets le savon dans le panier",
          "Mets le savon sous le banc",
          "Mets le pain sous le banc"
        ],
        "explain": "Soap under the bench.",
        "explainFr": "Le savon sous le banc.",
        "act": {
          "scene": "shop",
          "line": "ሳሙናውን ከወንበሩ ስር ያስቀምጡ።",
          "npc": "woman",
          "put": true
        }
      },
      {
        "id": "am-k4b7-m3",
        "type": "multiple-choice",
        "question": "What does \"አልፈልግም\" mean?",
        "questionFr": "Que veut dire « አልፈልግም » ?",
        "correctAnswer": "I don't want",
        "options": [
          "I want",
          "Add (more)",
          "A little",
          "I don't want"
        ],
        "correctAnswerFr": "Je ne veux pas",
        "optionsFr": [
          "Je veux",
          "Ajoutez",
          "Un peu",
          "Je ne veux pas"
        ],
        "explain": "\"አል-…-ም\" around a verb = not: እፈልጋለሁ (I want), አልፈልግም (I do not want).",
        "explainFr": "« አል-…-ም » autour d'un verbe = ne … pas : እፈልጋለሁ (je veux), አልፈልግም (je ne veux pas)."
      },
      {
        "id": "am-k4b7-m4",
        "type": "multiple-choice",
        "question": "How do you say \"I don't have money\" in Amharic?",
        "questionFr": "Comment dit-on « Je n'ai pas d'argent » en amharique ?",
        "correctAnswer": "ገንዘብ የለኝም",
        "options": [
          "ገዛ",
          "ይሸጣል",
          "ነጋዴ",
          "ገንዘብ የለኝም"
        ],
        "explain": "\"የለኝም\" = I do not have.",
        "explainFr": "« የለኝም » = je n'ai pas."
      },
      {
        "id": "am-k4b7-m5",
        "type": "multiple-choice",
        "question": "How do you say \"My bag\" in Amharic?",
        "questionFr": "Comment dit-on « Mon sac » en amharique ?",
        "correctAnswer": "ቦርሳዬ",
        "options": [
          "የእኔ",
          "የእርስዎ",
          "ቦርሳዬ",
          "ይህ"
        ],
        "explain": "\"-ዬ\" at the end = my: ቦርሳ (bag), ቦርሳዬ (my bag).",
        "explainFr": "« -ዬ » à la fin = mon : ቦርሳ (sac), ቦርሳዬ (mon sac)."
      },
      {
        "id": "am-k4b7-m6",
        "type": "multiple-choice",
        "question": "What does \"ይጨምሩ\" mean?",
        "questionFr": "Que veut dire « ይጨምሩ » ?",
        "correctAnswer": "Add (more)",
        "options": [
          "Add (more)",
          "What do you want? (polite)",
          "I want",
          "A lot, many"
        ],
        "correctAnswerFr": "Ajoutez",
        "optionsFr": [
          "Ajoutez",
          "Que voulez-vous ?",
          "Je veux",
          "Beaucoup"
        ],
        "explain": "\"ይጨምሩ\" = Add (more).",
        "explainFr": "« ይጨምሩ » = Ajoutez."
      },
      {
        "id": "am-k4b7-m7",
        "type": "multiple-choice",
        "question": "What does \"የለም\" mean?",
        "questionFr": "Que veut dire « የለም » ?",
        "correctAnswer": "There is none, no",
        "options": [
          "Tomorrow",
          "Come tomorrow",
          "There is none, no",
          "It is finished, sold out"
        ],
        "correctAnswerFr": "Il n'y en a pas, non",
        "optionsFr": [
          "Demain",
          "Venez demain",
          "Il n'y en a pas, non",
          "C'est fini, épuisé"
        ],
        "explain": "\"የለም\" = There is none, no.",
        "explainFr": "« የለም » = Il n'y en a pas, non."
      },
      {
        "id": "am-k4b7-m8",
        "type": "multiple-choice",
        "question": "What does \"ነገ ይምጡ\" mean?",
        "questionFr": "Que veut dire « ነገ ይምጡ » ?",
        "correctAnswer": "Come tomorrow",
        "options": [
          "Come tomorrow",
          "It is finished, sold out",
          "There is none, no",
          "There is (some)"
        ],
        "correctAnswerFr": "Venez demain",
        "optionsFr": [
          "Venez demain",
          "C'est fini, épuisé",
          "Il n'y en a pas, non",
          "Il y en a"
        ],
        "explain": "\"ነገ ይምጡ\" = Come tomorrow.",
        "explainFr": "« ነገ ይምጡ » = Venez demain."
      },
      {
        "id": "am-k4b7-m9",
        "type": "type-answer",
        "question": "Type \"Mine\" in Amharic",
        "questionFr": "Écris « À moi » en amharique",
        "correctAnswer": "የእኔ",
        "explain": "\"የ-\" = of: የእኔ = of me, mine; የእርስዎ = yours (polite).",
        "explainFr": "« የ- » = de : የእኔ = de moi, à moi ; የእርስዎ = à vous."
      },
      {
        "id": "am-k4b7-m10",
        "type": "multiple-choice",
        "question": "\"ዳቦው የእርስዎ ነው።\" Whose bread?",
        "questionFr": "« ዳቦው የእርስዎ ነው። » À qui est le pain ?",
        "correctAnswer": "Yours",
        "options": [
          "Yours",
          "Mine",
          "Nobody's",
          "Gash Tesfaye's"
        ],
        "correctAnswerFr": "À vous",
        "optionsFr": [
          "À vous",
          "À moi",
          "À personne",
          "À Gash Tesfaye"
        ]
      },
      {
        "id": "am-k4b7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"I don't want\" in Amharic?",
        "questionFr": "Comment dit-on « Je ne veux pas » en amharique ?",
        "correctAnswer": "አልፈልግም",
        "options": [
          "እፈልጋለሁ",
          "ብዙ",
          "ይጨምሩ",
          "አልፈልግም"
        ],
        "explain": "\"አል-…-ም\" around a verb = not: እፈልጋለሁ (I want), አልፈልግም (I do not want).",
        "explainFr": "« አል-…-ም » autour d'un verbe = ne … pas : እፈልጋለሁ (je veux), አልፈልግም (je ne veux pas)."
      },
      {
        "id": "am-k4b7-m12",
        "type": "type-answer",
        "question": "Say you want rice.",
        "questionFr": "Dis que tu veux du riz.",
        "correctAnswer": "ሩዝ እፈልጋለሁ"
      },
      {
        "id": "am-k4b7-m13",
        "type": "multiple-choice",
        "question": "How do you say \"He sells\" in Amharic?",
        "questionFr": "Comment dit-on « Il vend » en amharique ?",
        "correctAnswer": "ይሸጣል",
        "options": [
          "ይገዛል",
          "ገንዘብ አለኝ",
          "ገንዘብ የለኝም",
          "ይሸጣል"
        ],
        "explain": "\"ይሸጣል\" = He sells.",
        "explainFr": "« ይሸጣል » = Il vend."
      },
      {
        "id": "am-k4b7-m14",
        "type": "type-answer",
        "question": "Type \"There is none, no\" in Amharic",
        "questionFr": "Écris « Il n'y en a pas, non » en amharique",
        "correctAnswer": "የለም",
        "explain": "\"የለም\" = There is none, no.",
        "explainFr": "« የለም » = Il n'y en a pas, non."
      },
      {
        "id": "am-k4b7-m15",
        "type": "multiple-choice",
        "question": "What does \"ነጋዴ\" mean?",
        "questionFr": "Que veut dire « ነጋዴ » ?",
        "correctAnswer": "Trader, merchant",
        "options": [
          "I have money",
          "He buys",
          "Trader, merchant",
          "Buy, he bought"
        ],
        "correctAnswerFr": "Commerçant",
        "optionsFr": [
          "J'ai de l'argent",
          "Il achète",
          "Commerçant",
          "Acheter, il a acheté"
        ],
        "explain": "\"ነጋዴ\" = Trader, merchant.",
        "explainFr": "« ነጋዴ » = Commerçant."
      },
      {
        "id": "am-k4b7-m16",
        "type": "multiple-choice",
        "question": "Gash Tesfaye brought things for the shop and says: \"ገንዘብ አለዎት? አርባ ብር።\" Pay in 10-birr notes.",
        "questionFr": "Gash Tesfaye a livré la boutique et dit : « ገንዘብ አለዎት? አርባ ብር። » Paie en billets de 10 birr.",
        "correctAnswer": "40",
        "options": [
          "20",
          "30",
          "40",
          "50"
        ],
        "explain": "40 birr.",
        "explainFr": "40 birr.",
        "act": {
          "scene": "shop",
          "line": "ገንዘብ አለዎት? አርባ ብር።",
          "npc": "elder",
          "count": "money",
          "unit": 10
        }
      },
      {
        "id": "am-k4b7-m17",
        "type": "multiple-choice",
        "question": "What does \"ቦርሳዬ\" mean?",
        "questionFr": "Que veut dire « ቦርሳዬ » ?",
        "correctAnswer": "My bag",
        "options": [
          "Whose is this?",
          "This",
          "My bag",
          "It is my bag"
        ],
        "correctAnswerFr": "Mon sac",
        "optionsFr": [
          "C'est à qui ?",
          "Ceci",
          "Mon sac",
          "C'est mon sac"
        ],
        "explain": "\"-ዬ\" at the end = my: ቦርሳ (bag), ቦርሳዬ (my bag).",
        "explainFr": "« -ዬ » à la fin = mon : ቦርሳ (sac), ቦርሳዬ (mon sac)."
      },
      {
        "id": "am-k4b7-m18",
        "type": "type-answer",
        "question": "Type \"Buy, he bought\" in Amharic",
        "questionFr": "Écris « Acheter, il a acheté » en amharique",
        "correctAnswer": "ገዛ",
        "explain": "\"ገዛ\" = Buy, he bought.",
        "explainFr": "« ገዛ » = Acheter, il a acheté."
      },
      {
        "id": "am-k4b7-q20",
        "type": "multiple-choice",
        "question": "Weyzero Almaz: \"መሸጥ ያውቃሉ!\" What does she say?",
        "questionFr": "Weyzero Almaz : « መሸጥ ያውቃሉ ! » Que dit-elle ?",
        "correctAnswer": "You know how to sell!",
        "options": [
          "You know how to sell!",
          "You are late!",
          "Go home!",
          "Buy bread!"
        ],
        "correctAnswerFr": "Tu sais vendre !",
        "optionsFr": [
          "Tu sais vendre !",
          "Tu es en retard !",
          "Rentre !",
          "Achète du pain !"
        ],
        "explain": "\"መሸጥ\" = to sell, \"ያውቃሉ\" = you know.",
        "explainFr": "« መሸጥ » = vendre, « ያውቃሉ » = vous savez.",
        "talk": {
          "who": "ada",
          "line": "መሸጥ ያውቃሉ!",
          "wave": true
        }
      }
    ]
  },
  {
    "id": "am-k4c-1",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 1,
    "type": "vocabulary",
    "title": "ትልቅ, ትንሽ: big and small",
    "titleFr": "ትልቅ, ትንሽ : grand et petit",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4c1-q1",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ትልቁን ጨርቅ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ትልቁን ጨርቅ ይስጡኝ። »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne le sac"
        ],
        "explain": "\"ትልቁን\" = the big one: the big cloth.",
        "explainFr": "« ትልቁን » = le grand : le grand tissu.",
        "act": {
          "scene": "cloth",
          "line": "ትልቁን ጨርቅ ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4c1-q2",
        "type": "multiple-choice",
        "question": "What does \"ትልቅ\" mean?",
        "questionFr": "Que veut dire « ትልቅ » ?",
        "correctAnswer": "Big",
        "options": [
          "Shirt",
          "Cap, hat",
          "Big",
          "Small, a little"
        ],
        "correctAnswerFr": "Grand",
        "optionsFr": [
          "Chemise",
          "Bonnet, chapeau",
          "Grand",
          "Petit, un peu"
        ],
        "explain": "\"ትልቅ\" = Big.",
        "explainFr": "« ትልቅ » = Grand."
      },
      {
        "id": "am-k4c1-q3",
        "type": "multiple-choice",
        "question": "What does \"ትንሽ\" mean?",
        "questionFr": "Que veut dire « ትንሽ » ?",
        "correctAnswer": "Small, a little",
        "options": [
          "Small, a little",
          "Clothes",
          "Shirt",
          "Cap, hat"
        ],
        "correctAnswerFr": "Petit, un peu",
        "optionsFr": [
          "Petit, un peu",
          "Vêtements",
          "Chemise",
          "Bonnet, chapeau"
        ],
        "explain": "\"ትንሽ\" = Small, a little.",
        "explainFr": "« ትንሽ » = Petit, un peu."
      },
      {
        "id": "am-k4c1-q4",
        "type": "multiple-choice",
        "question": "What does \"ጨርቅ\" mean?",
        "questionFr": "Que veut dire « ጨርቅ » ?",
        "correctAnswer": "Cloth",
        "options": [
          "Cloth",
          "Big",
          "Shirt",
          "Cap, hat"
        ],
        "correctAnswerFr": "Tissu",
        "optionsFr": [
          "Tissu",
          "Grand",
          "Chemise",
          "Bonnet, chapeau"
        ],
        "explain": "\"ጨርቅ\" = cloth; Ethiopian white cotton is woven on the loom by the ሸማኔ (weaver).",
        "explainFr": "« ጨርቅ » = tissu ; le coton blanc éthiopien est tissé au métier."
      },
      {
        "id": "am-k4c1-q5",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"ትንሽ ኮፍያ እፈልጋለሁ።\"",
        "questionFr": "Fais ce que demande Dawit : « ትንሽ ኮፍያ እፈልጋለሁ። »",
        "correctAnswer": "Give the cap",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the sandals"
        ],
        "correctAnswerFr": "Donne le bonnet",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne les sandales"
        ],
        "explain": "\"ኮፍያ\" = cap, \"ትንሽ\" = small.",
        "explainFr": "« ኮፍያ » = bonnet, « ትንሽ » = petit.",
        "act": {
          "scene": "cloth",
          "line": "ትንሽ ኮፍያ እፈልጋለሁ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k4c1-q6",
        "type": "multiple-choice",
        "question": "What does \"ልብስ\" mean?",
        "questionFr": "Que veut dire « ልብስ » ?",
        "correctAnswer": "Clothes",
        "options": [
          "Small, a little",
          "Clothes",
          "Shirt",
          "Cap, hat"
        ],
        "correctAnswerFr": "Vêtements",
        "optionsFr": [
          "Petit, un peu",
          "Vêtements",
          "Chemise",
          "Bonnet, chapeau"
        ],
        "explain": "\"ልብስ\" = Clothes.",
        "explainFr": "« ልብስ » = Vêtements."
      },
      {
        "id": "am-k4c1-q7",
        "type": "multiple-choice",
        "question": "What does \"ሸሚዝ\" mean?",
        "questionFr": "Que veut dire « ሸሚዝ » ?",
        "correctAnswer": "Shirt",
        "options": [
          "Shirt",
          "Small, a little",
          "Cap, hat",
          "Big"
        ],
        "correctAnswerFr": "Chemise",
        "optionsFr": [
          "Chemise",
          "Petit, un peu",
          "Bonnet, chapeau",
          "Grand"
        ],
        "explain": "\"ሸሚዝ\" = Shirt.",
        "explainFr": "« ሸሚዝ » = Chemise."
      },
      {
        "id": "am-k4c1-q8",
        "type": "multiple-choice",
        "question": "What does \"ኮፍያ\" mean?",
        "questionFr": "Que veut dire « ኮፍያ » ?",
        "correctAnswer": "Cap, hat",
        "options": [
          "Cloth",
          "Small, a little",
          "Cap, hat",
          "Clothes"
        ],
        "correctAnswerFr": "Bonnet, chapeau",
        "optionsFr": [
          "Tissu",
          "Petit, un peu",
          "Bonnet, chapeau",
          "Vêtements"
        ],
        "explain": "\"ኮፍያ\" = Cap, hat.",
        "explainFr": "« ኮፍያ » = Bonnet, chapeau."
      },
      {
        "id": "am-k4c1-q9",
        "type": "multiple-choice",
        "question": "Which word means clothes?",
        "questionFr": "Quel mot veut dire vêtements ?",
        "correctAnswer": "ልብስ",
        "options": [
          "ልብስ",
          "ሳሙና",
          "ዳቦ",
          "ብርጭቆ"
        ]
      },
      {
        "id": "am-k4c1-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Big\" in Amharic?",
        "questionFr": "Comment dit-on « Grand » en amharique ?",
        "correctAnswer": "ትልቅ",
        "options": [
          "ልብስ",
          "ጨርቅ",
          "ትልቅ",
          "ኮፍያ"
        ],
        "explain": "\"ትልቅ\" = Big.",
        "explainFr": "« ትልቅ » = Grand."
      },
      {
        "id": "am-k4c1-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Shirt\" in Amharic?",
        "questionFr": "Comment dit-on « Chemise » en amharique ?",
        "correctAnswer": "ሸሚዝ",
        "options": [
          "ሸሚዝ",
          "ጨርቅ",
          "ትልቅ",
          "ኮፍያ"
        ],
        "explain": "\"ሸሚዝ\" = Shirt.",
        "explainFr": "« ሸሚዝ » = Chemise."
      },
      {
        "id": "am-k4c1-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Cap, hat\" in Amharic?",
        "questionFr": "Comment dit-on « Bonnet, chapeau » en amharique ?",
        "correctAnswer": "ኮፍያ",
        "options": [
          "ትንሽ",
          "ሸሚዝ",
          "ጨርቅ",
          "ኮፍያ"
        ],
        "explain": "\"ኮፍያ\" = Cap, hat.",
        "explainFr": "« ኮፍያ » = Bonnet, chapeau."
      },
      {
        "id": "am-k4c1-q13",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ሸሚዙን ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ሸሚዙን ይስጡኝ። »",
        "correctAnswer": "Give the shirt",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne la chemise",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne le sac"
        ],
        "explain": "\"ሸሚዝ\" = shirt.",
        "explainFr": "« ሸሚዝ » = chemise.",
        "act": {
          "scene": "cloth",
          "line": "ሸሚዙን ይስጡኝ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4c1-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Small, a little\" in Amharic?",
        "questionFr": "Comment dit-on « Petit, un peu » en amharique ?",
        "correctAnswer": "ትንሽ",
        "options": [
          "ጨርቅ",
          "ትንሽ",
          "ትልቅ",
          "ኮፍያ"
        ],
        "explain": "\"ትንሽ\" = Small, a little.",
        "explainFr": "« ትንሽ » = Petit, un peu."
      },
      {
        "id": "am-k4c1-q15",
        "type": "type-answer",
        "question": "Type \"Big\" in Amharic",
        "questionFr": "Écris « Grand » en amharique",
        "correctAnswer": "ትልቅ",
        "explain": "\"ትልቅ\" = Big.",
        "explainFr": "« ትልቅ » = Grand."
      },
      {
        "id": "am-k4c1-q16",
        "type": "type-answer",
        "question": "Type \"Cloth\" in Amharic",
        "questionFr": "Écris « Tissu » en amharique",
        "correctAnswer": "ጨርቅ",
        "explain": "\"ጨርቅ\" = cloth; Ethiopian white cotton is woven on the loom by the ሸማኔ (weaver).",
        "explainFr": "« ጨርቅ » = tissu ; le coton blanc éthiopien est tissé au métier."
      },
      {
        "id": "am-k4c1-q17",
        "type": "multiple-choice",
        "question": "Meron's cloth is very big. Which word fits?",
        "questionFr": "Le tissu de Meron est très grand. Quel mot convient ?",
        "correctAnswer": "ትልቅ",
        "options": [
          "ትልቅ",
          "ትንሽ",
          "አለቀ",
          "የለም"
        ]
      },
      {
        "id": "am-k4c1-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Cloth\" in Amharic?",
        "questionFr": "Comment dit-on « Tissu » en amharique ?",
        "correctAnswer": "ጨርቅ",
        "options": [
          "ጨርቅ",
          "ኮፍያ",
          "ትልቅ",
          "ትንሽ"
        ],
        "explain": "\"ጨርቅ\" = cloth; Ethiopian white cotton is woven on the loom by the ሸማኔ (weaver).",
        "explainFr": "« ጨርቅ » = tissu ; le coton blanc éthiopien est tissé au métier."
      },
      {
        "id": "am-k4c1-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Clothes\" in Amharic?",
        "questionFr": "Comment dit-on « Vêtements » en amharique ?",
        "correctAnswer": "ልብስ",
        "options": [
          "ጨርቅ",
          "ልብስ",
          "ሸሚዝ",
          "ኮፍያ"
        ],
        "explain": "\"ልብስ\" = Clothes.",
        "explainFr": "« ልብስ » = Vêtements."
      },
      {
        "id": "am-k4c1-q20",
        "type": "type-answer",
        "question": "Type \"Small, a little\" in Amharic",
        "questionFr": "Écris « Petit, un peu » en amharique",
        "correctAnswer": "ትንሽ",
        "explain": "\"ትንሽ\" = Small, a little.",
        "explainFr": "« ትንሽ » = Petit, un peu."
      }
    ]
  },
  {
    "id": "am-k4c-2",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 2,
    "type": "vocabulary",
    "title": "አዲስ, አሮጌ: new and old at the cloth stall",
    "titleFr": "አዲስ, አሮጌ : neuf et vieux au stand de tissus",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4c2-q1",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"አዲስ ጫማ እፈልጋለሁ።\"",
        "questionFr": "Fais ce que demande Meron : « አዲስ ጫማ እፈልጋለሁ። »",
        "correctAnswer": "Give the sandals",
        "options": [
          "Give the cloth",
          "Give the sandals",
          "Give the head-tie",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne les sandales",
        "optionsFr": [
          "Donne le tissu",
          "Donne les sandales",
          "Donne le foulard",
          "Donne le sac"
        ],
        "explain": "\"ጫማ\" = shoes, \"አዲስ\" = new.",
        "explainFr": "« ጫማ » = chaussures, « አዲስ » = neuves.",
        "act": {
          "scene": "cloth",
          "line": "አዲስ ጫማ እፈልጋለሁ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4c2-q2",
        "type": "multiple-choice",
        "question": "What does \"አዲስ\" mean?",
        "questionFr": "Que veut dire « አዲስ » ?",
        "correctAnswer": "New",
        "options": [
          "Shoes",
          "Old (things)",
          "New",
          "It is beautiful"
        ],
        "correctAnswerFr": "Neuf",
        "optionsFr": [
          "Chaussures",
          "Vieux (choses)",
          "Neuf",
          "C'est beau"
        ],
        "explain": "\"አዲስ\" = new: አዲስ አበባ, the capital, is \"new flower\".",
        "explainFr": "« አዲስ » = neuf : አዲስ አበባ, la capitale, c'est « nouvelle fleur »."
      },
      {
        "id": "am-k4c2-q3",
        "type": "multiple-choice",
        "question": "What does \"አሮጌ\" mean?",
        "questionFr": "Que veut dire « አሮጌ » ?",
        "correctAnswer": "Old (things)",
        "options": [
          "New",
          "Shoes",
          "Netela (white shawl)",
          "Old (things)"
        ],
        "correctAnswerFr": "Vieux (choses)",
        "optionsFr": [
          "Neuf",
          "Chaussures",
          "Netela (châle blanc)",
          "Vieux (choses)"
        ],
        "explain": "\"አሮጌ\" = Old (things).",
        "explainFr": "« አሮጌ » = Vieux (choses)."
      },
      {
        "id": "am-k4c2-q4",
        "type": "multiple-choice",
        "question": "What does \"ጫማ\" mean?",
        "questionFr": "Que veut dire « ጫማ » ?",
        "correctAnswer": "Shoes",
        "options": [
          "Shoes",
          "New",
          "It is beautiful",
          "Old (things)"
        ],
        "correctAnswerFr": "Chaussures",
        "optionsFr": [
          "Chaussures",
          "Neuf",
          "C'est beau",
          "Vieux (choses)"
        ],
        "explain": "\"ጫማ\" = Shoes.",
        "explainFr": "« ጫማ » = Chaussures."
      },
      {
        "id": "am-k4c2-q5",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ነጠላውን ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ነጠላውን ይስጡኝ። »",
        "correctAnswer": "Give the head-tie",
        "options": [
          "Give the shirt",
          "Give the cap",
          "Give the sandals",
          "Give the head-tie"
        ],
        "correctAnswerFr": "Donne le foulard",
        "optionsFr": [
          "Donne la chemise",
          "Donne le bonnet",
          "Donne les sandales",
          "Donne le foulard"
        ],
        "explain": "\"ነጠላ\" = the white shawl.",
        "explainFr": "« ነጠላ » = le châle blanc.",
        "act": {
          "scene": "cloth",
          "line": "ነጠላውን ይስጡኝ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4c2-q6",
        "type": "multiple-choice",
        "question": "What does \"ነጠላ\" mean?",
        "questionFr": "Que veut dire « ነጠላ » ?",
        "correctAnswer": "Netela (white shawl)",
        "options": [
          "Netela (white shawl)",
          "New",
          "Look (polite)",
          "Old (things)"
        ],
        "correctAnswerFr": "Netela (châle blanc)",
        "optionsFr": [
          "Netela (châle blanc)",
          "Neuf",
          "Regardez",
          "Vieux (choses)"
        ],
        "explain": "\"ነጠላ\" = the thin white cotton shawl worn over the head and shoulders.",
        "explainFr": "« ነጠላ » = le fin châle de coton blanc porté sur la tête et les épaules."
      },
      {
        "id": "am-k4c2-q7",
        "type": "multiple-choice",
        "question": "What does \"ቆንጆ ነው\" mean?",
        "questionFr": "Que veut dire « ቆንጆ ነው » ?",
        "correctAnswer": "It is beautiful",
        "options": [
          "Netela (white shawl)",
          "Shoes",
          "It is beautiful",
          "Look (polite)"
        ],
        "correctAnswerFr": "C'est beau",
        "optionsFr": [
          "Netela (châle blanc)",
          "Chaussures",
          "C'est beau",
          "Regardez"
        ],
        "explain": "\"ቆንጆ ነው\" = It is beautiful.",
        "explainFr": "« ቆንጆ ነው » = C'est beau."
      },
      {
        "id": "am-k4c2-q8",
        "type": "multiple-choice",
        "question": "What does \"ይመልከቱ\" mean?",
        "questionFr": "Que veut dire « ይመልከቱ » ?",
        "correctAnswer": "Look (polite)",
        "options": [
          "Old (things)",
          "New",
          "Shoes",
          "Look (polite)"
        ],
        "correctAnswerFr": "Regardez",
        "optionsFr": [
          "Vieux (choses)",
          "Neuf",
          "Chaussures",
          "Regardez"
        ],
        "explain": "\"ይመልከቱ\" = Look (polite).",
        "explainFr": "« ይመልከቱ » = Regardez."
      },
      {
        "id": "am-k4c2-q9",
        "type": "multiple-choice",
        "question": "\"ጫማዬ አሮጌ ነው።\" What are her shoes like?",
        "questionFr": "« ጫማዬ አሮጌ ነው። » Comment sont ses chaussures ?",
        "correctAnswer": "Old",
        "options": [
          "Old",
          "New",
          "Big",
          "Red"
        ],
        "correctAnswerFr": "Vieilles",
        "optionsFr": [
          "Vieilles",
          "Neuves",
          "Grandes",
          "Rouges"
        ],
        "explain": "\"ጫማዬ\" = my shoes, \"አሮጌ\" = old.",
        "explainFr": "« ጫማዬ » = mes chaussures, « አሮጌ » = vieilles."
      },
      {
        "id": "am-k4c2-q10",
        "type": "multiple-choice",
        "question": "How do you say \"New\" in Amharic?",
        "questionFr": "Comment dit-on « Neuf » en amharique ?",
        "correctAnswer": "አዲስ",
        "options": [
          "አሮጌ",
          "ጫማ",
          "አዲስ",
          "ነጠላ"
        ],
        "explain": "\"አዲስ\" = new: አዲስ አበባ, the capital, is \"new flower\".",
        "explainFr": "« አዲስ » = neuf : አዲስ አበባ, la capitale, c'est « nouvelle fleur »."
      },
      {
        "id": "am-k4c2-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Old (things)\" in Amharic?",
        "questionFr": "Comment dit-on « Vieux (choses) » en amharique ?",
        "correctAnswer": "አሮጌ",
        "options": [
          "ጫማ",
          "ይመልከቱ",
          "አሮጌ",
          "አዲስ"
        ],
        "explain": "\"አሮጌ\" = Old (things).",
        "explainFr": "« አሮጌ » = Vieux (choses)."
      },
      {
        "id": "am-k4c2-q12",
        "type": "multiple-choice",
        "question": "How do you say \"It is beautiful\" in Amharic?",
        "questionFr": "Comment dit-on « C'est beau » en amharique ?",
        "correctAnswer": "ቆንጆ ነው",
        "options": [
          "ጫማ",
          "ቆንጆ ነው",
          "አሮጌ",
          "ነጠላ"
        ],
        "explain": "\"ቆንጆ ነው\" = It is beautiful.",
        "explainFr": "« ቆንጆ ነው » = C'est beau."
      },
      {
        "id": "am-k4c2-q13",
        "type": "multiple-choice",
        "question": "Meron holds up a netela: \"ይመልከቱ! ቆንጆ ነው!\" What does she say?",
        "questionFr": "Meron montre un netela : « ይመልከቱ ! ቆንጆ ነው ! » Que dit-elle ?",
        "correctAnswer": "Look! It is beautiful!",
        "options": [
          "Look! It is beautiful!",
          "Look! It is old!",
          "Buy it now!",
          "It is finished!"
        ],
        "correctAnswerFr": "Regardez ! C'est beau !",
        "optionsFr": [
          "Regardez ! C'est beau !",
          "Regardez ! C'est vieux !",
          "Achetez-le !",
          "C'est fini !"
        ],
        "talk": {
          "who": "ada",
          "line": "ይመልከቱ! ቆንጆ ነው!",
          "wave": true
        }
      },
      {
        "id": "am-k4c2-q14",
        "type": "type-answer",
        "question": "Type \"New\" in Amharic",
        "questionFr": "Écris « Neuf » en amharique",
        "correctAnswer": "አዲስ",
        "explain": "\"አዲስ\" = new: አዲስ አበባ, the capital, is \"new flower\".",
        "explainFr": "« አዲስ » = neuf : አዲስ አበባ, la capitale, c'est « nouvelle fleur »."
      },
      {
        "id": "am-k4c2-q15",
        "type": "multiple-choice",
        "question": "How do you say \"Look (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Regardez » en amharique ?",
        "correctAnswer": "ይመልከቱ",
        "options": [
          "አዲስ",
          "ቆንጆ ነው",
          "ይመልከቱ",
          "ነጠላ"
        ],
        "explain": "\"ይመልከቱ\" = Look (polite).",
        "explainFr": "« ይመልከቱ » = Regardez."
      },
      {
        "id": "am-k4c2-q16",
        "type": "type-answer",
        "question": "Type \"Shoes\" in Amharic",
        "questionFr": "Écris « Chaussures » en amharique",
        "correctAnswer": "ጫማ",
        "explain": "\"ጫማ\" = Shoes.",
        "explainFr": "« ጫማ » = Chaussures."
      },
      {
        "id": "am-k4c2-q17",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ገንዘቡን ይውሰዱ።\"",
        "questionFr": "Fais ce que demande Meron : « ገንዘቡን ይውሰዱ። »",
        "correctAnswer": "Take the money",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the sandals",
          "Take the money"
        ],
        "correctAnswerFr": "Prends l'argent",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne les sandales",
          "Prends l'argent"
        ],
        "explain": "Sold: take the money.",
        "explainFr": "Vendu : prends l'argent.",
        "act": {
          "scene": "cloth",
          "line": "ገንዘቡን ይውሰዱ።",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "am-k4c2-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Netela (white shawl)\" in Amharic?",
        "questionFr": "Comment dit-on « Netela (châle blanc) » en amharique ?",
        "correctAnswer": "ነጠላ",
        "options": [
          "ይመልከቱ",
          "ጫማ",
          "ቆንጆ ነው",
          "ነጠላ"
        ],
        "explain": "\"ነጠላ\" = the thin white cotton shawl worn over the head and shoulders.",
        "explainFr": "« ነጠላ » = le fin châle de coton blanc porté sur la tête et les épaules."
      },
      {
        "id": "am-k4c2-q19",
        "type": "type-answer",
        "question": "Type \"Old (things)\" in Amharic",
        "questionFr": "Écris « Vieux (choses) » en amharique",
        "correctAnswer": "አሮጌ",
        "explain": "\"አሮጌ\" = Old (things).",
        "explainFr": "« አሮጌ » = Vieux (choses)."
      },
      {
        "id": "am-k4c2-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Shoes\" in Amharic?",
        "questionFr": "Comment dit-on « Chaussures » en amharique ?",
        "correctAnswer": "ጫማ",
        "options": [
          "አዲስ",
          "ጫማ",
          "ይመልከቱ",
          "አሮጌ"
        ],
        "explain": "\"ጫማ\" = Shoes.",
        "explainFr": "« ጫማ » = Chaussures."
      }
    ]
  },
  {
    "id": "am-k4c-3",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 3,
    "type": "vocabulary",
    "title": "ትኩስ, ቀዝቃዛ: hot and cold",
    "titleFr": "ትኩስ, ቀዝቃዛ : chaud et froid",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4c3-q1",
        "type": "multiple-choice",
        "question": "Dawit tastes the wat too fast: \"ትኩስ ነው!\" What happened?",
        "questionFr": "Dawit goûte le wat trop vite : « ትኩስ ነው ! » Que se passe-t-il ?",
        "correctAnswer": "It is hot",
        "options": [
          "It is hot",
          "It is cold",
          "It is old",
          "It is finished"
        ],
        "correctAnswerFr": "C'est chaud",
        "optionsFr": [
          "C'est chaud",
          "C'est froid",
          "C'est vieux",
          "C'est fini"
        ],
        "talk": {
          "who": "ugo",
          "line": "ትኩስ ነው!"
        }
      },
      {
        "id": "am-k4c3-q2",
        "type": "multiple-choice",
        "question": "What does \"ትኩስ\" mean?",
        "questionFr": "Que veut dire « ትኩስ » ?",
        "correctAnswer": "Hot (food), fresh",
        "options": [
          "Cold water",
          "Hot (food), fresh",
          "Wat (stew)",
          "Cold, cool"
        ],
        "correctAnswerFr": "Chaud (plat), frais",
        "optionsFr": [
          "Eau fraîche",
          "Chaud (plat), frais",
          "Wat (ragoût)",
          "Froid, frais"
        ],
        "explain": "\"ትኩስ\" = hot from the fire, or fresh: ትኩስ ቡና = hot coffee.",
        "explainFr": "« ትኩስ » = chaud du feu, ou frais : ትኩስ ቡና = café chaud."
      },
      {
        "id": "am-k4c3-q3",
        "type": "multiple-choice",
        "question": "What does \"ቀዝቃዛ\" mean?",
        "questionFr": "Que veut dire « ቀዝቃዛ » ?",
        "correctAnswer": "Cold, cool",
        "options": [
          "Meat",
          "Cold, cool",
          "Cold water",
          "It is hot (weather)"
        ],
        "correctAnswerFr": "Froid, frais",
        "optionsFr": [
          "Viande",
          "Froid, frais",
          "Eau fraîche",
          "Il fait chaud"
        ],
        "explain": "\"ቀዝቃዛ\" = Cold, cool.",
        "explainFr": "« ቀዝቃዛ » = Froid, frais."
      },
      {
        "id": "am-k4c3-q4",
        "type": "multiple-choice",
        "question": "What does \"ወጥ\" mean?",
        "questionFr": "Que veut dire « ወጥ » ?",
        "correctAnswer": "Wat (stew)",
        "options": [
          "Wat (stew)",
          "It is hot (weather)",
          "Hot (food), fresh",
          "Cold, cool"
        ],
        "correctAnswerFr": "Wat (ragoût)",
        "optionsFr": [
          "Wat (ragoût)",
          "Il fait chaud",
          "Chaud (plat), frais",
          "Froid, frais"
        ],
        "explain": "\"ወጥ\" = Wat (stew).",
        "explainFr": "« ወጥ » = Wat (ragoût)."
      },
      {
        "id": "am-k4c3-q5",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ወጡ ቀዘቀዘ። እንጨት ያምጡ።\"",
        "questionFr": "Fais ce que demande Meron : « ወጡ ቀዘቀዘ። እንጨት ያምጡ። »",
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
        "explain": "The wat has gone cold (\"ቀዘቀዘ\"): bring firewood to warm it.",
        "explainFr": "Le wat a refroidi (« ቀዘቀዘ ») : apporte du bois pour le réchauffer.",
        "act": {
          "scene": "kitchen",
          "line": "ወጡ ቀዘቀዘ። እንጨት ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4c3-q6",
        "type": "multiple-choice",
        "question": "What does \"ሥጋ\" mean?",
        "questionFr": "Que veut dire « ሥጋ » ?",
        "correctAnswer": "Meat",
        "options": [
          "Hot (food), fresh",
          "Meat",
          "Cold, cool",
          "Wat (stew)"
        ],
        "correctAnswerFr": "Viande",
        "optionsFr": [
          "Chaud (plat), frais",
          "Viande",
          "Froid, frais",
          "Wat (ragoût)"
        ],
        "explain": "\"ሥጋ\" = Meat.",
        "explainFr": "« ሥጋ » = Viande."
      },
      {
        "id": "am-k4c3-q7",
        "type": "multiple-choice",
        "question": "What does \"ቀዝቃዛ ውሃ\" mean?",
        "questionFr": "Que veut dire « ቀዝቃዛ ውሃ » ?",
        "correctAnswer": "Cold water",
        "options": [
          "It is hot (weather)",
          "Wat (stew)",
          "Hot (food), fresh",
          "Cold water"
        ],
        "correctAnswerFr": "Eau fraîche",
        "optionsFr": [
          "Il fait chaud",
          "Wat (ragoût)",
          "Chaud (plat), frais",
          "Eau fraîche"
        ],
        "explain": "\"ቀዝቃዛ ውሃ\" = Cold water.",
        "explainFr": "« ቀዝቃዛ ውሃ » = Eau fraîche."
      },
      {
        "id": "am-k4c3-q8",
        "type": "multiple-choice",
        "question": "What does \"ሞቃት ነው\" mean?",
        "questionFr": "Que veut dire « ሞቃት ነው » ?",
        "correctAnswer": "It is hot (weather)",
        "options": [
          "Wat (stew)",
          "It is hot (weather)",
          "Cold, cool",
          "Cold water"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Wat (ragoût)",
          "Il fait chaud",
          "Froid, frais",
          "Eau fraîche"
        ],
        "explain": "\"ሞቃት ነው\" = It is hot (weather).",
        "explainFr": "« ሞቃት ነው » = Il fait chaud."
      },
      {
        "id": "am-k4c3-q9",
        "type": "multiple-choice",
        "question": "A hot day. What do you ask for?",
        "questionFr": "Une journée chaude. Que demandes-tu ?",
        "correctAnswer": "ቀዝቃዛ ውሃ",
        "options": [
          "ቀዝቃዛ ውሃ",
          "ወጥ",
          "እንጨት",
          "ጨርቅ"
        ]
      },
      {
        "id": "am-k4c3-q10",
        "type": "multiple-choice",
        "question": "How do you say \"Wat (stew)\" in Amharic?",
        "questionFr": "Comment dit-on « Wat (ragoût) » en amharique ?",
        "correctAnswer": "ወጥ",
        "options": [
          "ሞቃት ነው",
          "ትኩስ",
          "ቀዝቃዛ ውሃ",
          "ወጥ"
        ],
        "explain": "\"ወጥ\" = Wat (stew).",
        "explainFr": "« ወጥ » = Wat (ragoût)."
      },
      {
        "id": "am-k4c3-q11",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot (weather)\" in Amharic?",
        "questionFr": "Comment dit-on « Il fait chaud » en amharique ?",
        "correctAnswer": "ሞቃት ነው",
        "options": [
          "ሞቃት ነው",
          "ቀዝቃዛ",
          "ወጥ",
          "ቀዝቃዛ ውሃ"
        ],
        "explain": "\"ሞቃት ነው\" = It is hot (weather).",
        "explainFr": "« ሞቃት ነው » = Il fait chaud."
      },
      {
        "id": "am-k4c3-q12",
        "type": "type-answer",
        "question": "Type \"Wat (stew)\" in Amharic",
        "questionFr": "Écris « Wat (ragoût) » en amharique",
        "correctAnswer": "ወጥ",
        "explain": "\"ወጥ\" = Wat (stew).",
        "explainFr": "« ወጥ » = Wat (ragoût)."
      },
      {
        "id": "am-k4c3-q13",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ምግቡን ያምጡ፣ ወጡ እና ሥጋው።\"",
        "questionFr": "Fais ce que demande Meron : « ምግቡን ያምጡ፣ ወጡ እና ሥጋው። »",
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
        "explain": "Bring the food: the wat and the meat.",
        "explainFr": "Apporte le repas : le wat et la viande.",
        "act": {
          "scene": "kitchen",
          "line": "ምግቡን ያምጡ፣ ወጡ እና ሥጋው።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4c3-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Cold water\" in Amharic?",
        "questionFr": "Comment dit-on « Eau fraîche » en amharique ?",
        "correctAnswer": "ቀዝቃዛ ውሃ",
        "options": [
          "ወጥ",
          "ቀዝቃዛ ውሃ",
          "ሞቃት ነው",
          "ትኩስ"
        ],
        "explain": "\"ቀዝቃዛ ውሃ\" = Cold water.",
        "explainFr": "« ቀዝቃዛ ውሃ » = Eau fraîche."
      },
      {
        "id": "am-k4c3-q15",
        "type": "type-answer",
        "question": "Type \"Cold, cool\" in Amharic",
        "questionFr": "Écris « Froid, frais » en amharique",
        "correctAnswer": "ቀዝቃዛ",
        "explain": "\"ቀዝቃዛ\" = Cold, cool.",
        "explainFr": "« ቀዝቃዛ » = Froid, frais."
      },
      {
        "id": "am-k4c3-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Hot (food), fresh\" in Amharic?",
        "questionFr": "Comment dit-on « Chaud (plat), frais » en amharique ?",
        "correctAnswer": "ትኩስ",
        "options": [
          "ሥጋ",
          "ቀዝቃዛ",
          "ትኩስ",
          "ወጥ"
        ],
        "explain": "\"ትኩስ\" = hot from the fire, or fresh: ትኩስ ቡና = hot coffee.",
        "explainFr": "« ትኩስ » = chaud du feu, ou frais : ትኩስ ቡና = café chaud."
      },
      {
        "id": "am-k4c3-q17",
        "type": "type-answer",
        "question": "Say \"cold, cool\".",
        "questionFr": "Dis « froid, frais ».",
        "correctAnswer": "ቀዝቃዛ"
      },
      {
        "id": "am-k4c3-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Cold, cool\" in Amharic?",
        "questionFr": "Comment dit-on « Froid, frais » en amharique ?",
        "correctAnswer": "ቀዝቃዛ",
        "options": [
          "ቀዝቃዛ",
          "ቀዝቃዛ ውሃ",
          "ሞቃት ነው",
          "ወጥ"
        ],
        "explain": "\"ቀዝቃዛ\" = Cold, cool.",
        "explainFr": "« ቀዝቃዛ » = Froid, frais."
      },
      {
        "id": "am-k4c3-q19",
        "type": "type-answer",
        "question": "Type \"Hot (food), fresh\" in Amharic",
        "questionFr": "Écris « Chaud (plat), frais » en amharique",
        "correctAnswer": "ትኩስ",
        "explain": "\"ትኩስ\" = hot from the fire, or fresh: ትኩስ ቡና = hot coffee.",
        "explainFr": "« ትኩስ » = chaud du feu, ou frais : ትኩስ ቡና = café chaud."
      },
      {
        "id": "am-k4c3-q20",
        "type": "multiple-choice",
        "question": "How do you say \"Meat\" in Amharic?",
        "questionFr": "Comment dit-on « Viande » en amharique ?",
        "correctAnswer": "ሥጋ",
        "options": [
          "ቀዝቃዛ ውሃ",
          "ሞቃት ነው",
          "ቀዝቃዛ",
          "ሥጋ"
        ],
        "explain": "\"ሥጋ\" = Meat.",
        "explainFr": "« ሥጋ » = Viande."
      }
    ]
  },
  {
    "id": "am-k4c-4",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 4,
    "type": "vocabulary",
    "title": "ውድ ነው: dear, cheap, heavy, light",
    "titleFr": "ውድ ነው : cher, bon marché, lourd, léger",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4c4-q1",
        "type": "multiple-choice",
        "question": "The netela is 2,000 birr. Meron gasps: \"ውድ ነው!\" What does she mean?",
        "questionFr": "Le netela coûte 2 000 birr. Meron s'exclame : « ውድ ነው ! » Que veut-elle dire ?",
        "correctAnswer": "It is expensive",
        "options": [
          "It is expensive",
          "It is cheap",
          "It is heavy",
          "It is beautiful"
        ],
        "correctAnswerFr": "C'est cher",
        "optionsFr": [
          "C'est cher",
          "C'est bon marché",
          "C'est lourd",
          "C'est beau"
        ],
        "talk": {
          "who": "ada",
          "line": "ውድ ነው!"
        }
      },
      {
        "id": "am-k4c4-q2",
        "type": "multiple-choice",
        "question": "What does \"ውድ ነው\" mean?",
        "questionFr": "Que veut dire « ውድ ነው » ?",
        "correctAnswer": "It is expensive",
        "options": [
          "It is expensive",
          "Light, easy",
          "Lower it a little",
          "Price"
        ],
        "correctAnswerFr": "C'est cher",
        "optionsFr": [
          "C'est cher",
          "Léger, facile",
          "Baissez un peu",
          "Prix"
        ],
        "explain": "\"ውድ\" = dear: expensive, and also beloved.",
        "explainFr": "« ውድ » = cher : coûteux, et aussi bien-aimé."
      },
      {
        "id": "am-k4c4-q3",
        "type": "multiple-choice",
        "question": "What does \"ርካሽ ነው\" mean?",
        "questionFr": "Que veut dire « ርካሽ ነው » ?",
        "correctAnswer": "It is cheap",
        "options": [
          "It is expensive",
          "It is cheap",
          "Light, easy",
          "Heavy, hard"
        ],
        "correctAnswerFr": "C'est bon marché",
        "optionsFr": [
          "C'est cher",
          "C'est bon marché",
          "Léger, facile",
          "Lourd, difficile"
        ],
        "explain": "\"ርካሽ ነው\" = It is cheap.",
        "explainFr": "« ርካሽ ነው » = C'est bon marché."
      },
      {
        "id": "am-k4c4-q4",
        "type": "multiple-choice",
        "question": "What does \"ትንሽ ይቀንሱ\" mean?",
        "questionFr": "Que veut dire « ትንሽ ይቀንሱ » ?",
        "correctAnswer": "Lower it a little",
        "options": [
          "Lower it a little",
          "Price",
          "Light, easy",
          "Heavy, hard"
        ],
        "correctAnswerFr": "Baissez un peu",
        "optionsFr": [
          "Baissez un peu",
          "Prix",
          "Léger, facile",
          "Lourd, difficile"
        ],
        "explain": "\"ይቀንሱ\" = reduce, lower (polite): what you say when you bargain.",
        "explainFr": "« ይቀንሱ » = réduisez (poli) : ce qu'on dit en marchandant."
      },
      {
        "id": "am-k4c4-q5",
        "type": "multiple-choice",
        "question": "Meron wants a lower price. What does she say?",
        "questionFr": "Meron veut un prix plus bas. Que dit-elle ?",
        "correctAnswer": "ትንሽ ይቀንሱ",
        "options": [
          "ትንሽ ይቀንሱ",
          "ርካሽ ነው",
          "መልሱን ይስጡኝ",
          "ቆንጆ ነው"
        ]
      },
      {
        "id": "am-k4c4-q6",
        "type": "multiple-choice",
        "question": "What does \"ከባድ\" mean?",
        "questionFr": "Que veut dire « ከባድ » ?",
        "correctAnswer": "Heavy, hard",
        "options": [
          "Lower it a little",
          "Light, easy",
          "It is expensive",
          "Heavy, hard"
        ],
        "correctAnswerFr": "Lourd, difficile",
        "optionsFr": [
          "Baissez un peu",
          "Léger, facile",
          "C'est cher",
          "Lourd, difficile"
        ],
        "explain": "\"ከባድ\" = Heavy, hard.",
        "explainFr": "« ከባድ » = Lourd, difficile."
      },
      {
        "id": "am-k4c4-q7",
        "type": "multiple-choice",
        "question": "What does \"ቀላል\" mean?",
        "questionFr": "Que veut dire « ቀላል » ?",
        "correctAnswer": "Light, easy",
        "options": [
          "It is cheap",
          "Light, easy",
          "Heavy, hard",
          "Lower it a little"
        ],
        "correctAnswerFr": "Léger, facile",
        "optionsFr": [
          "C'est bon marché",
          "Léger, facile",
          "Lourd, difficile",
          "Baissez un peu"
        ],
        "explain": "\"ቀላል\" = Light, easy.",
        "explainFr": "« ቀላል » = Léger, facile."
      },
      {
        "id": "am-k4c4-q8",
        "type": "multiple-choice",
        "question": "What does \"ዋጋ\" mean?",
        "questionFr": "Que veut dire « ዋጋ » ?",
        "correctAnswer": "Price",
        "options": [
          "It is expensive",
          "Price",
          "Lower it a little",
          "Heavy, hard"
        ],
        "correctAnswerFr": "Prix",
        "optionsFr": [
          "C'est cher",
          "Prix",
          "Baissez un peu",
          "Lourd, difficile"
        ],
        "explain": "\"ዋጋ\" = Price.",
        "explainFr": "« ዋጋ » = Prix."
      },
      {
        "id": "am-k4c4-q9",
        "type": "multiple-choice",
        "question": "Dawit lifts the sack of rice: \"ከባድ ነው!\" How is it?",
        "questionFr": "Dawit soulève le sac de riz : « ከባድ ነው ! » Comment est-il ?",
        "correctAnswer": "Heavy",
        "options": [
          "Heavy",
          "Light",
          "Cheap",
          "Cold"
        ],
        "correctAnswerFr": "Lourd",
        "optionsFr": [
          "Lourd",
          "Léger",
          "Bon marché",
          "Froid"
        ]
      },
      {
        "id": "am-k4c4-q10",
        "type": "type-answer",
        "question": "Type \"It is expensive\" in Amharic",
        "questionFr": "Écris « C'est cher » en amharique",
        "correctAnswer": "ውድ ነው",
        "explain": "\"ውድ\" = dear: expensive, and also beloved.",
        "explainFr": "« ውድ » = cher : coûteux, et aussi bien-aimé."
      },
      {
        "id": "am-k4c4-q11",
        "type": "multiple-choice",
        "question": "How do you say \"It is expensive\" in Amharic?",
        "questionFr": "Comment dit-on « C'est cher » en amharique ?",
        "correctAnswer": "ውድ ነው",
        "options": [
          "ውድ ነው",
          "ቀላል",
          "ርካሽ ነው",
          "ከባድ"
        ],
        "explain": "\"ውድ\" = dear: expensive, and also beloved.",
        "explainFr": "« ውድ » = cher : coûteux, et aussi bien-aimé."
      },
      {
        "id": "am-k4c4-q12",
        "type": "type-answer",
        "question": "Type \"It is cheap\" in Amharic",
        "questionFr": "Écris « C'est bon marché » en amharique",
        "correctAnswer": "ርካሽ ነው",
        "explain": "\"ርካሽ ነው\" = It is cheap.",
        "explainFr": "« ርካሽ ነው » = C'est bon marché."
      },
      {
        "id": "am-k4c4-q13",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ርካሽ ነው! ጨርቁን ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ርካሽ ነው! ጨርቁን ይስጡኝ። »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the sandals"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne les sandales"
        ],
        "explain": "A cheap price: he buys the cloth.",
        "explainFr": "Un bon prix : il achète le tissu.",
        "act": {
          "scene": "cloth",
          "line": "ርካሽ ነው! ጨርቁን ይስጡኝ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4c4-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Price\" in Amharic?",
        "questionFr": "Comment dit-on « Prix » en amharique ?",
        "correctAnswer": "ዋጋ",
        "options": [
          "ዋጋ",
          "ትንሽ ይቀንሱ",
          "ውድ ነው",
          "ቀላል"
        ],
        "explain": "\"ዋጋ\" = Price.",
        "explainFr": "« ዋጋ » = Prix."
      },
      {
        "id": "am-k4c4-q15",
        "type": "type-answer",
        "question": "Type \"Lower it a little\" in Amharic",
        "questionFr": "Écris « Baissez un peu » en amharique",
        "correctAnswer": "ትንሽ ይቀንሱ",
        "explain": "\"ይቀንሱ\" = reduce, lower (polite): what you say when you bargain.",
        "explainFr": "« ይቀንሱ » = réduisez (poli) : ce qu'on dit en marchandant."
      },
      {
        "id": "am-k4c4-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Lower it a little\" in Amharic?",
        "questionFr": "Comment dit-on « Baissez un peu » en amharique ?",
        "correctAnswer": "ትንሽ ይቀንሱ",
        "options": [
          "ከባድ",
          "ዋጋ",
          "ውድ ነው",
          "ትንሽ ይቀንሱ"
        ],
        "explain": "\"ይቀንሱ\" = reduce, lower (polite): what you say when you bargain.",
        "explainFr": "« ይቀንሱ » = réduisez (poli) : ce qu'on dit en marchandant."
      },
      {
        "id": "am-k4c4-q17",
        "type": "multiple-choice",
        "question": "A feather is … ?",
        "questionFr": "Une plume est … ?",
        "correctAnswer": "ቀላል",
        "options": [
          "ቀላል",
          "ከባድ",
          "ውድ ነው",
          "ትኩስ ነው"
        ]
      },
      {
        "id": "am-k4c4-q18",
        "type": "multiple-choice",
        "question": "How do you say \"Light, easy\" in Amharic?",
        "questionFr": "Comment dit-on « Léger, facile » en amharique ?",
        "correctAnswer": "ቀላል",
        "options": [
          "ዋጋ",
          "ቀላል",
          "ከባድ",
          "ርካሽ ነው"
        ],
        "explain": "\"ቀላል\" = Light, easy.",
        "explainFr": "« ቀላል » = Léger, facile."
      },
      {
        "id": "am-k4c4-q19",
        "type": "multiple-choice",
        "question": "How do you say \"Heavy, hard\" in Amharic?",
        "questionFr": "Comment dit-on « Lourd, difficile » en amharique ?",
        "correctAnswer": "ከባድ",
        "options": [
          "ቀላል",
          "ትንሽ ይቀንሱ",
          "ከባድ",
          "ውድ ነው"
        ],
        "explain": "\"ከባድ\" = Heavy, hard.",
        "explainFr": "« ከባድ » = Lourd, difficile."
      },
      {
        "id": "am-k4c4-q20",
        "type": "multiple-choice",
        "question": "How do you say \"It is cheap\" in Amharic?",
        "questionFr": "Comment dit-on « C'est bon marché » en amharique ?",
        "correctAnswer": "ርካሽ ነው",
        "options": [
          "ከባድ",
          "ዋጋ",
          "ውድ ነው",
          "ርካሽ ነው"
        ],
        "explain": "\"ርካሽ ነው\" = It is cheap.",
        "explainFr": "« ርካሽ ነው » = C'est bon marché."
      }
    ]
  },
  {
    "id": "am-k4c-5",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 5,
    "type": "vocabulary",
    "title": "Revision: the describing chest",
    "titleFr": "Révision : le coffre des descriptions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4c5-q1",
        "type": "multiple-choice",
        "question": "How do you say \"Hot (food), fresh\" in Amharic?",
        "questionFr": "Comment dit-on « Chaud (plat), frais » en amharique ?",
        "correctAnswer": "ትኩስ",
        "options": [
          "ሥጋ",
          "ቀዝቃዛ",
          "ትኩስ",
          "ወጥ"
        ],
        "explain": "\"ትኩስ\" = hot from the fire, or fresh: ትኩስ ቡና = hot coffee.",
        "explainFr": "« ትኩስ » = chaud du feu, ou frais : ትኩስ ቡና = café chaud."
      },
      {
        "id": "am-k4c5-q2",
        "type": "multiple-choice",
        "question": "How do you say \"Cold water\" in Amharic?",
        "questionFr": "Comment dit-on « Eau fraîche » en amharique ?",
        "correctAnswer": "ቀዝቃዛ ውሃ",
        "options": [
          "ወጥ",
          "ቀዝቃዛ ውሃ",
          "ሞቃት ነው",
          "ትኩስ"
        ],
        "explain": "\"ቀዝቃዛ ውሃ\" = Cold water.",
        "explainFr": "« ቀዝቃዛ ውሃ » = Eau fraîche."
      },
      {
        "id": "am-k4c5-q3",
        "type": "multiple-choice",
        "question": "What does \"ቆንጆ ነው\" mean?",
        "questionFr": "Que veut dire « ቆንጆ ነው » ?",
        "correctAnswer": "It is beautiful",
        "options": [
          "Netela (white shawl)",
          "Shoes",
          "It is beautiful",
          "Look (polite)"
        ],
        "correctAnswerFr": "C'est beau",
        "optionsFr": [
          "Netela (châle blanc)",
          "Chaussures",
          "C'est beau",
          "Regardez"
        ],
        "explain": "\"ቆንጆ ነው\" = It is beautiful.",
        "explainFr": "« ቆንጆ ነው » = C'est beau."
      },
      {
        "id": "am-k4c5-q4",
        "type": "multiple-choice",
        "question": "What does \"ልብስ\" mean?",
        "questionFr": "Que veut dire « ልብስ » ?",
        "correctAnswer": "Clothes",
        "options": [
          "Small, a little",
          "Clothes",
          "Shirt",
          "Cap, hat"
        ],
        "correctAnswerFr": "Vêtements",
        "optionsFr": [
          "Petit, un peu",
          "Vêtements",
          "Chemise",
          "Bonnet, chapeau"
        ],
        "explain": "\"ልብስ\" = Clothes.",
        "explainFr": "« ልብስ » = Vêtements."
      },
      {
        "id": "am-k4c5-q5",
        "type": "multiple-choice",
        "question": "What does \"ሞቃት ነው\" mean?",
        "questionFr": "Que veut dire « ሞቃት ነው » ?",
        "correctAnswer": "It is hot (weather)",
        "options": [
          "Wat (stew)",
          "It is hot (weather)",
          "Cold, cool",
          "Cold water"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Wat (ragoût)",
          "Il fait chaud",
          "Froid, frais",
          "Eau fraîche"
        ],
        "explain": "\"ሞቃት ነው\" = It is hot (weather).",
        "explainFr": "« ሞቃት ነው » = Il fait chaud."
      },
      {
        "id": "am-k4c5-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Price\" in Amharic?",
        "questionFr": "Comment dit-on « Prix » en amharique ?",
        "correctAnswer": "ዋጋ",
        "options": [
          "ዋጋ",
          "ትንሽ ይቀንሱ",
          "ውድ ነው",
          "ቀላል"
        ],
        "explain": "\"ዋጋ\" = Price.",
        "explainFr": "« ዋጋ » = Prix."
      },
      {
        "id": "am-k4c5-q7",
        "type": "multiple-choice",
        "question": "A feather is … ?",
        "questionFr": "Une plume est … ?",
        "correctAnswer": "ቀላል",
        "options": [
          "ቀላል",
          "ከባድ",
          "ውድ ነው",
          "ትኩስ ነው"
        ]
      },
      {
        "id": "am-k4c5-q8",
        "type": "type-answer",
        "question": "Type \"Cloth\" in Amharic",
        "questionFr": "Écris « Tissu » en amharique",
        "correctAnswer": "ጨርቅ",
        "explain": "\"ጨርቅ\" = cloth; Ethiopian white cotton is woven on the loom by the ሸማኔ (weaver).",
        "explainFr": "« ጨርቅ » = tissu ; le coton blanc éthiopien est tissé au métier."
      },
      {
        "id": "am-k4c5-q9",
        "type": "type-answer",
        "question": "Say \"cold, cool\".",
        "questionFr": "Dis « froid, frais ».",
        "correctAnswer": "ቀዝቃዛ"
      },
      {
        "id": "am-k4c5-q10",
        "type": "multiple-choice",
        "question": "\"ጫማዬ አሮጌ ነው።\" What are her shoes like?",
        "questionFr": "« ጫማዬ አሮጌ ነው። » Comment sont ses chaussures ?",
        "correctAnswer": "Old",
        "options": [
          "Old",
          "New",
          "Big",
          "Red"
        ],
        "correctAnswerFr": "Vieilles",
        "optionsFr": [
          "Vieilles",
          "Neuves",
          "Grandes",
          "Rouges"
        ],
        "explain": "\"ጫማዬ\" = my shoes, \"አሮጌ\" = old.",
        "explainFr": "« ጫማዬ » = mes chaussures, « አሮጌ » = vieilles."
      },
      {
        "id": "am-k4c5-q11",
        "type": "multiple-choice",
        "question": "How do you say \"Netela (white shawl)\" in Amharic?",
        "questionFr": "Comment dit-on « Netela (châle blanc) » en amharique ?",
        "correctAnswer": "ነጠላ",
        "options": [
          "ይመልከቱ",
          "ጫማ",
          "ቆንጆ ነው",
          "ነጠላ"
        ],
        "explain": "\"ነጠላ\" = the thin white cotton shawl worn over the head and shoulders.",
        "explainFr": "« ነጠላ » = le fin châle de coton blanc porté sur la tête et les épaules."
      },
      {
        "id": "am-k4c5-q12",
        "type": "multiple-choice",
        "question": "How do you say \"Shirt\" in Amharic?",
        "questionFr": "Comment dit-on « Chemise » en amharique ?",
        "correctAnswer": "ሸሚዝ",
        "options": [
          "ሸሚዝ",
          "ጨርቅ",
          "ትልቅ",
          "ኮፍያ"
        ],
        "explain": "\"ሸሚዝ\" = Shirt.",
        "explainFr": "« ሸሚዝ » = Chemise."
      },
      {
        "id": "am-k4c5-q13",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ምግቡን ያምጡ፣ ወጡ እና ሥጋው።\"",
        "questionFr": "Fais ce que demande Meron : « ምግቡን ያምጡ፣ ወጡ እና ሥጋው። »",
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
        "explain": "Bring the food: the wat and the meat.",
        "explainFr": "Apporte le repas : le wat et la viande.",
        "act": {
          "scene": "kitchen",
          "line": "ምግቡን ያምጡ፣ ወጡ እና ሥጋው።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4c5-q14",
        "type": "multiple-choice",
        "question": "Meron wants a lower price. What does she say?",
        "questionFr": "Meron veut un prix plus bas. Que dit-elle ?",
        "correctAnswer": "ትንሽ ይቀንሱ",
        "options": [
          "ትንሽ ይቀንሱ",
          "ርካሽ ነው",
          "መልሱን ይስጡኝ",
          "ቆንጆ ነው"
        ]
      },
      {
        "id": "am-k4c5-q15",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ትልቁን ጨርቅ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ትልቁን ጨርቅ ይስጡኝ። »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne le sac"
        ],
        "explain": "\"ትልቁን\" = the big one: the big cloth.",
        "explainFr": "« ትልቁን » = le grand : le grand tissu.",
        "act": {
          "scene": "cloth",
          "line": "ትልቁን ጨርቅ ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4c5-q16",
        "type": "multiple-choice",
        "question": "How do you say \"Light, easy\" in Amharic?",
        "questionFr": "Comment dit-on « Léger, facile » en amharique ?",
        "correctAnswer": "ቀላል",
        "options": [
          "ዋጋ",
          "ቀላል",
          "ከባድ",
          "ርካሽ ነው"
        ],
        "explain": "\"ቀላል\" = Light, easy.",
        "explainFr": "« ቀላል » = Léger, facile."
      },
      {
        "id": "am-k4c5-q17",
        "type": "multiple-choice",
        "question": "What does \"ይመልከቱ\" mean?",
        "questionFr": "Que veut dire « ይመልከቱ » ?",
        "correctAnswer": "Look (polite)",
        "options": [
          "Old (things)",
          "New",
          "Shoes",
          "Look (polite)"
        ],
        "correctAnswerFr": "Regardez",
        "optionsFr": [
          "Vieux (choses)",
          "Neuf",
          "Chaussures",
          "Regardez"
        ],
        "explain": "\"ይመልከቱ\" = Look (polite).",
        "explainFr": "« ይመልከቱ » = Regardez."
      },
      {
        "id": "am-k4c5-q18",
        "type": "multiple-choice",
        "question": "Do what Gash Tesfaye asks: \"ርካሽ ነው! ጨርቁን ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Gash Tesfaye : « ርካሽ ነው! ጨርቁን ይስጡኝ። »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the sandals"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne les sandales"
        ],
        "explain": "A cheap price: he buys the cloth.",
        "explainFr": "Un bon prix : il achète le tissu.",
        "act": {
          "scene": "cloth",
          "line": "ርካሽ ነው! ጨርቁን ይስጡኝ።",
          "npc": "elder"
        }
      },
      {
        "id": "am-k4c5-q19",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ገንዘቡን ይውሰዱ።\"",
        "questionFr": "Fais ce que demande Meron : « ገንዘቡን ይውሰዱ። »",
        "correctAnswer": "Take the money",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the sandals",
          "Take the money"
        ],
        "correctAnswerFr": "Prends l'argent",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne les sandales",
          "Prends l'argent"
        ],
        "explain": "Sold: take the money.",
        "explainFr": "Vendu : prends l'argent.",
        "act": {
          "scene": "cloth",
          "line": "ገንዘቡን ይውሰዱ።",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "am-k4c5-q20",
        "type": "multiple-choice",
        "question": "What does \"ትልቅ\" mean?",
        "questionFr": "Que veut dire « ትልቅ » ?",
        "correctAnswer": "Big",
        "options": [
          "Shirt",
          "Cap, hat",
          "Big",
          "Small, a little"
        ],
        "correctAnswerFr": "Grand",
        "optionsFr": [
          "Chemise",
          "Bonnet, chapeau",
          "Grand",
          "Petit, un peu"
        ],
        "explain": "\"ትልቅ\" = Big.",
        "explainFr": "« ትልቅ » = Grand."
      }
    ]
  },
  {
    "id": "am-k4c-6",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 6,
    "type": "vocabulary",
    "title": "Shopping at the cloth stall",
    "titleFr": "Les courses au stand de tissus",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4c6-q1",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ትልቁን ጨርቅ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ትልቁን ጨርቅ ይስጡኝ። »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne le sac"
        ],
        "explain": "The big cloth.",
        "explainFr": "Le grand tissu.",
        "act": {
          "scene": "cloth",
          "line": "ትልቁን ጨርቅ ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4c6-q2",
        "type": "multiple-choice",
        "question": "What does \"ሥጋ\" mean?",
        "questionFr": "Que veut dire « ሥጋ » ?",
        "correctAnswer": "Meat",
        "options": [
          "Hot (food), fresh",
          "Meat",
          "Cold, cool",
          "Wat (stew)"
        ],
        "correctAnswerFr": "Viande",
        "optionsFr": [
          "Chaud (plat), frais",
          "Viande",
          "Froid, frais",
          "Wat (ragoût)"
        ],
        "explain": "\"ሥጋ\" = Meat.",
        "explainFr": "« ሥጋ » = Viande."
      },
      {
        "id": "am-k4c6-q3",
        "type": "multiple-choice",
        "question": "How do you say \"Netela (white shawl)\" in Amharic?",
        "questionFr": "Comment dit-on « Netela (châle blanc) » en amharique ?",
        "correctAnswer": "ነጠላ",
        "options": [
          "ይመልከቱ",
          "ጫማ",
          "ቆንጆ ነው",
          "ነጠላ"
        ],
        "explain": "\"ነጠላ\" = the thin white cotton shawl worn over the head and shoulders.",
        "explainFr": "« ነጠላ » = le fin châle de coton blanc porté sur la tête et les épaules."
      },
      {
        "id": "am-k4c6-q4",
        "type": "multiple-choice",
        "question": "Meron: \"ውድ ነው። ትንሽ ይቀንሱ።\" What is she doing?",
        "questionFr": "Meron : « ውድ ነው። ትንሽ ይቀንሱ። » Que fait-elle ?",
        "correctAnswer": "Bargaining",
        "options": [
          "Bargaining",
          "Singing",
          "Cooking",
          "Sleeping"
        ],
        "correctAnswerFr": "Elle marchande",
        "optionsFr": [
          "Elle marchande",
          "Elle chante",
          "Elle cuisine",
          "Elle dort"
        ]
      },
      {
        "id": "am-k4c6-q5",
        "type": "multiple-choice",
        "question": "What does \"ሞቃት ነው\" mean?",
        "questionFr": "Que veut dire « ሞቃት ነው » ?",
        "correctAnswer": "It is hot (weather)",
        "options": [
          "Wat (stew)",
          "It is hot (weather)",
          "Cold, cool",
          "Cold water"
        ],
        "correctAnswerFr": "Il fait chaud",
        "optionsFr": [
          "Wat (ragoût)",
          "Il fait chaud",
          "Froid, frais",
          "Eau fraîche"
        ],
        "explain": "\"ሞቃት ነው\" = It is hot (weather).",
        "explainFr": "« ሞቃት ነው » = Il fait chaud."
      },
      {
        "id": "am-k4c6-q6",
        "type": "multiple-choice",
        "question": "How do you say \"Shirt\" in Amharic?",
        "questionFr": "Comment dit-on « Chemise » en amharique ?",
        "correctAnswer": "ሸሚዝ",
        "options": [
          "ሸሚዝ",
          "ጨርቅ",
          "ትልቅ",
          "ኮፍያ"
        ],
        "explain": "\"ሸሚዝ\" = Shirt.",
        "explainFr": "« ሸሚዝ » = Chemise."
      },
      {
        "id": "am-k4c6-q7",
        "type": "multiple-choice",
        "question": "Do what Dawit asks: \"አዲስ ጫማ እፈልጋለሁ።\"",
        "questionFr": "Fais ce que demande Dawit : « አዲስ ጫማ እፈልጋለሁ። »",
        "correctAnswer": "Give the sandals",
        "options": [
          "Give the cloth",
          "Give the sandals",
          "Give the head-tie",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne les sandales",
        "optionsFr": [
          "Donne le tissu",
          "Donne les sandales",
          "Donne le foulard",
          "Donne le sac"
        ],
        "explain": "New shoes.",
        "explainFr": "Des chaussures neuves.",
        "act": {
          "scene": "cloth",
          "line": "አዲስ ጫማ እፈልጋለሁ።",
          "npc": "ugo"
        }
      },
      {
        "id": "am-k4c6-q8",
        "type": "multiple-choice",
        "question": "What does \"ትኩስ\" mean?",
        "questionFr": "Que veut dire « ትኩስ » ?",
        "correctAnswer": "Hot (food), fresh",
        "options": [
          "Cold water",
          "Hot (food), fresh",
          "Wat (stew)",
          "Cold, cool"
        ],
        "correctAnswerFr": "Chaud (plat), frais",
        "optionsFr": [
          "Eau fraîche",
          "Chaud (plat), frais",
          "Wat (ragoût)",
          "Froid, frais"
        ],
        "explain": "\"ትኩስ\" = hot from the fire, or fresh: ትኩስ ቡና = hot coffee.",
        "explainFr": "« ትኩስ » = chaud du feu, ou frais : ትኩስ ቡና = café chaud."
      },
      {
        "id": "am-k4c6-q9",
        "type": "multiple-choice",
        "question": "What does \"ሸሚዝ\" mean?",
        "questionFr": "Que veut dire « ሸሚዝ » ?",
        "correctAnswer": "Shirt",
        "options": [
          "Shirt",
          "Small, a little",
          "Cap, hat",
          "Big"
        ],
        "correctAnswerFr": "Chemise",
        "optionsFr": [
          "Chemise",
          "Petit, un peu",
          "Bonnet, chapeau",
          "Grand"
        ],
        "explain": "\"ሸሚዝ\" = Shirt.",
        "explainFr": "« ሸሚዝ » = Chemise."
      },
      {
        "id": "am-k4c6-q10",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ገንዘቡን ይውሰዱ።\"",
        "questionFr": "Fais ce que demande Meron : « ገንዘቡን ይውሰዱ። »",
        "correctAnswer": "Take the money",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the sandals",
          "Take the money"
        ],
        "correctAnswerFr": "Prends l'argent",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne les sandales",
          "Prends l'argent"
        ],
        "explain": "Take the money.",
        "explainFr": "Prends l'argent.",
        "act": {
          "scene": "cloth",
          "line": "ገንዘቡን ይውሰዱ።",
          "npc": "woman",
          "start": {
            "held": [
              "money"
            ]
          }
        }
      },
      {
        "id": "am-k4c6-q11",
        "type": "multiple-choice",
        "question": "What does \"ጨርቅ\" mean?",
        "questionFr": "Que veut dire « ጨርቅ » ?",
        "correctAnswer": "Cloth",
        "options": [
          "Cloth",
          "Big",
          "Shirt",
          "Cap, hat"
        ],
        "correctAnswerFr": "Tissu",
        "optionsFr": [
          "Tissu",
          "Grand",
          "Chemise",
          "Bonnet, chapeau"
        ],
        "explain": "\"ጨርቅ\" = cloth; Ethiopian white cotton is woven on the loom by the ሸማኔ (weaver).",
        "explainFr": "« ጨርቅ » = tissu ; le coton blanc éthiopien est tissé au métier."
      },
      {
        "id": "am-k4c6-q12",
        "type": "multiple-choice",
        "question": "Which word means clothes?",
        "questionFr": "Quel mot veut dire vêtements ?",
        "correctAnswer": "ልብስ",
        "options": [
          "ልብስ",
          "ሳሙና",
          "ዳቦ",
          "ብርጭቆ"
        ]
      },
      {
        "id": "am-k4c6-q13",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ዛሬ ሞቃት ነው። ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que demande Meron : « ዛሬ ሞቃት ነው። ውሃ ያምጡ። »",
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
        "explain": "A hot day: bring water.",
        "explainFr": "Une journée chaude : apporte de l'eau.",
        "act": {
          "scene": "kitchen",
          "line": "ዛሬ ሞቃት ነው። ውሃ ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4c6-q14",
        "type": "multiple-choice",
        "question": "How do you say \"Look (polite)\" in Amharic?",
        "questionFr": "Comment dit-on « Regardez » en amharique ?",
        "correctAnswer": "ይመልከቱ",
        "options": [
          "አዲስ",
          "ቆንጆ ነው",
          "ይመልከቱ",
          "ነጠላ"
        ],
        "explain": "\"ይመልከቱ\" = Look (polite).",
        "explainFr": "« ይመልከቱ » = Regardez."
      },
      {
        "id": "am-k4c6-q15",
        "type": "multiple-choice",
        "question": "What does \"ኮፍያ\" mean?",
        "questionFr": "Que veut dire « ኮፍያ » ?",
        "correctAnswer": "Cap, hat",
        "options": [
          "Cloth",
          "Small, a little",
          "Cap, hat",
          "Clothes"
        ],
        "correctAnswerFr": "Bonnet, chapeau",
        "optionsFr": [
          "Tissu",
          "Petit, un peu",
          "Bonnet, chapeau",
          "Vêtements"
        ],
        "explain": "\"ኮፍያ\" = Cap, hat.",
        "explainFr": "« ኮፍያ » = Bonnet, chapeau."
      },
      {
        "id": "am-k4c6-q16",
        "type": "multiple-choice",
        "question": "The sack of rice is \"ከባድ\". Who helps Dawit carry it?",
        "questionFr": "Le sac de riz est « ከባድ ». Qui aide Dawit à le porter ?",
        "correctAnswer": "You",
        "options": [
          "You",
          "Nobody",
          "The goat",
          "The wind"
        ],
        "correctAnswerFr": "Toi",
        "optionsFr": [
          "Toi",
          "Personne",
          "La chèvre",
          "Le vent"
        ]
      },
      {
        "id": "am-k4c6-q17",
        "type": "type-answer",
        "question": "Say \"cold, cool\".",
        "questionFr": "Dis « froid, frais ».",
        "correctAnswer": "ቀዝቃዛ"
      },
      {
        "id": "am-k4c6-q18",
        "type": "multiple-choice",
        "question": "What does \"ቀዝቃዛ\" mean?",
        "questionFr": "Que veut dire « ቀዝቃዛ » ?",
        "correctAnswer": "Cold, cool",
        "options": [
          "Meat",
          "Cold, cool",
          "Cold water",
          "It is hot (weather)"
        ],
        "correctAnswerFr": "Froid, frais",
        "optionsFr": [
          "Viande",
          "Froid, frais",
          "Eau fraîche",
          "Il fait chaud"
        ],
        "explain": "\"ቀዝቃዛ\" = Cold, cool.",
        "explainFr": "« ቀዝቃዛ » = Froid, frais."
      },
      {
        "id": "am-k4c6-q19",
        "type": "multiple-choice",
        "question": "What does \"ርካሽ ነው\" mean?",
        "questionFr": "Que veut dire « ርካሽ ነው » ?",
        "correctAnswer": "It is cheap",
        "options": [
          "It is expensive",
          "It is cheap",
          "Light, easy",
          "Heavy, hard"
        ],
        "correctAnswerFr": "C'est bon marché",
        "optionsFr": [
          "C'est cher",
          "C'est bon marché",
          "Léger, facile",
          "Lourd, difficile"
        ],
        "explain": "\"ርካሽ ነው\" = It is cheap.",
        "explainFr": "« ርካሽ ነው » = C'est bon marché."
      },
      {
        "id": "am-k4c6-q20",
        "type": "type-answer",
        "question": "Type \"Cloth\" in Amharic",
        "questionFr": "Écris « Tissu » en amharique",
        "correctAnswer": "ጨርቅ",
        "explain": "\"ጨርቅ\" = cloth; Ethiopian white cotton is woven on the loom by the ሸማኔ (weaver).",
        "explainFr": "« ጨርቅ » = tissu ; le coton blanc éthiopien est tissé au métier."
      }
    ]
  },
  {
    "id": "am-k4c-7",
    "stageId": "amharic-stage-4",
    "stage": 4,
    "section": 3,
    "lessonNumber": 7,
    "type": "vocabulary",
    "title": "The describing test",
    "titleFr": "L'épreuve des descriptions",
    "xpReward": 15,
    "exercises": [
      {
        "id": "am-k4c7-q1",
        "type": "multiple-choice",
        "question": "The describing test. A big, new, beautiful cloth. Which is right?",
        "questionFr": "L'épreuve des descriptions. Un grand tissu neuf et beau. Lequel est juste ?",
        "correctAnswer": "ትልቅ አዲስ ጨርቅ፣ ቆንጆ ነው",
        "options": [
          "ትልቅ አዲስ ጨርቅ፣ ቆንጆ ነው",
          "ትንሽ አሮጌ ጨርቅ",
          "ጨርቁ ትኩስ ነው",
          "ጨርቅ አለቀ"
        ],
        "talk": {
          "who": "ada",
          "line": "ጨርቁን ይመልከቱ!",
          "wave": true
        }
      },
      {
        "id": "am-k4c7-m1",
        "type": "multiple-choice",
        "question": "What does \"ዋጋ\" mean?",
        "questionFr": "Que veut dire « ዋጋ » ?",
        "correctAnswer": "Price",
        "options": [
          "It is expensive",
          "Price",
          "Lower it a little",
          "Heavy, hard"
        ],
        "correctAnswerFr": "Prix",
        "optionsFr": [
          "C'est cher",
          "Prix",
          "Baissez un peu",
          "Lourd, difficile"
        ],
        "explain": "\"ዋጋ\" = Price.",
        "explainFr": "« ዋጋ » = Prix."
      },
      {
        "id": "am-k4c7-m2",
        "type": "type-answer",
        "question": "Type \"Cloth\" in Amharic",
        "questionFr": "Écris « Tissu » en amharique",
        "correctAnswer": "ጨርቅ",
        "explain": "\"ጨርቅ\" = cloth; Ethiopian white cotton is woven on the loom by the ሸማኔ (weaver).",
        "explainFr": "« ጨርቅ » = tissu ; le coton blanc éthiopien est tissé au métier."
      },
      {
        "id": "am-k4c7-m3",
        "type": "multiple-choice",
        "question": "What does \"አሮጌ\" mean?",
        "questionFr": "Que veut dire « አሮጌ » ?",
        "correctAnswer": "Old (things)",
        "options": [
          "New",
          "Shoes",
          "Netela (white shawl)",
          "Old (things)"
        ],
        "correctAnswerFr": "Vieux (choses)",
        "optionsFr": [
          "Neuf",
          "Chaussures",
          "Netela (châle blanc)",
          "Vieux (choses)"
        ],
        "explain": "\"አሮጌ\" = Old (things).",
        "explainFr": "« አሮጌ » = Vieux (choses)."
      },
      {
        "id": "am-k4c7-m4",
        "type": "type-answer",
        "question": "Type \"Big\" in Amharic",
        "questionFr": "Écris « Grand » en amharique",
        "correctAnswer": "ትልቅ",
        "explain": "\"ትልቅ\" = Big.",
        "explainFr": "« ትልቅ » = Grand."
      },
      {
        "id": "am-k4c7-m5",
        "type": "multiple-choice",
        "question": "What does \"ቆንጆ ነው\" mean?",
        "questionFr": "Que veut dire « ቆንጆ ነው » ?",
        "correctAnswer": "It is beautiful",
        "options": [
          "Netela (white shawl)",
          "Shoes",
          "It is beautiful",
          "Look (polite)"
        ],
        "correctAnswerFr": "C'est beau",
        "optionsFr": [
          "Netela (châle blanc)",
          "Chaussures",
          "C'est beau",
          "Regardez"
        ],
        "explain": "\"ቆንጆ ነው\" = It is beautiful.",
        "explainFr": "« ቆንጆ ነው » = C'est beau."
      },
      {
        "id": "am-k4c7-m6",
        "type": "multiple-choice",
        "question": "What does \"ትልቅ\" mean?",
        "questionFr": "Que veut dire « ትልቅ » ?",
        "correctAnswer": "Big",
        "options": [
          "Shirt",
          "Cap, hat",
          "Big",
          "Small, a little"
        ],
        "correctAnswerFr": "Grand",
        "optionsFr": [
          "Chemise",
          "Bonnet, chapeau",
          "Grand",
          "Petit, un peu"
        ],
        "explain": "\"ትልቅ\" = Big.",
        "explainFr": "« ትልቅ » = Grand."
      },
      {
        "id": "am-k4c7-m7",
        "type": "multiple-choice",
        "question": "Dawit lifts the sack of rice: \"ከባድ ነው!\" How is it?",
        "questionFr": "Dawit soulève le sac de riz : « ከባድ ነው ! » Comment est-il ?",
        "correctAnswer": "Heavy",
        "options": [
          "Heavy",
          "Light",
          "Cheap",
          "Cold"
        ],
        "correctAnswerFr": "Lourd",
        "optionsFr": [
          "Lourd",
          "Léger",
          "Bon marché",
          "Froid"
        ]
      },
      {
        "id": "am-k4c7-m8",
        "type": "multiple-choice",
        "question": "Meron wants a lower price. What does she say?",
        "questionFr": "Meron veut un prix plus bas. Que dit-elle ?",
        "correctAnswer": "ትንሽ ይቀንሱ",
        "options": [
          "ትንሽ ይቀንሱ",
          "ርካሽ ነው",
          "መልሱን ይስጡኝ",
          "ቆንጆ ነው"
        ]
      },
      {
        "id": "am-k4c7-m9",
        "type": "multiple-choice",
        "question": "How do you say \"Wat (stew)\" in Amharic?",
        "questionFr": "Comment dit-on « Wat (ragoût) » en amharique ?",
        "correctAnswer": "ወጥ",
        "options": [
          "ሞቃት ነው",
          "ትኩስ",
          "ቀዝቃዛ ውሃ",
          "ወጥ"
        ],
        "explain": "\"ወጥ\" = Wat (stew).",
        "explainFr": "« ወጥ » = Wat (ragoût)."
      },
      {
        "id": "am-k4c7-m10",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ትልቁን ጨርቅ ይስጡኝ።\"",
        "questionFr": "Fais ce que demande Meron : « ትልቁን ጨርቅ ይስጡኝ። »",
        "correctAnswer": "Give the cloth",
        "options": [
          "Give the cloth",
          "Give the shirt",
          "Give the cap",
          "Give the bag"
        ],
        "correctAnswerFr": "Donne le tissu",
        "optionsFr": [
          "Donne le tissu",
          "Donne la chemise",
          "Donne le bonnet",
          "Donne le sac"
        ],
        "explain": "The big cloth.",
        "explainFr": "Le grand tissu.",
        "act": {
          "scene": "cloth",
          "line": "ትልቁን ጨርቅ ይስጡኝ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4c7-m11",
        "type": "multiple-choice",
        "question": "How do you say \"Cold water\" in Amharic?",
        "questionFr": "Comment dit-on « Eau fraîche » en amharique ?",
        "correctAnswer": "ቀዝቃዛ ውሃ",
        "options": [
          "ወጥ",
          "ቀዝቃዛ ውሃ",
          "ሞቃት ነው",
          "ትኩስ"
        ],
        "explain": "\"ቀዝቃዛ ውሃ\" = Cold water.",
        "explainFr": "« ቀዝቃዛ ውሃ » = Eau fraîche."
      },
      {
        "id": "am-k4c7-m12",
        "type": "multiple-choice",
        "question": "How do you say \"Cloth\" in Amharic?",
        "questionFr": "Comment dit-on « Tissu » en amharique ?",
        "correctAnswer": "ጨርቅ",
        "options": [
          "ጨርቅ",
          "ኮፍያ",
          "ትልቅ",
          "ትንሽ"
        ],
        "explain": "\"ጨርቅ\" = cloth; Ethiopian white cotton is woven on the loom by the ሸማኔ (weaver).",
        "explainFr": "« ጨርቅ » = tissu ; le coton blanc éthiopien est tissé au métier."
      },
      {
        "id": "am-k4c7-m13",
        "type": "type-answer",
        "question": "Type \"Old (things)\" in Amharic",
        "questionFr": "Écris « Vieux (choses) » en amharique",
        "correctAnswer": "አሮጌ",
        "explain": "\"አሮጌ\" = Old (things).",
        "explainFr": "« አሮጌ » = Vieux (choses)."
      },
      {
        "id": "am-k4c7-m14",
        "type": "type-answer",
        "question": "Type \"It is cheap\" in Amharic",
        "questionFr": "Écris « C'est bon marché » en amharique",
        "correctAnswer": "ርካሽ ነው",
        "explain": "\"ርካሽ ነው\" = It is cheap.",
        "explainFr": "« ርካሽ ነው » = C'est bon marché."
      },
      {
        "id": "am-k4c7-m15",
        "type": "type-answer",
        "question": "Say \"cold, cool\".",
        "questionFr": "Dis « froid, frais ».",
        "correctAnswer": "ቀዝቃዛ"
      },
      {
        "id": "am-k4c7-m16",
        "type": "multiple-choice",
        "question": "What does \"ነጠላ\" mean?",
        "questionFr": "Que veut dire « ነጠላ » ?",
        "correctAnswer": "Netela (white shawl)",
        "options": [
          "Netela (white shawl)",
          "New",
          "Look (polite)",
          "Old (things)"
        ],
        "correctAnswerFr": "Netela (châle blanc)",
        "optionsFr": [
          "Netela (châle blanc)",
          "Neuf",
          "Regardez",
          "Vieux (choses)"
        ],
        "explain": "\"ነጠላ\" = the thin white cotton shawl worn over the head and shoulders.",
        "explainFr": "« ነጠላ » = le fin châle de coton blanc porté sur la tête et les épaules."
      },
      {
        "id": "am-k4c7-m17",
        "type": "multiple-choice",
        "question": "How do you say \"It is hot (weather)\" in Amharic?",
        "questionFr": "Comment dit-on « Il fait chaud » en amharique ?",
        "correctAnswer": "ሞቃት ነው",
        "options": [
          "ሞቃት ነው",
          "ቀዝቃዛ",
          "ወጥ",
          "ቀዝቃዛ ውሃ"
        ],
        "explain": "\"ሞቃት ነው\" = It is hot (weather).",
        "explainFr": "« ሞቃት ነው » = Il fait chaud."
      },
      {
        "id": "am-k4c7-m18",
        "type": "multiple-choice",
        "question": "Do what Meron asks: \"ዛሬ ሞቃት ነው። ውሃ ያምጡ።\"",
        "questionFr": "Fais ce que demande Meron : « ዛሬ ሞቃት ነው። ውሃ ያምጡ። »",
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
        "explain": "A hot day: bring water.",
        "explainFr": "Une journée chaude : apporte de l'eau.",
        "act": {
          "scene": "kitchen",
          "line": "ዛሬ ሞቃት ነው። ውሃ ያምጡ።",
          "npc": "woman"
        }
      },
      {
        "id": "am-k4c7-q20",
        "type": "multiple-choice",
        "question": "Weyzero Almaz: \"ሁሉንም መግለጽ ያውቃሉ!\" What does she say?",
        "questionFr": "Weyzero Almaz : « ሁሉንም መግለጽ ያውቃሉ ! » Que dit-elle ?",
        "correctAnswer": "You can describe everything!",
        "options": [
          "You can describe everything!",
          "You are late!",
          "Go home!",
          "Buy the cloth!"
        ],
        "correctAnswerFr": "Tu sais tout décrire !",
        "optionsFr": [
          "Tu sais tout décrire !",
          "Tu es en retard !",
          "Rentre !",
          "Achète le tissu !"
        ],
        "explain": "\"ሁሉንም\" = everything, \"መግለጽ\" = to describe.",
        "explainFr": "« ሁሉንም » = tout, « መግለጽ » = décrire.",
        "talk": {
          "who": "ada",
          "line": "ሁሉንም መግለጽ ያውቃሉ!",
          "wave": true
        }
      }
    ]
  },
  // <<< stage-4
  // <<< new course end
  // Stage 1, Mission 1: Basic Greetings
  // Stage 1, Mission 2: Common Phrases
];
