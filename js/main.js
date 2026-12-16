/* =========================================================
   Portfolio Alice OUEDRAOGO — main.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Menu mobile ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  /* ---------- Header au scroll ---------- */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });

  /* ---------- Lien actif ---------- */
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const observerNav = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(section => observerNav.observe(section));

  /* ---------- Reveal ---------- */
  const revealElements = document.querySelectorAll(
    '.section, .stat, .card, .skill-block, .timeline-item, .cert-card'
  );
  revealElements.forEach(el => el.classList.add('reveal'));

  const observerReveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observerReveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => observerReveal.observe(el));

  /* ---------- Barre de progression scroll ---------- */
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  });

  /* ---------- Halo souris sur cartes ---------- */
  const glowCards = document.querySelectorAll('.card, .cert-card, .skill-block, .stat');
  glowCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x}%`);
      card.style.setProperty('--my', `${y}%`);
    });
  });

  /* ---------- Compteurs animés ---------- */
  const statNums = document.querySelectorAll('.stat-num');

  const animateCounter = el => {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return;

    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    const duration = 900;
    const start = performance.now();

    const step = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const statObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(num => statObserver.observe(num));

  /* =========================================================
     TRADUCTION FR / EN — synchronisée avec l'ordre du HTML
     ========================================================= */
  const translations = {
    fr: {
      "nav.about": "À propos",
      "nav.education": "Formation",
      "nav.experience": "Expérience",
      "nav.skills": "Compétences",
      "nav.certifications": "Certifications",
      "nav.projects": "Projets",
      "nav.contact": "Contact",

      "hero.eyebrow": "Portfolio Professionnel",
      "hero.subtitle": "Développeuse · Analyste de données · Science de données",
      "hero.quote": "« Donner du sens aux données, transformer l’intelligence en solutions et créer de l’impact numérique. »",
      "hero.btnProjects": "Voir mes projets",
      "hero.btnCV": "📄 Télécharger mon CV",

      "about.label": "Qui suis-je",
      "about.title": "À propos de moi",
      "about.lead": "Titulaire d’une <strong>Licence en Informatique, option Analyse de données (UVBF)</strong> de l’Université Virtuelle du Burkina Faso, je réunis une triple compétence en <strong>développement web</strong>, <strong>analyse de données</strong> et <strong>science des données</strong>. Passionnée par l’intelligence artificielle, le machine learning et le deep learning, je conçois des solutions numériques innovantes pour collecter, structurer, analyser et prédire à partir des données. Mon objectif : digitaliser les processus, innover et mettre la puissance de la data au service de la prise de décision.",

      "stats.1": "Licence en Informatique",
      "stats.2": "Projets réalisés / en cours",
      "stats.3": "Technologies maîtrisées",
      "stats.4": "Stages professionnels",

      "edu.label": "Parcours académique",
      "edu.title": "Formation",
      "edu.1.title": "Formation en collecte de données avec KoboToolbox",
      "edu.1.school": "Formation e-learning — Niger",
      "edu.2.title": "Formation en analyse de données avec R",
      "edu.2.school": "Formation e-learning — Niger",
      "edu.3.title": "Licence en Génie Logiciel — Option Analyse de données",
      "edu.3.school": "Université Virtuelle du Burkina Faso (UVBF)",
      "edu.4.title": "Baccalauréat série D",
      "edu.4.school": "Burkina Faso",

      "exp.label": "Parcours professionnel",
      "exp.title": "Expérience Professionnelle",
      "exp.1.role": "Stagiaire",
      "exp.1.company": "ANSSEAT · Mai 2026 – Août 2026",
      "exp.1.task1": "Participation à des projets de traitement et d’analyse de données.",
      "exp.1.task2": "Contribution au développement de solutions numériques internes.",
      "exp.1.task3": "Rédaction de documentation technique et reporting.",
      "exp.2.role": "Stagiaire en ligne",
      "exp.2.company": "Neerelab Technology · Février 2026 – Juillet 2026",
      "exp.2.task1": "Développement web et intégration de fonctionnalités.",
      "exp.2.task2": "Développement des API.",
      "exp.2.task3": "Travail collaboratif à distance avec une équipe tech.",
      "exp.2.task4": "Utilisation de Git et des bonnes pratiques de versioning.",

      "skills.label": "Savoir-faire",
      "skills.title": "Compétences",
      "skills.1.title": "💻 Développement",
      "skills.2.title": "📊 Data & Intelligence Artificielle",
      "skills.2.item1": "SQL, Pandas, Excel, Power BI",
      "skills.2.item2": "Machine Learning & Deep Learning",
      "skills.2.item3": "Intelligence Artificielle appliquée",
      "skills.2.item4": "PostgreSQL, MongoDB",
      "skills.3.title": "🛠️ Outils",
      "skills.4.title": "🌍 Langues",
      "skills.4.item1": "Français — Courant",
      "skills.4.item2": "Anglais — Écrit",

      "cert.label": "Preuves & validations",
      "cert.title": "Certifications & Formations",
      "cert.1.title": "Licence UVBF — Génie Logiciel",
      "cert.1.desc": "Option Analyse de données — Université Virtuelle du Burkina Faso",
      "cert.2.title": "Formation en analyse de données avec R",
      "cert.2.desc": "Certificat de formation en analyse de données avec R.",
      "cert.2.btn": "📄 Télécharger mon certificat R",
      "cert.3.title": "Formation en collecte de données avec KoboToolbox",
      "cert.3.desc": "Certificat de formation en collecte de données avec KoboToolbox.",
      "cert.3.btn": "📄 Télécharger mon certificat KoboToolbox",

      "proj.label": "Travaux & Réalisations",
      "proj.title": "Projets & Recherche",
      "proj.1.tag": "Développement Web",
      "proj.1.title": "ARIGATO — Système de gestion",
      "proj.1.desc": "Conception et développement d’un site web complet de gestion permettant de centraliser et d’automatiser les processus métier.",
      "proj.2.tag": "Développement Web",
      "proj.2.title": "Suivi des activités par année",
      "proj.2.desc": "Application web de suivi et d’organisation d’activités annuelles avec visualisation et structuration des données.",
      "proj.3.tag": "IA · NLP",
      "proj.3.title": "Chatbot médical intelligent",
      "proj.3.desc": "Développement d’un assistant conversationnel permettant d’identifier une maladie probable à partir de la description des symptômes par l’utilisateur.",
      "proj.4.tag": "Deep Learning · Vision",
      "proj.4.title": "Détection d’images manipulées ou générées par IA",
      "proj.4.desc": "Système intelligent de détection automatique d’images falsifiées ou synthétiques à l’aide de modèles de deep learning.",

      "contact.title": "Me contacter",
      "contact.desc": "Disponible pour échanger sur des thématiques en lien avec mes centres d’intérêts.",
      "contact.cv": "📄 Télécharger mon CV",

      "footer.text": "© 2026 Alice OUEDRAOGO — Tous droits réservés."
    },

    en: {
      "nav.about": "About",
      "nav.education": "Education",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.certifications": "Certifications",
      "nav.projects": "Projects",
      "nav.contact": "Contact",

      "hero.eyebrow": "Professional Portfolio",
      "hero.subtitle": "Developer · Data Analyst · Data Scientist",
      "hero.quote": "“Turning data into meaning, intelligence into solutions, and creating digital impact.”",
      "hero.btnProjects": "View my projects",
      "hero.btnCV": "📄 Download my CV",

      "about.label": "Who am I",
      "about.title": "About me",
      "about.lead": "Holder of a <strong>Bachelor’s degree in Computer Science, Data Analysis track (UVBF)</strong> from Université Virtuelle du Burkina Faso, I combine a triple expertise in <strong>web development</strong>, <strong>data analysis</strong>, and <strong>data science</strong>. Passionate about artificial intelligence, machine learning, and deep learning, I design innovative digital solutions to collect, structure, analyze, and predict from data. My goal: digitalize processes, innovate, and leverage the power of data for decision-making.",

      "stats.1": "Degree in Computer Science",
      "stats.2": "Projects completed / ongoing",
      "stats.3": "Technologies mastered",
      "stats.4": "Professional internships",

      "edu.label": "Academic background",
      "edu.title": "Education",
      "edu.1.title": "Data Collection Training with KoboToolbox",
      "edu.1.school": "E-learning training — Niger",
      "edu.2.title": "Data Analysis Training with R",
      "edu.2.school": "E-learning training — Niger",
      "edu.3.title": "Bachelor’s in Software Engineering — Data Analysis track",
      "edu.3.school": "Université Virtuelle du Burkina Faso (UVBF)",
      "edu.4.title": "Scientific Baccalaureate (Series D)",
      "edu.4.school": "Burkina Faso",

      "exp.label": "Professional background",
      "exp.title": "Professional Experience",
      "exp.1.role": "Intern",
      "exp.1.company": "ANSSEAT · May 2026 – August 2026",
      "exp.1.task1": "Participated in data processing and analysis projects.",
      "exp.1.task2": "Contributed to the development of internal digital solutions.",
      "exp.1.task3": "Wrote technical documentation and reports.",
      "exp.2.role": "Remote Intern",
      "exp.2.company": "Neerelab Technology · February 2026 – July 2026",
      "exp.2.task1": "Web development and feature integration.",
      "exp.2.task2": "API development.",
      "exp.2.task3": "Remote collaboration with a tech team.",
      "exp.2.task4": "Used Git and versioning best practices.",

      "skills.label": "Expertise",
      "skills.title": "Skills",
      "skills.1.title": "💻 Development",
      "skills.2.title": "📊 Data & Artificial Intelligence",
      "skills.2.item1": "SQL, Pandas, Excel, Power BI",
      "skills.2.item2": "Machine Learning & Deep Learning",
      "skills.2.item3": "Applied Artificial Intelligence",
      "skills.2.item4": "PostgreSQL, MongoDB",
      "skills.3.title": "🛠️ Tools",
      "skills.4.title": "🌍 Languages",
      "skills.4.item1": "French — Fluent",
      "skills.4.item2": "English — Written",

      "cert.label": "Proof & validation",
      "cert.title": "Certifications & Training",
      "cert.1.title": "UVBF Degree — Software Engineering",
      "cert.1.desc": "Data Analysis track — Université Virtuelle du Burkina Faso",
      "cert.2.title": "Data Analysis Training with R",
      "cert.2.desc": "Certificate of training in data analysis with R.",
      "cert.2.btn": "📄 Download my R certificate",
      "cert.3.title": "Data Collection Training with KoboToolbox",
      "cert.3.desc": "Certificate of training in data collection with KoboToolbox.",
      "cert.3.btn": "📄 Download my KoboToolbox certificate",

      "proj.label": "Work & Achievements",
      "proj.title": "Projects & Research",
      "proj.1.tag": "Web Development",
      "proj.1.title": "ARIGATO — Management System",
      "proj.1.desc": "Design and development of a complete management website to centralize and automate business processes.",
      "proj.2.tag": "Web Development",
      "proj.2.title": "Yearly Activity Tracking",
      "proj.2.desc": "Web application to track and organize annual activities with data visualization and structuring.",
      "proj.3.tag": "AI · NLP",
      "proj.3.title": "Intelligent Medical Chatbot",
      "proj.3.desc": "Development of a conversational assistant that identifies a likely disease from the user’s symptom description.",
      "proj.4.tag": "Deep Learning · Vision",
      "proj.4.title": "AI-Manipulated or Generated Image Detection",
      "proj.4.desc": "Intelligent system for automatically detecting falsified or synthetic images using deep learning models.",

      "contact.title": "Contact me",
      "contact.desc": "Available to discuss topics related to my areas of interest.",
      "contact.cv": "📄 Download my CV",

      "footer.text": "© 2026 Alice OUEDRAOGO — All rights reserved."
    }
  };

  const langButtons = document.querySelectorAll('.lang-btn');
  const metaDesc = document.querySelector('meta[name="description"]');

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.fr;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.documentElement.lang = lang;

    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        lang === 'en'
          ? "Portfolio of Alice OUEDRAOGO, Developer, Data Analyst and Data Scientist."
          : "Portfolio d'Alice OUEDRAOGO, Développeuse, Analyste de données et Science de données."
      );
    }

    langButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    localStorage.setItem('portfolio-lang', lang);
  }

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  const savedLang = localStorage.getItem('portfolio-lang') || 'fr';
  applyLanguage(savedLang);

});