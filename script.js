const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let visibleItems = [];
let currentIndex = 0;

/* --------------------------------
   Update Visible Gallery Items
-------------------------------- */

function updateVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(item => {
        return !item.classList.contains("hidden");
    });
}

/* --------------------------------
   Category Filtering
-------------------------------- */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        galleryItems.forEach(item => {

            const category = item.dataset.category;

            if (filter === "all" || category === filter) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }

        });

        updateVisibleItems();
    });

});

/* --------------------------------
   Open Lightbox
-------------------------------- */

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        updateVisibleItems();

        currentIndex = visibleItems.indexOf(item);

        showImage();

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";
    });

});

/* --------------------------------
   Show Current Image
-------------------------------- */

function showImage() {

    if (visibleItems.length === 0) {
        return;
    }

    const item = visibleItems[currentIndex];

    const image = item.querySelector("img");
    const title = item.querySelector("h3");
    const category = item.querySelector("p");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightboxTitle.textContent = title.textContent;
    lightboxCategory.textContent = category.textContent;
}

/* --------------------------------
   Next Image
-------------------------------- */

function showNext() {

    if (visibleItems.length === 0) {
        return;
    }

    currentIndex++;

    if (currentIndex >= visibleItems.length) {
        currentIndex = 0;
    }

    showImage();
}

nextBtn.addEventListener("click", showNext);

/* --------------------------------
   Previous Image
-------------------------------- */

function showPrevious() {

    if (visibleItems.length === 0) {
        return;
    }

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleItems.length - 1;
    }

    showImage();
}

prevBtn.addEventListener("click", showPrevious);

/* --------------------------------
   Close Lightbox
-------------------------------- */

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";
}

closeBtn.addEventListener("click", closeLightbox);

/* --------------------------------
   Close When Clicking Background
-------------------------------- */

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

/* --------------------------------
   Keyboard Navigation
-------------------------------- */

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "ArrowRight") {
        showNext();
    }

    if (event.key === "ArrowLeft") {
        showPrevious();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

});

/* --------------------------------
   Initial Setup
-------------------------------- */

updateVisibleItems();