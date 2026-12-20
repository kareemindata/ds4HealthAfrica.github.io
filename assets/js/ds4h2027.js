/*
 * DS4Health 2027 page script. No dependencies.
 *
 * TO OPEN A CALL: paste the Google Form link between the quotes below.
 * The matching card switches from "Opens soon" to "Open now" with a button.
 */
var DS4H_FORMS = {
  interest: '',   // Register your interest (workshop participants)
  ideathon: '',   // Ideathon sign-up
  lightning: ''   // Lightning talk submissions
};

(function () {
  // Solid navbar on scroll + mobile menu
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('nav-toggle');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('is-solid', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (toggle) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('.nav-links a').forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  // Open form cards that have a link
  document.querySelectorAll('[data-form]').forEach(function (card) {
    var url = DS4H_FORMS[card.getAttribute('data-form')];
    if (!url) return;
    var link = card.querySelector('[data-form-link]');
    var status = card.querySelector('[data-form-status]');
    if (link) { link.href = url; link.hidden = false; }
    if (status) { status.textContent = 'Open now'; status.className = 'chip chip-open'; }
  });

  // Mark DLI deadlines that have passed (deadline day counts as open)
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  document.querySelectorAll('[data-deadline]').forEach(function (li) {
    var d = new Date(li.getAttribute('data-deadline') + 'T23:59:59');
    if (d < today) {
      li.classList.add('is-closed');
      var chip = li.querySelector('[data-deadline-status]');
      if (chip) { chip.textContent = 'Closed'; chip.className = 'chip chip-tba'; }
    }
  });
})();
