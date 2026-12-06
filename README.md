# NETRA
### Networked Engine for Traffic Recognition and Analytics

> **A city-wide traffic intelligence platform concept for multi-camera vehicle recognition, trajectory tracking, and urban traffic analytics.**

## Overview

Modern cities use CCTV and Automatic Number Plate Recognition (ANPR) cameras for traffic monitoring, law enforcement, and public safety. However, camera systems often operate independently, making it difficult to connect vehicle observations across multiple locations and understand city-wide traffic movement.

**NETRA (Networked Engine for Traffic Recognition and Analytics)** is a multi-camera urban traffic analytics platform designed to bring vehicle observations together and transform them into meaningful traffic intelligence.

The platform aims to support vehicle recognition, number plate extraction, cross-camera vehicle association, trajectory reconstruction, GIS-based visualization, traffic analytics, and alert generation.

This repository contains the **NETRA frontend prototype**, which provides the user interface for interacting with the platform's traffic monitoring and analytics modules.

## Problem Statement

Existing traffic monitoring systems often process individual camera feeds independently. This creates challenges such as:

- Difficulty connecting the same vehicle across different cameras.
- Limited visibility into vehicle movement between locations.
- Difficulty reconstructing vehicle travel paths.
- Limited ability to identify unusual vehicle movement patterns.
- Lack of centralized, city-wide traffic intelligence.

NETRA aims to address these challenges through a unified traffic analytics platform.

## Key Modules

The frontend prototype includes the following modules:

| Module | Description |
|---|---|
| Dashboard | Centralized overview of traffic monitoring information |
| Live Map | Map-based interface for visualizing camera and traffic locations |
| Vehicle Management | Vehicle-related information and search interface |
| Analytics | Traffic statistics and visual analytics |
| Alerts | Traffic alerts, alert details, and public advisory interface |
| Login & Sign Up | User authentication interface |
| Settings | Application configuration and preferences |

## Platform Objectives

The broader NETRA platform is designed around these objectives:

1. **Vehicle and Number Plate Recognition** – Identify vehicles and extract registration plate information from camera footage.
2. **Multi-Camera Vehicle Association** – Connect observations of the same vehicle across different camera locations.
3. **Vehicle Trajectory Reconstruction** – Build movement histories using camera observations, timestamps, and location information.
4. **GIS-Based Visualization** – Present camera locations, vehicle movement, and spatial information on maps.
5. **Urban Traffic Analytics** – Extract useful patterns and insights from traffic observations.
6. **Alert Generation** – Support identification and communication of relevant traffic events.

These describe the intended platform capabilities and should not be interpreted as a claim that every capability is fully implemented in this frontend repository.

## Technology Stack

### Frontend

- **React 19** – Component-based user interface development.
- **Vite** – Development server and build tooling.
- **Tailwind CSS 4** – Styling and responsive interface design.
- **React Router** – Application navigation and routing.
- **React Leaflet & Leaflet** – Map-based visualization.
- **Recharts** – Charts and analytics visualization.
- **Lucide React** – Interface icons.

### Development Tools

- JavaScript (ES Modules)
- HTML and CSS
- ESLint
- npm

## Project Structure

```text
NETRA/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   │   ├── Alerts.jsx
│   │   ├── Analytics.jsx
│   │   ├── Dashboard.jsx
│   │   ├── LiveMap.jsx
│   │   ├── Login.jsx
│   │   ├── Settings.jsx
│   │   ├── SignUp.jsx
│   │   └── Vehicles.jsx
│   ├── services/
│   └── utils/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/minakshi05-cmd/NETRA-Urban-Traffic-Analytics.git
```

2. Navigate into the project directory:

```bash
cd NETRA-Urban-Traffic-Analytics
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build the production frontend |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks |

## Project Status

**Status: Frontend Prototype**

This repository contains the frontend implementation of NETRA. Backend services, AI/ML processing, camera integrations, and data pipelines belong to the broader platform and should be considered separately from the frontend implementation.

Some interface elements may use prototype or mock data.

## Future Scope

- Integration with live camera feeds.
- Integration with vehicle detection and ANPR services.
- Cross-camera vehicle association and trajectory tracking.
- Real-time GIS-based traffic visualization.
- Integration with backend APIs and spatial databases.
- Advanced traffic analytics and alert management.

## Acknowledgement

Developed as part of an urban traffic analytics project focused on exploring how AI, computer vision, and geospatial technologies can support smarter city-wide traffic monitoring.
