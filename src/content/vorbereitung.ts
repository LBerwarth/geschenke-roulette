import type { Text } from '../i18n'
import type { TaskId } from './tasks'

// ENTWURF – von Lena prüfen
// tasks leer = wird immer gebraucht
export const MATERIAL: { text: Text; tasks: TaskId[] }[] = [
  {
    text: ['Ein verpacktes Geschenk pro Person', 'One wrapped gift per person', 'Un cadeau emballé par personne', 'Un regalo envuelto por persona'],
    tasks: [],
  },
  {
    text: [
      'Dicker Stift: ein Strich aufs Geschenkpapier pro Klau',
      'Thick pen: one line on the wrapping paper per steal',
      'Gros feutre : un trait sur le papier cadeau par vol',
      'Rotulador grueso: una raya en el papel por cada robo',
    ],
    tasks: [],
  },
  { text: ['Küchenwaage', 'Kitchen scales', 'Balance de cuisine', 'Báscula de cocina'], tasks: ['gewicht'] },
  {
    text: ['Ca. 30 Plätzchen oder Nüsse', 'About 30 cookies or nuts', 'Environ 30 biscuits ou noix', 'Unas 30 galletas o nueces'],
    tasks: ['stapeln'],
  },
  {
    text: ['Geschenkband, 2 Stücke à ca. 1 m', 'Gift ribbon, 2 pieces of about 1 m', 'Ruban cadeau, 2 morceaux d’environ 1 m', 'Cinta de regalo, 2 trozos de 1 m aprox.'],
    tasks: ['schleife'],
  },
  {
    text: [
      'Zeitungspapier, Schere, Klebeband und 2 gleich große Bücher',
      'Newspaper, scissors, sticky tape and 2 books of the same size',
      'Papier journal, ciseaux, ruban adhésif et 2 livres de même taille',
      'Papel de periódico, tijeras, cinta adhesiva y 2 libros del mismo tamaño',
    ],
    tasks: ['einpacken'],
  },
  { text: ['Eine Mandarine', 'A tangerine', 'Une mandarine', 'Una mandarina'], tasks: ['reaktion', 'loeffel'] },
  {
    text: [
      'Ein Esslöffel und freie Bahn bis zur Tür',
      'A tablespoon and a clear path to the door',
      'Une cuillère à soupe et la voie libre jusqu’à la porte',
      'Una cuchara sopera y el camino libre hasta la puerta',
    ],
    tasks: ['loeffel'],
  },
]
