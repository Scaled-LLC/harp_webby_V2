# Opt-In Form Standard Operating Procedure (SOP)

This document outlines the standard setup for implementing an opt-in form with a modal, phone number validation, and data submission logic (e.g., Zapier webhook). This SOP is designed to be project-agnostic, allowing for rapid deployment of opt-in functionality in future projects.

## 1. Prerequisites

Include the following external libraries in your document `<head>`. These are required for the international phone number input and validation.

```html
<!-- Intl Tel Input CSS -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/css/intlTelInput.css">

<!-- Intl Tel Input JS -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/intlTelInput.min.js"></script>
```

## 2. HTML Structure

Add the following structure to your HTML file. This includes the trigger elements (buttons/images) and the modal containing the form.

### Trigger Elements
Place these wherever you want the user to click to open the form.

```html
<!-- Button Trigger -->
<button id="open-modal-btn" class="cta-button">Show Me How</button>

<!-- Image Trigger (Optional) -->
<img id="hero-img" src="path/to/image.png" alt="Trigger Image" style="cursor: pointer;">
```

### Modal and Form
Place this snippet before the closing `</body>` tag.

```html
<!-- Modal Overlay -->
<div id="modal-overlay" class="modal-overlay" style="display: none;">
    <div class="modal-content">
        <button id="close-modal-btn" class="close-btn">&times;</button>
        
        <!-- Header Content -->
        <h2>Headline Here</h2>
        <h3>Subheadline Here</h3>
        
        <!-- Opt-In Form -->
        <form id="optin-form">
            <!-- Full Name -->
            <div class="form-group">
                <input type="text" id="fullname" name="fullname" placeholder="Full Name" required pattern=".{2,}" title="Please enter your full name (at least 2 characters)">
            </div>
            
            <!-- Email -->
            <div class="form-group">
                <input type="email" id="email" name="email" placeholder="Email" required pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$" title="Please enter a valid email address">
            </div>
            
            <!-- Phone Number -->
            <div class="form-group">
                <input type="tel" id="phone" name="phone" placeholder="Phone" required>
                <span id="valid-msg" class="hide">✓ Valid</span>
                <span id="error-msg" class="hide"></span>
            </div>
            
            <!-- Hidden Fields (for UTM tracking) -->
            <input type="hidden" name="utm_source" value="">
            <input type="hidden" name="utm_medium" value="">
            <input type="hidden" name="utm_campaign" value="">
            <input type="hidden" name="utm_content" value="">
            
            <button type="submit" class="submit-button">Submit</button>
        </form>
        
        <p class="disclaimer">
            By submitting this form, you agree to receive messages. Reply STOP to unsubscribe.
        </p>
    </div>
</div>
```

## 3. Essential CSS

Add these styles to your CSS file to ensure the modal and inputs function correctly. Customize colors and fonts as needed for the specific project.

```css
/* Modal Overlay */
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8); /* Overlay color */
    z-index: 1000;
    display: flex; /* Flex is used to center, but JS handles display: none/flex */
    align-items: center;
    justify-content: center;
}

/* Modal Content */
.modal-content {
    background: #fff;
    padding: 40px;
    border-radius: 8px;
    width: 90%;
    max-width: 500px;
    position: relative;
    text-align: center;
}

/* Close Button */
.close-btn {
    position: absolute;
    top: 15px;
    right: 15px;
    background: transparent;
    border: none;
    font-size: 24px;
    cursor: pointer;
}

/* Form Groups */
.form-group {
    margin-bottom: 20px;
    text-align: left;
}

/* Inputs */
input[type="text"],
input[type="email"],
input[type="tel"] {
    width: 100%;
    padding: 12px;
    box-sizing: border-box;
    border: 1px solid #ccc;
    border-radius: 4px;
}

/* Validation Messages */
.hide { display: none !important; }
#error-msg { color: red; font-size: 0.8em; margin-top: 5px; display: block; }
#valid-msg { color: green; font-size: 0.8em; margin-top: 5px; display: block; }
input.error { border-color: red !important; }

/* Phone Input Overrides (Intl Tel Input) */
.iti { width: 100%; }
.iti__country-list { 
    max-width: 280px; 
    max-height: 200px; 
    overflow-x: hidden;
}
.iti__country-name {
    font-size: 0.9rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
```

## 4. JavaScript Logic

Include this script at the end of your body or in a separate `.js` file. This handles the modal behavior, phone validation, and data submission.

### Configuration
Update the constants at the top of the script for each new project.

```javascript
document.addEventListener('DOMContentLoaded', function() {
    // --- CONFIGURATION ---
    const ZAPIER_WEBHOOK_URL = 'YOUR_ZAPIER_WEBHOOK_URL_HERE'; // Replace with actual webhook
    const REDIRECT_URL = 'next-page.html'; // Page to redirect to after success
    // ---------------------

    const phoneInput = document.querySelector("#phone");
    if (!phoneInput) return; // Exit if form not present

    const modalOverlay = document.getElementById('modal-overlay');
    const openModalBtn = document.getElementById('open-modal-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const optinForm = document.getElementById('optin-form');
    const heroImg = document.getElementById('hero-img');
    const errorMsg = document.querySelector("#error-msg");
    const validMsg = document.querySelector("#valid-msg");

    // 0. Clean up country names to English only
    const countryData = window.intlTelInputGlobals.getCountryData();
    for (let i = 0; i < countryData.length; i++) {
        const country = countryData[i];
        country.name = country.name.split(" (")[0];
    }

    // 1. Initialize Intl Tel Input
    const iti = window.intlTelInput(phoneInput, {
        utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
        separateDialCode: true,
        initialCountry: "auto",
        nationalMode: true,
        autoPlaceholder: "aggressive",
        geoIpLookup: function(callback) {
            fetch("https://ipapi.co/json")
                .then(res => res.json())
                .then(data => callback(data.country_code))
                .catch(() => callback("us"));
        },
        preferredCountries: ['us', 'gb', 'ca', 'au']
    });

    // 2. Phone Formatting Logic
    phoneInput.addEventListener('input', function(e) {
        if (e.inputType === 'deleteContentBackward') return;
        if (window.intlTelInputUtils) {
            const currentVal = phoneInput.value;
            const number = iti.getNumber();
            const countryData = iti.getSelectedCountryData();
            
            if (number) {
                let formatted = window.intlTelInputUtils.formatNumber(number, countryData.iso2, window.intlTelInputUtils.numberFormat.NATIONAL);
                if (formatted.startsWith("+" + countryData.dialCode)) {
                    formatted = formatted.substring(countryData.dialCode.length + 1).trim();
                }
                if (formatted && formatted.length > currentVal.length) {
                    phoneInput.value = formatted;
                }
            }
        }
    });

    // 3. Validation Helpers
    const errorMap = ["Invalid number", "Invalid country code", "Too short", "Too long", "Invalid number"];
    const reset = function() {
        phoneInput.classList.remove("error");
        if(errorMsg) { errorMsg.innerHTML = ""; errorMsg.classList.add("hide"); }
        if(validMsg) validMsg.classList.add("hide");
    };

    phoneInput.addEventListener('blur', function() {
        reset();
        if (phoneInput.value.trim()) {
            if (iti.isValidNumber()) {
                if(validMsg) validMsg.classList.remove("hide");
            } else {
                phoneInput.classList.add("error");
                const errorCode = iti.getValidationError();
                if(errorMsg) {
                    errorMsg.innerHTML = errorMap[errorCode] || "Invalid number";
                    errorMsg.classList.remove("hide");
                }
            }
        }
    });

    phoneInput.addEventListener('change', reset);
    phoneInput.addEventListener('keyup', reset);

    // 4. Modal Logic
    function openModal() { if(modalOverlay) modalOverlay.style.display = 'flex'; }
    if(openModalBtn) openModalBtn.addEventListener('click', openModal);
    if(heroImg) heroImg.addEventListener('click', openModal);
    
    if(closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            if(modalOverlay) modalOverlay.style.display = 'none';
        });
    }
    if(modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) modalOverlay.style.display = 'none';
        });
    }

    // 5. Form Submission Logic
    if(optinForm) {
        optinForm.addEventListener('submit', function(e) {
            e.preventDefault();
            reset();

            // Validate Phone
            if (!iti.isValidNumber()) {
                phoneInput.classList.add("error");
                if(errorMsg) {
                    errorMsg.innerHTML = "Please enter a valid phone number.";
                    errorMsg.classList.remove("hide");
                }
                return;
            }

            // Collect Data
            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const fullPhoneNumber = iti.getNumber(); // E.164 format

            const submitBtn = this.querySelector('.submit-button');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = "Processing...";
            submitBtn.disabled = true;

            // Submit to Zapier
            fetch(ZAPIER_WEBHOOK_URL, {
                method: 'POST',
                mode: 'no-cors', // Important for client-side calls to Zapier
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fullname: fullname,
                    email: email,
                    phone: fullPhoneNumber,
                    submittedAt: new Date().toISOString()
                })
            })
            .then(() => {
                window.location.href = REDIRECT_URL;
            })
            .catch((error) => {
                console.error('Error:', error);
                window.location.href = REDIRECT_URL; // Fallback redirect
            })
            .finally(() => {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            });
        });
    }
});
```

## 5. Implementation Checklist

1.  [ ] **Copy HTML**: Paste the modal HTML into your page.
2.  [ ] **Add CSS**: Include the essential styles.
3.  [ ] **Include Libraries**: Add the `intl-tel-input` CSS and JS links to the `<head>`.
4.  [ ] **Add Script**: Copy the JavaScript logic.
5.  [ ] **Configure Script**: Update `ZAPIER_WEBHOOK_URL` and `REDIRECT_URL` variables.
6.  [ ] **Test**: Verify the modal opens, phone validation works (try invalid numbers), and the form submits/redirects.
