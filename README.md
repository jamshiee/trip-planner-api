# Trip Planner API

A robust Nest.js API for planning trips, featuring real-time weather integration and trip management.

## 🚀 Overview

The **Trip Planner API** is a modern, scalable backend service built with [NestJS](https://nestjs.com/). It provides endpoints for managing trip itineraries, including weather forecasts for trip dates, ensuring travelers are well-prepared for their journey.

## ✨ Key Features

- **Trip Management**: Create, view, and manage trip itineraries.
- **Weather Integration**: Automatic fetching of weather forecasts based on trip locations and dates.
- **Persistent Storage**: Uses PostgreSQL for reliable data persistence.
- **Dockerized Environment**: Ready-to-use Docker configuration for seamless development and deployment.

## 🛠️ Technology Stack & Design Decisions

### **Architecture**
The project follows a **Modular Architecture**, where each feature (e.g., `trips`, `weather`) is encapsulated in its own module. This promotes:
- **Scalability**: Easier to add new features without affecting existing ones.
- **Maintainability**: Clear separation of concerns makes debugging and updates straightforward.

### **Core Technologies**
- **NestJS**: Chosen for its out-of-the-box support for TypeScript, dependency injection, and clean architectural patterns.
- **TypeORM**: Used as the ORM to interact with PostgreSQL, providing a robust, class-based approach to database entities.
- **PostgreSQL**: A reliable, open-source relational database for structured trip data.
- **Docker & Docker Compose**: Ensures environment parity between local development and production.

## ⚙️ Project Setup

### **Local Setup (Native)**

1. **Install Dependencies**:
   ```bash
   $ npm install
   ```

2. **Configuration**:
   Copy `.env.example` to `.env` and update the database credentials:
   ```bash
   $ cp .env.example .env
   ```

3. **Running the App**:
   ```bash
   # Development
   $ npm run start:dev
   
   # Production
   $ npm run build
   $ npm run start:prod
   ```

### **Docker Setup (Recommended)**

1. **Prerequisites**:
   Ensure you have [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/) installed.

2. **Run the stack**:
   ```bash
   $ docker compose up -d --build
   ```
   The API will be available at `http://localhost:3001` and PostgreSQL at `localhost:5432`.

3. **Stop the stack**:
   ```bash
   $ docker compose down
   ```

## 🧪 Testing

```bash
# Unit tests
$ npm run test

# E2E tests
$ npm run test:e2e
```

## 📄 License

This project is [MIT licensed](LICENSE).
