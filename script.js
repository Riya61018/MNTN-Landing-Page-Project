const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

// Open and close the mobile navigation menu.
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Close the menu after a navigation link is selected.
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Highlight the section currently visible on the page.
const sections = ['top', 'about', 'gear', 'map'];
const progressLinks = document.querySelectorAll('.page-progress a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const activeId = entry.target.id;
      progressLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach((id) => {
  const section = document.getElementById(id);
  if (section) observer.observe(section);
});
