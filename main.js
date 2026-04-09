// js/main.js
import { validateForm, showError, clearErrors } from './validation.js';

const form = document.getElementById('signupForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors();

  const formData = {
    fullname: document.getElementById('fullname').value.trim(),
    email: document.getElementById('email').value.trim(),
    password: document.getElementById('password').value,
    confirmPassword: document.getElementById('confirmPassword').value,
  };

  const errors = validateForm(formData);

  if (Object.keys(errors).length > 0) {
    Object.keys(errors).forEach(key => {
      showError(key, errors[key]);
    });
    return;
  }

  // Simulasi proses pendaftaran
  const button = form.querySelector('button[type="submit"]');
  const originalText = button.textContent;
  
  button.disabled = true;
  button.innerHTML = `
    <span class="inline-block animate-spin mr-2">⟳</span>
    Memproses...
  `;

  // Simulasi API call
  await new Promise(resolve => setTimeout(resolve, 1500));

  alert('✅ Pendaftaran berhasil! Selamat datang 🎉');
  
  // Reset form
  form.reset();
  button.disabled = false;
  button.textContent = originalText;
});