# ATS Resume Score Checker

A professional, production-ready web application that helps job seekers evaluate their resume compatibility with specific job descriptions using an offline ATS-style keyword matching and structural checklist engine.

---

## Features

- **Resume PDF Extraction**: Direct drag-and-drop or select-to-upload support. Parses PDF text directly in memory on the backend.
- **ATS Analysis Engine**:
  - Compares resume text with job description content using high-precision regular expressions with boundaries.
  - Matches single-word technologies and multi-word phrases (e.g., "project management", "machine learning").
  - Identifies matched vs. missing skills and formats them into category-filtered badges.
  - Checks for standard ATS sections (Contact Info, Experience, Education, Skills).
  - Evaluates formatting and content impact (length checking, presence of metrics-driven quantitative achievements).
- **Interactive Dashboard**:
  - Visual circular SVG gauge showing compatibility scores.
  - Actionable suggestions card-grid sorted by impact area (Formatting, Resume Structure, Content Impact, Keyword Matching).
- **Sleek Glassmorphic Dark UI**: Premium user interface with smooth micro-interactions, loaders, and HSL gradients.
- **Privacy First**: Files are parsed in-memory and never written to disk or database.
- **Mandatory Requirements**:
  - Direct integration button labeled EXACTLY `"Built for Digital Heroes"`.
  - Detailed developer and contact credentials matching the user specification.

---

## Tech Stack

- **Frontend**: React, Vite, Lucide Icons, Modern Vanilla CSS (Glassmorphism & animations)
- **Backend**: Node.js, Express, Multer, pdf-parse
- **Deployment**: Vercel (monorepo setup using Vercel Serverless Functions)

---

## Directory Structure

```text
ats_resume_checker/
├── api/
│   ├── utils/
│   │   └── scoring.js     # ATS NLP scoring and keyword extraction logic
│   └── index.js           # Express application & PDF parsing routes
├── src/
│   ├── App.jsx            # Main React Dashboard
│   ├── index.css          # Core CSS variables, animations, and typography
│   └── main.jsx           # React bootstrapping entrypoint
├── index.html             # Vite client index page (SEO optimized)
├── package.json           # Unified package configuration
├── vercel.json            # Vercel Serverless Routing rewrites
└── vite.config.js         # Vite configuration with local dev proxy
```

---

## Installation & Setup

### 1. Prerequisites

- Make sure [Node.js](https://nodejs.org) (v18 or higher) is installed on your computer.

### 2. Local Installation

Clone the repository and run install inside the directory:
```bash
git clone <repository-url>
cd ats_resume_checker
npm install
```

### 3. Running Locally

To run both the Vite Frontend (port 5173) and the Express Backend (port 5000) concurrently with automatic reloading, execute:
```bash
npm run dev:all
```
Once active, open your browser to [http://localhost:5173](http://localhost:5173) to view the application.

---

## Scoring Logic Architecture

1. **Extraction**: The system searches the job description against a dictionary of 150+ technology, methodology, and domain keywords to determine what the role expects.
2. **Matching**: It runs regex-based boundary checking (supporting unique characters like `C++`, `C#`, `.NET`) over the resume content to cross-reference keywords.
3. **Checklist Points**: Adds weights based on standard section headings (Experience, Education, Skills, Contact details).
4. **Suggestions**: Identifies structural omissions, checks overall word count, and scans for quantitative metrics (percentages, dollar amounts) to suggest action items.

---

## Vercel Deployment

This project is configured to deploy directly to Vercel as a single repository:

1. **Vite static build** compiles the frontend into the `dist/` directory.
2. **`api/index.js`** is automatically deployed by Vercel as a Node.js Serverless Function.
3. **`vercel.json`** handles routing, sending `/api/*` to the serverless function and everything else to the React frontend.

### Deploy Steps:

1. Install the Vercel CLI or link your GitHub repository to Vercel:
   ```bash
   npm install -g vercel
   vercel
   ```
2. Vercel will automatically detect the settings from `vercel.json` and launch the project.
3. Once deployed, the frontend and serverless endpoints will be accessible under the same domain.
