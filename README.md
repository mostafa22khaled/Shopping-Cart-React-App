# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Shopping Cart React App

A simple React shopping cart application built with React, Vite, Context API, and Local Storage.

## Features

* Display products from a data source
* Add products to shopping cart
* Persist cart data using Local Storage
* Global state management using Context API
* Toast notifications using react-hot-toast
* Component-based architecture
* Responsive and easy-to-understand code structure

## Technologies Used

* React
* Vite
* Context API
* Local Storage
* React Hot Toast
* JavaScript (ES6+)

## Project Structure

src/
├── component/
│ ├── App.jsx
│ ├── Product.jsx
│ ├── Products.jsx
│ ├── CartItem.jsx
│ └── CartItems.jsx
│
├── contaxt/
│ └── ShoppingCartContext.jsx
│
├── assets/
│ └── Icons/
│
├── main.jsx
└── index.css

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

## Learning Objectives

This project was created to practice:

* React Components
* Props
* State Management
* useState Hook
* useEffect Hook
* Context API
* Local Storage
* Event Handling
* Conditional Rendering

## Future Improvements

* Remove items from cart
* Update product quantity
* Calculate total price
* Fetch products from an API
* Add product search and filtering

## Author

Mostafa Khaled
