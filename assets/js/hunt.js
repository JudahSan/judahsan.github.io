// A small scavenger hunt across the site, after Saka Rieng.
// Each clue leads to a page, where a marker is waiting. Progress stays in this browser.
(() => {
  const pool = [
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
    {
      clue: "Start with a single bit. Keep climbing, and one day you'll reach the operating system.",
      hint: "A study group's notes. Look under Work.",
      path: "/work/os-notes/",
      target: "main h1",
    },
    {
      clue: "My name is Swahili, my shelves are full of hoodies, and you can pay me from your phone.",
      hint: "It's a shop. Look under Work.",
      path: "/work/duka/",
      target: "main h1",
    },
    {
      clue: "Rubyists have gathered around me since 2010. I keep the chapters, but I'm not a book.",
      hint: "It's a community's home. Look under Work.",
      path: "/work/arc-platform/",
      target: "main h1",
    },
    {
      clue: "Once a year the speakers change. My old years never leave, all the way back to 2015.",
      hint: "It's a conference. Look under Work.",
      path: "/work/rubyconf-africa/",
      target: "main h1",
    },
    {
      clue: "Hide the words and see if you still have them. I'll keep count of your streak.",
      hint: "It's for learning verses by heart. Look under Work.",
      path: "/work/tms-companion/",
      target: "main h1",
    },
    {
      clue: "I send people outside with a riddle and no signal, and still know who won.",
      hint: "You're playing a small version of it. Look under Games.",
      path: "/games/saka-rieng/",
      target: "main h1",
    },
    {
      clue: "Founders from several countries, one group, and all of them thinking about farms.",
      hint: "A small site I helped with. Look at the end of Work.",
      path: "/work/",
      target: ".row-title:has(a[href*='admanusgroup'])",
    },
    {
      clue: "I'm a field that people never see. Fill me in, and you've told me what you are.",
      hint: "It's a sweet trap for bots. Look under Writing, in 2025.",
      path: "/blog/2025/honeypot/",
      target: "main h1",
    },
    {
      clue: "One history, many folders. With me, you can stop stashing.",
      hint: "It's a Git trick. Look under Writing, in 2025.",
      path: "/blog/2025/git-worktrees/",
      target: "main h1",
    },
  ];
  const total = 3;
  const key = "hunt";
  const here = location.pathname;

  // Weeks start on Monday, UTC.
  const thisWeek = Math.floor((Date.now() / 86400000 + 3) / 7);

  // Everyone gets the same clues in a given week. The pool is shuffled, then dealt out three at a
  // time, so a clue isn't repeated until the pool runs out and is shuffled again.
  const deal = (week) => {
    const weeksPerShuffle = Math.floor(pool.length / total);
    let seed = Math.floor(week / weeksPerShuffle);
    const random = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const cards = [...pool];
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    const first = (week % weeksPerShuffle) * total;
    return cards.slice(first, first + total);
  };

  // step is null before starting, 0 to total - 1 while looking for that checkpoint, and total when finished.
  // A hunt in progress keeps the week it started in. A finished one makes way for the next week's.
  let step = null;
  let week = thisWeek;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    const valid = Number.isInteger(saved?.week) && saved.step >= 0 && saved.step <= total;
    if (valid && (saved.step < total || saved.week === thisWeek)) ({ step, week } = saved);
  } catch {}
  let checkpoints = deal(week);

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
    if (!next) {
      week = thisWeek;
      checkpoints = deal(week);
    }
    step = next;
    try {
      if (next === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify({ week, step }));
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
          "There's a small hunt hidden on this site. Three checkpoints, new clues every week. ",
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
          " is the real one, played outside with friends. There are new clues here every Monday."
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
