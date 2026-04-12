# DemoSpringAI 🚀

[![Spring Boot](https://img.shields.io/badge/Backend-Spring%20Boot-brightgreen)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/Frontend-React-blue)](https://react.dev/)
[![AI](https://img.shields.io/badge/Intelligence-Synthesized-purple)](#)

**DemoSpringAI** is a premium, full-stack showcase application that explores the convergence of high-performance backend engineering and cutting-edge generative artificial intelligence. Built with **Spring Boot** and **React**, it provides a seamless, high-fidelity user experience for interacting with advanced AI models.

---

## 🎯 Project Objective
The primary goal of this application is to demonstrate how a robust, enterprise-grade backend (Spring Boot) can be paired with a modern, dynamic frontend (React/Vite) to create a "Pro-level" AI platform. It serves as a playground for:
- **Neural Processing**: Fast text-based communication.
- **Visual Synthesis**: Creative image generation.
- **Contextual Generation**: Specialized domain-specific AI logic (e.g., Recipe creation).

---

## ✨ Key Features

### 1. Neural Chat 💬
An advanced language interface connected to the SpringAI core. Optimized for intelligent conversations, code assistance, and creative brainstorming with a minimalist, terminal-inspired aesthetic.

### 2. Vision Studio 🎨
A high-fidelity image generation suite powered by Pollinations.ai. Transform textual descriptions into stunning visual art with cinematic lighting and deep resolution.

### 3. Culinary Engine 🍳
A specialized AI module designed to curate gourmet recipes. It analyzes raw dish concepts and generates comprehensive cooking processes, ingredient lists, and "Chef's Secret" tips.

---

## 🛠️ Technology Stack

### **Backend**
- **Java 17+**: Foundation of the application.
- **Spring Boot 3.x**: Core application framework.
- **Spring AI**: Integration layers for AI model communication.
- **Maven**: Dependency management and build automation.

### **Frontend**
- **React 18**: Component-based UI architecture.
- **Vite**: Ultra-fast build tool and development server.
- **Framer Motion**: Advanced physics-based animations and transitions.
- **Vanilla CSS (Premium)**: High-performance, bespoke design system with glassmorphism and depth effects.
- **Lucide Icons**: Crisp, professional iconography.

---

## 🚀 Getting Started

### Prerequisites
Ensure you have the following installed:
- [Java Development Kit (JDK) 17+](https://adoptium.net/)
- [Node.js 18+](https://nodejs.org/)
- [Maven](https://maven.apache.org/) (optional if using `mvnw`)

### Quick Start (Windows)
Simply run the included batch script from the project root:
```bash
.\run_app.bat
```
This script will:
1. Initialize the Spring Boot backend.
2. Install frontend dependencies (if missing).
3. Launch the Vite development server.
4. Provide local access links.

### Manual Setup

#### 1. Start the Backend
```bash
cd backend
./mvnw spring-boot:run
```
*Backend default port: `8080`*

#### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
*Frontend default port: `5173`*

---

## 🌐 API Endpoints
- `GET /api/ai/generate-image?prompt=...`: Image generation.
- `POST /api/ai/ask`: General AI chat query.
- `POST /api/ai/recipe`: Specialized recipe generation.
- `GET /api/ai/health`: Backend service status.

---

## 📜 License
© 2026 DemoSpringAI Project. Designed for education and technical demonstration.
