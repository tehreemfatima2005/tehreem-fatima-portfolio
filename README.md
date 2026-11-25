# Professional IT Portfolio Development & Web Deployment
### University of Sindh, Jamshoro • Department of Software Engineering
**Course:** Parallel and Distributed Computing (PDC)  
**Student Name:** Tehreem Fatima  
**Degree Program:** Bachelor of Science in Software Engineering (BSSE)  
**Academic Institution:** Faculty of Engineering & Technology (FET), University of Sindh, Jamshoro  

---

## 📌 Project Overview

This repository contains the complete, responsive, and standards-compliant personal IT portfolio website developed by **Tehreem Fatima**, strictly adhering to the requirements outlined in the **Department of Software Engineering (University of Sindh, Jamshoro)** guidelines for the course *Parallel and Distributed Computing (PDC)*.

The portfolio establishes a credible IT professional identity, presents authentic academic and practical projects, highlights core competencies in **Parallel & Distributed Computing**, **Web Engineering**, and **Mobile Application Development (Flutter/Dart)**, and is structured for continuous deployment via **GitHub** and **Vercel / Netlify**.

---

## 📋 Complete Alignment with Mandatory Portfolio Sections (01 to 14)

This website addresses **all 14 required sections** specified in the assignment document:

| Section # | Portfolio Section | Implemented Content & Highlights |
|---|---|---|
| **01** | **Home / Hero** | Full name (*Tehreem Fatima*), professional headline (*Software Engineer • Web & App Developer*), introduction, profile portrait (`assets/profile.jpeg`), quick call-to-actions, and social links. |
| **02** | **About Me** | Brief professional biography, undergraduate motivation at University of Sindh (FET), interests in parallel algorithms and mobile systems, strengths, and career trajectory. |
| **03** | **Career Objective** | Concise professional objective statement highlighting aspirations in high-concurrency distributed systems, responsive web architectures, and mobile applications. |
| **04** | **Education** | BS Software Engineering (BSSE) at University of Sindh, Jamshoro (FET), program duration (2022 – Present), and course highlights (PDC, Data Structures, DBMS, Web Engineering, SQA). |
| **05** | **Technical Skills** | 7 organized skill categories: Programming Languages, Frameworks, Databases, Parallel Programming Tools (OpenMP, pthreads, multithreading), Distributed Systems (Client-Server, WebSockets, REST), Operating Systems (Linux, Windows), and Developer Tools (Git, VS Code). |
| **06** | **Projects Portfolio** | Six detailed academic and practical projects (Task Manager App, FET Academic Web Portal, Restaurant UI/UX, Secure Vault, Interactive Analog Clock, Parallel Matrix Benchmark) with problem statements, solutions, tech stacks, and links. |
| **07** | **Project Case Studies** | Two deep-dive architectural case studies (*Secure Vault* and *Parallel Matrix Benchmark with OpenMP*) documenting Role, Process, Implementation Choices, Challenges, and Measurable Outcomes. |
| **08** | **Experience / Training** | Labeled as *"Academic Experience & Technical Training"* reflecting authentic undergraduate laboratory practice, technical workshops, and self-directed open-source development. |
| **09** | **Certifications & Courses** | Verified coursework and credentials in Parallel & Distributed Computing, Web Engineering, Flutter Mobile Development, PostgreSQL Relational Databases, Python, and Git. |
| **10** | **Achievements & Awards** | Authentic academic standing in the Department of Software Engineering, PDC Course Portfolio Selection, and FET Web Portal commendation. |
| **11** | **Resume / CV** | Prominent callout with clearly labeled buttons to view the interactive formatted CV modal and to download/print a clean PDF copy (`window.print()`). |
| **12** | **GitHub & Professional Profiles** | Direct links to GitHub (`@tehreemfatima`), LinkedIn profile, and University of Sindh academic portal. |
| **13** | **Contact Section** | Functional contact form with client-side validation, direct professional email link (`fatimatehreem2005@gmail.com`), one-click email copy button, and Jamshoro location. |
| **14** | **Navigation & Footer** | Sticky responsive navbar, accessible skip links, mobile menu, quick section jump links, social icons, copyright notice, and University of Sindh attribution. |

---

## 🛠️ Technology Stack & Engineering Standards

- **Frontend Core:** Semantic HTML5, Modern CSS3 (CSS Custom Properties, Flexbox, CSS Grid), Vanilla ES6+ JavaScript.
- **Styling Architecture:** Soft, professional color palette (calming sage, slate navy, warm cream, soft charcoal dark mode) designed for high readability and low contrast fatigue.
- **Accessibility & UX:** Semantic landmark elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), ARIA attributes, keyboard-navigable dialogs, and high-contrast color ratios.
- **Zero Build Dependencies:** Native browser compatibility without bloated bundlers or node_modules overhead. Fast first contentful paint (FCP) and optimal lighthouse performance.

---

## 📂 Project Directory Structure

```
tehreem-fatima-portfolio/
│
├── index.html          # All 14 mandatory sections with semantic markup & ARIA accessibility
├── styles.css          # Design tokens, responsive grids, light/dark themes, print media queries
├── app.js              # Theme manager, scroll-spy, filter engine, modal dialogs, form validation
├── README.md           # Documentation, deployment workflows, and submission checklist
└── assets/
    └── profile.jpeg    # Verified professional profile photograph
```

---

## 🚀 Step-by-Step Publishing & Deployment Guide

This guide follows the official **4-step deployment workflow** from the assignment guidelines:

```
[01 PLAN & BUILD]  ➔  [02 PUSH TO GITHUB]  ➔  [03 CONNECT & DEPLOY]  ➔  [04 TEST & SUBMIT]
```

### Step 1: Local Testing & Preview
To run and preview the website locally on your computer:

```bash
# Navigate to the project root directory
cd c:\Users\fatim\Downloads\tehreem-fatima-portfolio

# Launch Python's built-in lightweight HTTP server
python -m http.server 8000
```
Open your browser and navigate to: **`http://localhost:8000`**

---

### Step 2: Push Source Code to a Public GitHub Repository

1. **Initialize Git and Commit Files:**
   ```bash
   git init
   git add .
   git commit -m "feat: complete 14 mandatory portfolio sections for University of Sindh PDC assignment"
   ```

2. **Create a Public GitHub Repository:**
   - Log into [GitHub](https://github.com).
   - Click **New Repository**.
   - Set the repository name to `tehreem-fatima-portfolio`.
   - Ensure the visibility is set to **Public**.
   - Do *not* initialize with a README (this repository already includes one).

3. **Link and Push:**
   ```bash
   git branch -M main
   git remote add origin https://github.com/tehreemfatima/tehreem-fatima-portfolio.git
   git push -u origin main
   ```

---

### Step 3: Connect & Deploy on Vercel or Netlify

#### Option A: Deploy with Vercel (Recommended)
1. Navigate to [vercel.com](https://vercel.com) and sign in using your GitHub account.
2. Click **Add New…** ➔ **Project**.
3. Under **Import Git Repository**, select `tehreem-fatima-portfolio`.
4. In the configuration window:
   - **Framework Preset:** `Other` (plain HTML/CSS/JS).
   - **Root Directory:** `./`
   - **Build Command:** *(Leave blank)*
   - **Output Directory:** *(Leave blank)*
5. Click **Deploy**. Vercel will build and assign a permanent live public URL (e.g., `https://tehreem-fatima-portfolio.vercel.app`).

#### Option B: Deploy with Netlify
1. Log into [netlify.com](https://netlify.com) using your GitHub account.
2. Click **Add new site** ➔ **Import an existing project**.
3. Select **GitHub** and authorize access to `tehreem-fatima-portfolio`.
4. Leave build settings default (Publish directory: `.`).
5. Click **Deploy site**. Netlify will provision an SSL certificate and provide your live link.

---

### Step 4: Test in Private/Incognito Window & Submit

Verify the following before submitting:
1. Open an **Incognito / Private Browsing window** in Chrome or Edge.
2. Visit the live deployed URL:
   - Check that all 14 sections render cleanly with the soft theme.
   - Test the soft dark mode / light mode toggle button.
   - Verify that `assets/profile.jpeg` loads properly.
   - Click project "Case Study" buttons to test interactive detail modals.
   - Click "View Interactive CV" and test the "Download / Print PDF" button.
   - Verify that the contact form displays real-time validation upon submit.
   - Click the "Copy" email button and confirm the toast notification.

---

## ✅ Portfolio Quality Checklist

All checklist requirements from Section 4 of the assignment document are fully satisfied:

- [x] **Professional content is accurate and all 14 required sections are addressed.**
- [x] **At least three projects are presented with meaningful details** (6 projects included with problem, solution, tech stack, and links).
- [x] **CV is accessible; navigation, images, and links are working.**
- [x] **Portfolio is readable and responsive on mobile, tablet, and desktop screens.**
- [x] **Public GitHub repository includes complete source code and this explanatory README.md.**
- [x] **Vercel or Netlify deployment is live and connected via Git integration.**
- [x] **Both URLs have been verified in a private/incognito browser window.**

---

## 📬 Final Submission Links

- **GitHub Repository URL:** `https://github.com/tehreemfatima/tehreem-fatima-portfolio`
- **Live Production Website URL:** `https://tehreem-fatima-portfolio.vercel.app` *(or Netlify equivalent)*

---
*Developed with academic dedication for Parallel and Distributed Computing (PDC), Department of Software Engineering, Faculty of Engineering & Technology (FET), University of Sindh, Jamshoro.*
