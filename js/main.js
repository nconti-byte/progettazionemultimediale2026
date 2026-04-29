// Main JavaScript file for Portfolio
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio caricato con successo!');
    
    // Esempio: Gestione semplice del form di contatto
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // e.preventDefault(); // Decommentare per gestire via JS
            console.log('Form inviato');
        });
    }
});
