"use strict";
// [id, text, estimated hours, tag?]. Ids are stable: saved ticks refer to them.
const PLAN = [
 {"t": "Đã chốt ngày 01/12: 11 mục chuyển sang tuần 2–3, 4 mục bỏ", "dsa": 0, "sql": 0, "g": {"SQL": [["sql-basic", "Baraa 0:00–4:47: SELECT, DDL/DML, lọc, JOIN, set operators", 0]]}},
 {"t": "Chạy đà lại: SQL, CS50P, chọn dataset", "dsa": 4, "sql": 10, "g": {"SQL": [["sql-func", "Baraa 4:47–8:50: hàm chuỗi, số, ngày, NULL, CASE, aggregate", 5.5, "Từ tuần 1"]], "Python": [["py-cs50p", "Học xong CS50P, từ OOP đến hết", 8, "Từ tuần 1"]], "Dataset ví điện tử": [["ds-pick", "Chọn dataset theo tiêu chí, đọc mô tả các cột (hạn 05/12)", 2], ["ds-profile", "Khám phá nhanh (profiling) bằng pandas, ghi dataset_profile.md: đạt/không đạt từng tiêu chí", 2], ["ds-split", "Script tách dữ liệu theo ngày: dời thời gian (bội số 7 ngày), ghi landing/date=YYYY-MM-DD/. Có pytest thì tốt", 2]], "Git và Linux": [["wsl", "Cài WSL2 (Ubuntu)", 1, "Từ tuần 1"], ["shell", "Missing Semester: bài Shell", 1.5, "Từ tuần 1"], ["gitvis", "Learn Git Branching: phần Main", 1.5, "Từ tuần 1"], ["pr", "Tạo repo project ví điện tử, đưa script tách dữ liệu lên GitHub, mở PR và merge", 0.5, "Từ tuần 1"]], "DSA": [["dsa-k1", "Khóa 1: từ đầu đến hết Hash Table", 0, "Từ tuần 1"], ["dsa-nc", "NeetCode: Arrays & Hashing (Easy)", 0, "Từ tuần 1"]], "IELTS": [["en-diag", "Làm đề chẩn đoán trên YouPass", 0, "Từ tuần 1"], ["en-sp", "Speaking 30 phút, đủ 5 buổi", 0]], "KLTN": [["kltn", "Làm đủ lịch KLTN trong tuần", 0]], "Chốt tuần": [["check", "06/12: tick đủ rồi nhắn Claude. Dưới 60% thì bỏ PySpark và Kafka", 0]]}},
 {"t": "SQL nâng cao, Pandas, thống kê, star schema", "dsa": 6, "sql": 12, "g": {"SQL": [["sql-win", "Baraa 8:50–12:40: window functions", 5], ["sql-cte", "Baraa 12:40–17:17: subquery, CTE, view, CTAS", 6], ["sql-perf", "Baraa 18:23–21:11: index, execution plan", 3.5], ["sql-dwh", "Baraa 23:21–24:33 và 26:47–27:41: kiến trúc DWH và Gold", 3]], "Python": [["py-pandas", "Pandas: Alex 14:01:30–16:45:00, bỏ các bài đã xem ở tuần 2", 2.5]], "Thống kê": [["st-dist", "StatQuest: phân phối, khoảng tin cậy", 2], ["st-test", "StatQuest: p-value, t-test, kiểm định giả thuyết", 2]], "Project ví điện tử": [["de-docker", "Zoomcamp: Docker và Postgres; nạp lát ngày đầu tiên vào schema bronze, thêm batch_id, loaded_at, source_file", 3], ["dwh-design", "Thiết kế 3 tầng Bronze/Silver/Gold và bảng mô tả các cột (ngay sau phần DWH của Baraa)", 1]], "DSA": [["dsa-k2", "Khóa 2: Lesson 1 (0:00–1:44)", 0, "Từ tuần 1"], ["dsa-nc", "NeetCode: Arrays & Hashing, Two Pointers", 0], ["dsa-re", "Chủ nhật: làm lại bài sai, đọc Tech Interview Handbook 15 phút", 0]], "IELTS": [["en-full", "Làm một đề đầy đủ", 0], ["en-sp", "Speaking 30 phút, đủ 6 buổi", 0]], "KLTN": [["kltn", "Làm đủ lịch KLTN trong tuần", 0]]}},
 {"t": "Ví điện tử: dbt và Airflow", "dsa": 6, "sql": 12, "g": {"Project ví điện tử": [["de-model", "Thiết kế star schema theo dataset; SCD chỉ làm nếu dataset có thuộc tính thay đổi", 3], ["de-dbtf", "Học xong dbt Fundamentals", 5], ["de-dbt", "dbt Silver (làm sạch, khử trùng lặp, luật domain) và Gold (fact_transactions, dim_users, dim_merchants, dim_date)", 8], ["de-aft", "Tutorial Airflow: DAG, task, phụ thuộc, lịch chạy", 3], ["de-dag", "DAG replay: mỗi lần chạy nạp 1 ngày vào Bronze, rồi dbt run và dbt test; chạy lại không nhân đôi, demo backfill", 6]], "DSA": [["dsa-k1", "Khóa 1: từ Linked List và Tree đến hết", 0], ["dsa-nc", "NeetCode: Stack, Sliding Window", 0], ["dsa-re", "Chủ nhật: làm lại bài sai, đọc Tech Interview Handbook 15 phút", 0]], "IELTS": [["en-mock", "Thi thử Speaking lần 1 với người thật", 0], ["en-sp", "Speaking 30 phút, đủ 6 buổi", 0]], "KLTN": [["kltn", "Làm đủ lịch KLTN trong tuần", 0]]}},
 {"t": "Ví điện tử: chất lượng, dashboard, Spark, Kafka", "dsa": 6, "sql": 12, "g": {"Project ví điện tử": [["de-dq", "Gài lỗi lúc replay (dòng trùng, ô trống) và viết dbt test bắt lỗi", 3], ["bi-core", "Metabase: GMV, DAU", 3], ["bi-coh", "Metabase: cohort (theo tháng giao dịch đầu tiên nếu dataset không có ngày đăng ký), funnel rút gọn theo dữ liệu có", 3], ["de-spt", "Zoomcamp Spark: DataFrame cơ bản, đọc/ghi Parquet", 4, "Cắt nếu trễ"], ["de-spark", "1 job PySpark tổng hợp theo ngày, ghi Parquet", 4, "Cắt nếu trễ"], ["de-kft", "Zoomcamp Kafka: producer đọc các file landing theo ngày, consumer, topic", 4, "Cắt nếu trễ"], ["de-rp", "Redpanda 1 node nhận luồng giao dịch", 4, "Cắt nếu trễ"]], "DSA": [["dsa-nc", "NeetCode: Sliding Window, Binary Search", 0], ["dsa-talk", "Tập nói to cách giải", 0], ["dsa-re", "Chủ nhật: làm lại bài sai, đọc Tech Interview Handbook 15 phút", 0]], "IELTS": [["en-mock", "Thi thử lần 1 đủ 4 kỹ năng", 0], ["en-mock2", "Thi thử Speaking lần 2 với người thật", 0], ["en-dec", "Quyết định có đăng ký thi thật không", 0], ["en-sp", "Speaking 30 phút, đủ 6 buổi", 0]], "KLTN": [["kltn", "Làm đủ lịch KLTN trong tuần", 0]]}},
 {"t": "Luật gian lận, đóng project ví, mở project tín dụng", "dsa": 6, "sql": 4, "g": {"Project ví điện tử": [["de-fraud", "Luật gian lận trên Gold, đo precision/recall bằng nhãn có sẵn của dataset", 5], ["de-e2e", "Project chạy từ đầu tới cuối", 3], ["de-readme", "README, sơ đồ kiến trúc, dọn repo", 4]], "SQL": [["sql-eda", "Baraa 27:41–hết: EDA và Advanced Analytics", 3]], "Project tín dụng": [["cr-eda", "EDA bằng SQL và pandas", 5], ["cr-dpd", "Tính DPD, phân tích vintage và roll rate", 6], ["cr-pbi", "Power BI: Alex 8:54:00–11:06:30", 3]], "DSA": [["dsa-nc", "NeetCode: Binary Search, Linked List", 0], ["dsa-re", "Chủ nhật: làm lại bài sai, đọc Tech Interview Handbook 15 phút", 0]], "IELTS": [["en-hum", "Nói với người thật ít nhất 1 buổi", 0], ["en-sp", "Speaking 30 phút, đủ 6 buổi", 0]], "KLTN": [["kltn", "Làm đủ lịch KLTN trong tuần", 0]]}},
 {"t": "Scorecard, A/B test voucher, Excel", "dsa": 6, "sql": 0, "g": {"Project tín dụng": [["cr-score", "Scorecard WoE/IV và logistic regression", 8], ["cr-dash", "Dashboard tín dụng bằng Power BI", 4], ["cr-case", "Luyện case study về metric fintech", 3]], "A/B test": [["ab-uda", "Udacity A/B Testing: metric, cỡ mẫu, sanity check, phân tích", 5], ["ab-size", "Giả thuyết, metric và cỡ mẫu cho voucher cashback", 3], ["ab-res", "Kiểm định và kết luận kinh doanh", 4]], "Excel": [["xl", "Excel: Alex 4:30:00–7:18:00", 3.5]], "DSA": [["dsa-nc", "NeetCode: Trees (DFS, BFS)", 0], ["dsa-re", "Chủ nhật: làm lại bài sai, đọc Tech Interview Handbook 15 phút", 0]], "IELTS": [["en-full", "Làm một đề đầy đủ", 0], ["en-sp", "Speaking 30 phút, đủ 6 buổi", 0]], "KLTN": [["kltn", "Làm đủ lịch KLTN trong tuần", 0]]}},
 {"t": "CV, phỏng vấn thử, nộp hồ sơ", "dsa": 6, "sql": 0, "g": {"Sản phẩm": [["out-p2", "Hoàn thiện repo tín dụng và A/B test", 4]], "Hồ sơ": [["cv-alex", "Alex 18:59:00–20:19:43 và 23:24:00–hết: CV, phỏng vấn, LinkedIn", 2], ["cv", "CV 1 trang tiếng Anh, thân thiện ATS", 6], ["cv-li", "Cập nhật LinkedIn và GitHub", 3]], "Phỏng vấn thử": [["iv-sql", "SQL live, 20–30 phút mỗi bài", 2], ["iv-case", "Case study", 2], ["iv-proj", "Giải thích 2 project bằng tiếng Anh", 2], ["iv-star", "Câu hỏi hành vi theo STAR", 2]], "Nộp hồ sơ": [["ap-vng", "VNG và ZaloPay: DA/DE intern đang mở", 2], ["ap-oth", "MoMo và Zalo: các tin đang mở", 2]], "DSA": [["dsa-45", "Thi thử: 2 bài trong 45 phút", 0], ["dsa-re", "Làm lại các bài từng sai", 0]], "IELTS": [["en-mock", "Thi thử đạt từ 6.0", 0], ["en-sp", "Speaking 30 phút, đủ 6 buổi", 0]], "KLTN": [["kltn", "Làm đủ lịch KLTN trong tuần", 0]]}}
];
const DAY = 864e5, START = Date.UTC(2026, 10, 23), KEYS = PLAN.map((_, i) => "w" + (i + 1));
const tasksOf = i => Object.values(PLAN[i].g).flat();
const TOTAL = PLAN.reduce((s, _, i) => s + tasksOf(i).length, 0);
const DSA_T = PLAN.reduce((s, w) => s + w.dsa, 0), SQL_T = PLAN.reduce((s, w) => s + w.sql, 0);
const $ = id => document.getElementById(id);
function el(tag, props, ...kids) { const e = Object.assign(document.createElement(tag), props || {}); e.append(...kids); return e; }
const dm = ms => { const d = new Date(ms); return String(d.getUTCDate()).padStart(2, "0") + "/" + String(d.getUTCMonth() + 1).padStart(2, "0"); };
// The plan runs on Vietnam time wherever the page is opened.
function vn() { const d = new Date(Date.now() + 7 * 36e5); return { day: Math.floor((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - START) / DAY), min: d.getUTCHours() * 60 + d.getUTCMinutes(), hm: d.toISOString().slice(11, 16), date: dm(d.getTime()) }; }
// Items due by the end of yesterday, spread evenly over each week. Week 2 starts on 01/12, when the plan was rebalanced.
function expected(day, counts) { return counts.reduce((s, n, i) => { const from = i === 1 ? 8 : i * 7, span = (i + 1) * 7 - from; return s + Math.floor(n * Math.min(span, Math.max(0, day - from)) / span); }, 0); }

const server = {}, known = {}, patch = {}, inflight = {};
let db = null, ready = false, readOnly = false;
const merge = (a, b) => ({ done: { ...a?.done, ...b?.done }, counts: { ...a?.counts, ...b?.counts }, note: b?.note ?? a?.note ?? "" });
const st = k => merge(merge(server[k], inflight[k]), patch[k]);
const isDone = (i, id) => !!st(KEYS[i]).done[id];
const doneIn = i => tasksOf(i).filter(t => isDone(i, t[0])).length;
const count = (i, n) => Number(st(KEYS[i]).counts[n]) || 0;
const sum = (n, upto = 8) => KEYS.slice(0, upto).reduce((s, _, i) => s + count(i, n), 0);
function status(text, cls) { $("save").textContent = text; $("save").className = "small " + (cls || "muted"); }

function change(k, p) { if (!ready || readOnly) return; patch[k] = patch[k] ? { done: { ...patch[k].done, ...p.done }, counts: { ...patch[k].counts, ...p.counts }, ...("note" in p ? { note: p.note } : "note" in patch[k] ? { note: patch[k].note } : {}) } : { done: {}, counts: {}, ...p }; flush(k); }
async function flush(k) {
  if (inflight[k] || !patch[k]) return;
  inflight[k] = patch[k]; delete patch[k]; status("Đang lưu…");
  const ref = db.doc("progress/" + k), full = merge(server[k], inflight[k]);
  const send = () => known[k] ? ref.update(inflight[k]) : ref.set(full);
  try {
    try { await send(); } catch (e) { if (e?.code !== "unavailable") throw e; await new Promise(r => setTimeout(r, 600 + Math.random() * 600)); await send(); }
    server[k] = merge(server[k], inflight[k]); known[k] = true; status("Đã lưu lúc " + vn().hm, "good");
  } catch (e) { status("Chưa lưu được thay đổi vừa rồi. Hãy thử lại.", "crit"); }
  delete inflight[k]; render(); flush(k);
}

let cur = 0, drawnTop = "", drawnWeek = "";
const changed = (was, parts) => { const now = JSON.stringify(parts); return was === now ? null : now; };
function fromHash() { const m = /^#tuan-([1-8])$/.exec(location.hash); return m ? m[1] - 1 : Math.min(7, Math.max(0, Math.floor(vn().day / 7))); }
function renderTop() {
  const n = vn();
  $("clock").textContent = n.day < 0 ? "Còn " + -n.day + " ngày nữa bắt đầu" : n.day > 55 ? "Đã hết 8 tuần" : n.hm + " ngày " + n.date + ", tuần " + (Math.floor(n.day / 7) + 1) + "/8, ngày " + (n.day + 1) + "/56, còn " + (55 - n.day) + " ngày";
  const sig = changed(drawnTop, [n.day, cur, ready, KEYS.map(st)]); if (!sig) return; drawnTop = sig;
  $("strip").replaceChildren(...PLAN.map((w, i) => {
    const t = tasksOf(i).length, d = doneIn(i), days = el("span", { className: "days" }), fill = el("b");
    for (let x = 0; x < 7; x++) { const g = i * 7 + x; days.append(el("i", { className: g < n.day ? "past" : g === n.day ? "today" : "" })); }
    fill.style.width = (100 * d / t) + "%";
    const b = el("button", { className: "wk", id: "wk" + i, type: "button", onclick: () => { history.replaceState(null, "", "#tuan-" + (i + 1)); cur = i; render(); } },
      el("strong", { className: "small", textContent: "Tuần " + (i + 1) }), days, el("span", { className: "bar" }, fill),
      el("span", { className: "small muted num", textContent: d + "/" + t }));
    b.setAttribute("aria-pressed", String(i === cur)); return b;
  }));
  const all = PLAN.reduce((s, _, i) => s + doneIn(i), 0), exp = expected(n.day, PLAN.map((_, i) => tasksOf(i).length));
  const nowW = Math.min(7, Math.max(0, Math.floor(n.day / 7))), diff = all - exp;
  const k = (label, v, of, note, cls) => { const b = el("b"); b.style.width = Math.min(100, 100 * v / of) + "%"; return el("div", { className: "kpi" }, el("h3", { textContent: label }), el("div", { className: "num" }, String(v), el("small", { textContent: "/" + of })), el("div", { className: "bar" }, b), el("span", { className: "small " + (cls || "muted"), textContent: note })); };
  const dExp = expected(n.day, PLAN.map(w => w.dsa)), sExp = expected(n.day, PLAN.map(w => w.sql)), dd = sum("dsa"), ss = sum("sql");
  const pace = (v, e) => ready ? (v >= e ? ["Kịp nhịp (cần " + e + ")", "good"] : ["Chậm " + (e - v) + " (cần " + e + ")", "warn"]) : ["Cần " + e + " tính đến hôm qua"];
  $("kpis").replaceChildren(
    k("Toàn lộ trình", all, TOTAL, ...(ready ? (diff >= 0 ? [diff ? "Sớm " + diff + " mục" : "Đúng nhịp", "good"] : ["Chậm " + -diff + " mục (cần " + exp + ")", diff < -10 ? "crit" : "warn"]) : pace(0, exp))),
    k("Tuần " + (nowW + 1) + " (hiện tại)", doneIn(nowW), tasksOf(nowW).length, "Còn " + (tasksOf(nowW).length - doneIn(nowW)) + " mục"),
    k("Bài DSA", dd, DSA_T, ...pace(dd, dExp)), k("LeetCode SQL 50", ss, SQL_T, ...pace(ss, sExp)));
}
function renderWeek() {
  const i = cur, w = PLAN[i], k = KEYS[i], s = st(k), off = !ready || readOnly, keep = document.activeElement?.id, box = $("week");
  const sig = changed(drawnWeek, [i, off, s]); if (!sig) return; drawnWeek = sig;
  const head = el("div", { className: "weekhead" }, el("p", { className: "small muted num", textContent: "Tuần " + (i + 1) + ", " + dm(START + i * 7 * DAY) + " đến " + dm(START + (i * 7 + 6) * DAY) }), el("h2", { textContent: w.t }));
  const cs = el("div", { className: "counters" });
  for (const [n, label] of [["dsa", "Bài DSA"], ["sql", "Bài SQL 50"]]) {
    if (!w[n]) continue; const v = count(i, n);
    const btn = (t, d, a) => { const b = el("button", { type: "button", id: k + n + a, textContent: t, disabled: off || (d < 0 && v === 0), onclick: () => { change(k, { counts: { [n]: Math.max(0, count(i, n) + d) } }); render(); } }); b.setAttribute("aria-label", (d > 0 ? "Thêm 1 " : "Bớt 1 ") + label); return b; };
    cs.append(el("div", { className: "counter" }, el("span", { textContent: label }), btn("−", -1, "m"), el("output", { className: "num", textContent: v + "/" + w[n] }), btn("+", 1, "p")));
  }
  const sqlBox = SQL50[k] ? problems(SQL50[k], "Bài SQL 50 tuần này", count(i, "sql") < w.sql) : null;
  const groups = Object.entries(w.g).map(([g, list]) => el("div", { className: "group" }, el("h3", { textContent: g + "  " + list.filter(t => s.done[t[0]]).length + "/" + list.length }), ...list.map(([id, text, h, tag]) => {
    const at = s.done[id], c = el("input", { type: "checkbox", id: k + "-" + id, checked: !!at, disabled: off, onchange: e => { change(k, { done: { [id]: e.target.checked ? new Date().toISOString() : null } }); render(); } });
    const txt = el("span", {}, el("span", { className: "txt", textContent: text }));
    if (h) txt.append(el("span", { className: "small muted num", textContent: "  ~" + String(h).replace(".", ",") + "h" }));
    if (tag) txt.append(el("span", { className: "tag", textContent: tag }));
    if (at) { const d = new Date(Date.parse(at) + 7 * 36e5); if (!isNaN(d)) txt.append(el("span", { className: "when num", textContent: "Xong " + dm(d.getTime()) })); }
    const row = el("label", { className: "task" + (at ? " done" : "") }, c, txt), extra = mats(k, id, !!at);
    return extra ? el("div", { className: "item" }, row, extra) : row;
  })));
  const old = $("note-" + k), typing = old && old === document.activeElement;
  let ta = old;
  if (!typing) { ta = el("textarea", { id: "note-" + k, placeholder: "Vướng ở đâu, cần đổi gì?", maxLength: 2000 }); ta.value = s.note; let tm; const save = () => { clearTimeout(tm); if (ta.value !== st(k).note) change(k, { note: ta.value }); }; ta.oninput = () => { clearTimeout(tm); tm = setTimeout(save, 900); }; ta.onblur = save; }
  ta.disabled = off;
  if (typing) { // keep the live textarea (and its caret) in place while refreshing everything above it
    const nb = ta.closest(".group"); [...box.children].forEach(c => c !== nb && c.remove()); nb.before(head, ...(cs.children.length ? [cs] : []), ...(sqlBox ? [sqlBox] : []), ...groups);
  } else {
    box.replaceChildren(head, ...(cs.children.length ? [cs] : []), ...(sqlBox ? [sqlBox] : []), ...groups, el("div", { className: "group" }, el("label", { htmlFor: "note-" + k, className: "small muted", textContent: "Ghi chú tuần cho Claude đọc" }), ta));
    if (keep && box.querySelector("#" + CSS.escape(keep))) $(keep).focus({ preventScroll: true });
  }
}
// Materials under each task: videos open in YT Việt Dub on this computer (?url=…&t=…), LeetCode problems carry difficulty and type.
const DUB = "http://127.0.0.1:8765/";
const ytUrl = m => "https://www.youtube.com/watch?v=" + m.v + (m.s ? "&t=" + m.s + "s" : "");
function videoRow(m) {
  const yt = ytUrl(m), dub = DUB + "?url=" + encodeURIComponent(yt) + (m.s ? "&t=" + m.s : "");
  return el("li", { className: "mat" }, el("span", { className: "kind", textContent: "Video" }),
    el("span", { className: "what" }, el("span", { textContent: m.l }), el("span", { className: "small muted num", textContent: m.src + ", " + m.from + " đến " + m.to })),
    el("span", { className: "acts" }, el("a", { className: "btn", href: dub, target: "_blank", rel: "noopener", textContent: "Xem trong YT Việt Dub" }),
      el("a", { className: "small", href: yt, target: "_blank", rel: "noopener", textContent: "Mở trên YouTube" }),
      el("span", { className: "small muted", textContent: "Mở thẳng video, tua sẵn tới " + m.from + ". App phải đang chạy trên máy này." })));
}
function linkRow(m) {
  return el("li", { className: "mat" }, el("span", { className: "kind", textContent: "Đọc" }),
    el("span", { className: "what" }, el("a", { href: m.u, target: "_blank", rel: "noopener", textContent: m.l }), el("span", { className: "small muted", textContent: new URL(m.u).hostname.replace(/^www\./, "") })));
}
const noteRow = m => el("li", { className: "mat" }, el("span", { className: "kind", textContent: m.k || "Ghi chú" }), el("span", { className: "what small", textContent: m.note }));
const gapRow = m => el("li", { className: "mat gap" }, el("span", { className: "kind", textContent: "Thiếu" }), el("span", { className: "what small", textContent: m.gap }));
function problems(list, title, openNow) {
  const ol = el("ol", { className: "probs" }, ...list.map(p => {
    const tags = p.tags.filter(t => t !== p.k && t !== "Database").slice(0, 3);
    return el("li", {}, el("a", { href: "https://leetcode.com/problems/" + p.slug + "/", target: "_blank", rel: "noopener", className: "num", textContent: p.id + ". " + p.t }),
      el("span", { className: "diff " + p.d.toLowerCase(), textContent: p.d }), el("span", { className: "cat", textContent: p.k }),
      ...tags.map(t => el("span", { className: "chip", textContent: t })));
  }));
  const easy = list.filter(p => p.d === "Easy").length;
  return el("details", { className: "mats", open: openNow }, el("summary", { textContent: title + ": " + list.length + " bài, " + easy + " Easy, " + (list.length - easy) + " Medium/Hard" }), ol);
}
function mats(k, id, done) {
  const list = MAT[k]?.[id] || [], probs = LC[k]?.[id];
  if (!list.length && !probs) return null;
  const box = el("div", { className: "matbox" });
  if (list.length) box.append(el("details", { className: "mats", open: !done }, el("summary", { textContent: "Xem gì, ở đâu (" + list.length + ")" }),
    el("ul", { className: "matlist" }, ...list.map(m => m.v ? videoRow(m) : m.u ? linkRow(m) : m.note ? noteRow(m) : gapRow(m)))));
  if (probs) box.append(problems(probs, "Bài LeetCode", !done));
  return box;
}
function renderSide() {
  const n = vn(), wd = ((n.day % 7) + 7) % 7, names = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"];
  $("dayTitle").textContent = "Hôm nay, " + names[wd];
  const rows = wd === 6 ? [["DSA", "Làm lại bài sai, khoảng 1 giờ"], ["Đọc", "Tech Interview Handbook, 15 phút"], ["Tổng kết", "Tick mục đã xong, ghi chú tuần"], ["IELTS", "Đề đầy đủ nếu tuần này có"]]
    : [[510, 540, "DSA"], [540, 690, "Lý thuyết kỹ thuật"], [690, 720, "Luyện SQL, 3–5 bài"], [810, 990, wd === 5 ? "KLTN" : "Project, thực hành"], [1170, 1260, "IELTS, Speaking 30 phút"], [1260, 1320, "KLTN"]];
  const hm = m => Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
  $("sched").replaceChildren(...rows.map(r => r.length === 2 ? el("div", { className: "row" }, el("strong", { textContent: r[0] }), el("span", { textContent: r[1] }))
    : el("div", { className: "row" + (n.min >= r[0] && n.min < r[1] ? " now" : "") }, el("span", { className: "num small", textContent: hm(r[0]) + "–" + hm(r[1]) }), el("span", { textContent: r[2] }))));
  const M = [[2, "Xong CS50P, chọn dataset, script tách dữ liệu trên GitHub", () => isDone(1, "py-cs50p") && isDone(1, "ds-pick") && isDone(1, "ds-split") && isDone(1, "pr")], [3, "Xong SQL nâng cao", () => isDone(2, "sql-win") && isDone(2, "sql-cte") && isDone(2, "sql-perf")],
    [4, "dbt và Airflow chạy được", () => isDone(3, "de-dbt") && isDone(3, "de-dag")], [6, "Project ví điện tử chạy đủ, có dashboard, README", () => isDone(5, "de-e2e") && isDone(5, "de-readme") && isDone(4, "bi-core") && isDone(4, "bi-coh")], [6, "Xong LeetCode SQL 50", () => sum("sql") >= 50],
    [7, "Project tín dụng có scorecard và dashboard", () => isDone(6, "cr-score") && isDone(6, "cr-dash")], [8, "40 bài DSA, 2 bài trong 45 phút", () => sum("dsa") >= 40 && isDone(7, "dsa-45")], [8, "IELTS thi thử từ 6.0", () => isDone(7, "en-mock")]];
  $("miles").replaceChildren(...M.map(([w, t, f]) => { const ok = f(), late = !ok && n.day >= w * 7; return el("div", { className: "ms" }, el("span", { textContent: t }), el("b", { className: !ready ? "muted" : ok ? "good" : late ? "crit" : "muted", textContent: !ready ? "–" : ok ? "Đạt" : late ? "Trễ" : "Chưa tới hạn" }), el("span", { className: "small muted num", textContent: "Hết tuần " + w + ", " + dm(START + (w * 7 - 1) * DAY) })); }));
}
function render() { renderTop(); renderWeek(); renderSide(); }
cur = fromHash(); render();
addEventListener("hashchange", () => { cur = fromHash(); render(); });
setInterval(() => { renderTop(); renderSide(); }, 60000);

(async () => {
  const use = n => window.claude?.use ? window.claude.use(n) : Promise.resolve(null);
  const [d, u] = await Promise.all([use("db"), use("user")]);
  if (!d) { status("Đang ở chế độ xem.", "warn"); return; }
  db = d; const can = u ? await u.canEdit().catch(() => null) : null; readOnly = can === false;
  const slow = setTimeout(() => status("Chưa kết nối được dữ liệu đã lưu, đang thử lại.", "warn"), 10000);
  db.collection("progress").onSnapshot(q => {
    q.docs.forEach(x => { if (KEYS.includes(x.id)) { server[x.id] = merge(null, x.data()); if (!q.metadata.fromCache) known[x.id] = true; } });
    if (!q.metadata.fromCache && !ready) { ready = true; clearTimeout(slow); status(readOnly ? "Bạn đang xem, chỉ chủ trang tick được." : "Sẵn sàng. Tick là tự lưu."); }
    render();
  }, () => { clearTimeout(slow); ready = false; status("Chưa đọc được dữ liệu đã lưu. Xem mục Quyền tick ở cuối trang.", "crit"); render(); });
})();
