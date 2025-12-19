// 1. Cambiar color de navegación
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(180, 39, 39, 1)'; // Color más tierra al bajar
        navbar.style.padding = '0.5rem 10%';
    } else {
        navbar.style.background = 'rgb(255, 55, 55)';
        navbar.style.padding = '1rem 10%';
    }
});

// 2. Scroll Suave
function scrollSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// 3. Toggle para múltiples recetas
function toggleReceta(id) {
    const info = document.getElementById(id);
    // Cerramos otras si estuvieran abiertas (opcional)
    document.querySelectorAll('.hidden-info').forEach(el => {
        if(el.id !== id) el.classList.remove('show');
    });
    // Abrimos la seleccionada
    info.classList.toggle('show');
}

// 4. Testimonios Rotativos de Piura
const testimonios = [
    { texto: "¡Gua! El ceviche de Piura no tiene comparación alguna.", autor: "- Pedro R." },
    { texto: "Máncora es el paraíso, el sol nunca se va.", autor: "- Lucía M." },
    { texto: "Me encantó la filigrana de plata en Catacaos, un trabajo increíble.", autor: "- Carlos V." },
    { texto: "La Malarrabia de los viernes es una tradición deliciosa.", autor: "- Doña Juana" }
];

let index = 0;
function rotarTestimonios() {
    const container = document.getElementById('testimonio-container');
    index = (index + 1) % testimonios.length;
    
    container.innerHTML = `
        <p class="testimonio">"${testimonios[index].texto}"</p>
        <span class="autor">${testimonios[index].autor}</span>
    `;
}

setInterval(rotarTestimonios, 4000);

function abrirModal(id) {
    document.getElementById(id).style.display = "block";
    document.body.style.overflow = "hidden"; // Evita scroll de fondo
}

function cerrarModal(id) {
    document.getElementById(id).style.display = "none";
    document.body.style.overflow = "auto";
}

// Cerrar al hacer clic fuera del cuadro blanco
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
        document.body.style.overflow = "auto";
    }
}