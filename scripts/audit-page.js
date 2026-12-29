/*
 * What a drawn page shows of the design rules (docs/RULES.md) and class names cannot: corners that
 * do not run along the corner around them, highlights that touch an edge, words too near one, and
 * starts that miss each other by a few pixels. Paste the whole file into the browser's console on
 * the page, at each width; it prints what to look at. It changes nothing.
 */
(() => {
  const page = document.querySelector("[role=main], main") ?? document.body;
  const styleOf = (el) => getComputedStyle(el);
  const cornerOf = (el) => Number.parseFloat(styleOf(el).borderTopLeftRadius) || 0;
  const hovers = (el) => /(^|\s)(\w+:)?hover:bg-/.test(el.getAttribute("class") ?? "");
  const filled = (el) => styleOf(el).backgroundColor !== "rgba(0, 0, 0, 0)";
  const said = (el) =>
    (el.innerText || el.ariaLabel || "").trim().replace(/\s+/g, " ").slice(0, 32);
  const shown = (el) => el.checkVisibility({ visibilityProperty: true }) && el.offsetWidth > 1;
  const isPill = (el, box) => cornerOf(el) * 2 >= Math.min(box.width, box.height) - 1;

  const all = [...page.querySelectorAll("*")].filter(
    (el) => el instanceof HTMLElement && shown(el),
  );
  const cards = all.filter((el) => cornerOf(el) === 24 && filled(el));
  const wordsIn = all.filter((el) =>
    [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim()),
  );
  const boxOf = (el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return range.getBoundingClientRect();
  };
  const found = [];
  const say = (what, el, detail) => found.push({ what, words: said(el), detail, el });

  for (const el of all) {
    const box = el.getBoundingClientRect();
    const drawn = filled(el) || hovers(el) || Number.parseFloat(styleOf(el).borderTopWidth) > 0;
    // A square highlight is a class that does not exist; a square anything else is a line or a part.
    if (!drawn || (!cornerOf(el) && !hovers(el)) || (cornerOf(el) && isPill(el, box))) continue;
    let outer = el.parentElement;
    while (outer && outer !== page && !(cornerOf(outer) && (filled(outer) || hovers(outer))))
      outer = outer.parentElement;
    if (!outer || outer === page) continue;
    const round = outer.getBoundingClientRect();
    if (isPill(outer, round)) continue;
    const [left, right] = [box.left - round.left, round.right - box.right];
    const [top, bottom] = [box.top - round.top, round.bottom - box.bottom];
    for (const [x, y] of [
      [left, top],
      [right, top],
      [left, bottom],
      [right, bottom],
    ]) {
      // Further in than this, a corner no longer reads as one with the corner around it.
      if (Math.max(x, y) > 12) continue;
      // A lit row in a card is 24 and a choice in a menu is 16, as what is around them is.
      const lit = hovers(el) && cornerOf(el) === cornerOf(outer);
      const fits = Math.max(cornerOf(outer) - Math.max(x, y), 8);
      if (Math.min(x, y) < 3.5) say("touches the edge around it", el, `${x} and ${y} from it`);
      else if (!lit && Math.abs(cornerOf(el) - fits) > 4)
        say("corner does not follow the one around it", el, `${cornerOf(el)}, not ${fits}`);
      else continue;
      break;
    }
  }

  for (const el of wordsIn) {
    const words = boxOf(el);
    const card = cards
      .filter((c) => c.contains(el))
      .pop()
      ?.getBoundingClientRect();
    if (card && Math.min(words.left - card.left, card.right - words.right) < 15)
      say("words near the card's edge", el, "");
    const lit = el.closest('[class*="hover:bg-"]')?.getBoundingClientRect();
    if (lit && Math.min(words.left - lit.left, lit.right - words.right) < 5.5)
      say("words near the highlight's edge", el, "");
  }

  for (const card of cards) {
    const from = card.getBoundingClientRect().left;
    const starts = new Map();
    for (const el of wordsIn) {
      const around = styleOf(el.parentElement);
      const centred = around.flexDirection === "column" && around.alignItems === "center";
      if (!card.contains(el) || centred || ["center", "right"].includes(styleOf(el).textAlign))
        continue;
      const at = Math.round(boxOf(el).left - from);
      if (at < 110 && !starts.has(at)) starts.set(at, el);
    }
    const [first, ...rest] = [...starts.keys()].sort((a, b) => a - b);
    let last = first;
    for (const at of rest) {
      if (at - last > 1 && at - last < 8)
        say("nearly level", starts.get(at), `${at} in, and "${said(starts.get(last))}" ${last}`);
      last = at;
    }
  }
  console.table(found.map(({ what, words, detail }) => ({ what, words, detail })));
  return found;
})();
