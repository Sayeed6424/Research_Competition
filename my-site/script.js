const app = {
  sayHi() {
    alert('Thanks! This demo form is static on GitHub Pages. Replace with your own backend or form service.');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});
