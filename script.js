function scrollToMenu() {
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

function viewFullMenu() {
  alert("🍓 Full menu coming soon!");
}

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('🎂 Thank you for your sweet message!');
  e.target.reset();
});
