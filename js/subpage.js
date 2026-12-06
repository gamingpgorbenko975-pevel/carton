(function () {
  'use strict';

  function livesWord(count) {
    var n = Math.abs(count) % 100;
    var last = n % 10;
    if (n > 10 && n < 20) return 'жизней';
    if (last > 1 && last < 5) return 'жизни';
    if (last === 1) return 'жизнь';
    return 'жизней';
  }

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }

  function init() {
    // Show chosen difficulty lives on controls.html
    var livesEl = document.getElementById('lives-summary');
    if (livesEl) {
      var diff = safeGet('nastya_difficulty') || 'normal';
      var count = diff === 'easy' ? 5 : diff === 'hard' ? 1 : 3;
      livesEl.textContent = '3 сердца и ' + count + ' ' + livesWord(count) + '.';
    }

    // Fullscreen toggle
    var fsBtn = document.getElementById('fullscreen-btn');
    if (fsBtn) {
      if (!document.fullscreenEnabled) {
        fsBtn.style.display = 'none';
      } else {
        fsBtn.addEventListener('click', function () {
          try {
            if (document.fullscreenElement) document.exitFullscreen();
            else document.documentElement.requestFullscreen();
          } catch (_) { /* ignore */ }
        });
      }
    }

    // Keyboard navigation between menu items + Esc to return to index.html#menu
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-menu-item]'));
    if (items[0]) items[0].focus({ preventScroll: true });

    document.addEventListener('keydown', function (event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      var code = event.code;
      if (code === 'Escape' || code === 'Backspace') {
        event.preventDefault();
        window.location.href = './index.html#menu';
        return;
      }
      var dir = (code === 'ArrowUp' || code === 'KeyW') ? -1
        : (code === 'ArrowDown' || code === 'KeyS') ? 1 : 0;
      if (dir && items.length) {
        event.preventDefault();
        var cur = items.indexOf(document.activeElement);
        var next = cur < 0 ? 0 : (cur + dir + items.length) % items.length;
        items[next].focus();
      }
    });

    // Live gamepad indicator & basic D-pad / B-back support
    var padDot = document.getElementById('pad-dot');
    var padText = document.getElementById('pad-text');
    var prevUp = false;
    var prevDown = false;
    var prevA = false;
    var prevB = false;

    function pollPad() {
      var pads = [];
      try { pads = navigator.getGamepads ? navigator.getGamepads() : []; } catch (_) { pads = []; }
      var pad = null;
      for (var i = 0; i < pads.length; i++) {
        if (pads[i] && pads[i].connected) { pad = pads[i]; break; }
      }
      if (padDot && padText) {
        if (pad) {
          padDot.className = 'connected';
          padText.textContent = 'Геймпад подключён';
        } else {
          padDot.className = '';
          padText.textContent = 'Геймпад поддерживается';
        }
      }
      if (pad) {
        var btn = function (idx) { return Boolean(pad.buttons[idx] && pad.buttons[idx].pressed); };
        var ay = pad.axes[1] || 0;
        var up = ay < -0.55 || btn(12);
        var down = ay > 0.55 || btn(13);
        var a = btn(0);
        var b = btn(1);
        if (up && !prevUp && items.length) {
          var ci = items.indexOf(document.activeElement);
          items[(ci <= 0 ? items.length - 1 : ci - 1)].focus();
        }
        if (down && !prevDown && items.length) {
          var di = items.indexOf(document.activeElement);
          items[(di < 0 ? 0 : (di + 1) % items.length)].focus();
        }
        if (a && !prevA && document.activeElement && document.activeElement.click) {
          document.activeElement.click();
        }
        if (b && !prevB) {
          window.location.href = './index.html#menu';
        }
        prevUp = up; prevDown = down; prevA = a; prevB = b;
      }
      window.requestAnimationFrame(pollPad);
    }
    window.requestAnimationFrame(pollPad);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
