const navToggle = document.querySelector('.menu'),
  nav = document.querySelector('.nav-links');
if (navToggle) navToggle.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(x => x.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  document.querySelectorAll('[data-category]').forEach(card => card.hidden = !(f === 'all' || card.dataset.category === f));
}));
document.querySelectorAll('form[data-demo]').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const msg = form.querySelector('.form-message');
  if (msg) msg.textContent = 'Thanks! This demo form is ready to connect to your backend.';
}));
document.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
  b.textContent = 'Added ✓';
  b.classList.add('dark')
}));