document.addEventListener('DOMContentLoaded', () => {
  const wrapper      = document.querySelector('.wrapper');
  const btnPopup     = document.querySelector('.btnLogin-popup');
  const iconClose    = document.querySelector('.icon-close');
  const loginLink    = document.querySelector('.login-link');
  const registerLink = document.querySelector('.register-link');

  // Abre modal sempre no login
  btnPopup?.addEventListener('click', () => {
    wrapper.classList.add('active-popup');
    wrapper.classList.remove('active');
    wrapper.setAttribute('aria-hidden', 'false');
  });

  // Fecha modal e reseta estado
  iconClose?.addEventListener('click', () => {
    wrapper.classList.remove('active-popup');
    wrapper.classList.remove('active');
    wrapper.setAttribute('aria-hidden', 'true');
  });

  // Vai para REGISTER
  registerLink?.addEventListener('click', (e) => {
    e.preventDefault();
    wrapper.classList.add('active');
  });

  // Volta para LOGIN
  loginLink?.addEventListener('click', (e) => {
    e.preventDefault();
    wrapper.classList.remove('active');
  });

  // Fecha com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      wrapper.classList.remove('active-popup', 'active');
      wrapper.setAttribute('aria-hidden', 'true');
    }
  });
});
