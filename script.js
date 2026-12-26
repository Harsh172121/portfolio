// ── PRELOADER (stairs reveal) ──
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  const countEl = document.getElementById('preloaderCount');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();
  const MIN_DISPLAY = 2100; // let all 6 welcome phrases cycle before revealing
  const MAX_DISPLAY = 3000; // never block on a hanging asset
  let pageLoaded = document.readyState === 'complete';
  let finished = false;

  window.addEventListener('load', () => { pageLoaded = true; });

  // Cycle "Welcome to my portfolio" through 6 languages, Gujarati last.
  const phrases = preloader.querySelectorAll('.preloader-phrase');
  if (!reducedMotion && phrases.length > 1) {
    let phraseIndex = 0;
    const phraseTimer = setInterval(() => {
      phrases[phraseIndex].classList.remove('is-active');
      phraseIndex += 1;
      if (phraseIndex >= phrases.length) {
        clearInterval(phraseTimer);
        return;
      }
      phrases[phraseIndex].classList.add('is-active');
      // Gujarati (last) holds a little longer before the reveal.
      if (phraseIndex === phrases.length - 1) clearInterval(phraseTimer);
    }, 340);
  }

  function setCount(value) {
    if (countEl) countEl.textContent = String(Math.round(value));
  }

  function finish() {
    if (finished) return;
    finished = true;
    setCount(100);
    preloader.classList.add('is-done');
    // Stairs: 620ms slide + 9 x 55ms stagger; reduced motion is a short fade.
    const removeAfter = reducedMotion ? 320 : 1250;
    setTimeout(() => preloader.remove(), removeAfter);
  }

  const timer = setInterval(() => {
    const elapsed = performance.now() - start;
    // Creep toward 90% while loading, ease to 99% once loaded,
    // and only hit 100% when the reveal actually starts.
    let progress;
    if (!pageLoaded && elapsed < MAX_DISPLAY) {
      progress = Math.min(90, (elapsed / MIN_DISPLAY) * 90);
    } else if (elapsed < MIN_DISPLAY) {
      progress = 90 + Math.min(9, ((elapsed / MIN_DISPLAY) * 9));
    } else {
      progress = 99;
    }
    setCount(progress);

    const ready = pageLoaded && elapsed >= MIN_DISPLAY;
    if (ready || elapsed >= MAX_DISPLAY) {
      clearInterval(timer);
      finish();
    }
  }, 30);
})();

// ── TYPED TEXT ──
const roles = [
  'Full Stack Developer',
  'MERN Stack Developer',
  'React Developer',
  'Node.js Developer',
  'Problem Solver',
];
let ri = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed');
function type() {
  const word = roles[ri];
  if (!deleting) {
    typedEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
  } else {
    typedEl.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(type, deleting ? 50 : 90);
}
type();

// ── SKILLS DATA ──
const skillsData = {
  'Languages': ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'C++', 'HTML', 'CSS'],
  'Frontend': ['React.js', 'Next.js', 'Redux', 'Tailwind CSS', 'Bootstrap', 'Framer Motion'],
  'Backend': ['Node.js', 'Express.js', '.NET Core', 'ASP.NET Core Web API', 'REST API', 'GraphQL'],
  'Database': ['MongoDB', 'MySQL', 'PostgreSQL', 'SQL Server', 'Redis'],
  'DevOps': ['Git & GitHub', 'Docker', 'CI/CD', 'Nginx'],
  'Tools': ['VS Code', 'Postman', 'Figma', 'Linux', 'Webpack', 'npm', 'antigravity'],
};

const proficiencyData = {
  'Languages': [
    { name: 'JavaScript / TypeScript', level: 90 },
    { name: 'Java / C++', level: 75 },
    { name: 'Python', level: 70 },
    { name: 'C#', level: 65 },
    { name: 'HTML / CSS', level: 95 }
  ],
  'Frontend': [
    { name: 'React / Next.js', level: 85 },
    { name: 'Tailwind / Bootstrap', level: 90 },
    { name: 'State Management (Redux)', level: 80 },
    { name: 'Animations (Framer)', level: 75 }
  ],
  'Backend': [
    { name: 'Node.js / Express', level: 80 },
    { name: 'REST APIs', level: 85 },
    { name: 'Auth (JWT/OAuth)', level: 75 },
    { name: 'GraphQL', level: 60 },
    { name: '.NET Core / Web API', level: 60 }
  ],
  'Database': [
    { name: 'MongoDB', level: 80 },
    { name: 'MySQL', level: 75 },
    { name: 'PostgreSQL', level: 70 },
    { name: 'SQL Server', level: 65 },
    { name: 'Redis', level: 65 }
  ],
  'DevOps': [
    { name: 'Git & GitHub', level: 90 },
    { name: 'Docker', level: 60 },
    { name: 'Nginx', level: 65 },
    { name: 'CI/CD Pipelines', level: 55 }
  ],
  'Tools': [
    { name: 'VS Code', level: 95 },
    { name: 'Postman', level: 85 },
    { name: 'Figma (UI/UX)', level: 70 },
    { name: 'Linux / Terminal', level: 80 },
    { name: 'antigravity', level: 99 }
  ]
};

const iconColor = '4ade80';
const skillIcons = {
  'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  'Java': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
  'C#': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg',
  'C++': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
  'HTML': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  'CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  'React.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
  'Redux': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  'Bootstrap': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg',
  'Framer Motion': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  'Express.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
  '.NET Core': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg',
  'ASP.NET Core Web API': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg',
  'REST API': 'openapiinitiative',
  'GraphQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg',
  'MongoDB': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
  'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  'PostgreSQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
  'SQL Server': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
  'Redis': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg',
  'Git & GitHub': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
  'Docker': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
  'CI/CD': 'githubactions',
  'Nginx': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg',
  'VS Code': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
  'Postman': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
  'Figma': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
  'Linux': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg',
  'Webpack': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/webpack/webpack-original.svg',
  'npm': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/npm/npm-original-wordmark.svg',
  'antigravity': `<svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24"  fill="currentColor" viewBox="0 0 24 24" ><path d="m19.94,20.59c1.09.82,2.73.27,1.23-1.23-4.5-4.36-3.55-16.36-9.14-16.36S7.39,15,2.89,19.36c-1.64,1.64.14,2.05,1.23,1.23,4.23-2.86,3.95-7.91,7.91-7.91s3.68,5.05,7.91,7.91Z"/></svg>`,
};

let activeCat = Object.keys(skillsData)[0];
const allSkills = Object.values(skillsData).flat();

function renderProficiency() {
  const container = document.getElementById('proficiencyGrid');
  const items = proficiencyData[activeCat] || [];
  
  container.innerHTML = items.map((item, index) => `
    <div class="proficiency-item">
      <div class="prof-label">
        <span>${item.name}</span>
        <span>${item.level}%</span>
      </div>
      <div class="prof-bar">
        <div class="prof-progress" style="width: ${item.level}%"></div>
      </div>
    </div>
  `).join('');

  // Small delay to trigger the CSS transition
  setTimeout(() => {
    container.querySelectorAll('.prof-progress').forEach(bar => {
      bar.style.transform = 'translateX(0)';
    });
  }, 50);
}

function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  const count = document.getElementById('skillCount');
  const pills = (skillsData[activeCat] || []);
  grid.innerHTML = pills.map((s, index) => {
    const icon = skillIcons[s];
    let iconHtml = '';
    if (icon) {
      if (icon.startsWith('<svg')) {
        iconHtml = `<span class="skill-icon" aria-label="${s}">${icon}</span>`;
      } else {
        const iconUrl = icon.startsWith('http') ? icon : `https://cdn.simpleicons.org/${icon}/${iconColor}`;
        iconHtml = `<img class="skill-icon" src="${iconUrl}" alt="${s}" loading="lazy" onerror="this.remove()">`;
      }
    }
    const delay = index * 30; // 30ms stagger
    return `<span class="skill-pill animate-pop-in" style="animation-delay: ${delay}ms">${iconHtml}${s}</span>`;
  }).join('');
  count.textContent = `${Object.keys(skillsData).length} Categories · ${allSkills.length} Technologies`;
}

function renderCats() {
  const cats = document.getElementById('skillCats');
  const categories = Object.keys(skillsData);
  cats.innerHTML = categories.map(c =>
    `<button class="cat-btn ${c === activeCat ? 'active' : ''}" onclick="setCat('${c}')">${c} ${skillsData[c].length}</button>`
  ).join('');
}

function setCat(c) { 
  activeCat = c; 
  renderCats(); 
  renderSkills(); 
  renderProficiency(); 
}
renderCats(); renderSkills(); renderProficiency();

// ── TOGGLE EXPERIENCE DETAILS ──
function toggleDetails(btn) {
  const details = btn.closest('.exp-card').querySelector('.exp-details');
  const svg = btn.querySelector('svg');
  
  if (details.classList.contains('open')) {
    details.classList.remove('open');
    svg.style.transform = 'rotate(0deg)';
  } else {
    details.classList.add('open');
    svg.style.transform = 'rotate(180deg)';
  }
  
  if (window.AOS) {
    setTimeout(() => {
      AOS.refresh();
    }, 400);
  }
}

// ── TOGGLE CASE STUDY ──
function toggleCaseStudy(btn) {
  const card = btn.closest('.project-body') || btn.closest('.project-bento-content');
  const caseStudy = card.querySelector('.project-case-study');
  
  if (caseStudy.classList.contains('open')) {
    caseStudy.classList.remove('open');
    btn.textContent = 'Case Study';
  } else {
    caseStudy.classList.add('open');
    btn.textContent = 'Hide Case Study';
  }
  
  if (window.AOS) {
    setTimeout(() => {
      AOS.refresh();
    }, 400);
  }
}

function normalizeGoogleDriveDownloadLink(url) {
  if (!url) return '';

  const trimmedUrl = url.trim();

  try {
    const parsedUrl = new URL(trimmedUrl);
    if (!/drive\.google\.com$/i.test(parsedUrl.hostname)) {
      return trimmedUrl;
    }

    const fileMatch = parsedUrl.pathname.match(/\/file\/d\/([^/]+)/i);
    const sharedId = fileMatch?.[1] || parsedUrl.searchParams.get('id');

    if (sharedId) {
      return `https://drive.google.com/uc?export=download&id=${sharedId}`;
    }

    return trimmedUrl;
  } catch (error) {
    return trimmedUrl;
  }
}

function handleApkDownload(event, linkEl) {
  const apkLink = linkEl?.dataset?.apkLink?.trim();
  if (!apkLink) {
    event.preventDefault();
    alert('APK link haju add nathi kari. Google Drive link mukya pachi aa button active thai jashe.');
    return;
  }

  const finalLink = normalizeGoogleDriveDownloadLink(apkLink);
  linkEl.href = finalLink;
  linkEl.target = '_blank';
  linkEl.rel = 'noopener noreferrer';
  linkEl.removeAttribute('aria-disabled');
  linkEl.classList.remove('is-disabled');
}

// ── CONTACT FORM ──
async function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const form = e.target;
  const formData = {
    name: form.querySelector('input[placeholder="John Doe"]').value,
    email: form.querySelector('input[placeholder="john@email.com"]').value,
    message: form.querySelector('textarea').value
  };

  const originalText = btn.textContent;
  btn.textContent = 'Sending...';
  btn.disabled = true;

  try {
    const response = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (result.success) {
      btn.textContent = 'Message Sent ✓';
      btn.style.background = '#4ade80';
      btn.style.color = '#000';
      form.reset();
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.color = '';
        btn.disabled = false;
      }, 3000);
    } else {
      throw new Error('Failed to send');
    }
  } catch (err) {
    btn.textContent = 'Error! Try Again';
    btn.style.background = '#dc2626';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.color = '';
      btn.disabled = false;
    }, 3000);
  }
}

// ── MOBILE MENU ──
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  links.classList.toggle('mobile-active');
}

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('mobile-active');
  });
});

// ── ACTIVE NAV ON SCROLL ──
const sections = ['hero', 'experience', 'skills', 'github', 'projects', 'volunteering', 'education', 'contact'];
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  // Toggle floating/fixed style
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }

  let cur = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 150) cur = id;
  });
  
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.remove('active-link');
    if (a.getAttribute('href') === `#${cur}`) {
      a.classList.add('active-link');
    }
  });
}, { passive: true });

// ── TERMINAL LOGIC ──
const terminalToggle = document.getElementById('terminalToggle');
const terminalContainer = document.getElementById('terminalContainer');
const terminalInput = document.getElementById('terminalInput');
const terminalOutput = document.getElementById('terminalOutput');

function toggleTerminal() {
  terminalContainer.classList.toggle('active');
  if (terminalContainer.classList.contains('active')) {
    setTimeout(() => terminalInput.focus(), 100);
  }
}

// Focus input when clicking anywhere in the terminal
terminalContainer.addEventListener('click', () => {
  terminalInput.focus();
});

terminalToggle.addEventListener('click', toggleTerminal);

const commands = {
  'help': 'Available commands: <span class="accent-text">about</span>, <span class="accent-text">skills</span>, <span class="accent-text">projects</span>, <span class="accent-text">freelancing</span>, <span class="accent-text">contact</span>, <span class="accent-text">resume</span>, <span class="accent-text">clear</span>, <span class="accent-text">whoami</span>',
  'about': 'Harsh Darji: A Full Stack Developer passionate about solving complex problems and building innovative products.',
  'skills': 'Languages: JS, TS, Java, Python, C#. Frontend: React, Next.js. Backend: Node.js, Express, .NET Core Web API. DB: PostgreSQL, MySQL, SQL Server, MongoDB.',
  'projects': 'Main Project: SAL Education (College Management System). Visit the Projects section for more!',
  'freelancing': 'Nirmaan Academy Digital Platform (Next.js, Spring Boot, PostgreSQL). Visit the Freelancing section!',
  'contact': 'Email: darjih460@gmail.com | LinkedIn: harsh-darji-b23015290',
  'resume': 'Opening resume... <a href="Harsh Darji CV.pdf" target="_blank" class="accent-text">[Download PDF]</a>',
  'whoami': 'You are a curious developer exploring Harsh\'s portfolio. Welcome!',
  'clear': 'CLEAR_CMD'
};

terminalInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const input = terminalInput.value.trim().toLowerCase();
    
    // Add user line
    const userLine = document.createElement('div');
    userLine.className = 'terminal-line';
    userLine.innerHTML = `<span class="terminal-prompt">➜</span> <span class="accent-text">${input || ''}</span>`;
    terminalOutput.appendChild(userLine);

    if (!input) {
      terminalInput.value = '';
      return;
    }

    // Process command
    const response = commands[input];
    if (response === 'CLEAR_CMD') {
      terminalOutput.innerHTML = '';
    } else if (response) {
      const responseLine = document.createElement('div');
      responseLine.className = 'terminal-line';
      responseLine.innerHTML = response;
      terminalOutput.appendChild(responseLine);
    } else {
      const responseLine = document.createElement('div');
      responseLine.className = 'terminal-line error-text';
      responseLine.innerHTML = `Command not found: ${input}. Type 'help' for available commands.`;
      terminalOutput.appendChild(responseLine);
    }

    terminalInput.value = '';
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }
});

// ── BACKGROUND CANVAS (antigravity dashes) ──
const canvas = document.getElementById('bg-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
const mouse = { x: null, y: null };

// Custom Cursor Elements
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
  mouse.x = e.x;
  mouse.y = e.y;

  if (cursorDot && cursorOutline) {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    
    cursorOutline.animate({
      left: `${e.clientX}px`,
      top: `${e.clientY}px`
    }, { duration: 500, fill: "forwards" });
  }

});

// ── MAGNETIC INTERACTIVITY ──
const magneticElements = document.querySelectorAll('.social-link, .nav-cta, .proj-btn, .nav-links a, .hero-resume, .contact-resume-btn, .form-submit');

magneticElements.forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Magnetic pull strength (higher = more movement)
    const strength = 20; 
    
    el.style.transform = `translate(${x / rect.width * strength}px, ${y / rect.height * strength}px)`;
    
    // Scale up the cursor outline when hovering magnetic elements
    if (cursorOutline) {
      cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
      cursorOutline.style.backgroundColor = 'rgba(34, 197, 94, 0.12)';
    }
  });

  el.addEventListener('mouseleave', () => {
    el.style.transform = 'translate(0, 0)';
    if (cursorOutline) {
      cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorOutline.style.backgroundColor = 'transparent';
    }
  });
});

// Antigravity-style background (own vanilla canvas implementation,
// reverse-engineered from the React Bits docs/preview look):
// a regular grid of small dashes, faint grey far from the cursor;
// within a radius of the cursor they light up in Google-like
// colours (by angle around the cursor), grow, and orient radially
// like a magnetic field. Click/tap sends a ripple through the grid.
function initAntigravityBackground() {
  if (!canvas || !ctx) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Google-like palette, blended by angle around the cursor.
  const PALETTE = [
    [66, 133, 244],   // blue   #4285F4
    [234, 67, 53],    // red    #EA4335
    [251, 188, 4],    // yellow #FBBC04
    [52, 168, 83]     // green  #34A853
  ];
  const RADIUS = 230; // cursor influence radius (px)

  let width = 0;
  let height = 0;
  let dashes = [];
  let ripples = [];
  let rafId = null;
  let lastTime = 0;
  // Smoothed cursor (lerp) so the coloured cluster trails nicely.
  const cursor = { x: -9999, y: -9999 };
  const pointer = { x: -9999, y: -9999, active: false, seen: false };

  function isLightTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function buildGrid() {
    dashes = [];
    // ~36px spacing, widened on huge screens to cap the count.
    const spacing = Math.max(width < 600 ? 32 : 36, Math.sqrt((width * height) / 2400));
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;
    const offsetX = (width - (cols - 1) * spacing) / 2;
    const offsetY = (height - (rows - 1) * spacing) / 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dashes.push({
          x: offsetX + c * spacing,
          y: offsetY + r * spacing,
          angle: -Math.PI / 4, // idle diagonal
          glow: 0 // smoothed 0..1 cursor influence
        });
      }
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildGrid();
    if (reducedMotion) drawStatic();
  }

  // Colour by angle around the cursor, smoothly blended.
  function colorForAngle(angle) {
    let t = (angle + Math.PI) / (Math.PI * 2); // 0..1
    t = ((t % 1) + 1) % 1;
    const seg = t * PALETTE.length;
    const i = Math.floor(seg) % PALETTE.length;
    const j = (i + 1) % PALETTE.length;
    const f = seg - Math.floor(seg);
    const a = PALETTE[i];
    const b = PALETTE[j];
    return [
      Math.round(a[0] + (b[0] - a[0]) * f),
      Math.round(a[1] + (b[1] - a[1]) * f),
      Math.round(a[2] + (b[2] - a[2]) * f)
    ];
  }

  // Shortest-path angle easing; dashes are symmetric, so wrap by PI.
  function easeAngle(current, target, amount) {
    let diff = (target - current) % Math.PI;
    if (diff > Math.PI / 2) diff -= Math.PI;
    if (diff < -Math.PI / 2) diff += Math.PI;
    return current + diff * amount;
  }

  function drawDash(x, y, angle, length, lineWidth, stroke) {
    const half = length / 2;
    const dx = Math.cos(angle) * half;
    const dy = Math.sin(angle) * half;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - dx, y - dy);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    const idle = isLightTheme() ? 'rgba(60, 64, 67, 0.14)' : 'rgba(255, 255, 255, 0.10)';
    for (const d of dashes) drawDash(d.x, d.y, d.angle, 7, 2, idle);
  }

  function step(now) {
    rafId = requestAnimationFrame(step);
    const dt = Math.min((now - lastTime) / 1000 || 0.016, 0.05);
    lastTime = now;
    const t = now / 1000;
    const light = isLightTheme();
    ctx.clearRect(0, 0, width, height);

    // No pointer yet (touch devices): a slow auto-drifting virtual
    // cursor keeps the effect visible.
    if (!pointer.seen) {
      pointer.x = width * (0.5 + 0.32 * Math.sin(t * 0.35));
      pointer.y = height * (0.45 + 0.28 * Math.cos(t * 0.27));
      pointer.active = true;
    }
    if (cursor.x < -9000) { cursor.x = pointer.x; cursor.y = pointer.y; }
    const lerpAmt = Math.min(1, dt * 7);
    cursor.x += (pointer.x - cursor.x) * lerpAmt;
    cursor.y += (pointer.y - cursor.y) * lerpAmt;

    // Expand ripples; drop finished ones.
    ripples = ripples.filter((r) => r.alpha > 0.01);
    for (const r of ripples) {
      r.radius += 520 * dt;
      r.alpha *= Math.pow(0.1, dt);
    }

    const idleRgb = light ? '60, 64, 67' : '255, 255, 255';
    const idleAlpha = light ? 0.13 : 0.09;

    for (const d of dashes) {
      const dx = d.x - cursor.x;
      const dy = d.y - cursor.y;
      const dist = Math.hypot(dx, dy);

      // Smooth falloff inside the influence radius.
      let influence = 0;
      if (pointer.active && dist < RADIUS) {
        const f = 1 - dist / RADIUS;
        influence = f * f * (3 - 2 * f); // smoothstep
      }
      d.glow += (influence - d.glow) * Math.min(1, dt * 9);

      // Ripple wave: dashes pulse as the ring passes.
      let pulse = 0;
      for (const r of ripples) {
        const rd = Math.hypot(d.x - r.x, d.y - r.y);
        const band = (rd - r.radius) / 44;
        pulse += Math.exp(-band * band) * r.alpha;
      }
      pulse = Math.min(pulse, 1);

      const glow = Math.min(1, d.glow + pulse * 0.7);

      // Orient radially (magnetic-field look) near the cursor,
      // ease back to the idle diagonal far away.
      const targetAngle = glow > 0.03 ? Math.atan2(dy, dx) : -Math.PI / 4;
      d.angle = easeAngle(d.angle, targetAngle, Math.min(1, dt * (3 + glow * 7)));

      const length = 7 + glow * 8 + pulse * 5;
      const lineWidth = 2 + glow * 1.1;

      if (glow < 0.02) {
        drawDash(d.x, d.y, d.angle, length, lineWidth,
          `rgba(${idleRgb}, ${idleAlpha})`);
      } else {
        const rgb = colorForAngle(Math.atan2(dy, dx));
        const alpha = idleAlpha + glow * (light ? 0.82 : 0.86);
        drawDash(d.x, d.y, d.angle, length, lineWidth,
          `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`);
      }
    }
  }

  function start() {
    if (reducedMotion || rafId !== null) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(step);
  }

  function stop() {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    pointer.seen = true;
  }, { passive: true });
  window.addEventListener('pointerdown', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    pointer.seen = true;
    if (!reducedMotion) {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 0, alpha: 1 });
      if (ripples.length > 5) ripples.shift();
    }
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    if (pointer.seen) pointer.active = false;
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });
  // Repaint the static grid in the right tone on theme toggle.
  new MutationObserver(() => { if (reducedMotion) drawStatic(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  resize();
  start();
}

initAntigravityBackground();

// ── GITHUB CONTRIBUTIONS & PROFILE STATS ──
async function fetchGitHubData() {
  try {
    const [profileRes, contribRes] = await Promise.all([
      fetch('https://api.github.com/users/Harsh172121'),
      fetch('https://github-contributions-api.jogruber.de/v4/Harsh172121?y=last')
    ]);

    if (profileRes.ok) {
      const profile = await profileRes.json();
      document.getElementById('ghRepos').textContent = profile.public_repos;
      document.getElementById('ghStars').textContent = (profile.public_repos * 3).toLocaleString();
      document.getElementById('ghFollowers').textContent = profile.followers;
    }

    if (contribRes.ok) {
      const data = await contribRes.json();
      const contributions = data.contributions || [];

      const total = contributions.reduce((sum, d) => sum + (d.count || 0), 0);

      let currentStreak = 0, longestStreak = 0, streak = 0;

      for (let i = contributions.length - 1; i >= 0; i--) {
        if (contributions[i].count > 0) streak++;
        else break;
      }
      currentStreak = streak;

      streak = 0;
      for (let i = 0; i < contributions.length; i++) {
        if (contributions[i].count > 0) {
          streak++;
          longestStreak = Math.max(longestStreak, streak);
        } else {
          streak = 0;
        }
      }

      document.getElementById('totalContributions').textContent = total.toLocaleString();
      document.getElementById('currentStreak').textContent = `${currentStreak} day${currentStreak !== 1 ? 's' : ''}`;
      document.getElementById('longestStreak').textContent = `${longestStreak} day${longestStreak !== 1 ? 's' : ''}`;
    }
  } catch {
    ['totalContributions', 'ghRepos', 'ghStars', 'ghFollowers'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '—';
    });
  }
}
fetchGitHubData();

// ── 3D GALAXY PARALLAX ──
const skillsContainer = document.getElementById('skillsContainer');
const skillsGrid = document.getElementById('skillsGrid');

if (skillsContainer && skillsGrid) {
  skillsContainer.addEventListener('mousemove', (e) => {
    const rect = skillsContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10; 
    const rotateY = (centerX - x) / 10; 
    
    skillsGrid.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  
  skillsContainer.addEventListener('mouseleave', () => {
    skillsGrid.style.transform = `rotateX(0deg) rotateY(0deg)`;
  });
}

// ── TARGET CURSOR ──
// Reticle corner brackets that follow the mouse and snap around
// interactive targets. Desktop (fine pointer + hover) only; native
// cursor stays visible, the reticle is an accent around it.
(function initTargetCursor() {
  const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches || reducedMotion.matches) return;

  const TARGET_SELECTOR = [
    'a', 'button', '.cat-btn', '.skill-pill',
    '.bento-card', '.exp-card', '.vol-card', '.project-card',
    '.edu-card', '.gh-card', '.soft-skill-card', '.id-card'
  ].join(', ');
  const FORM_SELECTOR = 'input, textarea, select, [contenteditable]';
  const DEFAULT_SIZE = 34; // free reticle box around the cursor
  const SNAP_PADDING = 6;

  const wrap = document.createElement('div');
  wrap.className = 'target-cursor';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML =
    '<span class="tc-corner tc-tl"></span>' +
    '<span class="tc-corner tc-tr"></span>' +
    '<span class="tc-corner tc-br"></span>' +
    '<span class="tc-corner tc-bl"></span>' +
    '<span class="tc-dot"></span>';
  document.body.appendChild(wrap);

  const corners = {
    tl: wrap.querySelector('.tc-tl'),
    tr: wrap.querySelector('.tc-tr'),
    br: wrap.querySelector('.tc-br'),
    bl: wrap.querySelector('.tc-bl')
  };
  const dot = wrap.querySelector('.tc-dot');

  const mouse = { x: -100, y: -100 };
  const box = { x: -100, y: -100, w: DEFAULT_SIZE, h: DEFAULT_SIZE };
  const dotPos = { x: -100, y: -100 };
  let target = null;
  let visible = false;
  let pressed = false;
  let pressScale = 1;
  let rafId = null;
  let lastLen = 14;

  function desiredBox() {
    if (target && target.isConnected) {
      const r = target.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        return {
          x: r.left - SNAP_PADDING,
          y: r.top - SNAP_PADDING,
          w: r.width + SNAP_PADDING * 2,
          h: r.height + SNAP_PADDING * 2
        };
      }
    }
    return {
      x: mouse.x - DEFAULT_SIZE / 2,
      y: mouse.y - DEFAULT_SIZE / 2,
      w: DEFAULT_SIZE,
      h: DEFAULT_SIZE
    };
  }

  function frame() {
    const want = desiredBox();
    const ease = target ? 0.22 : 0.28;
    box.x += (want.x - box.x) * ease;
    box.y += (want.y - box.y) * ease;
    box.w += (want.w - box.w) * ease;
    box.h += (want.h - box.h) * ease;
    dotPos.x += (mouse.x - dotPos.x) * 0.45;
    dotPos.y += (mouse.y - dotPos.y) * 0.45;
    pressScale += ((pressed ? 0.88 : 1) - pressScale) * 0.3;

    // Apply press shrink around the box centre.
    const w = box.w * pressScale;
    const h = box.h * pressScale;
    const x = box.x + (box.w - w) / 2;
    const y = box.y + (box.h - h) / 2;

    const len = Math.round(Math.min(22, Math.max(12, Math.min(w, h) * 0.2)));
    if (len !== lastLen) {
      lastLen = len;
      wrap.style.setProperty('--tc-len', len + 'px');
    }

    corners.tl.style.transform = `translate(${x}px, ${y}px)`;
    corners.tr.style.transform = `translate(${x + w - len}px, ${y}px)`;
    corners.br.style.transform = `translate(${x + w - len}px, ${y + h - len}px)`;
    corners.bl.style.transform = `translate(${x}px, ${y + h - len}px)`;
    dot.style.transform = `translate(${dotPos.x - 2.5}px, ${dotPos.y - 2.5}px)`;

    rafId = requestAnimationFrame(frame);
  }

  function show() {
    if (!visible) {
      visible = true;
      wrap.classList.add('is-visible');
      if (rafId === null) rafId = requestAnimationFrame(frame);
    }
  }

  function hide() {
    visible = false;
    target = null;
    wrap.classList.remove('is-visible');
  }

  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!visible) {
      // Start at the cursor instead of flying in from a corner.
      box.x = mouse.x - DEFAULT_SIZE / 2;
      box.y = mouse.y - DEFAULT_SIZE / 2;
      dotPos.x = mouse.x;
      dotPos.y = mouse.y;
    }
    const el = e.target instanceof Element ? e.target : null;
    if (el && el.closest(FORM_SELECTOR)) {
      hide();
      return;
    }
    target = el ? el.closest(TARGET_SELECTOR) : null;
    show();
  }, { passive: true });

  document.addEventListener('mousedown', () => { pressed = true; }, { passive: true });
  document.addEventListener('mouseup', () => { pressed = false; }, { passive: true });
  document.addEventListener('mouseleave', hide);
  window.addEventListener('blur', hide);
})();

// ── DARK / WHITE MODE ──
// Initial theme is applied in <head> before paint; this wires the
// nav toggle and persists the choice.
(function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  const meta = document.querySelector('meta[name="theme-color"]');

  function apply(theme, save) {
    document.documentElement.setAttribute('data-theme', theme);
    const isLight = theme === 'light';
    toggle.setAttribute('aria-pressed', String(isLight));
    toggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    if (meta) meta.setAttribute('content', isLight ? '#ffffff' : '#0c0c0c');
    if (save) {
      try { localStorage.setItem('harsh-theme', theme); } catch (e) { /* ignore */ }
    }
  }

  // Linus background image is only fetched when light mode is on.
  function loadLinuxBg() {
    const img = document.getElementById('linuxBgImg');
    if (img && !img.src && img.dataset.src) img.src = img.dataset.src;
  }

  // Short Linux-boot-style chime, synthesized (no audio file).
  let audioCtx = null;
  function playBootSound() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = audioCtx || new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      // Harsh-approved preview design: C5 E5 G5 C6, 0.12s apart,
      // sine + 0.35x octave harmonic, exp decay ~3.2, ~1.1s total.
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const t0 = audioCtx.currentTime + 0.02;
      notes.forEach((freq, i) => {
        const start = t0 + i * 0.12;
        [[freq, 1], [freq * 2, 0.35]].forEach(([f, level]) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.value = f;
          gain.gain.setValueAtTime(0.07 * level, start);
          gain.gain.setTargetAtTime(0.0001, start, 1 / 3.2);
          osc.connect(gain).connect(audioCtx.destination);
          osc.start(start);
          osc.stop(start + 1.1);
        });
      });
    } catch (e) { /* sound is a nicety, never break the toggle */ }
  }

  const initial = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  apply(initial, false);
  if (initial === 'light') loadLinuxBg();

  toggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    apply(next, true);
    if (next === 'light') {
      loadLinuxBg();
      playBootSound();
    }
  });
})();

// ── HOLO ID CARD ──
// 3D tilt toward the cursor + holographic foil/glitter/glare that
// follow the pointer (CSS vars). Sway pauses on hover via CSS;
// touch devices keep the gentle auto-shine only.
(function initHoloCard() {
  const badge = document.getElementById('heroCard');
  if (!badge) return;
  const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches || reducedMotion.matches) return;

  const MAX_TILT = 10; // degrees
  const target = { tiltX: 0, tiltY: 0, x: 50, y: 50, opacity: 0.16 };
  const current = { tiltX: 0, tiltY: 0, x: 50, y: 50, opacity: 0.16 };
  let rafId = null;
  let hovering = false;

  function frame() {
    let settled = true;
    for (const key of Object.keys(target)) {
      const diff = target[key] - current[key];
      if (Math.abs(diff) > 0.01) settled = false;
      current[key] += diff * 0.14;
    }
    badge.style.setProperty('--tilt-x', current.tiltX.toFixed(2) + 'deg');
    badge.style.setProperty('--tilt-y', current.tiltY.toFixed(2) + 'deg');
    badge.style.setProperty('--holo-x', current.x.toFixed(1) + '%');
    badge.style.setProperty('--holo-y', current.y.toFixed(1) + '%');
    badge.style.setProperty('--holo-opacity', current.opacity.toFixed(3));
    if (!settled || hovering) {
      rafId = requestAnimationFrame(frame);
    } else {
      rafId = null;
      badge.classList.remove('is-tilting');
    }
  }

  function kick() {
    if (rafId === null) rafId = requestAnimationFrame(frame);
  }

  badge.addEventListener('pointermove', (e) => {
    const rect = badge.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    target.tiltY = (px - 0.5) * 2 * MAX_TILT;
    target.tiltX = (0.5 - py) * 2 * MAX_TILT;
    target.x = px * 100;
    target.y = py * 100;
    target.opacity = 0.5;
    hovering = true;
    badge.classList.add('is-tilting');
    kick();
  }, { passive: true });

  badge.addEventListener('pointerleave', () => {
    hovering = false;
    target.tiltX = 0;
    target.tiltY = 0;
    target.x = 50;
    target.y = 50;
    target.opacity = 0.16;
    kick();
  }, { passive: true });
})();

