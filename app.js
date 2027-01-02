/* Kaizo Atlas — Version 3.0 */
const ALL = ["Bulbizarre", "Herbizarre", "Florizarre", "Salamèche", "Reptincel", "Dracaufeu", "Carapuce", "Carabaffe", "Tortank", "Chenipan", "Chrysacier", "Papilusion", "Aspicot", "Coconfort", "Dardargnan", "Roucool", "Roucoups", "Roucarnage", "Rattata", "Rattatac", "Piafabec", "Rapasdepic", "Abo", "Arbok", "Pikachu", "Raichu", "Sabelette", "Sablaireau", "Nidoran♀", "Nidorina", "Nidoqueen", "Nidoran♂", "Nidorino", "Nidoking", "Mélofée", "Mélodelfe", "Goupix", "Feunard", "Rondoudou", "Grodoudou", "Nosferapti", "Nosferalto", "Mystherbe", "Ortide", "Rafflesia", "Paras", "Parasect", "Mimitoss", "Aéromite", "Taupiqueur", "Triopikeur", "Miaouss", "Persian", "Psykokwak", "Akwakwak", "Férosinge", "Colossinge", "Caninos", "Arcanin", "Ptitard", "Têtarte", "Tartard", "Abra", "Kadabra", "Alakazam", "Machoc", "Machopeur", "Mackogneur", "Chétiflor", "Boustiflor", "Empiflor", "Tentacool", "Tentacruel", "Racaillou", "Gravalanch", "Grolem", "Ponyta", "Galopa", "Ramoloss", "Flagadoss", "Magnéti", "Magnéton", "Canarticho", "Doduo", "Dodrio", "Otaria", "Lamantine", "Tadmorv", "Grotadmorv", "Kokiyas", "Crustabri", "Fantominus", "Spectrum", "Ectoplasma", "Onix", "Soporifik", "Hypnomade", "Krabby", "Krabboss", "Voltorbe", "Électrode", "Noeunoeuf", "Noadkoko", "Osselait", "Ossatueur", "Kicklee", "Tygnon", "Excelangue", "Smogo", "Smogogo", "Rhinocorne", "Rhinoféros", "Leveinard", "Saquedeneu", "Kangourex", "Hypotrempe", "Hypocéan", "Poissirène", "Poissoroy", "Stari", "Staross", "M. Mime", "Insécateur", "Lippoutou", "Élektek", "Magmar", "Scarabrute", "Tauros", "Magicarpe", "Léviator", "Lokhlass", "Métamorph", "Évoli", "Aquali", "Voltali", "Pyroli", "Porygon", "Amonita", "Amonistar", "Kabuto", "Kabutops", "Ptéra", "Ronflex", "Artikodin", "Électhor", "Sulfura", "Minidraco", "Draco", "Dracolosse", "Mewtwo", "Mew", "Germignon", "Macronium", "Méganium", "Héricendre", "Feurisson", "Typhlosion", "Kaiminus", "Crocrodil", "Aligatueur", "Fouinette", "Fouinar", "Hoothoot", "Noarfang", "Coxy", "Coxyclaque", "Mimigal", "Migalos", "Nostenfer", "Loupio", "Lanturn", "Pichu", "Mélo", "Toudoudou", "Togepi", "Togetic", "Natu", "Xatu", "Wattouat", "Lainergie", "Pharamp", "Joliflor", "Marill", "Azumarill", "Simularbre", "Tarpaud", "Granivol", "Floravol", "Cotovol", "Capumain", "Tournegrin", "Héliatronc", "Yanma", "Axoloto", "Maraiste", "Mentali", "Noctali", "Cornèbre", "Roigada", "Feuforêve", "Zarbi", "Qulbutoké", "Girafarig", "Pomdepik", "Foretress", "Insolourdo", "Scorplane", "Steelix", "Snubbull", "Granbull", "Qwilfish", "Cizayox", "Caratroc", "Scarhino", "Farfuret", "Teddiursa", "Ursaring", "Limagma", "Volcaropod", "Marcacrin", "Cochignon", "Corayon", "Rémoraid", "Octillery", "Cadoizo", "Démanta", "Airmure", "Malosse", "Démolosse", "Hyporoi", "Phanpy", "Donphan", "Porygon2", "Cerfrousse", "Queulorior", "Debugant", "Kapoera", "Lippouti", "Élekid", "Magby", "Écrémeuh", "Leuphorie", "Raikou", "Entei", "Suicune", "Embrylex", "Ymphect", "Tyranocif", "Lugia", "Ho-Oh", "Celebi", "Arcko", "Massko", "Jungko", "Poussifeu", "Galifeu", "Braségali", "Gobou", "Flobio", "Laggron", "Medhyèna", "Grahyèna", "Zigzaton", "Linéon", "Chenipotte", "Armulys", "Charmillon", "Blindalys", "Papinox", "Nénupiot", "Lombre", "Ludicolo", "Grainipiot", "Pifeuil", "Tengalice", "Nirondelle", "Hélédelle", "Goélise", "Bekipan", "Tarsal", "Kirlia", "Gardevoir", "Arakdo", "Maskadra", "Balignon", "Chapignon", "Parecool", "Vigoroth", "Monaflèmit", "Ningale", "Ninjask", "Munja", "Chuchmur", "Ramboum", "Brouhabam", "Makuhita", "Hariyama", "Azurill", "Tarinor", "Skitty", "Delcatty", "Ténéfix", "Mysdibule", "Galekid", "Galegon", "Galeking", "Méditikka", "Charmina", "Dynavolt", "Élecsprint", "Posipi", "Négapi", "Muciole", "Lumivole", "Rosélia", "Gloupti", "Avaltout", "Carvanha", "Sharpedo", "Wailmer", "Wailord", "Chamallot", "Camérupt", "Chartor", "Spoink", "Groret", "Spinda", "Kraknoix", "Vibraninf", "Libégon", "Cacnea", "Cacturne", "Tylton", "Altaria", "Mangriff", "Séviper", "Séléroc", "Solaroc", "Barloche", "Barbicha", "Écrapince", "Colhomard", "Balbuto", "Kaorine", "Lilia", "Vacilys", "Anorith", "Armaldo", "Barpau", "Milobellus", "Morphéo", "Kecleon", "Polichombr", "Branette", "Skelénox", "Téraclope", "Tropius", "Éoko", "Absol", "Okéoké", "Stalgamin", "Oniglali", "Obalie", "Phogleur", "Kaimorse", "Coquiperl", "Serpang", "Rosabyss", "Relicanth", "Lovdisc", "Draby", "Drackhaus", "Drattak", "Terhal", "Métang", "Métalosse", "Regirock", "Regice", "Registeel", "Latias", "Latios", "Kyogre", "Groudon", "Rayquaza", "Jirachi", "Deoxys", "Tortipouss", "Boskara", "Torterra", "Ouisticram", "Chimpenfeu", "Simiabraz", "Tiplouf", "Prinplouf", "Pingoléon", "Étourmi", "Étourvol", "Étouraptor", "Keunotor", "Castorno", "Crikzik", "Mélokrik", "Lixy", "Luxio", "Luxray", "Rozbouton", "Roserade", "Kranidos", "Charkos", "Dinoclier", "Bastiodon", "Cheniti", "Cheniselle", "Papilord", "Apitrini", "Apireine", "Pachirisu", "Mustébouée", "Mustéflott", "Ceribou", "Ceriflor", "Sancoki", "Tritosor", "Capidextre", "Baudrive", "Grodrive", "Laporeille", "Lockpin", "Magirêve", "Corboss", "Chaglam", "Chaffreux", "Korillon", "Moufouette", "Moufflair", "Archéomire", "Archéodong", "Manzaï", "Mime Jr.", "Ptiravi", "Pijako", "Spiritomb", "Griknot", "Carmache", "Carchacrok", "Goinfrex", "Riolu", "Lucario", "Hippopotas", "Hippodocus", "Rapion", "Drascore", "Cradopaud", "Coatox", "Vortente", "Écayon", "Luminéon", "Babimanta", "Blizzi", "Blizzaroi", "Dimoret", "Magnézone", "Coudlangue", "Rhinastoc", "Bouldeneu", "Élekable", "Maganon", "Togekiss", "Yanmega", "Phyllali", "Givrali", "Scorvol", "Mammochon", "Porygon-Z", "Gallame", "Tarinorme", "Noctunoir", "Momartik", "Motisma", "Créhelf", "Créfollet", "Créfadet", "Dialga", "Palkia", "Heatran", "Regigigas", "Giratina", "Cresselia", "Phione", "Manaphy", "Darkrai", "Shaymin", "Arceus", "Victini", "Vipélierre", "Lianaja", "Majaspic", "Gruikui", "Grotichon", "Roitiflam", "Moustillon", "Mateloutre", "Clamiral", "Ratentif", "Miradar", "Ponchiot", "Ponchien", "Mastouffe", "Chacripan", "Léopardus", "Feuillajou", "Feuiloutan", "Flamajou", "Flamoutan", "Flotajou", "Flotoutan", "Munna", "Mushana", "Poichigeon", "Colombeau", "Déflaisan", "Zébibron", "Zéblitz", "Nodulithe", "Géolithe", "Gigalithe", "Chovsourir", "Rhinolove", "Rototaupe", "Minotaupe", "Nanméouïe", "Charpenti", "Ouvrifier", "Bétochef", "Tritonde", "Batracné", "Crapustule", "Judokrak", "Karaclée", "Larveyette", "Couverdure", "Manternel", "Venipatte", "Scobolide", "Brutapode", "Doudouvet", "Farfaduvet", "Chlorobule", "Fragilady", "Bargantua", "Mascaïman", "Escroco", "Crocorible", "Darumarond", "Darumacho", "Maracachi", "Crabicoque", "Crabaraque", "Baggiguane", "Baggaïd", "Cryptéro", "Tutafeh", "Tutankafer", "Carapagos", "Mégapagos", "Arkéapti", "Aéroptéryx", "Miamiasme", "Miasmax", "Zorua", "Zoroark", "Chinchidou", "Pashmilla", "Scrutella", "Mesmérella", "Sidérella", "Nucléos", "Méios", "Symbios", "Couaneton", "Lakmécygne", "Sorbébé", "Sorboul", "Sorbouboul", "Vivaldaim", "Haydaim", "Emolga", "Carabing", "Lançargot", "Trompignon", "Gaulet", "Viskuse", "Moyade", "Mamanbo", "Statitik", "Mygavolt", "Grindur", "Noacier", "Tic", "Clic", "Cliticlic", "Anchwatt", "Lampéroie", "Ohmassacre", "Lewsor", "Neitram", "Funécire", "Mélancolux", "Lugulabre", "Coupenotte", "Incisache", "Tranchodon", "Polarhume", "Polagriffe", "Hexagel", "Escargaume", "Limaspeed", "Limonde", "Kungfouine", "Shaofouine", "Drakkarmin", "Gringolem", "Golemastoc", "Scalpion", "Scalproie", "Frison", "Furaiglon", "Gueriaigle", "Vostourno", "Vaututrice", "Aflamanoir", "Fermite", "Solochi", "Diamat", "Trioxhydre", "Pyronille", "Pyrax", "Cobaltium", "Terrakium", "Viridium", "Boréas", "Fulguris", "Reshiram", "Zekrom", "Démétéros", "Kyurem", "Keldeo", "Meloetta", "Genesect", "Marisson", "Boguérisse", "Blindépique", "Feunnec", "Roussil", "Goupelin", "Grenousse", "Croâporal", "Amphinobi", "Sapereau", "Excavarenne", "Passerouge", "Braisillon", "Flambusard", "Lépidonille", "Pérégrain", "Prismillon", "Hélionceau", "Némélios", "Flabébé", "Floette", "Florges", "Cabriolaine", "Chevroum", "Pandespiègle", "Pandarbare", "Couafarel", "Psystigri", "Mistigrix", "Monorpale", "Dimoclès", "Exagide", "Fluvetin", "Cocotine", "Sucroquin", "Cupcanaille", "Sepiatop", "Sepiatroce", "Opermine", "Golgopathe", "Venalgue", "Kravarech", "Flingouste", "Gamblast", "Galvaran", "Iguolta", "Ptyranidur", "Rexillius", "Amagara", "Dragmara", "Nymphali", "Brutalibré", "Dedenne", "Strassie", "Mucuscule", "Colimucus", "Muplodocus", "Trousselin", "Brocélôme", "Desséliande", "Pitrouille", "Banshitrouye", "Grelaçon", "Séracrawl", "Sonistrelle", "Bruyverne", "Xerneas", "Yveltal", "Zygarde", "Diancie", "Hoopa", "Volcanion", "Brindibou", "Efflèche", "Archéduc", "Flamiaou", "Matoufeu", "Félinferno", "Otaquin", "Otarlette", "Oratoria", "Picassaut", "Piclairon", "Bazoucan", "Manglouton", "Argouste", "Larvibule", "Chrysapile", "Lucanon", "Crabagarre", "Crabominable", "Plumeline", "Bombydou", "Rubombelle", "Rocabot", "Lougaroc", "Froussardine", "Vorastérie", "Prédastérie", "Tiboudet", "Bourrinos", "Araqua", "Tarenbulle", "Mimantis", "Floramantis", "Spododo", "Lampignon", "Tritox", "Malamandre", "Nounourson", "Chelours", "Croquine", "Candine", "Sucreine", "Guérilande", "Gouroutan", "Quartermac", "Sovkipou", "Sarmuraï", "Bacabouh", "Trépassable", "Concombaffe", "Type:0", "Silvallié", "Météno", "Dodoala", "Boumata", "Togedemaru", "Mimiqui", "Denticrisse", "Draïeul", "Sinistrail", "Bébécaille", "Écaïd", "Ékaïser", "Tokorico", "Tokopiyon", "Tokotoro", "Tokopisco", "Cosmog", "Cosmovum", "Solgaleo", "Lunala", "Zéroïd", "Mouscoto", "Cancrelove", "Câblifère", "Bamboiselle", "Katagami", "Engloutyran", "Necrozma", "Magearna", "Marshadow", "Vémini", "Mandrillon", "Ama-Ama", "Pierroteknik", "Zeraora"];
// boss : sprite:nom:lieu:type (a arène, g équipe ennemie, x ligue ou final)
const G = {
  xy: {
    nom: "X / Y",
    dir: "generation-vi/x-y",
    max: 721,
    r: [[1, 22]],
    b: "viola:Violette:Neuvartault:a,grant:Lino:Relifac-le-Haut:a,korrina:Cornélia:Yantreizh:a,ramos:Amaro:Port Tempères:a,clemont:Lem:Illumis:a,valerie:Valériane:Romant-sous-Bois:a,olympia:Astera:Flusselles:a,lysandre:Lysandre:QG Flare:g,wulfric:Urup:Auffrac:a,malva:Malva:Conseil 4:x,siebold:Narcisse:Conseil 4:x,wikstrom:Thyrus:Conseil 4:x,drasna:Dracéna:Conseil 4:x,diantha:Dianthéa:Maître:x",
    l: "Bourg Croquis,Neuvartault,Illumis,Relifac-le-Haut,Yantreizh,Port Tempères,Romant-sous-Bois,Flusselles,Auffrac,Forêt de Neuvartault,QG Flare,Route Victoire,Ligue Pokémon",
  },
  rosa: {
    nom: "Rubis Oméga / Saphir Alpha",
    dir: "generation-vi/omegaruby-alphasapphire",
    max: 721,
    r: [[101, 134]],
    b: "roxanne-gen6:Roxanne:Mérouville:a,brawly-gen6:Bastien:Myokara:a,wattson-gen6:Voltère:Lavandia:a,maxie-gen6:Max:Mont Chimnée:g,flannery-gen6:Adriane:Vermilava:a,norman-gen6:Norman:Clémenti-Ville:a,winona-gen6:Alizée:Cimetronelle:a,tateandliza-gen6:Lévy et Tatia:Algatia:a,archie-gen6:Arthur:Caverne Fondmer:g,wallace-gen6:Marc:Atalanopolis:a,sidney-gen6:Damien:Conseil 4:x,phoebe-gen6:Spectra:Conseil 4:x,glacia-gen6:Glacia:Conseil 4:x,drake-gen6:Aragon:Conseil 4:x,steven-gen6:Pierre Rochard:Maître:x",
    l: "Bourg-en-Vol,Rosyères,Clémenti-Ville,Mérouville,Myokara,Poivressel,Lavandia,Vermilava,Cimetronelle,Nénucrique,Algatia,Atalanopolis,Éternara,Route Victoire,Ligue Pokémon",
  },
  usul: {
    nom: "Soleil / Lune et Ultra",
    dir: "generation-vii/ultra-sun-ultra-moon",
    max: 807,
    r: [[1, 17]],
    b: "hala:Pectorius:Mele-Mele:a,olivia:Alyxia:Akala:a,nanu:Danh:Ula-Ula:a,lusamine:Elsa-Mina:Ultra-Dimension:g,hapu:Paulie:Poni:a,molayne:Molène:Conseil 4:x,olivia:Alyxia:Conseil 4:x,acerola:Margie:Conseil 4:x,kahili:Kahili:Conseil 4:x,hau:Tili:Maître:x",
    l: "Lili’i,Ekaeka,Ho’ohale,Konikoni,Malié,Po,Toko,Mele-Mele,Akala,Ula-Ula,Poni,Paradis Æther,Ultra-Dimension,Mont Lanakila",
  },
  platine: {
    nom: "Platine",
    dir: "generation-iv/platinum",
    max: 493,
    r: [[201, 230]],
    b: "roark:Pierrick:Charbourg:a,mars:Mars:Éoliennes:g,gardenia:Flo:Vestigion:a,jupiter:Jupiter:Vestigion:g,fantina:Kiméra:Unionpolis:a,maylene:Mélina:Voilaroc:a,crasherwake:Lovis:Verchamps:a,cyrus:Hélio:Célestia:g,byron:Charles:Joliberges:a,saturn:Saturne:Lac Courage:g,mars:Mars:Lac Vérité:g,candice:Gladys:Frimapic:a,saturn:Saturne:QG Galaxie:g,cyrus:Hélio:QG Galaxie:g,jupiter:Mars et Jupiter:Mont Couronné:g,cyrus:Hélio:Monde Distorsion:g,volkner:Tanguy:Rivamar:a,aaron:Aaron:Conseil 4:x,bertha:Terry:Conseil 4:x,flint:Adrien:Conseil 4:x,lucian:Lucio:Conseil 4:x,cynthia:Cynthia:Maître:x",
    l: "Bonaugure,Littorella,Féli-Cité,Charbourg,Floraville,Vestigion,Unionpolis,Bonville,Voilaroc,Verchamps,Célestia,Joliberges,Frimapic,Rivamar,Lac Vérité,Lac Courage,Lac Savoir,Mine de Charbourg,Chemin Rocheux,Forêt de Vestigion,Vieux Château,Grotte Revêche,Mont Couronné,Grand Marais,Île de Fer,Éoliennes de Floraville,Bâtiment Galaxie,QG Galaxie,Colonnes Lances,Monde Distorsion,Route Victoire,Ligue Pokémon",
  },
  hgss: {
    nom: "Or HeartGold / Argent SoulSilver",
    dir: "generation-iv/heartgold-soulsilver",
    max: 493,
    r: [[1, 48]],
    b: "falkner:Albert:Mauville:a,proton:Proton:Puits Ramoloss:g,bugsy:Hector:Écorcia:a,whitney:Blanche:Doublonville:a,morty:Mortimer:Rosalia:a,chuck:Chuck:Irisia:a,jasmine:Jasmine:Oliville:a,pryce:Frédo:Acajou:a,petrel:Lambda:Tour Radio:g,ariana:Ariane:Tour Radio:g,archer:Amos:Tour Radio:g,clair:Sandra:Ébènelle:a,will:Clément:Conseil 4:x,koga:Koga:Conseil 4:x,bruno:Aldo:Conseil 4:x,karen:Marion:Conseil 4:x,lance:Peter:Maître:x,ltsurge:Major Bob:Carmin:a,sabrina:Morgane:Safrania:a,erika:Erika:Céladopole:a,janine:Jeannine:Parmanie:a,misty:Ondine:Azuria:a,brock:Pierre:Argenta:a,blaine:Auguste:Îles Écume:a,blue:Blue:Jadielle:a,red:Red:Mont Argenté:x",
    l: "Bourg Geon,Ville Griotte,Mauville,Écorcia,Doublonville,Rosalia,Oliville,Irisia,Acajou,Ébènelle,Tour Chétiflor,Puits Ramoloss,Bois aux Chênes,Tour Cendrée,Phare,Tour Radio,Lac Colère,Route de Glace,Antre du Dragon,Route Victoire,Plateau Indigo,Kanto (ville),Mont Argenté",
  },
  rfvf: {
    nom: "Rouge Feu / Vert Feuille",
    dir: "generation-iii/firered-leafgreen",
    max: 386,
    r: [[1, 25]],
    b: "brock-gen3:Pierre:Argenta:a,misty-gen3:Ondine:Azuria:a,ltsurge-gen3:Major Bob:Carmin:a,erika-gen3:Erika:Céladopole:a,giovanni-gen3:Giovanni:Repaire Rocket:g,koga-gen3:Koga:Parmanie:a,sabrina-gen3:Morgane:Safrania:a,blaine-gen3:Auguste:Cramois'Île:a,giovanni-gen3:Giovanni:Jadielle:a,lorelei-gen3:Olga:Conseil 4:x,bruno-gen3:Aldo:Conseil 4:x,agatha-gen3:Agatha:Conseil 4:x,lance-gen3:Peter:Conseil 4:x,blue-gen3:Rival:Maître:x",
    l: "Bourg Palette,Jadielle,Argenta,Azuria,Carmin sur Mer,Lavanville,Céladopole,Parmanie,Safrania,Cramois'Île,Forêt de Jade,Mont Sélénite,Océane,Grotte Taupiqueur,Grotte Sombre,Tour Pokémon,Repaire Rocket,Parc Safari,Sylphe SARL,Îles Écume,Manoir Pokémon,Route Victoire,Plateau Indigo",
  },
  emeraude: {
    nom: "Émeraude",
    dir: "generation-iii/emerald",
    max: 386,
    r: [[101, 134]],
    b: "roxanne-gen3:Roxanne:Mérouville:a,brawly-gen3:Bastien:Myokara:a,wattson-gen3:Voltère:Lavandia:a,maxie-gen3:Max:Mont Chimnée:g,flannery-gen3:Adriane:Vermilava:a,norman-gen3:Norman:Clémenti-Ville:a,winona-gen3:Alizée:Cimetronelle:a,tateandliza-gen3:Lévy et Tatia:Algatia:a,archie-gen3:Arthur:Caverne Fondmer:g,juan-gen3:Juan:Atalanopolis:a,sidney-gen3:Damien:Conseil 4:x,phoebe-gen3:Spectra:Conseil 4:x,glacia-gen3:Glacia:Conseil 4:x,drake-gen3:Aragon:Conseil 4:x,wallace-gen3:Marc:Maître:x,steven-gen3:Pierre Rochard:Site Météore:x",
    l: "Bourg-en-Vol,Rosyères,Clémenti-Ville,Mérouville,Myokara,Poivressel,Lavandia,Vergazon,Autéquia,Vermilava,Cimetronelle,Nénucrique,Algatia,Atalanopolis,Éternara,Bois Clémenti,Tunnel Mérazon,Grotte Granite,Mont Chimnée,Désert,Mont Mémoria,Caverne Fondmer,Site Météore,Route Victoire",
  },
  nb: {
    nom: "Noir / Blanc",
    dir: "generation-v/black-white",
    max: 649,
    r: [[1, 18]],
    b: "cilan:Trio d’Ogoesse:Ogoesse:a,lenora:Aloé:Maillard:a,burgh:Artie:Volucité:a,elesa:Inezia:Méanville:a,clay:Bardane:Port Yoneuve:a,skyla:Carolina:Parsemille:a,brycen:Zhu:Flocombe:a,drayden:Watson/Iris:Janusia:a,shauntal:Anis:Conseil 4:x,grimsley:Pieris:Conseil 4:x,caitlin:Percila:Conseil 4:x,marshal:Kunz:Conseil 4:x,n:N:Château de N:g,ghetsis:Ghetis:Château de N:x",
    l: "Renouet,Arabelle,Ogoesse,Maillard,Volucité,Méanville,Port Yoneuve,Parsemille,Flocombe,Janusia,Site des Rêves,Forêt d’Empoigne,Désert Délassant,Château Enfoui,Grotte Électrolithe,Tour des Cieux,Tour Dragospire,Route Victoire,Ligue Pokémon,Château de N",
  },
  n2b2: {
    nom: "Noir 2 / Blanc 2",
    dir: "generation-v/black-white",
    max: 649,
    r: [[1, 23]],
    b: "cheren:Tcheren:Pavonnay:a,roxie:Strykna:Ondes-sur-Mer:a,burgh:Artie:Volucité:a,elesa:Inezia:Méanville:a,clay:Bardane:Port Yoneuve:a,skyla:Carolina:Parsemille:a,drayden:Watson:Janusia:a,marlon:Amana:Papeloa:a,colress:Nikolaï:Frégate Plasma:g,shauntal:Anis:Conseil 4:x,grimsley:Pieris:Conseil 4:x,caitlin:Percila:Conseil 4:x,marshal:Kunz:Conseil 4:x,iris:Iris:Maître:x",
    l: "Pavonnay,Ondes-sur-Mer,Volucité,Méanville,Port Yoneuve,Parsemille,Janusia,Papeloa,Ranch d’Amaillide,Égouts,Désert Délassant,Grotte Électrolithe,Mont Foré,Tour des Cieux,Frégate Plasma,Route Victoire,Ligue Pokémon",
  },
};
/* Formes régionales : seulement dans les jeux où elles existent */
const FORMES = {
  usul: [
    ["Rattata d’Alola", "Alolan Rattata", 10091, ["Ténèbres", "Normal"], 253],
    ["Rattatac d’Alola", "Alolan Raticate", 10092, ["Ténèbres", "Normal"], 413],
    ["Raichu d’Alola", "Alolan Raichu", 10100, ["Électrik", "Psy"], 485],
    ["Sabelette d’Alola", "Alolan Sandshrew", 10101, ["Glace", "Acier"], 300],
    ["Sablaireau d’Alola", "Alolan Sandslash", 10102, ["Glace", "Acier"], 450],
    ["Goupix d’Alola", "Alolan Vulpix", 10103, ["Glace"], 299],
    ["Feunard d’Alola", "Alolan Ninetales", 10104, ["Glace", "Fée"], 505],
    ["Taupiqueur d’Alola", "Alolan Diglett", 10105, ["Sol", "Acier"], 265],
    ["Triopikeur d’Alola", "Alolan Dugtrio", 10106, ["Sol", "Acier"], 425],
    ["Miaouss d’Alola", "Alolan Meowth", 10107, ["Ténèbres"], 290],
    ["Persian d’Alola", "Alolan Persian", 10108, ["Ténèbres"], 440],
    ["Racaillou d’Alola", "Alolan Geodude", 10109, ["Roche", "Électrik"], 300],
    ["Gravalanch d’Alola", "Alolan Graveler", 10110, ["Roche", "Électrik"], 390],
    ["Grolem d’Alola", "Alolan Golem", 10111, ["Roche", "Électrik"], 495],
    ["Tadmorv d’Alola", "Alolan Grimer", 10112, ["Poison", "Ténèbres"], 325],
    ["Grotadmorv d’Alola", "Alolan Muk", 10113, ["Poison", "Ténèbres"], 500],
    ["Noadkoko d’Alola", "Alolan Exeggutor", 10114, ["Plante", "Dragon"], 530],
    ["Ossatueur d’Alola", "Alolan Marowak", 10115, ["Feu", "Spectre"], 425],
  ],
};
const FORME = {};
for (const l of Object.values(FORMES))
  for (const x of l)
    FORME[x[0].toLowerCase()] = FORME[x[1].toLowerCase()] = { fr: x[0], en: x[1], id: x[2], types: x[3], bst: x[4] };
const formeDe = (n) => FORME[String(n == null ? "" : n).trim().toLowerCase()];
let jeu = "platine";
try {
  jeu = localStorage.getItem("kaizo-jeu") || jeu;
} catch (e) {}
if (!Object.hasOwn(G, jeu)) jeu = "platine";
const J = G[jeu],
  N = ALL.slice(0, J.max);
const B = J.b.split(",").map((x, i) => {
  const [sp, nom, l, t] = x.split(":");
  return [nom + " · " + l, t, `hsl(${(i * 47) % 360} 60% 45%)`, sp];
});
if (jeu == "platine")
  "#8a6d4b,#c0392b,#2e8b45,#8e44ad,#6c4a9e,#d9661f,#2378c9,#44506b,#6f7f8c,#2c6e8f,#c0392b,#2c9fb8,#2c6e8f,#44506b,#9b3b6e,#252c45,#c99400,#5f8c23,#9a6b32,#c7431f,#b03a86,#1d2f6f"
    .split(",")
    .forEach((c, i) => (B[i][2] = c));
const KEY = "kaizo-" + jeu;
let runs = [],
  canSave = true;
try {
  runs = JSON.parse(localStorage.getItem(KEY)) || [];
} catch (e) {
  canSave = false;
}
/* jeux retirés : noms et nombre de boss pour les runs déjà publiées */
const ANCIENS = {
    rbj: { nom: "Rouge / Bleu / Jaune", en: "Red / Blue / Yellow", boss: 13 },
    oac: { nom: "Or / Argent / Cristal", en: "Gold / Silver / Crystal", boss: 22 },
  },
  infoJeu = (k) => (Object.hasOwn(G, k) ? G[k] : ANCIENS[k] || null),
  nomJeuDB = (k) => {
    const j = infoJeu(k);
    if (!j) return k;
    return j.en ? dire(j.nom, j.en) : j.nom;
  },
  nbBoss = (k) => {
    const j = infoJeu(k);
    return j ? (j.b ? j.b.split(",").length : j.boss) : 0;
  };
const STATS = [
    ["hp", "PV", "HP"],
    ["atk", "ATQ", "ATK"],
    ["def", "DÉF", "DEF"],
    ["spa", "ATQ SP", "SP.ATK"],
    ["spd", "DÉF SP", "SP.DEF"],
    ["spe", "VIT", "SPE"],
  ],
  IVS = [
    ["max", "iv_max"],
    ["moyen", "iv_moy"],
    ["min", "iv_min"],
  ];
const propre = (r) => {
  const o = {};
  for (const k of [
    "p",
    "adv",
    "lieu",
    "dres",
    "note",
    "talent",
    "nat",
    "niv",
    "bst",
    "c1",
    "c2",
    "c3",
    "c4",
    "t1",
    "t2",
    "date",
    "video",
    "seed",
  ])
    o[k] = String((r && r[k]) ?? "").slice(0, 500);
  o.n = Math.min(B.length, Math.max(0, Math.floor(+(r && r.n)) || 0));
  o.num = Math.max(0, Math.floor(+(r && r.num)) || 0);
  o.dur = Math.max(0, Math.floor(+(r && r.dur)) || 0) || "";
  if (r && r.stats && typeof r.stats === "object") {
    const st = {};
    let ok = true;
    for (const [k] of STATS) {
      const v = Math.floor(+r.stats[k]);
      if (!(v > 0 && v < 1000)) {
        ok = false;
        break;
      }
      st[k] = v;
    }
    if (ok) o.stats = st;
  }
  if (r && r.iv && typeof r.iv === "object") {
    const r1 = (x) => Math.round(x * 10) / 10,
      iv = {};
    let ok = true;
    for (const k of ["min", "moyen", "max"]) {
      const v = r1(+r.iv[k]);
      if (!(v >= 0 && v <= 31)) {
        ok = false;
        break;
      }
      iv[k] = v;
    }
    const total = Math.round(+r.iv.total),
      qualite = Math.round(+r.iv.qualite);
    if (
      ok &&
      iv.min <= iv.moyen &&
      iv.moyen <= iv.max &&
      total >= 0 &&
      total <= 186 &&
      qualite >= 0 &&
      qualite <= 100
    ) {
      iv.total = total;
      iv.qualite = qualite;
      o.iv = iv;
    }
  }
  return o;
};
runs = Array.isArray(runs) ? runs.map(propre) : [];
const $ = (s) => document.querySelector(s),
  f = $("#f");
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const EN = ["Bulbasaur", "Ivysaur", "Venusaur", "Charmander", "Charmeleon", "Charizard", "Squirtle", "Wartortle", "Blastoise", "Caterpie", "Metapod", "Butterfree", "Weedle", "Kakuna", "Beedrill", "Pidgey", "Pidgeotto", "Pidgeot", "Rattata", "Raticate", "Spearow", "Fearow", "Ekans", "Arbok", "Pikachu", "Raichu", "Sandshrew", "Sandslash", "Nidoran♀", "Nidorina", "Nidoqueen", "Nidoran♂", "Nidorino", "Nidoking", "Clefairy", "Clefable", "Vulpix", "Ninetales", "Jigglypuff", "Wigglytuff", "Zubat", "Golbat", "Oddish", "Gloom", "Vileplume", "Paras", "Parasect", "Venonat", "Venomoth", "Diglett", "Dugtrio", "Meowth", "Persian", "Psyduck", "Golduck", "Mankey", "Primeape", "Growlithe", "Arcanine", "Poliwag", "Poliwhirl", "Poliwrath", "Abra", "Kadabra", "Alakazam", "Machop", "Machoke", "Machamp", "Bellsprout", "Weepinbell", "Victreebel", "Tentacool", "Tentacruel", "Geodude", "Graveler", "Golem", "Ponyta", "Rapidash", "Slowpoke", "Slowbro", "Magnemite", "Magneton", "Farfetch’d", "Doduo", "Dodrio", "Seel", "Dewgong", "Grimer", "Muk", "Shellder", "Cloyster", "Gastly", "Haunter", "Gengar", "Onix", "Drowzee", "Hypno", "Krabby", "Kingler", "Voltorb", "Electrode", "Exeggcute", "Exeggutor", "Cubone", "Marowak", "Hitmonlee", "Hitmonchan", "Lickitung", "Koffing", "Weezing", "Rhyhorn", "Rhydon", "Chansey", "Tangela", "Kangaskhan", "Horsea", "Seadra", "Goldeen", "Seaking", "Staryu", "Starmie", "Mr. Mime", "Scyther", "Jynx", "Electabuzz", "Magmar", "Pinsir", "Tauros", "Magikarp", "Gyarados", "Lapras", "Ditto", "Eevee", "Vaporeon", "Jolteon", "Flareon", "Porygon", "Omanyte", "Omastar", "Kabuto", "Kabutops", "Aerodactyl", "Snorlax", "Articuno", "Zapdos", "Moltres", "Dratini", "Dragonair", "Dragonite", "Mewtwo", "Mew", "Chikorita", "Bayleef", "Meganium", "Cyndaquil", "Quilava", "Typhlosion", "Totodile", "Croconaw", "Feraligatr", "Sentret", "Furret", "Hoothoot", "Noctowl", "Ledyba", "Ledian", "Spinarak", "Ariados", "Crobat", "Chinchou", "Lanturn", "Pichu", "Cleffa", "Igglybuff", "Togepi", "Togetic", "Natu", "Xatu", "Mareep", "Flaaffy", "Ampharos", "Bellossom", "Marill", "Azumarill", "Sudowoodo", "Politoed", "Hoppip", "Skiploom", "Jumpluff", "Aipom", "Sunkern", "Sunflora", "Yanma", "Wooper", "Quagsire", "Espeon", "Umbreon", "Murkrow", "Slowking", "Misdreavus", "Unown", "Wobbuffet", "Girafarig", "Pineco", "Forretress", "Dunsparce", "Gligar", "Steelix", "Snubbull", "Granbull", "Qwilfish", "Scizor", "Shuckle", "Heracross", "Sneasel", "Teddiursa", "Ursaring", "Slugma", "Magcargo", "Swinub", "Piloswine", "Corsola", "Remoraid", "Octillery", "Delibird", "Mantine", "Skarmory", "Houndour", "Houndoom", "Kingdra", "Phanpy", "Donphan", "Porygon2", "Stantler", "Smeargle", "Tyrogue", "Hitmontop", "Smoochum", "Elekid", "Magby", "Miltank", "Blissey", "Raikou", "Entei", "Suicune", "Larvitar", "Pupitar", "Tyranitar", "Lugia", "Ho-Oh", "Celebi", "Treecko", "Grovyle", "Sceptile", "Torchic", "Combusken", "Blaziken", "Mudkip", "Marshtomp", "Swampert", "Poochyena", "Mightyena", "Zigzagoon", "Linoone", "Wurmple", "Silcoon", "Beautifly", "Cascoon", "Dustox", "Lotad", "Lombre", "Ludicolo", "Seedot", "Nuzleaf", "Shiftry", "Taillow", "Swellow", "Wingull", "Pelipper", "Ralts", "Kirlia", "Gardevoir", "Surskit", "Masquerain", "Shroomish", "Breloom", "Slakoth", "Vigoroth", "Slaking", "Nincada", "Ninjask", "Shedinja", "Whismur", "Loudred", "Exploud", "Makuhita", "Hariyama", "Azurill", "Nosepass", "Skitty", "Delcatty", "Sableye", "Mawile", "Aron", "Lairon", "Aggron", "Meditite", "Medicham", "Electrike", "Manectric", "Plusle", "Minun", "Volbeat", "Illumise", "Roselia", "Gulpin", "Swalot", "Carvanha", "Sharpedo", "Wailmer", "Wailord", "Numel", "Camerupt", "Torkoal", "Spoink", "Grumpig", "Spinda", "Trapinch", "Vibrava", "Flygon", "Cacnea", "Cacturne", "Swablu", "Altaria", "Zangoose", "Seviper", "Lunatone", "Solrock", "Barboach", "Whiscash", "Corphish", "Crawdaunt", "Baltoy", "Claydol", "Lileep", "Cradily", "Anorith", "Armaldo", "Feebas", "Milotic", "Castform", "Kecleon", "Shuppet", "Banette", "Duskull", "Dusclops", "Tropius", "Chimecho", "Absol", "Wynaut", "Snorunt", "Glalie", "Spheal", "Sealeo", "Walrein", "Clamperl", "Huntail", "Gorebyss", "Relicanth", "Luvdisc", "Bagon", "Shelgon", "Salamence", "Beldum", "Metang", "Metagross", "Regirock", "Regice", "Registeel", "Latias", "Latios", "Kyogre", "Groudon", "Rayquaza", "Jirachi", "Deoxys", "Turtwig", "Grotle", "Torterra", "Chimchar", "Monferno", "Infernape", "Piplup", "Prinplup", "Empoleon", "Starly", "Staravia", "Staraptor", "Bidoof", "Bibarel", "Kricketot", "Kricketune", "Shinx", "Luxio", "Luxray", "Budew", "Roserade", "Cranidos", "Rampardos", "Shieldon", "Bastiodon", "Burmy", "Wormadam", "Mothim", "Combee", "Vespiquen", "Pachirisu", "Buizel", "Floatzel", "Cherubi", "Cherrim", "Shellos", "Gastrodon", "Ambipom", "Drifloon", "Drifblim", "Buneary", "Lopunny", "Mismagius", "Honchkrow", "Glameow", "Purugly", "Chingling", "Stunky", "Skuntank", "Bronzor", "Bronzong", "Bonsly", "Mime Jr.", "Happiny", "Chatot", "Spiritomb", "Gible", "Gabite", "Garchomp", "Munchlax", "Riolu", "Lucario", "Hippopotas", "Hippowdon", "Skorupi", "Drapion", "Croagunk", "Toxicroak", "Carnivine", "Finneon", "Lumineon", "Mantyke", "Snover", "Abomasnow", "Weavile", "Magnezone", "Lickilicky", "Rhyperior", "Tangrowth", "Electivire", "Magmortar", "Togekiss", "Yanmega", "Leafeon", "Glaceon", "Gliscor", "Mamoswine", "Porygon-Z", "Gallade", "Probopass", "Dusknoir", "Froslass", "Rotom", "Uxie", "Mesprit", "Azelf", "Dialga", "Palkia", "Heatran", "Regigigas", "Giratina", "Cresselia", "Phione", "Manaphy", "Darkrai", "Shaymin", "Arceus", "Victini", "Snivy", "Servine", "Serperior", "Tepig", "Pignite", "Emboar", "Oshawott", "Dewott", "Samurott", "Patrat", "Watchog", "Lillipup", "Herdier", "Stoutland", "Purrloin", "Liepard", "Pansage", "Simisage", "Pansear", "Simisear", "Panpour", "Simipour", "Munna", "Musharna", "Pidove", "Tranquill", "Unfezant", "Blitzle", "Zebstrika", "Roggenrola", "Boldore", "Gigalith", "Woobat", "Swoobat", "Drilbur", "Excadrill", "Audino", "Timburr", "Gurdurr", "Conkeldurr", "Tympole", "Palpitoad", "Seismitoad", "Throh", "Sawk", "Sewaddle", "Swadloon", "Leavanny", "Venipede", "Whirlipede", "Scolipede", "Cottonee", "Whimsicott", "Petilil", "Lilligant", "Basculin", "Sandile", "Krokorok", "Krookodile", "Darumaka", "Darmanitan", "Maractus", "Dwebble", "Crustle", "Scraggy", "Scrafty", "Sigilyph", "Yamask", "Cofagrigus", "Tirtouga", "Carracosta", "Archen", "Archeops", "Trubbish", "Garbodor", "Zorua", "Zoroark", "Minccino", "Cinccino", "Gothita", "Gothorita", "Gothitelle", "Solosis", "Duosion", "Reuniclus", "Ducklett", "Swanna", "Vanillite", "Vanillish", "Vanilluxe", "Deerling", "Sawsbuck", "Emolga", "Karrablast", "Escavalier", "Foongus", "Amoonguss", "Frillish", "Jellicent", "Alomomola", "Joltik", "Galvantula", "Ferroseed", "Ferrothorn", "Klink", "Klang", "Klinklang", "Tynamo", "Eelektrik", "Eelektross", "Elgyem", "Beheeyem", "Litwick", "Lampent", "Chandelure", "Axew", "Fraxure", "Haxorus", "Cubchoo", "Beartic", "Cryogonal", "Shelmet", "Accelgor", "Stunfisk", "Mienfoo", "Mienshao", "Druddigon", "Golett", "Golurk", "Pawniard", "Bisharp", "Bouffalant", "Rufflet", "Braviary", "Vullaby", "Mandibuzz", "Heatmor", "Durant", "Deino", "Zweilous", "Hydreigon", "Larvesta", "Volcarona", "Cobalion", "Terrakion", "Virizion", "Tornadus", "Thundurus", "Reshiram", "Zekrom", "Landorus", "Kyurem", "Keldeo", "Meloetta", "Genesect", "Chespin", "Quilladin", "Chesnaught", "Fennekin", "Braixen", "Delphox", "Froakie", "Frogadier", "Greninja", "Bunnelby", "Diggersby", "Fletchling", "Fletchinder", "Talonflame", "Scatterbug", "Spewpa", "Vivillon", "Litleo", "Pyroar", "Flabébé", "Floette", "Florges", "Skiddo", "Gogoat", "Pancham", "Pangoro", "Furfrou", "Espurr", "Meowstic", "Honedge", "Doublade", "Aegislash", "Spritzee", "Aromatisse", "Swirlix", "Slurpuff", "Inkay", "Malamar", "Binacle", "Barbaracle", "Skrelp", "Dragalge", "Clauncher", "Clawitzer", "Helioptile", "Heliolisk", "Tyrunt", "Tyrantrum", "Amaura", "Aurorus", "Sylveon", "Hawlucha", "Dedenne", "Carbink", "Goomy", "Sliggoo", "Goodra", "Klefki", "Phantump", "Trevenant", "Pumpkaboo", "Gourgeist", "Bergmite", "Avalugg", "Noibat", "Noivern", "Xerneas", "Yveltal", "Zygarde", "Diancie", "Hoopa", "Volcanion", "Rowlet", "Dartrix", "Decidueye", "Litten", "Torracat", "Incineroar", "Popplio", "Brionne", "Primarina", "Pikipek", "Trumbeak", "Toucannon", "Yungoos", "Gumshoos", "Grubbin", "Charjabug", "Vikavolt", "Crabrawler", "Crabominable", "Oricorio", "Cutiefly", "Ribombee", "Rockruff", "Lycanroc", "Wishiwashi", "Mareanie", "Toxapex", "Mudbray", "Mudsdale", "Dewpider", "Araquanid", "Fomantis", "Lurantis", "Morelull", "Shiinotic", "Salandit", "Salazzle", "Stufful", "Bewear", "Bounsweet", "Steenee", "Tsareena", "Comfey", "Oranguru", "Passimian", "Wimpod", "Golisopod", "Sandygast", "Palossand", "Pyukumuku", "Type: Null", "Silvally", "Minior", "Komala", "Turtonator", "Togedemaru", "Mimikyu", "Bruxish", "Drampa", "Dhelmise", "Jangmo-o", "Hakamo-o", "Kommo-o", "Tapu Koko", "Tapu Lele", "Tapu Bulu", "Tapu Fini", "Cosmog", "Cosmoem", "Solgaleo", "Lunala", "Nihilego", "Buzzwole", "Pheromosa", "Xurkitree", "Celesteela", "Kartana", "Guzzlord", "Necrozma", "Magearna", "Marshadow", "Poipole", "Naganadel", "Stakataka", "Blacephalon", "Zeraora"];
const id = (n) => {
  const q = String(n).trim().toLowerCase(),
    k = FORME[q];
  if (k) return k.id;
  let i = N.findIndex((x) => x.toLowerCase() == q);
  if (i < 0) i = EN.slice(0, J.max).findIndex((x) => x.toLowerCase() == q);
  return i + 1;
};
const spriteId = (n) => {
  const k = formeDe(n);
  return k ? k.id : ALL.indexOf(String(n).trim()) + 1;
};
const nomFR = (n) => {
  const k = formeDe(n);
  return k ? k.fr : N[id(n) - 1] || (ALL.includes(String(n).trim()) ? String(n).trim() : "");
};
const nomEN = (n) => {
  const k = formeDe(n);
  if (k) return k.en;
  const i = id(n) || ALL.indexOf(String(n).trim()) + 1;
  return EN[i - 1] || "";
};
const typesDe = (n) => {
  const k = formeDe(n);
  return k ? k.types : (J.max > 649 ? TYN : TY)[id(n) - 1];
};
const bstDe = (n) => {
  const k = formeDe(n);
  return k ? k.bst : BST[id(n) - 1];
};
const dexOptions = () =>
  N.map((n, i) => `<option value="${esc(n)}">${esc(EN[i])}</option>`).join("") +
  (FORMES[jeu] || []).map((x) => `<option value="${esc(x[0])}">${esc(x[1])}</option>`).join("");
const img = (n, c = "") => {
  const i = id(n),
    b = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";
  if (!i) return "";
  return formeDe(n)
    ? `<img loading="lazy" class="${c}" alt="${esc(n)}" src="${b}${i}.png">`
    : `<img loading="lazy" class="${c}" alt="${esc(n)}" src="${b}versions/${J.dir}/${i}.png" onerror="this.onerror=null;this.src='${b}${i}.png'">`;
};
const variantes = (sp) => {
  const b = sp.replace(/-gen\d$/, "");
  return [...new Set([sp, b, b + "-gen3"])];
};
const SD = "https://play.pokemonshowdown.com/sprites/trainers/";
window.portrait = (im, i) => {
  const l = variantes(B[i][3]),
    n = +(im.dataset.n || 0) + 1;
  if (n < l.length) {
    im.dataset.n = n;
    im.src = SD + l[n] + ".png";
  } else im.outerHTML = `<i class=f>${B[i][0][0]}</i>`;
};
const face = (i) => `<img src="${SD}${B[i][3]}.png" alt="" onerror="portrait(this,${i})">`;
const role = { a: "Arène", g: "Ennemi", x: "Ligue / final" };
const LV = {
  platine: "14,17,22,23,26,32,37,36,41,40,39,44,46,48,46,48,50,53,55,57,59,62",
  hgss: "13,14,17,19,25,31,35,34,32,34,36,41,42,44,46,47,50,53,55,56,50,54,54,59,60,88",
  rfvf: "14,21,24,29,29,43,43,47,50,56,58,60,62,63",
  emeraude: "15,19,24,25,29,31,33,42,43,46,49,51,53,55,58,78",
  nb: "14,20,23,27,31,35,39,43,50,50,50,50,52,54",
  n2b2: "13,18,24,30,33,39,48,51,52,58,58,58,58,59",
  xy: "12,25,32,34,37,42,48,49,59,65,65,65,65,68",
};
const niv = (i) => {
  const v = (LV[jeu] || "").split(",")[i];
  return v ? `<br><small>Niv. ${v}, soit environ ${Math.round(v * 1.5)}</small>` : "";
};
const cards = (n) =>
  B.map((b, i) => {
    const [nom, l] = b[0].split(" · ");
    return `<div class="card ${i < n ? "on" : ""}" style="--k:${b[2]}">${face(i)}<b>${nom}</b>${l}<br>${role[b[1]]}${niv(i)}</div>`;
  }).join("");
const strip = (n) =>
  `<div class="heads">${B.map((b, i) => `<span class="head ${i < n ? "on" : ""}" title="${b[0]}">${face(i)}</span>`).join("")}</div>`;
const LIEUX = {
  Routes: J.r.flatMap(([a, z]) => Array.from({ length: z - a + 1 }, (_, i) => "Route " + (a + i))),
  "Villes et lieux": J.l.split(","),
  Autre: ["Autre lieu"],
};
f.lieu.innerHTML =
  '<option value="">Choisir un lieu</option>' +
  Object.entries(LIEUX)
    .map(([g, l]) => `<optgroup label="${g}">${l.map((x) => `<option>${x}</option>`).join("")}</optgroup>`)
    .join("");
const EK = KEY + "-essais";
let essais = 0;
try {
  essais = +localStorage.getItem(EK) || 0;
} catch (e) {}
const total = () => Math.max(essais, 0, ...runs.map((r) => r.num));
const setTotal = (n) => {
  essais = Math.max(n, 0, ...runs.map((r) => r.num));
  try {
    localStorage.setItem(EK, essais);
  } catch (e) {
    canSave = false;
  }
  planifierSync();
};
const top3 = (k) => {
  const c = {};
  runs.forEach((r) => r[k] && (c[r[k]] = (c[r[k]] || 0) + 1));
  return Object.entries(c)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);
};
let edit = 0;
$("#dex").innerHTML = dexOptions();
f.n.innerHTML =
  '<option value="0">Aucun</option>' + B.map((b, i) => `<option value="${i + 1}">${b[0]}</option>`).join("");
/* synchronisation automatique avec le compte */
let utilisateurCourant = null;
let syncActif = false,
  syncUser = null,
  syncOccupe = false,
  syncRelance = false,
  syncTimer = null,
  syncApplication = false,
  syncErreurAuto = false;
function planifierSync(delai) {
  if (!syncActif || !syncUser || syncApplication) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    syncTimer = null;
    if (syncActif && syncUser) syncMain(syncUser, null, false);
  }, delai == null ? 900 : delai);
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(runs));
  } catch (e) {
    canSave = false;
  }
  render();
  planifierSync();
}
const dernier = (r) =>
  r.n
    ? `<span class="last">${face(r.n - 1)}<span><small>Dernier battu</small><br>${B[r.n - 1][0].split(" · ")[0]}</span></span>`
    : `<span class="last"><small>Aucun boss battu</small></span>`;
function verdictIV(m) {
  if (m >= 24) return { classe: "top", nom: dire("Excellent", "Excellent"), texte: dire("Excellent. Très au-dessus de la moyenne aléatoire (15,5), à garder.", "Excellent. Far above the random average (15.5), keep it.") };
  if (m >= 18) return { classe: "bon", nom: dire("Très bon", "Very good"), texte: dire("Très bon. Au-dessus de la moyenne aléatoire (15,5), à garder.", "Very good. Above the random average (15.5), keep it.") };
  if (m >= 12) return { classe: "moyen", nom: dire("Correct", "Okay"), texte: dire("Correct. Proche de la moyenne aléatoire (15,5).", "Okay. Close to the random average (15.5).") };
  if (m >= 8) return { classe: "faible", nom: dire("Moyen", "Average"), texte: dire("Moyen. En dessous de la moyenne aléatoire (15,5), à surveiller.", "Average. Below the random average (15.5), keep an eye on it.") };
  return { classe: "mauvais", nom: dire("Faible", "Weak"), texte: dire("Faible. Bien en dessous de la moyenne aléatoire (15,5).", "Weak. Well below the random average (15.5).") };
}
function ficheStats(r) {
  const st = r.stats,
    iv = r.iv;
  if (!st && !iv) return "";
  let h = `<div class="fstats" title="${esc(dire("IV estimés avec 0 EV (règle Kaizo IronMON), stats de base de la run", "Estimated IVs with 0 EV (Kaizo IronMON rule), base stats of the run"))}">`;
  if (st)
    h += `<div class="fs-grid">${STATS.map(
      ([k, fr, en]) => `<div class="fs-cell"><small>${dire(fr, en)}</small><b>${esc(st[k])}</b></div>`,
    ).join("")}</div>`;
  if (iv) {
    const v = verdictIV(iv.moyen);
    h += `<div class="fs-iv"><div class="fs-ivcards"><div><small>IV max</small><b>${iv.max.toFixed(1)}</b><span>${dire("borne haute", "upper bound")}</span></div><div><small>IV moyen</small><b>${iv.moyen.toFixed(1)}</b><span>/ 31 max</span></div><div><small>IV min</small><b>${iv.min.toFixed(1)}</b><span>${dire("borne basse", "lower bound")}</span></div></div><small class="fs-sum">Σ IV total : <b>${iv.total}</b> · ${dire("Qualité globale", "Overall quality")} : <b>${iv.qualite}%</b></small><div class="fs-verdict ${v.classe}">${esc(v.texte)}</div></div>`;
  }
  h += "</div>";
  return h;
}
function fiche(r, rang, sans, cl = "") {
  
  const bloc = (t, c) => `<div class="info"><small>${t}</small><div>${c}</div></div>`,
    win = r.n == B.length,
    titreStats = r.stats && r.iv ? dire("Stats & IV", "Stats & IV") : r.stats ? dire("Stats", "Stats") : "IV";
  return `<div class="box fiche ${cl}" data-t="${esc([r.t1, r.t2].join())}"><div class="ftop">${img(r.p)}<div><div class="name">${esc(r.p)}</div><div class="types">${type(r.t1)}${type(r.t2)}</div><small>${r.num ? "Essai n° " + r.num : "Exemple"}${r.date ? " · " + new Date(r.date).toLocaleDateString(document.documentElement.lang == "en" ? "en-US" : "fr-FR") : ""}</small></div><div class="score"><strong>${r.n} / ${B.length}</strong><small>boss</small></div></div>
<div class="bar"><span style="width:${(r.n / B.length) * 100}%"></span></div>
<div class="fgrid"><div class="side">${bloc(
    "Profil",
    `<dl>${[
      ["Niveau", r.niv],
      ["BST", r.bst],
      ["Talent", r.talent],
      ["Nature", natTxt(r.nat)],
      ["Seed", r.seed],
    ]
      .map(([k, v]) => `<dt>${k}</dt><dd>${v ? esc(v) : "–"}</dd>`)
      .join("")}</dl>`,
  )}${bloc(dire("Capacités", "Moves"), attaques(r, true))}</div>
<div class="fmain"><div class="infos">${win ? bloc("Résultat", "<b>Victoire !</b>") : bloc("Lieu de la défaite", esc(r.lieu)) + bloc("Dresseur", esc(r.dres)) + bloc("Battu par", `${img(r.adv, "mini")} ${esc(r.adv)}`)}</div>${r.stats || r.iv ? bloc(titreStats, ficheStats(r)) : ""}</div></div>
${r.note ? bloc("Récit", esc(r.note)) : ""}<div class="info"><small>Parcours</small>${strip(r.n)}</div>
${/^https?:\/\//i.test(r.video || "") ? `<p><a href="${esc(r.video)}" target="_blank" rel="noopener noreferrer">▶ Voir la vidéo</a></p>` : ""}
${
  sans
    ? ""
    : `<p><button ${r.n ? "" : "hidden"} data-pub="${r.num}">${
        (() => {
          try {
            return JSON.parse(localStorage.getItem("kaizo-pub"))[[jeu, r.num, r.date].join("|")];
          } catch (e) {
            return null;
          }
        })()
          ? "Mettre à jour la publication"
          : "Publier"
      }</button> <button ${r.n ? "" : "hidden"} data-s="${r.num}">Partager la fiche</button> <button data-e="${r.num}">Modifier</button> <button data-d="${r.num}">Supprimer</button></p>`
}</div>`;
}
const TID = {
    Normal: 1,
    Combat: 2,
    Vol: 3,
    Poison: 4,
    Sol: 5,
    Roche: 6,
    Insecte: 7,
    Spectre: 8,
    Acier: 9,
    Feu: 10,
    Eau: 11,
    Plante: 12,
    Électrik: 13,
    Psy: 14,
    Glace: 15,
    Dragon: 16,
    Ténèbres: 17,
    Fée: 18,
  },
  MT = {"Écras’Face": 1, "Poing Karaté": 2, "Torgnoles": 1, "Poing Comète": 1, "Ultimapoing": 1, "Jackpot": 1, "Poing Feu": 10, "Poing Glace": 15, "Poing Éclair": 13, "Griffe": 1, "Force Poigne": 1, "Guillotine": 1, "Coupe-Vent": 1, "Danse Lames": 1, "Coupe": 1, "Tornade": 3, "Cru-Ailes": 3, "Cyclone": 1, "Vol": 3, "Étreinte": 1, "Souplesse": 1, "Fouet Lianes": 12, "Écrasement": 1, "Double Pied": 2, "Ultimawashi": 1, "Pied Sauté": 2, "Mawashi Geri": 2, "Jet de Sable": 5, "Coup d’Boule": 1, "Koud’Korne": 1, "Furie": 1, "Empal’Korne": 1, "Charge": 1, "Plaquage": 1, "Ligotage": 1, "Bélier": 1, "Mania": 1, "Damoclès": 1, "Mimi-Queue": 1, "Dard-Venin": 4, "Double Dard": 7, "Dard-Nuée": 7, "Groz’Yeux": 1, "Morsure": 17, "Rugissement": 1, "Hurlement": 1, "Berceuse": 1, "Ultrason": 1, "Sonic Boom": 1, "Entrave": 1, "Acide": 4, "Flammèche": 10, "Lance-Flammes": 10, "Brume": 15, "Pistolet à O": 11, "Hydrocanon": 11, "Surf": 11, "Laser Glace": 15, "Blizzard": 15, "Rafale Psy": 14, "Bulles d’O": 11, "Onde Boréale": 15, "Ultralaser": 1, "Picpic": 3, "Bec Vrille": 3, "Sacrifice": 2, "Balayage": 2, "Riposte": 2, "Frappe Atlas": 2, "Force": 1, "Vole-Vie": 12, "Méga-Sangsue": 12, "Vampigraine": 12, "Croissance": 1, "Tranch’Herbe": 12, "Lance-Soleil": 12, "Poudre Toxik": 4, "Para-Spore": 12, "Poudre Dodo": 12, "Danse Fleurs": 12, "Sécrétion": 7, "Draco-Rage": 16, "Danse Flammes": 10, "Éclair": 13, "Tonnerre": 13, "Cage Éclair": 13, "Fatal-Foudre": 13, "Jet-Pierres": 6, "Séisme": 5, "Abîme": 5, "Tunnel": 5, "Toxik": 4, "Choc Mental": 14, "Psyko": 14, "Hypnose": 14, "Yoga": 14, "Hâte": 14, "Vive-Attaque": 1, "Frénésie": 1, "Téléport": 14, "Ombre Nocturne": 8, "Copie": 1, "Grincement": 1, "Reflet": 1, "Soin": 1, "Armure": 1, "Lilliput": 1, "Brouillard": 1, "Onde Folie": 8, "Repli": 11, "Boul’Armure": 1, "Bouclier": 14, "Mur Lumière": 14, "Buée Noire": 15, "Protection": 14, "Puissance": 1, "Patience": 1, "Métronome": 1, "Mimique": 3, "Destruction": 1, "Bombe Œuf": 1, "Léchouille": 8, "Purédpois": 4, "Détritus": 4, "Massd’Os": 5, "Déflagration": 10, "Cascade": 11, "Claquoir": 11, "Météores": 1, "Coud’Krâne": 1, "Picanon": 1, "Constriction": 1, "Amnésie": 14, "Télékinésie": 14, "E-Coque": 1, "Pied Voltige": 2, "Regard Médusant": 1, "Dévorêve": 14, "Gaz Toxik": 4, "Pilonnage": 1, "Vampirisme": 7, "Grobisou": 1, "Piqué": 3, "Morphing": 1, "Écume": 11, "Uppercut": 1, "Spore": 12, "Flash": 1, "Vague Psy": 14, "Trempette": 1, "Acidarmure": 4, "Pince-Masse": 11, "Explosion": 1, "Combo-Griffe": 1, "Osmerang": 5, "Repos": 14, "Éboulement": 6, "Croc de Mort": 1, "Affûtage": 1, "Conversion": 1, "Triplattaque": 1, "Croc Fatal": 1, "Tranche": 1, "Clonage": 1, "Lutte": 1, "Gribouille": 1, "Triple Pied": 2, "Larcin": 17, "Toile": 7, "Lire-Esprit": 1, "Cauchemar": 8, "Roue de Feu": 10, "Ronflement": 1, "Malédiction": 8, "Gigotage": 1, "Conversion 2": 1, "Aéroblast": 3, "Spore Coton": 12, "Contre": 2, "Dépit": 8, "Poudreuse": 15, "Abri": 1, "Mach Punch": 2, "Grimace": 1, "Feinte": 17, "Doux Baiser": 18, "Cognobidon": 1, "Bombe Beurk": 4, "Coud’Boue": 5, "Octazooka": 11, "Picots": 5, "Élecanon": 13, "Clairvoyance": 1, "Lien du Destin": 8, "Requiem": 1, "Vent Glace": 15, "Détection": 2, "Charge Os": 5, "Verrouillage": 1, "Colère": 16, "Tempête de Sable": 6, "Giga-Sangsue": 12, "Ténacité": 1, "Charme": 18, "Roulade": 6, "Faux-Chage": 1, "Vantardise": 1, "Lait à Boire": 1, "Étincelle": 13, "Taillade": 7, "Ailes d’Acier": 9, "Regard Noir": 1, "Attraction": 1, "Blabla Dodo": 1, "Glas de Soin": 1, "Retour": 1, "Cadeau": 1, "Frustration": 1, "Rune Protect": 1, "Balance": 1, "Feu Sacré": 10, "Ampleur": 5, "Dynamo-Poing": 2, "Mégacorne": 7, "Draco-Souffle": 16, "Relais": 1, "Encore": 1, "Poursuite": 17, "Tour Rapide": 1, "Doux Parfum": 1, "Queue de Fer": 9, "Griffe Acier": 9, "Corps Perdu": 2, "Aurore": 1, "Synthèse": 12, "Rayon Lune": 18, "Puissance Cachée": 1, "Coup Croix": 2, "Ouragan": 16, "Danse Pluie": 11, "Zénith": 10, "Mâchouille": 17, "Voile Miroir": 14, "Boost": 1, "Vitesse Extrême": 1, "Pouvoir Antique": 6, "Ball’Ombre": 8, "Prescience": 14, "Éclate-Roc": 2, "Siphon": 11, "Baston": 17, "Bluff": 1, "Brouhaha": 1, "Stockage": 1, "Relâche": 1, "Avale": 1, "Canicule": 10, "Grêle": 15, "Tourmente": 17, "Flatterie": 17, "Feu Follet": 10, "Souvenir": 17, "Façade": 1, "Mitra-Poing": 2, "Stimulant": 1, "Par Ici": 1, "Force Nature": 1, "Chargeur": 13, "Provoc": 17, "Coup d’Main": 1, "Tour de Magie": 14, "Imitation": 14, "Vœu": 1, "Assistance": 1, "Racines": 12, "Surpuissance": 2, "Reflet Magik": 14, "Recyclage": 1, "Vendetta": 2, "Casse-Brique": 2, "Bâillement": 1, "Sabotage": 17, "Effort": 1, "Éruption": 10, "Échange": 14, "Possessif": 14, "Régénération": 1, "Rancune": 8, "Saisie": 17, "Force Cachée": 1, "Plongée": 11, "Cogne": 2, "Camouflage": 1, "Lumi-Queue": 7, "Lumi-Éclat": 14, "Ball’Brume": 14, "Danse Plumes": 3, "Danse Folle": 1, "Pied Brûleur": 10, "Lance-Boue": 5, "Ball’Glace": 15, "Poing Dard": 12, "Paresse": 1, "Mégaphone": 1, "Crochet Venin": 4, "Éclate Griffe": 1, "Rafale Feu": 10, "Hydroblast": 11, "Poing Météore": 9, "Étonnement": 8, "Ball’Météo": 1, "Aromathérapie": 12, "Croco Larme": 17, "Tranch’Air": 3, "Surchauffe": 10, "Flair": 1, "Tomberoche": 6, "Vent Argenté": 7, "Strido-Son": 9, "Siffl’Herbe": 12, "Chatouille": 1, "Force Cosmique": 14, "Giclédo": 11, "Rayon Signal": 7, "Poing Ombre": 8, "Extrasenseur": 14, "Stratopercut": 2, "Tourbi-Sable": 5, "Glaciation": 15, "Ocroupi": 11, "Balle Graine": 12, "Aéropique": 3, "Stalactite": 15, "Mur de Fer": 9, "Barrage": 1, "Grondement": 1, "Draco-Griffe": 16, "Végé-Attaque": 12, "Gonflette": 2, "Rebond": 3, "Tir de Boue": 5, "Queue-Poison": 4, "Implore": 1, "Électacle": 13, "Feuille Magik": 12, "Tourniquet": 11, "Plénitude": 14, "Lame Feuille": 12, "Danse Draco": 16, "Boule Roc": 6, "Onde de Choc": 13, "Vibraqua": 11, "Vœu Destructeur": 9, "Psycho-Boost": 14, "Atterrissage": 3, "Gravité": 14, "Œil Miracle": 14, "Réveil Forcé": 2, "Marto-Poing": 2, "Gyroballe": 9, "Vœu Soin": 14, "Saumure": 11, "Don Naturel": 1, "Ruse": 1, "Picore": 3, "Vent Arrière": 3, "Acupression": 1, "Fulmifer": 9, "Demi-Tour": 7, "Close Combat": 2, "Représailles": 17, "Assurance": 17, "Embargo": 17, "Dégommage": 17, "Échange Psy": 14, "Atout": 1, "Anti-Soin": 14, "Essorage": 1, "Astuce Force": 14, "Suc Digestif": 4, "Air Veinard": 1, "Moi d’Abord": 1, "Photocopie": 1, "Permuforce": 14, "Permugarde": 14, "Punition": 17, "Dernier Recours": 1, "Soucigraine": 12, "Coup Bas": 17, "Pics Toxik": 4, "Permucœur": 14, "Anneau Hydro": 11, "Vol Magnétik": 13, "Boutefeu": 10, "Forte-Paume": 2, "Aurasphère": 2, "Poliroche": 6, "Direct Toxik": 4, "Vibrobscur": 17, "Tranche-Nuit": 17, "Hydro-Queue": 11, "Canon Graine": 12, "Lame d’Air": 3, "Plaie Croix": 7, "Bourdon": 7, "Draco-Choc": 16, "Draco-Charge": 16, "Rayon Gemme": 6, "Vampi-Poing": 2, "Onde Vide": 2, "Exploforce": 2, "Éco-Sphère": 12, "Rapace": 3, "Telluriforce": 5, "Passe-Passe": 17, "Giga Impact": 1, "Machination": 17, "Pisto-Poing": 9, "Avalanche": 15, "Éclats Glace": 15, "Griffe Ombre": 8, "Crocs Éclair": 13, "Crocs Givre": 15, "Crocs Feu": 10, "Ombre Portée": 8, "Boue-Bombe": 5, "Coupe Psycho": 14, "Psykoud’Boul": 14, "Miroi-Tir": 9, "Luminocanon": 9, "Escalade": 1, "Anti-Brume": 3, "Distorsion": 14, "Draco-Météore": 16, "Coup d’Jus": 13, "Ébullilave": 10, "Tempête Verte": 12, "Mégafouet": 12, "Roc-Boulet": 6, "Poison Croix": 4, "Détricanon": 4, "Tête de Fer": 9, "Bombe Aimant": 9, "Lame de Roc": 6, "Séduction": 1, "Piège de Roc": 6, "Nœud Herbe": 12, "Babil": 3, "Jugement": 1, "Piqûre": 7, "Rayon Chargé": 13, "Martobois": 12, "Aqua-Jet": 11, "Appel Attaque": 7, "Appel Défense": 7, "Appel Soins": 7, "Fracass’Tête": 6, "Coup Double": 1, "Hurle-Temps": 16, "Spatio-Rift": 16, "Danse Lune": 14, "Presse": 1, "Vortex Magma": 10, "Trou Noir": 17, "Fulmigraine": 12, "Vent Mauvais": 8, "Revenant": 8, "Aiguisage": 17, "Garde Large": 6, "Partage Garde": 14, "Partage Force": 14, "Zone Étrange": 14, "Choc Psy": 14, "Choc Venin": 4, "Allègement": 9, "Poudre Fureur": 7, "Lévikinésie": 14, "Zone Magique": 14, "Anti-Air": 6, "Yama Arashi": 2, "Rebondifeu": 10, "Cradovague": 4, "Papillodanse": 7, "Tacle Lourd": 9, "Synchropeine": 14, "Boule Élek": 13, "Détrempage": 11, "Nitrocharge": 10, "Enroulement": 4, "Balayette": 2, "Bombe Acide": 4, "Tricherie": 17, "Rayon Simple": 1, "Ten-Danse": 1, "Après Vous": 1, "Chant Canon": 1, "Écho": 1, "Attrition": 1, "Bain de Smog": 4, "Force Ajoutée": 14, "Prévention": 2, "Interversion": 14, "Ébullition": 11, "Exuviation": 1, "Vibra Soin": 14, "Châtiment": 8, "Chute Libre": 3, "Chgt Vitesse": 9, "Projection": 2, "Calcination": 10, "À la Queue": 17, "Acrobatie": 3, "Copie-Type": 1, "Vengeance": 1, "Tout ou Rien": 2, "Passe-Cadeau": 1, "Feu d’Enfer": 10, "Aire d’Eau": 11, "Aire de Feu": 10, "Aire d’Herbe": 12, "Change Éclair": 13, "Survinsecte": 7, "Piétisol": 5, "Souffle Glacé": 15, "Draco-Queue": 16, "Rengorgement": 1, "Toile Élek": 13, "Éclair Fou": 13, "Tunnelier": 5, "Double Baffe": 16, "Crève-Cœur": 14, "Encornebois": 12, "Lame Sainte": 2, "Coqui-Lame": 11, "Tacle Feu": 10, "Phytomixeur": 12, "Bulldoboule": 7, "Cotogarde": 12, "Explonuit": 17, "Frappe Psy": 14, "Plumo-Queue": 1, "Vent Violent": 3, "Peignée": 1, "Lancécrou": 9, "Incendie": 10, "Techno-Buster": 1, "Chant Antique": 1, "Lame Ointe": 2, "Ère Glaciaire": 15, "Charge Foudre": 13, "Flamme Bleue": 10, "Danse du Feu": 10, "Éclair Gelé": 15, "Feu Glacé": 15, "Aboiement": 17, "Chute Glace": 15, "Coup Victoire": 10, "Flamme Croix": 10, "Éclair Croix": 13, "Flying Press": 2, "Tatamigaeshi": 2, "Éructation": 4, "Fertilisation": 5, "Toile Gluante": 7, "Dard Mortel": 7, "Hantise": 8, "Halloween": 8, "Râle Mâle": 1, "Déluge Plasmique": 13, "Parabocharge": 13, "Maléfice Sylvain": 12, "Tempête Florale": 12, "Lyophilisation": 15, "Voix Enjôleuse": 18, "Dernier Mot": 17, "Renversement": 17, "Vampibaiser": 18, "Vigilance": 18, "Garde Florale": 18, "Champ Herbu": 12, "Champ Brumeux": 18, "Électrisation": 13, "Câlinerie": 18, "Vent Féérique": 18, "Pouvoir Lunaire": 18, "Bang Sonique": 1, "Verrou Enchanté": 18, "Bouclier Royal": 9, "Camaraderie": 1, "Confidence": 1, "Orage Adamantin": 6, "Jet de Vapeur": 11, "TrouDimensionnel": 14, "Sheauriken": 11, "Feu Ensorcelé": 10, "Pico-Défense": 12, "Brume Capiteuse": 18, "Ondes Étranges": 13, "Piège de Venin": 4, "Nuée de Poudre": 7, "Géo-Contrôle": 18, "Magné-Contrôle": 13, "Étrennes": 1, "Champ Électrifié": 13, "Éclat Magique": 18, "Célébration": 1, "Mains Jointes": 1, "Regard Touchant": 18, "Frotte-Frimousse": 13, "Retenue": 1, "Harcèlement": 7, "Poing Boost": 2, "Mort’Ailes": 3, "Myria-Flèches": 5, "Myria-Vagues": 5, "Force Chtonienne": 5, "Lumière du Néant": 18, "Onde Originelle": 11, "Lame Pangéenne": 5, "Draco-Ascension": 3, "Furie Dimension": 17, "Turbo-Charge Bulldozer": 1, "Combo Hyper-Furie": 2, "Piqué Supersonique": 3, "Déluge Causti-Toxique": 4, "Éruption Géo-Sismique": 5, "Apocalypse Gigalithique": 6, "Cocon Fatal": 7, "Appel des Ombres Éternelles": 8, "Vrille Maximum": 9, "Pyro-Explosion Cataclysmique": 10, "Super Tourbillon Abyssal": 11, "Pétalexplosion Éblouissante": 12, "Fulguro-Lance Gigavolt": 13, "Psycho-Pulvérisation EX": 14, "Laser Cryogénique": 15, "Chaos Draconique": 16, "Trou Noir des Ombres": 17, "Impact Choupinova": 18, "Pikachute Foudroyante": 13, "Amass’Sable": 5, "Escarmouche": 7, "Blockhaus": 4, "Tisse Ombre": 8, "Dark Lariat": 17, "Aria de l’Écume": 11, "Marteau de Glace": 15, "Soin Floral": 18, "Cavalerie Lourde": 5, "Vole-Force": 12, "Lame Solaire": 12, "Feuillage": 12, "Projecteur": 1, "Fil Toxique": 4, "Affilage": 1, "Engrenage": 9, "Exécu-Son": 17, "Boule Pollen": 7, "Ancrage": 9, "Champ Psychique": 14, "Furie-Bond": 7, "Fouet de Feu": 10, "Arrogance": 17, "Flamme Ultime": 10, "Permuvitesse": 14, "Estocorne": 9, "Purification": 4, "Danse Éveil": 1, "Sanction Suprême": 16, "Botte Sucrette": 12, "Sommation": 14, "Bec-Canon": 3, "Vibrécaille": 16, "Draco-Marteau": 16, "Centrifugifle": 17, "Voile Aurore": 15, "Fureur des Plumes Spectrales": 8, "Dark Body Press": 17, "Symphonie des Ondines": 11, "Colère du Gardien d’Alola": 18, "Fauche-Âme des Sept Étoiles": 8, "Électro-Surf Survolté": 13, "Gare au Ronflex": 1, "Neuf pour Un": 1, "Supernova Originelle": 14, "Carapiège": 10, "Canon Floral": 18, "Psycho-Croc": 14, "Trépignement": 5, "Os Ombre": 8, "Vif Roc": 6, "Aqua-Brèche": 11, "Laser Prisme": 14, "Clepto-Mânes": 8, "Choc Météore": 9, "Rayon Spectral": 8, "Larme à l’Œil": 1, "Électrikipik": 13, "Ire de la Nature": 18, "Coup Varia-Type": 1, "Giga-Tonnerre": 13, "Caboche-Kaboum": 10, "Plasma Punch": 13, "Photo-Geyser": 14, "Apocalypsis Luminis": 14, "Hélio-Choc Dévastateur": 9, "Rayons Séléno-Explosifs": 8, "Patati-Patattrape": 18, "Hurlement des Roches-Lames": 6, "Dracacophonie Flamboyante": 16};
const COL =
  "#A8A77A,#C22E28,#A98FF3,#A33EA1,#E2BF65,#B6A136,#A6B91A,#735797,#B7B7CE,#EE8130,#6390F0,#7AC74C,#F7D02C,#F95587,#96D9D6,#6F35FC,#705746,#D685AD".split(
    ",",
  );

const clair = (i) => ([2, 4, 8, 11, 16, 17].includes(i) ? "#fff" : "#15181f");
const icone = (i) =>
  `<img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/small/${i}.png" alt="" onerror="this.remove()">`;
const type = (t) => {
  const i = TID[t];
  return i ? `<span class="type">${icone(i)}${t}</span>` : "";
};
const typeAtk = (n) => {
  const k = Object.keys(MT).find(
    (x) =>
      x.toLowerCase() ==
      String(n || "")
        .trim()
        .toLowerCase(),
  );
  let i = k ? MT[k] : 0;
  return i == 18 && J.max <= 649 ? 1 : i;
};
const attaques = (r, col) =>
  `<div class="moves${col ? " col" : ""}">${[r.c1, r.c2, r.c3, r.c4]
    .map((c, n) => {
      const i = typeAtk(c);
      const lab = `data-cap="${dire("Capacité", "Move")} ${n + 1}"`;
      return i
        ? `<span class="move" ${lab} style="background:${COL[i - 1]};color:${clair(i)}">${icone(i)}${esc(c)}</span>`
        : `<span class="move" ${lab}>${c ? esc(c) : "–"}</span>`;
    })
    .join("")}</div>`;

function chercher() {
  const q = ($("#q").value || "").toLowerCase().trim(),
    t = $("#ft").value,
    res = $("#fr").value,
    tri = $("#fs").value,
    list = $("#list"),
    items = [...list.querySelectorAll(".item")],
    actif = !!(q || t || res);
  let vus = 0;
  items.forEach((d) => {
    const ok =
      (!q || (d.textContent + " " + d.dataset.en).toLowerCase().includes(q)) &&
      (!t || (d.dataset.t || "").split(",").includes(t)) &&
      (!res || (res == "win") == (d.dataset.win == "1"));
    if (ok) vus++;
    d.style.display = ok && (!d.classList.contains("sup") || actif || list.classList.contains("all")) ? "block" : "none";
  });
  const cle = (d) => +d.dataset.n || 0,
    num = (d) => +d.dataset.num || 0;
  items
    .sort((a, b) =>
      tri == "recent" ? num(b) - num(a) : tri == "old" ? num(a) - num(b) : cle(b) - cle(a) || num(b) - num(a),
    )
    .forEach((d) => list.appendChild(d));
  $("#fcount").textContent = dire(`${vus} run(s) sur ${items.length}`, `${vus} of ${items.length} run(s)`);
  const more = $("#fmore"),
    sup = items.filter((d) => d.classList.contains("sup")).length;
  more.classList.toggle("hide", !sup || list.classList.contains("all") || actif);
  more.textContent = dire(`Afficher toutes les runs (${items.length})`, `Show all runs (${items.length})`);
}

function tuiles() {
  const best = Math.max(0, ...runs.map((r) => r.n)),
    moy = runs.length ? (runs.reduce((a, r) => a + r.n, 0) / runs.length).toFixed(1) : 0;
  const next = best < B.length ? B[best][0].split(" · ")[0] : "Terminé";
  $("#tiles").innerHTML = [
    [best + " / " + B.length, "record de boss"],
    [String(moy).replace(".", ","), "boss en moyenne"],
    [next, "prochain objectif"],
  ]
    .map(([v, t]) => `<div class="box"><strong>${v}</strong>${t}</div>`)
    .join("");
}
function render() {
  $("#gname").textContent = J.nom;
  $("#ranklist").innerHTML =
    [...runs]
      .sort((a, b) => b.n - a.n || a.num - b.num)
      .slice(0, 15)
      .map(
        (r, i) =>
          `<a href="#runs" data-num="${r.num}"><i>${i + 1}</i>${img(r.p, "mini")}<div><b>${esc(r.p)}</b><br><small>Essai n° ${r.num}</small></div><span class="end">${r.n ? face(r.n - 1) : ""}<small>${r.n ? B[r.n - 1][0].split(" · ")[0] : "Aucun boss"}<br>${r.n} / ${B.length}</small></span></a>`,
      )
      .join("") || "<small>Pas encore de run sur ce jeu.</small>";
  $("#last").innerHTML =
    [...runs]
      .sort((a, b) => b.num - a.num)
      .slice(0, 3)
      .map(
        (r) =>
          `<div class="row" data-num="${r.num}" tabindex="0" role="button">${img(r.p, "mini")}<div><b>${esc(r.p)}</b><br><small>Essai n° ${r.num}${r.lieu ? ", " + esc(r.lieu) : ""}</small></div><span>${r.n} / ${B.length} boss</span></div>`,
      )
      .join("") || "Aucune run notée pour le moment.";
  tuiles();
  setTimeout(chercher);
  extras();
  statsPlus();
  outilsStats();
  const demo = !runs.length;
  const L = (demo ? [] : runs).slice().sort((a, b) => b.n - a.n || a.num - b.num);
  const best = demo ? 0 : L[0].n;
  $("#rec").textContent =
    (demo
      ? "Aucune run notée pour l’instant"
      : `${runs.length} run(s), record : ${best} boss sur ${B.length}`) +
    (canSave ? "" : " (sauvegarde impossible ici : ouvre le fichier dans ton navigateur)");
  $("#top").innerHTML = cards(best);
  $("#stats_").innerHTML = demo
    ? "Les statistiques apparaîtront après ta première run."
    : `<b>Pokémon :</b> ${top3("adv")
        .map(([n, c]) => `${img(n, "mini")} ${esc(n)} × ${c}`)
        .join(", ")}<br><b>Lieux :</b> ${top3("lieu")
        .map(([n, c]) => `${esc(n)} × ${c}`)
        .join(", ")}`;
  $("#list").innerHTML =
    L.map(
      (r, i) =>
        `<details class="item${i >= 15 ? " sup" : ""}" data-num="${r.num}" data-t="${esc([r.t1, r.t2].join())}" data-win="${r.n == B.length ? 1 : 0}" data-n="${r.n}" data-ord="${i}" data-en="${esc([r.p, r.adv].map((n) => nomEN(n)).join(" "))}"><summary>${img(r.p, "mini")}<b>${i + 1}. ${esc(r.p)}</b>${
          (() => {
            try {
              return JSON.parse(localStorage.getItem("kaizo-pub"))[[jeu, r.num, r.date].join("|")];
            } catch (e) {
              return null;
            }
          })()
            ? `<em>🌐 ${dire("Partagée", "Shared")}</em>`
            : ""
        }<small>Essai n° ${r.num || "–"}</small>${dernier(r)}<b class="nb">${r.n} / ${B.length}</b></summary>${fiche(r, i + 1, demo)}</details>`,
    ).join("") || '<div class="box">Aucune run notée pour le moment.</div>';
  $("#best").innerHTML = demo
    ? '<div class="box">Ton record s’affichera ici.</div>'
    : fiche(L[0], 1, true, "best");
  const morts = runs.filter((r) => r.n < B.length),
    k = {};
  morts.forEach((r) => (k[r.n] = (k[r.n] || 0) + 1));
  $("#killers").innerHTML =
    Object.entries(k)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(
        ([n, c]) =>
          `<div><span class="tag">${B[n][0]}</span> ${c} run(s) arrêtée(s) avant de le battre</div>`,
      )
      .join("") || "Aucune défaite notée.";
  $("#graves").innerHTML =
    morts.map((r) => `<span class="tomb">${img(r.p)}${esc(r.p)}<br>n° ${r.num}</span>`).join("") ||
    "Personne ici pour le moment.";
  const pk = {};
  runs.forEach((r) => (pk[r.p] = pk[r.p] || []).push(r.n));
  $("#perpoke").innerHTML = runs.length
    ? `<table><tr><th>Pokémon</th><th>Runs</th><th>Record</th><th>Moyenne</th></tr>${Object.entries(pk)
        .sort((a, b) => Math.max(...b[1]) - Math.max(...a[1]))
        .map(
          ([p, l]) =>
            `<tr><td>${img(p, "mini")} ${esc(p)}</td><td>${l.length}</td><td>${Math.max(...l)}</td><td>${(l.reduce((a, n) => a + n, 0) / l.length).toFixed(1).replace(".", ",")}</td></tr>`,
        )
        .join("")}</table>`
    : "Les statistiques apparaîtront après ta première run.";
  $("#cmp").innerHTML = `<table><tr><th>Jeu</th><th>Record</th><th>Avancée</th></tr>${[
    "rfvf",
    "emeraude",
    "platine",
    "hgss",
    "nb",
    "n2b2",
    "xy",
    "rosa",
    "usul",
  ]
    .map((k) => [k, G[k]])
    .map(([k, g]) => {
      let l = [],
        e = 0;
      try {
        const v = JSON.parse(localStorage.getItem("kaizo-" + k));
        l = Array.isArray(v) ? v.filter(Boolean) : [];
        e = +localStorage.getItem("kaizo-" + k + "-essais") || 0;
      } catch (x) {}
      const best = Math.max(0, ...l.map((r) => r.n)),
        t = g.b.split(",").length;
      return `<tr><td>${g.nom}</td><td>${best} / ${t}</td><td><div class="bar"><span style="width:${(best / t) * 100}%"></span></div></td></tr>`;
    })
    .join("")}</table>`;
  const bt = {};
  runs.forEach((r) => [r.t1, r.t2].forEach((t) => t && (bt[t] = Math.max(bt[t] || 0, r.n))));
  $("#bytype").innerHTML =
    "<b>Record par type</b><br>" +
    (Object.entries(bt)
      .sort((a, b) => b[1] - a[1])
      .map(([t, n]) => `<span class="tag">${type(t)} ${n}</span>`)
      .join("") || "Pas encore de données.");
}
f.n.onchange = () => {
  const w = f.n.value == B.length;
  for (const k of ["lieu", "dres", "adv"]) {
    f[k].required = !w;
    f[k].disabled = w;
  }
};
f.onreset = () => setTimeout(f.n.onchange);
f.onsubmit = (e) => {
  e.preventDefault();
  const r = Object.fromEntries(new FormData(f));
  const win = r.n == B.length;
  if (!id(r.p) || (!win && !id(r.adv))) {
    $("#err").textContent = "Choisis les deux Pokémon dans la liste proposée.";
    return;
  }
  $("#err").textContent = "";
  r.p = nomFR(r.p);
  r.adv = win ? "" : nomFR(r.adv);
  r.n = +r.n || 0;
  if (!r.n && !(edit && (runs.find((x) => x.num == edit) || {}).n === 0)) {
    $("#err").textContent = "Il faut avoir battu au moins le premier champion pour enregistrer une run.";
    return;
  }
  const txt = (v) => String(v ?? "").trim(),
    stKeys = STATS.map(([k]) => [k, "st_" + k]),
    stRaw = stKeys.map(([, k]) => txt(r[k])),
    ivRaw = IVS.map(([, k]) => txt(r[k]));
  if (stRaw.some(Boolean)) {
    const v = stRaw.map(Number);
    if (stRaw.some((x) => !x) || v.some((x) => !Number.isInteger(x) || x < 1 || x > 999)) {
      $("#err").textContent = dire(
        "Complète les 6 stats (nombres entiers de 1 à 999) ou laisse-les vides.",
        "Fill in all 6 stats (whole numbers from 1 to 999) or leave them empty.",
      );
      return;
    }
    r.stats = Object.fromEntries(stKeys.map(([k], i) => [k, v[i]]));
  }
  if (ivRaw.some(Boolean)) {
    const v = ivRaw.map(Number);
    if (ivRaw.some((x) => !x) || v.some((x) => !Number.isFinite(x) || x < 0 || x > 31)) {
      $("#err").textContent = dire(
        "Complète les 3 IV (de 0 à 31) ou laisse-les vides.",
        "Fill in all 3 IVs (from 0 to 31) or leave them empty.",
      );
      return;
    }
    const [max, moyen, min] = v.map((x) => Math.round(x * 10) / 10);
    if (min > moyen || moyen > max) {
      $("#err").textContent = dire(
        "IV : le minimum doit être inférieur ou égal au moyen, et le moyen au maximum.",
        "IVs: minimum must be lower than or equal to average, and average to maximum.",
      );
      return;
    }
    const total = Math.round(moyen * 6);
    r.iv = { min, moyen, max, total, qualite: Math.round((total / 186) * 100) };
  }
  for (const [, k] of [...stKeys, ...IVS]) delete r[k];
  const old = runs.findIndex((x) => x.num == edit);
  r.num = old < 0 ? total() + 1 : edit;
  if (old < 0) setTotal(r.num);
  r.date = old < 0 ? new Date().toISOString() : runs[old].date;
  if (old < 0 && runs.length && r.n > Math.max(...runs.map((x) => x.n))) setTimeout(() => record(r), 50);
  old < 0 ? runs.push(r) : (runs[old] = r);
  if (fromLive && old < 0) {
    live = { p: "", n: 0, t: 0, start: 0 };
    fromLive = false;
    garder();
  }
  edit = 0;
  $("#go").textContent = "Ajouter au classement";
  f.reset();
  save();
  $("#saisie").classList.add("hide");
};
$("#list").onclick = (e) => {
  const m = e.target.closest("[data-e]");
  if (m) {
    const r = runs.find((x) => x.num == m.dataset.e);
    edit = r.num;
    if (![...f.lieu.options].some((o) => o.value == r.lieu)) f.lieu.add(new Option(r.lieu));
    for (const k of [
      "p",
      "lieu",
      "dres",
      "adv",
      "n",
      "niv",
      "talent",
      "nat",
      "c1",
      "c2",
      "c3",
      "c4",
      "t1",
      "t2",
      "note",
      "bst",
      "dur",
      "video",
      "seed",
    ])
      f[k].value = k == "n" ? r[k] || "" : r[k] || "";
    for (const [k] of STATS) f["st_" + k].value = r.stats ? r.stats[k] : "";
    for (const [k, n] of IVS) f[n].value = r.iv ? r.iv[k] : "";
    f.n.onchange();
    f.n.required = r.n > 0;
    $("#go").textContent = "Enregistrer les changements";
    location.hash = "jouer";
    ouvrir();
    return;
  }
  const b = e.target.closest("[data-d]");
  if (!b) return;
  if (!b.dataset.ok) {
    b.dataset.ok = 1;
    b.textContent = "Cliquer encore pour confirmer";
    return;
  }
  runs = runs.filter((r) => r.num != b.dataset.d);
  save();
};
$("#exp").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ jeu, runs, essais: total() })], { type: "application/json" }),
  );
  a.download = `runs-kaizo-${jeu}.json`;
  a.click();
};
$("#imp").onchange = async (e) => {
  try {
    const d = JSON.parse(await e.target.files[0].text());
    const l = Array.isArray(d) ? d : d.runs;
    if (!Array.isArray(l) || (d.jeu || "platine") != jeu) throw 0;
    runs = l.map(propre);
    setTotal(+d.essais || 0);
    save();
  } catch (x) {
    $("#err").textContent = "Ce fichier n’est pas une sauvegarde valide pour ce jeu.";
  }
};
const NAT =
  "Hardi,Solo,Brave,Rigide,Mauvais,Assuré,Docile,Relax,Malin,Lâche,Timide,Pressé,Sérieux,Jovial,Naïf,Modeste,Doux,Discret,Pudique,Foufou,Calme,Gentil,Malpoli,Prudent,Bizarre".split(
    ",",
  );
f.nat.innerHTML = '<option value="">Non notée</option>' + NAT.map((n) => `<option>${n}</option>`).join("");
const opts = (l) => l.map((x) => `<option value="${esc(x)}">`).join("");
$("#tal").innerHTML = opts(["Absentéisme", "Absorbe-Eau", "Absorbe-Volt", "Acharné", "Adaptabilité", "Agitation", "Ailes Bourrasque", "Air Lock", "Alerte Neige", "Amour Filial", "Analyste", "Animacœur", "Annule Garde", "Anti-Bruit", "Anticipation", "Aquabulle", "Armumagma", "Armurbaston", "Armurouillée", "Aroma-Voile", "Attention", "Aura Féérique", "Aura Inversée", "Aura Ténébreuse", "Baigne Sable", "Bajoues", "Banc", "Battant", "Batterie", "Benêt", "Boom Final", "Boost Chimère", "Bouclier-Carcan", "Boule de Poils", "Brasier", "Brise Moule", "Calque", "Chanceux", "Chasse-Neige", "Cherche Miel", "Chlorophylle", "Ciel Gris", "Coloforce", "Colérique", "Contestation", "Coque Armure", "Corps Ardent", "Corps Coloré", "Corps Gel", "Corps Maudit", "Corps Sain", "Corrosion", "Crachin", "Cran", "Cruauté", "Créa-Brume", "Créa-Herbe", "Créa-Psy", "Créa-Élec", "Cuvette", "Cérébro-Force", "Cœur Noble", "Cœur Soin", "Cœur de Coq", "Danseuse", "Don Floral", "Début Calme", "Déclic Tactique", "Défaitiste", "Délestage", "Endurance", "Engrais", "Envelocape", "Escampette", "Esprit Vital", "Essaim", "Expert Acier", "Expuls’Organes", "Fantômasque", "Farceur", "Fermeté", "Feuille Garde", "Filature", "Filtre", "Flora-Voile", "Folle Furie", "Force Pure", "Force Sable", "Force Soleil", "Fouille", "Frein", "Fuite", "Garde Magik", "Garde Mystik", "Garde-Ami", "Glissade", "Gloutonnerie", "Glu", "Gluco-Voile", "Griffe Dure", "Heavy Metal", "Herbivore", "Homochromie", "Hydrata-Son", "Hydratation", "Hyper Cutter", "Hypersommeil", "Ignifu-Voile", "Ignifugé", "Illusion", "Impassible", "Imposteur", "Impudence", "Inconscient", "Infiltration", "Insomnia", "Intimidation", "Isograisse", "Joli Sourire", "Lavabo", "Lentiteintée", "Light Metal", "Longue Portée", "Lumiattirance", "Lunatique", "Lévitation", "Magicien", "Magnépiège", "Maladresse", "Marque Ombre", "Matinal", "Mauvais Rêve", "Mer Primaire", "Miroir Magik", "Mode Transe", "Moins", "Moiteur", "Momie", "Motorisé", "Mue", "Multi-Coups", "Multi-Type", "Multiécaille", "Mèche Rebelle", "Médic Nature", "Méga Blaster", "Métallo-Garde", "Météo", "Normalise", "Osmose", "Paratonnerre", "Pare-Balles", "Peau Céleste", "Peau Dure", "Peau Féérique", "Peau Gelée", "Peau Miracle", "Peau Sèche", "Peau Électrique", "Phobique", "Pickpocket", "Pied Véloce", "Pieds Confus", "Piège Sable", "Plus", "Poing de Fer", "Point Poison", "Poisseux", "Pose Spore", "Pression", "Prestance Royale", "Prioguérison", "Prisme-Armure", "Prognathe", "Protéen", "Prédiction", "Puanteur", "Querelleur", "Rage Brûlure", "Rage Poison", "Ramassage", "Rassemblement", "Receveur", "Regard Vif", "Repli Tactique", "Rideau Neige", "Rivalité", "Récolte", "Régé-Force", "Sable Humide", "Sable Volant", "Sans Limite", "Simple", "Sniper", "Soin Poison", "Solide Roc", "Souffle Delta", "Spectro-Bouclier", "Statik", "Suintement", "Surf Caudal", "Symbiose", "Synchro", "Synergie", "Système Alpha", "Sécheresse", "Sérénité", "Technicien", "Tempo Perso", "Tension", "Terre Finale", "Toison Herbue", "Toison Épaisse", "Torche", "Torrent", "Toxitouche", "Turbo", "Turbo Brasier", "Télécharge", "Télépathe", "Téméraire", "Téra-Voltage", "Tête de Roc", "Vaccin", "Ventouse", "Victorieux", "Voile Sable", "Écaille Spéciale", "Échauffement", "Écran Fumée", "Écran Poudre", "Épine de Fer", "Œil Composé"]);
$("#cap").innerHTML = opts(["Aboiement", "Abri", "Abîme", "Acidarmure", "Acide", "Acrobatie", "Acupression", "Affilage", "Affûtage", "Aiguisage", "Ailes d’Acier", "Air Veinard", "Aire de Feu", "Aire d’Eau", "Aire d’Herbe", "Allègement", "Amass’Sable", "Amnésie", "Ampleur", "Ancrage", "Anneau Hydro", "Anti-Air", "Anti-Brume", "Anti-Soin", "Apocalypse Gigalithique", "Apocalypse Gigalithique", "Apocalypsis Luminis", "Appel Attaque", "Appel Défense", "Appel Soins", "Appel des Ombres Éternelles", "Appel des Ombres Éternelles", "Après Vous", "Aqua-Brèche", "Aqua-Jet", "Aria de l’Écume", "Armure", "Aromathérapie", "Arrogance", "Assistance", "Assurance", "Astuce Force", "Atout", "Atterrissage", "Attraction", "Attrition", "Aurasphère", "Aurore", "Avalanche", "Avale", "Aéroblast", "Aéropique", "Babil", "Bain de Smog", "Balance", "Balayage", "Balayette", "Balle Graine", "Ball’Brume", "Ball’Glace", "Ball’Météo", "Ball’Ombre", "Bang Sonique", "Barrage", "Baston", "Bec Vrille", "Bec-Canon", "Berceuse", "Blabla Dodo", "Blizzard", "Blockhaus", "Bluff", "Bombe Acide", "Bombe Aimant", "Bombe Beurk", "Bombe Œuf", "Boost", "Botte Sucrette", "Bouclier", "Bouclier Royal", "Boue-Bombe", "Boule Pollen", "Boule Roc", "Boule Élek", "Boul’Armure", "Bourdon", "Boutefeu", "Brouhaha", "Brouillard", "Brume", "Brume Capiteuse", "Bulldoboule", "Bulles d’O", "Buée Noire", "Bâillement", "Bélier", "Caboche-Kaboum", "Cadeau", "Cage Éclair", "Calcination", "Camaraderie", "Camouflage", "Canicule", "Canon Floral", "Canon Graine", "Carapiège", "Cascade", "Casse-Brique", "Cauchemar", "Cavalerie Lourde", "Centrifugifle", "Champ Brumeux", "Champ Herbu", "Champ Psychique", "Champ Électrifié", "Change Éclair", "Chant Antique", "Chant Canon", "Chaos Draconique", "Chaos Draconique", "Charge", "Charge Foudre", "Charge Os", "Chargeur", "Charme", "Chatouille", "Chgt Vitesse", "Choc Mental", "Choc Météore", "Choc Psy", "Choc Venin", "Chute Glace", "Chute Libre", "Châtiment", "Clairvoyance", "Claquoir", "Clepto-Mânes", "Clonage", "Close Combat", "Cocon Fatal", "Cocon Fatal", "Cogne", "Cognobidon", "Colère", "Colère du Gardien d’Alola", "Combo Hyper-Furie", "Combo Hyper-Furie", "Combo-Griffe", "Confidence", "Constriction", "Contre", "Conversion", "Conversion 2", "Copie", "Copie-Type", "Coqui-Lame", "Corps Perdu", "Cotogarde", "Coud’Boue", "Coud’Krâne", "Coup Bas", "Coup Croix", "Coup Double", "Coup Varia-Type", "Coup Victoire", "Coup d’Boule", "Coup d’Jus", "Coup d’Main", "Coupe", "Coupe Psycho", "Coupe-Vent", "Cradovague", "Croc Fatal", "Croc de Mort", "Crochet Venin", "Croco Larme", "Crocs Feu", "Crocs Givre", "Crocs Éclair", "Croissance", "Cru-Ailes", "Crève-Cœur", "Cyclone", "Câlinerie", "Célébration", "Damoclès", "Danse Draco", "Danse Flammes", "Danse Fleurs", "Danse Folle", "Danse Lames", "Danse Lune", "Danse Pluie", "Danse Plumes", "Danse du Feu", "Danse Éveil", "Dard Mortel", "Dard-Nuée", "Dard-Venin", "Dark Body Press", "Dark Lariat", "Demi-Tour", "Dernier Mot", "Dernier Recours", "Destruction", "Direct Toxik", "Distorsion", "Don Naturel", "Double Baffe", "Double Dard", "Double Pied", "Doux Baiser", "Doux Parfum", "Dracacophonie Flamboyante", "Draco-Ascension", "Draco-Charge", "Draco-Choc", "Draco-Griffe", "Draco-Marteau", "Draco-Météore", "Draco-Queue", "Draco-Rage", "Draco-Souffle", "Dynamo-Poing", "Déflagration", "Dégommage", "Déluge Causti-Toxique", "Déluge Causti-Toxique", "Déluge Plasmique", "Dépit", "Détection", "Détrempage", "Détricanon", "Détritus", "Dévorêve", "E-Coque", "Effort", "Embargo", "Empal’Korne", "Encore", "Encornebois", "Engrenage", "Enroulement", "Entrave", "Escalade", "Escarmouche", "Essorage", "Estocorne", "Exploforce", "Explonuit", "Explosion", "Extrasenseur", "Exuviation", "Exécu-Son", "Fatal-Foudre", "Fauche-Âme des Sept Étoiles", "Faux-Chage", "Façade", "Feinte", "Fertilisation", "Feu Ensorcelé", "Feu Follet", "Feu Glacé", "Feu Sacré", "Feu d’Enfer", "Feuillage", "Feuille Magik", "Fil Toxique", "Flair", "Flamme Bleue", "Flamme Croix", "Flamme Ultime", "Flammèche", "Flash", "Flatterie", "Flying Press", "Force", "Force Ajoutée", "Force Cachée", "Force Chtonienne", "Force Cosmique", "Force Nature", "Force Poigne", "Forte-Paume", "Fouet Lianes", "Fouet de Feu", "Fracass’Tête", "Frappe Atlas", "Frappe Psy", "Frotte-Frimousse", "Frustration", "Frénésie", "Fulguro-Lance Gigavolt", "Fulguro-Lance Gigavolt", "Fulmifer", "Fulmigraine", "Fureur des Plumes Spectrales", "Furie", "Furie Dimension", "Furie-Bond", "Garde Florale", "Garde Large", "Gare au Ronflex", "Gaz Toxik", "Giclédo", "Giga Impact", "Giga-Sangsue", "Giga-Tonnerre", "Gigotage", "Glaciation", "Glas de Soin", "Gonflette", "Gravité", "Gribouille", "Griffe", "Griffe Acier", "Griffe Ombre", "Grimace", "Grincement", "Grobisou", "Grondement", "Groz’Yeux", "Grêle", "Guillotine", "Gyroballe", "Géo-Contrôle", "Halloween", "Hantise", "Harcèlement", "Hurle-Temps", "Hurlement", "Hurlement des Roches-Lames", "Hydro-Queue", "Hydroblast", "Hydrocanon", "Hypnose", "Hâte", "Hélio-Choc Dévastateur", "Imitation", "Impact Choupinova", "Impact Choupinova", "Implore", "Incendie", "Interversion", "Ire de la Nature", "Jackpot", "Jet de Sable", "Jet de Vapeur", "Jet-Pierres", "Jugement", "Koud’Korne", "Lait à Boire", "Lame Feuille", "Lame Ointe", "Lame Pangéenne", "Lame Sainte", "Lame Solaire", "Lame de Roc", "Lame d’Air", "Lance-Boue", "Lance-Flammes", "Lance-Soleil", "Lancécrou", "Larcin", "Larme à l’Œil", "Laser Cryogénique", "Laser Cryogénique", "Laser Glace", "Laser Prisme", "Lien du Destin", "Ligotage", "Lilliput", "Lire-Esprit", "Lumi-Queue", "Lumi-Éclat", "Luminocanon", "Lumière du Néant", "Lutte", "Lyophilisation", "Léchouille", "Lévikinésie", "Mach Punch", "Machination", "Magné-Contrôle", "Mains Jointes", "Malédiction", "Maléfice Sylvain", "Mania", "Marteau de Glace", "Marto-Poing", "Martobois", "Massd’Os", "Mawashi Geri", "Mimi-Queue", "Mimique", "Miroi-Tir", "Mitra-Poing", "Moi d’Abord", "Morphing", "Morsure", "Mort’Ailes", "Mur Lumière", "Mur de Fer", "Myria-Flèches", "Myria-Vagues", "Mâchouille", "Méga-Sangsue", "Mégacorne", "Mégafouet", "Mégaphone", "Métronome", "Météores", "Neuf pour Un", "Nitrocharge", "Nuée de Poudre", "Nœud Herbe", "Ocroupi", "Octazooka", "Ombre Nocturne", "Ombre Portée", "Onde Boréale", "Onde Folie", "Onde Originelle", "Onde Vide", "Onde de Choc", "Ondes Étranges", "Orage Adamantin", "Os Ombre", "Osmerang", "Ouragan", "Papillodanse", "Par Ici", "Para-Spore", "Parabocharge", "Paresse", "Partage Force", "Partage Garde", "Passe-Cadeau", "Passe-Passe", "Patati-Patattrape", "Patience", "Peignée", "Permucœur", "Permuforce", "Permugarde", "Permuvitesse", "Photo-Geyser", "Photocopie", "Phytomixeur", "Picanon", "Pico-Défense", "Picore", "Picots", "Picpic", "Pics Toxik", "Pied Brûleur", "Pied Sauté", "Pied Voltige", "Pikachute Foudroyante", "Pilonnage", "Pince-Masse", "Piqué", "Piqué Supersonique", "Piqué Supersonique", "Piqûre", "Pisto-Poing", "Pistolet à O", "Piège de Roc", "Piège de Venin", "Piétisol", "Plaie Croix", "Plaquage", "Plasma Punch", "Plongée", "Plumo-Queue", "Plénitude", "Poing Boost", "Poing Comète", "Poing Dard", "Poing Feu", "Poing Glace", "Poing Karaté", "Poing Météore", "Poing Ombre", "Poing Éclair", "Poison Croix", "Poliroche", "Possessif", "Poudre Dodo", "Poudre Fureur", "Poudre Toxik", "Poudreuse", "Poursuite", "Pouvoir Antique", "Pouvoir Lunaire", "Prescience", "Presse", "Projecteur", "Projection", "Protection", "Provoc", "Prévention", "Psycho-Boost", "Psycho-Croc", "Psycho-Pulvérisation EX", "Psycho-Pulvérisation EX", "Psyko", "Psykoud’Boul", "Puissance", "Puissance Cachée", "Punition", "Purification", "Purédpois", "Pyro-Explosion Cataclysmique", "Pyro-Explosion Cataclysmique", "Pétalexplosion Éblouissante", "Pétalexplosion Éblouissante", "Queue de Fer", "Queue-Poison", "Racines", "Rafale Feu", "Rafale Psy", "Rancune", "Rapace", "Rayon Chargé", "Rayon Gemme", "Rayon Lune", "Rayon Signal", "Rayon Simple", "Rayon Spectral", "Rayons Séléno-Explosifs", "Rebond", "Rebondifeu", "Recyclage", "Reflet", "Reflet Magik", "Regard Médusant", "Regard Noir", "Regard Touchant", "Relais", "Relâche", "Rengorgement", "Renversement", "Repli", "Repos", "Représailles", "Requiem", "Retenue", "Retour", "Revenant", "Riposte", "Roc-Boulet", "Ronflement", "Roue de Feu", "Roulade", "Rugissement", "Rune Protect", "Ruse", "Râle Mâle", "Régénération", "Réveil Forcé", "Sabotage", "Sacrifice", "Saisie", "Sanction Suprême", "Saumure", "Sheauriken", "Siffl’Herbe", "Siphon", "Soin", "Soin Floral", "Sommation", "Sonic Boom", "Soucigraine", "Souffle Glacé", "Souplesse", "Souvenir", "Spatio-Rift", "Spore", "Spore Coton", "Stalactite", "Stimulant", "Stockage", "Stratopercut", "Strido-Son", "Suc Digestif", "Super Tourbillon Abyssal", "Super Tourbillon Abyssal", "Supernova Originelle", "Surchauffe", "Surf", "Surpuissance", "Survinsecte", "Symphonie des Ondines", "Synchropeine", "Synthèse", "Sécrétion", "Séduction", "Séisme", "Tacle Feu", "Tacle Lourd", "Taillade", "Tatamigaeshi", "Techno-Buster", "Telluriforce", "Tempête Florale", "Tempête Verte", "Tempête de Sable", "Ten-Danse", "Tir de Boue", "Tisse Ombre", "Toile", "Toile Gluante", "Toile Élek", "Tomberoche", "Tonnerre", "Torgnoles", "Tornade", "Tour Rapide", "Tour de Magie", "Tourbi-Sable", "Tourmente", "Tourniquet", "Tout ou Rien", "Toxik", "Tranche", "Tranche-Nuit", "Tranch’Air", "Tranch’Herbe", "Trempette", "Tricherie", "Triplattaque", "Triple Pied", "Trou Noir", "Trou Noir des Ombres", "Trou Noir des Ombres", "TrouDimensionnel", "Trépignement", "Tunnel", "Tunnelier", "Turbo-Charge Bulldozer", "Turbo-Charge Bulldozer", "Télékinésie", "Téléport", "Ténacité", "Tête de Fer", "Ultimapoing", "Ultimawashi", "Ultralaser", "Ultrason", "Uppercut", "Vague Psy", "Vampi-Poing", "Vampibaiser", "Vampigraine", "Vampirisme", "Vantardise", "Vendetta", "Vengeance", "Vent Argenté", "Vent Arrière", "Vent Féérique", "Vent Glace", "Vent Mauvais", "Vent Violent", "Verrou Enchanté", "Verrouillage", "Vibra Soin", "Vibraqua", "Vibrobscur", "Vibrécaille", "Vif Roc", "Vigilance", "Vitesse Extrême", "Vive-Attaque", "Voile Aurore", "Voile Miroir", "Voix Enjôleuse", "Vol", "Vol Magnétik", "Vole-Force", "Vole-Vie", "Vortex Magma", "Vrille Maximum", "Vrille Maximum", "Végé-Attaque", "Vœu", "Vœu Destructeur", "Vœu Soin", "Yama Arashi", "Yoga", "Zone Magique", "Zone Étrange", "Zénith", "À la Queue", "Ère Glaciaire", "Éboulement", "Ébullilave", "Ébullition", "Échange", "Échange Psy", "Écho", "Éclair", "Éclair Croix", "Éclair Fou", "Éclair Gelé", "Éclat Magique", "Éclate Griffe", "Éclate-Roc", "Éclats Glace", "Éco-Sphère", "Écrasement", "Écras’Face", "Écume", "Élecanon", "Électacle", "Électrikipik", "Électrisation", "Électro-Surf Survolté", "Éructation", "Éruption", "Éruption Géo-Sismique", "Éruption Géo-Sismique", "Étincelle", "Étonnement", "Étreinte", "Étrennes", "Œil Miracle"]);
$("#plus").onclick = () => {
  setTotal(total() + 1);
  render();
};
$("#minus").onclick = () => {
  setTotal(total() - 1);
  render();
};
function extras() {
  $("#count").textContent = `Essais au total : ${total()} (dont ${runs.length} notés)`;
  const l = [...runs].sort((a, b) => a.num - b.num),
    x = (i) => 40 + (l.length > 1 ? (i * 540) / (l.length - 1) : 270),
    y = (n) => 190 - (n * 170) / B.length;
  $("#graph").innerHTML = l.length
    ? `<svg viewBox="0 0 600 220" role="img" aria-label="${dire("Boss battus par essai", "Bosses beaten per attempt")}"><desc>${dire(`Boss battus à chaque essai noté, du plus ancien au plus récent. Record : ${Math.max(...l.map((r) => r.n))} boss sur ${B.length}.`, `Bosses beaten on each recorded attempt, oldest to newest. Best: ${Math.max(...l.map((r) => r.n))} of ${B.length} bosses.`)}</desc>${[0, B.length >> 1, B.length].map((n) => `<text x="4" y="${y(n) + 4}" fill="var(--m)" font-size="12">${n}</text><line x1="32" x2="590" y1="${y(n)}" y2="${y(n)}" stroke="var(--l)"/>`).join("")}<polyline fill="none" stroke="var(--a)" stroke-width="3" points="${l.map((r, i) => x(i) + "," + y(r.n)).join(" ")}"/>${l.map((r, i) => `<circle cx="${x(i)}" cy="${y(r.n)}" r="5" fill="var(--a)"><title>Essai ${r.num} : ${esc(r.p)}, ${r.n} boss</title></circle>`).join("")}<text x="300" y="215" text-anchor="middle" fill="var(--m)" font-size="12">Essais notés, du plus ancien au plus récent (hauteur : boss battus)</text></svg>`
    : "Le graphique apparaîtra après ta première run.";
  const w = runs.filter((r) => r.n == B.length);
  $("#fame").innerHTML = w.length
    ? w
        .map(
          (r) =>
            `<div class="box gold run">${img(r.p)}<div><b>${esc(r.p)}</b><br>Ligue vaincue à l’essai n° ${r.num}${strip(r.n)}</div></div>`,
        )
        .join("")
    : `<div class="box">Encore vide. Ta première victoire s’affichera ici (choisis le dernier boss de la liste).</div>`;
}
/* Version 2.0.1 : évolution du record, taux par boss, résumé et export CSV */
/* Version 2.1 : objectif du prochain boss et image des statistiques */
const nomJeu = () =>
  document.documentElement.lang == "en"
    ? { rfvf: "FireRed / LeafGreen", emeraude: "Emerald", platine: "Platinum", hgss: "HeartGold / SoulSilver", nb: "Black / White", n2b2: "Black 2 / White 2", xy: "X / Y", rosa: "Omega Ruby / Alpha Sapphire", usul: "Sun / Moon and Ultra" }[jeu] || J.nom
    : J.nom;
function objectifStats() {
  const z = $("#objectif");
  if (!z) return;
  const best = Math.max(0, ...runs.map((r) => r.n)),
    totalBoss = B.length,
    win = best >= totalBoss,
    cible = win ? null : B[best],
    nom = cible ? cible[0].split(" · ")[0] : "";
  z.innerHTML = win
    ? `<small class="st-lab">${dire("Objectif", "Goal")}</small><div class="st-goal"><div class="st-goal-txt"><b>${dire("Ligue vaincue !", "League beaten!")}</b><p>${dire(`Tu as battu les ${totalBoss} boss de ${J.nom}.`, `You beat all ${totalBoss} bosses of ${nomJeu()}.`)}</p></div><span class="st-goal-ok">🏆</span></div>`
    : `<small class="st-lab">${dire("Prochain objectif", "Next goal")}</small><div class="st-goal"><span class="st-goal-face">${face(best)}</span><div class="st-goal-txt"><b>${dire("Battre ", "Beat ")}${esc(nom)}</b><p>${dire(`Boss n° ${best + 1} sur ${totalBoss} · record actuel : ${best}`, `Boss ${best + 1} of ${totalBoss} · current record: ${best}`)}</p><div class="bar"><span style="width:${(best / totalBoss) * 100}%"></span></div></div></div>`;
}
function outilsStats() {
  const z = $("#statsimgbox");
  if (!z) return;
  z.innerHTML = `<b>${dire("Image de mes statistiques", "My stats image")}</b><p>${dire("Crée une image à partager avec tes chiffres clés.", "Create an image to share with your key figures.")}</p><button type="button" id="statsimg">${dire("Créer l’image", "Create the image")}</button><small id="statsmsg" role="status"></small>`;
  const b = $("#statsimg");
  if (!runs.length) b.disabled = true;
  b.onclick = async () => {
    b.disabled = true;
    $("#statsmsg").textContent = dire("Création de l’image…", "Creating the image…");
    try {
      await imageStats();
      $("#statsmsg").textContent = dire("Image envoyée.", "Image downloaded.");
    } catch (e) {
      $("#statsmsg").textContent = dire("Impossible de créer l’image.", "Could not create the image.");
    }
    b.disabled = false;
  };
  objectifStats();
}
/* Version 2.1.1 : image des statistiques dans le style des fiches de run */
async function dessinerStats() {
  const en = document.documentElement.lang == "en",
    P = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/";
  const nom = (n) => (en ? nomEN(n) || n : n);
  try {
    await Promise.all([
      document.fonts.load("800 48px Cinzel"),
      document.fonts.load("700 18px Cinzel"),
      document.fonts.load("500 22px Outfit"),
      document.fonts.load("700 20px Outfit"),
    ]);
  } catch (e) {}
  const best = Math.max(0, ...runs.map((r) => r.n)),
    n = runs.length,
    moy = n ? (runs.reduce((a, r) => a + r.n, 0) / n).toFixed(1).replace(".", ",") : "0",
    wins = runs.filter((r) => r.n == B.length).length,
    win = best >= B.length,
    tri = [...runs].sort(
      (a, b) => b.n - a.n || (b.date || "").localeCompare(a.date || "") || b.num - a.num,
    ),
    bestRun = tri[0] || null,
    types = bestRun ? [bestRun.t1, bestRun.t2].filter((t) => TID[t]) : [],
    teinte = types[0] ? COL[TID[types[0]] - 1] : "#8b5cf6";
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = 760;
  const g = c.getContext("2d");
  const F = (s, w = 500) => (g.font = `${w} ${s}px Outfit,system-ui,sans-serif`);
  const S = (s, w = 800) => (g.font = `${w} ${s}px Cinzel,Georgia,serif`);
  const txt = (t, x, y, s = 22, col = "#eef0fa", max = 600, w = 500, al = "left") => {
    F(s, w);
    g.textAlign = al;
    g.fillStyle = col;
    g.fillText(t, x, y, max);
  };
  const degrade = (t, x, y, s, max, al, w, couleurs) => {
    S(s, w);
    g.textAlign = al;
    const gr = g.createLinearGradient(0, y - s, 0, y + 6);
    couleurs.forEach(([p, col]) => gr.addColorStop(p, col));
    g.fillStyle = gr;
    g.fillText(t, x, y, max);
  };
  const argent = (t, x, y, s, max, al = "left", w = 800) =>
    degrade(t, x, y, s, max, al, w, [
      [0, "#ffffff"],
      [0.45, "#dcdff0"],
      [0.8, "#9a9dbb"],
      [1, "#c9cce0"],
    ]);
  const dore = (t, x, y, s, max, al = "left", w = 800) =>
    degrade(t, x, y, s, max, al, w, [
      [0, "#ffe9a3"],
      [0.5, "#f2c14a"],
      [1, "#c98a12"],
    ]);
  const boite = (x, y, w, h, col, rad = 18, bord) => {
    g.beginPath();
    g.roundRect(x, y, w, h, rad);
    if (col) {
      g.fillStyle = col;
      g.fill();
    }
    if (bord) {
      g.strokeStyle = bord;
      g.lineWidth = 1.5;
      g.stroke();
    }
  };
  const BORD = "rgba(170,140,255,0.38)",
    CARTE = "#1b143c",
    LABEL = "#b8a3ff",
    DOUX = "#a79fc9";
  const balle = (x, y, rad) => {
    g.save();
    g.beginPath();
    g.arc(x, y, rad, Math.PI, 0);
    g.fillStyle = "#e3350d";
    g.fill();
    g.beginPath();
    g.arc(x, y, rad, 0, Math.PI);
    g.fillStyle = "#f2f3fa";
    g.fill();
    g.beginPath();
    g.moveTo(x - rad, y);
    g.lineTo(x + rad, y);
    g.lineWidth = Math.max(2, rad * 0.26);
    g.strokeStyle = "#141414";
    g.stroke();
    g.beginPath();
    g.arc(x, y, rad, 0, 7);
    g.lineWidth = Math.max(1.5, rad * 0.16);
    g.strokeStyle = "#141414";
    g.stroke();
    g.beginPath();
    g.arc(x, y, rad * 0.36, 0, 7);
    g.fillStyle = "#ffffff";
    g.fill();
    g.stroke();
    g.beginPath();
    g.arc(x - rad * 0.35, y - rad * 0.42, rad * 0.16, 0, 7);
    g.fillStyle = "rgba(255,255,255,0.75)";
    g.fill();
    g.restore();
  };
  /* fond violet cosmique, halo et étoiles */
  const fond = g.createLinearGradient(0, 0, 1200, 760);
  fond.addColorStop(0, "#1b123c");
  fond.addColorStop(0.5, "#110b26");
  fond.addColorStop(1, "#0a0614");
  g.fillStyle = fond;
  g.fillRect(0, 0, 1200, 760);
  const halo1 = g.createRadialGradient(190, 130, 20, 190, 130, 480);
  halo1.addColorStop(0, "rgba(124,58,237,0.42)");
  halo1.addColorStop(1, "rgba(124,58,237,0)");
  g.fillStyle = halo1;
  g.fillRect(0, 0, 1200, 760);
  const halo2 = g.createRadialGradient(1060, 700, 20, 1060, 700, 420);
  halo2.addColorStop(0, "rgba(168,85,247,0.22)");
  halo2.addColorStop(1, "rgba(168,85,247,0)");
  g.fillStyle = halo2;
  g.fillRect(0, 0, 1200, 760);
  const halo = g.createRadialGradient(215, 300, 20, 215, 300, 330);
  halo.addColorStop(0, teinte + "55");
  halo.addColorStop(1, teinte + "00");
  g.fillStyle = halo;
  g.fillRect(0, 0, 600, 700);
  let graine = 20261231;
  const alea = () => ((graine = (graine * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 90; i++) {
    const sx = alea() * 1200,
      sy = alea() * 760,
      sr = 0.6 + alea() * 1.3;
    g.globalAlpha = 0.18 + alea() * 0.5;
    g.fillStyle = alea() > 0.55 ? "#ffffff" : "#c4a1ff";
    g.beginPath();
    g.arc(sx, sy, sr, 0, 7);
    g.fill();
  }
  g.globalAlpha = 1;
  boite(16, 16, 1168, 728, null, 28, BORD);

  const portrait = async (b) => {
    for (const v of variantes(b[3])) {
      const i =
        (await charge(SD + v + ".png")) ||
        (await charge(
          "https://wsrv.nl/?url=" + encodeURIComponent(SD.slice(8) + v + ".png") + "&output=png",
        ));
      if (i) return i;
    }
    return null;
  };
  const adv = {};
  runs.forEach((r) => r.adv && (adv[r.adv] = (adv[r.adv] || 0) + 1));
  const topAdv = Object.entries(adv)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
  const [art, logo, tetes, advImgs] = await Promise.all([
    bestRun && id(bestRun.p) ? charge(`${P}pokemon/other/official-artwork/${id(bestRun.p)}.png`) : null,
    charge($("#menu .logo").src),
    Promise.all(B.map(portrait)),
    Promise.all(topAdv.map(([p]) => (id(p) ? charge(`${P}pokemon/${id(p)}.png`) : null))),
  ]);

  /* colonne du Pokémon de la meilleure run */
  if (logo) {
    const h = 130,
      w = (logo.width * h) / logo.height;
    g.drawImage(logo, 215 - w / 2, 28, w, h);
  }
  if (art) g.drawImage(art, 65, 160, 300, 300);
  if (bestRun) {
    txt(nom(bestRun.p), 215, 508, 44, "#ffffff", 360, 700, "center");
    F(19);
    const lt = types.map((t) => g.measureText(en ? tEn(t) : t).width + 34);
    let tx = 215 - (lt.reduce((a, b) => a + b, 0) + 10 * (lt.length - 1)) / 2;
    types.forEach((t, i) => {
      const ti = TID[t];
      boite(tx, 524, lt[i], 34, COL[ti - 1], 17);
      txt(en ? tEn(t) : t, tx + lt[i] / 2, 547, 19, clair(ti), lt[i], 700, "center");
      tx += lt[i] + 10;
    });
    S(11, 700);
    g.textAlign = "left";
    const lab = en ? "★ BEST RUN" : "★ MEILLEURE RUN",
      lw = g.measureText(lab).width + 26;
    boite(66, 164, lw, 26, "rgba(20,12,44,0.82)", 13, BORD);
    g.fillStyle = "#f2c14a";
    g.fillText(lab, 79, 181.5);
  }

  /* en-tête et record */
  balle(433, 60, 10);
  S(18, 700);
  g.textAlign = "left";
  g.fillStyle = "#c4a1ff";
  g.fillText(
    (document.querySelector("#jeux").selectedOptions[0]?.textContent || nomJeu()).toUpperCase(),
    452,
    66,
    470,
  );
  txt(
    dire(`Runs : ${n} · Essais au total : ${total()}`, `Runs: ${n} · Total attempts: ${total()}`),
    1150,
    66,
    17,
    DOUX,
    450,
    500,
    "right",
  );
  dore(en ? "STATISTICS" : "STATISTIQUES", 420, 128, 46, 540);
  txt(
    dire(`Record : ${best} / ${B.length} boss`, `Best: ${best} / ${B.length} bosses`),
    1150,
    124,
    17,
    win ? "#f2c14a" : DOUX,
    320,
    600,
    "right",
  );
  boite(420, 142, 730, 10, "#241a48", 5, BORD);
  if (best) {
    const pw = (730 * best) / B.length,
      pr = g.createLinearGradient(420, 0, 420 + pw, 0);
    if (win) {
      pr.addColorStop(0, "#c98a12");
      pr.addColorStop(1, "#ffe27a");
    } else {
      pr.addColorStop(0, "#5a2fd1");
      pr.addColorStop(0.6, "#8b5cf6");
      pr.addColorStop(1, "#d9c6ff");
    }
    boite(420, 142, pw, 10, pr, 5);
  }

  /* chiffres clés */
  [
    [dire("Record", "Best"), `${best} / ${B.length}`, "boss"],
    [dire("Runs notées", "Recorded runs"), String(n), dire("essais", "attempts")],
    [dire("Moyenne", "Average"), moy, dire("boss par run", "bosses per run")],
    [dire("Victoires", "Wins"), String(wins), dire("ligue vaincue", "league beaten")],
  ].forEach((k, i) => {
    const x = 420 + i * 185;
    boite(x, 172, 175, 86, CARTE, 16, BORD);
    txt(k[0].toUpperCase(), x + 87, 200, 11.5, LABEL, 160, 700, "center");
    txt(k[1], x + 87, 234, 26, win && !i ? "#f2c14a" : "#ffffff", 160, 700, "center");
    txt(k[2], x + 87, 252, 11.5, DOUX, 160, 500, "center");
  });

  /* objectif */
  boite(420, 272, 730, 92, CARTE, 18, BORD);
  boite(432, 282, 72, 72, "rgba(124,79,208,0.16)", 14, BORD);
  const cible = win ? B.length - 1 : best,
    tete = tetes[cible];
  if (tete) {
    g.save();
    g.imageSmoothingEnabled = false;
    g.drawImage(tete, 436, 286, 64, 64);
    g.restore();
  }
  txt(win ? dire("OBJECTIF", "GOAL") : dire("PROCHAIN OBJECTIF", "NEXT GOAL"), 520, 300, 12, LABEL, 560, 700);
  if (win) {
    dore(dire("Ligue vaincue !", "League beaten!"), 520, 334, 26, 570);
    txt(
      dire(`Tu as battu les ${B.length} boss de ${nomJeu()}.`, `You beat all ${B.length} bosses of ${nomJeu()}.`),
      520,
      356,
      14,
      DOUX,
      570,
      500,
    );
  } else {
    txt(dire("Battre ", "Beat ") + B[best][0].split(" · ")[0], 520, 334, 26, "#ffffff", 570, 700);
    txt(
      dire(`Boss n° ${best + 1} sur ${B.length} · record actuel : ${best}`, `Boss ${best + 1} of ${B.length} · current record: ${best}`),
      520,
      356,
      14,
      DOUX,
      570,
      500,
    );
  }

  /* progression des 12 dernières runs */
  boite(420, 378, 360, 192, CARTE, 18, BORD);
  txt(
    dire("Progression des 12 dernières runs", "Last 12 runs progress").toUpperCase(),
    440,
    406,
    11.5,
    LABEL,
    230,
    700,
  );
  txt(dire(`Record : ${best} / ${B.length}`, `Best: ${best} / ${B.length}`), 760, 406, 11.5, DOUX, 140, 600, "right");
  const l = [...runs].sort((a, b) => a.num - b.num).slice(-12),
    sx = 440,
    sw = 320,
    sy = 552,
    sh = 110,
    bw = Math.min(26, sw / Math.max(1, l.length) - 7);
  g.strokeStyle = "rgba(170,140,255,0.18)";
  g.lineWidth = 1;
  for (let i = 0; i <= 3; i++) {
    const y = sy - (sh * i) / 3;
    g.beginPath();
    g.moveTo(sx, y);
    g.lineTo(sx + sw, y);
    g.stroke();
  }
  l.forEach((r, i) => {
    const slot = sw / Math.max(1, l.length),
      x = sx + i * slot + (slot - bw) / 2,
      h = Math.max(4, (r.n / B.length) * sh),
      gr2 = g.createLinearGradient(0, sy - h, 0, sy);
    gr2.addColorStop(0, r.n == B.length ? "#f2c14a" : "#a78bfa");
    gr2.addColorStop(1, "#4b2a9e");
    g.fillStyle = gr2;
    g.beginPath();
    g.roundRect(x, sy - h, bw, h, 5);
    g.fill();
  });

  /* ce qui te bat le plus */
  boite(795, 378, 355, 192, CARTE, 18, BORD);
  txt(dire("Ce qui te bat le plus", "What beats you most").toUpperCase(), 815, 406, 11.5, LABEL, 280, 700);
  if (topAdv.length)
    topAdv.forEach(([p, k], i) => {
      const y = 430 + i * 33,
        im = advImgs[i];
      if (im) {
        g.save();
        g.imageSmoothingEnabled = false;
        g.drawImage(im, 812, y - 4, 30, 30);
        g.restore();
      }
      txt(`${i + 1}. ${nom(p)}`, im ? 850 : 815, y + 17, 17, "#eef0fa", 220, 600);
      txt(`× ${k}`, 1130, y + 17, 17, "#f2c14a", 50, 700, "right");
    });
  else txt(dire("Aucune défaite notée.", "No defeat recorded."), 815, 450, 16, DOUX, 320);

  /* parcours des boss : coloration selon le record */
  S(13, 700);
  g.textAlign = "left";
  g.fillStyle = LABEL;
  g.fillText(en ? "PATH" : "PARCOURS", 48, 592, 300);
  const parLigne = Math.min(22, Math.max(14, B.length)),
    lignes = Math.ceil(B.length / parLigne),
    pas = 1104 / parLigne,
    taille = Math.min(pas, lignes > 1 ? 40 : 50);
  tetes.forEach((t, i) => {
    const px = 48 + (i % parLigne) * pas,
      py = 596 + Math.floor(i / parLigne) * (taille + 2);
    g.save();
    g.globalAlpha = i < best ? 1 : 0.22;
    if (t) {
      if (i >= best) g.filter = "grayscale(1)";
      g.imageSmoothingEnabled = false;
      g.drawImage(t, px, py, taille, taille);
    } else {
      g.fillStyle = i < best ? "#7a4de0" : "#2a2148";
      g.beginPath();
      g.arc(px + taille / 2, py + taille / 2, taille * 0.36, 0, 7);
      g.fill();
      g.fillStyle = i < best ? "#ffffff" : "#b8b0d0";
      g.font = "700 15px Outfit,system-ui,sans-serif";
      g.textAlign = "center";
      g.fillText(i + 1, px + taille / 2, py + taille / 2 + 5);
    }
    g.restore();
  });
  txt("Kaizo Atlas", 48, 728, 16, "#c4a1ff", 200, 700);
  txt(
    en
      ? "Unofficial · Pokémon © Nintendo / Game Freak / The Pokémon Company"
      : "Non officiel · Pokémon © Nintendo / Game Freak / The Pokémon Company",
    1150,
    728,
    13,
    "#9a92bd",
    800,
    500,
    "right",
  );
  return c;
}
async function imageStats() {
  const c = await dessinerStats();
  await new Promise((ok) =>
    c.toBlob((b) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = `kaizo-atlas-stats-${jeu}.png`;
      a.click();
      ok();
    }),
  );
}

function statsPlus() {
  const en = document.documentElement.lang == "en",
    frDate = (d) =>
      new Date(d).toLocaleDateString(en ? "en-US" : "fr-FR", { day: "2-digit", month: "short" }),
    l = [...runs].sort((a, b) => (a.date || "").localeCompare(b.date || "") || a.num - b.num),
    vide = dire(
      "Les statistiques apparaîtront après ta première run.",
      "Stats appear after your first run.",
    );
  /* évolution du record */
  const rc = $("#recordchart");
  if (rc) {
    if (!l.length)
      rc.innerHTML = dire(
        "La courbe apparaîtra après ta première run.",
        "The line will appear after your first run.",
      );
    else {
      let rec = 0;
      const pts = l.map((r) => (rec = Math.max(rec, r.n))),
        X = (i) => 46 + (l.length > 1 ? (i * 528) / (l.length - 1) : 264),
        Y = (n) => 190 - (n * 170) / B.length,
        d1 = frDate(l[0].date || Date.now()),
        d2 = frDate(l[l.length - 1].date || Date.now()),
        desc = dire(
          `Record de ${rec} boss sur ${l.length} run(s), du ${d1} au ${d2}`,
          `Best of ${rec} bosses over ${l.length} run(s), from ${d1} to ${d2}`,
        );
      rc.innerHTML = `<svg viewBox="0 0 600 225" role="img" aria-label="${esc(desc)}"><desc>${esc(desc)}</desc>${[0, B.length >> 1, B.length].map((n) => `<text x="4" y="${Y(n) + 4}" fill="var(--m)" font-size="12">${n}</text><line x1="34" x2="590" y1="${Y(n)}" y2="${Y(n)}" stroke="var(--l)"/>`).join("")}<polyline fill="none" stroke="var(--v)" stroke-width="3" points="${pts.map((n, i) => X(i) + "," + Y(n)).join(" ")}"/>${pts.map((n, i) => { const r = l[i], mieux = i > 0 && n > pts[i - 1]; return `<circle cx="${X(i)}" cy="${Y(n)}" r="${mieux ? 5 : 3}" fill="${mieux ? "var(--a)" : "var(--v)"}"><title>${esc(r.p)} : ${r.n} / ${B.length}</title></circle>`; }).join("")}<text x="46" y="214" fill="var(--m)" font-size="12">${esc(d1)}</text><text x="574" y="214" text-anchor="end" fill="var(--m)" font-size="12">${esc(d2)}</text></svg>`;
    }
  }
  /* taux de réussite par boss */
  const br = $("#bossrate");
  if (br) {
    if (!l.length) br.innerHTML = vide;
    else {
      const desc = dire(
        "Pourcentage de runs qui battent chaque boss parmi celles qui l’ont atteint.",
        "Percentage of runs that beat each boss among those that reached it.",
      );
      br.innerHTML = `<div class="rate" role="list" aria-label="${esc(desc)}">${B.map((b, i) => {
        const atteint = runs.filter((r) => r.n >= i).length,
          battu = runs.filter((r) => r.n >= i + 1).length,
          pct = atteint ? Math.round((battu / atteint) * 100) : 0;
        return `<div class="row-rate" role="listitem"><span>${esc(b[0].split(" · ")[0])}</span><div class="bar"><span style="width:${pct}%"></span></div><span class="val">${battu}/${atteint} · ${pct} %</span></div>`;
      }).join("")}</div>`;
    }
  }
  /* résumé et export CSV */
  const eb = $("#exportbox");
  if (eb) {
    const n = runs.length,
      moy = n ? (runs.reduce((a, r) => a + r.n, 0) / n).toFixed(1).replace(".", ",") : "0",
      wins = runs.filter((r) => r.n == B.length).length,
      min = runs.reduce((a, r) => a + (+r.dur || 0), 0),
      duree =
        min >= 60
          ? `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")} min`
          : `${min} min`;
    eb.innerHTML = n
      ? `<p>${dire("Runs notées : ", "Recorded runs: ")}<b>${n}</b> · ${dire("Boss en moyenne : ", "Average bosses: ")}<b>${moy}</b> · ${dire("Victoires : ", "Wins: ")}<b>${wins}</b></p><p>${dire("Temps de jeu noté : ", "Recorded play time: ")}<b>${duree}</b></p><p><small>${dire("Le fichier CSV s’ouvre dans Excel, LibreOffice ou Google Sheets.", "The CSV file opens in Excel, LibreOffice or Google Sheets.")}</small></p><p><button type="button" id="csv">${dire("Télécharger mes runs (CSV)", "Download my runs (CSV)")}</button></p>`
      : `<p>${vide}</p>`;
    const btn = eb.querySelector("#csv");
    if (btn)
      btn.onclick = () => {
        const L = [...runs].sort((a, b) => a.num - b.num),
          head = dire(
            "Essai;Pokémon;Boss battus;Total boss;Niveau;Talent;Nature;Type 1;Type 2;Route ou lieu;Dresseur;Battu par;Récit;Durée (min);Seed;Date;Lien vidéo;PV;ATQ;DÉF;ATQ SP;DÉF SP;VIT;IV max;IV moyen;IV min;Total IV;Qualité IV (%)",
            "Attempt;Pokémon;Bosses beaten;Total bosses;Level;Ability;Nature;Type 1;Type 2;Route or place;Trainer;Beaten by;Story;Duration (min);Seed;Date;Video link;HP;ATK;DEF;SP.ATK;SP.DEF;SPE;IV max;IV avg;IV min;Total IV;IV quality (%)",
          ),
          cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`,
          statsCsv = (r) => {
            const st = r.stats || {},
              iv = r.iv || {};
            return [st.hp, st.atk, st.def, st.spa, st.spd, st.spe, iv.max, iv.moyen, iv.min, iv.total, iv.qualite];
          },
          lines = [
            head,
            ...L.map((r) =>
              [
                r.num,
                r.p,
                r.n,
                B.length,
                r.niv,
                r.talent,
                r.nat,
                r.t1,
                r.t2,
                r.lieu,
                r.dres,
                r.adv,
                r.note,
                r.dur,
                r.seed,
                r.date ? new Date(r.date).toLocaleDateString(en ? "en-US" : "fr-FR") : "",
                r.video,
                ...statsCsv(r),
              ]
                .map(cell)
                .join(";"),
            ),
          ].join("\r\n"),
          a = document.createElement("a");
        a.href = URL.createObjectURL(
          new Blob(["\uFEFF" + lines], { type: "text/csv;charset=utf-8" }),
        );
        a.download = `kaizo-atlas-runs-${jeu}-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
      };
  }
}

function view() {
  const     P = [
      "jouer",
      "profil",
      "runs",
      "stats",
      "hall",
      "options",
      "guide",
      "application",
      "versions",
      "compte",
      "admin",
      "membres",
      "confid",
      "contact",
      "bingo",
    ],
    h = P.includes(location.hash.slice(1)) ? location.hash.slice(1) : "jouer";
  P.forEach((p) => $("#" + p).classList.toggle("on", p == h));
  document.querySelectorAll("nav a").forEach((a) => a.classList.toggle("on", a.hash == "#" + h));
  window.scrollTo && scrollTo(0, 0);
  if (h == "profil" && typeof profilPage == "function") profilPage();
}
$("#jeux").innerHTML = [
  "rfvf",
  "emeraude",
  "platine",
  "hgss",
  "nb",
  "n2b2",
  "xy",
  "rosa",
  "usul",
]
  .map((k) => [k, G[k]])
  .map(([k, g]) => `<option value="${k}"${k == jeu ? " selected" : ""}>${g.nom}</option>`)
  .join("");
$("#jeux").onchange = (e) => {
  try {
    localStorage.setItem("kaizo-jeu", e.target.value);
    ((window.kzSkip = 1), location.reload());
  } catch (x) {}
};
const TH = {
  platine: ["#152455", "#3563b8"],
  hgss: ["#6b4a0c", "#a98425"],
  rfvf: ["#7a1f16", "#c2452f"],
  emeraude: ["#0b4a37", "#178a63"],
  nb: ["#14161c", "#4a5263"],
  n2b2: ["#10324a", "#2b7590"],
}[jeu] || ["#23305e", "#5a6fb5"];
$("#q").oninput = chercher;
const TN = [
    "Normal",
    "Combat",
    "Vol",
    "Poison",
    "Sol",
    "Roche",
    "Insecte",
    "Spectre",
    "Acier",
    "Feu",
    "Eau",
    "Plante",
    "Électrik",
    "Psy",
    "Glace",
    "Dragon",
    "Ténèbres",
    "Fée",
  ],
  TY = [["Plante", "Poison"], ["Plante", "Poison"], ["Plante", "Poison"], ["Feu"], ["Feu"], ["Feu", "Vol"], ["Eau"], ["Eau"], ["Eau"], ["Insecte"], ["Insecte"], ["Insecte", "Vol"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal"], ["Normal"], ["Normal", "Vol"], ["Normal", "Vol"], ["Poison"], ["Poison"], ["Électrik"], ["Électrik"], ["Sol"], ["Sol"], ["Poison"], ["Poison"], ["Poison", "Sol"], ["Poison"], ["Poison"], ["Poison", "Sol"], ["Normal"], ["Normal"], ["Feu"], ["Feu"], ["Normal"], ["Normal"], ["Poison", "Vol"], ["Poison", "Vol"], ["Plante", "Poison"], ["Plante", "Poison"], ["Plante", "Poison"], ["Insecte", "Plante"], ["Insecte", "Plante"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Sol"], ["Sol"], ["Normal"], ["Normal"], ["Eau"], ["Eau"], ["Combat"], ["Combat"], ["Feu"], ["Feu"], ["Eau"], ["Eau"], ["Eau", "Combat"], ["Psy"], ["Psy"], ["Psy"], ["Combat"], ["Combat"], ["Combat"], ["Plante", "Poison"], ["Plante", "Poison"], ["Plante", "Poison"], ["Eau", "Poison"], ["Eau", "Poison"], ["Roche", "Sol"], ["Roche", "Sol"], ["Roche", "Sol"], ["Feu"], ["Feu"], ["Eau", "Psy"], ["Eau", "Psy"], ["Électrik", "Acier"], ["Électrik", "Acier"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal", "Vol"], ["Eau"], ["Eau", "Glace"], ["Poison"], ["Poison"], ["Eau"], ["Eau", "Glace"], ["Spectre", "Poison"], ["Spectre", "Poison"], ["Spectre", "Poison"], ["Roche", "Sol"], ["Psy"], ["Psy"], ["Eau"], ["Eau"], ["Électrik"], ["Électrik"], ["Plante", "Psy"], ["Plante", "Psy"], ["Sol"], ["Sol"], ["Combat"], ["Combat"], ["Normal"], ["Poison"], ["Poison"], ["Sol", "Roche"], ["Sol", "Roche"], ["Normal"], ["Plante"], ["Normal"], ["Eau"], ["Eau"], ["Eau"], ["Eau"], ["Eau"], ["Eau", "Psy"], ["Psy"], ["Insecte", "Vol"], ["Glace", "Psy"], ["Électrik"], ["Feu"], ["Insecte"], ["Normal"], ["Eau"], ["Eau", "Vol"], ["Eau", "Glace"], ["Normal"], ["Normal"], ["Eau"], ["Électrik"], ["Feu"], ["Normal"], ["Roche", "Eau"], ["Roche", "Eau"], ["Roche", "Eau"], ["Roche", "Eau"], ["Roche", "Vol"], ["Normal"], ["Glace", "Vol"], ["Électrik", "Vol"], ["Feu", "Vol"], ["Dragon"], ["Dragon"], ["Dragon", "Vol"], ["Psy"], ["Psy"], ["Plante"], ["Plante"], ["Plante"], ["Feu"], ["Feu"], ["Feu"], ["Eau"], ["Eau"], ["Eau"], ["Normal"], ["Normal"], ["Normal", "Vol"], ["Normal", "Vol"], ["Insecte", "Vol"], ["Insecte", "Vol"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Poison", "Vol"], ["Eau", "Électrik"], ["Eau", "Électrik"], ["Électrik"], ["Normal"], ["Normal"], ["Normal"], ["Normal", "Vol"], ["Psy", "Vol"], ["Psy", "Vol"], ["Électrik"], ["Électrik"], ["Électrik"], ["Plante"], ["Eau"], ["Eau"], ["Roche"], ["Eau"], ["Plante", "Vol"], ["Plante", "Vol"], ["Plante", "Vol"], ["Normal"], ["Plante"], ["Plante"], ["Insecte", "Vol"], ["Eau", "Sol"], ["Eau", "Sol"], ["Psy"], ["Ténèbres"], ["Ténèbres", "Vol"], ["Eau", "Psy"], ["Spectre"], ["Psy"], ["Psy"], ["Normal", "Psy"], ["Insecte"], ["Insecte", "Acier"], ["Normal"], ["Sol", "Vol"], ["Acier", "Sol"], ["Normal"], ["Normal"], ["Eau", "Poison"], ["Insecte", "Acier"], ["Insecte", "Roche"], ["Insecte", "Combat"], ["Ténèbres", "Glace"], ["Normal"], ["Normal"], ["Feu"], ["Feu", "Roche"], ["Glace", "Sol"], ["Glace", "Sol"], ["Eau", "Roche"], ["Eau"], ["Eau"], ["Glace", "Vol"], ["Eau", "Vol"], ["Acier", "Vol"], ["Ténèbres", "Feu"], ["Ténèbres", "Feu"], ["Eau", "Dragon"], ["Sol"], ["Sol"], ["Normal"], ["Normal"], ["Normal"], ["Combat"], ["Combat"], ["Glace", "Psy"], ["Électrik"], ["Feu"], ["Normal"], ["Normal"], ["Électrik"], ["Feu"], ["Eau"], ["Roche", "Sol"], ["Roche", "Sol"], ["Roche", "Ténèbres"], ["Psy", "Vol"], ["Feu", "Vol"], ["Psy", "Plante"], ["Plante"], ["Plante"], ["Plante"], ["Feu"], ["Feu", "Combat"], ["Feu", "Combat"], ["Eau"], ["Eau", "Sol"], ["Eau", "Sol"], ["Ténèbres"], ["Ténèbres"], ["Normal"], ["Normal"], ["Insecte"], ["Insecte"], ["Insecte", "Vol"], ["Insecte"], ["Insecte", "Poison"], ["Eau", "Plante"], ["Eau", "Plante"], ["Eau", "Plante"], ["Plante"], ["Plante", "Ténèbres"], ["Plante", "Ténèbres"], ["Normal", "Vol"], ["Normal", "Vol"], ["Eau", "Vol"], ["Eau", "Vol"], ["Psy"], ["Psy"], ["Psy"], ["Insecte", "Eau"], ["Insecte", "Vol"], ["Plante"], ["Plante", "Combat"], ["Normal"], ["Normal"], ["Normal"], ["Insecte", "Sol"], ["Insecte", "Vol"], ["Insecte", "Spectre"], ["Normal"], ["Normal"], ["Normal"], ["Combat"], ["Combat"], ["Normal"], ["Roche"], ["Normal"], ["Normal"], ["Ténèbres", "Spectre"], ["Acier"], ["Acier", "Roche"], ["Acier", "Roche"], ["Acier", "Roche"], ["Combat", "Psy"], ["Combat", "Psy"], ["Électrik"], ["Électrik"], ["Électrik"], ["Électrik"], ["Insecte"], ["Insecte"], ["Plante", "Poison"], ["Poison"], ["Poison"], ["Eau", "Ténèbres"], ["Eau", "Ténèbres"], ["Eau"], ["Eau"], ["Feu", "Sol"], ["Feu", "Sol"], ["Feu"], ["Psy"], ["Psy"], ["Normal"], ["Sol"], ["Sol", "Dragon"], ["Sol", "Dragon"], ["Plante"], ["Plante", "Ténèbres"], ["Normal", "Vol"], ["Dragon", "Vol"], ["Normal"], ["Poison"], ["Roche", "Psy"], ["Roche", "Psy"], ["Eau", "Sol"], ["Eau", "Sol"], ["Eau"], ["Eau", "Ténèbres"], ["Sol", "Psy"], ["Sol", "Psy"], ["Roche", "Plante"], ["Roche", "Plante"], ["Roche", "Insecte"], ["Roche", "Insecte"], ["Eau"], ["Eau"], ["Normal"], ["Normal"], ["Spectre"], ["Spectre"], ["Spectre"], ["Spectre"], ["Plante", "Vol"], ["Psy"], ["Ténèbres"], ["Psy"], ["Glace"], ["Glace"], ["Glace", "Eau"], ["Glace", "Eau"], ["Glace", "Eau"], ["Eau"], ["Eau"], ["Eau"], ["Eau", "Roche"], ["Eau"], ["Dragon"], ["Dragon"], ["Dragon", "Vol"], ["Acier", "Psy"], ["Acier", "Psy"], ["Acier", "Psy"], ["Roche"], ["Glace"], ["Acier"], ["Dragon", "Psy"], ["Dragon", "Psy"], ["Eau"], ["Sol"], ["Dragon", "Vol"], ["Acier", "Psy"], ["Psy"], ["Plante"], ["Plante"], ["Plante", "Sol"], ["Feu"], ["Feu", "Combat"], ["Feu", "Combat"], ["Eau"], ["Eau"], ["Eau", "Acier"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal"], ["Normal", "Eau"], ["Insecte"], ["Insecte"], ["Électrik"], ["Électrik"], ["Électrik"], ["Plante", "Poison"], ["Plante", "Poison"], ["Roche"], ["Roche"], ["Roche", "Acier"], ["Roche", "Acier"], ["Insecte"], ["Insecte", "Plante"], ["Insecte", "Vol"], ["Insecte", "Vol"], ["Insecte", "Vol"], ["Électrik"], ["Eau"], ["Eau"], ["Plante"], ["Plante"], ["Eau"], ["Eau", "Sol"], ["Normal"], ["Spectre", "Vol"], ["Spectre", "Vol"], ["Normal"], ["Normal"], ["Spectre"], ["Ténèbres", "Vol"], ["Normal"], ["Normal"], ["Psy"], ["Poison", "Ténèbres"], ["Poison", "Ténèbres"], ["Acier", "Psy"], ["Acier", "Psy"], ["Roche"], ["Psy"], ["Normal"], ["Normal", "Vol"], ["Spectre", "Ténèbres"], ["Dragon", "Sol"], ["Dragon", "Sol"], ["Dragon", "Sol"], ["Normal"], ["Combat"], ["Combat", "Acier"], ["Sol"], ["Sol"], ["Poison", "Insecte"], ["Poison", "Ténèbres"], ["Poison", "Combat"], ["Poison", "Combat"], ["Plante"], ["Eau"], ["Eau"], ["Eau", "Vol"], ["Plante", "Glace"], ["Plante", "Glace"], ["Ténèbres", "Glace"], ["Électrik", "Acier"], ["Normal"], ["Sol", "Roche"], ["Plante"], ["Électrik"], ["Feu"], ["Normal", "Vol"], ["Insecte", "Vol"], ["Plante"], ["Glace"], ["Sol", "Vol"], ["Glace", "Sol"], ["Normal"], ["Psy", "Combat"], ["Roche", "Acier"], ["Spectre"], ["Glace", "Spectre"], ["Électrik", "Spectre"], ["Psy"], ["Psy"], ["Psy"], ["Acier", "Dragon"], ["Eau", "Dragon"], ["Feu", "Acier"], ["Normal"], ["Spectre", "Dragon"], ["Psy"], ["Eau"], ["Eau"], ["Ténèbres"], ["Plante"], ["Normal"], ["Psy", "Feu"], ["Plante"], ["Plante"], ["Plante"], ["Feu"], ["Feu", "Combat"], ["Feu", "Combat"], ["Eau"], ["Eau"], ["Eau"], ["Normal"], ["Normal"], ["Normal"], ["Normal"], ["Normal"], ["Ténèbres"], ["Ténèbres"], ["Plante"], ["Plante"], ["Feu"], ["Feu"], ["Eau"], ["Eau"], ["Psy"], ["Psy"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal", "Vol"], ["Électrik"], ["Électrik"], ["Roche"], ["Roche"], ["Roche"], ["Psy", "Vol"], ["Psy", "Vol"], ["Sol"], ["Sol", "Acier"], ["Normal"], ["Combat"], ["Combat"], ["Combat"], ["Eau"], ["Eau", "Sol"], ["Eau", "Sol"], ["Combat"], ["Combat"], ["Insecte", "Plante"], ["Insecte", "Plante"], ["Insecte", "Plante"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Plante"], ["Plante"], ["Plante"], ["Plante"], ["Eau"], ["Sol", "Ténèbres"], ["Sol", "Ténèbres"], ["Sol", "Ténèbres"], ["Feu"], ["Feu"], ["Plante"], ["Insecte", "Roche"], ["Insecte", "Roche"], ["Ténèbres", "Combat"], ["Ténèbres", "Combat"], ["Psy", "Vol"], ["Spectre"], ["Spectre"], ["Eau", "Roche"], ["Eau", "Roche"], ["Roche", "Vol"], ["Roche", "Vol"], ["Poison"], ["Poison"], ["Ténèbres"], ["Ténèbres"], ["Normal"], ["Normal"], ["Psy"], ["Psy"], ["Psy"], ["Psy"], ["Psy"], ["Psy"], ["Eau", "Vol"], ["Eau", "Vol"], ["Glace"], ["Glace"], ["Glace"], ["Normal", "Plante"], ["Normal", "Plante"], ["Électrik", "Vol"], ["Insecte"], ["Insecte", "Acier"], ["Plante", "Poison"], ["Plante", "Poison"], ["Eau", "Spectre"], ["Eau", "Spectre"], ["Eau"], ["Insecte", "Électrik"], ["Insecte", "Électrik"], ["Plante", "Acier"], ["Plante", "Acier"], ["Acier"], ["Acier"], ["Acier"], ["Électrik"], ["Électrik"], ["Électrik"], ["Psy"], ["Psy"], ["Spectre", "Feu"], ["Spectre", "Feu"], ["Spectre", "Feu"], ["Dragon"], ["Dragon"], ["Dragon"], ["Glace"], ["Glace"], ["Glace"], ["Insecte"], ["Insecte"], ["Sol", "Électrik"], ["Combat"], ["Combat"], ["Dragon"], ["Sol", "Spectre"], ["Sol", "Spectre"], ["Ténèbres", "Acier"], ["Ténèbres", "Acier"], ["Normal"], ["Normal", "Vol"], ["Normal", "Vol"], ["Ténèbres", "Vol"], ["Ténèbres", "Vol"], ["Feu"], ["Insecte", "Acier"], ["Ténèbres", "Dragon"], ["Ténèbres", "Dragon"], ["Ténèbres", "Dragon"], ["Insecte", "Feu"], ["Insecte", "Feu"], ["Acier", "Combat"], ["Roche", "Combat"], ["Plante", "Combat"], ["Vol"], ["Électrik", "Vol"], ["Dragon", "Feu"], ["Dragon", "Électrik"], ["Sol", "Vol"], ["Dragon", "Glace"], ["Eau", "Combat"], ["Normal", "Psy"], ["Insecte", "Acier"], ["Plante"], ["Plante"], ["Plante", "Combat"], ["Feu"], ["Feu"], ["Feu", "Psy"], ["Eau"], ["Eau"], ["Eau", "Ténèbres"], ["Normal"], ["Normal", "Sol"], ["Normal", "Vol"], ["Feu", "Vol"], ["Feu", "Vol"], ["Insecte"], ["Insecte"], ["Insecte", "Vol"], ["Feu", "Normal"], ["Feu", "Normal"], ["Fée"], ["Fée"], ["Fée"], ["Plante"], ["Plante"], ["Combat"], ["Combat", "Ténèbres"], ["Normal"], ["Psy"], ["Psy"], ["Acier", "Spectre"], ["Acier", "Spectre"], ["Acier", "Spectre"], ["Fée"], ["Fée"], ["Fée"], ["Fée"], ["Ténèbres", "Psy"], ["Ténèbres", "Psy"], ["Roche", "Eau"], ["Roche", "Eau"], ["Poison", "Eau"], ["Poison", "Dragon"], ["Eau"], ["Eau"], ["Électrik", "Normal"], ["Électrik", "Normal"], ["Roche", "Dragon"], ["Roche", "Dragon"], ["Roche", "Glace"], ["Roche", "Glace"], ["Fée"], ["Combat", "Vol"], ["Électrik", "Fée"], ["Roche", "Fée"], ["Dragon"], ["Dragon"], ["Dragon"], ["Acier", "Fée"], ["Spectre", "Plante"], ["Spectre", "Plante"], ["Spectre", "Plante"], ["Spectre", "Plante"], ["Glace"], ["Glace"], ["Vol", "Dragon"], ["Vol", "Dragon"], ["Fée"], ["Ténèbres", "Vol"], ["Dragon", "Sol"], ["Roche", "Fée"], ["Psy", "Spectre"], ["Feu", "Eau"], ["Plante", "Vol"], ["Plante", "Vol"], ["Plante", "Spectre"], ["Feu"], ["Feu"], ["Feu", "Ténèbres"], ["Eau"], ["Eau"], ["Eau", "Fée"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal"], ["Normal"], ["Insecte"], ["Insecte", "Électrik"], ["Insecte", "Électrik"], ["Combat"], ["Combat", "Glace"], ["Feu", "Vol"], ["Insecte", "Fée"], ["Insecte", "Fée"], ["Roche"], ["Roche"], ["Eau"], ["Poison", "Eau"], ["Poison", "Eau"], ["Sol"], ["Sol"], ["Eau", "Insecte"], ["Eau", "Insecte"], ["Plante"], ["Plante"], ["Plante", "Fée"], ["Plante", "Fée"], ["Poison", "Feu"], ["Poison", "Feu"], ["Normal", "Combat"], ["Normal", "Combat"], ["Plante"], ["Plante"], ["Plante"], ["Fée"], ["Normal", "Psy"], ["Combat"], ["Insecte", "Eau"], ["Insecte", "Eau"], ["Spectre", "Sol"], ["Spectre", "Sol"], ["Eau"], ["Normal"], ["Normal"], ["Roche", "Vol"], ["Normal"], ["Feu", "Dragon"], ["Électrik", "Acier"], ["Spectre", "Fée"], ["Eau", "Psy"], ["Normal", "Dragon"], ["Spectre", "Plante"], ["Dragon"], ["Dragon", "Combat"], ["Dragon", "Combat"], ["Électrik", "Fée"], ["Psy", "Fée"], ["Plante", "Fée"], ["Eau", "Fée"], ["Psy"], ["Psy"], ["Psy", "Acier"], ["Psy", "Spectre"], ["Roche", "Poison"], ["Insecte", "Combat"], ["Insecte", "Combat"], ["Électrik"], ["Acier", "Vol"], ["Plante", "Acier"], ["Ténèbres", "Dragon"], ["Psy"], ["Acier", "Fée"], ["Combat", "Spectre"], ["Poison"], ["Poison", "Dragon"], ["Roche", "Acier"], ["Feu", "Spectre"], ["Électrik"]],
  TYN = [["Plante", "Poison"], ["Plante", "Poison"], ["Plante", "Poison"], ["Feu"], ["Feu"], ["Feu", "Vol"], ["Eau"], ["Eau"], ["Eau"], ["Insecte"], ["Insecte"], ["Insecte", "Vol"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal"], ["Normal"], ["Normal", "Vol"], ["Normal", "Vol"], ["Poison"], ["Poison"], ["Électrik"], ["Électrik"], ["Sol"], ["Sol"], ["Poison"], ["Poison"], ["Poison", "Sol"], ["Poison"], ["Poison"], ["Poison", "Sol"], ["Fée"], ["Fée"], ["Feu"], ["Feu"], ["Normal", "Fée"], ["Normal", "Fée"], ["Poison", "Vol"], ["Poison", "Vol"], ["Plante", "Poison"], ["Plante", "Poison"], ["Plante", "Poison"], ["Insecte", "Plante"], ["Insecte", "Plante"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Sol"], ["Sol"], ["Normal"], ["Normal"], ["Eau"], ["Eau"], ["Combat"], ["Combat"], ["Feu"], ["Feu"], ["Eau"], ["Eau"], ["Eau", "Combat"], ["Psy"], ["Psy"], ["Psy"], ["Combat"], ["Combat"], ["Combat"], ["Plante", "Poison"], ["Plante", "Poison"], ["Plante", "Poison"], ["Eau", "Poison"], ["Eau", "Poison"], ["Roche", "Sol"], ["Roche", "Sol"], ["Roche", "Sol"], ["Feu"], ["Feu"], ["Eau", "Psy"], ["Eau", "Psy"], ["Électrik", "Acier"], ["Électrik", "Acier"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal", "Vol"], ["Eau"], ["Eau", "Glace"], ["Poison"], ["Poison"], ["Eau"], ["Eau", "Glace"], ["Spectre", "Poison"], ["Spectre", "Poison"], ["Spectre", "Poison"], ["Roche", "Sol"], ["Psy"], ["Psy"], ["Eau"], ["Eau"], ["Électrik"], ["Électrik"], ["Plante", "Psy"], ["Plante", "Psy"], ["Sol"], ["Sol"], ["Combat"], ["Combat"], ["Normal"], ["Poison"], ["Poison"], ["Sol", "Roche"], ["Sol", "Roche"], ["Normal"], ["Plante"], ["Normal"], ["Eau"], ["Eau"], ["Eau"], ["Eau"], ["Eau"], ["Eau", "Psy"], ["Psy", "Fée"], ["Insecte", "Vol"], ["Glace", "Psy"], ["Électrik"], ["Feu"], ["Insecte"], ["Normal"], ["Eau"], ["Eau", "Vol"], ["Eau", "Glace"], ["Normal"], ["Normal"], ["Eau"], ["Électrik"], ["Feu"], ["Normal"], ["Roche", "Eau"], ["Roche", "Eau"], ["Roche", "Eau"], ["Roche", "Eau"], ["Roche", "Vol"], ["Normal"], ["Glace", "Vol"], ["Électrik", "Vol"], ["Feu", "Vol"], ["Dragon"], ["Dragon"], ["Dragon", "Vol"], ["Psy"], ["Psy"], ["Plante"], ["Plante"], ["Plante"], ["Feu"], ["Feu"], ["Feu"], ["Eau"], ["Eau"], ["Eau"], ["Normal"], ["Normal"], ["Normal", "Vol"], ["Normal", "Vol"], ["Insecte", "Vol"], ["Insecte", "Vol"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Poison", "Vol"], ["Eau", "Électrik"], ["Eau", "Électrik"], ["Électrik"], ["Fée"], ["Normal", "Fée"], ["Fée"], ["Fée", "Vol"], ["Psy", "Vol"], ["Psy", "Vol"], ["Électrik"], ["Électrik"], ["Électrik"], ["Plante"], ["Eau", "Fée"], ["Eau", "Fée"], ["Roche"], ["Eau"], ["Plante", "Vol"], ["Plante", "Vol"], ["Plante", "Vol"], ["Normal"], ["Plante"], ["Plante"], ["Insecte", "Vol"], ["Eau", "Sol"], ["Eau", "Sol"], ["Psy"], ["Ténèbres"], ["Ténèbres", "Vol"], ["Eau", "Psy"], ["Spectre"], ["Psy"], ["Psy"], ["Normal", "Psy"], ["Insecte"], ["Insecte", "Acier"], ["Normal"], ["Sol", "Vol"], ["Acier", "Sol"], ["Fée"], ["Fée"], ["Eau", "Poison"], ["Insecte", "Acier"], ["Insecte", "Roche"], ["Insecte", "Combat"], ["Ténèbres", "Glace"], ["Normal"], ["Normal"], ["Feu"], ["Feu", "Roche"], ["Glace", "Sol"], ["Glace", "Sol"], ["Eau", "Roche"], ["Eau"], ["Eau"], ["Glace", "Vol"], ["Eau", "Vol"], ["Acier", "Vol"], ["Ténèbres", "Feu"], ["Ténèbres", "Feu"], ["Eau", "Dragon"], ["Sol"], ["Sol"], ["Normal"], ["Normal"], ["Normal"], ["Combat"], ["Combat"], ["Glace", "Psy"], ["Électrik"], ["Feu"], ["Normal"], ["Normal"], ["Électrik"], ["Feu"], ["Eau"], ["Roche", "Sol"], ["Roche", "Sol"], ["Roche", "Ténèbres"], ["Psy", "Vol"], ["Feu", "Vol"], ["Psy", "Plante"], ["Plante"], ["Plante"], ["Plante"], ["Feu"], ["Feu", "Combat"], ["Feu", "Combat"], ["Eau"], ["Eau", "Sol"], ["Eau", "Sol"], ["Ténèbres"], ["Ténèbres"], ["Normal"], ["Normal"], ["Insecte"], ["Insecte"], ["Insecte", "Vol"], ["Insecte"], ["Insecte", "Poison"], ["Eau", "Plante"], ["Eau", "Plante"], ["Eau", "Plante"], ["Plante"], ["Plante", "Ténèbres"], ["Plante", "Ténèbres"], ["Normal", "Vol"], ["Normal", "Vol"], ["Eau", "Vol"], ["Eau", "Vol"], ["Psy", "Fée"], ["Psy", "Fée"], ["Psy", "Fée"], ["Insecte", "Eau"], ["Insecte", "Vol"], ["Plante"], ["Plante", "Combat"], ["Normal"], ["Normal"], ["Normal"], ["Insecte", "Sol"], ["Insecte", "Vol"], ["Insecte", "Spectre"], ["Normal"], ["Normal"], ["Normal"], ["Combat"], ["Combat"], ["Normal", "Fée"], ["Roche"], ["Normal"], ["Normal"], ["Ténèbres", "Spectre"], ["Acier", "Fée"], ["Acier", "Roche"], ["Acier", "Roche"], ["Acier", "Roche"], ["Combat", "Psy"], ["Combat", "Psy"], ["Électrik"], ["Électrik"], ["Électrik"], ["Électrik"], ["Insecte"], ["Insecte"], ["Plante", "Poison"], ["Poison"], ["Poison"], ["Eau", "Ténèbres"], ["Eau", "Ténèbres"], ["Eau"], ["Eau"], ["Feu", "Sol"], ["Feu", "Sol"], ["Feu"], ["Psy"], ["Psy"], ["Normal"], ["Sol"], ["Sol", "Dragon"], ["Sol", "Dragon"], ["Plante"], ["Plante", "Ténèbres"], ["Normal", "Vol"], ["Dragon", "Vol"], ["Normal"], ["Poison"], ["Roche", "Psy"], ["Roche", "Psy"], ["Eau", "Sol"], ["Eau", "Sol"], ["Eau"], ["Eau", "Ténèbres"], ["Sol", "Psy"], ["Sol", "Psy"], ["Roche", "Plante"], ["Roche", "Plante"], ["Roche", "Insecte"], ["Roche", "Insecte"], ["Eau"], ["Eau"], ["Normal"], ["Normal"], ["Spectre"], ["Spectre"], ["Spectre"], ["Spectre"], ["Plante", "Vol"], ["Psy"], ["Ténèbres"], ["Psy"], ["Glace"], ["Glace"], ["Glace", "Eau"], ["Glace", "Eau"], ["Glace", "Eau"], ["Eau"], ["Eau"], ["Eau"], ["Eau", "Roche"], ["Eau"], ["Dragon"], ["Dragon"], ["Dragon", "Vol"], ["Acier", "Psy"], ["Acier", "Psy"], ["Acier", "Psy"], ["Roche"], ["Glace"], ["Acier"], ["Dragon", "Psy"], ["Dragon", "Psy"], ["Eau"], ["Sol"], ["Dragon", "Vol"], ["Acier", "Psy"], ["Psy"], ["Plante"], ["Plante"], ["Plante", "Sol"], ["Feu"], ["Feu", "Combat"], ["Feu", "Combat"], ["Eau"], ["Eau"], ["Eau", "Acier"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal"], ["Normal", "Eau"], ["Insecte"], ["Insecte"], ["Électrik"], ["Électrik"], ["Électrik"], ["Plante", "Poison"], ["Plante", "Poison"], ["Roche"], ["Roche"], ["Roche", "Acier"], ["Roche", "Acier"], ["Insecte"], ["Insecte", "Plante"], ["Insecte", "Vol"], ["Insecte", "Vol"], ["Insecte", "Vol"], ["Électrik"], ["Eau"], ["Eau"], ["Plante"], ["Plante"], ["Eau"], ["Eau", "Sol"], ["Normal"], ["Spectre", "Vol"], ["Spectre", "Vol"], ["Normal"], ["Normal"], ["Spectre"], ["Ténèbres", "Vol"], ["Normal"], ["Normal"], ["Psy"], ["Poison", "Ténèbres"], ["Poison", "Ténèbres"], ["Acier", "Psy"], ["Acier", "Psy"], ["Roche"], ["Psy", "Fée"], ["Normal"], ["Normal", "Vol"], ["Spectre", "Ténèbres"], ["Dragon", "Sol"], ["Dragon", "Sol"], ["Dragon", "Sol"], ["Normal"], ["Combat"], ["Combat", "Acier"], ["Sol"], ["Sol"], ["Poison", "Insecte"], ["Poison", "Ténèbres"], ["Poison", "Combat"], ["Poison", "Combat"], ["Plante"], ["Eau"], ["Eau"], ["Eau", "Vol"], ["Plante", "Glace"], ["Plante", "Glace"], ["Ténèbres", "Glace"], ["Électrik", "Acier"], ["Normal"], ["Sol", "Roche"], ["Plante"], ["Électrik"], ["Feu"], ["Fée", "Vol"], ["Insecte", "Vol"], ["Plante"], ["Glace"], ["Sol", "Vol"], ["Glace", "Sol"], ["Normal"], ["Psy", "Combat"], ["Roche", "Acier"], ["Spectre"], ["Glace", "Spectre"], ["Électrik", "Spectre"], ["Psy"], ["Psy"], ["Psy"], ["Acier", "Dragon"], ["Eau", "Dragon"], ["Feu", "Acier"], ["Normal"], ["Spectre", "Dragon"], ["Psy"], ["Eau"], ["Eau"], ["Ténèbres"], ["Plante"], ["Normal"], ["Psy", "Feu"], ["Plante"], ["Plante"], ["Plante"], ["Feu"], ["Feu", "Combat"], ["Feu", "Combat"], ["Eau"], ["Eau"], ["Eau"], ["Normal"], ["Normal"], ["Normal"], ["Normal"], ["Normal"], ["Ténèbres"], ["Ténèbres"], ["Plante"], ["Plante"], ["Feu"], ["Feu"], ["Eau"], ["Eau"], ["Psy"], ["Psy"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal", "Vol"], ["Électrik"], ["Électrik"], ["Roche"], ["Roche"], ["Roche"], ["Psy", "Vol"], ["Psy", "Vol"], ["Sol"], ["Sol", "Acier"], ["Normal"], ["Combat"], ["Combat"], ["Combat"], ["Eau"], ["Eau", "Sol"], ["Eau", "Sol"], ["Combat"], ["Combat"], ["Insecte", "Plante"], ["Insecte", "Plante"], ["Insecte", "Plante"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Insecte", "Poison"], ["Plante", "Fée"], ["Plante", "Fée"], ["Plante"], ["Plante"], ["Eau"], ["Sol", "Ténèbres"], ["Sol", "Ténèbres"], ["Sol", "Ténèbres"], ["Feu"], ["Feu"], ["Plante"], ["Insecte", "Roche"], ["Insecte", "Roche"], ["Ténèbres", "Combat"], ["Ténèbres", "Combat"], ["Psy", "Vol"], ["Spectre"], ["Spectre"], ["Eau", "Roche"], ["Eau", "Roche"], ["Roche", "Vol"], ["Roche", "Vol"], ["Poison"], ["Poison"], ["Ténèbres"], ["Ténèbres"], ["Normal"], ["Normal"], ["Psy"], ["Psy"], ["Psy"], ["Psy"], ["Psy"], ["Psy"], ["Eau", "Vol"], ["Eau", "Vol"], ["Glace"], ["Glace"], ["Glace"], ["Normal", "Plante"], ["Normal", "Plante"], ["Électrik", "Vol"], ["Insecte"], ["Insecte", "Acier"], ["Plante", "Poison"], ["Plante", "Poison"], ["Eau", "Spectre"], ["Eau", "Spectre"], ["Eau"], ["Insecte", "Électrik"], ["Insecte", "Électrik"], ["Plante", "Acier"], ["Plante", "Acier"], ["Acier"], ["Acier"], ["Acier"], ["Électrik"], ["Électrik"], ["Électrik"], ["Psy"], ["Psy"], ["Spectre", "Feu"], ["Spectre", "Feu"], ["Spectre", "Feu"], ["Dragon"], ["Dragon"], ["Dragon"], ["Glace"], ["Glace"], ["Glace"], ["Insecte"], ["Insecte"], ["Sol", "Électrik"], ["Combat"], ["Combat"], ["Dragon"], ["Sol", "Spectre"], ["Sol", "Spectre"], ["Ténèbres", "Acier"], ["Ténèbres", "Acier"], ["Normal"], ["Normal", "Vol"], ["Normal", "Vol"], ["Ténèbres", "Vol"], ["Ténèbres", "Vol"], ["Feu"], ["Insecte", "Acier"], ["Ténèbres", "Dragon"], ["Ténèbres", "Dragon"], ["Ténèbres", "Dragon"], ["Insecte", "Feu"], ["Insecte", "Feu"], ["Acier", "Combat"], ["Roche", "Combat"], ["Plante", "Combat"], ["Vol"], ["Électrik", "Vol"], ["Dragon", "Feu"], ["Dragon", "Électrik"], ["Sol", "Vol"], ["Dragon", "Glace"], ["Eau", "Combat"], ["Normal", "Psy"], ["Insecte", "Acier"], ["Plante"], ["Plante"], ["Plante", "Combat"], ["Feu"], ["Feu"], ["Feu", "Psy"], ["Eau"], ["Eau"], ["Eau", "Ténèbres"], ["Normal"], ["Normal", "Sol"], ["Normal", "Vol"], ["Feu", "Vol"], ["Feu", "Vol"], ["Insecte"], ["Insecte"], ["Insecte", "Vol"], ["Feu", "Normal"], ["Feu", "Normal"], ["Fée"], ["Fée"], ["Fée"], ["Plante"], ["Plante"], ["Combat"], ["Combat", "Ténèbres"], ["Normal"], ["Psy"], ["Psy"], ["Acier", "Spectre"], ["Acier", "Spectre"], ["Acier", "Spectre"], ["Fée"], ["Fée"], ["Fée"], ["Fée"], ["Ténèbres", "Psy"], ["Ténèbres", "Psy"], ["Roche", "Eau"], ["Roche", "Eau"], ["Poison", "Eau"], ["Poison", "Dragon"], ["Eau"], ["Eau"], ["Électrik", "Normal"], ["Électrik", "Normal"], ["Roche", "Dragon"], ["Roche", "Dragon"], ["Roche", "Glace"], ["Roche", "Glace"], ["Fée"], ["Combat", "Vol"], ["Électrik", "Fée"], ["Roche", "Fée"], ["Dragon"], ["Dragon"], ["Dragon"], ["Acier", "Fée"], ["Spectre", "Plante"], ["Spectre", "Plante"], ["Spectre", "Plante"], ["Spectre", "Plante"], ["Glace"], ["Glace"], ["Vol", "Dragon"], ["Vol", "Dragon"], ["Fée"], ["Ténèbres", "Vol"], ["Dragon", "Sol"], ["Roche", "Fée"], ["Psy", "Spectre"], ["Feu", "Eau"], ["Plante", "Vol"], ["Plante", "Vol"], ["Plante", "Spectre"], ["Feu"], ["Feu"], ["Feu", "Ténèbres"], ["Eau"], ["Eau"], ["Eau", "Fée"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal", "Vol"], ["Normal"], ["Normal"], ["Insecte"], ["Insecte", "Électrik"], ["Insecte", "Électrik"], ["Combat"], ["Combat", "Glace"], ["Feu", "Vol"], ["Insecte", "Fée"], ["Insecte", "Fée"], ["Roche"], ["Roche"], ["Eau"], ["Poison", "Eau"], ["Poison", "Eau"], ["Sol"], ["Sol"], ["Eau", "Insecte"], ["Eau", "Insecte"], ["Plante"], ["Plante"], ["Plante", "Fée"], ["Plante", "Fée"], ["Poison", "Feu"], ["Poison", "Feu"], ["Normal", "Combat"], ["Normal", "Combat"], ["Plante"], ["Plante"], ["Plante"], ["Fée"], ["Normal", "Psy"], ["Combat"], ["Insecte", "Eau"], ["Insecte", "Eau"], ["Spectre", "Sol"], ["Spectre", "Sol"], ["Eau"], ["Normal"], ["Normal"], ["Roche", "Vol"], ["Normal"], ["Feu", "Dragon"], ["Électrik", "Acier"], ["Spectre", "Fée"], ["Eau", "Psy"], ["Normal", "Dragon"], ["Spectre", "Plante"], ["Dragon"], ["Dragon", "Combat"], ["Dragon", "Combat"], ["Électrik", "Fée"], ["Psy", "Fée"], ["Plante", "Fée"], ["Eau", "Fée"], ["Psy"], ["Psy"], ["Psy", "Acier"], ["Psy", "Spectre"], ["Roche", "Poison"], ["Insecte", "Combat"], ["Insecte", "Combat"], ["Électrik"], ["Acier", "Vol"], ["Plante", "Acier"], ["Ténèbres", "Dragon"], ["Psy"], ["Acier", "Fée"], ["Combat", "Spectre"], ["Poison"], ["Poison", "Dragon"], ["Roche", "Acier"], ["Feu", "Spectre"], ["Électrik"]],
  BST = [318, 405, 525, 309, 405, 534, 314, 405, 530, 195, 205, 395, 195, 205, 395, 251, 349, 479, 253, 413, 262, 442, 288, 448, 320, 485, 300, 450, 275, 365, 505, 273, 365, 505, 323, 483, 299, 505, 270, 435, 245, 455, 320, 395, 490, 285, 405, 305, 450, 265, 425, 290, 440, 320, 500, 305, 455, 350, 555, 300, 385, 510, 310, 400, 500, 305, 405, 505, 300, 390, 490, 335, 515, 300, 390, 495, 410, 500, 315, 490, 325, 465, 377, 310, 470, 325, 475, 325, 500, 305, 525, 310, 405, 500, 385, 328, 483, 325, 475, 330, 490, 325, 530, 320, 425, 455, 455, 385, 340, 490, 345, 485, 450, 435, 490, 295, 440, 320, 450, 340, 520, 460, 500, 455, 490, 495, 500, 490, 200, 540, 535, 288, 325, 525, 525, 525, 395, 355, 495, 355, 495, 515, 540, 580, 580, 580, 300, 420, 600, 680, 600, 318, 405, 525, 309, 405, 534, 314, 405, 530, 215, 415, 262, 452, 265, 390, 250, 400, 535, 330, 460, 205, 218, 210, 245, 405, 320, 470, 280, 365, 510, 490, 250, 420, 410, 500, 250, 340, 460, 360, 180, 425, 390, 210, 430, 525, 525, 405, 490, 435, 336, 405, 455, 290, 465, 415, 430, 510, 300, 450, 440, 500, 505, 500, 430, 330, 500, 250, 430, 250, 450, 410, 300, 480, 330, 485, 465, 330, 500, 540, 330, 500, 515, 465, 250, 210, 455, 305, 360, 365, 490, 540, 580, 580, 580, 300, 410, 600, 680, 680, 600, 310, 405, 530, 310, 405, 530, 310, 405, 535, 220, 420, 240, 420, 195, 205, 395, 205, 385, 220, 340, 480, 220, 340, 480, 270, 455, 270, 440, 198, 278, 518, 269, 454, 295, 460, 280, 440, 670, 266, 456, 236, 240, 360, 490, 237, 474, 190, 375, 260, 400, 380, 380, 330, 430, 530, 280, 410, 295, 475, 405, 405, 430, 430, 400, 302, 467, 305, 460, 400, 500, 305, 460, 470, 330, 470, 360, 290, 340, 520, 335, 475, 310, 490, 458, 458, 460, 460, 288, 468, 308, 468, 300, 500, 355, 495, 355, 495, 200, 540, 420, 440, 295, 455, 295, 455, 460, 455, 465, 260, 300, 480, 290, 410, 530, 345, 485, 485, 485, 330, 300, 420, 600, 300, 420, 600, 580, 580, 580, 600, 600, 670, 670, 680, 600, 600, 318, 405, 525, 309, 405, 534, 314, 405, 530, 245, 340, 485, 250, 410, 194, 384, 263, 363, 523, 280, 515, 350, 495, 350, 495, 224, 424, 424, 244, 474, 405, 330, 495, 275, 450, 325, 475, 482, 348, 498, 350, 480, 495, 505, 310, 452, 285, 329, 479, 300, 500, 290, 310, 220, 411, 485, 300, 410, 600, 390, 285, 525, 330, 525, 330, 500, 300, 490, 454, 330, 460, 345, 334, 494, 510, 535, 515, 535, 535, 540, 540, 545, 515, 525, 525, 510, 530, 535, 518, 525, 525, 480, 440, 580, 580, 580, 680, 680, 600, 670, 680, 580, 480, 600, 600, 600, 720, 600, 308, 413, 528, 308, 418, 528, 308, 413, 528, 255, 420, 275, 370, 500, 281, 446, 316, 498, 316, 498, 316, 498, 292, 487, 264, 358, 488, 295, 497, 280, 390, 515, 323, 425, 328, 508, 445, 305, 405, 505, 294, 384, 509, 465, 465, 310, 380, 500, 260, 360, 485, 280, 480, 280, 480, 460, 292, 351, 519, 315, 480, 461, 325, 485, 348, 488, 490, 303, 483, 355, 495, 401, 567, 329, 474, 330, 510, 300, 470, 290, 390, 490, 290, 370, 490, 305, 473, 305, 395, 535, 335, 475, 428, 315, 495, 294, 464, 335, 480, 470, 319, 472, 305, 489, 300, 440, 520, 275, 405, 515, 335, 485, 275, 370, 520, 320, 410, 540, 305, 505, 515, 305, 495, 471, 350, 510, 485, 303, 483, 340, 490, 490, 350, 510, 370, 510, 484, 484, 300, 420, 600, 360, 550, 580, 580, 580, 580, 580, 680, 680, 600, 660, 580, 600, 600, 313, 405, 530, 307, 409, 534, 314, 405, 530, 237, 423, 278, 382, 499, 200, 213, 411, 369, 507, 303, 371, 552, 350, 531, 348, 495, 472, 355, 466, 325, 448, 500, 341, 462, 341, 480, 288, 482, 306, 500, 320, 494, 330, 500, 289, 481, 362, 521, 362, 521, 525, 500, 431, 500, 300, 452, 600, 470, 309, 474, 335, 494, 304, 514, 245, 535, 680, 680, 600, 600, 600, 600, 320, 420, 530, 320, 420, 530, 320, 420, 530, 265, 355, 485, 253, 418, 300, 400, 500, 338, 478, 476, 304, 464, 280, 487, 175, 305, 495, 385, 500, 269, 454, 250, 480, 285, 405, 320, 480, 340, 500, 210, 290, 510, 485, 490, 490, 230, 530, 320, 480, 410, 534, 570, 440, 480, 485, 435, 476, 475, 485, 517, 300, 420, 600, 570, 570, 570, 570, 200, 400, 680, 680, 570, 570, 570, 570, 570, 570, 570, 600, 600, 600, 420, 540, 570, 570, 600];
const topt = (v) => `<option value="">${v}</option>` + TN.map((t) => `<option>${t}</option>`).join("");
f.t1.innerHTML = topt("Non noté");
f.t2.innerHTML = topt("Aucun");
$("#ft").innerHTML = topt("Tous les types");
$("#ft").onchange = chercher;
for (const s of ["#fr", "#fs"]) {
  const e = $(s);
  if (e) e.onchange = chercher;
}
$("#freset").onclick = () => {
  $("#q").value = "";
  $("#ft").value = "";
  $("#fr").value = "";
  $("#fs").value = "best";
  $("#list").classList.remove("all");
  chercher();
};
$("#fmore").onclick = () => {
  $("#list").classList.add("all");
  chercher();
};
f.p.onchange = () => {
  if (!id(f.p.value)) return;
  f.bst.value = bstDe(f.p.value);
  const t = typesDe(f.p.value);
  if (t) {
    f.t1.value = t[0];
    f.t2.value = t[1] || "";
  }
};
const LK = KEY + "-live";
let live = { p: "", n: 0, t: 0, start: 0 },
  fromLive = false;
try {
  Object.assign(live, JSON.parse(localStorage.getItem(LK)) || {});
} catch (e) {}
live = {
  p: String(live.p || ""),
  n: Math.min(B.length, Math.max(0, Math.floor(+live.n) || 0)),
  t: Math.max(0, +live.t || 0),
  start: Math.max(0, +live.start || 0),
  x: Object.fromEntries(Object.entries(live.x || {}).map(([k, v]) => [k, String(v).slice(0, 80)])),
};
const ms = () => live.t + (live.start ? Date.now() - live.start : 0);
function garder() {
  try {
    localStorage.setItem(LK, JSON.stringify(live));
  } catch (e) {}
  direct();
}
function direct() {
  setTimeout(remplir);
  $("#lp").value = live.p;
  const fin = live.n >= B.length;
  const types = typesDe(live.p) || [];
  $("#lstate").innerHTML =
    `<div class="name">${live.p ? esc(live.p) : "Nouvelle run"}</div><div class="types">${types.map(type).join("")}</div><p>${live.n} / ${B.length} boss${fin ? "" : `, prochain : <b>${B[live.n][0]}</b>${niv(live.n).replace("<br>", " ")}`}</p>`;
  $("#path").innerHTML = strip(live.n);
  const h = $("#hart");
  h.hidden = !id(live.p);
  if (id(live.p))
    h.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id(live.p)}.png`;
  $("#lnext").textContent = fin ? "Tous les boss sont battus" : "Boss battu";
  $("#lnext").disabled = fin;
  $("#lend").textContent = fin ? "Enregistrer la victoire" : "Mon Pokémon est tombé";
  $("#jcount").textContent = `${live.n} / ${B.length} boss`;
  const jb = $("#jbar"), jw = $("#jbarwrap");
  if (jb) jb.style.width = (B.length ? (live.n / B.length) * 100 : 0) + "%";
  if (jw) {
    jw.setAttribute("aria-valuemax", B.length);
    jw.setAttribute("aria-valuenow", live.n);
  }
}

$("#lp").onchange = (e) => {
  if (!e.target.value) return;
  live.p = e.target.value;
  garder();
};
/* champs à liste : vidés au focus pour revoir toute la liste ; l’ancienne valeur revient si on ne change rien */
for (const el of [$("#lp"), ...document.querySelectorAll('input[list="cap"]')]) {
  el.addEventListener("focus", () => {
    el.dataset.old = el.value;
    el.value = "";
  });
  const remettre = () => {
    if (!el.value && el.dataset.old) el.value = el.dataset.old;
  };
  el.addEventListener("blur", remettre);
  el.addEventListener("change", remettre);
}
$("#lnext").onclick = () => {
  live.n = Math.min(live.n + 1, B.length);
  garder();
};
$("#lundo").onclick = () => {
  live.n = Math.max(live.n - 1, 0);
  garder();
};

$("#lzero").onclick = () => {
  if (!confirm("Abandonner la run en cours ? Elle sera effacée.")) return;
  setTotal(total() + 1);
  live = { p: "", n: 0, t: 0, start: 0 };
  garder();
  render();
};
$("#lend").onclick = () => {
  if (!live.n) {
    alert(
      document.documentElement.lang == "en"
        ? "Beat the first gym leader to record a run. Use Abandon to count the attempt."
        : "Bats le premier champion pour enregistrer la run. Utilise « Abandonner cette run » pour compter l’essai.",
    );
    return;
  }
  f.n.required = true;
  live.t = ms();
  live.start = 0;
  garder();
  edit = 0;
  $("#go").textContent = "Ajouter au classement";
  f.reset();
  f.p.value = live.p;
  f.p.onchange();
  f.n.value = live.n;
  f.n.onchange();
  f.dur.value = "";
  for (const k of Object.values(CHAMPS)) f[k].value = (live.x && live.x[k]) || "";
  fromLive = true;
  ouvrir();
};
direct();
$("#exp").textContent = "Sauvegarder tous les jeux";
$("#exp").onclick = () => {
  const tout = {};
  for (const k of Object.keys(localStorage)) if (k.startsWith("kaizo-")) tout[k] = localStorage.getItem(k);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ tout })], { type: "application/json" }));
  a.download = `sauvegarde-kaizo-atlas-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
};
const ancien = $("#imp").onchange;
$("#imp").onchange = async (e) => {
  let d;
  try {
    d = JSON.parse(await e.target.files[0].text());
  } catch (x) {}
  if (!d || !d.tout) return ancien(e);
  if (!confirm("Remplacer les données actuelles par cette sauvegarde ?")) return;
  try {
    for (const [k, v] of Object.entries(d.tout)) if (k.startsWith("kaizo-")) localStorage.setItem(k, v);
    ((window.kzSkip = 1), location.reload());
  } catch (x) {
    $("#err").textContent = "Restauration impossible ici.";
  }
};
const th = (t) => {
  document.documentElement.style.colorScheme = t;
  document.documentElement.style.backgroundColor = t == "dark" ? "#0a0614" : "#f3f0fb";
  document.documentElement.dataset.theme = t;
  $("#theme").textContent = t == "dark" ? "Thème clair" : "Thème sombre";
};
let t0;
try {
  t0 = localStorage.getItem("kaizo-theme2");
} catch (e) {}
th(t0 || "dark");
$("#theme").onclick = (e) => {
  e.preventDefault();
  const t = document.documentElement.dataset.theme == "dark" ? "light" : "dark";
  th(t);
  try {
    localStorage.setItem("kaizo-theme2", t);
  } catch (x) {}
};
const fav = {
  rfvf: 3,
  emeraude: 3,
  platine: 4,
  hgss: 4,
  nb: 5,
  n2b2: 5,
  xy: 6,
  rosa: 6,
  usul: 7,
}[jeu];
const SPE =
  {
    rfvf: [
      "Affronter le rival sur le bateau avant les autres Dresseurs.",
      "Combattre le rival pour quitter Lavanville à la première visite.",
      "Pas d’îles Sevii avant d’avoir battu le Conseil 4.",
    ],
    hgss: ["Victoire : battre Red au sommet du Mont Argenté."],
    emeraude: ["Victoire : Conseil 4 puis Pierre Rochard au Site Météore."],
  }[jeu] || [];
const bloc = (t, l) => `<div class="box"><b>${t}</b><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul></div>`;
$("#rules").innerHTML =
  (SPE.length ? bloc("Propre à " + J.nom, SPE) : "") +
  bloc("La base", [
    "Pokémon, capacités et objets aléatoires, niveaux adverses augmentés de 50 %.",
    "Starter choisi au hasard, sans le regarder.",
    `Jusqu’à ${fav} Pokémon favoris autorisés pour ce jeu.`,
    "Pas de boutique, sauf Poké Balls et Repousses.",
    "Mort définitive : équipe K.O., on recommence.",
  ]) +
  bloc("Combat et exploration", [
    "Un seul Pokémon (les porteurs de CS ne combattent pas).",
    "Pas de CS en combat, mode de combat « Défini ».",
    "Une fois dans une arène, on bat tout le monde avant de sortir.",
    "Chaque donjon une seule fois, sauf si l’histoire l’exige.",
    "6 Pokémon au maximum sur toute la partie.",
    "Aucun combat contre les Pokémon sauvages (hors exceptions comme le Némésis).",
  ]) +
  bloc("Interdits Kaizo", [
    "CT et maîtres des capacités, sauf les CT données par les champions.",
    "Pokémon à 600 de BST ou plus, sauf par évolution.",
    "Capacités de soin, Spore et Assistance.",
    "Objets de soin hors combat, soins dans les donjons et flûtes.",
    "Objets tenus, sauf consommables (hors Ceinture Force), objets d’évolution et Boule Fumée.",
  ]) +
  '<p><small>Résumé non exhaustif. Texte complet : <a href="https://gist.github.com/valiant-code/adb18d248fa0fae7da6b639e2ee8f9c1" target="_blank" rel="noopener noreferrer">règles IronMON (en anglais)</a></small></p>';
function ouvrir() {
  $("#saisie").classList.remove("hide");
  setTimeout(() => $("#saisie").scrollIntoView(), 60);
}
$("#manual").onclick = () => {
  edit = 0;
  fromLive = false;
  f.reset();
  $("#go").textContent = "Ajouter au classement";
  ouvrir();
};
$("#close").onclick = () => $("#saisie").classList.add("hide");
const ART = {
  platine: [487, 483],
  hgss: [250, 249],
  rfvf: [6, 3],
  emeraude: [384, 383],
  nb: [643, 644],
  n2b2: [646, 494],
  xy: [716, 717],
  rosa: [383, 382],
  usul: [800, 791],
}[jeu];
for (const n of [0, 1])
  document.querySelectorAll(".a" + n).forEach((im) => {
    im.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${ART[n]}.png`;
    im.onerror = null;
  });
const dire = (fr, en) => (document.documentElement.lang == "en" ? en : fr);
// rappel de sauvegarde : jamais sauvegardé, 10 nouvelles runs, ou 7 jours avec du nouveau
const JOUR = 864e5,
  compte = () =>
    Object.keys(G).reduce((a, k) => {
      try {
        return a + (JSON.parse(localStorage.getItem("kaizo-" + k)) || []).length;
      } catch (e) {
        return a;
      }
    }, 0);
let bk = { n: 0, d: 0, s: 0 };
try {
  Object.assign(bk, JSON.parse(localStorage.getItem("kaizo-backup")) || {});
} catch (e) {}
const noter = () => {
  try {
    localStorage.setItem("kaizo-backup", JSON.stringify(bk));
  } catch (e) {}
};
noter();
const depuis = (ts) => {
  const j = Math.floor((Date.now() - ts) / JOUR);
  if (j <= 0) return dire("aujourd’hui", "today");
  return dire(`il y a ${j} jour${j > 1 ? "s" : ""}`, j > 1 ? `${j} days ago` : "1 day ago");
};
const majSauvegarde = () => {
  const z = $("#lastbackup");
  if (z)
    z.textContent = bk.d
      ? dire("Dernière sauvegarde : ", "Last backup: ") + depuis(bk.d)
      : dire("Aucune sauvegarde pour l’instant.", "No backup yet.");
};
majSauvegarde();
const totalRuns = compte(),
  neuf = totalRuns - bk.n;
if (
  Date.now() > bk.s &&
  totalRuns > 0 &&
  (!bk.d || neuf >= 10 || (neuf > 0 && Date.now() - bk.d >= 7 * JOUR))
) {
  $("#rtext").textContent = !bk.d
    ? dire(
        `Aucune sauvegarde pour l’instant : ${totalRuns} run(s) à protéger.`,
        `No backup yet: ${totalRuns} run(s) to protect.`,
      )
    : dire(
        `Dernière sauvegarde : ${depuis(bk.d)}. ${neuf} run(s) notée(s) depuis.`,
        `Last backup: ${depuis(bk.d)}. ${neuf} run(s) recorded since.`,
      );
  $("#remind").classList.remove("hide");
}
const exporter = $("#exp").onclick;
$("#exp").onclick = $("#rsave").onclick = () => {
  exporter();
  bk = { n: compte(), d: Date.now(), s: 0 };
  noter();
  majSauvegarde();
  $("#remind").classList.add("hide");
};
$("#rlater").onclick = () => {
  bk.s = Date.now() + 7 * JOUR;
  noter();
  $("#remind").classList.add("hide");
};

// saisie en anglais : listes et conversion vers le français
const MEN = {"Pound": "Écras’Face", "Karate Chop": "Poing Karaté", "Double Slap": "Torgnoles", "Comet Punch": "Poing Comète", "Mega Punch": "Ultimapoing", "Pay Day": "Jackpot", "Fire Punch": "Poing Feu", "Ice Punch": "Poing Glace", "Thunder Punch": "Poing Éclair", "Scratch": "Griffe", "Vise Grip": "Force Poigne", "Guillotine": "Guillotine", "Razor Wind": "Coupe-Vent", "Swords Dance": "Danse Lames", "Cut": "Coupe", "Gust": "Tornade", "Wing Attack": "Cru-Ailes", "Whirlwind": "Cyclone", "Fly": "Vol", "Bind": "Étreinte", "Slam": "Souplesse", "Vine Whip": "Fouet Lianes", "Stomp": "Écrasement", "Double Kick": "Double Pied", "Mega Kick": "Ultimawashi", "Jump Kick": "Pied Sauté", "Rolling Kick": "Mawashi Geri", "Sand Attack": "Jet de Sable", "Headbutt": "Coup d’Boule", "Horn Attack": "Koud’Korne", "Fury Attack": "Furie", "Horn Drill": "Empal’Korne", "Tackle": "Charge", "Body Slam": "Plaquage", "Wrap": "Ligotage", "Take Down": "Bélier", "Thrash": "Mania", "Double-Edge": "Damoclès", "Tail Whip": "Mimi-Queue", "Poison Sting": "Dard-Venin", "Twineedle": "Double Dard", "Pin Missile": "Dard-Nuée", "Leer": "Groz’Yeux", "Bite": "Morsure", "Growl": "Rugissement", "Roar": "Hurlement", "Sing": "Berceuse", "Supersonic": "Ultrason", "Sonic Boom": "Sonic Boom", "Disable": "Entrave", "Acid": "Acide", "Ember": "Flammèche", "Flamethrower": "Lance-Flammes", "Mist": "Brume", "Water Gun": "Pistolet à O", "Hydro Pump": "Hydrocanon", "Surf": "Surf", "Ice Beam": "Laser Glace", "Blizzard": "Blizzard", "Psybeam": "Rafale Psy", "Bubble Beam": "Bulles d’O", "Aurora Beam": "Onde Boréale", "Hyper Beam": "Ultralaser", "Peck": "Picpic", "Drill Peck": "Bec Vrille", "Submission": "Sacrifice", "Low Kick": "Balayage", "Counter": "Riposte", "Seismic Toss": "Frappe Atlas", "Strength": "Force", "Absorb": "Vole-Vie", "Mega Drain": "Méga-Sangsue", "Leech Seed": "Vampigraine", "Growth": "Croissance", "Razor Leaf": "Tranch’Herbe", "Solar Beam": "Lance-Soleil", "Poison Powder": "Poudre Toxik", "Stun Spore": "Para-Spore", "Sleep Powder": "Poudre Dodo", "Petal Dance": "Danse Fleurs", "String Shot": "Sécrétion", "Dragon Rage": "Draco-Rage", "Fire Spin": "Danse Flammes", "Thunder Shock": "Éclair", "Thunderbolt": "Tonnerre", "Thunder Wave": "Cage Éclair", "Thunder": "Fatal-Foudre", "Rock Throw": "Jet-Pierres", "Earthquake": "Séisme", "Fissure": "Abîme", "Dig": "Tunnel", "Toxic": "Toxik", "Confusion": "Choc Mental", "Psychic": "Psyko", "Hypnosis": "Hypnose", "Meditate": "Yoga", "Agility": "Hâte", "Quick Attack": "Vive-Attaque", "Rage": "Frénésie", "Teleport": "Téléport", "Night Shade": "Ombre Nocturne", "Mimic": "Copie", "Screech": "Grincement", "Double Team": "Reflet", "Recover": "Soin", "Harden": "Armure", "Minimize": "Lilliput", "Smokescreen": "Brouillard", "Confuse Ray": "Onde Folie", "Withdraw": "Repli", "Defense Curl": "Boul’Armure", "Barrier": "Bouclier", "Light Screen": "Mur Lumière", "Haze": "Buée Noire", "Reflect": "Protection", "Focus Energy": "Puissance", "Bide": "Patience", "Metronome": "Métronome", "Mirror Move": "Mimique", "Self-Destruct": "Destruction", "Egg Bomb": "Bombe Œuf", "Lick": "Léchouille", "Smog": "Purédpois", "Sludge": "Détritus", "Bone Club": "Massd’Os", "Fire Blast": "Déflagration", "Waterfall": "Cascade", "Clamp": "Claquoir", "Swift": "Météores", "Skull Bash": "Coud’Krâne", "Spike Cannon": "Picanon", "Constrict": "Constriction", "Amnesia": "Amnésie", "Kinesis": "Télékinésie", "Soft-Boiled": "E-Coque", "High Jump Kick": "Pied Voltige", "Glare": "Regard Médusant", "Dream Eater": "Dévorêve", "Poison Gas": "Gaz Toxik", "Barrage": "Pilonnage", "Leech Life": "Vampirisme", "Lovely Kiss": "Grobisou", "Sky Attack": "Piqué", "Transform": "Morphing", "Bubble": "Écume", "Dizzy Punch": "Uppercut", "Spore": "Spore", "Flash": "Flash", "Psywave": "Vague Psy", "Splash": "Trempette", "Acid Armor": "Acidarmure", "Crabhammer": "Pince-Masse", "Explosion": "Explosion", "Fury Swipes": "Combo-Griffe", "Bonemerang": "Osmerang", "Rest": "Repos", "Rock Slide": "Éboulement", "Hyper Fang": "Croc de Mort", "Sharpen": "Affûtage", "Conversion": "Conversion", "Tri Attack": "Triplattaque", "Super Fang": "Croc Fatal", "Slash": "Tranche", "Substitute": "Clonage", "Struggle": "Lutte", "Sketch": "Gribouille", "Triple Kick": "Triple Pied", "Thief": "Larcin", "Spider Web": "Toile", "Mind Reader": "Lire-Esprit", "Nightmare": "Cauchemar", "Flame Wheel": "Roue de Feu", "Snore": "Ronflement", "Curse": "Malédiction", "Flail": "Gigotage", "Conversion 2": "Conversion 2", "Aeroblast": "Aéroblast", "Cotton Spore": "Spore Coton", "Reversal": "Contre", "Spite": "Dépit", "Powder Snow": "Poudreuse", "Protect": "Abri", "Mach Punch": "Mach Punch", "Scary Face": "Grimace", "Feint Attack": "Feinte", "Sweet Kiss": "Doux Baiser", "Belly Drum": "Cognobidon", "Sludge Bomb": "Bombe Beurk", "Mud-Slap": "Coud’Boue", "Octazooka": "Octazooka", "Spikes": "Picots", "Zap Cannon": "Élecanon", "Foresight": "Clairvoyance", "Destiny Bond": "Lien du Destin", "Perish Song": "Requiem", "Icy Wind": "Vent Glace", "Detect": "Détection", "Bone Rush": "Charge Os", "Lock-On": "Verrouillage", "Outrage": "Colère", "Sandstorm": "Tempête de Sable", "Giga Drain": "Giga-Sangsue", "Endure": "Ténacité", "Charm": "Charme", "Rollout": "Roulade", "False Swipe": "Faux-Chage", "Swagger": "Vantardise", "Milk Drink": "Lait à Boire", "Spark": "Étincelle", "Fury Cutter": "Taillade", "Steel Wing": "Ailes d’Acier", "Mean Look": "Regard Noir", "Attract": "Attraction", "Sleep Talk": "Blabla Dodo", "Heal Bell": "Glas de Soin", "Return": "Retour", "Present": "Cadeau", "Frustration": "Frustration", "Safeguard": "Rune Protect", "Pain Split": "Balance", "Sacred Fire": "Feu Sacré", "Magnitude": "Ampleur", "Dynamic Punch": "Dynamo-Poing", "Megahorn": "Mégacorne", "Dragon Breath": "Draco-Souffle", "Baton Pass": "Relais", "Encore": "Encore", "Pursuit": "Poursuite", "Rapid Spin": "Tour Rapide", "Sweet Scent": "Doux Parfum", "Iron Tail": "Queue de Fer", "Metal Claw": "Griffe Acier", "Vital Throw": "Corps Perdu", "Morning Sun": "Aurore", "Synthesis": "Synthèse", "Moonlight": "Rayon Lune", "Hidden Power": "Puissance Cachée", "Cross Chop": "Coup Croix", "Twister": "Ouragan", "Rain Dance": "Danse Pluie", "Sunny Day": "Zénith", "Crunch": "Mâchouille", "Mirror Coat": "Voile Miroir", "Psych Up": "Boost", "Extreme Speed": "Vitesse Extrême", "Ancient Power": "Pouvoir Antique", "Shadow Ball": "Ball’Ombre", "Future Sight": "Prescience", "Rock Smash": "Éclate-Roc", "Whirlpool": "Siphon", "Beat Up": "Baston", "Fake Out": "Bluff", "Uproar": "Brouhaha", "Stockpile": "Stockage", "Spit Up": "Relâche", "Swallow": "Avale", "Heat Wave": "Canicule", "Hail": "Grêle", "Torment": "Tourmente", "Flatter": "Flatterie", "Will-O-Wisp": "Feu Follet", "Memento": "Souvenir", "Facade": "Façade", "Focus Punch": "Mitra-Poing", "Smelling Salts": "Stimulant", "Follow Me": "Par Ici", "Nature Power": "Force Nature", "Charge": "Chargeur", "Taunt": "Provoc", "Helping Hand": "Coup d’Main", "Trick": "Tour de Magie", "Role Play": "Imitation", "Wish": "Vœu", "Assist": "Assistance", "Ingrain": "Racines", "Superpower": "Surpuissance", "Magic Coat": "Reflet Magik", "Recycle": "Recyclage", "Revenge": "Vendetta", "Brick Break": "Casse-Brique", "Yawn": "Bâillement", "Knock Off": "Sabotage", "Endeavor": "Effort", "Eruption": "Éruption", "Skill Swap": "Échange", "Imprison": "Possessif", "Refresh": "Régénération", "Grudge": "Rancune", "Snatch": "Saisie", "Secret Power": "Force Cachée", "Dive": "Plongée", "Arm Thrust": "Cogne", "Camouflage": "Camouflage", "Tail Glow": "Lumi-Queue", "Luster Purge": "Lumi-Éclat", "Mist Ball": "Ball’Brume", "Feather Dance": "Danse Plumes", "Teeter Dance": "Danse Folle", "Blaze Kick": "Pied Brûleur", "Mud Sport": "Lance-Boue", "Ice Ball": "Ball’Glace", "Needle Arm": "Poing Dard", "Slack Off": "Paresse", "Hyper Voice": "Mégaphone", "Poison Fang": "Crochet Venin", "Crush Claw": "Éclate Griffe", "Blast Burn": "Rafale Feu", "Hydro Cannon": "Hydroblast", "Meteor Mash": "Poing Météore", "Astonish": "Étonnement", "Weather Ball": "Ball’Météo", "Aromatherapy": "Aromathérapie", "Fake Tears": "Croco Larme", "Air Cutter": "Tranch’Air", "Overheat": "Surchauffe", "Odor Sleuth": "Flair", "Rock Tomb": "Tomberoche", "Silver Wind": "Vent Argenté", "Metal Sound": "Strido-Son", "Grass Whistle": "Siffl’Herbe", "Tickle": "Chatouille", "Cosmic Power": "Force Cosmique", "Water Spout": "Giclédo", "Signal Beam": "Rayon Signal", "Shadow Punch": "Poing Ombre", "Extrasensory": "Extrasenseur", "Sky Uppercut": "Stratopercut", "Sand Tomb": "Tourbi-Sable", "Sheer Cold": "Glaciation", "Muddy Water": "Ocroupi", "Bullet Seed": "Balle Graine", "Aerial Ace": "Aéropique", "Icicle Spear": "Stalactite", "Iron Defense": "Mur de Fer", "Block": "Barrage", "Howl": "Grondement", "Dragon Claw": "Draco-Griffe", "Frenzy Plant": "Végé-Attaque", "Bulk Up": "Gonflette", "Bounce": "Rebond", "Mud Shot": "Tir de Boue", "Poison Tail": "Queue-Poison", "Covet": "Implore", "Volt Tackle": "Électacle", "Magical Leaf": "Feuille Magik", "Water Sport": "Tourniquet", "Calm Mind": "Plénitude", "Leaf Blade": "Lame Feuille", "Dragon Dance": "Danse Draco", "Rock Blast": "Boule Roc", "Shock Wave": "Onde de Choc", "Water Pulse": "Vibraqua", "Doom Desire": "Vœu Destructeur", "Psycho Boost": "Psycho-Boost", "Roost": "Atterrissage", "Gravity": "Gravité", "Miracle Eye": "Œil Miracle", "Wake-Up Slap": "Réveil Forcé", "Hammer Arm": "Marto-Poing", "Gyro Ball": "Gyroballe", "Healing Wish": "Vœu Soin", "Brine": "Saumure", "Natural Gift": "Don Naturel", "Feint": "Ruse", "Pluck": "Picore", "Tailwind": "Vent Arrière", "Acupressure": "Acupression", "Metal Burst": "Fulmifer", "U-turn": "Demi-Tour", "Close Combat": "Close Combat", "Payback": "Représailles", "Assurance": "Assurance", "Embargo": "Embargo", "Fling": "Dégommage", "Psycho Shift": "Échange Psy", "Trump Card": "Atout", "Heal Block": "Anti-Soin", "Wring Out": "Essorage", "Power Trick": "Astuce Force", "Gastro Acid": "Suc Digestif", "Lucky Chant": "Air Veinard", "Me First": "Moi d’Abord", "Copycat": "Photocopie", "Power Swap": "Permuforce", "Guard Swap": "Permugarde", "Punishment": "Punition", "Last Resort": "Dernier Recours", "Worry Seed": "Soucigraine", "Sucker Punch": "Coup Bas", "Toxic Spikes": "Pics Toxik", "Heart Swap": "Permucœur", "Aqua Ring": "Anneau Hydro", "Magnet Rise": "Vol Magnétik", "Flare Blitz": "Boutefeu", "Force Palm": "Forte-Paume", "Aura Sphere": "Aurasphère", "Rock Polish": "Poliroche", "Poison Jab": "Direct Toxik", "Dark Pulse": "Vibrobscur", "Night Slash": "Tranche-Nuit", "Aqua Tail": "Hydro-Queue", "Seed Bomb": "Canon Graine", "Air Slash": "Lame d’Air", "X-Scissor": "Plaie Croix", "Bug Buzz": "Bourdon", "Dragon Pulse": "Draco-Choc", "Dragon Rush": "Draco-Charge", "Power Gem": "Rayon Gemme", "Drain Punch": "Vampi-Poing", "Vacuum Wave": "Onde Vide", "Focus Blast": "Exploforce", "Energy Ball": "Éco-Sphère", "Brave Bird": "Rapace", "Earth Power": "Telluriforce", "Switcheroo": "Passe-Passe", "Giga Impact": "Giga Impact", "Nasty Plot": "Machination", "Bullet Punch": "Pisto-Poing", "Avalanche": "Avalanche", "Ice Shard": "Éclats Glace", "Shadow Claw": "Griffe Ombre", "Thunder Fang": "Crocs Éclair", "Ice Fang": "Crocs Givre", "Fire Fang": "Crocs Feu", "Shadow Sneak": "Ombre Portée", "Mud Bomb": "Boue-Bombe", "Psycho Cut": "Coupe Psycho", "Zen Headbutt": "Psykoud’Boul", "Mirror Shot": "Miroi-Tir", "Flash Cannon": "Luminocanon", "Rock Climb": "Escalade", "Defog": "Anti-Brume", "Trick Room": "Distorsion", "Draco Meteor": "Draco-Météore", "Discharge": "Coup d’Jus", "Lava Plume": "Ébullilave", "Leaf Storm": "Tempête Verte", "Power Whip": "Mégafouet", "Rock Wrecker": "Roc-Boulet", "Cross Poison": "Poison Croix", "Gunk Shot": "Détricanon", "Iron Head": "Tête de Fer", "Magnet Bomb": "Bombe Aimant", "Stone Edge": "Lame de Roc", "Captivate": "Séduction", "Stealth Rock": "Piège de Roc", "Grass Knot": "Nœud Herbe", "Chatter": "Babil", "Judgment": "Jugement", "Bug Bite": "Piqûre", "Charge Beam": "Rayon Chargé", "Wood Hammer": "Martobois", "Aqua Jet": "Aqua-Jet", "Attack Order": "Appel Attaque", "Defend Order": "Appel Défense", "Heal Order": "Appel Soins", "Head Smash": "Fracass’Tête", "Double Hit": "Coup Double", "Roar of Time": "Hurle-Temps", "Spacial Rend": "Spatio-Rift", "Lunar Dance": "Danse Lune", "Crush Grip": "Presse", "Magma Storm": "Vortex Magma", "Dark Void": "Trou Noir", "Seed Flare": "Fulmigraine", "Ominous Wind": "Vent Mauvais", "Shadow Force": "Revenant", "Hone Claws": "Aiguisage", "Wide Guard": "Garde Large", "Guard Split": "Partage Garde", "Power Split": "Partage Force", "Wonder Room": "Zone Étrange", "Psyshock": "Choc Psy", "Venoshock": "Choc Venin", "Autotomize": "Allègement", "Rage Powder": "Poudre Fureur", "Telekinesis": "Lévikinésie", "Magic Room": "Zone Magique", "Smack Down": "Anti-Air", "Storm Throw": "Yama Arashi", "Flame Burst": "Rebondifeu", "Sludge Wave": "Cradovague", "Quiver Dance": "Papillodanse", "Heavy Slam": "Tacle Lourd", "Synchronoise": "Synchropeine", "Electro Ball": "Boule Élek", "Soak": "Détrempage", "Flame Charge": "Nitrocharge", "Coil": "Enroulement", "Low Sweep": "Balayette", "Acid Spray": "Bombe Acide", "Foul Play": "Tricherie", "Simple Beam": "Rayon Simple", "Entrainment": "Ten-Danse", "After You": "Après Vous", "Round": "Chant Canon", "Echoed Voice": "Écho", "Chip Away": "Attrition", "Clear Smog": "Bain de Smog", "Stored Power": "Force Ajoutée", "Quick Guard": "Prévention", "Ally Switch": "Interversion", "Scald": "Ébullition", "Shell Smash": "Exuviation", "Heal Pulse": "Vibra Soin", "Hex": "Châtiment", "Sky Drop": "Chute Libre", "Shift Gear": "Chgt Vitesse", "Circle Throw": "Projection", "Incinerate": "Calcination", "Quash": "À la Queue", "Acrobatics": "Acrobatie", "Reflect Type": "Copie-Type", "Retaliate": "Vengeance", "Final Gambit": "Tout ou Rien", "Bestow": "Passe-Cadeau", "Inferno": "Feu d’Enfer", "Water Pledge": "Aire d’Eau", "Fire Pledge": "Aire de Feu", "Grass Pledge": "Aire d’Herbe", "Volt Switch": "Change Éclair", "Struggle Bug": "Survinsecte", "Bulldoze": "Piétisol", "Frost Breath": "Souffle Glacé", "Dragon Tail": "Draco-Queue", "Work Up": "Rengorgement", "Electroweb": "Toile Élek", "Wild Charge": "Éclair Fou", "Drill Run": "Tunnelier", "Dual Chop": "Double Baffe", "Heart Stamp": "Crève-Cœur", "Horn Leech": "Encornebois", "Sacred Sword": "Lame Sainte", "Razor Shell": "Coqui-Lame", "Heat Crash": "Tacle Feu", "Leaf Tornado": "Phytomixeur", "Steamroller": "Bulldoboule", "Cotton Guard": "Cotogarde", "Night Daze": "Explonuit", "Psystrike": "Frappe Psy", "Tail Slap": "Plumo-Queue", "Hurricane": "Vent Violent", "Head Charge": "Peignée", "Gear Grind": "Lancécrou", "Searing Shot": "Incendie", "Techno Blast": "Techno-Buster", "Relic Song": "Chant Antique", "Secret Sword": "Lame Ointe", "Glaciate": "Ère Glaciaire", "Bolt Strike": "Charge Foudre", "Blue Flare": "Flamme Bleue", "Fiery Dance": "Danse du Feu", "Freeze Shock": "Éclair Gelé", "Ice Burn": "Feu Glacé", "Snarl": "Aboiement", "Icicle Crash": "Chute Glace", "V-create": "Coup Victoire", "Fusion Flare": "Flamme Croix", "Fusion Bolt": "Éclair Croix", "Flying Press": "Flying Press", "Mat Block": "Tatamigaeshi", "Belch": "Éructation", "Rototiller": "Fertilisation", "Sticky Web": "Toile Gluante", "Fell Stinger": "Dard Mortel", "Phantom Force": "Hantise", "Trick-or-Treat": "Halloween", "Noble Roar": "Râle Mâle", "Ion Deluge": "Déluge Plasmique", "Parabolic Charge": "Parabocharge", "Forest’s Curse": "Maléfice Sylvain", "Petal Blizzard": "Tempête Florale", "Freeze-Dry": "Lyophilisation", "Disarming Voice": "Voix Enjôleuse", "Parting Shot": "Dernier Mot", "Topsy-Turvy": "Renversement", "Draining Kiss": "Vampibaiser", "Crafty Shield": "Vigilance", "Flower Shield": "Garde Florale", "Grassy Terrain": "Champ Herbu", "Misty Terrain": "Champ Brumeux", "Electrify": "Électrisation", "Play Rough": "Câlinerie", "Fairy Wind": "Vent Féérique", "Moonblast": "Pouvoir Lunaire", "Boomburst": "Bang Sonique", "Fairy Lock": "Verrou Enchanté", "King’s Shield": "Bouclier Royal", "Play Nice": "Camaraderie", "Confide": "Confidence", "Diamond Storm": "Orage Adamantin", "Steam Eruption": "Jet de Vapeur", "Hyperspace Hole": "TrouDimensionnel", "Water Shuriken": "Sheauriken", "Mystical Fire": "Feu Ensorcelé", "Spiky Shield": "Pico-Défense", "Aromatic Mist": "Brume Capiteuse", "Eerie Impulse": "Ondes Étranges", "Venom Drench": "Piège de Venin", "Powder": "Nuée de Poudre", "Geomancy": "Géo-Contrôle", "Magnetic Flux": "Magné-Contrôle", "Happy Hour": "Étrennes", "Electric Terrain": "Champ Électrifié", "Dazzling Gleam": "Éclat Magique", "Celebrate": "Célébration", "Hold Hands": "Mains Jointes", "Baby-Doll Eyes": "Regard Touchant", "Nuzzle": "Frotte-Frimousse", "Hold Back": "Retenue", "Infestation": "Harcèlement", "Power-Up Punch": "Poing Boost", "Oblivion Wing": "Mort’Ailes", "Thousand Arrows": "Myria-Flèches", "Thousand Waves": "Myria-Vagues", "Land’s Wrath": "Force Chtonienne", "Light of Ruin": "Lumière du Néant", "Origin Pulse": "Onde Originelle", "Precipice Blades": "Lame Pangéenne", "Dragon Ascent": "Draco-Ascension", "Hyperspace Fury": "Furie Dimension", "Breakneck Blitz": "Turbo-Charge Bulldozer", "All-Out Pummeling": "Combo Hyper-Furie", "Supersonic Skystrike": "Piqué Supersonique", "Acid Downpour": "Déluge Causti-Toxique", "Tectonic Rage": "Éruption Géo-Sismique", "Continental Crush": "Apocalypse Gigalithique", "Savage Spin-Out": "Cocon Fatal", "Never-Ending Nightmare": "Appel des Ombres Éternelles", "Corkscrew Crash": "Vrille Maximum", "Inferno Overdrive": "Pyro-Explosion Cataclysmique", "Hydro Vortex": "Super Tourbillon Abyssal", "Bloom Doom": "Pétalexplosion Éblouissante", "Gigavolt Havoc": "Fulguro-Lance Gigavolt", "Shattered Psyche": "Psycho-Pulvérisation EX", "Subzero Slammer": "Laser Cryogénique", "Devastating Drake": "Chaos Draconique", "Black Hole Eclipse": "Trou Noir des Ombres", "Twinkle Tackle": "Impact Choupinova", "Catastropika": "Pikachute Foudroyante", "Shore Up": "Amass’Sable", "First Impression": "Escarmouche", "Baneful Bunker": "Blockhaus", "Spirit Shackle": "Tisse Ombre", "Darkest Lariat": "Dark Lariat", "Sparkling Aria": "Aria de l’Écume", "Ice Hammer": "Marteau de Glace", "Floral Healing": "Soin Floral", "High Horsepower": "Cavalerie Lourde", "Strength Sap": "Vole-Force", "Solar Blade": "Lame Solaire", "Leafage": "Feuillage", "Spotlight": "Projecteur", "Toxic Thread": "Fil Toxique", "Laser Focus": "Affilage", "Gear Up": "Engrenage", "Throat Chop": "Exécu-Son", "Pollen Puff": "Boule Pollen", "Anchor Shot": "Ancrage", "Psychic Terrain": "Champ Psychique", "Lunge": "Furie-Bond", "Fire Lash": "Fouet de Feu", "Power Trip": "Arrogance", "Burn Up": "Flamme Ultime", "Speed Swap": "Permuvitesse", "Smart Strike": "Estocorne", "Purify": "Purification", "Revelation Dance": "Danse Éveil", "Core Enforcer": "Sanction Suprême", "Trop Kick": "Botte Sucrette", "Instruct": "Sommation", "Beak Blast": "Bec-Canon", "Clanging Scales": "Vibrécaille", "Dragon Hammer": "Draco-Marteau", "Brutal Swing": "Centrifugifle", "Aurora Veil": "Voile Aurore", "Sinister Arrow Raid": "Fureur des Plumes Spectrales", "Malicious Moonsault": "Dark Body Press", "Oceanic Operetta": "Symphonie des Ondines", "Guardian of Alola": "Colère du Gardien d’Alola", "Soul-Stealing 7-Star Strike": "Fauche-Âme des Sept Étoiles", "Stoked Sparksurfer": "Électro-Surf Survolté", "Pulverizing Pancake": "Gare au Ronflex", "Extreme Evoboost": "Neuf pour Un", "Genesis Supernova": "Supernova Originelle", "Shell Trap": "Carapiège", "Fleur Cannon": "Canon Floral", "Psychic Fangs": "Psycho-Croc", "Stomping Tantrum": "Trépignement", "Shadow Bone": "Os Ombre", "Accelerock": "Vif Roc", "Liquidation": "Aqua-Brèche", "Prismatic Laser": "Laser Prisme", "Spectral Thief": "Clepto-Mânes", "Sunsteel Strike": "Choc Météore", "Moongeist Beam": "Rayon Spectral", "Tearful Look": "Larme à l’Œil", "Zing Zap": "Électrikipik", "Nature’s Madness": "Ire de la Nature", "Multi-Attack": "Coup Varia-Type", "10,000,000 Volt Thunderbolt": "Giga-Tonnerre", "Mind Blown": "Caboche-Kaboum", "Plasma Fists": "Plasma Punch", "Photon Geyser": "Photo-Geyser", "Light That Burns the Sky": "Apocalypsis Luminis", "Searing Sunraze Smash": "Hélio-Choc Dévastateur", "Menacing Moonraze Maelstrom": "Rayons Séléno-Explosifs", "Let’s Snuggle Forever": "Patati-Patattrape", "Splintered Stormshards": "Hurlement des Roches-Lames", "Clangorous Soulblaze": "Dracacophonie Flamboyante"},
  AEN = {"Stench": "Puanteur", "Drizzle": "Crachin", "Speed Boost": "Turbo", "Battle Armor": "Armurbaston", "Sturdy": "Fermeté", "Damp": "Moiteur", "Limber": "Échauffement", "Sand Veil": "Voile Sable", "Static": "Statik", "Volt Absorb": "Absorbe-Volt", "Water Absorb": "Absorbe-Eau", "Oblivious": "Benêt", "Cloud Nine": "Ciel Gris", "Compound Eyes": "Œil Composé", "Insomnia": "Insomnia", "Color Change": "Homochromie", "Immunity": "Vaccin", "Flash Fire": "Torche", "Shield Dust": "Écran Poudre", "Own Tempo": "Tempo Perso", "Suction Cups": "Ventouse", "Intimidate": "Intimidation", "Shadow Tag": "Marque Ombre", "Rough Skin": "Peau Dure", "Wonder Guard": "Garde Mystik", "Levitate": "Lévitation", "Effect Spore": "Pose Spore", "Synchronize": "Synchro", "Clear Body": "Corps Sain", "Natural Cure": "Médic Nature", "Lightning Rod": "Paratonnerre", "Serene Grace": "Sérénité", "Swift Swim": "Glissade", "Chlorophyll": "Chlorophylle", "Illuminate": "Lumiattirance", "Trace": "Calque", "Huge Power": "Coloforce", "Poison Point": "Point Poison", "Inner Focus": "Attention", "Magma Armor": "Armumagma", "Water Veil": "Ignifu-Voile", "Magnet Pull": "Magnépiège", "Soundproof": "Anti-Bruit", "Rain Dish": "Cuvette", "Sand Stream": "Sable Volant", "Pressure": "Pression", "Thick Fat": "Isograisse", "Early Bird": "Matinal", "Flame Body": "Corps Ardent", "Run Away": "Fuite", "Keen Eye": "Regard Vif", "Hyper Cutter": "Hyper Cutter", "Pickup": "Ramassage", "Truant": "Absentéisme", "Hustle": "Agitation", "Cute Charm": "Joli Sourire", "Plus": "Plus", "Minus": "Moins", "Forecast": "Météo", "Sticky Hold": "Glu", "Shed Skin": "Mue", "Guts": "Cran", "Marvel Scale": "Écaille Spéciale", "Liquid Ooze": "Suintement", "Overgrow": "Engrais", "Blaze": "Brasier", "Torrent": "Torrent", "Swarm": "Essaim", "Rock Head": "Tête de Roc", "Drought": "Sécheresse", "Arena Trap": "Piège Sable", "Vital Spirit": "Esprit Vital", "White Smoke": "Écran Fumée", "Pure Power": "Force Pure", "Shell Armor": "Coque Armure", "Air Lock": "Air Lock", "Tangled Feet": "Pieds Confus", "Motor Drive": "Motorisé", "Rivalry": "Rivalité", "Steadfast": "Impassible", "Snow Cloak": "Rideau Neige", "Gluttony": "Gloutonnerie", "Anger Point": "Colérique", "Unburden": "Délestage", "Heatproof": "Ignifugé", "Simple": "Simple", "Dry Skin": "Peau Sèche", "Download": "Télécharge", "Iron Fist": "Poing de Fer", "Poison Heal": "Soin Poison", "Adaptability": "Adaptabilité", "Skill Link": "Multi-Coups", "Hydration": "Hydratation", "Solar Power": "Force Soleil", "Quick Feet": "Pied Véloce", "Normalize": "Normalise", "Sniper": "Sniper", "Magic Guard": "Garde Magik", "No Guard": "Annule Garde", "Stall": "Frein", "Technician": "Technicien", "Leaf Guard": "Feuille Garde", "Klutz": "Maladresse", "Mold Breaker": "Brise Moule", "Super Luck": "Chanceux", "Aftermath": "Boom Final", "Anticipation": "Anticipation", "Forewarn": "Prédiction", "Unaware": "Inconscient", "Tinted Lens": "Lentiteintée", "Filter": "Filtre", "Slow Start": "Début Calme", "Scrappy": "Querelleur", "Storm Drain": "Lavabo", "Ice Body": "Corps Gel", "Solid Rock": "Solide Roc", "Snow Warning": "Alerte Neige", "Honey Gather": "Cherche Miel", "Frisk": "Fouille", "Reckless": "Téméraire", "Multitype": "Multi-Type", "Flower Gift": "Don Floral", "Bad Dreams": "Mauvais Rêve", "Pickpocket": "Pickpocket", "Sheer Force": "Sans Limite", "Contrary": "Contestation", "Unnerve": "Tension", "Defiant": "Acharné", "Defeatist": "Défaitiste", "Cursed Body": "Corps Maudit", "Healer": "Cœur Soin", "Friend Guard": "Garde-Ami", "Weak Armor": "Armurouillée", "Heavy Metal": "Heavy Metal", "Light Metal": "Light Metal", "Multiscale": "Multiécaille", "Toxic Boost": "Rage Poison", "Flare Boost": "Rage Brûlure", "Harvest": "Récolte", "Telepathy": "Télépathe", "Moody": "Lunatique", "Overcoat": "Envelocape", "Poison Touch": "Toxitouche", "Regenerator": "Régé-Force", "Big Pecks": "Cœur de Coq", "Sand Rush": "Baigne Sable", "Wonder Skin": "Peau Miracle", "Analytic": "Analyste", "Illusion": "Illusion", "Imposter": "Imposteur", "Infiltrator": "Infiltration", "Mummy": "Momie", "Moxie": "Impudence", "Justified": "Cœur Noble", "Rattled": "Phobique", "Magic Bounce": "Miroir Magik", "Sap Sipper": "Herbivore", "Prankster": "Farceur", "Sand Force": "Force Sable", "Iron Barbs": "Épine de Fer", "Zen Mode": "Mode Transe", "Victory Star": "Victorieux", "Turboblaze": "Turbo Brasier", "Teravolt": "Téra-Voltage", "Aroma Veil": "Aroma-Voile", "Flower Veil": "Flora-Voile", "Cheek Pouch": "Bajoues", "Protean": "Protéen", "Fur Coat": "Toison Épaisse", "Magician": "Magicien", "Bulletproof": "Pare-Balles", "Competitive": "Battant", "Strong Jaw": "Prognathe", "Refrigerate": "Peau Gelée", "Sweet Veil": "Gluco-Voile", "Stance Change": "Déclic Tactique", "Gale Wings": "Ailes Bourrasque", "Mega Launcher": "Méga Blaster", "Grass Pelt": "Toison Herbue", "Symbiosis": "Symbiose", "Tough Claws": "Griffe Dure", "Pixilate": "Peau Féérique", "Gooey": "Poisseux", "Aerilate": "Peau Céleste", "Parental Bond": "Amour Filial", "Dark Aura": "Aura Ténébreuse", "Fairy Aura": "Aura Féérique", "Aura Break": "Aura Inversée", "Primordial Sea": "Mer Primaire", "Desolate Land": "Terre Finale", "Delta Stream": "Souffle Delta", "Stamina": "Endurance", "Wimp Out": "Escampette", "Emergency Exit": "Repli Tactique", "Water Compaction": "Sable Humide", "Merciless": "Cruauté", "Shields Down": "Bouclier-Carcan", "Stakeout": "Filature", "Water Bubble": "Aquabulle", "Steelworker": "Expert Acier", "Berserk": "Folle Furie", "Slush Rush": "Chasse-Neige", "Long Reach": "Longue Portée", "Liquid Voice": "Hydrata-Son", "Triage": "Prioguérison", "Galvanize": "Peau Électrique", "Surge Surfer": "Surf Caudal", "Schooling": "Banc", "Disguise": "Fantômasque", "Battle Bond": "Synergie", "Power Construct": "Rassemblement", "Corrosion": "Corrosion", "Comatose": "Hypersommeil", "Queenly Majesty": "Prestance Royale", "Innards Out": "Expuls’Organes", "Dancer": "Danseuse", "Battery": "Batterie", "Fluffy": "Boule de Poils", "Dazzling": "Corps Coloré", "Soul-Heart": "Animacœur", "Tangling Hair": "Mèche Rebelle", "Receiver": "Receveur", "Power of Alchemy": "Osmose", "Beast Boost": "Boost Chimère", "RKS System": "Système Alpha", "Electric Surge": "Créa-Élec", "Psychic Surge": "Créa-Psy", "Misty Surge": "Créa-Brume", "Grassy Surge": "Créa-Herbe", "Full Metal Body": "Métallo-Garde", "Shadow Shield": "Spectro-Bouclier", "Prism Armor": "Prisme-Armure", "Neuroforce": "Cérébro-Force"};
const MEN_FR = Object.fromEntries(Object.entries(MEN).map(([en, fr]) => [fr, en]));
const liste = (d) =>
  Object.entries(d)
    .map(([en, fr]) => `<option value="${esc(fr)}">${esc(en)}</option>`)
    .join("");
$("#dex").innerHTML = dexOptions();
$("#cap").innerHTML = liste(MEN);
$("#tal").innerHTML = liste(AEN);
const fr = (el, d) => {
  const k = Object.keys(d).find((x) => x.toLowerCase() == el.value.trim().toLowerCase());
  if (k) el.value = d[k];
};
for (const k of ["c1", "c2", "c3", "c4"]) f[k].onblur = () => fr(f[k], MEN);
f.talent.onblur = () => fr(f.talent, AEN);
// hors ligne : si une image en ligne échoue, on prend la copie du dossier images
document.addEventListener &&
  document.addEventListener(
    "error",
    (e) => {
      const im = e.target,
        u = im.tagName == "IMG" && im.getAttribute("src");
      if (!u || !u.startsWith("http")) return;
      e.stopPropagation();
      im.hidden = false;
      im.src = u
        .replace("https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/", "images/")
        .replace("https://play.pokemonshowdown.com/sprites/trainers/", "images/dresseurs/");
    },
    true,
  );
const charge = (src) =>
  new Promise((ok) => {
    const i = new Image();
    i.crossOrigin = "anonymous";
    i.onload = () => ok(i);
    i.onerror = () => ok(null);
    i.src = src;
  });
async function image(r) {
  const en = document.documentElement.lang == "en",
    P = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/";
  const nom = (n) => (en ? nomEN(n) || n : n),
    atk = (c) => (en ? Object.keys(MEN).find((k) => MEN[k] == c) || c : c),
    win = r.n == B.length;
  try {
    await Promise.all([
      document.fonts.load("800 48px Cinzel"),
      document.fonts.load("700 18px Cinzel"),
      document.fonts.load("500 22px Outfit"),
    ]);
  } catch (e) {}
  const types = [r.t1, r.t2].filter((t) => TID[t]),
    teinte = types[0] ? COL[TID[types[0]] - 1] : "#8b5cf6",
    donnees = !!(r.stats || r.iv),
    H = donnees ? 940 : 760;
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = H;
  const g = c.getContext("2d");
  const F = (s, w = 500) => (g.font = `${w} ${s}px Outfit,system-ui,sans-serif`);
  const S = (s, w = 800) => (g.font = `${w} ${s}px Cinzel,Georgia,serif`);
  const txt = (t, x, y, s = 22, col = "#eef0fa", max = 600, w = 500, al = "left") => {
    F(s, w);
    g.textAlign = al;
    g.fillStyle = col;
    g.fillText(t, x, y, max);
  };
  const degrade = (t, x, y, s, max, al, w, couleurs) => {
    S(s, w);
    g.textAlign = al;
    const gr = g.createLinearGradient(0, y - s, 0, y + 6);
    couleurs.forEach(([p, col]) => gr.addColorStop(p, col));
    g.fillStyle = gr;
    g.fillText(t, x, y, max);
  };
  const argent = (t, x, y, s, max, al = "left", w = 800) =>
    degrade(t, x, y, s, max, al, w, [
      [0, "#ffffff"],
      [0.45, "#dcdff0"],
      [0.8, "#9a9dbb"],
      [1, "#c9cce0"],
    ]);
  const dore = (t, x, y, s, max, al = "left", w = 800) =>
    degrade(t, x, y, s, max, al, w, [
      [0, "#ffe9a3"],
      [0.5, "#f2c14a"],
      [1, "#c98a12"],
    ]);
  const boite = (x, y, w, h, col, rad = 18, bord) => {
    g.beginPath();
    g.roundRect(x, y, w, h, rad);
    if (col) {
      g.fillStyle = col;
      g.fill();
    }
    if (bord) {
      g.strokeStyle = bord;
      g.lineWidth = 1.5;
      g.stroke();
    }
  };
  const BORD = "rgba(170,140,255,0.38)",
    CARTE = "#1b143c",
    LABEL = "#b8a3ff",
    DOUX = "#a79fc9";
  const balle = (x, y, rad) => {
    g.save();
    g.beginPath();
    g.arc(x, y, rad, Math.PI, 0);
    g.fillStyle = "#e3350d";
    g.fill();
    g.beginPath();
    g.arc(x, y, rad, 0, Math.PI);
    g.fillStyle = "#f2f3fa";
    g.fill();
    g.beginPath();
    g.moveTo(x - rad, y);
    g.lineTo(x + rad, y);
    g.lineWidth = Math.max(2, rad * 0.26);
    g.strokeStyle = "#141414";
    g.stroke();
    g.beginPath();
    g.arc(x, y, rad, 0, 7);
    g.lineWidth = Math.max(1.5, rad * 0.16);
    g.strokeStyle = "#141414";
    g.stroke();
    g.beginPath();
    g.arc(x, y, rad * 0.36, 0, 7);
    g.fillStyle = "#ffffff";
    g.fill();
    g.stroke();
    g.beginPath();
    g.arc(x - rad * 0.35, y - rad * 0.42, rad * 0.16, 0, 7);
    g.fillStyle = "rgba(255,255,255,0.75)";
    g.fill();
    g.restore();
  };
  /* fond violet cosmique, halo et étoiles */
  const fond = g.createLinearGradient(0, 0, 1200, H);
  fond.addColorStop(0, "#1b123c");
  fond.addColorStop(0.5, "#110b26");
  fond.addColorStop(1, "#0a0614");
  g.fillStyle = fond;
  g.fillRect(0, 0, 1200, H);
  const halo1 = g.createRadialGradient(190, 130, 20, 190, 130, 480);
  halo1.addColorStop(0, "rgba(124,58,237,0.42)");
  halo1.addColorStop(1, "rgba(124,58,237,0)");
  g.fillStyle = halo1;
  g.fillRect(0, 0, 1200, H);
  const halo2 = g.createRadialGradient(1060, H - 60, 20, 1060, H - 60, 420);
  halo2.addColorStop(0, "rgba(168,85,247,0.22)");
  halo2.addColorStop(1, "rgba(168,85,247,0)");
  g.fillStyle = halo2;
  g.fillRect(0, 0, 1200, H);
  const halo = g.createRadialGradient(215, 300, 20, 215, 300, 330);
  halo.addColorStop(0, teinte + "55");
  halo.addColorStop(1, teinte + "00");
  g.fillStyle = halo;
  g.fillRect(0, 0, 600, 700);
  let graine = 20261231;
  const alea = () => ((graine = (graine * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 90; i++) {
    const sx = alea() * 1200,
      sy = alea() * H,
      sr = 0.6 + alea() * 1.3;
    g.globalAlpha = 0.18 + alea() * 0.5;
    g.fillStyle = alea() > 0.55 ? "#ffffff" : "#c4a1ff";
    g.beginPath();
    g.arc(sx, sy, sr, 0, 7);
    g.fill();
  }
  g.globalAlpha = 1;
  boite(16, 16, 1168, H - 32, null, 28, BORD);
  const liste = variantes;
  const portrait = async (b) => {
    for (const v of liste(b[3])) {
      const i =
        (await charge(SD + v + ".png")) ||
        (await charge(
          "https://wsrv.nl/?url=" + encodeURIComponent(SD.slice(8) + v + ".png") + "&output=png",
        ));
      if (i) return i;
    }
    return null;
  };
  const [art, logo, adv, ...tetes] = await Promise.all([
    charge(`${P}pokemon/other/official-artwork/${id(r.p)}.png`),
    charge($("#menu .logo").src),
    r.n < B.length && id(r.adv) ? charge(`${P}pokemon/${id(r.adv)}.png`) : null,
    ...B.map(portrait),
  ]);
  const icones = await Promise.all(
    [r.c1, r.c2, r.c3, r.c4].map((m) =>
      typeAtk(m) ? charge(`${P}types/generation-ix/scarlet-violet/small/${typeAtk(m)}.png`) : null,
    ),
  );
  /* colonne du Pokémon */
  if (logo) {
    const h = 130,
      w = (logo.width * h) / logo.height;
    g.drawImage(logo, 215 - w / 2, 28, w, h);
  }
  if (art) g.drawImage(art, 65, 160, 300, 300);
  txt(nom(r.p), 215, 508, 44, "#ffffff", 360, 700, "center");
  F(19);
  const lt = types.map((t) => g.measureText(en ? tEn(t) : t).width + 34);
  let x = 215 - (lt.reduce((a, b) => a + b, 0) + 10 * (lt.length - 1)) / 2;
  types.forEach((t, i) => {
    const n = TID[t];
    boite(x, 524, lt[i], 34, COL[n - 1], 17);
    txt(en ? tEn(t) : t, x + lt[i] / 2, 547, 19, clair(n), lt[i], 700, "center");
    x += lt[i] + 10;
  });
  /* en-tête et score */
  balle(433, 60, 10);
  S(18, 700);
  g.textAlign = "left";
  g.fillStyle = "#c4a1ff";
  g.fillText(
    document.querySelector("#jeux").selectedOptions[0].textContent.toUpperCase(),
    452,
    66,
    470,
  );
  if (win) dore(en ? "VICTORY" : "VICTOIRE", 420, 122, 46, 460);
  else argent(`${r.n} / ${B.length} boss`, 420, 122, 46, 460);
  txt(
    `${en ? "Attempt" : "Essai"} n° ${r.num}${r.date ? "  ·  " + new Date(r.date).toLocaleDateString(en ? "en-US" : "fr-FR") : ""}${r.seed ? "  ·  Seed " + r.seed : ""}`,
    1150,
    66,
    17,
    DOUX,
    420,
    500,
    "right",
  );
  boite(420, 142, 730, 10, "#241a48", 5, BORD);
  if (r.n) {
    const pw = (730 * r.n) / B.length,
      pr = g.createLinearGradient(420, 0, 420 + pw, 0);
    if (win) {
      pr.addColorStop(0, "#c98a12");
      pr.addColorStop(1, "#ffe27a");
    } else {
      pr.addColorStop(0, "#5a2fd1");
      pr.addColorStop(0.6, "#8b5cf6");
      pr.addColorStop(1, "#d9c6ff");
    }
    boite(420, 142, pw, 10, pr, 5);
  }
  /* dernier boss et défaite */
  boite(420, 172, 355, 112, CARTE, 18, BORD);
  boite(795, 172, 355, 112, CARTE, 18, BORD);
  txt(en ? "LAST BOSS BEATEN" : "DERNIER BOSS BATTU", 440, 200, 13, LABEL, 320, 700);
  if (r.n) {
    const t = tetes[r.n - 1];
    if (t) {
      g.imageSmoothingEnabled = false;
      g.drawImage(t, 436, 204, 76, 76);
      g.imageSmoothingEnabled = true;
    }
    txt(B[r.n - 1][0].split(" · ")[0], 522, 250, 27, "#ffffff", 240, 700);
  } else txt("–", 440, 250, 27);
  txt(win ? (en ? "RESULT" : "RÉSULTAT") : en ? "FELL AT" : "TOMBÉ À", 815, 200, 13, "#ff9a93", 320, 700);
  if (win) txt(en ? "League conquered" : "Ligue vaincue", 815, 240, 27, "#ffffff", 320, 700);
  else {
    txt(r.lieu, 815, 232, 22, "#ffffff", 250, 700);
    txt(`${en ? "vs" : "contre"} ${r.dres} · ${nom(r.adv)}`, 815, 262, 17, DOUX, 250);
    if (adv) {
      g.imageSmoothingEnabled = false;
      g.drawImage(adv, 1060, 200, 80, 80);
      g.imageSmoothingEnabled = true;
    }
  }
  /* profil */
  [
    [en ? "LEVEL" : "NIVEAU", r.niv],
    ["BST", r.bst],
    [en ? "ABILITY" : "TALENT", r.talent],
    ["NATURE", natTxt(r.nat)],
  ].forEach(([k, v], i) => {
    const px = 420 + i * 185;
    boite(px, 302, 175, 78, CARTE, 16, BORD);
    txt(k, px + 87, 329, 12, LABEL, 160, 700, "center");
    txt(v || "–", px + 87, 362, 21, "#ffffff", 160, 700, "center");
  });
  /* capacités */
  [r.c1, r.c2, r.c3, r.c4].forEach((m, i) => {
    const px = 420 + (i % 2) * 370,
      py = 398 + (i >> 1) * 68,
      t = typeAtk(m);
    boite(px, py, 360, 58, t ? COL[t - 1] : CARTE, 16, t ? null : BORD);
    let d = px + 20;
    if (icones[i]) {
      boite(px + 12, py + 12, 34, 34, "#ffffff55", 9);
      g.drawImage(icones[i], px + 14, py + 14, 30, 30);
      d = px + 58;
    }
    txt(m ? atk(m) : "–", d, py + 37, 21, t ? clair(t) : DOUX, px + 345 - d, 700);
  });
  if (donnees) {
    S(13, 700);
    g.textAlign = "left";
    g.fillStyle = LABEL;
    g.fillText("STATS", 48, 556, 300);
    const st = r.stats || null;
    STATS.forEach(([cle, fr, ang], i) => {
      const px = 48 + i * 185;
      boite(px, 568, 175, 64, CARTE, 16, BORD);
      txt(en ? ang : fr, px + 87, 591, 11, LABEL, 165, 700, "center");
      txt(st ? st[cle] : "–", px + 87, 619, 21, "#ffffff", 165, 700, "center");
    });
    S(13, 700);
    g.textAlign = "left";
    g.fillStyle = LABEL;
    g.fillText(en ? "OVERALL IVS" : "IV GLOBAUX", 48, 660, 300);
    const iv = r.iv || null,
      virg = (x) => x.toFixed(1).replace(".", en ? "." : ",");
    const ivCellules = [
      ["IV MAX", iv ? virg(iv.max) : "–"],
      [en ? "IV AVG" : "IV MOYEN", iv ? virg(iv.moyen) : "–"],
      ["IV MIN", iv ? virg(iv.min) : "–"],
      ["Σ IV", iv ? iv.total : "–"],
      [en ? "QUALITY" : "QUALITÉ", iv ? iv.qualite + " %" : "–"],
      [en ? "VERDICT" : "AVIS", iv ? verdictIV(iv.moyen).nom : "–"],
    ];
    ivCellules.forEach(([lab, val], i) => {
      const px = 48 + i * 185;
      boite(px, 672, 175, 64, CARTE, 16, BORD);
      txt(lab, px + 87, 695, 11, LABEL, 165, 700, "center");
      txt(val, px + 87, 723, 20, "#ffffff", 165, 700, "center");
    });
  }
  const dy = donnees ? 180 : 0;
  /* parcours des boss */
  S(13, 700);
  g.textAlign = "left";
  g.fillStyle = LABEL;
  g.fillText(en ? "PATH" : "PARCOURS", 48, 592 + dy, 300);
  const parLigne = Math.min(22, Math.max(14, B.length)),
    lignes = Math.ceil(B.length / parLigne),
    pas = 1104 / parLigne,
    taille = Math.min(pas, lignes > 1 ? 48 : 62);
  tetes.forEach((t, i) => {
    const px = 48 + (i % parLigne) * pas,
      py = 600 + dy + Math.floor(i / parLigne) * (taille + 2);
    g.save();
    g.globalAlpha = i < r.n ? 1 : 0.22;
    if (t) {
      if (i >= r.n) g.filter = "grayscale(1)";
      g.imageSmoothingEnabled = false;
      g.drawImage(t, px, py, taille, taille);
    } else {
      g.fillStyle = i < r.n ? "#7a4de0" : "#2a2148";
      g.beginPath();
      g.arc(px + taille / 2, py + taille / 2, taille * 0.36, 0, 7);
      g.fill();
      g.fillStyle = i < r.n ? "#ffffff" : "#b8b0d0";
      g.font = "700 17px Outfit,system-ui,sans-serif";
      g.textAlign = "center";
      g.fillText(i + 1, px + taille / 2, py + taille / 2 + 6);
    }
    g.restore();
  });
  txt("Kaizo Atlas", 48, 728 + dy, 16, "#c4a1ff", 200, 700);
  txt(
    en
      ? "Unofficial · Pokémon © Nintendo / Game Freak / The Pokémon Company"
      : "Non officiel · Pokémon © Nintendo / Game Freak / The Pokémon Company",
    1150,
    728 + dy,
    13,
    "#9a92bd",
    800,
    500,
    "right",
  );
  c.toBlob((b) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `kaizo-atlas-${nom(r.p)}-${r.num}.png`;
    a.click();
  });
}

const TEN = {
  Normal: "Normal",
  Combat: "Fighting",
  Vol: "Flying",
  Poison: "Poison",
  Sol: "Ground",
  Roche: "Rock",
  Insecte: "Bug",
  Spectre: "Ghost",
  Acier: "Steel",
  Feu: "Fire",
  Eau: "Water",
  Plante: "Grass",
  Électrik: "Electric",
  Psy: "Psychic",
  Glace: "Ice",
  Dragon: "Dragon",
  Ténèbres: "Dark",
  Fée: "Fairy",
};
function tEn(t) {
  return TEN[t] || t;
}
document.addEventListener &&
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-s]");
    if (!b) return;
    const r = runs.find((x) => x.num == b.dataset.s);
    if (r && r.n) image(r);
  });
/* ===== Communauté (Supabase) : le carnet reste local ===== */
const SUPABASE_URL = "https://oqrhdazacnfmteavahuf.supabase.co",
  SUPABASE_PUBLISHABLE_KEY = "sb_publishable_5QX60eyQJ6rv0FYdnqgNWw_yU_3hZr-";
let sb = null,
  chargement = null,
  deconnexionVoulue = false;
const info = (fr, en) => {
  $("#cmsg").textContent = fr ? dire(fr, en) : "";
};
function cleSure(k) {
  if (k.startsWith("sb_secret_")) return false;
  try {
    return JSON.parse(atob(k.split(".")[1])).role != "service_role";
  } catch (e) {
    return true;
  }
}
const ERREURS = {
  invalid_credentials: ["Email ou mot de passe incorrect.", "Wrong email or password."],
  email_not_confirmed: [
    "Confirme d’abord ton adresse avec l’email reçu.",
    "Confirm your address with the email you received first.",
  ],
  weak_password: ["Mot de passe trop faible.", "Password too weak."],
  user_already_exists: [
    "Un compte existe peut-être déjà avec cet email.",
    "An account may already exist for this email.",
  ],
  over_email_send_rate_limit: [
    "Trop d’emails envoyés. Réessaie plus tard.",
    "Too many emails sent. Try again later.",
  ],
  over_request_rate_limit: ["Trop de tentatives. Patiente un peu.", "Too many attempts. Please wait."],
};
const erreur = (e) =>
  info(
    ...(ERREURS[e && e.code] || [
      "Connexion impossible pour le moment. Vérifie ta connexion internet.",
      "Cannot connect right now. Check your internet connection.",
    ]),
  );
function etat(user) {
  utilisateurCourant = user || null;
  syncSuivreCompte(user);
  rendreSync(user);
  setTimeout(() => accesCompte(user));
  if ($("#mbadge")) setTimeout(() => monBadge(user));
  const bt = $("#bcompte");
  const lb = $("#blabel") || bt;
  if (bt) bt.classList.toggle("logged", !!user);
  if (lb)
    lb.textContent = user
      ? dire("Mon compte", "My account")
      : dire("Connexion / Inscription", "Sign in / Sign up");
  if (typeof majAvatarEntete == "function") majAvatarEntete();
  if (location.hash == "#profil" && typeof profilPage == "function") setTimeout(profilPage, 0);
  $("#cauth").classList.toggle("hide", !!user);
  $("#cuser").classList.toggle("hide", !user);
  $("#cmail").textContent = user ? user.email : "";
  $("#cpseudo").textContent = "…";
  if (user) remplirProfil(user);
  $("#cpubs").classList.toggle("hide", !user);
  $("#ladmin").classList.add("hide");
  if (!user) {
    maPhoto = "";
    $("#alist").textContent = "";
    return;
  }
  setTimeout(async () => {
    await chargerPhoto(user.id);
    if (typeof majAvatarEntete == "function") majAvatarEntete();
    monPseudo();
    setTimeout(pastilles, 800);
    if (await equipe(user.id)) {
      $("#ladmin").classList.remove("hide");
      setTimeout(pastilles, 100);
      if (location.hash == "#admin") admin();
    }
    if (location.hash == "#profil" && typeof profilPage == "function") profilPage();
  });
  setTimeout(() => mesRuns(user.id));
  setTimeout(async () => {
    const { data, error } = await sb.from("profiles").select("username").eq("id", user.id).maybeSingle();
    $("#cpseudo").textContent = data ? data.username : "?";
    if (data && $("#blabel")) $("#blabel").textContent = data.username;
    if (error || !data) info("Profil introuvable pour le moment.", "Profile not available right now.");
    if (location.hash == "#profil" && typeof profilPage == "function") profilPage();
  });
}
function charger() {
  if (chargement) return chargement;
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    info("La communauté n’est pas encore configurée.", "The community is not set up yet.");
    return Promise.resolve(false);
  }
  if (!cleSure(SUPABASE_PUBLISHABLE_KEY)) {
    info(
      "Clé secrète détectée : remplace-la par la Publishable Key.",
      "Secret key detected: replace it with the Publishable Key.",
    );
    return Promise.resolve(false);
  }
  chargement = new Promise((ok, ko) => {
    const t = document.createElement("script");
    t.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js";
    t.integrity = "sha384-52qrr4g2otI6DO3GY9aVkrMvpcIQmZsUFXzMF3SqV/x7cWDxfdXmNBaNj1lio1MV";
    t.crossOrigin = "anonymous";
    t.onload = ok;
    t.onerror = () => {
      t.remove();
      ko();
    };
    document.head.appendChild(t);
  })
    .then(async () => {
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: { flowType: "implicit" },
      });
      sb.auth.onAuthStateChange((ev, session) => {
        if (ev == "TOKEN_REFRESHED") return;
        etat(session && session.user);
        if (ev == "SIGNED_OUT" && !deconnexionVoulue)
          info("Ta session a expiré. Reconnecte-toi.", "Your session expired. Please sign in again.");
      });
      const { data } = await sb.auth.getSession();
      etat(data.session && data.session.user);
      return true;
    })
    .catch((e) => {
      chargement = null;
      erreur(e);
      return false;
    });
  return chargement;
}
const champs = () => ({ email: $("#cemail").value.trim(), password: $("#cpass").value });
async function agir(action) {
  const c = champs();
  if (!c.email.includes("@") || c.password.length < 8) {
    info(
      "Entre un email valide et un mot de passe d’au moins 8 caractères.",
      "Enter a valid email and a password of at least 8 characters.",
    );
    return;
  }
  const nom = $("#cnom").value.trim();
  if (action == "up" && !/^[\p{L}\p{N}_-]{3,20}$/u.test(nom)) {
    info(
      "Choisis un pseudo de 3 à 20 caractères : lettres, chiffres, - ou _.",
      "Choose a nickname of 3 to 20 characters: letters, digits, - or _.",
    );
    return;
  }
  if (!(await charger())) return;
  info("Patiente…", "Please wait…");
  if (action == "up") {
    const { data } = await sb
      .from("profiles")
      .select("id")
      .ilike("username", nom.replace(/_/g, "\\_"))
      .limit(1);
    if (data && data.length) {
      info("Ce pseudo est déjà pris.", "This nickname is already taken.");
      return;
    }
  }
  try {
    const { data, error } =
      action == "up"
        ? await sb.auth.signUp({
            ...c,
            options: { emailRedirectTo: location.origin + location.pathname, data: { username: nom } },
          })
        : await sb.auth.signInWithPassword(c);
    if (error) return erreur(error);
    $("#cpass").value = "";
    if (action == "up" && !data.session)
      info(
        "Vérifie ta boîte mail (et les courriers indésirables) puis clique sur le lien de confirmation.",
        "Check your inbox (and spam folder), then click the confirmation link.",
      );
    else info("");
  } catch (e) {
    erreur(e);
  }
}
$("#cform").onsubmit = (e) => {
  e.preventDefault();
  agir("in");
};
$("#csignup").onclick = () => agir("up");
$("#cout").onclick = async () => {
  deconnexionVoulue = true;
  const { error } = await sb.auth.signOut({ scope: "local" });
  error ? erreur(error) : info("Tu es déconnecté.", "You are signed out.");
  setTimeout(() => (deconnexionVoulue = false), 500);
};
const retour = new URLSearchParams(location.hash.slice(1));
if (retour.get("error_description")) {
  location.hash = "compte";
  info(
    "Lien de confirmation invalide ou expiré. Essaie de te connecter ou de te réinscrire.",
    "Invalid or expired confirmation link. Try signing in or signing up again.",
  );
} else if (retour.get("access_token") && retour.get("type") != "recovery")
  charger().then((ok) => {
    if (ok) {
      location.hash = "compte";
      info("Adresse confirmée, tu es connecté.", "Email confirmed, you are signed in.");
    }
  });
window.addEventListener &&
  window.addEventListener("hashchange", () => {
    if (location.hash == "#compte") charger();
  });
if (location.hash == "#compte") charger();
/* lieux : arènes, combats importants, ligue et donjons de chaque jeu */
const DONJONS = {
  platine: "Tour Perdue,Ruines Bonville,Manoir Pokémon,Piste Cyclable,Temple de Frimapic",
  hgss: "Ruines d’Alpha,Caves Jumelles,Grotte Obscure,Tour Carillon,Mont Creuset,Repaire Rocket d’Acajou,Souterrain de Doublonville,Tourb’Îles,Chutes Tohjo,Grotte Taupiqueur,Grotte Sombre",
  rfvf: "Dojo de Safrania,Casino de Céladopole,Grotte Azurée",
  emeraude:
    "Grotte Météore,Tunnel Mérazon,Repaire Aqua,Repaire Magma,Centre Météo,Musée de Poivressel,Pilier Céleste",
  rosa: "Grotte Météore,Grotte Granite,Bois Clémenti,Tunnel Mérazon,Repaire Aqua,Repaire Magma,Centre Météo,Mont Mémoria,Caverne Fondmer",
  nb: "Musée de Maillard,Égouts,Entrepôt Frigorifique,Pont Sagiflèche,Cave Pierresuret",
  n2b2: "QG Plasma,PWT,Ruines Gelées,Route Victoire",
  xy: "Caverne Étincelante,Grotte Coda,Grotte Étincelante,Tour Maîtrise,Usine Poké Ball,Grotte Gelée",
  usul: "Colline Verdoyante,Grotte Taillée,Parc Volcanique Wela,Jungle Sombrefeuille,Mont Hokulani,Village Toko,Désert Haina,Canyon de Poni",
}[jeu];
const nomB = (b) => b[0].split(" · "),
  uni = (l) => [...new Set(l)];
const groupes = [
  [
    "Arènes et épreuves",
    B.filter((b) => b[1] == "a").map((b) => [
      (jeu == "usul" ? "Grande Épreuve de " : "Arène de ") + nomB(b)[1],
      nomB(b)[0],
    ]),
  ],
  [
    "Repaires et combats importants",
    B.filter((b) => b[1] == "g").map((b) => [`Combat contre ${nomB(b)[0]} (${nomB(b)[1]})`, nomB(b)[0]]),
  ],
  ["Ligue et combat final", B.filter((b) => b[1] == "x").map((b) => ["Ligue : " + nomB(b)[0], nomB(b)[0]])],
];
const villes = J.l.split(","),
  deja = uni(villes.concat(DONJONS.split(",")));
groupes.push(
  ["Villes, grottes, bâtiments et donjons", deja.map((x) => [x])],
  ["Routes", LIEUX.Routes.map((x) => [x])],
  ["Autre", [["Autre lieu"]]],
);
f.lieu.innerHTML =
  '<option value="">Choisir un lieu</option>' +
  groupes
    .map(
      ([g, l]) =>
        `<optgroup label="${g}">${uni(l.map(([v, d]) => `<option value="${esc(v)}"${d ? ` data-d="${esc(d)}"` : ""}>${esc(v)}</option>`)).join("")}</optgroup>`,
    )
    .join("");
let auto = "";
f.lieu.addEventListener("change", () => {
  const d = f.lieu.selectedOptions[0].dataset.d || "";
  if (!f.dres.value || f.dres.value == auto) {
    f.dres.value = d;
    auto = d;
  }
});
const dl = document.createElement("datalist");
dl.id = "dres";
dl.innerHTML = uni(["Sauvage", "Rival", "Dresseur"].concat(B.map((b) => nomB(b)[0])))
  .map((x) => `<option value="${esc(x)}">`)
  .join("");
f.appendChild(dl);
f.dres.setAttribute("list", "dres");
/* fiche en quatre parties */
const zero = f.n.querySelector('option[value="0"]');
if (zero) {
  zero.value = "";
  zero.textContent = "Choisir le boss";
}
f.n.required = true;
[
  ["1. Ta progression", ["p", "n"]],
  ["2. La défaite", ["lieu", "dres", "adv"]],
  ["3. Ton Pokémon", ["niv", "bst", "seed", "t1", "t2", "talent", "nat", "c1", "c2", "c3", "c4"]],
  ["4. Souvenirs", ["dur", "video", "note"]],
  [
    "5. Stats et IV (facultatif)",
    ["st_hp", "st_atk", "st_def", "st_spa", "st_spd", "st_spe", "iv_max", "iv_moy", "iv_min"],
  ],
].forEach(([t, l]) => {
  const s = document.createElement("fieldset");
  s.innerHTML = `<legend>${t}</legend>`;
  l.forEach((n) => s.appendChild(f[n].closest("label")));
  f.insertBefore(s, $("#go"));
});
/* listes : le clic rouvre tous les choix, sans devoir effacer */
document.querySelectorAll("input[list]").forEach((i) => {
  let avant = "",
    tape = false;
  i.addEventListener("focus", () => {
    avant = i.value;
    tape = false;
    if (avant) {
      i.dataset.ph = i.placeholder;
      i.placeholder = avant;
      i.value = "";
    }
  });
  i.addEventListener("input", () => (tape = true));
  i.addEventListener("blur", () => {
    if (!tape && !i.value) i.value = avant;
    if (avant) i.placeholder = i.dataset.ph || "";
  });
});
/* dernières runs et classement cliquables */
const voir = (n) => {
  location.hash = "runs";
  setTimeout(() => {
    const d = $(`#list .item[data-num="${n}"]`);
    if (d) {
      $("#q").value = "";
      $("#ft").value = "";
      $("#fr").value = "";
      $("#fs").value = "best";
      $("#list").classList.remove("all");
      chercher();
      d.classList.remove("sup");
      d.open = true;
      d.scrollIntoView();
    }
  }, 80);
};
for (const z of ["#last", "#ranklist"]) {
  $(z).addEventListener("click", (e) => {
    const x = e.target.closest("[data-num]");
    if (x) {
      e.preventDefault();
      voir(x.dataset.num);
    }
  });
  $(z).addEventListener("keydown", (e) => {
    const x = e.target.closest("[data-num]");
    if (x && (e.key == "Enter" || e.key == " ")) {
      e.preventDefault();
      voir(x.dataset.num);
    }
  });
}
/* publication volontaire d'une run : le carnet local n'est jamais envoyé tout seul */
const PK = "kaizo-pub",
  lirePub = () => {
    try {
      return JSON.parse(localStorage.getItem(PK)) || {};
    } catch (e) {
      return {};
    }
  },
  ecrirePub = (o) => {
    try {
      localStorage.setItem(PK, JSON.stringify(o));
    } catch (e) {}
  };
const clef = (r) => [jeu, r.num, r.date].join("|");
let minuterie;
const avis = (fr, en) => {
  const t = $("#toast");
  t.textContent = dire(fr, en);
  t.classList.remove("hide");
  clearTimeout(minuterie);
  minuterie = setTimeout(() => t.classList.add("hide"), 6000);
};
const refus = (e) =>
  avis(
    "La base a refusé l’opération : " + (e.message || "erreur inconnue"),
    "The database refused the request: " + (e.message || "unknown error"),
  );
async function session() {
  if (!(await charger())) {
    avis("Communauté inaccessible pour le moment.", "Community unavailable right now.");
    return null;
  }
  const { data } = await sb.auth.getSession();
  if (!data.session) {
    ouvrirFen(compteFen);
    info("Connecte-toi pour publier une run.", "Sign in to publish a run.");
  }
  return data.session;
}
document.addEventListener &&
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-pub]");
    if (!b) return;
    const r = runs.find((x) => x.num == b.dataset.pub);
    if (r && r.n) publier(r, b);
  });
const loc = () => dire("fr", "en"),
  ORDRE = ["rfvf", "emeraude", "platine", "hgss", "nb", "n2b2", "xy", "rosa", "usul"];
/* ===== Version 2.1 : synchronisation des runs avec le compte ===== */
const syncTout = () => {
  const jeux = {};
  for (const k of ORDRE) {
    let r = [],
      e = 0;
    try {
      const v = JSON.parse(localStorage.getItem("kaizo-" + k));
      if (Array.isArray(v)) r = v.map(propre);
      e = +localStorage.getItem("kaizo-" + k + "-essais") || 0;
    } catch (x) {}
    jeux[k] = { runs: r, essais: e };
  }
  return { v: 1, jeux };
};
/* un champ (stats ou iv) effacé depuis la dernière synchro reste effacé ; sinon la copie locale gagne */
const cleChamp = (champ, v) =>
    !v
      ? ""
      : champ == "stats"
        ? [v.hp, v.atk, v.def, v.spa, v.spd, v.spe].join("|")
        : [v.min, v.moyen, v.max, v.total, v.qualite].join("|"),
  fusionnerChamp = (base, r, l, champ) => {
    const b = base && base[champ],
      rv = r && r[champ],
      lv = l && l[champ];
    if (!rv && !lv) return null;
    if (!rv || !lv) return b ? null : rv || lv;
    if (cleChamp(champ, rv) == cleChamp(champ, lv)) return lv;
    return b && cleChamp(champ, lv) == cleChamp(champ, b) ? rv : lv;
  };
const syncFusion = (a, b, base) => {
  const out = { v: 1, jeux: {} },
    indexer = (j) =>
      new Map(
        (Array.isArray(j.runs) ? j.runs : []).map((r) => {
          const p = propre(r);
          return [[p.num, p.date].join("|"), p];
        }),
      );
  for (const k of ORDRE) {
    const A = (a.jeux && a.jeux[k]) || {},
      C = (b.jeux && b.jeux[k]) || {},
      B = (base && base.jeux && base.jeux[k]) || {},
      baseM = indexer(B),
      remoteM = indexer(A),
      localM = indexer(C),
      m = new Map();
    for (const id of new Set([...remoteM.keys(), ...localM.keys()])) {
      const r = remoteM.get(id),
        l = localM.get(id);
      if (!r || !l) {
        m.set(id, r || l);
        continue;
      }
      const p = { ...l };
      for (const champ of ["stats", "iv"]) {
        const v = fusionnerChamp(baseM.get(id), r, l, champ);
        if (v) p[champ] = v;
        else delete p[champ];
      }
      m.set(id, p);
    }
    out.jeux[k] = { runs: [...m.values()], essais: Math.max(+A.essais || 0, +C.essais || 0) };
  }
  return out;
};
const syncAppliquer = (d) => {
  for (const k of ORDRE) {
    const j = (d.jeux && d.jeux[k]) || { runs: [], essais: 0 };
    try {
      localStorage.setItem("kaizo-" + k, JSON.stringify((j.runs || []).map(propre)));
      localStorage.setItem("kaizo-" + k + "-essais", String(+j.essais || 0));
    } catch (x) {}
  }
  const mien = (d.jeux && d.jeux[jeu]) || { runs: [], essais: 0 };
  runs = (mien.runs || []).map(propre);
  essais = Math.max(+mien.essais || 0, 0);
  save();
};
const syncEtat = () => {
  try {
    return { base: localStorage.getItem("kaizo-sync-base"), remote: localStorage.getItem("kaizo-sync-remote") };
  } catch (e) {
    return {};
  }
};
const syncNote = (base, remote) => {
  try {
    localStorage.setItem("kaizo-sync-base", base);
    localStorage.setItem("kaizo-sync-remote", remote || "");
  } catch (e) {}
};
/* texte stable : le même carnet donne toujours la même chaîne, quel que soit l’ordre des clés */
const syncStable = (v) => {
  if (Array.isArray(v)) return v.map(syncStable);
  if (v && typeof v === "object")
    return Object.fromEntries(
      Object.keys(v)
        .sort()
        .map((k) => [k, syncStable(v[k])]),
    );
  return v;
};
const syncTexte = (v) => JSON.stringify(syncStable(v));
function rendreSync(user) {
  const z = $("#syncbox");
  if (!z) return;
  z.textContent = "";
  z.appendChild(el("b", dire("Synchronisation automatique avec le compte", "Automatic sync with your account")));
  if (!user) {
    z.appendChild(
      el(
        "p",
        dire(
          "Connecte-toi pour retrouver tes runs sur tous tes appareils.",
          "Sign in to find your runs on all your devices.",
        ),
      ),
    );
    return;
  }
  const st = syncEtat(),
    loc = dire("fr-FR", "en-US");
  z.appendChild(
    el(
      "p",
      st.remote && !isNaN(Date.parse(st.remote))
        ? dire("Dernière modification sur le compte : ", "Last change on your account: ") +
            new Date(st.remote).toLocaleString(loc)
        : dire("Pas encore synchronisé sur cet appareil.", "Not synced on this device yet."),
      "sync-last",
    ),
  );
  const msg = el(
    "small",
    dire("Synchronisation automatique activée.", "Automatic sync is on."),
    "sync-msg",
  );
  msg.setAttribute("role", "status");
  const b = el("button", dire("Synchroniser maintenant", "Sync now"), "go sync-go");
  b.type = "button";
  b.onclick = () => syncMain(user, msg, true);
  z.append(b, msg);
}
function syncSuivreCompte(user) {
  clearTimeout(syncTimer);
  syncTimer = null;
  if (!user) {
    syncActif = false;
    syncUser = null;
    syncRelance = false;
    return;
  }
  if (!syncUser || syncUser.id !== user.id) syncErreurAuto = false;
  syncUser = user;
  syncActif = true;
  planifierSync(200);
}
async function syncMain(user, msg, manuel) {
  if (!user || !sb) return "";
  if (syncOccupe) {
    syncRelance = true;
    return "";
  }
  syncOccupe = true;
  const etaitEnErreur = syncErreurAuto;
  let final = "",
    reconstruire = !!manuel;
  if (manuel && msg) msg.textContent = dire("Synchronisation…", "Syncing…");
  try {
    let resultat = false;
    for (let essai = 0; essai < 4 && !resultat; essai++) {
      const { data: ligne, error } = await sb
        .from("run_sync")
        .select("data,updated_at")
        .eq("user_id", user.id)
        .maybeSingle();
      if (error) throw error;
      const local = syncTout(),
        localTxt = syncTexte(local),
        st = syncEtat(),
        vide = !Object.values(local.jeux).some((j) => j.runs.length || j.essais),
        changeLocal = st.base == null ? !vide : st.base !== localTxt,
        changeRemote = ligne ? st.remote !== ligne.updated_at : false;
      const pousser = async (data, texte) => {
        const ts = new Date().toISOString();
        if (ligne) {
          const { data: up, error: e2 } = await sb
            .from("run_sync")
            .update({ data, updated_at: ts })
            .eq("user_id", user.id)
            .eq("updated_at", ligne.updated_at)
            .select("updated_at");
          if (e2) throw e2;
          if (!up || !up.length) return null;
          final = texte;
          reconstruire = true;
          return { ts: up[0].updated_at, txt: syncTexte(data) };
        }
        const { data: up, error: e2 } = await sb
          .from("run_sync")
          .insert({ user_id: user.id, data, updated_at: ts })
          .select("updated_at")
          .single();
        if (e2) {
          if (e2.code === "23505" || e2.status === 409) return null;
          throw e2;
        }
        final = texte;
        reconstruire = true;
        return { ts: up.updated_at, txt: syncTexte(data) };
      };
      if (!ligne) {
        const r = await pousser(local, dire("Runs envoyées sur ton compte.", "Runs uploaded to your account."));
        if (!r) continue;
        syncNote(r.txt, r.ts);
        resultat = true;
      } else if (!changeLocal && !changeRemote) {
        final = dire("Déjà à jour.", "Already up to date.");
        resultat = true;
      } else if (changeLocal && !changeRemote) {
        const r = await pousser(local, dire("Runs envoyées sur ton compte.", "Runs uploaded to your account."));
        if (!r) continue;
        syncNote(r.txt, r.ts);
        resultat = true;
      } else if (!changeLocal && changeRemote) {
        syncApplication = true;
        try {
          syncAppliquer(ligne.data);
        } finally {
          syncApplication = false;
        }
        syncNote(syncTexte(ligne.data), ligne.updated_at);
        final = dire("Runs récupérées depuis ton compte.", "Runs downloaded from your account.");
        reconstruire = true;
        resultat = true;
      } else {
        let base = null;
        try {
          base = JSON.parse(st.base || "null");
        } catch (e) {}
        const fus = syncFusion(ligne.data, local, base);
        const r = await pousser(
          fus,
          dire("Runs fusionnées : les deux côtés ont été gardés.", "Runs merged: both sides were kept."),
        );
        if (!r) continue;
        if (syncTexte(syncTout()) === localTxt) {
          syncApplication = true;
          try {
            syncAppliquer(fus);
          } finally {
            syncApplication = false;
          }
          syncNote(r.txt, r.ts);
        } else syncRelance = true;
        resultat = true;
      }
    }
    if (!resultat) throw new Error("conflit");
    if (etaitEnErreur && final === dire("Déjà à jour.", "Already up to date.")) {
      final = dire("Synchronisation rétablie.", "Sync restored.");
      reconstruire = true;
    }
    syncErreurAuto = false;
  } catch (e) {
    final = dire(
      "Synchronisation impossible pour le moment. Vérifie ta connexion ou réessaie plus tard.",
      "Sync unavailable right now. Check your connection or try again later.",
    );
    if (manuel || !syncErreurAuto) reconstruire = true;
    syncErreurAuto = true;
  } finally {
    syncOccupe = false;
    if (reconstruire && syncActif && syncUser) {
      rendreSync(syncUser);
      const m2 = $("#syncbox .sync-msg");
      if (m2) m2.textContent = final;
    }
    if (syncRelance && syncActif && syncUser) {
      syncRelance = false;
      planifierSync(600);
    }
  }
  return final;
}
const syncAutoMaintenant = () => {
  if (syncActif && syncUser && sb && !syncOccupe) syncMain(syncUser, null, false);
};
setInterval(() => {
  if (!document.hidden) syncAutoMaintenant();
}, 10000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) syncAutoMaintenant();
});
window.addEventListener("focus", syncAutoMaintenant);
window.addEventListener("online", syncAutoMaintenant);

/* publication : 5 runs par jeu, la moins avancée laisse sa place */
async function publier(r, bouton) {
  bouton.disabled = true;
  try {
    const s = await session();
    if (!s) return;
    const det = Object.fromEntries(
        ["lieu", "dres", "adv", "niv", "bst", "talent", "nat", "c1", "c2", "c3", "c4", "seed", "note"]
          .filter((k) => r[k])
          .map((k) => [k, String(r[k]).slice(0, 300)]),
      ),
      pr = propre(r);
    if (pr.stats) det.stats = pr.stats;
    if (pr.iv) det.iv = pr.iv;
    const ligne = {
      details: det,
      pokemon: String(r.p).slice(0, 40),
      game: jeu,
      category: "Kaizo",
      bosses_defeated: r.n,
      last_boss: r.n ? B[r.n - 1][0].split(" · ")[0] : null,
      status: r.n == B.length ? "completed" : "lost",
      attempts: Math.max(1, r.num),
      proof_url: /^https?:\/\//i.test(r.video || "") ? r.video.slice(0, 500) : null,
      duration_seconds: null,
    };
    const { data: miennes, error: e0 } = await sb
      .from("runs")
      .select("id,bosses_defeated,pokemon,created_at")
      .eq("user_id", s.user.id)
      .eq("game", jeu)
      .order("bosses_defeated", { ascending: true })
      .order("created_at", { ascending: true });
    if (e0) return refus(e0);
    const pubs = lirePub(),
      deja = pubs[clef(r)],
      existe = deja && miennes.some((x) => x.id == deja.id);
    let pire = null;
    if (!existe && miennes.length >= 5) {
      pire = miennes[0];
      if (r.n <= pire.bosses_defeated)
        return avis(
          "Tes 5 runs publiées vont aussi loin ou plus loin : celle-ci n’est pas partagée.",
          "Your 5 published runs go as far or further: this one is not shared.",
        );
    }
    if (
      !confirm(
        dire(
          "Publier cette run ? Ton pseudo, ta progression, les détails (dont le récit) et le lien vidéo seront publics.",
          "Publish this run? Your nickname, progress, details (including the story) and video link will be public.",
        ) +
          (pire
            ? dire(
                `\nElle remplacera ta run la moins avancée : ${pire.pokemon || "?"} (${pire.bosses_defeated} boss).`,
                `\nIt will replace your shortest run: ${pire.pokemon || "?"} (${pire.bosses_defeated} bosses).`,
              )
            : ""),
      )
    )
      return;
    if (existe) {
      const { data, error } = await sb.from("runs").update(ligne).eq("id", deja.id).select("id");
      if (error) return refus(error);
      if (data.length) {
        render();
        return avis("Publication mise à jour.", "Publication updated.");
      }
    }
    if (pire) {
      const { data, error } = await sb.from("runs").delete().eq("id", pire.id).select("id");
      if (error || !data.length) return refus(error || {});
      for (const k in pubs) if (pubs[k].id == pire.id) delete pubs[k];
    }
    const { data, error } = await sb
      .from("runs")
      .insert({ ...ligne, user_id: s.user.id })
      .select("id")
      .single();
    if (error) return refus(error);
    pubs[clef(r)] = { id: data.id, uid: s.user.id };
    ecrirePub(pubs);
    avis("Run publiée.", "Run published.");
    bouton.textContent = dire("Mettre à jour la publication", "Update publication");
    render();
    mesRuns(s.user.id);
  } catch (e) {
    refus(e);
  } finally {
    bouton.disabled = false;
  }
}
function carte(x, pseudo) {
  const c = el("div", null, "pcarte"),
    t = nbBoss(x.game),
    k = spriteId(x.pokemon);
  if (k) {
    const i = el("img");
    i.alt = "";
    i.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${k}.png`;
    c.appendChild(i);
  }
  c.appendChild(el("b", k ? (loc() == "en" ? nomEN(x.pokemon) || x.pokemon : x.pokemon) : "Run"));
  c.appendChild(
    el("span", `${+x.bosses_defeated || 0} / ${t || "?"} boss${x.last_boss ? " · " + x.last_boss : ""}`),
  );
  c.appendChild(
    el(
      "small",
      x.verification_status == "verified"
        ? dire("✔ Vérifiée", "✔ Verified")
        : x.verification_status == "disputed"
          ? dire("⚠ Contestée", "⚠ Disputed")
          : dire("En attente de vérification", "Awaiting review"),
    ),
  );
  cliquable(c, x, pseudo);
  return c;
}
const bouton = (t, f) => {
  const b = el("button", t);
  b.type = "button";
  b.onclick = () => f(b);
  return b;
};
async function mesRuns(uid) {
  const z = $("#cruns");
  if (!z) return;
  const { data, error } = await sb
    .from("runs")
    .select("*")
    .eq("user_id", uid)
    .order("bosses_defeated", { ascending: false });
  if (error) {
    z.textContent = dire("Publications indisponibles pour le moment.", "Publications unavailable right now.");
    return;
  }
  z.textContent = data.length ? "" : dire("Aucune run publiée.", "No published run.");
  for (const j of [...ORDRE, ...Object.keys(ANCIENS)]) {
    const l = data.filter((x) => x.game == j);
    if (!l.length) continue;
    z.appendChild(el("h3", `${nomJeuDB(j)} · ${l.length} / 5`));
    const gr = el("div", null, "pgrille");
    z.appendChild(gr);
    for (const x of l) {
      const c = carte(x, () => $("#cpseudo").textContent);
      c.appendChild(
        bouton(dire("Retirer", "Remove"), async (b) => {
          if (
            !confirm(
              dire(
                "Retirer cette run de la communauté ? Ton carnet n’est pas touché.",
                "Remove this run from the community? Your tracker is not affected.",
              ),
            )
          )
            return;
          b.disabled = true;
          const { data: d, error } = await sb.from("runs").delete().eq("id", x.id).select("id");
          if (error || !d.length) {
            b.disabled = false;
            return refus(error || {});
          }
          const p = lirePub();
          for (const k in p) if (p[k].id == x.id) delete p[k];
          ecrirePub(p);
          render();
          mesRuns(uid);
        }),
      );
      gr.appendChild(c);
    }
  }
}
/* record battu */
function record(r) {
  const d = $("#precord") || fen("precord"),
    z = d.lastChild;
  z.textContent = "";
  z.appendChild(el("h3", dire("🏆 Nouveau record !", "🏆 New record!")));
  z.appendChild(
    el(
      "p",
      `${loc() == "en" ? nomEN(r.p) || r.p : r.p} : ${r.n} / ${B.length} boss. ` +
        dire("Tu veux la partager ?", "Do you want to share it?"),
    ),
  );
  const p = el("p");
  p.append(
    bouton(dire("Publier dans la communauté", "Publish to the community"), (b) => {
      fermer(d);
      publier(r, b);
    }),
    bouton(dire("Télécharger l’image", "Download the image"), () => {
      fermer(d);
      image(r);
    }),
    bouton(dire("Plus tard", "Later"), () => fermer(d)),
  );
  z.appendChild(p);
  ouvrirFen(d);
}

/* nature affichée par ses effets */
function natTxt(v) {
  const i = NAT.indexOf(v);
  if (i < 0) return v || "";
  const en = document.documentElement.lang == "en",
    S = en ? ["Atk", "Def", "Spe", "SpA", "SpD"] : ["Atk", "Def", "Vit", "AtkS", "DefS"],
    h = Math.floor(i / 5),
    b = i % 5;
  return h == b ? (en ? "Neutral" : "Neutre") : `${S[h]}+ ${S[b]}-`;
}
function options(sel) {
  sel.innerHTML = "";
  sel.add(new Option(document.documentElement.lang == "en" ? "Not recorded" : "Non notée", ""));
  NAT.forEach((n, i) => {
    if (i % 6 || i == 0) sel.add(new Option(natTxt(n), n));
  });
  NAT.forEach((n, i) => {
    if (i && i % 6 == 0) sel.add(Object.assign(new Option(natTxt(n), n), { hidden: true }));
  });
}
var CHAMPS = {
  lniv: "niv",
  ltal: "talent",
  lnat: "nat",
  lc1: "c1",
  lc2: "c2",
  lc3: "c3",
  lc4: "c4",
  lseed: "seed",
};
function remplir() {
  for (const [i, k] of Object.entries(CHAMPS)) {
    const e = $("#" + i);
    if (e && document.activeElement != e) e.value = (live.x && live.x[k]) || "";
  }
}
const noterChamp = (e, k) => {
  (live.x = live.x || {})[k] = e.value;
  try {
    localStorage.setItem(LK, JSON.stringify(live));
  } catch (x) {}
};
options(f.nat);
options($("#lnat"));
for (const [i, k] of Object.entries(CHAMPS)) {
  const e = $("#" + i);
  const n = () => {
    if (k[0] == "c") fr(e, MEN);
    if (k == "talent") fr(e, AEN);
    noterChamp(e, k);
  };
  e.addEventListener("change", n);
  e.addEventListener("blur", n);
}
remplir();
/* thème en bas du menu */
{
  const a = $("#menu a[href=\"#versions\"]");
  const nav = $("#menu nav");
  if (a && nav) nav.insertBefore($("#theme"), a.closest(".nav-group") || a);
}
/* avertir avant de quitter s'il y a des changements non sauvegardés */
const signature = () =>
  Object.keys(G)
    .map((k) => {
      try {
        return (
          (localStorage.getItem("kaizo-" + k) || "[]") +
          (localStorage.getItem("kaizo-" + k + "-essais") || "")
        );
      } catch (e) {
        return "";
      }
    })
    .join("|");

for (const s of ["#exp", "#rsave"]) {
  const a = $(s).onclick;
  $(s).onclick = () => {
    a();
    try {
      localStorage.setItem("kaizo-sig", signature());
    } catch (e) {}
  };
}
/* règles complètes, résumées avec nos mots */
{
  const en = document.documentElement.lang == "en",
    k = en ? 1 : 0;
  const R = [[["1. Règles de base","1. Basic rules"],[
["Le jeu est randomisé (Pokémon, capacités, objets) et les niveaux des Dresseurs et des Pokémon sauvages montent de 50 %.","The game is randomized (Pokémon, moves, items) and Trainer and wild levels are raised by 50%."],
["Starter choisi au hasard avant d’avoir vu les options. Exception : si l’un de tes favoris est proposé, tu peux le prendre.","Pick the starter at random before seeing the options. Exception: if one of your favorites is offered, you may take it."],
["Favoris : 3 pour les générations 1 à 3, puis un de plus par génération (4, 5, 6, 7). Un seul légendaire maximum dans la liste.","Favorites: 3 for Gens 1 to 3, then one more per generation (4, 5, 6, 7). At most one legendary in the list."],
["Légendaires et fabuleux interdits, hors favori. Une évolution qui devient légendaire reste autorisée.","No legendary or mythical Pokémon except as a favorite. Evolving into one is fine."],
["Une capture ou un K.O. de Pokémon sauvage par route (en Kaizo : capture uniquement).","One catch or kill per route (in Kaizo: catch only)."],
["Un Pokémon K.O. est perdu. Si toute l’équipe tombe, on recommence avec une nouvelle seed.","A fainted Pokémon is lost. If the whole team faints, restart on a new seed."],
["Aucun achat en boutique, sauf Balls et Repousses.","No shopping, except Balls and Repels."],
["Objets interdits : Œuf Chance et Cendresacrée (tolérés pendant le combat du labo).","Banned items: Lucky Egg and Sacred Ash (allowed during the lab fight)."],
["Pas de vol d’objet aux Pokémon sauvages. Pas de revanche contre les Dresseurs ni d’objets réapparus ramassés deux fois.","No stealing items from wild Pokémon. No Trainer rematches or picking up respawned items again."],
["Un chromatique sauvage peut être battu en bonus. Pas de reset avant le premier combat à cause du starter. Parle à ta mère en partant !","A wild shiny may be beaten as a bonus. No reset before the first battle over your starter. Talk to Mom before leaving!"]]],
[["2. Règles Ultimate","2. Ultimate rules"],[
["Pas de CS en combat.","No HM moves in battle."],
["Une fois dans une arène ou un dojo, on bat tous les Dresseurs avant de sortir.","Once inside a gym or dojo, beat every Trainer before leaving."],
["Chaque donjon (repaire, grotte, bâtiment avec Dresseurs) une seule fois, sauf si l’histoire impose de revenir. Les forêts ne comptent pas.","Each dungeon (hideout, cave, building with Trainers) only once unless the story requires it. Forests do not count."],
["6 Pokémon au maximum sur toute la partie. Des porteurs de CS sont permis seulement après la perte de 5 d’entre eux.","Six Pokémon at most for the whole run. HM users are only allowed once 5 of them are lost."],
["Courbe d’expérience « Fluctuante » pour tous (« Lente » pour les légendaires).","All Pokémon use the Fluctuating growth rate (legendaries: Slow)."],
["Objets aussi interdits : Restes, Rosée Âme, Pierre Stase. On n’empêche pas une évolution.","Also banned: Leftovers, Soul Dew, Everstone. Never stop an evolution."],
["Style de combat « Défini ».","Battle style must be Set."]]],
[["3. Règles Kaizo","3. Kaizo rules"],[
["Un seul Pokémon pour combattre. Pour changer (pivot), on s’engage dès la capture, avant de voir ses statistiques.","One Pokémon fights. To pivot, commit when you catch it, before checking its stats."],
["CT et maîtres des capacités interdits, sauf les CT données par les champions.","No TMs or move tutors, except gym leader TMs."],
["BST de 600 ou plus interdit, sauf s’il est atteint par évolution.","No Pokémon with 600+ BST, unless reached by evolving."],
["Capture limitée à 4 niveaux au-dessus du plus haut niveau de l’équipe.","You may only catch Pokémon up to 4 levels above your highest."],
["Capacités interdites : tous les soins (y compris Vampigraine et ceux qui soignent le statut), Spore et Assistance. Métronome ou Copie peuvent les utiliser temporairement.","Banned moves: all healing (including Leech Seed and status cures), Spore and Assist. Metronome or Mimic may use them temporarily."],
["Coloforce et Force Pure : pas d’attaque physique, sauf avec un BST de 399 ou moins, ou de 400 à 410 pour un Pokémon qui évoluera.","Huge Power and Pure Power: no physical moves, unless BST is 399 or less, or 400-410 and it will still evolve."],
["Aucun combat contre les sauvages. Némésis : une espèce de ton choix, que tu peux battre une fois par run mais jamais capturer. S’il est face au labo, tu prends le starter qui l’affronte, sauf favori disponible.","No wild battles. Nemesis: one species of your choice, which you may beat once per run but never catch. If it is in the lab, take the starter that fights it unless a favorite is offered."],
["Après un K.O. accidentel en observant un pivot, prends un Pokémon de cette route avant de partir et avant tout soin.","After an accidental KO while scouting a pivot, take a Pokémon from that route before leaving or healing."],
["Hors combat : aucun soin (PV, statut, PP). Les PP Plus restent permis. Pas de centre de soins dans les donjons ni de flûtes.","Outside battle: no healing (HP, status, PP). PP Ups are fine. No healing stations in dungeons and no flutes."],
["Objets tenus : seulement les consommables (sauf Ceinture Force), les objets d’évolution et la Boule Fumée.","Held items: only consumables (not Focus Sash), evolution items and the Smoke Ball."],
["Le Maître Capacités ne sert pas à réapprendre Gribouille à un Pokémon qui l’a déjà utilisé.","Do not use the Move Relearner to get Sketch back once it has been used."]]],
[["4. Réglages du randomizer","4. Randomizer settings"],[
["Pokémon fixes sans hausse de niveau, évolutions non facilitées.","No level boost on static Pokémon, no easier evolutions."],
["Évolution complète forcée au niveau 30.","Force fully evolved at level 30."],
["3 Pokémon de plus pour les boss. Certains réglages n’existent pas sur toutes les générations.","Boss Trainers get 3 extra Pokémon. Some settings do not exist in every generation."]]],
[["5. Cas particuliers","5. Game-specific rules"],[
["Rouge Feu / Vert Feuille : affronter le rival sur le bateau avant les autres ; le battre pour quitter Lavanville à la première visite ; pas d’îles Sevii avant le Conseil 4.","FireRed / LeafGreen: fight the rival on the boat first; fight him to leave Lavender on the first visit; no Sevii Islands before the Elite Four."],
["HeartGold / SoulSilver : la victoire se joue contre Red.","HeartGold / SoulSilver: the run is won by beating Red."],
["Émeraude : la victoire demande le Conseil 4 puis Pierre Rochard.","Emerald: winning takes the Elite Four, then Steven."]]]];
  $("#rules").innerHTML =
    R.map(
      ([t, l]) =>
        `<div class="box"><h3>${t[k]}</h3><ul>${l.map((x) => `<li>${x[k]}</li>`).join("")}</ul></div>`,
    ).join("") +
    `<p><small>${en ? "Summary in our own words. Original text:" : "Résumé rédigé avec nos mots. Texte d’origine :"} <a href="https://gist.github.com/valiant-code/adb18d248fa0fae7da6b639e2ee8f9c1" target="_blank" rel="noopener noreferrer">IronMON Rules</a></small></p>`;
}
$("#exp").textContent = "Tout sauvegarder";
/* annuler une suppression */
{
  const t = document.createElement("div");
  t.id = "utoast";
  t.className = "box hide";
  t.setAttribute("role", "status");
  document.body.appendChild(t);
  let m;
  $("#list").addEventListener(
    "click",
    (e) => {
      const b = e.target.closest("[data-d]");
      if (!b || !b.dataset.ok) return;
      const r = runs.find((x) => x.num == b.dataset.d);
      if (!r) return;
      const en = document.documentElement.lang == "en",
        k = jeu;
      t.textContent = en ? "Run deleted. " : "Run supprimée. ";
      const u = document.createElement("button");
      u.type = "button";
      u.id = "undo";
      u.textContent = en ? "Undo" : "Annuler";
      u.onclick = () => {
        if (k == jeu && !runs.some((x) => x.num == r.num)) {
          runs.push(r);
          save();
        }
        t.classList.add("hide");
      };
      t.appendChild(u);
      t.classList.remove("hide");
      clearTimeout(m);
      m = setTimeout(() => t.classList.add("hide"), 10000);
    },
    true,
  );
}
/* crédits */
{
  const en = document.documentElement.lang == "en",
    a = (u, n) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`;
  const d = document.createElement("div");
  d.className = "box";
  d.id = "credits";
  d.innerHTML = `<h3>${en ? "Credits" : "Crédits"}</h3><ul>
<li>${a("https://pokeapi.co", "PokeAPI")} : ${en ? "Pokémon data, sprites and artwork." : "données, sprites et illustrations des Pokémon."}</li>
<li>${a("https://pokemonshowdown.com", "Pokémon Showdown")} : ${en ? "trainer portraits." : "portraits des Dresseurs."}</li>
<li>${en ? "Fan artists of some portraits" : "Artistes de certains portraits"} : Beliot419, Brumirage, Gnomowladny, Grapo, hyo-oppa, kyledove, ZacWeavile. ${a("https://play.pokemonshowdown.com/sprites/trainers/?filter=credited", en ? "Full list" : "Liste complète")}</li>
<li>IronMON : ${en ? "challenge created by iateyourpie; rules summarized from" : "défi créé par iateyourpie ; règles résumées d’après"} ${a("https://gist.github.com/valiant-code/adb18d248fa0fae7da6b639e2ee8f9c1", "valiant-code")}.</li>
<li>${a("https://wsrv.nl", "wsrv.nl")} : ${en ? "image relay used to build share images." : "relais d’images utilisé pour l’image de partage."}</li></ul>`;
  $("#guide").appendChild(d);
}
/* classement public : tout texte venu des autres joueurs passe par textContent */
let vue = "prog",
  page = 0;
const PAR = 20;
const el = (t, txt, cl) => {
  const e = document.createElement(t);
  if (txt != null) e.textContent = txt;
  if (cl) e.className = cl;
  return e;
};
async function classement() {
  const z = $("#lbl"),
    v = vue,
    p = page;
  document.querySelectorAll("#lbtabs button").forEach((b) => b.classList.toggle("on", b.dataset.v == v));
  if (!(await charger())) {
    z.textContent = dire("Classement indisponible pour le moment.", "Leaderboard unavailable right now.");
    return;
  }
  z.textContent = dire("Chargement…", "Loading…");
  let q = sb.from("runs").select("*").eq("game", jeu);
  if (v == "prog")
    q = q
      .neq("verification_status", "disputed")
      .order("bosses_defeated", { ascending: false })
      .order("created_at", { ascending: true })
      .limit(1000);
  else {
    if (v == "hall") q = q.eq("status", "completed").neq("verification_status", "disputed");
    q = q.order("created_at", { ascending: false }).range(p * PAR, p * PAR + PAR);
  }
  let { data, error } = await q;
  if (v != vue || p != page) return;
  if (error) {
    z.textContent = dire("Classement indisponible pour le moment.", "Leaderboard unavailable right now.");
    return;
  }
  let suite;
  if (v == "prog") {
    const vus = new Set();
    data = data.filter((x) => !vus.has(x.user_id) && vus.add(x.user_id));
    suite = data.length > (p + 1) * PAR;
    data = data.slice(p * PAR, (p + 1) * PAR);
  } else {
    suite = data.length > PAR;
    data = data.slice(0, PAR);
  }
  const noms = {};
  if (data.length) {
    const r = await sb
      .from("profiles")
      .select("id,username")
      .in("id", [...new Set(data.map((x) => x.user_id))]);
    (r.data || []).forEach((x) => (noms[x.id] = x.username));
  }
  if (v != vue || p != page) return;
  z.textContent = data.length
    ? ""
    : dire("Aucune run publiée pour ce jeu.", "No published run for this game.");
  data.forEach((x, i) => {
    const l = el("div", null, "row");
    if (v == "prog") l.appendChild(el("b", p * PAR + i + 1 + "."));
    const n = spriteId(x.pokemon);
    if (n) {
      const im = el("img", null, "mini");
      im.alt = "";
      im.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${n}.png`;
      l.appendChild(im);
    }
    const t = el("div");
    t.appendChild(el("b", noms[x.user_id] || "?"));
    t.appendChild(pastille(x.user_id));
    t.appendChild(badgeBingo(x.user_id));
    t.appendChild(el("br"));
    t.appendChild(
      el(
        "small",
        [
          n ? (document.documentElement.lang == "en" ? nomEN(x.pokemon) : x.pokemon) : "",
          new Date(x.created_at).toLocaleDateString(dire("fr-FR", "en-US")),
          x.verification_status == "verified" ? dire("✔ vérifiée", "✔ verified") : "",
        ]
          .filter(Boolean)
          .join(" · "),
      ),
    );
    l.appendChild(t);
    if (/^https?:\/\//i.test(x.proof_url || "")) {
      const a = el("a", dire("▶ Vidéo", "▶ Video"));
      a.href = x.proof_url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      l.appendChild(a);
    }
    l.appendChild(
      el(
        "span",
        x.status == "completed"
          ? dire("🏆 Terminé", "🏆 Completed")
          : `${+x.bosses_defeated || 0} / ${B.length}${x.last_boss ? " · " + x.last_boss : ""}`,
      ),
    );
    cliquable(l, x, () => noms[x.user_id]);
    z.appendChild(l);
  });
  $("#lbprev").disabled = !p;
  $("#lbnext").disabled = !suite;
}
$("#lbtabs").onclick = (e) => {
  const v = e.target.dataset.v;
  if (v) {
    vue = v;
    page = 0;
    classement();
  }
};
$("#lbprev").onclick = () => {
  page--;
  classement();
};
$("#lbnext").onclick = () => {
  page++;
  classement();
};
window.addEventListener &&
  window.addEventListener("hashchange", () => {
    if (location.hash == "#compte") classement();
  });
if (location.hash == "#compte") classement();
/* fenêtres : récap d'une run publiée et compte */
const fen = (id) => {
  const d = document.createElement("dialog");
  d.id = id;
  const x = document.createElement("button");
  x.type = "button";
  x.className = "fermer";
  x.textContent = "✕";
  x.setAttribute("aria-label", dire("Fermer", "Close"));
  const c = document.createElement("div");
  d.append(x, c);
  document.body.appendChild(d);
  x.onclick = () => fermer(d);
  d.addEventListener("click", (e) => {
    if (e.target == d) fermer(d);
  });
  return d;
};
function ouvrirFen(d) {
  if (d.open || d.hasAttribute("open")) return;
  d.showModal ? d.showModal() : d.setAttribute("open", "");
}
function fermer(d) {
  d.close ? d.close() : d.removeAttribute("open");
}
const recap = fen("recap"),
  compteFen = fen("fcompte");
compteFen.lastChild.append($("#cauth"), $("#cuser"), $("#cmsg"));
function voirRun(x, pseudo) {
  const z = recap.lastChild,
    d = x.details && typeof x.details == "object" ? x.details : {},
    total = nbBoss(x.game),
    n = Math.max(0, Math.floor(+x.bosses_defeated) || 0),
    en = document.documentElement.lang == "en";
  const s = (v) => String(v ?? "").slice(0, 500),
    add = (p, t, txt, cl) => {
      const e = el(t, txt, cl);
      p.appendChild(e);
      return e;
    };
  z.textContent = "";
  const tete = add(z, "div", null, "ftop"),
    k = spriteId(x.pokemon);
  if (k) {
    const im = add(tete, "img");
    im.alt = "";
    im.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${k}.png`;
  }
  const t = add(tete, "div");
  add(t, "div", k ? (en ? nomEN(x.pokemon) : x.pokemon) : "Run", "name");
  add(
    t,
    "small",
    [pseudo, s(nomJeuDB(x.game)), new Date(x.created_at).toLocaleDateString(dire("fr-FR", "en-US"))]
      .filter(Boolean)
      .join(" · "),
  );
  t.appendChild(pastille(x.user_id));
  const sc = add(tete, "div", null, "score");
  add(sc, "strong", x.status == "completed" ? "🏆" : `${n} / ${total || "?"}`);
  add(sc, "small", x.status == "completed" ? dire("Terminé", "Completed") : "boss");
  if (total) {
    add(add(z, "div", null, "bar"), "span").style.width = Math.min(100, (n / total) * 100) + "%";
  }
  const grille = add(z, "div", null, "fgrid"),
    side = add(grille, "div", null, "side"),
    main = add(grille, "div", null, "fmain"),
    bloc = (parent, titre, html) => {
      if (!html) return;
      const b = add(parent, "div", null, "info");
      add(b, "small", titre);
      add(b, "div").innerHTML = html;
    };
  const profil = `<dl>${[
    [dire("Niveau", "Level"), d.niv],
    ["BST", d.bst],
    [dire("Talent", "Ability"), d.talent],
    ["Nature", d.nat && natTxt(s(d.nat))],
    ["Seed", d.seed],
  ]
    .map(([k, v]) => `<dt>${k}</dt><dd>${v ? esc(s(v)) : "–"}</dd>`)
    .join("")}</dl>`;
  bloc(side, dire("Profil", "Profile"), profil);
  const cs = [d.c1, d.c2, d.c3, d.c4];
  if (cs.some(Boolean)) {
    const mv = cs
      .map((c, n) => {
        const i = typeAtk(c),
          lab = `data-cap="${dire("Capacité", "Move")} ${n + 1}"`,
          st = i ? ` style="background:${COL[i - 1]};color:${clair(i)}"` : "";
        return `<span class="move" ${lab}${st}>${i ? icone(i) : ""}${c ? esc(s(c)) : "–"}</span>`;
      })
      .join("");
    bloc(side, dire("Capacités", "Moves"), `<div class="moves col">${mv}</div>`);
  }
  const gr = add(main, "div", null, "infos");
  bloc(gr, dire("Dernier boss battu", "Last boss beaten"), x.last_boss ? esc(s(x.last_boss)) : "");
  bloc(gr, dire("Lieu de la défaite", "Where it fell"), d.lieu ? esc(s(d.lieu)) : "");
  bloc(gr, dire("Dresseur", "Trainer"), d.dres ? esc(s(d.dres)) : "");
  bloc(
    gr,
    dire("Battu par", "Beaten by"),
    d.adv ? `${img(s(d.adv), "mini")} ${esc(s(d.adv))}` : "",
  );
  const pr = propre({ stats: d.stats, iv: d.iv });
  if (pr.stats || pr.iv) {
    const b = add(main, "div", null, "info recstats");
    add(b, "small", pr.stats && pr.iv ? "Stats & IV" : pr.stats ? "Stats" : "IV");
    add(b, "div").innerHTML = ficheStats(pr);
  }
  if (d.note) add(z, "p", s(d.note));
  if (/^https?:\/\//i.test(x.proof_url || "")) {
    const a = add(add(z, "p"), "a", dire("▶ Voir la vidéo", "▶ Watch video"));
    a.href = x.proof_url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  if (!x.details)
    add(
      z,
      "p",
      dire(
        "Détails non disponibles : le joueur doit mettre à jour sa publication.",
        "No details yet: the player needs to update the publication.",
      ),
    );
  if (x.user_id != monId && x.id) signaler(x);
  ouvrirFen(recap);
}
function cliquable(l, x, pseudo) {
  l.classList.add("clic");
  l.tabIndex = 0;
  const o = (e) => {
    if (!e.target.closest("button,a")) voirRun(x, pseudo());
  };
  l.addEventListener("click", o);
  l.addEventListener("keydown", (e) => {
    if (e.key == "Enter") o(e);
  });
}
/* connexion en haut à droite */
const bc = document.createElement("button");
bc.type = "button";
bc.id = "bcompte";
bc.textContent = dire("Connexion / Inscription", "Sign in / Sign up");
$("#lang").after(bc);
bc.onclick = () => {
  if (utilisateurCourant) {
    if (location.hash == "#profil") profilPage();
    else location.hash = "#profil";
    return;
  }
  ouvrirFen(compteFen);
  charger();
};
try {
  if (Object.keys(localStorage).some((k) => k.startsWith("sb-"))) charger();
} catch (e) {}
/* soleil et lune */
const th2 = document.createElement("div");
th2.id = "themes";
for (const [v, ic, fr, en] of [
  ["light", "☀️", "Thème clair", "Light theme"],
  ["dark", "🌙", "Thème sombre", "Dark theme"],
]) {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.t = v;
  b.textContent = ic;
  b.title = dire(fr, en);
  b.setAttribute("aria-label", b.title);
  th2.appendChild(b);
}
$("#theme").before(th2);
const marque = () =>
  th2.querySelectorAll("button").forEach((b) => {
    const on = b.dataset.t == document.documentElement.dataset.theme;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
  });
th2.onclick = (e) => {
  const b = e.target.closest("button");
  if (b && b.dataset.t != document.documentElement.dataset.theme) {
    $("#theme").click();
    marque();
  }
};
setTimeout(marque);
marque();
/* profil facultatif : rangé dans le compte privé, jamais dans la table publique */
const PAYS =
  "FR,BE,CH,CA,LU,MC,DE,ES,IT,PT,NL,GB,IE,US,MX,BR,AR,CL,CO,PE,MA,DZ,TN,SN,CI,CM,CD,MG,MU,HT,GP,MQ,GF,RE,NC,PF,AT,DK,SE,NO,FI,IS,PL,CZ,SK,HU,RO,BG,GR,HR,SI,RS,UA,RU,TR,LB,IL,AE,SA,EG,ZA,NG,IN,PK,CN,JP,KR,TW,HK,VN,TH,PH,ID,MY,SG,AU,NZ".split(
    ",",
  );
{
  let noms;
  try {
    noms = new Intl.DisplayNames([document.documentElement.lang], { type: "region" });
  } catch (e) {}
  $("#cpays").innerHTML =
    `<option value="">${dire("Non précisé", "Not specified")}</option>` +
    PAYS.map((c) => [c, noms ? noms.of(c) : c])
      .sort((a, b) => a[1].localeCompare(b[1]))
      .map(([c, n]) => `<option value="${c}">${esc(n)}</option>`)
      .join("");
}
function remplirProfil(u) {
  const m = u.user_metadata || {};
  if (AVATARS.includes(m.avatar))
    try {
      localStorage.setItem("kaizo-avatar", m.avatar);
    } catch (e) {}
  $("#cage").value = m.age || "";
  $("#csexe").value = m.sex || "";
  $("#cpays").value = m.country || "";
}
$("#cprofil").onsubmit = async (e) => {
  e.preventDefault();
  const a = $("#cage").value;
  if (a !== "" && !(Number.isInteger(+a) && +a >= 13 && +a <= 120)) {
    info("Âge entre 13 et 120 ans, ou vide.", "Age between 13 and 120, or empty.");
    return;
  }
  try {
    const { error } = await sb.auth.updateUser({
      data: { age: a === "" ? null : +a, sex: $("#csexe").value || null, country: $("#cpays").value || null },
    });
    if (error) erreur(error);
    else {
      info("Profil enregistré.", "Profile saved.");
      if (location.hash == "#profil" && typeof profilPage == "function") profilPage();
    }
  } catch (x) {
    erreur(x);
  }
};
/* mes publications : onglet dans le compte */
const og = el("p", null, "onglets");
const choisir = (v) => {
  compteFen.classList.toggle("vruns", v == "runs");
  compteFen.classList.toggle("vcarte", v == "carte");
  if (v == "carte") carte_dresseur();
  compteFen.classList.toggle("vbadges", v == "badges");
  if (v == "badges") vueBadges();
  compteFen.classList.toggle("vshiny", v == "shiny");
  if (v == "shiny") vueShiny();
  og.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.v == v));
};
for (const [v, fr, en] of [
  ["profil", "Profil", "Profile"],
  ["badges", "Badges", "Badges"],
  ["shiny", "Mes shiny", "My shinies"],
  ["carte", "Carte de dresseur", "Trainer card"],
]) {
  const b = bouton(dire(fr, en), () => choisir(v));
  b.dataset.v = v;
  og.appendChild(b);
}
compteFen.lastChild.prepend(og);
compteFen.lastChild.appendChild($("#cpubs"));
choisir("profil");
/* mes runs : 15 meilleures, fiche en fenêtre */
const fermerFiches = () => document.querySelectorAll("#list details[open]").forEach((d) => (d.open = false));
$("#list").addEventListener(
  "toggle",
  (e) => {
    const d = e.target;
    if (!d.open) return;
    document.querySelectorAll("#list details[open]").forEach((o) => {
      if (o != d) o.open = false;
    });
    const f = d.querySelector(".fiche");
    if (f && !f.querySelector(".fermer")) {
      const x = bouton("✕", () => (d.open = false));
      x.className = "fermer";
      x.setAttribute("aria-label", dire("Fermer", "Close"));
      f.prepend(x);
    }
  },
  true,
);
$("#list").addEventListener("click", (e) => {
  if (e.target.matches("details.item[open]")) e.target.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape") fermerFiches();
});
window.addEventListener("hashchange", fermerFiches);
/* administration */
let vAdm = "unverified";
async function admin() {
  const z = $("#alist");
  if (!sb) return;
  document.querySelectorAll("#atabs button").forEach((b) => b.classList.toggle("on", b.dataset.v == vAdm));
  const am = estAdmin(),
    res = ["msg", "rep", "pseudo"];
  res.forEach((v) => $(`#atabs [data-v=${v}]`).classList.toggle("hide", !am));
  if (res.includes(vAdm) && !am) vAdm = "unverified";
  $("#alist").classList.toggle("pgrille", !res.includes(vAdm));
  if (vAdm == "bg") return bingoAdmin();
  if (vAdm == "msg") return messagesAdmin();
  if (vAdm == "rep") return signalements();
  if (vAdm == "pseudo") return pseudos();
  const { data, error } = await sb
    .from("runs")
    .select("*")
    .eq("verification_status", vAdm)
    .order("created_at", { ascending: false })
    .limit(60);
  if (error) {
    z.textContent = error.message;
    return;
  }
  const noms = {};
  if (data.length) {
    const r = await sb
      .from("profiles")
      .select("id,username")
      .in("id", [...new Set(data.map((x) => x.user_id))]);
    (r.data || []).forEach((x) => (noms[x.id] = x.username));
  }
  z.textContent = data.length ? "" : dire("Rien à afficher.", "Nothing to show.");
  for (const x of data) {
    const c = carte(x, () => noms[x.user_id]);
    c.prepend(pastille(x.user_id));
    c.prepend(el("small", (noms[x.user_id] || "?") + " · " + nomJeuDB(x.game)));
    if (/^https?:\/\//i.test(x.proof_url || "")) {
      const a = el("a", dire("▶ Vidéo", "▶ Video"));
      a.href = x.proof_url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      c.appendChild(a);
    } else c.appendChild(el("small", dire("Aucune vidéo", "No video")));
    const juger = (s) => async (b) => {
      b.disabled = true;
      const { error } = await sb.rpc("review_run_verification", { p_run_id: x.id, p_status: s });
      if (error) {
        b.disabled = false;
        return refus(error);
      }
      admin();
    };
    for (const [s, fr, en] of [
      ["verified", "Valider", "Verify"],
      ["disputed", "Contester", "Dispute"],
      ["unverified", "Remettre en attente", "Reset"],
    ])
      if (s != vAdm) c.appendChild(bouton(dire(fr, en), juger(s)));
    z.appendChild(c);
  }
}
$("#atabs").onclick = (e) => {
  const v = e.target.dataset.v;
  if (v) {
    vAdm = v;
    admin();
  }
};
window.addEventListener("hashchange", () => {
  if (location.hash == "#admin") admin();
});
/* carte de dresseur : victoires enregistrées sur cet appareil */
const HOMMES =
    "lucas,ethan,brendan,hilbert,nate,calem,elio,youngster,acetrainer,hiker,fisherman,swimmer,blackbelt,scientist,veteran,bugcatcher,sailor,schoolkid,camper,pokemonranger,birdkeeper,ruinmaniac,ninjaboy,pokemonbreeder,gentleman,psychic,richboy,cyclist,policeman,guitarist".split(
      ",",
    ),
  FEMMES =
    "dawn,lyra,may,hilda,rosa,serena,selene,lass,acetrainerf,beauty,picnicker,hexmaniac,pokemonrangerf,schoolkidf,swimmerf,psychicf,scientistf,lady,parasollady,cyclistf,pokemonbreederf,idol,nurse,battlegirl".split(
      ",",
    ),
  AVATARS = HOMMES.concat(FEMMES);
const avatar = () => {
  try {
    const a = localStorage.getItem("kaizo-avatar");
    return AVATARS.includes(a) ? a : AVATARS[0];
  } catch (e) {
    return AVATARS[0];
  }
};
const imgd = (src, cl, alt) => {
  const i = el("img", null, cl);
  i.alt = alt || "";
  i.onerror = () => i.remove();
  i.src = src;
  return i;
};
function carte_dresseur() {
  let z = $("#ccarte");
  if (!z) {
    z = el("div");
    z.id = "ccarte";
    compteFen.lastChild.appendChild(z);
  }
  z.textContent = "";
  const bilan = ORDRE.map((k) => {
    let l = [];
    try {
      const v = JSON.parse(localStorage.getItem("kaizo-" + k));
      if (Array.isArray(v)) l = v;
    } catch (e) {}
    const t = G[k].b.split(",").length;
    return {
      k,
      v: l.filter((r) => r && +r.n >= t),
      best: Math.min(t, Math.max(0, ...l.map((r) => +(r && r.n) || 0))),
      t,
    };
  });
  const total = bilan.reduce((a, x) => a + x.v.length, 0),
    c = el("div", null, "dcarte");
  z.appendChild(c);
  const tete = el("div", null, "dtete");
  tete.appendChild(
    imgd(
      maPhoto || SD + avatar() + ".png",
      "davatar" + (maPhoto ? " photo" : ""),
      dire("Mon dresseur", "My trainer"),
    ),
  );
  const t = el("div");
  const p = $("#cpseudo").textContent;
  t.appendChild(el("small", dire("CARTE DE DRESSEUR", "TRAINER CARD")));
  t.appendChild(el("div", p && p != "…" && p != "?" ? p : dire("Dresseur", "Trainer"), "name"));
  t.appendChild(pastille(monId));
  if (monId && sb) t.appendChild(badgeBingo(monId));
  t.appendChild(
    el(
      "p",
      `🏆 ${total} ${dire("victoire(s) Kaizo", "Kaizo win(s)")} · ${bilan.filter((x) => x.v.length).length} / ${ORDRE.length} ${dire("jeux terminés", "games cleared")}`,
    ),
  );
  tete.appendChild(t);
  c.appendChild(tete);
  balls(c, bilan.filter((x) => x.v.length).length);
  vitrine(c);
  for (const x of bilan) {
    const l = el("div", null, "djeu" + (x.v.length ? " gagne" : ""));
    l.appendChild(el("b", G[x.k].nom));
    const e = el("div", null, "dequipe");
    for (const r of x.v.slice(-6)) {
      const n = spriteId(r.p);
      if (n)
        e.appendChild(
          imgd(
            `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${n}.png`,
            "",
            String(r.p),
          ),
        );
    }
    l.appendChild(e);
    l.appendChild(el("span", x.v.length ? `🏆 × ${x.v.length}` : `${x.best} / ${x.t}`));
    c.appendChild(l);
  }
  outilsPhoto(z);
  z.appendChild(el("h3", dire("Choisir mon dresseur", "Choose my trainer")));
  for (const [titre, liste] of [
    [dire("Homme", "Male"), HOMMES],
    [dire("Femme", "Female"), FEMMES],
  ]) {
    z.appendChild(el("h4", titre));
    const g = el("div", null, "davatars");
    z.appendChild(g);
    for (const a of liste) {
      const b = el("button", null, a == avatar() ? "on" : "");
      b.type = "button";
      b.setAttribute("aria-label", a);
      const i = imgd(SD + a + ".png", "", a);
      i.onerror = () => b.remove();
      b.appendChild(i);
      b.onclick = () => {
        try {
          localStorage.setItem("kaizo-avatar", a);
        } catch (e) {}
        if (sb)
          sb.auth.getSession().then(({ data }) => {
            if (data.session) sb.auth.updateUser({ data: { avatar: a } });
          });
        maPhoto = "";
        carte_dresseur();
        if (sb)
          sb.auth.getSession().then(({ data }) => {
            if (data.session) envoyerCarte({ avatar: a, photo: null });
          });
      };
      g.appendChild(b);
    }
  }
}
/* badges : créateur, admin, modérateur, membre, invité */
var ROLES = {
    owner: ["👑", "Créateur", "Creator"],
    admin: ["🛡️", "Admin", "Admin"],
    moderator: ["🔨", "Modérateur", "Moderator"],
    member: ["⭐", "Membre", "Member"],
    guest: ["👤", "Invité", "Guest"],
  },
  cacheR = {},
  attente = {},
  minuteurR,
  monId = null;
function peindre(s, role) {
  const k = Object.hasOwn(ROLES, role) ? role : "member",
    r = ROLES[k];
  s.className = "badge b-" + k;
  s.textContent = r[0] + " " + dire(r[1], r[2]);
  s.hidden = false;
}
function pastille(uid) {
  const s = document.createElement("span");
  s.hidden = true;
  if (!uid) {
    peindre(s, "guest");
    return s;
  }
  if (cacheR[uid]) {
    peindre(s, cacheR[uid]);
    return s;
  }
  (attente[uid] = attente[uid] || []).push(s);
  clearTimeout(minuteurR);
  minuteurR = setTimeout(chargerRoles, 60);
  return s;
}
async function chargerRoles() {
  const ids = Object.keys(attente).slice(0, 100);
  if (!ids.length || !sb) return;
  const lot = {};
  ids.forEach((i) => {
    lot[i] = attente[i];
    delete attente[i];
  });
  const { data, error } = await sb.rpc("get_public_roles", { p_ids: ids });
  if (error || !Array.isArray(data)) return;
  for (const x of data) {
    cacheR[x.uid] = x.role;
    (lot[x.uid] || []).forEach((s) => peindre(s, x.role));
  }
  if (Object.keys(attente).length) chargerRoles();
}
function monBadge(user) {
  monId = user ? user.id : null;
  const h = $("#mbadge");
  if (!h) return;
  h.textContent = "";
  h.appendChild(pastille(monId));
  const c = $("#cbadge");
  if (c) {
    c.textContent = "";
    if (monId) c.appendChild(pastille(monId));
  }
}
async function equipe(uid) {
  const { data, error } = await sb.rpc("get_public_roles", { p_ids: [uid] });
  if (!error && Array.isArray(data) && data[0]) {
    cacheR[uid] = data[0].role;
    return ["owner", "admin", "moderator"].includes(data[0].role);
  }
  const r = await sb.rpc("is_site_admin");
  return r.data === true;
}
{
  const h = el("span");
  h.id = "mbadge";
  $("#bcompte").before(h);
  h.appendChild(pastille(null));
  const c = el("dd");
  c.id = "cbadge";
  const t = el("dt", dire("Rang", "Rank"));
  $("#cuser dl").append(t, c);
}
/* compte à gauche, choix du jeu et langue à droite */
{
  const b = $("#bcompte"),
    l = el("span", b.textContent);
  l.id = "blabel";
  b.textContent = "";
  b.append(l, $("#mbadge"));
  $("header").insertBefore(b, $("header h1").parentNode);
}
/* membres, photos de profil, panneau admin */
var maPhoto = "",
  pageM = 0;
const PHOTO = /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/,
  NB = 24;
$("header").insertBefore($("#ladmin"), $("#bcompte").nextSibling);
function portraitMembre(nom, c) {
  if (c && PHOTO.test(c.photo || "")) return imgd(c.photo, "mphoto");
  if (c && AVATARS.includes(c.avatar)) return imgd(SD + c.avatar + ".png", "mphoto sprite");
  return el(
    "span",
    String(nom || "?")
      .charAt(0)
      .toUpperCase(),
    "mphoto",
  );
}
async function cartesDe(ids) {
  const m = {};
  if (!ids.length) return m;
  const { data } = await sb.from("member_cards").select("*").in("user_id", ids);
  (data || []).forEach((x) => (m[x.user_id] = x));
  return m;
}
async function membres() {
  const z = $("#mliste");
  z.textContent = dire("Chargement…", "Loading…");
  if (!(await charger())) {
    z.textContent = dire("Liste indisponible pour le moment.", "List unavailable right now.");
    return;
  }
  if (!(await sb.auth.getSession()).data.session) {
    z.textContent = dire("Connecte-toi pour voir les membres.", "Sign in to see members.");
    return;
  }
  const q = $("#mq")
    .value.trim()
    .replace(/[%_\\]/g, "\\$&");
  let r = sb
    .from("profiles")
    .select("id,username,created_at")
    .order("created_at", { ascending: true })
    .range(pageM * NB, pageM * NB + NB);
  if (q) r = r.ilike("username", "%" + q + "%");
  const { data, error } = await r;
  if (error) {
    z.textContent = dire("Liste indisponible pour le moment.", "List unavailable right now.");
    return;
  }
  const l = data.slice(0, NB),
    c = await cartesDe(l.map((x) => x.id));
  z.textContent = l.length ? "" : dire("Aucun membre trouvé.", "No member found.");
  for (const x of l) {
    const b = el("button", null, "membre");
    b.type = "button";
    b.appendChild(portraitMembre(x.username, c[x.id]));
    b.appendChild(el("b", x.username));
    b.appendChild(pastille(x.id));
    b.appendChild(
      el(
        "small",
        dire("Inscrit le ", "Joined ") + new Date(x.created_at).toLocaleDateString(dire("fr-FR", "en-US")),
      ),
    );
    b.onclick = () => fiche_membre(x, c[x.id]);
    z.appendChild(b);
  }
  $("#mprev").disabled = !pageM;
  $("#mnext").disabled = data.length <= NB;
}
async function fiche_membre(x, c) {
  const d = $("#fmembre") || fen("fmembre"),
    z = d.lastChild;
  z.textContent = "";
  const t = el("div", null, "dtete");
  t.appendChild(portraitMembre(x.username, c));
  const n = el("div");
  n.appendChild(el("div", x.username, "name"));
  n.appendChild(pastille(x.id));
  t.appendChild(n);
  z.appendChild(t);
  const { data: moi } = await sb.auth.getSession();
  if (moi.session && c && c.photo && (await equipe(moi.session.user.id)) && moi.session.user.id != x.id)
    z.appendChild(
      bouton(dire("Retirer sa photo (modération)", "Remove photo (moderation)"), async (b) => {
        const { data, error } = await sb.from("member_cards").delete().eq("user_id", x.id).select("user_id");
        if (error || !data.length) return refus(error || {});
        b.remove();
        membres();
        fermer(d);
      }),
    );
  const liste = el("div", null, "pgrille");
  z.appendChild(el("h3", dire("Runs partagées", "Shared runs")));
  z.appendChild(liste);
  liste.textContent = dire("Chargement…", "Loading…");
  ouvrirFen(d);
  const { data, error } = await sb
    .from("runs")
    .select("*")
    .eq("user_id", x.id)
    .order("bosses_defeated", { ascending: false })
    .limit(40);
  liste.textContent = error
    ? dire("Runs indisponibles.", "Runs unavailable.")
    : data.length
      ? ""
      : dire("Aucune run partagée.", "No shared run.");
  for (const r of data || []) {
    const k = carte(r, () => x.username);
    k.prepend(el("small", nomJeuDB(r.game)));
    liste.appendChild(k);
  }
}
/* photo : recadrée et réencodée sur l'appareil, sans les métadonnées d'origine */
async function envoyerCarte(champs) {
  if (!(await charger())) return false;
  const { data } = await sb.auth.getSession();
  if (!data.session) {
    info("Connecte-toi d’abord.", "Sign in first.");
    return false;
  }
  const { error } = await sb.from("member_cards").upsert({ user_id: data.session.user.id, ...champs });
  if (error) {
    refus(error);
    return false;
  }
  return true;
}
function choisirPhoto(f) {
  if (!f) return;
  if (!/^image\/(png|jpeg|webp|gif)$/.test(f.type) || f.size > 8e6)
    return avis("Image PNG, JPEG, WebP ou GIF de moins de 8 Mo.", "PNG, JPEG, WebP or GIF image under 8 MB.");
  const u = URL.createObjectURL(f),
    i = new Image();
  i.onerror = () => avis("Image illisible.", "Unreadable image.");
  i.onload = async () => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d"),
      m = Math.min(i.width, i.height);
    g.fillStyle = "#fff";
    g.fillRect(0, 0, 128, 128);
    g.drawImage(i, (i.width - m) / 2, (i.height - m) / 2, m, m, 0, 0, 128, 128);
    URL.revokeObjectURL(u);
    const p = c.toDataURL("image/jpeg", 0.82);
    if (await envoyerCarte({ photo: p })) {
      maPhoto = p;
      carte_dresseur();
      avis("Photo enregistrée.", "Photo saved.");
    }
  };
  i.src = u;
}
function outilsPhoto(z) {
  z.appendChild(el("h3", dire("Ma photo de profil", "My profile picture")));
  z.appendChild(
    el(
      "small",
      dire(
        "Elle est visible par tous. Choisis un fichier pour l’ajouter ou la changer ; cliquer sur un dresseur la remplace.",
        "Everyone can see it. Pick a file to add or change it; clicking a trainer replaces it.",
      ),
    ),
  );
  const i = el("input");
  i.type = "file";
  i.id = "mfichier";
  i.accept = "image/png,image/jpeg,image/webp,image/gif";
  i.setAttribute("aria-label", dire("Choisir une photo", "Choose a picture"));
  i.onchange = () => choisirPhoto(i.files[0]);
  z.appendChild(i);
  if (maPhoto)
    z.appendChild(
      bouton(dire("Revenir à mon sprite", "Go back to my sprite"), async () => {
        if (await envoyerCarte({ photo: null })) {
          maPhoto = "";
          carte_dresseur();
        }
      }),
    );
}
async function chargerPhoto(uid) {
  const c = (await cartesDe([uid]))[uid];
  maPhoto = c && PHOTO.test(c.photo || "") ? c.photo : "";
}
$("#mq").oninput = () => {
  pageM = 0;
  clearTimeout(membres.t);
  membres.t = setTimeout(membres, 300);
};
$("#mprev").onclick = () => {
  pageM--;
  membres();
};
$("#mnext").onclick = () => {
  pageM++;
  membres();
};
window.addEventListener &&
  window.addEventListener("hashchange", () => {
    if (location.hash == "#membres") membres();
  });
if (location.hash == "#membres") membres();
/* confidentialité */
{
  const en = document.documentElement.lang == "en",
    k = en ? 1 : 0;
  const T = [[["Sans compte","Without an account"],["Tes runs, réglages et sauvegardes restent dans ton navigateur. Ils ne sont pas envoyés au site.","Your runs, settings and backups stay in your browser. They are not sent to the site."]],
[["Avec un compte","With an account"],["Adresse email et mot de passe (géré et chiffré par Supabase), pseudo et date d’inscription.","Email address and password (handled and hashed by Supabase), nickname and join date."],["Facultatif : âge, sexe et pays. Les autres joueurs ne les voient pas, l’administrateur de la base peut y accéder.","Optional: age, gender and country. Other players cannot see them; the database administrator can."],["Bingo : les runs envoyées par l’application, le Pokémon, les boss battus et leur date, pour le classement et les badges. Aucune capture d’écran n’est demandée.","Bingo: runs sent by the app, the Pokémon, beaten bosses and their date, for the leaderboard and badges. No screenshot is requested."]],
[["Ce qui est public","What is public"],["Pseudo et badge. La liste des membres, leur date d’inscription et leur photo ne sont montrées qu’aux membres connectés.","Nickname and badge. The member list, join dates and pictures are shown to signed-in members only."],["Les runs que tu choisis de publier, avec leurs détails, ton récit et ton lien vidéo.","The runs you choose to publish, with their details, your story and video link."]],
[["Pourquoi","Why"],["Faire fonctionner les comptes, le classement et la modération. Pas de publicité, pas de revente de données.","To run accounts, the leaderboard and moderation. No advertising, no selling of data."]],
[["Services utilisés","Services used"],["Supabase (comptes et base de données, région Paris) et GitHub Pages (hébergement).","Supabase (accounts and database, Paris region) and GitHub Pages (hosting)."],["Images, police et bibliothèque viennent de GitHub, Pokémon Showdown, Google Fonts, jsDelivr et wsrv.nl, qui reçoivent ton adresse IP.","Images, font and library come from GitHub, Pokémon Showdown, Google Fonts, jsDelivr and wsrv.nl, which receive your IP address."],["Le navigateur garde ta session de connexion. Aucun cookie publicitaire n’est posé par le site.","Your browser keeps your sign-in session. The site sets no advertising cookies."]],
[["Durée et droits","Retention and rights"],["Les données du compte sont conservées jusqu’à sa suppression.","Account data is kept until the account is deleted."],["Tu peux supprimer ton compte depuis « Mon compte », demander à consulter ou corriger tes données, et saisir la CNIL.","You can delete your account from My account, ask to access or correct your data, and complain to the CNIL (French data authority)."],["Comptes réservés aux 15 ans et plus, ou avec l’accord d’un parent.","Accounts are for people aged 15 or over, or with a parent’s consent."]],
[["Contact","Contact"],["Écris à l’équipe depuis l’onglet "+'<a href="#contact">Contact</a>'+" (compte requis). Le sujet et le message sont lus par les administrateurs, qui répondent sur le site.","Write to the team from the "+'<a href="#contact">Contact</a>'+" tab (account required). Administrators read your subject and message and reply on the site."],["Une copie est envoyée par email au responsable via le service Resend. Les messages traités peuvent être supprimés à tout moment par les administrateurs.","A copy is emailed to the site owner through Resend. Administrators may delete handled messages at any time."]]];
  $("#conftexte").innerHTML = T.map(
    ([t, ...l]) =>
      `<div class="box"><h3>${t[k]}</h3><ul>${l.map((x) => `<li>${x[k]}</li>`).join("")}</ul></div>`,
  ).join("");
  const lien = el("a", dire("Confidentialité", "Privacy"));
  lien.href = "#confid";
  lien.id = "lconf";
  document.querySelector("footer").appendChild(lien);
  const note = el("small", null, "wide"),
    l2 = el("a", dire("Lire la politique de confidentialité", "Read the privacy policy"));
  l2.href = "#confid";
  l2.onclick = () => fermer(compteFen);
  note.appendChild(l2);
  $("#cform").appendChild(note);
}
/* paliers de Poké Balls selon le nombre de jeux terminés */
const BALLS = [
  [1, "poke-ball", "Poké Ball", "Poké Ball"],
  [3, "great-ball", "Super Ball", "Great Ball"],
  [5, "ultra-ball", "Hyper Ball", "Ultra Ball"],
  [8, "cherish-ball", "Mémoire Ball", "Cherish Ball"],
  [11, "master-ball", "Master Ball", "Master Ball"],
];
function balls(c, finis) {
  const d = el("div", null, "dballs");
  for (const [n, f, fr, en] of BALLS) {
    const b = el("div", null, finis >= n ? "on" : "");
    b.appendChild(
      imgd(
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${f}.png`,
        "",
        dire(fr, en),
      ),
    );
    b.appendChild(el("b", dire(fr, en)));
    b.appendChild(el("small", n + " " + dire(n > 1 ? "jeux" : "jeu", n > 1 ? "games" : "game")));
    d.appendChild(b);
  }
  c.appendChild(d);
  const s = BALLS.find((x) => finis < x[0]);
  c.appendChild(
    el(
      "small",
      s
        ? dire(
            `Encore ${s[0] - finis} jeu(x) à terminer pour la ${s[2]}.`,
            `${s[0] - finis} more game(s) to clear for the ${s[3]}.`,
          )
        : dire("Tous les jeux sont terminés !", "Every game is cleared!"),
    ),
  );
}
/* contact : formulaire des membres et boîte de réception des admins */
const estAdmin = () => ["owner", "admin"].includes(cacheR[monId]);
const quand = (d) => new Date(d).toLocaleDateString(dire("fr-FR", "en-US"));
function bulle(z, titre, texte, cl) {
  const d = el("div", null, "info " + (cl || ""));
  d.appendChild(el("small", titre));
  d.appendChild(el("div", texte, "texte"));
  z.appendChild(d);
}
async function contact() {
  const z = $("#kliste");
  if (!(await charger())) {
    $("#kmsg").textContent = dire("Contact indisponible pour le moment.", "Contact unavailable right now.");
    return;
  }
  const { data: s } = await sb.auth.getSession(),
    co = !!s.session;
  $("#kform").classList.toggle("hide", !co);
  $("#kanon").classList.toggle("hide", co);
  z.textContent = "";
  if (!co) return;
  const { data, error } = await sb
    .from("contact_messages")
    .select("*")
    .eq("user_id", s.session.user.id)
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) {
    z.textContent = dire("Tes messages ne sont pas disponibles.", "Your messages are unavailable.");
    return;
  }
  for (const m of data) {
    const b = el("div", null, "box");
    b.appendChild(el("b", m.subject));
    bulle(b, dire("Toi, le ", "You, ") + quand(m.created_at), m.message);
    if (m.reply) bulle(b, dire("Réponse de l’équipe", "Reply from the team"), m.reply, "reponse");
    else b.appendChild(el("small", dire("En attente de réponse.", "Awaiting a reply.")));
    z.appendChild(b);
  }
}
$("#kform").onsubmit = async (e) => {
  e.preventDefault();
  const sujet = $("#ksujet").value.trim(),
    texte = $("#ktexte").value.trim(),
    info2 = $("#kmsg");
  if (sujet.length < 3 || texte.length < 5) {
    info2.textContent = dire(
      "Sujet de 3 caractères et message de 5 caractères au minimum.",
      "Subject needs 3 characters and message 5.",
    );
    return;
  }
  const b = $("#kenvoi");
  b.disabled = true;
  const { error } = await sb.from("contact_messages").insert({ subject: sujet, message: texte });
  b.disabled = false;
  if (error) {
    info2.textContent = /limite/i.test(error.message)
      ? dire("Tu as atteint 3 messages en 24 heures.", "You reached 3 messages in 24 hours.")
      : dire("Envoi impossible : ", "Could not send: ") + error.message;
    return;
  }
  $("#kform").reset();
  info2.textContent = dire("Message envoyé.", "Message sent.");
  contact();
};
$("#klogin").onclick = () => {
  ouvrirFen(compteFen);
  charger();
};
window.addEventListener &&
  window.addEventListener("hashchange", () => {
    if (location.hash == "#contact") contact();
  });
if (location.hash == "#contact") contact();
async function messagesAdmin() {
  const z = $("#alist");
  if (!estAdmin()) {
    z.textContent = "";
    return;
  }
  const { data, error } = await sb
    .from("contact_messages")
    .select("*")
    .order("status", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(60);
  if (error) {
    z.textContent = error.message;
    return;
  }
  const noms = {};
  if (data.length) {
    const r = await sb
      .from("profiles")
      .select("id,username")
      .in("id", [...new Set(data.map((x) => x.user_id))]);
    (r.data || []).forEach((x) => (noms[x.id] = x.username));
  }
  z.textContent = data.length ? "" : dire("Aucun message.", "No message.");
  for (const m of data) {
    const b = el("div", null, "box amessage");
    const t = el("div");
    t.appendChild(el("b", m.subject));
    t.appendChild(
      el(
        "small",
        " · " +
          (noms[m.user_id] || "?") +
          " · " +
          quand(m.created_at) +
          (m.status == "done" ? " · " + dire("traité", "done") : ""),
      ),
    );
    b.appendChild(t);
    bulle(b, dire("Message", "Message"), m.message);
    const r = el("textarea");
    r.rows = 3;
    r.maxLength = 2000;
    r.value = m.reply || "";
    r.setAttribute("aria-label", dire("Réponse", "Reply"));
    r.placeholder = dire("Ta réponse, visible par le membre", "Your reply, visible to the member");
    b.appendChild(r);
    b.appendChild(
      bouton(dire("Envoyer la réponse", "Send reply"), async (k) => {
        const v = r.value.trim();
        if (!v) return;
        k.disabled = true;
        const { data, error } = await sb
          .from("contact_messages")
          .update({ reply: v, replied_at: new Date().toISOString(), status: "done" })
          .eq("id", m.id)
          .select("id");
        if (error || !data.length) {
          k.disabled = false;
          return refus(error || {});
        }
        avis("Réponse envoyée.", "Reply sent.");
        messagesAdmin();
      }),
    );
    b.appendChild(
      bouton(dire("Supprimer", "Delete"), async (k) => {
        if (!confirm(dire("Supprimer ce message ?", "Delete this message?"))) return;
        const { data, error } = await sb.from("contact_messages").delete().eq("id", m.id).select("id");
        if (error || !data.length) return refus(error || {});
        messagesAdmin();
      }),
    );
    z.appendChild(b);
  }
}
/* soleil et lune sous les drapeaux */
{
  const col = el("div", null, "reglages");
  $("#lang").before(col);
  col.append($("#lang"), $("#themes"));
}
/* choix du jeu au-dessus du classement ; en haut de page si la colonne passe sous le contenu */
{
  const sel = $("#jeux"),
    origine = sel.parentNode,
    mq = window.matchMedia && window.matchMedia("(max-width:1150px)");
  const placer = () => {
    if (mq && mq.matches) origine.prepend(sel);
    else $("#rank").prepend(sel);
  };
  placer();
  if (mq && mq.addEventListener) mq.addEventListener("change", placer);
}
/* mot de passe oublié, pseudo, suppression du compte, signalements, pastilles */
const champ = (type, texte, max) => {
  const i = el("input");
  i.type = type;
  if (max) i.maxLength = max;
  i.placeholder = texte;
  i.setAttribute("aria-label", texte);
  return i;
};
const moiSession = async () => (sb ? (await sb.auth.getSession()).data.session : null);
const oubli = bouton(dire("Mot de passe oublié ?", "Forgot password?"), async (b) => {
  const m = $("#cemail").value.trim();
  if (!m.includes("@")) return info("Écris d’abord ton email au-dessus.", "Type your email above first.");
  if (!(await charger())) return;
  b.disabled = true;
  const { error } = await sb.auth.resetPasswordForEmail(m, {
    redirectTo: location.origin + location.pathname,
  });
  b.disabled = false;
  if (error) return erreur(error);
  info(
    "Si un compte existe, un email vient d’être envoyé. Vérifie aussi les courriers indésirables.",
    "If an account exists, an email is on its way. Check your spam folder too.",
  );
});
oubli.id = "coubli";
oubli.className = "wide";
$("#cform").appendChild(oubli);
const zmdp = el("div", null, "box hide");
zmdp.id = "cneuf";
const mdp = champ(
  "password",
  dire("Nouveau mot de passe (8 caractères minimum)", "New password (at least 8 characters)"),
);
mdp.id = "cmdp";
mdp.autocomplete = "new-password";
zmdp.append(
  el("h3", dire("Choisis ton nouveau mot de passe", "Choose your new password")),
  mdp,
  bouton(dire("Enregistrer", "Save"), async () => {
    if (mdp.value.length < 8) return info("8 caractères au minimum.", "At least 8 characters.");
    const { error } = await sb.auth.updateUser({ password: mdp.value });
    if (error) return erreur(error);
    mdp.value = "";
    zmdp.classList.add("hide");
    info("Mot de passe modifié.", "Password changed.");
  }),
);
$("#cauth").before(zmdp);
if (retour.get("type") == "recovery")
  charger().then((ok) => {
    if (ok) {
      zmdp.classList.remove("hide");
      ouvrirFen(compteFen);
      info("", "");
    }
  });
/* compte : pseudo et suppression */
const zc = el("div");
zc.id = "cplus";
$("#cuser").appendChild(zc);
const np = champ("text", dire("Nouveau pseudo (3 à 20 caractères)", "New nickname (3 to 20 characters)"), 20);
np.id = "npseudo";
const etatP = el("small");
etatP.id = "petat";
zc.append(
  el("h3", dire("Changer de pseudo", "Change nickname")),
  np,
  bouton(dire("Demander le changement", "Request change"), async () => {
    const v = np.value.trim(),
      s = await moiSession();
    if (!s) return;
    if (!/^[\p{L}\p{N}_-]{3,20}$/u.test(v))
      return info(
        "Pseudo de 3 à 20 caractères : lettres, chiffres, - ou _.",
        "3 to 20 characters: letters, digits, - or _.",
      );
    const { error } = await sb
      .from("username_change_requests")
      .insert({ user_id: s.user.id, requested_username: v });
    if (error)
      return info(
        error.code == "23505" ? "Une demande est déjà en attente." : "Demande refusée : " + error.message,
        error.code == "23505" ? "A request is already pending." : "Request refused: " + error.message,
      );
    np.value = "";
    info("Demande envoyée à l’équipe.", "Request sent to the team.");
    monPseudo();
  }),
  etatP,
);
async function monPseudo() {
  const s = await moiSession();
  if (!s) return;
  const { data } = await sb
    .from("username_change_requests")
    .select("requested_username,status")
    .eq("user_id", s.user.id)
    .order("created_at", { ascending: false })
    .limit(1);
  const d = data && data[0];
  etatP.textContent = d
    ? d.requested_username +
      " : " +
      ({
        pending: dire("en attente", "pending"),
        approved: dire("acceptée", "approved"),
        rejected: dire("refusée", "rejected"),
      }[d.status] || "")
    : "";
}
const sup = champ("text", dire("Écris SUPPRIMER pour confirmer", "Type DELETE to confirm"), 12);
sup.id = "csup";
zc.append(
  el("h3", dire("Supprimer mon compte", "Delete my account")),
  el(
    "small",
    dire(
      "Efface ton compte, tes runs publiées, ta photo et tes messages. C’est définitif. Ton carnet sur cet appareil est conservé.",
      "Erases your account, published runs, photo and messages. This is permanent. The tracker on this device is kept.",
    ),
  ),
  sup,
  bouton(dire("Supprimer définitivement", "Delete permanently"), async (b) => {
    if (sup.value.trim().toUpperCase() != dire("SUPPRIMER", "DELETE"))
      return info("Écris SUPPRIMER dans le champ.", "Type DELETE in the field.");
    b.disabled = true;
    const { error } = await sb.rpc("delete_my_account");
    b.disabled = false;
    if (error) return info("Suppression impossible : " + error.message, "Could not delete: " + error.message);
    try {
      localStorage.removeItem("kaizo-pub");
      localStorage.removeItem("kaizo-avatar");
    } catch (e) {}
    deconnexionVoulue = true;
    await sb.auth.signOut({ scope: "local" });
    sup.value = "";
    render();
    info("Ton compte a été supprimé.", "Your account has been deleted.");
  }),
);
/* signaler une run */
function signaler(x) {
  const z = recap.lastChild,
    p = el("div", null, "signal");
  const t = champ("text", dire("Motif du signalement", "Reason for reporting"), 500);
  t.id = "motif";
  const b = bouton(dire("🚩 Signaler cette run", "🚩 Report this run"), async (k) => {
    if (!(await charger())) return;
    const s = await moiSession();
    if (!s) {
      fermer(recap);
      ouvrirFen(compteFen);
      return info("Connecte-toi pour signaler une run.", "Sign in to report a run.");
    }
    if (t.value.trim().length < 5) return avis("Explique le motif en quelques mots.", "Give a short reason.");
    k.disabled = true;
    const { error } = await sb
      .from("run_reports")
      .insert({ run_id: x.id, reporter_id: s.user.id, reason: t.value.trim() });
    if (error) {
      k.disabled = false;
      return refus(error);
    }
    t.value = "";
    avis("Signalement envoyé.", "Report sent.");
  });
  p.append(t, b);
  z.appendChild(p);
}
/* onglets admin : signalements et pseudos */
async function listeAdmin(table, dessine, rpc, cle) {
  const z = $("#alist");
  const { data, error } = await sb
    .from(table)
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: true })
    .limit(60);
  if (error) {
    z.textContent = error.message;
    return;
  }
  z.textContent = data.length ? "" : dire("Rien en attente.", "Nothing pending.");
  for (const m of data) {
    const b = el("div", null, "box amessage");
    await dessine(b, m);
    for (const [d, fr, en] of [
      ["accepted", "Accepter", "Accept"],
      ["rejected", "Rejeter", "Reject"],
    ])
      b.appendChild(
        bouton(dire(fr, en), async (k) => {
          k.disabled = true;
          const { error } = await sb.rpc(rpc, {
            [cle]: m.id,
            p_decision: d == "accepted" && table == "username_change_requests" ? "approved" : d,
          });
          if (error) {
            k.disabled = false;
            return refus(error);
          }
          listeAdmin(table, dessine, rpc, cle);
          pastilles();
        }),
      );
    z.appendChild(b);
  }
}
const nomDe = async (id) => {
  const { data } = await sb.from("profiles").select("username").eq("id", id).maybeSingle();
  return data ? data.username : "?";
};
const signalements = () =>
  listeAdmin(
    "run_reports",
    async (b, m) => {
      b.appendChild(el("b", dire("Signalé par ", "Reported by ") + (await nomDe(m.reporter_id))));
      bulle(b, dire("Motif", "Reason"), m.reason);
      const { data } = await sb.from("runs").select("*").eq("id", m.run_id).maybeSingle();
      if (data) {
        const n = await nomDe(data.user_id);
        b.appendChild(carte(data, () => n));
      }
    },
    "review_run_report",
    "p_report_id",
  );
const pseudos = () =>
  listeAdmin(
    "username_change_requests",
    async (b, m) => {
      b.appendChild(el("b", (await nomDe(m.user_id)) + " → " + m.requested_username));
    },
    "review_username_request",
    "p_request_id",
  );
/* pastilles de notification */
function point(e, n) {
  if (!e) return;
  let p = e.querySelector(".point");
  if (!p) {
    if (!n) return;
    p = el("span", null, "point");
    e.appendChild(p);
  }
  p.textContent = n > 9 ? "9+" : n;
  p.hidden = !n;
}
const compter = async (table, filtre) => {
  const { count, error } = await filtre(sb.from(table).select("id", { count: "exact", head: true }));
  return error ? 0 : count || 0;
};
const lien = $('#menu a[href="#contact"]');
async function pastilles() {
  const s = await moiSession();
  if (!s) {
    point($("#ladmin"), 0);
    point(lien, 0);
    return;
  }
  let total = 0;
  if (!$("#ladmin").classList.contains("hide")) {
    total = await compter("runs", (q) => q.eq("verification_status", "unverified"));
    if (estAdmin()) {
      const n = [
        await compter("contact_messages", (q) => q.eq("status", "open")),
        await compter("run_reports", (q) => q.eq("status", "pending")),
        await compter("username_change_requests", (q) => q.eq("status", "pending")),
      ];
      total += n[0] + n[1] + n[2];
      ["msg", "rep", "pseudo"].forEach((v, i) => point($(`#atabs [data-v=${v}]`), n[i]));
    }
  }
  point($("#ladmin"), total);
  const { data } = await sb
    .from("contact_messages")
    .select("replied_at")
    .eq("user_id", s.user.id)
    .not("replied_at", "is", null);
  let vu = "";
  try {
    vu = localStorage.getItem("kaizo-vu") || "";
  } catch (e) {}
  const nv = (data || []).filter((x) => String(x.replied_at) > vu);
  if (location.hash == "#contact") {
    const der = (data || [])
      .map((x) => String(x.replied_at))
      .sort()
      .pop();
    if (der)
      try {
        localStorage.setItem("kaizo-vu", der);
      } catch (e) {}
    point(lien, 0);
  } else point(lien, nv.length);
}
window.addEventListener &&
  window.addEventListener("hashchange", () => {
    if (sb) setTimeout(pastilles, 300);
  });
setInterval(() => {
  if (sb && !document.hidden) pastilles();
}, 12e4);
/* onglets du compte réservés aux membres connectés */
function accesCompte(user) {
  const rt = $("#rtabs");
  if (rt) {
    rt.hidden = !user;
    if (!user) $("#runs").classList.remove("publiees");
  }
  og.hidden = !user;
  const lm = $('#menu a[href="#membres"]');
  lm.hidden = !user;
  if (!user) {
    $("#mliste").textContent = "";
    const fm = $("#fmembre");
    if (fm) {
      fm.lastChild.textContent = "";
      fermer(fm);
    }
  }
  if (!user) {
    choisir("profil");
    const c = $("#ccarte");
    if (c) c.textContent = "";
    const r = $("#cruns");
    if (r) r.textContent = "";
  }
}
accesCompte(null);
/* fenêtre : mot de passe oublié ou email de confirmation non reçu */
function causeEnvoi(e) {
  const c = (e && e.code) || "",
    m = (e && e.message) || "";
  if (c == "over_email_send_rate_limit" || c == "over_request_rate_limit")
    return dire(
      "Trop de demandes. Réessaie dans quelques minutes.",
      "Too many requests. Try again in a few minutes.",
    );
  if (c == "email_address_not_authorized")
    return dire(
      "Le service d’envoi n’autorise pas cette adresse (SMTP non actif).",
      "The mail service does not allow this address (SMTP not active).",
    );
  if ((e && e.status >= 500) || /sending/i.test(m))
    return dire(
      "Le serveur n’a pas réussi à envoyer l’email. L’équipe doit vérifier le réglage d’envoi.",
      "The server could not send the email. The team must check the mail settings.",
    );
  return dire("Demande impossible : ", "Request failed: ") + (m || c || "?");
}
const fo = fen("foubli"),
  zo = fo.lastChild,
  mo = champ("email", dire("Ton adresse email", "Your email address")),
  ret = el("p");
mo.id = "omail";
mo.autocomplete = "email";
ret.id = "oret";
ret.setAttribute("role", "status");
const demander = (type) => async (b) => {
  const m = mo.value.trim();
  if (!/^\S+@\S+\.\S+$/.test(m)) {
    ret.textContent = dire("Entre une adresse email valide.", "Enter a valid email address.");
    return;
  }
  if (!(await charger())) {
    ret.textContent = dire(
      "Service indisponible. Vérifie ta connexion internet.",
      "Service unavailable. Check your internet connection.",
    );
    return;
  }
  b.disabled = true;
  ret.textContent = dire("Patiente…", "Please wait…");
  const retourUrl = location.origin + location.pathname;
  const { error } =
    type == "mdp"
      ? await sb.auth.resetPasswordForEmail(m, { redirectTo: retourUrl })
      : await sb.auth.resend({ type: "signup", email: m, options: { emailRedirectTo: retourUrl } });
  b.disabled = false;
  ret.textContent = error
    ? causeEnvoi(error)
    : dire(
        "Si cette adresse est concernée, l’email est en route. Regarde aussi les courriers indésirables.",
        "If this address qualifies, the email is on its way. Check your spam folder too.",
      );
};
const o1 = bouton(dire("Réinitialiser mon mot de passe", "Reset my password"), demander("mdp")),
  o2 = bouton(dire("Renvoyer l’email de confirmation", "Resend the confirmation email"), demander("conf"));
o1.id = "omdp";
o2.id = "oconf";
const po = el("p");
po.append(o1, " ", o2);
zo.append(
  el("h3", dire("Problème de connexion", "Trouble signing in")),
  el("p", dire("Indique l’adresse de ton compte.", "Enter your account’s email address.")),
  mo,
  po,
  ret,
);
oubli.onclick = () => {
  mo.value = $("#cemail").value.trim();
  ret.textContent = "";
  ouvrirFen(fo);
};
/* ===== Alerte règles (Kaizo) ===== */
const LEGENDES = new Set(
  "144,145,146,150,151,243,244,245,249,250,251,377,378,379,380,381,382,383,384,385,386,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,638,639,640,641,642,643,644,645,646,647,648,649,716,717,718,719,720,721,772,773,785,786,787,788,789,790,791,792,800,801,802,807"
    .split(",")
    .map(Number),
);
const simple = (t) =>
  String(t || "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
const INTERDITES = new Set(
  "Recover,Rest,Soft-Boiled,Milk Drink,Slack Off,Roost,Synthesis,Morning Sun,Moonlight,Wish,Swallow,Heal Order,Absorb,Mega Drain,Giga Drain,Leech Life,Drain Punch,Horn Leech,Draining Kiss,Dream Eater,Leech Seed,Aqua Ring,Ingrain,Refresh,Heal Bell,Aromatherapy,Shore Up,Strength Sap,Pain Split,Healing Wish,Lunar Dance,Purify,Oblivion Wing,Parabolic Charge,Spore,Assist"
    .split(",")
    .map(simple),
);
function regles(nom, bst, talent, capacites) {
  const a = [],
    n = id(nom),
    b = +bst || (n ? bstDe(nom) || 0 : 0);
  if (n && LEGENDES.has(n))
    a.push(
      dire(
        "Légendaire ou fabuleux : interdit, sauf s’il est dans tes favoris ou obtenu par évolution.",
        "Legendary or mythical: banned unless it is a favorite or reached by evolving.",
      ),
    );
  if (b >= 600)
    a.push(
      dire(
        "BST de 600 ou plus : autorisé seulement s’il est atteint par évolution.",
        "BST of 600 or more: only allowed if reached by evolving.",
      ),
    );
  if (/^(coloforce|force pure|huge power|pure power)$/i.test(String(talent || "").trim()) && b > 399)
    a.push(
      dire(
        "Coloforce / Force Pure : pas d’attaque physique (sauf BST de 400 à 410 avec évolution à venir).",
        "Huge / Pure Power: no physical moves (unless BST 400-410 and it will still evolve).",
      ),
    );
  for (const c of capacites) {
    const en =
      Object.keys(MEN).find(
        (k) =>
          MEN[k].toLowerCase() ==
          String(c || "")
            .trim()
            .toLowerCase(),
      ) || c;
    if (c && INTERDITES.has(simple(en))) a.push(dire(`Capacité interdite : ${c}.`, `Banned move: ${c}.`));
  }
  return a;
}
function alerte(boite, liste) {
  boite.textContent = "";
  boite.hidden = !liste.length;
  if (!liste.length) return;
  boite.appendChild(el("b", dire("⚠ Attention aux règles", "⚠ Check the rules")));
  for (const t of liste) boite.appendChild(el("div", t));
}
{
  const al = el("div", null, "alerte"),
    af = el("div", null, "alerte wide");
  al.id = "alerte-live";
  af.id = "alerte-fiche";
  al.hidden = af.hidden = true;
  al.setAttribute("role", "status");
  $(".lchamps").after(al);
  f.prepend(af);
  const v = (i) => $("#" + i).value;
  const voirLive = () => alerte(al, regles(v("lp"), 0, v("ltal"), ["lc1", "lc2", "lc3", "lc4"].map(v)));
  const voirFiche = () =>
    alerte(
      af,
      regles(f.p.value, f.bst.value, f.talent.value, [f.c1.value, f.c2.value, f.c3.value, f.c4.value]),
    );
  for (const ev of ["change", "focusout"]) {
    $(".jh-hero").addEventListener(ev, () => setTimeout(voirLive));
    f.addEventListener(ev, () => setTimeout(voirFiche));
  }
  f.addEventListener("reset", () => setTimeout(voirFiche));
  setTimeout(voirLive);
}
/* ===== Bingo Kaizo de la semaine ===== */
const NB_BADGES = 77, SEUIL = 10, COLONNES_BINGO = "id,user_id,week,game,pokemon,bosses,verified,has_shot,created_at";
const TYPES_BINGO =
  "Normal,Combat,Vol,Poison,Sol,Roche,Insecte,Spectre,Acier,Feu,Eau,Plante,Électrik,Psy,Glace,Dragon,Ténèbres".split(
    ",",
  );
const lundi = (recul = 0) => {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7) - 7 * recul);
  return d.toISOString().slice(0, 10);
};
function grille(semaine) {
  let g = 2166136261;
  for (const c of semaine) g = Math.imul(g ^ c.charCodeAt(0), 16777619) >>> 0;
  const hasard = (n) => {
    g = (Math.imul(g, 1664525) + 1013904223) >>> 0;
    return Math.floor((g / 4294967296) * n);
  };
  const types = [...TYPES_BINGO],
    tirer = () => types.splice(hasard(types.length), 1)[0];
  const cases = [
    ...Array.from({ length: 5 }, () => ({ type: tirer(), n: 1 })),
    { type: tirer(), n: 3 },
    { bst: 400, n: 2 },
    { type: tirer(), n: 2 },
    { bst: 350, n: 4 },
  ];
  for (let i = 8; i > 0; i--) {
    const j = hasard(i + 1);
    [cases[i], cases[j]] = [cases[j], cases[i]];
  }
  return cases;
}


/* types et BST viennent des données du site, jamais de ce que le joueur envoie */
function coche(c, r) {
  const n = ALL.indexOf(r.pokemon) + 1,
    k = formeDe(r.pokemon);
  if ((!n && !k) || !(+r.bosses >= c.n)) return false;
  if (c.type)
    return (
      k
        ? k.types
        : (n > 649 || !["rbj", "oac", "rfvf", "emeraude", "platine", "hgss", "nb", "n2b2"].includes(r.game)
            ? TYN
            : TY)[n - 1] || []
    ).includes(c.type);
  if (c.bst) return (k ? k.bst : BST[n - 1]) <= c.bst;
  return r.game == c.jeu;
}
const LIGNES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function bilan(cases, runs) {
  const ok = cases.map((c) => runs.some((r) => coche(c, r))),
    k = ok.filter(Boolean).length;
  return { ok, points: k + 3 * LIGNES.filter((l) => l.every((i) => ok[i])).length + (k == 9 ? 10 : 0) };
}
function classer(semaine, entrees) {
  const cases = grille(semaine),
    j = {};
  for (const e of entrees) (j[e.user_id] = j[e.user_id] || []).push(e);
  return Object.entries(j)
    .map(([uid, l]) => ({
      uid,
      ...bilan(cases, l),
      fin: l
        .map((e) => e.created_at)
        .sort()
        .pop(),
    }))
    .filter((x) => x.points)
    .sort((a, b) => b.points - a.points || String(a.fin).localeCompare(String(b.fin)));
}
var gagnants = null;
async function palmares() {
  if (gagnants) return gagnants;
  const g = {},
    { data, error } = await sb
      .from("bingo_entries")
      .select(COLONNES_BINGO)
      .eq("verified", true)
      .lt("week", lundi())
      .limit(5000);
  if (error || !Array.isArray(data)) return g;
  const s = {};
  for (const e of data) (s[e.week] = s[e.week] || []).push(e);
  for (const [w, l] of Object.entries(s)) {
    const top = classer(w, l).find((x) => x.points >= SEUIL);
    if (top) (g[top.uid] = g[top.uid] || []).push(w);
  }
  return (gagnants = g);
}
/* un badge d’arène différent est mis en jeu chaque semaine */
const urlBadge = (n) => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/badges/${n}.png`;
/* tirage pseudo-aléatoire, identique pour tous les joueurs d’une même semaine */
function numBadge(semaine) {
  let h = 2166136261;
  for (const c of "badge" + semaine) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
  return ((h ^ (h >>> 13)) >>> 0) % 77 + 1;
}
const imageBadge = (semaine) => urlBadge(numBadge(semaine));
function badgeBingo(uid) {
  const s = document.createElement("span");
  s.hidden = true;
  palmares().then((g) => {
    const w = g[uid];
    if (!w) return;
    const dernier = [...w].sort().pop();
    s.className = "badge b-bingo" + (w.includes(lundi(1)) ? " actuel" : "");
    s.textContent = "";
    s.appendChild(imgd(imageBadge(dernier), "", dire("Badge Bingo", "Bingo badge")));
    s.appendChild(
      document.createTextNode(w.length > 1 ? `Champion × ${w.length}` : "Champion"),
    );
    s.hidden = false;
  });
  return s;
}
function vitrine(carte) {
  if (!monId || !sb) return;
  const z = el("div", null, "bvitrine");
  carte.appendChild(z);
  palmares().then((g) => {
    z.appendChild(el("small", dire("BADGES DU BINGO", "BINGO BADGES")));
    const w = g[monId] || [];
    if (!w.length) z.appendChild(el("span", dire("Gagne une semaine pour obtenir ton premier badge.", "Win a week to earn your first badge.")));
    for (const sem of [...w].sort()) z.appendChild(imgd(imageBadge(sem), "", sem));
  });
  mesCaptures().then((l) => {
    if (!l.length) return;
    const d = el("div", null, "bvitrine");
    d.appendChild(el("small", dire(`MES SHINY : ${l.length}`, `MY SHINIES: ${l.length}`)));
    if (l.some((c) => c.n == compagnon())) {
      const p = imageShiny(compagnon());
      p.classList.add("partenaire");
      carte.querySelector(".dtete").appendChild(p);
    }
    for (const c of l.slice(-10).reverse()) d.appendChild(imageShiny(c.n));
    carte.appendChild(d);
  });
}
function caseBingo(c, faite) {
  const d = el("div", null, "bg-case" + (faite ? " ok" : "")),
    lab = c.type
      ? dire("avec un Pokémon", "with a Pokémon of type")
      : c.bst
        ? dire("avec un petit Pokémon", "with a weak Pokémon")
        : dire("sur le jeu", "on the game"),
    puce = el("span", null, "bpuce");
  d.appendChild(el("small", lab, "bg-lab"));
  d.appendChild(el("strong", c.n > 1 ? `${c.n} boss` : dire("1er boss", "1st boss")));
  if (c.type) {
    puce.style.background = COL[TID[c.type] - 1];
    puce.style.color = clair(TID[c.type]);
    puce.appendChild(imgd(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/small/${TID[c.type]}.png`, ""));
    puce.appendChild(document.createTextNode(dire(c.type, tEn(c.type))));
  } else puce.textContent = c.bst ? `BST ≤ ${c.bst}` : nomJeuDB(c.jeu);
  d.appendChild(puce);
  if (faite) d.appendChild(imgd("https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png", "tampon", dire("Case validée", "Box ticked")));
  return d;
}
function enteteBingo(etat) {
  const z = $("#bhero"),
    reste = Math.max(1, Math.ceil((Date.parse(lundi(-1)) - Date.now()) / 864e5)),
    k = etat ? etat.ok.filter(Boolean).length : 0;
  z.textContent = "";
  const b = el("div", null, "bg-badge");
  b.appendChild(imgd(imageBadge(lundi()), "bgros", dire("Badge de la semaine", "Badge of the week")));
  const t = el("div", null, "bg-hero-txt");
  t.appendChild(el("small", dire("BADGE EN JEU CETTE SEMAINE", "BADGE UP FOR GRABS THIS WEEK"), "bg-kicker"));
  t.appendChild(el("div", dire(`Encore ${reste} jour(s) pour le gagner`, `${reste} day(s) left to win it`), "bg-title"));
  const barre = el("div", null, "bar"),
    plein = el("span");
  plein.style.width = (k / 9) * 100 + "%";
  barre.appendChild(plein);
  t.appendChild(barre);
  t.appendChild(el("span", etat ? `${k} / 9 ${dire("cases", "boxes")} · ${etat.points} points` : dire("Connecte-toi pour participer.", "Sign in to take part."), "bg-state"));
  z.appendChild(b);
  z.appendChild(t);
  const side = el("div", null, "bg-hero-side");
  z.appendChild(side);
  etatShiny(side, etat);
}
/* runs envoyées par l’application : seules celles-ci remplissent le Bingo */
const estRunApp = (r) => /\(compagnon PC\)\s*$/i.test(String((r && r.note) || "").trim());
const lundiDe = (date) => {
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
};
const runsAppSemaine = (data, semaine) => {
  const out = [], vus = new Set();
  const jeux = (data && data.jeux) || {};
  for (const k of ORDRE) {
    const l = (jeux[k] && Array.isArray(jeux[k].runs) && jeux[k].runs) || [];
    for (const r of l) {
      if (!r || !estRunApp(r) || !(+r.n > 0) || lundiDe(r.date) != semaine) continue;
      const cle = [k, r.p, +r.n].join("|");
      if (vus.has(cle)) continue;
      vus.add(cle);
      out.push({ game: k, pokemon: String(r.p), bosses: +r.n });
    }
  }
  return out;
};
async function synchroniserBingoApp(uid, semaine) {
  const { data: ligne, error } = await sb.from("run_sync").select("data").eq("user_id", uid).maybeSingle();
  if (error) return { err: error };
  const runs = runsAppSemaine(ligne && ligne.data, semaine);
  if (!runs.length) return { runs, err: null };
  const rpc = await sb.rpc("sync_bingo_app", { p_week: semaine });
  if (!rpc.error) return { runs, err: null };
  const { data: deja, error: e2 } = await sb
    .from("bingo_entries")
    .select("game,pokemon,bosses")
    .eq("user_id", uid)
    .eq("week", semaine)
    .eq("verified", true);
  if (e2) return { runs, err: e2 };
  const cle = (e) => [e.game, e.pokemon, +e.bosses].join("|");
  const vues = new Set((deja || []).map(cle));
  const manque = runs.filter((e) => !vues.has(cle(e)));
  if (!manque.length) return { runs, err: null };
  const { error: e3 } = await sb
    .from("bingo_entries")
    .insert(manque.map((e) => ({ ...e, verified: true })));
  return { runs, err: e3 || null };
}
async function bingo() {
  const sem = lundi(),
    cases = grille(sem),
    zg = $("#bgrille"),
    zc = $("#bclass"),
    zs = $("#bsaisie");
  const dessiner = (ok) => {
    zg.textContent = "";
    cases.forEach((c, i) => zg.appendChild(caseBingo(c, ok && ok[i])));
  };
  enteteBingo(null);
  guideBingo();
  dessiner();
  $("#bsem").textContent =
    dire("Semaine du ", "Week of ") + new Date(sem).toLocaleDateString(dire("fr-FR", "en-US"));
  zs.textContent = "";
  if (!(await charger())) {
    zc.textContent = dire("Classement indisponible pour le moment.", "Leaderboard unavailable right now.");
    return;
  }
  let { data, error } = await sb.from("bingo_entries").select(COLONNES_BINGO).eq("week", sem).limit(1000);
  if (error || !Array.isArray(data)) {
    zc.textContent = dire("Bingo indisponible pour le moment.", "Bingo unavailable right now.");
    return;
  }
  const { data: s } = await sb.auth.getSession(),
    moi = s.session && s.session.user.id;
  let infoApp = null;
  if (moi) {
    infoApp = await synchroniserBingoApp(moi, sem);
    if (!infoApp.err) {
      const r = await sb.from("bingo_entries").select(COLONNES_BINGO).eq("week", sem).limit(1000);
      if (!r.error && Array.isArray(r.data)) data = r.data;
    }
  }
  const valides = data.filter((e) => e.verified === true),
    miennes = moi ? valides.filter((e) => e.user_id == moi) : [];
  if (moi) {
    enteteBingo(bilan(cases, miennes));
    dessiner(bilan(cases, miennes).ok);
    saisie(zs, miennes, infoApp);
  } else {
    const p = el("div", null, "bg-app-etat");
    p.append(
      el("b", dire("Le Bingo lit les runs de l’application", "The Bingo reads runs from the app")),
      el("p", dire("Connecte-toi avec ton compte Kaizo Atlas pour que tes runs terminées avec le compagnon PC remplissent la grille.", "Sign in with your Kaizo Atlas account so runs finished with the PC companion fill the grid.")),
      bouton(dire("Se connecter", "Sign in"), () => $("#bcompte").click()),
    );
    zs.appendChild(p);
  }
  const top = classer(sem, valides),
    ids = top.map((x) => x.uid),
    noms = {};
  if (ids.length) {
    const r = await sb.from("profiles").select("id,username").in("id", ids);
    (r.data || []).forEach((x) => (noms[x.id] = x.username));
  }
  zc.textContent = top.length
    ? ""
    : dire("Aucune run de l’application cette semaine pour le moment.", "No app run this week yet.");
  top.slice(0, 30).forEach((x, i) => {
    const l = el("div", null, "row");
    l.appendChild(el("b", i + 1 + "."));
    const t = el("div");
    t.appendChild(el("b", noms[x.uid] || "?"));
    t.appendChild(pastille(x.uid));
    l.appendChild(t);
    l.appendChild(el("span", `${x.ok.filter(Boolean).length} / 9 · ${x.points} pts`));
    if (moi && cacheR[moi] && cacheR[moi] != "member" && x.uid != moi)
      l.appendChild(
        bouton(dire("Retirer", "Remove"), async (b) => {
          if (
            !confirm(
              dire(
                "Retirer les entrées de ce joueur cette semaine ?",
                "Remove this player’s entries for this week?",
              ),
            )
          )
            return;
          const { error } = await sb.from("bingo_entries").delete().eq("user_id", x.uid).eq("week", sem);
          if (error) return refus(error);
          bingo();
        }),
      );
    zc.appendChild(l);
  });
  historiqueBingo(moi);
}
function dessinerHistorique(entrees, noms, moi) {
  const z = $("#bhist");
  if (!z) return;
  const parSem = {};
  for (const e of entrees) (parSem[e.week] = parSem[e.week] || []).push(e);
  const semaines = Object.keys(parSem).sort().reverse().slice(0, 12);
  z.textContent = "";
  if (!semaines.length) {
    z.appendChild(
      el(
        "p",
        dire(
          "Aucune semaine terminée pour le moment. Les résultats apparaîtront lundi prochain.",
          "No finished week yet. Results will appear next Monday.",
        ),
      ),
    );
    return;
  }
  for (const w of semaines) {
    const cases = grille(w),
      cl = classer(w, parSem[w]),
      top = cl[0],
      gagnants = top ? cl.filter((x) => x.points == top.points) : [],
      d = el("details", null, "box bg-week"),
      sum = el("summary");
    sum.appendChild(imgd(imageBadge(w), "", dire("Badge de la semaine", "Badge of the week")));
    const t = el("div", null, "bg-week-t");
    t.appendChild(
      el(
        "b",
        dire("Semaine du ", "Week of ") +
          new Date(w).toLocaleDateString(dire("fr-FR", "en-US"), { day: "numeric", month: "long", year: "numeric" }),
      ),
    );
    t.appendChild(
      el(
        "small",
        gagnants.length
          ? `${gagnants.map((x) => noms[x.uid] || "?").join(", ")} · ${top.points} pts · ${top.ok.filter(Boolean).length} / 9`
          : dire("Personne n’a marqué de point.", "Nobody scored."),
      ),
    );
    sum.appendChild(t);
    const mien = moi ? cl.find((x) => x.uid == moi) : null;
    if (mien) sum.appendChild(el("span", dire(`Toi : ${mien.points} pts`, `You: ${mien.points} pts`), "bg-mine"));
    sum.appendChild(el("span", null, "bg-chev"));
    sum.querySelector(".bg-chev").textContent = "▾";
    d.appendChild(sum);
    const wrap = el("div", null, "bg-mini-wrap"),
      mini = el("div", null, "bg-mini"),
      ok = gagnants.length ? gagnants[0].ok : [];
    cases.forEach((c, i) => mini.appendChild(caseBingo(c, ok[i])));
    wrap.appendChild(mini);
    d.appendChild(wrap);
    if (gagnants.length) d.open = true;
    z.appendChild(d);
  }
}
async function historiqueBingo(moi) {
  const z = $("#bhist");
  if (!z) return;
  const { data, error } = await sb
    .from("bingo_entries")
    .select(COLONNES_BINGO)
    .eq("verified", true)
    .lt("week", lundi())
    .order("week", { ascending: false })
    .limit(2000);
  if (error || !Array.isArray(data)) {
    z.textContent = dire("Historique indisponible pour le moment.", "History unavailable right now.");
    return;
  }
  const ids = [...new Set(data.map((x) => x.user_id))],
    noms = {};
  if (ids.length) {
    const r = await sb.from("profiles").select("id,username").in("id", ids);
    (r.data || []).forEach((x) => (noms[x.id] = x.username));
  }
  dessinerHistorique(data, noms, moi);
}

function saisie(z, envoyees, infoApp) {
  const app = el("div", null, "bg-app-etat");
  app.appendChild(el("span", dire("SYNCHRONISATION AUTOMATIQUE", "AUTOMATIC SYNC"), "bg-kicker"));
  app.appendChild(el("h3", dire("Tes runs de l’application", "Your app runs")));
  app.appendChild(
    el(
      "p",
      dire(
        "Kaizo Atlas Compagnon lit ton tracker et envoie chaque run terminée sur ton compte. Le Bingo reprend ces runs tout seul : aucune capture, aucun envoi et aucune validation manuelle.",
        "Kaizo Atlas Companion reads your tracker and sends each finished run to your account. The Bingo picks them up by itself: no screenshot, no submission and no manual review.",
      ),
      "bg-lead",
    ),
  );
  if (infoApp && infoApp.err) {
    app.appendChild(
      el(
        "p",
        dire(
          "Impossible de lire tes runs de l’application pour le moment. Réessaie dans un instant.",
          "Cannot read your app runs right now. Try again in a moment.",
        ),
        "bg-err",
      ),
    );
  } else {
    const runs = (infoApp && infoApp.runs) || [];
    app.appendChild(
      el(
        "p",
        runs.length
          ? dire(
              `${runs.length} run(s) terminée(s) avec l’application cette semaine. Elles comptent pour la grille et pour le badge.`,
              `${runs.length} run(s) finished with the app this week. They count for the grid and for the badge.`,
            )
          : dire(
              "Aucune run terminée avec l’application cette semaine. Termine une run en jeu pour remplir la grille.",
              "No run finished with the app this week. Finish a run in game to fill the grid.",
            ),
        "bg-lead",
      ),
    );
  }
  if (envoyees.length) {
    const w = el("div", null, "bg-sent"),
      deja = new Set();
    w.appendChild(el("b", dire("Runs prises en compte cette semaine", "Runs counted this week")));
    envoyees.forEach((e) => {
      const cle = e.game + "|" + e.pokemon + "|" + e.bosses;
      if (deja.has(cle)) return;
      deja.add(cle);
      const l = el("div", null, "bg-sent-row");
      l.appendChild(el("span", dire("Application", "App"), "bg-st ok"));
      l.appendChild(el("b", `${e.pokemon} · ${e.bosses} boss · ${nomJeuDB(e.game)}`));
      w.appendChild(l);
    });
    app.appendChild(w);
  }
  app.appendChild(
    bouton(dire("Actualiser mes runs", "Refresh my runs"), async (b) => {
      b.disabled = true;
      await bingo();
    }),
  );
  z.appendChild(app);
}
window.addEventListener &&
  window.addEventListener("hashchange", () => {
    if (location.hash == "#bingo") bingo();
  });
setTimeout(() => {
  if (location.hash == "#bingo") bingo();
  else {
  const z = $("#bgrille");
  if (z) grille(lundi()).forEach((c) => z.appendChild(caseBingo(c, false)));
  }
});
/* Bingo : badges, guide et validation */
function guideBingo() {
  const z = $("#bguide");
  z.textContent = "";
  const tete = el("div", null, "bg-guide-head");
  tete.appendChild(el("h3", dire("Comment ça marche", "How it works")));
  tete.appendChild(el("small", dire("L’application fait le suivi, le Bingo compte les points.", "The app tracks runs, the Bingo counts the points.")));
  z.appendChild(tete);
  const ol = el("ol", null, "bg-steps");
  [
    dire("Lance Kaizo Atlas Compagnon avec ton compte pendant une run.", "Run Kaizo Atlas Companion signed in during a run."),
    dire("Quand la run se termine, l’application envoie le Pokémon et les boss battus sur ton compte.", "When the run ends, the app sends the Pokémon and beaten bosses to your account."),
    dire("Reviens sur cette page : la grille se remplit toute seule avec tes runs de l’application.", "Come back to this page: the grid fills by itself with your app runs."),
    dire("1 point par case, +3 par ligne ou diagonale, +10 pour la grille complète.", "1 point per box, +3 per line or diagonal, +10 for a full grid."),
    dire(`Le meilleur score de l’application avec au moins ${SEUIL} points gagne le badge de la semaine. Aucune validation manuelle.`, `The best app score with at least ${SEUIL} points wins the badge of the week. No manual review.`),
  ].forEach((t) => ol.appendChild(el("li", t)));
  z.appendChild(ol);
  const prixWrap = el("div", null, "bg-prizes");
  z.appendChild(prixWrap);
  const prix = el("div", null, "bg-prix");
  prix.appendChild(imgd(imageBadge(lundi()), "bgros", dire("Badge de la semaine", "Badge of the week")));
  const pt = el("div", null, "bg-prix-txt");
  pt.appendChild(el("b", dire("Le gagnant obtient", "The winner gets")));
  pt.appendChild(el("small", dire("ce badge dans sa collection et le titre « Champion » à côté de son pseudo pendant une semaine. Les runs doivent venir de l’application Kaizo Atlas Compagnon.", "this badge in their collection and the Champion title next to their name for a week. Runs must come from the Kaizo Atlas Companion app.")));
  prix.appendChild(pt);
  prixWrap.appendChild(prix);
  prixShiny(prixWrap);
}
let bingoMsgNettoyage = "", bingoNettoyageOccupe = false;
const messageNettoyageBingo = (s) =>
  dire(
    `Nettoyage terminé : ${s.doublons} doublon(s), ${s.anciennes} vieille(s) entrée(s) supprimée(s).`,
    `Cleanup done: ${s.doublons} duplicate(s), ${s.anciennes} old entry(ies) deleted.`,
  );
async function chargerBingoComplet() {
  const lignes = [];
  let debut = 0;
  for (let page = 0; page < 500; page++) {
    const { data, error } = await sb
      .from("bingo_entries")
      .select(COLONNES_BINGO)
      .order("week", { ascending: true })
      .order("id", { ascending: true })
      .range(debut, debut + 999);
    if (error) throw error;
    if (!Array.isArray(data) || !data.length) break;
    lignes.push(...data);
    debut += data.length;
  }
  return lignes;
}
async function supprimerBingoIds(ids) {
  for (let i = 0; i < ids.length; i += 100) {
    const { error } = await sb.from("bingo_entries").delete().in("id", ids.slice(i, i + 100));
    if (error) throw error;
  }
}
function gagnantsSemaineBingo(semaine, entrees) {
  const garder = new Set(), parJoueur = new Map();
  for (const e of entrees) {
    if (!parJoueur.has(e.user_id)) parJoueur.set(e.user_id, []);
    parJoueur.get(e.user_id).push(e);
  }
  for (const [uid, le] of parJoueur) {
    const b = classer(semaine, le);
    if (b.length && b[0].points >= SEUIL_SHINY) garder.add(uid);
  }
  const verifies = entrees.filter((e) => e.verified);
  const cl = verifies.length ? classer(semaine, verifies) : [];
  if (cl.length && cl[0].points >= SEUIL) cl.filter((x) => x.points === cl[0].points).forEach((x) => garder.add(x.uid));
  return garder;
}
async function nettoyerBingo() {
  const toutes = await chargerBingoComplet();
  const stats = { shots: 0, doublons: 0, anciennes: 0 };
  stats.shots = toutes.filter((e) => e.verified && e.has_shot).length;
  const { error: eShot } = await sb
    .from("bingo_entries")
    .update({ shot: null })
    .eq("verified", true)
    .not("shot", "is", null);
  if (eShot) throw eShot;
  const groupes = new Map();
  for (const e of toutes) {
    const cle = [e.user_id, e.week, e.game, e.pokemon, e.bosses].join("|");
    if (!groupes.has(cle)) groupes.set(cle, []);
    groupes.get(cle).push(e);
  }
  const rang = (e) => (e.verified ? 0 : e.has_shot ? 1 : 2);
  const idsDoublons = new Set();
  for (const l of groupes.values()) {
    if (l.length < 2) continue;
    l.sort((a, b) => rang(a) - rang(b) || String(a.created_at).localeCompare(String(b.created_at)));
    for (const e of l.slice(1)) idsDoublons.add(e.id);
  }
  await supprimerBingoIds([...idsDoublons]);
  stats.doublons = idsDoublons.size;
  const restantes = toutes.filter((e) => !idsDoublons.has(e.id));
  const semaineActuelle = lundi();
  const parSem = new Map();
  for (const e of restantes) {
    if (typeof e.week !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(e.week) || e.week >= semaineActuelle) continue;
    if (!parSem.has(e.week)) parSem.set(e.week, []);
    parSem.get(e.week).push(e);
  }
  const idsAnciens = new Set();
  for (const [w, l] of parSem) {
    const garder = gagnantsSemaineBingo(w, l);
    for (const e of l) if (!garder.has(e.user_id)) idsAnciens.add(e.id);
  }
  await supprimerBingoIds([...idsAnciens]);
  stats.anciennes = idsAnciens.size;
  gagnants = null;
  return stats;
}
function panneauNettoyageBingo() {
  const b = el("div", null, "box amessage");
  b.appendChild(el("b", dire("Nettoyage Bingo", "Bingo cleanup")));
  b.appendChild(
    el(
      "small",
      dire(
        "Lancé automatiquement chaque mardi à 00h00 UTC par le workflow GitHub Actions (ou manuellement ici). Supprime les doublons et les vieilles entrées. Pour toutes les semaines passées, garde seulement les gagnants du badge et du shiny (historique et badges conservés).",
        "Runs automatically every Tuesday at 00:00 UTC through the GitHub Actions workflow (or manually here). Deletes duplicates and old entries. For all past weeks, keeps only badge and shiny winners (history and badges preserved).",
      ),
    ),
  );
  b.appendChild(
    bouton(dire("Nettoyer maintenant", "Clean up now"), async (k) => {
      if (
        !confirm(
          dire(
            "Nettoyer le Bingo maintenant ? Les entrées des semaines passées seront supprimées, sauf celles des gagnants du badge et du shiny.",
            "Clean the Bingo now? Entries from past weeks will be deleted, except those of badge and shiny winners.",
          ),
        )
      )
        return;
      if (bingoNettoyageOccupe) return;
      bingoNettoyageOccupe = true;
      k.disabled = true;
      const msg = $("#bnettoyage-msg");
      if (msg) msg.textContent = dire("Nettoyage…", "Cleaning…");
      try {
        const s = await nettoyerBingo();
        bingoMsgNettoyage = messageNettoyageBingo(s);
        await bingoAdmin();
      } catch (e) {
        k.disabled = false;
        const m = $("#bnettoyage-msg");
        if (m) m.textContent = dire("Nettoyage impossible.", "Cleanup failed.");
        refus(e || {});
      } finally {
        bingoNettoyageOccupe = false;
      }
    }),
  );
  const st = el("small", bingoMsgNettoyage);
  st.id = "bnettoyage-msg";
  st.setAttribute("role", "status");
  b.appendChild(st);
  bingoMsgNettoyage = "";
  return b;
}
async function bingoAdmin() {
  const z = $("#alist");
  z.classList.remove("pgrille");
  z.textContent = dire("Chargement…", "Loading…");
  const sem = lundi(), cases = grille(sem);
  const { data, error } = await sb
    .from("bingo_entries")
    .select(COLONNES_BINGO)
    .eq("week", sem)
    .eq("verified", true)
    .order("created_at", { ascending: false })
    .limit(500);
  if (error || !Array.isArray(data)) { z.textContent = error ? error.message : ""; return; }
  const ids = [...new Set(data.map((x) => x.user_id))], noms = {};
  if (ids.length) {
    const r = await sb.from("profiles").select("id,username").in("id", ids);
    (r.data || []).forEach((x) => (noms[x.id] = x.username));
  }
  z.textContent = "";
  const tete = el("div", null, "box amessage");
  tete.appendChild(el("b", dire("Bingo automatique", "Automatic Bingo")));
  tete.appendChild(
    el(
      "small",
      dire(
        "Les runs viennent de l’application et sont prises en compte sans validation manuelle. Il n’y a plus de capture à vérifier. Tu peux encore retirer les entrées d’un joueur depuis le classement de la semaine.",
        "Runs come from the app and count without manual review. There are no screenshots left to check. You can still remove a player’s entries from the weekly leaderboard.",
      ),
    ),
  );
  const top = classer(sem, data);
  tete.appendChild(
    el(
      "p",
      dire(
        `Semaine du ${sem} : ${data.length} entrée(s), ${ids.length} joueur(s), meilleur score ${top[0] ? top[0].points : 0} point(s).`,
        `Week of ${sem}: ${data.length} entry(ies), ${ids.length} player(s), best score ${top[0] ? top[0].points : 0} point(s).`,
      ),
    ),
  );
  z.appendChild(tete);
  top.slice(0, 20).forEach((x, i) => {
    const b = el("div", null, "row bingo-adm-row");
    b.appendChild(el("b", i + 1 + "."));
    const t = el("div");
    t.appendChild(el("b", noms[x.uid] || "?"));
    t.appendChild(pastille(x.uid));
    b.appendChild(t);
    b.appendChild(el("span", `${x.ok.filter(Boolean).length} / 9 · ${x.points} pts`));
    z.appendChild(b);
  });
  if (estAdmin()) z.appendChild(panneauNettoyageBingo());
}
/* récompenses sans vérification : un shiny par semaine réussie, un légendaire bonus toutes les 5 */
const SEUIL_SHINY = 6;
function hacher(texte) {
  let h = 2166136261;
  for (const c of texte) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 2246822519) >>> 0;
  return (h ^ (h >>> 13)) >>> 0;
}
const ORDINAIRES = Array.from({ length: 807 }, (_, i) => i + 1).filter((n) => !LEGENDES.has(n));
const shinySemaine = (semaine) => ORDINAIRES[hacher("shiny" + semaine) % ORDINAIRES.length];
const shinyBonus = (semaine) => [...LEGENDES][hacher("legende" + semaine) % LEGENDES.size];
const nomShiny = (n) => (document.documentElement.lang == "en" ? EN[n - 1] : ALL[n - 1]);
function imageShiny(n) {
  const base = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";
  const im = el("img", null, "shiny");
  im.alt = nomShiny(n) + " shiny";
  im.loading = "lazy";
  im.onerror = () => { im.onerror = () => im.remove(); im.src = base + "shiny/" + n + ".png"; };
  im.src = base + "other/home/shiny/" + n + ".png";
  return im;
}
async function mesCaptures() {
  if (!sb || !monId) return [];
  const { data, error } = await sb.from("bingo_entries").select(COLONNES_BINGO).eq("user_id", monId).eq("verified", true).limit(1000);
  if (error || !Array.isArray(data)) return [];
  const semaines = {};
  for (const e of data) (semaines[e.week] = semaines[e.week] || []).push(e);
  const reussies = Object.keys(semaines).filter((w) => classer(w, semaines[w]).some((x) => x.points >= SEUIL_SHINY)).sort();
  const liste = [];
  reussies.forEach((w, i) => {
    liste.push({ n: shinySemaine(w), semaine: w });
    if (i % 5 == 4) liste.push({ n: shinyBonus(w), bonus: true, semaine: w });
  });
  return liste;
}
function carteShiny(c) {
  const d = el("div", null, c.bonus ? "bonus" : "");
  d.appendChild(imageShiny(c.n));
  d.appendChild(el("small", (c.bonus ? "★ " : "") + nomShiny(c.n)));
  return d;
}
function prixShiny(z) {
  const n = shinySemaine(lundi()), prix = el("div", null, "bg-prix");
  prix.appendChild(imageShiny(n));
  const pt = el("div", null, "bg-prix-txt");
  pt.appendChild(el("b", dire(`✨ Shiny de la semaine : ${nomShiny(n)}`, `✨ Shiny of the week: ${nomShiny(n)}`)));
  pt.appendChild(el("small", dire(`Atteins ${SEUIL_SHINY} points avec tes runs de l’application, sans capture ni vérification, et il rejoint ta collection. Toutes les 5 captures : un légendaire bonus.`, `Reach ${SEUIL_SHINY} points with your app runs, no screenshot or review needed, and it joins your collection. Every 5 catches: a bonus legendary.`)));
  prix.appendChild(pt);
  z.appendChild(prix);
}
function etatShiny(z, etat) {
  const l = el("div", null, "etatshiny"), n = shinySemaine(lundi());
  l.appendChild(imageShiny(n));
  const tx = el("div", null, "bg-shiny-txt");
  tx.appendChild(el("small", dire("SHINY DE LA SEMAINE", "SHINY OF THE WEEK"), "bg-kicker"));
  tx.appendChild(el("b", nomShiny(n) + " shiny", "bg-shiny-nom"));
  tx.appendChild(
    el(
      "span",
      !etat
        ? dire(`Atteins ${SEUIL_SHINY} points pour le capturer.`, `Reach ${SEUIL_SHINY} points to catch it.`)
        : etat.points >= SEUIL_SHINY
          ? dire("Capturé !", "Caught!")
          : dire(`Encore ${SEUIL_SHINY - etat.points} point(s)`, `${SEUIL_SHINY - etat.points} more point(s)`),
    ),
  );
  l.appendChild(tx);
  z.appendChild(l);
}
/* ===== Profil 1.8 ===== */
const REGIONS = [["Kanto", "Kanto", 1, 8], ["Johto", "Johto", 9, 16], ["Hoenn", "Hoenn", 17, 24], ["Sinnoh", "Sinnoh", 25, 32], ["Unys", "Unova", 33, 42], ["Kalos", "Kalos", 43, 50], ["Galar", "Galar", 51, 60], ["Paldea", "Paldea", 70, 77], ["Hors série", "Special", 61, 69]];
function vueBadges() {
  let z = $("#cbadges");
  if (!z) { z = el("div"); z.id = "cbadges"; compteFen.lastChild.appendChild(z); }
  z.textContent = dire("Chargement…", "Loading…");
  if (!sb || !monId) return;
  palmares().then((g) => {
    const eus = new Set((g[monId] || []).map(numBadge));
    z.textContent = "";
    z.appendChild(el("h3", dire(`Mes badges : ${eus.size} / ${NB_BADGES}`, `My badges: ${eus.size} / ${NB_BADGES}`)));
    z.appendChild(el("p", dire(`Gagne le Bingo d’une semaine (au moins ${SEUIL} points avec l’application) pour obtenir son badge.`, `Win a weekly Bingo (at least ${SEUIL} app points) to get its badge.`)));
    for (const [fr, en, de, a] of REGIONS) {
      const nums = Array.from({ length: a - de + 1 }, (_, i) => de + i), nb = nums.filter((n) => eus.has(n)).length;
      const boitier = el("div", null, "boitier" + (nb == nums.length ? " complet" : ""));
      const t = el("div", null, "btitre");
      t.appendChild(el("b", dire(fr, en)));
      t.appendChild(el("small", `${nb} / ${nums.length}`));
      boitier.appendChild(t);
      const rang = el("div", null, "brang");
      for (const n of nums) {
        const c = el("div", null, eus.has(n) ? "eu" : "");
        const im = imgd(urlBadge(n), "", `${dire(fr, en)} · badge ${n - de + 1}` + (eus.has(n) ? dire(" (obtenu)", " (owned)") : dire(" (à obtenir)", " (missing)")));
        im.loading = "lazy";
        c.appendChild(im);
        rang.appendChild(c);
      }
      boitier.appendChild(rang);
      z.appendChild(boitier);
    }
  });
}
const FINS_GEN = [151, 251, 386, 493, 649, 721, 809];
const compagnon = () => { try { return +localStorage.getItem("kaizo-compagnon") || 0; } catch (e) { return 0; } };
function vueShiny() {
  let z = $("#cshiny");
  if (!z) { z = el("div"); z.id = "cshiny"; compteFen.lastChild.appendChild(z); }
  z.textContent = dire("Chargement…", "Loading…");
  mesCaptures().then((l) => {
    z.textContent = "";
    const semaines = l.filter((c) => !c.bonus).length, especes = new Map(l.map((c) => [c.n, c]));
    const scene = el("div", null, "scene");
    z.appendChild(scene);
    const montrer = (c) => {
      scene.textContent = "";
      if (!c) {
        const cible = imageShiny(shinySemaine(lundi()));
        cible.className = "shiny silhouette";
        cible.alt = dire("Pokémon à capturer", "Pokémon to catch");
        scene.append(cible, el("div", "???", "name"), el("small", dire(`Atteins ${SEUIL_SHINY} points au Bingo pour le révéler.`, `Reach ${SEUIL_SHINY} Bingo points to reveal it.`)));
        return;
      }
      scene.appendChild(imageShiny(c.n));
      scene.appendChild(el("div", `✨ ${nomShiny(c.n)}`, "name"));
      scene.appendChild(el("small", c.bonus ? dire("★ Légendaire bonus", "★ Bonus legendary") : dire("Capturé la semaine du ", "Caught the week of ") + new Date(c.semaine).toLocaleDateString(dire("fr-FR", "en-US"))));
      const actif = compagnon() == c.n;
      scene.appendChild(bouton(actif ? dire("✔ Mon compagnon", "✔ My partner") : dire("Choisir comme compagnon", "Make it my partner"), () => {
        try { localStorage.setItem("kaizo-compagnon", c.n); } catch (e) {}
        montrer(c);
      }));
    };
    montrer(especes.get(compagnon()) || l[l.length - 1]);
    const stats = el("div", null, "sstats");
    for (const [v, t] of [[l.length, dire("shiny", "shinies")], [l.filter((c) => c.bonus).length, dire("légendaires bonus", "bonus legendaries")], [especes.size, dire("espèces", "species")]]) {
      const d = el("div");
      d.append(el("strong", String(v)), el("small", t));
      stats.appendChild(d);
    }
    z.appendChild(stats);
    const jauge = el("div", null, "jauge");
    for (let i = 0; i < 5; i++) jauge.appendChild(el("i", null, i < semaines % 5 ? "on" : ""));
    jauge.appendChild(el("span", "★"));
    z.append(el("small", dire(`Encore ${5 - (semaines % 5)} capture(s) avant un légendaire bonus`, `${5 - (semaines % 5)} more catch(es) until a bonus legendary`)), jauge);
    z.appendChild(el("h3", dire("Ma boîte", "My box")));
    FINS_GEN.forEach((fin, g) => {
      const debut = g ? FINS_GEN[g - 1] + 1 : 1, miens = [...especes.values()].filter((c) => c.n >= debut && c.n <= fin).sort((a, b) => a.n - b.n);
      const bloc = el("div", null, "boitier");
      const t = el("div", null, "btitre");
      t.append(el("b", dire(`Génération ${g + 1}`, `Generation ${g + 1}`)), el("small", `${miens.length} / ${fin - debut + 1}`));
      const barre = el("div", null, "bar"), plein = el("span");
      plein.style.width = (miens.length / (fin - debut + 1)) * 100 + "%";
      barre.appendChild(plein);
      bloc.append(t, barre);
      if (miens.length) {
        const gr = el("div", null, "shinies");
        for (const c of miens) {
          const d = carteShiny(c);
          d.tabIndex = 0;
          d.setAttribute("role", "button");
          d.onclick = () => { montrer(c); scene.scrollIntoView({ block: "nearest" }); };
          d.onkeydown = (e) => {
            if (e.key == "Enter" || e.key == " ") {
              e.preventDefault();
              d.onclick();
            }
          };
          gr.appendChild(d);
        }
        bloc.appendChild(gr);
      }
      z.appendChild(bloc);
    });
  });
}
/* runs publiées : un onglet de « Mes runs » */
{
  const rt = el("p", null, "onglets");
  rt.id = "rtabs";
  const choisirRuns = (v) => {
    $("#runs").classList.toggle("publiees", v == "pub");
    rt.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.v == v));
  };
  for (const [v, fr, en] of [["local", "Mon carnet", "My logbook"], ["pub", "Publiées", "Published"]]) {
    const b = bouton(dire(fr, en), () => choisirRuns(v));
    b.dataset.v = v;
    rt.appendChild(b);
  }
  $("#runs .banner").after(rt, $("#cpubs"));
  rt.hidden = !monId;
  choisirRuns("local");
  /* en-tête du compte et sections repliables */
  const replier = (titre, ...elements) => {
    const d = el("details", null, "pli");
    d.appendChild(el("summary", titre));
    d.append(...elements);
    return d;
  };
  const fiche = $("#cprofil"), place = document.createTextNode("");
  fiche.before(place);
  place.replaceWith(replier(dire("Informations facultatives", "Optional information"), fiche));
  const zone = $("#cplus");
  for (const h of [...zone.querySelectorAll("h3")]) {
    const suite = [];
    for (let n = h.nextElementSibling; n && n.tagName != "H3" && n.tagName != "DETAILS"; n = n.nextElementSibling) suite.push(n);
    h.replaceWith(replier(h.textContent, ...suite));
  }
}
/* 1.8.1 : profil visible d’un coup d’œil, actions en bas */
{
  const pli = $("#cprofil").closest("details");
  if (pli) pli.replaceWith($("#cprofil"));
  const enregistrer = $("#cprofil button[type=submit]");
  enregistrer.setAttribute("form", "cprofil");
  const bas = el("div", null, "cbas");
  bas.append(enregistrer, $("#cout"));
  $("#cuser").appendChild(bas);
}
/* ===== 1.9 : guide complet, accueil et historique replié ===== */
{
  const en = document.documentElement.lang == "en", k = en ? 1 : 0;
  const GUIDE = [
    {
      id: "g-jouer",
      titre: ["Démarrer une run", "Start a run"],
      lignes: [
        ["Choisis ton jeu en haut de la page.", "Choose your game at the top of the page."],
        ["Dans « Nouvelle run », entre le nom de ton Pokémon et prends-le dans les suggestions.", "In New run, type your Pokémon and pick it from the suggestions."],
        ["Clique sur « Boss battu » après chaque victoire. Le chrono suit ta durée.", "Click Boss beaten after each win. The timer tracks your time."],
      ],
    },
    {
      id: "g-fin",
      titre: ["Quand la run se termine", "When the run ends"],
      lignes: [
        ["Clique sur « Mon Pokémon est tombé ».", "Click My Pokémon fainted."],
        ["Complète la fiche (lieu, dresseur, adversaire) puis ajoute-la au classement.", "Fill in the sheet (place, trainer, opponent) and add it to the ranking."],
        ["Pour noter une ancienne run, utilise « Noter une run à la main ».", "For an old run, use Add a run manually."],
        ["« Abandonner cette run » l’efface sans créer de fiche.", "Abandon this run clears it without a sheet."],
      ],
    },
    {
      id: "g-compte",
      titre: ["Créer un compte (facultatif)", "Create an account (optional)"],
      lignes: [
        ["Le carnet marche sans compte. Le compte sert à la Communauté.", "The tracker works without an account. An account is for the Community."],
        ["Clique sur « Connexion / Inscription » en haut à gauche, choisis un pseudo, puis confirme ton email (regarde aussi les indésirables).", "Click Sign in / Sign up at the top left, pick a nickname, then confirm your email (check spam too)."],
        ["Mot de passe oublié : le lien est sous le formulaire.", "Forgotten password: the link is under the form."],
      ],
    },
    {
      id: "g-partage",
      titre: ["Partager ses runs", "Share your runs"],
      lignes: [
        ["Dans « Mes runs », ouvre une fiche puis clique sur « Publier » (dès le premier boss battu).", "In My runs, open a card and click Publish (from the first boss beaten)."],
        ["5 runs publiées par jeu au maximum. Tu les retrouves dans l’onglet « Publiées ».", "Up to 5 published runs per game. Find them in the Published tab."],
        ["« Partager la fiche » crée une image à envoyer à tes amis.", "Share this card creates an image to send to friends."],
        ["L’onglet Communauté montre le classement, Membres les autres joueurs.", "The Community tab shows the leaderboard, Members the other players."],
      ],
    },
    {
      id: "g-bingo",
      titre: ["Bingo Kaizo", "Kaizo Bingo"],
      lignes: [
        ["Une nouvelle grille chaque lundi. Termine tes runs avec l’application : elles remplissent la grille automatiquement.", "A new grid every Monday. Finish your runs with the app: they fill the grid automatically."],
        ["6 points : tu captures le Pokémon shiny de la semaine.", "6 points: you catch the week’s shiny Pokémon."],
        ["Badge d’arène : meilleur score de la semaine, 10 points au minimum, avec des runs envoyées par l’application. Aucune validation manuelle.", "Gym badge: best score of the week, at least 10 points, with runs sent by the app. No manual review."],
        ["Badges, shiny et carte de dresseur sont dans ton compte.", "Badges, shinies and the trainer card are in your account."],
      ],
    },
    {
      id: "g-sauvegarde",
      titre: ["Retrouver et protéger ses runs", "Find and protect your runs"],
      lignes: [
        ["Mes runs contient tes fiches, à ouvrir d’un clic, et le cimetière.", "My runs holds your sheets, one click to open, and the graveyard."],
        ["Stats montre ta progression, et Hall of Fame tes victoires.", "Stats shows your progress, and Hall of Fame your wins."],
        ["Dans Mes runs, « Tout sauvegarder » crée un fichier à conserver.", "In My runs, Back up everything creates a file to keep."],
        ["Ce même écran permet de le restaurer.", "The same screen restores it."],
      ],
    },
    {
      id: "g-aide",
      titre: ["Aide", "Help"],
      lignes: [
        ["Une question ou un bug ? Utilise l’onglet Contact. La réponse s’affiche au même endroit.", "A question or a bug? Use the Contact tab. The reply shows up there."],
        ["Une run te paraît fausse ? Ouvre son récap et signale-la.", "A run looks fake? Open its recap and report it."],
      ],
    },
  ];
  const APP_GUIDE = [
    {
      id: "ga-install",
      titre: ["Installer et lancer", "Install and start"],
      lignes: [
        ["Télécharge l’application Windows dans la page Application (Windows 10/11, 64 bits).", "Download the Windows app from the App page (Windows 10/11, 64-bit)."],
        ["Lance Kaizo Atlas Compagnon : une fenêtre compacte s’ouvre, en français ou en anglais.", "Start Kaizo Atlas Companion: a compact window opens, in French or English."],
        ["Connecte-toi avec ton compte Kaizo Atlas : l’application utilise le même compte que le site.", "Sign in with your Kaizo Atlas account: the app uses the same account as the site."],
        ["Au premier lancement, choisis le dossier de ton tracker avec « Dossier… » : l’application lit le dossier choisi, où qu’il soit.", "On first launch, choose your tracker folder with “Folder…”: the app reads the folder you pick, wherever it is."],
      ],
    },
    {
      id: "ga-compte",
      titre: ["Compte et mode streamer", "Account and streamer mode"],
      lignes: [
        ["Un compte Kaizo Atlas est obligatoire pour utiliser l’application. Crée-le sur le site si besoin.", "A Kaizo Atlas account is required to use the app. Create one on the site if needed."],
        ["L’application affiche ton pseudo, jamais ton email. La session reste ouverte entre deux lancements.", "The app shows your nickname, never your email. Your session stays signed in between launches."],
        ["Mode streamer : l’email est remplacé par le pseudo et les chemins Windows sont masqués dans l’historique.", "Streamer mode: your email is replaced by your nickname and Windows paths are hidden in the history."],
        ["Les détails du compte et les erreurs réseau restent dans un fichier local compagnon.log.", "Account details and network errors stay in a local compagnon.log file."],
      ],
    },
    {
      id: "ga-tracker",
      titre: ["Surveiller le tracker", "Watch the tracker"],
      lignes: [
        ["L’application lit le dossier du tracker que tu lui indiques, où qu’il soit, sans jamais modifier ses fichiers.", "The app reads the tracker folder you point it to, wherever it is, and never changes its files."],
        ["Les runs déjà présentes avant la surveillance sont ignorées : seules les nouvelles runs comptent.", "Runs already present before watching starts are ignored: only new runs count."],
        ["Une run en cours s’affiche avec le Pokémon de départ, le niveau, le talent, la nature et les attaques.", "A current run shows the starter Pokémon, level, ability, nature and moves."],
        ["À chaque fin de run, la fiche se vide et attend la nouvelle partie. Un menu déroulant en haut choisit le jeu suivi dans le tracker : Pokémon Platine ou Or HeartGold / Argent SoulSilver. Au choix du dossier, l’application reconnaît aussi le jeu.", "At the end of each run, the card clears and waits for the next game. A drop-down menu at the top chooses the game followed in the tracker: Pokémon Platinum or HeartGold / SoulSilver. When you pick a folder, the app also detects the game."],
      ],
    },
    {
      id: "ga-direct",
      titre: ["Affichage en direct avec BizHawk", "Live view with BizHawk"],
      lignes: [
        ["Pour voir niveau, PV, stats, IV, attaques, talent, nature et boss en direct, clique sur « Activer le direct » dans l’application : le script kaizo_compagnon_live.lua se charge tout seul dans BizHawk au démarrage avec ton tracker.", "To see level, HP, stats, IVs, moves, ability, nature and bosses live, click “Enable live” in the app: the kaizo_compagnon_live.lua script loads by itself in BizHawk at startup with your tracker."],
        ["Un clic active le direct, un autre clic le désactive, sans relancer BizHawk ni le tracker. Si BizHawk n’est pas lancé, l’application demande de le lancer avec ton tracker, puis active le direct dès son démarrage.", "One click turns live on, another click turns it off, without restarting BizHawk or the tracker. If BizHawk is not running, the app asks you to start it with your tracker, then turns live on as soon as it starts."],
        ["La méthode manuelle reste possible : dans BizHawk, ouvre la Lua Console (menu Tools / Outils), puis File → Open script… et choisis kaizo_compagnon_live.lua dans le dossier lua de l’application.", "The manual method still works: in BizHawk, open the Lua Console (Tools menu), then File → Open script… and choose kaizo_compagnon_live.lua in the app’s lua folder."],
        ["Laisse ton tracker ouvert à côté : le script lit la mémoire et écrit un état mis à jour chaque seconde.", "Keep your tracker open next to it: the script reads memory and writes a state refreshed every second."],
        ["Le voyant « En direct depuis BizHawk » s’allume. Sans fichier frais, l’application revient aux valeurs du tracker.", "The “Live from BizHawk” indicator turns on. Without a fresh file, the app falls back to tracker values."],
        ["Le direct BizHawk lit la mémoire de Pokémon Platine, Or HeartGold et Argent SoulSilver : niveau, PV, stats, IV, attaques, talent, nature, badges et boss (admin, Ligue, Blue, Red).", "The BizHawk live view reads Pokémon Platinum, HeartGold and SoulSilver memory: level, HP, stats, IVs, moves, ability, nature, badges and bosses (admins, League, Blue, Red)."],
      ],
    },
    {
      id: "ga-envoi",
      titre: ["Envoi automatique des runs", "Automatic run sending"],
      lignes: [
        ["Quand une run se termine (défaite ou victoire), l’application lit savedData/classement.txt et .pastlog.", "When a run ends (loss or win), the app reads savedData/classement.txt and .pastlog."],
        ["Elle envoie la run sur ton compte Kaizo Atlas en moins d’une seconde, même si tu joues encore.", "It sends the run to your Kaizo Atlas account in under a second, even while you keep playing."],
        ["Sur le site, va dans « Mes runs » : la run apparaît seule grâce à la synchronisation automatique, sans clic.", "On the site, go to “My runs”: the run appears by itself through automatic sync, with no click."],
        ["Aucun bouton de simulation : seules les vraies runs du tracker sont envoyées.", "No simulation button: only real runs from the tracker are sent."],
      ],
    },
    {
      id: "ga-donnees",
      titre: ["Données lues et confidentialité", "Data read and privacy"],
      lignes: [
        ["Fichiers lus : classement.txt, .pastlog, .trackerdata, *.nds.log, attempts/*.txt et le fichier temporaire du script Lua.", "Files read: classement.txt, .pastlog, .trackerdata, *.nds.log, attempts/*.txt and the Lua script’s temporary file."],
        ["L’application n’écrit jamais dans le dossier du tracker et ne modifie pas le jeu.", "The app never writes to the tracker folder and does not change the game."],
        ["Le suivi local du site reste sans compte. L’application demande juste un compte pour envoyer les runs.", "Local tracking on the site still needs no account. The app only asks for an account to send runs."],
      ],
    },
    {
      id: "ga-aide",
      titre: ["Dépannage et limites", "Troubleshooting and limits"],
      lignes: [
        ["Dossier introuvable : clique sur « Dossier… » et choisis le dossier de ton tracker.", "Folder not found: click “Folder…” and choose your tracker folder."],
        ["Connexion refusée : vérifie l’email, le mot de passe et la confirmation d’email sur le site.", "Sign-in refused: check your email, password and email confirmation on the site."],
        ["Direct absent : recharge le script Lua dans BizHawk après une mise à jour de l’application.", "Live view missing: reload the Lua script in BizHawk after an app update."],
        ["Mise à jour : le bouton « Vérifier les mises à jour » en bas de l’application lance la recherche tout de suite.", "Updates: the “Check for updates” button at the bottom of the app starts the check right away."],
        ["La fenêtre « Version » affiche seulement la version installée et la version précédente.", "The “Version” window shows only the installed version and the previous version."],
        ["Pendant le téléchargement, une fenêtre au style de l’application montre une barre de chargement, puis les nouveautés et un bouton « Installer et redémarrer ».", "While downloading, a window in the app’s style shows a loading bar, then what’s new and an “Install and restart” button."],
        ["Jeux gérés : Pokémon Platine et Or HeartGold / Argent SoulSilver. La durée n’est remplie que si l’application tourne depuis le début de la run.", "Supported games: Pokémon Platinum and HeartGold / SoulSilver. Duration is only filled if the app runs from the start of the run."],
      ],
    },
  ];
  const construireGuide = (panneau, sections, apercu) => {
    const layout = el("div", null, "g-layout"),
      grid = el("div", null, "g-grid");
    if (apercu) {
      const shot = el("figure", null, "g-shot box g-card"),
        im = el("img");
      im.src = en ? "assets/app-preview-run-en.png" : "assets/app-preview-run.png";
      im.alt = en ? "Kaizo Atlas Companion main window" : "Fenêtre principale de Kaizo Atlas Compagnon";
      im.loading = "lazy";
      shot.append(
        im,
        el("figcaption", en ? "Live run card: boss progress, stats, IVs and moves." : "Fiche de run en direct : boss, stats, IV et attaques."),
      );
      grid.appendChild(shot);
    }
    sections.forEach((sec, i) => {
      const num = String(i + 1).padStart(2, "0");
      const card = el("article", null, "box g-card");
      card.id = sec.id;
      const head = el("div", null, "g-head");
      head.append(el("span", num, "g-num"), el("h3", sec.titre[k]));
      card.appendChild(head);
      const ol = el("ol", null, "g-steps");
      sec.lignes.forEach((l) => ol.appendChild(el("li", l[k])));
      card.appendChild(ol);
      grid.appendChild(card);
    });
    layout.append(grid);
    panneau.appendChild(layout);
  };
  const panneauSite = $("#gpanel-site"),
    panneauApp = $("#gpanel-app");
  if (panneauSite) construireGuide(panneauSite, GUIDE);
  if (panneauApp) {
    const intro = el("div", null, "box g-intro"),
      txt = el("div", null, "g-intro-txt"),
      quick = el("div", null, "g-quick");
    txt.append(
      el("span", en ? "PC companion" : "Compagnon PC", "g-kicker"),
      el("h3", en ? "Kaizo Atlas Companion" : "Kaizo Atlas Compagnon"),
      el(
        "p",
        en
          ? "The desktop app watches your tracker folder, shows the current run live with BizHawk and sends finished runs to your Kaizo Atlas account. Supported games: Pokémon Platinum and HeartGold / SoulSilver. Download available on the App page."
          : "L’application de bureau surveille le dossier de ton tracker, affiche la run en direct avec BizHawk et envoie les runs terminées sur ton compte Kaizo Atlas. Jeux gérés : Pokémon Platine et Or HeartGold / Argent SoulSilver. Téléchargement disponible sur la page Application.",
      ),
    );
    const lienApp = el("a", en ? "App page" : "Page Application");
    lienApp.href = "#application";
    quick.append(lienApp);
    intro.append(txt, quick);
    panneauApp.appendChild(intro);
    construireGuide(panneauApp, APP_GUIDE, true);
  }
  const tabSite = $("#g-tab-site"),
    tabApp = $("#g-tab-app");
  const activerOnglet = (app) => {
    if (!tabSite || !tabApp || !panneauSite || !panneauApp) return;
    tabSite.classList.toggle("on", !app);
    tabApp.classList.toggle("on", app);
    tabSite.setAttribute("aria-selected", String(!app));
    tabApp.setAttribute("aria-selected", String(app));
    panneauSite.hidden = app;
    panneauApp.hidden = !app;
  };
  if (tabSite && tabApp) {
    tabSite.addEventListener("click", () => activerOnglet(false));
    tabApp.addEventListener("click", () => activerOnglet(true));
    document.querySelectorAll("[data-guide-app]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        if (location.hash !== "#guide") location.hash = "guide";
        activerOnglet(true);
        setTimeout(() => {
          const sec = $("#guide");
          if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 0);
      }),
    );
  }
  /* Page Application : présentation du compagnon PC */
  {
    const sec = $("#application");
    if (sec) {
    const APP_DL_URL =
      "https://github.com/Kaizo-Atlas/kaizo-atlas/releases/download/v0.3.4/Kaizo-Atlas-Compagnon-Setup-0.3.4.exe";
    const hero = el("div", null, "box app-hero"),
      top = el("div", null, "app-top"),
      logo = el("img", null, "app-logo"),
      txt = el("div", null, "app-txt");
    logo.src = "assets/logo.webp";
    logo.alt = "Kaizo Atlas";
    logo.width = 160;
    txt.append(el("span", en ? "PC companion" : "Compagnon PC", "app-kicker"));
    txt.append(el("h3", en ? "Your run tracking, live on your PC" : "Ton suivi de run, sur ton PC"));
    txt.append(
      el(
        "p",
        en
          ? "Kaizo Atlas Companion watches your tracker folder, shows your Pokémon live with BizHawk and sends finished runs to your account. It never writes to the tracker folder or changes the game. Supported games: Pokémon Platinum and HeartGold / SoulSilver."
          : "Kaizo Atlas Compagnon surveille le dossier de ton tracker, affiche ton Pokémon en direct avec BizHawk et envoie les runs terminées sur ton compte. Il n’écrit jamais dans le dossier du tracker et ne modifie pas le jeu. Jeux gérés : Pokémon Platine et Or HeartGold / Argent SoulSilver.",
      ),
    );
    const pills = el("div", null, "app-pills");
    ["Windows", "BizHawk", "FR / EN", en ? "Windows 10/11 64-bit" : "Windows 10/11 64 bits"].forEach((t) =>
      pills.appendChild(el("span", t)),
    );
    txt.appendChild(pills);
    top.append(logo, txt);
    hero.appendChild(top);
    const dl = el("div", null, "app-dl"),
      btn = el("a", en ? "Download for Windows (64-bit)" : "Télécharger pour Windows (64 bits)", "btn-dl");
    btn.href = APP_DL_URL;
    dl.appendChild(btn);
    dl.appendChild(
      el(
        "small",
        en
          ? "Version 0.3.4 · Windows 10/11 64-bit"
          : "Version 0.3.4 · Windows 10/11 64 bits",
      ),
    );
    const lienGuide = el("a", en ? "Read the app guide" : "Voir le guide de l’application");
    lienGuide.href = "#guide";
    lienGuide.setAttribute("data-guide-app", "");
    dl.appendChild(lienGuide);
    hero.appendChild(dl);
    sec.appendChild(hero);
    const feats = [
      [
        en ? "Live tracking" : "Suivi en direct",
        en
          ? "Level, HP, stats, IVs, moves, ability, nature and bosses, updated every second with the BizHawk bridge (Pokémon Platinum, HeartGold and SoulSilver)."
          : "Niveau, PV, stats, IV, attaques, talent, nature et boss, mis à jour chaque seconde avec le pont BizHawk (Pokémon Platine, Or HeartGold et Argent SoulSilver).",
      ],
      [
        en ? "Automatic two-way sync" : "Synchronisation automatique",
        en
          ? "When a run ends, the app sends it to your account. The site and the app sync both ways without clicking, and without overwriting the other side."
          : "Quand une run se termine, l’application l’envoie sur ton compte. Le site et l’application se synchronisent dans les deux sens sans clic, sans écraser l’autre côté.",
      ],
      [
        en ? "Streamer mode" : "Mode streamer",
        en
          ? "Email replaced by your nickname, Windows paths hidden and technical details kept in a local log file."
          : "Email remplacé par ton pseudo, chemins Windows masqués et détails techniques gardés dans un fichier local.",
      ],
      [
        en ? "Light and safe" : "Léger et sûr",
        en
          ? "A small Lua script for BizHawk, no changes in the game or tracker, and French / English interface."
          : "Un petit script Lua pour BizHawk, aucune modification du jeu ni du tracker, et interface française / anglaise.",
      ],
    ];
    const grille = el("div", null, "app-features");
    feats.forEach(([titre, texte], i) => {
      const f = el("div", null, "box app-feat");
      f.append(el("span", String(i + 1).padStart(2, "0"), "app-num"), el("h3", titre), el("p", texte));
      grille.appendChild(f);
    });
    sec.appendChild(grille);
    const titreApercu = el("h3", en ? "Preview" : "Aperçu", "app-section-title");
    sec.appendChild(titreApercu);
    const galerie = el("div", null, "app-gallery");
    [
      [en ? "assets/app-preview-run-en.png" : "assets/app-preview-run.png", en ? "Main run card" : "Fiche de run", en ? "Boss progress, live HP, stats, IVs and moves." : "Progression des boss, PV en direct, stats, IV et attaques."],
      [en ? "assets/app-preview-direct-en.png" : "assets/app-preview-direct.png", en ? "Live setup" : "Activation du direct", en ? "The steps to load the Lua script in BizHawk." : "Les étapes pour charger le script Lua dans BizHawk."],
    ].forEach(([src, titre, legende]) => {
      const fig = el("figure", null, "box app-shot"),
        im = el("img");
      im.src = src;
      im.alt = titre;
      im.loading = "lazy";
      fig.append(im, el("figcaption", null, ""));
      fig.lastChild.append(el("b", titre), el("small", legende));
      galerie.appendChild(fig);
    });
    sec.appendChild(galerie);
    }
  }
  /* accueil à la première visite */
  let nouveau = false;
  try {
    nouveau = !localStorage.getItem("kaizo-bienvenue") && !Object.keys(localStorage).some((c) => c.startsWith("sb-") || /^kaizo-(rfvf|emeraude|platine|hgss|nb|n2b2|xy|rosa|usul)$/.test(c));
  } catch (e) {}
  if (nouveau) {
    const a = el("div", null, "box");
    a.id = "accueil";
    const fini = () => { try { localStorage.setItem("kaizo-bienvenue", "1"); } catch (e) {} a.remove(); };
    a.appendChild(el("h3", dire("Bienvenue sur Kaizo Atlas !", "Welcome to Kaizo Atlas!")));
    a.appendChild(el("p", dire("Note tes runs Kaizo IronMON et suis jusqu’où tu vas. Aucun compte n’est nécessaire pour commencer.", "Track your Kaizo IronMON runs and see how far you get. No account needed to start.")));
    const p = el("p", null, "duo");
    p.append(
      bouton(dire("Noter ma première run", "Record my first run"), () => { fini(); $("#manual").click(); }),
      bouton(dire("Voir le guide", "Read the guide"), () => { fini(); location.hash = "guide"; }),
      bouton(dire("Fermer", "Close"), fini),
    );
    a.appendChild(p);
    $("#jouer .banner").after(a);
  }
}
/* ===== Version 3.0 : page de profil ===== */
function majAvatarEntete() {
  const bt = $("#bcompte");
  if (!bt) return;
  let bav = $("#bavatar");
  if (!bav) {
    bav = document.createElement("span");
    bav.id = "bavatar";
    bt.prepend(bav);
  }
  const u = utilisateurCourant;
  bav.hidden = !u;
  bav.textContent = "";
  if (!u) return;
  const im = document.createElement("img");
  im.alt = "";
  im.onerror = () => im.remove();
  im.src = maPhoto || SD + avatar() + ".png";
  bav.appendChild(im);
}
let profilOccupe = false;
async function profilPage() {
  const z = $("#profil-contenu");
  if (!z || profilOccupe) return;
  const u = utilisateurCourant;
  if (!u) {
    z.textContent = "";
    const c = el("div", null, "box pr-vide");
    c.appendChild(el("h3", dire("Ton profil t’attend", "Your profile is waiting")));
    c.appendChild(
      el(
        "p",
        dire("Connecte-toi pour retrouver ton pseudo, ta progression, tes badges et tes runs publiées.", "Sign in to find your nickname, progress, badges and published runs."),
      ),
    );
    c.appendChild(
      bouton(dire("Se connecter", "Sign in"), () => {
        ouvrirFen(compteFen);
        charger();
      }),
    );
    z.appendChild(c);
    return;
  }
  profilOccupe = true;
  try {
    if (!(await charger())) {
      z.textContent = dire("Profil indisponible pour le moment.", "Profile unavailable right now.");
      return;
    }
    monId = u.id;
    await chargerPhoto(u.id);
    const [{ data: prof }, admin] = await Promise.all([
      sb.from("profiles").select("username,created_at").eq("id", u.id).maybeSingle(),
      equipe(u.id).catch(() => false),
    ]);
    const pseudo = (prof && prof.username) || $("#cpseudo").textContent || dire("Dresseur", "Trainer");
    const meta = u.user_metadata || {};
    const dateInscrit = prof && prof.created_at ? new Date(prof.created_at) : u.created_at ? new Date(u.created_at) : null;
    let totalRuns = 0, wins = 0, bestN = 0, bestTotal = 1, bestJeu = "";
    for (const k of ORDRE) {
      let l = [];
      try {
        const v = JSON.parse(localStorage.getItem("kaizo-" + k));
        if (Array.isArray(v)) l = v;
      } catch (e) {}
      const t = G[k] ? G[k].b.split(",").length : 0;
      totalRuns += l.length;
      l.forEach((r) => {
        const n = Math.max(0, +((r && r.n) || 0));
        if (t && n >= t) wins++;
        if (n > bestN) { bestN = n; bestTotal = t || 1; bestJeu = G[k] ? G[k].nom : k; }
      });
    }
    const semBadges = ((await palmares()) || {})[u.id] || [];
    const badges = [];
    const vusBadge = new Set();
    [...semBadges].sort().forEach((w) => {
      const n = numBadge(w);
      if (!vusBadge.has(n)) { vusBadge.add(n); badges.push({ n, w }); }
    });
    const shinies = (await mesCaptures()).filter((c) => !c.bonus);
    let pubs = [];
    try {
      const r = await sb.from("runs").select("*").eq("user_id", u.id).order("bosses_defeated", { ascending: false }).limit(6);
      if (!r.error && Array.isArray(r.data)) pubs = r.data;
    } catch (e) {}
    z.textContent = "";
    const hero = el("div", null, "box pr-hero");
    hero.appendChild(el("div", null, "pr-cover"));
    const top = el("div", null, "pr-top");
    const av = el("div", null, "pr-avatar" + (maPhoto ? " photo" : ""));
    av.appendChild(imgd(maPhoto || SD + avatar() + ".png", maPhoto ? "" : "sprite", pseudo));
    top.appendChild(av);
    const idz = el("div", null, "pr-id");
    idz.appendChild(el("span", dire("PROFIL DRESSEUR", "TRAINER PROFILE"), "pr-kicker"));
    idz.appendChild(el("h3", pseudo));
    const bl = el("div", null, "pr-badges");
    bl.appendChild(pastille(u.id));
    bl.appendChild(badgeBingo(u.id));
    idz.appendChild(bl);
    const infos = [];
    if (dateInscrit && !isNaN(dateInscrit.getTime()))
      infos.push(dire("Membre depuis le ", "Member since ") + dateInscrit.toLocaleDateString(dire("fr-FR", "en-US"), { day: "numeric", month: "long", year: "numeric" }));
    if (meta.country) {
      let pays = meta.country;
      try { pays = new Intl.DisplayNames([dire("fr", "en")], { type: "region" }).of(meta.country) || meta.country; } catch (e) {}
      infos.push(pays);
    }
    if (meta.age) infos.push(meta.age + " " + dire("ans", "years"));
    idz.appendChild(el("p", infos.join(" · "), "pr-meta"));
    top.appendChild(idz);
    const actions = el("div", null, "pr-actions");
    actions.append(
      bouton(dire("Réglages du compte", "Account settings"), () => {
        ouvrirFen(compteFen);
        choisir("profil");
      }),
      bouton(dire("Ma carte de dresseur", "My trainer card"), () => {
        ouvrirFen(compteFen);
        choisir("carte");
      }),
    );
    top.appendChild(actions);
    hero.appendChild(top);
    z.appendChild(hero);
    const stats = el("div", null, "pr-stats");
    [
      [String(totalRuns), dire("Runs notées", "Recorded runs")],
      [String(wins), dire("Victoires Kaizo", "Kaizo wins")],
      [bestN ? `${bestN} / ${bestTotal}` : "–", dire("Meilleur run", "Best run") + (bestJeu ? " · " + nomJeuDB(ORDRE.find((k) => G[k] && G[k].nom == bestJeu) || "platine") : "")],
      [String(badges.length), dire("Badges Bingo", "Bingo badges")],
      [String(shinies.length), "Shiny"],
    ].forEach(([v, t]) => {
      const c = el("div", null, "box pr-stat");
      c.append(el("strong", v), el("span", t));
      stats.appendChild(c);
    });
    z.appendChild(stats);
    const grille = el("div", null, "pr-grid");
    const carteBox = el("div", null, "box pr-card");
    carteBox.appendChild(el("span", dire("CARTE DE DRESSEUR", "TRAINER CARD"), "pr-kicker"));
    const dc = el("div", null, "pr-tcard");
    const mini = el("div", null, "pr-tcard-art");
    mini.appendChild(imgd(maPhoto || SD + avatar() + ".png", maPhoto ? "photo" : "sprite", pseudo));
    dc.appendChild(mini);
    const dct = el("div");
    dct.appendChild(el("b", pseudo));
    dct.appendChild(pastille(u.id));
    dct.appendChild(el("small", `${wins} ${dire("victoire(s) Kaizo", "Kaizo win(s)")} · ${bestN} / ${bestTotal} ${dire("boss au record", "best boss record")}`));
    dc.appendChild(dct);
    carteBox.appendChild(dc);
    carteBox.appendChild(
      bouton(dire("Ouvrir ma carte complète", "Open my full card"), () => {
        ouvrirFen(compteFen);
        choisir("carte");
      }),
    );
    grille.appendChild(carteBox);
    const pubBox = el("div", null, "box pr-card");
    pubBox.appendChild(el("span", dire("DERNIÈRES RUNS PUBLIÉES", "LATEST PUBLISHED RUNS"), "pr-kicker"));
    if (!pubs.length) {
      pubBox.appendChild(el("p", dire("Aucune run publiée pour le moment. Publie une run depuis Mes runs pour la montrer ici.", "No published run yet. Publish one from My runs to show it here."), "pr-empty"));
    } else {
      const liste = el("div", null, "pr-runs");
      pubs.forEach((x) => {
        const l = el("div", null, "pr-run");
        l.tabIndex = 0;
        l.setAttribute("role", "button");
        const k = spriteId(x.pokemon);
        if (k) l.appendChild(imgd(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${k}.png`, "", String(x.pokemon)));
        const tx = el("div");
        tx.appendChild(el("b", loc() == "en" ? nomEN(x.pokemon) || x.pokemon : x.pokemon));
        tx.appendChild(el("small", `${nomJeuDB(x.game)} · ${+x.bosses_defeated || 0} / ${nbBoss(x.game) || "?"} boss`));
        l.appendChild(tx);
        l.appendChild(el("span", x.status == "completed" ? "🏆" : `${+x.bosses_defeated || 0}`));
        const open = () => voirRun(x, () => pseudo);
        l.onclick = open;
        l.onkeydown = (e) => { if (e.key == "Enter" || e.key == " ") { e.preventDefault(); open(); } };
        liste.appendChild(l);
      });
      pubBox.appendChild(liste);
    }
    grille.appendChild(pubBox);
    z.appendChild(grille);
    const coll = el("div", null, "box pr-card pr-coll");
    const cb = el("div", null, "pr-coll-badges");
    cb.appendChild(el("span", dire("BADGES BINGO", "BINGO BADGES"), "pr-kicker"));
    if (!badges.length) cb.appendChild(el("p", dire("Gagne une semaine de Bingo avec l’application pour obtenir ton premier badge.", "Win a Bingo week with the app to get your first badge."), "pr-empty"));
    else {
      const gb = el("div", null, "pr-mini-grid");
      badges.slice(0, 16).forEach((b) => gb.appendChild(imgd(imageBadge(b.w), "", dire("Badge Bingo", "Bingo badge") + " " + b.n)));
      cb.appendChild(gb);
    }
    const cs = el("div", null, "pr-coll-shiny");
    cs.appendChild(el("span", dire("SHINY", "SHINIES"), "pr-kicker"));
    if (!shinies.length) cs.appendChild(el("p", dire("Atteins 6 points au Bingo avec l’application pour capturer ton premier shiny.", "Reach 6 Bingo points with the app to catch your first shiny."), "pr-empty"));
    else {
      const gs = el("div", null, "pr-mini-grid");
      shinies.slice(0, 12).forEach((c) => gs.appendChild(imageShiny(c.n)));
      cs.appendChild(gs);
    }
    coll.append(cb, cs);
    z.appendChild(coll);
  } catch (e) {
    z.textContent = dire("Profil indisponible pour le moment.", "Profile unavailable right now.");
  } finally {
    profilOccupe = false;
  }
}
window.addEventListener("hashchange", () => {
  if (location.hash == "#profil") profilPage();
});

/* ===== Version 3.0 : journal du site et de l’application ===== */
const V_SITE = [
  {
    v: "3.0",
    date: "02/01/2027",
    actuel: true,
    items: [
      ["Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.3.4, avec son installeur et la mise à jour automatique.", "Windows app update: Kaizo Atlas Companion 0.3.4, with its installer and automatic updates."],
      ["Correction des IV sur les fiches de run : les stats de base du randomizer sont actualisées à chaque nouvelle run ou changement de jeu, au lieu de rester en cache.", "Fixed IVs on run cards: randomizer base stats now refresh for each new run or game change, instead of staying in cache."],
      ["Le fichier .nds.log le plus récent est choisi et les logs du randomizer sont lus plus souplement.", "The most recent .nds.log file is picked and randomizer logs are parsed more flexibly."],
      ["Les stats et les IV d’une run terminée sont lus dans le fichier .pastlog quand le direct BizHawk n’a rien vu.", "Stats and IVs of a finished run are read from the .pastlog file when BizHawk live view saw nothing."],
      ["Les stats vues en direct sont oubliées au changement de jeu, et les runs envoyées contiennent leurs stats et leurs IV même sans direct.", "Live stats are cleared when changing game, and submitted runs include their stats and IVs even without live view."],
      ["Nouveau design du site calé sur le logo : violet cosmique, argent et rouge, titres gravés, cartes retravaillées et fond étoilé.", "New site design based on the logo: cosmic purple, silver and red, engraved headings, reworked cards and a starry background."],
      ["Thèmes sombre et clair retravaillés : boutons, champs et fenêtres plus lisibles, avec une mise en page adaptée aux petits écrans.", "Dark and light themes reworked: clearer buttons, fields and windows, with a layout suited to small screens."],
      ["Nouvel en-tête avec une bannière de sortie de l’application : versions du site et de l’application, badge BÊTA et bouton de téléchargement.", "New header with an app release banner: site and app versions, BETA tag and download button."],
      ["Navigation réorganisée en groupes : Carnet, Communauté, Découvrir et Infos, avec le panneau Admin rangé en bas.", "Navigation reorganised into groups: Logbook, Community, Discover and Info, with the Admin panel at the bottom."],
      ["Page Mises à jour séparée en trois journaux : Site, Application Windows et Archives, avec une carte pour la version en cours et un journal détaillé.", "Updates page split into three logs: Site, Windows App and Archives, with a card for the current version and a detailed changelog."],
      ["Page Application mise à jour : version 0.3.4, installeur Windows et guide du compagnon.", "App page updated: version 0.3.4, Windows installer and companion guide."],
      ["Archives du site réunies en deux séries : versions 2.0 à 2.9 et versions 1.0 à 1.9, chaque version restant dépliable.", "Site archives grouped into two series: versions 2.0 to 2.9 and versions 1.0 to 1.9, with each version still expandable."],
      ["Journal de l’application complété pour les versions 0.3.4 à 0.2.4, et journal 3.0 détaillé.", "App changelog completed for versions 0.3.4 to 0.2.4, and detailed 3.0 changelog."],
      ["Bingo connecté à l’application : les runs terminées cette semaine avec le compagnon remplissent la grille automatiquement, sans capture ni validation manuelle.", "Bingo connected to the app: runs finished this week with the companion fill the grid automatically, with no screenshot or manual review."],
      ["Les points de l’application comptent pour le badge hebdomadaire, avec le classement de la semaine et l’historique des semaines passées.", "App points count for the weekly badge, with the weekly ranking and past weeks history."],
      ["Nouvelle page Mon profil accessible depuis le pseudo : identité de dresseur, date d’inscription, pays, âge, progression, carte de dresseur et runs publiées.", "New My profile page accessible from your nickname: trainer identity, join date, country, age, progress, trainer card and published runs."],
      ["Le profil réunit aussi les badges Bingo, la collection de shiny, le nombre de runs notées, les victoires Kaizo et le meilleur run.", "The profile also gathers Bingo badges, the shiny collection, recorded runs, Kaizo wins and the best run."],
      ["Fiche de run plus compacte : les capacités passent à gauche sous le profil du Pokémon et les statistiques remontent au-dessus.", "More compact run card: moves move to the left under the Pokémon profile and stats move up."],
      ["Nouvelle section IV sur les fiches : IV minimum, moyen et maximum, total, qualité globale et verdict.", "New IV section on run cards: minimum, average and maximum IVs, total, overall quality and verdict."],
      ["Titre de la carte adapté aux données : Stats, Stats & IV ou IV selon les informations disponibles.", "Card title adapts to the data: Stats, Stats & IV or IV depending on available information."],
      ["Parcours des boss sur Or HeartGold / Argent SoulSilver : les 26 boss tiennent dans la bande, même avec une fenêtre étroite.", "HeartGold / SoulSilver boss path: all 26 bosses fit in the strip, even in a narrow window."],
      ["Panneau Admin, guides et règles Kaizo nettoyés et réorganisés.", "Admin panel, guides and Kaizo rules cleaned up and reorganised."],
      ["Textes français et anglais mis à jour pour les nouvelles sections, le journal et le profil.", "French and English texts updated for the new sections, changelog and profile."],
    ],
  },
  {
    v: "2.9",
    date: "02/01/2027",
    items: [
      ["Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.3.1.", "Windows app update: Kaizo Atlas Companion 0.3.1."],
      ["Correction des IV en direct sur Or HeartGold / Argent SoulSilver : l’application utilise maintenant le bon dossier du tracker, donc les stats de base de la run et les IV sont lus au bon endroit.", "Fixed live IVs on HeartGold / SoulSilver: the app now uses the correct tracker folder, so run base stats and IVs are read from the right place."],
      ["Au démarrage, si le dossier du tracker est resté sur l’autre jeu, l’application le corrige automatiquement.", "At startup, if the tracker folder is still on the other game, the app fixes it automatically."],
    ],
  },
  {
    v: "2.8",
    date: "01/01/2027",
    items: [
      ["Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.3.0.", "Windows app update: Kaizo Atlas Companion 0.3.0."],
      ["Bouton « Activer le direct » : le script Lua se charge tout seul dans BizHawk. Un clic active le direct, un autre le désactive, sans relancer BizHawk ni le tracker.", "“Enable live” button: the Lua script loads by itself in BizHawk. One click turns live on, another click turns it off, without restarting BizHawk or the tracker."],
      ["Affichage en direct étendu à Or HeartGold / Argent SoulSilver : niveau, PV, stats, IV, attaques, talent, nature, badges et boss (Proton, Lambda, Ariane, Amos, Conseil 4, Peter, Blue, Red).", "BizHawk live display extended to HeartGold / SoulSilver: level, HP, stats, IVs, moves, ability, nature, badges and bosses (Proton, Petrel, Ariana, Archer, Elite Four, Lance, Blue, Red)."],
      ["La fenêtre « Version » affiche seulement la version installée et la version précédente.", "The “Version” window now shows only the installed version and the previous version."],
    ],
  },
  {
    v: "2.7",
    date: "01/01/2027",
    items: [
      ["Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.2.7.", "Windows app update: Kaizo Atlas Companion 0.2.7."],
      ["Fenêtre de mise à jour au style de l’application : barre de chargement pendant le téléchargement, puis nouveautés et bouton « Installer et redémarrer ».", "Update window in the app's style: loading bar while downloading, then what's new and an “Install and restart” button."],
      ["Fenêtre « Mise à jour installée » au redémarrage, avec les nouveautés et un bouton OK.", "“Update installed” window at restart, with what's new and an OK button."],
    ],
  },
  {
    v: "2.6",
    date: "01/01/2027",
    items: [
      ["Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.2.6.", "Windows app update: Kaizo Atlas Companion 0.2.6."],
      ["Nouveau bouton « Vérifier les mises à jour » dans l’application : lance la recherche sans redémarrer ni attendre les 4 heures.", "New “Check for updates” button in the app: starts the check without restarting or waiting 4 hours."],
      ["Le bouton affiche l’état de la recherche : « Recherche… », « À jour ✓ », « Téléchargement… » ou « Mise à jour prête ».", "The button shows the check status: “Checking…”, “Up to date ✓”, “Downloading…” or “Update ready”."],
    ],
  },
  {
    v: "2.5",
    date: "01/01/2027",
    items: [
      ["Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.2.5.", "Windows app update: Kaizo Atlas Companion 0.2.5."],
      ["Dossier du tracker universel : choisis n’importe quel dossier de tracker avec « Dossier… », où qu’il soit.", "Universal tracker folder: choose any tracker folder with “Folder…”, wherever it is."],
      ["Menu déroulant pour choisir le jeu suivi dans le tracker : Pokémon Platine ou Or HeartGold / Argent SoulSilver.", "Drop-down menu to choose the game followed in the tracker: Pokémon Platinum or HeartGold / SoulSilver."],
      ["Guide de l’application mis à jour : dossier universel, choix du jeu, HeartGold / SoulSilver et direct BizHawk réservé à Platine.", "App guide updated: universal folder, game selection, HeartGold / SoulSilver and BizHawk live view for Platinum only."],
    ],
  },
  {
    v: "2.4",
    date: "01/01/2027",
    items: [
      ["Guide de l’application : le dossier du tracker est décrit comme universel ; l’application lit le dossier choisi, où qu’il soit.", "App guide: the tracker folder is now described as universal; the app reads the folder you choose, wherever it is."],
      ["Choix du jeu dans le tracker prévu pour les futures versions (HeartGold / SoulSilver en premier) ; la version actuelle gère encore Pokémon Platine uniquement.", "Game selection in the tracker planned for future versions (HeartGold / SoulSilver first); the current version still supports Pokémon Platinum only."],
      ["Mention Supabase réservée à l’administration retirée du guide, ainsi que le bouton de simulation obsolète.", "Admin-only Supabase note removed from the guide, along with the obsolete simulation button."],
      ["Prévisualisations de l’application ajoutées en anglais, en plus de celles en français.", "App previews added in English, alongside the French ones."],
    ],
  },
  {
    v: "2.3",
    date: "01/01/2027",
    items: [
      ["Nouvelle page Application : présentation du compagnon PC, aperçus et téléchargement annoncé pour bientôt.", "New Application page: PC companion overview, previews and download announced as coming soon."],
      ["Guide de l’application : installation, compte, suivi en direct avec BizHawk, envoi automatique et dépannage.", "App guide: setup, account, live tracking with BizHawk, automatic sending and troubleshooting."],
      ["Guide du site : les liens du sommaire amènent maintenant au bon chapitre.", "Site guide: contents links now scroll to the right section."],
    ],
  },
  {
    v: "2.3.1",
    date: "01/01/2027",
    items: [
      ["Synchronisation automatique dans les deux sens entre le site et l’application : les runs arrivent sans cliquer sur « Synchroniser mes runs ».", "Automatic two-way sync between the site and the app: runs arrive without clicking “Sync my runs”."],
      ["Le compagnon envoie ses nouvelles runs et récupère les modifications du site sans écraser les données de l’autre côté.", "The companion sends new runs and pulls site changes without overwriting data on the other side."],
      ["Le bouton « Synchroniser maintenant » reste disponible pour forcer la mise à jour.", "The “Sync now” button is still available to force an update."],
    ],
  },
  {
    v: "2.3.2",
    date: "01/01/2027",
    items: [
      ["Téléchargement de l’application Windows disponible sur la page Application.", "Windows app download is available on the App page."],
      ["Installeur Windows et mise à jour automatique activée.", "Windows installer and automatic updates enabled."],
      ["Page Application et guide de l’application mis à jour.", "App page and app guide updated."],
    ],
  },
  {
    v: "2.3.3",
    date: "01/01/2027",
    items: [
      ["Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.2.4.", "Windows app update: Kaizo Atlas Companion 0.2.4."],
      ["Nouvelle icône Kaizo Atlas pour les raccourcis Bureau, menu Démarrer et la désinstallation.", "New Kaizo Atlas icon for Desktop, Start menu and uninstall shortcuts."],
      ["Nouveau logo dans l’application et alerte de mise à jour cliquable en bas, à côté de la version.", "New logo in the app and a clickable update notice at the bottom, next to the version."],
    ],
  },
  {
    v: "2.2",
    date: "31/12/2026",
    items: [
      ["Fiche de run : stats et IV, depuis le compagnon ou la saisie manuelle, pour tous les jeux.", "Run card: stats and IVs, from the companion or manual entry, for all games."],
      ["Image de partage et runs publiées : stats et IV affichés.", "Share image and published runs: stats and IVs shown."],
      ["Export CSV : stats et IV ajoutés.", "CSV export: stats and IVs added."],
      ["Jeux Rouge / Bleu / Jaune et Or / Argent / Cristal retirés du site.", "Red / Blue / Yellow and Gold / Silver / Crystal games removed from the site."],
      ["Anciennes runs de ces jeux : nom lisible et bon nombre de boss.", "Old runs from these games: readable name and correct boss count."],
      ["Synchronisation : l’effacement des stats/IV se propage proprement.", "Sync: clearing stats/IVs now propagates cleanly."],
    ],
  },
  {
    v: "2.2.1",
    date: "01/01/2027",
    items: [
      ["Bingo : une même run ne peut plus être envoyée plusieurs fois.", "Bingo: the same run can no longer be submitted more than once."],
      ["Bingo : les doublons sont regroupés dans « Mes envois de la semaine ».", "Bingo: duplicates are grouped in “My submissions this week”."],
      ["Admin Bingo : nettoyage des captures validées, des doublons et des vieilles entrées, en gardant les gagnants du badge et du shiny.", "Bingo admin: cleanup of verified screenshots, duplicates and old entries, keeping badge and shiny winners."],
      ["Bingo : nettoyage automatique chaque mardi à 00h00 UTC.", "Bingo: automatic cleanup every Tuesday at 00:00 UTC."],
    ],
  },
  {
    v: "2.1",
    date: "31/12/2026",
    items: [
      ["Synchronisation des runs avec le compte : envoie et retrouve ton carnet sur tous tes appareils.", "Sync runs with your account: upload and find your logbook on all your devices."],
      ["Bingo : historique des semaines passées et suivi de tes envois (en attente ou validés).", "Bingo: history of past weeks and status of your submissions (pending or verified)."],
      ["Mes runs : recherche par Pokémon, lieu ou dresseur, filtres par type et résultat, tri par date ou par score.", "My runs: search by Pokémon, place or trainer, filters by type and result, sort by date or score."],
      ["Statistiques : objectif du prochain boss et image de tes statistiques à partager.", "Stats: next boss goal and a stats image to share."],
    ],
  },
  {
    v: "2.1.1",
    date: "31/12/2026",
    items: [
      ["Statistiques : image repensée dans le style des fiches de run.", "Stats: new image in the style of the run cards."],
    ],
  },
  {
    v: "2.1.2",
    date: "31/12/2026",
    items: [
      ["Formes d’Alola ajoutées à la liste des Pokémon de Soleil / Lune et Ultra.", "Alolan forms added to the Pokémon list for Sun / Moon and Ultra."],
    ],
  },
  {
    v: "2.0",
    date: "31/12/2026",
    items: [
      ["Nouveau style calé sur le logo : violet cosmique, argent et rouge.", "New look based on the logo: cosmic violet, silver and red."],
      ["Titres en lettres gravées et logo mis en valeur dans le menu.", "Engraved-style headings and a highlighted logo in the menu."],
      ["Thèmes sombre et clair entièrement retravaillés.", "Dark and light themes fully reworked."],
      ["Boutons, champs et fenêtres plus lisibles.", "Clearer buttons, fields and windows."],
    ],
  },
  {
    v: "2.0.1",
    date: "31/12/2026",
    items: [
      ["Sauvegarde : date de la dernière sauvegarde, rappel plus tôt, export de tous les jeux daté.", "Backup: last backup date, earlier reminder, dated export of all games."],
      ["Image de partage au nouveau style.", "Share image in the new style."],
      ["Stats : évolution du record, taux de réussite par boss, export CSV.", "Stats: record over time, boss win rate, CSV export."],
      ["Chargement allégé : style, script et images séparés.", "Lighter loading: style, script and images split into files."],
      ["Accessibilité : contrastes, lien d’évitement, textes alternatifs et moins d’animations.", "Accessibility: contrast, skip link, text alternatives and less motion."],
    ],
  },
  {
    v: "2.0.2",
    date: "31/12/2026",
    items: [
      ["Logo du menu remis à sa forme d’origine.", "Menu logo restored to its original shape."],
      ["Champ Pokémon de la run en cours : on peut choisir un autre Pokémon sans effacer le nom.", "Current run Pokémon field: pick another Pokémon without clearing the name."],
    ],
  },
  {
    v: "2.0.3",
    date: "31/12/2026",
    items: [
      ["Capacités de la run en cours : on choisit une autre capacité sans effacer le nom.", "Current run moves: pick another move without clearing the name."],
      ["Noms anglais : l’attaque « Vol » s’affiche « Fly », et la liste des capacités n’est plus retraduite à tort.", "English names: the move Vol now shows Fly, and the move list is no longer mistranslated."],
      ["Noms des Pokémon et des attaques vérifiés : complets et conformes.", "Pokémon and move names checked: complete and correct."],
    ],
  },
  {
    v: "2.0.4",
    date: "31/12/2026",
    items: [
      ["Page Jouer repensée : run en cours plus lisible, fiche du Pokémon à part, fin de run et dernières runs en cartes.", "Redesigned Play page: clearer current run, Pokémon card in its own box, end-of-run and latest runs as cards."],
      ["Page Versions repensée : sommaire des versions, carte pour la version en cours et anciennes versions repliées avec leur date.", "Redesigned Versions page: version list, card for the current version and older versions folded with their date."],
    ],
  },
  {
    v: "2.0.5",
    date: "31/12/2026",
    items: [
      ["Page Bingo repensée : badge et shiny de la semaine mis en avant, grille plus lisible, guide en étapes et classement en cartes.", "Redesigned Bingo page: badge and shiny of the week highlighted, clearer grid, step-by-step guide and leaderboard cards."],
      ["Grille du Bingo : cases validées plus visibles et barre de progression de la semaine.", "Bingo grid: ticked boxes stand out more and a weekly progress bar."],
    ],
  },
  {
    v: "1.9",
    date: "29/12/2026",
    items: [
      ["Guide complété : compte, partage, Bingo et aide.", "Expanded guide: account, sharing, Bingo and help."],
      ["Message d’accueil à la première visite.", "Welcome message on first visit."],
      ["Anciennes versions repliées.", "Older versions collapsed."],
    ],
  },
  {
    v: "1.8",
    date: "28/12/2026",
    items: [
      ["Runs publiées déplacées dans « Mes runs ».", "Published runs moved to My runs."],
      ["Badges classés par région.", "Badges sorted by region."],
      ["Nouvelle page « Mes shiny » : mise en scène, compagnon et boîte par génération.", "New My shinies page: spotlight, partner and a box per generation."],
      ["Fenêtre du compte simplifiée.", "Simpler account window."],
    ],
  },
  {
    v: "1.8.1",
    date: "28/12/2026",
    items: [
      ["Profil : informations visibles, déconnexion et enregistrement en bas.", "Profile: details visible, sign out and save at the bottom."],
      ["Onglet « Mon carnet » et marges des runs publiées.", "My logbook tab and spacing for published runs."],
      ["Grille du Bingo à la hauteur du guide.", "Bingo grid as tall as the guide."],
    ],
  },
  {
    v: "1.8.2",
    date: "28/12/2026",
    items: [
      ["Boutons du profil inversés.", "Profile buttons swapped."],
    ],
  },
  {
    v: "1.7",
    date: "26/12/2026",
    items: [
      ["Bingo Kaizo de la semaine, avec classement et badge du gagnant.", "Weekly Kaizo Bingo, with ranking and a winner badge."],
      ["Alerte quand un choix risque d’enfreindre les règles.", "Warning when a choice may break the rules."],
      ["Code du site remis au propre.", "Site code cleaned up."],
    ],
  },
  {
    v: "1.7.1",
    date: "26/12/2026",
    items: [
      ["Page Bingo redessinée et plus claire.", "Redesigned, clearer Bingo page."],
      ["Un badge d’arène à gagner chaque semaine, à collectionner sur la carte de dresseur.", "A gym badge to win each week, collected on your trainer card."],
    ],
  },
  {
    v: "1.7.2",
    date: "26/12/2026",
    items: [
      ["Guide à côté de la grille du Bingo et cases sans jeu imposé.", "Guide next to the Bingo grid, no more forced game."],
      ["Badges aléatoires et onglet « Badges » dans le profil.", "Random badges and a Badges tab in the profile."],
      ["Badge attribué à partir de 10 points validés avec vidéo.", "Badge awarded from 10 video-verified points."],
      ["5 runs publiées par jeu au lieu de 3.", "5 published runs per game instead of 3."],
    ],
  },
  {
    v: "1.7.3",
    date: "27/12/2026",
    items: [
      ["Bingo : capture du jeu et du tracker à la place de la vidéo.", "Bingo: screenshot of game and tracker instead of a video."],
      ["Page Bingo corrigée au changement de langue et mieux disposée.", "Bingo page fixed on language switch, with a better layout."],
      ["Nettoyage du code et chargement des images optimisé.", "Code cleanup and faster image loading."],
    ],
  },
  {
    v: "1.7.4",
    date: "28/12/2026",
    items: [
      ["Nouvelles récompenses du Bingo sans vérification : friandises et Poké Poupées.", "New Bingo rewards with no review: sweets and Poké Dolls."],
    ],
  },
  {
    v: "1.7.5",
    date: "28/12/2026",
    items: [
      ["Collection de Pokémon shiny à la place des friandises et des Poké Poupées.", "A shiny Pokémon collection replaces sweets and Poké Dolls."],
    ],
  },
  {
    v: "1.6",
    date: "25/12/2026",
    items: [
      ["Mot de passe oublié.", "Forgotten password."],
      ["Suppression de son compte et demande de changement de pseudo.", "Account deletion and nickname change requests."],
      ["Signalement d’une run.", "Report a run."],
      ["Pastilles de notification.", "Notification badges."],
    ],
  },
  {
    v: "1.6.1",
    date: "25/12/2026",
    items: [
      ["Carte de dresseur et runs publiées réservées aux membres connectés.", "Trainer card and published runs are for signed-in members only."],
      ["Fenêtre dédiée au mot de passe oublié et à l’email de confirmation.", "Dedicated window for forgotten password and confirmation email."],
    ],
  },
  {
    v: "1.6.2",
    date: "25/12/2026",
    items: [
      ["Onglet Membres réservé aux membres connectés.", "Members tab reserved for signed-in members."],
    ],
  },
  {
    v: "1.5",
    date: "25/12/2026",
    items: [
      ["Onglet Membres, avec la date d’inscription et les runs partagées de chacun.", "Members tab, with join date and each member’s shared runs."],
      ["Photo de profil personnalisée.", "Custom profile picture."],
      ["Panneau Admin placé en haut, à côté du pseudo.", "Admin panel moved to the top, next to the nickname."],
      ["Plus de dresseurs pour la carte, classés en Homme et Femme.", "More card trainers, split into Male and Female."],
    ],
  },
  {
    v: "1.5.1",
    date: "25/12/2026",
    items: [
      ["Page de confidentialité.", "Privacy page."],
      ["Changer de photo ou revenir à un sprite de dresseur.", "Change your picture or go back to a trainer sprite."],
      ["Paliers de Poké Balls sur la carte de dresseur.", "Poké Ball ranks on the trainer card."],
    ],
  },
  {
    v: "1.5.2",
    date: "25/12/2026",
    items: [
      ["Onglet Contact, avec les réponses de l’équipe sur le site.", "Contact tab, with team replies on the site."],
      ["Messagerie réservée aux admins dans le Panneau Admin, avec alerte par email.", "Admin-only inbox in the Admin panel, with email alerts."],
      ["Soleil et lune sous les drapeaux FR et EN, à la même taille.", "Sun and moon under the FR and EN flags, at the same size."],
    ],
  },
  {
    v: "1.5.3",
    date: "25/12/2026",
    items: [
      ["Photo de profil placée au-dessus des dresseurs.", "Profile picture moved above the trainers."],
      ["Choix du jeu placé au-dessus du classement.", "Game choice moved above the ranking."],
    ],
  },
  {
    v: "1.4",
    date: "25/12/2026",
    items: [
      ["Badges : Créateur, Admin, Modérateur, Membre et Invité.", "Badges: Creator, Admin, Moderator, Member and Guest."],
      ["Les modérateurs peuvent vérifier les runs.", "Moderators can review runs."],
    ],
  },
  {
    v: "1.4.1",
    date: "25/12/2026",
    items: [
      ["Pseudo et badge en haut à gauche, jeu et langue à droite.", "Nickname and badge at the top left, game and language on the right."],
      ["Badges corrigés dans le classement.", "Fixed badges in the leaderboard."],
    ],
  },
  {
    v: "1.3",
    date: "25/12/2026",
    items: [
      ["Carte de dresseur dans le compte, avec tes victoires Kaizo.", "Trainer card in your account, with your Kaizo wins."],
      ["Choix du sprite de ton dresseur.", "Choose your trainer sprite."],
      ["Contrôles de sécurité renforcés.", "Stronger security checks."],
    ],
  },
  {
    v: "1.3.1",
    date: "25/12/2026",
    items: [
      ["Préparation du référencement sur Google.", "Preparation for Google search indexing."],
    ],
  },
  {
    v: "1.2",
    date: "25/12/2026",
    items: [
      ["Onglet Admin pour vérifier ou contester les runs.", "Admin tab to verify or dispute runs."],
      ["3 runs publiées par jeu : la moins avancée est remplacée.", "3 published runs per game: the shortest one is replaced."],
      ["Mes runs publiées dans le compte, et repère « Partagée » dans Mes runs.", "My published runs in your account, and a Shared tag in My runs."],
      ["Proposition de partage quand tu bats ton record.", "Share prompt when you beat your record."],
      ["Mes runs : les 15 meilleures, avec la fiche en fenêtre.", "My runs: the best 15, with the card in a pop-up."],
      ["Sécurité renforcée et bouton lune plus visible en thème clair.", "Stronger security and a clearer moon button in light theme."],
    ],
  },
  {
    v: "1.2.1",
    date: "25/12/2026",
    items: [
      ["Pied de page replacé en bas de l’onglet Admin.", "Footer moved back to the bottom of the Admin tab."],
    ],
  },
  {
    v: "1.1",
    date: "25/12/2026",
    items: [
      ["Annulation d’une suppression, crédits et aperçu du lien partagé.", "Undo delete, credits and shared link preview."],
      ["Portraits des boss dans l’image de partage.", "Boss portraits in the share image."],
      ["Retour de la Communauté : comptes, publication et classement (Progression, Dernières runs, Vainqueurs).", "Community is back: accounts, publishing and leaderboard."],
      ["Choix du pseudo à l’inscription et rappel des courriers indésirables.", "Nickname at sign-up and spam folder reminder."],
      ["Récap d’une run publiée dans une fenêtre.", "Published run recap in a pop-up."],
      ["Connexion et inscription en haut à droite, profil facultatif.", "Sign-in at the top right, optional profile."],
      ["Thème choisi avec un soleil et une lune.", "Theme picked with a sun and a moon."],
      ["Partage à partir du premier boss battu, sans pop-up à l’actualisation.", "Sharing from the first boss, no pop-up on refresh."],
    ],
  },
  {
    v: "1.0",
    date: "25/12/2026",
    items: [
      ["Suivi des runs Kaizo IronMON sur 11 jeux, avec boss, lieux et sprites de chaque jeu.", "Kaizo IronMON tracking for 11 games, with bosses, places and sprites."],
      ["Site nommé Kaizo Atlas, avec son logo et un pied de page.", "Site named Kaizo Atlas, with its logo and a footer."],
      ["Version française et anglaise.", "French and English versions."],
      ["Run en cours : niveau, talent, nature, capacités et seed.", "Current run: level, ability, nature, moves and seed."],
      ["Fiche de run en plusieurs parties, avec arènes, repaires et donjons.", "Run form in parts, with gyms, hideouts and dungeons."],
      ["Types illustrés, capacités colorées et natures affichées par leurs effets.", "Type icons, coloured moves and natures shown by their effects."],
      ["Statistiques, classement, cimetière et Hall of Fame.", "Statistics, ranking, graveyard and Hall of Fame."],
      ["Règles Kaizo complètes et guide de démarrage.", "Full Kaizo rules and getting started guide."],
      ["Sauvegarde, restauration et rappel de sauvegarde.", "Backup, restore and backup reminder."],
      ["Image de partage d’une run.", "Run sharing image."],
      ["Onglet Versions et thème clair ou sombre.", "Versions tab and light or dark theme."],
      ["Première version de la Communauté (retirée ensuite, puis revenue en 1.1).", "First version of the Community (removed, then back in 1.1)."],
      ["Chronomètre et compteur d’essais retirés.", "Timer and attempt counter removed."],
      ["Corrections : flash blanc, portraits manquants, affichage « NaN », anglais des règles.", "Fixes: white flash, missing portraits, NaN display, English rules."],
    ],
  },
];
const V_APP = [
  {
    v: "0.3.4",
    date: "02/01/2027",
    actuel: true,
    items: [
      ["Nouvel emblème Kaizo Atlas à côté du sélecteur de jeu : plus net, plus lisible et non coupé.", "New Kaizo Atlas emblem next to the game selector: sharper, clearer and not cut off."],
      ["Sélecteur de jeu plus compact : police Outfit plus petite et largeur réduite pour laisser plus de place à l’en-tête.", "More compact game selector: smaller Outfit font and reduced width to give the header more room."],
      ["La date et le numéro d’essai passent sous le sélecteur de jeu : les drapeaux FR / EN ne chevauchent plus la date pendant une run.", "Date and attempt number now sit under the game selector: FR / EN flags no longer overlap the date during a run."],
      ["Le reste de la 0.3.3 est conservé : correction des IV, lecture du fichier .pastlog, changement de jeu et envoi des stats et des IV.", "The rest of 0.3.3 is kept: IV fix, .pastlog file reading, game change and sending stats and IVs."],
    ],
  },
  {
    v: "0.3.3",
    date: "02/01/2027",
    items: [
      ["Correction des IV sur les runs : l’application actualise les stats de base du randomizer à chaque nouvelle run ou changement de jeu, au lieu de garder les anciennes en cache.", "Fixed IVs on runs: the app now refreshes randomizer base stats for each new run or game change, instead of keeping old stats in cache."],
      ["Choix du fichier .nds.log le plus récent et lecture plus souple des logs du randomizer.", "The most recent .nds.log file is picked and randomizer logs are parsed more flexibly."],
      ["Les stats et les IV d’une run terminée sont lus dans le fichier .pastlog quand le direct BizHawk n’a rien vu.", "Stats and IVs of a finished run are read from the .pastlog file when BizHawk live view saw nothing."],
      ["Les stats vues en direct sont oubliées au changement de jeu pour éviter de mélanger deux runs.", "Live stats are cleared when changing game to avoid mixing two runs."],
      ["Les runs envoyées au site contiennent leurs stats et leurs IV, même sans direct actif.", "Runs sent to the site include their stats and IVs, even without live view."],
      ["Le parcours Or HeartGold / Argent SoulSilver, les IV en direct, le bon dossier de tracker, le bouton « Activer le direct » et la mise à jour automatique sont conservés.", "HeartGold / SoulSilver path, live IVs, correct tracker folder, Enable live button and automatic updates are kept."],
    ],
  },
  {
    v: "0.3.2",
    date: "02/01/2027",
    items: [
      ["Parcours Or HeartGold / Argent SoulSilver : les 26 boss tiennent dans la bande, même avec une fenêtre étroite.", "HeartGold / SoulSilver path: all 26 bosses now fit in the strip, even in a narrow window."],
      ["Les derniers boss de la bande (Auguste, Blue et Red) ne sont plus coupés.", "The last bosses in the strip (Blaine, Blue and Red) are no longer cut off."],
      ["Le reste de la 0.3.1 est conservé : correction des IV HeartGold / SoulSilver et bon dossier de tracker au changement de jeu et au démarrage.", "The rest of 0.3.1 is kept: HeartGold / SoulSilver IV fix and correct tracker folder on game change and at startup."],
    ],
  },
  {
    v: "0.3.1",
    date: "02/01/2027",
    items: [
      ["Correction des IV en direct sur Or HeartGold / Argent SoulSilver : au changement de jeu, l’application utilise le bon dossier de tracker et lit les stats de base au bon endroit.", "Fixed live IVs on HeartGold / SoulSilver: when changing game, the app now uses the correct tracker folder and reads base stats in the right place."],
      ["Les IV s’affichent à nouveau correctement sur HeartGold / SoulSilver.", "IVs now show correctly again on HeartGold / SoulSilver."],
      ["Au démarrage, l’application corrige aussi un dossier de tracker resté sur l’autre jeu.", "At startup, the app also fixes a tracker folder left on the other game."],
      ["Le reste de la 0.3.0 est conservé : bouton « Activer le direct », direct BizHawk Platine et HeartGold / SoulSilver, boss, dossier universel et mise à jour automatique.", "The rest of 0.3.0 is kept: Enable live button, BizHawk live view for Platinum and HeartGold / SoulSilver, bosses, universal folder and automatic updates."],
    ],
  },
  {
    v: "0.3.0",
    date: "01/01/2027",
    items: [
      ["Bouton « Activer le direct » : le script Lua se charge tout seul dans BizHawk, sans manipulation dans le menu Lua.", "“Enable live” button: the Lua script loads by itself in BizHawk, with no action in the Lua menu."],
      ["Un clic active le direct, un autre clic le désactive, sans relancer BizHawk ni le tracker.", "One click turns live on, another click turns it off, without restarting BizHawk or the tracker."],
      ["Si BizHawk n’est pas lancé, l’application demande de lancer BizHawk avec ton tracker, puis active le direct dès son démarrage.", "If BizHawk is not running, the app asks you to start BizHawk with your tracker, then turns live on as soon as it starts."],
      ["Affichage en direct BizHawk étendu à Or HeartGold / Argent SoulSilver : niveau, PV, stats, IV, attaques, talent, nature et badges en direct, comme sur Pokémon Platine.", "BizHawk live display extended to HeartGold / SoulSilver: level, HP, stats, IVs, moves, ability, nature and badges live, as on Pokémon Platinum."],
      ["Boss en direct sur HeartGold / SoulSilver : Proton, Lambda, Ariane, Amos, le Conseil 4, Peter, Blue et Red sont lus dans les flags de la sauvegarde.", "Live bosses on HeartGold / SoulSilver: Proton, Petrel, Ariana, Archer, the Elite Four, Lance, Blue and Red are read from the save flags."],
      ["La fenêtre « Version » affiche seulement la version installée et la version précédente.", "The Version window now shows only the installed version and the previous version."],
      ["Le dossier du tracker universel, le menu du jeu, la mise à jour automatique et l’envoi automatique sont conservés de la 0.2.7.", "The universal tracker folder, game menu, automatic updates and automatic sending are kept from 0.2.7."],
    ],
  },
  {
    v: "0.2.7",
    date: "01/01/2027",
    items: [
      ["Fenêtre de mise à jour au style de l’application : barre de chargement pendant le téléchargement de la nouvelle version.", "Update window in the app's style: loading bar while downloading the new version."],
      ["À la fin du téléchargement, la fenêtre montre les nouveautés et un bouton « Installer et redémarrer ».", "When download ends, the window shows what's new and an Install and restart button."],
      ["Au redémarrage, une fenêtre « Mise à jour installée » montre les nouveautés avec un bouton OK.", "At restart, an Update installed window shows what's new with an OK button."],
      ["Le bouton « Vérifier les mises à jour », le dossier du tracker universel, le menu du jeu et l’envoi automatique sont conservés de la 0.2.6.", "The Check for updates button, universal tracker folder, game menu and automatic sending are kept from 0.2.6."],
    ],
  },
  {
    v: "0.2.6",
    date: "01/01/2027",
    items: [
      ["Nouveau bouton « Vérifier les mises à jour » en bas de l’application : il lance la recherche tout de suite, sans redémarrer ni attendre les 4 heures.", "New Check for updates button at the bottom of the app: it starts the check right away, without restarting or waiting 4 hours."],
      ["Le bouton affiche l’état de la recherche : « Recherche… », « À jour ✓ », « Téléchargement… » ou « Mise à jour prête ».", "The button shows the check status: Checking…, Up to date ✓, Downloading… or Update ready."],
      ["Le dossier du tracker universel, le menu du jeu, le suivi HeartGold / SoulSilver et l’envoi automatique sont conservés de la 0.2.5.", "The universal tracker folder, game menu, HeartGold / SoulSilver tracking and automatic sending are kept from 0.2.5."],
    ],
  },
  {
    v: "0.2.5",
    date: "01/01/2027",
    items: [
      ["Dossier du tracker universel : choisis n’importe quel dossier de tracker avec « Dossier… », où qu’il soit.", "Universal tracker folder: choose any tracker folder with Folder…, wherever it is."],
      ["Au choix du dossier, l’application reconnaît le jeu d’après les fichiers du tracker.", "When choosing the folder, the app recognises the game from the tracker files."],
      ["Menu déroulant pour choisir le jeu suivi : Pokémon Platine ou Or HeartGold / Argent SoulSilver. Le choix est gardé.", "Drop-down menu to choose the tracked game: Pokémon Platinum or HeartGold / SoulSilver. Your choice is kept."],
      ["HeartGold / SoulSilver : lecture des runs terminées et du Pokémon de départ, comptage sur 26 boss et envoi automatique vers le jeu choisi sur le site.", "HeartGold / SoulSilver: finished runs and starter Pokémon are read, bosses are counted out of 26 and runs are sent to the game chosen on the site."],
      ["Affichage en direct BizHawk : disponible pour Pokémon Platine pour le moment. Pour HeartGold / SoulSilver, l’application lit les valeurs enregistrées par le tracker.", "BizHawk live display: available for Pokémon Platinum for now. For HeartGold / SoulSilver, the app reads values saved by the tracker."],
      ["Mise à jour automatique, synchronisation avec le site, compte obligatoire et mode streamer conservés de la 0.2.4.", "Automatic updates, site sync, required account and streamer mode are kept from 0.2.4."],
    ],
  },
  {
    v: "0.2.4",
    date: "01/01/2027",
    items: [
      ["Nouvelle icône Kaizo Atlas pour l’application, les raccourcis Bureau et menu Démarrer, et l’entrée de désinstallation.", "New Kaizo Atlas icon for the app, Desktop and Start menu shortcuts, and the uninstall entry."],
      ["Nouveau petit logo à gauche du nom du jeu, PLATINE.", "New small logo to the left of the PLATINUM game name."],
      ["Mise à jour automatique : une alerte s’affiche en bas à côté de la version ; un clic sur « Mise à jour prête · Installer » synchronise les runs puis lance l’installation.", "Automatic update: a notice appears at the bottom next to the version; clicking Update ready · Install syncs runs and then starts installation."],
      ["Boutons de mise à jour retirés de la fenêtre Compte.", "Update buttons removed from the Account window."],
      ["Bouton « Version » avec l’historique des nouveautés publiques.", "Version button with the public changelog."],
      ["Synchronisation automatique des runs avec le site dans les deux sens.", "Automatic two-way run sync with the site."],
      ["Affichage en direct depuis BizHawk : niveau, PV, stats, IV, attaques, talent, nature et boss.", "BizHawk live display: level, HP, stats, IVs, moves, ability, nature and bosses."],
      ["Mode streamer : pseudo à la place de l’email, chemins Windows masqués et journal local séparé.", "Streamer mode: nickname instead of email, hidden Windows paths and a separate local log."],
    ],
  },
];
function dessinerVersions() {
  const zs = $("#vpanel-site"), za = $("#vpanel-app"), zi = $("#vpanel-archive");
  if (!zs || !za) return;
  const carte = (e, archive) => {
    const d = el(archive ? "details" : "article", null, "v-item" + (e.actuel ? " current" : "") + (archive ? " v-arch" : ""));
    const tete = el(archive ? "summary" : "div", null, "v-item-head");
    tete.appendChild(el("span", null, "v-dot"));
    tete.appendChild(el("h4", "Version " + e.v));
    if (e.actuel) tete.appendChild(el("span", dire("Nouveau", "New"), "v-tag"));
    tete.appendChild(el("time", e.date));
    d.appendChild(tete);
    const ul = el("ul");
    e.items.forEach((it) => ul.appendChild(el("li", dire(it[0], it[1]))));
    d.appendChild(ul);
    return d;
  };
  zs.textContent = "";
  V_SITE.filter((e) => parseFloat(e.v) >= 3).forEach((e) => zs.appendChild(carte(e)));
  za.textContent = "";
  const dl = el("div", null, "v-dl box");
  const dt = el("div");
  dt.appendChild(el("span", dire("APPLICATION WINDOWS · 10/11 64 BITS", "WINDOWS APP · 10/11 64-BIT"), "v-kicker"));
  dt.appendChild(el("h4", "Kaizo Atlas Compagnon 0.3.4"));
  dt.appendChild(el("p", dire("Le compagnon PC pour suivre tes runs en direct et les envoyer au site automatiquement.", "The PC companion to track your runs live and send them to the site automatically.")));
  const a = el("a", dire("Télécharger l’installeur", "Download the installer"), "btn-dl");
  a.href = "https://github.com/Kaizo-Atlas/kaizo-atlas/releases/download/v0.3.4/Kaizo-Atlas-Compagnon-Setup-0.3.4.exe";
  dl.append(dt, a);
  za.appendChild(dl);
  V_APP.forEach((e) => za.appendChild(carte(e)));
  if (zi) {
    zi.textContent = "";
    const archives = V_SITE.filter((e) => parseFloat(e.v) < 3);
    const note = el("div", null, "box v-archive-note");
    note.appendChild(el("b", dire(`Archives du site · ${archives.length} versions`, `Site archive · ${archives.length} versions`)));
    note.appendChild(el("p", dire("Toutes les versions du site avant la 3.0, réunies par série : 2.x et 1.x. Ouvre une série, puis une version pour voir le détail.", "All site versions before 3.0, grouped by series: 2.x and 1.x. Open a series, then a version to see the details.")));
    zi.appendChild(note);
    const nombre = (v) => String(v).split(".").map((n) => parseInt(n, 10) || 0);
    const comparer = (a, b) => {
      const x = nombre(a.v), y = nombre(b.v);
      for (let i = 0; i < Math.max(x.length, y.length); i++) {
        const d = (y[i] || 0) - (x[i] || 0);
        if (d) return d;
      }
      return 0;
    };
    [2, 1].forEach((serie) => {
      const versions = archives.filter((e) => Math.floor(parseFloat(e.v)) === serie).sort(comparer);
      if (!versions.length) return;
      const groupe = el("details", null, "v-group");
      const tete = el("summary", null, "v-group-head");
      tete.appendChild(el("span", null, "v-dot"));
      tete.appendChild(el("h4", dire(`Versions ${serie}.0 à ${serie}.9`, `Versions ${serie}.0 to ${serie}.9`)));
      tete.appendChild(el("span", dire(`${versions.length} versions`, `${versions.length} versions`), "v-group-count"));
      groupe.appendChild(tete);
      const liste = el("div", null, "v-group-list");
      versions.forEach((e) => liste.appendChild(carte(e, true)));
      groupe.appendChild(liste);
      zi.appendChild(groupe);
    });
  }
}
function montrerVersion(v) {
  document.querySelectorAll(".v-tabs button").forEach((b) => {
    const on = b.id == "vtab-" + v;
    b.classList.toggle("on", on);
    b.setAttribute("aria-selected", on);
  });
  document.querySelectorAll(".v-card[data-v]").forEach((b) => b.classList.toggle("on", b.dataset.v == v));
  const ps = $("#vpanel-site"), pa = $("#vpanel-app"), pi = $("#vpanel-archive");
  if (ps) ps.hidden = v != "site";
  if (pa) pa.hidden = v != "app";
  if (pi) pi.hidden = v != "archive";
}
document.querySelectorAll(".v-tabs button, .v-card[data-v]").forEach((b) => {
  b.onclick = () => {
    const v = b.dataset.v || b.id.replace("vtab-", "");
    montrerVersion(v);
    const y = $("#vpanel-" + v);
    if (y) y.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
});
dessinerVersions();
montrerVersion("site");

rendreSync(null);
onhashchange = view;
view();
render();
(() => {
  let L = "fr";
  try {
    L = localStorage.getItem("kaizo-lang") || "fr";
  } catch (e) {}
  document.querySelectorAll("#lang button").forEach((b) => {
    const on = b.dataset.l == L;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
    b.onclick = () => {
      if (on) return;
      try {
        localStorage.setItem("kaizo-lang", b.dataset.l);
        ((window.kzSkip = 1), location.reload());
      } catch (e) {}
    };
  });
  if (L != "en") return;
  document.documentElement.lang = "en";
  const D = {},
    add = (t) =>
      t.split("|").forEach((p) => {
        const i = p.indexOf("=");
        D[p.slice(0, i)] = p.slice(i + 1);
      });
  add(
    "Jouer=Play|Mes runs=My runs|Options=Options|Guide=Guide|Classement=Ranking|Run en cours=Current run|Un seul Pokémon. Aucune seconde chance.=One Pokémon. No second chance.|Nouvelle run=New run|Parcours=Path|Dernières runs=Latest runs|Boss battu=Boss beaten|Annuler le dernier boss=Undo last boss|Lancer le chrono=Start timer|Mettre en pause=Pause|Mon Pokémon est tombé=My Pokémon fainted|Enregistrer la victoire=Record the win|Abandonner cette run=Abandon this run|Tous les boss sont battus=All bosses beaten|Corriger le chrono=Set timer|Noter une run à la main=Add a run manually|Fiche de la run=Run sheet|Fermer=Close|Ajouter au classement=Add to ranking|Enregistrer les changements=Save changes",
  );
  add(
    "Mon Pokémon=My Pokémon|Route ou lieu=Route or place|Dresseur (ou sauvage)=Trainer (or wild)|Battu par=Beaten by|Dernier boss battu=Last boss beaten|Niveau=Level|Talent=Ability|Nature=Nature|Capacité 1=Move 1|Capacité 2=Move 2|Capacité 3=Move 3|Capacité 4=Move 4|Type 1=Type 1|Type 2=Type 2|Récit de la mort=Death story|Durée en minutes=Duration in minutes|Lien vidéo (clip ou replay)=Video link (clip or replay)|Minutes=Minutes|Coup critique, attaque ratée à 95 %…=Critical hit, 95% move missed…|Choisir un lieu=Choose a place|Aucun=None|Non notée=Not recorded|Non noté=Not recorded|Tous les types=All types|Chercher=Search|Routes=Routes|Villes et lieux=Towns and places|Autre=Other|Autre lieu=Other place",
  );
  add(
    "Synchronisation automatique dans les deux sens entre le site et l’application : les runs arrivent sans cliquer sur « Synchroniser mes runs ».=Automatic two-way sync between the site and the app: runs arrive without clicking “Sync my runs”.|Le compagnon envoie ses nouvelles runs et récupère les modifications du site sans écraser les données de l’autre côté.=The companion sends new runs and pulls site changes without overwriting data on the other side.|Le bouton « Synchroniser maintenant » reste disponible pour forcer la mise à jour.=The “Sync now” button is still available to force an update.|5. Stats et IV (facultatif)=5. Stats and IVs (optional)|PV=HP|ATQ=ATK|DÉF=DEF|ATQ SP=SP.ATK|DÉF SP=SP.DEF|VIT=SPE|IV max=IV max|IV moyen=IV avg|IV min=IV min|Export CSV : stats et IV ajoutés.=CSV export: stats and IVs added.|Fiche de run : stats et IV, depuis le compagnon ou la saisie manuelle, pour tous les jeux.=Run card: stats and IVs, from the companion or manual entry, for all games.|Image de partage et runs publiées : stats et IV affichés.=Share image and published runs: stats and IVs shown.|Jeux Rouge / Bleu / Jaune et Or / Argent / Cristal retirés du site.=Red / Blue / Yellow and Gold / Silver / Crystal games removed from the site.|Anciennes runs de ces jeux : nom lisible et bon nombre de boss.=Old runs from these games: readable name and correct boss count.|Synchronisation : l’effacement des stats/IV se propage proprement.=Sync: clearing stats/IVs now propagates cleanly.|Bingo : une même run ne peut plus être envoyée plusieurs fois.=Bingo: the same run can no longer be submitted more than once.|Bingo : les doublons sont regroupés dans « Mes envois de la semaine ».=Bingo: duplicates are grouped in “My submissions this week”.|Admin Bingo : nettoyage des captures validées, des doublons et des vieilles entrées, en gardant les gagnants du badge et du shiny.=Bingo admin: cleanup of verified screenshots, duplicates and old entries, keeping badge and shiny winners.|Bingo : nettoyage automatique chaque mardi à 00h00 UTC.=Bingo: automatic cleanup every Tuesday at 00:00 UTC.|Versions 1.0 à 1.9=Versions 1.0 to 1.9|Sommaire=Contents|En cours=Current|versions=versions|changements=changes|changement=change|sous-versions=sub-versions|sous-version=sub-version|Application=Application|Le compagnon PC pour suivre tes runs en direct.=The PC companion to track your runs live.|Choisir un guide=Choose a guide|Guide du site=Site guide|Guide de l’application=App guide|Nouvelle page Application : présentation du compagnon PC, aperçus et téléchargement annoncé pour bientôt.=New Application page: PC companion overview, previews and download announced as coming soon.|Guide de l’application : installation, compte, suivi en direct avec BizHawk, envoi automatique et dépannage.=App guide: setup, account, live tracking with BizHawk, automatic sending and troubleshooting.|Guide du site : les liens du sommaire amènent maintenant au bon chapitre.=Site guide: contents links now scroll to the right section.|Téléchargement de l’application Windows disponible sur la page Application.=Windows app download is available on the App page.|Installeur Windows et mise à jour automatique activée.=Windows installer and automatic updates enabled.|Page Application et guide de l’application mis à jour.=App page and app guide updated.|Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.2.4.=Windows app update: Kaizo Atlas Companion 0.2.4.|Nouvelle icône Kaizo Atlas pour les raccourcis Bureau, menu Démarrer et la désinstallation.=New Kaizo Atlas icon for Desktop, Start menu and uninstall shortcuts.|Nouveau logo dans l’application et alerte de mise à jour cliquable en bas, à côté de la version.=New logo in the app and a clickable update notice at the bottom, next to the version.|Guide de l’application : le dossier du tracker est décrit comme universel ; l’application lit le dossier choisi, où qu’il soit.=App guide: the tracker folder is now described as universal; the app reads the folder you choose, wherever it is.|Choix du jeu dans le tracker prévu pour les futures versions (HeartGold / SoulSilver en premier) ; la version actuelle gère encore Pokémon Platine uniquement.=Game selection in the tracker planned for future versions (HeartGold / SoulSilver first); the current version still supports Pokémon Platinum only.|Mention Supabase réservée à l’administration retirée du guide, ainsi que le bouton de simulation obsolète.=Admin-only Supabase note removed from the guide, along with the obsolete simulation button.|Prévisualisations de l’application ajoutées en anglais, en plus de celles en français.=App previews added in English, alongside the French ones.|Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.2.5.=Windows app update: Kaizo Atlas Companion 0.2.5.|Dossier du tracker universel : choisis n’importe quel dossier de tracker avec « Dossier… », où qu’il soit.=Universal tracker folder: choose any tracker folder with “Folder…”, wherever it is.|Menu déroulant pour choisir le jeu suivi dans le tracker : Pokémon Platine ou Or HeartGold / Argent SoulSilver.=Drop-down menu to choose the game followed in the tracker: Pokémon Platinum or HeartGold / SoulSilver.|Guide de l’application mis à jour : dossier universel, choix du jeu, HeartGold / SoulSilver et direct BizHawk réservé à Platine.=App guide updated: universal folder, game selection, HeartGold / SoulSilver and BizHawk live view for Platinum only.|Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.2.6.=Windows app update: Kaizo Atlas Companion 0.2.6.|Nouveau bouton « Vérifier les mises à jour » dans l’application : lance la recherche sans redémarrer ni attendre les 4 heures.=New “Check for updates” button in the app: starts the check without restarting or waiting 4 hours.|Le bouton affiche l’état de la recherche : « Recherche… », « À jour ✓ », « Téléchargement… » ou « Mise à jour prête ».=The button shows the check status: “Checking…”, “Up to date ✓”, “Downloading…” or “Update ready”.|Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.3.0.=Windows app update: Kaizo Atlas Companion 0.3.0.|Bouton « Activer le direct » : le script Lua se charge tout seul dans BizHawk. Un clic active le direct, un autre le désactive, sans relancer BizHawk ni le tracker.=“Enable live” button: the Lua script loads by itself in BizHawk. One click turns live on, another click turns it off, without restarting BizHawk or the tracker.|Affichage en direct étendu à Or HeartGold / Argent SoulSilver : niveau, PV, stats, IV, attaques, talent, nature, badges et boss (Proton, Lambda, Ariane, Amos, Conseil 4, Peter, Blue, Red).=BizHawk live display extended to HeartGold / SoulSilver: level, HP, stats, IVs, moves, ability, nature, badges and bosses (Proton, Petrel, Ariana, Archer, Elite Four, Lance, Blue, Red).|La fenêtre « Version » affiche seulement la version installée et la version précédente.=The “Version” window now shows only the installed version and the previous version.|Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.2.7.=Windows app update: Kaizo Atlas Companion 0.2.7.|Fenêtre de mise à jour au style de l’application : barre de chargement pendant le téléchargement, puis nouveautés et bouton « Installer et redémarrer ».=Update window in the app's style: loading bar while downloading, then what's new and an “Install and restart” button.|Fenêtre « Mise à jour installée » au redémarrage, avec les nouveautés et un bouton OK.=“Update installed” window at restart, with what's new and an OK button.",
  );
  add(
    "Ceux qui sont tombés au combat.=Those who fell in battle.|Meilleur run=Best run|Cimetière=Graveyard|Personne ici pour le moment.=Nobody here yet.|Ton record s’affichera ici.=Your record will appear here.|Lieu de la défaite=Where it fell|Dresseur=Trainer|Capacités=Moves|Profil=Profile|Durée=Duration|Récit=Story|Résultat=Result|Victoire !=Victory!|Non noté=Not recorded|Modifier=Edit|Supprimer=Delete|Cliquer encore pour confirmer=Click again to confirm|▶ Voir la vidéo=▶ Watch video|Dernier battu=Last beaten|Aucun boss battu=No boss beaten|Aucun boss=No boss|boss=bosses|Exemple=Example|exemple=example|Exemple de dresseur=Example trainer|Aucune run notée pour le moment.=No runs recorded yet.|Aucune run notée pour l’instant=No runs recorded yet|Pas encore de run sur ce jeu.=No runs for this game yet.",
  );
  add(
    "Statistiques=Statistics|Stats=Stats|Jusqu’où tu es allé.=How far you got.|essais=attempts|record de boss=boss record|boss en moyenne=average bosses|prochain objectif=next goal|de jeu noté=recorded play time|Terminé=Done|+1 essai abandonné=+1 abandoned attempt|Retirer 1=Remove 1|Record, boss par boss=Record, boss by boss|Progression=Progress|Boss qui te bloquent=Bosses that stop you|Aucune défaite notée.=No defeat recorded.|Ce qui te bat le plus=What beats you most|Pokémon :=Pokémon:|Lieux :=Places:|Mes Pokémon=My Pokémon|Runs=Runs|Record=Record|Moyenne=Average|Record par type=Record by type|Pas encore de données.=No data yet.|Comparaison entre jeux=Game comparison|Jeu=Game|Essais=Attempts|Avancée=Progress|Les statistiques apparaîtront après ta première run.=Stats appear after your first run.|Le graphique apparaîtra après ta première run.=The chart appears after your first run.|Essais notés, du plus ancien au plus récent (hauteur : boss battus)=Recorded attempts, oldest to newest (height: bosses beaten)",
  );
  add(
    "Les rares qui ont survécu.=The few who survived.|Sauvegarde, thème et règles.=Backup, theme and rules.|Thème clair=Light theme|Thème sombre=Dark theme|Sauvegarder=Save|Sauvegarder tous les jeux=Back up all games|Restaurer une sauvegarde=Restore a backup|Règles Kaizo=Kaizo rules|La base=Basics|Combat et exploration=Battle and exploration|Interdits Kaizo=Kaizo bans|Pense à sauvegarder tes runs.=Remember to back up your runs.|Sauvegarder maintenant=Back up now|Plus tard=Later|Arène=Gym|Ennemi=Enemy|Ligue / final=League / final|Conseil 4=Elite Four|Maître=Champion",
  );
  add(
    "Pokémon, capacités et objets aléatoires, niveaux adverses augmentés de 50 %.=Random Pokémon, moves and items; enemy levels raised by 50%.|Starter choisi au hasard, sans le regarder.=Starter picked at random, without looking.|Pas de boutique, sauf Poké Balls et Repousses.=No shops, except Poké Balls and Repels.|Mort définitive : équipe K.O., on recommence.=Permadeath: if the team faints, start over.|Un seul Pokémon (les porteurs de CS ne combattent pas).=One Pokémon only (HM users don’t fight).|Pas de CS en combat, mode de combat « Défini ».=No HMs in battle, battle style Set.|Une fois dans une arène, on bat tout le monde avant de sortir.=Once in a gym, beat everyone before leaving.|Chaque donjon une seule fois, sauf si l’histoire l’exige.=Each dungeon only once, unless the story requires it.|6 Pokémon au maximum sur toute la partie.=Six Pokémon at most over the whole game.|Aucun combat contre les Pokémon sauvages (hors exceptions comme le Némésis).=No wild battles (except cases like the Nemesis).|CT et maîtres des capacités, sauf les CT données par les champions.=No TMs or move tutors, except gym leader TMs.|Pokémon à 600 de BST ou plus, sauf par évolution.=No Pokémon with 600+ BST, unless by evolution.|Capacités de soin, Spore et Assistance.=No healing moves, Spore or Assist.|Objets de soin hors combat, soins dans les donjons et flûtes.=No healing items outside battle, dungeon heals or flutes.|Objets tenus, sauf consommables (hors Ceinture Force), objets d’évolution et Boule Fumée.=No held items, except consumables (not Focus Sash), evolution items and Smoke Ball.|Résumé non exhaustif. Texte complet :=Partial summary. Full text:|règles IronMON (en anglais)=IronMON rules|Affronter le rival sur le bateau avant les autres Dresseurs.=Fight the rival on the ship before other Trainers.|Combattre le rival pour quitter Lavanville à la première visite.=Fight the rival to leave Lavender Town on the first visit.|Pas d’îles Sevii avant d’avoir battu le Conseil 4.=No Sevii Islands before beating the Elite Four.|Victoire : battre Red au sommet du Mont Argenté.=Win: beat Red atop Mt. Silver.|Victoire : Conseil 4 puis Pierre Rochard au Site Météore.=Win: Elite Four, then Steven at Meteor Falls.",
  );
  add(
    "Guide de démarrage=Getting started|Pour prendre le carnet en main.=Learn how to use the tracker.|Le Kaizo IronMON est un défi Pokémon très difficile : un jeu randomisé, un seul Pokémon pour combattre, et on recommence dès qu’il tombe. Kaizo Atlas garde la trace de tes essais. Les règles sont dans l’onglet=Kaizo IronMON is a very hard Pokémon challenge: a randomized game, one Pokémon to fight with, and you restart when it faints. This tracker keeps your attempts. The rules are under|Jouer une run=Playing a run|Quand la run se termine=When the run ends|Retrouver et protéger ses runs=Finding and protecting your runs|Choisis ton jeu en haut de la page.=Choose your game at the top.|Dans Jouer, entre le nom de ton Pokémon et prends-le dans les suggestions.=In Play, type your Pokémon and pick it from the suggestions.|Clique sur « Lancer le chrono », et mets-le en pause quand tu t’arrêtes.=Click Start timer, and pause it when you stop.|Après chaque victoire contre un boss, clique sur « Boss battu ».=After each boss win, click Boss beaten.|Clique sur « Mon Pokémon est tombé ».=Click My Pokémon fainted.|Complète la fiche (lieu, dresseur, adversaire) puis ajoute-la au classement.=Fill in the sheet (place, trainer, opponent) and add it to the ranking.|Pour noter une ancienne run, utilise « Noter une run à la main ».=For an old run, use Add a run manually.|« Abandonner cette run » l’efface sans créer de fiche.=Abandon this run clears it without a sheet.|Mes runs contient tes fiches, à ouvrir d’un clic, et le cimetière.=My runs holds your sheets and the graveyard.|Stats montre ta progression, et Hall of Fame tes victoires.=Stats shows your progress, Hall of Fame your wins.|Dans Mes runs, « Tout sauvegarder » crée un fichier à conserver.=In My runs, Back up everything creates a file to keep.|Ce même écran permet de le restaurer.=The same screen restores it.",
  );
  add("Partager la fiche=Share this card|Aucune run notée pour le moment.=No runs recorded yet.");
  add(
    "Mises à jour=Updates|Ce qui change sur le site.=What changes on the site.|Nouvel onglet Versions, pour suivre les mises à jour.=New Versions tab to follow updates.|Suivi des runs Kaizo IronMON sur 11 jeux.=Kaizo IronMON run tracking for 11 games.|Statistiques, Hall of Fame, règles et guide.=Statistics, Hall of Fame, rules and guide.|Partage d’une fiche en image.=Share a run card as an image.|Version française et anglaise.=French and English versions.",
  );
  add(
    "Correction du flash blanc au changement de jeu en thème sombre.=Fixed the white flash when switching games in dark theme.",
  );
  add(
    "Le site devient Kaizo Atlas, avec son logo.=The site is now Kaizo Atlas, with its logo.|Correction de portraits manquants sur Rubis Oméga / Saphir Alpha.=Fixed missing portraits in Omega Ruby / Alpha Sapphire.",
  );
  add(
    "Communauté=Community|Un compte facultatif. Ton carnet reste sur ton appareil.=An optional account. Your tracker stays on your device.|Email=Email|Mot de passe=Password|Se connecter=Sign in|Créer un compte=Create account|Connecté :=Signed in:|Se déconnecter=Sign out|Nouvel onglet Communauté : création de compte et connexion.=New Community tab: sign up and sign in.",
  );
  add(
    "Choisir le boss=Choose the boss|1. Ta progression=1. Your progress|2. La défaite=2. The defeat|3. Ton Pokémon=3. Your Pokémon|4. Souvenirs=4. Memories|Arènes et épreuves=Gyms and trials|Repaires et combats importants=Hideouts and key battles|Ligue et combat final=League and final battle|Villes, grottes, bâtiments et donjons=Towns, caves, buildings and dungeons|Sauvage=Wild|Temple de Frimapic=Snowpoint Temple|Il faut avoir battu au moins le premier champion pour enregistrer une run.=Beat at least the first gym leader to record a run.|- Classement Kaizo Pokémon non officiel · Pokémon© Nintendo / Game Freak / The Pokémon Company.=- Unofficial Pokémon Kaizo ranking · Pokémon© Nintendo / Game Freak / The Pokémon Company.|Une run s’enregistre à partir du premier champion battu.=Runs can be recorded once the first gym leader is beaten.|Fiche de run réorganisée, avec arènes, repaires et donjons par jeu.=New run form, with gyms, hideouts and dungeons for each game.|Listes plus simples à rouvrir, dernières runs cliquables, pied de page.=Easier dropdowns, clickable latest runs, footer.|Correction de l’affichage « NaN » du nombre de boss.=Fixed the NaN boss count.",
  );
  add(
    "Publier=Publish|Mettre à jour la publication=Update publication|Mes runs publiées=My published runs|Publication des runs dans la communauté, avec mise à jour et retrait.=Publish runs to the community, update and remove them.",
  );
  add(
    "Numéro de seed=Seed number|Progression=Progress|Chronomètre=Timer|Fin de la run=End of run|Ajuster le temps=Adjust time|Sauvegarde et règles.=Backup and rules.|Certains changements ne sont pas dans un fichier de sauvegarde.=Some changes are not in a backup file.|Retrait de la partie Communauté (onglet et publication).=Community section removed (tab and publishing).|Run en cours : niveau, talent, nature, capacités et seed.=Current run: level, ability, nature, moves and seed.|Nature affichée par ses effets, boutons réorganisés, thème dans le menu.=Nature shown by its effects, buttons reorganised, theme in the menu.|Avertissement avant de quitter si des changements ne sont pas sauvegardés.=Warning before leaving with changes not backed up.",
  );
  add(
    "Règles Kaizo=Kaizo rules|Règles Kaizo IronMON=Kaizo IronMON rules|Standard, Ultimate et Kaizo.=Standard, Ultimate and Kaizo.|Sauvegarde=Backup|Sauvegarder mes runs=Back up my runs|Tout sauvegarder=Back up everything|Nouvelle image de partage des runs.=New run sharing image.|Onglet Règles Kaizo complet, en français et en anglais.=Full Kaizo rules tab, in French and English.|Sauvegarde déplacée dans Mes runs ; essais et chronomètre retirés.=Backup moved to My runs; attempts and timer removed.",
  );
  add(
    "Les règles Kaizo et les natures s’affichent bien en anglais.=Kaizo rules and natures now display in English.",
  );
  add(
    "Annulation possible après la suppression d’une run.=You can undo deleting a run.|Crédits dans l’onglet Guide et aperçu du lien partagé.=Credits in the Guide tab and shared link preview.|Portraits des boss dans l’image de partage.=Boss portraits in the share image.",
  );
  add(
    "Classement=Leaderboard|Dernières runs=Latest runs|Précédent=Previous|Suivant=Next|Mon compte=My account|Retour de la Communauté : comptes, publication et classement.=Community is back: accounts, publishing and leaderboard.",
  );
  add(
    "Pseudo (seulement pour créer un compte)=Nickname (only to create an account)|3 à 20 caractères=3 to 20 characters|L’email de confirmation peut arriver dans les courriers indésirables (spam).=The confirmation email may land in your spam folder.|Vainqueurs=Winners|Choix du pseudo à la création du compte et rappel des courriers indésirables.=Choose your nickname at sign-up, plus a spam folder reminder.|Le Hall of Fame de la communauté devient « Vainqueurs ».=The community Hall of Fame is now Winners.",
  );
  add(
    "Récap d’une run publiée dans une fenêtre.=Published run recap in a pop-up.|Connexion et inscription en haut à droite.=Sign in and sign up at the top right.|Choix du thème avec un soleil et une lune.=Theme choice with a sun and a moon.",
  );
  add(
    "Facultatif et privé : ces informations ne sont pas affichées aux autres joueurs.=Optional and private: other players cannot see this.|Âge=Age|Sexe=Gender|Non précisé=Not specified|Homme=Male|Femme=Female|Pays d’origine=Country of origin|Enregistrer mon profil=Save my profile|Annulation d’une suppression, crédits et aperçu du lien.=Undo delete, credits and link preview.|Communauté : comptes avec pseudo, publication, classement et récap des runs.=Community: accounts with nicknames, publishing, leaderboard and run recaps.|Connexion en haut à droite, profil facultatif et thème soleil ou lune.=Sign-in at the top right, optional profile and sun or moon theme.|Partage à partir du premier boss battu.=Sharing from the first boss beaten.|Suivi des runs Kaizo IronMON sur 11 jeux, en français et en anglais.=Kaizo IronMON run tracking for 11 games, in French and English.|Run en cours, fiches, statistiques, Hall of Fame et sauvegarde.=Current run, run cards, statistics, Hall of Fame and backup.|Règles Kaizo, guide de démarrage et image de partage.=Kaizo rules, getting started guide and share image.",
  );
  add(
    "Onglet Admin pour vérifier ou contester les runs.=Admin tab to verify or dispute runs.|3 runs publiées par jeu : la moins avancée est remplacée.=3 published runs per game: the shortest one is replaced.|Mes runs publiées dans le compte, et repère « Partagée » dans Mes runs.=My published runs in your account, and a Shared tag in My runs.|Proposition de partage quand tu bats ton record.=Share prompt when you beat your record.|Mes runs : les 15 meilleures, avec la fiche en fenêtre.=My runs: the best 15, with the card in a pop-up.|Sécurité renforcée et bouton lune plus visible en thème clair.=Stronger security and a clearer moon button in light theme.|Annulation d’une suppression, crédits et aperçu du lien partagé.=Undo delete, credits and shared link preview.|Portraits des boss dans l’image de partage.=Boss portraits in the share image.|Retour de la Communauté : comptes, publication et classement (Progression, Dernières runs, Vainqueurs).=Community is back: accounts, publishing and leaderboard.|Choix du pseudo à l’inscription et rappel des courriers indésirables.=Nickname at sign-up and spam folder reminder.|Récap d’une run publiée dans une fenêtre.=Published run recap in a pop-up.|Connexion et inscription en haut à droite, profil facultatif.=Sign-in at the top right, optional profile.|Thème choisi avec un soleil et une lune.=Theme picked with a sun and a moon.|Partage à partir du premier boss battu, sans pop-up à l’actualisation.=Sharing from the first boss, no pop-up on refresh.|Suivi des runs Kaizo IronMON sur 11 jeux, avec boss, lieux et sprites de chaque jeu.=Kaizo IronMON tracking for 11 games, with bosses, places and sprites.|Site nommé Kaizo Atlas, avec son logo et un pied de page.=Site named Kaizo Atlas, with its logo and a footer.|Version française et anglaise.=French and English versions.|Run en cours : niveau, talent, nature, capacités et seed.=Current run: level, ability, nature, moves and seed.|Fiche de run en plusieurs parties, avec arènes, repaires et donjons.=Run form in parts, with gyms, hideouts and dungeons.|Types illustrés, capacités colorées et natures affichées par leurs effets.=Type icons, coloured moves and natures shown by their effects.|Statistiques, classement, cimetière et Hall of Fame.=Statistics, ranking, graveyard and Hall of Fame.|Règles Kaizo complètes et guide de démarrage.=Full Kaizo rules and getting started guide.|Sauvegarde, restauration et rappel de sauvegarde.=Backup, restore and backup reminder.|Image de partage d’une run.=Run sharing image.|Onglet Versions et thème clair ou sombre.=Versions tab and light or dark theme.|Première version de la Communauté (retirée ensuite, puis revenue en 1.1).=First version of the Community (removed, then back in 1.1).|Chronomètre et compteur d’essais retirés.=Timer and attempt counter removed.|Corrections : flash blanc, portraits manquants, affichage « NaN », anglais des règles.=Fixes: white flash, missing portraits, NaN display, English rules.|Vérification des runs publiées.=Review of published runs.|En attente=Pending|Vérifiées=Verified|Contestées=Disputed|Administration=Administration",
  );
  add("Pied de page replacé en bas de l’onglet Admin.=Footer moved back to the bottom of the Admin tab.");
  add(
    "Carte de dresseur dans le compte, avec tes victoires Kaizo.=Trainer card in your account, with your Kaizo wins.|Choix du sprite de ton dresseur.=Choose your trainer sprite.|Contrôles de sécurité renforcés.=Stronger security checks.",
  );
  add("Préparation du référencement sur Google.=Getting ready for Google search.");
  add(
    "Badges : Créateur, Admin, Modérateur, Membre et Invité.=Badges: Creator, Admin, Moderator, Member and Guest.|Les modérateurs peuvent vérifier les runs.=Moderators can review runs.",
  );
  add(
    "Pseudo et badge en haut à gauche, jeu et langue à droite.=Nickname and badge at the top left, game and language on the right.|Badges corrigés dans le classement.=Fixed badges in the leaderboard.",
  );
  add(
    "Membres=Members|Les dresseurs inscrits et leurs runs partagées.=Registered trainers and their shared runs.|Chercher un pseudo=Search a nickname|🛡️ Panneau Admin=🛡️ Admin panel|Onglet Membres, avec la date d’inscription et les runs partagées de chacun.=Members tab, with join date and each member’s shared runs.|Photo de profil personnalisée.=Custom profile picture.|Panneau Admin placé en haut, à côté du pseudo.=Admin panel moved to the top, next to the nickname.|Plus de dresseurs pour la carte, classés en Homme et Femme.=More card trainers, split into Male and Female.",
  );
  add(
    "Confidentialité=Privacy|Mise à jour le 25/12/2026.=Updated 25/12/2026.|Page de confidentialité.=Privacy page.|Changer de photo ou revenir à un sprite de dresseur.=Change your picture or go back to a trainer sprite.|Paliers de Poké Balls sur la carte de dresseur.=Poké Ball ranks on the trainer card.",
  );
  add(
    "Une question, un bug ou une demande sur tes données ? Écris à l’équipe.=A question, a bug or a data request? Write to the team.|Connecte-toi pour envoyer un message et lire la réponse ici.=Sign in to send a message and read the reply here.|Sujet=Subject|Message=Message|Envoyer=Send|✉ Messages=✉ Messages|Onglet Contact, avec les réponses de l’équipe sur le site.=Contact tab, with team replies on the site.|Messagerie réservée aux admins dans le Panneau Admin, avec alerte par email.=Admin-only inbox in the Admin panel, with email alerts.|Soleil et lune sous les drapeaux FR et EN, à la même taille.=Sun and moon under the FR and EN flags, at the same size.",
  );
  add(
    "Photo de profil placée au-dessus des dresseurs.=Profile picture moved above the trainers.|Choix du jeu placé au-dessus du classement.=Game choice moved above the ranking.",
  );
  add(
    "🚩 Signalements=🚩 Reports|Pseudos=Nicknames|Mot de passe oublié.=Forgotten password.|Suppression de son compte et demande de changement de pseudo.=Account deletion and nickname change requests.|Signalement d’une run.=Report a run.|Pastilles de notification.=Notification badges.",
  );
  add(
    "Carte de dresseur et runs publiées réservées aux membres connectés.=Trainer card and published runs are for signed-in members only.|Fenêtre dédiée au mot de passe oublié et à l’email de confirmation.=Dedicated window for forgotten password and confirmation email.",
  );
  add("Onglet Membres réservé aux membres connectés.=Members tab is for signed-in members only.");
  add(
    "Page Bingo redessinée et plus claire.=Redesigned, clearer Bingo page.|Un badge d’arène à gagner chaque semaine, à collectionner sur la carte de dresseur.=A gym badge to win each week, collected on your trainer card.|Guide à côté de la grille du Bingo et cases sans jeu imposé.=Guide next to the Bingo grid, no more forced game.|Badges aléatoires et onglet « Badges » dans le profil.=Random badges and a Badges tab in the profile.|Badge attribué à partir de 10 points validés avec vidéo.=Badge awarded from 10 video-verified points.|5 runs publiées par jeu au lieu de 3.=5 published runs per game instead of 3.|Bingo : capture du jeu et du tracker à la place de la vidéo.=Bingo: screenshot of game and tracker instead of a video.|Page Bingo corrigée au changement de langue et mieux disposée.=Bingo page fixed on language switch, with a better layout.|Nettoyage du code et chargement des images optimisé.=Code cleanup and faster image loading.|Nouvelles récompenses du Bingo sans vérification : friandises et Poké Poupées.=New Bingo rewards with no review: sweets and Poké Dolls.|Collection de Pokémon shiny à la place des friandises et des Poké Poupées.=A shiny Pokémon collection replaces sweets and Poké Dolls.|Runs publiées déplacées dans « Mes runs ».=Published runs moved to My runs.|Badges classés par région.=Badges sorted by region.|Nouvelle page « Mes shiny » : mise en scène, compagnon et boîte par génération.=New My shinies page: spotlight, partner and a box per generation.|Fenêtre du compte simplifiée.=Simpler account window.|Profil : informations visibles, déconnexion et enregistrement en bas.=Profile: details visible, sign out and save at the bottom.|Onglet « Mon carnet » et marges des runs publiées.=My logbook tab and spacing for published runs.|Grille du Bingo à la hauteur du guide.=Bingo grid as tall as the guide.|Boutons du profil inversés.=Profile buttons swapped.|Guide complété : compte, partage, Bingo et aide.=Expanded guide: account, sharing, Bingo and help.|Message d’accueil à la première visite.=Welcome message on first visit.|Anciennes versions repliées.=Older versions collapsed.|Bingo=Bingo|Bingo Kaizo=Kaizo Bingo|Bingo Kaizo de la semaine, avec classement et badge du gagnant.=Weekly Kaizo Bingo, with ranking and a winner badge.|Alerte quand un choix risque d’enfreindre les règles.=Warning when a choice may break the rules.|Code du site remis au propre.=Site code cleaned up.|Nouveau style calé sur le logo : violet cosmique, argent et rouge.=New look based on the logo: cosmic violet, silver and red.|Titres en lettres gravées et logo mis en valeur dans le menu.=Engraved-style headings and a highlighted logo in the menu.|Thèmes sombre et clair entièrement retravaillés.=Dark and light themes fully reworked.|Boutons, champs et fenêtres plus lisibles.=Clearer buttons, fields and windows.|Sauvegarde : date de la dernière sauvegarde, rappel plus tôt, export de tous les jeux daté.=Backup: last backup date, earlier reminder, dated export of all games.|Image de partage au nouveau style.=Share image in the new style.|Stats : évolution du record, taux de réussite par boss, export CSV.=Stats: record over time, boss win rate, CSV export.|Chargement allégé : style, script et images séparés.=Lighter loading: style, script and images split into files.|Accessibilité : contrastes, lien d’évitement, textes alternatifs et moins d’animations.=Accessibility: contrast, skip link, text alternatives and less motion.|Aller au contenu=Skip to content|Évolution du record=Record over time|Taux de réussite par boss=Boss win rate|Résumé et export=Summary and export|Logo du menu remis à sa forme d’origine.=Menu logo restored to its original shape.|Champ Pokémon de la run en cours : on peut choisir un autre Pokémon sans effacer le nom.=Current run Pokémon field: pick another Pokémon without clearing the name.|Capacités de la run en cours : on choisit une autre capacité sans effacer le nom.=Current run moves: pick another move without clearing the name.|Noms anglais : l’attaque « Vol » s’affiche « Fly », et la liste des capacités n’est plus retraduite à tort.=English names: the move Vol now shows Fly, and the move list is no longer mistranslated.|Noms des Pokémon et des attaques vérifiés : complets et conformes.=Pokémon and move names checked: complete and correct.|Page Jouer repensée : run en cours plus lisible, fiche du Pokémon à part, fin de run et dernières runs en cartes.=Redesigned Play page: clearer current run, Pokémon card in its own box, end-of-run and latest runs as cards.|Page Versions repensée : sommaire des versions, carte pour la version en cours et anciennes versions repliées avec leur date.=Redesigned Versions page: version list, card for the current version and older versions folded with their date.|Tape son nom, puis choisis-le dans la liste.=Type its name, then pick it from the list.|Fiche du Pokémon=Pokémon card|Facultatif, pour la fiche de run.=Optional, for the run card.|Fin de run=End of run|Ton Pokémon=Your Pokémon|Ton Pokémon est tombé ?=Did your Pokémon faint?|Note la run pour la retrouver dans Mes runs.=Record the run to find it again in My runs.|Une run terminée plus tôt ?=A run from earlier?|Ajoute-la à la main avec sa fiche complète.=Add it by hand with its full card.|Tout voir →=See all →|Les boss dans l’ordre ; les battus sont en couleur.=Bosses in order; beaten ones are in colour.|Boss battus=Bosses beaten|La grille de la semaine=This week’s grid|Coche les cases avec tes runs notées cette semaine.=Tick boxes with the runs you recorded this week.|point par case=point per box|par ligne ou diagonale=per line or diagonal|pour la grille complète=for a full grid|Seules les runs notées cette semaine comptent.=Only runs recorded this week count.|Classement de la semaine=This week’s leaderboard|Les points validés comptent pour le badge.=Verified points count towards the badge.|Page Bingo repensée : badge et shiny de la semaine mis en avant, grille plus lisible, guide en étapes et classement en cartes.=Redesigned Bingo page: badge and shiny of the week highlighted, clearer grid, step-by-step guide and leaderboard cards.|Grille du Bingo : cases validées plus visibles et barre de progression de la semaine.=Bingo grid: ticked boxes stand out more and a weekly progress bar.|Synchronisation des runs avec le compte : envoie et retrouve ton carnet sur tous tes appareils.=Sync runs with your account: upload and find your logbook on all your devices.|Bingo : historique des semaines passées et suivi de tes envois (en attente ou validés).=Bingo: history of past weeks and status of your submissions (pending or verified).|Mes runs : recherche par Pokémon, lieu ou dresseur, filtres par type et résultat, tri par date ou par score.=My runs: search by Pokémon, place or trainer, filters by type and result, sort by date or score.|Statistiques : objectif du prochain boss et image de tes statistiques à partager.=Stats: next boss goal and a stats image to share.|Statistiques : image repensée dans le style des fiches de run.=Stats: new image in the style of the run cards.|Formes d’Alola ajoutées à la liste des Pokémon de Soleil / Lune et Ultra.=Alolan forms added to the Pokémon list for Sun / Moon and Ultra.|Chercher un Pokémon, un lieu, un dresseur=Search a Pokémon, a place, a trainer|Tous les résultats=All results|Victoires=Wins|Sans victoire=Without a win|Trier=Sort|Résultat=Result|Du meilleur au moins bon=Best to worst|Essai le plus récent=Newest attempt|Essai le plus ancien=Oldest attempt|Réinitialiser=Reset|Semaines passées=Past weeks|Les champions et leur grille.=Winners and their grid.",
  );
  add(
    "Rouge / Bleu / Jaune=Red / Blue / Yellow|Or / Argent / Cristal=Gold / Silver / Crystal|Rouge Feu / Vert Feuille=FireRed / LeafGreen|Émeraude=Emerald|Platine=Platinum|Or HeartGold / Argent SoulSilver=HeartGold / SoulSilver|Noir / Blanc=Black / White|Noir 2 / Blanc 2=Black 2 / White 2|Rubis Oméga / Saphir Alpha=Omega Ruby / Alpha Sapphire|Soleil / Lune et Ultra=Sun / Moon and Ultra",
  );
  add(
    "Pierrick=Roark|Flo=Gardenia|Kiméra=Fantina|Mélina=Maylene|Lovis=Crasher Wake|Hélio=Cyrus|Charles=Byron|Saturne=Saturn|Gladys=Candice|Tanguy=Volkner|Terry=Bertha|Adrien=Flint|Lucio=Lucian|Mars et Jupiter=Mars and Jupiter|Albert=Falkner|Hector=Bugsy|Blanche=Whitney|Mortimer=Morty|Frédo=Pryce|Lambda=Petrel|Ariane=Ariana|Amos=Archer|Sandra=Clair|Clément=Will|Aldo=Bruno|Marion=Karen|Peter=Lance|Major Bob=Lt. Surge|Morgane=Sabrina|Jeannine=Janine|Ondine=Misty|Pierre=Brock|Auguste=Blaine|Olga=Lorelei|Rival=Rival|Bastien=Brawly|Voltère=Wattson|Max=Maxie|Adriane=Flannery|Alizée=Winona|Lévy et Tatia=Tate and Liza|Arthur=Archie|Damien=Sidney|Spectra=Phoebe|Aragon=Drake|Marc=Wallace|Pierre Rochard=Steven|Trio d’Ogoesse=Striaton trio|Aloé=Lenora|Artie=Burgh|Inezia=Elesa|Bardane=Clay|Carolina=Skyla|Zhu=Brycen|Watson/Iris=Drayden/Iris|Watson=Drayden|Anis=Shauntal|Pieris=Grimsley|Percila=Caitlin|Kunz=Marshal|Ghetis=Ghetsis|Tcheren=Cheren|Strykna=Roxie|Amana=Marlon|Nikolaï=Colress|Violette=Viola|Lino=Grant|Cornélia=Korrina|Amaro=Ramos|Lem=Clemont|Valériane=Valerie|Astera=Olympia|Urup=Wulfric|Narcisse=Siebold|Thyrus=Wikstrom|Dracéna=Drasna|Dianthéa=Diantha|Pectorius=Hala|Alyxia=Olivia|Danh=Nanu|Elsa-Mina=Lusamine|Paulie=Hapu|Molène=Molayne|Margie=Acerola|Tili=Hau",
  );
  add(
    "Bonaugure=Twinleaf Town|Littorella=Sandgem Town|Féli-Cité=Jubilife City|Charbourg=Oreburgh City|Floraville=Floaroma Town|Vestigion=Eterna City|Unionpolis=Hearthome City|Bonville=Solaceon Town|Voilaroc=Veilstone City|Verchamps=Pastoria City|Célestia=Celestic Town|Joliberges=Canalave City|Frimapic=Snowpoint City|Rivamar=Sunyshore City|Lac Vérité=Lake Verity|Lac Courage=Lake Valor|Lac Savoir=Lake Acuity|Mine de Charbourg=Oreburgh Mine|Chemin Rocheux=Ravaged Path|Forêt de Vestigion=Eterna Forest|Vieux Château=Old Chateau|Grotte Revêche=Wayward Cave|Mont Couronné=Mt. Coronet|Grand Marais=Great Marsh|Île de Fer=Iron Island|Éoliennes de Floraville=Valley Windworks|Éoliennes=Windworks|Bâtiment Galaxie=Galactic Building|QG Galaxie=Galactic HQ|Colonnes Lances=Spear Pillar|Monde Distorsion=Distortion World|Route Victoire=Victory Road|Ligue Pokémon=Pokémon League|Plateau Indigo=Indigo Plateau|Argenta=Pewter City|Azuria=Cerulean City|Carmin=Vermilion City|Céladopole=Celadon City|Parmanie=Fuchsia City|Safrania=Saffron City|Cramois’Île=Cinnabar Island|Cramois'Île=Cinnabar Island|Jadielle=Viridian City|Repaire Rocket=Rocket Hideout|Mauville=Violet City|Puits Ramoloss=Slowpoke Well|Écorcia=Azalea Town|Doublonville=Goldenrod City|Rosalia=Ecruteak City|Irisia=Cianwood City|Oliville=Olivine City|Acajou=Mahogany Town|Ébènelle=Blackthorn City|Tour Radio=Radio Tower|Îles Écume=Seafoam Islands|Mont Argenté=Mt. Silver|Mérouville=Rustboro City|Myokara=Dewford Town|Lavandia=Mauville City|Mont Chimnée=Mt. Chimney|Vermilava=Lavaridge Town|Clémenti-Ville=Petalburg City|Cimetronelle=Fortree City|Algatia=Mossdeep City|Atalanopolis=Sootopolis City|Caverne Fondmer=Seafloor Cavern|Site Météore=Meteor Falls",
  );
  const NAT =
    "Hardy,Lonely,Brave,Adamant,Naughty,Bold,Docile,Relaxed,Impish,Lax,Timid,Hasty,Serious,Jolly,Naive,Modest,Mild,Quiet,Bashful,Rash,Calm,Gentle,Sassy,Careful,Quirky".split(
      ",",
    );
  "Hardi,Solo,Brave,Rigide,Mauvais,Assuré,Docile,Relax,Malin,Lâche,Timide,Pressé,Sérieux,Jovial,Naïf,Modeste,Doux,Discret,Pudique,Foufou,Calme,Gentil,Malpoli,Prudent,Bizarre"
    .split(",")
    .forEach((f, i) => (D[f] = D[f] || NAT[i]));
  "Normal=Normal|Combat=Fighting|Vol=Flying|Poison=Poison|Sol=Ground|Roche=Rock|Insecte=Bug|Spectre=Ghost|Acier=Steel|Feu=Fire|Eau=Water|Plante=Grass|Électrik=Electric|Psy=Psychic|Glace=Ice|Dragon=Dragon|Ténèbres=Dark|Fée=Fairy"
    .split("|")
    .forEach((p) => {
      const [a, b] = p.split("=");
      D[a] = b;
    });
  for (const d of [MEN, AEN]) for (const [en, fr] of Object.entries(d)) D[fr] = D[fr] || en;
  ALL.forEach((n, i) => (D[n] = D[n] || EN[i]));
  for (const l of Object.values(FORMES)) for (const x of l) D[x[0]] = D[x[0]] || x[1];
  const R = [
    [/^Combat contre (.+) \((.+)\)$/, (m, n, l) => "Battle vs " + (D[n] || n) + " (" + (D[l] || l) + ")"],
    [/^Ligue : (.+)$/, (m, n) => "League: " + (D[n] || n)],
    [/^Grande Épreuve de (.+)$/, (m, c) => (D[c] || c) + " Grand Trial"],
    [/^Essai n° (\d+), (.+)$/, (m, n, l) => "Attempt #" + n + ", " + (D[l] || l)],
    [/^(.+) × (\d+)$/, (m, l, n) => (D[l] || l) + " × " + n],
    [/^Essai n° (\d+)/, "Attempt #$1"],
    [/^essai n° (\d+)/, "attempt #$1"],
    [/^Niv\. (\d+), soit environ (\d+)$/, "Lv. $1, about $2"],
    [/^Niv\. (\d+)$/, "Lv. $1"],
    [/^(\d+ \/ \d+) boss, prochain :$/, "$1 bosses, next:"],
    [/^(\d+ \/ \d+) boss$/, "$1 bosses"],
    [/^(\d+) run\(s\), record : (\d+) boss sur (\d+)/, "$1 run(s), record: $2 of $3 bosses"],
    [/^Essais au total : (\d+) \(dont (\d+) notés\)$/, "Total attempts: $1 ($2 recorded)"],
    [/^(\d+) run\(s\) arrêtée\(s\) avant de le battre$/, "$1 run(s) stopped before beating it"],
    [/^(\d+) run\(s\) notée\(s\) depuis ta dernière sauvegarde\.$/, "$1 run(s) since your last backup."],
    [
      /^Jusqu’à (\d+) Pokémon favoris autorisés pour ce jeu\.$/,
      "Up to $1 favorite Pokémon allowed for this game.",
    ],
    [/^Propre à (.+)$/, (m, g) => "Specific to " + (D[g] || g)],
    [/^(\d+)\. (.+)$/, (m, n, p) => n + ". " + (D[p] || p)],
    [/^Ligue vaincue à l’essai n° (\d+)$/, "League beaten on attempt #$1"],
    [/^Encore vide.*/, "Still empty. Your first win will appear here."],
    [/^Arène de (.+)$/, (m, c) => (D[c] || c) + " Gym"],
  ];
  const t = (s) => {
    const k = s.trim();
    if (!k) return s;
    let v = D[k];
    if (v === undefined) {
      const r = R.find((x) => x[0].test(k));
      if (r) v = k.replace(r[0], r[1]);
      else if (k.includes(" · ")) v = k.split(" · ").map(t).join(" · ");
    }
    return v === undefined ? s : s.replace(k, () => v);
  };
  const node = (n) => {
    if (n.nodeType == 3) {
      const p = n.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return;
      /* les listes de choix ont déjà leur libellé anglais : on ne les retraduit pas */
      if (p.nodeName == "OPTION" && p.parentNode && p.parentNode.nodeName == "DATALIST") return;
      if (p.nodeName == "OPTION" && !p.hasAttribute("value")) p.setAttribute("value", p.textContent);
      const k = n.nodeValue.trim(),
        /* une attaque « Vol » se traduit Fly, pas Flying comme le type */
        v =
          p.classList && p.classList.contains("move") && MEN_FR[k]
            ? n.nodeValue.replace(k, () => MEN_FR[k])
            : t(n.nodeValue);
      if (v != n.nodeValue) n.nodeValue = v;
      return;
    }
    if (n.nodeType != 1) return;
    for (const a of ["placeholder", "aria-label", "title", "label"]) {
      const o = n.getAttribute(a);
      if (o) {
        const v = t(o);
        if (v != o) n.setAttribute(a, v);
      }
    }
    n.childNodes.forEach(node);
  };
  add(
    "Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.3.1.=Windows app update: Kaizo Atlas Companion 0.3.1.|Correction des IV en direct sur Or HeartGold / Argent SoulSilver : l’application utilise maintenant le bon dossier du tracker, donc les stats de base de la run et les IV sont lus au bon endroit.=Fixed live IVs on HeartGold / SoulSilver: the app now uses the correct tracker folder, so run base stats and IVs are read from the right place.|Au démarrage, si le dossier du tracker est resté sur l’autre jeu, l’application le corrige automatiquement.=At startup, if the tracker folder is still on the other game, the app fixes it automatically.",
  );
  add(
    "Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.3.3.=Windows app update: Kaizo Atlas Companion 0.3.3.|Correction des IV manquants sur les fiches de run : les stats de base du randomizer sont actualisées à chaque nouvelle run, et les stats et IV sont lus dans le fichier .pastlog quand le direct n’a rien vu.=Fixed missing IVs on run cards: randomizer base stats now refresh for each new run, and stats and IVs are read from the .pastlog file when live view saw nothing.",
  );
  add(
    "Mise à jour de l’application Windows : Kaizo Atlas Compagnon 0.3.2.=Windows app update: Kaizo Atlas Companion 0.3.2.|Correction du parcours Or HeartGold / Argent SoulSilver : les 26 boss tiennent maintenant dans la bande, même avec une fenêtre étroite. Auguste, Blue et Red ne sont plus coupés.=Fixed the HeartGold / SoulSilver path: all 26 bosses now fit in the strip, even in a narrow window. Blaine, Blue and Red are no longer cut off.",
  );
  add(
    "Mon profil=My profile|Ton identité de dresseur, ta progression et ta collection.=Your trainer identity, progress and collection.|NOUVEAU · APPLICATION WINDOWS=NEW · WINDOWS APP|Télécharger=Download|Découvrir Kaizo Atlas Compagnon 0.3.4=Discover Kaizo Atlas Companion 0.3.4|Carnet=Logbook|Découvrir=Discover|Statistiques=Stats|Le journal du site et de l’application Windows.=The site and Windows app changelog.|Journal de bord=Changelog|Une grande mise à jour du site : nouveau design, Bingo connecté à l’application, vraie page de profil et fiches de run plus compactes.=A major site update: new design, Bingo connected to the app, a real profile page and more compact run cards.|Design, Bingo, profil, fiches=Design, Bingo, profile, cards|Télécharger l’installeur=Download the installer|Choisir le journal=Choose the changelog|Mises à jour du site=Site updates|Mises à jour de l’application=App updates|Les runs envoyées par l’application remplissent la grille automatiquement.=Runs sent by the app fill the grid automatically.|Seules les runs terminées cette semaine avec l’application comptent. Aucune validation manuelle.=Only runs finished this week with the app count. No manual review.|Tous les points de l’application comptent pour le badge.=All app points count for the badge.|Infos=Info|BÊTA=BETA|Avant la 3.0=Before 3.0|Toutes les versions du site=All site versions",
  );
  node(document.body);
  new window.MutationObserver((l) =>
    l.forEach((m) => (m.type == "characterData" ? node(m.target) : m.addedNodes.forEach(node))),
  ).observe(document.body, { childList: true, subtree: true, characterData: true });
  const c = window.confirm;
  window.confirm = (m) =>
    c.call(
      window,
      m.startsWith("Abandonner")
        ? "Abandon the current run? It will be erased."
        : m.startsWith("Remplacer")
          ? "Replace current data with this backup?"
          : m,
    );
})();
