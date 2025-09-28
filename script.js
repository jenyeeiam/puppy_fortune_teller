const motivationalSayings = [
    "You're pawsome just the way you are!",
    "Every day is a new adventure waiting to happen!",
    "Your tail-wagging energy brightens everyone's day!",
    "Believe in yourself - you're one in a million!",
    "Chase your dreams with the enthusiasm of a dog chasing a ball!",
    "You bring joy everywhere you go!",
    "Today is your day to shine bright!",
    "Your loyal heart makes the world a better place!",
    "Embrace every moment with playful curiosity!",
    "You have the courage of a brave little pup!",
    "Your enthusiasm is contagious - keep spreading it!",
    "Life is better with friends like you around!",
    "You're stronger than you know and braver than you feel!",
    "Every challenge is just a new trick to master!",
    "Your positive energy is a gift to the world!",
    "Stay curious, stay happy, stay amazing!",
    "You're exactly where you need to be right now!",
    "Trust the process - good things are coming your way!",
    "Your kindness creates ripples of happiness everywhere!",
    "Today is full of possibilities - go fetch them all!",
    "You're not just good, you're great!",
    "Keep your nose up and your tail wagging!",
    "You make ordinary moments extraordinary!",
    "Your spirit is unbreakable and your heart is pure gold!",
    "Every step forward is progress worth celebrating!",
    "You're a loyal friend and that's a superpower!",
    "Happiness looks good on you - wear it every day!",
    "You're capable of more than you imagine!",
    "Your playful spirit reminds us all to enjoy life!",
    "Keep being the wonderful human you are!"
];

let dogPhotos = [];
let currentPhotoIndex = -1;
let currentSayingIndex = -1;

async function loadDogPhotos() {
    try {
        const response = await fetch('./assets/images.json');
        const imageList = await response.json();

        // Filter out HEIC files as browsers don't support them natively
        // You can convert HEIC to JPG/PNG for web compatibility
        const supportedImages = imageList.filter(filename => {
            const ext = filename.toLowerCase().split('.').pop();
            return ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext);
        });

        dogPhotos = supportedImages.map(filename => `./assets/${filename}`);

        if (dogPhotos.length === 0) {
            document.getElementById('fortuneText').textContent =
                'Please add supported image formats (JPG, PNG, GIF, WebP) to the assets folder! HEIC files need to be converted first.';
        }
    } catch (error) {
        document.getElementById('fortuneText').textContent =
            'Please create assets/images.json with your image filenames!';
    }
}

function checkImageExists(imagePath) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = imagePath;
    });
}

function getRandomIndex(array, currentIndex) {
    if (array.length <= 1) return 0;
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * array.length);
    } while (newIndex === currentIndex);
    return newIndex;
}

function displayFortune() {
    if (dogPhotos.length === 0) {
        document.getElementById('fortuneText').textContent =
            'Please add your dog photos to the assets folder!';
        return;
    }

    const dogPhoto = document.getElementById('dogPhoto');
    const fortuneText = document.getElementById('fortuneText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const fortuneButton = document.getElementById('fortuneButton');

    // Disable button during transition
    fortuneButton.disabled = true;
    fortuneButton.style.opacity = '0.6';

    // Get new random selections
    currentPhotoIndex = getRandomIndex(dogPhotos, currentPhotoIndex);
    currentSayingIndex = getRandomIndex(motivationalSayings, currentSayingIndex);

    // Fade out current image and text
    dogPhoto.classList.remove('show');
    fortuneText.style.opacity = '0';

    // Show loading spinner
    setTimeout(() => {
        loadingSpinner.classList.add('show');
    }, 200);

    // After spinner shows for a bit, load new content
    setTimeout(() => {
        dogPhoto.src = dogPhotos[currentPhotoIndex];
        fortuneText.textContent = motivationalSayings[currentSayingIndex];

        // Hide spinner and show new image and text
        loadingSpinner.classList.remove('show');
        dogPhoto.classList.add('show');
        fortuneText.style.opacity = '1';

        // Re-enable button
        fortuneButton.disabled = false;
        fortuneButton.style.opacity = '1';
    }, 1200);
}

document.addEventListener('DOMContentLoaded', function() {
    loadDogPhotos();

    const fortuneButton = document.getElementById('fortuneButton');
    fortuneButton.addEventListener('click', displayFortune);

    setTimeout(loadDogPhotos, 500);
});