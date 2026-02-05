# 🏗️ ConstructFlow MVP

[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js-black?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Docker](https://img.shields.io/badge/Deployment-Docker-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)]()

> **A focused B2B SaaS MVP for the construction industry.** > Transforms unstructured WhatsApp messages into structured RFQs, Quotes, and Purchase Orders.

---

## 📖 Overview

ConstructFlow is an **API-first** platform designed to streamline the chaotic procurement process in construction. It adheres to a "boring code" philosophy: reliable, strongly typed, and self-documenting.

### The Problem
Construction procurement often happens via messy WhatsApp threads. Requests get lost, pricing is opaque, and tracking POs is manual.

### The Solution
1.  **Ingestion:** Captures raw text (simulated WhatsApp webhook).
2.  **Structure:** Parses unstructured text into clean JSON (Item, Qty, Location).
3.  **Workflow:** Buyer Request $\to$ Provider Quote $\to$ Approval $\to$ PO.

---

## ⚡ Key Features

| Feature | Description |
| :--- | :--- |
| **📱 WhatsApp Simulation** | A robust "Manual Entry" form that mimics the parsing of a WhatsApp message. |
| **🏢 Buyer Portal** | Real-time dashboard to view incoming quotes and issue Purchase Orders. |
| **🚚 Provider Portal** | Interface for vendors to receive leads, check availability, and submit specific pricing/notes. |
| **📄 Auto-Documentation** | Backend API is fully documented via Swagger/OpenAPI (available at `/docs`). |
| **🔔 Real-time Feedback** | Instant toast notifications for status changes (Quotes received, POs issued). |

---

## 🛠️ Tech Stack

This project uses a modern, type-safe stack designed for maintainability.

* **Backend:** Python (FastAPI)
    * *Why?* High performance, native async support, and automatic data validation via Pydantic.
* **Frontend:** TypeScript (Next.js + Tailwind CSS)
    * *Why?* React server components for speed; strong typing prevents runtime errors.
* **Containerization:** Docker
    * *Why?* Ensures the application runs consistently on any machine.

---

## 🚀 Getting Started

Clone the git repo and follow the steps below:


## Frontend UI

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Backend API


**1. Backend (FastAPI)**
```bash
cd api
pip install -r requirements.txt
uvicorn main:app --reload --port 8000