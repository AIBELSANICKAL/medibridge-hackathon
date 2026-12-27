# MediBridge

A Progressive Web App (PWA) designed to bridge the gap in medicine accessibility and patient safety—combining a medicine information and safety translator, an emergency and rare medicine stock locator, and a generic alternative finder.

Built for **LOOP IT UP – HACKATHON | Christmas Edition ’26**.

---

## Live Demo

🔗 https://medibridge-hackathon.vercel.app/

---

## Key Features

* **Medicine Information & Safety Translator:** Breaks down complex prescription details, dosages, and safety warnings into clear, easy-to-understand language.
* **Emergency & Rare Medicine Stock Locator:** Helps users locate nearby pharmacies with real-time availability of critical or hard-to-find medicines.
* **Generic Alternative Finder:** Suggests affordable, bioequivalent generic alternatives for branded medications.
* **Progressive Web App (PWA):** Installable on mobile and desktop with offline caching support via Service Workers (`sw.js`).

---

## Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Backend / Database:** Firebase & Cloud Firestore
* **PWA:** Web App Manifest (`manifest.json`) & Service Worker (`sw.js`)
* **Deployment:** Vercel

---

## Project Structure

```text
medibridge-hackathon/
├── index.html           # Main application entry point
├── styles.css           # Application styling
├── app.js               # Core application logic
├── data.js              # Medicine dataset & local data
├── firebase-config.js   # Firebase SDK configuration
├── firestore.rules      # Cloud Firestore security rules
├── manifest.json        # PWA manifest configuration
├── sw.js                # Service worker for offline support
├── icon-192.png         # PWA app icon (192x192)
└── icon-512.png         # PWA app icon (512x512)
