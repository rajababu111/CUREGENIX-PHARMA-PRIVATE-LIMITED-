
// MOBILE NAVIGATION

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');

    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.textContent = isOpen ? '×' : '☰';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');

      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = '☰';
    });
  });
}


// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('visible');

        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {
  revealElements.forEach(element => {
    element.classList.add('visible');
  });
}


// CONTACT FORM

const contactForm = document.getElementById('contactForm');

if (contactForm) {

  contactForm.addEventListener('submit', event => {

    event.preventDefault();

    const data = new FormData(contactForm);

    // ADD YOUR OFFICIAL COMPANY EMAIL HERE
    const companyEmail = 'YOUR-OFFICIAL-EMAIL@example.com';

    if (companyEmail.includes('YOUR-OFFICIAL-EMAIL')) {
      alert(
        'Please add your official company email in script.js first.'
      );
      return;
    }

    const subject = encodeURIComponent(
      'Website Enquiry - ' + (data.get('name') || 'New Enquiry')
    );

    const body = encodeURIComponent(

      'Name: ' + data.get('name') +

      '\nCompany: ' + data.get('company') +

      '\nEmail: ' + data.get('email') +

      '\nPhone: ' + data.get('phone') +

      '\n\nMessage:\n' + data.get('message')

    );

    window.location.href =
      `mailto:${companyEmail}?subject=${subject}&body=${body}`;

  });

}
