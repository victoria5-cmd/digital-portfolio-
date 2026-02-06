// js/script.js
document.addEventListener('DOMContentLoaded', () => {

    // Dark mode toggle
    const toggleDarkMode = () => {
        document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    };

    // Attach to button (we'll call it from HTML)
    window.toggleDarkMode = toggleDarkMode;

    // Load saved theme
    if (localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert("✅ Message sent successfully! Tonny will reply soon.");
            this.reset();
        });
    }

    // Animate skill bars on scroll
    const animateSkills = () => {
        document.querySelectorAll('.skill-progress').forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 300);
        });
    };

    // Trigger skill animation when skills page is loaded
    if (window.location.pathname.includes('skills')) {
        setTimeout(animateSkills, 800);
    }
});