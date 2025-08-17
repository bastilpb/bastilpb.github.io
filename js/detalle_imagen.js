// Variable para rastrear la visibilidad de la vista de detalle
let isDetailViewActive = false;

// Seleccionamos los elementos del DOM
const detailView = document.getElementById("detailView");
const trandingSection = document.getElementById("tranding");
const goBackButton = document.getElementById("goBackBtn");

// --- Funciones para la vista de detalle ---

// Función para mostrar la vista de detalle
function showDetail(event) {
    if (isDetailViewActive) return;

    const clickedImage = event.target;
    
    // Obtenemos la información de los atributos 'data-'
    const title = clickedImage.getAttribute("data-title");
    const year = clickedImage.getAttribute("data-year");
    const technique = clickedImage.getAttribute("data-technique");
    const imgSrc = clickedImage.src;

    // Actualizamos el contenido de la vista de detalle
    document.getElementById('detailImage').src = imgSrc;
    document.getElementById('detailTitle').innerText = title;
    document.getElementById('detailYear').innerText = `Año: 2025 `;
    document.getElementById('detailTechnique').innerText = `Técnica: pintura al óleo `;

    // Cambiamos la visibilidad de las secciones
    trandingSection.style.display = "none";
    detailView.style.display = "flex";
    isDetailViewActive = true;
}

// Función para volver al carrusel
function goBack() {
    detailView.style.display = "none";
    trandingSection.style.display = "block";
    isDetailViewActive = false;
}

// --- Inicialización: Agregamos los escuchadores de eventos ---
function init() {
    // Agregamos un escuchador de eventos a cada imagen del carrusel para mostrar el detalle
    document.querySelectorAll(".tranding-slide img").forEach(img => {
        img.addEventListener("click", showDetail);
    });

    // Agregamos un escuchador de eventos para el botón 'Volver'
    goBackButton.addEventListener("click", goBack);
}

// Llamamos a la función de inicialización cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", init);