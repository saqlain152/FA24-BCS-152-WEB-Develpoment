const input = document.getElementById('email');
const message = document.getElementById('message');

// text @ text . ending of 2 or more characters, with no spaces or second @
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

input.addEventListener('input', () => {
  if (input.value === '') {
    input.className = message.className = '';
    message.textContent = '';
    return;
  }

  const ok = EMAIL.test(input.value);
  input.className = message.className = ok ? 'valid' : 'invalid';
  message.textContent = ok ? '✓ Email looks good' : '✗ Enter a valid email, e.g. name@example.com';
});
