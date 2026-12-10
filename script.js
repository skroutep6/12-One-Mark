// Mobile menu toggle functionality
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking nav links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Enrollment form submission handler
const enrollmentForm = document.getElementById('enrollmentForm');

if (enrollmentForm) {
    enrollmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const course = document.getElementById('courseSelect').value;
        const message = document.getElementById('message').value.trim();

        if (!name || !phone || !course) {
            alert('Please fill in all required fields.');
            return;
        }

        // Success feedback (can be replaced with a backend fetch call or WhatsApp redirect)
        alert(`Thank you, ${name}! Your inquiry for ${course} has been successfully submitted. Sasikumar's team at Route P6 will get in touch with you shortly.`);
        
        enrollmentForm.reset();
    });
}