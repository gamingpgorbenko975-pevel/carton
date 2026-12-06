/* Touch controls for "Nastya and the Cardboard Forest".
 * Pure vanilla JS, no dependencies. Works with mouse too (for testing).
 * Feeds the game engine by emulating keyboard key codes on its input manager,
 * so movement, jumps, gliding, lantern, dialogue and menus all work with touch.
 */
(function () {
  'use strict';

  function isTouchCapable() {
    try {
      if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return true;
    } catch (_) { /* ignore */ }
    return ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  }

  function getInputManager() {
    return (window.CardboardGame && window.CardboardGame.inputManager) || null;
  }

  function getAudio() {
    return (window.CardboardGame && window.CardboardGame.audio) || null;
  }

  // Key codes mirror the desktop keyboard layout used by the engine:
  // arrows/WASD = move, Space = jump, E = action/talk, X = lantern, Esc = pause.
  var BUTTONS = {
    left: { codes: ['ArrowLeft'], label: '◀', aria: 'Влево', cls: 'tbtn-dir' },
    right: { codes: ['ArrowRight'], label: '▶', aria: 'Вправо', cls: 'tbtn-dir' },
    up: { codes: ['ArrowUp'], label: '▲', aria: 'Вверх', cls: 'tbtn-dir tbtn-small' },
    down: { codes: ['ArrowDown'], label: '▼', aria: 'Вниз', cls: 'tbtn-dir tbtn-small' },
    jump: { codes: ['Space'], label: 'A', sub: 'прыг', aria: 'Прыжок', cls: 'tbtn-act tbtn-jump' },
    action: { codes: ['KeyE'], label: 'E', sub: 'дело', aria: 'Действие', cls: 'tbtn-act' },
    lantern: { codes: ['KeyX'], label: '✦', sub: 'свет', aria: 'Фонарик', cls: 'tbtn-act' },
  };

  function press(im, codes) {
    if (!im || !im.keysDown) return;
    for (var i = 0; i < codes.length; i++) {
      im.keysDown.add(codes[i]);
      // keysTapped makes a single-frame tap register even if released fast.
      if (im.keysTapped) im.keysTapped.add(codes[i]);
    }
    try { im.inputMode = 'touch'; } catch (_) { /* ignore */ }
  }

  function release(im, codes) {
    if (!im || !im.keysDown) return;
    for (var i = 0; i < codes.length; i++) {
      im.keysDown.delete(codes[i]);
    }
  }

  function releaseAll() {
    var im = getInputManager();
    if (!im || !im.keysDown) return;
    Object.keys(BUTTONS).forEach(function (name) {
      release(im, BUTTONS[name].codes);
    });
  }

  function buildOverlay() {
    if (document.getElementById('touch-controls')) return;

    var root = document.createElement('div');
    root.id = 'touch-controls';
    root.setAttribute('aria-hidden', 'false');

    var dpad = document.createElement('div');
    dpad.className = 'touch-dpad';
    var dpadOrder = ['up', 'left', 'right', 'down'];

    var acts = document.createElement('div');
    acts.className = 'touch-actions';
    var actOrder = ['lantern', 'action', 'jump'];

    function makeButton(name) {
      var def = BUTTONS[name];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tbtn ' + def.cls;
      btn.setAttribute('data-touch', name);
      btn.setAttribute('aria-label', def.aria);
      btn.innerHTML = '<span class="tbtn-label">' + def.label + '</span>' +
        (def.sub ? '<span class="tbtn-sub">' + def.sub + '</span>' : '');
      return btn;
    }

    dpadOrder.forEach(function (name) { dpad.appendChild(makeButton(name)); });
    actOrder.forEach(function (name) { acts.appendChild(makeButton(name)); });

    // Pause lives top-right, next to the HUD pause button, reachable by thumb.
    var pauseBtn = document.createElement('button');
    pauseBtn.type = 'button';
    pauseBtn.className = 'tbtn tbtn-pause';
    pauseBtn.id = 'touch-pause-btn';
    pauseBtn.setAttribute('aria-label', 'Пауза');
    pauseBtn.textContent = 'II';
    acts.appendChild(pauseBtn);

    root.appendChild(dpad);
    root.appendChild(acts);
    // Pause floats top-right, clear of the HUD and the thumb clusters.
    root.appendChild(pauseBtn);
    document.body.appendChild(root);

    // Multi-touch: track active pointer ids per button so several buttons
    // can be held at once (e.g. run right + jump).
    var activePointers = {}; // pointerId -> { name, el }

    function unlockAudio() {
      var audio = getAudio();
      if (audio && typeof audio.unlock === 'function') {
        try { audio.unlock(); } catch (_) { /* ignore */ }
      }
    }

    function onDown(el, name, ev) {
      if (ev.cancelable) ev.preventDefault();
      unlockAudio();
      var im = getInputManager();
      // Pause is a momentary tap, not a held key.
      if (name === 'pause') {
        if (im && im.keysDown) {
          im.keysDown.add('Escape');
          if (im.keysTapped) im.keysTapped.add('Escape');
          setTimeout(function () { im.keysDown.delete('Escape'); }, 90);
        }
        el.classList.add('tbtn-pressed');
        setTimeout(function () { el.classList.remove('tbtn-pressed'); }, 140);
        return;
      }
      var pid = (ev.pointerId !== undefined) ? ev.pointerId : 'mouse-' + name;
      // One pointer controls one button; extra presses on the same button are ignored.
      for (var k in activePointers) {
        if (activePointers[k] && activePointers[k].el === el) {
          if (String(activePointers[k].pid) === String(pid)) return;
        }
      }
      activePointers[pid] = { name: name, el: el, pid: pid };
      el.classList.add('tbtn-pressed');
      press(im, BUTTONS[name].codes);
      document.body.classList.add('touch-active');
    }

    function onUp(ev) {
      var pid = (ev.pointerId !== undefined) ? ev.pointerId : null;
      var found = [];
      if (pid !== null && activePointers[pid]) {
        found.push(pid);
      } else {
        // Fallback for mouse/legacy: release everything for safety on mouseup.
        if (ev.type === 'mouseup' || ev.type === 'mouseleave') {
          for (var k in activePointers) found.push(k);
        }
      }
      var im = getInputManager();
      found.forEach(function (key) {
        var rec = activePointers[key];
        if (!rec) return;
        delete activePointers[key];
        // Keep the visual pressed state only while some pointer still holds it.
        var stillHeld = false;
        for (var k2 in activePointers) {
          if (activePointers[k2] && activePointers[k2].el === rec.el) { stillHeld = true; break; }
        }
        if (!stillHeld) {
          rec.el.classList.remove('tbtn-pressed');
          release(im, BUTTONS[rec.name].codes);
        }
      });
    }

    function clearAll() {
      for (var k in activePointers) {
        if (activePointers[k] && activePointers[k].el) {
          activePointers[k].el.classList.remove('tbtn-pressed');
        }
        delete activePointers[k];
      }
      releaseAll();
    }

    var buttons = root.querySelectorAll('button');
    Array.prototype.forEach.call(buttons, function (btn) {
      var name = btn.id === 'touch-pause-btn' ? 'pause' : btn.getAttribute('data-touch');
      btn.addEventListener('pointerdown', function (ev) { onDown(btn, name, ev); });
      btn.addEventListener('pointerup', onUp);
      btn.addEventListener('pointercancel', onUp);
      btn.addEventListener('lostpointercapture', onUp);
      btn.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
    });

    // Safety nets: never leave a virtual key stuck down.
    window.addEventListener('pointerup', onUp, true);
    window.addEventListener('pointercancel', onUp, true);
    window.addEventListener('blur', clearAll);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) clearAll();
    });

    // Prevent pull-to-refresh / double-tap zoom gestures over the controls.
    root.addEventListener('touchstart', function (ev) {
      if (ev.cancelable) ev.preventDefault();
      unlockAudio();
    }, { passive: false });
    root.addEventListener('touchmove', function (ev) {
      if (ev.cancelable) ev.preventDefault();
    }, { passive: false });
    root.addEventListener('touchend', function (ev) {
      if (ev.cancelable) ev.preventDefault();
    }, { passive: false });

    // Show the overlay only while actually playing (HUD present, no modal open).
    var uiRoot = document.getElementById('ui-root');
    function updateVisibility() {
      if (!uiRoot) return;
      var playing = !!uiRoot.querySelector('.hud-layer');
      var modalOpen = !!uiRoot.querySelector('.modal-backdrop') ||
        !!uiRoot.querySelector('.game-ending') ||
        !!uiRoot.querySelector('.credits-screen') ||
        !!uiRoot.querySelector('.death-overlay');
      root.classList.toggle('touch-visible', Boolean(playing && !modalOpen));
    }
    if ('MutationObserver' in window && uiRoot) {
      new MutationObserver(updateVisibility).observe(uiRoot, { childList: true, subtree: true });
    }
    updateVisibility();
    setInterval(updateVisibility, 500);

    // Expose a tiny API for UI hints and tests.
    window.CardboardTouch = {
      root: root,
      isTouchDevice: isTouchCapable(),
      press: function (name) {
        var im = getInputManager();
        if (BUTTONS[name]) press(im, BUTTONS[name].codes);
      },
      release: function (name) {
        var im = getInputManager();
        if (BUTTONS[name]) release(im, BUTTONS[name].codes);
      },
      releaseAll: releaseAll,
    };
  }

  function init() {
    document.body.classList.toggle('touch-device', isTouchCapable());
    buildOverlay();
    // Hybrid laptops: enable touch styling on first real touch.
    window.addEventListener('touchstart', function enable() {
      document.body.classList.add('touch-device');
      document.body.classList.add('touch-active');
    }, { once: true, passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
