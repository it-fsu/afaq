const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const flash = (el, t) => { el.textContent = t; setTimeout(() => (el.textContent = ""), 3500); };

// ===== التنقل والثيم =====
const sections = [["02","عن آفاق"],["03","البرنامج"],["04","المشاريع"],["05","صناعة المستقبل"],["06","الثقة"],["07","الحياة الجامعية"],["08","اسأل خريجاً"],["09","الطموحات"],["10","Student Plus"],["11","المعرض"],["12","التكريم"]];
$("nav").innerHTML = `
  <a href="#s01" class="nav-link" data-id="s01">الصفحة الرئيسية</a>
  <div class="dd">
    <button type="button" class="nav-link dd-btn" id="ddBtn" aria-expanded="false" aria-haspopup="true">أقسام آفاق <span class="arrow">▾</span></button>
    <div class="dd-menu" id="ddMenu">${sections.map(([n, t]) => `<a href="#s${n}" data-id="s${n}">${t}</a>`).join("")}</div>
  </div>`;
const ddBtn = $("ddBtn"), ddMenu = $("ddMenu");
const setDD = (open) => { ddMenu.classList.toggle("open", open); ddBtn.setAttribute("aria-expanded", open); };
ddBtn.onclick = (e) => { e.stopPropagation(); setDD(!ddMenu.classList.contains("open")); };
ddMenu.onclick = () => setDD(false);
document.addEventListener("click", () => setDD(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setDD(false); });

// عرض قسم واحد فقط في كل مرة، والباقي يظهر عند اختياره من القائمة
const navItems = [...document.querySelectorAll("#nav a[data-id]")];
const secs = [...document.querySelectorAll(".sec")];
function route() {
  const id = (location.hash || "#s01").slice(1);
  const target = secs.find((s) => s.id === id) || secs[0];
  secs.forEach((s) => s.classList.toggle("active", s === target));
  navItems.forEach((a) => a.classList.toggle("on", a.dataset.id === target.id));
  ddBtn.classList.toggle("on", target.id !== "s01");
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();

document.documentElement.dataset.theme = load("afaq_theme", "dark");
$("themeBtn").onclick = () => {
  const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = t; save("afaq_theme", t);
};

// ===== البرنامج (عدّل الفقرات حسب العرض التقديمي) =====
const program = ["الافتتاح والكلمات الترحيبية","صناعة المستقبل: من طالب إلى صانع أثر","معرض مشاريع الطلبة","تحدي الثقة: واجه خوفك","كيف تكون طالباً جامعياً ناجحاً؟","فن النسيان الرقمي وإدارة الانتباه","اسأل خريجاً","جدار الطموحات","Student Plus: الاستطلاع الحي","الشكر والتكريم"];
$("program").innerHTML = program.map((p, i) => `<div class="card"><h3>${String(i + 1).padStart(2, "0")}</h3><p>${esc(p)}</p></div>`).join("");

// ===== المشاريع (بيانات تجريبية، استبدلها ببيانات مشاريعكم) =====
const projects = [
  { name: "مشروع تجريبي 1", team: "اسم الفريق", dept: "هندسة البرمجيات", summary: "وصف المشروع", problem: "المشكلة التي يعالجها", ideaGoals: "فكرة المشروع وأهدافه", tech: "HTML, CSS, JavaScript", demo: "حالة التجربة والواجهات" },
  { name: "مشروع تجريبي 2", team: "اسم الفريق", dept: "الذكاء الاصطناعي", summary: "وصف المشروع", problem: "المشكلة التي يعالجها", ideaGoals: "فكرة المشروع وأهدافه", tech: "Python", demo: "حالة التجربة والواجهات" },
  { name: "مشروع تجريبي 3", team: "اسم الفريق", dept: "الأمن السيبراني", summary: "وصف المشروع", problem: "المشكلة التي يعالجها", ideaGoals: "فكرة المشروع وأهدافه", tech: "Linux, Networking", demo: "حالة التجربة والواجهات" }
];
const depts = ["الكل", "هندسة البرمجيات", "الذكاء الاصطناعي", "علوم الحاسوب", "شبكات واتصالات", "الأمن السيبراني"];
let dept = "الكل";
function renderProjects() {
  $("filters").innerHTML = depts.map((d) => `<button type="button" class="chip ${d === dept ? "on" : ""}" data-d="${d}">${d}</button>`).join("");
  const list = projects.filter((p) => dept === "الكل" || p.dept === dept);
  $("projects").innerHTML = list.length
    ? list.map((p) => `<div class="card click" data-i="${projects.indexOf(p)}"><span class="pill">${esc(p.dept)}</span><h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p></div>`).join("")
    : `<p class="lead">لا توجد مشاريع في هذا التخصص بعد.</p>`;
}
$("filters").onclick = (e) => { if (e.target.dataset.d) { dept = e.target.dataset.d; renderProjects(); } };
$("projects").onclick = (e) => { const c = e.target.closest("[data-i]"); if (c) openModal(projects[c.dataset.i]); };
const modal = $("modal");
function openModal(p) {
  $("modalDept").textContent = p.dept; $("modalTitle").textContent = p.name;
  const rows = [["الطالب / الفريق", p.team], ["وصف المشروع", p.summary], ["المشكلة التي يعالجها", p.problem], ["فكرة المشروع وأهدافه", p.ideaGoals], ["التقنيات المستخدمة", p.tech], ["حالة التجربة والواجهات", p.demo]];
  $("modalBody").innerHTML = rows.map(([l, v]) => `<div class="detail-block"><div class="detail-label">${l}</div><div>${esc(v)}</div></div>`).join("");
  modal.classList.add("open");
}
const closeModal = () => modal.classList.remove("open");
$("closeModalBtn").onclick = closeModal;
modal.onclick = (e) => { if (e.target === modal) closeModal(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
renderProjects();

// ===== نماذج مبسّطة تُحفظ في المتصفح =====
function listForm(formId, key, fields, onSave) {
  const items = load(key, []);
  $(formId).onsubmit = (e) => {
    e.preventDefault();
    const vals = fields.map((f) => $(f).value.trim());
    items.unshift({ name: vals[0] || "مجهول", text: vals[1], t: Date.now() });
    save(key, items); $(formId).reset(); onSave(items);
  };
  onSave(items);
}
const renderItems = (el) => (items) => ($(el).innerHTML = items.map((i) => `<div class="item"><b>${esc(i.name)}:</b> ${esc(i.text)}</div>`).join(""));
const amb = load("afaq_amb", []);
const renderAmb = () => ($("ambList").innerHTML = amb.map((i) => `<div class="amb"><b>${esc(i.name)}</b>
  <p><span>حلمي:</span> ${esc(i.dream || i.text)}</p>${i.msg ? `<p><span>رسالتي للطلبة:</span> ${esc(i.msg)}</p>` : ""}</div>`).join(""));
$("ambForm").onsubmit = (e) => {
  e.preventDefault();
  amb.unshift({ name: $("ambName").value.trim() || "مجهول", dream: $("ambDream").value.trim(), msg: $("ambMsg").value.trim(), t: Date.now() });
  save("afaq_amb", amb); $("ambForm").reset(); renderAmb();
};
renderAmb();
listForm("sugForm", "afaq_sug", ["sugName", "sugText"], renderItems("sugList"));
listForm("askForm", "afaq_ask", ["askName", "askText"], () => flash($("askMsg"), "تم إرسال سؤالك بنجاح."));
$("askMsg").textContent = "";

// ===== الاستطلاع الحي =====
const pollOpts = ["ورش عمل تقنية ومشاريع تطبيقية", "مساحة أوسع لعرض مشاريع الطلبة", "جلسات توجيه وتواصل مع الخريجين"];
let votes = load("afaq_votes", pollOpts.map(() => 0));
let voted = load("afaq_voted", false);
function renderPoll() {
  const total = votes.reduce((a, b) => a + b, 0);
  $("poll").innerHTML = pollOpts.map((o, i) => {
    const pc = total ? Math.round((votes[i] / total) * 100) : 0;
    return `<div class="opt" data-i="${i}"><span><b>${o}</b><b>${votes[i]} (${pc}%)</b></span><div class="bar2"><i style="width:${pc}%"></i></div></div>`;
  }).join("");
}
$("poll").onclick = (e) => {
  const o = e.target.closest(".opt"); if (!o) return;
  if (voted) return flash($("pollMsg"), "سجّلنا صوتك مسبقاً، شكراً لمشاركتك.");
  votes[o.dataset.i]++; voted = true; save("afaq_votes", votes); save("afaq_voted", true);
  renderPoll(); flash($("pollMsg"), "تم تسجيل صوتك.");
};
renderPoll();

// ===== حركات ثلاثية الأبعاد =====
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) {
  const T = ".card,.logo-card,.stat,.quote";
  const reset = (el) => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const el = e.target.closest(T); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 12 + "deg");
    el.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 12 + "deg");
  });
  document.addEventListener("pointerout", (e) => {
    const el = e.target.closest(T);
    if (el && !el.contains(e.relatedTarget)) reset(el);
  });
  const rv = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in"); rv.unobserve(e.target);
    setTimeout(() => e.target.classList.remove("rv", "in"), 1000);
  }), { threshold: 0.12 });
  document.querySelectorAll(".sec:not(.hero) :is(.card,.h,.lead)").forEach((el, i) => {
    el.classList.add("rv"); el.style.transitionDelay = (i % 3) * 90 + "ms"; rv.observe(el);
  });
} else document.documentElement.classList.add("calm");

// عدّاد الأرقام داخل صندوق الشعار
document.querySelectorAll("[data-n]").forEach((el) => {
  const n = +el.dataset.n;
  if (calm) return (el.textContent = n);
  let i = 0;
  const t = setInterval(() => { el.textContent = ++i; if (i >= n) clearInterval(t); }, 80);
});

// خلفية 3D تتفاعل مع حركة الماوس
if (!calm) {
  const bg = document.querySelector(".bg3d");
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    bg.style.setProperty("--mx", e.clientX / innerWidth - 0.5);
    bg.style.setProperty("--my", e.clientY / innerHeight - 0.5);
  });
}