//panier : gestion des différentes réservations pour finaliser la commande

document.addEventListener("DOMContentLoaded", function() {
    const contenuPanier = document.getElementById("contenu-panier");
    const totalPanier = document.getElementById("total-panier");
    const btnVider = document.getElementById("vider-panier");



    //Affiche le panier stocké grâce au localStorage
    function afficherPanier() {
        
        let panier = JSON.parse(localStorage.getItem("panier")) || [];
        
        
        if (panier.length === 0) {
            contenuPanier.innerHTML = "<p>Votre panier est vide.</p>";
            totalPanier.innerHTML = "<p><strong>Total : 0 €</strong></p>";
            return;
        }
        
        
        contenuPanier.innerHTML = "";
        let total = 0;
        
        //pour chaque voyage ajouté dans le panier on calcule le prix total et on affiche les options, prix et dates
        for (let i = 0; i < panier.length; i++) {
            let voyage = panier[i];
            total += parseFloat(voyage.prix_total);
            
            let voyageHTML = `
                <div>
                    <h3>${voyage.destination_nom}</h3>
                    <p><strong>Prix :</strong> ${voyage.prix_total} €</p>
                    ${voyage.date_depart ? `<p><strong>Date :</strong> ${voyage.date_depart}</p>` : ''}
                    ${voyage.adultes ? `<p><strong>Adultes :</strong> ${voyage.adultes}</p>` : ''}
                    ${voyage.enfants ? `<p><strong>Enfants :</strong> ${voyage.enfants}</p>` : ''}
                    <button onclick="supprimerVoyage(${i})">Supprimer</button>
                </div>
            `;
            
            contenuPanier.innerHTML += voyageHTML;
        }
        
        // Total du panier
        totalPanier.innerHTML = `<p><strong>Total : ${total} €</strong></p>`;
    }
    
    // fonction qui permet de supprimer un voyage 
    window.supprimerVoyage = function(index) {
        if (confirm("Supprimer ce voyage ?")) {
            let panier = JSON.parse(localStorage.getItem("panier")) || [];
            panier.splice(index, 1);
            localStorage.setItem("panier", JSON.stringify(panier));
            afficherPanier();
        }
    };
    
    // Bouton vider le panier 
    if (btnVider) {
        btnVider.onclick = function() {
            if (confirm("Vider le panier ?")) {
                localStorage.removeItem("panier");
                afficherPanier();
            }
        };
    }
    
    
    afficherPanier();
});