/* Contact form for the static site: validates like the original and opens a
   pre-filled e-mail to the office (a static host cannot process form posts). */
(function () {
  var TO = 'info@dct-administratie.nl';
  var form = document.getElementById('fluentform_3');
  if (!form) return;

  function val(name) {
    var el = form.querySelector('[name="' + name + '"]');
    return el ? el.value.trim() : '';
  }
  function clearErrors() {
    form.querySelectorAll('.ff-el-is-error').forEach(function (g) { g.classList.remove('ff-el-is-error'); });
    form.querySelectorAll('.error.text-danger').forEach(function (e) { e.remove(); });
  }
  function showError(input, msg) {
    var group = input.closest('.ff-el-group');
    group.classList.add('ff-el-is-error');
    var div = document.createElement('div');
    div.className = 'error text-danger';
    div.textContent = msg;
    input.parentNode.appendChild(div);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();
    var email = form.querySelector('[name="email"]');
    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError(email, 'Dit veld moet een geldig e-mailadres bevatten');
      email.focus();
      return;
    }
    var name = [val('names[first_name]'), val('names[last_name]')].filter(Boolean).join(' ');
    var body = [
      'Naam: ' + name,
      'E-mail: ' + val('email'),
      'Telefoonnummer: ' + val('input_text'),
      '',
      val('description')
    ].join('\n');
    var subject = 'Kennismakingsaanvraag' + (name ? ' van ' + name : '');
    window.location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    var box = document.getElementById('fluentform_3_success');
    if (!box) {
      box = document.createElement('div');
      box.id = 'fluentform_3_success';
      box.className = 'ff-message-success';
      box.setAttribute('role', 'status');
      form.parentNode.insertBefore(box, form.nextSibling);
    }
    box.innerHTML = 'Je e-mailprogramma wordt geopend met je bericht. Opent er niets? Mail ons dan direct op ' +
      '<a href="mailto:' + TO + '">' + TO + '</a>.';
  });
})();
