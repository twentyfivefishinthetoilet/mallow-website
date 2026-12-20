const images = document.querySelectorAll(".gallery_item"); // finds every element with gallery_item class
const lightbox = document.getElementById("lightbox");
const lightbox_image = document.getElementById("lightbox_image");
const lightbox_caption = document.getElementById("lightbox_caption")

images.forEach(image =>{
    const random_size = Math.floor(Math.random() * 30) + 75; // random number from 25-55
    image.style.width = random_size + "%"
});

// opening the lightbox
images.forEach(figure => {
    figure.addEventListener("click", () => {
        const image = figure.querySelector("img")
        const caption = figure.querySelector("figcaption")

        lightbox_image.src = image.src;
        lightbox_image.alt = image.alt;

        lightbox_caption.textContent = caption.textContent;

        lightbox.classList.add("active");
    });
});

//closing the lightbox
lightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
});