/* =====================================================================
   Niche er code change kora lagbe na
   ===================================================================== */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// only https:// links are allowed (blocks javascript: / data: links even if config is edited by mistake)
const safeUrl = u => /^https:\/\//i.test(String(u).trim()) ? String(u).trim() : "#";
const LINKS = { invite: CONFIG.invite, support: CONFIG.support };
const PAGES = ["home","features","commands","premium","support"];
const cap = s => s[0].toUpperCase() + s.slice(1);

const featCard = f => `<div class="card fc"><span class="tag">${esc(f.tag)}</span><div class="ico">${f.icon}</div>
  <h3>${esc(f.name)}</h3><p>${esc(f.desc)}</p><small>${f.cmds.length} commands →</small></div>`;

const pages = {
  home: () => `
  <section class="hero"><div>
    <span class="pill">✦ ${esc(CONFIG.tagline)}</span>
    <h1>${esc(CONFIG.heroTitle[0])}<b>${esc(CONFIG.heroTitle[1])}</b></h1>
    <p class="sub">${esc(CONFIG.heroText)}</p>
    <div class="row"><a class="btn main" href="${esc(safeUrl(CONFIG.invite))}" target="_blank" rel="noopener noreferrer">Add to Discord</a><a class="btn" href="#features">Explore features</a></div>
  </div>
  <div class="card term"><div class="dots"><span style="background:#ff5f57"></span><span style="background:#a855f7"></span><span style="background:#22c55e"></span></div>
    ${CONFIG.demo.map(d => `<div class="msg">${esc(d[0])}<div>${esc(d[1])}</div></div>`).join("")}</div></section>
  <section style="padding-top:10px"><div class="stats">${CONFIG.stats.map(s => `<div class="card"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div></section>
  <section><div class="head"><h2>Highlights</h2><a href="#features" style="color:var(--muted)">All features →</a></div>
    <div class="grid">${FEATURES.map(featCard).join("")}</div></section>
  <section><div class="card cta"><h2>Ready to level up your server?</h2>
    <p class="sub" style="margin:0 auto 22px">Invite ${esc(CONFIG.name)} in seconds and type <code>${esc(CONFIG.prefix)}help</code> to begin.</p>
    <a class="btn main" href="${esc(safeUrl(CONFIG.invite))}" target="_blank" rel="noopener noreferrer">Invite ${esc(CONFIG.name)}</a></div></section>`,

  features: () => `<section><h2>Features</h2><p class="sub">Everything your community needs, in one bot.</p><br>
    <div class="grid">${FEATURES.map(f => `<div class="card fc"><span class="tag">${esc(f.tag)}</span><div class="ico">${f.icon}</div>
      <h3>${esc(f.name)}</h3><p>${esc(f.desc)}</p><ul>${f.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("")}</div></section>`,

  commands: () => `<section><h2>Commands</h2><p class="sub">Works with <code>${esc(CONFIG.prefix)}</code> prefix and <code>/</code> slash.</p>
    <div class="tabs" id="tabs"></div><input type="search" id="q" placeholder="Search commands…">
    <div class="tw"><table><thead><tr><th>Command</th><th>Description</th><th>Usage</th></tr></thead><tbody id="rows"></tbody></table></div></section>`,

  premium: () => `<section><h2>Premium</h2><p class="sub">Simple pricing. Upgrade any time.</p><br>
    <div class="grid">${PLANS.map(p => `<div class="card plan ${p.hot ? "hot" : ""}">${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}<h3>${esc(p.name)}</h3>
      <div class="price">${esc(p.price)} <small>${esc(p.per)}</small></div><ul>${p.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
      <a class="btn ${p.hot ? "main" : ""}" href="${esc(safeUrl(LINKS[p.link] || p.link))}" target="_blank" rel="noopener noreferrer">${esc(p.cta)}</a></div>`).join("")}</div></section>`,

  support: () => `<section><h2>Support</h2><p class="sub">Stuck? We’re here to help.</p><br>
    <div class="grid">
      <div class="card fc"><div class="ico">💬</div><h3>Support server</h3><p>Chat with the team and community.</p><a class="btn main" href="${esc(safeUrl(CONFIG.support))}" target="_blank" rel="noopener noreferrer">Join server</a></div>
      <div class="card fc"><div class="ico">📖</div><h3>Commands</h3><p>Browse every command and usage.</p><a class="btn" href="#commands">Open list</a></div>
      <div class="card fc"><div class="ico">➕</div><h3>Invite bot</h3><p>Add ${esc(CONFIG.name)} to another server.</p><a class="btn" href="${esc(safeUrl(CONFIG.invite))}" target="_blank" rel="noopener noreferrer">Add to Discord</a></div>
    </div><br><h2 style="font-size:28px">FAQ</h2>
    ${FAQ.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")}</section>`
};

function bindCommands(){
  const cats = ["All", ...FEATURES.map(f => f.name)]; let cat = "All", q = "";
  const draw = () => {
    $("#tabs").innerHTML = cats.map(c => `<button class="${c === cat ? "on" : ""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
    const rows = FEATURES.filter(f => cat === "All" || f.name === cat).flatMap(f => f.cmds.map(c => [f.name, ...c]))
      .filter(r => (r[1] + r[2] + r[3]).toLowerCase().includes(q));
    $("#rows").innerHTML = rows.length ? rows.map((r, i) => `<tr style="--i:${Math.min(i, 12)}"><td><code>${esc(CONFIG.prefix + r[1])}</code></td><td>${esc(r[2])}</td><td><code>${esc(r[3])}</code></td></tr>`).join("")
      : `<tr><td colspan="3" style="color:var(--muted)">No commands found.</td></tr>`;
    document.querySelectorAll("#tabs button").forEach(b => b.onclick = () => { cat = b.dataset.c; draw(); });
  };
  $("#q").oninput = e => { q = e.target.value.trim().toLowerCase(); draw(); };
  draw();
}

function route(){
  let page = location.hash.slice(1);
  if (!PAGES.includes(page)) page = "home";
  $("#app").innerHTML = pages[page]();
  document.querySelectorAll("#links a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + page));
  if (page === "commands") bindCommands();
  document.title = (page === "home" ? CONFIG.name : cap(page) + " – " + CONFIG.name);
  window.scrollTo(0, 0);
  if (window.onRoute) window.onRoute(); // motion.js hook
}

$("#brand").textContent = CONFIG.name;
document.querySelector(".brand2").textContent = CONFIG.name;
$("#navInvite").href = safeUrl(CONFIG.invite);
$("#links").innerHTML = PAGES.map(p => `<a href="#${p}">${cap(p)}</a>`).join("");
$("#flinks").innerHTML = PAGES.map(p => `<a href="#${p}">${cap(p)}</a>`).join("");
$("#copy").textContent = "© " + CONFIG.name + ". Not affiliated with Discord.";
window.addEventListener("hashchange", route);
route();
