// Smooth follower with linear interpolation (lerp)
(() => {
  const el = document.getElementById('cursor-follower');
  if (!el) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let curX = targetX;
  let curY = targetY;

  // how "laggy" the circle is (0.1 = fast, 0.03 = slower/smoother)
  const ease = 0.12;

  // update target on mouse move
  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  }, { passive: true });

  // grow the circle on interactive elements
  const hoverSelector = 'a, button, [role="button"], .btn, input, textarea, select, .card, .service-item';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverSelector)) el.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverSelector)) el.classList.remove('cursor-hover');
  });

  // animation loop
  function animate() {
    // lerp current position towards target
    curX += (targetX - curX) * ease;
    curY += (targetY - curY) * ease;
    el.style.transform = `translate(${curX - 0.5 * el.offsetWidth}px, ${curY - 0.5 * el.offsetHeight}px)`;
    requestAnimationFrame(animate);
  }
  animate();

  // optional: fade out when leaving window
  window.addEventListener('mouseleave', () => { el.style.opacity = '0'; });
  window.addEventListener('mouseenter', () => { el.style.opacity = '0.85'; });
})();
