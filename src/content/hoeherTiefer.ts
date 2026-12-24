import type { Text } from '../i18n'

export type HtItem = { label: Text; value: number; display: Text }
export type HtDeck = { name: Text; items: HtItem[] }

// Quelle: en.wikipedia.org, List of highest-grossing Christmas films (weltweit, nicht inflationsbereinigt), abgerufen 13.11.2026
const FILME: [title: Text, year: number, millionUsd: number][] = [
  [['Der Grinch', 'The Grinch', 'Le Grinch (animation)', 'El Grinch (animación)'], 2018, 553],
  [['Kevin – Allein zu Haus', 'Home Alone', 'Maman, j’ai raté l’avion !', 'Solo en casa'], 1990, 477],
  [['Kevin – Allein in New York', 'Home Alone 2: Lost in New York', 'Maman, j’ai encore raté l’avion !', 'Solo en casa 2: Perdido en Nueva York'], 1992, 359],
  [['Der Grinch (Realfilm)', 'How the Grinch Stole Christmas', 'Le Grinch (avec Jim Carrey)', 'El Grinch (con Jim Carrey)'], 2000, 350],
  [['Disneys Eine Weihnachtsgeschichte', 'Disney’s A Christmas Carol', 'Le Drôle de Noël de Scrooge', 'Cuento de Navidad de Disney'], 2009, 325],
  [['Der Polarexpress', 'The Polar Express', 'Le Pôle express', 'Polar Express'], 2004, 315],
  [['Batmans Rückkehr', 'Batman Returns', 'Batman : Le Défi', 'Batman vuelve'], 1992, 267],
  [['Tatsächlich… Liebe', 'Love Actually', 'Love Actually', 'Love Actually'], 2003, 245],
  [['Stirb langsam 2', 'Die Hard 2', '58 minutes pour vivre', 'La jungla 2: Alerta roja'], 1990, 240],
  [['Buddy – Der Weihnachtself', 'Elf', 'Elfe', 'Elf'], 2003, 225],
  [['Liebe braucht keine Ferien', 'The Holiday', 'The Holiday', 'The Holiday'], 2006, 206],
  [['Santa Clause – Eine schöne Bescherung', 'The Santa Clause', 'Super Noël', '¡Vaya Santa Claus!'], 1994, 191],
  [['Red One – Alarmstufe Weihnachten', 'Red One', 'Red One', 'Red One'], 2024, 185],
  [['Während du schliefst', 'While You Were Sleeping', 'L’Amour à tout prix', 'Mientras dormías'], 1995, 182],
  [['Daddy’s Home 2', 'Daddy’s Home 2', 'Very Bad Dads 2', 'Dos padres por desigual'], 2017, 181],
  [['Der Nussknacker und die vier Reiche', 'The Nutcracker and the Four Realms', 'Casse-Noisette et les Quatre Royaumes', 'El cascanueces y los cuatro reinos'], 2018, 174],
  [['Santa Clause 2', 'The Santa Clause 2', 'Hyper Noël', 'Santa Clause 2'], 2002, 173],
  [['Mein Schatz, unsere Familie und ich', 'Four Christmases', 'Tout... sauf en famille', 'Como en casa en ningún sitio'], 2008, 164],
  [['Gremlins', 'Gremlins', 'Gremlins', 'Gremlins'], 1984, 154],
  [['Arthur Weihnachtsmann', 'Arthur Christmas', 'Mission : Noël', 'Arthur Christmas: Operación regalo'], 2011, 147],
]

// Quelle: en.wikipedia.org, List of cities in Germany by population (Destatis, Stand 31.12.2021), abgerufen 13.11.2026
const STAEDTE: [city: Text, population: number][] = [
  [['Berlin', 'Berlin', 'Berlin', 'Berlín'], 3677472],
  [['Hamburg', 'Hamburg', 'Hambourg', 'Hamburgo'], 1906411],
  [['München', 'Munich', 'Munich', 'Múnich'], 1487708],
  [['Köln', 'Cologne', 'Cologne', 'Colonia'], 1073096],
  [['Frankfurt am Main', 'Frankfurt', 'Francfort', 'Fráncfort'], 759224],
  [['Stuttgart', 'Stuttgart', 'Stuttgart', 'Stuttgart'], 626275],
  [['Düsseldorf', 'Düsseldorf', 'Düsseldorf', 'Düsseldorf'], 619477],
  [['Leipzig', 'Leipzig', 'Leipzig', 'Leipzig'], 601866],
  [['Dortmund', 'Dortmund', 'Dortmund', 'Dortmund'], 586852],
  [['Essen', 'Essen', 'Essen', 'Essen'], 579432],
  [['Bremen', 'Bremen', 'Brême', 'Bremen'], 563290],
  [['Dresden', 'Dresden', 'Dresde', 'Dresde'], 555351],
  [['Hannover', 'Hanover', 'Hanovre', 'Hannover'], 535932],
  [['Nürnberg', 'Nuremberg', 'Nuremberg', 'Núremberg'], 510632],
  [['Duisburg', 'Duisburg', 'Duisbourg', 'Duisburgo'], 495152],
  [['Bochum', 'Bochum', 'Bochum', 'Bochum'], 363441],
  [['Wuppertal', 'Wuppertal', 'Wuppertal', 'Wuppertal'], 354572],
  [['Bielefeld', 'Bielefeld', 'Bielefeld', 'Bielefeld'], 334002],
  [['Bonn', 'Bonn', 'Bonn', 'Bonn'], 331885],
  [['Münster', 'Münster', 'Münster', 'Münster'], 317713],
]

const all = (s: string): Text => [s, s, s, s]
const population = (n: number): Text => [
  n.toLocaleString('de-DE'),
  n.toLocaleString('en-GB'),
  n.toLocaleString('fr-FR'),
  n.toLocaleString('es-ES'),
]

export const HT_SOURCE: Text = [
  'Quelle: Wikipedia (EN), Stand siehe Fragenset',
  'Source: Wikipedia (EN), date as given in the question set',
  'Source : Wikipédia (EN), date indiquée dans la série',
  'Fuente: Wikipedia (EN), fecha indicada en la serie',
]

export const HT_DECKS: HtDeck[] = [
  {
    name: [
      'Weihnachtsfilme: Einspielergebnis',
      'Christmas films: box office',
      'Films de Noël : recettes',
      'Películas navideñas: recaudación',
    ],
    items: FILME.map(([[de, en, fr, es], year, m]) => ({
      label: [`${de} (${year})`, `${en} (${year})`, `${fr} (${year})`, `${es} (${year})`],
      value: m,
      display: [`${m} Mio. $`, `$${m} million`, `${m} millions $`, `${m} millones $`],
    })),
  },
  {
    name: [
      'Weihnachtsfilme: Erscheinungsjahr',
      'Christmas films: release year',
      'Films de Noël : année de sortie',
      'Películas navideñas: año de estreno',
    ],
    items: FILME.map(([label, year]) => ({ label, value: year, display: all(String(year)) })),
  },
  {
    name: [
      'Großstädte: Einwohner (31.12.2021)',
      'German cities: population (31 Dec 2021)',
      'Villes allemandes : habitants (31/12/2021)',
      'Ciudades alemanas: habitantes (31/12/2021)',
    ],
    items: STAEDTE.map(([label, n]) => ({ label, value: n, display: population(n) })),
  },
]
