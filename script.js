
//cambio de color de las tecnologias
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('tech-item')) {
        var colores = ['#cc0000', '#0066cc', '#006600', '#800080', '#ff8800', '#8B4513'];
        var colorRandom = colores[Math.floor(Math.random() * colores.length)];
        e.target.style.backgroundColor = colorRandom;
    }
});


// Mensaje de bienvenida 
window.addEventListener('load', function() {
    alert("¡Bienvenido a mi primera página web! 🌟");
});