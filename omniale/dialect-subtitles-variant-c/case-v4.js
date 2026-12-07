const selector = document.querySelector('#shot-select');
const shots = [...document.querySelectorAll('.shot')];

function showShot(id) {
  if (!shots.some((shot) => shot.id === `shot-${id}`)) return;
  selector.value = id;
  for (const shot of shots) shot.hidden = shot.id !== `shot-${id}`;
}

function syncFromHash() {
  if (!location.hash.startsWith('#shot-')) return;
  showShot(location.hash.slice(6));
}

selector.addEventListener('change', () => {
  showShot(selector.value);
  history.replaceState(null, '', `#shot-${selector.value}`);
});
for (const link of document.querySelectorAll('[data-shot]')) {
  link.addEventListener('click', () => showShot(link.dataset.shot));
}
window.addEventListener('hashchange', syncFromHash);
showShot(selector.value);
syncFromHash();

const previewButtons = [...document.querySelectorAll('[data-preview]')];
const previewPanels = [...document.querySelectorAll('.preview-panel')];

function selectPreview(id) {
  for (const button of previewButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.preview === id));
  }
  for (const panel of previewPanels) {
    panel.hidden = panel.id !== `preview-${id}`;
    if (panel.hidden) {
      for (const video of panel.querySelectorAll('video')) video.pause();
    }
  }
}

for (const button of previewButtons) {
  button.addEventListener('click', () => selectPreview(button.dataset.preview));
}
for (const panel of previewPanels) {
  const videos = [...panel.querySelectorAll('video')];
  for (const video of videos) {
    video.addEventListener('play', () => {
      for (const other of videos) if (other !== video) other.pause();
    });
  }
}
if (previewButtons.length) selectPreview(previewButtons[0].dataset.preview);

const actions = document.querySelector('#all-actions');
function expandAction() {
  if (!location.hash.startsWith('#action-')) return;
  const target = document.getElementById(location.hash.slice(1));
  if (!target || !actions) return;
  actions.open = true;
  target.scrollIntoView({ block: 'nearest' });
}
for (const link of document.querySelectorAll('[data-action]')) {
  link.addEventListener('click', () => { actions.open = true; });
}
window.addEventListener('hashchange', expandAction);
expandAction();
