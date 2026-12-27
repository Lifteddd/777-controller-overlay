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
      const leftX = Math.max(-1, Math.min(1, pad.axes[0] || 0));
      const leftY = Math.max(-1, Math.min(1, pad.axes[1] || 0));
      const rightX = Math.max(-1, Math.min(1, pad.axes[2] || 0));
      const rightY = Math.max(-1, Math.min(1, pad.axes[3] || 0));
      const leftMoved = Math.abs(leftX) > .12 || Math.abs(leftY) > .12;
      const rightMoved = Math.abs(rightX) > .12 || Math.abs(rightY) > .12;
      sticks.left.classList.toggle('active', leftMoved);
      sticks.right.classList.toggle('active', rightMoved);
      // Move the visible stick caps in the same direction as the physical sticks.
      sticks.left.querySelector('.stick-cap').setAttribute('transform', `translate(${leftX * 15} ${leftY * 15})`);
      sticks.right.querySelector('.stick-cap').setAttribute('transform', `translate(${rightX * 15} ${rightY * 15})`);
    } else {
      setStatus('CONNECT CONTROLLER • PRESS ANY BUTTON');
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
