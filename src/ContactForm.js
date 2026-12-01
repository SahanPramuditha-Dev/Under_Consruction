const TURNSTILE_SCRIPT_ID = 'cloudflare-turnstile-script';
const CATEGORIES = new Set([
  'Project inquiry',
  'Research collaboration',
  'Product feedback',
  'General question'
]);

function loadTurnstile() {
  if (globalThis.turnstile) return Promise.resolve(globalThis.turnstile);

  return new Promise((resolve, reject) => {
    let script = document.getElementById(TURNSTILE_SCRIPT_ID);
    if (script?.dataset.loaded === 'true') {
      reject(new Error('Turnstile client API is unavailable.'));
      return;
    }
    if (!script) {
      script = document.createElement('script');
      script.id = TURNSTILE_SCRIPT_ID;
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
    }

    script.addEventListener('load', () => {
      script.dataset.loaded = 'true';
      if (globalThis.turnstile) resolve(globalThis.turnstile);
      else reject(new Error('Turnstile loaded without its client API.'));
    }, { once: true });
    script.addEventListener('error', () => {
      script.remove();
      reject(new Error('Turnstile could not be loaded.'));
    }, { once: true });
    if (!script.isConnected) document.head.append(script);
  });
}

export class ContactForm {
  constructor({ config, email, trigger, dialog, form }) {
    this.config = config;
    this.email = email;
    this.trigger = trigger;
    this.dialog = dialog;
    this.form = form;
    this.submitButton = document.getElementById('contact-submit');
    this.closeButton = document.getElementById('contact-close');
    this.secondaryCloseButton = document.getElementById('contact-close-secondary');
    this.status = document.getElementById('contact-status');
    this.success = document.getElementById('contact-success');
    this.copyButton = document.getElementById('contact-copy-email');
    this.copyStatus = document.getElementById('contact-copy-status');
    this.emailLink = document.getElementById('contact-email-link');
    this.widget = document.getElementById('turnstile-widget');
    this.turnstile = null;
    this.widgetId = null;
    this.token = '';
    this.initializing = null;
    this.submitting = false;
  }

  bind() {
    this.emailLink.href = `mailto:${this.email}`;
    this.emailLink.textContent = this.email;
    this.trigger.href = `mailto:${this.email}`;
    this.trigger.addEventListener('click', event => {
      if (!this.dialog.showModal) return;
      event.preventDefault();
      this.open();
    });
    this.closeButton.addEventListener('click', () => this.dialog.close());
    this.secondaryCloseButton.addEventListener('click', () => this.dialog.close());
    this.dialog.addEventListener('click', event => {
      if (event.target === this.dialog) this.dialog.close();
    });
    this.dialog.addEventListener('close', () => {
      this.resetVerification();
      this.trigger.focus();
    });
    this.dialog.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      this.dialog.close();
    });
    this.dialog.addEventListener('cancel', () => {
      this.token = '';
    });
    this.form.addEventListener('submit', event => this.handleSubmit(event));
    this.copyButton.addEventListener('click', () => this.copyEmail());
  }

  open() {
    this.success.hidden = true;
    this.form.hidden = false;
    this.clearStatus();
    this.dialog.showModal();
    document.getElementById('contact-name').focus();
    this.initializeVerification();
  }

  async initializeVerification() {
    if (this.initializing || this.turnstile || this.widgetId !== null) return this.initializing;
    if (!this.config.turnstileSiteKey || !this.config.endpoint) {
      this.setError('The secure contact service is not configured yet. Please email me directly below.');
      return;
    }

    this.initializing = loadTurnstile()
      .then(turnstile => {
        this.turnstile = turnstile;
        this.widgetId = turnstile.render(this.widget, {
          sitekey: this.config.turnstileSiteKey,
          action: 'contact',
          callback: token => {
            this.token = token;
            this.submitButton.disabled = this.submitting;
            this.clearStatus();
          },
          'expired-callback': () => {
            this.token = '';
            this.submitButton.disabled = true;
            this.setError('Verification expired. Please complete it again.');
          },
          'error-callback': () => {
            this.token = '';
            this.submitButton.disabled = true;
            this.setError('Security verification is unavailable. Please email me directly.');
          }
        });
      })
      .catch(error => {
        console.error('Contact verification could not be initialized.', error);
        this.submitButton.disabled = true;
        this.setError('Security verification could not be loaded. Please email me directly.');
      })
      .finally(() => {
        this.initializing = null;
      });

    return this.initializing;
  }

  async handleSubmit(event) {
    event.preventDefault();
    if (this.submitting || !this.form.reportValidity()) return;

    const formData = new FormData(this.form);
    const payload = {
      fullName: String(formData.get('fullName') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      category: String(formData.get('category') ?? ''),
      message: String(formData.get('message') ?? '').trim(),
      website: String(formData.get('website') ?? '').trim(),
      turnstileToken: this.token
    };

    if (payload.fullName.length < 2 || payload.message.length < 10) {
      this.setError('Please enter your name and a message with at least 10 characters.');
      return;
    }
    if (!CATEGORIES.has(payload.category)) {
      this.setError('Choose an inquiry category before sending.');
      return;
    }
    if (!payload.turnstileToken) {
      this.setError('Complete the security check before sending.');
      return;
    }

    this.submitting = true;
    this.setFieldsDisabled(true);
    this.submitButton.disabled = true;
    this.submitButton.textContent = 'Sending…';
    this.form.setAttribute('aria-busy', 'true');
    this.clearStatus();

    try {
      const response = await fetch(this.config.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15_000)
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result?.accepted === true) {
        this.form.reset();
        this.form.hidden = true;
        this.success.hidden = false;
        this.success.querySelector('strong').focus?.();
        return;
      }

      this.setError(this.errorMessage(response.status, result?.error));
      this.resetVerification();
    } catch (error) {
      console.error('Contact form submission failed.', error);
      this.setError('The contact service could not be reached. Please email me directly below.');
      this.resetVerification();
    } finally {
      this.submitting = false;
      this.setFieldsDisabled(false);
      this.form.removeAttribute('aria-busy');
      this.submitButton.textContent = 'Send message';
      this.submitButton.disabled = !this.token;
    }
  }

  errorMessage(status, code) {
    if (status === 429) return 'Too many messages were sent from this connection. Please try again later.';
    if (status === 400 || status === 403 || code === 'turnstile_failed') {
      return 'We could not verify this submission. Please try the security check again.';
    }
    if (status === 503) return 'The contact service is temporarily unavailable. Please email me directly.';
    return 'Your message could not be sent. Please try again or email me directly.';
  }

  resetVerification() {
    this.token = '';
    this.submitButton.disabled = true;
    if (this.turnstile && this.widgetId !== null) {
      this.turnstile.reset(this.widgetId);
    }
  }

  setFieldsDisabled(disabled) {
    this.form.querySelectorAll('input, select, textarea').forEach(field => {
      field.disabled = disabled;
    });
  }

  setError(message) {
    this.status.dataset.state = 'error';
    this.status.textContent = message;
  }

  clearStatus() {
    this.status.textContent = '';
    delete this.status.dataset.state;
  }

  async copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable.');
      await navigator.clipboard.writeText(this.email);
      this.copyStatus.textContent = 'Email address copied.';
      this.copyButton.textContent = 'Copied';
    } catch (error) {
      console.error('Email address could not be copied.', error);
      this.copyStatus.textContent = 'Copy is unavailable. Select the email address to copy it.';
    }
  }
}
