// Theme toggle (remembers your choice)
const root = document.documentElement;
document.querySelector('.theme-toggle').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// Highlight the problem-set entry for the section you're reading
const links = [...document.querySelectorAll('.problemset a')];
const sections = links.map(a => document.querySelector(a.hash));
function updateActive() {
  const line = innerHeight * 0.35;
  let current = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) current = i; });
  links.forEach((a, i) => a.classList.toggle('active', i === current));
}
addEventListener('scroll', updateActive, { passive: true });
addEventListener('resize', updateActive);
updateActive();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
