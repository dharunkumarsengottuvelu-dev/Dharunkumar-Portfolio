// script.js

document.addEventListener('DOMContentLoaded', () => {

    // ========== 1. Skill Bar Animation ==========
    const skillProgressBars = document.querySelectorAll('.skill-progress');

    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight)
        );
    }

    // Animate skills when they come into view
    function animateSkills() {
        skillProgressBars.forEach(bar => {
            if (isInViewport(bar) && !bar.classList.contains('animated')) {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress;
                bar.classList.add('animated'); // prevent re-animation
            }
        });
    }

    // Initial check in case skills are already visible
    animateSkills();

    // Animate on scroll
    window.addEventListener('scroll', animateSkills);

    // ========== 2. Smooth Scroll for Navbar Links ==========
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ========== 3. Navbar Active Link on Scroll ==========
    const sections = document.querySelectorAll('section');

    function updateActiveNav() {
        let index = sections.length;

        while(--index && window.scrollY + 50 < sections[index].offsetTop) {}
        
        navLinks.forEach(link => link.classList.remove('active'));
        if(navLinks[index]) {
            navLinks[index].classList.add('active');
        }
    }

    window.addEventListener('scroll', updateActiveNav);

});
