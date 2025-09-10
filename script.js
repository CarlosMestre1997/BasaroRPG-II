
document.addEventListener('DOMContentLoaded', () => {
  const art = document.querySelector('img.decision-art');
  if (!art) return;
  const links = document.querySelectorAll('a.choice');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      art.classList.add('animate');
      setTimeout(() => {
        window.location = href;
      }, 900);
    });
  });
});
