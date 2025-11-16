
// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
let isDarkMode = true;

themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('light-mode');
    
    if (isDarkMode) {
        document.documentElement.style.setProperty('--bg-primary', '#0a192f');
        document.documentElement.style.setProperty('--bg-secondary', '#112240');
        document.documentElement.style.setProperty('--text-primary', '#ffffff');
        document.documentElement.style.setProperty('--text-secondary', '#a8b2d1');
        document.documentElement.style.setProperty('--card-bg', '#1a2332');
    } else {
        document.documentElement.style.setProperty('--bg-primary', '#f5f5f5');
        document.documentElement.style.setProperty('--bg-secondary', '#ffffff');
        document.documentElement.style.setProperty('--text-primary', '#1a1a1a');
        document.documentElement.style.setProperty('--text-secondary', '#4a4a4a');
        document.documentElement.style.setProperty('--card-bg', '#ffffff');
    }
});

// Download CV Function
function downloadCV() {
    // Create a simple CV content (in a real scenario, you'd generate an actual PDF)
    const cvContent = `
Alex Thompson
Senior UX/UI Designer & Front-End Developer

WORK EXPERIENCE

Senior UX/UI Designer - TechCorp Inc. (2021 - Present)
Leading design systems and cross-functional teams to deliver user-centered solutions for enterprise applications.

Front-End Developer - Digital Solutions Ltd. (2018 - 2021)
Developed responsive web applications using React and TypeScript, focusing on performance and accessibility.

UI Designer - Creative Studio (2016 - 2018)
Designed intuitive interfaces for mobile and web applications, collaborated with developers to ensure pixel-perfect implementation.

EDUCATION

Master of Computer Science - University of Technology (2014 - 2016)
Specialized in Human-Computer Interaction and User Experience Design.

Bachelor of Design - Design Academy (2010 - 2014)
Focused on Visual Communication and Interactive Media Design.

CERTIFICATIONS
- Google UX Design Professional Certificate
- AWS Certified Cloud Practitioner
- Certified Scrum Master (CSM)
- Accessibility Specialist Certification

SKILLS
- Development: Proficient in React, TypeScript, and modern web technologies with 8+ years of experience.
- Design: Expert in UI/UX design, Figma, and creating intuitive user experiences.
- Performance: Focused on building fast, accessible, and scalable web applications.
- Collaboration: Strong team player with experience leading design systems and mentoring developers.
    `;
    
    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Alex_Thompson_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(10, 25, 47, 0.95)';
    } else {
        nav.style.background = 'rgba(10, 25, 47, 0.9)';
    }
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe skill cards and timeline items
document.addEventListener('DOMContentLoaded', () => {
    const skillCards = document.querySelectorAll('.skill-card');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const educationItems = document.querySelectorAll('.education-item, .cert-item');
    
    [...skillCards, ...timelineItems, ...educationItems].forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
});