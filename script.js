const t = document.querySelector(".menu"),
  n = document.querySelector(".nav");
if (t && n) {
  t.addEventListener("click", () => {
    const o = n.classList.toggle("open");
    t.setAttribute("aria-expanded", String(o));
  });
  n.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      n.classList.remove("open");
      t.setAttribute("aria-expanded", "false");
    }),
  );
}
document
  .querySelectorAll("[data-year]")
  .forEach((x) => (x.textContent = new Date().getFullYear()));


/* Version 3.3 — accessible image viewer with previous/next controls. */
(() => {
  const pictures = [...document.querySelectorAll('img.zoomable-image')];
  if (!pictures.length) return;
  const overlay = document.createElement('div');
  overlay.className = 'image-lightbox';
  overlay.hidden = true;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Image viewer');
  overlay.innerHTML = `<button type="button" class="lightbox-close" aria-label="Close image viewer">×</button>
    <button type="button" class="lightbox-arrow lightbox-prev" aria-label="Previous image">‹</button>
    <figure><img alt=""><figcaption></figcaption><p class="lightbox-count" aria-live="polite"></p></figure>
    <button type="button" class="lightbox-arrow lightbox-next" aria-label="Next image">›</button>`;
  document.body.appendChild(overlay);
  const view = overlay.querySelector('img');
  const caption = overlay.querySelector('figcaption');
  const counter = overlay.querySelector('.lightbox-count');
  const close = overlay.querySelector('.lightbox-close');
  const prev = overlay.querySelector('.lightbox-prev');
  const next = overlay.querySelector('.lightbox-next');
  let index = 0, prior = null;
  const isOpen = () => !overlay.hidden;
  function show(i) {
    index = (i + pictures.length) % pictures.length;
    const img = pictures[index];
    view.src = img.currentSrc || img.src;
    view.alt = img.alt || 'Enlarged image';
    caption.textContent = img.closest('figure')?.querySelector('figcaption')?.textContent?.trim() || img.alt || '';
    counter.textContent = `Image ${index + 1} of ${pictures.length}`;
    prev.hidden = next.hidden = pictures.length < 2;
  }
  function open(i) {
    prior = document.activeElement;
    show(i);
    overlay.hidden = false;
    document.body.classList.add('lightbox-open');
    close.focus();
  }
  function dismiss() {
    overlay.hidden = true;
    view.removeAttribute('src');
    document.body.classList.remove('lightbox-open');
    prior?.focus?.();
  }
  pictures.forEach((img,i) => {
    img.setAttribute('tabindex','0');
    img.setAttribute('role','button');
    img.setAttribute('aria-label', `Enlarge image: ${img.alt || i + 1}`);
    img.addEventListener('click', () => open(i));
    img.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
    });
  });
  close.addEventListener('click', dismiss);
  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  overlay.addEventListener('click', e => { if (e.target === overlay) dismiss(); });
  document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'Escape') dismiss();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'Tab') {
      const buttons = [close, prev, next].filter(b => !b.hidden);
      const pos = buttons.indexOf(document.activeElement);
      if (e.shiftKey && pos <= 0) { e.preventDefault(); buttons[buttons.length - 1].focus(); }
      else if (!e.shiftKey && pos === buttons.length - 1) { e.preventDefault(); buttons[0].focus(); }
    }
  });
})();
