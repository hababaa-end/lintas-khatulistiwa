# Lintas Khatulistiwa

A one-page travel agency website template built with vanilla HTML, CSS, and JavaScript.
Zero dependencies, zero build step — open `index.html` and it runs.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

## Overview

Lintas Khatulistiwa is a conversion-focused landing page for travel agencies and tour
operators. Visitors browse curated destinations, filter and sort them, inspect package
details, and book through WhatsApp with an automatically composed message — no backend
required. All content lives in a single data file, so the template can be rebranded for
a new client in minutes.

## Features

- Sticky navigation with scroll-spy, smooth anchor scrolling, and a mobile drawer
- Destination search, category filters, and sorting (rating / price / name)
- Detail modal with participant stepper and live total-price calculation
- WhatsApp booking flow with pre-filled, formatted enquiry messages
- Featured-destination carousel and auto-rotating testimonial slider
- Animated statistics counters and scroll-reveal transitions
- Client-side form validation with inline error and success states
- Hand-built SVG illustration system with automatic photo fallback
- Fully responsive; honors `prefers-reduced-motion`

## Tech stack

Vanilla HTML5, CSS3 (custom properties, grid, flexbox), and ES6 JavaScript.
Typography: Plus Jakarta Sans & Caveat (Google Fonts). No framework, no bundler.

## Project structure

├── index.html # Markup, icon sprite, hero illustration
├── css/style.css # Design tokens (:root) + all styling
├── js/data.js # Single source of truth: config, destinations, services, testimonials
├── js/art.js # Procedural SVG scene generator (image fallback)
├── js/main.js # Rendering, filtering, modal, sliders, navigation
└── assets/img/ # Client photography (optional; falls back to illustrations)


## Getting started

```bash
git clone https://github.com/hababaa-end/lintas-khatulistiwa.git
cd lintas-khatulistiwa


##ALTER
Open index.html in a browser, or serve the folder with any static server
(e.g. the VS Code Live Server extension).

Released under the MIT License. See LICENSE

Test <123>
<thead></thead>
<masuk 123, test 123></masuk>
