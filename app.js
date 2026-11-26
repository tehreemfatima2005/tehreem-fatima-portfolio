/**
 * Tehreem Fatima - Software Engineering Student Portfolio
 * Interactive Application Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initProjectFilters();
  initModals();
  initContactForm();
  initClipboard();
  initCodeTerminalTabs();
  initScrollAnimations();
  initAnalogClock();
});

/* ==========================================================================
   1. Theme Management (Soft Light / Soft Dark Twilight)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const savedTheme = localStorage.getItem('tf-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else if (prefersDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('tf-theme', newTheme);
      showToast(`Switched to soft ${newTheme} mode`, 'info');
    });
  }
}

/* ==========================================================================
   2. Responsive Navigation & Scroll Spy
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Header scroll shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      mobileBtn.classList.toggle('active');
      navLinks.classList.toggle('open');
      const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', !expanded);
    });

    // Close menu when clicking link
    links.forEach(link => {
      link.addEventListener('click', () => {
        mobileBtn.classList.remove('active');
        navLinks.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active section spy
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   3. Project Filtering System
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category');
        if (filterValue === 'all' || (categories && categories.includes(filterValue))) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 40);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ==========================================================================
   4. Modals (Project Details & Resume Viewer)
   ========================================================================== */
const projectData = {
  projecttracker: {
    title: "AI-Enabled Project Tracking & Information Management System",
    category: "Academic Case Study (Software Project Management)",
    role: "Project Manager & Requirements Lead (Team of 4)",
    description: "An academic software engineering and project management case study developed for the SPM course (FET, University of Sindh). Directed a 4-member student team to research, author, and specify a complete software architecture for an AI-enabled enterprise project tracking platform.",
    problem: "Student and enterprise projects frequently suffer from scope creep, unmonitored budget variances, lack of formal requirements baselines, and absent early warning indicators for schedule slippage.",
    solution: "Authored approved Project Charter (v1.1), 28-requirement SRS (FR-01 to FR-28), 7-week Gantt schedule, and architectural specifications with Earned Value Management (EVM: SPI, CPI, EAC) and machine learning delay risk classification models.",
    highlights: [
      "Led 4-member student engineering team as Project Manager, authoring Project Charter v1.1, WBS, and Gantt schedule",
      "Specified 28 functional requirements (FR-01 to FR-28) covering RBAC, milestone progress, and budget tracking",
      "Defined EVM mathematical formulas: EV = % Comp * BAC, SPI = EV / PV (SPI > 1.0 ahead of schedule), CPI = EV / AC (CPI < 1.0 cost overrun), EAC = BAC / CPI",
      "Formulated predictive delay classification architecture (Random Forest / XGBoost specs) and scenario simulations"
    ],
    techStack: ["Python (Flask Spec)", "EVM Analytics", "SRS (IEEE 830)", "Gantt & WBS", "Scikit-Learn Specs"],
    github: "https://github.com/tehreemfatima2005/ai-project-tracking-system"
  },
  taskmanager: {
    title: "Task Manager App",
    category: "Mobile Productivity Application",
    role: "Developer",
    description: "An intuitive mobile productivity and task management application designed to organize daily agendas, prioritize deadlines, and track milestones with smooth responsive interactions.",
    problem: "Students and developers frequently juggle competing course deadlines and scattered to-do lists, causing missed milestones and unorganized daily planning.",
    solution: "Engineered a structured mobile task manager in Flutter with priority classification (High, Medium, Low), status filters, and local SQLite persistence for dependable offline access.",
    highlights: [
      "Categorized task tracking with High, Medium, and Low priority tags and color accents",
      "Interactive status toggles (Pending, Active, Completed) with instant visual updates",
      "Persistent local SQLite storage ensuring data integrity and zero cloud dependency",
      "Clean Material 3 UI with smooth touch transitions optimized for Android devices"
    ],
    techStack: ["Flutter", "Dart", "SQLite", "Material 3", "Android"],
    github: "https://github.com/tehreemfatima2005/task-manager-app"
  },
  fetwebsite: {
    title: "FET Website — Faculty of Engineering & Technology",
    category: "Responsive Academic Web Portal",
    role: "Frontend Developer",
    description: "A comprehensive departmental web portal prototype engineered for the Faculty of Engineering and Technology (FET) at University of Sindh, providing centralized access to department updates, curriculum outlines, and faculty info.",
    problem: "Students and applicants needed an accessible, fast-loading, mobile-friendly portal to access departmental notices, course syllabi, and faculty contact directories.",
    solution: "Developed a modern, accessible web portal utilizing Bootstrap 5 and semantic HTML5, ensuring fast load times, structured navigation, and fluid responsive layouts across all device sizes.",
    highlights: [
      "Mobile-first responsive architecture customized for FET University of Sindh departments",
      "Organized departmental directories with course curriculum roadmaps and syllabi",
      "Dynamic notice board component for real-time academic announcements",
      "High-contrast color palette with full keyboard navigation accessibility"
    ],
    techStack: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "Responsive Design"],
    github: "https://github.com/tehreemfatima2005/fet-academic-portal"
  },
  restaurantui: {
    title: "Restaurant Website (UI/UX)",
    category: "Front-End & UI/UX Design",
    role: "UI/UX Designer & Frontend Developer",
    description: "A visually engaging restaurant and dining website featuring an interactive food showcase, categorized digital menu, online table reservation flow, and customer testimonial cards.",
    problem: "Many dining websites have cluttered menus, lack mobile responsiveness, and create friction during the reservation process.",
    solution: "Crafted interactive UI/UX wireframes in Figma, then implemented a pixel-accurate responsive web landing page with categorized menu filtering (Starters, Mains, Desserts, Beverages) and table booking.",
    highlights: [
      "Designed high-fidelity user journeys and component library in Figma first",
      "Interactive digital menu filtering with dietary tags and dynamic price badges",
      "Client-side validated reservation form with instant date & time picker",
      "100% fluid mobile responsiveness across smartphones, tablets, and desktops"
    ],
    techStack: ["Figma", "HTML5", "Modern CSS3", "JavaScript"],
    github: "https://github.com/tehreemfatima2005/restaurant-website-uiux"
  },
  securevault: {
    title: "Secure Vault (In Active Development)",
    category: "Security & Cryptographic Prototype",
    role: "Developer",
    description: "A security-first credential storage and encrypted digital vault prototype designed with Python cryptography to safeguard passwords, API keys, and private credentials.",
    problem: "Users frequently store passwords in unencrypted plain text notes or use weak key derivation, leaving credentials susceptible to extraction.",
    solution: "Engineered a client-side encrypted vault using AES-256-GCM authenticated encryption and PBKDF2-HMAC-SHA256 key derivation with 600,000 iterations (aligning with current OWASP standards).",
    highlights: [
      "AES-256-GCM authenticated encryption guaranteeing confidentiality and ciphertext integrity",
      "PBKDF2 key derivation configured with 600,000 iterations adhering to OWASP recommendations",
      "Structured PostgreSQL relational schema storing only encrypted blobs, nonces, and unique salts",
      "One-click copy with memory clipboard clearing for enhanced operational security"
    ],
    techStack: ["Python", "AES-256-GCM", "PBKDF2 (600k rounds)", "PostgreSQL"],
    github: "https://github.com/tehreemfatima2005/secure-vault-crypto"
  },
  analogclock: {
    title: "Interactive Analog Clock",
    category: "Interactive Web Application & Visual Logic",
    role: "Developer",
    description: "A mathematically precise analog clock featuring smooth continuous rotational hands (hour, minute, second), dynamic dual themes (light/dark), and synchronized real-time digital time displays.",
    problem: "Building a fluid analog clock requires accurate trigonometric angle mapping, preventing visual jumping on minute transitions, and synchronizing with system time.",
    solution: "Programmed real-time angle degree calculations using JavaScript Math.sin/Math.cos and HTML5 Canvas 2D rendering with continuous requestAnimationFrame execution.",
    highlights: [
      "Mathematical degree mapping (360°/12h, 360°/60m, 360°/60s) for fluid rotation",
      "Live running canvas rendering at 60 FPS right on the portfolio project card",
      "Synchronized digital time readout with date, day, and AM/PM indicators",
      "Zero external dependencies — lightweight, performant, and battery-friendly"
    ],
    techStack: ["JavaScript (ES6+)", "HTML5 Canvas", "Trigonometry", "CSS3"],
    github: "https://github.com/tehreemfatima2005/interactive-analog-clock"
  },
  qrcodescanner: {
    title: "QR Code Scanner App",
    category: "Android Mobile Utility",
    role: "Developer",
    description: "A fast, privacy-focused QR code and barcode scanning application built in Flutter for Android, handling real-time camera lifecycle permissions, barcode parsing, and local history.",
    problem: "Many QR scanner utilities are bloated with ads, require invasive permissions, or compromise user privacy when scanning links.",
    solution: "Engineered a lightweight, client-side QR scanner in Flutter utilizing mobile_scanner with instant frame decoding, safe URL preview validation, and local scan history caching.",
    highlights: [
      "Sub-second camera feed QR code recognition and barcode decoding",
      "Proper camera lifecycle state handling (pause/resume/dispose) in Flutter",
      "Built-in safe URL preview and one-tap clipboard copy",
      "Zero intrusive permissions and 100% offline-capable processing"
    ],
    techStack: ["Flutter", "Dart", "mobile_scanner", "Android"],
    github: "https://github.com/tehreemfatima2005/flutter-qr-scanner"
  }
};

function initModals() {
  const projectModal = document.getElementById('project-modal');
  const resumeModal = document.getElementById('resume-modal');
  const modalCloseBtns = document.querySelectorAll('.modal-close-btn, .modal-overlay');
  const projectDetailBtns = document.querySelectorAll('.view-project-btn');
  const resumeBtns = document.querySelectorAll('.open-resume-btn');

  // Open Project Details
  projectDetailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project-id');
      const data = projectData[projectId];
      if (data) {
        populateProjectModal(data);
        openModal(projectModal);
      }
    });
  });

  // Open Resume
  resumeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(resumeModal);
    });
  });

  // Close modals
  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (e.target === btn) {
        closeAllModals();
      }
    });
  });

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  // Handle Resume Download Toast
  const downloadResumeBtn = document.getElementById('download-resume-btn');
  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', () => {
      showToast("Downloading Tehreem Fatima's PDF Resume...", "success");
    });
  }
}

function openModal(modal) {
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.classList.remove('active');
  });
  document.body.style.overflow = '';
}

function populateProjectModal(data) {
  document.getElementById('modal-project-title').textContent = data.title;
  const categoryElem = document.getElementById('modal-project-category');
  if (data.role) {
    categoryElem.innerHTML = `${data.category} &nbsp;•&nbsp; <span style="background:rgba(65,115,105,0.15);color:var(--primary);padding:2px 8px;border-radius:12px;font-weight:700;">Role: ${data.role}</span>`;
  } else {
    categoryElem.textContent = data.category;
  }
  document.getElementById('modal-project-desc').textContent = data.description;
  document.getElementById('modal-project-problem').textContent = data.problem;
  document.getElementById('modal-project-solution').textContent = data.solution;

  // Highlights
  const highlightsContainer = document.getElementById('modal-project-highlights');
  highlightsContainer.innerHTML = '';
  data.highlights.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>${item}</span>
    `;
    highlightsContainer.appendChild(li);
  });

  // Tech stack chips
  const techContainer = document.getElementById('modal-project-tech');
  techContainer.innerHTML = '';
  data.techStack.forEach(tech => {
    const span = document.createElement('span');
    span.className = 'tech-chip';
    span.textContent = tech;
    techContainer.appendChild(span);
  });

  // GitHub Link
  const gitLink = document.getElementById('modal-project-github');
  if (gitLink && data.github) {
    gitLink.href = data.github;
  }
}

/* ==========================================================================
   5. Interactive Code Terminal Tabs
   ========================================================================== */
function initCodeTerminalTabs() {
  const tabs = document.querySelectorAll('.code-tab');
  const codeContent = document.getElementById('terminal-code-content');

  const snippets = {
    engineer: `
<span class="keyword">interface</span> <span class="type-name">Undergraduate</span> {
  <span class="prop">name</span>: <span class="string">"Tehreem Fatima"</span>;
  <span class="prop">degree</span>: <span class="string">"BS Software Engineering (BSSE)"</span>;
  <span class="prop">department</span>: <span class="string">"FET, University of Sindh, Jamshoro"</span>;
  <span class="prop">batch</span>: <span class="string">"2K24 (Class of 2024-2028)"</span>;
  <span class="prop">status</span>: <span class="string">"Undergraduate • Open for Internships"</span>;
  <span class="prop">coreFocus</span>: [<span class="string">"Flutter & Dart"</span>, <span class="string">"Web Engineering"</span>, <span class="string">"Software PM"</span>];
  <span class="prop">verifiedCredentials</span>: [<span class="string">"Google AI Professional Certificate"</span>];
  <span class="prop">goal</span>: () =&gt; <span class="string">"Deliver reliable, well-tested code & clear documentation"</span>;
}`,

    architecture: `
<span class="keyword">class</span> <span class="type-name">AcademicCoursework</span> {
  <span class="comment">// University of Sindh - Department of Software Engineering</span>
  <span class="keyword">final</span> <span class="type-name">List&lt;String&gt;</span> coreFoundations = [
    <span class="string">"Data Structures & Algorithms"</span>,
    <span class="string">"Object-Oriented Programming (OOP)"</span>,
    <span class="string">"Database Management Systems (DBMS)"</span>,
    <span class="string">"Web Engineering & Mobile Development"</span>,
    <span class="string">"Software Project Management (SPM)"</span>
  ];

  <span class="type-name">void</span> <span class="var-name">practiceCraft</span>() {
    <span class="keyword">this</span>.<span class="var-name">writeCleanCode</span>();
    <span class="keyword">this</span>.<span class="var-name">documentRequirements</span>();
  }
}`,

    manifesto: `
{
  <span class="string">"studentPhilosophy"</span>: <span class="string">"Good software engineering balances clear code with structured process."</span>,
  <span class="string">"rules"</span>: [
    <span class="string">"1. Understand the problem before writing a line of code."</span>,
    <span class="string">"2. Build accessible, responsive interfaces from day one."</span>,
    <span class="string">"3. Test thoroughly and handle errors gracefully."</span>,
    <span class="string">"4. Keep learning and refining the craft daily."</span>
  ],
  <span class="string">"status"</span>: <span class="string">"Eager to contribute to meaningful engineering projects."</span>
}`
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const targetKey = tab.getAttribute('data-tab');
      if (snippets[targetKey] && codeContent) {
        codeContent.innerHTML = snippets[targetKey];
      }
    });
  });
}

/* ==========================================================================
   6. Contact Form Validation & Direct Mailto Dispatch
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form') || document.getElementById('portfolio-contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    let isValid = true;

    if (!nameInput.value.trim()) {
      showInputError(nameInput);
      isValid = false;
    } else {
      clearInputError(nameInput);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
      showInputError(emailInput);
      isValid = false;
    } else {
      clearInputError(emailInput);
    }

    if (!subjectInput.value.trim()) {
      showInputError(subjectInput);
      isValid = false;
    } else {
      clearInputError(subjectInput);
    }

    if (!messageInput.value.trim() || messageInput.value.trim().length < 5) {
      showInputError(messageInput);
      isValid = false;
    } else {
      clearInputError(messageInput);
    }

    if (isValid) {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `Opening Mail Client...`;
      submitBtn.disabled = true;

      const subject = encodeURIComponent(subjectInput.value.trim());
      const body = encodeURIComponent(
        `Hi Tehreem,\n\nName: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMessage:\n${messageInput.value.trim()}`
      );

      // Open email client
      window.location.href = `mailto:fatimatehreem2005@gmail.com?subject=${subject}&body=${body}`;

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        form.reset();
        showToast("Opening your email client to send message to Tehreem!", "success");
      }, 1000);
    }
  });

  form.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', () => {
      clearInputError(input);
    });
  });
}

function showInputError(input) {
  input.classList.add('invalid');
  input.style.borderColor = '#ef4444';
}

function clearInputError(input) {
  input.classList.remove('invalid');
  input.style.borderColor = '';
}

/* ==========================================================================
   7. Clipboard Copy Helper
   ========================================================================== */
function initClipboard() {
  const copyBtns = document.querySelectorAll('.copy-btn');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-clipboard-text');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied "${textToCopy}" to clipboard!`, 'success');
        }).catch(() => {
          showToast("Failed to copy text", "error");
        });
      }
    });
  });
}

/* ==========================================================================
   8. Live HTML5 Canvas Analog Clock (Running Real-Time Code Proof)
   ========================================================================== */
function initAnalogClock() {
  const canvas = document.getElementById('live-analog-clock-canvas');
  const readout = document.getElementById('live-clock-digital-readout');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const radius = canvas.width / 2;
  ctx.translate(radius, radius);
  const drawRadius = radius * 0.90;

  function drawClock() {
    drawFace(ctx, drawRadius);
    drawNumbers(ctx, drawRadius);
    drawTime(ctx, drawRadius);
  }

  function drawFace(ctx, radius) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.fill();
    ctx.strokeStyle = isDark ? '#334155' : '#417369';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Center pivot
    ctx.beginPath();
    ctx.arc(0, 0, 3.5, 0, 2 * Math.PI);
    ctx.fillStyle = isDark ? '#38bdf8' : '#417369';
    ctx.fill();
  }

  function drawNumbers(ctx, radius) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.font = 'bold ' + (radius * 0.16) + 'px "Plus Jakarta Sans", sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    for (let num = 1; num <= 12; num++) {
      const ang = (num * Math.PI) / 6;
      ctx.rotate(ang);
      ctx.translate(0, -radius * 0.78);
      ctx.rotate(-ang);
      ctx.fillText(num.toString(), 0, 0);
      ctx.rotate(ang);
      ctx.translate(0, radius * 0.78);
      ctx.rotate(-ang);
    }
  }

  function drawTime(ctx, radius) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();
    let millisecond = now.getMilliseconds();

    // Digital readout
    if (readout) {
      const pad = (n) => String(n).padStart(2, '0');
      readout.textContent = `${pad(hour)}:${pad(minute)}:${pad(second)}`;
    }

    // Hour hand
    hour = hour % 12;
    const hourAng = (hour * Math.PI / 6) + (minute * Math.PI / (6 * 60)) + (second * Math.PI / (360 * 60));
    drawHand(ctx, hourAng, radius * 0.5, 3.5, isDark ? '#f8fafc' : '#1e293b');

    // Minute hand
    const minuteAng = (minute * Math.PI / 30) + (second * Math.PI / (30 * 60));
    drawHand(ctx, minuteAng, radius * 0.72, 2.2, isDark ? '#cbd5e1' : '#475569');

    // Second hand (smooth continuous glide)
    const smoothSecond = second + millisecond / 1000;
    const secondAng = smoothSecond * Math.PI / 30;
    drawHand(ctx, secondAng, radius * 0.82, 1.2, '#ef4444');
  }

  function drawHand(ctx, pos, length, width, color) {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.strokeStyle = color;
    ctx.moveTo(0, 0);
    ctx.rotate(pos);
    ctx.lineTo(0, -length);
    ctx.stroke();
    ctx.rotate(-pos);
  }

  function animate() {
    ctx.clearRect(-radius, -radius, canvas.width, canvas.height);
    drawClock();
    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   9. Scroll Animations Observer
   ========================================================================== */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.project-card, .education-card, .skill-category-card, .cert-card');
  
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   10. Toast Notification System
   ========================================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-notification');
  if (!container) return;

  container.textContent = message;
  container.className = `toast-notification toast-${type} show`;

  setTimeout(() => {
    container.classList.remove('show');
  }, 3500);
}
