# 🚚 RouteForge
### Intelligent Vehicle Route & Fuel Cost Optimizer

**Optimizing delivery routes. Reducing travel distance. Making transportation more efficient.**

RouteForge is an intelligent vehicle route optimization platform designed to improve multi-stop delivery planning using algorithmic optimization, geographical distance calculations and fuel cost estimation.

Instead of simply finding directions between two locations, RouteForge focuses on determining a more efficient order in which multiple delivery stops should be visited.

<p align="center">
  <a href="https://routeforgeeee.netlify.app/"><strong>🌐 Live Application</strong></a> &nbsp; • &nbsp;
  <a href="https://routeforge-backend2-0.onrender.com"><strong>⚙️ Backend</strong></a> &nbsp; • &nbsp;
  <a href="https://github.com/Aditya-bytehub/vehicle-route-fuel-optimizer"><strong>📂 Source Code</strong></a>
</p>

---

## 🌐 Live Deployment

| Component | Deployment |
|---|---|
| **Live Frontend** | [RouteForge Application](https://routeforgeeee.netlify.app/) |
| **Backend Server** | [Render Backend](https://routeforge-backend2-0.onrender.com) |
| **REST API Base** | [Backend API](https://routeforge-backend2-0.onrender.com/api) |
| **Source Code** | [GitHub Repository](https://github.com/Aditya-bytehub/vehicle-route-fuel-optimizer) |

**Deployment architecture:** Frontend hosted on Netlify, backend hosted on Render and database hosted on MongoDB Atlas.

---

## 📸 Application Preview

Add actual screenshots from your running application in the `screenshots/` directory.

| Landing Page | Route Planning |
|---|---|
| ![Homepage](screenshots/homepage.png) | ![Route Planner](screenshots/route-planner.png) |

| Optimization Results | Dashboard |
|---|---|
| ![Optimization Results](screenshots/optimization-results.png) | ![Dashboard](screenshots/dashboard.png) |

---

## 🎯 The Problem

Planning multiple delivery stops efficiently is a common challenge in transportation and logistics.

A route that visits every destination does not necessarily represent the shortest or most cost-efficient route.

Poor stop ordering can result in:

- Unnecessary travelling distance.
- Increased fuel consumption.
- Higher transportation expenses.
- Inefficient delivery planning.

RouteForge addresses this problem by applying route optimization techniques to multi-stop delivery scenarios.

## 💡 Our Solution

RouteForge calculates geographical distances between delivery locations, generates an initial visiting sequence and attempts to improve that sequence using optimization algorithms.

The platform also estimates fuel consumption and transportation costs, helping users understand the potential benefits of an optimized route.

**The central idea: Finding a better sequence of delivery stops, not just finding directions to a destination.**

---

## ✨ Key Features

### 🗺️ Multi-Stop Route Planning
- Plan routes involving multiple delivery destinations.
- Organize delivery stops into a route.
- Calculate distances between geographical locations.

### 🧠 Intelligent Route Optimization
- Generate an initial route using the Nearest Neighbor algorithm.
- Refine the route using the 2-Opt optimization technique.
- Compare the original and optimized route sequences.

### ⛽ Fuel & Cost Estimation
- Estimate fuel consumption using vehicle mileage.
- Calculate estimated transportation expenses.
- Compare original and optimized travel costs.

### 📊 Route Analysis
- View route distance information.
- Understand the difference between initial and optimized routes.
- Evaluate potential distance and cost savings.

### 🔐 Application & Backend
- User authentication and account management.
- REST API-based communication.
- Persistent database support through MongoDB Atlas.

---

## 🧠 Algorithms & Technical Approach

RouteForge combines geographical calculations and optimization techniques to improve route planning.

### 1. Haversine Formula — Geographical Distance

The Haversine formula calculates the great-circle distance between two geographical points using their latitude and longitude.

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

### 2. Nearest Neighbor — Initial Route Construction

The Nearest Neighbor algorithm constructs an initial route by repeatedly selecting the closest unvisited delivery location.

**Approach:**
1. Start from the selected depot.
2. Calculate distances to unvisited locations.
3. Select the nearest location.
4. Mark it as visited.
5. Repeat until all locations have been visited.

This provides a simple initial solution to the multi-stop route planning problem.

### 3. 2-Opt — Route Improvement

The 2-Opt algorithm attempts to improve the initial route by removing inefficient connections and reversing route segments.

It evaluates possible swaps and retains changes that reduce the overall route distance.

This helps improve the initial route generated by Nearest Neighbor.

### 4. Fuel Consumption & Cost Estimation

Estimated fuel consumption:

\[
\text{Fuel Used} =
\frac{\text{Distance}}{\text{Vehicle Mileage}}
\]

Estimated fuel cost:

\[
\text{Fuel Cost} =
\text{Fuel Used}\times\text{Fuel Price}
\]

The platform uses these calculations to compare estimated fuel expenses for different route sequences.

---

## 🏗️ System Architecture

```text
                 USER
                   |
                   v
          RouteForge Frontend
              (Netlify)
                   |
                   | HTTP / REST API
                   v
           Node.js + Express
              (Render)
                   |
          +--------+--------+
          |                 |
          v                 v
     Authentication    Route & Vehicle
       Services           Services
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
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT |
| API Communication | REST APIs |
| Deployment | Netlify, Render |
| Version Control | Git, GitHub |

---

## 📂 Project Structure

```text
vehicle-route-fuel-optimizer/
│
├── CE1/
│
├── CE2/
│   └── frontend/
│       ├── index.html
│       ├── dashboard.html
│       ├── css/
│       ├── js/
│       └── ...
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── package.json
│   └── ...
│
├── screenshots/
│
└── README.md
```

*The directory layout above represents the intended organization; adjust it if your actual repository differs.*

---

## ⚙️ Running the Project Locally

### Prerequisites
- Node.js and npm.
- MongoDB Atlas account or configured MongoDB connection.
- Git.

### Step 1 — Clone the repository

```bash
git clone https://github.com/Aditya-bytehub/vehicle-route-fuel-optimizer.git

cd vehicle-route-fuel-optimizer
```

### Step 2 — Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file using the environment variable names expected by your backend configuration.

Configure your MongoDB connection string, JWT secret, port and allowed frontend origin.

Start the server:

```bash
npm start
```

### Step 3 — Open the Frontend

Open the CE2 frontend directory and run `index.html` using VS Code Live Server or another local static web server.

### Step 4 — Access the Application

Open the local frontend URL in your browser and test the available features.

**Security:** Never commit `.env` files, MongoDB credentials or JWT secrets to GitHub.

---

## 📈 Project Impact & Learning Outcomes

Through RouteForge, the project demonstrates the practical application of:

- Greedy algorithms for initial route construction.
- Local search optimization using 2-Opt.
- Geographical calculations using latitude and longitude.
- Fuel consumption and cost estimation.
- Backend development and REST API integration.
- Database connectivity and application deployment.

The project also demonstrates how algorithmic thinking can be applied to a practical logistics problem.

## 🚀 Future Enhancements

- Real road-network distance optimization.
- Live traffic-aware route planning.
- Delivery time-window constraints.
- Multiple vehicle fleet optimization.
- Machine learning-based delivery time prediction.
- Advanced logistics analytics and reporting.

---

## 👨‍💻 Developer

**Aditya**  
B.E. — Artificial Intelligence and Machine Learning  
Chitkara University

**Project:** RouteForge — Vehicle Route & Fuel Cost Optimizer

[GitHub Repository](https://github.com/Aditya-bytehub/vehicle-route-fuel-optimizer) | [Live Application](https://routeforgeeee.netlify.app/)

---

<p align="center">
  <strong>RouteForge — Smarter Routes. Better Efficiency. Optimized Deliveries.</strong>
</p>
