Production Order Tracking System

Full Stack Developer – Candidate Assessment Task
(Backend + Frontend + Optional Mobile)

📌 Overview

This project is a simplified Production Order Tracking System designed to demonstrate full-stack development skills including API design, UI implementation, and manufacturing-workflow understanding.

The system allows users to:

Create new production orders

View all orders

Update the status of an order

View individual order details

Use a Bootstrap-styled React dashboard

(Optional) Connect to a mobile app

🏗️ Tech Stack
Backend

Node.js

Express.js

MongoDB + Mongoose

REST API Architecture

Nodemon (dev server)

Frontend

React

Vite

Axios

Bootstrap 5

📁 Project Structure
/backend
  ├── server.js
  ├── .env
  ├── /config/db.js
  ├── /models/Order.js
  ├── /routes/orderRoutes.js
  ├── /controllers/orderController.js
  └── /seed.js (optional dummy data)

 /frontend
  ├── index.html
  ├── vite.config.js
  └── /src
       ├── main.jsx
       ├── App.jsx
       └── /components
           ├── OrderList.jsx
           └── CreateOrderForm.jsx

🚀 How to Run the Project
Step 1 — Backend Setup
cd backend
npm install


Create .env:

MONGO_URI=mongodb://localhost:27017/productionDB
PORT=5000


Run backend:

npm run dev


Server runs at:

👉 http://localhost:5000/orders

Step 2 — Dummy Data (Optional)

Insert in MongoDB Compass:

[
  { "orderId": "PO1001", "productName": "Gear Box", "quantity": 50, "status": "Pending" },
  { "orderId": "PO1002", "productName": "Engine Mount", "quantity": 120, "status": "Processing" },
  { "orderId": "PO1003", "productName": "Clutch Plate", "quantity": 75, "status": "Completed" }
]

Step 3 — Frontend Setup
cd frontend
npm install
npm run dev


Frontend opens at:

👉 http://localhost:5173

🔧 Backend API Endpoints
Create Order

POST /orders

Get All Orders

GET /orders

Get Single Order

GET /orders/:orderId

Update Status

PUT /orders/:orderId/status

🎨 Frontend Features (React + Bootstrap)

Responsive dashboard layout

Bootstrap card design

Table with badge-styled statuses

Order creation form

Dynamic dropdown to update status

Auto-refresh after updates

📱 Optional Mobile (Not Included but Supported)

You can build in React Native:

Fetch orders

Update status

Sync with backend API

🧠 Thought Process Summary

REST architecture for scalability

Clear separation of concerns: model → controller → routes

Lightweight frontend built with reusable components

Bootstrap for clean, professional UI

Database seeded with sample orders

📦 Improvements (Future Enhancements)

Authentication & user roles

Pagination, search, filters

Real-time updates (Socket.io)

Order history & audit trail

QR code scanning for factories

Deployment using Docker + CI/CD

🏁 Conclusion

This full-stack prototype demonstrates the core functionalities required for a live production order tracking system. It is modular, scalable, and easy to extend into a complete manufacturing-grade platform.
