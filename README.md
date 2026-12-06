# Must'N Travel - Site d'agence de voyages

**Développé par :** MUSTO Elise et NOUBOUA Stéfania [GR2]
**Année :** 2025  
**Technologies :** HTML5, CSS3, JavaScript, JSON, OpenWeatherMap API  
**Encodage :** UTF-8

### Répertoire GitHub
[https://github.com/cpe-lyon/groupe-b-musto-nouboua]

## Description du Projet

Un **site web d'agence de voyages** permettant aux utilisateurs de découvrir des destinations, connaître la météo en temps réel, réserver des voyages en fonction de leurs besoins (animaux, enfants, petit-déjeuner) et gérer leur panier.

## Fonctionnalités Principales:

### Page d'Accueil 
- **Grille de destinations** :  photos des destinations avec informations (températures en temps réel)
- **Filtres** : choix en fonction des contraintes (Prix, enfants, animaux) 
- **Températures en temps réel** : météo via OpenWeatherMap API, const CLE_API = "fa18c053d117d1b281ec09544d69c92d";


### Système de Réservation
- **Sélection de destination** depuis la page d'accueil
- **Calcul du prix** en fonction de :
  - Durée du séjour
  - Nombre d'adultes/enfants (enfants à 40% du prix adultes)
  - Option petit-déjeuner (+15€/personne/jour)
- **Validation des dates** pas de dates possibles dans le passé et date de retour > date de départ
- **Ajout au panier** avec stockage local

### Panier & Commande
- **Visualisation des réservations** : possibilité de faire plusieurs réservations
- **Modification/suppression** : suppression des réservations 
- **Total automatique** : calcul des prix et du total du panier
- **Validation de commande** avec récapitulatif
- **Stockage** : localStorage pour conserver les données
- **Bouton vider panier** : permet d'avoir le panier vide (annuler commande)

### Pages Informatives
- **Page "À propos"** : page contact avec coordonnées de l'agence (liens fonctionnels (mail et numéro))
- **Formulaire de contact** : permet de contacter l'équipe de l'agence en cas d'urgence


### Fonctionnalités Techniques
- **Chargement dynamique** des destinations via JSON
- **Templates HTML** pour éviter la répétition de code
- **Header/Footer dynamiques** crée à l'aide de Javascript
- **Design responsive** adapté au mobile
