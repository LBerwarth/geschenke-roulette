import { t } from '../i18n'

export const regelEins = () =>
  t(
    'Nach der ersten Runde hat jede Person immer genau ein Geschenk.',
    'After the first round, everyone always has exactly one gift.',
    'Après le premier tour, chaque personne a toujours exactement un cadeau.',
    'Después de la primera ronda, cada persona tiene siempre exactamente un regalo.',
  )
export const regelKlauen = () =>
  t(
    'Klauen: Du nimmst dir ein Geschenk und gibst der Person dafür deins. Mach mit dem dicken Stift einen Strich direkt aufs Papier des geklauten Geschenks.',
    'Stealing: You take someone’s gift and give them yours in return. Use the thick pen to draw a line right on the wrapping paper of the stolen gift.',
    'Voler : tu prends le cadeau de quelqu’un et tu lui donnes le tien en échange. Avec le gros feutre, fais un trait directement sur le papier du cadeau volé.',
    'Robar: coges el regalo de alguien y le das el tuyo a cambio. Con el rotulador grueso, haz una raya directamente en el papel del regalo robado.',
  )
export const regelTauschen = () =>
  t(
    'Tauschen: Zwei Personen wechseln ihre Geschenke, ohne Strich.',
    'Swapping: Two people exchange their gifts, no line needed.',
    'Échanger : deux personnes échangent leurs cadeaux, sans trait.',
    'Intercambiar: dos personas se cambian los regalos, sin raya.',
  )
export const regelGesperrt = (limit: number) =>
  t(
    `Die Striche zählen, wie oft ein Geschenk geklaut wurde. Bei ${limit} Strichen ist es gesperrt: Klauen geht nicht mehr, Tauschen und Weitergeben schon.`,
    `The lines count how often a gift has been stolen. At ${limit} lines it is locked: no more stealing, but swapping and passing on still work.`,
    `Les traits comptent combien de fois un cadeau a été volé. À ${limit} traits, il est bloqué : on ne peut plus le voler, mais on peut encore l’échanger ou le faire passer.`,
    `Las rayas cuentan cuántas veces se ha robado un regalo. Con ${limit} rayas queda bloqueado: ya no se puede robar, pero sí intercambiar y pasar.`,
  )
