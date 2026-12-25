# VELORA — Fine Fragrance

A fictional luxury perfume store created as a Web Workshop front-end project.

**Student:** Esraa Osama Ahmed

## Idea

VELORA presents six concept perfumes. Visitors can explore fragrance families, read notes, search and filter products, add products to a shopping bag, and try a contact form or simulated checkout. Product images were generated for the project and compressed into WebP files. No actual sales, messages, payments, or personal data are sent to a server.

## Pages

| File | Purpose |
| --- | --- |
| index.html | Home page with brand introduction and featured scents |
| shop.html | Searchable, filterable and sortable collection |
| product.html | Fragrance description, notes and add-to-bag action |
| about.html | Concept store story and fragrance education |
| contact.html | Contact form with JavaScript validation and FAQ |
| cart.html | Shopping bag, quantities, totals and demo checkout |

## Technologies

- HTML5 — semantic page structure, navigation, forms and metadata.
- CSS3 — shared colors, typography, Flexbox, CSS Grid and responsive media queries.
- Vanilla JavaScript — DOM events, catalog filtering, form validation and cart persistence with localStorage.
- Git and GitHub Pages — source control and public static hosting.

## Project structure

```
index.html
shop.html
product.html
about.html
contact.html
cart.html
css/style.css
js/products.js
js/main.js
images/*.webp
README.md
```

## Running locally

Open index.html in a browser, or serve the folder with a local static server (e.g. VS Code Live Server, or run `python -m http.server 8000` and visit http://localhost:8000). No packages or backend are required.

## Interactions

- Responsive menu: toggles navigation on small screens.
- Search, family filter and price sorting: update the catalog immediately.
- Product detail: reads the product ID from the URL and displays its information.
- Shopping bag: adds or removes products, changes quantities, calculates totals and persists them in localStorage.
- Contact and checkout forms: validate required fields and email format, show individual error messages and a success message.
- FAQ: expandable questions.

## GitHub Pages deployment

1. Create a public GitHub repository (e.g. velora-perfume).
2. Upload all project files and folders to the repository root, keeping the same structure.
3. In Settings → Pages, choose Deploy from a branch, select main and / (root), then Save.
4. Once published, open the Pages URL from Settings and verify the collection and forms.
5. Submit both the live Pages URL and the public repository URL.

## Academic note

This is a fictional brand and demonstration, not an operating business. AI assisted with design, source creation and product imagery. Review and understand the HTML, CSS and JavaScript before submitting or presenting the project.
