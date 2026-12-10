# 🚚 RouteForge
### Intelligent Vehicle Route & Fuel Cost Optimizer

<p align="center">
  <strong>Smarter Routes. Lower Fuel Costs. More Efficient Deliveries.</strong>
</p>

<p align="center">
  An intelligent multi-stop vehicle route optimization platform that combines geographical distance calculations, heuristic algorithms, and fuel cost estimation to make delivery planning more efficient.
</p>

<p align="center">
  <a href="https://routeforgeeee.netlify.app/"><strong>🌐 Live Application</strong></a>
  &nbsp; • &nbsp;
  <a href="https://routeforge-backend2-0.onrender.com"><strong>⚙️ Backend API</strong></a>
  &nbsp; • &nbsp;
  <a href="https://github.com/Aditya-bytehub/vehicle-route-fuel-optimizer"><strong>📂 GitHub Repository</strong></a>
</p>

---

## 🌟 Overview

RouteForge is a vehicle route optimization platform designed to solve an important logistics problem: **finding a more efficient sequence for visiting multiple delivery destinations.**

Traditional navigation systems primarily focus on finding directions between locations. RouteForge takes this a step further by optimizing the order in which multiple delivery stops should be visited.

The platform combines geographical distance calculations, algorithmic optimization, and vehicle-specific fuel cost estimation to help reduce unnecessary travel and improve delivery planning.

Whether planning a small delivery route or managing multiple destinations, RouteForge provides an intelligent approach to route analysis and optimization.

---

## 🌐 Live Deployment

| Component | Technology / Platform |
|---|---|
| Frontend | Netlify |
| Backend | Node.js + Express.js on Render |
| Database | MongoDB Atlas |
| API Architecture | REST API |
| Authentication | JWT |
| Source Control | Git & GitHub |

**Live Links**

- 🌐 [RouteForge Application](https://routeforgeeee.netlify.app/)
- ⚙️ [Backend Server](https://routeforge-backend2-0.onrender.com)
- 🔌 [REST API Base URL](https://routeforge-backend2-0.onrender.com/api)
- 📂 [GitHub Repository](https://github.com/Aditya-bytehub/vehicle-route-fuel-optimizer)

---

## 📸 Application Preview

<p align="center">
  <strong>01 — RouteForge Application</strong>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/b84cd9f3-75d1-4708-a34a-2914f7b7d109" width="100%" alt="RouteForge Application Screenshot"/>
</p>

<p align="center">
  <strong>02 — RouteForge Interface</strong>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/959650a4-426e-44c0-9eb0-fcc43c10c8fa" width="100%" alt="RouteForge Interface Screenshot"/>
</p>

---

## 🎯 Problem Statement

Multi-stop delivery planning is a challenging optimization problem in transportation and logistics.

Visiting every destination does not necessarily mean that the selected route is efficient.

An inefficient visiting sequence can lead to:

- Unnecessary travelling distance.
- Increased fuel consumption.
- Higher transportation expenses.
- Poor delivery planning.
- Inefficient utilization of vehicles.

RouteForge addresses these challenges by applying algorithmic optimization techniques to improve multi-stop delivery route planning.

## 💡 Our Solution

RouteForge uses a combination of geographical calculations and optimization algorithms to generate and improve delivery routes.

The platform:

1. Accepts delivery locations and geographical coordinates.
2. Calculates distances between locations.
3. Generates an initial route using the Nearest Neighbor algorithm.
4. Improves the generated route using 2-Opt optimization.
5. Estimates fuel consumption and transportation costs.
6. Presents route information to help users compare results.

**The objective is simple: Find a better sequence of delivery stops while minimizing estimated travel distance and fuel expenses.**

---

## ✨ Key Features

### 🗺️ Multi-Stop Route Planning
- Plan routes involving multiple delivery destinations.
- Organize delivery stops into a structured route.
- Calculate geographical distances between locations.

### 🧠 Intelligent Route Optimization
- Nearest Neighbor algorithm for initial route generation.
- 2-Opt optimization for improving route sequences.
- Comparison between initial and optimized routes.
- Distance-focused route improvement.

### ⛽ Fuel Consumption & Cost Estimation
- Estimate fuel consumption using vehicle mileage.
- Calculate estimated fuel expenses.
- Compare fuel costs for different route sequences.
- Support vehicle-specific route cost analysis.

### 📊 Route Analytics
- View route distance information.
- Analyze original and optimized route sequences.
- Understand estimated distance and cost savings.
- Review optimization results.

### 🔐 Authentication & Data Management
- User registration and login.
- JWT-based authentication.
- REST API integration.
- Persistent database support using MongoDB Atlas.

---

## 🧠 Algorithms & Technical Approach

RouteForge combines geographical mathematics with heuristic optimization techniques.

### 1. Haversine Formula — Geographical Distance

The Haversine formula calculates the great-circle distance between two geographical points using latitude and longitude.

**Formula:**

\[
a = \sin^2\left(\frac{\Delta\phi}{2}\right)
+\cos(\phi_1)\cos(\phi_2)
\sin^2\left(\frac{\Delta\lambda}{2}\right)
\]

\[
d = 2R\arctan2(\sqrt a,\sqrt{1-a})
\]

Where:

- \(R\) = Earth's radius.
- \(\phi\) = Latitude in radians.
- \(\lambda\) = Longitude in radians.
- \(d\) = Calculated geographical distance.

This provides a mathematical foundation for calculating distances between delivery locations.

### 2. Nearest Neighbor — Initial Route Construction

Nearest Neighbor is a greedy algorithm that constructs an initial route by repeatedly selecting the closest unvisited delivery location.

**Algorithm Workflow:**

1. Start from the selected depot.
2. Calculate distances to all unvisited locations.
3. Select the nearest location.
4. Mark that location as visited.
5. Repeat until all destinations have been visited.

This generates an initial route that can subsequently be improved.

### 3. 2-Opt — Route Optimization

The 2-Opt algorithm improves an existing route by removing inefficient connections and reversing selected route segments.

It evaluates alternative edge combinations and retains changes that reduce the total route distance.

**Benefits:**
- Reduces unnecessary route crossings.
- Improves the initial Nearest Neighbor solution.
- Produces a more efficient visiting sequence.

### 4. Fuel Consumption & Cost Estimation

RouteForge estimates fuel consumption using the vehicle's mileage and total route distance.

**Fuel Consumption:**

\[
\text{Fuel Used} =
\frac{\text{Distance}}{\text{Vehicle Mileage}}
\]

**Fuel Cost:**

\[
\text{Fuel Cost} =
\text{Fuel Used}\times\text{Fuel Price}
\]

These calculations help estimate transportation expenses and compare the potential cost benefits of route optimization.

---

## 🏗️ System Architecture

RouteForge follows a frontend-backend architecture with a persistent database layer.

```text
                    USER
                      |
                      v
             RouteForge Frontend
                  (Netlify)
                      |
                      | HTTP / REST API
                      |
                      v
              Node.js + Express
                   (Render)
                      |
             +--------+--------+
             |                 |
             v                 v
       Authentication    Route & Vehicle
          Services          Services
             |                 |
             +--------+--------+
                      |
                      v
                 MongoDB Atlas
```

### Application Workflow

```text
User enters delivery locations
             |
             v
Geographical distance calculation
             |
             v
Initial route generation
       (Nearest Neighbor)
             |
             v
Route improvement
          (2-Opt)
             |
             v
Fuel and cost estimation
             |
             v
Original vs Optimized comparison
             |
             v
         Final Results
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Frontend Tooling | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JSON Web Tokens (JWT) |
| API Communication | REST APIs |
| Optimization | Nearest Neighbor, 2-Opt |
| Geographical Calculations | Haversine Formula |
| Deployment | Netlify, Render |
| Version Control | Git, GitHub |

---

## 📂 Project Structure

The project is organized into separate frontend and backend modules.

```text
vehicle-route-fuel-optimizer/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── backend/
│   └── src/
│       ├── config/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── server.js
│
├── css/
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Running the Project Locally

### Prerequisites

- Node.js and npm.
- MongoDB Atlas account or a configured MongoDB connection.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/Aditya-bytehub/vehicle-route-fuel-optimizer.git

cd vehicle-route-fuel-optimizer
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file using the environment variable names expected by the backend configuration.

Configure:

- MongoDB connection string.
- JWT secret.
- Server port.
- Allowed frontend origin.

Start the backend:

```bash
npm start
```

### 3. Configure the Frontend

Open a new terminal and navigate to the frontend directory containing its `package.json`.

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

### 4. Access the Application

Open the local URL provided by Vite, typically:

```text
http://localhost:5173
```

**Security Note:** Never commit `.env` files, database credentials, JWT secrets, or other private configuration values to GitHub.

---

## 📈 Project Impact & Learning Outcomes

RouteForge demonstrates the practical implementation of computer science concepts in a real-world logistics application.

Key learning outcomes include:

- Applying greedy algorithms to route construction.
- Implementing local search optimization using 2-Opt.
- Understanding geographical calculations using latitude and longitude.
- Estimating vehicle fuel consumption and transportation costs.
- Developing REST APIs using Node.js and Express.
- Implementing JWT-based authentication.
- Integrating MongoDB for persistent data management.
- Building and deploying a full-stack web application.

The project bridges theoretical algorithmic concepts with practical transportation and logistics challenges.

---

## 🚀 Future Enhancements

Potential improvements to RouteForge include:

- Real road-network distance optimization.
- Live traffic-aware route planning.
- Delivery time-window constraints.
- Multi-vehicle fleet optimization.
- Machine learning-based delivery time prediction.
- Advanced logistics analytics and reporting.
- Real-time route tracking.

---

## 👨‍💻 Developer

**Aditya**  
B.E. — Artificial Intelligence and Machine Learning  
Chitkara University

**Project:** RouteForge — Intelligent Vehicle Route & Fuel Cost Optimizer

<p align="center">
  <a href="https://github.com/Aditya-bytehub/vehicle-route-fuel-optimizer">GitHub Repository</a>
  &nbsp; • &nbsp;
  <a href="https://routeforgeeee.netlify.app/">Live Application</a>
</p>

---

<p align="center">
  <strong>🚚 RouteForge</strong>
  <br/>
  Smarter Routes. Better Efficiency. Optimized Deliveries.
</p>