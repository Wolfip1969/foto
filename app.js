(() => {
  const view = document.getElementById("view");
  const titleEl = document.getElementById("page-title");
  const backBtn = document.getElementById("back");

  /* ---------- Helfer ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const isUnsure = s => typeof s === "string" && s.startsWith("?");
  const li = s => isUnsure(s)
    ? `<li class="unsure"><strong>Annahme:</strong> ${md(s.slice(1))}</li>`
    : `<li>${md(s)}</li>`;
  const list = arr => `<ul class="list">${arr.map(li).join("")}</ul>`;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  /* ---------- Farbschema ---------- */
  function applyTheme(t) {
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
    else document.documentElement.removeAttribute("data-theme");
  }
  applyTheme(store.get("theme", "auto"));

  /* ---------- Finder ---------- */
  const finderState = { q: "", motiv: store.get("f-motiv", "alle"), licht: "alle" };

  function matches(s) {
    if (finderState.motiv !== "alle" && s.motiv !== finderState.motiv && s.motiv !== "beides") return false;
    if (finderState.licht !== "alle" && !s.licht.includes(finderState.licht)) return false;
    const q = finderState.q.trim().toLowerCase();
    if (!q) return true;
    const hay = [s.title, s.short, s.lens, s.format, s.exposure, s.style, ...s.settings, ...s.design].join(" ").toLowerCase();
    return q.split(/\s+/).every(w => hay.includes(w));
  }

  function renderFinderList() {
    const items = SITUATIONS.filter(matches);
    document.getElementById("results").innerHTML = items.length
      ? items.map(s => `
        <a class="card" href="#/situation/${s.id}">
          <span class="ic">${s.icon}</span>
          <span><div class="t">${esc(s.title)}</div><div class="s">${esc(s.short)}</div></span>
          <span class="chev">›</span>
        </a>`).join("")
      : `<p class="empty">Nichts gefunden. Filter zurücksetzen oder anders suchen.</p>`;
  }

  function chipRow(opts, current, key) {
    return `<div class="chips" data-key="${key}">${opts.map(o =>
      `<button class="chip ${o.id === current ? "on" : ""}" data-id="${o.id}">${esc(o.label)}</button>`).join("")}</div>`;
  }

  function finder() {
    setTitle("Foto-Coach", false);
    view.innerHTML = `
      <p class="lead">Was willst du fotografieren? Wähle Motiv und Licht, dann bekommst du Brennweite, Format, Belichtung und Gestaltungstipps.</p>
      <input class="search" id="q" type="search" placeholder="Suchen, z. B. Gegenlicht, Wasser, 4x" value="${esc(finderState.q)}" autocomplete="off">
      ${chipRow(MOTIV_FILTER, finderState.motiv, "motiv")}
      ${chipRow(LICHT_FILTER, finderState.licht, "licht")}
      <div class="grid" id="results"></div>
      <div class="card" style="margin-top:16px">
        <strong>Die fünf Grundregeln</strong>
        <ol style="margin:6px 0 0; padding-left:20px">
          <li>1x ist die beste Kamera. Lieber zwei Schritte gehen als zoomen.</li>
          <li>Erst entscheiden, was hell und was dunkel sein soll. Dann tippen, sperren, korrigieren.</li>
          <li>Nachts dunkler belichten, als die Automatik will.</li>
          <li>24 MP für Momente, HEIF Max für Details, ProRAW zum Bearbeiten.</li>
          <li>Bearbeiten: Zuschnitt, Licht, Lichter/Schatten, Farbe, Details.</li>
        </ol>
      </div>`;
    renderFinderList();
    document.getElementById("q").addEventListener("input", e => { finderState.q = e.target.value; renderFinderList(); });
    view.querySelectorAll(".chips").forEach(row => row.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      finderState[row.dataset.key] = b.dataset.id;
      if (row.dataset.key === "motiv") store.set("f-motiv", b.dataset.id);
      row.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
      renderFinderList();
    }));
  }

  function situation(id) {
    const s = SITUATIONS.find(x => x.id === id);
    if (!s) return finder();
    setTitle(s.title, true);
    view.innerHTML = `
      <div class="card">
        <dl class="facts">
          <dt>Brennweite</dt><dd>${md(s.lens)}</dd>
          <dt>Format</dt><dd>${md(s.format)}</dd>
          <dt>Belichtung</dt><dd>${md(s.exposure)}</dd>
          <dt>Stil</dt><dd>${md(s.style)}</dd>
        </dl>
      </div>
      <h3>Einstellungen und Technik</h3>
      <div class="card">${list(s.settings)}</div>
      <h3>Gestaltung</h3>
      <div class="card">${list(s.design)}</div>
      <p class="ref">Vertiefung: ${esc(s.module)} · <a href="#/brennweiten">Brennweiten</a> · <a href="#/setup">Einstellungen</a></p>`;
  }

  /* ---------- Brennweiten ---------- */
  function brennweiten() {
    setTitle("Brennweiten", false);
    view.innerHTML = `
      <p class="lead">iPhone 17 Pro und 17 Pro Max haben dieselben Kameras: drei echte Objektive, sieben nutzbare Stufen. Brennweiten als Kleinbild-Äquivalent.</p>
      ${LENSES.map(l => `
        <div class="card" style="margin-bottom:10px">
          <div class="lens-head">
            <span class="z">${esc(l.zoom)}</span>
            <span class="mm">${esc(l.mm)} mm · ${esc(l.cam)}</span>
            ${l.best ? '<span class="badge best">beste Kamera</span>' : l.real ? '<span class="badge">echtes Objektiv</span>' : '<span class="badge">Ausschnitt</span>'}
          </div>
          <div class="lens-meta">${esc(l.mp)} · ${esc(l.f)} · Bildwinkel ${esc(l.fov)} · Sensor ${esc(l.sensor)}</div>
          <div><strong>Einsatz:</strong> ${md(l.use)}</div>
          <div style="margin-top:4px"><strong>Wirkung:</strong> ${md(l.effect)}</div>
          ${list(l.limits)}
        </div>`).join("")}
      <details class="acc"><summary>Mit den Füßen zoomen oder Tele?</summary><div class="body">
        <p>Die Perspektive hängt nur vom <strong>Standpunkt</strong> ab. Die Brennweite bestimmt nur den Ausschnitt.</p>
        <h3>Näher ran, bei 1x oder 2x bleiben, wenn</h3>
        ${list(["das Licht schwach ist. Die Hauptkamera schlägt das Tele dann immer.", "du Nähe zeigen willst: Familie, Feste, Street.", "du natürliche Hintergrundunschärfe willst.", "du drinnen bist."])}
        <h3>4x-Tele nehmen, wenn</h3>
        ${list(["du nicht näher kommst: Tiere, Sport, Bühne, Berge.", "der Hintergrund groß wirken soll: Person vor Bergen, Mond über der Stadt.", "du einen ruhigen Hintergrund brauchst.", "die Person mehr Abstand braucht, um entspannt zu sein (mind. ca. 85 cm).", "genug Licht da ist."])}
        <div class="note"><strong>Faustregel:</strong> Feste Stufen nutzen (0,5x, 1x, 2x, 4x, 8x). Krumme Werte wie 3x oder 6x sind Ausschnitte mit Detailverlust. Merksatz: Erst den Standpunkt wählen, dann die Brennweite.</div>
      </div></details>`;
  }

  /* ---------- Einstellungen ---------- */
  function setup() {
    setTitle("Einstellungen", false);
    const open = store.get("setup-open", "ersteinrichtung");
    view.innerHTML = `<p class="lead">Nachschlagen: Ersteinrichtung, Belichtung, Stile, Nachbearbeitung.</p>` +
      SETUP.map(sec => {
        let body = "";
        if (sec.intro) body += `<p>${md(sec.intro)}</p>`;
        if (sec.checklist) body += list(sec.checklist);
        if (sec.table) body += `<div class="scroll"><table><thead><tr>${sec.table.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${sec.table.rows.map(r => `<tr>${r.map(c => `<td>${md(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        if (sec.note) body += `<div class="note">${md(sec.note)}</div>`;
        return `<details class="acc" data-id="${sec.id}" ${sec.id === open ? "open" : ""}><summary>${esc(sec.title)}</summary><div class="body">${body}</div></details>`;
      }).join("");
    view.querySelectorAll("details.acc").forEach(d => d.addEventListener("toggle", () => { if (d.open) store.set("setup-open", d.dataset.id); }));
  }

  /* ---------- Touren ---------- */
  function touren() {
    setTitle("Foto-Touren", false);
    view.innerHTML = `<p class="lead">Abhakbare Checklisten. Dein Fortschritt bleibt auf dem iPhone gespeichert.</p><div class="grid">` +
      TOURS.map(t => {
        const total = t.groups.reduce((n, g) => n + g.items.length, 0);
        const done = Object.keys(store.get("tour-" + t.id, {})).length;
        return `<a class="card" href="#/tour/${t.id}"><span class="ic">${t.icon}</span>
          <span style="flex:1"><div class="t">${esc(t.title)}</div><div class="s">${done} von ${total} erledigt</div>
          <div class="progress"><div style="width:${Math.round(done / total * 100)}%"></div></div></span>
          <span class="chev">›</span></a>`;
      }).join("") + `</div>`;
  }

  function tour(id) {
    const t = TOURS.find(x => x.id === id);
    if (!t) return touren();
    setTitle(t.title, true);
    const key = "tour-" + t.id;
    const state = store.get(key, {});
    const total = t.groups.reduce((n, g) => n + g.items.length, 0);
    view.innerHTML = `
      <div class="progress" id="prog"><div></div></div>
      ${t.groups.map((g, gi) => `
        <h3>${esc(g.name)}</h3>
        <div class="card">${g.items.map((it, ii) => {
          const k = gi + "-" + ii; const on = !!state[k];
          return `<label class="check ${on ? "done" : ""}"><input type="checkbox" data-k="${k}" ${on ? "checked" : ""}><span>${md(it)}</span></label>`;
        }).join("")}</div>`).join("")}
      <p style="margin-top:16px"><button class="btn" id="reset">Alle Haken entfernen</button></p>`;
    const upd = () => { document.querySelector("#prog div").style.width = Math.round(Object.keys(state).length / total * 100) + "%"; };
    upd();
    view.onchange = e => {
      const cb = e.target; if (!cb.dataset || !cb.dataset.k) return;
      if (cb.checked) state[cb.dataset.k] = 1; else delete state[cb.dataset.k];
      cb.closest(".check").classList.toggle("done", cb.checked);
      store.set(key, state); upd();
    };
    document.getElementById("reset").addEventListener("click", () => {
      Object.keys(state).forEach(k => delete state[k]); store.set(key, {});
      view.querySelectorAll("input[type=checkbox]").forEach(cb => { cb.checked = false; cb.closest(".check").classList.remove("done"); });
      upd();
    });
  }

  /* ---------- Info ---------- */
  function info() {
    setTitle("Info", false);
    const theme = store.get("theme", "auto");
    view.innerHTML = `
      <h2>Darstellung</h2>
      <div class="seg" id="theme">
        <button data-t="auto" class="${theme === "auto" ? "on" : ""}">Automatisch</button>
        <button data-t="light" class="${theme === "light" ? "on" : ""}">Hell</button>
        <button data-t="dark" class="${theme === "dark" ? "on" : ""}">Dunkel</button>
      </div>
      <h2>Neu gegenüber dem 16 Pro</h2>
      <div class="card">${list(NEWS)}</div>
      <h2>Annahmen und Unsicheres</h2>
      <p class="lead">Das habe ich nicht sicher belegen können. Im Text sind solche Stellen gelb markiert.</p>
      <div class="card"><ul class="list">${UNSURE.map(u => `<li class="unsure">${md(u)}</li>`).join("")}</ul></div>
      <h2>Auf den Home-Bildschirm</h2>
      <div class="card"><ol style="margin:0; padding-left:20px">
        <li>Seite in <strong>Safari</strong> öffnen.</li>
        <li>Unten auf das <strong>Teilen-Symbol</strong> tippen (Quadrat mit Pfeil).</li>
        <li><strong>Zum Home-Bildschirm</strong> wählen, dann <strong>Hinzufügen</strong>.</li>
        <li>Einmal mit Internet öffnen. Danach funktioniert die App auch offline, etwa am Berg.</li>
      </ol></div>
      <h2>Quellen</h2>
      <div class="card"><ul class="list">${SOURCES.map(([t, u]) => `<li>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t)}</li>`).join("")}</ul></div>
      <p class="foot">Foto-Coach iPhone 17 Pro · Version ${esc(APP_VERSION)}<br><span id="offline-state"></span></p>`;
    view.querySelector("#theme").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      store.set("theme", b.dataset.t); applyTheme(b.dataset.t);
      view.querySelectorAll("#theme button").forEach(x => x.classList.toggle("on", x === b));
    });
    const st = document.getElementById("offline-state");
    if ("serviceWorker" in navigator) navigator.serviceWorker.getRegistration().then(r => {
      st.textContent = r && r.active ? "Offline-Modus aktiv" : "Offline-Modus wird beim nächsten Öffnen aktiv";
    });
  }

  /* ---------- Router ---------- */
  function setTitle(t, back) {
    titleEl.textContent = t; backBtn.hidden = !back; document.title = t === "Foto-Coach" ? "Foto-Coach iPhone 17 Pro" : t + " · Foto-Coach";
  }
  backBtn.addEventListener("click", () => { if (history.length > 1) history.back(); else location.hash = "#/finder"; });

  function route() {
    const [, page = "finder", arg] = (location.hash || "#/finder").split("/");
    const tab = { situation: "finder", tour: "touren" }[page] || page;
    document.querySelectorAll(".tabbar a").forEach(a => a.classList.toggle("active", a.dataset.tab === tab));
    view.onchange = null;
    ({ finder, situation: () => situation(arg), brennweiten, setup, touren, tour: () => tour(arg), info }[page] || finder)();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
