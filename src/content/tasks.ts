import type { Text } from '../i18n'

export type Category = 'wort' | 'schaetzen' | 'geschick'

export const CATEGORY_LABEL: Record<Category, Text> = {
  wort: ['Wortduelle', 'Word duels', 'Duels de mots', 'Duelos de palabras'],
  schaetzen: ['Schätzen', 'Guessing', 'Estimation', 'Cálculo a ojo'],
  geschick: ['Geschick & Tempo', 'Skill & speed', 'Adresse et vitesse', 'Habilidad y rapidez'],
}

export type Baustein =
  | { kind: 'anzeige' }
  | { kind: 'timer'; seconds: number }
  | { kind: 'zeitgefuehl'; targets: number[] }
  | { kind: 'stoppuhr' }
  | { kind: 'startsignal'; rounds: number }
  | { kind: 'handy'; seconds: number; players: number }
  | { kind: 'hoehertiefer' }

// once = höchstens einmal pro Spiel
export type TaskDef = { category: Category; once?: boolean; title: Text; rules: Text; baustein: Baustein }

export const TASKS = {
  pingpong: {
    category: 'wort',
    title: ['Kategorie-Pingpong', 'Category ping-pong', 'Ping-pong des catégories', 'Ping-pong de categorías'],
    rules: [
      'Nennt abwechselnd etwas aus der Kategorie. Wer nicht weiterweiß, etwas wiederholt oder danebenliegt, verliert sofort. Die andere Person gewinnt. Im Streitfall entscheiden die Zuschauer.',
      'Take turns naming something from the category. Get stuck, repeat something or get it wrong and you lose at once. The other person wins. The audience settles any dispute.',
      'Citez à tour de rôle quelque chose de la catégorie. Qui ne trouve plus rien, répète un mot ou se trompe perd aussitôt. L’autre personne gagne. En cas de litige, le public tranche.',
      'Decid por turnos algo de la categoría. Quien se quede en blanco, repita algo o se equivoque pierde al instante. Gana la otra persona. En caso de duda, decide el público.',
    ],
    baustein: { kind: 'anzeige' },
  },
  wortkette: {
    category: 'wort',
    title: ['Wortkette', 'Word chain', 'Chaîne de mots', 'Palabras encadenadas'],
    rules: [
      'Sagt abwechselnd ein Wort, das mit dem letzten Buchstaben des vorigen beginnt. Wer nicht weiterweiß, ein Wort wiederholt oder den falschen Anfangsbuchstaben nimmt, verliert sofort. Die andere Person gewinnt. Im Streitfall entscheiden die Zuschauer.',
      'Take turns saying a word that starts with the last letter of the previous one. Get stuck, repeat a word or use the wrong first letter and you lose at once. The other person wins. The audience settles any dispute.',
      'Dites à tour de rôle un mot qui commence par la dernière lettre écrite du mot précédent. Qui ne trouve plus rien, répète un mot ou se trompe de première lettre perd aussitôt. L’autre personne gagne. En cas de litige, le public tranche.',
      'Decid por turnos una palabra que empiece por la última letra de la anterior. Quien se quede en blanco, repita una palabra o se equivoque de letra inicial pierde al instante. Gana la otra persona. En caso de duda, decide el público.',
    ],
    baustein: { kind: 'anzeige' },
  },
  tabu: {
    category: 'wort',
    title: ['Verbotenes Wort', 'Forbidden words', 'Mots interdits', 'Palabras prohibidas'],
    rules: [
      'Erkläre den Begriff, ohne die verbotenen Wörter zu sagen. Alle anderen raten. Drei erklären nacheinander je 2 Minuten, ein Handy wird weitergegeben. Wer die meisten Begriffe durchbringt, gewinnt.',
      'Explain the word without saying the forbidden ones. Everyone else guesses. Three people take turns explaining for 2 minutes each, passing one phone around. Whoever gets the most words guessed wins.',
      'Fais deviner le mot sans dire les mots interdits. Tous les autres devinent. Trois personnes font deviner l’une après l’autre, 2 minutes chacune, en se passant un téléphone. Qui fait deviner le plus de mots gagne.',
      'Explica la palabra sin decir las prohibidas. El resto adivina. Tres personas explican por turnos, 2 minutos cada una, pasándose un móvil. Gana quien consiga más aciertos.',
    ],
    baustein: { kind: 'handy', seconds: 120, players: 3 },
  },
  silbe: {
    category: 'wort',
    title: ['Ein Wort, eine Silbe', 'One syllable only', 'Une seule syllabe', 'Palabras cortas'],
    rules: [
      'Erkläre den Begriff nur mit einsilbigen Wörtern. Ein mehrsilbiges Wort ist ein Fehler, die Zuschauer passen auf. Drei erklären nacheinander je 2 Minuten, ein Handy wird weitergegeben. Wer die meisten Begriffe durchbringt, gewinnt.',
      'Explain the word using only one-syllable words. A longer word is a mistake, the audience keeps watch. Three people take turns explaining for 2 minutes each, passing one phone around. Whoever gets the most words guessed wins.',
      'Fais deviner le mot en utilisant uniquement des mots d’une syllabe. Un mot plus long est une faute, le public surveille. Trois personnes font deviner l’une après l’autre, 2 minutes chacune, en se passant un téléphone. Qui fait deviner le plus de mots gagne.',
      'Explica la palabra usando solo palabras de una o dos sílabas. Una palabra más larga es un fallo, el público vigila. Tres personas explican por turnos, 2 minutos cada una, pasándose un móvil. Gana quien consiga más aciertos.',
    ],
    baustein: { kind: 'handy', seconds: 120, players: 3 },
  },
  rueckwaerts: {
    category: 'wort',
    title: ['Rückwärts buchstabieren', 'Spell it backwards', 'Épeler à l’envers', 'Deletrear al revés'],
    rules: [
      'Wer das Wort rückwärts buchstabieren kann, haut auf den Tisch und legt los. Ein Fehler, und die andere Seite ist dran.',
      'If you can spell the word backwards, slap the table and go. One mistake and it’s the other side’s turn.',
      'Qui sait épeler le mot à l’envers tape sur la table et se lance. Une erreur, et c’est au tour de l’autre.',
      'Quien sepa deletrear la palabra al revés golpea la mesa y empieza. Un error y le toca a la otra persona.',
    ],
    baustein: { kind: 'anzeige' },
  },
  zahlen: {
    category: 'schaetzen',
    title: ['Zahlen schätzen', 'Guess the number', 'Devine le nombre', 'Adivina el número'],
    rules: [
      'Beide sagen ihren Tipp laut. Danach zählen alle gemeinsam nach. Wer näher dran ist, gewinnt.',
      'Both say their guess out loud. Then everyone counts together. Whoever is closer wins.',
      'Chacun annonce son estimation à voix haute. Ensuite, tout le monde compte ensemble. La réponse la plus proche gagne.',
      'Cada persona dice su cálculo en voz alta. Después contáis entre todos. Gana quien más se acerque.',
    ],
    baustein: { kind: 'anzeige' },
  },
  zeitgefuehl: {
    category: 'schaetzen',
    title: ['Zeitgefühl', 'Sense of time', 'La notion du temps', 'Sentido del tiempo'],
    rules: [
      'Merkt euch die Zielzeit und dreht dem Fernseher den Rücken zu. Der Timer läuft für alle anderen sichtbar. Wer glaubt, dass die Zielzeit erreicht ist, ruft „Stopp“. Wer näher dran ist, gewinnt.',
      'Remember the target time and turn your backs to the TV. The timer runs where everyone else can see it. Shout “Stop” when you think the target time is reached. Whoever is closer wins.',
      'Retenez le temps à atteindre et tournez le dos à la télé. Le chrono défile, visible pour tous les autres. Crie « Stop » quand tu penses que ce temps est écoulé. Qui est le plus près gagne.',
      'Recordad el tiempo objetivo y poneos de espaldas a la tele. El resto ve correr el tiempo. Grita «Stop» cuando creas que se ha cumplido. Gana quien más se acerque.',
    ],
    baustein: { kind: 'zeitgefuehl', targets: [12, 17, 20, 23, 28, 30, 35, 42, 45, 60] },
  },
  gewicht: {
    category: 'schaetzen',
    title: ['Gewicht schätzen', 'Guess the weight', 'Devine le poids', 'Adivina el peso'],
    rules: [
      'Beide halten das Geschenk kurz in der Hand und sagen ihren Tipp in Gramm laut. Dann kommt es auf die Küchenwaage. Wer näher dran ist, gewinnt.',
      'Both briefly hold the gift and say their guess in grams out loud. Then it goes on the kitchen scales. Whoever is closer wins.',
      'Chacun prend un instant le cadeau en main et annonce son estimation en grammes. Puis on le pose sur la balance de cuisine. La réponse la plus proche gagne.',
      'Cada persona sostiene un momento el regalo y dice su cálculo en gramos en voz alta. Después se pesa en la báscula de cocina. Gana quien más se acerque.',
    ],
    baustein: { kind: 'anzeige' },
  },
  hoehertiefer: {
    category: 'schaetzen',
    title: ['Höher oder tiefer', 'Higher or lower', 'Plus ou moins', 'Más alto o más bajo'],
    rules: [
      'Der Wert links ist bekannt. Ist der Wert rechts höher oder tiefer? Dann wird rechts zum neuen bekannten Wert. Ihr ratet abwechselnd. Jede Person bekommt 5 Fragen. Wer mehr richtig hat, gewinnt.',
      'The value on the left is known. Is the one on the right higher or lower? Then the right one becomes the new known value. You take turns and get 5 questions each. Whoever gets more right wins.',
      'La valeur de gauche est connue. Celle de droite est-elle plus grande ou plus petite ? Elle devient ensuite la nouvelle valeur connue. Vous répondez à tour de rôle, 5 questions chacun. Qui a le plus de bonnes réponses gagne.',
      'El valor de la izquierda es conocido. ¿El de la derecha es más alto o más bajo? Después pasa a ser el nuevo valor conocido. Respondéis por turnos, 5 preguntas cada persona. Gana quien acierte más.',
    ],
    baustein: { kind: 'hoehertiefer' },
  },
  fakten: {
    category: 'schaetzen',
    title: ['Wahr oder erfunden?', 'True or made up?', 'Vrai ou inventé ?', '¿Verdadero o inventado?'],
    rules: [
      'Alle zählen bis drei, dann sagt ihr gleichzeitig „wahr“ oder „erfunden“. Danach wird die Lösung gezeigt. Liegt nur eine Person richtig, gewinnt sie. Sonst kommt die nächste Aussage.',
      'Everyone counts to three, then you both say “true” or “made up” at the same time. Then the solution is shown. If only one of you is right, that person wins. Otherwise, on to the next statement.',
      'Tout le monde compte jusqu’à trois, puis vous dites en même temps « vrai » ou « inventé ». Ensuite, on montre la solution. Si une seule personne a raison, elle gagne. Sinon, on passe à l’affirmation suivante.',
      'Se cuenta hasta tres y decís a la vez «verdadero» o «inventado». Después se muestra la solución. Si solo acierta una persona, gana. Si no, se pasa a la siguiente frase.',
    ],
    baustein: { kind: 'anzeige' },
  },
  zuerst: {
    category: 'schaetzen',
    title: ['Was war zuerst da?', 'Which came first?', 'Lequel est arrivé en premier ?', '¿Qué fue primero?'],
    rules: [
      'Alle zählen bis drei, dann sagt ihr gleichzeitig, was älter ist. Danach wird die Lösung gezeigt. Liegt nur eine Person richtig, gewinnt sie. Sonst kommt das nächste Paar.',
      'Everyone counts to three, then you both say which one is older at the same time. Then the solution is shown. If only one of you is right, that person wins. Otherwise, on to the next pair.',
      'Tout le monde compte jusqu’à trois, puis vous dites en même temps lequel est le plus ancien. Ensuite, on montre la solution. Si une seule personne a raison, elle gagne. Sinon, on passe à la paire suivante.',
      'Se cuenta hasta tres y decís a la vez qué es más antiguo. Después se muestra la solución. Si solo acierta una persona, gana. Si no, se pasa a la siguiente pareja.',
    ],
    baustein: { kind: 'anzeige' },
  },
  naeher: {
    category: 'schaetzen',
    title: ['Wer kommt näher?', 'Who gets closer?', 'Qui est le plus proche ?', '¿Quién se acerca más?'],
    rules: [
      'Beide sagen ihre Zahl laut. Danach wird die Lösung gezeigt. Wer näher dran ist, gewinnt.',
      'Both say their number out loud. Then the solution is shown. Whoever is closer wins.',
      'Chacun annonce son nombre à voix haute. Ensuite, on montre la solution. La réponse la plus proche gagne.',
      'Cada persona dice su número en voz alta. Después se muestra la solución. Gana quien más se acerque.',
    ],
    baustein: { kind: 'anzeige' },
  },
  stapeln: {
    category: 'geschick',
    title: ['Stapeln', 'Stacking', 'La tour', 'La torre'],
    rules: [
      'Baut in 30 Sekunden den höchsten Turm aus Plätzchen oder Nüssen. Beim Signal zählen alle, was noch steht.',
      'Build the tallest tower of cookies or nuts in 30 seconds. At the signal, everyone counts what is still standing.',
      'Construisez en 30 secondes la plus haute tour de biscuits ou de noix. Au signal, tout le monde compte ce qui tient encore debout.',
      'Construid en 30 segundos la torre más alta de galletas o nueces. A la señal, entre todos contáis lo que siga en pie.',
    ],
    baustein: { kind: 'timer', seconds: 30 },
  },
  schleife: {
    category: 'geschick',
    title: ['Geschenkband-Knoten', 'Ribbon bow', 'Le nœud à une main', 'El lazo'],
    rules: [
      'Bindet mit einer Hand eine Schleife um ein Geschenk. Wer fertig ist, ruft „Fertig“. Hält die Schleife, ist das der Sieg.',
      'Tie a bow around a gift using only one hand. Shout “Done” when you finish. If the bow holds, you win.',
      'Faites un nœud autour d’un cadeau d’une seule main. Qui a fini crie « Fini ». Si le nœud tient, c’est gagné.',
      'Haced un lazo alrededor de un regalo con una sola mano. Quien termine grita «¡Listo!». Si el lazo aguanta, gana.',
    ],
    baustein: { kind: 'startsignal', rounds: 1 },
  },
  einpacken: {
    category: 'geschick',
    once: true,
    title: ['Einpack-Sprint', 'Wrapping sprint', 'Sprint emballage', 'Carrera de envolver'],
    rules: [
      'Packt in 90 Sekunden ein Buch mit Zeitungspapier ein. Danach stimmen alle per Handzeichen ab. Geschmackssache, eher als Spaßrunde.',
      'Wrap a book in newspaper in 90 seconds. Then everyone votes by a show of hands. A matter of taste, more of a fun round.',
      'Emballez un livre dans du papier journal en 90 secondes. Ensuite, tout le monde vote à main levée. Une affaire de goût, surtout pour rire.',
      'Envolved un libro con papel de periódico en 90 segundos. Después se vota a mano alzada. Cuestión de gustos, más bien una ronda para reír.',
    ],
    baustein: { kind: 'timer', seconds: 90 },
  },
  loeffel: {
    category: 'geschick',
    title: ['Löffel balancieren', 'Spoon balance', 'La cuillère en équilibre', 'Equilibrio con cuchara'],
    rules: [
      'Trage eine Mandarine auf dem Löffel bis zur Tür und zurück. Fällt sie herunter, geht es zurück zum Start. Nacheinander, die schnellste Zeit gewinnt.',
      'Carry a tangerine on the spoon to the door and back. If it falls, return to the start. One after the other, the fastest time wins.',
      'Porte une mandarine sur la cuillère jusqu’à la porte et reviens. Si elle tombe, retour au départ. L’un après l’autre, le meilleur temps gagne.',
      'Lleva una mandarina en la cuchara hasta la puerta y vuelve. Si se cae, vuelve a la salida. Por turnos, gana el mejor tiempo.',
    ],
    baustein: { kind: 'stoppuhr' },
  },
  reaktion: {
    category: 'geschick',
    title: ['Reaktion', 'Reaction', 'Réflexes', 'Reflejos'],
    rules: [
      'Eine Mandarine liegt zwischen euch. Sobald der Bildschirm grün wird, schnappt sie euch. Wer zu früh greift, verliert die Runde. Best of 3.',
      'A tangerine lies between you. Grab it as soon as the screen turns green. Grab too early and you lose the round. Best of 3.',
      'Une mandarine est posée entre vous. Dès que l’écran devient vert, attrapez-la. Qui part trop tôt perd la manche. Deux manches gagnantes.',
      'Hay una mandarina entre los dos. En cuanto la pantalla se ponga verde, cogedla. Quien se adelante pierde la ronda. Al mejor de 3.',
    ],
    baustein: { kind: 'startsignal', rounds: 3 },
  },
} satisfies Record<string, TaskDef>

export type TaskId = keyof typeof TASKS
export const TASK_IDS = Object.keys(TASKS) as TaskId[]
