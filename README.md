# HouseHunt - Full-Stack Indian Metro House Rent Management System

**HouseHunt** is a modern, production-ready, full-stack house rental management web application inspired by Housing.com. It empowers renters to explore verified rental listings across Indian Metropolitan cities, enables property hosts/owners to list and manage properties, and provides administrators with platform moderation, user role controls, and analytics.

---

## 🚀 How to Run Locally

### 1. Start Backend Server
```bash
cd backend
npm install
npm run seed
npm run dev
```

### 2. Start Frontend App
```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 Production Deployment Guide (Host on Cloud with Live Browser URL)

To deploy **HouseHunt** live on the web with a public URL (e.g. `https://househunt.vercel.app`), follow these step-by-step instructions.

### Step 1: Create a Free MongoDB Atlas Database
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account.
2. Create a new Cluster and click **Database Access** to create a DB user and password.
3. Click **Network Access** and add IP `0.0.0.0/0` (Allow Access from Anywhere).
4. Copy your Connection String URI:
   `mongodb+srv://<username>:<password>@cluster0.mongodb.net/househunt?retryWrites=true&w=majority`

---

### Step 2: Deploy Backend to Render / Railway
1. Push your project to **GitHub**.
2. Go to [Render.com](https://render.com) and click **New Web Service**.
3. Connect your GitHub repository and set the root directory to `backend`.
4. Configure settings:
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Add Environment Variables under **Environment**:
   - `MONGODB_URI`: *Your MongoDB Atlas Connection String*
   - `JWT_SECRET`: *Your super secret production key*
   - `NODE_ENV`: `production`
6. Click **Deploy Web Service**.
7. Copy your Live Backend URL (e.g., `https://househunt-api.onrender.com`).

---

### Step 3: Deploy Frontend to Vercel / Netlify
1. Go to [Vercel.com](https://vercel.com) and click **Add New Project**.
2. Select your GitHub repository and set **Root Directory** to `frontend`.
3. Set **Build Settings**:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add Environment Variable:
   - Name: `VITE_API_URL`
   - Value: `https://househunt-api.onrender.com/api` *(Your live backend URL + `/api`)*
5. Click **Deploy**.
6. Your production frontend URL will be live at `https://househunt.vercel.app`!

---

### 🔄 Summary of Environment Variable Changes for Production

| File / Service | Variable Name | Local Development Value | Production Live Value |
| :--- | :--- | :--- | :--- |
| **Frontend (`frontend/.env`)** | `VITE_API_URL` | `http://localhost:5000/api` | `https://your-backend-service.onrender.com/api` |
| **Backend (`backend/.env`)** | `MONGODB_URI` | `mongodb://127.0.0.1:27017/househunt` | `mongodb+srv://user:pass@cluster.mongodb.net/househunt` |
| **Backend (`backend/.env`)** | `JWT_SECRET` | `househunt_secret_key` | `prod_secure_secret_key_2026` |
| **Backend (`backend/.env`)** | `NODE_ENV` | `development` | `production` |

---

## 🌟 Key Features

### 🔐 Authentication & Role-Based Access Control
- JWT-based authentication with encrypted passwords via `bcryptjs`.
- User registration & login saved directly to MongoDB database.
- Role-Based Access Control (RBAC) supporting three distinct roles:
  1. **User (Renter)**: Browse, search, filter, view details, book properties, and view reservation history.
  2. **Owner (Host)**: Create, edit, and delete property listings; view listing statuses; manage incoming reservations.
  3. **Admin**: Approve or reject property listings, manage user roles, delete users, view all bookings, and monitor revenue analytics.
- Protected routes enforced on both Express backend and React frontend.

### 🏢 Property Listing Module (Indian Metros)
- Pre-populated with **12 realistic mid-range & high-range Indian properties** across Mumbai, Bengaluru, Delhi NCR, Hyderabad, Pune, Chennai, Kolkata, and Ahmedabad.
- Property fields: `title`, `description`, `price (in ₹ INR)`, `location (city, address)`, `propertyType` (Apartment, House, Villa, Studio, Condo), `bedrooms (BHK)`, `bathrooms`, `area (sqft)`, `amenities`, `images`, `status` (`pending`, `approved`, `rejected`), `owner`.
- Advanced multi-parametric filtering: Keyword search, City, Property Type, Min/Max Price Range in ₹ INR, BHK Configuration, Amenities filter chips, and Sorting (Price Low-to-High, High-to-Low, Newest).
- Approval Workflow: Only **approved** properties are publicly visible to normal renters.

### 📅 Booking & Collision Prevention Engine
- Interactive booking date selector with automatic prorated total price calculation in Indian Rupees (₹).
- Double-booking prevention algorithm: Automatically checks and blocks overlapping date reservations (`startDate <= requestEnd AND endDate >= requestStart`) for confirmed bookings.
- Cancellation functionality for renters, property owners, and administrators.

### 📊 Dashboards
- **Renter Dashboard**: Reservation history table, date ranges, pricing in ₹ INR, status badges, and booking cancellation.
- **Owner Dashboard**: Portfolio statistics, listing status overview, incoming reservation requests, and property creation form.
- **Admin Dashboard**: System analytics (Total Users, Approved/Pending Properties, Total Revenue in ₹ INR), Pending Approvals tab, User Role Management & Account Deletion, All Properties, All Bookings.

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose ORM
- **Frontend**: React.js (Vite), React Router v6, Axios, Bootstrap 5, Bootstrap Icons
- **Auth & Security**: JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `express-validator`, CORS, dotenv

---

## 📂 Project Structure

```
IS/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── bookingController.js
│   │   └── propertyController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Booking.js
│   │   ├── Property.js
│   │   └── User.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── propertyRoutes.js
│   ├── utils/
│   │   └── seed.js
│   ├── .env.example
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AlertMessage.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PropertyCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── AddEditProperty.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── OwnerDashboard.jsx
│   │   │   ├── PropertyDetails.jsx
│   │   │   ├── PropertyListings.jsx
│   │   │   ├── Register.jsx
│   │   │   └── UserDashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .env
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 🔑 Default Credentials (After Seeding)

You can use these credentials to test all roles immediately, or use the **Quick Autofill** buttons on the Login page!

| Role | Email | Password | Account Name |
| :--- | :--- | :--- | :--- |
| **Admin (1 Account)** | `admin@househunt.com` | `adminpassword123` | Rajesh Kumar (Super Admin) |
| **Single Owner (1 Account)** | `owner@househunt.com` | `ownerpassword123` | Priya Sharma (Property Owner) |
| **Rental Member 1** | `user@househunt.com` | `userpassword123` | Rohan Mehta (Rental Member) |
| **Rental Member 2** | `sneha@househunt.com` | `snehapassword123` | Sneha Patel (Rental Member) |
| **Rental Member 3** | `rahul@househunt.com` | `rahulpassword123` | Rahul Verma (Rental Member) |
| **Rental Member 4** | `kavita@househunt.com` | `kavitapassword123` | Kavita Reddy (Rental Member) |

---

## 📄 License
This project is open-source under the MIT License.
