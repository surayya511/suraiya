# SURAIYA: Modern Fashion E-Commerce Website

**Project Report and Documentation**

| | |
|---|---|
| **Project name** | SURAIYA |
| **Project type** | Front-end e-commerce website (university project) |
| **Developer** | surayya511 (GitHub) |
| **Repository** | https://github.com/surayya511/suraiya |
| **Live website** | https://surayya511.github.io/suraiya/ |
| **Hosting** | GitHub Pages |
| **Technologies** | HTML5, CSS3, JavaScript (vanilla), Browser localStorage |
| **Version** | 1.0 |
| **Report date** | December 2026 |

---

## Table of Contents

1. [Abstract](#1-abstract)
2. [Introduction](#2-introduction)
3. [Objectives](#3-objectives)
4. [Technologies Used](#4-technologies-used)
5. [Project Structure](#5-project-structure)
6. [Screenshots](#6-screenshots)
7. [Website Pages and Features](#7-website-pages-and-features)
8. [System Design and Workflow](#8-system-design-and-workflow)
9. [Design and User Experience](#9-design-and-user-experience)
10. [Deployment](#10-deployment)
11. [Review and Verification](#11-review-and-verification)
12. [Known Issues and Limitations](#12-known-issues-and-limitations)
13. [Future Improvements](#13-future-improvements)
14. [Conclusion](#14-conclusion)
15. [How to Run the Project](#15-how-to-run-the-project)

---

## 1. Abstract

SURAIYA is a multi-page fashion e-commerce website that presents a clothing and footwear collection for women and men. Visitors can browse eight products, filter them by category, view product details, add items to a shopping cart and complete a checkout form. The website is built with HTML, CSS and plain JavaScript, without any framework. The shopping cart is stored in the browser using `localStorage`, so selected items remain available while the visitor moves between pages.

The project demonstrates how a complete online-shopping flow, from the landing page to order confirmation, can be created with core web technologies alone. It is deployed publicly on GitHub Pages.

---

## 2. Introduction

Online shopping has become a standard way to buy clothing, and a clear, attractive and easy-to-use storefront is central to that experience. SURAIYA is a fictional fashion brand created for this project. Its identity is built around confidence, individuality and contemporary style, and the website expresses that identity through a dark visual theme with gold and burgundy accents.

The website consists of eight HTML pages supported by separate CSS, JavaScript and image folders. Product information is kept in a single JavaScript data file (`products.js`) and reused by several pages, so one set of product data powers the home page, shop, category and product pages.

---

## 3. Objectives

- Build a complete, multi-page online store using only HTML, CSS and JavaScript.
- Present products clearly, organised into Women, Men and Shoes categories.
- Let visitors filter products without reloading the page.
- Provide a working shopping cart that keeps its contents between pages.
- Provide a checkout page with a delivery form, payment options and an order summary.
- Maintain a consistent brand identity and navigation across all pages.
- Publish the finished website online through a public link.

---

## 4. Technologies Used

| Technology | Purpose in this project |
|---|---|
| **HTML5** | Structure and content of all pages, including forms, navigation and semantic sections. |
| **CSS3** | A single stylesheet (`css/style.css`) controlling layout, colours, typography and responsive behaviour. |
| **JavaScript (vanilla)** | Product display, category filtering, cart management, quantity control, checkout summary, form messages and scroll animations. |
| **Browser localStorage** | Stores the shopping cart under the key `suraiyaCart` so it persists across pages. |
| **Google Fonts** | **Montserrat** for interface text and **Playfair Display** for headings. |
| **Git and GitHub** | Version control and source hosting. |
| **GitHub Pages** | Free public hosting of the live website. |
| **Visual Studio Code** | Code editor used during development. |

No external JavaScript libraries or frameworks are used.

---

## 5. Project Structure

```
suraiya/
├── index.html          Home page
├── shop.html           Full product catalogue with filter buttons
├── category.html       Category view (Women / Men / Shoes)
├── product.html        Single product detail page
├── cart.html           Shopping cart
├── checkout.html       Checkout and order confirmation
├── about.html          Brand story and values
├── contact.html        Contact details, form and FAQ
├── README.md           Project report (this file)
│
├── css/
│   └── style.css       Main stylesheet shared by all pages
│
├── js/
│   ├── products.js     Product data and helper functions
│   ├── cart.js         Cart logic and cart page rendering
│   ├── product.js      Product detail page logic
│   └── main.js         Shared site-wide behaviour
│
└── images/
    ├── hero.png                        Home page banner
    ├── product1.jpg ... product8.jpg   Product images
    ├── logo/                           Logo assets
    └── screenshots/                    Screenshots used in this report
```

### Role of each script

| File | Responsibility |
|---|---|
| `products.js` | Defines the `products` list of eight items (id, name, category, price, label, image, description) and three helper functions: `getProductById()`, `getProductsByCategory()` and `formatPrice()`. |
| `cart.js` | Provides `addToCart(name, price)`, `updateCartCount()`, `displayCart()`, `increaseQuantity()`, `decreaseQuantity()`, `removeFromCart()` and `saveCart()`. Saves the cart to `localStorage` and updates the header counter. |
| `product.js` | Reads the product `id` from the page address (defaulting to 1), fills in the product name, category, price and description, and manages the quantity selector and the Add to Cart button. |
| `main.js` | Creates the mobile menu button, handles the search icon, validates the newsletter and contact forms with confirmation messages, inserts the current year in the footer and applies fade-in animations to cards as they scroll into view. |

### Product catalogue

All eight products are defined in `products.js`:

| ID | Product | Category | Label | Price (PKR) |
|---|---|---|---|---|
| 1 | Elegant Dress | Women | NEW | 5,999 |
| 2 | Midnight Fashion Set | Women | TRENDING | 6,499 |
| 3 | Classic Outfit | Men | NEW | 6,499 |
| 4 | Luxury Jacket | Men | PREMIUM | 8,999 |
| 5 | Premium Sneakers | Shoes | NEW | 7,999 |
| 6 | Urban Heels | Shoes | TRENDING | 6,999 |
| 7 | Signature Blazer | Women | PREMIUM | 7,499 |
| 8 | Modern Streetwear | Men | NEW | 5,499 |

---

## 6. Screenshots

### Figure 1: Home page hero

The hero banner presents the brand with the headline "Define Your Own Style", two call-to-action buttons (*Shop Now* and *Explore Collection*) and the scrolling announcement strip below it.

![Home page hero](images/screenshots/home-hero.png)

### Figure 2: Shop By Category section

Three category cards (Women, Men and Shoes) lead visitors into the matching part of the collection. The cart icon in the header shows the number of items currently in the cart.

![Shop By Category section](images/screenshots/home-categories.png)

### Figure 3: Shop page

The shop page presents the collection with the *Shop Our Collection* banner and the All, Women, Men and Shoes filter buttons above the product cards.

![Shop page](images/screenshots/shop.png)

### Figure 4: Category page (Women's Collection)

The category page shows the selected collection, here *Women's Collection*, with the active filter highlighted and product cards carrying NEW, TRENDING and PREMIUM labels.

![Category page showing the Women's Collection](images/screenshots/category-women.png)

### Figure 5: Contact page

The contact page lists the email, phone, location and working hours, followed by the message form.

![Contact page](images/screenshots/contact.png)

> **Note:** Figures 3 to 5 also show parts of the header and filter buttons that are not yet fully styled. These are documented in [Section 12](#12-known-issues-and-limitations).

---

## 7. Website Pages and Features

### 7.1 Home Page (`index.html`)

- **Header** with the SURAIYA logo, navigation menu (Home, Shop, Categories, About, Contact), a search icon and a cart icon with an item counter.
- **Hero banner** with a full-width image and two buttons: *Shop Now* and *Explore Collection*.
- **Scrolling announcement strip:** New Collection 2026, Free delivery on orders over PKR 10,000, Easy 7-day returns and Premium fabrics.
- **Shop By Category** with three cards (Women, Men, Shoes) linking to the matching category view.
- **Featured Products:** Elegant Dress, Midnight Fashion Set, Classic Outfit and Luxury Jacket, each with an *Add to Cart* button.
- **Promotion banner** titled *The SURAIYA Edit*.
- **Features section:** Premium Quality, Modern Style, Easy Shopping and Fast Experience.
- **Newsletter sign-up** and a **footer** with quick links, categories and contact details.

### 7.2 Shop Page (`shop.html`)

- Product cards are generated by JavaScript from `products.js`.
- Filter buttons: **All, Women, Men, Shoes**, which update the product list without reloading the page.
- A `?category=` value in the address (for example `shop.html?category=women`) opens the page with that filter applied.
- Each card shows the image, label, category, name and price in PKR, a **View Product** link and an **Add to Cart** button.

### 7.3 Category Page (`category.html`)

- The category is read from the address hash (`#women`, `#men` or `#shoes`); any other value shows all products.
- The page title and section heading change to match, for example *Women's Collection*.
- Cards show a **VIEW** link to the product page and a **+** button for adding to the cart.
- A "No products found" message is available for empty categories.
- The view updates when the hash changes, without reloading the page.

### 7.4 Product Detail Page (`product.html`)

- The product is selected by the `id` in the address (for example `product.html?id=1`).
- Shows category, name, price, rating display and description.
- Quantity selector with minus and plus buttons.
- **Add to Cart** adds the chosen quantity; **View Cart** opens the cart page.
- A list of assurances: Premium Quality, Secure Shopping, Fast Delivery and Easy Returns.

### 7.5 Shopping Cart (`cart.html`)

- Cart items are rendered by `cart.js`, each with the product name, unit price, a quantity box (minus and plus), the line total and a **REMOVE** button.
- Reducing the quantity of an item with quantity 1 removes it from the cart.
- An empty cart shows a "Your Cart Is Empty" message with a *Continue Shopping* link.
- The **Order Summary** shows the subtotal, delivery (**FREE**) and the final total in PKR.
- **Proceed to Checkout** and **Continue Shopping** links.

### 7.6 Checkout Page (`checkout.html`)

- **Delivery form:** first name, last name, email, phone, address, city and postal code (postal code optional; all other fields required).
- **Payment method:** Cash on Delivery (default), Bank Transfer and Online Payment.
- **Order Summary** listing each product with quantity and line total, then the subtotal, delivery and total.
- An empty cart shows a message with a *Shop Now* link, and submitting the form shows an alert asking the visitor to add a product first.
- A successful submission shows an **Order Confirmed** pop-up and clears the cart.

### 7.7 About Page (`about.html`)

A hero section ("About SURAIYA"), the brand description (established 2026), three **Values** cards (Confidence, Quality, Individuality), a call-to-action banner (*Wear Your Confidence*), the newsletter section and the footer.

### 7.8 Contact Page (`contact.html`)

- **Contact details:** email (suraiya@example.com), phone (+92 300 0000000), location (Quetta, Pakistan) and working hours (Monday to Saturday, 10:00 AM to 7:00 PM).
- **Message form** with name, email, subject and message fields, all required. On submission a thank-you message is shown and the form is reset.
- **FAQ section** with three questions: how to place an order, whether delivery is offered, and how to contact the brand about an order.

### 7.9 Shared features (`main.js`)

- **Search icon:** asks the visitor what they are looking for and sends them to the shop, pre-filtered by category when the text contains words such as *dress*, *jacket*, *sneaker* or *heel*.
- **Newsletter forms:** check that an email address is entered and contains `@`, then show a thank-you message.
- **Footer year:** elements marked `current-year` display the current year automatically.
- **Scroll animation:** product, category, feature, value and FAQ cards fade in as they enter the screen.
- **Mobile menu button:** a menu button is created for the navigation bar.

---

## 8. System Design and Workflow

### 8.1 Site map

```mermaid
flowchart TD
    H[Home] --> S[Shop]
    H --> C[Categories]
    H --> A[About]
    H --> K[Contact]
    S --> P[Product Detail]
    C --> P
    S --> CA[Cart]
    C --> CA
    P --> CA
    CA --> CH[Checkout]
    CH --> OK[Order Confirmed]
```

### 8.2 Shopping workflow

1. The visitor opens the home page or the shop and browses products.
2. Products can be filtered by category (All, Women, Men, Shoes).
3. The visitor opens a product's detail page or adds it directly to the cart.
4. The header cart counter updates as items are added.
5. On the cart page the visitor reviews items, adjusts quantities and sees the totals.
6. On the checkout page the visitor enters delivery details and chooses a payment method.
7. After submitting the form, an **Order Confirmed** message is displayed and the cart is emptied.

### 8.3 Data flow

- **Product data** is stored once in `js/products.js` and read by the home, shop, category and product pages.
- **Cart data** is stored in `localStorage` under the key `suraiyaCart` as a list of items, each with a name, price and quantity.
- **Page state** is passed through the address: `?id=` selects a product, `#women`, `#men` and `#shoes` select a category view, and `?category=` pre-selects a shop filter.

---

## 9. Design and User Experience

### 9.1 Visual identity

- **Theme:** a dark, luxurious colour scheme. The page background is near-black (`#0a0706`), with gold (`#d9b574`) as the main accent and burgundy (`#8c1d3f`) as the secondary accent. Buttons and highlights use a gold gradient.
- **Typography:** Playfair Display for headings and Montserrat for text.
- **Imagery:** a full-width hero image and large category and product photographs make the clothing the focus.
- **Labels:** products carry badges such as NEW, TRENDING and PREMIUM.

### 9.2 Usability

- The same navigation and footer structure appears on every page, with the active page highlighted in the menu.
- The cart icon with a live counter is visible in the header.
- Forms use appropriate input types (`email`, `tel`) and the `required` attribute for basic validation.
- Prices are shown in Pakistani Rupees (PKR) with thousands separators.

### 9.3 Responsiveness

`style.css` includes responsive rules (media queries) at 1000 px, 700 px and 450 px widths, and every page includes the responsive viewport setting. Grid-based sections adapt to the available width.

### 9.4 Accessibility and search engines

- The home page includes a meta description and descriptive `alt` text for images.
- The search and cart icons on the home page carry `aria-label` attributes.
- Pages use semantic elements such as `header`, `nav`, `section` and `footer`.
- The stylesheet includes a visible keyboard-focus outline and respects the reduced-motion preference for the scrolling strip.

---

## 10. Deployment

| Item | Detail |
|---|---|
| Repository | `surayya511/suraiya` (public) |
| Branch | `main` |
| Deployment environment | `github-pages` |
| Live address | https://surayya511.github.io/suraiya/ |

The site is made only of static files, so no server, database or build step is required. Changes committed to the `main` branch are published through GitHub Pages.

---

## 11. Review and Verification

The project files were reviewed together with screenshots of the running website. The table shows what was confirmed and how.

| Area | Method | Finding |
|---|---|---|
| Home page layout | Screenshots (Figures 1 and 2) | Header, hero, announcement strip and category cards display correctly. |
| Cart counter | Screenshot (Figure 2) | The header counter shows the number of items in the cart. |
| Product data | Code review of `products.js` | Eight products with complete details and helper functions. |
| Cart logic | Code review of `cart.js` | Add, increase, decrease, remove and total calculation are implemented and saved to `localStorage`. |
| Product page logic | Code review of `product.js` | Reads the product id and fills in the page; quantity and add-to-cart are implemented. |
| Checkout logic | Code review of `checkout.html` | Order summary, empty-cart check, confirmation pop-up and cart clearing are implemented. |
| Shop, Category and Contact pages | Screenshots | Content displays, but parts of the styling are incomplete (see Section 12). |
| Deployment | Repository page | Site is deployed through GitHub Pages from the `main` branch. |

---

## 12. Known Issues and Limitations

### 12.1 Issues found during review

These items were identified by reviewing the project files and screenshots, and should be resolved in the next version:

1. **Add-to-cart function mismatch.** The home page and category page call `addProductToCart(id)`, but the JavaScript files define only `addToCart(name, price)`. The shop and product pages use `addToCart` correctly. The buttons on the home and category pages need to be pointed to a function that exists.
2. **Incomplete stylesheet coverage.** `style.css` contains no rules for several classes used by inner pages, for example `.header-actions`, `.header-icons`, `.filter-button`, `.shop-product-card`, `.checkout-container`, `.place-order-btn`, `.order-success`, `.faq-card`, `.value-card` and `.footer-container`. As a result, the Shop, Categories and Contact screenshots show an unstyled header and filter buttons. The home page, which uses the styled classes, displays correctly.
3. **Mobile menu styling.** `main.js` creates a `mobile-menu-button`, but the stylesheet has no rules for it.
4. **Undefined newsletter handler.** The newsletter form on `category.html` calls `subscribeUser(event)`, which is not defined. Newsletter submission is handled by `main.js` instead, so the inline call should be removed.
5. **Duplicate alerts.** `addToCart` shows a confirmation alert on every call, and the shop and product pages show a second one, so adding several units from the product page produces repeated messages.
6. **Delivery wording.** The home page announces free delivery over PKR 10,000, while the cart and checkout show delivery as FREE for every order.
7. **File formatting.** The copies of `shop.html` and `main.js` reviewed contain stray code-fence markers (` ``` `), and the copy of `main.js` ends in the middle of a statement. The files in the repository should be checked for this.

### 12.2 Limitations by design

- **No back end or database.** Orders are not sent to or stored on a server; the confirmation is visual only.
- **Cart storage is per browser.** The cart is saved in `localStorage`, so it belongs to one browser on one device.
- **No real payment processing.** The payment options are selectable choices only.
- **Forms are not connected to a service.** The contact form and newsletter sign-up show a thank-you message but do not send data anywhere.
- **Basic search.** The search icon redirects by keyword to a category; it is not a full product search.
- **Sample content.** Contact details are placeholders and products are sample items.

---

## 13. Future Improvements

- Fix the known issues listed in Section 12.1.
- Add a back end (for example Node.js with a database) to store products, users and orders.
- Add user registration, login and order history.
- Integrate a real payment gateway.
- Connect the contact form and newsletter to an email service.
- Add real product search, sorting by price and newest, and filters such as size and colour.
- Add size and colour selection, stock availability and customer reviews.
- Add a wishlist feature.
- Use one delivery rule consistently across all pages.
- Perform keyboard-navigation and screen-reader testing, and optimise images for faster loading.

---

## 14. Conclusion

SURAIYA delivers a multi-page fashion storefront built only with HTML, CSS and JavaScript, covering browsing, filtering, product details, a persistent cart and a checkout flow, presented in a consistent dark and gold visual style. Keeping product data in one file and the cart in `localStorage` keeps the project simple, organised and easy to extend.

The project gave practical experience in multi-page website structure, DOM manipulation, client-side data storage, form handling, responsive layout and deployment with Git and GitHub Pages. The review in this report also identified clear next steps, mainly aligning function names and completing the stylesheet for the inner pages, after which the project can grow into a full online store with a back end and payment integration.

---

## 15. How to Run the Project

### Option A: View online

Open **https://surayya511.github.io/suraiya/**

### Option B: Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/surayya511/suraiya.git
   ```

2. Open the `suraiya` folder.
3. Open `index.html` in a web browser, or use the **Live Server** extension in Visual Studio Code.

No installation or build tools are required. An internet connection is needed only to load the Google Fonts.

---

*SURAIYA is a fictional brand created for educational purposes. © 2026 SURAIYA. All Rights Reserved.*
