/* ==========================================================================
   HOTEL AB PALACE - INTERACTIVE FRONT-END SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Sticky Header Scroll Handler ---
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // --- 2. Mobile Full-Screen Menu Toggle ---
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.innerHTML = isOpen ? '✕' : '☰';
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (menuToggle) menuToggle.innerHTML = '☰';
      });
    });
  }

  // --- 3. Scroll Rise Animation (IntersectionObserver, once: true) ---
  const riseElements = document.querySelectorAll('.scroll-rise');
  if ('IntersectionObserver' in window && riseElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    riseElements.forEach(el => observer.observe(el));
  } else {
    riseElements.forEach(el => el.classList.add('visible'));
  }

  // --- 4. Client-side WhatsApp Booking Form (book.html) ---
  const bookingForm = document.getElementById('whatsapp-booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('book-name').value.trim();
      const checkin = document.getElementById('book-checkin').value;
      const checkout = document.getElementById('book-checkout').value;
      const roomType = document.getElementById('book-room').value;
      const guests = document.getElementById('book-guests').value;
      const message = document.getElementById('book-message').value.trim();
      const errorEl = document.getElementById('form-error-msg');

      // Date Validation
      if (checkin && checkout && new Date(checkout) <= new Date(checkin)) {
        if (errorEl) {
          errorEl.textContent = 'Check-out date must be after check-in date.';
          errorEl.style.display = 'block';
        }
        return;
      }

      if (errorEl) errorEl.style.display = 'none';

      // Compose WhatsApp Message Template
      let msgText = `Booking enquiry — Hotel AB Palace\n`;
      msgText += `Name: ${name}\n`;
      msgText += `Check-in: ${checkin}\n`;
      msgText += `Check-out: ${checkout}\n`;
      msgText += `Room: ${roomType}\n`;
      msgText += `Guests: ${guests}`;
      if (message) {
        msgText += `\nMessage: ${message}`;
      }

      const encodedMsg = encodeURIComponent(msgText);
      const whatsappURL = `https://wa.me/919826644155?text=${encodedMsg}`;

      // Open WhatsApp deep link in new window
      window.open(whatsappURL, '_blank', 'noopener,noreferrer');
    });
  }

  // --- 5. Gallery Masonry & Lightbox (gallery.html) ---
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item-card');
  const lightboxModal = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        const cat = e.target.getAttribute('data-filter');
        galleryItems.forEach(item => {
          if (cat === 'all' || item.getAttribute('data-category') === cat) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  if (galleryItems.length > 0 && lightboxModal && lightboxImg) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightboxModal.classList.add('active');
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => lightboxModal.classList.remove('active'));
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        lightboxModal.classList.remove('active');
      }
    });
  }

});
