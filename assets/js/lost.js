// 404 page: grab the big 404 with a beam, throw it, and let it land on the grass.
(() => {
  const stage = document.querySelector(".lost");
  const sign = stage.querySelector(".lost-sign");
  const shadow = stage.querySelector(".lost-shadow");
  const beam = stage.querySelector(".lost-beam");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

  // Offset from the resting place, in pixels. Negative y is up.
  let x = 0, y = 0, vx = 0, vy = 0, tilt = 0;
  let grab = null, last = 0, running = false;

  function draw() {
    sign.style.translate = `${x}px ${y}px`;
    sign.style.setProperty("--turn", `${clamp(vx * 0.03, 40)}deg`);
    sign.style.setProperty("--tilt", `${tilt}deg`);
    shadow.style.translate = `${x}px 0`;
    shadow.style.scale = Math.max(0.45, 1 + y / 900);
    beam.style.visibility = grab ? "visible" : "hidden";
    if (!grab) return;
    const { width, height } = stage.getBoundingClientRect();
    const endX = grab.restX + x, endY = grab.restY + y;
    const path = `M${width * 0.8} ${height} Q${width * 0.74} ${Math.min(endY, height * 0.45)} ${endX} ${endY}`;
    for (const line of beam.children) line.setAttribute("d", path);
  }

  function step(now) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    if (grab) {
      vx += ((grab.toX - x) * 190 - vx * 20) * dt;
      vy += ((grab.toY - y) * 190 - vy * 20) * dt;
    } else {
      vy += 2400 * dt;
    }
    x += vx * dt;
    y += vy * dt;

    const wall = Math.max(0, (stage.clientWidth - sign.offsetWidth) / 2);
    if (Math.abs(x) > wall) {
      x = clamp(x, wall);
      vx *= -0.4;
    }
    if (y > 0) {
      y = 0;
      vy = Math.abs(vy) > 130 ? vy * -0.35 : 0;
      vx *= 0.8;
    }
    tilt += ((y < 0 ? clamp(vx * 0.02, 16) : 0) - tilt) * Math.min(1, dt * 10);

    const resting = !grab && y === 0 && vy === 0 && Math.abs(vx) < 4 && Math.abs(tilt) < 0.1;
    if (resting) vx = tilt = 0;
    draw();
    running = !resting;
    if (running) requestAnimationFrame(step);
  }

  function wake() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(step);
  }

  sign.addEventListener("pointerdown", (event) => {
    if (event.button) return;
    event.preventDefault();
    sign.setPointerCapture(event.pointerId);
    const box = stage.getBoundingClientRect();
    grab = {
      startX: event.clientX - x, startY: event.clientY - y,
      restX: event.clientX - box.left - x, restY: event.clientY - box.top - y,
      toX: x, toY: y,
    };
    wake();
  });
  sign.addEventListener("pointermove", (event) => {
    if (!grab) return;
    grab.toX = event.clientX - grab.startX;
    grab.toY = Math.min(0, event.clientY - grab.startY);
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    sign.addEventListener(type, () => {
      if (!grab) return;
      grab = null;
      // Without motion the sign is simply set down where it was released.
      if (calm.matches) { y = vx = vy = tilt = 0; }
      wake();
    });
  }
  addEventListener("resize", wake);
})();
