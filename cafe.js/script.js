document.addEventListener("DOMContentLoaded", function () {
    const menuIcon = document.querySelector(".menu-icon");
    const sidebar = document.querySelector(".sidebar");

    if (menuIcon && sidebar) {
        menuIcon.addEventListener("click", () => {
            if (sidebar.style.left === "-250px" || sidebar.style.left === "") {
                sidebar.style.left = "0";
            } else {
                sidebar.style.left = "-250px";
            }
        });
    }

    // Se asigură că meniul funcționează corect pe toate paginile
    menuIcon?.addEventListener("click", function () {
        sidebar?.classList.toggle("active");
    });

    // --- CARUSEL ---
    let caruselContainer = document.querySelector(".carusel-container");
    let slides = document.querySelectorAll(".carusel-slide");

    if (slides.length > 0) { // Verifică dacă există elemente în carusel
        let slideWidth = slides[0].offsetWidth;
        let interval = 2000;

        function moveCarousel() {
            caruselContainer.style.transition = "transform 1s ease-in-out";
            caruselContainer.style.transform = `translateX(-${slideWidth}px)`;

            setTimeout(() => {
                let firstSlide = caruselContainer.firstElementChild;
                caruselContainer.appendChild(firstSlide);
                caruselContainer.style.transition = "none";
                caruselContainer.style.transform = "translateX(0)";
            }, 1000);
        }

        setInterval(moveCarousel, interval);
    } else {
        console.warn("Caruselul nu există pe această pagină.");
    }
});
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}
