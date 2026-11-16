const demo = document.querySelector('[data-ui-demo]');
if (demo) {
  const feedback = demo.querySelector('[data-demo-feedback]');
  demo.querySelector('[data-demo-primary]').addEventListener('click', () => {
    feedback.textContent = 'Exemplo acionado. Esta é uma demonstração visual.';
  });
  const toggle = demo.querySelector('[data-demo-secondary]');
  const details = demo.querySelector('[data-demo-details]');
  toggle.addEventListener('click', () => {
    details.hidden = !details.hidden;
    toggle.setAttribute('aria-expanded', String(!details.hidden));
  });
}
