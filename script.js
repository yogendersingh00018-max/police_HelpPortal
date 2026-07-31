/* ==========================================================================
   Police Help Portal - JavaScript Logic
   Includes form validation, mobile navigation, emergency triggers & scroll animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. MOBILE NAVIGATION HAMBURGER MENU TOGGLE
     ------------------------------------------------------------------------ */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    // Close mobile menu when any navigation link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. REPORT CRIME FORM SUBMISSION
     ------------------------------------------------------------------------ */
  const crimeForm = document.getElementById('crimeForm');

  if (crimeForm) {
    crimeForm.addEventListener('submit', (event) => {
      // Prevent default form re-load
      event.preventDefault();

      // Retrieve form values
      const fullName = document.getElementById('fullName').value.trim();
      const mobileNumber = document.getElementById('mobileNumber').value.trim();
      const crimeType = document.getElementById('crimeType').value;

      // Basic validation check
      if (!fullName || !mobileNumber || !crimeType) {
        alert('Please fill out all required fields.');
        return;
      }

      // Display required JavaScript Alert as per prompt specifications
      alert('Your complaint has been submitted successfully.');

      // Reset form fields after successful submission
      crimeForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     3. EMERGENCY CARDS - "CALL NOW" BUTTON HANDLERS
     ------------------------------------------------------------------------ */
  const callButtons = document.querySelectorAll('.btn-call');

  callButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      const serviceName = event.currentTarget.getAttribute('data-service') || 'Emergency Service';
      const number = event.currentTarget.getAttribute('data-number') || '112';
      
      // Simulate emergency call alert action
      alert(`Connecting call to ${serviceName} (${number})... Please stay calm.`);
    });
  });

  /* ------------------------------------------------------------------------
     4. CONTACT FORM SUBMISSION
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      
      const name = document.getElementById('contactName').value.trim();
      alert(`Thank you ${name || 'Citizen'}, your message has been sent to the police control room.`);
      
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     5. LOGIN FORM SUBMISSION (LOGIN PAGE)
     ------------------------------------------------------------------------ */
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const username = document.getElementById('username').value.trim();
      
      if (!username) {
        alert('Please enter your username.');
        return;
      }

      alert(`Welcome back, ${username}! Login successful.`);
      
      // Redirect back to main portal home page
      window.location.href = 'index.html';
    });
  }

  /* ------------------------------------------------------------------------
     6. FADE-IN SCROLL ANIMATIONS (INTERSECTION OBSERVER)
     ------------------------------------------------------------------------ */
  const fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });

    fadeElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    // Fallback for older browsers
    fadeElements.forEach(element => {
      element.classList.add('appear');
    });
  }

});
