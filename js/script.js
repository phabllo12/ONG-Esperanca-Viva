const menuBtn = document.querySelector('.menu-hamburguer');
const menu = document.querySelector('.menu ul');

menuBtn.addEventListener('click', () => {
  const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', !isExpanded);
  menu.classList.toggle('ativo');
});
