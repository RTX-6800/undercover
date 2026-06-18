/* Base de mots du jeu Undercover (français).
 * Chaque entrée est une PAIRE de mots PROCHES mais DISTINCTS.
 * En jeu, l'app tire au sort lequel des deux est le mot des "civils"
 * et lequel est celui des "undercover". Le but : que les descriptions
 * se chevauchent assez pour créer le doute.
 *
 * Ce fichier est la SOURCE de travail. Le contenu est aussi intégré
 * directement dans index.html pour avoir une app autonome en un seul fichier.
 */
const WORD_PAIRS = [
  // --- Animaux ---
  ["Chat", "Tigre"], ["Chien", "Loup"], ["Lion", "Tigre"], ["Cheval", "Âne"],
  ["Lapin", "Lièvre"], ["Souris", "Rat"], ["Grenouille", "Crapaud"], ["Tortue", "Escargot"],
  ["Dauphin", "Requin"], ["Baleine", "Dauphin"], ["Aigle", "Faucon"], ["Hibou", "Chouette"],
  ["Abeille", "Guêpe"], ["Papillon", "Libellule"], ["Mouche", "Moustique"], ["Crocodile", "Alligator"],
  ["Léopard", "Guépard"], ["Singe", "Gorille"], ["Pingouin", "Manchot"], ["Canard", "Oie"],
  ["Poule", "Dinde"], ["Mouton", "Chèvre"], ["Vache", "Taureau"], ["Cochon", "Sanglier"],
  ["Renard", "Loup"], ["Ours", "Panda"], ["Écureuil", "Marmotte"], ["Hérisson", "Porc-épic"],
  ["Serpent", "Anguille"], ["Araignée", "Scorpion"], ["Fourmi", "Termite"], ["Coccinelle", "Scarabée"],
  ["Pieuvre", "Calmar"], ["Crabe", "Homard"], ["Crevette", "Écrevisse"], ["Saumon", "Truite"],
  ["Perroquet", "Perruche"], ["Pigeon", "Tourterelle"], ["Corbeau", "Corneille"], ["Moineau", "Mésange"],
  ["Cygne", "Oie"], ["Flamant", "Héron"], ["Autruche", "Émeu"], ["Zèbre", "Cheval"],
  ["Girafe", "Autruche"], ["Éléphant", "Rhinocéros"], ["Hippopotame", "Rhinocéros"], ["Chameau", "Dromadaire"],
  ["Kangourou", "Wallaby"], ["Koala", "Paresseux"], ["Loutre", "Castor"], ["Phoque", "Otarie"],
  ["Cerf", "Biche"], ["Chevreuil", "Cerf"], ["Belette", "Furet"], ["Taupe", "Musaraigne"],
  ["Chauve-souris", "Hirondelle"], ["Méduse", "Anémone"], ["Étoile de mer", "Oursin"], ["Hamster", "Cochon d'Inde"],

  // --- Fruits & légumes ---
  ["Citron", "Orange"], ["Clémentine", "Mandarine"], ["Pamplemousse", "Orange"], ["Pomme", "Poire"],
  ["Pêche", "Abricot"], ["Nectarine", "Pêche"], ["Prune", "Mirabelle"], ["Cerise", "Griotte"],
  ["Fraise", "Framboise"], ["Myrtille", "Cassis"], ["Mûre", "Framboise"], ["Raisin", "Groseille"],
  ["Banane", "Plantain"], ["Ananas", "Mangue"], ["Kiwi", "Figue"], ["Melon", "Pastèque"],
  ["Avocat", "Kiwi"], ["Noix", "Noisette"], ["Amande", "Cacahuète"], ["Châtaigne", "Marron"],
  ["Tomate", "Poivron"], ["Courgette", "Concombre"], ["Aubergine", "Courgette"], ["Carotte", "Panais"],
  ["Navet", "Radis"], ["Pomme de terre", "Patate douce"], ["Oignon", "Échalote"], ["Ail", "Oignon"],
  ["Poireau", "Ciboule"], ["Chou", "Chou-fleur"], ["Brocoli", "Chou-fleur"], ["Épinard", "Salade"],
  ["Petit pois", "Haricot"], ["Lentille", "Pois chiche"], ["Champignon", "Truffe"], ["Courge", "Citrouille"],
  ["Betterave", "Radis"], ["Maïs", "Blé"], ["Asperge", "Poireau"], ["Artichaut", "Endive"],

  // --- Nourriture & plats ---
  ["Pizza", "Quiche"], ["Tarte", "Quiche"], ["Crêpe", "Galette"], ["Gaufre", "Crêpe"],
  ["Hamburger", "Sandwich"], ["Hot-dog", "Sandwich"], ["Pâtes", "Riz"], ["Spaghetti", "Tagliatelle"],
  ["Lasagne", "Gratin"], ["Soupe", "Velouté"], ["Purée", "Mousseline"], ["Frites", "Chips"],
  ["Pain", "Brioche"], ["Baguette", "Ficelle"], ["Croissant", "Pain au chocolat"], ["Beignet", "Donut"],
  ["Gâteau", "Tarte"], ["Crème brûlée", "Flan"], ["Mousse au chocolat", "Tiramisu"], ["Glace", "Sorbet"],
  ["Yaourt", "Fromage blanc"], ["Confiture", "Marmelade"], ["Miel", "Sirop"], ["Beurre", "Margarine"],
  ["Sel", "Poivre"], ["Sucre", "Miel"], ["Moutarde", "Mayonnaise"], ["Ketchup", "Mayonnaise"],
  ["Saucisse", "Merguez"], ["Jambon", "Bacon"], ["Steak", "Escalope"], ["Poulet", "Dinde"],
  ["Omelette", "Œuf au plat"], ["Sushi", "Maki"], ["Couscous", "Tajine"], ["Paella", "Risotto"],
  ["Raclette", "Fondue"], ["Cookie", "Sablé"], ["Macaron", "Meringue"], ["Bonbon", "Chocolat"],
  ["Chewing-gum", "Bonbon"], ["Pop-corn", "Chips"], ["Céréales", "Muesli"], ["Biscotte", "Cracker"],

  // --- Boissons ---
  ["Café", "Thé"], ["Expresso", "Café"], ["Cappuccino", "Latte"], ["Thé", "Tisane"],
  ["Chocolat chaud", "Café au lait"], ["Eau", "Limonade"], ["Soda", "Limonade"], ["Coca", "Pepsi"],
  ["Jus d'orange", "Jus de pomme"], ["Smoothie", "Milkshake"], ["Lait", "Crème"], ["Vin", "Champagne"],
  ["Bière", "Cidre"], ["Whisky", "Rhum"], ["Vodka", "Gin"], ["Cocktail", "Punch"],
  ["Sirop", "Grenadine"], ["Eau gazeuse", "Eau plate"], ["Café glacé", "Thé glacé"], ["Mojito", "Caïpirinha"],

  // --- Transports ---
  ["Métro", "Tramway"], ["Bus", "Car"], ["Train", "TGV"], ["Tramway", "Train"],
  ["Voiture", "Camionnette"], ["Camion", "Bus"], ["Moto", "Scooter"], ["Vélo", "Trottinette"],
  ["Avion", "Hélicoptère"], ["Bateau", "Ferry"], ["Voilier", "Yacht"], ["Sous-marin", "Bateau"],
  ["Fusée", "Navette"], ["Montgolfière", "Parachute"], ["Taxi", "VTC"], ["Ambulance", "Camion de pompiers"],
  ["Tracteur", "Bulldozer"], ["Skate", "Trottinette"], ["Téléphérique", "Télésiège"], ["Paquebot", "Cargo"],
  ["Jet-ski", "Bateau"], ["Canoë", "Kayak"], ["Pédalo", "Barque"], ["Funiculaire", "Téléphérique"],

  // --- Lieux & bâtiments ---
  ["Plage", "Désert"], ["Montagne", "Colline"], ["Forêt", "Jungle"], ["Lac", "Étang"],
  ["Rivière", "Fleuve"], ["Mer", "Océan"], ["Île", "Presqu'île"], ["Volcan", "Montagne"],
  ["Grotte", "Tunnel"], ["Cascade", "Fontaine"], ["Champ", "Prairie"], ["Marais", "Étang"],
  ["Ville", "Village"], ["Quartier", "Banlieue"], ["Rue", "Avenue"], ["Place", "Parc"],
  ["Maison", "Appartement"], ["Villa", "Chalet"], ["Château", "Palais"], ["Cabane", "Tente"],
  ["Hôtel", "Auberge"], ["Hôpital", "Clinique"], ["École", "Collège"], ["Université", "Lycée"],
  ["Église", "Cathédrale"], ["Mosquée", "Temple"], ["Musée", "Galerie"], ["Bibliothèque", "Librairie"],
  ["Cinéma", "Théâtre"], ["Stade", "Gymnase"], ["Piscine", "Spa"], ["Restaurant", "Brasserie"],
  ["Café", "Bar"], ["Boulangerie", "Pâtisserie"], ["Supermarché", "Épicerie"], ["Marché", "Bazar"],
  ["Pharmacie", "Parfumerie"], ["Banque", "Poste"], ["Gare", "Aéroport"], ["Port", "Quai"],
  ["Prison", "Caserne"], ["Usine", "Entrepôt"], ["Ferme", "Grange"], ["Zoo", "Aquarium"],
  ["Parc d'attractions", "Fête foraine"], ["Camping", "Bivouac"], ["Pont", "Viaduc"], ["Phare", "Tour"],

  // --- Pièces & mobilier ---
  ["Cuisine", "Salle à manger"], ["Salon", "Séjour"], ["Chambre", "Bureau"], ["Salle de bain", "Toilettes"],
  ["Grenier", "Cave"], ["Garage", "Cabanon"], ["Balcon", "Terrasse"], ["Jardin", "Cour"],
  ["Canapé", "Fauteuil"], ["Chaise", "Tabouret"], ["Table", "Bureau"], ["Lit", "Canapé-lit"],
  ["Armoire", "Commode"], ["Étagère", "Bibliothèque"], ["Placard", "Tiroir"], ["Miroir", "Tableau"],
  ["Lampe", "Lustre"], ["Rideau", "Store"], ["Tapis", "Moquette"], ["Coussin", "Oreiller"],
  ["Couette", "Couverture"], ["Drap", "Housse"], ["Évier", "Lavabo"], ["Baignoire", "Douche"],
  ["Four", "Micro-ondes"], ["Réfrigérateur", "Congélateur"], ["Lave-linge", "Lave-vaisselle"], ["Aspirateur", "Balai"],

  // --- Objets du quotidien ---
  ["Stylo", "Crayon"], ["Feutre", "Marqueur"], ["Cahier", "Carnet"], ["Livre", "Magazine"],
  ["Gomme", "Taille-crayon"], ["Règle", "Équerre"], ["Ciseaux", "Cutter"], ["Colle", "Scotch"],
  ["Agrafeuse", "Trombone"], ["Sac", "Cartable"], ["Valise", "Sac à dos"], ["Portefeuille", "Porte-monnaie"],
  ["Clé", "Cadenas"], ["Parapluie", "Parasol"], ["Lunettes", "Loupe"], ["Montre", "Bracelet"],
  ["Téléphone", "Tablette"], ["Ordinateur", "Tablette"], ["Télévision", "Écran"], ["Casque", "Écouteurs"],
  ["Appareil photo", "Caméra"], ["Calculatrice", "Calculette"], ["Clavier", "Souris"], ["Chargeur", "Câble"],
  ["Bougie", "Lampe"], ["Allumette", "Briquet"], ["Couteau", "Fourchette"], ["Cuillère", "Louche"],
  ["Assiette", "Bol"], ["Verre", "Tasse"], ["Bouteille", "Gourde"], ["Casserole", "Poêle"],
  ["Marteau", "Maillet"], ["Tournevis", "Clé à molette"], ["Perceuse", "Visseuse"], ["Scie", "Hache"],
  ["Pelle", "Pioche"], ["Râteau", "Balai"], ["Brouette", "Charrette"], ["Échelle", "Escabeau"],
  ["Seau", "Bassine"], ["Éponge", "Chiffon"], ["Savon", "Gel douche"], ["Shampoing", "Après-shampoing"],
  ["Brosse à dents", "Peigne"], ["Serviette", "Drap de bain"], ["Mouchoir", "Essuie-tout"], ["Bague", "Alliance"],

  // --- Vêtements & accessoires ---
  ["Pantalon", "Jean"], ["Short", "Bermuda"], ["Jupe", "Robe"], ["Pull", "Gilet"],
  ["T-shirt", "Polo"], ["Chemise", "Blouse"], ["Veste", "Manteau"], ["Blouson", "Anorak"],
  ["Imperméable", "Ciré"], ["Costume", "Smoking"], ["Cravate", "Nœud papillon"], ["Écharpe", "Foulard"],
  ["Bonnet", "Casquette"], ["Chapeau", "Béret"], ["Gants", "Moufles"], ["Chaussettes", "Collants"],
  ["Baskets", "Tennis"], ["Bottes", "Bottines"], ["Sandales", "Tongs"], ["Escarpins", "Ballerines"],
  ["Pyjama", "Peignoir"], ["Maillot de bain", "Bikini"], ["Ceinture", "Bretelles"], ["Sac à main", "Pochette"],
  ["Collier", "Pendentif"], ["Boucles d'oreilles", "Bague"], ["Bracelet", "Montre"], ["Lunettes de soleil", "Masque de ski"],

  // --- Métiers ---
  ["Médecin", "Infirmier"], ["Chirurgien", "Dentiste"], ["Pharmacien", "Médecin"], ["Vétérinaire", "Médecin"],
  ["Policier", "Gendarme"], ["Pompier", "Secouriste"], ["Soldat", "Marin"], ["Avocat", "Juge"],
  ["Professeur", "Instituteur"], ["Chercheur", "Ingénieur"], ["Architecte", "Ingénieur"], ["Plombier", "Électricien"],
  ["Menuisier", "Charpentier"], ["Maçon", "Couvreur"], ["Peintre", "Décorateur"], ["Mécanicien", "Garagiste"],
  ["Boulanger", "Pâtissier"], ["Cuisinier", "Chef"], ["Boucher", "Charcutier"], ["Serveur", "Barman"],
  ["Coiffeur", "Barbier"], ["Esthéticienne", "Maquilleuse"], ["Tailleur", "Couturier"], ["Cordonnier", "Bottier"],
  ["Jardinier", "Paysagiste"], ["Agriculteur", "Éleveur"], ["Pêcheur", "Marin"], ["Chauffeur", "Livreur"],
  ["Pilote", "Steward"], ["Facteur", "Coursier"], ["Caissier", "Vendeur"], ["Comptable", "Banquier"],
  ["Journaliste", "Reporter"], ["Photographe", "Caméraman"], ["Acteur", "Comédien"], ["Chanteur", "Musicien"],
  ["Danseur", "Acrobate"], ["Peintre", "Sculpteur"], ["Écrivain", "Poète"], ["Bibliothécaire", "Libraire"],
  ["Astronaute", "Pilote"], ["Scientifique", "Inventeur"], ["Magicien", "Illusionniste"], ["Clown", "Acrobate"],

  // --- Sport ---
  ["Football", "Rugby"], ["Basket", "Handball"], ["Tennis", "Badminton"], ["Ping-pong", "Tennis"],
  ["Volley", "Beach-volley"], ["Golf", "Mini-golf"], ["Boxe", "Karaté"], ["Judo", "Lutte"],
  ["Natation", "Plongée"], ["Surf", "Bodyboard"], ["Ski", "Snowboard"], ["Patinage", "Roller"],
  ["Escalade", "Alpinisme"], ["Randonnée", "Trekking"], ["Course", "Marathon"], ["Cyclisme", "VTT"],
  ["Équitation", "Polo"], ["Tir à l'arc", "Fléchettes"], ["Escrime", "Fleuret"], ["Gymnastique", "Acrobatie"],
  ["Aviron", "Canoë"], ["Voile", "Kitesurf"], ["Karting", "Formule 1"], ["Hockey", "Crosse"],
  ["Pétanque", "Bowling"], ["Billard", "Snooker"], ["Yoga", "Pilates"], ["Musculation", "Fitness"],
  ["Athlétisme", "Décathlon"], ["Saut en hauteur", "Saut en longueur"], ["Marathon", "Triathlon"], ["Plongeon", "Natation"],

  // --- Musique & instruments ---
  ["Guitare", "Violon"], ["Piano", "Orgue"], ["Violon", "Alto"], ["Violoncelle", "Contrebasse"],
  ["Flûte", "Clarinette"], ["Saxophone", "Trompette"], ["Trompette", "Trombone"], ["Tambour", "Tambourin"],
  ["Batterie", "Percussion"], ["Harpe", "Lyre"], ["Accordéon", "Harmonica"], ["Banjo", "Mandoline"],
  ["Xylophone", "Marimba"], ["Cymbales", "Gong"], ["Maracas", "Castagnettes"], ["Cor", "Tuba"],
  ["Rock", "Pop"], ["Jazz", "Blues"], ["Rap", "Hip-hop"], ["Reggae", "Ska"],
  ["Classique", "Opéra"], ["Techno", "House"], ["Country", "Folk"], ["Disco", "Funk"],

  // --- Nature & météo ---
  ["Neige", "Pluie"], ["Pluie", "Averse"], ["Grêle", "Neige"], ["Brouillard", "Brume"],
  ["Orage", "Tempête"], ["Tornade", "Ouragan"], ["Vent", "Brise"], ["Soleil", "Lune"],
  ["Étoile", "Planète"], ["Nuage", "Brouillard"], ["Arc-en-ciel", "Aurore boréale"], ["Éclair", "Foudre"],
  ["Glace", "Givre"], ["Rosée", "Givre"], ["Sécheresse", "Canicule"], ["Inondation", "Crue"],
  ["Arbre", "Buisson"], ["Chêne", "Hêtre"], ["Sapin", "Pin"], ["Palmier", "Cocotier"],
  ["Saule", "Peuplier"], ["Bouleau", "Tremble"], ["Fleur", "Plante"], ["Rose", "Tulipe"],
  ["Marguerite", "Pâquerette"], ["Tournesol", "Pissenlit"], ["Coquelicot", "Bleuet"], ["Lys", "Iris"],
  ["Cactus", "Aloe vera"], ["Fougère", "Mousse"], ["Herbe", "Gazon"], ["Feuille", "Pétale"],
  ["Racine", "Tige"], ["Branche", "Rameau"], ["Galet", "Caillou"], ["Rocher", "Falaise"],
  ["Sable", "Terre"], ["Boue", "Argile"], ["Cristal", "Diamant"], ["Or", "Argent"],

  // --- Corps & santé ---
  ["Bras", "Jambe"], ["Main", "Pied"], ["Doigt", "Orteil"], ["Coude", "Genou"],
  ["Épaule", "Hanche"], ["Poignet", "Cheville"], ["Œil", "Oreille"], ["Nez", "Bouche"],
  ["Dent", "Langue"], ["Lèvre", "Joue"], ["Cheveu", "Poil"], ["Sourcil", "Cil"],
  ["Cœur", "Poumon"], ["Estomac", "Foie"], ["Cerveau", "Crâne"], ["Os", "Muscle"],
  ["Peau", "Ongle"], ["Veine", "Artère"], ["Rein", "Vessie"], ["Sang", "Salive"],

  // --- Émotions & états ---
  ["Joie", "Bonheur"], ["Tristesse", "Mélancolie"], ["Colère", "Rage"], ["Peur", "Angoisse"],
  ["Surprise", "Étonnement"], ["Amour", "Tendresse"], ["Jalousie", "Envie"], ["Fierté", "Vanité"],
  ["Honte", "Gêne"], ["Ennui", "Lassitude"], ["Stress", "Anxiété"], ["Calme", "Sérénité"],
  ["Fatigue", "Épuisement"], ["Courage", "Audace"], ["Espoir", "Optimisme"], ["Dégoût", "Répulsion"],

  // --- École & savoir ---
  ["Mathématiques", "Physique"], ["Histoire", "Géographie"], ["Français", "Littérature"], ["Chimie", "Biologie"],
  ["Anglais", "Espagnol"], ["Dessin", "Musique"], ["Sport", "Récréation"], ["Examen", "Contrôle"],
  ["Devoir", "Exercice"], ["Note", "Bulletin"], ["Élève", "Étudiant"], ["Cours", "Leçon"],
  ["Tableau", "Ardoise"], ["Craie", "Marqueur"], ["Pupitre", "Bureau"], ["Diplôme", "Certificat"],

  // --- Technologie & multimédia ---
  ["Internet", "Wifi"], ["Site web", "Application"], ["Email", "SMS"], ["Mot de passe", "Code"],
  ["Fichier", "Dossier"], ["Photo", "Vidéo"], ["Robot", "Drone"], ["Imprimante", "Scanner"],
  ["Console", "Manette"], ["Jeu vidéo", "Jeu de société"], ["Microphone", "Haut-parleur"], ["Webcam", "Caméra"],
  ["Disque dur", "Clé USB"], ["Carte SIM", "Carte mémoire"], ["Batterie", "Pile"], ["Antenne", "Satellite"],

  // --- Cinéma, jeux, loisirs ---
  ["Film", "Série"], ["Comédie", "Drame"], ["Dessin animé", "Manga"], ["Documentaire", "Reportage"],
  ["Roman", "BD"], ["Conte", "Légende"], ["Poésie", "Chanson"], ["Pièce de théâtre", "Spectacle"],
  ["Cartes", "Dominos"], ["Échecs", "Dames"], ["Puzzle", "Mots croisés"], ["Dé", "Toupie"],
  ["Poupée", "Peluche"], ["Ballon", "Balle"], ["Cerf-volant", "Frisbee"], ["Toboggan", "Balançoire"],
  ["Magie", "Tour de passe-passe"], ["Cirque", "Carnaval"], ["Feu d'artifice", "Pétard"], ["Pique-nique", "Barbecue"],

  // --- Maison, ville, divers ---
  ["Porte", "Fenêtre"], ["Mur", "Cloison"], ["Toit", "Plafond"], ["Escalier", "Échelle"],
  ["Ascenseur", "Escalator"], ["Cheminée", "Radiateur"], ["Robinet", "Tuyau"], ["Interrupteur", "Prise"],
  ["Trottoir", "Chaussée"], ["Feu rouge", "Panneau"], ["Passage piéton", "Carrefour"], ["Lampadaire", "Réverbère"],
  ["Banc", "Chaise longue"], ["Poubelle", "Conteneur"], ["Boîte aux lettres", "Colis"], ["Statue", "Monument"],
  ["Drapeau", "Banderole"], ["Horloge", "Cadran"], ["Cloche", "Sonnette"], ["Clôture", "Barrière"],

  // --- Temps & calendrier ---
  ["Matin", "Soir"], ["Midi", "Minuit"], ["Aube", "Crépuscule"], ["Jour", "Semaine"],
  ["Mois", "Année"], ["Printemps", "Automne"], ["Été", "Hiver"], ["Hier", "Demain"],
  ["Anniversaire", "Fête"], ["Noël", "Nouvel An"], ["Pâques", "Carnaval"], ["Vacances", "Week-end"],
  ["Seconde", "Minute"], ["Heure", "Journée"], ["Réveil", "Sieste"], ["Rendez-vous", "Réunion"],

  // --- Abstrait / concepts ---
  ["Rêve", "Cauchemar"], ["Secret", "Mensonge"], ["Vérité", "Réalité"], ["Idée", "Pensée"],
  ["Souvenir", "Mémoire"], ["Chance", "Hasard"], ["Destin", "Avenir"], ["Liberté", "Indépendance"],
  ["Paix", "Trêve"], ["Guerre", "Bataille"], ["Victoire", "Triomphe"], ["Défaite", "Échec"],
  ["Richesse", "Fortune"], ["Pauvreté", "Misère"], ["Pouvoir", "Autorité"], ["Justice", "Loi"],
];

if (typeof module !== "undefined" && module.exports) module.exports = WORD_PAIRS;
