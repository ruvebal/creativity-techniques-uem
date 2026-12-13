// Review decks: shrink the text of the current card, in small steps, until it fits (never below 62%).
// Reveal scales the whole 1280x720 slide, so layout pixels are identical in every window size.
(() => {
  const fit = () => {
    if (!window.Reveal || !Reveal.getCurrentSlide) return;
    const slide = Reveal.getCurrentSlide();
    const card = slide && slide.querySelector('.rv-card');
    const copy = card && card.querySelector('.rv-copy');
    if (!copy) return;
    let fitScale = 1;
    copy.style.setProperty('--rv-fit', fitScale);
    while ((card.scrollHeight > card.clientHeight + 1 || card.scrollHeight > 640) && fitScale > 0.62) {
      fitScale = Math.round((fitScale - 0.03) * 100) / 100;
      copy.style.setProperty('--rv-fit', fitScale);
    }
  };
  const start = () => {
    Reveal.on('slidechanged', fit);
    Reveal.on('resize', fit);
    fit();
  };
  const wait = setInterval(() => {
    if (window.Reveal && Reveal.isReady && Reveal.isReady()) { clearInterval(wait); start(); }
  }, 60);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(() => window.Reveal && Reveal.isReady && Reveal.isReady() && fit(), 50));
})();
