/**
 * Carrossel no espaço (Cases e Builder).
 * Em tela larga a seção fica presa e a rolagem vertical anda com os cards na horizontal;
 * cada card gira em profundidade conforme passa pelo centro. No celular (ou com "reduzir
 * movimento") vira uma faixa com rolagem lateral e encaixe.
 *
 * Marcação: a raiz recebe a classe "is-pinned" no modo preso; dentro dela,
 * [data-track] (a faixa), [data-item] (cada card), [data-progress], [data-current],
 * botões [data-step="-1|1"] e, opcional, [data-tilt] para inclinar ao passar o mouse.
 */
export function initCarousel(root: HTMLElement | null) {
  if (!root) return;
  const track = root.querySelector<HTMLElement>("[data-track]")!;
  const cards = [...root.querySelectorAll<HTMLElement>("[data-item]")];
  const bar = root.querySelector<HTMLElement>("[data-progress]")!;
  const current = root.querySelector<HTMLElement>("[data-current]")!;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const wideMq = matchMedia("(min-width: 51.25rem)");
  let pinned = false;
  let distance = 0; // quanto a faixa anda na horizontal
  let x = 0;
  let xS = 0;
  let raf = 0;

  const setup = () => {
    pinned = wideMq.matches && !reduce.matches;
    root.classList.toggle("is-pinned", pinned);
    track.style.transform = "";
    root.style.height = "";
    if (!pinned) return;
    // O caminho termina com o último card no centro da tela.
    const last = cards[cards.length - 1];
    distance = Math.max(0, last.offsetLeft + last.offsetWidth / 2 - innerWidth / 2);
    // Altura da seção = uma tela + o caminho horizontal (1px de rolagem = 1px de faixa).
    root.style.height = `${innerHeight + distance}px`;
  };

  const active = () => {
    const mid = innerWidth / 2;
    let best = 0;
    let bestD = Infinity;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bestD) [best, bestD] = [i, d];
    });
    return best;
  };

  const tick = () => {
    raf = requestAnimationFrame(tick);
    let p = 0;
    if (pinned) {
      const top = root.getBoundingClientRect().top;
      x = Math.min(distance, Math.max(0, -top));
      xS += (x - xS) * 0.14;
      if (Math.abs(x - xS) < 0.1) xS = x;
      track.style.transform = `translate3d(${-xS}px, 0, 0)`;
      p = distance ? xS / distance : 1;
    } else {
      const max = track.scrollWidth - track.clientWidth;
      p = max > 0 ? track.scrollLeft / max : 1;
    }
    bar.style.setProperty("--p", p.toFixed(4));

    // Profundidade: o card gira e recua conforme se afasta do centro da tela.
    const mid = innerWidth / 2;
    cards.forEach((c) => {
      const r = c.getBoundingClientRect();
      const d = (r.left + r.width / 2 - mid) / innerWidth;
      const k = reduce.matches ? 0 : Math.max(-1, Math.min(1, d));
      c.style.setProperty("--ry", `${(-k * 28).toFixed(2)}deg`);
      c.style.setProperty("--tz", `${(-Math.abs(k) * 220).toFixed(1)}px`);
      c.style.setProperty("--fade", (1 - Math.abs(k) * 0.55).toFixed(3));
    });
    const n = String(active() + 1).padStart(2, "0");
    if (current.textContent !== n) current.textContent = n;
  };

  const goTo = (i: number) => {
    const idx = Math.max(0, Math.min(cards.length - 1, i));
    const card = cards[idx];
    if (pinned) {
      // Posição de rolagem em que o card fica centralizado.
      const target = card.offsetLeft + card.offsetWidth / 2 - innerWidth / 2;
      const top = root.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top + Math.min(distance, Math.max(0, target)), behavior: reduce.matches ? "auto" : "smooth" });
    } else {
      track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
    }
  };

  root.querySelectorAll<HTMLButtonElement>("[data-step]").forEach((b) =>
    b.addEventListener("click", () => goTo(active() + Number(b.dataset.step))),
  );
  // Teclado: ao focar o link de um card fora da tela, rola até ele.
  cards.forEach((c, i) => c.addEventListener("focusin", () => pinned && goTo(i)));

  // Inclinação ao passar o mouse
  root.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (reduce.matches || e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--ty", `${(px * 6).toFixed(2)}deg`);
      card.style.setProperty("--tx", `${(-py * 6).toFixed(2)}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--ty", "0deg");
      card.style.setProperty("--tx", "0deg");
    });
  });

  setup();
  addEventListener("resize", setup);
  reduce.addEventListener("change", setup);
  raf = requestAnimationFrame(tick);
  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) raf = requestAnimationFrame(tick);
  });
}
