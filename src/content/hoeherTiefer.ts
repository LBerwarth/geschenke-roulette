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

type Row = [label: Text, value: number]

// Quelle: Wikidata, einzelne Werte nach en.wikipedia.org korrigiert, abgerufen 24.12.2026
const BERGE: Row[] = [
  [['Mount Everest', 'Mount Everest', 'Everest', 'Everest'], 8849],
  [['K2', 'K2', 'K2', 'K2'], 8611],
  [['Aconcagua', 'Aconcagua', 'Aconcagua', 'Aconcagua'], 6967],
  [['Denali', 'Denali', 'Denali', 'Denali'], 6190],
  [['Kilimandscharo', 'Kilimanjaro', 'Kilimandjaro', 'Kilimanjaro'], 5895],
  [['Elbrus', 'Elbrus', 'Elbrouz', 'Elbrús'], 5642],
  [['Popocatépetl', 'Popocatépetl', 'Popocatépetl', 'Popocatépetl'], 5393],
  [['Ararat', 'Ararat', 'Ararat', 'Ararat'], 5137],
  [['Mont Blanc', 'Mont Blanc', 'Mont Blanc', 'Mont Blanc'], 4806],
  [['Matterhorn', 'Matterhorn', 'Cervin', 'Cervino'], 4478],
  [['Großglockner', 'Grossglockner', 'Grossglockner', 'Grossglockner'], 3798],
  [['Fuji', 'Mount Fuji', 'Mont Fuji', 'Monte Fuji'], 3776],
  [['Teide', 'Teide', 'Teide', 'Teide'], 3715],
  [['Ätna', 'Mount Etna', 'Etna', 'Etna'], 3403],
  [['Zugspitze', 'Zugspitze', 'Zugspitze', 'Zugspitze'], 2962],
  [['Olymp', 'Mount Olympus', 'Mont Olympe', 'Monte Olimpo'], 2918],
  [['Ben Nevis', 'Ben Nevis', 'Ben Nevis', 'Ben Nevis'], 1345],
  [['Vesuv', 'Mount Vesuvius', 'Vésuve', 'Vesubio'], 1281],
  [['Tafelberg', 'Table Mountain', 'Montagne de la Table', 'Montaña de la Mesa'], 1085],
  [['Uluru', 'Uluru', 'Uluru', 'Uluru'], 863],
]

// Höhe bis zur Spitze in Metern
const BAUWERKE: Row[] = [
  [['Burj Khalifa', 'Burj Khalifa', 'Burj Khalifa', 'Burj Khalifa'], 828],
  [['Tokyo Skytree', 'Tokyo Skytree', 'Tokyo Skytree', 'Tokyo Skytree'], 634],
  [['CN Tower', 'CN Tower', 'Tour CN', 'Torre CN'], 553],
  [['Taipei 101', 'Taipei 101', 'Taipei 101', 'Taipei 101'], 508],
  [['Petronas Towers', 'Petronas Towers', 'Tours Petronas', 'Torres Petronas'], 452],
  [['Empire State Building', 'Empire State Building', 'Empire State Building', 'Empire State Building'], 443],
  [['Berliner Fernsehturm', 'Berlin TV Tower', 'Tour de télévision de Berlin', 'Torre de televisión de Berlín'], 368],
  [['Eiffelturm', 'Eiffel Tower', 'Tour Eiffel', 'Torre Eiffel'], 330],
  [['Chrysler Building', 'Chrysler Building', 'Chrysler Building', 'Edificio Chrysler'], 319],
  [['The Shard', 'The Shard', 'The Shard', 'The Shard'], 310],
  [['Sagrada Família', 'Sagrada Família', 'Sagrada Família', 'Sagrada Família'], 172],
  [['Ulmer Münster', 'Ulm Minster', 'Cathédrale d’Ulm', 'Catedral de Ulm'], 162],
  [['Kölner Dom', 'Cologne Cathedral', 'Cathédrale de Cologne', 'Catedral de Colonia'], 157],
  [['Cheops-Pyramide', 'Great Pyramid of Giza', 'Pyramide de Khéops', 'Gran Pirámide de Guiza'], 139],
  [['London Eye', 'London Eye', 'London Eye', 'London Eye'], 135],
  [['Atomium', 'Atomium', 'Atomium', 'Atomium'], 102],
  [['Big Ben', 'Big Ben', 'Big Ben', 'Big Ben'], 96],
  [['Schiefer Turm von Pisa', 'Leaning Tower of Pisa', 'Tour de Pise', 'Torre de Pisa'], 57],
  [['Kolosseum', 'Colosseum', 'Colisée', 'Coliseo'], 48],
  [['Brandenburger Tor', 'Brandenburg Gate', 'Porte de Brandebourg', 'Puerta de Brandeburgo'], 26],
]

const LAENDER: Row[] = [
  [['Russland', 'Russia', 'Russie', 'Rusia'], 17098246],
  [['Kanada', 'Canada', 'Canada', 'Canadá'], 9984670],
  [['China', 'China', 'Chine', 'China'], 9562910],
  [['Brasilien', 'Brazil', 'Brésil', 'Brasil'], 8509361],
  [['Australien', 'Australia', 'Australie', 'Australia'], 7688287],
  [['Indien', 'India', 'Inde', 'India'], 3287593],
  [['Argentinien', 'Argentina', 'Argentine', 'Argentina'], 2780085],
  [['Mexiko', 'Mexico', 'Mexique', 'México'], 1960647],
  [['Ägypten', 'Egypt', 'Égypte', 'Egipto'], 1010408],
  [['Frankreich mit Überseegebieten', 'France incl. overseas', 'France avec l’outre-mer', 'Francia con ultramar'], 643801],
  [['Spanien', 'Spain', 'Espagne', 'España'], 505990],
  [['Schweden', 'Sweden', 'Suède', 'Suecia'], 447425],
  [['Japan', 'Japan', 'Japon', 'Japón'], 377974],
  [['Deutschland', 'Germany', 'Allemagne', 'Alemania'], 357588],
  [['Italien', 'Italy', 'Italie', 'Italia'], 302068],
  [['Großbritannien und Nordirland', 'United Kingdom', 'Royaume-Uni', 'Reino Unido'], 242495],
  [['Griechenland', 'Greece', 'Grèce', 'Grecia'], 131957],
  [['Island', 'Iceland', 'Islande', 'Islandia'], 103004],
  [['Portugal', 'Portugal', 'Portugal', 'Portugal'], 92225],
  [['Österreich', 'Austria', 'Autriche', 'Austria'], 83879],
  [['Schweiz', 'Switzerland', 'Suisse', 'Suiza'], 41291],
  [['Niederlande', 'Netherlands', 'Pays-Bas', 'Países Bajos'], 37378],
]

// Jahr der ersten Aufnahme oder Veröffentlichung
const LIEDER: Row[] = [
  [['White Christmas', 'White Christmas', 'White Christmas', 'White Christmas'], 1942],
  [['Let It Snow! Let It Snow! Let It Snow!', 'Let It Snow! Let It Snow! Let It Snow!', 'Let It Snow! Let It Snow! Let It Snow!', 'Let It Snow! Let It Snow! Let It Snow!'], 1945],
  [['Blue Christmas', 'Blue Christmas', 'Blue Christmas', 'Blue Christmas'], 1948],
  [['Rudolph, the Red-Nosed Reindeer', 'Rudolph, the Red-Nosed Reindeer', 'Rudolph, the Red-Nosed Reindeer', 'Rudolph, the Red-Nosed Reindeer'], 1949],
  [['Santa Baby', 'Santa Baby', 'Santa Baby', 'Santa Baby'], 1953],
  [['Jingle Bell Rock', 'Jingle Bell Rock', 'Jingle Bell Rock', 'Jingle Bell Rock'], 1957],
  [['Rockin’ Around the Christmas Tree', 'Rockin’ Around the Christmas Tree', 'Rockin’ Around the Christmas Tree', 'Rockin’ Around the Christmas Tree'], 1958],
  [['Little Saint Nick', 'Little Saint Nick', 'Little Saint Nick', 'Little Saint Nick'], 1963],
  [['Christmas (Baby Please Come Home)', 'Christmas (Baby Please Come Home)', 'Christmas (Baby Please Come Home)', 'Christmas (Baby Please Come Home)'], 1963],
  [['Feliz Navidad', 'Feliz Navidad', 'Feliz Navidad', 'Feliz Navidad'], 1970],
  [['Happy Xmas (War Is Over)', 'Happy Xmas (War Is Over)', 'Happy Xmas (War Is Over)', 'Happy Xmas (War Is Over)'], 1971],
  [['Merry Xmas Everybody', 'Merry Xmas Everybody', 'Merry Xmas Everybody', 'Merry Xmas Everybody'], 1973],
  [['Step into Christmas', 'Step into Christmas', 'Step into Christmas', 'Step into Christmas'], 1973],
  [['Wonderful Christmastime', 'Wonderful Christmastime', 'Wonderful Christmastime', 'Wonderful Christmastime'], 1979],
  [['Last Christmas', 'Last Christmas', 'Last Christmas', 'Last Christmas'], 1984],
  [['Do They Know It’s Christmas?', 'Do They Know It’s Christmas?', 'Do They Know It’s Christmas?', 'Do They Know It’s Christmas?'], 1984],
  [['Fairytale of New York', 'Fairytale of New York', 'Fairytale of New York', 'Fairytale of New York'], 1987],
  [['All I Want for Christmas Is You', 'All I Want for Christmas Is You', 'All I Want for Christmas Is You', 'All I Want for Christmas Is You'], 1994],
  [['Underneath the Tree', 'Underneath the Tree', 'Underneath the Tree', 'Underneath the Tree'], 2013],
  [['Santa Tell Me', 'Santa Tell Me', 'Santa Tell Me', 'Santa Tell Me'], 2014],
]

const all = (s: string): Text => [s, s, s, s]
const number = (n: number): Text => [
  n.toLocaleString('de-DE'),
  n.toLocaleString('en-GB'),
  n.toLocaleString('fr-FR'),
  n.toLocaleString('es-ES'),
]
const withUnit = (rows: Row[], unit: string): HtItem[] =>
  rows.map(([label, value]) => {
    const [de, en, fr, es] = number(value)
    return { label, value, display: [`${de} ${unit}`, `${en} ${unit}`, `${fr} ${unit}`, `${es} ${unit}`] }
  })

export const HT_SOURCE: Text = [
  'Quelle: Wikipedia und Wikidata',
  'Source: Wikipedia and Wikidata',
  'Source : Wikipédia et Wikidata',
  'Fuente: Wikipedia y Wikidata',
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
    items: STAEDTE.map(([label, n]) => ({ label, value: n, display: number(n) })),
  },
  {
    name: ['Berge: Höhe', 'Mountains: height', 'Montagnes : altitude', 'Montañas: altura'],
    items: withUnit(BERGE, 'm'),
  },
  {
    name: ['Bauwerke: Höhe', 'Landmarks: height', 'Monuments : hauteur', 'Monumentos: altura'],
    items: withUnit(BAUWERKE, 'm'),
  },
  {
    name: ['Länder: Fläche', 'Countries: area', 'Pays : superficie', 'Países: superficie'],
    items: withUnit(LAENDER, 'km²'),
  },
  {
    name: ['Weihnachtslieder: Jahr', 'Christmas songs: year', 'Chansons de Noël : année', 'Canciones navideñas: año'],
    items: LIEDER.map(([label, year]) => ({ label, value: year, display: all(String(year)) })),
  },
]
