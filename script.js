document.addEventListener('DOMContentLoaded', () => {
  const loginBtn  = document.getElementById('loginBtn');
  const password  = document.getElementById('password');
  const eye       = document.getElementById('eyeToggle');

  function checkForm() {
    const emailOk   = document.querySelector('input[type=email]').checkValidity();
    const pwdOk     = password.value.length > 0;
    const captchaOk = grecaptcha && grecaptcha.getResponse().length > 0;
    loginBtn.disabled = !(emailOk && pwdOk && captchaOk);
  }

  window.recaptchaCallback = () => checkForm();
  document.querySelectorAll('input').forEach(i => i.addEventListener('input', checkForm));

  eye.addEventListener('click', () => {
    if (password.type === 'password') {
      password.type = 'text';
      password.parentElement.classList.add('show');
    } else {
      password.type = 'password';
      password.parentElement.classList.remove('show');
    }
  });

  document.getElementById('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!loginBtn.disabled) {
      alert('Login successful! (Demo)');
    }
  });
});