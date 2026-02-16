# Secure MERN CRUD Application (2026)

This is a robust, market-compliant MERN stack application featuring advanced security measures, retry logic, and a clean React frontend.

## 🚀 Quick Start (Local Windows)

### Prerequisites
- **Node.js** (LTS version, e.g., v20+)
- **MongoDB** (Local installed or Atlas URI)
- **Git** (Optional)

### 1. Backend Setup
Open a terminal in the root folder:

```powershell
cd backend
npm install
```

**Configuration**:
The `backend/.env` file is already pre-configured for local development.
- Ensure MongoDB is running locally on port 27017 OR update `MONGO_URI` in `.env`.

**Start Server**:
```powershell
npm run dev
```
*Server runs on http://localhost:5000*

### 2. Frontend Setup
Open a **new** terminal window in the root folder:

```powershell
cd frontend
npm install
npm run dev
```
*Frontend runs on http://localhost:5173*

### 3. Usage
- Go to `http://localhost:5173`.
- The dashboard allows you to View, Add, Edit, and Delete items.
- Notifications will appear for success/error states.

---

## ☁️ Free Cloud Deployment Guide

We will use **Render** for the Backend and **Vercel** for the Frontend. Both have generous free tiers.

### Step 1: Database (MongoDB Atlas)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free Shared Cluster.
2. Allow access from anywhere (`0.0.0.0/0`) in Network Access.
3. Create a database user and get the **Variables Connection String** (e.g., `mongodb+srv://<user>:<password>@cluster...`).

### Step 2: Backend (Render)
1. Push your code to a GitHub repository.
2. Go to [Render](https://render.com/) -> **New Web Service**.
3. Connect your repo.
4. **Root Directory**: `backend`
5. **Build Command**: `npm install`
6. **Start Command**: `node server.js`
7. **Environment Variables**:
   - `MONGO_URI`: Your Atlas connection string.
   - `NODE_ENV`: `production`
   - `CLIENT_URL`: `https://your-frontend.vercel.app` (You will update this after deploying frontend, or set to `*` for now).
8. Click **Create Web Service**. Copy your backend URL (e.g., `https://my-api.onrender.com`).

### Step 3: Frontend (Vercel)
1. Go to [Vercel](https://vercel.com/) -> **Add New** -> **Project**.
2. Import the same GitHub repo.
3. **Framework Preset**: Vite
4. **Root Directory**: `frontend` (Edit this setting!).
5. **Environment Variables**:
   - `VITE_API_URL`: Your Render Backend URL + `/api/v1` (e.g., `https://my-api.onrender.com/api/v1`).
6. Click **Deploy**.

### Step 4: Finalize
- Go back to Render Dashboard -> Environment Variables.
- Update `CLIENT_URL` to your new Vercel Frontend URL to secure CORS.

## 🛡️ Security Features
- **Helmet**: Secures HTTP headers.
- **Rate Limit**: Protects against DDoS (100 req/10min).
- **HPP**: Prevents HTTP Parameter Pollution.
- **XSS-Clean**: Sanitizes user input.
- **Mongo-Sanitize**: Prevents NoSQL Injection.
- **CORS**: Restricted origin support.

## 🛠️ Project Structure
```
/backend
  /config         # DB Connection
  /controllers    # Logic
  /middleware     # Error Handling
  /models         # Mongoose Schemas
  /routes         # API Routes
  server.js       # App Entry

/frontend
  /src
    /components   # UI Components
    /services     # API Client
    App.jsx       # Main Layout
```
