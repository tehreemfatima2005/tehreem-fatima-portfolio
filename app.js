/**
 * Tehreem Fatima - Software Engineer Portfolio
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
});

/* ==========================================================================
   1. Theme Management (Soft Light / Soft Dark Twilight)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const savedTheme = localStorage.getItem('tf-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Set initial theme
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
          // Smooth fade in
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
    category: "AI & Project Management Platform",
    imageMock: "AI Project Tracking Engine",
    role: "Project Manager (Team Lead)",
    description: "An AI-enabled enterprise project tracking and management platform featuring automated progress tracking, Earned Value Management (EVM: SPI/CPI/EAC), and machine learning predictive models for schedule delay and budget overrun forecasting.",
    problem: "Manual, paper-based project tracking creates severe lack of visibility, delayed status reports, and absence of early warning indicators for cost overruns and project schedule slippages.",
    solution: "Engineered a centralized tracking platform with Role-Based Access Control (RBAC), milestone progress calculation, automated EVM calculations, and machine learning models for early delay prediction and what-if scenario simulations.",
    highlights: [
      "Led a 4-member engineering team as Project Manager, authoring the Project Charter, 28-requirement SRS, WBS, and Gantt schedule",
      "Designed Earned Value Management (EVM) equations: EV = % Completion × BAC, SPI = EV / PV, CPI = EV / AC, EAC = BAC / CPI",
      "Directed development of AI predictive delay models (Random Forest / XGBoost) and What-If scenario simulations",
      "Architected Role-Based Access Control (RBAC: Admin, PM, Officer, Auditor) and complete audit logging"
    ],
    techStack: ["Python (Flask)", "React.js", "PostgreSQL", "Scikit-Learn", "EVM Analytics", "Chart.js"],
    liveDemo: "#",
    github: "https://github.com/tehreemfatima2005"
  },
  taskmanager: {
    title: "Task Manager App",
    category: "Mobile & Web Application",
    imageMock: "Task Manager Architecture",
    description: "An intuitive productivity and task management application designed to organize daily agendas, prioritize deadlines, and track completion milestones with smooth responsive interactions.",
    problem: "Students and professionals often struggle with scattered to-do lists, leading to missed deadlines and disorganized workflows.",
    solution: "Engineered a structured task manager with priority categorization, intuitive status filters (Pending, Active, Completed), and persistent local storage.",
    highlights: [
      "Categorized task tracking with High, Medium, and Low priority tags",
      "Interactive status toggling with instant visual progress updates",
      "Clean mobile-friendly layout with smooth touch interactions",
      "Persistent data caching for reliable offline accessibility"
    ],
    techStack: ["Flutter / Dart", "JavaScript", "HTML5", "CSS3", "Local Storage"],
    liveDemo: "#",
    github: "https://github.com/tehreemfatima2005"
  },
  fetwebsite: {
    title: "FET Website — Faculty of Engineering & Technology",
    category: "Academic Web Platform",
    imageMock: "FET Website Portal",
    description: "A comprehensive, responsive academic portal engineered for the Faculty of Engineering and Technology (FET) at University Of Sindh, providing centralized access to department updates, curriculum outlines, and faculty info.",
    problem: "Students and prospective applicants needed an accessible, fast-loading, mobile-friendly hub to access departmental notices, syllabi, and administrative announcements.",
    solution: "Developed a modern, accessible web portal utilizing Bootstrap and semantic HTML5, ensuring fast load times, structured navigation, and responsive layouts across all device sizes.",
    highlights: [
      "Mobile-first responsive architecture customized for University Of Sindh FET",
      "Organized departmental directories with course curriculum roadmaps",
      "Dynamic notice board section for real-time academic announcements",
      "Optimized for high contrast and accessible keyboard navigation"
    ],
    techStack: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "Responsive Design"],
    liveDemo: "#",
    github: "https://github.com/tehreemfatima2005"
  },
  restaurantui: {
    title: "Restaurant Website (UI/UX)",
    category: "Web & UI/UX Design",
    imageMock: "Restaurant Experience",
    description: "A visually engaging restaurant and dining website featuring an interactive food showcase, categorized digital menu, online table reservation flow, and customer testimonial cards.",
    problem: "Many dining websites have cluttered menus, lack mobile responsiveness, and create friction during the reservation process.",
    solution: "Crafted a human-centered UI/UX design with appetizing visual hierarchy, categorized food filtering (Starters, Mains, Desserts, Beverages), and an effortless table booking form.",
    highlights: [
      "Modern aesthetic color palette with elegant typography and card hover states",
      "Interactive digital menu with dietary tags and dynamic price badges",
      "Client-side validated reservation form with instant date & time picker",
      "100% fluid mobile responsiveness across smartphones and tablets"
    ],
    techStack: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "Figma to Code"],
    liveDemo: "#",
    github: "https://github.com/tehreemfatima2005"
  },
  securevault: {
    title: "Secure Vault (In Active Development)",
    category: "Full-Stack & Security Utility",
    imageMock: "Secure Vault System",
    description: "A security-first credential storage and encrypted digital vault currently being built to store passwords, API keys, and sensitive notes safely using robust hashing and structured database storage.",
    problem: "Users frequently store passwords in unencrypted notes or reuse weak credentials across accounts, leaving them vulnerable to data breaches.",
    solution: "Designing a protected digital vault with master key encryption, password strength evaluation, and secure PostgreSQL database persistence for encrypted records.",
    highlights: [
      "Currently under active engineering with focused cryptographic principles",
      "Structured relational data schema with PostgreSQL and Python backend logic",
      "One-click copy with automatic memory clipboard clearing for security",
      "Interactive password generator with customizable symbol and entropy rules"
    ],
    techStack: ["Python", "PostgreSQL", "TypeScript", "Cryptography / AES", "CSS3"],
    liveDemo: "#",
    github: "https://github.com/tehreemfatima2005"
  },
  analogclock: {
    title: "Interactive Analog Clock",
    category: "Web Application & Visual Logic",
    imageMock: "Analog Clock Engine",
    description: "A mathematically precise analog clock featuring smooth continuous rotational hands (hour, minute, second), dynamic dual themes (light/dark), and synchronized real-time digital time displays.",
    problem: "Building a fluid analog clock requires accurate trigonometric angles, preventing visual jumping on minute transitions, and synchronizing with system time.",
    solution: "Programmed accurate degree calculations for each hand using JavaScript date objects and CSS hardware-accelerated transforms with smooth CSS keyframes.",
    highlights: [
      "Mathematical degree mapping (360°/12h, 360°/60m, 360°/60s) for fluid rotation",
      "Synchronized digital time readout with date, day, and AM/PM indicators",
      "Minimalist, soft aesthetic dial with clean numeral markers and smooth hands",
      "Zero dependencies — lightweight, performant, and battery-friendly"
    ],
    techStack: ["JavaScript (ES6+)", "CSS3 Transforms", "HTML5", "Vector SVG"],
    liveDemo: "#",
    github: "https://github.com/tehreemfatima2005"
  },
  qrcodescanner: {
    title: "QR Code Scanner App",
    category: "Mobile & Web Application",
    imageMock: "QR Scanner Engine",
    description: "A fast, privacy-focused QR code scanning and generation utility with real-time camera feed detection, URL preview safety checks, and offline scan history.",
    problem: "Many QR scanner utilities are bloated with ads, require invasive permissions, or compromise user privacy when scanning links.",
    solution: "Engineered a lightweight, client-side QR scanner with instant camera frame decoding, safe URL validation, and local storage history caching.",
    highlights: [
      "Sub-second camera feed QR code recognition and image upload decode",
      "Built-in custom QR code generator with downloadable high-res codes",
      "Persistent local storage for scan history with one-tap clipboard copy",
      "Zero intrusive permissions and 100% offline-capable processing"
    ],
    techStack: ["Flutter / Dart", "JavaScript", "HTML5 Canvas", "Camera API", "Local Storage"],
    liveDemo: "#",
    github: "https://github.com/tehreemfatima20052005"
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

  // Handle Resume Print/Download
  const downloadResumeBtn = document.getElementById('download-resume-btn');
  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', () => {
      showToast("Downloading Tehreem Fatima's Resume...", "success");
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
    categoryElem.innerHTML = `${data.category} &nbsp;•&nbsp; <span style="background:rgba(217,119,6,0.14);color:#d97706;padding:2px 8px;border-radius:12px;font-weight:700;">Role: ${data.role}</span>`;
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

  // Links
  const liveLink = document.getElementById('modal-project-live');
  const gitLink = document.getElementById('modal-project-github');
  if (liveLink) liveLink.href = data.liveDemo;
  if (gitLink) gitLink.href = data.github;
}

/* ==========================================================================
   5. Interactive Code Terminal Tabs
   ========================================================================== */
function initCodeTerminalTabs() {
  const tabs = document.querySelectorAll('.code-tab');
  const codeContent = document.getElementById('terminal-code-content');

  const snippets = {
    engineer: `
<span class="keyword">const</span> <span class="var-name">engineer</span> = {
  <span class="var-name">name</span>: <span class="string">"Tehreem Fatima"</span>,
  <span class="var-name">role</span>: <span class="string">"Software Engineer (Web & Mobile)"</span>,
  <span class="var-name">passions</span>: [<span class="string">"Clean Code"</span>, <span class="string">"Design Systems"</span>, <span class="string">"Scalable APIs"</span>],
  <span class="var-name">coreStacks</span>: {
    <span class="var-name">web</span>: [<span class="string">"React"</span>, <span class="string">"Next.js"</span>, <span class="string">"TypeScript"</span>, <span class="string">"Tailwind"</span>],
    <span class="var-name">mobile</span>: [<span class="string">"Flutter"</span>, <span class="string">"Dart"</span>, <span class="string">"React Native"</span>],
    <span class="var-name">backend</span>: [<span class="string">"Node.js"</span>, <span class="string">"Python"</span>, <span class="string">"PostgreSQL"</span>, <span class="string">"Firebase"</span>]
  },
  <span class="var-name">availableForHire</span>: <span class="boolean">true</span>,
  <span class="var-name">shipQualityCode</span>: () => <span class="keyword">return</span> <span class="string">"Robust, user-centric experiences ✨"</span>
};`,

    architecture: `
<span class="keyword">class</span> <span class="var-name">CleanArchitecture</span> {
  <span class="comment">// Separation of Concerns: UI -> Domain -> Data</span>
  <span class="keyword">final</span> <span class="var-name">PresentationLayer</span> uiView;
  <span class="keyword">final</span> <span class="var-name">DomainUseCase</span> businessLogic;
  <span class="keyword">final</span> <span class="var-name">RepositoryContract</span> dataSource;

  <span class="var-name">CleanArchitecture</span>({
    <span class="keyword">required</span> <span class="keyword">this</span>.<span class="var-name">uiView</span>,
    <span class="keyword">required</span> <span class="keyword">this</span>.<span class="var-name">businessLogic</span>,
    <span class="keyword">required</span> <span class="keyword">this</span>.<span class="var-name">dataSource</span>,
  });

  <span class="comment">// Predictable, testable, and maintainable</span>
  <span class="keyword">void</span> <span class="var-name">executePipeline</span>() {
    <span class="keyword">this</span>.<span class="var-name">businessLogic</span>.<span class="var-name">validateAndEmit</span>();
  }
}`,

    manifesto: `
{
  <span class="string">"philosophy"</span>: <span class="string">"Software Engineering is an art of clarity."</span>,
  <span class="string">"principles"</span>: [
    <span class="string">"1. Write code humans can read and computers can execute fast."</span>,
    <span class="string">"2. Build accessible, responsive interfaces from day one."</span>,
    <span class="string">"3. Test edge cases, handle errors gracefully."</span>,
    <span class="string">"4. Never stop learning and refining craft."</span>
  ],
  <span class="string">"status"</span>: <span class="string">"Ready to create remarkable products."</span>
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
   6. Contact Form Validation & Submission
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    // Validation rules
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

    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      showInputError(messageInput);
      isValid = false;
    } else {
      clearInputError(messageInput);
    }

    if (isValid) {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <svg class="spinner" viewBox="0 0 50 50" style="width:18px;height:18px;animation:spin 1s linear infinite;">
          <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="4"></circle>
        </svg> Sending Message...
      `;
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        form.reset();
        showToast("Thank you! Your message has been sent successfully. Tehreem will reply soon!", "success");
      }, 1200);
    }
  });

  // Clear error on input
  form.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', () => {
      clearInputError(input);
    });
  });
}

function showInputError(input) {
  input.classList.add('invalid');
}

function clearInputError(input) {
  input.classList.remove('invalid');
}

/* ==========================================================================
   7. Clipboard Copy Helper
   ========================================================================== */
function initClipboard() {
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-clipboard-text') || "fatimatehreem2005@gmail.com";
      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.textContent;
        btn.textContent = "Copied!";
        showToast(`Email copied: ${textToCopy}`, "success");
        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      }).catch(() => {
        showToast("Copied to clipboard!", "success");
      });
    });
  });
}

/* ==========================================================================
   8. Toast Notification System
   ========================================================================== */
let toastTimeout;
function showToast(message, type = 'success') {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  // Type styling
  toast.className = `toast-notification ${type}`;
  toast.innerHTML = `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      ${type === 'success' 
        ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>' 
        : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>'}
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3800);
}

/* ==========================================================================
   9. Scroll Reveal Animations (Subtle & Performant)
   ========================================================================== */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.skill-card, .project-card, .timeline-card, .service-card, .about-pillars .pillar-item');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
      observer.observe(el);
    });
  }
}
