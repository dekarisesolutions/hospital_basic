/**
 * ==========================================================================
 * SHIVA JI CLINIC - INTERACTIVE JAVASCRIPT & JQUERY ENGINE
 * Package: Basic Website (₹9,999) | Responsive Healthcare UI/UX
 * ==========================================================================
 */

$(document).ready(function () {
  'use strict';

  /* ==========================================================================
     1. ACTIVE NAVIGATION LINK HIGHLIGHTING
     ========================================================================== */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  $('.navbar-nav .nav-link').each(function () {
    const linkHref = $(this).attr('href');
    if (linkHref === currentPath || (currentPath === '' && linkHref === 'index.html')) {
      $(this).addClass('active');
    } else {
      $(this).removeClass('active');
    }
  });

  /* ==========================================================================
     2. STICKY NAVBAR & SCROLL-TO-TOP BUTTON
     ========================================================================== */
  $(window).on('scroll', function () {
    const scrollPos = $(window).scrollTop();
    if (scrollPos > 40) {
      $('.navbar-clinic').addClass('sticky-nav');
      $('#scrollTopBtn').addClass('show');
    } else {
      $('.navbar-clinic').removeClass('sticky-nav');
      $('#scrollTopBtn').removeClass('show');
    }
  });

  $('#scrollTopBtn').on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 500);
  });

  /* ==========================================================================
     3. AOS-LIKE INTERSECTION OBSERVER SCROLL ANIMATIONS
     ========================================================================== */
  if ('IntersectionObserver' in window) {
    const animateObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            $(entry.target).addClass('animated');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    $('[data-animate]').each(function () {
      animateObserver.observe(this);
    });
  } else {
    // Fallback for older browsers
    $('[data-animate]').addClass('animated');
  }

  /* ==========================================================================
     4. ANIMATED STATISTICS COUNTER ON SCROLL
     ========================================================================== */
  let counterAnimated = false;
  function runCounters() {
    if (counterAnimated) return;
    const $counterSection = $('.counter-section');
    if ($counterSection.length === 0) return;

    const sectionTop = $counterSection.offset().top - window.innerHeight + 100;
    if ($(window).scrollTop() > sectionTop) {
      counterAnimated = true;
      $('.counter-num').each(function () {
        const $this = $(this);
        const targetValue = parseInt($this.attr('data-count'), 10);
        const suffix = $this.attr('data-suffix') || '';

        $({ countNum: 0 }).animate(
          { countNum: targetValue },
          {
            duration: 2000,
            easing: 'swing',
            step: function () {
              $this.text(Math.floor(this.countNum).toLocaleString() + suffix);
            },
            complete: function () {
              $this.text(targetValue.toLocaleString() + suffix);
            }
          }
        );
      });
    }
  }

  $(window).on('scroll', runCounters);
  runCounters(); // Run immediately if already in view

  /* ==========================================================================
     5. DOCTOR SPECIALTY FILTERING (DOCTORS.HTML)
     ========================================================================== */
  $('.filter-btn').on('click', function () {
    const filterValue = $(this).attr('data-filter');

    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    if (filterValue === 'all') {
      $('.doctor-card-item').fadeIn(350);
    } else {
      $('.doctor-card-item').each(function () {
        const docSpecialty = $(this).attr('data-specialty');
        if (docSpecialty === filterValue) {
          $(this).fadeIn(350);
        } else {
          $(this).fadeOut(200);
        }
      });
    }
  });

  /* ==========================================================================
     6. INTERACTIVE APPOINTMENT MODAL (PRE-FILL DOCTOR / SERVICE)
     ========================================================================== */
  $(document).on('click', '[data-book-doctor]', function () {
    const doctorName = $(this).attr('data-book-doctor');
    const specialty = $(this).attr('data-book-specialty') || 'General Medicine';
    $('#modalDoctorSelect').val(doctorName);
    $('#modalDepartmentSelect').val(specialty);
  });

  $(document).on('click', '[data-book-service]', function () {
    const serviceName = $(this).attr('data-book-service');
    $('#modalDepartmentSelect').val(serviceName);
  });

  // Appointment Form Submission Handler
  $('#appointmentBookingForm').on('submit', function (e) {
    e.preventDefault();

    const name = $('#patientName').val().trim();
    const phone = $('#patientPhone').val().trim();
    const doctor = $('#modalDoctorSelect').val();
    const date = $('#appointmentDate').val();

    if (!name || !phone || !date) {
      showToastAlert('Please fill in all required patient details.', 'danger');
      return;
    }

    // Hide booking modal and display success confirmation modal
    const bookModalEl = document.getElementById('appointmentModal');
    const bookModal = bootstrap.Modal.getInstance(bookModalEl);
    if (bookModal) bookModal.hide();

    $('#confirmPatientName').text(name);
    $('#confirmDoctorName').text(doctor || 'General Physician');
    $('#confirmApptDate').text(date);

    const successModal = new bootstrap.Modal(document.getElementById('appointmentSuccessModal'));
    successModal.show();

    // Reset Form
    this.reset();
  });

  /* ==========================================================================
     7. CONTACT & INQUIRY FORM VALIDATION
     ========================================================================== */
  $('#contactClinicForm').on('submit', function (e) {
    e.preventDefault();

    const name = $('#contactName').val().trim();
    const phone = $('#contactPhone').val().trim();
    const message = $('#contactMessage').val().trim();

    if (!name || !phone || !message) {
      showToastAlert('Please provide your name, phone number, and message.', 'danger');
      return;
    }

    showToastAlert('Thank you! Your message has been sent successfully. Our clinic staff will call you shortly.', 'success');
    this.reset();
  });

  /* Helper function to display custom alert toast */
  function showToastAlert(message, type = 'success') {
    const toastHtml = `
      <div class="toast align-items-center text-bg-${type} border-0 show" role="alert" aria-live="assertive" aria-atomic="true" style="position: fixed; bottom: 30px; left: 30px; z-index: 9999; min-width: 300px; box-shadow: 0 10px 25px rgba(0,0,0,0.25);">
        <div class="d-flex">
          <div class="toast-body fw-medium">
            ${message}
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
      </div>
    `;

    const $toast = $(toastHtml).appendTo('body');
    setTimeout(() => {
      $toast.fadeOut(400, function () {
        $(this).remove();
      });
    }, 4500);
  }
});
