(function () {
  'use strict';

  // Only build controls on real touch devices.
  var isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  if (!isTouch) return;

  function dispatchKey(code, type) {
    try {
      window.dispatchEvent(new KeyboardEvent(type, { code: code, key: code, bubbles: true, cancelable: true }));
    } catch (_) {
      var ev = document.createEvent('KeyboardEvent');
      ev.initEvent(type, true, true);
      window.dispatchEvent(ev);
    }
  }

  // ------------------------------------------------------------------ DOM
  var wrap = document.createElement('div');
  wrap.className = 'touch-controls';
  wrap.innerHTML =
    '<div class="touch-joystick" id="tj">' +
      '<div class="touch-joystick-base"></div>' +
      '<div class="touch-joystick-thumb" id="tj-thumb"></div>' +
    '</div>' +
    '<div class="touch-buttons">' +
      '<button type="button" class="touch-btn touch-btn-pause" id="tb-pause" aria-label="Пауза">II</button>' +
      '<button type="button" class="touch-btn touch-btn-lantern" id="tb-lantern" aria-label="Фонарик / Действие">✦</button>' +
      '<button type="button" class="touch-btn touch-btn-jump" id="tb-jump" aria-label="Прыжок / Планер">▲</button>' +
    '</div>';
  document.body.appendChild(wrap);

  // ----------------------------------------------------------- Joystick
  var joy = document.getElementById('tj');
  var thumb = document.getElementById('tj-thumb');
  var joyPointerId = null;
  var RADIUS = 52;
  var pressed = { left: false, right: false, up: false, down: false };

  function setDir(key, on) {
    if (pressed[key] === on) return;
    pressed[key] = on;
    var code = key === 'left' ? 'ArrowLeft'
      : key === 'right' ? 'ArrowRight'
      : key === 'up' ? 'ArrowUp'
      : 'ArrowDown';
    dispatchKey(code, on ? 'keydown' : 'keyup');
  }

  function handleJoy(clientX, clientY) {
    var rect = joy.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var dx = clientX - cx;
    var dy = clientY - cy;
    var len = Math.hypot(dx, dy);
    var cl = Math.min(len, RADIUS);
    var nx = len ? (dx / len) * cl : 0;
    var ny = len ? (dy / len) * cl : 0;
    thumb.style.transform = 'translate(' + nx + 'px,' + ny + 'px)';
    var tx = len ? (dx / len) * (cl / RADIUS) : 0;
    var ty = len ? (dy / len) * (cl / RADIUS) : 0;
    setDir('left', tx < -0.32);
    setDir('right', tx > 0.32);
    setDir('up', ty < -0.32);
    setDir('down', ty > 0.32);
  }

  function releaseJoy() {
    joyPointerId = null;
    thumb.style.transform = 'translate(0px,0px)';
    setDir('left', false);
    setDir('right', false);
    setDir('up', false);
    setDir('down', false);
  }

  joy.addEventListener('pointerdown', function (e) {
    joyPointerId = e.pointerId;
    try { joy.setPointerCapture(e.pointerId); } catch (_) {}
    handleJoy(e.clientX, e.clientY);
    e.preventDefault();
  });
  joy.addEventListener('pointermove', function (e) {
    if (e.pointerId !== joyPointerId) return;
    handleJoy(e.clientX, e.clientY);
    e.preventDefault();
  });
  joy.addEventListener('pointerup', function (e) { if (e.pointerId === joyPointerId) releaseJoy(); });
  joy.addEventListener('pointercancel', function (e) { if (e.pointerId === joyPointerId) releaseJoy(); });

  // ------------------------------------------------------- Hold buttons
  function bindHold(id, code) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('pointerdown', function (e) {
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      dispatchKey(code, 'keydown');
      e.preventDefault();
    });
    el.addEventListener('pointerup', function () { dispatchKey(code, 'keyup'); });
    el.addEventListener('pointercancel', function () { dispatchKey(code, 'keyup'); });
  }
  bindHold('tb-jump', 'Space');      // прыжок + удержание для планера
  bindHold('tb-lantern', 'KeyE');    // фонарик / разговор / арка

  // Pause is a quick tap (press + release).
  var pb = document.getElementById('tb-pause');
  if (pb) {
    pb.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      dispatchKey('Escape', 'keydown');
      setTimeout(function () { dispatchKey('Escape', 'keyup'); }, 60);
    });
  }

  // Keep the browser from scrolling / zooming over the controls themselves.
  ['touchstart', 'touchmove', 'contextmenu'].forEach(function (evt) {
    wrap.addEventListener(evt, function (e) { e.preventDefault(); }, { passive: false });
  });
})();
