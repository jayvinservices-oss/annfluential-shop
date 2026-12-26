const A = asin => "https://www.amazon.ca/dp/" + asin + "?tag=annjames07-20";
const FN = (slug, color) => "https://www.fashionnova.com/en-ca/products/" + slug + "?" + (color ? "color=" + color + "&" : "") + "a=annfluential";
const CDN = f => "https://cdn.shopify.com/s/files/1/0293/9277/" + (f.startsWith("products/") ? f : "files/" + f) + "?width=400";
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const id = t => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const link = (cls, url, inner) => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener sponsored">${inner}</a>`;
const chips = names => `<nav class="chips" aria-label="Sections">` + names.map(t => `<a href="#${id(t)}">${esc(t)}</a>`).join("") + `</nav>`;
const head = (title, note) => `<h2 id="${id(title)}">${esc(title)}</h2><p class="note">${esc(note)}</p>`;
const row = ([name, line, url], label = "Shop") => link("item", url, `<div><b>${esc(name)}</b><span>${esc(line)}</span></div><i>${esc(label)}</i>`);
const section = ([title, note, items]) => head(title, note) + items.map(i => row(i)).join("");
const piece = ([name, line, url, img]) => link("piece", url, `<img src="${esc(img)}" alt="${esc(name)}" loading="lazy"><b>${esc(name)}</b><span>${esc(line)}</span><i>Shop it</i>`);
const worn = ([where, me, name, line, url, img]) => link("fit" + (img ? "" : " solo"), url,
  `<div class="pics"><figure><img src="${esc(me)}" alt="Ann wearing the ${esc(name)}" loading="lazy"><figcaption>${esc(where)}</figcaption></figure>` +
  (img ? `<figure><img src="${esc(img)}" alt="${esc(name)} on the Fashion Nova site" loading="lazy"><figcaption>On the site</figcaption></figure>` : "") +
  `</div><div class="body"><div><b>${esc(name)}</b><span>${esc(line)}</span></div><i>Shop the fit</i></div>`);
