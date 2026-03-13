// script.js

// Smooth scrolling for anchor links
const smoothScroll = document.querySelectorAll('a[href^="#"]');
smoothScroll.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Form validation for contact form
const form = document.querySelector('#contactForm');
form.addEventListener('submit', function(e) {
    let valid = true;
    const name = form.querySelector('input[name="name"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const message = form.querySelector('textarea[name="message"]').value;

    // Simple validation
    if (!name || !email || !message) {
        valid = false;
        alert('Please fill out all fields.');
    }

    if (valid) {
        // You can implement further processing here
        alert('Form submitted successfully!');
    } else {
        e.preventDefault();
    }
});

// Interactive elements for landing page (example: changing button color on hover)
const buttons = document.querySelectorAll('.interactive-button');
buttons.forEach(button => {
    button.addEventListener('mouseover', () => {
        button.style.backgroundColor = '#007BFF';
        button.style.color = '#FFF';
    });
    button.addEventListener('mouseout', () => {
        button.style.backgroundColor = '';
        button.style.color = '';
    });
});
