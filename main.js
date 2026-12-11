// Behaviour: preview scaling, project modal, registration form
document.getElementById('brandHome').addEventListener('click', e => {
  e.preventDefault(); history.replaceState(null,'',location.pathname+location.search); window.scrollTo({top:0,behavior:'smooth'});
});

// Scale each embedded site to its preview box
function fitSitePreviews() {
  document.querySelectorAll('.site-display').forEach(box => {
    const frame = box.querySelector('iframe'); if (!frame) return;
    const scale = box.clientWidth / 1280;
    box.style.setProperty('--preview-scale', String(scale));
    frame.style.height = (box.clientHeight / scale) + 'px';
  });
}
fitSitePreviews();
window.addEventListener('resize', fitSitePreviews, {passive:true});
window.addEventListener('load', fitSitePreviews);

// Project detail modal
const modal = document.getElementById('modal');
const closeModal = () => { modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); };
document.querySelectorAll('.project').forEach(card => card.addEventListener('click', e => {
  if (e.target.closest('.open')) return;
  const p = PROJECTS[Number(card.dataset.index)]; if (!p) return;
  document.getElementById('modalTitle').textContent = p.name;
  document.getElementById('modalText').textContent = `${p.desc} ${p.sih || ''} ${p.metric}`.replace(/\s+/g,' ').trim();
  document.getElementById('modalOpen').href = p.url;
  modal.classList.add('show'); modal.setAttribute('aria-hidden','false');
}));
document.querySelectorAll('button.open').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); window.open(b.dataset.url,'_blank','noopener'); }));
document.getElementById('close').onclick = closeModal;
document.getElementById('modalBack').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Registration form
const CONTACT_EMAIL = 'sanghamitra.ventures@gmail.com';
const FORM_ENDPOINT = ''; // Optional: a trusted serverless/form endpoint for automatic delivery
const form = document.getElementById('projectForm'), statusEl = document.getElementById('formStatus');

function makeEmail(d) {
  const subject = `WHY Z? Request — ${d.project}`;
  const body = ['NEW WHY Z? REQUEST','',
    `Name: ${d.name}`,`Company: ${d.organization}`,`Email: ${d.email}`,`Phone / WhatsApp: ${d.phone||'Not provided'}`,
    `Project: ${d.project}`,`Need: ${d.type}`,'','BRIEF',d.brief,'',
    `Tech / Skills: ${d.skills||'Not provided'}`,`Timeline: ${d.timeline||'Not provided'}`,
    `Budget: ${d.budget||'Not provided'}`,`Link: ${d.link||'Not provided'}`,'','Notes',d.notes||'None'].join('\n');
  return {subject, body};
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const {subject, body} = makeEmail(data);
  if (FORM_ENDPOINT) {
    statusEl.textContent = 'SENDING…';
    try {
      const res = await fetch(FORM_ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json',Accept:'application/json'}, body:JSON.stringify({...data, subject, body, source:'WHY Z? website'})});
      if (!res.ok) throw new Error('send failed');
      statusEl.textContent = 'SENT — we will get back to you.'; form.reset(); return;
    } catch (err) { statusEl.textContent = 'Automatic delivery failed. Opening an email draft instead.'; }
  }
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  statusEl.textContent = 'EMAIL DRAFT READY — press Send in your mail app.';
});
