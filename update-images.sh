#!/bin/bash

# Generate images.json from all JPG files in assets folder
cd assets
echo "[" > images.json
ls *.jpg *.JPG 2>/dev/null | sed 's/.*/"&"/' | paste -sd ',' - >> images.json
echo "]" >> images.json

# Clean up the JSON formatting
sed -i '' 's/,$//' images.json
sed -i '' 's/,/,\n  /g' images.json
sed -i '' 's/\[/[\n  /' images.json
sed -i '' 's/\]/\n]/' images.json

echo "Updated images.json with current JPG files"