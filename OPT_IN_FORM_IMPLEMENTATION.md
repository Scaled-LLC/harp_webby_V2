# Opt-In Form Implementation Guide

This document explains how the Zapier-backed opt-in form was built so you can replicate it in a new project. **Replace only `WEBHOOK_URL` and `REDIRECT_URL`** (and optionally the consent copy) to have a working form.

---

## 1. What the form does

- **Fields:** First name, Last name, Email, Phone (with country code), SMS consent checkbox.
- **UTM:** Reads `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` from the page URL and sends them in the webhook payload.
- **Phone:** Uses [intl-tel-input](https://github.com/jackocnr/intl-tel-input) for country code + validation; sends full E.164 number (e.g. `+15551234567`) to Zapier.
- **Submit:** POSTs JSON to your Zapier Catch Hook, waits **450ms** so the request isn’t aborted by redirect, then redirects to your thank-you page.
- **Validation:** Required fields, valid phone (when intl-tel-input is available), and consent must be checked.

---

## 2. Dependencies (add in `<head>`)

```html
<!-- intl-tel-input for phone with country code -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/css/intlTelInput.css"/>
<script src="https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/intlTelInput.min.js"></script>
```

Optional: Tailwind (or your own styles) for the form layout. The form uses generic classes you can restyle.

---

## 3. CSS for phone validation errors

```css
.phone-error { display: none; color: #f87171; font-size: 0.75rem; margin-top: 4px; }
.phone-error.visible { display: block; }
.input-error { border-color: #f87171 !important; }
```

---

## 4. HTML – single inline form (required IDs)

Keep these **exact IDs** so the script works without changes: `optin-form`, `first_name`, `last_name`, `email`, `phone`, `phone-error`, `sms_consent`, `consent-error`, `submit-btn`, and the four hidden UTM inputs.

```html
<form id="optin-form" novalidate>
  <div>
    <label for="first_name">First Name</label>
    <input id="first_name" name="first_name" type="text" required autocomplete="given-name" />
  </div>
  <div>
    <label for="last_name">Last Name</label>
    <input id="last_name" name="last_name" type="text" required autocomplete="family-name" />
  </div>
  <div>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required autocomplete="email" />
  </div>
  <div>
    <label for="phone">Phone Number</label>
    <input id="phone" name="phone" type="tel" required autocomplete="tel" />
    <span class="phone-error" id="phone-error"></span>
  </div>
  <label>
    <input id="sms_consent" name="sms_consent" type="checkbox" required />
    I agree to receive SMS messages. Msg &amp; data rates may apply.
  </label>
  <span class="consent-error hidden" id="consent-error">Please agree to receive SMS messages to continue.</span>

  <input id="utm_source" name="utm_source" type="hidden"/>
  <input id="utm_medium" name="utm_medium" type="hidden"/>
  <input id="utm_campaign" name="utm_campaign" type="hidden"/>
  <input id="utm_content" name="utm_content" type="hidden"/>

  <button id="submit-btn" type="submit">Submit</button>
</form>
```

---

## 5. JavaScript (copy-paste and set your URLs)

**Replace only:**

- `WEBHOOK_URL` – your Zapier Catch Hook URL (e.g. `https://hooks.zapier.com/hooks/catch/XXXXX/YYYYY/`).
- `REDIRECT_URL` – where to send the user after submit (e.g. `/thank-you`).

Run this script **after** the form exists in the DOM (e.g. at end of `<body>` or in a DOMContentLoaded handler).

```javascript
(function() {
  const WEBHOOK_URL  = 'https://hooks.zapier.com/hooks/catch/YOUR_ZAP_WEBHOOK_ID/';
  const REDIRECT_URL = '/thank-you';

  const queryParams = new URLSearchParams(window.location.search);
  const utmData = {
    utm_source:   queryParams.get('utm_source')   || '',
    utm_medium:   queryParams.get('utm_medium')   || '',
    utm_campaign: queryParams.get('utm_campaign') || '',
    utm_content:  queryParams.get('utm_content')  || ''
  };

  function setIfPresent(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value;
  }
  function getVal(id) {
    const el = document.getElementById(id);
    return el ? (el.value || '') : '';
  }

  setIfPresent('utm_source',   utmData.utm_source);
  setIfPresent('utm_medium',   utmData.utm_medium);
  setIfPresent('utm_campaign', utmData.utm_campaign);
  setIfPresent('utm_content',  utmData.utm_content);

  const phoneInput = document.getElementById('phone');
  const phoneError = document.getElementById('phone-error');
  if (!phoneInput) return;

  const hasIntl = !!(window.intlTelInput && window.intlTelInputGlobals);
  let iti = null;
  if (hasIntl) {
    const countries = window.intlTelInputGlobals.getCountryData();
    countries.forEach(function(c) { c.name = c.name.split(' (')[0]; });
    iti = window.intlTelInput(phoneInput, {
      utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js',
      separateDialCode: true,
      initialCountry: 'auto',
      nationalMode: true,
      autoPlaceholder: 'aggressive',
      preferredCountries: ['us', 'gb', 'ca', 'au'],
      geoIpLookup: function(cb) {
        fetch('https://ipapi.co/json')
          .then(function(r) { return r.json(); })
          .then(function(d) { cb(d.country_code); })
          .catch(function() { cb('us'); });
      }
    });
  }

  const errorMap = ['Invalid number', 'Invalid country code', 'Too short', 'Too long', 'Invalid number'];
  function resetPhone() {
    phoneInput.classList.remove('input-error');
    if (phoneError) { phoneError.textContent = ''; phoneError.classList.remove('visible'); }
  }
  function showPhoneError(msg) {
    phoneInput.classList.add('input-error');
    if (phoneError) { phoneError.textContent = msg; phoneError.classList.add('visible'); }
  }

  phoneInput.addEventListener('blur', function() {
    resetPhone();
    if (iti && phoneInput.value.trim() && !iti.isValidNumber()) {
      var code = iti.getValidationError();
      showPhoneError(errorMap[code] || 'Invalid number');
    }
  });
  phoneInput.addEventListener('change', resetPhone);
  phoneInput.addEventListener('keyup', resetPhone);

  var form = document.getElementById('optin-form');
  var submitBtn = document.getElementById('submit-btn');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    resetPhone();

    var firstName = document.getElementById('first_name').value.trim();
    var lastName  = document.getElementById('last_name').value.trim();
    var email     = document.getElementById('email').value.trim();

    if (!firstName || !lastName || !email) {
      if (!firstName) document.getElementById('first_name').reportValidity();
      else if (!lastName) document.getElementById('last_name').reportValidity();
      else document.getElementById('email').reportValidity();
      return;
    }
    if (iti && !iti.isValidNumber()) {
      showPhoneError('Please enter a valid phone number.');
      phoneInput.focus();
      return;
    }
    var consent = document.getElementById('sms_consent');
    if (!consent || !consent.checked) {
      var err = document.getElementById('consent-error');
      if (err) err.classList.remove('hidden');
      if (consent) consent.focus();
      return;
    }

    var originalHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Processing…</span>';
    submitBtn.disabled = true;

    fetch(WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        first_name:   firstName,
        last_name:    lastName,
        email:        email,
        phone:        iti ? iti.getNumber() : phoneInput.value.trim(),
        utm_source:   getVal('utm_source'),
        utm_medium:   getVal('utm_medium'),
        utm_campaign: getVal('utm_campaign'),
        utm_content:  getVal('utm_content'),
        landing_page: window.location.href,
        referrer:     document.referrer || '',
        submitted_at: new Date().toISOString()
      })
    })
    .then(function() {
      return new Promise(function(r) { setTimeout(r, 450); });
    })
    .then(function() { window.location.href = REDIRECT_URL; })
    .catch(function() { window.location.href = REDIRECT_URL; })
    .finally(function() {
      submitBtn.innerHTML = originalHTML;
      submitBtn.disabled = false;
    });
  });

  var consentEl = document.getElementById('sms_consent');
  var consentErr = document.getElementById('consent-error');
  if (consentEl && consentErr) {
    consentEl.addEventListener('change', function() {
      if (consentEl.checked) consentErr.classList.add('hidden');
    });
  }
})();
```

---

## 6. Zapier payload shape

The form sends a **JSON** body with:

| Field         | Type   | Description |
|---------------|--------|-------------|
| `first_name`  | string | Required   |
| `last_name`   | string | Required   |
| `email`       | string | Required   |
| `phone`       | string | E.164 e.g. `+15551234567` |
| `utm_source`  | string | From URL   |
| `utm_medium`  | string | From URL   |
| `utm_campaign`| string | From URL   |
| `utm_content` | string | From URL   |
| `landing_page`| string | Full page URL at submit |
| `referrer`    | string | `document.referrer` |
| `submitted_at`| string | ISO 8601 timestamp |

In Zapier: use **Webhooks by Zapier → Catch Hook**. Trigger on **POST**; the trigger will expose these keys so you can map them in later steps.

---

## 7. Why the 450ms delay?

Redirecting with `window.location.href` unloads the page. Browsers can **abort** in-flight `fetch` requests on unload. Waiting 450ms after the fetch is fired gives Zapier time to receive the POST before the redirect, so the Zap fires reliably.

---

## 8. Optional: second form in a modal

If you want a **second** form (e.g. in a popup) that posts to the **same** webhook and redirect:

1. Add a second form with IDs prefixed (e.g. `modal-optin-form`, `modal-first_name`, `modal-last_name`, `modal-email`, `modal-phone`, `modal-phone-error`, `modal-sms_consent`, `modal-consent-error`, `modal-submit-btn`, and hidden `modal_utm_source`, `modal_utm_medium`, `modal_utm_campaign`, `modal_utm_content`).
2. On page load, run `setIfPresent('modal_utm_source', utmData.utm_source)` (and same for the other three UTM fields).
3. When the modal opens, init intl-tel-input on `#modal-phone` (same options as main phone), then attach a `submit` listener to `#modal-optin-form` that:
   - Prevents default,
   - Validates required fields + phone + consent,
   - POSTs the same JSON shape to `WEBHOOK_URL`,
   - Waits 450ms,
   - Sets `window.location.href = REDIRECT_URL`,
   - Uses `getVal('modal_utm_source')` etc. for UTM in the payload.

The payload shape and redirect logic stay the same; only the element IDs and the fact that the second form lives in a modal differ.

---

## 9. Checklist for a new project

1. Add intl-tel-input CSS + JS (and utils script is loaded via `utilsScript` in options).
2. Add the 3 lines of CSS for `.phone-error` and `.input-error`.
3. Add the HTML form with the exact IDs above.
4. Add the script; set `WEBHOOK_URL` and `REDIRECT_URL`.
5. In Zapier, create a Catch Hook and paste the webhook URL into `WEBHOOK_URL`.
6. Test with a UTM URL, e.g. `https://yoursite.com/?utm_source=test&utm_campaign=form_doc`.

After that, the opt-in form is functional with your Zap webhook.
