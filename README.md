# ⚡ EV Bunk Connect - Smart EV Charging Network

A full-stack web application designed to bridge the gap between Electric Vehicle (EV) owners and charging station providers. **EV Bunk Connect** allows administrators to register and manage charging stations, while empowering users to find nearby stations on an interactive map, view real-time slot availability, and book charging sessions seamlessly.

![EV Bunk Connect](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-Green?style=for-the-badge&logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Key Features

### 🚗 For EV Owners (Users)
* **Smart Onboarding:** Dynamic landing page routing based on user session history.
* **Interactive Map Search:** Locate nearby charging stations using an integrated Leaflet map.
* **Real-Time Booking:** View total vs. available slots and secure a charging point instantly.
* **Personal Dashboard:** Track active and past charging reservations in the "My Bookings" portal.
* **Secure Authentication:** Dedicated user registration and login flows.

### 🏢 For Station Providers (Admins)
* **Dedicated Admin Portal:** Secure access separate from regular users.
* **Station Management (CRUD):** Add new charging locations with precise latitude/longitude, update details, or remove stations.
* **Global Booking Tracker:** Monitor all user reservations across all stations in real-time.
* **Capacity Control:** Define the total number of charging slots per station.

## 🛠️ Tech Stack

* **Frontend:** Next.js (App Router, Turbopack), React.js
* **Backend:** Next.js Route Handlers (API)
* **Database:** MongoDB Atlas & Mongoose
* **Styling:** Tailwind CSS
* **Animations:** Framer Motion
* **Mapping:** React-Leaflet & OpenStreetMap
* **Icons:** Lucide React

## 🗄️ Database Architecture

The application utilizes a Role-Based Access Control (RBAC) architecture with four distinct MongoDB collections to ensure data security and separation of concerns:

1. `users` - Stores EV owner credentials and profiles.
2. `admins` - Stores station manager credentials.
3. `bunks` - Stores charging station details (Name, Address, Lat/Lng, Capacity).
4. `bookings` - Acts as the relational bridge, recording which `User` booked which `Bunk` and specific slot number, along with timestamps.

## 🚀 Getting Started

### Prerequisites
* Node.js (v18 or higher)
* A MongoDB Atlas Account (Free cluster)

### Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/abhishekmishra173/ev-bunk-connect.git](https://github.com/abhishekmishra173/ev-bunk-connect.git)
   cd ev-bunk-connect
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env.local` file in the root directory and add your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/test?retryWrites=true&w=majority
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open the App**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```text
src/
 ├── app/
 │   ├── api/                 # Next.js Backend API Routes
 │   │   ├── auth/            # Admin & User Login/Register APIs
 │   │   ├── bookings/        # Booking creation and retrieval
 │   │   └── bunks/           # Station CRUD operations
 │   ├── admin/               # Admin Frontend Portal
 │   ├── user/                # User Frontend Portal
 │   └── page.js              # Smart Landing Page
 ├── components/              # Reusable UI Components (e.g., BunkMap)
 ├── lib/                     # Utilities (MongoDB Connection Singleton)
 └── models/                  # Mongoose DB Schemas (Admin, User, Bunk, Booking)
```

## 🔮 Future Enhancements
* **Payment Gateway Integration:** Allow users to pay for charging time upfront.
* **Live Status Tracking:** WebSockets to show when a car is actively charging vs. just booked.
* **User Reviews:** Allow EV owners to rate the facilities at specific bunks.

## 🎓 Acknowledgments
Developed as a capstone project submission for **Unified Mentor**.