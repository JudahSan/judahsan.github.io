// A small scavenger hunt across the site, after Saka Rieng.
// Each clue leads to a page, where a marker is waiting. Progress stays in this browser.
(() => {
  const checkpoints = [
    {
      clue: "Eight legs in the name, but no web. I read what you type, turn it into a tree, and walk it.",
      hint: "It's a programming language. Look under Work.",
      path: "/work/spider/",
      target: "main h1",
    },
    {
      clue: "I only move when you do. Follow me along the road until the music starts.",
      hint: "I'm hauling something across Europe. Try About.",
      path: "/about/",
      target: "section:has(.road) h2",
    },
    {
      clue: "Most riders take the road to Nairobi. One of them takes a dragon.",
      hint: "It was made for a talk. Look near the end of Games.",
      path: "/games/",
      target: ".row-title:has(a[href*='rubythurdays'])",
    },
  ];
  const total = checkpoints.length;
  const key = "hunt";
  const here = location.pathname;

  // null: not started. 0 to total - 1: looking for that checkpoint. total: finished.
  let step = null;
  try {
    const saved = Number.parseInt(localStorage.getItem(key), 10);
    if (saved >= 0 && saved <= total) step = saved;
  } catch {}

  const make = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };
  const button = (textContent, onclick) => make("button", { type: "button", textContent, onclick });

  const panel = make("section", { className: "hunt", tabIndex: -1 });
  panel.setAttribute("aria-label", "Scavenger hunt");
  document.querySelector(".site-footer").before(panel);

  const go = (next) => {
    step = next;
    try {
      if (next === null) localStorage.removeItem(key);
      else localStorage.setItem(key, next);
    } catch {}
    render();
    if (panel.hidden) document.querySelector(".site-name").focus();
    else panel.focus();
  };

  const trail = () => {
    const line = make("div", { className: "trail" });
    line.setAttribute("aria-hidden", "true");
    for (let i = 0; i < total; i++) line.append(make("i", { className: i < step ? "found" : "" }));
    line.append(make("b", { className: step === total ? "found" : "", textContent: "×" }));
    return line;
  };

  const render = () => {
    document.querySelector(".marker")?.remove();
    panel.hidden = here !== "/" && step === null;

    if (step === null) {
      panel.replaceChildren(
        make(
          "p",
          {},
          "There's a small hunt hidden on this site. Three checkpoints, a couple of minutes. ",
          button("Start", () => go(0))
        )
      );
      return;
    }

    if (step === total) {
      panel.hidden = here !== "/" && here !== checkpoints[total - 1].path;
      panel.replaceChildren(
        trail(),
        make(
          "p",
          {},
          "Well done, hunter. That was the indoor version. ",
          make("a", { href: "/games/saka-rieng/", textContent: "Saka Rieng" }),
          " is the real one, played outside with friends."
        ),
        make(
          "p",
          { className: "hunt-actions" },
          button("Play again", () => go(0))
        )
      );
      return;
    }

    const { clue, hint, path, target } = checkpoints[step];
    const showHint = button("Hint", () => {
      showHint.replaceWith(make("span", { textContent: hint }));
      panel.focus();
    });
    panel.replaceChildren(
      trail(),
      make("p", { className: "meta", textContent: `Clue ${step + 1} of ${total}` }),
      make("p", { textContent: clue }),
      make(
        "p",
        { className: "hunt-actions" },
        showHint,
        button("Leave the hunt", () => go(null))
      )
    );

    const spot = here === path && document.querySelector(target);
    if (spot) {
      const marker = button("×", () => go(step + 1));
      marker.className = "marker";
      marker.setAttribute("aria-label", `Checkpoint ${step + 1}, claim it`);
      spot.append(" ", marker);
    }
  };

  render();
})();
