// Mobile navigation toggle
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-header nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Contact form -> Google Sheet (unchanged endpoint and behavior)
(function () {
  var scriptURL = 'https://script.google.com/macros/s/AKfycbxlOjo8Sn1xsJAi2hRdN3YojUuNKivQO_3MeylTMyBpXeqT20nLJDbrjmHQIlRzDmsb/exec';
  var form = document.forms['submit-to-google-sheet'];
  var msg = document.getElementById('msg');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    msg.textContent = 'Sending...';

    // Apps Script web apps answer with a redirect that browsers block under
    // CORS; "no-cors" still delivers the POST, and the response is opaque.
    fetch(scriptURL, { method: 'POST', mode: 'no-cors', body: new FormData(form) })
      .then(function () {
        msg.textContent = 'Message sent successfully';
        form.reset();
      })
      .catch(function (error) {
        console.error('Error!', error.message);
        msg.textContent = 'Sorry, the message could not be sent. Please email me directly at jhapappu7165@gmail.com.';
      })
      .finally(function () {
        if (button) button.disabled = false;
        setTimeout(function () { msg.textContent = ''; }, 8000);
      });
  });
})();
