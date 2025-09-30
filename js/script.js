document.addEventListener('DOMContentLoaded', function () {
  // centre approximatif pour Auvergne-Rhône-Alpes (Lyon)
  const map = L.map('map').setView([45.75, 4.85], 8); //memes doonnées de basse du zoom pour le bouton de reinitialisation.

  // layers (OpenStreetMap)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 20,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
  //  fonds de carte ---
  //pour que l'utilisateur puisse changer l'esthétique de la carte (ne marche pas)
    var osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { //fond classique
        maxZoom: 20,//niveau de zoom max
        attribution: '&copy; OpenStreetMap contributors'//crédits
    });

    var toner = L.tileLayer('https://stamen-tiles.a.ssl.fastly.net/toner/{z}/{x}/{y}.png', {
        maxZoom: 20,
        attribution: 'Map tiles by Stamen Design'
    });

    var watercolor = L.tileLayer('https://stamen-tiles.a.ssl.fastly.net/watercolor/{z}/{x}/{y}.jpg', {
        maxZoom: 20,
        attribution: 'Map tiles by Stamen Design'
    });

    // fond affiché par défaut
    osm.addTo(map);
// marker personnalisé pour chaque catégorie de la carte changer les noms
  var ROUGEicon = L.icon({
    iconUrl: 'images/violet.png',
    iconSize: [32, 40], // taille
    iconAnchor: [16, 32], 
    popupAnchor: [0, -32] 
});
  var BLEUicon = L.icon({
    iconUrl: 'images/rose.png',
    iconSize: [32, 40], // taille
    iconAnchor: [16, 32], // point precis
    popupAnchor: [0, -32] 
});
// lieu des cinémas en villes
var villes = [
    { nom: "PATHE", lat: 44.9339111799292, lon: 4.90107508271926, ville: "Valence" }, 
    { nom: "CINE DOME", lat: 45.756523, lon: 3.143499, ville: "Aubière" },
    { nom: "LES AMBIANCES", lat: 45.7784583605912, lon: 3.08109118048136, ville: "Clermont-Ferrand" },
    { nom: "LES ALIZES", lat: 45.730925191413, lon: 4.91459703225816, ville: "Bron" },
    { nom: "ECULLY CINEMA", lat: 45.7790525717537, lon: 4.77838266436641, ville: "Écully" },
    { nom: "CINEMA GERARD PHILIPE", lat: 45.6972793829644, lon: 4.86970022517958, ville: "Vénissieux" },
    { nom: "ZOLA", lat: 45.7706719154466, lon: 4.87436840577722, ville: "Villeurbanne" },
    { nom: "LE TOBOGGAN", lat: 45.7689175781745, lon: 4.95501026125895, ville: "Décines-Charpieu" },
    { nom: "CINEMA OPERA", lat: 45.7673201795571, lon: 4.83504892204976, ville: "Lyon 1er Arrondissement" },
    { nom: "ASTORIA", lat: 45.7537450884849, lon: 4.88943848073342, ville: "Lyon 3e Arrondissement" },
    { nom: "PATHE VAISE", lat: 45.7658190408188, lon: 4.81182957451305, ville: "Lyon 9e Arrondissement" },
    { nom: "NEMOURS", lat: 45.8982260951326, lon: 6.12379257192701, ville: "Annecy" },
    { nom: "AUDITORIUM DE SEYNOD", lat: 45.889595, lon: 6.101037, ville: "Annecy" },
    { nom: "CINEMA LE RABELAIS", lat: 45.9154315205754, lon: 6.09056106362523, ville: "Annecy" },
    { nom: "CINE ACTUEL MJC", lat: 46.1921411817961, lon: 6.23173853207055, ville: "Annemasse" },
    { nom: "Cinéma STUDIO", lat: 46.197254, lon: 6.238208, ville: "Annemasse" },
    { nom: "UGC CINE CITE PART-DIEU", lat: 45.7620698646868, lon: 4.85462106282754, ville: "Lyon 3e Arrondissement" },
    { nom: "LE SCENARIO", lat: 45.694381, lon: 4.936233, ville: "Saint-Priest" },
    { nom: "SALLE MUNICIPALE", lat: 44.9321145431595, lon: 4.8755621494082, ville: "Guilherand-Granges" },
    { nom: "LUX", lat: 44.9301906837723, lon: 4.89394596423102, ville: "Valence" },
    { nom: "NEF", lat: 45.1906181941417, lon: 5.72351654612908, ville: "Grenoble" },
    { nom: "MEGARAMA JEAN JAURES", lat: 45.4418302937405, lon: 4.38484675912187, ville: "Saint-Étienne" },
    { nom: "LE PARIS", lat: 45.774394, lon: 3.08166, ville: "Clermont-Ferrand" },
    { nom: "CINE CAPITOLE", lat: 45.7761367794871, lon: 3.08138079430734, ville: "Clermont-Ferrand" },
    { nom: "LE RIO", lat: 45.8036230100902, lon: 3.1085440631106, ville: "Clermont-Ferrand" },
    { nom: "CINE MOURGUET", lat: 45.7359399943403, lon: 4.79996997379772, ville: "Sainte-Foy-lès-Lyon" },
    { nom: "UGC CINE CITE CONFLUENCE", lat: 45.7407412406759, lon: 4.81830421737455, ville: "Lyon 2e Arrondissement" },
    { nom: "PATHE", lat: 45.7587313251007, lon: 4.83498618517748, ville: "Lyon 2e Arrondissement" },
    { nom: "Lumière Bellecour", lat: 45.7574554841229, lon: 4.83559508271896, ville: "Lyon 2e Arrondissement" },
    { nom: "Ugc Part Dieu", lat: 45.759486, lon: 4.846313, ville: "Lyon" },
    { nom: "CINEDUCHERE", lat: 45.7884084372964, lon: 4.80061542798783, ville: "Lyon 9e Arrondissement" },
    { nom: "LE CHALL ENGER", lat: 45.54743501322, lon: 5.98328396922942, ville: "Challes-les-Eaux" },
    { nom: "PATHE CHAMBERY LES HALLES", lat: 45.5665710123735, lon: 5.91832801074456, ville: "Chambéry" },
    { nom: "FORUM CINEMA", lat: 45.5923552227983, lon: 5.9195065386722, ville: "Chambéry" },
    { nom: "PATHE ANNECY", lat: 45.912917, lon: 6.125425, ville: "Annecy" },
    { nom: "MON CINE", lat: 45.1858355114667, lon: 5.74711780063209, ville: "Saint-Martin-d'Hères" },
    { nom: "MEGARAMA CHAVANELLE", lat: 45.4379, lon: 4.395893, ville: "Saint-Étienne" },
    { nom: "CGR CLERMONT FERRAND VAL ARENA", lat: 45.8135384893989, lon: 3.11269219509864, ville: "Clermont-Ferrand" },
    { nom: "Cine Caluire", lat: 45.804798, lon: 4.853092, ville: "Caluire-et-Cuire" },
    { nom: "SALLE MELIES", lat: 45.7979547196523, lon: 4.86692232568425, ville: "Caluire-et-Cuire" },
    { nom: "ESPACE CULTUREL EOLE", lat: 45.7462903990669, lon: 4.72527652091466, ville: "Craponne" },
    { nom: "MAISON DU PEUPLE", lat: 45.703741, lon: 4.823295, ville: "Oullins" },
    { nom: "CINÉ LA MOUCHE", lat: 45.69749208848, lon: 4.79484003550251, ville: "Saint-Genis-Laval" },
    { nom: "PATHE CARRE DE SOIE", lat: 45.7637406154029, lon: 4.92027654953841, ville: "Vaulx-en-Velin" },
    { nom: "Ciné Rillieux", lat: 45.8186199806019, lon: 4.90422100382134, ville: "Rillieux-la-Pape" },
    { nom: "SAINT DENIS", lat: 45.7800532594529, lon: 4.83193869098284, ville: "Lyon 4e Arrondissement" },
    { nom: "CINEMA BELLECOMBE", lat: 45.7658190408188, lon: 4.8659110441077, ville: "Lyon 6e Arrondissement" },
    { nom: "CINE'MALRAUX", lat: 45.5634597608198, lon: 5.92538546648109, ville: "Chambéry" },
    { nom: "ESPACE 300", lat: 45.9021970592053, lon: 6.12847156898441, ville: "Annecy" },
    { nom: "CINEMA MJC NOVEL", lat: 45.9176603752241, lon: 6.13401746394097, ville: "Annecy" },
    { nom: "CINEMA ROUGE ET NOIR", lat: 46.144524189635, lon: 6.0806368974392, ville: "Saint-Julien-en-Genevois" },
    { nom: "LE NAVIRE", lat: 44.9328190958411, lon: 4.89493607749965, ville: "Valence" },
    { nom: "PATHE", lat: 45.1476300134436, lon: 5.71847997164743, ville: "Échirolles" },
    { nom: "LE MELIES", lat: 45.1826551761605, lon: 5.72345530702264, ville: "Grenoble" },
    { nom: "LE MELIES SAINT FRANCOIS", lat: 45.4392402692254, lon: 4.40157869444196, ville: "Saint-Étienne" },
    { nom: "CINE FRANCHEVILLE", lat: 45.73125, lon: 4.765987, ville: "Francheville" },
    { nom: "Les Amphis", lat: 45.7907934931571, lon: 4.91749344748439, ville: "Vaulx-en-Velin" },
    { nom: "CINE-MEYZIEU", lat: 45.7650493487469, lon: 5.00345975745317, ville: "Meyzieu" },
    { nom: "COMOEDIA", lat: 45.7800532594529, lon: 4.83555726974272, ville: "Lyon 7e Arrondissement" },
    { nom: "ASTREE", lat: 45.5664390082283, lon: 5.92281397932424, ville: "Chambéry" },
    { nom: "Espace Culturel", lat: 45.557131, lon: 5.910739, ville: "Jacob-Bellecombette" },
    { nom: "LA TURBINE", lat: 45.904817, lon: 6.100656, ville: "Annecy" },
    { nom: "MEGARAMA", lat: 45.874847, lon: 6.086817, ville: "Annecy" },
    { nom: "LE LAUSSY", lat: 45.1799963748523, lon: 5.79105175060449, ville: "Gières" },
    { nom: "REX", lat: 45.1894942785783, lon: 5.72863969338028, ville: "Grenoble" },
    { nom: "PATHE CHAVANT", lat: 45.1859961970318, lon: 5.73162459946369, ville: "Grenoble" },
    { nom: "CLUB", lat: 45.1871058156167, lon: 5.72242758784038, ville: "Grenoble" },
    { nom: "LA VENCE SCENE", lat: 45.2300890083813, lon: 5.68152352127651, ville: "Saint-Égrève" },
    { nom: "LE MELIES", lat: 45.441645954546, lon: 4.38729425013307, ville: "Saint-Étienne" },
    { nom: "NOUVEL ESPACE CULTUREL", lat: 45.474022, lon: 4.380177, ville: "Saint-Priest-en-Jarez" },
    { nom: "CINE JAUDE", lat: 45.77645, lon: 3.08216, ville: "Clermont-Ferrand" },
    { nom: "LE LEM", lat: 45.7612642053031, lon: 4.76126517220526, ville: "Tassin-la-Demi-Lune" },
    { nom: "LE SCENARIO", lat: 45.694405, lon: 4.936379, ville: "Saint-Priest" },
    { nom: "LE CINEMA", lat: 45.7686030218126, lon: 4.83396836358914, ville: "Lyon 1er Arrondissement" },
    { nom: "Lumière Terreaux", lat: 45.765346937637, lon: 4.83421213679707, ville: "Lyon 1er Arrondissement" },
    { nom: "Lumière Fourmi", lat: 45.7632830863264, lon: 4.84383193665005, ville: "Lyon 3e Arrondissement" },
    { nom: "UGC CINE CITE", lat: 45.7632830863264, lon: 4.85209867215098, ville: "Lyon 6e Arrondissement" },
    { nom: "Saleve", lat: 46.192243, lon: 6.232615, ville: "Annemasse" },
    { nom: "JEAN RENOIR", lat: 46.255796, lon: 5.651795, ville: "Oyonnax" },
    { nom: "LE BORDEAU", lat: 46.2424936202317, lon: 6.02231614998248, ville: "Saint-Genis-Pouilly" },
    { nom: "SALLE D'ANIMATION RURALE", lat: 44.794674, lon: 4.937598, ville: "Portes-lès-Valence" },
    { nom: "LE CINEMA", lat: 44.376008, lon: 4.701762, ville: "Pierrelatte" },
    { nom: "CINE PLANETE", lat: 45.0460868756468, lon: 5.05454820836356, ville: "Romans-sur-Isère" },
    { nom: "Cinéma REX", lat: 45.6148049602884, lon: 4.06764893664634, ville: "Montbrison" },
    { nom: "LE GRAND PALAIS", lat: 46.0377691525392, lon: 4.06420779827641, ville: "Roanne" },
    { nom: "MEGA CGR", lat: 45.683172, lon: 4.766021, ville: "Brignais" },
    { nom: "STUDIO 1600", lat: 46.050618, lon: 6.587273, ville: "Cluses" },
    { nom: "Les Lumières de la Ville", lat: 45.85878, lon: 5.957306, ville: "Rumilly" },
    { nom: "LE FRANCE", lat: 46.3698902866317, lon: 6.48155540990039, ville: "Thonon-les-Bains" },
    { nom: "MEGARAMA", lat: 45.586463, lon: 4.764159, ville: "Givors" },
    { nom: "VOLTAIRE", lat: 46.253781, lon: 6.118753, ville: "Ferney-Voltaire" },
    { nom: "CINEMA L HORLOGE", lat: 45.904072257389, lon: 5.19253846521398, ville: "Meximieux" },
    { nom: "ATMOSPHERE", lat: 46.2585291818779, lon: 5.65478858871111, ville: "Oyonnax" },
    { nom: "KINEPOLIS", lat: 45.5906594153126, lon: 5.27740303471794, ville: "Bourgoin-Jallieu" },
    { nom: "LE QUARTO", lat: 45.396194, lon: 4.281269, ville: "Unieux" },
    { nom: "GERGOVIE", lat: 45.731555, lon: 3.199146, ville: "Cournon-d'Auvergne" },
    { nom: "CINE MODERN", lat: 45.543752, lon: 3.244977, ville: "Issoire" },
    { nom: "Cinéma Arcadia", lat: 45.894648, lon: 3.119978, ville: "Riom" },
    { nom: "CGR VILLEFRANCHE SUR SAONE", lat: 45.9892446612141, lon: 4.72438611586258, ville: "Villefranche-sur-Saône" },
    { nom: "STAR", lat: 45.277554529902, lon: 6.34814333822339, ville: "Saint-Jean-de-Maurienne" },
    { nom: "Cinetoiles", lat: 46.058081, lon: 6.580638, ville: "Cluses" },
    { nom: "CINE MONT BLANC", lat: 45.944805, lon: 6.630005, ville: "Sallanches" },
    { nom: "AMPHI", lat: 46.2090001968554, lon: 5.23021484352695, ville: "Bourg-en-Bresse" },
    { nom: "PALACE", lat: 46.338580957183, lon: 2.60180155843167, ville: "Montluçon" },
    { nom: "CGR MOULINS", lat: 46.56427, lon: 3.339458, ville: "Moulins" },
    { nom: "SALLE DES TEMPLIERS", lat: 44.557962, lon: 4.751413, ville: "Montélimar" },
    { nom: "CINE LUMIERE", lat: 45.0463192272748, lon: 5.05043985652617, ville: "Romans-sur-Isère" },
    { nom: "FELLINI", lat: 45.612006, lon: 5.156182, ville: "Villefontaine" },
    { nom: "ESPACE RENOIR 1", lat: 46.0382513894764, lon: 4.0694832499609, ville: "Roanne" },
    { nom: "CINE DYKE", lat: 45.040387, lon: 3.886089, ville: "Le Puy-en-Velay" },
    { nom: "CINEMA JACQUES PERRIN", lat: 45.8982494069177, lon: 4.43179962013316, ville: "Tarare" },
    { nom: "LES TOILES DU LAC", lat: 45.693031, lon: 5.895383, ville: "Aix-les-Bains" },
    { nom: "LE DOME GAMBETTA", lat: 45.6771520974179, lon: 6.3926463945111, ville: "Albertville" },
    { nom: "Ciné Château", lat: 46.068578, lon: 6.412198, ville: "Bonneville" },
    { nom: "VARIETES", lat: 46.1072071077147, lon: 5.82538864117726, ville: "Valserhône" },
    { nom: "CINEMA LE PATIO", lat: 46.3321722084389, lon: 6.05877701828808, ville: "Gex" },
    { nom: "SALLE LES AUGUSTINS", lat: 45.851393009905, lon: 5.05722098428681, ville: "Montluel" },
    { nom: "ETOILE PALACE", lat: 46.129437, lon: 3.429201, ville: "Vichy" },
    { nom: "CINE THEATRE", lat: 45.0658523383144, lon: 4.83499633252226, ville: "Tournon-sur-Rhône" },
    { nom: "PALACE", lat: 44.5617044695906, lon: 4.7491054313592, ville: "Montélimar" },
    { nom: "NEF", lat: 44.5608564701029, lon: 4.74953974669876, ville: "Montélimar" },
    { nom: "AMPHI", lat: 45.5199759999605, lon: 4.86853807822895, ville: "Vienne" },
    { nom: "PASSRL LES ECRANS", lat: 45.365575, lon: 5.589119, ville: "Voiron" },
    { nom: "CINE CHAPLIN", lat: 45.528846043649, lon: 4.61482885296944, ville: "Rive-de-Gier" },
    { nom: "CINE LEMAN", lat: 46.3530812582623, lon: 6.46756424653821, ville: "Thonon-les-Bains" },
    { nom: "CINE FESTIVAL", lat: 45.9612676311133, lon: 5.356424977731, ville: "Ambérieu-en-Bugey" },
    { nom: "LA  GRENETTE", lat: 46.206273, lon: 5.22595, ville: "Bourg-en-Bresse" },
    { nom: "Cinéma LE NAVIRE", lat: 44.6186187989744, lon: 4.38433103962573, ville: "Aubenas" },
    { nom: "CINE CRISTAL", lat: 44.9244772987917, lon: 2.44224003711214, ville: "Aurillac" },
    { nom: "LE TRAIN CINEMA", lat: 44.8746196312642, lon: 4.88341784955848, ville: "Portes-lès-Valence" },
    { nom: "VARIETES", lat: 45.7495621613027, lon: 5.17493508502091, ville: "Pont-de-Chéruy" },
    { nom: "AUDITORIUM EQUINOXE", lat: 45.5627461502465, lon: 5.44268014094722, ville: "La Tour-du-Pin" },
    { nom: "LE JEU DE PAUME", lat: 45.0729347780302, lon: 5.77214131830829, ville: "Vizille" },
    { nom: "PASS R L", lat: 45.364057, lon: 5.593001, ville: "Voiron" },
    { nom: "MAJESTIC", lat: 45.3896052805311, lon: 4.2899376807223, ville: "Firminy" },
    { nom: "VEO GRAND LUMIERE", lat: 45.472045, lon: 4.505391, ville: "Saint-Chamond" },
    { nom: "LE SINGULIER CINEMA", lat: 46.1058993620835, lon: 4.74806422312097, ville: "Belleville-en-Beaujolais" },
    { nom: "REX", lat: 45.8746932453608, lon: 4.84157930437946, ville: "Neuville-sur-Saône" },
    { nom: "LES 400 COUPS SALLE", lat: 45.989469617165, lon: 4.71678165542091, ville: "Villefranche-sur-Saône" },
    { nom: "VICTORIA", lat: 45.6902151631542, lon: 5.90971461337374, ville: "Aix-les-Bains" },
    { nom: "LE DOME", lat: 45.6762285505022, lon: 6.39243302378629, ville: "Albertville" },
    { nom: "CINE CLUSES", lat: 46.063557, lon: 6.58368, ville: "Cluses" },
    { nom: "LE PARC", lat: 46.066503, lon: 6.314579, ville: "La Roche-sur-Foron" },{ nom: "ARLEQUIN", lat: 45.759249, lon: 5.690752, ville: "Belley" },
    { nom: "LE VIVARAIS 1", lat: 44.7346833904471, lon: 4.59464545338, ville: "Privas" },
    { nom: "7 EME ART", lat: 44.3503804929146, lon: 4.74391881554036, ville: "Saint-Paul-Trois-Châteaux" },
    { nom: "LES MELIES", lat: 45.1556089358793, lon: 5.31841472100022, ville: "Saint-Marcellin" },
    { nom: "Cine Feurs", lat: 45.750204, lon: 4.225091, ville: "Feurs" },
    { nom: "CHANTECLER", lat: 45.7536422287197, lon: 6.41727145796314, ville: "Ugine" },
    { nom: "VOX", lat: 45.9232307588031, lon: 6.86913393302556, ville: "Chamonix-Mont-Blanc" },
    { nom: "EDELWEISS", lat: 45.881671, lon: 6.325794, ville: "Thônes" },
    { nom: "SALLE DES FETES", lat: 44.379202, lon: 4.696224000000029, ville: "Donzère" },
    { nom: "ARLEQUIN", lat: 44.360368, lon: 5.13899, ville: "Nyons" },
    { nom: "CINE GALAURE", lat: 45.176008, lon: 4.816127, ville: "Saint-Vallier" },
    { nom: "LE THEATRE", lat: 44.901927, lon: 5.786028, ville: "La Mure" },
    { nom: "JEAN RENOIR", lat: 45.4319889482151, lon: 6.02012795119894, ville: "Pontcharra" },
    { nom: "LE DIAMANT", lat: 45.5364564750249, lon: 5.6709405569985, ville: "Le Pont-de-Beauvoisin" },
    { nom: "LE MONACO", lat: 45.8557289333662, lon: 3.54763331119238, ville: "Thiers" },
    { nom: "LE COEUR D'OR", lat: 45.622605, lon: 6.777587, ville: "Bourg-Saint-Maurice" },
    { nom: "MAISON POUR TOUS", lat: 46.153096, lon: 6.238556, ville: "Reignier-Ésery" },
    { nom: "NACELLES", lat: 45.242757, lon: 4.670325, ville: "Annonay" },
    { nom: "BEL' DONNE", lat: 45.394059, lon: 6.075331, ville: "Allevard" },
    { nom: "Cine Feurs", lat: 45.743661, lon: 4.225721, ville: "Feurs" },
    { nom: "PARIS", lat: 45.292071, lon: 3.387558, ville: "Brioude" },
    { nom: "CINEMA JEAN CARMET", lat: 45.616568, lon: 4.675055, ville: "Mornant" },
    { nom: "L ESPACE", lat: 46.302008, lon: 6.310919, ville: "Douvaine" },
    { nom: "DELTA", lat: 45.0339920428796, lon: 3.09531127381519, ville: "Saint-Flour" },
    { nom: "ESPACE(S)", lat: 44.7541794217144, lon: 4.82459867044503, ville: "Loriol-sur-Drôme" },
    { nom: "PARADISO", lat: 45.2970323397719, lon: 5.48323183945618, ville: "Tullins" },
    { nom: "LA CAPITELLE", lat: 45.284509, lon: 4.176668, ville: "Monistrol-sur-Loire" },
    { nom: "CHARLIE CHAPLIN", lat: 45.500407, lon: 6.048642, ville: "Montmélian" },
    { nom: "SALLE DES FETES", lat: 45.871817, lon: 4.913437, ville: "Miribel" },
    { nom: "REX", lat: 45.3710851784257, lon: 4.79693238597225, ville: 
    "Le Péage-de-Roussillon" },
    { nom: "SALLE PINATEL", lat: 45.4461340776378, lon: 4.33622170968937, ville: "Saint-Genest-Lerpt" },
    { nom: "SALLE DES FETES", lat: 45.941027, lon: 6.035993, ville: "Sillingy" },
    { nom: "CINEMA LA PASSERELLE", lat: 45.94045500000001, lon: 4.77174500000001, ville: "Trévoux" },
    { nom: "ESPACE ARAGON", lat: 45.2382590006905, lon: 5.88891110538938, ville: "Villard-Bonnot" },
    { nom: "LE CAP", lat: 45.296452, lon: 5.636354, ville: "Voreppe" },
    { nom: "Cinema de Divonne", lat: 46.3578437226567, lon: 6.13873288906982, ville: "Divonne-les-Bains" },
    { nom: "CINEMA LES QUINCONCES", lat: 44.655637, lon: 4.36656, ville: "Vals-les-Bains" },
    { nom: "L'OPSIS", lat: 45.434822, lon: 4.32352, ville: "Roche-la-Molière" },
    { nom: "AURECINEMA", lat: 45.3702370782674, lon: 4.19896827745528, ville: "Aurec-sur-Loire" },
    { nom: "ALPHA", lat: 45.7804417498195, lon: 4.73964295042633, ville: "Charbonnières-les-Bains" },
    { nom: "LE STRAPONTIN", lat: 45.809747, lon: 4.596802, ville: "Sain-Bel" },
    { nom: "PANORAMIC", lat: 45.8547397947897, lon: 6.61521418958039, ville: "Megève" },
    { nom: "CINE LAUDON", lat: 45.832006, lon: 6.161597, ville: "Saint-Jorioz" },
    { nom: "Cinéma \"Le Grand Rex\"", lat: 45.375565, lon: 4.791702, ville: "Le Péage-de-Roussillon" },
    { nom: "REGAIN", lat: 44.5507747250483, lon: 4.68156607745399, ville: "Le Teil" },
    { nom: "FAMILY CINÉMA", lat: 45.5106791037247, lon: 4.2623977398233, ville: "Saint-Just-Saint-Rambert" },
    { nom: "CENTRE CULTUREL COMMUNAL LE SOU", lat: 45.482487, lon: 4.429981, ville: "La Talaudière" },
    { nom: "JEANNE D'ARC", lat: 45.8773449899901, lon: 4.711575076417, ville: "Chazay-d'Azergues" },
    { nom: "CINEVAL", lat: 45.736994, lon: 4.657674, ville: "Vaugneray" },
    { nom: "LE COLISEE", lat: 45.5912095466512, lon: 4.31666246800092, ville: "Saint-Galmier" },
    { nom: "AQUEDUC", lat: 45.810538, lon: 4.754801, ville: "Dardilly" },
    { nom: "PATHE", lat: 46.1392314145127, lon: 6.12474530753127, ville: "Archamps" },
    { nom: "ROYAL", lat: 46.4001325645196, lon: 6.59552040611062, ville: "Évian-les-Bains" },
    { nom: "ESPACE CULTUREL DE POISY", lat: 45.926109, lon: 6.070757, ville: "Poisy" }
]; 

var campagne = [
    { nom: "LE QUAI DES ARTS", lat: 45.390497, lon: 3.946964, ville: "Usson-en-Forez" },
    { nom: "FANNY", lat: 45.415068, lon: 6.357553, ville: "Saint François Longchamp" },
    { nom: "CASSE MASSION", lat: 45.217522, lon: 6.343043, ville: "Albiez-Montrond" },
    { nom: "SALLE DE LA CANTINE", lat: 45.7269327, lon: 3.8349293, ville: "Chalmazel-Jeansagnière" },
    { nom: "SALLE POLYVALENTE", lat: 45.71712, lon: 3.633074, ville: "Augerolles" },
    { nom: "SALLE DU TISSAGE", lat: 44.807704, lon: 4.628561, ville: "Les Ollières-sur-Eyrieux" },
    { nom: "LE FOYER", lat: 44.482369, lon: 4.255896, ville: "Rosières" },
    { nom: "LE CAIRN", lat: 45.128093, lon: 5.589034, ville: "Lans-en-Vercors" },
    { nom: "Auditorium", lat: 45.3972004711326, lon: 6.56649050677831, ville: "Les Allues" },
    { nom: "LE MOTTARET", lat: 45.404713, lon: 6.578019, ville: "Les Allues" },
    { nom: "STUDIO", lat: 45.46071, lon: 6.441929, ville: "Les Avanchers-Valmorel" },
    { nom: "SALLE DE LA CHAUDANNE", lat: 45.717264, lon: 6.575641, ville: "Beaufort" },
    { nom: "LES FLOCONS", lat: 45.323346, lon: 6.538468, ville: "Les Belleville" },
    { nom: "Le Chouca", lat: 46.042963, lon: 6.631059, ville: "Arâches-la-Frasse" },
    { nom: "LES RHODOS", lat: 45.935346, lon: 6.473902, ville: "Le Grand-Bornand" },
    { nom: "SALLE LES CHAVANNES", lat: 46.174778, lon: 6.496059, ville: "Onnion" },
    { nom: "CINE CARROZ", lat: 46.015937, lon: 6.640629, ville: "Arâches-la-Frasse" },
    { nom: "SALLE COMMUNALE", lat: 46.245266, lon: 5.347704, ville: "Meillonnas" },
    { nom: "SALLE DES FETES", lat: 46.36675, lon: 5.996859, ville: "Mijoux" },
    { nom: "LE FOYER", lat: 45.120045, lon: 4.534213, ville: "Lalouvesc" },
    { nom: "Le Foyer", lat: 44.453436, lon: 4.339659, ville: "Labeaume" },
    { nom: "SALLE ELOI VILLE", lat: 44.833366, lon: 5.59397, ville: "Saint-Martin-de-Clelles" },
    { nom: "LE SCHUSS", lat: 45.111573, lon: 5.875976, ville: "Chamrousse" },
    { nom: "FOYER RURAL", lat: 45.512152, lon: 2.93212, ville: "Besse-et-Saint-Anastaise" },
    { nom: "SALLE DES FETES", lat: 45.583013, lon: 3.621912, ville: "Saint-Amant-Roche-Savine" },
    { nom: "RHODO", lat: 45.454122, lon: 6.692461, ville: "Champagny-en-Vanoise" },
    { nom: "LES ECRINS", lat: 45.508685, lon: 6.679705, ville: "La Plagne Tarentaise" },
    { nom: "L ATMOSPHERE SALLE A PREJEAN", lat: 45.5997625723619, lon: 5.63338925241143, ville: "Saint-Genix-les-Villages" },
    { nom: "CHANTELOUVE", lat: 45.302343, lon: 6.947815, ville: "Val-Cenis" },
    { nom: "MORCLAN 2OOO", lat: 46.278127, lon: 6.859481, ville: "Châtel" },
    { nom: "LE PARNAL", lat: 45.99595, lon: 6.239124, ville: "Fillière" },
    { nom: "CINE 7", lat: 44.45106, lon: 4.346553, ville: "Labeaume" },
    { nom: "COUR DE L'ECOLE", lat: 44.368236, lon: 4.268552, ville: "Beaulieu" },
    { nom: "LES ECRINS", lat: 45.037556, lon: 6.081406, ville: "Auris" },
    { nom: "LE SCIALET", lat: 44.900658, lon: 5.555056, ville: "Gresse-en-Vercors" },
    { nom: "LE CLOS", lat: 45.1750733, lon: 5.540751, ville: "Autrans-Méaudre en Vercors" },
    { nom: "CINEMA DE VAUJANY", lat: 45.1577104502089, lon: 6.07863098009001, ville: "Vaujany" },
    { nom: "CHATEAU DE PLUVY", lat: 45.640438, lon: 4.467393, ville: "Pomeys" },
    { nom: "Megarama Le Tremplin", lat: 45.411405, lon: 6.633802, ville: "Courchevel" },
    { nom: "LES AIGUILLES", lat: 45.214928, lon: 6.260483, ville: "Saint-Jean-d'Arves" },
    { nom: "LA RAMASSE", lat: 45.285761, lon: 6.879713, ville: "Val-Cenis" },
    { nom: "LE CRIOU", lat: 46.0819758, lon: 6.7271334, ville: "Samoëns" },
    { nom: "THEATRE EDEN", lat: 44.726462, lon: 5.02496, ville: "Eurre" },
    { nom: "SALLE JEAN GIONO", lat: 44.814065, lon: 5.63181, ville: "Clelles" },
    { nom: "SALLE POLYVALENTE", lat: 45.174031, lon: 5.218117, ville: "Saint Antoine l'Abbaye" },
    { nom: "OLYMPIC", lat: 45.575851, lon: 2.809534, ville: "Mont-Dore" },
    { nom: "L'IGLOO", lat: 45.247083, lon: 6.304557, ville: "Fontcouverte-la-Toussuire" },
    { nom: "RUITOR", lat: 45.62746, lon: 6.848058, ville: "Montvalezan" },
    { nom: "LE PARC", lat: 45.381523, lon: 6.722351, ville: "Pralognan-la-Vanoise" },
    { nom: "LES BRUYERES", lat: 45.323346, lon: 6.538468, ville: "Les Belleville" },
    { nom: "CINEMA", lat: 45.456559, lon: 6.900294, ville: "Tignes" },
    { nom: "LES GENTIANES", lat: 45.164163, lon: 6.429287, ville: "Valloire" },
    { nom: "LE CHAMOIS", lat: 46.2662467756167, lon: 6.84159109189634, ville: "Châtel" },
    { nom: "DANAY", lat: 45.9046530067972, lon: 6.42562534188234, ville: "La Clusaz" },
    { nom: "SALLE POLYVALENTE", lat: 44.495224, lon: 4.20018, ville: "Ribes" },
    { nom: "LA SOURCE", lat: 44.855415, lon: 3.005081, ville: "Chaudes-Aigues" },
    { nom: "SALLE DES FETES", lat: 45.133956, lon: 2.227009, ville: "Pleaux" },
    { nom: "Salle La Recre", lat: 45.126881, lon: 5.59068, ville: "Lans-en-Vercors" },
    { nom: "CINEMA DE LA VIOUZE", lat: 45.928236, lon: 2.829038, ville: "Les Ancizes-Comps" },
    { nom: "LE DORON", lat: 45.4526020355234, lon: 6.56667517645131, ville: "Brides-les-Bains" },
    { nom: "STUDIO", lat: 45.5723076, lon: 6.7417896, ville: "La Plagne Tarentaise" },
    { nom: "LE LAC BLANC", lat: 45.295246, lon: 6.58263, ville: "Les Belleville" },
    { nom: "CINEMA VALMEINIER 1800", lat: 45.174957, lon: 6.493547, ville: "Valmeinier" },
    { nom: "ARIANE", lat: 45.2419262621118, lon: 6.26719228940211, ville: "Villarembert" },
    { nom: "LE CHARMIEUX", lat: 45.969321, lon: 6.446761, ville: "Le Grand-Bornand" },
    { nom: "LE ROC", lat: 46.389621, lon: 6.718783, ville: "Thollon-les-Mémises" },
    { nom: "L'Etoile", lat: 46.1192532191776, lon: 4.95789166067329, ville: "Châtillon-sur-Chalaronne" },
    { nom: "CLUB", lat: 46.1538247312158, lon: 5.6038731048778, ville: "Nantua" },
    { nom: "CASINO", lat: 46.5854976870809, lon: 3.05450786675067, ville: "Bourbon-l'Archambault" },
    { nom: "VOX", lat: 44.907088, lon: 4.421455, ville: "Le Cheylard" },
    { nom: "SALLE POLYVALENTE", lat: 45.075098, lon: 6.013937, ville: "Le Bourg-d'Oisans" },
    { nom: "Le Signal", lat: 45.080667, lon: 6.0585, ville: "Huez" },
    { nom: "REX I", lat: 45.0705186418556, lon: 5.55009283273482, ville: "Villard-de-Lans" },
    { nom: "ESPACE LUMIERE", lat: 45.817369, lon: 4.183976, ville: "Balbigny" },
    { nom: "CIN'ETOILE", lat: 45.4212341598795, lon: 4.06441776474206, ville: "Saint-Bonnet-le-Château" },
    { nom: "SALLE DU FOYER", lat: 45.186514, lon: 4.029204, ville: "Retournac" },
    { nom: "LE ROXY", lat: 45.585925, lon: 2.742025, ville: "La Bourboule" },
    { nom: "L EMBELLIE", lat: 45.1915644547866, lon: 6.64826592027088, ville: "Fourneaux" },
    { nom: "Le Flore", lat: 45.569699, lon: 6.15397, ville: "Saint-Pierre-d'Albigny" },
    { nom: "LA TRACE", lat: 46.2171069967369, lon: 6.4419310501323, ville: "Villard" },
    { nom: "CINEMA JEAN PERRIN", lat: 45.9997131067053, lon: 5.03011051774347, ville: "Villars-les-Dombes" },
    { nom: "RENE FALLET", lat: 46.512529, lon: 3.675133, ville: "Dompierre-sur-Besbre" },
    { nom: "CENTRE DE LA CULTURE", lat: 44.402406, lon: 4.132968, ville: "Les Vans" },
    { nom: "CINE LABOR", lat: 44.527384, lon: 5.066722, ville: "Dieulefit" },
    { nom: "ESPACE DES COLLINES", lat: 45.122686, lon: 4.98172, ville: "Saint-Donat-sur-l'Herbasse" },
    { nom: "LE MONTCELET", lat: 45.4326579292597, lon: 5.75569079756084, ville: "Entre-deux-Guiers" },
    { nom: "LE DAUPHIN", lat: 45.6766329926088, lon: 5.46962202741069, ville: "Morestel" },
    { nom: "LE CARTUS", lat: 45.388247, lon: 5.73148, ville: "Saint-Laurent-du-Pont" },
    { nom: "L ENTRACT", lat: 45.7444244165228, lon: 4.00592577150754, ville: "Boën-sur-Lignon" },
    { nom: "LES HALLES", lat: 46.158309, lon: 4.170764, ville: "Charlieu" },
    { nom: "LE FOYER", lat: 45.8173155, lon: 3.7672235, ville: "Noirétable" },
    { nom: "LE MAUBOURG", lat: 45.2175919573821, lon: 4.34125503623901, ville: "Dunières" },
    { nom: "LA FACADE 1", lat: 45.547184, lon: 3.745498, ville: "Ambert" },
    { nom: "LA SALLE DE SPECTACLE ET LE CINEMA", lat: 45.5559827620205, lon: 6.65210257683099, ville: "Aime-la-Plagne" },
    { nom: "L'ETERLOU", lat: 45.557325, lon: 6.763374, ville: "Landry" },
    { nom: "THEATRE ALPHONSE THIVRIER", lat: 46.287439, lon: 2.74393, ville: "Commentry" },
    { nom: "SAINT POURCINOIS", lat: 46.307498, lon: 3.289943, ville: "Saint-Pourçain-sur-Sioule" },
    { nom: "LE CINE", lat: 44.656708, lon: 4.761992, ville: "Cruas" },
    { nom: "L ARVERNE", lat: 45.1101565210552, lon: 2.86658274237338, ville: "Murat" },
    { nom: "LE PESTEL", lat: 44.750763, lon: 5.3764, ville: "Die" },
    { nom: "L'ORON", lat: 45.3388684577801, lon: 5.05759795737205, ville: "Beaurepaire" },
    { nom: "LE SAINT JEAN", lat: 45.501585, lon: 5.142493, ville: "Saint-Jean-de-Bournay" },
    { nom: "FOYER", lat: 45.2976368190252, lon: 4.55884919176527, ville: "Bourg-Argental" },
    { nom: "CINEMA GRENETTE", lat: 45.143821, lon: 4.124759, ville: "Yssingeaux" },
    { nom: "REX", lat: 45.755201, lon: 3.536932, ville: "Courpière" },
    { nom: "CINEMA PARADISO", lat: 45.6603224555784, lon: 4.55845443750759, ville: "Saint-Martin-en-Haut" },
    { nom: "FORUM", lat: 45.22819, lon: 6.404581, ville: "Montricher-Albanne" },
    { nom: "ESPACE CULTUREL LE SAVOIE", lat: 45.2171989405621, lon: 6.47436900477213, ville: "Saint-Michel-de-Maurienne" },
    { nom: "Cinéma LE SPLENDID", lat: 45.44673400000001, lon: 6.975815000000011, ville: "Val-d'Isère" },
    { nom: "LE CONDATE", lat: 45.95807, lon: 5.835541, ville: "Seyssel" },
    { nom: "NOVELTY", lat: 45.977169482662, lon: 5.60171388482101, ville: "Plateau d'Hauteville" },
    { nom: "THEATRE DE VERDURE", lat: 44.7543898, lon: 4.69809029999999, ville: "Chomérac" },
    { nom: "CENTRE CULTUREL", lat: 44.996549, lon: 4.552256, ville: "Lamastre" },
    { nom: "LOUIS NODON", lat: 44.89487, lon: 4.642625, ville: "Vernoux-en-Vivarais" },
    { nom: "LE QUAI DES ARTS", lat: 45.281368, lon: 2.657031, ville: "Riom-ès-Montagnes" },
    { nom: "reg'Art", lat: 44.275689, lon: 5.27174, ville: "Buis-les-Baronnies" },
    { nom: "PALAIS", lat: 45.090313, lon: 6.07033, ville: "Huez" },
    { nom: "BEAUSEJOUR", lat: 45.7922037524669, lon: 4.34161026553614, ville: "Panissières" },
    { nom: "ESPACE JULES VERNE", lat: 45.339698, lon: 4.414174, ville: "Saint-Genest-Malifaux" },
    { nom: "CINEMASCOOP", lat: 45.0611463006446, lon: 4.30293626013985, ville: "Le Chambon-sur-Lignon" },
    { nom: "ESPACE CULTUREL LE CERCLE", lat: 45.340205, lon: 4.313068, ville: "Saint-Just-Malmont" },
    { nom: "CIN ETOILES", lat: 45.2402394084497, lon: 4.23351039970905, ville: "Sainte-Sigolène" },
    { nom: "SALLE EMILIEN MICHOUX", lat: 46.100564, lon: 4.328791, ville: "Cours" },
    { nom: "LE FOYER", lat: 45.6295596366988, lon: 4.45235576550741, ville: "Saint-Symphorien-sur-Coise" },
    { nom: "AGORA", lat: 46.0309299738627, lon: 4.31328100433422, ville: "Thizy-les-Bourgs" },
    { nom: "SALLE DES FETES", lat: 45.626941, lon: 4.935433, ville: "Chaponnay" },
    { nom: "LE CHARDON", lat: 46.097274, lon: 3.197027, ville: "Gannat" },
    { nom: "LE PRE BOURGES", lat: 45.216795, lon: 2.333982, ville: "Mauriac" },
    { nom: "CINEVOX", lat: 45.348209, lon: 2.438915, ville: "Ydes" },
    { nom: "CINEMA LES ECRINS", lat: 45.055549, lon: 6.028706, ville: "Le Bourg-d'Oisans" },
    { nom: "LE SLALOM", lat: 45.006056082455, lon: 6.12214771479548, ville: "Les Deux Alpes" },
    { nom: "CINÉPILAT", lat: 45.418565, lon: 4.675401, ville: "Pélussin" },
    { nom: "SALLE DES FETES", lat: 45.319731, lon: 4.616216, ville: "Saint-Julien-Molin-Molette" },
    { nom: "CINE TENCE", lat: 45.1136039950647, lon: 4.29043031107862, ville: "Tence" },
    { nom: "LE GRAND AIR", lat: 45.14954, lon: 6.634433, ville: "Modane" },
    { nom: "REX", lat: 45.483587, lon: 6.527476, ville: "Moûtiers" },
    { nom: "LE CLUB", lat: 46.152434, lon: 6.657281, ville: "Les Gets" },
    { nom: "LES PORTES DU SOLEIL", lat: 46.190882, lon: 6.776907, ville: "Morzine" },
    { nom: "REX", lat: 46.179604, lon: 6.706652, ville: "Morzine" }
];

// Création des layers séparés pour villes et campagne qui serviront a contenir les markers
var villeLayer = L.layerGroup();
var campagneLayer = L.layerGroup();

// ROUGE ( couleur changée, changer le nom) pour les villes
villes.forEach(function(c) { 
    var marker = L.marker([c.lat, c.lon], {icon: ROUGEicon});//un marqueur sur ma carte sur la position ou la latitude et longitude est indiquée avec une icône personnalisée (rougeicon)
    marker.bindPopup("<b>" + c.nom + "</b><br>" + c.ville);
    // Double-clic pour afficher la catégorie ville INTERACTION 
    marker.on('dblclick', function() { //quand on double clique une fenetre s'affiche
        alert("Catégorie : cinema in the city");
    });
    villeLayer.addLayer(marker); //ajoute le marker au groupe ville
});

// BLEU ( couleur changée, changer le nom) pour les campagnes
campagne.forEach(function(c) {
    var marker = L.marker([c.lat, c.lon], {icon: BLEUicon});
    marker.bindPopup("<b>" + c.nom + "</b><br>" + c.ville);
    // Double-clic pour afficher la catégorie campagne
    marker.on('dblclick', function() {
        alert("Catégorie : cinema in the countryside");
    });
    campagneLayer.addLayer(marker);
});

// Ajout des layers au contrôle de la carte (ne fonctionne pas, suivie du tutoriel sur le site de leaflet)
    var baseLayers = { //permet de choisir le fond de carte
        "OpenStreetMap": osm,
        "Toner (noir et blanc)": toner,
        "Watercolor (aquarelle)": watercolor
    };

    var overlays = {
        "cinema in cities": villeLayer, //prmet à lutilisateur d'afficher ou masquer les couches donc les marqueurs liés aux couches ville et campagne
        "cinema in countryside": campagneLayer
    };
    //DEPLACEMENT SUR LES GRANDES VILLES INTERACTION
    // On récupère la latitude (lat) la longitude (lon) et le niveau de zoom On utilise map.setView pour déplacer la carte à la position et au zoom indiqués.
    L.control.layers(baseLayers, overlays).addTo(map);
    document.querySelectorAll("#buttons button").forEach(function(btn) { //aplique l'action de l'evenement qui est un click sur chaque bouton
        btn.addEventListener("click", function() {
            var lat = parseFloat(this.dataset.lat); // récupère la valeur de l’attribut data-lat d’un élément HTML et la convertit en nombre et la stocke dans la variable 
            var lon = parseFloat(this.dataset.lon);
            var zoom = parseInt(this.dataset.zoom);
            map.setView([lat, lon], zoom); //centre la carte sur une position precise avec un niveau de zoom défini juste en dessous
        });
    });
    // Coordonnées et zoom par défaut
const defaultLat = 45.75;
const defaultLon = 4.85;
const defaultZoom = 8;
    // Bouton pour réinitialiser la vue
document.getElementById("resetMap").addEventListener("click", () => { //ajoute un evenement au bouton resetMap
  map.setView([defaultLat, defaultLon], defaultZoom); //quand on clique sur le bouton la carte revient a la position et au zoom par défaut
});
// Affichage par défaut des deux layers car elles sont effacables
villeLayer.addTo(map); //ajoute le layer ville a la carte par défaut
campagneLayer.addTo(map);});
