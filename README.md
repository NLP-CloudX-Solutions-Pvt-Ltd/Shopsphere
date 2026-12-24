# ShopSphere — Frontend E-Commerce Demo

A responsive frontend-only shopping website built with Next.js, React, JavaScript and CSS.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- VS Code

## Run locally
1. Extract the ZIP file.
2. Open the `shopsphere-frontend` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Visit http://localhost:3000

## Included
- Homepage, categories and product catalogue
- Search, category filters, price filters and sorting
- Product details
- Cart with quantity updates
- Wishlist
- Demo checkout
- Demo login and registration screens
- Responsive layout for desktop, tablet and mobile
- Cart and wishlist saved in browser localStorage

## Important
This is a frontend demonstration only. It has no backend, database, real user authentication, payment processing, inventory management or real order submission. Product data is sample data in `src/data/products.js`. Images are loaded from Unsplash URLs and require an internet connection.

## Customize
- Change products and image URLs in `src/data/products.js`.
- Change site name and footer in `src/components/`.
- Change colors and layout in `src/app/globals.css`.
