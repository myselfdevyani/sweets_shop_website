# Radhey Sweets

The goal is to create website for a small business in the area (like a bakery, barber shop, tutor, café, etc.). I have chosen a local sweet shop called 'Radhey Sweets' in my locality. This repository contains a responsive sweet-shop website using HTML, CSS, Bootstrap, Tailwind CSS and JavaScript

## Website goals

- Showcase products, prices and festive gifting options.
- Help customers find the shop and check its opening hours.
- Present special offers and customer reviews.
- Let customers prepare delivery enquiries, including bulk and celebration orders.
- Collect item and service feedback with customer details and a rating.
- Demonstrate the frontend concepts covered in the course using understandable code.

## Features

- Responsive navigation with a collapsible mobile menu.
- Four-image home collage featuring a sweet box, hamper, namkeen and sweet.
- Filterable menu with 13 items: seven sweets, three namkeens and three festive hampers.
- Product images, rates and quantity units.
- Special offers, review cards and partially filled star ratings.
- Delivery enquiry form: customer name, item, quantity, address and expected delivery date.
- Item-specific quantity validation and date validation using the shop's timezone.
- Feedback form: name, 10-digit contact number, rating out of five, item feedback and service feedback.
- Browser storage of the latest feedback response, with error handling.
- Shop address, operating hours and a Google Maps search link.
- Labelled form controls, keyboard focus styles, a skip link and live confirmation messages.

## Tools and design decisions

| Tool | Purpose |
| --- | --- |
| HTML5 | Semantic page structure, navigation, forms and content |
| CSS3 | Brand colours, typography, collage, cards, ratings and responsive styling |
| Bootstrap 5.3.3 | Grid, navigation collapse, buttons and form styling |
| Tailwind CSS | Selected spacing and layout utilities, loaded through a CDN |
| JavaScript | Menu rendering, category filtering, validation and response handling |
| localStorage | Store the latest feedback response in the visitor's browser |

The pink, cream and gold palette follows the supplied shop logo. Georgia headings give the page a traditional feel, while Arial body text keeps descriptions and forms readable. Bootstrap handles the main responsive layout; custom CSS adds the shop's identity. Tailwind's reset is disabled to avoid conflicting with Bootstrap styles.

Menu data lives in one array in `script.js`, making product names, rates, images and units easy to update. Image paths are relative so the project works when hosted under a GitHub Pages repository path.

## Project structure

```text
End_Term_WEB_Project/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
`-- uploads/                  
```

## Run locally

1. Download or clone the complete repository.
2. Keep the `uploads` folder alongside the HTML, CSS and JavaScript files.
3. Open `index.html` in a modern browser, or use VS Code's optional Live Server extension.
4. Stay connected to the internet for the Bootstrap and Tailwind CDN resources.

No npm installation, build step, Node.js or Python is required to run the website.

## GitHub Pages hosting

1. Upload the code files and the complete `uploads` folder to a GitHub repository.
2. Keep `index.html` at the repository root.
3. In repository **Settings > Pages**, select **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then save.
5. Open the published URL shown by GitHub Pages.

Keep filenames and capitalisation exactly as referenced in the code. The README documents the project but is not required to run the website.

## Current scope

This is a frontend implementation with no server, database, payment system or shop dashboard. The order form prepares an enquiry summary; it does not dispatch orders. The latest feedback response is saved under `radheySweetsFeedback` in localStorage on the current browser, replacing any previous response. It is not a shared feedback database and is not automatically restored into the form after a reload.

Displayed prices, offers and review content were prepared for the assignment and need business verification before real commercial use. The Maps link searches for the shop rather than providing a verified exact-location pin. Shop contact details, opening days and delivery coverage have not been supplied.

## Suggested manual checks

- Try every menu filter and confirm that the correct items appear.
- Check images and navigation links at desktop and mobile widths.
- Try incomplete forms, whitespace-only text and an invalid contact number.
- Check past delivery dates and quantity increments for kg versus packaged items.
- Save valid feedback and inspect the `radheySweetsFeedback` localStorage entry in browser developer tools.
- Test clearing both forms and handling unavailable browser storage.

File references and structural checks have been performed during development. Full visual and interactive browser testing remains to be completed.

