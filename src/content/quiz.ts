import type { Text } from '../i18n'

// ENTWURF – von Lena prüfen
// Quelle: de., en. und fr.wikipedia.org, Erntemengen FAO, abgerufen 24.12.2026
export type Quiz = { question: Text; answer: Text }

const each = (f: (i: 0 | 1 | 2 | 3) => string): Text => [f(0), f(1), f(2), f(3)]

const TRUE: Text = ['Wahr!', 'True!', 'Vrai !', '¡Verdadero!']
const FALSE: Text = ['Erfunden!', 'Made up!', 'Faux !', '¡Inventado!']
const AUSSAGEN: [isTrue: boolean, claim: Text, why: Text][] = [
  [
    true,
    ['Der Takt von „Stayin’ Alive“ passt zur Herzdruckmassage.', 'The beat of “Stayin’ Alive” is right for chest compressions.', 'Le rythme de « Stayin’ Alive » convient au massage cardiaque.', 'El ritmo de «Stayin’ Alive» sirve para el masaje cardíaco.'],
    ['Empfohlen sind 100 bis 120 Mal Drücken pro Minute.', '100 to 120 compressions a minute are recommended.', 'On recommande 100 à 120 compressions par minute.', 'Se recomiendan de 100 a 120 compresiones por minuto.'],
  ],
  [
    true,
    ['Das erste Luftkissenboot baute ein Österreicher.', 'The first air cushion boat was built by an Austrian.', 'Le premier bateau à coussin d’air a été construit par un Autrichien.', 'El primer barco con colchón de aire lo construyó un austriaco.'],
    ['Dagobert Müller von Thomamühl, 1915.', 'Dagobert Müller von Thomamühl, in 1915.', 'Dagobert Müller von Thomamühl, en 1915.', 'Dagobert Müller von Thomamühl, en 1915.'],
  ],
  [
    false,
    ['Laut Bibel kamen genau drei Könige zur Krippe.', 'According to the Bible, exactly three kings came to the manger.', 'Selon la Bible, exactement trois rois sont venus à la crèche.', 'Según la Biblia, al pesebre llegaron exactamente tres reyes.'],
    ['Es ist von Weisen die Rede, eine Zahl steht dort nicht.', 'It speaks of wise men and gives no number.', 'Elle parle de mages, sans donner de nombre.', 'Habla de magos y no dice cuántos eran.'],
  ],
  [
    true,
    ['Das erste Krippenspiel mit echten Menschen und Tieren organisierte Franz von Assisi.', 'Francis of Assisi organised the first living nativity scene.', 'François d’Assise a organisé la première crèche vivante.', 'San Francisco de Asís organizó el primer belén viviente.'],
    ['1223 im italienischen Greccio.', 'In 1223, in the Italian town of Greccio.', 'En 1223, à Greccio, en Italie.', 'En 1223, en Greccio (Italia).'],
  ],
  [
    true,
    ['Nur zwei der vier Evangelien erzählen von der Geburt Jesu.', 'Only two of the four Gospels tell of the birth of Jesus.', 'Seuls deux des quatre Évangiles racontent la naissance de Jésus.', 'Solo dos de los cuatro Evangelios cuentan el nacimiento de Jesús.'],
    ['Matthäus und Lukas.', 'Matthew and Luke.', 'Matthieu et Luc.', 'Mateo y Lucas.'],
  ],
  [
    true,
    ['„C+M+B“ an der Haustür ist ein Segen und nicht nur Caspar, Melchior und Balthasar.', '“C+M+B” chalked on a door is a blessing, not just the names of the three kings.', '« C+M+B » écrit sur une porte est une bénédiction, pas seulement les noms des rois mages.', '«C+M+B» escrito en una puerta es una bendición, no solo los nombres de los Reyes Magos.'],
    ['„Christus mansionem benedicat“: Christus segne dieses Haus.', '“Christus mansionem benedicat”: may Christ bless this house.', '« Christus mansionem benedicat » : que le Christ bénisse cette maison.', '«Christus mansionem benedicat»: Cristo bendiga esta casa.'],
  ],
  [
    false,
    ['Weihnachten ist das wichtigste Fest im Christentum.', 'Christmas is the most important festival in Christianity.', 'Noël est la fête la plus importante du christianisme.', 'La Navidad es la fiesta más importante del cristianismo.'],
    ['Das ist Ostern.', 'That’s Easter.', 'C’est Pâques.', 'Es la Pascua.'],
  ],
  [
    false,
    ['Ein Blitz schlägt nie zweimal am selben Ort ein.', 'Lightning never strikes the same place twice.', 'La foudre ne frappe jamais deux fois au même endroit.', 'Un rayo nunca cae dos veces en el mismo sitio.'],
    ['Hohe Gebäude trifft es jedes Jahr mehrfach.', 'Tall buildings get hit several times a year.', 'Les grands bâtiments sont touchés plusieurs fois par an.', 'A los edificios altos les caen varios al año.'],
  ],
  [
    false,
    ['Am Nordpol leben Pinguine.', 'Penguins live at the North Pole.', 'Des manchots vivent au pôle Nord.', 'En el Polo Norte viven pingüinos.'],
    ['Sie leben fast alle auf der Südhalbkugel.', 'Almost all of them live in the southern hemisphere.', 'Ils vivent presque tous dans l’hémisphère sud.', 'Casi todos viven en el hemisferio sur.'],
  ],
  [
    false,
    ['Kölsch wird traditionell im Halbliterglas serviert.', 'Kölsch beer is traditionally served in half-litre glasses.', 'La bière Kölsch se sert traditionnellement dans des verres d’un demi-litre.', 'La cerveza Kölsch se sirve tradicionalmente en vasos de medio litro.'],
    ['Das schlanke Glas fasst nur 0,2 Liter.', 'The slim glass holds just 0.2 litres.', 'Le verre fin ne contient que 0,2 litre.', 'El vaso estrecho solo tiene 0,2 litros.'],
  ],
  [
    true,
    ['Der Eiffelturm ist im Sommer höher als im Winter.', 'The Eiffel Tower is taller in summer than in winter.', 'La tour Eiffel est plus haute en été qu’en hiver.', 'La Torre Eiffel es más alta en verano que en invierno.'],
    ['Das Metall dehnt sich bei Wärme aus.', 'The metal expands in the heat.', 'Le métal se dilate à la chaleur.', 'El metal se dilata con el calor.'],
  ],
  [
    true,
    ['Maultaschen heißen auch „Herrgottsbscheißerle“.', 'Swabian Maultaschen are also nicknamed “little God-cheaters”.', 'Les Maultaschen souabes sont surnommées « petits trompe-Dieu ».', 'A los Maultaschen suabos también los llaman «engañadioses».'],
    ['Der Legende nach versteckten Mönche so in der Fastenzeit das Fleisch.', 'Legend has it that monks used them to hide meat during Lent.', 'Selon la légende, des moines y cachaient la viande pendant le carême.', 'Según la leyenda, los monjes escondían así la carne en Cuaresma.'],
  ],
  [
    false,
    ['Vogel Strauß steckt bei Gefahr den Kopf in den Sand.', 'Ostriches bury their heads in the sand when in danger.', 'En cas de danger, l’autruche met la tête dans le sable.', 'El avestruz esconde la cabeza en la arena ante el peligro.'],
    ['Er legt sich flach hin oder rennt weg.', 'They lie down flat or run away.', 'Elle se couche à plat ou s’enfuit.', 'Se tumba en el suelo o huye.'],
  ],
  [
    true,
    ['Im Kölner Dom sollen die Gebeine der Heiligen Drei Könige liegen.', 'The bones of the three kings are said to lie in Cologne Cathedral.', 'Les ossements des Rois mages se trouveraient dans la cathédrale de Cologne.', 'Se dice que los restos de los Reyes Magos están en la catedral de Colonia.'],
    ['Sie kamen 1164 aus Mailand nach Köln.', 'They came to Cologne from Milan in 1164.', 'Ils sont arrivés de Milan en 1164.', 'Llegaron de Milán en 1164.'],
  ],
  [
    false,
    ['Goldfische haben ein Gedächtnis von nur drei Sekunden.', 'Goldfish have a memory of only three seconds.', 'Les poissons rouges n’ont que trois secondes de mémoire.', 'Los peces de colores solo tienen tres segundos de memoria.'],
    ['Sie erinnern sich über Monate.', 'They remember things for months.', 'Ils se souviennent pendant des mois.', 'Recuerdan cosas durante meses.'],
  ],
  [
    true,
    ['„Jingle Bells“ war eins der ersten Lieder, die im Weltall gespielt wurden.', '“Jingle Bells” was one of the first songs played in space.', '« Jingle Bells » est l’une des premières chansons jouées dans l’espace.', '«Jingle Bells» fue una de las primeras canciones tocadas en el espacio.'],
    ['1965 auf Mundharmonika und Glöckchen in Gemini 6.', 'In 1965 on harmonica and bells aboard Gemini 6.', 'En 1965, à l’harmonica et aux grelots, dans Gemini 6.', 'En 1965, con armónica y cascabeles, en la Gemini 6.'],
  ],
  [
    true,
    ['„Bethlehem“ heißt übersetzt „Haus des Brotes“.', '“Bethlehem” means “house of bread”.', '« Bethléem » signifie « maison du pain ».', '«Belén» significa «casa del pan».'],
    ['So lautet der Name auf Hebräisch.', 'That’s the name in Hebrew.', 'C’est le sens du nom en hébreu.', 'Es lo que significa el nombre en hebreo.'],
  ],
  [
    true,
    ['Mit Luftkissenfähren konnte man sein Auto über den Ärmelkanal mitnehmen.', 'Hovercraft ferries used to carry cars across the English Channel.', 'Des aéroglisseurs transportaient des voitures à travers la Manche.', 'Los aerodeslizadores llevaban coches a través del canal de la Mancha.'],
    ['Auf die größten passten bis zu 60 Autos.', 'The largest ones held up to 60 cars.', 'Les plus grands embarquaient jusqu’à 60 voitures.', 'En los más grandes cabían hasta 60 coches.'],
  ],
  [
    true,
    ['Karotten waren früher oft lila.', 'Carrots often used to be purple.', 'Autrefois, les carottes étaient souvent violettes.', 'Antes, las zanahorias solían ser moradas.'],
    ['Im 10. Jahrhundert waren sie in Europa und Asien violett.', 'In the 10th century they were purple in Europe and Asia.', 'Au Xe siècle, elles étaient violettes en Europe et en Asie.', 'En el siglo X eran moradas en Europa y Asia.'],
  ],
  [
    false,
    ['„Spätzle“ heißt wörtlich „kleiner Schatz“.', '“Spätzle” literally means “little treasure”.', '« Spätzle » veut dire mot à mot « petit trésor ».', '«Spätzle» significa literalmente «tesorito».'],
    ['Es heißt „kleiner Spatz“.', 'It means “little sparrow”.', 'Cela veut dire « petit moineau ».', 'Significa «gorrioncito».'],
  ],
  [
    false,
    ['Die Concorde startete in Paris zu ihrem ersten Flug.', 'Concorde took off on its first flight from Paris.', 'Le Concorde a décollé de Paris pour son premier vol.', 'El Concorde despegó de París en su primer vuelo.'],
    ['Es war in Toulouse, am 2. März 1969.', 'It was Toulouse, on 2 March 1969.', 'C’était à Toulouse, le 2 mars 1969.', 'Fue en Toulouse, el 2 de marzo de 1969.'],
  ],
  [
    false,
    ['Die Chinesische Mauer sieht man mit bloßem Auge vom Mond aus.', 'You can see the Great Wall of China from the Moon with the naked eye.', 'On voit la Grande Muraille de Chine à l’œil nu depuis la Lune.', 'La Gran Muralla china se ve a simple vista desde la Luna.'],
    ['Sie ist dafür viel zu schmal.', 'It’s far too narrow for that.', 'Elle est bien trop étroite.', 'Es demasiado estrecha.'],
  ],
  [
    true,
    ['Kölnisch Wasser hat ein Italiener erfunden.', 'Eau de Cologne was invented by an Italian.', 'L’eau de Cologne a été inventée par un Italien.', 'El agua de Colonia la inventó un italiano.'],
    ['Johann Maria Farina, 1709 in Köln.', 'Giovanni Maria Farina, in Cologne in 1709.', 'Jean Marie Farina, à Cologne en 1709.', 'Juan María Farina, en Colonia en 1709.'],
  ],
  [
    false,
    ['Kartoffeln stammen ursprünglich aus Irland.', 'Potatoes originally come from Ireland.', 'Les pommes de terre viennent à l’origine d’Irlande.', 'Las patatas son originarias de Irlanda.'],
    ['Sie kommen aus Südamerika, aus der Gegend um Peru.', 'They come from South America, from around Peru.', 'Elles viennent d’Amérique du Sud, de la région du Pérou.', 'Vienen de Sudamérica, de la zona de Perú.'],
  ],
  [
    false,
    ['Erdbeeren sind botanisch gesehen Beeren.', 'Botanically, strawberries are berries.', 'En botanique, les fraises sont des baies.', 'En botánica, las fresas son bayas.'],
    ['Bananen dagegen schon.', 'Bananas are, though.', 'Les bananes, en revanche, oui.', 'Los plátanos, en cambio, sí.'],
  ],
  [
    true,
    ['Wombats machen würfelförmige Haufen.', 'Wombats produce cube-shaped poo.', 'Les wombats font des crottes en forme de cube.', 'Los wombats hacen cacas en forma de cubo.'],
    ['So rollen sie nicht weg.', 'That way it doesn’t roll away.', 'Comme ça, elles ne roulent pas.', 'Así no ruedan.'],
  ],
  [
    false,
    ['Die Gemeinde Wald im Landkreis Sigmaringen liegt über 1000 Meter hoch.', 'The village of Wald near Sigmaringen lies more than 1,000 metres above sea level.', 'La commune de Wald, près de Sigmaringen, se trouve à plus de 1 000 mètres d’altitude.', 'El municipio de Wald, cerca de Sigmaringen, está a más de 1000 metros de altitud.'],
    ['Es sind 657 Meter.', 'It’s 657 metres.', 'C’est 657 mètres.', 'Son 657 metros.'],
  ],
  [
    false,
    ['Männer bekommen häufiger Krampfadern als Frauen.', 'Men get varicose veins more often than women.', 'Les hommes ont plus souvent des varices que les femmes.', 'Los hombres tienen varices con más frecuencia que las mujeres.'],
    ['Frauen trifft es etwa doppelt so oft.', 'Women get them about twice as often.', 'Les femmes en ont environ deux fois plus souvent.', 'Las mujeres las tienen más o menos el doble.'],
  ],
  [
    false,
    ['Josef war laut Bibel Fischer.', 'According to the Bible, Joseph was a fisherman.', 'Selon la Bible, Joseph était pêcheur.', 'Según la Biblia, José era pescador.'],
    ['Er war Zimmermann.', 'He was a carpenter.', 'Il était charpentier.', 'Era carpintero.'],
  ],
  [
    false,
    ['Honig verdirbt nach einem Jahr.', 'Honey goes bad after a year.', 'Le miel se périme au bout d’un an.', 'La miel se estropea al cabo de un año.'],
    ['Richtig gelagert hält er praktisch ewig.', 'Stored properly, it keeps practically forever.', 'Bien conservé, il se garde presque indéfiniment.', 'Bien guardada, dura prácticamente para siempre.'],
  ],
  [
    true,
    ['Kompressionsstrümpfe drücken am Knöchel am stärksten.', 'Compression stockings are tightest at the ankle.', 'Les bas de contention serrent le plus à la cheville.', 'Las medias de compresión aprietan más en el tobillo.'],
    ['Nach oben hin lässt der Druck nach.', 'The pressure eases further up.', 'La pression diminue vers le haut.', 'La presión disminuye hacia arriba.'],
  ],
  [
    true,
    ['Auf der Venus dauert ein Tag länger als ein Jahr.', 'On Venus, a day lasts longer than a year.', 'Sur Vénus, un jour dure plus longtemps qu’une année.', 'En Venus, un día dura más que un año.'],
    ['Eine Drehung dauert 243 Erdentage, ein Umlauf um die Sonne 225.', 'One rotation takes 243 Earth days, one orbit of the Sun 225.', 'Une rotation dure 243 jours terrestres, un tour du Soleil 225.', 'Una rotación dura 243 días terrestres; una vuelta al Sol, 225.'],
  ],
  [
    true,
    ['Oktopusse haben drei Herzen.', 'Octopuses have three hearts.', 'Les pieuvres ont trois cœurs.', 'Los pulpos tienen tres corazones.'],
    ['Zwei für die Kiemen, eins für den Rest.', 'Two for the gills, one for the rest.', 'Deux pour les branchies, un pour le reste.', 'Dos para las branquias, uno para el resto.'],
  ],
  [
    false,
    ['Der niedrigste Wert auf der Glasgow-Koma-Skala ist 0.', 'The lowest score on the Glasgow Coma Scale is 0.', 'Le score le plus bas de l’échelle de Glasgow est 0.', 'La puntuación más baja de la escala de Glasgow es 0.'],
    ['Sie geht von 3 bis 15.', 'It runs from 3 to 15.', 'Elle va de 3 à 15.', 'Va de 3 a 15.'],
  ],
  [
    true,
    ['Haie gab es schon vor den ersten Bäumen.', 'Sharks existed before the first trees.', 'Les requins existaient avant les premiers arbres.', 'Los tiburones existían antes que los primeros árboles.'],
    ['Ihre Vorfahren sind über 400 Millionen Jahre alt.', 'Their ancestors go back more than 400 million years.', 'Leurs ancêtres ont plus de 400 millions d’années.', 'Sus antepasados tienen más de 400 millones de años.'],
  ],
  [
    false,
    ['Der Turm des Freiburger Münsters ist höher als der Kölner Dom.', 'The tower of Freiburg Minster is taller than Cologne Cathedral.', 'La tour de la cathédrale de Fribourg-en-Brisgau est plus haute que la cathédrale de Cologne.', 'La torre de la catedral de Friburgo es más alta que la catedral de Colonia.'],
    ['116 Meter gegen 157 Meter.', '116 metres against 157 metres.', '116 mètres contre 157 mètres.', '116 metros frente a 157 metros.'],
  ],
  [
    false,
    ['Luftkissenboote schweben mit starken Magneten.', 'Hovercraft float using powerful magnets.', 'Les aéroglisseurs flottent grâce à de puissants aimants.', 'Los aerodeslizadores flotan gracias a potentes imanes.'],
    ['Gebläse drücken Luft unter den Rumpf.', 'Fans blow air underneath the hull.', 'Des ventilateurs soufflent de l’air sous la coque.', 'Unos ventiladores empujan aire bajo el casco.'],
  ],
  [
    false,
    ['Fledermäuse sind blind.', 'Bats are blind.', 'Les chauves-souris sont aveugles.', 'Los murciélagos son ciegos.'],
    ['Alle Arten können sehen.', 'All species can see.', 'Toutes les espèces voient.', 'Todas las especies ven.'],
  ],
  [
    false,
    ['Zürich ist die Hauptstadt der Schweiz.', 'Zurich is the capital of Switzerland.', 'Zurich est la capitale de la Suisse.', 'Zúrich es la capital de Suiza.'],
    ['Regiert wird in Bern, Zürich ist nur die größte Stadt.', 'The government sits in Bern, Zurich is just the largest city.', 'Le gouvernement siège à Berne, Zurich est seulement la plus grande ville.', 'El Gobierno está en Berna; Zúrich solo es la ciudad más grande.'],
  ],
  [
    true,
    ['In Zürich wird jedes Frühjahr eine Figur voller Knallkörper verbrannt.', 'Every spring, Zurich burns a figure stuffed with firecrackers.', 'Chaque printemps, Zurich brûle un bonhomme rempli de pétards.', 'Cada primavera, en Zúrich queman un muñeco lleno de petardos.'],
    ['Der Böögg steht für den Winter.', 'The Böögg stands for winter.', 'Le Böögg représente l’hiver.', 'El Böögg representa el invierno.'],
  ],
  [
    true,
    ['Viele orthodoxe Christen feiern Weihnachten am 7. Januar.', 'Many Orthodox Christians celebrate Christmas on 7 January.', 'Beaucoup de chrétiens orthodoxes fêtent Noël le 7 janvier.', 'Muchos cristianos ortodoxos celebran la Navidad el 7 de enero.'],
    ['Sie richten sich nach dem julianischen Kalender.', 'They follow the Julian calendar.', 'Ils suivent le calendrier julien.', 'Siguen el calendario juliano.'],
  ],
  [
    true,
    ['Der größte Teil unseres Blutes steckt in den Venen.', 'Most of our blood is in the veins.', 'La plus grande partie de notre sang se trouve dans les veines.', 'La mayor parte de nuestra sangre está en las venas.'],
    ['Es sind fast 70 Prozent.', 'It’s almost 70 percent.', 'C’est presque 70 pour cent.', 'Es casi el 70 por ciento.'],
  ],
  [
    false,
    ['Der heilige Nikolaus war Bischof in Finnland.', 'Saint Nicholas was a bishop in Finland.', 'Saint Nicolas était évêque en Finlande.', 'San Nicolás fue obispo en Finlandia.'],
    ['Er war Bischof von Myra, in der heutigen Türkei.', 'He was bishop of Myra, in what is now Turkey.', 'Il était évêque de Myre, dans l’actuelle Turquie.', 'Fue obispo de Myra, en la actual Turquía.'],
  ],
  [
    false,
    ['Ananas wachsen auf Bäumen.', 'Pineapples grow on trees.', 'Les ananas poussent sur des arbres.', 'Las piñas crecen en árboles.'],
    ['Sie wachsen an einer Staude, knapp über dem Boden.', 'They grow on a low plant close to the ground.', 'Ils poussent sur une plante basse, près du sol.', 'Crecen en una planta baja, cerca del suelo.'],
  ],
  [
    true,
    ['Der Kölner Dom wurde erst nach über 600 Jahren fertig.', 'It took more than 600 years to finish Cologne Cathedral.', 'Il a fallu plus de 600 ans pour achever la cathédrale de Cologne.', 'Se tardó más de 600 años en terminar la catedral de Colonia.'],
    ['Baubeginn 1248, fertig 1880.', 'Started in 1248, finished in 1880.', 'Début en 1248, fin en 1880.', 'Empezada en 1248, terminada en 1880.'],
  ],
  [
    true,
    ['Den Adventskranz führte ein Pastor in Hamburg ein.', 'The Advent wreath was introduced by a pastor in Hamburg.', 'La couronne de l’Avent a été introduite par un pasteur à Hambourg.', 'La corona de Adviento la introdujo un pastor en Hamburgo.'],
    ['Johann Hinrich Wichern, 1839.', 'Johann Hinrich Wichern, in 1839.', 'Johann Hinrich Wichern, en 1839.', 'Johann Hinrich Wichern, en 1839.'],
  ],
  [
    true,
    ['Rentier Rudolph wurde für die Werbung eines Kaufhauses erfunden.', 'Rudolph the reindeer was invented to promote a department store.', 'Le renne Rudolph a été inventé pour la publicité d’un grand magasin.', 'El reno Rudolph se inventó para la publicidad de unos grandes almacenes.'],
    ['1939 für Montgomery Ward in den USA.', 'In 1939 for Montgomery Ward in the USA.', 'En 1939 pour Montgomery Ward, aux États-Unis.', 'En 1939 para Montgomery Ward, en EE. UU.'],
  ],
  [
    false,
    ['Die Sahara ist die größte Wüste der Erde.', 'The Sahara is the largest desert on Earth.', 'Le Sahara est le plus grand désert du monde.', 'El Sáhara es el desierto más grande del mundo.'],
    ['Die Antarktis ist größer, auch sie gilt als Wüste.', 'Antarctica is bigger, and it counts as a desert too.', 'L’Antarctique est plus grand, et c’est aussi un désert.', 'La Antártida es mayor y también cuenta como desierto.'],
  ],
  [
    false,
    ['Menschen nutzen nur zehn Prozent ihres Gehirns.', 'Humans only use ten percent of their brain.', 'L’être humain n’utilise que dix pour cent de son cerveau.', 'Solo usamos el diez por ciento del cerebro.'],
    ['Wir nutzen praktisch alles.', 'We use virtually all of it.', 'On utilise presque tout.', 'Lo usamos prácticamente todo.'],
  ],
  [
    true,
    ['Florence Nightingale war nicht nur Krankenpflegerin, sondern auch Statistikerin.', 'Florence Nightingale was not only a nurse but also a statistician.', 'Florence Nightingale était infirmière, mais aussi statisticienne.', 'Florence Nightingale no solo fue enfermera, sino también estadística.'],
    ['Sie machte eine besondere Form des Kreisdiagramms berühmt.', 'She made a special kind of pie chart famous.', 'Elle a rendu célèbre une forme particulière de diagramme circulaire.', 'Hizo famoso un tipo especial de gráfico circular.'],
  ],
  [
    true,
    ['Erdnüsse reifen unter der Erde.', 'Peanuts ripen underground.', 'Les cacahuètes mûrissent sous terre.', 'Los cacahuetes maduran bajo tierra.'],
    ['Nach der Blüte wächst der Stiel in den Boden.', 'After flowering, the stalk grows down into the soil.', 'Après la floraison, la tige s’enfonce dans le sol.', 'Tras la floración, el tallo se mete en la tierra.'],
  ],
  [
    true,
    ['Das größte Turmzifferblatt Europas hängt in Zürich.', 'Europe’s largest church clock face is in Zurich.', 'Le plus grand cadran de clocher d’Europe se trouve à Zurich.', 'La esfera de reloj de torre más grande de Europa está en Zúrich.'],
    ['An der Kirche St. Peter, mit 8,64 Metern Durchmesser.', 'On St Peter’s church, 8.64 metres across.', 'Sur l’église Saint-Pierre, avec 8,64 mètres de diamètre.', 'En la iglesia de San Pedro, con 8,64 metros de diámetro.'],
  ],
  [
    true,
    ['Bienen haben fünf Augen.', 'Bees have five eyes.', 'Les abeilles ont cinq yeux.', 'Las abejas tienen cinco ojos.'],
    ['Zwei große und drei kleine auf der Stirn.', 'Two big ones and three small ones on the forehead.', 'Deux grands et trois petits sur le front.', 'Dos grandes y tres pequeños en la frente.'],
  ],
  [
    true,
    ['In Island gibt es keine öffentliche Eisenbahn.', 'Iceland has no public railway.', 'Il n’y a pas de chemin de fer public en Islande.', 'En Islandia no hay ferrocarril público.'],
    ['Man fährt Auto, Bus oder fliegt.', 'People drive, take the bus or fly.', 'On prend la voiture, le bus ou l’avion.', 'Se viaja en coche, en autobús o en avión.'],
  ],
  [
    false,
    ['Bei gesunden Menschen liegt die Sauerstoffsättigung bei etwa 80 Prozent.', 'In healthy people, oxygen saturation is around 80 percent.', 'Chez une personne en bonne santé, la saturation en oxygène est d’environ 80 pour cent.', 'En personas sanas, la saturación de oxígeno ronda el 80 por ciento.'],
    ['Normal sind 95 bis 99 Prozent.', '95 to 99 percent is normal.', 'La normale se situe entre 95 et 99 pour cent.', 'Lo normal es entre el 95 y el 99 por ciento.'],
  ],
  [
    true,
    ['Die längste Vene des Körpers verläuft im Bein.', 'The longest vein in the body runs through the leg.', 'La plus longue veine du corps se trouve dans la jambe.', 'La vena más larga del cuerpo está en la pierna.'],
    ['Es ist die große Rosenvene.', 'It’s the great saphenous vein.', 'C’est la grande veine saphène.', 'Es la vena safena mayor.'],
  ],
  [
    true,
    ['Das Kloster Wald im Landkreis Sigmaringen gründete ein Ritter für seine Schwestern.', 'Wald Abbey near Sigmaringen was founded by a knight for his sisters.', 'L’abbaye de Wald, près de Sigmaringen, a été fondée par un chevalier pour ses sœurs.', 'La abadía de Wald, cerca de Sigmaringen, la fundó un caballero para sus hermanas.'],
    ['Burkard von Weckenstein, im Jahr 1212.', 'Burkard von Weckenstein, in 1212.', 'Burkard von Weckenstein, en 1212.', 'Burkard von Weckenstein, en 1212.'],
  ],
  [
    false,
    ['Den roten Mantel des Weihnachtsmanns hat Coca-Cola erfunden.', 'Coca-Cola invented Santa’s red suit.', 'Coca-Cola a inventé le manteau rouge du Père Noël.', 'Coca-Cola inventó el traje rojo de Papá Noel.'],
    ['Er trug schon vorher Rot, Coca-Cola machte es nur bekannter.', 'He wore red before that, Coca-Cola just made it more famous.', 'Il portait déjà du rouge avant, Coca-Cola l’a seulement popularisé.', 'Ya vestía de rojo antes; Coca-Cola solo lo popularizó.'],
  ],
  [
    false,
    ['Schweine kühlen sich ab, indem sie schwitzen.', 'Pigs cool down by sweating.', 'Les cochons se rafraîchissent en transpirant.', 'Los cerdos se refrescan sudando.'],
    ['Sie schwitzen kaum, deshalb suhlen sie sich im Schlamm.', 'They barely sweat, which is why they wallow in mud.', 'Ils ne transpirent presque pas, d’où les bains de boue.', 'Apenas sudan, por eso se revuelcan en el barro.'],
  ],
  [
    true,
    ['Kleopatra lebte näher an der Mondlandung als am Bau der Cheops-Pyramide.', 'Cleopatra lived closer to the Moon landing than to the building of the Great Pyramid.', 'Cléopâtre a vécu plus près des premiers pas sur la Lune que de la construction de la pyramide de Khéops.', 'Cleopatra vivió más cerca de la llegada a la Luna que de la construcción de la Gran Pirámide.'],
    ['Die Pyramide war zu ihrer Zeit schon rund 2500 Jahre alt.', 'The pyramid was already about 2,500 years old in her day.', 'À son époque, la pyramide avait déjà environ 2 500 ans.', 'En su época, la pirámide ya tenía unos 2500 años.'],
  ],
  [
    true,
    ['Weltweit wird mehr Zuckerrohr geerntet als Weizen und Reis zusammen.', 'The world harvests more sugar cane than wheat and rice combined.', 'On récolte dans le monde plus de canne à sucre que de blé et de riz réunis.', 'En el mundo se cosecha más caña de azúcar que trigo y arroz juntos.'],
    ['2024 waren es 1,9 Milliarden Tonnen.', 'In 2024 it was 1.9 billion tonnes.', 'En 2024, c’était 1,9 milliard de tonnes.', 'En 2024 fueron 1900 millones de toneladas.'],
  ],
  [
    true,
    ['Sagt ein Schwabe „Fuß“, meint er das ganze Bein.', 'When Swabians say “foot”, they mean the whole leg.', 'Quand un Souabe dit « pied », il parle de toute la jambe.', 'Cuando un suabo dice «pie», se refiere a toda la pierna.'],
    ['Der „Fuaß“ reicht bis zur Hüfte.', 'The “Fuaß” goes all the way up to the hip.', 'Le « Fuaß » monte jusqu’à la hanche.', 'El «Fuaß» llega hasta la cadera.'],
  ],
  [
    false,
    ['„Advent“ bedeutet „Kerzenlicht“.', '“Advent” means “candlelight”.', '« Avent » signifie « lumière des bougies ».', '«Adviento» significa «luz de las velas».'],
    ['Es heißt „Ankunft“, vom lateinischen „adventus“.', 'It means “arrival”, from the Latin “adventus”.', 'Cela veut dire « arrivée », du latin « adventus ».', 'Significa «llegada», del latín «adventus».'],
  ],
  [
    true,
    ['Auf Schwäbisch heißt Marmelade „Gsälz“.', 'In the Swabian dialect, jam is called “Gsälz”.', 'En souabe, la confiture s’appelle « Gsälz ».', 'En suabo, la mermelada se llama «Gsälz».'],
    ['Erdbeermarmelade ist „Bräschdlengsgsälz“.', 'Strawberry jam is “Bräschdlengsgsälz”.', 'La confiture de fraises, c’est « Bräschdlengsgsälz ».', 'La de fresa es «Bräschdlengsgsälz».'],
  ],
  [
    false,
    ['Luftkissenboote können nur auf dem Wasser fahren.', 'Hovercraft can only travel on water.', 'Les aéroglisseurs ne peuvent se déplacer que sur l’eau.', 'Los aerodeslizadores solo pueden ir por el agua.'],
    ['Sie fahren auch über Land, Schlamm und Eis.', 'They also cross land, mud and ice.', 'Ils passent aussi sur la terre, la boue et la glace.', 'También van por tierra, barro y hielo.'],
  ],
  [
    true,
    ['Wer in Freiburg ins Bächle tritt, muss der Sage nach jemanden aus Freiburg heiraten.', 'Legend says that if you step into one of Freiburg’s little street streams, you’ll marry someone from Freiburg.', 'Selon la légende, qui met le pied dans un petit canal de Fribourg-en-Brisgau épousera quelqu’un de la ville.', 'Según la leyenda, quien pisa un canalillo de Friburgo se casará con alguien de la ciudad.'],
    ['Also gut aufpassen, wo ihr hintretet.', 'So watch your step.', 'Alors, regardez où vous marchez.', 'Así que cuidado con dónde pisáis.'],
  ],
  [
    false,
    ['In der Bibel stehen Ochs und Esel an der Krippe.', 'In the Bible, an ox and a donkey stand by the manger.', 'Dans la Bible, un bœuf et un âne se tiennent près de la crèche.', 'En la Biblia, un buey y una mula están junto al pesebre.'],
    ['In der Weihnachtsgeschichte kommen sie nicht vor, sie kamen später dazu.', 'They aren’t in the Christmas story, they were added later.', 'Ils ne figurent pas dans le récit de Noël, ils ont été ajoutés plus tard.', 'No aparecen en el relato de la Navidad; se añadieron después.'],
  ],
  [
    false,
    ['Braune Eier sind gesünder als weiße.', 'Brown eggs are healthier than white ones.', 'Les œufs bruns sont meilleurs pour la santé que les blancs.', 'Los huevos morenos son más sanos que los blancos.'],
    ['Die Schalenfarbe macht beim Nährwert keinen Unterschied.', 'Shell colour makes no difference to nutrition.', 'La couleur de la coquille ne change rien à la valeur nutritive.', 'El color de la cáscara no cambia el valor nutritivo.'],
  ],
  [
    true,
    ['Das Nationaltier von Schottland ist das Einhorn.', 'Scotland’s national animal is the unicorn.', 'L’animal national de l’Écosse est la licorne.', 'El animal nacional de Escocia es el unicornio.'],
    ['Es ist schon lange ein Wappentier.', 'It has long been a heraldic animal there.', 'Elle y est un animal héraldique depuis longtemps.', 'Es un animal heráldico desde hace siglos.'],
  ],
  [
    true,
    ['An den Ohrläppchen eines Huhns erkennt man oft, welche Farbe seine Eier haben.', 'A hen’s earlobes often tell you the colour of its eggs.', 'Les lobes d’oreille d’une poule révèlent souvent la couleur de ses œufs.', 'Los lóbulos de una gallina suelen indicar el color de sus huevos.'],
    ['Rot heißt meist braune Eier, weiß meist weiße.', 'Red usually means brown eggs, white usually white ones.', 'Rouges : souvent des œufs bruns. Blancs : souvent des œufs blancs.', 'Rojos: casi siempre huevos morenos. Blancos: casi siempre blancos.'],
  ],
  [
    true,
    ['Toulouse heißt wegen seiner Ziegel „die rosarote Stadt“.', 'Toulouse is called “the pink city” because of its bricks.', 'Toulouse est appelée « la ville rose » à cause de ses briques.', 'A Toulouse la llaman «la ciudad rosa» por sus ladrillos.'],
    ['Auf Französisch „la ville rose“.', 'In French, “la ville rose”.', 'La brique de terre cuite y est le matériau traditionnel.', 'En francés, «la ville rose».'],
  ],
  [
    false,
    ['„Grombira“ sind auf Schwäbisch Birnen.', 'In Swabian, “Grombira” are pears.', 'En souabe, les « Grombira » sont des poires.', 'En suabo, las «Grombira» son peras.'],
    ['Es sind Kartoffeln, wörtlich Grundbirnen.', 'They are potatoes, literally “ground pears”.', 'Ce sont des pommes de terre, mot à mot « poires de terre ».', 'Son patatas, literalmente «peras de tierra».'],
  ],
  [
    false,
    ['Die Weisen brachten Gold, Weihrauch und Honig.', 'The wise men brought gold, frankincense and honey.', 'Les mages ont apporté de l’or, de l’encens et du miel.', 'Los Reyes Magos llevaron oro, incienso y miel.'],
    ['Es war Myrrhe statt Honig.', 'It was myrrh, not honey.', 'C’était de la myrrhe, pas du miel.', 'Era mirra, no miel.'],
  ],
  [
    false,
    ['Das Blut in den Venen ist blau.', 'The blood in your veins is blue.', 'Le sang dans les veines est bleu.', 'La sangre de las venas es azul.'],
    ['Es ist dunkelrot, nur durch die Haut wirkt es blau.', 'It’s dark red and only looks blue through the skin.', 'Il est rouge foncé et ne paraît bleu qu’à travers la peau.', 'Es rojo oscuro y solo parece azul a través de la piel.'],
  ],
  [
    true,
    ['Das genaue Geburtsdatum von Jesus steht nicht in der Bibel.', 'The Bible doesn’t say exactly when Jesus was born.', 'La Bible ne donne pas la date de naissance de Jésus.', 'La Biblia no dice la fecha exacta del nacimiento de Jesús.'],
    ['Der 25. Dezember wurde erst später festgelegt.', '25 December was only settled on later.', 'Le 25 décembre n’a été fixé que plus tard.', 'El 25 de diciembre se fijó más tarde.'],
  ],
]

const PAARE: [a: Text, yearA: number, b: Text, yearB: number][] = [
  [['Eiffelturm', 'Eiffel Tower', 'Tour Eiffel', 'Torre Eiffel'], 1889, ['Coca-Cola', 'Coca-Cola', 'Coca-Cola', 'Coca-Cola'], 1886],
  [['Lego', 'Lego', 'Lego', 'Lego'], 1932, ['Barbie', 'Barbie', 'Barbie', 'Barbie'], 1959],
  [['Scrabble', 'Scrabble', 'Scrabble', 'Scrabble'], 1948, ['Monopoly', 'Monopoly', 'Monopoly', 'Monopoly'], 1935],
  [['Bau der Berliner Mauer', 'Building of the Berlin Wall', 'Construction du mur de Berlin', 'Construcción del Muro de Berlín'], 1961, ['Erste Mondlandung', 'First Moon landing', 'Premiers pas sur la Lune', 'Llegada a la Luna'], 1969],
  [['iPhone', 'iPhone', 'iPhone', 'iPhone'], 2007, ['YouTube', 'YouTube', 'YouTube', 'YouTube'], 2005],
  [['Facebook', 'Facebook', 'Facebook', 'Facebook'], 2004, ['Twitter', 'Twitter', 'Twitter', 'Twitter'], 2006],
  [['PlayStation', 'PlayStation', 'PlayStation', 'PlayStation'], 1994, ['Game Boy', 'Game Boy', 'Game Boy', 'Game Boy'], 1989],
  [['Goldbären von Haribo', 'Haribo gummy bears', 'Oursons Haribo', 'Ositos de Haribo'], 1922, ['Nutella', 'Nutella', 'Nutella', 'Nutella'], 1964],
  [['Erste Fußball-WM', 'First football World Cup', 'Première Coupe du monde de football', 'Primer Mundial de fútbol'], 1930, ['Erste Olympische Spiele der Neuzeit', 'First modern Olympics', 'Premiers Jeux olympiques modernes', 'Primeros Juegos Olímpicos modernos'], 1896],
  [['Universität Oxford', 'Oxford University', 'Université d’Oxford', 'Universidad de Oxford'], 1096, ['Aztekenstadt Tenochtitlan', 'Aztec city of Tenochtitlan', 'Cité aztèque de Tenochtitlan', 'Ciudad azteca de Tenochtitlan'], 1325],
  [['Google', 'Google', 'Google', 'Google'], 1998, ['Erstes Harry-Potter-Buch', 'First Harry Potter book', 'Premier livre Harry Potter', 'Primer libro de Harry Potter'], 1997],
  [['Donald Duck', 'Donald Duck', 'Donald Duck', 'El pato Donald'], 1934, ['Micky Maus', 'Mickey Mouse', 'Mickey', 'Mickey Mouse'], 1928],
  [['Netflix', 'Netflix', 'Netflix', 'Netflix'], 1997, ['Wikipedia', 'Wikipedia', 'Wikipédia', 'Wikipedia'], 2001],
  [['E.T.', 'E.T.', 'E.T.', 'E.T.'], 1982, ['Star Wars', 'Star Wars', 'Star Wars', 'Star Wars'], 1977],
  [['„Jingle Bells“', '“Jingle Bells”', '« Jingle Bells »', '«Jingle Bells»'], 1857, ['„Stille Nacht“', '“Silent Night”', '« Douce nuit »', '«Noche de paz»'], 1818],
  [['Big Ben', 'Big Ben', 'Big Ben', 'Big Ben'], 1859, ['Freiheitsstatue', 'Statue of Liberty', 'Statue de la Liberté', 'Estatua de la Libertad'], 1886],
  [['Euro-Bargeld', 'Euro cash', 'Pièces et billets en euros', 'Monedas y billetes de euro'], 2002, ['Erste SMS', 'First text message', 'Premier SMS', 'Primer SMS'], 1992],
  [['Zauberwürfel', 'Rubik’s Cube', 'Rubik’s Cube', 'Cubo de Rubik'], 1974, ['Super Mario Bros.', 'Super Mario Bros.', 'Super Mario Bros.', 'Super Mario Bros.'], 1985],
  [['„Die Eiskönigin“', '“Frozen”', '« La Reine des neiges »', '«Frozen»'], 2013, ['„Shrek“', '“Shrek”', '« Shrek »', '«Shrek»'], 2001],
  [['McDonald’s', 'McDonald’s', 'McDonald’s', 'McDonald’s'], 1940, ['IKEA', 'IKEA', 'IKEA', 'IKEA'], 1943],
  [['Claas', 'Claas', 'Claas', 'Claas'], 1913, ['Fendt', 'Fendt', 'Fendt', 'Fendt'], 1930],
  [['Landmaschinen-Marke John Deere', 'Farm machinery brand John Deere', 'Marque agricole John Deere', 'Marca agrícola John Deere'], 1837, ['Coca-Cola', 'Coca-Cola', 'Coca-Cola', 'Coca-Cola'], 1886],
  [['Traktor mit Benzinmotor', 'Petrol-powered tractor', 'Tracteur à essence', 'Tractor de gasolina'], 1892, ['Mähdrescher', 'Combine harvester', 'Moissonneuse-batteuse', 'Cosechadora'], 1835],
  [['Moderner Stacheldraht', 'Modern barbed wire', 'Fil barbelé moderne', 'Alambre de espino moderno'], 1874, ['Entdeckung von Zucker in der Rübe', 'Discovery of sugar in beet', 'Découverte du sucre dans la betterave', 'Descubrimiento del azúcar en la remolacha'], 1747],
  [['Motorflug der Brüder Wright', 'Wright brothers’ powered flight', 'Vol motorisé des frères Wright', 'Vuelo a motor de los hermanos Wright'], 1903, ['Traktor mit Benzinmotor', 'Petrol-powered tractor', 'Tracteur à essence', 'Tractor de gasolina'], 1892],
  [['Mendels Erbsen-Versuche veröffentlicht', 'Mendel’s pea experiments published', 'Publication des expériences de Mendel sur les pois', 'Publicación de los experimentos de Mendel con guisantes'], 1866, ['Harley-Davidson', 'Harley-Davidson', 'Harley-Davidson', 'Harley-Davidson'], 1903],
  [['Kloster Wald gegründet', 'Wald Abbey founded', 'Fondation de l’abbaye de Wald', 'Fundación de la abadía de Wald'], 1212, ['Baubeginn am Kölner Dom', 'Cologne Cathedral begun', 'Début de la cathédrale de Cologne', 'Inicio de la catedral de Colonia'], 1248],
  [['Canal du Midi bei Toulouse', 'Canal du Midi near Toulouse', 'Canal du Midi, près de Toulouse', 'Canal du Midi, cerca de Toulouse'], 1681, ['Universität Freiburg', 'University of Freiburg', 'Université de Fribourg-en-Brisgau', 'Universidad de Friburgo'], 1457],
  [['Erster Flug der Concorde', 'First Concorde flight', 'Premier vol du Concorde', 'Primer vuelo del Concorde'], 1969, ['Airbus', 'Airbus', 'Airbus', 'Airbus'], 1970],
  [['Eiserne Lunge im Krankenhaus', 'Iron lung in hospital', 'Poumon d’acier à l’hôpital', 'Pulmón de acero en un hospital'], 1928, ['Stethoskop', 'Stethoscope', 'Stéthoscope', 'Estetoscopio'], 1816],
  [['Glasgow-Koma-Skala', 'Glasgow Coma Scale', 'Échelle de Glasgow', 'Escala de Glasgow'], 1974, ['Intensivstation in Kopenhagen', 'Intensive care unit in Copenhagen', 'Unité de soins intensifs à Copenhague', 'Unidad de cuidados intensivos en Copenhague'], 1953],
  [['Kölnisch Wasser', 'Eau de Cologne', 'Eau de Cologne', 'Agua de Colonia'], 1709, ['Cannstatter Volksfest in Stuttgart', 'Cannstatt beer festival in Stuttgart', 'Fête de la bière de Cannstatt à Stuttgart', 'Fiesta de la cerveza de Cannstatt en Stuttgart'], 1818],
  [['Kölner Dom fertig', 'Cologne Cathedral finished', 'Cathédrale de Cologne achevée', 'Catedral de Colonia terminada'], 1880, ['Schauinslandbahn in Freiburg', 'Schauinsland cable car in Freiburg', 'Téléphérique du Schauinsland à Fribourg-en-Brisgau', 'Teleférico del Schauinsland en Friburgo'], 1930],
  [['Erstes Luftkissenboot', 'First air cushion boat', 'Premier bateau à coussin d’air', 'Primer barco con colchón de aire'], 1915, ['Motorflug der Brüder Wright', 'Wright brothers’ powered flight', 'Vol motorisé des frères Wright', 'Vuelo a motor de los hermanos Wright'], 1903],
  [['Adventskranz', 'Advent wreath', 'Couronne de l’Avent', 'Corona de Adviento'], 1839, ['„Stille Nacht“', '“Silent Night”', '« Douce nuit »', '«Noche de paz»'], 1818],
  [['Erste lebende Krippe', 'First living nativity scene', 'Première crèche vivante', 'Primer belén viviente'], 1223, ['Gebeine der Heiligen Drei Könige in Köln', 'Bones of the three kings in Cologne', 'Ossements des Rois mages à Cologne', 'Restos de los Reyes Magos en Colonia'], 1164],
  [['Bachs Weihnachtsoratorium', 'Bach’s Christmas Oratorio', 'Oratorio de Noël de Bach', 'Oratorio de Navidad de Bach'], 1734, ['Händels „Messias“', 'Handel’s “Messiah”', '« Le Messie » de Haendel', '«El Mesías» de Händel'], 1741],
  [['Luthers 95 Thesen', 'Luther’s 95 Theses', 'Les 95 thèses de Luther', 'Las 95 tesis de Lutero'], 1517, ['Gutenberg-Bibel', 'Gutenberg Bible', 'Bible de Gutenberg', 'Biblia de Gutenberg'], 1455],
  [['„O Tannenbaum“ als Weihnachtslied', '“O Christmas Tree” as a carol', '« Mon beau sapin », version allemande', '«O Tannenbaum» como villancico'], 1824, ['„O du fröhliche“', 'German carol “O du fröhliche”', 'Chant allemand « O du fröhliche »', 'Villancico alemán «O du fröhliche»'], 1816],
]

const ZAHLEN: [question: Text, value: number, unit: string][] = [
  [['Wie viele Knochen hat ein erwachsener Mensch?', 'How many bones does an adult human have?', 'Combien d’os a un être humain adulte ?', '¿Cuántos huesos tiene una persona adulta?'], 206, ''],
  [['Wie viele Tasten hat ein normales Klavier?', 'How many keys does a standard piano have?', 'Combien de touches a un piano standard ?', '¿Cuántas teclas tiene un piano normal?'], 88, ''],
  [['Wie viele Mitgliedsstaaten haben die Vereinten Nationen?', 'How many member states does the United Nations have?', 'Combien d’États membres comptent les Nations unies ?', '¿Cuántos Estados miembros tienen las Naciones Unidas?'], 193, ''],
  [['Wie weit ist der Mond im Durchschnitt von der Erde entfernt?', 'How far is the Moon from the Earth on average?', 'À quelle distance moyenne de la Terre se trouve la Lune ?', '¿A qué distancia media de la Tierra está la Luna?'], 384400, 'km'],
  [['Wie viele Folgen hat die Serie „Friends“?', 'How many episodes of “Friends” are there?', 'Combien d’épisodes compte la série « Friends » ?', '¿Cuántos episodios tiene la serie «Friends»?'], 236, ''],
  [['Wie viele Meter lang ist ein Marathon?', 'How many metres long is a marathon?', 'Combien de mètres fait un marathon ?', '¿Cuántos metros mide un maratón?'], 42195, 'm'],
  [['Wie viele Zeitzonen hat Russland?', 'How many time zones does Russia have?', 'Combien de fuseaux horaires a la Russie ?', '¿Cuántas zonas horarias tiene Rusia?'], 11, ''],
  [['Wie lang ist die Chinesische Mauer mit allen Abschnitten?', 'How long is the Great Wall of China including all its sections?', 'Quelle est la longueur de la Grande Muraille de Chine, toutes sections comprises ?', '¿Cuánto mide la Gran Muralla china con todos sus tramos?'], 21196, 'km'],
  [['Wie viele Jahre alt wurde der älteste Mensch, dessen Alter belegt ist?', 'How old was the oldest person whose age has been verified?', 'À quel âge est morte la personne la plus âgée jamais attestée ?', '¿Cuántos años vivió la persona más longeva documentada?'], 122, ''],
  [['In welcher Tiefe liegt das Wrack der Titanic ungefähr?', 'Roughly how deep does the wreck of the Titanic lie?', 'À quelle profondeur environ repose l’épave du Titanic ?', '¿A qué profundidad aproximada están los restos del Titanic?'], 3800, 'm'],
  [['Wie lang war die Titanic?', 'How long was the Titanic?', 'Quelle était la longueur du Titanic ?', '¿Cuánto medía de largo el Titanic?'], 269, 'm'],
  [['Wie tief ist die tiefste Stelle im Meer ungefähr?', 'Roughly how deep is the deepest point in the ocean?', 'Quelle est à peu près la profondeur du point le plus profond des océans ?', '¿Qué profundidad aproximada tiene el punto más hondo del océano?'], 10935, 'm'],
  [['In wie vielen Tagen umrundet der Merkur die Sonne?', 'How many days does Mercury take to orbit the Sun?', 'En combien de jours Mercure fait-elle le tour du Soleil ?', '¿Cuántos días tarda Mercurio en dar la vuelta al Sol?'], 88, ''],
  [['Wie viele Menschen waren bei den Apollo-Missionen auf dem Mond?', 'How many people walked on the Moon during the Apollo missions?', 'Combien de personnes ont marché sur la Lune pendant les missions Apollo ?', '¿Cuántas personas pisaron la Luna en las misiones Apolo?'], 12, ''],
  [['Wie viele Monate dauert die Schwangerschaft eines Elefanten ungefähr?', 'Roughly how many months does an elephant’s pregnancy last?', 'Combien de mois environ dure la gestation d’une éléphante ?', '¿Cuántos meses dura aproximadamente la gestación de una elefanta?'], 22, ''],
  [['Wie breit ist ein Fußballtor innen?', 'How wide is a football goal on the inside?', 'Quelle est la largeur intérieure d’un but de football ?', '¿Cuánto mide de ancho por dentro una portería de fútbol?'], 732, 'cm'],
  [['In welcher Höhe hängt ein Basketballkorb?', 'How high is a basketball hoop?', 'À quelle hauteur se trouve un panier de basket ?', '¿A qué altura está una canasta de baloncesto?'], 305, 'cm'],
  [['Wie viele Zimmer hat der Buckingham-Palast?', 'How many rooms does Buckingham Palace have?', 'Combien de pièces compte le palais de Buckingham ?', '¿Cuántas habitaciones tiene el palacio de Buckingham?'], 775, ''],
  [['Wie groß war der größte Mensch, dessen Größe belegt ist?', 'How tall was the tallest person ever measured?', 'Combien mesurait la personne la plus grande jamais mesurée ?', '¿Cuánto medía la persona más alta jamás medida?'], 272, 'cm'],
  [['Wie viele Geschenke gibt es im Lied „The Twelve Days of Christmas“ insgesamt?', 'How many gifts are given in total in “The Twelve Days of Christmas”?', 'Combien de cadeaux y a-t-il au total dans la chanson « The Twelve Days of Christmas » ?', '¿Cuántos regalos hay en total en la canción «The Twelve Days of Christmas»?'], 364, ''],
  [['Wie viele Tage ist eine Kuh im Schnitt trächtig?', 'How many days is a cow pregnant on average?', 'Combien de jours dure en moyenne la gestation d’une vache ?', '¿Cuántos días dura de media la gestación de una vaca?'], 283, ''],
  [['Nach wie vielen Tagen schlüpft ein Küken ungefähr?', 'After roughly how many days does a chick hatch?', 'Au bout de combien de jours environ un poussin éclot-il ?', '¿Al cabo de cuántos días aproximadamente nace un pollito?'], 21, ''],
  [['Wie viele Tage ist ein Schwein im Schnitt trächtig?', 'How many days is a pig pregnant on average?', 'Combien de jours dure en moyenne la gestation d’une truie ?', '¿Cuántos días dura de media la gestación de una cerda?'], 113, ''],
  [['Wie viele Millionen Tonnen Weizen wurden 2024 weltweit geerntet?', 'How many million tonnes of wheat were harvested worldwide in 2024?', 'Combien de millions de tonnes de blé ont été récoltées dans le monde en 2024 ?', '¿Cuántos millones de toneladas de trigo se cosecharon en el mundo en 2024?'], 798, ''],
  [['Wie viele Millionen Tonnen Kartoffeln wurden 2024 weltweit geerntet?', 'How many million tonnes of potatoes were harvested worldwide in 2024?', 'Combien de millions de tonnes de pommes de terre ont été récoltées dans le monde en 2024 ?', '¿Cuántos millones de toneladas de patatas se cosecharon en el mundo en 2024?'], 390, ''],
  [['In welchem Jahr wurde John Deere gegründet?', 'In what year was John Deere founded?', 'En quelle année John Deere a-t-elle été fondée ?', '¿En qué año se fundó John Deere?'], 1837, 'year'],
  [['Wie hoch ist der Turm des Freiburger Münsters?', 'How tall is the tower of Freiburg Minster?', 'Quelle est la hauteur de la tour de la cathédrale de Fribourg-en-Brisgau ?', '¿Cuánto mide la torre de la catedral de Friburgo?'], 116, 'm'],
  [['Wie hoch ist der Schauinsland, der Hausberg von Freiburg?', 'How high is the Schauinsland, Freiburg’s local mountain?', 'Quelle est l’altitude du Schauinsland, la montagne de Fribourg-en-Brisgau ?', '¿Qué altura tiene el Schauinsland, la montaña de Friburgo?'], 1284, 'm'],
  [['Wie viele Jahre lagen zwischen Baubeginn und Fertigstellung des Kölner Doms?', 'How many years passed between starting and finishing Cologne Cathedral?', 'Combien d’années se sont écoulées entre le début et la fin de la construction de la cathédrale de Cologne ?', '¿Cuántos años pasaron entre el inicio y el final de las obras de la catedral de Colonia?'], 632, ''],
  [['Wie viele Stufen führen auf den Turm des Ulmer Münsters?', 'How many steps lead up the tower of Ulm Minster?', 'Combien de marches mènent en haut de la tour de la cathédrale d’Ulm ?', '¿Cuántos escalones tiene la torre de la catedral de Ulm?'], 768, ''],
  [['Wie hoch liegt die Gemeinde Wald im Landkreis Sigmaringen?', 'How high above sea level is the village of Wald near Sigmaringen?', 'À quelle altitude se trouve la commune de Wald, près de Sigmaringen ?', '¿A qué altitud está el municipio de Wald, cerca de Sigmaringen?'], 657, 'm'],
  [['In welchem Jahr wurde das Kloster Wald im Landkreis Sigmaringen gegründet?', 'In what year was Wald Abbey near Sigmaringen founded?', 'En quelle année l’abbaye de Wald, près de Sigmaringen, a-t-elle été fondée ?', '¿En qué año se fundó la abadía de Wald, cerca de Sigmaringen?'], 1212, 'year'],
  [['Wie tief ist der Zürichsee an der tiefsten Stelle?', 'How deep is Lake Zurich at its deepest point?', 'Quelle est la profondeur maximale du lac de Zurich ?', '¿Qué profundidad máxima tiene el lago de Zúrich?'], 136, 'm'],
  [['Wie lang ist der Canal du Midi, der in Toulouse beginnt?', 'How long is the Canal du Midi, which starts in Toulouse?', 'Quelle est la longueur du canal du Midi, qui part de Toulouse ?', '¿Cuánto mide el Canal du Midi, que empieza en Toulouse?'], 240, 'km'],
  [['Wie viel Prozent der Menschen bekommen im Leben ungefähr Krampfadern?', 'Roughly what percentage of people get varicose veins during their lives?', 'Quel pourcentage des gens environ ont des varices au cours de leur vie ?', '¿Qué porcentaje aproximado de la gente tiene varices a lo largo de su vida?'], 30, '%'],
  [['Wie viel Prozent unseres Blutes sind ungefähr in den Venen?', 'Roughly what percentage of our blood is in the veins?', 'Quel pourcentage de notre sang environ se trouve dans les veines ?', '¿Qué porcentaje aproximado de nuestra sangre está en las venas?'], 70, '%'],
  [['Was ist der höchste Wert auf der Glasgow-Koma-Skala?', 'What is the highest score on the Glasgow Coma Scale?', 'Quel est le score le plus élevé de l’échelle de Glasgow ?', '¿Cuál es la puntuación más alta de la escala de Glasgow?'], 15, ''],
  [['In welchem Jahr eröffnete in Kopenhagen eine der ersten Intensivstationen der Welt?', 'In what year did one of the world’s first intensive care units open in Copenhagen?', 'En quelle année l’une des premières unités de soins intensifs du monde a-t-elle ouvert à Copenhague ?', '¿En qué año abrió en Copenhague una de las primeras unidades de cuidados intensivos del mundo?'], 1953, 'year'],
  [['Wie viele Passagiere passten auf die größte Luftkissenfähre am Ärmelkanal?', 'How many passengers fitted on the largest English Channel hovercraft?', 'Combien de passagers le plus grand aéroglisseur de la Manche pouvait-il transporter ?', '¿Cuántos pasajeros cabían en el mayor aerodeslizador del canal de la Mancha?'], 418, ''],
  [['Wie viele Bücher hat die katholische Bibel?', 'How many books are in the Catholic Bible?', 'Combien de livres compte la Bible catholique ?', '¿Cuántos libros tiene la Biblia católica?'], 73, ''],
  [['Wie viele Psalmen stehen in der Bibel?', 'How many psalms are there in the Bible?', 'Combien de psaumes y a-t-il dans la Bible ?', '¿Cuántos salmos hay en la Biblia?'], 150, ''],
  [['Wie viele Bücher hat das Neue Testament?', 'How many books are in the New Testament?', 'Combien de livres compte le Nouveau Testament ?', '¿Cuántos libros tiene el Nuevo Testamento?'], 27, ''],
  [['In wie viele Sprachen wurde „Stille Nacht“ ungefähr übersetzt?', 'Into roughly how many languages has “Silent Night” been translated?', 'En combien de langues environ « Douce nuit » a-t-elle été traduite ?', '¿A cuántos idiomas se ha traducido aproximadamente «Noche de paz»?'], 301, ''],
  [['Wie hoch ist der Petersdom in Rom?', 'How tall is St Peter’s Basilica in Rome?', 'Quelle est la hauteur de la basilique Saint-Pierre de Rome ?', '¿Cuánto mide de alto la basílica de San Pedro de Roma?'], 137, 'm'],
  [['In welchem Jahr gab es die erste lebende Krippe?', 'In what year was the first living nativity scene?', 'En quelle année a eu lieu la première crèche vivante ?', '¿En qué año se hizo el primer belén viviente?'], 1223, 'year'],
  [['In welchem Jahr entstand der Adventskranz?', 'In what year was the Advent wreath invented?', 'En quelle année la couronne de l’Avent est-elle née ?', '¿En qué año nació la corona de Adviento?'], 1839, 'year'],
  [['Wie lang ist der Dreikönigenschrein im Kölner Dom?', 'How long is the Shrine of the Three Kings in Cologne Cathedral?', 'Quelle est la longueur de la châsse des Rois mages dans la cathédrale de Cologne ?', '¿Cuánto mide de largo el relicario de los Reyes Magos de la catedral de Colonia?'], 220, 'cm'],
  [['In welchem Jahr starb der heilige Nikolaus der Überlieferung nach?', 'In what year did Saint Nicholas die, according to tradition?', 'En quelle année saint Nicolas est-il mort, selon la tradition ?', '¿En qué año murió san Nicolás según la tradición?'], 343, 'year'],
]

const LOCALES = ['de-DE', 'en-GB', 'fr-FR', 'es-ES']
const OR: Text = ['oder', 'or', 'ou', 'o']
const FIRST: Text = ['Zuerst', 'First', 'D’abord ', 'Primero']
const THEN: Text = ['danach', 'then', 'puis', 'después']

export const FAKTEN: Quiz[] = AUSSAGEN.map(([isTrue, question, why]) => ({
  question,
  answer: each((i) => `${(isTrue ? TRUE : FALSE)[i]} ${why[i]}`),
}))

export const ZUERST: Quiz[] = PAARE.map(([a, yearA, b, yearB]) => {
  const [first, year, second, later] = yearA < yearB ? [a, yearA, b, yearB] : [b, yearB, a, yearA]
  return {
    question: each((i) => `${i === 3 ? '¿' : ''}${a[i]} ${OR[i]} ${b[i]}${i === 2 ? ' ?' : '?'}`),
    answer: each((i) => `${FIRST[i]}: ${first[i]} (${year}), ${THEN[i]}: ${second[i]} (${later})`),
  }
})

export const NAEHER: Quiz[] = ZAHLEN.map(([question, value, unit]) => ({
  question,
  answer: each((i) => (unit === 'year' ? String(value) : `${value.toLocaleString(LOCALES[i])} ${unit}`.trim())),
}))
