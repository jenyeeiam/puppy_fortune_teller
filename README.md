# Puppy Fortune Cookie 🐾

A fun web application that displays random dog photos with motivational sayings, like a fortune cookie but with puppies!

## Features

- Random pairing of dog photos with motivational sayings
- Beautiful responsive design with animations
- Paw print button with bounce effect
- No repeated combinations until all possibilities are used

## Setup

1. Add your dog photos (JPG format) to the `assets/` folder
2. Update the image list using one of these methods:

### Method 1: Automatic (Recommended)
Run the update script to automatically detect all JPG files:
```bash
./update-images.sh
```

### Method 2: Manual
Edit `assets/images.json` to list your image filenames:
```json
[
  "your-dog-photo1.jpg",
  "your-dog-photo2.JPG",
  "another-photo.jpg"
]
```

## Local Testing

**Important:** Due to browser security restrictions, you cannot open `index.html` directly in your browser. Instead, run a local web server:

```bash
python3 -m http.server 8000
```

Then open your browser and go to: **http://localhost:8000**

Press Ctrl+C to stop the server when done.

## Deployment to Netlify

1. Zip the entire project folder
2. Go to [netlify.com](https://netlify.com)
3. Drag your files to the deploy area
4. Your app will be live with a custom URL

## Adding New Photos

1. Replace JPG files in the `assets/` folder
2. Run `./update-images.sh` to update the image list
3. Refresh your browser to see the new photos

Enjoy your personalized puppy fortune cookies! 🎉