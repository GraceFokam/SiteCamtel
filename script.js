document.addEventListener('DOMContentLoaded', () => {

    const btnDecouvrir = document.getElementById('btn-decouvrir');
    if (btnDecouvrir) { // Sécurité : on vérifie que le bouton existe sur la page
        btnDecouvrir.addEventListener('click', () => {
            document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) { // Sécurité : on vérifie que le formulaire existe
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const nom = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            alert(`Merci pour votre message, ${nom} ! L'équipe CAMTEL vous recontactera rapidement à l'adresse : ${email}.`);
            
            contactForm.reset();
        });
    }

    const images = [
        'RR.jpeg',  // Photo 1 (Index 0)
        'iii.jpeg', // Photo 2 (Index 1)
        'RRR.jpg'   // Photo 3 (Index 2)

    ];

    const heroContent = document.querySelector('.hero-content');
    let currentIndex = 0; // Commencer à 0 pour afficher 'RR.jpeg' en premier
     
    function changeBackground() {
        if (heroContent) { // Sécurité : on vérifie que l'élément .bg-slider existe
            // Applique l'image actuelle de la liste
            heroContent.style.backgroundImage = `url('${images[currentIndex]}')`;
            // Passe à l'index suivant, et revient à 0 après la 3ème photo
            currentIndex = (currentIndex + 1) % images.length;
        }
    }

    // Charger la première image immédiatement
    changeBackground();

    // Changer d'image automatiquement toutes les 5 secondes (5000ms)
    setInterval(changeBackground, 5000);

});

document.addEventListener("DOMContentLoaded", function () {
    
    // Options du capteur de scroll
    const config = {
        root: null, // Surveille par rapport à la fenêtre globale
        rootMargin: "0px",
        threshold: 0.15 // Déclenche l'animation dès que 15% de l'élément est visible
    };

    // Création de l'observateur
    const observer = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            // Si l'élément entre dans l'écran
            if (entry.isIntersecting) {
                entry.target.classList.add("active"); // On applique l'animation
                observer.unobserve(entry.target); // On arrête de surveiller cet élément (l'animation ne se fait qu'une fois)
            }
        });
    }, config);

    // Sélectionne tous les éléments ciblés et les donne à l'observateur
    const elementsToAnimate = document.querySelectorAll(".scroll-reveal");
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
    
});

