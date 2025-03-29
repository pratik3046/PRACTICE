// Custom Cursor
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
  cursor.style.left = `${e.pageX}px`;
  cursor.style.top = `${e.pageY}px`;
});

// Add hover effect to links and buttons
const hoverElements = document.querySelectorAll('a, button, .btn');
hoverElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
  });
});

// Typewriter Effect
const typewriter = document.getElementById('typewriter');
const text = typewriter.textContent;
typewriter.textContent = '';
let i = 0;
function type() {
  if (i < text.length) {
    typewriter.textContent += text.charAt(i);
    i++;
    setTimeout(type, 100);
  }
}
type();

// Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Animate Skill Bars
const skills = document.querySelectorAll('.skill');
skills.forEach(skill => {
  const width = skill.getAttribute('data-skill');
  skill.style.width = `${width}%`;
});