# AeroTrade (Zerodha Clone)

A full-stack Zerodha clone web application built with React, Node.js, Express, and MongoDB. The project features a unified single-port architecture serving both the landing page frontend and the trading dashboard application with robust authentication and user-specific portfolios.

---
## 🌐 Live Application

After deployment, the application is available at:

**https://aerotrade1.onrender.com/**

Open the URL in your browser to access the AeroTrade landing page. After successful authentication, users are redirected to the integrated trading dashboard.

---

## 🚀 Key Features

* **Multi-App Single Service**: Hosted on a single URL. Express serves the main landing page React app at `/` and the trading dashboard React app at `/dashboard`.
* **User Authentication**: Secure signup and login flow utilizing JWT (JSON Web Tokens) stored in HTTP cookies.
* **Personalized Portfolios**: Orders, Holdings, and Positions are automatically scoped to each unique user.
* **Lazy Portfolio Seeding**: Automatically seeds a set of dummy stocks for newly registered users to provide an interactive dashboard experience immediately upon signup.
* **Responsive Dashboard UI**: Real-time mock trading actions (Buy/Sell windows), holdings distribution graphs, and order histories.

---

## 📁 Project Architecture

```text
Zerodha-Clone
├── backend/                # Express API Server and Routing
│   ├── Controllers/        # Request controllers (e.g., AuthController)
│   ├── Middlewares/        # Authentication protection middleware
│   ├── Models/             # Mongoose database models
│   ├── schemas/            # Database structure schemas (Holdings, Orders, Positions, User)
│   └── index.js            # Express server configuration
│
├── frontend/               # React Main Marketing Landing Application (Served at /)
│   ├── src/
│   │   ├── landing_page/   # Landing page pages (Products, Pricing, About, Signup/Login)
│   │   └── index.js        # Entrypoint (React Router)
│   └── package.json
│
├── dashboard/              # React Trading Dashboard Application (Served at /dashboard)
│   ├── src/
│   │   ├── components/     # UI widgets, Menu, Holdings, Positions, and Order forms
│   │   ├── data/           # Default seed dataset
│   │   └── index.js        # Entrypoint (configured with "/dashboard" basename)
│   └── package.json
│
├── package.json            # Root configuration for workspace-like deployment automation
└── README.md
```

---

## 🛠️ Local Development Setup

To run all apps simultaneously in development mode (using local ports):

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or a running local MongoDB instance

### Step 1: Install Dependencies
From the root directory, run:
```bash
npm install
```
This triggers a recursive `postinstall` script installing packages inside `backend`, `frontend`, and `dashboard`.

### Step 2: Configure Environment Variables
Create a `.env` file in the `backend/` directory:
```env
MONGO_URL=your_mongodb_connection_string
TOKEN_KEY=your_jwt_signing_secret_key
PORT=3002
```

### Step 3: Run the Development Server
From the root directory, start all three services simultaneously (runs backend on `3002`, frontend on `3000`, and dashboard on `3001` with Hot Module Replacement):
```bash
npm run dev
```

---

## 📦 Single Service Production Build & Start

To build and compile both React applications and run the unified Express backend locally on a single port:

```bash
# 1. Run production builds for React frontend and dashboard apps
npm run build

# 2. Run the Express backend server (serves all static files and APIs on port 3002)
npm start
```
Go to `http://localhost:3002` in your web browser.

---

## ☁️ Render Deployment Configuration

This repository is ready to deploy as a single **Web Service** on Render.

1. **Connect Repo**: Create a new Web Service and link your GitHub repository.
2. **Build Settings**:
   * **Build Command**: `npm run build`
   * **Start Command**: `npm start`
3. **Environment Variables**:
   Under the **Environment** tab, configure:
   * `MONGO_URL` = `mongodb+srv://...` (Your MongoDB cluster connection URL)
   * `TOKEN_KEY` = `your_secret_key` (Secret string for token cookie signing)
   * `NODE_ENV` = `production`
