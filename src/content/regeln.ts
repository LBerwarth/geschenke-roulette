export const REGEL_EINS = 'Nach der ersten Runde hat jede Person immer genau ein Geschenk.'
export const REGEL_KLAUEN =
  'Klauen: Du nimmst dir ein Geschenk und gibst der Person dafür deins. Mach mit dem dicken Stift einen Strich direkt aufs Papier des geklauten Geschenks.'
export const REGEL_TAUSCHEN = 'Tauschen: Zwei Personen wechseln ihre Geschenke, ohne Strich.'
export const regelGesperrt = (limit: number) =>
  `Die Striche zählen, wie oft ein Geschenk geklaut wurde. Bei ${limit} Strichen ist es gesperrt: Klauen geht nicht mehr, Tauschen und Weitergeben schon.`
