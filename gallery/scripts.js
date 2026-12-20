const images = document.querySelectorAll(".gallery_item"); // finds every element with gallery_item class
const lightbox = document.getElementById("lightbox");
const lightbox_image = document.getElementById("lightbox_image");
const lightbox_caption = document.getElementById("lightbox_caption");

const gal = document.querySelector(".gallery");

// image generation from path 
// creates the figures and figcaptions and stuff
function display_all_images(data) {
    gal.innerHTML = "";

    data.forEach(imgdat => {
        const imgentry = document.createElement("figure");

        imgentry.classList.add("gallery_item");

        imgentry.innerHTML = `
            <img src="${imgdat.path}" alt="${imgdat.alt}">
            <figcaption>${imgdat.figcap}</figcaption>
        `;

        // random image sizing (this and the lightbox statement below replaced the images.forEach statement)
        // const random_size = Math.floor(Math.random() * 30) + 75;
        // imgentry.style.width = random_size + "%";

        // opening the lightbox
        imgentry.addEventListener("click", () => {
            const image = imgentry.querySelector("img");
            const caption = imgentry.querySelector("figcaption");

            lightbox_image.src = image.src;
            lightbox_image.alt = image.alt;

            lightbox_caption.textContent = caption.textContent;
            lightbox.classList.add("active");
        });

        gal.appendChild(imgentry);
    });
}

display_all_images(image_data);

//closing the lightbox
lightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
});