(() => {
  const sky = document.querySelector(".snow");
  if (!sky || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const flakes = ["❄", "❅", "❆", "•"];
  for (let i = 0; i < 36; i++) {
    const f = document.createElement("i");
    f.textContent = flakes[i % flakes.length];
    f.style.left = Math.random() * 100 + "vw";
    f.style.fontSize = 0.6 + Math.random() * 1.2 + "rem";
    f.style.animationDuration = 7 + Math.random() * 9 + "s";
    f.style.animationDelay = -Math.random() * 15 + "s";
    f.style.setProperty("--drift", (Math.random() * 16 - 8) + "vw");
    sky.appendChild(f);
  }
})();
