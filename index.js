   // ── TYPEWRITER ──
  const roles = ['Full-Stack Developer', 'AI Integration Engineer', 'MERN Stack Developer', 'Problem Solver'];
  let ri = 0, ci = 0, deleting = false;
  const el = document.getElementById('typewriter');
  function type() {
    const current = roles[ri];
    if (!deleting) {
      el.textContent = current.slice(0, ++ci);
      if (ci === current.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      el.textContent = current.slice(0, --ci);
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(type, deleting ? 45 : 80);
  }
  type();

  // ── SCROLL REVEAL ──
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  reveals.forEach(r => obs.observe(r));

  // ── RESPONSIVE EDU GRID ──
  function fixEduGrid() {
    const wrap = document.querySelector('.edu-wrap');
    if (wrap) wrap.style.gridTemplateColumns = window.innerWidth < 768 ? '1fr' : '1fr 1fr';
  }
  fixEduGrid();
  window.addEventListener('resize', fixEduGrid);

  // ── HIRE ME MODAL ──
  // Open Modal
function openHireModal() {
    document.getElementById("hireModal").classList.add("open");
    document.body.style.overflow = "hidden";
}

// Close Modal
function closeModal() {
    document.getElementById("hireModal").classList.remove("open");
    document.body.style.overflow = "";
}

// Close when clicking outside the modal
function closeHireModal(event) {
    if (event.target === document.getElementById("hireModal")) {
        closeModal();
    }
}

// Close on Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeModal();
    }
});