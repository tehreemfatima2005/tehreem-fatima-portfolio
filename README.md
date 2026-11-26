# Professional IT Portfolio Development & Web Deployment
### Tehreem Fatima — Software Engineering Student | Flutter & Web Developer
**Student Name:** Tehreem Fatima (Roll No: 2K24/SWE/158)  
**Degree Program:** Bachelor of Science in Software Engineering (BSSE) • Undergraduate (Batch 2K24 • Expected Graduation: 2028)  
**Academic Institution:** Department of Software Engineering, Faculty of Engineering & Technology (FET), University of Sindh, Jamshoro  
**Location:** Jamshoro / Hyderabad, Sindh, Pakistan  
**GitHub Profile:** [github.com/tehreemfatima2005](https://github.com/tehreemfatima2005)  
**Contact Email:** [fatimatehreem2005@gmail.com](mailto:fatimatehreem2005@gmail.com)  
**LinkedIn:** [linkedin.com/in/tehreem-fatima-b85a98349](https://www.linkedin.com/in/tehreem-fatima-b85a98349)  

---

## 📌 Portfolio Overview

This repository contains the complete, responsive, accessible, and lightweight personal portfolio website for **Tehreem Fatima**. 

The portfolio establishes a credible, honest, and technically verified identity for internships and junior developer roles, showcasing genuine engineering projects and leadership in coursework:
1. **Practical Code & Development:** Core competencies in **Android Mobile Application Development (Flutter & Dart)**, **Responsive Web Engineering (HTML5, CSS3, JavaScript ES6+, Bootstrap 5)**, **Relational Databases (PostgreSQL, SQLite, MySQL)**, and **UI/UX Prototyping (Figma)**. Includes an in-page **live running HTML5 Canvas analog clock** proving trigonometry and real-time execution.
2. **Software Project Management & Engineering Rigor:** Served as **Project Manager & Requirements Lead (Team of 4)** for the *AI-Enabled Project Tracking & Information Management System* (Course: Software Project Management, FET, University of Sindh). Authored approved Project Charter (v1.1), 28-requirement Software Requirements Specification (SRS FR-01 to FR-28), Work Breakdown Structure (WBS), 7-week Gantt schedule, and Earned Value Management (EVM) mathematical equations.
3. **Verified Credentials:** **Google AI Professional Certificate** (Coursera verified credential covering all 7 courses: AI Fundamentals, Brainstorming, Research, Writing, Content Creation, Data Analysis, and App Building; Credential ID: `KF1U396GWSE6`) and **Google Cybersecurity Professional Certificate** (In Active Progress).

---

## 📋 Portfolio Sections Overview

| Section | Content & Key Highlights |
|---|---|
| **Header Navigation** | Streamlined to 6 core links (*About, Education, Skills, Projects, Certifications, Contact*), theme switcher, and direct PDF Resume download button. |
| **Home / Hero** (`#hero`) | Full name, professional headline (*Software Engineering Student \| Flutter & Web Developer*), personal avatar photo ([profile.jpeg](assets/profile.jpeg)), location, and 4 grounded stats (7+ Projects, 1 Google Cert, 2K24 Batch, 2028 Graduation). |
| **About Me** (`#about`) | Engineering motivation, student journey, UI/UX focus, and interactive TypeScript configuration code card. |
| **Education** (`#education`) | BS in Software Engineering (BSSE) at the University of Sindh, Jamshoro (FET) — Undergraduate (In Progress, 2024–2028). Core coursework: Web Engineering, Mobile Development, DBMS, Data Structures, OOP, SPM, and PDC Basics. |
| **Technical Skills** (`#skills`) | Categorized by realistic proficiency: *Mobile & Frontend (Actively Building)*, *Languages & Databases (Coursework & Practice)*, *UI/UX & Developer Tools*, and *Software Project Management (Academic Leadership)*. |
| **Projects Portfolio** (`#projects`) | Seven distinct practical projects with dedicated GitHub repositories: <br>1. [AI-Enabled Project Tracking System](https://github.com/tehreemfatima2005/ai-project-tracking-system) (*Academic SPM Case Study — Role: Project Manager*)<br>2. [Task Manager App](https://github.com/tehreemfatima2005/task-manager-app) (*Flutter, Dart, SQLite, Material 3*)<br>3. [Interactive Analog Clock](https://github.com/tehreemfatima2005/interactive-analog-clock) (*Live running HTML5 Canvas & Trigonometry*)<br>4. [QR Code Scanner App](https://github.com/tehreemfatima2005/flutter-qr-scanner) (*Flutter, Dart, mobile_scanner, Android*)<br>5. [FET Academic Web Portal](https://github.com/tehreemfatima2005/fet-academic-portal) (*HTML5, CSS3, Bootstrap 5, JavaScript*)<br>6. [Restaurant Website UI/UX](https://github.com/tehreemfatima2005/restaurant-website-uiux) (*Figma to Code, Modern CSS3, Interactive Menu*)<br>7. [Secure Vault](https://github.com/tehreemfatima2005/secure-vault-crypto) (*Python, AES-256-GCM, PBKDF2 600,000 rounds per OWASP*). |
| **Certifications & Honors** (`#certifications`) | Verified: **Google AI Professional Certificate** (Coursera Verified `KF1U396GWSE6`), **Google Cybersecurity** (In Progress), and **Undergraduate SPM Course Leadership** (Team Lead of 4). |
| **Resume & CV** (`#resume`) | In-browser interactive CV viewer modal, direct file download button for [`Tehreem_Fatima_Resume.pdf`](assets/Tehreem_Fatima_Resume.pdf), and instant Print to PDF action. |
| **Contact Section** (`#contact`) | Functional client-side validated form with mailto dispatch, direct email link, and 1-click clipboard copy with live toast feedback. |

---

## 🛠️ Technology Stack & Architecture

- **Frontend Core:** Pure Semantic HTML5, Modern CSS3 (Custom Properties, CSS Grid, Flexbox), Vanilla JavaScript (ES6+).
- **Live Canvas Graphics:** Real-time 60fps Trigonometric Analog Clock rendered on HTML5 Canvas using `Math.sin` and `Math.cos`.
- **Zero Build Overhead:** No node_modules, bundlers, or compilation steps needed. Run directly in any modern browser.

---

## 📂 Project Directory Structure

```
tehreem-fatima-portfolio/
│
├── index.html                           # Main portfolio page containing all structured sections
├── styles.css                           # Design tokens, responsive grids, soft light & dark themes
├── app.js                               # Interactivity (live canvas clock, theme toggle, filters, modals, toasts)
├── README.md                            # Documentation and deployment guide
└── assets/
    ├── profile.jpeg                     # Professional portrait photograph
    ├── Tehreem_Fatima_Resume.pdf        # Standalone, clean single-page PDF resume
    └── Tehreem_Fatima_Resume.html       # Standalone, printable HTML resume document
```

---

## 🚀 Step-by-Step Publishing & Deployment Guide

### Step 1: Local Preview
To preview locally:
- Simply double-click [`index.html`](index.html) to open in your browser, or run:
```bash
cd c:\Users\fatim\Downloads\tehreem-fatima-portfolio
python -m http.server 8000
```
Then visit: `http://localhost:8000`

---

### Step 2: Push to GitHub

1. Open your terminal in the portfolio directory:
```bash
cd c:\Users\fatim\Downloads\tehreem-fatima-portfolio
git add .
git commit -m "fix: address HR feedback - authentic positioning, 6-item nav, live canvas clock, specific repo links, PDF CV"
git push -u origin main
```

---

### Step 3: Deploy on Vercel or GitHub Pages

#### Deploy with Vercel (Recommended):
1. Sign in to [vercel.com](https://vercel.com) using your GitHub account.
2. Click **Add New Project** and select `tehreem-fatima-portfolio`.
3. Leave Build Command empty (it's pure static HTML/CSS/JS).
4. Click **Deploy**. Your portfolio will be live at `https://tehreem-fatima-portfolio.vercel.app`!
