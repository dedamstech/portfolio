// This script provides simple interactivity for the entire website.

console.log("Dedams Tech Institute Portfolio website is running!");

// Highlight the active link in the navigation menu
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // Contact Form Submission Logic
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent the default form submission

            // Here you would typically send the form data to a server
            // For this example, we'll just simulate a successful submission.
            formStatus.style.color = 'green';
            formStatus.textContent = 'Thank you for your message! We will get back to you shortly.';
            contactForm.reset(); // Clear the form fields
        });
    }
});

// A function to check if an element is in the viewport, for potential scroll animations
const isElementInViewport = (el) => {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
};