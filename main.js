// 1. Lógica del Carrito (Simulación)
let carrito = [];

function agregarAlCarrito(productoId) {
    // En un proyecto real, se buscaría el producto por ID en una lista o API.
    const productoSimulado = { id: productoId, nombre: `Producto ${productoId}`, precio: Math.random() * 100 };
    carrito.push(productoSimulado);
    actualizarContadorCarrito();
    console.log(`🛒 Agregado: ${productoSimulado.nombre}. Total en carrito: ${carrito.length}`);
}

function actualizarContadorCarrito() {
    const contador = document.querySelector('.btn-outline-light i.bi-cart').parentElement;
    if (contador) {
        contador.innerHTML = `<i class="bi bi-cart"></i> (${carrito.length})`;
    }
}

// 2. Manejo de Formularios (Ejemplo de Suscripción)
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar el contador al cargar
    actualizarContadorCarrito();

    const form = document.getElementById('newsletter-form');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            
            const emailInput = document.getElementById('newsletter-email');
            const email = emailInput.value;

            if (validarEmail(email)) {
                alert(`¡Gracias por suscribirte con: ${email}!`);
                emailInput.value = ''; // Limpiar campo
            } else {
                alert('Por favor, ingresa un email válido.');
            }
        });
    }

    // Inicializar escuchadores de botones
    document.querySelectorAll('.btn-custom').forEach(button => {
        button.addEventListener('click', function(e) {
            // Asumiendo que el ID del producto está en un atributo de la tarjeta
            const card = this.closest('.card-custom');
            const productoId = card ? card.dataset.productId || 'desconocido' : 'desconocido';
            agregarAlCarrito(productoId);
        });
    });
});

// Función de validación simple
function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

// 3. Efectos de Animación (Simple para tarjetas)
// Esto se utiliza si no se usa una librería como AOS (Animate On Scroll).
function animacionHoverTarjetas() {
    // Nota: Las transiciones CSS en style.css ya manejan esto (.card-custom:hover)
    console.log("Transiciones de tarjetas activadas por CSS.");
}

// 4. Lógica de Navegación/Interacción (Ejemplo de filtros)
document.addEventListener('input', function(e) {
    if (e.target.id === 'priceRange') {
        // En un proyecto real, esto filtraría los productos mostrados.
        // Por ahora, solo logueamos el valor.
        console.log(`Filtro de precio: ${e.target.value}`);
    }
});