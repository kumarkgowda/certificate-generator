# Certificate Generator

A client-side React + Vite + Tailwind CSS web application for generating and exporting high-resolution A4 landscape certificates directly in the browser—with zero backend or server storage.

## Features

- **Live Validation & Sanitization**: Validates `Full Name` (3–50 characters; letters, spaces, dots, hyphens, and apostrophes) and `USN` (auto-uppercased, whitespace stripped, standard VTU USN format `/^[1-9][A-Z]{2}\d{2}[A-Z]{2}\d{3}$/`).
- **Responsive A4 Landscape Preview**: Uses `ResizeObserver` and CSS `transform: scale(...)` to fit any desktop, tablet, or mobile screen without clipping.
- **Auto-Fitting Recipient Name**: Dynamically scales the recipient's name down and wraps cleanly onto up to 2 lines when needed so 50-character names never overflow.
- **High-Resolution PDF & PNG Export**: Uses lazy-loaded `html2canvas` (`scale: 3`) and `jsPDF` (`297×210 mm` A4 landscape), awaiting `document.fonts.ready` and asset image decoding before export.
- **Double-Click & Error Protection**: Synchronous submission/download guards prevent duplicate actions and surface friendly error banners if export fails.

## Project Structure

```text
public/
  assets/               # Certificate logos, emblem, and signature PNGs
  favicon.svg           # App icon
src/
  components/
    Certificate.jsx     # A4 landscape certificate template (1123x794)
    CertificateForm.jsx # Accessible validated input form
    CertificatePreview.jsx # Scaled preview stage and PDF/PNG download controls
    Header.jsx          # Portal title and step badge
  utils/
    generateCertificate.js # High-resolution html2canvas + jsPDF export helpers
    validation.js       # Input normalization and validation rules
  App.jsx               # Main layout, form state, and generation flow
  index.css             # Tailwind CSS v4 config, fonts, and backdrop styles
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```
