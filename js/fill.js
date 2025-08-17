const img = ["girasoles", "floresRosadas", "florAmarilla", "retratoLuna", "rosaChina", "retratoBola8", "trenChicago"];

function crearSlide(image) {
    const slide = document.createElement("div");
    slide.classList.add("swiper-slide", "tranding-slide");
    
    
    slide.innerHTML = `<div class="tranding-slide-img"><img src="images/${image}.jpg" alt="Tranding"></div>`;
    
    return slide;
}

const container = document.getElementById("wrapp");


if (container) {
    img.forEach(image => {
        const sl = crearSlide(image);
        container.appendChild(sl);
    });
} else {
    console.error("El elemento con el ID 'wrapp' no fue encontrado en el documento.");
}