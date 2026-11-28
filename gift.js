(() => {
  const main = document.querySelector(".gift");
  const data = JSON.parse(main.dataset.gift);
  const present = main.querySelector(".present");
  const hint = main.querySelector(".hint");
  const locked = main.querySelector(".locked");
  const reveal = main.querySelector(".reveal");

  // Gift unlocks at midnight (local time) on its day in December. Add ?peek to the URL to skip.
  const unlockAt = new Date(data.year, 11, data.day);
  const peek = new URLSearchParams(location.search).has("peek");

  if (!peek && Date.now() < unlockAt) {
    main.classList.add("locked");
    locked.hidden = false;
    const date = new Intl.DateTimeFormat(data.lang, { day: "numeric", month: "long" }).format(unlockAt);
    locked.querySelector(".locked-body").textContent = data.lockedBody.replace("{date}", date);
    const cd = locked.querySelector(".countdown");
    const tick = () => {
      const s = Math.max(0, Math.floor((unlockAt - Date.now()) / 1000));
      if (s === 0) return location.reload();
      const d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
      const pad = (n) => String(n).padStart(2, "0");
      cd.textContent = `${data.opensIn} ${d ? d + "d " : ""}${pad(h)}:${pad(m)}:${pad(s % 60)}`;
    };
    tick();
    setInterval(tick, 1000);
    present.addEventListener("click", () => {
      main.classList.remove("shake");
      void main.offsetWidth;
      main.classList.add("shake");
    });
    return;
  }

  present.addEventListener("click", () => {
    main.classList.add("opened");
    if (navigator.vibrate) navigator.vibrate([30, 40, 60]);
    setTimeout(() => {
      reveal.hidden = false;
      confetti();
    }, 650);
  }, { once: true });

  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.querySelector(".confetti");
    const ctx = c.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    ctx.scale(dpr, dpr);
    const colors = ["#ffcf56", "#e23c44", "#2fbf71", "#5bc0ff", "#ffffff", "#ff8fd0"];
    const bits = Array.from({ length: 180 }, () => ({
      x: innerWidth / 2, y: innerHeight * 0.42,
      vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 15 - 4,
      w: 6 + Math.random() * 6, h: 8 + Math.random() * 8,
      r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      color: colors[(Math.random() * colors.length) | 0],
    }));
    const start = performance.now();
    (function frame(now) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const b of bits) {
        b.vy += 0.35; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += b.vr;
        ctx.save();
        ctx.translate(b.x, b.y); ctx.rotate(b.r);
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h * Math.abs(Math.cos(b.r * 2)));
        ctx.restore();
      }
      if (now - start < 4500) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })(start);
  }
})();
