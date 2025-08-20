'use strict';

/* Toggle helper */
const elementToggleFunc = (elem) => elem.classList.toggle('active');

/* Sidebar */
const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');
if (sidebarBtn) sidebarBtn.addEventListener('click', () => elementToggleFunc(sidebar));

/* Testimonials modal (kept for compatibility) */
const modalContainer = document.querySelector('[data-modal-container]');
const modalCloseBtn = document.querySelector('[data-modal-close-btn]');
const overlay = document.querySelector('[data-overlay]');
const testimonialsModalFunc = () => {
  if (!modalContainer || !overlay) return;
  modalContainer.classList.toggle('active');
  overlay.classList.toggle('active');
};
if (modalCloseBtn) modalCloseBtn.addEventListener('click', testimonialsModalFunc);
if (overlay) overlay.addEventListener('click', testimonialsModalFunc);

/* Contact form enable/disable */
const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');
if (form && formInputs && formBtn) {
  formInputs.forEach(inp => {
    inp.addEventListener('input', () => {
      if (form.checkValidity()) formBtn.removeAttribute('disabled');
      else formBtn.setAttribute('disabled', '');
    });
  });
}

/* Page navigation */
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');
navigationLinks.forEach((btn) => {
  btn.addEventListener('click', function () {
    const target = this.textContent.trim().toLowerCase();
    pages.forEach((page, idx) => {
      const isActive = page.dataset.page === target;
      page.classList.toggle('active', isActive);
      navigationLinks[idx].classList.toggle('active', isActive);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

/* Typing effect for hero subtitle */
(function typingEffect(){
  const target = document.getElementById('typeTarget');
  if (!target) return;
  const phrases = [
    'Java Developer',
    'Spring Boot Enthusiast',
    'Backend Developer',
    'API & SQL Builder'
  ];
  let p = 0, i = 0, deleting = false;

  function tick(){
    const full = phrases[p];
    if (!deleting) {
      target.textContent = full.slice(0, ++i);
      if (i === full.length) { deleting = true; setTimeout(tick, 1200); return; }
    } else {
      target.textContent = full.slice(0, --i);
      if (i === 0) { deleting = false; p = (p + 1) % phrases.length; }
    }
    setTimeout(tick, deleting ? 60 : 90);
  }
  tick();
})();

/* Project modal data (FIXED relative image paths) */
const projectData = {
  quizApp: {
    title: 'QuizApp',
    image: './assets/images/QuizAppPng.png',
    description: 'Spring Boot-based quiz platform with REST APIs for creating, retrieving, and submitting quizzes.',
    tech: 'Java, Spring Boot, MySQL, Feign Client',
    link: 'https://github.com/CharanLucky1829/quizapp'
  },
  taskManager: {
    title: 'Task Manager',
    image: './assets/images/TaskManagerPng.png',
    description: 'To-do & task tracking web app with auth and persistent storage.',
    tech: 'Java, Spring Boot, Thymeleaf, PostgreSQL',
    link: 'https://github.com/yourusername/taskmanager'
  },
  WebScrapper: {
    title: 'Web Scrapper',
    image: './assets/images/WebScrapperPng.png',
    description: 'Scrapes websites to collect structured data for analysis.',
    tech: 'Java, JSoup, Spring Boot',
    link: 'https://github.com/yourusername/webscrapper'
  },
  DVSUEB: {
    title: 'Decentralized Voting System Using Ethereum Blockchain',
    image: './assets/images/DVSUEBPng.png',
    description: 'Secure, transparent voting leveraging smart contracts on Ethereum.',
    tech: 'Solidity, Web3.js, JavaScript, Ethereum',
    link: 'https://github.com/yourusername/DVSUEB'
  },
  BugTracker: {
  title: 'Bug Tracker',
  image: './assests/images/BugtrackerSS.png',
  description: 'Track and manage software issues with roles and workflows.',
  tech: 'Java, Spring Boot, MySQL',
  link: 'https://github.com/CharanLucky1829/bug-tracker'
},
  CWWS: {
    title: 'Contractor Workers Wages Sheet',
    image: './assets/images/CWWSpng.png',
    description: 'Manage wages, attendance, and payouts for contractors.',
    tech: 'Java, Spring Boot, MySQL',
    link: 'https://github.com/yourusername/cwws'
  }
};

window.openModal = function (projectKey) {
  const project = projectData[projectKey];
  if (!project) return;
  document.getElementById('modalTitle').innerText = project.title;
  document.getElementById('modalImage').src = project.image;
  document.getElementById('modalDescription').innerText = project.description;
  document.getElementById('modalTech').innerText = project.tech;
  document.getElementById('modalLink').href = project.link;
  document.getElementById('projectModal').style.display = 'block';
};

window.closeModal = function () {
  document.getElementById('projectModal').style.display = 'none';
};


function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll("article").forEach(sec => sec.classList.remove("active"));

  // Show clicked section
  document.getElementById(sectionId).classList.add("active");

  // Update navbar active link
  document.querySelectorAll(".navbar-link").forEach(link => link.classList.remove("active"));
  const clickedLink = document.querySelector(`[onclick="showSection('${sectionId}')"]`);
  if (clickedLink) {
    clickedLink.classList.add("active");
  }
}


