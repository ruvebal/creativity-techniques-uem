(() => {
  // Review decks: a button (and the "t" key) hides the text panel so the
  // semantic fractal background can be read on its own.
  const body = document.body;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'rv-toggle';
  button.setAttribute('aria-pressed', 'false');
  const render = () => {
    const hidden = body.classList.contains('rv-bg-only');
    button.textContent = hidden ? 'Show text (t)' : 'Hide text, see background (t)';
    button.setAttribute('aria-pressed', String(hidden));
  };
  const toggle = () => { body.classList.toggle('rv-bg-only'); render(); };
  button.addEventListener('click', () => { toggle(); button.blur(); });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 't' || event.ctrlKey || event.metaKey || event.altKey) return;
    if (/^(input|textarea|select)$/i.test(event.target.tagName)) return;
    toggle();
  });
  render();
  body.append(button);
})();
