const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}
const progressLinks = document.querySelectorAll('.page-progress a');
const sections = ['top', 'about', 'gear', 'map'];
if ('IntersectionObserver' in window && progressLinks.length) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) progressLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  }), {rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(id => { const section=document.getElementById(id); if(section) observer.observe(section); });
}
document.querySelectorAll('[data-contact-form]').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  const note=form.querySelector('.form-note');
  if(note) note.textContent='Thanks! Your message has been prepared in this demo. Connect a form service to receive submissions.';
  form.reset();
}));
