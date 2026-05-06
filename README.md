# 🌱 SylvaScan

<div align="center">

![SylvaScan Logo](https://img.shields.io/badge/SylvaScan-Web_Carbon_Calculator-10b981?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTMgMTVhNCA0IDAgMDA0IDRoOWE1IDUgMCAxMC0uMS05Ljk5OSA1LjAwMiA1LjAwMiAwIDEwLTkuNzggMi4wOTZBNC4wMDEgNC4wMDEgMCAwMDMgMTV6IiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4=)

**Measure, Understand, and Reduce Your Website's Carbon Footprint**

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg?style=flat-square)](LICENSE)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x+-339933?style=flat-square&logo=node.js)](https://nodejs.org/)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Architecture & Tech Stack](#-architecture--tech-stack)
- [The Science Behind SylvaScan](#-the-science-behind-sylvascan)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Security](#-security)
- [License & Acknowledgments](#-license--acknowledgments)

---

## 🌍 Overview

**SylvaScan** is a modern, open-source web application that analyzes the environmental impact of websites through comprehensive carbon footprint assessment. Built with modern web technologies, it bridges the gap between web performance metrics and ecological responsibility.

The digital sector accounts for approximately 4% of global greenhouse gas emissions. SylvaScan translates standard byte weights and server response times into tangible ecological metrics (CO₂ emissions, equivalent trees planted), adjusting for the energy grid's carbon intensity based on the server's region.

---

## ✨ Key Features

- **Real-Time Lighthouse Analysis**: Performance scoring (FCP, LCP, TBT, CLS) via Google PageSpeed Insights.
- **Carbon Footprint Calculation**: Per-visit CO₂ emissions and annual projections based on regional carbon intensity (World vs. EU).
- **Smart Recommendations Engine**: Actionable advice (image optimization, JS/CSS reduction) sorted by potential CO₂ savings.
- **Modern UI**: Glassmorphism design, dark/light mode toggle, and interactive Recharts data visualization.
- **Smart Fallback System**: Built-in resilience with realistic mock data if the external API rate-limits the application.

---

## 🏗 Architecture & Tech Stack

SylvaScan follows a modern client-server architecture:

### Frontend
- **React 18** (UI Framework)
- **Vite** (Build Tool)
- **Tailwind CSS** (Styling & Dark Mode)
- **Recharts** (Data Visualization)

### Backend
- **Node.js & Express.js** (REST API)
- **Google PageSpeed Insights API** (Performance Auditing)
- **Local JSON File System** (MVP Database for history)

---

## 🧮 The Science Behind SylvaScan
 
### Carbon Calculation Methodology
 
SylvaScan's carbon footprint model is based on peer-reviewed research from **The Shift Project** and **The Green Web Foundation**:
 
#### 1. Data Transfer Energy Consumption
```
Energy (kWh) = Data Transferred (GB) × 0.81 kWh/GB
```
This accounts for:
- Network infrastructure energy
- Data center processing
- End-user device rendering
#### 2. Carbon Intensity by Region
 
| Region | Carbon Intensity | Source |
|--------|-----------------|--------|
| **World Average** | 475g CO₂/kWh | IEA 2023 |
| **European Union** | 295g CO₂/kWh | EEA 2023 |
 
#### 3. Total Carbon Footprint
```
CO₂ (grams) = Energy (kWh) × Carbon Intensity (g CO₂/kWh)
```
 
#### 4. Annual Projections
```
Annual CO₂ (kg) = CO₂ per visit × Monthly visits × 12 months / 1000
```
*Default assumption: 10,000 visits/month*
 
### Eco-Score Algorithm
 
The EcoScore (0-100) is a **weighted composite metric**:
 
```javascript
EcoScore = (
  Weight Score      × 0.40 +  // Page size impact
  Request Score     × 0.20 +  // HTTP requests
  DOM Size Score    × 0.10 +  // HTML complexity
  Performance Score × 0.30    // Lighthouse performance
)
```
 
**Grade Distribution:**
- **A+ (90-100)**: Excellent – Best-in-class optimization
- **A (80-89)**: Very Good – Minor improvements possible
- **B (70-79)**: Good – Room for optimization
- **C (60-69)**: Average – Significant gains achievable
- **D (50-59)**: Below Average – Immediate action recommended
- **E (40-49)**: Poor – Major refactoring needed
- **F (0-39)**: Critical – Complete overhaul required
---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18.0.0 or higher)
- A free Google Cloud PageSpeed API Key

### Installation

1. **Clone the Repository**
   git clone https://github.com/RayaneLark/sylvascan.git
   cd sylvascan

2. **Setup the Backend**
   cd backend
   npm install
   npm run dev

3. **Setup the Frontend** (in a new terminal)
   cd frontend
   npm install
   npm run dev

4. Open http://localhost:5173 in your browser.

---

## 📂 Project Structure
 
```
sylvascan/
│
├── frontend/                    # React application
│   ├── public/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Hero.jsx
│   │   │   ├── AnalysisForm.jsx
│   │   │   ├── ScoreCard.jsx
│   │   │   ├── ChartsSection.jsx
│   │   │   └── RecommendationsList.jsx
│   │   ├── services/
│   │   │   └── api.js           # API client
│   │   ├── App.jsx              # Root component
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Global styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── backend/                     # Express API
│   ├── src/
│   │   ├── services/
│   │   │   ├── lighthouse.service.js      # Lighthouse integration
│   │   │   ├── carbon.calculator.js       # CO₂ calculations
│   │   │   └── recommendations.service.js # Optimization advice
│   │   ├── routes/
│   │   │   └── analysis.routes.js         # API routes
│   │   ├── controllers/
│   │   │   └── analysis.controller.js     # Request handlers
│   │   └── server.js                      # Express app
│   ├── data/
│   │   └── analyses.json                  # Local storage
│   ├── package.json
│   └── .env
│
├── docs/                        # Documentation
│   ├── images/                  # Screenshots
│   └── API.md                   # Extended API docs
│
├── .gitignore
├── LICENSE
└── README.md                    # This file
```
 
---

## ⚙️ Environment Variables

For security reasons, API keys are not included in this repository. You must create .env files in your directories.

**In the backend/ folder, create a .env file based on this template:**
PORT=3000
PAGESPEED_API_KEY=your_google_api_key_here

---

## 📡 API Reference

### POST /api/analysis
Performs a comprehensive carbon footprint analysis of a given URL.
- **Body:** { "url": "https://example.com", "region": "world" }
- **Response:** JSON object containing score, carbon metrics, resources breakdown, and recommendations.

### GET /api/analysis/history
Retrieves the most recent analyses metadata.

---

## 📄 License & Acknowledgments

This project is licensed under the **MIT License**.

**Scientific Foundations & Inspiration:**
- The Shift Project
- Green Web Foundation
- Website Carbon Calculator