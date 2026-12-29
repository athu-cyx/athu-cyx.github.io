const world = document.querySelector(".world"),
  reduce = matchMedia("(prefers-reduced-motion: reduce)");
const lamps = Array.from($("lights").children);
const face = document.createElement("div");
face.className = "faces";
world.append(face);
const hit = buttons.map((button, i) => {
  const b = el(face, "button");
  b.tabIndex = -1;
  b.setAttribute("aria-label", "Play " + names[i] + " voice sample");
  b.onclick = () => button.click();
  b.style.setProperty("--ink", ink[i]);
  for (const target of [button, b]) {
    target.addEventListener("pointerenter", () => {
      if (!button.disabled) lamps[i].classList.add("hover");
    });
    target.addEventListener("pointerleave", () =>
      lamps[i].classList.remove("hover"),
    );
  }
  button.addEventListener("focus", () => lamps[i].classList.add("hover"));
  button.addEventListener("blur", () => lamps[i].classList.remove("hover"));
  const rail = el(button, "div");
  rail.className = "signal";
  rail.setAttribute("aria-hidden", "true");
  for (let n = 0; n < 27; n++) {
    let tick = el(rail, "b");
    tick.style.setProperty("--delay", -n * 0.095 + "s");
    tick.style.setProperty(
      "--amp",
      (
        0.12 +
        0.86 *
          Math.sin((n / 26) * Math.PI) *
          (0.5 + 0.5 * Math.cos(n * 4.4 + i))
      ).toFixed(2),
    );
  }
  const sync = () => {
    b.disabled = button.disabled;
    b.classList.toggle("on", button.classList.contains("on"));
    if (button.disabled) lamps[i].classList.remove("hover");
  };
  new MutationObserver(sync).observe(button, {
    attributes: true,
    attributeFilter: ["disabled", "class"],
  });
  sync();
  return b;
});
let frame;
world.addEventListener("pointermove", (e) => {
  if (reduce.matches || e.pointerType !== "mouse" || busy || frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    const p = world.getBoundingClientRect();
    world.style.setProperty(
      "--x",
      ((e.clientX - p.left) / p.width) * 100 + "%",
    );
    world.style.setProperty(
      "--y",
      ((e.clientY - p.top) / p.height) * 100 + "%",
    );
  });
});
const meter = el(document.body, "div");
meter.id = "meter";
const jump = el(document.body, "button", "↑  Chamber");
jump.id = "jump";
jump.hidden = true;
jump.onclick = () =>
  document
    .querySelector("header")
    .scrollIntoView({ behavior: reduce.matches ? "instant" : "smooth" });
let queued = false;
function scrollUI() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    const h = document.documentElement.scrollHeight - innerHeight;
    meter.style.transform =
      "scaleX(" + (h > 80 ? Math.max(0, Math.min(1, scrollY / h)) : 0) + ")";
    jump.hidden =
      scrollY < innerHeight * 0.63 ||
      $("lab").getBoundingClientRect().top < innerHeight;
  });
}
window.addEventListener("scroll", scrollUI, { passive: true });
new ResizeObserver(scrollUI).observe(document.body);
const jumpLog = el($("log").querySelector(".row"), "button", "Latest ↓");
jumpLog.onclick = () =>
  $("results")
    .querySelectorAll("article:not([hidden])")
    .item($("results").querySelectorAll("article:not([hidden])").length - 1)
    ?.scrollIntoView({
      behavior: reduce.matches ? "instant" : "smooth",
      block: "center",
    });
$("reset").addEventListener("click", () =>
  $("q").scrollIntoView({
    block: "center",
    behavior: reduce.matches ? "instant" : "smooth",
  }),
);
const wave = document.createElementNS("http://www.w3.org/2000/svg", "svg");
wave.setAttribute("viewBox", "0 0 960 32");
wave.setAttribute("preserveAspectRatio", "none");
wave.classList.add("trace");
wave.setAttribute("aria-hidden", "true");
for (let i = 0; i < 2; i++) {
  let d = "M0 16";
  for (let n = 1; n <= 240; n++) {
    const a = (n / 240) * Math.PI;
    d +=
      " L" +
      n * 4 +
      " " +
      (
        16 +
        Math.sin(a) ** 2 *
          (Math.sin(n * 0.64 + i * 0.9) * 8 + Math.sin(n * 0.21) * 5)
      ).toFixed(1);
  }
  let path = document.createElementNS(wave.namespaceURI, "path");
  path.setAttribute("d", d);
  wave.append(path);
}
$("bars").prepend(wave);
