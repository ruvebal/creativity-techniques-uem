(() => {
  // Review decks:
  //  1. slides carrying an .rv-credit use their image as the full slide background;
  //  2. a prominent button (and the "t" key) hides the text card so the background
  //     (image or semantic fractal) can be seen in full.
  const body = document.body;

  const applyBackgrounds = () => {
    const sections = document.querySelectorAll('.slides section');
    let changed = false;
    sections.forEach((section) => {
      const credit = section.querySelector('.rv-credit[data-rv-bg]');
      if (!credit || section.dataset.rvBgDone) return;
      section.dataset.rvBgDone = '1';
      section.dataset.backgroundImage = credit.dataset.rvBg;
      section.dataset.backgroundSize = 'contain';
      section.dataset.backgroundPosition = 'center';
      section.dataset.backgroundColor = '#0b1220';
      section.classList.add('rv-has-bg');
      section.append(credit);
      changed = true;
    });
    if (changed && window.Reveal) {
      const sync = () => { Reveal.sync(); markCurrent(); };
      Reveal.isReady() ? sync() : Reveal.on('ready', sync);
    }
  };
  const markCurrent = () => {
    const current = window.Reveal && Reveal.getCurrentSlide && Reveal.getCurrentSlide();
    body.classList.toggle('rv-image-slide', Boolean(current && current.classList.contains('rv-has-bg')));
  };

  const slides = document.getElementById('slides');
  const observer = new MutationObserver(() => { if (slides.children.length) { applyBackgrounds(); } });
  observer.observe(slides, { childList: true });
  const waitReveal = setInterval(() => {
    if (window.Reveal && Reveal.isReady && Reveal.isReady()) {
      clearInterval(waitReveal);
      applyBackgrounds();
      Reveal.on('slidechanged', markCurrent);
      markCurrent();
    }
  }, 150);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'rv-toggle';
  const render = () => {
    const hidden = body.classList.contains('rv-bg-only');
    button.innerHTML = hidden
      ? '<span class="rv-toggle__icon" aria-hidden="true">◐</span> Show the card <kbd>t</kbd>'
      : '<span class="rv-toggle__icon" aria-hidden="true">◑</span> Hide the card, see the background <kbd>t</kbd>';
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
