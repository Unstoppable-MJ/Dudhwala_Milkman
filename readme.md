# Milkman Store 🥛

Welcome to the **Milkman Store**, a modern full-stack e-commerce platform designed for managing dairy products, subscriptions, and customer orders. This project features a robust Django backend and a sleek React-based frontend.

## 🚀 Features

- **Product Catalog**: Easy navigation and management of dairy products.
- **Order Tracking**: Real-time status updates for customer purchases.
- **Modern UI**: Built with React, Vite, and Tailwind CSS for a premium user experience.
- **Admin Dashboard**: Comprehensive control over products and staff.

## 📸 Screenshots

Add your project highlights here! Simply replace the placeholder below with your screenshot path.

<div align="center">
  <h3>Main Dashboard</h3>
  <!-- Replace README_SCREENSHOT_1.png with your actual image path -->
  <img src="Image/README_SCREENSHOT_1.png" alt="Dashboard Screenshot" width="800">

  <h3>Product List</h3>
  <!-- Replace README_SCREENSHOT_2.png with your actual image path -->
  <img src="Image/README_SCREENSHOT_2.png" alt="Product List Screenshot" width="800">

  <h3>Customer View</h3>
  <!-- Replace README_SCREENSHOT_3.png with your actual image path -->
  <img src="Image/README_SCREENSHOT_3.png" alt="Customer View Screenshot" width="800">
</div>

## 🛠️ Tech Stack

- **Backend**: Python (Django), SQLite
- **Frontend**: React, Vite, Tailwind CSS
- **Tools**: Postman (Collections included), ESLint

## ⚙️ Project Structure

- `milkman/`: Django backend root.
  - `accounts/`, `customer/`, `staff/`: User management.
  - `product/`, `category/`: Inventory management.
  - `order/`: Transactional logic.
- `milkman-frontend/`: React frontend root.
  - `src/`: Component logic and styling.
- `Image/`: Recommended directory for storing documentation assets.

## 🛠️ Getting Started

### Backend Setup
1. Navigate to the `milkman` directory.
2. Install dependencies (it's recommended to use a virtual environment).
3. Run migrations: `python manage.py migrate`
4. Start the server: `python manage.py runserver`

### Frontend Setup
1. Navigate to the `milkman-frontend` directory.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

---
*Created with ❤️ for Milkman Store.*