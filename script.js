const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('.primary-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Buka menu' : 'Tutup menu');
  primaryNav.classList.toggle('is-open', !isOpen);
});

primaryNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Buka menu');
    primaryNav.classList.remove('is-open');
  }
});

document.querySelectorAll('.question-link').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('#pertanyaan').value = button.dataset.question;
    document.querySelector('#konsultasi').scrollIntoView({ behavior: 'smooth' });
    document.querySelector('#pertanyaan').focus({ preventScroll: true });
  });
});

document.querySelector('#consult-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const nama = document.querySelector('#nama').value.trim();
  const pertanyaan = document.querySelector('#pertanyaan').value.trim();
  if (!nama || !pertanyaan) {
    document.querySelector('#form-status').textContent = 'Isi nama dan pertanyaan sebelum melanjutkan.';
    return;
  }
  const message = `Halo, nama saya ${nama}. Pertanyaan saya: ${pertanyaan}`;
  const whatsappUrl = `https://wa.me/628119555575?text=${encodeURIComponent(message)}`;
  document.querySelector('#form-status').textContent = 'WhatsApp terbuka di tab baru. Tinjau pesan Anda sebelum mengirim.';
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});

document.querySelector('#year').textContent = String(new Date().getFullYear());
