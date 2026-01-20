/**
 * Main Logic for CV Diego Sánchez León
 * Handles rendering, dark mode, and animations.
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderPersonalData();
    renderAchievements();
    renderSkills();
    renderTools();
    renderExperience();
    renderProjects();
    setupTheme();
    setupScrollReveal();
    setupNavbar();
    setupContactForm();
}

// 1. Personal Data Rendering
function renderPersonalData() {
    const p = cvData.personal;
    document.getElementById('hero-title').textContent = p.title;
    document.getElementById('hero-name').textContent = p.name;
    document.getElementById('hero-summary').textContent = p.summary;
    document.getElementById('hero-github').href = p.github;

    document.getElementById('about-text').textContent = p.aboutMe;

    document.getElementById('contact-email').textContent = p.email;
    document.getElementById('contact-phone').textContent = p.phone;
    document.getElementById('contact-linkedin').href = p.linkedin;

    // Set mailto in form if needed or link actions
}

// 2. Achievements Rendering
function renderAchievements() {
    const container = document.getElementById('achievements-container');
    cvData.achievements.forEach((ach, index) => {
        const card = document.createElement('div');
        card.className = 'achievement-card reveal';
        card.style.transitionDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="achievement-metric">${ach.metric}</div>
            <h3>${ach.title}</h3>
            <p>${ach.description}</p>
        `;
        container.appendChild(card);
    });
}

// 3. Skills Rendering
function renderSkills() {
    const container = document.getElementById('skills-container');
    cvData.skills.categories.forEach(cat => {
        const catDiv = document.createElement('div');
        catDiv.className = 'skill-category reveal';
        catDiv.innerHTML = `<h3>${cat.name}</h3>`;

        cat.items.forEach(skill => {
            const skillDiv = document.createElement('div');
            skillDiv.className = 'skill-item';

            // Map Level to percentage
            let percent = "50%";
            if (skill.level === "Avanzado") percent = "95%";
            if (skill.level === "Intermedio") percent = "75%";
            if (skill.level === "Básico") percent = "45%";

            skillDiv.innerHTML = `
                <div class="skill-header">
                    <span>${skill.name}</span>
                    <span>${skill.level}</span>
                </div>
                <div class="skill-bar">
                    <div class="skill-progress" style="width: ${percent}"></div>
                </div>
            `;
            catDiv.appendChild(skillDiv);
        });

        container.appendChild(catDiv);
    });
}

// 4. Tools Badges
function renderTools() {
    const container = document.getElementById('tools-container');
    cvData.skills.tools.forEach(tool => {
        const span = document.createElement('span');
        span.className = 'tool-badge';
        span.textContent = tool;
        container.appendChild(span);
    });
}

// 5. Experience Rendering
function renderExperience() {
    const container = document.getElementById('experience-container');
    cvData.experience.forEach((exp, index) => {
        const item = document.createElement('div');
        item.className = 'experience-item reveal';

        let bulletsHtml = exp.bullets.map(b => `<li>${b}</li>`).join('');

        item.innerHTML = `
            <div class="exp-header">
                <h3>${exp.role}</h3>
                <h4 style="color: var(--primary)">${exp.company}</h4>
                <div class="exp-meta">
                    <span><i class="far fa-calendar-alt"></i> ${exp.period}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${exp.location}</span>
                </div>
            </div>
            <ul class="exp-bullets">
                ${bulletsHtml}
            </ul>
        `;
        container.appendChild(item);
    });
}

// 6. Projects Rendering
function renderProjects() {
    const container = document.getElementById('projects-container');
    cvData.projects.forEach((proj, index) => {
        const card = document.createElement('div');
        card.className = 'project-card reveal';
        card.innerHTML = `
            <div>
                <span class="project-tag">${proj.tech}</span>
                <h3>${proj.title}</h3>
                <p>${proj.description}</p>
            </div>
            <div class="project-links">
                <a href="${proj.repo}" target="_blank"><i class="fab fa-github"></i> Repositorio</a>
                <a href="${proj.demo}" target="_blank"><i class="fas fa-external-link-alt"></i> Demo</a>
            </div>
        `;
        container.appendChild(card);
    });
}

// 7. Theme Setup
function setupTheme() {
    const toggle = document.getElementById('theme-toggle');
    const icon = toggle.querySelector('i');

    // Check localStorage
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');

        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
    });
}

// 8. Scroll Reveal
function setupScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const revealFunc = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        reveals.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealFunc);
    revealFunc(); // Run once for initial view
}

// 9. Navbar & Mobile Menu
function setupNavbar() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const backToTop = document.getElementById('back-to-top');

    mobileBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
        const icon = mobileBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    window.addEventListener('scroll', () => {
        // Back to top
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }

        // Active link highlighting
        const sections = document.querySelectorAll('section');
        const scrollPos = window.pageYOffset || document.documentElement.scrollTop;

        sections.forEach(sec => {
            if (scrollPos >= sec.offsetTop - 100 && scrollPos < sec.offsetTop + sec.offsetHeight - 100) {
                const id = sec.getAttribute('id');
                document.querySelectorAll('.nav-links a').forEach(a => {
                    a.classList.remove('active');
                    if (a.getAttribute('href') === `#${id}`) {
                        a.classList.add('active');
                    }
                });
            }
        });
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function toggleMenu() {
    const mobileNav = document.getElementById('mobile-nav');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const icon = mobileBtn.querySelector('i');
    mobileNav.classList.remove('open');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-times');
}

// 10. Contact Form (Mailto)
function setupContactForm() {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('form-name').value;
        const email = document.getElementById('form-email').value;
        const message = document.getElementById('form-message').value;

        const subject = `Contacto Web - ${name}`;
        const body = `Nombre: ${name}%0DEmail: ${email}%0D%0DMensaje:%0D${message}`;

        window.location.href = `mailto:${cvData.personal.email}?subject=${subject}&body=${body}`;

        alert('Se abrirá tu gestor de correo para enviar el mensaje. ¡Gracias!');
        form.reset();
    });
}
