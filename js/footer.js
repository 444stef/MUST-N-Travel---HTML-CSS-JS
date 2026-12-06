//footer.js : crée un bas de page pour chaque page
const footerSimple = `
<footer class="simple-footer">
    <p>En savoir plus : <a href="a_propos.html">À propos & Contact</a></p>
    <p class="copyright">&copy; 2025 Must'n Travel</p>
</footer>
`;

document.addEventListener('DOMContentLoaded', function() {
    const footer = document.createElement('div');
    footer.innerHTML = footerSimple;
    document.body.appendChild(footer);
});
