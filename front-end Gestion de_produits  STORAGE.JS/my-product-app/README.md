
// synthe text pour chatgpt

Je voudrais realiser un projet react (instalé avec vite js). Une application de gestion de produit. Celle-ci permettera à l'utilisateur d'AJOUTER un produit (nom, prix, stock, bouton ajouter) et d'AFFICHER UNE LIST dynamique (nom produit, prix, stock, bouton modifier/ supprimer) du produit ajouté. Avant d'acceder a ce formulaire et à cette liste, l'utilisateur doit pourvoir Sign In or Resgister, se connecter et se déconnecté.Il faut donc creer ses deux formulaire de connextion. Lorsque l'utilisateur sera enrigistré ET connecté , il va pouvoir faire sa commande. Quand le front end sera bien sutructuré (en MVC architecture), on connectera le frontend au backend ( je te forunirais un lien github du back end plus tard). Rajoute un style css aussi pour le Sign In et le Register et un style pour la table ajouter un produit et ainsi pour la liste des produits. Je t'ai join un petit pdf avec les schema donc je voudrais que tu reproduise. Creer des page flex stp, avec une structure MVC Src pages, context, hooks, composant...


LE ROLE DU STORAGE

👉 Le fichier src/services/storage.js agit comme un “faux backend” local, c’est-à-dire qu’il simule une base de données en utilisant localStorage du navigateur.

👉 localStorage est une zone de stockage interne à ton navigateur, persistante (les données restent même après rechargement ou fermeture de l’app).