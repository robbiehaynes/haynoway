// A small markdown-to-HTML converter for the game legal and support pages.
// It handles only what those files use: headings, paragraphs (single line
// breaks kept), nested "-" lists, **bold**, [links](url) and bare URLs.
// It runs at build time (scripts/generate-game-content.mjs) on trusted files from this repo.

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function inline(text) {
  let s = esc(text);
  const links = [];
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    // Site links use the trailing-slash form the site serves (next.config trailingSlash).
    if (href.startsWith("/") && !href.endsWith("/") && !/\.[a-z0-9]+$/i.test(href)) href += "/";
    links.push(`<a href="${href}">${label}</a>`);
    return `\u0000${links.length - 1}\u0000`;
  });
  s = s.replace(/https?:\/\/[^\s<]+[^\s<.,;:)]/g, (url) => `<a href="${url}">${url}</a>`);
  s = s.replace(/\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+\b/g, (email) => `<a href="mailto:${email}">${email}</a>`);
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => links[Number(i)]);
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  return s;
}

function list(lines) {
  // lines: [{ indent, text }]
  let html = "<ul>";
  let i = 0;
  while (i < lines.length) {
    const { indent, text } = lines[i];
    const children = [];
    i++;
    while (i < lines.length && lines[i].indent > indent) children.push(lines[i++]);
    html += `<li>${inline(text)}${children.length ? list(children) : ""}</li>`;
  }
  return html + "</ul>";
}

export function markdownToHtml(md) {
  const blocks = md.replace(/\r\n/g, "\n").trim().split(/\n\s*\n/);
  let title = null;
  const out = [];
  for (const block of blocks) {
    const lines = block.split("\n");
    const h = /^(#{1,6})\s+(.*)$/.exec(lines[0]);
    if (h && lines.length === 1) {
      const level = h[1].length;
      if (level === 1 && title === null) { title = h[2]; continue; }
      const id = h[2].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      out.push(`<h${level} id="${id}">${inline(h[2])}</h${level}>`);
      continue;
    }
    if (lines.every((l) => /^\s*- /.test(l))) {
      out.push(list(lines.map((l) => ({ indent: l.search(/\S/), text: l.replace(/^\s*- /, "") }))));
      continue;
    }
    // A paragraph whose later lines are a list (e.g. "The game keeps:\n- ...").
    const firstItem = lines.findIndex((l) => /^\s*- /.test(l));
    if (firstItem > 0 && lines.slice(firstItem).every((l) => /^\s*- /.test(l))) {
      out.push(`<p>${lines.slice(0, firstItem).map(inline).join("<br>")}</p>`);
      out.push(list(lines.slice(firstItem).map((l) => ({ indent: l.search(/\S/), text: l.replace(/^\s*- /, "") }))));
      continue;
    }
    out.push(`<p>${lines.map(inline).join("<br>")}</p>`);
  }
  return { title, html: out.join("\n") };
}

export function fillPlaceholders(text, values, file = "content") {
  const filled = text.replace(/\[\[([A-Z_]+)\]\]/g, (m, key) => {
    if (!(key in values)) throw new Error(`${file}: no value for placeholder ${m}`);
    return values[key];
  });
  const left = filled.match(/\[\[[^\]]*\]\]/);
  if (left) throw new Error(`${file}: unfilled placeholder ${left[0]}`);
  return filled;
}
