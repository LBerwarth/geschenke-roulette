import { mulberry32, shuffle } from '../game/rng'
import type { Text } from '../i18n'

// ENTWURF – von Lena prüfen
// others = so viele andere müssen schon ein Geschenk haben, damit die Karte geht
// Jede Karte nimmt genau ein Geschenk vom Tisch, danach hat jeder bisherige Spieler genau eins
export type Card = { title: Text; text: Text; others: number }

export const KARTEN: Card[] = [
  {
    title: ['Greif zu!', 'Help yourself!', 'Sers-toi !', '¡Sírvete!'],
    text: [
      'Nimm dir ein Geschenk vom Tisch.',
      'Take a gift from the table.',
      'Prends un cadeau sur la table.',
      'Coge un regalo de la mesa.',
    ],
    others: 0,
  },
  {
    title: ['Das Größte', 'The biggest', 'Le plus grand', 'El más grande'],
    text: [
      'Nimm das größte Geschenk, das noch auf dem Tisch liegt.',
      'Take the biggest gift still on the table.',
      'Prends le plus grand cadeau encore sur la table.',
      'Coge el regalo más grande que quede en la mesa.',
    ],
    others: 0,
  },
  {
    title: ['Das Kleinste', 'The smallest', 'Le plus petit', 'El más pequeño'],
    text: [
      'Nimm das kleinste Geschenk, das noch auf dem Tisch liegt.',
      'Take the smallest gift still on the table.',
      'Prends le plus petit cadeau encore sur la table.',
      'Coge el regalo más pequeño que quede en la mesa.',
    ],
    others: 0,
  },
  {
    title: ['Blind gegriffen', 'Blind pick', 'À l’aveugle', 'A ciegas'],
    text: [
      'Augen zu, einmal um dich selbst drehen, dann greif ein Geschenk vom Tisch.',
      'Close your eyes, spin around once, then grab a gift from the table.',
      'Ferme les yeux, fais un tour sur toi-même, puis attrape un cadeau sur la table.',
      'Cierra los ojos, da una vuelta y agarra un regalo de la mesa.',
    ],
    others: 0,
  },
  {
    title: ['Dein Nachbar wählt', 'Your neighbour chooses', 'Choix à gauche', 'Elige tu izquierda'],
    text: [
      'Die Person links von dir sucht ein Geschenk vom Tisch für dich aus.',
      'The person on your left picks a gift from the table for you.',
      'La personne à ta gauche choisit pour toi un cadeau sur la table.',
      'La persona a tu izquierda elige para ti un regalo de la mesa.',
    ],
    others: 0,
  },
  {
    title: ['Schütteltest', 'Shake test', 'Secoue !', '¡Agítalo!'],
    text: [
      'Schüttle zwei Geschenke vom Tisch und behalte eins davon.',
      'Shake two gifts from the table and keep one of them.',
      'Secoue deux cadeaux de la table et gardes-en un.',
      'Agita dos regalos de la mesa y quédate con uno.',
    ],
    others: 0,
  },
  {
    title: ['Die Runde entscheidet', 'The group decides', 'Le groupe décide', 'El grupo decide'],
    text: [
      'Alle zeigen auf ein Geschenk auf dem Tisch. Du bekommst das mit den meisten Fingern.',
      'Everyone points at a gift on the table. You get the one with the most fingers.',
      'Tout le monde montre un cadeau du doigt sur la table. Tu reçois celui qui a le plus de doigts.',
      'Cada persona señala un regalo de la mesa. Te llevas el que tenga más dedos.',
    ],
    others: 0,
  },
  {
    title: ['Schönstes Papier', 'Prettiest paper', 'Le plus beau papier', 'El papel más bonito'],
    text: [
      'Nimm das Geschenk mit dem schönsten Papier vom Tisch.',
      'Take the gift with the prettiest wrapping paper from the table.',
      'Prends sur la table le cadeau avec le plus beau papier.',
      'Coge de la mesa el regalo con el papel más bonito.',
    ],
    others: 0,
  },
  {
    title: ['Das Schwerste', 'The heaviest', 'Le plus lourd', 'El más pesado'],
    text: [
      'Heb zwei Geschenke vom Tisch an und nimm das schwerere.',
      'Lift two gifts from the table and take the heavier one.',
      'Soulève deux cadeaux de la table et prends le plus lourd.',
      'Levanta dos regalos de la mesa y quédate con el más pesado.',
    ],
    others: 0,
  },
  {
    title: ['Klau-Zeit!', 'Time to steal!', 'Au vol !', '¡A robar!'],
    text: [
      'Klau jemandem das Geschenk und mach einen Strich auf sein Papier. Die Person nimmt sich dafür ein neues vom Tisch.',
      'Steal someone’s gift and draw a line on its paper. That person takes a new one from the table.',
      'Vole le cadeau de quelqu’un et fais un trait sur son papier. La personne en prend un nouveau sur la table.',
      'Roba el regalo de alguien y haz una raya en su papel. Esa persona coge uno nuevo de la mesa.',
    ],
    others: 1,
  },
  {
    title: ['Freie Wahl', 'Your choice', 'Au choix', 'Tú eliges'],
    text: [
      'Nimm ein Geschenk vom Tisch. Oder klau eins und mach einen Strich auf sein Papier, dann nimmt sich die bestohlene Person ein neues vom Tisch.',
      'Take a gift from the table. Or steal one and draw a line on its paper; the person you stole from takes a new one from the table.',
      'Prends un cadeau sur la table. Ou voles-en un et fais un trait sur son papier : la personne volée en prend alors un nouveau sur la table.',
      'Coge un regalo de la mesa. O roba uno y haz una raya en su papel; la persona a la que robas coge uno nuevo de la mesa.',
    ],
    others: 1,
  },
  {
    title: ['Klau oder Tisch?', 'Steal or table?', 'Vol ou table ?', '¿Robo o mesa?'],
    text: [
      'Die Runde stimmt ab: Nimmst du eins vom Tisch oder klaust du? Beim Klauen kommt ein Strich auf das Papier und die bestohlene Person nimmt sich ein neues vom Tisch.',
      'The group votes: do you take one from the table or steal? If you steal, draw a line on the paper, and the person you stole from takes a new one from the table.',
      'Le groupe vote : tu prends un cadeau sur la table ou tu en voles un ? En cas de vol, fais un trait sur le papier et la personne volée en prend un nouveau sur la table.',
      'El grupo vota: ¿coges uno de la mesa o robas? Si robas, haz una raya en el papel y la persona a la que robas coge uno nuevo de la mesa.',
    ],
    others: 1,
  },
  {
    title: ['Tauschhandel', 'Trade', 'Le troc', 'Trueque'],
    text: [
      'Nimm ein Geschenk vom Tisch. Danach darfst du es mit einer Person deiner Wahl tauschen. Sie darf nicht ablehnen.',
      'Take a gift from the table. Then you may swap it with a person of your choice. They can’t refuse.',
      'Prends un cadeau sur la table. Tu peux ensuite l’échanger avec la personne de ton choix. Elle ne peut pas refuser.',
      'Coge un regalo de la mesa. Después puedes cambiarlo con la persona que quieras. No puede negarse.',
    ],
    others: 1,
  },
  {
    title: ['Tauschangebot', 'Swap offer', 'Offre d’échange', 'Oferta de cambio'],
    text: [
      'Nimm ein Geschenk vom Tisch und biete es zum Tausch an. Wer schon ein Geschenk hat und zuerst „Ich“ ruft, tauscht mit dir.',
      'Take a gift from the table and offer it for a swap. The first person with a gift to shout “Me!” swaps with you.',
      'Prends un cadeau sur la table et propose-le à l’échange. La première personne ayant déjà un cadeau qui crie « Moi ! » échange avec toi.',
      'Coge un regalo de la mesa y ofrécelo para cambiar. La primera persona con regalo que grite «¡Yo!» lo cambia contigo.',
    ],
    others: 1,
  },
  {
    title: ['Fremdtausch', 'Swap the others', 'Échange forcé', 'Cambio ajeno'],
    text: [
      'Nimm ein Geschenk vom Tisch. Danach bestimmst du zwei andere, die ihre Geschenke tauschen.',
      'Take a gift from the table. Then choose two other people who have to swap their gifts.',
      'Prends un cadeau sur la table. Désigne ensuite deux autres personnes qui échangent leurs cadeaux.',
      'Coge un regalo de la mesa. Después elige a otras dos personas para que se cambien los regalos.',
    ],
    others: 2,
  },
  {
    title: ['Karussell', 'Carousel', 'Carrousel', 'Carrusel'],
    text: [
      'Nimm ein Geschenk vom Tisch. Danach geben alle mit Geschenk ihres nach links weiter, an die nächste Person, die auch eins hat.',
      'Take a gift from the table. Then everyone with a gift passes it to the left, to the next person who also has one.',
      'Prends un cadeau sur la table. Ensuite, toutes les personnes qui ont un cadeau le passent vers la gauche, à la prochaine personne qui en a un aussi.',
      'Coge un regalo de la mesa. Después, todas las personas con regalo lo pasan hacia la izquierda, a la siguiente que también tenga uno.',
    ],
    others: 2,
  },
]

export function cardFor(seed: number, turn: number): Card {
  const fresh = () => shuffle(mulberry32(seed), KARTEN)
  let deck = fresh()
  for (let i = 0; ; i++) {
    if (!deck.some((c) => c.others <= i)) deck = fresh()
    const card = deck.find((c) => c.others <= i)!
    if (i === turn) return card
    deck = deck.filter((c) => c !== card)
  }
}
