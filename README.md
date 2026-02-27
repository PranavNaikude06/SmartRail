# RAILOPTICS - AI-Powered Railway Control System

RAILOPTICS is a cutting-edge railway management and traffic control prototype designed to revolutionize how train controllers manage complex networks. Built with a focus on efficiency, safety, and real-time decision-making, it provides IRCTC controllers with the tools needed to optimize train scheduling and minimize network-wide delays.

## 📖 Project Overview

Managing a massive railway network involves balancing hundreds of moving parts, from signal failures and weather disruptions to emergency medical situations. RAILOPTICS serves as an intelligent command center that bridges the gap between raw data and actionable insights.

The system features a real-time interactive map, an AI-driven suggestion engine for traffic optimization, and a robust emergency management module. By automating routine priority adjustments and providing intelligent rerouting options, RAILOPTICS helps controllers maintain peak operational efficiency even during high-stress scenarios.

## 🚀 Key Features

### 1. Live Train Tracking & Dynamic Routing
- **Real-time Visualization**: Track multiple trains simultaneously across the network with precise position updates.
- **Dynamic Route Switching**: Instantly switch trains between main and emergency tracks to bypass obstructions or signal failures.
- **Station-Aware Logic**: Automatic detection of station arrivals and departures with scheduled wait-time simulation.

### 2. AI-Powered Suggestion Engine
- **Intelligent Rerouting**: AI analyzes track congestion and suggests optimal bypasses to reduce cascade delays.
- **Impact Analysis**: Get instant estimates on how many passengers and trains will be affected by a proposed change.
- **Decision Support**: "Why AI Suggests This" feature provides the logic behind every recommendation, ensuring controllers remain in full command.

### 3. Emergency Control Center
- **Severity-Based Alerting**: Critical, high, and medium severity categorization for rapid response prioritization.
- **Coordinated Response**: Integrated tracking of response teams (Signal Maintenance, Medical, Fire Dept) and actions taken.
- **Quick Emergency Actions**: One-click "Emergency Stop" and specialized response protocols for various event types (Technical, Weather, Medical, etc.).

### 4. Advanced Dashboard Analytics
- **Network Health Monitoring**: Real-time stats on active emergencies, high-priority issues, and overall system response rates.
- **Weather Integration**: Live weather monitoring specifically for sections prone to rainfall or visibility issues.

## 🛠 Technology Stack

- **Frontend**: React 18 with TypeScript for type-safe, component-based UI development.
- **Build Tool**: Vite for lightning-fast development and optimized production builds.
- **Styling**: Tailwind CSS for modern, responsive design and shadcn/ui for high-quality accessible components.
- **Icons & Visuals**: Lucide React for consistent iconography and custom CSS animations for "alive" UI elements.
- **State Management**: TanStack Query (React Query) for efficient data fetching and synchronization.

## 💻 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <YOUR_GIT_URL>
   ```

2. Navigate to the project directory:
   ```bash
   cd smart-rail-sim
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## 🏗 Build and Deployment

To create a production build:
```bash
npm run build
```
The generated `dist/` folder is ready for deployment to platforms like Vercel, Netlify, or AWS.

---

**Developed and maintained by Pranav Naikude**
