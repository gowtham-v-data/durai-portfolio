const mobileToggle = document.querySelector('.mobile-toggle');
const sidenav = document.querySelector('.sidenav');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        sidenav.classList.toggle('active');
    });
}

const navDots = document.querySelectorAll('.nav-dot');

navDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = dot.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });

            if (sidenav.classList.contains('active')) {
                sidenav.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        }
    });
});

const sections = document.querySelectorAll('section');

function updateActiveNav() {
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navDots.forEach(dot => {
                dot.classList.remove('active');
                if (dot.getAttribute('href') === `#${sectionId}`) {
                    dot.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

const typingText = document.querySelector('.typing-text');
if (typingText) {
    const texts = ['Full Stack Developer', 'Data Analyst', 'Java Developer', 'Power BI Expert', 'Problem Solver'];

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentText.length) {
            setTimeout(() => isDeleting = true, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }

        const speed = isDeleting ? 50 : 100;
        setTimeout(type, speed);
    }

    setTimeout(type, 1000);
}

const skillBoxes = document.querySelectorAll('.skill-box');

const animateSkills = () => {
    skillBoxes.forEach(box => {
        const boxTop = box.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (boxTop < windowHeight * 0.8) {
            const progress = box.querySelector('.skill-progress');
            const targetWidth = progress.getAttribute('data-progress');
            progress.style.width = targetWidth + '%';
        }
    });
};

window.addEventListener('scroll', animateSkills);
animateSkills();

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fadeIn');
        }
    });
}, observerOptions);

sections.forEach(section => observer.observe(section));

const workItems = document.querySelectorAll('.work-item');
workItems.forEach(item => observer.observe(item));

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = formData.get('name') || contactForm.querySelector('input[type="text"]').value;
        const email = formData.get('email') || contactForm.querySelector('input[type="email"]').value;
        const message = formData.get('message') || contactForm.querySelector('textarea').value;

        if (name && email && message) {
            alert('Thank you for reaching out! I will get back to you soon. 🚀');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');

    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.2);
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

function addProjectsFromGitHub(projects) {
    const workContainer = document.getElementById('work-container');
    if (!workContainer) return;

    workContainer.innerHTML = '';

    projects.slice(0, 6).forEach((project, index) => {
                const icons = ['fa-laptop-code', 'fa-mobile-alt', 'fa-chart-line', 'fa-code', 'fa-rocket', 'fa-database'];
                const tags = ['Web App', 'Mobile', 'Dashboard', 'API', 'Full Stack', 'Tool'];

                const workItem = `
            <div class="work-item">
                <div class="work-image">
                    <div class="image-placeholder"><i class="fas ${icons[index % icons.length]}"></i></div>
                    <div class="work-overlay">
                        <a href="${project.html_url}" target="_blank" class="overlay-link">
                            <i class="fab fa-github"></i>
                        </a>
                        ${project.homepage ? `
                            <a href="${project.homepage}" target="_blank" class="overlay-link">
                                <i class="fas fa-external-link-alt"></i>
                            </a>
                        ` : ''}
                    </div>
                </div>
                <div class="work-info">
                    <span class="work-tag">${tags[index % tags.length]}</span>
                    <h3>${project.name}</h3>
                    <p>${project.description || 'No description available'}</p>
                </div>
            </div>
        `;
        
        workContainer.innerHTML += workItem;
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

const heroCards = document.querySelectorAll('.hero-card');
heroCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

console.log('🚀 Portfolio loaded successfully!');
console.log('Ready to add your GitHub projects!');

window.addProjectsFromGitHub = addProjectsFromGitHub;