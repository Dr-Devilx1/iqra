/**
 * Anti-Gravity Portfolio Logic
 * DYNAMIC CONTENT SYSTEM
 */

// 1. Data Definitions
const portfolioData = {
    skills: [
        { name: 'UI/UX Design', level: 95, icon: 'palette' },
        { name: 'JavaScript', level: 90, icon: 'code-2' },
        { name: 'Frontend Dev', level: 92, icon: 'layout' },
        { name: 'Motion Design', level: 85, icon: 'sparkles' },
        { name: 'AI Engineering', level: 80, icon: 'cpu' }
    ],
    projects: [
        {
            title: 'Neural Nexus',
            desc: 'A futuristic AI dashboards with zero-gravity interface elements.',
            tech: ['React', 'Three.js', 'GSAP'],
            link: '#',
            image: 'https://via.placeholder.com/600x400/0B0F1A/00F5FF?text=Neural+Nexus'
        },
        {
            title: 'Quantum Wallet',
            desc: 'Secure blockchain visualizer for digital assets.',
            tech: ['Web3', 'Vanilla JS', 'Canvas'],
            link: '#',
            image: 'https://via.placeholder.com/600x400/0B0F1A/8A2BE2?text=Quantum+Wallet'
        },
        {
            title: 'Star-Map OS',
            desc: 'Interactive 3D star navigation system built for web browsers.',
            tech: ['WebGL', 'CSS Grid', 'JS'],
            link: '#',
            image: 'https://via.placeholder.com/600x400/0B0F1A/00F5FF?text=Star-Map+OS'
        }
    ],
    education: [
        { title: 'Masters in Interaction Design', institution: 'Global Design Institute', year: '2022 - 2024', desc: 'Focus on Human-Computer Interaction and futuristic interfaces.' },
        { title: 'B.Sc. in Computer Science', institution: 'Tech University', year: '2018 - 2022', desc: 'Specialized in Algorithms and UI systems.' }
    ],
    services: [
        { title: 'Interface Design', desc: 'Creating smooth, glassmorphic interfaces that feel weightless.', icon: 'framer' },
        { title: 'Interactive Development', desc: 'Bringing designs to life with smooth animations and logic.', icon: 'zap' },
        { title: 'SEO Architecture', desc: 'Building high-performance, search-optimized web structures.', icon: 'search' }
    ],
    socials: [
        { name: 'GitHub', link: '#', icon: 'github' },
        { name: 'LinkedIn', link: '#', icon: 'linkedin' },
        { name: 'Twitter', link: '#', icon: 'twitter' }
    ]
};

// 2. DOM Rendering Functions
function initPortfolio() {
    renderSkills();
    renderProjects();
    renderEducation();
    renderServices();
    initCustomCursor();
    initScrollEffects();
    initParallax();
    renderSocials();

    // Initialize Lucide icons after dynamic content is added
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function renderSkills() {
    const container = document.getElementById('skills-orbit');
    if (!container) return;

    portfolioData.skills.forEach((skill, index) => {
        const bubble = document.createElement('div');
        bubble.className = 'skill-bubble glass-card';
        bubble.style.setProperty('--delay', `${index * 0.2}s`);
        bubble.innerHTML = `
            <i data-lucide="${skill.icon}" class="skill-icon"></i>
            <span class="skill-name">${skill.name}</span>
        `;
        container.appendChild(bubble);
    });
}

function renderProjects() {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    portfolioData.projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card glass-card';
        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-img">
            <h3>${project.title}</h3>
            <p>${project.desc}</p>
            <div class="tech-stack">
                ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            <a href="${project.link}" class="btn btn-secondary">Exploration</a>
        `;
        container.appendChild(card);
    });
}

function renderEducation() {
    const container = document.getElementById('education-timeline');
    if (!container) return;

    portfolioData.education.forEach(edu => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content glass-card">
                <h4>${edu.title}</h4>
                <p class="institution">${edu.institution} | ${edu.year}</p>
                <p>${edu.desc}</p>
            </div>
        `;
        container.appendChild(item);
    });
}

function renderServices() {
    const container = document.getElementById('services-grid');
    if (!container) return;

    portfolioData.services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card glass-card';
        card.innerHTML = `
            <div class="service-icon"><i data-lucide="${service.icon}"></i></div>
            <h3>${service.title}</h3>
            <p>${service.desc}</p>
        `;
        container.appendChild(card);
    });
}

function renderSocials() {
    const container = document.querySelector('.social-links');
    if (!container) return;

    portfolioData.socials.forEach(social => {
        const link = document.createElement('a');
        link.href = social.link;
        link.className = 'social-icon';
        link.style.margin = '0 10px';
        link.innerHTML = `<i data-lucide="${social.icon}"></i>`;
        container.appendChild(link);
    });
}

// 3. UX Interactions
function initCustomCursor() {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        follower.style.left = e.clientX + 'px';
        follower.style.top = e.clientY + 'px';
    });

    document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.borderColor = 'var(--accent-secondary)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = 'var(--accent-primary)';
        });
    });
}

function initScrollEffects() {
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Reveal on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

function initParallax() {
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;

        document.querySelectorAll('.floating').forEach(el => {
            el.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
}

// Background Particles
function initParticles() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    for (let i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            speedX: Math.random() * 0.5 - 0.25,
            speedY: Math.random() * 0.5 - 0.25
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(0, 245, 255, 0.5)';
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            if (p.x > canvas.width) p.x = 0;
            if (p.y > canvas.height) p.y = 0;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

window.addEventListener('DOMContentLoaded', () => {
    initPortfolio();
    initParticles();
});
