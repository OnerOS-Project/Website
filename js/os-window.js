/**
 * Parts of the OnerOS desktop that the showcases draw: line icons, the window
 * buttons and the Settings app. The icons come from OnerOS DE (GPL-3.0).
 */
const PATHS = {
  bell: 'M6 17v-6c0 -3.31 2.69 -6 6 -6c3.31 0 6 2.69 6 6v6l2 1h-16zM10 21h4',
  close: 'M6 6l12 12M18 6l-12 12',
  globe: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M3 12h18M12 3c-5 5 -5 13 0 18c5 -5 5 -13 0 -18',
  look: 'M12 3c-5 0 -9 4 -9 9c0 5 4 9 9 9c1.5 0 2 -1 2 -2c0 -1.5 -1 -2 -1 -3c0 -1 1 -1.5 2 -1.5h2.5c2 0 3.5 -1.5 3.5 -3.5c0 -4.5 -4 -8 -9 -8zM7.5 11.5v0.1M10.5 7.5v0.1M15 7.5v0.1',
  maximize: 'M5 5h14v14h-14z',
  minimize: 'M5 12h14',
  monitor: 'M3 5h18v12h-18zM12 17v3M8 20h8',
  network: 'M3 9c5 -5 13 -5 18 0M6.5 13c3 -3 8 -3 11 0M10 17c1 -1 3 -1 4 0',
  picture: 'M3 5h18v14h-18zM3 16l5 -5l4 4l3 -3l6 5M15 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
  search: 'M16 16l5 5M5 11a6 6 0 1 0 12 0a6 6 0 1 0 -12 0',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M7 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
  sound: 'M4 9h4l5 -4v14l-5 -4h-4zM16 9c1.7 1.7 1.7 4.3 0 6',
  terminal: 'M3 5h18v14h-18zM7 9l3 3l-3 3M12 15h5',
  windows: 'M3 4h12v10h-12zM15 9h6v11h-12v-6',
};

const icon = name =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PATHS[name]}"/></svg>`;

const windowButtons = ['minimize', 'maximize', 'close']
  .map(name => `<span class="os-window__btn os-window__btn--${name}">${icon(name)}</span>`)
  .join('');

const PAGES = [
  ['look', 'Appearance'], ['picture', 'Wallpaper'], ['windows', 'Windows'],
  ['monitor', 'Display'], ['sound', 'Sound'], ['bell', 'Notifications'],
];

const ACCENTS = ['#47b895', '#60a5fa', '#a78bfa', '#f472b6', '#f59e0b', '#ef4444'];

/** The "Appearance" page of Settings; its colours come from the window around it. */
export const settingsApp = () =>
  '<div class="os-settings">' +
    '<div class="os-settings__nav">' +
      `<div class="os-settings__search">${icon('search')}Search settings</div>` +
      PAGES.map(([name, title], index) =>
        `<div class="os-settings__link${index ? '' : ' os-settings__link--active'}"><i>${icon(name)}</i>${title}</div>`).join('') +
    '</div>' +
    '<div class="os-settings__page">' +
      '<div class="os-settings__title">Appearance</div>' +
      '<div class="os-settings__card">' +
        '<div class="os-settings__row">Accent color<span class="os-settings__accents">' +
          ACCENTS.map(color => `<b style="background:${color}"></b>`).join('') +
        '</span></div>' +
        '<div class="os-settings__row">Custom color<span class="os-settings__color"></span></div>' +
      '</div>' +
      '<div class="os-settings__card">' +
        '<div class="os-settings__row">Animations<span class="os-settings__toggle"></span></div>' +
        '<div class="os-settings__row">Snap to edges<span class="os-settings__toggle"></span></div>' +
      '</div>' +
    '</div>' +
  '</div>';

/** Fill the elements that only name an icon or ask for the window buttons. */
export function drawOsParts(root) {
  root.querySelectorAll('[data-os-icon]').forEach(el => { el.innerHTML = icon(el.dataset.osIcon) + el.innerHTML; });
  root.querySelectorAll('.os-window__buttons').forEach(el => { el.innerHTML = windowButtons; });
}
