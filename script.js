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
    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
      .then(function () {
        msg.innerHTML = 'Message sent successfully';
        setTimeout(function () { msg.innerHTML = ''; }, 5000);
        form.reset();
      })
      .catch(function (error) { console.error('Error!', error.message); });
  });
})();
