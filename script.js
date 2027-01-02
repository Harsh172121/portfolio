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
// ── ROTATING TEXT (hero role, 3D flip) ──
(function initRotatingText() {
  const el = document.getElementById('typed');
  if (!el) return;
  const roles = [
    'Full-Stack Developer',
    'React Developer',
    '.NET Developer',
    'Software Developer Intern',
  ];
  el.textContent = roles[0];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let ri = 0;
  setInterval(() => {
    el.classList.add('flip-out');
    setTimeout(() => {
      ri = (ri + 1) % roles.length;
      el.textContent = roles[ri];
      el.classList.remove('flip-out');
      el.classList.add('flip-in');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('flip-in')));
    }, 320);
  }, 2600);
})();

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
  const status = document.getElementById('formStatus');
  const form = e.target;
  const formData = {
    name: form.querySelector('[name="name"]').value.trim(),
    email: form.querySelector('[name="email"]').value.trim(),
    message: form.querySelector('[name="message"]').value.trim(),
    hp_x7_field: (form.querySelector('[name="hp_x7_field"]') || {}).value || ''
  };
  const label = btn.querySelector('.fold-label');
  const originalText = 'Send Message';
  const setLabel = (t) => { if (label) label.textContent = t; };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise(r => setTimeout(r, reducedMotion ? 0 : ms));
  btn.classList.remove('is-sent', 'is-error', 'is-waiting', 'is-takeoff');
  void btn.offsetWidth;
  btn.classList.add('is-folding');
  setLabel('Sending...');
  btn.disabled = true;
  if (status) status.textContent = '';
  const foldDone = wait(1550).then(() => {
    if (btn.classList.contains('is-folding')) {
      btn.classList.remove('is-folding'); btn.classList.add('is-waiting');
    }
  });
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const result = await response.json().catch(() => ({}));
    await foldDone;
    if (response.ok && result.success) {
      btn.classList.remove('is-folding', 'is-waiting');
      btn.classList.add('is-takeoff');
      await wait(1050);
      btn.classList.remove('is-takeoff'); btn.classList.add('is-sent');
      setLabel('Message Sent \u2713');
      if (status) status.textContent = 'Thanks! Your message has been sent. I will reply soon.';
      form.reset();
    } else {
      throw new Error(result.error || 'send_failed');
    }
  } catch (err) {
    await foldDone;
    btn.classList.remove('is-folding', 'is-waiting', 'is-takeoff');
    btn.classList.add('is-error');
    setLabel('Retry \u2014 could not send');
    const reasons = { invalid_name: 'Please enter your name.', invalid_email: 'Please enter a valid email address.', invalid_message: 'Please write a message.', rate_limited: 'Too many messages — please wait a few minutes and try again.' };
    if (status) status.innerHTML = reasons[err && err.message] || 'Sorry, the form could not send right now. Please email me directly at <a href="mailto:darjih460@gmail.com">darjih460@gmail.com</a>.';
  }
  setTimeout(() => {
    btn.classList.remove('is-folding', 'is-waiting', 'is-takeoff', 'is-sent', 'is-error');
    setLabel(originalText);
    btn.disabled = false;
  }, 3500);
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

// Shared pointer position (custom cursor / target cursor)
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
  // Jobs background image is only fetched when dark mode is on.
  function loadJobsBg() {
    const img = document.getElementById('jobsBgImg');
    if (img && !img.src && img.dataset.src) img.src = img.dataset.src;
  }

  // Short Linux-style chimes, synthesized (no audio file).
  let audioCtx = null;
  function playChime(notes, stagger, harmonics, decay, total) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = audioCtx || new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t0 = audioCtx.currentTime + 0.02;
      notes.forEach((freq, i) => {
        const start = t0 + i * stagger;
        harmonics.forEach(([mult, level]) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq * mult;
          gain.gain.setValueAtTime(0.07 * level, start);
          gain.gain.setTargetAtTime(0.0001, start, 1 / decay);
          osc.connect(gain).connect(audioCtx.destination);
          osc.start(start);
          osc.stop(start + total);
        });
      });
    } catch (e) { /* sound is a nicety, never break the toggle */ }
  }

  // To light: Harsh-approved boot chime C5 E5 G5 C6, 0.12s apart,
  // sine + 0.35x octave harmonic, exp decay ~3.2, ~1.1s total.
  function playBootSound() {
    playChime([523.25, 659.25, 783.99, 1046.5], 0.12, [[1, 1], [2, 0.35]], 3.2, 1.1);
  }

  // To dark: Harsh-approved descending chime E5 C5 G4 C4, 0.14s apart,
  // sine + 0.3x octave + 0.12x sub-octave, exp decay ~2.8, ~1.2s total.
  function playDarkSound() {
    playChime([659.25, 523.25, 392.0, 261.63], 0.14, [[1, 1], [2, 0.3], [0.5, 0.12]], 2.8, 1.2);
  }

  const initial = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; // default white
  apply(initial, false);
  if (initial === 'light') loadLinuxBg(); else loadJobsBg();

  toggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    apply(next, true);
    if (next === 'light') {
      loadLinuxBg();
      playBootSound();
    } else {
      loadJobsBg();
      playDarkSound();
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

// ── SOFT AMBIENT MUSIC ──
// Generative pad + sparse plucks (WebAudio, no audio file). Auto-starts on
// load where the browser allows it, else on first interaction (browser rule).
// Harsh-approved sample 1: Am - F - C - G pads, pentatonic plucks.
(function initAmbientMusic() {
  const btn = document.getElementById('musicToggle');
  if (!btn) return;
  const CHORDS = [
    [220, 261.63, 329.63],      // Am
    [174.61, 220, 261.63],      // F
    [130.81, 196, 261.63],      // C
    [196, 246.94, 293.66]       // G
  ];
  const SCALE = [440, 523.25, 587.33, 659.25, 783.99, 880];
  const MASTER_LEVEL = 0.5;
  let ctx = null, master = null, playing = false;
  let timers = [], oscillators = [], chordIdx = 0;

  function tone(freq, harmonics, peak, attack, decay, dur) {
    const t = ctx.currentTime + 0.03;
    harmonics.forEach(([mult, level]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq * mult;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(peak * level, t + attack);
      gain.gain.setTargetAtTime(0.0001, t + attack, 1 / decay);
      osc.connect(gain).connect(master);
      osc.start(t);
      osc.stop(t + dur);
      oscillators.push(osc);
      osc.onended = () => { oscillators = oscillators.filter(o => o !== osc); };
    });
  }

  function playChord() {
    if (!playing) return;
    CHORDS[chordIdx % CHORDS.length].forEach(freq =>
      tone(freq, [[1, 1], [2, 0.25]], 0.07, 0.8, 0.55, 3.9));
    chordIdx++;
    timers.push(setTimeout(playChord, 3750));
  }

  function playPluck() {
    if (!playing) return;
    const freq = SCALE[Math.floor(Math.random() * SCALE.length)];
    tone(freq, [[1, 1], [2, 0.3]], 0.16, 0.01, 2.4, 1.8);
    const gap = [1400, 1900, 2400, 2900][Math.floor(Math.random() * 4)];
    timers.push(setTimeout(playPluck, gap));
  }

  const STORE_KEY = 'harsh-music';
  let userStopped = false;
  try { userStopped = localStorage.getItem(STORE_KEY) === 'off'; } catch (e) { /* storage unavailable */ }

  function setBtn() {
    btn.classList.toggle('playing', playing);
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    btn.setAttribute('aria-label', playing ? 'Stop background music' : 'Play soft background music');
  }

  async function start() {
    if (playing) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = ctx || new AC();
    if (!master) {
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') { try { await ctx.resume(); } catch (e) { /* blocked */ } }
    if (ctx.state !== 'running') return false; // browser blocked autoplay; caller arms first-interaction start
    playing = true;
    chordIdx = 0;
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(MASTER_LEVEL, t + 1.5);
    playChord();
    timers.push(setTimeout(playPluck, 600));
    setBtn();
    return true;
  }

  function stop() {
    playing = false;
    timers.forEach(clearTimeout);
    timers = [];
    if (ctx && master) {
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(0.0001, t + 0.8);
      const oscs = oscillators;
      oscillators = [];
      setTimeout(() => oscs.forEach(o => { try { o.stop(); } catch (e) { /* already stopped */ } }), 900);
    }
  }

  const armEvents = ['pointerdown', 'keydown', 'touchstart'];
  function disarm() { armEvents.forEach(ev => window.removeEventListener(ev, armStart, true)); }
  function armStart(e) {
    if (e.target && e.target.closest && e.target.closest('#musicToggle')) return; // button handles itself
    disarm();
    if (!userStopped && !playing) start();
  }
  function arm() { armEvents.forEach(ev => window.addEventListener(ev, armStart, { capture: true, passive: true })); }

  btn.addEventListener('click', async () => {
    if (playing) {
      userStopped = true;
      try { localStorage.setItem(STORE_KEY, 'off'); } catch (e) { /* ignore */ }
      disarm();
      stop();
      setBtn();
    } else {
      userStopped = false;
      try { localStorage.setItem(STORE_KEY, 'on'); } catch (e) { /* ignore */ }
      disarm();
      await start();
      setBtn();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!ctx || !playing || userStopped) return;
    if (document.hidden) ctx.suspend();
    else ctx.resume();
  });

  // Auto-start: try immediately; if the browser blocks audible autoplay,
  // start automatically on the visitor's first click/tap/keypress instead.
  if (!userStopped) {
    start().then(ok => { if (!ok && !userStopped) arm(); });
  }
})();

// ── BLUR TEXT (hero name, once on load after preloader) ──
(function initBlurText() {
  const el = document.getElementById('heroName');
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const text = el.textContent;
  el.textContent = '';
  el.setAttribute('aria-label', text);
  [...text].forEach((ch, i) => {
    const span = document.createElement('span');
    span.className = 'blur-letter';
    span.setAttribute('aria-hidden', 'true');
    span.style.animationDelay = (2.15 + i * 0.06) + 's';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    el.appendChild(span);
  });
})();

// ── CLICK SPARK ──
(function initClickSpark() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'click-spark-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let sparks = [], rafId = null;
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function frame(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparks = sparks.filter(sp => now - sp.born < 500);
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    ctx.strokeStyle = light ? '#15803d' : '#4ade80';
    ctx.lineCap = 'round';
    sparks.forEach(sp => {
      const t = (now - sp.born) / 500;
      const dist = sp.speed * (1 - Math.pow(1 - t, 2));
      const x = sp.x + Math.cos(sp.angle) * dist;
      const y = sp.y + Math.sin(sp.angle) * dist + 14 * t * t;
      ctx.globalAlpha = 1 - t;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(sp.angle) * sp.len, y + Math.sin(sp.angle) * sp.len);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    rafId = sparks.length ? requestAnimationFrame(frame) : null;
  }

  window.addEventListener('pointerdown', (e) => {
    const now = performance.now();
    for (let i = 0; i < 10; i++) {
      sparks.push({
        x: e.clientX, y: e.clientY,
        angle: (Math.PI * 2 * i) / 10 + Math.random() * 0.5,
        speed: 34 + Math.random() * 30,
        len: 7 + Math.random() * 6,
        born: now
      });
    }
    if (!rafId) rafId = requestAnimationFrame(frame);
  }, { passive: true });
})();

// ── TILTED CARD (anchoring photos) ──
// Own vanilla implementation: 3D tilt following the pointer with smooth
// lerp, subtle glare, existing caption label. Desktop fine-pointer only;
// touch and reduced-motion stay static.
(function initTiltedCards() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cards = document.querySelectorAll('.vol-gallery .vol-img-wrapper');
  if (!cards.length) return;

  const MAX_TILT = 10; // degrees
  const SCALE = 1.03;

  cards.forEach((card) => {
    card.classList.add('tilt-card');
    let rafId = null;
    let targetX = 0, targetY = 0;   // rotateX / rotateY goals
    let currentX = 0, currentY = 0; // lerped values
    let hovering = false;

    function frame() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      const scale = hovering ? SCALE : 1;
      card.style.transform =
        'rotateX(' + currentX.toFixed(2) + 'deg) ' +
        'rotateY(' + currentY.toFixed(2) + 'deg) ' +
        'scale(' + scale + ')';
      const settled =
        Math.abs(targetX - currentX) < 0.01 &&
        Math.abs(targetY - currentY) < 0.01;
      if (!settled || hovering) {
        rafId = requestAnimationFrame(frame);
      } else {
        card.style.transform = '';
        rafId = null;
      }
    }

    function kick() {
      if (!rafId) rafId = requestAnimationFrame(frame);
    }

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;  // 0..1
      const py = (e.clientY - rect.top) / rect.height;  // 0..1
      targetY = (px - 0.5) * 2 * MAX_TILT;
      targetX = (0.5 - py) * 2 * MAX_TILT;
      card.style.setProperty('--tilt-mx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--tilt-my', (py * 100).toFixed(1) + '%');
      hovering = true;
      kick();
    }, { passive: true });

    card.addEventListener('pointerleave', () => {
      hovering = false;
      targetX = 0;
      targetY = 0;
      kick();
    }, { passive: true });
  });
})();

// ── PROJECT FOLDERS (React Bits Folder-inspired, own implementation) ──
// Hover (fine pointer) opens, leaving closes; click/tap/Enter pins it open
// or closed. aria-expanded always matches the visual state. Reduced
// motion: folders start open and static.
(function initProjectFolders() {
  var folders = document.querySelectorAll('[data-folder]');
  if (!folders.length) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  folders.forEach(function (folder) {
    var head = folder.querySelector('.folder-head');
    if (!head) return;
    var pinned = false;

    function setOpen(open) {
      folder.classList.toggle('is-open', open);
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    if (reduced) { pinned = true; setOpen(true); }

    head.addEventListener('click', function () {
      pinned = !pinned;
      setOpen(pinned);
    });
    if (fineHover && !reduced) {
      folder.addEventListener('mouseenter', function () { setOpen(true); });
      folder.addEventListener('mouseleave', function () { if (!pinned) setOpen(false); });
      head.addEventListener('focus', function () { setOpen(true); });
      folder.addEventListener('focusout', function (e) {
        if (!pinned && !folder.contains(e.relatedTarget)) setOpen(false);
      });
    }
  });
})();

// ── LANYARD DRAG + PENDULUM SWING ──
// Own vanilla physics: drag the ID card, the whole lanyard rotates from
// its top pivot and stretches a little; on release it swings back with
// damped pendulum motion, straps bending behind. Idle CSS sway and holo
// tilt resume once settled. Reduced motion: fully static.
(function initLanyard() {
  var badge = document.getElementById('heroCard');
  if (!badge) return;
  var sway = badge.querySelector('.id-sway');
  var card = badge.querySelector('.id-card');
  if (!sway || !card) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var MAX_ANGLE = 0.66;      // ~38 degrees
  var MAX_STRETCH = 70;      // px pull-down
  var angle = 0, stretch = 0;
  var vel = 0, stretchVel = 0;
  var dragging = false, rafId = null;
  var startPointerAngle = 0, startAngle = 0, startRadius = 0, startStretch = 0;
  var lastMoveT = 0, lastAngle = 0;
  var pivot = { x: 0, y: 0 };

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function render() {
    // angle > 0 means the card hangs to the RIGHT of the pivot (pointer
    // dragged right). CSS rotate() is clockwise, which swings a point
    // BELOW the top pivot to the left, so the sign must be negated for
    // the card to follow the pointer direction.
    sway.style.transform = 'rotate(' + (-angle * 180 / Math.PI).toFixed(2) + 'deg) translateY(' + stretch.toFixed(1) + 'px)';
    badge.style.setProperty('--strap-bend', clamp(-vel * 6, -7, 7).toFixed(2) + 'deg');
  }
  function settle() {
    cancelAnimationFrame(rafId); rafId = null;
    angle = 0; stretch = 0; vel = 0; stretchVel = 0;
    sway.style.transform = '';
    badge.style.removeProperty('--strap-bend');
    badge.classList.remove('is-swinging');
  }
  function swing() {
    // damped pendulum + stretch spring, ~60fps steps
    var acc = -0.028 * Math.sin(angle) - 0.018 * vel;
    vel += acc; angle += vel;
    stretchVel += (-0.09 * stretch - 0.14 * stretchVel);
    stretch += stretchVel;
    render();
    if (Math.abs(angle) < 0.0015 && Math.abs(vel) < 0.0015 && Math.abs(stretch) < 0.4) { settle(); return; }
    rafId = requestAnimationFrame(swing);
  }
  function pointerPolar(e) {
    var dx = e.clientX - pivot.x, dy = e.clientY - pivot.y;
    return { angle: Math.atan2(dx, Math.max(dy, 1)), radius: Math.hypot(dx, dy) };
  }

  card.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    var rect = sway.getBoundingClientRect();
    pivot = { x: rect.left + rect.width / 2, y: rect.top };
    var p = pointerPolar(e);
    startPointerAngle = p.angle; startAngle = angle;
    startRadius = p.radius; startStretch = stretch;
    lastAngle = angle; lastMoveT = performance.now(); vel = 0;
    dragging = true;
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    badge.classList.add('is-dragging');
    badge.classList.remove('is-swinging', 'is-tilting');
    try { card.setPointerCapture(e.pointerId); } catch (err) {}
    render();
  });

  card.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var p = pointerPolar(e);
    var now = performance.now();
    var next = clamp(startAngle + (p.angle - startPointerAngle), -MAX_ANGLE, MAX_ANGLE);
    var dt = Math.max(now - lastMoveT, 1);
    vel = clamp((next - lastAngle) / dt * 16.7, -0.14, 0.14);
    lastAngle = next; lastMoveT = now;
    angle = next;
    stretch = clamp(startStretch + (p.radius - startRadius), 0, MAX_STRETCH);
    render();
  });

  function release() {
    if (!dragging) return;
    dragging = false;
    badge.classList.remove('is-dragging');
    badge.classList.add('is-swinging');
    rafId = requestAnimationFrame(swing);
  }
  card.addEventListener('pointerup', release);
  card.addEventListener('pointercancel', release);
})();

// ── GOOEY NAV ──
// Own vanilla implementation: a pill blob morphs/slides to the hovered,
// focused or active nav link, with a few subtle particles. Desktop only;
// mobile menu and reduced motion keep the simple active-link style.
(function initGooeyNav() {
  var list = document.querySelector('.nav-links');
  var blob = list && list.querySelector('.gooey-blob');
  if (!list || !blob) return;
  var links = Array.prototype.slice.call(list.querySelectorAll('a'));
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = null;

  function desktop() { return window.innerWidth > 1100; }
  // Link rect relative to the nav list. (offsetLeft is relative to the
  // link's <li>, which is position:relative, so it cannot be used here.)
  function linkBox(link) {
    var listRect = list.getBoundingClientRect();
    var rect = link.getBoundingClientRect();
    return {
      left: rect.left - listRect.left,
      top: rect.top - listRect.top,
      width: rect.width,
      height: rect.height
    };
  }
  function particles(link) {
    if (reduced) return;
    var box = linkBox(link);
    for (var i = 0; i < 6; i++) {
      var dot = document.createElement('span');
      dot.className = 'gooey-particle';
      dot.style.left = (box.left + box.width / 2) + 'px';
      dot.style.top = (box.top + box.height / 2) + 'px';
      var ang = (Math.PI * 2 * i) / 6 + Math.random() * 0.6;
      var dist = 22 + Math.random() * 16;
      dot.style.setProperty('--px', (Math.cos(ang) * dist).toFixed(0) + 'px');
      dot.style.setProperty('--py', (Math.sin(ang) * dist * 0.6).toFixed(0) + 'px');
      list.appendChild(dot);
      setTimeout(function (d) { d.remove(); }, 650, dot);
    }
  }
  function moveTo(link, burst) {
    if (!link || !desktop()) { blob.classList.remove('is-visible'); return; }
    if (current !== link) {
      blob.classList.remove('is-morphing');
      void blob.offsetWidth; // restart squash
      blob.classList.add('is-morphing');
      if (burst) particles(link);
    }
    links.forEach(function (a) { a.classList.toggle('gooey-current', a === link); });
    current = link;
    var box = linkBox(link);
    blob.style.left = box.left + 'px';
    blob.style.top = box.top + 'px';
    blob.style.width = box.width + 'px';
    blob.style.height = box.height + 'px';
    blob.classList.add('is-visible');
  }
  function activeLink() {
    return list.querySelector('a.active-link') || links[0];
  }
  links.forEach(function (link) {
    link.addEventListener('mouseenter', function () { moveTo(link, true); });
    link.addEventListener('focus', function () { moveTo(link, false); });
    link.addEventListener('click', function () { moveTo(link, true); });
  });
  list.addEventListener('mouseleave', function () { moveTo(activeLink(), false); });
  list.addEventListener('focusout', function (e) {
    if (!list.contains(e.relatedTarget)) moveTo(activeLink(), false);
  });
  // follow active-section changes from the scroll handler
  var observer = new MutationObserver(function () {
    if (!list.matches(':hover') && !list.contains(document.activeElement)) moveTo(activeLink(), false);
  });
  links.forEach(function (a) { observer.observe(a, { attributes: true, attributeFilter: ['class'] }); });
  window.addEventListener('resize', function () { moveTo(current || activeLink(), false); }, { passive: true });
  // Initial placement after layout/fonts settle, so the blob starts
  // exactly behind the active link instead of at the list's top-left.
  function placeInitial() { moveTo(activeLink(), false); }
  requestAnimationFrame(placeInitial);
  window.addEventListener('load', placeInitial);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeInitial);
  placeInitial();
})();

/* Profile Card: 3D tilt + shine following pointer (Let's Connect) */
(function () {
  var card = document.getElementById('profileCard');
  if (!card) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;
  var raf = null, tx = 0, ty = 0, cx = 0, cy = 0, hovering = false;
  function loop() {
    cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
    card.style.setProperty('--pc-ry', (cx * 10).toFixed(2) + 'deg');
    card.style.setProperty('--pc-rx', (-cy * 10).toFixed(2) + 'deg');
    if (hovering || Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
      raf = requestAnimationFrame(loop);
    } else { raf = null; }
  }
  function start() { if (!raf) raf = requestAnimationFrame(loop); }
  card.addEventListener('pointermove', function (e) {
    var r = card.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    tx = px - 0.5; ty = py - 0.5; hovering = true;
    card.style.setProperty('--pc-x', (px * 100).toFixed(1) + '%');
    card.style.setProperty('--pc-y', (py * 100).toFixed(1) + '%');
    card.style.setProperty('--pc-shine', '1');
    start();
  });
  card.addEventListener('pointerleave', function () {
    hovering = false; tx = 0; ty = 0;
    card.style.setProperty('--pc-shine', '0');
    start();
  });
})();
