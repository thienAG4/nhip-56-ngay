"use strict";
// Keeps progress in a private GitHub repo. Exposes the small db interface app.js reads: collection().onSnapshot and doc().set/update.
(() => {
  const DATA_REPO = "thienAG4/nhip-56-ngay-data";
  const URL_ = "https://api.github.com/repos/" + DATA_REPO + "/contents/progress.json";
  const KEY = "nhip56.token", WEEK = /^w[1-8]$/;
  let token = "", sha = null, data = {}, onData = null, onError = null, queue = Promise.resolve();
  try { token = localStorage.getItem(KEY) || ""; } catch { /* storage blocked: the page stays view-only */ }

  const fail = (code, message) => Object.assign(new Error(message), { code });
  const enc = text => btoa(Array.from(new TextEncoder().encode(text), b => String.fromCharCode(b)).join(""));
  const dec = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0)));
  const merge = (a, b) => { const o = { ...a }; for (const k of Object.keys(b)) o[k] = b[k] && typeof b[k] === "object" ? merge(o[k] || {}, b[k]) : b[k]; return o; };

  async function call(method, body) {
    let r;
    try {
      r = await fetch(URL_, { method, cache: "no-store", body: body && JSON.stringify(body), headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" } });
    } catch { throw fail("unavailable", "Không kết nối được GitHub."); }
    if (r.ok) return r.json();
    if (r.status === 409 || r.status === 422) throw fail("conflict", "Dữ liệu vừa được đổi ở nơi khác.");
    if (r.status === 401) throw fail("token", "Token sai hoặc đã hết hạn.");
    if (r.status === 403 || r.status === 404) throw fail("token", "Token chưa có quyền Contents: Read and write trên repo data.");
    throw fail("unavailable", "GitHub trả lỗi " + r.status + ".");
  }
  async function read() {
    const f = await call("GET");
    sha = f.sha; data = JSON.parse(dec(f.content));
  }
  function emit() {
    const docs = Object.keys(data).filter(k => WEEK.test(k)).map(id => ({ id, exists: true, data: () => data[id] }));
    document.getElementById("locked").hidden = true;
    onData?.({ docs, metadata: { fromCache: false, hasPendingWrites: false } });
  }
  // All weeks share one file, so writes run one after another. A conflict re-reads the file and reapplies only this change.
  function write(id, patch) {
    const job = async () => {
      for (let tries = 0; ; tries++) {
        const next = { ...data, [id]: merge(data[id] || {}, patch) };
        try {
          const r = await call("PUT", { message: "Cập nhật " + id, content: enc(JSON.stringify(next, null, 1)), sha });
          sha = r.content.sha; data = next; emit(); return;
        } catch (e) {
          if (e.code === "token") panel(e.message);
          if (e.code !== "conflict" || tries >= 3) throw e;
          await read();
        }
      }
    };
    const run = queue.then(job); queue = run.catch(() => {}); return run;
  }
  function refresh() {
    queue = queue.then(async () => { try { await read(); emit(); } catch (e) { if (e.code === "token") { panel(e.message); onError?.(e); } } });
  }
  const db = {
    collection: () => ({ onSnapshot(next, error) {
      onData = next; onError = error;
      queue = queue.then(async () => { try { await read(); emit(); } catch (e) { panel(e.message); error?.(e); } });
      return () => { onData = null; };
    } }),
    doc: path => { const id = path.split("/")[1]; return { set: v => write(id, v), update: v => write(id, v) }; }
  };
  document.addEventListener("visibilitychange", () => { if (!document.hidden && onData) refresh(); });

  function panel(message) {
    const box = document.getElementById("access"); if (!box) return;
    box.open = true; document.getElementById("accessMsg").textContent = message;
    document.getElementById("lockedMsg").textContent = "Chưa tick được. " + message;
    document.getElementById("locked").hidden = false;
  }
  function showAccess() {
    document.getElementById("access").open = true;
    const input = document.getElementById("token");
    input.scrollIntoView({ block: "center" }); input.focus({ preventScroll: true });
  }
  document.addEventListener("DOMContentLoaded", () => {
    const msg = document.getElementById("accessMsg"), input = document.getElementById("token"), forget = document.getElementById("forget");
    forget.hidden = !token;
    document.getElementById("access").open = !token;
    if (token) msg.textContent = "Máy này đã có token.";
    else panel("Máy này chưa có token nên trang chỉ để xem.");
    document.getElementById("unlock").addEventListener("click", showAccess);
    document.getElementById("week").addEventListener("click", e => {
      if (document.getElementById("locked").hidden) return;
      const row = e.target.closest(".task, .counter, .group");
      const control = row?.querySelector(row.matches(".task") ? "input" : row.matches(".counter") ? "button:last-of-type" : "textarea");
      if (control?.disabled) { e.preventDefault(); showAccess(); }
    });
    document.getElementById("accessForm").addEventListener("submit", e => {
      e.preventDefault(); const v = input.value.trim(); if (!v) return;
      try { localStorage.setItem(KEY, v); location.reload(); } catch { msg.textContent = "Trình duyệt đang chặn lưu dữ liệu nên không giữ được token."; }
    });
    forget.addEventListener("click", () => { try { localStorage.removeItem(KEY); } catch { /* nothing stored */ } location.reload(); });
  });
  window.claude = { use: async name => name === "db" && token ? db : null };
})();
