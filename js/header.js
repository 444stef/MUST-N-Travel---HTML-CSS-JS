//header.js : met un haut de page pour toutes les pages

const headerHTML = `
<header class="main-header">
    <!-- bannière -->
    <div class="banner-container">
        <img src="/images/banniere.jpg" alt="Bannière voyages" class="banner-image">
        <div class="banner-overlay">
            <h1 class="banner-title">MUST'N TRAVEL</h1>
            <p class="banner-subtitle">Le monde n'attend que vous</p>
        </div>
    </div>
</header>

<!-- barre de nagivation -->
<nav class="main-nav">
    <div class="nav-container">
        <!-- Logo à gauche -->
        <div class="nav-logo">
            <img src="/images/logo.png" alt="Logo Must'N Travel" class="logo-small">
            <span>Must'N Travel</span>
        </div>

        <div>
            <a href="/html/site.html">
                <button>Accueil</button>
            </a>

            <!-- menu déroulant - filtre  -->
            <div class="menu-deroulant">
                <button class="btn-menu">Filtres </button>
                <div class="contenu-menu">
                    <div class="filtre-prix-horizontal">
                        <label>Prix max:</label>
                        <input type="range" id="filtre_prix" min="50" max="300" step="10" value="300">
                        <span id="valeur_prix">300 €</span>
                    </div>
                    
                    <label class="filtre-option-horizontal">
                        <input type="checkbox" id="filtre_enfants">
                        <span>Enfants</span>
                    </label>
                    
                    <label class="filtre-option-horizontal">
                        <input type="checkbox" id="filtre_animaux">
                        <span>Animaux</span>
                    </label>
                    
                    <button id="reset_filtres">Reset</button>
                </div>
            </div>

            <a href="/html/panier.html">
                <button>Panier</button>
            </a>

            <a href="/html/a_propos.html">
                <button>A propos</button>
            </a>
        </div>
    </div>
</nav>
`;

//charge le header
document.addEventListener('DOMContentLoaded', function() {
    const headerContainer = document.createElement('div');
    headerContainer.innerHTML = headerHTML;
    document.body.prepend(headerContainer);
});