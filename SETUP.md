# PilaPal Setup Guide

Welcome to the PilaPal application! This guide will help you set up and run both the backend and frontend locally.

## Prerequisites
Before you begin, ensure you have the following installed on your machine:
- **Node.js** (v20+ recommended)
- **Yarn** (package manager)

---

## 1. Backend Setup (NestJS)

The backend handles the Gemini AI integrations and API logic.

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   yarn install
   ```

3. **Set up Environment Variables:**
   - Ensure you have a `.env` file inside the `backend` directory.
   - You need a valid Google Gemini API Key.
   - Example `.env` contents:
     ```env
     PORT=3000
     GEMINI_API_KEY=your_actual_google_gemini_api_key_here
     ```

4. **Start the development server:**
   ```bash
   yarn start:dev
   ```
   *The backend should now be running on `http://localhost:3000`.*

---

## 2. Frontend Setup (React + Vite)

The frontend contains the interactive user interface.

1. **Open a new terminal window** and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   yarn install
   ```

3. **Start the development server:**
   ```bash
   yarn dev
   ```
   *The frontend should now be running. Vite will display the local URL in the terminal (usually `http://localhost:5173`).*

---

## Troubleshooting
- If you encounter a `MODULE_NOT_FOUND` error, ensure you ran `yarn install` in both directories.
- If the AI returns a "Bad Request" or "API_KEY_INVALID" error, generate a new key from [Google AI Studio](https://aistudio.google.com/app/apikey) and place it in the `backend/.env` file. Be sure to restart the backend server after changing `.env`.
