// confirmation.js : permet de confirmer la commande

document.addEventListener("DOMContentLoaded", () => {

    const panier = JSON.parse(localStorage.getItem("panier")) || [];
    const panierListe = document.getElementById("panier_liste");
    const totalSpan = document.querySelector("#prix_total span");

    let total = 0;
    //cas du panier vide
    if (panier.length === 0) {
        panierListe.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    Votre panier est vide.
                </td>
            </tr>
        `;
        return;
    }

    panier.forEach(item => {

        const tr = document.createElement("tr");

        //tableau avec toutes les infos de la réservation
        tr.innerHTML = `
            <td>${item.destination_nom}</td>
            <td>Du ${item.date_depart} au ${item.date_retour}</td>
            <td>${item.adultes}</td>
            <td>${item.enfants}</td>
            <td>${item.petit_dej ? "Oui" : "Non"}</td>
            <td>${item.prix_total.toFixed(2)}</td>
        `;

        panierListe.appendChild(tr);
        total += item.prix_total;
    });

    totalSpan.textContent = total.toFixed(2);

    // Finalisation commande
    document.getElementById("fin_commande").addEventListener("click", () => {
        localStorage.removeItem("panier");
        alert("Merci pour votre commande ! Votre panier a été vidé.");
        window.location.href = "site.html";
    });
});

