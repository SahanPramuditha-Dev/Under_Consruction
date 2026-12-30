// The two things on the pages of The Daily Sahan that need a script: leaving an email address, and copying a link.
for (const form of document.querySelectorAll('.subscribe-form')) {
  const [button, says] = [form.querySelector('button'), form.querySelector('.subscribe-says')];
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    const field = form.elements.email;
    const email = field.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      says.textContent = 'Please check your email address.';
      return field.focus();
    }
    button.disabled = true;
    says.textContent = 'Sending…';
    try {
      const answer = await fetch('/api/daily/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, website: form.elements.website.value }) });
      const result = await answer.json().catch(() => ({}));
      if (answer.ok) form.reset();
      says.textContent = answer.ok ? 'Check your inbox. If you’re new here, there’s an email waiting with one button to press.' : { email: 'Please check your email address.', wait: 'Please wait a minute and try again.', tomorrow: 'A lot of people signed up today. Please try again tomorrow.' }[result.error] ?? 'That didn’t work. Please try again later.';
    } catch {
      says.textContent = 'You seem to be offline. Please try again.';
    }
    button.disabled = false;
  });
}
for (const button of document.querySelectorAll('[data-copy]')) button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = 'Copied';
  } catch {
    button.textContent = button.dataset.copy;
  }
});
