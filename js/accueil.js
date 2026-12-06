// Page d'acceuil : gestion de la page d'acceuil et des filtres


let destinations = [];

// Chargement des destinations avec le fichier JSON et affichage grille
async function chargerDestinations() {
    const response = await fetch("/data/destinations.json");
    destinations = await response.json();
    afficherDestinations();
}

function afficherDestinations() {
    const liste = document.getElementById("liste_destinations");
    const template = document.getElementById("template_destination");

    liste.innerHTML = "";

    destinations.forEach(dest => {

        const copie = template.content.cloneNode(true);

        copie.querySelector(".dest_nom").textContent = dest.nom;

        const img = copie.querySelector(".dest_img");
        img.src = dest.image;
        img.alt = dest.nom;

        copie.querySelector(".dest_link").href = `reservation.html?id=${dest.id}`;

        const article = copie.querySelector("article");
        article.dataset.prix = dest.prix_jour;
        article.dataset.enfants = dest.enfants_ok;
        article.dataset.animaux = dest.animaux_ok;

        const temperature = copie.querySelector(".temperature");
        chargerTemperature(dest.ville, temperature);

        article.classList.add("destination-item");

        liste.appendChild(copie);
    });
    
    setTimeout(connecterFiltresMenu, 300);
}
//gère les filtres et le menu déroulant
function connecterFiltresMenu() {
    const filtrePrix = document.getElementById("filtre_prix");
    const filtreEnfants = document.getElementById("filtre_enfants");
    const filtreAnimaux = document.getElementById("filtre_animaux");
    const resetBtn = document.getElementById("reset_filtres");
    const valeurPrix = document.getElementById("valeur_prix");

    if (!filtrePrix) {
        console.log("Attente des filtres du menu...");
        setTimeout(connecterFiltresMenu, 200);
        return;
    }

    console.log("Filtres du menu connectés !");


    //fonction qui applique le filtre : masque ou affiche les destinations en fonction du filtre
    function appliquerFiltres() {
        const maxPrix = parseInt(filtrePrix.value);
        valeurPrix.textContent = maxPrix + " €";

        document.querySelectorAll(".destination-item").forEach(article => {
            const prix = parseInt(article.dataset.prix);
            const accepteEnfants = article.dataset.enfants === "true";
            const accepteAnimaux = article.dataset.animaux === "true";

            let afficher = true;

            if (prix > maxPrix) afficher = false;
            if (filtreEnfants.checked && !accepteEnfants) afficher = false;
            if (filtreAnimaux.checked && !accepteAnimaux) afficher = false;

            article.style.display = afficher ? "block" : "none";
        });
    }

    // événements 
    filtrePrix.addEventListener("input", appliquerFiltres);
    filtreEnfants.addEventListener("change", appliquerFiltres);
    filtreAnimaux.addEventListener("change", appliquerFiltres);

    //Bouton reset

    resetBtn.addEventListener("click", () => {
        filtrePrix.value = 300;
        filtreEnfants.checked = false;
        filtreAnimaux.checked = false;
        valeurPrix.textContent = "300 €";
        appliquerFiltres();
    });

    appliquerFiltres();
}

chargerDestinations();