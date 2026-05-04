// Sticky Navbar Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 8%';
    } else {
        navbar.style.padding = '20px 8%';
    }
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Simple Animation on Scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});
function animateDashboard() {
    document.querySelectorAll('.counter').forEach(counter => {
        const value = Number(counter.dataset.value || counter.textContent.trim().replace(/[^0-9]/g, ''));
        let current = 0;
        const step = Math.max(1, Math.floor(value / 60));
        const interval = setInterval(() => {
            current += step;
            if (current >= value) {
                current = value;
                clearInterval(interval);
            }
            counter.textContent = current.toLocaleString('id');
        }, 16);
    });

    document.querySelectorAll('.chart-bar').forEach(bar => {
        const height = bar.dataset.height;
        if (height) {
            bar.style.setProperty('--bar-height', height + '%');
            if (bar.firstElementChild) {
                bar.firstElementChild.style.height = height + '%';
            }
        }
    });
}

if (document.querySelector('.dashboard-page')) {
    animateDashboard();
}
