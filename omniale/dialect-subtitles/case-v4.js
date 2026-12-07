'use strict';

function openShot() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement && target.classList.contains('shot')) {
    target.open = true;
    target.scrollIntoView();
  }
  for (const link of document.querySelectorAll('.shot-nav a')) {
    if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', openShot);
if (location.hash) openShot();

for (const samples of document.querySelectorAll('.samples')) {
  samples.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-sample]');
    if (!button) return;
    for (const tab of samples.querySelectorAll('button[data-sample]')) {
      tab.setAttribute('aria-pressed', String(tab === button));
    }
    for (const panel of samples.querySelectorAll('[data-panel]')) {
      panel.hidden = panel.dataset.panel !== button.dataset.sample;
      if (panel.hidden) for (const video of panel.querySelectorAll('video')) video.pause();
    }
  });
}
