/* No accounts, tracking, or data collection. Just a little love. */
(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const letter = document.querySelector('#love-letter');
  const closeButton = letter.querySelector('.dialog-close');
  let letterOpener = null;

  function openLetter(event) {
    letterOpener = event.currentTarget;
    if (letter.open) return;
    letter.showModal();
    document.body.classList.add('dialog-open');
    letter.scrollTop = 0;
    letter.querySelector('#letter-title').focus({ preventScroll: true });
  }

  document.querySelectorAll('[data-open-letter]').forEach(button => {
    button.addEventListener('click', openLetter);
  });
  closeButton.addEventListener('click', () => letter.close());
  letter.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    letterOpener?.focus({ preventScroll: true });
  });
  // Close only when the pointer both starts and ends outside the paper.
  let startedOnBackdrop = false;
  function isBackdrop(event) {
    const bounds = letter.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
  }
  letter.addEventListener('pointerdown', event => { startedOnBackdrop = isBackdrop(event); });
  letter.addEventListener('click', event => {
    if (startedOnBackdrop && isBackdrop(event)) letter.close();
    startedOnBackdrop = false;
  });

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function selectNote(tab, focus = false) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      panel.hidden = !selected;
      panel.classList.toggle('is-switching', selected);
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectNote(tab));
    tab.addEventListener('keydown', event => {
      let nextIndex;
      if (event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex !== undefined) {
        event.preventDefault();
        selectNote(tabs[nextIndex], true);
      }
    });
  });

  const squeeze = document.querySelector('#squeeze-button');
  const response = document.querySelector('#squeeze-response');
  const squeezes = [
    'Imagine my hand in yours. I’m right here, kbida. ♡',
    'A little closer, even from here. I miss you, 7bibti. ♡',
    'You, me, and nowhere we need to rush off to. Soon, I hope. ♡',
    'One more squeeze. Because I wouldn’t want to let go either. ♡',
    'Still here. Still yours. Still so, so proud of you. ♡'
  ];
  let squeezeIndex = 0;
  let squeezeTimeout;
  squeeze.addEventListener('click', () => {
    response.textContent = squeezes[squeezeIndex % squeezes.length];
    squeezeIndex += 1;
    clearTimeout(squeezeTimeout);
    squeeze.classList.remove('is-squeezing');
    if (reducedMotion.matches) return;
    // Restart the small heartbeat, including after a second click.
    void squeeze.offsetWidth;
    squeeze.classList.add('is-squeezing');
    squeezeTimeout = setTimeout(() => squeeze.classList.remove('is-squeezing'), 850);
    const section = document.querySelector('.distance');
    // Keep repeated clicks from accumulating particles.
    section.querySelectorAll('.squeeze-petal').forEach(petal => petal.remove());
    const buttonBounds = squeeze.getBoundingClientRect();
    const sectionBounds = section.getBoundingClientRect();
    for (let index = 0; index < 7; index += 1) {
      const petal = document.createElement('span');
      petal.className = 'squeeze-petal';
      petal.setAttribute('aria-hidden', 'true');
      petal.textContent = index % 2 === 0 ? '♡' : '✧';
      petal.style.left = `${buttonBounds.left - sectionBounds.left + buttonBounds.width / 2}px`;
      petal.style.top = `${buttonBounds.top - sectionBounds.top + 10}px`;
      petal.style.setProperty('--drift', `${(index - 3) * 30}px`);
      petal.style.setProperty('--turn', `${(index - 3) * 12}deg`);
      petal.style.animationDelay = `${index * 35}ms`;
      section.appendChild(petal);
      petal.addEventListener('animationend', () => petal.remove(), { once: true });
      setTimeout(() => petal.remove(), 2000);
    }
  });

  const progress = document.querySelector('.reading-progress');
  let updatePending = false;
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
    updatePending = false;
  }
  function scheduleProgressUpdate() {
    if (updatePending) return;
    updatePending = true;
    requestAnimationFrame(updateProgress);
  }
  window.addEventListener('scroll', scheduleProgressUpdate, { passive: true });
  window.addEventListener('resize', scheduleProgressUpdate, { passive: true });
  updateProgress();
})();
