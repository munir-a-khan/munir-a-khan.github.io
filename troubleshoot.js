const controls = document.querySelector('.fault-layers');
const steps = [...controls.querySelectorAll('button')];
const canvas = document.querySelector('#workstation');
let active = steps.findIndex(step => step.getAttribute('aria-pressed') === 'true');
let highlight;

function show(index) {
  active = index;
  steps.forEach((step, i) => {
    step.setAttribute('aria-pressed', String(i === index));
    document.getElementById(step.getAttribute('aria-controls')).hidden = i !== index;
  });
  highlight?.(index);
}
show(active);
controls.hidden = false;

steps.forEach((step, index) => {
  step.addEventListener('click', () => show(index));
  step.addEventListener('keydown', e => {
    const targets = {
      ArrowRight: (index + 1) % steps.length, ArrowLeft: (index + steps.length - 1) % steps.length,
      Home: 0, End: steps.length - 1
    };
    if (!Object.hasOwn(targets, e.key)) return;
    e.preventDefault();
    steps[targets[e.key]].focus();
    show(targets[e.key]);
  });
});

async function illustrate() {
  try {
    const {mountWorkstation} = await import('./workstation.js?v=1');
    highlight = await mountWorkstation(canvas, show);
    if (highlight.webgl) {
      document.querySelector('.spin-hint').textContent = 'Drag to rotate · Select a layer';
      document.querySelector('.spin-options').hidden = false;
      document.querySelectorAll('[data-turn]').forEach(button => {
        button.addEventListener('click', () => highlight.rotate(Number(button.dataset.turn)));
      });
      document.querySelector('.spin-options [data-reset]').addEventListener('click', () => highlight.reset());
    }
    highlight(active);
  } catch {
    canvas.hidden = true;
    controls.closest('.fault-study').classList.add('text-only');
  }
}
if ('IntersectionObserver' in window) {
  const visible = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    visible.disconnect();
    illustrate();
  }, {rootMargin:'650px'});
  visible.observe(canvas);
} else illustrate();
