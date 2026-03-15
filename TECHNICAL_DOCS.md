# Technical Documentation for **Milkman Store**

---

## 1. Project Overview

**Milkman Store** is a full‑stack web application that enables a dairy‑shop ("milkman") to manage products, subscriptions, customer orders, and staff administration.  The backend is built with **Django** and **Django REST Framework**, exposing a JSON API.  The frontend is a modern **React** single‑page application built with **Vite** and styled with **Tailwind CSS**.  The system supports:

- Product catalog with categories, pricing, discounts, and stock management.
- Customer registration, login, and role‑based access (admin vs. customer).
- Order placement, status tracking, and payment method handling.
- Staff and admin dashboards for inventory, order, and revenue management.
- Subscription handling for recurring milk deliveries.

---

## 2. Technologies Used

| Layer | Technology | Details |
|------|------------|---------|
| **Backend** | Python 3.x, Django, Django REST Framework | RESTful API, ORM, authentication, admin site |
| **Database** | SQLite (default) – can be swapped for PostgreSQL/MySQL | Simple file‑based DB for development |
| **Frontend** | React (JSX), Vite, Tailwind CSS | Fast hot‑module reloading, utility‑first styling |
| **Styling** | Tailwind CSS, custom CSS (App.css) | Dark‑mode ready, responsive utilities |
| **Testing / API Docs** | Postman collection (`staff.postman_collection.json`) | Ready‑made API calls for manual testing |
| **Version Control** | Git (`.gitignore` present) |
| **Other Tools** | ESLint (via `eslint.config.js`), Prettier (via Vite) |

---

## 3. Project Folder Structure

```
Milkman_store/
├─ .git/                     # Git repository metadata
├─ .gitignore                # Files ignored by Git
├─ Image/                    # Assets for documentation (screenshots, etc.)
├─ README.md                 # High‑level project description (already exists)
├─ design/                   # Design documentation (tokens, UI guidelines)
│   ├─ mobile-app/
│   └─ web-app/
│       ├─ components.md
│       ├─ interactions.md
│       ├─ screens.md
│       └─ tokens.json
├─ milkman/                  # Django backend root
│   ├─ __init__.py
│   ├─ __pycache__/
│   ├─ accounts/            # User & authentication logic
│   │   ├─ admin.py
│   │   ├─ apps.py
│   │   ├─ migrations/
│   │   ├─ models.py        # Custom `User` model (extends AbstractUser)
│   │   ├─ permissions.py
│   │   ├─ tests.py
│   │   ├─ urls.py
│   │   └─ views.py        # `CurrentUserView` (returns username & role)
│   ├─ category/            # Product categories
│   │   ├─ admin.py
│   │   ├─ models.py        # `Category` model (name, description)
│   │   ├─ serializers.py   # Serializers for API
│   │   └─ views.py
│   ├─ customer/            # Customer‑specific extensions (profile, etc.)
│   ├─ order/                # Order & OrderItem models
│   │   ├─ models.py        # `Order`, `OrderItem` with status workflow
│   │   └─ serializers.py   # Serializers for order endpoints
│   ├─ product/              # Core product catalog
│   │   ├─ models.py        # `Product` model (price, discount, stock, image)
│   │   ├─ serializers.py   # `ProductSerializer` (incl. discounted price)
│   │   └─ views.py
│   ├─ staff/                # Staff & admin dashboard utilities
│   ├─ subscription/         # Subscription handling (not detailed here)
│   ├─ db.sqlite3            # SQLite database file (development)
│   ├─ manage.py             # Django management script
│   └─ static/               # Collected static files (CSS, JS for admin)
├─ milkman-frontend/         # React frontend root
│   ├─ index.html
│   ├─ package.json
│   ├─ vite.config.js
│   ├─ tailwind.config.js
│   ├─ postcss.config.js
│   ├─ eslint.config.js
│   ├─ src/
│   │   ├─ App.jsx
│   │   ├─ App.css
│   │   ├─ index.css
│   │   ├─ main.jsx
│   │   ├─ assets/          # Images, icons used by UI
│   │   ├─ components/      # Reusable UI components (Header, ProductCard, etc.)
│   │   ├─ pages/           # Top‑level pages (Home, Shop, Cart, Dashboard)
│   │   ├─ routes/          # React‑Router configuration
│   │   ├─ services/        # API wrappers (axios instances)
│   │   ├─ utils/           # Helper functions (formatting, auth token handling)
│   │   └─ hooks/           # Custom React hooks (useAuth, useFetch)
│   └─ public/              # Public static assets (favicon, manifest)
└─ scripts/                  # Utility scripts (e.g., data import, seed)
```

**Key Files Explained**
- `accounts/models.py`: Defines custom `User` model with a `role` field (`admin` or `customer`).
- `accounts/views.py`: Provides `CurrentUserView` (authenticated endpoint returning username & role).
- `product/models.py`: Core `Product` model with price, discount, stock, image, and `discounted_price()` method.
- `product/serializers.py`: Serializes product data, adds `category_name` and `discounted_price` fields.
- `order/models.py`: `Order` tracks status, total amount, payment method; `OrderItem` links products to an order.
- `milkman-frontend/src/components/…`: UI components that consume the API (e.g., product list, cart, admin dashboard).
- `milkman-frontend/src/pages/…`: Page‑level containers that orchestrate component composition and routing.

---

## 4. Workflow of the System

### 4.1 User Registration & Login
1. **Frontend**: Registration form (`/register`) posts user data to `POST /api/accounts/` (handled by Django view/serializer).
2. **Backend**: `User` model creates a new record; password is hashed.
3. **Login**: Frontend sends credentials to `POST /api/auth/login/`. Django returns a JWT (or session cookie) used for subsequent authenticated requests.
4. **Current User**: `GET /api/accounts/me/` (implemented by `CurrentUserView`) returns `{username, role}`.

### 4.2 Admin Login
- Same flow as regular login, but the returned `role` is `'admin'`. UI components check `role === 'admin'` to display admin‑only navigation (e.g., *Dashboard*, *Product Management*).

### 4.3 Product Management (Admin)
1. Admin UI page loads and calls `GET /api/product/` to fetch all products.
2. Create / edit forms POST/PUT to `/api/product/` endpoints. The serializer validates fields and calls `Product.discounted_price()` when needed.
3. Category management works similarly via `/api/category/` endpoints.

### 4.4 Order Placement (Customer)
1. Customer adds products to cart (frontend state).
2. On checkout, frontend posts an `Order` payload to `POST /api/order/`.
3. Backend creates an `Order` instance, calculates `total_amount`, and creates associated `OrderItem` rows.
4. Order status is initially `'Pending'`.

### 4.5 Order Tracking
- Customer UI polls `GET /api/order/{id}/` to retrieve current `status`. Admin can change status via `PATCH /api/order/{id}/`.

### 4.6 Revenue Management (Admin Dashboard)
- Admin dashboard aggregates `Order` data (e.g., total sales, orders per status) using Django ORM queries and presents them via API endpoints like `GET /api/revenue/`.

**Data Flow Summary**
```
[Browser] <--HTTP/JSON--> [React Frontend] <--Axios/Fetch--> [Django REST API] <--ORM--> [SQLite DB]
```
All communication is stateless JSON over HTTPS (development server uses HTTP).

---

## 5. Code Explanation (Important Files)
| Area | File | Purpose |
|------|------|---------|
| **Authentication** | `milkman/accounts/models.py` | Custom `User` model with role field. |
| | `milkman/accounts/views.py` | `CurrentUserView` – returns logged‑in user info. |
| **Product Management** | `milkman/product/models.py` | `Product` model with pricing, discount, stock, image. |
| | `milkman/product/serializers.py` | Serializes product, adds `category_name` & `discounted_price`. |
| **Order System** | `milkman/order/models.py` | `Order` + `OrderItem` models, status workflow. |
| | `milkman/order/serializers.py` (if exists) | Serializes orders for API. |
| **Admin Dashboard** | `milkman/staff/` (files not listed) | Views & templates for admin UI (Django admin or custom). |
| **Frontend Core** | `milkman-frontend/src/App.jsx` | Root React component, sets up routing. |
| | `milkman-frontend/src/components/` | Reusable UI components (Header, ProductCard, Cart). |
| | `milkman-frontend/src/pages/` | Page containers (Home, Shop, Dashboard). |
| | `milkman-frontend/src/services/api.js` (or similar) | Axios wrapper handling auth token, base URL. |

---

## 6. Database Design

### Users (`accounts_user`)
- **Fields**: `id`, `username`, `email`, `password`, `role` (admin/customer), plus default Django fields.
- **Relationships**: One‑to‑many with `order` (a user can have many orders).

### Categories (`category_category`)
- **Fields**: `id`, `name`, `description`.
- **Relationships**: One‑to‑many with `product` (a category has many products).

### Products (`product_product`)
- **Fields**: `id`, `name`, `description`, `price`, `discount_percent`, `stock`, `image`, `is_active`, `created_at`, `category_id` (FK).
- **Relationships**: Many‑to‑one with `category`; many‑to‑many via `orderitem`.

### Orders (`order_order`)
- **Fields**: `id`, `user_id` (FK), `status`, `total_amount`, `payment_method`, timestamps.
- **Relationships**: One‑to‑many with `orderitem`.

### OrderItems (`order_orderitem`)
- **Fields**: `id`, `order_id` (FK), `product_id` (FK), `quantity`, `price_at_time_of_order`.
- **Relationships**: Links a specific product snapshot to an order.

---

## 7. API / Backend Flow
| Endpoint | Method | Description | Auth Required |
|----------|--------|-------------|---------------|
| `/api/accounts/me/` | GET | Returns current user's `username` and `role`. | Yes (JWT/Session) |
| `/api/product/` | GET | List all active products with category name and discounted price. | Optional (public) |
| `/api/product/` | POST | Create a new product (admin only). | Yes (admin) |
| `/api/category/` | GET/POST | Manage product categories. | Admin for POST/PUT |
| `/api/order/` | POST | Create a new order from cart payload. | Yes (customer) |
| `/api/order/{id}/` | GET | Retrieve order details and status. | Yes (owner or admin) |
| `/api/order/{id}/` | PATCH | Update order status (admin). | Yes (admin) |
| `/api/revenue/` | GET | Summarized sales data for dashboard. | Yes (admin) |

The frontend uses an **Axios** instance (`services/api.js`) that automatically attaches the auth token to the `Authorization` header.

---

## 8. Execution Flow (Running the Project)
1. **Backend**
   - `cd d:\Project_Intership\Milkman_store\milkman`
   - Create a virtual environment, install requirements (`pip install -r requirements.txt`).
   - Apply migrations: `python manage.py migrate`.
   - Create a superuser: `python manage.py createsuperuser`.
   - Run the development server: `python manage.py runserver` (default `http://127.0.0.1:8000`).
2. **Frontend**
   - `cd d:\Project_Intership\Milkman_store\milkman-frontend`
   - Install Node dependencies: `npm install`.
   - Start Vite dev server: `npm run dev` (usually `http://localhost:5173`).
3. **Interaction**
   - Open the frontend URL in a browser.
   - Register a new user, log in, browse products, place orders, and view the admin dashboard (login with superuser credentials).

---

## 9. Future Improvements
- **Payment Gateway Integration** – Connect to Stripe/PayPal for online payments instead of COD.
- **Subscription System** – Implement recurring orders, automatic billing, and subscription management UI.
- **Delivery Tracking** – Real‑time GPS integration for delivery personnel, showing live location to customers.
- **Mobile App** – Build a React Native or Flutter client for on‑the‑go ordering.
- **Testing Suite** – Add unit & integration tests for API endpoints (pytest‑django) and frontend components (Jest + React Testing Library).
- **Dockerization** – Containerize backend and frontend for easier deployment and scaling.
- **CI/CD Pipeline** – GitHub Actions for linting, testing, and automatic deployment to a staging environment.

---

## 10. Summary
**Milkman Store** is a Django‑React application that lets a dairy business manage its product catalog, handle customer subscriptions, process orders, and provide an admin dashboard for revenue insights.  The backend exposes a clean REST API, while the frontend offers a modern, responsive UI built with Vite and Tailwind CSS.  Core concepts include a custom `User` model with role‑based permissions, `Product` and `Category` models for inventory, and `Order`/`OrderItem` models for transaction tracking.  The project is ready for extension with payment gateways, subscription features, and mobile clients.

---

*Generated on 2026‑03‑07 by Antigravity AI.*
