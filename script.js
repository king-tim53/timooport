// Initialize AOS scroll animations
AOS.init({
  duration: 800,
  once: true
});

// Animate skill bars when they enter viewport
function animateSkills() {
  const skillSection = document.getElementById('skills');
  const skillCards = skillSection.querySelectorAll('.skill-bar');
  const sectionPos = skillSection.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.2;

  if(sectionPos < screenPos) {
    skillCards.forEach(bar => {
      bar.style.width = bar.dataset.percent;
    });
    window.removeEventListener('scroll', animateSkills);
  }
}

window.addEventListener('scroll', animateSkills);
