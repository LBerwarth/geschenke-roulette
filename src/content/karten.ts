import { mulberry32, shuffle } from '../game/rng'

// ENTWURF – von Lena prüfen
// others = so viele andere müssen schon ein Geschenk haben, damit die Karte geht
// Jede Karte nimmt genau ein Geschenk vom Tisch, danach hat jeder bisherige Spieler genau eins
export type Card = { title: string; text: string; others: number }

export const KARTEN: Card[] = [
  { title: 'Greif zu!', text: 'Nimm dir ein Geschenk vom Tisch.', others: 0 },
  { title: 'Das Größte', text: 'Nimm das größte Geschenk, das noch auf dem Tisch liegt.', others: 0 },
  { title: 'Das Kleinste', text: 'Nimm das kleinste Geschenk, das noch auf dem Tisch liegt.', others: 0 },
  { title: 'Blind gegriffen', text: 'Augen zu, einmal um dich selbst drehen, dann greif ein Geschenk vom Tisch.', others: 0 },
  { title: 'Dein Nachbar wählt', text: 'Die Person links von dir sucht ein Geschenk vom Tisch für dich aus.', others: 0 },
  { title: 'Schütteltest', text: 'Schüttle zwei Geschenke vom Tisch und behalte eins davon.', others: 0 },
  {
    title: 'Die Runde entscheidet',
    text: 'Alle zeigen auf ein Geschenk auf dem Tisch. Du bekommst das mit den meisten Fingern.',
    others: 0,
  },
  { title: 'Schönstes Papier', text: 'Nimm das Geschenk mit dem schönsten Papier vom Tisch.', others: 0 },
  { title: 'Das Schwerste', text: 'Heb zwei Geschenke vom Tisch an und nimm das schwerere.', others: 0 },
  {
    title: 'Klau-Zeit!',
    text: 'Klau jemandem das Geschenk und mach einen Strich auf sein Papier. Die Person nimmt sich dafür ein neues vom Tisch.',
    others: 1,
  },
  {
    title: 'Freie Wahl',
    text: 'Nimm ein Geschenk vom Tisch. Oder klau eins und mach einen Strich auf sein Papier, dann nimmt sich die bestohlene Person ein neues vom Tisch.',
    others: 1,
  },
  {
    title: 'Klau oder Tisch?',
    text: 'Die Runde stimmt ab: Nimmst du eins vom Tisch oder klaust du? Beim Klauen kommt ein Strich auf das Papier und die bestohlene Person nimmt sich ein neues vom Tisch.',
    others: 1,
  },
  {
    title: 'Tauschhandel',
    text: 'Nimm ein Geschenk vom Tisch. Danach darfst du es mit einer Person deiner Wahl tauschen. Sie darf nicht ablehnen.',
    others: 1,
  },
  {
    title: 'Tauschangebot',
    text: 'Nimm ein Geschenk vom Tisch und biete es zum Tausch an. Wer schon ein Geschenk hat und zuerst „Ich“ ruft, tauscht mit dir.',
    others: 1,
  },
  {
    title: 'Fremdtausch',
    text: 'Nimm ein Geschenk vom Tisch. Danach bestimmst du zwei andere, die ihre Geschenke tauschen.',
    others: 2,
  },
  {
    title: 'Karussell',
    text: 'Nimm ein Geschenk vom Tisch. Danach geben alle mit Geschenk ihres nach links weiter, an die nächste Person, die auch eins hat.',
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
