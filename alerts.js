// All four examples remain readable in document order without JavaScript.
const picker = document.querySelector('.example-picker');
const buttons = [...picker.querySelectorAll('button')];
const examples = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));

function showExample(index) {
  buttons.forEach((button, i) => {
    const selected = index === i;
    button.setAttribute('aria-pressed', String(selected));
    examples[i].hidden = !selected;
  });
}
buttons.forEach((button, index) => {
  button.addEventListener('click', () => showExample(index));
  button.addEventListener('keydown', event => {
    const count = buttons.length;
    const next = {ArrowRight: (index + 1) % count, ArrowLeft: (index + count - 1) % count,
      Home: 0, End: count - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    buttons[next].focus({preventScroll:true});
    showExample(next);
  });
});
showExample(0);
picker.hidden = false;
