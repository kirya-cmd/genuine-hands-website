/* Genuine Hands – main site scripts */

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      toggle.setAttribute('aria-expanded', isOpen);
      toggle.textContent = isOpen ? '✕' : '☰';
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        toggle.textContent = '☰';
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Contact form → opens email client with pre-filled message
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value.trim();

      const body = encodeURIComponent(
        'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
      );
      const mailto = 'mailto:genuinehandsc@gmail.com?subject=' +
        encodeURIComponent(subject + ' – from website') +
        '&body=' + body;
      window.location.href = mailto;
    });
  }

  // Volunteer form – Email button
  const volunteerEmailBtn = document.getElementById('volunteerEmailBtn');
  if (volunteerEmailBtn) {
    volunteerEmailBtn.addEventListener('click', function () {
      const name = (document.getElementById('vname') || {}).value || '';
      const email = (document.getElementById('vemail') || {}).value || '';
      const phone = (document.getElementById('vphone') || {}).value || '';
      const country = (document.getElementById('vcountry') || {}).value || '';
      const duration = (document.getElementById('vduration') || {}).value || '';
      const skills = (document.getElementById('vskills') || {}).value || '';

      const body = encodeURIComponent(
        'Volunteer Interest Form\n\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Phone/WhatsApp: ' + phone + '\n' +
        'Country: ' + country + '\n' +
        'When: ' + duration + '\n\n' +
        'Skills / how I would like to help:\n' + skills
      );

      window.location.href =
        'mailto:genuinehandsc@gmail.com?subject=' +
        encodeURIComponent('Volunteer Interest – ' + name) +
        '&body=' + body;
    });
  }

  // Volunteer form – WhatsApp button
  const volunteerWhatsAppBtn = document.getElementById('volunteerWhatsAppBtn');
  if (volunteerWhatsAppBtn) {
    volunteerWhatsAppBtn.addEventListener('click', function () {
      const name = (document.getElementById('vname') || {}).value || '';
      const email = (document.getElementById('vemail') || {}).value || '';
      const phone = (document.getElementById('vphone') || {}).value || '';
      const country = (document.getElementById('vcountry') || {}).value || '';
      const duration = (document.getElementById('vduration') || {}).value || '';
      const skills = (document.getElementById('vskills') || {}).value || '';

      const text = encodeURIComponent(
        'Hello Genuine Hands,\n\nI would like to volunteer.\n\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Phone: ' + phone + '\n' +
        'Country: ' + country + '\n' +
        'When: ' + duration + '\n\n' +
        'Skills / interest:\n' + skills
      );

      window.open('https://wa.me/256772670204?text=' + text, '_blank');
    });
  }
});
