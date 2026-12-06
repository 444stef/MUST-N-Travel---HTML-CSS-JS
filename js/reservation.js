// Page réservation : permet de réserver les destinations, choix des dates, du nombres d'adultes/enfants et du petit dej



document.addEventListener("DOMContentLoaded", function() {
    console.log("reservation.js chargé");
    
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));
    console.log("ID destination:", id);
    
    let dest = null;
    let destinations = [];
    
    // charge les destinations depuis le json et trouve l'ID de chaque destinations
    async function chargerDestinations() {
        try {
            const response = await fetch('../data/destinations.json');
            destinations = await response.json();
            console.log("Destinations chargées:", destinations);
            
            dest = destinations.find(d => d.id === id);
            console.log("Destination trouvée:", dest);
            
            if (dest) {
                afficherDestination();
                initialiserCalcul();
            }
        } catch (error) {
            console.error("Erreur:", error);
        }
    }
    

    //Affiche les informations (prix, nom et image) de la destination choisie
    function afficherDestination() {
    document.getElementById("destination_title").textContent = dest.nom;
    document.getElementById("prix_jour").textContent = `Prix : ${dest.prix_jour} €/jour`;
    document.getElementById("destination_image").src = dest.image;

    document.getElementById("destination_description").textContent = dest.description;
    }

    //initialisation 
    function initialiserCalcul() {
        const date_d = document.getElementById("date-depart");
        const date_r = document.getElementById("date-retour");
        const nb_adultes = document.querySelector("input[name='adultes']");
        const nb_enfants = document.querySelector("input[name='enfants']");
        const petit_dej = document.querySelector("input[name='petit-dej']");
        const prix_tot = document.getElementById("prix-total");
        const erreur = document.getElementById("erreur");
        
        // Choix de la date (La date de départ minimum qui peut être choisie est la date d'aujours'hui)
        const today = new Date().toISOString().split("T")[0];
        date_d.min = today;
        date_r.min = today;

        //Fonction qui oblige la date de retour à être supérieure d'au moins un jour à la date de départ
        date_d.addEventListener("change", function () {
            const depart = new Date(date_d.value);

            const minRetour = new Date(depart.getTime() + 24 * 60 * 60 * 1000);
            date_r.min = minRetour.toISOString().split("T")[0];

            if (date_r.value < date_r.min) {
                date_r.value = date_r.min;
            }
        });

        //Calcul le prix total en fonction des options choisies
        function calculer() {
            erreur.textContent = "";

            if (date_d.value === "" || date_r.value === "") {
                prix_tot.textContent = "0 €";
                return;
            }
            //calcul du nombre de jours, le nombre d'adultes, d'enfants et met à jour le prix
            const d1 = new Date(date_d.value);
            const d2 = new Date(date_r.value);

            const nbJours = (d2 - d1) / (1000 * 60 * 60 * 24);

            const adultes = parseInt(nb_adultes.value) || 0;
            const enfants = parseInt(nb_enfants.value) || 0;

            const prix_adultes = adultes * dest.prix_jour * nbJours;
            const prix_enfants = enfants * dest.prix_jour * 0.4 * nbJours;
            const supp_petit_dej = petit_dej.checked ? 15 * (adultes + enfants) * nbJours : 0;

            const total = prix_adultes + prix_enfants + supp_petit_dej;

            prix_tot.textContent = total.toFixed(2) + " €";
            return total;
        }


        date_d.addEventListener("change", calculer);
        date_r.addEventListener("change", calculer);
        nb_adultes.addEventListener("input", calculer);
        nb_enfants.addEventListener("input", calculer);
        petit_dej.addEventListener("change", calculer);

        // formulaire
        document.querySelector("form").addEventListener("submit", function(e) {
            e.preventDefault();
            console.log("Formulaire soumis");
            
            const total = calculer();
            if (total <= 0) {
                alert("Veuillez corriger les erreurs avant de continuer.");
                return;
            }
            
            // durée des jours
            const d1 = new Date(date_d.value);
            const d2 = new Date(date_r.value);
            const nbJours = (d2 - d1) / (1000 * 60 * 60 * 24);
            
            const reservation = {
    
                id: Date.now(), 
                reservation_date: new Date().toISOString().split('T')[0],
                
                destination_id: id,
                destination_nom: dest.nom,
                destination_image: dest.image,
                destination_prix_jour: dest.prix_jour,
                
                date_depart: date_d.value,
                date_retour: date_r.value,
                duree_jours: nbJours,
                
                adultes: parseInt(nb_adultes.value) || 0,
                enfants: parseInt(nb_enfants.value) || 0,
                petit_dej: petit_dej.checked,
                
                prix_total: total,
                
                statut: "dans_panier"
            };
            
            console.log("Réservation à ajouter au panier:", reservation);
            
            try {
                let panier = JSON.parse(localStorage.getItem("panier")) || [];
                console.log("Panier actuel:", panier);
                
                panier.push(reservation);
                
                localStorage.setItem("panier", JSON.stringify(panier));
                console.log("Panier après ajout:", panier);
                
                alert(` "${dest.nom}" a été ajouté à votre panier !\nPrix total : ${total.toFixed(2)} €`);
                
                window.location.href = "panier.html";
                
            } catch (error) {
                console.error("Erreur lors de l'ajout au panier:", error);
                alert("Erreur lors de l'ajout au panier. Veuillez réessayer.");
            }
        });
        
        const resetBtn = document.querySelector("button[type='reset']");
        if (resetBtn) {
            resetBtn.addEventListener("click", function() {
                setTimeout(() => {
                    prix_tot.textContent = "0 €";
                    erreur.textContent = "";
                }, 50);
            });
        }
        
        calculer();
    }

    chargerDestinations();
});

        
        