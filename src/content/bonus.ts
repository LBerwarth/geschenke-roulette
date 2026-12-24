import type { Text } from '../i18n'

// ENTWURF – von Lena prüfen

// place: fester Platz, 'last', 'middle' oder 'dice' (App würfelt 1–6)
// {name} = ausgeloste Person auf dem Platz, {place} = Platz, {last} = Person auf dem letzten Platz
export type Bonus = { title: Text; text: Text; steal: boolean; place: number | 'last' | 'middle' | 'dice' }

export const BONUS: Bonus[] = [
  {
    title: ['Platz 3 darf klauen!', 'Third place may steal!', 'La 3e place peut voler !', '¡El 3.er puesto puede robar!'],
    text: [
      'Auf Platz 3 steht {name}. Klau dir ein Geschenk, das noch nicht gesperrt ist.',
      '{name} is in third place. Steal a gift that isn’t locked yet.',
      '{name} est à la 3e place. Vole un cadeau qui n’est pas encore bloqué.',
      '{name} está en el tercer puesto. Roba un regalo que aún no esté bloqueado.',
    ],
    steal: true,
    place: 3,
  },
  {
    title: ['Letzter Platz klaut!', 'Last place steals!', 'La dernière place vole !', '¡El último puesto roba!'],
    text: [
      'Ganz hinten steht {name}. Klau dir ein Geschenk, das noch nicht gesperrt ist.',
      '{name} is in last place. Steal a gift that isn’t locked yet.',
      '{name} est à la dernière place. Vole un cadeau qui n’est pas encore bloqué.',
      '{name} está en el último puesto. Roba un regalo que aún no esté bloqueado.',
    ],
    steal: true,
    place: 'last',
  },
  {
    title: ['Platz 1 muss abgeben!', 'First place has to give!', 'La 1re place doit céder !', '¡El 1.er puesto tiene que ceder!'],
    text: [
      'Vorne liegt {name}. Tausche dein Geschenk mit {last} vom letzten Platz. Tauschen gibt keinen Strich.',
      '{name} is in the lead. Swap your gift with {last} in last place. Swapping doesn’t add a line.',
      '{name} est en tête. Échange ton cadeau avec {last}, à la dernière place. Un échange ne compte pas de trait.',
      '{name} va en cabeza. Cambia tu regalo con {last}, del último puesto. Los cambios no llevan raya.',
    ],
    steal: false,
    place: 1,
  },
  {
    title: ['Würfel bestimmt den Platz', 'The dice decide', 'Le dé décide', 'Decide el dado'],
    text: [
      'Der Würfel zeigt {place}. Auf Platz {place} steht {name}. Du darfst klauen.',
      'The dice shows {place}. {name} is in place {place}. You may steal.',
      'Le dé affiche {place}. À la place {place} : {name}. Tu peux voler.',
      'El dado marca {place}. En el puesto {place} está {name}. Puedes robar.',
    ],
    steal: true,
    place: 'dice',
  },
  {
    title: [
      'Platz 2 tauscht mit dem letzten Platz',
      'Second place swaps with last place',
      'La 2e place échange avec la dernière',
      'El 2.º puesto cambia con el último',
    ],
    text: [
      '{name} und {last} tauschen ihre Geschenke. Tauschen gibt keinen Strich.',
      '{name} and {last} swap their gifts. Swapping doesn’t add a line.',
      '{name} et {last} échangent leurs cadeaux. Un échange ne compte pas de trait.',
      '{name} y {last} se cambian los regalos. Los cambios no llevan raya.',
    ],
    steal: false,
    place: 2,
  },
  {
    title: ['Die goldene Mitte klaut!', 'The middle steals!', 'Le milieu vole !', '¡La mitad de la tabla roba!'],
    text: [
      'Genau in der Mitte steht {name}. Klau dir ein Geschenk, das noch nicht gesperrt ist.',
      '{name} is right in the middle. Steal a gift that isn’t locked yet.',
      '{name} est juste au milieu. Vole un cadeau qui n’est pas encore bloqué.',
      '{name} está justo en medio. Roba un regalo que aún no esté bloqueado.',
    ],
    steal: true,
    place: 'middle',
  },
  {
    title: ['Letzter Platz bestimmt', 'Last place decides', 'La dernière place décide', 'El último puesto decide'],
    text: [
      '{name} bestimmt zwei andere, die ihre Geschenke tauschen.',
      '{name} picks two other people who swap their gifts.',
      '{name} désigne deux autres personnes qui échangent leurs cadeaux.',
      '{name} elige a otras dos personas para que se cambien los regalos.',
    ],
    steal: false,
    place: 'last',
  },
  {
    title: ['Platz 1 verschenkt einen Klau', 'First place gives away a steal', 'La 1re place offre un vol', 'El 1.er puesto regala un robo'],
    text: [
      '{name} bestimmt, wer jetzt einmal klauen darf – nur nicht sich selbst.',
      '{name} picks who may steal once now – anyone but {name}.',
      '{name} choisit qui peut voler une fois maintenant, mais pas soi-même.',
      '{name} elige quién puede robar una vez ahora, pero no vale elegirse.',
    ],
    steal: true,
    place: 1,
  },
]
