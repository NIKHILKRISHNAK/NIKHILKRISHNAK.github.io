
const P = [
    { t: "Manter ERP Website", d: "Feb 2025", c: "#6A4DFF", m: "erp", g: "Responsive website", s: "An enterprise resource planning solution for B2B and B2C businesses.", b: ["Designed and developed a responsive website showcasing Manter ERP, an enterprise resource planning solution for B2B and B2C businesses.", "Presented key features, functionalities and business capabilities through a modern, user-friendly interface to help potential customers understand the platform’s value and benefits."] },
    { t: "Campkart Website", d: "Nov 2024", c: "#FF5D47", m: "camp", g: "Static website", s: "A clean landing site for the Campkart mobile application.", b: ["Designed and developed a responsive static website for the Campkart mobile application, showcasing its features, services and key functionalities.", "Focused on a clean, modern interface with intuitive navigation and engaging content to improve the app’s online presence and user experience."] },
    { t: "Hostel Management System", d: "Dec 2023", c: "#0FA56F", m: "host", g: "Academic project", s: "One platform for students and hostel staff.", b: ["Built a web application that lets students manage their own bills and accommodation details, and lets hostel staff manage all student records and monthly fee payments.", "Provided access for two user categories, students and staff, within a single platform."] }];
const tb = '<div class="tb"><u></u><u></u><u></u></div>';
const M = {
    erp: '<div class="win">' + tb + '<div class="bd"><div class="sb"></div><div class="ct"><div class="r3"><s></s><s></s><s></s></div><div class="ch"><u style="height:40%"></u><u style="height:65%"></u><u style="height:50%"></u><u style="height:85%"></u><u style="height:60%"></u><u style="height:75%"></u></div></div></div></div>',
    camp: '<div class="ph2"><s></s><s></s><s></s><s></s></div><div class="ph2"><s></s><s></s><s></s><s></s></div>',
    host: '<div class="win">' + tb + '<div class="bd o"><div><i class="ln a"></i><i class="ln"></i><i class="ln"></i><i class="ln"></i></div><div><i class="ln a"></i><i class="ln"></i><i class="ln"></i><i class="ln"></i></div></div></div>'
};
const grid = document.getElementById('grid'), dlg = document.getElementById('dlg'), dm = document.getElementById('dm');
P.forEach((p, i) => {
    const b = document.createElement('button'); b.className = 'card'; b.style.setProperty('--c', p.c); b.dataset.cur = 'Open';
    b.innerHTML = `<div class="mock">${M[p.m]}</div><h3>${p.t}</h3><p>${p.s}</p><span class="pill">${p.g} · ${p.d}</span>`;
    b.onclick = () => { const q = P[i]; dm.innerHTML = `<div class="mock" style="--c:${q.c}">${M[q.m]}</div><div class="dc"><h3>${q.t}</h3><div class="m">${q.d} · ${q.i || (i < 2 ? 'Foxiom Leads Pvt. Ltd, Kakkancheri' : 'Calicut')}</div><ul>${q.b.map(x => `<li>${x}</li>`).join('')}</ul><span class="pill" style="margin:0">${q.g}</span></div>`; dlg.showModal() };
    grid.appendChild(b)
});
dlg.querySelector('.x').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close() });
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
if (fine) {
    grid.querySelectorAll('.card').forEach(c => { c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg'); c.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 8 + 'deg') }); c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') }) });
    const ph = document.getElementById('ph'); ph.addEventListener('pointermove', e => { const r = ph.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; ph.querySelectorAll('.cur').forEach(c => { const d = +c.dataset.d; c.style.transform = `translate(${x * d * 2}px,${y * d * 2}px)` }) });
    const cr = document.getElementById('cr'), sp = cr.firstChild; let X = 0, Y = 0, cx = 0, cy = 0;
    addEventListener('pointermove', e => { X = e.clientX; Y = e.clientY; cr.classList.add('v'); const t = e.target.closest && e.target.closest('[data-cur]'); if (t) { sp.textContent = t.dataset.cur; cr.classList.add('l') } else cr.classList.remove('l') });
    (function f() { cx += (X - cx) * .22; cy += (Y - cy) * .22; cr.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(f) })()
}
// skills
const play = document.getElementById('play'), cols = ['#C9BDFF', '#FFB8AD', '#FFE08A', '#9BE7C4', '#B5D4FF', '#FFC2E2', '#D6F08A'];
["HTML", "React.js", "Figma", "WordPress", "Wireframing", "Prototyping", "Team Collaboration"].forEach((s, i) => {
    const c = document.createElement('div'); c.className = 'chip'; c.textContent = s; c.style.setProperty('--c', cols[i]); c.style.transform = `rotate(${(i % 3 - 1) * 3}deg)`;
    let sx, sy, ox = 0, oy = 0;
    c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); sx = e.clientX - ox; sy = e.clientY - oy; c.classList.add('d') });
    c.addEventListener('pointermove', e => { if (!c.classList.contains('d')) return; ox = e.clientX - sx; oy = e.clientY - sy; c.style.transform = `translate(${ox}px,${oy}px) rotate(0deg)` });
    c.addEventListener('pointerup', () => c.classList.remove('d')); play.appendChild(c)
});
// counters
const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target); const n = e.target, to = +n.dataset.to, s = n.dataset.s || '', t0 = performance.now();
    (function k(t) { const p = Math.min((t - t0) / 1400, 1); n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (p === 1 ? s : ''); if (p < 1) requestAnimationFrame(k) })(t0)
}), { threshold: .6 });
document.querySelectorAll('.n').forEach(n => io.observe(n));
// scroll: progress bar + timeline
const pg = document.getElementById('prog'), tl = document.getElementById('tl'), its = [...tl.querySelectorAll('.it')];
function sc() {
    const h = document.documentElement; pg.style.transform = `scaleX(${scrollY / (h.scrollHeight - innerHeight || 1)})`;
    const r = tl.getBoundingClientRect(), p = Math.max(0, Math.min(r.height - 12, innerHeight * .6 - r.top)); tl.style.setProperty('--p', p + 'px');
    its.forEach(i => i.classList.toggle('on', i.getBoundingClientRect().top < innerHeight * .6))
}
addEventListener('scroll', sc, { passive: true }); addEventListener('resize', sc); sc();
// theme + copy
const R = document.documentElement, th = document.getElementById('th');
th.onclick = () => { const d = R.dataset.theme ? R.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; R.dataset.theme = d ? 'light' : 'dark' };
const ts = document.getElementById('toast'); function toast(m) { ts.textContent = m; ts.classList.add('s'); setTimeout(() => ts.classList.remove('s'), 1800) }
document.getElementById('cp').onclick = async () => { try { await navigator.clipboard.writeText('nikhilkrishnak8@gmail.com'); toast('Email copied') } catch (e) { toast('Copy failed. Select the email above instead.') } };
