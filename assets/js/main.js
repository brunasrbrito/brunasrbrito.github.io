(() => {
  "use strict";

  // Marca no menu a seção que está na tela.
  const links = [...document.querySelectorAll(".sidebar-nav a")];
  const sections = links
    .map((link) => document.querySelector(link.hash))
    .filter(Boolean);

  // Seção escolhida no menu: vale até a pessoa rolar por conta própria.
  // Sem isso, seções curtas no fim da página nunca ficariam marcadas.
  let clickedId = null;

  function setCurrent(id) {
    links.forEach((link) => {
      if (link.hash === `#${id}`) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function update() {
    if (clickedId) return setCurrent(clickedId);

    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;
    if (atBottom) return setCurrent(sections[sections.length - 1].id);

    // A última seção cujo topo já passou de 1/3 da tela.
    const line = window.innerHeight / 3;
    let current = null;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= line) current = section;
    });
    setCurrent(current ? current.id : null);
  }

  links.forEach((link) => {
    link.addEventListener("click", () => {
      clickedId = link.hash.slice(1);
      setCurrent(clickedId);
    });
  });

  ["wheel", "touchstart", "keydown"].forEach((type) => {
    window.addEventListener(type, () => (clickedId = null), { passive: true });
  });

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    },
    { passive: true },
  );

  update();
})();
