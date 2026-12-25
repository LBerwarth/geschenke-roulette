import type { Lang } from '../i18n'

// ENTWURF – von Lena prüfen
// Begriff: drei verbotene Wörter; etwa je ein Drittel leicht, mittel und schwer
export const TABU: Record<Lang, string> = {
  de: `
Schneemann: Schnee, Karotte, Winter
Weihnachtsbaum: Tanne, Kugeln, schmücken
Nikolaus: Stiefel, Bart, sechster
Rentier: Schlitten, Rudolph, Geweih
Plätzchen: backen, Teig, ausstechen
Kerze: Flamme, Wachs, anzünden
Adventskalender: Türchen, Dezember, Schokolade
Glühwein: heiß, Weihnachtsmarkt, Tasse
Silvester: Feuerwerk, Neujahr, Mitternacht
Krippe: Jesus, Stall, Maria
Pizza: Italien, Käse, Teig
Zahnbürste: Zähne, putzen, Zahnpasta
Regenschirm: nass, Wetter, aufspannen
Flugzeug: fliegen, Pilot, Flughafen
Kino: Film, Popcorn, Leinwand
Geburtstag: Kuchen, Kerzen, Alter
Fußball: Tor, Ball, Mannschaft
Feuerwehr: löschen, Brand, rot
Strand: Sand, Meer, Urlaub
Pinguin: Vogel, Eis, Antarktis
Giraffe: Hals, lang, Afrika
Biene: Honig, stechen, summen
Banane: gelb, Affe, krumm
Schokolade: süß, Kakao, Tafel
Popcorn: Kino, Mais, süß
Gitarre: Saiten, Musik, spielen
Koffer: Urlaub, packen, Reise
Achterbahn: Freizeitpark, Looping, schnell
Regenbogen: Farben, Regen, Sonne
Zahnarzt: Zähne, bohren, Praxis
Wunschzettel: schreiben, Christkind, Geschenke
Nussknacker: Nüsse, Holz, Ballett
Geschenkpapier: einpacken, Schleife, bunt
Lichterkette: Lampen, Strom, Baum
Bratapfel: Ofen, Zimt, Obst
Schlittschuh: Eis, Kufen, laufen
Weihnachtsmarkt: Buden, Glühwein, Stadt
Führerschein: Auto, Prüfung, fahren
Passwort: geheim, Login, merken
Fernbedienung: Fernseher, umschalten, Knöpfe
Podcast: hören, Folge, reden
Karaoke: singen, Mikrofon, Text
Selfie: Foto, Handy, selbst
WLAN: Internet, Router, kabellos
Stau: Autobahn, Autos, warten
Hochzeit: Braut, Ring, heiraten
Vulkan: Lava, Berg, Ausbruch
Dinosaurier: ausgestorben, groß, Urzeit
Känguru: Australien, Beutel, hüpfen
Reisepass: Ausweis, Grenze, Urlaub
Zahnspange: Zähne, Kieferorthopäde, gerade
Staubsauger: Dreck, putzen, Boden
Bibliothek: Bücher, ausleihen, leise
Kopfhörer: Musik, Ohren, hören
Briefkasten: Post, Brief, gelb
Gewitter: Blitz, Donner, Regen
Trampolin: springen, hüpfen, Garten
Emoji: Smiley, Handy, Nachricht
Wecker: aufstehen, klingeln, morgens
Muskelkater: Sport, wehtun, Training
Flohmarkt: gebraucht, verkaufen, Stand
Sonnenbrand: Haut, rot, Creme
Ohrwurm: Lied, Kopf, Melodie
Babysitter: Kinder, aufpassen, Eltern
Winterschlaf: Bär, Igel, kalt
Vorfreude: warten, bald, Weihnachten
Heimweh: Zuhause, vermissen, weg
Zufall: Glück, Schicksal, geplant
Schadenfreude: lachen, Pech, andere
Gerücht: erzählen, wahr, Tratsch
Kompromiss: Streit, einigen, Mitte
Lampenfieber: Bühne, nervös, Auftritt
Ausrede: Lüge, Grund, zu spät
Schwerkraft: fallen, Erde, Newton
Inflation: Preise, Geld, teuer
Demokratie: wählen, Volk, Politik
Gewissen: schlecht, gut, Schuld
Nostalgie: früher, erinnern, Vergangenheit
Aberglaube: Glück, schwarze Katze, dreizehn
Ironie: ernst, Gegenteil, meinen
Echo: Berge, rufen, zurück
Schatten: Sonne, dunkel, Licht
Jetlag: Flugzeug, müde, Zeitzone
Klimawandel: Erde, warm, CO2
Künstliche Intelligenz: Computer, Roboter, ChatGPT
Déjà-vu: schon, erlebt, Gefühl
Placebo: Medikament, Wirkung, Tablette
Steuererklärung: Finanzamt, Geld, Formular
Trinkgeld: Restaurant, Kellner, bezahlen
Erbschaft: Tod, Testament, Familie
Quarantäne: krank, Corona, isoliert
Sprichwort: Satz, Weisheit, sagen
Geheimnis: verraten, wissen, flüstern
Alibi: Polizei, Tatzeit, Verdacht
Evolution: Darwin, Affe, Entwicklung
Tradition: jedes Jahr, Brauch, Familie
Eifersucht: Liebe, Beziehung, neidisch
Geduld: warten, ruhig, Zeit
Pubertät: Teenager, Pickel, Stimme
Fata Morgana: Wüste, Wasser, sehen
Traktor: fahren, Bauer, Feld
Melken: Kuh, Euter, Milch
Vogelscheuche: Feld, Vögel, Stroh
Misthaufen: stinken, Kuh, Hof
Mähdrescher: Getreide, Ernte, Maschine
Hühnerstall: Eier, Hahn, Federn
Gewächshaus: Glas, Tomaten, warm
Heuballen: Gras, rund, trocken
Schäfer: Herde, Hund, Wolle
Kompost: Abfall, Garten, Erde
Dünger: Pflanzen, wachsen, streuen
Fruchtfolge: Acker, Jahr, abwechseln
Hofladen: kaufen, Bauer, frisch
Imker: Honig, Biene, Schutzanzug
Bodenverdichtung: schwer, Traktor, Erde
Spätzle: Nudeln, Käse, Schwaben
Maultasche: Schwaben, Füllung, Brühe
Kehrwoche: putzen, Treppe, Schwaben
Häuslebauer: Schwaben, Haus, sparen
Bächle: Freiburg, Wasser, heiraten
Schwarzwald: Freiburg, Kuckucksuhr, Kirschtorte
Kölner Dom: Kirche, Rhein, Türme
Karneval: Köln, Kostüm, Rosenmontag
Kölsch: Bier, Köln, Glas
Krampfader: Bein, Vene, blau
Kompressionsstrumpf: Bein, eng, anziehen
Venenklappe: Blut, Bein, zurück
Beatmungsgerät: Luft, Lunge, Schlauch
Intensivstation: Krankenhaus, schwer, Pflege
Infusion: Nadel, Tropf, Arm
Nachtdienst: schlafen, Arbeit, dunkel
Kloster: Nonne, Mönch, beten
Zürich: Schweiz, See, Banken
Toulouse: Frankreich, Airbus, rosa
Hebamme: Geburt, Baby, schwanger
Luftkissenboot: Wasser, schweben, Gebläse
Hirte: Schafe, Herde, Engel
Heilige Drei Könige: Caspar, Stern, Kamel
Weihrauch: Kirche, riechen, Myrrhe
Bethlehem: Jesus, geboren, Stall
Mitternachtsmesse: Kirche, Heiligabend, spät
Krippenspiel: Kinder, Maria, Theater
Sternsinger: Kreide, Könige, Haustür
Adventskranz: Kerzen, vier, Tanne
Erzengel: Gabriel, Flügel, Himmel
Orgel: Kirche, Pfeifen, spielen
Predigt: Pfarrer, Kirche, reden
Bibel: Buch, Gott, lesen
Taufe: Wasser, Baby, Pate
Herberge: Josef, schlafen, Zimmer`,
  en: `
Snowman: snow, carrot, winter
Christmas tree: fir, baubles, decorate
Santa Claus: red, beard, presents
Reindeer: sleigh, Rudolph, antlers
Cookie: bake, dough, chocolate
Candle: flame, wax, light
Advent calendar: doors, December, chocolate
Hot chocolate: cocoa, mug, drink
New Year’s Eve: fireworks, midnight, countdown
Nativity: Jesus, stable, Mary
Pizza: Italy, cheese, dough
Toothbrush: teeth, clean, paste
Umbrella: rain, wet, open
Aeroplane: fly, pilot, airport
Cinema: film, popcorn, screen
Birthday: cake, candles, age
Football: goal, ball, team
Firefighter: fire, hose, red
Beach: sand, sea, holiday
Penguin: bird, ice, Antarctica
Giraffe: neck, long, Africa
Bee: honey, sting, buzz
Banana: yellow, monkey, fruit
Chocolate: sweet, cocoa, bar
Popcorn: cinema, corn, snack
Guitar: strings, music, play
Suitcase: holiday, pack, travel
Roller coaster: theme park, loop, fast
Rainbow: colours, rain, sun
Dentist: teeth, drill, mouth
Wish list: write, Santa, presents
Nutcracker: nuts, wood, ballet
Wrapping paper: gift, bow, tape
Fairy lights: bulbs, electricity, tree
Mistletoe: kiss, hang, plant
Ice skating: rink, blades, slide
Christmas market: stalls, mulled wine, town
Driving licence: car, test, drive
Password: secret, login, remember
Remote control: TV, channel, buttons
Podcast: listen, episode, talk
Karaoke: sing, microphone, lyrics
Selfie: photo, phone, yourself
Wi-Fi: internet, router, wireless
Traffic jam: cars, motorway, wait
Wedding: bride, ring, marry
Volcano: lava, mountain, erupt
Dinosaur: extinct, big, T-Rex
Kangaroo: Australia, pouch, jump
Passport: border, ID, travel
Braces: teeth, straight, metal
Vacuum cleaner: dust, floor, suck
Library: books, borrow, quiet
Headphones: music, ears, listen
Letterbox: post, mail, envelope
Thunderstorm: lightning, rain, loud
Trampoline: jump, bounce, garden
Emoji: smiley, phone, message
Alarm clock: wake up, ring, morning
Sore muscles: sport, hurt, training
Flea market: second-hand, sell, stall
Sunburn: skin, red, cream
Earworm: song, head, tune
Babysitter: children, look after, parents
Hibernation: bear, sleep, winter
Anticipation: wait, soon, excited
Homesickness: home, miss, away
Coincidence: chance, luck, planned
Karma: deserve, bad, come back
Rumour: tell, true, gossip
Compromise: argue, agree, middle
Stage fright: nervous, audience, perform
Excuse: lie, reason, late
Gravity: fall, Earth, Newton
Inflation: prices, money, expensive
Democracy: vote, people, politics
Conscience: guilty, right, wrong
Nostalgia: past, remember, old days
Superstition: luck, black cat, thirteen
Sarcasm: mean, opposite, joke
Echo: mountains, shout, back
Shadow: sun, dark, light
Jet lag: plane, tired, time zone
Climate change: Earth, warm, CO2
Artificial intelligence: computer, robot, ChatGPT
Déjà vu: before, feeling, again
Placebo: medicine, effect, pill
Tax return: money, form, government
Tip: restaurant, waiter, pay
Inheritance: death, will, family
Quarantine: ill, Covid, isolated
Proverb: saying, wisdom, sentence
Secret: tell, know, whisper
Alibi: police, crime, suspect
Evolution: Darwin, ape, develop
Tradition: every year, custom, family
Jealousy: love, relationship, envy
Patience: wait, calm, time
Puberty: teenager, spots, voice
Mirage: desert, water, see
Tractor: drive, farmer, field
Milking: cow, udder, bucket
Scarecrow: field, birds, straw
Manure: smell, cow, field
Combine harvester: grain, machine, crop
Henhouse: eggs, chicken, feathers
Greenhouse: glass, tomatoes, warm
Hay bale: grass, round, dry
Shepherd: flock, dog, sheep
Compost: waste, garden, soil
Fertiliser: plants, grow, spread
Crop rotation: field, year, change
Farm shop: buy, farmer, fresh
Beekeeper: honey, hive, suit
Irrigation: water, field, dry
Spätzle: noodles, cheese, German
Ravioli: pasta, filling, Italy
Housework: clean, chores, tidy
Dialect: language, accent, region
Stream: water, river, small
Black Forest: Germany, cake, cuckoo clock
Cathedral: church, tower, big
Carnival: costume, parade, party
Brewery: beer, make, hops
Varicose veins: leg, blood, blue
Compression stocking: leg, tight, put on
Artery: blood, heart, vein
Ventilator: air, lungs, tube
Intensive care: hospital, serious, nurse
Drip: needle, arm, bag
Night shift: sleep, work, dark
Monastery: nun, monk, pray
Zurich: Switzerland, lake, banks
Toulouse: France, Airbus, pink
Midwife: birth, baby, pregnant
Hovercraft: water, float, fan
Wise men: three, star, camel
Frankincense: church, smell, myrrh
Bethlehem: Jesus, born, stable
Midnight Mass: church, late, Christmas Eve
Nativity play: children, school, Mary
Advent wreath: candles, four, green
Archangel: Gabriel, wings, heaven
Organ: church, pipes, play
Sermon: priest, church, talk
Bible: book, God, read
Baptism: water, baby, godparent
Manger: baby, hay, Jesus
Carol singers: door, songs, Christmas
Miracle: Jesus, impossible, happen`,
  fr: `
Bonhomme de neige: carotte, hiver, froid
Sapin de Noël: arbre, boules, décorer
Père Noël: rouge, barbe, cadeaux
Renne: traîneau, Rudolph, bois
Biscuit: four, pâte, gâteau
Bougie: flamme, cire, allumer
Calendrier de l’Avent: portes, décembre, chocolat
Vin chaud: marché de Noël, tasse, épices
Réveillon: minuit, fête, soir
Crèche: Jésus, étable, Marie
Pizza: Italie, fromage, pâte
Brosse à dents: laver, dentifrice, bouche
Parapluie: mouillé, pleuvoir, ouvrir
Avion: voler, pilote, aéroport
Cinéma: film, pop-corn, écran
Anniversaire: gâteau, bougies, âge
Football: but, ballon, équipe
Pompier: feu, camion, rouge
Plage: sable, mer, vacances
Pingouin: oiseau, glace, froid
Girafe: cou, long, Afrique
Abeille: miel, piquer, ruche
Banane: jaune, singe, fruit
Chocolat: sucré, cacao, tablette
Pop-corn: cinéma, maïs, éclater
Guitare: cordes, musique, jouer
Valise: vacances, bagage, voyage
Montagnes russes: parc, looping, vite
Arc-en-ciel: couleurs, pluie, soleil
Dentiste: dents, bouche, soigner
Liste au Père Noël: écrire, cadeaux, lettre
Casse-noisette: noix, bois, ballet
Papier cadeau: emballer, ruban, scotch
Guirlande: décorer, sapin, lumières
Bûche de Noël: dessert, gâteau, crème
Patin à glace: patinoire, lame, glisser
Marché de Noël: stands, vin chaud, ville
Permis de conduire: voiture, examen, code
Mot de passe: secret, compte, retenir
Télécommande: télé, chaîne, boutons
Podcast: écouter, épisode, parler
Karaoké: chanter, micro, paroles
Selfie: photo, téléphone, soi-même
Wi-Fi: internet, box, sans fil
Embouteillage: voitures, autoroute, attendre
Mariage: robe, alliance, époux
Volcan: lave, montagne, éruption
Dinosaure: disparu, grand, préhistoire
Kangourou: Australie, poche, sauter
Passeport: frontière, identité, voyage
Appareil dentaire: dents, orthodontiste, droit
Aspirateur: poussière, sol, ménage
Bibliothèque: livres, emprunter, silence
Écouteurs: musique, oreilles, son
Boîte aux lettres: courrier, facteur, jaune
Orage: éclair, tonnerre, pluie
Trampoline: sauter, rebondir, jardin
Emoji: smiley, téléphone, message
Réveil: matin, sonner, se lever
Courbatures: sport, mal, muscles
Brocante: occasion, vendre, vieux
Coup de soleil: peau, rouge, crème
Refrain: chanson, couplet, répéter
Baby-sitter: enfants, garder, parents
Hibernation: ours, dormir, hiver
Impatience: attendre, vite, hâte
Mal du pays: maison, manquer, loin
Hasard: chance, destin, prévu
Karma: mériter, mal, retour
Rumeur: raconter, vrai, ragot
Compromis: dispute, accord, milieu
Trac: scène, nerveux, public
Excuse: pardon, raison, retard
Gravité: tomber, Terre, Newton
Inflation: prix, argent, cher
Démocratie: voter, peuple, politique
Conscience: bonne, mauvaise, coupable
Nostalgie: passé, souvenir, avant
Superstition: chance, chat noir, treize
Ironie: contraire, sérieux, blague
Écho: montagne, crier, répéter
Ombre: soleil, noir, lumière
Décalage horaire: avion, fatigue, fuseau
Réchauffement climatique: Terre, chaud, CO2
Intelligence artificielle: ordinateur, robot, ChatGPT
Déjà-vu: avant, impression, vécu
Placebo: médicament, effet, pilule
Déclaration d’impôts: argent, formulaire, État
Pourboire: restaurant, serveur, payer
Héritage: mort, testament, famille
Quarantaine: malade, Covid, isolé
Proverbe: phrase, sagesse, dicton
Secret: révéler, savoir, chuchoter
Alibi: police, crime, suspect
Évolution: Darwin, singe, changer
Tradition: chaque année, coutume, famille
Jalousie: amour, couple, envie
Patience: attendre, calme, temps
Puberté: adolescent, boutons, voix
Mirage: désert, eau, voir
Tracteur: conduire, agriculteur, champ
Traite: vache, pis, lait
Épouvantail: champ, oiseaux, paille
Fumier: sentir, vache, tas
Moissonneuse-batteuse: blé, récolte, machine
Poulailler: œufs, poule, plumes
Serre: verre, tomates, chaud
Botte de foin: herbe, ronde, sec
Berger: troupeau, chien, mouton
Compost: déchets, jardin, terre
Engrais: plantes, pousser, épandre
Rotation des cultures: champ, année, changer
Vente à la ferme: acheter, agriculteur, frais
Apiculture: miel, abeille, ruche
Irrigation: eau, champ, sec
Spätzle: pâtes, fromage, Allemagne
Ravioli: pâtes, farce, Italie
Ménage: nettoyer, balai, maison
Dialecte: langue, accent, région
Ruisseau: eau, rivière, petit
Forêt-Noire: Allemagne, gâteau, cerises
Cathédrale: église, tour, grande
Carnaval: costume, défilé, fête
Brasserie: bière, boire, restaurant
Varice: jambe, veine, bleu
Bas de contention: jambe, serré, mettre
Artère: sang, cœur, veine
Respirateur: air, poumons, tuyau
Soins intensifs: hôpital, grave, infirmière
Perfusion: aiguille, bras, poche
Garde de nuit: dormir, travail, hôpital
Monastère: moine, prier, religieux
Zurich: Suisse, lac, banques
Toulouse: Airbus, rose, rugby
Sage-femme: naissance, bébé, enceinte
Aéroglisseur: eau, flotter, bateau
Rois mages: trois, étoile, chameau
Encens: église, odeur, myrrhe
Bethléem: Jésus, naître, étable
Messe de minuit: église, tard, réveillon
Crèche vivante: animaux, Marie, acteurs
Couronne de l’Avent: bougies, quatre, sapin
Archange: Gabriel, ailes, ciel
Orgue: église, tuyaux, jouer
Sermon: prêtre, église, parler
Bible: livre, Dieu, lire
Baptême: eau, bébé, parrain
Galette des Rois: fève, couronne, janvier
Santon: crèche, Provence, figurine
Miracle: Jésus, impossible, arriver`,
  es: `
Muñeco de nieve: zanahoria, invierno, frío
Árbol de Navidad: abeto, bolas, decorar
Reyes Magos: Melchor, camellos, regalos
Reno: trineo, Rudolph, cuernos
Galleta: horno, masa, dulce
Vela: llama, cera, encender
Calendario de Adviento: puertas, diciembre, chocolate
Turrón: almendra, dulce, Navidad
Nochevieja: uvas, campanadas, medianoche
Belén: Jesús, establo, María
Pizza: Italia, queso, masa
Cepillo de dientes: lavar, pasta, boca
Paraguas: lluvia, mojado, abrir
Avión: volar, piloto, aeropuerto
Cine: película, palomitas, pantalla
Cumpleaños: tarta, velas, edad
Fútbol: gol, balón, equipo
Bombero: fuego, manguera, rojo
Playa: arena, mar, vacaciones
Pingüino: pájaro, hielo, Antártida
Jirafa: cuello, largo, África
Abeja: miel, picar, colmena
Plátano: amarillo, mono, fruta
Chocolate: dulce, cacao, tableta
Palomitas: cine, maíz, sal
Guitarra: cuerdas, música, tocar
Maleta: vacaciones, equipaje, viaje
Montaña rusa: parque, rápido, looping
Arcoíris: colores, lluvia, sol
Dentista: dientes, boca, caries
Carta a los Reyes: escribir, regalos, pedir
Cascanueces: nueces, madera, ballet
Papel de regalo: envolver, lazo, celo
Villancico: cantar, Navidad, canción
Roscón de Reyes: nata, figurita, haba
Patinaje sobre hielo: pista, cuchilla, deslizar
Mercadillo navideño: puestos, comprar, plaza
Carné de conducir: coche, examen, autoescuela
Contraseña: secreta, cuenta, recordar
Mando a distancia: tele, canal, botones
Pódcast: escuchar, episodio, hablar
Karaoke: cantar, micrófono, letra
Selfi: foto, móvil, uno mismo
Wifi: internet, router, inalámbrico
Atasco: coches, autopista, esperar
Boda: novia, anillo, casarse
Volcán: lava, montaña, erupción
Dinosaurio: extinguido, grande, prehistoria
Canguro: Australia, bolsa, saltar
Pasaporte: frontera, identidad, viaje
Aparato dental: dientes, ortodoncista, rectos
Aspiradora: polvo, suelo, limpiar
Biblioteca: libros, prestar, silencio
Auriculares: música, orejas, escuchar
Buzón: cartas, correo, sobre
Tormenta: rayo, trueno, lluvia
Cama elástica: saltar, rebotar, jardín
Emoji: carita, móvil, mensaje
Despertador: mañana, sonar, levantarse
Agujetas: deporte, doler, músculos
Rastro: segunda mano, vender, puesto
Quemadura de sol: piel, roja, crema
Estribillo: canción, repetir, estrofa
Niñera: niños, cuidar, padres
Hibernación: oso, dormir, invierno
Ilusión: esperar, ganas, alegría
Morriña: casa, echar de menos, lejos
Casualidad: suerte, destino, planeado
Karma: merecer, malo, volver
Rumor: contar, verdad, cotilleo
Acuerdo: discutir, firmar, partes
Miedo escénico: nervios, público, actuar
Excusa: mentira, motivo, tarde
Gravedad: caer, Tierra, Newton
Inflación: precios, dinero, caro
Democracia: votar, pueblo, política
Conciencia: buena, mala, culpa
Nostalgia: pasado, recordar, antes
Superstición: suerte, gato negro, trece
Ironía: contrario, serio, broma
Eco: montaña, gritar, repetir
Sombra: sol, oscuro, luz
Desfase horario: avión, cansado, zona
Cambio climático: Tierra, calor, CO2
Inteligencia artificial: ordenador, robot, ChatGPT
Déjà vu: antes, sensación, vivido
Placebo: medicamento, efecto, pastilla
Declaración de la renta: Hacienda, dinero, impuestos
Propina: restaurante, camarero, pagar
Herencia: muerte, testamento, familia
Cuarentena: enfermo, covid, aislado
Refrán: frase, sabiduría, dicho
Secreto: revelar, saber, susurrar
Coartada: policía, crimen, sospechoso
Evolución: Darwin, mono, cambiar
Tradición: cada año, costumbre, familia
Celos: amor, pareja, envidia
Paciencia: esperar, calma, tiempo
Pubertad: adolescente, granos, voz
Espejismo: desierto, agua, ver
Tractor: conducir, agricultor, campo
Ordeñar: vaca, ubre, leche
Espantapájaros: campo, aves, paja
Estiércol: oler, vaca, montón
Cosechadora: trigo, máquina, grano
Gallinero: huevos, gallina, plumas
Invernadero: plástico, tomates, calor
Bala de heno: hierba, redonda, seco
Pastor: rebaño, perro, oveja
Compost: residuos, jardín, tierra
Fertilizante: plantas, crecer, echar
Rotación de cultivos: campo, año, cambiar
Huevo de corral: gallina, libre, tortilla
Apicultura: miel, abeja, colmena
Regadío: agua, campo, seco
Spätzle: pasta, queso, Alemania
Raviolis: pasta, relleno, Italia
Limpieza: fregar, casa, polvo
Dialecto: lengua, acento, región
Arroyo: agua, río, pequeño
Selva Negra: Alemania, tarta, cerezas
Catedral: iglesia, torre, grande
Carnaval: disfraz, desfile, Cádiz
Cervecería: cerveza, beber, bar
Variz: pierna, vena, azul
Media de compresión: pierna, apretar, ponerse
Arteria: sangre, corazón, vena
Respirador: aire, pulmones, tubo
Cuidados intensivos: hospital, grave, enfermera
Suero: aguja, brazo, bolsa
Turno de noche: dormir, trabajo, oscuro
Monasterio: monje, rezar, monja
Zúrich: Suiza, lago, bancos
Toulouse: Francia, Airbus, rosa
Matrona: parto, bebé, embarazada
Aerodeslizador: agua, flotar, barco
Portal de Belén: Jesús, estrella, pesebre
Incienso: iglesia, oler, mirra
Pastorcillo: ovejas, belén, ángel
Misa del Gallo: iglesia, medianoche, Nochebuena
Belén viviente: animales, María, actores
Corona de Adviento: velas, cuatro, verde
Arcángel: Gabriel, alas, cielo
Órgano: iglesia, tubos, tocar
Sermón: cura, iglesia, hablar
Biblia: libro, Dios, leer
Bautizo: agua, bebé, padrino
Pesebre: niño, paja, Jesús
Cabalgata: Reyes, caramelos, desfile
Milagro: Jesús, imposible, ocurrir`,
}

export const SILBE: Record<Lang, string> = {
  de: `
Schneemann
Fahrrad
Zahnarzt
Geburtstag
Fußball
Kühlschrank
Regenschirm
Weihnachtsbaum
Schule
Urlaub
Hund
Katze
Pizza
Handy
Auto
Bett
Sonne
Winter
Wasser
Schokolade
Kino
Musik
Küche
Fenster
Zahnbürste
Flugzeug
Garten
Brille
Schlüssel
Kaffee
Bahnhof
Lehrer
Geschenk
Kerze
Mütze
Banane
Dusche
Telefon
Zeitung
Brot
Bauernhof
Mähdrescher
Kartoffel
Melkmaschine
Regenwurm
Apfelbaum
Schweinestall
Gummistiefel
Weihnachtskrippe
Christkind
Kirchturm
Heiligabend
Schutzengel`,
  en: `
Snowman
Bicycle
Dentist
Birthday
Football
Refrigerator
Umbrella
Christmas tree
School
Holiday
Dog
Cat
Pizza
Telephone
Car
Bed
Sun
Winter
Water
Chocolate
Cinema
Music
Kitchen
Window
Toothbrush
Aeroplane
Garden
Glasses
Key
Coffee
Station
Teacher
Present
Candle
Woolly hat
Banana
Shower
Computer
Newspaper
Bread
Farmhouse
Tractor
Potato
Milking machine
Earthworm
Apple tree
Pigsty
Wellington boots
Nativity scene
Christmas Eve
Church tower
Guardian angel
Camel`,
  fr: `
Bonhomme de neige
Vélo
Dentiste
Anniversaire
Football
Frigo
Parapluie
Sapin de Noël
École
Vacances
Chien
Chat
Pizza
Téléphone
Voiture
Lit
Soleil
Hiver
Eau
Chocolat
Cinéma
Musique
Cuisine
Fenêtre
Brosse à dents
Avion
Jardin
Lunettes
Clé
Café
Gare
Professeur
Cadeau
Bougie
Bonnet
Banane
Douche
Ordinateur
Journal
Pain
Agriculteur
Tracteur
Pomme de terre
Machine à traire
Ver de terre
Pommier
Porcherie
Bottes en caoutchouc
Crèche de Noël
Veille de Noël
Clocher
Ange gardien
Chameau`,
  es: `
Muñeco de nieve
Bicicleta
Dentista
Cumpleaños
Fútbol
Nevera
Paraguas
Árbol de Navidad
Colegio
Vacaciones
Perro
Gato
Pizza
Teléfono
Coche
Cama
Sol
Invierno
Agua
Chocolate
Cine
Música
Cocina
Ventana
Cepillo de dientes
Avión
Jardín
Gafas
Llave
Café
Estación
Profesora
Regalo
Vela
Gorro
Plátano
Ducha
Ordenador
Periódico
Pan
Agricultor
Cosechadora
Patata
Ordeñadora
Lombriz de tierra
Manzano
Pocilga
Botas de agua
Niño Jesús
Nochebuena
Campanario
Ángel de la guarda
Camello`,
}
