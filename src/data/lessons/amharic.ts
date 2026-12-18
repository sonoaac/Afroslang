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
  // <<< new course end
  // Stage 1, Mission 1: Basic Greetings
  // Stage 1, Mission 2: Common Phrases
];
