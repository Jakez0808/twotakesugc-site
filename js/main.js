const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.why-us, .concept-row, .process, .contact').forEach((el) => {
  el.classList.add('fade-in');
  observer.observe(el);
});

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const strength = 7;
  document.querySelectorAll('.photo').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(700px) rotateX(${(-y * strength).toFixed(2)}deg) rotateY(${(x * strength).toFixed(2)}deg) scale(1.03)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

document.querySelectorAll('.email-link, .hero-email').forEach((emailLink) => {
  emailLink.style.position = 'relative';
  emailLink.addEventListener('click', () => {
    const email = emailLink.textContent.trim();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    const tip = document.createElement('span');
    tip.className = 'copied-tip';
    tip.textContent = 'Copied!';
    emailLink.appendChild(tip);
    requestAnimationFrame(() => tip.classList.add('show'));
    setTimeout(() => {
      tip.classList.remove('show');
      setTimeout(() => tip.remove(), 300);
    }, 1200);
  });
});

const progressBar = document.querySelector('.scroll-progress-bar');
if (progressBar) {
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}
