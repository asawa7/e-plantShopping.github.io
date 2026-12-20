# Paradise Nursery — Houseplant Shopping App

A React + Redux Toolkit e-commerce application for browsing houseplants by category and managing a shopping cart.

## Features

- **Landing Page:** Full-screen botanical background, company name (**Paradise Nursery**), company overview, and a **Get Started** button linking to the product catalog.
- **Product Listing Page:** Six unique houseplants grouped into three categories (**Air Purifying Plants**, **Aromatic Fragrant Plants**, and **Low Maintenance Plants**), each with a thumbnail, name, description, unit price, and **Add to Cart** button that updates the cart count and disables once added.
- **Shared Header:** Displayed on both the Product Listing and Shopping Cart pages with navigation links and a live cart item counter.
- **Shopping Cart Page:** Displays total plants, total cart cost, item thumbnails, unit prices, quantity increment (`+`) / decrement (`-`) controls, item deletion, a **Continue Shopping** button, and a **Checkout** button (`Coming Soon`).

## Tech Stack

- React 18
- Redux Toolkit (`@reduxjs/toolkit`) & React Redux (`react-redux`)
- Create React App (`react-scripts`)

## Project Structure

```text
src/
├── assets/
│   ├── nursery-bg.svg
│   └── plants/
├── components/
│   ├── AboutUs.jsx
│   ├── CartItem.jsx
│   ├── Header.jsx
│   └── ProductList.jsx
├── data/
│   └── plantsData.js
├── redux/
│   ├── CartSlice.jsx
│   └── store.js
├── App.css
├── App.js
├── App.test.js
└── index.js
```

## Getting Started

```bash
npm install
npm start
```

Run tests:

```bash
npm test
```

Build for production:

```bash
npm run build
```
