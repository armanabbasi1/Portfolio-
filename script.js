// Loader removal
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 1500);
});

// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}
document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;
    const phone = "923168465437"; // Aapka WhatsApp Number
    
    // Formatting for WhatsApp
    const fullMessage = `*GROWTH PRO - NEW INQUIRY*%0A%0A` +
        `*Client Name:* ${name}%0A` +
        `*Service Required:* ${service}%0A` +
        `*Project Details:* ${message}%0A%0A` +
        `_Sent via Portfolio Website_`;
    
    window.open(`https://wa.me/${phone}?text=${fullMessage}`, '_blank');
});
function unlockPortfolio() {
    // Overlay ko hide karna
    const overlay = document.getElementById('introOverlay');
    overlay.classList.add('hidden-overlay');
    
    // Main content ka blur khatam karna
    const mainContent = document.getElementById('mainContent');
    mainContent.classList.add('remove-blur');
    
    // Page scrolling enable karna
    document.body.style.overflow = 'auto';
}

// Initial state
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.overflow = 'hidden'; // Jab tak click na ho, scroll band
});