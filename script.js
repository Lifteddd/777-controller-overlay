(() => {
  const status = document.getElementById('status');
  let activeIndex = null;
  const buttonEls = [...document.querySelectorAll('.game-button')];
  const dpad = document.querySelector('.dpad');
  const sticks = {
    left: document.querySelector('[data-axis-stick="left"]'),
    right: document.querySelector('[data-axis-stick="right"]')
  };
  const setStatus = (text) => { status.textContent = text; };
  window.addEventListener('gamepadconnected', (e) => {
    activeIndex = e.gamepad.index;
    setStatus('DUALSENSE CONNECTED • ' + e.gamepad.id.slice(0, 48));
  });
  window.addEventListener('gamepaddisconnected', (e) => {
    if (activeIndex === e.gamepad.index) activeIndex = null;
    setStatus('CONTROLLER DISCONNECTED');
  });
  function frame() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let pad = activeIndex !== null ? pads[activeIndex] : null;
    if (!pad) {
      pad = [...pads].find(p => p && p.connected);
      if (pad) activeIndex = pad.index;
    }
    if (pad) {
      setStatus('DUALSENSE CONNECTED • PRESS BUTTONS TO TEST');
      buttonEls.forEach(el => {
        const n = Number(el.dataset.button);
        el.classList.toggle('pressed', !!pad.buttons[n]?.pressed);
      });
      // Standard Gamepad API D-pad: up=12, down=13, left=14, right=15.
      const dpadPressed = [12,13,14,15].some(n => pad.buttons[n]?.pressed);
      dpad.classList.toggle('pressed', dpadPressed);
      const leftMoved = Math.abs(pad.axes[0] || 0) > .18 || Math.abs(pad.axes[1] || 0) > .18;
      const rightMoved = Math.abs(pad.axes[2] || 0) > .18 || Math.abs(pad.axes[3] || 0) > .18;
      sticks.left.classList.toggle('active', leftMoved);
      sticks.right.classList.toggle('active', rightMoved);
    } else {
      setStatus('CONNECT CONTROLLER • PRESS ANY BUTTON');
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();