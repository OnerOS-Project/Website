import { drawOsParts, settingsApp } from './os-window.js';

(function () {
  'use strict';

  // How they look is in css/sections/themes.css.
  var THEMES = [
    {
      id: 'modern',
      name: 'Modern',
      accent: '#47b895',
      desc: 'Windows framed in your accent color above a classic full-width taskbar.',
      features: ['Accent color frames', 'Full-width taskbar', 'Dark interface']
    },
    {
      id: 'centered',
      name: 'Centered',
      accent: '#47b895',
      desc: 'Like Modern, with the menu and the clock gathered in the middle of the taskbar.',
      features: ['Centered taskbar', 'Accent color frames', 'Balanced UI']
    },
    {
      id: 'win95',
      name: 'Windows 95',
      accent: '#000080',
      desc: 'Authentic Windows 95 windows with raised gray buttons and a real Start button.',
      features: ['Gray UI panels', 'Pixel borders', 'Start button']
    },
    {
      id: 'winxp',
      name: 'Windows XP',
      accent: '#0054e3',
      desc: 'The iconic Windows XP Luna theme with blue taskbar and green Start button.',
      features: ['Luna blue theme', 'Gradient surfaces', 'Classic XP feel']
    },
    {
      id: 'macos',
      name: 'macOS',
      accent: '#007aff',
      desc: 'A light macOS-inspired design with traffic light controls and a dock in the middle.',
      features: ['Traffic light controls', 'Light windows', 'Centered dock']
    },
    {
      id: 'ubuntu',
      name: 'Ubuntu',
      accent: '#e95420',
      desc: 'Ubuntu-inspired dark windows with round buttons on the left and an orange accent.',
      features: ['Orange accent', 'Buttons on the left', 'Dark windows']
    },
    {
      id: 'oneros2026',
      name: 'OnerOS 2026',
      accent: '#47b895',
      desc: 'The layout and window frames of OnerOS DE — a top panel, a floating dock and glass.',
      features: ['OnerOS DE frames', 'Top panel and dock', 'Workspaces', 'Fluent Valley'],
      highlight: true
    }
  ];

  var container = document.getElementById('theme-showcase');
  if (!container) return;

  var currentIndex = 6;
  var desktop = container.querySelector('.os-desktop');
  var infoName = container.querySelector('.themes__info-name');
  var infoDesc = container.querySelector('.themes__info-desc');
  var infoFeatures = container.querySelector('.themes__info-features');
  var accentSwatch = container.querySelector('.themes__accent-swatch');
  var accentLabel = container.querySelector('.themes__accent-label');
  var themeButtons = container.querySelectorAll('.themes__btn');

  drawOsParts(desktop);
  desktop.querySelector('.os-window__body').innerHTML = settingsApp();

  function applyTheme(index) {
    var theme = THEMES[index];
    if (!theme) return;

    desktop.dataset.theme = theme.id;

    if (infoName) {
      var badgeHtml = theme.highlight ? '<span class="themes__btn-badge">New</span>' : '';
      infoName.innerHTML = theme.name + badgeHtml;
    }
    if (infoDesc) infoDesc.textContent = theme.desc;
    if (infoFeatures) {
      infoFeatures.innerHTML = theme.features.map(function (f) {
        return '<span class="themes__info-feature"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>' + f + '</span>';
      }).join('');
    }
    if (accentSwatch) accentSwatch.style.background = theme.accent;
    if (accentLabel) accentLabel.textContent = theme.accent;

    themeButtons.forEach(function (btn, i) {
      if (i === index) {
        btn.classList.add('themes__btn--active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('themes__btn--active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    currentIndex = index;
  }

  themeButtons.forEach(function (btn, index) {
    btn.addEventListener('click', function () {
      applyTheme(index);
    });
    btn.addEventListener('keydown', function (e) {
      var newIndex = currentIndex;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        newIndex = (currentIndex + 1) % THEMES.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        newIndex = (currentIndex - 1 + THEMES.length) % THEMES.length;
      } else if (e.key === 'Home') {
        e.preventDefault();
        newIndex = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        newIndex = THEMES.length - 1;
      } else {
        return;
      }
      themeButtons[newIndex].focus();
      applyTheme(newIndex);
    });
  });

  applyTheme(currentIndex);
})();
