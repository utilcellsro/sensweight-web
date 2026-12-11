document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('dealer-form');
  if (!form) return;

  var FIELDS = ['name', 'company', 'email', 'phone', 'country', 'interest', 'message', 'cf-turnstile-response'];
  var statusEl = form.querySelector('.dealer-form-status');
  var submitBtn = form.querySelector('button[type="submit"]');

  function setStatus(message, isError) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.toggle('is-error', !!isError);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var payload = {};
    FIELDS.forEach(function (key) { payload[key] = (data.get(key) || '').toString().trim(); });

    if (submitBtn) submitBtn.disabled = true;
    setStatus('Sending…', false);

    fetch('/api/dealer-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(function (res) { return res.json().then(function (body) { return { ok: res.ok, body: body }; }); })
      .then(function (result) {
        if (!result.ok) throw new Error(result.body && result.body.error || 'Request failed');
        setStatus("Thanks — we've received your request and will be in touch shortly.", false);
        // GA4 lead event; a no-op unless the visitor accepted analytics.
        if (window.ucsTrackLead) window.ucsTrackLead('dealer');
        form.reset();
      })
      .catch(function () {
        setStatus('Something went wrong sending your request — please email info@unifiedcloudsensors.com directly.', true);
      })
      .finally(function () {
        if (submitBtn) submitBtn.disabled = false;
        // Turnstile tokens are single-use — reset so a retry gets a fresh one.
        if (window.turnstile) window.turnstile.reset();
      });
  });
});
