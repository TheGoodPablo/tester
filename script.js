// Animasi Fade In Saat Scroll
const faders = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
    faders.forEach(fader => {
        const rect = fader.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            fader.classList.add('show');
        }
    });
});

// Partikel Background
particlesJS.load('particles-js', 'particles.json', function() {
    console.log('particles.js loaded');
});

// Animasi Teks Mengetik
let text = document.querySelector('.animate-text');
let str = text.textContent;
text.textContent = '';
let i = 0;
function typeWriter() {
    if (i < str.length) {
        text.textContent += str.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}
window.onload = typeWriter;
