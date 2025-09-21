// Title of the slideshow: "The Beauty of Nature"
let lightboxTitle = "The Beauty of Nature";

// Array of image files
let imgFiles = [
    "photo01.jpg", "photo02.jpg", "photo03.jpg", "photo04.jpg",
    "photo05.jpg", "photo06.jpg", "photo07.jpg", "photo08.jpg",
    "photo09.jpg", "photo10.jpg", "photo11.jpg", "photo12.jpg"
];

// Captions for each image
let imgCaptions = new Array(12);
imgCaptions[0] = "Sky Pond - Rocky Mountain National Park";
imgCaptions[1] = "Buffalo on the Plains - South Dakota";
imgCaptions[2] = "Garden of the Gods - Colorado Springs";
imgCaptions[3] = "Elephant Head Wild Flower - Rock Mountain National Park";
imgCaptions[4] = "Double Rainbow - Colorado National Monument";
imgCaptions[5] = "Moose in the Wild - Grand Lake, Colorado";
imgCaptions[6] = "Camas Wild Flower - Rocky Mountain National Park";
imgCaptions[7] = "Chasm Lake - Rocky Mountains National Park";
imgCaptions[8] = "Teton Crest Trail - Grand Teton National Park";
imgCaptions[9] = "The Notch Trail - Badlands National Park";
imgCaptions[10] = "Sprague Lake - Rocky Mountain National Park";
imgCaptions[11] = "Longs Peak Trail - Rocky Mountain National Park";

// Array to store favorited images
let favorites = [];

// Count of images
let imgCount = imgFiles.length;

// Track the current image index
let currentImg = 1;

// Track the slideshow interval
let playInterval;

window.addEventListener("load", createLightbox);

function createLightbox() {
    // Create the lightbox container
    let lightbox = document.getElementById("lightbox");

    // Create the lightbox content
    let lbTitle = document.createElement("h1");
    let lbCounter = document.createElement("div");
    let lbPrev = document.createElement("div");
    let lbNext = document.createElement("div");
    let lbPlay = document.createElement("div");
    let lbImages = document.createElement("div");

    // Design the lightbox title
    lightbox.appendChild(lbTitle);
    lbTitle.id = "lbTitle";
    lbTitle.textContent = lightboxTitle;

    // Design the lightbox slide counter
    lightbox.appendChild(lbCounter);
    lbCounter.id = "lbCounter";
    lbCounter.textContent = currentImg + " / " + imgCount;

    // Design the lightbox previous slide button
    lightbox.appendChild(lbPrev);
    lbPrev.id = "lbPrev";
    lbPrev.innerHTML = "&#10094;";
    lbPrev.onclick = showPrev;

    // Design the lightbox next slide button
    lightbox.appendChild(lbNext);
    lbNext.id = "lbNext";
    lbNext.innerHTML = "&#10095;";
    lbNext.onclick = showNext;

    // Design the lightbox play-pause button
    lightbox.appendChild(lbPlay);
    lbPlay.id = "lbPlay";
    lbPlay.innerHTML = "&#9658;";
    let timeID;
    lbPlay.onclick = function () {
        if (timeID) {
            // Stop the slideshow
            window.clearInterval(timeID);
            timeID = undefined;
            lbPlay.innerHTML = "&#9658;"; // Change to play symbol
        } else {
            // Start the slideshow
            showNext();
            timeID = window.setInterval(showNext, 3000);
            lbPlay.innerHTML = "&#10074;&#10074;"; // Change to pause symbol
        }
    }

    // Design the lightbox images container
    lightbox.appendChild(lbImages);
    lbImages.id = "lbImages";

    // Add images from the imgFiles array to the container
    for (let i = 0; i < imgCount; i++) {
        let img = document.createElement("img");
        img.src = imgFiles[i];
        img.alt = imgCaptions[i];
        img.onclick = function () {
            createOverlay(imgFiles[i], imgCaptions[i]);
        };
        lbImages.appendChild(img);
    }

    // Function to move forward through list of images
    function showNext() {
        lbImages.appendChild(lbImages.firstElementChild);
        currentImg = (currentImg < imgCount) ? currentImg + 1 : 1;
        lbCounter.textContent = currentImg + " / " + imgCount;
    }

    // Function to move backward through list of images
    function showPrev() {
        lbImages.insertBefore(lbImages.lastElementChild, lbImages.firstElementChild);
        currentImg = (currentImg > 1) ? currentImg - 1 : imgCount;
        lbCounter.textContent = currentImg + " / " + imgCount;
    }

    // Function to create the overlay
    function createOverlay(imgSrc, imgAlt) {
        let overlay = document.createElement("div");
        overlay.id = "lbOverlay";

        // Create the figure box
        let figurebox = document.createElement("figure");
        overlay.appendChild(figurebox);

        // Create the image and caption
        let overlayImage = document.createElement("img");
        overlayImage.src = imgSrc;
        overlayImage.alt = imgAlt;
        figurebox.appendChild(overlayImage);

        // Create the caption
        let overlayCaption = document.createElement("figcaption");
        overlayCaption.textContent = imgAlt;
        figurebox.appendChild(overlayCaption);

        // Create the add to favorites button
        let addToFavoritesButton = document.createElement("button");
        addToFavoritesButton.textContent = "Add to Favorites";
        addToFavoritesButton.onclick = function () {
            addToFavorites(imgSrc, imgAlt);
            document.body.removeChild(overlay);
        };
        figurebox.appendChild(addToFavoritesButton);

        // Create the close button
        let closebox = document.createElement("div");
        closebox.id = "lbOverlayClose";
        closebox.innerHTML = "&times;";
        closebox.onclick = function () {
            document.body.removeChild(overlay);
        };
        overlay.appendChild(closebox);

        document.body.appendChild(overlay);
    }
}

// Function to add an image to favorites
function addToFavorites(imgSrc, imgAlt) {
    if (favorites.length >= 5) {
        alert("You can only favorite up to 5 photos. Please remove one first.");
        return;
    }
    // Add the image to the favorites array
    favorites.push({ src: imgSrc, alt: imgAlt });
    updateFavoritesDisplay();
}

// Function to update the favorites display
function updateFavoritesDisplay() {
    let favoritesContainer = document.getElementById("favorites-container");
    favoritesContainer.innerHTML = "";

    // Loop through the favorites array and display each image
    favorites.forEach((favorite, index) => {
        let favoriteItem = document.createElement("div");
        favoriteItem.className = "favorite-item";

        // Create the image element
        let favoriteImage = document.createElement("img");
        favoriteImage.src = favorite.src;
        favoriteImage.alt = favorite.alt;
        favoriteItem.appendChild(favoriteImage);

        // Create the remove button
        let removeButton = document.createElement("button");
        removeButton.className = "remove-button";
        removeButton.textContent = "Remove";
        removeButton.onclick = function () {
            removeFavorite(index);
        };
        favoriteItem.appendChild(removeButton);

        favoritesContainer.appendChild(favoriteItem);
    });
}

// Function to remove a favorite
function removeFavorite(index) {
    favorites.splice(index, 1);
    updateFavoritesDisplay();
}