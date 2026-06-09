
// === CURSOR ===
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX - 9 + 'px';
  cursor.style.top = e.clientY - 9 + 'px';
  setTimeout(() => {
    trail.style.left = e.clientX - 18 + 'px';
    trail.style.top = e.clientY - 18 + 'px';
  }, 80);
});
document.querySelectorAll('a, button, .goal-card, .skill-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.transform = 'scale(1.8)'; cursor.style.background = '#ff6584'; });
  el.addEventListener('mouseleave', () => { cursor.style.transform = 'scale(1)'; cursor.style.background = '#6c63ff'; });
});

// === SCROLL REVEAL ===
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 60);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(r => observer.observe(r));

// === SKILL BARS ===
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.3 });
document.getElementById('skills') && barObserver.observe(document.getElementById('skills'));

// === DATABASE (localStorage) ===
function saveMessage() {
  const name = document.getElementById('msgName').value.trim();
  const text = document.getElementById('msgText').value.trim();
  const subject = document.getElementById('msgSubject').value;
  if (!name || !text) { alert('لطفاً اسم و پیام رو وارد کن 🙏'); return; }
  
  const messages = JSON.parse(localStorage.getItem('ah_messages') || '[]');
  messages.unshift({
    name, text, subject,
    date: new Date().toLocaleDateString('fa-IR')
  });
  localStorage.setItem('ah_messages', JSON.stringify(messages.slice(0, 20)));
  
  document.getElementById('msgName').value = '';
  document.getElementById('msgText').value = '';
  document.getElementById('msgSubject').value = '';
  
  loadMessages();
  
  const btn = document.querySelector('.btn-submit');
  btn.textContent = '✅ پیام ارسال شد!';
  setTimeout(() => btn.textContent = 'ارسال پیام 🚀', 2500);
}

function loadMessages() {
  const list = document.getElementById('msgList');
  const messages = JSON.parse(localStorage.getItem('ah_messages') || '[]');
  if (!messages.length) {
    list.innerHTML = '<div class="no-msgs">هنوز پیامی نیست. اولین نفر باش! 💌</div>';
    return;
  }
  list.innerHTML = messages.map(m => `
    <div class="msg-item">
      <div class="msg-name">${m.name} ${m.subject ? '· ' + m.subject : ''}</div>
      <div class="msg-text">${m.text}</div>
      <div class="msg-date">📅 ${m.date}</div>
    </div>
  `).join('');
}

loadMessages();

// === SMOOTH NAV ===
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
