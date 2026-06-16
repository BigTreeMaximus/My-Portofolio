const artwork = document.querySelector(".character-image img");
const modal = document.getElementById("artModal");
const closeBtn = document.querySelector(".close-modal");

artwork.addEventListener("click", () => {
    modal.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {

    if(e.target === modal){
        modal.classList.remove("active");
    }

});

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".social-card")
    .forEach(card => {

        card.addEventListener("click", () => {

            const url =
            card.querySelector(".social-link").dataset.url;

            window.open(url, "_blank");

        });

    });

});

const constellationImages =
document.querySelectorAll(".constellation-img");

const modal =
document.getElementById("constellationModal");

const modalImg =
document.getElementById("modalImg");

const closeModal =
document.querySelector(".modal-close");

constellationImages.forEach(img => {

    img.addEventListener("click", () => {

        modal.classList.add("active");

        modalImg.src = img.src;

    });

});

closeModal.addEventListener("click", () => {

    modal.classList.remove("active");

});

modal.addEventListener("click", (e) => {

    if(e.target === modal){
        modal.classList.remove("active");
    }

});

document.addEventListener("DOMContentLoaded", () => {

    const constellationImages =
        document.querySelectorAll(".constellation-img");

    const modal =
        document.getElementById("constellationModal");

    const modalImg =
        document.getElementById("modalImg");

    const closeModal =
        document.querySelector(".modal-close");

    constellationImages.forEach(img => {

        img.addEventListener("click", () => {

            modal.classList.add("active");
            modalImg.src = img.src;

        });

    });

    closeModal.addEventListener("click", () => {

        modal.classList.remove("active");

    });

});

document.addEventListener("DOMContentLoaded", () => {

    const images = document.querySelectorAll(".constellation-img");
    const modal = document.getElementById("constellationModal");
    const modalImg = document.getElementById("modalImg");
    const closeBtn = document.querySelector(".modal-close");

    images.forEach(img => {

        img.addEventListener("click", () => {

            modal.classList.add("active");
            modalImg.src = img.src;

        });

    });

    closeBtn.addEventListener("click", () => {

        modal.classList.remove("active");

    });

    modal.addEventListener("click", (e) => {

        if(e.target === modal){
            modal.classList.remove("active");
        }

    });

});