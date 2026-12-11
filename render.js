// Builds the page sections from js/data.js
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const pad = n => String(n).padStart(2,'0');

$('svcGrid').innerHTML = SERVICES.map(s => `
 <div class="svc"><span class="label">${s.n} / ${s.tag}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><div class="price">${esc(s.price)}</div></div>`).join('');

$('hwGrid').innerHTML = HARDWARE.map((h,i) => `
 <div class="hw"><span class="label">MODULE / ${pad(i+1)}</span><h3>${esc(h.t)}</h3><p>${esc(h.d)}</p></div>`).join('');

function previewHTML(p, num, kind) {
  const overlay = p.overlay || (kind === 'portfolio' ? 'LIVE PORTFOLIO PREVIEW' : 'LIVE SITE PREVIEW');
  let body;
  if (p.kind === 'roadpulse') {
    body = `<div class="roadpulse-fallback"><div class="rf-top"><span>ROADPULSE / CIVIC OPERATIONS</span><span>LIVE PRODUCT VIEW</span></div><div><h4>FIX THE<br>ROAD.<br>FIX THE<br>SYSTEM.</h4><p>Issue-focused civic operations interface for reporting, tracking and managing public problems through a centralized workflow.</p></div><div class="rf-grid"><div class="rf-box"><span>OPEN ISSUES</span><b>TRACK</b></div><div class="rf-box"><span>STATUS</span><b>TRIAGE</b></div><div class="rf-box"><span>ACTION</span><b>RESOLVE</b></div></div></div>`;
  } else if (p.kind === 'mausam') {
    body = `<div class="mausam-scroll-display"><div class="mausam-scroll-hint">SCROLL ↕ 08 SCREENS</div>${MAUSAM_SCREENS.map((s,i)=>`<img src="${MAUSAM_BASE}mausam${i+1}.png" alt="MAUSAM screen ${pad(i+1)} — ${s}" loading="lazy">`).join('')}</div>`;
  } else {
    body = `<iframe src="${esc(p.url)}" title="Live preview of ${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  }
  return `<div class="${kind === 'portfolio' ? 'portfolio-preview' : 'project-preview'}">
   <div class="preview-chrome"><span></span><span></span><span></span><b>${pad(num)}</b><span class="preview-url">${esc(p.host)}</span></div>
   <div class="site-display">${body}</div>
   <div class="preview-overlay">${overlay}<b>${esc(p.name)}</b></div>
   <div class="preview-corner">↗</div></div>`;
}

function cardHTML(p, i, kind) {
  const isLink = kind === 'portfolio' || p.cta || p.name === 'RUNWAY' || p.name === 'FRESHY';
  const label = p.cta || (kind === 'portfolio' ? 'OPEN PORTFOLIO' : 'OPEN LIVE SITE');
  const action = isLink
    ? `<a class="open" href="${esc(p.url)}" target="_blank" rel="noopener">${label} <span>↗</span></a>`
    : `<button class="open" type="button" data-url="${esc(p.url)}">${label} <span>↗</span></button>`;
  const title = esc(p.name) + (p.suffix ? ` <span class="title-bracket">${esc(p.suffix)}</span>` : kind === 'portfolio' ? ' <span class="title-bracket">[PORTFOLIO]</span>' : '');
  return `<article class="${kind === 'portfolio' ? 'portfolio-card' : 'project'}" data-index="${i}">
   ${previewHTML(p, i+1, kind)}
   <div class="${kind === 'portfolio' ? 'portfolio-info' : 'project-info'}">
    <div class="project-top"><span>${pad(i+1)} / ${kind === 'portfolio' ? 'PORTFOLIO' : 'LIVE BUILD'}</span><span>${esc(p.tag)}</span></div>
    <h3>${title}</h3>
    <p>${esc(p.desc)}${p.sih ? ` <b>${esc(p.sih)}</b>` : ''}</p>
    <div class="metric">${esc(p.metric)}</div>
    <p class="project-purpose">WHAT IT SHOWS / ${esc(p.shows)}</p>
    ${action}
   </div></article>`;
}

$('projectList').innerHTML = PROJECTS.map((p,i) => cardHTML(p,i,'project')).join('');
$('portfolioList').innerHTML = PORTFOLIOS.map((p,i) => cardHTML(p,i,'portfolio')).join('');

$('teamGrid').innerHTML = TEAM.map((m,i) => `
 <a class="team-card" href="${esc(m.li)}" target="_blank" rel="noopener">
  <div class="team-photo"><img src="${esc(m.img)}" alt="${esc(m.name)} — LinkedIn profile photo" loading="lazy"></div>
  <div class="team-index">TEAM / ${pad(i+1)}</div><h3>${esc(m.name)}</h3><div class="team-role">${esc(m.role)}</div><span class="linkedin">LINKEDIN ↗</span>
 </a>`).join('');
