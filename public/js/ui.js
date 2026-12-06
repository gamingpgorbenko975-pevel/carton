(function () {
  'use strict';

  var G = window.CardboardGame;
  if (!G) return;

  var CardboardGameEngine = G.CardboardGameEngine;
  var audio = G.audio;
  var inputManager = G.inputManager;
  var DIFFICULTY_LABEL = G.DIFFICULTY_LABEL;
  var DIFFICULTY_OPTIONS = G.DIFFICULTY_OPTIONS;
  var livesWord = G.livesWord;
  var POSTCARDS = G.POSTCARDS;
  var CREDIT_ROLES = G.CREDIT_ROLES;
  var CREDIT_STORY = G.CREDIT_STORY;
  var CREDIT_JOKES = G.CREDIT_JOKES;
  var CREDIT_CAST = G.CREDIT_CAST;
  var CREDIT_FOOTER = G.CREDIT_FOOTER;

  var THREAD_META = {
    emerald: { label: 'Изумрудная', color: '#45c77e' },
    gold: { label: 'Золотая', color: '#f5c242' },
    crimson: { label: 'Алая', color: '#e35656' },
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function cheatDotsHtml(pos) {
    var out = '';
    for (var i = 0; i < 9; i++) {
      out += i < pos ? '●' : '○';
    }
    return out;
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {
      /* ignore file:// privacy mode */
    }
  }

  function iconSvg(name, size) {
    var s = size || 20;
    var paths = {
      play: '<path d="M6.5 3.8 21 12 6.5 20.2Z" fill="currentColor" stroke-width="1"/>',
      pad: '<path d="M7.8 6.2h8.4c3.2 0 4.3 2.7 5.1 5.9l.7 3.9c.6 3-1.9 4.3-4 2.5l-3.2-3H9.2l-3.2 3c-2.1 1.8-4.6.5-4-2.5l.7-3.9c.8-3.2 1.9-5.9 5.1-5.9Z"/><path d="M7.2 9v4.2m-2.1-2.1h4.2"/><circle cx="16" cy="10" r=".95" fill="currentColor" stroke="none"/><circle cx="18.7" cy="12.3" r=".95" fill="currentColor" stroke="none"/>',
      feather: '<path d="M4 21 15.5 9.5M6.3 15.1C6 8.3 12.5 3.4 21 2.5c-1.1 5.2-1.8 7.4-4.2 10.5l-3.3.4 1 1.6c-2.7 2.3-5.5 2.7-8.2 2.2Z"/><path d="m10 10 .4 4.4"/>',
      difficulty: '<path d="M12 2.7 20 6v5.7c0 5.1-3.3 9.6-8 11.6-4.7-2-8-6.5-8-11.6V6Z"/><path d="M8 12.5 10.8 15 16 9.8"/>',
      sound: '<path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="M16 8.1a6 6 0 0 1 0 7.8m3-10.8a10 10 0 0 1 0 13.8"/>',
      muted: '<path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="m16 9 6 6m0-6-6 6"/>',
      expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
      shrink: '<path d="M4 9h5V4m11 5h-5V4M4 15h5v5m11-5v5h-5"/>',
      next: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
      back: '<path d="M21 12H4m6-6-6 6 6 6"/>',
    };
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (paths[name] || '') +
      '</svg>'
    );
  }

  function portraitHtml(speaker, size) {
    var sz = size || 82;
    var inner = '';
    if (speaker === 'nastya') {
      inner =
        '<g>' +
        '<path d="M28 54 Q18 72 24 88" stroke="#6c3f24" stroke-width="10" stroke-linecap="round" fill="none"/>' +
        '<path d="M28 54 Q18 72 24 88" stroke="#2c190f" stroke-width="2" stroke-linecap="round" fill="none"/>' +
        '<circle cx="24" cy="86" r="5" fill="#d94848" stroke="#2c190f" stroke-width="2"/>' +
        '<path d="M24 98 Q30 70 50 70 Q70 70 76 98 Z" fill="#e09a43" stroke="#2c190f" stroke-width="2.8"/>' +
        '<path d="M38 74 L50 83 L62 74" fill="none" stroke="#f8eed6" stroke-width="2.8" stroke-linecap="round"/>' +
        '<circle cx="51" cy="48" r="24" fill="#f9e3c6" stroke="#2c190f" stroke-width="2.8"/>' +
        '<path d="M27 46 C26 22, 74 20, 75 46 C66 36, 56 42, 49 34 C42 42, 34 39, 27 46 Z" fill="#6c3f24" stroke="#2c190f" stroke-width="2.6"/>' +
        '<circle cx="38" cy="55" r="4.5" fill="#e5726c" opacity="0.45"/>' +
        '<circle cx="64" cy="55" r="4.5" fill="#e5726c" opacity="0.45"/>' +
        '<circle cx="42" cy="49" r="3" fill="#24140b"/>' +
        '<circle cx="60" cy="49" r="3" fill="#24140b"/>' +
        '<circle cx="43" cy="48" r="1" fill="#fff"/>' +
        '<circle cx="61" cy="48" r="1" fill="#fff"/>' +
        '<path d="M45 58 Q51 64 57 58" fill="none" stroke="#3c2214" stroke-width="2.4" stroke-linecap="round"/>' +
        '</g>';
    } else if (speaker === 'fyodor') {
      inner =
        '<g>' +
        '<ellipse cx="50" cy="60" rx="31" ry="33" fill="#9a6f44" stroke="#2d1c10" stroke-width="2.8"/>' +
        '<path d="M27 36 L20 18 L39 28" fill="#9a6f44" stroke="#2d1c10" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M73 36 L80 18 L61 28" fill="#9a6f44" stroke="#2d1c10" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<ellipse cx="50" cy="72" rx="18" ry="18" fill="#f3e4c7" stroke="#5c3c20" stroke-width="1.8"/>' +
        '<circle cx="38" cy="46" r="11" fill="#f7d167" stroke="#2d1c10" stroke-width="2.6"/>' +
        '<circle cx="62" cy="46" r="11" fill="#f7d167" stroke="#2d1c10" stroke-width="2.6"/>' +
        '<circle cx="39" cy="46" r="4.5" fill="#24140b"/>' +
        '<circle cx="61" cy="46" r="4.5" fill="#24140b"/>' +
        '<circle cx="40.5" cy="44.5" r="1.5" fill="#fff"/>' +
        '<circle cx="62.5" cy="44.5" r="1.5" fill="#fff"/>' +
        '<polygon points="45,54 55,54 50,63" fill="#e5923c" stroke="#2d1c10" stroke-width="2.2"/>' +
        '<circle cx="23" cy="68" r="4" fill="#e3b149" stroke="#3b240b" stroke-width="1.5"/>' +
        '</g>';
    } else if (speaker === 'arkadiy') {
      inner =
        '<g>' +
        '<ellipse cx="50" cy="64" rx="34" ry="26" fill="#609464" stroke="#281a10" stroke-width="2.8"/>' +
        '<ellipse cx="50" cy="80" rx="20" ry="13" fill="#f2e6cc"/>' +
        '<polygon points="41,72 59,80 59,72 41,80" fill="#c84b49" stroke="#281a10" stroke-width="1.6"/>' +
        '<circle cx="35" cy="43" r="11" fill="#f6efd9" stroke="#281a10" stroke-width="2.4"/>' +
        '<circle cx="65" cy="43" r="11" fill="#f6efd9" stroke="#281a10" stroke-width="2.4"/>' +
        '<circle cx="36" cy="43" r="4" fill="#24140b"/>' +
        '<circle cx="64" cy="43" r="4" fill="#24140b"/>' +
        '<circle cx="35" cy="43" r="13" fill="none" stroke="#eab940" stroke-width="3"/>' +
        '<circle cx="65" cy="43" r="13" fill="none" stroke="#eab940" stroke-width="3"/>' +
        '<line x1="48" y1="43" x2="52" y2="43" stroke="#eab940" stroke-width="3"/>' +
        '<polygon points="20,31 80,31 65,20 50,7 35,20" fill="#f4ebd8" stroke="#332114" stroke-width="2.4"/>' +
        '<path d="M36 62 Q50 70 64 62" fill="none" stroke="#281a10" stroke-width="2.5" stroke-linecap="round"/>' +
        '</g>';
    } else if (speaker === 'shurshik') {
      inner =
        '<g>' +
        '<polygon points="22,42 26,12 44,32" fill="#e07a3d" stroke="#2e1b10" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<polygon points="78,42 74,12 56,32" fill="#e07a3d" stroke="#2e1b10" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<polygon points="22,42 50,26 78,42 70,74 50,84 30,74" fill="#e88242" stroke="#2e1b10" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<polygon points="26,56 50,84 30,74" fill="#f7eed7"/>' +
        '<polygon points="74,56 50,84 70,74" fill="#f7eed7"/>' +
        '<circle cx="39" cy="52" r="3.6" fill="#26160d"/>' +
        '<circle cx="61" cy="52" r="3.6" fill="#26160d"/>' +
        '<circle cx="40" cy="51" r="1.2" fill="#fff"/>' +
        '<circle cx="62" cy="51" r="1.2" fill="#fff"/>' +
        '<polygon points="45,74 55,74 50,82" fill="#26160d"/>' +
        '</g>';
    } else if (speaker === 'crow') {
      inner =
        '<g>' +
        '<path d="M48 48 L4 25 L20 71 L48 64 L80 71 L96 25 Z" fill="#302a3d" stroke="#d5b28b" stroke-width="3"/>' +
        '<ellipse cx="50" cy="54" rx="18" ry="28" fill="#302a3d" stroke="#d5b28b" stroke-width="3"/>' +
        '<circle cx="50" cy="35" r="19" fill="#f2e5c9" stroke="#38261b" stroke-width="3"/>' +
        '<circle cx="42" cy="35" r="4" fill="#d9a952"/>' +
        '<circle cx="59" cy="35" r="4" fill="#d9a952"/>' +
        '<polygon points="44,44 60,44 52,55" fill="#e4ae4e" stroke="#38261b" stroke-width="2"/>' +
        '<circle cx="20" cy="56" r="5" fill="#d9ad59" stroke="#38261b" stroke-width="2"/>' +
        '<circle cx="80" cy="56" r="5" fill="#d9ad59" stroke="#38261b" stroke-width="2"/>' +
        '</g>';
    } else if (speaker === 'leviathan') {
      inner =
        '<g>' +
        '<path d="M22 70 Q5 80 13 34 M78 70 Q95 80 87 34" fill="none" stroke="#3e6870" stroke-width="11" stroke-linecap="round"/>' +
        '<rect x="17" y="24" width="66" height="62" rx="7" fill="#4d7279" stroke="#39271a" stroke-width="3"/>' +
        '<path d="M22 34 Q35 24 50 41 Q65 24 78 34 L76 76 Q63 66 50 82 Q37 66 24 76 Z" fill="#f3e8d0" stroke="#39271a" stroke-width="3"/>' +
        '<path d="M50 41 L50 82" stroke="#39271a" stroke-width="2"/>' +
        '<circle cx="36" cy="55" r="5" fill="#2b4653"/>' +
        '<circle cx="64" cy="55" r="5" fill="#2b4653"/>' +
        '<circle cx="50" cy="80" r="4" fill="#d9aa55" stroke="#39271a" stroke-width="2"/>' +
        '</g>';
    } else if (speaker === 'tailor') {
      inner =
        '<g>' +
        '<path d="M30 52 L70 52 L84 97 L16 97 Z" fill="#423351" stroke="#d6b993" stroke-width="3"/>' +
        '<path d="M22 50 L50 8 L78 50 L72 76 L28 76 Z" fill="#ece0c9" stroke="#37261d" stroke-width="3"/>' +
        '<circle cx="40" cy="48" r="4" fill="#c76b7d"/>' +
        '<circle cx="60" cy="48" r="4" fill="#c76b7d"/>' +
        '<path d="M30 85 L70 85" fill="none" stroke="#d7a2b0" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<circle cx="18" cy="67" r="5" fill="#dfb879" stroke="#37261d" stroke-width="2"/>' +
        '<circle cx="82" cy="67" r="5" fill="#dfb879" stroke="#37261d" stroke-width="2"/>' +
        '</g>';
    } else if (speaker === 'yaga') {
      inner =
        '<g>' +
        '<path d="M20 52 C18 20, 82 20, 80 52 L86 86 L14 86 Z" fill="#7a3b2e" stroke="#2c1910" stroke-width="3"/>' +
        '<path d="M30 50 C30 30, 70 30, 70 50 C70 68, 30 68, 30 50 Z" fill="#e9d2ad" stroke="#2c1910" stroke-width="2.6"/>' +
        '<circle cx="43" cy="47" r="3.4" fill="#2c1910"/>' +
        '<circle cx="58" cy="47" r="3.4" fill="#2c1910"/>' +
        '<path d="M44 59 Q50 54 57 59" fill="none" stroke="#2c1910" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M50 50 L47 56 L53 56 Z" fill="#c79a6b" stroke="#2c1910" stroke-width="1.6"/>' +
        '<path d="M34 74 L66 74 L72 98 L28 98 Z" fill="#5a4634" stroke="#2c1910" stroke-width="2.6"/>' +
        '<path d="M70 20 L84 8" stroke="#8a6a44" stroke-width="5" stroke-linecap="round"/>' +
        '</g>';
    } else if (speaker === 'witch') {
      inner =
        '<g>' +
        '<path d="M8 78 L92 68 L92 78 L8 88 Z" fill="#6b4a2c" stroke="#2c1c10" stroke-width="2.4"/>' +
        '<path d="M8 78 L-2 70 L2 88 Z" fill="#caa96e" stroke="#2c1c10" stroke-width="2"/>' +
        '<path d="M34 98 L40 62 L60 62 L66 98 Z" fill="#23202c" stroke="#0c0a10" stroke-width="2.6"/>' +
        '<circle cx="50" cy="48" r="19" fill="#c9b391" stroke="#14100c" stroke-width="2.6"/>' +
        '<path d="M14 44 L42 8 L52 40 L58 8 L86 44 L78 48 L50 34 L22 48 Z" fill="#191420" stroke="#14100c" stroke-width="2.4"/>' +
        '<rect x="30" y="34" width="40" height="7" fill="#7a4fc0"/>' +
        '<circle cx="43" cy="49" r="3.2" fill="#c77dff"/>' +
        '<circle cx="57" cy="49" r="3.2" fill="#c77dff"/>' +
        '<path d="M50 52 L47 58 L53 58 Z" fill="#a88f6e"/>' +
        '<path d="M43 63 Q50 66 57 63" fill="none" stroke="#14100c" stroke-width="2" stroke-linecap="round"/>' +
        '</g>';
    } else if (speaker === 'matryona') {
      inner =
        '<g>' +
        '<line x1="34" y1="0" x2="34" y2="26" stroke="#eee0c2" stroke-width="2"/>' +
        '<line x1="66" y1="0" x2="66" y2="26" stroke="#eee0c2" stroke-width="2"/>' +
        '<path d="M16 48 A34 34 0 0 1 84 48 L72 56 L28 56 Z" fill="#c97447" stroke="#2c1910" stroke-width="2.8"/>' +
        '<circle cx="50" cy="24" r="4" fill="#ffe27a" stroke="#2c1910" stroke-width="1.5"/>' +
        '<path d="M24 98 L34 72 L66 72 L76 98 Z" fill="#8f3b49" stroke="#2c1910" stroke-width="2.6"/>' +
        '<circle cx="50" cy="54" r="22" fill="#f6ebd5" stroke="#2c1910" stroke-width="2.6"/>' +
        '<circle cx="37" cy="59" r="4" fill="#e0706c" opacity="0.5"/>' +
        '<circle cx="63" cy="59" r="4" fill="#e0706c" opacity="0.5"/>' +
        '<circle cx="42" cy="51" r="3" fill="#2c1910"/>' +
        '<circle cx="58" cy="51" r="3" fill="#2c1910"/>' +
        '<path d="M44 63 Q50 67 56 63" fill="none" stroke="#2c1910" stroke-width="2.2" stroke-linecap="round"/>' +
        '</g>';
    } else {
      inner =
        '<g>' +
        '<circle cx="50" cy="52" r="32" fill="#ffe48f" opacity="0.35"/>' +
        '<rect x="35" y="34" width="30" height="40" rx="5" fill="#fff0a6" stroke="#382212" stroke-width="2.8"/>' +
        '<polygon points="30,34 50,18 70,34" fill="#5e3a1f" stroke="#2c190f" stroke-width="2.5"/>' +
        '<line x1="50" y1="34" x2="50" y2="74" stroke="#5e3a1f" stroke-width="2"/>' +
        '<circle cx="50" cy="54" r="7" fill="#fffbe0"/>' +
        '</g>';
    }
    return (
      '<div class="portrait-box" style="width:' + sz + 'px;height:' + sz + 'px">' +
      '<div class="portrait-ribs"></div>' +
      '<svg viewBox="0 0 100 100" class="portrait-svg">' + inner + '</svg>' +
      '</div>'
    );
  }

  function studioSignatureHtml() {
    return (
      '<div class="studio-signature" aria-label="Retro Nastya studio">' +
      '<svg viewBox="0 0 46 47" width="39" height="42" fill="none" aria-hidden="true">' +
      '<path d="m3 11 15 6 5-6 6 6 14-8-3 19-17 15L7 30Z" fill="#dfba7e"/>' +
      '<path d="m3 11 16 14-12 5Z" fill="#b78149"/><path d="m43 9-16 16 13 3Z" fill="#f3d2a0"/>' +
      '<path d="m7 30 12-5 4 18Z" fill="#f6e2bf"/><path d="m40 28-13-3-4 18Z" fill="#d8ad76"/>' +
      '<path d="m18 17 5-6 6 6-6 17Z" fill="#edcd98"/><path d="m19 36 4 7 4-7Z" fill="#553d2d"/>' +
      '<path d="m12 25 5 2m13-1 5-3" stroke="#4b382b" stroke-width="1.6"/>' +
      '</svg>' +
      '<span>Retro Nastya<small>STUDIO</small></span>' +
      '</div>'
    );
  }

  function titleFlourishHtml() {
    return (
      '<svg class="title-flourish" viewBox="0 0 92 60" fill="none" aria-hidden="true">' +
      '<path d="m52 7 2.9 10.1L65 20l-10.1 3L52 34l-3-11-10-3 10-2.9Z" fill="#d5ad6b"/>' +
      '<path d="m77 29 1.7 6.5L85 37l-6.3 1.7L77 45l-1.7-6.3L69 37l6.3-1.5Z" fill="#edc996"/>' +
      '<circle cx="34" cy="37" r="2" fill="#c49c65"/><circle cx="69" cy="8" r="1.5" fill="#e6be7b"/>' +
      '<path d="M3 51c7 2 15 0 22-5" stroke="#d4af74" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="2 6"/>' +
      '</svg>'
    );
  }

  // =========================================================================
  // Bootstrap game & reactive vanilla DOM overlay
  // =========================================================================
  function init() {
    var canvas = document.getElementById('game-canvas');
    var uiRoot = document.getElementById('ui-root');
    if (!canvas || !uiRoot) return;

    var ui = {
      titlePage: 'main', // 'main' | 'difficulty'
      pauseTab: 'menu',  // 'menu' | 'postcards' | 'controls'
      menuFocus: 0,
      fullscreen: Boolean(document.fullscreenElement),
      screenHint: '',
      lastRenderKey: '',
      lastScreen: '',
      hud: null,
    };

    var engine = new CardboardGameEngine(canvas, function (snapshot) {
      var prevScreen = ui.lastScreen;
      ui.hud = snapshot;
      if (snapshot.screen !== prevScreen) {
        ui.menuFocus = 0;
        if (snapshot.screen === 'title') ui.titlePage = 'main';
        if (snapshot.screen === 'paused') ui.pauseTab = 'menu';
        ui.lastScreen = snapshot.screen;
      }
      renderUi();
    });

    // Restore saved difficulty & mute preference if present
    var savedDiff = safeStorageGet('nastya_difficulty');
    if (savedDiff === 'easy' || savedDiff === 'normal' || savedDiff === 'hard') {
      engine.setDifficulty(savedDiff);
    }

    // Unlock Web Audio on first gesture
    var unlockAudio = function () { audio.unlock(); };
    window.addEventListener('pointerdown', unlockAudio);
    window.addEventListener('keydown', unlockAudio);

    document.addEventListener('fullscreenchange', function () {
      ui.fullscreen = Boolean(document.fullscreenElement);
      ui.lastRenderKey = '';
      renderUi();
    });

    function toggleFullscreen() {
      try {
        var req = document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen();
        if (req && typeof req.catch === 'function') {
          req.catch(function () {
            ui.screenHint = 'Полноэкранный режим недоступен в этом окне.';
            ui.lastRenderKey = '';
            renderUi();
            setTimeout(function () { ui.screenHint = ''; ui.lastRenderKey = ''; renderUi(); }, 2800);
          });
        }
      } catch (_) {
        ui.screenHint = 'Полноэкранный режим недоступен в этом окне.';
        ui.lastRenderKey = '';
        renderUi();
      }
    }

    function getMenuItems() {
      return Array.prototype.slice.call(uiRoot.querySelectorAll('[data-menu-item]'));
    }

    function moveMenuFocus(dir) {
      var items = getMenuItems();
      if (!items.length) return;
      var cur = items.indexOf(document.activeElement);
      var idx = cur < 0 ? (dir > 0 ? 0 : items.length - 1) : (cur + dir + items.length) % items.length;
      items[idx].focus();
      audio.playUiClick();
    }

    function activateFocused() {
      var cur = document.activeElement;
      if (cur && cur.closest && cur.closest('.storybook-cover') && (cur.tagName === 'BUTTON' || cur.tagName === 'A')) {
        cur.click();
      } else {
        var items = getMenuItems();
        if (items[0]) items[0].click();
      }
    }

    // Gamepad & menu input hook from the engine loop
    engine.onMenuInput = function (input) {
      var h = ui.hud;
      if (!h) return;

      if (h.screen === 'title') {
        if (input.navBack && ui.titlePage !== 'main') {
          audio.playUiClick();
          ui.titlePage = 'main';
          ui.lastRenderKey = '';
          renderUi();
        } else if (input.navUp || input.navLeft) {
          moveMenuFocus(-1);
        } else if (input.navDown || input.navRight) {
          moveMenuFocus(1);
        } else if (input.navConfirm) {
          activateFocused();
        }
      } else if (h.screen === 'paused') {
        // Секретный код разработчика: вниз, вверх, вверх, влево, вниз, вниз,
        // вправо, вправо, вверх — включает/выключает бессмертие для тестов.
        var cheatDirs = [];
        if (input.navUp) cheatDirs.push('up');
        if (input.navDown) cheatDirs.push('down');
        if (input.navLeft) cheatDirs.push('left');
        if (input.navRight) cheatDirs.push('right');
        if (cheatDirs.length === 1) {
          var cheatSeq = ui.cheatSeq || (ui.cheatSeq = ['down', 'up', 'up', 'left', 'down', 'down', 'right', 'right', 'up']);
          var cheatPos = ui.cheatPos || 0;
          if (cheatDirs[0] === cheatSeq[cheatPos]) {
            cheatPos++;
            if (cheatPos >= cheatSeq.length) {
              cheatPos = 0;
              ui.pauseTab = 'menu';
              ui.menuFocus = 0;
              engine.toggleGodmode();
            } else {
              audio.playUiClick();
            }
            ui.cheatPos = cheatPos;
            ui.lastRenderKey = '';
            renderUi();
          } else {
            ui.cheatPos = (cheatDirs[0] === cheatSeq[0]) ? 1 : 0;
          }
        }
        if (input.navBack) {
          engine.resumeGame();
          return;
        }
        var tabs = ['menu', 'postcards', 'controls'];
        if (input.navLeft || input.navRight) {
          var dir = input.navRight ? 1 : -1;
          var ti = tabs.indexOf(ui.pauseTab);
          audio.playUiClick();
          ui.pauseTab = tabs[(ti + dir + tabs.length) % tabs.length];
          ui.menuFocus = 0;
          ui.lastRenderKey = '';
          renderUi();
        } else if (ui.pauseTab === 'menu') {
          if (input.navUp || input.navDown) {
            audio.playUiClick();
            ui.menuFocus = (ui.menuFocus + (input.navDown ? 1 : 3)) % 4;
            ui.lastRenderKey = '';
            renderUi();
          } else if (input.navConfirm) {
            if (ui.menuFocus === 0) engine.resumeGame();
            else if (ui.menuFocus === 1) engine.startNewGame();
            else if (ui.menuFocus === 2) engine.toggleMute();
            else engine.returnToTitle();
          }
        }
      } else if (h.screen === 'epilogue') {
        if (input.navLeft || input.navRight || input.navUp || input.navDown) {
          audio.playUiClick();
          ui.menuFocus = (ui.menuFocus + 1) % 3;
          ui.lastRenderKey = '';
          renderUi();
        } else if (input.navConfirm) {
          if (ui.menuFocus === 0) engine.showCredits();
          else if (ui.menuFocus === 1) engine.startNewGame();
          else engine.returnToTitle();
        }
      } else if (h.screen === 'credits' && (input.navConfirm || input.navBack)) {
        engine.returnToTitle();
      }
    };

    // Synchronous keyboard handling for title screen links so links open reliably
    uiRoot.addEventListener('keydown', function (event) {
      if (!ui.hud || ui.hud.screen !== 'title') return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.key === 'Tab') return;
      var code = event.code;
      var dir = (code === 'ArrowUp' || code === 'ArrowLeft' || code === 'KeyW' || code === 'KeyA') ? -1
        : (code === 'ArrowDown' || code === 'ArrowRight' || code === 'KeyS' || code === 'KeyD') ? 1 : 0;
      if (dir || code === 'Escape' || code === 'Backspace' || code === 'Enter' || code === 'Space' || code === 'KeyE') {
        event.stopPropagation();
        inputManager.inputMode = 'keyboard';
        audio.unlock();
        if (code === 'Enter' && !event.repeat) return;
        event.preventDefault();
        if (event.repeat) return;
        if (dir) moveMenuFocus(dir);
        else if (code === 'Escape' || code === 'Backspace') {
          if (ui.titlePage !== 'main') {
            audio.playUiClick();
            ui.titlePage = 'main';
            ui.lastRenderKey = '';
            renderUi();
          }
        } else {
          activateFocused();
        }
      }
    });

    // Event delegation for all buttons in uiRoot
    uiRoot.addEventListener('click', function (event) {
      var target = event.target && event.target.closest ? event.target.closest('[data-action]') : null;
      if (!target) return;
      var action = target.getAttribute('data-action');
      audio.unlock();

      if (action === 'skip-splash') {
        engine.skipSplash();
      } else if (action === 'start-game') {
        engine.startNewGame();
      } else if (action === 'open-difficulty') {
        audio.playUiClick();
        ui.titlePage = 'difficulty';
        ui.lastRenderKey = '';
        renderUi();
      } else if (action === 'back-main') {
        audio.playUiClick();
        ui.titlePage = 'main';
        ui.lastRenderKey = '';
        renderUi();
      } else if (action === 'set-difficulty') {
        var diff = target.getAttribute('data-diff');
        if (diff === 'easy' || diff === 'normal' || diff === 'hard') {
          audio.playUiClick();
          safeStorageSet('nastya_difficulty', diff);
          engine.setDifficulty(diff);
        }
      } else if (action === 'toggle-mute') {
        engine.toggleMute();
      } else if (action === 'toggle-fullscreen') {
        toggleFullscreen();
      } else if (action === 'pause') {
        ui.pauseTab = 'menu';
        ui.menuFocus = 0;
        engine.pauseGame();
      } else if (action === 'resume') {
        engine.resumeGame();
      } else if (action === 'return-title') {
        engine.returnToTitle();
      } else if (action === 'set-pause-tab') {
        audio.playUiClick();
        ui.pauseTab = target.getAttribute('data-tab') || 'menu';
        ui.menuFocus = 0;
        ui.lastRenderKey = '';
        renderUi();
      } else if (action === 'advance-dialogue') {
        engine.advanceDialogueByClick();
      } else if (action === 'select-choice') {
        event.stopPropagation();
        var idx = parseInt(target.getAttribute('data-choice') || '0', 10);
        engine.selectDialogueChoiceByClick(idx);
      } else if (action === 'dismiss-postcard') {
        engine.dismissPostcardModal();
      } else if (action === 'show-credits') {
        engine.showCredits();
      }
    });

    function computeRenderKey(h) {
      if (h.screen === 'splash') return 'splash';
      if (h.screen === 'gameover') return 'gameover';
      if (h.screen === 'death') return 'death:' + h.lives + '/' + h.maxLives;
      if (h.screen === 'credits') return 'credits:' + h.totalLevels + ':' + h.totalStars + ':' + h.postcardsFound.length;
      if (h.screen === 'title') {
        return 'title:' + ui.titlePage + ':' + h.difficulty + ':' + h.muted + ':' + h.inputMode + ':' + h.gamepadConnected + ':' + h.gamepadName + ':' + ui.fullscreen + ':' + ui.screenHint;
      }
      if (h.screen === 'epilogue') {
        return 'epilogue:' + ui.menuFocus + ':' + h.starsCollected + ':' + h.postcardsFound.length + ':' + h.playTimeSeconds;
      }
      // Playing or Paused: include live HUD counters
      var dlgKey = h.dialogue
        ? h.dialogue.id + ':' + h.dialogue.currentIndex + ':' + Math.floor(h.dialogue.charCount) + ':' + h.dialogue.selectedChoice
        : '';
      var bossKey = h.bossBar ? h.bossBar.name + ':' + h.bossBar.knotsRestored + '/' + h.bossBar.totalKnots : '';
      var notifKey = h.notification ? h.notification.text : '';
      var pcKey = h.newestPostcard ? h.newestPostcard.id : '';
      var touchMode = document.body.classList.contains('touch-device') || document.body.classList.contains('touch-active');
      return [
        h.screen, ui.pauseTab, ui.menuFocus, h.chapterIndex, h.hp, h.maxHp, h.lives, h.maxLives,
        h.difficulty, h.sealsCollected, h.sealsRequired, h.starsCollected, h.totalStars,
        h.postcardsFound.length, h.threads.emerald, h.threads.gold, h.threads.crimson,
        h.canGlide, h.lanternReady >= 0.99, h.chapterBannerTimer > 0, h.vertical, h.altitudePercent,
        h.flight, h.flightProgress, h.flightSpeed, h.burning, h.wind, h.broom, h.burningProgress, h.timeLeft, h.godmode, ui.cheatPos || 0,
        h.night, h.dungeon, h.fog, h.wellPhase, h.inputMode, h.gamepadConnected, h.muted, touchMode,
        dlgKey, bossKey, notifKey, pcKey,
      ].join('|');
    }

    function renderSplash() {
      return (
        '<div class="splash-screen" data-action="skip-splash" title="Нажмите, чтобы пропустить">' +
        '<div class="studio-halo"></div>' +
        '<div class="studio-mark">' +
        '<div class="studio-mark-inner"></div>' +
        '<span class="studio-mark-rn">RN</span>' +
        '<div class="brass-brad brad-tr"></div>' +
        '<div class="brass-brad brad-bl"></div>' +
        '</div>' +
        '<div class="studio-wordmark">' +
        '<div class="studio-wordmark-main">Retro Nastya</div>' +
        '<div class="studio-wordmark-sub">studio</div>' +
        '</div>' +
        '<div class="studio-tagline">Истории, вырезанные с любовью</div>' +
        '</div>'
      );
    }

    function renderTitle(h) {
      var isDiff = ui.titlePage === 'difficulty';
      var padMode = h.inputMode === 'gamepad';
      var fsBtn = document.fullscreenEnabled
        ? '<button class="cover-tool screen-tool" data-action="toggle-fullscreen" aria-label="' +
          (ui.fullscreen ? 'Выйти из полного экрана' : 'На весь экран') + '">' +
          iconSvg(ui.fullscreen ? 'shrink' : 'expand', 18) +
          '</button>'
        : '';

      var body = '';
      if (!isDiff) {
        body =
          '<section class="cover-main cover-enter" aria-labelledby="game-title">' +
          '<div class="cover-kicker"><span class="kicker-rule" aria-hidden="true"></span>Картонная сказка</div>' +
          '<h1 id="game-title" class="game-title"><span class="title-first">Настя <em>и</em>' + titleFlourishHtml() + '</span><span class="title-second">Картонный Лес</span></h1>' +
          '<p class="cover-description">Зажги Меловой Фонарик и раскрой тайну<br>заколдованного леса.</p>' +
          '<nav class="story-actions" aria-label="Главное меню">' +
          '<button data-menu-item="start" data-action="start-game" class="story-action start-action">' +
          iconSvg('play', 19) + '<span>Начать сказку</span>' + iconSvg('next', 21) +
          '</button>' +
          '<button data-menu-item="difficulty" data-action="open-difficulty" class="story-action quiet-action difficulty-action">' +
          iconSvg('difficulty', 22) +
          '<span>Сложность <small>' + esc(DIFFICULTY_LABEL[h.difficulty]) + '</small></span>' +
          '<b class="difficulty-badge">' + h.maxLives + ' ' + esc(livesWord(h.maxLives)) + '</b>' +
          '</button>' +
          '<a data-menu-item="controls" href="./controls.html" class="story-action quiet-action">' +
          iconSvg('pad', 22) + '<span>Управление</span>' +
          '</a>' +
          '<a data-menu-item="author" href="./author.html" class="story-action quiet-action">' +
          iconSvg('feather', 22) + '<span>Автор</span>' +
          '</a>' +
          '</nav>' +
          '</section>';
      } else {
        var optsHtml = DIFFICULTY_OPTIONS.map(function (opt) {
          var sel = h.difficulty === opt.id;
          return (
            '<button data-menu-item="' + opt.id + '" data-action="set-difficulty" data-diff="' + opt.id + '" ' +
            'class="difficulty-option' + (sel ? ' selected' : '') + '" aria-pressed="' + sel + '">' +
            '<span class="difficulty-count"><b>' + opt.lives + '</b><small>' + esc(livesWord(opt.lives)) + '</small></span>' +
            '<span class="difficulty-option-text"><strong>' + esc(opt.title) + '</strong><small>' + esc(opt.description) + '</small></span>' +
            '<span class="difficulty-check" aria-hidden="true">' + (sel ? '✓' : '') + '</span>' +
            '</button>'
          );
        }).join('');
        body =
          '<section class="menu-letter cover-enter" aria-labelledby="sheet-title">' +
          '<span class="letter-tape" aria-hidden="true"></span>' +
          '<div class="letter-kicker">Выбор приключения</div>' +
          '<h2 id="sheet-title">Сложность</h2>' +
          '<p class="difficulty-intro">Сложность меняет только число жизней на всю игру.</p>' +
          '<div class="difficulty-options" role="group" aria-label="Уровень сложности">' + optsHtml + '</div>' +
          '<p class="difficulty-note">Выбранная сложность применяется при запуске сказки.</p>' +
          '<div class="letter-footer-nav">' +
          '<button data-menu-item="back" data-action="back-main" class="letter-back">' + iconSvg('back', 18) + 'В главное меню</button>' +
          '</div>' +
          '</section>';
      }

      return (
        '<main class="storybook-cover cover-page-' + ui.titlePage + '" data-input="' + esc(h.inputMode) + '">' +
        '<div class="cover-scenery" aria-hidden="true"></div>' +
        '<div class="cover-shading" aria-hidden="true"></div>' +
        '<div class="forest-lights" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
        '<header class="cover-topbar">' +
        studioSignatureHtml() +
        '<div class="cover-tools">' +
        '<button class="cover-tool" data-action="toggle-mute" aria-pressed="' + (!h.muted) + '">' +
        iconSvg(h.muted ? 'muted' : 'sound', 18) + '<span>Звук ' + (h.muted ? 'выкл.' : 'вкл.') + '</span>' +
        '</button>' +
        fsBtn +
        '</div>' +
        (ui.screenHint ? '<p class="screen-hint" role="status">' + esc(ui.screenHint) + '</p>' : '') +
        '</header>' +
        '<div class="cover-content">' + body + '</div>' +
        '<footer class="cover-footer">' +
        '<div class="menu-key-guide">' +
        '<span class="key-group">' + (padMode ? '<kbd>Стик</kbd>' : '<kbd>↑</kbd><kbd>↓</kbd>') + '<span>Навигация</span></span>' +
        '<span class="key-group"><kbd>' + (padMode ? 'A' : 'Enter') + '</kbd><span>Выбор</span></span>' +
        '</div>' +
        '<span class="pad-status"><i class="' + (h.gamepadConnected ? 'connected' : '') + '"></i>' +
        iconSvg('pad', 17) + (h.gamepadConnected ? esc(h.gamepadName) : 'Геймпад поддерживается') +
        '</span>' +
        '</footer>' +
        '</main>'
      );
    }

    function renderDeath(h) {
      return (
        '<div class="death-overlay">' +
        '<div class="cardboard-panel death-card">' +
        '<div class="masking-tape tape-tl"></div>' +
        '<div class="font-hand" style="font-size:38px;font-weight:700;color:#7b3135;margin-bottom:4px">Ой, Настя упала!</div>' +
        '<p style="margin:0 0 8px;font-size:14px;font-weight:700;color:#3d291a">Сердца закончились. Осталось жизней: ' + h.lives + ' из ' + h.maxLives + '.</p>' +
        '<p class="font-hand" style="margin:0;font-size:22px;font-weight:700;color:#5a3b22">Уровень начинается заново…</p>' +
        '</div>' +
        '</div>'
      );
    }

    function renderGameOver() {
      return (
        '<section class="game-ending" role="status" aria-live="polite" aria-labelledby="game-over-title">' +
        '<div class="ending-ornament" aria-hidden="true"><svg viewBox="0 0 20 24" fill="currentColor"><path d="m10 0 2.5 8.8L20 12l-7.5 3.1L10 24l-2.5-8.9L0 12l7.5-3.2Z"/></svg></div>' +
        '<h1 id="game-over-title">КОНЕЦ ИГРЫ</h1>' +
        '<p>Все жизни потрачены.</p>' +
        '<button class="ending-restart" data-action="return-title">Заново <small>на главный экран</small></button>' +
        '<div class="ending-return">Или дождись возвращения к заставке<div class="ending-timer" aria-hidden="true"></div></div>' +
        '</section>'
      );
    }

    function renderEpilogue(h) {
      var postcardTotal = Object.keys(POSTCARDS).length;
      return (
        '<div class="modal-backdrop">' +
        '<div class="cardboard-panel modal-card modal-card-wide">' +
        '<div class="masking-tape tape-tl"></div>' +
        '<div class="masking-tape tape-tr"></div>' +
        '<span class="epilogue-badge">✦ Сказка завершена ✦</span>' +
        '<h2 class="epilogue-title">Занавес не закрывается!</h2>' +
        '<div class="epilogue-portraits">' +
        '<div style="transform:rotate(-3deg)">' + portraitHtml('nastya', 82) + '</div>' +
        '<div style="font-size:28px">✨🧵✨</div>' +
        '<div style="transform:rotate(3deg)">' + portraitHtml('matryona', 82) + '</div>' +
        '</div>' +
        '<div class="sketch-paper epilogue-text">' +
        'Когда Настя открыла глаза, за окном бабушкиной мастерской всё ещё тихо шуршал дождь. ' +
        'На столе стоял её картонный лес — только теперь он переливался яркой Изумрудной, Золотой и Алой гуашью! ' +
        'А рядом с тёплой лампой, улыбаясь нарисованными глазами, сидела бережно расправленная кукла Матрёна. ' +
        'Никто больше не останется забытым в коробке.' +
        '</div>' +
        '<div class="epilogue-stats">' +
        '<div class="sketch-paper epilogue-stat"><div class="epilogue-stat-label">Звёздочки-наклейки</div><div class="epilogue-stat-val" style="color:#b87914">★ ' + h.starsCollected + ' / ' + h.totalStars + '</div></div>' +
        '<div class="sketch-paper epilogue-stat"><div class="epilogue-stat-label">Открытки бабушки</div><div class="epilogue-stat-val" style="color:#9c3b3f">✉ ' + h.postcardsFound.length + ' / ' + postcardTotal + '</div></div>' +
        '<div class="sketch-paper epilogue-stat"><div class="epilogue-stat-label">Время в сказке</div><div class="epilogue-stat-val" style="color:#336455">⏱ ' + formatTime(h.playTimeSeconds) + '</div></div>' +
        '</div>' +
        '<div class="epilogue-actions">' +
        '<button data-action="show-credits" class="cardboard-btn cardboard-btn-primary' + (ui.menuFocus === 0 ? ' cardboard-btn-focused' : '') + '" style="padding:10px 24px;font-family:Caveat,cursive;font-size:24px;font-weight:700">🎬 Титры и истории</button>' +
        '<button data-action="start-game" class="cardboard-btn' + (ui.menuFocus === 1 ? ' cardboard-btn-focused' : '') + '" style="padding:10px 22px;font-weight:800">↺ Сыграть ещё раз</button>' +
        '<button data-action="return-title" class="cardboard-btn' + (ui.menuFocus === 2 ? ' cardboard-btn-focused' : '') + '" style="padding:10px 22px;font-weight:800">В главное меню</button>' +
        '</div>' +
        '</div>' +
        '</div>'
      );
    }

    function renderCredits(h) {
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var rolesHtml = CREDIT_ROLES.map(function (r) {
        return '<div class="credit-role"><span>' + esc(r.role) + '</span><strong>' + esc(r.name) + '</strong></div>';
      }).join('');
      var storiesHtml = CREDIT_STORY.map(function (part, i) {
        var num = (i + 1 < 10 ? '0' : '') + (i + 1);
        return '<article class="credit-story"><small>' + num + '</small><h3>' + esc(part.title) + '</h3><p>' + esc(part.text) + '</p></article>';
      }).join('');
      var jokesHtml = CREDIT_JOKES.map(function (j) {
        return '<li>' + esc(j) + '</li>';
      }).join('');
      var castHtml = CREDIT_CAST.map(function (a) {
        return '<div><dt>' + esc(a.name) + '</dt><dd>' + esc(a.note) + '</dd></div>';
      }).join('');

      return (
        '<section class="credits-screen" aria-label="Титры игры">' +
        '<div class="credits-stars" aria-hidden="true"></div>' +
        '<button class="credits-skip" data-action="return-title">Пропустить титры ▶</button>' +
        '<div class="credits-viewport' + (reduced ? ' credits-static' : '') + '">' +
        '<div class="credits-reel" id="credits-reel">' +
        '<header class="credits-head"><p class="credits-kicker">Картонная сказка-диорама</p><h1>Настя и<br>Картонный Лес</h1><div class="credits-rule"></div></header>' +
        '<div class="credits-roles">' + rolesHtml + '</div>' +
        '<section class="credits-block"><h2>История игры</h2>' + storiesHtml + '</section>' +
        '<section class="credits-block"><h2>Шутки из Картонного Леса</h2><ul class="credits-jokes">' + jokesHtml + '</ul></section>' +
        '<section class="credits-block"><h2>Действующие лица</h2><dl class="credits-cast">' + castHtml + '</dl></section>' +
        '<div class="credits-stats">' +
        '<div><b>' + h.totalLevels + '</b><span>уровней</span></div>' +
        '<div><b>' + h.totalStars + '</b><span>звёздочек</span></div>' +
        '<div><b>' + h.postcardsFound.length + '</b><span>открыток</span></div>' +
        '</div>' +
        '<footer class="credits-end">' +
        '<p>Спасибо, что доиграли до конца.</p>' +
        '<strong>Retro Nastya studio</strong>' +
        '<small class="credits-smallprint">' + esc(CREDIT_FOOTER) + '</small>' +
        '</footer>' +
        '</div>' +
        '</div>' +
        '</section>'
      );
    }

    function renderPlayingOrPaused(h) {
      var isPad = h.inputMode === 'gamepad';
      var isTouch = document.body.classList.contains('touch-device') ||
        document.body.classList.contains('touch-active') ||
        (window.CardboardTouch && window.CardboardTouch.isTouchDevice);
      var postcardTotal = Object.keys(POSTCARDS).length;

      var heartsHtml = '';
      for (var i = 0; i < h.maxHp; i++) {
        heartsHtml += '<span class="hud-heart' + (i < h.hp ? '' : ' lost') + '">❤️</span>';
      }

      var livesHtml = '';
      for (var j = 0; j < h.maxLives; j++) {
        livesHtml += '<span class="hud-life-dot' + (j < h.lives ? '' : ' lost') + '"></span>';
      }

      var threadsHtml = ['emerald', 'gold', 'crimson'].map(function (tc) {
        var has = h.threads[tc];
        var meta = THREAD_META[tc];
        return '<div class="hud-thread' + (has ? ' has' : '') + '" title="' + meta.label + ' Нить"' +
          (has ? ' style="background-color:' + meta.color + '"' : '') + '>' + (has ? '✓' : '') + '</div>';
      }).join('');

      var bossHtml = '';
      if (h.bossBar) {
        var knotsHtml = '';
        for (var k = 0; k < h.bossBar.totalKnots; k++) {
          var cls = k < h.bossBar.knotsRestored ? ' c' + (k % 3) : '';
          knotsHtml += '<span class="hud-boss-knot' + cls + '"></span>';
        }
        bossHtml =
          '<div class="cardboard-panel hud-boss-bar">' +
          '<div class="hud-boss-name">' + esc(h.bossBar.name) + '</div>' +
          '<div class="hud-boss-knots">' + knotsHtml + '</div>' +
          '</div>';
      }

      var bannerHtml = (h.chapterBannerTimer > 0 && !h.dialogue)
        ? '<div class="cardboard-panel chapter-banner">' +
          '<div class="masking-tape tape-tl"></div><div class="masking-tape tape-tr"></div>' +
          '<div class="chapter-banner-roman">' + esc(h.chapterRoman) + '</div>' +
          '<div class="chapter-banner-title">' + esc(h.chapterTitle) + '</div>' +
          '<div class="chapter-banner-sub">' + esc(h.chapterSubtitle) + '</div>' +
          '</div>'
        : '';

      var toastHtml = h.notification
        ? '<div class="cardboard-panel-dark hud-toast"><span style="color:' + esc(h.notification.color) + '">✦ ' + esc(h.notification.text) + '</span></div>'
        : '';

      var windHtml = (h.wind > 0 && h.screen === 'playing')
        ? '<div class="burning-hud" style="top:140px">' +
          '<div class="burning-row"><span>💨 ' + (h.wind === 2 ? 'ПОРЫВ ВЕТРА ' + (h.windDir > 0 ? '→' : '←') : 'Ветер усиливается…') + '</span></div>' +
          '</div>'
        : '';

      var burningHtml = (h.burning && h.screen === 'playing')
        ? '<div class="burning-hud">' +
          '<div class="burning-row"><span>🔥 ОГОНЬ ПОЗАДИ</span>' +
          '<strong class="' + (h.timeLeft <= 15 ? 'urgent' : '') + '">⏱ ' + formatTime(h.timeLeft) + '</strong></div>' +
          '<div class="burning-track"><i style="width:' + Math.min(100, h.burningProgress) + '%"></i></div>' +
          '<span class="burning-note">Беги! Прыгай по грибам и мостам — не останавливайся</span>' +
          '</div>'
        : '';

      var flightHtml = (h.flight && h.screen === 'playing')
        ? '<div class="flight-progress">' +
          '<div class="flight-progress-label"><span>' + (h.broom ? 'Полёт на метле' : 'Полёт на Оригами-Планере') + '</span><strong>' + h.flightProgress + '%</strong></div>' +
          '<div class="flight-progress-track"><i style="width:' + h.flightProgress + '%"></i></div>' +
          '<div class="flight-progress-speed">Скорость: ' + h.flightSpeed + ' · Уворачивайся от препятствий</div>' +
          '</div>'
        : '';

      var hintsHtml = '';
      if (!h.dialogue && h.screen === 'playing' && !h.newestPostcard) {
        var extraHint = '';
        if (h.dungeon) extraHint += '<span class="hud-hint-warn">Подземелье: берегись камней с потолка</span>';
        else if (h.night) extraHint += '<span class="hud-hint-warn">Ночь: вспышка открывает путь</span>';
        if (h.fog) extraHint += '<span class="hud-hint-warn">Лес Бабы Яги: не застревай в грязи</span>';
        if (h.wellPhase === 'descent') extraHint += '<span class="hud-hint-warn">Колодец: A/D — влево и вправо, Прыжок — планер</span>';

        var keysPart = isTouch
          ? (h.flight
              ? '<span><strong>▲ ▼</strong> Высота</span><span><strong>◀ ▶</strong> Скорость</span><span><strong>A</strong> Вверх</span>'
              : '<span><strong>◀ ▶</strong> Ходить</span><span><strong>A</strong> Прыжок' + (h.canGlide ? ' / Планер' : '') + '</span><span><strong>✦</strong> Фонарик</span><span><strong>E</strong> Действие</span>')
          : h.flight
          ? (isPad
              ? '<span><strong>L-Стик</strong> Высота / скорость</span><span><strong>[A]</strong> Потянуть вверх</span>'
              : '<span><strong>W/S или ↑/↓</strong> Высота</span><span><strong>A/D</strong> Скорость</span><span><strong>Пробел</strong> Вверх</span>')
          : (isPad
              ? '<span><strong>L-Стик</strong> Ходить</span><span><strong>[A]</strong> Прыжок' + (h.canGlide ? ' / Планер' : '') + '</span><span><strong>[X / RB]</strong> Фонарик</span><span><strong>[Y / B]</strong> Действие</span>'
              : '<span><strong>A / D</strong> Ходить</span><span><strong>Пробел</strong> Прыжок' + (h.canGlide ? ' / Планер' : '') + '</span><span><strong>Shift / E</strong> Фонарик</span><span><strong>E</strong> Говорить / Арка</span>');
        hintsHtml = '<div class="cardboard-panel hud-hints">' + extraHint + keysPart + '</div>';
      }

      var dialogueHtml = '';
      if (h.dialogue) {
        var line = h.dialogue.lines[h.dialogue.currentIndex];
        if (line) {
          var vis = line.text.slice(0, Math.floor(h.dialogue.charCount));
          var done = h.dialogue.charCount >= line.text.length;
          var hasChoices = done && line.choices && line.choices.length > 0;
          var bottomPart = '';
          if (hasChoices) {
            bottomPart = '<div class="dialogue-choices">' + line.choices.map(function (c, idx) {
              var sel = h.dialogue.selectedChoice === idx;
              return '<button data-action="select-choice" data-choice="' + idx + '" class="cardboard-btn dialogue-choice' +
                (sel ? ' cardboard-btn-primary cardboard-btn-focused' : '') + '">' +
                (sel ? '➤ ' : '• ') + esc(c.label) + '</button>';
            }).join('') + '</div>';
          } else {
            bottomPart = '<div class="dialogue-next">' + (isTouch ? 'Коснись карты — дальше ▾' : (isPad ? 'Нажми [A] чтобы продолжить ▾' : 'Пробел / Enter / Клик — дальше ▾')) + '</div>';
          }
          dialogueHtml =
            '<div class="dialogue-wrap">' +
            '<div class="cardboard-panel dialogue-card"' + (hasChoices ? '' : ' data-action="advance-dialogue"') + '>' +
            '<div class="masking-tape tape-tl"></div><div class="masking-tape tape-tr"></div>' +
            '<div class="dialogue-row">' +
            portraitHtml(line.speaker, 82) +
            '<div class="dialogue-body">' +
            '<div class="dialogue-header"><span class="dialogue-speaker">' + esc(line.speakerName) + '</span>' +
            '<span class="dialogue-step">' + (h.dialogue.currentIndex + 1) + ' / ' + h.dialogue.lines.length + '</span></div>' +
            '<div class="sketch-paper dialogue-text">' + esc(vis) + '</div>' +
            bottomPart +
            '</div></div></div></div>';
        }
      }

      var postcardModalHtml = '';
      if (h.newestPostcard) {
        postcardModalHtml =
          '<div class="modal-backdrop">' +
          '<div class="cardboard-panel modal-card" style="max-width:440px;text-align:center">' +
          '<div class="masking-tape tape-center"></div>' +
          '<div style="font-size:12px;font-weight:800;text-transform:uppercase;color:#8c3a32;margin-bottom:4px">✉ Найдена открытка из мастерской!</div>' +
          '<h3 class="font-hand" style="margin:0;font-size:32px;font-weight:700;color:#2b180b">' + esc(h.newestPostcard.title) + '</h3>' +
          '<div style="font-size:12px;font-weight:700;color:#664529;margin:4px 0 12px">' + esc(h.newestPostcard.subtitle) + '</div>' +
          '<div class="sketch-paper" style="padding:14px;font-size:15px;font-style:italic;font-weight:600;color:#3a2414;line-height:1.5;text-align:left;margin-bottom:16px">' + esc(h.newestPostcard.text) + '</div>' +
          '<button data-action="dismiss-postcard" class="cardboard-btn cardboard-btn-primary cardboard-btn-focused" style="padding:8px 24px;font-family:Caveat,cursive;font-size:24px;font-weight:700">Сохранить в альбом ' + (isTouch ? '👆' : (isPad ? '[A]' : '[Enter]')) + '</button>' +
          '</div></div>';
      }

      var pauseHtml = '';
      if (h.screen === 'paused') {
        var tabBody = '';
        if (ui.pauseTab === 'menu') {
          tabBody =
            '<div class="pause-stack">' +
            '<div class="sketch-paper pause-summary">' +
            '<div class="pause-summary-chapter">Мир ' + (h.worldIndex + 1) + ' из 5 · уровень ' + (h.chapterIndex + 1) + ' из ' + h.totalLevels + '</div>' +
            '<div class="pause-summary-title">' + esc(h.chapterTitle) + '</div>' +
            '<div class="pause-summary-meta">Сложность: ' + esc(DIFFICULTY_LABEL[h.difficulty]) + ' · Знаки: ' + h.sealsCollected + '/' + h.sealsRequired + ' · Сердца: ' + h.hp + '/3 · Жизни: ' + h.lives + '/' + h.maxLives + '</div>' +
            '<div class="pause-summary-note">После последней жизни появится «КОНЕЦ ИГРЫ», затем заставка и главное меню.</div>' +
            '<div class="pause-summary-meta" style="margin-top:6px">' + (h.godmode ? '★ <strong>Бессмертие ВКЛ</strong> — введи код ещё раз, чтобы выключить' : 'Код разработчика: ' + cheatDotsHtml(ui.cheatPos || 0) + ' <span style="opacity:.65">(↓ ↑ ↑ ← ↓ ↓ → → ↑)</span>') + '</div>' +
            '</div>' +
            '<button data-action="resume" class="cardboard-btn cardboard-btn-primary pause-btn-lg' + (ui.menuFocus === 0 ? ' cardboard-btn-focused' : '') + '">▶ Продолжить сказку</button>' +
            '<button data-action="start-game" class="cardboard-btn pause-btn-sm' + (ui.menuFocus === 1 ? ' cardboard-btn-focused' : '') + '" style="color:#7d3129">Начать заново с первого уровня</button>' +
            '<div class="pause-row">' +
            '<button data-action="toggle-mute" class="cardboard-btn pause-btn-sm' + (ui.menuFocus === 2 ? ' cardboard-btn-focused' : '') + '">' + (h.muted ? '🔇 Включить звук' : '🔊 Выключить звук') + '</button>' +
            '<button data-action="return-title" class="cardboard-btn pause-btn-sm' + (ui.menuFocus === 3 ? ' cardboard-btn-focused' : '') + '" style="color:#6e241c">На главный экран</button>' +
            '</div>' +
            '</div>';
        } else if (ui.pauseTab === 'postcards') {
          var cards = Object.keys(POSTCARDS).map(function (key) {
            var pc = POSTCARDS[key];
            var found = h.postcardsFound.indexOf(pc.id) !== -1;
            return (
              '<div class="sketch-paper postcard-item">' +
              '<div class="postcard-item-head">' +
              '<span class="postcard-item-title">' + esc(found ? pc.title : 'Открытка №' + pc.chapter + ' — ещё не найдена') + '</span>' +
              '<span class="postcard-item-ch">Уровень ' + pc.chapter + '</span>' +
              '</div>' +
              '<p class="postcard-item-text">' + esc(found ? pc.text : 'Ищите спрятанную открытку бабушки Веры на верхних картонных ветках.') + '</p>' +
              '</div>'
            );
          }).join('');
          tabBody = '<div class="postcards-list">' + cards + '</div>';
        } else {
          tabBody =
            '<div class="controls-grid">' +
            '<div class="sketch-paper controls-box">' +
            '<div class="controls-box-title">⌨ Клавиатура</div>' +
            '<div><strong>A / D</strong> или <strong>← / →</strong> — Движение</div>' +
            '<div><strong>Пробел / W</strong> — Прыжок и Планер</div>' +
            '<div><strong>Shift / E / X</strong> — Меловой Фонарик</div>' +
            '<div><strong>E / Enter</strong> — Говорить / Арка</div>' +
            '<div><strong>Esc</strong> — Пауза</div>' +
            '</div>' +
            '<div class="sketch-paper controls-box">' +
            '<div class="controls-box-title pad">🎮 Геймпад</div>' +
            '<div><strong>L-Стик / Крест.</strong> — Движение</div>' +
            '<div><strong>A / ✕</strong> — Прыжок и Планер</div>' +
            '<div><strong>X / □ / RB</strong> — Меловой Фонарик</div>' +
            '<div><strong>Y / △ / B / ○</strong> — Говорить / Арка</div>' +
            '<div><strong>Start / Options</strong> — Пауза</div>' +
            '</div>' +
            (isTouch ? '<div class="sketch-paper controls-box" style="grid-column:1/-1">' +
            '<div class="controls-box-title pad">📱 Тачскрин</div>' +
            '<div><strong>◀ ▲ ▼ ▶</strong> — Движение и высота в полёте</div>' +
            '<div><strong>A</strong> — Прыжок (удерживай для планера)</div>' +
            '<div><strong>✦</strong> — Фонарик, <strong>E</strong> — действие, <strong>II</strong> — пауза</div>' +
            '</div>' : '') +
            '</div>';
        }

        pauseHtml =
          '<div class="modal-backdrop">' +
          '<div class="cardboard-panel modal-card">' +
          '<div class="masking-tape tape-tl"></div><div class="masking-tape tape-tr"></div>' +
          '<div class="pause-header"><h2 class="pause-title">Мастерская — Пауза</h2>' +
          '<button data-action="resume" class="cardboard-btn" style="padding:4px 12px;font-weight:800">✕</button></div>' +
          '<div class="pause-tabs">' +
          '<button data-action="set-pause-tab" data-tab="menu" class="cardboard-btn pause-tab' + (ui.pauseTab === 'menu' ? ' cardboard-btn-primary' : '') + '">Путь</button>' +
          '<button data-action="set-pause-tab" data-tab="postcards" class="cardboard-btn pause-tab' + (ui.pauseTab === 'postcards' ? ' cardboard-btn-primary' : '') + '">✉ Открытки (' + h.postcardsFound.length + '/' + postcardTotal + ')</button>' +
          '<button data-action="set-pause-tab" data-tab="controls" class="cardboard-btn pause-tab' + (ui.pauseTab === 'controls' ? ' cardboard-btn-primary' : '') + '">🎮 Управление</button>' +
          '</div>' +
          tabBody +
          '</div></div>';
      }

      return (
        '<div class="hud-layer">' +
        '<div class="hud-top">' +
        '<div class="cardboard-panel hud-stats">' +
        '<div class="hud-group" title="Сердца здоровья"><span class="hud-label">Сердца</span>' + heartsHtml + '</div>' +
        '<div class="hud-sep"></div>' +
        '<div class="hud-group" title="Жизни"><span class="hud-label">Жизни</span>' + livesHtml + '</div>' +
        '<div class="hud-sep"></div>' +
        (h.sealsRequired > 0 ? '<span class="hud-seals">Знаки ' + h.sealsCollected + '/' + h.sealsRequired + '</span><div class="hud-sep"></div>' : '') +
        '<div class="hud-group" title="Нити Красок">' + threadsHtml + '</div>' +
        '<div class="hud-sep"></div>' +
        '<div class="hud-counts">' +
        '<span title="Звёздочки-наклейки">⭐ ' + h.starsCollected + '/' + h.totalStars + '</span>' +
        '<span title="Открытки бабушки">✉ ' + h.postcardsFound.length + '/' + postcardTotal + '</span>' +
        (h.vertical ? '<span class="hud-altitude">↑ ' + h.altitudePercent + '%</span>' : '') +
        '</div>' +
        '<div class="hud-badges">' +
        '<span class="hud-badge ' + (h.lanternReady >= 0.99 ? 'ready' : 'cooling') + '">🏮 Фонарик</span>' +
        (h.canGlide ? '<span class="hud-badge">🕊 Планер</span>' : '') +
        (h.godmode ? '<span class="hud-badge" style="background:#8ee6b8" title="Бессмертие включено">★ GOD</span>' : '') +
        '</div>' +
        '</div>' +
        bossHtml +
        '<div class="hud-right">' +
        '<div class="cardboard-panel hud-chapter-pill"><span class="hud-chapter-roman">' + esc(h.chapterRoman) + ':</span><span>' + esc(h.chapterTitle) + '</span></div>' +
        (h.gamepadConnected ? '<div class="cardboard-panel hud-pad-pill" title="' + esc(h.gamepadName) + '"><span class="hud-pad-dot"></span><span>🎮</span></div>' : '') +
        '<button data-action="toggle-mute" class="cardboard-btn hud-btn" title="Звук">' + (h.muted ? '🔇' : '🔊') + '</button>' +
        '<button data-action="pause" class="cardboard-btn hud-btn">☰ Пауза</button>' +
        '</div>' +
        '</div>' +
        bannerHtml +
        toastHtml +
        windHtml +
        burningHtml +
        flightHtml +
        hintsHtml +
        dialogueHtml +
        postcardModalHtml +
        pauseHtml +
        '</div>'
      );
    }

    function renderUi() {
      var h = ui.hud;
      if (!h) return;
      var key = computeRenderKey(h);
      if (key === ui.lastRenderKey) return;
      ui.lastRenderKey = key;

      var prevFocusedItem = document.activeElement && document.activeElement.getAttribute
        ? document.activeElement.getAttribute('data-menu-item')
        : null;

      if (h.screen === 'splash') uiRoot.innerHTML = renderSplash();
      else if (h.screen === 'title') uiRoot.innerHTML = renderTitle(h);
      else if (h.screen === 'death') uiRoot.innerHTML = renderDeath(h);
      else if (h.screen === 'gameover') uiRoot.innerHTML = renderGameOver();
      else if (h.screen === 'epilogue') uiRoot.innerHTML = renderEpilogue(h);
      else if (h.screen === 'credits') {
        uiRoot.innerHTML = renderCredits(h);
        var reel = document.getElementById('credits-reel');
        if (reel) {
          var dur = Math.max(45, Math.round(reel.scrollHeight / 60) + 8);
          reel.style.animationDuration = dur + 's';
        }
      } else {
        uiRoot.innerHTML = renderPlayingOrPaused(h);
      }

      if (h.screen === 'title') {
        var toFocus = prevFocusedItem
          ? uiRoot.querySelector('[data-menu-item="' + prevFocusedItem + '"]')
          : uiRoot.querySelector('[data-menu-item]');
        if (toFocus && typeof toFocus.focus === 'function') {
          toFocus.focus({ preventScroll: true });
        }
      }
    }

    engine.start();
    // Exposed for automated on-device testing; harmless in production.
    window.__gameEngine = engine;
    if (window.location.hash === '#menu') {
      engine.skipSplash();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
