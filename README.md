# MNTN Multi-Page Hiking Website

A responsive editorial-style hiking website built with HTML, CSS and vanilla JavaScript, extending the original MNTN landing page.

## Pages
- `index.html` — home landing page
- `guides.html` — hiking skill and safety preparation guides
- `gear.html` — clothing, navigation and day-hike essentials
- `destinations.html` — destination and trail inspiration
- `blog.html` — hiking articles and tips
- `contact.html` — contact form demo

## Shared assets
All original images and icons from the supplied MNTN project are retained in `assets/`.

## Run locally
Open `index.html` with VS Code Live Server. Use the navigation to open each page.

## Deploy
Static HTML site. For Netlify, set the publish directory to `.` and leave the build command empty. Ensure every HTML page and the `assets` folder are committed to the published root.

## GitHub update
```bash
git add .
git commit -m "Add MNTN hiking guide pages"
git push origin main
```

The contact form is a front-end demonstration and does not send messages to a backend service.
