// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const mobileThemeToggle = document.getElementById('mobileThemeToggle');
const themeIcon = themeToggle.querySelector('i');
const mobileThemeIcon = mobileThemeToggle.querySelector('i');

function toggleTheme() {
    document.body.classList.toggle('light-mode');
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('light-mode')) {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        mobileThemeIcon.classList.remove('fa-sun');
        mobileThemeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        mobileThemeIcon.classList.remove('fa-moon');
        mobileThemeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    }
}

themeToggle.addEventListener('click', toggleTheme);
mobileThemeToggle.addEventListener('click', toggleTheme);

// Set dark theme by default
if (!localStorage.getItem('theme') || localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    themeIcon.classList.add('fa-sun');
    mobileThemeIcon.classList.add('fa-sun');
} else {
    document.body.classList.add('light-mode');
    themeIcon.classList.add('fa-moon');
    mobileThemeIcon.classList.add('fa-moon');
}

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navLinks.classList.remove('active');
        }
    });
});

// Animate Skill Bars on Scroll
const skillBars = document.querySelectorAll('.skill-progress');

function animateSkillBars() {
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            bar.style.width = bar.getAttribute('data-width') + '%';
        }
    });
}

// Scroll Animation for Sections
function checkScroll() {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionVisible = 150;

        if (sectionTop < window.innerHeight - sectionVisible) {
            section.classList.add('visible');
        }
    });
}


// Form Submission with Formspree
document.querySelector('.contact-form').addEventListener('submit', async function (e) {
    e.preventDefault();
    
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    try {
        // Send data to Formspree
        const response = await fetch(this.action, {
            method: 'POST',
            body: new FormData(this),
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            // Success - show alert and reset form
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        } else {
            // Formspree error
            alert('Sorry, there was an error sending your message. Please try again.');
        }
    } catch (error) {
        // Network error
        alert('Network error. Please check your connection and try again.');
    } finally {
        // Reset button state
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('nav') && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
});

// Initial animations
window.addEventListener('load', () => {
    checkScroll();
    animateSkillBars();
});

window.addEventListener('scroll', () => {
    checkScroll();
    animateSkillBars();
});
// Most Reliable Certification Scroll - Add this to your existing JavaScript
function initReliableCertificationScroll() {
    const track = document.getElementById('certificationsTrack');
    if (!track) return;
    
    // Clone certificates for seamless loop
    const originalContent = track.innerHTML;
    track.innerHTML = originalContent + originalContent + originalContent;
    
    const cards = track.querySelectorAll('.certification-card');
    const cardWidth = cards[0].offsetWidth + 32; // width + margin (16px each side)
    const totalOriginalCards = 6; // You have 6 certificates
    
    let position = 0;
    let animationId;
    let isPaused = false;
    
    function animate() {
        if (isPaused) {
            animationId = requestAnimationFrame(animate);
            return;
        }
        
        position -= 1; // Adjust speed here (1 = slow, 2 = fast)
        
        // Reset position when we've scrolled one full set of original certificates
        if (position <= -cardWidth * totalOriginalCards) {
            position = 0;
        }
        
        track.style.transform = `translateX(${position}px)`;
        animationId = requestAnimationFrame(animate);
    }
    
    // Start animation
    animate();
    
    // Pause on hover
    const container = document.querySelector('.certifications-container');
    container.addEventListener('mouseenter', () => {
        isPaused = true;
    });
    
    container.addEventListener('mouseleave', () => {
        isPaused = false;
    });
    
    // Cleanup on page hide (for performance)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            isPaused = true;
        } else {
            isPaused = false;
        }
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initReliableCertificationScroll);

// Also initialize when page fully loads as backup
window.addEventListener('load', initReliableCertificationScroll);

 // Services section animation
 const servicesSection = document.getElementById('services');
 const serviceCards = document.querySelectorAll('.service-card');

 // Intersection Observer for services section
 const servicesObserver = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
         if (entry.isIntersecting) {
             entry.target.classList.add('visible');

             // Animate service cards with delay
             serviceCards.forEach((card, index) => {
                 setTimeout(() => {
                     card.style.opacity = '1';
                     card.style.transform = 'translateY(0)';
                 }, index * 200);
             });
         }
     });
 }, { threshold: 0.1 });

 servicesObserver.observe(servicesSection);

 // Initialize service cards with hidden state
 serviceCards.forEach(card => {
     card.style.opacity = '0';
     card.style.transform = 'translateY(30px)';
     card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
 });